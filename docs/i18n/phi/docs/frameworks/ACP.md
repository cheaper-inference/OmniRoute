# ACP registry and registered CLI launchers (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

Pinaghihiwalay ng OmniRoute ang **pagtuklas ng CLI**, **native Agent Client Protocol**, at
**mga legacy stdio adapter**. Ang pagkakatuklas sa isang naka-install na binary ay hindi nagpapatunay sa
authentication, compatibility ng modelo, o kahandaan nitong humawak ng prompt.

Ginagamit ng dashboard ang `GET /api/acp/agents` at `POST /api/acp/agents` para sa imbentaryo
at pagpaparehistro ng custom agent. Ang mga ito ay mga management route na para lamang sa lokal na paggamit, hindi isang
pampublikong API para sa pag-spawn ng mga proseso o pagpapadala ng mga prompt. Ang internal na
`AcpManager` ay hindi awtomatikong nagiging fallback na HTTP provider.

## Mga rehistradong kontrata

`config/cli-tools-manifest.json` ay ang pinagmulan ng katotohanan para sa mga built-in na binary, argumento, at backend mode. Kinukuha ng registry ang mga kahulugan nito mula sa manifest na iyon. Naka-cache ang detection sa loob ng 60 segundo.

- `acp`: ang Gemini contract ay naglulunsad `gemini --acp`. Ang hiwalay Antigravity CLI entry (`agy`) ay sinusuri `agy --version` at naglulunsad `agy acp`. Parehong gumagamit ng newline-delimited ACP JSON-RPC sa pamamagitan ng opisyal TypeScript SDK.
- `stdio-adapter`: pinapanatili ng ibang mga nakarehistrong kontrata ang legacy na newline-input, stdout-output adapter. Tinatapos ng dalawang segundong output na idle period ang tugon nito. Ginagawa ng adaptor na ito** hindi** patunayan ang katutubong suporta ACP para sa CLIs na iyon.

