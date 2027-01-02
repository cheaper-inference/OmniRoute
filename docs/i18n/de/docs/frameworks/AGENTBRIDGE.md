# AgentBridge (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge ist der MITM-Proxy (Man-in-the-Middle) OmniRoute. Es fängt HTTPS Verkehr von IDE AI Agenten ab, zeichnet ihn im Traffic Inspector auf und sendet die Anfragen, die über eine Modellzuordnung verfügen, über die Routing-Engine von OmniRoute. Die Modellzuordnung funktioniert für Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code und Open Code. Für Kiro fängt AgentBridge nur `api.anthropic.com` ab, nicht die Hosts, die Kiro veröffentlicht. Cursor und Zed dienen nur der Gefangennahme und Trae wird noch untersucht. §4 enthält die Details für jeden Agenten.

**Dashboard-Standort:** `/dashboard/tools/agent-bridge`** Seitenleistengruppe:** Tools (nach Cloud Agents)** Siehe auch:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — überwacht den gesamten abgefangenen Datenverkehr in Echtzeit; `docs/security/MITM-TPROXY-DECRYPT.md` (git; nicht in `/docs` kompiliert) — der Linux TPROXY Transparent-Decrypt-Erfassungsmodus, der von der `/api/tools/agent-bridge/tproxy` Route gesteuert wird.

---

## §1 Übersicht

### Was ist AgentBridge?

Wenn ein IDE Agent (z. B. GitHub, Copilot, Cursor, Claude Code) einen API-Aufruf tätigt, stellt er eine direkte Verbindung zum Upstream AI Anbieter (OpenAI, Anthropic usw.) her. AgentBridge fängt diese Verbindung transparent auf der TLS-Ebene — ab, ohne dass eine Änderung der Agentenkonfiguration erforderlich ist. Eine Anfrage, deren Modell über eine gespeicherte Zuordnung verfügt, geht an OmniRoute; Alle anderen Anfragen werden unverändert an den ursprünglichen Anbieter weitergeleitet.

Das bedeutet, dass Sie:

- **Leiten Sie einen Agenten an einen anderen Anbieter weiter** (für die Agenten, die Mapping unterstützen, siehe §4): Copilot bittet um ein OpenAI Modell? Senden Sie es an Anthropic Claude, Gemini oder einen der 590 Anbieter von OmniRoute.
- **Modellzuordnungen anwenden** : `gemini-3-flash` → `claude-sonnet-4.7`, ohne den Agenten zu ändern.
- **Beobachten Sie den gesamten Agentenverkehr** : Jede abgefangene Anfrage wird an den [Verkehrsinspektor](./TRAFFIC_INSPECTOR.md) veröffentlicht.
- **Wenden Sie OmniRoute Resilienz an** : Combo-Routing, Leistungsschalter, Fallbacks und Kostenverfolgung funktionieren auch für die zugeordneten Anforderungen.

### Positionierung vs. Markt

| Besonderheit            | 9router | Anti-API | llm-Abfangjäger | **OmniRoute AgentBridge** |
| ----------------------- | :-----: | :------: | :-------------: | :-----------------------: |
| Antigravity             |    ✓    |    ✓     |        —        |             ✓             |
| GitHub Copilot          |    ✓    |    ✓     |        —        |             ✓             |
| Kiro (AWS)              |    ✓    |    ✓     |        —        |    Begrenzt (siehe §4)    |
| OpenAI Codex            |    —    |    ✓     |        —        |             ✓             |
| Cursor IDE              |    ✓    |    ✓     |        —        |        Nur Capture        |
| Zed Industries          |    —    |    ✓     |        —        |        Nur Capture        |
| Claude Code             |    —    |    —     |        ✓        |             ✓             |
| Code öffnen             |    —    |    —     |        ✓        |             ✓             |
| Trae                    |    —    |    —     |        —        |       🔍 ermittelt        |
| Armaturenbrett UI       |    ✓    |    ✗     |        ✗        |             ✓             |
| Verkehrsinspektor       |    ✗    |    ✗     |        ✓        |             ✓             |
| OmniRoute Routing       |    ✗    |    ✗     |        ✗        |             ✓             |
| Modellzuordnung UI      |    ✗    |    ✗     |        ✗        |             ✓             |
| Bypass-Liste            |    ✗    |    ✗     |        ✓        |             ✓             |
| Upstream- CA Zertifikat |    ✗    |    ✗     |        ✓        |             ✓             |

---

## §2 Architektur

### 2.1 Komponentenübersicht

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

### 2.2 MITM Server (`src/mitm/server.cjs`)

Der zentrale MITM Server wird als untergeordneter Node.js CJS Prozess ausgeführt (um ein Umschreiben der vorhandenen CJS Codebasis zu vermeiden). Es:

- Hört auf Port 443 (erfordert Privilegien oder `authbind`/`setcap`)
- Empfängt CONNECT Tunnel vom OS (über die `/etc/hosts` DNS-Umleitung)
- Erstellt per SNI TLS Zertifikate, die vom AgentBridge CA (`DATA_DIR/mitm/ca.crt`) signiert wurden.
- Löst den Zielagenten nach Host-Header über `targets/index.ts` Registrierung auf
- Wird über HTTP an `http://127.0.0.1:20128` an die TypeScript Handlerschicht gesendet

`TARGET_HOSTS` wird von `DATA_DIR/mitm/targets.json` geladen (von `targets/index.ts` beim Booten geschrieben) und ermöglicht dynamische Aktualisierungen ohne Neustart des CJS Servers.

