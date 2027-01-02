# ACP registry and registered CLI launchers (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute na-ekewa **nchọpụta CLI**, **Agent Client Protocol nke e wuru n'ime ya**, na
**ihe nkwụnye stdio ochie**. Ịchọta binary arụnyere anaghị egosi na
ntọala njirimara ya, ndakọrịta model ya, ma ọ bụ njikere ya ijikwa prompt dị mma.

Dashboard na-eji `GET /api/acp/agents` na `POST /api/acp/agents` maka ndekọ
na idebanye agent ahaziri iche. Ndị a bụ ụzọ njikwa maka mpaghara naanị, ọ bụghị
API ọha maka ịmalite process ma ọ bụ izipu prompt. `AcpManager` nke ime
anaghị aghọ fallback nke HTTP provider na-akpaghị aka.

## Nkwekọrịta edebanyere aha

`config/cli-tools-manifest.json` bụ isi iyi nke eziokwu maka ọnụọgụ mmalite, arụmụka, na ụdị azụ azụ. Ndebanye aha na-enweta nkọwa ya site na ngosipụta ahụ. A na-echekwa nchoputa maka sekọnd iri isii.

- `acp`: nkwekọrịta Gemini na-amalite `gemini --acp`. Ntinye Antigravity CLI iche (`agy`) na-enyocha `agy --version` wee malite `agy acp`. Ha abụọ na-eji ACP JSON-RPC nwere akara ọhụrụ site na TypeScript SDK gọọmentị.
- `stdio-adapter`: Nkwekọrịta ndị ọzọ edebanyere aha na-ejigide ntinye ntinye ọhụrụ, stdout-output nkwụnye. Oge mmepụta nkeji nkeji abụọ na-akwụsị nzaghachi ya. Nke a nkwụnye eme** ọ bụghị** gosi nkwado ACP nwa afọ maka CLIs ndị ahụ.

