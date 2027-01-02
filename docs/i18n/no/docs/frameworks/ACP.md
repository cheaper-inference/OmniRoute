# ACP registry and registered CLI launchers (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute skiller mellom **CLI-oppdagelse**, **opprinnelig Agent Client Protocol** og
**eldre stdio-adaptere**. Det å finne en installert binærfil beviser ikke at den
er autentisert, kompatibel med modellen eller klar til å håndtere en ledetekst.

Dashbordet bruker `GET /api/acp/agents` og `POST /api/acp/agents` for inventar
og registrering av egendefinerte agenter. Dette er administrasjonsruter som kun
er lokale, ikke et offentlig API for å starte prosesser eller sende inn ledetekster.
Den interne `AcpManager` blir ikke automatisk en HTTP-reserveløsning for leverandører.

## Registrerte kontrakter

`config/cli-tools-manifest.json` er kilden til sannhet for innebygde lanseringsbinærfiler, argumenter og backend-moduser. Registeret henter sine definisjoner fra dette manifestet. Deteksjon bufres i 60 sekunder.

- `acp`: Gemini-kontrakten lanserer `gemini --acp`. Den separate Antigravity CLI inngangen (`agy`) sonderer `agy --version` og starter `agy acp`. Begge bruker newline-separert ACP JSON-RPC gjennom den offisielle TypeScript SDK.
- `stdio-adapter`: andre registrerte kontrakter beholder den gamle newline-input, stdout-output-adapteren. En to-sekunders tomgangsperiode for utgangen avslutter svaret. Denne adapteren gjør det** ikke** sertifisere opprinnelig ACP-støtte for de CLIs.

Se den offisielle lanseringsdokumentasjonen for [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) og [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klienten bruker den [offisielle ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) for initialisering, oppretting av økter, forespørsler, varsler og kansellering.

Tilpassede agentdefinisjoner forblir administratorkontrollerte lanseringskontrakter. Registrering av en binær og argumenter gir den behandler serverbrukerens lokale utførelsesrettigheter; registrering er ikke en sandkasse. Versjonsprober godtar bare den registrerte kjørbare filen og et anerkjent versjonsflagg.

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

`spawn(agentId, options)` løser den kjørbare filen og argumentene fra den registrerte definisjonen og aksepterer `cwd` og `env` som lanseringsalternativer. Klarert applikasjonskode kan sende et eget tredje argument med `httpMcpServers` og en tilbakeringing av verktøyoppdatering for en innfødt økt. Standardbevilgningen er tom. Agenten må annonsere HTTP MCP-støtte før den mottar noen serverbeskrivelser i `session/new`. Lederen registrerer tilskuddet ved lansering og bruker de samme verdiene for å opprette økter. Antigravity sin lansering bruker `--process-per-session` for et slikt tilskudd.

Barnet arver samme operativsystem, terminal, lokalitet og sertifikatgodkjenningsliste som CLI starterne. Server/provider hemmeligheter kopieres ikke fra det overordnede miljøet. Påloggingsinformasjonen som kreves av den valgte CLI må sendes eksplisitt eller leveres gjennom den CLI-ens egen lokale autentisering. Barnet har fortsatt den lokale brukerens filsystemrettigheter og kan lese sin egen konfigurasjon.

## Innfødt livssyklus og grenser

1. Lag den registrerte binærfilen, initialiser ACP og lag en økt forankret i den valgte arbeidskatalogen. Initialisering har en grense på ti sekunder.
2. Send inn en melding og samle inn tekstvarsler kun for den økten. `sendPromptResult` returnerer den fangede teksten og årsaken rapportert i den opprinnelige ledeteksten RPC svar. `sendPrompt` returnerer tekst for begge backend.
3. Bruk én tidsfrist, inkludert eventuell uferdig initialisering; standard er 120 sekunder. Samtidige forespørsler i samme prosess avvises.
4. Ved opprinnelig tidsavbrudd, forsøk `session/cancel` og avslutt prosessen. Et avgrenset 100 ms-vindu lar varslingen skylles før avslutning.
5. Lukk transporttilstand og fjern økten når initialisering mislykkes, tilkoblingen lukkes, prosessen avsluttes eller den som ringer dreper den.

Forespørsler om verktøytillatelse avvises. Ingen filsystem- eller terminalklientfunksjoner annonseres. Disse restriksjonene sandboxer ikke selve underordnet binær eller erstatter en CLI egne autorisasjonsinnstillinger.

Både innebygd tekst og eldre stdout/stderr beholder maksimalt 1 MiB med tegn, og beholder den nyeste utgangen med en trunkeringsmelding. En individuell innfødt trådramme er begrenset til 2 MiB byte før SDK parsing. Buffere tilbakestilles per forespørsel.

`kill(sessionId)` sender SIGTERM, deretter SIGKILL etter fem sekunder hvis prosessen ikke er avsluttet. Eldre tidsavbrudd for forespørsel frigjør lyttere og tidtakere, men la økten være tilgjengelig for en annen forespørsel; innringere forblir ansvarlige for `kill()` eller `killAll()` når de er ferdige.

## Arrangementer og inspeksjon

Manageren sender ut `stdout`, `stderr` og `exit`, hver med `sessionId`. `sessionError` rapporterer en desinfisert transportfeil. Kompatibilitet `error`-hendelsen sendes bare når den har en abonnent, så en manglende binær kan ikke forårsake en ubehandlet EventEmitter feil.

Det valgfrie verktøyoppdateringscallback observerer `tool_call` og `tool_call_update`-varsler for den opprinnelige øktens nåværende tur. Hver oppdatering har verktøykallet ID og kan inkludere resultat- eller feildata. Arbeideren utfører verktøykallet og mottar resultatet direkte. Behandle alle observerte nyttelaster som uklarerte data.

- `getSession(sessionId)` returnerer en administrert økt eller `undefined`.
- `getActiveSessions()` ekskluderer stoppede eller stoppede økter.
- `sendInput(sessionId, input)` er kun tilgjengelig for en live legacy-adapter; native ACP avviser råinndata for å beskytte JSON-RPC-strømmen.
- `killAll()` avslutter hver økt administrert av den forekomsten.

## Valideringsgrenser

Deterministiske testoppsett dekker den opprinnelige håndtrykkprosessen,
tekstutdata, avviste tillatelser, avbryting, samtidige ledetekster, mislykket
initialisering, prosessavslutning, utdatabegrensninger og isolering av
hemmeligheter. Eksisterende regresjoner for eldre buffere og lyttere er fortsatt
dekket. Disse testene demonstrerer ikke en aktiv Gemini-pålogging eller vellykket
slutning hos leverandøren; dette krever en separat autorisert røyktest i
målmiljøet.

## Relatert dokumentasjon

- [Agentprotokoller](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI-oppstartskontrakter](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI-verktøy](../reference/CLI-TOOLS.md)
- [A2A-server](./A2A-SERVER.md)
- [Skyagenter](./CLOUD_AGENT.md)
