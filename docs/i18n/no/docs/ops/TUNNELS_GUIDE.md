# Tunnels Guide (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Kilde til sannhet:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute kan eksponere sin lokale server (`http://localhost:20128`) for det offentlige internett via tre tunnel-backends. Dette er nyttig for:

- OAuth tilbakeringinger fra skyleverandører (Antigravity, Gemini, Cursor) som trenger en offentlig tilgjengelig omdirigering URL.
- Dele din lokale forekomst med lagkamerater uten å distribuere en VM.
- Testing av mobil, ekstern eller på tvers av nettverk.

Alle tre backends administreres i prosessen — OmniRoute starts/stops den underliggende binæren eller SDK fra dashbordet eller REST API. Ingen omvendt proxy eller systemd oppsett er nødvendig.

## Kort oversikt over bakendene

| Bakende                     | Varighet                                                         | Kostnad                | Oppsett                                                    |
| --------------------------- | ---------------------------------------------------------------- | ---------------------- | ---------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Midlertidig (URL-en endres ved hver omstart)                     | Gratis                 | Ingen — installerer `cloudflared` automatisk               |
| **ngrok**                   | Stabil når et betalt abonnement eller fast domene er konfigurert | Gratisnivå + betalt    | Krever ngrok-konto + authtoken                             |
| **Tailscale Funnel**        | Stabil per node i tailnettet ditt                                | Gratis for privat bruk | Krever installasjon av Tailscale + innlogging + Funnel-ACL |

Implementasjonene ligger i `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` og `src/lib/tailscaleTunnel.ts`. Alle tre returnerer et
likt utformet `status`-objekt med feltene `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` og `lastError`, slik at kontrollpanelet kan vise dem på samme måte.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` kjører `cloudflared` som en underordnet prosess. Den støtter
to moduser, valgt ut fra om en konfigurasjon for en navngitt tunnel er angitt:

- **Hurtigtunnel (standard).** Kjører `cloudflared tunnel --url
http://localhost:<apiPort>` og leser den tildelte `*.trycloudflare.com`-URL-en
  fra standard utdata. URL-ene er midlertidige og endres ved hver omstart.
- **Navngitt tunnel (valgfritt).** Når `CLOUDFLARED_CONFIG` peker til en lokalt administrert
  cloudflared-`config.yml`, kjører OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run`, noe som gir deg et **stabilt, navngitt vertsnavn**. Konfigurasjonen
  angir tunnelens UUID, `credentials-file` og `ingress`-ruting, så ingen
  `--url` sendes, og det kreves ikke noe token fra Zero Trust-kontrollpanelet. `run` leser
  legitimasjon fra konfigurasjonens absolutte `credentials-file`-bane — `cert.pem`
  er ikke nødvendig (den brukes bare til administrasjon av tunnelens livssyklus).

Viktig virkemåte:

- **Automatisk installasjon.** Ved første bruk laster OmniRoute ned den nyeste `cloudflared`-
  binærfilen fra de offisielle GitHub-utgivelsene (den administrerte installasjonen ligger under
  `DATA_DIR/cloudflared/`). SHA256 for den nedlastede ressursen verifiseres mot
  utgivelsesmanifestet før kjøring.
- **Prosessovervåking.** cloudflared-PID-en og den fastsatte URL-en lagres i
  `quick-tunnel-state.json`, slik at kontrollpanelet kan gjenoppta statusen etter innlastinger.

### Oppsett av navngitt tunnel (stabilt vertsnavn)

1. Opprett en lokalt administrert tunnel med cloudflared-CLI-et (én gang):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Opprett en `~/.cloudflared/config.yml` som ruter vertsnavnet ditt til OmniRoutes lokale
   API-port (standard er 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Pek OmniRoute til konfigurasjonen, og start tunnelen (på nytt):

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # valgfritt — overstyrer vertsnavnet OmniRoute rapporterer; ellers leses det fra
   # konfigurasjonens første ingress-regel:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Aktiver tunnelen på samme måte som en hurtigtunnel (REST / kontrollpanel / CLI
   nedenfor). En navngitt tunnel sender ikke ut noen offentlig URL som kan leses av, så beredskap oppdages
   fra cloudflareds registrerte kanttilkobling, og `publicUrl`/`apiUrl`
   rapporteres fra `CLOUDFLARED_HOSTNAME` (eller konfigurasjonens første ingress-vertsnavn).

### Aktiver / deaktiver via REST

Endepunktet bruker en `{action: "enable" | "disable"}`-tekst, ikke separate
`start`/`stop`-baner. Administrasjonsautentisering (administratorøkt eller API-nøkkel for administrator)
kreves.

```bash
# Aktiver
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Deaktiver
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Eller via kontrollpanelet: **Innstillinger → Tunneler → Cloudflare**.

