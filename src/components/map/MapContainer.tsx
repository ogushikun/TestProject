"use client";

import { APIProvider, Map, useMap } from "@vis.gl/react-google-maps";
import { useEffect } from "react";
import { CafeMarker } from "./CafeMarker";
import type { Cafe } from "@/types/cafe";

/** 東京の中心座標 */
const TOKYO_CENTER = { lat: 35.6762, lng: 139.7103 };
const DEFAULT_ZOOM = 13;

interface MapPannerProps {
  selectedCafe: Cafe | null;
}

/** selectedCafeが変わったときにマップをpanToするコンポーネント */
function MapPanner({ selectedCafe }: MapPannerProps) {
  const map = useMap();

  useEffect(() => {
    if (map && selectedCafe) {
      map.panTo(selectedCafe.location);
    }
  }, [map, selectedCafe]);

  return null;
}

interface MapContainerProps {
  cafes: Cafe[];
  selectedCafe: Cafe | null;
  onSelectCafe: (cafe: Cafe | null) => void;
}

/** 地図全体のコンテナコンポーネント（APIProvider + Map + Markers） */
export function MapContainer({ cafes, selectedCafe, onSelectCafe }: MapContainerProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  return (
    <APIProvider apiKey={apiKey} language="ja" region="JP">
      <Map
        defaultCenter={TOKYO_CENTER}
        defaultZoom={DEFAULT_ZOOM}
        mapId="tokyo-cafe-map"
        gestureHandling="greedy"
        disableDefaultUI={false}
        className="w-full h-full"
        onClick={() => onSelectCafe(null)}
      >
        <MapPanner selectedCafe={selectedCafe} />

        {cafes.map((cafe) => (
          <CafeMarker
            key={cafe.place_id}
            cafe={cafe}
            isSelected={selectedCafe?.place_id === cafe.place_id}
            onClick={onSelectCafe}
          />
        ))}
      </Map>
    </APIProvider>
  );
}
