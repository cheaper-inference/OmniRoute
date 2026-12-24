# Skills Framework (日本語)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **真実の情報源:** `src/lib/skills/`と`src/app/api/skills/`

OmniRoute 、言語モデル (および演算子) がファイル システムの読み取りやHTTPリクエストからサンドボックス コードの実行や厳選されたマーケットプレイス スキルまで、再利用可能な機能—を構成できるようにする拡張可能なスキル フレームワークを公開します。

スキルは、バージョン管理され、スキーマ定義された作業単位です。 OmniRoute 、アウトバウンド リクエストにツール定義としてスキルを挿入し、モデルから返されるツール呼び出しをインターセプトし、一致するハンドラーを実行し、サーバー所有のツール ループがオンになっている非ストリーミング リクエストでは結果をモデルにフィードバックして、会話を続行できるようにします ( [「ストリーミングとサーバー所有のツール ループ](#streaming-and-the-server-owned-tool-loop)」を参照)。モデルは実装—決して参照せず、ツール インターフェイスのみを参照します。

---

## エージェント スキル vs オムニ スキル

OmniRouteは、2 つの異なる、しかし補完的なスキル システムがあります。

| 寸法             | **オムニスキル**(このドキュメント)                                       | **エージェントのスキル**                                                              |
| :--------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| 目的             | LLMツール インジェクション+サンドボックス実行                            | 外部エージェントが検出して使用するためのSKILL.mdカタログ                              |
| 真実の情報源     | `src/lib/skills/` +マーケットプレイス                                    | `src/lib/agentSkills/` + `skills/`ディレクトリ                                        |
| ランタイムモード | アウトバウンドリクエストに挿入され、ツール呼び出しイベントで実行されます | 静的マークダウン カタログ+ REST/MCP/A2A検出エンドポイント                             |
| 誰が使うのか     | OmniRoute自体 (コンボ ルーティング、受信LLMコール)                       | 外部エージェント、 MCPクライアント、 A2Aオーケストレーター                            |
| カウント         | 変数 (市場主導型)                                                        | 45 カタログ エントリ (23 API + 21 CLI + 1 config)                                     |
| 形式             | `SkillDefinition`とツールスキーマ+ハンドラー                             | `SKILL.md`フロントマター+マークダウン ボディ                                          |
| 発見             | `/api/skills/*` REST + `omniroute_skills_*` MCP                          | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP + A2A `list-capabilities` |

**オムニスキル**実行エンジン—は、 LLMツールを呼び出したときにOmniRoute 「できること」を定義します。

**エージェントのスキル**OmniRouteのREST APIおよびCLIの使用方法を外部エージェントに説明するドキュメント カタログ—です。エージェント プロンプトに直接入力できる構造化SKILL.mdファイルを使用します。

エージェント スキル カタログ、ジェネレーター、 MCPツール、およびA2Aスキルについては、 [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md)を参照してください。

---

## コンセプト

### スキルソース

スキルの 3 つのソースが同じレジストリ内に共存します。

1. **内蔵スキル**(`src/lib/skills/builtins.ts`) — OmniRouteに同梱されます。一般的なケースをカバーします。
   - `file_read`、 `file_write` — `<DATA_DIR>/skills/workspaces/<hashed-key>/`下の API キーごとのサンドボックス ワークスペース
   - `http_request` —アウトバウンドHTTP `safeOutboundFetch`経由、 `guard: "public-only"`
   - `web_search` —キャッシュを備えたプラガブル検索プロバイダー (`executeWebSearch`)
   - `eval_code` — Docker サンドボックス化された`node`または`python`実行
   - `execute_command` — Docker サンドボックス化されたシェル コマンド
2. **SkillsMP** ( OmniRouteマーケットプレイス) `https://skillsmp.com/api/v1/skills/search`から取得した— 。設定で`skillsmpApiKey`が必要です。
3. **SkillsSH** (`skills.sh`コミュニティ カタログ) `https://skills.sh/api/search`から取得した— 。認証は必要ありません。 GitHub raw から抽出されたSKILL.mdコンテンツ。

単一の「アクティブプロバイダー」は、ダッシュボードがどのカタログからインストールされるかを制御します (`src/lib/skills/providerSettings.ts`)。それを下に切り替えます**設定→メモリとスキル**。デフォルト: `skillsmp`。

### スキルのアイデンティティ

スキルは、メモリ内レジストリ (`src/lib/skills/registry.ts`) の`name@version`によってキー設定されます。バージョンは semver (`^\d+\.\d+\.\d+$`) である必要があります。 `resolveVersion()` 、 `^`、 `~`、 `>`、 `>=`、 `<`、 `<=`、 `==`、および完全一致制約を理解します。

### スキルモード

各スキルには、いつ挿入されるかを制御するランタイム モードがあります。

| モード | 行動                                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------------------- |
| `on`   | 常にツール定義として挿入される                                                                                |
| `off`  | 決して注入されず、決して実行可能ではない                                                                      |
| `auto` | 受信リクエストに対してスコアが付けられます。スコア≥ `AUTO_MIN_SCORE`の場合にのみ挿入されます (デフォルトは 3) |

`auto`は、マーケットプレイスにインストールされたスキルのデフォルトです。 `enabled=true`と`mode="off"`共に「登録されているが非アクティブ」を意味します。レガシー列を介して— `enabled`を切り替えると、 `mode`もバンプされるため、古いコードパスの一貫性が維持されます (`src/app/api/skills/[id]/route.ts`)。

スキルは、 OmniRoute非ストリーミングで実行されるリクエストにのみ挿入されるため、モードに関係なく、 `"stream": true`を使用したリクエストは通常何も取得されません。 [「ストリーミングとサーバー所有のツール ループ」](#streaming-and-the-server-owned-tool-loop)を参照してください。

### ステータス（実行）

スキルの実行は、次のステータス (`src/lib/skills/types.ts`) で`skill_executions`テーブルで追跡されます。

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### レジストリキャッシュ

`SkillRegistry`は、60 秒のTTLキャッシュ (`registry.ts:14`) を備えたシングルトンです。 `loadFromDatabase()`はべき等であり、 `pendingLoad`を介して同時呼び出しを重複排除します。書き込み (`register`/`unregister`/`unregisterById`) を行うとキャッシュが無効になります。 `getSkillVersions(name)`および`resolveVersion(name, constraint)`を介してバージョンを検索します。

### プロバイダー対応のインジェクション

`src/lib/skills/injection.ts`の`injectSkills()`は、登録されたスキルをプロバイダー固有のツール定義に変換するエントリ ポイントです。

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

ツール名は`name@version`としてエンコードされるため、モデルがコールバックするときにハンドラーは正しいバージョンを選択できます。

### AUTOスコアリング

`mode="auto"`の場合、各候補スキルはリクエスト コンテキスト ( `injection.ts`の`scoreAutoSkill()` ) に対してスコア付けされます。

| 信号                                                           | ポイント          |
| -------------------------------------------------------------- | ----------------- |
| スキル名は文脈内でそのまま表示されます                         | +6                |
| 各名前トークンはコンテキスト トークンと一致します              | +2                |
| 各タグの部分文字列はコンテキストと一致します                   | +3                |
| 各説明トークンはコンテキストと一致します                       | +1                |
| バックグラウンドの理由が名前トークンと一致する                 | +トークンごとに 2 |
| バックグラウンド理由がタグと一致する                           | +トークンごとに 2 |
| タグ内のプロバイダー ヒントがリクエスト プロバイダーと一致する | +2 / −2           |

`score >= AUTO_MIN_SCORE = 3`を備えたトップ`AUTO_MAX_SKILLS = 5`スキルが注入されます。同点は`installCount` (desc)、次にアルファベット順の名前 (`injection.ts:225-235`) によって分割されます。

### ツールコールインターセプト

`src/lib/skills/interception.ts`の`handleToolCallExecution()`は、アップストリームがツール呼び出し応答を返した後、チャット ハンドラーによって呼び出されます。

1. `extractToolCalls()`プロバイダー固有の形状 (OpenAI `tool_calls` / 応答`function_call`、 Anthropic `tool_use`、 Gemini `functionCalls`) を読み取ります。
2. 組み込みツールのエイリアス (例: `omniroute_web_search` → `web_search`) が最初に解決されます。組み込みハンドラーはインラインで実行されます。
3. それ以外のものはすべて`skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`経由でルーティングされます。
4. Anthropicユーザー メッセージ内でのみ`tool_result`ブロックを受け入れるため、結果は応答に結合されます。チャット コンプリーションの`tool_results`配列、応答APIの`function_call_output`項目、 Anthropicメッセージのプレーン アシスタント テキスト ブロックです。例外は`omniroute_web_search`で、これは`server_tool_use` + `web_search_tool_result`ペアになります。

実行コンテキストの`customSkillExecutionEnabled` `false`に設定すると、組み込みインターセプトのみを許可できます (ユーザー定義のハンドラーを明示的に無効にするリクエスト パスによって使用されます)。

### ストリーミングとサーバー所有のツール ループ

スキルと組み込みメモリ ツールは、 OmniRoute非ストリーミング (`open-sse/handlers/chatCore/memorySkillsInjection.ts`) で実行されるリクエストにのみ挿入されます。 OmniRoute非ストリーミング パス上でのみツール呼び出しをインターセプトし、ストリーミング クライアントはそのツール自体を実行するため、 `"stream": true`によるリクエストは挿入されたツールを取得せず、宣言していないツールが渡されることはありません。例外は、ストリーミング応答APIクライアント、またはCursorにルーティングされたClaudeクライアントで、 OmniRoute独自のフォールバックに置き換える`web_search`ツールを宣言します。 OmniRoute非ストリーミングを要求して実行され、最終応答をSSE (`open-sse/handlers/chatCore.ts`) として再生するため、以下の非ストリーミング ルールに従います。スキルやメモリが必要なストリーミング エージェントは、代わりに`omniroute_skills_*`ツール ( [MCPツール」](#mcp-tools)を参照) および`omniroute_memory_*`ツールを使用して、 MCP経由でそれらを呼び出すことができます。

非ストリーミング リクエストの場合、モデルが挿入されたスキルを呼び出した後に何が起こるかは、デフォルトではオフになっている`SERVER_OWNED_TOOL_LOOP_ENABLED`機能フラグ ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ) によって異なります。

- **フラグをオフにします (デフォルト)。** [「ツール呼び出しインターセプト」](#tool-call-interception)で説明されているように、 OmniRouteスキルを実行し、結果を応答に追加しますが、モデルを再度呼び出すことはないため、モデルが結果を確認することはありません。チャット完了でも、応答はモデルのツール呼び出し (`finish_reason: "tool_calls"`) で終了し、出力は`tool_results`に送信されます。続行するには、クライアント自体が結果を送り返す必要があります。
- **フラグを立てます。**チャット完了 (`/v1/chat/completions`) およびAnthropicメッセージ (`/v1/messages`) の場合、 OmniRouteスキルの結果をモデルに送り返し、モデルの次の回答 (`src/lib/skills/serverOwnedToolLoop.ts`) を返します。 120 秒のバジェット (`LOOP_BUDGET_MS`) 内で最大 3 回のフォローアップ コール (`MAX_FOLLOW_UPS`) を実行します。モデルがクライアントが宣言したツールも呼び出すとき、ツールの出力がサイズ制限に達するとき、またはフォローアップ数または時間予算が使い果たされるとき、ループは早期に停止し、応答にはそれまでに収集されたスキル結果が含まれます。

ループはこれら 2 つのAPIsに対してのみ実行されます。フラグ (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`) が何であれ、ストリーミング リクエストやレスポンスAPI (`/v1/responses`) に対しては実行されません。ストリーミングリクエストでの実行は[#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478)で追跡されます。

---

## Docker サンドボックス

組み込みではないコードパス（`eval_code`、`execute_command`）は、`SandboxRunner`（`src/lib/skills/sandbox.ts`）を介して Docker 内で実行されます。各コンテナは以下の設定で起動されます。

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (readOnly=true の場合)
```

デフォルト（`SandboxRunner.DEFAULT_CONFIG`）：

| フィールド       | デフォルト      | 注記                                                      |
| ---------------- | --------------- | --------------------------------------------------------- |
| `cpuLimit`       | 100 (= 0.1 CPU) | `--cpus` に渡す前に 1000 で除算                           |
| `memoryLimit`    | 256 MB          | ハードリミット                                            |
| `timeout`        | 30000 ms        | `SIGTERM` + `docker kill` によるソフトキル                |
| `networkEnabled` | `false`         | `--network none` になる                                   |
| `readOnly`       | `true`          | ルート FS は読み取り専用。`/tmp` と `/workspace` は tmpfs |

シャットダウン用に `SandboxRunner.kill(id)` と `killAll()` が公開されています。実行中のコンテナは `runningContainers: Map<string, ChildProcess>` で追跡されます。

### サンドボックス環境変数

`src/lib/skills/builtins.ts` 内の `process.env` を介して設定されます。

| 環境変数                          | デフォルト       | 目的                                                                                        |
| --------------------------------- | ---------------- | ------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB) | `file_read` と `file_write` の上限                                                          |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`         | `http_request` のレスポンス本文の上限                                                       |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`         | 呼び出し元に返される stdout/stderr の上限                                                   |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`          | サンドボックス化されたコマンドのデフォルトタイムアウト。上限は 60 s                         |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`          | 外向き通信のマスターゲート。呼び出しごとのオプトインを許可するには `1` または `true` に設定 |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | （以下を参照）   | Docker イメージのカンマ区切り許可リスト                                                     |

デフォルトで許可されるイメージ：`alpine:3.20`、`node:22-alpine`、`python:3.12-alpine`。`SKILLS_ALLOWED_SANDBOX_IMAGES` による追加分はデフォルトとマージされ、未知のイメージは `normalizeImage()` によって拒否されます。

> 注：独立した `SKILLS_EXECUTION_TIMEOUT_MS` 環境変数はありません。サンドボックス外のハンドラーのタイムアウトは `SkillExecutor`（`executor.ts:13`）内で 30 s にハードコードされていますが、実行時に `skillExecutor.setTimeout(ms)` で上書きできます。

### ワークスペースの分離

`file_read` と `file_write` は、すべてのパスを API キーごとのワークスペース `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/` を基準として解決します。パストラバーサル（`..`）および禁止セグメント（`.env`、`.git`、`.ssh`、`.omniroute`、`.codex`、`secrets`）は、ディスク I/O が行われる前に拒否されます。

### HTTP の堅牢化

`http_request`（`builtins.ts:257`）：

- メソッドの許可リスト：`GET, HEAD, POST, PUT, PATCH, DELETE`
- ブロックされる外向きヘッダー：`host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- リダイレクトは無効（`allowRedirect: false`）
- `guard: "public-only"` を指定した `safeOutboundFetch` 経由でルーティング（プライベート／ループバック範囲をブロック）
- レスポンスは `SKILLS_MAX_HTTP_RESPONSE_BYTES` で切り詰められ、クライアントには `truncated: true` が返される

---

## ストレージ

スキーマは、次の2つのマイグレーションにあります。

- `src/lib/db/migrations/016_create_skills.sql` — 基本となる `skills` および `skill_executions` テーブルを作成し、`(api_key_id, name)` と `(skill_id, status, created_at)` にインデックスを設定します。
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — `skills` に `mode`、`source_provider`、`tags`（JSON）、`install_count` を追加します。

`skill_executions.status` はデータベースレベルで制約されています：`CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`。

---

## REST API

すべてのエンドポイントは`src/app/api/skills/`の下に存在します。管理エンドポイント (`/api/skills`、 `/api/skills/[id]`、 `/api/skills/install`) には以下が必要です**管理認証**`requireManagementAuth()`経由で。 marketplace/installフローは、より軽い`isAuthenticated()` (セッションまたはAPIキー) を使用します。

| 終点 | 方法 | 目的 |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | 登録されているスキルを一覧表示します。 `?q=`、 `?mode=on                        | off | auto`、 `?source=skillsmp | skillssh | local`、ページネーションをサポート |
| `/api/skills/[id]` | PUT | `enabled`または`mode`を更新する |
| `/api/skills/[id]` | DELETE | IDで登録を解除する |
| `/api/skills/install` | POST | カスタム スキル (ハンドラー コード+スキーマ) をインストールする |
| `/api/skills/marketplace` | GET | SkillsMPカタログを検索します ( `q`が空の場合、一般的なデフォルトを返します) |
| `/api/skills/marketplace/install` | POST | SkillsMPスキルをインストールします (アクティブなプロバイダー= `skillsmp`が必要です) |
| `/api/skills/skillssh` | GET | skills.shカタログを検索します (`?q=&limit=`、上限は 100) |
| `/api/skills/skillssh/install` | POST | skills.shスキルをインストールします (アクティブなプロバイダー= `skillssh`が必要です) |
| `/api/skills/executions` | GET | ページ分割された実行履歴 (`?apiKeyId=`) |
| `/api/skills/executions` | POST | 登録されたスキルをアドホックに実行する |

`POST /api/skills/executions`エンドポイントは、 `settings.skillsEnabled === false` (`executor.ts:42-45`) の場合は`{ error: "Skills execution is disabled..." }`とともにHTTP `503`を返します。オペレータはマスター スイッチを次から切り替えることができます。**設定→ AI** 。

### 例: カスタムスキルをインストールする

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

`handlerCode`文字列は**ハンドラー名の検索**—実行可能コードではありません。エグゼキューターは`skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`) を介してそれをマップします。マーケットプレイス インストールでは、代わりに`SKILL.md`テキストがこのフィールドに保存されます。モデルがそのようなツールを呼び出すと、 OmniRouteツールの結果としてそのテキストを最大 32,000 文字で返し、切り捨てられた場合は通知を付けます。ユーザーが指定した任意のソースは評価されず、マーケットプレイスからのコードは実行されません。

---

## MCP ツール

4 つの MCP ツールがスキル機能をラップしています（`open-sse/mcp-server/tools/skillTools.ts`）。これらは MCP サーバーの起動時に自動登録されます。

| ツール                        | 説明                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------- |
| `omniroute_skills_list`       | スキルを一覧表示します。オプションのフィルター: `apiKeyId`、`name`、`enabled` |
| `omniroute_skills_enable`     | `skillId` を指定してスキルを有効化または無効化します                          |
| `omniroute_skills_execute`    | 入力ペイロードを使用してスキルを実行します                                    |
| `omniroute_skills_executions` | 最近の実行履歴（デフォルト 50 件、最大 100 件）                               |

トランスポートの設定とスコープの割り当てについては、[MCP-SERVER.md](./MCP-SERVER.md)を参照してください。

---

## 新しい組み込みスキルの追加

1. **ハンドラーを定義する**`src/lib/skills/builtins.ts`で。署名: `(input, { apiKeyId, sessionId }) => Promise<output>`。
2. **サンドボックス化されたコードパス?** `sandboxRunner.run(image, command, env, sandboxConfig({...}))`に電話します。ホワイトリストに対して`normalizeImage()`使用します。
3. **ファイルシステムのパス?**ディスクに触れる前に必ず`resolveWorkspacePath(input, context)`を通過してください。
4. **ネットワーク通話?** `safeOutboundFetch` `guard: "public-only"`とともに使用します。 `sanitizeHeaders()`経由でヘッダーをサニタイズします。
5. **登録する**`builtinSkills`にエントリを追加します。
6. **組み込みツールのエイリアスをワイヤリングする**(オプション) 上流モデルが別の名前を発行する場合、 `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) 内。
7. **テスト**`src/lib/skills/__tests__/` (Vitest) で。

---

## カスタム（非組み込み）スキルの追加

1. プロセスの起動時にハンドラーを登録します。
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. `POST /api/skills/install` を介してスキルを挿入します（`handlerCode` フィールドは登録済みのハンドラー名と一致する必要があります）。
3. `PUT /api/skills/[id]` を介して `mode` を `on` または `auto` に切り替えます。

---

## 運用上のヒント

- **マスタースイッチ:** `settings.skillsEnabled = false` にすると、すべての実行がブロックされ、`/api/skills/executions` は HTTP `503` を返します。レジストリの読み込みは継続されます。
- **外向き通信の制限:** 完全にエアギャップされたサンドボックスを維持するには、`SKILLS_SANDBOX_NETWORK_ENABLED` を未設定（デフォルト）のままにします。呼び出しごとの `networkEnabled: true` でも、マスターゲートが有効である必要があります。
- **特定イメージの許可:** 許可リストを拡張するには、`SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` を設定します。
- **実行の監査:** `/dashboard/skills/executions` と `omniroute_skills_executions` は、どちらも `skill_executions` をクエリします。成功した実行には `durationMs`、失敗した実行には `errorMessage` が含まれます。
- **キャッシュの無効化:** DB を手動で編集した後は `skillRegistry.invalidateCache()` を呼び出します。それ以外の場合は 60 秒待ちます。
- **匿名ワークスペース:** `apiKeyId` が空の場合、すべての呼び出しは同じ `"anonymous"` ワークスペースにハッシュされます。共有を考慮するコードでは、常に実際のキーを渡す必要があります。

---

## 実行ライフサイクル (v3.8.16 +)

`SkillExecutor` (`src/lib/skills/executor.ts`) は**シングルトン**すべてのスキルの呼び出しを管理します。ライフサイクルを理解することは、タイムアウト、再試行、および実行状態をデバッグするために重要です。

### 5 段階のライフサイクル

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### デフォルト設定

| 設定      | デフォルト       | 経由で設定可能                 |
| --------- | ---------------- | ------------------------------ |
| `timeout` | `30000` （30代） | `skillExecutor.setTimeout(ms)` |

> **重要**: エグゼキュータは、 `setTimeout()`を呼び出すシングルトン—であり、後続のすべての呼び出しにグローバルに影響します。スキルごとのタイムアウトは現在サポートされていません。スキルごとに異なるタイムアウトが必要な場合は、別のプロセスを送信するか、エグゼキューターをフォークします。

### ステータス値

`src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **注記**: `TIMEOUT`ステータスは列挙型で定義されていますが、**実際にはDBに書き込まれません**現在のエグゼキュータの実装では、 —タイムアウトは、メッセージ`"Skill execution timed out"`を伴う`ERROR`として表示されます。ステータス列挙型は将来の使用のために予約されています。

### 実行の検査

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### 再試行動作

実行者は再試行しません。その`execute()`メソッドは 1 回の試行を行います。 `maxRetries`は依然としてスキル設定のフィールド ( `src/lib/skills/schemas.ts`の`SkillConfigSchema` 、デフォルトの`3`) ですが、エグゼキューターはそれを読み取りません。

現時点では、再試行はスキル ハンドラー自体の内部で実装する必要があります。組み込みスキルは実行者 (例: `registerBuiltinSkills(executor)`) に対して登録されます。どのハンドラーを登録しても、独自の再試行ループをラップできます。

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode の詳細

`SkillMode` enum（`src/lib/skills/types.ts`）は、スキルが**いつ、どのように**呼び出されるかを制御します。

```ts
enum SkillMode {
  AUTO = "auto", // スキルをいつ呼び出すかを LLM が判断
  MANUAL = "manual", // ユーザーからの明示的なリクエストによってのみ呼び出される
  HYBRID = "hybrid", // AUTO スコアリング + 手動オーバーライド
}
```

> **注**: コードベースでは `SkillMode`（AUTO/MANUAL/HYBRID）が定義されていますが、`Skill.mode` フィールドは別の形式（`"on" | "off" | "auto"`）を使用します。これらは関連していますが、同一ではありません。`SkillMode` はエグゼキューターのポリシー用であり、`Skill.mode` はスキルごとの有効化設定用です。

### 各モードを使用する場面

| モード   | LLM の動作                                                                           | ユースケース                                             |
| -------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| `AUTO`   | 必要と判断した場合、LLM はスキルを呼び出せる                                         | 汎用スキル（ファイルの読み取り、HTTP リクエスト）        |
| `MANUAL` | LLM はスキルを呼び出せず、明示的な `executeSkill` API 呼び出しによってのみ実行される | 機密性の高い操作（データベースへの書き込み、支払い処理） |
| `HYBRID` | LLM はスキルを提案できるが、ユーザーによる確認が必要                                 | 副作用はあるものの危険ではないスキル                     |

### AUTO スコアリング

`AUTO` モードが有効な場合、各候補スキルは
`src/lib/skills/injection.ts` の `scoreAutoSkill()` によってリクエストの
コンテキストに対してスコアリングされます。これは加算式の整数ポイントシステム
（スキル名の一致、名前・タグ・説明のトークン重複、バックグラウンド理由のヒント、
プロバイダーヒントのボーナス／ペナルティ）です。`score >= AUTO_MIN_SCORE = 3` を
満たす上位 `AUTO_MAX_SKILLS = 5` 個のスキルが呼び出し可能なツールとして注入され、
同点の場合は `installCount`、次に名前の順で決定されます。完全なポイント表については、
このドキュメントの前半にある
[**ツールスキーマ生成 → AUTO スコアリング**](#auto-scoring)を参照してください。
浮動小数点数の `0.6` のようなしきい値や、`registry.ts` でのスコアリングはありません。

---

## 内蔵スキルカタログ

OmniRouteには、厳選された組み込みスキルのセット (`src/lib/skills/builtins.ts`) が付属しています。最も一般的なもの:

### その他の組み込みカテゴリ

| カテゴリ    | スキル                                                | モード |
| ----------- | ----------------------------------------------------- | ------ |
| ファイルI/O | `file_read`, `file_write`                             | AUTO   |
| HTTP        | `http_request`                                        | AUTO   |
| 検索        | `web_search`                                          | AUTO   |
| コード実行  | `eval_code` (サンドボックス化されたJavaScript/Python) | HYBRID |
| システム    | `execute_command` (サンドボックス化されたCLI実行)     | MANUAL |

### カスタムスキルの追加

プラグイン システム経由でカスタム スキルを追加する方法については、 [「プラグインSDKとスキルの統合」](./PLUGIN_SDK.md)を参照してください。

---

## 関連項目

- [MCP-SERVER.md](./MCP-SERVER.md) — MCPツールの登録とトランスポート
- [A2A-SERVER.md](./A2A-SERVER.md) — A2Aタスクのライフサイクルとスキルのディスパッチ
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — ユーザー向け概要
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — リクエストパイプラインとコンポーネントマップ
- ソース: `src/lib/skills/`、`src/app/api/skills/`、`open-sse/mcp-server/tools/skillTools.ts`
- テスト: `src/lib/skills/__tests__/integration.test.ts`
