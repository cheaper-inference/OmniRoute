# OmniRoute MCP Server Documentation (မြန်မာ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/MCP-SERVER.md) · 🇪🇹 [am](../../../am/docs/frameworks/MCP-SERVER.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/MCP-SERVER.md) · 🇦🇿 [az](../../../az/docs/frameworks/MCP-SERVER.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/MCP-SERVER.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/MCP-SERVER.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/MCP-SERVER.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/MCP-SERVER.md) · 🇩🇰 [da](../../../da/docs/frameworks/MCP-SERVER.md) · 🇩🇪 [de](../../../de/docs/frameworks/MCP-SERVER.md) · 🇬🇷 [el](../../../el/docs/frameworks/MCP-SERVER.md) · 🇪🇸 [es](../../../es/docs/frameworks/MCP-SERVER.md) · 🇪🇪 [et](../../../et/docs/frameworks/MCP-SERVER.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/MCP-SERVER.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/MCP-SERVER.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/MCP-SERVER.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/MCP-SERVER.md) · 🇮🇱 [he](../../../he/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/MCP-SERVER.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/MCP-SERVER.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/MCP-SERVER.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/MCP-SERVER.md) · 🇮🇩 [id](../../../id/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/MCP-SERVER.md) · 🇮🇹 [it](../../../it/docs/frameworks/MCP-SERVER.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/MCP-SERVER.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/MCP-SERVER.md) · 🇰🇭 [km](../../../km/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/MCP-SERVER.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/MCP-SERVER.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/MCP-SERVER.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/MCP-SERVER.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/MCP-SERVER.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/MCP-SERVER.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/MCP-SERVER.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/MCP-SERVER.md) · 🇳🇴 [no](../../../no/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [or](../../../or/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/MCP-SERVER.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/MCP-SERVER.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/MCP-SERVER.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/MCP-SERVER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/MCP-SERVER.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/MCP-SERVER.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/MCP-SERVER.md) · 🇱🇰 [si](../../../si/docs/frameworks/MCP-SERVER.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/MCP-SERVER.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/MCP-SERVER.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/MCP-SERVER.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/MCP-SERVER.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/MCP-SERVER.md) · 🇮🇳 [te](../../../te/docs/frameworks/MCP-SERVER.md) · 🇹🇭 [th](../../../th/docs/frameworks/MCP-SERVER.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/MCP-SERVER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/MCP-SERVER.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/MCP-SERVER.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/MCP-SERVER.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/MCP-SERVER.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/MCP-SERVER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/MCP-SERVER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/MCP-SERVER.md)

---

> လမ်းကြောင်းသတ်မှတ်ခြင်း၊ cache၊ ချုံ့ခြင်း၊ memory၊ skills၊ proxy၊ pool၊ Radar နှင့် context source လုပ်ဆောင်ချက်များအတွက် tool 110 ခုပါဝင်သည့် Model Context Protocol server ဖြစ်သည်။
>
> တရားဝင်အရင်းအမြစ်ဖြစ်သော `open-sse/mcp-server/server.ts` သည် `countUniqueMcpTools()` ဖြင့် **ထပ်တူမရှိသော tool 110 ခု**ကို တွက်ချက်သည်။ ၎င်းတို့တွင် canonical definition 45 ခု (CCR lifecycle tool ခြောက်ခု၊ agent-skills tool သုံးခု၊ `omniroute_radar_catalog` နှင့် `omniroute_x_search` အပါအဝင်)၊ memory (3)၊ skills (4)၊ GitHub skills (3)၊ pool (6)၊ gamification (8)၊ plugins (8)၊ Notion (6)၊ Obsidian (22)၊ local corpus (3) နှင့် RTK အတွက်သာဖြစ်သော compression tool နှစ်ခုတို့ ပါဝင်သည်။

## တပ်ဆင်ခြင်း။

OmniRoute MCP သည် built-in ဖြစ်သည်။ ၎င်းကိုစတင်ပါ-

```bash
omniroute --mcp
```

သို့မဟုတ် open-sse သယ်ယူပို့ဆောင်ရေးမှတဆင့်-

```bash
# Streamable HTTP transport (default port 20128, in-process on the dashboard server)
omniroute                                          # start the dashboard server
omniroute mcp enable --transport streamable-http   # from another shell; HTTP is off by default
# Client endpoint: http://localhost:20128/api/mcp/stream
# stdio: omniroute --mcp
```

HTTP သယ်ယူပို့ဆောင်ရေးများ (`sse` / `streamable-http`၊ ဒက်ရှ်ဘုတ်ဆာဗာမှ လုပ်ငန်းစဉ်အတွင်း ဆောင်ရွက်ပေးသည်) ကို မူရင်းအတိုင်း ပိတ်ထားပြီး ယခင်က `/dashboard/mcp` စာမျက်နှာမှသာ ပြောင်းနိုင်သည်။ v3.8.51 တွင် CLI တွင် parity ရှိသည်-

```bash
omniroute mcp status                                  # enabled/online, transport, tool count
omniroute mcp enable [--transport stdio|sse|streamable-http]
omniroute mcp disable
omniroute mcp restart                                 # resets active sse/streamable-http sessions
```

`mcp enable`/`mcp disable` PATCH တူညီသော `mcpEnabled` (ရွေးချယ်နိုင်သည် `mcpTransport`) ကို `/api/settings` မှတဆင့် dashboard toggles ဆက်တင်။ `mcp restart` `POST /api/mcp/restart` ကိုခေါ်ဆိုသည် : ၎င်းသည် တက်ကြွသော `sse`/`streamable-http` ဆက်ရှင်များကို ဖြိုဖျက်သွားသောကြောင့် နောက်တောင်းဆိုချက်သည် သန့်ရှင်းစွာ ပြန်လည်စတင်ကာ MCP ကိုပိတ်ထားပါက `409` ပြန်ပေးကာ `stdio` ပို့ဆောင်မှုအတွက် `501` (stdio client များသည် ၎င်းတို့၏ကိုယ်ပိုင်လုပ်ငန်းခွဲ — ပိုင်ဆိုင်ထားပြီး ပြန်လည်စတင်ရန် လုပ်ငန်းစဉ်အတွင်း လက်ကိုင်မရှိပါ)။

## Transport များ

MCP server သည် `createMcpServer()` factory တစ်ခုတည်းကို အခြေခံထားသော transport သုံးမျိုးကို ဖော်ထုတ်ပေးသည်-

| Transport         | အသုံးပြုသည့်နေရာ                            | အသုံးပြုရမည့်အချိန်                                      |
| :---------------- | :------------------------------------------ | :------------------------------------------------------- |
| `stdio`           | `open-sse/mcp-server/server.ts`             | IDE integration များ (Claude Desktop, Cursor စသည်)       |
| `sse`             | `POST/GET /api/mcp/sse` via `httpTransport` | event stream လိုအပ်သော Browser/agent client များ         |
| `streamable-http` | `POST/GET/DELETE /api/mcp/stream`           | Multi-session HTTP client များ (`mcp-session-id` header) |

အသုံးပြုနေသော HTTP transport (`sse` သို့မဟုတ် `streamable-http`) ကို `mcpTransport` setting ဖြင့် ရွေးချယ်သည်။ Transport ပြောင်းလဲသည့်အခါ အခြား transport ပေါ်ရှိ ရှိပြီးသား session များကို ပိတ်လိုက်သည်။

### အဝေးမှ ဝင်ရောက်အသုံးပြုခြင်း (manage-scope bypass)

`/api/mcp/*` သည် `src/server/authz/routeGuard.ts` ရှိ LOCAL_ONLY အဆင့်တွင် ပါဝင်သည်။ Route guard သည် loopback နှင့် ယုံကြည်စိတ်ချရသော private-LAN peer များကို အသိအမှတ်ပြုသည်။ သတ်မှတ်ထားသော `/api/mcp/` bypass ကို ဖွင့်ထားပြီး `mcp:connect`၊ `manage` သို့မဟုတ် `admin` ပါဝင်သော
`Authorization: Bearer <api-key>` ကို တင်ပြပါက အခြား client များသည် transport များကို ရောက်ရှိအသုံးပြုနိုင်သည်။ အတည်ပြုထားသော dashboard session တစ်ခုကလည်း ဤ bypass ကို ဖြည့်ဆည်းပေးနိုင်သည်။

Remote MCP-only client အတွက် `mcp:connect` နှင့် လိုအပ်သော tool များ၏ scope များကို ခွင့်ပြုပေးပါ။ ဥပမာအားဖြင့် `mcp:connect` နှင့် `read:health` တို့က ချိတ်ဆက်ခြင်းနှင့်
`omniroute_get_health` ကို ခေါ်ဆိုခြင်းကို ခွင့်ပြုသည်။ Connection scope တစ်ခုတည်းဖြင့် tool operation များကို ခွင့်ပြုမပေးပါ။ `manage` သို့မဟုတ် `admin` မပါဝင်သော HTTP/SSE key များအတွက် tool-scope စစ်ဆေးခြင်းသည် `OMNIROUTE_MCP_ENFORCE_SCOPES` မည်သို့သတ်မှတ်ထားသည်ဖြစ်စေ မဖြစ်မနေ လိုအပ်သည်။

```bash
# mcp:connect နှင့် လိုအပ်သော tool scope များပါဝင်သည့် OmniRoute key တစ်ခုကို ဖန်တီးပါ။
# manage သို့မဟုတ် admin ပါဝင်သော key တစ်ခုသည် remote route gate ကိုလည်း ဖြတ်ကျော်နိုင်သည်။

# ထို့နောက် remote MCP client တစ်ခုမှ ချိတ်ဆက်ပါ-
curl -i \
  -H "Host: your-public-host.example" \
  -H "Authorization: Bearer sk-…" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-03-26","capabilities":{},"clientInfo":{"name":"my-client","version":"0"}}}' \
  https://your-public-host.example/api/mcp/stream
```

