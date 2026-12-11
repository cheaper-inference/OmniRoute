# Radar Free-Model Catalog (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Tõeallikas:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Hostitud teenuse tõendite piir:** siin kirjeldatud serveripoolsed reeglid kontrolliti
> 2026-09-01 täpselt määratud privaatses Radari serveris revisjonil
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Seda teostust selles
> OSS-hoidlas ei levitata; hostitud kättesaadavus on endiselt eraldi operatiivne olek.

Radar on **valikuline lisamoodul**, mis lisab väljalaske baastasemele (`FREE_MODEL_BUDGETS` failis
`open-sse/config/freeModelCatalog.data.ts`) signeeritud ja värskelt kureeritud tasuta mudelite
kataloogi. See on vajalik, sest tasuta kasutustaseme maastik muutub väljalasete tempost
kiiremini — teenusepakkujad lisavad, vähendavad või lõpetavad tasuta kvoote väljalasete vahel
ning baaskataloogi saab värskendada ainult uue versiooni avaldamisel.

Väljalasete kataloog on saadaval ka ilma GitHubi tärnita. Radar värskendab piiranguid ja
olekut lugemise ajal ning võib väljalasete vahel lisada äsja avastatud mudeleid. Käitajad
saavad mudeleid kohapeal peita ja taastada. Vt [Lugemise ajal ülekate ühendamise reeglid](#read-time-overlay-merge-rules).

---

## Tarne olek

| Valdkond                | Kliendi käitumine                                                                                                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Allkirjastatud kataloog | `RADAR_ENABLED` teeb Radari kättesaadavaks. Lubamise korral käivituvad serveripoolsed allalaadimised Ed25519 verifitseerimise, kohaliku vahemällu salvestamise ja lugemise ajal rakendatavate mudeli alistamistega. |
| Suunamislingid          | Eraldi allkirjastatud voog edastab fikseeritud lingid ja kampaaniad oma värskendustsükli alusel.                                                                                                                    |
| Kampaaniad              | Allkirjastatud voog edastab kampaaniate lehe. Kaardid näitavad summat, tingimusi, kuupäevi ja verifitseerimise olekut.                                                                                              |
| Intel                   | Eraldi allkirjastatud voog edastab paremusjärjestused, kataloogi värskuse ja kataloogi muutused. Radari leht lingib Intelile, kui vahemälu on saadaval.                                                             |
| CLI                     | Käsud `omniroute radar status` ja `omniroute radar sync` kasutavad kohalikku API-t.                                                                                                                                 |

---

## Avalike teadete lugeja

Üldine teadete lugeja on Radar-funktsioonilipust eraldi. Töölaua avaleht ja muudatuste logi vaade hangivad hoidla avaliku `news.json`-i tavalise
`GET`-päringuga aadressilt `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Nad ei saada Radari sätet, viipa, teenusepakkuja
konfiguratsiooni, kasutuskirjet ega kohalikku sulgemisolekut.

`news.json` kasutab `parseNewsPayload()`-is rakendatud suletud v2-skeemi:

- `schemaVersion: 2` ja piiratud suurusega `items[]`-kogu;
- stabiilsed ja kordumatud teadete `id`-väärtused;
- selgesõnalised `active`- ja ISO-vormingus `publishedAt`-väljad;
- nõutav ingliskeelne tekst koos valikulise lokaliseeritud tekstiga;
- valikulised autentimisandmeteta HTTPS-lingid ja lubatud loendis olev ikoon;
- aktiivsete teadete valimine uusimast vanimani, keele varuvariandina inglise keel ning ID-põhine kohalik sulgemine.

Parser aktsepteerib ajutiselt ka varasemat üksiku objekti kuju `{ active, title, message, ... }`, et vanemad harud saaksid üle minna ilma katkise muudatuste logi vaateta. Vigased kanalid ei avalda mõju. Radari käivituskirje tarnitakse väärtusega `active: false`; selle muutmine väärtuseks `true` on eraldi ühendamisjärgne ja juurutamisjärgne väljalasketoiming ning see ei muuda `RADAR_ENABLED`-i ega sõltumatut voo sünkroonimise lubamist.

### Raskusaste ja aegumine (v3, valikuline)

Kui funktsioonilipp `ANNOUNCEMENT_SEVERITY_ENABLED` on sisse lülitatud (vaikimisi välja lülitatud), mõistab lugeja ka sama kanali v3-esitust, mis asub aadressil `public/announcements/v3.json` (`NEWS_V3_JSON_URL` failis `src/shared/utils/releaseNotes.ts`). Kui lipp on välja lülitatud, loeb töölaud ainult `news.json`-i, täpselt nagu eespool kirjeldatud, ega küsi kunagi v3-faili.

`parseSeverityNewsPayload()` valideerib suletud v3-skeemi:

- `schemaVersion: 3`, v2-ga samad elemendiväljad ning lisaks nõutav `severity` väärtusega `info`, `warning` või `critical` ja valikuline `expiresAt` (ISO-kuupäev ja -kellaaeg, mis on hilisem kui `publishedAt`);
- kirjel `critical` peab olema `expiresAt`; blokeerivat modaaldialoogi ei ole, kriitiline kirje on esiletõstetud ja suletav riba;
- samad piirangud mis v2-l: kordumatud ID-d, autentimisandmeteta HTTPS-lingid, lubatud loendis olev ikoon ja nõutav ingliskeelne tekst.

Lugemisreeglid (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3-päring on autentimisandmeteta `GET` koos baitide ülempiiri (64 KiB) ja ajalise piiranguga (5 s);
- kehtiv v3-kanal on autoriteetne, ka tühja kanali korral, seega v3-s avaldatud tagasivõtmine ei too v2-kirjet tagasi; kättesaamatu, liiga suur või vigane v3-fail kasutab varuvariandina `news.json`-i;
- v2 ja varasem üksiku objekti kuju säilitavad oma käitumise ning loetakse väärtuseks `info`;
- kirje on nähtav ajavahemikus `publishedAt <= now < expiresAt`; töölaud hindab olukorra uuesti järgmisel avaldamis- või aegumishetkel (`nextNewsTransitionMs()`), mistõttu ajalise piiranguga teade kaob avatud lehelt ilma uuesti laadimata või uut päringut tegemata;
- Avaleht näitab üht teadet, mis järjestatakse esmalt raskusastme ja seejärel kuupäeva järgi, jättes suletud ID-d vahele (sulgemine jääb ID-põhiseks); muudatuste logi uudiste vahekaart säilitab kronoloogilise järjestuse ja nimetab iga kirje raskusastme.

V3-fail peab säilitama samad ID-d ja aktiveerimisoleku mis `news.json`-is (Radari kirjed jäävad väärtusele `active: false`); seda kontrollib `tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Funktsioonilipp: `RADAR_ENABLED` (ekraanid vaikimisi sisse lülitatud; sünkroonimine tuleb eraldi lubada)

Funktsioonilipp `RADAR_ENABLED` näitab Radari ekraane vaikimisi
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategooria `policies`,
`defaultValue: "true"`). Voo allalaadimiseks on vaja eraldi nõusolekut.

**Kui lipp on sõnaselgelt välja lülitatud:**

- Radari API lugemis- ja kirjutamistoimingud tagastavad enne autentimist
  `404`, sealhulgas kohalikud mudelioleku lõpp-punktid.
- Radari kataloog, kombinatsioonid, pakkumised ja Inteli lehed renderdavad
  `notFound()`. Juhendatud seadistus kuvab lipu keelamise teate, kui see
  proovib teenusepakkujat laadida.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) tagastab muutmata baasolemi —
  sama kirjete arvu, samad väärtused, iga kirje on märgendatud väärtusega
  `origin: "baseline"` — ega loe kunagi voo vahemälu.
