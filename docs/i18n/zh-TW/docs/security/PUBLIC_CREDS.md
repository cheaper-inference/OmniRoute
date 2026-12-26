# Public Credentials Handling (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../security/PUBLIC_CREDS.md) · 🇪🇹 [am](../../../am/docs/security/PUBLIC_CREDS.md) · 🇸🇦 [ar](../../../ar/docs/security/PUBLIC_CREDS.md) · 🇦🇿 [az](../../../az/docs/security/PUBLIC_CREDS.md) · 🇧🇬 [bg](../../../bg/docs/security/PUBLIC_CREDS.md) · 🇧🇩 [bn](../../../bn/docs/security/PUBLIC_CREDS.md) · 🇧🇦 [bs](../../../bs/docs/security/PUBLIC_CREDS.md) · 🇨🇿 [cs](../../../cs/docs/security/PUBLIC_CREDS.md) · 🇩🇰 [da](../../../da/docs/security/PUBLIC_CREDS.md) · 🇩🇪 [de](../../../de/docs/security/PUBLIC_CREDS.md) · 🇬🇷 [el](../../../el/docs/security/PUBLIC_CREDS.md) · 🇪🇸 [es](../../../es/docs/security/PUBLIC_CREDS.md) · 🇪🇪 [et](../../../et/docs/security/PUBLIC_CREDS.md) · 🇮🇷 [fa](../../../fa/docs/security/PUBLIC_CREDS.md) · 🇫🇮 [fi](../../../fi/docs/security/PUBLIC_CREDS.md) · 🇫🇷 [fr](../../../fr/docs/security/PUBLIC_CREDS.md) · 🇮🇪 [ga](../../../ga/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [gu](../../../gu/docs/security/PUBLIC_CREDS.md) · 🇳🇬 [ha](../../../ha/docs/security/PUBLIC_CREDS.md) · 🇮🇱 [he](../../../he/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [hi](../../../hi/docs/security/PUBLIC_CREDS.md) · 🇭🇷 [hr](../../../hr/docs/security/PUBLIC_CREDS.md) · 🇭🇺 [hu](../../../hu/docs/security/PUBLIC_CREDS.md) · 🇦🇲 [hy](../../../hy/docs/security/PUBLIC_CREDS.md) · 🇮🇩 [id](../../../id/docs/security/PUBLIC_CREDS.md) · 🇳🇬 [ig](../../../ig/docs/security/PUBLIC_CREDS.md) · 🇮🇹 [it](../../../it/docs/security/PUBLIC_CREDS.md) · 🇯🇵 [ja](../../../ja/docs/security/PUBLIC_CREDS.md) · 🇬🇪 [ka](../../../ka/docs/security/PUBLIC_CREDS.md) · 🇰🇭 [km](../../../km/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [kn](../../../kn/docs/security/PUBLIC_CREDS.md) · 🇰🇷 [ko](../../../ko/docs/security/PUBLIC_CREDS.md) · 🇱🇹 [lt](../../../lt/docs/security/PUBLIC_CREDS.md) · 🇱🇻 [lv](../../../lv/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [ml](../../../ml/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [mr](../../../mr/docs/security/PUBLIC_CREDS.md) · 🇲🇾 [ms](../../../ms/docs/security/PUBLIC_CREDS.md) · 🇲🇹 [mt](../../../mt/docs/security/PUBLIC_CREDS.md) · 🇲🇲 [my](../../../my/docs/security/PUBLIC_CREDS.md) · 🇳🇵 [ne](../../../ne/docs/security/PUBLIC_CREDS.md) · 🇳🇱 [nl](../../../nl/docs/security/PUBLIC_CREDS.md) · 🇳🇴 [no](../../../no/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [or](../../../or/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [pa](../../../pa/docs/security/PUBLIC_CREDS.md) · 🇵🇭 [phi](../../../phi/docs/security/PUBLIC_CREDS.md) · 🇵🇱 [pl](../../../pl/docs/security/PUBLIC_CREDS.md) · 🇵🇹 [pt](../../../pt/docs/security/PUBLIC_CREDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/PUBLIC_CREDS.md) · 🇷🇴 [ro](../../../ro/docs/security/PUBLIC_CREDS.md) · 🇷🇺 [ru](../../../ru/docs/security/PUBLIC_CREDS.md) · 🇱🇰 [si](../../../si/docs/security/PUBLIC_CREDS.md) · 🇸🇰 [sk](../../../sk/docs/security/PUBLIC_CREDS.md) · 🇸🇮 [sl](../../../sl/docs/security/PUBLIC_CREDS.md) · 🇷🇸 [sr](../../../sr/docs/security/PUBLIC_CREDS.md) · 🇸🇪 [sv](../../../sv/docs/security/PUBLIC_CREDS.md) · 🇰🇪 [sw](../../../sw/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [ta](../../../ta/docs/security/PUBLIC_CREDS.md) · 🇮🇳 [te](../../../te/docs/security/PUBLIC_CREDS.md) · 🇹🇭 [th](../../../th/docs/security/PUBLIC_CREDS.md) · 🇹🇷 [tr](../../../tr/docs/security/PUBLIC_CREDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/PUBLIC_CREDS.md) · 🇵🇰 [ur](../../../ur/docs/security/PUBLIC_CREDS.md) · 🇺🇿 [uz](../../../uz/docs/security/PUBLIC_CREDS.md) · 🇻🇳 [vi](../../../vi/docs/security/PUBLIC_CREDS.md) · 🇳🇬 [yo](../../../yo/docs/security/PUBLIC_CREDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/PUBLIC_CREDS.md)

