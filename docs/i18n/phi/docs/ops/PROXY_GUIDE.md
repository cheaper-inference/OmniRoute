# 🌐 OmniRoute Proxy Guide (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/PROXY_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/PROXY_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/PROXY_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/PROXY_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/PROXY_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/PROXY_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/PROXY_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/PROXY_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/PROXY_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/PROXY_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/PROXY_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/PROXY_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/PROXY_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/PROXY_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/PROXY_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/PROXY_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/PROXY_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/PROXY_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/PROXY_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/PROXY_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/PROXY_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/PROXY_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/PROXY_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/PROXY_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/PROXY_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/PROXY_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/PROXY_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/PROXY_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/PROXY_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/PROXY_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/PROXY_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/PROXY_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/PROXY_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/PROXY_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/PROXY_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/PROXY_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/PROXY_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/PROXY_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/PROXY_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/PROXY_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/PROXY_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/PROXY_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/PROXY_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/PROXY_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/PROXY_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/PROXY_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/PROXY_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/PROXY_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/PROXY_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/PROXY_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/PROXY_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/PROXY_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/PROXY_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/PROXY_GUIDE.md)

---

> **Lampasan ang mga heograpikong pag-block, protektahan ang iyong pagkakakilanlan, at iruta ang trapiko ng AI sa pamamagitan ng anumang proxy — nang walang kumplikadong configuration.**

Kabilang sa OmniRoute ang isang kumpletong sistema ng pamamahala ng proxy na nagbibigay-daan sa iyong iruta ang trapiko patungo sa mga upstream AI provider sa pamamagitan ng mga HTTP, HTTPS, o SOCKS5 proxy. Nasa naka-block na rehiyon ka man, nangangailangan ng pag-ikot ng IP, o nais ng lihim na fingerprinting — saklaw ng gabay na ito ang lahat.

---

## Talaan ng mga Nilalaman

