# Chaos Mode (中文 (繁體))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md)

---

> **Dashboard:** **Chaos Mode** (sidebar) → `/dashboard/chaos` **API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (dashboard session) · `POST /api/skills/collect/chaos` (API key) **Source:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

混沌模式發送**一次向多個提供者執行一項任務**—每個參與的提供者都會貢獻一個模型實例，您可以並排（或連結）以獲得所有答案。它是一個多模型執行表面，而不是路由策略：您的正常`/v1/chat/completions`流量永遠不會受到它的影響。

**消歧義—三個不同的事物都帶有「混亂」的名稱：**

| 事物         | 它是什麼                                                                                                               | 有記錄的地方                                 |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **混沌模式** | 此處所述的儀表板頁面+ API ：將一項任務分發給多個提供者（並行或協作）。                                                 | 本指南                                       |
| `auto/chaos` | 自動組合模型 ID：並行扇出，每個提供者一個模型，每個上游呼叫一個。不是故障注入（[詳情](#autochaos-parallel-fan-out)）。 | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| 混沌組合配置 | 與`config.chaos.enabled`持久組合以相同的方式展開（僅限 API）； `judgeModel`只選擇最終答案，不進行綜合呼叫。            | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`：並行扇出

`auto/chaos`是**不是**故障注入或彈性測試旋鈕。在`/v1/chat/completions`上請求`model: "auto/chaos"` ：

1. 建造一個面板**每個提供者一個模型**：每個連接的提供者的第一個候選人，按候選人池順序，最多 5 名成員（`OMNIROUTE_CHAOS_MAX_PANEL`，上限為 10）（`open-sse/services/autoCombo/virtualFactory.ts`）。 `chaos-mode`權重包只設定每個成員的`weight`；扇出不讀取它。
2. 向每個小組成員發送相同的請求**並聯**，因此一個請求需要每個小組成員進行一次上游呼叫（`open-sse/services/autoCombo/chaosEngine.ts`，從`open-sse/services/combo.ts`調度）。
3. 每個面板成員登陸時串流傳輸一個狀態行：預設為SSE註解 (`: chaos <index> ok|fail <model>`)，在請求設定`stream_options.include_chaos_parts: true`時加上`omni-chaos-part`事件 (`model`、 `index`、 `ok`、 `error`)。這些沒有答案文本。
4. 傳送**一**小組答案作為最終的 OpenAI 風格區塊：成功時第一個小組成員（`auto/chaos`將其設定為`judgeModel`），否則最後一個成功成員的答案。其他小組答案不會返回，因此您為 N 個呼叫付費並收到一個完成結果。

## 設定

1. 打開**儀表板→混沌模式**（`/dashboard/chaos`）。
2. 轉動它**在**—混沌模式船**預設禁用**（`enabled: false`中的`src/lib/chaos/chaosConfig.ts`）。停用時， `POST /api/chaos/run`會應答`400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`。
3. 選擇參與者和預設值（透過設定儲存保留每個實例）：

   | 場地                | 意義                                                        | 預設/限制                         |
   | ------------------- | ----------------------------------------------------------- | --------------------------------- |
   | `enabled`           | 主開關                                                      | `false`                           |
   | `defaultMode`       | `parallel`或`collaborative` （見下文）                      | `parallel`                        |
   | `providerOverrides` | 每個提供者的參與（`providerId`、可選`modelId`、 `enabled`） | 每個活躍提供者清空= ，最多 200 個 |
   | `systemPrompt`      | 覆蓋內建混沌系統提示                                        | 可選，最多 10 000 個字符          |
   | `timeoutMs`         | 每個模型呼叫的最長時間                                      | `120000` (5 000–600 000)          |
   | `maxTokens`         | 每個模型呼叫的`max_tokens`                                  | `4096` (256–128 000)              |

4. 為每個參與的提供者提供**模型**。提供者的模型是其在混沌模式頁面上啟用的覆蓋的`modelId` （它獲勝），否則**預設型號**其連接。提供者 ID 永遠不會用作模型名稱。兩者都沒有的提供者是**沒有被呼叫**：它在結果中顯示為`status: "error"` ，並顯示訊息 _「沒有為此提供者設定模型。在混沌模式頁面上為其設定模型或連接上的預設模型。」_ 和一個空`modelId`，而其他提供者正常運作。如果沒有選定的提供者俱有模型，則在任何上游請求之前運行都會失敗，並顯示 _“沒有提供程序有模型集。...”_（兩個端點上的HTTP 500）。
5. 運行一個**從頁面本身進行測試**—結果面板顯示每個提供者的答案、狀態和持續時間。

## 執行模式

- **`parallel`**——每個模型會同時收到相同的任務；您會獨立取得所有答案。
- **`collaborative`**——模型會**依序串連執行**：每個模型都能看到上一個模型的輸出，並被要求加以改進、擴充、評論或提出替代方案。回應中的 `summary` 欄位會依串連順序合併成功的輸出（平行執行不會有 `summary`）。

## API

### `POST /api/chaos/run` —儀表板會話

Cookie 驗證（管理會話—參見[MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ）；由儀表板頁面使用。

```jsonc
// body
{
  "task": "Compare approaches to X", // required
  "providers": ["glm", "kimi"], // optional filter
  "mode": "parallel", // optional — overrides defaultMode
  "systemPrompt": "…", // optional override
  "maxTokens": 4096, // optional override
}
```

### `POST /api/skills/collect/chaos` — API鑰

外部呼叫者的不記名令牌變體。鑰匙必須帶有**混沌模式權限**（`chaosModeEnabled`），即**預設關閉**—為每個鍵啟用它**儀表板→ API管理器→編輯金鑰→權限→混沌模式**。身體和上面一樣。

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

兩個端點傳回相同的形狀：

```jsonc
{
  "task": "…",
  "mode": "parallel",
  "startedAt": "2026-09-01T00:00:00.000Z",
  "totalProviders": 3,
  "totalResults": 3,
  "models": [
    {
      "providerId": "glm",
      "providerName": "GLM",
      "modelId": "glm-4.7",
      "status": "success",
      "content": "…",
      "durationMs": 3210,
    },
  ],
  "summary": "…", // collaborative mode only
}
```

## 故障排除

- **`400 Chaos Mode is not enabled`** —上面第2步：全域開關關閉。
- **API密鑰在`/api/skills/collect/chaos`上被拒絕**—該金鑰缺少每個金鑰的`chaosModeEnabled`權限（預設為關閉；這是一個設置，而不是錯誤）。
- **提供者展示`No model set for this provider`** —在混沌模式頁面上設定其模型或在其連接上設定預設模型（請參閱設置，步驟 4）。
- **結果中缺少您期望的提供者**—檢查混沌模式頁面上的`providerOverrides` （停用覆蓋排除它）以及提供者連線是否處於活動狀態。
