# Chaos Mode (Български)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CHAOS-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/CHAOS-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/CHAOS-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/CHAOS-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/CHAOS-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/CHAOS-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/CHAOS-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/CHAOS-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/CHAOS-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/CHAOS-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/CHAOS-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/CHAOS-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/CHAOS-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/CHAOS-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/CHAOS-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/CHAOS-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/CHAOS-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/CHAOS-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/CHAOS-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/CHAOS-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/CHAOS-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/CHAOS-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/CHAOS-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/CHAOS-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/CHAOS-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/CHAOS-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/CHAOS-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/CHAOS-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/CHAOS-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/CHAOS-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/CHAOS-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/CHAOS-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/CHAOS-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/CHAOS-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/CHAOS-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/CHAOS-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/CHAOS-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/CHAOS-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/CHAOS-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/CHAOS-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/CHAOS-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/CHAOS-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/CHAOS-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/CHAOS-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CHAOS-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/CHAOS-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/CHAOS-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/CHAOS-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/CHAOS-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/CHAOS-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/CHAOS-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/CHAOS-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/CHAOS-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/CHAOS-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/CHAOS-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/CHAOS-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/CHAOS-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CHAOS-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/CHAOS-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/CHAOS-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/CHAOS-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/CHAOS-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CHAOS-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CHAOS-MODE.md)

---

> **Табло за управление:**** Режим Хаос** (странична лента) → `/dashboard/chaos`**API:** `GET` / `PUT` `/api/chaos/config` · `POST /api/chaos/run` (сесия на таблото) · `POST /api/skills/collect/chaos` (ключ API )** източник:** `src/lib/chaos/chaosExecutor.ts`, `src/lib/chaos/chaosConfig.ts`

Chaos Mode изпраща** една задача към няколко доставчици наведнъж** — всеки участващ доставчик допринася с един екземпляр на модела и вие получавате всички отговори един до друг (или верижно). Това е повърхност за изпълнение с множество модели, а не стратегия за маршрутизиране: вашият нормален `/v1/chat/completions` трафик никога не се влияе от него.

**Недвусмисленост — три различни неща се доставят с „хаос“ в името:**

