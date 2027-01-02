# ACP registry and registered CLI launchers (Yorùbá)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute ya **ìṣàwárí CLI**, **Agent Client Protocol abinibi**, àti
**àwọn ohun amúlò ìbámu stdio àtijọ́** sọ́tọ̀. Rírí fáìlì aláṣẹ kan tí a ti fi sílẹ̀ kò jẹ́ ẹ̀rí pé
ìfàṣẹsí rẹ̀, ìbámu awoṣe rẹ̀, tàbí ìmúrasílẹ̀ rẹ̀ tó láti bójú tó ìbéèrè kan.

Pátákó ìṣàkóso náà ń lo `GET /api/acp/agents` àti `POST /api/acp/agents` fún àkójọ
àti ìforúkọsílẹ̀ aṣojú àdáni. Àwọn wọ̀nyí jẹ́ ipa-ọ̀nà ìṣàkóso agbègbè-nìkan, kì í ṣe
API gbogbogbò fún ṣíṣe àwọn process tuntun tàbí fífi àwọn ìbéèrè ránṣẹ́. `AcpManager`
ti inú kò di àfidípò olupèsè HTTP láìfọwọ́yí.

## Awọn adehun ti o forukọsilẹ

`config/cli-tools-manifest.json` jẹ orisun otitọ fun awọn alakomeji ifilọlẹ ti a ṣe sinu, awọn ariyanjiyan, ati awọn ipo ẹhin. Iforukọsilẹ n gba awọn asọye rẹ lati inu ifihan yẹn. Wiwa ti wa ni ipamọ fun iṣẹju 60.

- `acp`: adehun Gemini ṣe ifilọlẹ `gemini --acp`. Titẹsi Antigravity CLI lọtọ (`agy`) ṣe iwadii `agy --version` ati ṣe ifilọlẹ `agy acp`. Awọn mejeeji lo ACP JSON-RPC ti o ni opin laini tuntun nipasẹ TypeScript SDK osise.
- `stdio-adapter`: awọn iwe adehun ti o forukọsilẹ miiran ṣe idaduro ohun-ini tuntun-input, ohun ti nmu badọgba stdout-jade. Akoko iṣẹjade iṣẹju-aaya meji dopin esi rẹ. Eleyi ohun ti nmu badọgba ṣe** kii ṣe** jẹri atilẹyin ACP abinibi fun awọn CLIs wọnyẹn.

