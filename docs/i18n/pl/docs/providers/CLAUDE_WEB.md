# Providers — Claude Web (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` wysyła żądania czatu w formacie OpenAI poprzez uwierzytelnioną sesję przeglądarki `claude.ai`. Wykonawca normalizuje dostarczony plik cookie, rozpoznaje jedną uwierzytelnioną organizację, przygotowuje stan konwersacji, wybiera transport bezpośredni lub przeglądarkowy i ściśle tłumaczy odpowiedź SSE nadrzędną. Orkiestracja jest w `open-sse/executors/claude-web.ts:320`.

> **Jesteś nowy wśród dostawców internetowych plików cookie?**
>
> Czytać**`docs/getting-started/WEB-COOKIE-GUIDE.md`** aby zapoznać się z ogólnym procesem konfiguracji, wskazówkami dotyczącymi uwierzytelniania, ograniczeniami i rozwiązywaniem problemów, zanim zastosujesz się do tego przewodnika dla konkretnego dostawcy.

### Katalog modeli

Rejestr dostawców udostępnia dokładnie te cztery statyczne modele IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Nazwa wyświetlana            |
| ------------------------ | ---------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (internet) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (internet)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (internet)   |
| `claude-3-opus-20240229` | Claude Opus 3 (internet)     |

Każdy inny model ID jest odrzucany z kwotą 400, zanim cokolwiek zostanie wysłane do `claude.ai`.

> **Emerytowany model:** `claude-sonnet-4-6` nie jest już oferowany przez darmowy selektor claude.ai (był wymieniony jako wycofujący się w przechwytywaniu 2026-12-07 i usunięty do 15.12.2026), więc nie ma go w rejestrze. Żądania przypięte do `cw/claude-sonnet-4-6` zwracają teraz 400; zamiast tego użyj wymienionego modelu (`claude-haiku-5-5` jest domyślnym).

W przypadku tego dostawcy nie zaimplementowano dynamicznego wykrywania modeli. Powyższa lista to katalog środowiska wykonawczego.

> [!WARNING]
> **Claude Web to sposób, w jaki bezpłatny użytkownicy claude.ai mogą dotrzeć do Claude, a nie sposób dla użytkowników płatnych.** Płatne konto, które z niego korzysta, z dużym prawdopodobieństwem zostanie trwale zablokowane za naruszenie Regulaminu. Z tego powodu lista modeli tego dostawcy zawiera tylko modele, z których można korzystać za pomocą bezpłatnego konta, a także Opus 3, którego Claude Code nie oferuje.** Płatnym użytkownikom zdecydowanie zaleca się używanie zamiast Claude Code lub Anthropic API** , chyba że potrzebują Opus 3.

### Poświadczenia i uchwała organizacyjna

Podaj pełny nagłówek `claude.ai` Cookie lub samą wartość sesji. Nagie wartości są normalizowane do `sessionKey`; inne pliki cookie zostaną zachowane, jeśli zostaną dostarczone. Wykonawca akceptuje plik cookie poprzez `cookie` lub `apiKey` i odczytuje opcjonalne wartości `deviceId` i `orgId` z danych połączenia (`open-sse/executors/claude-web.ts:72`).

Jeśli `orgId` jest nieobecny, moduł wykonawczy wywołuje `GET https://claude.ai/api/organizations` i używa pierwszej organizacji zwróconej przez uwierzytelnioną sesję internetową Claude (`open-sse/executors/claude-web.ts:141`). Nie zostaje zamknięty, gdy nie zostanie zwrócona żadna prawidłowa organizacja, zgłasza odrzuconą autoryzację sesji jako 401 i odróżnia wyzwanie Cloudflare od niepowodzenia uwierzytelnienia.

### Operacje konwersacyjne

Opcjonalny obiekt `claude_web` najwyższego poziomu jest ścisły. Nieznane pola są odrzucane. Akceptowane pola są zdefiniowane w `open-sse/executors/claude-web/session.ts:50`:

