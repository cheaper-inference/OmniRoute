# Remote Mode (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md)

---

在您的筆記型電腦上執行`omniroute` CLI而OmniRoute本身在其他地方運作（ VPS、家庭伺服器、Tailnet 上的另一台機器）。您使用`omniroute connect`登入一次，從那時起， CLI命令將目標指向遠端伺服器—相同的命令，相同的輸出，只是針對遠端執行。少數只能在它們運行的機器上運行：請參閱[保留在您機器上的命令](#commands-that-stay-on-your-machine)。

無需安裝第二個工具：遠端模式是常規`omniroute` CLI加上範圍**訪問令牌**。

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## 運作方式

```
您的筆記型電腦                          遠端 OmniRoute（VPS）
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  （密碼 → 權杖）             │
│  context: vps      │ ───────────────►  │ 簽發限定範圍的存取權杖           │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ 每個管理路由都會依權杖範圍        │
│ 在本機寫入設定      │ ◄───────────────  │ 進行檢查                        │
│                    │                   └───────────────────────────────┘
└────────────────────┘
```

- **內容環境**各自儲存一部伺服器的資訊（`~/.omniroute/config.json`、`chmod 600`）。
  `omniroute contexts use <name>` 可切換作用中的伺服器；`default` 代表本機。
- **存取權杖**（`oma_live_…`）用於授權管理命令。它們與推論 API 金鑰
  （`sk-…`，用於 `/v1/chat/completions`）不同。
- 伺服器端只會儲存權杖的 SHA-256 雜湊。明文只會在建立時顯示
  **一次**。

---

## 連接中

### 使用管理密碼（bootstrap）

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

密碼流程會產生一個**行政**預設情況下令牌（您持有密碼，因此您已經擁有完全控制權）。使用`--scope`下視鏡：

```bash
omniroute connect 192.168.0.15 --scope write
```

選項： `--port <p>` （主機沒有時）、 `--name <ctx>` （上下文名稱）、 `--scope read|write|admin`。完整的URL按原樣授予： `omniroute connect https://omni.example.com`。

當伺服器啟用儀表板雙重認證（設定→安全性）時，僅密碼會被拒絕：然後CLI會向身份驗證器應用程式要求代碼（或恢復代碼）。使用`--totp <code>`將其預先傳遞以進行非互動式使用。

密碼流程遵循儀表板的登入策略。當OIDC是唯一登入路徑，或啟用僅密碼登入時， `omniroute connect`會被`403`拒絕，就像儀表板密碼登入一樣；在僅密鑰模式下，它仍然可以從主機本身運行。請改用預先產生的令牌（下一節）。

### 使用預先產生的令牌

在儀表板中產生範圍令牌（或使用`omniroute tokens create`）並將其貼上到—無需密碼：

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI透過`GET /api/cli/whoami`驗證它並將其儲存為活動上下文。

---

## 範圍

三個級別，分層（`admin ⊃ write ⊃ read`）：

| 範圍    | 可以做                                                                    |
| ------- | ------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost` |
| `write` | 讀**+** configure/apply — `setup-codex`, `config set`, 組合               |
| `admin` | 寫**+**管理— `tokens` CRUD，新增提供者、服務、策略、oauth                 |

伺服器從HTTP方法（`GET` →讀取、突變→寫入）以及敏感表面的管理允許列表（`/api/cli/tokens`、 `/api/providers`和`/api/provider-nodes`突變、 `/api/oauth`、 `/api/services`等）推斷每個路由所需的範圍。請參閱[管理身份驗證](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_)。範圍不足的令牌會獲得帶有明確訊息的`403`。

> 產生進程的路由（`/api/services/*`， `/api/mcp/*`，...）保留**僅環回**—遠端令牌永遠無法到達它們，無論範圍如何。

---

## 保留在您機器上的命令

這些命令適用於資料庫、檔案或它們運行的機器的進程：

| 命令                                                                                                                                                               | 對於遠端伺服器，請使用                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` （`keys add`確實達到了相容節點） |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                          |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                             |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`            |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                 |
| `status`                                                                                                                                                           | `health`                                                    |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | 同一台機器上的相同命令                                      |

當您使用`--context`或`--base-url`命名遠端伺服器時，它們會停止，不進行任何更改並列印要使用的命令。當它只來自活動情境或環境時， `keys add`、 `keys list`、 `keys remove`和`providers rotate`也會停止；其他人在你的機器上行動並這麼說。

只有當目標是您電腦自己的伺服器且該伺服器關閉時`keys add`、 `keys list`、 `keys remove`、 `providers rotate`和`combo`命令才會轉向您電腦的資料庫。當該伺服器沒有所需的路由時，這三個`keys`命令也會執行此操作。您機器自己的伺服器意味著`PORT` （預設`20128`）、 `DASHBOARD_PORT`或`API_PORT`上的環回位址。任何其他環回連接埠都可能是通往遠端伺服器的隧道，因此它算是一個。您電腦自己的連接埠之一上的隧道無法區分：在執行這些命令之前將其關閉。

如果您在儲存上下文後變更`PORT`，則`default`上下文將保留舊連接埠並也算作遠端伺服器。使用新連接埠儲存上下文並切換到它：

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## 在遠端安裝環境中連線 Antigravity

Antigravity 使用 Google 的第一方／原生應用程式同意畫面。只有在**核准登入的瀏覽器能夠連線至迴送重新導向位址**
（`http://127.0.0.1:<port>/callback`）時，Google 才會
發放授權碼。在遠端 VPS 安裝環境中，該迴送位址位於伺服器上，
而不是您的機器上，因此同意畫面會**永遠卡住，且絕不會
產生授權碼**——一般的「貼上回呼 URL」備援方式沒有任何內容可
貼上。（這是 Google 端的限制：任何使用內建 Antigravity 桌面用戶端
的代理都會發生相同的卡住情況，並非只有 OmniRoute。）

儀表板會在您卡住前偵測到此情況：從非 localhost 位址開啟 **Providers → Antigravity →
Connect** 時，原本通用的「複製回呼 URL」提示會替換為以下兩種解決方法，
其中已預先填入您的主機與連接埠。
（LAN 位址也算在內——就此回呼而言，`192.168.x.x` 並不是 localhost。）

有兩種支援的方法可將 Antigravity 連線至遠端 OmniRoute。

### 選項 A——本機登入輔助程式（建議）

請在**您自己的電腦**上執行 OAuth，因為該處可以連線至 `127.0.0.1`。輔助程式
會直接與 Google 通訊，因此能在儀表板版本無法完成同意流程的地方
完成該流程。

**如果您已連線**（`omniroute connect <host>`），便不需要複製
任何內容——輔助程式會替您將憑證傳送至該安裝環境：

```bash
# 在您的本機上（需要 Node.js 與瀏覽器）：
omniroute connect 192.168.0.15        # 僅需一次——產生具管理員範圍的內容權杖
npx omniroute login antigravity
#   ↳ 開啟 Google 同意畫面、在本機迴送連接埠擷取回呼、
#     交換憑證，並將憑證 POST 至作用中的內容：
#
#   Antigravity 已連線至 http://192.168.0.15:20128（連線 abc123）。
#   不需要貼上任何內容——您可以關閉此終端機。
```

只要作用中的內容指向另一部機器，就會自動推送。
可使用 `--push` / `--no-push` 強制指定是否推送，或使用
`--context <name>` 指定特定內容。

**如果您的機器無法連線至 VPS**（受防火牆阻擋、沒有 SSH、實體隔離的工作環境），
輔助程式仍然可以運作——它實際上只_需要_ Google。請使用 `--no-push`，或直接讓
推送失敗：它會改為列印憑證資料，而不是捨棄您已完成的
授權。

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

然後在**遠端**儀表板中前往：**Providers → Antigravity → Connect**，並將
`omniroute-cred-v1.…` 憑證資料貼入 **Step 2** 欄位（該欄位接受
回呼 URL 或憑證資料）。OmniRoute 會解碼該資料、在伺服器端執行 Cloud Code
引導設定，並保存連線。

> 該憑證資料包含重新整理權杖——請像保護密碼一樣保護它。使用推送流程時，它會
> 透過您內容的已驗證連線傳送一次；使用貼上流程時，則透過
> 您的儀表板連線傳送。無論哪種方式，儲存時都會加密，而且
> 推送成功後絕不會將其列印至您的終端機。

旗標：`--no-browser`（列印 URL，而不是自動開啟）、`--port <n>`
（固定迴送連接埠）、`--timeout <ms>`、`--push` / `--no-push`（覆寫
自動傳送行為）、`--context <name>`（以特定內容為目標）。

### 選項 B——SSH 本機轉送通道

如果您具有 VPS 的 SSH 存取權限，請轉送儀表板連接埠，使
迴送回呼能夠透過通道重新到達伺服器：

```bash
# 在您的本機上：
ssh -L 20128:127.0.0.1:20128 user@your-vps
# 接著在您的本機瀏覽器中開啟 http://localhost:20128，並正常連線 Antigravity
# ——現在 127.0.0.1:20128/callback 重新導向會透過 SSH 到達 VPS。
```

由於您是透過 `localhost:20128` 存取儀表板，因此 Google 同意流程
能夠完成，而回呼也會透過相同通道傳送至伺服器——
不需要憑證資料。請保持通道開啟，直到連線顯示為作用中。

不同於下方使用固定迴送位址的提供者，這裡**只需要一個轉送**：
Antigravity 回呼使用的就是儀表板連接埠，因此不需要轉送第二個
提供者專用連接埠。

> 完全無頭的替代方案（不使用輔助程式或通道）是設定您**自己的**
> Google OAuth 網頁憑證與公開基底 URL；請參閱該提供者的 OAuth
> 環境變數。上述兩個選項都不需要額外設定 Google。

---

## 在遠端安裝上連接Codex / Grok （固定環回提供者）

Codex、 xAI (`xai-oauth`) 和Grok CLI (`grok-cli`) 註冊 a**固定的**環回`redirect_uri`及其上游OAuth應用程式。 OmniRoute無法更改它—提供者始終將瀏覽器傳回相同的硬編碼位址：

| 提供者      | 修復了提供者重定向到的回調            |
| ----------- | ------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback` |
| `xai-oauth` | `http://127.0.0.1:56121/callback`     |
| `grok-cli`  | `http://127.0.0.1:56122/callback`     |

`localhost`意思是**運行瀏覽器的機器**，而OmniRoute的PKCE回呼伺服器監聽**伺服器的**環回。在LAN位址（如`http://192.168.0.15:20128`開啟儀表板，兩者永遠不會相遇：授權代碼被傳遞到您自己筆記型電腦的`localhost:1455`，其中沒有任何內容正在偵聽，並且提供者無法登入而不會出現錯誤。

儀表板在開啟彈出視窗之前偵測到這一點，並顯示隧道命令，而不是讓登入靜默失敗（#8046）。

### 修復—轉發**兩個都**連接埠

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

需要進行兩次轉發，只轉發一次還是失敗：

- **`20128`** （儀表板連接埠）使原點成為 true-localhost，這使得OmniRoute始終啟動PKCE回呼伺服器— a LAN原點永遠不會到達該分支。
- **`1455`** （提供者的固定回調連接埠）是瀏覽器被傳送回的位置；它必須透過隧道到達伺服器的環回。

連接xAI或Grok CLI時，將`1455`替換為`56121`/`56122`，並將`20128`為實際的儀表板連接埠。保持隧道打開，直到連線顯示為活動狀態。

> **沒有SSH存取權限？** Codex和Grok CLI也接受貼上的令牌—**貼上API鑰**/**導入auth.json**連線對話方塊上的選項卡。該路徑沒有環回回調，因此它可以從任何來源工作。 Codex另外接受裸訪問令牌或`~/.codex/auth.json`會話 blob。不透明的Codex個人存取權令牌 (`at-...`) 進入**訪問令牌**選項卡。在儲存令牌之前會檢查帳戶。令牌的生命週期是有限的，即使發行者沒有提供過期時間，也應該輪換。刪除本機連線不會撤銷上游令牌。在<https://chatgpt.com/admin/access-tokens>撤銷它。這是與可信賴私有部署的官方憑證的兼容性，而不是認可。專用存取權杖頁面目前描述了業務和企業工作區；通用Codex身份驗證文件仍然描述 Enterprise。

---

## 管理權杖

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ 金鑰只會顯示一次，請立即複製
omniroute tokens list                 # 已遮罩：id、名稱、範圍、前綴、狀態、到期時間
omniroute tokens revoke <id|prefix>   # 立即撤銷
omniroute tokens scopes               # 說明三種範圍
```

`tokens` 指令需要 **admin** 憑證。你也可以在儀表板的 **設定 → 存取權杖** 中管理權杖（建立、撤銷、一次性複製）。

權杖的權限永遠不能超過其建立者所持有的權限。`admin` 權杖只能由操作員建立：即儀表板工作階段、伺服器本機上的 CLI，或使用密碼的 `omniroute connect`。機器憑證（`admin` 存取權杖，或具有 `manage`/`admin` 範圍的 API 金鑰）只能核發 `write` 與 `read` 權杖；若要求 `--scope admin`，則回傳 `403`。停用登入並不會開放核發權限：任何範圍的存取權杖都是始終受認證保護的路由所接受的憑證，因此匿名呼叫在任何範圍下都會得到 `401`。

---

## 從遠端目錄配置編碼CLI

`omniroute configure`讀到**活動伺服器的**即時模型目錄並在其上寫入配置**你的**機器。

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

選擇器僅在本機`model-preferences.json`檔案中保留模型IDs （從不URLs或憑證），其範圍由上下文和CLI目標決定。收藏夾顯示在最近選擇之前；使用`--unfavorite`從該context/target清單中刪除選定的模型。

寫入的設定檔透過 env var (`OMNIROUTE_API_KEY`) —引用推理金鑰，秘密永遠不會寫入磁碟。對於一次性基本Codex設定（ `[model_providers.omniroute]`塊），請參閱[CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md)。

### 針對遠端啟動CLI （未寫入配置）

`omniroute run <target>`也支援活動上下文：遠端基礎URL和上下文憑證僅注入到產生的進程中。

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

目標： `claude`、 `codex`、 `aider`、 `goose`、 `opencode`、 `qwen`、 `gemini` （單一來源： `bin/cli/cli-manifest.mjs`）。 Qwen和Gemini使用臨時隔離的 home 運行，該 home 會在退出時刪除，因此啟動永遠不會觸及—或洩漏到—您的個人工具配置中。

### 每個 CLI 設定指令

每個受支援的CLI都有一個遠端感知設定指令（全部遵循活動上下文或`--remote <url> --api-key <key>`）。工具需要API金鑰，因為存取權杖不適用於模型。在工具設定中保存密鑰的命令採用現有的第一個命令： `--api-key`，保存在上下文中API密鑰`OMNIROUTE_API_KEY`。

| CLI         | 命令                       | 它寫了什麼                                                                                                                                            |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml`設定檔（每個型號）                                                                                                       |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` （每個型號）                                                                                                |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` —與每個目錄模型相容的`omniroute` openai 提供者（運行`opencode -m omniroute/<model>`）                              |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` （CLI模式） +列印VS代碼擴充設定以貼上（OpenAI相容，Base URL**沒有**`/v1`                                   |
| 基洛程式碼  | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS程式碼`kilocode.*`設定— OpenAI 相容，基本URL**和**`/v1`                                                     |
| 繼續        | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`**和**`/v1`, 透過`${{ secrets.OMNIROUTE_API_KEY }}`密鑰       |
| Cursor      | `omniroute setup-cursor`   | 列印應用程式內步驟（設定→模型→覆蓋OpenAI基礎URL**和**`/v1` +密鑰+模型）。 Cursor配置僅是不透明的SQLite —聊天面板                                      |
| 袋鼠程式碼  | `omniroute setup-roo`      | 寫入 Roo import JSON (`~/.omniroute/roo-settings.json`) +設定`roo-cline.autoImportSettingsPath` +列印UI步驟（OpenAI 相容，Base URL**和**`/v1`         |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat`提供者、 `base_url`**和**`/v1`, 透過`$OMNIROUTE_API_KEY`金鑰                                            |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`**和**`/v1`， Zed從`$OMNIROUTE_API_KEY`讀取的金鑰（從未寫入） |
| 鵝          | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`**沒有**`/v1` + `GOOSE_MODEL`) + env 配方                                       |
| 艾德爾      | `omniroute setup-aider`    | `~/.aider.conf.yml` （`openai-api-base`**沒有**`/v1` + `model: openai/<id>`) + env 配方 (`aider --message --yes`)                                     |
| Qwen代碼    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai`入口+ `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                         |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode還有更豐富的**外掛**整合： `omniroute setup opencode` （現在透過`--remote`進行遠端感知）安裝`@omniroute/opencode-plugin`。 `setup-opencode`是相容 openai 的輕量級替代方案。 API金鑰透過`{env:OMNIROUTE_API_KEY}`引用， —從未寫入磁碟。
>
> 在OpenCode v2 上，改用`@omniroute/opencode-plugin-v2` ：相同的目錄，不同的載入器合約。當整合連接時，它會從OpenCode自己的憑證儲存中讀取金鑰，因此遠端網關根本不需要`opencode.json`中的金鑰。

---

## 管理上下文（在伺服器之間切換）

一個**情境**是已儲存的伺服器（baseUrl +憑證+範圍）。 `omniroute connect`建立一個並使其處於活動狀態；從那時起，命令就以它為目標。使用`omniroute contexts`管理它們並在它們之間切換：

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**切換伺服器**—指令遵循活動上下文，[但保留在您電腦上的指令](#commands-that-stay-on-your-machine)除外：

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**選擇一個命令的伺服器**無需切換。 `--context`命名已儲存的伺服器， `--base-url`取任何位址， `--api-key`是傳送的金鑰。它們在命令之前和之後工作：

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- 順序是： `--base-url`、 `--context`、 `OMNIROUTE_BASE_URL`、 `OMNIROUTE_CONTEXT`，活動上下文。 `launch`、 `launch-codex`、 `fcc-claude`和`setup-*`指令不讀取`OMNIROUTE_BASE_URL`。在還有`--port`、 `--base-url`和`--context`的命令中，它勝出。
- 上下文的憑證僅傳送到該上下文的伺服器。
- 空值和未儲存的上下文都是錯誤，並且不會發送請求。
- 將變更傳送到另一台伺服器或要求您確認的命令首先會列印 stderr: `Server: https://staging.example.com:20128`上的位址。 `--quiet`隱藏它。
- 一些命令將這些名稱之一用於其他用途。 `nodes add`之後的`--base-url`是節點的位址；在`cost`之後， `--api-key`僅顯示具有該名稱或 id 的金鑰。在命令之前，雙方仍然選擇伺服器和金鑰。

**手動新增上下文**（而非`connect`）、檢查或重新命名：

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**刪除上下文**—提示確認；傳遞`--yes`來跳過它（腳本/非互動式 shell 需要，否則會安全拒絕）：

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) 無法刪除。刪除活動上下文回退到`default`。提示：刪除上下文只會刪除**當地的**儲存的憑證—使用`omniroute tokens revoke <id>`撤銷伺服器上的令牌以實際終止存取。

