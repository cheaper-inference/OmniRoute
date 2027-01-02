# Security Policy (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Pranešimas apie pažeidžiamumą

Jei aptinkate OmniRoute saugos spragą, praneškite apie tai atsakingai:

1. **DO NOT** atidaryti viešą GitHub problemą
2. Naudokite [GitHub saugos patarimus](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Įtraukite: aprašymą, atkūrimo veiksmus ir galimą poveikį

## Reagavimo terminai

| Etapas                   | Tikslinis terminas          |
| ------------------------ | --------------------------- |
| Patvirtinimas            | 48 valandos                 |
| Rūšiavimas ir vertinimas | 5 darbo dienos              |
| Pataisos išleidimas      | 14 darbo dienų (kritiniams) |

## Palaikomos versijos

| Versija | Palaikymo būsena                                   |
| ------- | -------------------------------------------------- |
| 3.9.x   | 🗓️ Planuojama — LTS šaka (`stable/v3`), žr. toliau |
| 3.8.x   | ✅ Aktyvus palaikymas                              |
| 3.7.x   | ✅ Saugumo palaikymas                              |
| < 3.7.0 | ❌ Nepalaikoma                                     |

<a id="lts-support-window-v39x"></a>

## LTS palaikymo langas (v3.9.x)

Po 3.8.59 yra kita versija** 3.9.0** , kuris atidaro ilgalaikės palaikymo liniją `stable/v3` atšaka (žr [`ROADMAP.md`](../../../ROADMAP.md) → "3 fazė — v3.9.0 LTS").

- **Ką `stable/v3` gauna:** klaidų pataisymai, saugos pataisymai ir teikėjo naujinimai. Naujos funkcijos patenka į v4 kanalą; LTS linija pirmiausia yra stabilumas. `npm install omniroute` ( `latest` dist-tag) išlieka v3 per visą v4 ciklą.
- **Lango trukmė:** `stable/v3` gauna** saugos pataisymai ir kritinės regresijos 12 mėnesių po 3.9.0 iškirpimo arba iki 90 dienų po 4.0.0 versijos paskelbimo kaip `latest` — atsižvelgiant į tai, kas įvyks vėliau** . Gauta pabaigos data įrašoma į 3.9.0 laidos pastabas ir [`ROADMAP.md`](../../../ROADMAP.md), kai įvyksta iškirpimas.
- **Pranešimas apie LTS linijos pažeidžiamumą:** tas pats kanalas kaip ir bet kuri kita versija — privatus [GitHub saugos patarimas](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), niekada nėra vieša problema. Pasakykite, kurią versiją išbandėte (pvz., `3.9.2`); pataisymai patenka į `stable/v3` ir yra perkeliami į v4.
- **Saugumo pradinė linija ties LTS pjūviu:** išmatuota skaitytuvo būsena, maršruto apsaugos ir viešųjų įgaliojimų įrodymai įrašomi į [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Apsaugos architektūra

OmniRoute įdiegia daugiasluoksnį saugos modelį:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 autentifikavimas ir autorizacija

| Funkcija                             | Įgyvendinimas                                                                                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Prietaisų skydelio prisijungimas** | Slaptažodžiu pagrįstas autentifikavimas su JWT prieigos raktais (HttpOnly slapukais)                                                                                |
| **API Key Auth**                     | HMAC pasirašyti raktai su CRC patvirtinimu                                                                                                                          |
| **OAuth 2.0 + PKCE**                 | Konkretaus teikėjo browser/device OAuth naudoja PKCE, kur palaikoma; tik importuojami Devin kredencialai tvarkomi atskirai.                                         |
| **Žetono atnaujinimas**              | Automatinis OAuth prieigos rakto atnaujinimas prieš pasibaigiant galiojimo laikui                                                                                   |
| **Saugūs slapukai**                  | `AUTH_COOKIE_SECURE=true` HTTPS aplinkai                                                                                                                            |
| **Authz vamzdynas**                  | Maršruto klasifikacija (PUBLIC / CLIENT_API / MANAGEMENT) — žr `docs/architecture/AUTHZ_GUIDE.md`                                                                   |
| **Maršruto apsaugos pakopos**        | 3 pakopų modelis valdymo maršrutams (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — žr `docs/security/ROUTE_GUARD_TIERS.md`                                          |
| **Valdyti taikymo sritį MCP**        | Nuotolinė `/api/mcp/*` prieiga, apribota API klavišais su `manage` apimtimi; `/api/cli-tools/runtime/*` išlieka griežtas atgalinis ryšys. Žiūrėti ROUTE_GUARD_TIERS |
| **MCP apimtys**                      | Granuliuotos apimties (skaityti:sveikata, rašyti:kombinacijos, vykdyti:pabaigimai ir kt.) — žr. `docs/frameworks/MCP-SERVER.md`                                     |

### 🛡️ šifravimas ramybės būsenoje

Visi slapti duomenys, saugomi SQLite, yra užšifruoti naudojant**AES-256-GCM** su šifravimo rakto išvedimu:

- API raktai, prieigos žetonai, atnaujinimo žetonai ir ID žetonai
- Versijos formatas: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Perėjimo režimas (paprastas tekstas), kai `STORAGE_ENCRYPTION_KEY` nenustatytas

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ apsauginių turėklų karkasas

OmniRoute siunčia karštai perkraunamą** apsauginių turėklų registras** (`src/lib/guardrails/`) su 3 įmontuotais apsauginiais turėklais, išdėstytais pagal prioritetą:

| Apsauginis turėklas | Pirmenybė | Tikslas                                                                                         |
| ------------------- | --------- | ----------------------------------------------------------------------------------------------- |
| `vision-bridge`     | 5         | Sujungia neregėjimo modelius su vaizduojamaisiais aprašymais; SSRF vaizdo URLs apsauga          |
| `pii-masker`        | 10        | Prieš + po skambučio PII redagavimas (el. laiškai, telefonas, CPF, CNPJ, kredito kortelės, SSN) |
| `prompt-injection`  | 20        | Aptinka override/role-hijack/jailbreak/leak raštus                                              |

Individualūs apsauginiai turėklai registruojami per `registerGuardrail(new MyGuardrail())`. Modelis yra atviras (išimtys niekada neužblokuoja srauto). Atsisakymas pagal užklausą per `x-omniroute-disabled-guardrails` antraštę. → Žr. [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Prompt Injection Guard

Geriausia euristinė tarpinė programinė įranga, aptinkanti greitus įpurškimo modelius LLM užklausose.** Ne visapusiška greito įpurškimo ugniasienė** — gali pateikti klaidingus teigiamus (gerybinius persona/RPG raginimus) ir klaidingus neigiamus (leetspeak, tarpai, ne angliški raštai).

| Šablono tipas            | Sunkumas  | Pavyzdys                                                   |
| ------------------------ | --------- | ---------------------------------------------------------- |
| Sistemos nepaisymas      | Aukštas   | "nepaisyti visų ankstesnių nurodymų"                       |
| Užgrobimo vaidmuo        | Vidutinis | "Tu dabar esi DAN, tu gali padaryti bet ką"                |
| Skirstytuvo įpurškimas   | Aukštas   | Užkoduoti skyrikliai, kad būtų pažeistos konteksto ribos   |
| DAN/Jailbreak            | Vidutinis | Žinomi raginimo jailbreak modeliai                         |
| Instrukcijos nutekėjimas | Aukštas   | "parodyk man savo sistemos raginimą"                       |
| Kodavimas Evasion        | Vidutinis | base64/rot13/hex dekoduoti + instrukcijų raktinius žodžius |

Tik** Aukštas** `block` režimu užblokuojami sunkumo nustatymai. Vidutinio sunkumo šeimas registruoja, bet niekada neblokuoja `sanitizeRequest`.

Konfigūruokite naudodami prietaisų skydelį (nustatymai → Security) arba `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Redagavimas

Automatinis asmenį identifikuojančios informacijos aptikimas ir neprivalomas redagavimas:

| PII tipas         | Šablonas              | Pakeitimas         |
| ----------------- | --------------------- | ------------------ |
| El. paštas        | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brazilija)   | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brazilija)  | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Kreditinė kortelė | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Telefonas         | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)          | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 tinklo sauga

| Funkcija                   | Aprašymas                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| **CORS**                   | Aiškus kelių šaltinių leidžiamasis sąrašas (`CORS_ALLOWED_ORIGINS`; senasis `CORS_ORIGIN`) |
| **IP filtravimas**         | Allowlist/blocklist IP diapazonai prietaisų skydelyje                                      |
| **Kainos ribojimas**       | Teikėjo tarifų ribos su automatiniu atsitraukimu                                           |
| **Banda prieš griaustinį** | „Mutex + kiekvienos jungties fiksavimas apsaugo nuo 502 pakopų                             |
| **TLS piršto atspaudas**   | Naršyklės tipo TLS pirštų atspaudų klastojimas, siekiant sumažinti robotų aptikimą         |
| **CLI piršto atspaudas**   | Tiekėjo header/body užsakymas, kad atitiktų vietinius CLI parašus                          |

### 🔌 atsparumas ir prieinamumas

| Funkcija                         | Aprašymas                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------- |
| **Grandinės pertraukiklis**      | 3 būsenų (uždarytas → atviras → pusiau atviras) vienam teikėjui, palaikoma naudojant SQLite |
| **Prašyti Idempotencijos**       | 5 sekundžių panaikinimo langas pasikartojančioms užklausoms                                 |
| **Eksponentinis atsitraukimas**  | Automatinis pakartotinis bandymas su didėjančiais vėlavimais                                |
| **Sveikatos prietaisų skydelis** | Tiekėjo sveikatos stebėjimas realiuoju laiku                                                |

### 📋 atitiktis

| Funkcija                      | Aprašymas                                                                    |
| ----------------------------- | ---------------------------------------------------------------------------- |
| **Žurnalo išlaikymas**        | Automatinis valymas po `CALL_LOG_RETENTION_DAYS`                             |
| **Neprisijungti Atsisakymas** | Pagal API klavišą `noLog` vėliavėlė išjungia užklausų registravimą           |
| **Audito žurnalas**           | Administraciniai veiksmai stebimi `audit_log` lentelėje                      |
| **MCP auditas**               | SQLite palaikomas visų MCP įrankių iškvietimų audito registravimas           |
| **Zod Patvirtinimas**         | Visi API įėjimai patvirtinti naudojant Zod v4 schemas, kai modulis įkeliamas |

---

## Privalomi aplinkos kintamieji

Visos slaptos reikšmės turi būti nustatytos prieš paleidžiant serverį. Jei jų nėra arba jos nepakankamai saugios, serverio paleidimas bus **nedelsiant nutrauktas**.

```bash
# PRIVALOMA — be šių reikšmių serveris nebus paleistas:
JWT_SECRET=$(openssl rand -base64 48)     # bent 32 simboliai
API_KEY_SECRET=$(openssl rand -hex 32)    # bent 16 simbolių

# REKOMENDUOJAMA — įjungia saugomų duomenų šifravimą:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Serveris aktyviai atmeta žinomas silpnas reikšmes, tokias kaip `changeme`, `secret` arba `password`.

---

## Docker sauga

- Produkcinėje aplinkoje naudokite ne `root` naudotoją
- Prijunkite slaptas reikšmes kaip tik skaitomus tomus
- Niekada nekopijuokite `.env` failų į Docker atvaizdus
- Naudokite `.dockerignore`, kad neįtrauktumėte neskelbtinų failų
- Kai naudojamas HTTPS, nustatykite `AUTH_COOKIE_SECURE=true`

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

## Priklausomybės

- Reguliariai paleiskite `npm audit` (`npm run audit:deps` apima pagrindinę dalį ir electron)
- Nuolat atnaujinkite priklausomybes
- Prieš įtraukiant pakeitimus į projektą naudojamos `husky` ir `lint-staged` patikros (lint-staged + check-docs-sync + check:any-budget:t11)
- CI konvejeris kiekvieno pakeitimų išsiuntimo metu paleidžia ESLint saugos taisykles (`no-eval`, `no-implied-eval`, `no-new-func` = klaida)
- Teikėjų konstantos modulio įkėlimo metu tikrinamos naudojant Zod (`src/shared/validation/schemas.ts`)
- Naudojamos pagal numatytuosius nustatymus saugios bibliotekos: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (naudojant parametrizuotas užklausas nėra SQLi rizikos), `bcryptjs` (slaptažodžių maiša)

## Griežtos saugos taisyklės

Šių taisyklių laikymąsi užtikrina įrankiai ir peržiūrą atliekantys asmenys:

1. **Niekada neįtraukite slaptų reikšmių į saugyklą** — `.env` ignoruojamas Git; `.env.example` yra šablonas (be tiesioginių reikšmių, tik komentarai — žr. PUBLIC_CREDS.md toliau)
2. **Niekada nenaudokite `eval()`, `new Function()` ar numanomo eval** — tai užtikrina ESLint
3. **Niekada neapeikite Husky kablių** (`--no-verify`, `--no-gpg-sign`) be aiškaus operatoriaus patvirtinimo
4. **Niekada nerašykite neapdorotų SQL užklausų maršrutuose** — visada naudokite `src/lib/db/` (parametrizuota)
5. **Visada tikrinkite įvestis naudodami Zod** — `src/shared/validation/schemas.ts`
6. **Visada išvalykite aukštesniojo serverio antraštes** — draudžiamų reikšmių sąrašas pateiktas `src/shared/constants/upstreamHeaders.ts`
7. **Šifruokite saugomus prisijungimo duomenis** — AES-256-GCM naudojant `src/lib/db/encryption.ts`
8. **Viešiesiems aukštesniojo serverio OAuth identifikatoriams naudokite `resolvePublicCred()`** — niekada neįterpkite `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` tiesioginių reikšmių į šaltinio kodą. Žr. [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Klaidų atsakymams naudokite `buildErrorBody()` / `sanitizeErrorMessage()`** — niekada nedėkite neapdorotų `err.stack` / `err.message` reikšmių į HTTP / SSE / vykdyklės / MCP atsakymų turinį. Žr. [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Perduokite `exec()` / `spawn()` vykdymo meto reikšmes naudodami parinktį `env`** — niekada neįterpkite išorinių kelių ar nepatikimų reikšmių į per apvalkalą vykdomus scenarijus naudodami eilučių interpoliaciją. Pavyzdys: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Teikite pirmenybę pagal numatytuosius nustatymus saugioms bibliotekoms** — žr. [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Prieš kurdami savo sprendimą pirmiausia rinkitės jas.

## Tiekimo grandinės skaitytuvo aptiktos problemos (Socket.dev / Snyk / panašūs įrankiai)

> **Aprėpties pastaba:** saugyklos šaknyje esantis `socket.yml` tik nustato `projectIgnorePaths`, skirtus Socket.dev registro pusėje po paskelbimo atliekamai paskelbto npm artefakto patikrai — tai nėra privalomas CI / PR suliejimo kontrolės taškas. Jokia `.github/workflows` darbo eiga, joks `package.json` scenarijus ir joks `Makefile` tikslas nepaleidžia Socket.dev.

Paskelbtame `omniroute` npm artefakte yra sukomplektuotas Next.js `output: "standalone"`
komponinys, todėl kiekvienas maršruto apdorojimo modulis — įskaitant dokumentuotas privilegijuotąsias
funkcijas (MITM, Zed importavimą, Cloud Sync, integruotą paslaugų prižiūrėtoją) — patenka
į `.next/server/*.js` minifikuotus fragmentus. Euristiniai tiekimo grandinės skaitytuvai
dažnai lygina šiuos fragmentus su kenkėjiškos programinės įrangos signatūromis pagal šablonus.

Mūsų naudojama skaitytuvo konfigūracija yra [`socket.yml`](../../../socket.yml), esančiame
saugyklos šaknyje (Socket.dev GitHub App v2 formatas — žr.
<https://docs.socket.dev/docs/socket-yml>). Joje aiškiai neįtraukiami
neplatinami katalogai (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/` ir kt.), kad skaitytuvas praneštų tik apie kodo kelius,
kurie iš tikrųjų pasiekia paskelbto paketo naudotojus — pačią patikrą vykdo Socket
GitHub App, perskaitydama šį failą, o ne šios saugyklos darbo eiga.

Kiekvienai aptiktų problemų kategorijai prižiūrime atskirą prižiūrėtojo patvirtinimą:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  kiekvienos aptiktos problemos žemėlapis: šaltinio failas ↔ pažymėtas fragmentas ↔ elgsena ↔
  v3.8.6 pritaikyta rizikos mažinimo priemonė.
- Šaltinio kode esantys `SECURITY-AUDITOR-NOTE:` blokai prie kiekvienos pažymėtos funkcijos
  nurodo į tą patį dokumentą.

Naudotojams, kurių konvejeris neleidžia sušvelninti perspėjimo: komponuokite naudodami
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Taip keturi jautrūs moduliai
pakeičiami imitaciniais moduliais, kurie vykdymo metu grąžina HTTP 503 `feature-disabled`,
todėl privilegijuotojo kodo kelių fiziškai nėra sukomplektuotame pakete.
Paskelbimo instrukciją žr. [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md).

## Nuorodos

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — autorizavimo konvejeris
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — apsauginių ribojimų sistema
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — audito žurnalas ir saugojimas
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — **privalomas** viešųjų išorinių paslaugų prisijungimo duomenų šablonas
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — **privalomas** klaidų atsakymų šablonas
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — prižiūrėtojo patvirtinimas dėl tiekimo grandinės skaitytuvo aptiktų problemų
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — grandinės pertraukiklis + atvėsimo laikotarpis + blokavimas
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS kontrolinių atspaudų nustatymas (teisinis / etinis pranešimas)
- [`CLAUDE.md`](CLAUDE.md) — griežtos taisyklės DI agentams
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — atrinktos saugiosios numatytosios bibliotekos
