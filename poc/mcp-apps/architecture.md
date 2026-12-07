# ChatGPT を主 UI にする構成案

起動時刻検索を最初の対象とする。ChatGPT が自然文で条件を受け取り、利用者のブラウザで動く小さなパネルが GPU 探索を実行する。リモート MCP サーバーの仕事は条件の検証とパネルの配信で完結する。探索ジョブ用のデータベースやサーバー GPU は必要ない。

Windows 上の ChatGPT Web では、固定の架空プロフィールと4秒分の条件で、GPU 探索から次の返答まで通った。PoC の `open_gpu_probe` は引数を取らず、条件はビルド時に埋め込む。以下の会話入力、プロフィールの扱い、長時間の実行、公開配布は次の実装に向けた提案である。[ホスト別の実測値と再現手順](README.md)

## 会話から Worker に条件を渡す

たとえば「9月18日の正午から4秒間、MT seed 6F4EBA05 を探して」と頼み、年が会話で確定していなければ ChatGPT が年を聞き返す。2010年と確定した場合のツール `prepare_datetime_search` の引数案を示す。日付の両端を含み、各日の時・分・秒をそれぞれの範囲で探索する。時刻は DS 本体の時計として扱う。

```json
{
  "dateFrom": "2010-09-18",
  "dateTo": "2010-09-18",
  "hours": [12, 12],
  "minutes": [0, 0],
  "seconds": [0, 3],
  "targetMtSeeds": ["6F4EBA05"],
  "buttons": []
}
```

