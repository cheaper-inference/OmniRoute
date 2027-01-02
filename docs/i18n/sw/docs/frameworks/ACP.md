# ACP registry and registered CLI launchers (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute hutenganisha **ugunduzi wa CLI**, **Agent Client Protocol asilia**, na
**adapta za zamani za stdio**. Kupatikana kwa binary iliyosakinishwa hakuthibitishi
uthibitishaji wake, uoanifu wa modeli, au utayari wake wa kushughulikia kidokezo.

Dashibodi hutumia `GET /api/acp/agents` na `POST /api/acp/agents` kwa orodha
na usajili wa mawakala maalum. Hizi ni njia za usimamizi za ndani pekee, si
API ya umma ya kuanzisha michakato au kuwasilisha vidokezo. `AcpManager` ya
ndani haigeuki kiotomatiki kuwa mbadala wa mtoa huduma wa HTTP.

## Mikataba iliyosajiliwa

`config/cli-tools-manifest.json` ndicho chanzo cha ukweli kwa jozi za uzinduzi zilizojengewa ndani, hoja, na hali za nyuma. Sajili hupata ufafanuzi wake kutoka kwa faili hiyo ya maelezo. Utambuzi umehifadhiwa kwa sekunde 60.

- `acp`: mkataba wa Gemini wazindua `gemini --acp`. Ingizo tofauti Antigravity CLI (`agy`) huchunguza `agy --version` na kuzindua `agy acp`. Zote mbili hutumia ACP iliyotengwa kwa laini mpya JSON-RPC kupitia TypeScript SDK rasmi .
- `stdio-adapter`: mikataba mingine iliyosajiliwa hubakiza urithi mpya wa pembejeo, adapta ya stdout-output. Kipindi cha kutofanya kitu cha sekunde mbili humaliza jibu lake. Adapta hii inafanya** sivyo** thibitisha usaidizi wa asili ACP kwa hizo CLIs.

