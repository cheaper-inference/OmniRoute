# Developer environment notes (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

На этой странице описано поведение локального файла `.env` в проекте, а также порядок работы с файлами окружения и секретами при разработке OmniRoute.

## Настройка оформления заказа

Запустите эти команды в кассе с собственным деревом зависимостей.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Сценарий установки подготавливает профиль `root-dev`, проверяет установленные зависимости, синхронизирует `.env` с `.env.example` и устанавливает Husky. Запустите `npm run env:sync` еще раз после внесения изменений в шаблон. Существующие значения сохраняются.

CI устанавливается вместе с `npm ci --ignore-scripts` и использует [проверенную политику](../config/quality/npm-install-scripts.json) для заданий, которым требуется Bun или OpenCode. Он запускает встроенные проверки во время выполнения и синхронизирует `.env` как для новых установок, так и для восстановленных кешей зависимостей. Чтобы увидеть, какой крючок выбирает профиль, запустите `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Ключевые моменты:

- `.gitignore` репозитория уже игнорирует файлы `.env*` (см. запись `.gitignore` ). Не удаляйте и не изменяйте это правило, если вы намеренно не намерены зафиксировать конкретный файл примера и не имеете для этого документированного процесса.
- Если в репозиторий случайно попадает настоящий секрет, немедленно rotate/revoke учетные данные и удалите их из истории репозитория (например, с помощью `git filter-repo` или эквивалентного рабочего процесса исправления). Если вам нужна помощь, свяжитесь с владельцем security/contact.
- Для CI и рабочей среды используйте секреты CI или диспетчер секретов (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault и т. д.), а не сохраняйте секреты в файлах.

## Рекомендуемый локальный рабочий процесс

- Храните `.env` только в локальном рабочем каталоге. Используйте `.env.example` (он уже отслеживается), чтобы документировать обязательные переменные и допустимые примеры значений.
- При локальном запуске тестов, которым требуются значения, похожие на секреты, отдавайте предпочтение синтетическим заполнителям или временным ключам, создаваемым во время выполнения, а не настоящим учётным данным.
- Добавляйте в тесты, использующие заполнители, короткий комментарий, чтобы рецензенты понимали, что тестовые данные являются синтетическими.

## Примечания о сканерах

- Некоторые скомпилированные или бинарные ресурсы (например, встроенные WASM-объекты в формате base64) могут содержать ASCII-подстроки, похожие на учётные данные, и вызывать срабатывание текстовых сканеров секретов. Если такие ресурсы легитимны, добавьте их в список разрешений сканера или исключите соответствующие каталоги в его конфигурации.

## Если вы обнаружили утечку

1. Немедленно замените/отзовите ключ.
2. Удалите секрет из истории и при необходимости принудительно отправьте очищенную ветку.
3. Уведомите сопровождающих и следуйте принятому в вашей организации контрольному списку реагирования на инциденты.
