# AgentBridge (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge jest proxy MITM (Man-in-the-Middle) OmniRoute. Przechwytuje ruch HTTPS od agentów IDE AI, rejestruje go w Inspektorze ruchu i wysyła żądania posiadające mapowanie modelu poprzez silnik routingu OmniRoute. Mapowanie modelu działa dla Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code i Open Code. W przypadku Kiro AgentBridge przechwytuje tylko `api.anthropic.com`, a nie hosty publikowane przez Kiro. Cursor i Zed służą wyłącznie do przechwytywania, a Trae jest nadal przedmiotem dochodzenia. W §4 znajdują się szczegółowe informacje dotyczące każdego agenta.

**Lokalizacja panelu:** `/dashboard/tools/agent-bridge`** Grupa paska bocznego:** Narzędzia (po agentach w chmurze)** Zobacz także:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — monitoruje cały przechwytywany ruch w czasie rzeczywistym; `docs/security/MITM-TPROXY-DECRYPT.md` (git; nie skompilowany do `/docs`) — tryb przechwytywania Linux TPROXY z przezroczystym deszyfrowaniem sterowany trasą `/api/tools/agent-bridge/tproxy`.

---

## §1 Przegląd

### Co to jest AgentBridge?

Kiedy agent IDE (np. GitHub Copilot, Cursor, Claude Code) wykonuje wywołanie API, łączy się on bezpośrednio z nadrzędnym dostawcą AI (OpenAI, Anthropic itp.). AgentBridge przechwytuje to połączenie w sposób przezroczysty na poziomie TLS — bez konieczności zmiany konfiguracji agenta. Zapytanie, którego model ma zapisane mapowanie trafia do OmniRoute; wszelkie inne żądania są kierowane do pierwotnego dostawcy w niezmienionej formie.

Oznacza to, że możesz:

- **Przekieruj agenta do innego dostawcy** (dla agentów obsługujących mapowanie, patrz §4): Copilot pyta o model OpenAI ? Wyślij go do Anthropic Claude, Gemini lub dowolnego z 590 dostawców OmniRoute.
- **Zastosuj mapowania modelu** : `gemini-3-flash` → `claude-sonnet-4.7`, bez zmiany agenta.
- **Obserwuj cały ruch agentów** : każde przechwycone żądanie jest publikowane dla [Inspektora Ruchu](./TRAFFIC_INSPECTOR.md).
- **Zastosuj odporność OmniRoute** : routing kombinowany, wyłączniki automatyczne, rezerwy i śledzenie kosztów również dla zmapowanych żądań.

### Pozycjonowanie a rynek

| Funkcja                         | 9router | anty-api | przechwytywacz llm | **OmniRoute AgentBridge** |
| ------------------------------- | :-----: | :------: | :----------------: | :-----------------------: |
| Antigravity                     |    ✓    |    ✓     |         —          |             ✓             |
| GitHub Copilot                  |    ✓    |    ✓     |         —          |             ✓             |
| Kiro (AWS)                      |    ✓    |    ✓     |         —          |  Ograniczona (patrz §4)   |
| OpenAI Codex                    |    —    |    ✓     |         —          |             ✓             |
| Cursor IDE                      |    ✓    |    ✓     |         —          |     Tylko przechwytuj     |
| Zed Industries                  |    —    |    ✓     |         —          |     Tylko przechwytuj     |
| Claude Code                     |    —    |    —     |         ✓          |             ✓             |
| Otwórz kod                      |    —    |    —     |         ✓          |             ✓             |
| Trae                            |    —    |    —     |         —          |      🔍 Dochodzenie       |
| Deska rozdzielcza UI            |    ✓    |    ✗     |         ✗          |             ✓             |
| Inspektor ruchu                 |    ✗    |    ✗     |         ✓          |             ✓             |
| OmniRoute routingu              |    ✗    |    ✗     |         ✗          |             ✓             |
| Mapowanie modelu UI             |    ✗    |    ✗     |         ✗          |             ✓             |
| Lista obejść                    |    ✗    |    ✗     |         ✓          |             ✓             |
| Certyfikat CA wyższego szczebla |    ✗    |    ✗     |         ✓          |             ✓             |

---

## §2 Architektura

### 2.1 Przegląd komponentów

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### Serwer 2.2 MITM (`src/mitm/server.cjs`)

Podstawowy serwer MITM działa jako proces potomny Node.js CJS (aby uniknąć przepisywania istniejącej bazy kodu CJS ). To:

- Nasłuchuje na porcie 443 (wymaga uprawnień lub `authbind`/`setcap`)
- Odbiera tunele CONNECT z OS (poprzez przekierowanie `/etc/hosts` DNS )
- Generuje certyfikaty TLS per-SNI podpisane przez AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Rozwiązuje agenta docelowego na podstawie nagłówka hosta za pośrednictwem rejestru `targets/index.ts`
- Wysyłane do warstwy obsługi TypeScript poprzez HTTP do `http://127.0.0.1:20128`

`TARGET_HOSTS` jest ładowany z `DATA_DIR/mitm/targets.json` (napisany przez `targets/index.ts` podczas rozruchu), umożliwiając dynamiczne aktualizacje bez ponownego uruchamiania serwera CJS.

