# ACP registry and registered CLI launchers (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute maakt onderscheid tussen **CLI-detectie**, het **native Agent Client Protocol** en
**verouderde stdio-adapters**. Het vinden van een geïnstalleerd binair bestand bewijst niet dat
de authenticatie is geslaagd, dat modellen compatibel zijn of dat het gereed is om een prompt te verwerken.

Het dashboard gebruikt `GET /api/acp/agents` en `POST /api/acp/agents` voor inventarisatie
en registratie van aangepaste agents. Dit zijn uitsluitend lokale beheerroutes, geen
openbare API voor het starten van processen of indienen van prompts. De interne
`AcpManager` wordt niet automatisch een fallback voor HTTP-providers.

## Geregistreerde contracten

`config/cli-tools-manifest.json` is de bron van waarheid voor ingebouwde binaire bestanden, argumenten en backend-modi. De registratie ontleent haar definities aan dat manifest. Detectie wordt gedurende 60 seconden in de cache opgeslagen.

- `acp`: het Gemini contract lanceert `gemini --acp`. De afzonderlijke Antigravity CLI entry (`agy`) onderzoekt `agy --version` en lanceert `agy acp`. Beide gebruiken door nieuwe regels gescheiden ACP JSON-RPC via de officiële TypeScript SDK.
- `stdio-adapter`: andere geregistreerde contracten behouden de oude newline-input, stdout-output-adapter. Een inactieve periode van twee seconden beëindigt de reactie ervan. Deze adapter wel** niet** certificeer native ACP ondersteuning voor die CLIs.

Zie de officiële lanceringsdocumentatie voor [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) en [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). De client gebruikt de [officiële ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) voor initialisatie, het maken van sessies, promptverzoeken, meldingen en annulering.

Aangepaste agentdefinities blijven door de beheerder gecontroleerde lanceringscontracten. Het registreren van een binair bestand en argumenten die de lokale uitvoeringsrechten van de servergebruiker verwerken; registratie is geen sandbox. Versietests accepteren alleen het geregistreerde uitvoerbare bestand en een herkende versievlag.

## Interne lancering API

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

`spawn(agentId, options)` lost het uitvoerbare bestand en de argumenten uit de geregistreerde definitie op en accepteert `cwd` en `env` als startopties. Vertrouwde applicatiecode kan een afzonderlijk derde argument doorgeven met `httpMcpServers` en een callback voor tool-updates voor een native sessie. De standaardtoekenning is leeg. De agent moet HTTP MCP ondersteuning adverteren voordat hij serverdescriptors in `session/new` ontvangt. De manager legt de subsidie vast bij de lancering en gebruikt dezelfde waarden voor het maken van sessies. Bij de lancering van Antigravity wordt `--process-per-session` gebruikt voor een dergelijke subsidie.

Het kind erft hetzelfde besturingssysteem, terminal, landinstelling en toelatingslijst voor certificaten als de CLI opstartprogramma's. Server/provider geheimen worden niet gekopieerd uit de bovenliggende omgeving. De inloggegevens die de gekozen CLI nodig heeft, moeten expliciet worden doorgegeven of worden verstrekt via de eigen lokale authenticatie van die CLI. Het kind heeft nog steeds de machtigingen voor het bestandssysteem van de lokale gebruiker en kan zijn eigen configuratie lezen.

## Native levenscyclus en limieten

1. Breng het geregistreerde binaire bestand voort, initialiseer ACP en creëer een sessie die is geworteld in de geselecteerde werkmap. Initialisatie heeft een limiet van tien seconden.
2. Dien alleen voor die sessie een prompt in en verzamel sms-meldingen. `sendPromptResult` retourneert de vastgelegde tekst en de reden die wordt gerapporteerd in het oorspronkelijke RPC promptantwoord. `sendPrompt` retourneert tekst voor beide backend.
3. Gebruik één snelle deadline, inclusief eventuele onvoltooide initialisatie; de standaardwaarde is 120 seconden. Gelijktijdige aanwijzingen in hetzelfde proces worden afgewezen.
4. Probeer bij een native time-out `session/cancel` en beëindig het proces. Een begrensd venster van 100 ms laat de melding leeglopen voordat deze wordt beëindigd.
5. Sluit de transportstatus en verwijder de sessie wanneer de initialisatie mislukt, de verbinding wordt gesloten, het proces wordt afgesloten of de beller het beëindigt.

Verzoeken om gereedschapstoestemming worden afgewezen. Er worden geen bestandssysteem- of terminalclientmogelijkheden geadverteerd. Deze beperkingen sandboxen het onderliggende binaire bestand zelf niet en vervangen ook niet de eigen autorisatie-instellingen van een CLI.

Zowel de oorspronkelijke tekst als de oudere stdout/stderr behouden maximaal 1 MiB aan tekens, waarbij de nieuwste uitvoer behouden blijft met een afkappingsmelding. Een individueel native wireframe is beperkt tot 2 MiB aan bytes voordat SDK wordt geparseerd. Buffers worden gereset per prompt.

`kill(sessionId)` verzendt SIGTERM en vervolgens SIGKILL na vijf seconden als het proces niet is afgesloten. Verouderde time-outs voor prompts geven luisteraars en timers vrij, maar laten de sessie beschikbaar voor een nieuwe prompt; bellers blijven verantwoordelijk voor `kill()` of `killAll()` als ze klaar zijn.

## Evenementen en inspectie

De manager zendt `stdout`, `stderr` en `exit` uit, elk met `sessionId`. `sessionError` meldt een opgeschoonde transportfout. De compatibiliteit `error`-gebeurtenis wordt alleen verzonden als deze een abonnee heeft, dus een ontbrekend binair bestand kan geen onverwerkte EventEmitter fout veroorzaken.

De optionele tool-update callback observeert `tool_call` en `tool_call_update`-meldingen voor de huidige beurt van de oorspronkelijke sessie. Elke update draagt de tooloproep ID en kan resultaat- of foutgegevens bevatten. De arbeider voert de gereedschapsoproep uit en ontvangt direct het resultaat ervan. Behandel alle waargenomen payloads als niet-vertrouwde gegevens.

- `getSession(sessionId)` retourneert een beheerde sessie of `undefined`.
- `getActiveSessions()` sluit gestopte of stopgezette sessies uit.
- `sendInput(sessionId, input)` is alleen beschikbaar voor een live legacy-adapter; native ACP wijst onbewerkte invoer af om de JSON-RPC-stream te beschermen.
- `killAll()` beëindigt elke sessie die door die instantie wordt beheerd.

## Validatiegrenzen

Deterministische fixtures dekken de native handshake, tekstuitvoer, geweigerde
rechten, annulering, gelijktijdige prompts, mislukte initialisatie, procesbeëindiging,
uitvoerlimieten en geheimisolatie. Bestaande regressies voor verouderde buffers/listeners
blijven gedekt. Deze tests tonen geen actieve Gemini-aanmelding of geslaagde
providerinferentie aan; daarvoor is een afzonderlijk geautoriseerde smoketest
in de doelomgeving vereist.

## Gerelateerde documentatie

- [Agentprotocollen](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI-startcontracten](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI-tools](../reference/CLI-TOOLS.md)
- [A2A-server](./A2A-SERVER.md)
- [Cloudagents](./CLOUD_AGENT.md)
