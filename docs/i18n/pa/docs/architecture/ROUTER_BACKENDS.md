# Router Backends & Embedded Services — architecture contract (ADR) (ਪੰਜਾਬੀ)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **ਸਥਿਤੀ:** ਸਵੀਕਾਰ ਕੀਤਾ ·** ਸੰਦਰਭ:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** ਇਕਰਾਰਨਾਮਾ:** `domain/routing/routerBackends.ts` (ਟਾਈਪ ਕੀਤੀ ਰਜਿਸਟਰੀ — ਕੋਡ [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ਨਾਲ ਲੈਂਡ ਕਰਦਾ ਹੈ)

ਇਹ ADR ਇਹ ਦਰਸਾਉਂਦਾ ਹੈ ਕਿ ਕਿਵੇਂ `ts` (ਮੂਲ), `bifrost`, `cliproxy`, `9router`, ਅਤੇ VibeProxy-ਅਨੁਕੂਲ ਇੰਜਣ ਇੱਕ ਦੂਜੇ ਨਾਲ ਸੰਬੰਧਿਤ ਹਨ, ਇਸਲਈ ਯੋਗਦਾਨਕਰਤਾ ਦੋ ਚੀਜ਼ਾਂ ਨੂੰ ਜੋੜਨਾ ਬੰਦ ਕਰ ਦਿੰਦੇ ਹਨ ਜੋ ਆਰਕੀਟੈਕਚਰਲ ਤੌਰ 'ਤੇ ਵੱਖਰੀਆਂ ਹਨ। ਇਹ ਰਾਊਟਰ-ਬੈਕਐਂਡ-ਰਜਿਸਟ੍ਰੀ ਦੇ ਕੰਮ ਦੁਆਰਾ ਪੇਸ਼ ਕੀਤੀ ਗਈ ਟਾਈਪ ਰਜਿਸਟਰੀ ਨੂੰ ਉਸ ਮਾਡਲ ਲਈ ਸੱਚਾਈ ਦੇ ਇੱਕਲੇ ਸਰੋਤ ਵਜੋਂ ਦਸਤਾਵੇਜ਼ ਦਿੰਦਾ ਹੈ।

## ਮੁੱਖ ਅੰਤਰ — ਦੋ ਸੁਤੰਤਰ ਧੁਰੇ

ਕਿਸੇ ਇੰਜਣ ਦੀ ਭੂਮਿਕਾ ਨੂੰ **ਦੋ ਸੁਤੰਤਰ ਧੁਰਿਆਂ** ਰਾਹੀਂ ਦਰਸਾਇਆ ਜਾਂਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਨੂੰ
ਰਜਿਸਟਰੀ ਦੇ `RouterBackendDefinition` ਵਿੱਚ ਇਕੱਠੇ ਐਨਕੋਡ ਕੀਤਾ ਗਿਆ ਹੈ:

1. **ਜੀਵਨ-ਚੱਕਰ** (`RouterBackendLifecycle`) — _ਇੰਜਣ ਕਿਵੇਂ ਚੱਲਦਾ ਹੈ_:
   - `in-process` — OmniRoute Node ਪ੍ਰੋਸੈਸ ਦੇ ਅੰਦਰ ਚੱਲਦਾ ਹੈ (ਨੇਟਿਵ TS ਪਾਈਪਲਾਈਨ)।
   - `supervised` — ਇੱਕ ਲੋਕਲ ਚਾਈਲਡ ਪ੍ਰੋਸੈਸ, ਜਿਸਨੂੰ OmniRoute
     `ServiceSupervisor` ਰਾਹੀਂ ਇੰਸਟਾਲ/ਸ਼ੁਰੂ/ਬੰਦ/ਸਿਹਤ-ਜਾਂਚਦਾ ਹੈ, ਅਤੇ ਫਿਰ ਇੱਕ ਪ੍ਰਦਾਤਾ
     ਕਨੈਕਸ਼ਨ ਵਜੋਂ ਵਰਤਦਾ ਹੈ।
   - `external` — ਇੱਕ HTTP ਐਂਡਪੌਇੰਟ, ਜਿਸ ਵੱਲ OmniRoute ਡਿਸਪੈਚ ਕਰਦਾ ਹੈ ਪਰ ਜਿਸਦਾ
     ਪ੍ਰਬੰਧਨ **ਨਹੀਂ** ਕਰਦਾ (ਇੱਕ env ਬੇਸ URL ਰਾਹੀਂ ਕਨਫਿਗਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ)।
   - `disabled` — ਰਜਿਸਟਰਡ ਹੈ ਪਰ ਚੁਣਨਯੋਗ ਨਹੀਂ।
