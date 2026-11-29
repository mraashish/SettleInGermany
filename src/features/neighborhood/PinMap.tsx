import { Camera, type CameraRef, GeoJSONSource, Layer, Map } from '@maplibre/maplibre-react-native';
import React, { useEffect, useMemo, useRef } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { CLUSTER_PAINT, MAP_STYLE_URL, PIN_PAINT, toGeoJSON } from './mapStyle';
import { CentreMarker, type PinMapProps } from './PinMapShared';

export type { PinMapProps } from './PinMapShared';
export { CentreMarker } from './PinMapShared';

/** iOS / Android map (MapLibre). Needs a development build; it isn't in Expo Go. */
export function PinMap({ centre, points, selectedId, onSelect, onCentreChange, picking, height }: PinMapProps) {
  const { t } = useTranslation();
  const camera = useRef<CameraRef>(null);
  const data = useMemo(() => toGeoJSON(points, selectedId), [points, selectedId]);

  useEffect(() => {
    camera.current?.flyTo({ center: [centre.lng, centre.lat], zoom: centre.zoom, duration: 600 });
  }, [centre.lat, centre.lng, centre.zoom]);

  return (
    <View style={{ height, borderRadius: 16, overflow: 'hidden' }} accessibilityLabel={t('neighborhood.mapLabel')}>
      <Map
        style={{ flex: 1 }}
        mapStyle={MAP_STYLE_URL}
        logo={false}
        attribution
        compass={false}
        touchPitch={false}
        onPress={() => onSelect?.(null)}
        onRegionDidChange={(e) => onCentreChange?.({ lng: e.nativeEvent.center[0], lat: e.nativeEvent.center[1] })}
      >
        <Camera ref={camera} initialViewState={{ center: [centre.lng, centre.lat], zoom: centre.zoom }} minZoom={5} />
        {picking ? null : (
          <GeoJSONSource
            id="pins"
            data={data}
            cluster
            clusterRadius={40}
            clusterMaxZoom={14}
            onPress={(e) => {
              const f = e.nativeEvent.features[0];
              const id = f?.properties?.id as string | undefined;
              if (id) onSelect?.(id);
              else if (f?.geometry.type === 'Point') {
                const [lng, lat] = f.geometry.coordinates;
                camera.current?.easeTo({ center: [lng, lat], zoom: 15, duration: 400 });
              }
            }}
          >
            <Layer type="circle" id="pin-clusters" filter={['has', 'point_count']} paint={CLUSTER_PAINT as never} />
            <Layer type="circle" id="pin-points" filter={['!', ['has', 'point_count']]} paint={PIN_PAINT as never} />
          </GeoJSONSource>
        )}
      </Map>
      {picking ? <CentreMarker /> : null}
    </View>
  );
}
