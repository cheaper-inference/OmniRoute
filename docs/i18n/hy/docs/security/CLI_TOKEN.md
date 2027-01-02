# CLI Machine-ID Token (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Ընդհանուր նկարագրություն

OmniRoute CLI հրամանները տեղային կառավարման API-ում նույնականացվում են՝ օգտագործելով
`HMAC-SHA256(machine-id, salt)` թոքենը, որն ուղարկվում է հարցման
`x-omniroute-cli-token` վերնագրի միջոցով։

Սա թույլ է տալիս CLI ենթահրամաններին (`omniroute status`, `omniroute providers` և այլն)
կանչել կառավարման վերջնակետերը՝ առանց օգտատիրոջից յուրաքանչյուր գործարկման ժամանակ JWT
կամ գաղտնաբառ պահանջելու։

## Ինչպես է այն աշխատում

1. `getMachineTokenSync()` կարդում է ապարատային մեքենան ID `node-machine-id` միջոցով (վերադառնում է դատարկ տողի ձախողման դեպքում՝ անջատելով CLI auth-ը):
2. Այն հաշվում է `HMAC-SHA256(machine_id, salt)` և վերադարձնում է ամբողջական 64 նիշանոց վեցանկյուն պարունակող — այս մեքենայի հետ կապված որոշիչ, անշրջելի նշան:
3. CLI ուղարկում է նշանը որպես `x-omniroute-cli-token` միայն այս մեքենայի սերվերին. այդ սերվերի մի նավահանգստի մի շրջադարձ URL (`localhost`, `127.0.0.0/8` կամ loopback IPv6): Դրանք `PORT` ի պորտերն են (20128, երբ այն սահմանված չէ), `DASHBOARD_PORT` և `API_PORT`, և նրանք, որոնք գործող սերվերը գրել է `<DATA_DIR>/server/.ports/`: Մեկ այլ ծրագիր կարող է պատասխանել ցանկացած այլ պորտի վրա, այնպես որ այնտեղ օգտագործեք API ստեղնը կամ համատեքստը: Նշան, որը դուք սահմանել եք `OMNIROUTE_CLI_TOKEN` ում, գնում է ցանկացած օղակաձև URL: Նշան կրող հարցումներն օգտագործում են `redirect: error`, ուստի տեղային վերահղումը չի կարող այն փոխանցել այլ ծագման: Փոխարենը հեռավոր համատեքստերն օգտագործում են մուտքի շրջանակի նշաններ: Եթե ածանցումը անհասանելի է, CLI բաց է թողնում վերնագիրը, իսկ `omniroute doctor` հայտնում է ձախողման մասին՝ դատարկ նշանը վավեր համարելու փոխարեն:
4. Սերվերը (`src/server/authz/policies/management.ts`) վերահաշվարկում է սպասվող նշանը նույն աղով և համեմատում է `timingSafeEqual` միջոցով՝ կանխելու ժամանակի վրա հիմնված արդյունահանումը:

## Անվտանգության հատկություններ

| Սեփականություն                          | Մանրամասն                                                                                                                                                                                                    |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Loopback-ը միայն**                    | Ընդունվում է միայն այն դեպքում, երբ սերվերի վստահելի տեղանքի կնիքը (ստացված է իրական TCP հասակակից հասցեից) ասում է loopback: Հաճախորդի կողմից վերահսկվող `Host` վերնագիրը երբեք չի վստահվում տեղանքի համար: |
| **Մշտական ժամանակի համեմատություն**     | `crypto.timingSafeEqual` կանխում է ժամանակային հարձակումները:                                                                                                                                                |
| **Ոչ շրջելի**                           | HMAC ելքը չի կարող վերականգնել մեքենայի ID-ն:                                                                                                                                                                |
| **`always` -protected երթուղիների վրա** | Ընդունված է, ինչպես կառավարման մյուս երթուղիներում. նշանը ստուգվում է `isAlwaysProtectedPath()` առաջ, որն այս երթուղիները կողպված է պահում միայն այն դեպքում, երբ մուտքն անջատված է:                         |
| **Չարտահանվող**                         | Token-ը երբեք չի գրվում սկավառակի վրա կամ գրանցվում:                                                                                                                                                         |

## Լռելյայն salt (պատահական՝ յուրաքանչյուր տեղադրման համար)

Երբ `OMNIROUTE_CLI_SALT`-ը սահմանված չէ, salt-ը պատահական 64 նիշանոց տասնվեցական տող է, որը գեներացվում է մեկ անգամ և պահպանվում է `<DATA_DIR>/cli-token-salt.json`-ում (`0600` ռեժիմով), այլ ոչ թե շտեմարանում ներառված `omniroute-cli-auth-v1` հաստատուն արժեքը։ Թե՛ `src/lib/machineToken.ts`-ում գտնվող `getActiveSalt()`-ը, թե՛ դրա համարժեք իրականացումը `bin/cli/utils/cliToken.mjs`-ում կարդում են նույն ֆայլը, ուստի սերվերը և այս տեղադրման շրջանակում CLI-ի յուրաքանչյուր կանչ օգտագործում են նույն արժեքը։ Շտեմարանում ներառված հաստատուն արժեքն օգտագործվում է միայն որպես վերջին հնարավոր պահուստային տարբերակ, երբ դեռ հնարավոր չէ ստանալ պահպանված կամ միջավայրից վերցված salt (օրինակ՝ միայն CLI-ի թարմ տեղադրման դեպքում՝ նախքան սերվերի առաջին գործարկումը)։ Սա վերացնում է հին՝ ամրագրված լռելյայն հաստատուն արժեքի խոցելիությունը. `/etc/machine-id`-ը սովորաբար հասանելի է բոլոր օգտատերերի համար, ուստի հակառակ դեպքում ցանկացած տեղային օգտատեր կարող էր ստանալ նույն թոքենը յուրաքանչյուր այն տեղադրման համար, որտեղ `OMNIROUTE_CLI_SALT` երբևէ սահմանված չի եղել։

