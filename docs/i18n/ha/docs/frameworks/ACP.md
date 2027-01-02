# ACP registry and registered CLI launchers (Hausa)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute yana raba **gano CLI**, **Agent Client Protocol na asali**, da
**adaftocin stdio na gado**. Gano binary da aka girka ba ya tabbatar da
ingancin tantancewarsa, dacewarsa da samfuri, ko shirinsa na sarrafa prompt.

Dashboard yana amfani da `GET /api/acp/agents` da `POST /api/acp/agents` don lissafin
kadarori da rajistar wakili na musamman. Waɗannan hanyoyin gudanarwa ne na cikin gida
kawai, ba API na jama'a ba ne don ƙaddamar da processes ko aika prompts. `AcpManager`
na ciki ba ya zama madadin mai samar da HTTP kai tsaye.

## Kwangiloli masu rijista

`config/cli-tools-manifest.json` shine tushen gaskiya don ginanniyar ƙaddamar da binaries, muhawara, da hanyoyin baya. Rijistar tana samun ma'anarta daga wannan bayyani. Ana adana ganowa na daƙiƙa 60.

- `acp`: kwangilar Gemini ta ƙaddamar da `gemini --acp`. Shigar Antigravity CLI daban (`agy`) yana bincika `agy --version` kuma yana ƙaddamar da `agy acp`. Dukansu suna amfani da sabon-iyakantaccen ACP JSON-RPC ta hanyar TypeScript SDK na hukuma.
- `stdio-adapter`: sauran kwangilolin da aka yiwa rajista suna riƙe da sabon layin-shigarwar gado, adaftar fitarwa-stdout. Lokacin fitarwa na daƙiƙa biyu yana ƙare da amsa. Wannan adaftan yayi** ba** tabbatar da goyon bayan ACP na asali ga waɗannan CLIs.