### Valgfrie miljøvariabler

| Variabel                                             | Formål                                                                                                                                                                                                    |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Overstyrer banen til binærfilen. Hvis den er angitt og gyldig, bruker OmniRoute den i stedet for å laste ned.                                                                                             |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transportprotokoll (standard er `http2`; også `quic`, `auto`).                                                                                                                                            |
| `CLOUDFLARED_CONFIG`                                 | Banen til en lokalt administrert cloudflared-`config.yml`. Når den er angitt, kjører OmniRoute en **navngitt/vedvarende** tunnel (`tunnel --config <path> run`) i stedet for en hurtigtunnel.             |
| `CLOUDFLARED_HOSTNAME`                               | Overstyrer det rapporterte offentlige vertsnavnet for den navngitte tunnelen (f.eks. `ai.example.com`). Når den ikke er angitt, leses vertsnavnet fra den første `ingress`-oppføringen i konfigurasjonen. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` bruker**`@ngrok/ngrok` SDK** (i prosess, ingen CLI underprosess). Den opprinnelige modulen importeres dovent ved første start, slik at plattformer uten forhåndsbygde binærfiler ikke ødelegger appen ved oppstart.

### Forutsetninger

1. Registrer deg på <https://ngrok.com>.
2. Kopier autentiseringstokenet ditt fra ngrok dashbordet.
3. Gi det enten via:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, eller
   - Dashboard:** Innstillinger → Tunnels → ngrok** , eller
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, akseptert bare fra denne maskinen eller dens lokale nettverk (loopback eller privat LAN, aldri gjennom en omvendt proxy). Et eksternt dashbord aktiverer tunnelen med serverens `NGROK_AUTHTOKEN`.

Hvis ingen av dem er konfigurert, returnerer status `phase: "needs_auth"`.

### Aktiver / deaktiver via REST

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

Svaret inkluderer den tildelte `publicUrl` (f.eks. `https://abcd-1234.ngrok-free.app`). Egendefinerte domener, regioner og policyregler må konfigureres i ngrok dashbordet — OmniRoute selv videresender bare det lokale målet URL til SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orkestrerer systemet `tailscale` CLI for å eksponere den lokale API porten via** Trakt** (Tailscale sin utgang fra offentlig internett for servering). Den støtter hele livssyklusen: installer, logg på, demon start, aktiver, deaktiver.

Implementeringen påkaller `tailscale funnel --bg <port>` (bakgrunnsmodus). Den offentlige URL har formen `https://<machine>.<tailnet>.ts.net/`.

### Forutsetninger

1. Installer Tailscale (eller la OmniRoute gjøre det — se `install` endepunktet nedenfor).
2. Logg på (`tailscale login` eller via OmniRoute `login`-endepunkt).
3. Aktiver Funnel for tailnet i Tailscale administrasjonskonsollen:
   <https://login.tailscale.com/admin/settings/features>.

