# Webhooks (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Zdroj pravdy:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute může spouštět webhooky HTTP na událostech platformy. Použijte je k integraci se Slack, PagerDuty, Datadog, interními výstražnými službami nebo jakýmkoli přijímačem HTTP.

Dispečer podepisuje každou dodávku pomocí HMAC-SHA256, opakuje přechodná selhání, sleduje stav doručení podle webhooku a automaticky deaktivuje koncové body, které stále selhávají.

## Podporované akce

Typ `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definuje podporované události:

| Událost                   | Požáry, když                                                                                                     |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Požadavek přes proxy byl úspěšně dokončen                                                                        |
| `request.failed`          | Požadavek přes proxy selže po všech retries/fallback                                                             |
| `quota.exceeded`          | Klíč API překračuje práh budget/quota                                                                            |
| `proxy.set_aside`         | Člen skupiny proxy je po opakovaných odmítnutích vyřazen (pouze přechod)                                         |
| `proxy.pool.exhausted`    | Každý člen oboru proxy fondu je vyčleněn                                                                         |
| `provider.reset_redeemed` | Při automatickém použití bankovaných resetů byl uplatněn resetovaný kredit nebo resetování týdenní relace Claude |
| `provider.exhausted`      | Každý účet poskytovatele se ochlazuje (maximálně jednou za poskytovatele každých 10 minut)                       |
| `connection.auth_failed`  | Ověření jednoho účtu se nezdařilo nebo vyžaduje opětovné ověření (vyžaduje se explicitní předplatné)             |
| `token.refresh_failed`    | Obnovení tokenu OAuth se nezdaří pro připojení poskytovatele (vyžaduje se explicitní předplatné)                 |
| `test.ping`               | Syntetická událost používaná koncovým bodem testu                                                                |

Předplatné akceptuje `"*"` pro standardní události. Explicitně přidejte `"token.refresh_failed"`, chcete-li přijímat upozornění na aktualizaci OAuth, včetně přihlášení k odběru s `"*"`. Obnovovací výstrahy obsahují klasifikaci poskytovatele, připojení ID a pevnou `refresh_failed`. Přihlašovací údaje a podrobnosti o chybách proti proudu jsou vyloučeny.

> Poznámka: Dispečer API je připojen, ale produkční volací místa pro některé události mimo `test.ping` stále přistávají. Zkontrolujte `grep dispatchEvent`, abyste viděli, které cesty aktuálně vyvolávají dispečera ve vašem vydání.

### `connection.auth_failed`

Pojmenuje jeden účet (připojení) fondu poskytovatelů, u kterého selhala autentizace, takže operátor se dozví o odvolaném přihlášení, zatímco router nadále obsluhuje klienty z ostatních účtů. Odesílají to dva zdroje:

- `stage: "request"`: živý požadavek získal pro tento účet verdikt 401/403 auth a router se posunul dál. Maximálně jednou na účet každých 10 minut. Požadavek, jehož token byl včas obnoven a jehož opakovaný pokus byl úspěšný, nic neodešle.
- `needsReauth: true`: stav účtu se přesunul do `expired` (odmítnutý obnovovací token, chybějící obnovovací token, odvolané přihlášení). Odesláno jednou za epizodu, nikdy nededuptováno; `stage` je `"request"`, když živý požadavek zaparkoval účet a `"refresh"` pro obnovení na pozadí a kontroly stavu. Vysloužilý poskytovatel není hlášen.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` je zobrazovaný název připojení nebo jeho maskovaný e-mail. `code` je krátký strojový kód (předchozí chybový kód nebo chybová třída OmniRoute); volný text je vynechán. Užitná zátěž nikdy nepřenáší tokeny, obnovovací tokeny ani těla odezvy proti proudu.

Stejně jako `token.refresh_failed` se na tuto událost nevztahuje předplatné `*` : webhook ji obdrží pouze tehdy, když jeho seznam událostí pojmenuje `connection.auth_failed`.

## Architektura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Pracovník začíná se serverem Node.js a po restartu pokračuje v nevyřízených doručování. Každé doručení ve frontě nese stejný `X-Webhook-Id` na všechny pokusy. Restart poté, co přijímač přijme požadavek a než SQLite zaznamená výsledek, může způsobit duplikaci. Přijímače mohou použít ID k deduplikaci.

## Podepisování pomocí HMAC

Pokud má webhook nastavený `secret`, OmniRoute podepíše tělo JSON a odešle:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Názvy hlaviček používají předponu `X-Webhook-*` (nikoli `X-OmniRoute-*`). Hodnota
> podpisu má tvar `sha256=<hex>` — ověřujte celou hodnotu včetně předpony.

Pokud je `createWebhook` zavolána bez tajného klíče, databázový modul jej vygeneruje
(`whsec_<48 hex>`), takže všechny webhooky jsou ve výchozím nastavení podepsané.

### Ověření na straně přijímače

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Ověření vždy provádějte nad **nezpracovaným** tělem požadavku před jakýmkoli parsováním JSON.

## Zásady opakování a selhání

Doručení ve frontě používají následující zásady:

- 10 sekundový časový limit na pokus (`AbortController`).
- HTTP 2xx se počítá jako úspěch.
- HTTP 4xx a blokované cíle selžou bez opakování. Přesměrování kontroluje odchozí URL guard při každém přeskoku.
- HTTP 5xx a chyby sítě se opakují s exponenciálním stažením: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Po čtyřech pokusech je doručení zaznamenáno jako neúspěšné.
- Každá dodávka aktualizuje `last_triggered_at`, `last_status` a buď resetuje nebo zvýší `failure_count`.
- Webhook se `failure_count >= 10` je automaticky deaktivován.

