# Providers — Claude Web (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` sender chatforespørsler i OpenAI-format gjennom en autentisert `claude.ai` nettleserøkt. Eksekveren normaliserer den medfølgende informasjonskapselen, løser én autentisert organisasjon, forbereder samtaletilstand, velger en direkte eller nettlesertransport og oversetter strengt oppstrøms SSE svaret. Orkestreringen er i `open-sse/executors/claude-web.ts:320`.

> **Ny hos leverandører av nettinformasjonskapsler?**
>
> Lese**`docs/getting-started/WEB-COOKIE-GUIDE.md`** for den generelle oppsettsprosessen, autentiseringsveiledning, begrensninger og feilsøking før du følger denne leverandørspesifikke veiledningen.

### Modellkatalog

Leverandørregisteret avslører nøyaktig disse fire statiske modellene IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modell ID                | Visningsnavn             |
| ------------------------ | ------------------------ |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (nett) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (nett)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (nett)   |
| `claude-3-opus-20240229` | Claude Opus 3 (nett)     |

Enhver annen modell ID blir nektet med en 400 før noe sendes til `claude.ai`.

> **Pensjonert modell:** `claude-sonnet-4-6` tilbys ikke lenger av den gratis claude.ai-velgeren (den ble oppført som pensjonist i 2026-12-07-fangsten og fjernet innen 2026-12-15), så den er ikke i registeret. Forespørsler festet til `cw/claude-sonnet-4-6` returnerer nå en 400; bruk en oppført modell i stedet (`claude-haiku-5-5` er standard).

Dynamisk modelloppdagelse er ikke implementert for denne leverandøren. Listen over er kjøretidskatalogen.

> [!WARNING]
> **Claude Web er en måte for gratis claude.ai-brukere å nå Claude, ikke en måte for betalte brukere.** En betalt konto som bruker den, vil sannsynligvis bli permanent utestengt for brudd på vilkårene for bruk. Av den grunn inneholder denne leverandørens modellliste bare modellene en gratis konto kan bruke, pluss Opus 3, som Claude Code ikke tilbyr.** Betalte brukere anbefales på det sterkeste å bruke Claude koden eller Anthropic API i stedet** , med mindre de trenger Opus 3.

### Legitimasjon og organisasjonsoppløsning

Angi enten den fullstendige `claude.ai` -informasjonskapseloverskriften eller en bare øktverdi. Bare verdier er normalisert til `sessionKey`; andre informasjonskapsler er bevart hvis de leveres. Eksekveren godtar informasjonskapselen gjennom `cookie` eller `apiKey` og leser valgfrie `deviceId` og `orgId` verdier fra tilkoblingsdataene (`open-sse/executors/claude-web.ts:72`).

Hvis `orgId` er fraværende, kaller eksekveren `GET https://claude.ai/api/organizations` og bruker den første organisasjonen som returneres av den autentiserte Claude -nettøkten (`open-sse/executors/claude-web.ts:141`). Den mislykkes lukket når ingen gyldig organisasjon returneres, rapporterer avvist øktautorisasjon som 401, og skiller en Cloudflare utfordring fra en autentiseringsfeil.

### Samtaleoperasjoner

Det valgfrie `claude_web` objektet på toppnivå er strengt. Ukjente felt er avvist. De aksepterte feltene er definert i `open-sse/executors/claude-web/session.ts:50`:

| Felt                  | Betydning                                                          |
| --------------------- | ------------------------------------------------------------------ |
| `operation`           | `completion` som standard; bruk `retry` for å prøve igjen          |
| `conversation_id`     | Eksplisitt UUID for en eksisterende samtale                        |
| `parent_message_uuid` | Eksplisitt UUID for foreldreassistentmeldingen                     |
| `timezone`            | Gyldig IANA -tidssonenavn                                          |
| `locale`              | Strukturelt gyldig lokalitet                                       |
| `tool_states`         | Valgfri kontoverktøy-tilstand-array, begrenset til 128 oppføringer |

Forberedte forespørsler bruker ett av to oppstrøms endepunkter (`open-sse/executors/claude-web.ts:203`):

- En ny eller oppfølgende tur legger ut til `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- A prøv på nytt å poste til `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

En ny tur inkluderer `create_conversation_params`. En bufret eller eksplisitt koblet oppfølging inkluderer `parent_message_uuid` og utelater `create_conversation_params`. Forsøk på nytt krever både samtale og foreldremeldingsstatus og sender ingen melding (`open-sse/executors/claude-web/session.ts:254`). Nye samtaler åpner den autentiserte UI på `/new`; bufrede eller eksplisitt koblede oppfølginger åpner den eksakte samtalesiden (`open-sse/executors/claude-web/session.ts:324`).

Samtaletilstand er en hurtigbuffer i minnet tastet inn av en SHA-256 -kontoomfang og det kanoniske oppringerutskriftet. Oppføringer utløper etter 30 minutter og cachen er begrenset til 5000 oppføringer (`open-sse/executors/claude-web/session.ts:12`). Tilstanden er begått først etter at den strenge strømparseren observerer `message_stop`; prosessen starter på nytt forkast den. Ved en cache-miss blir en forespørsel om flere meldinger serialisert til én gjenopprettingsmelding i stedet for å slippe tidligere meldinger i det stille.

Lokale og tidssone bruker denne prioriteringen: be om `claude_web` verdi, tilkoblingsverdi, kjøretidsverdi, deretter `en-US` for lokalitet eller `UTC` for tidssone (`open-sse/executors/claude-web/session.ts:218`).

### Verktøy og forespørselsnyttelast

