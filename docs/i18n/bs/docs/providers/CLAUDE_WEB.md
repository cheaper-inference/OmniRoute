# Providers — Claude Web (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` šalje zahtjeve za ćaskanje u OpenAI formatu kroz provjerenu sesiju `claude.ai` pretraživača. Izvršitelj normalizira dostavljeni kolačić, rješava jednu autentificiranu organizaciju, priprema stanje razgovora, odabire direktan ili prijenos pretraživača i striktno prevodi upstream SSE odgovor. Orkestracija je u `open-sse/executors/claude-web.ts:320`.

> **Novi ste kod dobavljača web kolačića?**
>
> Čitaj**`docs/getting-started/WEB-COOKIE-GUIDE.md`** za opći proces postavljanja, smjernice za autentifikaciju, ograničenja i rješavanje problema prije nego što slijedite ovaj vodič specifičnog za dobavljača.

### Katalog modela

Registar dobavljača izlaže upravo ova četiri statička modela IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Ime za prikaz           |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude sonet 5 (web)    |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Bilo koji drugi model ID je odbijen sa 400 prije nego što se bilo šta pošalje u `claude.ai`.

> **penzionisani model:** `claude-sonnet-4-6` se više ne nudi od strane besplatnog birača claude.ai (naveden je kao povučen u hvatanju 2026-12-07 i uklonjen do 2026-12-15), tako da nije u registru. Zahtjevi zakačeni na `cw/claude-sonnet-4-6` sada vraćaju 400; umjesto toga koristite navedeni model (`claude-haiku-5-5` je default).

Dinamičko otkrivanje modela nije implementirano za ovog dobavljača. Gornja lista je runtime katalog.

> [!WARNING]
> **Claude Web je način da besplatni claude.ai korisnici dođu do Claude, a ne način za plaćene korisnike.** Plaćeni račun koji ga koristi vrlo je vjerojatno da će biti trajno zabranjen zbog kršenja Uslova korištenja. Iz tog razloga lista modela ovog provajdera sadrži samo modele koje besplatni nalog može koristiti, plus Opus 3, koji Claude Code ne nudi.** Korisnicima koji se plaćaju preporučujemo da umjesto njih koriste Claude kod ili Anthropic API** , osim ako im ne treba Opus 3.

### Akreditacije i organizaciona rezolucija

Navedite ili cijelo zaglavlje `claude.ai` kolačića ili vrijednost gole sesije. Gole vrijednosti su normalizirane na `sessionKey`; ostali kolačići se čuvaju ako su dostavljeni. Izvršitelj prihvaća kolačić preko `cookie` ili `apiKey` i čita opcione vrijednosti `deviceId` i `orgId` iz podataka o vezi (`open-sse/executors/claude-web.ts:72`).

Ako je `orgId` odsutan, izvršitelj poziva `GET https://claude.ai/api/organizations` i koristi prvu organizaciju koju je vratila provjerena Claude web sesija (`open-sse/executors/claude-web.ts:141`). Ne uspijeva se zatvoriti kada nije vraćena valjana organizacija, prijavljuje odbijenu autorizaciju sesije kao 401 i razlikuje Cloudflare izazov od neuspjeha provjere autentičnosti.

### Operacije razgovora

Opcijski `claude_web` objekt najviše razine je strog. Nepoznata polja su odbijena. Njegova prihvaćena polja su definirana u `open-sse/executors/claude-web/session.ts:50`:

| Polje                 | Značenje                                                       |
| --------------------- | -------------------------------------------------------------- |
| `operation`           | `completion` po defaultu; koristite `retry` za ponovni pokušaj |
| `conversation_id`     | Eksplicitno UUID za postojeći razgovor                         |
| `parent_message_uuid` | Eksplicitno UUID za poruku roditeljskog pomoćnika              |
| `timezone`            | Važeći naziv vremenske zone IANA                               |
| `locale`              | Strukturno važeći lokalitet                                    |
| `tool_states`         | Opcioni niz stanja alata naloga, ograničen na 128 unosa        |

Pripremljeni zahtjevi koriste jednu od dvije uzvodne krajnje točke (`open-sse/executors/claude-web.ts:203`):

- Novo ili naknadno skretanje postova na `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Ponovni pokušaj objavljuje na `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Novi okret uključuje `create_conversation_params`. Keširano ili eksplicitno povezano praćenje uključuje `parent_message_uuid` i izostavlja `create_conversation_params`. Ponovni pokušaj zahtijeva i razgovor i stanje roditeljske poruke i ne šalje prompt (`open-sse/executors/claude-web/session.ts:254`). Novi razgovori otvaraju autentificirani UI na `/new`; keširane ili eksplicitno povezane nastavke otvaraju tačnu stranicu razgovora (`open-sse/executors/claude-web/session.ts:324`).

Stanje razgovora je predmemorija u memoriji koju vodi opseg SHA-256 naloga i kanonski transkript pozivaoca. Unosi ističu nakon 30 minuta, a keš memorija je ograničena na 5.000 unosa (`open-sse/executors/claude-web/session.ts:12`). Stanje se predaje samo nakon što striktni parser toka uoči `message_stop`; proces restart odbacite ga. U slučaju promašaja keš memorije, zahtjev za više poruka se serijalizuje u jednu prompt za oporavak umjesto tihog ispuštanja ranijih poruka.

Lokal i vremenska zona koriste ovaj prioritet: zahtjev `claude_web` vrijednost, vrijednost veze, vrijednost vremena izvođenja, zatim `en-US` za lokalizaciju ili `UTC` za vremensku zonu (`open-sse/executors/claude-web/session.ts:218`).

### Alati i zahtjevi

