# Radar Free-Model Catalog (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Pinagmumulan ng katotohanan:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Hangganan ng ebidensya para sa naka-host na serbisyo:** ang mga panuntunan sa panig ng server na inilalarawan dito ay sinuri noong
> 2026-09-01 laban sa sadyang pribadong Radar server sa eksaktong rebisyon
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Ang implementasyong iyon ay hindi ipinamamahagi sa
> OSS repository na ito; ang availability na naka-host ay nananatiling hiwalay na estadong operasyonal.

Ang Radar ay isang **opsyonal na add-on** na naglalagay ng pirmado at bagong-curate na katalogo ng mga libreng modelo
sa ibabaw ng baseline ng release (`FREE_MODEL_BUDGETS` sa
`open-sse/config/freeModelCatalog.data.ts`). Umiiral ito dahil mas mabilis magbago ang kalagayan ng libreng tier
kaysa sa dalas ng mga release — nagdaragdag, nagpapaliit, o nagwawakas ang mga provider ng mga libreng quota sa pagitan ng
mga release, at mare-refresh lamang ang baseline na katalogo kapag may inilabas na bagong bersyon.

Makukuha ang katalogo ng release nang walang GitHub star. Nire-refresh ng Radar ang mga limitasyon at
status sa oras ng pagbasa at maaaring magdagdag ng mga bagong tuklas na modelo sa pagitan ng mga release. Maaaring itago at
ibalik ng mga operator ang mga modelo nang lokal. Tingnan ang [Mga panuntunan sa pagsasama ng overlay sa oras ng pagbasa](#read-time-overlay-merge-rules).

---

## Katayuan ng paghahatid

| Lugar                | Gawi ng client                                                                                                                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Naka-sign na catalog | Ipinapakita ng `RADAR_ENABLED` ang Radar. Ang pag-opt-in ay nagsisimula ng mga download sa panig ng server na may pag-verify ng Ed25519, lokal na pag-cache, at mga override sa modelo sa oras ng pagbasa. |
| Mga referral link    | Nagbibigay ang hiwalay na naka-sign na feed ng mga nakapirming link at campaign ayon sa sarili nitong iskedyul ng pag-refresh.                                                                             |
| Mga promosyon        | Nagbibigay ang naka-sign na feed ng pahina ng Promotions. Ipinapakita ng mga card ang halaga, mga kondisyon, mga petsa, at status ng pag-verify.                                                           |
| Intel                | Nagbibigay ang hiwalay na naka-sign na feed ng mga ranking, pagiging bago ng catalog, at galaw ng catalog. Nagli-link ang pahina ng Radar sa Intel kapag available ang isang cache.                        |
| CLI                  | Ginagamit ng mga command na `omniroute radar status` at `omniroute radar sync` ang lokal na API.                                                                                                           |

---

## Reader ng pampublikong anunsyo

Hiwalay ang generic na reader ng anunsyo sa feature flag ng Radar. Kinukuha ng dashboard Home at
Changelog viewer ang pampublikong `news.json` ng repository sa pamamagitan ng simpleng
`GET` sa `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Wala silang ipinapadalang setting ng
Radar, prompt, configuration ng provider, record ng paggamit, o lokal na estado ng pag-dismiss.

Ginagamit ng `news.json` ang saradong v2 schema na ipinapatupad ng `parseNewsPayload()`:

- `schemaVersion: 2` at isang koleksyong `items[]` na may limitasyon;
- matatag at natatanging mga value ng announcement na `id`;
- tahasang mga field na `active` at `publishedAt` na ISO;
- kinakailangang kopyang Ingles na may opsyonal na naka-localize na kopya;
- mga opsyonal na link na HTTPS, walang kinakailangang credential, at isang icon na nasa allowlist;
- pagpili na inuuna ang pinakabagong aktibo, locale fallback sa Ingles, at lokal na pag-dismiss ayon sa bawat ID.

Pansamantalang tinatanggap ng parser ang dating singular na hugis na `{ active, title, message, ... }` upang
makapag-migrate ang mga lumang fork nang hindi nasisira ang Changelog view. Walang epekto ang mga
invalid na feed. Ipinapadala ang launch entry ng Radar na may `active: false`; ang pagpapalit nito sa
`true` ay hiwalay na post-merge, post-deploy na release action at hindi binabago ang `RADAR_ENABLED`
o ang hiwalay na opt-in para sa pag-sync ng feed.

### Severity at pag-expire (v3, opt-in)

Kapag naka-on ang feature flag na `ANNOUNCEMENT_SEVERITY_ENABLED` (default na naka-off), nauunawaan din
ng reader ang v3 na representasyon ng parehong channel, na inilalathala sa
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` sa `src/shared/utils/releaseNotes.ts`). Kapag naka-off
ang flag, `news.json` lamang ang binabasa ng dashboard, eksaktong gaya ng nasa itaas, at hindi nito
kailanman hinihiling ang v3 file.

Bine-validate ng `parseSeverityNewsPayload()` ang saradong v3 schema:

- `schemaVersion: 3`, ang parehong mga field ng item gaya ng v2, dagdag ang kinakailangang `severity` na
  `info`, `warning` o `critical` at isang opsyonal na `expiresAt` (ISO date-time, pagkatapos ng
  `publishedAt`);
- kailangang may `expiresAt` ang isang `critical` na entry; walang blocking modal, at ang critical na
  entry ay isang naka-highlight at maaaring i-dismiss na banner;
- ang parehong mga limitasyon gaya ng v2: natatanging mga id, mga link na HTTPS na walang kinakailangang
  credential, icon na nasa allowlist, at kinakailangang kopyang Ingles.

Mga panuntunan sa pagbasa (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- ang v3 request ay isang `GET` na walang credential, na may limitasyon sa laki na 64 KiB at limitasyon
  sa oras na 5 s;
- awtoritatibo ang isang valid na v3 feed, kahit walang laman ito, kaya hindi ibinabalik ng isang
  retraction na inilathala sa v3 ang isang entry mula sa v2; ang hindi available, sobra sa laki o
  invalid na v3 file ay gumagamit ng fallback na `news.json`;
- pinananatili ng v2 at ng dating singular na hugis ang kanilang pag-uugali at binabasa bilang `info`;
- nakikita ang isang entry habang `publishedAt <= now < expiresAt`; muling sinusuri ng dashboard sa
  susunod na instant ng pag-publish o pag-expire (`nextNewsTransitionMs()`), kaya umaalis ang isang
  anunsyong may limitasyon sa oras sa bukas na page nang walang reload o bagong request;
- isang anunsyo ang ipinapakita ng Home, niraranggo ayon sa severity at pagkatapos ay ayon sa petsa,
  habang nilalaktawan ang mga na-dismiss na id (nanatiling ayon sa bawat id ang pag-dismiss); pinananatili
  ng tab na Changelog news ang pagkakasunod-sunod ayon sa petsa at ipinapangalan ang severity ng bawat
  entry.

Dapat panatilihin ng v3 file ang parehong mga id at estado ng activation gaya ng `news.json` (nananatiling
`active: false` ang mga entry ng Radar); itinatakda ito ng
`tests/unit/news-feed-contract.test.ts`.

---

<a id="flag-radar_enabled-default-off"></a>

## Flag: `RADAR_ENABLED` (naka-on bilang default ang mga screen; opt-in ang sync)

Ipinapakita ng feature flag na `RADAR_ENABLED` ang mga screen ng Radar bilang default
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, kategoryang `policies`,
`defaultValue: "true"`). Nangangailangan ng hiwalay na pahintulot ang pag-download ng mga feed.

**Kapag tahasang naka-off ang flag:**

- Nagbabalik ng `404` ang mga pagbasa at pagsulat sa Radar API bago ang authentication, kabilang ang mga local model-state endpoint.
- Nire-render ng catalog, mga combo, alok, at mga pahina ng Intel ng Radar ang `notFound()`. Nagpapakita ang guided setup ng mensaheng nagsasaad na naka-disable ang flag kapag sinusubukan nitong mag-load ng provider.
- Ibinabalik ng `getRadarCatalog()` (`src/lib/radar/index.ts`) ang baseline nang walang anumang pagbabago — parehong bilang ng mga entry, parehong mga value, at bawat entry ay may tag na `origin: "baseline"` — at hindi kailanman binabasa ang feed cache.
- Ibinabalik ng bawat sync module ang `{ status: "disabled" }` bago makipag-ugnayan sa feed service.

---

