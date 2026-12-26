# Remote Mode (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Spusťte `omniroute` CLI na svém notebooku, zatímco samotné OmniRoute běží někde jinde ( VPS, domácí server, jiný počítač na vašem Tailnetu). Jednou se přihlásíte pomocí `omniroute connect` a od té doby se příkazy CLI zaměřují na vzdálený server — stejné příkazy, stejný výstup, právě provedené na vzdáleném serveru. Někteří mohou jednat pouze na počítači, na kterém běží: viz [Příkazy, které zůstávají na vašem počítači](#commands-that-stay-on-your-machine).

Neexistuje žádný druhý nástroj k instalaci: vzdálený režim je běžný režim `omniroute` CLI plus** přístupové tokeny** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Jak to funguje

```
váš notebook                             vzdálený OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (heslo → token)           │
│  kontext: vps      │ ───────────────►  │ vydá přístupový token         │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ každá trasa pro správu, rozsah │
│ zapisuje konfigurace│ ◄───────────────  │ ověřený podle rozsahu tokenu  │
│ MÍSTNĚ             │                   └───────────────────────────────┘
└────────────────────┘
```

- **Kontexty** uchovávají každý jeden server (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` přepne aktivní server; `default` je místní.
- **Přístupové tokeny** (`oma_live_…`) autorizují příkazy pro správu. Liší se
  od klíčů API pro inferenci (`sk-…`, používaných pro `/v1/chat/completions`).
- Na straně serveru se ukládá pouze hash tokenu SHA-256. Token v otevřeném tvaru se zobrazí
  **pouze jednou**, při vytvoření.

---

## Spojovací

### S heslem pro správu (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Heslo flow razítka an** admin** token ve výchozím nastavení (držíte heslo, takže již máte plnou kontrolu). Downscope s `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Možnosti: `--port <p>` (pokud hostitel žádný nemá), `--name <ctx>` (kontextový název), `--scope read|write|admin`. Úplné URL se ctí tak, jak je: `omniroute connect https://omni.example.com`.

Když má server povolenou dvoufaktorovou autentizaci řídicího panelu (Nastavení → Security), je odmítnuto pouze heslo: CLI pak požádá o kód z aplikace pro ověřování (nebo kód pro obnovení). Pro neinteraktivní použití to předejte dopředu se `--totp <code>`.

Tok hesel se řídí zásadami přihlašování na řídicím panelu. Když je OIDC jedinou přihlašovací cestou nebo je zapnuté přihlášení pouze pomocí hesla, `omniroute connect` je odmítnuto s `403` stejně jako přihlášení heslem řídicího panelu; v režimu pouze s přístupovým klíčem stále funguje ze samotného hostitele. Místo toho použijte předem vygenerovaný token (další část).

### S předem vygenerovaným tokenem

Vygenerujte token s rozsahem na řídicím panelu (nebo pomocí `omniroute tokens create`) a vložte jej — bez nutnosti hesla:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI jej ověří prostřednictvím `GET /api/cli/whoami` a uloží jej jako aktivní kontext.

---

## Rozsahy

Tři úrovně, hierarchické (`admin ⊃ write ⊃ read`):

| Rozsah  | Může to udělat                                                                       |
| ------- | ------------------------------------------------------------------------------------ |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`            |
| `write` | číst**+** configure/apply — `setup-codex`, `config set`, komba                       |
| `admin` | napsat**+** spravovat — `tokens` CRUD, přidávat poskytovatele, služby, zásady, oauth |

Server odvozuje rozsah, který každá cesta vyžaduje, z metody HTTP (`GET` → čtení, mutace → zápis) plus seznam povolených administrátorů pro citlivé povrchy (`/api/cli/tokens`, `/api/providers` mutace, `/api/oauth`, `/api/services`, …). Token s nedostatečným rozsahem dostane `403` s jasnou zprávou.

> Cesty, které vytvářejí procesy (`/api/services/*`, `/api/mcp/*`, …), zůstávají** pouze zpětná smyčka** — vzdálený token k nim nikdy nemůže dosáhnout, bez ohledu na rozsah.

---

## Příkazy, které zůstanou na vašem počítači

Tyto příkazy pracují s databází, soubory nebo procesy stroje, na kterém běží:

| Příkaz                                                                                                                                                   | Pro vzdálený server použijte                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` jej dosáhne pro kompatibilní uzel) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                        |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                           |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                          |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                               |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | stejný příkaz na tom stroji                                               |

Když vzdálený server pojmenujete pomocí `--context` nebo `--base-url`, zastaví se, nic nezmění a vypíše příkaz, který se má místo toho použít. Když přichází pouze z aktivního kontextu nebo z prostředí, `keys add`, `keys list`, `keys remove` a `providers rotate` se také zastaví; ostatní působí na váš stroj a říkají to.

Příkazy `keys add`, `keys list`, `keys remove`, `providers rotate` a `combo` se obrátí na databázi vašeho počítače pouze v případě, že cílem je vlastní server vašeho počítače a tento server je vypnutý. Tři příkazy `keys` to také dělají, když server nemá požadovanou trasu. Vlastní server vašeho počítače znamená adresu zpětné smyčky na `PORT` (výchozí `20128`), `DASHBOARD_PORT` nebo `API_PORT`. Jakýkoli jiný port zpětné smyčky může být tunelem ke vzdálenému serveru, takže se počítá jako jeden. Tunel na jednom z vlastních portů vašeho počítače nelze oddělit: před spuštěním těchto příkazů jej zavřete.

Pokud po uložení kontextu změníte `PORT`, kontext `default` zachová starý port a bude se také počítat jako vzdálený server. Uložte kontext s novým portem a přepněte na něj:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Připojení Antigravity ke vzdálené instalaci

Antigravity používá souhlasnou obrazovku Google firstparty/nativeapp. Google vydá
autorizační kód pouze tehdy, když je **zpětné přesměrování na loopback**
(`http://127.0.0.1:<port>/callback`) **dostupné z prohlížeče, který
schvaluje přihlášení**. U vzdálené instalace na VPS se tento loopback nachází na
serveru, nikoli na vašem počítači, takže souhlasná obrazovka **zůstane navždy viset
a nikdy nevydá kód** — běžný záložní postup „vložte URL zpětného volání“ tedy nemá
co vložit. (Jde o omezení na straně Googlu: ke stejnému zablokování dochází
v jakémkoli proxy serveru, který používá přibaleného desktopového klienta
Antigravity, nejen v OmniRoute.)

Řídicí panel tuto situaci rozpozná dříve, než se zablokujete: otevřete-li
**Poskytovatelé → Antigravity → Připojit** z jiné adresy než localhost, obecné
oznámení „zkopírujte URL zpětného volání“ se nahradí dvěma níže uvedenými řešeními,
v nichž už budou vyplněny váš hostitel a port. (Počítá se i adresa LAN —
`192.168.x.x` není z hlediska tohoto zpětného volání localhost.)

Existují dva podporované způsoby připojení Antigravity ke vzdálenému OmniRoute.

### Možnost A — místní pomocník pro přihlášení (doporučeno)

Spusťte OAuth na **svém vlastním počítači**, kde je `127.0.0.1` dostupná. Pomocník
komunikuje přímo s Googlem, takže proces udělení souhlasu bude dokončen tam, kde
jej verze v řídicím panelu dokončit nemůže.

**Pokud jste již připojeni** (`omniroute connect <host>`), nemusíte nic kopírovat —
pomocník předá přihlašovací údaj dané instalaci za vás:

```bash
# Na vašem MÍSTNÍM počítači (vyžaduje Node.js + prohlížeč):
omniroute connect 192.168.0.15        # jednou — vytvoří kontextový token s oprávněními správce
npx omniroute login antigravity
#   ↳ otevře souhlasnou obrazovku Googlu, zachytí zpětné volání na místním loopback portu,
#     provede výměnu a odešle přihlašovací údaj metodou POST do aktivního kontextu:
#
#   Antigravity připojeno na http://192.168.0.15:20128 (připojení abc123).
#   Není třeba nic vkládat — tento terminál můžete zavřít.
```

Odeslání proběhne automaticky pokaždé, když aktivní kontext odkazuje na jiný
počítač. Vynutit jej můžete v obou směrech pomocí `--push` / `--no-push`, případně
můžete cílit na konkrétní kontext pomocí `--context <name>`.

**Pokud se váš počítač nemůže připojit k VPS** (firewall, bez SSH, izolované
pracoviště), pomocník přesto funguje — _potřebuje_ pouze Google. Použijte
`--no-push`, nebo jednoduše nechte odeslání selhat: namísto zahození již dokončené
autorizace se následně vypíše datový blok.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Poté ve **vzdáleném** řídicím panelu otevřete **Poskytovatelé → Antigravity →
Připojit** a vložte datový blok `omniroute-cred-v1.…` do pole v **Kroku 2**
(přijímá buď URL zpětného volání, nebo datový blok s přihlašovacími údaji).
OmniRoute jej dekóduje, na straně serveru spustí úvodní nastavení Cloud Code
a připojení trvale uloží.

> Datový blok obsahuje obnovovací token — zacházejte s ním jako s heslem. Při
> odeslání je jednorázově přenesen přes ověřené připojení vašeho kontextu; při
> ručním vložení přes připojení k řídicímu panelu. V obou případech je uložen
> zašifrovaně a při úspěšném odeslání se nikdy nevypíše do terminálu.

Přepínače: `--no-browser` (vypíše URL namísto automatického otevření),
`--port <n>` (pevně nastaví loopback port), `--timeout <ms>`, `--push` /
`--no-push` (přepíše automatický způsob doručení), `--context <name>` (zacílí na
konkrétní kontext).

### Možnost B — tunel s místním přesměrováním přes SSH

Pokud máte k VPS přístup přes SSH, přesměrujte port řídicího panelu tak, aby
loopback zpětné volání vedlo přes tunel zpět na server:

```bash
# Na vašem MÍSTNÍM počítači:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# poté v MÍSTNÍM prohlížeči otevřete http://localhost:20128 a připojte Antigravity
# běžným způsobem — přesměrování 127.0.0.1:20128/callback se nyní přes SSH dostane k VPS.
```

Protože k řídicímu panelu přistupujete jako k `localhost:20128`, proces udělení
souhlasu Googlu se dokončí a zpětné volání se doručí serveru přes stejný tunel —
žádný datový blok není potřeba. Nechte tunel otevřený, dokud se připojení
nezobrazí jako aktivní.

Na rozdíl od níže uvedených poskytovatelů s pevně daným loopbackem zde **stačí
jedno přesměrování**: zpětné volání Antigravity používá samotný port řídicího
panelu, takže není nutné tunelovat druhý port specifický pro poskytovatele.

> Plně bezobslužnou alternativou (bez pomocníka a bez tunelu) je nakonfigurovat
> **vlastní** webové přihlašovací údaje Google OAuth + veřejnou základní URL; viz
> proměnné prostředí OAuth daného poskytovatele. Dvě výše uvedené možnosti
> nevyžadují žádné další nastavení Googlu.

---

## Připojení Codex / Grok při vzdálené instalaci (poskytovatelé s pevnou smyčkou)

Codex, xAI (`xai-oauth`) a Grok CLI (`grok-cli`) registrují a** opraveno** loopback `redirect_uri` s jejich upstream OAuth aplikací. OmniRoute to nemůže změnit — poskytovatel vždy pošle prohlížeč zpět na stejnou pevně zakódovanou adresu:

| Poskytovatel | Opraveno zpětné volání, na které je poskytovatel přesměrován |
| ------------ | ------------------------------------------------------------ |
| `codex`      | `http://localhost:1455/auth/callback`                        |
| `xai-oauth`  | `http://127.0.0.1:56121/callback`                            |
| `grok-cli`   | `http://127.0.0.1:56122/callback`                            |

`localhost` tam znamená** stroj, na kterém běží prohlížeč** , zatímco server zpětného volání OmniRoutePKCE naslouchá na** serverů** zpětná smyčka. Otevřete řídicí panel na adrese LAN jako je `http://192.168.0.15:20128`, a oba se nikdy nepotkají: autorizační kód je doručen do `localhost:1455` vašeho vlastního notebooku, kde nic neposlouchá a poskytovatel selže při přihlášení, aniž by se objevila chyba.

Řídicí panel to zjistí před otevřením vyskakovacího okna a zobrazí příkaz tunelu, místo aby nechal přihlášení selhat v tichosti (#8046).

### Opravte — vpřed** obě** porty

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Jsou vyžadována dvě přesměrování a přesměrování pouze jednoho se stále nezdaří:

- **`20128`** (port dashboardu) dělá původ true-localhost, což je to, co OmniRoute způsobuje spuštění serveru PKCE volání — a původ LAN nikdy nedosáhne této větve.
- **`1455`** (pevný port zpětného volání poskytovatele) je místo, kam je prohlížeč odeslán zpět; musí tunelovat do smyčky serveru.

Vyměňte `1455` za `56121`/`56122` při připojování xAI nebo Grok CLI a `20128` za skutečný port palubní desky. Nechte tunel otevřený, dokud se připojení nezobrazí jako aktivní.

> **Nemáte SSH přístup?** Codex a Grok CLI také přijímají vložený token — the** Vložte klíč API** /** Importovat auth.json** v dialogovém okně připojení. Tato cesta nemá zpětné volání zpětné smyčky, takže funguje z jakéhokoli původu. Codex navíc přijímá holý přístupový token nebo blob relace `~/.codex/auth.json`. Neprůhledný osobní přístupový token Codex (`at-...`) je vložen do** Přístupový token** tab. Účet je před uložením tokenu zkontrolován. Token má omezenou životnost a měl by se otáčet, i když vydavatel nenabízí žádné vypršení platnosti. Odstranění místního připojení neodvolá token pro upstream. Zrušte jej na https://chatgpt.com/admin/access-tokens. Toto je kompatibilita s oficiálním pověřením pro důvěryhodné soukromé nasazení, nikoli doporučení. Vyhrazená stránka přístupového tokenu aktuálně popisuje pracovní prostory Business a Enterprise; obecná autentizační dokumentace Codex stále popisuje Enterprise.

---

## Správa tokenů

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ vypíše tajný klíč POUZE JEDNOU — hned si ho zkopírujte
omniroute tokens list                 # maskované: id, název, rozsah, prefix, stav, expirace
omniroute tokens revoke <id|prefix>   # okamžité zneplatnění
omniroute tokens scopes               # vysvětlí tři rozsahy
```

Příkazy `tokens` vyžadují pověření **admin**. Tokeny můžete spravovat také v panelu pod **Settings → Access Tokens** (vytvoření, zneplatnění, kopírování jednou). Token nikdy nelze vytvořit s větším oprávněním, než má jeho tvůrce. Token `admin` může vytvořit pouze operátor — relace panelu, lokální CLI přímo na serveru nebo `omniroute connect` s heslem. Strojová pověření (přístupový token `admin` nebo klíč API s rozsahem `manage`/`admin`) mohou vytvářet pouze tokeny `write` a `read`; žádost o `--scope admin` od nich vrátí `403`. Vypnutí přihlášení nezpřístupňuje vytváření: přístupový token libovolného rozsahu je pověření, které přijímají trasy vyžadující vždy autentizaci, takže anonymní volání dostane `401` v libovolném rozsahu.

---

## Konfigurace CLI pro kódování podle vzdáleného katalogu

`omniroute configure` načítá živý katalog modelů **aktivního serveru** a zapisuje konfiguraci na **váš** počítač.

```bash
omniroute configure codex
#   Poskytovatelé: glm, kmc, ollamacloud, opencode-go, …
#   Poskytovatel: glm
#   ID modelu: glm/glm-5.2
#   ✔ Zapsáno ~/.codex/glm52.config.toml
#   Použití:  codex --profile glm52

# neinteraktivně
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# nechte často používaný model nahoře v interaktivním výběru
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Výběr ukládá do lokálního souboru `model-preferences.json` pouze ID modelů (nikdy URL ani pověření), v rámci kontextu a cíle CLI. Oblíbené se zobrazují před nedávnými výběry; pomocí `--unfavorite` odeberete vybraný model ze seznamu daného kontextu/cíle.

Zapsaný profil odkazuje na klíč pro inferenci přes proměnnou prostředí (`OMNIROUTE_API_KEY`) — tajný klíč se na disk nikdy nezapisuje. Jednorázové základní nastavení Codexu (blok `[model_providers.omniroute]`) najdete v [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Spuštění CLI proti vzdálenému serveru (bez zápisu konfigurace)

`omniroute run <target>` také respektuje aktivní kontext: vzdálená základní URL a pověření kontextu se vloží pouze do spuštěného procesu.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → vzdáleně
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Náhled přesně toho, co se spustí (pouze NÁZVY env proměnných, nikdy hodnoty):
omniroute run codex --dry-run --json
```

Cíle: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (jediný zdroj: `bin/cli/cli-manifest.mjs`). Qwen a Gemini běží v dočasném izolovaném domovském adresáři, který se po ukončení odstraní, takže spuštění se nikdy nedotkne vaší osobní konfigurace nástroje ani do ní neprosákne.

### Příkazy pro nastavení jednotlivých CLI

Každé podporované CLI má příkaz pro nastavení s ohledem na vzdálený server (všechny respektují aktivní kontext nebo `--remote <url> --api-key <key>`):

| CLI         | Příkaz                     | Co zapisuje                                                                                                                                                                   |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profily `~/.codex/<name>.config.toml` (pro každý model)                                                                                                                       |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (pro každý model)                                                                                                                   |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — poskytovatel `omniroute` kompatibilní s openai se všemi modely z katalogu (spusťte `opencode -m omniroute/<model>`)                      |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (režim CLI) + vypíše nastavení rozšíření VS Code k vložení (kompatibilní s OpenAI, Base URL **bez** `/v1`)                         |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + nastavení VS Code `kilocode.*` — kompatibilní s OpenAI, Base URL **s** `/v1`                                                          |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI `cn`) — `provider: openai`, `apiBase` **s** `/v1`, klíč přes `${{ secrets.OMNIROUTE_API_KEY }}`                            |
| Cursor      | `omniroute setup-cursor`   | vypíše kroky v aplikaci (Settings → Models → Override OpenAI Base URL **s** `/v1` + klíč + model). Konfigurace Cursoru je neprůhledná SQLite — pouze panel chatu              |
| Roo Code    | `omniroute setup-roo`      | zapíše importní JSON pro Roo (`~/.omniroute/roo-settings.json`), nastaví `roo-cline.autoImportSettingsPath` a vypíše kroky v UI (kompatibilní s OpenAI, Base URL **s** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — poskytovatel `openai-compat`, `base_url` **s** `/v1`, klíč přes `$OMNIROUTE_API_KEY`                                                           |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **s** `/v1`, klíč si Zed načte z `$OMNIROUTE_API_KEY` (nikdy se nezapisuje)          |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **bez** `/v1` + `GOOSE_MODEL`) + env recept                                                            |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **bez** `/v1` + `model: openai/<id>`) + env recept (`aider --message --yes`)                                                           |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` položka V4 `modelProviders.openai` + `OMNIROUTE_API_KEY` v `~/.qwen/.env`                                                                             |

```bash
# OpenCode (poskytovatel kompatibilní s openai, všechny modely z katalogu, vzdálený VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # ponechat jen odpovídající modely
opencode -m omniroute/glm/glm-5.2 "..."          # nejprve exportujte OMNIROUTE_API_KEY
```

> OpenCode má také bohatší integraci ve formě **pluginu**: `omniroute setup opencode` (již respektuje vzdálený server přes `--remote`) nainstaluje `@omniroute/opencode-plugin`.
> `setup-opencode` je lehká alternativa kompatibilní s openai. Klíč API se odkazuje přes `{env:OMNIROUTE_API_KEY}` — nikdy se nezapisuje na disk.
>
> V OpenCode v2 použijte místo toho `@omniroute/opencode-plugin-v2`: stejný katalog, jiný kontrakt loaderu. Když je integrace připojená, čte klíč z vlastního úložiště pověření OpenCode, takže vzdálená brána nepotřebuje žádný klíč v `opencode.json`.

---

## Správa kontextů (přepínání mezi servery)

A** kontext** je uložený server (baseUrl + pověření + rozsah). `omniroute connect` jej vytvoří a aktivuje; od té doby se na něj příkazy zaměřují. Spravujte je a přepínejte mezi nimi pomocí `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Přepnout servery** Příkazy — následují aktivní kontext, kromě [těch, které zůstávají na vašem počítači](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Přidejte kontext ručně** (místo `connect`), zkontrolujte nebo přejmenujte:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Odstraňte kontext** — vyzve k potvrzení; předejte `--yes` pro přeskočení (vyžadováno pro skripty / neinteraktivní shelly, které jinak bezpečně odmítnou):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) nelze odstranit. Odstranění aktivního kontextu spadá zpět do `default`. Tip: Odstraněním kontextu se pouze zruší** místní** uložená pověření — odvolají token na serveru pomocí `omniroute tokens revoke <id>`, aby se skutečně ukončil přístup.

**Export / import** kontexty (např. pro jejich přesun mezi stroji). Exporty ve výchozím nastavení vynechávají přihlašovací údaje, včetně přihlašovacích údajů uložených záložním souborem. Použijte `--include-secrets` explicitně, když je potřeba přenosná záloha s pověřením:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` před exportem řeší odkazy na klíčenky a selže, pokud nelze přečíst jakékoli odkazované pověření. `--no-secrets` má vždy přednost. Exportní soubory se zapisují atomicky v režimu `0600`. Zacházejte s explicitním exportem s tajemstvím jako s tajným materiálem. Na bezhlavých systémech bez použitelné klíčenky OS se CLI vrátí zpět na `config.json` s režimem `0600` a vytiskne jednorázové varování; výchozí export zůstává v tomto režimu redigován.

---

## Rychlá kompletní kontrola

Životní cyklus ke zkopírování a vložení pro ověření vzdáleného nastavení od začátku — připojení, vytvoření
tokenu s omezeným rozsahem oprávnění, směrování příkazu, přepnutí zpět a odstranění nastavení. Nahraďte
`192.168.0.15` názvem hostitele/IP adresou svého serveru (Tailscale, LAN nebo veřejná
URL `https://…`).

```bash
# 1. Připojení (heslo → token správce, uložený jako kontext, který se stane aktivním)
omniroute connect 192.168.0.15                 # nebo: --key oma_live_xxxx  (bez hesla)
omniroute contexts current                     # zobrazí vzdálený server + rozsah oprávnění

# 2. Použití — příkazy pro správu se nyní spouštějí vůči vzdálenému serveru
omniroute tokens create --name laptop --scope read   # vytvoří token s užším rozsahem oprávnění
omniroute tokens list                                 # maskovaný seznam ze vzdáleného serveru

# 3. Přepínání tam a zpět
omniroute contexts use default                 # → místní
omniroute contexts use 192-168-0-15            # → znovu vzdálený (název z `contexts list`)

# 4. Odstranění nastavení. POZNÁMKA: `contexts remove` odstraní pouze MÍSTNÍ přihlašovací údaj —
#    token na serveru NEODVOLÁ. Pokud chcete přístup skutečně zrušit,
#    nejprve token odvolejte na serveru.
omniroute tokens revoke <id|prefix>            # zruší přístup na serveru
omniroute contexts remove 192-168-0-15 --yes   # odstraní místní kontext (i když je aktivní → vrátí se k default), bez výzvy
```

> Přepínač `--yes` zajistí, že `contexts remove` bude neinteraktivní (vyžadováno ve skriptech/CI; bez
> něj neinteraktivní shell operaci bezpečně odmítne namísto toho, aby se zasekl). Po odebrání
> **aktivního** kontextu se systém automaticky vrátí ke kontextu `default`.

---

## Bezpečnostní poznámky

- Token v otevřeném textu se zobrazí pouze jednou; trvale se ukládá pouze jeho hash SHA-256 (stejně jako u klíčů API).
- `omniroute connect` používá stejný mechanismus uzamčení při opakovaných neúspěšných pokusech o přihlášení a protokolování auditu.
- Pro přenos upřednostněte HTTPS nebo Tailnet; při zadání samotného hostitele se kvůli pohodlnému použití v síti LAN/Tailscale ve výchozím nastavení použije `http://` — pro TLS zadejte úplnou adresu URL `https://…`.
- Upřednostňovaným místním kontextovým souborem je `~/.omniroute/config.json` (`chmod 600`), který obsahuje pouze `credentialRef`; samotný token je uložen v systémové klíčence (`keytar`) a nikdy se nevypisuje do protokolů. Bezobslužné instalace bez funkční nativní klíčenky používají jako explicitní záložní řešení stejný soubor s oprávněními `0600` a jednou zobrazí varování. Po instalaci backendu klíčenky použijte `omniroute contexts migrate --yes`.

---

## Koncové body API (referenční)

| Metoda | Trasa                 | Ověření                      | Rozsah                       |
| ------ | --------------------- | ---------------------------- | ---------------------------- |
| POST   | `/api/cli/connect`    | heslo; 2FA, pokud je zapnuté | — (veřejný, chráněný heslem) |
| GET    | `/api/cli/whoami`     | přístupový token             | read                         |
| GET    | `/api/cli/tokens`     | přístupový token             | admin                        |
| POST   | `/api/cli/tokens`     | přístupový token             | admin                        |
| DELETE | `/api/cli/tokens/:id` | přístupový token             | admin                        |

Úplná schémata najdete v souboru [openapi.yaml](../openapi.yaml).