- [Bakit Gumamit ng mga Proxy?](#why-use-proxies)
- [Pangkalahatang-ideya ng Arkitektura](#architecture-overview)
- [4-Level na Sistema ng Proxy](#4-level-proxy-system)
- [Registry ng Proxy (CRUD)](#proxy-registry-crud)
- [Libreng Marketplace ng 1proxy](#1proxy-free-proxy-marketplace)
- [Pag-ikot ng Proxy](#proxy-rotation)
- [Pag-iwas sa Detection at Stealth](#anti-detection--stealth)
- [Mga Upstream Proxy Mode](#upstream-proxy-modes)
- [Dashboard UI](#dashboard-ui)
- [Sanggunian ng API](#api-reference)
- [Mga Environment Variable](#environment-variables)
- [Pag-troubleshoot](#troubleshooting)

---

## Bakit Gumamit ng mga Proxy?

Maraming AI provider ang naghihigpit ng access batay sa heograpikong rehiyon. Ang mga developer sa **Russia, China, Iran, Cuba, Turkey**, at iba pang bansa ay nakararanas ng mga error gaya ng:

```
unsupported_country_region_territory
```

Kahit sa labas ng mga naka-block na rehiyon, kapaki-pakinabang ang mga proxy para sa:

| Gamit                       | Paglalarawan                                                                      |
| --------------------------- | --------------------------------------------------------------------------------- |
| **Heograpikong pag-bypass** | I-access ang OpenAI, Anthropic, Codex, at Copilot mula sa mga naka-block na bansa |
| **Pag-ikot ng IP**          | Ipamahagi ang mga request sa maraming IP upang maiwasan ang rate limiting         |
| **Privacy**                 | Itago ang iyong tunay na IP mula sa mga upstream provider                         |
| **Pagsunod**                | Iruta ang trapiko sa mga partikular na hurisdiksyon                               |
| **Pagsubok**                | Gayahin ang mga request mula sa iba't ibang rehiyon                               |

---

## Pangkalahatang-ideya ng Arkitektura

```
┌───────────────────────────────────────────────────────────────┐
│                       OmniRoute Server                        │
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐  │
│  │ Registry ng │    │ Dispatcher   │    │ Fetch (undici)   │  │
│  │ Proxy       │───▶│ ng Proxy     │───▶│                  │  │
│  │ (SQLite)    │    │ (naka-cache) │    │                  │  │
│  └─────────────┘    └──────────────┘    └────────┬─────────┘  │
│         ▲                                        │            │
│         │                                        ▼            │
│  ┌──────┴──────┐                        ┌──────────────────┐  │
│  │ Pag-sync ng │                        │ Upstream         │  │
│  │ 1proxy      │                        │ Provider API     │  │
│  │ (libreng    │                        │                  │  │
│  │ pool)       │                        │                  │  │
│  └─────────────┘                        └──────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### Mga Pangunahing Component

| Component               | File                                         | Tungkulin                                                                |
| ----------------------- | -------------------------------------------- | ------------------------------------------------------------------------ |
| **Registry ng Proxy**   | `src/lib/db/proxies.ts`                      | CRUD para sa mga proxy entry at pagtatalaga ng saklaw                    |
| **Dispatcher ng Proxy** | `open-sse/utils/proxyDispatcher.ts`          | Gumagawa ng mga `undici` ProxyAgent/SOCKS dispatcher na may caching      |
| **Proxy Fetch**         | `open-sse/utils/proxyFetch.ts`               | Binabalot ang `fetch()` sa pamamagitan ng pag-inject ng proxy dispatcher |
| **Route ng Settings**   | `src/app/api/settings/proxy/route.ts`        | Lumang proxy config API (GET/PUT/DELETE)                                 |
| **Route ng Pamamahala** | `src/app/api/v1/management/proxies/route.ts` | Registry CRUD API (GET/POST/PATCH/DELETE)                                |
| **1proxy DB**           | `src/lib/db/oneproxy.ts`                     | Persistence ng libreng proxy marketplace                                 |

---

## Default na estado ng proxy para sa mga bagong account

Sa** Mga setting → Proxy → Global configuration** , gamitin** Paganahin ang proxy bilang default para sa mga bagong koneksyon** upang piliin ang paunang proxy na estado ng mga bagong idinagdag na provider account.

Kinokontrol ng bagong setting ang paunang estado ng proxy ng mga bagong idinagdag na provider account. Hindi nito binabago ang mga kasalukuyang account o pinapalitan ang pandaigdigang proxy switch. Pinapanatili ng paunang halaga nito ang dating gawi. I-off ito nang isang beses para gumawa ng mga account sa hinaharap na may naka-disable na proxy bilang default.

Ang kagustuhan ay nakaimbak bilang `defaultNewConnectionProxyEnabled` sa pamamagitan ng umiiral na Mga Setting API. Nagde-default ito sa `true` kapag hindi na-save. Magkakabisa ang pag-save `false` para sa mga kasunod na bagong account nang hindi nagre-restart. tumatanggap `POST /api/providers` ng opsyonal na mahigpit na boolean `proxyEnabled`; inuuna ang tahasang `true` o `false` kaysa sa default ng paggawa. Ang pagtanggal sa isang duplicate na account o OAuth reconnect ay nagpapanatili sa nakaimbak na estado ng account na iyon. Maaari pa ring i-enable o i-disable ang mga indibidwal na account pagkatapos.

Ginagamit ng mga piling paglilipat ng provider ang default ng pag-install ng patutunguhan para sa mga bagong account at pinapanatili ang patakaran sa patutunguhan kapag pinapalitan ang mga kasalukuyang account. Ang mga proxy toggle ay hindi mga portable transfer field. Ang buong backup na pagpapanumbalik at makasaysayang JSON/SQL migration ay nagpapanatili ng kanilang mga umiiral na semantika ng pagpapanumbalik, kabilang ang mga naka-save na halaga ng account at mga default na legacy na schema; ang isang kumpletong pag-restore ng mga setting ay maaari ding ibalik ang kagustuhang ito.

Ang kagustuhang ito ay hindi nagtatalaga ng proxy o nagtatatag na ang isa ay malusog o ginagamit. Ang aktwal na pagruruta ay nakadepende pa rin sa pandaigdigang proxy switch at naaangkop na proxy configuration. Ang mga sintetikong provider na walang paulit-ulit na account, trapiko OAuth bago ang paggawa ng account, mga proxy environment/system, at networking ng mga panlabas na backend ay wala sa saklaw nito.

## 4-Level na Proxy System

Sinusuportahan ng OmniRoute ang configuration ng proxy sa **apat na magkakahiwalay na saklaw**, na nireresolba ayon sa pagkakasunod-sunod ng priyoridad:

```
Pagkakasunod-sunod ng Pagresolba ayon sa Priyoridad (pinakamataas → pinakamababa):

  1. 🔵 Proxy ng Account/Koneksyon → bawat API key / OAuth connection
  2. 🟡 Proxy ng Provider          → bawat provider (hal., lahat ng traffic ng OpenAI)
  3. 🟠 Proxy ng Combo             → bawat combo/configuration ng routing
  4. 🟢 Global na Proxy            → lahat ng traffic, lahat ng provider
```

### Paano Gumagana ang Pagresolba

Kapag nagpapadala ang OmniRoute ng request sa isang upstream provider, tinatawag nito ang `resolveProxyForConnectionFromRegistry()` na nagsusuri sa bawat level ayon sa pagkakasunod-sunod:

1. **Account-level** — May proxy bang nakatalaga sa partikular na connection ID na ito?
2. **Provider-level** — May proxy bang nakatalaga sa provider na ito (hal., `openai`)?
3. **Global-level** — May naka-configure bang global na proxy?
4. **Walang proxy** — Direktang koneksyon sa provider.

Ang unang tumugma ang ginagamit. Ibig sabihin, maaari kang magtakda ng global na proxy bilang fallback ngunit i-override ito para sa mga partikular na provider o koneksyon.

### Ano ang Dumadaan sa Proxy

| Uri ng Traffic            | Dumadaan sa Proxy? | Mga Tala                                                 |
| ------------------------- | ------------------ | -------------------------------------------------------- |
| Mga chat completion       | ✅                 | Lahat ng `/v1/chat/completions` request                  |
| Mga embedding             | ✅                 | `/v1/embeddings`                                         |
| Pagbuo ng image           | ✅                 | `/v1/images/generations`                                 |
| Audio (TTS/STT)           | ✅                 | `/v1/audio/*`                                            |
| OAuth token exchange      | ✅                 | Nilulutas ang `unsupported_country_region_territory`     |
| Mga pagsubok ng koneksyon | ✅                 | Gumagamit ng proxy ang button na "Subukan ang Koneksyon" |
| Pag-refresh ng token      | ✅                 | Pag-renew ng OAuth sa background                         |
| Pag-sync ng model         | ✅                 | Paglilista at pagtuklas ng model                         |

---

## Proxy Registry (CRUD)

Ang proxy registry ay isang SQLite table (`proxy_registry`) na nag-iimbak ng lahat ng iyong mga proxy. Ang bawat proxy ay may:

| Patlang    | Uri     | Paglalarawan                            |
| ---------- | ------- | --------------------------------------- |
| `id`       | UUID    | Natatanging identifier                  |
| `name`     | String  | Label na nababasa ng tao                |
| `type`     | String  | Protocol: `http`, `https`, `socks5`     |
| `host`     | String  | Proxy hostname o IP                     |
| `port`     | Integer | Numero ng port                          |
| `username` | String  | Awth username (naka-encrypt sa pahinga) |
| `password` | String  | Awth password (naka-encrypt sa pahinga) |
| `region`   | String  | Label ng heyograpikong rehiyon          |
| `notes`    | String  | Libreng-text na mga tala                |
| `status`   | String  | `active` o `inactive`                   |
| `source`   | String  | `manual` o `oneproxy`                   |

### Paglikha ng isang Proxy

**Sa pamamagitan ng Dashboard:**

1. Pumunta sa** Mga Setting → Proxy**
2. I-click** Magdagdag ng Proxy**
3. Punan ang uri, host, port, at mga opsyonal na kredensyal sa pagpapatotoo
4. I-save

**Sa pamamagitan API:**

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "name": "US Proxy",
    "type": "http",
    "host": "proxy.example.com",
    "port": 8080,
    "username": "user",
    "password": "pass",
    "region": "US"
  }'
```

### Pag-update ng isang Proxy

```bash
curl -X PATCH http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "id": "proxy-uuid-here",
    "host": "new-proxy.example.com",
    "port": 9090
  }'
```

Para sa HTTP, HTTPS at SOCKS5, alisin `username` at `password` upang mapanatili ang mga nakaimbak na kredensyal. Ang isang tahasang walang laman na string ay nag-clear sa field na iyon.

### Pag-edit ng relay

Para sa Cloudflare, Vercel at Deno, palitan lang ang host sa isang pinagkakatiwalaang endpoint para sa parehong relay. Ipinapadala ng OmniRoute ang kredensyal ng relay na iyon sa naka-configure na host. Pinapanatili ito ng mga ordinaryong pag-edit, kasama ang naka-encrypt na representasyon nito. Ang dashboard ay nag-e-edit ng mga tala ng operator nang hiwalay. Ang mga walang laman o null na tala ay naglilinaw lamang sa tekstong iyon. Kasama sa 1,000-character na limitasyon ang anumang pribadong metadata. Para lumipat ng backend, gumawa ng hiwalay na entry.

### Pagtanggal ng Proxy

```bash
# Fails if proxy is assigned to any scope
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid"

# Force delete (removes assignments too)
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid&force=1"
```

### Listahan ng mga Proxies

```bash
curl "http://localhost:20128/api/v1/management/proxies?limit=50&offset=0"
```

### Pagtatalaga ng mga Proxies sa Saklaw

```bash
# Assign to global scope
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "global", "proxy": {"type":"http","host":"proxy.example.com","port":8080}}'

# Assign to a specific provider
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "provider", "id": "openai", "proxy": {"type":"socks5","host":"socks.example.com","port":1080}}'

# Assign to a specific connection/key
curl -X PUT http://localhost:20128/api/settings/proxy \
  -H "Content-Type: application/json" \
  -d '{"level": "key", "id": "connection-uuid", "proxy": {"type":"http","host":"key-proxy.com","port":3128}}'
```

### Paglutas ng Epektibong Proxy

Suriin kung aling proxy ang gagamitin para sa isang naibigay na koneksyon:

```bash
curl "http://localhost:20128/api/settings/proxy?resolve=connection-uuid"
```

Ibinabalik ang naresolbang proxy kasama ang antas nito (`account`, `provider`, o `global`) at pinagmulan.

### Maramihang Pagtatalaga

Magtalaga ng isang proxy sa maraming provider o koneksyon nang sabay-sabay:

```bash
curl -X POST http://localhost:20128/api/v1/management/proxies/bulk-assign \
  -H "Content-Type: application/json" \
  -d '{
    "scope": "provider",
    "scopeIds": ["openai", "anthropic", "codex"],
    "proxyId": "proxy-uuid"
  }'
```

### Import/Export

Ang mga proxy ay kasama sa**Backup/Restore** sistema. Kapag na-export mo ang iyong configuration OmniRoute :

1. Pumunta sa** Dashboard → Mga Setting → Backup**
2. I-click** I-export** — proxy registry at mga takdang-aralin ay kasama
3. Para i-restore, i-click** Mag-import** at i-upload ang backup file

Sinusuportahan din ng proxy registry** upsert ng host + port** — kung nag-import ka ng proxy na mayroon na (parehong host at port), mag-a-update ito sa halip na gumawa ng duplicate.

### Legacy Migration

Kung nag-configure ka ng mga proxy sa mas lumang bersyon (pre-registry), awtomatikong inililipat ng OmniRoute ang mga ito:

```
Legacy key_value store → proxy_registry + proxy_assignments
```

Nangyayari ito nang isang beses sa unang pagsisimula pagkatapos ng pag-upgrade. Gamitin `migrateLegacyProxyConfigToRegistry({ force: true })` upang muling tumakbo.

---

## 1proxy Libreng Proxy Marketplace

> 🆕** Iniambag ni [@oyi77](https://github.com/oyi77)** — PR [#1847](https://github.com/cheaper-inference/OmniRoute/pull/1847) (Isyu [#1788](https://github.com/cheaper-inference/OmniRoute/issues/1788) )

OmniRoute integrates sa** [1proxy](https://1proxy-api.aitradepulse.com)** platform ng komunidad upang magbigay ng access sa** daan-daang libre, napatunayang proxy** mula sa buong mundo. Ito ay perpekto para sa mga user na walang sariling proxy infrastructure.

### Paano Ito Gumagana

```
┌─────────────┐     Sync      ┌─────────────────┐    Rotate     ┌──────────┐
│  1proxy API │ ────────────▶ │  proxy_registry  │ ────────────▶ │ Provider │
│  (external) │   up to 500   │  source=oneproxy │  by quality   │   API    │
└─────────────┘    proxies    └─────────────────┘               └──────────┘
```

1. **I-sync** Kinukuha ng — OmniRoute ang mga validated na proxy mula sa 1proxy API
2. **Tindahan** — Proxies ay nai-save sa parehong `proxy_registry` table na may `source = 'oneproxy'`
3. **Salain** — I-filter ayon sa protocol, bansa, marka ng kalidad
4. **Iikot** — Piliin ang pinakamahusay na proxy gamit ang kalidad, random, o sunud-sunod na mga diskarte
5. **Auto-degrade** — Binabawasan ng mga nabigong proxy ang kanilang marka ng kalidad; sa ibaba ng threshold → ay minarkahan na hindi aktibo

### Sini-sync ang mga Proxies

**Sa pamamagitan ng Dashboard:**

1. Pumunta sa** Mga setting → 1proxy** tab
2. I-click** "I-sync Ngayon"**
3. Tingnan ang mga istatistika: kabuuang mga proxy, aktibong bilang, average na kalidad, ayon sa bansa breakdown

**Sa pamamagitan API:**

```bash
# Trigger sync
curl -X POST http://localhost:20128/api/settings/oneproxy \
  -H "Content-Type: application/json" \
  -d '{}'

# Response:
# { "success": true, "added": 127, "updated": 45, "failed": 2, "total": 172 }
```

### Pag-filter ng mga Proxies

```bash
# Filter by protocol
curl "http://localhost:20128/api/settings/oneproxy?protocol=socks5"

# Filter by country
curl "http://localhost:20128/api/settings/oneproxy?countryCode=US"

# Filter by minimum quality score
curl "http://localhost:20128/api/settings/oneproxy?minQuality=80"

# Combine filters
curl "http://localhost:20128/api/settings/oneproxy?protocol=http&countryCode=DE&minQuality=70"
```

### Mga Marka ng Kalidad ng Proxy

Ang bawat 1proxy proxy ay may metadata:

| Patlang         | Paglalarawan                                     |
| --------------- | ------------------------------------------------ |
| `qualityScore`  | 0-100 rating mula sa 1proxy validation           |
| `latencyMs`     | Sinusukat ang latency ng network                 |
| `anonymity`     | `transparent`, `anonymous`, o `elite`            |
| `googleAccess`  | Kung maa-access ng proxy ang mga serbisyo Google |
| `countryCode`   | Dalawang titik ISO country code                  |
| `lastValidated` | Timestamp ng huling pagpapatunay                 |

Ang mga marka ng kalidad ay dynamic na inaayos:

- **Mga nabigong kahilingan** bawasan ang iskor ng 10 puntos
- **Bumaba ang marka sa ≤ 10** → proxy ay may markang `inactive`
- Ang mga hindi aktibong proxy ay hindi kasama sa pag-ikot

### Mga Istratehiya sa Pag-ikot

```bash
# Rotate by quality (best proxy first) — default
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -H "Content-Type: application/json" \
  -d '{"strategy": "quality"}'

# Random rotation
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "random"}'

# Sequential (least recently validated first)
curl -X POST http://localhost:20128/api/settings/oneproxy/rotate \
  -d '{"strategy": "sequential"}'
```

### Circuit Breaker

Ang 1proxy sync ay may built-in na circuit breaker:

- Pagkatapos** 5 magkakasunod na pagkabigo sa pag-sync** , ang mga karagdagang pagtatangka sa pag-sync ay hinarangan
- I-reset gamit ang: `resetOneproxyCircuitBreaker()` o i-restart ang server
- Available ang status ng pag-sync sa `GET /api/settings/oneproxy?action=status`

### Pag-clear ng 1proxy Proxies

```bash
# Delete a single 1proxy proxy
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?id=proxy-uuid"

# Clear ALL 1proxy proxies (manual proxies are untouched)
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?clearAll=1"
```

---

## Anti-Detection at Stealth

Hindi lang niruruta ng OmniRoute ang trapiko sa pamamagitan ng proxy — ginagawa rin nitong lehitimo ang hitsura ng trapiko:

### TLS Fingerprint Spoofing

Gumagamit ng `wreq-js` upang bumuo ng mga TLS fingerprint na katulad ng sa browser, na nilalampasan ang mga bot detection system na nagfa-flag ng mga TLS handshake na hindi mula sa browser.

### Pagtutugma ng CLI Fingerprint

Muling isinasaayos ng **CLI Fingerprint Toggle** (`Settings → Security`) ang mga HTTP header at field ng JSON body upang tumugma sa eksaktong signature ng mga native CLI binary (Claude Code, Codex, atbp.). Gumagana ito **kasabay ng** proxy:

```
Iyong IP (naka-block) → Proxy IP (US) → Provider API
                         + TLS spoof
                         + CLI fingerprint
```

Sabay mong nakukuha ang **IP masking** at **pagiging tunay ng request**.

### Pagpapanatili ng Proxy IP

Ipinapakita ng mga badge na may color coding sa dashboard kung aling antas ng proxy ang aktibo:

| Badge | Antas      | Kahulugan                                               |
| ----- | ---------- | ------------------------------------------------------- |
| 🟢    | Global     | Dumadaan sa proxy na ito ang lahat ng trapiko           |
| 🟡    | Provider   | Trapiko lang ng provider na ito ang dumadaan sa proxy   |
| 🔵    | Connection | Ginagamit ng partikular na key/account na ito ang proxy |

Ipinapakita rin ng badge ang na-resolve na proxy IP para sa beripikasyon.

---

## Mga Upstream Proxy Mode

Para sa mga provider na gumagamit ng pattern na CLIProxyAPI, sinusuportahan ng OmniRoute ang tatlong upstream proxy mode:

| Mode          | Paglalarawan                                                                   |
| ------------- | ------------------------------------------------------------------------------ |
| `native`      | Direktang pinangangasiwaan ng OmniRoute ang proxy routing (default)            |
| `cliproxyapi` | Ipinapasa sa isang external na CLIProxyAPI instance                            |
| `fallback`    | Sinusubukan muna ang native, pagkatapos ay lilipat sa CLIProxyAPI kapag nabigo |

I-configure para sa bawat provider:

```bash
curl -X PUT "http://localhost:20128/api/upstream-proxy/openai" \
  -H "Content-Type: application/json" \
  -d '{"mode": "native", "enabled": true}'
```

---

## Dashboard UI

### Settings → Proxy Tab

- Configuration ng **global proxy** (isang beses lang itakda para sa lahat ng trapiko)
- Mga override ng **proxy para sa bawat provider**
- Mga assignment ng **proxy para sa bawat connection**
- **Pagsubok sa connection** sa pamamagitan ng naka-configure na proxy
- Mga **badge na may color coding** na nagpapakita ng aktibong antas ng proxy

### Settings → 1proxy Tab

- Button na **Sync Now** upang kumuha ng mga libreng proxy
- Mga **stats card**: Kabuuan, Aktibo, Average na Kalidad, Huling Sync
- Mga **filter**: Protocol, Country Code, Minimum na Kalidad
- **Talahanayan ng proxy** na may host, protocol, bansa, quality score, latency, anonymity, at access sa Google
- Panel ng **sync status** na sumusubaybay sa tagumpay/pagkabigo at bilang ng magkakasunod na pagkabigo
- **Clear All** upang alisin ang lahat ng entry ng 1proxy

---

## Sanggunian ng API

### Proxy Settings API

| Method   | Endpoint                                       | Paglalarawan                     |
| -------- | ---------------------------------------------- | -------------------------------- |
| `GET`    | `/api/settings/proxy`                          | Kunin ang buong proxy config     |
| `GET`    | `/api/settings/proxy?level=global`             | Kunin ang global proxy           |
| `GET`    | `/api/settings/proxy?level=provider&id=openai` | Kunin ang provider proxy         |
| `GET`    | `/api/settings/proxy?resolve=connectionId`     | I-resolve ang aktuwal na proxy   |
| `PUT`    | `/api/settings/proxy`                          | I-update ang proxy config        |
| `DELETE` | `/api/settings/proxy?level=provider&id=openai` | Alisin ang proxy sa antas na ito |

### Proxy Registry API

| Method   | Endpoint                                          | Paglalarawan                          |
| -------- | ------------------------------------------------- | ------------------------------------- |
| `GET`    | `/api/v1/management/proxies`                      | Ilista ang lahat ng proxy             |
| `GET`    | `/api/v1/management/proxies?id=uuid`              | Kunin ang proxy ayon sa ID            |
| `GET`    | `/api/v1/management/proxies?id=uuid&where_used=1` | Kunin ang mga assignment ng proxy     |
| `POST`   | `/api/v1/management/proxies`                      | Gumawa ng proxy                       |
| `PATCH`  | `/api/v1/management/proxies`                      | I-update ang proxy                    |
| `DELETE` | `/api/v1/management/proxies?id=uuid`              | Burahin ang proxy                     |
| `DELETE` | `/api/v1/management/proxies?id=uuid&force=1`      | Sapilitang burahin                    |
| `POST`   | `/api/v1/management/proxies/bulk-assign`          | Magtalaga nang maramihan              |
| `GET`    | `/api/v1/management/proxies/assignments`          | Ilista ang mga assignment             |
| `GET`    | `/api/v1/management/proxies/health`               | Mga estadistika ng kalusugan ng proxy |

### Tunnels API

Para ilantad ang iyong OmniRoute instance sa pampublikong internet (Cloudflare/ngrok/Tailscale) sa halip na iruta ang outbound traffic sa pamamagitan ng proxy, tingnan ang [TUNNELS_GUIDE.md](./TUNNELS_GUIDE.md). Matatagpuan ang tunnel REST API sa ilalim ng `/api/tunnels/{cloudflared,ngrok,tailscale}/*` at hiwalay ito sa outbound proxy chain na idinokumento sa itaas.

### 1proxy API

| Method   | Endpoint                               | Paglalarawan                  |
| -------- | -------------------------------------- | ----------------------------- |
| `GET`    | `/api/settings/oneproxy`               | Ilista ang mga 1proxy proxy   |
| `GET`    | `/api/settings/oneproxy?action=stats`  | Kunin ang stats + sync status |
| `GET`    | `/api/settings/oneproxy?action=status` | Kunin lamang ang sync status  |
| `POST`   | `/api/settings/oneproxy`               | Simulan ang sync              |
| `POST`   | `/api/settings/oneproxy/rotate`        | Lumipat sa susunod na proxy   |
| `DELETE` | `/api/settings/oneproxy?id=uuid`       | Burahin ang isa               |
| `DELETE` | `/api/settings/oneproxy?clearAll=1`    | Burahin ang lahat             |

### Upstream Proxy API

| Method   | Endpoint                          | Paglalarawan                     |
| -------- | --------------------------------- | -------------------------------- |
| `GET`    | `/api/upstream-proxy/:providerId` | Kunin ang upstream proxy config  |
| `PUT`    | `/api/upstream-proxy/:providerId` | Itakda ang upstream proxy mode   |
| `DELETE` | `/api/upstream-proxy/:providerId` | Alisin ang upstream proxy config |

---

## Mga Environment Variable

| Variable              | Default | Paglalarawan                                                               |
| --------------------- | ------- | -------------------------------------------------------------------------- |
| `ENABLE_SOCKS5_PROXY` | `true`  | I-enable ang suporta sa SOCKS5 proxy (default na `true` sa `.env.example`) |

---

## Pag-troubleshoot

### "Naka-disable ang SOCKS5 proxy"

Itakda ang `ENABLE_SOCKS5_PROXY=true` sa iyong `.env` file at i-restart.

### Mga error na "socket hang up" sa pamamagitan ng proxy

Normal ito sa mga murang proxy na pinuputol ang mga idle na koneksyon. Pinangangasiwaan na ito ng OmniRoute sa pamamagitan ng:

- Pag-disable ng keep-alive sa mga koneksyon ng proxy (`keepAliveTimeout: 1`)
- Pag-disable ng pipelining (`pipelining: 0`)
- Pag-cache ng mga dispatcher upang maiwasan ang paulit-ulit na handshake

Kung magpapatuloy ito, sumubok ng ibang proxy o gamitin ang tampok na pag-rotate ng 1proxy.

### "unsupported_country_region_territory" habang gumagamit ng OAuth

Tiyaking naka-configure ang proxy **bago** simulan ang OAuth flow. Ipinapadaan ng OmniRoute ang OAuth token exchange sa naka-configure na proxy. Magtakda muna ng global o provider-level na proxy, pagkatapos ay kumonekta.

### Hindi ginagamit ang proxy

Suriin ang pagkakasunod-sunod ng resolution:

1. I-verify gamit ang `GET /api/settings/proxy?resolve=your-connection-id`
2. Suriin kung `active` ang `status` ng proxy (hindi `inactive`)
3. Tiyaking tumutugma ang saklaw ng pagtatalaga ng proxy sa iyong koneksyon

### Nabibigo ang pag-sync ng 1proxy

Suriin ang status ng pag-sync:

```bash
curl "http://localhost:20128/api/settings/oneproxy?action=status"
```

Kung `consecutiveFailures >= 5`, na-trigger ang circuit breaker. I-restart ang server upang i-reset ito, o maghintay ng manu-manong pag-reset.

---

## Schema ng Database

### Table na `proxy_registry`

```sql
CREATE TABLE proxy_registry (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'http',
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  username TEXT DEFAULT '',
  password TEXT DEFAULT '',
  region TEXT,
  notes TEXT,
  status TEXT DEFAULT 'active',
  source TEXT NOT NULL DEFAULT 'manual',    -- 'manual' o 'oneproxy'
  quality_score INTEGER,                     -- 0-100 (1proxy lamang)
  latency_ms INTEGER,                        -- mga millisecond (1proxy lamang)
  anonymity TEXT,                            -- transparent/anonymous/elite
  google_access INTEGER DEFAULT 0,           -- makaka-access ba ng Google? (1proxy)
  last_validated TEXT,                       -- ISO timestamp (1proxy)
  country_code TEXT,                         -- ISO 2-letter code (1proxy)
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

### Table na `proxy_assignments`

```sql
CREATE TABLE proxy_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proxy_id TEXT NOT NULL REFERENCES proxy_registry(id),
  scope TEXT NOT NULL,        -- 'global', 'provider', 'account', 'combo'
  scope_id TEXT,              -- provider ID, connection ID, o combo ID
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(scope, scope_id)
);
```

---

## Pagsusuri sa Kalusugan ng Proxy (v3.8.16+)

Tinutukoy ng mekanismong **proxy fast-fail** ng OmniRoute (`src/lib/proxyHealth.ts`) ang mga hindi gumaganang proxy sa loob ng <2s sa pamamagitan ng mabilisang pagsusuri sa koneksyon ng TCP, pagkatapos ay **kina-cache ang resulta** upang maiwasan ang overhead sa bawat request.

### Paano Ito Gumagana

```
Request ──▶ ProxyHealthCache.get(url)
             │
             ├─ May cache hit + bago pa?  ──▶ ibalik ang naka-cache na status
             │
             └─ Cache miss / lipas na?  ──▶ Kumonekta sa TCP sa host:port
                                            (timeout: FAST_FAIL_TIMEOUT_MS)
                                            ──▶ i-cache sa loob ng HEALTH_CACHE_TTL_MS
                                            ──▶ ibalik ang resulta
```

Kung wala ito, iba-block ng hindi gumaganang proxy ang bawat request sa buong tagal ng `PROXY_TIMEOUT_MS` (default na 30s) bago mabigo.

### Mga Naa-adjust na Environment Variable

| Variable                     | Default | Layunin                                                     |
| ---------------------------- | ------- | ----------------------------------------------------------- |
| `PROXY_FAST_FAIL_TIMEOUT_MS` | `2000`  | Timeout ng koneksyon ng TCP sa bawat pagsusuri ng kalusugan |
| `PROXY_HEALTH_CACHE_TTL_MS`  | `30000` | Tagal ng pag-cache sa resulta ng kalusugan                  |

**Mga inirerekomendang value:**

| Sitwasyon                   | Fast-fail timeout | Cache TTL | Dahilan                                                                                                    |
| --------------------------- | ----------------- | --------- | ---------------------------------------------------------------------------------------------------------- |
| High-throughput API gateway | 1500ms            | 60000ms   | Agresibong fail-fast, mas mahabang cache upang mabawasan ang mga pagsusuri                                 |
| Mga geo-distributed node    | 3000ms            | 15000ms   | Kailangan ng mas mababagal na network ng mas maraming oras; mas maikling cache para sa mabilis na failover |
| Dev / testing               | 1000ms            | 10000ms   | Mabilis na pag-uulit sa mga lokal na proxy                                                                 |
| Stealth / anti-detection    | 2500ms            | 45000ms   | Iwasan ang mabilis na probing na maaaring mag-trigger ng mga rate limit                                    |

### Pagsusuri sa Kalusugan ng Proxy

```ts
import { getAllProxyHealthStatuses, invalidateProxyHealth } from "omniroute/proxyHealth";

const statuses = getAllProxyHealthStatuses();
for (const s of statuses) {
  console.log(`${s.proxyUrl} → healthy=${s.healthy}, stale=${s.stale}`);
}

// Sapilitang suriin muli ang isang partikular na proxy
invalidateProxyHealth("http://user:pass@203.0.113.7:8080");
```

Ang flag na `stale` ay `true` kapag lumampas na sa `HEALTH_CACHE_TTL_MS` ang cache entry at magti-trigger ang susunod na request ng panibagong pagsusuri.

### Mga Default Batay sa Uri ng Proxy

Gumagamit ang pagsusuri ng kalusugan ng mga naaangkop na default batay sa URL scheme:

| Scheme                     | Default na port |
| -------------------------- | --------------- |
| `http://`                  | 8080            |
| `https://`                 | 443             |
| `socks5://` / `socks5h://` | 1080            |

Laging mas inuuna ang mga custom na port sa URL (`http://host:9999`) kaysa sa default ng scheme.

---

## Analytics at Observability ng Proxy

Sinusubaybayan ng OmniRoute ang paggamit ng bawat proxy upang matulungan ang mga operator na masuri ang mga pattern ng pagruruta, biglaang pagtaas ng latency, at mga paulit-ulit na pagkabigo.

### Mga Sinusubaybayan

Para sa bawat kahilingang dumadaan sa isang naka-configure na proxy, itinatala ng OmniRoute ang sumusunod:

| Sukatan      | Paglalarawan                                        |
| ------------ | --------------------------------------------------- |
| `proxy_url`  | Buong URL ng proxy (nakatago ang mga kredensyal)    |
| `provider`   | ID ng upstream provider (openai, anthropic, atbp.)  |
| `latency_ms` | Kabuuang round-trip time kasama ang proxy handshake |
| `connect_ms` | Oras lamang ng pagkonekta sa TCP                    |
| `status`     | HTTP status code mula sa upstream                   |
| `error`      | Klase ng error kung nabigo ang kahilingan           |
| `timestamp`  | ISO 8601 UTC                                        |

### Pag-access sa Data

```bash
# Mga kamakailang kaganapan sa proxy
curl -H "Authorization: Bearer $OMNIROUTE_KEY" \
  "http://localhost:20128/api/usage/proxy-logs?limit=100"
```

Ang aktuwal na endpoint ay `/api/usage/proxy-logs` (tingnan ang `src/app/api/usage/proxy-logs/route.ts`). Sinusuportahan ng endpoint na ito ang:

- `GET /api/usage/proxy-logs` — kunin ang mga log ng proxy
- `DELETE /api/usage/proxy-logs` — burahin ang lahat ng log ng proxy

Kung kinakailangan, maaaring direktang i-query sa pamamagitan ng SQL ang pinagsama-samang mga istatistika mula sa table na `proxy_logs`. Maaaring mag-alok ang dashboard UI ng mga pinagsama-samang view.

### Mga Karaniwang Pattern

**Tukuyin ang isang pabago-bagong proxy** (salit-salitan sa pagitan ng tagumpay/pagkabigo):

```sql
SELECT proxy_url,
       COUNT(*) AS total,
       SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) AS errors,
       ROUND(100.0 * SUM(CASE WHEN status >= 500 THEN 1 ELSE 0 END) / COUNT(*), 1) AS error_pct
FROM proxy_logs
WHERE timestamp > datetime('now', '-1 hour')
GROUP BY proxy_url
HAVING error_pct > 5
ORDER BY error_pct DESC;
```

**Maghanap ng mababagal na proxy** (p95 latency > 2s):

```sql
WITH ranked AS (
  SELECT proxy_url, latency_ms,
         PERCENT_RANK() OVER (PARTITION BY proxy_url ORDER BY latency_ms) AS pct
  FROM proxy_logs
  WHERE timestamp > datetime('now', '-24 hour')
)
SELECT proxy_url, latency_ms
FROM ranked
WHERE pct >= 0.95
ORDER BY latency_ms DESC;
```

---

## Decision Tree para sa Estratehiya ng Rotation

Kapag maraming proxy ang nakatalaga sa isang saklaw, gumagamit ang OmniRoute ng **estratehiya ng rotation** upang piliin kung alin ang gagamitin para sa bawat kahilingan. Kino-configure ang estratehiya sa antas ng saklaw (pangkalahatan, bawat provider, bawat account, bawat combo).

### Mga Magagamit na Estratehiya

| Estratehiya         | Kailan gagamitin                                | Kapalit na konsiderasyon                                                            |
| ------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| `quality` (default) | Production na may magkakaibang kalidad ng proxy | Pinapaboran ang matataas ang rating; maaaring hindi magamit ang mabababa ang rating |
| `random`            | Pamamahagi ng load, privacy                     | Pantay na pamamahagi; hindi isinasaalang-alang ang mga signal ng kalidad            |
| `sequential`        | Pag-debug, deterministic na pagsubok            | Sunod-sunod na umiikot sa mga proxy; madaling unawain                               |

### Decision Tree

```
                    Mayroon ka bang quality score para sa iyong mga proxy?
                    │
        ┌───────────┴───────────┐
        │                       │
       OO                      HINDI
        │                       │
   Halos magkakapantay          │
   ba ang kalidad ng            │
   lahat ng proxy?              │
        │                       │
   ┌────┴────┐                  │
   │         │                  │
  OO       HINDI             Gamitin ang
   │         │              `random`
   │         │              (ang pantay na
   │         │              pamamahagi ay bumubuo
   │         │              ng data ng kalidad
   │         │              sa paglipas ng panahon)
   │         │
   │    Gamitin ang `quality`
   │    (pinakamainam para sa
   │    magkakaibang kalidad)
   │
Gamitin ang `random`
(ipamahagi ang load
nang pantay)
```

## Awtomatikong Pagbubukod ng Pagkabigo para sa Iyong Sariling Mga Proxies

Ang 1proxy marketplace pool ay nag-auto-degrade na sa mga nabigong proxy sa sarili nitong (tingnan [ang Proxy Quality Scores](#proxy-quality-scores) ). Para sa mga proxy** ikaw** idinagdag sa registry, ang background health scheduler (`src/lib/proxyHealth/scheduler.ts`) ay nagbibigay ng parehong gawi na "awtomatikong ibukod ang isang patay na miyembro mula sa chain," nang hindi tinatanggal ang anuman:

```bash
# .env — soft-disable a proxy after 3 consecutive failed probes, re-enable it
# automatically once it starts answering probes again.
PROXY_AUTO_DISABLE=true
PROXY_AUTO_REMOVE_AFTER=3
```

Paano ito umaangkop sa isang multi-proxy na chain:

1. Sinusuri ng scheduler ang bawat nakarehistrong proxy bawat `PROXY_HEALTH_INTERVAL_MS` (default na 10 min; minimum na 1 min).
2. Pagkatapos `PROXY_AUTO_REMOVE_AFTER` magkasunod** conclusive** mga pagkabigo (isang tunay na pagkabigo ng koneksyon — isang timeout o ang sariling target ng probe na 5xx ay hindi kailanman binibilang, tingnan [ang Proxy Health Checking](#proxy-health-checking-v3816) ), ang `status` ng proxy ay nakatakda sa `dead`.
3. `dead` ay isa sa mga status na ibinubukod ng alive-status filter na ginagamit ng pool/rotation resolution, kaya ang pag-ikot ng saklaw (round-robin / random / sticky / latency / session — tingnan ang [Rotation Strategy Decision Tree](#rotation-strategy-decision-tree) ) ay agad na huminto sa pagbibigay ng proxy na iyon sa mga bagong kahilingan. Walang ibang proxy sa pool ang apektado, at ang buong pool ay hindi kailanman tahimik na bumabalik sa direktang koneksyon — makita ang [4-Level Proxy System](#4-level-proxy-system) na fail-closed guard.
4. Patuloy na sinusuri ng scheduler ang mga `dead` proxy sa parehong pagitan. Ang susunod na matagumpay na probe ay nag-flip ng `status` pabalik sa `active` at ito ay muling pumasok sa rotation — na hindi kinakailangan ng manu-manong muling pagdaragdag.

Ito ay sadyang** mag-opt-in at hindi mapanira** : bilang default ang scheduler ay nagbibilang lamang at nagla-log ng mga pagkabigo (tingnan ang patakaran C sa `decision.ts`), at hindi kailanman tinatanggal `PROXY_AUTO_DISABLE` ang isang row — na para sa hiwalay, mas agresibong `PROXY_AUTO_REMOVE` flag. Kung parehong nakatakda sa `true`, mananalo ang `PROXY_AUTO_REMOVE` (ang isang proxy na malapit nang tanggalin ay walang silbi para sa isang soft-disable sa pagitan). Tingnan ang sanggunian ng [Environment Config](../reference/ENVIRONMENT.md) para sa buong listahan ng variable.

---

> 📖** Kaugnay na dokumentasyon:**
>
> - [User Guide](../guides/USER_GUIDE.md) — Pangkalahatang setup at configuration - [API Reference](../reference/API_REFERENCE.md) — Buong API documentation - [Environment Config](../reference/ENVIRONMENT.md) — Lahat ng environment variable
