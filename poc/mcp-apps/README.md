# MCP Apps パネルでの GPU 起動時刻検索

2026-12-08、Windows 上の ChatGPT Web（Codex のアプリ内ブラウザ）で既存 GPU Worker を実行した。前日に通常タブと公式参照ホストで記録した結果行と一致し、次のユーザーメッセージへの ChatGPT の返答でも一致件数・LCG seed・MT seed がすべて一致した。[通常タブ・参照ホストの記録](measurement.json)・[ChatGPT パネルと返答の記録](chatgpt-measurement.json)

次期構成と公開までの手順は [ChatGPT を主 UI にする構成案](architecture.md) にまとめた。

## 実行経路

対象は 5genSearch-web の `d3c225deb51a46968958187388dd91770113510a`。

1. `src/features/datetime-search/hooks/use-datetime-search.ts` が GPU 用の `gpu-mtseed` タスクに DS 条件・日時範囲・対象 MT seed を設定する。`src/services/worker-pool.ts` は GPU 設定と `navigator.gpu` を見て、単一の module Worker を作る。CPU 用には別の Worker とタスク分割がある。
2. `src/workers/gpu.worker.ts` は bundler 向けの wasm-bindgen モジュールを import する。`vite.config.ts` は Worker にも WASM プラグインを適用する。WASM の初期化後に `health_check()` を通過すると Worker が `ready` を返す。
3. Worker はアダプター情報を取得してから `GpuDatetimeSearchIterator.create()` を呼ぶ。`wasm-pkg/src/gpu/context.rs` は WASM で `BROWSER_WEBGPU` を選び、デバイスを要求する。`datetime_search/iterator.rs` が起動条件の組み合わせとバッチ範囲を管理する。
4. `wasm-pkg/src/gpu/datetime_search/pipeline.rs` は同じディレクトリの `shader.wgsl` をビルド時に取り込む。WGSL が候補ごとに SHA-1 と seed 照合を実行する。`next()` で compute pass を発行し、結果を staging buffer にコピーして `map_async` で読み、日時と LCG seed を復元する。Worker は行、進捗、完了を返す。個体値からの MT seed 全探索は同じ Worker から別の `GpuMtseedSearchIterator` と別の WGSL に進む。今回の実測対象は起動時刻検索。

PoC は React・ストア・WorkerPool の手前を省き、既存の `gpu.worker.ts` に本番と同じメッセージを送る。WASM を同じコミットから `--features gpu --target bundler --release` で別ディレクトリに生成し、Vite で Worker に同梱した。HTML から Blob の module Worker を作るので、パネル表示後の静的アセット取得は不要。参照ホストの iframe、CSP、権限設定は配布実装のまま、待受アドレスだけをループバックに限定した。

## 入力と照合結果

架空の DS Lite、ブラック日本語版、合成 MAC `02:00:00:00:00:01`、Timer0 `0x0C79`、VCount `0x60`、キーなし。2010-09-18 12:00:00 から 12:00:03 の4候補を1バッチで検索した。ビルド時に同じ WASM の CPU 関数 `resolve_seeds` で 12:00:01 の期待行を求め、GPU に渡した探索条件には MT seed のみを使った。CPU は期待値生成にのみ使用する。

| ホスト | アダプター・WGSL | Worker 開始→WASM ready | start→done | 探索ループ | パネルの結果 | ホストの要約受理 | 次ターンのモデル回答 |
| --- | --- | ---: | ---: | ---: | --- | --- | --- |
| 通常タブ | NVIDIA Blackwell、非 fallback、読戻し 42 | 16.9 ms | 100.0 ms | 44.4 ms | 4候補、1件一致 | 対象外 | 対象外 |
| 公式 basic-host | 同上 | 16.1 ms | 123.0 ms | 50.1 ms | 対照と全フィールド一致 | 応答とホストの Model Context の本文を照合 | モデルを接続しない参照ホスト |
| ChatGPT Web | NVIDIA Blackwell、非 fallback、読戻し 42 | 28.8 ms | 193.3 ms | 130.2 ms | 対照と全フィールド一致 | `acknowledged` と入力欄へのコンテキスト添付を確認 | 1件、LCG seed・MT seed がともに一致 |

