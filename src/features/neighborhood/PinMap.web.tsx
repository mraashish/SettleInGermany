import 'maplibre-gl/dist/maplibre-gl.css';

import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl';
import React, { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { CLUSTER_PAINT, MAP_STYLE_URL, PIN_PAINT, toGeoJSON } from './mapStyle';
import { CentreMarker } from './PinMapShared';
import type { PinMapProps } from './PinMapShared';

export type { PinMapProps } from './PinMapShared';
export { CentreMarker } from './PinMapShared';

/** Web map (MapLibre GL JS). Loaded in the browser only, so static pages still render. */
export function PinMap({ centre, points, selectedId, onSelect, onCentreChange, picking, height }: PinMapProps) {
  const { t } = useTranslation();
  const host = useRef<unknown>(null);
  const map = useRef<MapLibreMap | null>(null);
  const handlers = useRef({ onSelect, onCentreChange });
  const data = useMemo(() => toGeoJSON(points, selectedId), [points, selectedId]);
  const latest = useRef(data);
  useEffect(() => {
    handlers.current = { onSelect, onCentreChange };
    latest.current = data;
  });

  useEffect(() => {
    let cancelled = false;
    void import('maplibre-gl').then(({ default: maplibregl }) => {
      const el = host.current as unknown as HTMLElement | null;
      if (cancelled || !el) return;
      const m = new maplibregl.Map({
        container: el, style: MAP_STYLE_URL, center: [centre.lng, centre.lat], zoom: centre.zoom, minZoom: 5,
        attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false,
      });
      m.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      m.on('moveend', () => { const c = m.getCenter(); handlers.current.onCentreChange?.({ lat: c.lat, lng: c.lng }); });
      m.on('load', () => {
        if (picking) return;
        m.addSource('pins', { type: 'geojson', data: latest.current, cluster: true, clusterRadius: 40, clusterMaxZoom: 14 });
        m.addLayer({ id: 'pin-clusters', type: 'circle', source: 'pins', filter: ['has', 'point_count'], paint: CLUSTER_PAINT as never });
        m.addLayer({ id: 'pin-points', type: 'circle', source: 'pins', filter: ['!', ['has', 'point_count']], paint: PIN_PAINT as never });
        m.on('click', 'pin-points', (e) => { e.preventDefault(); handlers.current.onSelect?.(String(e.features?.[0]?.properties?.id)); });
        m.on('click', 'pin-clusters', (e) => {
          e.preventDefault();
          const g = e.features?.[0]?.geometry;
          if (g?.type === 'Point') m.easeTo({ center: g.coordinates as [number, number], zoom: m.getZoom() + 2 });
        });
        m.on('click', (e) => { if (!e.defaultPrevented) handlers.current.onSelect?.(null); });
        for (const id of ['pin-points', 'pin-clusters']) {
          m.on('mouseenter', id, () => { m.getCanvas().style.cursor = 'pointer'; });
          m.on('mouseleave', id, () => { m.getCanvas().style.cursor = ''; });
        }
      });
      map.current = m;
    });
    return () => { cancelled = true; map.current?.remove(); map.current = null; };
    // The map is created once; later centre and data changes are applied below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picking]);

  useEffect(() => {
    const src = map.current?.getSource('pins') as GeoJSONSource | undefined;
    src?.setData(data);
  }, [data]);

  useEffect(() => {
    map.current?.flyTo({ center: [centre.lng, centre.lat], zoom: centre.zoom, duration: 600 });
  }, [centre.lat, centre.lng, centre.zoom]);

  return (
    <View style={{ height, borderRadius: 16, overflow: 'hidden' }} accessibilityLabel={t('neighborhood.mapLabel')}>
      <View ref={host as never} style={{ flex: 1 }} />
      {picking ? <CentreMarker /> : null}
    </View>
  );
}
