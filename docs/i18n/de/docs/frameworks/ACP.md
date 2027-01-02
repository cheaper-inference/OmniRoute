# ACP registry and registered CLI launchers (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute trennt **CLI-Erkennung**, das **native Agent Client Protocol** und
**Legacy-stdio-Adapter** voneinander. Das Auffinden einer installierten Binärdatei belegt weder deren
Authentifizierung noch deren Modellkompatibilität oder Bereitschaft zur Verarbeitung eines Prompts.

Das Dashboard verwendet `GET /api/acp/agents` und `POST /api/acp/agents` für die Bestandsverwaltung
und die Registrierung benutzerdefinierter Agenten. Dabei handelt es sich um ausschließlich lokale Verwaltungsrouten, nicht um eine
öffentliche API zum Starten von Prozessen oder Übermitteln von Prompts. Der interne
`AcpManager` wird nicht automatisch zu einem HTTP-Provider-Fallback.

## Eingetragene Verträge

`config/cli-tools-manifest.json` ist die Quelle der Wahrheit für integrierte Startbinärdateien, Argumente und Backend-Modi. Die Registrierung leitet ihre Definitionen aus diesem Manifest ab. Die Erkennung wird 60 Sekunden lang zwischengespeichert.

- `acp`: Der Gemini Vertrag startet `gemini --acp`. Der separate Antigravity CLI Eintrag (`agy`) prüft `agy --version` und startet `agy acp`. Beide verwenden durch Zeilenumbrüche getrenntes ACP JSON-RPC über das offizielle TypeScript SDK.
- `stdio-adapter`: Andere registrierte Verträge behalten den alten Newline-Input- und Stdout-Output-Adapter bei. Eine Ausgabe-Leerlaufperiode von zwei Sekunden beendet die Antwort. Dieser Adapter tut es** nicht** Zertifizieren Sie die native ACP Unterstützung für diese CLIs.

Sehen Sie sich die offizielle Startdokumentation für [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) und [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) an. Der Client verwendet das [offizielle ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) für die Initialisierung, Sitzungserstellung, Eingabeaufforderungen, Benachrichtigungen und Abbrüche.

Benutzerdefinierte Agentendefinitionen bleiben weiterhin vom Administrator kontrollierte Startverträge. Registrieren einer Binärdatei und von Argumenten, die die lokalen Ausführungsrechte des Serverbenutzers verarbeiten; Die Registrierung ist keine Sandbox. Versionsprüfungen akzeptieren nur die registrierte ausführbare Datei und ein erkanntes Versionsflag.

## Interner Start API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` löst die ausführbare Datei und die Argumente aus der registrierten Definition auf und akzeptiert `cwd` und `env` als Startoptionen. Vertrauenswürdiger Anwendungscode kann ein separates drittes Argument mit `httpMcpServers` und einem Tool-Update-Callback für eine native Sitzung übergeben. Der Standardzuschuss ist leer. Der Agent muss HTTP MCP Unterstützung ankündigen, bevor er Serverdeskriptoren in `session/new` empfängt. Der Manager erfasst den Zuschuss beim Start und verwendet dieselben Werte für die Sitzungserstellung. Der Start von Antigravity nutzt `--process-per-session` für einen solchen Zuschuss.

Das untergeordnete Element erbt dasselbe Betriebssystem, dasselbe Terminal, dasselbe Gebietsschema und dieselbe Zertifikatszulassungsliste wie die CLI Starter. Server/provider Geheimnisse werden nicht aus der übergeordneten Umgebung kopiert. Vom ausgewählten CLI benötigte Anmeldeinformationen müssen explizit übergeben oder über die eigene lokale Authentifizierung dieses CLI bereitgestellt werden. Das Kind verfügt weiterhin über die Dateisystemberechtigungen des lokalen Benutzers und kann seine eigene Konfiguration lesen.

## Nativer Lebenszyklus und Grenzen

