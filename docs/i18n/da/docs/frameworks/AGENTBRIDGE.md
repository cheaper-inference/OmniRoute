# AgentBridge (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge er OmniRoute MITM (Man-in-the-Middle) proxy. Den opsnapper HTTPS trafik fra IDE AI agenter, registrerer den i Traffic Inspector og sender de anmodninger, der har en modelkortlægning, gennem OmniRoute routingmotor. Modelkortlægning fungerer for Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code og Open Code. For Kiro opsnapper AgentBridge kun `api.anthropic.com`, ikke de værter, som Kiro udgiver. Cursor og Zed er kun fange, og Trae er stadig under undersøgelse. §4 har detaljerne for hver agent.

**Dashboard placering:** `/dashboard/tools/agent-bridge`** Sidebjælkegruppe:** Værktøjer (efter Cloud Agents)** Se også:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — overvåge al opsnappet trafik i realtid; `docs/security/MITM-TPROXY-DECRYPT.md` (git; ikke kompileret i `/docs`) — Linux TPROXY transparent-decrypt capture-tilstanden drevet af `/api/tools/agent-bridge/tproxy`-ruten.

---

## §1 Oversigt

### Hvad er AgentBridge?

Når en IDE agent (f.eks. GitHub Copilot, Cursor, Claude Code) foretager et API-opkald, forbinder den direkte til opstrøms AI udbyderen (OpenAI, Anthropic, osv.). AgentBridge opfanger denne forbindelse transparent på TLS niveauet — uden at kræve nogen agentkonfigurationsændring. En anmodning, hvis model har en gemt mapping, går til OmniRoute; enhver anden anmodning fortsætter uændret til den oprindelige udbyder.

Det betyder, at du kan:

- **Omdiriger en agent til en anden udbyder** (for de agenter, der understøtter kortlægning, se §4): Copilot beder om en OpenAI model? Send det til Anthropic Claude, Gemini, eller en af OmniRoute 590 udbydere.
- **Anvend modelkortlægninger** : `gemini-3-flash` → `claude-sonnet-4.7`, uden at ændre agenten.
- **Overhold al agenttrafik** : enhver opsnappet anmodning offentliggøres til [Trafikinspektøren](./TRAFFIC_INSPECTOR.md).
- **Anvend OmniRoute resilience** : combo routing, strømafbrydere, fallbacks og omkostningssporing arbejde også for de kortlagte anmodninger.

### Positionering vs. markedet

| Feature             | 9 router | anti-api | llm-interceptor | **OmniRoute AgentBridge** |
| ------------------- | :------: | :------: | :-------------: | :-----------------------: |
| Antigravity         |    ✓     |    ✓     |        —        |             ✓             |
| GitHub Copilot      |    ✓     |    ✓     |        —        |             ✓             |
| Kiro (AWS)          |    ✓     |    ✓     |        —        |     Begrænset (se §4)     |
| OpenAI Codex        |    —     |    ✓     |        —        |             ✓             |
| Cursor IDE          |    ✓     |    ✓     |        —        |         Kun optag         |
| Zed industrier      |    —     |    ✓     |        —        |         Kun optag         |
| Claude Code         |    —     |    —     |        ✓        |             ✓             |
| Åbn kode            |    —     |    —     |        ✓        |             ✓             |
| Trae                |    —     |    —     |        —        |       🔍 undersøger       |
| Dashboard UI        |    ✓     |    ✗     |        ✗        |             ✓             |
| Trafikinspektør     |    ✗     |    ✗     |        ✓        |             ✓             |
| OmniRoute routing   |    ✗     |    ✗     |        ✗        |             ✓             |
| Modelkortlægning UI |    ✗     |    ✗     |        ✗        |             ✓             |
| Bypass liste        |    ✗     |    ✗     |        ✓        |             ✓             |
| Upstream CA cert    |    ✗     |    ✗     |        ✓        |             ✓             |

---

## §2 Arkitektur

### 2.1 Komponentoversigt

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

MITM kerneserveren kører som en Node.js CJS underordnet proces (for at undgå at omskrive den eksisterende CJS kodebase). Det:

- Lytter på port 443 (kræver privilegium eller `authbind`/`setcap`)
- Modtager CONNECT tunneler fra OS (via `/etc/hosts` DNS omdirigering)
- Genererer per-SNI TLS-certifikater underskrevet af AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Løser målagenten ved Host-header via `targets/index.ts` registret
- Sender til TypeScript-handlerlaget via HTTP til `http://127.0.0.1:20128`

`TARGET_HOSTS` indlæses fra `DATA_DIR/mitm/targets.json` (skrevet af `targets/index.ts` ved opstart), hvilket tillader dynamiske opdateringer uden at genstarte CJS serveren.

