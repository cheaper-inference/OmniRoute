# Providers — Claude Web (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` šalje zahtjeve za chat u formatu OpenAI kroz autentificiranu sesiju preglednika `claude.ai`. Izvršitelj normalizira isporučeni kolačić, rješava jednu autentificiranu organizaciju, priprema stanje razgovora, odabire izravan prijenos ili prijenos preglednika i striktno prevodi uzvodni SSE odgovor. Orkestracija je u `open-sse/executors/claude-web.ts:320`.

> **Novi ste s pružateljima web-kolačića?**
>
> čitati**`docs/getting-started/WEB-COOKIE-GUIDE.md`** za opći postupak postavljanja, smjernice za provjeru autentičnosti, ograničenja i rješavanje problema prije nego što slijedite ovaj vodič specifičan za pružatelja usluga.

### Katalog modela

Registar pružatelja izlaže točno ova četiri statička modela IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Ime za prikaz           |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude sonet 5 (web)    |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Bilo koji drugi model ID odbija se s 400 prije nego što se bilo što pošalje `claude.ai`.

> **Umirovljeni model:** `claude-sonnet-4-6` više ne nudi besplatni alat za odabir claude.ai (bio je naveden kao povučen u hvatanju 2026-12-07 i uklonjen do 2026-12-15), tako da nije u registru. Zahtjevi prikvačeni na `cw/claude-sonnet-4-6` sada vraćaju 400; umjesto toga koristite navedeni model (`claude-haiku-5-5` je zadani).

Dinamičko otkrivanje modela nije implementirano za ovog pružatelja usluga. Gornji popis je katalog vremena izvođenja.

> [!WARNING]
> **Claude Web je način na koji besplatni claude.ai korisnici mogu doći do Claude, a ne način na koji plaćaju korisnici.** Plaćeni račun koji ga koristi vrlo će vjerojatno biti trajno zabranjen zbog kršenja Uvjeta usluge. Iz tog razloga popis modela ovog pružatelja sadrži samo modele koje besplatni račun može koristiti, plus Opus 3, koji Claude Code ne nudi.** Korisnicima koji plaćaju se jako savjetuje da umjesto toga koriste Claude kod ili Anthropic API** , osim ako im ne treba Opus 3.

### Vjerodajnice i rješenje organizacije

Navedite ili puno zaglavlje `claude.ai` kolačića ili golu vrijednost sesije. Gole vrijednosti su normalizirane na `sessionKey`; ostali kolačići se čuvaju ako su isporučeni. Izvršitelj prihvaća kolačić putem `cookie` ili `apiKey` i čita neobavezne `deviceId` i `orgId` vrijednosti iz podataka veze (`open-sse/executors/claude-web.ts:72`).

Ako `orgId` nema, izvršitelj poziva `GET https://claude.ai/api/organizations` i koristi prvu organizaciju koju je vratila autentificirana Claude web sesija (`open-sse/executors/claude-web.ts:141`). Ne zatvara se kada se ne vrati valjana organizacija, prijavljuje odbijenu autorizaciju sesije kao 401 i razlikuje Cloudflare izazov od neuspjeha autentifikacije.

### Operacije razgovora

Neobavezni `claude_web` objekt najviše razine je strog. Nepoznata polja su odbijena. Njegova prihvaćena polja definirana su u `open-sse/executors/claude-web/session.ts:50`:

| Polje                 | Značenje                                                                    |
| --------------------- | --------------------------------------------------------------------------- |
| `operation`           | `completion` prema zadanim postavkama; koristite `retry` za ponovni pokušaj |
| `conversation_id`     | Eksplicitni UUID za postojeći razgovor                                      |
| `parent_message_uuid` | Eksplicitni UUID za poruku pomoćnika roditelja                              |
| `timezone`            | Važeći naziv vremenske zone IANA                                            |
| `locale`              | Strukturno valjana lokalizacija                                             |
| `tool_states`         | Izborni niz stanja alata računa, ograničen na 128 unosa                     |

Pripremljeni zahtjevi koriste jednu od dvije uzvodne krajnje točke (`open-sse/executors/claude-web.ts:203`):

- Novi ili naknadni red objave na `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Ponovni pokušaj objave na `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Novi red uključuje `create_conversation_params`. Predmemorirano ili eksplicitno povezano praćenje uključuje `parent_message_uuid` i izostavlja `create_conversation_params`. Ponovni pokušaj zahtijeva i stanje razgovora i nadređene poruke i ne šalje upit (`open-sse/executors/claude-web/session.ts:254`). Novi razgovori otvaraju autentificirani UI na `/new`; predmemorirana ili eksplicitno povezana praćenja otvaraju točnu stranicu razgovora (`open-sse/executors/claude-web/session.ts:324`).

Stanje razgovora je predmemorija u memoriji ključana opsegom SHA-256 računa i kanonskim prijepisom pozivatelja. Unosi istječu nakon 30 minuta, a predmemorija je ograničena na 5000 unosa (`open-sse/executors/claude-web/session.ts:12`). Stanje je predano tek nakon što striktni parser toka promatra `message_stop`; proces se ponovno pokreće odbacite ga. U slučaju promašaja predmemorije, zahtjev za više poruka serijalizira se u jedan upit za oporavak umjesto tihog ispuštanja ranijih poruka.

Lokalitet i vremenska zona koriste ovo prvenstvo: zahtijevajte `claude_web` vrijednost, vrijednost veze, vrijednost vremena izvođenja, zatim `en-US` za lokalitet ili `UTC` za vremensku zonu (`open-sse/executors/claude-web/session.ts:218`).

### Alati i korisni tereti zahtjeva

