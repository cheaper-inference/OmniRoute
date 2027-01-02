# Tunnels Guide (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Zdroj pravdy:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute môže vystaviť svoj lokálny server (`http://localhost:20128`) verejnému internetu prostredníctvom troch tunelových koncoviek. Toto je užitočné pre:

- spätné volanie OAuth od poskytovateľov cloudu (Antigravity, Gemini, Cursor), ktorí potrebujú verejne dostupné presmerovanie URL.
- Zdieľanie vašej lokálnej inštancie so spoluhráčmi bez nasadenia VM.
- Mobilné, vzdialené testovanie alebo testovanie medzi sieťami.

Všetky tri backendy sú riadené v procese — OmniRoute starts/stops podkladového binárneho súboru alebo SDK z dashboardu alebo REST API. Nevyžaduje sa žiadne nastavenie reverzného proxy alebo systemd.

## Prehľad backendov

| Backend                     | Trvácnosť                                                        | Cena                         | Nastavenie                                                   |
| --------------------------- | ---------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------ |
| **Cloudflare Quick Tunnel** | Dočasný (URL sa mení pri každom reštarte)                        | Bezplatné                    | Žiadne — automaticky nainštaluje `cloudflared`               |
| **ngrok**                   | Stabilný pri nakonfigurovanom platenom pláne alebo pevnej doméne | Bezplatná úroveň + platené   | Vyžaduje účet ngrok + authtoken                              |
| **Tailscale Funnel**        | Stabilný pre každý uzol v rámci vašej siete tailnet              | Bezplatné na osobné použitie | Vyžaduje inštaláciu Tailscale + prihlásenie + ACL pre Funnel |

Implementácie sa nachádzajú v `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` a `src/lib/tailscaleTunnel.ts`. Všetky tri vracajú
objekt `status` s rovnakou štruktúrou a poľami `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` a `lastError`, takže ich ovládací panel môže zobrazovať jednotne.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` spúšťa `cloudflared` ako podradený proces. Podporuje
dva režimy, pričom výber závisí od toho, či je poskytnutá konfigurácia pomenovaného tunela:

- **Rýchly tunel (predvolené).** Spustí `cloudflared tunnel --url
http://localhost:<apiPort>` a z výstupu stdout načíta pridelenú URL adresu `*.trycloudflare.com`.
  URL adresy sú dočasné a menia sa pri každom reštarte.
- **Pomenovaný tunel (voliteľné).** Keď `CLOUDFLARED_CONFIG` odkazuje na lokálne spravovaný
  súbor `config.yml` nástroja cloudflared, OmniRoute spustí `cloudflared tunnel --no-autoupdate
--config <path> run`, čím získate **stabilný pomenovaný názov hostiteľa**. Konfigurácia
  obsahuje UUID tunela, `credentials-file` a smerovanie `ingress`, takže sa
  neposiela `--url` a nie je potrebný token ovládacieho panela Zero Trust. Príkaz `run` načíta
  prihlasovacie údaje z absolútnej cesty `credentials-file` v konfigurácii — súbor `cert.pem`
  nie je potrebný (používa sa iba na správu životného cyklu tunela).

Kľúčové správanie:

- **Automatická inštalácia.** Pri prvom použití OmniRoute stiahne najnovší binárny súbor
  `cloudflared` z oficiálnych vydaní na GitHube (spravovaná inštalácia sa nachádza v
  `DATA_DIR/cloudflared/`). Kontrolný súčet SHA256 stiahnutého súboru sa pred spustením
  overí podľa manifestu vydania.
- **Dohľad nad procesom.** PID procesu cloudflared a zistená URL adresa sa ukladajú do
  `quick-tunnel-state.json`, aby ovládací panel mohol obnoviť stav po opätovnom načítaní.

### Nastavenie pomenovaného tunela (stabilný názov hostiteľa)

