"use client";

import { useState } from "react";
import { MapContainer } from "@/components/map/MapContainer";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { useCafes } from "@/hooks/useCafes";
import { useSelectedCafe } from "@/hooks/useSelectedCafe";
import type { Cafe } from "@/types/cafe";

/** モバイル用タブの種類 */
type MobileTab = "map" | "list";

/**
 * メインページ
 * - デスクトップ: 左サイドバー（300px）+ 右マップ（残り幅）の2カラムレイアウト
 * - モバイル: タブ切り替えでマップ/リストを表示
 */
export default function Home() {
  const { cafes, total, isLoading, isError } = useCafes();
  const { selectedCafe, selectCafe } = useSelectedCafe();
  const [mobileTab, setMobileTab] = useState<MobileTab>("map");

  const handleSelectCafe = (cafe: Cafe | null) => {
    selectCafe(cafe);
    // モバイルでリストからクリックした場合はマップに切り替え
    if (cafe) setMobileTab("map");
  };

  return (
    <div className="flex flex-col h-screen">
      {/* モバイル用タブバー */}
      <div className="md:hidden flex-shrink-0 flex border-b border-gray-200 bg-white">
        <button
          onClick={() => setMobileTab("map")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            mobileTab === "map"
              ? "text-amber-700 border-b-2 border-amber-600"
              : "text-gray-500"
          }`}
        >
          🗺️ マップ
        </button>
        <button
          onClick={() => setMobileTab("list")}
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            mobileTab === "list"
              ? "text-amber-700 border-b-2 border-amber-600"
              : "text-gray-500"
          }`}
        >
          ☕ リスト {!isLoading && !isError && `(${total})`}
        </button>
      </div>

      {/* メインコンテンツ */}
      <div className="flex flex-1 overflow-hidden">
        {/* サイドバー: デスクトップは常時表示、モバイルはlistタブのみ表示 */}
        <div
          className={`
            w-full md:w-80 lg:w-96 flex-shrink-0
            ${mobileTab === "list" ? "flex" : "hidden"} md:flex
            flex-col h-full
          `}
        >
          <Sidebar
            cafes={cafes}
            total={total}
            selectedCafe={selectedCafe}
            onSelectCafe={handleSelectCafe}
            isLoading={isLoading}
            isError={isError}
          />
        </div>

        {/* マップ: デスクトップは常時表示、モバイルはmapタブのみ表示 */}
        <div
          className={`
            flex-1 h-full
            ${mobileTab === "map" ? "flex" : "hidden"} md:flex
          `}
        >
          <MapContainer
            cafes={cafes}
            selectedCafe={selectedCafe}
            onSelectCafe={handleSelectCafe}
          />
        </div>
      </div>
    </div>
  );
}
