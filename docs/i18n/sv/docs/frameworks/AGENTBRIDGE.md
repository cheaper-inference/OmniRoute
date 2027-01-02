# AgentBridge (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge är OmniRoute MITM (Man-in-the-Middle) proxy. Den fångar upp HTTPS trafik från IDE AI agenter, registrerar den i Traffic Inspector och skickar förfrågningarna som har en modellmappning genom OmniRoute routingmotor. Modellmappning fungerar för Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code och Open Code. För Kiro avlyssnar AgentBridge endast `api.anthropic.com`, inte värdarna som Kiro publicerar. Cursor och Zed är bara fångad, och Trae är fortfarande under utredning. §4 har detaljerna för varje agent.

**Instrumentpanelens plats:** `/dashboard/tools/agent-bridge`** Sidofältsgrupp:** Verktyg (efter Cloud Agents)** Se även:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — övervaka all avlyssnad trafik i realtid; `docs/security/MITM-TPROXY-DECRYPT.md` (git; inte kompilerad till `/docs`) — Linux TPROXY transparent-dekryptera fångstläget som drivs av `/api/tools/agent-bridge/tproxy`-rutten.

---

## §1 Översikt

### Vad är AgentBridge?

När en IDE agent (t.ex. GitHub Copilot, Cursor, Claude Code) ringer ett API samtal ansluter den direkt till uppströms AI leverantören (OpenAI, Anthropic, etc.). AgentBridge fångar upp den anslutningen transparent på TLS nivån — utan att kräva någon agentkonfigurationsändring. En begäran vars modell har en sparad mappning går till OmniRoute; varje annan begäran fortsätter till den ursprungliga leverantören oförändrad.

Det betyder att du kan:

- **Omdirigera en agent till en annan leverantör** (för de agenter som stöder kartläggning, se §4): Copilot frågar efter en OpenAI-modell? Skicka den till Anthropic Claude, Gemini, eller någon av OmniRoute 590 leverantörer.
- **Tillämpa modellmappningar** : `gemini-3-flash` → `claude-sonnet-4.7`, utan att byta agent.
- **Observera all agenttrafik** : varje avlyssnad begäran publiceras till [Trafikinspektören](./TRAFFIC_INSPECTOR.md).
- **Applicera OmniRoute resilience** : combo routing, strömbrytare, fallbacks och kostnadsspårning fungerar också för de mappade förfrågningarna.

### Positionering kontra marknaden

| Särdrag            | 9 router | anti-api | llm-interceptor | **OmniRoute AgentBridge** |
| ------------------ | :------: | :------: | :-------------: | :-----------------------: |
| Antigravity        |    ✓     |    ✓     |        —        |             ✓             |
| GitHub Copilot     |    ✓     |    ✓     |        —        |             ✓             |
| Kiro (AWS)         |    ✓     |    ✓     |        —        |     Begränsad (se §4)     |
| OpenAI Codex       |    —     |    ✓     |        —        |             ✓             |
| Cursor IDE         |    ✓     |    ✓     |        —        |       Endast fånga        |
| Zed industrier     |    —     |    ✓     |        —        |       Endast fånga        |
| Claude Code        |    —     |    —     |        ✓        |             ✓             |
| Öppna kod          |    —     |    —     |        ✓        |             ✓             |
| Trae               |    —     |    —     |        —        |       🔍 Undersöker       |
| Instrumentbräda UI |    ✓     |    ✗     |        ✗        |             ✓             |
| Trafikinspektör    |    ✗     |    ✗     |        ✓        |             ✓             |
| OmniRoute routing  |    ✗     |    ✗     |        ✗        |             ✓             |
| Modellmappning UI  |    ✗     |    ✗     |        ✗        |             ✓             |
| Bypass lista       |    ✗     |    ✗     |        ✓        |             ✓             |
| Uppströms CA cert  |    ✗     |    ✗     |        ✓        |             ✓             |

---

## §2 Arkitektur

### 2.1 Komponentöversikt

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

MITM kärnservern körs som en Node.js CJS-underprocess (för att undvika att skriva om den befintliga CJS kodbasen). Det:

- Lyssnar på port 443 (kräver behörighet eller `authbind`/`setcap`)
- Tar emot CONNECT tunnlar från OS (via `/etc/hosts` DNS omdirigering)
- Genererar per-SNI TLS-certifikat signerade av AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Löser målagenten med Host header via `targets/index.ts`-registret
- Skickar till TypeScript-hanterarlagret via HTTP till `http://127.0.0.1:20128`

`TARGET_HOSTS` laddas från `DATA_DIR/mitm/targets.json` (skrivet av `targets/index.ts` vid uppstart), vilket tillåter dynamiska uppdateringar utan att starta om CJS-servern.