2. **ਚੋਣ ਧੁਰਾ** (ਰੀਲੇ ਰੂਟਿੰਗ ਬੈਕਐਂਡ) — _ਕੀ ਰੀਲੇ ਇਸ ਵੱਲ ਡਿਸਪੈਚ ਕਰਦਾ ਹੈ_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"`
   `src/app/api/v1/relay/chat/completions/routingBackend.ts` ਵਿੱਚ।

ਬਚਣ ਵਾਲੀ ਗਲਤੀ: "ਐਂਬੈਡਿਡ ਸਰਵਿਸ" ਅਤੇ "ਰੂਟਿੰਗ ਬੈਕਐਂਡ" ਨੂੰ ਇੱਕੋ ਸੂਚੀ ਮੰਨਣਾ।
ਇਹ ਇੱਕੋ ਨਹੀਂ ਹਨ। ਇੱਕ `supervised` ਇੰਜਣ (9router/cliproxy) **ਨੇਟਿਵ ਪਾਈਪਲਾਈਨ ਦੁਆਰਾ
ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਪ੍ਰਦਾਤਾ ਕਨੈਕਸ਼ਨ** ਹੈ, ਕੋਈ ਵਿਕਲਪਿਕ ਰੀਲੇ ਡਿਸਪੈਚ ਬੈਕਐਂਡ ਨਹੀਂ।
`bifrost` ਇਸਦਾ ਉਲਟ ਹੈ — ਇੱਕ ਰੀਲੇ ਡਿਸਪੈਚ ਬੈਕਐਂਡ, ਜੋ (ਇਤਿਹਾਸਕ ਤੌਰ 'ਤੇ)
ਸਿਰਫ਼ `external` ਸੀ।

## ਰਜਿਸਟਰੀ — ਸੱਚ ਦਾ ਸਿੰਗਲ ਸਰੋਤ

`domain/routing/routerBackends.ts` ਇਕਰਾਰਨਾਮਾ ( [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ਦੇ ਨਾਲ ਕੋਡ ਲੈਂਡਜ਼) ਹਰ ਇੰਜਣ ਨੂੰ ਇੱਕ ਵਾਰ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਇਸਦੇ ਜੀਵਨ ਚੱਕਰ, ਸਮਰੱਥਾਵਾਂ, ਸੇਵਾ ਪਛਾਣ, ਡਿਫਾਲਟ ਪੋਰਟ, ਸਿਹਤ ਸੰਰਚਨਾ, ਅਤੇ ਟੈਲੀਮੈਟਰੀ ਸਹਾਇਤਾ ਦੇ ਨਾਲ। ਖਪਤਕਾਰ ਹਰੇਕ ਸਾਈਡਕਾਰ ਨੂੰ ਵਿਸ਼ੇਸ਼-ਕੇਸ ਕਰਨ ਦੀ ਬਜਾਏ `getRouterBackend(id)`, `listRouterBackends()`, ਅਤੇ `listRouterBackendsByCapability(cap)` ਦੁਆਰਾ ਇੰਜਣਾਂ ਨੂੰ ਦੇਖਦੇ ਹਨ।

| ਬੈਕਐਂਡ        | ਜੀਵਨ ਚੱਕਰ     | ਸੇਵਾ (ਧੁਰਾ A) | ਰੀਲੇਅ ਬੈਕਐਂਡ (ਧੁਰਾ B)  | ਸਿਹਤ          | ਪੂਰਵ-ਨਿਰਧਾਰਤ ਪੋਰਟ |
| ----------- | ------------ | ----------- | ------------------ | ------------- | --------------- |
| `ts`        | `in-process` | —           | `ts` (ਮੂਲ)          | —             | —               |
| `bifrost`   | `external`¹  | —¹          | `bifrost` / `auto` | `/health`     | —               |
| `cliproxy`  | `supervised` | `cliproxy`  | — (ਪ੍ਰਦਾਤਾ)         | `/v1/models`  | 8317            |
| `9router`   | `supervised` | `9router`   | — (ਪ੍ਰਦਾਤਾ)         | `/api/health` | 20130           |
| `vibeproxy` | `external`   | —           | — (ਪ੍ਰਦਾਤਾ ਅਡਾਪਟਰ)  | `/v1/models`  | —               |

¹ ਇੱਕ `supervised` ਏਮਬੈਡਡ ਸੇਵਾ ( `/api/services/bifrost/` ਤੋਂinstallable/startable ) ਲਈ Bifrost ਦਾ ਪ੍ਰਚਾਰ [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ਵਿੱਚ ਟਰੈਕ ਕੀਤਾ ਗਿਆ ਹੈ; ਜਦੋਂ ਤੱਕ ਇਹ ਅਭੇਦ ਨਹੀਂ ਹੋ ਜਾਂਦਾ, Bifrost `external` -only ਹੈ (ਕੇਵਲ `BIFROST_BASE_URL` ਦੁਆਰਾ ਪਹੁੰਚਯੋਗ)।

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) ਕਾਲਰਾਂ ਨੂੰ ਇਸ ਦੁਆਰਾ ਫਿਲਟਰ ਕਰਨ ਦਿਓ ਕਿ ਇੱਕ ਇੰਜਣ ਅਸਲ ਵਿੱਚ ਕੀ ਕਰ ਸਕਦਾ ਹੈ ਨਾ ਕਿ ਹਾਰਡ-ਕੋਡਿੰਗ ਪ੍ਰਤੀ-ਆਈਡੀ ਸ਼ਾਖਾਵਾਂ ਦੀ ਬਜਾਏ।

## ਧੁਰਾ A — ਐਂਬੈੱਡ ਕੀਤੀਆਂ ਸੇਵਾਵਾਂ (ਨਿਗਰਾਨੀ ਅਧੀਨ ਪ੍ਰਕਿਰਿਆ ਵਾਲਾ ਪਾਸਾ)

- **ਨਿਗਰਾਨੀ ਅਧੀਨ ਪ੍ਰਕਿਰਿਆਵਾਂ ਦੀ ਰਜਿਸਟਰੀ:** `src/lib/services/bootstrap.ts` `SERVICES[]`
  (ਮੌਜੂਦਾ ਸਮੇਂ: `9router`, `cliproxy`)।
- **ਲਾਈਫਸਾਈਕਲ ਮਾਲਕ:** `src/lib/services/ServiceSupervisor.ts` — `start()` ਚਾਈਲਡ
  ਪ੍ਰਕਿਰਿਆ ਨੂੰ ਸਪੌਨ ਕਰਦਾ ਹੈ, `waitForHealthy()` ਉੱਤੇ ਗੇਟ ਕਰਦਾ ਹੈ ਅਤੇ stdout/stderr ਨੂੰ ਇੱਕ ਰਿੰਗ ਬਫ਼ਰ ਵਿੱਚ ਟੈਪ ਕਰਦਾ ਹੈ;
  `stop()` SIGTERM→SIGKILL; ਸਭ ਕੁਝ ਇੱਕ ਲੌਕ ਹੇਠ ਕ੍ਰਮਵਾਰ ਚਲਾਇਆ ਜਾਂਦਾ ਹੈ।
- **ਸਟੇਟ ਯੂਨੀਅਨ** (`src/lib/services/types.ts`):
  `not_installed | stopped | starting | running | stopping | error`, ਨਾਲ ਹੀ ਇੱਕ
  ਸੁਤੰਤਰ `HealthState = healthy | unhealthy | unknown`।
- **ਇੱਕ ਵੱਖਰੀ ਪ੍ਰਕਿਰਿਆ ਕਿਉਂ (in-proc SDK ਕਿਉਂ ਨਹੀਂ)?** ਪ੍ਰਕਿਰਿਆ ਅਲੱਗਾਵ ਹੀ ਹਰ
  ਸਾਈਡਕਾਰ ਲਈ install/start/stop/health/logs ਨੂੰ ਸੁਤੰਤਰ ਤੌਰ 'ਤੇ ਨਿਯੰਤਰਿਤ ਕਰਨ ਯੋਗ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ
  loopback spawn-guard ਨੂੰ ਲਾਗੂ ਹੋਣ ਦਿੰਦਾ ਹੈ। ਇੱਕ in-proc ਅਡੈਪਟਰ ਦਾ ਮਾਡਲ ਬਣਾਉਣਾ ਭਵਿੱਖ ਦਾ ਕੰਮ ਹੈ —
  `native-hot-path` ਸਮਰੱਥਾ ਫਲੈਗ ਉਹ ਥਾਂ ਹੈ ਜਿੱਥੇ ਇਸਨੂੰ ਦਰਸਾਇਆ ਜਾਵੇਗਾ।

### ਲਾਈਫਸਾਈਕਲ ਰੂਟ ਇਕਰਾਰਨਾਮਾ (`/api/services/<tool>/…`)

ਸਟੇਟਸ ਕੋਡ **ਡਿਜ਼ਾਈਨ ਅਨੁਸਾਰ state/verb/path-ਵਿਸ਼ੇਸ਼ ਹਨ** — ਇਹ ਇਕਰਾਰਨਾਮਾ ਹੈ, ਕੋਈ
ਅਸੰਗਤਤਾ ਨਹੀਂ:

| ਕਾਲ                          | ਸ਼ਰਤ                            | ਸਟੇਟਸ                                 |
| ---------------------------- | ------------------------------ | ------------------------------------ |
| `POST .../start`             | ਸੇਵਾ `not_installed` ਹੈ          | **409** (ਪੂਰਵ-ਸ਼ਰਤ)                    |
| `POST .../stop`              | ਪਹਿਲਾਂ ਹੀ ਰੁਕੀ ਹੋਈ                | **200** (idempotent no-op)           |
| `GET .../status`             | ਠੀਕ                            | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`             | ਸਪੌਨ ਅਸਫਲਤਾ                     | **503** (ਅਸਥਾਈ)                      |
| `GET .../status`, `.../stop` | ਨਾ-ਫੜੀ ਗਈ ਗਲਤੀ                 | **500**                              |
| `GET /api/services/<x>/logs` | ਅਣਜਾਣ ਟੂਲ `<x>`                 | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`  | `X-Reveal-Confirm: yes` ਗੈਰਹਾਜ਼ਰ | **403** (ਸਿਰਫ਼ 9router)               |
| **ਕੋਈ ਵੀ** `/api/services/*`  | ਕਾਲਰ loopback/private-LAN ਨਹੀਂ  | **403 LOCAL_ONLY**                   |

ਸਾਰੀਆਂ ਗਲਤੀ ਬਾਡੀਆਂ `createErrorResponse()` ਦੁਆਰਾ ਇਸ ਰੂਪ ਵਿੱਚ ਬਣਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ →
`{ error: { message, type }, requestId }`, ਜਿੱਥੇ `type` ਸਟੇਟਸ ਤੋਂ ਪ੍ਰਾਪਤ ਹੁੰਦਾ ਹੈ
(`500→server_error`, `404→not_found`, `409→conflict`, ਨਹੀਂ ਤਾਂ `invalid_request`) ਅਤੇ ਇਹ
ਮਸ਼ੀਨ ਦੁਆਰਾ ਕਾਰਵਾਈਯੋਗ ਭੇਦਕ ਹੈ। ਸੁਨੇਹੇ ਪਹਿਲਾਂ ਹੀ ਸੈਨੀਟਾਈਜ਼ ਕੀਤੇ ਜਾਂਦੇ ਹਨ
(`sanitizeErrorMessage()`, ਸਖ਼ਤ ਨਿਯਮ #12)।

**loopback guard** ਇੱਕ `403` ਦਾ ਸਭ ਤੋਂ ਆਮ ਸਰੋਤ ਹੈ: `/api/services/`,
`LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) ਵਿੱਚ ਹੈ ਅਤੇ
`src/server/authz/policies/management.ts` ਕਿਸੇ ਵੀ non-loopback / non-private-LAN
ਕਾਲਰ ਨੂੰ **ਪ੍ਰਮਾਣੀਕਰਨ ਤੋਂ ਪਹਿਲਾਂ** ਰੱਦ ਕਰਦਾ ਹੈ, ਕਿਉਂਕਿ ਇਹ ਰੂਟ ਚਾਈਲਡ ਪ੍ਰਕਿਰਿਆਵਾਂ ਸਪੌਨ ਕਰਦੇ ਹਨ (ਸਖ਼ਤ ਨਿਯਮ 15
ਅਤੇ 17)। ਕਿਸੇ ਜਨਤਕ ਟਨਲ ਰਾਹੀਂ ਇਨ੍ਹਾਂ ਤੱਕ ਪਹੁੰਚਣ 'ਤੇ ਡਿਜ਼ਾਈਨ ਅਨੁਸਾਰ `403` ਮਿਲਦਾ ਹੈ।

## Axis B — ਰੀਲੇਅ ਰਾਊਟਿੰਗ ਬੈਕਐਂਡ (ਡਿਸਪੈਚ ਸਾਈਡ)

ਰੀਲੇਅ ਪ੍ਰੌਕਸੀ ਮਾਰਗ `/api/v1/relay/chat/completions` ਇੱਕ ਡਿਸਪੈਚ ਬੈਕਐਂਡ ਚੁਣਦਾ ਹੈ। `/v1/chat/completions` ਅਤੇ `/v1/messages` `src/shared/services/bifrost/bifrostRouting.ts` ਦੁਆਰਾ ਇੱਕੋ ਸੈਟਿੰਗ ਨੂੰ ਪੜ੍ਹਦੇ ਹਨ ਅਤੇ ਨੇਟਿਵ ਪਾਈਪਲਾਈਨ 'ਤੇ ਕੁਝ ਬੇਨਤੀਆਂ ਰੱਖਦੇ ਹਨ: [Bifrost endpoints](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes) ਵੇਖੋ।

- **ਚੋਣ** (`resolveRelayRoutingBackend`): ਇੱਕ ਸਿੰਗਲ ਗਲੋਬਲ ਐਨਵੀ ਟੌਗਲ — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. ਜੇਕਰ ਸੈੱਟ ਨਹੀਂ ਕੀਤਾ ਗਿਆ ਹੈ, `auto` ਜਦੋਂ Bifrost ਨੂੰ ਸੰਰਚਿਤ ਕੀਤਾ ਗਿਆ ਹੈ+ ਸਮਰਥਿਤ ਹੈ, ਨਹੀਂ ਤਾਂ `ts`।
- **ਵਿਵਹਾਰ:**
  - `bifrost` (ਜ਼ਬਰਦਸਤੀ): Bifrost ਅਸਫਲਤਾ → hard `502`, ਕੋਈ ਫਾਲਬੈਕ ਨਹੀਂ। ਇੱਕ ਬੇਨਤੀ ਜੋ ਮੂਲ ਰਹਿੰਦੀ ਹੈ (ਇੱਕ ਰੀਡੈਕਸ਼ਨ ਸਵਿੱਚ ਚਾਲੂ ਹੈ, ਜਾਂ ਏਜੰਟ ਗਾਰਡ ਗਾਹਕ ਨੂੰ ਇਨਕਾਰ ਕਰ ਦੇਵੇਗਾ) ਨੇਟਿਵ ਪਾਈਪਲਾਈਨ ਦੁਆਰਾ ਸੇਵਾ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।
  - `auto`: Bifrost ਨੂੰ ਅਜ਼ਮਾਓ, failure/cooldown 'ਤੇ ਚੁੱਪਚਾਪ ਜੱਦੀ ਵੱਲ ਜਾਓ।
  - `ts` / ਪੋਸਟ-ਫਾਲਬੈਕ: ਮੂਲ `open-sse` translator/executor ਪਾਈਪਲਾਈਨ।
- **ਠੰਡਾ ਪੈਣਾ:** `bifrostCooldown.ts` ਵਿੱਚ per-`baseUrl` ਅਸਫਲਤਾ ਠੰਡਾ.

ਚੋਣ ਹੈ** ਅੱਜ ਰੀਲੇਅ ਪੱਧਰ 'ਤੇ ਸਭ-ਜਾਂ ਕੁਝ ਵੀ ਨਹੀਂ** — `release/v3.8.43` ਤੇ ਕੋਈ ਪ੍ਰਤੀ-ਪ੍ਰਦਾਤਾ ਜਾਂ ਪ੍ਰਤੀ-ਬੇਨਤੀ ਇੰਜਨ ਸਵੈਪ ਨਹੀਂ ਹੈ। ਪ੍ਰਤੀ-ਬੇਨਤੀ ਗੇਟ ਨੂੰ ਸਾਈਡਕਾਰ-ਮੈਨੀਫੈਸਟ ਕੰਮ ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) ਮੈਨੀਫੈਸਟ + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`) ਦੁਆਰਾ ਜੋੜਿਆ ਜਾ ਰਿਹਾ ਹੈ, ਜੋ `auto` Bifrost ਰਾਹੀਂ ਸਿਰਫ਼ ਮੈਨੀਫੈਸਟ-ਯੋਗ ਪ੍ਰਦਾਤਾਵਾਂ ਨੂੰ ਰੂਟ ਕਰਨ ਦਿੰਦਾ ਹੈ।

## ਡੈਸ਼ਬੋਰਡ ਇੰਟੀਗ੍ਰੇਸ਼ਨ

ਸੇਵਾਵਾਂ ਦਾ ਡੈਸ਼ਬੋਰਡ `src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts` ਰਾਹੀਂ ਹਰ 5 ਸਕਿੰਟਾਂ ਬਾਅਦ `GET /api/services/<tool>/status` ਨੂੰ ਪੋਲ ਕਰਦਾ ਹੈ, ਜੋ `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }` ਵਾਪਸ ਕਰਦਾ ਹੈ। ਕੋਈ ਸਾਂਝਾ availability-context ਪ੍ਰੋਵਾਈਡਰ ਨਹੀਂ ਹੈ —
ਹਰੇਕ ਕੰਪੋਨੈਂਟ ਹਰ ਟੂਲ ਲਈ ਹੁੱਕ ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ। `!res.ok` ਹੋਣ 'ਤੇ, ਹੁੱਕ ਇਸ ਵੇਲੇ ਸਿਰਫ਼
`HTTP <status>` ਦਿਖਾਉਂਦਾ ਹੈ; `error.type` ਫੀਲਡ ਨੂੰ ਮਨੁੱਖੀ ਤੌਰ 'ਤੇ ਸਮਝ ਆਉਣ ਵਾਲੀ ਵਿਆਖਿਆ ਨਾਲ ਮੈਪ ਕਰਨਾ ਇੱਕ
ਟਰੈਕ ਕੀਤਾ ਗਿਆ UX ਸੁਧਾਰ ਹੈ, ਕਾਂਟ੍ਰੈਕਟ ਵਿੱਚ ਤਬਦੀਲੀ ਨਹੀਂ।

## ਨਤੀਜੇ

- ਨਵੇਂ ਇੰਜਣ `ROUTER_BACKENDS` ਵਿੱਚ ਇੱਕ ਵਾਰ ਰਜਿਸਟਰ ਹੁੰਦੇ ਹਨ; ਖਪਤਕਾਰ ਬਿਨਾਂ ਨਵੀਆਂ ਪ੍ਰਤੀ-id ਬ੍ਰਾਂਚਾਂ ਦੇ capability
  ਕਵੇਰੀਆਂ ਰਾਹੀਂ ਉਨ੍ਹਾਂ ਤੱਕ ਪਹੁੰਚ ਪ੍ਰਾਪਤ ਕਰਦੇ ਹਨ।
- "ਕੀ ਇਹ ਇੱਕ ਸੇਵਾ ਹੈ ਜਾਂ ਰਾਊਟਿੰਗ ਬੈਕਐਂਡ?" ਦਾ ਜਵਾਬ `lifecycle` ਫੀਲਡ ਦੁਆਰਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਨਾ ਕਿ
  ਇਸ ਆਧਾਰ 'ਤੇ ਕਿ ਕੋਈ id ਸੰਯੋਗਵਸ਼ ਕਿਸ ਸੂਚੀ ਵਿੱਚ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ।
- Bifrost ਨਿਗਰਾਨੀ (#5817) ਅਤੇ ਮੂਲ hot-path ਮਾਈਗ੍ਰੇਸ਼ਨ (#5670), ਹਰ sidecar ਲਈ ਵਿਸ਼ੇਸ਼ ਕੇਸ ਬਣਾਉਣ ਦੀ ਬਜਾਏ,
  ਇਸ ਸਾਂਝੇ ਕਾਂਟ੍ਰੈਕਟ ਉੱਤੇ ਨਿਰਮਿਤ ਹੁੰਦੇ ਹਨ।