1. Pomocou CLI nástroja cloudflared vytvorte lokálne spravovaný tunel (jednorazovo):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Vytvorte súbor `~/.cloudflared/config.yml`, ktorý bude smerovať váš názov hostiteľa na lokálny
   port API služby OmniRoute (predvolene 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Nastavte v OmniRoute cestu ku konfigurácii a (znova) spustite tunel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # voliteľné — prepíše názov hostiteľa, ktorý hlási OmniRoute; inak sa načíta z
   # prvého pravidla ingress v konfigurácii:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Tunel povoľte rovnakým spôsobom ako rýchly tunel (REST / ovládací panel / CLI
   nižšie). Pomenovaný tunel neposkytuje vo výstupe verejnú URL adresu, ktorú by bolo možné načítať,
   takže pripravenosť sa zisťuje z registrovaného pripojenia cloudflared k okrajovej sieti a hodnoty
   `publicUrl`/`apiUrl` sa získavajú z `CLOUDFLARED_HOSTNAME` (alebo z prvého názvu hostiteľa
   `ingress` v konfigurácii).

### Povolenie / zakázanie cez REST

Koncový bod používa telo `{action: "enable" | "disable"}`, nie samostatné cesty
`start`/`stop`. Vyžaduje sa autentifikácia na správu (relácia správcu alebo kľúč API správcu).

```bash
# Povolenie
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Stav
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Zakázanie
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Alebo prostredníctvom ovládacieho panela: **Nastavenia → Tunely → Cloudflare**.

### Voliteľné premenné prostredia

| Premenná                                             | Účel                                                                                                                                                                                     |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Prepíše cestu k binárnemu súboru. Ak je nastavená a platná, OmniRoute ju použije namiesto sťahovania.                                                                                    |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transportný protokol (predvolene `http2`; podporované sú aj `quic`, `auto`).                                                                                                             |
| `CLOUDFLARED_CONFIG`                                 | Cesta k lokálne spravovanému súboru `config.yml` pre cloudflared. Ak je nastavená, OmniRoute spustí **pomenovaný/trvalý** tunel (`tunnel --config <path> run`) namiesto rýchleho tunela. |
| `CLOUDFLARED_HOSTNAME`                               | Prepíše hlásený verejný názov hostiteľa pomenovaného tunela (napr. `ai.example.com`). Ak nie je nastavená, načíta sa z prvého názvu hostiteľa `ingress` v konfigurácii.                  |

## 2. ngrok

`src/lib/ngrokTunnel.ts` používa**`@ngrok/ngrok` SDK** (v procese, bez podprocesu CLI ). Natívny modul sa pri prvom spustení importuje lenivo, takže platformy bez vopred zostavených binárnych súborov aplikáciu pri štarte nerozbijú.

### Predpoklady

1. Zaregistrujte sa na <https://ngrok.com>.
2. Skopírujte svoj autorizačný token z hlavného panela ngrok.
3. Poskytnite ho buď prostredníctvom:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, alebo
   - Dashboard:** Nastavenia → Tunely → ngrok** , alebo
   - telo REST (jednorazové): `{"action":"enable","authToken":"<token>"}`, akceptované iba z tohto počítača alebo jeho lokálnej siete (loopback alebo private LAN, nikdy nie cez reverzný proxy). Vzdialený dashboard umožňuje tunelovanie pomocou servera `NGROK_AUTHTOKEN`.

Ak nie je nakonfigurovaný ani jeden, stav vráti `phase: "needs_auth"`.

### Povoliť / zakázať cez REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Odpoveď obsahuje priradené `publicUrl` (napr. `https://abcd-1234.ngrok-free.app`). Vlastné domény, oblasti a pravidlá politiky musia byť nakonfigurované v riadiacom paneli ngrok — OmniRoute sám preposiela iba lokálny cieľ URL do SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` organizuje systém `tailscale` CLI na odhalenie miestneho portu API cez** Lievik** (verejný internetový výstup Tailscale na obsluhu). Podporuje celý životný cyklus: inštalácia, prihlásenie, spustenie démona, povolenie, zakázanie.

Implementácia vyvoláva `tailscale funnel --bg <port>` (režim na pozadí). Verejné URL má tvar `https://<machine>.<tailnet>.ts.net/`.

### Predpoklady

1. Nainštalujte Tailscale (alebo nechajte OmniRoute urobiť to — pozri koncový bod `install` nižšie).
2. Prihláste sa (`tailscale login` alebo cez koncový bod `login` OmniRoute).
3. Povoľte zúženie pre vašu cieľovú sieť v správcovskej konzole Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