Wo iwe ifilọlẹ osise fun [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) ati [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Onibara nlo [ACP SDK osise](https://github.com/agentclientprotocol/typescript-sdk) fun ipilẹṣẹ, ẹda igba, awọn ibeere kiakia, awọn iwifunni, ati ifagile.

Awọn asọye aṣoju-aṣa jẹ awọn adehun ifilọlẹ iṣakoso oludari. Fiforukọṣilẹ alakomeji ati awọn ariyanjiyan awọn ifunni ti o ṣe ilana awọn anfani ipaniyan agbegbe olumulo olupin; ìforúkọsílẹ kii ṣe apoti iyanrin. Awọn iwadii ẹya gba iṣẹ ṣiṣe ti o forukọsilẹ nikan ati asia ẹya ti a mọ.

## Ti abẹnu ifilọlẹ API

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

`spawn(agentId, options)` ṣe ipinnu iṣẹ ṣiṣe ati awọn ariyanjiyan lati asọye ti o forukọsilẹ ati gba `cwd` ati `env` gẹgẹbi awọn aṣayan ifilọlẹ rẹ. Koodu ohun elo ti o gbẹkẹle le kọja ariyanjiyan kẹta lọtọ pẹlu `httpMcpServers` ati imudojuiwọn ohun elo fun igba abinibi kan. Ifunni aiyipada ti ṣofo. Aṣoju gbọdọ polowo atilẹyin HTTP MCP ṣaaju ki o to gba eyikeyi awọn apejuwe olupin ni `session/new`. Oluṣakoso gba ẹbun naa ni ifilọlẹ ati lo awọn iye kanna fun ṣiṣẹda igba. Ifilọlẹ Antigravity nlo `--process-per-session` fun iru ẹbun bẹẹ.

Ọmọ naa jogun eto iṣẹ ṣiṣe kanna, ebute, agbegbe, ati atokọ iyọọda ijẹrisi gẹgẹbi awọn ifilọlẹ CLI. Server/provider asiri ko ba wa ni daakọ lati awọn obi ayika. Awọn iwe-ẹri ti o nilo nipasẹ CLI ti o yan gbọdọ jẹ ni gbangba tabi pese nipasẹ ijẹrisi agbegbe ti CLI tirẹ. Ọmọ naa tun ni awọn igbanilaaye eto faili olumulo agbegbe ati pe o le ka atunto tirẹ.

## Abinibi igbesi aye ati awọn opin

1. Pa alakomeji ti o forukọ silẹ, pilẹṣẹ ACP, ki o si ṣẹda igba fidimule ni itọsọna iṣẹ ti o yan. Ibẹrẹ ni opin iṣẹju-aaya mẹwa.
2. Fi itọka silẹ ki o gba awọn iwifunni ọrọ fun igba yẹn nikan. `sendPromptResult` da ọrọ ti o ya silẹ pada ati idi ti a royin ninu idahun RPC abinibi. `sendPrompt` da ọrọ pada fun boya ẹhin.
3. Lo akoko ipari kiakia kan, pẹlu eyikeyi ibẹrẹ ti ko pari; aiyipada 120 aaya. Awọn itọka igbakọọkan ni ilana kanna ni a kọ.
4. Ni akoko isinmi abinibi, gbiyanju `session/cancel` ki o fopin si ilana naa. Ferese 100 ms ti o ni opin jẹ ki ifitonileti naa ṣan ṣaaju ifopinsi.
5. Pa ipo irinna kuro ki o yọ igba nigbati ibẹrẹ ba kuna, asopọ tilekun, ilana naa jade, tabi olupe naa pa a.

Awọn ibeere igbanilaaye irinṣẹ jẹ kọ. Ko si eto faili tabi awọn agbara alabara ebute ti wa ni ipolowo. Awọn ihamọ wọnyi ko ṣe apoti apoti alakomeji ọmọ funrararẹ tabi rọpo awọn eto CLI tirẹ.

Mejeeji ọrọ abinibi ati ogún stdout/stderr ni idaduro pupọ julọ 1 MiB ti awọn ohun kikọ, titọju iṣẹjade tuntun pẹlu akiyesi gige kan. Férémù waya oníkọ̀ọ̀kan oníkọ̀ọ̀kan ní ààlà sí 2 MiB ti àwọn báiti kí ó tó sọ̀rọ̀ SDK. Atunto buffers fun tọ.

`kill(sessionId)` rán SIGTERM, lẹhinna SIGKILL lẹhin iṣẹju-aaya marun ti ilana naa ko ba ti jade. Legacy tọ akoko awọn akoko tu awọn olutẹtisi ati awọn aago silẹ ṣugbọn fi igba naa silẹ fun itọsi miiran; awọn olupe wa lodidi fun `kill()` tabi `killAll()` nigbati o ba ti pari.

## Awọn iṣẹlẹ ati ayewo

Alakoso n gbejade `stdout`, `stderr`, ati `exit`, ọkọọkan pẹlu `sessionId`. `sessionError` ṣe ijabọ aṣiṣe gbigbe ti a sọ di mimọ. Iṣẹlẹ `error` ibaramu jẹ itujade nikan nigbati o ni alabapin, nitorinaa alakomeji ti o padanu ko le fa aṣiṣe EventEmitter ti a ko mu.

Ipepada ohun elo imudojuiwọn n ṣakiyesi `tool_call` ati awọn iwifunni `tool_call_update` fun akoko ti ipilẹṣẹ lọwọlọwọ. Imudojuiwọn kọọkan n gbe ipe irinṣẹ ID ati pe o le ni abajade tabi data aṣiṣe. Osise naa ṣe ipe irinṣẹ ati gba abajade rẹ taara. Ṣe itọju gbogbo awọn ẹru isanwo ti a ṣe akiyesi bi data ti a ko gbẹkẹle.

- `getSession(sessionId)` da pada igba isakoso tabi `undefined`.
- `getActiveSessions()` yọkuro awọn akoko idaduro tabi idaduro.
- `sendInput(sessionId, input)` wa nikan fun ohun ti nmu badọgba ti ogún laaye; ACP abinibi kọ agbewọle aise lati daabobo ṣiṣan JSON-RPC rẹ.
- `killAll()` fopin si gbogbo igba ti a ṣakoso nipasẹ apẹẹrẹ yẹn.

## Àwọn ààlà ìfàṣẹ̀sí

Àwọn fixture tí àbájáde wọn dájú bo handshake abinibi, àbájáde ọ̀rọ̀, àwọn àṣẹ tí a kọ̀,
ìfagilé, àwọn prompt tí ń ṣiṣẹ́ lẹ́ẹ̀kan náà, ìpilẹ̀ṣẹ̀ tí ó kùnà, ìjáde process,
àwọn ààlà àbájáde, àti ìyasọ́tọ̀ àṣírí. Àwọn regression buffer/listener àtijọ́ tó ti wà
ṣì wà lábẹ́ àyẹ̀wò. Àwọn ìdánwò wọ̀nyí kò ṣe àfihàn ìwọlé Gemini tó ń ṣiṣẹ́
tàbí inference olupèsè tó ṣàṣeyọrí; àwọn wọ̀nyẹn nílò smoke test tí a ti fàyè sí lọ́tọ̀
nínú environment àfojúsùn.

## Àwọn àkọsílẹ̀ tó jọmọ́

- [Àwọn ìlànà aṣojú](./AGENT_PROTOCOLS_GUIDE.md)
- [Àwọn àdéhùn ìfilọ́lẹ̀ CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Àwọn irinṣẹ́ CLI](../reference/CLI-TOOLS.md)
- [Server A2A](./A2A-SERVER.md)
- [Àwọn aṣojú cloud](./CLOUD_AGENT.md)