> **Root-CA model (#6684).** Per-SNI-cert-signed-by-a-CA-beskrivelsen ovenfor er den vedvarende root-CA-model tilføjet i #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, genbrug af CA/leaf kryptoen, der allerede er bevist for TPROXY i `src/mitm/tproxy/dynamicCert.ts`) — den erstatter det ældre enkelte `server.crt` selvsignerede blad (`src/mitm/cert/generate.ts`, der stadig kun er en anti-gravity-vært på `server.key` ) angiver.** Migrationsadfærd** : en ny installation (ingen forudgående `server.crt`) får root-CA-modellen automatisk; en installation, der allerede stolede på det gamle statiske blad, bliver ved med at bruge det, indtil operatøren indstiller `MITM_ROOT_CA_ENABLED=true` og genstarter broen (`src/mitm/cert/migration.ts` er den rene beslutningsfunktion — en pålidelig MITM CA, der kan signere et blad for** enhver** værten er væsentligt mere kraftfuld end den gamle fast-SAN-blade, så switchen er aldrig lydløs for en allerede pålidelig installation). CA certifikatet installerer i den samme `omniroute-mitm.crt` trust-store slot det gamle blad brugte (`cert/install.ts::installCaCert`) — ingen oprydning med dual-trust nødvendig.

### 2.3 Håndter base (`src/mitm/handlers/base.ts`)

Alle agenthandlere udvider `MitmHandlerBase`:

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

Hver handler kalder `hookBufferStart()` før proxy og `hookBufferUpdate()` når den er fuldført. Disse skubber `InterceptedRequest`-indtastninger ind i `globalTrafficBuffer` (se [Trafikinspektør](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Målregistrering (`src/mitm/targets/`)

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

Registry (`targets/index.ts`) eksporterer `ALL_TARGETS` og udsender `DATA_DIR/mitm/targets.json` ved opstart.

### 2.5 Passthrough og bypass liste (`src/mitm/passthrough.ts`)

**Bypass liste** (markeret først, med forrang over målmatch):

- Standardmønstre: bankværter, `.gov.`, OAuth/SSO-udbydere (Okta, Auth0) osv.
- Brugermønstre: gemt i DB table `agent_bridge_bypass`
- Omgåede værter modtager en gennemsigtig TCP tunnel — TLS er** aldrig dekrypteret**

**Passthrough standard** (ingen målmatch og ikke i bypass):

- Modtager også en TCP tunnel — forbindelser er aldrig brudt
- Forhindrer AgentBridge i at forstyrre den generelle system- HTTPS-trafik

Routing forrang:

```
bypass list → target match → passthrough
```

### 2.6 Upstream CA cert (`src/mitm/upstreamTrust.ts`)

Til virksomhedsnetværksmiljøer med en brugerdefineret CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Når den er indstillet, konfigurerer `undici` globale dispatcher med det ekstra CA certifikat, hvilket gør det muligt for AgentBridge at nå opstrømsudbydere gennem virksomhedens TLS termineringsproxyer.

### 2.7 Hemmelig maskering (`src/mitm/maskSecrets.ts`)

Den uafhængige renrumsscanner anvendes til anmodningstekster og legitimationsoverskrifter** før** de går ind i Traffic Inspector-bufferen eller en hvilken som helst log. Den udfører et enkelt lineært gennemløb:

- `sk-` / `ak-` / `pk-` præfikset tokens (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` legitimationsoplysninger med hel-token forrang
- Generiske lange uigennemsigtige tokens (≥ 40 tegn), inklusive prikkede og polstrede former

`sanitizeHeaders()` med små bogstaver bevarede navne, forbinder matrixværdier deterministisk, dropper den delte hop-by-hop/framing afvisningsliste (inklusive proxy-godkendelse), redigerer fuldstændigt `cookie` og `set-cookie` og delegerer legitimationsværdier til scanneren.

---

## §3 Opsætning

### 3.1 Start/stop MITM serveren

Brug AgentBridge serverkortet på `/dashboard/tools/agent-bridge`:

| Handling            | Beskrivelse                                                                                                                                                                                                                                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Start server        | Afføder `src/mitm/server.cjs` på port 443. Under root-CA-modellen opretter den `ca.crt` ved første start og stoler på det aktive certifikat, når en sudo-adgangskode er tilgængelig                                                                                                                                                                                       |
| Stop server         | Lukker yndefuldt ned for børneprocessen                                                                                                                                                                                                                                                                                                                                   |
| Genstart server     | Stop + start (optager målændringer og et regenereret certifikat)                                                                                                                                                                                                                                                                                                          |
| Tillidscertifikat   | Installerer det aktive certifikat i OS trust store: `DATA_DIR/mitm/ca.crt` under root-CA-modellen, `DATA_DIR/mitm/server.crt` på en legacy-leaf installation                                                                                                                                                                                                              |
| Download certifikat | Downloader det aktive certifikat til manuel installation (`omniroute-mitm-ca.crt` = `ca.crt` eller `omniroute-mitm.crt` = `server.crt` på en legacy-leaf installation)                                                                                                                                                                                                    |
| Regenerer Cert      | Ændrer aldrig certificeringsmodellen. Legacy-leaf installation: laver en ny `server.crt`/`server.key` (genstart serveren for at betjene den). Root-CA-model: roterer `ca.crt`/`ca.key`, nægtet mens serveren kører; en betroet gammel CA er ikke-pålidelig først (skal bruge sudo-adgangskoden), eller rotationen afbrydes. Kunder skal stole på den nye CA igen bagefter |

### 3.2 Stol på certifikatet

AgentBridge CA-certifikatet skal have tillid til af OS, før IDEs accepterer MITM forbindelsen.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (nøglering):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Eller brug knappen "Trust Cert" i dashboardet (kører den passende kommando til din OS, med sudo-prompt, hvis det er nødvendigt).

#### Elektronbaseret IDEs ignorer OS trust store (`NODE_EXTRA_CA_CERTS`)

Nogle IDEs — især**Antigravity IDE** , og andre Electron / VS kodeafledte apps — bundter deres egen Node.js runtime, der** konsulterer ikke OS trust store** for udgående `fetch` /HTTPS. At stole på CA på OS/NSS-niveauet er nok for IDE indfødte** backend** (f.eks. en Go-sprogserver, der bruger OS CA pakken. Den i Antigravity 2.25.0 på macOS blev rapporteret at afvise en OS-betroet CA, se Kendte begrænsninger i §5), men**Electron frontend** vil stadig fejle TLS — det dukker op, da appen _logges ud_ eller viser en _"forbindelsesfejl"_ selvom MITM-loggen viser backends bootstrap-kald, der returnerer `200`. Der kræves to trin, og begge har betydning:

1. Peg eksplicit køretiden på CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Start IDE fra den shell.** Starter det fra skrivebordsikonet / Dock / Start-menuen** ikke** arve shell-eksporter, og `~/.config/environment.d/*.conf` gælder kun efter et nyt grafisk login. Afslut IDE helt først — Electron singleton-lås betyder, at en anden lancering blot fokuserer på den eksisterende proces, og det nye miljø ignoreres.

OS-trust + NSS trinnet ovenfor er fortsat nødvendigt (Chromium-netværksstakken, der bruges af nogle godkendelsesflows, læser NSS-lageret pr. bruger og har sine egne statiske pins til `*.googleapis.com`, som en lokalt betroet CA tilsidesætter). `NODE_EXTRA_CA_CERTS` dækker Node `fetch`-stien oven på den.

### 3.3 DNS routing

For hver agent, du vil opsnappe, skal dens API vært(er) løses til `127.0.0.1`. AgentBridge administrerer `/etc/hosts` poster automatisk, når du skifter DNS til en agent i opsætningsguiden.

Eksempel `/etc/hosts` indgange for GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Modelkortlægning

Brug modelkortlægningstabellen på hvert agentkort til at definere kilde →-målkortlægninger:

| Kildemodel (native agent) | Målmodel (OmniRoute) |
| ------------------------- | -------------------- |
| `gpt-4o`                  | `claude-sonnet-4.7`  |
| `*` (jokertegn)           | `claude-haiku-4.7`   |

Wildcard `*` kortlægger enhver ikke-genkendt model til det angivne mål. Vedvarende i `agent_bridge_mappings` tabellen.

Proxyen anvender kun tilknytninger til stierne angivet i `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), sammenlignet med hele stier. Antigravity er undtagelsen: enhver sti, der indeholder `:generateContent` eller `:streamGenerateContent` matches. Enhver anden anmodning går uændret til agentens egen udbyder. Agenter markeret** Kun optag** i §4 har ingen sådan vej: deres anmodninger vises i Trafikinspektøren, men en kortlægning har ingen effekt på dem.

For Antigravity har en mapping, der er gemt her, forrang frem for den, som CLI-kodesiden eller modelsynkroniseringen gemmer for den samme model, og en `*` der er gemt her, frem for enhver af deres. Den begrundelsesindsats, der er angivet på CLI kodesiden, gælder stadig, indtil tilknytningerne af Antigravity kortet er gemt igen.

> **Tip — opdag agentens rigtige model IDs.** En IDE kan sende modelnavne, der adskiller sig fra dens UI etiketter, og som skifter mellem større versioner. F.eks**Antigravity 2** sender `gemini-3.1-pro-low`, `gemini-pro-agent` og `gemini-3.1-flash-lite` over ledningen — ikke `gemini-2.5-pro` vist i ældre dokumenter. Send en chat uden matchende kortlægning på plads: MITM logger den nøjagtige indgående `model:` og sender anmodningen igennem. Kortlæg den bogstavelige værdi, så bliver den næste anmodning opsnappet og dirigeret til dit mål.

### 3.5 Risikomeddelelse

AgentBridge opsnapper legitimationsoplysninger (OAuth tokens, API nøgler), som IDE bruger til at godkende med upstream-udbydere. Disse er** maskeret før logning** (se §2.7), men er synlige for OmniRoute MITM-lag. Første aktivering af hver agent viser en afviselig risikomeddelelsesmodal.

### 3.6 Vedligeholdelse og diagnostik

Dashboardet afslører en** Vedligeholdelse og diagnostik** kort (`AgentBridgeMaintenanceCard`, i `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`), der viser operationelle MITM-ruter, som tidligere ikke havde nogen UI. Dens undertitel: _"Test selv capture pipeline, fortryd resterende systemtilstand, og flyt din opsætning mellem maskiner."_ Kortklientens hjælpere bor i `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Knap                        | Rute                                   | Hvad den gør                                                                                                                                                                                      |
| --------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnosticere**           | `GET /api/tools/agent-bridge/diagnose` | Kører capture-pipeline-selvtesten og viser en pr-check-rapport (✓/✗ + udbedringstip).                                                                                                             |
| **Reparation**              | `POST /api/tools/agent-bridge/repair`  | Fortryder forældreløse MITM-systemtilstand (DNS spoof-indgange, root CA, systemproxy) efterladt af et nedbrud eller SIGKILL. Idempotent — rapporterer "Intet at reparere", når tilstanden er ren. |
| **Fjern CA**                | `DELETE /api/tools/agent-bridge/cert`  | Afviser og fjerner MITM roden CA fra OS-tillidslageret (eksplicit, idempotent). Vises kun, når CA i øjeblikket er tillid til; kræver en inline "Fjern CA?" bekræftelse.                           |
| **Eksporter konfiguration** | `GET /api/tools/agent-bridge/config`   | Downloader den bærbare config JSON (se §3.7).                                                                                                                                                     |
| **Importer konfiguration**  | `POST /api/tools/agent-bridge/config`  | Uploader en tidligere eksporteret config JSON (se §3.7).                                                                                                                                          |

Hvert agentkort har også sit eget** Gendan standard** knap (`POST /api/tools/agent-bridge/agents/{id}/reset`) — et enkelt-klik, per-agent fortryder, der fjerner spoof kun agentens værter, rydder dens gemte modeltilknytninger og nulstiller dens `dns_enabled`/`setup_completed`-tilstand, så IDE taler med den rigtige opstrøms igen, når den er genstartet helt. Det gør den** ikke** røre ved den delte MITM server eller root- CA (andre agenter kan stadig afhænge af dem) — disse forbliver tilgængelige via serverkortet og** Fjern CA** handling ovenfor. På Windows kører den også best-effort `ipconfig /flushdns`, da Windows DNS Client cacher værtsfil-indgange og ellers ikke vil slippe en netop fjernet spoof.

**Diagnostiske tjek** (`summarizeDiagnostics()` i `src/mitm/inspector/diagnostics.ts`). Ruten kører den effektive sonde for hver og fodrer booleanerne ind i den rene summarizer; en enkelt `healthy` dom plus et tip pr. fejl returneres:

| Tjek navn          | Hvad det verificerer                                           | Tip om fiasko                                                                                                                       |
| ------------------ | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | MITM-serverprocessen er aktiv                                  | " MITM serveren kører ikke. Start den fra AgentBridge fanen."                                                                       |
| `server-reachable` | MITM serveren accepterer forbindelser på dens port (TCP sonde) | " MITM serveren accepterer ikke forbindelser på sin port. Tjek, at porten er ledig, og at du har privilegier til at binde den."     |
| `cert-exists`      | MITM certifikatet er blevet genereret på disken                | "Intet MITM certifikat er blevet genereret endnu. Generer et fra AgentBridge fanen."                                                |
| `cert-trusted`     | MITM roden CA er i OS-tillidslageret                           | " MITM roden CA er ikke tillid til af OS lageret, så TLS aflytning vil mislykkes. Stol på certifikatet fra AgentBridge fanen."      |
| `dns-configured`   | Målværtsnavne er forfalskede i `/etc/hosts`                    | "Målværtsnavne er ikke forfalskede i /etc/hosts, så trafik når aldrig proxyen. Aktiver DNS for den eller de agenter, du vil fange." |

**Forældreløse stat banner:** når siden registrerer tilstand efterladt af et nedbrud (DNS spoof / CA / system proxy), viser kortet et gult banner — _"A previous session left system state behind (DNS spoof, CA eller system proxy). Kør Repair for at rydde op."_ — og fremhæver** Reparation** knap. `Repair` er applikationslagsanalogen af ProxyBridge's `--cleanup` flag (det uddelegerer til `repairMitm()` i `src/mitm/manager.ts`).

> MITM roden CA holdes installeret på tværs af stop/start for at undgå gentagne sudo-prompter (samme adfærd som mitmproxy/Charles), så fjernelse af den er en eksplicit** Fjern CA** handling frem for noget, der sker automatisk ved stop.

### 3.7 Bærbar config import/export

AgentBridge kan serialisere** operatør-tunerbar** tilstand til en versioneret JSON blob, så en opsætning kan replikeres på tværs af maskiner. Serializeren er `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), valideret af `AgentBridgeConfigSchema`.

Eksporten inkluderer præcis tre stykker (indbyggede standarder er med vilje**NOT** eksporteret, så import duplikerer eller bekæmper dem aldrig):

| Felt             | Kilde                                                                | Noter                                                                       |
| ---------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `bypassPatterns` | brugerdefinerede bypass-mønstre (`agent_bridge_bypass`)              | standard bank/gov/okta-mønstre er udelukket                                 |
| `customHosts`    | Traffic Inspector brugerdefinerede værter (`inspector_custom_hosts`) | hver: `{ host, kind: "llm"\|"app"\|"custom", label? }`                      |
| `agentMappings`  | per-agent model mappings (`agent_bridge_mappings`)                   | `{ [agentId]: [{ source, target }] }` for hver agent, der har tilknytninger |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Import adfærd** (`POST /api/tools/agent-bridge/config`): omgå mønstre og kortlægninger pr. agent** erstatte engros** ; tilpassede værter tilføjes** idempotent** (`INSERT OR IGNORE`). En fil, der kortlægger den samme model mere end én gang for én agent, afvises med `400`, og intet gemmes. Svaret rapporterer, hvor mange af hver blev anvendt:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Hvad er**NOT** i konfigurationen: server kører tilstand, cert stier, per-agent DNS tilstand, upstream CA sti og TPROXY indstillinger — disse er host/runtime tilstand, ikke bærbare præferencer.

---

## §4 Reference pr. agent

| #   | Agent              | Status              | Værter opsnappet                                                   | Modelkortlægning gælder for                                                    | Auth type       |
| --- | ------------------ | ------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------- |
| 1   | **Antigravity**    | ✅ understøttet     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                   | Firebase OAuth  |
| 2   | **Kiro (AWS)**     | Begrænset (1)       | `api.anthropic.com`                                                | `/v1/messages`                                                                 | AWS SigV4       |
| 3   | **GitHub Copilot** | ✅ understøttet     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                              | GitHub OAuth    |
| 4   | **OpenAI Codex**   | ✅ understøttet (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`          | OpenAI nøgle    |
| 5   | **Cursor IDE**     | Kun optag (3)       | `api2.cursor.sh`                                                   | —                                                                              | Cursor OAuth    |
| 6   | **Zed industrier** | Kun optag (4)       | `api.zed.dev`                                                      | —                                                                              | Zed OAuth       |
| 7   | **Claude Code**    | ✅ understøttet (1) | `api.anthropic.com` (tilvalg)                                      | `/v1/messages`                                                                 | Anthropic nøgle |
| 8   | **Åbn kode**       | ✅ understøttet     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` under `/zen/v1` og `/zen/go/v1` | API nøgle       |
| 9   | **Trae**           | 🔍 undersøger       | TBD — se §8                                                        | —                                                                              | TBD             |
| 10  | **GHE Copilot**    | ✅ understøttet (5) | værterne for din GHE Copilot-forbindelse                           | samme stier som GitHub Copilot                                                 | GitHub OAuth    |

Kortlægningskolonnen blev kontrolleret ved at sende hver sti gennem proxyen med falske servere, ikke med agenternes egne applikationer.

1. Kiro og Claude Code deler `api.anthropic.com`. En anmodning, hvis `User-Agent` starter med `claude-cli/` eller `claude-code/` tilhører Claude Code; enhver anden anmodning til denne vært tilhører Kiro. Mens Claude Code kortet ikke har nogen mapping med et mål, bruger Claude Code mappings af Kiro kortet, så at stoppe dem for Claude Code kræver at begge kort slettes. Kiro egen [firewall-dokumentation](https://kiro.dev/docs/privacy-and-security/firewalls/) viser ikke `api.anthropic.com`; den viser `runtime.<region>.kiro.dev` og `q.<region>.amazonaws.com`, som AgentBridge ikke opsnapper.
2. kun HTTP anmodninger. Codex prøver først en WebSocket ; proxyen nægter det med `426`, og Codex bruger derefter HTTP til sessionen (læs i kilden til Codex 0.180.0). Et zstd-legeme, der udvider sig ud over 16 MiB er ikke kortlagt.
3. Cursor IDE taler med `api2.cursor.sh` over Connect/gRPC protobuf, som proxyen ikke læser.
4. OmniRoute egen Zed udbyder kalder `cloud.zed.dev`, som AgentBridge ikke opsnapper.
5. **Start DNS** føjer ikke disse værter til `/etc/hosts`, fordi agenten ikke har nogen fast vært. Tilføj selv posterne.

### Opsætningsguidens trin (pr. agent)

Hvert agentkort har en 3-trins opsætningsguide:

1. **Bekræft forudsætninger** — Server kører? Cert betroet? IDE installeret (auto-detekteret)?
2. **Aktiver DNS** — Tilføjer `/etc/hosts`-indgange (kræver sudo). Viser præcis hvilke linjer der tilføjes.
3. **Kortmodeller** — Valgfri modelkortlægningstabel. Wildcards accepteres.

### Agentdetektion

For agenter 1-8 forsøger AgentBridge automatisk at detektere IDE installation:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Detektion bruger OS-specifikke stier og binære kontroller (f.eks. `code --list-extensions | grep github.copilot` for Copilot, `~/.config/antigravity/` for Antigravity).

---

## §5 Sikkerhed

### Hårde regler anvendt

| Herske                            | Anvendelse                                                                                    |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Alle behandlerfejl renses før svar eller bufferindtastning                                    |
| **#13** Shell env-passering       | `/etc/hosts` redigeringer bruger `env` option — ingen strenginterpolation af stier            |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` er LOCAL_ONLY + SPAWN_CAPABLE — loopback håndhævet før godkendelse |

### Bypass-liste for følsomme værter

Bypass-listen sikrer, at finansielle institutioner, OAuth/SSO-udbydere og andre følsomme værter er** aldrig dekrypteret** . Deres TLS trafik går igennem som en gennemsigtig TCP tunnel — OmniRoute ser aldrig klarteksten.

Standard bypass-mønstre inkluderer:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Apple-systemtjenester)

Brugertilføjede bypass-mønstre gemmes i `agent_bridge_bypass` tabellen og har forrang over alt.

### Hemmelig maskering

`maskSecrets()` fra `src/mitm/maskSecrets.ts` anvendes:

- På hver anmodning krop før `TrafficBuffer.push()`
- På hver overskrift før logning eller udsendelse

Mønstre: `sk-`/`ak-`/`pk-` præfiks-tokens, `Bearer` tokens og generiske tokens ≥ 40 tegn.

### Upstream CA cert

Når `AGENTBRIDGE_UPSTREAM_CA_CERT` er indstillet, læses filen ved opstart. Hvis stien findes, men filen er ulæselig, logger AgentBridge en klar fejl og nægter at starte (forhindrer tavse TLS fejl i virksomhedsmiljøer).

### Kendte begrænsninger

- **Port 443 kræver privilegium** : På Linux skal AgentBridge bruge `setcap 'cap_net_bind_service=+ep'` på node binær, eller køre via `authbind`. Installationsguiden viser OS-specifikke instruktioner.
- **IDE genstart påkrævet** : Efter DNS omdirigering skal IDE genstartes for at den nye værtsopløsning kan træde i kraft.
- **Hardkodede OAuth-tokens** : Nogle agenter (Kiro, Antigravity) gemmer OAuth refresh-tokens lokalt. Disse er gennemsigtige for AgentBridge — det ser bærer-tokenet i hver anmodning, som maskeres før logning.
- **Electron frontends har brug for `NODE_EXTRA_CA_CERTS`** : IDEs hvis frontend kører på en bundtet Node/Electron runtime ignorerer OS/NSS trust store og skal startes fra en shell med `NODE_EXTRA_CA_CERTS` set (se §3.2). Symptom ved manglende: IDE backend'en godkendes (MITM viser `200` s), men UI forbliver logget ud.
- **Antigravity 2.25.0 på macOS: sprogserveren accepterer ikke broen CA** : i en rapport om Antigravity 2.25.0 (#18016), fejler Go `language_server` med `x509: certificate signed by unknown authority` mens `security verify-cert` og `curl` accepterer brocertifikatet på den samme maskine. Binæren har en indlejret Google rodliste og har ikke noget flag for brugerdefinerede rødder. Dens strenge navngiver et `ca_cert_path` felt, men der blev ikke fundet noget, der sætter det. Ingen understøttet måde at få den build til at acceptere broen CA er kendt, så AgentBridge kan ikke opsnappe den. Andre Antigravity versioner og andre platforme blev ikke kontrolleret.
- **En kortlægning kan ikke målrettes mod en udbyder, som OmniRoute når til agentens egen vært** : for eksempel Codex knyttet til en `codex/` model (`chatgpt.com`), når OmniRoute kører på den maskine, hvis DNS er omdirigeret. OmniRoute egen anmodning kommer derefter tilbage til proxyen. Det fejler på certifikatet. Hvis OmniRoute blev startet med `NODE_EXTRA_CA_CERTS` der peger på broen CA, går anmodningen igennem eller gentages uden ende, når modellen, som OmniRoute beder om, også er kortlagt. Kort til en udbyder hos en anden vært.
- **Flere installationer af den samme IDE er uafhængige** : en systeminstallation (f.eks. `/usr/share/antigravity/antigravity`) og en brugerlokal "Fuld" installation (f.eks. `~/AntigravityIDE_Full/antigravity-ide`) er separate processer med deres egne kørselstider. — skal hver genstartes med CA injiceret. Identificer, hvilken der kører med sin binære sti, før genstart.
- **Identiteten indstilles af agentens systemprompt, ikke den routede model** : Når du omformer en agents model til en anden udbyder, hævder svaret stadig agentens oprindelige identitet (f.eks. svarer Antigravity "Jeg er drevet af Gemini"), fordi IDE injicerer det i systemprompten. Bekræft den rigtige backend i `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), ikke ved at spørge modellen, hvem det er.

---

## §6 Fejlfinding

### Port 443 konflikt

Hvis en anden proces allerede lytter på port 443 (webserver, VPN osv.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Eller flyt den anden tjeneste til en anden port. AgentBridge selv kan ikke flytte sig: DNS omdirigeringen sender agentens værter til `127.0.0.1`, men beholder destinationsporten, så proxyen skal lytte på 443. OmniRoute starter den altid der, og `MITM_LOCAL_PORT` ændrer ikke på det.

### Certifikatet er ikke tillid til

Hvis IDE viser TLS fejl efter start af AgentBridge:

1. Bekræft, at certifikatet er installeret: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) eller `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Nogle apps opretholder deres egen tillidsbutik (Firefox, Chrome på Linux). Kør "Trust Cert" igen og tjek NSS/Firefox-specific cert-butikken.
3. Genstart IDE efter at have tillid til — in-flight TLS sessioner, brug den gamle tillidstilstand.

### IDE logget ud / "forbindelsesfejl" på trods af en betroet CA

Symptom: efter omdirigering af DNS og tillid til CA, åbnes en elektronbaseret IDE (f.eks. Antigravity)** logget ud** eller viser en authentication/connection fejl, men MITM-loggen viser bootstrap-kaldene (`loadCodeAssist`, `fetchAvailableModels`, …), der returnerer `200`.

Årsag: IDE** bundled Node/Electron runtime ignorerer OS trust store** . Den oprindelige backend (en Go-sprogserver) har tillid til OS CA og autentificerer, men Electron frontenden — ikke, så UI mener, at den er offline.

Hvis sprogserverloggen (`~/Library/Logs/Antigravity/language_server.log` på macOS) viser `x509: certificate signed by unknown authority`, afviser backend selv CA, og rettelsen nedenfor gælder ikke. Se Kendte begrænsninger i §5.

Fix (begge trin): eksporter `NODE_EXTRA_CA_CERTS=<ca.crt>`** og genstart IDE fra denne shell** , ikke fra skrivebordsikonet. Afslut IDE helt først — Electron singleton-lås betyder, at en anden lancering blot fokuserer på den eksisterende proces, og det nye miljø ignoreres. Se §3.2. Dette afspejler en åben opstrømsrapport, hvor en selvstændig agent arbejder gennem en MITM, men IDE varianten fejler under samme opsætning.

### DNS ikke forplantet

Tjek at `/etc/hosts` blev opdateret:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Skyl DNS cache:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE ikke fundet

Auto-detektering bruger almindelige installationsstier. Hvis detektion mislykkes, men IDE er installeret:

- Tjek, om IDE binæren er på en ikke-standardplacering
- Opsætningsguiden fungerer stadig — detekteringsfejl betyder bare, at badget ikke viser installationsstien

### Håndteringsfejl (opstrøms hentning mislykkes)

Hvis AgentBridge opsnapper, men alle anmodninger mislykkes:

1. Bekræft, at mindst én udbyder er tilsluttet på `/dashboard/providers`
2. Tjek OmniRoute serverlogfiler: `APP_LOG_LEVEL=debug` i `.env`
3. Bekræft `OMNIROUTE_BASE_URL`-punkter til det korrekte routerslutpunkt (standard: `http://127.0.0.1:20128`)

---

## §7 API reference

Alle ruter er `LOCAL_ONLY` (kun loopback, håndhæves før godkendelse) og `SPAWN_CAPABLE`. Se `src/server/authz/routeGuard.ts`.

Basissti: `/api/tools/agent-bridge/`

| Metode              | Sti                                            | Beskrivelse                                                                                                            |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Global servertilstand + per agent detection/status                                                                     |
| GET                 | `/api/tools/agent-bridge/agents`               | Liste registrerede agenter (id, navn, værter, levedygtighed, stat)                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Tilstand for én agent (målkonfiguration +-detektion + lagret tilstand)                                                 |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Opdater `setup_completed` for agent                                                                                    |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Kør detektionssonde for agent (`installed`, `version?`, `path?`)                                                       |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS for agent (`{enabled: boolean}`)                                                                    |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Modelkortlægninger for agent                                                                                           |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Udskift modelkortlægninger                                                                                             |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Gendan standard: fjern forfalskning af denne agents DNS, ryd dens tilknytninger, nulstil dens tilstand (se §3.6)       |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart server (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                      |
| GET                 | `/api/tools/agent-bridge/cert`                 | Certificeringsstatus (`exists`, `trusted`, `path`)                                                                     |
| POST                | `/api/tools/agent-bridge/cert`                 | Stol på (installer) MITM-roden CA                                                                                      |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Ikke tillid (fjern) MITM-roden CA — idempotent (se §3.6)                                                               |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Gendan det aktive certifikat uden at ændre certificeringsmodellen (legacy leaf, eller root-CA rotation — se §3.1)      |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Stream det aktive PEM-cert til download (`ca.crt` under root-CA-modellen, `server.crt` på en legacy-leaf-installation) |
| GET                 | `/api/tools/agent-bridge/bypass`               | Liste bypass-mønstre (`default` + `user`)                                                                              |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Erstat brugerdefinerede bypass-mønstre engros; serveren læser dem, når den starter                                     |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Fjern et enkelt brugerdefineret bypass-mønster                                                                         |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Capture-pipeline-selvtest (se §3.6)                                                                                    |
| POST                | `/api/tools/agent-bridge/repair`               | Fortryd forældreløse MITM-systemtilstand (se §3.6)                                                                     |
| GET                 | `/api/tools/agent-bridge/config`               | Eksporter bærbar config JSON (se §3.7)                                                                                 |
| POST                | `/api/tools/agent-bridge/config`               | Importer bærbar config JSON (se §3.7)                                                                                  |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Få konfigureret opstrøms CA-sti                                                                                        |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Valider + persist upstream CA sti                                                                                      |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Valider kun (tørløb) en opstrøms CA sti — fortsætter ikke                                                              |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY transparent-decrypt capture mode — se `docs/security/MITM-TPROXY-DECRYPT.md` (git; ikke kompileret i `/docs`)   |

Fuld OpenAPI-skemaer: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Roadmap

### Undersøgelse af Trae

Trae er en relativt ny AI-kodeassistent. Før der implementeres en handler:

1. Identificér binærfilen/udvidelsen i VS Code-/JetBrains-markedspladserne eller som en selvstændig app
2. Registrér trafikken med mitmproxy for at identificere API-værter og endpoint-strukturer
3. Fastlæg godkendelsesmekanismen
4. Vurder go/no-go ud fra tjenestevilkårene og API'ets tilgængelighed

Indtil undersøgelsen er afsluttet, viser Trae-kortet i dashboardet et "Under undersøgelse"-badge med et "Rapportér levedygtighed"-link. Handler-stubben i `src/mitm/handlers/trae.ts` udløser en struktureret `Not yet implemented`-fejl.

### Agenter i backloggen (MITM påkrævet — ingen understøttelse af brugerdefineret basis-URL)

Følgende værktøjer understøtter ikke brugerdefinerede basis-URL'er i deres nuværende versioner, hvilket gør MITM til den eneste mulighed for opsnapning. Vurderingen af levedygtigheden afventer:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — adskilt fra Kiro IDE)
- **Cowork** (Anthropic til desktop)

Bemærk: GitHub Copilot CLI ≥v1.0.19 understøtter `COPILOT_PROVIDER_BASE_URL` — brug direkte konfiguration i stedet for MITM til dette værktøj.
