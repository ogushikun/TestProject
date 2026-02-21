"use client";

import { useEffect, useRef } from "react";
import type { Cafe } from "@/types/cafe";

interface CafeListItemProps {
  cafe: Cafe;
  isSelected: boolean;
  onClick: (cafe: Cafe) => void;
}

/** カフェリストの各アイテムコンポーネント */
export function CafeListItem({ cafe, isSelected, onClick }: CafeListItemProps) {
  const itemRef = useRef<HTMLButtonElement>(null);

  // マップのマーカーが選択されたとき、リスト内の対応アイテムへスクロール
  useEffect(() => {
    if (isSelected && itemRef.current) {
      itemRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [isSelected]);

  return (
    <button
      ref={itemRef}
      onClick={() => onClick(cafe)}
      className={`
        w-full text-left p-3 rounded-lg border transition-all duration-150
        hover:bg-amber-50 hover:border-amber-300
        ${isSelected
          ? "bg-amber-50 border-amber-400 shadow-sm"
          : "bg-white border-gray-200"
        }
      `}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          {/* 店舗名 */}
          <p className={`text-sm font-semibold truncate ${isSelected ? "text-amber-800" : "text-gray-900"}`}>
            {cafe.name}
          </p>

          {/* エリアタグ */}
          {cafe.area && (
            <span className="inline-block text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded mt-0.5">
              {cafe.area}
            </span>
          )}

          {/* 住所 */}
          {cafe.vicinity && (
            <p className="text-xs text-gray-500 mt-1 leading-tight line-clamp-2">
              {cafe.vicinity}
            </p>
          )}
        </div>

        {/* 評価 */}
        <div className="flex-shrink-0 text-right">
          {cafe.rating ? (
            <>
              <div className="flex items-center gap-0.5 justify-end">
                <span className="text-yellow-400 text-xs">★</span>
                <span className="text-xs font-semibold text-gray-800">
                  {cafe.rating.toFixed(1)}
                </span>
              </div>
              {cafe.user_ratings_total && (
                <p className="text-xs text-gray-400 mt-0.5">
                  {cafe.user_ratings_total.toLocaleString()}件
                </p>
              )}
            </>
          ) : (
            <span className="text-xs text-gray-300">評価なし</span>
          )}

          {/* 営業状況 */}
          {cafe.opening_hours && (
            <span className={`block text-xs mt-1 font-medium ${cafe.opening_hours.open_now ? "text-green-600" : "text-gray-400"}`}>
              {cafe.opening_hours.open_now ? "営業中" : ""}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
