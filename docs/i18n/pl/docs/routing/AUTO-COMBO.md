# OmniRoute Auto-Combo Engine (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Dla Użytkowników** : Szukasz szybkiego startu? Zobacz [Podręcznik użytkownika Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md), aby uzyskać proste wyjaśnienia i przykłady.

<!-- -->

> Samozarządzające się łańcuchy modeli z adaptacyjną punktacją + zerową konfiguracją automatycznego routingu

## Automatyczne trasowanie z zerową konfiguracją (przedrostek `auto/` )

Nie jest wymagane tworzenie kombinacji. Użyj `auto` lub wariantu `auto/` bezpośrednio w swoim kliencie.

### Szybkie przykłady

| Model ID            | Zachowanie                                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Kwalifikujące się modele dostawców, strategia LKGP i zrównoważone wagi                                                                                  |
| `auto/coding`       | Odważniki najwyższej jakości do zadań związanych z kodowaniem                                                                                           |
| `auto/fast`         | Preferuje mniejsze opóźnienia i zdrowych dostawców                                                                                                      |
| `auto/cheap`        | Wagi oszczędności: ocenia modele ostatniego znanego dobrego dostawcy; cena ma największe znaczenie, ale nie jest to zasada typu „najtańszy”.            |
| `auto/subscription` | Tylko limit uwzględniony w planie, weryfikowany na żywo; pusta pula zwraca HTTP 503, nigdy nie jest to rozliczana rezerwa                               |
| `auto/thrifty`      | subskrypcja → bezkluczykowa → darmowa → tania → premium, jeden szczebel na raz; może wystawić rachunek                                                  |
| `auto/offline`      | Sprzyja dostępności kwot i kondycji dostawców (pakiet `offline-friendly` ); żądania — nie są w trybie offline, ale nadal trafiają do zdalnych dostawców |
| `auto/smart`        | Wagi o najwyższej jakości z 10% współczynnikiem eksploracji                                                                                             |
| `auto/lkgp`         | Jawny LKGP, z tymi samymi wagami co domyślny `auto`                                                                                                     |
| `auto/chaos`        | Panel równoległy z jednym modelem na dostawcę, domyślnie do pięciu, zwracający jedną odpowiedź                                                          |

Warianty wagowe zachowują lepkość LKGP, więc `fast` i `cheap` wyrażają preferencje, a nie gwarantują najniższe opóźnienia lub cenę na każde żądanie. W ramach ostatniego znanego dobrego dostawcy tylko trasy o największej cenie oceniają modele; pozostali korzystają z pierwszego w basenie. `auto/chaos` wykonuje wiele wywołań upstream. `auto/thrifty` może korzystać z płatnej przepustowości; powrót do limitu planu zależy od odnowienia uprawnień i czasu odnowienia połączenia, a nie tylko od czasu resetowania. Zobacz [Routing w oparciu o subskrypcję](./SUBSCRIPTION_LADDER.md).

Claude Code ma własne zamówienie na zwykłym `auto`: Claude Sonnet podejmuje maksymalnie dwie próby, drugą na innym koncie, jeśli takie istnieje, a następnie żądanie jest kontynuowane w zwykłej kolejności, zaczynając od innego dostawcy, jeśli ten pasuje do żądania. Model Sonnet, który jest za mały na żądanie lub nie potrafi odczytać jego obrazów, nie jest brany jako pierwszy. Rozmowa zachowuje ten sam model Sonnet podczas odpowiadania. Wybieranie A** Domyślny wariant automatyczny** inny niż „Ostatni znany dobry dostawca” (Ustawienia → Routing) wyłącza tę opcję, ale to ustawienie domyślne dotyczy zwykłego `auto` od każdego klienta. Pozostali klienci i trasy `auto/…` zachowują porządek. Kiedy Vision Bridge przenosi żądanie obrazu do modelu wizyjnego, to nadal jest najważniejsze.

### Kategoria × Skład poziomów (`auto/<category>:<tier>`)

