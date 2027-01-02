# Chaos Mode (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Панель управления:**** Режим Хаоса** (боковая панель) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (сеанс информационной панели) · `POST /api/skills/collect/chaos` (клавиша API )** Источник:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Режим Хаоса отправляет** одно задание сразу нескольким провайдерам** — каждый участвующий поставщик предоставляет один экземпляр модели, и вы получаете все ответы параллельно (или в цепочке). Это многомодельная поверхность выполнения, а не стратегия маршрутизации: она никогда не затрагивает ваш обычный трафик `/v1/chat/completions`.

**Значение — Три разных вещи имеют слово «хаос» в названии:**

| Вещь                     | Что это такое                                                                                                                                                                                                                    | Где задокументировано                        |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Режим Хаоса**          | Страница информационной панели + API, описанная здесь: распределите одну задачу по нескольким поставщикам (параллельно или совместно).                                                                                           | Это руководство                              |
| `auto/chaos`             | Идентификатор модели автоматического комбинирования: параллельное разветвление, по одной модели на каждого провайдера, по одному восходящему вызову на каждого. Не внесение ошибок ( [подробнее](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Комбо-конфигурация хаоса | Постоянное комбо с фанатами `config.chaos.enabled` таким же образом (только API); `judgeModel` выбирает только окончательный ответ, без вызова синтеза.                                                                          | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: параллельный разветвление

`auto/chaos` это** нет** ручка для внесения ошибок или проверки устойчивости. Запрос `model: "auto/chaos"` на `/v1/chat/completions`:

1. Строит панель из** одна модель от каждого поставщика** : первый кандидат каждого подключенного провайдера в порядке пула кандидатов, до 5 участников (`OMNIROUTE_CHAOS_MAX_PANEL`, максимум 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Пакет весов `chaos-mode` устанавливает только `weight` каждого члена; разветвитель его не читает.
2. Отправляет один и тот же запрос каждому участнику панели.** параллельно** , поэтому один запрос стоит один восходящий вызов на каждого члена панели (`open-sse/services/autoCombo/chaosEngine.ts`, отправленный из `open-sse/services/combo.ts`).
3. Передает по одной строке состояния для каждого члена панели по мере ее поступления: комментарий SSE (`: chaos <index> ok|fail <model>`) по умолчанию, плюс событие `omni-chaos-part` (`model`, `index`, `ok`, `error`), когда запрос устанавливает `stream_options.include_chaos_parts: true`. Они не содержат текста ответа.
4. Отправляет** один** Ответ панели в качестве финального фрагмента в стиле OpenAI: ответ первого участника панели (`auto/chaos` устанавливает его как `judgeModel`) в случае успеха, в противном случае — последнего успешного участника. Остальные ответы панели не возвращаются, поэтому вы платите за N вызовов и получаете одно завершение.

## Настраивать

1. Открыть** Панель управления → Режим хаоса** (`/dashboard/chaos`).
2. Поверни это** на** — Корабли в режиме Хаоса** отключено по умолчанию** (`enabled: false` в `src/lib/chaos/chaosConfig.ts`). Пока отключено, `POST /api/chaos/run` отвечает `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Выберите участников и настройки по умолчанию (сохраняются для каждого экземпляра через хранилище настроек):

   | Поле                | Значение                                                                      | По умолчанию/пределы                                    |
   | ------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------- |
   | `enabled`           | Главный переключатель                                                         | `false`                                                 |
   | `defaultMode`       | `parallel` или `collaborative` (см. ниже)                                     | `parallel`                                              |
   | `providerOverrides` | Участие каждого поставщика (`providerId`, необязательно `modelId`, `enabled`) | пустой = для каждого активного провайдера, максимум 200 |
   | `systemPrompt`      | Переопределить встроенное системное приглашение Chaos                         | опционально, максимум 10 000 символов                   |
   | `timeoutMs`         | Максимальное время на звонок модели                                           | `120000` (5 000–600 000)                                |
   | `maxTokens`         | `max_tokens` за звонок модели                                                 | `4096` (256–128 000)                                    |

4. Предоставьте каждому участвующему поставщику** модель** . Модель провайдера — это `modelId` его включенного переопределения на странице режима хаоса (он побеждает), в противном случае** модель по умолчанию** о его связи. Идентификатор поставщика никогда не используется в качестве имени модели. Поставщик, у которого нет ни того, ни другого, не является** не звонили** : он отображается в результатах как `status: "error"` с сообщением _"Для этого провайдера не установлена модель. Установите для него модель на странице режима хаоса или модель по умолчанию для соединения."_ и пустой `modelId`, в то время как другие провайдеры работают нормально. Если ни у одного из выбранных поставщиков нет модели, запуск завершается неудачей перед любым восходящим запросом с сообщением _"Ни у одного поставщика нет набора моделей..."_ (HTTP 500 на обеих конечных точках).
5. Запустите** тест с самой страницы** — на панели результатов отображается ответ, статус и продолжительность каждого поставщика.

## Режимы выполнения

- **`parallel`** — каждая модель одновременно получает одну и ту же задачу; все ответы
  возвращаются независимо друг от друга.
- **`collaborative`** — модели запускаются **в цепочке**: каждая из них видит результат предыдущей модели и
  получает запрос на его уточнение, расширение, критику или предложение альтернативы. Поле `summary`
  в ответе объединяет успешные результаты в порядке цепочки (при параллельном запуске `summary` отсутствует).

## API

### Сеанс информационной панели `POST /api/chaos/run` —

Аутентификация с помощью файлов cookie (сеанс управления — см. [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); используется на странице информационной панели.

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

Вариант токена на предъявителя для внешних вызывающих абонентов. Ключ должен содержать** Разрешение режима Хаоса** (`chaosModeEnabled`), что** выключено по умолчанию** — включить его для каждого ключа** Панель мониторинга → API Manager → клавиша редактирования → разрешения → Режим хаоса** . Тот же корпус, что и выше.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

Обе конечные точки возвращают одну и ту же форму:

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

## Поиск неисправностей

- **`400 Chaos Mode is not enabled`** — шаг 2 выше: глобальный переключатель выключен.
- **Ключ API отклонен на `/api/skills/collect/chaos`** — у ключа нет разрешения `chaosModeEnabled` для каждого ключа (по умолчанию отключено; это настройка, а не ошибка).
- **Провайдер показывает `No model set for this provider`** — установил свою модель на странице Chaos Mode или модель по умолчанию при подключении (см. Настройка, шаг 4).
- **Ожидаемый вами поставщик отсутствует в результатах** — проверьте `providerOverrides` на странице режима хаоса (отключенное переопределение исключает его) и активно ли соединение с провайдером.