Izravni zahtjevi transformiraju samo strukturno važeće OpenAI funkcionalne alate koje je dostavio pozivatelj. Ne postoji izmišljeni statički zadani popis alata (`open-sse/executors/claude-web/payload.ts:102`).

Zahtjevi preglednika umjesto toga hvataju autentificirani UI zahtjev i zadržavaju njegove alate računa, stanja alata i personalizirane stilove. Pripremljeni razgovor, model, obrazloženje, upit i UUID polja i dalje nadjačavaju snimljeni zahtjev (`open-sse/executors/claude-web/browserTransport.ts:175`). Predlošci preglednika definirani su hashom računa, organizacije, kolačića, lokaliteta i vremenske zone i ističu nakon 30 minuta (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Kada izravni zahtjev nema alate pozivatelja, može ponovno upotrijebiti taj predložak s opsegom; eksplicitni alati pozivatelja imaju prednost (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Izbor prijevoza

Zadana staza je `sendClaudeWebDirect()`, koja poziva `tlsFetchClaude()` s konfiguriranim Chrome 146 profilom i isporučenim kolačićem (`open-sse/services/claudeTlsClient.ts:23`). Ne pokreće rješavač niti proizvodi zamjenski kolačić.

Postavite `WEB_COOKIE_USE_BROWSER` na `1`, `true` ili `on` da bi adapter preglednika s opsegom računa bio primarni prijenos. Postavite `OMNIROUTE_BROWSER_POOL` na jednu od istih vrijednosti kako biste omogućili prepoznatom izazovu Cloudflare 403 da se vrati s izravnog prijenosa na adapter preglednika (`open-sse/executors/claude-web.ts:195`). Drugi kvarovi HTTP ne pokreću taj povrat.

Adapter preglednika čuva kolačiće unutar istog skupnog Playwright konteksta, koristi gore opisani raspršeni ključ s opsegom i šalje dovršetak iz tog konteksta (`open-sse/executors/claude-web/browserTransport.ts:444`). Nikada ne izvozi kolačić koji rješava preglednik u izravni TLS klijent. Ponovni pokušaji preglednika zahtijevaju UI predložak koji nije istekao vezan za isti stvarni Playwright kontekst (`open-sse/executors/claude-web/browserTransport.ts:467`). Čitanja odgovora preglednika pokreću se postupno na autentificiranoj stranici, poštuju otkazivanje zahtjeva i poništavaju uzvodno tijelo čim prijeđe 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Izvršitelj vraća redigiranu revizijsku projekciju zajedničkom zapisivaču zahtjeva: organizacija, razgovor i poruka UUIDs, tekst upita, definicije alata, kolačići i identifikatori uređaja su isključeni (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Prijenosne iznimke također vraćaju generičku pogrešku veze umjesto bačene poruke.

### SSE ponašanje

`createClaudeWebResponse()` rukuje LF ili CRLF okvirima i višelinijskim `data:` poljima. Preslikava delte teksta u `content`, delte razmišljanja u `reasoning_content` i poznate događaje metapodataka u proširenje odgovora `claude_web`. Svaki događaj metapodataka projicira se kroz vlastiti popis dopuštenih polja (`open-sse/executors/claude-web/stream.ts:37`). Metapodaci o razgovoru, roditeljskoj poruci, pomoćnoj poruci i operaciji također se vraćaju u `X-OmniRoute-Claude-Web-*` zaglavljima (`open-sse/executors/claude-web/stream.ts:364`).

Parser se ne zatvara zbog neispravnog JSON, uzvodnih `error` događaja, nepoznatih vrsta događaja, nevažećeg redoslijeda, nepodudaranja blokova sadržaja ili EOF prije `message_stop`. Streaming izlaz emitira jedan završni komad i jedan `[DONE]`; puferirani izlaz koristi isti parser. Parser odmah tretira `message_stop` kao terminal, poništava prateće uzvodne podatke i prenosi nizvodno otkazivanje na uzvodni čitač (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Neprekinuti SSE redovi i akumulirani događaji ograničeni su na 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Datoteke

| File                                                     | Svrha                                       |
| -------------------------------------------------------- | ------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registar modela statičkog pružatelja usluga |
| `open-sse/executors/claude-web.ts`                       | Orkestracija izvršitelja                    |
| `open-sse/executors/claude-web/payload.ts`               | Korisno opterećenje i transformacija alata  |
| `open-sse/executors/claude-web/session.ts`               | Uključi predmemoriju stanja i prijepisa     |
| `open-sse/executors/claude-web/transport.ts`             | Adapter za izravni transport                |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adapter preglednika s opsegom računa        |
| `open-sse/executors/claude-web/stream.ts`                | Strogi SSE prijevod                         |
| `open-sse/services/claudeTlsClient.ts`                   | Izvorni TLS prijevoz                        |
| `open-sse/services/browserPool.ts`                       | Udruženi Playwright konteksti               |

### Testiranje

Pokrenite deterministički Claude web paket bez pravih vjerodajnica:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Slučajevi ovisni o dramaturgu u `tests/unit/claude-web-auto-refresh.test.ts` su izričito preskočeni. Ovo spremište trenutno ne definira skriptu Claude Web live-test s vjerodajnicama, tako da ti preskočeni slučajevi nisu dokaz vremena izvođenja.

### Postavljanje

1. Pokrenite OmniRoute sa `npm run dev` ili ugrađenom instalacijom.
2. Otvorite nadzornu ploču → pružatelji → dodajte pružatelja.
3. Odaberite kategoriju Web Cookie i Claude Web.
4. Zalijepite cijelo zaglavlje Cookie kopirano iz provjerenog `claude.ai` zahtjeva.
