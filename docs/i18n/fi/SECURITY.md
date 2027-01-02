# Security Policy (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Haavoittuvuuksista ilmoittaminen

Jos löydät tietoturvahaavoittuvuuden OmniRoute, ilmoita siitä vastuullisesti:

1. **DO NOT** avaa julkinen GitHub ongelma
2. Käytä [GitHub Security Advisories -ohjeita](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Sisällytä: kuvaus, kopiointivaiheet ja mahdollinen vaikutus

## Vastausaikataulu

| Vaihe                   | Tavoite                   |
| ----------------------- | ------------------------- |
| Kuittaus                | 48 tuntia                 |
| Luokittelu ja arviointi | 5 työpäivää               |
| Korjausjulkaisu         | 14 työpäivää (kriittinen) |

## Tuetut versiot

| Versio  | Tuen tila                                            |
| ------- | ---------------------------------------------------- |
| 3.9.x   | 🗓️ Suunniteltu — LTS-haara (`stable/v3`), katso alta |
| 3.8.x   | ✅ Aktiivinen                                        |
| 3.7.x   | ✅ Tietoturvatuki                                    |
| < 3.7.0 | ❌ Ei tuettu                                         |

<a id="lts-support-window-v39x"></a>

## LTS -tukiikkuna (v3.9.x)

3.8.59 jälkeen seuraava versio on** 3.9.0** , joka avaa pitkän aikavälin tukilinjan `stable/v3` -haarassa (katso [`ROADMAP.md`](../../../ROADMAP.md) → "Vaihe 3 — v3.9.0 LTS").

- **Mitä `stable/v3` saa:** virheenkorjauksia, tietoturvakorjauksia ja toimittajapäivityksiä. Uudet ominaisuudet siirtyvät v4-kanavalle; LTS linja on vakaus ensin. `npm install omniroute` ( `latest` dist-tag) pysyy v3:ssa koko v4-jakson ajan.
- **Ikkunan kesto:** `stable/v3` vastaanottaa** tietoturvakorjauksia ja kriittisiä regressioita 12 kuukauden ajan 3.9.0-leikkauksen jälkeen tai 90 päivää sen jälkeen, kun v4.0.0 on julkaistu `latest` — -muodossa sen mukaan kumpi on myöhempi** . Tuloksena oleva päättymispäivä kirjataan 3.9.0:n julkaisutietoihin ja [`ROADMAP.md`](../../../ROADMAP.md), kun leikkaus tapahtuu.
- **LTS -rivin haavoittuvuuden ilmoittaminen:** sama kanava kuin mikä tahansa muu versio — yksityinen [GitHub Security Advisory](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), ei koskaan julkinen asia. Sano mitä versiota testasit (esimerkiksi `3.9.2`); korjaukset laskeutuvat `stable/v3` ja siirretään eteenpäin v4:ään.
- **Turvallisuuden perusviiva LTS -leikkauksessa:** mitattu skannerin tila, reittivartija ja julkiset valtuustiedot tallennetaan [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Turvallisuusarkkitehtuuri

OmniRoute toteuttaa monikerroksisen suojausmallin:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 Authentication & Authorization

| Ominaisuus                    | Toteutus                                                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Kojelautaan kirjautuminen** | Salasanaan perustuva todennus JWT tunnuksilla (HttpOnly evästeet)                                                                         |
| **API Key Auth**              | HMAC-allekirjoitetut avaimet CRC tarkistuksella                                                                                           |
| **OAuth 2.0 + PKCE**          | Palveluntarjoajakohtainen browser/device OAuth käyttää PKCE, kun sitä tuetaan; vain tuotavat Devin tunnistetiedot käsitellään erikseen.   |
| **Token Refresh**             | Automaattinen OAuth-tunnuksen päivitys ennen vanhenemista                                                                                 |
| **Suojatut evästeet**         | `AUTH_COOKIE_SECURE=true` HTTPS-ympäristöihin                                                                                             |
| **Authz Pipeline**            | Reitin luokitus (PUBLIC / CLIENT_API / MANAGEMENT) — katso `docs/architecture/AUTHZ_GUIDE.md`                                             |
| **Reittivartijatasot**        | 3-tasoinen malli hallintareiteille (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — katso `docs/security/ROUTE_GUARD_TIERS.md`              |
| **Manage-Scope MCP**          | `/api/mcp/*`-etäkäyttö API-näppäimillä ja `manage`-säteellä; `/api/cli-tools/runtime/*` pysyy tiukkana silmukana. Katso ROUTE_GUARD_TIERS |
| **MCP Scopes**                | Yksityiskohtaiset laajuudet (read:health, write:combos, execute:completions jne.) — katso `docs/frameworks/MCP-SERVER.md`                 |

### 🛡️ lepotilassa

Kaikki SQLite tallennetut arkaluontoiset tiedot salataan käyttämällä**AES-256-GCM** salausavaimen johdolla:

- API-avaimet, pääsytunnukset, päivitystunnukset ja ID-tunnukset
- Versiomuoto: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Läpivientitila (plaintext), kun `STORAGE_ENCRYPTION_KEY` ei ole asetettu

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Guardrails Framework

OmniRoute toimittaa kuumalla uudelleenladattavan** suojakaiteiden rekisteri** (`src/lib/guardrails/`) 3 sisäänrakennetulla suojakaiteella prioriteetin mukaan:

| Suojakaide         | Prioriteetti | Tarkoitus                                                                                   |
| ------------------ | ------------ | ------------------------------------------------------------------------------------------- |
| `vision-bridge`    | 5            | Siltaa ei-näön mallit kuvatietoisilla kuvauksilla; SSRF-suojaus kuvalle URLs                |
| `pii-masker`       | 10           | Ennen + jälkeistä puhelua PII-muokkaus (sähköpostit, puhelin, CPF, CNPJ, luottokortit, SSN) |
| `prompt-injection` | 20           | Tunnistaa override/role-hijack/jailbreak/leak-kuviot                                        |

Mukautetut suojakaiteet rekisteröidy `registerGuardrail(new MyGuardrail())` kautta. Malli on epäonnistunut (poikkeukset eivät koskaan estä liikennettä). Pyyntökohtainen poisto `x-omniroute-disabled-guardrails` otsikon kautta. → Katso [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Prompt Injection Guard

Paras heuristinen väliohjelmisto, joka havaitsee nopeat injektiomallit LLM pyynnöissä.** Ei täydellinen pikaruiskutuspalomuuri** — voi tuottaa vääriä positiivisia (hyvänlaatuisia persona/RPG-kehotteita) ja vääriä negatiivisia (leetspeak, välilyönnit, ei-englanninkieliset kuviot).

| Kuvion tyyppi       | Vakavuus      | Esimerkki                                          |
| ------------------- | ------------- | -------------------------------------------------- |
| Järjestelmän ohitus | Korkea        | "ohita kaikki aikaisemmat ohjeet"                  |
| Rooli Hijack        | Keskikokoinen | "Olet nyt DAN, voit tehdä mitä tahansa"            |
| Erotin-injektio     | Korkea        | Koodatut erottimet kontekstin rajojen rikkomiseksi |
| DAN/Jailbreak       | Keskikokoinen | Tunnetut jailbreak-kehotemallit                    |
| Ohjevuoto           | Korkea        | "näytä järjestelmäkehote"                          |
| Koodaus Evasion     | Keskikokoinen | base64/rot13/hex purkaa +-ohjeiden avainsanoja     |

Vain** Korkea** vakavuuden tunnistukset estetään `block` tilassa. Keskivakavuudet perheet kirjataan lokiin, mutta `sanitizeRequest` ei koskaan estä niitä.

Määritä kojelaudan (Settings → Security) tai `.env` kautta:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Editointi

Henkilökohtaisten tietojen automaattinen tunnistus ja valinnainen poistaminen:

| PII tyyppi      | Kuvio                 | Vaihto             |
| --------------- | --------------------- | ------------------ |
| Sähköposti      | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brasilia)  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brasilia) | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Luottokortti    | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Puhelin         | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)        | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 Network Security

| Ominaisuus             | Kuvaus                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| **CORS**               | Eksplisiittinen eri alkuperä sallittujen luettelo (`CORS_ALLOWED_ORIGINS`; vanha `CORS_ORIGIN`) |
| **IP suodatus**        | Allowlist/blocklist IP on kojelaudassa                                                          |
| **Rate Limiting**      | Palveluntarjoajakohtaiset hintarajoitukset automaattisella peruutuksella                        |
| **Anti-ukkosen lauma** | Mutex + liitäntäkohtainen lukitus estää 502:n kaskadiation                                      |
| **TLS Sormenjälki**    | Selaimen kaltainen TLS-sormenjälkihuijaus vähentää botin havaitsemista                          |
| **CLI Sormenjälki**    | Palveluntarjoajakohtainen header/body tilaus vastaamaan alkuperäisiä CLI-allekirjoituksia       |

### 🔌 Resilience & Saatavuus

| Ominaisuus                     | Kuvaus                                                             |
| ------------------------------ | ------------------------------------------------------------------ |
| **Katkaisija**                 | 3-tila (Suljettu → Open → Half-Open) per toimittaja, SQLite-pysyvä |
| **Pyydä Idempotenssia**        | 5 sekunnin dedup-ikkuna päällekkäisille pyynnöille                 |
| **Eksponentiaalinen peruutus** | Automaattinen uudelleenyritys kasvavilla viiveillä                 |
| **Terveyden hallintapaneeli**  | Reaaliaikainen palveluntarjoajan terveydentilan seuranta           |

### 📋-yhteensopivuus

| Ominaisuus                     | Kuvaus                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------- |
| **Lokin säilyttäminen**        | Automaattinen puhdistus `CALL_LOG_RETENTION_DAYS` jälkeen                     |
| **Ei kirjautumista - Opt-out** | API-avainta kohti `noLog`-lippu poistaa pyyntöjen kirjaamisen käytöstä        |
| **Tarkastusloki**              | Hallinnollisia toimia seurataan `audit_log` taulukossa                        |
| **MCP Audit**                  | SQLite-tuettu tarkastusloki kaikille MCP työkalukutsuille                     |
| **Zod Validointi**             | Kaikki API-tulot on validoitu Zod v4 -skeemoilla moduulin kuormituksen aikana |

---

## Vaaditut ympäristömuuttujat

Kaikki salaisuudet on asetettava ennen palvelimen käynnistämistä. Palvelin **keskeyttää käynnistyksen välittömästi**, jos niitä puuttuu tai ne ovat heikkoja.

```bash
# PAKOLLINEN — palvelin ei käynnisty ilman näitä:
JWT_SECRET=$(openssl rand -base64 48)     # vähintään 32 merkkiä
API_KEY_SECRET=$(openssl rand -hex 32)    # vähintään 16 merkkiä

# SUOSITELTU — mahdollistaa levossa olevien tietojen salauksen:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Palvelin hylkää aktiivisesti tunnetusti heikot arvot, kuten `changeme`, `secret` ja `password`.

---

## Docker-tietoturva

- Käytä tuotannossa muuta kuin root-käyttäjää
- Liitä salaisuudet vain luku -taltioina
- Älä koskaan kopioi `.env`-tiedostoja Docker-levykuviin
- Sulje arkaluonteiset tiedostot pois käyttämällä `.dockerignore`-tiedostoa
- Aseta `AUTH_COOKIE_SECURE=true`, kun palvelin on HTTPS-yhteyden takana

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

## Riippuvuudet

- Suorita `npm audit` säännöllisesti (`npm run audit:deps` kattaa pääprojektin ja Electronin)
- Pidä riippuvuudet ajan tasalla
- Projekti käyttää `husky`- ja `lint-staged`-paketteja ennen commitia suoritettaviin tarkistuksiin (lint-staged + check-docs-sync + check:any-budget:t11)
- CI-putki suorittaa ESLintin tietoturvasäännöt jokaisen push-toiminnon yhteydessä (`no-eval`, `no-implied-eval`, `no-new-func` = virhe)
- Palveluntarjoajien vakiot validoidaan moduulia ladattaessa Zodilla (`src/shared/validation/schemas.ts`)
- Käytössä ovat oletusarvoisesti turvalliset kirjastot: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (ei SQLi-riskiä parametrisoitujen kyselyiden ansiosta), `bcryptjs` (salasanojen hajautus)

## Ehdottomat tietoturvasäännöt

Työkalut ja tarkastajat valvovat näiden sääntöjen noudattamista:

1. **Älä koskaan tallenna salaisuuksia commitiin** — `.env` on ohitettu gitissä; `.env.example` on mallipohja (ei literaaleja, vain kommentteja — katso PUBLIC_CREDS.md alta)
2. **Älä koskaan käytä `eval()`- tai `new Function()`-kutsua tai epäsuoraa eval-toimintoa** — ESLint valvoo tätä
3. **Älä koskaan ohita Husky-koukkuja** (`--no-verify`, `--no-gpg-sign`) ilman operaattorin nimenomaista hyväksyntää
4. **Älä koskaan kirjoita raakaa SQL:ää reitteihin** — käytä aina `src/lib/db/`-rajapintaa (parametrisoitu)
5. **Validoi syötteet aina Zodilla** — `src/shared/validation/schemas.ts`
6. **Puhdista ylävirran otsakkeet aina** — estolista tiedostossa `src/shared/constants/upstreamHeaders.ts`
7. **Salaa tunnistetiedot levossa** — AES-256-GCM tiedoston `src/lib/db/encryption.ts` kautta
8. **Käsittele ylävirran julkiset OAuth-tunnisteet `resolvePublicCred()`-funktion kautta** — älä koskaan sisällytä lähdekoodiin `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com`-literaaleja. Katso [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Muodosta virhevastaukset `buildErrorBody()`- / `sanitizeErrorMessage()`-funktioilla** — älä koskaan sisällytä käsittelemätöntä `err.stack`- / `err.message`-arvoa HTTP- / SSE- / executor- / MCP-vastausten runkoihin. Katso [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Välitä `exec()`- / `spawn()`-kutsujen ajonaikaiset arvot `env`-valinnalla** — älä koskaan interpoloi ulkoisia polkuja tai epäluotettavia arvoja merkkijonoina komentotulkille välitettäviin komentosarjoihin. Viite: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Suosi oletusarvoisesti turvallisia kirjastoja** — katso [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Käytä niitä ennen oman toteutuksen tekemistä.

## Toimitusketjuskannerin havainnot (Socket.dev / Snyk / vastaavat)

> **Laajuushuomautus:** tietovaraston juuressa oleva `socket.yml` määrittää ainoastaan Socket.dev-palvelun `projectIgnorePaths`-asetuksen julkaistun npm-artefaktin rekisteripuolen julkaisunjälkeistä tarkistusta varten — se ei ole pakotettu CI-/PR-yhdistämisen portti. Mikään `.github/workflows`-työnkulku, `package.json`-skripti tai `Makefile`-kohde ei käynnistä Socket.dev-palvelua.

Julkaistu `omniroute`-npm-artefakti sisältää Next.js:n `output: "standalone"`
-koontiversion, mikä tarkoittaa, että jokainen reitinkäsittelijä — mukaan lukien dokumentoidut etuoikeutetut
ominaisuudet (MITM, Zed-tuonti, Cloud Sync, sulautettu palveluvalvoja) — päätyy
`.next/server/*.js`-hakemiston pienennettyihin osiin. Heuristiset toimitusketjuskannerit
vertaavat näitä osia usein haittaohjelmien allekirjoituksiin hahmontunnistuksen avulla.

Käyttämämme skannerimääritys sijaitsee tietovaraston juuressa tiedostossa
[`socket.yml`](../../../socket.yml) (Socket.dev GitHub App -muoto v2 — katso
<https://docs.socket.dev/docs/socket-yml>). Se sulkee nimenomaisesti pois
toimitukseen kuulumattomat hakemistot (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/` jne.), jotta skanneri raportoi vain koodipoluista, jotka
tosiasiassa päätyvät julkaistun version käyttäjille — itse tarkistuksen suorittaa Socket
GitHub App lukemalla kyseisen tiedoston, ei tämän tietovaraston työnkulku.

Ylläpidämme jokaiselle havaintoluokalle havaintokohtaista ylläpitäjän vahvistusta:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  havaintokohtainen kartoitus: lähdetiedosto ↔ merkitty osa ↔ toiminta ↔ versiossa v3.8.6
  toteutettu lievennys.
- Lähdekoodin sisäiset `SECURITY-AUDITOR-NOTE:`-lohkot jokaisen merkityn funktion kohdalla
  viittaavat samaan asiakirjaan.

Käyttäjät, joiden putkessa hälytystä ei voida lieventää, voivat koota version komennolla
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Tämä korvaa neljä
arkaluonteista moduulia tynkämoduuleilla, jotka palauttavat suorituksen aikana HTTP 503
`feature-disabled` -vastauksen, joten etuoikeutetut koodipolut puuttuvat fyysisesti paketista.
Julkaisuohje on asiakirjassa [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md).

## Viitteet

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — valtuutusputki
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — suojakaiteiden kehys
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — tarkastusloki ja säilytys
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — **pakollinen** malli julkisille ylävirran tunnistetiedoille
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — **pakollinen** malli virhevastauksille
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — ylläpitäjän vahvistus toimitusketjuskannerin havainnoille
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — katkaisija + jäähdytysjakso + lukitus
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS-sormenjälkitunnistus (oikeudellinen/eettinen huomautus)
- [`CLAUDE.md`](CLAUDE.md) — ehdottomat säännöt tekoälyagenteille
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — kuratoidut oletusarvoisesti turvalliset kirjastot
