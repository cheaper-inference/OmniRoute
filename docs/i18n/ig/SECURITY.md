# Security Policy (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Ịkọpụta adịghị ike

Ọ bụrụ na ị chọpụta adịghị ike nchekwa na OmniRoute, biko kọọ ya nke ọma:

1. **DO NOT** mepee okwu GitHub ọha
2. Jiri [GitHub Ndụmọdụ nchekwa](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Gụnye: nkọwa, usoro mmeputakwa na mmetụta nwere ike ime

## Oge Nzaghachi

| Usoro           | Ebumnuche                   |
| --------------- | --------------------------- |
| Nkwenye nnata   | Awa 48                      |
| Nnyocha & Ntụle | Ụbọchị ọrụ 5                |
| Mwepụta Ndozi   | Ụbọchị ọrụ 14 (dị oke mkpa) |

## Ụdị Ndị A Na-akwado

| Ụdị     | Ọnọdụ Nkwado                                       |
| ------- | -------------------------------------------------- |
| 3.9.x   | 🗓️ Ezubere — ahịrị LTS (`stable/v3`), lee n'okpuru |
| 3.8.x   | ✅ Na-arụ ọrụ                                      |
| 3.7.x   | ✅ Nchekwa                                         |
| < 3.7.0 | ❌ Anaghị akwado ya                                |

<a id="lts-support-window-v39x"></a>

## windo nkwado LTS (v3.9.x)

Mgbe 3.8.59 ọzọ version bụ** 3.9.0** , nke na-emepe ahịrị nkwado ogologo oge na ngalaba `stable/v3` (lee [`ROADMAP.md`](../../../ROADMAP.md) → "Phase 3 — v3.9.0 LTS").

- **Ihe `stable/v3` na-enweta:** ndozi ahụhụ, patches nche na mmelite ndị na-eweta. Ihe ọhụrụ na-aga na ọwa v4; ahịrị LTS bụ nkwụsi ike-mbụ. `npm install omniroute` (mkpado `latest` dist) na-anọ na v3 n'oge okirikiri v4 dum.
- **Ogologo oge windo:** `stable/v3` na-anata** ndozi nchekwa na ntughari dị egwu maka ọnwa 12 ka ebipụchara 3.9.0, ma ọ bụ ruo ụbọchị 90 ka ebipụtara v4.0.0 dị ka `latest` — nke ọ bụla mechara.** . A na-edekọ ụbọchị ngwụcha arụpụta na ndetu ntọhapụ 3.9.0 yana na [`ROADMAP.md`](../../../ROADMAP.md) mgbe mbelata ahụ mere.
- **Na-ekwupụta adịghị ike na ahịrị LTS :** otu ọwa dị ka ụdị ọ bụla ọzọ — [ndụmọdụ nchekwa GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new) nkeonwe, ọ nweghị nsogbu ọhaneze. Kwuo ụdị nke ị nwalere (dịka ọmụmaatụ `3.9.2`); na-edozi ala na `stable/v3` ma na-ebugharị ya na v4.
- **Ntọala nchekwa na mbelata LTS :** steeti nyocha tụrụ atụ, ndị nche ụzọ na ihe akaebe ọha na-edekọ na [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Nchebe Architecture

OmniRoute na-emejuputa ụkpụrụ nchekwa ọtụtụ:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 Nyocha & ikike

| Njirimara            | Mmejuputa                                                                                                                                               |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nbanye dashboard** | Nyocha dabere na okwuntughe nwere akara JWT ( kuki HttpOnly )                                                                                           |
| **API Key Auth**     | Igodo bịanyere aka na HMAC nwere nkwado CRC                                                                                                             |
| **OAuth 2.0 + PKCE** | browser/device OAuth kpọmkwem onye na-eweta na-eji PKCE ebe akwadoro; A na-edozi nzere Devin naanị mbubata iche iche.                                   |
| **Token nweta ume**  | Ntugharị akara OAuth akpaghị aka tupu ọ kubie ume                                                                                                       |
| **Kuki echekwara**   | `AUTH_COOKIE_SECURE=true` maka gburugburu HTTPS                                                                                                         |
| **Ọkụ ọkpọkọ Authz** | Nkewa ụzọ (PUBLIC / CLIENT_API / MANAGEMENT) — hụ `docs/architecture/AUTHZ_GUIDE.md`                                                                    |
| **Tiers nche ụzọ**   | Ụdị 3-tier maka ụzọ njikwa (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — lee `docs/security/ROUTE_GUARD_TIERS.md`                                      |
| **Jikwaa-Scope MCP** | Nweta ohere `/api/mcp/*` dịpụrụ adịpụ site na igodo API nwere oghere `manage` ; `/api/cli-tools/runtime/*` na-anọsi ike-loopback. Lee ROUTE_GUARD_TIERS |
| **MCP Scopes**       | Mpempe akwụkwọ granular (gụọ: ahụike, dee: combos, mebie: mmecha, wdg) — hụ `docs/frameworks/MCP-SERVER.md`                                             |

### 🛡️ izo ya ezo na ezumike

A na-ejiri ezoro ezo data niile nwere mmetụta nke echekwara na SQLite**AES-256-GCM** ya na mwepụta igodo scrypt:

- igodo API, akara ohere, akara ume ọhụrụ na akara ID
- Ụdị ụdịdị: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Ụdị ngafe (ederede doro anya) mgbe edoghị `STORAGE_ENCRYPTION_KEY`

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Guardrails Framework

OmniRoute na-ebupụ ihe na-ekpo ọkụ na-ebugharị** guardrails ndekọ** (`src/lib/guardrails/`) nwere ụzọ nchekwa 3 arụnyere n'ime ya nyere iwu ka ọ bụrụ nke mbụ:

| Ụgbọ okporo ígwè   | Ibu ụzọ | Ebumnuche                                                                              |
| ------------------ | ------- | -------------------------------------------------------------------------------------- |
| `vision-bridge`    | 5       | Akwado ụdị ndị na-abụghị ọhụụ na nkọwa nke mara ihe oyiyi; SSRF nchebe maka oyiyi URLs |
| `pii-masker`       | 10      | Pre + biputere oku PII redaction (email, ekwentị, CPF, CNPJ, kaadị kredit, SSN)        |
| `prompt-injection` | 20      | Na-achọpụta ụkpụrụ override/role-hijack/jailbreak/leak                                 |

Ndebanye aha okporo ụzọ nche omenala site na `registerGuardrail(new MyGuardrail())`. Ihe nlereanya a na-ada-emeghe (wepu anaghị egbochi okporo ụzọ). Mwepu nke ọ bụla site na nkụnye eji isi `x-omniroute-disabled-guardrails`. → Lee [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 ngwa ngwa nchebe injection

Mgbalị kacha mma heuristic middleware nke na-achọpụta usoro ịgba ọgwụ ngwa ngwa na arịrịọ LLM.** Ọ bụghị firewall ịgbanye ngwa ngwa zuru oke** — nwere ike iwepụta ihe nrịbama ụgha (benign persona/RPG kpaliri) na adịghị mma (leetspeak, spacing, na-abụghị nke Bekee).

| Ụdị Ụdị                 | Ogo   | Ọmụmaatụ                                       |
| ----------------------- | ----- | ---------------------------------------------- |
| Mkpuchi Sistemu         | Elu   | " leghara ntuziaka niile gara aga"             |
| Mwepu ọrụ               | Ọkara | "Ị bụ ugbu a DAN, ị nwere ike ime ihe ọ bụla"  |
| Ịgba ọgwụ mgbochi       | Elu   | Ihe nkesa agbakwunyere iji mebie oke okirikiri |
| DAN/Jailbreak           | Ọkara | Usoro ozugbo jailbreak ama ama                 |
| Ntuzi aka               | Elu   | "Gosi m ngwa ngwa sistemụ gị"                  |
| Na-etinye koodu evasion | Ọkara | base64/rot13/hex decode + ntuziaka isiokwu     |

Naanị** Elu** egbochiri nchọpụta ike na ọnọdụ `block`. Ezinụlọ ndị dị oke njọ na-abanye n'akwụkwọ mana `sanitizeRequest` anaghị egbochi ya.

Hazie site na dashboard (Ntọala → ) ma ọ bụ `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Mgbanwe

Nchọpụta akpaaka na ngbanwe nke ozi enwere ike ịmata onwe ya:

| PII Ụdị         | Ụkpụrụ                | Ndochi             |
| --------------- | --------------------- | ------------------ |
| Email           | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brazil)    | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brazil)   | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Kaadị akwụmụgwọ | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Ekwentị         | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)        | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 netwọkụ

| Njirimara                       | Nkọwa                                                                              |
| ------------------------------- | ---------------------------------------------------------------------------------- |
| **CORS**                        | Ndepụta ohere nke ụzọ obe pụtara (`CORS_ALLOWED_ORIGINS`; ihe nketa `CORS_ORIGIN`) |
| **IP nzacha**                   | Allowlist/blocklist IP dị na dashboard                                             |
| **Oke oke**                     | Oke ọnụego onye na-eweta ya na nkwụghachi akpaka                                   |
| **Ahịhịa mgbochi égbè eluigwe** | Mutex + mkpọchi njikọ ọ bụla na-egbochi cascading 502s                             |
| **TLS mkpịsị aka**              | Nchọgharị dị ka TLS mkpịrịsị mkpịsị aka iji belata nchọpụta bot                    |
| **CLI mkpịsị aka**              | Onye na-eweta header/body na-enye iwu ka ọ dabara na mbinye aka CLI nke ala        |

### 🔌 Resilience & Nnweta

| Njirimara               | Nkọwa                                                                    |
| ----------------------- | ------------------------------------------------------------------------ |
| **Ihe mgbaji sekit**    | 3-steeti (mechie → Mepee → Half-Open) kwa onye na-eweta, SQLite nọgidere |
| **Rịọ enweghị ike**     | Window ewepụrụ nkeji 5 nke abụọ maka arịrịọ oyiri                        |
| **Exponential Backoff** | Nwaagharịa na akpaghị aka na-abawanye igbu oge                           |
| **Dashboard ahụike**    | Nleba anya ahụike onye na-eweta oge                                      |

### 📋

| Njirimara            | Nkọwa                                                          |
| -------------------- | -------------------------------------------------------------- |
| **Njide ndekọ**      | Nchacha akpaaka ka emechara `CALL_LOG_RETENTION_DAYS`          |
| **Enweghị-wepụ pụọ** | Igodo API nke `noLog` ọkọlọtọ na-egbochi ntinye akwụkwọ arịrịọ |
| **Ndekọ nyocha**     | Edere omume nchịkwa na tebụl `audit_log`                       |
| **MCP Audit**        | Ndekọ nyocha nke SQLite kwadoro maka oku ngwaọrụ MCP niile     |
| **nkwado Zod**       | Ntinye API niile kwadoro ya na Zod v4 schemas na ibu modul     |

---

## Ihe Mgbanwe Gbasara G gburugburu Ebe Ọrụ A Chọrọ

A ga-edozirịrị ihe nzuzo niile tupu ịmalite sava ahụ. Sava ahụ ga-**akwụsị ozugbo** ma ọ bụrụ na ha adịghị ma ọ bụ na ha esighị ike.

```bash
# A CHỌRỌ — sava agaghị amalite ma ndị a adịghị:
JWT_SECRET=$(openssl rand -base64 48)     # opekata mpe mkpụrụedemede 32
API_KEY_SECRET=$(openssl rand -hex 32)    # opekata mpe mkpụrụedemede 16

# A NA-ATỤ ARO — na-eme ka izochi data mgbe echekwara ya kwe omume:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Sava ahụ na-ajụ ụkpụrụ ndị a maara na ha esighị ike, dịka `changeme`, `secret`, ma ọ bụ `password`.

---

## Nchekwa Docker

- Jiri onye ọrụ na-abụghị root na production
- Tinye ihe nzuzo dịka volumes ndị a na-agụ naanị
- Eṅomila faịlụ `.env` n'ime Docker images
- Jiri `.dockerignore` wepụ faịlụ ndị nwere ozi nzuzo
- Tọọ `AUTH_COOKIE_SECURE=true` mgbe HTTPS dị n'ihu ya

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

## Ihe Ndị Ọ Dabere Na Ha

- Na-eme `npm audit` mgbe niile (`npm run audit:deps` na-enyocha main + electron)
- Na-emelite ihe ndị ọ dabere na ha
- Project a na-eji `husky` + `lint-staged` maka nyocha tupu commit (lint-staged + check-docs-sync + check:any-budget:t11)
- CI pipeline na-agba iwu nchekwa ESLint na push ọ bụla (`no-eval`, `no-implied-eval`, `no-new-func` = njehie)
- A na-eji Zod enyocha constants nke provider mgbe a na-ebunye module (`src/shared/validation/schemas.ts`)
- Ọ na-eji libraries ndị nwere nchekwa dịka ndabara: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (enweghị ihe ize ndụ SQLi n'ihi parameterized queries), `bcryptjs` (ịtụgharị okwuntughe ka ọ bụrụ hash)

## Iwu Nchekwa Siri Ike

Ngwaọrụ na ndị na-enyocha ọrụ na-amanye ka e soro iwu ndị a:

1. **Etinyela ihe nzuzo na commit ma ọlị** — git na-eleghara `.env` anya; `.env.example` bụ template (enweghị literals, naanị comments — lee PUBLIC_CREDS.md n'okpuru)
2. **Ejila `eval()`, `new Function()`, ma ọ bụ implied eval ma ọlị** — ESLint na-amanye iwu a
3. **Agafela Husky hooks ma ọlị** (`--no-verify`, `--no-gpg-sign`) na-enweghị nkwado doro anya sitere n'aka onye na-ahụ maka sistemụ
4. **Edekwala raw SQL na routes ma ọlị** — na-agafe na `src/lib/db/` mgbe niile (parameterized)
5. **Jiri Zod nyochaa inputs mgbe niile** — `src/shared/validation/schemas.ts`
6. **Hichaa upstream headers mgbe niile** — denylist dị na `src/shared/constants/upstreamHeaders.ts`
7. **Zoo credentials mgbe echekwara ha** — AES-256-GCM site na `src/lib/db/encryption.ts`
8. **Upstream OAuth identifiers ọha site na `resolvePublicCred()`** — etinyela `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` literals ozugbo na source ma ọlị. Lee [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Ziga error responses site na `buildErrorBody()` / `sanitizeErrorMessage()`** — etinyela raw `err.stack` / `err.message` na HTTP / SSE / executor / MCP response bodies ma ọlị. Lee [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Runtime values nke `exec()` / `spawn()` site na option `env`** — ejila string interpolation tinye external paths ma ọ bụ ụkpụrụ ndị a na-atụkwasịghị obi n'ime scripts a na-ebufe na shell ma ọlị. Ntụaka: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Họrọ libraries ndị nwere nchekwa dịka ndabara** — lee [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Buru ụzọ jiri ha kama ịrụ nke gị.

## Nchọpụta nke nyocha agbụ-ọkọnọ (Socket.dev / Snyk / ndị yiri ha)

> **Ndetu gbasara oke:** `socket.yml` dị na mgbọrọgwụ ebe nchekwa ahụ na-ahazi naanị `projectIgnorePaths` maka nyocha Socket.dev nke na-eme n'akụkụ ndekọ mgbe e bipụtachara ngwugwu npm ahụ — ọ bụghị ọnụ ụzọ mmanye CI/PR maka ijikọ mgbanwe. Ọ dịghị workflow dị na `.github/workflows`, ọ dịghị script `package.json`, ọ dịghịkwa target `Makefile` na-akpọ Socket.dev.

Ngwugwu npm `omniroute` e bipụtara na-agụnye build Next.js `output: "standalone"`,
nke pụtara na route handler ọ bụla — gụnyere atụmatụ nwere ikike pụrụ iche e dere
akwụkwọ maka ha (MITM, mbubata Zed, Cloud Sync, onye nlekọta ọrụ agbakwunyere) —
na-abanye na chunks `.next/server/*.js` e wedatara nha. Ndị nyocha agbụ-ọkọnọ
na-eji usoro heuristic na-ejikarị ụkpụrụ ndị ahụ atụnyere chunks ahụ na akara malware.

Nhazi nyocha anyị na-eji dị na [`socket.yml`](../../../socket.yml) n'ime mgbọrọgwụ
ebe nchekwa ahụ (usoro Socket.dev GitHub App v2 — lee
<https://docs.socket.dev/docs/socket-yml>). Ọ na-ewepụ n'ụzọ doro anya
directories ndị anaghị eso na mbipụta (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/`, wdg.) ka onye nyocha ahụ kọọ naanị maka ụzọ code ndị
na-erute n'ezie n'aka ndị ọrụ nke mbipụta ahụ — Socket GitHub App na-agụ faịlụ
ahụ bụ ya na-ebute nyocha ahụ, ọ bụghị workflow dị n'ebe nchekwa a.

Maka ụdị nchọpụta ọ bụla, anyị na-edobe nkwenye onye nlekọta maka nchọpụta ọ bụla:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  map maka nchọpụta ọ bụla: faịlụ isi mmalite ↔ chunk e nyere akara ↔ omume ↔ mbelata ihe ize ndụ
  etinyere na v3.8.6.
- Blọk `SECURITY-AUDITOR-NOTE:` dị n'ime isi mmalite n'ebe function ọ bụla e nyere
  akara na-atụghachi aka n'otu akwụkwọ ahụ.

Maka ndị ọrụ pipeline ha na-enweghị ike ime ka ọkwa ịdọ aka ná ntị dị nro: jiri
`OMNIROUTE_BUILD_PROFILE=minimal npm run build` mee build. Nke a na-eji stubs
dochie modules anọ ahụ nwere mmetụta pụrụ iche, ndị na-eweghachi HTTP 503
`feature-disabled` n'oge runtime, ya mere ụzọ code ndị nwere ikike pụrụ iche
adịghị n'anụ ahụ n'ime bundle ahụ. Lee
[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)
maka usoro mbipụta ahụ.

## Nrụtụaka

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — pipeline ikike
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — framework mgbochi nchekwa
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — ndekọ audit na njigide
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — ụkpụrụ **dị mkpa** maka credentials upstream ọha
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — ụkpụrụ **dị mkpa** maka nzaghachi njehie
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — nkwenye onye nlekọta maka nchọpụta nke nyocha agbụ-ọkọnọ
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — circuit breaker + cooldown + lockout
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS fingerprinting (ọkwa gbasara iwu/ụkpụrụ omume)
- [`CLAUDE.md`](CLAUDE.md) — iwu siri ike maka ndị nnọchi anya AI
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — libraries secure-by-default a họpụtara nke ọma
