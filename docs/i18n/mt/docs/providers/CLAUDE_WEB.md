# Providers — Claude Web (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` jibgħat talbiet ta' chat fil-format OpenAI permezz ta' sessjoni tal-browser `claude.ai` awtentikata. L-eżekutur jinnormalizza l-cookie fornuta, isolvi organizzazzjoni waħda awtentikata, jipprepara stat ta 'konversazzjoni, jagħżel trasport dirett jew browser, u jittraduċi b'mod strett ir-rispons SSE upstream. L-orkestrazzjoni hija `open-sse/executors/claude-web.ts:320`.

> **Ġdid għall-fornituri tal-Web Cookie?**
>
> Aqra**`docs/getting-started/WEB-COOKIE-GUIDE.md`** għall-proċess ta 'setup ġenerali, gwida ta' awtentikazzjoni, limitazzjonijiet, u soluzzjoni tal-problemi qabel ma ssegwi din il-gwida speċifika għall-fornitur.

### Mudell katalgu

Ir-reġistru tal-fornitur jesponi eżattament dawn l-erba' mudell statiċi IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Mudell ID                | Isem tal-wiri           |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Kwalunkwe mudell ieħor ID jiġi rrifjutat b'400 qabel ma jintbagħat xi ħaġa liż `claude.ai`.

> **Mudell irtirat:** `claude-sonnet-4-6` m'għadhiex offruta mill-picker ta' claude.ai b'xejn (kien elenkat bħala li jirtira fil-qbid tal-2026-12-07 u tneħħiet sal-2026-12-15), għalhekk mhuwiex fir-reġistru. Talbiet ippinjat fuq `cw/claude-sonnet-4-6` issa jirritornaw 400; uża mudell elenkat minflok (`claude-haiku-5-5` huwa l- default).

L-iskoperta tal-mudell dinamiku mhix implimentata għal dan il-fornitur. Il-lista ta' hawn fuq hija l-katalgu tar-runtime.

> [!WARNING]
> **Claude Web huwa mod għall-utenti ta' claude.ai b'xejn biex jilħqu Claude, mhux mod għall-utenti mħallsa.** Kont imħallas li jużah huwa probabbli ħafna li jkun ipprojbit b'mod permanenti talli jikser it-Termini tas-Servizz. Għal dik ir-raġuni, il-lista tal-mudelli ta' dan il-fornitur għandha biss il-mudelli li kont b'xejn jista' juża, flimkien ma' Opus 3, li Claude Code ma joffrix.** Utenti mħallsa huma rakkomandati ħafna li jużaw Claude Code jew Anthropic API minflok** , sakemm ma jkollhomx bżonn Opus 3.

### Kredenzjali u riżoluzzjoni ta' organizzazzjoni

Ipprovdi jew l-header sħiħ tal-Cookie `claude.ai` jew valur ta' sessjoni vojta. Il-valuri vojta huma normalizzati għal `sessionKey`; cookies oħra huma ppreservati jekk jiġu fornuti. L-eżekutur jaċċetta l-cookie permezz ta `cookie` jew `apiKey` u jaqra valuri `deviceId` u `orgId` fakultattivi mid-dejta tal-konnessjoni (`open-sse/executors/claude-web.ts:72`).

Jekk `orgId` tkun assenti, l-eżekutur isejjaħ `GET https://claude.ai/api/organizations` u juża l-ewwel organizzazzjoni rritornata mis-sessjoni tal-Web Claude awtentikata (`open-sse/executors/claude-web.ts:141`). Jfalli jingħalqu meta l-ebda organizzazzjoni valida ma tiġi rritornata, tirrapporta awtorizzazzjoni tas-sessjoni miċħuda bħala 401, u tiddistingwi sfida Cloudflare minn falliment tal-awtentikazzjoni.

### Operazzjonijiet ta' konversazzjoni

L-oġġett `claude_web` tal-ogħla livell fakultattiv huwa strett. Oqsma mhux magħrufa huma miċħuda. L-oqsma aċċettati tagħha huma definiti `open-sse/executors/claude-web/session.ts:50`:

