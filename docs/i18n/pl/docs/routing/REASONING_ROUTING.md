# Reasoning Routing (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/REASONING_ROUTING.md) · 🇪🇹 [am](../../../am/docs/routing/REASONING_ROUTING.md) · 🇸🇦 [ar](../../../ar/docs/routing/REASONING_ROUTING.md) · 🇦🇿 [az](../../../az/docs/routing/REASONING_ROUTING.md) · 🇧🇬 [bg](../../../bg/docs/routing/REASONING_ROUTING.md) · 🇧🇩 [bn](../../../bn/docs/routing/REASONING_ROUTING.md) · 🇧🇦 [bs](../../../bs/docs/routing/REASONING_ROUTING.md) · 🇨🇿 [cs](../../../cs/docs/routing/REASONING_ROUTING.md) · 🇩🇰 [da](../../../da/docs/routing/REASONING_ROUTING.md) · 🇩🇪 [de](../../../de/docs/routing/REASONING_ROUTING.md) · 🇬🇷 [el](../../../el/docs/routing/REASONING_ROUTING.md) · 🇪🇸 [es](../../../es/docs/routing/REASONING_ROUTING.md) · 🇪🇪 [et](../../../et/docs/routing/REASONING_ROUTING.md) · 🇮🇷 [fa](../../../fa/docs/routing/REASONING_ROUTING.md) · 🇫🇮 [fi](../../../fi/docs/routing/REASONING_ROUTING.md) · 🇫🇷 [fr](../../../fr/docs/routing/REASONING_ROUTING.md) · 🇮🇪 [ga](../../../ga/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [gu](../../../gu/docs/routing/REASONING_ROUTING.md) · 🇳🇬 [ha](../../../ha/docs/routing/REASONING_ROUTING.md) · 🇮🇱 [he](../../../he/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [hi](../../../hi/docs/routing/REASONING_ROUTING.md) · 🇭🇷 [hr](../../../hr/docs/routing/REASONING_ROUTING.md) · 🇭🇺 [hu](../../../hu/docs/routing/REASONING_ROUTING.md) · 🇦🇲 [hy](../../../hy/docs/routing/REASONING_ROUTING.md) · 🇮🇩 [id](../../../id/docs/routing/REASONING_ROUTING.md) · 🇳🇬 [ig](../../../ig/docs/routing/REASONING_ROUTING.md) · 🇮🇹 [it](../../../it/docs/routing/REASONING_ROUTING.md) · 🇯🇵 [ja](../../../ja/docs/routing/REASONING_ROUTING.md) · 🇬🇪 [ka](../../../ka/docs/routing/REASONING_ROUTING.md) · 🇰🇭 [km](../../../km/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [kn](../../../kn/docs/routing/REASONING_ROUTING.md) · 🇰🇷 [ko](../../../ko/docs/routing/REASONING_ROUTING.md) · 🇱🇹 [lt](../../../lt/docs/routing/REASONING_ROUTING.md) · 🇱🇻 [lv](../../../lv/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [ml](../../../ml/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [mr](../../../mr/docs/routing/REASONING_ROUTING.md) · 🇲🇾 [ms](../../../ms/docs/routing/REASONING_ROUTING.md) · 🇲🇹 [mt](../../../mt/docs/routing/REASONING_ROUTING.md) · 🇲🇲 [my](../../../my/docs/routing/REASONING_ROUTING.md) · 🇳🇵 [ne](../../../ne/docs/routing/REASONING_ROUTING.md) · 🇳🇱 [nl](../../../nl/docs/routing/REASONING_ROUTING.md) · 🇳🇴 [no](../../../no/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [or](../../../or/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [pa](../../../pa/docs/routing/REASONING_ROUTING.md) · 🇵🇭 [phi](../../../phi/docs/routing/REASONING_ROUTING.md) · 🇵🇹 [pt](../../../pt/docs/routing/REASONING_ROUTING.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/REASONING_ROUTING.md) · 🇷🇴 [ro](../../../ro/docs/routing/REASONING_ROUTING.md) · 🇷🇺 [ru](../../../ru/docs/routing/REASONING_ROUTING.md) · 🇱🇰 [si](../../../si/docs/routing/REASONING_ROUTING.md) · 🇸🇰 [sk](../../../sk/docs/routing/REASONING_ROUTING.md) · 🇸🇮 [sl](../../../sl/docs/routing/REASONING_ROUTING.md) · 🇷🇸 [sr](../../../sr/docs/routing/REASONING_ROUTING.md) · 🇸🇪 [sv](../../../sv/docs/routing/REASONING_ROUTING.md) · 🇰🇪 [sw](../../../sw/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [ta](../../../ta/docs/routing/REASONING_ROUTING.md) · 🇮🇳 [te](../../../te/docs/routing/REASONING_ROUTING.md) · 🇹🇭 [th](../../../th/docs/routing/REASONING_ROUTING.md) · 🇹🇷 [tr](../../../tr/docs/routing/REASONING_ROUTING.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/REASONING_ROUTING.md) · 🇵🇰 [ur](../../../ur/docs/routing/REASONING_ROUTING.md) · 🇺🇿 [uz](../../../uz/docs/routing/REASONING_ROUTING.md) · 🇻🇳 [vi](../../../vi/docs/routing/REASONING_ROUTING.md) · 🇳🇬 [yo](../../../yo/docs/routing/REASONING_ROUTING.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/REASONING_ROUTING.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/REASONING_ROUTING.md)

---