一致行は 2010-09-18 12:00:01、LCG seed `CCF32915A0C0A504`、MT seed `6F4EBA05`、キー値 0。全3環境でパネルが取得したアダプターは `isFallbackAdapter=false`。探索 Worker は GPU 専用の経路で完了した。wgpu が Worker 内部で選んだアダプターの識別情報は個別に採取していない。表の時間は各ページでの初回実行の測定値で、探索ループは結果の読み戻しを含む。HTML 配信・解析は Worker 時間の外。GPU 単体の処理時間、キャッシュを消去した初回時間、長時間探索の性能は測っていない。

公開用ソースから再ビルドした HTML の SHA-256 は初回の対照実験と一致した。通常タブと参照ホストで再実行し、保存した結果行の全フィールドと、参照ホストのモデルコンテキストを再照合した。

ツールの起動応答に seed は入らない。パネルが描画と期待値照合を終えてから、件数と最大3行の seed だけを `App.updateModelContext()` で送る。参照ホスト側で照合した本文は次のとおり。

```json
{"count":1,"rows":[{"lcgSeed":"CCF32915A0C0A504","mtSeed":"6F4EBA05"}]}
```

## ローカルで再現する

プロジェクトの通常のビルド環境、Chrome、Node.js 24 が必要。以下はリポジトリのルートで実行する。依存とビルド出力は PoC 内に置く。

```powershell
pnpm install --frozen-lockfile
npm ci --prefix poc/mcp-apps --workspaces=false
wasm-pack build wasm-pkg --target bundler --out-dir ../poc/mcp-apps/work/pkg --release -- --features gpu
node poc/mcp-apps/build.mjs
```

参照ホストの初回準備。既に準備済みの作業ディレクトリでは下のサーバー起動から再開できる。

```powershell
git clone https://github.com/modelcontextprotocol/ext-apps.git poc/mcp-apps/work/ext-apps
git -C poc/mcp-apps/work/ext-apps checkout 87bcdc8cb626d214917f7485595169d1540db61d
Copy-Item -Recurse poc/mcp-apps/work/ext-apps/examples/basic-host poc/mcp-apps/work/basic-host
Push-Location poc/mcp-apps/work/basic-host
npm install --workspaces=false
$env:INPUT = 'index.html'
node node_modules/vite/bin/vite.js build
$env:INPUT = 'sandbox.html'
node node_modules/vite/bin/vite.js build
Pop-Location
node poc/mcp-apps/prepare-host.mjs
```

3つの PowerShell で、順に以下の各行を実行する。計測スクリプトは一時プロファイルの Chrome を開き、通常タブ、公式ホストの順でボタンを押し、Git 管理外の `work/measurement.json` に診断情報を保存する。配布用の `measurement.json` には端末一覧、ドライバー、個別のログ、測定時刻の詳細を含めていない。

```powershell
node poc/mcp-apps/server.mjs
node poc/mcp-apps/work/basic-host/serve-local.ts
node poc/mcp-apps/measure.mjs
```

手動では通常タブで `http://127.0.0.1:3001/` を開く。参照ホストでは `http://localhost:8080/` を開き、`open_gpu_probe` → `Call Tool` → パネルの「1バッチを実行」を選ぶ。`127.0.0.1:8081` は参照ホストの sandbox 用。失敗時はパネルの最後の段階とエラーを確認する。`ready` より前なら Worker 生成・WASM 読み込み、`ready` 以降ならデバイス・探索・読み戻し、`display: matched` 以降ならホストへのコンテキスト更新が調査対象になる。

## ChatGPT の確認方法と構成判断

