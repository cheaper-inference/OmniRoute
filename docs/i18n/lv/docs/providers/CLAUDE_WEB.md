# Providers — Claude Web (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` nosūta OpenAI formāta tērzēšanas pieprasījumus, izmantojot autentificētu `claude.ai` pārlūkprogrammas sesiju. Izpildītājs normalizē piegādāto sīkfailu, atrisina vienu autentificētu organizāciju, sagatavo sarunas stāvokli, atlasa tiešo vai pārlūkprogrammas transportu un stingri pārtulko augšupvērsto SSE atbildi. Orķestrācija ir `open-sse/executors/claude-web.ts:320` valodā.

> **Vai esat jauns tīmekļa sīkfailu nodrošinātāju lietotājs?**
>
> Lasīt**`docs/getting-started/WEB-COOKIE-GUIDE.md`** vispārīgu iestatīšanas procesu, autentifikācijas norādījumus, ierobežojumus un problēmu novēršanu, pirms sekojat šai pakalpojumu sniedzējam paredzētajai rokasgrāmatai.

### Modeļu katalogs

Pakalpojumu sniedzēju reģistrs atklāj tieši šos četrus statiskos modeļus IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modelis ID               | Parādāmais vārds             |
| ------------------------ | ---------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (tīmeklis) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (tīmeklis)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (tīmeklis)   |
| `claude-3-opus-20240229` | Claude Opus 3 (tīmeklis)     |

Jebkurš cits modelis ID tiek atteikts ar 400, pirms kaut kas tiek nosūtīts uz `claude.ai`.

> **Pensijā aizgājušais modelis:** `claude-sonnet-4-6` vairs nepiedāvā bezmaksas claude.ai atlasītājs (tas tika norādīts kā izbeigts 2026. 12.07. tveršanā un tika noņemts līdz 2026. gada 12. gada 15. gadam), tāpēc tas nav iekļauts reģistrā. Uz `cw/claude-sonnet-4-6` piespraustie pieprasījumi tagad atgriež 400; tā vietā izmantojiet sarakstā norādīto modeli (noklusējums ir `claude-haiku-5-5` ).

Šim pakalpojumu sniedzējam nav ieviesta dinamiskā modeļa atklāšana. Iepriekš minētais saraksts ir izpildlaika katalogs.

> [!WARNING]
> **Claude Web ir veids, kā bezmaksas claude.ai lietotāji var sasniegt Claude, nevis maksas lietotāji.** Maksas konts, kas to izmanto, ļoti iespējams, tiks neatgriezeniski bloķēts pakalpojumu sniegšanas noteikumu pārkāpuma dēļ. Šī iemesla dēļ šī pakalpojumu sniedzēja modeļu sarakstā ir tikai modeļi, kurus var izmantot bezmaksas konts, kā arī Opus 3, ko Claude kods nepiedāvā.** Maksas lietotājiem ir ļoti ieteicams tā vietā izmantot Claude kodu vai Anthropic API** , ja vien viņiem nav nepieciešams Opus 3.

### Akreditācijas dati un organizācijas risinājums

Norādiet vai nu pilnu `claude.ai` sīkfaila galveni, vai tukšu sesijas vērtību. Tukšās vērtības tiek normalizētas uz `sessionKey`; citi sīkfaili tiek saglabāti, ja tie tiek piegādāti. Izpildītājs pieņem sīkfailu, izmantojot `cookie` vai `apiKey`, un nolasa izvēles `deviceId` un `orgId` vērtības no savienojuma datiem (`open-sse/executors/claude-web.ts:72`).

Ja `orgId` nav, izpildītājs izsauc `GET https://claude.ai/api/organizations` un izmanto pirmo organizāciju, ko atgriezusi autentificētā Claude tīmekļa sesija (`open-sse/executors/claude-web.ts:141`). To neizdodas aizvērt, ja netiek atgriezta neviena derīga organizācija, tiek ziņots par noraidītu sesijas autorizāciju kā 401 un atšķir Cloudflare izaicinājumu no autentifikācijas kļūmes.

### Sarunu operācijas

Izvēles augstākā līmeņa `claude_web` objekts ir stingrs. Nezināmi lauki tiek noraidīti. Tā pieņemtie lauki ir definēti `open-sse/executors/claude-web/session.ts:50`:

