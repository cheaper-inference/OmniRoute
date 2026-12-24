# Providers — Claude Web (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` siunčia OpenAI formato pokalbių užklausas per autentifikuotą `claude.ai` naršyklės seansą. Vykdytojas normalizuoja pateiktą slapuką, išsprendžia vieną autentifikuotą organizaciją, paruošia pokalbio būseną, pasirenka tiesioginį arba naršyklės transportavimą ir griežtai išverčia SSE atsakymą. Orkestravimas yra `open-sse/executors/claude-web.ts:320`.

> **Naujas žiniatinklio slapukų teikėjas?**
>
> Skaityti**`docs/getting-started/WEB-COOKIE-GUIDE.md`** apie bendrą sąrankos procesą, autentifikavimo nurodymus, apribojimus ir trikčių diagnostiką, prieš vadovaudamiesi šiuo konkretaus teikėjo vadovu.

### Modelių katalogas

Teikėjų registre pateikiami būtent šie keturi statiniai modeliai IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modelis ID               | Rodomas vardas                   |
| ------------------------ | -------------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (žiniatinklis) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (žiniatinklis)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (žiniatinklis)   |
| `claude-3-opus-20240229` | Claude Opus 3 (žiniatinklis)     |

Bet kurio kito modelio ID atsisakoma su 400 prieš ką nors siunčiant į `claude.ai`.

> **Išėjęs į pensiją modelis:** `claude-sonnet-4-6` nebesiūlo nemokamas claude.ai rinkiklis (2026-12-07 fiksuojant jis buvo įtrauktas į sąrašą ir pašalintas iki 2026-12-15), todėl jo nėra registre. Užklausos, prisegtos prie `cw/claude-sonnet-4-6`, dabar grąžina 400; vietoj to naudokite nurodytą modelį (numatytasis yra `claude-haiku-5-5` ).

Dinaminis modelio atradimas neįdiegtas šiam teikėjui. Aukščiau pateiktas sąrašas yra vykdymo laiko katalogas.

> [!WARNING]
> **Claude Web yra būdas nemokamai claude.ai vartotojams pasiekti Claude, o ne mokamų vartotojų būdas.** Labai tikėtina, kad ją naudojanti mokama paskyra bus visam laikui užblokuota dėl paslaugų teikimo sąlygų pažeidimo. Dėl šios priežasties šio teikėjo modelių sąraše yra tik modeliai, kuriuos gali naudoti nemokama paskyra, taip pat Opus 3, kurio Claude kodas nesiūlo.** Mokamiems vartotojams labai primygtinai rekomenduojama naudoti Claude kodą arba Anthropic API** , nebent jiems reikia „Opus 3“.

### Įgaliojimai ir organizacijos sprendimas

Pateikite visą `claude.ai` slapuko antraštę arba tuščią seanso reikšmę. Grynosios reikšmės normalizuojamos į `sessionKey`; kiti slapukai išsaugomi, jei jie pateikiami. Vykdytojas priima slapuką per `cookie` arba `apiKey` ir nuskaito pasirenkamas `deviceId` ir `orgId` reikšmes iš ryšio duomenų (`open-sse/executors/claude-web.ts:72`).

Jei `orgId` nėra, vykdytojas iškviečia `GET https://claude.ai/api/organizations` ir naudoja pirmąją organizaciją, kurią grąžina autentifikuota Claude žiniatinklio sesija (`open-sse/executors/claude-web.ts:141`). Jis nepavyksta uždaryti, kai negrąžinama jokia tinkama organizacija, pranešama apie atmestą seanso įgaliojimą kaip 401 ir atskiria Cloudflare iššūkį nuo autentifikavimo gedimo.

### Pokalbio operacijos

Pasirenkamas aukščiausio lygio `claude_web` objektas yra griežtas. Nežinomi laukai atmetami. Jo priimti laukai yra apibrėžti `open-sse/executors/claude-web/session.ts:50`:

| Laukas                | Reikšmė                                                                 |
| --------------------- | ----------------------------------------------------------------------- |
| `operation`           | `completion` pagal nutylėjimą; naudokite `retry` pakartotiniam posūkiui |
| `conversation_id`     | Aiškus UUID esamam pokalbiui                                            |
| `parent_message_uuid` | Aiškus UUID tėvų padėjėjo pranešimui                                    |
| `timezone`            | Tinkamas IANA laiko juostos pavadinimas                                 |
| `locale`              | Struktūriškai tinkama lokalė                                            |
| `tool_states`         | Pasirenkamas paskyros įrankių būsenos masyvas, apribotas iki 128 įrašų  |

