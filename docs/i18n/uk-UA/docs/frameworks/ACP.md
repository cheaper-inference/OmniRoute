# ACP registry and registered CLI launchers (Українська)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute розділяє **виявлення CLI**, **нативний Agent Client Protocol** і
**застарілі адаптери stdio**. Виявлення встановленого виконуваного файлу не підтверджує
його автентифікацію, сумісність із моделлю чи готовність обробляти запит.

Панель керування використовує `GET /api/acp/agents` і `POST /api/acp/agents` для інвентаризації
та реєстрації користувацьких агентів. Це локальні маршрути керування, а не
публічний API для запуску процесів або надсилання запитів. Внутрішній
`AcpManager` не стає автоматично резервним HTTP-провайдером.

## Зареєстровані договори

`config/cli-tools-manifest.json` є джерелом правди щодо вбудованих двійкових файлів запуску, аргументів і режимів серверної частини. Реєстр черпає свої визначення з цього маніфесту. Виявлення кешується протягом 60 секунд.

- `acp`: контракт Gemini запускає `gemini --acp`. Окремий запис Antigravity CLI (`agy`) перевіряє `agy --version` і запускає `agy acp`. Обидва використовують ACP JSON-RPC із роздільниками нового рядка через офіційний TypeScript SDK.
- `stdio-adapter`: інші зареєстровані контракти зберігають застарілий адаптер введення нового рядка, стандартного виводу. Двосекундний період очікування виходу завершує його відповідь. Цей адаптер робить** ні** сертифікувати рідну підтримку ACP для цих CLIs.

Перегляньте офіційну документацію щодо запуску [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) і [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Клієнт використовує [офіційний ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) для ініціалізації, створення сеансу, підказок, сповіщень і скасування.

Визначення користувацьких агентів залишаються контрольованими адміністраторами контрактами запуску. Реєстрація двійкового файлу та надання аргументів, які обробляють права локального виконання користувача сервера; реєстрація не є пісочницею. Зонди версії приймають лише зареєстрований виконуваний файл і розпізнаний прапор версії.

## Внутрішній запуск API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` розпізнає виконуваний файл і аргументи із зареєстрованого визначення та приймає `cwd` і `env` як параметри запуску. Код довіреної програми може передавати окремий третій аргумент за допомогою `httpMcpServers` і зворотний виклик оновлення інструменту для рідного сеансу. Грант за замовчуванням порожній. Агент повинен оголосити про підтримку HTTP MCP, перш ніж він отримає будь-які дескриптори сервера в `session/new`. Менеджер фіксує дозвіл під час запуску та використовує ті самі значення для створення сеансу. Запуск Antigravity використовує `--process-per-session` для такого гранту.

Дочірній елемент успадковує ту саму операційну систему, термінал, локаль і список дозволених сертифікатів, що й засоби запуску CLI. Секрети Server/provider не копіюються з батьківського середовища. Облікові дані, необхідні для вибраного CLI мають бути передані явно або надані через власну локальну автентифікацію CLI. Дочірній файл усе ще має дозволи локальної файлової системи користувача та може читати власну конфігурацію.

## Рідний життєвий цикл і обмеження

1. Створіть зареєстрований двійковий файл, ініціалізуйте ACP та створіть сеанс у вибраному робочому каталозі. Ініціалізація має обмеження в десять секунд.
2. Надішліть запит і зберіть текстові сповіщення лише для цього сеансу. `sendPromptResult` повертає записаний текст і причину, повідомлену у власній відповіді RPC. `sendPrompt` повертає текст для будь-якої серверної частини.
3. Використовуйте один швидкий кінцевий термін, включаючи будь-яку незавершену ініціалізацію; за замовчуванням 120 секунд. Одночасні підказки в одному процесі відхиляються.
4. Після тайм-ауту, спробуйте `session/cancel` та завершіть процес. Обмежене вікно 100 мс дозволяє очистити сповіщення перед припиненням.
5. Закрийте транспортний стан і видаліть сеанс, коли ініціалізація не вдається, з’єднання закривається, процес завершується або абонент завершує його.

Запити на дозвіл інструменту відхилено. Не рекламується жодна файлова система або можливості клієнта терміналу. Ці обмеження не встановлюють сам дочірній двійковий файл і не замінюють власні налаштування авторизації CLI.

І рідний текст, і застарілий stdout/stderr зберігають щонайбільше 1 MiB символів, зберігаючи найновіший вихід із повідомленням про скорочення. Окремий власний дротовий кадр обмежений 2 MiB байтів перед синтаксичним аналізом SDK. Буфери скидаються за запитом.

`kill(sessionId)` надсилає SIGTERM, а потім SIGKILL через п’ять секунд, якщо процес не завершився. Тайм-аути застарілих запитів звільняють слухачів і таймери, але залишають сеанс доступним для іншого запиту; абоненти залишаються відповідальними за `kill()` або `killAll()` після завершення.

## Події та огляд

Менеджер видає `stdout`, `stderr` і `exit`, кожен з яких має `sessionId`. `sessionError` повідомляє про помилку санітарного транспортування. Подія сумісності `error` створюється лише тоді, коли вона має підписника, тому відсутній двійковий файл не може викликати необроблену помилку EventEmitter.

Додатковий зворотний виклик оновлення інструменту спостерігає за сповіщеннями `tool_call` та `tool_call_update` для поточного ходу вихідного сеансу. Кожне оновлення містить виклик інструмента ID і може містити дані про результат або помилку. Робітник виконує виклик інструменту та безпосередньо отримує його результат. Вважайте всі спостережувані дані як ненадійні.

- `getSession(sessionId)` повертає керований сеанс або `undefined`.
- `getActiveSessions()` виключає зупинені або зупинені сеанси.
- `sendInput(sessionId, input)` доступний лише для живого застарілого адаптера; рідний ACP відхиляє необроблений вхід, щоб захистити свій потік JSON-RPC.
- `killAll()` завершує кожен сеанс, керований цим екземпляром.

## Межі перевірки

Детерміновані фікстури охоплюють нативне встановлення зв'язку, текстове виведення,
відмови в дозволах, скасування, одночасні запити, невдалу ініціалізацію, завершення
процесу, обмеження виведення та ізоляцію секретів. Наявні регресійні сценарії
застарілих буферів і слухачів також залишаються покритими. Ці тести не підтверджують
активний вхід у Gemini або успішне виконання інференсу провайдера; для цього
потрібен окремо авторизований димовий тест у цільовому середовищі.

## Пов'язана документація

- [Протоколи агентів](./AGENT_PROTOCOLS_GUIDE.md)
- [Контракти запуску CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Інструменти CLI](../reference/CLI-TOOLS.md)
- [Сервер A2A](./A2A-SERVER.md)
- [Хмарні агенти](./CLOUD_AGENT.md)
