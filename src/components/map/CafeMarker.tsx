"use client";

import { AdvancedMarker, InfoWindow, useAdvancedMarkerRef } from "@vis.gl/react-google-maps";
import type { Cafe } from "@/types/cafe";

interface CafeMarkerProps {
  cafe: Cafe;
  isSelected: boolean;
  onClick: (cafe: Cafe | null) => void;
}

/** カフェの地図マーカーとInfoWindowコンポーネント */
export function CafeMarker({ cafe, isSelected, onClick }: CafeMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={cafe.location}
        onClick={() => onClick(cafe)}
        title={cafe.name}
      >
        {/* 選択状態によってマーカーの見た目を変える */}
        <div
          className={`
            flex items-center justify-center
            w-8 h-8 rounded-full border-2 shadow-md
            transition-all duration-200 cursor-pointer
            ${isSelected
              ? "bg-red-500 border-white scale-125 z-10"
              : "bg-amber-600 border-white hover:scale-110"
            }
          `}
        >
          <span className="text-white text-xs">☕</span>
        </div>
      </AdvancedMarker>

      {/* InfoWindow: isSelectedのときのみ表示（他を選択すると自動的に閉じる） */}
      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => onClick(null)}
        >
          <div className="p-1 min-w-[160px]">
            <h3 className="font-bold text-sm text-gray-900 mb-1">{cafe.name}</h3>
            {cafe.rating && (
              <div className="flex items-center gap-1 mb-1">
                <span className="text-yellow-500 text-xs">★</span>
                <span className="text-xs text-gray-700">
                  {cafe.rating.toFixed(1)}
                  {cafe.user_ratings_total && (
                    <span className="text-gray-400 ml-1">({cafe.user_ratings_total})</span>
                  )}
                </span>
              </div>
            )}
            {cafe.vicinity && (
              <p className="text-xs text-gray-500 leading-tight">{cafe.vicinity}</p>
            )}
            {cafe.opening_hours && (
              <p className={`text-xs mt-1 font-medium ${cafe.opening_hours.open_now ? "text-green-600" : "text-red-500"}`}>
                {cafe.opening_hours.open_now ? "営業中" : "営業時間外"}
              </p>
            )}
            {cafe.area && (
              <span className="inline-block mt-1 text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded">
                {cafe.area}
              </span>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}