På Linux og macOS krever daemonen (`tailscaled`) `sudo` for å kontrollere. POST-endepunktene godtar et valgfritt `sudoPassword` felt som videresendes til OmniRoute MITM passordbuffer (`getCachedPassword` / `setCachedPassword`) så lenge samtalen varer. Windows bruker standard tjenesteinstallasjon på `C:\Program Files\Tailscale\tailscale.exe`.

### Hva Aktiver og Stopp endring

OmniRoute administrerer én oppføring i Tailscale: `/` på port 443, og peker på sin egen API port.

**Aktiver** åpner den oppføringen. Når port 443 allerede er i bruk av en annen Tailscale oppføring, eller når gjeldende oppføringer ikke kan leses, svarer den `409` med årsaken og endrer ingenting.

**Stoppe** lukker den oppføringen, og leser deretter oppføringene på nytt for å bekrefte den. Hvis det ikke kan bekreftes, svarer den `500`, tunnelen forblir merket som aktivert, og du kan sjekke tilstanden med `tailscale funnel status`. Svaret har to felt til:

| Felt     | Verdi            | Betydning                                                                   |
| -------- | ---------------- | --------------------------------------------------------------------------- |
| `funnel` | `closed`         | Trakten er stengt                                                           |
| `funnel` | `closed_port`    | Trakten er stengt, og trakten er nå av for hele port 443                    |
| `funnel` | `open_elsewhere` | OmniRoute oppføring er stengt, men en annen holder port 443 åpen            |
| `daemon` | `stopped`        | OmniRoute hadde startet `tailscaled`, og det ble slutt                      |
| `daemon` | `not_ours`       | OmniRoute startet ikke `tailscaled`, så den fortsetter å kjøre              |
| `daemon` | `needs_password` | OmniRoute startet `tailscaled`, men trenger `sudoPassword` for å stoppe den |
| `daemon` | `unverified`     | Det er ikke sikkert at OmniRoute startet `tailscaled`, eller at det sluttet |
| `daemon` | `kept_in_use`    | OmniRoute startet `tailscaled`, men noe annet serveres gjennom den          |

På Windows er Tailscale en tjeneste for hele maskinen og OmniRoute stopper den aldri.

### REST-endepunkter

Tailscale har en rikere overflate enn de andre backends fordi installasjon, pålogging, daemon og tunnel er separate bekymringer.

| Endepunkt                             | Metode | Hensikt                                                                 |
| ------------------------------------- | ------ | ----------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Aggregert tunnelstatus (`phase`, `tunnelUrl`, `apiUrl`, etc.)           |
| `/api/tunnels/tailscale/check`        | `GET`  | Kontroll på lavere nivå: installert? logget på? demon kjører?           |
| `/api/tunnels/tailscale/install`      | `POST` | Installer Tailscale (SSE-streamede fremdriftshendelser) — Linux/macOS   |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Start `tailscaled` på Linux/macOS                                       |
| `/api/tunnels/tailscale/login`        | `POST` | Begynn påloggingsflyten; returnerer `authUrl` for å åpne i en nettleser |
| `/api/tunnels/tailscale/enable`       | `POST` | Start trakten for API porten                                            |
| `/api/tunnels/tailscale/disable`      | `POST` | Stopp trakten                                                           |

Alle Tailscale endepunkter krever administrasjonsgodkjenning (se `routeUtils.ts :: requireTailscaleAuth`).

Eksempel på aktivering:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Hvis Trakt ikke er aktivert i administrasjonskonsollen, inkluderer svaret `funnelNotEnabled: true` pluss en `enableUrl` for å åpne i en nettleser.

### Valgfri env vars

| Variabel        | Hensikt                               |
| --------------- | ------------------------------------- |
| `TAILSCALE_BIN` | Overstyr den binære `tailscale` banen |

## Endepunktsammendrag

| Endepunkt                             | Metode | Kropp                               | Auth    |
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

Det er ikke noe sentralt `/api/settings/tunnels` -endepunkt — hver backend er uavhengig.

