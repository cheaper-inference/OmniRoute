# Cursor Provider in Docker Environments (Српски)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CURSOR-DOCKER.md) · 🇪🇹 [am](../../../am/docs/providers/CURSOR-DOCKER.md) · 🇸🇦 [ar](../../../ar/docs/providers/CURSOR-DOCKER.md) · 🇦🇿 [az](../../../az/docs/providers/CURSOR-DOCKER.md) · 🇧🇬 [bg](../../../bg/docs/providers/CURSOR-DOCKER.md) · 🇧🇩 [bn](../../../bn/docs/providers/CURSOR-DOCKER.md) · 🇧🇦 [bs](../../../bs/docs/providers/CURSOR-DOCKER.md) · 🇨🇿 [cs](../../../cs/docs/providers/CURSOR-DOCKER.md) · 🇩🇰 [da](../../../da/docs/providers/CURSOR-DOCKER.md) · 🇩🇪 [de](../../../de/docs/providers/CURSOR-DOCKER.md) · 🇬🇷 [el](../../../el/docs/providers/CURSOR-DOCKER.md) · 🇪🇸 [es](../../../es/docs/providers/CURSOR-DOCKER.md) · 🇪🇪 [et](../../../et/docs/providers/CURSOR-DOCKER.md) · 🇮🇷 [fa](../../../fa/docs/providers/CURSOR-DOCKER.md) · 🇫🇮 [fi](../../../fi/docs/providers/CURSOR-DOCKER.md) · 🇫🇷 [fr](../../../fr/docs/providers/CURSOR-DOCKER.md) · 🇮🇪 [ga](../../../ga/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [gu](../../../gu/docs/providers/CURSOR-DOCKER.md) · 🇳🇬 [ha](../../../ha/docs/providers/CURSOR-DOCKER.md) · 🇮🇱 [he](../../../he/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [hi](../../../hi/docs/providers/CURSOR-DOCKER.md) · 🇭🇷 [hr](../../../hr/docs/providers/CURSOR-DOCKER.md) · 🇭🇺 [hu](../../../hu/docs/providers/CURSOR-DOCKER.md) · 🇦🇲 [hy](../../../hy/docs/providers/CURSOR-DOCKER.md) · 🇮🇩 [id](../../../id/docs/providers/CURSOR-DOCKER.md) · 🇳🇬 [ig](../../../ig/docs/providers/CURSOR-DOCKER.md) · 🇮🇹 [it](../../../it/docs/providers/CURSOR-DOCKER.md) · 🇯🇵 [ja](../../../ja/docs/providers/CURSOR-DOCKER.md) · 🇬🇪 [ka](../../../ka/docs/providers/CURSOR-DOCKER.md) · 🇰🇭 [km](../../../km/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [kn](../../../kn/docs/providers/CURSOR-DOCKER.md) · 🇰🇷 [ko](../../../ko/docs/providers/CURSOR-DOCKER.md) · 🇱🇹 [lt](../../../lt/docs/providers/CURSOR-DOCKER.md) · 🇱🇻 [lv](../../../lv/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [ml](../../../ml/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [mr](../../../mr/docs/providers/CURSOR-DOCKER.md) · 🇲🇾 [ms](../../../ms/docs/providers/CURSOR-DOCKER.md) · 🇲🇹 [mt](../../../mt/docs/providers/CURSOR-DOCKER.md) · 🇲🇲 [my](../../../my/docs/providers/CURSOR-DOCKER.md) · 🇳🇵 [ne](../../../ne/docs/providers/CURSOR-DOCKER.md) · 🇳🇱 [nl](../../../nl/docs/providers/CURSOR-DOCKER.md) · 🇳🇴 [no](../../../no/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [or](../../../or/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [pa](../../../pa/docs/providers/CURSOR-DOCKER.md) · 🇵🇭 [phi](../../../phi/docs/providers/CURSOR-DOCKER.md) · 🇵🇱 [pl](../../../pl/docs/providers/CURSOR-DOCKER.md) · 🇵🇹 [pt](../../../pt/docs/providers/CURSOR-DOCKER.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CURSOR-DOCKER.md) · 🇷🇴 [ro](../../../ro/docs/providers/CURSOR-DOCKER.md) · 🇷🇺 [ru](../../../ru/docs/providers/CURSOR-DOCKER.md) · 🇱🇰 [si](../../../si/docs/providers/CURSOR-DOCKER.md) · 🇸🇰 [sk](../../../sk/docs/providers/CURSOR-DOCKER.md) · 🇸🇮 [sl](../../../sl/docs/providers/CURSOR-DOCKER.md) · 🇸🇪 [sv](../../../sv/docs/providers/CURSOR-DOCKER.md) · 🇰🇪 [sw](../../../sw/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [ta](../../../ta/docs/providers/CURSOR-DOCKER.md) · 🇮🇳 [te](../../../te/docs/providers/CURSOR-DOCKER.md) · 🇹🇭 [th](../../../th/docs/providers/CURSOR-DOCKER.md) · 🇹🇷 [tr](../../../tr/docs/providers/CURSOR-DOCKER.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CURSOR-DOCKER.md) · 🇵🇰 [ur](../../../ur/docs/providers/CURSOR-DOCKER.md) · 🇺🇿 [uz](../../../uz/docs/providers/CURSOR-DOCKER.md) · 🇻🇳 [vi](../../../vi/docs/providers/CURSOR-DOCKER.md) · 🇳🇬 [yo](../../../yo/docs/providers/CURSOR-DOCKER.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CURSOR-DOCKER.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CURSOR-DOCKER.md)

