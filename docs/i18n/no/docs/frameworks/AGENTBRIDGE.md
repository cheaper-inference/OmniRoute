# AgentBridge (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge er OmniRoute sin MITM (Man-in-the-Middle) proxy. Den avskjærer HTTPS trafikk fra IDE AI agenter, registrerer den i Traffic Inspector og sender forespørslene som har en modellkartlegging gjennom OmniRoute rutingmotor. Modellkartlegging fungerer for Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code og Open Code. For Kiro avskjærer AgentBridge bare `api.anthropic.com`, ikke vertene som Kiro publiserer. Cursor og Zed er kun fangst, og Trae er fortsatt under etterforskning. §4 har detaljene for hver agent.

**Dashboardplassering:** `/dashboard/tools/agent-bridge`** Sidefeltgruppe:** Verktøy (etter Cloud Agents)** Se også:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — overvåker all avlyttet trafikk i sanntid; `docs/security/MITM-TPROXY-DECRYPT.md` (git; ikke kompilert i `/docs`) — Linux TPROXY transparent-dekrypteringsmodus drevet av `/api/tools/agent-bridge/tproxy`-ruten.

---

## §1 Oversikt

### Hva er AgentBridge?

Når en IDE agent (f.eks. GitHub Copilot, Cursor, Claude Code) foretar et API-anrop, kobles den direkte til oppstrøms AI leverandøren (OpenAI, Anthropic, etc.). AgentBridge avskjærer den forbindelsen transparent på TLS nivået — uten å kreve noen agentkonfigurasjonsendring. En forespørsel hvis modell har en lagret tilordning går til OmniRoute; enhver annen forespørsel fortsetter til den opprinnelige leverandøren uendret.

Dette betyr at du kan:

- **Omdiriger en agent til en annen leverandør** (for agentene som støtter kartlegging, se §4): Copilot ber om en OpenAI modell? Send det til Anthropic Claude, Gemini, eller en av OmniRoute 590-leverandører.
- **Bruk modellkartlegginger** : `gemini-3-flash` → `claude-sonnet-4.7`, uten å endre agent.
- **Observer all agenttrafikk** : hver avlyttet forespørsel publiseres til [Trafikkinspektøren](./TRAFFIC_INSPECTOR.md).
- **Bruk OmniRoute resilience** : combo ruting, effektbrytere, fallbacks og kostnadssporingsarbeid for de kartlagte forespørslene også.

### Posisjonering vs. markedet

| Trekk                   | 9 ruteren | anti-api | llm-interceptor | **OmniRoute AgentBridge** |
| ----------------------- | :-------: | :------: | :-------------: | :-----------------------: |
| Antigravity             |     ✓     |    ✓     |        —        |             ✓             |
| GitHub Copilot          |     ✓     |    ✓     |        —        |             ✓             |
| Kiro (AWS)              |     ✓     |    ✓     |        —        |     Begrenset (se §4)     |
| OpenAI Codex            |     —     |    ✓     |        —        |             ✓             |
| Cursor IDE              |     ✓     |    ✓     |        —        |        Bare fangst        |
| Zed Industries          |     —     |    ✓     |        —        |        Bare fangst        |
| Claude Code             |     —     |    —     |        ✓        |             ✓             |
| Åpne kode               |     —     |    —     |        ✓        |             ✓             |
| Trae                    |     —     |    —     |        —        |       🔍 undersøker       |
| Dashboard UI            |     ✓     |    ✗     |        ✗        |             ✓             |
| Trafikkinspektør        |     ✗     |    ✗     |        ✓        |             ✓             |
| OmniRoute ruting        |     ✗     |    ✗     |        ✗        |             ✓             |
| Modellkartlegging UI    |     ✗     |    ✗     |        ✗        |             ✓             |
| Bypass liste            |     ✗     |    ✗     |        ✓        |             ✓             |
| Oppstrøms CA sertifikat |     ✗     |    ✗     |        ✓        |             ✓             |

---

## §2 Arkitektur

### 2.1 Komponentoversikt

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 MITM server (`src/mitm/server.cjs`)

Kjerne MITM serveren kjører som en Node.js CJS underordnet prosess (for å unngå å omskrive den eksisterende CJS-kodebasen). Den:

- Lytter på port 443 (krever privilegium eller `authbind`/`setcap`)
- Mottar CONNECT tunneler fra OS (via `/etc/hosts` DNS omdirigering)
- Genererer per-SNI TLS-sertifikater signert av AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Løser målagenten ved Host-header via `targets/index.ts` registeret
- Sendes til TypeScript-behandlerlaget via HTTP til `http://127.0.0.1:20128`

`TARGET_HOSTS` lastes fra `DATA_DIR/mitm/targets.json` (skrevet av `targets/index.ts` ved oppstart), og tillater dynamiske oppdateringer uten å starte CJS serveren på nytt.