| Qasam                 | Tifsira                                                                   |
| --------------------- | ------------------------------------------------------------------------- |
| `operation`           | `completion` awtomatikament; uża `retry` għal dawran mill-ġdid            |
| `conversation_id`     | UUID espliċita għal konversazzjoni eżistenti                              |
| `parent_message_uuid` | UUID esplicita ghall-messagg tal-parent assistant                         |
| `timezone`            | Isem taż-żona tal-ħin IANA validu                                         |
| `locale`              | Lokal strutturalment validu                                               |
| `tool_states`         | Array fakultattiv tal-għodda tal-istat tal-kont, limitat għal 128 entrati |

Talbiet ippreparati jużaw wieħed minn żewġ endpoints upstream (`open-sse/executors/claude-web.ts:203`):

- A new or follow-up turn posts to `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- A retry posts to `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Dawra gdida tinkludi `create_conversation_params`. Segwitu fil-cache jew marbut b'mod espliċitu jinkludi `parent_message_uuid` u jħalli barra `create_conversation_params`. Ipprova mill-ġdid teħtieġ kemm konverżazzjoni kif ukoll stat tal-messaġġ tal-ġenitur u ma tibgħat l-ebda pront (`open-sse/executors/claude-web/session.ts:254`). Konversazzjonijiet ġodda jiftħu l UI awtentikati fi `/new`; follow-ups cached jew marbuta b'mod espliċitu jiftħu l-paġna tal-konversazzjoni eżatta (`open-sse/executors/claude-web/session.ts:324`).

L-istat tal-konversazzjoni huwa cache fil-memorja mmarkat minn ambitu ta' kont SHA-256 u t-traskrizzjoni kanonika ta' min iċempel. L-entrati jiskadu wara 30 minuta u l-cache hija limitata għal 5,000 daħla (`open-sse/executors/claude-web/session.ts:12`). L-istat huwa kommess biss wara li l-parser tan-nixxiegħa strett josserva `message_stop`; il-proċess jerġa' jibda armih. Fuq cache miss, talba b'ħafna messaġġi tiġi serializzata f'pront wieħed ta' rkupru minflok ma twaqqa' messaġġi preċedenti fis-skiet.

Il-lokal u ż-żona tal-ħin jużaw din il-preċedenza: itlob il-valur `claude_web`, il-valur tal-konnessjoni, il-valur tar-runtime, imbagħad `en-US` għal lokalità jew `UTC` għaż-żona tal-ħin (`open-sse/executors/claude-web/session.ts:218`).

### Għodda u talba payloads

It-talbiet diretti jittrasformaw biss għodod tal-funzjoni OpenAI strutturalment validi fornuti minn min iċempel. M'hemm l-ebda lista ta 'għodda default statika fabbrikata (`open-sse/executors/claude-web/payload.ts:102`).