| Pole                  | Oznaczający                                                         |
| --------------------- | ------------------------------------------------------------------- |
| `operation`           | `completion` domyślnie; użyj `retry`, aby ponowić turę              |
| `conversation_id`     | Wyraźne UUID dla istniejącej rozmowy                                |
| `parent_message_uuid` | Wyraźne UUID dla wiadomości asystenta rodzica                       |
| `timezone`            | Prawidłowa nazwa strefy czasowej IANA                               |
| `locale`              | Strukturalnie poprawne ustawienia regionalne                        |
| `tool_states`         | Opcjonalna tablica stanu narzędzia konta, ograniczona do 128 wpisów |

Przygotowane żądania korzystają z jednego z dwóch nadrzędnych punktów końcowych (`open-sse/executors/claude-web.ts:203`):

- Nowe lub kolejne posty zwrotne w `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Ponowna próba opublikowania wiadomości w `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Nowa tura obejmuje `create_conversation_params`. Buforowana lub jawnie połączona kontynuacja obejmuje `parent_message_uuid` i pomija `create_conversation_params`. Ponowienie wymaga stanu konwersacji i wiadomości nadrzędnej i nie powoduje wyświetlenia monitu (`open-sse/executors/claude-web/session.ts:254`). Nowe rozmowy otwierają uwierzytelnione UI w `/new`; buforowane lub jawnie połączone kontynuacje otwierają dokładną stronę konwersacji (`open-sse/executors/claude-web/session.ts:324`).

Stan konwersacji to pamięć podręczna w pamięci, której kluczem jest zakres konta SHA-256 i kanoniczny zapis rozmówcy. Wpisy wygasają po 30 minutach, a pamięć podręczna jest ograniczona do 5000 wpisów (`open-sse/executors/claude-web/session.ts:12`). Stan zostaje zatwierdzony dopiero wtedy, gdy ścisły parser strumienia zauważy `message_stop`; proces zostanie uruchomiony ponownie, odrzuć go. W przypadku braku pamięci podręcznej żądanie zawierające wiele wiadomości jest serializowane w jednym monitie o odzyskanie, zamiast po cichu usuwać wcześniejsze wiadomości.

Ustawienia regionalne i strefa czasowa korzystają z tego pierwszeństwa: zażądaj wartości `claude_web`, wartości połączenia, wartości czasu wykonania, następnie `en-US` dla ustawień regionalnych lub `UTC` dla strefy czasowej (`open-sse/executors/claude-web/session.ts:218`).

### Narzędzia i ładunki żądań

Żądania bezpośrednie przekształcają tylko strukturalnie poprawne narzędzia funkcji OpenAI dostarczone przez osobę wywołującą. Nie ma gotowej statycznej domyślnej listy narzędzi (`open-sse/executors/claude-web/payload.ts:102`).