> **Root-CA-modell (#6684).** Beskrivningen per-SNI-cert-signed-by-a-CA ovan är den beständiga root-CA-modellen som lagts till i #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, återanvändning av CA/leaf krypten som redan är bevisad för TPROXY i `src/mitm/tproxy/dynamicCert.ts`) — den ersätter det äldre enstaka statiska självsignerade bladet (`src/mitm/cert/generate.ts`, fortfarande en diskett som bara är värd `server.crt` på `server.key` ) indikerar.** Migrationsbeteende** : en ny installation (ingen tidigare `server.crt`) hämtar root-CA-modellen automatiskt; en installation som redan litade på det gamla statiska bladet fortsätter att använda det tills operatören ställer in `MITM_ROOT_CA_ENABLED=true` och startar om bryggan (`src/mitm/cert/migration.ts` är den rena beslutsfunktionen — en betrodd MITM CA som kan signera ett blad för** några** host är väsentligt kraftfullare än det gamla fasta SAN-bladet, så switchen är aldrig tyst för en redan tillförlitlig installation). CA certifikatet installerar i samma `omniroute-mitm.crt` trust-store-plats som det gamla bladet använde (`cert/install.ts::installCaCert`) — ingen dubbel-trust-rensning behövs.

### 2.3 Handlarbas (`src/mitm/handlers/base.ts`)

Alla agenthanterare utökar `MitmHandlerBase`:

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

Varje hanterare anropar `hookBufferStart()` före proxy och `hookBufferUpdate()` när den är klar. Dessa skjuter in `InterceptedRequest` poster till `globalTrafficBuffer` (se [Trafikinspektören](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Målregister (`src/mitm/targets/`)

Varje agent har en deklarativ målfil:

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

Registret (`targets/index.ts`) exporterar `ALL_TARGETS` och sänder ut `DATA_DIR/mitm/targets.json` vid uppstart.

### 2.5 Genomgångs- och förbikopplingslista (`src/mitm/passthrough.ts`)

**Bypass lista** (markerad först, med företräde framför målmatchning):

- Standardmönster: bankvärdar, `.gov.`, OAuth/SSO leverantörer (Okta, Auth0), etc.
- Användarmönster: lagras i DB tabellen `agent_bridge_bypass`
- Förbikopplade värdar får en genomskinlig TCP tunnel — TLS är** aldrig dekrypterad**

**Passthrough standard** (ingen målmatchning och inte i bypass):

- Tar också emot en TCP tunnel — anslutningar bryts aldrig
- Förhindrar AgentBridge från att störa allmän system HTTPS-trafik

Routing prioritet:

```
bypass list → target match → passthrough
```

### 2.6 Upstream CA cert (`src/mitm/upstreamTrust.ts`)

För företagsnätverksmiljöer med en anpassad CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

När den är inställd, konfigurerar `undici` globala avsändare med det extra CA certifikatet, vilket gör att AgentBridge kan nå uppströmsleverantörer genom företags TLS avslutningsproxyer.

### 2.7 Hemlig maskering (`src/mitm/maskSecrets.ts`)

Den oberoende renrumsskannern används på begärande kroppar och referensrubriker** före** de går in i Trafikinspektörens buffert eller någon logg. Den utför ett enda linjärt pass:

- `sk-` / `ak-` / `pk-` prefixade tokens (OpenAI/Anthropic-style)
- autentiseringsuppgifter RFC 6750 `Authorization: Bearer <token>`, med företräde för hela token
- Generiska långa ogenomskinliga tokens (≥ 40 tecken), inklusive prickade och vadderade former

`sanitizeHeaders()` sänker behållna namn, sammanfogar matrisvärden deterministiskt, tar bort den delade hop-by-hop/framing avvisningslistan (inklusive proxyautentisering), redigerar `cookie` och `set-cookie` fullständigt och delegerar autentiseringsvärden till skannern.

---

## §3 Inställning

### 3.1 Start/stop MITM servern

Använd AgentBridge serverkortet på `/dashboard/tools/agent-bridge`:

| Handling             | Beskrivning                                                                                                                                                                                                                                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Starta server        | Skapar `src/mitm/server.cjs` på port 443. Under root-CA-modellen skapar den `ca.crt` vid första start och litar på det aktiva certifikatet när ett sudo-lösenord är tillgängligt                                                                                                                                                                              |
| Stoppa server        | Stänger graciöst ner barnprocessen                                                                                                                                                                                                                                                                                                                            |
| Starta om servern    | Stop + start (hämtar måländringar och ett återskapat certifikat)                                                                                                                                                                                                                                                                                              |
| Trust Cert           | Installerar det aktiva certifikatet i OS trust store: `DATA_DIR/mitm/ca.crt` under root-CA-modellen, `DATA_DIR/mitm/server.crt` på en legacy-leaf installation                                                                                                                                                                                                |
| Ladda ner certifikat | Laddar ner det aktiva certifikatet för manuell installation (`omniroute-mitm-ca.crt` = `ca.crt`, eller `omniroute-mitm.crt` = `server.crt` på en äldre installation)                                                                                                                                                                                          |
| Regenerera Cert      | Ändra aldrig certmodellen. Legacy-leaf installation: skapar en ny `server.crt`/`server.key` (starta om servern för att servera den). Root-CA-modell: roterar `ca.crt`/`ca.key`, vägrade medan servern körs; en betrodd gammal CA är otillförlitlig först (behöver sudo-lösenordet), eller så avbryts rotationen. Kunder måste lita på den nya CA igen efteråt |

### 3.2 Lita på certifikatet

AgentBridge CA-certifikatet måste litas på av OS innan IDEs accepterar MITM anslutningen.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (nyckelring):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Eller använd knappen "Trust Cert" i instrumentpanelen (kör lämpligt kommando för din OS, med sudo-prompt om det behövs).

#### Elektronbaserad IDEs ignorerar OS trust store (`NODE_EXTRA_CA_CERTS`)

Vissa IDEs — särskilt**Antigravity IDE** , och andra Electron / VS kodhärledda appar — paketerar sin egen Node.js runtime som** konsulterar inte OS trust store** för utgående `fetch` /HTTPS. Att lita på CA på OS/NSS-nivå är tillräckligt för IDE:s infödda** backend** (t.ex. en Go-språkserver som använder OS CA paketet. Den i Antigravity 2.25.0 på macOS rapporterades avvisa en OS-betrodd CA, se Kända begränsningar i §5), men**Electron frontend** kommer fortfarande att misslyckas TLS — det dyker upp när appen _loggas ut_ eller visar ett _"anslutningsfel"_ även om MITM-loggen visar backendens bootstrap-anrop som returnerar `200`. Två steg krävs, och båda är viktiga:

1. Rikta körtiden mot CA uttryckligen:

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Starta IDE från det skalet.** Att starta det från skrivbordsikonen / Dock / Start-menyn gör det** inte** ärv skalexporter, och `~/.config/environment.d/*.conf` gäller endast efter en ny grafisk inloggning. Avsluta IDE helt först — Electron singleton-lås innebär att en andra lansering bara fokuserar den befintliga processen och den nya miljön ignoreras.

OS-trust + NSS steget ovan förblir nödvändigt (Chromium-nätverksstacken som används av vissa auth-flöden läser NSS-arkivet per användare och har sina egna statiska stift för `*.googleapis.com` som en lokalt betrodd CA åsidosätter). `NODE_EXTRA_CA_CERTS` täcker Node `fetch`-banan ovanpå den.

### 3.3 DNS routing

För varje agent du vill fånga upp måste dess API värd(ar) lösas till `127.0.0.1`. AgentBridge hanterar `/etc/hosts`-poster automatiskt när du växlar DNS för en agent i installationsguiden.

Exempel `/etc/hosts`-poster för GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Modellkartläggning

Använd modellmappningstabellen i varje agentkort för att definiera käll →-målmappningar:

| Källmodell (native agent) | Målmodell (OmniRoute) |
| ------------------------- | --------------------- |
| `gpt-4o`                  | `claude-sonnet-4.7`   |
| `*` (jokertecken)         | `claude-haiku-4.7`    |

Wildcard `*` mappar alla okänd modell till det angivna målet. Fortsatte i `agent_bridge_mappings` tabellen.

Proxyn tillämpar mappningar endast på de sökvägar som anges i `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), jämfört med hela sökvägar. Antigravity är undantaget: alla sökvägar som innehåller `:generateContent` eller `:streamGenerateContent` matchningar. Alla andra förfrågningar går till agentens egen leverantör oförändrad. Agenter märkta** Endast fånga** i §4 har ingen sådan väg: deras önskemål visas i Trafikinspektören, men en kartläggning har ingen effekt på dem.

För Antigravity har en mappning som sparas här företräde framför den som CLI-kodsidan eller modellsynkroniseringen lagrar för samma modell, och en `*` som sparas här över någon av deras. Resonemangsansträngningen som ställts in på CLI kodsidan gäller fortfarande tills mappningarna av Antigravity kortet sparas igen.

> **Tips — upptäck agentens riktiga modell IDs.** En IDE kan skicka modellnamn som skiljer sig från dess UI-etiketter och som ändras mellan huvudversioner. Till exempel**Antigravity 2** skickar `gemini-3.1-pro-low`, `gemini-pro-agent` och `gemini-3.1-flash-lite` över tråden — inte `gemini-2.5-pro` som visas i äldre dokument. Skicka en chatt utan matchande mappning på plats: MITM loggar den exakta inkommande `model:` och skickar förfrågan igenom. Kartlägg det bokstavliga värdet, sedan fångas nästa begäran upp och dirigeras till ditt mål.

### 3.5 Riskmeddelande

AgentBridge fångar upp referenser (OAuth tokens, API nycklar) som IDE använder för att autentisera med uppströmsleverantörer. Dessa är** maskeras före loggning** (se §2.7) men är synliga för OmniRoute MITM lager. Första aktiveringen av varje agent visar en avvisbar riskmeddelandemodal.

### 3.6 Underhåll och diagnostik

Instrumentpanelen avslöjar en** Underhåll & Diagnostik** kort (`AgentBridgeMaintenanceCard`, i `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) som visar operativa MITM rutter som tidigare inte hade någon UI. Dess underrubrik: _"Självtesta capture pipeline, ångra överblivet systemtillstånd och flytta dina inställningar mellan maskiner."_ Kortklienthjälparna bor i `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Knapp                       | Rutt                                   | Vad den gör                                                                                                                                                                                            |
| --------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Diagnostisera**           | `GET /api/tools/agent-bridge/diagnose` | Kör självtestet för capture-pipeline och visar en per-check-rapport (✓/✗ + åtgärdstips).                                                                                                               |
| **Reparera**                | `POST /api/tools/agent-bridge/repair`  | Ångrar föräldralöst MITM-systemtillstånd (DNS spoof-poster, root CA, systemproxy) som lämnats efter av en krasch eller SIGKILL. Idempotent — rapporterar "Inget att reparera" när tillståndet är rent. |
| **Ta bort CA**              | `DELETE /api/tools/agent-bridge/cert`  | Avbryter och tar bort MITM roten CA från OS trust store (explicit, idempotent). Visas endast när CA för närvarande är betrodd; kräver en inline "Ta bort CA?" bekräftelse.                             |
| **Exportera konfiguration** | `GET /api/tools/agent-bridge/config`   | Laddar ner den bärbara konfigurationen JSON (se §3.7).                                                                                                                                                 |
| **Importera konfiguration** | `POST /api/tools/agent-bridge/config`  | Laddar upp en tidigare exporterad config JSON (se §3.7).                                                                                                                                               |

Varje agentkort har också sitt eget** Återställ standard** knapp (`POST /api/tools/agent-bridge/agents/{id}/reset`) — ett klick, per agent ångra som tar bort förfalskning endast av agentens värdar, rensar dess sparade modellmappningar och återställer dess `dns_enabled`/`setup_completed`-tillstånd, så att IDE pratar med den verkliga uppströms igen när den har startat om helt. Det gör det** inte** tryck på den delade MITM servern eller root CA (andra agenter kan fortfarande vara beroende av dem) — de förblir tillgängliga via serverkortet och** Ta bort CA** åtgärd ovan. På Windows kör den också best-effort `ipconfig /flushdns`, eftersom Windows DNS Client cachar värdfilposter och inte släpper en nyss borttagen förfalskning annars.

**Diagnostiska kontroller** (`summarizeDiagnostics()` i `src/mitm/inspector/diagnostics.ts`). Rutten kör den effektiva sonden för var och en och matar booleanerna till den rena summeraren; en enda `healthy` dom plus en ledtråd per misslyckande returneras:

| Kontrollera namnet | Vad den verifierar                                          | Tips om misslyckande                                                                                                                   |
| ------------------ | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | MITM-serverprocessen är aktiv                               | " MITM servern körs inte. Starta den från AgentBridge fliken."                                                                         |
| `server-reachable` | MITM servern accepterar anslutningar på sin port (TCP sond) | " MITM servern accepterar inte anslutningar på sin port. Kontrollera att porten är ledig och att du har behörighet att binda den."     |
| `cert-exists`      | MITM certifikatet har genererats på disken                  | "Inget MITM certifikat har genererats ännu. Generera ett från AgentBridge fliken."                                                     |
| `cert-trusted`     | MITM-roten CA finns i OS förtroendearkivet                  | " MITM-roten CA är inte betrodd av OS arkivet, så TLS avlyssning kommer att misslyckas. Lita på certifikatet från AgentBridge fliken." |
| `dns-configured`   | Målvärdnamn är förfalskade i `/etc/hosts`                   | "Målvärdnamn är inte förfalskade i /etc/hosts, så trafik når aldrig proxyn. Aktivera DNS för den eller de agenter du vill fånga."      |

**Banner för föräldralös stat:** när sidan upptäcker tillstånd som lämnats efter av en krasch (DNS spoof / CA / system proxy), visar kortet en gul banner — _"En tidigare session lämnade systemtillstånd bakom (DNS spoof, CA eller system proxy). Kör Reparation för att rensa upp det."_ — och markerar** Reparera** knapp. `Repair` är applikationslageranalogen till ProxyBridge `--cleanup` flagga (den delegerar till `repairMitm()` i `src/mitm/manager.ts`).

> MITM-roten CA hålls installerad över stop/start för att undvika upprepade sudo-prompter (samma beteende som mitmproxy/Charles), så att ta bort den är en explicit** Ta bort CA** handling snarare än något som sker automatiskt vid stopp.

### 3.7 Bärbar config import/export

AgentBridge kan serialisera** operatörsinställbar** tillstånd till en versionerad JSON blob så att en inställning kan replikeras över maskiner. Serializern är `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), validerad av `AgentBridgeConfigSchema`.

Exporten innehåller exakt tre delar (inbyggda standardinställningar är avsiktligt**NOT** exporteras, så att importen aldrig dubblerar eller bekämpar dem):

| Fält             | Källa                                                          | Anteckningar                                                             |
| ---------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `bypassPatterns` | användardefinierade bypass-mönster (`agent_bridge_bypass`)     | standard bank/gov/okta mönster exkluderas                                |
| `customHosts`    | Trafikinspektörens anpassade värdar (`inspector_custom_hosts`) | vardera: `{ host, kind: "llm"\|"app"\|"custom", label? }`                |
| `agentMappings`  | per agent modellmappningar (`agent_bridge_mappings`)           | `{ [agentId]: [{ source, target }] }` för varje agent som har mappningar |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Importbeteende** (`POST /api/tools/agent-bridge/config`): kringgå mönster och mappningar per agent** ersätta grossist** ; anpassade värdar läggs till** idempotent** (`INSERT OR IGNORE`). En fil som mappar samma modell mer än en gång för en agent nekas med `400`, och ingenting lagras. Svaret rapporterar hur många av varje som har använts:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Vad är**NOT** i konfigurationen: server körtillstånd, cert-sökvägar, per-agent DNS tillstånd, uppströms CA sökväg och TPROXY-inställningar — dessa är host/runtime tillstånd, inte bärbara inställningar.

---

## §4 Referens per agent

| #   | Ombud              | Status           | Värdar avlyssnade                                                  | Modellkartläggning gäller för                                                   | Auth-typ         |
| --- | ------------------ | ---------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------- | ---------------- |
| 1   | **Antigravity**    | ✅ stöds         | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                    | Firebase OAuth   |
| 2   | **Kiro (AWS)**     | Begränsad (1)    | `api.anthropic.com`                                                | `/v1/messages`                                                                  | AWS SigV4        |
| 3   | **GitHub Copilot** | ✅ stöds         | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                               | GitHub OAuth     |
| 4   | **OpenAI Codex**   | ✅ stöds (2)     | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`           | OpenAI nyckel    |
| 5   | **Cursor IDE**     | Fånga endast (3) | `api2.cursor.sh`                                                   | —                                                                               | Cursor OAuth     |
| 6   | **Zed industrier** | Fånga endast (4) | `api.zed.dev`                                                      | —                                                                               | Zed OAuth        |
| 7   | **Claude Code**    | ✅ stöds (1)     | `api.anthropic.com` (opt-in)                                       | `/v1/messages`                                                                  | Anthropic nyckel |
| 8   | **Öppna kod**      | ✅ stöds         | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` under `/zen/v1` och `/zen/go/v1` | API nyckel       |
| 9   | **Trae**           | 🔍 Undersöker    | TBD — se §8                                                        | —                                                                               | TBD              |
| 10  | **GHE Copilot**    | ✅ stöds (5)     | värdarna för din GHE Copilot anslutning                            | samma vägar som GitHub Copilot                                                  | GitHub OAuth     |

Mappningskolumnen kontrollerades genom att skicka varje sökväg genom proxyn med falska servrar, inte med agenternas egna applikationer.

1. Kiro och Claude Code delar `api.anthropic.com`. En begäran vars `User-Agent` börjar med `claude-cli/` eller `claude-code/` tillhör Claude Code; alla andra förfrågningar till den värden tillhör Kiro. Medan Claude Code-kortet inte har någon mappning med ett mål, använder Claude Code mappningarna av Kiro-kortet, så att stoppa dem för Claude Code kräver att båda korten tas bort. Kiro egen [brandväggsdokumentation](https://kiro.dev/docs/privacy-and-security/firewalls/) listar inte `api.anthropic.com`; den listar `runtime.<region>.kiro.dev` och `q.<region>.amazonaws.com`, som AgentBridge inte fångar upp.
2. endast HTTP-förfrågningar. Codex försöker en WebSocket först; proxyn vägrar det med `426`, och Codex använder sedan HTTP för sessionen (läs i källan för Codex 0.180.0). En zstd-kropp som expanderar över 16 MiB mappas inte.
3. Cursor IDE pratar med `api2.cursor.sh` över Connect/gRPC protobuf, som proxyn inte läser.
4. OmniRoute egen Zed leverantör anropar `cloud.zed.dev`, vilket AgentBridge inte avlyssnar.
5. **Starta DNS** lägger inte till dessa värdar till `/etc/hosts`, eftersom agenten inte har någon fast värd. Lägg till inläggen själv.

### Steg i installationsguiden (per agent)

Varje agentkort har en 3-stegs installationsguide:

1. **Verifiera förutsättningar** — Server igång? Cert pålitligt? IDE installerad (automatiskt upptäckt)?
2. **Aktivera DNS** — Lägger till `/etc/hosts`-poster (kräver sudo). Visar exakt vilka rader som kommer att läggas till.
3. **Kartmodeller** — Valfri modellmappningstabell. Jokertecken accepteras.

### Agent upptäckt

För agenter 1–8 försöker AgentBridge att automatiskt upptäcka IDE installation:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Detektion använder OS-specifika sökvägar och binära kontroller (t.ex. `code --list-extensions | grep github.copilot` för Copilot, `~/.config/antigravity/` för Antigravity).

---

## §5 Säkerhet

### Hårda regler tillämpas

| Regel                             | Ansökan                                                                                       |
| --------------------------------- | --------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Alla hanterarfel saneras innan svar eller buffert inträde                                     |
| **#13** Skalomslutande            | `/etc/hosts` redigeringar använder `env` alternativet — ingen stränginterpolation av sökvägar |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` är LOCAL_ONLY + SPAWN_CAPABLE — loopback verkställs före auth      |

### Bypass lista för känsliga värdar

Bypass-listan säkerställer att finansiella institutioner, OAuth/SSO-leverantörer och andra känsliga värdar är det** aldrig dekrypterad** . Deras TLS trafik passerar som en transparent TCP tunnel — OmniRoute ser aldrig klartexten.

Standardförbikopplingsmönster inkluderar:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Apple systemtjänster)

Användartillagda bypass-mönster lagras i `agent_bridge_bypass` tabellen och har företräde framför allt.

### Hemlig maskering

`maskSecrets()` från `src/mitm/maskSecrets.ts` tillämpas:

- På varje begäran kropp före `TrafficBuffer.push()`
- På varje rubrik innan loggning eller sändning

Mönster: `sk-`/`ak-`/`pk-` prefix tokens, `Bearer` tokens och generiska tokens ≥ 40 tecken.

### Uppströms CA cert

När `AGENTBRIDGE_UPSTREAM_CA_CERT` är inställt läses filen vid start. Om sökvägen finns men filen är oläsbar loggar AgentBridge ett tydligt fel och vägrar starta (förhindrar tysta TLS fel i företagsmiljöer).

### Kända begränsningar

- **Port 443 kräver behörighet** : På Linux behöver AgentBridge `setcap 'cap_net_bind_service=+ep'` på noden binär, eller körs via `authbind`. Installationsguiden visar OS-specifika instruktioner.
- **IDE omstart krävs** : Efter DNS omdirigering måste IDE startas om för att den nya värdupplösningen ska träda i kraft.
- **Hårdkodade OAuth-tokens** : Vissa agenter (Kiro, Antigravity) lagrar OAuth refresh-tokens lokalt. Dessa är genomskinliga för AgentBridge — den ser bärarens token i varje begäran, som maskeras innan loggning.
- **Electron-gränssnitt behöver `NODE_EXTRA_CA_CERTS`** : IDEs vars frontend körs på en buntad Node/Electron runtime ignorerar OS/NSS trust store och måste startas från ett skal med `NODE_EXTRA_CA_CERTS` set (se §3.2). Symptom när den saknas: IDE backend-enheten autentiserar (MITM visar `200` s) men UI förblir utloggad.
- **Antigravity 2.25.0 på macOS: språkservern accepterar inte bryggan CA** : i en rapport om Antigravity 2.25.0 (#18016), misslyckas Go `language_server` med `x509: certificate signed by unknown authority` medan `security verify-cert` och `curl` accepterar bryggcertifikatet på samma maskin. Binären har en inbäddad Google rotlista och har ingen flagga för anpassade rötter. Dess strängar namnger ett `ca_cert_path` fält, men ingenting hittades som anger det. Inget stöds sätt att få den byggnaden att acceptera bron CA är känt, så AgentBridge kan inte fånga upp den. Andra Antigravity versioner och andra plattformar kontrollerades inte.
- **En mappning kan inte riktas mot en leverantör som OmniRoute når till agentens egen värd** : till exempel Codex mappad till en `codex/` modell (`chatgpt.com`), när OmniRoute körs på maskinen vars DNS omdirigeras. OmniRoute egen begäran kommer sedan tillbaka till proxyn. Det misslyckas på certifikatet. Om OmniRoute startades med `NODE_EXTRA_CA_CERTS` som pekar på bryggan CA, går begäran igenom, eller upprepas utan slut när modellen som OmniRoute frågar efter mappas också. Karta till en leverantör hos en annan värd.
- **Flera installationer av samma IDE är oberoende** : en systeminstallation (t.ex. `/usr/share/antigravity/antigravity`) och en användarlokal "Fullständig" installation (t.ex. `~/AntigravityIDE_Full/antigravity-ide`) är separata processer med sina egna körtider. — måste var och en startas om med CA injicerad. Identifiera vilken som körs med sin binära sökväg innan du startar om.
- **Identiteten ställs in av agentens systemprompt, inte den dirigerade modellen** : när du mappar om en agents modell till en annan leverantör gör svaret fortfarande anspråk på agentens ursprungliga identitet (t.ex. Antigravity svarar "Jag drivs av Gemini") eftersom IDE injicerar det i systemprompten. Bekräfta den verkliga backend i `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), inte genom att fråga modellen vem det är.

---

## §6 Felsökning

### Port 443-konflikt

Om en annan process redan lyssnar på port 443 (webserver, VPN, etc.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Eller flytta den andra tjänsten till en annan port. AgentBridge själv kan inte flytta: DNS omdirigeringen skickar agentens värdar till `127.0.0.1` men behåller destinationsporten, så proxyn måste lyssna på 443. OmniRoute startar den alltid där, och `MITM_LOCAL_PORT` ändrar inte på det.

### Certifikatet är inte tillförlitligt

Om IDE visar TLS fel efter att ha startat AgentBridge:

1. Kontrollera att certifikatet var installerat: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) eller `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Vissa appar har sin egen förtroendebutik (Firefox, Chrome på Linux). Kör "Trust Cert" igen och kolla NSS/Firefox-specific cert store.
3. Starta om IDE efter att ha litat på — in-flight TLS sessioner använder det gamla förtroendetillståndet.

### IDE utloggad / "anslutningsfel" trots en pålitlig CA

Symtom: efter att ha omdirigerat DNS och litat på CA öppnas en elektronbaserad IDE (t.ex. Antigravity)** utloggad** eller visar ett authentication/connection fel, men MITM-loggen visar bootstrap-anropen (`loadCodeAssist`, `fetchAvailableModels`, ...) som returnerar `200`.

Orsak: IDE:s** Bunted Node/Electron runtime ignorerar OS trust store** . Den inbyggda backend (en Go-språkserver) litar på OS CA och autentiserar, men Electron gränssnittet — inte så UI tror att det är offline.

Om språkserverloggen (`~/Library/Logs/Antigravity/language_server.log` på macOS) visar `x509: certificate signed by unknown authority`, avvisar backend själv CA och korrigeringen nedan gäller inte. Se Kända begränsningar i §5.

Fix (båda stegen): exportera `NODE_EXTRA_CA_CERTS=<ca.crt>`** och starta om IDE från det skalet** , inte från skrivbordsikonen. Avsluta IDE helt först — Electron singleton-lås innebär att en andra lansering bara fokuserar den befintliga processen och den nya miljön ignoreras. Se §3.2. Detta speglar en öppen uppströmsrapport där en fristående agent arbetar genom en MITM men IDE varianten misslyckas under samma inställning.

### DNS inte förökas

Kontrollera att `/etc/hosts` har uppdaterats:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Spola DNS cache:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE inte upptäckt

Automatisk upptäckt använder vanliga installationsvägar. Om upptäckten misslyckas men IDE är installerad:

- Kontrollera om IDE binären är på en icke-standardplats
- Installationsguiden fungerar fortfarande —-detekteringsfel betyder bara att märket inte visar installationssökvägen

### Hanterarfel (uppströmshämtning misslyckas)

Om AgentBridge fångar upp men alla förfrågningar misslyckas:

1. Kontrollera att minst en leverantör är ansluten till `/dashboard/providers`
2. Kontrollera OmniRoute-serverloggar: `APP_LOG_LEVEL=debug` i `.env`
3. Verifiera `OMNIROUTE_BASE_URL` pekar till rätt routerslutpunkt (standard: `http://127.0.0.1:20128`)

---

## §7 API referens

Alla rutter är `LOCAL_ONLY` (enbart loopback, upprätthålls före auth) och `SPAWN_CAPABLE`. Se `src/server/authz/routeGuard.ts`.

Basväg: `/api/tools/agent-bridge/`

| Metod               | Väg                                            | Beskrivning                                                                                                                        |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Global serverstatus + per agent detection/status                                                                                   |
| GET                 | `/api/tools/agent-bridge/agents`               | Lista registrerade agenter (id, namn, värdar, lönsamhet, stat)                                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Tillstånd för en agent (målkonfiguration + detektion + lagrat tillstånd)                                                           |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Uppdatera `setup_completed` för agent                                                                                              |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Kör detektionssond för agent (`installed`, `version?`, `path?`)                                                                    |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS för agent (`{enabled: boolean}`)                                                                                |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Modellmappningar för agent                                                                                                         |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Byt ut modellmappningar                                                                                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Återställ standard: ta bort den här agentens DNS, rensa dess mappningar, återställ dess tillstånd (se §3.6)                        |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart server (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                  |
| GET                 | `/api/tools/agent-bridge/cert`                 | Certifieringsstatus (`exists`, `trusted`, `path`)                                                                                  |
| POST                | `/api/tools/agent-bridge/cert`                 | Lita på (installera) MITM-roten CA                                                                                                 |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Ta bort (ta bort) MITM-roten CA — idempotent (se §3.6)                                                                             |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Återskapa det aktiva certifikatet utan att ändra certifikatmodellen (legacy leaf, eller rot-CA rotation — se §3.1)                 |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Strömma det aktiva PEM-certifikatet för nedladdning (`ca.crt` under root-CA-modellen, `server.crt` på en legacy-leaf-installation) |
| GET                 | `/api/tools/agent-bridge/bypass`               | Lista förbikopplingsmönster (`default` + `user`)                                                                                   |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Ersätt användardefinierade bypass-mönster i grossistledet; servern läser dem när den startar                                       |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Ta bort ett enda användardefinierat bypass-mönster                                                                                 |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Capture-pipeline självtest (se §3.6)                                                                                               |
| POST                | `/api/tools/agent-bridge/repair`               | Ångra föräldralöst MITM-systemtillstånd (se §3.6)                                                                                  |
| GET                 | `/api/tools/agent-bridge/config`               | Exportera bärbar konfiguration JSON (se §3.7)                                                                                      |
| POST                | `/api/tools/agent-bridge/config`               | Importera bärbar konfiguration JSON (se §3.7)                                                                                      |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Få konfigurerad uppströms CA väg                                                                                                   |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Validera + persist uppströms CA sökväg                                                                                             |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Validera endast (torrkörning) en uppströms CA bana — kvarstår inte                                                                 |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY transparent-decrypt capture mode — se `docs/security/MITM-TPROXY-DECRYPT.md` (git; inte kompilerad till `/docs`)            |

Fullständiga OpenAPI-scheman: `docs/openapi.yaml` → tagg `AgentBridge`.

---

## §8 Färdplan

### Trae utredning

Trae är en relativt ny AI -kodningsassistent. Innan du implementerar en hanterare:

1. Identifiera binary/extension på VS Code / JetBrains marknadsplatser eller som en fristående app
2. Fånga trafik med mitmproxy för att upptäcka API värdar och slutpunktsformer
3. Bestäm autentiseringsmekanismen
4. Bedöm go/no-go baserat på TOS och API upptäckbarhet

Tills utredningen är klar visar Trae-kortet i instrumentpanelen en "Undersöker"-bricka med länken "Rapportera lönsamhet". Hanteringsstubben vid `src/mitm/handlers/trae.ts` kastar ett strukturerat `Not yet implemented` fel.

### Backlog-agenter (MITM krävs — ingen anpassad bas URL stöd)

Följande verktyg stöder inte anpassad bas URLs i sina nuvarande versioner, vilket gör MITM till den enda avlyssningsvägen. Viabilitetsbedömning väntar:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Källbild)
- **Amazon Q / Kiro CLI** (AWS berggrund — separat från Kiro IDE)
- **Cowork** (Anthropic desktop)

Obs: GitHub Copilot CLI ≥ v1.0.19 stöder `COPILOT_PROVIDER_BASE_URL` — använd direkt config istället för MITM för det verktyget.
