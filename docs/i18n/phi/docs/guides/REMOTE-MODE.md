# Remote Mode (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Patakbuhin ang `omniroute` CLI sa iyong laptop habang OmniRoute mismo ay tumatakbo sa ibang lugar (isang VPS, isang home server, isa pang makina sa iyong Tailnet). Mag-log in ka ng isang beses gamit ang `omniroute connect`, at mula noon ang mga utos CLI ay nagta-target sa malayong server — parehong mga utos, parehong output, naisakatuparan lamang laban sa remote. Ang ilan ay maaari lamang kumilos sa machine na pinapatakbo nila: tingnan [ang Mga Command na nananatili sa iyong makina](#commands-that-stay-on-your-machine).

Walang pangalawang tool na mai-install: ang remote mode ay ang regular `omniroute` CLI plus scoped** mga token sa pag-access** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Paano ito gumagana

```
iyong laptop                             remote OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (password → token)         │
│  konteksto: vps    │ ───────────────►  │ lumilikha ng access token na  │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ may saklaw; bawat management   │
│ nagsusulat ng mga  │ ◄───────────────  │ route ay sinusuri ayon sa      │
│ config NANG LOKAL  │                   │ saklaw ng token                │
└────────────────────┘                   └───────────────────────────────┘
```

- Ang mga **konteksto** ay nag-iimbak ng tig-isang server (`~/.omniroute/config.json`, `chmod 600`).
  Inililipat ng `omniroute contexts use <name>` ang aktibong server; lokal ang `default`.
- Ang mga **access token** (`oma_live_…`) ang nagbibigay-pahintulot sa mga management command. Naiiba ang mga ito
  sa mga inference API key (`sk-…`, ginagamit para sa `/v1/chat/completions`).
- Tanging ang SHA-256 hash ng token ang iniimbak sa server. Ipinapakita ang plaintext nang
  **isang beses** lamang, sa paggawa nito.

---

## Kumokonekta

### Gamit ang password ng pamamahala (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Ang daloy ng password ay mints an** admin** token bilang default (hahawakan mo ang password, kaya mayroon ka nang ganap na kontrol). Downscope na may `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Mga Pagpipilian: `--port <p>` (kapag wala ang host), `--name <ctx>` (pangalan ng konteksto), `--scope read|write|admin`. Ang isang buong URL ay pinarangalan bilang-ay: `omniroute connect https://omni.example.com`.

Kapag pinagana ng server ang dashboard na two-factor authentication (Mga Setting → Security), ang password lang ay tatanggihan: ang CLI ay humihingi ng code mula sa authenticator app (o isang recovery code). Ipasa ito sa harap gamit `--totp <code>` para sa hindi interactive na paggamit.

Ang daloy ng password ay sumusunod sa patakaran sa pag-sign in ng dashboard. Kapag OIDC ay ang tanging path sa pag-sign-in, o ang passkey-only na pag-login ay naka-on, `omniroute connect` ay tinatanggihan ng `403` sa parehong paraan ng pag-login ng password sa dashboard; sa passkey-only mode ay gumagana pa rin ito mula sa mismong host. Gumamit na lang ng paunang nabuong token (susunod na seksyon).

### Gamit ang isang paunang nabuong token

Bumuo ng scoped token sa dashboard (o may `omniroute tokens create`) at i-paste ito — walang password na kailangan:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

Pinapatunayan ito ng CLI sa pamamagitan ng `GET /api/cli/whoami` at sine-save ito bilang aktibong konteksto.

---

## Saklaw

Tatlong antas, hierarchical (`admin ⊃ write ⊃ read`):

| Saklaw  | Magagawa                                                                                        |
| ------- | ----------------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                       |
| `write` | basahin**+** configure/apply — `setup-codex`, `config set`, combos                              |
| `admin` | magsulat**+** pamahalaan — `tokens` CRUD, magdagdag ng mga provider, serbisyo, patakaran, oauth |

