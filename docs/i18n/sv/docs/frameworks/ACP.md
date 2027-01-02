# ACP registry and registered CLI launchers (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute separerar **CLI-identifiering**, **inbyggt Agent Client Protocol** och
**äldre stdio-adaptrar**. Att hitta en installerad binärfil bevisar inte dess
autentisering, modellkompatibilitet eller beredskap att hantera en prompt.

Instrumentpanelen använder `GET /api/acp/agents` och `POST /api/acp/agents` för inventering
och registrering av anpassade agenter. Dessa är lokala hanteringsrutter, inte ett
offentligt API för att starta processer eller skicka prompter. Den interna
`AcpManager` blir inte automatiskt en HTTP-reservlösning för leverantörer.

## Registrerade kontrakt

`config/cli-tools-manifest.json` är källan till sanning för inbyggda lanseringsbinärer, argument och backend-lägen. Registret hämtar sina definitioner från detta manifest. Detektering cachelagras i 60 sekunder.

- `acp`: Gemini-kontraktet lanserar `gemini --acp`. Den separata Antigravity CLI entry (`agy`) sonderar `agy --version` och startar `agy acp`. Båda använder nyradsavgränsade ACP JSON-RPC genom den officiella TypeScript SDK.
- `stdio-adapter`: andra registrerade kontrakt behåller den äldre newline-input, stdout-output-adaptern. En två sekunder lång utgångsperiod slutar sitt svar. Det gör den här adaptern** inte** certifiera inbyggt ACP-stöd för dessa CLIs.

Se den officiella lanseringsdokumentationen för [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) och [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klienten använder den [officiella ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) för initiering, skapande av sessioner, snabbförfrågningar, meddelanden och avbokning.

Anpassade agentdefinitioner förblir administratörskontrollerade lanseringskontrakt. Registrering av en binär och argument ger den som bearbetar serveranvändarens lokala exekveringsprivilegier; registrering är inte en sandlåda. Versionsprober accepterar endast den registrerade körbara filen och en erkänd versionsflagga.

## Intern lansering API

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

`spawn(agentId, options)` löser den körbara filen och argumenten från den registrerade definitionen och accepterar `cwd` och `env` som startalternativ. Betrodd applikationskod kan skicka ett separat tredje argument med `httpMcpServers` och ett återuppringning av verktygsuppdatering för en inbyggd session. Standardanslaget är tomt. Agenten måste annonsera HTTP MCP support innan den får några serverbeskrivningar i `session/new`. Chefen fångar anslaget vid lanseringen och använder samma värden för att skapa sessioner. Antigravity lansering använder `--process-per-session` för ett sådant bidrag.

Barnet ärver samma godkännandelista för operativsystem, terminal, språk och certifikat som CLI starterna. Server/provider hemligheter kopieras inte från den överordnade miljön. Autentiseringsuppgifter som behövs för den valda CLI måste skickas explicit eller tillhandahållas genom den CLI:s egen lokala autentisering. Barnet har fortfarande den lokala användarens filsystembehörigheter och kan läsa sin egen konfiguration.

## Inbyggd livscykel och gränser

1. Skapa den registrerade binära filen, initiera ACP och skapa en session rotad i den valda arbetskatalogen. Initiering har en gräns på tio sekunder.
2. Skicka en uppmaning och samla in textaviseringar endast för den sessionen. `sendPromptResult` returnerar den infångade texten och orsaken som rapporteras i den ursprungliga prompten RPC-svaret. `sendPrompt` returnerar text för endera backend.
3. Använd en snabb deadline, inklusive eventuell oavslutad initiering; standard är 120 sekunder. Samtidiga uppmaningar i samma process avvisas.
4. Vid inbyggd timeout, försök `session/cancel` och avsluta processen. Ett avgränsat 100 ms-fönster låter aviseringen tömmas innan den avslutas.
5. Stäng transporttillstånd och ta bort sessionen när initieringen misslyckas, anslutningen stängs, processen avslutas eller anroparen avbryter den.

Begäran om verktygstillstånd nekas. Inga filsystem eller terminalklientfunktioner annonseras. Dessa begränsningar sandboxar inte själva den underordnade binären eller ersätter en CLI egna auktoriseringsinställningar.

Både inbyggd text och äldre stdout/stderr behåller högst 1 MiB tecken, och behåller den senaste utgången med ett trunkeringsmeddelande. En individuell inbyggd trådram är begränsad till 2 MiB byte före SDK parsning. Buffertar återställs per uppmaning.

`kill(sessionId)` skickar SIGTERM och sedan SIGKILL efter fem sekunder om processen inte har avslutats. Äldre prompt timeouts släpper lyssnare och timers men lämnar sessionen tillgänglig för en annan prompt; uppringare förblir ansvariga för `kill()` eller `killAll()` när de är klara.

## Evenemang och besiktning

Managern avger `stdout`, `stderr` och `exit`, var och en med `sessionId`. `sessionError` rapporterar ett sanerat transportfel. Kompatibilitets- `error` händelsen sänds endast ut när den har en abonnent, så en saknad binär kan inte orsaka ett obehandlat EventEmitter fel.

Det valfria verktyget uppdatera callback observerar `tool_call` och `tool_call_update`-meddelanden för den ursprungliga sessionens aktuella tur. Varje uppdatering bär verktygsanropet ID och kan innehålla resultat- eller feldata. Arbetaren utför verktygsanropet och får dess resultat direkt. Behandla alla observerade nyttolaster som otillförlitliga data.

- `getSession(sessionId)` returnerar en hanterad session eller `undefined`.
- `getActiveSessions()` utesluter stoppade eller stoppade sessioner.
- `sendInput(sessionId, input)` är endast tillgängligt för en live-legacy-adapter; native ACP avvisar rå input för att skydda sin JSON-RPC-ström.
- `killAll()` avslutar varje session som hanteras av den instansen.

## Valideringsgränser

Deterministiska fixturer täcker den inbyggda handskakningen, textutdata, nekade
behörigheter, avbrytning, samtidiga prompter, misslyckad initiering, processavslut,
utdatagränser och isolering av hemligheter. Befintliga regressioner för äldre buffertar/lyssnare
täcks fortfarande. Dessa tester påvisar inte en aktiv Gemini-inloggning eller en
lyckad leverantörsinferens; dessa kräver ett separat auktoriserat röktest i målmiljön.

## Relaterad dokumentation

- [Agentprotokoll](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI-startkontrakt](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI-verktyg](../reference/CLI-TOOLS.md)
- [A2A-server](./A2A-SERVER.md)
- [Molnagenter](./CLOUD_AGENT.md)
