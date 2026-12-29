# Providers — Claude Web (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` pošilja zahteve za klepet v formatu OpenAI prek overjene seje brskalnika `claude.ai`. Izvajalec normalizira dobavljeni piškotek, razreši eno overjeno organizacijo, pripravi stanje pogovora, izbere neposredni ali brskalnikovni prenos in strogo prevede povratni odgovor SSE. Orkestracija je v `open-sse/executors/claude-web.ts:320`.

> **Ste novi ponudniki spletnih piškotkov?**
>
> Preberi**`docs/getting-started/WEB-COOKIE-GUIDE.md`** za splošni postopek namestitve, navodila za preverjanje pristnosti, omejitve in odpravljanje težav, preden sledite temu vodniku za posameznega ponudnika.

### Katalog modelov

Register ponudnikov izpostavlja točno te štiri statične modele IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Prikazno ime              |
| ------------------------ | ------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (splet) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (splet)  |
| `claude-sonnet-5`        | Claude sonet 5 (splet)    |
| `claude-3-opus-20240229` | Claude Opus 3 (splet)     |

Vsak drug model ID je zavrnjen s 400, preden se kaj pošlje `claude.ai`.

> **Upokojeni model:** Brezplačni izbirnik claude.ai ne ponuja več `claude-sonnet-4-6` (pri zajemanju 2026-12-07 je bil naveden kot upokojitev in odstranjen do 2026-12-15), zato ga ni v registru. Zahteve, pripete na `cw/claude-sonnet-4-6`, zdaj vrnejo 400; namesto tega uporabite navedeni model (`claude-haiku-5-5` je privzeti).

Dinamično odkrivanje modela ni implementirano za tega ponudnika. Zgornji seznam je katalog časa izvajanja.

> [!WARNING]
> **Claude Web je način za brezplačne uporabnike claude.ai, da dosežejo Claude, ne način za plačljive uporabnike.** Plačljiv račun, ki ga uporablja, bo zelo verjetno trajno prepovedan zaradi kršitve pogojev storitve. Zaradi tega seznam modelov tega ponudnika vsebuje samo modele, ki jih lahko uporablja brezplačen račun, in Opus 3, ki ga Claude Code ne ponuja.** Plačljivim uporabnikom močno svetujemo, da namesto tega uporabljajo kodo Claude ali Anthropic API** , razen če potrebujejo Opus 3.

### Poverilnice in organizacijska resolucija

Vnesite celotno glavo piškotka `claude.ai` ali golo vrednost seje. Gole vrednosti so normalizirane na `sessionKey`; ostali piškotki se ohranijo, če so na voljo. Izvajalec sprejme piškotek prek `cookie` ali `apiKey` in prebere izbirne vrednosti `deviceId` in `orgId` iz podatkov o povezavi (`open-sse/executors/claude-web.ts:72`).

Če `orgId` ni, izvajalec pokliče `GET https://claude.ai/api/organizations` in uporabi prvo organizacijo, ki jo vrne overjena spletna seja Claude (`open-sse/executors/claude-web.ts:141`). Ne zapre se, ko ni vrnjena nobena veljavna organizacija, poroča o zavrnjeni avtorizaciji seje kot 401 in loči izziv Cloudflare od napake pri preverjanju pristnosti.

### Pogovorne operacije

Izbirni objekt `claude_web` najvišje ravni je strog. Neznana polja so zavrnjena. Njegova sprejemljiva polja so definirana v `open-sse/executors/claude-web/session.ts:50`:

| Polje                 | Pomen                                                       |
| --------------------- | ----------------------------------------------------------- |
| `operation`           | `completion` privzeto; uporabite `retry` za ponovni poskus  |
| `conversation_id`     | Eksplicitna UUID za obstoječi pogovor                       |
| `parent_message_uuid` | Izrecno UUID za sporočilo starševskega pomočnika            |
| `timezone`            | Veljavno ime časovnega pasu IANA                            |
| `locale`              | Strukturno veljavna področna nastavitev                     |
| `tool_states`         | Izbirna matrika stanja orodja računa, omejena na 128 vnosov |

Pripravljene zahteve uporabljajo eno od dveh zgornjih končnih točk (`open-sse/executors/claude-web.ts:203`):

- Nov ali nadaljnji obrat objavi v `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Ponovni poskus objave v `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Nov obrat vključuje `create_conversation_params`. Predpomnjeno ali izrecno povezano nadaljevanje vključuje `parent_message_uuid` in izpusti `create_conversation_params`. Poskusi znova zahteva tako stanje pogovora kot nadrejenega sporočila in ne pošlje nobenega poziva (`open-sse/executors/claude-web/session.ts:254`). Novi pogovori odprejo overjeni UI na `/new`; predpomnjena ali izrecno povezana spremljanja odprejo točno to stran pogovora (`open-sse/executors/claude-web/session.ts:324`).

Stanje pogovora je predpomnilnik v pomnilniku, ki ga določata obseg računa SHA-256 in kanonični prepis klicatelja. Vnosi potečejo po 30 minutah in predpomnilnik je omejen na 5000 vnosov (`open-sse/executors/claude-web/session.ts:12`). Stanje je odobreno šele potem, ko strogi razčlenjevalnik toka opazi `message_stop`; postopek se znova zažene, zavrzite ga. Ob zgrešenem predpomnilniku se zahteva za več sporočil serializira v en poziv za obnovitev, namesto da bi tiho izpustila prejšnja sporočila.

Območje in časovni pas uporabljata to prednost: zahtevajte vrednost `claude_web`, vrednost povezave, vrednost izvajalnega časa, nato `en-US` za področje ali `UTC` za časovni pas (`open-sse/executors/claude-web/session.ts:218`).

