# Tunnels Guide (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Sandhedens kilde:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute kan udsætte sin lokale server (`http://localhost:20128`) for det offentlige internet via tre tunnel-backends. Dette er nyttigt til:

- OAuth -tilbagekald fra cloud-udbydere (Antigravity, Gemini, Cursor), der har brug for en offentlig tilgængelig omdirigering URL.
- Deling af din lokale instans med holdkammerater uden at implementere en VM.
- Mobil-, fjern- eller test på tværs af netværk.

Alle tre backends administreres i processen — OmniRoute starts/stops den underliggende binære eller SDK fra dashboardet eller REST API. Ingen omvendt proxy eller systemd opsætning er påkrævet.

## Kort overblik over backends

| Backend                     | Persistens                                                         | Pris                   | Opsætning                                             |
| --------------------------- | ------------------------------------------------------------------ | ---------------------- | ----------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Midlertidig (URL'en ændres ved hver genstart)                      | Gratis                 | Ingen — installerer automatisk `cloudflared`          |
| **ngrok**                   | Stabil, når et betalt abonnement eller fast domæne er konfigureret | Gratis niveau + betalt | Kræver ngrok-konto + authtoken                        |
| **Tailscale Funnel**        | Stabil pr. node i dit tailnet                                      | Gratis til privat brug | Kræver installation af Tailscale + login + Funnel-ACL |

Implementeringerne findes i `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` og `src/lib/tailscaleTunnel.ts`. Alle tre returnerer et
ensartet `status`-objekt med felterne `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` og `lastError`, så kontrolpanelet kan vise dem på samme måde.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` kører `cloudflared` som en underordnet proces. Den understøtter
to tilstande, som vælges ud fra, om der er angivet en konfiguration til en navngivet tunnel:

- **Quick tunnel (standard).** Kører `cloudflared tunnel --url
http://localhost:<apiPort>` og fortolker den tildelte `*.trycloudflare.com`-URL
  fra stdout. URL'er er midlertidige og ændres ved hver genstart.
- **Navngivet tunnel (valgfri).** Når `CLOUDFLARED_CONFIG` peger på en lokalt administreret
  cloudflared-`config.yml`, kører OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run`, hvilket giver dig et **stabilt, navngivet værtsnavn**. Konfigurationen
  angiver tunnelens UUID, `credentials-file` og `ingress`-routing, så der ikke
  videregives nogen `--url`, og der ikke kræves noget token til Zero Trust-kontrolpanelet. `run` læser
  legitimationsoplysninger fra konfigurationens absolutte `credentials-file`-sti — der kræves ingen `cert.pem`
  (den bruges kun til administration af tunnelens livscyklus).

Vigtig funktionsmåde:

- **Automatisk installation.** Ved første brug downloader OmniRoute den nyeste binære `cloudflared`-fil
  fra de officielle GitHub-udgivelser (den administrerede installation findes under
  `DATA_DIR/cloudflared/`). SHA256 for det downloadede aktiv verificeres mod
  udgivelsesmanifestet før kørsel.
- **Procesovervågning.** cloudflared-processens PID og den fundne URL gemmes i
  `quick-tunnel-state.json`, så kontrolpanelet kan genoptage status på tværs af genindlæsninger.

### Opsætning af navngivet tunnel (stabilt værtsnavn)

1. Opret en lokalt administreret tunnel med cloudflared-CLI'en (én gang):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Opret en `~/.cloudflared/config.yml`, der dirigerer dit værtsnavn til OmniRoutes lokale
   API-port (standard er 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Peg OmniRoute på konfigurationen, og (gen)start tunnelen:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # valgfrit — tilsidesætter det værtsnavn, OmniRoute rapporterer; ellers læses det fra
   # konfigurationens første ingress-regel:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Aktivér tunnelen på samme måde som en quick tunnel (REST / kontrolpanel / CLI
   nedenfor). En navngivet tunnel udsender ingen offentlig URL, der kan udtrækkes, så parathed registreres
   ud fra cloudflareds registrerede edge-forbindelse, og `publicUrl`/`apiUrl`
   rapporteres fra `CLOUDFLARED_HOSTNAME` (eller konfigurationens første ingress-værtsnavn).

### Aktivér/deaktivér via REST

Endpointet bruger en body af typen `{action: "enable" | "disable"}`, ikke separate
`start`/`stop`-stier. Administrationsgodkendelse (administratorsession eller administrator-API-nøgle) er
påkrævet.

```bash
# Aktivér
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Deaktivér
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Eller via kontrolpanelet: **Indstillinger → Tunneler → Cloudflare**.

### Valgfrie miljøvariabler

| Variabel                                             | Formål                                                                                                                                                                                        |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Tilsidesæt stien til den binære fil. Hvis den er angivet og gyldig, bruger OmniRoute den i stedet for at downloade.                                                                           |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transportprotokol (standard: `http2`; også `quic`, `auto`).                                                                                                                                   |
| `CLOUDFLARED_CONFIG`                                 | Sti til en lokalt administreret cloudflared-`config.yml`. Når den er angivet, kører OmniRoute en **navngivet/permanent** tunnel (`tunnel --config <path> run`) i stedet for en hurtig tunnel. |
| `CLOUDFLARED_HOSTNAME`                               | Tilsidesætter den navngivne tunnels rapporterede offentlige værtsnavn (f.eks. `ai.example.com`). Når den ikke er angivet, læses værtsnavnet fra konfigurationens første `ingress`-post.       |

## 2. ngrok

`src/lib/ngrokTunnel.ts` bruger**`@ngrok/ngrok` SDK** (igangværende, ingen CLI underproces). Det native modul importeres dovent ved første start, så platforme uden forudbyggede binære filer ikke bryder appen ved opstart.

### Forudsætninger

1. Tilmeld dig på <https://ngrok.com>.
2. Kopiér dit godkendelsestoken fra ngrok dashboardet.
3. Giv det enten via:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, eller
   - Dashboard:** Indstillinger → Tunnels → ngrok** , eller
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, accepteret kun fra denne maskine eller dens lokale netværk (loopback eller privat LAN, aldrig gennem en omvendt proxy). Et fjernbetjeningspanel aktiverer tunnelen med serverens `NGROK_AUTHTOKEN`.

Hvis ingen af dem er konfigureret, returnerer status `phase: "needs_auth"`.

### Aktiver/deaktiver via REST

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

Svaret inkluderer den tildelte `publicUrl` (f.eks. `https://abcd-1234.ngrok-free.app`). Brugerdefinerede domæner, regioner og politikregler skal konfigureres i ngrok dashboardet. — OmniRoute selv videresender kun det lokale mål URL til SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orkestrerer systemet `tailscale` CLI til at eksponere den lokale API port via** Tragt** (Tailscale offentlige internetudgang til servering). Det understøtter den fulde livscyklus: installer, login, dæmonstart, aktiver, deaktiver.

Implementeringen påberåber sig `tailscale funnel --bg <port>` (baggrundstilstand). Den offentlige URL har formen `https://<machine>.<tailnet>.ts.net/`.

### Forudsætninger

1. Installer Tailscale (eller lad OmniRoute gøre det — se `install` endepunktet nedenfor).
2. Log ind (`tailscale login` eller via OmniRoute `login`-slutpunkt).
3. Aktiver Funnel for dit tailnet i Tailscale-administrationskonsollen:
   <https://login.tailscale.com/admin/settings/features>.

På Linux og macOS kræver dæmonen (`tailscaled`) `sudo` for at styre. POST endepunkterne accepterer et valgfrit `sudoPassword` felt, som videresendes til OmniRoute MITM adgangskode-cache (`getCachedPassword` / `setCachedPassword`) under opkaldets varighed. Windows bruger standardserviceinstallationen på `C:\Program Files\Tailscale\tailscale.exe`.

### Hvad Aktiver og Stop ændrer

OmniRoute administrerer én indgang i Tailscale: `/` på port 443, der peger på sin egen API port.

**Aktiver** åbner denne post. Når port 443 allerede er i brug af en anden Tailscale indgang, eller når de aktuelle poster ikke kan læses, svarer den `409` med årsagen og ændrer intet.

**Stop** lukker denne post og læser derefter posterne igen for at bekræfte den. Hvis det ikke kan bekræftes, svarer den `500`, tunnelen forbliver markeret som aktiveret, og du kan tjekke tilstanden med `tailscale funnel status`. Svaret har yderligere to felter:

| Felt     | Værdi            | Mening                                                                             |
| -------- | ---------------- | ---------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Tragten er lukket                                                                  |
| `funnel` | `closed_port`    | Tragten er lukket, og Tragten er nu slukket for hele port 443                      |
| `funnel` | `open_elsewhere` | OmniRoute indgang er lukket, men en anden holder port 443 åben                     |
| `daemon` | `stopped`        | OmniRoute havde startet `tailscaled`, og det sluttede                              |
| `daemon` | `not_ours`       | OmniRoute startede ikke `tailscaled`, så den fortsætter med at køre                |
| `daemon` | `needs_password` | OmniRoute startede `tailscaled`, men har brug for `sudoPassword` for at stoppe det |
| `daemon` | `unverified`     | Det er ikke sikkert, at OmniRoute startede `tailscaled`, eller at det sluttede     |
| `daemon` | `kept_in_use`    | OmniRoute startede `tailscaled`, men noget andet serveres gennem det               |

På Windows er Tailscale en service af hele maskinen, og OmniRoute stopper den aldrig.

### REST endepunkter

Tailscale har en rigere overflade end de andre backends, fordi installation, login, daemon og tunnel er separate bekymringer.

| Slutpunkt                             | Metode | Formål                                                                    |
| ------------------------------------- | ------ | ------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Aggregeret tunnelstatus (`phase`, `tunnelUrl`, `apiUrl` osv.)             |
| `/api/tunnels/tailscale/check`        | `GET`  | Tjek på lavere niveau: installeret? logget ind? dæmon kører?              |
| `/api/tunnels/tailscale/install`      | `POST` | Installer Tailscale (SSE-streamede fremskridtsbegivenheder) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Start `tailscaled` på Linux/macOS                                         |
| `/api/tunnels/tailscale/login`        | `POST` | Begynd login flow; returnerer `authUrl` for at åbne i en browser          |
| `/api/tunnels/tailscale/enable`       | `POST` | Start tragten for API porten                                              |
| `/api/tunnels/tailscale/disable`      | `POST` | Stop tragten                                                              |

Alle Tailscale slutpunkter kræver administrationsgodkendelse (se `routeUtils.ts :: requireTailscaleAuth`).

Eksempel på aktivering:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Hvis Tragt ikke er aktiveret i administrationskonsollen, inkluderer svaret `funnelNotEnabled: true` plus en `enableUrl` til at åbne i en browser.

### Valgfri env vars

| Variabel        | Formål                                |
| --------------- | ------------------------------------- |
| `TAILSCALE_BIN` | Tilsidesæt den binære `tailscale` sti |

## Slutpunktsoversigt

| Slutpunkt                             | Metode | Legeme                              | Auth    |
| ------------------------------------- | ------ | ----------------------------------- | ------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | ledelse |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | ledelse |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | ledelse |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | ledelse |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | ledelse |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | ledelse |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | ledelse |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | ledelse |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | ledelse |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | ledelse |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | ledelse |

Der er ikke noget centralt `/api/settings/tunnels` -endepunkt — hver backend er uafhængig.

ngrok `POST` accepterer kun en `authToken` i kroppen fra loopback eller den private LAN; en fjernopkalder får `403` og aktiverer tunnelen med serverens `NGROK_AUTHTOKEN`.

## Overvejelser vedrørende OAuth-callback

Når du gør OmniRoute tilgængelig via en tunnel, skal dashboardet og OAuth-flows
opbygge callback-URL'er ud fra det **offentlige** værtsnavn og ikke `localhost`.
Ellers omdirigerer OAuth-udbyderen brugeren tilbage til en URL, som udbyderens
servere ikke kan nå, og handshaket mislykkes.

Redigeringer i dashboardet og lagring af indstillinger kræver ikke, at tunnelens
værtsnavn fastlåses i `NEXT_PUBLIC_BASE_URL`. Det godkendte dashboard sender
usikre forespørgsler med samme oprindelse og en sessionsbundet CSRF-token, så
midlertidige Cloudflare Quick Tunnel-værter stadig kan bruges til normal
administration via brugergrænsefladen efter login.

Indstil:

```bash
NEXT_PUBLIC_BASE_URL=https://<din-tunnelvært>
```

og genstart OmniRoute, før OAuth startes. For midlertidige Cloudflare Quick
Tunnels ændres URL'en efter hver genstart, så brug helst ngrok med et reserveret
domæne eller Tailscale Funnel til OAuth i produktion.

## Tilstand og overvågning

Dashboardet viser tunnelstatus under **Indstillinger → Tunneler**:

- Aktive backends og aktuel `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Den aktuelle offentlige URL og den afledte API-URL (`<publicUrl>/v1`).
- Den lokale destinations-URL, som tunnelen videresender til.
- Seneste fejlmeddelelse, hvis der er en.

Til programmatisk overvågning skal du forespørge de enkelte backends'
`GET`-endpoints. Det er tilladt at køre mere end én backend samtidigt;
OmniRoute sporer hver af dem uafhængigt.

## Fejlfinding

### "Cloudflared binær ikke fundet"

OmniRoute forsøger at installere automatisk ved første brug. Hvis installationen er blokeret (begrænset netværk, ingen GitHub adgang), download `cloudflared` manuelt fra
<https://github.com/cloudflare/cloudflared/releases> og sæt
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: authtoken påkrævet"

`phase: "needs_auth"` betyder, at der ikke blev fundet nogen godkendelse. Indstil `NGROK_AUTHTOKEN` i `.env`, konfigurer det via dashboardet, eller send `authToken` fra denne maskine eller dens lokale netværk i enable POST legemet.

### "tailscale: tragt ikke aktiveret"

Når aktiveringssvaret inkluderer `funnelNotEnabled: true`, er Funnel deaktiveret for dit tailnet. Åbn den returnerede `enableUrl` (eller funktionssiden for administrationskonsollen), og slå Funnel til.

### "Port 443 er allerede i brug af en anden Tailscale indgang"

Kør `tailscale serve status` for at se, hvad der bruger port 443. Flyt denne post til en anden port, eller sluk den, og aktiver derefter tragten igen.

### Tunnel URL ændringer bryder OAuth

Brug ngrok med et reserveret domæne eller Tailscale Funnel (begge stabile per node). Cloudflare Quick Tunnels er flygtige af design og anbefales ikke til langvarige OAuth tilbagekald.

### Tilladelse nægtet på Linux/macOS for Tailscale

`tailscaled` har brug for root. Angiv `sudoPassword` til det relevante POST slutpunkt, eller kør selv dæmonen (`sudo systemctl start tailscaled`).

## Se også

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — udgående proxy (1proxy, SOCKS5, HTTP) til
  udgående trafik.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — komplet liste over miljøvariabler, herunder
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternativer til tunneling for stabil
  offentlig hosting.
- Kilde: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