Parengtose užklausose naudojamas vienas iš dviejų galutinių taškų (`open-sse/executors/claude-web.ts:203`):

- Naujas arba tolesnis posūkis skelbiamas į `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Bandymas iš naujo paskelbti `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Naujas posūkis apima `create_conversation_params`. Talpykloje saugomas arba aiškiai susietas tolesnis veiksmas apima `parent_message_uuid` ir praleidžia `create_conversation_params`. Bandant dar kartą reikia ir pokalbio, ir pirminio pranešimo būsenos, o raginimas nesiunčiamas (`open-sse/executors/claude-web/session.ts:254`). Nauji pokalbiai atidaro autentifikuotą UI adresu `/new`; talpykloje saugomi arba aiškiai susieti tolesni veiksmai atveria tikslų pokalbio puslapį (`open-sse/executors/claude-web/session.ts:324`).

Pokalbio būsena yra atmintyje esanti talpykla, pažymėta SHA-256 paskyros apimtimi ir kanoniniu skambinančiojo nuorašu. Įrašų galiojimo laikas baigiasi po 30 minučių, o talpykla yra apribota iki 5000 įrašų (`open-sse/executors/claude-web/session.ts:12`). Būsena nustatoma tik po to, kai griežtas srauto analizatorius pastebi `message_stop`; procesas paleidžiamas iš naujo, išmeskite jį. Praleidus talpyklą, kelių pranešimų užklausa suskirstoma į vieną atkūrimo raginimą, o ne tyliai atmetami ankstesni pranešimai.

Lokalėje ir laiko juostoje naudojama ši pirmenybė: užklausa `claude_web` reikšmė, ryšio reikšmė, vykdymo trukmė, tada `en-US` lokalei arba `UTC` laiko juostai (`open-sse/executors/claude-web/session.ts:218`).

### Įrankiai ir užklausa naudingos apkrovos

Tiesioginės užklausos transformuoja tik struktūriškai galiojančius skambinančiojo pateiktus OpenAI funkcijos įrankius. Nėra sukurto statinio numatytųjų įrankių sąrašo (`open-sse/executors/claude-web/payload.ts:102`).

