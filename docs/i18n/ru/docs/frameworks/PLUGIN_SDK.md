# OmniRoute Plugin SDK (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Быстрый старт

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "my-plugin",
  priority: 50,
  onRequest: async (ctx) => {
    console.log(`Request ${ctx.requestId} for ${ctx.model}`);
  },
  onResponse: async (ctx, response) => {
    console.log(`Response for ${ctx.requestId}`);
    return response;
  },
  onError: async (ctx, error) => {
    console.error(`Error: ${error.message}`);
  },
});
```

## Ссылка API

### `definePlugin(def: PluginDefinition): Plugin`

Фабричная функция, которая создает объект Plugin со значениями по умолчанию.

**Параметры:**

- `name` (строка, обязательная) — Имя плагина в кебаб-кебабе
- `priority` (число, необязательно, по умолчанию: 100) — Нижний запускается первым
- `enabled` (логическое значение, необязательно, по умолчанию: true) — Запуск включен?
- `onRequest` (функция, необязательно) — Запускается перед обработчиком чата
- `onResponse` (функция, необязательно) — Запускается после обработчика чата
- `onError` (функция, необязательно) — Запускается при ошибке обработчика

### `blockRequest(response?): BlockingHookResult`

Заблокируйте запрос и при необходимости верните специальный ответ.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Измените тело запроса до того, как оно достигнет поставщика.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Результатом перехвата является патч с фиксированной областью действия. `stream` всегда сохраняет значение, с которым был принят запрос, поэтому перехватчик не может переключить вызов между потоковым и непотоковым вызовом. Перехватчик, изменяющий `model` снова проверяется на соответствие правилам модели ключа API : применяется модель, которую ключ может использовать, а модель, которую ключ не может использовать, блокирует запрос с пометкой 403 `plugin_block` (это записывает строка журнала `plugin_body_patch_denied` ). Запрос без ключа API или ключ без правила модели не ограничен. Сообщения и поля выборки по-прежнему можно изменить.

### `addMetadata(metadata): PluginResult`

Прикрепите метаданные к контексту запроса.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Контекст плагина (`PluginContext`)

| Поле         | Тип                       | Описание                              |
| ------------ | ------------------------- | ------------------------------------- |
| `requestId`  | `string`                  | Уникальный идентификатор запроса      |
| `model`      | `string`                  | Запрошенное название модели           |
| `provider`   | `string`                  | Целевой поставщик ID                  |
| `body`       | `Record<string, unknown>` | Тело запроса                          |
| `headers`    | `Record<string, string>`  | Заголовки запросов (см. примечание)   |
| `metadata`   | `Record<string, unknown>` | Изменяемые метаданные                 |
| `timestamp`  | `number`                  | Временная метка запроса               |
| `apiKeyInfo` | `object` (необязательно)  | Метаданные ключа API (см. примечание) |

Контекст никогда не содержит учетные данные клиента: заголовки `authorization`, `x-api-key`, `proxy-authorization` и `cookie` удаляются (любой регистр), а `apiKeyInfo` сохраняет метаданные ключа (такие как `id`, `name` и `scopes`), но не значение ключа или его отпечаток (`redactPluginContext()` в `src/lib/plugins/hooks.ts`). Это относится к `onRequest`, `onResponse` и `onError`.

## Манифест (`plugin.json`)

```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "description": "A sample plugin",
  "author": "your-name",
  "main": "index.js",
  "hooks": {
    "onRequest": { "enabled": true, "priority": 50 },
    "onResponse": true,
    "onError": false
  },
  "requires": {
    "permissions": ["network", "file-read"]
  },
  "enabledByDefault": false,
  "configSchema": {
    "apiKey": {
      "type": "string",
      "description": "API key for external service"
    },
    "maxRetries": { "type": "number", "min": 1, "max": 10, "default": 3 },
    "debug": { "type": "boolean", "default": false },
    "mode": { "type": "string", "enum": ["fast", "slow"], "default": "fast" }
  }
}
```

### Приоритет хуков

Хуки можно настроить с указанием приоритета (меньшее значение выполняется первым):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Или в виде простых логических значений (приоритет по умолчанию — 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Система разрешений

По умолчанию плагины** не изолирован в песочнице** . Каждый активный плагин запускается как отдельный обычный дочерний процесс Node.js (`loadPlugin()` в `src/lib/plugins/loader.ts`) под тем же пользователем операционной системы, что и OmniRoute, без контекста VM и флагов разрешений Node.js. Код плагина может использовать `node:fs`, `node:child_process`, `fetch` и любой другой Node.js API: он может читать и записывать любой файл, который может использовать пользователь OmniRoute (включая каталог данных), запускать программы и подключаться к сети.

`requires.permissions` манифеста принимает `network`, `file-read`, `file-write`, `env` и `exec`. При настройках по умолчанию во время выполнения действует только `env`.

### Модель разрешений с согласием (`PLUGIN_PERMISSION_MODEL_ENABLED`)

Флаг функции `PLUGIN_PERMISSION_MODEL_ENABLED` (категория `security`,** выключено по умолчанию** ) запускает каждый процесс плагина с [моделью разрешений Node.js](https://nodejs.org/api/permissions.html) (`--permission`, принимаемой каждой поддерживаемой строкой Node.js : 22.22 +, 24 и 26). Флаги создаются из манифеста `buildPermissionModelArgs()` в `src/lib/plugins/permissionModel.ts`. Флаг считывается при активации плагина, поэтому он применяется к плагинам, активированным после изменения; деактивируйте и активируйте работающий плагин, чтобы применить его.

Каталог данных плагина — `plugin-data/<plugin-name>` расположенный рядом с корнем плагина (по умолчанию `~/.omniroute/plugin-data/<plugin-name>`, `getPluginDataDir()`). Если этот флаг включен, его путь передается плагину как `PLUGIN_DATA_DIR`.

| Разрешение   | Флаг выключен (по умолчанию)                                                                                                                                                                                                    | Флаг включен                                                                                                                                                                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (никто)      | Полные права пользователя OmniRoute.                                                                                                                                                                                            | Файл читается только внутри каталога плагина. Ни записи файлов, ни дочерних процессов, ни рабочих потоков, ни собственных надстроек, ни WASI.                                                                                                                 |
| `env`        | Процесс плагина также получает `PORT`, `HOSTNAME`, `TZ` и `TMPDIR`. Без него он получает только `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` и `PLUGIN_NAME` (плюс `SystemRoot` и `windir` на Windows). | То же самое, что и со снятым флагом.                                                                                                                                                                                                                          |
| `file-read`  | Нет (только декларация).                                                                                                                                                                                                        | Каталог данных плагина также становится доступным для чтения (он создается, если отсутствует).                                                                                                                                                                |
| `file-write` | Нет (только декларация).                                                                                                                                                                                                        | Каталог данных плагина становится доступным для чтения и записи (`--allow-fs-write`). Больше ничего писать нельзя.                                                                                                                                            |
| `exec`       | Нет (только декларация).                                                                                                                                                                                                        | Дочерние процессы разрешены (`--allow-child-process`). Node.js передает флаги разрешений дочерним процессам Node.js через `NODE_OPTIONS`, но любая другая программа работает без ограничений, поэтому `exec` эффективно снимает ограничения файловой системы. |
| `network`    | Нет (только декларация).                                                                                                                                                                                                        | Никто. Модель разрешений Node.js не ограничивает исходящий доступ к сети, поэтому `network` остается декларацией и никогда не применяется принудительно.                                                                                                      |

Включение флага блокирует плагины, которые читают файлы за пределами своего собственного каталога (например, модуль, разрешенный из родительского `node_modules`), записывают куда угодно, кроме своего каталога данных, или порождают процессы без объявления `exec`. Даже при наличии флага плагин сохраняет доступ к сети и работает от имени пользователя OmniRoute, поэтому устанавливайте только те плагины, источнику которых вы доверяете.

## Схема конфигурации

Определите настраиваемые параметры в `configSchema`:

```json
{
  "configSchema": {
    "apiKey": { "type": "string", "description": "External API key" },
    "maxRetries": { "type": "number", "min": 1, "max": 10, "default": 3 },
    "debug": { "type": "boolean", "default": false },
    "mode": { "type": "string", "enum": ["fast", "slow"], "default": "fast" }
  }
}
```

Типы полей: `string`, `number`, `boolean`, `select`

Параметры поля: `default`, `min`, `max`, `enum`, `description`

Значения конфигурации сохраняются в базе данных и доступны через страницу конфигурации информационной панели.

Плагин, установленный на диске, получает свою собственную конфигурацию как `ctx.config` при каждом перехвате: настройки `configSchema` по умолчанию переопределяются сохраненными значениями, считываемыми во время вызова. `onResponse` называется `(ctx, response)`, а `onError` `(ctx, error)`, причем `error` сокращается до `{ name, message }`; оба значения также доступны как `ctx.response` и `ctx.error`.

То, что `onRequest` записывает в `ctx.metadata`, независимо от того, возвращено оно или нет, видно `onResponse` и `onError` одного и того же клиентского запроса, включая попытку переключения при отказе, которая пропускает `onRequest`. Событие завершения потока не несет метаданных: сопоставьте его с помощью `requestId`.

## Встроенные события

| Событие           | Когда срабатывает                       | Полезная нагрузка             |
| ----------------- | --------------------------------------- | ----------------------------- |
| `onRequest`       | Перед обработчиком чата                 | Контекст запроса              |
| `onResponse`      | После обработчика чата                  | Данные ответа                 |
| `onError`         | При ошибке обработчика                  | Объект ошибки                 |
| `onModelSelect`   | Модель выбрана для маршрутизации        | Информация о модели           |
| `onComboResolve`  | Составная маршрутизация разрешена       | Целевые назначения комбинации |
| `onRateLimit`     | Достигнуто ограничение частоты запросов | Информация об ограничении     |
| `onQuotaExhaust`  | Квота исчерпана                         | Информация о квоте            |
| `onProviderError` | Провайдер вернул ошибку                 | Сведения об ошибке            |
| `onStreamStart`   | Поток SSE запущен                       | Информация о потоке           |
| `onStreamEnd`     | Поток SSE завершён                      | Статистика потока             |
| `onInstall`       | Плагин установлен                       | `{ name, version, manifest }` |
| `onActivate`      | Плагин активирован                      | `{ name, version, manifest }` |
| `onDeactivate`    | Плагин деактивирован                    | `{ name, version, manifest }` |
| `onUninstall`     | Плагин удалён (до удаления файлов)      | `{ name, version, manifest }` |

## Примеры

### Регистратор запросов

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Ограничитель скорости

```ts
import { definePlugin, blockRequest } from "omniroute/plugins/sdk";

const requests = new Map<string, number[]>();

export default definePlugin({
  name: "rate-limiter",
  priority: 10,
  onRequest: async (ctx) => {
    const key = ctx.apiKeyInfo?.id || "anonymous";
    const now = Date.now();
    const window = 60000; // 1 minute
    const maxRequests = 100;

    const timestamps = (requests.get(key) || []).filter((t) => t > now - window);
    timestamps.push(now);
    requests.set(key, timestamps);

    if (timestamps.length > maxRequests) {
      return blockRequest({ error: "Rate limit exceeded", status: 429 });
    }
  },
});
```

### Ответный трансформатор

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "response-transformer",
  onResponse: async (ctx, response) => {
    if (response.choices) {
      response.choices = response.choices.map((c: any) => ({
        ...c,
        message: { ...c.message, content: c.message.content.trim() },
      }));
    }
    return response;
  },
});
```
