# miku-skill-optimizer-skills

Agent Skills の頻繁な操作を観測し、圧縮案の挙動とコストを比較する Skill-only 製品です。入力は対象の Agent Skill と代表的な操作、出力は承認範囲内の改善と比較結果です。

## 利用

正本は `skills/igapyon-miku-skill-optimizer/` です。Agent Skills 対応環境にこのディレクトリを導入し、`igapyon-miku-skill-optimizer` を指定します。Codex へのローカル同期は、対象ディレクトリの内容を確認してから次を実行します。

```sh
mkdir -p ~/.codex/skills/igapyon-miku-skill-optimizer
rsync -a --delete skills/igapyon-miku-skill-optimizer/ ~/.codex/skills/igapyon-miku-skill-optimizer/
```

既存の `igapyon-skill-compactor` とは別名です。旧スキルの削除や一括配布の移行は行いません。独立プロジェクトの初期版は旧スキルの刷新済みソースを基にしています。

## 開発と配布

Node.js 22 以上が必要です。`npm test` でテストし、`npm run build:bundle:zip` で `bundle/igapyon-miku-skill-optimizer-skills-0.1.0.zip` を生成します。版数の正本は `package.json`、Git tag は `v<version>` です。GitHub Release 公開時の ZIP 生成を workflow で準備しています。リリースや tag の公開は人が行います。

`workplace/` はローカル作業用で `.gitkeep` 以外を管理しません。`bundle/`、`node_modules/`、ローカルの `.codex/skills/` と `.vscode/mcp.json` は Git 管理外です。共通設計は [miku-soft Reference](docs/miku-soft-reference.md) を参照してください。