> **Root-CA-modell (#6684).** Per-SNI-sert-signert-av-en-CA-beskrivelsen ovenfor er den vedvarende rot-CA-modellen lagt til i #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, gjenbruk av CA/leaf kryptoen som allerede er bevist for TPROXY i `src/mitm/tproxy/dynamicCert.ts`) — den erstatter det eldre enkelt `server.crt` selvsignerte bladet (`src/mitm/cert/generate.ts`, som fortsatt er en anti-gravity-vert på `server.key` ) indikerer.** Migrasjonsatferd** : en ny installasjon (ingen tidligere `server.crt`) henter root-CA-modellen automatisk; en installasjon som allerede stolte på det gamle statiske bladet fortsetter å bruke det til operatøren setter `MITM_ROOT_CA_ENABLED=true` og starter broen på nytt (`src/mitm/cert/migration.ts` er den rene beslutningsfunksjonen — en pålitelig MITM CA som kan signere et blad for** noen** vert er vesentlig kraftigere enn det gamle fast-SAN-bladet, så bryteren er aldri stille for en allerede klarert installasjon). CA sertifikatet installerer i den samme `omniroute-mitm.crt` trust-store-sporet som det gamle bladet brukte (`cert/install.ts::installCaCert`) — ingen dual-trust-opprydding nødvendig.

### 2.3 Håndterbase (`src/mitm/handlers/base.ts`)

Alle agentbehandlere utvider `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Hver behandler kaller `hookBufferStart()` før proxying og `hookBufferUpdate()` når fullført. Disse skyver `InterceptedRequest` oppføringer inn i `globalTrafficBuffer` (se [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Målregister (`src/mitm/targets/`)

Hver agent har en deklarativ målfil:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

Registeret (`targets/index.ts`) eksporterer `ALL_TARGETS` og sender ut `DATA_DIR/mitm/targets.json` ved oppstart.

### 2.5 Passthrough og bypass-liste (`src/mitm/passthrough.ts`)

**Bypass liste** (merket først, med forrang over måltreff):

- Standardmønstre: bankverter, `.gov.`, OAuth/SSO leverandører (Okta, Auth0), etc.
- Brukermønstre: lagret i DB tabellen `agent_bridge_bypass`
- Omgåtte verter mottar en gjennomsiktig TCP-tunnel — TLS er** aldri dekryptert**

**Passthrough standard** (ingen måltreff og ikke i bypass):

- Mottar også en TCP tunnel — tilkoblinger er aldri brutt
- Hindrer AgentBridge fra å forstyrre generell system HTTPS-trafikk

Ruting forrang:

```
bypass list → target match → passthrough
```

### 2.6 Oppstrøms CA sertifikat (`src/mitm/upstreamTrust.ts`)

For bedriftsnettverksmiljøer med en tilpasset CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Når den er angitt, konfigurerer `undici` globale dispatcher med det ekstra CA sertifikatet, slik at AgentBridge kan nå oppstrømsleverandører gjennom bedriftens TLS termineringsfullmakter.

### 2.7 Hemmelig maskering (`src/mitm/maskSecrets.ts`)

Den uavhengige renromsskanneren brukes på forespørselstekster og påloggingsoverskrifter** før** de går inn i Traffic Inspector-bufferen eller en hvilken som helst logg. Den utfører en enkelt lineær pass:

- `sk-` / `ak-` / `pk-` prefiks tokens (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` legitimasjon, med forrang for hele token
- Generiske lange ugjennomsiktige tokens (≥ 40 tegn), inkludert prikkede og polstrede former

`sanitizeHeaders()` små bokstaver i beholdte navn, kombinerer matriseverdier deterministisk, dropper den delte hop-by-hop/framing avvisningslisten (inkludert proxy-autentisering), redigerer `cookie` og `set-cookie` fullstendig, og delegerer legitimasjonsverdier til skanneren.

---

## §3 Oppsett

### 3.1 Start/stop MITM serveren

Bruk AgentBridge serverkortet på `/dashboard/tools/agent-bridge`:

| Handling             | Beskrivelse                                                                                                                                                                                                                                                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Start server         | Lagrer `src/mitm/server.cjs` på port 443. Under root-CA-modellen oppretter den `ca.crt` ved første start og stoler på det aktive sertifikatet når et sudo-passord er tilgjengelig                                                                                                                                                                                   |
| Stopp server         | Slår grasiøst ned barneprosessen                                                                                                                                                                                                                                                                                                                                    |
| Start server på nytt | Stopp + start (henter målendringer og et regenerert sertifikat)                                                                                                                                                                                                                                                                                                     |
| Trust Cert           | Installerer det aktive sertifikatet i OS trust store: `DATA_DIR/mitm/ca.crt` under root-CA-modellen, `DATA_DIR/mitm/server.crt` på en eldre bladinstallasjon                                                                                                                                                                                                        |
| Last ned sertifikat  | Laster ned det aktive sertifikatet for manuell installasjon (`omniroute-mitm-ca.crt` = `ca.crt`, eller `omniroute-mitm.crt` = `server.crt` på en eldre-bladinstallasjon)                                                                                                                                                                                            |
| Regenerer sertifikat | Endre aldri sertifiseringsmodellen. Eldre-bladinstallasjon: lager en ny `server.crt`/`server.key` (start serveren på nytt for å betjene den). Root-CA-modell: roterer `ca.crt`/`ca.key`, nektet mens serveren kjører; en pålitelig gammel CA er ikke klarert først (trenger sudo-passordet), eller rotasjonen avbrytes. Kunder må stole på den nye CA igjen etterpå |

### 3.2 Stol på sertifikatet

AgentBridge CA sertifikatet må være klarert av OS før IDEs godtar MITM tilkoblingen.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (nøkkelring):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Eller bruk "Trust Cert"-knappen i dashbordet (kjører den riktige kommandoen for din OS, med sudo-prompt om nødvendig).

#### Elektronbasert IDEs ignorer OS trust store (`NODE_EXTRA_CA_CERTS`)

Spesielt noen IDEs —**Antigravity IDE** , og andre Electron / VS-kodeavledede apper — samler sin egen Node.js kjøretid som** konsulterer ikke OS trust store** for utgående `fetch` /HTTPS. Å stole på CA på OS/NSS-nivå er nok for IDE-ens innfødte** backend** (f.eks. en Go-språkserver som bruker OS CA pakken. Den i Antigravity 2.25.0 på macOS ble rapportert å avvise en OS-klarert CA, se Kjente begrensninger i §5), men**Electron frontend** vil fortsatt mislykkes TLS — den dukker opp ettersom appen blir _logget ut_ eller viser en _"tilkoblingsfeil"_ selv om MITM-loggen viser backends bootstrap-kall som returnerer `200`. Det kreves to trinn, og begge har betydning:

1. Pek kjøretiden på CA eksplisitt:

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Start IDE fra det skallet.** Å starte den fra skrivebordsikonet / Dock / Start-menyen gjør det** ikke** arve skalleksporter, og `~/.config/environment.d/*.conf` gjelder kun etter en ny grafisk pålogging. Fullstendig avslutte IDE first — Electron singleton-lås betyr at en ny lansering bare fokuserer den eksisterende prosessen og det nye miljøet ignoreres.

OS-trust + NSS trinnet ovenfor er fortsatt nødvendig (Chromium-nettverksstabelen som brukes av noen auth-flyter, leser NSS-lageret per bruker, og har sine egne statiske pinner for `*.googleapis.com` som en lokalt pålitelig CA overstyrer). `NODE_EXTRA_CA_CERTS` dekker Node `fetch`-banen på toppen av den.

### 3.3 DNS-ruting

For hver agent du vil avskjære, må dens API vert(er) løses til `127.0.0.1`. AgentBridge administrerer `/etc/hosts`-oppføringer automatisk når du bytter DNS for en agent i oppsettveiviseren.

Eksempel `/etc/hosts` oppføringer for GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Modellkartlegging

Bruk modelltilordningstabellen i hvert agentkort for å definere kilde →-måltilordninger:

| Kildemodell (native agent) | Målmodell (OmniRoute) |
| -------------------------- | --------------------- |
| `gpt-4o`                   | `claude-sonnet-4.7`   |
| `*` (jokertegn)            | `claude-haiku-4.7`    |

Wildcard `*` kartlegger enhver ukjent modell til det angitte målet. Vedvarte i `agent_bridge_mappings` tabellen.

Proxyen bruker kun tilordninger til banene oppført i `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), sammenlignet med hele stier. Antigravity er unntaket: enhver bane som inneholder `:generateContent` eller `:streamGenerateContent` treff. Enhver annen forespørsel går til agentens egen leverandør uendret. Agenter merket** Bare fangst** i §4 har ingen slik bane: deres forespørsler vises i Trafikkinspektøren, men en kartlegging har ingen innvirkning på dem.

For Antigravity har en tilordning som er lagret her forrang over den som CLI-kodesiden eller modellsynkroniseringen lagrer for den samme modellen, og en `*` som er lagret her over noen av deres. Resonnementinnsatsen som er angitt på CLI kodesiden gjelder fortsatt, inntil tilordningene til Antigravity kortet er lagret igjen.

> **Tips — oppdag agentens virkelige modell IDs.** En IDE kan sende modellnavn som skiller seg fra UI etikettene og som endres mellom hovedversjoner. For eksempel**Antigravity 2** sender `gemini-3.1-pro-low`, `gemini-pro-agent` og `gemini-3.1-flash-lite` over ledningen — ikke `gemini-2.5-pro` vist i eldre dokumenter. Send en chat uten samsvarende kartlegging på plass: MITM logger den eksakte innkommende `model:` og sender forespørselen gjennom. Kartlegg den bokstavelige verdien, så blir neste forespørsel fanget opp og rutet til målet ditt.

### 3.5 Risikovarsel

AgentBridge fanger opp legitimasjon (OAuth tokens, API nøkler) som IDE bruker for å autentisere med oppstrømsleverandører. Disse er** maskert før logging** (se §2.7), men er synlige for OmniRoute sitt MITM lag. Første aktivering av hver agent viser en avvisbar risikovarsel.

### 3.6 Vedlikehold og diagnostikk

Dashbordet viser en** Vedlikehold og diagnostikk** kort (`AgentBridgeMaintenanceCard`, i `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) som viser operative MITM ruter som tidligere ikke hadde UI. Undertittelen: _"Test selv fangstrørledningen, angre systemtilstanden som er igjen, og flytt oppsettet ditt mellom maskiner."_ Kortklientens hjelpere bor i `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Knapp                | Rute                                   | Hva den gjør                                                                                                                                                                                        |
| -------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnostisere**    | `GET /api/tools/agent-bridge/diagnose` | Kjører capture-pipeline-selvtesten og viser en per-sjekk-rapport (✓/✗ + utbedringstips).                                                                                                            |
| **Reparere**         | `POST /api/tools/agent-bridge/repair`  | Angrer foreldreløs MITM-systemtilstand (DNS spoof-oppføringer, root CA, systemproxy) etterlatt etter et krasj eller SIGKILL. Idempotent — rapporterer "Ingenting å reparere" når tilstanden er ren. |
| **Fjern CA**         | `DELETE /api/tools/agent-bridge/cert`  | Avviser og fjerner MITM roten CA fra OS-tillitlageret (eksplisitt, idempotent). Vises bare når CA for øyeblikket er klarert; krever en innebygd "Fjern CA?" bekreftelse.                            |
| **Eksporter konfig** | `GET /api/tools/agent-bridge/config`   | Laster ned den bærbare konfigurasjonen JSON (se §3.7).                                                                                                                                              |
| **Importer konfig**  | `POST /api/tools/agent-bridge/config`  | Laster opp en tidligere eksportert konfig JSON (se §3.7).                                                                                                                                           |

Hvert agentkort har også sitt eget** Gjenopprett standard** knapp (`POST /api/tools/agent-bridge/agents/{id}/reset`) — et ett-klikk, per-agent angre som fjerner forfalskning av bare agentens verter, sletter dens lagrede modelltilordninger og tilbakestiller dens `dns_enabled`/`setup_completed`-tilstand, slik at IDE snakker med den virkelige oppstrøms igjen når den er fullstendig omstartet. Det gjør det** ikke** berør den delte MITM serveren eller root- CA (andre agenter kan fortsatt være avhengige av dem) — de forblir tilgjengelige via serverkortet og** Fjern CA** handling ovenfor. På Windows kjører den også best-effort `ipconfig /flushdns`, siden Windows DNS klienten cacher vertsfiloppføringer og ikke vil slippe en nettopp fjernet forfalskning ellers.

**Diagnostikksjekker** (`summarizeDiagnostics()` i `src/mitm/inspector/diagnostics.ts`). Ruten kjører den effektive sonden for hver og mater boolerne inn i den rene summerer; en enkelt `healthy` dom pluss et hint per feil returneres:

| Sjekk navn         | Hva den bekrefter                                       | Hint om fiasko                                                                                                               |
| ------------------ | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | MITM-serverprosessen er aktiv                           | " MITM serveren kjører ikke. Start den fra AgentBridge fanen."                                                               |
| `server-reachable` | MITM serveren godtar tilkoblinger på porten (TCP sonde) | " MITM serveren godtar ikke tilkoblinger på porten sin. Sjekk at porten er ledig og at du har rettigheter til å binde den."  |
| `cert-exists`      | MITM sertifikatet er generert på disken                 | "Ingen MITM sertifikat er generert ennå. Generer et fra AgentBridge fanen."                                                  |
| `cert-trusted`     | MITM-roten CA er i OS trust-butikken                    | " MITM roten CA er ikke klarert av OS lageret, så TLS avskjæring vil mislykkes. Stol på sertifikatet fra AgentBridge-fanen." |
| `dns-configured`   | Målvertsnavn er forfalsket i `/etc/hosts`               | "Målvertsnavn er ikke forfalsket i /etc/hosts, så trafikk når aldri proxyen. Aktiver DNS for agenten(e) du vil fange."       |

**Banner for foreldreløse stater:** når siden oppdager tilstand etterlatt av et krasj (DNS spoof / CA / system proxy), viser kortet et gult banner — _"En forrige økt etterlot systemtilstand bak (DNS spoof, CA eller system proxy). Kjør Repair for å rydde opp."_ — og fremhever** Reparere** knapp. `Repair` er applikasjonslagsanalogen til ProxyBridge `--cleanup` flagg (den delegerer til `repairMitm()` i `src/mitm/manager.ts`).

> MITM-roten CA holdes installert på tvers av stop/start for å unngå gjentatte sudo-meldinger (samme virkemåte som mitmproxy/Charles), så å fjerne den er en eksplisitt** Fjern CA** handling i stedet for noe som skjer automatisk ved stopp.

### 3.7 Bærbar konfig import/export

AgentBridge kan serialisere** operatørjusterbar** tilstand til en versjonert JSON blob slik at et oppsett kan replikeres på tvers av maskiner. Serializeren er `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), validert av `AgentBridgeConfigSchema`.