1. ChatGPT が MCP の `tools/call` で引数を送る。サーバーはスキーマと日付の実在性、範囲の順序、MT seed の桁数などを検証する。正常時は「条件を受け付けました」を `content` に、正規化した条件と実行を識別する `runId` をツール結果の `_meta` に入れる。ツール定義の `_meta.ui.resourceUri` でパネルを指定する。ChatGPT では結果の `_meta` はコンポーネントから読める。検索条件として会話に書いた部分は、モデルとサーバーにも届く。[MCP サーバーのツールと結果](https://developers.openai.com/plugins/build/mcp-server)
2. パネルは `app.connect()` の前に `toolresult` のリスナーを登録する。成功した結果から条件を取り出し、パネル側でも型を確認する。入力途中の `toolinputpartial` や同じ結果の再通知で Worker を起動しない。利用者には「2010-09-18 12:00:00〜03・対象 seed 1件」のように、解釈した条件を表示する。[MCP Apps の通知とライフサイクル](https://apps.extensions.modelcontextprotocol.io/api/documents/overview.html)
3. DS 機種、ソフト、言語、MAC、Timer0／VCount はパネル内で選択・入力するローカルプロフィールから補う。既存 Web 版の保存領域は別オリジンのパネルから引き継げると仮定せず、初回は設定の取り込みまたは手入力を用意する。実機 MAC をチャットの質問、ツール引数、URL、サーバーログに含めずに探索できる。
4. 利用者が開始すると、パネルは条件とプロフィールを既存の `DatetimeSearchContext` と `targetSeeds` に変換し、単一の GPU Worker に渡す。完了時に全一致件数を数え、日時・条件・seed の順で安定して選んだ最大3行を `app.updateModelContext()` に渡す。LCG／MT seed は先頭ゼロを保つ16桁／8桁の16進文字列にする。モデルには件数と抜粋、必要に応じて検索を区別する `runId` を渡す。0件も完了として通知し、中断・失敗を0件扱いしない。更新は前回の内容を置き換えるため、送るたびにその探索の要約だけで意味が通るようにする。[モデルコンテキスト更新仕様](https://apps.extensions.modelcontextprotocol.io/api/interfaces/app.McpUiUpdateModelContextRequest.html)

## Web 版と共有する境界

| 部分 | 既存実装 | 次の実装での扱い |
| --- | --- | --- |
| 条件の組み立て | `src/features/datetime-search/components/datetime-search-page.tsx` の `createSearchRequest` はフォームと Zustand の状態を読む | 条件とプロフィールを引数に受ける関数を切り出す。Web はフォーム、パネルはツール結果から同じ関数を使い、seed の変換・検証と `estimateDatetimeSearchResults` の見積もりも共有する |
| 探索の実行 | `use-datetime-search.ts` はタスク生成とストアへの反映を担当。`src/services/worker-pool.ts` が Worker を生成 | `GpuMtseedSearchTask` と開始・進捗・結果・中断のメッセージ型を共有する。Worker の生成箇所に Web 用のモジュール URL、パネル用の同梱 Blob を渡せるようにする。React フックとストア同期は Web 画面に残す |
| 計算本体 | `src/workers/gpu.worker.ts`、Rust の `GpuDatetimeSearchIterator`、wgpu と WGSL | 同じソースから両方をビルドする。パネルは PoC と同様に Worker と WASM を同梱する。CPU を選んだ場合は実行方式を明示する |
| 表示と受け渡し | Web は全件表示・条件編集。PoC は各検証段階を表示 | ChatGPT 用に条件要約、開始・中断、進捗、件数だけのパネルを用意する。初回のプロフィール設定と失敗時の再試行・Web 版への導線は必要なときだけ開く |

完了後は「1件一致・会話に反映済み」の一行まで縮められる。パネルが表示されている間に Worker が動く設計とし、会話移動やパネル破棄後の継続を約束しない。中断時には Worker と GPU 資源を解放する。長時間探索での中断・再表示・重複実行、0件と多数一致、会話で条件を変えた2回目の探索を次の実機試験に含める。

埋め込みで GPU を取得できない、Worker が起動できない、長時間パネルを開いておけない場合は「Web 版で実行」を表示する。Web 版に渡すのは上記の検索条件だけとし、Web 版自身がローカルプロフィールを使う。初期実装は条件のコピー・取り込みと、結果要約のコピーで往復できる。通常タブからチャットへは利用者が要約を貼り付ける。条件相談、結果の比較、再検索の指示はこの場合も ChatGPT に残る。

## 一般公開と MCP のホスティング

2026-12-08 に確認した公式手順では、開発者が Streamable HTTP に対応する安定した公開 HTTPS エンドポイントを運用する。任意の Node.js 製 MCP サーバーを OpenAI にアップロードして本番稼働させる手順は確認できなかった。Secure MCP Tunnel は今回のような非公開試験に使えるが、それだけでは公開審査の要件を満たさない。[公式のデプロイ要件](https://developers.openai.com/plugins/build/mcp-server)

このアプリでは、既存 Web 版の GitHub Pages を維持し、ツールと UI リソースを返す小さなステートレス Node.js サービスだけを、ドメイン検証と HTTPS に対応したコンテナホストに置く案を採る。GitHub Pages は静的ファイルの配信に使い、MCP の POST はそのサービスで受ける。PoC の `127.0.0.1` 待受と参照ホスト専用の Origin 設定はローカル試験用なので、本番の接続元・プロキシ・CSP に合わせて設定する。

| 順序 | 公開までに用意するもの |
| --- | --- |
| 1. 配布準備 | Platform の公開者確認・提出権限を確認する。プラグインの名称、説明、アイコン、サポート先、プライバシーポリシー、利用規約を揃える。説明には端末内で計算する範囲、会話とサーバーに届く項目を明記する。[審査の前提](https://developers.openai.com/plugins/deploy/app-review)・[提出項目](https://developers.openai.com/plugins/deploy/submission-errors) |
| 2. 本番接続 | 安定した HTTPS の `/mcp` を用意し、指定された `/.well-known/openai-apps-challenge` でドメインを検証する。ツールの `readOnlyHint`、`openWorldHint`、`destructiveHint` を実装に即して宣言し、根拠を記す。公開予定の UI ドメインと CSP で Worker、WASM、実 GPU、次ターンの要約まで再試験する。[ツールスキャンとドメイン検証](https://developers.openai.com/plugins/deploy/submission-errors) |
| 3. 審査・公開 | `plugin.json` と MCP 接続情報を含む配布 ZIP を作り、ポータルにアップロードする。初回の MCP 審査には正常系5件・対象外などの負例3件と操作動画を用意する。ログイン必須なら審査用アカウントも用意する。本番ツールをスキャンして審査に提出し、承認後に公開する。[パッケージの構成](https://developers.openai.com/plugins/build/plugins)・[提出手順](https://developers.openai.com/plugins/deploy/submission) |

最初の判定は、同じモデル入力から合成プロフィールで対照と同じ行が出ること、2回目に時刻をずらすと0件が次の返答に反映されることとする。この2ケースで会話入力と結果更新の両方向を確かめてから、対象端末と探索の種類を広げる。Claude、Gemini は別に検証する。
