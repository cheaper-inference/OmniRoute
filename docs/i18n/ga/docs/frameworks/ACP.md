# ACP registry and registered CLI launchers (Gaeilge)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

Scarann OmniRoute **aimsiú CLI**, **Agent Client Protocol dúchasach**, agus
**cuibheoirí oidhreachta stdio** ó chéile. Ní chruthaíonn aimsiú dénártha suiteáilte
go bhfuil a fhíordheimhniú, a chomhoiriúnacht samhla, ná a ullmhacht chun leid a láimhseáil bailí.

Úsáideann an deais `GET /api/acp/agents` agus `POST /api/acp/agents` le haghaidh fardail
agus clárú gníomhairí saincheaptha. Is bealaí bainistíochta áitiúla amháin iad seo, ní
API poiblí chun próisis a thosú nó leideanna a chur isteach. Ní éiríonn an
`AcpManager` inmheánach ina chúltaca soláthraí HTTP go huathoibríoch.

## Conarthaí cláraithe

Is é `config/cli-tools-manifest.json` foinse na fírinne le haghaidh dénártha seolta ionsuite, argóintí, agus modhanna inneall. Faigheann an chlár a sainmhínithe ón léiriú sin. Tá braite i dtaisce ar feadh 60 soicind.

- `acp`: Seolann an conradh Gemini `gemini --acp`. Déanann an iontráil ar leith Antigravity CLI (`agy`) probe `agy --version` agus seolann `agy acp`. Úsáideann an bheirt acu ACP JSON-RPC nua-theoranta tríd an TypeScript SDK oifigiúil .
- `stdio-adapter`: coinníonn conarthaí cláraithe eile an t-oiriúntóir ionchuir nualíne oidhreachta, stdout-aschuir. Críochnaíonn tréimhse díomhaoin aschuir dhá soicind a freagra. Déanann an cuibheoir seo** nach bhfuil** deimhnigh tacaíocht dúchais ACP dóibh siúd CLIs.

