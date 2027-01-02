# Chaos Mode (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Приладова панель:**** Режим хаосу** (бічна панель) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (сеанс інформаційної панелі) · `POST /api/skills/collect/chaos` ( ключ API )** Джерело:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Режим хаосу надсилає** одне завдання декільком провайдерам одночасно** — кожен постачальник, який бере участь, надає один екземпляр моделі, і ви отримуєте всі відповіді пліч-о-пліч (або в ланцюжку). Це багатомодельна поверхня виконання, а не стратегія маршрутизації: вона ніколи не впливає на ваш звичайний трафік `/v1/chat/completions`.

**Неоднозначність — три різні речі постачаються з «хаосом» у назві:**

| річ                            | Що це таке                                                                                                                                                                                      | Де задокументовано                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Режим хаосу**                | Сторінка панелі інструментів + API описана тут: розгортання одного завдання багатьом постачальникам (паралельним або спільним).                                                                 | Цей посібник                                 |
| `auto/chaos`                   | Ідентифікатор моделі Auto-Combo: паралельне розгортання, одна модель на кожного провайдера, один вихідний виклик для кожного. Несправне впорскування ( [деталі](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Комбінована конфігурація Chaos | Постійна комбінація з `config.chaos.enabled` розгортається так само (лише API); `judgeModel` вибирає лише остаточну відповідь, без виклику синтезу.                                             | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: паралельне розгортання

`auto/chaos` є** ні** ручка перевірки несправності або тестування на стійкість. Запит `model: "auto/chaos"` на `/v1/chat/completions`:

1. Будує панель з** одна модель на постачальника** : перший кандидат кожного підключеного постачальника, у порядку пулу кандидатів, до 5 учасників (`OMNIROUTE_CHAOS_MAX_PANEL`, не більше 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Пакет ваги `chaos-mode` лише встановлює `weight` кожного учасника; фанат не читає це.
2. Надсилає однаковий запит кожному учаснику панелі** паралельно** , таким чином, один запит коштує одного вихідного виклику на учасника панелі (`open-sse/services/autoCombo/chaosEngine.ts`, відправлений з `open-sse/services/combo.ts`).
3. Потоково передає один рядок стану на кожного учасника панелі: коментар SSE (`: chaos <index> ok|fail <model>`) за замовчуванням, а також подія `omni-chaos-part` (`model`, `index`, `ok`, `error`), коли запит встановлює `stream_options.include_chaos_parts: true`. Вони не містять тексту відповіді.
4. Надсилає** один** відповідь панелі як остаточний фрагмент у стилі OpenAI: перший учасник панелі (`auto/chaos` встановлює його як `judgeModel`), коли він досягає успіху, інакше останній успішний учасник. Інші відповіді панелі не повертаються, тому ви платите за N викликів і отримуєте одне завершення.

## Налаштування

1. ВІДЧИНЕНО** Приладова панель → Chaos Mode** (`/dashboard/chaos`).
2. Поверніть його** на** Кораблі режиму хаосу —** вимкнено за замовчуванням** (`enabled: false` в `src/lib/chaos/chaosConfig.ts`). Якщо вимкнено, `POST /api/chaos/run` відповідає `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Виберіть учасників і параметри за замовчуванням (зберігаються для кожного екземпляра через магазин налаштувань):

   | Поле                | Сенс                                                                            | За замовчуванням / обмеження                             |
   | ------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------- |
   | `enabled`           | Головний вимикач                                                                | `false`                                                  |
   | `defaultMode`       | `parallel` або `collaborative` (див. нижче)                                     | `parallel`                                               |
   | `providerOverrides` | Участь кожного постачальника (`providerId`, необов’язково `modelId`, `enabled`) | порожній = кожного активного постачальника, максимум 200 |
   | `systemPrompt`      | Перевизначення для вбудованого підказки системи Chaos                           | необов'язково, максимум 10 000 символів                  |
   | `timeoutMs`         | Максимальний час на виклик моделі                                               | `120000` (5 000–600 000)                                 |
   | `maxTokens`         | `max_tokens` на виклик моделі                                                   | `4096` (256–128 000)                                     |

4. Надайте кожному постачальнику-учаснику a** модель** . Модель постачальника — це `modelId` його ввімкненого перевизначення на сторінці режиму хаосу (він виграє), інакше** модель за замовчуванням** його зв'язку. Ідентифікатор постачальника ніколи не використовується як назва моделі. Провайдер, у якого немає ні того, ні іншого** не називається** : він відображається в результатах як `status: "error"` із повідомленням _"Для цього постачальника не встановлено модель. Встановіть для нього модель на сторінці режиму хаосу або модель за замовчуванням у з’єднанні."_ та порожнім `modelId`, тоді як інші постачальники працюють нормально. Якщо жоден із вибраних постачальників не має моделі, запуск завершується невдало перед будь-яким висхідним запитом із повідомленням _"Жоден постачальник не має встановленої моделі. …"_ (HTTP 500 на обох кінцевих точках).
5. Запустити a** тест із самої сторінки** — панель результатів показує відповідь, статус і тривалість кожного постачальника.

## Режими виконання

- **`parallel`** — кожна модель одночасно отримує те саме завдання; ви отримуєте всі відповіді
  незалежно одна від одної.
- **`collaborative`** — моделі запускаються **ланцюжком**: кожна з них бачить результат попередньої моделі й
  отримує запит уточнити, розширити, критично оцінити його або запропонувати альтернативу. Поле `summary`
  у відповіді об’єднує успішні результати в порядку ланцюжка (паралельні запуски не мають `summary`).

## API

### сеанс інформаційної панелі `POST /api/chaos/run` —

Аутентифікація за допомогою файлів cookie (сеанс керування — див. [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); використовується сторінкою інформаційної панелі.

```jsonc
// body
{
  "task": "Compare approaches to X", // required
  "providers": ["glm", "kimi"], // optional filter
  "mode": "parallel", // optional — overrides defaultMode
  "systemPrompt": "…", // optional override
  "maxTokens": 4096, // optional override
}
```

### ключ `POST /api/skills/collect/chaos` — API

Варіант носія-токена для зовнішніх абонентів. Ключ повинен нести** Дозвіл на режим хаосу** (`chaosModeEnabled`), що є** за замовчуванням вимкнено** — увімкнути його за ключ** Dashboard → API Manager → edit key → permissions → Chaos Mode** . Те саме тіло, що й вище.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Обидві кінцеві точки повертають однакову форму:

```jsonc
{
  "task": "…",
  "mode": "parallel",
  "startedAt": "2026-09-01T00:00:00.000Z",
  "totalProviders": 3,
  "totalResults": 3,
  "models": [
    {
      "providerId": "glm",
      "providerName": "GLM",
      "modelId": "glm-4.7",
      "status": "success",
      "content": "…",
      "durationMs": 3210,
    },
  ],
  "summary": "…", // collaborative mode only
}
```

## Усунення несправностей

- **`400 Chaos Mode is not enabled`** — крок 2 вище: глобальний перемикач вимкнено.
- **ключ API відхиляється на `/api/skills/collect/chaos`** — ключ не має дозволу `chaosModeEnabled` для кожного ключа (за умовчанням вимкнено; це налаштування, а не помилка).
- **Провайдер показує `No model set for this provider`** — встановлює свою модель на сторінці Chaos Mode або модель за замовчуванням у своєму з’єднанні (див. Налаштування, крок 4).
- **У результатах відсутній постачальник, якого ви очікували** — перевірте `providerOverrides` на сторінці Chaos Mode (вимкнене перевизначення виключає його) і чи активне підключення до постачальника.