Duba takaddun ƙaddamar da hukuma don [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) da [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Abokin ciniki yana amfani da [ACP SDK na hukuma](https://github.com/agentclientprotocol/typescript-sdk) don farawa, ƙirƙirar zaman, buƙatun gaggawa, sanarwa, da sokewa.

Ma'anoni na musamman sun kasance kwangilolin ƙaddamar da gudanarwar mai gudanarwa. Yin rijistar binary da gardama yana ba da damar aiwatar da gata na kisa na gida na mai amfani; rajista ba akwatin sandbox bane. Masu binciken sigar suna karɓar mai aiwatar da rajista kawai da tutar sigar da aka sani.

## Ƙaddamar da ciki API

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

`spawn(agentId, options)` tana warware abubuwan aiwatarwa da muhawara daga ma'anar rijista kuma tana karɓar `cwd` da `env` azaman zaɓuɓɓukan ƙaddamarwa. Amintaccen lambar aikace-aikacen na iya ƙaddamar da keɓancewar hujja ta uku tare da `httpMcpServers` da sabuntawar kira na kayan aiki don zama na asali. Kyautar da aka saba ba ta da komai. Dole ne wakili ya tallata tallafin HTTP MCP kafin ya karɓi kowane bayanin uwar garken a cikin `session/new`. Manajan yana ɗaukar kyautar a lokacin ƙaddamarwa kuma yana amfani da ƙima iri ɗaya don ƙirƙirar zaman. ƙaddamar da Antigravity yana amfani da `--process-per-session` don irin wannan tallafin.

Yaron ya gaji tsarin aiki iri ɗaya, tasha, yanki, da jerin izini na takaddun shaida kamar masu ƙaddamar da CLI. Ba a kwafi asirin Server/provider daga mahallin iyaye. Takaddun shaida da zaɓaɓɓen CLI ke buƙata dole ne a wuce su a sarari ko kuma a ba da su ta hanyar ingantaccen wurin CLI na kansa. Yaron har yanzu yana da izinin tsarin fayil ɗin mai amfani na gida kuma yana iya karanta nasa tsarin.

## Tsarin rayuwa na asali da iyaka

1. Haɓaka binary mai rijista, fara ACP, kuma ƙirƙirar zaman da aka kafe a zaɓaɓɓen directory ɗin aiki. Farawa yana da iyaka da daƙiƙa goma.
2. Ƙaddamar da gaggawa kuma tattara sanarwar rubutu don wancan zaman kawai. `sendPromptResult` tana mayar da rubutun da aka kama da dalilin da aka ruwaito a cikin saurin amsa RPC na asali. `sendPrompt` yana mayar da rubutu don kowane baya.
3. Yi amfani da ƙayyadaddun ƙayyadaddun ƙayyadaddun lokaci, gami da kowane farawa da ba a gama ba; tsoho shine 120 seconds. An ƙi ba da tsokaci na lokaci ɗaya a cikin tsari iri ɗaya.
4. A lokacin ƙarewar ɗan ƙasa, gwada `session/cancel` kuma ƙare aikin. Taga mai iyaka 100 ms yana barin sanarwar ta ja da baya kafin ƙarewa.
5. Rufe yanayin sufuri kuma cire zaman lokacin da farawa ya kasa, haɗin yana rufe, tsari ya fita, ko mai kira ya kashe shi.

An hana buƙatun izinin kayan aiki. Ba a tallata tsarin fayil ko iyawar abokin ciniki ta ƙarshe. Waɗannan hane-hane ba sa sanya akwatin binary ɗin yaron kansa ko maye gurbin saitunan izini na CLI.

Duka rubutu na asali da kuma gadon stdout/stderr suna riƙe aƙalla 1 MiB na haruffa, suna adana sabon fitarwa tare da sanarwar yankewa. Firam ɗin waya na asali yana iyakance zuwa 2 MiB na bytes kafin yin kwatancen SDK. Sake saitin buffers kowane lokaci.

`kill(sessionId)` aika SIGTERM, sannan SIGKILL bayan daƙiƙa biyar idan tsarin bai fita ba. Legacy yana ɗaukar lokaci mai sauri yana sakin masu sauraro da masu ƙididdigewa amma barin zaman don wani hanzari; masu kira suna da alhakin `kill()` ko `killAll()` idan an gama.

## Abubuwan da ke faruwa da dubawa

Manajan yana fitar da `stdout`, `stderr`, da `exit`, kowanne da `sessionId`. `sessionError` yayi rahoton kuskuren sufuri mai tsafta. Lamarin dacewa `error` yana fitowa ne kawai idan yana da mai biyan kuɗi, don haka bacewar binary ba zai iya haifar da kuskuren EventEmitter da ba a sarrafa ba.

Zaɓin sabunta kayan aiki na sake kira yana lura da sanarwar `tool_call` da `tool_call_update` don juyowar zaman yanzu. Kowane sabuntawa yana ɗaukar kayan aikin kiran ID kuma yana iya haɗawa da sakamako ko bayanan kuskure. Ma'aikaci yana yin kiran kayan aiki kuma yana karɓar sakamakonsa kai tsaye. Ɗauki duk kayan aikin da aka lura a matsayin bayanan marasa amana.

- `getSession(sessionId)` ta dawo da zaman gudanarwa ko `undefined`.
- `getActiveSessions()` ke cire zaman tsayawa ko tsayawa.
- `sendInput(sessionId, input)` yana samuwa ne kawai don adaftar gado mai rai; 'yar asalin ACP ta ƙi shigar da ƙaranci don kare rafin JSON-RPC.
- `killAll()` ta ƙare kowane zaman da wannan misalin ke gudanarwa.

## Iyakokin tantancewa

Deterministic fixtures suna gwada native handshake, fitarwar rubutu, izinin da aka
ƙi, sokewa, prompts masu gudana lokaci guda, gazawar farawa, fitowar process,
iyakokin fitarwa, da keɓe sirri. Har yanzu ana gwada matsalolin koma-baya na
buffer/listener na gado. Waɗannan gwaje-gwajen ba sa tabbatar da login na Gemini
kai tsaye ko nasarar inference na provider; waɗannan suna buƙatar smoke test da
aka ba izini daban a cikin target environment.

## Takardun da ke da alaƙa

- [Ka'idojin wakilai](./AGENT_PROTOCOLS_GUIDE.md)
- [Yarjejeniyoyin ƙaddamar da CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Kayan aikin CLI](../reference/CLI-TOOLS.md)
- [Server na A2A](./A2A-SERVER.md)
- [Wakilan cloud](./CLOUD_AGENT.md)
