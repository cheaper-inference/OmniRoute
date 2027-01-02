# Remote Mode (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Գործարկեք `omniroute` CLI ձեր նոութբուքի վրա, մինչդեռ OmniRoute ն աշխատում է այլ տեղ ( VPS, տնային սերվեր, մեկ այլ սարք ձեր Tailnet-ում): Դուք մեկ անգամ մուտք եք գործում `omniroute connect` ով, և այդ ժամանակվանից CLI հրամանները թիրախավորում են այդ հեռավոր սերվերին — նույն հրամանները, նույն ելքը, որոնք ուղղակի գործարկվում են հեռակառավարման վրա: Մի քանիսը կարող են գործել միայն այն մեքենայի վրա, որի վրա աշխատում են. տե՛ս [Հրամաններ, որոնք մնում են ձեր մեքենայի վրա](#commands-that-stay-on-your-machine) :

Տեղադրելու երկրորդ գործիք չկա. հեռավոր ռեժիմը սովորական `omniroute` CLI plus scoped է** մուտքի նշաններ** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Ինչպես է այն աշխատում

```
ձեր նոթբուքը                            հեռավար OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (գաղտնաբառ → տոկեն)       │
│  համատեքստ՝ vps    │ ───────────────►  │ ստեղծում է գործողության տիրույթով│
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ մուտքի տոկեն, յուրաքանչյուր կառավարման│
│ կարգավորումները    │ ◄───────────────  │ երթուղին ստուգվում է ըստ տոկենի տիրույթի│
│ գրում է ՏԵՂԱՅԻՆ    │                   └───────────────────────────────┘
└────────────────────┘
```

- **Համատեքստերը** պահում են մեկական սերվեր (`~/.omniroute/config.json`, `chmod 600`)։
  `omniroute contexts use <name>`-ը փոխում է ակտիվ սերվերը․ `default`-ը տեղայինն է։
- **Մուտքի տոկենները** (`oma_live_…`) թույլատրում են կառավարման հրամանները։ Դրանք
  տարբերվում են inference API բանալիներից (`sk-…`, որոնք օգտագործվում են `/v1/chat/completions`-ի համար)։
- Սերվերի կողմում պահվում է միայն տոկենի SHA-256 հեշը։ Բաց տեքստով արժեքը ցուցադրվում է
  **մեկ անգամ**՝ ստեղծման պահին։

---

## Միացում

### Կառավարման գաղտնաբառով (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Գաղտնաբառը հոսում է** ադմին** լռելյայն թոքեն (դուք պահում եք գաղտնաբառը, այնպես որ դուք արդեն լիովին վերահսկում եք): Downscope `--scope` ով.

```bash
omniroute connect 192.168.0.15 --scope write
```

Ընտրանքներ՝ `--port <p>` (երբ հաղորդավարը չունի), `--name <ctx>` (համատեքստի անուն), `--scope read|write|admin`: Լրիվ URL պատվում է ինչպես կա՝ `omniroute connect https://omni.example.com`.

Երբ սերվերի վրա միացված է վահանակի երկգործոն նույնականացումը (Settings → Security), միայն գաղտնաբառը մերժվում է. CLI ն այնուհետև խնդրում է կոդը վավերացնող հավելվածից (կամ վերականգնման կոդը): Անցեք այն առջևից `--totp <code>` ով ոչ ինտերակտիվ օգտագործման համար:

Գաղտնաբառի հոսքը հետևում է վահանակի մուտքի քաղաքականությանը: Երբ OIDC մուտքի միակ ուղին է, կամ միայն մուտքի բանալին միացված է, `omniroute connect` մերժվում է `403` հետ այնպես, ինչպես վահանակի գաղտնաբառի մուտքն է: միայն գաղտնաբառի ռեժիմում այն դեռ աշխատում է հենց հոսթից: Փոխարենը օգտագործեք նախապես ստեղծված նշան (հաջորդ բաժին):

### Նախապես ստեղծված նշանով

Ստեղծեք շրջանակային նշան վահանակում (կամ `omniroute tokens create` ով) և տեղադրեք այն — առանց գաղտնաբառի:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI այն վավերացնում է `GET /api/cli/whoami` միջոցով և պահպանում այն որպես ակտիվ համատեքստ:

---

## Շրջանակներ

Երեք մակարդակ, հիերարխիկ (`admin ⊃ write ⊃ read`):