## Ang pag-sync ng data ay HIWALAY na kailangang i-opt in — ang pangako sa privacy

Naka-store ang pag-opt in sa pag-sync sa `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migration `136_radar_cache_settings.sql`). Sinusuri ng `syncRadar()` ang flag at pahintulot
bago makipag-ugnayan sa feed service:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Bago ang pag-opt in, nananatiling idle ang scheduler, ang catalog ay naghahatid ng release baseline,
at hindi inilalabas ng mga feed reader ang naka-cache na data at metadata.

Kapag naka-on ang flag at pag-opt in, dina-download ng server-side sync ang mga na-publish na Radar feed
gamit ang HTTPS. Ginagamit ng catalog request ang `x-omniroute-radar-schema: 2`. Maaaring
mag-publish ang mga self-hoster ng hiwalay na nilagdaang v1 artifact para sa mga client na hindi nagsasama ng schema header.

Nakikita ng feed service ang source IP. Kung pahihintulutan mo ang [pag-unlock ng Star](#star-unlock),
ipinapadala ng OmniRoute ang GitHub token sa Radar para lamang i-verify ang star. Ipinapadala nito ang
nakaimbak na pass, na naglalaman ng iyong GitHub user ID at login, sa bawat pag-sync ng catalog,
promotions, offers, o Intel. Walang pass na ipinapadala sa mga request para sa health at referrals.

Hindi kailanman ipinapadala ng Radar sync ang mga prompt, response, conversation, credential ng provider,
model traffic, uptime, latency, o lokal na configuration ng provider. Bine-verify ng OmniRoute ang bawat
feed response bago i-cache ang payload nito. Tingnan ang [modelo ng seguridad](#security-model).

Sinusuri ng scheduler ang catalog, mga legacy offer, at Intel nang humigit-kumulang isang beses bawat araw. Para sa mga
feed na ito, maaaring i-renew ng tumutugmang bersyon ang `fetchedAt` nang hindi pinapalitan ang naka-cache na payload.
May anim na oras na freshness window ang mga referral at promotion. Maaari ring mag-refresh ang mga referral kapag binasa.
Kapag pinatay ang sync, binubura ang mga naka-sign na feed cache, ang star pass, at ang GitHub token.
Pinapanatili ang mga lokal na override ng modelo.

---

## Mga panuntunan sa pag-access at kaligtasan na ipinapakita bago ang pag-opt in

Ipinapakita ng hindi aktibong dashboard ang mga panuntunan sa pag-access at privacy ng sync bago ang
button ng pag-opt in. Tingnan ang [Pag-unlock ng bituin](#star-unlock) para sa mga panuntunan sa pag-access ng feed server.
Nag-e-expire ang mga promosyon na may petsa ng pagtatapos sa oras na nakasaad sa feed.

---

## End-to-end na activation at may gabay na setup

1. Buksan ang `/dashboard/radar` at piliin ang **Panatilihing napapanahon ang catalog**, o tanggapin ang
   mga live update sa `/dashboard/free-tiers`. Parehong sine-save ng mga pagkilos ang pahintulot gamit ang
   `POST /api/radar/settings` at `{ optIn: true }`.
2. Hayaang i-sync ng page ang catalog o piliin ang **I-sync ngayon**, pagkatapos ay kumpirmahin ang ipinapakitang
   bersyon at oras ng pag-fetch. Ipinapakita ng isang authenticated na `GET /api/radar/status` ang opt-in
   at estado ng cache para sa bawat feed. Maaaring i-refresh ng `POST /api/radar/sync-all` ang lahat ng feed.
3. Buksan ang `/dashboard/radar/setup?provider=<provider>` at sundin ang gabay sa setup ng provider. I-save ang iyong koneksyon sa dashboard ng Mga Provider, bumalik sa Radar, at piliin ang **Subukan ang koneksyon**.
4. Buksan ang `/dashboard/radar/combos` kapag aktibo na ang mga compatible na koneksyon ng provider.
   Suriin ang iminungkahing pamilya at gumawa ng combo.
5. I-reload ang Radar at ang setup page upang kumpirmahing nananatili ang opt-in, naka-cache na catalog, at
   koneksyon ng provider.

## Pribadong link sa admin panel

Ang `RADAR_ADMIN_URL` ay opsyonal na nagdaragdag ng **Radar Admin ↗** kaagad pagkatapos ng item na Radar na nakikita ng user sa seksyong Costs ng sidebar. Sadyang wala itong default: kapag hindi nakatakda o hindi wasto ang variable, walang admin item at pribadong URL sa static sidebar, command palette, at screen ng pag-customize ng sidebar.

Niresolba ang value sa server-side at ipinapasa lamang sa pamamagitan ng response ng `GET /api/settings` sa isang awtentikadong dashboard session, o sa pinagkakatiwalaang loopback owner habang nagsasagawa ng lokal na bootstrap na walang login. Hindi ito natatanggap ng CLI, internal-service, at manage-scope API-key authentication. Muling vine-validate ng browser ang response bago buuin ang external link, na nagbubukas gamit ang `noopener noreferrer`.

Gumamit ng HTTPS tunnel/tailnet URL na walang credential. Tinatanggap lamang ang plain HTTP para sa loopback SSH forward gaya ng `http://127.0.0.1:9351`; fail closed ang iba pang scheme, mga credential na naka-embed, mga malformed na URL, at remote HTTP destination, kaya nananatiling hindi aktibo ang navigation.

---

## Modelo ng seguridad

### Ed25519 na lagda sa mga eksaktong byte

Ang feed payload ay nilagdaan gamit ang Ed25519. bini-verify ng `verifyFeedBytes()` (`src/lib/radar/verify.ts`) ang lagda sa ibabaw ng** eksaktong tugon byte** natanggap sa wire — ang payload ay hindi kailanman muling na-serialize bago ang pag-verify, kaya ang isang byte-for-byte na muling pag-encode ay hindi maaaring tahimik na mapawalang-bisa o ma-bypass ang signature check. Ang pagkabigo sa pag-verify (`invalid_signature`) ay nag-aabort sa pag-sync bago ma-parse o ma-cache ang payload.

### Naka-pin na pampublikong key + rotation

Ang pag-verify ng mga pampublikong key ay naka-pin sa `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). Nauuna ang susi na pinipirmahan ngayon, at naka-pin na ang isang offline na reserbang key pagkatapos nito, kaya ang pag-ikot ay hindi naghihintay ng paglabas ng kliyente. Ang isang feed ay nagbe-verify kapag ang anumang naka-pin na key ay tumatanggap ng lagda nito. Sa pag-ikot, ang bagong signing key ay lilipat sa harap at ang luma ay mananatili hanggang sa bawat naka-cache na feed ay muling nilagdaan. Pinapalitan `RADAR_FEED_PUBKEY` ang buong hanay, kaya hindi namamana ng tinidor ang susi ng reserba.

### Ino-override ang fork-friendly na env

Hinahayaan ng dalawang env vars ang mga fork at self-hoster na ituro ang kliyente sa kanilang sariling feed sa halip na ang default OmniRoute service — tingnan [ang Paano mag-self-host ng feed](#how-to-self-host-a-feed) sa ibaba:

| Var                 | Layunin                                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `RADAR_FEED_URL`    | Ino-override ang feed base URL (default `https://radar.omniroute.online`).                                                     |
| `RADAR_FEED_PUBKEY` | Ino-override ang naka-pin na pampublikong key (base64-DER SPKI o PEM), pinapalitan ang built-in na array ng solong key na ito. |

### Bersyon palapag

Inihahambing `syncRadar()` ang nilagdaang `version` ng isang na-download na catalog sa naka-cache na bersyon. Binabasa `compareVersions()` `YYYY.MM.DD.n` ng isang numeric na bahagi sa isang pagkakataon. Pinapalitan ng mas mataas na bersyon ang cache. Ang isang mas luma o katumbas na bersyon ay nagbabalik `{ status: "stale" }` at mananatili ang naka-cache na kargamento. Pinipigilan nito ang isang nakompromiso o na-misconfigure na feed endpoint mula sa pag-roll ng isang kliyente pabalik sa isang mas lumang payload. Nagre-renew pa rin ng `fetchedAt` ang isang pantay na bersyon na inihatid na may parehong tier.

Pinapalitan ng dalawang kaso ng compatibility ang cache sa o sa ibaba ng sahig:

