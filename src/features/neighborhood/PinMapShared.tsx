import React from 'react';
import { View } from 'react-native';

import type { MapPoint } from './mapStyle';

export interface PinMapProps {
  centre: { lat: number; lng: number; zoom: number };
  points: MapPoint[];
  selectedId: string | null;
  onSelect?: (id: string | null) => void;
  /** Called when the user stops moving the map (used to pick a spot when posting). */
  onCentreChange?: (c: { lat: number; lng: number }) => void;
  /** Shows a fixed marker in the middle: "the pin goes here". */
  picking?: boolean;
  height: number;
}

/** The fixed "your pin goes here" marker in the middle of the map. */
export function CentreMarker() {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: '#E8A33D', borderWidth: 4, borderColor: '#FFFFFF', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 4, elevation: 4 }} />
    </View>
  );
}