| Lauks                 | Nozīme                                                                       |
| --------------------- | ---------------------------------------------------------------------------- |
| `operation`           | `completion` pēc noklusējuma; izmantojiet `retry`, lai atkārtotu pagriezienu |
| `conversation_id`     | Skaidra UUID esošai sarunai                                                  |
| `parent_message_uuid` | Skaidrs UUID vecāku palīga ziņojumam                                         |
| `timezone`            | Derīgs IANA laika joslas nosaukums                                           |
| `locale`              | Strukturāli derīga lokalizācija                                              |
| `tool_states`         | Izvēles konta rīku stāvokļa masīvs, ierobežots līdz 128 ierakstiem           |

Sagatavotajos pieprasījumos tiek izmantots viens no diviem augšupējiem galapunktiem (`open-sse/executors/claude-web.ts:203`):

- Jauns vai turpmāks pagrieziens tiek publicēts `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Atkārtots mēģinājums tiek nosūtīts uz `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Jauns pagrieziens ietver `create_conversation_params`. Kešatmiņā saglabāta vai tieši saistīta sekošana ietver `parent_message_uuid` un izlaiž `create_conversation_params`. Lai mēģinātu vēlreiz, ir nepieciešama gan saruna, gan vecāku ziņojuma stāvoklis, un uzvedne netiek nosūtīta (`open-sse/executors/claude-web/session.ts:254`). Jaunās sarunas atver autentificēto UI vietnē `/new`; kešatmiņā saglabātie vai tieši saistītie turpinājumi atver precīzu sarunas lapu (`open-sse/executors/claude-web/session.ts:324`).

Sarunas stāvoklis ir atmiņā esoša kešatmiņa, ko nodrošina SHA-256 konta darbības joma un kanoniskais zvanītāja atšifrējums. Ierakstu derīguma termiņš beidzas pēc 30 minūtēm, un kešatmiņa ir ierobežota līdz 5000 ierakstiem (`open-sse/executors/claude-web/session.ts:12`). Stāvoklis tiek veikts tikai pēc tam, kad striktais straumes parsētājs ievēro `message_stop`; process tiek restartēts, izmetiet to. Ja kešatmiņa ir izlaista, vairāku ziņojumu pieprasījums tiek serializēts vienā atkopšanas uzvednē, tā vietā, lai klusi izmestu iepriekšējos ziņojumus.

Lokalizācija un laika josla izmanto šo prioritāti: pieprasiet `claude_web` vērtību, savienojuma vērtību, izpildlaika vērtību, pēc tam `en-US` lokalizācijai vai `UTC` laika joslai (`open-sse/executors/claude-web/session.ts:218`).

### Rīki un kravnesību pieprasīšana

Tiešie pieprasījumi pārveido tikai strukturāli derīgus OpenAI funkciju rīkus, ko nodrošina zvanītājs. Nav izveidots statisks noklusējuma rīku saraksts (`open-sse/executors/claude-web/payload.ts:102`).

