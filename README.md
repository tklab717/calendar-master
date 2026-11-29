# カレンダーマスター

日付から季節や行事を知り、その日に合った話題や行動につなげる、子ども向けの毎日クイズアプリです。
`index.html` 1ファイルだけで動きます。現在のバージョンは v0.0.2（2026年11月15日〜12月31日）。

## ファイル

| ファイル | 役割 | GitHubに上げる |
|---|---|---|
| `index.html` | アプリ本体 | 必要 |
| `README.md` / `CHANGELOG.md` | 説明と変更履歴 | 任意 |
| `deploy.html` | ブラウザからGitHubへ反映するローカル用ツール | 上げない（`.gitignore` で除外） |

## 公開の手順（GitHub Pages）

1. GitHubで公開（Public）リポジトリを作る（例：`calendar-master`）。
2. fine-grained personal access token を作る。対象はこのリポジトリ1つ、権限は Contents: Read and write のみ。
3. `deploy.html` をブラウザで開き、ユーザー名・リポジトリ名・トークンを入力、`index.html` を選んで「GitHub に反映する（Push）」を押す。
4. リポジトリの Settings → Pages で、Source を「Deploy from a branch」、Branch を `main` / `(root)` にして保存。
5. 数分後、`https://<ユーザー名>.github.io/<リポジトリ名>/` で開ける。

## iPadで使う

1. Safariで上のURLを開く。
2. 共有ボタン →「ホーム画面に追加」。
3. 「おうちの方へ」で呼びかける名前を入力する（名前はiPadの中だけに保存され、GitHubには載りません）。
4. 声が出ないときは、本体の消音と音量を確認する。

## 中身を増やすには

`index.html` の `DAYS` 配列に1日分ずつ追加します（`m` が月、`d` が日）。各問題は最初の選択肢が正解です。選択肢はイラスト付きか文字だけかを、1問の中でそろえてください。
