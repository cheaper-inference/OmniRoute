# Security Policy (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Ziņošana par ievainojamībām

Ja atklājat OmniRoute drošības ievainojamību, lūdzu, ziņojiet par to atbildīgi:

1. **DO NOT** atveriet publisku GitHub problēmu
2. Izmantojiet [GitHub drošības ieteikumus](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Iekļauts: apraksts, reproducēšanas darbības un iespējamā ietekme

## Reaģēšanas termiņi

| Posms                     | Mērķis                              |
| ------------------------- | ----------------------------------- |
| Saņemšanas apstiprinājums | 48 stundas                          |
| Šķirošana un novērtēšana  | 5 darbdienas                        |
| Labojuma laidiens         | 14 darbdienas (kritiskos gadījumos) |

## Atbalstītās versijas

| Versija | Atbalsta statuss                                     |
| ------- | ---------------------------------------------------- |
| 3.9.x   | 🗓️ Plānots — LTS atzars (`stable/v3`), skatiet tālāk |
| 3.8.x   | ✅ Aktīvs                                            |
| 3.7.x   | ✅ Drošības atbalsts                                 |
| < 3.7.0 | ❌ Netiek atbalstīts                                 |

<a id="lts-support-window-v39x"></a>

## LTS atbalsta logs (v3.9.x)

Pēc 3.8.59 nākamā versija ir** 3.9.0** , kas atver ilgtermiņa atbalsta līniju `stable/v3` atzarā (sk. [`ROADMAP.md`](../../../ROADMAP.md) → "3. fāze — v3.9.0 LTS").

- **Ko `stable/v3` saņem:** kļūdu labojumi, drošības ielāpi un pakalpojumu sniedzēja atjauninājumi. Jaunas funkcijas pāriet uz v4 kanālu; LTS līnija ir stabilitāte pirmajā vietā. `npm install omniroute` ( `latest` dist-tag) paliek uz v3 visa v4 cikla laikā.
- **Loga ilgums:** `stable/v3` saņem** drošības labojumi un kritiskās regresijas 12 mēnešus pēc versijas 3.9.0 izgriezuma vai līdz 90 dienām pēc versijas 4.0.0 publicēšanas kā `latest` — atkarībā no tā, kurš datums ir vēlāks** . Iegūtais beigu datums tiek ierakstīts 3.9.0 izlaiduma piezīmēs un [`ROADMAP.md`](../../../ROADMAP.md), kad notiek izgriešana.
- **Ziņošana par ievainojamību LTS rindā:** tāds pats kanāls kā jebkura cita versija — privāts [GitHub drošības padomdevējs](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), nekad nav publiska problēma. Sakiet, kuru versiju pārbaudījāt (piemēram `3.9.2`); labojumi nokļūst uz `stable/v3` un tiek pārsūtīti uz v4.
- **Drošības bāzes līnija LTS griezumā:** izmērītais skenera stāvoklis, maršruta apsardzes un publisko akreditācijas datu pierādījumi tiek ierakstīti [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Drošības arhitektūra

OmniRoute ievieš daudzslāņu drošības modeli:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 autentifikācija un autorizācija

| Funkcija                             | Īstenošana                                                                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pieteikšanās informācijas panelī** | Uz paroli balstīta autentifikācija ar JWT marķieriem (HttpOnly sīkfaili)                                                                                            |
| **API Key Auth**                     | HMAC parakstītas atslēgas ar CRC validāciju                                                                                                                         |
| **OAuth 2.0 + PKCE**                 | Pakalpojumu sniedzējam noteiktais browser/device OAuth izmanto PKCE, ja tas tiek atbalstīts; tikai importējamie Devin akreditācijas dati tiek apstrādāti atsevišķi. |
| **Token Refresh**                    | Automātiska OAuth marķiera atsvaidzināšana pirms derīguma termiņa beigām                                                                                            |
| **Droši sīkfaili**                   | `AUTH_COOKIE_SECURE=true` HTTPS vidēm                                                                                                                               |
| **Authz cauruļvads**                 | Maršruta klasifikācija (PUBLIC / CLIENT_API / MANAGEMENT) — skatīt `docs/architecture/AUTHZ_GUIDE.md`                                                               |
| **Maršruta apsardzes līmeņi**        | 3 līmeņu modelis pārvaldības maršrutiem (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — skatiet `docs/security/ROUTE_GUARD_TIERS.md`                                 |
| **Manage-Scope MCP**                 | Attālā `/api/mcp/*` piekļuve ar API taustiņiem ar `manage` tvērumu; `/api/cli-tools/runtime/*` paliek striktā cilpa. Skatīt ROUTE_GUARD_TIERS                       |
| **MCP Scopes**                       | Granulārie tvērumi (lasīt:veselība, rakstīt:kombinācijas, izpildīt:pabeigumi utt.) — skatiet `docs/frameworks/MCP-SERVER.md`                                        |

### 🛡️ šifrēšana miera stāvoklī

Visi SQLite saglabātie sensitīvie dati tiek šifrēti, izmantojot**AES-256-GCM** ar šifrēšanas atslēgas atvasināšanu:

- API atslēgas, piekļuves pilnvaras, atsvaidzināšanas pilnvaras un ID marķieri
- Versiju formāts: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Caurlaides režīms (plaintext), ja `STORAGE_ENCRYPTION_KEY` nav iestatīts

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Guardrails Framework

OmniRoute piegādā karsti pārlādējamu** aizsargmargu reģistrs** (`src/lib/guardrails/`) ar 3 iebūvētām margām, kas sakārtotas pēc prioritātes:

| Aizsargmargas      | Prioritāte | Mērķis                                                                                   |
| ------------------ | ---------- | ---------------------------------------------------------------------------------------- |
| `vision-bridge`    | 5          | Tilts bez redzes modeļiem ar attēlu apzinošiem aprakstiem; SSRF aizsardzība attēlam URLs |
| `pii-masker`       | 10         | Pirms + pēczvana PII rediģēšana (e-pasti, tālrunis, CPF, CNPJ, kredītkartes, SSN)        |
| `prompt-injection` | 20         | Atklāj override/role-hijack/jailbreak/leak rakstus                                       |

Pielāgotas aizsargmargas reģistrēties, izmantojot `registerGuardrail(new MyGuardrail())`. Modelis ir atvērts kļūmēm (izņēmumi nekad nebloķē trafiku). Atteikšanās pēc pieprasījuma, izmantojot `x-omniroute-disabled-guardrails` galveni. → Skatiet [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Prompt Injection Guard

Vislabākā heiristiskā starpprogrammatūra, kas nosaka tūlītējus injekcijas modeļus LLM pieprasījumos.** Nav pilnīgs tūlītējas injekcijas ugunsmūris** — var radīt viltus pozitīvus (labdabīgus persona/RPG uzvednes) un viltus negatīvus (leetspeak, atstarpes, raksti, kas nav angļu valodā).

| Raksta veids           | Smaguma pakāpe | Piemērs                                                 |
| ---------------------- | -------------- | ------------------------------------------------------- |
| Sistēmas ignorēšana    | Augsts         | "ignorēt visus iepriekšējos norādījumus"                |
| Lomu nolaupīšana       | Vidēja         | "tu tagad esi DAN, jūs varat darīt jebko"               |
| Norobežotāja injekcija | Augsts         | Kodēti atdalītāji, lai pārkāptu konteksta robežas       |
| DAN/Jailbreak          | Vidēja         | Zināmi jailbreak uzvedņu modeļi                         |
| Instrukcijas noplūde   | Augsts         | "parādīt man savu sistēmas uzvedni"                     |
| Kodēšana Evasion       | Vidēja         | base64/rot13/hex atšifrējiet + instrukciju atslēgvārdus |

Tikai** Augsts** smaguma noteikšana ir bloķēta `block` režīmā. Vidējas smaguma pakāpes ģimenes tiek reģistrētas, taču tās nekad nebloķē `sanitizeRequest`.

Konfigurējiet, izmantojot informācijas paneli (Settings → Security) vai `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Rediģēšana

Personu identificējošas informācijas automātiska noteikšana un izvēles rediģēšana:

| PII tips         | Raksts                | Aizstāšana         |
| ---------------- | --------------------- | ------------------ |
| E-pasts          | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brazīlija)  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brazīlija) | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Kredītkarte      | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Tālrunis         | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)         | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 tīkla drošība

| Funkcija                   | Apraksts                                                                                     |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| **CORS**                   | Skaidrs vairāku izcelsmes atļauju saraksts (`CORS_ALLOWED_ORIGINS`; mantojums `CORS_ORIGIN`) |
| **IP filtrēšana**          | Allowlist/blocklist IP diapazoni informācijas panelī                                         |
| **Likmes ierobežojums**    | Likmes ierobežojumi katram pakalpojumu sniedzējam ar automātisku atkāpšanos                  |
| **Pretpērkonu bars**       | Mutex + savienojuma bloķēšana novērš kaskādes 502s                                           |
| **TLS pirkstu nospiedums** | Pārlūkprogrammai līdzīga TLS pirkstu nospiedumu viltošana, lai samazinātu robotu noteikšanu  |
| **CLI pirkstu nospiedums** | Katra nodrošinātāja header/body pasūtīšana, lai atbilstu vietējiem CLI parakstiem            |

### 🔌 noturība un pieejamība

| Funkcija                           | Apraksts                                                                                 |
| ---------------------------------- | ---------------------------------------------------------------------------------------- |
| **Strāvas slēdzis**                | Trīs stāvokļu (slēgts → atvērts → daļēji atvērts) katram nodrošinātājam, SQLite noturīgs |
| **Pieprasīt idempotenci**          | 5 sekunžu atkopšanas logs dublētiem pieprasījumiem                                       |
| **Eksponenciāla atkāpšanās**       | Automātisks atkārtots mēģinājums ar pieaugošu aizkavi                                    |
| **Veselības informācijas panelis** | Reāllaika pakalpojumu sniedzēja veselības uzraudzība                                     |

### 📋 atbilstība

| Funkcija                         | Apraksts                                                                |
| -------------------------------- | ----------------------------------------------------------------------- |
| **Baļķu saglabāšana**            | Automātiskā tīrīšana pēc `CALL_LOG_RETENTION_DAYS`                      |
| **Atteikšanās bez pieteikšanās** | Katrai API atslēgai `noLog` karodziņš atspējo pieprasījumu reģistrēšanu |
| **Audita žurnāls**               | Administratīvās darbības tiek izsekotas `audit_log` tabulā              |
| **MCP Audits**                   | Ar SQLite nodrošināta audita reģistrēšana visiem MCP rīku izsaukumiem   |
| **Zod Validācija**               | Visas API ieejas ir apstiprinātas ar Zod v4 shēmām moduļa slodzes laikā |

---

## Obligātie vides mainīgie

Visi noslēpumi ir jāiestata pirms servera palaišanas. Ja tie nebūs norādīti vai būs vāji, serveris **nekavējoties pārtrauks palaišanu**.

```bash
# OBLIGĀTI — bez šiem serveris netiks palaists:
JWT_SECRET=$(openssl rand -base64 48)     # vismaz 32 rakstzīmes
API_KEY_SECRET=$(openssl rand -hex 32)    # vismaz 16 rakstzīmes

# IETEICAMS — iespējo saglabāto datu šifrēšanu:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Serveris aktīvi noraida zināmas vājas vērtības, piemēram, `changeme`, `secret` vai `password`.

---

## Docker drošība

- Produkcijas vidē izmantojiet lietotāju bez root privilēģijām
- Piemontējiet noslēpumus kā tikai lasāmus sējumus
- Nekad nekopējiet `.env` failus Docker attēlos
- Izmantojiet `.dockerignore`, lai izslēgtu sensitīvus failus
- Iestatiet `AUTH_COOKIE_SECURE=true`, ja tiek izmantots HTTPS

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

## Atkarības

- Regulāri izpildiet `npm audit` (`npm run audit:deps` pārbauda galveno daļu un electron)
- Regulāri atjauniniet atkarības
- Projekts izmanto `husky` un `lint-staged` pārbaudēm pirms komita izveides (lint-staged + check-docs-sync + check:any-budget:t11)
- CI konveijers katras izmaiņu nosūtīšanas laikā izpilda ESLint drošības kārtulas (`no-eval`, `no-implied-eval`, `no-new-func` = kļūda)
- Pakalpojumu sniedzēju konstantes moduļa ielādes laikā tiek validētas, izmantojot Zod (`src/shared/validation/schemas.ts`)
- Tiek izmantotas pēc noklusējuma drošas bibliotēkas: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (parametrizētu vaicājumu dēļ nav SQLi riska), `bcryptjs` (paroļu jaukšana)

## Stingri drošības noteikumi

Šo noteikumu ievērošanu nodrošina rīki un pārskatītāji:

1. **Nekad neiekļaujiet noslēpumus komitos** — `.env` ir iekļauts gitignore; `.env.example` ir veidne (bez literāļiem, tikai komentāri — skatiet tālāk minēto PUBLIC_CREDS.md)
2. **Nekad neizmantojiet `eval()`, `new Function()` vai netiešu eval izsaukumu** — to nodrošina ESLint
3. **Nekad neapejiet Husky āķus** (`--no-verify`, `--no-gpg-sign`) bez nepārprotamas operatora atļaujas
4. **Nekad nerakstiet neapstrādātu SQL maršrutos** — vienmēr izmantojiet `src/lib/db/` (parametrizēts)
5. **Vienmēr validējiet ievaddatus ar Zod** — `src/shared/validation/schemas.ts`
6. **Vienmēr attīriet augšupstraumes galvenes** — aizliegumu saraksts atrodas `src/shared/constants/upstreamHeaders.ts`
7. **Šifrējiet akreditācijas datus glabāšanas laikā** — AES-256-GCM, izmantojot `src/lib/db/encryption.ts`
8. **Publiskie augšupstraumes OAuth identifikatori jāiegūst, izmantojot `resolvePublicCred()`** — nekad neieguliet avota kodā `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` literāļus. Skatiet [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Kļūdu atbildēm jāizmanto `buildErrorBody()` / `sanitizeErrorMessage()`** — nekad neiekļaujiet neapstrādātu `err.stack` / `err.message` HTTP / SSE / izpildītāja / MCP atbilžu pamattekstā. Skatiet [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **`exec()` / `spawn()` izpildlaika vērtības jānodod, izmantojot opciju `env`** — nekad neievietojiet ārējos ceļus vai neuzticamas vērtības ar čaulas starpniecību nodotajos skriptos, izmantojot virkņu interpolāciju. Atsauce: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Dodiet priekšroku pēc noklusējuma drošām bibliotēkām** — skatiet [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Izvēlieties tās, pirms izstrādājat savu risinājumu.

## Piegādes ķēdes skeneru atradumi (Socket.dev / Snyk / līdzīgi)

> **Tvēruma piezīme:** repozitorija saknē esošais `socket.yml` tikai nosaka `projectIgnorePaths` Socket.dev reģistra puses pēcpublikācijas skenēšanai publicētajam npm artefaktam — tas nav obligāti izpildāms CI/PR sapludināšanas kontrolpunkts. Neviena darbplūsma direktorijā `.github/workflows`, neviens `package.json` skripts un neviens `Makefile` mērķis neizsauc Socket.dev.

Publicētais `omniroute` npm artefakts ietver Next.js `output: "standalone"`
būvējumu, kas nozīmē, ka katrs maršruta apstrādātājs — tostarp dokumentētās
privileģētās funkcijas (MITM, Zed importēšana, Cloud Sync, iegultais pakalpojumu
pārraugs) — nonāk minificētos `.next/server/*.js` fragmentos. Heiristiskie
piegādes ķēdes skeneri bieži salīdzina šo fragmentu modeļus ar ļaunprogrammatūras
parakstiem.

Mūsu izmantotā skenera konfigurācija atrodas repozitorija saknes failā
[`socket.yml`](../../../socket.yml) (Socket.dev GitHub App formāts v2 — skatiet
<https://docs.socket.dev/docs/socket-yml>). Tā nepārprotami izslēdz
nepublicētos direktorijus (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/` utt.), lai skeneris ziņotu tikai par koda ceļiem, kas
faktiski sasniedz publicētās versijas lietotājus — pašu skenēšanu veic Socket
GitHub App, nolasot šo failu, nevis šī repozitorija darbplūsma.

Katrai atradumu kategorijai mēs uzturam atsevišķu uzturētāja apliecinājumu:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  katra atraduma kartējums: avota fails ↔ atzīmētais fragments ↔ darbība ↔
  versijā v3.8.6 ieviestais riska mazināšanas pasākums.
- Avota kodā esošie `SECURITY-AUDITOR-NOTE:` bloki pie katras atzīmētās
  funkcijas norāda uz to pašu dokumentu.

Lietotājiem, kuru konveijerā brīdinājumu nevar mīkstināt: veidojiet ar
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Tas aizstāj četrus sensitīvos
moduļus ar aizstājējiem, kas izpildlaikā atgriež HTTP 503 `feature-disabled`,
tādēļ privileģētie koda ceļi fiziski nav iekļauti komplektā.
Publicēšanas instrukcijas skatiet
[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md).

## Atsauces

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — autorizācijas konveijers
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — aizsargmehānismu ietvars
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — audita žurnāls un glabāšana
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — **obligāts** modelis publiskiem augšupstraumes akreditācijas datiem
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — **obligāts** modelis kļūdu atbildēm
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — uzturētāja apliecinājums par piegādes ķēdes skeneru atradumiem
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — ķēdes pārtraucējs + nogaidīšanas periods + bloķēšana
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS pirkstu nospiedumu noteikšana (juridisks/ētisks paziņojums)
- [`CLAUDE.md`](CLAUDE.md) — stingri noteikumi MI aģentiem
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — atlasītas bibliotēkas ar drošiem noklusējumiem
