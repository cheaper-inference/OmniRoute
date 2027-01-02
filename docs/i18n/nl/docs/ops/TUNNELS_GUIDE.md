# Tunnels Guide (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Bron van waarheid:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute kan zijn lokale server (`http://localhost:20128`) via drie tunnelbackends blootstellen aan het openbare internet. Dit is handig voor:

- OAuth callbacks van cloudproviders (Antigravity, Gemini, Cursor) die een publiek bereikbare omleiding URL nodig hebben.
- Uw lokale exemplaar delen met teamgenoten zonder een VM te implementeren.
- Mobiel, op afstand of netwerkoverschrijdend testen.

Alle drie de backends worden in-process beheerd — OmniRoute starts/stops het onderliggende binaire bestand of SDK vanaf het dashboard of REST API. Er is geen reverse-proxy- of systemd-installatie vereist.

## Overzicht van de backends

| Backend                     | Persistentie                                                            | Kosten                          | Configuratie                                                |
| --------------------------- | ----------------------------------------------------------------------- | ------------------------------- | ----------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Tijdelijk (URL verandert na elke herstart)                              | Gratis                          | Geen — installeert `cloudflared` automatisch                |
| **ngrok**                   | Stabiel wanneer een betaald abonnement of vast domein is geconfigureerd | Gratis versie + betaald         | Vereist ngrok-account + authtoken                           |
| **Tailscale Funnel**        | Stabiel per node binnen je tailnet                                      | Gratis voor persoonlijk gebruik | Vereist installatie van Tailscale + aanmelding + Funnel-ACL |

De implementaties bevinden zich in `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` en `src/lib/tailscaleTunnel.ts`. Alle drie retourneren
een `status`-object met dezelfde structuur en de velden `phase`, `running`,
`publicUrl`, `apiUrl`, `targetUrl` en `lastError`, zodat het dashboard ze op
dezelfde manier kan weergeven.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` voert `cloudflared` uit als een childproces. Het
ondersteunt twee modi, die worden geselecteerd op basis van de aanwezigheid van
een configuratie voor een benoemde tunnel:

- **Quick tunnel (standaard).** Voert `cloudflared tunnel --url
http://localhost:<apiPort>` uit en haalt de toegewezen `*.trycloudflare.com`-URL
  uit stdout. URL's zijn tijdelijk en veranderen na elke herstart.
- **Named tunnel (optioneel).** Wanneer `CLOUDFLARED_CONFIG` verwijst naar een
  lokaal beheerde `config.yml` van cloudflared, voert OmniRoute `cloudflared
tunnel --no-autoupdate --config <path> run` uit, waardoor je een **stabiele,
  benoemde hostnaam** krijgt. De configuratie bevat de tunnel-UUID, het
  `credentials-file` en de `ingress`-routering. Daardoor wordt er geen `--url`
  doorgegeven en is er geen token voor het Zero Trust-dashboard vereist. `run`
  leest de referenties via het absolute pad van `credentials-file` in de
  configuratie — `cert.pem` is niet nodig (dit wordt alleen gebruikt voor het
  beheer van de tunnellevenscyclus).

Belangrijk gedrag:

- **Automatische installatie.** Bij het eerste gebruik downloadt OmniRoute het
  nieuwste binaire bestand van `cloudflared` uit de officiële GitHub-releases
  (de beheerde installatie bevindt zich onder `DATA_DIR/cloudflared/`). De
  SHA256 van het gedownloade bestand wordt vóór uitvoering geverifieerd aan de
  hand van het releasemanifest.
- **Procesbewaking.** De PID van cloudflared en de gevonden URL worden opgeslagen
  in `quick-tunnel-state.json`, zodat het dashboard de status na het opnieuw
  laden kan hervatten.

### Een benoemde tunnel configureren (stabiele hostnaam)

1. Maak een lokaal beheerde tunnel met de cloudflared-CLI (eenmalig):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Maak een `~/.cloudflared/config.yml` die je hostnaam naar de lokale
   API-poort van OmniRoute routeert (standaard 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Laat OmniRoute naar de configuratie verwijzen en start de tunnel (opnieuw):

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # optioneel — overschrijft de hostnaam die OmniRoute rapporteert; anders wordt deze
   # uit de eerste ingress-regel van de configuratie gelezen:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Schakel de tunnel op dezelfde manier in als een quick tunnel (via REST, het
   dashboard of de CLI hieronder). Een benoemde tunnel geeft geen openbare URL
   om uit te lezen, dus wordt de gereedheid vastgesteld aan de hand van de door
   cloudflared geregistreerde edgeverbinding. `publicUrl`/`apiUrl` worden
   gerapporteerd op basis van `CLOUDFLARED_HOSTNAME` (of de eerste
   ingress-hostnaam in de configuratie).