> **Model root-CA (#6684).** Powyższy opis per-SNI-cert-signed-by-a-CA to utrwalony model głównego urzędu certyfikacji dodany w #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, ponowne wykorzystanie kryptografii CA/leaf już sprawdzonej dla TPROXY w `src/mitm/tproxy/dynamicCert.ts`) — zastępuje starszy pojedynczy statyczny liść z podpisem własnym (`src/mitm/cert/generate.ts`, wciąż ograniczony tylko do hostów antygrawitacyjnych), który wskazuje naga para `server.crt`/`server.key` na dysku.** Zachowanie migracyjne** : nowa instalacja (bez wcześniejszej `server.crt`) automatycznie pobiera model głównego urzędu certyfikacji; instalacja, która już zaufała staremu statycznemu liściemu, będzie go używać, dopóki operator nie ustawi `MITM_ROOT_CA_ENABLED=true` i nie zrestartuje mostu (`src/mitm/cert/migration.ts` to czysta funkcja decyzyjna — zaufany MITM CA, który może podpisać liść dla** każdy** host jest znacznie potężniejszy niż stary liść SAN ze stałą siecią, więc przełącznik nigdy nie milczy w przypadku już zaufanej instalacji). Certyfikat CA instaluje się w tym samym gnieździe magazynu zaufanych certyfikatów `omniroute-mitm.crt`, którego używał stary liść (`cert/install.ts::installCaCert`) — Nie jest potrzebne czyszczenie podwójnego zaufania.

### 2.3 Podstawa obsługi (`src/mitm/handlers/base.ts`)

Wszystkie procedury obsługi agentów rozszerzają `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Każdy moduł obsługi wywołuje `hookBufferStart()` przed proxy i `hookBufferUpdate()` po zakończeniu. Wpychają one wpisy `InterceptedRequest` do `globalTrafficBuffer` (patrz [Inspektor ruchu drogowego](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Rejestr celów (`src/mitm/targets/`)

Każdy agent ma deklaratywny plik docelowy:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

Rejestr (`targets/index.ts`) eksportuje `ALL_TARGETS` i emituje `DATA_DIR/mitm/targets.json` podczas rozruchu.

### 2.5 Lista przejść i obejść (`src/mitm/passthrough.ts`)

**Lista obejść** (zaznaczone jako pierwsze, z pierwszeństwem przed dopasowaniem docelowym):

- Domyślne wzorce: hosty bankowe, `.gov.`, dostawcy OAuth/SSO (Okta, Auth0) itp.
- Wzorce użytkownika: przechowywane w tabeli DB `agent_bridge_bypass`
- Ominięte hosty otrzymują przezroczysty tunel TCP — TLS is** nigdy nie odszyfrowany**

**Domyślne przekazywanie** (brak dopasowania celu i brak obejścia):

- Otrzymuje również tunel TCP połączenia — nigdy nie są zrywane
- Zapobiega zakłócaniu przez AgentBridge ogólnego ruchu HTTPS w systemie

Pierwszeństwo routingu:

```
bypass list → target match → passthrough
```

### 2.6 Certyfikat CA wyższego szczebla (`src/mitm/upstreamTrust.ts`)

Dla środowisk sieci korporacyjnych z niestandardowym CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Po ustawieniu konfiguruje globalnego dyspozytora `undici` z dodatkowym certyfikatem CA, umożliwiając AgentBridge dotarcie do dostawców wyższego szczebla za pośrednictwem korporacyjnych serwerów proxy zakończenia TLS.

### 2.7 Sekretne maskowanie (`src/mitm/maskSecrets.ts`)

Niezależny skaner pomieszczeń czystych jest stosowany do treści żądań i nagłówków poświadczeń** zanim** wchodzą do bufora Inspektora ruchu lub dowolnego dziennika. Wykonuje pojedynczy przebieg liniowy:

- Tokeny z przedrostkiem `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- RFC 6750 poświadczenia `Authorization: Bearer <token>`, z pierwszeństwem całego tokenu
- Ogólne, długie, nieprzezroczyste tokeny (≥ 40 znaków), w tym formy kropkowane i wyściełane

`sanitizeHeaders()` zachowuje nazwy małymi literami, deterministycznie łączy wartości tablicy, usuwa współdzieloną listę odrzuconych hop-by-hop/framing (w tym uwierzytelnianie proxy), całkowicie redaguje `cookie` i `set-cookie` oraz deleguje wartości referencji do skanera.

---

## §3 Konfiguracja

### 3.1 Start/stop serwer MITM

Użyj karty serwera AgentBridge w `/dashboard/tools/agent-bridge`:

| Działanie               | Opis                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Uruchom serwer          | Tworzy `src/mitm/server.cjs` na porcie 443. W modelu root-CA tworzy `ca.crt` przy pierwszym uruchomieniu i ufa aktywnemu certyfikatowi, gdy dostępne jest hasło sudo                                                                                                                                                                                                            |
| Zatrzymaj serwer        | Z wdziękiem zamyka proces potomny                                                                                                                                                                                                                                                                                                                                               |
| Uruchom ponownie serwer | Zatrzymaj start + (przechwytuje zmiany docelowe i regeneruje certyfikat)                                                                                                                                                                                                                                                                                                        |
| Certyfikat zaufania     | Instaluje aktywny certyfikat w magazynie zaufanych certyfikatów OS : `DATA_DIR/mitm/ca.crt` w modelu root-CA, `DATA_DIR/mitm/server.crt` w przypadku instalacji ze starszego liścia                                                                                                                                                                                             |
| Pobierz certyfikat      | Pobiera aktywny certyfikat do instalacji ręcznej (`omniroute-mitm-ca.crt` = `ca.crt` lub `omniroute-mitm.crt` = `server.crt` w przypadku instalacji ze starszej wersji liścia)                                                                                                                                                                                                  |
| Certyfikat regeneracji  | Nigdy nie zmienia modelu certyfikatu. Instalacja starszego liścia: tworzy nowy `server.crt`/`server.key` (uruchom ponownie serwer, aby go obsłużyć). Model Root-CA: obraca `ca.crt`/`ca.key`, odrzucany podczas działania serwera; zaufany stary CA jest najpierw niezaufany (wymaga hasła sudo) lub rotacja zostaje przerwana. Klienci muszą później ponownie zaufać nowemu CA |

### 3.2 Zaufaj certyfikatowi

Certyfikat AgentBridge CA musi być zaufany przez OS, zanim IDEs zaakceptuje połączenie MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (brelok):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Lub użyj przycisku „Zaufaj certyfikatowi” na pulpicie nawigacyjnym (uruchamia odpowiednie polecenie dla twojego OS, w razie potrzeby z monitem Sudo).

#### IDEs oparte na elektronach ignoruje magazyn zaufania OS (`NODE_EXTRA_CA_CERTS`)

Zwłaszcza niektóre IDEs —**Antigravity IDE** i inne aplikacje pochodzące z kodu Electron / VS — zawierają własne środowisko wykonawcze Node.js, które** nie konsultuje się ze sklepem zaufania OS** dla ruchu wychodzącego `fetch` /HTTPS. Zaufanie CA na poziomie OS/NSS wystarczy dla rodzimego użytkownika IDE** zaplecze** (np. serwer języka Go, który używa pakietu OS CA. Zgłoszono, że ten w Antigravity 2.25.0 na macOS odrzuca CA zaufany dla systemu operacyjnego, zobacz Znane ograniczenia w §5), ale** interfejs Electron** nadal nie powiedzie się TLS — pojawia się, gdy aplikacja jest _wylogowana_ lub wyświetla _„błąd połączenia”_, mimo że dziennik MITM pokazuje, że wywołania bootstrap backendu zwracają `200`. Wymagane są dwa kroki i oba mają znaczenie:

1. Wskaż wyraźnie środowisko wykonawcze na CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Uruchom IDE z tej powłoki.** Uruchamianie go z ikony na pulpicie / Docka / menu Start działa** nie** dziedziczy eksport powłoki, a `~/.config/environment.d/*.conf` ma zastosowanie tylko po świeżym logowaniu graficznym. Całkowicie wyjdź IDE pierwszej blokady singletonu — Electron co oznacza, że drugie uruchomienie skupia się tylko na istniejącym procesie, a nowe środowisko jest ignorowane.

Powyższy krok OS-trust + NSS pozostaje konieczny (stos sieciowy Chromium używany przez niektóre przepływy uwierzytelniania odczytuje magazyn NSS dla poszczególnych użytkowników i ma własne statyczne piny dla `*.googleapis.com`, które zastępuje lokalnie zaufany CA ). `NODE_EXTRA_CA_CERTS` pokrywa ścieżkę `fetch` węzła znajdującą się na nim.

### 3.3 routingu DNS

Dla każdego agenta, którego chcesz przechwycić, jego hosty API muszą zostać zamienione na `127.0.0.1`. AgentBridge automatycznie zarządza wpisami `/etc/hosts` po przełączeniu DNS na agenta w Kreatorze instalacji.

Przykładowe wpisy `/etc/hosts` dla GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mapowanie modelu

Użyj Tabeli mapowania modelu na każdej karcie agenta, aby zdefiniować mapowania źródłowego celu → :

| Model źródłowy (natywny agent) | Model docelowy (OmniRoute) |
| ------------------------------ | -------------------------- |
| `gpt-4o`                       | `claude-sonnet-4.7`        |
| `*` (dzika karta)              | `claude-haiku-4.7`         |

Symbol wieloznaczny `*` odwzorowuje dowolny nierozpoznany model na określony cel. Utrwalone w tabeli `agent_bridge_mappings`.

Serwer proxy stosuje mapowania tylko do ścieżek wymienionych w `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), w porównaniu z całymi ścieżkami. Antigravity jest wyjątkiem: dowolna ścieżka zawierająca dopasowania `:generateContent` lub `:streamGenerateContent`. Wszelkie inne żądania kierowane są do własnego dostawcy agenta w niezmienionej formie. Agenci oznaczeni** Tylko przechwytuj** w §4 nie mają takiej ścieżki: ich żądania pojawiają się w Inspektorze Ruchu, ale mapowanie nie ma na nie żadnego wpływu.

W przypadku Antigravity mapowanie zapisane tutaj ma pierwszeństwo przed mapowaniem, które strona CLI Code lub synchronizacja modelu przechowuje dla tego samego modelu, a `*` zapisane tutaj przed którymkolwiek z nich. Wysiłek rozumowania ustawiony na stronie CLI Code nadal obowiązuje, dopóki mapowania karty Antigravity nie zostaną ponownie zapisane.

> **Tip — odkryj prawdziwy model agenta IDs.** IDE może wysyłać nazwy modeli, które różnią się od etykiet UI i które zmieniają się pomiędzy głównymi wersjami. Na przykład**Antigravity 2** wysyła `gemini-3.1-pro-low`, `gemini-pro-agent` i `gemini-3.1-flash-lite` przez przewód — nie `gemini-2.5-pro` pokazany w starszych dokumentach. Wyślij jeden czat bez pasującego mapowania: MITM rejestruje dokładnie przychodzące `model:` i przekazuje żądanie. Zamapuj tę wartość literału, a następnie następne żądanie zostanie przechwycone i skierowane do celu.

### 3.5 Informacja o ryzyku

AgentBridge przechwytuje dane uwierzytelniające (tokeny OAuth, klucze API ), których IDE używa do uwierzytelniania u dostawców wyższego szczebla. To są** maskowane przed zalogowaniem** (patrz §2.7), ale są widoczne dla warstwy MITM OmniRoute. Pierwsza aktywacja każdego agenta pokazuje modalne powiadomienie o odrzuconym ryzyku.

### 3.6 Konserwacja i diagnostyka

Pulpit nawigacyjny udostępnia a** Konserwacja i diagnostyka** karta (`AgentBridgeMaintenanceCard`, w `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) wyświetlająca działające trasy MITM, które wcześniej nie miały UI. Jego podtytuł: _„Samodzielnie przetestuj potok przechwytywania, cofnij pozostały stan systemu i przenieś konfigurację między komputerami.”_ Pomocnicy klienta karty mieszkają w `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Przycisk                   | Trasa                                  | Co to robi                                                                                                                                                                                                      |
| -------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Rozpoznać chorobę**      | `GET /api/tools/agent-bridge/diagnose` | Uruchamia autotest potoku przechwytywania i wyświetla raport dotyczący poszczególnych kontroli (wskazówka dotycząca naprawy ✓/✗ + ).                                                                            |
| **Naprawa**                | `POST /api/tools/agent-bridge/repair`  | Cofa osierocony stan systemu MITM (fałszywe wpisy DNS, root CA, systemowe proxy) pozostawiony przez awarię lub SIGKILL. Idempotent — zgłasza „Nie ma nic do naprawy”, gdy stan jest czysty.                     |
| **Usuń CA**                | `DELETE /api/tools/agent-bridge/cert`  | Odrzuca zaufanie i usuwa root MITM CA magazynu zaufanych certyfikatów OS (jawny, idempotentny). Wyświetlane tylko wtedy, gdy CA jest obecnie zaufany; wymaga wbudowanego komunikatu „Usunąć CA?” potwierdzenie. |
| **Eksportuj konfigurację** | `GET /api/tools/agent-bridge/config`   | Pobiera przenośną konfigurację JSON (patrz §3.7).                                                                                                                                                               |
| **Importuj konfigurację**  | `POST /api/tools/agent-bridge/config`  | Przesyła wcześniej wyeksportowaną konfigurację JSON (patrz §3.7).                                                                                                                                               |

Każda karta agenta ma również swoją własną** Przywróć domyślne** przycisk (`POST /api/tools/agent-bridge/agents/{id}/reset`) — cofanie dla każdego agenta jednym kliknięciem, które usuwa sfałszowanie tylko hostów tego agenta, czyści zapisane mapowania modeli i resetuje stan `dns_enabled`/`setup_completed`, dzięki czemu IDE ponownie komunikuje się z prawdziwym serwerem nadrzędnym po pełnym ponownym uruchomieniu. To prawda** nie** dotknij współdzielonego serwera MITM lub root CA (inni agenci mogą w dalszym ciągu na nich polegać) — te pozostają dostępne poprzez kartę serwera i** Usuń CA** akcja powyżej. Na Windows również najlepiej działa `ipconfig /flushdns`, ponieważ klient Windows DNS buforuje wpisy w plikach hostów i w przeciwnym razie nie upuści właśnie usuniętej parodii.

**Kontrole diagnostyczne** (`summarizeDiagnostics()` w `src/mitm/inspector/diagnostics.ts`). Trasa uruchamia efektywną sondę dla każdego i wprowadza wartości logiczne do czystego podsumowania; zwracany jest pojedynczy werdykt `healthy` plus wskazówka dotycząca awarii:

| Sprawdź nazwę      | Co weryfikuje                                                 | Wskazówka dotycząca niepowodzenia                                                                                                                        |
| ------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Proces serwera MITM jest aktywny                              | „Serwer MITM nie jest uruchomiony. Uruchom go z zakładki AgentBridge.”                                                                                   |
| `server-reachable` | Serwer MITM akceptuje połączenia na swoim porcie (sonda TCP ) | „Serwer MITM nie akceptuje połączeń na swoim porcie. Sprawdź, czy port jest wolny i czy masz uprawnienia, aby go powiązać.”                              |
| `cert-exists`      | Certyfikat MITM został wygenerowany na dysku                  | „Nie wygenerowano jeszcze żadnego certyfikatu MITM. Wygeneruj go z zakładki AgentBridge.”                                                                |
| `cert-trusted`     | Korzeń MITM CA znajduje się w magazynie zaufania OS           | „Korzeń MITM CA nie jest zaufany przez magazyn OS, więc przechwycenie TLS nie powiedzie się. Zaufaj certyfikatowi z zakładki AgentBridge.”               |
| `dns-configured`   | Docelowe nazwy hostów są sfałszowane w `/etc/hosts`           | „Docelowe nazwy hostów nie są fałszowane w /etc/hosts, więc ruch nigdy nie dociera do serwera proxy. Włącz DNS dla agentów, których chcesz przechwycić.” |

**Sztandar stanu osieroconego:** gdy strona wykryje stan pozostawiony przez awarię (DNS spoof / CA / proxy systemowe), na karcie zostanie wyświetlony bursztynowy baner — _"Poprzednia sesja pozostawiła stan systemu (DNS spoof, CA lub system proxy). Uruchom naprawę, aby to wyczyścić."_ — i podświetla plik** Naprawa** przycisk. `Repair` jest odpowiednikiem flagi `--cleanup` ProxyBridge w warstwie aplikacji (deleguje do `repairMitm()` w `src/mitm/manager.ts`).

> Korzeń MITM CA jest instalowany w stop/start, aby uniknąć powtarzających się monitów Sudo (tak samo zachowanie jak mitmproxy/Charles), więc usunięcie go jest jawnym** Usuń CA** działanie, a nie coś, co dzieje się automatycznie po zatrzymaniu.

### 3.7 Przenośna konfiguracja import/export

AgentBridge może serializować** Możliwość dostosowania przez operatora** stan do wersjonowanego obiektu BLOB JSON, dzięki czemu konfiguracja może być replikowana na różnych komputerach. Serializatorem jest `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), zatwierdzony przez `AgentBridgeConfigSchema`.