Sufiksy w stylu OpenRouter są oddzielne** jaka trasa** (kategoria) od** jak to zoptymalizować** (tier), dzięki czemu można je dowolnie komponować (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategorie** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` zachowaj modele zdolne do widzenia; `reasoning` przechowuje modele reasoning/thinking. `coding` i `chat` nie dodają filtra możliwości. Kategorie inne niż czat wybierają wagi najwyższej jakości przed nadpisaniem jakiegokolwiek poziomu.
- **Schody** (wybierz wagi punktacji / filtr puli): `fast` (szybkość wysyłki) · `cheap` (alias `floor`, oszczędność kosztów) · `reliable` (stabilność opóźnień stanu wyłącznika + ) · `free` / `pro` (filtruj pulę według poziomu modelu poprzez `classifyTier` — free-tier vs. premium). `subscription` i `thrifty` stosują [drabinkę subskrypcji](./SUBSCRIPTION_LADDER.md) opartą na połączeniach.

| Przykład               | Postanawia                                                               |
| ---------------------- | ------------------------------------------------------------------------ |
| `auto/coding:fast`     | kwalifikująca się pula, wagi o niskim opóźnieniu                         |
| `auto/coding:cheap`    | kwalifikująca się pula, wagi oszczędnościowe (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Tylko modele reasoning/thinking, poziom premium                          |
| `auto/vision`          | modele zapewniające widoczność i obciążone na pierwszym miejscu          |
| `auto/multimodal:free` | modele obsługujące multimodalność, tylko poziom bezpłatny                |

Wszelkie ważne `auto/<category>[:<tier>]` są rozwiązywane na żądanie; wybrany podzbiór jest reklamowany w `/v1/models` i panelu kontrolnym (`AUTO_SUFFIX_VARIANTS` w `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier filtrowanie jest** domyślnie zamknięte w trybie awaryjnym** : jeśli żaden z kwalifikujących się modeli nie pasuje, trasa zostanie [odrzucona z HTTP 503](#when-an-auto-route-is-refused-http-503). Filtr to `narrowPoolByCategoryTier` w `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` przywraca starszą wersję rezerwową category/tier do pełnej puli, gdy filtr nie pasuje do niczego; może to odrzucić żądany poziom lub ograniczenie możliwości. Filtry rodziny modeli nigdy nie korzystają z tej opcji awaryjnej, routing obejmujący wyłącznie subskrypcję nadal wymaga zweryfikowanej przepustowości uwzględnionej w planie, a trasa zamknięta przez ustawienie operatora lub wykluczenie klucza API z konta pozostaje zamknięta.

### Rodziny modeli i warstwy

`auto/<family>` przechowuje tylko modele jednej rodziny, od dowolnego podłączonego dostawcy. Wyjątkiem jest `auto/zai`, który przechowuje modele dostawcy z.ai. Rodziny są `MODEL_FAMILIES` w `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` i pulpit nawigacyjny wyświetlają listę każdej rodziny, którą może obsługiwać połączone konto.

Niektóre rodziny stanowią jedną linię szerszej rodziny:

| Szersza rodzina | Utrzymuje          | Jedna linijka                                                    |
| --------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`      | każdy model GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`   | każdy model Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Rodziny Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` i `auto/claude-fable`) nie mają wspólnych modeli.

Rodzina ma te same poziomy co kategoria. Trasa następnie zachowuje modele pasujące do obu części:

| Przykład                    | Postanawia                                                 |
| --------------------------- | ---------------------------------------------------------- |
| `auto/gpt-sol:subscription` | modele GPT Sol, tylko na kontach, których plan je obejmuje |
| `auto/claude-opus:cheap`    | modele Claude Opus, obciążniki oszczędzające koszty        |
| `auto/gpt:free`             | modele GPT, tylko bezpłatny poziom                         |

Wszelkie prawidłowe `auto/<family>:<tier>` są rozpoznawane na żądanie, ale na liście znajdują się tylko same rodziny. Bez warstwy rodzina używa wag domyślnych. Jeśli żaden podłączony model nie pasuje, trasa jest [odrzucana za pomocą HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Inteligencja modelu na żywo:** automatyczne wyznaczanie trasy jest informowane na żywo** Arena ELO** rankingi +** modele.dev** dane poziomu, gdy flaga `ARENA_ELO_SYNC_ENABLED` jest włączona (w przeciwnym razie następuje powrót do statycznej mapy kondycji).

**Jak używać:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**Co się dzieje:**

1. OmniRoute wykrywa przedrostek `auto/` w `src/sse/handlers/chat.ts`
2. Zapytania wszystkich** aktywne połączenia dostawcy** z bazy danych
3. Stosuje filtry poświadczeń, widoczności modelu i uprawnień
4. Tworzy logicznych kandydatów provider/model na podstawie dostępnych modeli, zachowując listy dozwolonych kont kwalifikujących się do wysyłki
5. Buduje** wirtualne połączenie** w pamięci (nie przechowywane w DB)
6. Trasy wykorzystujące strategię + LKGP profilu wagowego wybranego wariantu

Znane modele obsługujące tylko wywołania narzędzi (ScaleDown Toolcall i Toolcall Fast na OpenRouter, ScaleDown Toolcall na Kilo Code) są wykluczone z automatycznie wykrywanych kandydatów, łącznie z katalogiem zastępczym: nie mogą wygenerować ostatecznej odpowiedzi tekstowej. Żądania modeli bezpośrednich i jawnie skonfigurowane elementy docelowe kombinacji pozostają dostępne.

**Kluczowe właściwości:**

- ✅** Zawsze włączone:** Bez przełączania, bez tworzenia kombinacji, bez konieczności konfiguracji
- ✅** Dynamiczny:** Automatycznie odzwierciedla aktualnie podłączonych dostawców
- ✅** Lepkość sesji:** LKGP gwarantuje, że ostatni skuteczny dostawca będzie traktowany priorytetowo
- ✅** Obsługa wielu kont:** Logiczni kandydaci provider/model zachowują kwalifikujące się listy dozwolonych kont
- ✅** Nie jest wymagana zapisana kombinacja:** Konfiguracja wirtualna pozostaje w pamięci; normalne metryki routingu i stan środowiska wykonawczego mogą nadal się utrzymywać

### Gdy odrzucono trasę `auto` (HTTP 503)

Niektóre trasy `auto` są** Zamknięte** : gdy nikt nie może ich obsłużyć, OmniRoute odpowiada HTTP 503 zamiast wypełniać trasę z reszty aktywnego katalogu. Żądanie nie dociera do żadnego dostawcy, a globalny model awaryjny również na nie nie odpowiada. Pusta trasa zostaje zamknięta, gdy:

- filtruje według rodziny modeli (`auto/glm`), możliwości (`auto/vision`) lub poziomu `free`/`pro` (`auto/coding:free`) lub jest to `auto/subscription`;
- ustawienie operatora decyduje, kto może służyć: `freeAccessPolicy: "strict"` zawsze to robi, `hidePaidModels`, lista widoczności modelu i `excludeTosAvoid` robią, gdy pomijają model połączonego konta, nawet takiego, które jest wstrzymane lub pominięte przez `auto` ;
- klucz API wyklucza konto na tym kanale (patrz następna sekcja).

Każda inna pusta trasa nadal rozszerza się na aktywne połączenia.

Gdy tylko odczyt brakującego limitu pozostawia zamkniętą trasę pustą, żądanie najpierw pyta o limit, odnawiając wygasłe logowanie konta, jeśli zajdzie taka potrzeba. Czeka do 2,5 sekundy, po czym ponownie sprawdza trasę, zanim zostanie odrzucona.

Trasa zamknięta tylko ustawieniem lub kluczem, bez własnego filtra, również czeka na powrót zablokowanego modelu (domyślnie do 90 sekund, ale tylko na blokady [, na które czeka kombinacja](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry) ). Blokada pozostawiona przez 429 od dostawcy bez ograniczeń dla modelu w OmniRoute (na przykład OpenAI lub Mistral) nie jest jednym z nich. W przypadku takiej blokady i wstrzymanego konta odmowa jest natychmiastowa i niesie ze sobą czas pozostały do jej odblokowania.

W wiadomości podana jest przyczyna bez podawania nazw kont. Powód dotyczy tylko kont, z których może korzystać klucz:

| Powód                                                          | Co pomaga                                                                                                                      |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Pozostała kwota nie jest jeszcze znana                         | Spróbuj ponownie wkrótce; jeśli tak się stanie, zaloguj się ponownie na konto                                                  |
| Pasujące konta są wstrzymane                                   | Spróbuj ponownie po zakończeniu pauzy                                                                                          |
| Na pasujących kontach nie ma już żadnego limitu                | Spróbuj ponownie po resecie                                                                                                    |
| Połączone konta należą do dostawców oznaczonych ToS „unikaj”   | Włącz opcję „Uwzględnij dostawców oznaczonych ToS: unikaj automatycznie” na stronie Kombinacje lub bezpośrednio poproś o model |
| Aktualne ustawienia routingu lub klucz nie pozostawiają nikogo | Zmień je lub podłącz inne konto                                                                                                |
| Żaden podłączony dostawca nie pasuje                           | Połącz jeden lub użyj innej trasy                                                                                              |

Gdy znane jest oczekiwanie, odpowiedź niesie `Retry-After`. `x-should-retry: false` mówi klientowi, aby nie powtarzał żądania, ponieważ czas oczekiwania jest nieznany lub dłuższy niż 60 sekund. Oczekujące żądanie przesyłania strumieniowego mogło już mieć otwarte połączenie: otrzymuje tę samą przyczynę co zdarzenie błędu, ale bez tych nagłówków.

Modelowy alias trasy `auto` otrzymuje taką samą odmowę, takie samo oczekiwanie na limit i te same wykluczone konta. Można od razu odmówić, jeżeli sama trasa oczekiwałaby na zablokowany model.

Krok przechowywanej kombinacji nie jest odrzucany: gdy jego trasa jest pusta, odpowiada następny krok, a jeśli żaden krok nie może tego zrobić, globalny model awaryjny nadal może. Zwykły krok `auto` najpierw czeka na limit; krok `auto/…` nie. Konta, które klucz wykluczono z trasy, pozostają poza nią również jako krok i jako globalny model awaryjny.

### Kontrola kandydatów na klucz (#7819, poziom 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = przyrostek po `auto/` lub dosłowne `auto` dla kanału podstawowego) to** tylko do odczytu** punkt końcowy, który wyświetla aktualną pulę kandydatów kanału `auto/*` ozdobioną osiągalnością na żywo, ponownie wykorzystując istniejące odczyty odporności (nigdy surowy wyłącznik `state`):

- wyłącznik automatyczny dostawcy — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- cooldown połączenia — `rateLimitedUntil` / `testStatus` na rozwiązanym wierszu `provider_connections` (status `unavailable` może przetrwać pauzę o około minutę, podczas gdy trasy korzystają już z konta)
- blokada modelu — `isModelLocked(provider, connectionId, model)`

Każdy kandydat nosi także flagę `excluded` tego klucza API. Wykluczenia są przechowywane dla poszczególnych kluczy API (tabela `auto_candidate_overrides`, migracja `128`). — OmniRoute jest jednodzierżawcą bez tabeli `users`, zatem `apiKeyId` jest najbliższą rzeczywistą tożsamością dzwoniącego — i jest egzekwowane w wąskim punkcie puli kandydatów w `open-sse/services/autoCombo/virtualFactory.ts` poprzez czyste, testowane jednostkowo `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Filtr jest** otwieranie awaryjne** : nieustawiony apiKeyId/channel lub błąd wyszukiwania DB pozostawiają pulę niefiltrowaną, więc operator bez skonfigurowanych przesłonięć widzi bajt routingu identyczny jak przed tą funkcją. Gdy klucz wykluczy konto na kanale, pusta pula pozostanie tam pusta: żądanie zostanie [odrzucone](#when-an-auto-route-is-refused-http-503), zamiast dotrzeć do wykluczonego konta.

**Odroczone do następnego problemu:** wagi poszczególnych kandydatów + jawne porządkowanie (poziom 3 — zasila istniejące ścieżki strategii weighted/priority ) i przypinanie określonej strategii `combo.ts` na kanał `auto/*` (poziom 4). Zobacz plan #7819, aby uzyskać otwarte pytanie, czy zastąpienia powinny pozostać dla klucza API, czy też stać się globalne, biorąc pod uwagę model z jedną dzierżawą.

**Za kulisami:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Pliki implementacyjne:**

| Plik                                                      | Zamiar                                      |
| --------------------------------------------------------- | ------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Parser przedrostków (`parseAutoPrefix`)     |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Tworzy wirtualne obiekty `AutoComboConfig`  |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Hak testowy do drwiącego rejestru dostawców |
| `src/sse/handlers/chat.ts`                                | Integracja: zwarcie automatycznego prefiksu |
| `src/shared/constants/providers.ts`                       | wpis systemu `SYSTEM_PROVIDERS.auto`        |

## Preferencje konta dotyczące zapisanych kombinacji automatycznych

Edytor Intelligent Auto oferuje opcję** Preferencje konta** sekcja. Każde połączenie może być Preferowane, Normalne (domyślne), Rezerwowe lub Wykluczone. Wiele połączeń może współdzielić warstwę. Automatycznie wybiera pierwszy kwalifikujący się poziom, zachowując tam swoje zachowanie scoring/router ; nieudane próby przechodzą na pozostałe konkretne konta, preferowane przed normalnymi przed rezerwowymi. Wykluczone połączenia nigdy nie są używane przez tę kombinację.

Ustawienie jest przechowywane jako `config.accountPreferences`, wprowadzane przez połączenie ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Pominięta lub pusta mapa zachowuje istniejące trasy. Preferencje nie umożliwiają wyłączonych połączeń, nie zapewniają dostępu do klucza API, nie przywracają kandydatów z zablokowanymi przydziałami ani nie omijają kontroli budżetu. Każda próba jest ograniczona do konkretnego połączenia, więc rezerwowe konto nie może przeskakiwać poziomów za routerem combo. Istniejące powinowactwo sesji może zachować kwalifikujące się konto; wykluczenie konta powiązanego z natywną turą zatrzymuje tę turę zamiast cichej zmiany kont.

Skonfigurowane preferencje wykorzystują ścieżkę automatyczną uwzględniającą konto: niepowiązana pamięć podręczna kontekstu, skróty inteligentnego potoku, chaosu i cienia nie są wysyłane. Zabezpieczenie spekulacyjne jest wyłączone dla tych żądań, więc konta rezerwowe nie mogą ścigać się z kontami preferowanymi. Inne strategie kombinowane nie interpretują tego ustawienia. Zmiana kombinacji z automatycznej powoduje zachowanie zapisanych preferencji do późniejszego przełączenia.

## Nazwy kombinowane pasujące do prawdziwego identyfikatora modelu

Kombinacja, której `name` jest identyczna z identyfikatorem samego modelu (np. kombinacja o nazwie `gpt-5.5`) jest kombinacją** zamierzony, wspierany wzór** , to nie jest błąd: jest to mechanizm zastępczego dostawcy identyfikatora modelu udokumentowany w [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Ponieważ rozdzielczość kombinacji jest sprawdzana przed rozdzielczością identyfikatora nagiego modelu (`getComboForModel()` w `src/sse/services/model.ts`), żądanie nagiego identyfikatora `gpt-5.5` jest kierowane przez cele kombinacji (np. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) zamiast bezpośrednio do pojedynczego dostawcy — ponownie wykorzystuje to pierwszeństwo combo przed przepisaniem zbudowane dla [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) i jest testowane regresywnie przez `tests/unit/responses-combo-resolution-3227.test.ts` i `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Tworzenie lub zmienianie nazwy kombinacji na nazwę, która przesłania prawdziwy identyfikator modelu, polega na tym** nigdy nie odrzucony** — spowodowałoby to przerwanie udokumentowanego przepływu pracy. Zamiast tego (#8530), `POST /api/combos` i `PUT /api/combos/[id]` dołączają nieblokujące pole `warning` do odpowiedzi, gdy (nowa) nazwa koliduje z rzeczywistym identyfikatorem modelu:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Podczas uruchamiania `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) rejestruje również jednowierszowe ostrzeżenie `[STARTUP]` wyliczające każdą istniejącą kombinację, która przesłania identyfikator modelu, więc operatorzy, którzy trafią na to przez przypadek (a nie celowo, na #6940) mają sygnał. Pomocnik w wykrywaniu mieszka w `src/lib/combos/modelNameCollision.ts`.

## Wywoływanie niestandardowej kombinacji od klienta

Utrwalone kombinacje (Ustawienia Kombinacje → ) są używane tylko wtedy, gdy klient wysyła kombinację** dokładne imię** w polu `model` — nie ma rozmytego lub częściowego dopasowania nazwy kombinacji i nie ma tu żadnego przedrostka `auto/`. Kolejność rozstrzygania (`getComboForModel()` w `src/sse/services/model.ts`):

1. dokładne dopasowanie nazwy kombinacji (`model: "my-combo"`),
2. przedrostek `combo/<name>` (`model: "combo/my-combo"`),
3. mapowania globów modelu → combo (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Dwie typowe pułapki:

- **`auto` nie używa twoich kombinacji.** `auto`/`auto/*` buduje własną pulę kandydatów o zerowej konfiguracji i konsultuje utrwalone kombinacje tylko wtedy, gdy kombinacja ma dosłownie nazwę `auto` (niezalecane). Aby trasować przez kombinację, wyślij jej dokładną nazwę — a nie `auto`.
- **`openrouter/auto` to naprawdę płatny produkt OpenRouter** („Auto Best Available”), a nie alias OmniRoute. Jest to pojedynczy wpis modelu statycznego w rejestrze OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) i jest rozliczany osobno. Użyj ustawień → Routing → Ukryj płatne modele, aby wykluczyć je z pul `auto`.

Zobacz [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) i [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) aby poznać pierwotne zamieszanie w tym dokumencie.

### Potwierdzone przeładowanie awaryjne dla priorytetowych kombinacji czatu

Ustaw `config.fallbackOnlyOnConfirmedOverload` na `true` w kombinacji priorytetowej z dokładnie dwoma wyraźnymi krokami `kind: "model"`. To ustawienie jest domyślnie wyłączone i nie zmienia niczego w innych kombinacjach. Ma to zastosowanie w przypadku bezpośredniego wywoływania tej kombinacji czatu najwyższego poziomu, a nie w przypadku rozszerzonych zagnieżdżonych odniesień do kombinacji, innych tras punktów końcowych lub globalnych ustawień domyślnych kombinacji.

Drugi krok jest możliwy tylko po strukturalnym odrzuceniu `provider_overloaded` JSON kompatybilnego z OpenAI lub wystąpieniu błędu SSE przed wyjściem. Sam status HTTP, brakujące dane uwierzytelniające, błędy w polityce i budżecie oraz błędy po treści, rozumowaniu lub wywołaniu narzędzia nie kwalifikują się. Sonda z krótkim ograniczeniem traktuje nieznane formaty jako nieodpowiednie. Ta kombinacja nie ma globalnej odpowiedzi awaryjnej ani spekulacyjnej wysyłki. Obydwa etapy nadal przeprowadzają normalną autoryzację, wybór połączenia i sprawdzanie zasad żądań, więc konto z ograniczoną stawką jest przekazywane do następnego konta tego samego modelu. Potwierdzone przeciążenie kończy natychmiast nogę, bez wypróbowywania innych kont. Drugi model otrzymuje oryginalne wiadomości, bez uniwersalnej notatki o przekazaniu lub podsumowania.

### Wybierz kombinację z podpowiedzi

Gdy `PROMPT_TAG_ROUTING_ENABLED` jest włączone (domyślnie jest wyłączone), `[tag]` na początku wiadomości użytkownika określa kombinację, która odpowiada. Klient zatrzymuje wybrany jeden model, a osoba przełącza kombinacje podczas wpisywania:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

To żądanie trafia do kombinacji `audit-pro`, a dostawca otrzymuje `review the patch`.

- Znacznik to nazwa kombinacji, z `combo/` lub bez. Wielkie i małe litery liczą się tylko wtedy, gdy dwie kombinacje mają tę samą nazwę.
- Najnowszy tag jest przechowywany do czasu wpisania kolejnego. Klient musi wysłać całą rozmowę, tak jak robią to klienci agentów.
- Znacznik, który nie zawiera nazwy żadnej kombinacji, jest zwykłym tekstem: `[see the docs]` pozostaje w znaku zachęty. Podobnie jest z nazwą nieaktywnej kombinacji, kombinacji bez modeli czatu lub takiej, której klawisz API nie może używać.
- Żądanie musi zawierać prośbę o kombinację lub trasę `auto`. Konkretny model zawsze wygrywa, także wtedy, gdy mapowanie kombinacji modelu → wysyła go do kombinacji.
- Przypięty klucz API, `X-Route-Model`, hak przed żądaniem, routing zadań lub wyszukiwania w sieci oraz reguła rozumowania zachowują wybór.
- Wiadomość będąca tylko tagiem nadal wybiera kombinację, ale zachowuje swój tekst, ponieważ niektórzy dostawcy odrzucają pustą wiadomość.

Każdy, kto potrafi napisać zachętę, może wybrać dowolną kombinację, której może użyć klawisz API. Ogranicz kombinacje klawiszy, gdy inne osoby piszą podpowiedzi.

<a id="how-it-works-persisted-auto-combos"></a>

## Jak to działa (trwałe automatyczne kombinacje)

Silnik Auto-Combo dynamicznie ocenia kandydatów za pomocą provider/model** 16 zadeklarowanych czynników** (zdefiniowane w `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Domyślna suma wag wynosi `1.0`; niestandardowe wagi są renormalizowane przez `normalizeScoringWeights()`. Trzy czynniki mają domyślnie zerową wagę: `cacheAffinity`, `resetWindowAffinity` i `reliability`. Pakiety trybów nadają `reliability` wagę `0.03` lub `0.04` w `reliability-first`; `quality` domyślnie przenosi `0.03` oraz w `quality-first` i `0.02` w innych paczkach. `cacheAffinity` bramkuje również deduplikację pamięci podręcznej podpowiedzi poza wynikiem ważonym.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Źródło: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regeneracja przez `npm run docs:render-diagrams`). Nazwa pliku ma charakter historyczny; źródłowy i renderowany diagram pokazuje wszystkie 16 czynników zadeklarowanych w `DEFAULT_WEIGHTS`.

| Czynnik               | Domyślna waga | Opis                                                                                                                                                                                                                                       |
| :-------------------- | :------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429        | Pozostały zapas przydziału/limitu szybkości [0..1]                                                                                                                                                                                         |
| `health`              | 0.1605        | Wynik stanu wyłącznika automatycznego (CLOSED= 1,0, HALF_OPEN= 0,5, OPEN= 0,0)                                                                                                                                                             |
| `costInv`             | 0.1429        | Odwrotność** mieszany** koszt (60% wkładu + 40% wyjściowej ceny tokena, znormalizowany) — tańszy = wyższy wynik                                                                                                                            |
| `latencyInv`          | 0.1143        | Odwrotne opóźnienie p95 znormalizowane w celu uzyskania szybszego — i wyższego wyniku =                                                                                                                                                    |
| `taskFit`             | 0.0762        | Sprawność typu zadaniowego (kodowanie, przeglądanie, planowanie, analiza, debugowanie, dokumentacja)                                                                                                                                       |
| `stability`           | 0.0476        | Stabilność oparta na wariancjach na podstawie odchylenia standardowego opóźnienia — kandydat, którego czas reakcji waha się, uzyskuje niższe wyniki                                                                                        |
| `tierPriority`        | 0.0476        | Priorytet poziomu konta — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                                             |
| `tierAffinity`        | 0.0476        | Powinowactwo między poziomem kandydata a poziomem zalecanym przez manifest                                                                                                                                                                 |
| `specificityMatch`    | 0.0476        | Dopasowanie specyfiki żądania (oczywista wskazówka) do poziomu modelu                                                                                                                                                                      |
| `contextAffinity`     | 0.0476        | Powinowactwo między potrzebą okna kontekstowego żądania a oknem kontekstowym modelu                                                                                                                                                        |
| `sessionAvailability` | 0.0476        | dostępność sesji OAuth dla połączenia kandydującego dla tej sesji (`getOAuthSessionAvailability()`; wynik połączeń innych niż OAuth 1,0)                                                                                                   |
| `connectionDensity`   | 0.0476        | Rozkłada obciążenie na połączenia tego samego dostawcy (antykoncentracja)                                                                                                                                                                  |
| `cacheAffinity`       | 0.00          | Powinowactwo Rendezvous-hash do połączenia, które najprawdopodobniej już zawiera prefiks pamięci podręcznej tego żądania (`open-sse/services/combo/promptCacheAffinity.ts`); domyślnie wyłączone (#8008)                                   |
| `resetWindowAffinity` | 0.00          | Skłonność do połączeń, których okno resetowania przydziału jest korzystne (domyślnie wyłączone)                                                                                                                                            |
| `quality`             | 0.03          | Sygnał jakości wyjściowej oparty na sprzężeniu zwrotnym z modułu śledzenia jakości zdarzeń routingu; kandydaci bez obserwacji otrzymują neutralną ocenę 0,5                                                                                |
| `reliability`         | 0.00          | Zaobserwowany udział sukcesu, `1 - failureRate`, z 24-godzinnej historii użytkowania za dziesięciopróbkowym piętrem (w przeciwnym razie dane w czasie rzeczywistym); kandydatów bez obserwacji odczytuje się jako 1,0. Domyślnie wyłączone |

Moduł śledzący `quality` w pamięci (`open-sse/services/routing/quality.ts`) jest pusty po zimnym restarcie, więc każdy kandydat otrzymuje neutralne `0.5` do czasu wylądowania pierwszych obserwacji.

> **Nieczytelny limit (#15347).** Gdy dostawca ma narzędzie do pobierania kwot, ale nie zwraca niczego czytelnego (nieudane pobranie, brak danych uwierzytelniających, użycie tylko komunikatów lub zniekształcona migawka bez analizowalnego `windows` i skończonego `percentUsed`, w tym `percentUsed: null`), kandydat uzyskuje wynik `0` na osi `quota`, a jego końcowy wynik jest mnożony przez `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5, `autoStrategy.ts`), ten sam wzorzec kary miękkiej, co kara za stan połączenia. Nieudany odczyt użycia świadczy o telemetrii, a nie o dostawcy, dlatego plasuje się znacznie poniżej jakiegokolwiek rzeczywistego odczytu, w tym potwierdzonego w 100%-used, ale nigdy nie jest blokowany na stałe ani eksmitowany. Dostawca bez limitu zgłasza `unlimited: true` i ocenia jako pełny limit; dostawca bez zarejestrowanego modułu pobierania przydziałów nie ma żadnego źródła telemetrii i zachowuje wartość domyślną `100`.

**Suma:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` zgodnie z deklaracją w `DEFAULT_WEIGHTS`; wagi skonfigurowane przez użytkownika są renormalizowane do rozkładu przez `normalizeScoringWeights()` przed punktacją.

## Pakiety trybów

6 predefiniowanych profili wagowych w `open-sse/services/autoCombo/modePacks.ts`. Każdy pakiet zastępuje domyślne wagi, aby ukierunkować wybór na jeden cel. Każdy pakiet już sumuje się do `1.0` (`0.9999` wydrukowane z czterema miejscami po przecinku), więc `normalizeScoringWeights()` nie ma nic sensownego do poprawienia, gdy pakiet jest aktywny — poniższe wartości są, w zaokrągleniu, tymi, które stosuje punktujący.

| Czynnik               | wysyłka szybko | oszczędny  | jakość na pierwszym miejscu | przyjazny w trybie offline | przede wszystkim niezawodność | tryb chaosu |
| :-------------------- | :------------- | :--------- | :-------------------------- | :------------------------- | :---------------------------- | :---------- |
| `quota`               | 0.1133         | 0.1133     | 0.0752                      | **0.3324**                 | 0.1133                        | 0.0376      |
| `health`              | 0.2667         | 0.1810     | 0.1714                      | 0.2667                     | **0.3524**                    | **0.4000**  |
| `costInv`             | 0.0276         | **0.3324** | 0.0276                      | 0.0752                     | 0.0181                        | 0.0140      |
| `latencyInv`          | **0.3048**     | 0.0476     | 0.0476                      | 0.0476                     | 0.0476                        | 0.0186      |
| `taskFit`             | 0.0952         | 0.0952     | **0.3524**                  | 0.0000                     | 0.0952                        | 0.1905      |
| `stability`           | 0.0000         | 0.0476     | 0.1429                      | 0.0952                     | 0.1905                        | 0.1714      |
| `tierPriority`        | 0.0376         | 0.0376     | 0.0276                      | 0.0376                     | 0.0276                        | 0.0040      |
| `tierAffinity`        | 0.0000         | 0.0000     | 0.0000                      | 0.0000                     | 0.0000                        | 0.0000      |
| `specificityMatch`    | 0.0000         | 0.0000     | 0.0000                      | 0.0000                     | 0.0000                        | 0.0000      |
| `contextAffinity`     | 0.0095         | 0.0000     | 0.0000                      | 0.0000                     | 0.0000                        | 0.0186      |
| `sessionAvailability` | 0.0476         | 0.0476     | 0.0476                      | 0.0476                     | 0.0476                        | 0.0476      |
| `resetWindowAffinity` | 0.0000         | 0.0000     | 0.0000                      | 0.0000                     | 0.0000                        | 0.0000      |
| `connectionDensity`   | 0.0476         | 0.0476     | 0.0476                      | 0.0476                     | 0.0476                        | 0.0476      |
| `quality`             | 0.02           | 0.02       | **0.03**                    | 0.02                       | 0.02                          | 0.02        |
| `reliability`         | 0.03           | 0.03       | 0.03                        | 0.03                       | **0.04**                      | 0.03        |

Uwagi:

- **Pakiety zawierają `quality` i `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) i zastąp hurtową mapę wag (`weights = pack`, a nie scalanie). `DEFAULT_WEIGHTS` niesie `quality 0.03 / reliability 0`; wybranie `balanced`/`default` powoduje zachowanie tych ustawień domyślnych, wybranie pakietu wykorzystuje powyższe wartości pakietu. Na zimnej puli (jeszcze żadnych obserwacji, więc `quality 0.5` i `reliability 1`) te dwa czynniki dodają `+0.04` pod ogólnym pakietem (`0.03 + 0.01`), `+0.045` pod `quality-first` i `+0.05` pod `reliability-first`.
- `tierAffinity`, `specificityMatch` i `resetWindowAffinity` są wyraźnie `0` w każdym pakiecie.
- Najważniejsze cechy każdego pakietu w skrócie:
  - **wysyłka szybko** → latencyInv 0.3048 + health 0.2667 (małe opóźnienia, zdrowe połączenia)
  - **oszczędny** → costInv 0,3324 (wygrana najtańszych tokenów)
  - **jakość na pierwszym miejscu** → taskFit 0,3524 + stabilność 0,1429 + jakość 0,03, najwyższa ze wszystkich paczek (najlepszy model do zadania, spójny)
  - **przyjazny w trybie offline** → quota 0,3324 + health 0,2667 (maksymalny zapas niezależnie od speed/cost)
  - **przede wszystkim niezawodność** → zdrowie 0,3524 + stabilność 0,1905 + niezawodność 0,04, najwyższa ze wszystkich paczek (najmniej niespodzianek)
  - **tryb chaosu** → health 0,4000 + taskFit 0,1905 (pakiet ciężarów `auto/chaos` przydziela członkom panelu; równoległe rozłożenie nie odczytuje tych wag i nie jest to profil wtrysku błędów, patrz [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kontrola na żądanie (nagłówki) — #6023 / #6024 / #6025 / #3470

Kombinacją `auto` można sterować** na żądanie** poprzez trzy nagłówki, bez mutowania zapisanej konfiguracji combo. Mają one zastosowanie wyłącznie do strategii `auto` i tylko do żądania, które je niesie; Zapisane przez kombinację `modePack`/`budgetCap`/`budgetFallback` są używane, gdy nie ma nagłówka.

| Chodnikowiec                  | Akceptuje                                                                                                                                                                                               | Efekt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | wstępnie ustawiony alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) lub surowa nazwa pakietu (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Zastępuje wagi punktacji dla tego żądania. `balanced`/`default` wymusza domyślne wagi (bez paczki). Nieznane wartości są ignorowane (konfiguracja zostaje zachowana).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `X-OmniRoute-Budget`          | liczba dodatnia (max USD na żądanie)                                                                                                                                                                    | Twardy pułap kosztów: kandydaci, których szacowany koszt przekracza ten próg, są filtrowani przed selekcją. Co się stanie, kiedy** każdy** kandydat przekracza go, jest kontrolowany przez `X-OmniRoute-Budget-Fallback` poniżej.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (domyślnie, aliasy: `cheapest-viable`, `soft`) lub `strict` (aliasy: `block`, `hard`)                                                                                                        | `cheapest`: powraca do najtańszego na świecie kandydata, mimo że nadal przekracza limit (zachowanie starsze). `strict`: odmawia wyboru — żądanie kończy się szybko niepowodzeniem w przypadku `HTTP 402` zamiast cichego nadmiernego wydatkowania. Nieznane wartości są ignorowane.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `X-OmniRoute-Effort`          | `auto` (inne wartości zastrzeżone)                                                                                                                                                                      | W przypadku celów związanych z zakończeniem czatu OpenAI brama przekształca `auto` na `low`, `medium` lub `high` na podstawie ostatniej wiadomości użytkownika, długości kontekstu i wyników narzędzi sprzed bieżącej tury. Ignoruje zdarzenia po ostatniej wiadomości użytkownika, aby utrzymać stabilność wysiłku w pętli narzędzia. Jawne kontrolki klienta mają pierwszeństwo. Obiekt `reasoning` zawierający tylko wartość logiczną `exclude` kontroluje widoczność, więc każdy cel kombinacji może nadal zastosować swój wysiłek. Brama zachowuje `exclude` i dodaje `reasoning.effort` do celów, które akceptują ten obiekt. Nagłówek nie ma wpływu na cele Claude ani Gemini (patrz `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Na przykład w przypadku `reasoning: {"exclude": true}` zarówno `-medium` podstawowy, jak i rezerwowy `-xhigh` wymagają ukrytego rozumowania, ale wymagają różnych poziomów wysiłku. Wysłanie `reasoning: {"exclude": true, "effort": "low"}` utrzymuje `low` przy obu próbach. Sama flaga widoczności nigdy nie włącza żądania do wysiłku adaptacyjnego. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Rozdzielczość jest czystą funkcją (`open-sse/services/autoCombo/requestControls.ts`); rozwiązane wartości zasilają istniejące wejścia `config.modePack` / `config.budgetCap` / `config.budgetFallback` silnika. Przechowywany zestaw `config.budgetFallback` („ścisły” | „najtańszy”) ustala trwałą politykę; nagłówek zastępuje go w przypadku pojedynczego żądania.

W przypadku miękkiego budżetu ten sam zestaw kwalifikujących się modeli jest używany do początkowego wyboru i ponownych prób, niezależnie od strategii routera. Jeśli chociaż jeden model pasuje, nieudana próba nie skutkuje modelami, których szacunkowy koszt przekracza górny pułap. Jeśli żaden z początkowych kandydatów nie pasuje, w początkowej kolejności ponawiania prób pozostają jedynie modele o najniższym oszacowaniu. W przeciwnym razie kwalifikujące się odzyskiwanie w ramach tej samej rodziny może nadal korzystać z rodzeństwa, które nie jest wymienione w zestawie, ale tylko ze znanym oszacowaniem w ramach pułapu (lub nie wyższym niż najniższe oszacowanie, jeśli ma zastosowanie miękka rezerwa). Przy ścisłym budżecie odzyskiwanie musi mieć również znane szacunki w granicach pułapu.

## Wszystkie strategie routingu

Obsługuje silnik combo OmniRoute** 22 strategie routingu** (zadeklarowane w `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Sam silnik Auto Combo jest objęty strategią `auto` ; pozostałe są dostępne dla trwałych kombinacji.

| Strategia           | Opis                                                                                                                                                                                                                                                                                                                                                                                                            |
| :------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Lista uporządkowana pierwszego celu z wyraźnym priorytetem                                                                                                                                                                                                                                                                                                                                                      |
| `weighted`          | Proporcjonalne losowanie na żądanie według wagi docelowej; pozostałe cele stają się celami rezerwowymi (patrz poniżej)                                                                                                                                                                                                                                                                                          |
| `round-robin`       | Przełączaj cele po kolei, w lepkich partiach (domyślnie 3 sukcesy na cel; patrz poniżej)                                                                                                                                                                                                                                                                                                                        |
| `context-relay`     | Kolejność priorytetów plus podsumowanie przekazania, gdy rozmowa zostanie przeniesiona na inne konto                                                                                                                                                                                                                                                                                                            |
| `fill-first`        | Wypełnij limit każdego celu przed przejściem do następnego                                                                                                                                                                                                                                                                                                                                                      |
| `p2c`               | Wypróbuj dwa cele i wybierz zdrowszy i szybszy                                                                                                                                                                                                                                                                                                                                                                  |
| `random`            | Na życzenie świeże tasowanie Fisher-Yates; kolejne żądania mogą rozpoczynać się od tego samego celu                                                                                                                                                                                                                                                                                                             |
| `least-used`        | Wybierz cel z najmniejszą liczbą zarejestrowanych żądań w tej kombinacji (na konto modelu + )                                                                                                                                                                                                                                                                                                                   |
| `cost-optimized`    | Wypróbuj najpierw najniższą cenę tokena wejściowego katalogu; nieznane ceny idą na końcu (nie jest to ostateczny koszt żądania)                                                                                                                                                                                                                                                                                 |
| `reset-aware` ⭐    | Oceń pozostałą sesję i tygodniowy limit oraz pilność resetowania; bliskie remisy obracają się                                                                                                                                                                                                                                                                                                                   |
| `reset-window`      | Preferuj cele, których okno przydziału resetuje się najszybciej                                                                                                                                                                                                                                                                                                                                                 |
| `expiry-first`      | Wydaj konto, którego limit w przeciwnym razie wygasłby, niewykorzystane w pierwszej kolejności — w pierwszej kolejności trafiają najwyższe pozostałości z najbliższym terminem resetowania                                                                                                                                                                                                                      |
| `headroom`          | Wybierz cel z największym pozostałym zapasem przydziału                                                                                                                                                                                                                                                                                                                                                         |
| `quota-weighted`    | Rozdzielaj żądania według dostępności przydziału i obciążenia w locie; zachować powinowactwo sesji                                                                                                                                                                                                                                                                                                              |
| `strict-random`     | Tasowana talia na kombinację: każdy cel jest używany raz przed przetasowaniem; ostatni cykl nigdy nie rozpoczyna następnego                                                                                                                                                                                                                                                                                     |
| `auto`              | Użyj punktacji Auto Combo (16-czynnikowa) —** zalecony**                                                                                                                                                                                                                                                                                                                                                        |
| `lkgp`              | Ostatnia znana dobra ścieżka (przypina do ostatniego skutecznego dostawcy, a następnie powraca do reguł)                                                                                                                                                                                                                                                                                                        |
| `context-optimized` | Wypróbuj najpierw największe znane okno kontekstowe (rozwiązane limity możliwości modelu)                                                                                                                                                                                                                                                                                                                       |
| `cache-optimized`   | Preferuj kwalifikujące się połączenie, które prawdopodobnie będzie przechowywać przedrostek zachęty w pamięci podręcznej (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                              |
| `fusion` 🧬         | Rozejrzyj się równolegle do panelu modeli, a następnie zsyntetyzuj jedną odpowiedź za pośrednictwem sędziego (patrz poniżej)                                                                                                                                                                                                                                                                                    |
| `pipeline`          | Uruchamiaj cele sekwencyjnie, łącząc dane wyjściowe każdego kroku z danymi wejściowymi następnego kroku; zwracana jest tylko ostateczna odpowiedź (#6396)                                                                                                                                                                                                                                                       |
| `jev`               | Lista preferencji oceniana przez użytkowników; Jev przyznaje, które wpisy dotyczą tego żądania. Zwycięzca pierwszy, reszta zachowa Twoje zamówienie. Płatny: wywoływany tylko wtedy, gdy `COMBO_JEV_STRATEGY_ENABLED` jest włączona (domyślnie wyłączona); każde wywołanie wysyła ograniczony fragment, zapytanie lub stronę URL do api.typesafe.ai. Wraca do Twojego zamówienia, gdy jest niedostępne (#15276) |

⭐ = Nowość w wersji 3.8.0 · 🧬 = Nowość w wersji 3.8.36

Strategia `jev` wykonuje płatne połączenia TypeSafe tylko wtedy, gdy włączone jest `COMBO_JEV_STRATEGY_ENABLED`. Sam przechowywany klucz TypeSafe tego nie umożliwia. Gdy flaga jest wyłączona, kombinacja utrzymuje kolejność operatora bez wykonywania tego wywołania (`open-sse/services/combo/jevAsk.ts`). Kiedy OmniRoute nie znajdzie żadnego tekstu użytkownika do wysłania, kombinacja również utrzymuje tę kolejność bez wywoływania. Odczytuje tylko `messages`, `input` i `prompt`, więc obejmuje to zmianę rankingu, żądanie osadzenia, którego `input` jest listą, obraz w rozmowie bez tekstu oraz wyszukiwanie lub pobieranie strony w kombinacji, która wybrała `jev` tylko do czatu.

Kombinacja może również wybrać `jev` dla swojej trasy `search` lub `web-fetch`. Ta trasa wysyła zapytanie lub stronę URL do api.typesafe.ai, nigdy wyniki ani tekst strony. URL nie zawiera informacji o użytkowniku, fragmentu i parametrów zapytania, które nie znajdują się na liście dozwolonych w `open-sse/services/combo/jevWebCapabilities.ts`; jego ścieżka jest wysyłana taką, jaka jest. Dostawca wybrany przez Jev'a uruchamia się jako pierwszy, a każdy inny cel pozostaje w Twoim zamówieniu jako rezerwowy.

### Kolejność priorytetowa i zgodność żądań

`priority` zaczyna się od kolejności zapisanej w zestawie. To jest punkt odniesienia, a nie obietnica, że przy każdym żądaniu zostanie podjęta próba wykonania pierwszego skonfigurowanego celu.

Na przykład krótkie żądanie może zachować zapisane zamówienie, natomiast długie żądanie może najpierw wypróbować model o niższej randze. Jeśli szacuje się, że żądanie przekracza znany limit kontekstu celu i pozostaje wielu kandydatów, filtr zgodności może promować cele, które wydają się pasować. Szacunek może obejmować zarówno wkład, jak i żądany budżet wyjściowy. Promowane cele zachowują zapisaną kolejność, a cele z za małym lub nieznanym oknem kontekstowym podążają za nimi, również w zapisanej kolejności. Niewymiarowe lub nieznane okno kontekstowe samo w sobie nie stanowi twardego wykluczenia. W jednym przypadku nadal zmienia się kolejność elementów docelowych dopasowania: gdy oszacowanie przekracza wartość ręcznego nadpisania kontekstu, ale nie jest większa niż pięciokrotność, w pierwszej kolejności idą elementy dopasowania z zapisanym zastąpieniem, następnie elementy docelowe dopasowywania ręcznego, a następnie elementy docelowe dopasowania, których limit pochodzi tylko z katalogu. Zapisane zastąpienie może pochodzić z automatycznego wykrywania modelu, jak również z edycji operatora.

Opcja kombi `demoteZeroOutputHeadroom`, domyślnie wyłączona, pozwala żądanym wynikom również zmienić kolejność. Po włączeniu tej opcji, gdy żądanie wymaga uzasadnienia, a znany pułap wyników rozumującego celu jest równy `max_tokens`, przed nim wypróbowywane są późniejsze cele ze znanym większym pułapem, ponieważ rozumowanie może wykorzystać cały budżet przed rozpoczęciem odpowiedzi. Włącz go w zaawansowanych ustawieniach zestawu („Najpierw wypróbuj modele z większą mocą wyjściową”) lub ustaw go w `config` zestawu. Kombinacja globalna jest domyślna, a dostawca zastępuje ją i odrzuca.

Opcja zmienia jedynie kolejność. Nigdy nie podnosi `max_tokens` klienta, więc sam wysyła tę samą wartość do celu z większym pułapem (`open-sse/services/reasoningTokenBuffer.ts`). Większy sufit stosuje się w dwóch przypadkach:

- Żądanie w formacie OpenAI trafia do obiektu docelowego w formacie Claude z budżetem na myślenie numeryczne. Tłumacz dodaje ten budżet do `max_tokens` aż do pułapu celu (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` jest ustawione powyżej żądanej wartości. OmniRoute następnie podnosi `max_tokens` na tę podłogę, aż do sufitu celu.

Pięć rzeczy ogranicza zmianę:

- Cel ustawiony na awans tylko w przypadku wyczerpania limitu pozostaje na swoim miejscu i żaden późniejszy cel nie może go wyprzedzić.
- W kombinacji `weighted` cel, którego krok ma wagę `0` nigdy nie porusza się do przodu. Pozostaje rozwiązaniem awaryjnym.
- Cel z nieznanym oknem kontekstowym nigdy nie przechodzi obok okna, o którym wiadomo, że pasuje.
- Żaden cel nie przemieszcza się z jednej grupy kontekstowej do drugiej. Kiedy szacuje się, że żądanie przekracza znany limit kontekstu celu, pasujące cele z przechowywanym zastąpieniem kontekstu tworzą grupę, która wyprzedza obiekty korzystające wyłącznie z katalogu, nawet jeśli nie ma już miejsca na dane wyjściowe. `priority` i `auto` dzielą grupy tylko wtedy, gdy oszacowanie przekracza ręczne nadpisanie kontekstu, ale nie więcej niż pięciokrotność (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` utrzymuje zapisaną kolejność.

Opcja nie ma wpływu na kombinacje `round-robin`, `jev`, `fusion` i `pipeline`. Nie zmienia także kolejności wpisów kombinacji, która uruchamia zagnieżdżoną kombinację z `nestedComboMode: "execute"`; zagnieżdżona kombinacja ma własne ustawienia. W strategiach takich jak `cost-optimized`, `least-used` i `random` powinowactwo pamięci podręcznej podpowiedzi działa później i może ponownie zmienić kolejność celów. W `context-relay` dzieje się to tylko wtedy, gdy klient wysyła `prompt_cache_key`, na najwyższym poziomie lub w `metadata` (`open-sse/services/combo/targetResolution.ts`).

Oddzielnie, jeśli włączona jest funkcja `evalRouting`, odpowiednie wyniki ostatniej oceny mogą zmienić kolejność elementów docelowych przed uruchomieniem filtra zgodności.

Badając zmianę kolejności, porównaj cele docelowe dla rzeczywistego żądania z zapisaną listą. Sprawdź routing oparty na eval, a także okna kontekstowe i przesłonięcia obiektów docelowych. Dziennik `Trying model N/M` podaje pozycję w kolejności prób żądania, a nie skonfigurowaną szczelinę. Narzędzie MCP `omniroute_simulate_route` zgłasza drzewo awaryjne ze skonfigurowanej listy. Akceptuje szacunkowy token do obliczenia kosztów, a nie treść żądania i nie uruchamia filtra zgodności żądań na żywo. Krótka sonda lub symulacja mogą zatem pokazać inną kolejność niż długie żądanie.

### semantyka `weighted`

`weighted` jest** proporcjonalne losowanie na żądanie** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), a nie korektor:

- Każda prośba przyciąga** jeden** krok z prawdopodobieństwem `weight / totalWeight`; pozostałe kroki są uporządkowane według malejącej wagi jako łańcuch awaryjny dla tego żądania.
- Krok, którego waga wynosi `0` (lub brak), to** nigdy nie narysowany** podczas gdy każdy inny krok ma wagę > 0 — może on służyć jedynie jako rezerwowy, gdy narysowany krok zakończy się niepowodzeniem. Tylko kiedy** Wszystko** wagi wynoszą 0, czy selekcja staje się jednolita.
- Kroki, których cele są niedostępne, dostawca —, wyłącznik `OPEN`, czas odnowienia połączenia, blokada modelu — są usuwane z losowania, zanim to nastąpi (`open-sse/services/combo/targetResolution.ts`), więc pojedynczy zdrowy krok może tymczasowo wygrać każde żądanie.
- `stickyWeightedLimit` (konfiguracja combo, domyślnie `1` = wyłączone) przypina narysowany krok dla określonej liczby kolejnych sukcesów przed ponownym narysowaniem.

Aby uzyskać ścisłą rotację, użyj `round-robin`; równe wagi na `weighted` dają statystyczne — a nie ścisłe saldo —.

### Tryb potokowy agenta

Kombinacja `pipeline` z co najmniej dwoma modelami może zdecydować się na routing planner/executor za pomocą `config.agenticOrchestration.enabled`. Pierwszy cel jest właścicielem planowania i ostatecznych odpowiedzi; drugi cel emituje wywołania narzędzi natywnych dla klienta. OmniRoute wykrywa kontynuacje wyników narzędzia z protokołu żądania, pyta planistę, czy potrzebna jest kolejna runda narzędzia i dynamicznie sprawia, że wykonawca lub planista staje się ostatnim krokiem skierowanym do klienta.

Opcjonalnie `config.agenticOrchestration.contextCompaction` stosuje oddzielny budżet ładunku przed wysłaniem każdego planisty lub wykonawcy. Włącz to jawnie:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Są to serializowane budżety znaków JSON wybrane przez operatora, a nie okna kontekstowe tokenów lub gwarantowane limity nadrzędne. Dokładny model IDs zastępuje wartość domyślną. Powyżej progu zagęszczanie usuwa identyczne definicje narzędzi, przycina ponadwymiarowe dowody narzędzi za pomocą podsumowania i usuwa stare kompletne grupy historii w kierunku docelowego współczynnika. Zachowuje instrukcje system/developer, najnowsze żądanie użytkownika, ostatnią rundę narzędzia, w tym równoległe calls/results i wiodącą instrukcję routingu Gemini. Instrukcje najwyższego poziomu i ustawienia narzędzi zostają zachowane. Znacznik pominięcia rejestruje usuniętą historię; jest to przycinanie deterministyczne, a nie podsumowanie semantyczne. Jeśli przypięty kontekst nadal przekracza budżet, żądanie zwróci 413 przed skontaktowaniem się z modelem. Przy wyłączonym zagęszczaniu lub poniżej progu żądanie przechodzi bez zmian.

W przypadku kontynuacji wyników narzędzia, OmniRoute zatrzymuje również wykonywanie, gdy dwie kolejne ukończone rundy powtarzają to samo wywołanie narzędzia z niezmienionymi wynikami lub gdy każdy wyraźnie zaznaczony wynik w dwóch kolejnych rundach zakończył się niepowodzeniem. Zmienione wyniki umożliwiają powtarzanie połączeń (na przykład odpytywanie). Strażnik resetuje się na nowe żądanie użytkownika, grupuje połączenia równoległe w jedną rundę i obsługuje Anthropic, zakończenia czatu, odpowiedzi i historie Gemini. Planista otrzymuje powód i jest właścicielem ostatecznej odpowiedzi, nawet jeśli poprosi o kolejną rundę narzędzi.

Dodatkowe modele po drugim celu są zamawiane jako kopie zapasowe wykonawców. Nieudana odpowiedź HTTP lub wyjątek transportu przechodzi do następnego modułu wykonującego, niosąc tę samą decyzję planisty i natywne narzędzia, ale własny krok tego modułu wykonującego wyświetla monit i rozwiązuje połączenie. Pierwsza pomyślna odpowiedź jest zwracana bez zmian, łącznie z przesyłaniem strumieniowym SSE ; W tym miejscu nie można ponowić próby niepowodzenia po pomyślnym rozpoczęciu transmisji. Jeśli wszystkie moduły wykonujące zawiodą, zwracany jest ostatni błąd. Klient przerywa, zatrzymuje wysyłkę.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Executor może emitować wiele niezależnych wywołań w jednej odpowiedzi. Wywołania zależne są obsługiwane w późniejszych turach wyników narzędzia klienta, a planista przegląda każdy wynik. `maxToolRounds` domyślnie przyjmuje `8` i akceptuje `1`–`32`; po osiągnięciu tego celu planista musi przedstawić najlepszą dostępną ostateczną odpowiedź. Decyzje wewnętrznego planisty są buforowane, a wybrana odpowiedź skierowana do klienta zachowuje oryginalne preferencje dotyczące przesyłania strumieniowego.

### `round-robin` Sticky Batch i rozszerzenie konta

Działanie okrężne jest wykonywane wsadowo, a nie jedno żądanie na krok:

- `stickyRoundRobinLimit` (konfiguracja combo, następnie `comboStickyRoundRobinLimit`, następnie `settings.stickyRoundRobinLimit`, domyślnie** 3** ) utrzymuje ten sam cel przez określoną liczbę kolejnych sukcesów przed rotacją. Ustaw zastąpienie kombinacji na `1`, aby uzyskać rotację jednym żądaniem. Edytor combo pokazuje wartość efektywną oraz warstwę, z której pochodzi.
- `connectionAwareExpansion` (konfiguracja combo, następnie ustawienia, default** FAŁSZ** ) rozszerza każdy krok na poziomie dostawcy na cele dla poszczególnych kont przed rotacją. Strategie grupy B (priorytetowe, ważone, okrężne, losowe, p2c, najrzadziej używane, zoptymalizowane pod względem kosztów, lkgp, pierwsze wypełnienie, ściśle losowe, zoptymalizowane kontekstowo, zoptymalizowane pod kątem pamięci podręcznej, przekaźnik kontekstowy, fusion, potok, jev) zachowują widok na poziomie dostawcy, dopóki ta opcja nie zostanie włączona. Edytor kombinacji udostępnia opcję dziedziczenia / włączania / wyłączania; inherit używa globalnej wartości domyślnej (wyłączone).
- Routing lokalny pamięci podręcznej podpowiedzi (`promptCacheAffinityEnabled`, default** PRAWDA** ) zmienia kolejność przypiętych połączeń, dzięki czemu pasujące klucze pamięci podręcznej pozostają na jednym koncie. Ma pierwszeństwo przed rotacją okrężną i rotacją ważoną w ramach przypiętych kroków dla poszczególnych kont. Wyłącz tę opcję w Ustawieniach domyślnych → Combo, jeśli potrzebujesz ścisłej rotacji. Nie ma możliwości zastąpienia poszczególnych kombinacji.

Preferuj rotację wielu kont w jednym modelu** jeden krok konta dynamicznego** (puste `connectionId`, cała pula) z lepkim limitem `1`, a nie trzema przypiętymi `connectionId` s. Przypięte kroki i powinowactwo spadają na to samo konto, nawet gdy licznik RR rośnie.

### Uzasadnione wstrzymanie (opcja)

Domyślnie kombinacja zatwierdza cel przesyłania strumieniowego w momencie, gdy jej pierwsze zdarzenie ma uzasadnienie. Cel, który zastanawia się przez chwilę, a następnie zostaje odcięty, już zatwierdził strumień, więc kombinacja nie może zostać całkowicie przełączona awaryjnie. Wstrzymanie zamyka tę lukę dla kombinacji, które o to proszą:

- Potrzebuje flagi funkcji `COMBO_REASONING_HOLDBACK_ENABLED` (domyślnie** wyłączony** ) i `retainReasoningBeforeAnswer: true` w kombinacjach** własny** konfiguracja Ustawienia domyślne → Combo nigdy tego nie przyznają.
- Zakres: przesyłane strumieniowo żądanie zakończenia czatu z jednym wyborem, z historią w postaci zwykłego tekstu (bez narzędzi, wyników narzędzi i multimediów), bez powiązanej sesji lub przypiętego modelu i wysyłania sekwencyjnego (bez zabezpieczenia, bez chronionego celu priorytetowego). Wszystko inne utrzymuje dzisiejsze zachowanie. Działa wewnątrz pierwszej bramki wyjściowej dla każdego celu, więc potrzebuje również limitu czasu dla każdego celu powyżej `0`: przy wyłączonym limitze czasu wstrzymanie nie jest stosowane (strumienie rozumowania jak zwykle), a biegacz rejestruje ostrzeżenie, które podaje nazwę celu.
- Podczas gdy cel wysyła jedynie uzasadnienie, zdarzenia związane z rolą lub komentarze, strumień jest wstrzymywany. Pierwszy token odpowiedzi, wywołanie narzędzia, odmowa, powód zakończenia lub nierozpoznana ramka powodują jego zatwierdzenie, a każdy przechowywany bajt dociera do klienta raz, w odpowiedniej kolejności. Najwyżej** 64 KiB** zostanie utrzymany, a pozostały budżet pierwszego produktu docelowego nadal obowiązuje.
- Jeśli cel zostanie odcięty, przekroczy limit czasu podczas rozumowania, kombinacja przejdzie do następnego celu. To samo dzieje się, gdy tura zamyka się na limicie wyjściowym (`finish_reason` `length` lub surowy `max_tokens`) tylko po rozumowaniu: nic z tego celu nie dociera do klienta, a gdy żaden późniejszy cel nie odpowie, kombinacja zwraca zagregowany błąd `502`. Tylko przerwa lub przekroczenie limitu czasu pozostawia wersję roboczą; przepełnienie, a limit wyjściowy nigdy nie jest przesyłany dalej. Wersja robocza jest przekazywana tylko do miejsca docelowego, którego dostawca jest wymieniony w `reasoningCheckpointProviders` kombinacji, cytowany jako niezaufane dane JSON w wiodącym komunikacie systemowym ze zredagowanymi ciągami znaków w kształcie poświadczeń. Cel, którego nie ma na liście, lub żądanie, które mogłoby wywołać narzędzia, otrzymuje oryginalną treść. Podpisane, zaszyfrowane lub ukryte uzasadnienie nigdy nie jest częścią wersji roboczej.
- Wersja robocza jest przechowywana w pamięci wyłącznie na żądanie. Nigdy nie jest rejestrowany, a wysyłka, która go przekazuje, jest obsługiwana jak żądanie braku dziennika: brak dziennika połączeń, przechwytywania potoku lub zatrzymywania ładunku żądania nie powoduje zatrzymania treści, która go przenosi (liczniki użycia i wyniki są nadal rejestrowane).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Wznawianie wyciętego strumienia (opcja)

Powyższe wstrzymanie obsługuje cięcie podczas rozumowania. Cięcie po tym, jak część odpowiedzi dotrze do klienta, to inny przypadek: kombinacja może ją wznowić od następnego celu.

- Potrzebuje flagi funkcji `COMBO_STREAM_CHECKPOINT_ENABLED` (domyślnie** wyłączony** ), `resumeStreamFromCheckpoint: true` w kombinacjach** własny** config i niepusty `reasoningCheckpointProviders`; przejąć może jedynie późniejszy cel wymienionego dostawcy. Nie potrzebuje `retainReasoningBeforeAnswer`.
- Zakres jest taki sam jak w przypadku wstrzymania (przesyłanie strumieniowe, ukończenie czatu z jednym wyborem, historia w postaci zwykłego tekstu, brak sesji powiązanej lub przypięty model, wysyłanie sekwencyjne).
- Jedna wymiana na cięcie, dozwolona przez normalne bramy, przy użyciu jednego gniazda `maxGlobalAttempts`. Musi odzwierciedlać dokładną kotwicę z dostarczonego tekstu; klient otrzymuje wtedy tylko to, co następuje. Bez pasującej kotwicy lub w przypadku jakiejkolwiek awarii klient zachowuje swój prefiks i otrzymuje pierwotną awarię.

Szczegóły, ograniczenia i pierwszeństwo przed kontynuacją tego samego celu: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Strategia Fusion

`fusion` to jedyna strategia, która **nie** wybiera pojedynczego celu. Rozsyła prompt
równolegle do **każdego modelu w panelu**, a następnie konfigurowalny **model oceniający** syntetyzuje
jedną końcową odpowiedź ze wszystkich odpowiedzi panelu. Przeniesiona z nadrzędnego projektu `decolua/9router`
(projekt Fusion firmy OpenRouter); implementacja znajduje się w `open-sse/services/fusion.ts`.

Jak to działa:

0. **Pominięcie panelu dla żądań z narzędziami** — żądanie zawierające niepustą tablicę `tools`, w którym
   `tool_choice` nie jest jawnie ustawione na `"none"`, całkowicie pomija panel: jest kierowane bezpośrednio do
   pojedynczego modelu (skonfigurowanego modelu oceniającego lub `panel[0]`), a `tools`/`tool_choice`
   są przekazywane bez zmian. Członkowie panelu nie mają dostępu do narzędzi, a dyrektywa
   syntezy modelu oceniającego zniechęca do generowania wywołań narzędzi, dzięki czemu klienty agentowe/wywołujące narzędzia
   otrzymują rzeczywistą decyzję o wywołaniu narzędzia zamiast zsyntetyzowanej prozy (#6771).
1. **Równoległe rozsyłanie** (wyłącznie dla żądań bez narzędzi) — prompt jest wysyłany jednocześnie do każdego modelu
   w panelu, z wymuszonym trybem bez strumieniowania i usuniętymi narzędziami (model oceniający potrzebuje kompletnej
   odpowiedzi tekstowej do przeprowadzenia syntezy).
2. **Zbieranie z kworum i okresem karencji** — gdy tylko nadejdzie `minPanel` odpowiedzi, uruchamiany jest krótki
   licznik czasu karencji dla pozostałych modeli, po czym synteza jest przeprowadzana na podstawie wszystkich zebranych odpowiedzi.
   Ogranicza to wpływ najwolniejszego modelu na całkowity czas wykonania, który dodatkowo ogranicza sztywny limit czasu.
3. **Synteza przez model oceniający** — odpowiedzi panelu są anonimizowane (`Source 1`, `Source 2`, … — dzięki czemu
   model oceniający bierze pod uwagę treść, a nie markę modelu) i przekazywane modelowi oceniającemu, który analizuje
   zgodność / sprzeczności / częściowe pokrycie / unikatowe spostrzeżenia / pominięte aspekty, a następnie
   tworzy **jedną** autorytatywną odpowiedź. Wywołanie modelu oceniającego zachowuje pierwotną wartość
   `stream` klienta oraz narzędzia, dzięki czemu strumieniowanie i dalsze użycie narzędzi nadal działają.
4. **Łagodna degradacja** — 0 odpowiedzi panelu → `503`; dokładnie 1 działający model → jego odpowiedź
   jest zwracana bezpośrednio (nie ma czego scalać); panel z jednym modelem odpowiada bezpośrednio.

Członkiem panelu może być również krok `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) odwołujący się
do innego zestawu — jest on rozpatrywany jako **jeden głos panelu działający jak czarna skrzynka** (pełne rekurencyjne przekierowanie do
wskazanego zestawu, a nie równoległe rozesłanie do jego własnych celów), z takim samym zabezpieczeniem przed nadmierną głębokością/cyklami,
jakiego używa każda inna strategia obsługująca `combo-ref` (#6764).

### Konfiguracja

Konfiguracja znajduje się w obiekcie `config` zestawu (bez migracji schematu — wykorzystuje istniejącą
tabelę `combos`):

| Pole                                     | Typ      | Wartość domyślna      | Przeznaczenie                                                                                                       |
| :--------------------------------------- | :------- | :-------------------- | :------------------------------------------------------------------------------------------------------------------ |
| `config.judgeModel`                      | `string` | pierwszy model panelu | Model syntetyzujący końcową odpowiedź                                                                               |
| `config.fusionTuning.minPanel`           | `number` | `2`                   | Liczba pomyślnych odpowiedzi wymagana przed uruchomieniem licznika czasu karencji (ograniczona do `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`                | Czas oczekiwania na spóźnione modele po osiągnięciu kworum                                                          |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`               | Bezwzględny limit zapobiegający zablokowaniu żądania przez jeden zawieszony model                                   |

Wartości domyślne znajdują się w `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Przykład

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Następnie wywołaj go jak dowolny inny zestaw: `{"model":"fusion-panel","messages":[...]}`.

## Wirtualna fabryka auto-combo

Silnik Auto Combo nie wymaga predefiniowanych kombinacji. Zamiast tego `open-sse/services/autoCombo/virtualFactory.ts` buduje kandydatów na bieżąco:

1. Ściąga `getProviderConnections({ isActive: true })` (wszystkie włączone połączenia)
2. Filtruje do tych z prawidłowymi poświadczeniami (klucz API lub niewygasły token OAuth przez `hasUsableOAuthToken()`)
3. Odsyłacze do `getProviderRegistry()` w celu uzyskania informacji o dostępności modelu i cenach +
4. Dla każdej krotki `(provider, model, connection)` buduje `VirtualAutoComboCandidate`
5. Wybiera `connection.defaultModel` (lub pierwszy model rejestru) jako cel wysyłki
6. Ocenia każdego kandydata za pomocą 16-czynnikowego `scorePool()` i pakietu wag wariantu
7. Zwraca wynikową `AutoComboConfig` w pamięci dla `handleComboChat()` — nigdy nie utrwaloną do DB

To oznacza** dodanie nowego dostawcy z włączoną funkcją `auto/*` automatycznie powiększa pulę kandydatów** — nie jest wymagana ręczna edycja kombinacji. Wirtualna kombinacja jest przebudowywana na żądanie, więc nowo dodane lub nowo zdrowe połączenia są natychmiast przechwytywane.

Konstruktor kandydatów ponownie wykorzystuje zdekodowane, zsynchronizowane i niestandardowe wiersze katalogu tylko wtedy, gdy bieżąca wartość SQLite pozostaje niezmieniona. Nie buforuje puli kandydatów, więc zmiany i usunięcia katalogu zostaną odzwierciedlone w następnej kompilacji.

## Samonaprawianie

- **Tymczasowe wykluczenie**: Wynik < 0,2 → wykluczenie na 5 min (progresywne wydłużanie czasu oczekiwania, maks. 30 min)
- **Uwzględnianie wyłącznika obwodu**: OPEN → automatyczne wykluczenie; HALF_OPEN → żądania próbne
- **Tryb incydentu**: >50% w stanie OPEN → wyłączenie eksploracji, maksymalizacja stabilności
- **Odzyskiwanie po okresie wyciszenia**: Po wykluczeniu pierwsze żądanie jest „próbne” i ma skrócony limit czasu

## Eksploracja Bandytów

5% żądań (konfigurowalnych) jest kierowanych do losowych dostawców w celu eksploracji. Wyłączone w trybie incydentalnym.

Rozmowa, która ma już użyteczne konto, nie bierze udziału w losowaniach losowych: ani eksploracja, ani rotacja między bliskimi wynikami nie przesuwa jej, ponieważ ruch kosztuje pamięć podręczną monitów wyższego szczebla. Pozostaje na modelu, na którym został otwarty, nawet jeśli dostępny jest tańszy: przewaga cenowa innego modelu nie liczy się do przeniesienia go, a wyższa cena nadal liczy się w stosunku do tego modelu. Zmienia model, gdy wynik innego kandydata jest co najmniej o 0,1 wyższy bez tej przewagi (na przykład oba zostały zmierzone, a drugi jest znacznie szybszy), gdy jego model przekracza budżet żądania lub gdy jego konto jest wstrzymane, poza limitem lub poza listą kluczy API. Model bez zmierzonego opóźnienia jest oceniany za pomocą założonego; jeśli przyjmie się którąkolwiek stronę tego porównania, drugi model liczy się jako nie szybszy niż używany. Nowe rozmowy nadal mają miejsce, podobnie jak każde żądanie, gdy `disableSessionStickiness` jest włączone. Dotyczy to routerów `rules` i `score`.

## API

Jest** brak dedykowanego punktu końcowego `POST /api/combos/auto`** — Auto-Combo można używać na dwa sposoby:

1. **Konfiguracja zerowa (zalecana):** Wyślij dowolną prośbę o zakończenie czatu za pomocą `model: "auto"` lub `model: "auto/<variant>"`. Wirtualna fabryka buduje kombinację na żądanie — bez trwałości, bez konieczności wywoływania API.

2. **Stała kombinacja z `strategy: "auto"`:** Utwórz zwykłą kombinację poprzez `POST /api/combos` i ustaw `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Używany jest ten sam silnik punktacji; kombinacja jest przechowywana w `combos` i może być ponownie użyta przez ID.

W celu wykrycia `GET /api/combos/auto` wyświetla każdy wariant z rozwiązaną pulą kandydatów plus `context_length` / `max_output_tokens` — MAX w oknach puli kandydatów. Klienci (np. wtyczka opencode) muszą reklamować te wartości zamiast `0`: zerowy kontekst całkowicie wyłącza automatyczne kompresowanie opencode, pozwalając na rozwój sesji do czasu, aż wyczyszczenie historii bramy zniszczy kontekst. MAX można bezpiecznie reklamować, ponieważ filtr wstępny kontekstu automatycznego kombinowania kieruje zbyt duże żądania do kandydatów z dużym oknem.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Strategie automatycznego routera

Trwałe kombinacje `strategy: "auto"` mogą ustawić `config.routerStrategy` (lub starsze `config.auto.routerStrategy`) na jedno z:

- `rules` — domyślna punktacja ważona
- `score` — wybiera najwyższy skonfigurowany wynik ważony. Dokładne powiązania zachowują skonfigurowaną kolejność kandydatów; istniejące próbki `explorationRate` z pełnej puli rankingowej. Rozmowa w toku pozostaje na swoim modelu, chyba że inna uzyska co najmniej 0,1 wyższy wynik, nie licząc niższej ceny.
- `cost` / `eco` — najtańszy zdrowy dostawca
- `latency` / `fast` — najniższe opóźnienie p95 z karą za niezawodność
- `sla-aware` / `sla` — preferuje kandydatów, którzy spełniają wymagania dotyczące opóźnienia p95, współczynnika błędów i opcjonalnego kosztu SLOs
- `lkgp` — najpierw ostatni znany dobry dostawca
- `nadir` — zapytaj [Nadira](https://getnadir.com) o decyzję API jaki model w puli jest potrzebny; opt-in, otwarcie awaryjne na `rules`
- `decision` — zapytaj skonfigurowanego decydenta (TypeSafe System One, twoja własna decyzja URL lub jeden z własnych modeli kombinacji), który model w puli pasuje do żądania; za domyślnie wyłączoną flagą `COMBO_DECISION_ROUTER_ENABLED`, otwarcie awaryjne do `rules`

### Szczegółowe strategie routerów

Silnik auto-combo udostępnia 7 wtyczek**RouterStrategy** implementacje, które można wymieniać za pomocą `config.routerStrategy` (lub starszego `config.auto.routerStrategy`). Każda strategia wybiera jednego dostawcę z puli kandydatów, biorąc pod uwagę `RoutingContext` (typ zadania, wskazówki tool/vision, szacunkowy token, opcjonalna polityka SLA, opcjonalny ostatni znany dobry dostawca).

#### 1. `rules` (domyślnie) — 16-czynnikowa punktacja ważona

Zamyka istniejący silnik punktacji. Filtruje kandydatów na wyłączniki `OPEN`, a następnie uruchamia `scorePool()` z bieżącym typem zadania i `getTaskFitness()`, wybierając dostawcę z najwyższym wynikiem.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Kiedy używać** : Domyślny. Użyj, jeśli chcesz uzyskać zrównoważony kompromis między wszystkimi sygnałami.

**Alias** : `rules` (bez pseudonimu)

---

#### 2. `cost` / `eco` — najtańszy zdrowy dostawca

Sortuje pulę kandydatów według `costPer1MTokens` (rosnąco) i wybiera najtańszego. Najpierw filtruje kandydatów `OPEN`.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Kiedy używać** : Obciążenia wrażliwe na koszty, przetwarzanie wsadowe lub zadania w tle.

**Aliasy** : `cost`, `eco`

---

#### 3. `latency` / `fast` — najniższe opóźnienie p95 z karą za niezawodność

Sortuje według `p95LatencyMs + (errorRate * 1000)`. Kara za błędy powoduje, że niewiarygodni dostawcy zajmują niższą pozycję w rankingu, nawet jeśli ich nominalne opóźnienia są niskie.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Kiedy używać** : Obciążenia wrażliwe na opóźnienia, takie jak czat w czasie rzeczywistym, autouzupełnianie lub interaktywni asystenci kodowania.

**Aliasy** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO zgodność

Ocenia każdego kandydata pod kątem tego, jak dobrze spełnia skonfigurowaną politykę SLO :

| Czynnik           | Waga | Formuła                                                  |
| ----------------- | ---- | -------------------------------------------------------- |
| Wynik opóźnienia  | 35%  | `threshold / max(value, ε)`                              |
| Wynik błędu       | 35%  | `threshold / max(value, ε)`                              |
| Wynik zdrowia     | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)        |
| Ocena kosztów     | 10%  | `threshold / max(value, ε)` lub odwrotnie znormalizowany |
| Ocena stabilności | 5%   | odwrotne znormalizowane opóźnienie stddev                |

Kiedy `hardConstraints: true`, kandydaci są sortowani głównie według** wynik naruszenia** (o ile przekraczają dowolny SLO), a następnie punktację złożoną. W przeciwnym razie jest to po prostu wynik złożony.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA** (ustawione w konfiguracji combo):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Kiedy używać** : Obciążenia produkcyjne ze ścisłymi opóźnieniami, poziomem błędów lub budżetami kosztów.

**Aliasy** : `sla-aware`, `sla`

---

#### 5. `lkgp` — najpierw ostatni znany dobry dostawca

Próbuje** ostatni znany dobry dostawca** (jeśli jest ustawiony), a następnie powraca do strategii `rules`. Przydatne w przypadku trwałości sesji. — ten sam dostawca obsługuje żądania uzupełniające w rozmowie.

Kiedy cena ma największą wagę (pakiet `cost-saver` lub niestandardowe wagi, które robią to samo), ocenia modele tego dostawcy i wybiera najlepszy. Szybkość liczy się tylko wtedy, gdy każdy z tych modeli ma zmierzone opóźnienie. Rozmowa pozostaje w dotychczasowym modelu, chyba że inna wyraźnie zwycięży. W przypadku innych ciężarów wybiera pierwszy model z puli.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Kiedy używać** : Rozmowy wieloetapowe, w przypadku których ten sam dostawca ma obsługiwać kolejne żądania (np. dotyczące buforowania, ciągłości kontekstu lub spójności cen).

**Alias** : `lkgp` (bez pseudonimu)

---

#### 6. `nadir` — szybki wybór modelu poprzez Nadir

Każda powyższa strategia klasyfikuje kandydatów na podstawie własnej telemetrii; żaden z nich nie czyta prośby. `nadir` wysyła ostatnią turę użytkownika plus identyfikatory modeli puli do decyzji [Nadira](https://getnadir.com) API (`POST /v1/bucket`) i wyznacza trasy do modelu wybranego przez Nadira z tego menu (`simple` → najtańszy model, `complex` → ten graniczny). Połączenie obsługujące ten model jest nadal wybierane przez `rules`, więc przydział, stan i koszt decydują o tym, które konto.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` i `OMNIROUTE_NADIR_BASE_URL` są rezerwami env dla dwóch ciągów. `baseUrl` jest potrzebne tylko w przypadku Nadiru hostowanego samodzielnie (tolerowane jest końcowe `/v1` ). Połączenia bez użycia klucza trafiają na anonimowy poziom Nadira, który jest ograniczony stawką za IP. Za pomocą klucza ( [utwórz jeden](https://app.getnadir.com/dashboard/api-keys) ) każda decyzja jest rejestrowana w panelu kontrolnym Nadir i liczy się jako żądanie Nadir: pierwszych 50 miesięcznie jest bezpłatnych, następnie każdy pobiera opłatę za żądanie z salda przedpłaconego ( [aktualna cena](https://getnadir.com/pricing) ). Przy pustym saldzie Nadir odpowiada HTTP 402, linia logu zawiera powód `balance_empty`, a kombinacje tras z `rules` do czasu doładowania. Pełna konfiguracja i weryfikacja: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Co pozostawia pole: tekst ostatniej wiadomości użytkownika (pierwsze 16 tys. znaków), identyfikatory modeli kandydatów i znacznik kanału `source: "omniroute"`. Brak podpowiedzi systemowych, historii, narzędzi i nagłówków.

Zachowanie w przypadku awarii jest typu „fail-open”: przekroczenie limitu czasu (domyślnie 2000 ms), non-2xx, nieosiągalny host, zniekształcona odpowiedź lub wybór spoza puli zostaje rozstrzygnięty w decyzji `rules`, a przyczyna jest poprzedzona `NadirStrategy: fallback (…)`. Po nieudanym wywołaniu strategia pomija sieć na 30 s, więc awaria kosztuje jeden limit czasu na 30 s, a nie jeden na żądanie; po 401, 402 lub 403 (zły klucz lub puste saldo) czeka 5 minut. Zdarzenia routingu zgłaszają `strategy: "nadir"` tylko wtedy, gdy Nadir rzeczywiście dokonał wyboru.

**Kiedy używać** : ruch o różnym stopniu trudności w puli obejmującej poziomy modeli (model mały, średni i frontierowy), gdzie koszt, który chcesz obniżyć, to zawsze granica.

**Alias** : `nadir` (bez pseudonimu)

---

#### 7. `decision` — wtykowy moduł decydujący wybiera model

`decision` pyta A** decydujący** który model w puli pasuje do żądania, następnie zawęża pulę do tego modelu i pozwala `rules` wybrać połączenie (konto, kondycja i koszt nadal wybierają konto). Decyzja jest ustawiana w bloku decyzyjnym kombinacji — `config.decision` gdy pokrętła routera znajdują się na górze `config` (co zapisuje pulpit nawigacyjny) lub `config.auto.decision` obok `config.auto.routerStrategy`:

| `decider`     | Kto odpowiada                                                                                                                   | Wymagania                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), domyślny model `jev-latest`                                  | połączenie `typesafe` lub klucz env            |
| `http`        | Twój własny moduł decyzyjny w `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) lub `"openai-chat"` (zakończenia czatu) | `baseUrl` + `model`; klucz opcjonalny          |
| `combo-model` | jeden z modeli dostawców, powołany w procesie, jak sędzia ds. fuzji                                                             | `model` jako `provider/model` (bez kombinacji) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Pola (sprawdzane przez ścisły schemat przy zapisywaniu i ponownie w momencie żądania):

- `decider` — `systemone`, `http` lub `combo-model`.
- `model` — TypeSafe model, model decyzyjny w URL lub `provider/model` wywołania modelu kombi (do 200 znaków).
- `baseUrl` — tylko `http` : `http(s)` URL do 500 znaków, bez poświadczeń, zapytania lub fragmentu. URL wskazujący na to OmniRoute (pętla zwrotna + `PORT`) jest odrzucany.
- `wire` — tylko `http` : `systemone` (domyślnie) lub `openai-chat`.
- `connectionId` — zapisane połączenie, którego klucz jest używany (tylko wewnątrz dozwolonych połączeń wywołującego klucza API ). Bez tego `systemone` odczytuje połączenie `typesafe` i każdy decydujący o sieci wraca do `OMNIROUTE_DECISION_API_KEY`. Nie ma pola `apiKey` : klucz nigdy nie jest przechowywany w kombinacji.
- `timeoutMs` — liczba całkowita, 100–5000, domyślnie 2000.
- `minConfidence` — 0–1; odpowiedź o niższym poziomie pewności wraca do `rules` (decydent, który zgłasza brak pewności, liczy się jako 0).
- `descriptions` — do 50 wpisów (klucz do 300, tekst do 1000 znaków), kodowanych według identyfikatora modelu lub `provider/model`; nieustawione wpisy otrzymują wygenerowany opis rangi kosztów.

**Flaga.** `COMBO_DECISION_ROUTER_ENABLED` (domyślnie `false`) bramkuje każdego decydenta. Gdy jest wyłączone, kombinacja `decision` nie odczytuje żadnych danych uwierzytelniających, nie wykonuje żadnych połączeń i nie trasuje za pomocą `rules`; dziennik mówi `fallback (disabled)`. Sam przechowywany klucz nigdy go nie włącza. Na kombinacje bez bloku decyzyjnego nie ma to żadnego wpływu.

**Co opuszcza pudełko.** Tylko tekst ostatniej wiadomości użytkownika (do 8000 znaków; chat/Claude `messages` lub Odpowiedzi `input`) oraz menu identyfikatorów modeli wraz z ich opisami. Nigdy monit systemowy, odpowiedzi `instructions`, narzędzia, historia, nagłówki lub dane konta. Połączenia sieciowe przechodzą przez ochronę wychodzącą dostawcy bez ponownych prób, bez przekierowań i z limitem odpowiedzi wynoszącym 64 KB. Wywołanie `combo-model` nie jest przesyłane strumieniowo, nie wymaga narzędzi, `temperature: 0` i ma budżet 256 tokenów; decyzja rozpoczęta w ramach wezwania do podjęcia decyzji zostaje odrzucona.

**Zachowanie niepowodzenia** jest otwarty: każda awaria jest rozstrzygana decyzją `rules`, a przyczyna brzmi: `decision(<decider>): fallback (<reason>)`, z `<reason>` jeden z `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` lub `no_user_text`. Po przekroczeniu limitu czasu, błędzie HTTP lub błędzie sieci punkt końcowy jest pomijany na 30 sekund. Pomyślny wybór odczytuje `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Żaden URL, klucz, monit ani treść nadrzędna nie dociera do dziennika.

Kreator kombinacji wyświetla te pola, gdy strategia routera to `decision`, z wygenerowanymi opisami jako symbolami zastępczymi i** Decyzja testowa** przycisk, który wywołuje jednokrotnie `POST /api/combos/decision-preview` z niezapisanymi ustawieniami (ta sama flaga).

**Kiedy używać** : ruch o różnym stopniu trudności, w którym chcesz, aby poziom był wybierany na żądanie przez wybrany klasyfikator, a nie konkretnie przez Nadira.

**Alias** : `decision` (bez pseudonimu)

---

### Niestandardowe strategie routera

Możesz zarejestrować własną implementację `RouterStrategy` za pośrednictwem publicznego API:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Następnie użyj go:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Przewodnik po wyborze strategii routera

| Użyj przypadku             | Strategia   | Powód                                        |
| -------------------------- | ----------- | -------------------------------------------- |
| Zrównoważony nakład pracy  | `rules`     | Domyślne — uwzględnia wszystkie czynniki     |
| Minimalizuj koszty         | `cost`      | Zawsze wybiera najtańsze                     |
| Minimalizuj opóźnienia     | `latency`   | Wybiera najszybszego i niezawodnego dostawcę |
| Ścisłe SLOs                | `sla-aware` | Filtruje według progów p95/error/cost        |
| Czat wieloobrotowy         | `lkgp`      | Lepkość sesji                                |
| Mieszany stopień trudności | `nadir`     | Wybiera warstwę modelu w odpowiedzi na monit |
| Własny klasyfikator        | `decision`  | Twój decydent wybiera model                  |

Pola obsługujące SLA:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Dopasowanie do zadań

Ponad 30 modeli ocenionych w 6 typach zadań (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Obsługuje wzorce wieloznaczne (np. `*-coder` → wysoka ocena dla programowania).

## Podsumowanie wariantów automatycznych

deklaruje `AutoVariant` w `autoPrefix.ts`** 7 wartości** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together z gołym `auto` (obsługiwanym przez `parseAutoPrefix()` jako `variant: undefined`) i dwoma płaskimi nakładkami `auto/subscription` i `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` w `builtinCatalog.ts`), istnieją** 10 płaski model IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Poza tym rozwiązują się także kompozycje `auto/<category>[:<tier>]` i [`auto/<family>[:<tier>]`](#model-families-and-tiers) oraz aliasy `auto/best-*` / `auto/pro-*` w `builtinCatalog.ts`.

## Jak poziomy współdziałają z Auto-Combo

Funkcja oceny oparta na 16 czynnikach (`open-sse/services/autoCombo/scoring.ts`) traktuje przynależność do poziomu jako dwa sygnały: `tierPriority` (0.0476) i `tierAffinity` (0.0476). Pełny zestaw `DEFAULT_WEIGHTS` znajduje się w kanonicznej [tabeli czynników oceny](#how-it-works-persisted-auto-combos) powyżej — ustawienia nadpisujące dla poszczególnych pakietów (ship-fast/cost-saver/quality-first/
offline-friendly) wymieniono w tabeli „Profile wag dla poszczególnych pakietów”.

Sam poziom **nie** wymusza pierwszeństwa poziomu 1 — jeśli opóźnienie poziomu 1 jest duże lub stosunek kosztu do jakości jest nieoptymalny, wygrywa poziom 2. Aby wymusić kolejność poziomów, użyj strategii combo `priority` i uporządkuj dostawców według poziomów.

Aby zdecydowanie faworyzować poziom 1 (subskrypcja), zwiększ wagę `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Definicje poziomów i klasyfikację dostawców znajdziesz w [`docs/guides/TIERS.md`](../guides/TIERS.md).

## Testowanie i pokrycie

### Deterministyczna macierz decyzji o routingu (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` potwierdza routing** decyzja** strategii publicznych, które obejmuje od początku do końca poprzez prawdziwy potok combo z wyśmiewanym upstreamem. Ubezpieczenie obejmuje:

- 18 z 22 publicznych strategii `ROUTING_STRATEGY_VALUES` (uporządkowane, ważone, koszt, kontekst, fuzja,…); `quota-weighted`, `cache-optimized`, `pipeline` i `jev` nie są wykonywane przez macierz i opierają się na własnych testach jednostkowych.
- `quota-share` (wewnętrzny) od końca do końca: uczciwość DRR + obniżenie priorytetu nasycenia poprzez prawdziwy szew `selectQuotaShareTarget` (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- zasięg uniwersalnego przekazywania `context-relay` dla każdej liczby celów.

Ten pakiet działa w CI (zadanie `test:integration` ) z `--test-concurrency=1` i `--test-force-exit`, więc jest deterministyczny i nie wymaga poświadczeń na żywo.

### Bramkowane żywe dymy (NOT w CI — prawdziwi dostawcy)

| Rozkaz                                 | Co to robi                                                                               |
| :------------------------------------- | :--------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Rzeczywisty routing w trakcie procesu z `RUN_COMBO_LIVE=1`; migawki na żywo OmniRoute DB |
| `npm run test:combo:live:vps`          | wywołania HTTP przeciwko aktywnemu serwerowi OmniRoute (ustaw `COMBO_LIVE_BASE_URL`)     |
| `npm run test:combo:live:vps:failover` | To samo dotyczy celowych scenariuszy przełączania awaryjnego                             |

Te testy dymu ćwiczą rzeczywistą ścieżkę drutu (ukończenie połączenia dostawcy → → ). Są one celowo wykluczane z CI, ponieważ wymagają aktywnych danych uwierzytelniających i dostępu do VPS.

---

## Akta

| Plik                                                      | Zamiar                                                                                                                                                 |
| :-------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16-czynnikowa funkcja punktacji, `DEFAULT_WEIGHTS`, norma puli                                                                                         |
| `open-sse/services/autoCombo/taskFitness.ts`              | Modelowe wyszukiwanie sprawności zadania ×                                                                                                             |
| `open-sse/services/autoCombo/engine.ts`                   | Logika wyboru, bandyta, ograniczenie budżetowe                                                                                                         |
| `open-sse/services/autoCombo/selfHealing.ts`              | Wykluczenie, sondy, tryb incydentalny                                                                                                                  |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 profili wagowych (szybka wysyłka, oszczędność kosztów, najważniejsza jakość, przyjazna w trybie offline, przede wszystkim niezawodność, tryb chaosu) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Parser przedrostków `auto/` + 6 wariantów                                                                                                              |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Tworzy `AutoComboConfig` w pamięci na podstawie połączeń na żywo                                                                                       |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Hak testowy do drwiącego rejestru dostawców                                                                                                            |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategie)                                                                                                               |
| `src/sse/handlers/chat.ts`                                | Integracja: zwarcie z automatycznym prefiksem                                                                                                          |
