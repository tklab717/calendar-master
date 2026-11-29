# リリース手順

## 1. 検証

```
node tools/check.mjs
```

- 日付の連続、イラスト名の存在、選択肢の形式（イラスト／文字の混在なし）、必須項目、JSの構文を確認する
- `index.html#icons` を開いて新しいイラストを目視確認する
- `index.html` をブラウザで開き、新しい日を1日分通しで遊ぶ（「はじめる」→3問→スタンプ）

## 2. バージョン更新

- `index.html` の `const VERSION='v0.0.x'`
- `CHANGELOG.md` の先頭に新しい節を追加
- `README.md` の「現在のバージョン」と収録期間
- `CLAUDE.md` の「現在地」と `docs/CONTENT_GUIDE.md` の収録済みテーマ一覧

番号の付け方：内容の追加・小さな機能追加は3桁目（v0.0.3）、大きな機能追加は2桁目（v0.1.0）。

## 3. コミットとタグ

```
git add -A
git commit -m "v0.0.x: 変更の要約"
git tag v0.0.x
```

Claude がPCのフォルダで git を使う場合の注意：
- 先に `device_request_delete_permission` でこのフォルダの削除許可をもらう（無いと git が `.lock` を消せず失敗する）
- コミット作成者は `-c user.name="TK" -c user.email="tom@toms-pc.local"` を付ける
- ファイルを書き込んだら `wc -c` や `grep` で中身が新しくなったことを確かめてからコミットする（v0.0.2 で古い内容が書き込まれたことがある）

## 4. 公開（ユーザーがPCで実行）

```
cd ~/Claude/Projects/calendar-master && git push origin main --tags
```

数分後に https://tklab717.github.io/calendar-master/ に反映される。iPad で古い画面が出るときは、ホーム画面のアプリを一度閉じて開き直す。

## 履歴

| バージョン | 日付 | 内容 |
|---|---|---|
| v0.0.1 | 2026-11-15 | 初回公開。11/15〜11/28（タグ未設定） |
| v0.0.2 | 2026-11-29 | 11/29〜12/31 を追加、月別スタンプ表示 |