| нещо                              | Какво представлява                                                                                                                                                                  | Където е документирано                       |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **Режим Хаос**                    | Страницата на таблото + API описана тук: разпръснете една задача към много доставчици (паралелни или съвместни).                                                                    | Това ръководство                             |
| `auto/chaos`                      | Auto-Combo ID на модела: паралелно разклоняване, един модел на доставчик, по едно повикване нагоре за всеки. Инжектиране без грешка ( [подробности](#autochaos-parallel-fan-out) ). | [AUTO-COMBO.md](../routing/AUTO-COMBO.md)    |
| Комбинирана конфигурация на Chaos | Постоянна комбинация с `config.chaos.enabled` се разпръсква по същия начин (само API); `judgeModel` избира само крайния отговор, без извикване на синтез.                           | `open-sse/services/autoCombo/chaosEngine.ts` |

## `auto/chaos`: паралелно разклоняване

`auto/chaos` е** не** копче за инжектиране на грешки или тестване на устойчивост. Изискване на `model: "auto/chaos"` на `/v1/chat/completions`:

1. Изгражда панел от** един модел на доставчик** : първият кандидат на всеки свързан доставчик, в реда на набора от кандидати, до 5 члена (`OMNIROUTE_CHAOS_MAX_PANEL`, ограничен до 10) (`open-sse/services/autoCombo/virtualFactory.ts`). Пакетът `chaos-mode` тегло задава само `weight` на всеки член; fan-out не го чете.
2. Изпраща една и съща заявка до всеки член на панела** паралелно** , така че една заявка струва едно повикване нагоре на член на панела (`open-sse/services/autoCombo/chaosEngine.ts`, изпратено от `open-sse/services/combo.ts`).
3. Излъчва по един ред на състоянието на член на панела, докато се приземява: SSE коментар (`: chaos <index> ok|fail <model>`) по подразбиране плюс `omni-chaos-part` събитие (`model`, `index`, `ok`, `error`), когато заявката задава `stream_options.include_chaos_parts: true`. Те не носят текст на отговор.
4. Изпраща** един** панелен отговор като последна част в стил OpenAI: първият член на панела (`auto/chaos` го задава като `judgeModel`), когато успее, в противен случай последният успешен член. Отговорите на другия панел не се връщат, така че плащате за N повиквания и получавате едно завършване.

## Настройка

1. Отворете** Табло → Chaos Mode** (`/dashboard/chaos`).
2. Обърни го** на** — Chaos Mode кораби** деактивирано по подразбиране** (`enabled: false` в `src/lib/chaos/chaosConfig.ts`). Докато е забранено, `POST /api/chaos/run` отговаря `400 — "Chaos Mode is not enabled. Enable it in Dashboard → Chaos Mode."`.
3. Изберете участниците и настройките по подразбиране (запазват се за екземпляр чрез магазина за настройки):

   | Поле                | Значение                                                           | По подразбиране / ограничения                  |
   | ------------------- | ------------------------------------------------------------------ | ---------------------------------------------- |
   | `enabled`           | Главен превключвател                                               | `false`                                        |
   | `defaultMode`       | `parallel` или `collaborative` (вижте по-долу)                     | `parallel`                                     |
   | `providerOverrides` | Участие на доставчик (`providerId`, по избор `modelId`, `enabled`) | празен = всеки активен доставчик, максимум 200 |
   | `systemPrompt`      | Замяна за подканата на вградената система Chaos                    | по избор, максимум 10 000 знака                |
   | `timeoutMs`         | Максимално време за обаждане на модел                              | `120000` (5 000–600 000)                       |
   | `maxTokens`         | `max_tokens` за извикване на модел                                 | `4096` (256–128 000)                           |

4. Дайте на всеки участващ доставчик a** модел** . Моделът на доставчика е `modelId` на неговата активирана замяна на страницата на Chaos Mode (той печели), в противен случай** модел по подразбиране** на неговата връзка. ID на доставчик никога не се използва като име на модел. Доставчик с нито едно от двете** не се нарича** : показва се в резултатите като `status: "error"` със съобщението _"Няма зададен модел за този доставчик. Задайте модел за него на страницата Chaos Mode или модел по подразбиране за връзката."_ и празен `modelId`, докато другите доставчици работят нормално. Ако нито един избран доставчик няма модел, изпълнението е неуспешно преди всяка заявка нагоре с _"Нито един доставчик няма набор от модели. …"_ (HTTP 500 и на двете крайни точки).
5. Изпълнете a** тест от самата страница** — панелът с резултати показва отговора, състоянието и продължителността на всеки доставчик.

## Режими на изпълнение

- **`parallel`** — всеки модел получава една и съща задача едновременно; получавате всички отговори
  независимо един от друг.
- **`collaborative`** — моделите се изпълняват **във верига**: всеки вижда резултата от предишния модел и
  получава указание да го прецизира, разшири, критикува или да предложи алтернатива. Полето `summary` в отговора
  обединява успешните резултати по реда на веригата (паралелните изпълнения нямат `summary`).

## API

### `POST /api/chaos/run` — сесия на таблото за управление

Удостоверява се с бисквитки (сесията за управление — вижте [MANAGEMENT-AUTH.md](MANAGEMENT-AUTH.md) ); използвани от страницата на таблото за управление.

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

### `POST /api/skills/collect/chaos` — API ключ

Вариант на носещ токен за външни повикващи. Ключът трябва да носи** Разрешение за режим на хаос** (`chaosModeEnabled`), което е** изключено по подразбиране** — го активирайте на ключ** Табло за управление → API Мениджър → ключ за редактиране → разрешения → Chaos Mode** . Същото тяло като по-горе.

```bash
curl -X POST http://localhost:20128/api/skills/collect/chaos \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"task":"Compare approaches to X","mode":"parallel"}'
```

И двете крайни точки връщат една и съща форма:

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

## Отстраняване на неизправности

- **`400 Chaos Mode is not enabled`** — стъпка 2 по-горе: глобалният ключ е изключен.
- **API ключът се отхвърля на `/api/skills/collect/chaos`** — на ключа липсва `chaosModeEnabled` разрешението за всеки ключ (изключено по подразбиране; това е настройка, а не грешка).
- **Доставчик показва `No model set for this provider`** — задава своя модел на страницата Chaos Mode или модел по подразбиране на своята връзка (вижте Настройка, стъпка 4).
- **Доставчик, който сте очаквали, липсва в резултатите** — проверете `providerOverrides` на страницата Chaos Mode (деактивирана отмяна го изключва) и дали връзката с доставчика е активна.