Direkte forespørsler transformerer kun strukturelt gyldige OpenAI -funksjonsverktøy levert av den som ringer. Det er ingen fabrikkert statisk standardverktøyliste (`open-sse/executors/claude-web/payload.ts:102`).

Nettleserforespørsler fanger i stedet opp den autentiserte UI -forespørselen og beholder dens kontoverktøy, verktøytilstander og personlige stiler. Forberedte samtale-, modell-, resonnement-, ledetekst- og meldings- UUID -felter overstyrer fortsatt den fangede forespørselen (`open-sse/executors/claude-web/browserTransport.ts:175`). Nettlesermaler omfattes av en hash av konto, organisasjon, informasjonskapsel, lokalitet og tidssone og utløper etter 30 minutter (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Når en direkte forespørsel ikke har noen anropsverktøy, kan den gjenbruke den scoped malen; eksplisitte oppringerverktøy har forrang (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transport utvalg

Standardbanen er `sendClaudeWebDirect()`, som kaller `tlsFetchClaude()` med den konfigurerte Chrome 146-profilen og den medfølgende informasjonskapselen (`open-sse/services/claudeTlsClient.ts:23`). Den starter ikke en løser eller produserer en erstatningsinformasjonskapsel.

Sett `WEB_COOKIE_USE_BROWSER` til `1`, `true` eller `on` for å gjøre nettleseradapteren med kontoomfang til den primære transporten. Sett `OMNIROUTE_BROWSER_POOL` til en av de samme verdiene for å la en anerkjent Cloudflare 403-utfordring falle tilbake fra direkte transport til nettleseradapteren (`open-sse/executors/claude-web.ts:195`). Andre HTTP feil utløser ikke denne reserven.

Nettleseradapteren holder informasjonskapsler i den samme sammenslåtte Playwright konteksten, bruker den hashed-kodede nøkkelen beskrevet ovenfor og sender fullføringen fra den konteksten (`open-sse/executors/claude-web/browserTransport.ts:444`). Den eksporterer aldri en nettleserløst informasjonskapsel til den direkte TLS klienten. Nettleserforsøk krever en ikke-utløpt UI mal bundet til den samme faktiske Playwright konteksten (`open-sse/executors/claude-web/browserTransport.ts:467`). Leser av nettlesersvar kjøres trinnvis på den autentiserte siden, oppfyller forespørselen om kansellering og kansellerer oppstrømsteksten så snart den overskrider 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Eksekveren returnerer en redigert revisjonsprojeksjon til den delte forespørselsloggeren: organisasjon, samtale og melding UUIDs, ledetekst, verktøydefinisjoner, informasjonskapsler og enhetsidentifikatorer er ekskludert (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transportunntak returnerer også en generisk tilkoblingsfeil i stedet for den kastede meldingen.

### SSE oppførsel

`createClaudeWebResponse()` håndterer LF eller CRLF innramming og flerlinjers `data:` felt. Den kartlegger tekstdeltaer til `content`, tenker deltas til `reasoning_content`, og kjente metadatahendelser til `claude_web` -svarutvidelsen. Hver metadatahendelse projiseres gjennom sin egen feltgodkjenningsliste (`open-sse/executors/claude-web/stream.ts:37`). Metadataene for samtalen, foreldremeldingen, assistentmeldingen og operasjonen returneres også i `X-OmniRoute-Claude-Web-*` -overskrifter (`open-sse/executors/claude-web/stream.ts:364`).

Parseren mislykkes ved lukking av misformet JSON, oppstrøms `error` -hendelser, ukjente hendelsestyper, ugyldig rekkefølge, innholdsblokkfeil eller EOF før `message_stop`. Streaming-utgang sender ut én finish chunk og én `[DONE]`; bufret utdata bruker samme parser. Parseren behandler `message_stop` som terminal umiddelbart, kansellerer etterfølgende oppstrømsdata og forplanter nedstrøms kansellering til oppstrømsleseren (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Uterminerte SSE linjer og akkumulerte hendelser er begrenset til 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Filer

| Fil                                                      | Hensikt                              |
| -------------------------------------------------------- | ------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statisk leverandørmodellregister     |
| `open-sse/executors/claude-web.ts`                       | Eksekutør orkestrering               |
| `open-sse/executors/claude-web/payload.ts`               | Nyttelast og verktøytransformasjon   |
| `open-sse/executors/claude-web/session.ts`               | Slå tilstand og transkripsjonsbuffer |
| `open-sse/executors/claude-web/transport.ts`             | Direkte transportadapter             |
| `open-sse/executors/claude-web/browserTransport.ts`      | Kontoomfanget nettleseradapter       |
| `open-sse/executors/claude-web/stream.ts`                | Strenge SSE -oversettelse            |
| `open-sse/services/claudeTlsClient.ts`                   | Innfødt TLS -transport               |
| `open-sse/services/browserPool.ts`                       | Sammenslåtte Playwright -kontekster  |

### Testing

Kjør den deterministiske Claude Web Suite uten ekte legitimasjon:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

De dramatikeravhengige sakene i `tests/unit/claude-web-auto-refresh.test.ts` blir eksplisitt hoppet over. Dette depotet definerer for øyeblikket ikke et legitimert Claude Web live-test-skript, så de hoppede tilfellene er ikke kjøretidssikre.

### Oppsett

1. Start OmniRoute med `npm run dev` eller en innebygd installasjon.
2. Åpne Dashboard → Providers → Legg til leverandør.
3. Velg kategorien Web Cookie og Claude Web.
4. Lim inn hele informasjonskapseloverskriften som er kopiert fra en autentisert `claude.ai` forespørsel.
