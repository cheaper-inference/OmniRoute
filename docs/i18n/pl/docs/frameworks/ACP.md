# ACP registry and registered CLI launchers (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute rozdziela **wykrywanie CLI**, **natywny Agent Client Protocol** oraz
**starsze adaptery stdio**. Znalezienie zainstalowanego pliku wykonywalnego nie potwierdza jego
uwierzytelnienia, zgodności z modelem ani gotowości do obsługi promptu.

Panel używa `GET /api/acp/agents` i `POST /api/acp/agents` do inwentaryzacji
oraz rejestracji niestandardowych agentów. Są to lokalne trasy zarządzania, a nie
publiczne API do uruchamiania procesów lub przesyłania promptów. Wewnętrzny
`AcpManager` nie staje się automatycznie awaryjnym dostawcą HTTP.

## Zarejestrowane umowy

`config/cli-tools-manifest.json` jest źródłem prawdy dla wbudowanych plików binarnych uruchamiania, argumentów i trybów zaplecza. Rejestr wywodzi swoje definicje z tego manifestu. Wykrycie jest buforowane przez 60 sekund.

- `acp`: kontrakt Gemini uruchamia `gemini --acp`. Oddzielny wpis Antigravity CLI (`agy`) sprawdza `agy --version` i uruchamia `agy acp`. Oba używają rozdzielanego nową ACP JSON-RPC poprzez oficjalny TypeScript SDK.
- `stdio-adapter`: inne zarejestrowane umowy zachowują starszą kartę z wejściem nowej linii i wyjściem standardowym. Dwusekundowy okres bezczynności wyjścia kończy reakcję. Ten adapter to robi** nie** potwierdź natywną obsługę ACP dla tych CLIs.