| Շրջանակ | Կարող է անել                                                                                          |
| ------- | ----------------------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                             |
| `write` | կարդալ**+** configure/apply — `setup-codex`, `config set`, combos                                     |
| `admin` | գրել**+** կառավարել — `tokens` CRUD, ավելացնել մատակարարներ, ծառայություններ, քաղաքականություն, oauth |

Սերվերը յուրաքանչյուր երթուղու պահանջվող շրջանակը ենթադրում է HTTP մեթոդից (`GET` → կարդալ, մուտացիաներ → գրել) գումարած ադմինիստրատորի թույլտվությունների ցանկը զգայուն մակերեսների համար (`/api/cli/tokens`, `/api/providers` և `/api/provider-nodes` մուտացիաներ, `/api/oauth`, `/api/services`, …): Տես [Կառավարման նույնականացում](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_) : Անբավարար ծավալով նշանը ստանում է `403` հստակ հաղորդագրությամբ:

> Երթուղիները, որոնք առաջացնում են գործընթացներ (`/api/services/*`, `/api/mcp/*`,…) մնում են** loopback-միայն** — հեռավոր նշանը երբեք չի կարող հասնել նրանց, անկախ շրջանակից:

---

## Հրամաններ, որոնք մնում են ձեր մեքենայի վրա

Այս հրամաններն աշխատում են տվյալների բազայի, ֆայլերի կամ մեքենայի գործընթացների վրա, որոնց վրա նրանք աշխատում են.

| Հրաման                                                                                                                                                             | Հեռավոր սերվերի համար օգտագործեք                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` հասնում է այն համատեղելի հանգույցի համար) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                               |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                                  |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                                 |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                                      |
| `status`                                                                                                                                                           | `health`                                                                         |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | նույն հրամանը, այդ մեքենայի վրա                                                  |

Երբ դուք անվանում եք հեռավոր սերվեր `--context` ով կամ `--base-url`, նրանք դադարում են, ոչինչ չեն փոխում և տպում են փոխարենը օգտագործելու հրամանը: Երբ այն գալիս է միայն ակտիվ համատեքստից կամ միջավայրից, `keys add`, `keys list`, `keys remove` և `providers rotate` նույնպես դադարում են. մյուսները գործում են ձեր մեքենայի վրա և ասում են այդպես:

`keys add`, `keys list`, `keys remove`, `providers rotate` և `combo` հրամանները դիմում են ձեր մեքենայի տվյալների բազա միայն այն դեպքում, երբ թիրախը ձեր մեքենայի սերվերն է, և այդ սերվերն անջատված է: Երեք `keys` հրամանները դա անում են նաև այն ժամանակ, երբ այդ սերվերը չունի իրենց անհրաժեշտ երթուղին: Ձեր մեքենայի սեփական սերվերը նշանակում է հետադարձ հասցե `PORT` (կանխադրված `20128`), `DASHBOARD_PORT` կամ `API_PORT`. Ցանկացած այլ loopback պորտ կարող է լինել հեռավոր սերվերի թունել, ուստի այն համարվում է մեկ: Ձեր մեքենայի սեփական նավահանգիստներից մեկի թունելը չի կարելի առանձնացնել. փակեք այն նախքան այս հրամանները գործարկելը:

Եթե դուք փոխում եք `PORT` կոնտեքստը պահպանելուց հետո, `default` համատեքստը պահպանում է հին պորտը և նույնպես համարվում է հեռավոր սերվեր: Պահպանեք համատեքստը նոր նավահանգստի հետ և անցեք դրան.

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Antigravity-ի միացումը հեռակա տեղադրման դեպքում

Antigravity-ն օգտագործում է Google-ի firstparty/nativeapp համաձայնության էկրանը։ Google-ը
տրամադրում է թույլտվության կոդը միայն այն դեպքում, երբ **loopback վերահղումը**
(`http://127.0.0.1:<port>/callback`) **հասանելի է մուտքը հաստատող դիտարկիչից**։
Հեռակա VPS-ում տեղադրման դեպքում այդ loopback-ը գտնվում է սերվերի վրա, այլ ոչ թե
ձեր համակարգչում, ուստի համաձայնության էկրանը **ընդմիշտ կախվում է և երբեք կոդ
չի տրամադրում**․ սովորական «տեղադրեք հետադարձ կանչի URL-ը» պահուստային տարբերակի
դեպքում տեղադրելու ոչինչ չկա։ (Սա Google-ի կողմից սահմանված սահմանափակում է․
նույն կախումը տեղի է ունենում ներկառուցված Antigravity աշխատասեղանի հաճախորդն
օգտագործող ցանկացած proxy-ում, ոչ միայն OmniRoute-ում։)

