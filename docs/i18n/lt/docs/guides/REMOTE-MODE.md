# Remote Mode (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Paleiskite `omniroute` CLI savo nešiojamajame kompiuteryje, o pats OmniRoute veikia kažkur kitur ( VPS, namų serveryje, kitame jūsų Tailnet kompiuteryje). Vieną kartą prisijungiate naudodami `omniroute connect` ir nuo tada CLI komandos nukreipia į tą nuotolinį serverį — tos pačios komandos, ta pati išvestis, tik vykdoma nuotolinio valdymo pulte. Kai kurie gali veikti tik tuo įrenginiu, kuriame jie veikia: žr. [Komandos, kurios lieka jūsų įrenginyje](#commands-that-stay-on-your-machine).

Nėra antrojo įrankio, kurį reikia įdiegti: nuotolinis režimas yra įprastas `omniroute` CLI plus apimtis** prieigos žetonus** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Kaip tai veikia

```
jūsų nešiojamasis kompiuteris             nuotolinė „OmniRoute“ (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (slaptažodis → prieigos raktas) │
│  kontekstas: vps   │ ───────────────►  │ išduoda aprėptimi apribotą    │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ prieigos raktą; kiekviename    │
│ konfigūracijas     │ ◄───────────────  │ valdymo maršrute tikrinama     │
│ įrašo VIETIŠKAI    │                   │ prieigos rakto aprėptis        │
└────────────────────┘                   └───────────────────────────────┘
```