Zobacz oficjalną dokumentację uruchamiania dla [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) i [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klient używa [oficjalnego ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) do inicjalizacji, tworzenia sesji, żądań monitów, powiadomień i anulowania.

Definicje agentów niestandardowych pozostają umowami uruchamiania kontrolowanymi przez administratora. Zarejestrowanie pliku binarnego i argumentów przyznaje użytkownikowi serwera uprawnienia do lokalnego wykonywania przetwarzania; rejestracja to nie piaskownica. Sondy wersji akceptują tylko zarejestrowany plik wykonywalny i rozpoznaną flagę wersji.

## Wewnętrzne uruchomienie API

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

`spawn(agentId, options)` rozpoznaje plik wykonywalny i argumenty z zarejestrowanej definicji i akceptuje `cwd` i `env` jako opcje uruchamiania. Zaufany kod aplikacji może przekazać oddzielny trzeci argument za pomocą `httpMcpServers` i wywołania zwrotnego aktualizacji narzędzia dla sesji natywnej. Domyślny grant jest pusty. Agent musi ogłosić obsługę HTTP MCP zanim otrzyma jakiekolwiek deskryptory serwera w `session/new`. Menedżer rejestruje przydział przy uruchomieniu i używa tych samych wartości do tworzenia sesji. Uruchomienie Antigravity wykorzystuje `--process-per-session` do takiej dotacji.

Dziecko dziedziczy ten sam system operacyjny, terminal, ustawienia regionalne i listę dozwolonych certyfikatów, co programy uruchamiające CLI. Sekrety Server/provider nie są kopiowane ze środowiska nadrzędnego. Poświadczenia potrzebne wybranemu CLI muszą zostać przekazane jawnie lub dostarczone poprzez własne lokalne uwierzytelnienie tego CLI. Dziecko nadal ma uprawnienia do systemu plików użytkownika lokalnego i może czytać własną konfigurację.

## Natywny cykl życia i ograniczenia

1. Stwórz zarejestrowany plik binarny, zainicjuj ACP i utwórz sesję zakorzenioną w wybranym katalogu roboczym. Inicjalizacja ma limit dziesięciu sekund.
2. Wyślij monit i zbierz powiadomienia tekstowe tylko dla tej sesji. `sendPromptResult` zwraca przechwycony tekst i przyczynę podaną w natywnej odpowiedzi RPC na zachętę. `sendPrompt` zwraca tekst dla dowolnego backendu.
3. Użyj jednego szybkiego terminu, łącznie z niedokończoną inicjalizacją; wartość domyślna to 120 sekund. Równoczesne monity w tym samym procesie są odrzucane.
4. W przypadku natywnego przekroczenia limitu czasu spróbuj `session/cancel` i zakończ proces. Ograniczone okno 100 ms umożliwia opróżnienie powiadomienia przed zakończeniem.
5. Zamknij stan transportu i usuń sesję, gdy inicjalizacja nie powiedzie się, połączenie zostanie zamknięte, proces zakończy się lub osoba wywołująca go zakończy.

Żądania uprawnień do narzędzi są odrzucane. Nie są ogłaszane żadne możliwości systemu plików ani klienta terminala. Ograniczenia te nie powodują piaskowania samego podrzędnego pliku binarnego ani nie zastępują własnych ustawień autoryzacji CLI.

Zarówno tekst natywny, jak i starsze stdout/stderr zachowują maksymalnie 1 MiB znaków, zachowując najnowsze dane wyjściowe z informacją o obcięciu. Indywidualna natywna ramka szkieletowa jest ograniczona do 2 MiB bajtów przed analizą SDK. Bufory resetowane zgodnie z monitem.

`kill(sessionId)` wysyła SIGTERM, następnie SIGKILL po pięciu sekundach, jeśli proces nie został zakończony. Limity czasu starszych podpowiedzi zwalniają słuchacze i liczniki czasu, ale pozostawiają sesję dostępną dla kolejnego monitu; osoby dzwoniące pozostają odpowiedzialne za `kill()` lub `killAll()` po zakończeniu.

## Wydarzenia i inspekcje

Menedżer emituje `stdout`, `stderr` i `exit`, każdy z `sessionId`. `sessionError` zgłasza błąd oczyszczonego transportu. Zdarzenie zgodności `error` jest emitowane tylko wtedy, gdy ma subskrybenta, więc brakujący plik binarny nie może spowodować nieobsłużonego błędu EventEmitter.

Opcjonalne wywołanie zwrotne aktualizacji narzędzia obserwuje powiadomienia `tool_call` i `tool_call_update` dla bieżącej tury sesji inicjującej. Każda aktualizacja ma wywołanie narzędzia ID i może zawierać dane dotyczące wyników lub błędów. Pracownik wykonuje wywołanie narzędzia i bezpośrednio otrzymuje jego wynik. Traktuj wszystkie obserwowane ładunki jako niezaufane dane.

- `getSession(sessionId)` zwraca zarządzaną sesję lub `undefined`.
- `getActiveSessions()` wyklucza zatrzymane lub zatrzymujące sesje.
- `sendInput(sessionId, input)` jest dostępna tylko dla starszego adaptera działającego na żywo; natywny ACP odrzuca surowe dane wejściowe, aby chronić swój strumień JSON-RPC.
- `killAll()` kończy każdą sesję zarządzaną przez tę instancję.

## Granice walidacji

Deterministyczne dane testowe obejmują natywne uzgadnianie połączenia, tekstowe dane wyjściowe, odrzucone
uprawnienia, anulowanie, równoczesne prompty, nieudaną inicjalizację, zakończenie
procesu, limity danych wyjściowych i izolację sekretów. Istniejące testy regresji buforów/procedur nasłuchujących
starszego rozwiązania pozostają objęte testami. Testy te nie potwierdzają aktywnego logowania do Gemini
ani pomyślnego wnioskowania przez dostawcę; wymagają one oddzielnie autoryzowanego testu
dymnego w środowisku docelowym.

## Powiązana dokumentacja

- [Protokoły agentów](./AGENT_PROTOCOLS_GUIDE.md)
- [Kontrakty uruchamiania CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Narzędzia CLI](../reference/CLI-TOOLS.md)
- [Serwer A2A](./A2A-SERVER.md)
- [Agenci chmurowi](./CLOUD_AGENT.md)