Direktni zahtjevi transformiraju samo strukturno valjane alate OpenAI funkcije koje dostavlja pozivatelj. Ne postoji fabrikovana statička podrazumevana lista alata (`open-sse/executors/claude-web/payload.ts:102`).

Umjesto toga, zahtjevi pretraživača hvataju provjereni UI zahtjev i zadržavaju njegove alate za račun, stanja alata i personalizirane stilove. Pripremljena polja za razgovor, model, obrazloženje, prompt i UUID poruke i dalje nadjačavaju snimljeni zahtjev (`open-sse/executors/claude-web/browserTransport.ts:175`). Predlošci pretraživača su obuhvaćeni hešom naloga, organizacije, kolačića, lokalizacije i vremenske zone i ističu nakon 30 minuta (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Kada direktni zahtjev nema alate pozivaoca, može ponovo koristiti taj predložak s opsegom; Eksplicitni alati pozivaoca imaju prednost (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Izbor transporta

Podrazumevana putanja je `sendClaudeWebDirect()`, koja poziva `tlsFetchClaude()` sa konfigurisanim Chrome 146 profilom i isporučenim kolačićem (`open-sse/services/claudeTlsClient.ts:23`). Ne pokreće rješavač niti proizvodi zamjenski kolačić.

Postavite `WEB_COOKIE_USE_BROWSER` na `1`, `true` ili `on` da adapter pretraživača s opsegom naloga bude primarni transport. Postavite `OMNIROUTE_BROWSER_POOL` na jednu od istih vrijednosti kako biste dozvolili prepoznatom izazovu Cloudflare 403 da se vrati s direktnog transporta na adapter pretraživača (`open-sse/executors/claude-web.ts:195`). Drugi HTTP kvarovi ne pokreću taj rezervni.

Adapter pretraživača čuva kolačiće unutar istog spojenog Playwright konteksta, koristi heširani ključ sa opsegom opisan gore i šalje završetak iz tog konteksta (`open-sse/executors/claude-web/browserTransport.ts:444`). Nikada ne izvozi kolačić koji je riješen u pretraživaču u direktni TLS klijent. Ponovni pokušaji pretraživača zahtijevaju UI šablon koji nije istekao vezan za isti stvarni Playwright kontekst (`open-sse/executors/claude-web/browserTransport.ts:467`). Čitanja odgovora pretraživača se pokreću postupno na autentificiranoj stranici, poštuju otkazivanje zahtjeva i otkazuju uzvodno tijelo čim prijeđe 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Izvršitelj vraća redigovanu projekciju revizije u dijeljeni zapisivač zahtjeva: organizacija, razgovor i poruka UUIDs, promptni tekst, definicije alata, kolačići i identifikatori uređaja su isključeni (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Izuzeci transporta također vraćaju generičku grešku veze, a ne izbačenu poruku.

### SSE ponašanje

`createClaudeWebResponse()` upravlja LF ili CRLF okvirom i višelinijskim `data:` poljima. Preslikava delte teksta u `content`, delte razmišljanja u `reasoning_content`, i poznate događaje metapodataka u `claude_web` ekstenziju odgovora. Svaki događaj metapodataka se projektuje kroz svoju listu dozvoljenih polja (`open-sse/executors/claude-web/stream.ts:37`). Razgovor, poruka roditelja, poruka pomoćnika i metapodaci operacije se također vraćaju u `X-OmniRoute-Claude-Web-*` zaglavljima (`open-sse/executors/claude-web/stream.ts:364`).

Parser ne uspeva da se zatvori na pogrešno oblikovanom JSON, uzvodnim `error` događajima, nepoznatim tipovima događaja, nevažećem redosledu, nepodudarnostima blokova sadržaja ili EOF pre `message_stop`. Streaming izlaz emituje jedan završni komad i jedan `[DONE]`; baferirani izlaz koristi isti parser. Parser tretira `message_stop` kao terminal odmah, poništava zadnje uzvodne podatke i propagira nizvodno otkazivanje na uzvodni čitač (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Nezavršene SSE linije i akumulirani događaji su ograničeni na 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Fajlovi

| File                                                     | Svrha                                      |
| -------------------------------------------------------- | ------------------------------------------ |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statični registar modela dobavljača        |
| `open-sse/executors/claude-web.ts`                       | Orkestracija izvršitelja                   |
| `open-sse/executors/claude-web/payload.ts`               | Korisno opterećenje i transformacija alata |
| `open-sse/executors/claude-web/session.ts`               | Okrenite predmemoriju stanja i transkripta |
| `open-sse/executors/claude-web/transport.ts`             | Adapter za direktni transport              |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adapter pretraživača za opseg naloga       |
| `open-sse/executors/claude-web/stream.ts`                | Strogi SSE prevod                          |
| `open-sse/services/claudeTlsClient.ts`                   | Native TLS transport                       |
| `open-sse/services/browserPool.ts`                       | Objedinjeni Playwright konteksti           |

### Testiranje

Pokrenite deterministički Claude web paket bez stvarnih vjerodajnica:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Slučajevi zavisni od dramatičara u `tests/unit/claude-web-auto-refresh.test.ts` su eksplicitno preskočeni. Ovo spremište trenutno ne definiše akreditovanu Claude Web skriptu za testiranje uživo, tako da ti preskočeni slučajevi nisu dokaz vremena izvođenja.

### Setup

1. Započnite OmniRoute sa `npm run dev` ili ugrađenom instalacijom.
2. Otvorite Dashboard → Providers → Add Provider.
3. Odaberite kategoriju Web Cookie i Claude Web.
4. Zalijepite cijelo zaglavlje kolačića kopirano iz provjerenog `claude.ai` zahtjeva.
