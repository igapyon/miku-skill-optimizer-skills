# miku-skill-optimizer-skills

Agent Skill の意味理解、情報取得、処理実行を最適化します。利用者が挙動や副作用を理解できるか、必要な権限に収まっているかも検査します。対象スキルと改善したい操作を指定すると、調査結果、許可範囲内の変更、検証結果を報告します。

通常はローカルの資料を読み、編集依頼に応じて対象ファイルを更新します。モデルを使う比較試験では Codex 経由で入力や試験データを設定先に送信する場合があります。[利用例と操作範囲](skills/igapyon-miku-skill-optimizer/README.md)を参照してください。

## 利用

対象の Agent Skill と、確認・改善したい内容を指定します。例えば、次のように依頼できます。

- 「この Agent Skill を検査して、根拠と改善案を報告して」
- 「検査結果をもとに、検索しやすさを改善して」
- 「このスキルの外部通信と副作用の説明が実装と一致するか確認して」

検査では、まずソースと資料を読みます。実行時の挙動を確認する必要がある場合は、変更前の動作も調べます。改善を依頼された場合は、変更後に必要な検証を行い、比較可能な動作は変更前と同等の条件で確認します。

検査結果は、理解しやすさ、情報の発見しやすさ、実行と信頼性、セキュリティ、透明性、保守性、効率性の観点で整理します。各所見の根拠、改善案、未確認事項と、相反する目標のトレードオフを報告します。[検査項目](skills/igapyon-miku-skill-optimizer/references/evaluation/static-inspection.md)と[レポート様式](skills/igapyon-miku-skill-optimizer/references/reporting/inspection-report.md)を参照できます。

## 導入

正本は `skills/igapyon-miku-skill-optimizer/` です。Agent Skills 対応環境にこのディレクトリを導入し、`igapyon-miku-skill-optimizer` を指定します。

Codex へローカル同期する場合、次の `rsync --delete` は同期元に存在しないファイルを同期先のスキルディレクトリから削除します。同期先の内容を確認してから実行してください。

```sh
mkdir -p ~/.codex/skills/igapyon-miku-skill-optimizer
rsync -a --delete skills/igapyon-miku-skill-optimizer/ ~/.codex/skills/igapyon-miku-skill-optimizer/
```

詳しい利用方法、モデル方針と試験時の操作は [スキルの README](skills/igapyon-miku-skill-optimizer/README.md) に記載しています。

## 開発と配布

Node.js 22 以上が必要です。`npm test` でテストし、`npm run build:bundle:zip` で `bundle/igapyon-miku-skill-optimizer-skills-0.3.0.zip` を生成します。版数の正本は `package.json`、Git tag は `v<version>` です。GitHub Release 公開時の ZIP 生成を workflow で準備しています。リリースや tag の公開は人が行います。

`workplace/` はローカル作業用で `.gitkeep` 以外を管理しません。`bundle/`、`node_modules/`、ローカルの `.codex/skills/` と `.vscode/mcp.json` は Git 管理外です。共通設計は [miku-soft Reference](docs/miku-soft-reference.md) を参照してください。
