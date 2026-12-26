# Developer environment notes (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Ова страница објашњава понашање локалне `.env` датотеке у пројекту и начин управљања датотекама окружења и тајнама током развоја OmniRoute-а.

## Подешавање плаћања

Покрените ове команде у цхецкоут-у са сопственим стаблом зависности.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Скрипта за подешавање припрема `root-dev` профил, проверава инсталиране зависности, синхронизује `.env` са `.env.example` и инсталира Хуски. Поново покрените `npm run env:sync` након повлачења промена у шаблону. Постојеће вредности су сачуване.

CI се инсталира са `npm ci --ignore-scripts` и користи [прегледану политику](../config/quality/npm-install-scripts.json) за послове којима је потребан Bun или OpenCode. Покреће изворне провере времена извршавања и синхронизује `.env` за нове инсталације и враћене кешове зависности. Да видите коју куку профил бира, покрените `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Кључне тачке:

- `.gitignore` спремишта већ игнорише `.env*` датотеке (погледајте унос `.gitignore` ). Немојте уклањати или мењати то правило осим ако намерно не намеравате да урезујете конкретан пример датотеке и имате документован процес за то.
- Ако је права тајна случајно предата репо-у, rotate/revoke акредитив одмах и уклоните га из историје спремишта (на пример, коришћењем `git filter-repo` или еквивалентног тока поправљања). Контактирајте власника security/contact ако вам је потребна помоћ.
- За CI и производњу, користите CI тајне или менаџер тајни (GitHub Ацтионс Сецретс, Азуре Кеи Ваулт, HashiCorp Ваулт, итд.) уместо да урезујете тајне у датотеке.

## Препоручени локални ток рада

- Чувајте `.env` само у свом локалном радном простору. Користите `.env.example` (која се већ прати) да документујете обавезне променљиве и прихватљиве пример вредности.
- Када локално покрећете тестове који захтевају вредности налик тајнама, користите синтетичке заменске вредности или краткотрајне кључеве генерисане током извршавања, уместо правих акредитива.
- У тестове који користе заменске вредности додајте кратак коментар како би они који прегледају код разумели да су тестни подаци синтетички.

## Напомене о скенерима

- Нека компајлирана или бинарна средства (нпр. уграђени base64 WASM бинарни садржаји) могу да садрже ASCII подниске који изгледају као акредитиви и могу да активирају текстуалне скенере тајни. Ако су та средства легитимна, додајте их на листу дозвољених ставки скенера или изузмите директоријуме у конфигурацији скенера.

## Ако откријете цурење

1. Одмах замените/опозовите кључ.
2. Уклоните тајну из историје и, ако је потребно, принудно отпремите очишћену грану.
3. Обавестите одржаваоце и пратите контролни списак своје организације за реаговање на инциденте.