### In-/uitschakelen via REST

Het endpoint gebruikt een body met `{action: "enable" | "disable"}`, geen
afzonderlijke `start`-/`stop`-paden. Beheerauthenticatie (een beheerderssessie of
API-sleutel voor beheerders) is vereist.

```bash
# Inschakelen
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Uitschakelen
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Of via het dashboard: **Instellingen → Tunnels → Cloudflare**.

### Optionele omgevingsvariabelen

| Variabele                                            | Doel                                                                                                                                                                                             |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | Overschrijft het pad naar het binaire bestand. Indien ingesteld en geldig, gebruikt OmniRoute dit in plaats van het te downloaden.                                                               |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transportprotocol (standaard `http2`; ook `quic`, `auto`).                                                                                                                                       |
| `CLOUDFLARED_CONFIG`                                 | Pad naar een lokaal beheerd cloudflared-`config.yml`. Indien ingesteld, voert OmniRoute een **benoemde/permanente** tunnel (`tunnel --config <path> run`) uit in plaats van een snelle tunnel.   |
| `CLOUDFLARED_HOSTNAME`                               | Overschrijft de gerapporteerde openbare hostnaam van de benoemde tunnel (bijv. `ai.example.com`). Indien niet ingesteld, wordt deze uit de eerste `ingress`-hostnaam in de configuratie gelezen. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` maakt gebruik van de**`@ngrok/ngrok` SDK** (in-process, geen CLI subproces). De native module wordt bij de eerste start lui geïmporteerd, zodat platforms zonder vooraf gebouwde binaire bestanden de app niet kapot maken bij het opstarten.

### Vereisten

1. Meld je aan bij <https://ngrok.com>.
2. Kopieer uw authtoken vanuit het ngrok dashboard.
3. Geef het door via:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, of
   - Dashboard:** Instellingen → Tunnels → ngrok** , of
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, alleen geaccepteerd vanaf deze machine of het lokale netwerk (loopback of private LAN, nooit via een reverse proxy). Een extern dashboard maakt de tunnel met de `NGROK_AUTHTOKEN` van de server mogelijk.

Als geen van beide is geconfigureerd, retourneert status `phase: "needs_auth"`.

### In-/uitschakelen via REST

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

Het antwoord omvat de toegewezen `publicUrl` (bijvoorbeeld `https://abcd-1234.ngrok-free.app`). Aangepaste domeinen, regio's en beleidsregels moeten worden geconfigureerd in het ngrok dashboard — OmniRoute zelf stuurt alleen het lokale doel URL door naar de SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orkestreert het systeem `tailscale` CLI om de lokale API poort via beschikbaar te stellen** Koker** (Tailscale's publieke internetuitgang voor service). Het ondersteunt de volledige levenscyclus: installeren, inloggen, daemon starten, inschakelen, uitschakelen.

De implementatie roept `tailscale funnel --bg <port>` (achtergrondmodus) aan. De openbare URL heeft de vorm `https://<machine>.<tailnet>.ts.net/`.

### Vereisten