- Pinapalitan ng catalog na nagsilbing `community` ang naka-cache `live` catalog, kahit na mas luma ang bersyon nito.
- Pinapalitan ng isang schema v2 catalog ang isang naka-cache na schema v1 catalog na may parehong bersyon at naihatid na tier.

### Dalawang petsa, at kung bakit pareho iningatan

Ang isang naka-cache na feed ay nagdadala ng dalawang natatanging petsa, at ang nakakalito sa kanila ay ang buong punto ng pagpapanatiling pareho:

| Patlang       | Nanggaling sa                | Mga sagot                                                   |
| ------------- | ---------------------------- | ----------------------------------------------------------- |
| `generatedAt` | ang nilagdaang feed body     | ilang taon ang** datos** ay                                 |
| `fetchedAt`   | orasan ng pag-install na ito | kapag ang huling pag-install na ito ay nakumpirma ang cache |

Ang isang feed na kinunan ilang minuto na ang nakalipas ay maaaring magdala ng mga linggong gulang na mga numero, kaya `fetchedAt` lamang ay hindi makapagsasabi sa isang operator kung ang overlay ay mas bago kaysa sa baseline na kinalalagyan nito. Parehong pinananatili sa `radar_feed_cache`, ibinalik ng `getRadarCatalog().meta`, at iniulat nang hiwalay ng `GET /api/radar/status`. Ang isang row na naka-cache bago umiral ang `generated_at` column (migration 163) ay bumabasa pabalik habang `null` — unknown ay nananatiling hindi alam sa halip na humiram ng oras ng pagkuha. `radar_referrals_cache` ay nagpapanatili ng sarili nitong `generated_at` mula noong migration 142.

Ang bersyon sa itaas ay naghahambing ng `version`, hindi alinman sa petsa.

Ipinapakita ng dashboard ang `Last fetched`. Ang mga alok at Intel cache ay nag-iimbak lamang ng `fetchedAt`, kaya ang kanilang mga entry sa `GET /api/radar/status` ay tinanggal `generatedAt`.

### Pagpapatunay ng schema

Ang mga na-download na byte ay na-parse at napatunayan laban sa `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, isang Zod schema)** pagkatapos** pagpapatunay ng lagda. Ang isang schema mismatch ay nagbabalik `{ status: "invalid_schema" }` at ang cache ay naiwang hindi nagalaw. Ang naka-cache na payload ay defensively muling pinapatunayan sa bawat read (`getRadarCatalog()`) — isang sira o hand-edited na cache row ay bumabalik sa baseline sa halip na ihatid.

### Cap ng laki ng tugon (10 MB)

ipinapatupad ni `syncRadar()` a** 10 MB hard cap** sa katawan ng pagtugon sa feed — ang nilagdaang feed ay isang KB-scale JSON na dokumento, kaya ang anumang lampas dito ay tumuturo sa isang maling pagkaka-configure o pagalit na `RADAR_FEED_URL` (o isang upstream na naghahain ng basura), hindi isang lehitimong catalog. Ang pagpapatupad ay dalawang-layered:

1. Ang isang `Content-Length` preflight check ay lumalaktaw sa pagbabasa ng kabuuan kapag ang header ay nagdeklara na ng isang halaga sa ibabaw ng cap.
2. Ang isang running-total check habang binabasa ang body ay nagpapatupad ng cap kahit na wala ang `Content-Length` o pinaliit ang tunay na laki — ang header ay hindi kailanman pinagkakatiwalaan sa sarili nitong. Ang pagsasama-sama ng mga naipon na chunks ay nagpapanatili ng eksaktong mga byte na kailangan para sa Ed25519 signature check pagkatapos.

Ang paglampas sa cap ay nagbabalik `{ status: "too_large" }` at iniiwan ang cache na hindi nagalaw, na sumusunod sa parehong hindi mapanirang pattern tulad ng bawat iba pang pagkabigo sa pag-sync (`invalid_signature`, `invalid_schema`, `stale`).

---

## Kontrata sa pagho-host at feed

Ang opisyal na host ng Radar ay isang static na site. Naglalathala ito ng mga nilagdaang JSON file at walang desisyon sa bawat kahilingan tungkol sa kanilang nilalaman. Bine-verify OmniRoute ang lagda ng Ed25519 sa mga eksaktong byte ng tugon bago ito mag-parse o mag-cache ng feed. Tingnan [ang modelo ng Seguridad](#security-model).

Sinasagot ng feed host ang mga kahilingang ito. Catalog lang ang kailangan.

| Kahilingan                  | Ang nababasa OmniRoute                                                        |
| --------------------------- | ----------------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Ang nilagdaang free-model catalog.                                            |
| `GET /v1/referrals/latest`  | Ang nilagdaang mga link ng referral na feed.                                  |
| `GET /v1/promotions/latest` | Ang nilagdaang feed ng mga promosyon.                                         |
| `GET /v1/offers/latest`     | Nag-aalok ng feed ang nilagdaang legacy.                                      |
| `GET /v1/intel/latest`      | Ang nilagdaang Intel feed.                                                    |
| `GET /health`               | Ang katayuan ng star gate sa `starGate`. Ang tugon na ito ay hindi nilagdaan. |

Gumagamit ang kontrata ng tatlong header.

| Header                       | Direksyon              | Kontrata                                                                                                        |
| ---------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Tugon                  | Base64 Ed25519 na lagda ng eksaktong body byte, sa bawat nilagdaang feed.                                       |
| `x-omniroute-feed-tier`      | Tugon                  | Label ng pagiging tugma. Tingnan [ang Mga Tier](#tiers-community-and-live).                                     |
| `x-omniroute-radar-schema`   | Kahilingan sa katalogo | Nagpapadala OmniRoute `2`. Ang opisyal na host ay naghahatid ng parehong schema v2 file na mayroon o wala nito. |

### Mga bersyon at ritmo ng publikasyon

Kinukuha ng opisyal na publisher ang catalog `version` mula sa UTC minuto ng publikasyon. Ang format ay `YYYY.MM.DD.n`, kung saan `n` ay 100 kasama ang mga minutong lumipas mula noong hatinggabi UTC. Ang susunod na minuto ay nagbibigay ng mas mataas na bersyon, kaya ang bawat publikasyon ay pumasa sa [bersyon na palapag](#version-floor) kahit na ang data ng catalog ay hindi nagbago. Ang opisyal na host ay naglalathala ng hindi bababa sa isang beses sa isang araw.

Pagkatapos mag-opt-in, tinitingnan OmniRoute ang edad ng mga cache nito bawat oras. Dina-download nito ang catalog, mga legacy na alok at Intel muli pagkatapos ng 24 na oras. Ang mga referral at promosyon ay may anim na oras na palugit.

### Additive catalog fields

`totals.rowSum`, `totals.socialGatedTokensPerMonth` at `priceReference` ay mga opsyonal na karagdagan sa catalog. Kung ang isa sa kanila ay nabigo sa pagpapatunay, ituturing ito ng kliyente bilang wala at tinatanggap pa rin ang feed. `priceReference` ay isang bagay na may dalawang positibong numero, `yearlyUsd` at `lifetimeUsd`, at isang `checkedAt` na petsa sa `YYYY-MM-DD` na format.

### Mga row na may gate

Nagbibigay ang opisyal na publisher ng row ng catalog na naglilista `gates` a `budget.kind` ng `rate_only`, na walang buwanang alokasyon. Kapag nalaman ang gated quota, hiwalay na dinadala ito ng row sa `gatedTokensPerMonth`, na may opsyonal na `gatedPoolId`. Ginagamit lang OmniRoute ang halagang iyon kapag ang row ay may gate maliban sa `new-accounts-only`.

---

## Mga Tier: `community` at `live`

Ang static na host ay nagpa-publish ng isang nilagdaang file sa bawat feed. Ang bawat kliyente na maaaring kumuha ng feed ay tumatanggap ng parehong nilalaman. Ang tier ay isang label ng compatibility. Nagpapadala ang host ng `community` kasama ang catalog at mga referral, at `live` na may mga promosyon, legacy na alok at Intel. Tinatanggap pa rin ng schema ng catalog ang parehong mga halaga.

Sa aktibong pagpapatupad ng bituin, ang isang kahilingan sa isang star-gated na feed ay nangangailangan ng isang wastong pass. Kung tatanggihan ng serbisyo ang kahilingan para sa kawalan ng wastong pass, maaaring ibalik ng sync `star_required` at panatilihin ang kasalukuyang cache.

### Paano binabasa OmniRoute ang inihain na tier

Ang inihain na tier ay mula sa `x-omniroute-feed-tier` response header. Sa opisyal na host, ang naka-sign na catalog body ay nagsasabing `live` at ang header ay nagsasabing `community`. pinagkakatiwalaan ng OmniRoute ang header.

Para sa catalog at mga referral, tumatanggap ang `parseServedTierHeader()` `community` o `live`. Kung nawawala o di-wasto ang header, ginagamit ng catalog reader ang `tier` field ng nilagdaang katawan at gumagamit ng `community` ang referral reader. Ini-cache ng OmniRoute ang nalutas na halaga at ipinapakita ito sa dashboard.

Ang mga promosyon ay nangangailangan `live` sa header at ibalik `wrong_tier` para sa anumang iba pang halaga. Mga legacy na alok at hindi binabasa ng Intel ang header. Nag-iimbak sila `live` kapag tinanggap nila ang nilagdaang feed.

---

## Pag-unlock ng Star

Iniuulat ng feed na `GET /health` ang `starGate` na may `mode` (`off` o `enforce`) at
`enforceAfter` (isang timestamp o `null`). Kasalukuyang `off` ang gate. Nagbabago
lamang ang access kapag itinakda ng feed server ang `mode` sa `enforce` at
naabot na ang anumang timestamp ng `enforceAfter`. Kapag itinakda ang
`enforceAfter` sa `null`, magsisimula agad ang enforcement.

Kapag nagsimula na ang enforcement, kailangan ng star sa [OmniRoute GitHub repository](https://github.com/cheaper-inference/OmniRoute) para sa mga live catalog update, promotion, offer, at Intel. Bukas nang walang star ang mga pampublikong page, kabuuan at pamamaraan ng catalog, referral, at kalusugan ng feed. Mananatiling available ang release catalog. Ginagamit ng routing,
`/v1/models`, at `auto` ang release catalog.

### Pahintulutan at i-verify

1. Piliin ang **Unlock with GitHub** sa dashboard ng Radar o Free Tiers kapag lumitaw ang
   unlock card. Sa terminal, patakbuhin ang `omniroute radar star`.
2. Ilagay ang ipinakitang code sa [github.com/login/device](https://github.com/login/device)
   at pahintulutan ang device. Walang hinihinging OAuth scope ang GitHub device flow.
3. Ipinapadala ng OmniRoute ang token sa Radar feed server. Sinusuri ng Radar ang iyong star
   at nagbabalik ng nilagdaang pass. Inuulit ng dashboard ang sync kapag matagumpay ang
   pagsusuri at naka-enable ang sync. Kung hindi mahanap ng Radar ang star, lagyan ng star ang
   repository at piliin ang **Check again**, o gamitin ang `--recheck` para muling gamitin ang
   nakaimbak na token.

Tumatawag ang OmniRoute sa `POST https://github.com/login/device/code` para humiling ng code at
sa `POST https://github.com/login/oauth/access_token` para i-poll ang token. Pinangangasiwaan
ng Radar ang pagsusuri sa star ng repository sa feed server nito. Habang nagsi-sync, sinusubukan
ng OmniRoute na mag-renew ng pass kapag malapit na itong mag-expire o kapag iniulat ng feed na
nag-expire na ito.