Vietoj to, naršyklės užklausos užfiksuoja autentifikuotą UI užklausą ir išlaiko paskyros įrankius, įrankių būsenas ir suasmenintus stilius. Parengti pokalbio, modelio, samprotavimų, raginimo ir pranešimo UUID laukai vis tiek nepaiso užfiksuotos užklausos (`open-sse/executors/claude-web/browserTransport.ts:175`). Naršyklės šablonai priklauso nuo paskyros, organizacijos, slapuko, lokalės ir laiko juostos maišos ir nustoja galioti po 30 minučių (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Kai tiesioginėje užklausoje nėra skambinančiojo įrankių, ji gali pakartotinai naudoti tą aprėpties šabloną; aiškaus skambintojo įrankiai turi pirmenybę (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transporto pasirinkimas

Numatytasis kelias yra `sendClaudeWebDirect()`, kuris iškviečia `tlsFetchClaude()` su sukonfigūruotu Chrome 146 profiliu ir pateiktu slapuku (`open-sse/services/claudeTlsClient.ts:23`). Ji nepaleidžia sprendiklio ir negamina pakaitinio slapuko.

Nustatykite `WEB_COOKIE_USE_BROWSER` į `1`, `true` arba `on` kad paskyros apimties naršyklės adapteris taptų pirminiu transportavimu. Nustatykite `OMNIROUTE_BROWSER_POOL` į vieną iš tų pačių reikšmių, kad atpažintas Cloudflare 403 iššūkis sugrįžtų nuo tiesioginio perkėlimo į naršyklės adapterį (`open-sse/executors/claude-web.ts:195`). Kiti HTTP gedimai nesuaktyvina to atsarginio režimo.

Naršyklės adapteris saugo slapukus tame pačiame sutelktame Playwright kontekste, naudoja anksčiau aprašytą taikymo srities maišos raktą ir siunčia užbaigimą iš to konteksto (`open-sse/executors/claude-web/browserTransport.ts:444`). Ji niekada neeksportuoja naršyklės išspręsto slapuko į tiesioginį TLS klientą. Naršyklės kartojimui reikalingas nepasibaigęs UI šablonas, susietas su tuo pačiu faktiniu Playwright kontekstu (`open-sse/executors/claude-web/browserTransport.ts:467`). Naršyklės atsako skaitymai paleidžiami laipsniškai autentifikuotame puslapyje, atšaukiama garbės užklausa ir atšaukiamas ankstesnis tekstas, kai tik jis viršija 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Vykdytojas grąžina redaguotą audito projekciją į bendrinamą užklausų registratorių: organizacija, pokalbis ir pranešimas UUIDs, raginimas tekstas, įrankių apibrėžimai, slapukai ir įrenginio identifikatoriai neįtraukiami (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transporto išimtys taip pat pateikia bendrąją ryšio klaidą, o ne išmestą pranešimą.

### SSE elgesys

`createClaudeWebResponse()` tvarko LF arba CRLF kadravimą ir kelių eilučių `data:` laukus. Jis susieja teksto deltus su `content`, mąstymo deltus į `reasoning_content` ir žinomus metaduomenų įvykius su `claude_web` atsako plėtiniu. Kiekvienas metaduomenų įvykis projektuojamas per savo lauko leidžiamųjų sąrašą (`open-sse/executors/claude-web/stream.ts:37`). Pokalbio, tėvų pranešimo, asistento pranešimo ir operacijos metaduomenys taip pat pateikiami `X-OmniRoute-Claude-Web-*` antraštėse (`open-sse/executors/claude-web/stream.ts:364`).

Analizatorius nepavyksta uždaryti netinkamai suformuotų JSON, prieš srovę vykstančių `error` įvykių, nežinomų įvykių tipų, netinkamo išdėstymo, turinio blokų neatitikimų arba EOF prieš `message_stop`. Srautinio perdavimo išvestis skleidžia vieną apdailos gabalą ir vieną `[DONE]`; buferinė išvestis naudoja tą patį analizatorių. Analizatorius nedelsdamas traktuoja `message_stop` kaip terminalą, atšaukia paskutinius duomenis ir perduoda pasroviui skirtą atšaukimą į priešsrovės skaitytuvą (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Nenutrauktos SSE eilutės ir sukaupti įvykiai apribojami iki 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Failai

| Failas                                                   | Tikslas                                          |
| -------------------------------------------------------- | ------------------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statinis teikėjo modelių registras               |
| `open-sse/executors/claude-web.ts`                       | Vykdytojo orkestruotė                            |
| `open-sse/executors/claude-web/payload.ts`               | Naudingosios apkrovos ir įrankių transformavimas |
| `open-sse/executors/claude-web/session.ts`               | Pasukite būseną ir nuorašo talpyklą              |
| `open-sse/executors/claude-web/transport.ts`             | Tiesioginio transportavimo adapteris             |
| `open-sse/executors/claude-web/browserTransport.ts`      | Paskyros apimties naršyklės adapteris            |
| `open-sse/executors/claude-web/stream.ts`                | Griežtas SSE vertimas                            |
| `open-sse/services/claudeTlsClient.ts`                   | Vietinis TLS transportas                         |
| `open-sse/services/browserPool.ts`                       | Sujungti Playwright kontekstai                   |

### Testavimas

Paleiskite deterministinį Claude žiniatinklio rinkinį be tikrų kredencialų:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Nuo dramaturgo priklausomi atvejai `tests/unit/claude-web-auto-refresh.test.ts` yra aiškiai praleisti. Ši saugykla šiuo metu neapibrėžia kredencialų turinčio Claude žiniatinklio tiesioginio testavimo scenarijaus, todėl šie praleisti atvejai nėra laikomi įrodymais.

### Sąranka

1. Pradėkite OmniRoute su `npm run dev` arba įmontuotu įrenginiu.
2. Atidaryti prietaisų skydelį → Providers → Pridėti teikėją.
3. Pasirinkite Web Cookie kategoriją ir Claude Web.
4. Įklijuokite visą slapuko antraštę, nukopijuotą iš autentifikuotos `claude.ai` užklausos.