Եթե salt-ը հնարավոր չէ կարդալ կամ ստեղծել, և՛ սերվերը, և՛ CLI-ն յուրաքանչյուր պրոցեսի համար մեկ անգամ նախազգուշացում են արտածում՝ նախքան համատեղելիության համար նախատեսված պահուստային արժեքն օգտագործելը։ Նախազգուշացումը չի պարունակում salt, թոքեն, ֆայլային համակարգի ուղի կամ սկզբնական սխալի տվյալներ։ Վերականգնեք `DATA_DIR`-ի հասանելիությունը կամ սահմանեք `OMNIROUTE_CLI_SALT`, ապա վերագործարկեք համապատասխան պրոցեսը։ Նախազգուշացումը խնդիրը տեսանելի է դարձնում, սակայն հանրային պահուստային salt-ը մասնավոր չի դարձնում և CLI նույնականացումը չի անջատում։ Արդեն գոյություն ունեցող վավեր պահպանված salt-երը և միջավայրի բացահայտ վերասահմանումները պահպանում են իրենց նախկին թոքենների արժեքները։

## Salt-ի ռոտացիա

Սահմանեք `OMNIROUTE_CLI_SALT`-ը՝ ածանցված թոքենը առանց կոդային փոփոխությունների ռոտացիայի ենթարկելու համար. այն միշտ առաջնահերթություն ունի յուրաքանչյուր տեղադրման համար պահպանված salt-ի նկատմամբ։ Ռոտացիայից հետո այս մեքենայի բոլոր CLI գործընթացներն ինքնաբերաբար կօգտագործեն նոր թոքենը։ Օգտակար է գործընթացների ցանկի արտահոսքից հետո, որը կարող էր բացահայտել նախորդ ածանցված արժեքը։

```bash
# Մշտական ռոտացիա (ավելացրեք shell-ի պրոֆիլում)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Ստուգեք, որ նոր թոքենն օգտագործվում է
omniroute status
```

## Հին ձևաչափ (SHA-256, 32 նիշ) — դեռ ընդունվում է

Մինչև վերը նշված HMAC ձևաչափը CLI-ն իր թոքենն ածանցում էր որպես
`SHA-256(machineId + salt).hex[0..32]` (32 նիշանոց նախածանց)
`bin/cli/utils/cliToken.mjs`-ում (`getLegacyCliTokenSync`՝ `src/lib/machineToken.ts`-ում)։

Հետադարձ համատեղելիության համար սերվերն ընդունում է **երկու** ձևաչափն էլ. ստուգիչը կառուցում է
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` և մուտքային վերնագիրը համեմատում է յուրաքանչյուրի հետ՝ օգտագործելով `timingSafeEqual`
(`src/server/authz/policies/management.ts` և `src/lib/middleware/cliTokenAuth.ts`)։
Այսպիսով, թոքենը վավեր է, եթե այն համապատասխանում է **կամ** 64 նիշանոց HMAC ամփոփագրին, **կամ** հին ձևաչափի 32 նիշանոց SHA-256 նախածանցին։

**Հրաժարում.** սահմանեք `OMNIROUTE_DISABLE_CLI_TOKEN=true` (`env`-ում կամ `.env`-ում)՝ CLI թոքենի մեխանիզմն ամբողջությամբ անջատելու համար. այդ դեպքում բոլոր հասանելիությունների համար պահանջվում է հստակ նշված API բանալի։ Բազմաօգտատեր հոսթերում սա խորհուրդ է տրվում, քանի որ `machine-id`-ը սահմանվում է ըստ սարքի (ոչ թե ըստ օգտատիրոջ), և նույն հոսթի մեկ այլ օգտատեր կարող է հաշվարկել նույն թոքենը։

## Ֆայլեր

| Ֆայլ                                      | Նպատակը                                   |
| ----------------------------------------- | ----------------------------------------- |
| `src/lib/machineToken.ts`                 | Նշանների ածանցում (`getMachineTokenSync`) |
| `bin/cli/utils/cliToken.mjs`              | Նույն ածանցյալի CLI-կողային հայելին       |
| `<DATA_DIR>/cli-token-salt.json`          | Մշտական պատահական մեկ տեղադրման աղ        |
| `<DATA_DIR>/server/.ports/`               | Գործող սերվերների Pid և նավահանգիստները   |
| `src/lib/runtime/serverPortsFile.ts`      | Ֆայլերը գրում է `server/.ports/` ով       |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` հաստատուն              |
| `src/server/authz/policies/management.ts` | Սերվերի կողմից ստուգում                   |
| `src/server/authz/routeGuard.ts`          | Loopback host ստուգում (`isLoopbackHost`) |

## Տես նաև

- `docs/security/ROUTE_GUARD_TIERS.md` — երթուղիների պաշտպանության մակարդակները
- `docs/architecture/AUTHZ_GUIDE.md` — լիարժեք լիազորման հոսքագիծը