Eksport obejmuje dokładnie trzy elementy (wbudowane wartości domyślne są celowo**NOT** wyeksportowane, więc importowanie nigdy ich nie duplikuje ani nie zwalcza):

| Pole             | Źródło                                                                     | Notatki                                                                      |
| ---------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `bypassPatterns` | zdefiniowane przez użytkownika wzorce obejścia (`agent_bridge_bypass`)     | domyślne wzorce bank/gov/okta są wykluczone                                  |
| `customHosts`    | Hosty niestandardowe Inspektora ruchu drogowego (`inspector_custom_hosts`) | każdy: `{ host, kind: "llm"\|"app"\|"custom", label? }`                      |
| `agentMappings`  | mapowania modelu na agenta (`agent_bridge_mappings`)                       | `{ [agentId]: [{ source, target }] }` dla każdego agenta, który ma mapowania |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Importuj zachowanie** (`POST /api/tools/agent-bridge/config`): wzorce obejścia i mapowania dla poszczególnych agentów** zastąpić hurtowo** ; dodawane są niestandardowe hosty** idempotentnie** (`INSERT OR IGNORE`). Plik, który odwzorowuje ten sam model więcej niż raz dla jednego agenta, jest odrzucany przez `400` i nic nie jest zapisywane. W odpowiedzi podano, ile każdego z nich zostało zastosowanych:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Co jest**NOT** w konfiguracji: stan działania serwera, ścieżki certyfikatów, stan DNS dla agenta, ścieżka CA nadrzędnego i ustawienia TPROXY — są to stan host/runtime, a nie preferencje przenośne.