- **Kontekstuose** saugomas po vieną serverį (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` pakeičia aktyvų serverį; `default` yra vietinis.
- **Prieigos raktai** (`oma_live_…`) suteikia teisę vykdyti valdymo komandas. Jie
  skiriasi nuo išvedimo API raktų (`sk-…`, naudojamų su `/v1/chat/completions`).
- Serverio pusėje saugoma tik prieigos rakto SHA-256 maiša. Nešifruotas tekstas parodomas
  **vieną kartą**, sukūrimo metu.

---

## Prisijungimas

### Su valdymo slaptažodžiu (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Slaptažodžių srautas minta an** admin** prieigos raktas pagal numatytuosius nustatymus (turite slaptažodį, todėl jau turite visišką valdymą). Sumažėjimas su `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Parinktys: `--port <p>` (kai priegloba neturi), `--name <ctx>` (konteksto pavadinimas), `--scope read|write|admin`. Visas URL gerbiamas toks, koks yra: `omniroute connect https://omni.example.com`.

Kai serveryje įjungtas dviejų veiksnių autentifikavimas prietaisų skydelyje (nustatymai → Security), atmetamas vien slaptažodis: tada CLI paprašys kodo iš autentifikavimo programos (arba atkūrimo kodo). Perduokite jį priekyje naudodami `--totp <code>`, kad galėtumėte naudoti neinteraktyviai.

Slaptažodžių srautas atitinka prietaisų skydelio prisijungimo politiką. Kai OIDC yra vienintelis prisijungimo kelias arba prisijungimas tik slaptažodžiu, `omniroute connect` atmetamas naudojant `403` taip pat, kaip ir prietaisų skydelio slaptažodžio prisijungimas; tik slaptažodžio režimu jis vis tiek veikia iš paties pagrindinio kompiuterio. Vietoj to naudokite iš anksto sugeneruotą prieigos raktą (kita dalis).

### Su iš anksto sugeneruotu žetonu

Sugeneruokite aprėpties prieigos raktą prietaisų skydelyje (arba naudodami `omniroute tokens create`) ir įklijuokite jį — nereikia slaptažodžio:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI patvirtina jį per `GET /api/cli/whoami` ir išsaugo kaip aktyvų kontekstą.

---

## Taikymo sritis

Trys lygiai, hierarchinis (`admin ⊃ write ⊃ read`):

| Taikymo sritis | Gali padaryti                                                                      |
| -------------- | ---------------------------------------------------------------------------------- |
| `read`         | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`          |
| `write`        | skaityti**+** configure/apply — `setup-codex`, `config set`, kombinacijos          |
| `admin`        | rašyti**+** tvarkyti — `tokens` CRUD, pridėti teikėjus, paslaugas, politiką, oauth |

Serveris nustato apimtį, kurios reikia kiekvienam maršrutui, naudodamas HTTP metodą (`GET` → skaitymas, mutacijos → rašymas) ir jautrių paviršių administratoriaus leistinų sąrašą (`/api/cli/tokens`, `/api/providers` mutacijos, `/api/oauth`, `/api/services`, ...). Nepakankamos apimties prieigos raktas gauna `403` su aiškiu pranešimu.

> Maršrutai, kurie sukuria procesus (`/api/services/*`, `/api/mcp/*`, …), išlieka** tik grįžtamasis ryšys** — nuotolinis prieigos raktas niekada negali jų pasiekti, nepaisant taikymo srities.

---

## Komandos, kurios lieka jūsų kompiuteryje

Šios komandos veikia duomenų bazėje, failuose arba mašinos, kurioje jos veikia, procesuose:

| komandą                                                                                                                                                  | Nuotoliniam serveriui naudokite                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` pasiekia suderinamą mazgą) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                   |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                  |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                       |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | ta pati komanda toje mašinoje                                     |

Kai nuotoliniam serveriui suteikiate pavadinimą `--context` arba `--base-url`, jie sustoja, nieko nekeičia ir išspausdina komandą, kurią reikia naudoti. Kai tai ateina tik iš aktyvaus konteksto arba iš aplinkos, `keys add`, `keys list`, `keys remove` ir `providers rotate` taip pat sustoja; kiti veikia jūsų mašinoje ir taip sako.

`keys add`, `keys list`, `keys remove`, `providers rotate` ir `combo` komandos kreipiasi į jūsų kompiuterio duomenų bazę tik tada, kai taikinys yra jūsų kompiuterio serveris ir tas serveris išjungtas. Trys `keys` komandos taip pat tai daro, kai tas serveris neturi reikiamo maršruto. Jūsų įrenginio serveris reiškia atgalinio ryšio adresą `PORT` (numatytasis `20128`), `DASHBOARD_PORT` arba `API_PORT`. Bet kuris kitas atgalinio ryšio prievadas gali būti tunelis į nuotolinį serverį, todėl jis skaičiuojamas kaip vienas. Tunelio viename iš jūsų kompiuterio prievadų negalima atskirti: uždarykite jį prieš paleisdami šias komandas.

Jei pakeisite `PORT` išsaugoję kontekstą, `default` kontekstas išsaugos senąjį prievadą ir taip pat skaičiuojamas kaip nuotolinis serveris. Išsaugokite kontekstą naudodami naują prievadą ir perjunkite į jį:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Antigravity prijungimas nuotoliniame dieginyje

Antigravity naudoja Google pirmosios šalies / savosios programos sutikimo ekraną. Google
išduoda autorizacijos kodą tik tada, kai **vietinio ciklo peradresavimas**
(`http://127.0.0.1:<port>/callback`) yra **pasiekiamas iš naršyklės, kurioje
patvirtinamas prisijungimas**. Nuotoliniame VPS dieginyje šis vietinis ciklas veikia
serveryje, o ne jūsų kompiuteryje, todėl sutikimo ekranas **užstringa visam laikui ir
kodo nepateikia** — įprastame atsarginiame variante „įklijuokite atgalinio iškvietimo
URL“ nėra ko įklijuoti. (Tai Google pusės apribojimas: taip pat užstringa bet kuris
tarpinis serveris, naudojantis komplekte pateikiamą Antigravity darbalaukio klientą,
ne tik OmniRoute.)

Prietaisų skydelis tai aptinka dar prieš jums įstringant: atidarius **Providers → Antigravity →
Connect** ne iš localhost adreso, bendrasis pranešimas „nukopijuokite atgalinio iškvietimo URL“
pakeičiamas dviem toliau nurodytais sprendimais, kuriuose jūsų prieglobos serveris ir prievadas
jau įrašyti. (LAN adresas taip pat įskaitomas — šio atgalinio iškvietimo požiūriu
`192.168.x.x` nėra localhost.)

Yra du palaikomi būdai prijungti Antigravity prie nuotolinio OmniRoute.

### A variantas — vietinė prisijungimo pagalbinė priemonė (rekomenduojama)

Paleiskite OAuth **savo kompiuteryje**, kuriame `127.0.0.1` yra pasiekiamas. Pagalbinė
priemonė tiesiogiai susisiekia su Google, todėl sutikimo procesas užbaigiamas ten, kur
prietaisų skydelio versija to padaryti negali.

**Jei jau esate prisijungę** (`omniroute connect <host>`), nieko kopijuoti
nereikia — pagalbinė priemonė pati perduos prisijungimo duomenis tam dieginiui:

```bash
# Jūsų VIETINIAME kompiuteryje (reikia Node.js ir naršyklės):
omniroute connect 192.168.0.15        # vieną kartą — sukuria administratoriaus apimties konteksto prieigos raktą
npx omniroute login antigravity
#   ↳ atidaro Google sutikimo ekraną, priima atgalinį iškvietimą per vietinio ciklo prievadą,
#     atlieka keitimą ir POST užklausa nusiunčia prisijungimo duomenis į aktyvų kontekstą:
#
#   Antigravity prijungtas adresu http://192.168.0.15:20128 (ryšys abc123).
#   Nieko įklijuoti nereikia — galite užverti šį terminalą.
```

Perdavimas atliekamas automatiškai, kai aktyvus kontekstas nurodo kitą
kompiuterį. Bet kurią veikseną galite priverstinai įjungti naudodami `--push` / `--no-push`,
o konkretų kontekstą pasirinkti naudodami `--context <name>`.

**Jei jūsų kompiuteris negali pasiekti VPS** (užblokuota užkardos, nėra SSH, izoliuota
darbo vieta), pagalbinė priemonė vis tiek veiks — jai _reikalingas_ tik Google. Naudokite
`--no-push` arba tiesiog leiskite perdavimui nepavykti: tuomet, užuot atmetusi jau
užbaigtą autorizaciją, ji išves duomenų bloką.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Tada **nuotoliniame** prietaisų skydelyje pasirinkite **Providers → Antigravity → Connect**
ir įklijuokite `omniroute-cred-v1.…` bloką į lauką **Step 2** (jame galima įvesti
atgalinio iškvietimo URL arba prisijungimo duomenų bloką). OmniRoute jį dekoduoja,
serveryje atlieka Cloud Code įvedimo procesą ir išsaugo ryšį.

> Duomenų bloke yra atnaujinimo prieigos raktas — saugokite jį kaip slaptažodį. Naudojant
> perdavimą, jis vieną kartą siunčiamas autentifikuotu jūsų konteksto ryšiu; įklijuojant —
> jūsų prietaisų skydelio ryšiu. Abiem atvejais jis saugomas užšifruotas, o sėkmingai
> perdavus niekada neišvedamas jūsų terminale.

Parinktys: `--no-browser` (išvesti URL, užuot automatiškai jį atidarius), `--port <n>`
(nustatyti vietinio ciklo prievadą), `--timeout <ms>`, `--push` / `--no-push` (nepaisyti
automatinio pristatymo nuostatos), `--context <name>` (pasirinkti konkretų kontekstą).

### B variantas — SSH vietinio persiuntimo tunelis

Jei turite SSH prieigą prie VPS, persiųskite prietaisų skydelio prievadą, kad vietinio
ciklo atgalinis iškvietimas per tunelį būtų nukreiptas atgal į serverį:

```bash
# Jūsų VIETINIAME kompiuteryje:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# tada VIETINĖJE naršyklėje atidarykite http://localhost:20128 ir įprastai prijunkite Antigravity
# — dabar 127.0.0.1:20128/callback peradresavimas per SSH pasiekia VPS.
```

Kadangi prietaisų skydelį pasiekiate adresu `localhost:20128`, Google sutikimo
procesas užbaigiamas, o atgalinis iškvietimas tuo pačiu tuneliu pristatomas į serverį —
duomenų bloko nereikia. Laikykite tunelį atvirą, kol ryšys bus rodomas kaip aktyvus.

Kitaip nei toliau nurodytiems teikėjams su fiksuotu vietiniu ciklu, čia **pakanka vieno
persiuntimo**: Antigravity atgalinis iškvietimas naudoja patį prietaisų skydelio prievadą,
todėl nereikia tuneliu persiųsti antro, konkrečiam teikėjui skirto prievado.

> Visiškai automatizuota alternatyva be grafinės sąsajos (be pagalbinės priemonės ir be
> tunelio) — sukonfigūruoti **savo** Google OAuth žiniatinklio prisijungimo duomenis ir
> viešą bazinį URL; žr. teikėjo OAuth aplinkos kintamuosius. Dviem pirmiau nurodytiems
> variantams nereikia jokios papildomos Google konfigūracijos.

---

## Codex / Grok prijungimas nuotoliniu būdu (fiksuoto ciklo teikėjai)

Codex, xAI (`xai-oauth`) ir Grok CLI (`grok-cli`) registruoja a** pataisyta** loopback `redirect_uri` su jų OAuth programa. OmniRoute negali jo pakeisti — teikėjas visada siunčia naršyklę atgal tuo pačiu koduotu adresu:

| Teikėjas    | Ištaisytas atgalinis skambutis, į kurį teikėjas nukreipia |
| ----------- | --------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                     |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                         |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                         |

`localhost` ten reiškia** kompiuteryje, kuriame veikia naršyklė** , o OmniRoutePKCE atgalinio skambinimo serveris klausosi** serverio** kilpa atgal. Atidarykite prietaisų skydelį LAN adresu, pvz. `http://192.168.0.15:20128`, ir jiedu niekada nesusitinka: prieigos kodas pristatomas į jūsų nešiojamojo kompiuterio `localhost:1455`, kur niekas neklauso, o paslaugų teikėjas nesugeba prisijungti, nepastebėdamas klaidos.

Prietaisų skydelis tai aptinka prieš atidarydamas iššokantįjį langą ir rodo tunelio komandą, o ne leidžia tyliai prisijungti (#8046).

### Pataisykite — į priekį** tiek** prievadai

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Reikalingi du persiuntimai, o persiųsti tik vieną vis tiek nepavyksta:

- **`20128`** (prietaisų skydelio prievadas) padaro originalą true-localhost, todėl OmniRoute apskritai paleidžia PKCE atgalinio ryšio serverį, — LAN šaltinis niekada nepasiekia tos šakos.
- **`1455`** (tiekėjo fiksuotas atgalinio skambinimo prievadas) yra vieta, kur naršyklė siunčiama atgal; jis turi pereiti prie serverio atgalinio ryšio.

Pakeiskite `1455` į `56121`/`56122` kai jungiate xAI arba Grok CLI, o `20128` į tikrąjį prietaisų skydelio prievadą. Laikykite tunelį atidarytą, kol ryšys bus rodomas kaip aktyvus.

> **Nėra SSH prieigos?** Codex ir Grok CLI taip pat priima įklijuotą žetoną — the** Įklijuokite API raktą** /** Importuoti auth.json** prisijungimo dialogo lange. Šiame kelyje nėra atgalinio skambinimo, todėl jis veikia bet kurioje vietoje. Codex papildomai priima plikos prieigos prieigos raktą arba `~/.codex/auth.json` seanso blob. Nepermatomas Codex asmeninės prieigos prieigos raktas (`at-...`) patenka į** Prieigos prieigos raktas** skirtuką. Paskyra patikrinama prieš išsaugant prieigos raktą. Žetonas turi ribotą galiojimo laiką ir turėtų būti pasuktas, net jei išdavėjas nesiūlo galiojimo pabaigos. Ištrynus vietinį ryšį, prieigos raktas neatšaukiamas. Atšaukti jį https://chatgpt.com/admin/access-tokens. Tai suderinamumas su oficialiu patikimo privataus diegimo kredencialu, o ne patvirtinimu. Specialiame prieigos prieigos rakto puslapyje šiuo metu aprašomos verslo ir įmonės darbo vietos; bendrieji Codex autentifikavimo dokumentai vis dar apibūdina Enterprise.

---

## Žetonų valdymas

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ paslaptį parodo VIENĄ kartą — nukopijuokite ją dabar
omniroute tokens list                 # maskuoti: id, pavadinimas, scope, priešdėlis, būsena, galiojimo pabaiga
omniroute tokens revoke <id|prefix>   # nedelsiant atšaukti
omniroute tokens scopes               # paaiškina tris scope lygius
```

`tokens` komandoms reikalingi **admin** prisijungimo duomenys. Žetonus taip pat galite valdyti valdymo skydelyje skiltyje **Nustatymai → Prieigos žetonai** (kurti, atšaukti, kopijuoti vieną kartą).

Žetono niekada negalima išduoti su didesnėmis teisėmis, nei turi jį sukūrusi tapatybė. `admin` žetoną gali sukurti tik operatorius: valdymo skydelio sesija, vietinis CLI pačiame serveryje arba `omniroute connect` su slaptažodžiu. Mašininiai prisijungimo duomenys (`admin` prieigos žetonas arba API raktas su `manage`/`admin` taikymo sritimi) gali išduoti tik `write` ir `read` žetonus. Jei jie prašo `--scope admin`, grąžinamas `403`. Prisijungimo išjungimas neatveria žetonų kūrimo: bet kurios taikymo srities prieigos žetonas yra prisijungimo duomenys, kuriuos visada autentifikuoti maršrutai priima, todėl anoniminis iškvietimas bet kurioje taikymo srityje gauna `401`.

---

## Kodavimo CLI konfigūravimas iš nuotolinio katalogo

`omniroute configure` nuskaito **aktyvaus serverio** tiesioginį modelių katalogą ir įrašo konfigūraciją **jūsų** kompiuteryje.

```bash
omniroute configure codex
#   Teikėjai: glm, kmc, ollamacloud, opencode-go, …
#   Teikėjas: glm
#   Modelio id: glm/glm-5.2
#   ✔ Įrašyta ~/.codex/glm52.config.toml
#   Naudojimas:  codex --profile glm52

# neinteraktyviai
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# laikykite dažnai naudojamą modelį interaktyviojo pasirinkimo viršuje
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Pasirinkimo įrankis vietiniame faile `model-preferences.json` saugo tik modelių ID (niekada URL ar prisijungimo duomenų), apibrėžtus pagal kontekstą ir CLI tikslą. Mėgstamiausi rodomi prieš naujausius pasirinkimus. Naudokite `--unfavorite`, kad pašalintumėte pasirinktą modelį iš to konteksto / tikslo sąrašo.

Įrašytas profilis nurodo išvadų raktą per aplinkos kintamąjį `OMNIROUTE_API_KEY`. Paslaptis niekada neįrašoma į diską. Vienkartinei bazinei Codex sąrankai (`[model_providers.omniroute]` blokas) žr. [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI paleidimas prieš nuotolinį serverį (konfigūracija neįrašoma)

`omniroute run <target>` taip pat atsižvelgia į aktyvų kontekstą: nuotolinio serverio bazinis URL ir konteksto prisijungimo duomenys įterpiami tik į paleidžiamą procesą.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → nuotolinis
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Tiksliai peržiūrėkite, kas būtų paleista (tik aplinkos kintamųjų pavadinimai, ne reikšmės):
omniroute run codex --dry-run --json
```

Tikslai: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (vienintelis šaltinis: `bin/cli/cli-manifest.mjs`). Qwen ir Gemini paleidžiami laikinuose izoliuotuose namų kataloguose, kurie pašalinami išeinant, todėl paleidimas niekada nepaliečia jūsų asmeninės įrankių konfigūracijos ir į ją nenutekėja.

### Sąrankos komandos pagal CLI

Kiekvienas palaikomas CLI turi į nuotolinį serverį atsižvelgiančią sąrankos komandą (visos laikosi aktyvaus konteksto arba `--remote <url> --api-key <key>`):

| CLI         | Komanda                    | Ką ji įrašo                                                                                                                                                                                                      |
| ----------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profiliai (pagal modelį)                                                                                                                                                           |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (pagal modelį)                                                                                                                                                         |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json`: teikėjas `omniroute` su openai suderinama API ir visais katalogo modeliais (paleiskite `opencode -m omniroute/<model>`)                                                      |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI režimas) + atspausdina VS Code plėtinio nustatymus įklijavimui (OpenAI suderinamas, Base URL **be** `/v1`)                                                       |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*` nustatymai: OpenAI suderinamas, Base URL **su** `/v1`                                                                                               |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI): `provider: openai`, `apiBase` **su** `/v1`, raktas per `${{ secrets.OMNIROUTE_API_KEY }}`                                                              |
| Cursor      | `omniroute setup-cursor`   | atspausdina programėlės veiksmus (Settings → Models → Override OpenAI Base URL **su** `/v1` + raktas + modelis). Cursor konfigūracija yra neskaidri SQLite duomenų bazė, todėl ji taikoma tik pokalbių skydeliui |
| Roo Code    | `omniroute setup-roo`      | įrašo Roo importo failą JSON formatu (`~/.omniroute/roo-settings.json`) + nustato `roo-cline.autoImportSettingsPath` + atspausdina UI veiksmus (OpenAI suderinamas, Base URL **su** `/v1`)                       |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json`: teikėjas `openai-compat`, `base_url` **su** `/v1`, raktas per `$OMNIROUTE_API_KEY`                                                                                                 |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json`: `language_models.openai_compatible.omniroute`, `api_url` **su** `/v1`, raktą Zed nuskaito iš `$OMNIROUTE_API_KEY` (niekada neįrašomas)                                            |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **be** `/v1` + `GOOSE_MODEL`) + env receptas                                                                                              |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **be** `/v1` + `model: openai/<id>`) + env receptas (`aider --message --yes`)                                                                                             |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json`, V4 įrašas `modelProviders.openai` + `OMNIROUTE_API_KEY` faile `~/.qwen/.env`                                                                                                            |

```bash
# OpenCode (openai suderinamas teikėjas, visi katalogo modeliai, nuotolinis VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # palikti tik atitinkamus modelius
opencode -m omniroute/glm/glm-5.2 "..."          # pirma eksportuokite OMNIROUTE_API_KEY
```

> OpenCode taip pat turi turtingesnę **plugin** integraciją: `omniroute setup opencode`
> (dabar atsižvelgianti į nuotolinį serverį per `--remote`) įdiegia `@omniroute/opencode-plugin`.
> `setup-opencode` yra lengvesnė openai suderinama alternatyva. API raktas nurodomas
> per `{env:OMNIROUTE_API_KEY}` ir niekada neįrašomas į diską.
>
> OpenCode v2 vietoj jo naudokite `@omniroute/opencode-plugin-v2`: tas pats katalogas,
> bet kitokia įkėlimo sutartis. Kai integracija prijungta, jis skaito raktą iš paties OpenCode
> prisijungimo duomenų saugyklos, todėl nuotoliniam šliuzui `opencode.json` visai nereikia rakto.

---

## Kontekstų tvarkymas (perjungimas tarp serverių)

A** kontekste** yra išsaugotas serveris (baseUrl + kredencialų + apimtis). `omniroute connect` sukuria vieną ir suaktyvina; nuo tada komandos nukreiptos į jį. Tvarkykite ir perjunkite juos naudodami `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Perjungti serverius** — komandos seka aktyvų kontekstą, išskyrus [tas, kurios lieka jūsų kompiuteryje](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Pridėkite kontekstą rankiniu būdu** (vietoj `connect`), patikrinkite arba pervardykite:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Pašalinkite kontekstą** — ragina patvirtinti; Perduokite `--yes`, kad praleistumėte (būtina scenarijus / neinteraktyvius apvalkalus, kurie kitu atveju saugiai atsisako):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) negalima pašalinti. Pašalinus aktyvų kontekstą, grįžtama į `default`. Patarimas: pašalinus kontekstą, tik atmetama** vietinis** išsaugoti kredencialai — atšaukti prieigos raktą serveryje su `omniroute tokens revoke <id>`, kad iš tikrųjų panaikintumėte prieigą.

**Eksportas / importas** kontekstų (pvz., perkelti juos tarp mašinų). Eksportuojant pagal numatytuosius nustatymus neįtraukiami kredencialai, įskaitant atsarginio failo saugomus kredencialus. Naudokite `--include-secrets` aiškiai, kai reikia atsarginės kopijos su kredencialais:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` išsprendžia raktų pakabuko nuorodas prieš eksportuojant ir nepavyksta, jei nepavyksta nuskaityti bet kurio nurodyto kredencialo. `--no-secrets` visada turi pirmenybę. Eksporto failai parašyti atomiškai naudojant režimą `0600`. Aiškų paslaptį turintį eksportą traktuokite kaip slaptą medžiagą. Sistemose be galvučių be tinkamo OS raktų pakabuko CLI grįžta į `config.json` su režimu `0600` ir išspausdina vienkartinį įspėjimą; numatytasis eksportavimas šiame režime lieka redaguotas.

---

## Greita viso proceso patikra

Nukopijuojama komandų seka, skirta nuotolinei sąrankai patikrinti nuo pradžių: prisijungti, sukurti
apribotos taikymo srities prieigos raktą, nukreipti komandą, grįžti atgal ir viską pašalinti. Pakeiskite
`192.168.0.15` savo serverio pagrindinio kompiuterio vardu / IP adresu („Tailscale“, LAN arba viešu
`https://…` URL).

```bash
# 1. Prisijunkite (slaptažodis → administratoriaus prieigos raktas, išsaugomas kaip aktyviu tampantis kontekstas)
omniroute connect 192.168.0.15                 # arba: --key oma_live_xxxx  (be slaptažodžio)
omniroute contexts current                     # parodo nuotolinį serverį ir taikymo sritį

# 2. Naudokite jį – dabar valdymo komandos vykdomos nuotoliniame serveryje
omniroute tokens create --name laptop --scope read   # sukuria siauresnės taikymo srities prieigos raktą
omniroute tokens list                                 # užmaskuotas sąrašas iš nuotolinio serverio

# 3. Perjunkite pirmyn ir atgal
omniroute contexts use default                 # → vietinis
omniroute contexts use 192-168-0-15            # → vėl nuotolinis (pavadinimas iš `contexts list`)

# 4. Pašalinkite. PASTABA: `contexts remove` ištrina tik VIETINIUS prisijungimo duomenis –
#    ji NEATŠAUKIA prieigos rakto serveryje. Jei norite iš tikrųjų
#    panaikinti prieigą, pirmiausia atšaukite jį serveryje.
omniroute tokens revoke <id|prefix>            # panaikina prieigą serveryje
omniroute contexts remove 192-168-0-15 --yes   # pašalina vietinį kontekstą (net jei jis aktyvus → grįžtama prie default), be patvirtinimo
```

> `--yes` leidžia vykdyti `contexts remove` neinteraktyviai (būtina scenarijuose / CI; be
> jo neinteraktyvus apvalkalas saugiai atsisako vykdyti veiksmą, užuot pakibęs). Pašalinus
> **aktyvų** kontekstą, automatiškai grįžtama prie `default`.

---

## Saugumo pastabos

- Atviras prieigos rakto tekstas parodomas vieną kartą; išsaugoma tik SHA-256 maiša (kaip ir API raktų).
- `omniroute connect` pakartotinai naudoja prisijungimo apsaugą nuo bandymų parinkti slaptažodį ir audito žurnalų registravimą.
- Duomenims perduoti rekomenduojama naudoti HTTPS arba Tailnet; nurodžius tik pagrindinį kompiuterį, pagal numatytąsias nuostatas naudojama `http://`, kad būtų patogu naudoti LAN / Tailscale tinkle — norėdami naudoti TLS, perduokite visą `https://…` URL.
- Rekomenduojamas vietinio konteksto failas yra `~/.omniroute/config.json` (`chmod 600`), kuriame yra tik `credentialRef`; pats prieigos raktas saugomas OS raktinėje (`keytar`) ir niekada nespausdinamas žurnaluose. Diegimuose be grafinės sąsajos, kuriuose nėra veikiančios savosios raktinės, kaip aiškiai nurodyta atsarginė priemonė naudojamas tas pats `0600` failas ir vieną kartą pateikiamas įspėjimas. Įdiegę raktinės posistemę, naudokite `omniroute contexts migrate --yes`.

---

## API galiniai taškai (nuoroda)

| Method | Route                 | Auth                          | Scope                               |
| ------ | --------------------- | ----------------------------- | ----------------------------------- |
| POST   | `/api/cli/connect`    | slaptažodis; 2FA, jei įjungta | — (viešas, apsaugotas slaptažodžiu) |
| GET    | `/api/cli/whoami`     | prieigos žetonas              | read                                |
| GET    | `/api/cli/tokens`     | prieigos žetonas              | admin                               |
| POST   | `/api/cli/tokens`     | prieigos žetonas              | admin                               |
| DELETE | `/api/cli/tokens/:id` | prieigos žetonas              | admin                               |

Žr. [openapi.yaml](../openapi.yaml), kur pateiktos visos schemos.
