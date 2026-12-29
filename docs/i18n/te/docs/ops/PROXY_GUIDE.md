# 🌐 OmniRoute Proxy Guide (తెలుగు)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/PROXY_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/PROXY_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/PROXY_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/PROXY_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/PROXY_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/PROXY_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/PROXY_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/PROXY_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/PROXY_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/PROXY_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/PROXY_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/PROXY_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/PROXY_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/PROXY_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/PROXY_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/PROXY_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/PROXY_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/PROXY_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/PROXY_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/PROXY_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/PROXY_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/PROXY_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/PROXY_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/PROXY_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/PROXY_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/PROXY_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/PROXY_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/PROXY_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/PROXY_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/PROXY_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/PROXY_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/PROXY_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/PROXY_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/PROXY_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/PROXY_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/PROXY_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/PROXY_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/PROXY_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/PROXY_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/PROXY_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/PROXY_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/PROXY_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/PROXY_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/PROXY_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/PROXY_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/PROXY_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/PROXY_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/PROXY_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/PROXY_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/PROXY_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/PROXY_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/PROXY_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/PROXY_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/PROXY_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/PROXY_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/PROXY_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/PROXY_GUIDE.md)

---

> **భౌగోళిక నిరోధాలను దాటవేయండి, మీ గుర్తింపును రక్షించుకోండి, ఎలాంటి proxy ద్వారానైనా AI ట్రాఫిక్ను రూట్ చేయండి — కాన్ఫిగరేషన్ సంక్లిష్టత ఏమాత్రం లేకుండా.**

OmniRoute, upstream AI provider ట్రాఫిక్ను HTTP, HTTPS లేదా SOCKS5 proxies ద్వారా రూట్ చేయడానికి మిమ్మల్ని అనుమతించే పూర్తి ఫీచర్లతో కూడిన proxy నిర్వహణ వ్యవస్థను కలిగి ఉంది. మీరు నిరోధిత ప్రాంతంలో ఉన్నా, IP rotation అవసరమైనా లేదా stealth fingerprinting కావాలనుకున్నా — ఈ మార్గదర్శిని అన్నింటినీ వివరిస్తుంది.

---

## విషయ సూచిక