---

Када се OmniRoute покреће унутар Docker-а, застарели токови **Увоз из Cursor IDE-а** /
`cursor-agent` не функционишу јер контејнер не може да види Cursor инсталацију на хосту.
Уместо тога користите **Пријаву преко Cursor-а** (deep-control PKCE).

## Зашто увоз из IDE-а / CLI-ја не функционише у Docker-у

1. **Изолација система датотека** — Аутоматски увоз тражи Linux путање као што је
   `~/.config/Cursor/User/globalStorage/state.vscdb` _унутар_ контејнера.
   На Docker Desktop-у за macOS, база података IDE-а са хоста није подразумевано
   монтирана, а оперативни систем контејнера је Linux чак и када је хост Darwin.
2. **Нема бинарне датотеке `cursor-agent`** — Званичне OmniRoute слике не садрже
   `cursor-agent`. Доступни модели су раније позивали
   `cursor-agent --list-models` преко љуске и, у случају неуспеха, користили статички каталог.
3. **Погрешна бинарна датотека** — **Немојте** bind-монтирати macOS `cursor-agent`
   у Linux контејнер. Неће моћи да се изврши.

## Препоручено: Пријава преко Cursor-а

1. Отворите **Контролна табла → Провајдери → Cursor**.
2. Изаберите картицу **Пријава преко Cursor-а**.
3. Кликните на **Пријава преко Cursor-а** — OmniRoute отвара
   `https://cursor.com/loginDeepControl?…` у прегледачу на вашем **хосту**.
4. Одобрите пријаву у прегледачу, а затим се вратите на контролну таблу. OmniRoute
   проверава `api2.cursor.sh/auth/poll` док токени не стигну.
5. OmniRoute чува токене за **приступ + освежавање** и освежава их преко
   `https://api2.cursor.sh/auth/exchange_user_api_key`.

Овај начин не захтева Cursor IDE или `cursor-agent` унутар контејнера.

## Откриће модела

Са пријављеном везом,** Доступни модели / аутоматска синхронизација** преферира Cursor-ов HTTP `AiService/AvailableModels` каталог користећи токен носиоца везе. Ако то не успе, OmniRoute и даље покушава да хост `cursor-agent` (када је присутан), затим семе статичког регистра.

OmniRoute увек излаже**`auto`** у каталогу (приказ „Ауто”), плус режими рутера у ОпенЦодек стилу**`auto-cost`** ,**`auto-balance`** , и**`auto-intelligence`** . На жици ове мапе у Cursor-ов `default` модел (са `optimization` ModelParameter за три варијанте). Преферирајте `cu/auto` када су премијум модели ван употребе — Ауто често још увек има буџет.

### Каталог уживо је ексклузиван када се синхронизује

Након успешне синхронизације Cursor модела (`cursor-agent --list-models` → упорни синхронизовани каталог или `AvailableModels` дохват са аутентификацијом носиоца изнад),** контролна табла** ,**`/v1/models`** , и** Тест Алл** листа:

1. Модели враћени синхронизацијом уживо
2. Убачени ИД-ови ауто-рутера: `auto`, `auto-cost`, `auto-balance`, `auto-intelligence`
3. Оператер** обичај** модели (увоз/ручно) — се никада не смањује синхронизацијом

Велики статички регистар под `open-sse/config/providers/registry/cursor/` је** само ван мреже** . Када је синхронизација празна (или откривање не успе), листање се враћа у тај регистар.

Ид-ови са суфиксом напора (на пример `claude-4.6-sonnet-high`) могу и даље бити** тражено** у времену извођења: `resolveRequestedModel` уклања суфикс у жицу `ModelParameter`. Ексклузивни списак намерно сакрива те статичке варијанте из Тест Алл тако да се сонде поклапају са оним што Cursor заправо враћа као доступно.

### помагачи

- `providerUsesExclusiveSyncedListing("cursor"|"cu")` — `src/lib/providers/modelListingCapability.ts`
- `mergeProviderModelListing` — спајање контролне табле
- `ensureCursorAutoCatalogEntry` — ауто* ињецт он дисцовери + листинг
- `shouldSuppressStaticModelForExclusiveListing` — `/v1/models` статичка петља

## Ограничења провајдера (квота)

**Потрошња → Ограничења провајдера** за Cursor користи Bearer API-је на `api2.cursor.sh`
(`GetCurrentPeriodUsage` → сажетак потрошње → auth/usage) након PKCE-а или увоза
токена. Застарела путања преко колачића/`cursor.com` контролне табле остаје последња
резервна опција за старије сесије увезене из IDE-а.

Прозори обично садрже **Укупно**, **Аутоматски + Composer** и **API**. Ако
ограничења делују празно, поново покрените **Пријаву преко Cursor-а** или поново
увезите токене (сам увоз из IDE-а више није неопходан).

## Празни окрети / ван употребе

Када Cursor прихвати Рун, али не врати никакав помоћни текст (уобичајено када је премијум коришћење исцрпљено или план не укључује модел), OmniRoute приказује радњи** 429** (ознаке квоте) или а** 404** уз упутство — није голо „Добављач је вратио празан садржај“. 404 је ограничен на ту везу и модел (кратко закључавање модела), тако да други Cursor модели настављају рутирање и прекидач провајдера се не активира. Грешке при стримовању као што је `not_found: AI Model Not Found` (прозор коришћења је исцрпљен) се класификују као**Cursor ограничење брзине / употреба је премашена** и чувајте ту поруку кроз SSE цевовод (дељени заштитни ток празног тока не преписује већ емитовану грешку). Проверите ограничења добављача, испробајте модел**`auto`** , или подићи ограничења Cursor плана.

## Верзија клијента (без графичког окружења)

Без локалне `cursor-agent` инсталације, OmniRoute одређује
`x-cursor-client-version` прво преко env променљиве `CURSOR_AGENT_CLI_VERSION`,
затим преко локално кешираног преузимања података из Cursor инсталационе скрипте,
а на крају преко фиксираног ID-а издања. По потреби поставите
`CURSOR_AGENT_CLI_VERSION` да бисте заменили вредност.

## Резервна опција: Ручни увоз токена

Ако не можете да довршите пријаву у прегледачу:

1. На хосту издвојте токене из Cursor-ове базе `state.vscdb`:

   ```bash
   sqlite3 "$HOME/Library/Application Support/Cursor/User/globalStorage/state.vscdb" \
     "SELECT key, value FROM ItemTable WHERE key IN ('cursorAuth/accessToken','cursorAuth/refreshToken','storage.serviceMachineId');"
   ```

2. Отворите **Увоз токена** у Cursor модалном прозору за аутентификацију.
3. Налепите **приступни токен** и, када је доступан, **токен за освежавање**
   (неопходан за аутоматско освежавање). ID машине је опционалан.

Увози који садрже само приступни токен и даље функционишу, али ће токен истећи
без токена за освежавање — поново га увезите када ћаскање почне да враћа грешке
при аутентификацији.

## Повезано

- Zed смернице за Docker: [`docs/providers/ZED-DOCKER.md`](./ZED-DOCKER.md)
- OpenCodex референца за Cursor пријаву (спољна):
  https://github.com/lidge-jun/opencodex/blob/main/src/oauth/cursor.ts