ngrok `POST` aksepterer en `authToken` i kroppen bare fra loopback eller den private LAN; en ekstern oppringer får `403` og aktiverer tunnelen med serverens `NGROK_AUTHTOKEN`.

## Hensyn ved OAuth-tilbakekall

Når du eksponerer OmniRoute gjennom en tunnel, må kontrollpanelet og OAuth-flytene
bygge tilbakekallings-URL-er basert på det **offentlige** vertsnavnet, ikke
`localhost`. Ellers omdirigerer OAuth-leverandøren brukeren tilbake til en URL
som serverne deres ikke kan nå, og håndtrykket mislykkes.

Endringer i kontrollpanelet og lagring av innstillinger krever ikke at tunnelens
vertsnavn låses i `NEXT_PUBLIC_BASE_URL`. Det autentiserte kontrollpanelet sender
usikre forespørsler med samme opprinnelse ved hjelp av et øktbundet CSRF-token,
slik at midlertidige Cloudflare Quick Tunnel-verter fortsatt kan brukes til
vanlig administrasjon i brukergrensesnittet etter innlogging.

Angi:

```bash
NEXT_PUBLIC_BASE_URL=https://<din-tunnelvert>
```

og start OmniRoute på nytt før du starter OAuth. For midlertidige Cloudflare
Quick Tunnels endres URL-en etter hver omstart, så bruk helst ngrok med et
reservert domene eller Tailscale Funnel for OAuth i produksjon.

## Tilstand og overvåking

Kontrollpanelet viser tunnelstatus under **Innstillinger → Tunneler**:

- Aktive backender og gjeldende `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Gjeldende offentlig URL og den avledede API-URL-en (`<publicUrl>/v1`).
- Den lokale mål-URL-en som tunnelen videresender til.
- Siste feilmelding, hvis noen.

For programmatisk overvåking kan du regelmessig spørre de backend-spesifikke
`GET`-endepunktene. Det er tillatt å kjøre mer enn én backend samtidig;
OmniRoute sporer hver av dem uavhengig.

## Feilsøking

### "Cloudflared binær ikke funnet"

OmniRoute forsøker å automatisk installere ved første gangs bruk. Hvis installasjonen er blokkert (begrenset nettverk, ingen GitHub tilgang), last ned `cloudflared` manuelt fra
<https://github.com/cloudflare/cloudflared/releases> og sett
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: authtoken kreves"

`phase: "needs_auth"` betyr at ingen authtoken ble funnet. Sett `NGROK_AUTHTOKEN` i `.env`, konfigurer den via dashbordet, eller send `authToken` fra denne maskinen eller dens lokale nettverk i enable POST kroppen.

### "tailscale: trakt ikke aktivert"

Når aktiveringssvaret inkluderer `funnelNotEnabled: true`, er Trakt deaktivert for halenettet ditt. Åpne den returnerte `enableUrl` (eller funksjonssiden for administrasjonskonsollen) og slå på trakt.

### "Port 443 er allerede i bruk av en annen Tailscale oppføring"

Kjør `tailscale serve status` for å se hva som bruker port 443. Flytt den oppføringen til en annen port eller slå den av, og aktiver deretter trakten igjen.

### Tunnel URL endringer bryter OAuth

Bruk ngrok med et reservert domene eller Tailscale Funnel (begge stabile per node). Cloudflare Quick Tunnels er flyktige av design og anbefales ikke for langvarige OAuth tilbakeringinger.

### Tillatelse nektet på Linux/macOS for Tailscale

`tailscaled` trenger root. Gi `sudoPassword` til det relevante POST endepunktet, eller kjør daemonen selv (`sudo systemctl start tailscaled`).

## Se også

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — utgående proxy (1proxy, SOCKS5, HTTP) for
  utgående trafikk.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — fullstendig liste over miljøvariabler, inkludert
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternativer til tunneler for stabil
  offentlig hosting.
- Kilde: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