Eksporten inkluderer nøyaktig tre deler (innebygde standarder er med vilje**NOT** eksportert, slik at import aldri dupliserer eller bekjemper dem):

| Felt             | Kilde                                                         | Notater                                                                   |
| ---------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `bypassPatterns` | brukerdefinerte bypass-mønstre (`agent_bridge_bypass`)        | standard bank/gov/okta mønstre er ekskludert                              |
| `customHosts`    | Trafikkinspektør tilpassede verter (`inspector_custom_hosts`) | hver: `{ host, kind: "llm"\|"app"\|"custom", label? }`                    |
| `agentMappings`  | modelltilordninger per agent (`agent_bridge_mappings`)        | `{ [agentId]: [{ source, target }] }` for hver agent som har tilordninger |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Importatferd** (`POST /api/tools/agent-bridge/config`): omgå mønstre og tilordninger per agent** erstatte engros** ; tilpassede verter legges til** idempotent** (`INSERT OR IGNORE`). En fil som kartlegger den samme modellen mer enn én gang for én agent blir avvist med `400`, og ingenting lagres. Svaret rapporterer hvor mange av hver som ble brukt:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Hva er**NOT** i konfigurasjonen: server kjørestatus, sertbaner, per-agent DNS tilstand, oppstrøms CA bane og TPROXY innstillinger — disse er host/runtime tilstand, ikke bærbare preferanser.

