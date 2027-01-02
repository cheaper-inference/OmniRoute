# Remote Mode (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Spustite `omniroute` CLI na svojom notebooku, zatiaľ čo samotné OmniRoute beží niekde inde ( VPS, domáci server, iný počítač na vašom Tailnete). Raz sa prihlásite pomocou `omniroute connect` a odvtedy sa príkazy CLI zameriavajú na vzdialený server — rovnaké príkazy, rovnaký výstup, práve vykonávané na vzdialenom serveri. Niektorí z nich môžu pôsobiť iba na počítači, na ktorom bežia: pozrite si [Príkazy, ktoré zostávajú na vašom počítači](#commands-that-stay-on-your-machine).

Neexistuje žiadny druhý nástroj na inštaláciu: vzdialený režim je bežný `omniroute` CLI plus rozsah** prístupové tokeny** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Ako to funguje

```
váš notebook                             vzdialený OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (heslo → token)           │
│  kontext: vps      │ ───────────────►  │ vydá prístupový token s       │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ kontrolou rozsahu pre každú    │
│ zapisuje konfigur. │ ◄───────────────  │ trasu správy                  │
│ LOKÁLNE            │                   └───────────────────────────────┘
└────────────────────┘
```

- **Kontexty** uchovávajú každý jeden server (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` prepne aktívny server; `default` je lokálny.
- **Prístupové tokeny** (`oma_live_…`) autorizujú príkazy správy. Líšia sa
  od API kľúčov na inferenciu (`sk-…`, používaných pre `/v1/chat/completions`).
- Na strane servera sa uchováva iba SHA-256 hash tokenu. Token v otvorenom texte sa zobrazí
  **iba raz**, pri vytvorení.

---

## Pripája sa

### S heslom pre správu (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Heslo flow razítka an** admin** token štandardne (heslo držíte, takže už máte plnú kontrolu). Downscope s `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Možnosti: `--port <p>` (keď hostiteľ nemá žiadne), `--name <ctx>` (kontextový názov), `--scope read|write|admin`. Celé URL sa ctí tak, ako je: `omniroute connect https://omni.example.com`.

Keď má server povolenú dvojfaktorovú autentifikáciu dashboardu (Nastavenia → Security), zamietne sa iba heslo: CLI si potom vypýta kód z overovacej aplikácie (alebo kód na obnovenie). Pre neinteraktívne použitie ho odovzdajte dopredu so `--totp <code>`.

Tok hesiel sa riadi zásadami prihlasovania na dashboarde. Keď je OIDC jedinou prihlasovacou cestou alebo je zapnuté prihlásenie len pomocou prístupového kľúča, `omniroute connect` sa odmietne so `403` rovnakým spôsobom ako prihlásenie heslom na dashboard; v režime iba s prístupovým kľúčom stále funguje zo samotného hostiteľa. Namiesto toho použite vopred vygenerovaný token (ďalšia časť).

### S vopred vygenerovaným tokenom

Vygenerujte token s rozsahom na informačnom paneli (alebo pomocou `omniroute tokens create`) a vložte ho — bez potreby hesla:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI ho overí cez `GET /api/cli/whoami` a uloží ho ako aktívny kontext.

---

## Rozsahy

Tri úrovne, hierarchické (`admin ⊃ write ⊃ read`):

| Rozsah  | Dá sa                                                                                  |
| ------- | -------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`              |
| `write` | čítať**+** configure/apply — `setup-codex`, `config set`, kombá                        |
| `admin` | písať**+** spravovať — `tokens` CRUD, pridávať poskytovateľov, služby, politiku, oauth |

Server odvodzuje rozsah, ktorý každá cesta vyžaduje, z metódy HTTP (čítanie `GET` →, zápis mutácií →) plus zoznam povolených správcov pre citlivé povrchy ( mutácie `/api/cli/tokens`, `/api/providers` a `/api/provider-nodes`, `/api/oauth`, `/api/services`, …). Pozrite si [časť Manažérske overenie](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Token s nedostatočným rozsahom dostane `403` s jasnou správou.

> Cesty, ktoré vytvárajú procesy (`/api/services/*`, `/api/mcp/*`, ...), zostávajú** iba spätná slučka** — vzdialený token ich nikdy nemôže dosiahnuť, bez ohľadu na rozsah.

---

## Príkazy, ktoré zostanú na vašom počítači

Tieto príkazy pracujú s databázou, súbormi alebo procesmi stroja, na ktorom bežia:

| Príkaz                                                                                                                                                             | Pre vzdialený server použite                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` ho dosiahne pre kompatibilný uzol) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                        |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                           |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                          |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                               |
| `status`                                                                                                                                                           | `health`                                                                  |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | rovnaký príkaz na tomto stroji                                            |

Keď pomenujete vzdialený server pomocou `--context` alebo `--base-url`, zastavia sa, nič nezmenia a vytlačia príkaz, ktorý sa má použiť. Keď prichádza iba z aktívneho kontextu alebo z prostredia, `keys add`, `keys list`, `keys remove` a `providers rotate` sa tiež zastaví; ostatní konajú na vašom stroji a hovoria to.

Príkazy `keys add`, `keys list`, `keys remove`, `providers rotate` a `combo` sa obrátia na databázu vášho počítača iba vtedy, keď je cieľom vlastný server vášho počítača a tento server je vypnutý. Tri príkazy `keys` to robia aj vtedy, keď server nemá požadovanú trasu. Vlastný server vášho počítača znamená adresu spätnej slučky na `PORT` (predvolené `20128`), `DASHBOARD_PORT` alebo `API_PORT`. Akýkoľvek iný port spätnej slučky môže byť tunelom na vzdialený server, takže sa počíta ako jeden. Tunel na jednom z vlastných portov vášho počítača nemožno oddeliť: zatvorte ho pred spustením týchto príkazov.

Ak zmeníte `PORT` po uložení kontextu, kontext `default` zachová starý port a počíta sa tiež ako vzdialený server. Uložte kontext s novým portom a prepnite sa naň:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Pripojenie Antigravity pri vzdialenej inštalácii

Antigravity používa súhlasnú obrazovku Google typu firstparty/nativeapp. Google
uvoľní autorizačný kód iba vtedy, keď je **presmerovanie na loopback**
(`http://127.0.0.1:<port>/callback`) **dostupné z prehliadača, v ktorom
schvaľujete prihlásenie**. Pri vzdialenej inštalácii na VPS sa tento loopback
nachádza na serveri, nie na vašom počítači, takže súhlasná obrazovka **zostane
navždy visieť a nikdy nevygeneruje kód** — bežná záložná možnosť „vložiť URL
spätného volania“ teda nemá čo vložiť. (Ide o obmedzenie na strane Googlu:
rovnaké zaseknutie nastane v každom proxy serveri, ktorý používa pribaleného
desktopového klienta Antigravity, nielen v OmniRoute.)

Ovládací panel to zistí skôr, než sa zaseknete: ak otvoríte **Providers → Antigravity →
Connect** z adresy, ktorá nie je localhost, všeobecné upozornenie „skopírujte URL
spätného volania“ sa nahradí dvoma riešeniami uvedenými nižšie, pričom v každom
už bude vyplnený váš hostiteľ a port. (Počíta sa aj adresa siete LAN —
`192.168.x.x` sa z pohľadu tohto spätného volania nepovažuje za localhost.)

Existujú dva podporované spôsoby pripojenia Antigravity k vzdialenému OmniRoute.

### Možnosť A — lokálny pomocník na prihlásenie (odporúčané)

Spustite OAuth na **vlastnom počítači**, kde je `127.0.0.1` dostupná. Pomocník
komunikuje priamo s Googlom, takže proces udelenia súhlasu sa dokončí tam, kde
ho verzia v ovládacom paneli dokončiť nemôže.

**Ak ste už pripojení** (`omniroute connect <host>`), nemusíte nič kopírovať —
pomocník doručí poverenie do danej inštalácie za vás:

```bash
# Na vašom LOKÁLNOM počítači (vyžaduje Node.js + prehliadač):
omniroute connect 192.168.0.15        # raz — vytvorí kontextový token s rozsahom správcu
npx omniroute login antigravity
#   ↳ otvorí súhlasnú obrazovku Googlu, zachytí spätné volanie na lokálnom loopback porte,
#     vykoná jeho výmenu a odošle poverenie metódou POST do aktívneho kontextu:
#
#   Antigravity pripojené na http://192.168.0.15:20128 (pripojenie abc123).
#   Netreba nič vkladať — tento terminál môžete zavrieť.
```

Odoslanie prebehne automaticky vždy, keď aktívny kontext smeruje na iný počítač.
Vynútiť ho alebo mu zabrániť môžete pomocou `--push` / `--no-push`, prípadne
zacieliť na konkrétny kontext pomocou `--context <name>`.

**Ak sa váš počítač nemôže pripojiť k VPS** (brána firewall, žiadny SSH prístup,
izolovaný počítač), pomocník bude naďalej fungovať — _potrebuje_ iba Google.
Použite `--no-push` alebo jednoducho nechajte odoslanie zlyhať: namiesto zahodenia
už dokončenej autorizácie následne vypíše blob.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Potom vo **vzdialenom** ovládacom paneli prejdite na **Providers → Antigravity →
Connect** a vložte blob `omniroute-cred-v1.…` do poľa v časti **Step 2** (prijíma
URL spätného volania aj blob s poverením). OmniRoute ho dekóduje, spustí
registráciu Cloud Code na strane servera a pripojenie natrvalo uloží.

> Blob obsahuje obnovovací token — zaobchádzajte s ním ako s heslom. Pri automatickom
> odoslaní sa odošle raz cez autentifikované pripojenie vášho kontextu; pri ručnom
> vložení cez pripojenie k ovládaciemu panelu. V oboch prípadoch sa v úložisku
> uchováva zašifrovaný a po úspešnom odoslaní sa nikdy nevypíše do terminálu.

Prepínače: `--no-browser` (vypíše URL namiesto jej automatického otvorenia),
`--port <n>` (nastaví loopback port), `--timeout <ms>`, `--push` / `--no-push`
(prepíše automatické doručenie), `--context <name>` (zacieli na konkrétny kontext).

### Možnosť B — lokálny presmerovací tunel SSH

Ak máte prístup k VPS cez SSH, presmerujte port ovládacieho panela tak, aby sa
spätné volanie na loopback cez tunel dostalo späť na server:

```bash
# Na vašom LOKÁLNOM počítači:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# potom v LOKÁLNOM prehliadači otvorte http://localhost:20128 a pripojte Antigravity
# bežným spôsobom — presmerovanie na 127.0.0.1:20128/callback sa teraz cez SSH dostane na VPS.
```

Keďže k ovládaciemu panelu pristupujete cez `localhost:20128`, proces udelenia
súhlasu Googlu sa dokončí a spätné volanie sa doručí na server cez rovnaký tunel —
nie je potrebný žiadny blob. Tunel nechajte otvorený, kým sa pripojenie nezobrazí
ako aktívne.

Na rozdiel od poskytovateľov s pevným loopbackom uvedených nižšie tu **stačí jedno
presmerovanie**: spätné volanie Antigravity používa samotný port ovládacieho
panela, takže nie je potrebné tunelovať druhý port špecifický pre poskytovateľa.

> Úplne bezobslužnou alternatívou (bez pomocníka a bez tunela) je nakonfigurovať
> **vlastné** webové poverenia Google OAuth + verejnú základnú URL; pozrite si
> premenné prostredia OAuth daného poskytovateľa. Dve vyššie uvedené možnosti
> nevyžadujú žiadne ďalšie nastavenie Googlu.

---

## Pripojenie Codex / Grok na vzdialenú inštaláciu (poskytovatelia s pevnou slučkou)

Codex, xAI (`xai-oauth`) a Grok CLI (`grok-cli`) registrujú a** pevné** loopback `redirect_uri` s ich upstream aplikáciou OAuth. OmniRoute to nemôže zmeniť — poskytovateľ vždy pošle prehliadač späť na rovnakú pevne zakódovanú adresu:

| Poskytovateľ | Opravené spätné volanie, na ktoré sa poskytovateľ presmeruje |
| ------------ | ------------------------------------------------------------ |
| `codex`      | `http://localhost:1455/auth/callback`                        |
| `xai-oauth`  | `http://127.0.0.1:56121/callback`                            |
| `grok-cli`   | `http://127.0.0.1:56122/callback`                            |

`localhost` tam znamená** stroj, na ktorom je spustený prehliadač** , zatiaľ čo server spätného volania OmniRoute PKCE počúva na** serverov** spätná slučka. Otvorte palubnú dosku na adrese LAN ako je `http://192.168.0.15:20128`, a nikdy sa nestretnú: autorizačný kód sa doručí do `localhost:1455` vášho vlastného notebooku, kde nič nepočúva a poskytovateľ zlyhá pri prihlásení bez toho, aby sa objavila chyba.

Prístrojová doska to zistí pred otvorením kontextového okna a zobrazí príkaz tunela namiesto tichého zlyhania prihlásenia (#8046).

### Opravte — dopredu** oboje** prístavov

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Vyžadujú sa dva preposielania a preposielanie len jedného stále zlyháva:

- **`20128`** (port dashboardu) robí pôvod true-localhost, čo spôsobuje, že OmniRoute vôbec spúšťa server spätného volania PKCE — pôvod LAN nikdy nedosiahne túto vetvu.
- **`1455`** (pevný port spätného volania poskytovateľa) je miesto, kam je prehliadač odoslaný späť; musí tunelovať cez slučku servera.

Vymeňte `1455` za `56121`/`56122` pri pripájaní xAI alebo Grok CLI a `20128` za skutočný port palubnej dosky. Ponechajte tunel otvorený, kým sa pripojenie nezobrazí ako aktívne.

> **Nemáte SSH prístup?** Codex a Grok CLI tiež akceptujú prilepený token — the** Prilepte kľúč API** /** Importovať auth.json** v dialógovom okne pripojenia. Táto cesta nemá žiadne spätné volanie, takže funguje z akéhokoľvek pôvodu. Codex navyše akceptuje holý prístupový token alebo blob relácie `~/.codex/auth.json`. Nepriehľadný osobný prístupový token Codex (`at-...`) sa dostane do** Prístupový token** tab. Účet je skontrolovaný pred uložením tokenu. Token má obmedzenú životnosť a mal by sa otáčať, aj keď vydavateľ neponúka žiadne uplynutie platnosti. Odstránením lokálneho pripojenia sa neodvolá token upstream. Odvolať ho na <https://chatgpt.com/admin/access-tokens>. Ide o kompatibilitu s oficiálnym poverením pre dôveryhodné súkromné nasadenie, nie o potvrdenie. Vyhradená stránka prístupového tokenu v súčasnosti popisuje obchodné a podnikové pracovné priestory; všeobecné overovacie dokumenty Codex stále popisujú Enterprise.

---

## Správa tokenov

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ vypíše tajomstvo LEN RAZ — hneď si ho skopírujte
omniroute tokens list                 # maskované: id, názov, rozsah, prefix, stav, expirácia
omniroute tokens revoke <id|prefix>   # okamžité zneplatnenie
omniroute tokens scopes               # vysvetlí tri rozsahy
```

Príkazy `tokens` vyžadujú poverenie **admin**. Tokeny môžete spravovať aj v paneli pod **Settings → Access Tokens** (vytvorenie, zneplatnenie, kopírovanie jedným kliknutím). Token nikdy nemožno vytvoriť s väčším oprávnením, než má jeho tvorca. Token `admin` môže vytvoriť iba operátor — relácia panela, lokálne CLI priamo na serveri alebo `omniroute connect` s heslom. Strojové poverenia (prístupový token `admin` alebo kľúč API s rozsahom `manage`/`admin`) môžu vytvárať iba tokeny `write` a `read`; žiadosť o `--scope admin` od nich vráti `403`. Vypnutie prihlásenia neotvára vytváranie: prístupový token ľubovoľného rozsahu je poverenie, ktoré akceptujú trasy vyžadujúce vždy autentifikáciu, takže anonymné volanie dostane `401` pri ľubovoľnom rozsahu.

---

## Konfigurácia kódovania CLI zo vzdialeného katalógu

`omniroute configure` číta** aktívnych serverov** živý katalóg modelov a napíše konfiguráciu** tvoj** stroj.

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

Nástroj na výber uchováva iba model IDs (nikdy URLs alebo poverenia) v lokálnom súbore `model-preferences.json` v rozsahu podľa kontextu a cieľa CLI. Obľúbené položky sa zobrazujú pred poslednými výbermi; použite `--unfavorite` na odstránenie vybraného modelu z tohto zoznamu context/target.

Zapísaný profil odkazuje na inferenčný kľúč pomocou env var (`OMNIROUTE_API_KEY`) — tajný kľúč sa nikdy nezapíše na disk. Pre jednorazové základné nastavenie Codex (blok `[model_providers.omniroute]` ) pozri [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Spustenie CLI na diaľkovom ovládači (nie je napísaná žiadna konfigurácia)

`omniroute run <target>` tiež rešpektuje aktívny kontext: vzdialená základňa URL a kontextové poverenie sa vložia iba do vytvoreného procesu.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Ciele: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (jediný zdroj: `bin/cli/cli-manifest.mjs`). Qwen a Gemini bežia s dočasným izolovaným domovom, ktorý sa pri výstupe odstráni, takže spustenie sa nikdy nedotkne — ani neprenikne do — vašej osobnej konfigurácie nástroja.

### Príkazy nastavenia podľa CLI

Každý podporovaný CLI má vzdialený príkaz nastavenia (všetky rešpektujú aktívny kontext alebo `--remote <url> --api-key <key>`). Nástroj potrebuje kľúč API, pretože prístupový token nie je pre modely. Príkazy, ktoré ukladajú kľúč v nastaveniach nástroja, preberajú prvý z týchto existujúcich príkazov: `--api-key`, kľúč API uložený v kontexte, `OMNIROUTE_API_KEY`.

| CLI         | Príkaz                     | Čo píše                                                                                                                                                                 |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profily `~/.codex/<name>.config.toml` (na model)                                                                                                                        |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (na model)                                                                                                                    |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — poskytovateľ `omniroute` openai kompatibilný s každým katalógovým modelom (spustite `opencode -m omniroute/<model>`)               |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (režim CLI ) + vytlačí nastavenia rozšírenia kódu VS na prilepenie (kompatibilné s OpenAI, Base URL** bez** `/v1`)           |
| Kilový kód  | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Nastavenia kódu `kilocode.*` — kompatibilné s OpenAI, Base URL** s** `/v1`                                                   |
| Pokračovať  | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** s** `/v1`, kľúč cez `${{ secrets.OMNIROUTE_API_KEY }}`                       |
| Cursor      | `omniroute setup-cursor`   | vytlačí kroky v aplikácii (Nastavenia → Modely → Prepísať OpenAI Base URL** s** `/v1` + kľúč + model). Cursor config je nepriehľadný iba panel chatu SQLite —           |
| Roo Code    | `omniroute setup-roo`      | zapíše Roo import JSON (`~/.omniroute/roo-settings.json`) + nastaví `roo-cline.autoImportSettingsPath` + vytlačí kroky UI (kompatibilné s OpenAI, Base URL** s** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — poskytovateľ `openai-compat`, `base_url`** s** `/v1`, kľúč cez `$OMNIROUTE_API_KEY`                                                      |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** s** `/v1`, kľúč načítaný Zed z `$OMNIROUTE_API_KEY` (nikdy nezapísaný)       |
| hus         | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** bez** `/v1` + `GOOSE_MODEL`) + env recept                                                      |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** bez** `/v1` + `model: openai/<id>`) + env recept (`aider --message --yes`)                                                     |
| Qwen kód    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` vstup + `OMNIROUTE_API_KEY` v `~/.qwen/.env`                                                                         |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode ma aj bohatsie** plugin** integrácia: `omniroute setup opencode` (teraz so vzdialeným prístupom cez `--remote`) nainštaluje `@omniroute/opencode-plugin`. `setup-opencode` je ľahká alternatíva kompatibilná s openai. Na kľúč API sa odkazuje cez `{env:OMNIROUTE_API_KEY}` — ktorý sa nikdy nezapisuje na disk.
>
> Na OpenCode v2 použite namiesto toho `@omniroute/opencode-plugin-v2` : rovnaký katalóg, iná zmluva o zavádzaní. Keď je integrácia pripojená, číta kľúč z vlastného úložiska poverení OpenCode, takže vzdialená brána nepotrebuje žiadny kľúč v `opencode.json`.

---

## Správa kontextov (prepínanie medzi servermi)

A** kontext** je uložený server (baseUrl + poverenie + rozsah). `omniroute connect` ho vytvorí a aktivuje ho; od tej chvíle sa naň príkazy zameriavajú. Spravujte a prepínajte medzi nimi pomocou `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Prepnite servery** Príkazy — sledujú aktívny kontext, s výnimkou [tých, ktoré zostávajú na vašom počítači](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Vyberte server jedného príkazu** bez prepínania. `--context` pomenúva uložený server, `--base-url` preberá akúkoľvek adresu a `--api-key` je kľúč na odoslanie. Pracujú pred a po príkaze:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Poradie je: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, aktívny kontext. Príkazy `launch`, `launch-codex`, `fcc-claude` a `setup-*` nečítajú `OMNIROUTE_BASE_URL`. V príkaze, ktorý má tiež `--port`, `--base-url` a `--context` nad ním vyhrávajú.
- Poverenie kontextu ide iba na server daného kontextu.
- Prázdna hodnota a kontext, ktorý sa neuloží, sú chyby a neodošle sa žiadna požiadavka.
- Príkaz, ktorý odošle zmenu na iný server alebo vás požiada o potvrdenie, najprv vytlačí adresu na stderr: `Server: https://staging.example.com:20128`. `--quiet` to skrýva.
- Niekoľko príkazov používa jeden z týchto názvov na niečo iné. Po `nodes add` je `--base-url` adresa uzla; po `cost` zobrazí `--api-key` iba kľúč s týmto názvom alebo id. Pred príkazom si obaja ešte vyberú server a kľúč.

**Pridajte kontext manuálne** (namiesto `connect`), skontrolujte alebo premenujte:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Odstráňte kontext** — vyzve na potvrdenie; prejdite `--yes`, aby ste ho preskočili (vyžaduje sa pre skripty / neinteraktívne shelly, ktoré inak bezpečne odmietnu):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) nemožno odstrániť. Odstránenie aktívneho kontextu sa vráti späť na `default`. Tip: odstránením kontextu sa zruší iba** miestne** uložené poverenia — odvolajú token na serveri pomocou `omniroute tokens revoke <id>`, aby sa skutočne zrušil prístup.

**Export / import** kontextoch (napr. ich presúvať medzi strojmi). Exporty predvolene vynechávajú poverenia vrátane poverení uložených záložným súborom. Použite `--include-secrets` explicitne, keď je potrebná prenosná záloha s poverením:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` pred exportom rieši odkazy na kľúčenky a zlyhá, ak sa nedajú prečítať žiadne odkazované poverenia. `--no-secrets` má vždy prednosť. Exportné súbory sa zapisujú atomicky v režime `0600`. S explicitným vývozom s tajomstvom zaobchádzajte ako s tajným materiálom. Na bezhlavých systémoch bez použiteľnej kľúčenky OS sa CLI vráti späť na `config.json` s režimom `0600` a vytlačí jednorazové varovanie; predvolený export zostane v tomto režime zredukovaný.

---

## Rýchla komplexná kontrola

Postup od začiatku do konca, ktorý možno skopírovať a vložiť na overenie vzdialenej konfigurácie — pripojenie, vytvorenie
tokenu s obmedzeným rozsahom, smerovanie príkazu, prepnutie späť a odstránenie konfigurácie. Nahraďte
`192.168.0.15` názvom hostiteľa/IP adresou svojho servera (Tailscale, LAN alebo verejnou
adresou URL `https://…`).

```bash
# 1. Pripojenie (heslo → token správcu, uložený ako kontext, ktorý sa stane aktívnym)
omniroute connect 192.168.0.15                 # alebo: --key oma_live_xxxx  (bez hesla)
omniroute contexts current                     # zobrazí vzdialený server + rozsah

# 2. Použitie — príkazy na správu sa teraz spúšťajú voči vzdialenému serveru
omniroute tokens create --name laptop --scope read   # vytvorí token s užším rozsahom
omniroute tokens list                                 # maskovaný zoznam zo vzdialeného servera

# 3. Prepínanie tam a späť
omniroute contexts use default                 # → lokálne
omniroute contexts use 192-168-0-15            # → znova vzdialene (názov z `contexts list`)

# 4. Odstránenie konfigurácie. POZNÁMKA: `contexts remove` odstráni iba LOKÁLNY prihlasovací údaj —
#    token na serveri NEODVOLÁ. Ak chcete prístup skutočne zrušiť,
#    najskôr odvolajte token na strane servera.
omniroute tokens revoke <id|prefix>            # zruší prístup na serveri
omniroute contexts remove 192-168-0-15 --yes   # odstráni lokálny kontext (aj keď je aktívny → návrat ku kontextu default), bez výzvy
```

> Prepínač `--yes` spôsobí, že `contexts remove` bude neinteraktívny (vyžaduje sa v skriptoch/CI; bez
> neho neinteraktívny shell operáciu bezpečne odmietne namiesto toho, aby zostal čakať). Po odstránení
> **aktívneho** kontextu sa systém automaticky vráti ku kontextu `default`.

---

## Bezpečnostné poznámky

- Token vo forme obyčajného textu sa zobrazí iba raz; trvalo sa uloží len hash SHA-256 (rovnako ako pri kľúčoch API).
- `omniroute connect` opätovne využíva uzamknutie pri útoku hrubou silou na prihlasovanie a zaznamenávanie auditu.
- Pre prenos uprednostnite HTTPS alebo Tailnet; pri zadaní iba hostiteľa sa predvolene použije `http://`
  pre pohodlné použitie v sieti LAN/Tailscale — ak chcete použiť TLS, zadajte úplnú URL adresu `https://…`.
- Preferovaným lokálnym súborom kontextu je `~/.omniroute/config.json` (`chmod 600`),
  ktorý obsahuje iba `credentialRef`; samotný token je uložený v systémovej
  kľúčenke (`keytar`) a nikdy sa nevypisuje do protokolov. Bezobslužné inštalácie bez
  funkčnej natívnej kľúčenky používajú rovnaký súbor s oprávneniami `0600` ako explicitnú záložnú možnosť
  a jednorazovo zobrazia upozornenie. Po nainštalovaní backendu
  kľúčenky použite `omniroute contexts migrate --yes`.

---

## Koncové body API (referencia)

| Metóda | Trasa                 | Autentifikácia            | Rozsah                       |
| ------ | --------------------- | ------------------------- | ---------------------------- |
| POST   | `/api/cli/connect`    | heslo; 2FA, ak je zapnuté | — (verejné, chránené heslom) |
| GET    | `/api/cli/whoami`     | prístupový token          | read                         |
| GET    | `/api/cli/tokens`     | prístupový token          | admin                        |
| POST   | `/api/cli/tokens`     | prístupový token          | admin                        |
| DELETE | `/api/cli/tokens/:id` | prístupový token          | admin                        |

Úplné schémy nájdete v súbore [openapi.yaml](../openapi.yaml).