> **Root-CA-Modell (#6684).** Die obige Beschreibung „per-SNI-cert-signed-by-a-CA“ ist das in #6684 hinzugefügte persistente Root-CA-Modell (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, Wiederverwendung der bereits für TPROXY in `src/mitm/tproxy/dynamicCert.ts` bewährten CA/leaf-Kryptowährung) — ersetzt das ältere einzelne statische selbstsignierte Blatt (`src/mitm/cert/generate.ts`, immer noch nur für die Antigravity-Hosts gültig), das ein bloßes `server.crt`/`server.key` Paar auf der Festplatte anzeigt.** Migrationsverhalten** : eine Neuinstallation (kein vorheriges `server.crt`) erhält automatisch das Root-CA-Modell; Eine Installation, die dem alten statischen Blatt bereits vertraut hat, verwendet es weiterhin, bis der Operator `MITM_ROOT_CA_ENABLED=true` festlegt und die Brücke neu startet (`src/mitm/cert/migration.ts` ist die reine Entscheidungsfunktion — ein vertrauenswürdiges MITM CA, für das ein Blatt signiert werden kann** beliebig** Der Host ist wesentlich leistungsfähiger als das alte feste SAN-Blatt, sodass der Switch bei einer bereits vertrauenswürdigen Installation nie stumm bleibt. Das CA-Zertifikat wird im selben `omniroute-mitm.crt` Trust-Store-Slot installiert, den das alte Blatt verwendet hat (`cert/install.ts::installCaCert`). — keine Dual-Trust-Bereinigung erforderlich.

### 2.3 Handler-Basis (`src/mitm/handlers/base.ts`)

Alle Agent-Handler erweitern `MitmHandlerBase`:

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

Jeder Handler ruft vor dem Proxying `hookBufferStart()` und nach Abschluss `hookBufferUpdate()` auf. Diese pushen `InterceptedRequest` Einträge in `globalTrafficBuffer` (siehe [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Zielregister (`src/mitm/targets/`)

Jeder Agent verfügt über eine deklarative Zieldatei:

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

Die Registrierung (`targets/index.ts`) exportiert `ALL_TARGETS` und gibt beim Booten `DATA_DIR/mitm/targets.json` aus.

### 2.5 Passthrough- und Bypass-Liste (`src/mitm/passthrough.ts`)

**Bypass-Liste** (zuerst geprüft, mit Vorrang vor der Zielübereinstimmung):

- Standardmuster: Banking-Hosts, `.gov.`, OAuth/SSO-Anbieter (Okta, Auth0) usw.
- Benutzermuster: in der DB Tabelle `agent_bridge_bypass` gespeichert
- Umgangene Hosts erhalten einen transparenten TCP Tunnel, — TLS ist** nie entschlüsselt**

**Passthrough-Standard** (keine Zielübereinstimmung und nicht im Bypass):

- Empfängt auch einen TCP Tunnel — Verbindungen werden niemals unterbrochen
- Verhindert, dass der AgentBridge den allgemeinen System- HTTPS-Verkehr stört

Routing-Priorität:

```
bypass list → target match → passthrough
```

### 2.6 Upstream- CA Zertifikat (`src/mitm/upstreamTrust.ts`)

Für Unternehmensnetzwerkumgebungen mit einem benutzerdefinierten CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Wenn diese Option festgelegt ist, wird der globale Dispatcher von `undici` mit dem zusätzlichen CA Zertifikat konfiguriert, sodass AgentBridge Upstream-Anbieter über unternehmenseigene TLS Terminierungs-Proxys erreichen kann.

### 2.7 Geheimmaskierung (`src/mitm/maskSecrets.ts`)

Der unabhängige Reinraumscanner wird auf Anforderungstexte und Berechtigungsnachweis-Header angewendet** vor** Sie gelangen in den Traffic Inspector-Puffer oder ein beliebiges Protokoll. Es führt einen einzelnen linearen Durchgang durch:

- `sk-` / `ak-` / `pk-`-Präfix-Token (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` Anmeldeinformationen, mit Vorrang für ganze Token
- Generische lange undurchsichtige Token (≥ 40 Zeichen), einschließlich gepunkteter und aufgefüllter Formen

`sanitizeHeaders()` schreibt beibehaltene Namen in Kleinbuchstaben, verknüpft Array-Werte deterministisch, löscht die gemeinsam genutzte hop-by-hop/framing Denylist (einschließlich Proxy-Authentifizierung), schwärzt `cookie` und `set-cookie` vollständig und delegiert Anmeldeinformationswerte an den Scanner.

---

## §3 Einrichtung

### 3.1 Start/stop der MITM Server

Verwenden Sie die AgentBridge Serverkarte bei `/dashboard/tools/agent-bridge`:

| Aktion                     | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Starten Sie den Server     | Erzeugt `src/mitm/server.cjs` auf Port 443. Unter dem Root-CA-Modell erstellt es `ca.crt` beim ersten Start und vertraut dem aktiven Zertifikat, wenn ein Sudo-Passwort verfügbar ist                                                                                                                                                                                                                                                                |
| Stoppen Sie den Server     | Beendet den untergeordneten Prozess ordnungsgemäß                                                                                                                                                                                                                                                                                                                                                                                                    |
| Starten Sie den Server neu | + Start stoppen (nimmt Zieländerungen und ein neu generiertes Zertifikat auf)                                                                                                                                                                                                                                                                                                                                                                        |
| Vertrauenszertifikat       | Installiert das aktive Zertifikat im OS Truststore: `DATA_DIR/mitm/ca.crt` unter dem Root-CA-Modell, `DATA_DIR/mitm/server.crt` bei einer Legacy-Leaf-Installation                                                                                                                                                                                                                                                                                   |
| Zertifikat herunterladen   | Lädt das aktive Zertifikat für die manuelle Installation herunter (`omniroute-mitm-ca.crt` = `ca.crt` oder `omniroute-mitm.crt` = `server.crt` bei einer Legacy-Leaf-Installation).                                                                                                                                                                                                                                                                  |
| Zertifikat neu generieren  | Ändert niemals das Zertifikatsmodell. Legacy-Leaf-Installation: erstellt ein neues `server.crt`/`server.key` (starten Sie den Server neu, um es bereitzustellen). Root-CA-Modell: rotiert `ca.crt`/`ca.key`, wird abgelehnt, während der Server läuft; Eine vertrauenswürdige alte CA wird zuerst nicht vertrauenswürdig (benötigt das Sudo-Passwort), oder die Rotation wird abgebrochen. Clients müssen dem neuen CA anschließend wieder vertrauen |

### 3.2 Vertrauen Sie dem Zertifikat

Das AgentBridge CA Zertifikat muss vom OS als vertrauenswürdig eingestuft werden, bevor IDEs die MITM Verbindung akzeptiert.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (Schlüsselanhänger):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Oder verwenden Sie die Schaltfläche „Zertifikat vertrauen“ im Dashboard (führt den entsprechenden Befehl für Ihr OS aus, bei Bedarf mit sudo-Eingabeaufforderung).

#### Elektronenbasiertes IDEs ignoriert den OS Truststore (`NODE_EXTRA_CA_CERTS`).

Einige IDEs — insbesondere**Antigravity IDE** , und andere Electron / VS-Code abgeleitete Apps — bündeln ihre eigene Node.js Laufzeitumgebung** konsultiert nicht den OS Trust Store** für ausgehende `fetch` /HTTPS. Für den nativen IDE reicht es aus, dem CA auf der OS/NSS-Ebene zu vertrauen** Backend** (z. B. ein Go-Sprachserver, der das OS CA Bundle verwendet. Es wurde berichtet, dass der in Antigravity 2.25.0 auf macOS ein vom Betriebssystem vertrauenswürdiges CA ablehnt, siehe Bekannte Einschränkungen in §5), aber der**Electron-Frontend** wird immer noch fehlschlagen TLS — es erscheint als ob die App _abgemeldet_ ist oder einen _"Verbindungsfehler"_ anzeigt, obwohl das MITM Protokoll die Bootstrap-Aufrufe des Backends anzeigt, `200` zurückgeben. Es sind zwei Schritte erforderlich, und beide sind wichtig:

1. Richten Sie die Laufzeit explizit auf die CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Starten Sie den IDE von dieser Shell aus.** Das Starten über das Desktopsymbol/Dock/Startmenü funktioniert** nicht** Shell-Exporte erben, und `~/.config/environment.d/*.conf` gilt nur nach einer neuen grafischen Anmeldung. Beenden Sie IDE zunächst vollständig. Die Singleton-Sperre von — Electron bedeutet, dass bei einem zweiten Start nur der vorhandene Prozess fokussiert und die neue Umgebung ignoriert wird.

Der obige Schritt „OS-Trust + NSS bleibt erforderlich (der von einigen Authentifizierungsflüssen verwendete Chromium-Netzwerkstapel liest den benutzerspezifischen NSS Speicher und verfügt über eigene statische Pins für `*.googleapis.com`, die ein lokal vertrauenswürdiges CA überschreibt). `NODE_EXTRA_CA_CERTS` deckt den Knoten `fetch`-Pfad darüber ab.

### 3.3 DNS-Routing

Für jeden Agenten, den Sie abfangen möchten, müssen seine API Hosts in `127.0.0.1` aufgelöst werden. AgentBridge verwaltet `/etc/hosts`-Einträge automatisch, wenn Sie DNS für einen Agenten im Setup-Assistenten umschalten.

Beispiel `/etc/hosts` Einträge für GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Modellzuordnung

Verwenden Sie die Modellzuordnungstabelle in jeder Agentenkarte, um Quell- → Zielzuordnungen zu definieren:

| Quellmodell (agentnativ) | Zielmodell (OmniRoute) |
| ------------------------ | ---------------------- |
| `gpt-4o`                 | `claude-sonnet-4.7`    |
| `*` (Platzhalter)        | `claude-haiku-4.7`     |

Wildcard `*` ordnet jedes nicht erkannte Modell dem angegebenen Ziel zu. Bleibt in der `agent_bridge_mappings` Tabelle bestehen.

Der Proxy wendet Zuordnungen nur auf die in `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`) aufgeführten Pfade an, verglichen mit ganzen Pfaden. Ausnahme ist Antigravity : Jeder Pfad, der `:generateContent` oder `:streamGenerateContent` Übereinstimmungen enthält. Alle anderen Anfragen gehen unverändert an den eigenen Anbieter des Agenten. Agenten markiert** Nur Capture** in §4 haben keinen solchen Pfad: Ihre Anfragen erscheinen im Traffic Inspector, aber eine Zuordnung hat keine Auswirkung auf sie.

Für Antigravity hat eine hier gespeicherte Zuordnung Vorrang vor derjenigen, die die CLI-Codepage oder die Modellsynchronisierung für dasselbe Modell speichert, und eine hier gespeicherte `*` hat Vorrang vor einer ihrer Zuordnungen. Der auf der CLI-Codeseite festgelegte Argumentationsaufwand gilt weiterhin, bis die Zuordnungen der Antigravity-Karte erneut gespeichert werden.

> **Tipp — entdecken Sie das echte Modell des Agenten IDs.** Ein IDE kann Modellnamen senden, die sich von seinen UI-Bezeichnungen unterscheiden und die sich zwischen den Hauptversionen ändern. Zum Beispiel**Antigravity 2** sendet `gemini-3.1-pro-low`, `gemini-pro-agent` und `gemini-3.1-flash-lite` über die Leitung — nicht das in älteren Dokumenten gezeigte `gemini-2.5-pro`. Senden Sie einen Chat ohne passende Zuordnung: Der MITM protokolliert den genauen eingehenden `model:` und leitet die Anfrage weiter. Ordnen Sie diesen Literalwert zu, dann wird die nächste Anfrage abgefangen und an Ihr Ziel weitergeleitet.

### 3.5 Risikohinweis

AgentBridge fängt Anmeldeinformationen (OAuth Tokens, API Schlüssel) ab, die der IDE zur Authentifizierung bei Upstream-Anbietern verwendet. Diese sind** vor der Protokollierung maskiert** (siehe §2.7), sind aber für MITM Ebene von OmniRoute sichtbar. Bei der ersten Aktivierung jedes Agenten wird ein abweisbares Risikohinweismodal angezeigt.

### 3.6 Wartung und Diagnose

Das Dashboard zeigt a** Wartung und Diagnose** Karte (`AgentBridgeMaintenanceCard`, in `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`), die betriebsbereite MITM Routen anzeigt, die zuvor kein UI hatten. Der Untertitel lautet: _ „Testen Sie die Capture-Pipeline selbst, machen Sie den verbleibenden Systemstatus rückgängig und verschieben Sie Ihr Setup zwischen Computern.“_ Die Karten-Client-Helfer leben in `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Taste                         | Route                                  | Was es bewirkt                                                                                                                                                                                                                |
| ----------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnostizieren**           | `GET /api/tools/agent-bridge/diagnose` | Führt den Capture-Pipeline-Selbsttest aus und zeigt einen Bericht pro Prüfung an (✓/✗ + Remediation Hint).                                                                                                                    |
| **Reparieren**                | `POST /api/tools/agent-bridge/repair`  | Macht den verwaisten MITM Systemstatus (DNS Spoof-Einträge, Root- CA, System-Proxy) rückgängig, der durch einen Absturz oder SIGKILL entstanden ist. Idempotent — meldet „Nichts zu reparieren“, wenn der Zustand sauber ist. |
| **CA entfernen**              | `DELETE /api/tools/agent-bridge/cert`  | Hebt die Vertrauenswürdigkeit auf und entfernt das MITM Root- CA aus dem OS-Trust-Store (explizit, idempotent). Wird nur angezeigt, wenn CA derzeit vertrauenswürdig ist. erfordert ein inline „Remove CA?“ Bestätigung.      |
| **Konfiguration exportieren** | `GET /api/tools/agent-bridge/config`   | Lädt die tragbare Konfiguration JSON herunter (siehe §3.7).                                                                                                                                                                   |
| **Konfiguration importieren** | `POST /api/tools/agent-bridge/config`  | Lädt eine zuvor exportierte Konfigurations- JSON hoch (siehe §3.7).                                                                                                                                                           |

Jede Agentenkarte hat auch ihre eigene** Standard wiederherstellen** Schaltfläche (`POST /api/tools/agent-bridge/agents/{id}/reset`) — ein Rückgängigmachen mit einem Klick pro Agent, das nur die Hosts dieses Agents entspooft, seine gespeicherten Modellzuordnungen löscht und seinen `dns_enabled`/`setup_completed` Status zurücksetzt, sodass der IDE nach dem vollständigen Neustart wieder mit dem echten Upstream kommuniziert. Das tut es** nicht** Berühren Sie den gemeinsam genutzten MITM-Server oder Root- CA (andere Agenten sind möglicherweise immer noch auf sie angewiesen) — Diese bleiben über die Serverkarte und das erreichbar** CA entfernen** Aktion oben. Auf Windows wird außerdem nach besten Kräften `ipconfig /flushdns` ausgeführt, da der Windows DNS Client Hosts-Dateieinträge zwischenspeichert und andernfalls keinen gerade entfernten Spoof verwirft.

**Diagnoseprüfungen** (`summarizeDiagnostics()` in `src/mitm/inspector/diagnostics.ts`). Die Route führt für jeden die effektive Sonde aus und speist die booleschen Werte in den reinen Summierer ein; Es wird ein einzelnes `healthy`-Urteil sowie ein Hinweis pro Fehler zurückgegeben:

| Namen prüfen       | Was es überprüft                                                    | Hinweis auf Misserfolg                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Der MITM-Serverprozess ist aktiv                                    | „Der MITM-Server läuft nicht. Starten Sie ihn über die Registerkarte AgentBridge.“                                                                                                    |
| `server-reachable` | Der MITM-Server akzeptiert Verbindungen an seinem Port (TCP-Probe). | „Der MITM-Server akzeptiert keine Verbindungen an seinem Port. Überprüfen Sie, ob der Port frei ist und Sie über die Berechtigung zum Binden verfügen.“                               |
| `cert-exists`      | Das MITM Zertifikat wurde auf der Festplatte generiert              | „Es wurde noch kein MITM Zertifikat generiert. Generieren Sie eines über die Registerkarte AgentBridge.“                                                                              |
| `cert-trusted`     | Der MITM Root CA befindet sich im OS Truststore                     | „Der MITM-Stamm CA wird vom OS-Speicher nicht als vertrauenswürdig eingestuft, sodass das Abfangen TLS fehlschlägt. Vertrauen Sie dem Zertifikat auf der Registerkarte AgentBridge “. |
| `dns-configured`   | Ziel-Hostnamen werden in `/etc/hosts` gefälscht                     | „Zielhostnamen werden in /etc/hosts nicht gefälscht, sodass der Datenverkehr nie den Proxy erreicht. Aktivieren Sie DNS für die Agenten, die Sie erfassen möchten.“                   |

**Banner des verwaisten Staates:** Wenn die Seite einen Zustand erkennt, der durch einen Absturz zurückgeblieben ist (DNS spoof / CA / System-Proxy), zeigt die Karte ein gelbes Banner — _ „Eine vorherige Sitzung hat den Systemstatus zurückgelassen (DNS spoof, CA oder System-Proxy). Führen Sie Repair aus, um ihn zu bereinigen.“_ — und hebt den hervor** Reparieren** Taste. `Repair` ist das Analogon der Anwendungsschicht zum `--cleanup`-Flag von ProxyBridge(es wird in `src/mitm/manager.ts` an `repairMitm()` delegiert).

> Der MITM-Stamm CA bleibt im gesamten stop/start installiert, um wiederholte Sudo-Eingabeaufforderungen zu vermeiden (dasselbe Verhalten wie mitmproxy/Charles). Daher ist das Entfernen explizit** CA entfernen** Aktion statt etwas, das beim Anhalten automatisch passiert.

### 3.7 Tragbare Konfiguration import/export

AgentBridge kann das serialisieren** Vom Bediener einstellbar** Zustand in einen versionierten JSON Blob, sodass ein Setup auf mehreren Computern repliziert werden kann. Der Serialisierer ist `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), validiert durch `AgentBridgeConfigSchema`.

Der Export umfasst genau drei Teile (integrierte Standardwerte sind absichtlich vorhanden).**NOT** exportiert, daher werden sie beim Import niemals dupliziert oder bekämpft):

| Feld             | Quelle                                                                | Notizen                                                                               |
| ---------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `bypassPatterns` | Benutzerdefinierte Bypass-Muster (`agent_bridge_bypass`)              | Standard- bank/gov/okta-Muster sind ausgeschlossen                                    |
| `customHosts`    | Benutzerdefinierte Traffic Inspector-Hosts (`inspector_custom_hosts`) | jeweils: `{ host, kind: "llm"\|"app"\|"custom", label? }`                             |
| `agentMappings`  | Modellzuordnungen pro Agent (`agent_bridge_mappings`)                 | `{ [agentId]: [{ source, target }] }` für jeden Agenten, der über Zuordnungen verfügt |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Verhalten importieren** (`POST /api/tools/agent-bridge/config`): Umgehungsmuster und Zuordnungen pro Agent** Großhandel ersetzen** ; Benutzerdefinierte Hosts werden hinzugefügt** idempotent** (`INSERT OR IGNORE`). Eine Datei, die dasselbe Modell mehr als einmal für einen Agenten abbildet, wird mit `400` abgelehnt und es wird nichts gespeichert. In der Antwort wird angegeben, wie viele davon jeweils angewendet wurden:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Was ist**NOT** In der Konfiguration: Server-Ausführungsstatus, Zertifikatspfade, DNS-Status pro Agent, Upstream CA Pfad und TPROXY Einstellungen —. Dabei handelt es sich um host/runtime Status, nicht um tragbare Einstellungen.

---

## §4 Referenz pro Agent

| #   | Agent              | Status             | Hosts abgefangen                                                   | Die Modellzuordnung gilt für                                                    | Authentifizierungstyp |
| --- | ------------------ | ------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------------------- | --------------------- |
| 1   | **Antigravity**    | ✅ Unterstützt     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                    | Firebase OAuth        |
| 2   | **Kiro (AWS)**     | Begrenzt (1)       | `api.anthropic.com`                                                | `/v1/messages`                                                                  | AWS SigV4             |
| 3   | **GitHub Copilot** | ✅ Unterstützt     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                               | GitHub OAuth          |
| 4   | **OpenAI Codex**   | ✅ unterstützt (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`           | OpenAI-Schlüssel      |
| 5   | **Cursor IDE**     | Nur erfassen (3)   | `api2.cursor.sh`                                                   | —                                                                               | Cursor OAuth          |
| 6   | **Zed Industries** | Nur erfassen (4)   | `api.zed.dev`                                                      | —                                                                               | Zed OAuth             |
| 7   | **Claude Code**    | ✅ unterstützt (1) | `api.anthropic.com` (Opt-in)                                       | `/v1/messages`                                                                  | Anthropic-Schlüssel   |
| 8   | **Code öffnen**    | ✅ Unterstützt     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` unter `/zen/v1` und `/zen/go/v1` | API-Schlüssel         |
| 9   | **Trae**           | 🔍 ermittelt       | TBD — siehe §8                                                     | —                                                                               | TBD                   |
| 10  | **GHE Copilot**    | ✅ unterstützt (5) | die Hosts Ihrer GHE Copilot-Verbindung                             | Gleiche Pfade wie GitHub Copilot                                                | GitHub OAuth          |

Die Zuordnungsspalte wurde überprüft, indem jeder Pfad über den Proxy mit gefälschten Servern gesendet wurde, nicht mit den eigenen Anwendungen der Agenten.

1. Kiro und Claude Code teilen sich `api.anthropic.com`. Eine Anfrage, deren `User-Agent` mit `claude-cli/` oder `claude-code/` beginnt, gehört zu Claude Code; Jede andere Anfrage an diesen Host gehört Kiro. Während die Claude Code-Karte keine Zuordnung zu einem Ziel hat, verwendet Claude Code die Zuordnungen der Kiro-Karte, sodass das Stoppen für Claude Code das Löschen beider Karten erfordert. In [der Firewall-Dokumentation](https://kiro.dev/docs/privacy-and-security/firewalls/) von Kiro ist `api.anthropic.com` nicht aufgeführt. es listet `runtime.<region>.kiro.dev` und `q.<region>.amazonaws.com`, die AgentBridge nicht abfängt.
2. Nur HTTP Anfragen. Codex versucht zuerst einen WebSocket ; Der Proxy lehnt es mit `426` ab und Codex verwendet dann HTTP für die Sitzung (lesen Sie die Quelle von Codex 0.180.0 ein). Ein ZSTD-Körper, der sich über 16 MiB hinaus ausdehnt, wird nicht zugeordnet.
3. Der Cursor IDE kommuniziert mit `api2.cursor.sh` über Connect/gRPC protobuf, den der Proxy nicht liest.
4. Der eigene Zed Anbieter von OmniRoute ruft `cloud.zed.dev` auf, was AgentBridge nicht abfängt.
5. **Starten Sie DNS** fügt diese Hosts nicht zu `/etc/hosts` hinzu, da der Agent keinen festen Host hat. Fügen Sie die Einträge selbst hinzu.

### Schritte des Einrichtungsassistenten (pro Agent)

Jede Agentenkarte verfügt über einen dreistufigen Einrichtungsassistenten:

1. **Überprüfen Sie die Voraussetzungen** — Server läuft? Vertrauenswürdiges Zertifikat? IDE installiert (automatisch erkannt)?
2. **DNS aktivieren** — Fügt `/etc/hosts` Einträge hinzu (erfordert sudo). Zeigt genau an, welche Zeilen hinzugefügt werden.
3. **Kartenmodelle** — Optionale Modellzuordnungstabelle. Wildcards akzeptiert.

### Agentenerkennung

Für die Agenten 1–8 versucht AgentBridge, IDE-Installation automatisch zu erkennen:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Die Erkennung verwendet betriebssystemspezifische Pfade und binäre Prüfungen (z. B. `code --list-extensions | grep github.copilot` für Copilot, `~/.config/antigravity/` für Antigravity).

---

## §5 Sicherheit

### Es gelten strenge Regeln

| Regel                             | Anwendung                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| **#12** `sanitizeErrorMessage`    | Alle Handlerfehler werden vor dem Antwort- oder Puffereintrag bereinigt                                            |
| **#13** Shell-Env-Passing         | `/etc/hosts`-Änderungen verwenden die `env` Option — keine String-Interpolation von Pfaden                         |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` ist LOCAL_ONLY + SPAWN_CAPABLE — Loopback, das vor der Authentifizierung erzwungen wird |

### Bypass-Liste für sensible Hosts

Die Umgehungsliste stellt sicher, dass Finanzinstitute, OAuth/SSO-Anbieter und andere sensible Hosts geschützt sind** nie entschlüsselt** . Ihr TLS Verkehr verläuft als transparenter TCP Tunnel — OmniRoute sieht niemals den Klartext.

Zu den Standard-Bypass-Mustern gehören:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Apple-Systemdienste)

Vom Benutzer hinzugefügte Umgehungsmuster werden in `agent_bridge_bypass` Tabelle gespeichert und haben Vorrang vor allem.

### Geheime Maskierung

`maskSecrets()` von `src/mitm/maskSecrets.ts` wird angewendet:

- Auf jeden Anfragetext vor `TrafficBuffer.push()`
- In jedem Header vor der Protokollierung oder Übertragung

Muster: `sk-`/`ak-`/`pk-`-Präfix-Token, `Bearer` Token und generische Token ≥ 40 Zeichen.

### Upstream- CA Zertifikat

Wenn `AGENTBRIDGE_UPSTREAM_CA_CERT` festgelegt ist, wird die Datei beim Start gelesen. Wenn der Pfad vorhanden ist, die Datei jedoch nicht lesbar ist, protokolliert AgentBridge einen eindeutigen Fehler und verweigert den Start (verhindert stille TLS Fehler in Unternehmensumgebungen).

### Bekannte Einschränkungen

- **Port 443 erfordert Privilegien** : Auf Linux benötigt AgentBridge `setcap 'cap_net_bind_service=+ep'` in der Node-Binärdatei oder wird über `authbind` ausgeführt. Der Setup-Assistent zeigt betriebssystemspezifische Anweisungen an.
- **IDE Neustart erforderlich** : Nach DNS-Umleitung muss IDE neu gestartet werden, damit die neue Hostauflösung wirksam wird.
- **Hartcodierte OAuth-Tokens** : Einige Agenten (Kiro, Antigravity) speichern OAuth Aktualisierungstoken lokal. Diese sind für AgentBridge transparent. — sieht in jeder Anfrage das Bearer-Token, das vor der Protokollierung maskiert wird.
- **Electron Frontends benötigen `NODE_EXTRA_CA_CERTS`** : IDEs, dessen Frontend auf einer gebündelten Node/Electron-Laufzeit läuft, ignoriert den OS/NSS Trust Store und muss von einer Shell mit gesetztem `NODE_EXTRA_CA_CERTS` gestartet werden (siehe §3.2). Symptom bei Fehlen: Das IDE Backend authentifiziert sich (MITM zeigt `200`-S an), aber UI bleibt abgemeldet.
- **Antigravity 2.25.0 auf macOS: Der Sprachserver akzeptiert die Bridge CA nicht** : In einem Bericht zu Antigravity 2.25.0 (#18016) schlägt Go `language_server` mit `x509: certificate signed by unknown authority` fehl, während `security verify-cert` und `curl` das Bridge-Zertifikat auf demselben Computer akzeptieren. Die Binärdatei enthält eine eingebettete Google Root-Liste und verfügt über kein Flag für benutzerdefinierte Roots. Seine Zeichenfolgen benennen ein `ca_cert_path` Feld, es wurde jedoch nichts gefunden, das es festlegt. Es ist keine unterstützte Möglichkeit bekannt, diesen Build dazu zu bringen, die Brücke CA zu akzeptieren, daher kann AgentBridge sie nicht abfangen. Andere Antigravity Versionen und andere Plattformen wurden nicht überprüft.
- **Eine Zuordnung kann nicht auf einen Anbieter abzielen, den OmniRoute auf dem eigenen Host des Agenten erreicht** : Zum Beispiel wird Codex einem `codex/`-Modell (`chatgpt.com`) zugeordnet, wenn OmniRoute auf dem Computer ausgeführt wird, dessen DNS umgeleitet wird. Die eigene Anfrage von OmniRoute kommt dann an den Proxy zurück. Beim Zertifikat schlägt es fehl. Wenn OmniRoute mit `NODE_EXTRA_CA_CERTS` gestartet wurde, das auf die Brücke CA zeigt, wird die Anfrage durchlaufen oder ohne Ende wiederholt, wenn das von OmniRoute angeforderte Modell ebenfalls zugeordnet ist. Zuordnung zu einem Anbieter auf einem anderen Host.
- **Mehrere Installationen desselben IDE sind unabhängig** : Eine Systeminstallation (z. B. `/usr/share/antigravity/antigravity`) und eine benutzerlokale „Vollständige“ Installation (z. B. `~/AntigravityIDE_Full/antigravity-ide`) sind separate Prozesse mit ihren eigenen Laufzeiten — muss jeweils mit injiziertem CA neu gestartet werden. Identifizieren Sie vor dem Neustart anhand des Binärpfads, welches Programm ausgeführt wird.
- **Die Identität wird durch die Systemeingabeaufforderung des Agenten festgelegt, nicht durch das Routing-Modell** : Wenn Sie das Modell eines Agenten einem anderen Anbieter zuordnen, beansprucht die Antwort immer noch die native Identität des Agenten ( Antigravity antwortet z. B. „Ich werde von Gemini unterstützt“), da IDE diese in die Systemeingabeaufforderung einfügt. Bestätigen Sie das echte Backend in `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), nicht indem Sie das Modell fragen, wer es ist.

---

## §6 Fehlerbehebung

### Konflikt mit Port 443

Wenn ein anderer Prozess bereits Port 443 überwacht (Webserver, VPN usw.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Oder verschieben Sie den anderen Dienst auf einen anderen Port. AgentBridge selbst kann nicht verschoben werden: Die DNS Umleitung sendet die Hosts des Agenten an `127.0.0.1`, behält aber den Zielport bei, sodass der Proxy auf 443 lauschen muss. OmniRoute startet ihn immer dort, und `MITM_LOCAL_PORT` ändert daran nichts.

### Zertifikat nicht vertrauenswürdig

Wenn der IDE nach dem Start AgentBridge TLS Fehler anzeigt:

1. Überprüfen Sie, ob das Zertifikat installiert wurde: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) oder `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Einige Apps unterhalten ihren eigenen Truststore (Firefox, Chrome auf Linux). Führen Sie „Trust Cert“ erneut aus und überprüfen Sie den NSS/Firefox-specific Zertifikatspeicher.
3. Starten Sie den IDE neu, nachdem Sie — während der Übertragung vertrauen. TLS Sitzungen verwenden den alten Vertrauensstatus.

### IDE hat sich abgemeldet / „Verbindungsfehler“ trotz vertrauenswürdigem CA

Symptom: Nach der Umleitung DNS und dem Vertrauen in CA wird ein Electron-basiertes IDE (z. B. Antigravity) geöffnet** abgemeldet** oder zeigt einen authentication/connection Fehler an, das MITM Protokoll zeigt jedoch die Bootstrap-Aufrufe (`loadCodeAssist`, `fetchAvailableModels`, …), die `200` zurückgeben.

Ursache: die IDE's** Die gebündelte Node/Electron-Laufzeit ignoriert den OS Truststore** . Das native Backend (ein Go-Sprachserver) vertraut dem OS CA und authentifiziert, aber das Electron Frontend — nicht, sodass der UI davon ausgeht, dass es offline ist.

Wenn im Protokoll des Sprachservers (`~/Library/Logs/Antigravity/language_server.log` auf macOS) `x509: certificate signed by unknown authority` angezeigt wird, lehnt das Backend selbst den CA ab und der folgende Fix wird nicht angewendet. Siehe Bekannte Einschränkungen in §5.

Fix (beide Schritte): `NODE_EXTRA_CA_CERTS=<ca.crt>` exportieren** und starten Sie den IDE von dieser Shell aus neu** , nicht über das Desktopsymbol. Beenden Sie IDE zunächst vollständig. Die Singleton-Sperre von — Electron bedeutet, dass bei einem zweiten Start nur der vorhandene Prozess fokussiert und die neue Umgebung ignoriert wird. Siehe §3.2. Dies spiegelt einen offenen Upstream-Bericht wider, bei dem ein eigenständiger Agent über ein MITM arbeitet, die IDE Variante jedoch unter demselben Setup fehlschlägt.

### DNS nicht propagiert

Überprüfen Sie, ob `/etc/hosts` aktualisiert wurde:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

DNS-Cache leeren:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE nicht erkannt

Die automatische Erkennung verwendet gängige Installationspfade. Wenn die Erkennung fehlschlägt, IDE jedoch installiert ist:

- Überprüfen Sie, ob sich die IDE Binärdatei an einem nicht standardmäßigen Speicherort befindet
- Der Setup-Assistent funktioniert immer noch. Ein Fehler — der Erkennung bedeutet lediglich, dass auf dem Badge der Installationspfad nicht angezeigt wird

### Handlerfehler (Upstream-Abruf schlägt fehl)

Wenn AgentBridge abfängt, aber alle Anfragen fehlschlagen:

1. Stellen Sie sicher, dass mindestens ein Anbieter mit `/dashboard/providers` verbunden ist
2. Überprüfen Sie OmniRoute Serverprotokolle: `APP_LOG_LEVEL=debug` in `.env`
3. Überprüfen Sie, ob `OMNIROUTE_BASE_URL` auf den richtigen Router-Endpunkt verweist (Standard: `http://127.0.0.1:20128`).

---

## §7 API Referenz

Alle Routen sind `LOCAL_ONLY` (nur Loopback, vor der Authentifizierung erzwungen) und `SPAWN_CAPABLE`. Siehe `src/server/authz/routeGuard.ts`.

Basispfad: `/api/tools/agent-bridge/`

| Verfahren           | Weg                                            | Beschreibung                                                                                                                                     |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET                 | `/api/tools/agent-bridge/state`                | Globaler Serverstatus + pro Agent detection/status                                                                                               |
| GET                 | `/api/tools/agent-bridge/agents`               | Registrierte Agenten auflisten (ID, Name, Hosts, Lebensfähigkeit, Status)                                                                        |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Status eines Agenten (gespeicherter Status der Zielkonfiguration, +-Erkennung, + )                                                               |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | `setup_completed` für Agent aktualisieren                                                                                                        |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Erkennungsprobe für Agent ausführen (`installed`, `version?`, `path?`)                                                                           |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS für Agent (`{enabled: boolean}`)                                                                                              |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Modellzuordnungen für Agenten                                                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Modellzuordnungen ersetzen                                                                                                                       |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Standard wiederherstellen: DNS dieses Agenten entfälschen, seine Zuordnungen löschen, seinen Status zurücksetzen (siehe §3.6)                    |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart Server (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                                |
| GET                 | `/api/tools/agent-bridge/cert`                 | Zertifikatsstatus (`exists`, `trusted`, `path`)                                                                                                  |
| POST                | `/api/tools/agent-bridge/cert`                 | Vertrauen (installieren) Sie den MITM Root CA                                                                                                    |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Vertrauen Sie der MITM Wurzel CA — idempotent nicht mehr (siehe §3.6).                                                                           |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Generieren Sie das aktive Zertifikat neu, ohne das Zertifikatsmodell zu ändern (Legacy-Blatt oder Root-CA-Rotation — siehe §3.1).                |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Streamen Sie das aktive PEM-Zertifikat zum Herunterladen (`ca.crt` unter dem Root-CA-Modell, `server.crt` unter einer Legacy-Leaf-Installation). |
| GET                 | `/api/tools/agent-bridge/bypass`               | Umgehungsmuster auflisten (`default` + `user`)                                                                                                   |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Ersetzen Sie benutzerdefinierte Bypass-Muster im großen Stil; Der Server liest sie beim Start                                                    |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Entfernen Sie ein einzelnes benutzerdefiniertes Bypass-Muster                                                                                    |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Capture-Pipeline-Selbsttest (siehe §3.6)                                                                                                         |
| POST                | `/api/tools/agent-bridge/repair`               | Verwaisten MITM-Systemstatus rückgängig machen (siehe §3.6)                                                                                      |
| GET                 | `/api/tools/agent-bridge/config`               | Portable Konfiguration JSON exportieren (siehe §3.7)                                                                                             |
| POST                | `/api/tools/agent-bridge/config`               | Portable Konfiguration JSON importieren (siehe §3.7)                                                                                             |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Erhalten Sie den konfigurierten Upstream- CA Pfad                                                                                                |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Validieren Sie, dass + den Upstream- CA-Pfad beibehält                                                                                           |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Eine reine Validierung (Probelauf) eines Upstream CA Pfads — bleibt nicht bestehen                                                               |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY transparent-decrypt Capture-Modus — siehe `docs/security/MITM-TPROXY-DECRYPT.md` (git; nicht in `/docs` kompiliert)                       |

Vollständige OpenAPI-Schemata: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Roadmap

### Trae-Untersuchung

Trae ist ein relativ neuer KI-Programmierassistent. Vor der Implementierung eines Handlers:

1. Die Binärdatei/Erweiterung in den VS Code- / JetBrains-Marktplätzen oder als eigenständige App identifizieren
2. Den Datenverkehr mit mitmproxy erfassen, um API-Hosts und Endpunktstrukturen zu ermitteln
3. Den Authentifizierungsmechanismus bestimmen
4. Auf Grundlage der Nutzungsbedingungen und der Auffindbarkeit der API eine Go-/No-Go-Entscheidung treffen

Bis zum Abschluss der Untersuchung zeigt die Trae-Karte im Dashboard ein „Wird untersucht“-Badge mit einem Link „Machbarkeit melden“. Der Handler-Stub unter `src/mitm/handlers/trae.ts` löst einen strukturierten Fehler `Not yet implemented` aus.

### Backlog-Agenten (MITM erforderlich — keine Unterstützung für benutzerdefinierte Basis-URLs)

Die folgenden Tools unterstützen in ihren aktuellen Versionen keine benutzerdefinierten Basis-URLs, sodass MITM der einzige Weg zur Interzeption ist. Die Machbarkeitsbewertung steht noch aus:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — unabhängig von Kiro IDE)
- **Cowork** (Anthropic-Desktopanwendung)

Hinweis: GitHub Copilot CLI ≥v1.0.19 unterstützt `COPILOT_PROVIDER_BASE_URL` — für dieses Tool sollte anstelle von MITM die direkte Konfiguration verwendet werden.
