import type { PinType } from './rules';

/**
 * Map tiles: OpenStreetMap data served by OpenFreeMap (free, no key, allows app traffic).
 * Not tile.openstreetmap.org: its usage policy forbids heavy app use.
 * Swap with EXPO_PUBLIC_MAP_STYLE_URL (e.g. a MapTiler or self-hosted Protomaps style).
 */
export const MAP_STYLE_URL = process.env.EXPO_PUBLIC_MAP_STYLE_URL || 'https://tiles.openfreemap.org/styles/liberty';

export const PIN_COLOURS: Record<PinType, string> = {
  shop: '#0F5C63',
  place: '#2E7D4F',
  tip: '#B7791F',
  job: '#6B46C1',
};

export interface MapPoint { id: string; lat: number; lng: number; type: PinType }

export function toGeoJSON(points: MapPoint[], selectedId: string | null): GeoJSON.FeatureCollection<GeoJSON.Point> {
  return {
    type: 'FeatureCollection',
    features: points.map((p) => ({
      type: 'Feature',
      id: p.id,
      geometry: { type: 'Point', coordinates: [p.lng, p.lat] },
      properties: { id: p.id, colour: PIN_COLOURS[p.type], selected: p.id === selectedId },
    })),
  };
}

/** Same paint for native (MapLibre RN) and web (MapLibre GL JS). */
export const CLUSTER_PAINT = {
  'circle-color': '#0F5C63',
  'circle-opacity': 0.85,
  'circle-radius': ['step', ['get', 'point_count'], 16, 10, 22, 50, 28],
  'circle-stroke-width': 3,
  'circle-stroke-color': '#FFFFFF',
} as const;

export const PIN_PAINT = {
  'circle-color': ['get', 'colour'],
  'circle-radius': ['case', ['get', 'selected'], 12, 9],
  'circle-stroke-width': ['case', ['get', 'selected'], 4, 2],
  'circle-stroke-color': '#FFFFFF',
} as const;
