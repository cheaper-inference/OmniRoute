# Providers — Claude Web (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` sender chatforespørgsler i OpenAI-format gennem en autentificeret `claude.ai` browsersession. Eksekveren normaliserer den leverede cookie, løser én autentificeret organisation, forbereder samtaletilstand, vælger en direkte eller browsertransport og oversætter strengt opstrøms SSE svaret. Orkestrationen er i `open-sse/executors/claude-web.ts:320`.

> **Ny hos Web Cookie-udbydere?**
>
> Læse**`docs/getting-started/WEB-COOKIE-GUIDE.md`** for den generelle opsætningsproces, godkendelsesvejledning, begrænsninger og fejlfinding, før du følger denne udbyderspecifikke vejledning.

### Model katalog

Udbyderregistret afslører præcis disse fire statiske modeller IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Vist navn               |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Enhver anden model ID afvises med en 400 før noget sendes til `claude.ai`.

> **Pensioneret model:** `claude-sonnet-4-6` tilbydes ikke længere af den gratis claude.ai-vælger (den blev opført som tilbagetrækning i 2026-12-07-fangsten og fjernet inden 2026-12-15), så den er ikke i registreringsdatabasen. Anmodninger fastgjort til `cw/claude-sonnet-4-6` returnerer nu en 400; brug i stedet en listet model (`claude-haiku-5-5` er standard).

Dynamisk modelopdagelse er ikke implementeret for denne udbyder. Listen ovenfor er runtime-kataloget.

> [!WARNING]
> **Claude Web er en måde for gratis claude.ai-brugere at nå Claude, ikke en måde for betalte brugere.** En betalt konto, der bruger den, vil med stor sandsynlighed blive permanent forbudt for at overtræde servicevilkårene. Af den grund indeholder denne udbyders modelliste kun de modeller, som en gratis konto kan bruge, plus Opus 3, som Claude Code ikke tilbyder.** Betalte brugere anbefales på det kraftigste at bruge Claude koden eller Anthropic API i stedet** , medmindre de har brug for Opus 3.

### Legitimationsoplysninger og organisationsopløsning

Angiv enten den fulde `claude.ai` Cookie-header eller en blot sessionsværdi. Bare værdier er normaliseret til `sessionKey`; andre cookies bevares, hvis de leveres. Eksekveren accepterer cookien gennem `cookie` eller `apiKey` og læser valgfri `deviceId` og `orgId` værdier fra forbindelsesdataene (`open-sse/executors/claude-web.ts:72`).

Hvis `orgId` er fraværende, kalder eksekveren `GET https://claude.ai/api/organizations` og bruger den første organisation, der returneres af den autentificerede Claude websession (`open-sse/executors/claude-web.ts:141`). Den lukker ikke, når ingen gyldig organisation returneres, rapporterer afvist sessionsgodkendelse som 401 og skelner en Cloudflare udfordring fra en godkendelsesfejl.

### Samtale operationer

Det valgfrie `claude_web` objekt på øverste niveau er strengt. Ukendte felter afvises. Dets accepterede felter er defineret i `open-sse/executors/claude-web/session.ts:50`:

| Felt                  | Mening                                                        |
| --------------------- | ------------------------------------------------------------- |
| `operation`           | `completion` som standard; brug `retry` til at prøve igen     |
| `conversation_id`     | Eksplicit UUID for en eksisterende samtale                    |
| `parent_message_uuid` | Eksplicit UUID for forældreassistent-meddelelsen              |
| `timezone`            | Gyldigt IANA -tidszonenavn                                    |
| `locale`              | Strukturelt gyldig lokalitet                                  |
| `tool_states`         | Valgfri kontoværktøj-tilstand array, begrænset til 128 poster |

Forberedte anmodninger bruger et af to opstrømsendepunkter (`open-sse/executors/claude-web.ts:203`):

- En ny eller opfølgende tur sender til `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- A prøv igen at sende til `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

En ny tur inkluderer `create_conversation_params`. En cachelagret eller eksplicit linket opfølgning inkluderer `parent_message_uuid` og udelader `create_conversation_params`. Forsøg igen kræver både samtale og forældremeddelelsestilstand og sender ingen prompt (`open-sse/executors/claude-web/session.ts:254`). Nye samtaler åbner den autentificerede UI ved `/new`; cachelagrede eller eksplicit linkede opfølgninger åbner den nøjagtige samtaleside (`open-sse/executors/claude-web/session.ts:324`).

Samtaletilstand er en cache i hukommelsen tastet af et SHA-256 kontoomfang og det kanoniske opkaldsudskrift. Indgange udløber efter 30 minutter, og cachen er begrænset til 5.000 poster (`open-sse/executors/claude-web/session.ts:12`). Tilstand er kun begået efter at den strenge strømparser observerer `message_stop`; processen genstarter kasser den. Ved en cache-miss bliver en anmodning om flere meddelelser serialiseret i én gendannelsesprompt i stedet for at droppe tidligere meddelelser.

Landestandard og tidszone bruger denne forrang: anmod om `claude_web` værdi, forbindelsesværdi, runtime-værdi, derefter `en-US` for lokalitet eller `UTC` for tidszone (`open-sse/executors/claude-web/session.ts:218`).

### Værktøjer og forespørgselsnyttelast

