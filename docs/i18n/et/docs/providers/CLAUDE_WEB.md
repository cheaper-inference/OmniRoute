# Providers — Claude Web (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` saadab OpenAI-vormingus vestlustaotlusi autentitud `claude.ai` -brauseri seansi kaudu. Käivitaja normaliseerib tarnitud küpsise, lahendab ühe autentitud organisatsiooni, valmistab ette vestluse oleku, valib otsese või brauseri transpordi ja tõlgib rangelt ülesvoolu SSE vastuse. Orkestratsioon on `open-sse/executors/claude-web.ts:320`.

> **Kas olete veebiküpsiste pakkujatega uus?**
>
> Lugege**`docs/getting-started/WEB-COOKIE-GUIDE.md`** üldise häälestusprotsessi, autentimisjuhiste, piirangute ja tõrkeotsingu jaoks enne selle pakkujapõhise juhendi järgimist.

### Mudeli kataloog

Pakkujate register paljastab täpselt need neli staatilist mudelit IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Mudel ID                 | Kuvatav nimi             |
| ------------------------ | ------------------------ |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (veeb) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (veeb)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (veeb)   |
| `claude-3-opus-20240229` | Claude Opus 3 (veeb)     |

Kõigile muudele ID mudelitele keeldutakse 400-ga enne, kui midagi `claude.ai` le saadetakse.

> **Pensionile jäänud mudel:** Tasuta claude.ai valija `claude-sonnet-4-6` enam ei paku (see oli 2026.12.2007 jäädvustamisel lõpetatud ja eemaldati 2026.12.15), seega pole seda registris. `cw/claude-sonnet-4-6` -le kinnitatud taotlused tagastavad nüüd 400; kasutage selle asemel loetletud mudelit (vaikeseade on `claude-haiku-5-5` ).

Dünaamiline mudelituvastus pole selle pakkuja jaoks rakendatud. Ülaltoodud loend on käitusaja kataloog.

> [!WARNING]
> **Claude Web on viis, kuidas tasuta claude.ai kasutajad jõuavad Claude, mitte tasulised kasutajad.** Seda kasutav tasuline konto keelatakse suure tõenäosusega teenusetingimuste rikkumise tõttu jäädavalt. Sel põhjusel on selle pakkuja mudeliloendis ainult need mudelid, mida tasuta konto saab kasutada, ja Opus 3, mida Claude Code ei paku.** Tasulistele kasutajatele soovitatakse tungivalt kasutada koodi Claude või Anthropic API** , kui neil pole vaja Opus 3.

### Volikirjad ja organisatsiooni lahendus

Esitage kas täielik `claude.ai` küpsisepäis või tühi seansi väärtus. Tühjad väärtused normaliseeritakse väärtusele `sessionKey`; muud küpsised säilivad, kui neid tarnitakse. Täitja aktsepteerib küpsist `cookie` või `apiKey` kaudu ja loeb ühendusandmetest (`open-sse/executors/claude-web.ts:72`) valikulised `deviceId` ja `orgId` väärtused.

Kui `orgId` puudub, kutsub täitja `GET https://claude.ai/api/organizations` ja kasutab esimest organisatsiooni, mille tagastab autentitud Claude veebiseanss (`open-sse/executors/claude-web.ts:141`). Selle sulgemine nurjub, kui ühtegi kehtivat organisatsiooni ei tagastata, teatab tagasilükatud seansi autoriseerimisest kui 401 ja eristab Cloudflare väljakutset autentimise ebaõnnestumisest.

### Vestlustoimingud

Valikuline tipptasemel `claude_web` objekt on range. Tundmatud väljad lükatakse tagasi. Selle aktsepteeritud väljad on määratletud `open-sse/executors/claude-web/session.ts:50`:

