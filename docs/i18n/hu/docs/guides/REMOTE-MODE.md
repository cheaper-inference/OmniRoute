# Remote Mode (Magyar)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Futtassa a `omniroute` CLI a laptopján, miközben maga OmniRoute valahol máshol fut ( VPS, otthoni szerver, egy másik gép a Tailnet-en). Egyszer jelentkezik be `omniroute connect`-vel, és onnantól kezdve CLI parancsok — távoli szervert célozzák meg, ugyanazok a parancsok, ugyanaz a kimenet, csak a távirányítón futnak le. Néhányan csak azon a gépen tudnak cselekedni, amelyen futnak: lásd: [A gépen maradó parancsok](#commands-that-stay-on-your-machine).

Nincs második telepíthető eszköz: a távoli mód a szokásos `omniroute` CLI plus hatókör** hozzáférési tokenek** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Működés

```
az Ön laptopja                           távoli OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (jelszó → token)           │
│  környezet: vps    │ ───────────────►  │ hatókörös hozzáférési tokent  │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ hoz létre; minden kezelési út- │
│ konfigurációkat ír │ ◄───────────────  │ vonalon ellenőrzi a hatókört  │
│ HELYBEN            │                   └───────────────────────────────┘
└────────────────────┘
```

- A **környezetek** szerverenként egy bejegyzést tárolnak (`~/.omniroute/config.json`, `chmod 600`).
  Az `omniroute contexts use <name>` váltja át az aktív szervert; a `default` helyi.
- A **hozzáférési tokenek** (`oma_live_…`) engedélyezik a kezelési parancsokat. Ezek
  eltérnek a következtetési API-kulcsoktól (`sk-…`, amelyeket a `/v1/chat/completions` használ).
- A szerveroldalon csak a token SHA-256-kivonata tárolódik. A nyílt szövegű érték
  **egyszer**, a létrehozáskor jelenik meg.

---

## Csatlakozás

### A felügyeleti jelszóval (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

A jelszófolyamat an** admin** alapértelmezésben a token (megtartod a jelszót, így már teljes irányításod van). Downscope a `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opciók: `--port <p>` (ha a gazdagépnek nincs), `--name <ctx>` (kontextusnév), `--scope read|write|admin`. A teljes URL úgy tekinti, ahogy van: `omniroute connect https://omni.example.com`.

Ha a kiszolgálón engedélyezve van az irányítópult kéttényezős hitelesítése (Settings → Security), a jelszó önmagában elutasításra kerül: a CLI ezután kéri a kódot a hitelesítő alkalmazástól (vagy egy helyreállítási kódot). Adja előre `--totp <code>` -vel a nem interaktív használatra.

A jelszófolyamat az irányítópult bejelentkezési szabályzatát követi. Ha OIDC az egyetlen bejelentkezési útvonal, vagy a csak jelszóval történő bejelentkezés be van kapcsolva, `omniroute connect` `403` -vel ugyanúgy elutasításra kerül, mint az irányítópult jelszavas bejelentkezéskor; csak jelszót használó módban továbbra is magától a gazdagéptől működik. Használjon helyette egy előre generált tokent (következő szakasz).

### Előre generált tokennel

Hozzon létre egy hatókörű tokent az irányítópulton (vagy `omniroute tokens create` segítségével), és illessze be — jelszó nélkül:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

A CLI `GET /api/cli/whoami` keresztül érvényesíti és elmenti aktív kontextusként.

---

## Hatókör

Három szint, hierarchikus (`admin ⊃ write ⊃ read`):

| Hatály  | Megteheti                                                                                     |
| ------- | --------------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                     |
| `write` | olvas**+** configure/apply — `setup-codex`, `config set`, kombók                              |
| `admin` | írj**+** — `tokens` CRUD kezelése, szolgáltatók, szolgáltatások, szabályzat, oauth hozzáadása |

The server infers the scope each route requires from the HTTP method (`GET`→read, mutations→write) plus an admin allowlist for sensitive surfaces (`/api/cli/tokens`, `/api/providers` mutations, `/api/oauth`, `/api/services`, …). A token with insufficient scope gets `403` with a clear message.