### Imbakan at pag-aalis

Iniimbak ng OmniRoute ang pass, GitHub token, login, at pag-expire ng pass sa lokal na
SQLite `radar_settings` table. Ine-encrypt nito ang pass at token habang naka-store kapag
naka-configure ang `STORAGE_ENCRYPTION_KEY`. Kung wala ang key na iyon, iniimbak ang mga ito bilang
plain text. Hindi nagpe-persist ang feed server ng token o pass.

Para alisin ang authorization, patakbuhin ang `omniroute radar star --forget`, o magpadala ng
authenticated na `DELETE /api/radar/star` sa dashboard. Parehong nililinis ng mga ito ang nakaimbak
na pass at token, pati ang login at pag-expire ng pass. Nililinis din ang mga ito kapag pinatay ang
Radar sync.

### Mga opsyon ng CLI

| Opsyon      | Gawi                                                                 |
| ----------- | -------------------------------------------------------------------- |
| `--status`  | Ipakita ang kasalukuyang status ng unlock.                           |
| `--forget`  | I-clear ang lokal na authorization.                                  |
| `--recheck` | I-verify muli ang star gamit ang nakaimbak na token.                 |
| `--json`    | Isulat ang resulta bilang JSON. Ipadala ang device prompt sa stderr. |

Gumamit ng isa sa `--status`, `--forget`, o `--recheck` sa bawat invocation. Maaaring
pagsamahin ang `--json` sa alinman sa mga ito.

### Mga lokal na route ng dashboard

Nangangailangan ang mga route na ito ng authentication at naka-enable na `RADAR_ENABLED` flag.

| Paraan   | Route                     | Gawi                                                      |
| -------- | ------------------------- | --------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Simulan ang device authorization at ibalik ang user code. |
| `POST`   | `/api/radar/star/poll`    | I-poll ang authorization at i-verify ang star.            |
| `POST`   | `/api/radar/star/recheck` | I-verify ang star gamit ang naka-save na token.           |
| `DELETE` | `/api/radar/star`         | I-clear ang naka-save na authorization.                   |

---

## Mga panuntunan sa pagsasanib ng overlay sa oras ng pagbasa

Ang `applyFeed()` (`src/lib/radar/applyFeed.ts`) ay nagsasanib ng naka-cache na feed **sa ibabaw ng**
static baseline **sa oras ng pagbasa**, sa loob ng `getRadarCatalog()`. Hindi kailanman binabago ang baseline array
(`FREE_MODEL_BUDGETS`) — isang `MergedEntry[]` ang bagong kinukuwenta sa bawat tawag.

Apat na panuntunan, ayon sa pagkakasunod ng precedence:

1. **Hindi kailanman ino-overwrite ng feed ang isang lokal na override.** Sa bawat field: kung na-customize ng operator
   ang isang field sa isang entry (mapang `localOverrides`, na naka-key sa `provider:modelId`),
   nilalaktawan ang value ng feed para sa partikular na field na iyon — mananaig ang value ng operator.
2. **Ang `enabled: false` ay nagdi-disable sa entry, kasama ang pinagmulan nito.** Ang isang feed entry na nag-o-off
   sa isang entry ay nagse-set ng `enabled: false` at `disabledBy: "radar"` sa merged result,
   para maipaliwanag ng UI _kung bakit_ naging disabled ang isang entry na dating available.
3. **Nananatiling buo ang entry na idinagdag ng user at wala sa feed.** Ang mga entry na nasa baseline lamang
   (o lokal na idinagdag) at walang katumbas na feed entry ay ipinapasa nang walang pagbabago.
4. **Hindi kailanman muling binubuhay ang isang entry na may tombstone.** Kung tahasang dinelete ng operator ang isang
   entry (set na `tombstones`), hindi ito ibinabalik ng feed kapag muling idinagdag nito ang `provider:modelId` sa susunod
   na bersyon.

Naka-persist ang mga nae-edit na field at tombstone sa
`radar_local_model_state` (migration `153_radar_local_model_state.sql`). Kino-convert ng public DB
adapter (`src/lib/db/radar.ts`) ang mga row na iyon sa mapang `localOverrides` at set na `tombstones`
na ginagamit ng `applyFeed()`; nilo-load ng production na `getRadarCatalog()` ang state na iyon
matapos makalusot ang flag, cache, at schema gates. Tanging `displayName` at `enabled` ang maaaring
i-edit ng operator. Hindi maisusulat sa pamamagitan ng surface na ito ang provider/model identity, feed
provenance, quota, capabilities, ToS, at setup data.

Inilalantad ng dashboard ang apat na lokal na aksyon:

- **Edit** binabago ang lokal na display name at enabled state.
- **Reset local changes** nililinis ang dalawang nae-edit na field nang hindi binabago ang tombstone.
- **Hide** lumilikha ng tombstone, kaya hindi na muling magagawa ng mga susunod na update ng feed ang row.
- **Restore** inaalis ang tombstone; mananatiling may bisa ang anumang hiwalay na naka-save na override.

Nananatiling safety exception ang isang feed na `enabled: false`: mananaig ito laban sa lumang lokal na
`enabled: true`, mananatiling disabled ang merged entry, at itinatala ang `disabledBy: "radar"`.