PoC の MCP エンドポイントは `http://127.0.0.1:3001/mcp`。公開せずに接続する経路として Secure MCP Tunnel がある。対象の Platform 組織と ChatGPT ワークスペースを関連付け、ランタイムキーをローカル環境で指定する。接続時は上記 MCP サーバーだけを起動すればよい。[OpenAI の非公開接続手順](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels)

今回、ローカルの `tools/list` は `open_gpu_probe`、`resources/read` は `text/html;profile=mcp-app` のリソースを返した（ともに HTTP 200）。Windows 版 `tunnel-client` v0.0.22 の配布 ZIP の SHA-256 を照合し、CLI の起動を確認した。[公式クライアントの配布元](https://github.com/openai/tunnel-client/releases/latest)

非公開トンネルをテスト用ワークスペースに関連付け、Tunnels の Read と Use のみに制限した有効期限1日のキーで接続した。公式クライアントの `/readyz` と転送先の `tools/list` がそれぞれ HTTP 200 を返した。ChatGPT Web の「プラグイン」→「追加」→「カスタム MCP サーバーを追加」でトンネルを選び、PoC 側は「認証なし」で接続した。「チャットで試す」から検証を開始し、全段階を通過した。検証後に専用キーを失効させ、トンネルとカスタムプラグインを削除した。

再試験時は上記の公式配布元から Windows クライアントを取得し、検証済みの実行ファイルを `work/tunnel-client/` に展開する。以下は接続設定を再現する手順。既に `gen5-gpu` がある場合は `init` を省く。Platform で発行したトンネル ID と専用のランタイムキーをそれぞれ環境変数 `CONTROL_PLANE_TUNNEL_ID`、`CONTROL_PLANE_API_KEY` に設定したセッションで実行する。キーの値は設定ファイルに書き込まない。管理画面のポートは参照ホストと競合しないよう自動選択する。

```powershell
$client = '.\poc\mcp-apps\work\tunnel-client\tunnel-client.exe'
$profiles = '.\poc\mcp-apps\work\tunnel-profiles'
& $client init --sample sample_mcp_remote_no_auth --profile gen5-gpu --profile-dir $profiles --tunnel-id $env:CONTROL_PLANE_TUNNEL_ID --mcp-server-url http://127.0.0.1:3001/mcp --health-listen-addr 127.0.0.1:0
& $client doctor --profile gen5-gpu --profile-dir $profiles --explain
& $client run --profile gen5-gpu --profile-dir $profiles
```

ChatGPT Web で非公開プラグインのツール一覧に `open_gpu_probe` が出たら、期待値を入力していない新規チャットから呼び出す。パネルで実行し、`display` と `context` を個別に記録する。次にユーザーが「直前の探索の一致件数と、先頭行の LCG seed と MT seed を16進数で答えて」と送る。追加のツール呼び出し、画像添付、値の貼り付けをせず、返答の3値が保存済みの対照と一致したときだけ会話での利用を確認済みにする。仕様ではコンテキスト更新が前の更新を置き換え、次のユーザーメッセージまでモデルへの送信を遅らせる場合がある。[MCP Apps 概要](https://apps.extensions.modelcontextprotocol.io/api/documents/overview.html)・[更新リクエストの仕様](https://apps.extensions.modelcontextprotocol.io/api/interfaces/app.McpUiUpdateModelContextRequest.html)

次期構成では、ChatGPT を検索条件の入力と候補比較に使い、パネルから既存の GPU Worker に探索を渡す構成を推奨する。MCP サーバーはツール宣言と UI 配信を担当し、パネルからチャットに返す値を一致件数と選択した数件に絞る。本検証の範囲は Windows 上での起動時刻検索1バッチで、長時間探索、他端末、Claude と Gemini は未測定。埋め込みで Worker または WebGPU を使えない端末には、通常タブで既存 Web 版を開く経路を設ける。Web 版に件数と選択した seed のコピー機能を用意すれば、チャットに条件・候補比較・次の操作の相談を残せる。
