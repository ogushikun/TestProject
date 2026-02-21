# 東京カフェマップ

東京の人気カフェ100店舗をGoogleマップで探せるWebアプリです。

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8)

---

## 機能

- **地図表示** — 東京8エリアのカフェ100件をマーカーで表示
- **サイドバー** — 評価順のカフェ一覧リスト
- **連動操作** — マーカーまたはリストをクリックすると地図とリストが同期
- **InfoWindow** — マーカークリックで店舗詳細（評価・住所・営業状況）を表示。他の店舗を選択すると自動で閉じる
- **モバイル対応** — マップ／リストのタブ切り替えに対応

### 対象エリア

渋谷・恵比寿 / 新宿・代々木 / 原宿・表参道 / 下北沢・三軒茶屋 / 代官山・中目黒 / 銀座・日比谷 / 清澄白河・蔵前 / 池袋

---

## 技術スタック

| カテゴリ | 技術 |
|---|---|
| フレームワーク | Next.js 15（App Router / TypeScript） |
| 地図 | @vis.gl/react-google-maps |
| データフェッチ | SWR |
| スタイル | Tailwind CSS |
| データソース | Google Places API (New) |

---

## セットアップ

### 1. リポジトリをクローン

```bash
git clone https://github.com/ogushikun/TestProject.git
cd TestProject
```

### 2. 依存パッケージをインストール

```bash
npm install
```

### 3. APIキーを設定

```bash
cp .env.local.example .env.local
```

`.env.local` を編集してAPIキーを入力：

```bash
# Maps JavaScript API（ブラウザ用）
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIza...

# Places API (New)（サーバーサイド専用）
GOOGLE_PLACES_API_KEY=AIza...
```

### 4. Google Cloud Console の設定

以下のAPIを有効化してください：

- **Maps JavaScript API**
- **Places API (New)**

### 5. 開発サーバー起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開く。

---

## APIキーのセキュリティ

| キー | 用途 | 推奨制限 |
|---|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | ブラウザで地図描画 | HTTPリファラー制限 |
| `GOOGLE_PLACES_API_KEY` | サーバーサイドでカフェデータ取得 | IPアドレス制限（またはAPI制限） |

`GOOGLE_PLACES_API_KEY` はサーバーサイドのみで使用され、ブラウザには露出しません。
