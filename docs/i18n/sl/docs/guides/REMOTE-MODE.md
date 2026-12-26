# Remote Mode (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Zaženite `omniroute` CLI na prenosnem računalniku, medtem ko OmniRoute sam teče nekje drugje ( VPS, domači strežnik, drug stroj na vašem Tailnetu). Enkrat se prijavite z `omniroute connect` in od takrat naprej ukazi CLI ciljajo na ta oddaljeni strežnik. — isti ukazi, isti izhodni podatki, samo izvedeni proti oddaljenemu strežniku. Nekaj jih lahko deluje le na računalniku, na katerem tečejo: glejte [Ukazi, ki ostanejo na vašem računalniku](#commands-that-stay-on-your-machine).

Ni drugega orodja za namestitev: oddaljeni način je običajni obseg `omniroute` CLI plus** dostopni žetoni** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Kako deluje

```
vaš prenosnik                            oddaljeni OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (geslo → žeton)            │
│  kontekst: vps     │ ───────────────►  │ izda žeton za dostop z obsegom │
│  baseUrl, žeton    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ vsaka upravljalna pot preveri  │
│ zapisuje nastavitve│ ◄───────────────  │ obseg žetona                   │
│ LOKALNO            │                   └───────────────────────────────┘
└────────────────────┘
```