> A folyamatokat létrehozó útvonalak (`/api/services/*`, `/api/mcp/*`, …) megmaradnak** csak visszacsatolás** — egy távoli token soha nem érheti el őket, függetlenül a hatókörtől.

---

## A gépen maradó parancsok

Ezek a parancsok az adatbázison, a fájlokon vagy annak a gépnek a folyamatain működnek, amelyen futnak:

| Parancs                                                                                                                                                  | A távoli szerverhez használja a                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (a `keys add` eléri egy kompatibilis csomóponthoz) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                            |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                               |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                              |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                                   |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | ugyanaz a parancs, azon a gépen                                               |

Ha egy távoli kiszolgálót `--context` vagy `--base-url` névvel lát el, leáll, nem változtat semmit, és kinyomtatja a helyette használandó parancsot. Ha csak az aktív kontextusból vagy a környezetből jön, `keys add`, `keys list`, `keys remove` és `providers rotate` is leáll; a többiek a te gépedre hatnak és ezt mondják.

`keys add`, `keys list`, `keys remove`, `providers rotate` és a `combo` parancsok csak akkor fordulnak a géped adatbázisához, ha a cél a géped saját szervere, és a szerver ki van kapcsolva. A három `keys` parancs akkor is megteszi, ha a szerver nem rendelkezik a szükséges útvonallal. A géped saját szervere visszacsatolási címet jelent `PORT` (alapértelmezett `20128`), `DASHBOARD_PORT` vagy `API_PORT`. Bármely másik visszacsatolási port egy alagút lehet egy távoli kiszolgálóhoz, ezért annak számít. A géped egyik saját portján lévő alagút nem különíthető el egymástól: zárd be, mielőtt futtatnád ezeket a parancsokat.

Ha egy kontextus mentése után módosítja `PORT`, a `default` környezet megtartja a régi portot, és távoli kiszolgálónak is számít. Mentse el a környezetet az új porttal, és váltson rá:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Az Antigravity csatlakoztatása távoli telepítés esetén

Az Antigravity a Google firstparty/nativeapp hozzájárulási képernyőjét használja. A Google csak akkor adja ki az engedélyezési kódot, ha a **loopback átirányítás**
(`http://127.0.0.1:<port>/callback`) **elérhető abból a böngészőből, amelyben jóváhagyják a bejelentkezést**. Távoli VPS-telepítés esetén ez a loopback a kiszolgálón található, nem az Ön gépén, ezért a hozzájárulási képernyő **örökre függőben marad, és soha nem ad ki kódot** — így a szokásos „illessze be a visszahívási URL-t” tartalékmegoldásnál nincs mit beilleszteni. (Ez a Google oldalán fennálló korlátozás: ugyanez történik minden olyan proxyban, amely a mellékelt Antigravity asztali klienst használja, nem csak az OmniRoute-ban.)

Az irányítópult ezt még az elakadás előtt észleli: ha nem localhost-címről nyitja meg a **Providers → Antigravity →
Connect** lehetőséget, az általános „másolja ki a visszahívási URL-t” értesítés helyett az alábbi két megoldás jelenik meg, már kitöltve az Ön gépnevével és portjával.
(A LAN-cím is ide tartozik — ennél a visszahívásnál a `192.168.x.x` nem számít localhostnak.)

Az Antigravity két támogatott módon csatlakoztatható egy távoli OmniRoute-hoz.

### A lehetőség — helyi bejelentkezési segédprogram (ajánlott)

Futtassa az OAuth-folyamatot **a saját számítógépén**, ahol a `127.0.0.1` elérhető. A segédprogram közvetlenül kommunikál a Google-lel, így a hozzájárulási folyamat ott fejeződik be, ahol az irányítópult verziójával ez nem lehetséges.

**Ha már csatlakozott** (`omniroute connect <host>`), semmit sem kell másolnia — a segédprogram elküldi a hitelesítő adatot az adott telepítésnek:

```bash
# A HELYI gépén (Node.js és böngésző szükséges):
omniroute connect 192.168.0.15        # egyszer — rendszergazdai hatókörű környezeti tokent hoz létre
npx omniroute login antigravity
#   ↳ megnyitja a Google hozzájárulási képernyőjét, rögzíti a visszahívást egy helyi loopback porton,
#     végrehajtja a cserét, majd POST-kéréssel elküldi a hitelesítő adatot az aktív környezetnek:
#
#   Az Antigravity csatlakoztatva: http://192.168.0.15:20128 (kapcsolat: abc123).
#   Nincs mit beilleszteni — bezárhatja ezt a terminált.
```

A továbbítás automatikusan megtörténik, amikor az aktív környezet egy másik gépre mutat. Ezt a `--push` / `--no-push` kapcsolókkal kényszerítheti ki vagy tilthatja le, illetve a `--context <name>` használatával megadhat egy konkrét környezetet.

**Ha a gépe nem tudja elérni a VPS-t** (tűzfal miatt, SSH nélkül vagy hálózatról leválasztott munkaállomásról), a segédprogram akkor is működik — csak a Google elérésére van _szüksége_. Használja a `--no-push` kapcsolót, vagy egyszerűen hagyja sikertelenül végződni a továbbítást: ilyenkor a már elvégzett engedélyezés elvetése helyett kiírja a blobot.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Ezután a **távoli** irányítópulton nyissa meg a **Providers → Antigravity → Connect** lehetőséget, majd illessze be az `omniroute-cred-v1.…` blobot a **Step 2** mezőbe (a mező visszahívási URL-t és hitelesítőadat-blobot egyaránt elfogad). Az OmniRoute dekódolja, kiszolgálóoldalon lefuttatja a Cloud Code bevezetési folyamatát, majd tartósan menti a kapcsolatot.

> A blob frissítési tokent tartalmaz — kezelje úgy, mint egy jelszót. Továbbítás esetén egyszer küldi el a rendszer a környezet hitelesített kapcsolatán keresztül; beillesztés esetén pedig az irányítópult kapcsolatán keresztül. Mindkét esetben titkosítva tárolódik, és sikeres továbbításkor soha nem jelenik meg a terminálban.

Kapcsolók: `--no-browser` (az automatikus megnyitás helyett kiírja az URL-t), `--port <n>`
(rögzíti a loopback portot), `--timeout <ms>`, `--push` / `--no-push` (felülbírálja az automatikus kézbesítést), `--context <name>` (egy konkrét környezetet céloz meg).

### B lehetőség — helyi SSH-porttovábbítási alagút

Ha rendelkezik SSH-hozzáféréssel a VPS-hez, továbbítsa az irányítópult portját úgy, hogy a loopback visszahívás az alagúton keresztül visszajusson a kiszolgálóhoz:

```bash
# A HELYI gépén:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# ezután nyissa meg a http://localhost:20128 címet a HELYI böngészőjében, és csatlakoztassa az Antigravityt
# a szokásos módon — a 127.0.0.1:20128/callback átirányítás most már SSH-n keresztül eléri a VPS-t.
```

Mivel az irányítópultot a `localhost:20128` címen éri el, a Google hozzájárulási folyamata befejeződik, a visszahívás pedig ugyanazon az alagúton keresztül eljut a kiszolgálóhoz — nincs szükség blobra. Tartsa nyitva az alagutat, amíg a kapcsolat aktívként nem jelenik meg.

Az alábbi, rögzített loopbacket használó szolgáltatóktól eltérően itt **egyetlen porttovábbítás elegendő**: az Antigravity visszahívása magát az irányítópult portját használja, ezért nincs szükség egy második, szolgáltatóspecifikus port alagútba terelésére.

> Teljesen grafikus felület nélküli alternatívaként (segédprogram és alagút nélkül) beállíthatja a **saját**
> Google OAuth webes hitelesítő adatait és egy nyilvános alap-URL-t; lásd a szolgáltató OAuth-környezeti változóit. A fenti két lehetőséghez nincs szükség további Google-beállításra.

---