## Databáze

Tabulka `webhooks` (migrační `011_webhooks.sql`):

| Sloupec             | Typ     | Poznámky                                                     |
| ------------------- | ------- | ------------------------------------------------------------ |
| `id`                | TEXT PK | UUID                                                         |
| `url`               | TEXT    | Cíl URL                                                      |
| `events`            | TEXT    | pole JSON ; výchozí `["*"]`                                  |
| `secret`            | TEXT    | tajemství HMAC (vygenerováno automaticky, pokud není zadáno) |
| `enabled`           | INT     | 0/1; výchozí je 1                                            |
| `description`       | TEXT    | Volitelný lidský štítek                                      |
| `created_at`        | TEXT    | `datetime('now')`                                            |
| `last_triggered_at` | TEXT    | Aktualizováno při každém pokusu o doručení                   |
| `last_status`       | INT     | HTTP stav posledního pokusu (0 = síť)                        |
| `failure_count`     | INT     | Při úspěchu se resetuje na 0, při selhání + 1                |

Když doručení dosáhne konečného výsledku, uchovává se historie doručení ve vyhrazené tabulce `webhook_deliveries` (migrace `069_webhook_deliveries.sql`), kromě souhrnných čítačů na řádku `webhooks`. Tabulka `webhook_delivery_queue` ukládá nevyřízené užitečné zatížení, počty pokusů a plány opakování až do dokončení. Typ metadata (Slack / Discord / Telegram / vlastní transformátory užitečného zatížení) přidal `070_webhooks_kind_metadata.sql`.

## REST API

Všechny koncové body vyžadují ověření správy (`requireManagementAuth`).

| Koncový bod                     | Metoda | Popis                                       |
| ------------------------------- | ------ | ------------------------------------------- |
| `/api/webhooks`                 | GET    | Seznam webhooků (tajemství maskované)       |
| `/api/webhooks`                 | POST   | Vytvořte webhook                            |
| `/api/webhooks/[id]`            | GET    | Detail webhooku (úplné tajemství)           |
| `/api/webhooks/[id]`            | PUT    | Aktualizujte pole                           |
| `/api/webhooks/[id]`            | DELETE | Odstranit                                   |
| `/api/webhooks/[id]/test`       | POST   | Vystřelit `test.ping` (žádné opakování)     |
| `/api/webhooks/[id]/deliveries` | GET    | Nedávné pokusy o doručení pro jeden webhook |
| `/api/webhooks/validate-url`    | POST   | Předletová validace URL (SSRF stráž)        |

`GET /api/webhooks` maskuje tajemství `<first 10 chars>...`, aby se zabránilo úniku na stránkách seznamu. Použijte `[id]` GET když skutečně potřebujete tajemství.

### Vytvořte webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

Pokud je `secret` vynecháno, server vygeneruje tajný klíč `whsec_<hex>` a vrátí jej v odpovědi.

### Testovací webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Vrátí `{ delivered, status, error }`. Nepokouší se o žádné opakování — užitečné pro rychlé ověření, že přijímač přijímá užitečné zatížení a podpis.

## Řídicí panel

Stránka řídicího panelu na adrese `/dashboard/webhooks` (viz
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) umožňuje:

- Vytvářet a upravovat webhooky s výběrem událostí
- Zobrazovat indikátor stavu (aktivní / neaktivní / chybový) založený na `enabled`,
  `failure_count` a `last_status`
- Provést testovací doručení jedním kliknutím
- Ručně zapnout nebo vypnout webhook

## Příklady datové části

### request.completed

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Testovací doručení webhooku z OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Struktury polí pro události jiné než `test.ping` jsou definovány místy volání, která je
generují; s objektem `data` zacházejte jako s dopředně kompatibilním (pole přidávejte,
nespoléhejte na jejich nepřítomnost).

## Doporučené postupy

- **Ověřujte podpis při každém doručení** vůči nezpracovanému tělu požadavku — zabráníte tak
  podvrženým požadavkům POST od kohokoli, kdo uhodne URL vašeho webhooku.
- **Odpovězte stavem 2xx přibližně do 5 sekund** — dispečer požadavek ukončí po 10 s. Pomalí
  příjemci vyčerpají opakované pokusy a zvýší hodnotu `failure_count`.
- **Zajistěte idempotenci obslužných rutin** — opakované pokusy a sémantika doručení
  alespoň jednou znamenají, že se mohou vyskytnout duplicity.
- **Odebírejte pouze nezbytné události** — uvádějte jen události, které skutečně zpracováváte; `"*"`
  zvýší náklady na straně příjemců, které nemáte pod kontrolou.
- **Sledujte `failure_count`** — koncové body se automaticky deaktivují po 10 po sobě jdoucích
  selháních; po opravě příjemce čítač resetujte voláním `PUT /api/webhooks/[id]` s `enabled: true`.
- **Pravidelně obměňujte tajné klíče** — pomocí `PUT` nastavte nový `secret`, nasaďte novou hodnotu
  u příjemce a ověřte ji prostřednictvím testovacího koncového bodu.

## Viz také

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — kompletní rozhraní API pro správu
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — sémantika jističe / doby obnovení
  pro selhání poskytovatelů signalizovaná prostřednictvím `request.failed`
- Zdroj: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
