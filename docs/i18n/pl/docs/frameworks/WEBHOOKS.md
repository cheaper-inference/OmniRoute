# Webhooks (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Źródło prawdy:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute może uruchamiać webhooki HTTP na zdarzeniach platformy. Użyj ich do integracji z Slack, PagerDuty, Datadog, wewnętrznymi usługami powiadamiania lub dowolnym odbiornikiem HTTP.

Dyspozytor podpisuje każdą dostawę za pomocą HMAC-SHA256, ponawia próby w przypadku przejściowych niepowodzeń, śledzi stan dostarczania dla każdego webhooka i automatycznie wyłącza punkty końcowe, które ciągle kończą się niepowodzeniem.

## Obsługiwane wydarzenia

Typ `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) definiuje obsługiwane zdarzenia:

| Wydarzenie                | Pali, kiedy                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Żądanie proxy zostało zakończone pomyślnie                                                                                      |
| `request.failed`          | Żądanie proxy kończy się niepowodzeniem po wykonaniu wszystkich retries/fallback                                                |
| `quota.exceeded`          | Klucz API przekracza próg budget/quota                                                                                          |
| `proxy.set_aside`         | Członek puli proxy jest odkładany w przypadku wielokrotnych odmów (tylko w przypadku przejścia)                                 |
| `proxy.pool.exhausted`    | Każdy członek zakresu puli proxy jest odkładany                                                                                 |
| `provider.reset_redeemed` | Automatyczne zastosowanie resetów bankowych umożliwiło wykorzystanie kredytu resetującego lub resetu cotygodniowej sesji Claude |
| `provider.exhausted`      | Każde konto dostawcy jest schładzane (maksymalnie raz na dostawcę co 10 minut)                                                  |
| `connection.auth_failed`  | Uwierzytelnienie jednego konta nie powiodło się lub wymaga ponownego uwierzytelnienia (wymagana jawna subskrypcja)              |
| `token.refresh_failed`    | Odświeżanie tokena OAuth nie powiodło się w przypadku połączenia z dostawcą (wymagana jawna subskrypcja)                        |
| `test.ping`               | Zdarzenie syntetyczne używane przez punkt końcowy testu                                                                         |

Subskrypcje akceptują `"*"` na standardowe wydarzenia. Dodaj `"token.refresh_failed"` jawnie, aby otrzymywać powiadomienia o odświeżeniu OAuth, w tym podczas subskrypcji z `"*"`. Alerty odświeżania zawierają dostawcę, połączenie ID i stałą klasyfikację `refresh_failed`. Poświadczenia i szczegóły błędów nadrzędnych są wykluczone.

> Uwaga: dyspozytor API jest podłączony, ale strony wywołań produkcyjnych dla niektórych zdarzeń innych niż `test.ping` nadal lądują. Sprawdź `grep dispatchEvent`, aby zobaczyć, które ścieżki aktualnie wywołują dyspozytora w Twojej wersji.

### `connection.auth_failed`

Nazywa jedno konto (połączenie) z puli dostawców, które nie udało się uwierzytelnić, dzięki czemu operator dowiaduje się o unieważnieniu logowania, podczas gdy router nadal obsługuje klientów z innych kont. Podają to dwa źródła:

- `stage: "request"`: żądanie na żywo uzyskało werdykt autoryzacji 401/403 dla tego konta i router ruszył dalej. Maksymalnie raz na konto co 10 minut. Żądanie, którego token został odświeżony w odpowiednim czasie i którego ponowna próba powiodła się, nie wysyła niczego.
- `needsReauth: true`: status konta przeniesiony na `expired` (odrzucony token odświeżenia, brak tokena odświeżenia, cofnięty login). Wysyłane raz na odcinek, nigdy nie deduplikowane; `stage` to `"request"` gdy żądanie na żywo zaparkowało konto, i `"refresh"` w przypadku odświeżeń w tle i kontroli stanu. Nie zgłasza się emerytowanego dostawcy.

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

`account` to wyświetlana nazwa połączenia lub jego zamaskowany adres e-mail. `code` to krótki kod maszynowy (kod błędu poprzedzającego lub klasa błędu OmniRoute); dowolny tekst jest usuwany. Ładunek nigdy nie zawiera tokenów, tokenów odświeżania ani treści odpowiedzi nadrzędnych.

Podobnie jak `token.refresh_failed`, to zdarzenie nie jest objęte subskrypcją `*` : webhook otrzymuje je tylko wtedy, gdy jego lista zdarzeń nosi nazwę `connection.auth_failed`.

## Architektura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Pracownik zaczyna od serwera Node.js i wznawia oczekujące dostawy po ponownym uruchomieniu. Każda dostawa w kolejce niesie ze sobą to samo `X-Webhook-Id` przy wszystkich próbach. Ponowne uruchomienie po tym, jak odbiorca zaakceptuje żądanie i zanim SQLite zarejestruje wynik, może spowodować duplikat. Odbiorcy mogą używać ID do deduplikacji.

## Podpisywanie HMAC

Gdy webhook ma `secret`, OmniRoute podpisuje treść JSON i wysyła:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <event>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<hex HMAC-SHA256(secret, body)>
```

