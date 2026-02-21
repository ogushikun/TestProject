"use client";

import { CafeList } from "./CafeList";
import type { Cafe } from "@/types/cafe";

interface SidebarProps {
  cafes: Cafe[];
  total: number;
  selectedCafe: Cafe | null;
  onSelectCafe: (cafe: Cafe | null) => void;
  isLoading: boolean;
  isError: boolean;
}

/** サイドバー全体コンポーネント */
export function Sidebar({ cafes, total, selectedCafe, onSelectCafe, isLoading, isError }: SidebarProps) {
  return (
    <aside className="flex flex-col h-full bg-gray-50 border-r border-gray-200">
      {/* ヘッダー */}
      <div className="flex-shrink-0 p-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-xl">☕</span>
          <div>
            <h1 className="text-base font-bold text-gray-900">東京カフェマップ</h1>
            {!isLoading && !isError && (
              <p className="text-xs text-gray-500">{total}件のカフェ</p>
            )}
          </div>
        </div>
      </div>

      {/* リスト（スクロール可能） */}
      <div className="flex-1 overflow-y-auto">
        <CafeList
          cafes={cafes}
          selectedCafe={selectedCafe}
          onSelectCafe={onSelectCafe}
          isLoading={isLoading}
          isError={isError}
        />
      </div>
    </aside>
  );
}
