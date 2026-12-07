# Radar Free-Model Catalog (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **සත්යයේ මූලාශ්රය:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Hosted-service සාක්ෂි සීමාව:** මෙහි විස්තර කර ඇති server-side නීති, හිතාමතාම private කර ඇති Radar server එකෙහි නිශ්චිත revision
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed` වෙත එරෙහිව
> 2026-09-01 දින සත්යාපනය කරන ලදී. එම implementation එක මෙම
> OSS repository එක තුළ බෙදාහැර නොමැත; hosted availability වෙනම operational state එකක් ලෙස පවතී.

Radar යනු release baseline (`open-sse/config/freeModelCatalog.data.ts` හි
`FREE_MODEL_BUDGETS`) මත signed, අලුතින් සංරක්ෂණය කරන ලද free-model
catalog එකක් overlay කරන **විකල්ප add-on** එකකි. මෙය පවතින්නේ free-tier පරිසරය release cadence එකට
වඩා වේගයෙන් වෙනස් වන බැවිනි — providers විසින් releases අතරතුර free quotas එක් කිරීම, අඩු කිරීම හෝ
අත්හිටුවීම සිදු කරන අතර, baseline catalog එක refresh කළ හැක්කේ නව version එකක් නිකුත් වූ විට පමණි.

Release catalog එක GitHub star එකක් නොමැතිව ලබා ගත හැක. Radar විසින්
කියවන අවස්ථාවේ limits සහ status refresh කරන අතර, releases අතරතුර අලුතින් සොයාගත් models එකතු කළ හැක. Operators හට models
දේශීයව සඟවා නැවත ප්රතිසාධනය කළ හැක. [කියවන අවස්ථාවේ overlay merge නීති](#read-time-overlay-merge-rules) බලන්න.

---

## බෙදාහැරීමේ තත්ත්වය

| ප්රදේශය            | සේවාදායක හැසිරීම                                                                                                                                                                   |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| අත්සන් කළ නාමාවලිය | `RADAR_ENABLED` මඟින් Radar නිරාවරණය කරයි. සක්රිය කිරීමෙන් Ed25519 සත්යාපනය, දේශීය හැඹිලිගත කිරීම සහ කියවීමේ වේලාවේ ආකෘති අභිබවා සැකසීම් සමඟ සේවාදායක පාර්ශ්වීය බාගැනීම් ආරම්භ වේ. |
| යොමු සබැඳි         | වෙනම අත්සන් කළ සංග්රහයක් මඟින් තමන්ගේම නැවුම් කිරීමේ කාලසටහනකට අනුව ස්ථාවර සබැඳි සහ ප්රචාරණ සපයයි.                                                                                 |
| ප්රවර්ධන           | අත්සන් කළ සංග්රහයක් මඟින් Promotions පිටුව සපයයි. කාඩ්පත් මඟින් ප්රමාණය, කොන්දේසි, දින සහ සත්යාපන තත්ත්වය පෙන්වයි.                                                                 |
| බුද්ධි තොරතුරු     | වෙනම අත්සන් කළ සංග්රහයක් මඟින් ශ්රේණිගත කිරීම්, නාමාවලි නැවුම් බව සහ නාමාවලි චලනය සපයයි. හැඹිලියක් ලබාගත හැකි විට Radar පිටුව Intel වෙත සබැඳෙයි.                                   |
| CLI                | `omniroute radar status` සහ `omniroute radar sync` විධාන දේශීය API භාවිත කරයි.                                                                                                     |

---

## පොදු නිවේදන කියවනය

සාමාන්ය නිවේදන කියවනය Radar feature flag එකෙන් වෙන්ව පවතී. Dashboard Home සහ
Changelog viewer, repository හි පොදු `news.json` ගොනුව `NEWS_JSON_URL` වෙත plain `GET` එකක්
(`src/shared/utils/releaseNotes.ts`) හරහා ලබා ගනී. ඒවා Radar setting එකක්, prompt එකක්, provider
configuration එකක්, usage record එකක් හෝ local dismissal state එකක් යවන්නේ නැත.

`news.json` ගොනුව `parseNewsPayload()` මඟින් ක්රියාත්මක කරන සීමිත v2 schema එක භාවිත කරයි:

- `schemaVersion: 2` සහ සීමා කළ `items[]` collection එකක්;
- ස්ථාවර, අනන්ය announcement `id` අගයන්;
- පැහැදිලි `active` සහ ISO `publishedAt` fields;
- අවශ්ය English copy එකක් සහ විකල්ප localized copy එකක්;
- විකල්ප credential-free HTTPS links සහ allowlist කළ icon එකක්;
- අලුත්ම active නිවේදනය පළමුව තේරීම, locale එක English වෙත fallback වීම සහ එක් එක් ID එක සඳහා local dismissal.

Parser එක පැරණි singular `{ active, title, message, ... }` ආකෘතිය තාවකාලිකව පිළිගනී. එමඟින්
පැරණි forks වලට Changelog view එක බිඳී නොයා migrate විය හැක. වලංගු නොවන feeds නිෂ්ක්රිය වේ. Radar launch
entry එක `active: false` සමඟ නිකුත් වේ; එය `true` ලෙස වෙනස් කිරීම වෙනම post-merge, post-deploy
release ක්රියාවක් වන අතර `RADAR_ENABLED` හෝ ස්වාධීන feed-sync opt-in එක වෙනස් නොකරයි.

### බරපතළතා මට්ටම සහ කල් ඉකුත්වීම (v3, opt-in)

`ANNOUNCEMENT_SEVERITY_ENABLED` feature flag එක on කළ විට (පෙරනිමියෙන් off), reader එක එම channel එකේ
v3 representation එකක්ද තේරුම් ගනී. එය `public/announcements/v3.json` හි ප්රකාශයට පත් කෙරේ
(`src/shared/utils/releaseNotes.ts` හි `NEWS_V3_JSON_URL`). Flag එක off නම් dashboard එක ඉහත සඳහන්
ආකාරයටම `news.json` පමණක් කියවන අතර v3 file එක කිසිවිටෙක request නොකරයි.

`parseSeverityNewsPayload()` මඟින් සීමිත v3 schema එක validate කරයි:

- `schemaVersion: 3`, v2 හි ඇති item fields මෙන්ම, `info`, `warning`
  හෝ `critical` යන අගයන්ගෙන් එකක් විය යුතු අවශ්ය `severity` එකක් සහ විකල්ප `expiresAt` එකක්
  (ISO date-time එකක්, `publishedAt` පසු);
- `critical` entry එකකට `expiresAt` අනිවාර්ය වේ; blocking modal එකක් නොමැති අතර critical entry එකක්
  highlight කළ හැකි, dismiss කළ හැකි banner එකකි;
- v2 හි ඇති සීමාම වේ: අනන්ය ids, credential-free HTTPS links, allowlist කළ icon එකක් සහ
  අවශ්ය English copy එකක්.

කියවීමේ නීති (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- v3 request එක byte limit එකක් (64 KiB) සහ time limit එකක් (5 s) සහිත credential-free `GET` එකකි;
- වලංගු v3 feed එකක් හිස් එකක් වුවද authoritative වේ. එබැවින් v3 හි ප්රකාශයට පත් කළ retraction එකක්
  v2 entry එකක් නැවත ගෙන එන්නේ නැත; ලබාගත නොහැකි, ප්රමාණයෙන් විශාල හෝ වලංගු නොවන v3 file එකක්
  `news.json` වෙත fallback වේ;
- v2 සහ පැරණි singular shape එක තම හැසිරීම පවත්වාගෙන යන අතර `info` ලෙස කියවෙයි;
- `publishedAt <= now < expiresAt` වන විට entry එකක් visible වේ; dashboard එක ඊළඟ
  publish හෝ expiry instant එකේදී (`nextNewsTransitionMs()`) නැවත ඇගයීම සිදු කරයි. එබැවින්
  කාල සීමා කළ announcement එකක් reload එකක් හෝ නව request එකක් නොමැතිව විවෘත පිටුවකින් ඉවත් වේ;
- Home එක dismissal කළ ids මඟහරිමින් severity අනුවත් පසුව date අනුවත් ශ්රේණිගත කළ එක් announcement එකක්
  පෙන්වයි (dismissal එක එක් එක් id සඳහාම පවතී); Changelog news tab එක chronological order එක
  පවත්වාගෙන යන අතර එක් එක් entry එකේ severity එක නම් කරයි.

v3 file එක `news.json` සමඟ එකම ids සහ activation state පවත්වාගත යුතුය (Radar entries
`active: false` ලෙසම පවතී); `tests/unit/news-feed-contract.test.ts` මඟින් එය තහවුරු කරයි.

---

<a id="flag-radar_enabled-default-off"></a>

## Flag: `RADAR_ENABLED` (තිර පෙරනිමියෙන් සක්රියයි; සමමුහුර්ත කිරීම විකල්පයකි)

`RADAR_ENABLED` විශේෂාංග ධජය Radar තිර පෙරනිමියෙන් පෙන්වයි
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, ප්රවර්ගය `policies`,
`defaultValue: "true"`). Feed බාගැනීම් සඳහා වෙනම අනුමැතියක් අවශ්ය වේ.

**ධජය පැහැදිලිව අක්රිය කර ඇති විට:**

- Radar API කියවීම් සහ ලිවීම් සත්යාපනයට පෙර `404` ලබා දෙයි. දේශීය ආකෘති-තත්ත්ව endpoint ද මෙයට ඇතුළත් වේ.
- Radar නාමාවලිය, සංයෝජන, දීමනා සහ Intel පිටු `notFound()` ලෙස render වේ. සැපයුම්කරුවෙකු පූරණය කිරීමට උත්සාහ කරන විට මඟපෙන්වන සැකසුම ධජය අක්රිය කර ඇති බවට පණිවිඩයක් පෙන්වයි.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) කිසිදු වෙනසක් නොකළ මූලික දත්ත කට්ටලය ලබා දෙයි — එකම ඇතුළත් කිරීම් ගණන, එකම අගයන්, සෑම ඇතුළත් කිරීමකටම `origin: "baseline"` ටැගය යොදා ඇත — සහ කිසිවිටෙක feed cache කියවන්නේ නැත.
- සෑම සමමුහුර්ත මොඩියුලයක්ම feed සේවාව සම්බන්ධ කරගැනීමට පෙර `{ status: "disabled" }` ලබා දෙයි.

---

## දත්ත සමමුහුර්තකරණය වෙනම opt-in එකකි — පෞද්ගලිකත්ව පොරොන්දුව

සමමුහුර්තකරණයේ opt-in එක `radar_settings.opt_in` තුළ ගබඩා කර ඇත (`src/lib/db/radar.ts`,
migration `136_radar_cache_settings.sql`). feed සේවාව සම්බන්ධ කර ගැනීමට පෙර `syncRadar()` ධජය සහ එකඟතාව පරීක්ෂා කරයි:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

opt-in කිරීමට පෙර, scheduler එක නිෂ්ක්රියව පවතින අතර, catalog එක release baseline එක සපයයි. feed readers විසින් cached data සහ metadata ලබා නොදේ.

ධජය සහ opt-in දෙකම සක්රිය වූ විට, server-side sync මඟින් ප්රකාශිත Radar feeds HTTPS හරහා බාගත කරයි. catalog ඉල්ලීම `x-omniroute-radar-schema: 2` භාවිත කරයි. schema header එක නොයවන clients සඳහා self-hosters හට වෙනම අත්සන් කළ v1 artifact එකක් ප්රකාශයට පත් කළ හැක.

feed සේවාවට source IP එක පෙනේ. ඔබ [Star unlock](#star-unlock) සඳහා අවසර දෙන්නේ නම්, star එක සත්යාපනය කිරීම සඳහා පමණක් OmniRoute විසින් GitHub token එක Radar වෙත යවයි. සෑම catalog, promotions, offers හෝ Intel sync එකක් සමඟම, ඔබේ GitHub user ID සහ login අඩංගු සුරකින ලද pass එක යවයි. health සහ referrals ඉල්ලීම් කිසිදු pass එකක් රැගෙන නොයයි.

Radar sync කිසිවිටෙක prompts, responses, conversations, provider credentials, model traffic, uptime, latency හෝ local provider configuration යවන්නේ නැත. OmniRoute විසින් එක් එක් feed response එකේ payload එක cache කිරීමට පෙර එය සත්යාපනය කරයි. [Security model](#security-model) බලන්න.

scheduler එක දිනකට ආසන්න වශයෙන් වරක් catalog, legacy offers සහ Intel පරීක්ෂා කරයි. මෙම feeds සඳහා, ගැළපෙන version එකකට cached payload එක ප්රතිස්ථාපනය නොකර `fetchedAt` අලුත් කළ හැක. Referrals සහ promotions සඳහා පැය හයක freshness windows ඇත. කියවීමේදී referrals නැවත refresh කළ හැක. sync අක්රිය කිරීමෙන් signed feed caches, star pass සහ GitHub token මකා දමයි. Local model overrides සංරක්ෂණය කෙරේ.

---

## opt-in කිරීමට පෙර පෙන්වන ප්රවේශ සහ ආරක්ෂක නීති

අක්රිය dashboard එක මඟින් opt-in
බොත්තමට පෙර සමමුහුර්ත ප්රවේශ සහ පෞද්ගලිකතා නීති පෙන්වයි. feed server හි ප්රවේශ නීති සඳහා
[තරු අගුළු හැරීම](#star-unlock) බලන්න.
අවසන් දිනයක් සහිත ප්රවර්ධන feed එකේ අඩංගු වේලාවේදී කල් ඉකුත් වේ.

---

## සම්පූර්ණ ක්රියාදාම සක්රිය කිරීම සහ මඟපෙන්වන සැකසුම

1. `/dashboard/radar` විවෘත කර **නාමාවලිය යාවත්කාලීනව තබා ගන්න** තෝරන්න, නැතහොත්
   `/dashboard/free-tiers` හි සජීවී යාවත්කාලීන පිළිගන්න. ක්රියා දෙකම
   `POST /api/radar/settings` සහ `{ optIn: true }` සමඟ එකඟතාව සුරකියි.
2. පිටුවට නාමාවලිය සමමුහුර්ත කිරීමට ඉඩ දෙන්න, නැතහොත් **දැන් සමමුහුර්ත කරන්න** තෝරන්න. ඉන්පසු පෙන්වන
   අනුවාදය සහ ලබාගත් වේලාව තහවුරු කරන්න. සත්යාපනය කළ `GET /api/radar/status` මඟින් එක් එක් feed එක සඳහා opt-in තත්ත්වය
   සහ හැඹිලි තත්ත්වය පෙන්වයි. `POST /api/radar/sync-all` මඟින් සියලු feed නැවුම් කළ හැක.
3. `/dashboard/radar/setup?provider=<provider>` විවෘත කර providerගේ
   සැකසුම් මාර්ගෝපදේශය අනුගමනය කරන්න. Providers dashboard හරහා ඔබේ සම්බන්ධතාව සුරකින්න, Radar වෙත ආපසු පැමිණ
   **සම්බන්ධතාව පරීක්ෂා කරන්න** තෝරන්න.
4. ගැළපෙන provider සම්බන්ධතා සක්රිය වූ පසු `/dashboard/radar/combos` විවෘත කරන්න.
   යෝජිත පවුල සමාලෝචනය කර combo එකක් සාදන්න.
5. opt-in, හැඹිලිගත නාමාවලිය සහ
   provider සම්බන්ධතාව පවතින බව තහවුරු කිරීමට Radar සහ සැකසුම් පිටුව නැවත පූරණය කරන්න.

## පුද්ගලික පරිපාලක-පැනල සබැඳිය

`RADAR_ADMIN_URL` මඟින් Costs පැති තීරු කොටසේ පරිශීලකයාට පෙනෙන
Radar අයිතමයට වහාම පසුව **Radar Admin ↗** විකල්පව එක් කරයි. එයට හිතාමතාම
පෙරනිමි අගයක් නොමැත: විචල්යය සකසා නොමැති විට හෝ වලංගු නොවන විට, ස්ථිතික පැති තීරුවේ,
විධාන පුවරුවේ සහ පැති තීරු අභිරුචිකරණ තිරයේ පරිපාලක අයිතමයක් හෝ පුද්ගලික URL එකක් නොමැත.

අගය සේවාදායක පාර්ශ්වයෙන් විසඳා, කළමනාකරණ-සත්යාපිත
`GET /api/settings` ප්රතිචාරය හරහා සත්යාපිත ඩෑෂ්බෝඩ් සැසියකට පමණක් හෝ දේශීය
පිවිසුම්-රහිත ආරම්භක ක්රියාවලියකදී විශ්වාසිත loopback හිමිකරු වෙත පමණක් යොමු කරයි. CLI,
අභ්යන්තර-සේවා සහ manage-scope API-key
සත්යාපනයට එය නොලැබේ. බාහිර සබැඳිය නිර්මාණය කිරීමට පෙර බ්රවුසරය ප්රතිචාරය නැවත වලංගු කරයි;
එය `noopener noreferrer` සමඟ විවෘත වේ.

අක්තපත්ර-රහිත HTTPS tunnel/tailnet URL එකක් භාවිත කරන්න. `http://127.0.0.1:9351` වැනි
loopback SSH forward එකක් සඳහා පමණක් සාමාන්ය HTTP පිළිගනු ලැබේ; අනෙකුත් scheme,
ඇතුළත් කළ අක්තපත්ර, වැරදි ආකෘතියේ URL සහ දුරස්ථ HTTP ගමනාන්ත ආරක්ෂිතව ප්රතික්ෂේප වන අතර
සංචාලනය අක්රියව පවතී.