1. Erzeugen Sie die registrierte Binärdatei, initialisieren Sie ACP und erstellen Sie eine Sitzung mit Stammverzeichnis im ausgewählten Arbeitsverzeichnis. Die Initialisierung ist auf zehn Sekunden begrenzt.
2. Senden Sie eine Eingabeaufforderung und sammeln Sie Textbenachrichtigungen nur für diese Sitzung. `sendPromptResult` gibt den erfassten Text und den in der nativen RPC Antwort der Eingabeaufforderung gemeldeten Grund zurück. `sendPrompt` gibt Text für jedes Backend zurück.
3. Verwenden Sie eine pünktliche Frist, einschließlich aller noch nicht abgeschlossenen Initialisierungen. Der Standardwert beträgt 120 Sekunden. Gleichzeitige Eingabeaufforderungen im selben Prozess werden abgelehnt.
4. Versuchen Sie bei einer nativen Zeitüberschreitung `session/cancel` und beenden Sie den Prozess. Ein begrenztes 100-ms-Fenster lässt die Benachrichtigung vor der Beendigung leeren.
5. Schließen Sie den Transportstatus und entfernen Sie die Sitzung, wenn die Initialisierung fehlschlägt, die Verbindung geschlossen wird, der Prozess beendet wird oder der Aufrufer ihn beendet.

Werkzeugberechtigungsanfragen werden abgelehnt. Es werden keine Dateisystem- oder Terminal-Client-Funktionen angekündigt. Diese Einschränkungen beschränken nicht die untergeordnete Binärdatei selbst und ersetzen auch nicht die eigenen Autorisierungseinstellungen eines CLI.

Sowohl nativer Text als auch Legacy- stdout/stderr behalten höchstens 1 MiB an Zeichen bei und behalten die neueste Ausgabe mit einem Kürzungshinweis bei. Ein einzelner nativer Wireframe ist vor SDK-Analyse auf 2 MiB Bytes begrenzt. Puffer werden per Eingabeaufforderung zurückgesetzt.

`kill(sessionId)` sendet SIGTERM und dann SIGKILL nach fünf Sekunden, wenn der Prozess nicht beendet wurde. Bei älteren Eingabeaufforderungs-Timeouts werden Listener und Timer freigegeben, die Sitzung bleibt jedoch für eine andere Eingabeaufforderung verfügbar. Anrufer bleiben für `kill()` oder `killAll()` verantwortlich, wenn sie fertig sind.

## Veranstaltungen und Inspektion

Der Manager gibt `stdout`, `stderr` und `exit` aus, jeweils mit `sessionId`. `sessionError` meldet einen bereinigten Transportfehler. Das Kompatibilitäts- `error` Ereignis wird nur ausgegeben, wenn es einen Abonnenten hat, sodass eine fehlende Binärdatei keinen unbehandelten EventEmitter Fehler verursachen kann.

Der optionale Tool-Update-Callback überwacht `tool_call` und `tool_call_update`-Benachrichtigungen für die aktuelle Runde der Ursprungssitzung. Jedes Update trägt den Tool-Aufruf ID und kann Ergebnis- oder Fehlerdaten enthalten. Der Werker führt den Werkzeugaufruf durch und erhält sein Ergebnis direkt. Behandeln Sie alle beobachteten Nutzlasten als nicht vertrauenswürdige Daten.

- `getSession(sessionId)` gibt eine verwaltete Sitzung oder `undefined` zurück.
- `getActiveSessions()` schließt gestoppte oder stoppende Sitzungen aus.
- `sendInput(sessionId, input)` ist nur für einen Live-Legacy-Adapter verfügbar; natives ACP lehnt Roheingaben ab, um seinen JSON-RPC-Stream zu schützen.
- `killAll()` beendet jede von dieser Instanz verwaltete Sitzung.

## Validierungsgrenzen

Deterministische Fixtures decken den nativen Handshake, die Textausgabe, abgelehnte
Berechtigungen, Abbruch, gleichzeitige Prompts, fehlgeschlagene Initialisierung, Prozessbeendigung,
Ausgabelimits und Geheimnis-Isolation ab. Bestehende Regressionstests für Legacy-Puffer und -Listener
bleiben erhalten. Diese Tests belegen weder eine aktive Gemini-Anmeldung
noch eine erfolgreiche Provider-Inferenz; dafür ist ein separat autorisierter Smoke-Test
in der Zielumgebung erforderlich.

## Zugehörige Dokumentation

- [Agentenprotokolle](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI-Startverträge](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI-Werkzeuge](../reference/CLI-TOOLS.md)
- [A2A-Server](./A2A-SERVER.md)
- [Cloud-Agenten](./CLOUD_AGENT.md)
