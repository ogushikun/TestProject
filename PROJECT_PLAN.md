# 東京カフェマップアプリ 実装計画

## 概要

東京の有名カフェ100店舗をGoogleマップで閲覧できるNext.jsアプリ。
地図上にピン表示 + サイドバーにリスト一覧を連動させるUIを構築する。
カフェデータはGoogle Places API (New) で動的取得する。

---

## 技術スタック

| カテゴリ | 採用技術 |
|---|---|
| フレームワーク | Next.js 15（App Router, TypeScript） |
| 地図 | `@vis.gl/react-google-maps`（Google公式Reactラッパー） |
| データフェッチ | `swr`（キャッシュ管理 + ローディング/エラー状態） |
| スタイル | Tailwind CSS |

---

## プロジェクト構成

```
TestProject/
├── .env.local                          # APIキー（gitignore済み）
├── .env.local.example                  # APIキー設定例
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx                    # メインページ（2カラム + モバイルタブ）
    │   └── api/cafes/route.ts          # Places API プロキシ（GET /api/cafes）
    ├── components/
    │   ├── map/
    │   │   ├── MapContainer.tsx        # APIProvider + Map + panTo連動
    │   │   └── CafeMarker.tsx          # AdvancedMarker + InfoWindow
    │   └── sidebar/
    │       ├── Sidebar.tsx             # サイドバー全体
    │       ├── CafeList.tsx            # ローディング/エラー/空状態対応
    │       └── CafeListItem.tsx        # scrollIntoView連動
    ├── hooks/
    │   ├── useCafes.ts                 # SWRでデータ取得（1時間キャッシュ）
    │   └── useSelectedCafe.ts          # 選択状態管理
    ├── lib/
    │   └── places-api.ts               # Places API (New) 呼び出しロジック
    └── types/
        └── cafe.ts                     # 型定義
```

---

## カフェ100件取得戦略

Places API (New) は1リクエスト最大20件のため、7エリアを並列取得して重複排除する。

### 検索エリア

| エリア | 中心座標 |
|---|---|
| 渋谷・恵比寿 | 35.6580, 139.7016 |
| 新宿・代々木 | 35.6938, 139.7034 |
| 原宿・表参道 | 35.6702, 139.7026 |
| 下北沢・三軒茶屋 | 35.6612, 139.6680 |
| 代官山・中目黒 | 35.6480, 139.7032 |
| 銀座・日比谷 | 35.6717, 139.7641 |
| 清澄白河・蔵前 | 35.6839, 139.7956 |

### 取得フロー

```
7エリア並列リクエスト (Promise.allSettled)
  → place_id で重複排除
  → rating でソート
  → 上位100件を返却
```

---

## APIキー構成

```bash
# クライアントサイド用（ブラウザから直接使用 - Maps JavaScript API）
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIza...

# サーバーサイド専用（API Routeのみ。クライアントに露出しない - Places API (New)）
GOOGLE_PLACES_API_KEY=AIza...
```

### Google Cloud Console で有効化が必要なAPI

| API | 用途 |
|---|---|
| Maps JavaScript API | ブラウザでの地図表示・マーカー描画 |
| Places API (New) | カフェデータの取得 |

---

## データフロー

```
ブラウザ → GET /api/cafes → Next.js Server → Places API (New)（7エリア並列）
        ← 100件JSON      ←               ←

ブラウザ → Maps JavaScript API（NEXT_PUBLICキーで直接）→ タイル・マーカー描画
```

---

## 状態管理

| 状態 | 管理方法 |
|---|---|
| カフェ一覧 | SWR（1時間キャッシュでAPI費用削減） |
| 選択中カフェ | useState（page.tsxで保持、propsで伝播） |
| マップインスタンス | `useMap()`（@vis.gl/react-google-maps） |

---

## UI仕様

### レイアウト

- **デスクトップ**: 左サイドバー（320px）+ 右マップ（残り幅）の2カラム
- **モバイル**: 「マップ」「リスト」タブで切り替え

### インタラクション

| 操作 | 動作 |
|---|---|
| リストアイテムをクリック | マップが該当カフェにpanTo + マーカーが強調表示 |
| マーカーをクリック | InfoWindowが表示 + リストが対応アイテムへスクロール |
| マップをクリック（カフェ以外） | 選択解除 |

### マーカー表示

- 通常: 茶色（☕）の丸マーカー
- 選択中: 赤色、1.25倍サイズに拡大

---

## 実装ステップ

### Phase 1: 環境構築 ✅
- [x] Next.jsプロジェクト作成（App Router / TypeScript / Tailwind CSS）
- [x] パッケージインストール（`@vis.gl/react-google-maps`, `swr`）
- [x] `.env.local.example` と型定義（`src/types/cafe.ts`）作成

### Phase 2: API Route実装 ✅
- [x] `src/lib/places-api.ts` — Places API (New) エリア別並列取得・重複排除ロジック
- [x] `src/app/api/cafes/route.ts` — GET /api/cafes エンドポイント

### Phase 3: マップ実装 ✅
- [x] `MapContainer.tsx` — APIProvider + Map + selectedCafe連動（panTo）
- [x] `CafeMarker.tsx` — AdvancedMarker + InfoWindow
- [x] `useCafes.ts` hook — SWRでデータ取得

### Phase 4: サイドバー実装 ✅
- [x] 2カラムレイアウト（左サイドバー + 右マップ）
- [x] `CafeList` / `CafeListItem` 実装
- [x] リスト ↔ マップの連動（クリックでpanTo、マーカークリックでscrollIntoView）

### Phase 5: UXブラッシュアップ ✅
- [x] ローディング（スケルトン）・エラー表示
- [x] 選択マーカーの視覚的強調（赤色・拡大）
- [x] モバイル対応（リスト/マップ切り替えタブ）

---

## 起動手順

```bash
# 1. APIキーを設定
cp .env.local.example .env.local
# .env.local にAPIキーを入力

# 2. 開発サーバー起動
npm run dev

# 3. ブラウザで確認
# http://localhost:3000        — メインUI
# http://localhost:3000/api/cafes — カフェ100件JSON確認
```

---

## 検証チェックリスト

- [ ] `npm run dev` で起動 → `http://localhost:3000` で地図が表示される
- [ ] `/api/cafes` に直接アクセスして100件のJSONが返る
- [ ] マーカーをクリック → InfoWindow表示 + リストがスクロール
- [ ] リストをクリック → マップがpanToで移動 + マーカーがハイライト
- [ ] モバイル幅（375px）でレイアウト崩れがない
