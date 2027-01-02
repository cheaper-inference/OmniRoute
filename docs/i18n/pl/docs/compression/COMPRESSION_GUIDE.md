# 🗜️ Prompt Compression Guide — OmniRoute (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇴 [no](../../../no/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Oszczędności zależą od silnika i kwalifikującej się treści w każdym żądaniu. Zobacz [przegląd kompresji README](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Włącz i sprawdź kompresję

1. Otwarte** Pulpit nawigacyjny → Kontekst → Ustawienia** . Szybka kompresja i silnik wyłącza się. Włącz szybką kompresję, a następnie wybierz żądane silniki. Na przykład wybierz** Dane wyjściowe narzędzia Odpowiedzi** dla obsługiwanych wyników narzędzi w Responses API lub**RTK** dla hałaśliwych wyjść poleceń.
2. Sprawdzać** Efektywny rurociąg** do tego, czego użyje zwykłe żądanie. Domyślnie zwykłe żądania korzystają z bezpiecznego planu, dopóki operator się nie zgodzi. Włącz** Zezwalaj na kompresję stratną bez nagłówka klienta** gdy chcesz, aby skonfigurowane kroki stratne były uruchamiane bez zmiany każdego klienta. Możesz ustawić tę zasadę przed włączeniem kompresji. Jeśli dozwolone są kroki stratne, Lite może domyślnie skrócić wcześniejsze wyniki narzędzia do 2000 znaków. Aby wyłączyć obcinanie Lite, otwórz stronę Lite i wyłącz** Aktywnie obcinaj wyniki długich narzędzi** .
3. Wyślij zapytanie z odpowiednią treścią i sprawdź** Panel kontrolny → Analytics → Kompresja** . Krótki monit lub wynik narzędzia chroniony przez silnik może nie uratować niczego, nawet gdy silnik pracuje.** Efektywny rurociąg** informuje, które silniki zostały wybrane; Analityka powie Ci, co zaoszczędzili. W przypadku żądania HTTP nagłówek odpowiedzi `X-OmniRoute-Compression`, jeśli jest obecny, identyfikuje wybrany tryb i źródło.

