import { useState, useCallback } from "react";
import type { Cafe } from "@/types/cafe";

/** 選択中カフェの状態管理フック */
export function useSelectedCafe() {
  const [selectedCafe, setSelectedCafe] = useState<Cafe | null>(null);

  const selectCafe = useCallback((cafe: Cafe | null) => {
    setSelectedCafe(cafe);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedCafe(null);
  }, []);

  return { selectedCafe, selectCafe, clearSelection };
}
