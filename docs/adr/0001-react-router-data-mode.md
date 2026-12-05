# 0001. React Router はデータモードで使用する

- ステータス: 採用
- 日付: 2026-11-29

## 背景

React Router v8 には3つのモードがある。

- **framework mode**: SSR・サーバー実行を前提にしたフルスタックモード（Remix 由来）
- **data mode**: `createBrowserRouter` + `RouterProvider` を使う SPA 向けモード
- **declarative mode**: `BrowserRouter` + `<Routes>` で宣言的に書く従来型

このテンプレートは Vite SPA を前提としており SSR は不要。従来のテンプレートは declarative mode (`BrowserRouter`) で `App.tsx` に全てを書いていたが、ルーティング・例外処理・コード分割の構造がなかった。

## 決定

**data mode (`createBrowserRouter`) を採用し、ルート定義を `src/app/router.tsx` に集約する。**

## 選択肢と却下理由

- **declarative mode**: `ErrorBoundary` / `lazy` によるルート単位の例外処理・コード分割がデータルーターほど第一級にサポートされず、`loader` 等のデータ API にもアクセスできない。小規模なら十分だが、構造の強化という目的に合わない
- **framework mode**: SSR・サーバーサポートが前提のモードであり、Vite SPA テンプレートには過剰。ビルドパイプラインも react-router 側に寄せる必要がある

## 影響

- ルートは `lazy` で読み込まれ、初期バンドルがページ単位でコード分割される
- 例外は `ErrorBoundary: RouteError` で統一的に処理される
- 将来 `loader` / `action` / middleware を導入する拡張余地が確保される
- コンポーネントのユニットテストは `MemoryRouter` で代替できるため、テスト容易性は損なわれない

## 再検討のトリガー

- SSR / SEO が本質的に必要なプロジェクト要件になった場合（framework mode または別フレームワークの検討）