---

## ආරක්ෂක ආකෘතිය

### Ed25519 නියම බයිට් වලට වඩා අත්සන

පෝෂක ගෙවීම Ed25519 සමඟ අත්සන් කර ඇත. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) මගින් අත්සන තහවුරු කරයි** නිවැරදි ප්‍රතිචාර බයිට්** වයර් — හරහා ලැබුණු ගෙවීම් භාරය සත්‍යාපනයට පෙර කිසි විටෙක නැවත අනුක්‍රමික නොකරනු ඇත, එබැවින් byte-for-byte නැවත-කේතනයකට අත්සන් පරීක්ෂාව නිශ්ශබ්දව අවලංගු කිරීමට හෝ මඟ හැරිය නොහැක. සත්‍යාපන අසාර්ථකත්වය (`invalid_signature`) ගෙවීම් පැටවීම විග්‍රහ කිරීමට හෝ හැඹිලිගත කිරීමට පෙර සමමුහුර්ත කිරීම නවත්වයි.

### Pined public key + භ්‍රමණය

සත්‍යාපනය කරන පොදු යතුරු `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`) වලින් අමුණා ඇත. අද අත්සන් කරන යතුර පළමුව පැමිණේ, සහ නොබැඳි සංචිත යතුරක් ඊට පසුව දැනටමත් අමුණා ඇත, එබැවින් භ්‍රමණයක් සේවාදායක නිකුතුවක් සඳහා රැඳී නොසිටිනු ඇත. කිසියම් අමුණන ලද යතුරක් එහි අත්සන පිළිගන්නා විට සංග්‍රහයක් සත්‍යාපනය කරයි. කරකැවීමේදී, නව අත්සන් කිරීමේ යතුර ඉදිරිපසට ගමන් කරන අතර සෑම හැඹිලි සංග්‍රහයක්ම නැවත අත්සන් කරන තෙක් පැරණි එක පවතී. `RADAR_FEED_PUBKEY` මුළු අරාවම ප්‍රතිස්ථාපනය කරයි, එබැවින් දෙබලකට සංචිත යතුර උරුම නොවේ.

### ගෑරුප්පු-හිතකාමී env අභිබවා යයි

