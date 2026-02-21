import type { Cafe } from "@/types/cafe";

/** 検索対象エリアの定義 */
const SEARCH_AREAS = [
  { name: "渋谷・恵比寿", lat: 35.6580, lng: 139.7016 },
  { name: "新宿・代々木", lat: 35.6938, lng: 139.7034 },
  { name: "原宿・表参道", lat: 35.6702, lng: 139.7026 },
  { name: "下北沢・三軒茶屋", lat: 35.6612, lng: 139.6680 },
  { name: "代官山・中目黒", lat: 35.6480, lng: 139.7032 },
  { name: "銀座・日比谷", lat: 35.6717, lng: 139.7641 },
  { name: "清澄白河・蔵前", lat: 35.6839, lng: 139.7956 },
  { name: "池袋", lat: 35.7295, lng: 139.7109 },
] as const;

/** エリアごとの検索半径（メートル） */
const SEARCH_RADIUS = 800;

/** Places API (New) のエンドポイント */
const PLACES_API_URL = "https://places.googleapis.com/v1/places:searchNearby";

/** 取得するフィールド（X-Goog-FieldMask） */
const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.location",
  "places.rating",
  "places.userRatingCount",
  "places.formattedAddress",
  "places.currentOpeningHours",
  "places.photos",
].join(",");

/** Places API (New) のレスポンス型 */
interface PlacesApiPlace {
  id: string;
  displayName?: { text: string; languageCode: string };
  location?: { latitude: number; longitude: number };
  rating?: number;
  userRatingCount?: number;
  formattedAddress?: string;
  currentOpeningHours?: { openNow?: boolean };
  photos?: { name: string }[];
}

/** 1エリアのカフェをPlaces API (New) で取得する */
async function fetchCafesForArea(
  area: (typeof SEARCH_AREAS)[number],
  apiKey: string
): Promise<Cafe[]> {
  const body = {
    includedTypes: ["cafe"],
    maxResultCount: 20,
    locationRestriction: {
      circle: {
        center: { latitude: area.lat, longitude: area.lng },
        radius: SEARCH_RADIUS,
      },
    },
    rankPreference: "POPULARITY",
    languageCode: "ja",
  };

  const response = await fetch(PLACES_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": FIELD_MASK,
    },
    body: JSON.stringify(body),
    // Next.js サーバーサイドキャッシュ（1時間）
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Places API エラー (${area.name}): ${response.status} ${errorText}`);
  }

  const data = await response.json();
  const places: PlacesApiPlace[] = data.places ?? [];

  return places.map((place): Cafe => ({
    place_id: place.id,
    name: place.displayName?.text ?? "名称不明",
    location: {
      lat: place.location?.latitude ?? area.lat,
      lng: place.location?.longitude ?? area.lng,
    },
    rating: place.rating,
    user_ratings_total: place.userRatingCount,
    vicinity: place.formattedAddress,
    opening_hours: place.currentOpeningHours
      ? { open_now: place.currentOpeningHours.openNow }
      : undefined,
    // Photos API (New) の参照名（photo_referenceの代わり）
    photo_reference: place.photos?.[0]?.name,
    area: area.name,
  }));
}

/**
 * 東京の有名カフェを7エリア並列取得し、上位100件を返す
 * - place_idで重複排除
 * - ratingの高い順にソート
 */
export async function fetchTokyoCafes(): Promise<Cafe[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_PLACES_API_KEY が設定されていません");
  }

  // 7エリアを並列リクエスト（一部失敗しても継続）
  const results = await Promise.allSettled(
    SEARCH_AREAS.map((area) => fetchCafesForArea(area, apiKey))
  );

  // 成功したエリアのカフェを統合
  const allCafes: Cafe[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      allCafes.push(...result.value);
    } else {
      console.error("エリア取得失敗:", result.reason);
    }
  }

  // place_idで重複排除
  const seen = new Set<string>();
  const uniqueCafes = allCafes.filter((cafe) => {
    if (seen.has(cafe.place_id)) return false;
    seen.add(cafe.place_id);
    return true;
  });

  // ratingでソートして上位100件を返却
  return uniqueCafes
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, 100);
}
