# FE テンプレート (2026/12/20)

React、Vite+、Tailwind CSS を使ったフロントエンド用テンプレートです。

## Tech Stack

### Frontend

- **React 19.3** - UI Library
- **React Router 8.5** - Routing（データモード: `createBrowserRouter`）
- **TanStack Query 5.108** - サーバー状態管理（fetch・キャッシュ）
- **TypeScript 7.1** - Type-safe Development（strict + `noUncheckedIndexedAccess` 等）

### Styling

- **Tailwind CSS 4.3** - Utility-first CSS Framework

### Build Tools

- **Vite+ 1.11** - 開発サーバー、ビルド、テスト、静的検査を `vp` に統一
- **@vitejs/plugin-react 6.3** - React Fast Refresh

### Code Quality

- **Oxlint / Oxfmt** - 型情報を使った lint、import と Tailwind CSS クラスの並べ替え
- **Vite+ Hooks** - pre-commit で `vp staged` を実行

### Testing

- **Vitest 5.1** - ユニット/コンポーネントテスト（jsdom）
- **Testing Library** - コンポーネントテスト（`@testing-library/react` + `jest-dom` + `user-event`）
- **Storybook 11.0** - コンポーネントカタログ（addon-docs / addon-a11y）
- **Playwright 1.66** - E2E テスト（chromium）

## CI

`.github/workflows/ci.yml` で PR および main への push 時に以下を実行します。

- **check**: vp check（整形・lint・型検査） / ユニットテスト / build / storybook build
- **e2e**: Playwright（失敗時はレポートを artifact として保存）

Node.js は `.node-version`、pnpm は `package.json` の `packageManager` から自動で解決されます。GitHub Actions のバージョンも Dependabot で週次更新されます。

## Setup

Node.js / pnpm のバージョンは `.node-version`（Node.js 26 LTS）と `package.json` の `packageManager`（pnpm 12系）で固定しています。`engines.node` は React Router v8 の要件に合わせて `>=22.22.0` です。

```bash
pnpm install --frozen-lockfile

# クローンごとに一度だけ Git hook を有効化
pnpm exec vp config --hooks --no-agent
```

Vite+ はローカル依存として導入済みです。`pnpm exec vp` で直接実行できます。VS Code では推奨拡張をインストールしてください。

フックを有効にすると、このクローンの `core.hooksPath` が切り替わります。独自フックがある場合は先に設定を確認してください。コミット時はステージ済みのファイルに `vp check --fix` を実行します。

## Scripts

```bash
# Start development server
pnpm dev

# Build（typecheck を含む）
pnpm build

# 整形・lint・型検査（CI と同じ）
pnpm check

# 整形のみ（書き換えあり）
pnpm fmt

# Lint
pnpm lint

# Lint & Format の自動修正
pnpm lint:fix

# Typecheck のみ
pnpm typecheck

# テスト（1回実行）
pnpm test

# テスト（watch）
pnpm test:watch

# テスト（カバレッジ付き、coverage/ にレポート出力）
pnpm test:coverage

# Storybook（localhost:6006）
pnpm storybook

# Storybook のビルド（storybook-static/ に出力）
pnpm build-storybook

# E2E テスト（production build に対して実行。初回は pnpm exec playwright install chromium が必要）
pnpm test:e2e

# Preview
pnpm preview
```

## Testing

テスト API は `vite-plus/test` から import します。テストは対象ファイルと同じディレクトリに `<name>.test.ts(x)` として配置します（colocation）。

- QueryClient / Router に依存するコンポーネントは `src/test/utils.tsx` の `renderWithProviders` で描画する（テストごとに新しい QueryClient・`retry: false`・MemoryRouter 付き）
- feature のクエリ境界は `vi.mock` + `vi.hoisted` で制御する（例: `src/features/example/example-list.test.tsx`）
- 環境変数は `vi.stubEnv` / `vi.unstubAllEnvs` で制御する
- カバレッジは v8 プロバイダ。対象外: テスト・stories・`src/test/`・`main.tsx`

E2E テストはユニットテストと異なり `e2e/` ディレクトリに `<name>.spec.ts` として配置します。`webServer` 設定により production build (`pnpm build && pnpm preview`) に対して自動で実行されます。ブラウザを追加する場合は `playwright.config.ts` の `projects` を編集してください。

## Storybook

ストーリーはテストと同様に対象コンポーネントと同じディレクトリに `<name>.stories.tsx` として配置します。

- `.storybook/preview.tsx` でアプリと同等のプロバイダ（QueryClientProvider / MemoryRouter）と `index.css` をグローバル適用済み。Router や TanStack Query に依存するコンポーネントもそのままストーリー化できます
- 状態を持つコンポーネントはパターンごとにストーリーを分ける（例: `button.stories.tsx` の variant / size / disabled）
- addon-a11y によりアクセシビリティ違反がパネルで検出できます

## Directory Structure

```
src/
├── main.tsx            # エントリポイント（RouterProvider をマウント）
├── app/                # アプリケーション全体の設定
│   ├── providers.tsx   # QueryClientProvider などのプロバイダ
│   └── router.tsx      # createBrowserRouter によるルート定義
├── routes/             # ルート（ページ）コンポーネント
│   ├── root.tsx        # レイアウト（Outlet を描画）
│   ├── home.tsx
│   └── not-found.tsx   # 404（path: "*"）
├── components/         # ドメイン非依存の汎用コンポーネント
│   ├── button.tsx      # cva によるバリアント付き Button
│   ├── fallback-page.tsx # 404・エラー画面の共通レイアウト
│   └── route-error.tsx # ルートの ErrorBoundary
├── features/           # 機能単位のモジュール（コンポーネント・hooks・クエリ）
├── lib/                # env / fetcher / utils などの基盤ユーティリティ
├── hooks/              # 汎用カスタムフック（必要になったら作成）
└── test/               # テストのセットアップと共通ユーティリティ
```