Վահանակը հայտնաբերում է դա նախքան ձեր խափանվելը․ ոչ localhost հասցեից
**Providers → Antigravity → Connect** բացելիս «պատճենեք հետադարձ կանչի URL-ը»
ընդհանուր ծանուցումը փոխարինվում է ստորև ներկայացված երկու լուծումներով, որոնցից
յուրաքանչյուրում ձեր host-ը և port-ն արդեն լրացված են։ (LAN հասցեն նույնպես
հաշվի է առնվում․ այս հետադարձ կանչի տեսանկյունից `192.168.x.x`-ը localhost չէ։)

Հեռակա OmniRoute-ին Antigravity-ն միացնելու երկու աջակցվող եղանակ կա։

### Տարբերակ A — տեղային մուտքի օգնական (խորհուրդ է տրվում)

OAuth-ը գործարկեք **ձեր սեփական համակարգչում**, որտեղ `127.0.0.1`-ը հասանելի է։
Օգնականն անմիջապես հաղորդակցվում է Google-ի հետ, ուստի համաձայնության գործընթացն
ավարտվում է այնտեղ, որտեղ վահանակի տարբերակը չի կարող այն ավարտել։

**Եթե արդեն միացած եք** (`omniroute connect <host>`), պատճենելու ոչինչ չկա․
օգնականը հավատարմագիրը ձեզ համար փոխանցում է այդ տեղադրմանը։

```bash
# Ձեր ՏԵՂԱՅԻՆ համակարգչում (պահանջվում են Node.js և դիտարկիչ)․
omniroute connect 192.168.0.15        # մեկ անգամ՝ ստեղծում է ադմինիստրատորի տիրույթով համատեքստային token
npx omniroute login antigravity
#   ↳ բացում է Google-ի համաձայնության էջը, ստանում է հետադարձ կանչը տեղային loopback port-ում,
#     փոխանակում է այն և POST հարցմամբ հավատարմագիրն ուղարկում ակտիվ համատեքստին․
#
#   Antigravity-ն միացված է http://192.168.0.15:20128 հասցեում (միացում՝ abc123)։
#   Տեղադրելու ոչինչ չկա․ կարող եք փակել այս տերմինալը։
```

Ուղարկումն ավտոմատ կերպով կատարվում է, երբ ակտիվ համատեքստը մատնանշում է մեկ այլ
մեքենա։ Այն հարկադրաբար միացրեք կամ անջատեք `--push` / `--no-push` տարբերակներով,
կամ թիրախավորեք որոշակի համատեքստ՝ օգտագործելով `--context <name>`։

**Եթե ձեր համակարգիչը չի կարող հասնել VPS-ին** (firewall-ով արգելափակված է, SSH
չկա, աշխատասեղանը մեկուսացված է ցանցից), օգնականը միևնույն է աշխատում է․ նրան
իրականում _անհրաժեշտ է_ միայն Google-ը։ Օգտագործեք `--no-push`, կամ պարզապես
թույլ տվեք, որ ուղարկումը ձախողվի․ արդեն ավարտված թույլտվությունը դեն նետելու
փոխարեն այն կանցնի blob-ը տպելու պահուստային տարբերակին։

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Այնուհետև **հեռակա** վահանակում անցեք **Providers → Antigravity → Connect** և
`omniroute-cred-v1.…` blob-ը տեղադրեք **Step 2** դաշտում (այն ընդունում է թե՛
հետադարձ կանչի URL, թե՛ հավատարմագրի blob)։ OmniRoute-ը վերծանում է այն,
սերվերի կողմից գործարկում է Cloud Code-ի սկզբնական կարգավորումը և պահպանում
միացումը։

> Blob-ը պարունակում է refresh token․ վերաբերվեք դրան ինչպես գաղտնաբառի։ Ուղարկման
> եղանակի դեպքում այն մեկ անգամ ուղարկվում է ձեր համատեքստի վավերացված կապով,
> իսկ տեղադրման եղանակի դեպքում՝ ձեր վահանակի կապով։ Երկու դեպքում էլ այն
> պահվում է կոդավորված վիճակում, իսկ հաջող ուղարկման դեպքում երբեք չի տպվում
> ձեր տերմինալում։