> Nazwy nagłówków używają prefiksu `X-Webhook-*` (a nie `X-OmniRoute-*`). Wartość podpisu
> ma postać `sha256=<hex>` — zweryfikuj ją wraz z pełnym prefiksem.

Jeśli funkcja `createWebhook` zostanie wywołana bez sekretu, moduł bazy danych wygeneruje go
(`whsec_<48 hex>`), dlatego wszystkie webhooki są domyślnie podpisywane.

### Weryfikacja po stronie odbiornika

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Zawsze przeprowadzaj weryfikację względem **surowej** treści żądania, przed jej przetworzeniem jako JSON.

## Polityka ponawiania prób i niepowodzeń

Dostawy w kolejce korzystają z następujących zasad:

- 10-sekundowa przerwa na próbę (`AbortController`).
- HTTP 2xx liczy się jako sukces.
- HTTP 4xx i zablokowane miejsca docelowe kończą się niepowodzeniem bez ponawiania prób. Przekierowania są sprawdzane przez wychodzącego strażnika URL przy każdym przeskoku.
- HTTP 5xx i błędy sieciowe są ponawiane z wykładniczym wycofywaniem: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Po czterech próbach dostawa jest rejestrowana jako nieudana.
- Każda dostawa aktualizuje `last_triggered_at`, `last_status` i resetuje lub zwiększa `failure_count`.
- Webhook z `failure_count >= 10` jest automatycznie wyłączany.

## Baza danych

Tabela `webhooks` (migracja `011_webhooks.sql`):

| Kolumna             | Typ     | Notatki                                                                 |
| ------------------- | ------- | ----------------------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                                    |
| `url`               | TEXT    | Miejsce docelowe URL                                                    |
| `events`            | TEXT    | tablica JSON ; domyślny `["*"]`                                         |
| `secret`            | TEXT    | sekret HMAC (wygenerowany automatycznie, jeśli nie został podany)       |
| `enabled`           | INT     | 0/1; domyślnie 1                                                        |
| `description`       | TEXT    | Opcjonalna etykieta z człowiekiem                                       |
| `created_at`        | TEXT    | `datetime('now')`                                                       |
| `last_triggered_at` | TEXT    | Aktualizowane przy każdej próbie dostarczenia                           |
| `last_status`       | INT     | status HTTP ostatniej próby (0 sieci = )                                |
| `failure_count`     | INT     | Resetuje się do 0 w przypadku powodzenia, + 1 w przypadku niepowodzenia |

Historia dostaw jest zachowywana w dedykowanej tabeli `webhook_deliveries` (migracja `069_webhook_deliveries.sql`), gdy dostawa osiągnie ostateczny wynik, oprócz zbiorczych liczników w wierszu `webhooks`. Tabela `webhook_delivery_queue` przechowuje oczekujące ładunki, liczbę prób i harmonogramy ponownych prób aż do ich zakończenia. Rodzaje metadanych (Slack / Discord / Telegram / niestandardowe transformatory ładunku) zostały dodane przez `070_webhooks_kind_metadata.sql`.

