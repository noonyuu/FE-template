# スタイリング規約

スタイルは Tailwind のクラスだけで書き、プロジェクト固有の値は `src/index.css` に集めます。デザインを変えるときは `src/index.css` のトークンを差し替え、コンポーネント側には値を直接書きません。

違反は `pnpm check` と `pnpm test` がエラーにします。`h-4 w-4` → `size-4` のような機械的な書き換えは `pnpm lint:fix` で直せます。1つのクラス文字列に複数の違反があると1回では直りきらないため、エラーが残ったら再実行してください。

## 規約

| 規約                                                     | NG                            | OK                                                     |
| -------------------------------------------------------- | ----------------------------- | ------------------------------------------------------ |
| arbitrary value（`[]` と `()`）を使わない                | `mt-[20px]` `bg-(--x)`        | `mt-5`、または `@theme` のトークン                     |
| spacing は `--spacing`（4px）の整数倍にする              | `mt-1.5` `p-2.5`              | `mt-2` `p-3`                                           |
| 文字サイズは `text-xs`〜`text-4xl` から選ぶ              | `text-5xl` `text-[15px]`      | `text-4xl` `text-base`                                 |
| 色は Tailwind パレットか `@theme` のトークンから選ぶ     | `text-[#a58000]`              | `text-neutral-600` `text-brand-600`                    |
| グラデーションと独自アニメーションは `@theme` に定義する | `bg-linear-to-r from-red-500` | `bg-hero` `animate-fade-in`                            |
| `!`（important）を使わない                               | `p-4!`                        | 競合しているクラスを消す。部品の上書きは `cn()` に渡す |
| モバイルファーストで書く                                 | `flex-row max-md:flex-col`    | `flex-col md:flex-row`                                 |
| まとめられるクラスはまとめる                             | `h-4 w-4` `px-2 py-2`         | `size-4` `p-2`                                         |
| クラス名を実行時に組み立てない                           | `` `bg-${color}-500` ``       | `cva` のバリアント、または完全なクラス名の出し分け     |
| CSS ファイル、`<style>`、`style` 属性を使わない          | `import "./card.css"`         | Tailwind のクラス                                      |

- デザインの端数値は最寄りのステップに丸めます（例: 15px → `4`、18px → `4` か `5`）。
- 1px の線や位置合わせには `h-px` や `-mb-px` を使えます。
- `className`、`cn()`、`cva()`、`clsx()` のクラスの並び順は `vp fmt` が揃えます。
- クラス文字列を変数や対応表に置くときは、`cardClass` や `toneClassNames` のように `Class` / `ClassName(s)` / `Classes` で終わる名前にします。lint は名前で判断するため、`tones` や `styles` のような名前だと検査されないことがあります。

## デザインに必要な値が標準にないとき

`src/index.css` に名前を付けて定義します。値を増やす前に、既存のトークンや標準スケールで代用できないかを確認してください。

```css
@theme {
	/* 色 → text-accent-500, bg-accent-500 など */
	--color-accent-500: #a58000;

	/* グラデーション → bg-hero */
	--background-image-hero: linear-gradient(
		135deg,
		var(--color-brand-600),
		var(--color-accent-500)
	);

	/* アニメーション → animate-fade-in */
	--animate-fade-in: fade-in 300ms ease-out;
	@keyframes fade-in {
		from {
			opacity: 0;
		}
	}

	/* 4xl を超える見出し → text-display */
	--text-display: 3.75rem;
	--text-display--line-height: 1;

	/* グリッド → grid-cols-sidebar */
	--grid-template-columns-sidebar: 16rem 1fr;
}

/* 属性セレクタの状態 → state-open:flex */
@custom-variant state-open (&[data-state="open"]);

/* ライブラリが渡す CSS 変数 → w-trigger */
@utility w-trigger {
	width: var(--radix-select-trigger-width);
}
```

ブランドカラーは `--color-brand-*` を差し替えます。段階が足りなければ `--color-brand-50` のように追加してください。

### `cn()` への登録

`cn()` が使う tailwind-merge は `src/index.css` を読みません。色以外のトークンや、`w-trigger` のように標準クラスと同じ接頭辞を持つ `@utility` を追加したら、`src/lib/utils.ts` にも名前を登録します。登録しないと `cn("text-display", "text-white")` から `text-display` が消えるなど、誤った結果になります。

`@theme` のトークンの登録漏れは `pnpm test` が検出します（対象の名前空間は `src/lib/utils.test.ts` の `themeNamespaces`）。`@utility` は検出できません。

```ts
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			animate: ["fade-in"],
			text: ["display"],
		},
		classGroups: {
			"bg-image": [{ bg: ["hero"] }],
			"grid-cols": [{ "grid-cols": ["sidebar"] }],
			w: [{ w: ["trigger"] }],
		},
	},
});
```

### 実行時に決まる値

進捗バーの幅のように、実行時まで決まらない値だけは `style` を使えます。理由を添えて、その行の lint を無効にします。

```tsx
<div
	className="h-2 rounded-full bg-brand-600"
	// oxlint-disable-next-line react/forbid-dom-props -- 進捗率は実行時に決まる
	style={{ width: `${progress}%` }}
/>
```

`<Panel style={...} />` のようにコンポーネントへ渡す場合、無効にするルールは `react/forbid-component-props` です。

## ダークモード

`dark:` は標準では OS の設定に従います。クラスで切り替える場合は `dark` を上書きします。色のトークンをまとめて差し替えたいときは、上書き用の `@utility` を定義します。

```css
@theme {
	--color-surface: var(--color-white);
}

@custom-variant dark (&:where(.dark, .dark *));

@utility theme-dark {
	--color-surface: var(--color-neutral-950);
}
```

`<body class="dark:theme-dark">` とし、`<html>` に `dark` クラスを付けると、`bg-surface` の色が切り替わります。`@theme` に `light-dark()` を書くと、build 後に色が透明になることがあるため使いません。

## スクロールバー

Tailwind の標準ユーティリティで変更できます。

```tsx
<div className="scrollbar-thin scrollbar-thumb-neutral-400 scrollbar-track-transparent overflow-y-auto" />
```

ほかに `scrollbar-none`（非表示）と `scrollbar-gutter-stable`（表示領域の確保）があります。

## 規約を変えるとき

ルールは `vite.config.ts` の `lint.rules`、文字サイズの上限は `src/index.css` の `@theme` にあります。たとえば 2px 刻みの余白が必要なプロジェクトでは、`no-restricted-classes` の小数ステップのパターンを削除します。

ライブラリが要求するクラス名（React Flow の `nodrag` など）は、`no-unknown-classes` の `allowlist` に追加します。

次の項目は自動では検出できないため、レビューで確認します。

- 同じ役割の要素に、場所ごとに違う色や余白を使っていないか
- `src/index.css` に追加した値が規約に沿っているか（`--spacing-gutter: 13px` や、`max-width` を使った `@custom-variant` など）
- 関数の戻り値、引数の既定値、ストーリーの `args` に書いたクラス
- `cn("h-4", "w-4")` のように分かれた冗長なクラスや、`-mt-2 -mb-2`（`-my-2`）などの一部の省略形
- SVG の `fill="#a58000"` のような色の直書き（`fill-brand-600` や `fill-current` を使う）
- `index.html` に書いたクラスと `<style>`
- `oxlint-disable` に理由が書かれているか