| Väli                  | Tähendus                                                                   |
| --------------------- | -------------------------------------------------------------------------- |
| `operation`           | `completion` vaikimisi; kasutage pöörde uuesti proovimiseks klahvi `retry` |
| `conversation_id`     | Olemasoleva vestluse selgesõnaline UUID                                    |
| `parent_message_uuid` | Vanemaabi sõnumi selgesõnaline UUID                                        |
| `timezone`            | Kehtiv IANA ajavööndi nimi                                                 |
| `locale`              | Struktuuriliselt kehtiv lokaat                                             |
| `tool_states`         | Valikuline konto tööriista oleku massiiv, piiratud 128 kirjega             |

Ettevalmistatud päringud kasutavad ühte kahest ülesvoolu lõpp-punktist (`open-sse/executors/claude-web.ts:203`):

- Uus või järgnev pööre postitatakse saidile `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Aadressile `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion` postitatakse uuesti katse.

Uus pööre sisaldab `create_conversation_params`. Vahemällu salvestatud või selgesõnaliselt lingitud järeltegevus sisaldab `parent_message_uuid` ja jätab välja `create_conversation_params`. Uuesti proovimine nõuab nii vestluse kui ka vanema sõnumi olekut ning viipa (`open-sse/executors/claude-web/session.ts:254`) ei saada. Uued vestlused avavad autentitud UI aadressil `/new`; vahemällu salvestatud või otseselt lingitud järelmeetmed avavad täpse vestluslehe (`open-sse/executors/claude-web/session.ts:324`).

Vestlusolek on mälusisene vahemälu, mis on sisestatud SHA-256 konto ulatuse ja helistaja kanoonilise transkriptsiooni abil. Kirjed aeguvad 30 minuti pärast ja vahemälu on piiratud 5000 kirjega (`open-sse/executors/claude-web/session.ts:12`). Olek on toime pandud alles pärast seda, kui range voo parser jälgib `message_stop`; protsess taaskäivitub, visake see ära. Vahemälu vahelejäämise korral jadatakse mitme sõnumiga päring üheks taasteviipaks, selle asemel et varasemaid sõnumeid vaikselt maha jätta.

Lokaadis ja ajavööndis kasutatakse seda prioriteeti: taotlege `claude_web` väärtust, ühenduse väärtust, käitusaja väärtust, seejärel lokaadi jaoks `en-US` või ajavööndi jaoks `UTC` (`open-sse/executors/claude-web/session.ts:218`).

### Tööriistad ja taotluskoormus

Otsesed päringud muudavad ainult helistaja tarnitud struktuurselt kehtivaid OpenAI -funktsiooni tööriistu. Ei ole valmistatud staatilist vaiketööriistade loendit (`open-sse/executors/claude-web/payload.ts:102`).

Selle asemel hõivavad brauseri päringud autentitud UI päringu ja säilitavad selle konto tööriistad, tööriista olekud ja isikupärastatud stiilid. Ettevalmistatud vestluse, mudeli, arutluskäigu, viipa ja sõnumi UUID väljad alistavad endiselt hõivatud päringu (`open-sse/executors/claude-web/browserTransport.ts:175`). Brauseri mallide ulatus on konto, organisatsiooni, küpsise, lokaadi ja ajavööndi räsi ning aeguvad 30 minuti pärast (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Kui otsepäringul pole helistaja tööriistu, saab see seda ulatusega malli uuesti kasutada; selgesõnalised helistaja tööriistad on ülimuslikud (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Transpordi valik

The default path is `sendClaudeWebDirect()`, which calls `tlsFetchClaude()` with the configured Chrome 146 profile and the supplied cookie (`open-sse/services/claudeTlsClient.ts:23`). It does not launch a solver or manufacture a replacement cookie.

Määrake `WEB_COOKIE_USE_BROWSER` väärtuseks `1`, `true` või `on` et muuta konto ulatusega brauseri adapter esmaseks transpordiks. Seadke `OMNIROUTE_BROWSER_POOL` ühele samadest väärtustest, et võimaldada tuvastatud Cloudflare 403 väljakutsel otseülekandelt brauseri adapterisse (`open-sse/executors/claude-web.ts:195`) tagasi pöörduda. Teised HTTP tõrked seda tagavara ei käivita.

Brauseri adapter hoiab küpsiseid samas koondatud Playwright kontekstis, kasutab ülalkirjeldatud ulatusega räsivõtit ja saadab sellest kontekstist lõpu (`open-sse/executors/claude-web/browserTransport.ts:444`). See ei ekspordi kunagi brauseri abil lahendatud küpsist otsesesse TLS kliendisse. Brauseri korduskatsed nõuavad aegumata UI malli, mis on seotud sama tegeliku Playwright kontekstiga (`open-sse/executors/claude-web/browserTransport.ts:467`). Brauseri vastuse lugemised jooksevad autentitud lehel järk-järgult, aupäringu tühistamine ja ülesvoolu keha tühistamine niipea, kui see ületab 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Täitja tagastab redigeeritud auditi projektsiooni jagatud päringu logijasse: korraldus, vestlus ja sõnum UUIDs, viip tekst, tööriistade definitsioonid, küpsised ja seadme identifikaatorid on välistatud (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Transpordi erandid tagastavad ka üldise ühenduse vea, mitte visatud sõnumi.

### SSE käitumine

`createClaudeWebResponse()` käsitleb LF või CRLF raamimist ja mitmerealisi `data:` välju. See vastendab teksti deltad `content`, mõtlemise deltad `reasoning_content` ja teadaolevad metaandmete sündmused `claude_web` vastuselaiendiga. Iga metaandmete sündmus projitseeritakse läbi oma väljade lubatud loendi (`open-sse/executors/claude-web/stream.ts:37`). Vestluse, vanemsõnumi, assistendi sõnumi ja operatsiooni metaandmed tagastatakse ka `X-OmniRoute-Claude-Web-*` päistes (`open-sse/executors/claude-web/stream.ts:364`).

Parseri sulgemine ebaõnnestub väära vorminguga JSON, ülesvoolu `error` sündmuste, tundmatute sündmuste tüüpide, kehtetu järjestuse, sisuplokkide mittevastavuse või EOF enne `message_stop` korral. Voogesituse väljund kiirgab ühe viimistlustüki ja ühe `[DONE]`; puhverdatud väljund kasutab sama parserit. Parser käsitleb `message_stop` viivitamatult terminalina, tühistab ülesvoolu olevad andmed ja edastab allavoolu tühistamise ülesvoolu lugejale (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Lõpetamata SSE ridade ja akumuleeritud sündmuste ülempiir on 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Failid

| Fail                                                     | Eesmärk                                         |
| -------------------------------------------------------- | ----------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Staatiline pakkuja mudeliregister               |
| `open-sse/executors/claude-web.ts`                       | Teostaja orkestratsioon                         |
| `open-sse/executors/claude-web/payload.ts`               | Kasulik koormus ja tööriistade ümberkujundamine |
| `open-sse/executors/claude-web/session.ts`               | Lülitage olek ja transkriptsiooni vahemälu      |
| `open-sse/executors/claude-web/transport.ts`             | Otsetranspordi adapter                          |
| `open-sse/executors/claude-web/browserTransport.ts`      | Konto ulatusega brauseri adapter                |
| `open-sse/executors/claude-web/stream.ts`                | Range SSE tõlge                                 |
| `open-sse/services/claudeTlsClient.ts`                   | Native TLS transport                            |
| `open-sse/services/browserPool.ts`                       | Ühendatud Playwright kontekstid                 |

### Testimine

Käivitage deterministlik Claude veebikomplekt ilma tõeliste mandaatideta:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Dramaturgist sõltuvad juhtumid `tests/unit/claude-web-auto-refresh.test.ts` jäetakse selgesõnaliselt vahele. See hoidla ei määratle praegu mandaadiga Claude veebi reaalajas testimise skripti, seega ei ole need vahele jäetud juhtumid käitusajakindlad.

### Seadistamine

1. Käivitage OmniRoute `npm run dev` või sisseehitatud installiga.
2. Avage armatuurlaud → Providers → Lisa pakkuja.
3. Valige kategooria Veebiküpsised ja Claude Web.
4. Kleepige autentitud `claude.ai` taotlusest kopeeritud küpsisefaili täielik päis.
