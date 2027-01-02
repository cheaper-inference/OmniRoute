# Security Policy (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Prijavljivanje ranjivosti

Ako otkrijete sigurnosnu ranjivost u OmniRoute, molimo vas da je prijavite odgovorno:

1. **DO NOT** otvori javno GitHub izdanje
2. Koristite [GitHub Security Advisories](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Uključuje: opis, korake reprodukcije i potencijalni uticaj

## Vremenski okvir odgovora

| Faza                 | Cilj                      |
| -------------------- | ------------------------- |
| Potvrda prijema      | 48 sati                   |
| Trijaža i procjena   | 5 radnih dana             |
| Objavljivanje zakrpe | 14 radnih dana (kritično) |

## Podržane verzije

| Verzija | Status podrške                                            |
| ------- | --------------------------------------------------------- |
| 3.9.x   | 🗓️ Planirano — LTS linija (`stable/v3`), pogledajte ispod |
| 3.8.x   | ✅ Aktivna                                                |
| 3.7.x   | ✅ Sigurnosna                                             |
| < 3.7.0 | ❌ Nije podržana                                          |

<a id="lts-support-window-v39x"></a>

## LTS prozor podrške (v3.9.x)

Nakon 3.8.59 sljedeća verzija je** 3.9.0** , koji otvara liniju dugoročne podrške na `stable/v3` grani (pogledajte [`ROADMAP.md`](../../../ROADMAP.md) → "Faza 3 — v3.9.0 LTS").

- **Šta `stable/v3` prima:** ispravke grešaka, sigurnosne zakrpe i ažuriranja dobavljača. Nove funkcije idu na kanal v4; LTS linija je na prvom mjestu stabilnost. `npm install omniroute` ( `latest` dist-tag) ostaje na v3 tokom cijelog ciklusa v4.
- **Trajanje prozora:** `stable/v3` prima** sigurnosne ispravke i kritične regresije za 12 mjeseci nakon rezanja 3.9.0 ili do 90 dana nakon što v4.0.0 bude objavljen kao `latest` — što god je kasnije** . Rezultirajući datum završetka se bilježi u napomenama o izdanju 3.9.0 i u [`ROADMAP.md`](../../../ROADMAP.md) kada se rez dogodi.
- **Prijavljivanje ranjivosti u LTS liniji:** isti kanal kao i svaka druga verzija — privatni [GitHub sigurnosni savjetnik](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), nikad javno izdanje. Recite koju verziju ste testirali (na primjer `3.9.2`); popravci slijeću na `stable/v3` i prenose se naprijed na v4.
- **Sigurnosna osnovna linija na LTS rezu:** izmjereno stanje skenera, zaštita rute i dokazi javnih vjerodajnica se snimaju u [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Sigurnosna arhitektura

OmniRoute implementira višeslojni sigurnosni model:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 Authentication & Authorization

| Feature                        | Implementacija                                                                                                                            |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Prijava na kontrolnu tablu** | Autorizacija zasnovana na lozinki sa JWT tokenima (HttpOnly kolačići)                                                                     |
| **API Ključ Auth**             | HMAC-potpisani ključevi sa CRC validacijom                                                                                                |
| **OAuth 2.0 + PKCE**           | browser/device OAuth specifičan za provajdera koristi PKCE gdje je podržano; Devin vjerodajnice samo za uvoz obrađuju se odvojeno.        |
| **Token Refresh**              | Automatsko osvježavanje OAuth tokena prije isteka                                                                                         |
| **Sigurni kolačići**           | `AUTH_COOKIE_SECURE=true` za HTTPS okruženja                                                                                              |
| **Authz Pipeline**             | Klasifikacija rute (PUBLIC / CLIENT_API / MANAGEMENT) — vidi `docs/architecture/AUTHZ_GUIDE.md`                                           |
| **Nivoi straže rute**          | 3-slojni model za rute upravljanja (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — vidi `docs/security/ROUTE_GUARD_TIERS.md`               |
| **Manage-Scope MCP**           | Remote `/api/mcp/*` access gated by API keys with `manage` scope; `/api/cli-tools/runtime/*` stays strict-loopback. See ROUTE_GUARD_TIERS |
| **MCP Scopes**                 | Granularni opseg (čitanje:zdravlje, pisanje:kombo, izvršavanje:dovršenja, itd.) — vidi `docs/frameworks/MCP-SERVER.md`                    |

### 🛡️ Enkripcija u mirovanju

Svi osjetljivi podaci pohranjeni u SQLite su šifrirani pomoću**AES-256-GCM** sa izvođenjem scrypt ključa:

- API ključevi, tokeni za pristup, tokeni za osvježavanje i ID tokeni
- Format verzije: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Prolazni način rada (čisti tekst) kada `STORAGE_ENCRYPTION_KEY` nije postavljen

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Guardrails Framework

OmniRoute isporučuje hot-reloadable** registar zaštitnih ograda** (`src/lib/guardrails/`) sa 3 ugrađene zaštitne ograde poredane po prioritetu:

| Zaštitna ograda    | Prioritet | Svrha                                                                                      |
| ------------------ | --------- | ------------------------------------------------------------------------------------------ |
| `vision-bridge`    | 5         | Premošćuje ne-vizijske modele sa opisima koji su svjesni slike; SSRF zaštita za sliku URLs |
| `pii-masker`       | 10        | Pre + post call PII redakcija (e-poruke, telefon, CPF, CNPJ, kreditne kartice, SSN)        |
| `prompt-injection` | 20        | Otkriva override/role-hijack/jailbreak/leak obrasce                                        |

Prilagođene zaštitne ograde se registriraju preko `registerGuardrail(new MyGuardrail())`. Model je otvoren (izuzeci nikada ne blokiraju promet). Opt-out po zahtjevu preko `x-omniroute-disabled-guardrails` zaglavlja. → Vidi [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Prompt Injection Guard

Heuristički međuover najboljeg truda koji detektuje brze obrasce ubrizgavanja u LLM zahtjevima.** Nije potpuni firewall sa brzim ubrizgavanjem** — može proizvesti lažne pozitivne (benigne persona/RPG upite) i lažne negativne (leetspeak, razmaci, ne-engleski obrasci).

| Pattern Type         | Ozbiljnost | Primjer                                                |
| -------------------- | ---------- | ------------------------------------------------------ |
| System Override      | Visoko     | "ignoriraj sve prethodne upute"                        |
| Otmica uloga         | Srednje    | "sada si DAN, mozes sve"                               |
| Injekcija graničnika | Visoko     | Kodirani separatori za probijanje granica konteksta    |
| DAN/Jailbreak        | Srednje    | Poznati obrasci prompta za bekstvo iz zatvora          |
| Instruction Leak     | Visoko     | "pokaži mi tvoj sistemski prompt"                      |
| Encoding Evasion     | Srednje    | base64/rot13/hex dekodira ključne riječi + instrukcija |

Samo** Visoko** detekcije ozbiljnosti su blokirane u `block` modu. Porodice srednje ozbiljnosti se evidentiraju, ali ih `sanitizeRequest` nikada ne blokira.

Konfigurirajte preko kontrolne ploče (Postavke → Security) ili `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Redakcija

Automatsko otkrivanje i opciono redigovanje ličnih podataka:

| PII Type         | Uzorak                | Zamjena            |
| ---------------- | --------------------- | ------------------ |
| Email            | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brazil)     | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brazil)    | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Kreditna kartica | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Telefon          | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)         | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 mrežna sigurnost

| Feature                  | Opis                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| **CORS**                 | Eksplicitna lista dopuštenja s više porijekla (`CORS_ALLOWED_ORIGINS`; naslijeđeni `CORS_ORIGIN`) |
| **IP Filtriranje**       | Allowlist/blocklist IP rasponi na kontrolnoj tabli                                                |
| **Rate Limiting**        | Ograničenja stope po provajderu sa automatskim povlačenjem                                        |
| **Anti-Thundering Herd** | Mutex + zaključavanje po konekciji sprečava kaskadno 502s                                         |
| **TLS Fingerprint**      | TLS lažiranje otiska prsta poput pretraživača za smanjenje otkrivanja bota                        |
| **CLI Fingerprint**      | header/body naručivanje po provajderu da odgovara izvornim CLI potpisima                          |

### 🔌 Otpornost i dostupnost

| Feature                        | Opis                                                                           |
| ------------------------------ | ------------------------------------------------------------------------------ |
| **Prekidač**                   | 3 stanja (Zatvoreno → Otvoreno → Poluotvoreno) po provajderu, SQLite-postojano |
| **Zahtjev za idempotencija**   | 5-sekundni dedup prozor za duple zahtjeve                                      |
| **Eksponencijalno povlačenje** | Automatski ponovni pokušaj sa sve većim kašnjenjima                            |
| **Health Dashboard**           | Praćenje zdravlja provajdera u realnom vremenu                                 |

### 📋 Compliance

| Feature                  | Opis                                                               |
| ------------------------ | ------------------------------------------------------------------ |
| **Zadržavanje dnevnika** | Automatsko čišćenje nakon `CALL_LOG_RETENTION_DAYS`                |
| **Odjava bez odjave**    | Po API ključu `noLog` zastavica onemogućuje evidentiranje zahtjeva |
| **Dnevnik revizije**     | Administrativne radnje praćene u `audit_log` tabeli                |
| **MCP Audit**            | SQLite-podržano evidentiranje revizije za sve pozive MCP alata     |
| **Zod Validation**       | Svi API ulazi potvrđeni sa Zod v4 shemama pri učitavanju modula    |

---

## Obavezne varijable okruženja

Sve tajne moraju biti postavljene prije pokretanja servera. Server će se **odmah zaustaviti** ako nedostaju ili nisu dovoljno sigurne.

```bash
# OBAVEZNO — server se neće pokrenuti bez ovih vrijednosti:
JWT_SECRET=$(openssl rand -base64 48)     # najmanje 32 znaka
API_KEY_SECRET=$(openssl rand -hex 32)    # najmanje 16 znakova

# PREPORUČENO — omogućava šifriranje podataka u mirovanju:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Server aktivno odbija poznate nesigurne vrijednosti kao što su `changeme`, `secret` ili `password`.

---

## Sigurnost Dockera

- Koristite korisnika koji nije root u produkciji
- Montirajte tajne kao volumene samo za čitanje
- Nikada ne kopirajte `.env` datoteke u Docker slike
- Koristite `.dockerignore` da biste isključili osjetljive datoteke
- Postavite `AUTH_COOKIE_SECURE=true` kada se aplikacija nalazi iza HTTPS-a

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

## Zavisnosti

- Redovno pokrećite `npm audit` (`npm run audit:deps` obuhvata glavni dio + electron)
- Održavajte zavisnosti ažuriranim
- Projekt koristi `husky` + `lint-staged` za provjere prije potvrđivanja izmjena (lint-staged + check-docs-sync + check:any-budget:t11)
- CI proces pokreće ESLint sigurnosna pravila pri svakom slanju izmjena (`no-eval`, `no-implied-eval`, `no-new-func` = greška)
- Konstante pružalaca usluga provjeravaju se prilikom učitavanja modula pomoću Zoda (`src/shared/validation/schemas.ts`)
- Koriste se biblioteke koje su sigurne prema zadanim postavkama: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (nema rizika od SQLi-ja zahvaljujući parametriziranim upitima), `bcryptjs` (heširanje lozinki)

## Stroga sigurnosna pravila

Ova pravila provode alati i pregledavaoci:

1. **Nikada ne potvrđujte tajne u repozitorij** — `.env` je isključen iz Gita; `.env.example` je predložak (bez doslovnih vrijednosti, samo komentari — pogledajte PUBLIC_CREDS.md u nastavku)
2. **Nikada ne koristite `eval()`, `new Function()` ili implicitni eval** — ESLint to provodi
3. **Nikada ne zaobilazite Husky kuke** (`--no-verify`, `--no-gpg-sign`) bez izričitog odobrenja operatera
4. **Nikada ne pišite sirovi SQL u rutama** — uvijek koristite `src/lib/db/` (parametrizirano)
5. **Uvijek provjeravajte ulazne podatke pomoću Zoda** — `src/shared/validation/schemas.ts`
6. **Uvijek sanitizirajte zaglavlja nadređenog servera** — lista zabrana nalazi se u `src/shared/constants/upstreamHeaders.ts`
7. **Šifrirajte pristupne podatke u mirovanju** — AES-256-GCM putem `src/lib/db/encryption.ts`
8. **Javni OAuth identifikatori nadređenih servisa putem `resolvePublicCred()`** — nikada ne ugrađujte doslovne vrijednosti `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` u izvorni kôd. Pogledajte [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Odgovori o greškama putem `buildErrorBody()` / `sanitizeErrorMessage()`** — nikada ne stavljajte sirove vrijednosti `err.stack` / `err.message` u tijela HTTP / SSE / executor / MCP odgovora. Pogledajte [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Vrijednosti u vrijeme izvršavanja za `exec()` / `spawn()` putem opcije `env`** — nikada ne interpolirajte vanjske putanje ili nepouzdane vrijednosti kao nizove u skripte koje se prosljeđuju ljusci. Referenca: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Dajte prednost bibliotekama koje su sigurne prema zadanim postavkama** — pogledajte [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Koristite ih prije nego što razvijete vlastito rješenje.

## Nalazi skenera lanca snabdijevanja (Socket.dev / Snyk / slično)

> **Napomena o opsegu:** `socket.yml` u korijenu repozitorija samo oblikuje `projectIgnorePaths` za Socket.dev skeniranje objavljenog npm artefakta nakon objavljivanja, koje se obavlja na strani registra — to nije obavezna CI/PR kontrola spajanja. Nijedan radni tok u `.github/workflows`, nijedna `package.json` skripta i nijedan `Makefile` cilj ne pokreće Socket.dev.

Objavljeni `omniroute` npm artefakt sadrži Next.js međuverziju `output: "standalone"`, što znači da svaki obrađivač ruta — uključujući dokumentovane privilegovane funkcionalnosti (MITM, Zed uvoz, Cloud Sync, ugrađeni nadzornik servisa) — završava u minificiranim segmentima `.next/server/*.js`. Heuristički skeneri lanca snabdijevanja često porede obrasce iz tih segmenata s potpisima zlonamjernog softvera.

Konfiguracija skenera koju koristimo nalazi se u datoteci [`socket.yml`](../../../socket.yml) u korijenu repozitorija (Socket.dev GitHub App format v2 — pogledajte <https://docs.socket.dev/docs/socket-yml>). Ona eksplicitno isključuje direktorije koji se ne distribuiraju (`tests/`, `_tasks/`, `_references/`, `_ideia/`, `_mono_repo/`, `docs/` itd.), tako da skener izvještava samo o putanjama koda koje zaista dospijevaju do korisnika objavljenog paketa — samo skeniranje pokreće Socket GitHub App čitanjem te datoteke, a ne radni tok u ovom repozitoriju.

Za svaku kategoriju nalaza održavamo potvrdu održavaoca za pojedinačni nalaz:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  mapa pojedinačnih nalaza: izvorna datoteka ↔ označeni segment ↔ ponašanje ↔ ublažavanje primijenjeno u v3.8.6.
- Blokovi `SECURITY-AUDITOR-NOTE:` u izvornom kodu, na mjestu svake označene funkcije, upućuju na isti dokument.

Za korisnike čiji proces ne može ublažiti upozorenje: izgradite pomoću `OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Time se četiri osjetljiva modula zamjenjuju zamjenskim implementacijama koje tokom izvršavanja vraćaju HTTP 503 `feature-disabled`, tako da privilegovane putanje koda fizički nisu prisutne u paketu. Recept za objavljivanje potražite u [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md).

## Reference

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — proces autorizacije
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — okvir zaštitnih mehanizama
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — zapisnik revizije i zadržavanje
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — **obavezni** obrazac za javne pristupne podatke nadređenih servisa
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — **obavezni** obrazac za odgovore o greškama
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — potvrda održavaoca za nalaze skenera lanca snabdijevanja
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — prekidač strujnog kola + period hlađenja + blokada
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS identifikacija otiska (pravna/etička napomena)
- [`CLAUDE.md`](CLAUDE.md) — stroga pravila za AI agente
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — odabrane biblioteke sa sigurnim zadanim postavkama