Na Linux a macOS démon (`tailscaled`) vyžaduje na ovládanie `sudo`. Koncové body POST akceptujú voliteľné pole `sudoPassword`, ktoré sa prepošle do vyrovnávacej pamäte hesiel OmniRoute(`getCachedPassword` / `setCachedPassword`) MITM počas trvania hovoru. Windows používa predvolenú inštaláciu služby na `C:\Program Files\Tailscale\tailscale.exe`.

### Čo povoliť a zastaviť zmeny

OmniRoute spravuje jeden záznam v Tailscale: `/` na porte 443, ktorý ukazuje na svoj vlastný port API.

**Povoliť** otvorí tento záznam. Keď port 443 už používa iná položka Tailscale, alebo keď sa aktuálne položky nedajú prečítať, odpovie `409` s dôvodom a nič nezmení.

**Stop** zatvorí túto položku a potom znova prečíta položky na potvrdenie. Ak to nie je možné potvrdiť, odpovie `500`, tunel zostane označený ako povolený a stav môžete skontrolovať pomocou `tailscale funnel status`. Odpoveď má ďalšie dve polia:

| Pole     | Hodnota          | Význam                                                                          |
| -------- | ---------------- | ------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Lievik je zatvorený                                                             |
| `funnel` | `closed_port`    | Zúženie je zatvorené a lievik je teraz vypnutý pre celý port 443                |
| `funnel` | `open_elsewhere` | Vstup OmniRoute je zatvorený, ale ďalší ponecháva port 443 otvorený             |
| `daemon` | `stopped`        | OmniRoute začala `tailscaled` a skončila                                        |
| `daemon` | `not_ours`       | OmniRoute nespustilo `tailscaled`, takže beží ďalej                             |
| `daemon` | `needs_password` | OmniRoute spustil `tailscaled`, ale na jeho zastavenie potrebuje `sudoPassword` |
| `daemon` | `unverified`     | Nie je isté, či OmniRoute začalo `tailscaled`, alebo či skončilo                |
| `daemon` | `kept_in_use`    | OmniRoute začalo `tailscaled`, ale cez to sa podáva niečo iné                   |

Na Windows je Tailscale službou celého stroja a OmniRoute ho nikdy nezastaví.

### REST koncové body

Tailscale má bohatší povrch ako ostatné backendy, pretože inštalácia, prihlásenie, démon a tunel sú samostatné záležitosti.

