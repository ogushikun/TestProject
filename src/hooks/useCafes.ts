import useSWR from "swr";
import type { Cafe, CafesApiResponse } from "@/types/cafe";

/** SWRのフェッチャー関数 */
const fetcher = (url: string): Promise<CafesApiResponse> =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("カフェデータの取得に失敗しました");
    return res.json();
  });

/** カフェ一覧を取得するカスタムフック（1時間キャッシュ） */
export function useCafes() {
  const { data, error, isLoading } = useSWR<CafesApiResponse>(
    "/api/cafes",
    fetcher,
    {
      // 1時間は再検証しない（API費用削減）
      dedupingInterval: 3600 * 1000,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  return {
    cafes: (data?.cafes ?? []) as Cafe[],
    total: data?.total ?? 0,
    isLoading,
    isError: !!error,
    error: error as Error | undefined,
  };
}