It-talbiet tal-browser minflok jaqbdu t-talba UI awtentikata u jżommu l-għodod tal-kont tagħha, l-istati tal-għodda, u l-istili personalizzati. Konverżazzjoni ppreparata, mudell, raġunament, fil-pront, u oqsma UUID messaġġ għadhom jegħlbu t-talba maqbuda (`open-sse/executors/claude-web/browserTransport.ts:175`). Il-mudelli tal-browser huma skoperti minn hash ta’ kont, organizzazzjoni, cookie, lokali, u żona tal-ħin u jiskadu wara 30 minuta (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Meta talba diretta ma jkollha l-ebda għodda ta 'min iċempel, tista' terġa 'tuża dak il-mudell b'ambitu; għodod espliċiti min iċempel jieħdu preċedenza (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Għażla tat-trasport

Il-mogħdija default hija `sendClaudeWebDirect()`, li ssejjaħ `tlsFetchClaude()` bil-profil Chrome 146 konfigurat u l-cookie fornuta (`open-sse/services/claudeTlsClient.ts:23`). Ma tniedix solver jew timmanifattura cookie ta' sostituzzjoni.

Issettja `WEB_COOKIE_USE_BROWSER` għal `1`, `true`, jew `on` biex tagħmel l-adapter tal-browser ambitu tal-kont it-trasport primarju. Issettja `OMNIROUTE_BROWSER_POOL` għal wieħed mill-istess valuri biex tippermetti sfida Cloudflare 403 rikonoxxuta li taqa' lura mit-trasport dirett għall-adapter tal-browser (`open-sse/executors/claude-web.ts:195`). Fallimenti oħra HTTP ma jqanqlux dik ir-riżerva.

L-adapter tal-browser iżomm il-cookies ġewwa l-istess kuntest Playwright miġbur, juża ċ-ċavetta hashed b'ambitu deskritta hawn fuq, u jibgħat it-tlestija minn dak il-kuntest (`open-sse/executors/claude-web/browserTransport.ts:444`). Qatt ma tesporta cookie solvuta mill-browser fil-klijent dirett TLS. Provi mill-ġdid tal-browser jeħtieġu mudell UI mhux skadut marbut mal-istess kuntest Playwright attwali (`open-sse/executors/claude-web/browserTransport.ts:467`). Il-qari tar-rispons tal-browser jimxi b'mod inkrementali fil-paġna awtentikata, tonora t-talba għall-kanċellazzjoni, u tikkanċella l-korp upstream hekk kif jaqbeż is-16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

L-eżekutur jirritorna projezzjoni tal-awditjar redatta lis-logger kondiviż tat-talbiet: organizzazzjoni, konverżazzjoni u messaġġ UUIDs, test fil-pront, definizzjonijiet tal-għodda, cookies, u identifikaturi tal-apparat huma esklużi (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). L-eċċezzjonijiet tat-trasport jirritornaw ukoll żball ġeneriku ta' konnessjoni aktar milli l-messaġġ mitfugħ.

### SSE imgieba

`createClaudeWebResponse()` jimmaniġġja oqsma LF jew CRLF framing u multiline `data:`. Jimmappja deltas tat-test għal `content`, deltas tal-ħsieb għal `reasoning_content`, u avvenimenti ta' metadejta magħrufa għall-estensjoni tar-rispons `claude_web`. Kull avveniment ta' metadejta huwa pproġettat permezz tal-lista ta' permessi tal-kamp tiegħu stess (`open-sse/executors/claude-web/stream.ts:37`). Il-konversazzjoni, il-messaġġ tal-ġenitur, il-messaġġ tal-assistent, u l-metadejta tal-operat jintbagħtu wkoll f'headers `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Il-parser ma jagħlaqx fuq JSON malformat, avvenimenti `error` upstream, tipi ta' avvenimenti mhux magħrufa, ordnijiet invalidi, diskrepanzi fil-blokk tal-kontenut, jew EOF qabel `message_stop`. L-output ta' l-istreaming jarmi biċċa finitura waħda u `[DONE]` waħda; output buffered juża l-istess parser. Il-parser jittratta `message_stop` bħala terminal immedjatament, jikkanċella data upstream ta' wara, u jippropaga l-kanċellazzjoni downstream lill-qarrej upstream (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Linji SSE mhux mitmuma u avvenimenti akkumulati huma limitati f'1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Fajls

| Fajl                                                     | Għan                                       |
| -------------------------------------------------------- | ------------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Reġistru statiku tal-mudell tal-fornitur   |
| `open-sse/executors/claude-web.ts`                       | Orkestrazzjoni tal-esekutur                |
| `open-sse/executors/claude-web/payload.ts`               | It-trasformazzjoni tat-tagħbija u l-għodda |
| `open-sse/executors/claude-web/session.ts`               | Dawwar l-istat u l-cache tat-traskrizzjoni |
| `open-sse/executors/claude-web/transport.ts`             | Adapter tat-trasport dirett                |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adapter tal-browser ambitu tal-kont        |
| `open-sse/executors/claude-web/stream.ts`                | Traduzzjoni SSE stretta                    |
| `open-sse/services/claudeTlsClient.ts`                   | Native TLS transport                       |
| `open-sse/services/browserPool.ts`                       | Pooled Playwright contexts                 |

### Ittestjar

Mexxi l-deterministiku Claude Web suite mingħajr kredenzjali reali:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Il-każijiet li jiddependu mid-Drammaturgu `tests/unit/claude-web-auto-refresh.test.ts` huma espliċitament maqbuża. Dan ir-repożitorju bħalissa ma jiddefinixxix script Claude Web live-test b'kredenzjali, għalhekk dawk il-każijiet maqbuża mhumiex prova ta' runtime.

### Setup

1. Ibda OmniRoute bi `npm run dev` jew installazzjoni mibnija.
2. Iftaħ Dashboard → Providers → Żid Fornitur.
3. Agħżel il-kategorija Web Cookie u Claude Web.
4. Paste l-header sħiħ tal-Cookie kkupjat minn talba `claude.ai` awtentikata.