---

## §4 Referanse per agent

| #   | Agent              | Status          | Verter avlyttet                                                    | Modellkartlegging gjelder for                                                  | Auth type        |
| --- | ------------------ | --------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ---------------- |
| 1   | **Antigravity**    | ✅ støttes      | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                   | Firebase OAuth   |
| 2   | **Kiro (AWS)**     | Begrenset (1)   | `api.anthropic.com`                                                | `/v1/messages`                                                                 | AWS SigV4        |
| 3   | **GitHub Copilot** | ✅ støttes      | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                              | GitHub OAuth     |
| 4   | **OpenAI Codex**   | ✅ støttes (2)  | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`          | OpenAI nøkkel    |
| 5   | **Cursor IDE**     | Bare ta opp (3) | `api2.cursor.sh`                                                   | —                                                                              | Cursor OAuth     |
| 6   | **Zed Industries** | Bare ta opp (4) | `api.zed.dev`                                                      | —                                                                              | Zed OAuth        |
| 7   | **Claude Code**    | ✅ støttes (1)  | `api.anthropic.com` (opt-in)                                       | `/v1/messages`                                                                 | Anthropic nøkkel |
| 8   | **Åpne kode**      | ✅ støttes      | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` under `/zen/v1` og `/zen/go/v1` | API nøkkel       |
| 9   | **Trae**           | 🔍 undersøker   | TBD — se §8                                                        | —                                                                              | TBD              |
| 10  | **GHE Copilot**    | ✅ støttes (5)  | vertene for GHE Copilot tilkoblingen din                           | samme stier som GitHub Copilot                                                 | GitHub OAuth     |

