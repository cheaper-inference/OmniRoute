# Remote Mode (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Endesha CLI ya `omniroute` kwenye kompyuta yako huku OmniRoute yenyewe ikiendeshwa mahali pengine
(VPS, seva ya nyumbani, mashine nyingine kwenye Tailnet yako). Unaingia mara moja kwa
`omniroute connect`, na kuanzia hapo **kila** amri ya CLI inalenga seva hiyo ya mbali
— amri zilezile, matokeo yaleyale, ila zinatekelezwa kwenye seva ya mbali.

Hakuna zana ya pili ya kusakinisha: hali ya mbali ni CLI ya kawaida ya `omniroute`
pamoja na **tokeni za ufikiaji** zenye upeo maalum.

```bash
npm install -g omniroute                 # CLI ya kawaida
omniroute connect 192.168.0.15           # ingia (nenosiri → tokeni yenye upeo)
omniroute models list                    # ← sasa huorodhesha modeli za SEVA YA MBALI
omniroute configure codex                # ← huandika wasifu wa ndani wa Codex kutoka kwenye katalogi ya mbali
```

---

## Jinsi inavyofanya kazi

```
kompyuta yako                            OmniRoute ya mbali (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI ya omniroute   │  POST /api/cli/connect  (nenosiri → tokeni)        │
│  muktadha: vps     │ ───────────────►  │ hutengeneza tokeni ya ufikiaji │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ kila njia ya usimamizi, upeo   │
│ huandika usanidi   │ ◄───────────────  │ hukaguliwa kulingana na tokeni│
│ NDANI YA KOMPYUTA  │                   └───────────────────────────────┘
└────────────────────┘
```