Tingnan ang opisyal na dokumentasyon ng paglulunsad para sa [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) at [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Ginagamit ng kliyente ang [opisyal ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) para sa pagsisimula, paggawa ng session, mga prompt na kahilingan, notification, at pagkansela.

Ang mga kahulugan ng custom-agent ay nananatiling mga kontrata sa paglulunsad na kontrolado ng administrator. Ang pagrerehistro ng binary at mga argumento ay nagbibigay na nagpoproseso sa mga pribilehiyo ng lokal na pagpapatupad ng user ng server; ang pagpaparehistro ay hindi isang sandbox. Ang mga version probe ay tumatanggap lamang ng nakarehistrong executable at isang kinikilalang bersyon na flag.

## Panloob na paglulunsad API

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

Niresolba `spawn(agentId, options)` ang executable at mga argumento mula sa nakarehistrong kahulugan at tinatanggap `cwd` at `env` bilang mga opsyon sa paglulunsad nito. Ang pinagkakatiwalaang code ng application ay maaaring pumasa sa isang hiwalay na ikatlong argumento na may `httpMcpServers` at isang callback sa pag-update ng tool para sa isang native na session. Walang laman ang default na grant. Ang ahente ay dapat mag-advertise ng HTTP MCP support bago ito makatanggap ng anumang server descriptor sa `session/new`. Kinukuha ng manager ang grant sa paglulunsad at ginagamit ang parehong mga halaga para sa paggawa ng session. Ang paglulunsad ng Antigravity ay gumagamit `--process-per-session` para sa naturang grant.

Namana ng bata ang parehong operating-system, terminal, locale, at certificate allowlist bilang mga CLI launcher. Ang mga lihim Server/provider ay hindi kinokopya mula sa kapaligiran ng magulang. Ang mga kredensyal na kailangan ng napiling CLI ay dapat na tahasang maipasa o ibigay sa pamamagitan ng sariling lokal na pagpapatotoo ng CLI na iyon. Ang bata ay mayroon pa ring mga pahintulot ng filesystem ng lokal na user at maaaring basahin ang sarili nitong config.

## Native lifecycle at mga limitasyon

1. I-spawn ang nakarehistrong binary, simulan ang ACP, at gumawa ng session na naka-root sa napiling working directory. Ang pagsisimula ay may sampung segundong limitasyon.
2. Magsumite ng prompt at mangolekta ng mga text notification para sa session na iyon lamang. ibinabalik `sendPromptResult` ang na-capture na text at ang dahilan na iniulat sa native prompt na tugon RPC. `sendPrompt` ay nagbabalik ng teksto para sa alinmang backend.
3. Gumamit ng isang agarang deadline, kasama ang anumang hindi natapos na pagsisimula; ang default ay 120 segundo. Ang mga sabay-sabay na prompt sa parehong proseso ay tinatanggihan.
4. Sa native timeout, subukan ang `session/cancel` at wakasan ang proseso. Ang isang bounded na 100 ms na window ay nagbibigay-daan sa notification na mag-flush bago ang pagwawakas.
5. Isara ang estado ng transportasyon at alisin ang session kapag nabigo ang pagsisimula, nagsara ang koneksyon, lumabas ang proseso, o pinapatay ito ng tumatawag.

Ang mga kahilingan sa pahintulot sa tool ay tinanggihan. Walang filesystem o terminal na kakayahan ng kliyente na na-advertise. Ang mga paghihigpit na ito ay hindi nagsa-sandbox sa mismong binary ng bata o pinapalitan ang sariling mga setting ng pahintulot ng isang CLI.

Ang parehong native na text at legacy stdout/stderr ay nagpapanatili ng hindi hihigit sa 1 MiB ng mga character, na pinapanatili ang pinakabagong output na may truncation notice. Ang isang indibidwal na native wire frame ay limitado sa 2 MiB ng bytes bago SDK parsing. Ni-reset ang mga buffer bawat prompt.

`kill(sessionId)` ay nagpapadala ng SIGTERM, pagkatapos ay SIGKILL pagkatapos ng limang segundo kung ang proseso ay hindi pa lumabas. Ang mga legacy prompt timeout ay naglalabas ng mga tagapakinig at timer ngunit iniiwan ang session na available para sa isa pang prompt; ang mga tumatawag ay mananatiling responsable para sa `kill()` o `killAll()` kapag natapos na.

## Mga kaganapan at inspeksyon

Ang manager ay naglalabas `stdout`, `stderr`, at `exit`, bawat isa ay may `sessionId`. `sessionError` ay nag-uulat ng isang sanitized na error sa transportasyon. Ang compatibility `error` event ay ilalabas lamang kapag mayroon itong subscriber, kaya ang nawawalang binary ay hindi maaaring magdulot ng hindi nahawakang EventEmitter error.

Ang opsyonal na tool sa pag-update ng callback ay nagmamasid sa `tool_call` at `tool_call_update` na mga notification para sa kasalukuyang pagliko ng pinagmulang session. Ang bawat pag-update ay nagdadala ng tool call ID at maaaring may kasamang data ng resulta o error. Ginagawa ng manggagawa ang tool call at direktang tinatanggap ang resulta nito. Tratuhin ang lahat ng naobserbahang payload bilang hindi pinagkakatiwalaang data.

- Nagbabalik `getSession(sessionId)` ng pinamamahalaang session o `undefined`.
- ibinubukod `getActiveSessions()` ang mga nahinto o humihintong session.
- `sendInput(sessionId, input)` ay magagamit lamang para sa isang live na legacy adapter; tinatanggihan ng native ACP ang raw input para protektahan ang stream ng JSON-RPC nito.
- winawakasan ng `killAll()` ang bawat session na pinamamahalaan ng pagkakataong iyon.

## Mga hangganan ng validation

Sinasaklaw ng mga deterministic fixture ang native handshake, text output, mga tinanggihang
pahintulot, cancellation, magkakasabay na prompt, nabigong initialization, pag-exit ng proseso, mga limitasyon
sa output, at isolation ng mga lihim. Nananatiling saklaw ang mga kasalukuyang legacy buffer/listener
regression. Hindi ipinapakita ng mga test na ito ang isang live na pag-login sa Gemini
o matagumpay na provider inference; nangangailangan ang mga iyon ng hiwalay na awtorisadong smoke
test sa target environment.

## Kaugnay na dokumentasyon

- [Mga protocol ng agent](./AGENT_PROTOCOLS_GUIDE.md)
- [Mga kontrata sa paglulunsad ng CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Mga tool ng CLI](../reference/CLI-TOOLS.md)
- [A2A server](./A2A-SERVER.md)
- [Mga cloud agent](./CLOUD_AGENT.md)