## Codex / Grok csatlakoztatása távoli telepítéssel (fix hurok szolgáltatók)

Codex, xAI (`xai-oauth`) és Grok CLI (`grok-cli`) regiszter a** rögzített** loopback `redirect_uri` az upstream OAuth alkalmazásukkal. OmniRoute nem tudja megváltoztatni — a szolgáltató mindig ugyanarra a kódolt címre küldi vissza a böngészőt:

| Szolgáltató | Javított visszahívás, amelyre a szolgáltató átirányít |
| ----------- | ----------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                 |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                     |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                     |

`localhost` ott azt jelenti** a böngészőt futtató gép** , míg OmniRoutePKCE visszahívási kiszolgálója a** szerveré** loopback. Nyissa meg az irányítópultot egy LAN -címen, mint `http://192.168.0.15:20128`, és a kettő soha nem találkozik: az engedélyezési kód a saját laptopja `localhost:1455` jére érkezik, ahol semmi sem figyel, és a szolgáltató meghiúsítja a bejelentkezést anélkül, hogy hibát észlelne.

A műszerfal ezt észleli a felugró ablak megnyitása előtt, és a bejelentkezés csendes meghiúsulása helyett az tunnel parancsot jeleníti meg (#8046).

### Javítsa ki — előre** mindkét** portok

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Két továbbítás szükséges, és csak az egyik továbbítása továbbra is sikertelen:

- **`20128`** (a műszerfal portja) az eredetet true-localhost-ra állítja, ami miatt OmniRoute egyáltalán elindítja a PKCE visszahívási kiszolgálót — a LAN origin soha nem éri el ezt az ágat.
- **`1455`** (a szolgáltató fix visszahívási portja) az a hely, ahová a böngésző visszaküldésre kerül; át kell jutnia a szerver visszahurkolásához.

Cserélje le `1455` `56121`/`56122` -re xAI vagy Grok CLI csatlakoztatásakor, `20128` pedig a tényleges műszerfali portra. Tartsa nyitva az alagutat, amíg a kapcsolat aktívként nem jelenik meg.

> **Nincs SSH hozzáférés?** Codex és Grok CLI is elfogad beillesztett tokent — the** Illessze be API kulcsot** /** auth.json importálása** fület a csatlakozási párbeszédpanelen. Ennek az elérési útnak nincs visszahívása, így bármilyen forrásból működik. Codex emellett elfogad egy csupasz hozzáférési jogkivonatot vagy egy `~/.codex/auth.json` munkamenet-blobot. Egy átlátszatlan Codex személyes hozzáférési jogkivonat (`at-...`) kerül be a** Hozzáférési token** lapon. A fiók ellenőrzése a token mentése előtt megtörténik. A token élettartama véges, és akkor is el kell forgatni, ha a kibocsátó nem kínál lejáratot. A helyi kapcsolat törlése nem vonja vissza az upstream tokent. Visszavonás https://chatgpt.com/admin/access-tokens. nél Ez a megbízható magántelepítés hivatalos hitelesítő adataival való kompatibilitás, nem pedig jóváhagyás. A dedikált hozzáférési token oldal jelenleg az üzleti és vállalati munkaterületeket írja le; az általános Codex hitelesítési dokumentumok továbbra is leírják az Enterprise-t.

---

## Tokenek kezelése

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ egyszer írja ki a titkot — másolja ki most
omniroute tokens list                 # maszkolva: azonosító, név, hatókör, előtag, állapot, lejárat
omniroute tokens revoke <id|prefix>   # azonnali visszavonás
omniroute tokens scopes               # a három hatókör magyarázata
```

A `tokens` parancsokhoz **admin** hitelesítő adat szükséges. A tokeneket az irányítópulton is kezelheti a **Beállítások → Hozzáférési tokenek** menüpontban (létrehozás, visszavonás, egyszeri másolás).

Egy token soha nem kaphat több jogosultságot, mint a létrehozója. `admin` tokent csak az operátor hozhat létre: az irányítópult-munkamenet, a szerveren futó helyi CLI, vagy az `omniroute connect` jelszóval. A gépi hitelesítő adatok (`admin` hozzáférési token, vagy `manage`/`admin` hatókörű API-kulcs) csak `write` és `read` tokeneket hozhatnak létre; ha `--scope admin` hatókört kérnek, `403`-at kapnak. A bejelentkezés kikapcsolása nem nyitja meg a létrehozást: bármilyen hatókörű hozzáférési token olyan hitelesítő adat, amelyet a mindig hitelesített útvonalak elfogadnak, így egy névtelen hívás bármilyen hatókörnél `401`-et kap.

---

## Kódoló CLI konfigurálása a távoli katalógusból

Az `omniroute configure` az **aktív szerver** élő modellkatalógusát olvassa, és konfigurációt ír a **saját** gépére.

```bash
omniroute configure codex
#   Szolgáltatók: glm, kmc, ollamacloud, opencode-go, …
#   Szolgáltató: glm
#   Modellazonosító: glm/glm-5.2
#   ✔ Megírva: ~/.codex/glm52.config.toml
#   Használat:  codex --profile glm52

# nem interaktív
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# gyakran használt modell tartása az interaktív választó tetején
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

A választó csak modellazonosítókat tart meg (soha URL-t vagy hitelesítő adatot) a helyi `model-preferences.json` fájlban, kontextus és CLI-cél szerint elkülönítve. A kedvencek a legutóbbi választások elé kerülnek. A `--unfavorite` kapcsolóval eltávolítható a kiválasztott modell az adott kontextus/cél listájáról.

A megírt profil a következtetési kulcsra környezeti változóval (`OMNIROUTE_API_KEY`) hivatkozik — a titkos kulcs soha nem kerül lemezre. Az egyszeri alapvető Codex-beállításhoz (a `[model_providers.omniroute]` blokk) lásd: [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI indítása a távoli szerveren (nem ír konfigurációt)

Az `omniroute run <target>` is tiszteletben tartja az aktív kontextust: a távoli alap-URL és a kontextus hitelesítő adata csak az elindított folyamatba kerül.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → távoli
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Pontos előnézet arról, mi indulna el (csak környezeti változó NEVEK, soha az értékek):
omniroute run codex --dry-run --json
```

Célok: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (egyetlen forrás: `bin/cli/cli-manifest.mjs`). A Qwen és a Gemini ideiglenes, elkülönített kezdőkönyvtárral fut, amely kilépéskor törlődik, így az indítás soha nem érinti — és nem szivárog bele — a személyes eszközkonfigurációba.

### CLI-nkénti beállítóparancsok

Minden támogatott CLI-hez van távoli szervert ismerő beállítóparancs (mindegyik tiszteletben tartja az aktív kontextust, vagy a `--remote <url> --api-key <key>` megadást):

| CLI         | Parancs                    | Mit ír                                                                                                                                                                                                   |
| ----------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` profilok (modellenként)                                                                                                                                                    |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (modellenként)                                                                                                                                                 |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — az `omniroute` openai-kompatibilis szolgáltató az összes katalógusmodellel (futtatás: `opencode -m omniroute/<model>`)                                              |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI mód) + kiírja a beillesztendő VS Code bővítmény-beállításokat (OpenAI-kompatibilis, alap-URL **`/v1` végződés nélkül**)                                  |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Code `kilocode.*` beállítások — OpenAI-kompatibilis, alap-URL **`/v1` végződéssel**                                                                           |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase` **`/v1` végződéssel**, a kulcs `${{ secrets.OMNIROUTE_API_KEY }}` hivatkozással                                 |
| Cursor      | `omniroute setup-cursor`   | kiírja az alkalmazáson belüli lépéseket (Beállítások → Modellek → OpenAI Base URL felülírása **`/v1` végződéssel** + kulcs + modell). A Cursor konfigurációja átlátszatlan SQLite — csak a csevegőpanel  |
| Roo Code    | `omniroute setup-roo`      | Roo importáló JSON-t ír (`~/.omniroute/roo-settings.json`), beállítja a `roo-cline.autoImportSettingsPath` értéket, és kiírja a felületi lépéseket (OpenAI-kompatibilis, alap-URL **`/v1` végződéssel**) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` szolgáltató, `base_url` **`/v1` végződéssel**, a kulcs `$OMNIROUTE_API_KEY` változóból                                                                    |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **`/v1` végződéssel**, a kulcsot a Zed olvassa a `$OMNIROUTE_API_KEY` változóból (soha nem íródik ki)           |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **`/v1` végződés nélkül** + `GOOSE_MODEL`) + környezeti recept                                                                    |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **`/v1` végződés nélkül** + `model: openai/<id>`) + környezeti recept (`aider --message --yes`)                                                                   |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` bejegyzés + `OMNIROUTE_API_KEY` a `~/.qwen/.env` fájlban                                                                                              |

```bash
# OpenCode (OpenAI-kompatibilis szolgáltató, az összes katalógusmodell, távoli VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # csak az egyezőket tartja meg
opencode -m omniroute/glm/glm-5.2 "..."          # előbb exportálja az OMNIROUTE_API_KEY változót
```

> Az OpenCode-nak gazdagabb **bővítmény**-integrációja is van: az `omniroute setup opencode` (már ismeri a távoli szervert a `--remote` kapcsolón keresztül) telepíti az `@omniroute/opencode-plugin` csomagot.
>
> A `setup-opencode` a könnyebb, OpenAI-kompatibilis alternatíva. Az API-kulcsra a `{env:OMNIROUTE_API_KEY}` hivatkozik — soha nem kerül lemezre.
>
> OpenCode v2 alatt helyette a `@omniroute/opencode-plugin-v2` csomagot használja: ugyanaz a katalógus, eltérő betöltési szerződés. Ha az integráció csatlakoztatva van, a kulcsot az OpenCode saját hitelesítő-tárából olvassa, így a távoli átjárónak egyáltalán nem kell kulcs az `opencode.json` fájlban.

---

## Kontextusok kezelése (váltás a szerverek között)

A** kontextus** egy mentett szerver (baseUrl + credential + hatókör). `omniroute connect` létrehoz egyet és aktiválja; onnantól kezdve parancsok célozzák meg. Kezelje és váltson közöttük `omniroute contexts` segítségével:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Szerver váltása** — parancsok az aktív környezetet követik, kivéve [azokat, amelyek a gépen maradnak](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Adjon hozzá kontextust manuálisan** ( `connect` helyett), ellenőrizze vagy nevezze át:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Kontextus eltávolítása** — megerősítést kér; adja át `--yes` a kihagyáshoz (szükséges a szkriptekhez / nem interaktív shellekhez, amelyek egyébként biztonságosan elutasíthatók):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) nem távolítható el. Az aktív kontextus eltávolítása `default` esik vissza. Tipp: a kontextus eltávolítása csak a** helyi** mentett hitelesítő adatok — visszavonja a tokent a kiszolgálón `omniroute tokens revoke <id>` vel, hogy ténylegesen megszüntesse a hozzáférést.

**Export / import** összefüggések (pl. mozgatni őket a gépek között). Az exportálás alapértelmezés szerint kihagyja a hitelesítési adatokat, beleértve a tartalék fájl által tárolt hitelesítési adatokat is. Kifejezetten használja `--include-secrets` ha hordozható hitelesítő adatokkal rendelkező biztonsági másolatra van szükség:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` feloldja a kulcstartó hivatkozásokat az exportálás előtt, és meghiúsul, ha a hivatkozott hitelesítő adatok nem olvashatók. `--no-secrets` mindig elsőbbséget élvez. Az export fájlok atomszerűen vannak kiírva `0600` móddal. Az explicit, titkot hordozó exportot titkos anyagként kezelje. A használható OS kulcstartó nélküli fej nélküli rendszereken a CLI visszaesik `config.json` értékre `0600` móddal, és egyszeri figyelmeztetést nyomtat; az alapértelmezett exportálás ebben a módban szerkesztve marad.

---

## Gyors teljes körű ellenőrzés

Egy bemásolható életciklus a távoli beállítás teljesen az alapoktól történő ellenőrzéséhez:
csatlakozás, korlátozott hatókörű token létrehozása, parancs átirányítása, visszaváltás és
lebontás. Cserélje le a `192.168.0.15` címet a kiszolgáló gazdagépnevére/IP-címére
(Tailscale, LAN vagy nyilvános `https://…` URL).

```bash
# 1. Csatlakozás (jelszó → admin token, aktívvá váló kontextusként mentve)
omniroute connect 192.168.0.15                 # vagy: --key oma_live_xxxx  (nincs jelszó)
omniroute contexts current                     # megjeleníti a távoli kiszolgálót és a hatókört

# 2. Használat — a felügyeleti parancsok mostantól a távoli kiszolgálón futnak
omniroute tokens create --name laptop --scope read   # szűkebb hatókörű token létrehozása
omniroute tokens list                                 # maszkolt lista a távoli kiszolgálóról

# 3. Váltás oda-vissza
omniroute contexts use default                 # → helyi
omniroute contexts use 192-168-0-15            # → ismét távoli (név a `contexts list` parancsból)

# 4. Lebontás. MEGJEGYZÉS: a `contexts remove` csak a HELYI hitelesítő adatot törli —
#    NEM vonja vissza a tokent a kiszolgálón. Először a kiszolgálón vonja vissza, ha
#    ténylegesen meg szeretné szüntetni a hozzáférést.
omniroute tokens revoke <id|prefix>            # megszünteti a hozzáférést a kiszolgálón
omniroute contexts remove 192-168-0-15 --yes   # törli a helyi kontextust (aktívként is → visszavált a default kontextusra), megerősítés nélkül
```

> A `--yes` nem interaktívvá teszi a `contexts remove` parancsot (szkriptekben/CI-ban
> szükséges; nélküle a nem interaktív parancsértelmező várakozás helyett biztonságosan
> elutasítja a műveletet). Az **aktív** kontextus eltávolításakor a rendszer automatikusan
> visszavált a `default` kontextusra.

---

## Biztonsági megjegyzések

- A token egyszer jelenik meg egyszerű szövegként; csak az SHA-256-kivonat marad meg (az API-kulcsokhoz hasonlóan).
- Az `omniroute connect` újra felhasználja a bejelentkezés elleni brute-force zárolást és az auditnaplózást.
- Az adatátvitelhez lehetőleg HTTPS-t vagy Tailnetet használjon; egy protokoll nélküli állomásnév alapértelmezés szerint `http://`
  protokollt használ a LAN-/Tailscale-kényelem érdekében — TLS használatához adjon meg egy teljes `https://…` URL-t.
- Az előnyben részesített helyi környezetfájl a `~/.omniroute/config.json` (`chmod 600`),
  amely csak egy `credentialRef` értéket tartalmaz; maga a token az operációs rendszer
  kulcstartójában (`keytar`) tárolódik, és soha nem kerül kiírásra a naplókba. A működő
  natív kulcstartó nélküli, grafikus felületet nem használó telepítések explicit tartalékmegoldásként
  ugyanezt a `0600` fájlt használják, és egyszer figyelmeztetést jelenítenek meg. Egy
  kulcstartó-háttérrendszer telepítése után használja az `omniroute contexts migrate --yes` parancsot.

---

## API-végpontok (referencia)

| Metódus | Útvonal               | Hitelesítés                  | Hatókör                         |
| ------- | --------------------- | ---------------------------- | ------------------------------- |
| POST    | `/api/cli/connect`    | jelszó; 2FA, ha engedélyezve | — (nyilvános, jelszóval védett) |
| GET     | `/api/cli/whoami`     | hozzáférési token            | olvasás                         |
| GET     | `/api/cli/tokens`     | hozzáférési token            | adminisztráció                  |
| POST    | `/api/cli/tokens`     | hozzáférési token            | adminisztráció                  |
| DELETE  | `/api/cli/tokens/:id` | hozzáférési token            | adminisztráció                  |

A teljes sémákért lásd az [openapi.yaml](../openapi.yaml) fájlt.
