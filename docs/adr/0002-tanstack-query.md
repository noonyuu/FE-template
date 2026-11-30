# 0002. サーバー状態管理に TanStack Query を採用する

- ステータス: 採用
- 日付: 2026-11-29

## 背景

SPA のサーバー状態（キャッシュ・再取得・重複排除・stale 管理・mutation）を `useEffect` + 素の fetch で実装すると、キャッシュ戦略の不整合・競合状態・古いデータの表示といった問題が起きやすく、品質が書き手に依存する。テンプレートとして規約化できる仕組みが必要。

## 決定

**TanStack Query (react-query) を採用し、クエリ定義は `queryOptions()` で feature ごとに作成、デフォルトオプションは `src/lib/query-client.ts` で一元管理する。**

## 選択肢と却下理由

- **何も入れない（素の fetch）**: プロジェクトごとの選択に委ねる案。テンプレートの「強固さ」としてはキャッシュ・再取得の規約がない状態がデフォルトになるのは弱い
- **SWR**: 軽量で良い選択肢だが、mutation・無限スクロール・devtools・キャッシュ操作 API の充実度で TanStack Query に劣る
- **RTK Query**: Redux 前提であり、このテンプレートはクライアント状態に Redux を採用していない

## 影響

- API 呼び出しは `src/lib/fetcher.ts` に集約され、非 2xx は `FetchError` として throw される規約ができた
- テストでは `vi.mock` でクエリ境界を制御するパターンが確立した（実装例: `example-list.test.tsx`）
- クライアント状態（フォーム・UI 状態）は対象外。必要になった場合は別途検討する（useState / context で十分な範囲が多い）

## 再検討のトリガー

- React 本体の Server Components / `use` フック等を前提にしたアーキテクチャへ移行する場合