title: "Routing rozumowania"
---

# Routing rozumowania

Reguły routingu rozumowania rozszerzają istniejący routing modeli i combo. Gdy żadna aktywna reguła nie pasuje,
dotychczasowe zachowanie thinking, suffix, connection-default oraz translacji providera pozostaje
bez zmian.

## Zarządzanie

Zarządzanie regułami jest dostępne w **Settings → Global Routing**. Edytor kluczy API udostępnia ten
sam interfejs zarządzania, przefiltrowany do wybranego klucza.

API zarządzania jest udostępniane przez te trasy:

- `GET` i `POST` pod `/api/settings/reasoning-routing-rules`
- `GET`, `PATCH` i `DELETE` pod `/api/settings/reasoning-routing-rules/[id]`
- `POST` pod `/api/settings/reasoning-routing-rules/simulate`

Wszystkie trasy używają `requireManagementAuth`. Wejścia są walidowane schematami z
`src/shared/validation/schemas/reasoningRouting.ts`. Symulator nigdy nie wykonuje wywołania upstream.

## Rozstrzyganie reguł

Wczesna ewaluacja wybiera dokładnie jedną regułę. Zakresy są sprawdzane w tej kolejności:

1. `apiKey`
2. `combo`
3. `model`
4. `global`

W obrębie zakresu wygrywa najpierw wyższy `priority`, następnie dokładne dopasowanie modelu nad wzorcem glob,
a potem stabilna kolejność `createdAt` i `id`. `requestTags` są odczytywane wyłącznie z `metadata.tags`
i obsługują dopasowanie `any` lub `all`.

Reguła `connection` jest ewaluowana tylko wtedy, gdy żadna wczesna reguła nie wygrała i konkretne połączenie
providera zostało już wybrane. Może zmienić wyłącznie effort i budget.

## Wysiłek i budżet

`sourceEffort` akceptuje `any`, `missing`, `none`, `low`, `medium`, `high`, `xhigh`, `max` i `ultra`. `missing` oznacza, że żądanie nie zawiera ani dyskretnego wysiłku, ani przełączania myślenia ani budżetu myślenia. Dlatego sygnał wyłącznie budżetowy jest dopasowywany tylko przez `any`.

`effortMode` ma trzy warianty:

- `inherit` utrzymuje wysiłek klienta, jednocześnie umożliwiając zmianę modelu lub kombinacji.
- `default` ustawia `targetEffort` tylko wtedy, gdy nie ma wyraźnego sygnału rozumowania.
- `force` zastępuje dyskretny wysiłek `targetEffort`.

Niezależnie, `budgetAction` może być `preserve`, `remove` lub `set`. `force` z `none` usuwa wszystkie rozpoznane pola wysiłku i budżetu, a następnie ustawia `reasoning_effort: "none"`, ponieważ niektórzy dostawcy włączają myślenie, gdy pole jest nieobecne. Dostawcy, którzy odrzucają dosłowne `none` są dostosowywani przy wysyłce w `open-sse/executors/base/reasoningEffort.ts`. Kod polecenia odwzorowuje go na `off` w modelach, które mogą wyłączyć myślenie (`xiaomi/mimo-v2.6-flash`, `tencent/hy4-flash`) i na `low` w pozostałych, z wyjątkiem żądań w kształcie odpowiedzi (`input` bez `messages`), gdzie przechowuje `none`. Na Cloudflare Workers AI (`cloudflare-ai`), modele odrzucające `none` (gpt-oss, qwen3.8, nemotron-3, glm-4.7-flash) otrzymują `low`; inne modele pracowników AI zachowują `none`. Upuszczenie pola nie jest tam opcją, ponieważ brak wysiłku powoduje uruchomienie domyślnej warstwy modelu. `none` razem z `set` jest nieprawidłowe.

Żądania skierowane do znanych, niezgodnych modeli są odrzucane przed wywołaniem nadrzędnym. W przypadku celów combo niezgodne wpisy są usuwane; jeśli żaden nie pozostanie, żądanie zwróci status `400`. Nieznane dane dotyczące możliwości powodują wygenerowanie ostrzeżenia i pozostawienie reguły aktywnej.

## Bezpieczeństwo i transporty

Model źródłowy i docelowy albo combo źródłowe i docelowe nadal podlegają istniejącej polityce
kluczy API. Reguła reasoning nigdy nie rozszerza uprawnień do modeli, combo ani quota.

Silnik jest zintegrowany ze ścieżkami Chat Completions, Responses, Anthropic Messages oraz wewnętrzną
ścieżką Codex WebSocket. Ścieżka WebSocket akceptuje wyłącznie docelowe modele Codex; celów combo nie
można tam wykonać. Decyzja reguły jest zapisywana w istniejącym route trace bez sekretów.

## Trwałość

Migracja `src/lib/db/migrations/126_reasoning_routing_rules.sql` tworzy tabelę
`reasoning_routing_rules`. Reguły odwołują się do zapisanych kluczy API, combo i połączeń providerów.
Usunięcia sprzątają powiązane reguły. Warstwa dostępu do bazy w
`src/lib/db/reasoningRoutingRules.ts` utrzymuje unieważnialny cache dla ścieżki żądania.

Reguły są uwzględniane w kopiach zapasowych SQLite, pełnym eksporcie bazy oraz pakiecie config-sync.
`reconcileReasoningRulesForSync` wyłącza zaimportowane reguły z brakującymi odwołaniami i zgłasza te
konflikty.