**出口/進口**上下文（例如在機器之間移動它們）。預設情況下，匯出會忽略憑證，包括檔案後備儲存的憑證。當需要便攜式憑證備份時明確使用`--include-secrets` ：

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets`在匯出之前解析鑰匙串引用，如果無法讀取任何引用的憑證，則會失敗。 `--no-secrets`始終優先。匯出檔案以`0600`模式原子寫入。將明確包含秘密的匯出視為秘密資料。在沒有可用OS鑰匙圈的無頭系統上， CLI會回退到`0600`模式的`config.json`並列印一次性警告；在此模式下，預設匯出仍保持編輯狀態。

---

## 快速端對端檢查

以下是可複製貼上的完整生命週期，用於從頭驗證遠端設定 — 連線、建立
具範圍限制的權杖、將命令路由至遠端、切換回本機，然後清除設定。請將
`192.168.0.15` 替換為伺服器的主機名稱/IP（Tailscale、LAN 或公開的
`https://…` URL）。

```bash
# 1. 連線（密碼 → admin 權杖，儲存為內容並設為作用中）
omniroute connect 192.168.0.15                 # 或：--key oma_live_xxxx（不使用密碼）
omniroute contexts current                     # 顯示遠端伺服器 + 範圍

# 2. 使用它 — 管理命令現在會針對遠端執行
omniroute tokens create --name laptop --scope read   # 建立範圍較窄的權杖
omniroute tokens list                                 # 來自遠端、經遮蔽的清單

# 3. 來回切換
omniroute contexts use default                 # → 本機
omniroute contexts use 192-168-0-15            # → 再次切換至遠端（名稱取自 `contexts list`）

# 4. 清除。注意：`contexts remove` 只會刪除本機憑證 —
#    它不會撤銷伺服器上的權杖。如果想實際撤銷存取權，
#    請先在伺服器端撤銷。
omniroute tokens revoke <id|prefix>            # 撤銷伺服器上的存取權
omniroute contexts remove 192-168-0-15 --yes   # 刪除本機內容（即使為作用中 → 仍會退回 default），不顯示提示
```