---

> **事實來源：** `open-sse/utils/publicCreds.ts`**測試：** `tests/unit/publicCreds.test.ts`**觀眾：**工程師整合在其公共CLIs中提供公共OAuth client_id / client_secret / Firebase Web API密鑰的提供者。**地位：\****MANDATORY**對於嵌入上游識別碼的所有新程式碼。

## 為什麼存在這個

- [OAuth 2.0 對於本機應用程式 (PKCE)](https://developers.google.com/identity/protocols/oauth2/native-app) — OAuth client_id / client_secret 對於已安裝的應用程式是公開的； PKCE提供了實際的安全性。
- [Firebase API密鑰](https://firebase.google.com/docs/projects/api-keys)— Web 用戶端識別碼在設計上是公開的。

OmniRoute必須嵌入這些值，以便未配置`.env`的使用者仍然可以獲得開箱即用的工作OAuth流程。如果沒有嵌入式回退， Gemini / Antigravity提供者將停止為任何遵循「僅複製並運行」路徑的使用者工作。

但是，像`AIzaSy…`、 `GOCSPX-…`、 `…apps.googleusercontent.com`這樣的文字值會被匹配**GitHub秘密掃描**,**塞姆格雷普**，以及類似的圖案掃描器。每次發布都會變成嘈雜的誤報流，推送保護會阻止合法提交，並且操作員不再信任警報來源。

`open-sse/utils/publicCreds.ts`助手同時解決了這兩個限制：

- 將公共識別碼嵌入為**異或屏蔽位元組序列**（源中沒有掃描器模式）。
- 在運行時透過`decodePublicCred` / `resolvePublicCred`進行解碼。
- 檢測已經遵循眾所周知的前綴（`AIza`、 `GOCSPX-`、 `<digits>-<32hex>.apps.googleusercontent.com`、 `Iv1.<hex>`）的原始值並將它們原樣傳遞，因此現有`.env`中具有原始值的使用者可以繼續使用**零遷移**。

這是**混淆，而不是加密。**任何閱讀原始碼的人都可以恢復—值，這很好，因為該值在設計上是公開的。唯一的目標是避免掃描器正規表示式匹配。

## 強制模式

### 1. 新增公開憑證

當您需要嵌入符合以下條件、由上游提供的新值時：

- 來自公開的 CLI / 桌面應用程式 / 瀏覽器套件，**且**
- 上游提供者記載（或視）其為公開的用戶端識別碼，**且**
- 模式掃描器原本會比對到該值（`AIza…`、`GOCSPX-…`、`<digits>-…apps.googleusercontent.com` 等），

……請遵循以下檢查清單：

1. 產生經遮罩的位元組序列：

   ```bash
   node --import tsx/esm -e \
     'import("./open-sse/utils/publicCreds.ts").then(m =>
        console.log(JSON.stringify(Array.from(
          Buffer.from(m.encodePublicCred("THE_PUBLIC_VALUE"), "base64")
        ))))'
   ```

2. 在 `open-sse/utils/publicCreds.ts` 的 `EMBEDDED_DEFAULTS` 中新增項目，並使用**中性的鍵名**（`<provider>_id`、`<provider>_alt`、`<provider>_fb` 等）。請**勿**在輔助工具中使用 `client_secret` 或 `api_key` 之類的名稱——這些詞會觸發 Semgrep 的通用密鑰規則。

3. 將 `keyof typeof EMBEDDED_DEFAULTS` 新增至公開類型聯集（此類型會自動推斷）。

4. 在使用端程式碼中，將硬編碼常值替換為：

   ```ts
   // 單一環境變數覆寫
   clientSecret: resolvePublicCred("provider_alt", "PROVIDER_OAUTH_CLIENT_SECRET"),

   // 多個環境變數別名（採用第一個非空值）
   clientId: resolvePublicCredMulti("provider_id", [
     "PROVIDER_CLI_OAUTH_CLIENT_ID",
     "PROVIDER_OAUTH_CLIENT_ID",
   ]),

   // 不允許環境變數覆寫（永遠使用嵌入的預設值）
   firebaseApiKey: resolvePublicCred("provider_fb"),
   ```

5. 從 `.env.example` 移除該常值（改用僅含註解的說明，將讀者引導至此處）：

   ```dotenv
   # ── 提供者（Google / Firebase / 等）──
   # 公開 OAuth 憑證已透過 open-sse/utils/publicCreds.ts
   # 內建於程式碼中。只有在使用您自己的憑證時才設定這些變數。
   # PROVIDER_OAUTH_CLIENT_ID=
   # PROVIDER_OAUTH_CLIENT_SECRET=
   ```

6. 更新 `tests/unit/publicCreds.test.ts`，為新鍵新增外形判斷提示（驗證格式，而非常值——請參閱現有測試中的模式）。

7. **絕對不要**將 `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` 常值新增至測試檔案。請使用以 `.join("")` 片段組成的 `FAKE_*` 常數（請參閱現有測試）。

### 2. 使用端

- **只能透過 `resolvePublicCred()` / `resolvePublicCredMulti()` 讀取**——切勿在輔助工具之外直接呼叫 `decodePublicCredBytes()`。
- 此輔助工具刻意設計得非常輕量（線性位元組 XOR），可安全地在模組載入時呼叫；預設值只會計算一次。
- 環境變數覆寫一律優先。如果使用者設定 `PROVIDER_OAUTH_CLIENT_SECRET=GOCSPX-myown`，輔助工具會直接傳遞該原始值。

### 3. 禁止的模式

❌ **絕對不要**在正式環境程式碼（`src/`、`open-sse/`、`electron/`、`bin/`）中進行以下任何操作：

```ts
// 錯誤：常值會觸發 Secret Scanning + Semgrep
clientSecret: process.env.PROVIDER_OAUTH_CLIENT_SECRET || "GOCSPX-realvalue",

// 錯誤：常值的 base64——自 2025 年 2 月起，GitHub 仍可偵測
clientSecret: process.env.PROVIDER_OAUTH_CLIENT_SECRET ||
  Buffer.from("R09DU1BYLXJlYWx2YWx1ZQ==", "base64").toString(),

// 錯誤：在執行階段重新組合該模式的字串串接
clientSecret: "GO" + "CS" + "PX-" + "realvalue",

// 錯誤：hex/ROT13 編碼——不同的混淆方式，但被偵測的風險相同
clientSecret: hexDecode("474f4353..."),
```

這些做法最終都會觸發掃描器。請使用 `resolvePublicCred()`。

❌ **絕對不要**將憑證常值新增至 `.env.example`。需要真實上游值的使用者可以自行從公開 CLI 擷取，或使用自己的 OAuth 註冊資訊。

❌ **絕對不要**在尚未檢查憑證是否應移至此輔助工具之前，就直接忽略新的密鑰掃描警示。

## 相關控制措施

- `publicCreds.ts` 中的 `RAW_VALUE_PATTERN` 列舉了會觸發直接傳遞的前綴（向後相容）。僅針對已有文件記載的公開憑證格式擴充此模式，絕不可用於專有機密。
- `.env.example` 由 CI 的 `check-env-doc-sync` 指令碼管理——當您從此處移除變數時，請確保文件內容同步更新。
- `npm run test:vitest` 與 `node --import tsx/esm --test tests/unit/publicCreds.test.ts` 兩套測試都必須持續通過。

## 何時不應使用此輔助工具

此輔助工具**僅**適用於符合以下條件的憑證：

1. 由上游提供者公開散布（CLI 二進位檔、瀏覽器套件、官方文件）。
2. 已有文件記載或可強烈推定為非機密資訊（受 PKCE 保護、Firebase Web 金鑰或類似項目）。

對於其他所有內容——由營運人員核發的權杖、個別租戶的機密、您自己的 OAuth 應用程式 `client_secret`、加密金鑰、JWT 機密、資料庫密碼——請**僅使用環境變數**（`process.env.FOO`，使用 `||` 後援為空值／明確錯誤）。這些內容應存放於 `.env` 與[加密憑證儲存區](./COMPLIANCE.md)，而非原始碼中。

## 參考資料

- [Google：原生應用程式的 OAuth 2.0](https://developers.google.com/identity/protocols/oauth2/native-app)
- [Firebase：用於識別用戶端的 API 金鑰](https://firebase.google.com/docs/projects/api-keys)
- [GitHub 機密掃描支援的機密](https://docs.github.com/en/code-security/secret-scanning/introduction/supported-secret-scanning-patterns)
- [GitHub：權杖的 base64 偵測（2025 年 2 月）](https://github.blog/changelog/2025-02-14-secret-scanning-detects-base64-encoded-github-tokens/)
- 引入此輔助工具的提交：`1a39c31f` — _fix(security)：遮蔽公開的上游憑證並集中處理錯誤清理_