- Iga sünkroonimismoodul tagastab `{ status: "disabled" }` enne voo teenusega
  ühenduse võtmist.

---

## Andmete sünkroonimine on ERALDI lubatav — privaatsuslubadus

Sünkroonimise lubamise olek salvestatakse asukohta `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migratsioon `136_radar_cache_settings.sql`). `syncRadar()` kontrollib lippu ja nõusolekut enne
vooteenusega ühenduse loomist:

```
Lipp väljas      → { status: "disabled" }   — võrgukõnet ei tehta
Nõusolek puudub  → { status: "opt_out" }    — võrgukõnet ei tehta
```

Enne lubamist jääb ajastaja jõudeolekusse, kataloog pakub väljalaske baasolekut
ning voo-lugejad ei avalda vahemällu salvestatud andmeid ega metaandmeid.

Kui lipp ja lubamine on sisse lülitatud, laadib serveripoolne sünkroonimine avaldatud Radari
vood HTTPS-i kaudu alla. Kataloogipäring kasutab päist `x-omniroute-radar-schema: 2`.
Ise majutajad saavad avaldada eraldi allkirjastatud v1 artefakti klientidele, kes skeemi päise
välja jätavad.

Voo-teenus näeb lähte-IP-aadressi. Kui annate loa [Stari avamiseks](#star-unlock),
saadab OmniRoute GitHubi loa Radarile ainult tähe kontrollimiseks. See saadab iga kataloogi-,
kampaania-, pakkumise- või Inteli sünkroonimisega salvestatud pääsme, mis sisaldab teie
GitHubi kasutaja ID-d ja kasutajanime. Tervise- ja soovituspäringud pääset ei sisalda.

Radari sünkroonimine ei saada kunagi viipasid, vastuseid, vestlusi, teenusepakkuja mandaate,
mudeliliiklust, tööaega, latentsust ega kohaliku teenusepakkuja konfiguratsiooni. OmniRoute
kontrollib iga voo vastust enne selle sisu vahemällu salvestamist. Vt [Turvamudel](#security-model).

Ajastaja kontrollib kataloogi, pärandpakkumisi ja Inteli umbes kord päevas. Nende
voogude puhul võib sobiva versiooni leidmine uuendada välja `fetchedAt`, asendamata
vahemällu salvestatud sisu. Soovituste ja kampaaniate värskusaken on kuus tundi.
Soovitusi saab värskendada ka lugemisel. Sünkroonimise väljalülitamine kustutab allkirjastatud
voogude vahemälud, Stari pääsme ja GitHubi loa. Kohaliku mudeli ülekirjutused säilitatakse.

---

## Enne lubamist kuvatavad juurdepääsu- ja ohutusreeglid

Mitteaktiivne juhtpaneel kuvab sünkroonimise juurdepääsu- ja privaatsusreeglid enne lubamisnuppu. Voo serveri juurdepääsureegleid vaadake lehelt [Tähe avamine](#star-unlock).
Lõppkuupäevaga kampaaniad aeguvad voos sisalduval ajal.

---

## Täielik aktiveerimine ja juhendatud seadistamine

1. Avage `/dashboard/radar` ja valige **Hoia kataloog ajakohasena** või nõustuge
   reaalajas uuendustega lehel `/dashboard/free-tiers`. Mõlemad toimingud salvestavad nõusoleku väärtusega
   `POST /api/radar/settings` ja `{ optIn: true }`.
2. Laske lehel kataloog sünkroonida või valige **Sünkrooni kohe**, seejärel kontrollige kuvatavat
   versiooni ja toomise aega. Autenditud `GET /api/radar/status` kuvab iga voo puhul nõusoleku oleku
   ja vahemälu oleku. `POST /api/radar/sync-all` saab kõiki vooge värskendada.
3. Avage `/dashboard/radar/setup?provider=<provider>` ja järgige teenusepakkuja seadistusjuhendit. Salvestage ühendus teenusepakkujate juhtpaneeli kaudu, naaske Radari juurde ja valige **Testi ühendust**.
4. Avage `/dashboard/radar/combos`, kui ühilduvad teenusepakkujate ühendused on aktiivsed.
   Vaadake soovitatud perekond üle ja looge kombinatsioon.
5. Laadige Radar ja seadistusleht uuesti, et kinnitada nõusoleku, vahemällu salvestatud kataloogi ja
   teenusepakkuja ühenduse säilimine.

## Privaatne halduspaneeli link

`RADAR_ADMIN_URL` lisab valikuliselt **Radari haldus ↗** kohe kasutajale kuvatava
Radari üksuse järele külgriba jaotises Kulud. Sellel ei ole sihilikult vaikeväärtust: kui muutuja on
määramata või kehtetu, ei sisalda staatiline külgriba, käsupalett ega külgriba kohandamise ekraan
haldusüksust ega privaatset URL-i.

Väärtus lahendatakse serveris ja edastatakse haldusautentimisega
`GET /api/settings` vastuses ainult autentitud armatuurlaua seansile või usaldusväärsele
loopback-omanikule kohaliku sisselogimiseta alglaadimise ajal. CLI, siseteenuse ja haldusskoobiga API-võtme
autentimine seda ei saa. Brauser valideerib vastuse enne välise lingi loomist uuesti ning link avaneb atribuudiga
`noopener noreferrer`.

Kasutage mandaadivaba HTTPS-tunneli/tailneti URL-i. Lihtne HTTP on lubatud ainult loopbacki SSH
edastuse korral, näiteks `http://127.0.0.1:9351`; muud skeemid, manustatud mandaadid, vigased URL-id ja
kaugasuvate HTTP-sihtkohtade kasutamine ebaõnnestuvad turvaliselt ning jätavad navigeerimise passiivseks.

---

## Turvamudel

### Ed25519 allkiri täpsete baitide kohal

Voo kasulik koormus allkirjastatakse Ed25519 abil. `verifyFeedBytes()`
(`src/lib/radar/verify.ts`) kontrollib allkirja üle juhtme vastu võetud
**täpsete vastusebaitide** — kasulikku koormust ei serialiseerita enne kontrollimist
uuesti, seega ei saa bait-baidilt ümberkodeerimine allkirjakontrolli märkamatult
kehtetuks muuta ega sellest mööda minna. Kontrollimise nurjumine
(`invalid_signature`) katkestab sünkroonimise enne, kui kasulikku koormust kunagi
parsitakse või vahemällu salvestatakse.

### Kinnistatud avalik võti + rotatsioon

Kontrollimiseks kasutatavad avalikud võtmed on kinnistatud failis
`src/lib/radar/pinnedKeys.ts`
(`PINNED_FEED_PUBLIC_KEYS`). Täna allkirjastav võti on esimesel kohal ja võrguühenduseta
varuvõti on juba selle järel kinnistatud, seega ei pea rotatsioon kliendi väljalaset
ootama. Voog läbib kontrolli, kui selle allkirja aktsepteerib mis tahes kinnistatud võti.
Rotatsiooni ajal liigub uus allkirjastamisvõti ettepoole ja vana jääb alles, kuni kõik
vahemällu salvestatud vood on uuesti allkirjastatud. `RADAR_FEED_PUBKEY` asendab kogu
massiivi, seega ei päri haru varuvõtit.

### Harude jaoks sobivad keskkonnaalased alistused