Inihihinuha ng server ang saklaw na kailangan ng bawat ruta mula sa HTTP method (`GET` → read, mutations → write) at isang admin allowlist para sa mga sensitibong surface (`/api/cli/tokens`, `/api/providers` at `/api/provider-nodes` mutations, `/api/oauth`, `/api/services`, …). Tingnan [ang Management Authentication](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Ang isang token na may hindi sapat na saklaw ay makakakuha ng `403` na may malinaw na mensahe.

> Nananatili ang mga rutang nagdudulot ng mga proseso (`/api/services/*`, `/api/mcp/*`, …).** loopback-lamang** — ang isang malayuang token ay hindi kailanman makakarating sa kanila, anuman ang saklaw.

---

## Mga utos na nananatili sa iyong makina

Gumagana ang mga utos na ito sa database, sa mga file o sa mga proseso ng makina na pinapatakbo nila:

| Utos                                                                                                                                                               | Para sa malayong server, gamitin                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (naaabot ito ng `keys add` para sa isang katugmang node) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                                  |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                                     |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                                    |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                         |
| `status`                                                                                                                                                           | `health`                                                                            |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | ang parehong utos, sa makina na iyon                                                |

Kapag pinangalanan mo ang isang malayuang server ng `--context` o `--base-url`, hihinto sila, walang babaguhin at ipi-print ang command na gagamitin sa halip. Kapag ito ay nagmula lamang sa aktibong konteksto o mula sa kapaligiran, `keys add`, `keys list`, `keys remove` at `providers rotate` ay humihinto din; ang iba ay kumilos sa iyong makina at sabihin ito.

`keys add`, `keys list`, `keys remove`, `providers rotate` at ang mga `combo` command ay bumaling sa database ng iyong makina kapag ang target ay ang sariling server ng iyong makina at naka-off ang server na iyon. Ginagawa rin ito ng tatlong `keys` command kapag ang server na iyon ay walang rutang kailangan nila. Ang sariling server ng iyong makina ay nangangahulugan ng loopback address sa `PORT` (default `20128`), `DASHBOARD_PORT` o `API_PORT`. Anumang iba pang loopback port ay maaaring isang tunnel sa isang malayuang server, kaya ito ay binibilang bilang isa. Ang isang tunnel sa isa sa mga sariling port ng iyong machine ay hindi maaaring sabihin na magkahiwalay: isara ito bago mo patakbuhin ang mga command na ito.

Kung babaguhin mo `PORT` pagkatapos mag-save ng konteksto, pinapanatili ng konteksto `default` ang lumang port at binibilang din bilang isang malayuang server. Mag-save ng konteksto gamit ang bagong port at lumipat dito:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Pagkonekta sa Antigravity sa isang remote na installation

Ginagamit ng Antigravity ang first-party/native-app na screen ng pahintulot ng Google. Inilalabas lamang ng Google ang authorization code kapag ang **loopback redirect**
(`http://127.0.0.1:<port>/callback`) ay **naaabot mula sa browser na
nag-aapruba sa pag-sign in**. Sa isang remote na installation sa VPS, nasa
server ang loopback na iyon, hindi sa iyong machine, kaya **habambuhay na naghihintay at
hindi kailanman naglalabas ng code** ang screen ng pahintulot — walang
maipe-paste ang karaniwang fallback na "i-paste ang callback URL." (Isa itong
limitasyon sa panig ng Google: nangyayari rin ang parehong paghihintay sa anumang proxy
na gumagamit ng kasamang Antigravity desktop client, hindi lamang sa OmniRoute.)

Nade-detect ito ng dashboard bago ka ma-stuck: kapag binuksan ang **Providers → Antigravity →
Connect** mula sa isang address na hindi localhost, pinapalitan nito ang pangkalahatang abisong "kopyahin ang callback URL"
ng dalawang solusyon sa ibaba, na parehong nakalagay na ang iyong host at port.
(Kabilang dito ang isang LAN address — hindi localhost ang `192.168.x.x` pagdating sa
callback na ito.)

May dalawang sinusuportahang paraan upang ikonekta ang Antigravity sa isang remote na OmniRoute.

### Opsyon A — lokal na login helper (inirerekomenda)

Patakbuhin ang OAuth sa **sarili mong computer**, kung saan naaabot ang `127.0.0.1`. Direktang
nakikipag-ugnayan ang helper sa Google, kaya nakukumpleto ang pahintulot kung saan hindi
ito magawa ng bersyon ng dashboard.

**Kung nakakonekta ka na** (`omniroute connect <host>`), wala kang kailangang
kopyahin — ihahatid ng helper ang credential sa installation na iyon para sa iyo:

```bash
# Sa iyong LOKAL na machine (kailangan ng Node.js + browser):
omniroute connect 192.168.0.15        # isang beses — lumilikha ng admin-scoped na context token
npx omniroute login antigravity
#   ↳ binubuksan ang pahintulot ng Google, kinukuha ang callback sa isang lokal na loopback port,
#     ipinagpapalit ito, at ipinapadala sa pamamagitan ng POST ang credential sa aktibong context:
#
#   Nakakonekta ang Antigravity sa http://192.168.0.15:20128 (koneksyon abc123).
#   Walang kailangang i-paste — maaari mo nang isara ang terminal na ito.
```

Awtomatikong nangyayari ang push kapag nakaturo ang aktibong context sa ibang
machine. Pilitin ito sa alinmang paraan gamit ang `--push` / `--no-push`, o ituon sa isang partikular
na context gamit ang `--context <name>`.

**Kung hindi naaabot ng iyong machine ang VPS** (naka-firewall, walang SSH, air-gapped na desk),
gagana pa rin ang helper — Google lamang ang talagang _kailangan_ nitong maabot. Gamitin ang `--no-push`, o hayaan lang
na mabigo ang push: babalik ito sa pag-print ng blob sa halip na itapon ang
authorization na nakumpleto mo na.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Pagkatapos, sa **remote** na dashboard: **Providers → Antigravity → Connect**, at i-paste
ang `omniroute-cred-v1.…` blob sa field na **Step 2** (tumatanggap ito ng alinman sa
callback URL o credential blob). Ide-decode ito ng OmniRoute, patatakbuhin ang Cloud Code
onboarding sa server, at permanenteng ise-save ang koneksyon.

> Naglalaman ang blob ng refresh token — ituring ito na parang password. Sa push path,
> isang beses itong ipinapadala sa pamamagitan ng authenticated na koneksyon ng iyong context; sa paste path, sa pamamagitan ng
> koneksyon ng iyong dashboard. Sa alinmang paraan, naka-encrypt ito habang nakaimbak, at hindi ito
> kailanman ipi-print sa iyong terminal kapag matagumpay ang push.

Mga flag: `--no-browser` (i-print ang URL sa halip na awtomatikong buksan), `--port <n>`
(italaga ang loopback port), `--timeout <ms>`, `--push` / `--no-push` (i-override ang
awtomatikong paghahatid), `--context <name>` (ituon sa isang partikular na context).

### Opsyon B — SSH local-forward tunnel

Kung mayroon kang SSH access sa VPS, i-forward ang dashboard port upang ang
loopback callback ay muling malutas pabalik sa server sa pamamagitan ng tunnel:

```bash
# Sa iyong LOKAL na machine:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# pagkatapos, buksan ang http://localhost:20128 sa iyong LOKAL na browser at ikonekta ang Antigravity
# gaya ng karaniwan — naaabot na ngayon ng 127.0.0.1:20128/callback redirect ang VPS sa pamamagitan ng SSH.
```

Dahil ina-access mo ang dashboard bilang `localhost:20128`, nakukumpleto ang pahintulot ng Google
at naihahatid ang callback sa server sa pamamagitan ng parehong tunnel —
hindi kailangan ng blob. Panatilihing bukas ang tunnel hanggang ipakitang aktibo ang koneksyon.

Hindi tulad ng mga fixed-loopback provider sa ibaba, **sapat na ang isang forward** dito: ginagamit
ng Antigravity callback ang dashboard port mismo, kaya walang pangalawang
port na partikular sa provider na kailangang i-tunnel.

> Ang isang ganap na headless na alternatibo (walang helper, walang tunnel) ay ang pag-configure ng **sarili mong**
> Google OAuth web credentials + isang pampublikong base URL; tingnan ang mga OAuth
> environment variable ng provider. Hindi nangangailangan ng karagdagang Google setup ang dalawang opsyon sa itaas.

---

## Pagkonekta ng Codex / Grok sa isang malayuang pag-install (mga provider ng fixed-loopback)

Codex, xAI (`xai-oauth`) at Grok CLI (`grok-cli`) register a** naayos** loopback `redirect_uri` gamit ang kanilang upstream OAuth app. Hindi ito mababago ng OmniRoute — palaging ipinapadala ng provider ang browser pabalik sa parehong naka-hardcode na address:

| Provider    | Inayos ang callback kung saan nagre-redirect ang provider |
| ----------- | --------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                     |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                         |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                         |

ibig sabihin `localhost` doon** ang makina na nagpapatakbo ng browser** , habang ang PKCE callback server ng OmniRoute ay nakikinig sa** ng server** loopback. Buksan ang dashboard sa isang LAN address tulad ng `http://192.168.0.15:20128` at ang dalawa ay hindi kailanman nagkikita: ang authorization code ay inihahatid sa iyong sariling laptop na `localhost:1455`, kung saan walang nakikinig, at ang provider ay nabigo sa pag-sign-in nang hindi lumilitaw ang isang error.

Nakikita ito ng dashboard bago buksan ang popup at ipinapakita ang tunnel command sa halip na hayaang mabigo nang tahimik ang pag-log in (#8046).

### Ayusin — pasulong** pareho** mga daungan

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Dalawang forward ang kailangan, at isa lang ang nabigo:

- **`20128`** (ang dashboard port) ay ginagawang true-localhost ang pinagmulan, na siyang dahilan kung bakit sinimulan OmniRoute ang PKCE callback server sa lahat — isang LAN na pinanggalingan ay hindi kailanman umabot sa sangay na iyon.
- **`1455`** (ang nakapirming callback port ng provider) ay kung saan ibabalik ang browser; kailangan nitong dumaan sa loopback ng server.

Palitan `1455` para sa `56121`/`56122` kapag kumokonekta xAI o Grok CLI, at `20128` para sa iyong aktwal na dashboard port. Panatilihing bukas ang tunnel hanggang sa lumabas na aktibo ang koneksyon.

> **SSH access?** Codex at Grok CLI ay tumatanggap din ng nakadikit na token — the** Idikit ang API Key** /** Mag-import ng auth.json** tab sa dialog ng pagkonekta. Walang loopback callback ang path na iyon, kaya gumagana ito mula sa anumang pinagmulan. Codex ay tumatanggap din ng walang laman na access token o isang `~/.codex/auth.json` session blob. Isang malabo Codex personal na access token (`at-...`) ang napupunta sa** Access token** tab. Sinusuri ang account bago i-save ang token. Ang token ay may hangganang panghabambuhay at dapat na paikutin, kahit na ang nag-isyu ay hindi nag-aalok ng expiration. Ang pagtanggal sa lokal na koneksyon ay hindi binabawi ang upstream na token. Bawiin ito sa <https://chatgpt.com/admin/access-tokens>. Ito ay compatibility sa isang opisyal na kredensyal para sa isang pinagkakatiwalaang pribadong deployment, hindi isang pag-endorso. Kasalukuyang inilalarawan ng nakalaang access-token page ang mga workspace ng Business at Enterprise; inilalarawan pa rin ng generic Codex authentication docs ang Enterprise.

---

## Pamamahala ng tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ ipinapakita ang secret nang MINSAN LANG — kopyahin ito ngayon
omniroute tokens list                 # naka-mask: id, name, scope, prefix, status, expiry
omniroute tokens revoke <id|prefix>   # bawiin agad
omniroute tokens scopes               # ipaliwanag ang tatlong scope
```

Kailangan ng **admin** na credential ang mga command ng `tokens`. Maaari mo ring pamahalaan ang mga token sa dashboard sa ilalim ng **Settings → Access Tokens** (gumawa, bawiin, kopyahin-minsan).

Hindi kailanman makakagawa ng token na may mas malaking pribilehiyo kaysa sa hawak ng gumawa nito. Ang `admin` token ay maaari lamang gawin ng operator: ang dashboard session, ang lokal na CLI sa mismong server, o ang `omniroute connect` na may password. Ang mga machine credential (isang `admin` access token, o isang API key na may `manage`/`admin` scope) ay makagagawa lamang ng `write` at `read` na token. Kapag hiniling nila ang `--scope admin`, nagbabalik sila ng `403`. Hindi nabubuksan ng pag-disable ng login ang pag-mint: ang access token ng anumang scope ay credential na tinatanggap ng mga always-authenticated route, kaya ang anonymous na tawag ay nakakakuha ng `401` sa anumang scope.

---

## Pag-configure ng coding CLI mula sa remote catalog

binabasa `omniroute configure` ang** aktibong server** live na model catalog at nagsusulat ng config sa** iyong** makina.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Pinapanatili lang ng picker ang modelong IDs (hindi kailanman URLs o mga kredensyal) sa lokal `model-preferences.json` file, na saklaw ng konteksto at CLI target. Ang mga paborito ay ipinapakita bago ang mga kamakailang pinili; gamitin ang `--unfavorite` upang alisin ang isang napiling modelo mula sa listahan context/target na iyon.

Ang nakasulat na profile ay tumutukoy sa inference key sa pamamagitan ng env var (`OMNIROUTE_API_KEY`) — ang sikreto ay hindi kailanman nakasulat sa disk. Para sa isang beses na base Codex setup (ang `[model_providers.omniroute]` block), tingnan [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Paglulunsad ng CLI laban sa remote (walang nakasulat na config)

Pinarangalan din `omniroute run <target>` ang aktibong konteksto: ang remote na base URL at ang kredensyal ng konteksto ay ini-inject sa spawned na proseso lamang.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Mga Target: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (iisang pinagmulan: `bin/cli/cli-manifest.mjs`). Qwen at Gemini ay tumatakbo na may pansamantalang nakahiwalay na tahanan na aalisin sa paglabas, kaya ang paglulunsad ay hindi kailanman makakaapekto — o tumutulo sa — ang iyong personal na configuration ng tool.

### Per-CLI setup commands

Ang bawat sinusuportahang CLI ay may remote-aware na setup command (lahat ay pinarangalan ang aktibong konteksto, o `--remote <url> --api-key <key>`). Ang isang tool ay nangangailangan ng API key, dahil ang isang access token ay hindi para sa mga modelo. Ang mga utos na nagse-save ng key sa mga setting ng tool ay kumukuha ng una sa mga ito na umiiral: `--api-key`, ang API key na naka-save sa konteksto, `OMNIROUTE_API_KEY`.

| CLI         | Utos                       | Kung ano ang isinusulat nito                                                                                                                                                             |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | mga profile `~/.codex/<name>.config.toml` (bawat modelo)                                                                                                                                 |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (bawat modelo)                                                                                                                                 |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — ang `omniroute` openai-compatible na provider sa bawat modelo ng catalog (patakbuhin `opencode -m omniroute/<model>`)                               |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI mode) + ay nagpi-print ng VS Code extension settings para i-paste (OpenAI-compatible, Base URL** wala** `/v1`)                           |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*` settings — OpenAI-compatible, Base URL** kasama** `/v1`                                                                     |
| Magpatuloy  | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** kasama** `/v1`, susi sa pamamagitan ng `${{ secrets.OMNIROUTE_API_KEY }}`                     |
| Cursor      | `omniroute setup-cursor`   | nagpi-print ng mga in-app na hakbang (Mga Setting → Models → Override OpenAI Base URL** kasama** `/v1` + key + model). Cursor config ay opaque SQLite — chat panel lamang                |
| Roo Code    | `omniroute setup-roo`      | nagsusulat ng Roo import JSON (`~/.omniroute/roo-settings.json`) + sets `roo-cline.autoImportSettingsPath` + prints UI steps (OpenAI-compatible, Base URL** kasama** `/v1`)              |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` provider, `base_url`** kasama** `/v1`, susi sa pamamagitan ng `$OMNIROUTE_API_KEY`                                                        |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** kasama** `/v1`, key na binasa ng Zed mula sa `$OMNIROUTE_API_KEY` (hindi kailanman nakasulat) |
| Gansa       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** wala** `/v1` + `GOOSE_MODEL`) + env recipe                                                                      |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** wala** `/v1` + `model: openai/<id>`) + env recipe (`aider --message --yes`)                                                                     |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` entry + `OMNIROUTE_API_KEY` sa `~/.qwen/.env`                                                                                         |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> may mas mayaman din OpenCode** plugin** integration: `omniroute setup opencode` (ngayon remote-aware sa pamamagitan ng `--remote`) install `@omniroute/opencode-plugin`. `setup-opencode` ay ang magaan na openai-compatible na alternatibo. Ang API key ay isinangguni sa pamamagitan ng `{env:OMNIROUTE_API_KEY}` — na hindi kailanman nakasulat sa disk.
>
> Sa OpenCode v2, gamitin `@omniroute/opencode-plugin-v2` sa halip: parehong catalog, ibang kontrata ng loader. Binabasa nito ang susi mula sa sariling credential store ng OpenCode kapag nakakonekta ang integration, kaya ang isang malayong gateway ay hindi nangangailangan ng susi sa `opencode.json`.

---

## Pamamahala ng mga konteksto (lumipat sa pagitan ng mga server)

A** konteksto** ay isang naka-save na server (baseUrl + credential + scope). `omniroute connect` ay lumilikha ng isa at ginagawa itong aktibo; mula noon ay pinupuntirya ito ng mga utos. Pamahalaan at lumipat sa pagitan ng mga ito gamit ang `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Lumipat ng mga server** Ang mga utos — ay sumusunod sa aktibong konteksto, maliban sa [mga nananatili sa iyong makina](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Piliin ang server ng isang command** nang hindi lumilipat. Pinangalanan `--context` ang isang naka-save na server, kumukuha `--base-url` ng anumang address, at `--api-key` ang susi upang maipadala. Gumagana sila bago at pagkatapos ng utos:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Ang pagkakasunud-sunod ay: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, ang aktibong konteksto. `launch`, `launch-codex`, `fcc-claude` at ang `setup-*` command ay hindi nagbabasa `OMNIROUTE_BASE_URL`. Sa isang utos na mayroon ding `--port`, `--base-url` at `--context` ang panalo dito.
- Ang kredensyal ng isang konteksto ay napupunta lamang sa server ng kontekstong iyon.
- Ang isang walang laman na halaga at isang konteksto na hindi nai-save ay mga error, at walang kahilingan na ipinadala.
- Ang isang command na nagpapadala ng pagbabago sa isa pang server, o humihiling sa iyong kumpirmahin ang isa, unang nagpi-print ng address sa stderr: `Server: https://staging.example.com:20128`. tinatago ni `--quiet`.
- Ang ilang mga utos ay gumagamit ng isa sa mga pangalang ito para sa ibang bagay. Pagkatapos `nodes add`, `--base-url` ay ang address ng node; pagkatapos `cost`, ipinapakita lang `--api-key` ang key na may ganoong pangalan o id. Bago ang utos, pareho pa ring pinipili ang server at ang susi.

**Magdagdag ng konteksto nang manu-mano** (sa halip na `connect`), siyasatin, o palitan ang pangalan:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Mag-alis ng konteksto** — prompt para sa kumpirmasyon; ipasa ang `--yes` upang laktawan ito (kinakailangan para sa mga script / non-interactive na shell, na kung hindi man ay ligtas na tanggihan):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) ay hindi maalis. Ang pag-alis ng aktibong konteksto ay bumabalik sa `default`. Tip: ang pag-aalis ng isang konteksto ay bumaba lamang sa** lokal** ang naka-save na kredensyal — ay bawiin ang token sa server na may `omniroute tokens revoke <id>` upang aktwal na patayin ang pag-access.

**I-export / import** konteksto (hal. upang ilipat ang mga ito sa pagitan ng mga makina). Ang mga pag-export ay nag-aalis ng mga kredensyal bilang default, kabilang ang mga kredensyal na nakaimbak ng file fallback. Gamitin `--include-secrets` nang tahasan kapag kailangan ang isang portable na backup na may dalang kredensyal:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

Niresolba `--include-secrets` ang mga sanggunian sa keychain bago i-export at nabigo kung hindi mababasa ang anumang naka-refer na kredensyal. laging inuuna `--no-secrets`. Ang mga file sa pag-export ay nakasulat sa atomically na may mode na `0600`. Tratuhin ang isang tahasang lihim na pag-export bilang sikretong materyal. Sa mga walang ulo na system na walang magagamit na OS keychain, ang CLI ay bumabalik sa `config.json` na may mode na `0600` at nagpi-print ng isang beses na babala; isang default na pag-export ay nananatiling redacted sa mode na ito.

---

## Mabilis na end-to-end na pagsusuri

Isang lifecycle na maaaring i-copy-paste upang beripikahin mula sa simula ang isang malayuang setup — kumonekta, gumawa ng
scoped token, mag-route ng command, bumalik, at maglinis. Palitan ang
`192.168.0.15` ng host/IP ng iyong server (Tailscale, LAN, o pampublikong
`https://…` URL).

```bash
# 1. Kumonekta (password → admin token, sine-save bilang context na nagiging aktibo)
omniroute connect 192.168.0.15                 # o: --key oma_live_xxxx  (walang password)
omniroute contexts current                     # ipinapakita ang malayuang server + scope

# 2. Gamitin ito — tumatakbo na ngayon ang mga management command laban sa malayuang server
omniroute tokens create --name laptop --scope read   # gumawa ng token na may mas limitadong scope
omniroute tokens list                                 # naka-mask na listahan, mula sa malayuang server

# 3. Magpalipat-lipat
omniroute contexts use default                 # → lokal
omniroute contexts use 192-168-0-15            # → malayuan muli (pangalan mula sa `contexts list`)

# 4. Maglinis. TANDAAN: ang `contexts remove` ay nagtatanggal lamang ng LOKAL na credential —
#    HINDI nito nire-revoke ang token sa server. I-revoke muna ito sa server kung nais mong
#    talagang alisin ang access.
omniroute tokens revoke <id|prefix>            # inaalis ang access sa server
omniroute contexts remove 192-168-0-15 --yes   # alisin ang lokal na context (kahit aktibo → babalik sa default), walang prompt
```

> Ginagawang non-interactive ng `--yes` ang `contexts remove` (kinakailangan sa mga script/CI; kung wala
> ito, ligtas na tatanggi ang isang non-interactive shell sa halip na manatiling naghihintay). Kapag inalis ang
> **aktibong** context, awtomatiko itong babalik sa `default`.

---

## Mga tala sa seguridad

- Isang beses lamang ipinapakita ang plaintext ng token; tanging ang SHA-256 hash ang permanenteng sine-save (katulad ng mga API key).
- Muling ginagamit ng `omniroute connect` ang brute-force lockout at audit logging para sa pag-login.
- Mas mainam na gumamit ng HTTPS o Tailnet para sa transport; nagde-default sa `http://`
  ang isang host na walang protocol para sa kaginhawahan sa LAN/Tailscale — magpasa ng buong `https://…` URL para sa TLS.
- Ang inirerekomendang lokal na context file ay `~/.omniroute/config.json` (`chmod 600`)
  na naglalaman lamang ng `credentialRef`; ang token mismo ay nakaimbak sa OS
  keychain (`keytar`) at hindi kailanman ipinapakita sa mga log. Ginagamit ng mga headless install na walang
  gumaganang native keychain ang parehong `0600` file bilang tahasang fallback at
  isang beses na naglalabas ng babala. Gamitin ang `omniroute contexts migrate --yes` pagkatapos mag-install ng
  keychain backend.

---

## Mga endpoint ng API (sanggunian)

| Paraan | Ruta                  | Authentication             | Saklaw                                 |
| ------ | --------------------- | -------------------------- | -------------------------------------- |
| POST   | `/api/cli/connect`    | password; 2FA kung naka-on | — (pampubliko, protektado ng password) |
| GET    | `/api/cli/whoami`     | access token               | read                                   |
| GET    | `/api/cli/tokens`     | access token               | admin                                  |
| POST   | `/api/cli/tokens`     | access token               | admin                                  |
| DELETE | `/api/cli/tokens/:id` | access token               | admin                                  |

Tingnan ang [openapi.yaml](../openapi.yaml) para sa kumpletong mga schema.
