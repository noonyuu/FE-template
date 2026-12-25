# 0009. スタイリング規約を lint と @theme で強制する

- ステータス: 採用
- 日付: 2026-12-25

## 背景

[0003](./0003-plain-tailwind-with-cva.md) で素の Tailwind + cva を採用したが、クラスの書き方には決まりがなかった。`mt-[20px]` や `text-[#a58000]` のような直書きが混ざると、同じ役割の要素でも値がずれ、デザイン変更時に直す箇所が散らばる。

テンプレートは利用先ごとにデザインが異なるため、特定の見た目を固定せずに書き方だけを揃える必要がある。

## 決定

**プロジェクト固有の値は `src/index.css` の `@theme` / `@utility` / `@custom-variant` に集約し、それ以外の直書きは `oxlint-tailwindcss` を使って `vp check` でエラーにする。** 規約の内容は [docs/styling.md](../styling.md) に置く。

lint で検査できない「`index.css` にセレクタを書かない」「追加したトークンを `cn()` に登録する」はユニットテストで検査する。

## 選択肢と却下理由

- **ドキュメントだけで運用する**: 守られているかの確認がレビュー頼みになる
- **eslint-plugin-better-tailwindcss**: 必要なルールは揃っており Oxlint でも動く。`oxlint-tailwindcss` は Oxlint 専用で依存が Tailwind 関連の2つだけのため、そちらを選んだ
- **標準のカラーパレットを無効にし、独自トークンだけにする**: 統一は強まるが、使い始めるたびに全色を定義する必要がある。ブランドカラーだけをトークンにし、残りは標準パレットを使う

## 影響

- arbitrary value（`[]` と `()`）、`!`、小数ステップ、`max-*:`、`bg-linear-*` や `from-*` などのグラデーション用クラス、`text-5xl` 以上、`style` 属性、`index.css` 以外の CSS がエラーになる
- 標準にない値は `src/index.css` に名前を付けて追加する。色以外は `src/lib/utils.ts` への登録も必要になる
- shadcn/ui など外部のコンポーネントをコピーすると、arbitrary value や小数ステップが多数エラーになる。規約に合わせて書き換えるか、`overrides` で対象ディレクトリを除外する

## 再検討のトリガー

- `oxlint-tailwindcss` が Tailwind や Oxlint の更新に追従しなくなった場合
- `oxlint-disable` が増え、規約が実際のデザインに合わなくなった場合