- [Proxies ఎందుకు ఉపయోగించాలి?](#why-use-proxies)
- [ఆర్కిటెక్చర్ అవలోకనం](#architecture-overview)
- [4-స్థాయిల Proxy వ్యవస్థ](#4-level-proxy-system)
- [Proxy Registry (CRUD)](#proxy-registry-crud)
- [1proxy ఉచిత Marketplace](#1proxy-free-proxy-marketplace)
- [Proxy Rotation](#proxy-rotation)
- [గుర్తింపును నిరోధించడం & Stealth](#anti-detection--stealth)
- [Upstream Proxy మోడ్లు](#upstream-proxy-modes)
- [Dashboard UI](#dashboard-ui)
- [API సూచన](#api-reference)
- [Environment Variables](#environment-variables)
- [సమస్య పరిష్కారం](#troubleshooting)

---

## Proxies ఎందుకు ఉపయోగించాలి?

చాలా AI providers భౌగోళిక ప్రాంతం ఆధారంగా యాక్సెస్ను పరిమితం చేస్తాయి. **రష్యా, చైనా, ఇరాన్, క్యూబా, టర్కీ** మరియు ఇతర దేశాల్లోని developers ఈ క్రింది తరహా errorsను ఎదుర్కొంటారు:

```
unsupported_country_region_territory
```

నిరోధిత ప్రాంతాల వెలుపల కూడా proxies ఈ ప్రయోజనాల కోసం ఉపయోగపడతాయి:

| వినియోగ సందర్భం            | వివరణ                                                                  |
| -------------------------- | ---------------------------------------------------------------------- |
| **భౌగోళిక నిరోధాల దాటవేత** | నిరోధిత దేశాల నుంచి OpenAI, Anthropic, Codex, Copilotను యాక్సెస్ చేయడం |
| **IP rotation**            | Rate limitingను నివారించడానికి requestsను బహుళ IPల మధ్య పంపిణీ చేయడం   |
| **గోప్యత**                 | Upstream providers నుంచి మీ అసలు IPని దాచడం                            |
| **అనుగుణ్యత**              | నిర్దిష్ట అధికార పరిధుల ద్వారా ట్రాఫిక్ను రూట్ చేయడం                   |
| **పరీక్షించడం**            | వివిధ ప్రాంతాల నుంచి requestsను అనుకరించడం                             |

---

## ఆర్కిటెక్చర్ అవలోకనం

```
┌───────────────────────────────────────────────────────────────┐
│                       OmniRoute Server                        │
│                                                               │
│  ┌─────────────┐    ┌──────────────┐    ┌──────────────────┐  │
│  │ Proxy       │    │ Proxy        │    │ Proxy            │  │
│  │ Registry    │───▶│ Dispatcher   │───▶│ Fetch (undici)   │  │
│  │ (SQLite)    │    │ (cached)     │    │                  │  │
│  └─────────────┘    └──────────────┘    └────────┬─────────┘  │
│         ▲                                        │            │
│         │                                        ▼            │
│  ┌──────┴──────┐                        ┌──────────────────┐  │
│  │ 1proxy Sync │                        │ Upstream         │  │
│  │ (ఉచిత pool) │                        │ Provider API     │  │
│  └─────────────┘                        └──────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

### ముఖ్య భాగాలు

| భాగం                 | ఫైల్                                         | పాత్ర                                                           |
| -------------------- | -------------------------------------------- | --------------------------------------------------------------- |
| **Proxy Registry**   | `src/lib/db/proxies.ts`                      | Proxy entries మరియు scope assignments కోసం CRUD                 |
| **Proxy Dispatcher** | `open-sse/utils/proxyDispatcher.ts`          | Cachingతో `undici` ProxyAgent/SOCKS dispatchersను సృష్టిస్తుంది |
| **Proxy Fetch**      | `open-sse/utils/proxyFetch.ts`               | Proxy dispatcher injectionతో `fetch()`ను wrap చేస్తుంది         |
| **Settings Route**   | `src/app/api/settings/proxy/route.ts`        | పాత proxy config API (GET/PUT/DELETE)                           |
| **Management Route** | `src/app/api/v1/management/proxies/route.ts` | Registry CRUD API (GET/POST/PATCH/DELETE)                       |
| **1proxy DB**        | `src/lib/db/oneproxy.ts`                     | ఉచిత proxy marketplace persistence                              |

---

## కొత్త ఖాతాల కోసం డిఫాల్ట్ ప్రాక్సీ స్థితి

లో** సెట్టింగులు → ప్రాక్సీ → గ్లోబల్ కాన్ఫిగరేషన్** , ఉపయోగించండి** కొత్త కనెక్షన్ల కోసం డిఫాల్ట్గా ప్రాక్సీని ప్రారంభించండి** కొత్తగా జోడించిన ప్రొవైడర్ ఖాతాల ప్రారంభ ప్రాక్సీ స్థితిని ఎంచుకోవడానికి.

కొత్త సెట్టింగ్ కొత్తగా జోడించిన ప్రొవైడర్ ఖాతాల ప్రారంభ ప్రాక్సీ స్థితిని నియంత్రిస్తుంది. ఇది ఇప్పటికే ఉన్న ఖాతాలను మార్చదు లేదా గ్లోబల్ ప్రాక్సీ స్విచ్ని భర్తీ చేయదు. దీని ప్రారంభ విలువ మునుపటి ప్రవర్తనను సంరక్షిస్తుంది. డిఫాల్ట్గా డిజేబుల్ చేయబడిన ప్రాక్సీతో భవిష్యత్ ఖాతాలను సృష్టించడానికి దీన్ని ఒకసారి ఆఫ్ చేయండి.

ఇప్పటికే ఉన్న సెట్టింగ్ల API ద్వారా ప్రాధాన్యత `defaultNewConnectionProxyEnabled` గా నిల్వ చేయబడుతుంది. ఎప్పుడూ సేవ్ చేయనప్పుడు ఇది `true` కి డిఫాల్ట్ అవుతుంది. పునఃప్రారంభించకుండానే తదుపరి కొత్త ఖాతాలకు `false` సేవ్ చేయడం ప్రభావం చూపుతుంది. `POST /api/providers` ఐచ్ఛిక కఠినమైన బూలియన్ `proxyEnabled` ని అంగీకరిస్తుంది; సృష్టి డిఫాల్ట్ కంటే స్పష్టమైన `true` లేదా `false` ప్రాధాన్యతనిస్తుంది. డూప్లికేట్ ఖాతా లేదా OAuth రీకనెక్ట్ని మినహాయించడం ఆ ఖాతా యొక్క నిల్వ స్థితిని భద్రపరుస్తుంది. వ్యక్తిగత ఖాతాలను ఇప్పటికీ ప్రారంభించవచ్చు లేదా నిలిపివేయవచ్చు.

సెలెక్టివ్ ప్రొవైడర్ బదిలీలు కొత్త ఖాతాల కోసం డెస్టినేషన్ ఇన్స్టాలేషన్ డిఫాల్ట్ను ఉపయోగిస్తాయి మరియు ఇప్పటికే ఉన్న ఖాతాలను భర్తీ చేసేటప్పుడు గమ్యస్థాన విధానాన్ని భద్రపరుస్తాయి. ప్రాక్సీ టోగుల్స్ పోర్టబుల్ బదిలీ ఫీల్డ్లు కాదు. పూర్తి బ్యాకప్ పునరుద్ధరణ మరియు హిస్టారికల్ JSON/SQL మైగ్రేషన్ సేవ్ చేయబడిన ఖాతా విలువలు మరియు లెగసీ స్కీమా డిఫాల్ట్లతో సహా వాటి ప్రస్తుత పునరుద్ధరణ అర్థాలను కలిగి ఉంటాయి; పూర్తి సెట్టింగ్ల పునరుద్ధరణ కూడా ఈ ప్రాధాన్యతను పునరుద్ధరించగలదు.

ఈ ప్రాధాన్యత ప్రాక్సీని కేటాయించదు లేదా ఒకటి ఆరోగ్యంగా ఉందని లేదా ఉపయోగంలో ఉందని నిర్ధారించదు. వాస్తవ రూటింగ్ ఇప్పటికీ గ్లోబల్ ప్రాక్సీ స్విచ్ మరియు వర్తించే ప్రాక్సీ కాన్ఫిగరేషన్పై ఆధారపడి ఉంటుంది. నిరంతర ఖాతా లేకుండా సింథటిక్ ప్రొవైడర్లు, ఖాతా సృష్టికి ముందు OAuth ట్రాఫిక్, environment/system ప్రాక్సీలు మరియు బాహ్య బ్యాకెండ్ల నెట్వర్కింగ్ దాని పరిధికి వెలుపల ఉన్నాయి.

## 4-స్థాయి ప్రాక్సీ వ్యవస్థ

OmniRoute **నాలుగు స్వతంత్ర పరిధుల్లో** ప్రాక్సీ కాన్ఫిగరేషన్కు మద్దతు ఇస్తుంది, ఇవి ప్రాధాన్యత క్రమంలో పరిష్కరించబడతాయి:

```
ప్రాధాన్యత పరిష్కార క్రమం (అత్యధికం → అత్యల్పం):

  1. 🔵 ఖాతా/కనెక్షన్ ప్రాక్సీ  →  ప్రతి API కీ / OAuth కనెక్షన్కు
  2. 🟡 ప్రొవైడర్ ప్రాక్సీ       →  ప్రతి ప్రొవైడర్కు (ఉదా., మొత్తం OpenAI ట్రాఫిక్)
  3. 🟠 కాంబో ప్రాక్సీ          →  ప్రతి కాంబో/రూటింగ్ కాన్ఫిగరేషన్కు
  4. 🟢 గ్లోబల్ ప్రాక్సీ        →  మొత్తం ట్రాఫిక్, అన్ని ప్రొవైడర్లు
```

### పరిష్కారం ఎలా పనిచేస్తుంది

OmniRoute అప్స్ట్రీమ్ ప్రొవైడర్కు అభ్యర్థనను పంపినప్పుడు, అది `resolveProxyForConnectionFromRegistry()`ను కాల్ చేస్తుంది, ఇది ప్రతి స్థాయిని క్రమంగా తనిఖీ చేస్తుంది:

1. **ఖాతా-స్థాయి** — ఈ నిర్దిష్ట కనెక్షన్ IDకి ప్రాక్సీ కేటాయించబడిందా?
2. **ప్రొవైడర్-స్థాయి** — ఈ ప్రొవైడర్కు (ఉదా., `openai`) ప్రాక్సీ కేటాయించబడిందా?
3. **గ్లోబల్-స్థాయి** — గ్లోబల్ ప్రాక్సీ కాన్ఫిగర్ చేయబడిందా?
4. **ప్రాక్సీ లేదు** — ప్రొవైడర్కు ప్రత్యక్ష కనెక్షన్.

మొదట సరిపోలినది ఉపయోగించబడుతుంది. అంటే, మీరు గ్లోబల్ ప్రాక్సీని ఫాల్బ్యాక్గా సెట్ చేసి, నిర్దిష్ట ప్రొవైడర్లు లేదా కనెక్షన్ల కోసం దాన్ని ఓవర్రైడ్ చేయవచ్చు.

### ఏవి ప్రాక్సీ చేయబడతాయి

| ట్రాఫిక్ రకం          | ప్రాక్సీ చేయబడుతుందా? | గమనికలు                                                  |
| --------------------- | --------------------- | -------------------------------------------------------- |
| చాట్ కంప్లీషన్లు      | ✅                    | అన్ని `/v1/chat/completions` అభ్యర్థనలు                  |
| ఎంబెడింగ్లు           | ✅                    | `/v1/embeddings`                                         |
| ఇమేజ్ జనరేషన్         | ✅                    | `/v1/images/generations`                                 |
| ఆడియో (TTS/STT)       | ✅                    | `/v1/audio/*`                                            |
| OAuth టోకెన్ మార్పిడి | ✅                    | `unsupported_country_region_territory`ను పరిష్కరిస్తుంది |
| కనెక్షన్ పరీక్షలు     | ✅                    | "కనెక్షన్ను పరీక్షించండి" బటన్ ప్రాక్సీని ఉపయోగిస్తుంది  |
| టోకెన్ రిఫ్రెష్       | ✅                    | బ్యాక్గ్రౌండ్ OAuth పునరుద్ధరణ                           |
| మోడల్ సింక్           | ✅                    | మోడల్ జాబితా మరియు అన్వేషణ                               |

---

## ప్రాక్సీ రిజిస్ట్రీ (CRUD)

ప్రాక్సీ రిజిస్ట్రీ అనేది మీ అన్ని ప్రాక్సీలను నిల్వ చేసే SQLite టేబుల్ (`proxy_registry`). ప్రతి ప్రాక్సీ కలిగి ఉంది:

| ఫీల్డ్     | టైప్ చేయండి | వివరణ                                                             |
| ---------- | ----------- | ----------------------------------------------------------------- |
| `id`       | UUID        | ప్రత్యేక ఐడెంటిఫైయర్                                              |
| `name`     | స్ట్రింగ్   | మానవులు చదవగలిగే లేబుల్                                           |
| `type`     | స్ట్రింగ్   | ప్రోటోకాల్: `http`, `https`, `socks5`                             |
| `host`     | స్ట్రింగ్   | ప్రాక్సీ హోస్ట్ పేరు లేదా IP                                      |
| `port`     | పూర్ణాంకం   | పోర్ట్ సంఖ్య                                                      |
| `username` | స్ట్రింగ్   | ప్రామాణీకరణ వినియోగదారు పేరు (విశ్రాంతి సమయంలో గుప్తీకరించబడింది) |
| `password` | స్ట్రింగ్   | ప్రామాణీకరణ పాస్వర్డ్ (విశ్రాంతి సమయంలో గుప్తీకరించబడింది)        |
| `region`   | స్ట్రింగ్   | భౌగోళిక ప్రాంత లేబుల్                                             |
| `notes`    | స్ట్రింగ్   | ఉచిత-వచన గమనికలు                                                  |
| `status`   | స్ట్రింగ్   | `active` లేదా `inactive`                                          |
| `source`   | స్ట్రింగ్   | `manual` లేదా `oneproxy`                                          |

### ప్రాక్సీని సృష్టిస్తోంది

**డాష్బోర్డ్ ద్వారా:**

1. వెళ్ళండి** సెట్టింగులు → ప్రాక్సీ**
2. క్లిక్ చేయండి** ప్రాక్సీని జోడించండి**
3. రకం, హోస్ట్, పోర్ట్ మరియు ఐచ్ఛిక ప్రామాణీకరణ ఆధారాలను పూరించండి
4. సేవ్ చేయండి

**API ద్వారా:**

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

### ప్రాక్సీని నవీకరిస్తోంది

```bash
curl -X PATCH http://localhost:20128/api/v1/management/proxies \
  -H "Content-Type: application/json" \
  -d '{
    "id": "proxy-uuid-here",
    "host": "new-proxy.example.com",
    "port": 9090
  }'
```

HTTP, HTTPS మరియు SOCKS5 కోసం, నిల్వ చేసిన ఆధారాలను ఉంచడానికి `username` మరియు `password` వదిలివేయండి. స్పష్టమైన ఖాళీ స్ట్రింగ్ ఆ ఫీల్డ్ను క్లియర్ చేస్తుంది.

### రిలేను సవరించడం

Cloudflare, Vercel మరియు Deno కోసం, అదే రిలే కోసం హోస్ట్ను విశ్వసనీయ ముగింపు పాయింట్కి మాత్రమే మార్చండి. OmniRoute ఆ రిలే యొక్క క్రెడెన్షియల్ను కాన్ఫిగర్ చేసిన హోస్ట్కి పంపుతుంది. సాధారణ సవరణలు దాని గుప్తీకరించిన ప్రాతినిధ్యంతో సహా దానిని సంరక్షిస్తాయి. డ్యాష్బోర్డ్ ఆపరేటర్ నోట్లను విడిగా ఎడిట్ చేస్తుంది. ఖాళీ లేదా శూన్య గమనికలు ఆ వచనాన్ని మాత్రమే క్లియర్ చేస్తాయి. 1,000-అక్షరాల పరిమితి ఏదైనా ప్రైవేట్ మెటాడేటాను కలిగి ఉంటుంది. బ్యాకెండ్లను మార్చడానికి, ప్రత్యేక ఎంట్రీని సృష్టించండి.

### ప్రాక్సీని తొలగిస్తోంది

```bash
# Fails if proxy is assigned to any scope
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid"

# Force delete (removes assignments too)
curl -X DELETE "http://localhost:20128/api/v1/management/proxies?id=proxy-uuid&force=1"
```

### లిస్టింగ్ ప్రాక్సీలు

```bash
curl "http://localhost:20128/api/v1/management/proxies?limit=50&offset=0"
```

### స్కోప్లకు ప్రాక్సీలను కేటాయించడం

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

### ఎఫెక్టివ్ ప్రాక్సీని పరిష్కరిస్తోంది

ఇచ్చిన కనెక్షన్ కోసం ఏ ప్రాక్సీ ఉపయోగించబడుతుందో తనిఖీ చేయండి:

```bash
curl "http://localhost:20128/api/settings/proxy?resolve=connection-uuid"
```

పరిష్కరించబడిన ప్రాక్సీని దాని స్థాయి (`account`, `provider`, లేదా `global`) మరియు మూలంతో అందిస్తుంది.

### బల్క్ అసైన్మెంట్

ఒకేసారి బహుళ ప్రొవైడర్లు లేదా కనెక్షన్లకు ఒక ప్రాక్సీని కేటాయించండి:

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

ప్రాక్సీలు చేర్చబడ్డాయి**Backup/Restore** వ్యవస్థ. మీరు మీ OmniRoute కాన్ఫిగరేషన్ను ఎగుమతి చేసినప్పుడు:

1. వెళ్ళండి** డాష్బోర్డ్ → సెట్టింగ్లు → బ్యాకప్**
2. క్లిక్ చేయండి** ఎగుమతి చేయండి** — ప్రాక్సీ రిజిస్ట్రీ మరియు అసైన్మెంట్లు చేర్చబడ్డాయి
3. పునరుద్ధరించడానికి, క్లిక్ చేయండి** దిగుమతి** మరియు బ్యాకప్ ఫైల్ను అప్లోడ్ చేయండి

ప్రాక్సీ రిజిస్ట్రీ కూడా మద్దతు ఇస్తుంది** హోస్ట్+ పోర్ట్ ద్వారా అప్సర్ట్** — మీరు ఇప్పటికే ఉన్న ప్రాక్సీని (అదే హోస్ట్ మరియు పోర్ట్) దిగుమతి చేసుకుంటే, అది నకిలీని సృష్టించే బదులు నవీకరించబడుతుంది.

### లెగసీ మైగ్రేషన్

మీరు పాత వెర్షన్ (ప్రీ-రిజిస్ట్రీ)లో ప్రాక్సీలను కాన్ఫిగర్ చేసినట్లయితే, OmniRoute వాటిని స్వయంచాలకంగా మైగ్రేట్ చేస్తుంది:

```
Legacy key_value store → proxy_registry + proxy_assignments
```

అప్గ్రేడ్ చేసిన తర్వాత మొదటి స్టార్టప్లో ఇది ఒకసారి జరుగుతుంది. మళ్లీ అమలు చేయడానికి `migrateLegacyProxyConfigToRegistry({ force: true })` ఉపయోగించండి.

---

## 1ప్రాక్సీ ఉచిత ప్రాక్సీ మార్కెట్ప్లేస్

> 🆕** [@oyi77](https://github.com/oyi77) ద్వారా అందించబడింది** — PR [#1847](https://github.com/cheaper-inference/OmniRoute/pull/1847) (ఇష్యూ [#1788](https://github.com/cheaper-inference/OmniRoute/issues/1788) )

OmniRoute తో కలిసిపోతుంది** [1ప్రాక్సీ](https://1proxy-api.aitradepulse.com)** యాక్సెస్ అందించడానికి కమ్యూనిటీ వేదిక** వందల కొద్దీ ఉచిత, ధృవీకరించబడిన ప్రాక్సీలు** ప్రపంచం నలుమూలల నుండి. సొంత ప్రాక్సీ మౌలిక సదుపాయాలు లేని వినియోగదారులకు ఇది సరైనది.

### ఇది ఎలా పనిచేస్తుంది

```
┌─────────────┐     Sync      ┌─────────────────┐    Rotate     ┌──────────┐
│  1proxy API │ ────────────▶ │  proxy_registry  │ ────────────▶ │ Provider │
│  (external) │   up to 500   │  source=oneproxy │  by quality   │   API    │
└─────────────┘    proxies    └─────────────────┘               └──────────┘
```

1. **సమకాలీకరించు** — OmniRoute 1proxy API నుండి ధృవీకరించబడిన ప్రాక్సీలను పొందుతుంది
2. **స్టోర్** — ప్రాక్సీలు అదే `proxy_registry` పట్టికలో `source = 'oneproxy'` తో సేవ్ చేయబడతాయి
3. **ఫిల్టర్ చేయండి** — ప్రోటోకాల్, దేశం, నాణ్యత స్కోర్ ద్వారా ఫిల్టర్ చేయండి
4. **తిప్పండి** — నాణ్యత, యాదృచ్ఛిక లేదా సీక్వెన్షియల్ వ్యూహాలను ఉపయోగించి ఉత్తమ ప్రాక్సీని ఎంచుకోండి
5. **ఆటో-డిగ్రేడ్** — విఫలమైన ప్రాక్సీలు వాటి నాణ్యత స్కోర్ను తగ్గించాయి; దిగువ థ్రెషోల్డ్ → నిష్క్రియంగా గుర్తించబడింది

### ప్రాక్సీలను సమకాలీకరిస్తోంది

**డాష్బోర్డ్ ద్వారా:**

1. వెళ్ళండి** సెట్టింగులు → 1ప్రాక్సీ** ట్యాబ్
2. క్లిక్ చేయండి** "ఇప్పుడే సమకాలీకరించు"**
3. గణాంకాలను వీక్షించండి: మొత్తం ప్రాక్సీలు, సక్రియ గణన, సగటు నాణ్యత, దేశ-దేశాల విభజన

**API ద్వారా:**

```bash
# Trigger sync
curl -X POST http://localhost:20128/api/settings/oneproxy \
  -H "Content-Type: application/json" \
  -d '{}'

# Response:
# { "success": true, "added": 127, "updated": 45, "failed": 2, "total": 172 }
```

### ఫిల్టరింగ్ ప్రాక్సీలు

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

### ప్రాక్సీ నాణ్యత స్కోర్లు

ప్రతి 1ప్రాక్సీ ప్రాక్సీ మెటాడేటాతో వస్తుంది:

| ఫీల్డ్          | వివరణ                                    |
| --------------- | ---------------------------------------- |
| `qualityScore`  | 1ప్రాక్సీ ధ్రువీకరణ నుండి 0-100 రేటింగ్  |
| `latencyMs`     | నెట్వర్క్ జాప్యాన్ని కొలుస్తారు          |
| `anonymity`     | `transparent`, `anonymous`, లేదా `elite` |
| `googleAccess`  | ప్రాక్సీ Google సేవలను యాక్సెస్ చేయగలదా  |
| `countryCode`   | రెండు అక్షరాల ISO దేశం కోడ్              |
| `lastValidated` | చివరి ధ్రువీకరణ సమయముద్ర                 |

నాణ్యత స్కోర్లు డైనమిక్గా సర్దుబాటు చేయబడ్డాయి:

- **విఫలమైన అభ్యర్థనలు** స్కోరును 10 పాయింట్లు తగ్గించండి
- **స్కోరు ≤ 10కి పడిపోతుంది** → ప్రాక్సీ `inactive` గుర్తు పెట్టబడింది
- నిష్క్రియ ప్రాక్సీలు భ్రమణం నుండి మినహాయించబడ్డాయి

### భ్రమణ వ్యూహాలు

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

### సర్క్యూట్ బ్రేకర్

1ప్రాక్సీ సమకాలీకరణలో అంతర్నిర్మిత సర్క్యూట్ బ్రేకర్ ఉంది:

- తర్వాత** 5 వరుస సమకాలీకరణ వైఫల్యాలు** , తదుపరి సమకాలీకరణ ప్రయత్నాలు బ్లాక్ చేయబడ్డాయి
- దీనితో రీసెట్ చేయండి: `resetOneproxyCircuitBreaker()` లేదా సర్వర్ని పునఃప్రారంభించండి
- `GET /api/settings/oneproxy?action=status` వద్ద సమకాలీకరణ స్థితి అందుబాటులో ఉంది

### 1ప్రాక్సీ ప్రాక్సీలను క్లియర్ చేస్తోంది

```bash
# Delete a single 1proxy proxy
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?id=proxy-uuid"

# Clear ALL 1proxy proxies (manual proxies are untouched)
curl -X DELETE "http://localhost:20128/api/settings/oneproxy?clearAll=1"
```

---

## గుర్తింపును తప్పించడం & స్టెల్త్

OmniRoute ట్రాఫిక్ను కేవలం ప్రాక్సీ ద్వారా రూట్ చేయడమే కాదు — ఆ ట్రాఫిక్ చట్టబద్ధమైనదిగా కనిపించేలా చేస్తుంది:

### TLS ఫింగర్ప్రింట్ స్పూఫింగ్

బ్రౌజర్ తరహా TLS ఫింగర్ప్రింట్లను రూపొందించడానికి `wreq-js`ను ఉపయోగిస్తుంది, తద్వారా బ్రౌజర్ కాని TLS హ్యాండ్షేక్లను గుర్తించే బాట్ డిటెక్షన్ సిస్టమ్లను దాటవేస్తుంది.

### CLI ఫింగర్ప్రింట్ మ్యాచింగ్

**CLI ఫింగర్ప్రింట్ టాగుల్** (`Settings → Security`) స్థానిక CLI బైనరీల (Claude Code, Codex మొదలైనవి) ఖచ్చితమైన సిగ్నేచర్తో సరిపోలేలా HTTP హెడర్లు మరియు JSON బాడీ ఫీల్డ్ల క్రమాన్ని మారుస్తుంది. ఇది ప్రాక్సీకి **అదనంగా** పనిచేస్తుంది:

```
మీ IP (బ్లాక్ చేయబడింది) → ప్రాక్సీ IP (US) → ప్రొవైడర్ API
                            + TLS స్పూఫ్
                            + CLI ఫింగర్ప్రింట్
```

మీకు ఏకకాలంలో **IP మాస్కింగ్** మరియు **రిక్వెస్ట్ ప్రామాణికత** రెండూ లభిస్తాయి.

### ప్రాక్సీ IP పరిరక్షణ

డ్యాష్బోర్డ్లోని రంగు-కోడింగ్ చేసిన బ్యాడ్జ్లు ఏ ప్రాక్సీ స్థాయి సక్రియంగా ఉందో చూపిస్తాయి:

| బ్యాడ్జ్ | స్థాయి    | అర్థం                                             |
| -------- | --------- | ------------------------------------------------- |
| 🟢       | గ్లోబల్   | ట్రాఫిక్ మొత్తం ఈ ప్రాక్సీ ద్వారా వెళ్తుంది       |
| 🟡       | ప్రొవైడర్ | ఈ ప్రొవైడర్ ట్రాఫిక్ మాత్రమే ప్రాక్సీ చేయబడుతుంది |
| 🔵       | కనెక్షన్  | ఈ నిర్దిష్ట కీ/ఖాతా ఈ ప్రాక్సీని ఉపయోగిస్తుంది    |

ధృవీకరణ కోసం పరిష్కరించబడిన ప్రాక్సీ IPని కూడా బ్యాడ్జ్ చూపిస్తుంది.

---

## అప్స్ట్రీమ్ ప్రాక్సీ మోడ్లు

CLIProxyAPI నమూనాను ఉపయోగించే ప్రొవైడర్ల కోసం, OmniRoute మూడు అప్స్ట్రీమ్ ప్రాక్సీ మోడ్లకు మద్దతు ఇస్తుంది:

| మోడ్          | వివరణ                                                                     |
| ------------- | ------------------------------------------------------------------------- |
| `native`      | OmniRoute ప్రాక్సీ రూటింగ్ను నేరుగా నిర్వహిస్తుంది (డిఫాల్ట్)             |
| `cliproxyapi` | బాహ్య CLIProxyAPI ఇన్స్టాన్స్కు అప్పగిస్తుంది                             |
| `fallback`    | మొదట స్థానిక విధానాన్ని ప్రయత్నించి, విఫలమైతే CLIProxyAPIని ఉపయోగిస్తుంది |

ప్రతి ప్రొవైడర్కు విడిగా కాన్ఫిగర్ చేయండి:

```bash
curl -X PUT "http://localhost:20128/api/upstream-proxy/openai" \
  -H "Content-Type: application/json" \
  -d '{"mode": "native", "enabled": true}'
```

---

## డ్యాష్బోర్డ్ UI

### Settings → Proxy ట్యాబ్

- **గ్లోబల్ ప్రాక్సీ** కాన్ఫిగరేషన్ (ట్రాఫిక్ మొత్తానికి ఒకసారి సెట్ చేయండి)
- **ప్రతి ప్రొవైడర్కు ప్రాక్సీ** ఓవర్రైడ్లు
- **ప్రతి కనెక్షన్కు ప్రాక్సీ** కేటాయింపులు
- కాన్ఫిగర్ చేసిన ప్రాక్సీ ద్వారా **కనెక్షన్ పరీక్ష**
- సక్రియ ప్రాక్సీ స్థాయిని చూపించే **రంగు-కోడింగ్ చేసిన బ్యాడ్జ్లు**

### Settings → 1proxy ట్యాబ్

- ఉచిత ప్రాక్సీలను పొందడానికి **ఇప్పుడే సింక్ చేయండి** బటన్
- **గణాంకాల కార్డ్లు**: మొత్తం, సక్రియమైనవి, సగటు నాణ్యత, చివరి సింక్
- **ఫిల్టర్లు**: ప్రోటోకాల్, దేశ కోడ్, కనిష్ఠ నాణ్యత
- హోస్ట్, ప్రోటోకాల్, దేశం, నాణ్యత స్కోర్, లేటెన్సీ, అనామకత్వం, Google యాక్సెస్తో కూడిన **ప్రాక్సీ పట్టిక**
- విజయాలు/వైఫల్యాల ట్రాకింగ్ మరియు వరుస వైఫల్యాల సంఖ్యతో కూడిన **సింక్ స్థితి** ప్యానెల్
- అన్ని 1proxy ఎంట్రీలను తొలగించడానికి **అన్నింటినీ క్లియర్ చేయండి**

---

## API రిఫరెన్స్

### ప్రాక్సీ సెట్టింగ్ల API

| మెథడ్    | ఎండ్పాయింట్                                    | వివరణ                                 |
| -------- | ---------------------------------------------- | ------------------------------------- |
| `GET`    | `/api/settings/proxy`                          | పూర్తి ప్రాక్సీ కాన్ఫిగ్ను పొందండి    |
| `GET`    | `/api/settings/proxy?level=global`             | గ్లోబల్ ప్రాక్సీని పొందండి            |
| `GET`    | `/api/settings/proxy?level=provider&id=openai` | ప్రొవైడర్ ప్రాక్సీని పొందండి          |
| `GET`    | `/api/settings/proxy?resolve=connectionId`     | ప్రభావవంతమైన ప్రాక్సీని పరిష్కరించండి |
| `PUT`    | `/api/settings/proxy`                          | ప్రాక్సీ కాన్ఫిగ్ను నవీకరించండి       |
| `DELETE` | `/api/settings/proxy?level=provider&id=openai` | స్థాయిలోని ప్రాక్సీని తొలగించండి      |

### ప్రాక్సీ రిజిస్ట్రీ API

| మెథడ్    | ఎండ్పాయింట్                                       | వివరణ                           |
| -------- | ------------------------------------------------- | ------------------------------- |
| `GET`    | `/api/v1/management/proxies`                      | అన్ని ప్రాక్సీలను జాబితా చేయండి |
| `GET`    | `/api/v1/management/proxies?id=uuid`              | ID ద్వారా ప్రాక్సీని పొందండి    |
| `GET`    | `/api/v1/management/proxies?id=uuid&where_used=1` | ప్రాక్సీ కేటాయింపులను పొందండి   |
| `POST`   | `/api/v1/management/proxies`                      | ప్రాక్సీని సృష్టించండి          |
| `PATCH`  | `/api/v1/management/proxies`                      | ప్రాక్సీని నవీకరించండి          |
| `DELETE` | `/api/v1/management/proxies?id=uuid`              | ప్రాక్సీని తొలగించండి           |
| `DELETE` | `/api/v1/management/proxies?id=uuid&force=1`      | బలవంతంగా తొలగించండి             |
| `POST`   | `/api/v1/management/proxies/bulk-assign`          | సమూహంగా కేటాయించండి             |
| `GET`    | `/api/v1/management/proxies/assignments`          | కేటాయింపులను జాబితా చేయండి      |
| `GET`    | `/api/v1/management/proxies/health`               | ప్రాక్సీ ఆరోగ్య గణాంకాలు        |

### టన్నెల్స్ API

ప్రాక్సీ ద్వారా అవుట్బౌండ్ ట్రాఫిక్ను రూట్ చేయడానికి బదులుగా, మీ OmniRoute ఇన్స్టాన్స్ను పబ్లిక్ ఇంటర్నెట్కు (Cloudflare/ngrok/Tailscale) అందుబాటులో ఉంచడం గురించి తెలుసుకోవడానికి [TUNNELS_GUIDE.md](./TUNNELS_GUIDE.md) చూడండి. టన్నెల్ REST API `/api/tunnels/{cloudflared,ngrok,tailscale}/*` కింద ఉంటుంది మరియు పైన డాక్యుమెంట్ చేసిన అవుట్బౌండ్ ప్రాక్సీ చైన్కు స్వతంత్రంగా పనిచేస్తుంది.

### 1proxy API

| మెథడ్    | ఎండ్పాయింట్                            | వివరణ                             |
| -------- | -------------------------------------- | --------------------------------- |
| `GET`    | `/api/settings/oneproxy`               | 1proxy ప్రాక్సీలను జాబితా చేయండి  |
| `GET`    | `/api/settings/oneproxy?action=stats`  | గణాంకాలు + సింక్ స్థితిని పొందండి |
| `GET`    | `/api/settings/oneproxy?action=status` | సింక్ స్థితిని మాత్రమే పొందండి    |
| `POST`   | `/api/settings/oneproxy`               | సింక్ను ప్రారంభించండి             |
| `POST`   | `/api/settings/oneproxy/rotate`        | తదుపరి ప్రాక్సీకి మార్చండి        |
| `DELETE` | `/api/settings/oneproxy?id=uuid`       | ఒకదాన్ని తొలగించండి               |
| `DELETE` | `/api/settings/oneproxy?clearAll=1`    | అన్నింటినీ క్లియర్ చేయండి         |

### అప్స్ట్రీమ్ ప్రాక్సీ API

| మెథడ్    | ఎండ్పాయింట్                       | వివరణ                                      |
| -------- | --------------------------------- | ------------------------------------------ |
| `GET`    | `/api/upstream-proxy/:providerId` | అప్స్ట్రీమ్ ప్రాక్సీ కాన్ఫిగ్ను పొందండి    |
| `PUT`    | `/api/upstream-proxy/:providerId` | అప్స్ట్రీమ్ ప్రాక్సీ మోడ్ను సెట్ చేయండి    |
| `DELETE` | `/api/upstream-proxy/:providerId` | అప్స్ట్రీమ్ ప్రాక్సీ కాన్ఫిగ్ను తొలగించండి |

---

## పర్యావరణ వేరియబుల్స్

| వేరియబుల్             | డిఫాల్ట్ | వివరణ                                                                     |
| --------------------- | -------- | ------------------------------------------------------------------------- |
| `ENABLE_SOCKS5_PROXY` | `true`   | SOCKS5 ప్రాక్సీ మద్దతును ప్రారంభించండి (`.env.example`లో డిఫాల్ట్ `true`) |

---

## సమస్యల పరిష్కారం

### "SOCKS5 ప్రాక్సీ నిలిపివేయబడింది"

మీ `.env` ఫైల్లో `ENABLE_SOCKS5_PROXY=true`గా సెట్ చేసి, పునఃప్రారంభించండి.

### ప్రాక్సీ ద్వారా "socket hang up" లోపాలు

నిష్క్రియ కనెక్షన్లను తొలగించే చౌక ప్రాక్సీలతో ఇది సాధారణమే. OmniRoute ఇప్పటికే దీన్ని కింది విధంగా నిర్వహిస్తుంది:

- ప్రాక్సీ కనెక్షన్లపై keep-aliveను నిలిపివేయడం (`keepAliveTimeout: 1`)
- పైప్లైనింగ్ను నిలిపివేయడం (`pipelining: 0`)
- పునరావృత హ్యాండ్షేక్లను నివారించడానికి డిస్పాచర్లను క్యాష్ చేయడం

ఇది కొనసాగితే, వేరే ప్రాక్సీని ప్రయత్నించండి లేదా 1proxy రొటేషన్ ఫీచర్ను ఉపయోగించండి.

### OAuth సమయంలో "unsupported_country_region_territory"

OAuth ఫ్లోను ప్రారంభించడానికి **ముందే** ప్రాక్సీ కాన్ఫిగర్ చేయబడిందని నిర్ధారించుకోండి. OmniRoute, OAuth టోకెన్ మార్పిడిని కాన్ఫిగర్ చేసిన ప్రాక్సీ ద్వారా రూట్ చేస్తుంది. ముందుగా గ్లోబల్ లేదా ప్రొవైడర్-స్థాయి ప్రాక్సీని సెట్ చేసి, ఆ తర్వాత కనెక్ట్ చేయండి.

### ప్రాక్సీ ఉపయోగించబడటం లేదు

రిజల్యూషన్ క్రమాన్ని తనిఖీ చేయండి:

1. `GET /api/settings/proxy?resolve=your-connection-id`తో ధృవీకరించండి
2. ప్రాక్సీ `status`, `active`గా ఉందో తనిఖీ చేయండి (`inactive`గా కాకుండా)
3. ప్రాక్సీ అసైన్మెంట్ స్కోప్ మీ కనెక్షన్తో సరిపోలుతుందని నిర్ధారించుకోండి

### 1proxy సింక్ విఫలమవుతోంది

సింక్ స్థితిని తనిఖీ చేయండి:

```bash
curl "http://localhost:20128/api/settings/oneproxy?action=status"
```

`consecutiveFailures >= 5` అయితే, సర్క్యూట్ బ్రేకర్ ట్రిప్ అయింది. రీసెట్ చేయడానికి సర్వర్ను పునఃప్రారంభించండి లేదా మాన్యువల్ రీసెట్ కోసం వేచి ఉండండి.

---

## డేటాబేస్ స్కీమా

### `proxy_registry` పట్టిక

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
  source TEXT NOT NULL DEFAULT 'manual',    -- 'manual' లేదా 'oneproxy'
  quality_score INTEGER,                     -- 0-100 (1proxy మాత్రమే)
  latency_ms INTEGER,                        -- మిల్లీసెకన్లు (1proxy మాత్రమే)
  anonymity TEXT,                            -- పారదర్శక/అజ్ఞాత/ఎలైట్
  google_access INTEGER DEFAULT 0,           -- Googleను యాక్సెస్ చేయగలదా? (1proxy)
  last_validated TEXT,                       -- ISO టైమ్స్టాంప్ (1proxy)
  country_code TEXT,                         -- ISO 2-అక్షరాల కోడ్ (1proxy)
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
```

### `proxy_assignments` పట్టిక

```sql
CREATE TABLE proxy_assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proxy_id TEXT NOT NULL REFERENCES proxy_registry(id),
  scope TEXT NOT NULL,        -- 'global', 'provider', 'account', 'combo'
  scope_id TEXT,              -- ప్రొవైడర్ ID, కనెక్షన్ ID లేదా కాంబో ID
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(scope, scope_id)
);
```

---

## ప్రాక్సీ ఆరోగ్య తనిఖీ (v3.8.16+)

OmniRoute యొక్క **ప్రాక్సీ ఫాస్ట్-ఫెయిల్** మెకానిజం (`src/lib/proxyHealth.ts`) శీఘ్ర TCP కనెక్షన్ తనిఖీ ద్వారా పనిచేయని ప్రాక్సీలను <2sలో గుర్తించి, ప్రతి అభ్యర్థనపై అదనపు భారం పడకుండా ఉండేందుకు **ఫలితాన్ని క్యాష్ చేస్తుంది**.

### ఇది ఎలా పనిచేస్తుంది

```
అభ్యర్థన ──▶ ProxyHealthCache.get(url)
             │
             ├─ క్యాష్ హిట్ + తాజాదా?  ──▶ క్యాష్ చేసిన స్థితిని తిరిగి ఇవ్వండి
             │
             └─ క్యాష్ మిస్ / పాతదా?  ──▶ host:portకు TCP కనెక్ట్ చేయండి
                                          (గడువు: FAST_FAIL_TIMEOUT_MS)
                                          ──▶ HEALTH_CACHE_TTL_MS వరకు క్యాష్ చేయండి
                                          ──▶ ఫలితాన్ని తిరిగి ఇవ్వండి
```

ఇది లేకపోతే, పనిచేయని ప్రాక్సీ విఫలమయ్యే ముందు ప్రతి అభ్యర్థనను పూర్తి `PROXY_TIMEOUT_MS` సమయం (డిఫాల్ట్ 30s) వరకు బ్లాక్ చేస్తుంది.

### సర్దుబాటు చేయగల పర్యావరణ వేరియబుల్స్

| వేరియబుల్                    | డిఫాల్ట్ | ఉద్దేశం                                 |
| ---------------------------- | -------- | --------------------------------------- |
| `PROXY_FAST_FAIL_TIMEOUT_MS` | `2000`   | ప్రతి ఆరోగ్య తనిఖీకి TCP కనెక్షన్ గడువు |
| `PROXY_HEALTH_CACHE_TTL_MS`  | `30000`  | ఆరోగ్య ఫలితాన్ని ఎంతసేపు క్యాష్ చేయాలి  |

**సిఫార్సు చేసిన విలువలు:**

| సందర్భం                       | ఫాస్ట్-ఫెయిల్ గడువు | క్యాష్ TTL | కారణం                                                                               |
| ----------------------------- | ------------------- | ---------- | ----------------------------------------------------------------------------------- |
| అధిక-త్రూపుట్ API గేట్వే      | 1500ms              | 60000ms    | దూకుడైన ఫెయిల్-ఫాస్ట్, తనిఖీలను తగ్గించడానికి ఎక్కువసేపు క్యాష్                     |
| భౌగోళికంగా విస్తరించిన నోడ్లు | 3000ms              | 15000ms    | నెమ్మది నెట్వర్క్లకు ఎక్కువ సమయం అవసరం; వేగవంతమైన ఫెయిల్ఓవర్ కోసం తక్కువసేపు క్యాష్ |
| డెవలప్మెంట్ / టెస్టింగ్       | 1000ms              | 10000ms    | స్థానిక ప్రాక్సీలపై వేగవంతమైన పునరావృత పరీక్ష                                       |
| స్టెల్త్ / యాంటీ-డిటెక్షన్    | 2500ms              | 45000ms    | రేట్ పరిమితులను ట్రిగ్గర్ చేయగల వేగవంతమైన ప్రోబింగ్ను నివారించడం                    |

### ప్రాక్సీ ఆరోగ్యాన్ని పరిశీలించడం

```ts
import { getAllProxyHealthStatuses, invalidateProxyHealth } from "omniroute/proxyHealth";

const statuses = getAllProxyHealthStatuses();
for (const s of statuses) {
  console.log(`${s.proxyUrl} → healthy=${s.healthy}, stale=${s.stale}`);
}

// నిర్దిష్ట ప్రాక్సీని బలవంతంగా మళ్లీ తనిఖీ చేయండి
invalidateProxyHealth("http://user:pass@203.0.113.7:8080");
```

క్యాష్ ఎంట్రీ `HEALTH_CACHE_TTL_MS`ను దాటినప్పుడు `stale` ఫ్లాగ్ `true`గా ఉంటుంది మరియు తదుపరి అభ్యర్థన తాజా తనిఖీని ట్రిగ్గర్ చేస్తుంది.

### ప్రతి ప్రాక్సీ రకానికి డిఫాల్ట్లు

URL స్కీమ్ ఆధారంగా ఆరోగ్య తనిఖీ తగిన డిఫాల్ట్లను ఉపయోగిస్తుంది:

| స్కీమ్                     | డిఫాల్ట్ పోర్ట్ |
| -------------------------- | --------------- |
| `http://`                  | 8080            |
| `https://`                 | 443             |
| `socks5://` / `socks5h://` | 1080            |

URLలోని అనుకూల పోర్ట్లకు (`http://host:9999`) స్కీమ్ డిఫాల్ట్ కంటే ఎల్లప్పుడూ ప్రాధాన్యం ఉంటుంది.

---

## ప్రాక్సీ అనలిటిక్స్ & పరిశీలనీయత

రూటింగ్ నమూనాలు, లేటెన్సీ పెరుగుదలలు మరియు పునరావృతమయ్యే వైఫల్యాలను ఆపరేటర్లు నిర్ధారించడంలో సహాయపడటానికి OmniRoute ప్రతి ప్రాక్సీ వినియోగాన్ని ట్రాక్ చేస్తుంది.

### ట్రాక్ చేయబడేవి

కాన్ఫిగర్ చేసిన ప్రాక్సీ ద్వారా వెళ్లే ప్రతి అభ్యర్థన కోసం, OmniRoute కింది వాటిని రికార్డ్ చేస్తుంది:

| మెట్రిక్     | వివరణ                                                          |
| ------------ | -------------------------------------------------------------- |
| `proxy_url`  | పూర్తి ప్రాక్సీ URL (ప్రామాణీకరణ ఆధారాలు మాస్క్ చేయబడి ఉంటాయి) |
| `provider`   | అప్స్ట్రీమ్ ప్రొవైడర్ ID (openai, anthropic మొదలైనవి)          |
| `latency_ms` | ప్రాక్సీ హ్యాండ్షేక్తో సహా మొత్తం రౌండ్-ట్రిప్ సమయం            |
| `connect_ms` | TCP కనెక్షన్ సమయం మాత్రమే                                      |
| `status`     | అప్స్ట్రీమ్ నుండి వచ్చిన HTTP స్థితి కోడ్                      |
| `error`      | అభ్యర్థన విఫలమైతే ఎర్రర్ క్లాస్                                |
| `timestamp`  | ISO 8601 UTC                                                   |

### డేటాను యాక్సెస్ చేయడం

```bash
# ఇటీవలి ప్రాక్సీ ఈవెంట్లు
curl -H "Authorization: Bearer $OMNIROUTE_KEY" \
  "http://localhost:20128/api/usage/proxy-logs?limit=100"
```

అసలు ఎండ్పాయింట్ `/api/usage/proxy-logs` (`src/app/api/usage/proxy-logs/route.ts` చూడండి). ఈ ఎండ్పాయింట్ వీటికి మద్దతు ఇస్తుంది:

- `GET /api/usage/proxy-logs` — ప్రాక్సీ లాగ్లను పొందండి
- `DELETE /api/usage/proxy-logs` — అన్ని ప్రాక్సీ లాగ్లను తొలగించండి

అవసరమైతే, సమగ్ర గణాంకాలను SQL ద్వారా `proxy_logs` పట్టిక నుండి నేరుగా క్వెరీ చేయవచ్చు. డ్యాష్బోర్డ్ UI సమగ్ర వీక్షణలను అందించవచ్చు.

### సాధారణ నమూనాలు

**అస్థిరమైన ప్రాక్సీని గుర్తించండి** (విజయం/వైఫల్యం మధ్య మారుతూ ఉంటుంది):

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

**నెమ్మదైన ప్రాక్సీలను కనుగొనండి** (p95 లేటెన్సీ > 2s):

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

## రొటేషన్ వ్యూహ నిర్ణయ వృక్షం

ఒక స్కోప్కు బహుళ ప్రాక్సీలు కేటాయించబడినప్పుడు, ప్రతి అభ్యర్థనకు ఏ ప్రాక్సీని ఉపయోగించాలో ఎంచుకోవడానికి OmniRoute ఒక **రొటేషన్ వ్యూహాన్ని** ఉపయోగిస్తుంది. ఈ వ్యూహం స్కోప్ స్థాయిలో కాన్ఫిగర్ చేయబడుతుంది (గ్లోబల్, ప్రతి ప్రొవైడర్కు, ప్రతి ఖాతాకు, ప్రతి కాంబోకు).

### అందుబాటులో ఉన్న వ్యూహాలు

| వ్యూహం               | ఎప్పుడు ఉపయోగించాలి                      | ప్రతిఫలం                                                                                            |
| -------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `quality` (డిఫాల్ట్) | విభిన్న నాణ్యత గల ప్రాక్సీలతో ప్రొడక్షన్ | అధిక రేటింగ్ ఉన్న ప్రాక్సీలకు ప్రాధాన్యత ఇస్తుంది; తక్కువ రేటింగ్ ఉన్న వాటికి అవకాశాలు దక్కకపోవచ్చు |
| `random`             | లోడ్ పంపిణీ, గోప్యత                      | సమాన పంపిణీ; నాణ్యత సంకేతాలను విస్మరిస్తుంది                                                        |
| `sequential`         | డీబగ్గింగ్, నిర్ధారిత పరీక్ష             | ప్రాక్సీలను క్రమంగా చక్రీయంగా ఉపయోగిస్తుంది; అర్థం చేసుకోవడం సులభం                                  |

### నిర్ణయ వృక్షం

```
                    మీ ప్రాక్సీలకు నాణ్యత స్కోర్లు ఉన్నాయా?
                    │
        ┌───────────┴───────────┐
        │                       │
       అవును                    లేదు
        │                       │
   అన్ని ప్రాక్సీలు             │
   నాణ్యతలో దాదాపు              │
   సమానంగా ఉన్నాయా?             │
        │                       │
   ┌────┴────┐                  │
   │         │                  │
  అవును      లేదు              ఉపయోగించండి
   │         │              `random`
   │         │              (సమాన పంపిణీ
   │         │              కాలక్రమేణా నాణ్యత
   │         │              డేటాను రూపొందిస్తుంది)
   │         │
   │    `quality` ఉపయోగించండి
   │    (విభిన్న నాణ్యతకు
   │    అత్యుత్తమం)
   │
`random` ఉపయోగించండి
(లోడ్ను సమానంగా
పంపిణీ చేయండి)
```

## మీ స్వంత ప్రాక్సీల కోసం ఆటోమేటిక్ ఫెయిల్యూర్ మినహాయింపు

1ప్రాక్సీ మార్కెట్ప్లేస్ పూల్ ఇప్పటికే విఫలమైన ప్రాక్సీలను స్వయంచాలకంగా తగ్గించింది ( [ప్రాక్సీ నాణ్యత స్కోర్లను](#proxy-quality-scores) చూడండి). ప్రాక్సీల కోసం** మీరు** రిజిస్ట్రీకి జోడించబడింది, బ్యాక్గ్రౌండ్ హెల్త్ షెడ్యూలర్ (`src/lib/proxyHealth/scheduler.ts`) దేన్నీ తొలగించకుండా అదే "చైన్ నుండి చనిపోయిన సభ్యుడిని స్వయంచాలకంగా మినహాయించండి" ప్రవర్తనను అందిస్తుంది:

```bash
# .env — soft-disable a proxy after 3 consecutive failed probes, re-enable it
# automatically once it starts answering probes again.
PROXY_AUTO_DISABLE=true
PROXY_AUTO_REMOVE_AFTER=3
```

మల్టీ-ప్రాక్సీ చైన్కి ఇది ఎలా సరిపోతుంది:

1. షెడ్యూలర్ ప్రతి నమోదిత ప్రాక్సీని ప్రతి `PROXY_HEALTH_INTERVAL_MS` (డిఫాల్ట్ 10 నిమి; కనిష్టంగా 1 నిమి) ప్రోబ్ చేస్తుంది.
2. `PROXY_AUTO_REMOVE_AFTER` వరుసగా తర్వాత** నిశ్చయాత్మకమైనది** వైఫల్యాలు (నిజమైన కనెక్షన్ వైఫల్యం — గడువు ముగిసింది లేదా ప్రోబ్ లక్ష్యం యొక్క స్వంత 5xx ఎప్పటికీ లెక్కించబడదు, [ప్రాక్సీ ఆరోగ్య తనిఖీని](#proxy-health-checking-v3816) చూడండి), ప్రాక్సీ యొక్క `status` `dead` కి సెట్ చేయబడింది.
3. `dead` అనేది pool/rotation రిజల్యూషన్ మినహాయించబడిన సజీవ-స్టేటస్ ఫిల్టర్ యొక్క స్టేటస్లలో ఒకటి, కాబట్టి స్కోప్ యొక్క రొటేషన్ (రౌండ్-రాబిన్ / యాదృచ్ఛిక / స్టిక్కీ / లేటెన్సీ / సెషన్ — చూడండి [రొటేషన్ స్ట్రాటజీ డెసిషన్ ట్రీ](#rotation-strategy-decision-tree) ) ఆ ప్రాక్సీని కొత్త అభ్యర్థనలకు అందజేయడం వెంటనే ఆపివేస్తుంది. పూల్లోని ఇతర ప్రాక్సీలు ఏవీ ప్రభావితం కావు మరియు మొత్తం పూల్ ఎప్పుడూ నిశ్శబ్దంగా ప్రత్యక్ష కనెక్షన్కి తిరిగి వెళ్లదు — [4-స్థాయి ప్రాక్సీ సిస్టమ్](#4-level-proxy-system) ఫెయిల్-క్లోజ్డ్ గార్డ్ని చూడండి.
4. షెడ్యూలర్ అదే విరామంలో `dead` ప్రాక్సీలను ప్రోబింగ్ చేస్తూనే ఉంటుంది. తదుపరి విజయవంతమైన ప్రోబ్ `status` తిరిగి `active` కి తిప్పుతుంది మరియు ఇది రొటేషన్ — మాన్యువల్ రీ-యాడ్ అవసరం లేకుండా తిరిగి ప్రవేశిస్తుంది.

ఇది ఉద్దేశపూర్వకంగా** ఎంపిక మరియు నాన్-డిస్ట్రక్టివ్** : డిఫాల్ట్గా షెడ్యూలర్ వైఫల్యాలను మాత్రమే లెక్కిస్తుంది మరియు లాగ్ చేస్తుంది ( `decision.ts` లో C విధానాన్ని చూడండి), మరియు `PROXY_AUTO_DISABLE` ప్రత్యేక, మరింత దూకుడుగా ఉండే `PROXY_AUTO_REMOVE` ఫ్లాగ్ కోసం — వరుసను ఎప్పటికీ తొలగించదు. రెండూ `true` కి సెట్ చేయబడితే , `PROXY_AUTO_REMOVE` విజయాలు (తొలగించబోతున్న ప్రాక్సీకి మధ్యలో సాఫ్ట్-డిసేబుల్ కోసం ఎటువంటి ఉపయోగం ఉండదు). పూర్తి వేరియబుల్ జాబితా కోసం [పర్యావరణ కాన్ఫిగరేషన్](../reference/ENVIRONMENT.md) సూచనను చూడండి.

---

> 📖** సంబంధిత డాక్యుమెంటేషన్:**
>
> - [యూజర్ గైడ్](../guides/USER_GUIDE.md) — సాధారణ సెటప్ మరియు కాన్ఫిగరేషన్ - [API రిఫరెన్స్](../reference/API_REFERENCE.md) — పూర్తి API డాక్యుమెంటేషన్ - [ఎన్విరాన్మెంట్ కాన్ఫిగ్](../reference/ENVIRONMENT.md) — అన్ని ఎన్విరాన్మెంట్ వేరియబుల్స్