env vars දෙකක් forks සහ self-hosters විසින් සේවාලාභියා පෙරනිමි OmniRoute සේවා — වෙනුවට ඔවුන්ගේම සංග්‍රහය වෙත යොමු කිරීමට ඉඩ දෙයි පහත [සංග්‍රහයක් ස්වයං-සත්කාරක කරන්නේ කෙසේදැයි](#how-to-self-host-a-feed) බලන්න:

| Var                 | අරමුණ                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | සංග්‍රහ පදනම URL (පෙරනිමි `https://radar.omniroute.online`) අභිබවා යයි.                                     |
| `RADAR_FEED_PUBKEY` | අමුණන ලද පොදු යතුර අභිබවා යයි (base64-DER SPKI හෝ PEM), මෙම තනි යතුර සමඟ ගොඩනඟන ලද අරාව ප්‍රතිස්ථාපනය කරයි. |

### අනුවාදය තට්ටුව

`syncRadar()` බාගත කළ නාමාවලියක අත්සන් කළ `version` හැඹිලිගත අනුවාදය සමඟ සංසන්දනය කරයි. `compareVersions()` වරකට `YYYY.MM.DD.n` එක සංඛ්‍යාත්මක සංරචකයක් කියවයි. ඉහළ අනුවාදයක් හැඹිලිය ප්‍රතිස්ථාපනය කරයි. පැරණි හෝ සමාන අනුවාදයක් `{ status: "stale" }` ආපසු ලබා දෙන අතර හැඹිලිගත ගෙවුම් පැටවීම පවතී. එය සේවාදායකයෙකු පැරණි ගෙවීමකට පෙරළීමෙන් සම්මුතියට පත් වූ හෝ වැරදි ලෙස වින්‍යාස කළ සංග්‍රහ අන්ත ලක්ෂ්‍යයක් තබා ගනී. සමාන අනුවාදයක් එකම ස්ථරයක් සමඟ තවමත් `fetchedAt` අලුත් කරයි.

ගැළපෙන අවස්ථා දෙකක් බිම හෝ ඊට පහළින් හැඹිලිය ප්‍රතිස්ථාපනය කරයි:

- `community` ලෙස සේවය කරන ලද නාමාවලියක් එහි අනුවාදය පැරණි වූ විට පවා හැඹිලිගත `live` නාමාවලියක් ප්‍රතිස්ථාපනය කරයි.
- schema v2 නාමාවලියක් හැඹිලිගත schema v1 නාමාවලියක් එකම අනුවාදයක් සහ සේවා කළ ස්ථරයක් සමඟ ප්‍රතිස්ථාපනය කරයි.

### දින දෙකක්, සහ දෙකම තබා ඇත්තේ ඇයි

හැඹිලිගත සංග්‍රහයක් එකිනෙකට වෙනස් දින දෙකක් දරණ අතර, ඒවා ව්‍යාකූල කිරීම දෙකම තබා ගැනීමේ සම්පූර්ණ කාරණය වේ:

| ක්ෂේත්රය      | වෙතින් පැමිණේ        | පිළිතුරු                                     |
| ------------- | -------------------- | -------------------------------------------- |
| `generatedAt` | අත්සන් කළ ආහාර ශරීරය | කොපමණ පැරණි** දත්ත** වේ                      |
| `fetchedAt`   | මෙම ස්ථාපනය ඔරලෝසුව  | මෙම ස්ථාපනය අවසන් වරට හැඹිලිය තහවුරු කරන විට |

මිනිත්තු ගණනකට පෙර ලබා ගත් සංග්‍රහයකට සති ගණනක් පැරණි රූප රැගෙන යා හැක, එබැවින් `fetchedAt` පමණක් ක්‍රියාකරුට උඩ තට්ටුව එහි ඇති මූලික රේඛාවට වඩා නැවුම්ද යන්න පැවසිය නොහැක. දෙකම `radar_feed_cache` හි පවතිනු ඇත, `getRadarCatalog().meta` මගින් ආපසු ලබා දෙනු ලැබේ, සහ `GET /api/radar/status` මගින් වෙන වෙනම වාර්තා කෙරේ. `generated_at` තීරුව පැවතීමට පෙර හැඹිලිගත කරන ලද පේළියක් (සංක්‍රමණය 163) `null` — නොදන්නා ලෙස නැවත කියවනු ලැබේ, ලබා ගැනීමේ කාලය ණයට ගැනීම වෙනුවට. `radar_referrals_cache` සංක්‍රමණය 142 සිට තමන්ගේම `generated_at` තබා ඇත.

ඉහත අනුවාද තට්ටුව `version` සංසන්දනය කරයි, දින දෙකම නොවේ.

උපකරණ පුවරුව `Last fetched` පෙන්වයි. පිරිනැමීම් සහ Intel හැඹිලි ගබඩා කරන්නේ `fetchedAt` පමණි, එබැවින් `GET /api/radar/status` හි ඔවුන්ගේ ඇතුළත් කිරීම් `generatedAt` මඟ හැරේ.

### යෝජනා ක්රමය වලංගු කිරීම

බාගත් බයිට් `RadarFeedSchema` එරෙහිව විග්‍රහ කර වලංගු වේ (`src/lib/radar/feedSchema.ts`, a Zod schema)** පසු** අත්සන තහවුරු කිරීම. යෝජනා ක්‍රම නොගැලපීම `{ status: "invalid_schema" }` ආපසු ලබා දෙන අතර හැඹිලිය ස්පර්ශ නොවී ඉතිරි වේ. හැඹිලිගත පේලෝඩ් සෑම කියවන (`getRadarCatalog()`) — මත ආරක්ෂිතව නැවත වලංගු වේ.

### ප්‍රතිචාර ප්‍රමාණයේ තොප්පිය (10 MB)

`syncRadar()` බලාත්මක කරයි a** 10 MB දෘඩ තොප්පිය** සංග්‍රහ ප්‍රතිචාරයේ — හි අත්සන් කරන ලද සංග්‍රහය KB පරිමාණයේ JSON ලේඛනයක් වේ, එබැවින් මෙයින් පසු ඕනෑම දෙයක් වැරදි ලෙස වින්‍යාස කර ඇති හෝ සතුරු `RADAR_FEED_URL` (හෝ උඩුගං බලා සේවය කරන කසළ) වෙත යොමු කරයි, නීත්‍යානුකූල නාමාවලියක් නොවේ. බලාත්මක කිරීම ද්වි-ස්ථර වේ:

1. `Content-Length` පෙර පියාසර චෙක්පතක් ශීර්ෂකය දැනටමත් තොප්පියට ඉහළින් අගයක් ප්‍රකාශ කරන විට ශරීරය සම්පූර්ණයෙන්ම කියවීම මග හරියි.
2. `Content-Length` නොමැති විට හෝ ශීර්ෂකය කිසි විටෙක විශ්වාස නොකරන සැබෑ ප්‍රමාණය — අඩුවෙන් පෙන්වා දෙන විට පවා ශරීරය කියවන අතරතුර ධාවන-සම්පූර්ණ චෙක්පතක් තොප්පිය බලාත්මක කරයි. සමුච්චිත කුට්ටි එකතු කිරීමෙන් පසුව Ed25519 අත්සන් චෙක්පත සඳහා අවශ්‍ය නියම බයිට් ආරක්ෂා කරයි.

තොප්පිය ඉක්මවීම `{ status: "too_large" }` ආපසු ලබා දෙන අතර හැඹිලිය ස්පර්ශ නොකර ඉතිරි කරයි, අනෙක් සෑම සමමුහුර්ත කිරීමේ අසාර්ථකත්වය (`invalid_signature`, `invalid_schema`, `stale`) ලෙසම විනාශකාරී නොවන රටාවම අනුගමනය කරයි.

---

## සත්කාරක සහ පෝෂණ ගිවිසුම

නිල රේඩාර් ධාරකය ස්ථිතික අඩවියකි. එය අත්සන් කරන ලද JSON ගොනු ප්‍රකාශයට පත් කරන අතර ඒවායේ අන්තර්ගතය පිළිබඳව ඉල්ලීමකට අනුව තීරණයක් නොගනී. OmniRoute එය සංග්‍රහයක් විග්‍රහ කිරීමට හෝ හැඹිලි කිරීමට පෙර Ed25519 අත්සන නිශ්චිත ප්‍රතිචාර බයිට් හරහා සත්‍යාපනය කරයි. [ආරක්ෂක ආකෘතිය](#security-model) බලන්න.

සංග්‍රහ සත්කාරකයකු මෙම ඉල්ලීම්වලට පිළිතුරු දෙයි. නාමාවලිය පමණක් අවශ්ය වේ.

| ඉල්ලීම                      | OmniRoute කියවන දේ                                             |
| --------------------------- | -------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | අත්සන් කළ නිදහස් මාදිලි නාමාවලිය.                              |
| `GET /v1/referrals/latest`  | අත්සන් කරන ලද යොමු සබැඳි සංග්‍රහය.                             |
| `GET /v1/promotions/latest` | අත්සන් කළ ප්‍රවර්ධන සංග්‍රහය.                                  |
| `GET /v1/offers/latest`     | අත්සන් කළ උරුමය සංග්‍රහය පිරිනමයි.                             |
| `GET /v1/intel/latest`      | අත්සන් කළ Intel සංග්‍රහය.                                      |
| `GET /health`               | `starGate` හි තරු දොරටු තත්ත්වය. මෙම ප්‍රතිචාරය අත්සන් කර නැත. |

කොන්ත්රාත්තුව ශීර්ෂ තුනක් භාවිතා කරයි.

| ශීර්ෂකය                      | දිශාව          | කොන්ත්රාත්තුව                                                            |
| ---------------------------- | -------------- | ------------------------------------------------------------------------ |
| `x-omniroute-feed-signature` | ප්රතිචාරය      | සෑම අත්සන් කළ සංග්‍රහයකම, නියම ශරීර බයිට් වල Base64 Ed25519 අත්සන.       |
| `x-omniroute-feed-tier`      | ප්රතිචාරය      | අනුකූලතා ලේබලය. [ස්ථර](#tiers-community-and-live) බලන්න.                 |
| `x-omniroute-radar-schema`   | නාමාවලි ඉල්ලීම | OmniRoute `2` යවයි. නිල ධාරකය එය සමඟ හෝ නැතිව එකම schema v2 ගොනුව සපයයි. |

### අනුවාද සහ ප්‍රකාශන කැඩෙන්ස්

නිල ප්‍රකාශකයා `version` නාමාවලිය ලබා ගන්නේ ප්‍රකාශනයේ UTC මිනිත්තුවෙනි. ආකෘතිය `YYYY.MM.DD.n` වේ, මෙහි `n` 100 සහ මධ්‍යම රාත්‍රියේ සිට ගත වූ මිනිත්තු UTC. පසු මිනිත්තුවක් ඉහළ අනුවාදයක් ලබා දෙයි, එබැවින් සෑම ප්‍රකාශනයක්ම නාමාවලි දත්ත වෙනස් නොවූ විට පවා [අනුවාද තට්ටුව](#version-floor) පසු කරයි. නිල සත්කාරක සමාගම අවම වශයෙන් දිනකට වරක් ප්‍රකාශයට පත් කරයි.

තේරීමෙන් පසු, OmniRoute සෑම පැයකටම එහි හැඹිලිවල වයස පරීක්ෂා කරයි. එය පැය 24කට පසුව නැවතත් නාමාවලිය, ලෙගසි පිරිනැමීම් සහ Intel බාගත කරයි. යොමු කිරීම් සහ උසස්වීම් සඳහා පැය හයක කවුළුවක් ඇත.

### ආකලන නාමාවලි ක්ෂේත්‍ර

`totals.rowSum`, `totals.socialGatedTokensPerMonth` සහ `priceReference` නාමාවලියට විකල්ප එකතු කිරීම් වේ. ඒවායින් එකක් වලංගු කිරීම අසමත් වුවහොත්, සේවාලාභියා එය නොපැමිණෙන ලෙස සලකන අතර තවමත් සංග්‍රහය පිළිගනී. `priceReference` යනු ධන අංක දෙකක්, `yearlyUsd` සහ `lifetimeUsd`, සහ `checkedAt` දිනයක් `YYYY-MM-DD` ආකෘතියෙන් ඇති වස්තුවකි.

### ගේට්ටු සහිත පේළි

නිල ප්‍රකාශකයා විසින් `gates` `rate_only` හි `budget.kind` ලැයිස්තුගත කරන නාමාවලි පේළියක් ලබා දෙන අතර, එය මාසික ප්‍රතිපාදන නොමැත. දොරටු කෝටාව දන්නා විට, පේළිය එය විකල්ප `gatedPoolId` සමඟ `gatedTokensPerMonth` වලින් වෙන වෙනම රැගෙන යයි. OmniRoute එම මුදල භාවිතා කරන්නේ පේළියේ `new-accounts-only` හැර වෙනත් ගේට්ටුවක් ඇති විට පමණි.

---

## ස්ථර: `community` සහ `live`

ස්ථිතික ධාරකය එක් සංග්‍රහයකට අත්සන් කළ ගොනුවක් ප්‍රකාශයට පත් කරයි. සංග්‍රහයක් ලබා ගත හැකි සෑම සේවාදායකයෙකුටම එකම අන්තර්ගතය ලැබේ. ස්ථරය යනු ගැළපෙන ලේබලයකි. සංග්‍රාහකයා නාමාවලිය සහ යොමු කිරීම් සමඟ `community` යවන අතර උසස්වීම්, උරුම පිරිනැමීම් සහ Intel සමඟ `live` යවයි. නාමාවලිය යෝජනා ක්රමය තවමත් අගයන් දෙකම පිළිගනී.

තරු බලාත්මක කිරීම සක්‍රිය සමඟින්, තරු-ගෙවුම් සංග්‍රහයක් සඳහා වන ඉල්ලීමකට වලංගු අවසර පත්‍රයක් අවශ්‍ය වේ. වලංගු අවසර පත්‍රයක් නොමැතිකම සඳහා වන ඉල්ලීම සේවාව ප්‍රතික්ෂේප කරන්නේ නම්, සමමුහුර්තකරණයට `star_required` ආපසු ලබා දී පවතින හැඹිලිය තබා ගත හැක.

### OmniRoute සේවය කරන ලද ස්ථරය කියවන ආකාරය

සේවය කරන ලද ස්ථරය `x-omniroute-feed-tier` ප්‍රතිචාර ශීර්ෂයෙන් පැමිණේ. නිල ධාරකයෙහි, අත්සන් කළ නාමාවලියෙහි `live` සහ ශීර්ෂකය `community` යැයි කියනු ලැබේ. OmniRoute ශීර්ෂකය විශ්වාස කරයි.

නාමාවලිය සහ යොමු කිරීම් සඳහා, `parseServedTierHeader()` `community` හෝ `live` පිළිගනී. ශීර්ෂකය අස්ථානගත වී හෝ අවලංගු නම්, නාමාවලි කියවනය අත්සන් කරන ලද ශරීරයේ `tier` ක්ෂේත්‍රය භාවිතා කරන අතර යොමු පාඨකයා `community` භාවිතා කරයි. OmniRoute විසඳන ලද අගය හැඹිලිගත කර එය උපකරණ පුවරුවේ පෙන්වයි.

ප්‍රවර්ධන සඳහා ශීර්ෂයේ `live` අවශ්‍ය වන අතර වෙනත් ඕනෑම අගයක් සඳහා `wrong_tier` ආපසු ලබා දෙන්න. Legacy පිරිනැමීම් සහ Intel ශීර්ෂකය කියවන්නේ නැත. ඔවුන් අත්සන් කළ සංග්‍රහය පිළිගත් පසු `live` ගබඩා කරයි.

---

## තරු අගුළු හැරීම

Feed හි `GET /health` මඟින් `mode` (`off` හෝ `enforce`) සහ
`enforceAfter` (වේලා මුද්රාවක් හෝ `null`) සමඟ `starGate` වාර්තා කරයි. Gate එක දැනට
`off` වේ. ප්රවේශය වෙනස් වන්නේ feed සේවාදායකය `mode` `enforce` ලෙස සකසා,
`enforceAfter` වේලා මුද්රාවක් තිබේ නම් එය ළඟා වූ පසුව පමණි. `enforceAfter` `null` ලෙස
සකසා ඇති විට, enforcement වහාම ආරම්භ වේ.

Enforcement ආරම්භ වූ පසු, සජීවී catalog යාවත්කාලීන, promotions, offers සහ Intel
සඳහා [OmniRoute GitHub repository](https://github.com/cheaper-inference/OmniRoute) වෙත
තරුවක් ලබා දී තිබිය යුතුය. පොදු පිටු, catalog එකතුව සහ ක්රමවේදය, referrals සහ feed
health තරුවක් නොමැතිව විවෘත වේ. Release catalog එකද තවදුරටත් ලබා ගත හැකිය. Routing,
`/v1/models` සහ `auto` release catalog එක භාවිත කරයි.

### අධිකාරය ලබා දීම සහ සත්යාපනය

1. Unlock card එක දිස් වූ විට Radar හෝ Free Tiers dashboard මත **Unlock with GitHub** තෝරන්න. Terminal එකක, `omniroute radar star` ධාවනය කරන්න.
2. [github.com/login/device](https://github.com/login/device) හි පෙන්වන code එක ඇතුළත් කර device එකට අවසර දෙන්න. GitHub device flow එක OAuth scopes කිසිවක් ඉල්ලා නොසිටී.
3. OmniRoute token එක Radar feed සේවාදායකයට යවයි. Radar ඔබේ තරුව පරීක්ෂා කර, අත්සන් කළ pass එකක් ආපසු ලබා දෙයි. පරීක්ෂාව සාර්ථක වී sync සක්රීය කර තිබේ නම්, dashboard එක sync නැවත උත්සාහ කරයි. Radar හට තරුව සොයාගත නොහැකි නම්, repository එකට තරුවක් ලබා දී **Check again** තෝරන්න, නැතහොත් ගබඩා කර ඇති token එක නැවත භාවිත කිරීමට `--recheck` භාවිත කරන්න.

Code එක ඉල්ලා ගැනීමට OmniRoute `POST https://github.com/login/device/code` වෙත
අමතන අතර token එක සඳහා poll කිරීමට `POST https://github.com/login/oauth/access_token`
වෙත අමතයි. Radar repository-star පරීක්ෂාව තම feed සේවාදායකය මත සිදු කරයි. Sync අතරතුර,
feed එක pass එක කල් ඉකුත් වී ඇති බව වාර්තා කළ විට හෝ කල් ඉකුත්වීමට ආසන්න වූ විට,
OmniRoute pass එක අලුත් කිරීමට උත්සාහ කරයි.

### ගබඩා කිරීම සහ ඉවත් කිරීම

OmniRoute pass, GitHub token, login සහ pass expiry දේශීය
SQLite `radar_settings` වගුවේ ගබඩා කරයි. `STORAGE_ENCRYPTION_KEY` සකසා ඇති විට,
එය pass සහ token විවේකයේදී encrypt කරයි. එම key එක නොමැති විට, ඒවා plaintext ලෙස
ගබඩා කරයි. Feed සේවාදායකය token හෝ pass ස්ථිරව ගබඩා නොකරයි.

අධිකාරය ඉවත් කිරීමට, `omniroute radar star --forget` ධාවනය කරන්න, නැතහොත්
dashboard වෙත සත්යාපිත `DELETE /api/radar/star` යවන්න. දෙකම ගබඩා කර ඇති
pass සහ token, login සහ pass expiry සමඟ මකා දමයි. Radar sync අක්රිය කිරීමෙන්ද
ඒවා මකා දැමේ.

### CLI විකල්ප

| විකල්පය     | හැසිරීම                                                      |
| ----------- | ------------------------------------------------------------ |
| `--status`  | වත්මන් unlock තත්ත්වය පෙන්වන්න.                              |
| `--forget`  | දේශීය අධිකාරය හිස් කරන්න.                                    |
| `--recheck` | ගබඩා කර ඇති token එක සමඟ තරුව නැවත සත්යාපනය කරන්න.           |
| `--json`    | ප්රතිඵලය JSON ලෙස ලියන්න. Device prompt එක stderr වෙත යවන්න. |

එක් invocation එකකට `--status`, `--forget` හෝ `--recheck` වලින් එකක් භාවිත කරන්න.
`--json` ඒවායින් ඕනෑම එකක් සමඟ ඒකාබද්ධ කළ හැකිය.

### දේශීය dashboard routes

මෙම routes සඳහා සත්යාපනය සහ සක්රීය `RADAR_ENABLED` flag එකක් අවශ්ය වේ.

| Method   | Route                     | හැසිරීම                                                    |
| -------- | ------------------------- | ---------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Device authorization ආරම්භ කර user code එක ආපසු ලබා දෙන්න. |
| `POST`   | `/api/radar/star/poll`    | Authorization සඳහා poll කර තරුව සත්යාපනය කරන්න.            |
| `POST`   | `/api/radar/star/recheck` | සුරකින ලද token එක භාවිත කර තරුව සත්යාපනය කරන්න.           |
| `DELETE` | `/api/radar/star`         | සුරකින ලද අධිකාරය හිස් කරන්න.                              |

---

## කියවීමේ වේලාවේ overlay ඒකාබද්ධ කිරීමේ නීති

`applyFeed()` (`src/lib/radar/applyFeed.ts`) විසින් හැඹිලිගත feed එක ස්ථිතික මූලික දත්ත මත **කියවීමේ වේලාවේදී**, `getRadarCatalog()` තුළ ඒකාබද්ධ කරයි. මූලික අරාව (`FREE_MODEL_BUDGETS`) කිසිවිටෙක වෙනස් නොකෙරේ — සෑම ඇමතුමකදීම `MergedEntry[]` එකක් අලුතින් ගණනය කෙරේ.

ප්රමුඛතා අනුපිළිවෙළින් නීති හතරක්:

1. **Feed එක කිසිවිටෙක දේශීය override එකක් අභිබවා නොයයි.** එක් ක්ෂේත්රයක් අනුව: ක්රියාකරු entry එකක ක්ෂේත්රයක් අභිරුචිකරණය කර තිබේ නම් (`localOverrides` map, `provider:modelId` අනුව යතුරුගත කර ඇත), එම නිශ්චිත ක්ෂේත්රය සඳහා feed හි අගය මඟහැරේ — ක්රියාකරුගේ අගය ජය ගනී.
2. **`enabled: false` මඟින් entry එක අක්රිය වන අතර, එහි මූලාශ්රයද සටහන් වේ.** Feed entry එකක් entry එකක් අක්රිය කළ විට, ඒකාබද්ධ ප්රතිඵලය මත `enabled: false` සහ `disabledBy: "radar"` සකසනු ලැබේ. එමඟින් entry එක ලබාගත හැකි තත්ත්වයේ සිට අක්රිය තත්ත්වයට ගියේ **ඇයි** යන්න UI එකට පැහැදිලි කළ හැක.
3. **Feed එකෙහි නොමැති පරිශීලක-එකතු කළ entry එකක් නොවෙනස්ව පවතී.** මූලික දත්තවල පමණක් පවතින (හෝ දේශීයව එකතු කළ) සහ ඊට අනුරූප feed entry එකක් නොමැති entry නොවෙනස්ව පසුකර යවනු ලැබේ.
4. **Tombstone කළ entry එකක් කිසිවිටෙක නැවත ප්රතිස්ථාපනය නොවේ.** ක්රියාකරු entry එකක් පැහැදිලිව මකා තිබේ නම් (`tombstones` set), පසු සංස්කරණයකදී feed එක එම `provider:modelId` නැවත එක් කළත් එය නැවත ගෙන එන්නේ නැත.

සංස්කරණය කළ හැකි ක්ෂේත්ර සහ tombstone දත්ත `radar_local_model_state` තුළ ස්ථිරව සුරැකේ (`153_radar_local_model_state.sql` migration). පොදු DB adapter එක (`src/lib/db/radar.ts`) එම පේළි `applyFeed()` භාවිත කරන `localOverrides` map සහ `tombstones` set බවට පරිවර්තනය කරයි; නිෂ්පාදන `getRadarCatalog()` මඟින් flag, cache සහ schema gates සාර්ථකව පසු කළ පසු එම තත්ත්වය පූරණය කරයි. ක්රියාකරුට සංස්කරණය කළ හැක්කේ `displayName` සහ `enabled` පමණි. Provider/model අනන්යතාව, feed provenance, quota, capabilities, ToS සහ setup දත්ත මෙම surface එක හරහා ලිවිය නොහැක.

Dashboard එක දේශීය ක්රියා හතරක් සපයයි:

- **සංස්කරණය** මඟින් දේශීය display name සහ enabled තත්ත්වය වෙනස් කරයි.
- **දේශීය වෙනස්කම් යළි පිහිටුවීම** මඟින් tombstone එකක් වෙනස් නොකර සංස්කරණය කළ හැකි ක්ෂේත්ර දෙකම හිස් කරයි.
- **සඟවන්න** මඟින් tombstone එකක් සාදයි, එබැවින් පසුව ලැබෙන feed යාවත්කාලීනවලට එම පේළිය නැවත නිර්මාණය කළ නොහැක.
- **ප්රතිස්ථාපනය** මඟින් tombstone එක ඉවත් කරයි; වෙනම සුරැකී ඇති override එකක් තිබේ නම් එය තවදුරටත් බලපැවැත්වේ.

Feed එකේ `enabled: false` ආරක්ෂක ව්යතිරේකය ලෙස පවතී: එය යල්පැනගිය දේශීය `enabled: true` අගයකට වඩා ප්රමුඛ වේ, ඒකාබද්ධ entry එක අක්රියව තබා ගනී, සහ `disabledBy: "radar"` සටහන් කරයි.

Catalog ප්රකාශන `schemaVersion: 2` භාවිත කරයි. `contextWindow` සහ `tools`, `vision`, `thinking` යන සෑම එකක්ම ස්වාධීනව `number | null` / `boolean | null` වේ: `null` යනු නොදන්නා බවයි, `false` යනු D16 මඟින් තහවුරු කළ නිල provider මූලාශ්රයක් මඟින් එම හැකියාව නොමැති බව පැහැදිලිව ප්රකාශ කර ඇති බවයි. අභ්යන්තර OmniRoute registry/model-spec flags feed facts බවට සෘජුව ප්රවර්ධනය නොකෙරේ. Client එක v1 snapshots තවමත් පිළිගනී; පැරණි builder එක නොමැති බව දැක්වීමට `false` placeholder එකක් භාවිත කළ බැවින්, v1 `false` unknown බවට සාමාන්යකරණය වන අතර v1 `true` factual ලෙස පවතී. නොදන්නා schema versions fail closed වන අතර අවසන් වලංගු cache එක තවදුරටත් ලබාගත හැක. non-null context/capability එකක් සහිත සෑම v2 model එකක්ම credential-free HTTPS `metadataEvidenceUrls[]` එකක් රැගෙන යා යුතුය; එසේ නොමැති නම් schema validation අසාර්ථක වන අතර cache එක ප්රතිස්ථාපනය නොකෙරේ. Catalog table එක තත්ත්ව තුනම `✓`, `✕` සහ `?` ලෙස පෙන්වයි.

### මඟපෙන්වන සංයෝජන සහ MCP ප්රවේශය

තහවුරු කළ `familyId` අගයන් කියවීමේ වේලාවේ overlay එක හරහා පවතින අතර, ඒවා pure `buildRadarComboSuggestions()` module එක (`src/lib/radar/comboSuggestions.ts`) මෙහෙයවයි. Family එකක් යෝජනා කරන්නේ සක්රිය connections සහිත, නිශ්චිත curated model ID එක ප්රකාශ කරන වෙනස් providers දෙකක්වත් ඇති විට පමණි. අක්රිය models, අක්රිය providers, නැති model IDs, එක් සාමාජිකයෙකු පමණක් ඇති families සහ අපැහැදිලි alias/prefix matches fail closed වේ. යෝජනා දැනට පවතින `priority` strategy එක භාවිත කරමින්, නැවත නැවත ලැබෙන විශාලතම මාසික budget එක පළමුව එන ලෙස අනුපිළිවෙළගත කරයි; UI එක ඒවා නිර්මාණය කරන්නේ `POST /api/combos` හරහා පමණි.

මඟපෙන්වන UI එක `/dashboard/radar/combos` හි පවතී. එය කියවන්නේ දේශීය `GET /api/radar/catalog` සහ `GET /api/combos/builder/options` endpoints පමණි. එය කිසිවිටෙක Radar sync ක්රියාත්මක නොකරයි, provider credentials කියවන්නේ නැත, හෝ combo database වෙත සෘජුව ලියන්නේ නැත.

MCP clients හට `omniroute_radar_catalog` (`read:radar`) සමඟ එකම දේශීය projection එක කියවිය හැක. විකල්ප `provider`, `familyId` සහ `enabledOnly` filters එක දේශීය `GET /api/radar/catalog` කියවීමකින් පසුව ඇගයීමට ලක් කෙරේ. එහි සීමිත output එකට catalog metadata සමඟ provider/model, display name, `familyId`, quota, capabilities, enabled state, origin සහ `disabledBy` ඇතුළත් වේ; setup URLs, steps, connections, e-mail addresses, keys සහ referral data කිසිවිටෙක ආපසු ලබා නොදේ. මෙම tool එක read-only වන අතර කිසිවිටෙක `/api/radar/sync` invoke නොකරයි.

හැඹිලිගත feed එක ස්ථාපිත catalog එකට වඩා පැරණි නම්, `meta.olderThanRelease` `true` වන අතර, tool එක දේශීය overrides සහ tombstones යෙදූ ස්ථාපිත catalog එකේ models ආපසු ලබා දෙයි.

### Provenance සලකුණු

සෑම ඒකාබද්ධ entry එකක්ම UI එක badge එකක් ලෙස පෙන්වන `origin` field එකක් රැගෙන යයි:

- `"baseline"` — ස්ථිතික release catalog එකෙන් කිසිදු වෙනසක් නොමැතිව පැමිණේ.
- `"radar"` — එක් ක්ෂේත්රයක් හෝ වැඩි ගණනක් feed එක මඟින් යාවත්කාලීන කර ඇත.
- `"local"` — ක්රියාකරුට මෙම entry මත අවම වශයෙන් එක් දේශීය override එකක් ඇත (rule 1 අනුව, feed එක කුමක් පැවසුවද දේශීය overrides සෑම විටම feed එකට වඩා ප්රමුඛ වේ).

---

## දේශීය surfaces — කිසිවිටෙක feed proxy එකක් නොවේ

පහත දේශීය Radar route පවුල් `src/app/api/radar/` යටතේ ඇති UI සඳහා පසුබලය සපයයි:

| Route                                 | Method | Purpose                                                                                                                                     |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | දේශීය cache එකෙන් ඒකාබද්ධ catalog එක (`getRadarCatalog()`) ආපසු ලබා දෙයි.                                                                   |
| `/api/radar/sync`                     | POST   | server-side ලෙස `syncRadar()` ක්රියාත්මක කරයි; එහි ප්රතිඵල status එක ආපසු ලබා දෙයි.                                                         |
| `/api/radar/settings`                 | GET    | `{ optIn }` ආපසු ලබා දෙයි.                                                                                                                  |
| `/api/radar/settings`                 | POST   | `{ optIn: boolean }` වෙතින් opt-in තත්ත්වය සකසයි.                                                                                           |
| `/api/radar/referrals`                | GET    | දේශීය cache එකෙන් `{ fixed, campaigns, tier }` ආපසු ලබා දෙයි — පහත [Referral links](#referral-links-free-credits) බලන්න.                    |
| `/api/radar/promotions`               | GET    | දේශීය promotions cache එකෙන් `{ promotions, meta }` ආපසු ලබා දෙයි.                                                                          |
| `/api/radar/promotions/sync`          | POST   | opt-in කර ඇති විට server-side ලෙස `syncRadarPromotions()` ක්රියාත්මක කරයි.                                                                  |
| `/api/radar/promotions/{id}/feedback` | POST   | Radar sync සඳහා opt-in කර ඇති විට නිර්නාමික `works` හෝ `ended` ඡන්දයක් ඉදිරිපත් කරයි.                                                       |
| `/api/radar/offers`                   | GET    | පැරණි offers cache එකෙන් සක්රිය entries ආපසු ලබා දෙයි.                                                                                      |
| `/api/radar/offers/sync`              | POST   | opt-in කර ඇති විට server-side ලෙස `syncRadarOffers()` ක්රියාත්මක කරයි.                                                                      |
| `/api/radar/intel`                    | GET    | සත්යාපිත දේශීය Intel සහ එහි cache metadata ආපසු ලබා දෙයි.                                                                                   |
| `/api/radar/intel/sync`               | POST   | opt-in කර ඇති විට server-side ලෙස `syncRadarIntel()` ක්රියාත්මක කරයි.                                                                       |
| `/api/radar/status`                   | GET    | රහස්ය දත්ත නොමැතිව catalog, referrals, offers සහ Intel සඳහා කියවීමට පමණක් ඇති දේශීය settings/cache තත්ත්වය ආපසු ලබා දෙයි.                   |
| `/api/radar/sync-all`                 | POST   | catalog, referrals, පැරණි offers, promotions සහ Intel සඳහා server-side sync ක්රියාත්මක කරයි. සෑම feed එකක් සඳහාම status එකක් ආපසු ලබා දෙයි. |
| `/api/radar/local-model-state`        | GET    | සංස්කරණ/ප්රතිස්ථාපන controls සඳහා සුරකින ලද overrides සහ tombstones ලැයිස්තුගත කරයි.                                                        |
| `/api/radar/local-model-state`        | PATCH  | සත්යාපිත `displayName`/`enabled` override fields සකසයි හෝ ඉවත් කරයි.                                                                        |
| `/api/radar/local-model-state`        | PUT    | `{ provider, modelId, tombstoned }` සමඟ tombstone එකක් සාදයි හෝ ඉවත් කරයි.                                                                  |
| `/api/radar/local-model-state`        | DELETE | ඕනෑම tombstone එකක් පවත්වා ගනිමින් සංස්කරණය කළ හැකි override fields ඉවත් කරයි.                                                              |

බ්රවුසරය දේශීය OmniRoute server සමඟ සන්නිවේදනය කරයි. Feed downloads server-side ලෙස
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` සහ
`intelSync.ts` තුළ ක්රියාත්මක වේ.

සියලුම Radar endpoints සඳහා `RADAR_ENABLED` off කර ඇති විට `404` ආපසු ලබා දෙයි (ඉහත
[Flag](#flag-radar_enabled-default-off) බලන්න), සහ repo-wide error-sanitization rule
(`docs/security/ERROR_SANITIZATION.md`) අනුව route error responses
`buildErrorBody()`/`sanitizeErrorMessage()` හරහා යොමු කරයි.

### Authentication

සියලුම Radar endpoints සඳහා `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) හරහා authentication අවශ්ය වේ — dashboard session cookie එකක් හෝ management-scoped
API key එකක්; `/api/settings/*` හි ඉතිරි කොටස් ආරක්ෂා කරන එකම gate එක මෙයයි. Flag-off
`404` පරීක්ෂාව සෑම විටම auth check එකට **පෙර** ක්රියාත්මක වන බැවින්, `RADAR_ENABLED`
off කර ඇති install එකක් surface එක නොපවතින බව දැන ගැනීමට පමණක් auth prompt එකක් නොපෙන්වා byte-identical ලෙස පවතී;
flag එක on කළ පසු, authentication නොමැති request එකකට කිසිදු DB read හෝ
write එකකට පෙර `401` ලැබේ.

`GET /api/free-tier/summary` dashboard එක භාවිත කරන free-tier catalog එක සපයයි.
වත්මන් Radar overlay එක සෑම caller කෙනෙකුටම ලබා ගත හැක. වත්මන් overlay එකක් නොමැති විට
release catalog එක fallback එක ලෙස සේවය කරයි.
පවතින totals සහ `perModel` `?excludeTosAvoid=1` ට ගරු කරයි. Instance එකේ usage
සහ ඉතිරි tokens ලබා ගත හැක්කේ authentication ඇති විට පමණි.

- `source` මඟින් නාමාවලියේ `kind` (`release` හෝ `radar`), `version`,
  `generatedAt`, සහ UTC හි `servedAt` ලබා දෙයි. Release එකක් සඳහා `version` යනු `null` වන අතර,
  `generatedAt` යනු release නාමාවලියේ සංස්කරණ දිනයයි.
- `realTokens` මඟින් සුදුසුකම් ලබන පුනරාවර්තන ටෝකන් ගණනය කරයි. සෑම හවුල් කෝටාවක්ම එක් වරක් පමණක් ගණනය කරන අතර,
  ToS-`avoid` ඇතුළත් කිරීම් ඉවත් කරයි. `socialGatedTokens` මඟින් සමාජ ද්වාර පිටුපස ඇති වෙනම එකතුව වාර්තා කරයි.
  දෙකම සේවාගත නාමාවලිය භාවිත කරන අතර, විමසුම් පෙරහන නොසලකා පොදු ප්රධාන සංඛ්යා නීති යොදයි.
- `rowSum` තුළ `row-sum-v1` ක්රමය, `liveTokens`, `retiredTokens`,
  `totalTokens`, සහ `retiredShare` අඩංගු වේ. සුදුසුකම් ලබන අවසන් වූ දීමනාද ඇතුළුව,
  එය පේළියෙන් පේළියට පුනරාවර්තන කෝටා එකතු කරයි. `rowSumSource` මඟින් feed එක හෝ release ගණනය හඳුනා ගනී.
  නොමැති හෝ සහාය නොදක්වන feed ක්රමයක් release ගණනය භාවිත කරයි. `rowSumSource`
  `source.kind` සමඟ ගැළපෙන විට පමණක් සේවාදායකයන් `realTokens` සමඟ row sum එක පෙන්විය යුතුය.
- සේවාගත Radar feed එකේ වලංගු reference එකක් ඇතුළත් වූ විට `priceReference` යනු `{ yearlyUsd, lifetimeUsd, checkedAt }` වේ.
  වෙනත් අවස්ථාවල එය `null` වේ. `checkedAt` `YYYY-MM-DD` ආකෘතිය භාවිත කරයි.
- සෑම `perModel` පේළියකම, නිකුත් කළ නොමිලේ-මාදිලි නාමාවලියේ සාමාජිකත්වය සඳහා `inRelease` ද,
  දේශීය registry හි provider සාමාජිකත්වය සඳහා `routable` ද ඇතුළත් වේ.
- `activePromotions` මඟින් දේශීය promotions cache එකෙන් `{ tokens, count, nextExpiry, asOf }` වාර්තා කරයි.
  Radar අක්රීය නම් හෝ cache එක ලබාගත නොහැකි නම් එය `null` වේ.
  සුදුසුකම් නීති [Promotions](#promotions) යටතේ ලැයිස්තුගත කර ඇත.

### promotion lead එකක් යවන ආකාරය

provider offer එකක් ගැන අපට දැනුම් දීමට [GitHub හි Radar promotion lead පෝරමය](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
භාවිත කරන්න. provider නාමය, එහිම වෙබ් අඩවියේ offer සබැඳිය, සහ
offer එකට ඇතුළත් දේ ඇතුළත් කරන්න. provider සතුව offer පිටුවක් නොමැති නම්, එහි මුල් පිටුවට සබැඳියක් යොදා,
විස්තර තුළ offer එක දුටුවේ කොතැනදැයි පැහැදිලි කරන්න.

ඔබ එය දන්නේ නම් අවසන් දිනයද, offer එක දුටුවේ කොතැනද යන්නද, ඔබ සතුව ඇත්නම් වෙනම මූලාශ්ර සබැඳියක්ද එක් කරන්න.
තහවුරු කිරීම් දෙකම සම්පූර්ණ කරන්න. ත්යාග සලකුණු කොටුව විකල්පයකි.
යොමු සබැඳිය සහ යොමු වැඩසටහන් කොන්දේසි යන ක්ෂේත්ර දෙකම විකල්ප සහ පොදු වේ.

ඕනෑම offer එකක් ප්රකාශයට පත් කිරීමට පෙර සෑම lead එකක්ම පුද්ගලයෙකු විසින් පරීක්ෂා කරයි.

### Offers club ප්රතිපත්තිය

1. පළ කිරීමක් යනු lead එකක් මිස සාක්ෂියක් නොවේ. ලැයිස්තුවට එක් කිරීමට පෙර අපි සෑම offer එකක්ම පරීක්ෂා කරමු. එය provider ගේම වෙබ් අඩවියේ හමු වුවහොත්, එයට "සත්යාපිත" ලාංඡනයක් සහ අප පරීක්ෂා කළ දිනය එක් වේ. එය එහි සොයාගත නොහැකි වුවද, සත්යාපනය කර නොමැති බව සලකුණු කර ලැයිස්තුවට එක් කළ හැක.
2. ඇතුළත් වන්නේ: ලියාපදිංචි වීමේ credits, පුනරාවර්තන credits, කාල සීමා කළ promotions, සීමිත කාලයක් සඳහා නොමිලේ වන models, provider ගේ නිල referral වැඩසටහනෙන් ලැබෙන bonuses, සහ අප විසින්ම සාකච්ඡා කළ deals ය.
3. කිසිවිටෙක ඇතුළත් නොවන්නේ: තෙවන පාර්ශ්ව codes, හවුල් keys, කෙටි කළ links, provider ගේ domain එකෙන් පිටත links, ගිණුම් කිහිපයක් භාවිත කිරීමේ උපක්රම, billing හි හිඩැස්, "ඔබේ wallet එක සම්බන්ධ කරන්න" offers, සහ තෙවන පාර්ශ්ව software අවශ්ය වන ඕනෑම දෙයක් ය. සැබෑ offers පමණි. උපක්රම නැත.
4. සමහර links referral links වේ. බොහෝ ඒවා අපගේ ඒවාය. ඔබ අප අනුමත කරන offer එකක් යෝජනා කර, ඔබගේම referral link එකද එය සමඟ යවන්නේ නම්, වැඩසටහනේ කොන්දේසි පොදු පළ කිරීමට ඉඩ දෙන තාක්, එම offer එකේ ඔබගේ link එක දින 7ක් පෙන්වමු. ඉන්පසු offer එක අපගේ link වෙත හෝ නිල පිටුව වෙත ආපසු යයි. සෑම referral link එකකම බොත්තම අසල "Referral link" යනුවෙන් සඳහන් වන අතර, නිල link එකද එයට අසල පෙන්වයි. අපි ලැයිස්තුගත කරන්නේ පොදු පළ කිරීමට ඉඩ දෙන කොන්දේසි සහිත referral වැඩසටහන් පමණි.
5. Promotions අපගේ නොමිලේ-ටෝකන් සංඛ්යා වෙනස් නොකරයි. Promotion එකක් සක්රීයව තිබෙන විට, එය නිල සංඛ්යාවට ඉහළින් ලේබල් කළ අමතර අගයක් ලෙස පෙන්වනු ලබන අතර, promotion එක අවසන් වූ විට ඉවත් වේ. එම අමතර අගයට ගණනය වන්නේ provider විසින් ටෝකන් ලෙස සඳහන් කරන promotions පමණි. Dollar credits dollars ලෙසම පවතී.
6. Bots කරන්නේ offers සොයා ගැනීම පමණි. එක් එක් offer එක පුද්ගලයෙකු විසින්, එකින් එක, අනුමත කරයි. එය කල් ඉකුත් වූ විට හෝ අප පරීක්ෂා කළ පිටුව පිටපිට දෙවරක් ක්රියා නොකරන විට පමණක් bot එකක් offer එකක් ඉවත් කරයි.
7. පෙරනිමියෙන් lead එකක් යැවූ පුද්ගලයාගේ නම, handle එක හෝ පෙළ අපි තබා නොගනිමු. ත්යාගයක් අවශ්යද? Lead පෝරමයේ කොටුව සලකුණු කරන්න, ඔබගේ referral link එක එක් කරන්න, නැතහොත් දෙකම කරන්න. වලංගු බව තහවුරු වන offer එකක් යැවූ පළමු පුද්ගලයාට offer එක සජීවී වූ පසු ත්යාගයක් ලැබේ. ඔබ යවන referral link එක දින 7ක් offer එකේ පවතී (4 වන කරුණ බලන්න), එය හරහා සිදුවන sign-ups සඳහා වැඩසටහන ගෙවන ඕනෑම දෙයක් ඔබට ලැබේ. අනෙකුත් issue එක මෙන්ම referral ක්ෂේත්ර දෙකම පොදු වේ.
8. ඕනෑම කෙනෙකුට offer එකක් "ක්රියා කරයි" හෝ "අවසන්" ලෙස සලකුණු කළ හැක. ගණන් card එකේ පෙන්වන අතර, අපි offer එක නැවත පරීක්ෂා කරන සෑම අවස්ථාවකම මුල සිට ආරම්භ වේ. "අවසන්" ඡන්ද තුනක් හෝ වැඩි ගණනක්, "ක්රියා කරයි" ඡන්ද අභිබවා ගිය විට, offer එක අපගේ පරීක්ෂණ ලැයිස්තුවේ ඉදිරියට ගෙන, "අපි පරීක්ෂා කරමින් සිටිමු" යන සටහන එක් කරයි. ඡන්ද කිසිවිටෙක offer එකක් ඉවත් නොකරයි. ඡන්දය දුන්නේ කවුරුන්දැයි අපි ගබඩා නොකරමු. ඡන්දයක තබාගන්නේ scrambled ID එකක් පමණක් වන අතර, අනිසි භාවිතයට එරෙහි සීමාව මඟින් ඔබගේ IP ලිපිනයේ scrambled ආකාරයක් මිනිත්තු 10ක් තබා ගනී.

## ප්රවර්ධන

අත්සන් කළ **Promotions** පෝෂකයෙන් ලැබෙන දීමනා බැලීමට Radar හි **Promotions** විවෘත කරන්න
`GET /v1/promotions/latest`. ඩෑෂ්බෝඩ් පිටුව `/dashboard/radar/offers` වේ. එය දීමනා ඒවායේ අවසන්
වේලාවට ළඟා වූ විට සඟවන අතර, පෝෂකය මඟින් ආරම්භක සහ අවසන් දින සපයන්නේ නම් ඒවා පෙන්වයි.

සෑම කාඩ්පතකම අවශ්ය කොන්දේසි ලැයිස්තුගත කරයි. ඒවාට අවශ්ය කාඩ්පතක් හෝ දුරකථන අංකයක් වැනි
සීමා ඇතුළත් වේ. සැපයුම්කරුවෙකුගේ මෙවලම තුළ පමණක් ලබාගත හැකි දීමනාවල **මෙවලම තුළ පමණක්**
බැජය දක්වයි. `verified` මත පදනම්ව කාඩ්පත් **සැපයුම්කරුගේ පිටුවේ සත්යාපනය කර ඇත** හෝ
**සත්යාපනය කර නැත** ලෙස පෙන්වයි. පරීක්ෂා කළ දිනය පරීක්ෂා කිරීමේ ක්රමය අනුව වෙන වෙනම
**සැපයුම්කරුගේ පිටුවේ පරීක්ෂා කළේ** හෝ **අතින් පරීක්ෂා කළේ** යන්නෙන් පසුව පෙන්වයි.
ඩොලර්වලින් සඳහන් කළ ණය ඩොලර්වලින්ම පෙන්වයි.
කාඩ්පතක යොමු සබැඳියක් ඇති විට, **ලියාපදිංචි වන්න** අසල **යොමු සබැඳිය** පෙන්වයි.
**නිල පිටුව (යොමු කිරීමක් නැත)** සබැඳිය ද එයට යාබදව ඇත.

දේශීය හැඹිලිය පූරණය කිරීමට බ්රවුසරය `GET /api/radar/promotions` කියවයි. එයට
`POST /api/radar/promotions/sync` හරහා නැවුම් කිරීමක් ඉල්ලා සිටිය හැක.
`syncRadarPromotions()` අවසර ලබා දීමෙන් පසු පෝෂකය බාගත කර, ගෙවීමේ අත්සන සත්යාපනය කිරීමෙන්
පසු payload එක විග්රහ කර හැඹිලිගත කරයි. පැයකට වරක් ක්රියාත්මක වන උපලේඛකය ප්රවර්ධන හැඹිලිය
අවම වශයෙන් පැය හයක් පැරණි වූ විට එය නැවුම් කරයි. සමාන පෝෂක අනුවාදයක් ලබාගත් වේලාව යාවත්කාලීන
කරයි. නැවුම් කිරීම අසාර්ථක වුවද හැඹිලිය ලබාගත හැකිව පවතී.

`GET /api/free-tier/summary` සක්රිය ප්රවර්ධන වෙන වෙනම `activePromotions` තුළ ගණනය කරයි.
දීමනාවක් සුදුසුකම් ලබන්නේ එය ආරම්භ වී ඇති විට, අනාගත අවසන් දිනයක් ඇති විට, API ටෝකන සපයන විට සහ
කිසිදු සීමාවක් නොමැති විටය. එකතුව දෛනික, මාසික සහ එක්වර ටෝකන ප්රමාණ පිළිගනී. දෛනික
ප්රමාණ සඳහා දින 30ක් භාවිත කරයි. සෑම සැපයුම්කරුවෙකු සඳහාම එකතුව සුදුසුකම් ලබන විශාලතම
ප්රමාණය ගනී. සත්යාපන තත්ත්ව දෙකටම සුදුසුකම් ලැබිය හැක. පුනරාවර්තන අගය, `rowSum` සහ
`socialGatedTokens` නිදහස්-ස්ථර නාමාවලියෙන් ගණනය කරයි.

## Radar Intel, සහායක ලාංඡනය සහ CLI

Intel යනු `GET /v1/intel/latest` හි ඇති අත්සන් කරන ලද artifact එකකි. වසා ඇති `RadarIntelFeedSchema` මඟින්
පිළිගනු ලබන්නේ තහවුරු කළ සැසඳීම්වලින් පෞද්ගලික curator විසින් ලබාගත් Radar සතු ELO ශ්රේණිගත කිරීම් සහ අත්සන් කළ catalog snapshot වලින්
ලබාගත් catalog වයස/ගණන් වෙනස්කම් පිළිබඳ සත්ය දත්ත පමණි. ක්රමවේදය ආරම්භක rating 1000 සහ K=32 ලෙස ස්ථිර කර ඇත. කිසිදු සැසඳීමක් තහවුරු කර නොමැති විට හිස් ශ්රේණිගත කිරීමක් වලංගු වන අතර; client එකක් කිසිවිටෙක එවැනි එකක් ස්වයංක්රීයව සාදන්නේ නැත.

`syncRadarIntel()` මඟින් opt-in කිරීමෙන් පසු public feed එක බාගත කර, schema validation කිරීමට පෙර Ed25519 භාවිතයෙන් නිශ්චිත response bytes සත්යාපනය කරයි. නව අනුවාදයක් local snapshot එක ප්රතිස්ථාපනය කරන අතර, සමාන අනුවාදයක් එහි fetch time එක පමණක් යාවත්කාලීන කරයි. Upstream `404` එකක් `{ status: "unpublished" }` ලබාදී Intel cache එක හිස් කරයි. අනෙකුත් HTTP දෝෂ cache එක ආරක්ෂා කරයි. Local status මඟින් ලබාගත හැකි cache එකක් පවතින බව වාර්තා කරන විට, ප්රධාන Radar පිටුව Intel සබැඳිය පෙන්වයි. Snapshot එකක් නොමැති විට `/dashboard/radar/intel` සෘජුව විවෘත කිරීමෙන් හිස් තත්ත්වය පෙන්වයි.

`radar-supporter` ලාංඡනය මුල් අවධියේ Radar සහායකයන් හඳුනා ගනී. පවතින සම්මාන තවදුරටත් වාර්තාගතව පවතී. Radar sync මඟින් තවදුරටත් එම ලාංඡනය නිකුත් නොකරයි.

CLI මඟින් `omniroute radar status` සහ `omniroute radar sync` හෙළි කරයි. දෙකම local OmniRoute API සමඟ සන්නිවේදනය කරයි. `status` මඟින් `GET /api/radar/status` කියවයි. `sync` මඟින් එක් `POST /api/radar/sync-all` යවා, සෑම feed එකක් සඳහාම ප්රතිඵලය මුද්රණය කරයි.

## යොමු සබැඳි (නොමිලේ ක්රෙඩිට්)

Radar ස්වාධීන `GET /v1/referrals/latest` feed එකෙන් යොමු සබැඳි එහිම කාලසටහනකට
සමමුහුර්ත කරයි. GitHub star එකක් නොමැතිව වුවද feed එක විවෘතව ඇත.

```ts
// GET /v1/referrals/latest ප්රතිචාරයේ අන්තර්ගතය (Ed25519-අත්සන් කළ, catalog feed
// එකේම pin කළ යතුර භාවිත කරයි):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — නිර්ණායක: referral
                                  // links හරහා max(updatedAt), එබැවින් සමාන requests දෙකක්
                                  // හරියටම එකම අත්සන් කළ bytes/signature නිපදවයි
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure, විකල්ප disclosure fields සහිතව RadarReferral දිගු කරයි.
```

Body එකේ `tier` field එකක් නොමැත. සපයන ලද tier එක සඳහා මූලාශ්රය වන්නේ
`x-omniroute-feed-tier` response header එකයි
(`referralsSync.ts::syncRadarReferrals`); header එක නොමැති හෝ හඳුනාගත නොහැකි නම්
අවම වරප්රසාද සහිත උපකල්පනය වන `"community"` වෙත පහත වැටේ.
`RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) සම්පූර්ණ body එක validate කරයි. Lists දෙකම
`RadarReferralWithDisclosureSchema` භාවිත කරයි; එය විකල්ප
`officialUrl`, `userBenefit`, `projectBenefit`, සහ `termsUrl` fields සමඟ
`RadarReferralSchema` දිගු කරයි. Parser එක malformed optional field එකක් නොසලකා
entry එකේ ඉතිරිය තබා ගනී. සෑම referral URL එකක්ම HTTPS භාවිත කළ යුතුය.

`RadarFeedSchema` (`feedSchema.ts`) හි OLD catalog-embedded `referrals` field එක
දැනටමත් cache කර ඇති catalog feeds සමඟ backward-compat සඳහා තබා ඇත, නමුත්
`getRadarReferrals()` තවදුරටත් එය කියවන්නේ නැත — පහත [Accessor](#accessor) බලන්න.

### සමමුහුර්තකරණය

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) යනු referrals සඳහා
network එකට ප්රවේශ වන එකම module එකයි. එය `syncRadar()` හි contract එක හරියටම
අනුකරණය කරයි: flag off → `disabled`; opt-in false → `opt_out`; catalog එකේ මෙන්ම
`RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` fork overrides භාවිත කර
`${RADAR_FEED_URL}/v1/referrals/latest` download කරයි; නිශ්චිත response bytes මත
Ed25519 signature එක (`verifyFeedBytes`) verify කරයි; `RadarReferralsFeedSchema`
වලට එරෙහිව validate කරයි; සහ `radar_referrals_cache` table එකට cache කරයි
(migration `142_radar_referrals_cache.sql`) — එය catalog හි
`radar_feed_cache` වෙතින් සම්පූර්ණයෙන්ම වෙන් වූ table එකකි. 10 MB response සීමාවක් සහ
`generatedAt` floor එකක්, cached එකට වඩා පැරණි incoming feed එකක් ප්රතික්ෂේප කරයි;
මෙය පැරණි signed artifact එකක් නැවත ධාවනය කිරීමෙන් ආරක්ෂා කරයි. සමාන timestamp එකක්
පිළිගනී: underlying link set එක වෙනස් නොවී signed payload එක සහ served tier එක
වෙනස් විය හැකි පරිදි community සහ live referral variants සඳහා server එක හිතාමතාම
එකම deterministic `generatedAt` ලබා දෙයි. කිසිවිටෙක throw නොකරයි — සෑම විටම status
object එකක් ලබා දෙයි; errors වල `reason` තුළ කිසිවිටෙක stack trace එකක් නොමැත.

Triggers දෙකක් referrals cache එක උණුසුම්ව තබා ගනී; ඒ දෙකම catalog හිම
24h cadence එකෙන් ස්වාධීන වේ:

- **කියවීමේදී සමමුහුර්තකරණය** — opt-in කළ පසු, `GET /api/radar/referrals` cache එක
  නොමැති විට හෝ අවම වශයෙන් `REFERRALS_STALE_MS` පැරණි විට (6h,
  `shouldSyncReferralsOnRead()`), response එක සපයන්නට පෙර inline ලෙස
  `syncRadarReferrals()` කැඳවයි. කිසිදු background timer එකක් බලා නොසිට, ඊළඟම
  dashboard load එකේදී fixed links "always current" බවට පත් කරන්නේ මෙයයි.
- **Scheduler side-sync** — `radarSchedulerTick()` (`scheduler.ts`) catalog සඳහා
  භාවිත කරන එම hourly tick එකේදීම referrals staleness ස්වාධීනව ඇගයීමට ලක් කර,
  අවශ්ය විට `syncRadarReferrals()` කැඳවයි. එම tick එකේ catalog එකටම due වී තිබේද
  යන්න නොසලකා මෙය ක්රියාත්මක වන අතර, `RadarTickResult` හි shape එකට කිසිවිටෙක
  බලපාන්නේ නැත (best-effort side effect එකක් පමණි; error එකකදී නිහඬව ඉවත් වේ).

### Accessor

`src/lib/radar/index.ts` read-only accessors දෙකක් export කරයි. flag එක off නම්,
sync එකට consent නොමැති නම්, හෝ cache එක නොමැති හෝ invalid නම් ඒවා හිස් results
ලබා දෙයි.

- `getRadarReferrals()` `radar_referrals_cache` වෙතින් fixed links සහ campaigns
  කියවා `RadarReferralsFeedSchema` භාවිත කර ඒවා validate කරයි.
  `filterLiveCampaigns()` end date එකක් නොමැති campaigns සහ ඒවායේ `validUntil`
  අනාගතයේ පවතින campaigns තබා ගනී. campaign එකක් එහි අවසන් වේලාවේදී response එකෙන්
  ඉවත් වේ.
- `getDefaultReferralFor(provider)` → එම provider සඳහා `isDefault: true` වන
  `fixed` referral එක, නැතහොත් `null`. එය `fixed` පමණක් බලයි — campaign එකක්
  provider කෙනෙකුගේ "default" link එකක් ලෙස කිසිවිටෙක භාවිත නොවේ.

Provider එකක් සඳහා සැබෑ "which referral is the default" rule එක
`findDefaultReferral()` (`src/lib/radar/referrals.ts`) තුළ පවතින කුඩා pure function
එකකි; එයට **DB import** එකක් නොමැත — එය `"use client"` component එකකට import කිරීම
ආරක්ෂිතය. `getRadarReferrals`/
`getDefaultReferralFor` (`index.ts` තුළ) `@/lib/db/radar` ඇද ගන්නා බැවින්
server-only ලෙස පවතී; browser එකට `better-sqlite3` bundle වීම වැළැක්වීමට providers
dashboard එක `index.ts` වෙනුවට `referrals.ts` සෘජුවම import කරයි (පහත බලන්න).

### `GET /api/radar/referrals`

අනෙක් සෑම Radar route එකක්ම අනුගමනය කරන නිශ්චිත gate order එකම අනුගමනය කරයි:
`RADAR_ENABLED` off → `404` (පළමුව පරීක්ෂා කරයි, byte-identical inertia);
authenticated නොමැති නම් → `401`; එසේ නොමැතිනම් stale වූ විට sync-on-read
(ඉහත බලන්න) trigger කර, පසුව `{ fixed, campaigns, tier }` සමඟ `200` ලබා දෙයි —
`tier` කෙලින්ම පැමිණෙන්නේ (අවශ්ය නම් දැන් refresh කළ) cache row එකෙන් වන අතර
එය purely informative වේ. කිසිවිටෙක feed server එක proxy නොකරයි — route එකේම source
තුළ `fetch(` call එකක් නොමැත; `/api/radar/catalog` හි local-cache-only
principle එකට සමානව network එක සිදුවන්නේ `syncRadarReferrals()` තුළ පමණි.

### Dashboard UI — `/dashboard/radar` හි "Free credits" tab එක

නව route එකක් වෙනුවට පවතින Radar page එක
(`src/app/(dashboard)/dashboard/radar/page.tsx`) දෙවන tab එකක් ලෙස නැවත භාවිත කරයි —
page එක දැනටමත් fetch කරන data හි variation එකක් වන feature එකක් සඳහා routing/i18n
surface අඩු බැවිනි. Opt in කළ පසු, tab bar එක **Catalog** (පවතින table) සහ
**Free credits** ලබා දෙයි:

- `requiredAction` ආරම්භ වන්නේ `Referral link · Prefer no referral?` ලෙස නම්, කාඩ්පත්
  **යොමු කිරීමේ සබැඳිය** සහ **ලියාපදිංචි වන්න** අසලින් **නිල පිටුව (යොමු කිරීමකින් තොරව)** ද පෙන්වයි.
  `userBenefit` නොමැති විට හෝ `null` වූ විට නිල සබැඳිය ප්රධාන වේ. ලබා ගත හැකි විට
  වැඩසටහන් නියමයන්ට වෙනම සබැඳියක් ඇත.
- ක්රියාව `No referral ·` ලෙස ආරම්භ වන කාඩ්පත් නිල සබැඳිය පමණක් පෙන්වයි. පැරණි
  කාඩ්පත් ඒවායේ පවතින උපදෙස් සහ **ක්රෙඩිට් ලබා ගන්න** සබැඳිය පෙන්වයි.
- පවතින විට ප්රචාරණයේ අවසන් දිනය පෙන්වයි. සබැඳි `noopener noreferrer` සමඟ නව ටැබයක විවෘත වේ.

### සපයන්නාගේ ශීර්ෂය

සපයන්නාගේ නාමය නිල වෙබ් අඩවියට සබැඳේ. යොමු කිරීමක් ලබා ගත හැකි විට,
`ReferralDisclosure` මඟින් **යොමු කිරීමේ සබැඳිය** සහ **ලියාපදිංචි වන්න** අසලින් පෙන්වයි. නිල පිටුව
ප්රධාන ක්රියාව වේ. ලබා ගත හැකි විට වැඩසටහන් නියමයන්ට වෙනම සබැඳියක් ඇත.

`ProviderDetailPageClient` ස්ථාවර ලැයිස්තුව `GET /api/radar/referrals` වෙතින් කියවයි.
එහි වර්ගය `fixo` නම්, `isDefault` true නම්,
`referralDisclosureOf(requiredAction)` මඟින් `"referral"` ආපසු ලබා දෙන්නේ නම් සහ
`officialUrl` පවතින්නේ නම්, Radar ඇතුළත් කිරීමක් ශීර්ෂ සබැඳි සපයයි. එහි නිල URL සහ
යොමු කිරීම නාමාවලි සබැඳිවලට ප්රමුඛ වේ.

කිසිදු Radar ඇතුළත් කිරීමක් සුදුසු නොවන්නේ නම්, `resolveProviderHeaderLinks()` නාමාවලියේ
`website` සහ විකල්ප `referral` භාවිත කරයි. අක්රිය කළ Radar එකක්, කැමැත්තකින් තොර
සමමුහුර්තකරණයක්, හිස් කෑෂයක් සහ පෙරනිමි යොමු කිරීමක් නොමැති සපයන්නෙකු මෙයින් ආවරණය වේ.
පැරණි අනුග්රාහක සබැඳි නාමාවලි URL එක භාවිත කරයි.

`ProviderSchema` සපයන්නන්ගේ නියතවල විකල්ප `referral` ක්ෂේත්රය වලංගු කරයි:

- `url` යනු HTTPS යොමු කිරීමේ URL එකයි.
- `userBenefitKey` යනු ඉංග්රීසි UI පණිවිඩවල යතුරක් හෝ `null` වේ.
- `termsUrl` යනු වැඩසටහන් නියමයන් සඳහා අවශ්ය HTTPS URL එකයි.

---

## සංග්‍රහයක් ස්වයං-සත්කාරක කරන්නේ කෙසේද

නාමාවලිය මත පූර්ණ පාලනයක් අවශ්‍ය දෙබලකට හෝ ස්වයං සත්කාරකයකුට සේවාදායක කේතය ස්පර්ශ නොකර ඔවුන්ගේම සංග්‍රහය ප්‍රකාශ කළ හැකිය. මාර්ගයකට ප්‍රතිචාර ශීර්ෂ සකසන ඕනෑම ස්ථිතික සත්කාරක එයට සේවය කළ හැක.

1. `schemaVersion: 2` සමඟ `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) තෘප්තිමත් කරන JSON නාමාවලියක් සාදන්න. සෑම නව ඡායාරූපයකටම පෙර එකට වඩා වැඩි `version` ලබා දෙන්න. [අනුවාදය බලන්න මහල](#version-floor).
2. Ed25519 යතුරු යුගලයක් සමඟ නිවැරදි ගොනු බයිට් අත්සන් කරන්න. `x-omniroute-feed-signature` ප්‍රතිචාර ශීර්ෂයේ ඇති base64 අත්සන සමඟ ගොනුව `GET /v1/catalog/latest` හි සේවය කරන්න. ගොනුව සහ එහි අත්සන එකට ප්‍රකාශයට පත් කරන්න, මන්ද OmniRoute එහි අත්සනට නොගැලපෙන ශරීරයක් ප්‍රතික්ෂේප කරයි. `x-omniroute-feed-tier` `community` ලෙසද සකසන්න. එම ශීර්ෂකය නොමැතිව, OmniRoute විසින් අත්සන් කරන ලද ශරීරයේ `tier` ක්ෂේත්‍රය භාවිතා කරයි. OmniRoute නාමාවලි ඉල්ලීම සමඟ `x-omniroute-radar-schema: 2` යවන අතර, ස්ථිතික සත්කාරකයකුට එය නොසලකා හැරිය හැක.
3. `RADAR_FEED_URL` නව පාදය URL සහ `RADAR_FEED_PUBKEY` ගැලපෙන පොදු යතුර (base64-DER SPKI හෝ PEM) — සකසන්න [env var යොමුව](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) බලන්න.
4. රේඩාර් තිර සබල කර ඇති විට, `POST /api/radar/settings` (`{ optIn: true }`) හරහා ඇතුල් වන්න.

වෙනත් කේත වෙනස් කිරීම් අවශ්‍ය නොවේ — `verifyFeedBytes()` ප්‍රතික්ෂේප කිරීම ස්වයංක්‍රීයව ලබා ගනී ( `src/lib/radar/pinnedKeys.ts` හි`getFeedPublicKeys()` ), සහ අනුවාද සංසන්දනය, යෝජනා ක්‍රම වලංගු කිරීම සහ ඒකාබද්ධ කිරීමේ නීති ස්වයං-සත්කාරක සංග්‍රහයකට සමානව අදාළ වේ.

යොමු කිරීමේ සබැඳි (ඉහත [යොමු කිරීමේ සබැඳි (නොමිලේ බැර කිරීම්)](#referral-links-free-credits) බලන්න) වෙනම, විකල්ප කෞතුක වස්තුවකි: `/v1/catalog/latest` පමණක් සේවය කරන දෙබලක තවමත් සම්පූර්ණයෙන්ම ක්‍රියා කරයි — `syncRadarReferrals()` `/v1/referrals/latest` වෙතින් `404` `{ status: "error" }` දක්වා පිරිහෙන අතර හැඹිලිය හුදෙක් හිස්ව පවතී, එබැවින් `GET /api/radar/referrals` පිටුව වෙනුවට `{ fixed: [], campaigns: [], tier: null }` ආපසු ලබා දීම වෙනුවට ඉතිරි වේ. යොමු සබැඳි පිරිනැමීමට, `GET /v1/referrals/latest` තෘප්තිමත් `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) සේවය කර නාමාවලි සංග්‍රහය ලෙස එකම Ed25519 යතුරු යුගලයෙන් එය අත්සන් කරන්න.

ප්‍රවර්ධන සඳහා විකල්ප `GET /v1/promotions/latest` කෞතුක වස්තුව භාවිත කරයි. `parseRadarPromotionsFeed()` විසින් පිළිගත් හැඩය `src/lib/radar/promotionsSchema.ts` වලින් සේවය කරන්න. `x-omniroute-feed-tier` ප්‍රතිචාර ශීර්ෂය `live` ලෙස සකසන්න සහ එම යතුරෙන් නියම බයිට අත්සන් කරන්න.

ඉන්ටෙල් එකම ආකාරයකින් විකල්ප වේ. ස්වයං-සත්කාරකයෙකුට `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) භාවිතයෙන් `GET /v1/intel/latest` සේවය කළ හැකි අතර බෙදාගත් Ed25519 යතුර සමඟ නිශ්චිත බයිට් අත්සන් කළ හැකිය. මෙම අන්ත ලක්ෂ්‍යයෙන් `404` එකක් දේශීය Intel හැඹිලිය හිස් කරයි.

---

## අදාළ ලේඛන

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  `/api/radar/*` routes අනුගමනය කරන error-response රටාව.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY` යොමුව.