- **Konteksti** shranjujejo vsak po en strežnik (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` preklopi aktivni strežnik; `default` je lokalni.
- **Žetoni za dostop** (`oma_live_…`) dovoljujejo ukaze za upravljanje. Razlikujejo se
  od ključev API za sklepanje (`sk-…`, ki se uporabljajo za `/v1/chat/completions`).
- Na strani strežnika je shranjena samo zgoščena vrednost žetona SHA-256. Žeton v navadnem besedilu se prikaže
  **enkrat**, ob ustvarjanju.

---

## Povezovanje

### Z geslom za upravljanje (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Pretok gesel kuje an** admin** privzeto žeton (geslo imate, tako da že imate popoln nadzor). Downscope z `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Možnosti: `--port <p>` (če jih gostitelj nima), `--name <ctx>` (ime konteksta), `--scope read|write|admin`. Celoten URL je spoštovan tak, kot je: `omniroute connect https://omni.example.com`.

Ko ima strežnik omogočeno dvostopenjsko preverjanje pristnosti na nadzorni plošči (Nastavitve → Varnost), je samo geslo zavrnjeno: CLI nato zahteva kodo iz aplikacije za preverjanje pristnosti (ali obnovitveno kodo). Predajte ga z `--totp <code>` za neinteraktivno uporabo.

Tok gesla sledi politiki prijave na nadzorni plošči. Ko je OIDC edina prijavna pot ali je vklopljena prijava samo z geslom, je `omniroute connect` zavrnjen z `403` na enak način kot prijava z geslom na nadzorni plošči; v načinu samo z geslom še vedno deluje iz samega gostitelja. Namesto tega uporabite vnaprej ustvarjen žeton (naslednji razdelek).

### Z vnaprej ustvarjenim žetonom

Ustvarite žeton z obsegom na nadzorni plošči (ali z `omniroute tokens create`) in ga prilepite — ni potrebno geslo:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI ga potrdi prek `GET /api/cli/whoami` in shrani kot aktivni kontekst.

---

## Območja

Tri ravni, hierarhične (`admin ⊃ write ⊃ read`):

| Področje uporabe | Lahko naredim                                                                             |
| ---------------- | ----------------------------------------------------------------------------------------- |
| `read`           | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                 |
| `write`          | prebrati**+** configure/apply — `setup-codex`, `config set`, kombinacije                  |
| `admin`          | pisati**+** upravljanje — `tokens` CRUD, dodajanje ponudnikov, storitev, pravilnika, oaut |

Strežnik sklepa o obsegu, ki ga zahteva vsaka pot, iz metode HTTP (`GET` → branje, mutacije → pisanje) in skrbniški seznam dovoljenih za občutljive površine (`/api/cli/tokens`, `/api/providers` mutacije, `/api/oauth`, `/api/services`, …). Žeton z nezadostnim obsegom prejme `403` z jasnim sporočilom.

> Poti, ki ustvarjajo procese (`/api/services/*`, `/api/mcp/*`, …), ostanejo** samo povratna zanka** — jih oddaljeni žeton ne more nikoli doseči, ne glede na obseg.

---

## Ukazi, ki ostanejo na vašem računalniku

Ti ukazi delujejo na bazi podatkov, datotekah ali procesih računalnika, na katerem se izvajajo:

| Ukaz                                                                                                                                                     | Za oddaljeni strežnik uporabite                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` ga doseže za združljivo vozlišče) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                       |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                          |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                         |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                              |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | isti ukaz na tem stroju                                                  |

Ko oddaljeni strežnik poimenujete z `--context` ali `--base-url`, se ustavijo, ne spremenijo ničesar in natisnejo ukaz, ki ga bodo uporabili namesto tega. Ko prihaja le iz aktivnega konteksta ali iz okolja, se ustavijo tudi `keys add`, `keys list`, `keys remove` in `providers rotate` ; drugi delujejo na vaš stroj in to povedo.

`keys add`, `keys list`, `keys remove`, `providers rotate` in ukazi `combo` se obrnejo na bazo podatkov vašega računalnika le, če je cilj strežnik vašega računalnika in je ta strežnik izklopljen. Trije ukazi `keys` to storijo tudi, ko ta strežnik nima poti, ki jo potrebujejo. Lastni strežnik vašega računalnika pomeni povratni naslov na `PORT` (privzeto `20128`), `DASHBOARD_PORT` ali `API_PORT`. Katera koli druga vrata povratne zanke so lahko tunel do oddaljenega strežnika, zato se štejejo kot ena. Tunela na enem od lastnih vrat vašega računalnika ni mogoče ločiti: zaprite ga, preden zaženete te ukaze.

Če po shranjevanju konteksta spremenite `PORT`, kontekst `default` ohrani stara vrata in šteje tudi kot oddaljeni strežnik. Shranite kontekst z novimi vrati in preklopite nanj:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Povezovanje storitve Antigravity pri oddaljeni namestitvi

Antigravity uporablja Googlov zaslon za soglasje firstparty/nativeapp. Google izda
avtorizacijsko kodo samo, ko je **povratna preusmeritev loopback**
(`http://127.0.0.1:<port>/callback`) **dosegljiva iz brskalnika, v katerem
potrdite prijavo**. Pri oddaljeni namestitvi na VPS je ta naslov loopback na
strežniku, ne na vašem računalniku, zato zaslon za soglasje **obvisi za vedno in
nikoli ne izda kode** — običajna nadomestna možnost »prilepite URL povratnega
klica« nima ničesar, kar bi lahko prilepili. (To je omejitev na Googlovi strani:
enako se zgodi v vsakem posredniškem strežniku, ki uporablja priloženi namizni
odjemalec Antigravity, ne le v OmniRoute.)

Nadzorna plošča to zazna, preden obtičite: če možnost **Ponudniki → Antigravity →
Poveži** odprete z naslova, ki ni localhost, se splošno obvestilo »kopirajte URL
povratnega klica« nadomesti s spodnjima rešitvama, pri čemer sta vaš gostitelj in
vrata že izpolnjena. (Tudi naslov LAN šteje — `192.168.x.x` za ta povratni klic
ni localhost.)

Za povezavo storitve Antigravity z oddaljenim OmniRoute sta podprta dva načina.

### Možnost A — lokalni pomočnik za prijavo (priporočeno)

OAuth zaženite v **svojem računalniku**, kjer je `127.0.0.1` dosegljiv. Pomočnik
komunicira neposredno z Googlom, zato se postopek soglasja dokonča tam, kjer se
različica v nadzorni plošči ne more.

**Če ste že povezani** (`omniroute connect <host>`), vam ni treba ničesar
kopirati — pomočnik sam posreduje poverilnico tej namestitvi:

```bash
# Na vašem LOKALNEM računalniku (potrebujete Node.js in brskalnik):
omniroute connect 192.168.0.15        # enkrat — ustvari kontekstni žeton z obsegom skrbnika
npx omniroute login antigravity
#   ↳ odpre Googlovo soglasje, zajame povratni klic na lokalnih vratih loopback,
#     ga izmenja in s POST pošlje poverilnico aktivnemu kontekstu:
#
#   Antigravity povezan na http://192.168.0.15:20128 (povezava abc123).
#   Ničesar ni treba prilepiti — ta terminal lahko zaprete.
```

Potisk se izvede samodejno, kadar aktivni kontekst kaže na drug računalnik.
Izrecno ga omogočite ali onemogočite z `--push` / `--no-push`, določen kontekst
pa izberite z `--context <name>`.

**Če vaš računalnik ne more doseči VPS-ja** (zaradi požarnega zidu, brez SSH-ja,
fizično ločena delovna postaja), pomočnik še vedno deluje — potrebuje samo
Google. Uporabite `--no-push` ali pa preprosto pustite, da potisk ne uspe: namesto
da bi zavrgel že dokončano avtorizacijo, bo izpisal podatkovni blok.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Nato na **oddaljeni** nadzorni plošči odprite **Ponudniki → Antigravity → Poveži**
in prilepite blok `omniroute-cred-v1.…` v polje **2. korak** (sprejme bodisi URL
povratnega klica bodisi blok poverilnice). OmniRoute ga dekodira, na strežniški
strani izvede uvodno nastavitev Cloud Code in trajno shrani povezavo.

> Blok vsebuje žeton za osvežitev — obravnavajte ga kot geslo. Pri potisku se
> enkrat pošlje prek overjene povezave vašega konteksta, pri ročnem lepljenju pa
> prek povezave z vašo nadzorno ploščo. V obeh primerih je shranjen šifrirano,
> uspešen potisk pa ga nikoli ne izpiše v terminalu.

Zastavice: `--no-browser` (izpiše URL namesto samodejnega odpiranja),
`--port <n>` (določi vrata loopback), `--timeout <ms>`, `--push` / `--no-push`
(preglasi samodejno dostavo), `--context <name>` (izbere določen kontekst).

### Možnost B — tunel z lokalnim posredovanjem SSH

Če imate dostop SSH do VPS-ja, posredujte vrata nadzorne plošče, da se povratni
klic loopback skozi tunel razreši nazaj do strežnika:

```bash
# Na vašem LOKALNEM računalniku:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# nato v LOKALNEM brskalniku odprite http://localhost:20128 in povežite Antigravity
# na običajen način — preusmeritev 127.0.0.1:20128/callback zdaj doseže VPS prek SSH-ja.
```

Ker do nadzorne plošče dostopate kot `localhost:20128`, se Googlovo soglasje
dokonča, povratni klic pa je prek istega tunela dostavljen strežniku — podatkovni
blok ni potreben. Tunel pustite odprt, dokler povezava ni prikazana kot aktivna.

Za razliko od spodnjih ponudnikov s fiksnim naslovom loopback je tukaj **dovolj
eno posredovanje**: povratni klic Antigravity uporablja kar vrata nadzorne
plošče, zato vam ni treba tunelirati dodatnih vrat, specifičnih za ponudnika.

> Povsem brezglava alternativa (brez pomočnika in tunela) je, da nastavite
> **lastne** Googlove spletne poverilnice OAuth in javni osnovni URL; glejte
> ponudnikove okoljske spremenljivke za OAuth. Zgornji možnosti ne zahtevata
> dodatne nastavitve Googla.

---

## Povezovanje Codex / Grok pri oddaljeni namestitvi (ponudniki s fiksno povratno zanko)

Codex, xAI (`xai-oauth`) in Grok CLI (`grok-cli`) registrirajo** fiksno** loopback `redirect_uri` z njihovo navzgornjo aplikacijo OAuth. OmniRoute ga ne more spremeniti — ponudnik vedno pošlje brskalnik nazaj na isti trdo kodirani naslov:

| Ponudnik    | Popravljen povratni klic, na katerega ponudnik preusmeri |
| ----------- | -------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                    |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                        |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                        |

`localhost` there means **the machine running the browser**, while OmniRoute's PKCE callback server listens on the **server's** loopback. Open the dashboard at a LAN address like `http://192.168.0.15:20128` and the two never meet: the authorization code is delivered to your own laptop's `localhost:1455`, where nothing is listening, and the provider fails the sign-in without surfacing an error.

Nadzorna plošča to zazna, preden odpre pojavno okno, in prikaže ukaz tunel, namesto da dovoli, da prijava tiho spodleti (#8046).

### Popravi — naprej** oboje** pristanišča

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Zahtevani sta dve posredovanji in posredovanje samo enega še vedno ne uspe:

- **`20128`** (vrata nadzorne plošče) naredi izvor pravi lokalni gostitelj, zaradi česar OmniRoute sploh zažene strežnik za povratne klice PKCE — izvor LAN nikoli ne doseže te veje.
- **`1455`** (ponudnikova fiksna vrata za povratni klic) je mesto, kamor je brskalnik poslan nazaj; prenesti se mora skozi povratno zanko strežnika.

Zamenjajte `1455` za `56121`/`56122`, ko povezujete xAI ali Grok CLI, in `20128` za vaša dejanska vrata na armaturni plošči. Pustite tunel odprt, dokler se povezava ne prikaže kot aktivna.

> **Ni dostopa SSH ?** Codex in Grok CLI sprejmeta tudi prilepljeni žeton — the** Prilepite ključ API** /** Uvoz auth.json** v pogovornem oknu za povezavo. Ta pot nima povratne zanke, zato deluje iz katerega koli izvora. Codex poleg tega sprejme žeton golega dostopa ali blob seje `~/.codex/auth.json`. Neprozoren osebni dostopni žeton Codex (`at-...`) gre v** Žeton za dostop** zavihek. Račun se preveri, preden se žeton shrani. Žeton ima omejeno življenjsko dobo in ga je treba zamenjati, tudi če izdajatelj ne ponuja poteka. Brisanje lokalne povezave ne prekliče žetona navzgor. Prekliči ga pri https://chatgpt.com/admin/access-tokens. To je združljivost z uradno poverilnico za zaupanja vredno zasebno uvedbo in ne potrditev. Namenska stran z žetonom za dostop trenutno opisuje delovna prostora Business in Enterprise; generični dokumenti za preverjanje pristnosti Codex še vedno opisujejo Enterprise.

---

## Upravljanje žetonov

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ skrivnost izpiše SAMO ENKRAT — takoj jo kopirajte
omniroute tokens list                 # maskirano: id, ime, obseg, predpona, stanje, veljavnost
omniroute tokens revoke <id|prefix>   # takojšen preklic
omniroute tokens scopes               # razloži tri obsege
```

Ukazi `tokens` zahtevajo poverilnico **admin**. Žetone lahko upravljate tudi na nadzorni plošči pod **Settings → Access Tokens** (ustvarjanje, preklic, kopiranje enkrat). Žetona ni mogoče ustvariti z več pravicami, kot jih ima njegov ustvarjalec. Žeton `admin` lahko ustvari samo upravitelj — seja nadzorne plošče, lokalni CLI na samem strežniku ali `omniroute connect` z geslom. Strojne poverilnice (žeton za dostop `admin` ali ključ API z obsegom `manage`/`admin`) lahko ustvarijo samo žetone `write` in `read`; zahteva zanje z `--scope admin` vrne `403`. Onemogočena prijava ne odpre ustvarjanja: žeton za dostop katerega koli obsega je poverilnica, ki jo sprejmejo poti, ki so vedno zahtevale avtentikacijo, zato anonimni klic dobi `401` pri katerem koli obsegu.

---

## Konfiguriranje CLI za kodiranje iz oddaljenega kataloga

`omniroute configure` prebere živi katalog modelov **aktivnega strežnika** in zapiše konfiguracijo na **vaš** računalnik.

```bash
omniroute configure codex
#   Ponudniki: glm, kmc, ollamacloud, opencode-go, …
#   Ponudnik: glm
#   ID modela: glm/glm-5.2
#   ✔ Zapisano ~/.codex/glm52.config.toml
#   Uporaba:  codex --profile glm52

# neinteraktivno
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# pogosto uporabljen model ohranite na vrhu interaktivnega izbiralnika
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Izbiralnik v lokalni datoteki `model-preferences.json` hrani samo ID-je modelov (nikoli URL-jev ali poverilnic), ločeno po kontekstu in cilju CLI. Priljubljeni modeli so prikazani pred nedavnimi izbirami; z `--unfavorite` odstranite izbrani model s seznama tega konteksta/cilja.

Zapisani profil se na ključ za sklepanje sklicuje prek okoljske spremenljivke (`OMNIROUTE_API_KEY`) — skrivnost se na disk nikoli ne zapiše. Za enkratno osnovno nastavitev Codexa (blok `[model_providers.omniroute]`) glejte [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Zagon CLI proti oddaljenemu strežniku (brez zapisa konfiguracije)

`omniroute run <target>` prav tako upošteva aktivni kontekst: oddaljeni osnovni URL in poverilnica konteksta se vstavita samo v zagnani proces.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → na daljavo
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Predogled natanko tega, kar bo zagnano (samo IMENA okoljskih spremenljivk, nikoli vrednosti):
omniroute run codex --dry-run --json
```

Cilji: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (en vir: `bin/cli/cli-manifest.mjs`). Qwen in Gemini tečeta v začasnem izoliranem domačem imeniku, ki se ob izhodu odstrani, zato se zagon nikoli ne dotakne vaše osebne konfiguracije orodja in vanjo ne pronica.

### Ukazi za nastavitev posameznih CLI-jev

Vsak podprt CLI ima ukaz za nastavitev, ki upošteva oddaljeni strežnik (vsi upoštevajo aktivni kontekst ali `--remote <url> --api-key <key>`):

| CLI         | Ukaz                       | Kaj zapiše                                                                                                                                                                 |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profili `~/.codex/<name>.config.toml` (za vsak model)                                                                                                                      |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (za vsak model)                                                                                                                  |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — ponudnik `omniroute`, združljiv z openai, z vsemi modeli iz kataloga (zaženite `opencode -m omniroute/<model>`)                       |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (način CLI) + izpiše nastavitve razširitve VS Code za prilepitev (združljivo z OpenAI, Base URL **brez** `/v1`)                 |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + nastavitve VS Code `kilocode.*` — združljivo z OpenAI, Base URL **z** `/v1`                                                        |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI `cn`) — `provider: openai`, `apiBase` **z** `/v1`, ključ prek `${{ secrets.OMNIROUTE_API_KEY }}`                        |
| Cursor      | `omniroute setup-cursor`   | izpiše korake v aplikaciji (Settings → Models → Override OpenAI Base URL **z** `/v1` + ključ + model). Konfiguracija Cursorja je neprozorna SQLite — samo panel klepeta    |
| Roo Code    | `omniroute setup-roo`      | zapiše uvozni JSON za Roo (`~/.omniroute/roo-settings.json`), nastavi `roo-cline.autoImportSettingsPath` in izpiše korake v UI (združljivo z OpenAI, Base URL **z** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — ponudnik `openai-compat`, `base_url` **z** `/v1`, ključ prek `$OMNIROUTE_API_KEY`                                                           |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **z** `/v1`, ključ Zed prebere iz `$OMNIROUTE_API_KEY` (nikoli se ne zapiše)      |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **brez** `/v1` + `GOOSE_MODEL`) + recept z okoljem                                                  |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **brez** `/v1` + `model: openai/<id>`) + recept z okoljem (`aider --message --yes`)                                                 |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` vnos V4 `modelProviders.openai` + `OMNIROUTE_API_KEY` v `~/.qwen/.env`                                                                             |

```bash
# OpenCode (ponudnik, združljiv z openai, vsi modeli iz kataloga, oddaljeni VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # ohrani samo ustrezne modele
opencode -m omniroute/glm/glm-5.2 "..."          # najprej izvozite OMNIROUTE_API_KEY
```

> OpenCode ima tudi bogatejšo integracijo v obliki **vtičnika**: `omniroute setup opencode` (zdaj upošteva oddaljeni strežnik prek `--remote`) namesti `@omniroute/opencode-plugin`.
> `setup-opencode` je lahka alternativa, združljiva z openai. Ključ API se sklicuje prek `{env:OMNIROUTE_API_KEY}` — nikoli se ne zapiše na disk.
>
> V OpenCode v2 uporabite namesto tega `@omniroute/opencode-plugin-v2`: isti katalog, drugačna pogodba nalagalnika. Ko je integracija povezana, bere ključ iz lastne shrambe poverilnic OpenCode, zato oddaljeni prehod ne potrebuje nobenega ključa v `opencode.json`.

---

## Upravljanje kontekstov (preklapljanje med strežniki)

A** kontekstu** je shranjen strežnik (baseUrl + poverilnica + obseg). `omniroute connect` ga ustvari in naredi aktivnega; od takrat naprej ukazi ciljajo nanj. Upravljajte in preklapljajte med njimi z `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Zamenjava strežnikov** ukazi — sledijo aktivnemu kontekstu, razen [tistih, ki ostanejo na vašem računalniku](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Ročno dodajte kontekst** (namesto `connect`), preglejte ali preimenujte:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Odstranite kontekst** — zahteva potrditev; podajte `--yes`, da ga preskočite (potrebno za skripte/neinteraktivne lupine, ki sicer varno zavrnejo):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) ni mogoče odstraniti. Odstranjevanje aktivnega konteksta se vrne na `default`. Namig: odstranitev konteksta samo izpusti** lokalni** shranjena poverilnica — prekliče žeton na strežniku z `omniroute tokens revoke <id>`, da dejansko prekine dostop.

**Izvoz / uvoz** kontekstih (npr. za premikanje med stroji). Izvozi privzeto izpustijo poverilnice, vključno s poverilnicami, ki jih shrani nadomestna datoteka. Izrecno uporabite `--include-secrets`, ko je potrebna prenosna varnostna kopija s poverilnicami:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` razreši sklice na verige ključev pred izvozom in ne uspe, če katere koli poverilnice s sklicevanjem ni mogoče prebrati. `--no-secrets` ima vedno prednost. Izvozne datoteke so zapisane atomsko z načinom `0600`. Eksplicitni izvoz s skrivnostjo obravnavajte kot tajno gradivo. Na brezglavih sistemih brez uporabnega obeska za ključe OS se CLI vrne na `config.json` z načinom `0600` in natisne enkratno opozorilo; privzeti izvoz v tem načinu ostane redigiran.

---

## Hiter celovit preizkus

Življenjski cikel, ki ga lahko kopirate in prilepite, za preverjanje oddaljene namestitve od začetka — povežite se, ustvarite
žeton z določenim obsegom, usmerite ukaz, preklopite nazaj in odstranite nastavitev. Zamenjajte
`192.168.0.15` z gostiteljem/naslovom IP svojega strežnika (Tailscale, LAN ali javni
URL `https://…`).

```bash
# 1. Povezava (geslo → skrbniški žeton, shranjen kot kontekst, ki postane aktiven)
omniroute connect 192.168.0.15                 # ali: --key oma_live_xxxx  (brez gesla)
omniroute contexts current                     # prikaže oddaljeni strežnik + obseg

# 2. Uporaba — upravljalni ukazi se zdaj izvajajo proti oddaljenemu strežniku
omniroute tokens create --name laptop --scope read   # ustvari žeton z ožjim obsegom
omniroute tokens list                                 # prikrit seznam iz oddaljenega strežnika

# 3. Preklapljanje sem in tja
omniroute contexts use default                 # → lokalno
omniroute contexts use 192-168-0-15            # → znova oddaljeno (ime iz `contexts list`)

# 4. Odstranitev. OPOMBA: `contexts remove` izbriše samo LOKALNO poverilnico —
#    žetona na strežniku NE prekliče. Če želite dejansko
#    onemogočiti dostop, ga najprej prekličite na strežniku.
omniroute tokens revoke <id|prefix>            # onemogoči dostop na strežniku
omniroute contexts remove 192-168-0-15 --yes   # odstrani lokalni kontekst (tudi če je aktiven → uporabi se default), brez poziva
```

> Z možnostjo `--yes` postane `contexts remove` neinteraktiven (obvezno v skriptah/CI; brez
> nje neinteraktivna lupina zaradi varnosti zavrne odstranitev, namesto da bi obstala). Ob odstranitvi
> **aktivnega** konteksta se samodejno uporabi `default`.

---

## Varnostne opombe

- Žeton v nešifrirani obliki je prikazan enkrat; trajno se shrani samo zgoščena vrednost SHA-256 (enako kot pri ključih API).
- `omniroute connect` ponovno uporabi zaklepanje ob poskusih prijave z grobo silo in beleženje revizijske sledi.
- Za prenos dajte prednost protokolu HTTPS ali omrežju Tailnet; pri navedbi zgolj gostitelja je zaradi priročnosti v omrežju LAN/Tailscale privzeto uporabljen `http://` — za TLS podajte celoten URL `https://…`.
- Prednostna lokalna datoteka konteksta je `~/.omniroute/config.json` (`chmod 600`), ki vsebuje samo `credentialRef`; sam žeton je shranjen v sistemski shrambi poverilnic (`keytar`) in se nikoli ne izpisuje v dnevnike. Namestitve brez grafičnega vmesnika in brez delujoče izvorne shrambe poverilnic kot izrecno nadomestno možnost uporabljajo isto datoteko z dovoljenji `0600` ter enkrat prikažejo opozorilo. Po namestitvi zalednega sistema shrambe poverilnic uporabite `omniroute contexts migrate --yes`.

---

## Končne točke API-ja (referenca)

| Method | Route                 | Auth                        | Scope                         |
| ------ | --------------------- | --------------------------- | ----------------------------- |
| POST   | `/api/cli/connect`    | geslo; 2FA, če je omogočena | — (javno, zaščiteno z geslom) |
| GET    | `/api/cli/whoami`     | žeton za dostop             | branje                        |
| GET    | `/api/cli/tokens`     | žeton za dostop             | skrbnik                       |
| POST   | `/api/cli/tokens`     | žeton za dostop             | skrbnik                       |
| DELETE | `/api/cli/tokens/:id` | žeton za dostop             | skrbnik                       |

Za celotne sheme si oglejte [openapi.yaml](../openapi.yaml).