Féach an doiciméadú seolta oifigiúil le haghaidh [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) agus [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Úsáideann an cliant an [ACP SDK oifigiúil](https://github.com/agentclientprotocol/typescript-sdk) le haghaidh tosaigh, cruthú seisiúin, iarratais phras, fógraí agus cealú.

Fanann sainmhínithe gníomhaire custaiméara conarthaí seolta rialaithe ag riarthóir. Deontais dhénártha agus argóintí a chlárú a phróiseálann pribhléidí forghníomhaithe áitiúla an úsáideora freastalaí; Ní bosca gainimh é an clárú. Ní ghlacann tóireadóirí leagan ach an inrite cláraithe agus bratach an leagain aitheanta.

## Seoladh inmheánach API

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

Réitíonn `spawn(agentId, options)` an inrite agus argóintí ón sainmhíniú cláraithe agus glacann sé `cwd` agus `env` mar a roghanna seolta. Is féidir le cód feidhmchláir iontaofa tríú argóint ar leith a rith le `httpMcpServers` agus aisghlaoch nuashonraithe uirlisí le haghaidh seisiún dúchais. Tá an deontas réamhshocraithe folamh. Ní mór don ghníomhaire tacaíocht HTTP MCP a fhógairt sula bhfaigheann sé tuairisceoirí freastalaí ar bith in `session/new`. Gabhann an bainisteoir an deontas ag an seoladh agus úsáideann sé na luachanna céanna chun seisiúin a chruthú. Úsáideann seoladh Antigravity' `--process-per-session` le haghaidh deontas den sórt sin.

Faigheann an leanbh oidhreacht ar an gcóras oibriúcháin céanna, teirminéil, locale, agus liosta ceadaithe deimhnithe agus na lainseálaithe CLI. ní chóipeáiltear rúin Server/provider ó thimpeallacht na dtuismitheoirí. Ní mór na dintiúirí a theastaíonn ón CLI roghnaithe a chur ar aghaidh go sainráite nó a sholáthar trí fhíordheimhniú áitiúil an CLI sin féin. Tá ceadanna córas comhaid an úsáideora áitiúil fós ag an bpáiste agus féadfaidh sé a chumraíocht féin a léamh.

## Saolré dúchasach agus teorainneacha

1. Sceith an dénártha cláraithe, tosaigh ACP, agus cruthaigh seisiún fréamhaithe ag an eolaire oibre roghnaithe. Tá teorainn deich soicind ag an tionscnamh.
2. Cuir leid isteach agus bailigh fógraí téacs don seisiún sin amháin. Tugann `sendPromptResult` ar ais an téacs a gabhadh agus an chúis a tuairiscíodh sa fhreagra pras dúchais RPC. Filleann `sendPrompt` téacs do cheachtar inneall.
3. Bain úsáid as spriocdháta pras amháin, lena n-áirítear aon inisealú neamhchríochnaithe; is é 120 soicind an réamhshocrú. Diúltaítear leideanna comhthráthacha sa phróiseas céanna.
4. Ar an teorainn ama dúchais, déan iarracht `session/cancel` agus cuir deireadh leis an bpróiseas. Ligeann fuinneog teorann 100 ms an fógra a shruthlú roimh fhoirceannadh.
5. Dún an staid iompair agus bain an seisiún nuair a theipeann ar thúsú, dúnann an nasc, scoireann an próiseas, nó nuair a mharaíonn an glaoiteoir é.

Diúltaítear iarratais ar chead uirlisí. Ní fhógraítear aon chumas cliant córais comhad nó críochfoirt. Ní dhéanann na srianta seo bosca gainimh ar dhénártha an linbh féin ná ní chuirtear in ionad socruithe údaraithe CLI féin.

Coinníonn an téacs dúchais agus an oidhreacht stdout/stderr 1 MiB de charachtair ar a mhéad, ag coinneáil an t-aschur is nua le fógra teasctha. Tá fráma sreang dúchais aonair teoranta do 2 MiB beart roimh pharsáil SDK. Athshocraíonn maoláin in aghaidh an leid.

cuireann `kill(sessionId)` SIGTERM, ansin SIGKILL tar éis cúig soicind mura bhfuil an próiseas imithe. Scaoileann tréimhsí leid leid oidhreachta éisteoirí agus amadóirí ach fágtar an seisiún ar fáil le haghaidh leid eile; Fanann glaoiteoirí freagrach as `kill()` nó `killAll()` nuair a bheidh siad críochnaithe.

## Imeachtaí agus cigireacht

Astaíonn an bainisteoir `stdout`, `stderr`, agus `exit`, gach ceann acu le `sessionId`. Tuairiscíonn `sessionError` earráid shláintithe iompair. Ní astaítear an teagmhas comhoiriúnachta `error` ach amháin nuair a bhíonn síntiúsóir aige, mar sin ní féidir le dénártha atá in easnamh a bheith ina chúis le hearráid EventEmitter neamhláimhsithe.

Breathnaítear ar fhógraí `tool_call` agus `tool_call_update` le haghaidh casadh reatha an tseisiúin tionscnaimh san aisghlao nuashonraithe roghnach. Iompraíonn gach nuashonrú an glao uirlis ID agus féadfaidh sé sonraí toraidh nó earráide a áireamh. Déanann an t-oibrí an glao uirlis agus faigheann sé a thoradh go díreach. Déileáil le gach pálasta breathnaithe mar shonraí neamhiontaofa.

- Filleann `getSession(sessionId)` seisiún bainistithe nó `undefined`.
- ní áirítear seisiúin stoptha nó stadanna `getActiveSessions()`.
- níl `sendInput(sessionId, input)` ar fáil ach le haghaidh cuibheoir oidhreachta beo; diúltaíonn ACP dúchais ionchur amh chun a sruth JSON-RPC a chosaint.
- cuireann `killAll()` deireadh le gach seisiún arna bhainistiú ag an ásc sin.

## Teorainneacha bailíochtaithe

Clúdaíonn daingneáin chinntitheacha an chumarsáid thosaigh dhúchasach, aschur téacs,
ceadanna diúltaithe, cealú, leideanna comhthráthacha, túslitriú teipthe, scor próisis,
teorainneacha aschuir, agus leithlisiú rún. Tá cúlchéimnithe maoláin/éisteora oidhreachta
atá ann cheana clúdaithe fós. Ní léiríonn na tástálacha seo logáil isteach bheo Gemini ná
tátal rathúil soláthraí; teastaíonn tástáil deataigh atá údaraithe ar leithligh sa
sprioc-thimpeallacht dóibh sin.

## Doiciméadacht ghaolmhar

- [Prótacail ghníomhairí](./AGENT_PROTOCOLS_GUIDE.md)
- [Conarthaí seolta CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Uirlisí CLI](../reference/CLI-TOOLS.md)
- [Freastalaí A2A](./A2A-SERVER.md)
- [Gníomhairí néil](./CLOUD_AGENT.md)