> `--yes` 會讓 `contexts remove` 以非互動方式執行（指令碼/CI 必須使用；若未使用，
> 非互動式 shell 會為安全起見拒絕執行，而不會停滯）。移除
> **作用中**的內容時，會自動退回 `default`。

---

## 安全性注意事項

- 權杖的純文字只會顯示一次；系統僅會持久保存 SHA-256 雜湊（與 API 金鑰相同）。
- `omniroute connect` 會沿用登入暴力破解鎖定機制與稽核日誌記錄。
- 傳輸時建議使用 HTTPS 或 Tailnet；僅指定主機時，為方便 LAN/Tailscale 使用，預設會採用 `http://`
  ——若要使用 TLS，請傳入完整的 `https://…` URL。
- 建議使用的本機內容檔案為 `~/.omniroute/config.json`（`chmod 600`），
  其中僅包含 `credentialRef`；權杖本身儲存在作業系統的
  金鑰鏈（`keytar`）中，且絕不會列印在日誌裡。若無法使用原生
  金鑰鏈，無周邊裝置安裝會明確改用相同的 `0600` 檔案作為後備方案，
  並發出一次警告。安裝金鑰鏈後端後，請使用
  `omniroute contexts migrate --yes`。

---

## API 端點（參考）

| 方法   | 路由                  | 驗證                 | 範圍                    |
| ------ | --------------------- | -------------------- | ----------------------- |
| POST   | `/api/cli/connect`    | 密碼；若啟用則需 2FA | —（公開，但受密碼保護） |
| GET    | `/api/cli/whoami`     | 存取權杖             | read                    |
| GET    | `/api/cli/tokens`     | 存取權杖             | admin                   |
| POST   | `/api/cli/tokens`     | 存取權杖             | admin                   |
| DELETE | `/api/cli/tokens/:id` | 存取權杖             | admin                   |

如需完整結構描述，請參閱 [openapi.yaml](../openapi.yaml)。