## REST API

Wszystkie punkty końcowe wymagają autoryzacji zarządzania (`requireManagementAuth`).

| Punkt końcowy                   | Metoda | Opis                                             |
| ------------------------------- | ------ | ------------------------------------------------ |
| `/api/webhooks`                 | GET    | Lista webhooków (sekrety zamaskowane)            |
| `/api/webhooks`                 | POST   | Utwórz webhooka                                  |
| `/api/webhooks/[id]`            | GET    | Szczegóły webhooka (pełny sekret)                |
| `/api/webhooks/[id]`            | PUT    | Aktualizuj pola                                  |
| `/api/webhooks/[id]`            | DELETE | Usunąć                                           |
| `/api/webhooks/[id]/test`       | POST   | Wystrzel `test.ping` (bez ponownych prób)        |
| `/api/webhooks/[id]/deliveries` | GET    | Ostatnie próby dostarczenia dla jednego webhooka |
| `/api/webhooks/validate-url`    | POST   | Walidacja URL przed lotem (ochrona SSRF )        |

`GET /api/webhooks` maskuje sekret `<first 10 chars>...`, aby uniknąć wycieków na stronach z listami. Użyj `[id]` GET kiedy naprawdę potrzebujesz sekretu.

### Utwórz webhooka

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

Jeśli `secret` zostanie pominięte, serwer generuje sekret `whsec_<hex>` i zwraca go w odpowiedzi.

### Przetestuj webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Zwraca `{ delivered, status, error }`. Nie są podejmowane żadne ponowne próby. — jest przydatne do szybkiego sprawdzania, czy odbiorca akceptuje ładunek i podpis.

## Panel

Strona panelu pod adresem `/dashboard/webhooks` (zobacz
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) umożliwia:

- Tworzenie/edytowanie webhooków z selektorem zdarzeń
- Wyświetlanie wskaźnika stanu (aktywny / nieaktywny / z błędem) na podstawie `enabled`,
  `failure_count` i `last_status`
- Wysyłanie testowe jednym kliknięciem
- Ręczne włączanie/wyłączanie

## Przykłady ładunków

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
    "message": "Testowe wysłanie webhooka z OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Struktury pól dla zdarzeń innych niż `test.ping` są definiowane przez miejsca wywołań, które je
emitują; obiekt `data` należy traktować jako zgodny z przyszłymi wersjami (można dodawać pola, nie należy polegać na
ich braku).

## Najlepsze praktyki

- **Weryfikuj podpis przy każdym wysłaniu** względem nieprzetworzonej treści żądania — zapobiega to
  fałszywym żądaniom POST od każdego, kto odgadnie adres URL webhooka.
- **Odpowiadaj kodem 2xx w ciągu około 5 sekund** — limit czasu dyspozytora wynosi 10 s. Powolne
  odbiorniki będą zużywać ponowne próby i zwiększać `failure_count`.
- **Zapewnij idempotentność procedur obsługi** — ponowne próby i semantyka dostarczania co najmniej raz
  oznaczają, że mogą wystąpić duplikaty.
- **Subskrybuj tylko niezbędne zdarzenia** — wymieniaj wyłącznie zdarzenia, które rzeczywiście obsługujesz; `"*"` zwiększy
  obciążenie odbiorników, których nie kontrolujesz.
- **Monitoruj `failure_count`** — punkty końcowe są automatycznie wyłączane po 10 kolejnych
  niepowodzeniach; po naprawieniu odbiornika zresetuj licznik, wywołując `PUT /api/webhooks/[id]` z `enabled: true`.
- **Okresowo zmieniaj sekrety** — ustaw nowy `secret` za pomocą `PUT`, wdróż nową wartość
  po stronie odbiornika i potwierdź jej działanie za pomocą testowego punktu końcowego.

## Zobacz także

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — pełny zakres interfejsu API do zarządzania
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semantyka mechanizmu circuit breaker / okresu wyciszenia
  dla błędów dostawców ujawnianych przez `request.failed`
- Źródło: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
