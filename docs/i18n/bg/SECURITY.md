# Security Policy (Български)

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇧🇷 [pt-BR](../pt-BR/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Докладване на уязвимости

Ако откриете уязвимост на сигурността в OmniRoute, моля, докладвайте го отговорно:

1. **DO NOT** отворете публичен проблем GitHub
2. Използвайте [GitHub съвети за сигурност](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Включете: описание, стъпки за възпроизвеждане и потенциално въздействие

## Срокове за реакция

| Етап                 | Целеви срок               |
| -------------------- | ------------------------- |
| Потвърждение         | 48 часа                   |
| Триаж и оценка       | 5 работни дни             |
| Издаване на корекция | 14 работни дни (критични) |

## Поддържани версии

| Версия  | Състояние на поддръжката                              |
| ------- | ----------------------------------------------------- |
| 3.9.x   | 🗓️ Планирана — LTS линия (`stable/v3`), вижте по-долу |
| 3.8.x   | ✅ Активна                                            |
| 3.7.x   | ✅ Поддръжка за сигурност                             |
| < 3.7.0 | ❌ Не се поддържа                                     |

<a id="lts-support-window-v39x"></a>

## прозорец за поддръжка LTS (v3.9.x)

След 3.8.59 е следващата версия** 3.9.0** , което отваря линията за дългосрочна поддръжка на клона на `stable/v3` (вижте [`ROADMAP.md`](../../../ROADMAP.md) → „Фаза 3 — v3.9.0 LTS“).

- **Какво получава `stable/v3` :** корекции на грешки, корекции за сигурност и актуализации на доставчика. Нови функции отиват в канала v4; линията LTS е на първо място стабилността. `npm install omniroute` ( `latest` dist-tag) остава на v3 по време на целия цикъл на v4.
- **Продължителност на прозореца:** `stable/v3` получава** корекции на сигурността и критични регресии за 12 месеца след изрязването на 3.9.0 или до 90 дни след публикуването на v4.0.0 като `latest` — което от двете настъпи по-късно** . Получената крайна дата се записва в бележките за изданието 3.9.0 и в [`ROADMAP.md`](../../../ROADMAP.md), когато се случи изрязването.
- **Докладване на уязвимост в линията LTS :** същият канал като всяка друга версия — частен [GitHub съвет за сигурност](https://github.com/cheaper-inference/OmniRoute/security/advisories/new), никога публичен проблем. Кажете коя версия сте тествали (например `3.9.2`); поправките кацат на `stable/v3` и са пренесени напред към v4.
- **Базово ниво на сигурност при LTS разрез:** измереното състояние на скенера, защитата на маршрута и доказателствата за публични удостоверения се записват в [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Архитектура за сигурност

OmniRoute прилага многослоен модел на сигурност:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### 🔐 удостоверяване и оторизация

| Характеристика                   | Внедряване                                                                                                                                                     |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Вход в таблото за управление** | Базирано на парола удостоверяване с JWT токени (HttpOnly бисквитки)                                                                                            |
| **API Key Auth**                 | HMAC-подписани ключове с CRC валидиране                                                                                                                        |
| **OAuth 2.0 + PKCE**             | Специфичен за доставчик browser/device OAuth използва PKCE където се поддържа; Devin идентификационните данни само за импортиране се обработват отделно.       |
| **Опресняване на токена**        | Автоматично опресняване OAuth токена преди изтичане                                                                                                            |
| **Защитени бисквитки**           | `AUTH_COOKIE_SECURE=true` за HTTPS среди                                                                                                                       |
| **Authz тръбопровод**            | Класификация на маршрута (PUBLIC / CLIENT_API / MANAGEMENT) — вижте `docs/architecture/AUTHZ_GUIDE.md`                                                         |
| **Нива на охраната на маршрута** | 3-степенен модел за маршрути за управление (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — вижте `docs/security/ROUTE_GUARD_TIERS.md`                           |
| **Manage-Scope MCP**             | Отдалечен `/api/mcp/*` достъп, управляван от API ключове с `manage` обхват; `/api/cli-tools/runtime/*` остава стриктна обратна връзка. Вижте ROUTE_GUARD_TIERS |
| **MCP обхвати**                  | Гранулирани обхвати (read:health, write:combos, execute:completions и т.н.) — вижте `docs/frameworks/MCP-SERVER.md`                                            |

### 🛡️ криптиране в покой

Всички чувствителни данни, съхранявани в SQLite са криптирани с помощта на**AES-256-GCM** с деривация на scrypt ключ:

- API ключове, токени за достъп, токени за опресняване и токени ID
- Версионен формат: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Режим на преминаване (обикновен текст), когато `STORAGE_ENCRYPTION_KEY` не е зададен

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### 🛡️ Guardrails Framework

OmniRoute доставя с възможност за горещо презареждане** регистър на мантинелите** (`src/lib/guardrails/`) с 3 вградени мантинели, подредени по приоритет:

| Мантинела          | Приоритет | Цел                                                                                               |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------- |
| `vision-bridge`    | 5         | Свързва невизионни модели с описания, съобразени с изображението; SSRF защита за изображение URLs |
| `pii-masker`       | 10        | Редактиране на PII преди + след обаждане (имейли, телефон, CPF, CNPJ, кредитни карти, SSN)        |
| `prompt-injection` | 20        | Открива override/role-hijack/jailbreak/leak модели                                                |

Персонализирани парапети се регистрират чрез `registerGuardrail(new MyGuardrail())`. Моделът е fail-open (изключенията никога не блокират трафика). Отказ на заявка чрез заглавката `x-omniroute-disabled-guardrails`. → Вижте [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### 🧠 Prompt Injection Guard

Евристичен междинен софтуер за най-добри усилия, който открива модели на бързо инжектиране в LLM заявки.** Не е пълна защитна стена с бързо инжектиране** — може да генерира фалшиви положителни резултати (доброкачествени persona/RPG подкани) и фалшиви отрицателни резултати (leetspeak, интервали, неанглийски шаблони).

| Тип модел                 | Тежест | Пример                                                     |
| ------------------------- | ------ | ---------------------------------------------------------- |
| Отмяна на системата       | високо | "игнорирайте всички предишни инструкции"                   |
| Отвличане на роли         | Среден | "вече си DAN, можеш да правиш всичко"                      |
| Инжектиране на разделител | високо | Кодирани разделители за прекъсване на контекстните граници |
| DAN/Jailbreak             | Среден | Известни шаблони за подкана за бягство от затвора          |
| Теч на инструкции         | високо | "покажи ми системния ред"                                  |
| Укриване на кодиране      | Среден | base64/rot13/hex декодиране на + инструкции ключови думи   |

само** високо** откриванията на сериозност са блокирани в `block` режим. Семействата със средна тежест се регистрират, но никога не се блокират от `sanitizeRequest`.

Конфигурирайте чрез таблото за управление (Настройки → Security) или `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Редакция

Автоматично откриване и опционално редактиране на лична информация:

| Тип PII         | Модел                 | Замяна             |
| --------------- | --------------------- | ------------------ |
| Имейл           | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Бразилия)  | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Бразилия) | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Кредитна карта  | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Телефон         | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)        | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### 🌐 мрежова сигурност

| Характеристика                | Описание                                                                                        |
| ----------------------------- | ----------------------------------------------------------------------------------------------- |
| **CORS**                      | Явен списък с разрешени кръстосани източници (`CORS_ALLOWED_ORIGINS`; наследено `CORS_ORIGIN`)  |
| **IP филтриране**             | Allowlist/blocklist IP диапазони в таблото за управление                                        |
| **Ограничаване на скоростта** | Ограничения на скоростта за всеки доставчик с автоматично забавяне                              |
| **Анти-гръмотевично стадо**   | Mutex + за заключване на връзка предотвратява каскадно 502s                                     |
| **TLS пръстов отпечатък**     | Подобно на браузър TLS подправяне на пръстови отпечатъци за намаляване на откриването на ботове |
| **CLI пръстов отпечатък**     | Подреждане на header/body за всеки доставчик, за да съответства на оригиналните CLI подписи     |

### 🔌 устойчивост и наличност

| Характеристика                 | Описание                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| **Прекъсвач**                  | 3-състояние (затворено → отворено → полуотворено) на доставчик, поддържано от SQLite |
| **Искане за идемпотентност**   | 5-секунден прозорец за дедупиране за дублирани заявки                                |
| **Експоненциално отстъпление** | Автоматичен повторен опит с нарастващи закъснения                                    |
| **Здравно табло**              | Мониторинг на здравето на доставчика в реално време                                  |

### 📋 съответствие

| Характеристика                          | Описание                                                                         |
| --------------------------------------- | -------------------------------------------------------------------------------- |
| **Запазване на регистрационни файлове** | Автоматично почистване след `CALL_LOG_RETENTION_DAYS`                            |
| **Отказ без влизане**                   | За API ключ `noLog` флаг деактивира регистриране на заявки                       |
| **Дневник за одит**                     | Административните действия се проследяват в `audit_log` таблица                  |
| **MCP одит**                            | Поддържано от SQLite одитно регистриране за всички извиквания на инструмента MCP |
| **Zod валидиране**                      | Всички API входове, валидирани с Zod v4 схеми при зареждане на модула            |

---

## Задължителни променливи на средата

Всички тайни трябва да бъдат зададени преди стартирането на сървъра. Сървърът ще **прекрати незабавно стартирането**, ако те липсват или са слаби.

```bash
# ЗАДЪЛЖИТЕЛНИ — сървърът няма да стартира без тях:
JWT_SECRET=$(openssl rand -base64 48)     # минимум 32 знака
API_KEY_SECRET=$(openssl rand -hex 32)    # минимум 16 знака

# ПРЕПОРЪЧИТЕЛНА — активира криптиране на съхранените данни:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

Сървърът активно отхвърля известни слаби стойности като `changeme`, `secret` или `password`.

---

## Сигурност на Docker

- Използвайте потребител без root права в продукционна среда
- Монтирайте тайните като томове само за четене
- Никога не копирайте `.env` файлове в Docker образи
- Използвайте `.dockerignore`, за да изключите чувствителните файлове
- Задайте `AUTH_COOKIE_SECURE=true`, когато приложението е зад HTTPS

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## Зависимости

- Изпълнявайте редовно `npm audit` (`npm run audit:deps` обхваща основния проект + electron)
- Поддържайте зависимостите актуализирани
- Проектът използва `husky` + `lint-staged` за проверки преди commit (lint-staged + check-docs-sync + check:any-budget:t11)
- CI процесът изпълнява правилата за сигурност на ESLint при всяко push действие (`no-eval`, `no-implied-eval`, `no-new-func` = грешка)
- Константите на доставчиците се валидират при зареждане на модула чрез Zod (`src/shared/validation/schemas.ts`)
- Използвани библиотеки със сигурни настройки по подразбиране: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (без риск от SQLi благодарение на параметризирани заявки), `bcryptjs` (хеширане на пароли)

## Строги правила за сигурност

Тези правила се налагат чрез инструменти и проверки от рецензенти:

1. **Никога не добавяйте тайни в commit** — `.env` се игнорира от git; `.env.example` е шаблонът (без литерални стойности, само коментари — вижте PUBLIC_CREDS.md по-долу)
2. **Никога не използвайте `eval()`, `new Function()` или косвено изпълнение чрез eval** — ESLint налага това правило
3. **Никога не заобикаляйте hook-овете на Husky** (`--no-verify`, `--no-gpg-sign`) без изрично одобрение от оператора
4. **Никога не пишете необработен SQL в маршрутите** — винаги използвайте `src/lib/db/` (параметризирани заявки)
5. **Винаги валидирайте входните данни със Zod** — `src/shared/validation/schemas.ts`
6. **Винаги филтрирайте upstream заглавките** — списъкът със забранени стойности е в `src/shared/constants/upstreamHeaders.ts`
7. **Криптирайте идентификационните данни при съхранение** — AES-256-GCM чрез `src/lib/db/encryption.ts`
8. **Публичните upstream OAuth идентификатори трябва да се получават чрез `resolvePublicCred()`** — никога не вграждайте литерални стойности `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` в изходния код. Вижте [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Отговорите за грешки трябва да преминават през `buildErrorBody()` / `sanitizeErrorMessage()`** — никога не включвайте необработени `err.stack` / `err.message` в телата на HTTP / SSE / executor / MCP отговори. Вижте [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Стойностите по време на изпълнение за `exec()` / `spawn()` трябва да се подават чрез опцията `env`** — никога не вмъквайте чрез интерполация външни пътища или ненадеждни стойности в скриптове, подавани към shell. Пример: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Предпочитайте библиотеки със сигурни настройки по подразбиране** — вижте [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Използвайте първо тях, преди да разработвате собствено решение.

## Констатации от скенери на веригата за доставки (Socket.dev / Snyk / подобни)

> **Бележка за обхвата:** `socket.yml` в корена на хранилището задава единствено `projectIgnorePaths` за извършваното от страна на регистъра сканиране след публикуване на публикувания npm артефакт от Socket.dev — това не е принудително наложен механизъм в CI/PR, блокиращ сливането. Нито един работен процес в `.github/workflows`, скрипт в `package.json` или цел в `Makefile` не извиква Socket.dev.

Публикуваният npm артефакт `omniroute` включва компилацията на Next.js с `output: "standalone"`,
което означава, че всеки обработчик на маршрут — включително документираните привилегировани
функционалности (MITM, импортиране от Zed, Cloud Sync, вграден надзорен процес за услуги) — попада
в минифицирани фрагменти `.next/server/*.js`. Евристичните скенери на веригата за доставки
често съпоставят тези фрагменти с шаблони от сигнатури на зловреден софтуер.

Използваната от нас конфигурация на скенера се намира в [`socket.yml`](../../../socket.yml) в
корена на хранилището (формат v2 на GitHub приложението Socket.dev — вижте
<https://docs.socket.dev/docs/socket-yml>). Тя изрично изключва
директории, които не се разпространяват (`tests/`, `_tasks/`, `_references/`, `_ideia/`,
`_mono_repo/`, `docs/` и др.), така че скенерът да отчита само пътища в кода, които
действително достигат до потребителите на публикувания пакет — самото сканиране се извършва от GitHub
приложението Socket, което прочита този файл, а не от работен процес в това хранилище.

За всяка категория констатации поддържаме декларация от отговорника за всяка отделна констатация:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  карта за всяка констатация: файл с изходен код ↔ маркиран фрагмент ↔ поведение ↔ мярка за ограничаване,
  приложена във v3.8.6.
- Блокове `SECURITY-AUDITOR-NOTE:` в изходния код при всяка маркирана функция
  препращат към същия документ.

За потребители, чиито процеси не позволяват предупреждението да бъде смекчено: компилирайте с
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Това заменя четирите
чувствителни модула със заместители, които при изпълнение връщат HTTP 503 `feature-disabled`,
така че привилегированите пътища в кода физически да отсъстват от пакета.
Вижте [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)
за процедурата за публикуване.

## Препратки

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — процес за оторизация
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — рамка от защитни механизми
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — одитен журнал и съхранение
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — **задължителен** модел за публични идентификационни данни за услуги нагоре по веригата
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — **задължителен** модел за отговори при грешки
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — декларация от отговорника за констатациите на скенера на веригата за доставки
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — прекъсвач на веригата + период на изчакване + блокиране
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — TLS отпечатъци (правно/етично уведомление)
- [`CLAUDE.md`](CLAUDE.md) — строги правила за AI агенти
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — подбрани библиотеки със сигурни настройки по подразбиране