Kartleggingskolonnen ble sjekket ved å sende hver sti gjennom proxyen med falske servere, ikke med agentenes egne applikasjoner.

1. Kiro og Claude Code deler `api.anthropic.com`. En forespørsel hvis `User-Agent` starter med `claude-cli/` eller `claude-code/` tilhører Claude Code; enhver annen forespørsel til den verten tilhører Kiro. Mens Claude Code kortet ikke har noen tilordning med et mål, bruker Claude Code tilordningene til Kiro kortet, så å stoppe dem for Claude Code krever å fjerne begge kortene. Kiro egen [brannmurdokumentasjon](https://kiro.dev/docs/privacy-and-security/firewalls/) viser ikke `api.anthropic.com`; den viser `runtime.<region>.kiro.dev` og `q.<region>.amazonaws.com`, som AgentBridge ikke avskjærer.
2. HTTP-forespørsler. Codex prøver en WebSocket først; proxyen nekter det med `426`, og Codex bruker deretter HTTP for økten (les i kilden til Codex 0.180.0). En zstd-kropp som utvider seg utover 16 MiB er ikke kartlagt.
3. Cursor IDE snakker med `api2.cursor.sh` over Connect/gRPC protobuf, som proxyen ikke leser.
4. OmniRoute egen Zed leverandør kaller `cloud.zed.dev`, som AgentBridge ikke fanger opp.
5. **Start DNS** legger ikke til disse vertene i `/etc/hosts`, fordi agenten ikke har noen fast vert. Legg til oppføringene selv.

### Trinn for oppsettveiviseren (per agent)

Hvert agentkort har en 3-trinns oppsettveiviser:

1. **Bekreft forutsetninger** — Server kjører? Sertifikat klarert? IDE installert (automatisk oppdaget)?
2. **Aktiver DNS** — Legger til `/etc/hosts` oppføringer (krever sudo). Viser nøyaktig hvilke linjer som skal legges til.
3. **Kartmodeller** — Valgfri modellkartleggingstabell. Jokertegn godtas.

### Agentdeteksjon

For agenter 1–8 forsøker AgentBridge å automatisk oppdage IDE installasjon:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Deteksjon bruker OS-spesifikke stier og binære kontroller (f.eks. `code --list-extensions | grep github.copilot` for Copilot, `~/.config/antigravity/` for Antigravity).

---

## §5 Sikkerhet

### Harde regler brukt

| Regel                             | Søknad                                                                                   |
| --------------------------------- | ---------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Alle behandlerfeil renses før respons eller bufferinngang                                |
| **#13** Skallomsluttende          | `/etc/hosts`-redigeringer bruker `env` alternativet — ingen strenginterpolering av stier |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` er LOCAL_ONLY + SPAWN_CAPABLE — loopback håndhevet før auth   |

### Omgå liste for sensitive verter

Bypass-listen sikrer at finansinstitusjoner, OAuth/SSO leverandører og andre sensitive verter er det** aldri dekryptert** . Deres TLS trafikk går gjennom som en gjennomsiktig TCP tunnel — OmniRoute ser aldri klarteksten.

Standard bypass-mønstre inkluderer:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Apple-systemtjenester)