### Orodja in obremenitve zahtev

Neposredne zahteve preoblikujejo samo strukturno veljavna funkcijska orodja OpenAI ki jih zagotovi klicatelj. Ni izdelanega statičnega privzetega seznama orodij (`open-sse/executors/claude-web/payload.ts:102`).

Zahteve brskalnika namesto tega zajamejo overjeno zahtevo UI in ohranijo njena orodja računa, stanja orodij in prilagojene sloge. Pripravljena polja UUID pogovora, modela, sklepanja, poziva in sporočila še vedno preglasijo zajeto zahtevo (`open-sse/executors/claude-web/browserTransport.ts:175`). Predloge brskalnika so omejene z zgoščeno vrednostjo računa, organizacije, piškotka, področne nastavitve in časovnega pasu ter potečejo po 30 minutah (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Ko neposredna zahteva nima orodij za klicatelja, lahko znova uporabi to predlogo z obsegom; prednost imajo eksplicitna orodja za klicanje (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Izbira prevoza

Privzeta pot je `sendClaudeWebDirect()`, ki pokliče `tlsFetchClaude()` s konfiguriranim profilom Chrome 146 in priloženim piškotkom (`open-sse/services/claudeTlsClient.ts:23`). Ne zažene reševalnika ali izdela nadomestnega piškotka.

Nastavite `WEB_COOKIE_USE_BROWSER` na `1`, `true` ali `on`, da bo vmesnik brskalnika v obsegu računa primarni transport. Nastavite `OMNIROUTE_BROWSER_POOL` na eno od enakih vrednosti, da omogočite prepoznanemu izzivu Cloudflare 403, da se vrne iz neposrednega prenosa v vmesnik brskalnika (`open-sse/executors/claude-web.ts:195`). Druge napake HTTP ne sprožijo te rezervne vrednosti.

Adapter brskalnika hrani piškotke v istem združenem kontekstu Playwright, uporablja zgoščeni ključ z obsegom, opisan zgoraj, in pošilja dokončanje iz tega konteksta (`open-sse/executors/claude-web/browserTransport.ts:444`). Nikoli ne izvozi piškotka, ki ga reši brskalnik, v neposrednega odjemalca TLS. Ponovni poskusi brskalnika zahtevajo nepotečeno predlogo UI vezano na isti dejanski kontekst Playwright (`open-sse/executors/claude-web/browserTransport.ts:467`). Branje odziva brskalnika se postopoma izvaja na overjeni strani, spoštuje preklic zahteve in prekliče navzgornje telo, takoj ko preseže 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Izvajalec vrne redigirano revizijsko projekcijo skupnemu beležniku zahtev: organizacija, pogovor in sporočilo UUIDs, besedilo poziva, definicije orodij, piškotki in identifikatorji naprav so izključeni (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Izjeme transporta vrnejo tudi generično napako povezave namesto vrženega sporočila.

### vedenje SSE

`createClaudeWebResponse()` obravnava uokvirjanje LF ali CRLF in večvrstična polja `data:`. Delte besedila preslika v `content`, delte razmišljanja v `reasoning_content` in dogodke znanih metapodatkov v razširitev odgovora `claude_web`. Vsak metapodatkovni dogodek je projiciran prek lastnega seznama dovoljenih polj (`open-sse/executors/claude-web/stream.ts:37`). Metapodatki o pogovoru, nadrejenem sporočilu, sporočilu pomočnika in operaciji so vrnjeni tudi v glavah `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Razčlenjevalnik se ne zapre zaradi napačno oblikovanega JSON, dogodkov `error` navzgor, neznanih vrst dogodkov, neveljavnega vrstnega reda, neujemanja blokov vsebine ali EOF pred `message_stop`. Pretočni izhod oddaja en končni del in en `[DONE]`; medpomnilnik uporablja isti razčlenjevalnik. Razčlenjevalnik takoj obravnava `message_stop` kot terminal, prekliče sledilne podatke navzgor in razširi preklic navzgor na bralnik navzgor (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Nezaključene vrstice SSE in zbrani dogodki so omejeni na 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Datoteke

| Datoteka                                                 | Namen                                 |
| -------------------------------------------------------- | ------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Register modelov statičnega ponudnika |
| `open-sse/executors/claude-web.ts`                       | Orkestracija izvajalca                |
| `open-sse/executors/claude-web/payload.ts`               | Obremenitev in transformacija orodja  |
| `open-sse/executors/claude-web/session.ts`               | Obrni predpomnilnik stanja in prepisa |
| `open-sse/executors/claude-web/transport.ts`             | Adapter za direktni transport         |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adapter brskalnika v obsegu računa    |
| `open-sse/executors/claude-web/stream.ts`                | Strogi prevod SSE                     |
| `open-sse/services/claudeTlsClient.ts`                   | Izvorni prevoz TLS                    |
| `open-sse/services/browserPool.ts`                       | Združeni konteksti Playwright         |

### Testiranje

Zaženite deterministični spletni paket Claude brez pravih poverilnic:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Primeri, odvisni od dramatika, v `tests/unit/claude-web-auto-refresh.test.ts` so izrecno preskočeni. To skladišče trenutno ne opredeljuje skripta spletnega testiranja Claude v živo s poverilnicami, zato ti preskočeni primeri niso dokaz za čas izvajanja.

### Nastavitev

1. Zaženite OmniRoute z `npm run dev` ali vgrajeno namestitvijo.
2. Odprite nadzorno ploščo → Ponudniki → Dodaj ponudnika.
3. Izberite kategorijo Spletni piškotki in Claude Web.
4. Prilepite celotno glavo piškotka, kopirano iz overjene zahteve `claude.ai`.
