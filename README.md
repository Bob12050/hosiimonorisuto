# ほしいもの帖

「ほしいもの帖」は、気になる商品やいつか叶えたいものを、リストごとに整理するWebアプリです。

現在は初期プロジェクトとして、モックデータで動作する基本画面とデータ構造を実装しています。Supabase接続とログイン機能はまだ含まれていません。

## 技術構成

- Next.js 16（App Router）
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint
- npm

## セットアップ

Node.js 20.9以上とnpmを用意してください。

```bash
git clone https://github.com/Bob12050/hosiimonorisuto.git
cd hosiimonorisuto
npm install
cp .env.example .env.local
npm run dev
```

Windows PowerShellでは、環境変数ファイルを次のコマンドでコピーできます。

```powershell
Copy-Item .env.example .env.local
```

開発サーバー起動後、`http://localhost:3000` を開きます。現時点では環境変数が空でも動作します。

## npmスクリプト

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run lint` | ESLintを実行 |
| `npm run typecheck` | TypeScriptの型チェックを実行 |
| `npm run build` | 本番用ビルドを作成 |
| `npm start` | ビルド済みアプリを起動 |

## 画面構成

| パス | 画面 |
| --- | --- |
| `/` | トップページ |
| `/wishlists` | ほしい物リスト一覧 |
| `/wishlists/[id]` | リスト詳細・アイテム一覧 |
| `/wishlists/[id]/items/new` | アイテム追加フォーム |
| `/wishlists/new` | 新しいリスト作成フォーム（モック） |

サンプルの詳細画面は `/wishlists/new-home` で確認できます。追加・編集・削除・共有は、現時点ではブラウザ上だけで完結するモック処理です。

## ディレクトリ構成

```text
src/
├─ app/                 # App Routerのページとレイアウト
├─ components/
│  ├─ layout/           # ヘッダー、フッター
│  ├─ ui/               # ボタン、バッジ、空状態
│  └─ wishlist/         # リスト・アイテム固有のUI
├─ data/                # モックデータ
├─ lib/                 # データ取得関数、表示用変換
└─ types/               # Wishlist / WishlistItem型
```

モックデータは `src/data/mock-wishlists.ts` に集約し、UIコンポーネントへ直接埋め込んでいません。画面は `src/lib/wishlists.ts` の取得関数を経由してデータを受け取るため、Supabase導入時はこのデータアクセス層を差し替えやすい構造です。

## データモデル

`src/types/wishlist.ts` に次の型を定義しています。

- `Wishlist`
- `WishlistItem`
- `WishlistVisibility`: `private | unlisted | public`
- `WishlistItemPriority`: `low | medium | high`
- `WishlistItemStatus`: `wanted | planned | purchased | received`

価格は整数、通貨は `JPY` 固定で扱います。日時は将来のデータベース連携を考慮し、ISO 8601文字列で保持しています。

## 環境変数

Supabase導入時に使用する予定の変数名を `.env.example` に用意しています。

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
