# Photo Collage / 写真コラージュ

[![GitHub Pages](https://github.com/ttomohisa/htmlapps-photo-collage/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ttomohisa/htmlapps-photo-collage/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Single HTML](https://img.shields.io/badge/distribution-single%20HTML-0ea5e9)](https://ttomohisa.github.io/htmlapps-photo-collage/)

[English README](README.md)

2〜20枚の写真を1枚にまとめます。写真の縦横比に合う配置を選び、写す範囲を調整して、JPEG・PNG・WebPで保存できます。

## 🚀 デモ

### [GitHub PagesでPhoto Collageを開く](https://ttomohisa.github.io/htmlapps-photo-collage/)

写真の読み込みから保存まで、すべて端末内で処理します。写真をサーバーに送信することはありません。

[![Photo Collageの画面](assets/screenshot.png)](https://ttomohisa.github.io/htmlapps-photo-collage/)

## 主な機能

- **写真に合わせて配置候補を作成** — 2〜20枚の写真を追加すると、実際の縦横比を使って配置候補を作ります。白紙キャンバスから手作業で並べる必要はありません。
- **仕上がりを見ながら配置を比較** — 配置候補にも写真の切り抜き、拡大、回転、余白、背景が反映されます。候補が多いときは「別の配置を見る」で切り替えます。
- **写真を並べ替え** — PCでは写真カードを、スマホではカード右上のつまみをドラッグします。左右の矢印で動かすほか、ファイル名順（昇順・降順）にも並べ替えられます。
- **1枚だけ差し替え** — 写真カードの右下にある矢印ボタンから、同じ枠に別の写真を入れられます。ほかの写真の位置は変わりません。
- **写真ごとの見せ方を調整** — 写真カードの回転ボタンで90°ずつ右回転できます。拡大率は1〜3倍。全体を表示したり、1枚を大きく配置したりできます。
- **比率と余白を調整** — 初期値は4:3です。6種類の比率から選ぶか、縦横の比率を指定できます。写真の間隔、外側の余白、背景色、角の丸みも調整できます。
- **元写真から書き出し** — 長辺は1080・2160・4096pxから選ぶか、数値で指定します。
- **Undo / Redo** — ファイル名順の並べ替え、回転、写真の差し替え、手動並べ替え、配置、切り抜き、仕上げ、保存設定などを最大50操作まで戻せます（PC表示）。
- **PC / タブレット / スマートフォン対応** — PCでは左側に写真・配置・仕上げの設定、右側にプレビューと保存設定を置いて編集できます。高さが足りない場合は、下にスクロールすると保存ボタンが表示されます。PCの「元に戻す」「やり直す」「最初から」はプレビュー上部にあります。タブレットの縦1列表示では、写真の追加欄とプレビューの間に写真一覧が表示されます。スマホでは「写真 / 配置 / 仕上げ / 保存」の4画面で操作し、履歴操作は表示しません。
- **完全ローカル処理** — 登録は不要です。ダウンロードしたHTMLはオフラインでも使えます。

## すぐに使う

### Webで使う

[デモを開く](https://ttomohisa.github.io/htmlapps-photo-collage/)だけで利用できます。インストールやアカウント登録は不要です。

### 単一HTMLをダウンロードして使う

1. [photo-collage.html](https://github.com/ttomohisa/htmlapps-photo-collage/blob/main/photo-collage.html) をダウンロードします。
2. 最新のChrome / Edge / Firefox / Safariで開きます。
3. 写真を追加して、完成したコラージュを端末へ保存します。

### ビルドして使う

1. このリポジトリをダウンロードまたはcloneします。
2. Windowsで `build-standalone.bat` を実行します。
3. 以下が生成されます。
   - `dist/index.html` — 読みやすい自己完結HTML
   - `dist/index.self-extract.html` — gzip自己展開型単一HTML
   - `photo-collage.html` — repository rootの読みやすいcopy
4. 必要なHTMLを任意の場所へコピーして利用します。

アプリを使うだけならPython、Node.js、ローカルWebサーバー、デスクトップアプリのインストールは不要です。

写真が20枚に達するまでは、途中で読み込めないファイルがあっても次のファイルを確認します。上限に達して確認しなかったファイルがある場合は件数を表示します。画像を書き出している間は編集を一時停止し、完了または失敗後に操作を再開できます。編集内容を変更すると前回の書き出し情報は消去されます。

## 写真1枚の調整をリセット

「写真の調整をリセット」で、選択した写真の位置を中央、拡大率を100%、表示方法を「枠いっぱい」、回転を元の向きに戻せます。写真の順序や主役の設定は変わりません。PCでは「元に戻す」で直前の調整を復元できます。初期状態の写真や書き出し中は無効です。

## 使い方

1. 「写真を選択」でJPEG・PNG・WebPの写真を2〜20枚選びます。PCでは写真の追加欄にドロップすることもできます。
2. 必要に応じて手動またはファイル名順（昇順・降順）で並べ替えます。写真カードの回転ボタンで90°ずつ右回転すると、配置候補と保存画像にも反映されます。同じ枠に別の写真を入れるときは、カード右下の差し替えボタンを押します。
3. 「おすすめの配置」から1つ選びます。候補が7件以上あるときだけ「別の配置を見る」が表示され、押すと次のページの先頭の配置に切り替わります。
4. 「枠いっぱい」では、プレビューで写真を動かしたり「拡大」で写す範囲を調整したりできます。写真の端が切れるときは「全体を表示」を選びます。「この写真を大きく」を押すと、選んだ写真を大きく見せる配置を優先します。
5. キャンバス比率、写真間隔、外周余白、背景、透明背景、角丸を調整します。
6. JPEG / PNG / WebP、解像度、画質を選びます。
7. 必要ならファイル名を変更し、「画像を保存」を押します。

ダウンロード先はブラウザーで確認できます。編集すると直前の出力情報が消えます。PCでは「元に戻す」「やり直す」でも消えます。画像の作成中でも処理をやり直すことなく、進捗・結果・エラーや表示中の通知を日本語と英語で切り替えられます。

写真の読み込み中は「読み込みをキャンセル」で中止できます。追加済みの写真・編集内容・元に戻す／やり直す履歴は維持します。再選択すると前の読み込みを中止し、新しく選んだ写真だけを追加します。対応外・破損したファイルは全件失敗した場合も名前を表示し、同じ一組で読み込めた写真は追加します。キャンセルや全件失敗では直前の書き出し結果表示も保持します。

差し替えても、写真の枠・拡大率・表示方法は変わりません。新しい写真の向きを使い、縦横比が違う場合は、元の写真に近い位置が見えるよう調整します。選択を取り消したり、画像を読み込めなかったときは元の写真が残ります。

キャンバス比率の初期値は **4:3** です。透明背景はPNGで利用できます。

右上の「？」で「使い方と注意事項」を開くと、末尾の「アプリ情報」でバージョン、MITライセンスの全文、生成日時（UTC）を確認できます。

### キーボード操作（PC）

| ショートカット | 操作 |
| --- | --- |
| `Ctrl` / `⌘` + `Z` | 元に戻す |
| `Ctrl` / `⌘` + `Shift` + `Z` | やり直す |
| `Ctrl` + `Y` | やり直す |
| プレビューにフォーカスして `←` / `→` / `↑` / `↓` | 「枠いっぱい」の写真を移動 |
| `Shift` + 矢印キー | 大きく位置調整 |
| `Esc` | 開いているダイアログを閉じる |

## スマートフォンでの操作

「写真を選択」で目的の写真が見つからないときは「ファイルから選択」を使います。どちらもJPEG・PNG・WebPが選択対象です。画面下のバーで次の4画面を切り替えます。

- **写真** — 写真の追加、90°回転、差し替え、並べ替え、削除。
- **配置** — レイアウト選択と写真ごとの位置・拡大調整。
- **仕上げ** — 比率、余白、背景、透明背景、角丸。
- **保存** — 「拡大して確認」で仕上がりを見られます。＋／−で倍率を変え、スクロールで見る場所を移動します。「全体を表示」で元の倍率に戻ります。確認画面を閉じて、下の「画像を保存」を押します。

写真が2枚になるまでは「配置 / 仕上げ / 保存」は無効です。

[![Photo Collageのスマートフォン画面](assets/screenshot-mobile.png)](https://ttomohisa.github.io/htmlapps-photo-collage/)

写真を削除する前に確認画面が表示されます。スマホには「元に戻す」がないので、並べ替えを戻すには写真を元の場所に移動してください。

## GitHub Pagesで公開する

このリポジトリには、正式版regressionを実行し、単一HTMLをbuildして `dist/` をGitHub Pagesへ公開するworkflowが含まれています。

1. **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。
2. `main` へpushするか、Actionsから **Deploy standalone app to GitHub Pages** を実行します。
3. 成功後、`https://ttomohisa.github.io/htmlapps-photo-collage/` で利用できます。

## マージ後のタグとGitHub Release

`main` へのマージ後、GitHub Pagesのビルドとデプロイが成功すると、`app.config.json` のバージョンに基づくタグとGitHub Releaseを自動作成します。配布用の単一HTMLと自己展開版を添付します。既存タグを別コミットへ移動せず、同じバージョンで別コミットを公開しようとすると失敗します。マージ操作は手動で行ってください。

## 開発とビルド

```text
.
├─ src/index.template.html                 # アプリ本体
├─ assets/favicon.svg                      # favicon / 左上アイコンの正
├─ assets/screenshot.png                   # 日本語 desktop
├─ assets/screenshot-en.png                # English desktop
├─ assets/screenshot-mobile.png            # 日本語 smartphone
├─ assets/screenshot-mobile-en.png         # English smartphone
├─ scripts/check-photo-collage-release.cjs # 正式版regression
├─ build-standalone.bat                     # Windows build入口
├─ build-standalone.ps1                     # 単一HTML build
├─ dist/index.html                          # 読みやすい生成物
├─ dist/index.self-extract.html             # 自己展開型生成物
└─ .github/workflows/
   ├─ build-standalone.yml                  # Pull Request検証
   └─ deploy-pages.yml                      # GitHub Pages公開
```

Windowsで正式版確認を行う場合：

```powershell
node .\scripts\check-photo-collage-release.cjs
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-powershell-syntax.ps1
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File .\scripts\check-repository.ps1
```

## プライバシーと外部通信

選択した写真と編集状態はブラウザーセッション内で処理します。

- Runtime Content Security Policyは `connect-src 'none'`。
- runtime CDN、remote font、Analytics、Telemetry、外部APIはありません。
- 選択した写真をアプリから外部サーバーへアップロードしません。
- 写真や編集状態をlocalStorage / IndexedDB / Cache Storageへ自動保存しません。
- 出力画像はCanvasから新しくencodeし、元写真のEXIF、GPS、カメラ情報、元ファイル名を意図的にコピーしません。

GitHub Pages版は最初にHTMLを読み込みます。[オフラインで使う](VERIFY_OFFLINE.md)ときはダウンロードしたHTMLを直接開いてください。PCのフッターにあるGitHubリンクを押すと、別のタブで外部サイトが開きます。

## 制限事項

- 1コラージュ2〜20枚。
- 入力はJPEG / PNG / WebP。HEIC / HEIFには正式対応していません。
- テキスト、ステッカー、フィルター、背景除去、完全自由配置、自由角度回転、クラウド保存、共同編集は対象外。
- custom canvas ratioは1:10〜10:1。
- 書き出しは最大辺8192px / 最大32MP。
- PNGは透明背景に対応。JPEGは現在の背景色へflattenします。
- WebP書き出しはブラウザーがCanvas WebP encodeへ対応している場合のみ利用可能です。
- 非常に大きな元写真はブラウザーや端末の画像処理メモリ上限へ達する場合があります。写真は逐次処理し、resource不足を検出した場合は回復案内を表示します。
- 再読み込みやタブを閉じると現在の写真と編集内容は失われます。

## 使用ライブラリ

Photo Collageは現時点で**third-party runtime libraryを内包していません**。File / Blob / Canvas 2D / Pointer Events / image decoding APIなど、ブラウザー標準APIを利用しています。

詳細は [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) を確認してください。

## コントリビューション

バグ報告や機能提案はIssueからお願いします。開発への参加方法は [CONTRIBUTING.md](CONTRIBUTING.md) を確認してください。

## ライセンス

Copyright © 2026 ttomohisa

このプロジェクトは [MIT License](LICENSE) で公開されています。

## バージョンとライセンス

ヘルプの「アプリ情報」で、このファイルの版、生成日時（UTC）、本体のライセンス全文とソースコードの入手先を確認できます。画面幅が820px以下のときも同じ場所から開けます。「バージョン情報をコピー」に含まれるのは公開ビルド情報だけです。入力内容やファイル名は含みません。

## v1.1.6

表示中の通知も言語切り替えに合わせて更新します。スマホではプレビューを確認しやすいように、画面下のバーのすぐ上に通知を表示します。通知本文の下にある操作欄もタップやクリックができます。
