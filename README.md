# miku-skill-optimizer-skills

Agent Skill の意味理解、情報取得、処理実行を最適化します。利用者が挙動や副作用を理解できるか、必要な権限に収まっているかも検査します。対象スキルと改善したい操作を指定すると、調査結果、許可範囲内の変更、検証結果を報告します。

通常はローカルの資料を読み、編集依頼に応じて対象ファイルを更新します。モデルを使う比較試験では Codex 経由で入力や試験データを設定先に送信する場合があります。[利用例と操作範囲](skills/igapyon-miku-skill-optimizer/README.md)を参照してください。

## 利用

正本は `skills/igapyon-miku-skill-optimizer/` です。Agent Skills 対応環境にこのディレクトリを導入し、`igapyon-miku-skill-optimizer` を指定します。Codex へのローカル同期は、対象ディレクトリの内容を確認してから次を実行します。

```sh
mkdir -p ~/.codex/skills/igapyon-miku-skill-optimizer
rsync -a --delete skills/igapyon-miku-skill-optimizer/ ~/.codex/skills/igapyon-miku-skill-optimizer/
```


## 開発と配布

Node.js 22 以上が必要です。`npm test` でテストし、`npm run build:bundle:zip` で `bundle/igapyon-miku-skill-optimizer-skills-0.2.1.zip` を生成します。版数の正本は `package.json`、Git tag は `v<version>` です。GitHub Release 公開時の ZIP 生成を workflow で準備しています。リリースや tag の公開は人が行います。

`workplace/` はローカル作業用で `.gitkeep` 以外を管理しません。`bundle/`、`node_modules/`、ローカルの `.codex/skills/` と `.vscode/mcp.json` は Git 管理外です。共通設計は [miku-soft Reference](docs/miku-soft-reference.md) を参照してください。
