/** カフェの位置情報 */
export interface LatLng {
  lat: number;
  lng: number;
}

/** カフェデータの型定義 */
export interface Cafe {
  /** Google Places APIのplace_id（一意識別子） */
  place_id: string;
  /** 店舗名 */
  name: string;
  /** 位置情報 */
  location: LatLng;
  /** 評価（1〜5、取得できない場合はundefined） */
  rating?: number;
  /** 評価件数 */
  user_ratings_total?: number;
  /** 住所 */
  vicinity?: string;
  /** 営業状況 */
  opening_hours?: {
    open_now?: boolean;
  };
  /** 写真参照（最初の1枚） */
  photo_reference?: string;
  /** エリア名（取得元エリア） */
  area?: string;
}

/** APIレスポンスの型 */
export interface CafesApiResponse {
  cafes: Cafe[];
  total: number;
  timestamp: string;
}