Դրոշներ՝ `--no-browser` (ինքնաշխատ բացելու փոխարեն տպել URL-ը), `--port <n>`
(ամրագրել loopback port-ը), `--timeout <ms>`, `--push` / `--no-push` (վերասահմանել
ավտոմատ փոխանցումը), `--context <name>` (թիրախավորել որոշակի համատեքստ)։

### Տարբերակ B — SSH տեղային փոխանցման թունել

Եթե ունեք SSH հասանելիություն դեպի VPS, փոխանցեք վահանակի port-ը, որպեսզի
loopback հետադարձ կանչը թունելով վերադառնա սերվեր․

```bash
# Ձեր ՏԵՂԱՅԻՆ համակարգչում․
ssh -L 20128:127.0.0.1:20128 user@your-vps
# ապա ձեր ՏԵՂԱՅԻՆ դիտարկիչում բացեք http://localhost:20128 և սովորական եղանակով միացրեք Antigravity-ն
# այժմ 127.0.0.1:20128/callback վերահղումը SSH-ի միջոցով հասնում է VPS-ին։
```

Քանի որ վահանակին հասնում եք որպես `localhost:20128`, Google-ի համաձայնության
գործընթացն ավարտվում է, իսկ հետադարձ կանչը նույն թունելով փոխանցվում է սերվերին․
blob անհրաժեշտ չէ։ Թունելը բաց պահեք, մինչև միացումը ցուցադրվի որպես ակտիվ։

Ի տարբերություն ստորև նշված հաստատուն loopback ունեցող մատակարարների՝ այստեղ
**մեկ փոխանցումը բավարար է**․ Antigravity-ի հետադարձ կանչն օգտագործում է հենց
վահանակի port-ը, ուստի կարիք չկա թունելավորել մատակարարին հատուկ երկրորդ port։

> Լիովին headless այլընտրանքի համար (առանց օգնականի և առանց թունելի) կարգավորեք
> ձեր **սեփական** Google OAuth վեբ հավատարմագրերը և հանրային հիմնական URL-ը․
> տեսեք մատակարարի OAuth միջավայրի փոփոխականները։ Վերոնշյալ երկու տարբերակները
> Google-ի որևէ լրացուցիչ կարգավորում չեն պահանջում։

---

## Codex / Grok ի միացում հեռավոր տեղադրման վրա (ֆիքսված հանգույցի մատակարարներ)

Codex, xAI (`xai-oauth`) եւ Grok CLI (`grok-cli`) ռեգիստր ա** ամրագրված** loopback `redirect_uri` իրենց վերին հոսանքով OAuth հավելվածով: OmniRoute չի կարող փոխել այն — մատակարարը միշտ հետ է ուղարկում զննարկիչը նույն կոշտ կոդավորված հասցեով.

| Մատակարար   | Հաստատվել է հետ կանչը, որին մատակարարը վերահղում է |
| ----------- | -------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`              |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                  |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                  |

`localhost` այնտեղ նշանակում է** զննարկիչով աշխատող մեքենա** , մինչդեռ OmniRoute ի PKCE հետադարձ զանգի սերվերը լսում է** սերվերի** loopback. Բացեք վահանակը LAN հասցեով, ինչպիսին `http://192.168.0.15:20128` է, և այդ երկուսը երբեք չեն հանդիպում. թույլտվության կոդը փոխանցվում է ձեր սեփական նոութբուքի `localhost:1455`, որտեղ ոչինչ չի լսվում, և մատակարարը ձախողում է մուտքը առանց սխալի:

Վահանակը հայտնաբերում է դա նախքան բացվող պատուհանը և ցույց է տալիս թունել հրամանը՝ թույլ տալու, որ մուտքը անաղմուկ ձախողվի (#8046):

### Ուղղեք — առաջ** երկուսն էլ** նավահանգիստները

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Պահանջվում է երկու ուղղորդում, և միայն մեկի փոխանցումը դեռևս ձախողվում է.

- **`20128`** (վահանակի պորտը) սկզբնաղբյուրը դարձնում է true-localhost, ինչն էլ ստիպում է OmniRoute սկսել PKCE հետադարձ կապի սերվերը — a LAN ծագումը երբեք չի հասնում այդ ճյուղին:
- **`1455`** (մատակարարի ֆիքսված հետադարձ կապի պորտը) այն վայրն է, որտեղ զննարկիչը հետ է ուղարկվում. այն պետք է անցնի դեպի սերվերի հանգույց:

Փոխարինեք `1455` `56121`/`56122` հետ xAI կամ Grok CLI միացնելիս, իսկ `20128` ձեր իրական վահանակի միացքի համար: Թունելը բաց պահեք, մինչև կապը հայտնվի որպես ակտիվ:

> **SSH մուտք չկա՞** Codex եւ Grok CLI ընդունում են նաեւ կպցրած նշան — the** Կպցնել API բանալի** /** Ներմուծեք auth.json** ներդիր միացման երկխոսության վրա: Այդ ճանապարհը չունի հետադարձ զանգ, ուստի այն աշխատում է ցանկացած ծագումից: Codex լրացուցիչ ընդունում է մերկ մուտքի նշան կամ `~/.codex/auth.json` նիստի բլբեր: Անթափանց Codex անձնական մուտքի նշանը (`at-...`) մտնում է** Մուտքի նշան** ներդիր. Հաշիվը ստուգվում է նախքան նշանի պահպանումը: Նշանն ունի սահմանափակ ժամկետ և պետք է պտտվի, նույնիսկ երբ թողարկողը չի առաջարկում ժամկետի ավարտ: Տեղական կապը ջնջելը չի չեղյալ համարում վերին հոսքի նշանը: Չեղարկել այն <https://chatgpt.com/admin/access-tokens> ում: Սա համատեղելի է վստահելի մասնավոր տեղակայման պաշտոնական հավատարմագրի հետ, այլ ոչ թե հաստատում: Հատուկ մուտքի նշան էջը ներկայումս նկարագրում է Բիզնեսի և Ձեռնարկությունների աշխատանքային տարածքները. ընդհանուր Codex վավերացման փաստաթղթերը դեռ նկարագրում են Enterprise-ը:

---

## Թոքենների կառավարում

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ արտածում է գաղտնիքը ՄԵԿ անգամ — պատճենեք այն հիմա
omniroute tokens list                 # մասկավորված՝ id, name, scope, prefix, status, expiry
omniroute tokens revoke <id|prefix>   # անմիջապես չեղարկել
omniroute tokens scopes               # բացատրել երեք scope-ները
```

`tokens` հրամանները պահանջում են **admin** հավատարմագիր։ Թոքենները կարող եք կառավարել նաև վահանակում՝ **Settings → Access Tokens**-ում (ստեղծել, չեղարկել, պատճենել մեկ անգամ)։

Token-ը երբեք չի կարող թողարկվել ավելի մեծ արտոնություններով, քան ունի դրա ստեղծողը։ `admin` token-ը կարող է ստեղծվել միայն օպերատորի կողմից՝ վահանակի սեսիայով, սերվերի վրա գտնվող տեղական CLI-ով կամ `omniroute connect`-ով՝ գաղտնաբառով։ Մեքենայական հավատարմագրերը (`admin` access token, կամ `manage`/`admin` scope ունեցող API բանալի) կարող են թողարկել միայն `write` և `read` token-ներ. եթե դրանք խնդրեն `--scope admin`, վերադարձվում է `403`։ Մուտքի անջատումը չի բացում թոքենների թողարկումը. ցանկացած scope-ի access token-ը այն հավատարմագիրն է, որ ընդունում են միշտ նույնականացվող երթուղիները, ուստի անանուն կանչը ստանում է `401` ցանկացած scope-ով։

---

## Կոդավորման CLI կազմաձևումը հեռավոր կատալոգից

`omniroute configure` կարդում է** ակտիվ սերվեր** կենդանի մոդելների կատալոգ և գրում է կոնֆիգուրացիա** քո** մեքենա.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Ընտրողը տեղական `model-preferences.json` ֆայլում պահում է միայն IDs մոդելը (երբեք URLs կամ հավատարմագրերը)՝ ըստ համատեքստի և CLI թիրախի: Ընտրյալները ցուցադրվում են վերջին ընտրություններից առաջ; օգտագործել `--unfavorite` ընտրված մոդելն այդ context/target ցուցակից հեռացնելու համար:

Գրված պրոֆիլը հղում է անում եզրակացության բանալին env var (`OMNIROUTE_API_KEY`) — ով, գաղտնիքը երբեք չի գրվում սկավառակի վրա: Մեկանգամյա բազային Codex տեղադրման համար ( `[model_providers.omniroute]` բլոկը) տես [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### CLI գործարկում հեռակառավարման վրա (գրված չէ կազմաձևը)

`omniroute run <target>` նաև հարգում է ակտիվ համատեքստը. URL հեռավոր բազան և համատեքստի հավատարմագրերը ներարկվում են միայն ստեղծվող գործընթացին:

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Թիրախներ՝ `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (մեկ աղբյուր՝ `bin/cli/cli-manifest.mjs`). Qwen և Gemini աշխատում են ժամանակավոր մեկուսացված տան հետ, որը հեռացվում է ելքի ժամանակ, այնպես որ գործարկումը երբեք չի դիպչում — կամ արտահոսում է — ձեր անձնական գործիքի կազմաձևում:

### Per-CLI տեղադրման հրամաններ

Յուրաքանչյուր աջակցվող CLI ունի հեռակառավարման կարգաբերման հրաման (բոլորը հարգում են ակտիվ համատեքստը կամ `--remote <url> --api-key <key>`): Գործիքին անհրաժեշտ է API բանալի, քանի որ մուտքի նշանը մոդելների համար չէ: Գործիքի կարգավորումներում բանալին պահող հրամանները վերցնում են դրանցից առաջինը՝ `--api-key`, համատեքստում պահպանված API ստեղնը, `OMNIROUTE_API_KEY`:

| CLI           | Հրաման                     | Այն, ինչ գրում է                                                                                                                                                           |
| ------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex         | `omniroute setup-codex`    | `~/.codex/<name>.config.toml` պրոֆիլներ (մեկ մոդելի համար)                                                                                                                 |
| Claude Code   | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (մեկ մոդելի համար)                                                                                                               |
| OpenCode      | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — `omniroute` openai-ի հետ համատեղելի մատակարարը կատալոգի յուրաքանչյուր մոդելի հետ (գործարկել `opencode -m omniroute/<model>`)          |
| Cline         | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI ռեժիմ) + տպում է VS կոդի ընդլայնման կարգավորումները՝ տեղադրելու համար (OpenAI-ի հետ համատեղելի, Base URL** առանց** `/v1`)  |
| Կիլոյի կոդը   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Կոդ `kilocode.*` կարգավորումներ — OpenAI-ի հետ համատեղելի, Base URL** հետ** `/v1`                                               |
| Շարունակեք    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** հետ** `/v1`, բանալին `${{ secrets.OMNIROUTE_API_KEY }}` միջոցով                 |
| Cursor        | `omniroute setup-cursor`   | տպում է հավելվածի քայլերը (Կարգավորումներ → Models → Անտեսում OpenAI Base URL** հետ** `/v1` + բանալին + մոդել): Cursor config-ը միայն անթափանց SQLite — զրույցի վահանակ է  |
| Roo Code      | `omniroute setup-roo`      | գրում է Roo import JSON (`~/.omniroute/roo-settings.json`) + սահմանում `roo-cline.autoImportSettingsPath` + տպում UI քայլեր (OpenAI-համատեղելի, Base URL** հետ** `/v1`)    |
| Crush         | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` մատակարար, `base_url`** հետ** `/v1`, բանալի միջոցով `$OMNIROUTE_API_KEY`                                                    |
| Zed           | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** հետ** `/v1`, բանալի, որը կարդում է Zed `$OMNIROUTE_API_KEY` ից (երբեք գրված չէ) |
| Սագ           | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** առանց** `/v1` + `GOOSE_MODEL`) + env բաղադրատոմսը                                                 |
| Աիդեր         | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** առանց** `/v1` + `model: openai/<id>`) + env բաղադրատոմս (`aider --message --yes`)                                                 |
| Qwen ծածկագիր | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 `modelProviders.openai` մուտք + `OMNIROUTE_API_KEY` in `~/.qwen/.env`                                                                           |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode ունի նաև ավելի հարուստ** plugin** ինտեգրում. `omniroute setup opencode` (այժմ հեռակա տեղյակ `--remote` միջոցով) տեղադրում է `@omniroute/opencode-plugin`: `setup-opencode` թեթև openai-ի հետ համատեղելի այլընտրանք է: API ստեղնը հղում է կատարվում `{env:OMNIROUTE_API_KEY}` — միջոցով, որը երբեք չի գրվել սկավառակի վրա:
>
> OpenCode v2-ում փոխարենը օգտագործեք `@omniroute/opencode-plugin-v2` ՝ նույն կատալոգը, տարբեր բեռնիչի պայմանագիր: Այն կարդում է բանալին OpenCode ի սեփական հավատարմագրերի պահեստից, երբ ինտեգրումը միացված է, այնպես որ հեռավոր դարպասը `opencode.json` ում բանալի կարիք չունի:

---

## Համատեքստերի կառավարում (անցում սերվերների միջև)

Ա** համատեքստ** պահպանված սերվեր է (baseUrl + հավատարմագրման + շրջանակը): `omniroute connect` ստեղծում է մեկը և այն ակտիվացնում; այդ պահից հրամանները թիրախավորում են այն: Կառավարեք և անցեք դրանց միջև `omniroute contexts` ով.

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Փոխարկել սերվերները** — հրամանները հետևում են ակտիվ համատեքստին, բացառությամբ [նրանց, որոնք մնում են ձեր մեքենայի վրա](#commands-that-stay-on-your-machine).

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Ընտրեք մեկ հրամանի սերվեր** առանց միացման: `--context` անվանում է պահպանված սերվեր, `--base-url` վերցնում է ցանկացած հասցե, իսկ `--api-key` ուղարկելու բանալին է: Նրանք աշխատում են հրամանից առաջ և հետո.

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Պատվերն է՝ `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, ակտիվ համատեքստը։ `launch`, `launch-codex`, `fcc-claude` և `setup-*` հրամանները չեն կարդում `OMNIROUTE_BASE_URL`: Հրամանում, որն ունի նաև `--port`, `--base-url` և `--context` հաղթում են դրան:
- Համատեքստի հավաստագիրը գնում է միայն այդ համատեքստի սերվերին:
- Դատարկ արժեքը և չպահված համատեքստը սխալներ են, և ոչ մի հարցում չի ուղարկվում:
- Հրամանը, որը փոփոխություն է ուղարկում մեկ այլ սերվերի կամ խնդրում է հաստատել մեկը, սկզբում տպում է հասցեն stderr-ում՝ `Server: https://staging.example.com:20128`: `--quiet` թաքցնում է այն.
- Մի քանի հրամաններ օգտագործում են այս անուններից մեկը այլ բանի համար: `nodes add` հետո `--base-url` հանգույցի հասցեն է. `cost` ից հետո `--api-key` ցույց է տալիս միայն այդ անունով կամ id ստեղնը: Նախքան հրամանը, երկուսն էլ դեռ ընտրում են սերվերը և բանալին:

**Ավելացրեք համատեքստ ձեռքով** ( `connect` փոխարեն), ստուգեք կամ վերանվանեք.

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Հեռացնել համատեքստը** — հուշում է հաստատման համար; անցեք `--yes` այն բաց թողնելու համար (պահանջվում է սկրիպտների / ոչ ինտերակտիվ կեղևների համար, որոնք հակառակ դեպքում ապահով կերպով նվազում են).

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) չի կարող հեռացվել: Ակտիվ համատեքստը հեռացնելը վերադառնում է `default` ին: Հուշում. համատեքստի հեռացումը միայն իջնում է** տեղական** պահպանված հավատարմագրերը — չեղյալ համարել սերվերի նշանը `omniroute tokens revoke <id>` ով, որպեսզի իրականում չեղարկվի մուտքը:

**Արտահանում / ներմուծում** համատեքստերը (օրինակ՝ դրանք մեքենաների միջև տեղափոխելու համար): Արտահանումները լռելյայնորեն բաց են թողնում հավատարմագրերը, ներառյալ հավատարմագրերը, որոնք պահվում են ֆայլի հետադարձ կապի միջոցով: Հստակորեն օգտագործեք `--include-secrets` երբ անհրաժեշտ է շարժական հավատարմագրերի կրկնօրինակում.

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` լուծում է keychain-ի հղումները մինչ արտահանումը և ձախողվում է, եթե որևէ հղում չի կարող կարդալ: `--no-secrets` միշտ գերակայություն ունի: Արտահանման ֆայլերը գրվում են ատոմային ձևով `0600` ռեժիմով: Բացահայտ գաղտնիք կրող արտահանումը դիտարկեք որպես գաղտնի նյութ: Անգլուխ համակարգերում, առանց օգտագործելի OS keychain, CLI ն նորից ընկնում է `config.json` `0600` ռեժիմով և տպում է մեկանգամյա նախազգուշացում; լռելյայն արտահանումը մնում է խմբագրված այս ռեժիմում:

---

## Արագ ամբողջական ստուգում

Պատճենելու և տեղադրելու համար նախատեսված ամբողջական կենսացիկլ՝ հեռավար կարգավորումը զրոյից ստուգելու համար․
միացում, սահմանափակ շրջանակով token-ի ստեղծում, հրամանի ուղղորդում, հետանցում և մաքրում։ Փոխարինեք
`192.168.0.15`-ը ձեր սերվերի host/IP-ով (Tailscale, LAN կամ հրապարակային
`https://…` URL)։

```bash
# 1. Միացում (գաղտնաբառ → admin token, պահպանվում է որպես համատեքստ և դառնում ակտիվ)
omniroute connect 192.168.0.15                 # կամ՝ --key oma_live_xxxx  (առանց գաղտնաբառի)
omniroute contexts current                     # ցուցադրում է հեռավար սերվերը + շրջանակը

# 2. Օգտագործում — կառավարման հրամաններն այժմ կատարվում են հեռավար սերվերի նկատմամբ
omniroute tokens create --name laptop --scope read   # ստեղծել ավելի նեղ շրջանակով token
omniroute tokens list                                 # քողարկված ցանկ՝ հեռավար սերվերից

# 3. Անցում այս ու այն կողմ
omniroute contexts use default                 # → տեղային
omniroute contexts use 192-168-0-15            # → կրկին հեռավար (անունը՝ `contexts list`-ից)

# 4. Մաքրում։ ՆՇՈՒՄ․ `contexts remove`-ը ջնջում է միայն ՏԵՂԱՅԻՆ հավատարմագիրը —
#    այն ՉԻ չեղարկում սերվերի token-ը։ Եթե ցանկանում եք իսկապես դադարեցնել
#    հասանելիությունը, նախ չեղարկեք այն սերվերի կողմից։
omniroute tokens revoke <id|prefix>            # դադարեցնում է հասանելիությունը սերվերում
omniroute contexts remove 192-168-0-15 --yes   # հեռացնել տեղային համատեքստը (նույնիսկ եթե այն ակտիվ է → վերադառնում է default-ին), առանց հարցման
```

> `--yes`-ը `contexts remove`-ը դարձնում է ոչ ինտերակտիվ (պարտադիր է սկրիպտներում/CI-ում․ առանց
> դրա ոչ ինտերակտիվ shell-ն ապահով կերպով մերժում է՝ կախվելու փոխարեն)։ **Ակտիվ**
> համատեքստի հեռացման դեպքում օգտագործումն ինքնաբերաբար վերադառնում է `default`-ին։

---

## Անվտանգության նշումներ

- Թոքենի բաց տեքստը ցուցադրվում է մեկ անգամ․ պահպանվում է միայն SHA-256 հեշը (ինչպես API բանալիների դեպքում)։
- `omniroute connect`-ը կրկին օգտագործում է մուտք գործելու փորձերի կոպիտ ուժով հարձակման արգելափակումը և աուդիտի գրանցումը։
- Փոխանցման համար նախընտրեք HTTPS կամ Tailnet․ միայն հոսթը նշելու դեպքում լռելյայն օգտագործվում է `http://`՝ LAN/Tailscale-ի հետ հարմար աշխատանքի համար։ TLS օգտագործելու համար փոխանցեք ամբողջական `https://…` URL։
- Նախընտրելի տեղային համատեքստի ֆայլը `~/.omniroute/config.json`-ն է (`chmod 600`),
  որը պարունակում է միայն `credentialRef`։ Թոքենը պահվում է օպերացիոն համակարգի
  բանալիների պահոցում (`keytar`) և երբեք չի արտածվում մատյաններում։ Առանց գործող
  ներկառուցված բանալիների պահոցի՝ առանց գրաֆիկական միջավայրի տեղադրումները որպես բացահայտ պահուստային տարբերակ
  օգտագործում են նույն `0600` ֆայլը և մեկ անգամ նախազգուշացում են ցուցադրում։ Բանալիների
  պահոցի բեքենդը տեղադրելուց հետո օգտագործեք `omniroute contexts migrate --yes`։

---

## API endpoints (տեղեկանք)

| Method | Route                 | Auth                          | Scope                                |
| ------ | --------------------- | ----------------------------- | ------------------------------------ |
| POST   | `/api/cli/connect`    | գաղտնաբառ; 2FA, եթե միացված է | — (հանրային, պաշտպանված գաղտնաբառով) |
| GET    | `/api/cli/whoami`     | մուտքի տոկեն                  | read                                 |
| GET    | `/api/cli/tokens`     | մուտքի տոկեն                  | admin                                |
| POST   | `/api/cli/tokens`     | մուտքի տոկեն                  | admin                                |
| DELETE | `/api/cli/tokens/:id` | մուտքի տոկեն                  | admin                                |

Ամբողջական սխեմաների համար տե՛ս [openapi.yaml](../openapi.yaml)։