Hụ akwụkwọ mmalite gọọmentị maka [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) na [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Onye ahịa na-eji [ACP SDK gọọmentị](https://github.com/agentclientprotocol/typescript-sdk) maka mmalite, imepụta nnọkọ, arịrịọ ngwa ngwa, ọkwa, na kagbuo.

Nkọwa ndị nnọchi anya ahịa ka bụ nkwekọrịta mmalite nke onye nchịkwa na-achịkwa. Ịdenye ọnụọgụ abụọ na arụmụka na-enye ohere ịhazi ikike igbu onye ọrụ nke ihe nkesa; ndebanye aha abụghị igbe ájá. Nchọpụta ụdịdị na-anabata naanị executable edebanyere aha yana ọkọlọtọ ụdị amaara.

## Mwepụta nke ime API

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

`spawn(agentId, options)` na-edozi executable na arụmụka sitere na nkọwa edebanyere aha wee nabata `cwd` na `env` dị ka nhọrọ mmalite ya. Koodu ngwa ntụkwasị obi nwere ike jiri `httpMcpServers` gafere arụmụka atọ dị iche yana nrụghachi ngwa ọrụ maka nnọkọ obodo. Onyinye ndabara efu. Onye nnọchite anya ga-akpọsa nkwado HTTP MCP tupu ọ nata nkọwa ihe nkesa ọ bụla na `session/new`. Onye njikwa ahụ na-ejide onyinye ahụ na mmalite ma jiri otu ụkpụrụ maka ịmepụta nnọkọ. mmalite Antigravity na-eji `--process-per-session` maka onyinye dị otú ahụ.

Nwatakịrị ahụ na-eketa otu sistemụ arụmọrụ, ọnụ, mpaghara na ndepụta ikike asambodo dị ka ndị mbido CLI. A naghị emepụtaghachi ihe nzuzo Server/provider site na gburugburu nne na nna. A ga-agaferịrị nzere nke CLI ahọpụtara n'ụzọ doro anya ma ọ bụ wepụta ya site na nyocha mpaghara CLI ahụ. Nwatakịrị ahụ ka nwere ikike sistemụ faịlụ onye ọrụ mpaghara ma nwee ike ịgụ nhazi nke ya.

## okirikiri ndụ obodo na oke

1. Mepụta ọnụọgụ abụọ edebanyere aha, bido ACP, wee mepụta nnọkọ gbanyere mkpọrọgwụ na ndekọ ọrụ ahọpụtara. Mmalite nwere oke nkeji iri.
2. Nyefee ngwa ngwa wee nakọta ọkwa ederede maka naanị nnọkọ ahụ. `sendPromptResult` weghachite ederede ewepụtara yana ihe kpatara akọwara na nzaghachi RPC nwa afọ. `sendPrompt` weghachite ederede maka azụ azụ ọ bụla.
3. Jiri otu oge imecha ngwa ngwa, gụnyere mmalite ọ bụla emechabeghị; ndabara bụ 120 sekọnd. Ajụjụ mkpali ndị na-eme n'otu oge n'otu usoro ahụ.
4. N'oge ezumike nwa amaala, nwaa `session/cancel` wee kwụsị usoro a. Window 100 ms nwere oke na-eme ka ngosi ahụ gbanye tupu akwụsị ya.
5. Mechie steeti njem wee wepụ nnọkọ ahụ mgbe mmalite daa, njikọ ahụ mechie, usoro apụ, ma ọ bụ onye na-akpọ oku gburu ya.

Ajụjụ arịrịọ ikike ngwaọrụ. Ọ nweghị sistemụ faịlụ ma ọ bụ ikike ndị ahịa ọnụ anaghị agbasa. Mmachibido ndị a anaghị etinye igbe ọnụọgụ ụmụaka n'onwe ya ma ọ bụ dochie ntọala ikike nke CLI.

Ma ederede ala na ihe nketa stdout/stderr na-ejigide kacha 1 MiB nke mkpụrụedemede, na-eji ọkwa mkpọpu na-edobe mmepụta kacha ọhụrụ. Otu etiti waya nwa amaala nwere oke na 2 MiB nke bytes tupu SDK atụwa ya. Ntọgharị ihe nchekwa kwa ngwa ngwa.

`kill(sessionId)` na-eziga SIGTERM, wee SIGKILL mgbe sekọnd ise gachara ma ọ bụrụ na usoro apụbeghị. Oge ihe nketa na-ahapụ ndị na-ege ntị na ndị ngụ oge mana hapụ nnọkọ ahụ maka ngwa ngwa ọzọ; ndị na-akpọ oku na-anọgide na-ahụ maka `kill()` ma ọ bụ `killAll()` mgbe emechara.

## Ihe omume na nyocha

Onye njikwa ahụ na-ewepụta `stdout`, `stderr`, na `exit`, nke ọ bụla nwere `sessionId`. `sessionError` na-akọ njehie njem emezichara. A na-ewepụta mmemme `error` ndakọrịta naanị mgbe o nwere onye debanyere aha, yabụ ọnụọgụ abụọ na-efu enweghị ike ibute njehie EventEmitter na-enweghị njikwa.

Ngwá ọrụ nhọrọ na-emelite ọkpụkpọ oku na-elele ọkwa `tool_call` na `tool_call_update` maka oge mmalite dị ugbu a. Mmelite ọ bụla na-ebu ngwá ọrụ ọkpụkpọ ID ma nwee ike ịgụnye nsonaazụ ma ọ bụ data njehie. Onye ọrụ na-eme oku ngwá ọrụ wee nata nsonaazụ ya ozugbo. Were ụgwọ akwụ ụgwọ niile a hụrụ ka data enweghị ntụkwasị obi.

- `getSession(sessionId)` weghachite nnọkọ ma ọ bụ `undefined`.
- `getActiveSessions()` na-ewepu oge nkwụsị ma ọ bụ nkwụsị.
- `sendInput(sessionId, input)` dị naanị maka nkwụnye ihe nketa dị ndụ; nwa afọ ACP jụrụ ntinye raw iji chekwa iyi JSON-RPC ya.
- `killAll()` na-akwụsị nnọkọ ọ bụla nke ihe atụ ahụ jisiri ike.

## Oke validation

Fixture deterministic na-ekpuchi native handshake, output ederede, ikike a jụrụ,
cancellation, prompt na-aga n'otu oge, initialization dara, process
exit, oke output, na ikewapụ secret. Regression ochie metụtara buffer/listener
ka na-ekpuchikwa. Nnwale ndị a anaghị egosi login Gemini dị ndụ
ma ọ bụ provider inference gara nke ọma; ihe ndị ahụ chọrọ smoke test nke
e nyere authorization iche na target environment.

## Akwụkwọ metụtara ya

- [Protocol agent](./AGENT_PROTOCOLS_GUIDE.md)
- [Nkwekọrịta mmalite CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Tool CLI](../reference/CLI-TOOLS.md)
- [Server A2A](./A2A-SERVER.md)
- [Agent cloud](./CLOUD_AGENT.md)