Brukertillagte bypass-mønstre lagres i `agent_bridge_bypass` tabellen og har forrang over alt.

### Hemmelig maskering

`maskSecrets()` fra `src/mitm/maskSecrets.ts` brukes:

- På hver forespørsel body før `TrafficBuffer.push()`
- På hver overskrift før logging eller kringkasting

Mønstre: `sk-`/`ak-`/`pk-` prefiks tokens, `Bearer` tokens og generiske tokens ≥ 40 tegn.

### Oppstrøms CA sertifikat

Når `AGENTBRIDGE_UPSTREAM_CA_CERT` er satt, leses filen ved oppstart. Hvis banen finnes, men filen er uleselig, logger AgentBridge en klar feil og nekter å starte (hindrer stille TLS feil i bedriftsmiljøer).

### Kjente begrensninger

- **Port 443 krever privilegium** : På Linux trenger AgentBridge `setcap 'cap_net_bind_service=+ep'` på node-binæren, eller kjøres via `authbind`. Installasjonsveiviseren viser OS-spesifikke instruksjoner.
- **IDE omstart kreves** : Etter DNS omdirigering må IDE startes på nytt for at den nye vertsoppløsningen skal tre i kraft.
- **Hardkodede OAuth-tokens** : Noen agenter (Kiro, Antigravity) lagrer OAuth refresh-tokens lokalt. Disse er gjennomsiktige for AgentBridge — den ser bærer-tokenet i hver forespørsel, som maskeres før logging.
- **Electron-grensesnitt trenger `NODE_EXTRA_CA_CERTS`** : IDEs hvis frontend kjører på en buntet Node/Electron-kjøretid ignorerer OS/NSS trust-lageret og må startes fra et skall med `NODE_EXTRA_CA_CERTS` sett (se §3.2). Symptom ved manglende: IDE backend autentiserer (MITM viser `200` s), men UI forblir logget ut.
- **Antigravity 2.25.0 på macOS: språkserveren godtar ikke broen CA** : i en rapport om Antigravity 2.25.0 (#18016), mislykkes Go `language_server` med `x509: certificate signed by unknown authority` mens `security verify-cert` og `curl` godtar brosertifikatet på samme maskin. Binæren har en innebygd Google rotliste og har ikke noe flagg for egendefinerte røtter. Strengene dens navngir et `ca_cert_path` felt, men ingenting ble funnet som setter det. Ingen støttet måte å få bygget til å akseptere broen CA er kjent, så AgentBridge kan ikke avskjære den. Andre Antigravity versjoner og andre plattformer ble ikke sjekket.
- **En kartlegging kan ikke målrettes mot en leverandør som OmniRoute når til agentens egen vert** : for eksempel Codex tilordnet en `codex/` modell (`chatgpt.com`), når OmniRoute kjører på maskinen hvis DNS er omdirigert. OmniRoute egen forespørsel kommer deretter tilbake til proxyen. Det feiler på sertifikatet. Hvis OmniRoute ble startet med `NODE_EXTRA_CA_CERTS` som peker på broen CA, går forespørselen gjennom, eller gjentas uten slutt når modellen som OmniRoute ber om også er kartlagt. Kart til en leverandør hos en annen vert.
- **Flere installasjoner av samme IDE er uavhengige** : en systeminstallasjon (f.eks. `/usr/share/antigravity/antigravity`) og en brukerlokal "Full" installasjon (f.eks. `~/AntigravityIDE_Full/antigravity-ide`) er separate prosesser med sine egne kjøretider. — må hver relanseres med CA injisert. Identifiser hvilken som kjører med sin binære bane før relansering.
- **Identiteten angis av agentens systemledetekst, ikke den rutede modellen** : når du tilordner en agents modell på nytt til en annen leverandør, hevder svaret fortsatt agentens opprinnelige identitet (f.eks. Antigravity svarer "Jeg er drevet av Gemini") fordi IDE injiserer det i systemledeteksten. Bekreft den virkelige backend i `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), ikke ved å spørre modellen hvem det er.

---

## §6 Feilsøking

### Port 443-konflikt

Hvis en annen prosess allerede lytter på port 443 (webserver, VPN, etc.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Eller flytt den andre tjenesten til en annen port. AgentBridge selv kan ikke bevege seg: DNS omdirigeringen sender agentens verter til `127.0.0.1`, men beholder destinasjonsporten, så proxyen må lytte på 443. OmniRoute starter den alltid der, og `MITM_LOCAL_PORT` endrer ikke det.

### Sertifikatet ikke klarert

Hvis IDE viser TLS feil etter å ha startet AgentBridge:

1. Bekreft at sertifikatet er installert: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) eller `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Noen apper har sin egen tillitsbutikk (Firefox, Chrome på Linux). Kjør "Trust Cert" igjen og sjekk NSS/Firefox-specific cert-butikken.
3. Start IDE på nytt etter å ha klarert — in-flight TLS sesjoner, bruk den gamle tillitstilstanden.

### IDE logget ut / "tilkoblingsfeil" til tross for en pålitelig CA

Symptom: etter å omdirigere DNS og stole på CA, åpnes en elektronbasert IDE (f.eks. Antigravity)** logget ut** eller viser en authentication/connection feil, men MITM-loggen viser bootstrap-kallene (`loadCodeAssist`, `fetchAvailableModels`, ...) som returnerer `200`.

Årsak: IDE-ene** buntet Node/Electron runtime ignorerer OS trust store** . Den opprinnelige backend (en Go-språkserver) stoler på OS CA og autentiserer, men Electron grensesnittet — ikke, så UI tror den er frakoblet.

Hvis språkserverloggen (`~/Library/Logs/Antigravity/language_server.log` on macOS) viser `x509: certificate signed by unknown authority`, avviser backend selv CA og rettelsen nedenfor gjelder ikke. Se Kjente begrensninger i §5.

Fix (begge trinn): eksporter `NODE_EXTRA_CA_CERTS=<ca.crt>`** og restart IDE fra det skallet** , ikke fra skrivebordsikonet. Fullstendig avslutte IDE first — Electron singleton-lås betyr at en ny lansering bare fokuserer den eksisterende prosessen og det nye miljøet ignoreres. Se §3.2. Dette gjenspeiler en åpen oppstrømsrapport der en frittstående agent jobber gjennom en MITM, men IDE varianten mislykkes under samme oppsett.

### DNS ikke forplantet

Sjekk at `/etc/hosts` ble oppdatert:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Tøm DNS-cachen:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE ikke oppdaget

Auto-deteksjon bruker vanlige installasjonsveier. Hvis deteksjon mislykkes, men IDE er installert:

- Sjekk om IDE binæren er på en ikke-standard plassering
- Installasjonsveiviseren fungerer fortsatt —-deteksjonsfeil betyr bare at merket ikke viser installasjonsbanen

### Behandlerfeil (oppstrøms henting mislykkes)

Hvis AgentBridge avskjærer, men alle forespørsler mislykkes:

1. Bekreft at minst én leverandør er koblet til `/dashboard/providers`
2. Sjekk OmniRoute-serverloggene: `APP_LOG_LEVEL=debug` i `.env`
3. Bekreft `OMNIROUTE_BASE_URL`-punkter til riktig ruterendepunkt (standard: `http://127.0.0.1:20128`)

---

## §7 API referanse

Alle ruter er `LOCAL_ONLY` (bare loopback, håndheves før auth) og `SPAWN_CAPABLE`. Se `src/server/authz/routeGuard.ts`.

Grunnbane: `/api/tools/agent-bridge/`

| Metode              | Sti                                            | Beskrivelse                                                                                                                    |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| GET                 | `/api/tools/agent-bridge/state`                | Global serverstatus + per agent detection/status                                                                               |
| GET                 | `/api/tools/agent-bridge/agents`               | Liste registrerte agenter (id, navn, verter, levedyktighet, stat)                                                              |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Tilstand til én agent (målkonfig +-deteksjon + lagret tilstand)                                                                |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Oppdater `setup_completed` for agent                                                                                           |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Kjør deteksjonssonde for agent (`installed`, `version?`, `path?`)                                                              |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS for agent (`{enabled: boolean}`)                                                                            |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Modellkartlegginger for agent                                                                                                  |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Bytt ut modellkartlegginger                                                                                                    |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Gjenopprett standard: fjern forfalskning av denne agentens DNS, tøm tilordningene, tilbakestill statusen (se §3.6)             |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart server (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                              |
| GET                 | `/api/tools/agent-bridge/cert`                 | Sertifiseringsstatus (`exists`, `trusted`, `path`)                                                                             |
| POST                | `/api/tools/agent-bridge/cert`                 | Stol på (installer) MITM-roten CA                                                                                              |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Ikke stol på (fjern) MITM-roten CA — idempotent (se §3.6)                                                                      |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Regenerer det aktive sertifikatet uten å endre sertifikatmodellen (legacy blad, eller rot-CA rotasjon — se §3.1)               |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Stream det aktive PEM sertifikatet for nedlasting (`ca.crt` under root-CA-modellen, `server.crt` på en eldre bladinstallasjon) |
| GET                 | `/api/tools/agent-bridge/bypass`               | Liste bypass-mønstre (`default` + `user`)                                                                                      |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Erstatt brukerdefinerte bypass-mønstre engros; serveren leser dem når den starter                                              |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Fjern et enkelt brukerdefinert bypass-mønster                                                                                  |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Capture-pipeline selvtest (se §3.6)                                                                                            |
| POST                | `/api/tools/agent-bridge/repair`               | Angre foreldreløs MITM-systemtilstand (se §3.6)                                                                                |
| GET                 | `/api/tools/agent-bridge/config`               | Eksporter bærbar konfig JSON (se §3.7)                                                                                         |
| POST                | `/api/tools/agent-bridge/config`               | Importer bærbar config JSON (se §3.7)                                                                                          |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Få konfigurert oppstrøms CA bane                                                                                               |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Valider + vedvarer oppstrøms CA-bane                                                                                           |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Kun validere (tørrkjøring) en oppstrøms CA bane — vedvarer ikke                                                                |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY transparent-decrypt capture mode — se `docs/security/MITM-TPROXY-DECRYPT.md` (git; ikke kompilert i `/docs`)            |

Fullstendige OpenAPI-skjemaer: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Veikart

### Undersøkelse av Trae

Trae er en relativt ny AI-kodingsassistent. Før en handler implementeres:

1. Identifiser binærfilen/utvidelsen i markedsplassene for VS Code / JetBrains eller som en frittstående app
2. Registrer trafikk med mitmproxy for å finne API-verter og endepunktstrukturer
3. Fastslå autentiseringsmekanismen
4. Vurder om man bør gå videre eller ikke, basert på bruksvilkårene og hvor lett API-et kan identifiseres

Frem til undersøkelsen er fullført, viser Trae-kortet i kontrollpanelet et «Under utredning»-merke med en «Rapporter gjennomførbarhet»-lenke. Handler-plassholderen i `src/mitm/handlers/trae.ts` kaster en strukturert `Not yet implemented`-feil.

### Agenter i etterslepet (MITM kreves — ingen støtte for egendefinert basis-URL)

Følgende verktøy støtter ikke egendefinerte basis-URL-er i sine nåværende versjoner, noe som gjør MITM til den eneste mulige avskjæringsmetoden. Vurdering av gjennomførbarhet gjenstår:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — separat fra Kiro IDE)
- **Cowork** (Anthropic desktop)

Merk: GitHub Copilot CLI ≥v1.0.19 støtter `COPILOT_PROVIDER_BASE_URL` — bruk direkte konfigurasjon i stedet for MITM for dette verktøyet.