Kaks keskkonnamuutujat võimaldavad harudel ja isemajutajatel suunata kliendi vaikeväärtuse
OmniRoute'i teenuse asemel oma voole — vt allpool jaotist
[Kuidas voogu ise majutada](#how-to-self-host-a-feed):

| Muutuja             | Otstarve                                                                                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Alistab voo baas-URL-i (vaikimisi `https://radar.omniroute.online`).                                             |
| `RADAR_FEED_PUBKEY` | Alistab kinnistatud avaliku võtme (base64-DER SPKI või PEM), asendades sisseehitatud massiivi selle ühe võtmega. |

### Versioonilävi

`syncRadar()` lükkab tagasi allalaaditud voo, mille `version` ei ole praegu vahemällu
salvestatud versioonist rangelt uuem (`compareVersions()`, punktidega eraldatud
`YYYY.MM.DD.n` võrdlus) — `{ status: "stale" }`. See takistab rikutud või valesti
konfigureeritud voo lõpp-punktil klienti vanema, teistsuguse võtmega allkirjastatud
kasuliku koormuse peale tagasi viimist.

### Kaks kuupäeva ja miks mõlemad alles hoitakse

Vahemällu salvestatud voog sisaldab kahte erinevat kuupäeva ning nende segiajamise
vältimine ongi mõlema alleshoidmise põhjus:

| Väli          | Päritolu                | Millele vastab                                 |
| ------------- | ----------------------- | ---------------------------------------------- |
| `generatedAt` | allkirjastatud voo sisu | kui vana on **andmestik**                      |
| `fetchedAt`   | selle paigalduse kell   | millal see paigaldus vahemälu viimati kinnitas |

Mõni minut tagasi hangitud voog võib sisaldada nädalaid vanu näitajaid, seega ei saa
ainult `fetchedAt` öelda operaatorile, kas ülekate on värskem kui selle aluseks olev
baas. Mõlemad väärtused säilitatakse jaotises `radar_feed_cache`, tagastatakse
`getRadarCatalog().meta` kaudu ning edastatakse eraldi päringus `GET /api/radar/status`.
Rida, mis salvestati vahemällu enne veeru `generated_at` olemasolu (migratsioon 163),
loetakse tagasi väärtusega `null` — teadmata väärtus jääb teadmata, selle asemel et
laenata allalaadimise aega. `radar_referrals_cache` on oma `generated_at`-i säilitanud
alates migratsioonist 142.

Eespool kirjeldatud versioonilävi võrdleb `version`-i, mitte kumbagi kuupäeva.

Töölaual kuvatakse `Last fetched`. Pakkumiste ja Inteli vahemälud salvestavad ainult
`fetchedAt`, seega puudub nende kirjetes päringus `GET /api/radar/status`
`generatedAt`.

### Skeemi valideerimine

Allalaaditud baidid parsitakse ja valideeritakse skeemi `RadarFeedSchema`
(`src/lib/radar/feedSchema.ts`, Zodi skeem) alusel **pärast** allkirja kontrollimist.
Skeemi mittevastavus tagastab `{ status: "invalid_schema" }` ning vahemälu jääb
puutumata. Vahemällu salvestatud kasulikku koormust valideeritakse kaitsemeetmena
uuesti ka igal lugemisel (`getRadarCatalog()`) — rikutud või käsitsi muudetud
vahemälurida asendatakse baasiga, mitte ei edastata.

### Vastuse suuruse ülempiir (10 MB)

`syncRadar()` jõustab voo vastuse kehale **10 MB range ülempiiri** — allkirjastatud
voog on KB-suurusjärgus JSON-dokument, seega viitab sellest suurem vastus valesti
konfigureeritud või pahatahtlikule `RADAR_FEED_URL`-ile (või prügi edastavale
ülesvooluteenusele), mitte seaduslikule kataloogile. Jõustamine toimub kahel kihil:

1. `Content-Length`-i eelkontroll jätab keha täielikult lugemata, kui päis deklareerib
   juba ülempiirist suure väärtuse.
2. Lugemise ajal toimuv jooksev kogusumma kontroll jõustab ülempiiri ka siis, kui
   `Content-Length` puudub või näitab tegelikust suurusest väiksemat väärtust — päist
   ei usaldata kunagi ainsana. Kogutud tükkide ühendamine säilitab täpsed baidid, mida
   Ed25519 allkirja kontroll hiljem vajab.

Ülempiiri ületamine tagastab `{ status: "too_large" }` ja jätab vahemälu puutumata,
järgides sama mittetäiendavat mustrit nagu kõik muud sünkroonimise tõrked
(`invalid_signature`, `invalid_schema`, `stale`).

---

## Tasemed: `community` ja `live`

Kataloogiskeem aktsepteerib väärtusi `community` ja `live`. Vanemad kanalid võivad endiselt edastada
`community` hetktõmmist. Kui tähtede jõustamine on aktiivne, vajab live-kanali päring
kehtivat pääset. Kui teenus lükkab päringu kehtiva pääsme puudumise tõttu tagasi,
võib sünkroonimine tagastada `star_required` ja säilitada olemasoleva vahemälu.

### Kuidas OmniRoute edastatud taset loeb

`syncRadar()` aktsepteerib vastuse päisest `x-omniroute-feed-tier` väärtuse
`community` või `live`. Kui päis puudub või on kehtetu, kasutab see allkirjastatud keha
välja `tier`. OmniRoute salvestab lahendatud väärtuse vahemällu ja kuvab seda juhtpaneelil.

## Tärni avamine

Voo `GET /health` teatab `starGate` olekuga `mode` (`off` või `enforce`) ja
`enforceAfter` väärtusega (ajatempel või `null`). Praegu on värav olekus `off`. Juurdepääs
muutub ainult siis, kui voo server määrab `mode` väärtuseks `enforce` ja `enforceAfter`
ajatempel on kätte jõudnud. Kui `enforceAfter` väärtus on `null`, algab jõustamine kohe.

Kui jõustamine algab, nõuavad reaalajas kataloogi värskendused, kampaaniad, pakkumised ja Intel
tärni [OmniRoute'i GitHubi hoidlas](https://github.com/cheaper-inference/OmniRoute).
Avalikud lehed, kataloogi kogusummad ja metoodika, soovitused ning voo seisund
on avatavad ka ilma tärnita. Ka väljalaske kataloog jääb kättesaadavaks. Marsruutimine,
`/v1/models` ja `auto` kasutavad väljalaske kataloogi.

### Autoriseerimine ja kontrollimine

1. Valige Radari või Free Tiersi juhtpaneelil **Ava GitHubiga**, kui
   avamiskaart kuvatakse. Terminalis käivitage `omniroute radar star`.
2. Sisestage kuvatud kood lehel [github.com/login/device](https://github.com/login/device)
   ja autoriseerige seade. GitHubi seadmevoog ei taotle OAuthi skoope.
3. OmniRoute saadab loa Radari voo serverisse. Radar kontrollib teie tärni
   ja tagastab allkirjastatud pääsme. Juhtpaneel proovib sünkroonimist uuesti, kui kontroll
   õnnestub ja sünkroonimine on lubatud. Kui Radar ei leia tärni, lisage hoidlale tärn
   ja valige **Kontrolli uuesti** või kasutage salvestatud loa uuesti kasutamiseks
   parameetrit `--recheck`.

OmniRoute kutsub koodi taotlemiseks `POST https://github.com/login/device/code` ja
loa saamiseks küsitlemiseks `POST https://github.com/login/oauth/access_token`. Radar
teeb hoidla tärni kontrolli oma voo serveris. Sünkroonimise ajal proovib OmniRoute
pääset selle aegumise lähenemisel või pärast voo teatamist selle aegunuks uuendada.

### Salvestamine ja eemaldamine

OmniRoute salvestab pääsme, GitHubi loa, sisselogimise ja pääsme aegumisaja kohalikku
SQLite-i tabelisse `radar_settings`. See krüpteerib pääsme ja loa puhkeolekus, kui
`STORAGE_ENCRYPTION_KEY` on konfigureeritud. Ilma selle võtmeta salvestab see need
lihttekstina. Voo server ei säilita luba ega pääset.

Autoriseerimise eemaldamiseks käivitage `omniroute radar star --forget` või saatke
autenditud `DELETE /api/radar/star` juhtpaneelile. Mõlemad kustutavad salvestatud
pääsme ja loa koos sisselogimise ning pääsme aegumisajaga. Radari sünkroonimise
väljalülitamine kustutab need samuti.

### CLI valikud

| Valik       | Käitumine                                                               |
| ----------- | ----------------------------------------------------------------------- |
| `--status`  | Kuvab praeguse avamisoleku.                                             |
| `--forget`  | Kustutab kohaliku autoriseeringu.                                       |
| `--recheck` | Kontrollib tärni salvestatud loaga uuesti.                              |
| `--json`    | Kirjutab tulemuse JSON-ina. Saadab seadme viiba standardveaväljundisse. |

Kasutage ühe käivituse kohta üht valikutest `--status`, `--forget` või `--recheck`.
`--json` võib olla kombineeritud ükskõik millisega neist.

### Kohaliku juhtpaneeli marsruudid

Need marsruudid nõuavad autentimist ja lubatud `RADAR_ENABLED` lippu.

| Meetod   | Marsruut                  | Käitumine                                                  |
| -------- | ------------------------- | ---------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Käivitab seadme autoriseerimise ja tagastab kasutajakoodi. |
| `POST`   | `/api/radar/star/poll`    | Küsitleb autoriseerimise olekut ja kontrollib tärni.       |
| `POST`   | `/api/radar/star/recheck` | Kontrollib tärni salvestatud loa abil.                     |
| `DELETE` | `/api/radar/star`         | Kustutab salvestatud autoriseeringu.                       |

---

## Lugemise ajal toimuva ülekatte ühendamise reeglid

`applyFeed()` (`src/lib/radar/applyFeed.ts`) ühendab vahemällu salvestatud voo **lugemise ajal** staatilise baasiga funktsioonis `getRadarCatalog()`. Baasmassiivi (`FREE_MODEL_BUDGETS`) ei muudeta kunagi — iga väljakutse korral arvutatakse värskelt `MergedEntry[]`.

Neli reeglit tähtsuse järjekorras:

1. **Voog ei kirjuta kohalikku alistust üle.** Väljapõhiselt: kui operaator on kirje välja kohandanud (`localOverrides` map, võtmega `provider:modelId`), jäetakse voo väärtus selle konkreetse välja puhul vahele — kehtima jääb operaatori väärtus.
2. **`enabled: false` keelab kirje koos päritoluandmetega.** Kirje välja lülitav voo-kirje määrab ühendatud tulemuses `enabled: false` ja `disabledBy: "radar"`, et kasutajaliides saaks selgitada, _miks_ muutus kirje saadaolevast keelatuks.
3. **Kasutaja lisatud kirje, mida voos ei ole, säilib muutmata.** Kirjed, mis eksisteerivad ainult baasis (või lisati kohalikult) ja millel puudub vastav voo-kirje, läbivad muutmata kujul.
4. **Tombstoned-kirjet ei taasaktiveerita kunagi.** Kui operaator kustutas kirje sõnaselgelt (`tombstones` set), ei too voog seda hilisemas versioonis `provider:modelId` uuesti lisamisel tagasi.

Muudetavad väljad ja tombstone'id salvestatakse
`radar_local_model_state` (migratsioon `153_radar_local_model_state.sql`). Avalik DB-adapter (`src/lib/db/radar.ts`) teisendab need read `localOverrides` map'iks ja `tombstones` hulgaks, mida `applyFeed()` kasutab; tootmiskeskkonna `getRadarCatalog()` laadib selle oleku pärast lipu-, vahemälu- ja skeemikontrollide läbimist. Operaator saab muuta ainult välju `displayName` ja `enabled`. Teenusepakkuja/mudeli identiteeti, voo päritoluandmeid, kvooti, võimalusi, teenusetingimusi ja seadistusandmeid ei saa selle liidese kaudu kirjutada.

Töölaud pakub nelja kohalikku toimingut:

- **Muuda** muudab kohalikku kuvatavat nime ja lubatud olekut.
- **Lähtesta kohalikud muudatused** eemaldab mõlemad muudetavad väljad, muutmata tombstone'i.
- **Peida** loob tombstone'i, nii et hilisemad voo värskendused ei saa rida uuesti luua.
- **Taasta** eemaldab tombstone'i; eraldi salvestatud alistus jääb kehtima.

Voo `enabled: false` jääb turvaerandiks: see on vananenud kohaliku `enabled: true` väärtuse suhtes ülimuslik, jätab ühendatud kirje keelatuks ja salvestab `disabledBy: "radar"`.

Kataloogi publikatsioonid kasutavad `schemaVersion: 2`. `contextWindow` ning iga `tools`, `vision` ja
`thinking` puhul on väärtus sõltumatult `number | null` / `boolean | null`: `null` tähendab, et väärtus on teadmata, samas kui
`false` tähendab, et D16-ga kinnitatud ametlik teenusepakkuja allikas ütleb sõnaselgelt, et võimalus puudub.
Sisemisi OmniRoute'i registri-/mudelispetsifikatsiooni lippe ei edastata otse voo faktidena. Klient aktsepteerib endiselt v1 hetktõmmiseid; kuna vana koostaja kasutas puudumise kohatäitena väärtust `false`, normaliseeritakse v1 `false` tundmatuks, samal ajal kui v1 `true` jääb faktiliseks väärtuseks. Tundmatud skeemiversioonid suletakse tõrkekindlalt ning viimane kehtiv vahemälu jääb kättesaadavaks. Iga v2 mudel, mille konteksti- või võimaluseväli ei ole null, peab sisaldama mandaadivabu HTTPS-i `metadataEvidenceUrls[]`; vastasel juhul skeemi valideerimine ebaõnnestub ja vahemälu ei asendata. Kataloogitabel kuvab kõiki kolme olekut märkidega `✓`, `✕` ja `?`.

### Juhendatud kombinatsioonid ja MCP-juurdepääs

Kinnitatud `familyId` väärtused säilivad lugemise ajal rakendatava ülekatte järel ja juhivad puhast
`buildRadarComboSuggestions()` moodulit (`src/lib/radar/comboSuggestions.ts`). Perekonda soovitatakse
ainult siis, kui vähemalt kahel erineval teenusepakkujal on aktiivsed ühendused ja nad pakuvad täpselt kureeritud mudeli ID-d.
Keelatud mudelid, mitteaktiivsed teenusepakkujad, puuduvad mudeli ID-d, üksikliikmega perekonnad ning mitmetähenduslikud aliase-/prefiksivasted suletakse tõrkekindlalt. Soovitused kasutavad olemasolevat
`priority` strateegiat, järjestades esmalt suurima korduva kuueelarvega kirje; kasutajaliides loob need ainult
`POST /api/combos` kaudu.

Juhendatud kasutajaliides asub aadressil `/dashboard/radar/combos`. See loeb ainult kohalikke
`GET /api/radar/catalog` ja `GET /api/combos/builder/options` lõpp-punkte. See ei käivita kunagi Radari sünkroonimist,
ei loe teenusepakkuja mandaate ega kirjuta otse kombinatsioonide andmebaasi.

MCP-kliendid saavad lugeda sama kohalikku projektsiooni tööriistaga `omniroute_radar_catalog` (`read:radar`). Valikulisi
`provider`, `familyId` ja `enabledOnly` filtreid hinnatakse pärast üht kohalikku
`GET /api/radar/catalog` lugemist. Selle suletud väljund sisaldab kataloogi metaandmeid ning teenusepakkujat/mudelit,
kuvatavat nime, `familyId` väärtust, kvooti, võimalusi, lubatud olekut, päritolu ja `disabledBy` väärtust; seadistamise URL-e,
samme, ühendusi, e-posti aadresse, võtmeid ja soovitusandmeid ei tagastata kunagi. See tööriist on
ainult lugemiseks ega kutsu kunagi välja `/api/radar/sync`.
Kui vahemällu salvestatud voog on paigaldatud kataloogist vanem, on `meta.olderThanRelease` väärtus `true` ja
tööriist tagastab paigaldatud kataloogi mudelid, rakendades kohalikke alistusi ja tombstone'e.

### Päritolumarkerid

Iga ühendatud kirje sisaldab välja `origin`, mida kasutajaliides kuvab märgisena:

- `"baseline"` — muutmata staatilisest väljalaske kataloogist.
- `"radar"` — voog värskendas üht või mitut välja.
- `"local"` — operaatoril on selle kirje jaoks vähemalt üks kohalik alistus (kohalikud
  alistused on 1. reegli kohaselt voo suhtes alati ülimuslikud, olenemata sellest, mida voog ütleb).

---

## Kohalikud pinnad — mitte kunagi voo puhverserver

Allolevad kohalikud Radari marsruudiperekonnad toetavad kasutajaliidest asukohas `src/app/api/radar/`:

| Marsruut                              | Meetod | Eesmärk                                                                                                                           |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Tagastab kohaliku vahemälu ühendatud kataloogi (`getRadarCatalog()`).                                                             |
| `/api/radar/sync`                     | POST   | Käivitab serveripoolselt `syncRadar()`; tagastab tulemuse oleku.                                                                  |
| `/api/radar/settings`                 | GET    | Tagastab `{ optIn }`.                                                                                                             |
| `/api/radar/settings`                 | POST   | Määrab lubamise väärtuse väärtusest `{ optIn: boolean }`.                                                                         |
| `/api/radar/referrals`                | GET    | Tagastab kohalikust vahemälust `{ fixed, campaigns, tier }` — vt allpool [Viitelingid](#referral-links-free-credits).             |
| `/api/radar/promotions`               | GET    | Tagastab kohalikust reklaamikampaaniate vahemälust `{ promotions, meta }`.                                                        |
| `/api/radar/promotions/sync`          | POST   | Käivitab lubamise korral serveripoolselt `syncRadarPromotions()`.                                                                 |
| `/api/radar/promotions/{id}/feedback` | POST   | Esitab anonüümse `works`- või `ended`-hääle, kui Radariga sünkroonimine on lubatud.                                               |
| `/api/radar/offers`                   | GET    | Tagastab pärandpakkumiste vahemälust aktiivsed kirjed.                                                                            |
| `/api/radar/offers/sync`              | POST   | Käivitab lubamise korral serveripoolselt `syncRadarOffers()`.                                                                     |
| `/api/radar/intel`                    | GET    | Tagastab kinnitatud kohaliku Inteli ja selle vahemälu metaandmed.                                                                 |
| `/api/radar/intel/sync`               | POST   | Käivitab lubamise korral serveripoolselt `syncRadarIntel()`.                                                                      |
| `/api/radar/status`                   | GET    | Tagastab kataloogi, viidete, pakkumiste ja Inteli kohalike seadete/vahemälu kirjutuskaitstud oleku ilma saladusteta.              |
| `/api/radar/sync-all`                 | POST   | Käivitab serveripoolse kataloogi, viidete, pärandpakkumiste, reklaamikampaaniate ja Inteli sünkroonimise. Tagastab iga voo oleku. |
| `/api/radar/local-model-state`        | GET    | Loetleb muutmise/taastamise juhtelementide jaoks püsivad alistamised ja kustutusmärked.                                           |
| `/api/radar/local-model-state`        | PATCH  | Määrab või tühjendab valideeritud `displayName`/`enabled` alistamisväljad.                                                        |
| `/api/radar/local-model-state`        | PUT    | Loob või eemaldab kustutusmärke väärtusega `{ provider, modelId, tombstoned }`.                                                   |
| `/api/radar/local-model-state`        | DELETE | Tühjendab muudetavad alistamisväljad, säilitades kõik kustutusmärked.                                                             |

Brauser suhtleb kohaliku OmniRoute'i serveriga. Voogude allalaadimine toimub serveripoolselt failides
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` ja
`intelSync.ts`.

Kõik Radari lõpp-punktid tagastavad `404`, kui `RADAR_ENABLED` on välja lülitatud (vt
ülal [lipp](#flag-radar_enabled-default-off)), ning suunavad marsruudi veavastused läbi
`buildErrorBody()`/`sanitizeErrorMessage()` kogu hoidlas kehtiva vigade desinfitseerimise reegli
kohaselt (`docs/security/ERROR_SANITIZATION.md`).

### Autentimine

Kõik Radari lõpp-punktid nõuavad autentimist funktsiooni `isAuthenticated()` kaudu
(`src/shared/utils/apiAuth.ts`) — armatuurlaua seansiküpsise või haldusskoobiga
API-võtme kaudu; see on sama värav, mis kaitseb ülejäänud `/api/settings/*`-i. Lipu
väljalülitatud oleku `404` kontroll käivitatakse alati **enne** autentimiskontrolli, nii et
`RADAR_ENABLED`-iga välja lülitatud installatsioon jääb bait-baidilt identseks (autentimisviipa ei
kuvata pelgalt selleks, et teada saada, et pinda pole olemas); kui lipp on sisse lülitatud,
saab autentimata päring `401` enne mis tahes andmebaasi lugemist või kirjutamist.

`GET /api/free-tier/summary` pakub armatuurlaua kasutatavat tasuta taseme kataloogi.
Praegune Radari ülekate on saadaval igale kutsujale. Kui praegune ülekate pole saadaval,
kasutatakse tagavarana väljalaske kataloogi.
Olemasolevad kogusummad ja `perModel` järgivad parameetrit `?excludeTosAvoid=1`. Eksemplari
kasutus ja allesjäänud märgid on saadaval ainult autentitud kasutajatele.

- `source` annab kataloogi `kind`-i (`release` või `radar`), `version`-i,
  `generatedAt`-i ja `servedAt`-i UTC-ajavööndis. Väljalaske puhul on `version` `null` ning
  `generatedAt` on väljalaskekataloogi kureerimise kuupäev.
- `realTokens` loendab sobilikke korduvaid tokeneid, kus iga jagatud kvoot loetakse üks kord,
  jättes välja ToS-i `avoid`-kirjed. `socialGatedTokens` näitab eraldi sotsiaalsete väravate taga
  olevat koguarvu. Mõlemad kasutavad esitatud kataloogi ja rakendavad avalikke põhinäitaja reegleid
  päringu filtrist olenemata.
- `rowSum` sisaldab meetodit `row-sum-v1`, väärtusi `liveTokens`, `retiredTokens`,
  `totalTokens` ja `retiredShare`. See liidab korduvad kvoodid rea kaupa, sealhulgas
  sobilikud lõppenud pakkumised. `rowSumSource` tuvastab voo või väljalaske arvutuse.
  Puuduv või toetamata voo meetod kasutab väljalaske arvutust. Kliendid
  peaksid kuvama reatasumu koos `realTokens`-iga ainult siis, kui `rowSumSource`
  vastab väärtusele `source.kind`.
- `priceReference` on `{ yearlyUsd, lifetimeUsd, checkedAt }`, kui esitatud Radari
  voog sisaldab kehtivat viidet. Muul juhul on see `null`. `checkedAt` kasutab vormingut
  `YYYY-MM-DD`.
- Iga `perModel`-i rida sisaldab väärtust `inRelease`, mis näitab kuulumist tarnitud tasuta mudelite
  kataloogi, ning väärtust `routable`, mis näitab teenusepakkuja kuulumist kohalikku registrisse.
- `activePromotions` esitab kohalikust kampaaniate vahemälust väärtused `{ tokens, count, nextExpiry, asOf }`.
  See on `null`, kui Radar on keelatud või vahemälu pole saadaval.
  Sobivusreeglid on loetletud jaotises [Kampaaniad](#promotions).

### Kuidas saata kampaania vihje

Kasutage [GitHubi Radari kampaania vihje vormi](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml),
et anda meile teada teenusepakkuja pakkumisest. Sisestage teenusepakkuja nimi, pakkumise link tema enda
saidil ja kirjeldus, mida pakkumine sisaldab. Kui teenusepakkujal pole pakkumise lehte, lisage link tema
avalehele ja selgitage üksikasjades, kus pakkumist nägite.

Lisage lõppkuupäev, kui seda teate, ning märkige, kus pakkumist nägite, ja lisage eraldi allikalink, kui
teil see on. Täitke mõlemad kinnitused. Preemia märkeruut on valikuline.
Viitelingi ja viiteprogrammi tingimuste väljad on mõlemad valikulised ja avalikud.

Inimene kontrollib iga vihje enne mis tahes pakkumise avaldamist.

### Pakkumiste klubi reeglid

1. Postitus on vihje, mitte tõend. Kontrollime iga pakkumist enne selle nimekirja lisamist. Kui leiame selle teenusepakkuja enda saidilt, saab see märgi „Kinnitatud” ja kuupäeva, millal seda kontrollisime. Kui me seda sealt ei leia, võib see siiski nimekirja jõuda, kuid märgituna kinnitamata.
2. Mis sobib: registreerumiskrediidid, korduvad krediidid, ajaliselt piiratud kampaaniad, piiratud aja jooksul tasuta mudelid, teenusepakkuja ametliku viiteprogrammi boonused ja tehingud, mille oleme ise läbi rääkinud.
3. Mis ei sobi kunagi: kolmandate osapoolte koodid, jagatud võtmed, lühendatud lingid, lingid väljaspool teenusepakkuja domeeni, mitme konto kasutamise trikid, arveldusega seotud lüngad, „ühenda oma rahakott” pakkumised ja kõik, mis vajab kolmanda osapoole tarkvara. Ainult päris pakkumised. Ilma trikkideta.
4. Mõned lingid on viitelingid. Enamik on meie omad. Kui soovitate pakkumist, mille kinnitame, ja saadate koos sellega oma viitelinki, kuvame teie linki selle pakkumise juures 7 päeva, kui programmi tingimused lubavad avalikku postitamist. Pärast seda läheb pakkumine tagasi meie lingile või ametlikule lehele. Iga viitelinki tähistab nupu kõrval tekst „Viitelink” ja selle kõrval on ametlik link. Loetleme ainult neid viiteprogramme, mille tingimused lubavad avalikku postitamist.
5. Kampaaniad ei muuda meie tasuta tokenite arve. Kampaania aktiivsuse ajal kuvatakse seda ametliku arvu peal tähistatud lisana ning kampaania lõppedes see kaob. Selle lisa hulka lähevad ainult kampaaniad, mille puhul teenusepakkuja märgib tokenite arvu. Dollarikrediidid jäävad dollariteks.
6. Robotid leiavad ainult pakkumisi. Inimene kinnitab iga pakkumise ükshaaval. Robot eemaldab pakkumise ainult siis, kui see aegub või kui kontrollitud leht on kaks korda järjest maas.
7. Vaikimisi ei säilita me vihje saatnud inimese nime, kasutajanime ega teksti. Soovite preemiat? Märkige vihje vormil vastav ruut, lisage oma viitelink või tehke mõlemat. Esimene inimene, kes saadab kehtivaks osutuva pakkumise, saab preemia, kui pakkumine avaldatakse. Teie saadetud viitelink jääb pakkumise juurde 7 päevaks (vt punkt 4) ning kõik, mida programm selle kaudu tehtud registreerumiste eest maksab, läheb teile. Mõlemad viiteväljad on avalikud nagu ülejäänud issue.
8. Igaüks võib märkida pakkumise olekuga „Toimib” või „Lõppenud”. Loendurid kuvatakse kaardil ja lähtestatakse iga kord, kui pakkumist uuesti kontrollime. Kolm või enam „Lõppenud” häält, mis ületavad „Toimib” häälte arvu, toovad pakkumise meie kontrollide järjekorras ettepoole ja lisavad märkuse „Kontrollime”. Hääled ei eemalda pakkumist kunagi. Me ei salvesta seda, kes hääletas. Hääle juurde jääb ainult räsitud ID ning väärkasutusevastane piirang säilitab teie IP-aadressi räsitud kuju 10 minutit.

## Kampaaniad

Avage Radaras **Kampaaniad**, et näha allkirjastatud `GET /v1/promotions/latest`
voo pakkumisi. Töölaua leht on `/dashboard/radar/offers`. See peidab kirjed nende
lõpuajal ning näitab algus- ja lõppkuupäevi, kui voog need edastab.

Iga kaart loetleb tingimused, sealhulgas nõuded, nagu vajaliku kaardi või telefoninumbri
olemasolu. Ainult teenusepakkuja tööriista sees saadaval olevatel pakkumistel on märk
**Ainult tööriista sees**. Kaardid näitavad `verified` väärtuse põhjal kas **Kinnitatud
teenusepakkuja lehel** või **Kinnitamata**. Kontrollimise kuupäev kuvatakse eraldi pärast
teksti **Kontrollitud teenusepakkuja lehel kuupäeval** või **Käsitsi kontrollitud
kuupäeval**, olenevalt kontrollimeetodist. Dollarites märgitud krediidid kuvatakse
dollarites. Kui kaardil on soovituslink, kuvatakse **Soovituslink** valiku **Registreeru**
kõrval. Link **Ametlik leht (soovituslingita)** asub selle kõrval.

Brauser loeb kohaliku vahemälu laadimiseks `GET /api/radar/promotions`. Värskenduse saab
tellida `POST /api/radar/promotions/sync` kaudu. `syncRadarPromotions()` laadib voo pärast
nõusoleku andmist alla ning kontrollib enne kasuliku koormuse sõelumist ja vahemällu
salvestamist allkirja. Tunnipõhine ajastaja värskendab kampaaniate vahemälu, kui see on
vähemalt kuus tundi vana. Sama voo versioon uuendab toomise aega. Ebaõnnestunud
värskendus jätab vahemälu kättesaadavaks.

`GET /api/free-tier/summary` loendab aktiivsed kampaaniad eraldi väljal
`activePromotions`. Pakkumine kvalifitseerub, kui see on alanud, selle lõppkuupäev on
tulevikus, see pakub API-märke ja sellel pole piiranguid. Summa hõlmab päevaseid,
kuiseid ja ühekordseid märkide koguseid. Päevaseid koguseid arvestatakse 30 päeva põhjal.
Iga teenusepakkuja puhul võetakse summasse suurim sobiv kogus. Kvalifitseeruda võivad
mõlemad kinnitamise olekud. Korduv summa, `rowSum` ja `socialGatedTokens` arvutatakse
tasuta pakettide kataloogi põhjal.

## Radari luure, toetaja märk ja CLI

Intel on allkirjastatud artefakt aadressil `GET /v1/intel/latest`. Suletud `RadarIntelFeedSchema` aktsepteerib
ainult Radari omanduses olevaid ELO-järjestusi, mille privaatne kuraator tuletas kinnitatud võrdlustest, ning faktilisi
kataloogi vanuse- ja arvu-erinevusi, mis tuletati allkirjastatud kataloogi hetktõmmistest. Metoodika on fikseeritud
algse reitinguga 1000 ja väärtusega K=32. Tühi järjestus on kehtiv, kui ühtki võrdlust pole kinnitatud; klient ei loo seda kunagi ise.

`syncRadarIntel()` laadib pärast lubamist avaliku voo alla ja kontrollib enne skeemi valideerimist Ed25519 abil vastuse täpseid baite. Uuem versioon asendab
kohaliku hetktõmmise ning sama versioon uuendab ainult selle hankimise aega. Ülesvoolu
`404` tagastab `{ status: "unpublished" }` ja tühjendab Inteli vahemälu. Muud HTTP-tõrked säilitavad vahemälu. Radari avalehel kuvatakse Inteli link, kui kohalik olek
teatab saadaolevast vahemälust. Aadressi `/dashboard/radar/intel` otse avamisel kuvatakse
tühi olek, kui hetktõmmist pole saadaval.

Märk `radar-supporter` tunnustab Radari varaseid toetajaid. Olemasolevad tunnustused jäävad alles. Radari sünkroonimine ei väljasta seda märki enam.

CLI pakub käske `omniroute radar status` ja `omniroute radar sync`. Mõlemad suhtlevad kohaliku OmniRoute API-ga. `status` loeb aadressi `GET /api/radar/status`. `sync` saadab ühe päringu aadressile `POST /api/radar/sync-all` ja kuvab iga voo tulemuse.

---

## Soovituslingid (tasuta krediidid)

Radar sünkroonib soovituslinke eraldiseisvast `GET /v1/referrals/latest` voost
oma ajakava järgi. Voog on avatud ka ilma GitHubi tärnita.

```ts
// GET /v1/referrals/latest vastuse keha (Ed25519-allkirjastatud, sama fikseeritud võti mis
// kataloogivoos):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministlik: max(updatedAt) kõigi soovitus-
                                  // linkide seas, seega annavad kaks identset päringut
                                  // täpselt samad allkirjastatud baidid/allkirja
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure laiendab RadarReferralit valikuliste avalikustusväljadega.
```

Keha ei sisalda välja `tier`. Vastuse päis `x-omniroute-feed-tier` on
pakutava taseme allikas
(`referralsSync.ts::syncRadarReferrals`); puuduva või tundmatu päise korral minnakse üle väärtusele
`"community"`, mis on vähimate õigustega eeldus. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) valideerib kogu keha. Mõlemad loendid kasutavad
`RadarReferralWithDisclosureSchema`-i, mis laiendab `RadarReferralSchema`-i valikuliste
väljadega `officialUrl`, `userBenefit`, `projectBenefit` ja `termsUrl`. Parser eirab
vigast valikulist välja ja säilitab ülejäänud kirje. Iga soovituse URL peab kasutama HTTPS-i.

VANA kataloogi manustatud `referrals`-väli `RadarFeedSchema`-is (`feedSchema.ts`) jäetakse
tagasiühilduvuse jaoks alles juba vahemällu salvestatud kataloogivoogudega, kuid `getRadarReferrals()`
ei loe seda enam — vt allpool jaotist [Accessor](#accessor).

### Sünkroonimine

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) on AINUS moodul, mis
soovituste jaoks võrku puutub, peegeldades täpselt `syncRadar()`-i lepingut: lipp välja lülitatud
→ `disabled`; loobumine → `opt_out`; laadib alla `${RADAR_FEED_URL}/v1/referrals/latest`
(samad `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` haru-ülekirjutused mis kataloogil), kontrollib
Ed25519-allkirja täpsete vastusebaitide kohal (`verifyFeedBytes`), valideerib andmed
`RadarReferralsFeedSchema`-i alusel ja salvestab vahemällu tabelisse
`radar_referrals_cache` (migratsioon `142_radar_referrals_cache.sql`) — see tabel on
täielikult eraldi kataloogi `radar_feed_cache`-ist. 10 MB vastusepiirang ja `generatedAt`-i
alampiir lükkavad tagasi sissetuleva voo, mis on vahemällu salvestatust vanem, kaitstes
vanema allkirjastatud artefakti taasesituse eest. Võrdne ajatempel võetakse vastu: server annab
kogukonna- ja aktiivsetele soovitusvariantidele sihilikult sama deterministliku `generatedAt`-i,
seega võivad allkirjastatud andmed ja pakutav tase muutuda ilma aluseks oleva linkide kogumita.
Ei viska kunagi erandit — tagastab alati olekuobjekti; vead ei sisalda `reason`-is kunagi pinujälge
(stack trace).

Kaks päästikut hoiavad soovituste vahemälu värskena, mõlemad kataloogi enda 24-tunnisest
rütmist sõltumatult:

- **Lugemisel sünkroonimine** — pärast nõusoleku andmist kutsub `GET /api/radar/referrals`
  `syncRadarReferrals()`-i sünkroonselt alati, kui vahemälu puudub või on vähemalt
  `REFERRALS_STALE_MS` vanune (6 h, `shouldSyncReferralsOnRead()`), enne vastuse edastamist.
  See muudab fikseeritud lingid "alati ajakohaseks" juba järgmisel juhtpaneeli laadimisel,
  ilma et peaks ootama taustataimerit.
- **Ajasti külgsünkroonimine** — `radarSchedulerTick()` (`scheduler.ts`) hindab soovituste
  aegumist iseseisvalt samal tunnisel tiksumisel, mida kasutatakse kataloogi jaoks, kutsudes
  `syncRadarReferrals()`-i, kui aeg on käes. See käivitub olenemata sellest, kas kataloogil
  oli sellel tiksumisel aeg uuendamiseks, ega mõjuta `RadarTickResult`-i kuju (ainult parima
  pingutuse kõrvalmõju, vead neelatakse).

### Juurdepääs

`src/lib/radar/index.ts` ekspordib kaks kirjutuskaitstud juurdepääsuviisi. Need tagastavad tühjad
tulemused, kui lipp on välja lülitatud, sünkroonimiseks puudub nõusolek või vahemälu puudub või on vigane.

- `getRadarReferrals()` loeb fikseeritud lingid ja kampaaniad tabelist `radar_referrals_cache`
  ning valideerib need `RadarReferralsFeedSchema`-iga. `filterLiveCampaigns()` säilitab
  lõppkuupäevata kampaaniad ja need, mille `validUntil` on tulevikus. Kampaania kaob vastusest
  oma lõpuajal.
- `getDefaultReferralFor(provider)` → selle pakkuja `fixed`-soovitus, mille `isDefault: true`,
  või `null`. Vaatab ainult `fixed`-i — kampaaniat ei kasutata kunagi pakkuja vaikelingina.

Tegelik reegel selle kohta, "milline soovitus on pakkuja vaikevalik", asub
`findDefaultReferral()`-is (`src/lib/radar/referrals.ts`), mis on väike puhas funktsioon
**ilma DB importimiseta** — seda on ohutu importida `"use client"` komponendisse. `getRadarReferrals`/
`getDefaultReferralFor` (`index.ts`-is) toovad sisse `@/lib/db/radar` ja jäävad seetõttu
ainult serveri jaoks; pakkujate juhtpaneel impordib `index.ts`-i asemel otse `referrals.ts`-i,
et vältida `better-sqlite3`-e brauserisse komplekteerimist.

### `GET /api/radar/referrals`

Järgib täpselt sama väravajärjekorda nagu kõik teised Radari marsruudid: `RADAR_ENABLED` välja →
`404` (kontrollitakse esimesena, bait-baidilt identne inerts); autentimata → `401`; muul juhul
käivitab aegunud andmete korral lugemisel sünkroonimise (vt ülal) ja tagastab seejärel `200`
kujuga `{ fixed, campaigns, tier }` — `tier` tuleb otse (võimalik, et just värskendatud)
vahemälureast ja on puhtalt informatiivne. Ei proksi voogu kunagi otse serveri kaudu — marsruudi
enda lähtekoodis ei ole ühtki `fetch(`-kutset; võrk töötab alati ainult
`syncRadarReferrals()`-i sees, järgides sama ainult kohaliku vahemälu põhimõtet nagu
`/api/radar/catalog`.

### Juhtpaneeli kasutajaliides — vahekaart "Tasuseta krediidid" aadressil `/dashboard/radar`

See kasutab olemasolevat Radari lehte (`src/app/(dashboard)/dashboard/radar/page.tsx`) teise
vahekaardina, mitte uue marsruudina — vähem marsruutimise ja i18n-i pinda funktsiooni jaoks,
mis on variatsioon andmetest, mida leht juba hangib. Pärast nõusoleku andmist pakub vahekaartide riba
**Kataloogi** (olemasolev tabel) ja **Tasuta krediite**:

- Kaardid, mille `requiredAction` algab tekstiga `Referral link · Prefer no referral?`, näitavad
  **soovituslinki** kõrvuti lingiga **Registreeru** ning selle kõrval linki **Ametlik leht (ilma soovituseta)**.
  Ametlik link on esmane, kui `userBenefit` puudub või on `null`. Programmi tingimustel
  on võimaluse korral oma link.
- Kaardid, mille tegevus algab tekstiga `No referral ·`, näitavad ainult ametlikku linki. Pärandkaardid
  näitavad oma olemasolevaid juhiseid ja linki **Taotle krediiti**.
- Kampaaniate korral näidatakse lõppkuupäeva, kui see on olemas. Lingid avanevad uuel vahelehel koos väärtusega `noopener noreferrer`.

### Teenusepakkuja päis

Teenusepakkuja nimi lingib ametlikule veebisaidile. Kui soovituslink on saadaval,
kuvab `ReferralDisclosure` lingi **Soovituslink** kõrvuti lingiga **Registreeru**. Ametlik leht
on esmane tegevus. Programmi tingimustel on võimaluse korral oma link.

`ProviderDetailPageClient` loeb fikseeritud loendi aadressilt `GET /api/radar/referrals`.
Radari kirje pakub päise lingid, kui selle `kind` on `fixo`, `isDefault` on true,
`referralDisclosureOf(requiredAction)` tagastab `"referral"` ja `officialUrl` on olemas.
Selle ametlik URL ja soovituslink on kataloogi linkide suhtes eelistatud.

Kui ükski Radari kirje ei vasta tingimustele, kasutab `resolveProviderHeaderLinks()` kataloogi
välja `website` ja valikulist välja `referral`. See hõlmab keelatud Radarit, nõusolekuta sünkroonimist,
tühja vahemälu ja teenusepakkujat, millel puudub vaike-soovituslink.
Pärandtoetaja lingid kasutavad kataloogi URL-i.

`ProviderSchema` valideerib teenusepakkuja konstantides valikulise välja `referral`:

- `url` on HTTPS-i kasutav soovituslingi URL.
- `userBenefitKey` on võti ingliskeelsetes kasutajaliidese teadetes või `null`.
- `termsUrl` on programmi tingimuste nõutav HTTPS-i kasutav URL.

## Kuidas voogu ise majutada

Hargnemisprojekt või ise majutaja, kes soovib kataloogi üle täielikku kontrolli, saab käitada oma voo
teenust ilma kliendikoodi muutmata:

1. Serveerige `GET /v1/catalog/latest` lõpp-punkti, mis tagastab JSON-keha, mis vastab
   skeemile `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) — tipptaseme `feed:
"omniroute-radar"`, `schemaVersion: 2`, `version`, `tier`, `providers`, `models`,
   `quirks` ja `totals`. Järgige päist `x-omniroute-radar-schema: 2`; üleminekuühilduv server
   peaks ilma selleta päringute korral vaikimisi tagastama eraldi allkirjastatud v1 artefakti.
2. Allkirjastage vastuse täpsed baidid Ed25519 võtmekomplektiga ja tagastage base64-vormingus
   allkiri vastuse päises `x-omniroute-feed-signature`.
3. Seadistage `RADAR_FEED_URL` uuele baas-URL-ile ja `RADAR_FEED_PUBKEY` vastavale
   avalikule võtmele (base64-DER SPKI või PEM) — vt
   [keskkonnamuutujate viidet](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Kui Radari vaated on lubatud, lubage funktsioon päringuga `POST /api/radar/settings` (`{ optIn: true }`).

Muid koodimuudatusi pole vaja — `verifyFeedBytes()` kasutab ülekirjutust automaatselt
(`getFeedPublicKeys()` failis `src/lib/radar/pinnedKeys.ts`) ning versioonide võrdlus,
skeemi valideerimine ja ühendamisreeglid rakenduvad ise majutatud voole identselt.

Viitelinkide (vt ülal [viitelinke (tasuta krediit)](#referral-links-free-credits)) puhul on
tegemist eraldi valikulise artefaktiga: ainult `/v1/catalog/latest` teenindav hargnemisprojekt
töötab endiselt täielikult — `syncRadarReferrals()` taandub väärtusele `{ status: "error" }`,
kui `/v1/referrals/latest` tagastab oleku `404`, ning vahemälu jääb lihtsalt tühjaks, mistõttu
`GET /api/radar/referrals` tagastab jätkuvalt `{ fixed: [], campaigns: [], tier: null }`,
selle asemel et ülejäänud leht nurjuks. Viitelinkide pakkumiseks teenindage ka
`GET /v1/referrals/latest`, mis vastab skeemile `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`), ja allkirjastage see sama Ed25519 võtmekomplektiga
nagu kataloogivoog.

Kampaaniad kasutavad valikulist artefakti `GET /v1/promotions/latest`. Teenindage kuju, mida
aktsepteerib `parseRadarPromotionsFeed()` failis `src/lib/radar/promotionsSchema.ts`.
Seadistage vastuse päiseks `x-omniroute-feed-tier` väärtus `live` ja allkirjastage täpsed baidid
sama võtmega.

Intel on samal viisil valikuline. Ise majutaja saab teenindada `GET /v1/intel/latest`, kasutades
skeemi `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`), ja allkirjastada täpsed baidid
ühise Ed25519 võtmega. Selle lõpp-punkti vastus `404` tühjendab kohaliku Inteli vahemälu.

---

## Seotud dokumentatsioon

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — veavastuste muster, mida `/api/radar/*` marsruudid järgivad.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` viide.