Tazama hati rasmi ya uzinduzi wa [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) na [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Mteja hutumia [ACP SDK rasmi](https://github.com/agentclientprotocol/typescript-sdk) kwa kuanzisha, kuunda kipindi, maombi ya haraka, arifa na kughairi.

Ufafanuzi wa wakala maalum unasalia kuwa mikataba ya uzinduzi inayodhibitiwa na msimamizi. Kusajili mfumo wa jozi na hoja zinazochakata haki za utekelezaji za ndani za mtumiaji; usajili sio sanduku la mchanga. Uchunguzi wa toleo unakubali tu toleo lililosajiliwa na alama ya toleo linalotambulika.

## Uzinduzi wa ndani API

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

`spawn(agentId, options)` hutatua hoja zinazoweza kutekelezwa na kutoka kwa ufafanuzi uliosajiliwa na kukubali `cwd` na `env` kama chaguo zake za uzinduzi. Msimbo wa maombi unaoaminika unaweza kupitisha hoja ya tatu tofauti na `httpMcpServers` na urejeshaji wa usasishaji wa zana kwa kipindi cha asili. Ruzuku chaguo-msingi ni tupu. Wakala lazima atangaze usaidizi wa HTTP MCP kabla hajapokea maelezo yoyote ya seva katika `session/new`. Msimamizi ananasa ruzuku wakati wa uzinduzi na hutumia thamani sawa kuunda kipindi. Uzinduzi wa Antigravity hutumia `--process-per-session` kwa ruzuku kama hiyo.

Mtoto anarithi orodha ya ruhusa ya mfumo-endeshaji, terminal, eneo na vyeti kama vizindua CLI. Siri za Server/provider hazijanakiliwa kutoka kwa mazingira ya mzazi. Kitambulisho kinachohitajika na CLI iliyochaguliwa lazima ipitishwe kwa uwazi au itolewe kupitia uthibitishaji wa ndani wa CLI hiyo. Mtoto bado ana ruhusa ya mfumo wa faili wa mtumiaji wa karibu na anaweza kusoma usanidi wake mwenyewe.

## Mzunguko wa maisha ya asili na mipaka

1. Tengeneza mfumo wa jozi uliosajiliwa, anzisha ACP, na uunde kipindi kilichokitwa kwenye saraka ya kazi iliyochaguliwa. Uanzishaji una kikomo cha sekunde kumi.
2. Wasilisha haraka na kukusanya arifa za maandishi kwa kipindi hicho pekee. `sendPromptResult` hurejesha maandishi yaliyonaswa na sababu iliyoripotiwa katika majibu asilia RPC. `sendPrompt` inarudisha maandishi kwa aidha backend.
3. Tumia tarehe moja ya mwisho ya haraka, ikijumuisha uanzishaji wowote ambao haujakamilika; chaguo-msingi ni sekunde 120. Vidokezo vinavyofanana katika mchakato sawa vinakataliwa.
4. Muda wa asili umekwisha, jaribu `session/cancel` na usitishe mchakato. Dirisha lenye ms 100 huruhusu arifa kupeperushwa kabla ya kusitishwa.
5. Funga hali ya usafiri na uondoe kipindi uanzishaji unapofeli, muunganisho unafungwa, mchakato unatoka, au mpigaji simu ataua.

Maombi ya ruhusa ya zana yamekataliwa. Hakuna mfumo wa faili au uwezo wa mteja wa mwisho unaotangazwa. Vizuizi hivi havitasasisha mfumo wa jozi ya mtoto yenyewe au kuchukua nafasi ya mipangilio ya idhini ya CLI.

Maandishi asilia na urithi stdout/stderr huhifadhi herufi zisizozidi MiB 1, ikiweka towe jipya zaidi kwa notisi ya kupunguzwa. Fremu ya waya asilia ina MiB 2 za baiti kabla ya kuchanganua SDK. Vibafa huwekwa upya kwa kila kidokezo.

`kill(sessionId)` hutuma SIGTERM, kisha SIGKILL baada ya sekunde tano ikiwa mchakato haujatoka. Muda wa kuisha kwa urithi huachilia wasikilizaji na vipima muda lakini kiachie kipindi kipatikane kwa dodoso lingine; wapigaji simu hubakia kuwajibika kwa `kill()` au `killAll()` inapokamilika.

## Matukio na ukaguzi

Meneja anatoa `stdout`, `stderr`, na `exit`, kila moja ikiwa na `sessionId`. `sessionError` inaripoti hitilafu ya usafiri iliyosafishwa. Tukio la utangamano `error` hutolewa tu wakati lina mteja, kwa hivyo jozi inayokosekana haiwezi kusababisha hitilafu EventEmitter ambayo haijashughulikiwa.

Upigaji simu wa usasishaji wa hiari wa zana hutazama arifa za `tool_call` na `tool_call_update` kwa zamu ya sasa ya kipindi cha mwanzo. Kila sasisho hubeba simu ya zana ID na inaweza kujumuisha data ya matokeo au makosa. Mfanyakazi hufanya simu ya chombo na kupokea matokeo yake moja kwa moja. Chukulia mizigo yote iliyozingatiwa kama data isiyoaminika.

- `getSession(sessionId)` hurejesha kipindi kinachosimamiwa au `undefined`.
- `getActiveSessions()` haijumuishi vipindi vilivyosimamishwa au kusimamisha.
- `sendInput(sessionId, input)` inapatikana tu kwa adapta ya urithi hai; ACP asili inakataa ingizo ghafi ili kulinda mkondo wake wa JSON-RPC.
- `killAll()` hukatisha kila kikao kinachosimamiwa na mfano huo.

## Mipaka ya uthibitishaji

Fixtures thabiti hushughulikia handshake asilia, towe la maandishi, ruhusa
zilizokataliwa, kughairi, vidokezo vinavyoendeshwa kwa wakati mmoja, uanzishaji
ulioshindwa, kutoka kwa mchakato, vikomo vya towe, na utenganishaji wa siri.
Regressions zilizopo za bafa/visikilizaji vya zamani zinaendelea kushughulikiwa.
Majaribio haya hayaonyeshi kuingia moja kwa moja kwenye Gemini au inference
iliyofanikiwa ya mtoa huduma; hayo yanahitaji jaribio tofauti la smoke
lililoidhinishwa katika mazingira lengwa.

## Nyaraka zinazohusiana

- [Itifaki za mawakala](./AGENT_PROTOCOLS_GUIDE.md)
- [Mikataba ya uzinduzi wa CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Zana za CLI](../reference/CLI-TOOLS.md)
- [Seva ya A2A](./A2A-SERVER.md)
- [Mawakala wa wingu](./CLOUD_AGENT.md)