Zamiast tego żądania przeglądarki przechwytują uwierzytelnione żądanie UI i zachowują narzędzia konta, stany narzędzi i spersonalizowane style. Przygotowane pola konwersacji, modelu, rozumowania, podpowiedzi i komunikatu UUID nadal zastępują przechwycone żądanie (`open-sse/executors/claude-web/browserTransport.ts:175`). Szablony przeglądarek są ograniczone przez skrót konta, organizacji, pliku cookie, ustawień regionalnych i strefy czasowej i wygasają po 30 minutach (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Gdy żądanie bezpośrednie nie ma narzędzi wywołujących, może ponownie użyć tego szablonu o określonym zakresie; jawne narzędzia wywołujące mają pierwszeństwo (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Wybór transportu

Domyślna ścieżka to `sendClaudeWebDirect()`, która wywołuje `tlsFetchClaude()` ze skonfigurowanym profilem Chrome 146 i dostarczonym plikiem cookie (`open-sse/services/claudeTlsClient.ts:23`). Nie uruchamia solwera ani nie tworzy zastępczego pliku cookie.

Ustaw `WEB_COOKIE_USE_BROWSER` na `1`, `true` lub `on`, aby adapter przeglądarki o zasięgu konta stał się transportem podstawowym. Ustaw `OMNIROUTE_BROWSER_POOL` na jedną z tych samych wartości, aby umożliwić rozpoznanemu wyzwaniu Cloudflare 403 wycofanie się z bezpośredniego transportu do adaptera przeglądarki (`open-sse/executors/claude-web.ts:195`). Inne awarie HTTP nie powodują tego powrotu.

Adapter przeglądarki przechowuje pliki cookie w tym samym zbiorczym kontekście Playwright, używa opisanego powyżej klucza mieszanego o określonym zakresie i wysyła uzupełnienie z tego kontekstu (`open-sse/executors/claude-web/browserTransport.ts:444`). Nigdy nie eksportuje pliku cookie rozwiązanego przez przeglądarkę do bezpośredniego klienta TLS. Ponowne próby przeglądarki wymagają niewygasłego szablonu UI powiązanego z tym samym rzeczywistym kontekstem Playwright (`open-sse/executors/claude-web/browserTransport.ts:467`). Odczyty odpowiedzi przeglądarki są uruchamiane przyrostowo na uwierzytelnionej stronie, honorują żądanie anulowania i anulują nadrzędną treść, gdy tylko przekroczy ona 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Osoba wykonująca zwraca zredagowaną projekcję audytu do udostępnionego rejestratora żądań: organizacja, konwersacja i wiadomość UUIDs, tekst podpowiedzi, definicje narzędzi, pliki cookie i identyfikatory urządzeń są wykluczone (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Wyjątki transportowe zwracają również ogólny błąd połączenia, a nie zgłoszony komunikat.

### zachowanie SSE

`createClaudeWebResponse()` obsługuje kadrowanie LF lub CRLF oraz wielowierszowe pola `data:`. Odwzorowuje delty tekstu na `content`, delty myślenia na `reasoning_content` i znane zdarzenia metadanych na rozszerzenie odpowiedzi `claude_web`. Każde zdarzenie metadanych jest rzutowane na własną listę dozwolonych pól (`open-sse/executors/claude-web/stream.ts:37`). Rozmowa, wiadomość nadrzędna, wiadomość asystenta i metadane operacji są również zwracane w nagłówkach `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Zamknięcie parsera kończy się niepowodzeniem w przypadku zniekształconego JSON, wcześniejszych zdarzeń `error`, nieznanych typów zdarzeń, nieprawidłowej kolejności, niezgodności bloków treści lub EOF przed `message_stop`. Dane wyjściowe przesyłane strumieniowo emitują jeden fragment końcowy i jeden `[DONE]`; buforowane wyjście używa tego samego parsera. Parser natychmiast traktuje `message_stop` jako terminal, anuluje końcowe dane w górę i propaguje anulowanie w dół do czytnika w górę (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Niezakończone linie SSE i skumulowane zdarzenia są ograniczone do 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Akta

| Plik                                                     | Zamiar                                    |
| -------------------------------------------------------- | ----------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Statyczny rejestr modelu dostawcy         |
| `open-sse/executors/claude-web.ts`                       | Orkiestracja wykonawców                   |
| `open-sse/executors/claude-web/payload.ts`               | Transformacja ładunku i narzędzia         |
| `open-sse/executors/claude-web/session.ts`               | Pamięć podręczna stanu i transkrypcji     |
| `open-sse/executors/claude-web/transport.ts`             | Adapter do bezpośredniego transportu      |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adapter przeglądarki ograniczony do konta |
| `open-sse/executors/claude-web/stream.ts`                | Ścisłe tłumaczenie SSE                    |
| `open-sse/services/claudeTlsClient.ts`                   | Natywny transport TLS                     |
| `open-sse/services/browserPool.ts`                       | Połączone konteksty Playwright            |

### Testowanie

Uruchom deterministyczny pakiet internetowy Claude bez prawdziwych poświadczeń:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Przypadki zależne od dramaturga w `tests/unit/claude-web-auto-refresh.test.ts` są wyraźnie pomijane. To repozytorium nie definiuje obecnie uwierzytelnionego skryptu testowego na żywo Claude Web, więc te pominięte przypadki nie są dowodem działania.

### Organizować coś

1. Uruchom OmniRoute za pomocą `npm run dev` lub wbudowanej instalacji.
2. Otwórz panel → Dostawcy → Dodaj dostawcę.
3. Wybierz kategorię Web Cookie i Claude Web.
4. Wklej pełny nagłówek Cookie skopiowany z uwierzytelnionego żądania `claude.ai`.