- **Muktadha** huhifadhi seva moja kila mmoja (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` hubadilisha seva inayotumika; `default` ni ya ndani.
- **Tokeni za ufikiaji** (`oma_live_…`) huidhinisha amri za usimamizi. Ni
  tofauti na funguo za API za uinferensi (`sk-…`, zinazotumika kwa `/v1/chat/completions`).
- Ni hashi ya SHA-256 ya tokeni pekee inayohifadhiwa upande wa seva. Maandishi halisi huonyeshwa
  **mara moja tu**, wakati wa kuunda.

---

## Inaunganisha

### Na nenosiri la usimamizi (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Mtiririko wa nenosiri huweka sawa** admin** ishara kwa chaguo-msingi (unashikilia nenosiri, kwa hivyo tayari una udhibiti kamili). Upeo wa chini na `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Chaguzi: `--port <p>` (wakati mwenyeji hana), `--name <ctx>` (jina la muktadha), `--scope read|write|admin`. URL kamili inaheshimiwa kama-ilivyo: `omniroute connect https://omni.example.com`.

Seva inapowasha uthibitishaji wa dashibodi wa vipengele viwili (Mipangilio → Usalama), nenosiri pekee limekataliwa: CLI kisha huuliza msimbo kutoka kwa programu ya uthibitishaji (au msimbo wa kurejesha). Ipitishe mbele na `--totp <code>` kwa matumizi yasiyo ya mwingiliano.

Mtiririko wa nenosiri hufuata sera ya kuingia katika dashibodi. Wakati OIDC ndiyo njia pekee ya kuingia, au kuingia kwa ufunguo pekee kumewashwa, `omniroute connect` inakataliwa na `403` kwa njia sawa na kuingia kwa nenosiri la dashibodi; katika hali ya nenosiri pekee bado inafanya kazi kutoka kwa seva pangishi yenyewe. Tumia tokeni iliyotayarishwa awali badala yake (sehemu inayofuata).

### Na ishara iliyotengenezwa hapo awali

Tengeneza tokeni iliyopangwa kwenye dashibodi (au na `omniroute tokens create`) na ubandike — hakuna nenosiri linalohitajika:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI huithibitisha kupitia `GET /api/cli/whoami` na kuihifadhi kama muktadha amilifu.

---

## Upeo

Viwango vitatu, vya ngazi (`admin ⊃ write ⊃ read`):

| Upeo    | Inaweza kufanya                                                                       |
| ------- | ------------------------------------------------------------------------------------- |
| `read`  | kuorodhesha/kukagua — `models list`, `providers status`, `logs`, `usage`, `cost`      |
| `write` | read **+** kusanidi/kutekeleza — `setup-codex`, `keys add`, `config set`, mikusanyiko |
| `admin` | write **+** kusimamia — CRUD ya `tokens`, kuongeza providers, services, policy, oauth |

Seva hubaini upeo unaohitajika na kila njia kutokana na mbinu ya HTTP
(`GET`→read, mabadiliko→write) pamoja na orodha ya ruhusa ya admin kwa sehemu nyeti
(mabadiliko ya `/api/cli/tokens`, `/api/providers`, `/api/oauth`, `/api/services`, …).
Tokeni yenye upeo usiotosha hupokea `403` pamoja na ujumbe ulio wazi.

> Njia zinazoanzisha michakato (`/api/services/*`, `/api/mcp/*`, …) hubaki
> **kwa loopback pekee** — tokeni ya mbali haiwezi kamwe kuzifikia, bila kujali upeo.

---

## Kuunganisha Antigravity kwenye usakinishaji wa mbali

Antigravity hutumia skrini ya idhini ya Google ya firstparty/nativeapp. Google hutoa
msimbo wa uidhinishaji tu wakati **uelekezaji upya wa loopback**
(`http://127.0.0.1:<port>/callback`) **unaweza kufikiwa kutoka kwenye kivinjari
kinachoidhinisha kuingia**. Kwenye usakinishaji wa VPS wa mbali, loopback hiyo iko
kwenye seva, si kwenye kompyuta yako, kwa hivyo skrini ya idhini **hukwama milele na
haitoi msimbo kamwe** — mbinu mbadala ya kawaida ya "kubandika URL ya callback" haina
chochote cha kubandika. (Hiki ni kizuizi cha upande wa Google: kukwama huku pia
hutokea katika proksi yoyote inayotumia kiteja cha eneo-kazi cha Antigravity
kilichojumuishwa, si OmniRoute pekee.)

Dashibodi hugundua hili kabla hujakwama: kufungua **Providers → Antigravity →
Connect** kutoka kwenye anwani isiyo localhost hubadilisha arifa ya jumla ya "nakili
URL ya callback" na suluhisho mbili zilizo hapa chini, kila moja ikiwa na host na
port yako ambazo tayari zimejazwa. (Anwani ya LAN pia inahesabika —
`192.168.x.x` si localhost kuhusiana na callback hii.)

Kuna njia mbili zinazotumika rasmi za kuunganisha Antigravity kwenye OmniRoute ya
mbali.

### Chaguo A — kisaidizi cha kuingia cha ndani (kinapendekezwa)

Endesha OAuth kwenye **kompyuta yako mwenyewe**, ambako `127.0.0.1` inaweza
kufikiwa. Kisaidizi huwasiliana na Google moja kwa moja, kwa hivyo mchakato wa
idhini hukamilika mahali ambapo toleo la dashibodi haliwezi.

**Ikiwa tayari umeunganishwa** (`omniroute connect <host>`), hakuna kitu cha
kunakili — kisaidizi huwasilisha kitambulisho kwenye usakinishaji huo kwa niaba
yako:

```bash
# Kwenye kompyuta yako ya NDANI (inahitaji Node.js + kivinjari):
omniroute connect 192.168.0.15        # mara moja — huunda tokeni ya muktadha yenye wigo wa msimamizi
npx omniroute login antigravity
#   ↳ hufungua idhini ya Google, hunasa callback kwenye port ya loopback ya ndani,
#     huibadilisha, na hutuma kitambulisho kwa POST kwenye muktadha unaotumika:
#
#   Antigravity imeunganishwa kwenye http://192.168.0.15:20128 (muunganisho abc123).
#   Hakuna cha kubandika — unaweza kufunga terminali hii.
```

Utumaji hutokea kiotomatiki wakati wowote muktadha unaotumika unapoelekeza kwenye
kompyuta nyingine. Ulazimishe kwa njia yoyote ukitumia `--push` / `--no-push`, au
lenga muktadha mahususi ukitumia `--context <name>`.

**Ikiwa kompyuta yako haiwezi kufikia VPS** (imezuiwa na ngome, hakuna SSH, au
kompyuta imetengwa kabisa na mtandao), kisaidizi bado hufanya kazi — kwa hakika
_kinahitaji_ Google pekee. Tumia `--no-push`, au uruhusu tu utumaji ushindwe:
kitarejea kwenye kuchapisha blob badala ya kutupilia mbali uidhinishaji ambao tayari
umekamilisha.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Kisha, kwenye dashibodi ya **mbali**: **Providers → Antigravity → Connect**, na
ubandike blob ya `omniroute-cred-v1.…` kwenye sehemu ya **Step 2** (inakubali URL ya
callback au blob ya kitambulisho). OmniRoute huisimbua, huendesha mchakato wa
kuanzisha Cloud Code upande wa seva, na huhifadhi muunganisho.

> Blob ina tokeni ya kuonyesha upya — ishughulikie kama nenosiri. Kwenye njia ya
> utumaji, hutumwa mara moja kupitia muunganisho uliothibitishwa wa muktadha wako;
> kwenye njia ya kubandika, hutumwa kupitia muunganisho wa dashibodi yako. Kwa njia
> yoyote ile, huhifadhiwa ikiwa imesimbwa fiche inapokuwa katika hifadhi, na utumaji
> uliofanikiwa kamwe hauichapishi kwenye terminali yako.

Chaguo za amri: `--no-browser` (chapisha URL badala ya kuifungua kiotomatiki),
`--port <n>` (weka port ya loopback), `--timeout <ms>`, `--push` / `--no-push`
(batilisha uwasilishaji wa kiotomatiki), `--context <name>` (lenga muktadha
mahususi).

### Chaguo B — handaki la usambazaji wa ndani la SSH

Ikiwa una ufikiaji wa SSH kwenye VPS, sambaza port ya dashibodi ili callback ya
loopback ielekezwe tena kwenye seva kupitia handaki:

```bash
# Kwenye kompyuta yako ya NDANI:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# kisha fungua http://localhost:20128 kwenye kivinjari chako cha NDANI na uunganishe Antigravity
# kama kawaida — uelekezaji upya wa 127.0.0.1:20128/callback sasa unaifikia VPS kupitia SSH.
```

Kwa sababu unaifikia dashibodi kupitia `localhost:20128`, idhini ya Google
hukamilika na callback huwasilishwa kwenye seva kupitia handaki hilohilo — hakuna
blob inayohitajika. Weka handaki wazi hadi muunganisho uonyeshwe kuwa unatumika.

Tofauti na watoa huduma wenye loopback maalum walio hapa chini, **usambazaji mmoja
unatosha** hapa: callback ya Antigravity hutumia port yenyewe ya dashibodi, kwa
hivyo hakuna port ya pili inayomhusu mtoa huduma ambayo inahitaji handaki.

> Njia mbadala isiyohitaji kiolesura kabisa (hakuna kisaidizi wala handaki) ni
> kusanidi vitambulisho vyako **mwenyewe** vya wavuti vya Google OAuth pamoja na URL
> ya msingi ya umma; angalia vigeu vya mazingira vya OAuth vya mtoa huduma. Chaguo
> mbili zilizo hapo juu hazihitaji usanidi wa ziada wa Google.

---

## Inaunganisha Codex / Grok kwenye usakinishaji wa mbali (watoa huduma za kitanzi kisichobadilika)

Codex, xAI (`xai-oauth`) na Grok CLI (`grok-cli`) kusajili a** fasta** loopback `redirect_uri` na programu yao ya juu ya OAuth. OmniRoute haiwezi kuibadilisha — mtoa huduma hutuma kivinjari kila mara kwa anwani ile ile yenye msimbo mgumu:

| Mtoa huduma | Upigaji simu usiobadilika mtoa huduma anaelekeza kwa |
| ----------- | ---------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                    |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                    |

`localhost` hapo maana yake** mashine inayoendesha kivinjari** , wakati seva ya kurudi nyuma ya OmniRoute ya PKCE inasikiliza kwenye** seva** kitanzi nyuma. Fungua dashibodi kwenye anwani ya LAN kama `http://192.168.0.15:20128` na hizo mbili hazikutana kamwe: nambari ya uidhinishaji inawasilishwa kwa kompyuta yako ndogo `localhost:1455`, ambapo hakuna kitu kinachosikilizwa, na mtoa huduma anashindwa kuingia bila kuibua hitilafu.

Dashibodi hutambua hili kabla ya kufungua dirisha ibukizi na kuonyesha amri ya handaki badala ya kuruhusu kuingia kushindwe kimya kimya (#8046).

### Rekebisha — mbele** zote mbili** bandari

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Wachezaji wawili wa mbele wanahitajika, na kusambaza moja tu bado kunashindwa:

- **`20128`** (bandari ya dashibodi) hufanya asili ya kweli-mwenyeji wa ndani, ambayo ndiyo hufanya OmniRoute ianzishe seva ya kurudi nyuma PKCE hata kidogo — asili LAN haifikii tawi hilo kamwe.
- **`1455`** (mlango maalum wa kurudi nyuma wa mtoaji) ni mahali ambapo kivinjari kinatumwa tena; lazima ipitie kwa kitanzi cha seva.

Badilisha `1455` kwa `56121`/`56122` unapounganisha xAI au Grok CLI, na `20128` kwa mlango wako halisi wa dashibodi. Weka handaki wazi hadi muunganisho uonekane kuwa amilifu.

> **Hakuna ufikiaji wa SSH ?** Codex na Grok CLI pia hukubali ishara iliyobandikwa — the** Bandika Ufunguo wa API** /** Ingiza auth.json** tab kwenye kidirisha cha kuunganisha. Njia hiyo haina kurudi nyuma kwa kitanzi, kwa hivyo inafanya kazi kutoka kwa asili yoyote. Codex pia inakubali ishara ya ufikiaji wazi au blob ya kipindi cha `~/.codex/auth.json`. Ishara isiyo wazi ya ufikiaji ya kibinafsi Codex (`at-...`) huenda kwenye** Tokeni ya ufikiaji** kichupo. Akaunti inaangaliwa kabla tokeni kuhifadhiwa. Tokeni ina maisha marefu na inapaswa kuzungushwa, hata wakati mtoaji hajatoa muda wa kuisha. Kufuta muunganisho wa ndani hakubatilishi tokeni ya juu ya mkondo. Batilisha kwa https://chatgpt.com/admin/access-tokens. Huu ni uoanifu na kitambulisho rasmi cha uwekaji wa faragha unaoaminika, si uidhinishaji. Ukurasa mahususi wa ishara za ufikiaji kwa sasa unaelezea nafasi za kazi za Biashara na Biashara; hati za uthibitishaji za jumla Codex bado zinaelezea Enterprise.

---

## Kusimamia tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ inaonyesha siri MARA MOJA; ikili sasa
omniroute tokens list                 # imefichwa: id, name, scope, prefix, status, expiry
omniroute tokens revoke <id|prefix>   # batilisha mara moja
omniroute tokens scopes               # eleza wigo tatu
```

Amri za `tokens` zinahitaji kitambulisho cha **admin**. Unaweza pia kusimamia tokens kwenye dashboard chini ya **Settings → Access Tokens** (unda, batilisha, nakili-mara-moja).

Token haiwezi kamwe kutengenezwa ikiwa na haki zaidi kuliko muumbaji wake anazo. Token ya `admin` inaweza kuundwa tu na operator: kipindi cha dashboard, CLI ya ndani kwenye server yenyewe, au `omniroute connect` pamoja na nenosiri. Credentials za mashine (access token ya `admin`, au ufunguo wa API wenye wigo wa `manage`/`admin`) zinaweza kutengeneza tokens za `write` na `read` pekee. Zikiomba `--scope admin`, zinarudisha `403`. Kuzima kuingia hakufungui utengenezaji: access token ya wigo wowote ni credential ambayo njia zinazohitaji uthibitishaji kila wakati zinaikubali, kwa hiyo wito usiojulikana unapata `401` katika wigo wowote.

---

## Kusanidi CLI ya usimbaji kutoka katalogi ya mbali

`omniroute configure` inasoma katalogi hai ya modeli ya **server inayotumika** na kuandika config kwenye mashine **yako**.

```bash
omniroute configure codex
#   Watoa huduma: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Imeandika ~/.codex/glm52.config.toml
#   Itumie:  codex --profile glm52

# bila mwingiliano
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# weka modeli inayotumika mara kwa mara juu kabisa ya kichaguzi cha mwingiliano
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Kichaguzi kinahifadhi model IDs pekee (kamwe si URLs wala credentials) kwenye faili ya ndani `model-preferences.json`, kikigawanywa kwa muktadha na lengo la CLI. Vipendwa vinaonyeshwa kabla ya chaguo za hivi karibuni; tumia `--unfavorite` kuondoa modeli iliyochaguliwa kutoka orodha ya muktadha/lengo hilo.

Profile iliyoandikwa inarejelea ufunguo wa inference kupitia env var (`OMNIROUTE_API_KEY`). Siri haiandikwi kwenye diski kamwe. Kwa usanidi wa msingi wa Codex wa mara moja (kizuizi cha `[model_providers.omniroute]`), tazama [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Kuzindua CLI dhidi ya mbali (bila kuandika config)

`omniroute run <target>` pia inaheshimu muktadha unaotumika: base URL ya mbali na credential ya muktadha huingizwa kwenye mchakato uliozinduliwa pekee.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Onyesha kwa usahihi kile kitakachozinduliwa (majina ya env KEY pekee, si thamani):
omniroute run codex --dry-run --json
```

Malengo: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (chanzo kimoja: `bin/cli/cli-manifest.mjs`). Qwen na Gemini zinaendeshwa kwenye nyumba ya muda iliyotengwa inayofutwa wakati wa kutoka, kwa hiyo uzinduzi hauguswi kamwe, wala haumwagi kwenye, usanidi wako binafsi wa zana.

### Amri za usanidi kwa kila CLI

Kila CLI inayoungwa mkono ina amri ya usanidi inayofahamu mbali (zote zinaheshimu muktadha unaotumika, au `--remote <url> --api-key <key>`):

| CLI         | Amri                       | Inachoandika                                                                                                                                                                                        |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profaili za `~/.codex/<name>.config.toml` (kwa kila modeli)                                                                                                                                         |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (kwa kila modeli)                                                                                                                                         |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json`: mtoa huduma `omniroute` anayeoana na openai pamoja na kila modeli ya katalogi (endesha `opencode -m omniroute/<model>`)                                         |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (hali ya CLI) + inachapisha mipangilio ya kiendelezi cha VS Code ya kubandika (inayooana na OpenAI, Base URL **bila** `/v1`)                             |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + mipangilio ya VS Code `kilocode.*`: inayooana na OpenAI, Base URL **pamoja na** `/v1`                                                                       |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI): `provider: openai`, `apiBase` **pamoja na** `/v1`, ufunguo kupitia `${{ secrets.OMNIROUTE_API_KEY }}`                                     |
| Cursor      | `omniroute setup-cursor`   | inachapisha hatua za ndani ya programu (Settings → Models → Override OpenAI Base URL **pamoja na** `/v1` + ufunguo + modeli). Config ya Cursor ni SQLite isiyoeleweka, kwa hiyo ni chat panel pekee |
| Roo Code    | `omniroute setup-roo`      | inaandika JSON ya kuingiza ya Roo (`~/.omniroute/roo-settings.json`) + inaweka `roo-cline.autoImportSettingsPath` + inachapisha hatua za UI (inayooana na OpenAI, Base URL **pamoja na** `/v1`)     |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json`: mtoa huduma `openai-compat`, `base_url` **pamoja na** `/v1`, ufunguo kupitia `$OMNIROUTE_API_KEY`                                                                     |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.omniroute`, `api_url` **pamoja na** `/v1`, Zed inasoma ufunguo kutoka `$OMNIROUTE_API_KEY` (haujawahi kuandikwa)                  |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **bila** `/v1` + `GOOSE_MODEL`) + env recipe                                                                                 |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **bila** `/v1` + `model: openai/<id>`) + env recipe (`aider --message --yes`)                                                                                |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` ingizo la V4 `modelProviders.openai` + `OMNIROUTE_API_KEY` katika `~/.qwen/.env`                                                                                            |

```bash
# OpenCode (mtoa huduma anayeoana na openai, modeli zote za katalogi, VPS ya mbali)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # weka modeli zinazolingana pekee
opencode -m omniroute/glm/glm-5.2 "..."          # hamisha OMNIROUTE_API_KEY kwanza
```

> OpenCode pia ina integration tajiri zaidi ya **plugin**: `omniroute setup opencode` (sasa inazingatia mbali kupitia `--remote`) husakinisha `@omniroute/opencode-plugin`.
> `setup-opencode` ni mbadala mwepesi unaooana na OpenAI. Ufunguo wa API unarejelewa kupitia `{env:OMNIROUTE_API_KEY}`, haujawahi kuandikwa kwenye diski.
>
> Kwenye OpenCode v2, tumia `@omniroute/opencode-plugin-v2` badala yake: orodha ile ile ya modeli, mkataba tofauti wa loader. Inasoma ufunguo kutoka kwenye hifadhi ya credentials ya OpenCode yenyewe pale integration inapounganishwa, kwa hiyo gateway ya mbali haihitaji ufunguo wowote ndani ya `opencode.json`.

---

## Kudhibiti contexts (badilisha kati ya seva)

**Context** ni seva iliyohifadhiwa (baseUrl + credential + scope). `omniroute connect` huunda moja na kuifanya iwe hai; kuanzia hapo kila amri huilenga. Dhibiti na ubadilishe kati yao kwa kutumia `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Badilisha seva** — kila amri inayofuata inafuata context hai:

```bash
omniroute contexts use vps         # → all commands now hit the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Ongeza context mwenyewe** (badala ya `connect`), kagua, au badilisha jina:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Ondoa context** — huomba uthibitisho; pitisha `--yes` kuiruka (inahitajika kwa scripts / shells zisizoingiliana, ambazo vinginevyo hukataa salama):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) haiwezi kuondolewa. Kuondoa context hai hurudi kwenye `default`. Kidokezo: kuondoa context huondoa tu credential iliyohifadhiwa **ndani** — batilisha token kwenye seva kwa kutumia `omniroute tokens revoke <id>` ili kukata kabisa ufikiaji.

**Hamisha / ingiza contexts** (k.m. kuzihamisha kati ya mashine). Uhamishaji huacha credentials kwa chaguo-msingi, ikiwemo credentials zilizohifadhiwa na file fallback. Tumia `--include-secrets` waziwazi wakati nakala rudufu inayoweza kubebeka yenye credentials inahitajika:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` hutatua marejeleo ya keychain kabla ya kuhamisha na hushindwa ikiwa credential yoyote iliyorejelewa haiwezi kusomwa. `--no-secrets` daima hupewa kipaumbele. Faili za kuhamisha huandikwa kwa atomiki na mode `0600`. Chukulia uhamishaji waziwazi wenye siri kama nyenzo ya siri. Kwenye mifumo isiyo na kichwa bila keychain ya OS inayoweza kutumika, CLI hurudi kwenye `config.json` na mode `0600` na huchapisha onyo la mara moja; uhamishaji wa chaguo-msingi hubaki umefichwa katika hali hii.

---

## Ukaguzi wa haraka wa mwanzo hadi mwisho

Mzunguko unaoweza kunakiliwa na kubandikwa ili kuthibitisha usanidi wa mbali kutoka mwanzo — unganisha, unda
tokeni yenye upeo, elekeza amri, rudi kwenye muktadha wa awali, kisha vunja usanidi. Badilisha
`192.168.0.15` na jina la mwenyeji/IP ya seva yako (Tailscale, LAN, au URL ya umma ya
`https://…`).

```bash
# 1. Unganisha (nenosiri → tokeni ya admin, imehifadhiwa kama muktadha unaokuwa amilifu)
omniroute connect 192.168.0.15                 # au: --key oma_live_xxxx  (hakuna nenosiri)
omniroute contexts current                     # huonyesha seva ya mbali + upeo

# 2. Itumie — sasa amri za usimamizi hutekelezwa dhidi ya seva ya mbali
omniroute tokens create --name laptop --scope read   # unda tokeni yenye upeo finyu zaidi
omniroute tokens list                                 # orodha iliyofichwa kwa kiasi, kutoka seva ya mbali

# 3. Badilisha kwenda na kurudi
omniroute contexts use default                 # → ndani
omniroute contexts use 192-168-0-15            # → mbali tena (jina kutoka `contexts list`)

# 4. Vunja usanidi. KUMBUKA: `contexts remove` hufuta kitambulisho cha NDANI pekee —
#    HAIbatilishi tokeni kwenye seva. Batilisha kwenye seva kwanza ikiwa
#    unataka kusitisha ufikiaji kikamilifu.
omniroute tokens revoke <id|prefix>            # husitisha ufikiaji kwenye seva
omniroute contexts remove 192-168-0-15 --yes   # futa muktadha wa ndani (hata ukiwa amilifu → hurudi kwenye default), bila ombi la uthibitisho
```

> `--yes` hufanya `contexts remove` isiwe ya mwingiliano (inahitajika kwenye hati/CI; bila
> hiyo, shell isiyoingiliana hukataa kwa usalama badala ya kukwama). Kuondoa muktadha
> **amilifu** hurudisha matumizi kwenye `default` kiotomatiki.

---

## Maelezo ya usalama

- Token katika maandishi wazi huonyeshwa mara moja pekee; ni heshi ya SHA-256 pekee inayohifadhiwa (sawa na funguo za API).
- `omniroute connect` hutumia tena kufungiwa baada ya majaribio mengi ya kuingia yasiyofaulu pamoja na uwekaji kumbukumbu za ukaguzi.
- Pendelea HTTPS au Tailnet kwa usafirishaji; host tupu hutumia `http://`
  kwa chaguo-msingi kwa urahisi wa LAN/Tailscale — pitisha URL kamili ya `https://…` ili kutumia TLS.
- Faili ya muktadha wa ndani inayopendekezwa ni `~/.omniroute/config.json` (`chmod 600`)
  iliyo na `credentialRef` pekee; token yenyewe huhifadhiwa katika mfumo wa
  kuhifadhi vitambulisho wa OS (`keytar`) na kamwe haichapishwi katika kumbukumbu. Usakinishaji usio na kiolesura bila
  mfumo asilia wa kuhifadhi vitambulisho unaofanya kazi hutumia faili hiyo hiyo ya `0600` kama mbadala wa moja kwa moja na
  hutoa onyo mara moja. Tumia `omniroute contexts migrate --yes` baada ya kusakinisha
  backend ya mfumo wa kuhifadhi vitambulisho.

---

## Vituo vya API (rejeleo)

| Mbinu  | Njia                  | Uthibitishaji                 | Wigo                                  |
| ------ | --------------------- | ----------------------------- | ------------------------------------- |
| POST   | `/api/cli/connect`    | nenosiri; 2FA ikiwa imewashwa | — (ya umma, inayolindwa kwa nenosiri) |
| GET    | `/api/cli/whoami`     | tokeni ya ufikiaji            | kusoma                                |
| GET    | `/api/cli/tokens`     | tokeni ya ufikiaji            | msimamizi                             |
| POST   | `/api/cli/tokens`     | tokeni ya ufikiaji            | msimamizi                             |
| DELETE | `/api/cli/tokens/:id` | tokeni ya ufikiaji            | msimamizi                             |

Tazama [openapi.yaml](../openapi.yaml) kwa miundo kamili.
