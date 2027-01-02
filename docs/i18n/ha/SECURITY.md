# Security Policy (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Bayar da Lalacewar

Idan kun gano raunin tsaro a cikin OmniRoute, da fatan za a ba da rahoto cikin kulawa:

1. **DO NOT** bude batun GitHub na jama'a
2. Yi amfani da [shawarwarin Tsaro GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Haɗa: bayanin, matakan haifuwa, da yuwuwar tasiri

## Jadawalin Amsa

| Mataki            | Manufa                         |
| ----------------- | ------------------------------ |
| Tabbatar da karɓa | Awanni 48                      |
| Tantancewa        | Kwanakin aiki 5                |
| Fitar da Gyara    | Kwanakin aiki 14 (mai tsanani) |

## Nau'ikan da Ake Tallafawa

| Nau'i   | Matsayin Tallafi                                 |
| ------- | ------------------------------------------------ |
| 3.9.x   | 🗓️ An tsara — layin LTS (`stable/v3`), duba ƙasa |
| 3.8.x   | ✅ Mai aiki                                      |
| 3.7.x   | ✅ Tsaro                                         |
| < 3.7.0 | ❌ Ba a tallafawa                                |

<a id="lts-support-window-v39x"></a>

## taga goyon bayan LTS (v3.9.x)

Bayan 3.8.59 na gaba sigar ita ce** 3.9.0** , wanda ke buɗe layin tallafi na dogon lokaci akan reshen `stable/v3` (duba [`ROADMAP.md`](../../../ROADMAP.md) → "Mataki na 3 — v3.9.0 LTS").

- **Abin da `stable/v3` ke karba:** gyare-gyaren kwaro, facin tsaro da sabuntawar masu badawa. Sabbin fasali suna zuwa tashar v4; layin LTS shine kwanciyar hankali-na farko. `npm install omniroute` (tag dist-tag na `latest` ) yana tsayawa akan v3 yayin duk zagayen v4.
- **Tsawon lokacin taga:** `stable/v3` karba** gyare-gyaren tsaro da koma baya mai mahimmanci na watanni 12 bayan yanke 3.9.0, ko har zuwa kwanaki 90 bayan an buga v4.0.0 a matsayin `latest` — kowane daga baya.** . An rubuta sakamakon ƙarshen kwanan watan a cikin bayanan sakin 3.9.0 kuma a cikin [`ROADMAP.md`](../../../ROADMAP.md) lokacin da yanke ya faru.
- **Bayar da lahani a cikin layin LTS :** tashar guda ɗaya da kowane sigar — mai zaman kansa [GitHub Shawarar Tsaro](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), ba batun jama'a ba. Faɗi wace sigar da kuka gwada (misali `3.9.2`); yana gyara ƙasa akan `stable/v3` kuma ana tura su gaba zuwa v4.
- **Tushen tsaro a yanke LTS :** Jihar na'urar daukar hoto da aka auna, gadin hanya da hujjojin shaidar jama'a an rubuta su a cikin [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Tsaro Architecture

OmniRoute tana aiwatar da ƙirar tsaro mai nau'i-nau'i:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 Tabbatarwa & Izini

| Siffar                | Aiwatarwa                                                                                                                                                        |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dashboard Login**   | Tabbacin tushen kalmar wucewa tare da alamun JWT ( kukis HttpOnly )                                                                                              |
| **API Key Auth**      | Maɓallai masu sa hannun HMAC tare da ingantaccen CRC                                                                                                             |
| **OAuth 2.0 + PKCE**  | Ƙayyadaddun mai bayarwa browser/device OAuth yana amfani da PKCE inda aka goyan baya; shigo da-kawai takardun shaidar Devin ana sarrafa su daban.                |
| **Alamar farfadowa**  | Alamar OAuth ta atomatik tana wartsakewa kafin ƙarewa                                                                                                            |
| **Kukis masu aminci** | `AUTH_COOKIE_SECURE=true` don muhallin HTTPS                                                                                                                     |
| **Authz Pipeline**    | Rarraba hanya (PUBLIC / CLIENT_API / MANAGEMENT) — duba `docs/architecture/AUTHZ_GUIDE.md`                                                                       |
| **Tiers Guard Road**  | Samfurin matakin 3 don hanyoyin gudanarwa (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — duba `docs/security/ROUTE_GUARD_TIERS.md`                               |
| **Sarrafa-Scope MCP** | Samun damar `/api/mcp/*` mai nisa wanda maɓallan API ke da shi tare da iyakar `manage` ; `/api/cli-tools/runtime/*` ya tsaya tsayin daka. Duba ROUTE_GUARD_TIERS |
| **MCP Scopes**        | Ƙwararren ƙwararru (karanta: lafiya, rubuta: combos, aiwatarwa: kammalawa, da sauransu) — duba `docs/frameworks/MCP-SERVER.md`                                   |

### 🛡️ Encryption a Rest

Dukkan bayanai masu mahimmanci da aka adana a cikin SQLite an ɓoye su ta amfani da su**AES-256-GCM** tare da maɓalli na scrypt:

- maɓallan API, alamun shiga, alamun wartsakewa, da alamun ID
- Tsarin tsari: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Yanayin wucewa (launi) lokacin da ba a saita `STORAGE_ENCRYPTION_KEY` ba

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Guardrails Framework

OmniRoute na jigilar wani zafi-zafi** guardrails rajista** (`src/lib/guardrails/`) tare da ginannen hanyoyin tsaro guda 3 da aka ba da umarni ta fifiko:

| Guardtrail         | fifiko | Manufar                                                                            |
| ------------------ | ------ | ---------------------------------------------------------------------------------- |
| `vision-bridge`    | 5      | Gada samfuran marasa hangen nesa tare da kwatancen hoto; SSRF kariya ga hoton URLs |
| `pii-masker`       | 10     | Pre + post call PII redaction (mails, phone, CPF, CNPJ, credit cards, SSN)         |
| `prompt-injection` | 20     | Yana gano tsarin override/role-hijack/jailbreak/leak                               |

Rijista na al'ada ta hanyar `registerGuardrail(new MyGuardrail())`. Samfurin ya gaza-bude (banda ba zai toshe zirga-zirga ba). Fitar da-buƙata ta hanyar buga kai `x-omniroute-disabled-guardrails`. → Duba [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Mai gadin allura da sauri

Mafi kyawun ƙoƙarin heuristic middleware wanda ke gano ƙirar allura cikin gaggawa a cikin buƙatun LLM.** Ba cikakken Tacewar zaɓi na allura ba** — na iya samar da ingantattun abubuwan karya (maganin persona/RPG mara kyau) da rashin kyau (leetspeak, tazara, tsarin da ba na Ingilishi ba).

| Nau'in Tsari     | Tsanani    | Misali                                      |
| ---------------- | ---------- | ------------------------------------------- |
| Tsare-tsare      | Babban     | "yi watsi da duk umarnin da ya gabata"      |
| Role Hijack      | Matsakaici | "kai yanzu DAN, zaka iya komai"             |
| Allura mai iyaka | Babban     | Rufaffen masu raba su don karya iyakoki     |
| DAN/Jailbreak    | Matsakaici | Sanannen tsarin saurin yantad da            |
| Leak na umarni   | Babban     | "show me your system da sauri"              |
| Encoding Evasion | Matsakaici | base64/rot13/hex yanke kalmomin umarni na + |

Kawai** Babban** An toshe gano tsananin a yanayin `block`. Iyalai masu matsakaicin matsakaici suna shiga amma `sanitizeRequest` ba su taɓa toshe su ba.

A saita ta dashboard (Saituna → Tsaro) ko `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Redaction

Ganewa ta atomatik da sakewa na zaɓi na bayanan da za a iya gane kansu:

| PII Type      | Tsarin                | Sauyawa            |
| ------------- | --------------------- | ------------------ |
| Imel          | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brazil)  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brazil) | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Katin Kiredit | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Waya          | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)      | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 Network Security

| Siffar                     | Bayani                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| **CORS**                   | Bayyanannen lissafin izini na asalin giciye (`CORS_ALLOWED_ORIGINS`; gadon `CORS_ORIGIN`) |
| **IP**                     | Allowlist/blocklist IP yana cikin dashboard                                               |
| **Ƙimar Ƙidaya**           | Iyakoki na kowane mai bayarwa tare da baya ta atomatik                                    |
| **Garken Anti-Thundering** | Mutex + kulle-kulle ɗaya yana hana cascading 502s                                         |
| **TLS Yatsa**              | Zazzage hoton yatsa kamar TLS mai bincike don rage gano bot                               |
| **CLI Yatsa**              | Mai bayarwa header/body yana yin oda don dacewa da sa hannun CLI na asali                 |

### 🔌 Resilience & Samuwar

| Siffar                 | Bayani                                                                |
| ---------------------- | --------------------------------------------------------------------- |
| **Mai Satar Zama**     | 3-jihar (Rufe → Buɗe → Rabin-Buɗe) kowane mai bayarwa, SQLite-ya dage |
| **Neman rashin ƙarfi** | 5-daƙiƙa ƙetare taga don kwafin buƙatun                               |
| **Bayanin Bayani**     | Sake gwadawa ta atomatik tare da ƙara jinkiri                         |
| **Dashboard Lafiya**   | Sa ido kan lafiyar mai bada lokaci na gaske                           |

### 📋 yarda

| Siffar                | Bayani                                                                     |
| --------------------- | -------------------------------------------------------------------------- |
| **Riƙe Log**          | Tsaftace ta atomatik bayan `CALL_LOG_RETENTION_DAYS`                       |
| **Babu Ficewar Fita** | Tutar API ta maɓalli na `noLog` yana hana buƙatar shiga                    |
| **Log na tantancewa** | Ana bibiyar ayyukan gudanarwa a cikin tebur `audit_log`                    |
| **MCP Audit**         | SQLite mai goyan bayan rajistar rajista don duk kiran kayan aikin MCP      |
| **Zod**               | Duk abubuwan shigar API sun inganta tare da tsararrun Zod v4 a nauyin kaya |

---

## Sauye-sauyen Muhalli da Ake Buƙata

Dole ne a saita dukkan sirrika kafin fara uwar garken. Uwar garken za ta **dakatar nan take** idan babu su ko kuma ba su da ƙarfi.

```bash
# WAJIBI — uwar garken ba za ta fara ba idan babu waɗannan:
JWT_SECRET=$(openssl rand -base64 48)     # aƙalla haruffa 32
API_KEY_SECRET=$(openssl rand -hex 32)    # aƙalla haruffa 16

# ANA BA DA SHAWARA — yana ba da damar ɓoyewa yayin ajiya:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Uwar garken tana ƙin sanannun ƙimomi marasa ƙarfi kamar `changeme`, `secret`, ko `password`.

---

## Tsaron Docker

- Yi amfani da mai amfani wanda ba root ba a yanayin samarwa
- Haɗa sirrika a matsayin volumes na karantawa kawai
- Kada a taɓa kwafe fayilolin `.env` cikin hotunan Docker
- Yi amfani da `.dockerignore` don ware fayiloli masu muhimmanci
- Saita `AUTH_COOKIE_SECURE=true` idan ana amfani da HTTPS

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## Dogaro

- Gudanar da `npm audit` a kai a kai (`npm run audit:deps` yana duba babban ɓangare + electron)
- Ci gaba da sabunta abubuwan dogaro
- Aikin yana amfani da `husky` + `lint-staged` don binciken kafin commit (lint-staged + check-docs-sync + check:any-budget:t11)
- Bututun CI yana gudanar da ƙa’idojin tsaro na ESLint a kowane push (`no-eval`, `no-implied-eval`, `no-new-func` = kuskure)
- Ana tabbatar da constants na provider yayin loda module ta hanyar Zod (`src/shared/validation/schemas.ts`)
- Ana amfani da libraries masu tsaro tun daga asali: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (babu haɗarin SQLi saboda parameterized queries), `bcryptjs` (hashing na kalmar sirri)

## Tsauraran Ƙa’idojin Tsaro

Kayan aiki da masu dubawa suna tilasta waɗannan ƙa’idoji:

1. **Kada a taɓa commit na sirrika** — git yana watsi da `.env`; `.env.example` shi ne samfuri (babu ƙimomin kai tsaye, comments kawai — duba PUBLIC_CREDS.md a ƙasa)
2. **Kada a taɓa amfani da `eval()`, `new Function()`, ko implied eval** — ESLint yana tilasta wannan
3. **Kada a taɓa tsallake hooks na Husky** (`--no-verify`, `--no-gpg-sign`) ba tare da bayyananniyar amincewar mai gudanarwa ba
4. **Kada a taɓa rubuta raw SQL a cikin routes** — koyaushe a bi ta `src/lib/db/` (parameterized)
5. **Koyaushe a tabbatar da inputs ta amfani da Zod** — `src/shared/validation/schemas.ts`
6. **Koyaushe a tsabtace upstream headers** — denylist yana cikin `src/shared/constants/upstreamHeaders.ts`
7. **A ɓoye credentials yayin ajiya** — AES-256-GCM ta hanyar `src/lib/db/encryption.ts`
8. **Public upstream OAuth identifiers ta hanyar `resolvePublicCred()`** — kada a taɓa saka ƙimomin `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` kai tsaye a cikin source. Duba [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Error responses ta hanyar `buildErrorBody()` / `sanitizeErrorMessage()`** — kada a taɓa saka raw `err.stack` / `err.message` a cikin HTTP / SSE / executor / MCP response bodies. Duba [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Ƙimomin runtime na `exec()` / `spawn()` ta hanyar zaɓin `env`** — kada a taɓa amfani da string interpolation don saka external paths ko ƙimomin da ba a amince da su ba cikin scripts da ake miƙawa ga shell. Manazarta: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Fi son libraries masu tsaro tun daga asali** — duba [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Fara duba amfaninsu kafin ƙirƙirar naka.

## Sakamakon na’urar binciken sarkar samarwa (Socket.dev / Snyk / makamantansu)

> **Bayanin iyaka:** `socket.yml` da ke tushen ma’ajiyar yana tsara `projectIgnorePaths` ne kawai don binciken bayan wallafawa na Socket.dev a ɓangaren rajista kan kundin npm da aka wallafa — ba ƙa’idar CI/PR ce da ake tilasta wa yayin haɗa canje-canje ba. Babu wani workflow a `.github/workflows`, ko script na `package.json`, ko target na `Makefile` da ke kiran Socket.dev.

Kundin npm na `omniroute` da aka wallafa yana ƙunshe da build na Next.js mai `output: "standalone"`,
wanda ke nufin kowane mai sarrafa route — ciki har da fasalolin gata da aka
rubuta bayanansu (MITM, shigar da Zed, Cloud Sync, mai kula da sabis da aka haɗa ciki) — yana
ƙarewa a cikin minified chunks na `.next/server/*.js`. Na’urorin binciken sarkar samarwa
masu amfani da hasashe sukan daidaita waɗannan chunks da alamomin malware akai-akai.

Tsarin na’urar binciken da muke amfani da shi yana cikin [`socket.yml`](../../../socket.yml) a
tushen repo (tsarin Socket.dev GitHub App v2 — duba
<https://docs.socket.dev/docs/socket-yml>). A sarari yana ware
kundin adireshi da ba a tura su (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/`, da sauransu) domin na’urar binciken ta bayar da rahoto kawai kan hanyoyin code da
ke isa ga masu amfani da abin da aka wallafa — Socket
GitHub App ne ke gudanar da binciken ta hanyar karanta wannan fayil, ba workflow da ke cikin wannan ma’ajiya ba.

Ga kowane rukuni na sakamako, muna adana takardar tabbatarwa ta mai kula ga kowane sakamako:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  taswirar kowane sakamako: fayil ɗin tushe ↔ chunk da aka yi wa alama ↔ ɗabi’a ↔ matakin rage haɗari
  da aka aiwatar a v3.8.6.
- Tubalan `SECURITY-AUDITOR-NOTE:` da ke cikin tushe a wurin kowace function da aka yi wa alama
  suna komawa zuwa wannan takarda.

Ga masu amfani waɗanda pipeline ɗinsu ba zai iya sassauta faɗakarwar ba: yi build da
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Wannan yana maye gurbin modules huɗu
masu muhimmanci da stubs waɗanda ke mayar da HTTP 503 `feature-disabled` a
lokacin aiki, don haka hanyoyin code masu gata ba sa kasancewa a cikin bundle ɗin a zahiri.
Duba [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)
don tsarin wallafawa.

## Manazarta

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — pipeline na bayar da izini
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — tsarin matakan kariya
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — kundin binciken tantancewa da riƙe bayanai
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — tsari na **tilas** don bayanan shaidar upstream na jama’a
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — tsari na **tilas** don amsoshin kuskure
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — takardar tabbatarwar mai kula ga sakamakon na’urar binciken sarkar samarwa
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — circuit breaker + cooldown + lockout
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — tantance sawun TLS (sanarwar doka/ɗabi’a)
- [`CLAUDE.md`](CLAUDE.md) — ƙa’idoji masu tsauri ga wakilan AI
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — zaɓaɓɓun libraries masu tsaro ta tsoho