ဖွင့်ထားသော bypass ကို ဖြည့်ဆည်းမပေးနိုင်သည့် external client သည် `403 LOCAL_ONLY` ကို ပြန်လည်ပေးပို့သည်။
`localOnlyManageScopeBypassEnabled` ကို ပိတ်ခြင်း သို့မဟုတ် `/api/mcp/` prefix ကို ဖယ်ရှားခြင်းဖြင့် management key တစ်ခုအတွက်ပင် ထို external route access ကို ပိတ်လိုက်သည်။ အနီးကပ် prefix ဖြစ်သော
`/api/cli-tools/runtime/*` သည် ရည်ရွယ်ချက်ရှိရှိ bypass ပြုလုပ်၍ မရပါ — [Route Guard Tiers — Manage-scope carve-out](../security/ROUTE_GUARD_TIERS.md#manage-scope-carve-out) ကို ကြည့်ပါ။

### Origin validation

Authentication ပြီးနောက် `/api/mcp/*` သို့ တောင်းဆိုမှုတိုင်း — transport များနှင့် `status`၊ `tools`၊ `audit`၊ `restart` ကဲ့သို့ management route များအပါအဝင် — caller သည် API key၊ CLI token၊ dashboard session သို့မဟုတ် login ပိတ်ထားသော anonymous loopback ဖြစ်စေ `Origin` header ကို စစ်ဆေးသည်။ ဤသည်မှာ MCP Streamable HTTP spec က လိုအပ်သော DNS-rebinding ကာကွယ်မှု ဖြစ်သည်။

- **`Origin` header မပါရှိခြင်း** → ခွင့်ပြုသည်။ OmniRoute CLI၊ SDK နှင့် IDE client များသည် ၎င်းကို မပို့ပါ။
- **ခွင့်ပြုထားသော `Origin`** → မည်သည့် port မဆိုရှိ `localhost`၊ `127.0.0.1` သို့မဟုတ် `[::1]`၊ သို့မဟုတ် OmniRoute ၏ ကိုယ်ပိုင် public origin ဖြစ်သည့် `OMNIROUTE_PUBLIC_BASE_URL` / `NEXT_PUBLIC_BASE_URL` / `NEXT_PUBLIC_APP_URL`၊ ယုံကြည်စိတ်ချရသော reverse proxy ၏ forwarded origin (`OMNIROUTE_TRUST_PROXY`၊ base URL မသတ်မှတ်ထားသည့်အခါတွင်သာ) သို့မဟုတ် တိုက်ရိုက် loopback/LAN IP host ဖြစ်သည်။ `Host` header တစ်ခုတည်းဖြင့် origin ကို ယုံကြည်စိတ်ချရသည်ဟု မသတ်မှတ်နိုင်ပါ။
- **`null` အပါအဝင် အခြားမည်သည့် `Origin` မဆို** → JSON-RPC error body ဖြင့် `403` ပြန်ပေးသည်- `id: null`၊ `error.code: -32000`၊ `error.data.code: "INVALID_ORIGIN"`။ မှန်ကန်သော CSRF token ကို တင်ပြသော dashboard session ကို အခြား dashboard write operation များကဲ့သို့ ဆက်လက်လက်ခံသည်။

Reverse proxy နောက်ကွယ်တွင် ဝန်ဆောင်မှုပေးထားသော browser MCP client အတွက် `OMNIROUTE_PUBLIC_BASE_URL` လိုအပ်သည်။ အခြား origin များအတွက် allow-list မရှိပါ။ CORS preflight (`OPTIONS`) ကို Origin စစ်ဆေးခြင်း မပြုပါ၊ ၎င်းနောက် လိုက်လာသော request ကိုသာ စစ်ဆေးသည်။

## IDE ဖွဲ့စည်းသတ်မှတ်မှု

Claude Desktop၊ Cursor၊ Cline နှင့် ကိုက်ညီသော MCP client များကို စနစ်ထည့်သွင်းရန် [MCP Client ဖွဲ့စည်းသတ်မှတ်မှု](../guides/SETUP_GUIDE.md#mcp-client-configuration) ကို ကြည့်ပါ။

---

## မရှိမဖြစ် ကိရိယာများ (14) — အဆင့် 1

| ကိရိယာ                          | နယ်ပယ်များ            | ဖော်ပြချက်                                                                                                                                                       |
| :------------------------------ | :-------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_get_health`          | `read:health`         | လည်ပတ်နေချိန်၊ မမ်မိုရီ၊ circuit breaker များ၊ နှုန်းကန့်သတ်ချက်များ၊ cache စာရင်းအင်းများ                                                                       |
| `omniroute_list_combos`         | `read:combos`         | မဟာဗျူဟာများနှင့်အတူ ဖွဲ့စည်းသတ်မှတ်ထားသော combo အားလုံး (မက်ထရစ်များကို ရွေးချယ်ထည့်သွင်းနိုင်သည်)                                                              |
| `omniroute_get_combo_metrics`   | `read:combos`         | သတ်မှတ်ထားသော combo တစ်ခုအတွက် စွမ်းဆောင်ရည် မက်ထရစ်များ                                                                                                         |
| `omniroute_switch_combo`        | `write:combos`        | combo တစ်ခုကို ဖွင့်ပါ သို့မဟုတ် ပိတ်ပါ                                                                                                                          |
| `omniroute_create_combo`        | `write:combos`        | လက်ရှိ combo API မှတစ်ဆင့် စစ်ဆေးအတည်ပြုထားသော combo တစ်ခုကို ဖန်တီးပါ                                                                                           |
| `omniroute_check_quota`         | `read:quota`          | အသုံးပြုပြီး/စုစုပေါင်း quota၊ ကျန်ရှိသည့် ရာခိုင်နှုန်း၊ ပြန်လည်သတ်မှတ်ချိန်၊ token အခြေအနေ                                                                     |
| `omniroute_route_request`       | `execute:completions` | OmniRoute routing မှတစ်ဆင့် chat completion တစ်ခု ပေးပို့ပါ                                                                                                      |
| `omniroute_cost_report`         | `read:usage`          | ကာလအလိုက် ကုန်ကျစရိတ်အစီရင်ခံစာ (session/day/week/month)                                                                                                         |
| `omniroute_list_models_catalog` | `read:models`         | စွမ်းဆောင်နိုင်မှုများ၊ အခြေအနေနှင့် ဈေးနှုန်းများပါဝင်သော model catalog အပြည့်အစုံ                                                                              |
| `omniroute_radar_catalog`       | `read:radar`          | စက်တွင်း၌ လက်မှတ်ရေးထိုးထားသော Radar catalog၊ provider/family filter များကို ရွေးချယ်အသုံးပြုနိုင်သည်                                                            |
| `omniroute_tool_search`         | `read:tools`          | မှတ်ပုံတင်ထားသော MCP catalog မှ ကိရိယာများကို ရှာဖွေဖော်ထုတ်ပါ                                                                                                   |
| `omniroute_web_search`          | `execute:search`      | ဖွဲ့စည်းသတ်မှတ်ထားသော ရှာဖွေရေး provider များမှတစ်ဆင့် ဝဘ်တွင် ရှာဖွေပါ။ X/Twitter မပါဝင်ပါ။                                                                     |
| `omniroute_x_search`            | `execute:search`      | xAI/SuperGrok မှတစ်ဆင့် X တွင် ရှာဖွေပါ၊ သို့မဟုတ် Xquik API ရလဒ်များအတွက် `xquik-search` ကို ရွေးချယ်ပါ။ ရွေးချယ်ထားသော backend အတွက် အထောက်အထားများ လိုအပ်သည်။ |
| `omniroute_web_fetch`           | `execute:search`      | ဖွဲ့စည်းသတ်မှတ်ထားသော fetch provider များမှတစ်ဆင့် ဝဘ်အကြောင်းအရာကို ရယူပါ                                                                                       |

## အဆင့်မြင့် ကိရိယာများ (11) — အဆင့် 2

| Tool                               | Scopes                               | Description                                                                                                                                |
| :--------------------------------- | :----------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_simulate_route`         | `read:health`, `read:combos`         | အရန်လမ်းကြောင်း tree ပါဝင်သော တကယ်မလုပ်ဆောင်သည့် လမ်းကြောင်း simulation                                                                    |
| `omniroute_set_budget_guard`       | `write:budget`                       | အဆင့်လျှော့ချခြင်း/ပိတ်ဆို့ခြင်း/သတိပေးခြင်း လုပ်ဆောင်ချက်ပါဝင်သော session ဘတ်ဂျက်                                                         |
| `omniroute_set_routing_strategy`   | `write:combos`                       | Runtime တွင် combo မဟာဗျူဟာကို အပ်ဒိတ်လုပ်ခြင်း (ဦးစားပေး/အလေးချိန်ပေး/အလိုအလျောက်/စသည်)                                                   |
| `omniroute_set_resilience_profile` | `write:resilience`                   | `aggressive` / `balanced` / `conservative` resilience ကြိုတင်သတ်မှတ်ချက်ကို အသုံးပြုခြင်း                                                  |
| `omniroute_test_combo`             | `execute:completions`, `read:combos` | တကယ့် upstream ခေါ်ဆိုမှုကို အသုံးပြုပြီး combo တစ်ခုအတွင်းရှိ provider တိုင်းကို တိုက်ရိုက်စမ်းသပ်ခြင်း                                   |
| `omniroute_get_provider_metrics`   | `read:health`                        | p50/p95/p99 latency နှင့် circuit breaker အခြေအနေပါဝင်သော provider တစ်ခုချင်းစီအလိုက် metrics                                              |
| `omniroute_best_combo_for_task`    | `read:combos`, `read:health`         | ဘတ်ဂျက်/latency ကန့်သတ်ချက်များနှင့်အတူ လုပ်ငန်းအမျိုးအစားအလိုက် combo ကို အကြံပြုခြင်း                                                    |
| `omniroute_explain_route`          | `read:health`, `read:usage`          | တောင်းဆိုချက်တစ်ခုကို provider တစ်ခုထံသို့ အဘယ်ကြောင့် လမ်းကြောင်းပေးခဲ့ကြောင်း ရှင်းပြခြင်း (အမှတ်ပေးသည့်အချက်များ + အရန်လမ်းကြောင်းများ) |
| `omniroute_get_session_snapshot`   | `read:usage`                         | Session snapshot အပြည့်အစုံ- ကုန်ကျစရိတ်၊ tokens၊ ထိပ်တန်း models/providers၊ အမှားများနှင့် ဘတ်ဂျက်အစောင့်                                 |
| `omniroute_db_health_check`        | `read:health`, `write:resilience`    | ပျက်နေသော combo refs / မိဘမဲ့ rows ကဲ့သို့သော database drift ကို ရောဂါရှာဖွေခြင်း (နှင့် ရွေးချယ်နိုင်သည့် အလိုအလျောက်ပြုပြင်ခြင်း)        |
| `omniroute_sync_pricing`           | `pricing:write`                      | ပြင်ပရင်းမြစ်များ (LiteLLM) မှ ဈေးနှုန်းဒေတာကို ထပ်တူပြုခြင်း၊ `dryRun` ကို ပံ့ပိုးသည်                                                     |

## Cache ကိရိယာများ (2)

| Tool                    | Scopes        | Description                                                                  |
| :---------------------- | :------------ | :--------------------------------------------------------------------------- |
| `omniroute_cache_stats` | `read:cache`  | Semantic cache၊ prompt-cache နှင့် idempotency စာရင်းအင်းများ                |
| `omniroute_cache_flush` | `write:cache` | Cache ကို စနစ်တစ်ခုလုံးအတွက် သို့မဟုတ် signature/model အလိုက် ရှင်းလင်းခြင်း |

## Compression Tools (၁၃) ခု၊

| ကိရိယာ                              | နယ်ပယ်များ          | ဖော်ပြချက်                                                                                                                                               |
| :---------------------------------- | :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_compression_status`      | `read:compression`  | ဖိသိပ်မှုဆက်တင်များ၊ ခွဲခြမ်းစိတ်ဖြာချက်အကျဉ်းချုပ်နှင့် ကက်ရှ်သတိထားရသည့် ကိန်းဂဏန်းများ ( `analytics.mcpDescriptionCompression` မက်တာဒေတာများ အပါအဝင်) |
| `omniroute_compression_configure`   | `write:compression` | ဖိသိပ်မှုမုဒ်၊ အတိုင်းအတာ၊ ပစ်မှတ်အချိုး၊ စနစ်အပေးအယူ ထိန်းသိမ်းမှု၊ MCP ဖော်ပြချက် ချုံ့ခလုတ်ကို စီစဉ်သတ်မှတ်ပါ                                         |
| `omniroute_set_compression_engine`  | `write:compression` | တက်ကြွသောအင်ဂျင် (off/caveman/rtk/stacked) နှင့် Caveman/RTK ပြင်းထန်မှုကို ရွေးပါ။                                                                      |
| `omniroute_list_compression_combos` | `read:compression`  | compression combos နှင့် ၎င်းတို့၏အင်ဂျင်ပိုက်လိုင်းများကို စာရင်းပြုစုပါ။                                                                               |
| `omniroute_compression_combo_stats` | `read:compression`  | ခွဲခြမ်းစိတ်ဖြာမှုများကို ကွန်ဘိုနှင့် အင်ဂျင်ဖြင့် အုပ်စုဖွဲ့ထားသည်။                                                                                    |
| `omniroute_ccr_store`               | `write:compression` | ကန့်သတ်ထားသော in-memory CCR စတိုးတွင် ခေါ်ဆိုသူ- သီးခြားအကြောင်းအရာကို သိမ်းဆည်းပြီး အမှတ်အသားတစ်ခုနှင့် `ccr://` ရည်ညွှန်းချက်ကို ပြန်ပေးသည်            |
| `omniroute_ccr_retrieve`            | `read:compression`  | CCR အကြောင်းအရာကို အပြည့်အစုံ သို့မဟုတ် ခေါင်း၊ အမြီး၊ လိုင်းများ၊ grep နှင့် stats မုဒ်များဖြင့် ရယူပါ                                                  |
| `omniroute_ccr_inspect`             | `read:compression`  | အကြောင်းအရာမပြန်ဘဲ ခေါ်ဆိုသူပိုင် CCR မက်တာဒေတာကို စစ်ဆေးပါ။                                                                                             |
| `omniroute_ccr_list`                | `read:compression`  | ခေါ်ဆိုသူပိုင် CCR လုပ်ကွက်များအတွက် paginated metadata ကို စာရင်းပြုစုပါ။                                                                               |
| `omniroute_ccr_delete`              | `write:compression` | ခေါ်ဆိုသူပိုင် CCR ဘလောက်ကို ဖျက်ပါ။                                                                                                                     |
| `omniroute_ccr_stats`               | `read:compression`  | ခေါ်ဆိုသူ-သတ်မှတ်မှတ်ဉာဏ်အသုံးပြုမှု၊ ဘဝသံသရာကောင်တာများနှင့် စတိုးဆိုင်ကန့်သတ်ချက်များကို အစီရင်ခံပါ။                                                   |
| `omniroute_rtk_discover`            | `read:compression`  | ရွေးချယ်မှုတွင် RTK အထွက်နမူနာများတွင် ထပ်တလဲလဲ ဆူညံသံများကို ရှာဖွေပါ။                                                                                  |
| `omniroute_rtk_learn`               | `read:compression`  | ရွေးချယ်နိုင်သောနမူနာများမှ ပြန်လည်သုံးသပ်နိုင်သော RTK စစ်ထုတ်မှုမူကြမ်းကို ဖန်တီးပါ။                                                                    |

CCR entries use a two-tier store: a hot in-memory tier backed, on local non-cloud runtimes, by a durable SQLite tier (`ccr_blocks`, on by default) so a block survives eviction or a restart until its TTL runs out — except blocks over 512 KB, cloud runtimes and `COMPRESSION_CCR_DURABLE_STORE=false`, which stay memory-only. The durable write is best effort: it is dropped while 1,000 writes are already pending, and a failed SQLite write is logged, not retried, so that block is lost on restart. Each block is limited to 2 MiB, each principal to 16 MiB, and the global store to 64 MiB. Entries default to a 24-hour TTL (maximum seven days). Full MCP retrieval is limited to 256 KiB; larger blocks remain available through the ranged and grep modes. Storage, retrieval, listing, inspection, deletion, and stats are isolated by the authenticated API-key principal. Audit records contain hashes and size metadata, never content. Operator-facing details (the two markers, client prerequisites, `codemode:false`, per-tool scopes, pagination, and a diagnostic matrix) live in [Compression Engines → Prerequisites / operator guide](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

`omniroute_compression_status` MCP ဖော်ပြချက်ချုံ့မှုကို `analytics.mcpDescriptionCompression` အောက်တွင် သီးခြားစီဖော်ပြသည်။ ထိုတန်ဖိုးများသည် MCP စာရင်းဝင်ဖော်ပြချက်များအတွက် မက်တာဒေတာအရွယ်အစား ခန့်မှန်းချက်များ (`tools`၊ `prompts`၊ `resources`၊ နှင့် `resourceTemplates`); ၎င်းတို့သည် ဝန်ဆောင်မှုပေးသူအသုံးပြုမှုပြေစာများမဟုတ်သည့်အပြင် `source: "mcp_metadata_estimate"` ဖြင့် အမှတ်အသားပြုထားသည်။

### MCP အသုံးပြုနိုင်စွမ်းသစ်ပင် စစ်ထုတ်ခြင်း (v3.8.0)

အထက်ဖော်ပြပါ ချုံ့ချဲ့ကိရိယာများနှင့် သီးခြား၊ OmniRoute တွင် ၎င်းကို ချုံ့ပေးသည့် လုပ်ဆောင်ချက်အပြီး စစ်ထုတ်မှုတစ်ခု ပါဝင်သည်။** ကိရိယာရလဒ်များ** MCP browser/accessibility ကိရိယာများ၏ အေးဂျင့်ထံ မပြန်မီ။ ဤ filter သည် — ကိရိယာတစ်ခုမဟုတ်ပါ၊ ၎င်းသည် verbose accessibility-tree သို့မဟုတ် browser-snapshot စာသား (≥ 2000 chars) ပါရှိသော မည်သည့် tool ရလဒ်တွင်မဆို ပွင့်လင်းမြင်သာစွာ လုပ်ဆောင်ပါသည်။

အဓိက အပြုအမူများ

- ≥ 30 ဆက်တိုက် ထပ်ခါတလဲလဲ ပေါက်ဖော်လိုင်းများကို ဦးခေါင်း + အမြီးအကျဉ်းသို့ ခေါက်သိမ်းပါ။
- Playwright/computer-use လိုအပ်သော `[ref=eXX]` ကျောက်ဆူးများကို ထိန်းသိမ်းသည်။
- လမ်းကြောင်းပြမှု အရိပ်အမြွက်ဖြင့် ကြီးကြီးကျယ်ကျယ် စာသား (> 50,000) ကို ခက်ခက်ခဲခဲ ဖြတ်တောက်ပေးသည်
- မျှော်လင့်ထားသော စုဆောင်းငွေ-** 60-80%** ဘရောက်ဆာ snapshot payloads ပေါ်တွင်

စီစဉ်သတ်မှတ်ခြင်း- ကမ္ဘာလုံးဆိုင်ရာဆက်တင်များတွင် `compression.mcpAccessibility` (migration 056)။ အကောင်အထည်ဖော်မှု- `open-sse/services/compression/engines/mcpAccessibility/` စာရွက်စာတမ်းအပြည့်အစုံ- [Compression Engines — MCP Accessibility Tree Filter](../compression/COMPRESSION_ENGINES.md#mcp-accessibility-tree-filter) ။

ဤကိရိယာများနောက်ကွယ်ရှိ runtime compression model အတွက် [Compression Engines](../compression/COMPRESSION_ENGINES.md) နှင့် [RTK Compression ကို](../compression/RTK_COMPRESSION.md) ကြည့်ပါ။

## 1Proxy ကိရိယာများ (3)

| Tool                        | Scopes         | Description                                                                                   |
| :-------------------------- | :------------- | :-------------------------------------------------------------------------------------------- |
| `omniroute_oneproxy_fetch`  | `read:proxies` | 1proxy ဈေးကွက်မှ အခမဲ့ proxy များကို ရယူရန် (protocol/country/quality/limit စစ်ထုတ်မှုများ)   |
| `omniroute_oneproxy_rotate` | `read:proxies` | နည်းဗျူဟာ (`random` / `quality` / `sequential`) အလိုက် နောက်ထပ်ရရှိနိုင်သည့် proxy ကို ရယူရန် |
| `omniroute_oneproxy_stats`  | `read:proxies` | Pool စာရင်းအင်းများ၊ sync အခြေအနေ၊ protocol နှင့် နိုင်ငံအလိုက် ဖြန့်ဝေမှု                    |

## Memory ကိရိယာများ (3)

`open-sse/mcp-server/tools/memoryTools.ts` တွင် သတ်မှတ်ထားသည်။ Auth/scope ကို စံ MCP scope pipeline မှတစ်ဆင့် လိုက်နာစေသည်။

| Tool                      | Scopes         | Description                                                                                                          |
| :------------------------ | :------------- | :------------------------------------------------------------------------------------------------------------------- |
| `omniroute_memory_search` | `read:memory`  | Token budget ကန့်သတ်မှုကို လိုက်နာစေပြီး query / type / API key အလိုက် memory များကို ရှာဖွေရန်                      |
| `omniroute_memory_add`    | `write:memory` | Memory entry အသစ်တစ်ခု ထည့်ရန် (`factual` / `episodic` / `procedural` / `semantic`)                                  |
| `omniroute_memory_clear`  | `write:memory` | API key တစ်ခုအတွက် memory များကို ရှင်းလင်းရန်၊ type သို့မဟုတ် `olderThan` timestamp ဖြင့် စိတ်ကြိုက်စစ်ထုတ်နိုင်သည် |

## Skill ကိရိယာများ (4)

`open-sse/mcp-server/tools/skillTools.ts` တွင် သတ်မှတ်ထားသည်။ `src/lib/skills/registry` + `src/lib/skills/executor` တို့က ပံ့ပိုးထားသည်။

| Tool                          | Scopes           | Description                                                                                                        |
| :---------------------------- | :--------------- | :----------------------------------------------------------------------------------------------------------------- |
| `omniroute_skills_list`       | `read:skills`    | API key၊ အမည် သို့မဟုတ် ဖွင့်ထားသည့်အခြေအနေဖြင့် စိတ်ကြိုက်စစ်ထုတ်ကာ မှတ်ပုံတင်ထားသော skill များကို စာရင်းပြုစုရန် |
| `omniroute_skills_enable`     | `write:skills`   | သတ်မှတ်ထားသော skill တစ်ခုကို ID ဖြင့် ဖွင့်ရန် သို့မဟုတ် ပိတ်ရန်                                                   |
| `omniroute_skills_execute`    | `execute:skills` | ပေးထားသော input ဖြင့် skill တစ်ခုကို လုပ်ဆောင်ပြီး execution record ကို ပြန်ပေးရန်                                 |
| `omniroute_skills_executions` | `read:skills`    | မကြာသေးမီက skill လုပ်ဆောင်မှုမှတ်တမ်းကို စာရင်းပြုစုရန်                                                            |

## Notion Context Source (6)

`open-sse/mcp-server/tools/notionTools.ts` တွင် သတ်မှတ်ထားသည်။ Token ကို `src/lib/db/notion.ts` မှတစ်ဆင့် `key_value` table တွင် သိမ်းဆည်းထားသည်။ REST client သည် `src/lib/notion/api.ts` တွင်ရှိသည်။ Settings API သည် `src/app/api/settings/notion/route.ts` တွင်ရှိသည်။ Dashboard UI သည် `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx` တွင်ရှိသည်။

သင်၏ Notion integration token ကို Endpoint dashboard ရှိ **Context Sources** tab မှဖြစ်စေ၊ REST API မှတစ်ဆင့်ဖြစ်စေ စီစဉ်သတ်မှတ်ပါ။

```bash
# Token သတ်မှတ်ရန်
curl -X POST http://localhost:20128/api/settings/notion \
  -H "Content-Type: application/json" \
  -d '{"token": "ntn_..."}'

# အခြေအနေ စစ်ဆေးရန်
curl http://localhost:20128/api/settings/notion

# ချိတ်ဆက်မှု ဖြုတ်ရန်
curl -X DELETE http://localhost:20128/api/settings/notion
```

| Tool                         | Scopes         | Description                                                                               |
| :--------------------------- | :------------- | :---------------------------------------------------------------------------------------- |
| `notion_search`              | `read:notion`  | Page နှင့် database အားလုံးတွင် full-text ရှာဖွေမှု ပြုလုပ်ရန်                            |
| `notion_get_page`            | `read:notion`  | Page တစ်ခုကို ၎င်း၏ properties များနှင့်အတူ ID ဖြင့် ရယူရန်                               |
| `notion_list_block_children` | `read:notion`  | Page သို့မဟုတ် block တစ်ခု၏ child block များကို စာရင်းပြုစုရန်                            |
| `notion_query_database`      | `read:notion`  | Filter၊ sort နှင့် pagination များဖြင့် database တစ်ခုကို query ပြုလုပ်ရန်                |
| `notion_get_database`        | `read:notion`  | Database schema ကို ID ဖြင့် ရယူရန်                                                       |
| `notion_append_blocks`       | `write:notion` | Parent block တစ်ခုသို့ child block များကို ထပ်ဖြည့်ရန် (request တစ်ခုလျှင် အများဆုံး 100) |

## Agent Skill Catalog ကိရိယာများ (3)

`open-sse/mcp-server/tools/agentSkillTools.ts` တွင် သတ်မှတ်ထားသည်။ `src/lib/agentSkills/catalog` ဖြင့် ပံ့ပိုးထားသည်။ ဤကိရိယာများသည် ထည့်သွင်းချက် 45 ခုပါသော Agent Skills စာရွက်စာတမ်း catalog ကို MCP client များနှင့် ပြင်ပ agent များထံ ဖော်ထုတ်ပေးသည်။ Scope: `read:catalog`။

| ကိရိယာ                            | Scope များ     | ဖော်ပြချက်                                                                                                                                                                                          |
| :-------------------------------- | :------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | `read:catalog` | ရွေးချယ်နိုင်သော `category` (api\|cli) နှင့် `area` filter များဖြင့် agent skill 45 ခုလုံးကို စာရင်းပြုစုပြီး metadata + coverage ကို ပြန်ပေးသည်                                                    |
| `omniroute_agent_skills_get`      | `read:catalog` | canonical `id` ဖြင့် skill တစ်ခုအတွက် metadata အပြည့်အစုံ + SKILL.md အကြောင်းအရာကို ရယူသည်                                                                                                          |
| `omniroute_agent_skills_coverage` | `read:catalog` | Coverage စာရင်းအင်းများ− API skill 23 ခု၊ CLI skill 21 ခုနှင့် config skill 1 ခုတို့အနက် filesystem ပေါ်တွင် SKILL.md ဖိုင်များရှိသည့် အရေအတွက်ကို catalog စုစုပေါင်းများနှင့် နှိုင်းယှဉ်ဖော်ပြသည် |

Catalog အပြည့်အစုံနှင့် ပြင်ပ agent များက ၎င်းကို အသုံးပြုပုံအတွက် [AGENT-SKILLS.md](./AGENT-SKILLS.md) ကို ကြည့်ပါ။

## ဆက်စပ် Framework များ (v3.8.0)

အထက်ပါ MCP ကိရိယာစာရင်း (ထပ်တူမရှိသော ကိရိယာ 110 ခု၊ `countUniqueMcpTools()` ဖြင့် တွက်ချက်ထားသည်) ကို runtime routing/cache/compression/memory/skills/proxy/context-source လုပ်ဆောင်ချက်များအတွက် ရည်ရွယ်ချက်ရှိရှိ
ကန့်သတ်ထားသည်။ v3.8.0 တွင် MCP server နှင့်အတူ ဆက်စပ် framework နှစ်ခုပါဝင်ပြီး ၎င်းတို့ကို သီးခြားမှတ်တမ်းတင်ထားသည်။

### Cloud Agent များ

Cloud Agent များသည် LLM provider များအတွက် အသုံးပြုသည့် တူညီသော connection model မှတစ်ဆင့်
OmniRoute နှင့် ချိတ်ဆက်ထားသော process ပြင်ပ AI coding agent များ (codex-cloud, cursor-cloud, devin, jules) ဖြစ်သည်။ ၎င်းတို့ကို
သီးခြား REST မျက်နှာပြင် (`/api/v1/agents/*`) မှတစ်ဆင့် ဖော်ထုတ်ပေးထားပြီး MCP ကိရိယာ catalog ၏ အစိတ်အပိုင်း **မဟုတ်ပါ**
— Cloud Agent တစ်ခုကို ခေါ်ယူခြင်းသည် MCP scope ကို အသုံးမပြုပါ။

- အကောင်အထည်ဖော်မှု: `src/lib/cloudAgent/` (`registry.ts`, `agents/codex.ts`, `agents/cursor.ts`, `agents/devin.ts`, `agents/jules.ts`)။
- Lifecycle: `createTask`, `getStatus`, `approvePlan`, `sendMessage`, `listSources`။
- စာရွက်စာတမ်း: [docs/frameworks/CLOUD_AGENT.md](./CLOUD_AGENT.md)။

### Guardrail များ

Guardrail များသည် chat pipeline အတွင်း အသုံးပြုသည့် execution မတိုင်မီ/ပြီးနောက် filter များ (vision-bridge, pii-masker, prompt-injection)
ဖြစ်သည်။ ၎င်းတို့သည် MCP tool/route layer သို့ မရောက်မီ လုပ်ဆောင်ပြီး ဖွဲ့စည်းပုံသတ်မှတ်ထားသော ချိုးဖောက်မှုများကို audit pipeline သို့ ထုတ်လွှတ်ပေးသည်။ ၎င်းတို့ကို MCP tool များအဖြစ် ခေါ်ယူခြင်းမရှိပါ။

- အကောင်အထည်ဖော်မှု: `src/lib/guardrails/`။
- စာရွက်စာတမ်း: [docs/security/GUARDRAILS.md](../security/GUARDRAILS.md)။

ပိတ်ဆို့ခံထားရပုံရသော MCP call တစ်ခုကို debug လုပ်သည့်အခါ MCP audit log
(`scope_denied:*` entry များ) နှင့် guardrails audit trail နှစ်ခုလုံးကို စစ်ဆေးပါ — request တစ်ခုသည် MCP scope enforcement layer သို့ မရောက်မီ
guardrail တစ်ခုက **ကြိုတင်၍** ငြင်းပယ်နိုင်သည်။

---

## REST API Endpoint များ

| Endpoint               | Method                | ဖော်ပြချက်                                                                                                | Auth                           |
| :--------------------- | :-------------------- | :-------------------------------------------------------------------------------------------------------- | :----------------------------- |
| `/api/mcp/status`      | `GET`                 | Server အခြေအနေ− heartbeat၊ HTTP transport အခြေအနေ၊ audit လုပ်ဆောင်ချက် အကျဉ်းချုပ်                        | စီမံခန့်ခွဲမှု (session/admin) |
| `/api/mcp/tools`       | `GET`                 | ကိရိယာ catalog (အမည်၊ ဖော်ပြချက်၊ scope များ၊ phase၊ အရင်းအမြစ် endpoint များ)                            | စီမံခန့်ခွဲမှု                 |
| `/api/mcp/sse`         | `GET` / `POST`        | SSE transport endpoint (`mcpEnabled` + `mcpTransport === "sse"` ဖြင့် ထိန်းချုပ်ထားသည်)                   | API key + scope များ           |
| `/api/mcp/stream`      | `POST`/`GET`/`DELETE` | Streamable HTTP transport (`mcp-session-id` header ကို အသုံးပြုသည်၊ `DELETE` သည် session ကို အဆုံးသတ်သည်) | API key + scope များ           |
| `/api/mcp/audit`       | `GET`                 | `mcp_tool_audit` မှ audit log entry များ (filter များ− `limit`, `offset`, `tool`, `success`, `apiKeyId`)  | စီမံခန့်ခွဲမှု                 |
| `/api/mcp/audit/stats` | `GET`                 | စုစည်းထားသော audit စာရင်းအင်းများ (`totalCalls`, `successRate`, `avgDurationMs`, ထိပ်တန်းကိရိယာများ)      | စီမံခန့်ခွဲမှု                 |

အရင်းအမြစ်ဖိုင်များ: `src/app/api/mcp/{status,tools,sse,stream,audit,audit/stats}/route.ts`။

Settings တွင် MCP server ကို ဖွင့်ထားခြင်း (`mcpEnabled`) နှင့် သင့်လျော်သော `mcpTransport` ကို ရွေးချယ်ထားခြင်း မရှိမချင်း SSE နှင့် Streamable HTTP transport နှစ်ခုလုံးကို ပိတ်ဆို့ထားသည်။ မှားယွင်းသော transport ကို ပြင်ဆင်သတ်မှတ်ထားပါက route သည် settings ပြောင်းရန် အကြံပြုချက်နှင့်အတူ HTTP 400 ကို ပြန်ပေးသည်။

---

## အထောက်အထားပြခြင်းနှင့် Scope များ

MCP tool ခေါ်ဆိုမှုများသည် ခေါ်ဆိုသူထံမှ scope string များကို ဖတ်ယူသည်။ ထိုစစ်ဆေးမှုသည်
တစ်ခုနှင့်တစ်ခု သီးခြားဖြစ်သော namespace သုံးခုအနက် တစ်ခုဖြစ်သည်။
စစ်ဆေးသူတစ်ဦးထံမှ အောင်မြင်မှုရခြင်းသည် အခြားစစ်ဆေးသူများထံမှ အောင်မြင်မှုရခြင်း
မဟုတ်ပါ။ စည်းမျဉ်းများကို [Three scope namespaces](#three-scope-namespaces) တွင်
ကြည့်ပါ။
Tool catalog ကို [MCP tool scopes](#mcp-tool-scopes) တွင် ကြည့်ပါ။

### Scope namespace သုံးခု

API key ပေါ်ရှိ `manage`၊ MCP tool ပေါ်ရှိ `read:compression` နှင့်
`oma_live_…` access token ပေါ်ရှိ `read` တို့သည် မတူညီသော grant သုံးခုဖြစ်သည်။
mutating management route သို့ `read` access token ပေးပို့သော ခေါ်ဆိုသူများသည် HTTP 403
`Access token scope 'read' is insufficient; 'write' required.` ကို ရရှိသည်။
ထိုအဆင့်သတ်မှတ်မှုမှာ `scopeSatisfies` ဖြစ်သည်။ ၎င်းသည် MCP table ကို
တိုင်ပင်ခြင်းမပြုသကဲ့သို့ MCP matcher ကလည်း ၎င်းကို တိုင်ပင်ခြင်းမပြုပါ။

| Namespace          | Credential                                                                             | Checker                           | အောင်မြင်မှုက ခွင့်ပြုသည့်အရာ                                |
| :----------------- | :------------------------------------------------------------------------------------- | :-------------------------------- | :----------------------------------------------------------- |
| API-key management | `api_keys.scopes`                                                                      | `hasManageScope`                  | ထို Bearer key အတွက် Management REST                         |
| API-key additive   | တူညီသော array မှ exact string တစ်ခု                                                    | အောက်တွင် အမည်ဖော်ပြထားသော helper | ထို capability တစ်ခုတည်း                                     |
| MCP tool scopes    | တူညီသော array၊ မဟုတ်လျှင် MCP `_meta` (HTTP/SSE သာ)၊ မဟုတ်လျှင် `OMNIROUTE_MCP_SCOPES` | `scopeMatches`                    | enforcement ဖွင့်ထားသည်နှင့် ထို tool ကို                    |
| Access token       | `oma_live_…`                                                                           | `scopeSatisfies`                  | method နှင့် path အရ ထို rank လိုအပ်သော management route ကို |

Credential တစ်ခုချင်းစီကို mint ပြုလုပ်ခြင်းအကြောင်းကို
[Management Authentication](../guides/MANAGEMENT-AUTH.md) တွင် ဖော်ပြထားသည်။

#### API-key scopes

`api_keys.scopes` array တစ်ခုတည်းသည် အလုပ်နှစ်မျိုးကို ထောက်ပံ့သည်။ ၎င်းတို့သည်
function မတူညီစွာ အသုံးပြုသည်။

**Management REST။** `manage` နှင့် `admin` တို့သည်
`MANAGEMENT_API_KEY_SCOPES` (`src/shared/constants/managementScopes.ts`) ၏ အဖွဲ့ဝင်များဖြစ်သည်။
ထို key အတွက် management route များကို ခွင့်ပြုသည့်အရာမှာ `hasManageScope` ဖြစ်သည်။
ထို route များတွင် `admin` သည် management လုပ်ဆောင်နိုင်သည်။ ဤနေရာရှိ `admin` ဟူသော
စကားလုံးသည် access-token rank မဟုတ်သကဲ့သို့ MCP tool scopes များထဲသို့လည်း
ချဲ့ထွင်မပေးပါ။

**Additive strings။** တစ်ခုချင်းစီသည် exact membership test ဖြစ်ပြီး
`MANAGEMENT_API_KEY_SCOPES` ၏ အပြင်ဘက်တွင် ရှိနေသည်။

| Scope                          | အောင်မြင်မှုက ခွင့်ပြုသည့်အရာ                                                                                                                                                 |
| :----------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mcp:connect`                  | non-loopback `/api/mcp/` LOCAL_ONLY carve-out တစ်ခုတည်း (`hasMcpConnectOrManageScope`)။ `manage` သို့မဟုတ် `admin` ပါသော key သည် ထို carve-out ကို အောင်မြင်ဆဲဖြစ်သည်။        |
| `self:usage`                   | ဤ key အတွက် `GET /api/v1/me/status` (`src/app/api/v1/me/status/route.ts`)။ ဖန်တီးချိန်တွင် `POST /api/keys` က ဤ scope ကို ထည့်ပေးသည် (`normalizeSelfServiceScopesForCreate`)။ |
| `self:account-quota`           | ထို status payload အတွင်းရှိ upstream account quota များ (`src/lib/usage/apiKeySelfService.ts`)။ status route သည် `self:usage` ကို ဆက်လက်လိုအပ်သည်။                           |
| `policy:bypass-provider-quota` | ဤ key ၏ inference ခေါ်ဆိုမှုများသည် provider-quota policy ကို ကျော်သွားသည် (`src/sse/handlers/chat.ts` ရှိ `hasProviderQuotaBypassScope`)။                                    |

#### ကိုက်ညီမှု

Catalog သည် [MCP tool scopes](#mcp-tool-scopes) အောက်ရှိ table ဖြစ်သည်။
`src/shared/constants/mcpScopes.ts` ထဲရှိ `MCP_SCOPE_LIST` ကို ထို catalog အဖြစ်
မယူဆပါနှင့်။ ၎င်းသည် မူလ typed subset ဖြစ်သည်။ နောက်ပိုင်း tool များသည် ၎င်း၏ဘေးတွင်
နောက်ထပ် scope များ (`read:notion`၊ `read:skills`၊ `read:local-corpus` နှင့်
table ၏ ကျန်အရာများ) ကို ကြေညာထားသည်။

`open-sse/mcp-server/scopeEnforcement.ts` ထဲရှိ `evaluateToolScopes` သည်
လိုအပ်သော scope တစ်ခုချင်းစီတိုင်းက ပေးအပ်ထားသော scope တစ်ခုခုနှင့် ကိုက်ညီသောအခါ
ခေါ်ဆိုမှုကို ခွင့်ပြုသည်-

- `*` သည် လိုအပ်သော scope အားလုံးနှင့် ကိုက်ညီသည်။
- `*` ဖြင့် အဆုံးသတ်သော ပေးအပ်ထားသည့် scope သည် ကြယ်ပွင့်မတိုင်မီ prefix ဖြင့်
  စတင်သော လိုအပ်သော scope နှင့် ကိုက်ညီသည်။ `read:*` သည် `read:compression` နှင့် ကိုက်ညီသည်။
- အခြားပေးအပ်ထားသည့် scope တိုင်းသည် တူညီသော required string နှင့်သာ ကိုက်ညီသည်။

Scopes များကို `["manage"]` အဖြစ်ထားရှိသော key သည် `read:compression` အတွက်
`scopeMatches` ကို မအောင်မြင်ပါ။ ပေးအပ်ထားသည့် string များမှာ `admin`၊
`mcp:connect`၊ `read` နှင့် `write` တို့သာဖြစ်လျှင် ထိုခေါ်ဆိုမှုသည်လည်း
မအောင်မြင်ပါ။ နောက်ဆုံးတွင်ရှိသော `*` မှလွဲ၍ MCP tool scopes များအကြား
hierarchy မရှိပါ။

`OMNIROUTE_MCP_ENFORCE_SCOPES=true` သည် enforcement ကို တစ်ကမ္ဘာလုံးအတိုင်းအတာဖြင့်
ဖွင့်ပေးသည် (မူလတန်ဖိုးမှာ `false`)။ HTTP/SSE က `authInfo` မှ key ၏ scopes များကို
ဖြေရှင်းပြီး key တွင် `manage` သို့မဟုတ် `admin` မရှိသည့်အခါ၊ loopback မှ ပြုလုပ်သော
request များအပါအဝင် enforcement သည် မဖြစ်မနေ လိုအပ်သည်။ ကျန် flow များတွင်
`evaluateToolScopes` က catalog ကို စစ်ဆေးမစစ်ဆေးကို global flag က ထိန်းချုပ်သည်။
ထို flag နှင့် သီးခြားစီ HTTP/SSE သည် Bearer key ၏ `api_keys.scopes` ကို `authInfo`
နှင့် ချိတ်ဆက်ပေးသည် ( [Per-key HTTP scope binding](#per-key-http-scope-binding-7895)
တွင် ကြည့်ပါ)။
Key scopes များကို မဖြေရှင်းနိုင်သောအခါ ပေးအပ်ထားသည့် set သည် MCP `_meta` သို့
ဆက်လက်ကျဆင်းသွားသည် (HTTP auth context အတွင်းရှိ HTTP/SSE ခေါ်ဆိုသူများအတွက်သာ
လက်ခံသည်။ stdio ခေါ်ဆိုသူ၏ `_meta` ကိုမူ client က ထိန်းချုပ်ထားပြီး ခေါ်ဆိုသူတစ်ဦးချင်း၏
identity မပါဝင်သောကြောင့် လျစ်လျူရှုသည်)၊ ထို့နောက် `OMNIROUTE_MCP_SCOPES` သို့
ဆက်လက်ကျဆင်းသွားသည်။

#### Access-token scopes

`oma_live_…` token များ (`src/lib/accessTokens/scopes.ts`) တွင် `read`၊ `write`
သို့မဟုတ် `admin` ပါဝင်သည်။ `scopeSatisfies` သည် rank တစ်ခုဖြစ်သည်- `admin` သည်
`write` နှင့် `read` ကို လွှမ်းခြုံပြီး `write` သည် `read` ကို လွှမ်းခြုံသည်။
မသိရှိသော scope များသည် မည်သည့်အရာကိုမျှ လွှမ်းခြုံခြင်းမရှိပါ။

`evaluateAccessTokenAuth` (`src/server/authz/accessTokenAuth.ts`) သည် ထို rank ကို
`inferRequiredScope` (`src/server/authz/accessScopes.ts`) နှင့် နှိုင်းယှဉ်သည်-

- `GET`, `HEAD` နှင့် `OPTIONS` တို့သည် `read` လိုအပ်သည်။
- အခြား method အားလုံးသည် `write` လိုအပ်သည်။
- `ADMIN_SCOPE_PREFIXES` ထဲရှိ path များသည် method အားလုံးအတွက် `admin` လိုအပ်သည်။ `/api/mcp`
  သည် ထိုစာရင်းတွင် ပါဝင်သောကြောင့် `write` access token ဖြင့် MCP HTTP
  မျက်နှာပြင်ကို ခေါ်ဆို၍ မရသေးပါ။
- `ADMIN_MUTATION_PREFIXES` ထဲရှိ path များသည် mutation များအတွက်သာ `admin` လိုအပ်သည်။
- `ADMIN_MUTATION_EXACT_PATHS` (`/api/settings`,
  `/api/settings/require-login`) ထဲရှိ path များသည် mutation များအတွက်သာ `admin` လိုအပ်ပြီး ထိုတိကျသော path တွင်သာ အကျုံးဝင်သည် — အခြား `/api/settings/*` sub-route များသည် `write` ကို ဆက်လက်ထားရှိသည်။

`PATCH /api/keys/{id}` သည် mutation ဖြစ်သော်လည်း ထို admin စာရင်းများတွင် မပါဝင်သောကြောင့်
`read` token သည် 403 ရရှိသည် —
`Access token scope 'read' is insufficient; 'write' required.`
`write` သို့မဟုတ် `admin` access token သည် ထို route ကို ဖြည့်ဆည်းနိုင်သည်။ Dashboard JWT၊
loopback CLI machine-id token နှင့် `manage` သို့မဟုတ် `admin` ပါရှိသော API key တို့သည်
အခြား branch များသို့ ဝင်ရောက်သွားပြီး ဤ rank ကြောင့် ကန့်သတ်ခြင်းမခံရပါ။

`/api/mcp` အတွက် `scopeSatisfies` ကို ဖြတ်ကျော်နိုင်သော access token သည် management gate ကိုသာ ကျော်လွန်ထားခြင်းဖြစ်သည်။ Tool call များသည် API-key scope များနှင့် `scopeMatches` ကို ဆက်လက်အသုံးပြုစစ်ဆေးသည်။ Access-token rank သည် `scopeMatches` ၏ input မဟုတ်ပါ။

### MCP tool scopes

Scope enforcement ကို `open-sse/mcp-server/scopeEnforcement.ts` တွင် ဗဟိုပြုထားသည်။
Tool တစ်ခုစီသည် သတ်မှတ်ထားသော scope များကို လိုအပ်သည်။

| နယ်ပယ်                | ကိရိယာများ                                                                                                                                                                          |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `read:health`         | `get_health`, `get_provider_metrics`, `simulate_route`, `explain_route`, `best_combo_for_task`, `db_health_check`                                                                   |
| `read:combos`         | `list_combos`, `get_combo_metrics`, `simulate_route`, `best_combo_for_task`, `test_combo`                                                                                           |
| `write:combos`        | `switch_combo`, `set_routing_strategy`                                                                                                                                              |
| `read:quota`          | `check_quota`                                                                                                                                                                       |
| `read:usage`          | `cost_report`, `get_session_snapshot`, `explain_route`                                                                                                                              |
| `read:models`         | `list_models_catalog`                                                                                                                                                               |
| `execute:completions` | `route_request`, `test_combo`                                                                                                                                                       |
| `execute:search`      | `web_search`, `x_search`, `web_fetch`                                                                                                                                               |
| `write:budget`        | `set_budget_guard`                                                                                                                                                                  |
| `write:resilience`    | `set_resilience_profile`, `db_health_check`                                                                                                                                         |
| `pricing:write`       | `sync_pricing`                                                                                                                                                                      |
| `read:cache`          | `cache_stats`                                                                                                                                                                       |
| `write:cache`         | `cache_flush`                                                                                                                                                                       |
| `read:compression`    | `compression_status`, `list_compression_combos`, `compression_combo_stats`                                                                                                          |
| `write:compression`   | `compression_configure`, `set_compression_engine`                                                                                                                                   |
| `read:proxies`        | `oneproxy_fetch`, `oneproxy_rotate`, `oneproxy_stats`                                                                                                                               |
| `read:notion`         | `notion_search`, `notion_get_page`, `notion_list_block_children`, `notion_query_database`, `notion_get_database`                                                                    |
| `write:notion`        | `notion_append_blocks`                                                                                                                                                              |
| `read:memory`         | `memory_search`                                                                                                                                                                     |
| `write:memory`        | `memory_add`, `memory_clear`                                                                                                                                                        |
| `read:skills`         | `skills_list`, `skills_executions`                                                                                                                                                  |
| `write:skills`        | `skills_enable`                                                                                                                                                                     |
| `execute:skills`      | `skills_execute`                                                                                                                                                                    |
| `read:catalog`        | `agent_skills_list`, `agent_skills_get`, `agent_skills_coverage`                                                                                                                    |
| `read:tools`          | `omniroute_tool_search`                                                                                                                                                             |
| `read:radar`          | `omniroute_radar_catalog`                                                                                                                                                           |
| `read:gamification`   | `gamification_profile`, `gamification_rank`, `gamification_leaderboard`, `gamification_badges`, `gamification_servers`, `gamification_anomalies`                                    |
| `write:gamification`  | `gamification_invite`, `gamification_transfer`                                                                                                                                      |
| `read:plugins`        | `plugin_list`, `plugin_executions`                                                                                                                                                  |
| `write:plugins`       | `plugin_scan`, `plugin_install`, `plugin_uninstall`, `plugin_activate`, `plugin_deactivate`, `plugin_configure`                                                                     |
| `read:obsidian`       | ဖတ်ရှုရန် tool ၁၃ ခု — `obsidian_list_vault`, `obsidian_read_note`, `obsidian_search_simple`, `obsidian_search_structured`, `obsidian_get_periodic_note`, `obsidian_sync_status`, … |
| `write:obsidian`      | ရေးသားရန် tool ၉ ခု — `obsidian_write_note`, `obsidian_append_note`, `obsidian_patch_note`, `obsidian_move_note`, `obsidian_delete_note`, `obsidian_sync_trigger`, …                |
| `read:local-corpus`   | `local_corpus_search`, `local_corpus_read`, `local_corpus_status`                                                                                                                   |

Wildcard scope များကို ပံ့ပိုးထားသည်: `read:*` သည် read-scope အားလုံးကို ခွင့်ပြုပြီး၊ `*` သည် အပြည့်အဝ ဝင်ရောက်ခွင့်ကို ခွင့်ပြုသည်။

### `mcp:connect` — ကန့်သတ်ထားသော route စွမ်းရည် (#7895)

Loopback သို့မဟုတ် ယုံကြည်စိတ်ချရသော LAN ပြင်ပမှ HTTP/SSE MCP transport (`/api/mcp/*`) သို့ ရောက်ရှိရန်
`/api/mcp/` LOCAL_ONLY carve-out လိုအပ်သည် (`docs/security/ROUTE_GUARD_TIERS.md` ကို ကြည့်ပါ)။ ယခင်က
ထို carve-out သည် `manage`/`admin`-scope API key အပြည့်အစုံကိုသာ လက်ခံခဲ့သဖြင့် MCP နှင့်သာ ဆက်သွယ်ရန်
လိုအပ်သော caller အတွက် အလွန်ကျယ်ပြန့်ခဲ့သည်။ `src/shared/constants/managementScopes.ts` သည် ယခု
`MCP_CONNECT_SCOPE = "mcp:connect"` ကို export လုပ်ထားသည်: `SELF_USAGE_SCOPE` နှင့် တူညီသော
ယခင်သတ်မှတ်ချက်ကို လိုက်နာသည့်၊ ကန့်သတ်ထားသော additive scope တစ်ခုဖြစ်ပြီး
`src/server/authz/policies/management.ts` ရှိ `/api/mcp/` bypass ကိုသာ ခွင့်ပြုသည် — ၎င်းသည်
အခြား management-route ဝင်ရောက်ခွင့် မည်သည့်အရာကိုမျှ မပေးဘဲ `MANAGEMENT_API_KEY_SCOPES` ထဲမှလည်း
ရည်ရွယ်ချက်ရှိရှိ ဖယ်ထားသည်။ `manage`/`admin` ကို ကိုင်ဆောင်ထားသော key သည် carve-out ကို
မူလအတိုင်း ဖြတ်သန်းနိုင်သေးသည်; `mcp:connect` သည် remote MCP-only caller များအတွက်
အခွင့်အရေးနိမ့်သော အခြားရွေးချယ်စရာဖြစ်ပြီး `hasMcpConnectOrManageScope()` မှတစ်ဆင့် စစ်ဆေးသည်။

### Per-key HTTP scope ချိတ်ဆက်သတ်မှတ်ခြင်း (#7895)

HTTP/SSE မှတစ်ဆင့် `open-sse/mcp-server/httpTransport.ts` သည် ယခု caller ၏ အမှန်တကယ်
`api_keys.scopes` ကို `resolveMcpCallerAuthInfo()` (`open-sse/mcp-server/httpAuthContext.ts`) မှ
ဖြေရှင်းပြီး MCP SDK ၏ `transport.handleRequest(req, { authInfo })` သို့ ပေးပို့သည်။ ထို့ကြောင့်
tool call တစ်ခုချင်းစီသို့ ရောက်ရှိသော `extra.authInfo.scopes` သည် Bearer key ၏ ကိုယ်ပိုင် scope များကို
ထင်ဟပ်စေသည်။ `scopeEnforcement.ts` ၏ `resolveCallerScopeContext()` သည် `authInfo` ကို
`_meta` နှင့် `OMNIROUTE_MCP_SCOPES` env fallback တို့ထက် ဦးစားပေးပြီးသားဖြစ်သည် — ယခင်က
HTTP မှတစ်ဆင့် မဖြည့်ဆည်းနိုင်ခဲ့သော ပထမဆုံးနှင့် ဦးစားပေးအမြင့်ဆုံး source ကိုသာ ယခု ဖြည့်ဆည်းပေးခြင်းဖြစ်သည်။
API key မည်သည့်ခုမျှ မဖြေရှင်းနိုင်ပါက (header မရှိခြင်း၊ key မမှန်ခြင်း) `authInfo` သည်
`undefined` အဖြစ် ဆက်လက်ရှိနေပြီး resolution သည် ရှိပြီးသား `meta`/env chain သို့ မပြောင်းလဲဘဲ
ဆက်လက်ကျဆင်းသွားသည်။ stdio တွင် caller တစ်ဦးချင်းစီ၏ identity မရှိပါ (`mcpCallerIdentity.ts` ကို ကြည့်ပါ)
ထို့ကြောင့် per-key binding ကြောင့် သက်ရောက်မှုမရှိပါ — ၎င်းသည် `_meta` အဆင့်ကို ကျော်သွားပြီး
(`_meta` ကို HTTP auth context အတွင်းတွင်သာ လက်ခံသည်၊ #15159) `OMNIROUTE_MCP_SCOPES` env key
တစ်ခုတည်းမှသာ ဖြေရှင်းသည်။

**ကန့်သတ်ထားသော scope ရှိသည့် HTTP/SSE caller များအတွက် enforcement ကို
`OMNIROUTE_MCP_ENFORCE_SCOPES` မည်သို့ပင်ဖြစ်စေ မဖြစ်မနေ ဖွင့်ထားသည်။**
`open-sse/mcp-server/server.ts::withScopeEnforcement()` သည် per-tool scope
enforcement ကို အမြဲတမ်း ဖွင့်ပေးသည် (`scopeEnforcement.ts` ရှိ
`shouldForceScopeEnforcement()` မှတစ်ဆင့်)။ ၎င်းသည် `resolveCallerScopeContext()` က
`source === "authInfo"` (အစစ်အမှန် per-key HTTP Authorization header ဖြစ်ပြီး HTTP/SSE အတွက်သာ)
ဟု ဖြေရှင်းသည့်အခါနှင့် ထို key တွင် `manage`/`admin` scope အပြည့်အစုံ မရှိသည့်အခါတိုင်း
ဖြစ်သည်။ ဤသို့ဖြင့် အထက်တွင် ဖော်ပြထားသော `/api/mcp/` LOCAL_ONLY carve-out မှလွဲ၍
မည်သည့်အရာကိုမျှ ခွင့်မပြုသည့် ကန့်သတ်ထားသော `mcp:connect` bypass scope တစ်ခုတည်းကိုသာ
ကိုင်ဆောင်ထားသော key သည် operator က remote/non-loopback MCP ဝင်ရောက်ခွင့်ကို ဖွင့်လိုက်သည်နှင့်
MCP tool အားလုံးကို ခေါ်ဆိုနိုင်သည့် ကွက်လပ်ကို ပိတ်ပေးသည်။ ထိုသို့ဖြစ်ရခြင်းမှာ
`OMNIROUTE_MCP_ENFORCE_SCOPES` သည် ပုံမှန်အားဖြင့် `false` ဖြင့် ပါလာသောကြောင့် ဖြစ်သည်။
HTTP မှတစ်ဆင့် အသုံးပြုသော `manage`/`admin` key၊ stdio caller များနှင့် per-key `authInfo`
မရှိသော HTTP flow များသည် global flag ၏ အပြုအမူကို ဆက်လက်အသုံးပြုသည်။ ကန့်သတ်ထားသော key scope
ရှိသည့် HTTP caller အတွက် localhost ဖြစ်နေခြင်းက မဖြစ်မနေစစ်ဆေးမှုမှ ကင်းလွတ်ခွင့် မပေးပါ။

## ပတ်ဝန်းကျင် ကိန်းရှင်များ

| Variable                                | Default                            | ရည်ရွယ်ချက်                                                                                                                                                                                                                                                                                                                                        |
| :-------------------------------------- | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BASE_URL`                    | `http://localhost:20128`           | MCP server က OmniRoute အတွင်းပိုင်း API များကို ခေါ်ဆိုရာတွင် အသုံးပြုသည့် အခြေခံ URL                                                                                                                                                                                                                                                              |
| `OMNIROUTE_API_KEY`                     | (empty)                            | အတွင်းပိုင်း API ခေါ်ဆိုမှုများသို့ `Authorization: Bearer` အဖြစ် ပေးပို့သည့် API key                                                                                                                                                                                                                                                              |
| `OMNIROUTE_MCP_ENFORCE_SCOPES`          | `false` (only `"true"` enables it) | ကိရိယာ scope စစ်ဆေးမှုများကို ကမ္ဘာလုံးဆိုင်ရာ ဖွင့်ပေးသည်။ ခွင့်ပြုချက်ငြင်းပယ်မှုများကို `scope_denied:<reason>` အဖြစ် မှတ်တမ်းတင်သည်။ loopback မှတစ်ဆင့်ဖြစ်စေ HTTP/SSE ခေါ်ဆိုသူများအတွက် `manage`/`admin` မပါရှိသည့် per-key `authInfo` ရှိပါက စစ်ဆေးမှုများကို အမြဲတမ်း ပြုလုပ်သည်။ အခြားလုပ်ဆောင်စီးဆင်းမှုများတွင် ဤ flag ကို အသုံးပြုသည်။ |
| `OMNIROUTE_MCP_SCOPES`                  | (empty)                            | ပုံမှန်အားဖြင့် "ရရှိနိုင်သည်" ဟု သတ်မှတ်မည့် scope များ၏ ကော်မာဖြင့် ခွဲထားသော ခွင့်ပြုစာရင်း (ခေါ်ဆိုသူက ၎င်း၏ကိုယ်ပိုင် scope များကို မပေးသည့်အခါ အသုံးပြုသည်)                                                                                                                                                                                  |
| `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS`   | (unset = on)                       | `0/false/off/no` သို့ သတ်မှတ်ထားပါက မှတ်ပုံတင်ချိန်တွင် MCP ဖော်ပြချက်ချုံ့ခြင်းကို ပိတ်သည်                                                                                                                                                                                                                                                        |
| `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION` | (unset = on)                       | အထက်ပါ toggle နှင့် တူညီသည့် အခြားအမည်                                                                                                                                                                                                                                                                                                             |
| `OMNIROUTE_MCP_FETCH_TIMEOUT_MS`        | `10000`                            | အတွင်းပိုင်း စီမံခန့်ခွဲမှု ဖတ်ရှုမှုများ (health, resilience, combos, quota, usage) အတွက် ပယ်ဖျက်ရန် သတ်မှတ်ချိန်                                                                                                                                                                                                                                 |
| `OMNIROUTE_MCP_UPSTREAM_TIMEOUT_MS`     | `60000`                            | provider ထံ စောင့်ဆိုင်းရသည့် hop များ (`route_request`, `web_search`, `web_fetch`) အတွက် ပယ်ဖျက်ရန် သတ်မှတ်ချိန်                                                                                                                                                                                                                                  |
| `MCP_TOOL_DENY`                         | (unset = no filter)                | `tools/list` မှ ဖယ်ရှားမည့် ကိရိယာအမည်များကို ကော်မာဖြင့် ခွဲထားခြင်း (ကိရိယာအရေအတွက် လျှော့ချခြင်း — အောက်တွင် ကြည့်ပါ)                                                                                                                                                                                                                           |
| `MCP_TOOL_ALLOW`                        | (unset = no filter)                | သီးသန့်ထားရှိမည့် ကိရိယာအမည်များကို ကော်မာဖြင့် ခွဲထားခြင်း (ခွင့်ပြုစာရင်းမုဒ် — အောက်တွင် ကြည့်ပါ)                                                                                                                                                                                                                                               |
| `DATA_DIR`                              | `~/.omniroute`                     | Heartbeat ဖိုင်ကို `${DATA_DIR}/runtime/mcp-heartbeat.json` တွင် ရေးသားသည်                                                                                                                                                                                                                                                                         |

---

## ဖော်ပြချက် ချုံ့ခြင်း

MCP ကိရိယာ၊ prompt နှင့် resource registry များသည် client များထံ ဖော်ပြထားသော metadata ပမာဏ (ထို့ကြောင့် prompt context ကုန်ကျစရိတ်) ကို လျှော့ချရန် မှတ်ပုံတင်ချိန်/စာရင်းပြုစုချိန်တွင် ဖော်ပြချက်များကို ချုံ့နိုင်သည်။ အကောင်အထည်ဖော်မှုသည် `open-sse/mcp-server/descriptionCompressor.ts` တွင်ရှိပြီး `createMcpServer()` အတွင်းရှိ `compressMcpRegistryMetadata` မှတစ်ဆင့် MCP ဆာဗာနှင့် ချိတ်ဆက်ထားသည်။

- ဖွဲ့စည်းပုံဆိုင်ရာ အကြောင်းအရာ မပြောင်းလဲစေရန် ထိန်းသိမ်းထားသော block ထုတ်ယူမှု (code span များ၊ fenced block များ စသည်) ဖြင့် Caveman စည်းမျဉ်းအစု (`getRulesForContext("all", "full")`) ကို အသုံးပြုပြီး ဖော်ပြချက်စာသားပေါ်တွင် ချုံ့ခြင်း လုပ်ဆောင်သည်။
- `key_value` ဆက်တင်ဇယားရှိ `compression.mcpDescriptionCompressionEnabled` တန်ဖိုးမှတစ်ဆင့် deployment တစ်ခုချင်းစီအလိုက် အဖွင့်/အပိတ် ပြုလုပ်နိုင်သည် (မူလသတ်မှတ်ချက်- ဖွင့်ထားသည်) — UI တွင် **Analytics → MCP ဖော်ပြချက် ချုံ့ခြင်း** အဖြစ် ဖော်ပြထားသည်။
- `OMNIROUTE_MCP_COMPRESS_DESCRIPTIONS=false` သို့မဟုတ် `OMNIROUTE_MCP_DESCRIPTION_COMPRESSION=false` တစ်ခုခုမှတစ်ဆင့် process တစ်ခုလုံးအတွက် အဖွင့်/အပိတ် ပြုလုပ်နိုင်သည်။
- အချိန်နှင့်တစ်ပြေးညီ ကိန်းဂဏန်းများကို `analytics.mcpDescriptionCompression` အောက်ရှိ `omniroute_compression_status` မှတစ်ဆင့် ဖော်ပြပြီး အမှန်တကယ် ပံ့ပိုးသူအသုံးပြုမှု လက်ခံဖြတ်ပိုင်းများနှင့် ခွဲခြားနိုင်ရန် `source: "mcp_metadata_estimate"` ဟု tag တပ်ထားသည်။

---

## Tool အရေအတွက် လျှော့ချခြင်း (F4.3)

ဖော်ပြချက် ချုံ့ခြင်းသည် tool တစ်ခုစီ၏ metadata ကို လျှော့ချပေးသည်။ **tool အရေအတွက် လျှော့ချခြင်း** သည် ကြေညာသည့် tool _အရေအတွက်_ ကိုပါ လျှော့ချခြင်းဖြင့် နောက်တစ်ဆင့်တက်သည်။ `tools/list` manifest တွင် tool များကို လျှော့၍ ဖော်ပြခြင်းသည် tool catalog အတွက် client ၏ model က request တစ်ခုစီတိုင်း ပေးဆောင်ရသည့် token ကုန်ကျစရိတ်ကို လျှော့ချပေးသည် ("layer 5" compression)။ အကောင်အထည်ဖော်ထားမှုသည် `open-sse/mcp-server/toolCardinality.ts` (`reduceToolManifest`) ရှိ အခြေအနေမသိမ်းဆည်းသော filter သီးသန့်ဖြစ်ပြီး `createMcpServer()` (`open-sse/mcp-server/server.ts`) ရှိ registration loop နှင့် ချိတ်ဆက်ထားသည်။

**ရွေးချယ်ဖွင့်ရပြီး ပုံသေအားဖြင့် ပိတ်ထားသည်။** Environment variable နှစ်ခုအနက် အနည်းဆုံးတစ်ခု သတ်မှတ်ထားမှသာ filter အလုပ်လုပ်သည်။ နှစ်ခုလုံး မသတ်မှတ်ထားပါက tool 110 ခုလုံးကို မပြောင်းလဲဘဲ ကြေညာသည်။

| Variable         | မုဒ်                                                                                      |
| :--------------- | :---------------------------------------------------------------------------------------- |
| `MCP_TOOL_DENY`  | Blacklist — `tools/list` မှ အမြဲဖယ်ရှားမည့် ကော်မာခြား tool အမည်များ                      |
| `MCP_TOOL_ALLOW` | Allow-list — ကော်မာခြား tool အမည်များ၊ ဤအမည်များသာ ကျန်ရှိပြီး အခြားအားလုံးကို ဖယ်ရှားသည် |

`deny` သည် `allow` ထက် ဦးစားပေးသည်။ အမည်များကို ကော်မာဖြင့် ခြားထားပြီး ရှေ့နောက် whitespace များကို ဖယ်ရှားကာ အလွတ် entry များကို လျစ်လျူရှုသည်။ ဥပမာများ-

```bash
# Catalog မှ tool နှစ်ခုကို ဖယ်ရှားရန်
MCP_TOOL_DENY="omniroute_get_health,omniroute_list_combos" omniroute --mcp

# Routing နှင့် quota tool များကိုသာ ကြေညာရန် (allow-list မုဒ်)
MCP_TOOL_ALLOW="omniroute_route_request,omniroute_check_quota" omniroute --mcp
```

**Filter ဖြင့် ရွေးထုတ်ထားသော tool များကို ဖယ်ရှားပုံ-** registration သည် အမြဲအောင်မြင်သည်။ ထို့နောက် profile က ပယ်ချသည့် tool ကို MCP SDK handle ပေါ်တွင် `.disable()` လုပ်သဖြင့် ၎င်းသည် `tools/list` တွင် မည်သည့်အခါမျှ မပေါ်လာသော်လည်း ချိတ်ဆက်မှုမှာ မပျက်ဘဲ ဆက်ရှိနေသည် (သပ်ရပ်သော enable/disable ဖြစ်ပြီး re-registration မလိုပါ)။ Profile parser သည် `readMcpToolProfileFromEnv(process.env)` ဖြစ်ပြီး variable နှစ်ခုလုံး အလွတ်ဖြစ်နေပါက `null` (filter မလုပ်ခြင်း) ကို ပြန်ပေးသည်။

`reduceToolManifest` နောက်ကွယ်ရှိ ပိုမိုပြည့်စုံသော `ToolProfile` ဖွဲ့စည်းပုံသည် scope-intersection filtering (`allowScopes`၊ `read:*` ပုံစံ wildcard matching ဖြင့်) နှင့် တိကျစွာ ထပ်တူရနိုင်သော `maxTools` အများဆုံးကန့်သတ်ချက်ကိုလည်း ပံ့ပိုးသည်။ သို့သော် ထို setting နှစ်ခုသည် registration လုပ်ချိန်တွင် manifest အပြည့်အစုံ လိုအပ်ပြီး ယနေ့တွင် environment variable များမှတစ်ဆင့် **မဖွင့်ပေးထားသေးပါ** (`tools/list` အဆင့် hook တစ်ခုကို နောက်ဆက်တွဲလုပ်ဆောင်ရန် မှတ်တမ်းတင်ထားသည်)။ လျှော့ချခြင်းမပြုမီနှင့် ပြုလုပ်ပြီးနောက် manifest token ကုန်ကျစရိတ်ကို နှိုင်းယှဉ်ရန် `estimateManifestTokens()` ကို အသုံးပြုနိုင်သည်။

---

## Runtime Heartbeat

stdio transport သည် အသက်ဝင်မှုအခြေအနေကို `${DATA_DIR}/runtime/mcp-heartbeat.json` တွင် 5 စက္ကန့်တိုင်း သိမ်းဆည်းသည်။ Dashboard (`/api/mcp/status`) သည် `online` အခြေအနေကို ဆုံးဖြတ်ရန် ဤဖိုင်နှင့် PID အသက်ဝင်မှုကို ဖတ်သည်။ HTTP transport များကမူ in-process `getMcpHttpStatus()` မှ အခြေအနေကို သတင်းပို့သည် (ဖိုင်ရေးသားမှု မရှိပါ)။

Heartbeat snapshot တွင် အောက်ပါတို့ ပါဝင်သည်-

```json
{
  "pid": 12345,
  "startedAt": "2026-05-13T12:34:56.000Z",
  "lastHeartbeatAt": "2026-05-13T12:35:01.000Z",
  "version": "1.8.1",
  "transport": "stdio",
  "scopesEnforced": false,
  "allowedScopes": [],
  "toolCount": 110
}
```

---

## Audit မှတ်တမ်းတင်ခြင်း

Tool ခေါ်ဆိုမှုတိုင်းကို `open-sse/mcp-server/audit.ts` က SQLite `mcp_tool_audit` table တွင် မှတ်တမ်းတင်သည်-

- Tool အမည်၊ argument များ (tool တစ်ခုချင်းစီ၏ `auditLevel` အတိုင်း hash ပြုလုပ်ခြင်း/အတိုချုံ့ခြင်း)၊ ရလဒ်
- ကြာချိန် ms၊ အောင်မြင်/မအောင်မြင် အမှတ်အသား၊ error message (သက်ဆိုင်သည့်အခါ)
- API key hash၊ timestamp
- Scope ပယ်ချမှုများကို လိုအပ်နေသည့် scope စာရင်းနှင့်အတူ `scope_denied:<reason>` အဖြစ် မှတ်တမ်းတင်သည်

မကြာသေးမီက ခေါ်ဆိုမှုများကို စစ်ဆေးရန် dashboard သို့မဟုတ် `/api/mcp/audit` နှင့် `/api/mcp/audit/stats` REST endpoint များကို အသုံးပြုပါ။

---

## ဖိုင်များ

| ဖိုင်                                                                    | ရည်ရွယ်ချက်                                                                                    |
| :----------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| `open-sse/mcp-server/server.ts`                                          | MCP ဆာဗာ factory၊ stdio entry point နှင့် scope သတ်မှတ်ထားသော tool မှတ်ပုံတင်ခြင်းများ         |
| `open-sse/mcp-server/httpTransport.ts`                                   | SSE + Streamable HTTP transport (session စီမံခန့်ခွဲမှု)                                       |
| `open-sse/mcp-server/scopeEnforcement.ts`                                | Tool scope အကဲဖြတ်ခြင်းနှင့် caller ခွဲခြားသတ်မှတ်ခြင်း                                        |
| `open-sse/mcp-server/audit.ts`                                           | Tool ခေါ်ဆိုမှု audit logging (`mcp_tool_audit`)                                               |
| `open-sse/mcp-server/runtimeHeartbeat.ts`                                | stdio heartbeat writer (`mcp-heartbeat.json`)                                                  |
| `open-sse/mcp-server/descriptionCompressor.ts`                           | Tool / prompt / resource registry များအတွက် ဖော်ပြချက် ချုံ့ခြင်း                              |
| `open-sse/mcp-server/schemas/tools.ts`                                   | Zod schema များ + tool registry (`MCP_TOOLS`၊ entry 45 ခု)                                     |
| `open-sse/mcp-server/tools/advancedTools.ts`                             | Phase 2 + cache + 1proxy tool handler များ                                                     |
| `open-sse/mcp-server/tools/compressionTools.ts`                          | ချုံ့ခြင်း tool handler များ                                                                   |
| `open-sse/mcp-server/tools/memoryTools.ts`                               | Memory tool သတ်မှတ်ချက်များ (tool 3 ခု)                                                        |
| `open-sse/mcp-server/tools/skillTools.ts`                                | Skill tool သတ်မှတ်ချက်များ (tool 4 ခု)                                                         |
| `open-sse/mcp-server/tools/notionTools.ts`                               | Notion context source tool သတ်မှတ်ချက်များ (tool 6 ခု)                                         |
| `open-sse/mcp-server/tools/gamificationTools.ts`                         | Gamification tool သတ်မှတ်ချက်များ (tool 8 ခု)                                                  |
| `open-sse/mcp-server/tools/pluginTools.ts`                               | Plugin မှတ်ပုံတင်ခြင်းနှင့် စီမံခန့်ခွဲမှု tool များ (tool 8 ခု)                               |
| `src/app/api/mcp/status/route.ts`                                        | `/api/mcp/status` endpoint                                                                     |
| `src/app/api/mcp/tools/route.ts`                                         | `/api/mcp/tools` endpoint                                                                      |
| `src/app/api/mcp/sse/route.ts`                                           | `/api/mcp/sse` SSE transport route                                                             |
| `src/app/api/mcp/stream/route.ts`                                        | `/api/mcp/stream` Streamable HTTP transport route                                              |
| `src/app/api/mcp/audit/route.ts`                                         | `/api/mcp/audit` audit log query                                                               |
| `src/app/api/mcp/audit/stats/route.ts`                                   | `/api/mcp/audit/stats` စုစည်းထားသော audit metric များ                                          |
| `src/lib/notion/api.ts`                                                  | Notion REST API client (ပြန်လည်ကြိုးစားခြင်း၊ အချိန်ကုန်ဆုံးမှု၊ error အမျိုးအစားခွဲခြားခြင်း) |
| `src/lib/db/notion.ts`                                                   | Notion token သိမ်းဆည်းထိန်းသိမ်းခြင်း (`key_value` table)                                      |
| `src/app/api/settings/notion/route.ts`                                   | Notion settings API (GET/POST/DELETE)                                                          |
| `src/app/(dashboard)/dashboard/endpoint/components/NotionSourceCard.tsx` | Notion token စီမံခန့်ခွဲမှု UI                                                                 |
| `tests/unit/notion-api.test.ts`                                          | Notion API client စမ်းသပ်မှုများ (7 ခု)                                                        |
| `tests/unit/notion-tools.test.ts`                                        | Notion tool scope ပြဋ္ဌာန်းမှု စမ်းသပ်ချက်များ (10 ခု)                                         |
| `tests/unit/db/notion.test.mjs`                                          | Notion DB module စမ်းသပ်မှုများ (3 ခု)                                                         |