### 規約

- ファイル名は **kebab-case**、コンポーネント名は **PascalCase**（例: `route-error.tsx` → `RouteError`）
- ルートコンポーネントは `routes/` に `<name>.tsx` として配置し、`router.tsx` から `lazy` で読み込む（コード分割）
- 複数ルートで使うドメイン非依存の部品は `components/`、機能に閉じる部品は `features/<name>/` に配置する
- ルートには `ErrorBoundary` として `RouteError` を指定し、例外時のフォールバックを統一する
- `components/`・`features/`・`hooks/`・`lib/` から `app/`・`routes/`・他の feature を import しない。複数の feature は `routes/` で組み合わせる
- 同じディレクトリ・同じ feature 内は相対パス、それ以外は `@/` で import する（上の制限は lint で検査しているが、`../other-feature/api` のように feature 間を相対パスでまたぐ import は検出できない）

## Coding Rules

lint で判定できるルールは `vite.config.ts` の `lint` で error にしており、違反があると `pnpm check`・コミット時のフック・CI が失敗します。

| ルール                                                           | lint                                  |
| ---------------------------------------------------------------- | ------------------------------------- |
| non-null assertion（`!`）を使わない                              | `typescript/no-non-null-assertion`    |
| 型を狭める `as` を使わない。`unknown` で受けて型ガードで絞り込む | `typescript/no-unsafe-type-assertion` |
| `any` を使わない                                                 | `typescript/no-explicit-any`          |
| `===` / `!==` で比較する                                         | `eqeqeq`                              |
| Hook は条件分岐の中や早期 return の後で呼ばない                  | `react/rules-of-hooks`                |
| `useEffect` / `useMemo` / `useCallback` の依存配列を正しく書く   | `react/exhaustive-deps`               |
| `useEffect` + `setState` で算出値を同期しない                    | `react/set-state-in-effect`           |
| `document.addEventListener` を使わない                           | `no-restricted-properties`            |

次のルールは lint で判定できないため、レビューで確認します。

- props や他の state から計算できる値は state にせず、レンダリング中に計算する
- `useState` / `useEffect` / `useRef` は、イベントハンドラ・`key` によるリセット・TanStack Query などで代替できないときだけ使う
- `useState` の updater 関数は純関数にする（API 呼び出しや他の `setState` を中に書かない）
- `useMemo` / `useCallback` は、重い計算、`memo` 化した子に渡す値、Hook の依存配列に入る値に限って使う

ほかに手段がなくルールを外す場合は、該当行だけを理由付きで無効化します。

```ts
// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- ライブラリの型定義が誤っているため
```

## Data Fetching

サーバー状態は TanStack Query で管理します。`src/app/providers.tsx` の `AppProviders` が `QueryClientProvider` を提供し、開発時は DevTools が有効になります。

- クエリ定義は `queryOptions()` で feature ごとに作成する（例: `src/features/example/api.ts`）
- API 呼び出しには `src/lib/fetcher.ts` の `fetcher` を使う（`VITE_API_BASE_URL` をベースにし、非 2xx を `FetchError` として throw）。戻り値は `unknown` なので、検証する関数を通して型を付ける
- デフォルトオプションは `src/lib/query-client.ts` で一元管理（`staleTime: 30s` / `retry: 1`）

```ts
const { data, isPending, isError, error } = useQuery(exampleQueryOptions);
```

検証する関数は型ガードで書けます。zod などを導入した場合は `schema.parse()` に置き換えられます。

```ts
function isExampleItem(value: unknown): value is ExampleItem {
	return (
		typeof value === "object" &&
		value !== null &&
		"id" in value &&
		typeof value.id === "number" &&
		"title" in value &&
		typeof value.title === "string"
	);
}

function parseExampleItems(data: unknown): ExampleItem[] {
	if (!Array.isArray(data) || !data.every(isExampleItem)) {
		throw new Error("Unexpected response: /example");
	}
	return data;
}

async function fetchExampleItems(): Promise<ExampleItem[]> {
	return parseExampleItems(await fetcher("/example"));
}
```

`src/features/example/` は雛形です。実際の開発では削除して、feature ごとに同じ構成（`api.ts` + コンポーネント）を作成してください。

## Environment Variables

環境変数は `.env.sample` をコピーして `.env` を作成します（Vite では `VITE_` から始まる変数だけがクライアントに公開されます）。

```bash
cp .env.sample .env
```

アプリコードからは `import.meta.env` を直接参照せず、`src/lib/env.ts` 経由でアクセスします。必須変数は未設定時にエラーになるため、追加時は `env.ts`・`.env.sample`・`vite-env.d.ts` の3箇所を更新してください。

```ts
import { env } from "@/lib/env";

env.apiBaseUrl; // string（未設定なら throw）
```

## Path Alias

`@/` は `src/` を指します（`vite.config.ts` と `tsconfig.*.json` の `paths` で設定）。

```ts
import { Button } from "@/components/button";
```

## Architecture Decision Records

アーキテクチャ上の意思決定（ライブラリ選定・配置規約など）とその理由は [docs/adr/](./docs/adr/) に記録しています。新しい決定を行う際は ADR を追加してください。

## Notes

- `react` と `react-dom` はバージョンを完全一致させる必要があります（ずれると実行時に `Incompatible React versions` エラーになります）。Dependabot は `groups` で両方を同じ PR で上げる設定にしています。
