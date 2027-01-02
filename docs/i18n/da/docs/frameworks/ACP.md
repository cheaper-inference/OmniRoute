# ACP registry and registered CLI launchers (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute adskiller **CLI-registrering**, **oprindelig Agent Client Protocol** og
**ældre stdio-adaptere**. At finde en installeret binær fil beviser ikke dens
godkendelse, modelkompatibilitet eller parathed til at håndtere en prompt.

Dashboardet bruger `GET /api/acp/agents` og `POST /api/acp/agents` til oversigten
og registrering af brugerdefinerede agenter. Disse er administrationsruter, der
kun er lokale, og ikke en offentlig API til at starte processer eller indsende
prompter. Den interne `AcpManager` bliver ikke automatisk en reserveudbyder for
HTTP.

## Registrerede kontrakter

`config/cli-tools-manifest.json` er kilden til sandhed for indbyggede lanceringsbinære filer, argumenter og backend-tilstande. Registret udleder sine definitioner fra dette manifest. Registrering cachelagres i 60 sekunder.

- `acp`: Gemini-kontrakten lancerer `gemini --acp`. Den separate Antigravity CLI entry (`agy`) sonderer `agy --version` og starter `agy acp`. Begge bruger newline-separeret ACP JSON-RPC gennem den officielle TypeScript SDK.
- `stdio-adapter`: andre registrerede kontrakter beholder den gamle newline-input, stdout-output-adapter. En to-sekunders tomgangsperiode for output afslutter sit svar. Det gør denne adapter** ikke** certificer native ACP-understøttelse for disse CLIs.

Se den officielle lanceringsdokumentation for [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) og [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klienten bruger den [officielle ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) til initialisering, sessionsoprettelse, prompteanmodninger, meddelelser og annullering.

Custom-agent-definitioner forbliver administratorkontrollerede lanceringskontrakter. Registrering af en binær og argumenter giver denne behandler serverbrugerens lokale udførelsesprivilegier; registrering er ikke en sandkasse. Versionsprober accepterer kun den registrerede eksekverbare og et anerkendt versionsflag.

## Intern lancering API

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

`spawn(agentId, options)` løser den eksekverbare og argumenter fra den registrerede definition og accepterer `cwd` og `env` som dets startmuligheder. Pålidelig applikationskode kan sende et separat tredje argument med `httpMcpServers` og et værktøjsopdateringscallback for en indbygget session. Standardbevillingen er tom. Agenten skal reklamere for HTTP MCP-support, før den modtager serverdeskriptorer i `session/new`. Lederen registrerer bevillingen ved lanceringen og bruger de samme værdier til oprettelse af sessioner. Antigravity lancering bruger `--process-per-session` til en sådan bevilling.

Barnet arver det samme operativsystem, terminal, lokalitet og certifikattilladelsesliste som CLI starterne. Server/provider hemmeligheder kopieres ikke fra det overordnede miljø. De legitimationsoplysninger, der kræves af den valgte CLI skal videregives eksplicit eller leveres gennem den pågældende CLI's egen lokale godkendelse. Barnet har stadig den lokale brugers filsystemtilladelser og kan læse sin egen konfiguration.

## Native livscyklus og grænser

1. Skab den registrerede binære fil, initialiser ACP, og opret en session forankret i den valgte arbejdsmappe. Initialisering har en grænse på ti sekunder.
2. Send en prompt, og indsaml kun tekstmeddelelser for den session. `sendPromptResult` returnerer den opfangede tekst og årsagen rapporteret i den oprindelige prompt RPC svar. `sendPrompt` returnerer tekst for begge backends.
3. Brug en hurtig deadline, inklusive enhver ufærdig initialisering; standard er 120 sekunder. Samtidige prompter i samme proces afvises.
4. Ved native timeout, forsøg `session/cancel` og afslut processen. Et afgrænset 100 ms-vindue lader meddelelsen skylle før opsigelse.
5. Luk transporttilstand, og fjern sessionen, når initialiseringen mislykkes, forbindelsen lukkes, processen afsluttes, eller den, der ringer, dræber den.

Anmodninger om værktøjstilladelse afvises. Ingen filsystem- eller terminalklientfunktioner annonceres. Disse begrænsninger sandboxer ikke selve den underordnede binære eller erstatter en CLI egne autorisationsindstillinger.

Både indbygget tekst og ældre stdout/stderr bevarer højst 1 MiB tegn, og beholder det nyeste output med en trunkeringsmeddelelse. En individuel indbygget trådramme er begrænset til 2 MiB bytes før SDK parsing. Buffere nulstilles pr. prompt.

`kill(sessionId)` sender SIGTERM og derefter SIGKILL efter fem sekunder, hvis processen ikke er afsluttet. Ældre prompt-timeouts frigiver lyttere og timere, men lad sessionen være tilgængelig for en anden prompt; opkaldere forbliver ansvarlige for `kill()` eller `killAll()` når de er færdige.

## Arrangementer og inspektion

Manageren udsender `stdout`, `stderr` og `exit`, hver med `sessionId`. `sessionError` rapporterer en desinficeret transportfejl. Kompatibilitets- `error` hændelsen udsendes kun, når den har en abonnent, så en manglende binær kan ikke forårsage en uhåndteret EventEmitter fejl.

Det valgfri værktøjsopdateringscallback observerer `tool_call` og `tool_call_update`-meddelelser for den oprindelige sessions aktuelle tur. Hver opdatering bærer værktøjskaldet ID og kan inkludere resultat- eller fejldata. Arbejderen udfører værktøjskaldet og modtager dets resultat direkte. Behandl alle observerede nyttelaster som upålidelige data.

- `getSession(sessionId)` returnerer en administreret session eller `undefined`.
- `getActiveSessions()` udelukker stoppede eller stoppede sessioner.
- `sendInput(sessionId, input)` er kun tilgængelig for en live legacy-adapter; native ACP afviser rå input for at beskytte dens JSON-RPC-stream.
- `killAll()` afslutter hver session, der administreres af den instans.

## Valideringsgrænser

Deterministiske test-fixtures dækker den oprindelige handshake, tekstoutput,
afviste tilladelser, annullering, samtidige prompter, mislykket initialisering,
procesafslutning, outputgrænser og isolering af hemmeligheder. Eksisterende
regressioner for ældre buffere/lyttere er fortsat dækket. Disse tests påviser
ikke et aktivt Gemini-login eller en vellykket udbyderinferens; det kræver en
separat godkendt smoke-test i målmiljøet.

## Relateret dokumentation

- [Agentprotokoller](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI-startkontrakter](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI-værktøjer](../reference/CLI-TOOLS.md)
- [A2A-server](./A2A-SERVER.md)
- [Cloud-agenter](./CLOUD_AGENT.md)
