# Remote Mode (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Rulați `omniroute` CLI pe laptop în timp ce OmniRoute în sine rulează în altă parte (un VPS, un server de acasă, o altă mașină de pe Tailnet). Vă autentificați o dată cu `omniroute connect`, iar de atunci comenzile CLI vizează acel server la distanță — aceleași comenzi, aceeași ieșire, doar executate împotriva telecomenzii. Câțiva pot acționa doar asupra mașinii pe care rulează: consultați [Comenzi care rămân pe mașina dvs.](#commands-that-stay-on-your-machine).

Nu există un al doilea instrument de instalat: modul la distanță este `omniroute` CLI plus scoped obișnuit** jetoane de acces** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Cum funcționează

```
laptopul dvs.                            OmniRoute la distanță (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (parolă → token)           │
│  context: vps      │ ───────────────►  │ emite un token de acces cu     │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ domeniu de aplicare; fiecare   │
│ scrie configurații │ ◄───────────────  │ rută este verificată conform  │
│ LOCAL              │                   │ domeniului tokenului           │
└────────────────────┘                   └───────────────────────────────┘
```

- **Contextele** stochează câte un server fiecare (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` schimbă serverul activ; `default` este local.
- **Tokenurile de acces** (`oma_live_…`) autorizează comenzile de administrare. Acestea sunt
  distincte de cheile API pentru inferență (`sk-…`, utilizate pentru `/v1/chat/completions`).
- Pe server este stocat doar hash-ul SHA-256 al unui token. Textul în clar este afișat
  **o singură dată**, la creare.

---

## Conectare

### Cu parola de management (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Fluxul de parole menționează an** admin** simbol în mod implicit (dețineți parola, deci aveți deja controlul total). Downscope cu `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opțiuni: `--port <p>` (când gazda nu are niciuna), `--name <ctx>` (nume context), `--scope read|write|admin`. Un URL complet este onorat așa cum este: `omniroute connect https://omni.example.com`.

Când serverul are activată autentificarea cu doi factori de bord (Setări → Security), doar parola este refuzată: CLI cere apoi codul din aplicația de autentificare (sau un cod de recuperare). Transmiteți-l în față cu `--totp <code>` pentru utilizare non-interactivă.

Fluxul de parole urmează politica de conectare a tabloului de bord. Când OIDC este singura cale de conectare sau autentificarea numai cu cheie de acces este activată, `omniroute connect` este refuzat cu `403` în același mod în care este autentificarea cu parola de la tabloul de bord; în modul doar cu cheie de acces, încă funcționează de la gazdă în sine. Folosiți în schimb un simbol pregenerat (secțiunea următoare).

### Cu un token pregenerat

Generați un token cu scop în tabloul de bord (sau cu `omniroute tokens create`) și inserați-l — fără a fi nevoie de parolă:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI îl validează prin `GET /api/cli/whoami` și îl salvează ca context activ.

---

## Domenii de aplicare

Trei niveluri, ierarhice (`admin ⊃ write ⊃ read`):

| Domeniul de aplicare | Pot face                                                                             |
| -------------------- | ------------------------------------------------------------------------------------ |
| `read`               | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`            |
| `write`              | citire**+** configure/apply — `setup-codex`, `config set`, combo                     |
| `admin`              | scrie**+** gestionați — `tokens` CRUD, adăugați furnizori, servicii, politică, oauth |

Serverul deduce domeniul de aplicare pe care îl necesită fiecare rută din metoda HTTP (`GET` → read, mutations → write ) plus o listă de permis administrare pentru suprafețele sensibile (`/api/cli/tokens`, `/api/providers` mutations, `/api/oauth`, `/api/services`, …). Un token cu un scop insuficient primește `403` cu un mesaj clar.

> Rutele care generează procese (`/api/services/*`, `/api/mcp/*`, …) rămân** doar loopback** — un token de la distanță nu le poate ajunge niciodată, indiferent de domeniul de aplicare.

---

## Comenzi care rămân pe mașina dvs

Aceste comenzi funcționează pe baza de date, fișierele sau procesele mașinii pe care rulează:

| Comanda                                                                                                                                                  | Pentru serverul de la distanță, utilizați                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` ajunge la el pentru un nod compatibil) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                            |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                               |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                              |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                                   |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | aceeași comandă, pe acea mașină                                               |

Când denumești un server la distanță cu `--context` sau `--base-url`, ele se opresc, nu schimbă nimic și imprimă comanda pe care să o folosești. Când vine doar din contextul activ sau din mediu, `keys add`, `keys list`, `keys remove` și `providers rotate` se opresc și ele; ceilalți acționează asupra mașinii tale și spun așa.

`keys add`, `keys list`, `keys remove`, `providers rotate` și comenzile `combo` se îndreaptă către baza de date a mașinii dvs. numai atunci când ținta este propriul server al mașinii dvs. și acel server este oprit. Cele trei comenzi `keys` o fac și atunci când acel server nu are ruta de care au nevoie. Serverul propriu al mașinii dvs. înseamnă o adresă de loopback pe `PORT` (implicit `20128`), `DASHBOARD_PORT` sau `API_PORT`. Orice alt port loopback poate fi un tunel către un server la distanță, deci contează ca unul. Un tunel pe unul dintre porturile mașinii tale nu poate fi separat: închideți-l înainte de a rula aceste comenzi.

Dacă schimbați `PORT` după salvarea unui context, contextul `default` păstrează vechiul port și contează și ca un server la distanță. Salvați un context cu noul port și comutați la el:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Conectarea Antigravity la o instalare la distanță

Antigravity utilizează ecranul de consimțământ firstparty/nativeapp de la Google. Google
eliberează codul de autorizare numai atunci când **redirecționarea loopback**
(`http://127.0.0.1:<port>/callback`) este **accesibilă din browserul care
aprobă autentificarea**. În cazul unei instalări pe un VPS la distanță, acel loopback se află pe
server, nu pe computerul dvs., astfel încât ecranul de consimțământ **rămâne blocat la nesfârșit și nu
emite niciodată un cod** — mecanismul alternativ obișnuit „lipiți URL-ul de callback” nu are nimic de
lipit. (Aceasta este o restricție impusă de Google: aceeași blocare apare în orice proxy
care utilizează clientul desktop Antigravity inclus, nu doar în OmniRoute.)

Panoul de control detectează această situație înainte să rămâneți blocat: deschiderea **Providers → Antigravity →
Connect** de la o adresă care nu este localhost înlocuiește mesajul generic „copiați URL-ul de callback”
cu cele două soluții de mai jos, fiecare având deja completate gazda și portul dvs.
(Și o adresă LAN se califică — `192.168.x.x` nu este localhost în ceea ce privește acest callback.)

Există două modalități acceptate de a conecta Antigravity la un OmniRoute aflat la distanță.

### Opțiunea A — utilitar local de autentificare (recomandat)

Rulați OAuth pe **propriul computer**, unde `127.0.0.1` este accesibil. Utilitarul
comunică direct cu Google, astfel încât procesul de consimțământ se finalizează acolo unde versiunea din panoul de control
nu poate.

**Dacă sunteți deja conectat** (`omniroute connect <host>`), nu trebuie să
copiați nimic — utilitarul transmite automat acreditarea către instalarea respectivă:

```bash
# Pe computerul dvs. LOCAL (necesită Node.js + un browser):
omniroute connect 192.168.0.15        # o singură dată — generează un token de context cu privilegii de administrator
npx omniroute login antigravity
#   ↳ deschide ecranul de consimțământ Google, captează callback-ul pe un port loopback local,
#     îl schimbă și trimite acreditarea prin POST către contextul activ:
#
#   Antigravity conectat la http://192.168.0.15:20128 (conexiunea abc123).
#   Nu trebuie să lipiți nimic — puteți închide acest terminal.
```

Transmiterea are loc automat ori de câte ori contextul activ indică spre un alt
computer. Forțați oricare dintre comportamente cu `--push` / `--no-push` sau vizați un anumit
context cu `--context <name>`.

**Dacă computerul dvs. nu poate accesa VPS-ul** (blocat de firewall, fără SSH, stație izolată fizic), utilitarul
funcționează în continuare — acesta _are nevoie_ doar de Google. Utilizați `--no-push` sau permiteți pur și simplu ca
transmiterea să eșueze: utilitarul va afișa blob-ul în loc să elimine o
autorizare pe care ați finalizat-o deja.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Apoi, în panoul de control **la distanță**: **Providers → Antigravity → Connect**, lipiți
blob-ul `omniroute-cred-v1.…` în câmpul **Step 2** (acesta acceptă fie un
URL de callback, fie un blob de acreditare). OmniRoute îl decodifică, execută integrarea inițială Cloud Code
pe server și salvează conexiunea.

> Blob-ul conține un token de reîmprospătare — tratați-l ca pe o parolă. În cazul transmiterii automate, acesta
> este trimis o singură dată prin conexiunea autentificată a contextului dvs.; în cazul lipirii, prin
> conexiunea panoului de control. În ambele cazuri, este stocat criptat, iar o
> transmitere reușită nu îl afișează niciodată în terminal.

Opțiuni: `--no-browser` (afișează URL-ul în loc să îl deschidă automat), `--port <n>`
(fixează portul loopback), `--timeout <ms>`, `--push` / `--no-push` (suprascriu
livrarea automată), `--context <name>` (vizează un anumit context).

### Opțiunea B — tunel SSH cu redirecționare locală

Dacă aveți acces SSH la VPS, redirecționați portul panoului de control astfel încât
callback-ul loopback să ajungă înapoi la server prin tunel:

```bash
# Pe computerul dvs. LOCAL:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# apoi deschideți http://localhost:20128 în browserul dvs. LOCAL și conectați Antigravity
# în mod normal — redirecționarea 127.0.0.1:20128/callback ajunge acum la VPS prin SSH.
```

Deoarece accesați panoul de control ca `localhost:20128`, procesul de consimțământ Google
se finalizează, iar callback-ul este transmis serverului prin același tunel —
nu este necesar niciun blob. Păstrați tunelul deschis până când conexiunea apare ca activă.

Spre deosebire de furnizorii cu loopback fix de mai jos, **o singură redirecționare este suficientă** aici:
callback-ul Antigravity utilizează chiar portul panoului de control, astfel încât nu există un al doilea
port specific furnizorului care să trebuiască redirecționat prin tunel.

> O alternativă complet headless (fără utilitar, fără tunel) este să configurați **propriile**
> acreditări web Google OAuth + un URL de bază public; consultați variabilele de mediu OAuth
> ale furnizorului. Cele două opțiuni de mai sus nu necesită nicio configurare Google suplimentară.

---

## Conectarea Codex / Grok la o instalare de la distanță (furnizori de loopback fix)

Codex, xAI (`xai-oauth`) și Grok CLI (`grok-cli`) înregistrează a** fix** loopback `redirect_uri` cu aplicația lor OAuth în amonte. OmniRoute nu îl poate schimba — furnizorul trimite întotdeauna browserul înapoi la aceeași adresă codificată:

| Furnizor    | S-a soluționat apel invers către care furnizorul redirecționează |
| ----------- | ---------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                            |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                                |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                                |

`localhost` înseamnă** mașina care rulează browserul** , în timp ce serverul de apel invers PKCE al lui OmniRoute ascultă pe** ale serverului** loopback. Deschideți tabloul de bord la o adresă LAN precum `http://192.168.0.15:20128` și cele două nu se întâlnesc niciodată: codul de autorizare este livrat la propriul laptop `localhost:1455`, unde nu ascultă nimic, iar furnizorul nu reușește conectarea fără să apară o eroare.

Tabloul de bord detectează acest lucru înainte de a deschide fereastra pop-up și arată comanda tunel în loc să lase autentificarea să eșueze în tăcere (#8046).

### Remediați — înainte** ambele** porturi

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Sunt necesare două redirecționări, iar redirecționarea doar una nu reușește în continuare:

- **`20128`** (portul tabloului de bord) face ca originea să fie true-localhost, ceea ce face ca OmniRoute să pornească serverul de apel PKCE — o origine LAN nu ajunge niciodată la acea ramură.
- **`1455`** (portul fix de apel invers al furnizorului) este locul unde browserul este trimis înapoi; trebuie să treacă prin tunel până la loopback-ul serverului.

Schimbați `1455` cu `56121`/`56122` atunci când conectați xAI sau Grok CLI și `20128` pentru portul real al tabloului de bord. Păstrați tunelul deschis până când conexiunea este activă.

> **Fără acces SSH ?** Codex și Grok CLI acceptă, de asemenea, un simbol lipit — the** Lipiți cheia API** /** Import auth.json** fila din dialogul de conectare. Acea cale nu are apel invers, așa că funcționează de la orice origine. Codex acceptă, în plus, un token de acces complet sau un blob de sesiune `~/.codex/auth.json`. Un token de acces personal Codex opac (`at-...`) merge în** Jeton de acces** fila. Contul este verificat înainte ca tokenul să fie salvat. Tokenul are o durată de viață limitată și ar trebui să fie rotit, chiar și atunci când emitentul nu oferă nicio expirare. Ștergerea conexiunii locale nu revocă jetonul din amonte. Revocați-l la https://chatgpt.com/admin/access-tokens. Aceasta este compatibilitatea cu o acreditare oficială pentru o implementare privată de încredere, nu o aprobare. Pagina dedicată token-ului de acces descrie în prezent spațiile de lucru Business și Enterprise; documentele generice de autentificare Codex încă descriu Enterprise.

---

## Gestionarea tokenurilor

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ afișează secretul O SINGURĂ DATĂ — copiază-l imediat
omniroute tokens list                 # mascat: id, nume, domeniu, prefix, stare, expirare
omniroute tokens revoke <id|prefix>   # revocare imediată
omniroute tokens scopes               # explică cele trei domenii
```

Comenzile `tokens` necesită o credențială de **admin**. Poți gestiona tokenurile și în panou, la **Settings → Access Tokens** (creare, revocare, copiere o singură dată). Un token nu poate fi emis niciodată cu mai multe privilegii decât are creatorul său. Un token `admin` poate fi creat doar de operator — o sesiune de panou, CLI-ul local de pe serverul însuși sau `omniroute connect` cu parola. Credențialele de tip mașină (un token de acces `admin` sau o cheie API cu domeniul `manage`/`admin`) pot emite doar tokenuri `write` și `read`; cererea unui `--scope admin` din partea lor returnează `403`. Dezactivarea autentificării nu deschide emiterea: un token de acces de orice domeniu este o credențială pe care o acceptă rutele care cer mereu autentificare, deci un apel anonim primește `401` la orice domeniu.

---

## Configurarea unui CLI de programare din catalogul de la distanță

`omniroute configure` citește catalogul live de modele al **serverului activ** și scrie o configurație pe **mașina ta**.

```bash
omniroute configure codex
#   Furnizori: glm, kmc, ollamacloud, opencode-go, …
#   Furnizor: glm
#   ID model: glm/glm-5.2
#   ✔ Scris ~/.codex/glm52.config.toml
#   Utilizare:  codex --profile glm52

# non-interactiv
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# păstrează un model folosit frecvent în topul selectorului interactiv
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Selectorul păstrează în fișierul local `model-preferences.json` doar ID-urile modelelor (niciodată URL-uri sau credențiale), limitate la contextul și ținta CLI-ului. Favoritele apar înaintea selecțiilor recente; folosește `--unfavorite` pentru a elimina un model selectat din lista contextului/țintei respective.

Profilul scris referă cheia de inferență prin variabila de mediu (`OMNIROUTE_API_KEY`) — secretul nu este scris niciodată pe disc. Pentru configurarea de bază, o singură dată, a Codex-ului (blocul `[model_providers.omniroute]`), vezi [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Lansarea unui CLI împotriva serverului de la distanță (fără scriere de configurație)

`omniroute run <target>` respectă și contextul activ: URL-ul de bază de la distanță și credențiala contextului sunt injectate doar în procesul lansat.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → de la distanță
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Previzualizează exact ce ar fi lansat (doar NUMELE variabilelor de mediu, niciodată valorile):
omniroute run codex --dry-run --json
```

Ținte: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (sursă unică: `bin/cli/cli-manifest.mjs`). Qwen și Gemini rulează într-un director home temporar izolat, care este șters la ieșire, astfel încât lansarea nu atinge și nu scurge nimic în configurația ta personală a uneltei.

### Comenzi de configurare pentru fiecare CLI

Fiecare CLI suportat are o comandă de configurare care știe de serverul de la distanță (toate respectă contextul activ sau `--remote <url> --api-key <key>`):

| CLI         | Comandă                    | Ce scrie                                                                                                                                                                                 |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profiluri `~/.codex/<name>.config.toml` (per model)                                                                                                                                      |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (per model)                                                                                                                                    |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — furnizorul `omniroute` compatibil cu openai, cu fiecare model din catalog (rulează `opencode -m omniroute/<model>`)                                 |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (modul CLI) + afișează setările extensiei VS Code de lipit (compatibil cu OpenAI, Base URL **fără** `/v1`)                                    |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + setările VS Code `kilocode.*` — compatibil cu OpenAI, Base URL **cu** `/v1`                                                                      |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI-ul `cn`) — `provider: openai`, `apiBase` **cu** `/v1`, cheia prin `${{ secrets.OMNIROUTE_API_KEY }}`                                  |
| Cursor      | `omniroute setup-cursor`   | afișează pașii din aplicație (Settings → Models → Override OpenAI Base URL **cu** `/v1` + cheie + model). Configurația Cursor este un SQLite opac — doar panoul de chat                  |
| Roo Code    | `omniroute setup-roo`      | scrie un JSON de import pentru Roo (`~/.omniroute/roo-settings.json`), setează `roo-cline.autoImportSettingsPath` și afișează pașii din UI (compatibil cu OpenAI, Base URL **cu** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — furnizorul `openai-compat`, `base_url` **cu** `/v1`, cheia prin `$OMNIROUTE_API_KEY`                                                                      |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **cu** `/v1`, cheia este citită de Zed din `$OMNIROUTE_API_KEY` (nu se scrie niciodată)         |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **fără** `/v1` + `GOOSE_MODEL`) + rețetă de mediu                                                                 |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **fără** `/v1` + `model: openai/<id>`) + rețetă de mediu (`aider --message --yes`)                                                                |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` intrarea V4 `modelProviders.openai` + `OMNIROUTE_API_KEY` în `~/.qwen/.env`                                                                                      |

```bash
# OpenCode (furnizor compatibil cu openai, toate modelele din catalog, VPS de la distanță)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # păstrează doar modelele potrivite
opencode -m omniroute/glm/glm-5.2 "..."          # exportă mai întâi OMNIROUTE_API_KEY
```

> OpenCode are și o integrare mai bogată sub formă de **plugin**: `omniroute setup opencode` (acum conștient de serverul de la distanță prin `--remote`) instalează `@omniroute/opencode-plugin`.
> `setup-opencode` este alternativa ușoară, compatibilă cu openai. Cheia API este referită prin `{env:OMNIROUTE_API_KEY}` — nu este scrisă niciodată pe disc.
>
> Pe OpenCode v2, folosește în schimb `@omniroute/opencode-plugin-v2`: același catalog, alt contract al loader-ului. Citește cheia din propriul depozit de credențiale al OpenCode atunci când integrarea este conectată, astfel încât o poartă de la distanță nu are nevoie de nicio cheie în `opencode.json`.

---

## Gestionarea contextelor (comutați între servere)

O** context** este un server salvat (baseUrl + credential + scope). `omniroute connect` creează unul și îl face activ; de atunci, comenzile îl vizează. Gestionați și comutați între ele cu `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Schimbați serverele** Comenzile — urmează contextul activ, cu excepția [celor care rămân pe computer](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Adăugați manual un context** (în loc de `connect`), inspectați sau redenumiți:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Eliminați un context** — solicită confirmare; treceți `--yes` pentru a-l omite (necesar pentru scripturi/shell-uri non-interactive, care altfel declin în siguranță):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) nu poate fi eliminat. Eliminarea contextului activ revine la `default`. Sfat: eliminarea unui context nu face decât să scadă** local** acreditările salvate — revocă jetonul de pe server cu `omniroute tokens revoke <id>` pentru a opri accesul.

**Export/import** contexte (de ex. pentru a le muta între mașini). Exporturile omit acreditările în mod implicit, inclusiv acreditările stocate de fișierul alternativ. Utilizați `--include-secrets` în mod explicit atunci când este nevoie de o copie de rezervă portabilă cu acreditări:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` rezolvă referințele brelocului înainte de export și nu reușește dacă vreo acreditare la care se face referire nu poate fi citită. `--no-secrets` are întotdeauna prioritate. Fișierele de export sunt scrise atomic cu modul `0600`. Tratați un export explicit cu secrete ca material secret. Pe sistemele fără cap fără un breloc OS utilizabil, CLI revine la `config.json` cu modul `0600` și imprimă un avertisment unic; un export implicit rămâne redactat în acest mod.

---

## Verificare rapidă de la un capăt la altul

Un ciclu de viață care poate fi copiat și lipit pentru a verifica de la zero o configurare la distanță — conectați-vă, generați un
token cu domeniu de acces limitat, direcționați o comandă, comutați înapoi și eliminați configurația. Înlocuiți
`192.168.0.15` cu gazda/adresa IP a serverului dvs. (Tailscale, LAN sau un URL public
`https://…`).

```bash
# 1. Conectare (parolă → token de administrator, salvat drept context care devine activ)
omniroute connect 192.168.0.15                 # sau: --key oma_live_xxxx  (fără parolă)
omniroute contexts current                     # afișează serverul la distanță + domeniul de acces

# 2. Utilizare — comenzile de administrare rulează acum pe serverul la distanță
omniroute tokens create --name laptop --scope read   # generează un token cu acces mai restrâns
omniroute tokens list                                 # listă mascată, de pe serverul la distanță

# 3. Comutare înainte și înapoi
omniroute contexts use default                 # → local
omniroute contexts use 192-168-0-15            # → din nou la distanță (numele din `contexts list`)

# 4. Eliminare. NOTĂ: `contexts remove` șterge doar acreditarea LOCALĂ —
#    NU revocă tokenul de pe server. Revocați-l mai întâi pe server dacă
#    doriți să anulați efectiv accesul.
omniroute tokens revoke <id|prefix>            # anulează accesul pe server
omniroute contexts remove 192-168-0-15 --yes   # elimină contextul local (chiar dacă este activ → revine la default), fără solicitare
```

> `--yes` face ca `contexts remove` să fie neinteractivă (obligatoriu în scripturi/CI; fără
> această opțiune, un shell neinteractiv refuză în siguranță în loc să rămână blocat). Eliminarea contextului
> **activ** determină automat revenirea la `default`.

---

## Note de securitate

- Tokenul în text clar este afișat o singură dată; este stocat doar hashul SHA-256 (la fel ca pentru cheile API).
- `omniroute connect` reutilizează blocarea împotriva atacurilor prin forță brută asupra autentificării și jurnalizarea de audit.
- Pentru transport, preferați HTTPS sau un Tailnet; o gazdă fără protocol folosește implicit `http://`
  pentru comoditate în LAN/Tailscale — furnizați un URL complet `https://…` pentru TLS.
- Fișierul de context local preferat este `~/.omniroute/config.json` (`chmod 600`),
  care conține doar un `credentialRef`; tokenul propriu-zis este stocat în
  seiful de credențiale al sistemului de operare (`keytar`) și nu este afișat niciodată în jurnale. Instalările fără interfață, care nu dispun de un
  seif de credențiale nativ funcțional, utilizează același fișier cu permisiuni `0600` ca soluție alternativă explicită și
  emit o singură dată un avertisment. Utilizați `omniroute contexts migrate --yes` după instalarea unui
  backend pentru seiful de credențiale.

---

## Endpointuri API (referință)

| Metodă | Rută                  | Autentificare                  | Domeniu de aplicare              |
| ------ | --------------------- | ------------------------------ | -------------------------------- |
| POST   | `/api/cli/connect`    | parolă; 2FA dacă este activată | — (public, protejat prin parolă) |
| GET    | `/api/cli/whoami`     | token de acces                 | citire                           |
| GET    | `/api/cli/tokens`     | token de acces                 | administrare                     |
| POST   | `/api/cli/tokens`     | token de acces                 | administrare                     |
| DELETE | `/api/cli/tokens/:id` | token de acces                 | administrare                     |

Consultați [openapi.yaml](../openapi.yaml) pentru schemele complete.
