# Remote Mode (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Palaidiet `omniroute` CLI savā klēpjdatorā, kamēr pats OmniRoute darbojas kaut kur citur ( VPS, mājas serveris, cita iekārta jūsu Tailnet). Jūs piesakāties vienreiz, izmantojot `omniroute connect`, un no tā brīža CLI komandas ir paredzētas šim attālajam serverim — tās pašas komandas, viena un tā pati izvade, tikai izpildīta pret tālvadības pulti. Daži var darboties tikai tajā iekārtā, kurā tie darbojas: skatiet [sadaļu Iekārtā paliekošās komandas](#commands-that-stay-on-your-machine).

Nav otrā instalējamā rīka: tālvadības režīms ir parastais `omniroute` CLI plus Scodd** piekļuves marķieri** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Kā tas darbojas

```
jūsu klēpjdators                         attālais OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (parole → pilnvara)        │
│  konteksts: vps    │ ───────────────►  │ izveido tvēruma piekļuves      │
│  baseUrl, pilnvara │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ pilnvaru; katrs pārvaldības     │
│ raksta konfigurāciju│ ◄───────────────  │ maršruts pārbauda tās tvērumu  │
│ LOKĀLI             │                   └───────────────────────────────┘
└────────────────────┘
```

- **Konteksti** glabā pa vienam serverim (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` pārslēdz aktīvo serveri; `default` ir lokālais.
- **Piekļuves pilnvaras** (`oma_live_…`) autorizē pārvaldības komandas. Tās
  atšķiras no inferenču API atslēgām (`sk-…`, ko izmanto `/v1/chat/completions`).
- Servera pusē tiek glabāts tikai pilnvaras SHA-256 jaucējkods. Pilnvara atklātā
  tekstā tiek parādīta **vienreiz** — izveides brīdī.

---

## Savienojuma izveide

### Ar pārvaldības paroli (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Paroles plūsma mints an** admin** marķieris pēc noklusējuma (jūs turat paroli, tāpēc jums jau ir pilnīga kontrole). Samazināšanās ar `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opcijas: `--port <p>` (ja saimniekdatoram tāda nav), `--name <ctx>` (konteksta nosaukums), `--scope read|write|admin`. Pilns URL tiek ievērots tāds, kāds tas ir: `omniroute connect https://omni.example.com`.

Ja serverī ir iespējota informācijas paneļa divu faktoru autentifikācija (Settings → Security), parole tiek atteikta: CLI pēc tam pieprasa kodu no autentifikācijas lietotnes (vai atkopšanas kodu). Nododiet to priekšā ar `--totp <code>`, lai to izmantotu neinteraktīvi.

Paroles plūsma atbilst informācijas paneļa pierakstīšanās politikai. Ja OIDC ir vienīgais pierakstīšanās ceļš vai ir ieslēgta pieteikšanās tikai ar ieejas atslēgu, `omniroute connect` tiek atteikts ar `403` tāpat kā informācijas paneļa paroles pieteikšanās; tikai piekļuves atslēgas režīmā tas joprojām darbojas no paša saimniekdatora. Tā vietā izmantojiet iepriekš ģenerētu marķieri (nākamā sadaļa).

### Ar iepriekš ģenerētu marķieri

Ģenerējiet tvēruma marķieri informācijas panelī (vai ar `omniroute tokens create`) un ielīmējiet to — bez paroles:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI to apstiprina, izmantojot `GET /api/cli/whoami`, un saglabā to kā aktīvo kontekstu.

---

## Darbības jomas

Trīs līmeņi, hierarhiski (`admin ⊃ write ⊃ read`):

| Darbības joma | Var darīt                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| `read`        | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                               |
| `write`       | lasīt**+** configure/apply — `setup-codex`, `config set`, kombinācijas                                  |
| `admin`       | rakstīt**+** pārvaldīt — `tokens` CRUD, pievienot pakalpojumu sniedzējus, pakalpojumus, politiku, oauth |

Serveris secina katram maršrutam nepieciešamo tvērumu, izmantojot HTTP metodi (`GET` → lasīšana, mutācijas → rakstīšana), kā arī administratora atļauju sarakstu jutīgām virsmām (`/api/cli/tokens`, `/api/providers` un `/api/provider-nodes` mutācijas, `/api/oauth`, `/api/services`, …). Skatiet [sadaļu Pārvaldības autentifikācija](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Marķieris ar nepietiekamu tvērumu saņem `403` ar skaidru ziņojumu.

> Maršruti, kas rada procesus (`/api/services/*`, `/api/mcp/*`, …), paliek** tikai cilpa** — attālais marķieris nekad tos nevar sasniegt neatkarīgi no darbības jomas.

---

## Komandas, kas paliek jūsu mašīnā

Šīs komandas darbojas datu bāzē, failos vai tās iekārtas procesos, kurā tās darbojas:

| Pavēli                                                                                                                                                             | Attālajam serverim izmantojiet                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` to sasniedz saderīgam mezglam) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                    |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                       |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                      |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                           |
| `status`                                                                                                                                                           | `health`                                                              |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | tā pati komanda šajā mašīnā                                           |

Kad attālajam serverim piešķirat nosaukumu ar `--context` vai `--base-url`, tie apstājas, neko nemaina un izdrukā tā vietā izmantojamo komandu. Ja tas nāk tikai no aktīvā konteksta vai no vides, `keys add`, `keys list`, `keys remove` un `providers rotate` arī apstājas; pārējie darbojas tavā mašīnā un tā saka.

`keys add`, `keys list`, `keys remove`, `providers rotate` un `combo` komandas pārvēršas jūsu datora datu bāzē tikai tad, ja mērķis ir jūsu mašīnas serveris un šis serveris ir izslēgts. Trīs `keys` komandas to dara arī tad, ja šim serverim nav vajadzīgā maršruta. Jūsu mašīnas serveris nozīmē cilpas adresi `PORT` (noklusējuma `20128`), `DASHBOARD_PORT` vai `API_PORT`. Jebkurš cits atpakaļcilpas ports var būt tunelis uz attālo serveri, tāpēc tas tiek uzskatīts par vienu. Tuneli vienā no jūsu mašīnas portiem nevar atšķirt: aizveriet to, pirms izpildāt šīs komandas.

Ja maināt `PORT` pēc konteksta saglabāšanas, `default` konteksts saglabā veco portu un arī tiek uzskatīts par attālo serveri. Saglabājiet kontekstu ar jauno portu un pārslēdzieties uz to:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Antigravity savienošana attālā instalācijā

Antigravity izmanto Google pirmās puses/vietējās lietotnes piekrišanas ekrānu. Google
izsniedz autorizācijas kodu tikai tad, ja **atgriezeniskās cilpas novirzīšana**
(`http://127.0.0.1:<port>/callback`) ir **sasniedzama no pārlūkprogrammas, kurā
tiek apstiprināta pierakstīšanās**. Attālā VPS instalācijā šī atgriezeniskā cilpa
atrodas serverī, nevis jūsu datorā, tāpēc piekrišanas ekrāns **uzkaras uz visiem
laikiem un nekad neizsniedz kodu** — parastajā rezerves variantā „ielīmējiet
atzvanīšanas URL” nav nekā, ko ielīmēt. (Tas ir Google puses ierobežojums: tāda
pati uzkāršanās notiek jebkurā starpniekserverī, kas izmanto komplektācijā iekļauto
Antigravity darbvirsmas klientu, ne tikai OmniRoute.)

Informācijas panelis to nosaka, pirms nonākat strupceļā: atverot **Pakalpojumu sniedzēji → Antigravity →
Savienot** no adreses, kas nav localhost, vispārīgais paziņojums „kopējiet atzvanīšanas URL”
tiek aizstāts ar abiem tālāk norādītajiem risinājumiem, kuros jūsu resursdators un ports
jau ir aizpildīti. (Arī LAN adrese tiek ņemta vērā — attiecībā uz šo atzvanīšanu
`192.168.x.x` nav localhost.)

Ir divi atbalstīti veidi, kā savienot Antigravity ar attālu OmniRoute.

### A variants — lokālais pieteikšanās palīgrīks (ieteicams)

Palaidiet OAuth **savā datorā**, kur `127.0.0.1` ir sasniedzama. Palīgrīks
sazinās ar Google tieši, tāpēc piekrišanas process tiek pabeigts tur, kur informācijas
paneļa versija to nevar paveikt.

**Ja savienojums jau ir izveidots** (`omniroute connect <host>`), nekas nav
jākopē — palīgrīks jūsu vietā nogādā akreditācijas datus attiecīgajai instalācijai:

```bash
# Jūsu LOKĀLAJĀ datorā (nepieciešams Node.js un pārlūkprogramma):
omniroute connect 192.168.0.15        # vienreiz — izveido administratora tvēruma konteksta pilnvaru
npx omniroute login antigravity
#   ↳ atver Google piekrišanas ekrānu, uztver atzvanīšanu lokālā atgriezeniskās cilpas portā,
#     apmaina to un ar POST nosūta akreditācijas datus aktīvajam kontekstam:
#
#   Antigravity savienots vietnē http://192.168.0.15:20128 (savienojums abc123).
#   Nekas nav jāielīmē — varat aizvērt šo termināli.
```

Nosūtīšana notiek automātiski, kad aktīvais konteksts norāda uz citu
datoru. Piespiediet to jebkurā virzienā ar `--push` / `--no-push` vai norādiet konkrētu
kontekstu ar `--context <name>`.

**Ja jūsu dators nevar sasniegt VPS** (ugunsmūra dēļ, nav SSH vai darbstacija ir izolēta),
palīgrīks tik un tā darbojas — tam _nepieciešams_ tikai Google. Izmantojiet `--no-push`
vai vienkārši ļaujiet nosūtīšanai neizdoties: autorizācija, ko jau pabeidzāt, netiks
atmesta, bet tā vietā palīgrīks izdrukās datu bloku.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Pēc tam **attālajā** informācijas panelī atveriet **Pakalpojumu sniedzēji → Antigravity → Savienot** un ielīmējiet
`omniroute-cred-v1.…` datu bloku **2. darbības** laukā (tas pieņem gan
atzvanīšanas URL, gan akreditācijas datu bloku). OmniRoute to atkodē, servera pusē
izpilda Cloud Code sākotnējo iestatīšanu un saglabā savienojumu.

> Datu blokā ir atsvaidzināšanas pilnvara — izturieties pret to kā pret paroli. Izmantojot nosūtīšanu, tas
> tiek vienreiz nosūtīts, izmantojot jūsu konteksta autentificēto savienojumu; izmantojot
> ielīmēšanu — jūsu informācijas paneļa savienojumu. Abos gadījumos tas miera stāvoklī tiek glabāts
> šifrētā veidā, un veiksmīgas nosūtīšanas gadījumā tas nekad netiek izdrukāts terminālī.

Karodziņi: `--no-browser` (izdrukāt URL, nevis automātiski to atvērt), `--port <n>`
(fiksēt atgriezeniskās cilpas portu), `--timeout <ms>`, `--push` / `--no-push` (ignorēt
automātiskās piegādes iestatījumu), `--context <name>` (norādīt konkrētu kontekstu).

### B variants — SSH lokālās pārsūtīšanas tunelis

Ja jums ir SSH piekļuve VPS, pārsūtiet informācijas paneļa portu, lai
atgriezeniskās cilpas atzvanīšana caur tuneli atkal nonāktu serverī:

```bash
# Jūsu LOKĀLAJĀ datorā:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# pēc tam LOKĀLAJĀ pārlūkprogrammā atveriet http://localhost:20128 un savienojiet Antigravity
# kā parasti — 127.0.0.1:20128/callback novirzīšana tagad sasniedz VPS, izmantojot SSH.
```

Tā kā informācijas panelim piekļūstat kā `localhost:20128`, Google piekrišanas
process tiek pabeigts un atzvanīšana tiek nogādāta serverī caur to pašu tuneli —
datu bloks nav nepieciešams. Turiet tuneli atvērtu, līdz savienojums tiek parādīts kā aktīvs.

Atšķirībā no tālāk minētajiem pakalpojumu sniedzējiem ar fiksētu atgriezenisko cilpu, šeit pietiek ar **vienu pārsūtīšanu**:
Antigravity atzvanīšana izmanto pašu informācijas paneļa portu, tāpēc nav nepieciešams
tunelēt otru, konkrētajam pakalpojumu sniedzējam paredzētu portu.

> Pilnībā bezgalvas alternatīva (bez palīgrīka un tuneļa) ir konfigurēt **savus**
> Google OAuth tīmekļa akreditācijas datus un publisku bāzes URL; skatiet pakalpojumu sniedzēja OAuth
> vides mainīgos. Abiem iepriekš minētajiem variantiem nav nepieciešama papildu Google konfigurācija.

---

## Codex / Grok savienojuma izveide ar attālo instalēšanu (fiksētās cilpas nodrošinātāji)

Codex, xAI (`xai-oauth`) un Grok CLI (`grok-cli`) reģistrē a** fiksēts** loopback `redirect_uri` ar to augšpus OAuth lietotni. OmniRoute nevar to mainīt — pakalpojumu sniedzējs vienmēr nosūta pārlūkprogrammu atpakaļ uz to pašu kodēto adresi:

| Pakalpojumu sniedzējs | Fiksēta atzvanīšana, uz kuru pakalpojumu sniedzējs novirza |
| --------------------- | ---------------------------------------------------------- |
| `codex`               | `http://localhost:1455/auth/callback`                      |
| `xai-oauth`           | `http://127.0.0.1:56121/callback`                          |
| `grok-cli`            | `http://127.0.0.1:56122/callback`                          |

`localhost` tur nozīmē** iekārta, kurā darbojas pārlūkprogramma** , kamēr OmniRoute PKCE atzvanīšanas serveris klausās** servera** cilpa. Atveriet informācijas paneli LAN adresē, piemēram `http://192.168.0.15:20128`, un abi nekad nesatiekas: autorizācijas kods tiek piegādāts jūsu klēpjdatora `localhost:1455`, kur nekas neklausās, un pakalpojumu sniedzējs neizdodas pierakstīties, neatklājot kļūdu.

Informācijas panelis to konstatē pirms uznirstošā loga atvēršanas un parāda tuneļa komandu, nevis ļauj klusai pieteikšanās kļūmei (#8046).

### Fix — uz priekšu** gan** ostas

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Ir nepieciešami divi pārsūtīšanas gadījumi, un tikai viena pārsūtīšana joprojām neizdodas:

- **`20128`** (informācijas paneļa ports) padara oriģinālu true-localhost, kas liek OmniRoute startēt PKCE atzvanīšanas serveri vispār — LAN oriģināls nekad nesasniedz šo atzaru.
- **`1455`** (pakalpojumu sniedzēja fiksētais atzvanīšanas ports) ir vieta, uz kuru pārlūkprogramma tiek nosūtīta atpakaļ; tai ir jāpāriet uz servera atgriezenisko saiti.

Nomainiet `1455` pret `56121`/`56122`, kad pievienojat xAI vai Grok CLI, un `20128` pret savu faktisko informācijas paneļa portu. Turiet tuneli atvērtu, līdz savienojums tiek parādīts kā aktīvs.

> **Nav SSH piekļuves?** Codex un Grok CLI pieņem arī ielīmētu marķieri — the** Ielīmējiet API atslēgu** /** Importēt auth.json** cilne savienojuma dialoglodziņā. Šim ceļam nav atpakaļzvana, tāpēc tas darbojas no jebkura sākuma. Codex papildus pieņem tukšas piekļuves pilnvaru vai `~/.codex/auth.json` sesijas blobu. Tiek ievadīts necaurspīdīgs Codex personiskās piekļuves marķieris (`at-...`).** Piekļuves pilnvara** cilne. Konts tiek pārbaudīts pirms marķiera saglabāšanas. Tokenam ir ierobežots darbības laiks, un tas ir jāmaina pat tad, ja izdevējs nepiedāvā derīguma termiņu. Dzēšot lokālo savienojumu, augšupējais marķieris netiek atsaukts. Atsauciet to vietnē <https://chatgpt.com/admin/access-tokens>. Šī ir saderība ar oficiālu akreditācijas datu uzticamai privātai izvietošanai, nevis apstiprinājums. Īpašajā piekļuves pilnvaru lapā pašlaik ir aprakstītas Business un Enterprise darbvietas; vispārīgie Codex autentifikācijas dokumenti joprojām apraksta uzņēmumu.

---

## Žetonu pārvaldība

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ parāda noslēpumu VIENREIZ — nokopējiet to tūlīt
omniroute tokens list                 # maskēti: id, nosaukums, scope, prefikss, statuss, derīguma beigas
omniroute tokens revoke <id|prefix>   # nekavējoties atsaukt
omniroute tokens scopes               # paskaidro trīs scope līmeņus
```

`tokens` komandām nepieciešama **admin** pilnvara. Žetonus var pārvaldīt arī infopanelī sadaļā **Iestatījumi → Piekļuves žetoni** (izveidot, atsaukt, nokopēt vienreiz).

Žetonu nekad nevar izdot ar lielākām privilēģijām, nekā ir tā izveidotājam. `admin` žetonu var izveidot tikai operators: infopaneļa sesija, vietējais CLI uz pašā serverī vai `omniroute connect` ar paroli. Mašīnu pilnvaras (`admin` piekļuves žetons vai API atslēga ar `manage`/`admin` darbības jomu) var izdot tikai `write` un `read` žetonus. Ja tās pieprasa `--scope admin`, atgriež `403`. Pieteikšanās atspējošana neatver žetonu izdošanu: jebkuras darbības jomas piekļuves žetons ir pilnvara, ko vienmēr autentificētie maršruti pieņem, tāpēc anonīms izsaukums jebkurā darbības jomā saņem `401`.

---

## Kodēšanas CLI konfigurēšana no attālā kataloga

`omniroute configure` lasa** aktīvais serveris** tiešraides modeļu katalogs un ieraksta konfigurāciju** jūsu** mašīna.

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

Izvēlētājs saglabā tikai modeli IDs (nekad URLs vai akreditācijas datus) lokālajā `model-preferences.json` failā, tvērumā pēc konteksta un CLI mērķa. Izlase tiek rādīta pirms pēdējām atlasēm; izmantojiet `--unfavorite`, lai noņemtu atlasīto modeli no šī context/target saraksta.

Rakstītajā profilā ir atsauces uz env var (`OMNIROUTE_API_KEY`) — secinājumu atslēgu, noslēpums nekad netiek ierakstīts diskā. Vienreizējo Codex bāzes iestatīšanu ( `[model_providers.omniroute]` bloku) skatiet [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI palaišana pret tālvadības pulti (nav rakstīta konfigurācija)

`omniroute run <target>` ievēro arī aktīvo kontekstu: attālā bāzes URL un konteksta akreditācijas dati tiek ievadīti tikai izveidotajā procesā.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Mērķi: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (viens avots: `bin/cli/cli-manifest.mjs`). Qwen un Gemini darbojas ar īslaicīgi izolētu māju, kas tiek noņemta, izejot, tāpēc palaišana nekad nepieskaras — vai nenokļūst — jūsu personīgā rīka konfigurācijā.

### CLI iestatīšanas komandas

Katrai atbalstītajai CLI ir tālvadības iestatīšanas komanda (visi ievēro aktīvo kontekstu jeb `--remote <url> --api-key <key>`). Rīkam ir nepieciešama API atslēga, jo piekļuves pilnvara nav paredzēta modeļiem. Komandas, kas saglabā atslēgu rīka iestatījumos, ņem pirmo no šīm komandām: `--api-key`, kontekstā saglabātā atslēga API, `OMNIROUTE_API_KEY`.

| CLI         | Pavēli                     | Ko tas raksta                                                                                                                                                                                  |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profili (katram modelim)                                                                                                                                         |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (katram modelim)                                                                                                                                     |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — ar `omniroute` openai saderīgs nodrošinātājs ar katru kataloga modeli (palaist `opencode -m omniroute/<model>`)                                           |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI režīms) + izdrukā VS koda paplašinājuma iestatījumus, lai ielīmētu (saderīgs ar OpenAI, Base URL** bez** `/v1`)                                |
| Kilo kods   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kods `kilocode.*` iestatījumi — saderīgs ar OpenAI, Base URL** ar** `/v1`                                                                           |
| Turpināt    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** ar** `/v1`, atslēga, izmantojot `${{ secrets.OMNIROUTE_API_KEY }}`                                  |
| Cursor      | `omniroute setup-cursor`   | izdrukā lietotnē veiktās darbības (Iestatījumi → Modeļi → Override OpenAI Base URL** ar** `/v1` + atslēgas + modelis). Cursor konfigurācija ir tikai necaurspīdīgs SQLite — tērzēšanas panelis |
| Roo kods    | `omniroute setup-roo`      | raksta Roo importēt JSON (`~/.omniroute/roo-settings.json`) + nosaka `roo-cline.autoImportSettingsPath` + drukā UI soļus (saderīgs ar OpenAI, Base URL** ar** `/v1`)                           |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` nodrošinātājs, `base_url`** ar** `/v1`, atslēga caur `$OMNIROUTE_API_KEY`                                                                       |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** ar** `/v1`, taustiņu nolasīja Zed no `$OMNIROUTE_API_KEY` (nekad nav rakstīts)                      |
| Zoss        | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** bez** `/v1` + `GOOSE_MODEL`) + env recepte                                                                            |
| Palīgs      | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** bez** `/v1` + `model: openai/<id>`) + env recepte (`aider --message --yes`)                                                                           |
| Qwen kods   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` ieraksts + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                                            |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode arī ir bagātāks** spraudnis** integrācija: `omniroute setup opencode` (tagad ir attālināta, izmantojot `--remote`) instalē `@omniroute/opencode-plugin`. `setup-opencode` ir viegla ar openai saderīga alternatīva. Uz API taustiņu atsaucas, izmantojot `{env:OMNIROUTE_API_KEY}` — kas nekad nav ierakstīta diskā.
>
> OpenCode v2 vietā izmantojiet `@omniroute/opencode-plugin-v2` : tas pats katalogs, cits iekrāvēja līgums. Kad integrācija ir pievienota, tas nolasa atslēgu no paša OpenCode akreditācijas datu krātuves, tāpēc attālajai vārtejai `opencode.json` atslēga vispār nav nepieciešama.

---

## Kontekstu pārvaldība (pārslēgšanās starp serveriem)

A** kontekstā** ir saglabāts serveris (baseUrl + akreditācijas datu + tvērums). `omniroute connect` izveido vienu un padara to aktīvu; no tā brīža komandas ir vērstas uz to. Pārvaldiet un pārslēdzieties starp tiem, izmantojot `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Pārslēgt serverus** — komandas seko aktīvajam kontekstam, izņemot [tās, kas paliek jūsu datorā](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Izvēlieties vienas komandas serveri** bez pārslēgšanas. `--context` nosauc saglabāto serveri, `--base-url` ņem jebkuru adresi, un `--api-key` ir nosūtīšanas atslēga. Viņi strādā pirms un pēc komandas:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Secība ir šāda: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, aktīvais konteksts. `launch`, `launch-codex`, `fcc-claude` un `setup-*` komandas nelasa `OMNIROUTE_BASE_URL`. Komandā, kurā ir arī `--port`, `--base-url` un `--context` to uzvar.
- Konteksta akreditācijas dati tiek nodoti tikai šī konteksta serverim.
- Tukša vērtība un konteksts, kas nav saglabāts, ir kļūdas, un pieprasījums netiek nosūtīts.
- Komanda, kas nosūta izmaiņas citam serverim vai lūdz to apstiprināt, vispirms stderr izdrukā adresi: `Server: https://staging.example.com:20128`. `--quiet` to slēpj.
- Dažas komandas izmanto vienu no šiem nosaukumiem kaut kam citam. Pēc `nodes add` `--base-url` ir mezgla adrese; aiz `cost` `--api-key` parāda tikai atslēgu ar šo nosaukumu vai ID. Pirms komandas abi joprojām izvēlas serveri un atslēgu.

**Pievienojiet kontekstu manuāli** ( `connect` vietā), pārbaudiet vai pārdēvējiet:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Noņemiet kontekstu** — prasa apstiprinājumu; nododiet `--yes`, lai to izlaistu (nepieciešams skriptiem/neinteraktīvām čaulām, kuras citādi tiek droši noraidītas):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) nevar noņemt. Aktīvā konteksta noņemšana tiek atgriezta uz `default`. Padoms. Noņemot kontekstu, tiek noņemts tikai** vietējā** saglabātie akreditācijas dati — atsaukt tokenu serverī ar `omniroute tokens revoke <id>`, lai faktiski iznīcinātu piekļuvi.

**Eksports / imports** kontekstā (piemēram, lai tās pārvietotu starp mašīnām). Eksportējot pēc noklusējuma, netiek izmantoti akreditācijas dati, tostarp faila rezerves akreditācijas dati. Izmantojiet `--include-secrets` skaidri, ja ir nepieciešama pārnēsājama akreditācijas datu dublēšana:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` atrisina atslēgu ķēdes atsauces pirms eksportēšanas un neizdodas, ja nevar nolasīt atsauces akreditācijas datus. `--no-secrets` vienmēr ir prioritāte. Eksporta faili tiek rakstīti atomiski ar režīmu `0600`. Uztveriet nepārprotamu noslēpumu saturošu eksportu kā slepenu materiālu. Sistēmās bez galvām bez lietojama OS atslēgu piekariņa CLI atgriežas uz `config.json` ar režīmu `0600` un izdrukā vienreizēju brīdinājumu; noklusējuma eksportēšana šajā režīmā paliek rediģēta.

---

## Ātra pilna procesa pārbaude

Kopēšanai un ielīmēšanai gatavs darbību cikls, lai attālo iestatījumu pārbaudītu no nulles —
izveidojiet savienojumu, izveidojiet pilnvaru ar noteiktu tvērumu, novirziet komandu, pārslēdzieties
atpakaļ un visu noņemiet. Aizstājiet `192.168.0.15` ar sava servera resursdatora nosaukumu/IP
(Tailscale, LAN vai publisku `https://…` URL).

```bash
# 1. Izveidojiet savienojumu (parole → administratora pilnvara, saglabāta kā konteksts, kas kļūst aktīvs)
omniroute connect 192.168.0.15                 # vai: --key oma_live_xxxx  (bez paroles)
omniroute contexts current                     # parāda attālo serveri un tvērumu

# 2. Izmantojiet to — pārvaldības komandas tagad tiek izpildītas attālajā serverī
omniroute tokens create --name laptop --scope read   # izveidojiet pilnvaru ar šaurāku tvērumu
omniroute tokens list                                 # maskēts saraksts no attālā servera

# 3. Pārslēdzieties turp un atpakaļ
omniroute contexts use default                 # → lokāli
omniroute contexts use 192-168-0-15            # → atkal attāli (nosaukums no `contexts list`)

# 4. Noņemiet visu. PIEZĪME: `contexts remove` dzēš tikai LOKĀLOS akreditācijas datus —
#    tā NEATSAUC pilnvaru serverī. Ja vēlaties faktiski liegt piekļuvi,
#    vispirms atsauciet pilnvaru serverī.
omniroute tokens revoke <id|prefix>            # liedz piekļuvi serverī
omniroute contexts remove 192-168-0-15 --yes   # noņem lokālo kontekstu (pat ja tas ir aktīvs → pāriet uz default), bez uzvednes
```

> `--yes` padara `contexts remove` neinteraktīvu (nepieciešams skriptos/CI; bez tā
> neinteraktīva čaula drošības nolūkos noraida darbību, nevis iestrēgst). Noņemot
> **aktīvo** kontekstu, automātiski tiek izmantots `default`.

---

## Drošības piezīmes

- Tokena atklātais teksts tiek parādīts vienu reizi; tiek saglabāts tikai SHA-256 jaucējkods (tāpat kā API atslēgām).
- `omniroute connect` atkārtoti izmanto pieteikšanās brutālā spēka uzbrukumu bloķēšanu un audita žurnalēšanu.
- Transportam dodiet priekšroku HTTPS vai Tailnet; nenorādot protokolu, resursdatoram pēc noklusējuma tiek izmantots `http://`
  ērtākai lietošanai LAN/Tailscale tīklā — TLS izmantošanai norādiet pilnu `https://…` URL.
- Ieteicamais lokālais konteksta fails ir `~/.omniroute/config.json` (`chmod 600`),
  un tajā ir tikai `credentialRef`; pats tokens tiek glabāts operētājsistēmas
  akreditācijas datu krātuvē (`keytar`) un nekad netiek izvadīts žurnālos. Bezinterfeisa instalācijas bez
  funkcionējošas vietējās akreditācijas datu krātuves izmanto to pašu `0600` failu kā nepārprotami norādītu rezerves risinājumu un
  vienreiz parāda brīdinājumu. Pēc akreditācijas datu krātuves aizmugursistēmas instalēšanas izmantojiet
  `omniroute contexts migrate --yes`.

---

## API galapunkti (uzziņai)

| Metode | Maršruts              | Autentifikācija           | Tvērums                            |
| ------ | --------------------- | ------------------------- | ---------------------------------- |
| POST   | `/api/cli/connect`    | parole; 2FA, ja iespējota | — (publisks, aizsargāts ar paroli) |
| GET    | `/api/cli/whoami`     | piekļuves pilnvara        | read                               |
| GET    | `/api/cli/tokens`     | piekļuves pilnvara        | admin                              |
| POST   | `/api/cli/tokens`     | piekļuves pilnvara        | admin                              |
| DELETE | `/api/cli/tokens/:id` | piekļuves pilnvara        | admin                              |

Pilnas shēmas skatiet failā [openapi.yaml](../openapi.yaml).