Gumagamit ang mga publication ng catalog ng `schemaVersion: 2`. Ang `contextWindow` at bawat isa sa `tools`, `vision`, at
`thinking` ay hiwa-hiwalay na `number | null` / `boolean | null`: nangangahulugang hindi alam ang `null`, habang
nangangahulugang tahasang sinasabi ng isang opisyal na source ng provider na nakumpirma ng D16 na wala ang capability ang
`false`. Hindi direktang ipinopromote sa feed facts ang mga internal na OmniRoute registry/model-spec flag. Tumatanggap pa rin ang
client ng mga v1 snapshot; dahil ginagamit ng lumang builder ang `false` bilang placeholder para sa kawalan, nino-normalize ang
v1 `false` bilang hindi alam habang nananatiling factual ang v1 `true`. Ang mga hindi kilalang schema version ay fail closed at
mananatiling available ang huling valid na cache. Kailangang may `metadataEvidenceUrls[]` na HTTPS at walang credential ang bawat
v2 model na may non-null na context/capability; kung wala, mabibigo ang schema validation at hindi mapapalitan ang cache.
Ipinapakita ng catalog table ang lahat ng tatlong state bilang `✓`, `✕`, at `?`.

### Mga guided combo at access sa MCP

Nananatili ang mga nakumpirmang value ng `familyId` sa read-time overlay at ginagamit ng purong
module na `buildRadarComboSuggestions()` (`src/lib/radar/comboSuggestions.ts`). Iminumungkahi lamang ang isang family
kapag may hindi bababa sa dalawang magkakaibang provider na may mga aktibong koneksyon at naglalantad ng eksaktong curated model
ID. Fail closed ang mga disabled na modelo, hindi aktibong provider, nawawalang model ID, singleton family, at hindi tiyak na
mga tugma ng alias/prefix. Ginagamit ng mga mungkahi ang umiiral na estratehiyang `priority`, na inuuna ang pinakamalaking
paulit-ulit na buwanang budget; ginagawa lamang ng UI ang mga ito sa pamamagitan ng `POST /api/combos`.

Nasa `/dashboard/radar/combos` ang guided UI. Binabasa lamang nito ang mga lokal na endpoint na
`GET /api/radar/catalog` at `GET /api/combos/builder/options`. Hindi ito nagti-trigger ng Radar sync,
nagbabasa ng mga credential ng provider, o direktang nagsusulat sa combo database.

Mababasa ng mga MCP client ang parehong lokal na projection gamit ang `omniroute_radar_catalog` (`read:radar`). Ang
opsyonal na mga filter na `provider`, `familyId`, at `enabledOnly` ay sinusuri pagkatapos ng isang lokal na
pagbasa sa `GET /api/radar/catalog`. Kasama sa closed output nito ang metadata ng catalog pati ang provider/model,
display name, `familyId`, quota, capabilities, enabled state, origin, at `disabledBy`; hindi kailanman ibinabalik ang mga
setup URL, hakbang, koneksyon, e-mail address, key, at referral data. Read-only ang tool na ito at hindi kailanman tumatawag sa
`/api/radar/sync`.
Kapag mas luma ang naka-cache na feed kaysa sa naka-install na catalog, `meta.olderThanRelease` ay `true` at
ibinabalik ng tool ang mga modelo mula sa naka-install na catalog na may inilapat na mga lokal na override at tombstone.

### Mga marker ng pinagmulan

May field na `origin` ang bawat merged entry na ipinapakita ng UI bilang badge:

- `"baseline"` — hindi ginalaw mula sa static release catalog.
- `"radar"` — isa o higit pang field ang ni-refresh ng feed.
- `"local"` — may kahit isang lokal na override ang operator sa entry na ito (palaging mananaig ang mga lokal na
  override laban sa feed ayon sa panuntunan 1, anuman ang sinasabi ng feed).

---

## Mga lokal na surface — hindi kailanman proxy ng feed

Ang mga sumusunod na pamilya ng lokal na ruta ng Radar ang nagbibigay ng UI sa ilalim ng `src/app/api/radar/`:

| Ruta                                  | Paraan | Layunin                                                                                                                                       |
| ------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Ibinabalik ang pinagsamang catalog (`getRadarCatalog()`) mula sa lokal na cache.                                                              |
| `/api/radar/sync`                     | POST   | Pinaandar ang `syncRadar()` sa server-side; ibinabalik ang resultang status.                                                                  |
| `/api/radar/settings`                 | GET    | Ibinabalik ang `{ optIn }`.                                                                                                                   |
| `/api/radar/settings`                 | POST   | Itinatakda ang opt-in mula sa `{ optIn: boolean }`.                                                                                           |
| `/api/radar/referrals`                | GET    | Ibinabalik ang `{ fixed, campaigns, tier }` mula sa lokal na cache — tingnan ang [Mga referral link](#referral-links-free-credits) sa ibaba.  |
| `/api/radar/promotions`               | GET    | Ibinabalik ang `{ promotions, meta }` mula sa lokal na cache ng promotions.                                                                   |
| `/api/radar/promotions/sync`          | POST   | Pinapaandar ang `syncRadarPromotions()` sa server-side kapag naka-opt in.                                                                     |
| `/api/radar/promotions/{id}/feedback` | POST   | Nagsusumite ng anonymous na boto na `works` o `ended` kapag naka-opt in sa Radar sync.                                                        |
| `/api/radar/offers`                   | GET    | Ibinabalik ang mga aktibong entry mula sa legacy offers cache.                                                                                |
| `/api/radar/offers/sync`              | POST   | Pinapaandar ang `syncRadarOffers()` sa server-side kapag naka-opt in.                                                                         |
| `/api/radar/intel`                    | GET    | Ibinabalik ang beripikadong lokal na Intel at ang metadata ng cache nito.                                                                     |
| `/api/radar/intel/sync`               | POST   | Pinapaandar ang `syncRadarIntel()` sa server-side kapag naka-opt in.                                                                          |
| `/api/radar/status`                   | GET    | Ibinabalik ang read-only na lokal na status ng settings/cache para sa catalog, referrals, offers, at Intel, nang walang mga secret.           |
| `/api/radar/sync-all`                 | POST   | Pinapaandar sa server-side ang sync para sa catalog, referrals, legacy offers, promotions, at Intel. Nagbabalik ng status para sa bawat feed. |
| `/api/radar/local-model-state`        | GET    | Naglilista ng mga naka-persist na override at tombstone para sa mga kontrol sa pag-edit/pag-restore.                                          |
| `/api/radar/local-model-state`        | PATCH  | Nagtatakda o nag-aalis ng mga beripikadong override field na `displayName`/`enabled`.                                                         |
| `/api/radar/local-model-state`        | PUT    | Gumagawa o nag-aalis ng tombstone gamit ang `{ provider, modelId, tombstoned }`.                                                              |
| `/api/radar/local-model-state`        | DELETE | Nililinis ang mga nae-edit na override field habang pinananatili ang anumang tombstone.                                                       |

Nakikipag-ugnayan ang browser sa lokal na OmniRoute server. Pinapagana sa server-side ang mga pag-download ng feed sa
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts`, at
`intelSync.ts`.

Ang lahat ng Radar endpoint ay nagbabalik ng `404` kapag naka-off ang `RADAR_ENABLED` (tingnan ang
[Flag](#flag-radar_enabled-default-off) sa itaas), at niruruta ang mga error response sa pamamagitan ng
`buildErrorBody()`/`sanitizeErrorMessage()` alinsunod sa panuntunan ng buong repository para sa pag-sanitize ng error
(`docs/security/ERROR_SANITIZATION.md`).

### Authentication

Ang lahat ng Radar endpoint ay nangangailangan ng authentication sa pamamagitan ng `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — isang dashboard session cookie o API key na saklaw ng management, kaparehong gate na nagpoprotekta sa iba pang bahagi ng `/api/settings/*`. Palaging isinasagawa ang flag-off na `404` check **bago** ang auth check, kaya ang isang installation na naka-off ang `RADAR_ENABLED`
ay nananatiling byte-identical (walang auth prompt para lamang malaman na hindi umiiral ang surface); kapag naka-on ang flag, ang isang hindi authenticated na request ay makakakuha ng `401` bago ang anumang pagbasa o pagsusulat sa DB.

Ang `GET /api/free-tier/summary` ang naghahatid ng free-tier catalog na ginagamit ng dashboard.
May kasalukuyang Radar overlay na available sa bawat caller. Ang release catalog ang nagsisilbing fallback kapag walang available na kasalukuyang overlay.
Iginagalang ng mga umiiral na total at `perModel` ang `?excludeTosAvoid=1`. Ang usage ng instance
at ang natitirang token ay available lamang kapag authenticated.

- Ibinibigay ng `source` ang `kind` (`release` o `radar`), `version`,
  `generatedAt`, at `servedAt` ng catalog sa UTC. Para sa isang release, ang
  `version` ay `null` at ang `generatedAt` ay petsa ng pag-curate ng catalog ng release.
- Binibilang ng `realTokens` ang mga kwalipikadong paulit-ulit na token, kung saan
  isang beses lang binibilang ang bawat shared quota, at hindi kasama ang mga entry na
  `avoid` ayon sa ToS. Iniuulat ng `socialGatedTokens` ang hiwalay na kabuuan ng
  mga nasa likod ng social gate. Pareho itong gumagamit ng served catalog at
  naglalapat ng mga pampublikong headline rule anuman ang query filter.
- Naglalaman ang `rowSum` ng paraang `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens`, at `retiredShare`. Idinaragdag nito ang mga paulit-ulit na quota
  bawat row, kabilang ang mga kwalipikadong offer na natapos na. Tinutukoy ng
  `rowSumSource` ang feed o kalkulasyon ng release.
  Ang nawawala o hindi sinusuportahang feed method ay gumagamit ng kalkulasyon ng release.
  Dapat ipakita ng mga client ang row sum kasabay ng `realTokens` kung ang
  `rowSumSource` ay tumutugma sa `source.kind`.
- Ang `priceReference` ay `{ yearlyUsd, lifetimeUsd, checkedAt }` kapag may wastong
  reference ang served Radar feed. Kung hindi, ito ay `null`. Ginagamit ng `checkedAt`
  ang `YYYY-MM-DD`.
- Kasama sa bawat row ng `perModel` ang `inRelease` para sa pagiging kabilang sa
  libreng catalog ng mga model na ipinadala, at `routable` para sa pagiging kabilang
  ng provider sa lokal na registry.
- Iniuulat ng `activePromotions` ang `{ tokens, count, nextExpiry, asOf }` mula sa lokal
  na cache ng mga promotion. Ito ay `null` kapag naka-disable ang Radar o hindi
  available ang cache. Nakalista ang mga panuntunan sa pagiging kwalipikado sa ilalim ng
  [Mga Promotion](#promotions).

### Paano magpadala ng lead tungkol sa promotion

Gamitin ang [form para sa lead ng Radar promotion sa GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
upang ipaalam sa amin ang alok ng isang provider. Ilagay ang pangalan ng provider, ang link
ng alok sa sarili nitong site, at kung ano ang kasama sa alok. Kung walang pahina ng alok ang
provider, i-link ang homepage nito at ipaliwanag sa mga detalye kung saan mo nakita ang alok.

Idagdag ang petsa ng pagtatapos kung alam mo ito, kung saan mo nakita ang alok, at isang
hiwalay na source link kung mayroon ka. Kumpletuhin ang dalawang kumpirmasyon. Opsyonal ang
checkbox para sa reward.
Parehong opsyonal at pampubliko ang mga field para sa referral link at mga tuntunin ng referral program.

Sinusuri ng isang tao ang bawat lead bago mailathala ang anumang alok.

### Patakaran ng offers club

1. Ang isang post ay lead, hindi patunay. Sinusuri namin ang bawat alok bago ito mailagay sa listahan. Kung makita namin ito sa sariling site ng provider, lalagyan ito ng badge na "Na-verify" at ng petsa kung kailan namin ito sinuri. Kung hindi namin ito makita roon, maaari pa rin itong mailagay sa listahan, na mamarkahan bilang hindi verified.
2. Mga tinatanggap: mga credit para sa pag-sign up, paulit-ulit na credit, mga promotion na may takdang panahon, mga model na libre sa limitadong panahon, mga bonus mula sa opisyal na referral program ng provider, at mga deal na kami mismo ang nakipagkasundo.
3. Mga hindi kailanman tinatanggap: mga third-party code, shared key, pinaikling link, mga link sa labas ng domain ng provider, mga paraan para gumamit ng maraming account, mga butas sa billing, mga alok na nangangailangan na "ikonekta ang iyong wallet", at anumang nangangailangan ng third-party software. Mga tunay na alok lamang. Walang panlilinlang.
4. Ang ilang link ay referral link. Karamihan ay sa amin. Kung magmumungkahi ka ng alok na inaprubahan namin at isasama mo ang sarili mong referral link, ipapakita namin ang iyong link sa alok na iyon sa loob ng 7 araw, basta pinapayagan ng mga tuntunin ng programa ang pampublikong pag-post. Pagkatapos nito, babalik ang alok sa aming link o sa opisyal na page. Ang bawat referral link ay may nakasulat na "Referral link" sa tabi ng button, kasama ang opisyal na link. Inililista lamang namin ang mga referral program na pinapayagan ng kanilang mga tuntunin ang pampublikong pag-post.
5. Hindi binabago ng mga promotion ang aming mga bilang ng libreng token. Habang aktibo ang isang promotion, lumalabas ito bilang may label na dagdag sa opisyal na bilang, at nawawala ito kapag natapos ang promotion. Mga promotion lamang na tahasang isinasaad ng provider sa anyo ng token ang binibilang sa dagdag na iyon. Nananatiling dollar ang mga credit na nasa dolyar.
6. Mga alok lamang ang hinahanap ng mga bot. Isang tao ang nag-aapruba sa bawat isa, isa-isa. Inaalis lamang ng bot ang isang alok kapag nag-expire ito o kapag dalawang magkasunod na beses na down ang pahinang sinuri namin.
7. Bilang default, hindi namin iniimbak ang pangalan, handle, o text ng taong nagpadala ng lead. Gusto mo ng reward? Piliin ang checkbox sa form ng lead, idagdag ang iyong referral link, o gawin ang pareho. Ang unang taong nagpadala ng alok na mapatunayang wasto ang makakatanggap ng reward kapag naging live na ang alok. Mananatili ang referral link na ipinadala mo sa alok sa loob ng 7 araw (tingnan ang punto 4), at mapupunta sa iyo ang anumang ibinabayad ng programa para sa mga sign-up na dumaan dito. Pampubliko ang parehong referral field, tulad ng iba pang bahagi ng issue.
8. Maaaring markahan ng sinuman ang isang alok bilang "Gumagana" o "Natapos na". Lumalabas ang mga bilang sa card at nagsisimula muli sa bawat pagsuri namin sa alok. Kapag tatlo o higit pang boto ang "Natapos na" at mas marami ang mga ito kaysa sa "Gumagana", inililipat ang alok sa unahan ng aming mga pagsusuri at nilalagyan ng tala na "Sinusuri namin". Hindi kailanman inaalis ng mga boto ang isang alok. Hindi namin iniimbak kung sino ang bumoto. Nagtatago lamang ang isang boto ng scrambled ID, at pinapanatili ng anti-abuse limit ang scrambled form ng iyong IP address sa loob ng 10 minuto.

## Mga Promosyon

Buksan ang **Mga Promosyon** sa Radar upang makita ang mga alok mula sa nilagdaang
feed na `GET /v1/promotions/latest`. Ang pahina ng dashboard ay
`/dashboard/radar/offers`. Itinatago nito ang mga entry kapag lumampas na ang mga ito
sa oras ng pagtatapos at ipinapakita ang mga petsa ng pagsisimula at pagtatapos kapag
ibinigay ang mga ito ng feed.

Inililista ng bawat card ang mga kondisyon, kabilang ang mga gate gaya ng kinakailangang
card o numero ng telepono. Ang mga alok na available lamang sa loob ng tool ng isang
provider ay may badge na **Sa loob lamang ng tool**. Ipinapakita ng mga card ang
**Na-verify sa pahina ng provider** o **Hindi na-verify** batay sa `verified`.
Hiwalay na lumilitaw ang petsa ng pagsusuri pagkatapos ng **Sinuri sa pahina ng provider noong**
o **Manu-manong sinuri noong**, depende sa paraan ng pagsusuri.
Ang mga kreditong nakasaad sa dolyar ay ipinapakita sa dolyar.
Kapag may referral link ang isang card, lumilitaw ang **Referral link** sa tabi ng **Mag-sign up**.
Ang link na **Opisyal na pahina (walang referral)** ay nasa tabi nito.

Binabasa ng browser ang `GET /api/radar/promotions` upang i-load ang lokal na cache. Maaari itong humiling ng
pag-refresh sa pamamagitan ng `POST /api/radar/promotions/sync`. Dina-download ng
`syncRadarPromotions()` ang feed pagkatapos ng pag-opt in at vine-verify ang lagda bago
i-parse at i-cache ang payload. Ni-rerefresh ng hourly scheduler ang cache ng mga promosyon
kapag hindi bababa sa anim na oras na itong luma.
Ina-update ng kaparehong bersyon ng feed ang oras ng pag-fetch. Kapag nabigo ang pag-refresh,
mananatiling available ang cache.

Binibilang ng `GET /api/free-tier/summary` nang hiwalay ang mga aktibong promosyon sa `activePromotions`.
Kwalipikado ang isang alok kung nagsimula na ito, may petsa ng pagtatapos sa hinaharap,
nagbibigay ng mga API token, at walang mga gate. Tinatanggap ng kabuuan ang pang-araw-araw,
buwanang, at isang-beses na dami ng token. Gumagamit ng 30 araw ang mga pang-araw-araw na
dami. Para sa bawat provider, kinukuha ng kabuuan ang pinakamalaking kwalipikadong halaga.
Maaaring maging kwalipikado ang parehong estado ng pag-verify. Kinakalkula ang recurring na
halaga, `rowSum`, at `socialGatedTokens` mula sa catalog ng free-tier.

---

## Intel ng Radar, badge ng tagasuporta, at CLI

Ang Intel ay isang nilagdaang artifact sa `GET /v1/intel/latest`. Tumatanggap lamang ang saradong `RadarIntelFeedSchema` ng mga ELO ranking na pagmamay-ari ng Radar at hinango ng pribadong curator mula sa mga nakumpirmang paghahambing, pati na rin ng mga factual na pagbabago sa edad/bilang ng catalog na hinango mula sa mga nilagdaang snapshot ng catalog. Nakatakda ang pamamaraan sa paunang rating na 1000 at K=32. Wasto ang isang walang laman na ranking kapag walang nakumpirmang paghahambing; hindi kailanman bumubuo ang client ng ganito.

Idina-download ng `syncRadarIntel()` ang pampublikong feed pagkatapos ng pag-opt in at bineberipika ang eksaktong mga byte ng tugon gamit ang Ed25519 bago ang pag-validate ng schema. Pinapalitan ng mas bagong bersyon ang lokal na snapshot, at ina-update lamang ng kapantay na bersyon ang oras ng pag-fetch nito. Ang upstream na `404` ay nagbabalik ng `{ status: "unpublished" }` at nililinis ang Intel cache. Pinananatili ng iba pang mga HTTP error ang cache. Ipinapakita ng pangunahing pahina ng Radar ang link ng Intel kapag nag-uulat ang lokal na status na may available na cache. Kapag direktang binuksan ang `/dashboard/radar/intel`, ipinapakita nito ang walang-lamang estado kapag walang available na snapshot.

Kinikilala ng badge na `radar-supporter` ang mga naunang tagasuporta ng Radar. Nananatiling nakatala ang mga dati nang award. Hindi na nagbibigay ng badge ang Radar sync.

Inilalantad ng CLI ang `omniroute radar status` at `omniroute radar sync`. Pareho silang nakikipag-ugnayan sa lokal na OmniRoute API. Binabasa ng `status` ang `GET /api/radar/status`. Nagpapadala ang `sync` ng isang `POST /api/radar/sync-all` at ipinapakita ang resulta para sa bawat feed.

---

## Mga referral link (libreng credit)

Isini-sync ng Radar ang mga referral link mula sa standalone na `GET /v1/referrals/latest` feed ayon sa sarili nitong iskedyul. Bukas ang feed kahit walang GitHub star.

```ts
// Katawan ng response ng GET /v1/referrals/latest (nilagdaan gamit ang Ed25519, kaparehong naka-pin na key gaya ng
// catalog feed):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — deterministic: max(updatedAt) sa lahat ng referral
                                  // link, kaya ang dalawang magkaparehong request ay gumagawa ng eksaktong
                                  // parehong nilagdaang bytes/signature
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// Ang RadarReferralWithDisclosure ay nag-e-extend sa RadarReferral na may mga opsyonal na disclosure field.
```

Walang `tier` field ang body. Ang `x-omniroute-feed-tier` response header ang pinagmumulan ng served tier
(`referralsSync.ts::syncRadarReferrals`); kapag wala o hindi nakikilala ang header, nagde-degrade ito sa
`"community"`, ang palagay na may pinakamababang pribilehiyo. Bine-validate ng
`RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) ang buong body. Parehong gumagamit ang dalawang listahan ng
`RadarReferralWithDisclosureSchema`, na nag-e-extend sa `RadarReferralSchema` gamit ang mga opsyonal na
`officialUrl`, `userBenefit`, `projectBenefit`, at `termsUrl` field. Binabalewala ng parser ang malformed na opsyonal na field at pinananatili ang natitirang bahagi ng entry. Dapat HTTPS ang gamitin ng bawat referral URL.

Pinananatili ang LUMANG catalog-embedded na `referrals` field sa `RadarFeedSchema` (`feedSchema.ts`) para sa backward compatibility sa mga na-cache nang catalog feed, ngunit hindi na ito binabasa ng `getRadarReferrals()` — tingnan ang [Accessor](#accessor) sa ibaba.

### Sync

Ang `syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) ang TANGING module na kumokonekta sa network para sa mga referral, at eksaktong ginagaya ang kontrata ng `syncRadar()`: kapag naka-off ang flag
→ `disabled`; kapag false ang opt-in → `opt_out`; dina-download ang `${RADAR_FEED_URL}/v1/referrals/latest`
(gamit ang parehong `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` fork override gaya ng catalog), bine-verify ang
Ed25519 signature sa eksaktong response bytes (`verifyFeedBytes`), bine-validate laban sa
`RadarReferralsFeedSchema`, at sine-save sa cache ng `radar_referrals_cache` table
(migration `142_radar_referrals_cache.sql`) — isang table na ganap na hiwalay sa
`radar_feed_cache` ng catalog. Tinatanggihan ng 10 MB response cap at ng `generatedAt` floor ang papasok na feed na mas luma kaysa sa naka-cache, bilang proteksiyon laban sa replay ng mas lumang signed artifact. Tinatanggap ang magkaparehong timestamp: sadyang nagbibigay ang server ng parehong deterministic na `generatedAt` sa community at live referral variant, kaya maaaring magbago ang signed payload at served tier nang hindi nagbabago ang pinagbabatayang link set. Hindi ito kailanman nagta-throw — palagi itong nagbabalik ng status object; ang mga error ay hindi kailanman naglalaman ng stack trace
sa `reason`.

Dalawang trigger ang nagpapanatiling napapanahon sa referrals cache, at parehong hiwalay sa sariling
24h cadence ng catalog:

- **Sync-on-read** — pagkatapos ng opt-in, tinatawag ng `GET /api/radar/referrals` ang `syncRadarReferrals()`
  inline kapag nawawala ang cache o hindi bababa sa kasing-luma ng `REFERRALS_STALE_MS` (6h,
  `shouldSyncReferralsOnRead()`), bago ibigay ang response. Ito ang dahilan kung bakit ang mga fixed
  link ay "palaging napapanahon" sa mismong susunod na dashboard load, nang hindi naghihintay ng anumang
  background timer.
- **Scheduler side-sync** — independiyenteng sinusuri ng `radarSchedulerTick()` (`scheduler.ts`) ang pagiging luma ng referrals sa parehong hourly tick na ginagamit para sa catalog, at tinatawag ang
  `syncRadarReferrals()` kapag dapat na itong i-sync. Tumatakbo ito kahit hindi dapat i-update ang catalog sa tick na iyon, at hindi kailanman naaapektuhan ang hugis ng `RadarTickResult` (best-effort side
  effect lamang, at nilulunok ang error).

### Accessor

Nag-e-export ang `src/lib/radar/index.ts` ng dalawang read-only accessor. Nagbabalik ang mga ito ng walang lamang resulta kapag naka-off ang flag, walang consent ang sync, o nawawala o invalid ang cache.

- Binabasa ng `getRadarReferrals()` ang mga fixed link at campaign mula sa `radar_referrals_cache`
  at bine-validate ang mga ito gamit ang `RadarReferralsFeedSchema`. Pinananatili ng `filterLiveCampaigns()` ang mga campaign na walang end date at ang mga campaign na ang `validUntil` ay nasa hinaharap. Inaalis ang isang campaign sa response sa oras ng pagtatapos nito.
- `getDefaultReferralFor(provider)` → ang `fixed` referral na may `isDefault: true` para sa provider na iyon, o `null`. `fixed` lamang ang tinitingnan — hindi kailanman ginagamit ang campaign bilang "default" na link ng isang provider.

Ang aktuwal na panuntunan kung "aling referral ang default para sa isang provider" ay nasa
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), isang maliit na pure function na **walang
DB import** — ligtas itong i-import sa isang `"use client"` component. Ang `getRadarReferrals`/
`getDefaultReferralFor` (sa `index.ts`) ay naglo-load ng `@/lib/db/radar` at samakatuwid ay nananatiling server-only; direktang ini-import ng providers dashboard ang `referrals.ts` sa halip na
`index.ts` (tingnan sa ibaba) upang maiwasang maisama ang `better-sqlite3` sa browser bundle.

### `GET /api/radar/referrals`

Sinusunod nito ang eksaktong kaparehong pagkakasunod-sunod ng gate gaya ng lahat ng iba pang Radar route: naka-off ang `RADAR_ENABLED` →
`404` (unang sinusuri, byte-identical inertia); hindi authenticated → `401`; kung hindi, nagti-trigger ito
ng sync-on-read (tingnan sa itaas) kapag luma na ang cache, at nagbabalik ng `200` na may
`{ fixed, campaigns, tier }` — direktang kinukuha ang `tier` mula sa (posibleng kakarefresh pa lamang na)
cache row at impormatibo lamang. Hindi nito kailanman direktang pino-proxy ang feed server — walang `fetch(` call ang sariling source ng route; sa loob lamang ng `syncRadarReferrals()` nangyayari ang network access, ayon sa parehong local-cache-only na prinsipyo ng `/api/radar/catalog`.

### Dashboard UI — tab na "Libreng credit" sa `/dashboard/radar`

Muling ginagamit nito ang umiiral na Radar page (`src/app/(dashboard)/dashboard/radar/page.tsx`) bilang
ikalawang tab sa halip na bagong route — mas kaunti ang routing/i18n surface para sa feature na variation ng data na kinukuha na ng page. Kapag naka-opt in na, iniaalok ng tab bar ang
**Catalog** (umiiral na table) at **Libreng credit**:

- Ang mga card na ang `requiredAction` ay nagsisimula sa `Referral link · Prefer no referral?` ay nagpapakita ng
  **Referral link** katabi ng **Mag-sign up**, kasama ang **Opisyal na page (walang referral)**.
  Ang opisyal na link ang pangunahing link kapag wala o `null` ang `userBenefit`. May sarili nilang link ang
  mga tuntunin ng programa kapag mayroon.
- Ang mga card na ang action ay nagsisimula sa `No referral ·` ay opisyal na link lamang ang ipinapakita. Ipinapakita ng
  mga legacy na card ang dati nilang mga tagubilin at isang link na **I-claim ang mga credit**.
- Ipinapakita ng mga campaign ang petsa ng pagtatapos kapag mayroon. Nagbubukas ang mga link sa bagong tab gamit ang `noopener noreferrer`.

### Header ng provider

Naka-link ang pangalan ng provider sa opisyal na website. Kapag may referral,
ipinapakita ng `ReferralDisclosure` ang **Referral link** katabi ng **Mag-sign up**. Ang opisyal na page
ang pangunahing aksyon. May sarili nilang link ang mga tuntunin ng programa kapag mayroon.

Binabasa ng `ProviderDetailPageClient` ang nakapirming listahan mula sa `GET /api/radar/referrals`.
Nagbibigay ang isang entry ng Radar ng mga link para sa header kapag ang kind nito ay `fixo`, ang
`isDefault` ay true, ang `referralDisclosureOf(requiredAction)` ay nagbabalik ng `"referral"`, at naroroon ang
`officialUrl`. Mas inuuna ang opisyal na URL at referral nito kaysa sa mga link ng catalog.

Kung walang kwalipikadong entry ng Radar, ginagamit ng `resolveProviderHeaderLinks()` ang catalog na
`website` at ang opsyonal na `referral`. Saklaw nito ang naka-disable na Radar, pag-sync nang walang pahintulot,
walang laman na cache, at provider na walang default na referral.
Ginagamit ng mga legacy sponsor link ang URL ng catalog.

Bine-validate ng `ProviderSchema` ang opsyonal na field na `referral` sa mga constant ng provider:

- Ang `url` ay ang HTTPS referral URL.
- Ang `userBenefitKey` ay isang key sa mga mensahe ng UI sa English o `null`.
- Ang `termsUrl` ay ang kinakailangang HTTPS URL para sa mga tuntunin ng programa.

---

## Paano mag-self-host ng feed

Ang isang fork o self-hoster na gustong ganap na kontrolin ang catalog ay maaaring mag-publish ng sarili nilang feed nang hindi hinahawakan ang client code. Ang anumang static na host na nagtatakda ng mga header ng tugon sa bawat landas ay maaaring maghatid nito.

1. Bumuo ng JSON catalog na nakakatugon sa `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) sa `schemaVersion: 2`. Bigyan ang bawat bagong snapshot ng mas mataas na `version` kaysa sa dati. Tingnan [ang Bersyon floor](#version-floor).
2. Lagdaan ang eksaktong file byte gamit ang Ed25519 key pair. Ihatid ang file sa `GET /v1/catalog/latest` gamit ang base64 signature sa `x-omniroute-feed-signature` response header. I-publish ang file at ang lagda nito nang magkasama, dahil tinatanggihan OmniRoute ang isang katawan na hindi tumutugma sa lagda nito. Itakda din `x-omniroute-feed-tier` sa `community`. Kung wala ang header na iyon, ginagamit OmniRoute ang field na `tier` ng nilagdaang katawan. Nagpapadala ang OmniRoute `x-omniroute-radar-schema: 2` kasama ang kahilingan sa catalog, at maaaring balewalain ito ng isang static na host.
3. Itakda `RADAR_FEED_URL` sa bagong base URL at `RADAR_FEED_PUBKEY` sa katugmang pampublikong key (base64-DER SPKI o PEM) — tingnan ang [env var reference](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Kapag pinagana ang mga screen ng Radar, mag-opt in sa pamamagitan ng `POST /api/radar/settings` (`{ optIn: true }`).

Walang ibang mga pagbabago sa code ang kinakailangan — `verifyFeedBytes()` ay awtomatikong kukuha ng override (`getFeedPublicKeys()` sa `src/lib/radar/pinnedKeys.ts`), at ang paghahambing ng bersyon, pagpapatunay ng schema, at ang mga panuntunan sa pagsasama ay magkaparehong nalalapat sa isang self-host na feed.

Ang mga link ng referral (tingnan [ang Mga link sa referral (mga libreng kredito)](#referral-links-free-credits) sa itaas) ay isang hiwalay, opsyonal na artifact: ang isang tinidor na nagsisilbi lamang `/v1/catalog/latest` ay gumagana pa rin nang ganap — `syncRadarReferrals()` ay bumababa sa `{ status: "error" }` sa isang `404` mula sa `/v1/referrals/latest` at ang cache ay nananatiling walang laman, kaya `GET /api/radar/referrals` ay patuloy na nagbabalik `{ fixed: [], campaigns: [], tier: null }` sa halip na mabigo ang natitirang bahagi ng pahina. Upang mag-alok din ng mga referral na link, maghatid ng `GET /v1/referrals/latest` satisfying `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) at lagdaan ito gamit ang parehong Ed25519 key pair bilang feed ng catalog.

Ginagamit ng mga promosyon ang opsyonal `GET /v1/promotions/latest` artifact. Ihain ang hugis na tinanggap ng `parseRadarPromotionsFeed()` sa `src/lib/radar/promotionsSchema.ts`. Itakda ang `x-omniroute-feed-tier` response header sa `live` at lagdaan ang eksaktong byte gamit ang parehong key.

Opsyonal ang Intel sa parehong paraan. Ang isang self-hoster ay maaaring maghatid `GET /v1/intel/latest` gamit ang `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) at lagdaan ang eksaktong byte gamit ang nakabahaging Ed25519 key. Ang isang `404` mula sa endpoint na ito ay nag-clear sa lokal na Intel cache.

---

## Mga kaugnay na dokumento

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — ang
  pattern ng error response na sinusunod ng mga route na `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — sanggunian para sa `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.
