"use client";

import { CafeListItem } from "./CafeListItem";
import type { Cafe } from "@/types/cafe";

interface CafeListProps {
  cafes: Cafe[];
  selectedCafe: Cafe | null;
  onSelectCafe: (cafe: Cafe | null) => void;
  isLoading: boolean;
  isError: boolean;
}

/** カフェ一覧リストコンポーネント */
export function CafeList({ cafes, selectedCafe, onSelectCafe, isLoading, isError }: CafeListProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-2 p-3">
        {/* スケルトンローダー */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-20 bg-gray-100 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-48 p-4 text-center">
        <span className="text-3xl mb-2">⚠️</span>
        <p className="text-sm text-red-600 font-medium">データの取得に失敗しました</p>
        <p className="text-xs text-gray-500 mt-1">APIキーの設定を確認してください</p>
      </div>
    );
  }

  if (cafes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-48 p-4 text-center">
        <span className="text-3xl mb-2">☕</span>
        <p className="text-sm text-gray-500">カフェが見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 p-3">
      {cafes.map((cafe) => (
        <CafeListItem
          key={cafe.place_id}
          cafe={cafe}
          isSelected={selectedCafe?.place_id === cafe.place_id}
          onClick={onSelectCafe}
        />
      ))}
    </div>
  );
}