| Koncový bod                           | Metóda | Účel                                                                    |
| ------------------------------------- | ------ | ----------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Agregovaný stav tunela (`phase`, `tunnelUrl`, `apiUrl` atď.)            |
| `/api/tunnels/tailscale/check`        | `GET`  | Kontrola nižšej úrovne: nainštalovaná? prihlásený? beží démon?          |
| `/api/tunnels/tailscale/install`      | `POST` | Nainštalujte Tailscale (udalosti postupu streamované SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Začnite `tailscaled` na Linux/macOS                                     |
| `/api/tunnels/tailscale/login`        | `POST` | Začať prihlasovací proces; vráti `authUrl` na otvorenie v prehliadači   |
| `/api/tunnels/tailscale/enable`       | `POST` | Spustite zúženie pre port API                                           |
| `/api/tunnels/tailscale/disable`      | `POST` | Zastavte lievik                                                         |

Všetky koncové body Tailscale vyžadujú autorizáciu správy (pozri `routeUtils.ts :: requireTailscaleAuth`).

Príklad povolenia:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Ak zúženie nie je povolené v správcovskej konzole, odpoveď obsahuje `funnelNotEnabled: true` plus `enableUrl` na otvorenie v prehliadači.

### Voliteľné env vars

| Variabilné      | Účel                               |
| --------------- | ---------------------------------- |
| `TAILSCALE_BIN` | Prepíšte binárnu cestu `tailscale` |

## Súhrn koncového bodu

| Koncový bod                           | Metóda | Telo                                | Auth      |
| ------------------------------------- | ------ | ----------------------------------- | --------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | manažment |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | manažment |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | manažment |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | manažment |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | manažment |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | manažment |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | manažment |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | manažment |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | manažment |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | manažment |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | manažment |

Neexistuje žiadny centrálny koncový bod `/api/settings/tunnels` — každý backend je nezávislý.

ngrok `POST` akceptuje `authToken` v tele iba zo spätnej slučky alebo súkromného LAN; vzdialený volajúci získa `403` a povolí tunel pomocou servera `NGROK_AUTHTOKEN`.

## Aspekty spätného volania OAuth

Keď sprístupníte OmniRoute prostredníctvom tunela, ovládací panel a toky OAuth
musia vytvárať adresy URL spätného volania voči **verejnému** názvu hostiteľa,
nie voči `localhost`. V opačnom prípade poskytovateľ OAuth presmeruje používateľa
späť na adresu URL, ku ktorej sa jeho servery nedokážu pripojiť, a nadviazanie
spojenia zlyhá.

Úpravy na ovládacom paneli a ukladanie nastavení nevyžadujú nastavenie názvu
hostiteľa tunela v `NEXT_PUBLIC_BASE_URL`. Autentifikovaný ovládací panel odosiela
požiadavky meniace stav v rámci rovnakého pôvodu s tokenom CSRF viazaným na
reláciu, takže dočasných hostiteľov Cloudflare Quick Tunnel možno aj po prihlásení
naďalej používať na bežnú správu prostredníctvom používateľského rozhrania.

Nastavte:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

a pred spustením OAuth reštartujte OmniRoute. V prípade dočasných tunelov
Cloudflare Quick Tunnel sa adresa URL zmení po každom reštarte, preto pri
produkčnom používaní OAuth uprednostnite ngrok s rezervovanou doménou alebo
Tailscale Funnel.

## Stav a monitorovanie

Ovládací panel zobrazuje stav tunelov v časti **Nastavenia → Tunely**:

- Aktívne backendy a aktuálnu hodnotu `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Aktuálnu verejnú adresu URL a odvodenú adresu URL rozhrania API
  (`<publicUrl>/v1`).
- Lokálnu cieľovú adresu URL, na ktorú tunel presmerúva.
- Posledné chybové hlásenie, ak existuje.

Na programové monitorovanie pravidelne kontrolujte endpointy `GET` jednotlivých
backendov. Súbežné spustenie viacerých backendov je povolené; OmniRoute bude
každý z nich sledovať nezávisle.

## Riešenie problémov

### "cloudflared binárny súbor nebol nájdený"

OmniRoute sa pokúsi o automatickú inštaláciu pri prvom použití. Ak je inštalácia zablokovaná (obmedzená sieť, žiadny prístup GitHub ), stiahnite si `cloudflared` manuálne z
<https://github.com/cloudflare/cloudflared/releases> a set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: vyžaduje sa autorizačný token"

`phase: "needs_auth"` znamená, že sa nenašiel žiadny autorizačný token. Nastavte `NGROK_AUTHTOKEN` v `.env`, nakonfigurujte ho cez dashboard alebo z tohto počítača alebo jeho lokálnej siete odovzdajte `authToken` v tele enable POST.

### "tailscale: funnel not enabled"

Keď odpoveď na povolenie obsahuje `funnelNotEnabled: true`, zúženie je pre vašu cieľovú sieť zakázané. Otvorte vrátený `enableUrl` (alebo stránku funkcií správcovskej konzoly) a zapnite zúženie.

### "Port 443 už používa iný záznam Tailscale "

Spustite `tailscale serve status` a zistite, čo používa port 443. Presuňte tento záznam na iný port alebo ho vypnite a potom znovu povoľte zúženie.

### Tunel URL zmeny break OAuth

Použite ngrok s rezervovanou doménou alebo Tailscale Funnel (obe stabilné na uzol). Rýchle tunely Cloudflare sú svojím dizajnom pominuteľné a neodporúčajú sa pre dlhodobé spätné volania OAuth.

### Povolenie na Linux/macOS pre Tailscale bolo zamietnuté

`tailscaled` potrebuje root. Poskytnite `sudoPassword` príslušnému koncovému bodu POST alebo spustite démona sami (`sudo systemctl start tailscaled`).

## Pozrite tiež

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — odchádzajúci proxy server (1proxy, SOCKS5, HTTP) pre
  odchádzajúcu komunikáciu.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — úplný zoznam premenných prostredia vrátane
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternatívy k tunelovaniu na stabilný
  verejný hosting.
- Zdroj: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