Tā vietā pārlūkprogrammas pieprasījumi tver autentificēto UI pieprasījumu un saglabā tā konta rīkus, rīku stāvokļus un personalizētos stilus. Sagatavotie sarunas, modeļa, argumentācijas, uzvednes un ziņojuma UUID lauki joprojām ignorē uzņemto pieprasījumu (`open-sse/executors/claude-web/browserTransport.ts:175`). Pārlūkprogrammu veidnes ir tvērušas pēc konta, organizācijas, sīkfaila, lokalizācijas un laika joslas, un to derīguma termiņš beidzas pēc 30 minūtēm (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Ja tiešajam pieprasījumam nav zvanītāja rīku, tas var atkārtoti izmantot šo tvēruma veidni; priekšroka tiek dota skaidra zvanītāja rīkiem (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transporta izvēle

Noklusējuma ceļš ir `sendClaudeWebDirect()`, kas izsauc `tlsFetchClaude()` ar konfigurētu Chrome 146 profilu un piegādāto sīkfailu (`open-sse/services/claudeTlsClient.ts:23`). Tas nepalaiž risinātāju un neizgatavo aizstājēj sīkfailu.

Iestatiet `WEB_COOKIE_USE_BROWSER` uz `1`, `true` vai `on` lai konta darbības jomas pārlūkprogrammas adapteris būtu primārais transports. Iestatiet `OMNIROUTE_BROWSER_POOL` uz vienu no tām pašām vērtībām, lai ļautu atpazītajam Cloudflare 403 izaicinājumam atgriezties no tiešās transportēšanas uz pārlūkprogrammas adapteri (`open-sse/executors/claude-web.ts:195`). Citas HTTP kļūmes neizraisa šo atkāpšanos.

Pārlūka adapteris sīkfailus saglabā tajā pašā apvienotajā Playwright kontekstā, izmanto iepriekš aprakstīto tvēruma jaukto atslēgu un nosūta pabeigšanu no šī konteksta (`open-sse/executors/claude-web/browserTransport.ts:444`). Tā nekad neeksportē pārlūkprogrammas atrisinātu sīkfailu tiešajā TLS klientā. Pārlūkprogrammas atkārtotajiem mēģinājumiem nepieciešama UI veidne, kurai nav beidzies derīguma termiņš, kas ir saistīta ar to pašu faktisko Playwright kontekstu (`open-sse/executors/claude-web/browserTransport.ts:467`). Pārlūka atbildes nolasījumi tiek pakāpeniski izpildīti autentificētajā lapā, tiek atcelts cieņas pieprasījums un tiek atcelts augšējais pamatteksts, tiklīdz tas pārsniedz 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Izpildītājs atgriež rediģētu audita projekciju koplietotajam pieprasījumu reģistrētājam: organizācija, saruna un ziņojums UUIDs, uzvednes teksts, rīku definīcijas, sīkfaili un ierīces identifikatori tiek izslēgti (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transporta izņēmumi arī atgriež vispārīgu savienojuma kļūdu, nevis izmesto ziņojumu.

### SSE uzvedība

`createClaudeWebResponse()` apstrādā LF vai CRLF kadrējumu un vairākrindu `data:` laukus. Tas kartē teksta deltas uz `content`, domāšanas deltas uz `reasoning_content` un zināmos metadatu notikumus ar `claude_web` atbildes paplašinājumu. Katrs metadatu notikums tiek projicēts, izmantojot sava lauka atļauju sarakstu (`open-sse/executors/claude-web/stream.ts:37`). Sarunas, vecāku ziņojuma, asistenta ziņojuma un darbības metadati tiek atgriezti arī `X-OmniRoute-Claude-Web-*` galvenēs (`open-sse/executors/claude-web/stream.ts:364`).

Parsētājs neizdodas aizvērt nepareizi veidotu JSON, augšupvērstiem `error` notikumiem, nezināmiem notikumu veidiem, nederīgu secību, satura bloku neatbilstībām vai EOF pirms `message_stop`. Straumēšanas izvade izstaro vienu apdares gabalu un vienu `[DONE]`; buferizētā izvade izmanto to pašu parsētāju. Parsētājs nekavējoties apstrādā `message_stop` kā termināli, atceļ beigu augšupējos datus un izplata pakārtoto atcelšanu uz augšupējo lasītāju (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Nepārtraukto SSE līniju un uzkrāto notikumu ierobežojums ir 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Faili

| Fails                                                    | Mērķis                                           |
| -------------------------------------------------------- | ------------------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statiskais pakalpojumu sniedzēja modeļu reģistrs |
| `open-sse/executors/claude-web.ts`                       | Izpildītāja orķestrēšana                         |
| `open-sse/executors/claude-web/payload.ts`               | Kravas un instrumentu pārveidošana               |
| `open-sse/executors/claude-web/session.ts`               | Pagrieziet stāvokli un atšifrējumu kešatmiņu     |
| `open-sse/executors/claude-web/transport.ts`             | Tiešā transportēšanas adapteris                  |
| `open-sse/executors/claude-web/browserTransport.ts`      | Konta tvēruma pārlūkprogrammas adapteris         |
| `open-sse/executors/claude-web/stream.ts`                | Stingrs SSE tulkojums                            |
| `open-sse/services/claudeTlsClient.ts`                   | Vietējais TLS transports                         |
| `open-sse/services/browserPool.ts`                       | Apvienotie Playwright konteksti                  |

### Testēšana

Palaidiet deterministisko Claude tīmekļa komplektu bez reāliem akreditācijas datiem:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

No dramaturga atkarīgie gadījumi `tests/unit/claude-web-auto-refresh.test.ts` ir nepārprotami izlaisti. Šajā krātuvē pašlaik nav definēts Claude Web tiešraides testa skripts ar akreditācijas datiem, tāpēc šie izlaistie gadījumi nav izpildlaika pierādījums.

### Iestatīšana

1. Sāciet OmniRoute ar `npm run dev` vai iebūvētu instalāciju.
2. Atveriet informācijas paneli → Providers → Add Provider.
3. Atlasiet Web Cookie kategoriju un Claude Web.
4. Ielīmējiet pilnu sīkfaila galveni, kas nokopēta no autentificēta `claude.ai` pieprasījuma.