1. Installeer Tailscale (of laat OmniRoute het doen — zie `install` eindpunt hieronder).
2. Meld u aan (`tailscale login` of via OmniRoute's `login` eindpunt).
3. Schakel Funnel in voor uw tailnet in de Tailscale beheerconsole:
   <https://login.tailscale.com/admin/settings/features>.

Op Linux en macOS vereist de daemon (`tailscaled`) dat `sudo` wordt bestuurd. De POST eindpunten accepteren een optioneel `sudoPassword` veld dat wordt doorgestuurd naar de MITM wachtwoordcache van OmniRoute(`getCachedPassword` / `setCachedPassword`) voor de duur van de oproep. Windows gebruikt de standaard service-installatie op `C:\Program Files\Tailscale\tailscale.exe`.

### Wat maakt verandering mogelijk en stopt

OmniRoute beheert één item in Tailscale: `/` op poort 443, verwijzend naar zijn eigen API poort.

**Inschakelen** opent dat item. Wanneer poort 443 al in gebruik is door een andere Tailscale ingang, of wanneer de huidige ingangen niet kunnen worden gelezen, antwoordt deze `409` met de reden en verandert er niets.

**Stop** sluit dat item en leest het vervolgens opnieuw om het te bevestigen. Als dat niet kan worden bevestigd, antwoordt het `500`, blijft de tunnel gemarkeerd als ingeschakeld en kunt u de status controleren met `tailscale funnel status`. Het antwoord heeft nog twee velden:

| Veld     | Waarde           | Betekenis                                                                               |
| -------- | ---------------- | --------------------------------------------------------------------------------------- |
| `funnel` | `closed`         | De trechter is gesloten                                                                 |
| `funnel` | `closed_port`    | De Funnel is gesloten en de Funnel is nu uitgeschakeld voor de hele poort 443           |
| `funnel` | `open_elsewhere` | De ingang van OmniRoute is gesloten, maar een andere houdt poort 443 open               |
| `daemon` | `stopped`        | OmniRoute was `tailscaled` begonnen en het eindigde                                     |
| `daemon` | `not_ours`       | OmniRoute heeft `tailscaled` niet gestart, dus het blijft actief                        |
| `daemon` | `needs_password` | OmniRoute heeft `tailscaled` gestart, maar heeft `sudoPassword` nodig om het te stoppen |
| `daemon` | `unverified`     | Het is niet zeker dat OmniRoute `tailscaled` begon, of dat het eindigde                 |
| `daemon` | `kept_in_use`    | OmniRoute startte `tailscaled`, maar er wordt iets anders doorheen geserveerd           |

Op Windows is Tailscale een service van de hele machine en OmniRoute stopt deze nooit.

### REST-eindpunten

Tailscale heeft een rijker oppervlak dan de andere backends omdat installatie, login, daemon en tunnel afzonderlijke zaken zijn.

| Eindpunt                              | Methode | Doel                                                                              |
| ------------------------------------- | ------- | --------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`   | Geaggregeerde tunnelstatus (`phase`, `tunnelUrl`, `apiUrl`, etc.)                 |
| `/api/tunnels/tailscale/check`        | `GET`   | Controle op lager niveau: geïnstalleerd? ingelogd? daemon actief?                 |
| `/api/tunnels/tailscale/install`      | `POST`  | Installeer Tailscale (door SSE gestreamde voortgangsgebeurtenissen) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST`  | Start `tailscaled` op Linux/macOS                                                 |
| `/api/tunnels/tailscale/login`        | `POST`  | Begin met het inloggen; retourneert `authUrl` om in een browser te openen         |
| `/api/tunnels/tailscale/enable`       | `POST`  | Start de trechter voor de API poort                                               |
| `/api/tunnels/tailscale/disable`      | `POST`  | Stop de trechter                                                                  |

Voor alle Tailscale-eindpunten is beheerauthenticatie vereist (zie `routeUtils.ts :: requireTailscaleAuth`).

Voorbeeld inschakelen:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Als Funnel niet is ingeschakeld in de beheerdersconsole, bevat het antwoord `funnelNotEnabled: true` plus een `enableUrl` om in een browser te openen.

### Optionele omgevingsvar

| Variabel        | Doel                                    |
| --------------- | --------------------------------------- |
| `TAILSCALE_BIN` | Overschrijf het binaire `tailscale`-pad |

## Samenvatting van het eindpunt

| Eindpunt                              | Methode | Lichaam                             | Aut    |
| ------------------------------------- | ------- | ----------------------------------- | ------ |
| `/api/tunnels/cloudflared`            | `GET`   | —                                   | beheer |
| `/api/tunnels/cloudflared`            | `POST`  | `{action: "enable" \| "disable"}`   | beheer |
| `/api/tunnels/ngrok`                  | `GET`   | —                                   | beheer |
| `/api/tunnels/ngrok`                  | `POST`  | `{action, authToken?}`              | beheer |
| `/api/tunnels/tailscale`              | `GET`   | —                                   | beheer |
| `/api/tunnels/tailscale/check`        | `GET`   | —                                   | beheer |
| `/api/tunnels/tailscale/install`      | `POST`  | `{sudoPassword?}` (SSE)             | beheer |
| `/api/tunnels/tailscale/start-daemon` | `POST`  | `{sudoPassword?}`                   | beheer |
| `/api/tunnels/tailscale/login`        | `POST`  | `{hostname?}`                       | beheer |
| `/api/tunnels/tailscale/enable`       | `POST`  | `{sudoPassword?, hostname?, port?}` | beheer |
| `/api/tunnels/tailscale/disable`      | `POST`  | `{sudoPassword?}`                   | beheer |

Er is geen centraal `/api/settings/tunnels` eindpunt — Elke backend is onafhankelijk.

De ngrok `POST` accepteert alleen een `authToken` in de body van loopback of de private LAN; een externe beller krijgt `403` en schakelt de tunnel in met de `NGROK_AUTHTOKEN` van de server.

## Aandachtspunten voor OAuth-callbacks

Wanneer u OmniRoute via een tunnel beschikbaar maakt, moeten het dashboard en de OAuth-stromen
callback-URL's samenstellen op basis van de **publieke** hostnaam, niet van `localhost`. Anders
leidt de OAuth-provider de gebruiker terug naar een URL die niet bereikbaar is voor de servers van de provider,
waardoor de handshake mislukt.

Voor bewerkingen in het dashboard en het opslaan van instellingen hoeft de hostnaam van de tunnel niet in
`NEXT_PUBLIC_BASE_URL` te worden vastgelegd. Het geauthenticeerde dashboard verzendt onveilige verzoeken naar
dezelfde oorsprong met een sessiegebonden CSRF-token, zodat tijdelijke Cloudflare Quick Tunnel-
hosts na het inloggen nog steeds kunnen worden gebruikt voor normaal beheer via de gebruikersinterface.

Stel het volgende in:

```bash
NEXT_PUBLIC_BASE_URL=https://<uw-tunnel-host>
```

en start OmniRoute opnieuw voordat u OAuth initialiseert. Bij tijdelijke Cloudflare Quick
Tunnels verandert de URL na elke herstart. Geef daarom voor productiegebruik van OAuth de voorkeur aan ngrok met een gereserveerd
domein of Tailscale Funnel.

## Status en monitoring

Het dashboard toont de tunnelstatus onder **Instellingen → Tunnels**:

- Actieve backend(s) en de huidige `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- De huidige publieke URL en de afgeleide API-URL (`<publicUrl>/v1`).
- De lokale doel-URL waarnaar de tunnel doorstuurt.
- Het laatste foutbericht, indien aanwezig.

Voor programmatische monitoring kunt u de `GET`-endpoints per backend pollen. Het is toegestaan om meer
dan één backend tegelijk uit te voeren; OmniRoute houdt elke backend
onafhankelijk bij.

## Problemen oplossen

### "cloudflared binair bestand niet gevonden"

OmniRoute probeert bij het eerste gebruik automatisch te installeren. Als de installatie is geblokkeerd (beperkt netwerk, geen GitHub toegang), download dan `cloudflared` handmatig van
<https://github.com/cloudflare/cloudflared/releases> en ingesteld
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: authtoken vereist"

`phase: "needs_auth"` betekent dat er geen authtoken is gevonden. Stel `NGROK_AUTHTOKEN` in `.env`, configureer het via het dashboard, of geef vanaf deze machine of het lokale netwerk `authToken` door in de enable POST body.

### "tailscale: trechter niet ingeschakeld"

Wanneer het enable-antwoord `funnelNotEnabled: true` bevat, wordt Funnel uitgeschakeld voor uw staartnet. Open de geretourneerde `enableUrl` (of de functiepagina van de beheerdersconsole) en schakel Funnel in.

### "Poort 443 is al in gebruik door een andere Tailscale ingang"

Voer `tailscale serve status` uit om te zien wat poort 443 gebruikt. Verplaats dat item naar een andere poort of schakel het uit en schakel de trechter vervolgens opnieuw in.

### Tunnel URL-veranderingen breken OAuth

Gebruik ngrok met een gereserveerd domein of Tailscale Funnel (beide stabiel per knooppunt). Cloudflare Quick Tunnels zijn kortstondig van opzet en worden niet aanbevolen voor langlevende OAuth callbacks.

### Toestemming geweigerd op Linux/macOS voor Tailscale

`tailscaled` heeft root nodig. Geef `sudoPassword` op aan het relevante POST eindpunt, of voer de daemon zelf uit (`sudo systemctl start tailscaled`).

## Zie ook

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — uitgaande proxy (1proxy, SOCKS5, HTTP) voor
  uitgaand verkeer.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — volledige lijst met omgevingsvariabelen, waaronder
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternatieven voor tunneling voor stabiele
  openbare hosting.
- Bron: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