---

## §4 Odniesienie do agenta

| #   | Agent              | Status                    | Gospodarze przechwyceni                                            | Mapowanie modelu dotyczy                                                    | Typ autoryzacji |
| --- | ------------------ | ------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------------- |
| 1   | **Antigravity**    | ✅ Obsługiwane            | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth  |
| 2   | **Kiro (AWS)**     | Ograniczona (1)           | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4       |
| 3   | **GitHub Copilot** | ✅ Obsługiwane            | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth    |
| 4   | **OpenAI Codex**   | ✅ Obsługiwane (2)        | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | klucz OpenAI    |
| 5   | **Cursor IDE**     | Tylko przechwytuj (3)     | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth    |
| 6   | **Zed Industries** | Tylko przechwytywanie (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth       |
| 7   | **Claude Code**    | ✅ Obsługiwane (1)        | `api.anthropic.com` (opcja)                                        | `/v1/messages`                                                              | klucz Anthropic |
| 8   | **Otwórz kod**     | ✅ Obsługiwane            | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` pod `/zen/v1` i `/zen/go/v1` | klucz API       |
| 9   | **Trae**           | 🔍 Dochodzenie            | TBD — patrz §8                                                     | —                                                                           | TBD             |
| 10  | **GHE Copilot**    | Obsługiwane ✅ (5)        | hosty Twojego połączenia GHE Copilot                               | te same ścieżki co GitHub Copilot                                           | GitHub OAuth    |

Kolumnę mapowania sprawdzono, wysyłając każdą ścieżkę przez serwer proxy z fałszywymi serwerami, a nie z własnymi aplikacjami agentów.

1. Kiro i Claude Code dzielą `api.anthropic.com`. Żądanie, którego `User-Agent` zaczyna się od `claude-cli/` lub `claude-code/` należy do Claude Code; wszelkie inne żądania kierowane do tego hosta należą do Kiro. Chociaż karta Claude Code nie ma mapowania z celem, Claude Code wykorzystuje mapowania karty Kiro, więc zatrzymanie ich dla Claude Code wymaga wyczyszczenia obu kart. [dokumentacja zapory ogniowej](https://kiro.dev/docs/privacy-and-security/firewalls/) Kiro nie zawiera listy `api.anthropic.com`; wyświetla listę `runtime.<region>.kiro.dev` i `q.<region>.amazonaws.com`, których AgentBridge nie przechwytuje.
2. Tylko żądania HTTP. Codex najpierw próbuje WebSocket ; proxy odrzuca to za pomocą `426`, a następnie Codex używa HTTP w sesji (czytaj w źródle Codex 0.180.0). Ciało zstd, które rozszerza się powyżej 16 MiB nie jest mapowane.
3. Cursor IDE komunikuje się z `api2.cursor.sh` poprzez Connect/gRPC protobuf, którego serwer proxy nie czyta.
4. Własny dostawca Zed OmniRoute wywołuje `cloud.zed.dev`, którego AgentBridge nie przechwytuje.
5. **Zacznij DNS** nie dodaje tych hostów do `/etc/hosts`, ponieważ agent nie ma stałego hosta. Dodaj wpisy samodzielnie.

### Kroki kreatora konfiguracji (na agenta)

Każda karta agenta posiada 3-etapowy kreator konfiguracji:

1. **Sprawdź wymagania wstępne** Serwer — działa? Certyfikat zaufany? IDE zainstalowany (automatycznie wykryty)?
2. **Włącz DNS** — Dodaje wpisy `/etc/hosts` (wymaga Sudo). Pokazuje dokładnie, które linie zostaną dodane.
3. **Modele map** — Opcjonalna tabela mapowania modelu. Akceptowane są symbole wieloznaczne.

### Wykrywanie agenta

W przypadku agentów 1–8 AgentBridge próbuje automatycznie wykryć instalację IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Wykrywanie wykorzystuje ścieżki specyficzne dla systemu operacyjnego i kontrole binarne (np. `code --list-extensions | grep github.copilot` dla Copilot, `~/.config/antigravity/` dla Antigravity).

---

## §5 Bezpieczeństwo

### Zastosowano twarde zasady

| Reguła                                   | Aplikacja                                                                                                  |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`           | Wszystkie błędy obsługi są oczyszczane przed odpowiedzią lub wejściem do bufora                            |
| **#13** Przekazywanie środowiska powłoki | edycje `/etc/hosts` używają opcji `env` — bez interpolacji ciągów ścieżek                                  |
| **#15 + #17** `isLocalOnlyPath()`        | `/api/tools/agent-bridge/` to LOCAL_ONLY + SPAWN_CAPABLE — pętla zwrotna wymuszona przed uwierzytelnieniem |

### Lista pomijania dla wrażliwych hostów

Lista obejść zapewnia, że instytucje finansowe, dostawcy OAuth/SSO i inne wrażliwe hosty są** nigdy nie odszyfrowany** . Ich ruch TLS przechodzi przez przezroczysty tunel TCP — OmniRoute nigdy nie widzi zwykłego tekstu.

Domyślne wzorce obejścia obejmują:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (usługi systemowe Apple)

Wzory obejścia dodane przez użytkownika są przechowywane w tabeli `agent_bridge_bypass` i mają pierwszeństwo przed wszystkim.

### Sekretne maskowanie

stosuje się `maskSecrets()` z `src/mitm/maskSecrets.ts` :

- Na każde żądanie treść przed `TrafficBuffer.push()`
- W każdym nagłówku przed zalogowaniem lub transmisją

Wzory: tokeny prefiksu `sk-`/`ak-`/`pk-`, tokeny `Bearer` i tokeny ogólne ≥ 40 znaków.

### Certyfikat CA wyższego szczebla

Kiedy `AGENTBRIDGE_UPSTREAM_CA_CERT` jest ustawione, plik jest odczytywany przy uruchomieniu. Jeśli ścieżka istnieje, ale plik jest nieczytelny, AgentBridge rejestruje wyraźny błąd i odmawia uruchomienia (zapobiega cichym awariom TLS w środowiskach korporacyjnych).

### Znane ograniczenia

- **Port 443 wymaga uprawnień** : Na Linux AgentBridge potrzebuje `setcap 'cap_net_bind_service=+ep'` w pliku binarnym Node lub uruchamia się przez `authbind`. Kreator instalacji wyświetla instrukcje specyficzne dla systemu operacyjnego.
- **wymagane ponowne uruchomienie IDE** : Po przekierowaniu DNS należy zrestartować IDE, aby nowa rozdzielczość hosta zaczęła obowiązywać.
- **Zakodowane na stałe tokeny OAuth** : Niektórzy agenci (Kiro, Antigravity) przechowują lokalnie tokeny odświeżania OAuth. Są one przezroczyste dla AgentBridge — widzi token okaziciela w każdym żądaniu, który jest maskowany przed zalogowaniem.
- **Nakładki Electron wymagają `NODE_EXTRA_CA_CERTS`** : IDEs, którego nakładka działa na dołączonym środowisku wykonawczym Node/Electron ignoruje magazyn zaufanych certyfikatów OS/NSS i musi zostać uruchomiony z powłoki z ustawionym zestawem `NODE_EXTRA_CA_CERTS` (patrz §3.2). Objaw braku: backend IDE uwierzytelnia się (MITM pokazuje `200` s), ale UI pozostaje wylogowany.
- **Antigravity 2.25.0 na macOS: serwer językowy nie akceptuje mostu CA** : w raporcie na temat Antigravity 2.25.0 (#18016) Go `language_server` kończy się niepowodzeniem z `x509: certificate signed by unknown authority` podczas gdy `security verify-cert` i `curl` akceptują certyfikat mostu na tej samej maszynie. Plik binarny zawiera wbudowaną listę głównych Google i nie ma flagi dla niestandardowych katalogów głównych. Jego ciągi nazywają pole `ca_cert_path`, ale nie znaleziono niczego, co je ustawia. Nie jest znany żaden obsługiwany sposób, aby ta kompilacja zaakceptowała most CA, więc AgentBridge nie może go przechwycić. Inne wersje Antigravity i inne platformy nie były sprawdzane.
- **Mapowanie nie może być ukierunkowane na dostawcę, do którego OmniRoute dociera na własnym hoście agenta** : na przykład Codex odwzorowany na model `codex/` (`chatgpt.com`), gdy OmniRoute działa na maszynie, której DNS jest przekierowany. Następnie własne żądanie OmniRoute wraca do serwera proxy. Nie udaje się to na certyfikacie. Jeśli OmniRoute zostało uruchomione z `NODE_EXTRA_CA_CERTS` wskazującym na mostek CA, żądanie przechodzi lub powtarza się bez końca, gdy model, o który prosi OmniRoute również jest mapowany. Mapuj do dostawcy na innym hoście.
- **Wiele instalacji tego samego IDE jest niezależnych** : instalacja systemowa (np. `/usr/share/antigravity/antigravity`) i lokalna instalacja „Pełna” dla użytkownika (np. `~/AntigravityIDE_Full/antigravity-ide`) to oddzielne procesy z własnymi czasami wykonawczymi — każdy musi zostać ponownie uruchomiony z wstrzykniętym CA. Przed ponownym uruchomieniem zidentyfikuj, który z nich działa, według ścieżki binarnej.
- **Tożsamość jest ustawiana przez monit systemowy agenta, a nie przez model trasowany** : kiedy ponownie mapujesz model agenta na innego dostawcę, odpowiedź nadal będzie podawać natywną tożsamość agenta (np. Antigravity odpowiada „Jestem zasilany przez Gemini”), ponieważ IDE wstawia to do zachęty systemowej. Potwierdź prawdziwy backend w `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), a nie pytając model, kto to jest.

---

## §6 Rozwiązywanie problemów

### Konflikt portu 443

Jeśli inny proces nasłuchuje już na porcie 443 (serwer WWW, VPN itp.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Lub przenieś drugą usługę na inny port. samo AgentBridge nie może się poruszyć: przekierowanie DNS wysyła hosty agenta do `127.0.0.1`, ale zachowuje port docelowy, więc serwer proxy musi nasłuchiwać na 443. OmniRoute zawsze go tam uruchamia i `MITM_LOCAL_PORT` tego nie zmienia.

### Certyfikat nie jest zaufany

Jeśli IDE pokazuje błędy TLS po uruchomieniu AgentBridge:

1. Sprawdź, czy certyfikat został zainstalowany: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) lub `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Niektóre aplikacje mają własny magazyn zaufania (Firefox, Chrome na Linux). Uruchom ponownie „Trust Cert” i sprawdź magazyn certyfikatów NSS/Firefox-specific.
3. Uruchom ponownie IDE po zaufaniu — w trakcie sesji TLS, używając starego stanu zaufania.

### IDE wylogował się / „błąd połączenia” pomimo zaufanego CA

Objaw: po przekierowaniu DNS i zaufaniu CA otwiera się IDE oparty na elektronach (np. Antigravity)** wylogowany** lub pokazuje błąd authentication/connection, ale dziennik MITM pokazuje wywołania bootstrap (`loadCodeAssist`, `fetchAvailableModels`, …) zwracające `200`.

Przyczyna: IDE** dołączone środowisko wykonawcze Node/Electron ignoruje magazyn zaufania OS** . Natywny backend (serwer języka Go) ufa OS CA i uwierzytelnia się, ale frontend Electron nie obsługuje —, więc UI uważa, że jest offline.

Jeśli dziennik serwera językowego (`~/Library/Logs/Antigravity/language_server.log` na macOS) pokazuje `x509: certificate signed by unknown authority`, backend sam odrzuca CA i poniższa poprawka nie ma zastosowania. Zobacz Znane ograniczenia w §5.

Poprawka (oba kroki): eksportuj `NODE_EXTRA_CA_CERTS=<ca.crt>`** i uruchom ponownie IDE z tej powłoki** , a nie z ikony na pulpicie. Całkowicie wyjdź IDE pierwszej blokady singletonu — Electron co oznacza, że drugie uruchomienie skupia się tylko na istniejącym procesie, a nowe środowisko jest ignorowane. Zobacz §3.2. Odzwierciedla to otwarty raport nadrzędny, w którym samodzielny agent działa poprzez MITM, ale wariant IDE nie działa w tej samej konfiguracji.

### DNS nie jest propagowana

Sprawdź, czy `/etc/hosts` została zaktualizowana:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Opróżnij pamięć DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE nie została wykryta

Automatyczne wykrywanie wykorzystuje typowe ścieżki instalacji. Jeśli wykrycie nie powiedzie się, ale IDE jest zainstalowana:

- Sprawdź, czy plik binarny IDE znajduje się w niestandardowej lokalizacji
- Kreator instalacji nadal działa. Błąd wykrywania — oznacza po prostu, że plakietka nie pokazuje ścieżki instalacji

### Błędy procedury obsługi (pobieranie w górę nie powiodło się)

Jeśli AgentBridge przechwyci, ale wszystkie żądania zawiodą:

1. Sprawdź, czy co najmniej jeden dostawca jest podłączony do `/dashboard/providers`
2. Sprawdź logi serwera OmniRoute : `APP_LOG_LEVEL=debug` w `.env`
3. Sprawdź, czy `OMNIROUTE_BASE_URL` wskazuje właściwy punkt końcowy routera (domyślnie: `http://127.0.0.1:20128`)

---

## §7 API odniesienie

Wszystkie trasy to `LOCAL_ONLY` (tylko pętla zwrotna, wymuszana przed uwierzytelnieniem) i `SPAWN_CAPABLE`. Zobacz `src/server/authz/routeGuard.ts`.

Ścieżka podstawowa: `/api/tools/agent-bridge/`

| Metoda              | Ścieżka                                        | Opis                                                                                                                                           |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Globalny stan serwera + na agenta detection/status                                                                                             |
| GET                 | `/api/tools/agent-bridge/agents`               | Lista zarejestrowanych agentów (identyfikator, nazwa, hosty, żywotność, stan)                                                                  |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Stan jednego agenta (konfiguracja docelowa wykrywanie + stan przechowywany + )                                                                 |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Zaktualizuj `setup_completed` dla agenta                                                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Uruchom sondę wykrywającą agenta (`installed`, `version?`, `path?`)                                                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS dla agenta (`{enabled: boolean}`)                                                                                           |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Mapowania modelu dla agenta                                                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Zamień mapowania modelu                                                                                                                        |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Przywróć domyślne: usuń sfałszowanie DNS tego agenta, wyczyść jego mapowania, zresetuj jego stan (patrz §3.6)                                  |
| POST                | `/api/tools/agent-bridge/server`               | serwer Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                              |
| GET                 | `/api/tools/agent-bridge/cert`                 | Status certyfikatu (`exists`, `trusted`, `path`)                                                                                               |
| POST                | `/api/tools/agent-bridge/cert`                 | Zaufaj (zainstaluj) rootowi MITM CA                                                                                                            |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Nie ufaj (usuń) rootowi MITM CA — idempotent (patrz §3.6)                                                                                      |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Wygeneruj ponownie aktywny certyfikat bez zmiany modelu certyfikatu (starszy liść lub rotacja głównego urzędu certyfikacji — patrz §3.1)       |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Przesyłaj strumieniowo aktywny certyfikat PEM do pobrania (`ca.crt` w modelu root-CA, `server.crt` w przypadku instalacji ze starszego liścia) |
| GET                 | `/api/tools/agent-bridge/bypass`               | Lista wzorców obejścia (`default` + `user`)                                                                                                    |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Hurtowa wymiana zdefiniowanych przez użytkownika wzorców obejścia; serwer czyta je po uruchomieniu                                             |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Usuń pojedynczy wzorzec obejścia zdefiniowany przez użytkownika                                                                                |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autotest rurociągu wychwytującego (patrz §3.6)                                                                                                 |
| POST                | `/api/tools/agent-bridge/repair`               | Cofnij osierocony stan systemu MITM (patrz §3.6)                                                                                               |
| GET                 | `/api/tools/agent-bridge/config`               | Eksportuj przenośną konfigurację JSON (patrz §3.7)                                                                                             |
| POST                | `/api/tools/agent-bridge/config`               | Importuj przenośną konfigurację JSON (patrz §3.7)                                                                                              |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Uzyskaj skonfigurowaną wcześniejszą ścieżkę CA                                                                                                 |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Sprawdź, czy + utrzymuje wcześniejszą ścieżkę CA                                                                                               |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Tylko zweryfikuj (próba próbna) wcześniejsza ścieżka CA — nie utrzymuje się                                                                    |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY tryb przechwytywania przezroczysto-deszyfrujący — patrz `docs/security/MITM-TPROXY-DECRYPT.md` (git; nie skompilowany do `/docs`)       |

Pełne schematy OpenAPI : `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Roadmapa

### Badanie Trae

Trae to stosunkowo nowy asystent AI do kodowania. Przed implementacją handlera:

1. Zidentyfikuj binarium/rozszerzenie w marketplace VS Code / JetBrains lub jako samodzielną aplikację
2. Przechwyć ruch mitmproxy, aby odkryć hosty API i kształty endpointów
3. Ustal mechanizm uwierzytelniania
4. Oceń go/no-go na podstawie TOS i odkrywalności API

Dopóki badanie się nie zakończy, karta Trae w dashboardzie pokazuje badge „Investigating” z linkiem „Report viability”. Stub handlera w `src/mitm/handlers/trae.ts` rzuca ustrukturyzowany błąd `Not yet implemented`.

### Agenty w backlogu (wymagany MITM — brak wsparcia custom base URL)

Poniższe narzędzia w obecnych wersjach nie wspierają custom base URL, więc MITM jest jedyną ścieżką przechwytywania. Ocena viability jest w toku:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — osobno od Kiro IDE)
- **Cowork** (Anthropic desktop)

Uwaga: GitHub Copilot CLI ≥v1.0.19 wspiera `COPILOT_PROVIDER_BASE_URL` — dla tego narzędzia użyj bezpośredniej konfiguracji zamiast MITM.