**Aktualizacja z wersji 3.8.56:** Ta wersja wymaga [zastąpienia klienta](#per-request-override) stratnymi krokami, nawet jeśli ich przełączniki są włączone. W wersji 3.8.57 możliwość korzystania z panelu sterowania jest domyślnie wyłączona, więc istniejące instalacje z wybranymi już silnikami kompresyjnymi i stratnymi nadal korzystają z bezpiecznego planu dla zwykłych żądań po aktualizacji, dopóki operator nie zmieni** Zezwalaj na kompresję stratną bez nagłówka klienta** NA. Nie ma to wpływu na witryny, w których kompresja jest wyłączona.

## Przegląd

OmniRoute stosuje wybrany potok kompresji podpowiedzi** zanim** wysyłanie żądań w górę.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Tryby kompresji

### Wyłączony

Nie zastosowano kompresji. Wszystkie wiadomości przechodzą bez zmian.

### Tryb Lite (~ 15% oszczędności, < opóźnienie 1 ms)

Lite wykonuje czyszczenie formatowania i może obciąć wcześniejsze wyniki narzędzi, gdy włączona jest `compressToolResults`. Bezpieczny plan uruchamia wersję Lite z `compressToolResults: false` i dosłownie zachowuje unikalne dane wyjściowe narzędzia.

| Technika                 | Opis                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------- |
| `collapseWhitespace`     | Scal kolejne puste linie i końcowe spacje                                              |
| `dedupSystemPrompt`      | Usuń zduplikowane wiadomości systemowe                                                 |
| `compressToolResults`    | Obetnij wcześniejsze wyniki narzędzia do limitu Lite, jeśli dozwolone są kroki stratne |
| `removeRedundantContent` | Usuń powtarzające się instrukcje                                                       |
| `replaceImageUrls`       | Skróć dane obrazu base64 URIs                                                          |

**Najlepsze dla:** Zawsze aktywne użytkowanie, przepływy pracy krytyczne dla bezpieczeństwa.

### Tryb Standardowy (~ 30% oszczędności)

Zainspirowany [Cavemanem](https://github.com/JuliusBrussee/caveman) — usuwa słowa wypełniające i pełne sformułowania, zachowując jednocześnie znaczenie:

- Usuwa słowa wypełniające („proszę”, „w zasadzie”, „właściwie”)
- Kondensuje szczegółowe wyrażenia („w celu” → „do”, „w wyniku” → „ponieważ”)
- Unika uprzejmego kadrowania („Zastanawiałem się, czy mógłbyś…”, „Czy byłoby to możliwe…”)
- Zachowuje słowa budzące wątpliwości („prawdopodobnie”, „myślę, że”), ponieważ ich obcięcie oznacza przypuszczenie jako fakt
- 30 reguł wyrażeń regularnych + dostosowanych do podpowiedzi dotyczących kodowania

**Najlepsze dla:** Codzienne przepływy pracy związane z kodowaniem, zespoły świadome kosztów.

### Tryb agresywny (~ 50% oszczędności)

Inteligentne zarządzanie historią podczas długich sesji:

- **Starzenie się wiadomości** — starsze wiadomości są stopniowo kompresowane
- **Kompresja wyniku narzędzia** Wyniki długiego narzędzia — są obcięte lub pominięte (linie first/last, filtrowanie linii dopasowania, zagęszczanie klucza JSON )
- **Strażnicy integralności strukturalnej** — zapewnia, że pary `tool_use` + `tool_result` pozostają spójne
- **Świadomość okna kontekstowego** — przestrzega limitów tokenów dla poszczególnych modeli

**Najlepsze dla:** Rozszerzone sesje debugowania, duże bazy kodu.

### Tryb Ultra (~ 75% oszczędności)

Maksymalna kompresja dla scenariuszy krytycznych dla tokenu:

- **Przycinanie heurystyczne** — przycinanie prozy na podstawie tokenów
- **Zachowanie struktury** — chronione bloki kodu, kod inline, URLs i identyfikatory są nagrobne i ponownie zszyte dosłownie, nigdy nie przycinane
- **Opcjonalny poziom SLM** — mały model lokalny może udoskonalić przycinanie po skonfigurowaniu
- Niezależne od trybu agresywnego: nie powoduje starzenia się komunikatów, kompresji wyników narzędzi ani podsumowania awaryjnego (tylko awaria warstwy SLM może skierować przejście awaryjne przez tryb agresywny)

**Najlepsze dla:** Kiedy wielokrotnie przekraczasz limity kontekstu.

### Tryb RTK (60-90% zasięgu w górę)

Tryb RTK jest zoptymalizowany pod kątem pełnych wyników narzędzi, które pojawiają się w sesjach agenta kodującego:

- Wykrywa klasy command/output takie jak `git status`, `git diff`, `git log`, uruchamiacze testów, kompilacje TypeScript/Vite/Webpack, ESLint/Biome/Prettier, npm audit/installs, logi Docker, wyjście infra i ogólne wyjście powłoki
- Dotyczy pakietów filtrów JSON firmy `open-sse/services/compression/engines/rtk/filters/`
- Importuje filtry schematu RTK TOML v1 z projektu lub globalnych plików `filters.toml`, z weryfikacją testów inline i bramką zaufania dla plików projektu
- Zawiera 56 wbudowanych filtrów z wbudowaną weryfikacją próbek
- Usuwa sekwencje kontrolne ANSI, paski postępu, powtarzające się linie i szumy, których nie można podjąć
- Zachowuje awarie, błędy, ostrzeżenia, zmienione pliki, podsumowania i koniec długich wyników
- Obsługuje filtry projektów bramkowanych przez zaufanie, filtry globalne i opcjonalne odzyskiwanie zredagowanych nieprzetworzonych danych wyjściowych

**Najlepsze dla:** Sesje agentów z powłokami, kompilacjami, testami, git, grep i transkrypcjami wyjściowymi plików.

### Tryb skumulowany (78–95% kwalifikującego się zakresu)

Tryb skumulowany uruchamia wiele silników w kolejności. Wbudowany** Standardowe oszczędności** profil zaczyna się od `session-dedup → lite`. Przykładowy stos hałaśliwych wyników narzędzia i szczegółowej prozy to:

```txt
RTK -> Caveman
```

Ta kolejność sprawia, że wyjście terminal/tool jest najpierw zwarte, a następnie stosuje kondensację semantyczną jaskiniowca do pozostałego znaku zachęty w języku naturalnym. Potoki skumulowane można konfigurować globalnie lub poprzez kombinacje kompresji przypisane do kombinacji routingu.

**Najlepsze dla:** Mieszany kontekst z dużymi dziennikami narzędzi oraz instrukcjami personelu lub podsumowaniami asystentów.

---

## Matematyka oszczędności na rynku wyższego szczebla

OmniRoute dokumentuje oszczędności w zakresie kompresji z dwóch źródeł: wzorców projektowych i własnego składu silnika OmniRoute.

| Źródło       | Użyty tutaj numer nadrzędny README                                                                                                                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Jaskiniowiec | `~75%` mniej tokenów wyjściowych, średnie oszczędności wyjściowe w teście `65%`, zakres `22-87%` i narzędzie do kompresji danych wejściowych `~46%` |
| RTK          | oszczędności w wynikach poleceń `60-90%` ; przykładowe tokeny `~118,000 -> ~23,900` sesji lub zapisane `79.7%` (`~80%`)                             |

W przypadku nakładających się ładunków tool/context przykład RTK i Caveman układa silniki w stos:

```txt
RTK -> Caveman
```

Połączone oszczędności mają charakter multiplikatywny, a nie addytywny:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Ta liczba `78-95%` ma zastosowanie, gdy zarówno RTK jak i jaskiniowiec mogą zmniejszyć ten sam ładunek input/context. Tryb wyjściowy odpowiedzi jaskiniowca jest oddzielny: gdy jest włączony, użyj własnych oszczędności wyjściowych jaskiniowca (średnia `65%`, nagłówek `~75%`, zakres `22-87%` ). Całkowite oszczędności na rachunkach zależą od miksu prompt/output.

### Co właściwie oznacza „kwalifikujący się”.

Zakres nagłówka 15-95% jest realny, ale dotyczy tylko** zbędne lub pełne** zawartość — powtarzające się linie błędów, dziennik kompilacji zawierający to samo ostrzeżenie, zbyt duży zrzut `grep` /file-read. To prawda** nie** oznacza, że każde żądanie pozwala tyle zaoszczędzić.

Zweryfikowane empirycznie (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): a `stacked` (RTK + Caveman) uruchomione względem bloku `tool_result` w kształcie antropicznym zawierającego 300 identycznych linii błędów** 95,93% oszczędności tokenów / 96,26% oszczędności znaków** — dokładnie w reklamowanym zakresie. Ale ten sam potok działa z normalnym, nienadmiarowym wyjściem narzędzia (czysta lista dopasowań `grep`, krótki odczyt pliku, zwykły tekst konwersacyjny) poprawnie tworzy** niemal zerowe oszczędności** , ponieważ nie ma nic powtarzalnego do usunięcia, a `validateCompression()` (`validation.ts`) odmawia wysłania przepisania, które spowodowałoby usunięcie lub zmianę bloków kodu, URLs, nagłówków, wersji lub stałych identyfikatorów pisanych wielkimi literami.

Jest to oczekiwane, bezpieczne zachowanie, a nie błąd: sesja kodowania, w której znajdują się głównie czyste pliki reads/greps przyniesie skromne całkowite oszczędności nawet przy całkowicie włączonej kompresji, podczas gdy sesja, w której wystąpi awaria pętli lub gadatliwy linter, zobaczy pełny zakres 78-95% tego ruchu. Nie używaj niskiego łącznego procentu oszczędności pojedynczej sesji, ponieważ kompresja dowodów jest źle skonfigurowana. — sprawdź najpierw, czy dane wyjściowe podstawowego narzędzia były rzeczywiście nadmiarowe.

---

## Wizualizacja oszczędności tokenów

```
Bez kompresji:          47K tokenów wysłanych do LLM
Z Lite:                 40K tokenów wysłanych          (15% oszczędności — bezpieczne, zawsze włączone)
Ze Standard:            33K tokenów wysłanych          (30% oszczędności — reguły caveman-speak)
Z Aggressive:           24K tokenów wysłanych          (50% oszczędności — starzenie + podsumowywanie)
Z Ultra:                12K tokenów wysłanych          (75% oszczędności — przycinanie heurystyczne)
Z RTK:                  19K-5K tokenów wysłanych       (60-90% oszczędności na danych wyjściowych poleceń/narzędzi)
Ze Stacked:             10K-2.5K tokenów wysłanych     (kwalifikujący się zakres 78-95% dla RTK+Caveman)
```

---

## Konfiguracja

### Panel

Otwarte** Kontekst** w desce rozdzielczej:

- **Jaskiniowiec** wybór trybu —, pakiety językowe, podgląd i globalne ustawienia domyślne
- **RTK** podgląd filtra poleceń —, ustawienia bezpieczeństwa RTK i katalog filtrów
- **Kombinacje kompresyjne** — nazwane potoki silnika przypisane do kombinacji routingu
- **Ustawienia** wyłącznik główny —, wybór silnika, włączenie kompresji stratnej i próg automatycznego wyzwalania

### Zastąpienie poszczególnych kombinacji

W** Pulpit nawigacyjny → Kontekst → Kombinacje kompresji** , przypisz kombinację kompresji do kombinacji routingu:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Dzięki temu możesz używać kompresji stosowej u dostawców free/coding, zachowując jednocześnie tryb uproszczony w płatnych subskrypcjach.

To przypisanie „Zastąpienie kombinacji” różni się od** tryb kompresji kombinacji routingu** override ( odpowiedzi Default/Off/Lite/Standard/Aggressive/Ultra/Codex — schemat pola akceptuje także `rtk`, `stacked` i `omniglyph`) — to override nie wybiera nazwanego potoku combo kompresji; po prostu ustawia pole `compressionMode` z którym konsultuje się `resolveCompressionPlan`. Można go ustawić albo na karcie combo (`Dashboard → Combos`), albo, ponieważ #6760, na kombinację routingu na liście „Przypisz do routingu” na `Dashboard → Context & Cache → Compression Combos`, tuż obok pola wyboru przypisania potoku udokumentowanego powyżej. Obie powierzchnie utrzymują się w tym samym punkcie końcowym `PUT /api/combos/{id}`.

### Zastąpienie na żądanie

Pomiń `x-omniroute-compression`, aby skorzystać ze skonfigurowanego planu, z pominiętymi stratnymi krokami, chyba że operator się na to zgodził. Wyślij nagłówek, aby zastąpić plan dla żądania HTTP, lub w odpowiedzi Codex uzgadniania WebSocket aby ustawić zastąpienie dla każdego włączenia tego połączenia. Wyłączniki globalne i poszczególnych klawiszy nadal obowiązują; nagłówek nie może ponownie włączyć kompresji. Klucz z wyraźną listą silników ogranicza silniki, których może używać żądanie.

| Wartość       | Efekt                                                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `off`         | Brak kompresji dla tego żądania.                                                                                               |
| `default`     | Profil domyślny wyprowadzony z panelu (ignoruje profil aktywny). Silniki ze stratami są wyłączone.                             |
| `safe`        | Użyj skonfigurowanego planu z usuniętymi krokami stratnymi.                                                                    |
| `allow-lossy` | Zachowaj plan operatora tego żądania, w tym podsumowania, filtry trafności i przepisanie stylu.                                |
| `engine:<id>` | Pojedynczy silnik, gdy jest włączony, np. `engine:rtk`. To jest opcja wyrażenia zgody na żądanie dla tego silnika.             |
| `<combo>`     | Nazwana kombinacja, dopasowywana najpierw według nazwy (bez uwzględniania wielkości liter), a następnie według identyfikatora. |

Na przykład `x-omniroute-compression: engine:codex-responses` wybiera opcję włączoną** Dane wyjściowe narzędzia Odpowiedzi** silnik. `x-omniroute-compression: allow-lossy` zachowuje skonfigurowany plan. Nazwy trybu gołego, takie jak `standard` nie są selektorami, chyba że zapisany profil kompresji ma taką nazwę. Nierozpoznane wartości są ignorowane, więc żądanie jest zgodne ze skonfigurowanymi zasadami.

Kiedy stratna wartość domyślna, automatyczne wyzwalanie lub zastąpienie routingu zostanie obniżona, OmniRoute utrzymuje w porządku rozpoznane bezstratne kroki ze skonfigurowanego stosu potoku. Wraca do `session-dedup → lite` tylko wtedy, gdy nie przetrwa żaden skonfigurowany krok bezstratny.

Panel Ustawienia** Efektywny rurociąg** podgląd pokazuje plan dla zwykłych żądań i, jeśli jest skonfigurowany, oddzielny plan dla żądań, które spełniają próg automatycznego wyzwalania.

Zastosowany plan jest powtarzany w nagłówku odpowiedzi `X-OmniRoute-Compression: <mode>; source=<source>`, gdzie `<source>` jest jednym z `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` lub `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Co podlega ochronie

Silnik kompresji **zawsze zachowuje:**

- ✅ Bloki kodu (wydzielone i wbudowane)
- ✅ Adresy URL i ścieżki plików
- ✅ Struktury JSON i dane strukturalne
- ✅ Identyfikatory i chronione tokeny techniczne
- ✅ Wyrażenia matematyczne
- ✅ Definicje wywołań narzędzi/funkcji
- ✅ Prompty systemowe (w trybie lite)

Mechanizm odzyskiwania surowych danych wyjściowych RTK redaguje typowe klucze API, tokeny bearer, tokeny Slack, klucze dostępu AWS,
hasła, tokeny i dane poufne, zanim cokolwiek zostanie utrwalone.

---

## Statystyki kompresji

Każde skompresowane żądanie zawiera statystyki w logach serwera:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Harmonogram etapów

| Etap    | Tryby                                                                                                                                                         | Status    |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Etap 1  | Wyłączony, Lekki                                                                                                                                              | ✅ Wydano |
| Etap 2  | Standardowy, Agresywny, Ultra                                                                                                                                 | ✅ Wydano |
| Etap 3  | RTK, Stosowy, Kombinacje kompresji                                                                                                                            | ✅ Wydano |
| Etap 4  | Style danych wyjściowych, Ultra klasy SLM, zestaw ewaluacyjny                                                                                                 | ✅ Wydano |
| Etap 4C | Adaptacyjny budżet kontekstu („pokrętło”) — silnik obliczeniowy + API (`contextBudget` w `PUT /api/settings/compression`) + kontrolki trybu/polityki w panelu | ✅ Wydano |

---

## Podziękowania

Reguły kompresji trybu standardowego są inspirowane projektem **[Caveman](https://github.com/JuliusBrussee/caveman)** autorstwa **[Juliusa Brussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — popularnym projektem „po co używać wielu tokenów, skoro kilka wystarczy”. Caveman raportuje `~75%` mniej tokenów wyjściowych, średnią oszczędność danych wyjściowych w testach porównawczych na poziomie `65%`, zakres oszczędności danych wyjściowych `22-87%` oraz narzędzie do kompresji danych wejściowych na poziomie `~46%`.

Tryb RTK jest inspirowany projektem **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** autorstwa **[RTK AI](https://github.com/rtk-ai)** — wysokowydajnym projektem kompresji danych wyjściowych poleceń, przeznaczonym do filtrowania danych wyjściowych terminala, kompilacji, testów, systemu git i narzędzi. RTK raportuje oszczędności na poziomie `60-90%`, a przykładowa sesja w pliku README pokazuje oszczędność `~80%`.

---

## Zaawansowane systemy kompresji

Oprócz 7 trybów opisanych powyżej (źródło akceptuje również tryby `codex-responses` i `omniglyph`, których ten przewodnik nie omawia), poniższe sekcje opisują funkcje, które działają w tych trybach lub obok nich: Kompresja wyników narzędzia i Postępujące starzenie to kroki 1 i 2 agresywnego silnika (tryb agresywny i krok `aggressive` potoku skumulowanego), Stacked Pipeline opisuje sposób działania trybu Stacked, Kompresja z uwzględnieniem pamięci podręcznej obniża wersję `aggressive` i `ultra` do `standard` dla dostawcy buforowania, gdy włączona jest kompresja, a tryb wyjściowy jaskiniowca i style wyjściowe to instrukcje wyświetlane w systemie, domyślnie wyłączone, które kształtują dane wyjściowe modelu zamiast kompresować żądanie.

### Kompresja uwzględniająca pamięć podręczną

Niektórzy dostawcy (np. Anthropic z szybkim buforowaniem) obsługują** szybkie buforowanie** , co pozwala im buforować części monitu, aby zmniejszyć koszty i opóźnienia. Kiedy buforowanie jest włączone, w rzeczywistości może to nastąpić agresywna kompresja** zraniony** wydajność, ponieważ zmienia buforowane tokeny, unieważniając pamięć podręczną.

Moduł `cachingAware.ts` rozwiązuje ten problem** wykrywanie kontekstu buforowania** I** dostosowanie strategii kompresji** odpowiednio.

#### Jak to działa

1. **Wykryj kontekst buforowania** — Skanuje treść żądania w poszukiwaniu znaczników `cache_control`
2. **Zidentyfikuj dostawców pamięci podręcznej** — Sprawdza, czy docelowy dostawca obsługuje buforowanie
3. **Dostosuj strategię** — Obniża wersję `aggressive`/`ultra` do `standard` dla dostawców buforowania
4. **Pomiń monit systemowy** — Podpowiedzi systemowe są zwykle buforowane, więc nie kompresuj ich

Pomocnik strategii również zwraca flagę `deterministicOnly`, ale kreator planu wykorzystuje tylko strategię — nic poniżej nie czyta flagi dzisiaj.

#### Przykład kodu

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Kiedy używać

Kompresja uwzględniająca pamięć podręczną to** zawsze włączone** — nie wymaga konfiguracji. Uruchamia się zawsze, gdy włączona jest kompresja, a dostawca docelowy obsługuje buforowanie natychmiastowe (Anthropic, OpenAI itp.); jawne znaczniki `cache_control` nie są wymagane, — sam dostawca buforowania powoduje obniżenie wersji, a same znaczniki nigdy tego nie robią (wykrywanie znaczników zasila telemetrię pamięci podręcznej, a nie decyzję o strategii).

OpenRouter liczy się jako dostawca pamięci podręcznej tylko dla modeli `anthropic/*` : żądania przechowują punkty przerwania `cache_control` wysłane przez klienta (maksymalnie 4), a strażnik chroni prefiks, podczas gdy każda inna rodzina OpenRouter (`openai/`, `google/`, `qwen/`, …) pozostaje pozbawiona i niechroniona.

#### Stabilność prefiksów (kroczące punkty przerwania)

Dostawca dopasowuje prefiks buforowany według zawartości, a nie miejsca, w którym znajduje się punkt przerwania — ale punkt przerwania decyduje, który prefiks jest buforowany** w ogóle** . Kiedy klient przesuwa swój punkt przerwania w każdej turze (Claude Code oznacza przedostatni komunikat), transformacja, która zachowuje się inaczej w zaznaczonym bloku, tworzy treść, której wczesne komunikaty zmieniają się w miarę przesuwania się znacznika. Dostawca następnie dopasowuje tylko do ostatniego punktu przerwania, który nadal pasuje do — zwykle monitu systemowego — i ponownie obciąża wszystko po nim.

Dlatego kompresja musi pozostać a** czysta funkcja treści** : `cache_control` to metadane, które są przesyłane w nienaruszonym stanie, nigdy nie jest powodem do pominięcia bloku. Ta zasada obowiązuje silniki obsługujące wiadomości; `session-dedup` (treść już wysłana w tej sesji), `read-lifecycle` (dopiero gdy późniejszy read/write dotknie tej samej ścieżki) i postępujące starzenie się (odległość skrętu) nie są funkcjami samej wiadomości, dlatego te identyfikatory znajdują się poza deterministyczną białą listą notatek (`open-sse/services/compression/resultMemo.ts:59`). Z tego powodu `open-sse/services/compression/engines/rtk/index.ts` kompresuje zaznaczony `tool_result` dokładnie tak, jak nieoznaczony (regresja: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), a strefa aktywna (`liveZone.ts`) wymusza tę samą regułę o jeden poziom wyżej, ponownie używając zamrożonego, stabilnego w bajtach prefiksu i nakładając tylko znaczniki bieżącego żądania.

### Postępujące starzenie się

Długie rozmowy kumulują wiele zwrotów wiadomości, ale starsze tury stają się mniej istotne. Moduł `progressiveAging.ts`** degraduje wiadomości w zależności od odległości skrętu** (odległość mierzona od końca rozmowy). Z dostarczonymi ustawieniami domyślnymi (`verbatim: 2, light: 2, moderate: 3`):

- **Ostatnie 2 tury (odległość ≤ 2)** : Zachowane dosłownie
- **Odległość 3** : Kompresja jaskiniowca (usunięcie wypełniacza)
- **Odległość 4 +** : podsumowanie wiadomości Asystenta; wiadomości użytkownika zredukowane do pierwszej linii, ograniczone do 120 znaków; inne role bez zmian. Monity systemowe, już przestarzałe wiadomości i najnowsza wiadomość użytkownika są zawsze zachowywane dosłownie, niezależnie od odległości. Nic nie jest odrzucane od razu, a pasmo `light` jest nieosiągalne przy dostarczonych ustawieniach domyślnych (`light` równa się `verbatim`).

#### Przykład kodu

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Kiedy używać

Postępujące starzenie się jest** zawsze włączone** dla trybu `aggressive` — jest to krok 2 `compressAggressive()`. Tryb Ultra go nie uruchamia. Jest szczególnie skuteczny w przypadku:

- Długotrwałe sesje kodowania
- Wielodniowe rozmowy
- Agentyczne przepływy pracy z wieloma wywołaniami narzędzi

### Tryb wyjściowy jaskiniowca

Tryb wyjściowy Caveman dodaje** instrukcje monitu systemowego** które proszą sam model o zwięzłe wyjście — poziom `lite` prosi o zwięzłe odpowiedzi zawierające pełne zdania, `full` prosi o „odpowiedź zwięzłą jak mądry jaskiniowiec”, a `ultra` prosi o wynik telegraficzny; instrukcje tylko pytają, nie mogą tego zagwarantować. Żądania odbierają je przez `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` najpierw rozstrzyga wybór za pomocą podkładki zgodności wstecznej (`resolveOutputStyleSelection()` w `open-sse/services/compression/outputStyles/backCompat.ts`), która, podczas gdy `outputStyles` jest puste, odwzorowuje włączone `cavemanOutputMode` na styl wyjściowy `terse-prose` w `cavemanOutputMode.intensity` (patrz Kompatybilność wsteczna poniżej); niepusta selekcja `outputStyles` jest używana w takiej postaci, w jakiej jest, a `cavemanOutputMode.enabled` i `intensity` nie mają wtedy żadnego efektu, podczas gdy jego przełącznik `autoClarity` nadal obowiązuje. `outputMode.ts` przechowuje teksty instrukcji (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), obejście treści i pomocnika umieszczania używanego przez wtrysk; jego własny wtryskiwacz `applyCavemanOutputMode()` nie ma wywołującego produkcyjnego.

#### Jak to działa

Ten tryb nie kompresuje sygnału wejściowego. Dodaje blok instrukcji do podpowiedzi systemowej (patrz Jak działa wstrzykiwanie poniżej), a każdy tryb kompresji sygnału wejściowego wybrany dla żądania nadal działa później, w treści, która teraz zawiera blok. Przed klauzulą wspólnych granic, którą kończy się każdy poziom, angielski poziom `full` brzmi:

> „Odpowiadaj zwięźle jak mądry jaskiniowiec. Upuść artykuły (a/an/the), wypełniacz (just/really/basically/actually/simply), uprzejmości, zabezpieczenia. Fragmenty OK. Krótkie synonimy (duże, nie obszerne, poprawka, nie implementacja). Zachowaj dokładność wszystkich treści technicznych, kodu, błędów, URLs i identyfikatorów.

Działa to szczególnie dobrze w przypadku:

- Generowanie kodu (wyjście teser = mniej tokenów)
- Szybkie pytania i odpowiedzi (nie ma potrzeby skomplikowanych wyjaśnień)
- Przetwarzanie wsadowe (maksymalizacja przepustowości)

#### Kiedy używać

Tryb wyjściowy Jaskiniowiec to** wyrazić zgodę** . Przy włączonej kompresji (`enabled: true`, główny przełącznik na stronie Ustawienia kompresji), włącz ją za pomocą `cavemanOutputMode.enabled`; `intensity` wybiera `lite`, `full` lub `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

Kombinacja kompresji** Tryb wyjściowy** toggle (`outputMode`, poziom w `outputModeIntensity`) ustawia ten sam przełącznik dla żądań, do których odnosi się combo, a narzędzie `omniroute_set_compression_engine` MCP zapisuje go poprzez swój boolowski argument `outputMode`. Niepusty wybór `outputStyles` ma pierwszeństwo przed tym przełącznikiem. W panelu kontrolnym włącz opcję** Zwięzła proza** styl wyjściowy wstawia ten sam blok (patrz Style wyjściowe poniżej).

### Style wyjściowe (katalog)

Powyższy tryb wyjściowy jaskiniowca to** starsza ścieżka jednego stylu** . W fazie 4 uogólniono to w katalog stylów wyjściowych, które można komponować: `OUTPUT_STYLE_CATALOG` w `open-sse/services/compression/outputStyles/catalog.ts`. Każdy styl jest instrukcją systemową, która pyta sam model o tańsze dane wyjściowe; style można włączyć razem i są wstrzykiwane w kolejności katalogowej.

| Styl                                | `id`            | Co to robi                                                                                                                                                                                                                                                                    | Języki nauczania                              |
| ----------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Zwięzła proza                       | `terse-prose`   | upuść filler/articles/hedging; zachowaj dokładność techniczną. Ten sam tekst, co w starszym trybie wyjściowym jaskiniowca (odniesienie, nie wpisane ponownie).                                                                                                                | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mniej kodu                          | `less-code`     | YAGNI drabina: najmniejsza zmiana robocza, żadnych niepotrzebnych abstrakcji.                                                                                                                                                                                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Kucyk (leniwy starszy programista)  | `ponytail`      | „Najlepszy kod to kod, który nigdy nie został napisany”: ponowne użycie przepisywania >, główna przyczyna symptomu >, najkrótsza działająca różnica.                                                                                                                          | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mam ADHD (najpierw akcja)           | `i-have-adhd`   | Najpierw akcja (command/path/snippet przed prozą), ponumerowane, ograniczone kroki, ONE konkretny następny krok, bez preamble/recap/closers.. Zaadaptowano z [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                                               | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Filtr przeciwpoślizgowy UI          | `antislop-ui`   | Każda technika wizualna musi przejść test celu (hierarchia, tożsamość, czytelność); brak domyślnego gradients/glass/glow, ograniczona paleta, brak układów szablonów. Obydwa style zapobiegania poślizgom dodają granicę bez martwych kontroli i bez sfabrykowanych roszczeń. | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Kopia antypoślizgowa i filtr ludzki | `antislop-copy` | Konkretny tekst (bez myślnika, ogólny CTAs, modne słowa, zamykacze chatbotów, wymyślone fakty) plus zasady dotyczące ludzi: kontrast WCAG AA, widoczny fokus, zasięg klawiatury, stany empty/loading/error, mobilny przepływ.                                                 | en, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Zwięzły CJK (文言)                  | `terse-cjk`     | odpowiedź `full`/`ultra` w klasycznym chińskim (文言); `lite` prosi jedynie o krótkie odpowiedzi, bez słów funkcyjnych, uprzejmości i ozdób.                                                                                                                                  | zh (ogrodzony lokalnie, patrz poniżej)        |

Każdy styl zawiera trzy poziomy intensywności — `lite`, `full`, `ultra` — i każdy poziom kończy się klauzulą wspólnych granic (`SHARED_BOUNDARIES` w `outputMode.ts`), która zapewnia dokładność bloków kodu, ścieżek plików, poleceń, błędów i URLs. Teksty poziomów `terse-prose` i `terse-cjk` dodają identyfikatory do tej listy.

`terse-cjk` jest bramkowane lokalnie do `zh` w dwóch miejscach. Strona Ustawienia kompresji wyświetla swój wiersz tylko wtedy, gdy językiem UI panelu kontrolnego jest chiński (`zh-CN` lub `zh-TW`), a `applyOutputStyles()` wstrzykuje go tylko wtedy, gdy rozwiązanym językiem żądania (patrz Wybór języka poniżej) jest `zh`. Ukrycie wiersza nie usuwa zapisanego wyboru `terse-cjk` : ustawienia API akceptują dowolny identyfikator stylu, a zapisanie innych stylów na stronie go zachowuje. W momencie żądania sprawdzenie języka `applyOutputStyles()` jest jedyną bramą ustawień regionalnych.

#### Jak działa zastrzyk

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) rozwiązuje selekcję względem katalogu (nieznane identyfikatory i style niezgodne z ustawieniami regionalnymi są usuwane, nigdy nie pojawia się błąd; wybór, który rozstrzyga się na brak stylu, pozostawia treść bez zmian, pomijaną jako `no_styles`), łączy wybrane instrukcje w kolejności katalogowej, dołącza klauzulę granic** raz** (plus klauzula bezpieczeństwa, `SAFETY_BOUNDARIES` lub jego tłumaczenie, gdy wybrano `less-code` lub `ponytail` ) i rozpoczyna blok z pojedynczym znacznikiem idempotencji (`[OmniRoute Output Styles]`), więc ponowne zastosowanie nie ma sensu. Gdy rozpoznany język (patrz Wybór języka poniżej) ma tłumaczenie, zamiast języka angielskiego wstawiana jest zlokalizowana instrukcja.

Sprawdzanie idempotencji jest uruchamiane przed obejściem zawartości. Jeśli znacznik `[OmniRoute Output Styles]` pojawia się już w polu `system` najwyższego poziomu, w komunikacie systemowym z zawartością ciągu lub w polu Odpowiedzi `instructions` dla odpowiedniego formatu żądania, treść pozostaje niezmieniona jako `already_applied`. The** Obejście automatycznej przejrzystości** toggle (`cavemanOutputMode.autoClarity`, domyślnie włączone) sprawdza tekst użytkownika pod kątem słów kluczowych związanych z bezpieczeństwem, nieodwracalnym działaniem, wyjaśnieniami lub kolejnością. Pomija odpowiedzi asystentów, dane wyjściowe narzędzia i segmenty `<system-reminder>` w tekście użytkownika. Oryginalny tekst przypomnienia nadal dociera do modelu. Domyślnie w każdej turze decyduje najnowszy tekst ludzki. Gdy `cavemanOutputMode.cacheStableDecision` jest włączone (domyślnie wyłączone; ustaw je poprzez `PUT /api/settings/compression`), żądanie, którego cel obsługuje buforowanie podpowiedzi lub które zawiera znacznik pamięci podręcznej, pozwala pierwszemu ludzkiemu podpowiedzi wybrać opcję konwersacji. Późniejsze monity tekstowe zachowują ten sam przedrostek systemowy i istniejące granice bezpieczeństwa stylu. Wyłączenie funkcji Auto-Clearity powoduje pominięcie sprawdzania słów kluczowych. Żądania przenoszenia multimediów nadal pomijają wstrzykiwanie stylu, aby zachować uziemienie multimodalne.

Kiedy obwodnica pozwala na skręt z wiadomościami, `placeSystemInstruction()` wykorzystuje pierwszą pasującą lokalizację:

1. Wiodący komunikat systemowy z zawartością ciągu znaków: blok jest dołączany po jego tekście.
2. Pole `system` najwyższego poziomu: blok jest dołączany po tekście ciągu znaków lub dodawany jako nowy blok tekstowy do tablicy bloków treści.
3. Pierwszy późniejszy komunikat systemowy z zawartością ciągu znaków: blok jest dołączany po jego tekście.
4. Buforowane żądanie Claude Messages bez monitu systemowego, z włączonym `cacheStableDecision` : nowe pole `system` najwyższego poziomu utrzymuje blok w przedrostku.
5. Buforowane żądanie zakończenia czatu bez monitu systemowego, z włączoną funkcją `cacheStableDecision` : wiodący komunikat systemowy utrzymuje blok w tej samej pozycji.
6. W przeciwnym razie dołącz końcowy komunikat systemowy. Tłumaczenie Claude obsługuje to zgodnie z polityką tur systemowych trasy.

W przypadku treści odpowiedzi funkcja Auto-Clarity sprawdza ciąg `input` lub użytkownik zamienia tablicę `input`. Blok jest dołączany do łańcucha `instructions` lub staje się `instructions` jeśli treść zawiera `input` i nie ma łańcucha `instructions`. Treść nie zawierająca ani pola tekstowego `instructions` ani łańcucha znaków ani tablicy `input` pozostaje niezmieniona i pomijana jako `no_messages`.

#### Jak włączyć

W panelu:** Kontekst kompresji → Ustawienia kompresji** (`/dashboard/context/settings`), Sekcja stylów wyjściowych: jeden wiersz na styl z przełącznikiem on/off i selektorem poziomu. Style są wstrzykiwane, gdy włączona jest kompresja (główny przełącznik strony, `enabled`). The** Obejście automatycznej przejrzystości** przełącznik jest na** Jaskiniowiec** strona (`/dashboard/context/caveman`), w jej** Tryb wyjściowy** karta. Programowo konfiguracja kompresji utrzymuje wybór jako:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Kompatybilność wsteczna: gdy `outputStyles` jest pusta, starsze ustawienie `cavemanOutputMode.enabled` jest mapowane na `terse-prose` w `cavemanOutputMode.intensity`. Następnie blok zaczyna się od znacznika `[OmniRoute Output Styles]`, w którym starszy wtryskiwacz `applyCavemanOutputMode()` zapisał `[OmniRoute Caveman Output Mode]`. Tekst poniżej znacznika odpowiada starszemu zastrzykowi w en, pt-BR, es, de, fr, it, ru, id i vi; w ja i zh dodaje jedną spację przed klauzulą granic. `terse-prose` przekłada się na pt-BR, es, de, fr, it, ru, zh, ja, id i vi, więc żądanie, którego rozpoznanym językiem jest `hu` otrzymuje tekst w języku angielskim, podczas gdy starszy wtryskiwacz użył węgierskiego.

Wybór języka w stylu wyjściowym (`resolveOutputStyleLanguage()` w `outputStyles/apply.ts`): przy włączonym `languageConfig.enabled`, `autoDetect` próbkuje tekst użytkownika z `messages` lub Odpowiedzi `input` i uruchamia detektor języka silnika Caveman (`detectCompressionLanguage()`). Odczytuje najnowszy monit użytkownika zawierający tekst lub pierwszy w przypadku żądania buforowanego, gdy `cavemanOutputMode.cacheStableDecision` jest włączone. Detektor zwraca `zh` w przypadku tekstu zawierającego znaki Han i bez kana; w przeciwnym razie zwraca to, które z `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` i `id` ma najwięcej dopasowań podpowiedzi, a `en` gdy żaden nie pasuje do tekstu — którego nie może sklasyfikować, pobiera angielski, nigdy `defaultLanguage` i `vi` nigdy nie jest wykrywane, chociaż style dostarczają tekst `vi`. Gdy żądanie nie zawiera tekstu użytkownika lub gdy `autoDetect` jest wyłączone, stosuje się `defaultLanguage`, a następnie angielski. Gdy `languageConfig.enabled` wyłączone, językiem jest angielski — chyba że do żądania zostanie zastosowana kombinacja kompresji (kombinacja przypisana do kombinacji routingu żądania lub domyślna kombinacja kompresji chatCore powraca do wbudowanego potoku stosowego): zastosowanie kombinacji włącza `languageConfig.enabled` dla tego żądania i ustawia `defaultLanguage` z pakietów językowych kombinacji (zapisana wartość, jeśli jest to jeden z pakietów kombinacji, w przeciwnym razie pierwszy pakiet kombinacji, który domyślnie `en`), podczas gdy zapisany `autoDetect` (domyślnie włączony) nadal obowiązuje. Silnik wejściowy Cavemana wybiera język pakietu reguł w różny sposób — dla każdej części tekstu i przy wyłączonym automatycznym wykrywaniu, bramkowany na `enabledPacks`.

Macierz języka stylu × jest przypinana przez `tests/unit/compression/output-styles-i18n-matrix.test.ts`: każdy styl katalogu wymaga wpisu w testowym `BASELINE_LANGUAGES`; styl, który nie jest ograniczony do ustawień regionalnych, musi zawierać tłumaczenie pt-BR ( `terse-cjk` z bramką do ustawień regionalnych jest wyłączony z tej reguły), chyba że jest wymieniony w `KNOWN_ENGLISH_ONLY`, które może zawierać tylko style bez żadnych tłumaczeń. — wymieniony styl, który ma jakiekolwiek tłumaczenie, nie przechodzi testu; a styl nie przechodzi testu, gdy traci język wymieniony na liście wpisów `BASELINE_LANGUAGES`. Aby dodać styl, zobacz [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Kompresja wyniku narzędzia

`compressToolResult()` w `open-sse/services/compression/toolResultCompressor.ts` kompresuje tekst wyniku narzędzia za pomocą** 5 strategii** . Próbuje je w tej kolejności, a o wyniku decyduje pierwsza włączona strategia, której sprawdzenie odpowiada treści:

1. **`fileContent`** : zawartość 3 lub więcej linii, w których co najmniej jedna linia, ignorując wcięcia początkowe, zaczyna się od `import`, `export`, `function`, `class`, `const`, `let`, `var` lub `return` (słowo kluczowe plus spacja) lub od `if`, `for` lub `while` po którym następuje `(` lub spacja, po której następuje `(`, zachowuje pierwszych 20 i ostatnich 5 linii, z usuniętym środkiem zaznaczone.
2. **`grepSearch`** : treść zawierająca co najmniej jedną linię w postaci `<path>:<digits>:`, gdzie tekst przed pierwszym dwukropkiem nie zawiera białych znaków, zachowuje tylko te linie, maksymalnie 30, po których następuje liczba kolejnych dopasowań i lista dopasowanych plików; co druga linia jest usuwana. Jedna taka linia wystarczy, aby uruchomić strategię, więc linia logu rozpoczynająca się od znacznika czasu, takiego jak `12:30:45` również się liczy.
3. **`shellOutput`** : wyjście zawierające sekwencję ANSI CSI (`ESC[` następnie cyfry lub średniki, a następnie literę, jak w kodach kolorów) lub `$`, po którym następuje biała spacja w dowolnym miejscu tekstu, traci te sekwencje (inne znaki ucieczki, takie jak `ESC[?25l` lub sekwencja tytułu okna OSC, są zachowywane) i zachowuje ostatnie 50 linii, a kolejne powtarzające się linie są zwinięte. Ponieważ ta kontrola jest wykonywana przed `json` i `errorMessage`, JSON lub wyjście błędu zawierające takie `$` nigdy do nich nie dociera, gdy `shellOutput` jest włączone.
4. **`json`** : podsumowuje się ładunek JSON składający się z ponad 2000 znaków, zaczynający się od `{` lub `[` (po opcjonalnych białych znakach) i analizuje: tablica składająca się z więcej niż 7 elementów zachowuje swoje pierwsze 5 i ostatnie 2 elementy oraz całkowitą liczbę, a obiekt zachowuje swoje pierwsze 20 kluczy, przy czym każdy zagnieżdżony obiekt lub wartość tablicy zostaje zastąpiona symbolem zastępczym `{…N keys}` (w przypadku tablicy N to jej długość) i znacznikiem `_remaining_<N>_keys` zliczającym klucze opuszczone poza pierwsze 20. Wartości skalarne są kopiowane w całości, więc obiekt składający się z 20 lub mniej kluczy i bez zagnieżdżonych wartości jest ponownie wcięty. —, a zminimalizowany zyskuje znaki i pozostaje niezmieniony.
5. **`errorMessage`** : wyjście zawierające, gdziekolwiek i z dowolną literą, `error:`, `error` (słowo, po którym następuje spacja, jak w przypadku `no error found`), `[error]`, `exception:`, `exception` po którym następuje spacja, `[exception]` lub `traceback` zachowuje pierwszą linię, kolejnych 10 linii i ostatnie 3, ze znacznikiem `… [N frames elided] …` w miejscu linii między nimi. Znacznik pojawia się tylko wtedy, gdy za pierwszą linią podąża więcej niż 13 linii, więc wyjście błędu wynoszące 14 lub mniej linii nie jest skracane (przy 12 lub 13 liniach ostatnie 3 powtórzone linie są już zachowane).

Po dopasowaniu strategii, nawet takiej, która niczego nie oszczędza, późniejsze strategie nie są wypróbowywane. Kiedy strategia dopasowująca nie zapisuje żadnych szacunkowych tokenów (długość ÷ 4, zaokrąglona w górę) — na przykład plik kodowy zawierający 25 lub mniej linii, lub tablicę JSON zawierającą ponad 2000 znaków z 7 lub mniej elementami — agresywny silnik zachowuje oryginalny wynik narzędzia: oba obiekty wywołujące (`compressAggressive()` i `compressAnthropicToolResultBlock()`) zachowują oryginał, gdy `saved` wynosi 0 lub mniej, podczas gdy samo `compressToolResult()` nadal zwraca wynik tej strategii. Krok wyniku narzędzia nie jest ostatnim słowem: rezerwowy podsumowanie silnika może nadal skrócić wiadomość `tool` lub `function` dłuższą niż 8192 znaki (`maxTokensPerMessage`, 2048, razy 4).

#### Kiedy używać

Kompresja wyników narzędzia to krok 1 agresywnego silnika (`compressAggressive()` w `open-sse/services/compression/aggressive.ts`), więc działa w trybie agresywnym i w kroku `aggressive` potoku skumulowanego. Kompresuje wiadomości `tool` i `function` w kształcie OpenAI oraz tekst wewnątrz bloków Anthropic `tool_result`. Każda strategia ma swój własny przełącznik pod `aggressive.toolStrategies`, domyślnie wszystkie są włączone. Na pulpicie nawigacyjnym przełączniki znajdują się na stronie Jaskiniowca** Zaawansowany** wyświetlaj, gdy kompresja jest włączona, a tryb domyślny to Agresywny.

### Ułożony rurociąg

Tryb skumulowany działa** kilka silników po kolei** — zwykle najpierw RTK (60-90% oszczędności na wydajności narzędzia), następnie Caveman na pozostałym tekście (~ 46% oszczędności na wejściu). Skomponowany, tzn** 78-95% kwalifikującego się zakresu** (patrz matematyka dotycząca oszczędności w segmencie wydobycia powyżej): średnie `1 - (1 - 0.60..0.90) × (1 - 0.46)` ≈ 89%.

#### Jak to działa

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Kiedy używać

Użyj trybu skumulowanego dla:

- Przepływy pracy wymagające dużej ilości narzędzi (kodowanie agentowe, badania)
- Ekonomiczne przetwarzanie wsadowe
- Kiedy potrzebujesz maksymalnych oszczędności tokenów

Potoki skumulowane są konfigurowane poprzez globalne ustawienie kompresji `stackedPipeline` lub poprzez nazwaną kombinację kompresji przypisaną do kombinacji routingu (patrz Zastąpienie poszczególnych kombinacji powyżej) — a nie poprzez automatyczną kombinację `modePack` (to pole zmienia jedynie wagę wyboru modelu automatycznej kombinacji, a `stacked` nie jest prawidłową nazwą pakietu).

---

## Nadpisywanie kompresji dla kombinacji

Możesz nadpisać globalny tryb kompresji **dla każdej kombinacji osobno**, aby precyzyjnie dostosować zachowanie
do różnych przypadków użycia:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Jest to przydatne w przypadku:

- **Kombinacji do programowania**: użyj trybu `aggressive` podczas długich sesji
- **Kombinacji do szybkich pytań i odpowiedzi**: użyj trybu `lite`, aby uzyskać szybkie odpowiedzi
- **Kombinacji intensywnie korzystających z narzędzi**: użyj trybu `stacked`, aby uzyskać maksymalne oszczędności
- **Kombinacji produkcyjnych**: pozostaw nadpisywanie wyłączone w przypadku dostawców obsługujących buforowanie — zawsze aktywne
  dostosowanie uwzględniające pamięć podręczną automatycznie zmienia tryb `aggressive`/`ultra` na `standard`
  (nie istnieje możliwy do wybrania tryb `cache-aware`)

---

## Zobacz także

- [Konfiguracja środowiska](../reference/ENVIRONMENT.md) — zmienne środowiskowe kompresji
- [Przewodnik po architekturze](../architecture/ARCHITECTURE.md) — wewnętrzne mechanizmy potoku kompresji
- [Podręcznik użytkownika](../guides/USER_GUIDE.md) — rozpoczęcie pracy z kompresją
- [Kompresja RTK](./RTK_COMPRESSION.md) — filtry RTK, model zaufania, bramka weryfikacji i odzyskiwanie nieprzetworzonych danych wyjściowych
- [Mechanizmy kompresji](./COMPRESSION_ENGINES.md) — Caveman, RTK, tryb `stacked`, interfejsy API, MCP i panel sterowania
- [Format reguł kompresji](./COMPRESSION_RULES_FORMAT.md) — format pakietu reguł JSON
- [Pakiety językowe kompresji](./COMPRESSION_LANGUAGE_PACKS.md) — reguły Caveman specyficzne dla języka
