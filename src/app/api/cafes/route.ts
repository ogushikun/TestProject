import { NextResponse } from "next/server";
import { fetchTokyoCafes } from "@/lib/places-api";

/** GET /api/cafes — 東京カフェ一覧を返すAPIエンドポイント */
export async function GET() {
  try {
    const cafes = await fetchTokyoCafes();

    return NextResponse.json(
      {
        cafes,
        total: cafes.length,
        timestamp: new Date().toISOString(),
      },
      {
        headers: {
          // 1時間クライアントキャッシュ（API費用削減）
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "不明なエラー";
    console.error("カフェデータ取得エラー:", message);

    return NextResponse.json(
      { error: "カフェデータの取得に失敗しました", detail: message },
      { status: 500 }
    );
  }
}