Direkte anmodninger transformerer kun strukturelt gyldige OpenAI -funktionsværktøjer leveret af den, der ringer. Der er ingen fremstillet statisk standardværktøjsliste (`open-sse/executors/claude-web/payload.ts:102`).

Browseranmodninger fanger i stedet den autentificerede UI -anmodning og beholder dens kontoværktøjer, værktøjstilstande og personlige stilarter. Forberedte samtale-, model-, begrundelses-, prompt- og meddelelses- UUID felter tilsidesætter stadig den registrerede anmodning (`open-sse/executors/claude-web/browserTransport.ts:175`). Browserskabeloner er omfattet af en hash af konto, organisation, cookie, landestandard og tidszone og udløber efter 30 minutter (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Når en direkte anmodning ikke har nogen opkaldsværktøjer, kan den genbruge den pågældende skabelon. Eksplicitte opkaldsværktøjer har forrang (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transportvalg

Standardstien er `sendClaudeWebDirect()`, som kalder `tlsFetchClaude()` med den konfigurerede Chrome 146-profil og den medfølgende cookie (`open-sse/services/claudeTlsClient.ts:23`). Den starter ikke en solver eller fremstiller en erstatningscookie.

Indstil `WEB_COOKIE_USE_BROWSER` til `1`, `true` eller `on` for at gøre den kontoomfattede browseradapter til den primære transport. Indstil `OMNIROUTE_BROWSER_POOL` til en af de samme værdier for at tillade en anerkendt Cloudflare 403-udfordring at falde tilbage fra direkte transport til browseradapteren (`open-sse/executors/claude-web.ts:195`). Andre HTTP fejl udløser ikke dette tilbagefald.

Browseradapteren opbevarer cookies i den samme poolede Playwright kontekst, bruger den hash-kodede nøgle, der er beskrevet ovenfor, og sender færdiggørelsen fra den kontekst (`open-sse/executors/claude-web/browserTransport.ts:444`). Den eksporterer aldrig en browser-løst cookie til den direkte TLS klient. Browserforsøg kræver en ikke-udløbet UI skabelon bundet til den samme faktiske Playwright kontekst (`open-sse/executors/claude-web/browserTransport.ts:467`). Browsersvarslæsninger kører trinvist på den godkendte side, imødekommer anmodning om annullering og annullerer opstrømsteksten, så snart den overstiger 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Eksekveren returnerer en redigeret revisionsprojektion til den delte anmodningslogger: organisation, samtale og besked UUIDs, prompttekst, værktøjsdefinitioner, cookies og enhedsidentifikatorer er udelukket (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transportundtagelser returnerer også en generisk forbindelsesfejl i stedet for den kastede meddelelse.

### SSE adfærd

`createClaudeWebResponse()` håndterer LF eller CRLF framing og multiline `data:` felter. Den kortlægger tekstdeltaer til `content`, tænker deltaer til `reasoning_content`, og kendte metadatahændelser til `claude_web` svarudvidelsen. Hver metadatahændelse projiceres gennem sin egen felttilladelsesliste (`open-sse/executors/claude-web/stream.ts:37`). Metadataene for samtalen, forældremeddelelsen, assistentmeddelelsen og operationen returneres også i `X-OmniRoute-Claude-Web-*` headers (`open-sse/executors/claude-web/stream.ts:364`).

Parseren mislykkes lukket på misformet JSON, upstream `error` hændelser, ukendte hændelsestyper, ugyldig rækkefølge, indholdsblok-uoverensstemmelser eller EOF før `message_stop`. Streaming output udsender en finish chunk og en `[DONE]`; bufferet output bruger den samme parser. Parseren behandler `message_stop` som terminal med det samme, annullerer efterfølgende opstrømsdata og udbreder nedstrømsannullering til opstrømslæseren (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Uterminerede SSE linjer og akkumulerede hændelser er begrænset til 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Filer

| Fil                                                      | Formål                                |
| -------------------------------------------------------- | ------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statisk udbydermodelregistrering      |
| `open-sse/executors/claude-web.ts`                       | Eksekutør orkestrering                |
| `open-sse/executors/claude-web/payload.ts`               | Nyttelast og værktøjstransformation   |
| `open-sse/executors/claude-web/session.ts`               | Drej tilstand og transskriptionscache |
| `open-sse/executors/claude-web/transport.ts`             | Direkte transportadapter              |
| `open-sse/executors/claude-web/browserTransport.ts`      | Kontobaseret browseradapter           |
| `open-sse/executors/claude-web/stream.ts`                | Streng SSE -oversættelse              |
| `open-sse/services/claudeTlsClient.ts`                   | Native TLS transport                  |
| `open-sse/services/browserPool.ts`                       | Poolede Playwright sammenhænge        |

### Afprøvning

Kør den deterministiske Claude websuite uden rigtige legitimationsoplysninger:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

De dramatikerafhængige cases i `tests/unit/claude-web-auto-refresh.test.ts` springes eksplicit over. Dette lager definerer i øjeblikket ikke et legitimationsregistreret Claude Web live-test script, så disse oversprungne tilfælde er ikke runtime bevis.

### Opsætning

1. Start OmniRoute med `npm run dev` eller en indbygget installation.
2. Åbn Dashboard → Providers → Tilføj udbyder.
3. Vælg kategorien Web Cookie og Claude Web.
4. Indsæt den fulde cookie-header, der er kopieret fra en godkendt `claude.ai` anmodning.
