# Remote Mode (Polski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Uruchom `omniroute` CLI na swoim laptopie, podczas gdy sam OmniRoute działa gdzie indziej ( VPS, serwer domowy, inna maszyna w twojej sieci Tailnet). Logujesz się raz za pomocą `omniroute connect` i odtąd polecenia CLI są kierowane na zdalny serwer. — te same polecenia, to samo wyjście, właśnie wykonywane na zdalnym serwerze. Niektóre z nich mogą działać tylko na komputerze, na którym działają: zobacz [Polecenia pozostające na komputerze](#commands-that-stay-on-your-machine).

Nie ma drugiego narzędzia do zainstalowania: tryb zdalny to zwykły `omniroute` CLI plus z zakresem** tokeny dostępu** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Jak to działa

```
Twój laptop                              zdalny OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (hasło → token)            │
│  kontekst: vps     │ ───────────────►  │ generuje token dostępu         │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ każda trasa zarządzania jest   │
│ zapisuje konfig.   │ ◄───────────────  │ sprawdzana wg zakresu tokenu   │
│ LOKALNIE           │                   └───────────────────────────────┘
└────────────────────┘
```

- **Konteksty** przechowują po jednym serwerze (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` przełącza aktywny serwer; `default` oznacza serwer lokalny.
- **Tokeny dostępu** (`oma_live_…`) autoryzują polecenia zarządzania. Różnią się
  od kluczy API do inferencji (`sk-…`, używanych dla `/v1/chat/completions`).
- Po stronie serwera przechowywany jest wyłącznie skrót SHA-256 tokenu. Token w postaci jawnego tekstu jest wyświetlany
  **tylko raz**, podczas tworzenia.

---

## Złączony

### Z hasłem zarządzającym (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Przepływ hasła jest miętowy** administrator** token domyślnie (posiadasz hasło, więc masz już pełną kontrolę). Downscope z `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opcje: `--port <p>` (jeśli host nie ma żadnego), `--name <ctx>` (nazwa kontekstowa), `--scope read|write|admin`. Pełne URL jest honorowane w niezmienionej postaci: `omniroute connect https://omni.example.com`.

Gdy serwer ma włączone uwierzytelnianie dwuskładnikowe w panelu kontrolnym (Ustawienia → Security), samo hasło jest odrzucane: CLI następnie prosi o kod z aplikacji uwierzytelniającej (lub kod odzyskiwania). Podaj to z góry za pomocą `--totp <code>` do użytku nieinteraktywnego.

Przepływ haseł jest zgodny z zasadami logowania w panelu kontrolnym. Gdy OIDC jest jedyną ścieżką logowania lub włączone jest logowanie tylko za pomocą hasła, `omniroute connect` jest odrzucane za pomocą `403` w taki sam sposób, jak logowanie za pomocą hasła do panelu kontrolnego; w trybie tylko hasła nadal działa z poziomu samego hosta. Zamiast tego użyj wstępnie wygenerowanego tokena (następna sekcja).

### Z wstępnie wygenerowanym tokenem

Wygeneruj token o określonym zasięgu na pulpicie nawigacyjnym (lub za pomocą `omniroute tokens create`) i wklej go — bez konieczności podawania hasła:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI sprawdza to poprzez `GET /api/cli/whoami` i zapisuje jako aktywny kontekst.

---

## Zakresy

Trzy poziomy, hierarchiczne (`admin ⊃ write ⊃ read`):

| Zakres  | Można                                                                          |
| ------- | ------------------------------------------------------------------------------ |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`      |
| `write` | Czytać**+** configure/apply — `setup-codex`, `config set`, kombinacje          |
| `admin` | pisać**+** zarządzaj — `tokens` CRUD, dodawaj dostawców, usługi, zasady, oauth |

Serwer określa zakres wymagany przez każdą trasę na podstawie metody HTTP (odczyt `GET` →, zapis mutacji →) plus lista dozwolonych administratora dla wrażliwych powierzchni (mutacje `/api/cli/tokens`, `/api/providers` i `/api/provider-nodes`, `/api/oauth`, `/api/services`,…). Zobacz [Uwierzytelnianie zarządzania](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Token o niewystarczającym zasięgu otrzymuje `403` z jasnym komunikatem.

> Trasy, które odradzają procesy (`/api/services/*`, `/api/mcp/*`, …) pozostają** tylko z pętlą zwrotną** — zdalny token nigdy nie może do nich dotrzeć, niezależnie od zakresu.

---

## Polecenia, które pozostają na Twojej maszynie

Polecenia te działają na bazie danych, plikach lub procesach komputera, na którym działają:

| Rozkaz                                                                                                                                                             | W przypadku serwera zdalnego użyj                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` dociera do kompatybilnego węzła) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                                      |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                         |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                        |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                             |
| `status`                                                                                                                                                           | `health`                                                                |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | to samo polecenie na tym komputerze                                     |

Kiedy nazwiesz zdalny serwer za pomocą `--context` lub `--base-url`, zatrzymają się, niczego nie zmienią i zamiast tego wypiszą polecenie, którego mają użyć. Kiedy pochodzi tylko z aktywnego kontekstu lub ze środowiska, `keys add`, `keys list`, `keys remove` i `providers rotate` również się zatrzymują; inni działają na twojej maszynie i mówią to.

Polecenia `keys add`, `keys list`, `keys remove`, `providers rotate` i `combo` zwracają się do bazy danych twojej maszyny tylko wtedy, gdy celem jest własny serwer twojej maszyny i serwer ten jest wyłączony. Trzy polecenia `keys` robią to również wtedy, gdy serwer nie ma potrzebnej trasy. Własny serwer twojej maszyny oznacza adres zwrotny na `PORT` (domyślnie `20128`), `DASHBOARD_PORT` lub `API_PORT`. Każdy inny port pętli zwrotnej może być tunelem do zdalnego serwera, więc liczy się jako jeden. Nie da się rozróżnić tunelu na jednym z portów twojej maszyny: zamknij go przed uruchomieniem tych poleceń.

Jeśli zmienisz `PORT` po zapisaniu kontekstu, kontekst `default` zachowa stary port i będzie się także liczył jako serwer zdalny. Zapisz kontekst z nowym portem i przełącz się na niego:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Łączenie Antigravity w instalacji zdalnej

Antigravity korzysta z ekranu zgody Google typu firstparty/nativeapp. Google
udostępnia kod autoryzacyjny tylko wtedy, gdy **przekierowanie zwrotne loopback**
(`http://127.0.0.1:<port>/callback`) jest **osiągalne z przeglądarki, w której
zatwierdzane jest logowanie**. W przypadku instalacji na zdalnym VPS ten adres
loopback znajduje się na serwerze, a nie na Twoim komputerze, więc ekran zgody
**zawiesza się na zawsze i nigdy nie zwraca kodu** — standardowy mechanizm awaryjny
„wklej adres URL wywołania zwrotnego” nie ma niczego do wklejenia. (Jest to
ograniczenie po stronie Google: takie samo zawieszenie występuje w każdym proxy,
które korzysta z dołączonego klienta desktopowego Antigravity, nie tylko w
OmniRoute).

Panel wykrywa ten problem, zanim utkniesz: otwarcie **Dostawcy → Antigravity →
Połącz** z adresu innego niż localhost zastępuje ogólny komunikat „skopiuj adres URL
wywołania zwrotnego” dwoma poniższymi rozwiązaniami, w których host i port są już
uzupełnione. (Adres LAN również się liczy — w kontekście tego wywołania zwrotnego
`192.168.x.x` nie jest adresem localhost).

Istnieją dwa obsługiwane sposoby połączenia Antigravity ze zdalnym OmniRoute.

### Opcja A — lokalny pomocnik logowania (zalecane)

Uruchom OAuth na **własnym komputerze**, na którym adres `127.0.0.1` jest osiągalny.
Pomocnik komunikuje się bezpośrednio z Google, dzięki czemu proces wyrażania zgody
może zostać ukończony tam, gdzie wersja dostępna w panelu nie jest w stanie tego
zrobić.

**Jeśli masz już aktywne połączenie** (`omniroute connect <host>`), nie musisz
niczego kopiować — pomocnik sam dostarczy dane uwierzytelniające do tej instalacji:

```bash
# Na Twoim komputerze LOKALNYM (wymaga Node.js i przeglądarki):
omniroute connect 192.168.0.15        # jednorazowo — generuje token kontekstu z uprawnieniami administratora
npx omniroute login antigravity
#   ↳ otwiera ekran zgody Google, przechwytuje wywołanie zwrotne na lokalnym porcie loopback,
#     wymienia je i wysyła dane uwierzytelniające metodą POST do aktywnego kontekstu:
#
#   Połączono Antigravity pod adresem http://192.168.0.15:20128 (połączenie abc123).
#   Nie trzeba niczego wklejać — możesz zamknąć ten terminal.
```

Wysłanie następuje automatycznie, gdy aktywny kontekst wskazuje na inny komputer.
Możesz je wymusić w dowolnym kierunku za pomocą `--push` / `--no-push` albo wskazać
konkretny kontekst za pomocą `--context <name>`.

**Jeśli Twój komputer nie może połączyć się z VPS** (zapora sieciowa, brak SSH,
odizolowane stanowisko), pomocnik nadal zadziała — _potrzebuje_ jedynie dostępu do
Google. Użyj `--no-push` albo po prostu pozwól, aby wysyłanie się nie powiodło:
zamiast odrzucić ukończoną już autoryzację, pomocnik wyświetli blob.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Następnie w **zdalnym** panelu przejdź do: **Dostawcy → Antigravity → Połącz** i wklej
blob `omniroute-cred-v1.…` w polu **Krok 2** (akceptuje ono zarówno adres URL
wywołania zwrotnego, jak i blob danych uwierzytelniających). OmniRoute go zdekoduje,
przeprowadzi proces wdrażania Cloud Code po stronie serwera i trwale zapisze
połączenie.

> Blob zawiera token odświeżania — traktuj go jak hasło. W wariancie z wysyłaniem
> jest przesyłany jednokrotnie przez uwierzytelnione połączenie kontekstu; w wariancie
> z wklejaniem — przez połączenie z panelem. W obu przypadkach jest przechowywany
> w postaci zaszyfrowanej, a po pomyślnym wysłaniu nigdy nie zostaje wyświetlony
> w terminalu.

Flagi: `--no-browser` (wyświetla adres URL zamiast automatycznie go otwierać),
`--port <n>` (ustawia port loopback), `--timeout <ms>`, `--push` / `--no-push`
(nadpisuje automatyczne dostarczanie), `--context <name>` (wskazuje konkretny
kontekst).

### Opcja B — tunel z lokalnym przekierowaniem SSH

Jeśli masz dostęp do VPS przez SSH, przekieruj port panelu tak, aby wywołanie zwrotne
loopback trafiało z powrotem do serwera przez tunel:

```bash
# Na Twoim komputerze LOKALNYM:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# następnie otwórz http://localhost:20128 w LOKALNEJ przeglądarce i połącz Antigravity
# w zwykły sposób — przekierowanie 127.0.0.1:20128/callback dociera teraz do VPS przez SSH.
```

Ponieważ otwierasz panel jako `localhost:20128`, proces wyrażania zgody Google
zostaje ukończony, a wywołanie zwrotne jest dostarczane do serwera przez ten sam
tunel — blob nie jest potrzebny. Nie zamykaj tunelu, dopóki połączenie nie zostanie
oznaczone jako aktywne.

W przeciwieństwie do opisanych poniżej dostawców ze stałym adresem loopback
**wystarczy jedno przekierowanie**: wywołanie zwrotne Antigravity korzysta z portu
samego panelu, więc nie trzeba tunelować drugiego portu specyficznego dla dostawcy.

> W pełni bezobsługową alternatywą (bez pomocnika i bez tunelu) jest skonfigurowanie
> **własnych** webowych danych uwierzytelniających Google OAuth oraz publicznego
> bazowego adresu URL; zobacz zmienne środowiskowe OAuth dostawcy. Dwie powyższe
> opcje nie wymagają dodatkowej konfiguracji Google.

---

## Podłączanie Codex / Grok w przypadku instalacji zdalnej (dostawcy ze stałą pętlą zwrotną)

Codex, xAI (`xai-oauth`) i Grok CLI (`grok-cli`) zarejestruj** naprawił** pętla zwrotna `redirect_uri` z ich nadrzędną aplikacją OAuth. OmniRoute nie może tego zmienić — dostawca zawsze odsyła przeglądarkę na ten sam zakodowany na stałe adres:

| Dostawca    | Naprawiono wywołanie zwrotne, do którego przekierowuje dostawca |
| ----------- | --------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                           |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                               |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                               |

`localhost` oznacza** maszynę z przeglądarką** , podczas gdy serwer wywołań zwrotnych PKCE OmniRoute nasłuchuje na** serwer** pętla zwrotna. Otwórz pulpit nawigacyjny pod adresem LAN takim jak `http://192.168.0.15:20128`, a te dwa adresy nigdy się nie spotykają: kod autoryzacyjny jest dostarczany do `localhost:1455` twojego laptopa, gdzie nic nie nasłuchuje, a dostawca nie loguje się bez wykrycia błędu.

Panel kontrolny wykrywa to przed otwarciem wyskakującego okienka i wyświetla polecenie tunelu, zamiast pozwalać na ciche niepowodzenie logowania (#8046).

### Napraw — do przodu** Zarówno** porty

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Wymagane są dwa przekierowania, a przekierowanie tylko jednego nadal kończy się niepowodzeniem:

- **`20128`** (port panelu kontrolnego) powoduje, że Origin jest true-localhost, co powoduje, że OmniRoute uruchamia serwer wywołań zwrotnych PKCE w ogóle — a LAN Origin nigdy nie dociera do tej gałęzi.
- **`1455`** (stały port wywołania zwrotnego dostawcy) to miejsce, do którego przeglądarka jest odsyłana; musi przejść tunelem do pętli zwrotnej serwera.

Zamień `1455` na `56121`/`56122` podczas podłączania xAI lub Grok CLI i `20128` na rzeczywisty port deski rozdzielczej. Pozostaw tunel otwarty, aż połączenie będzie widoczne jako aktywne.

> **Brak dostępu SSH ?** Codex i Grok CLI również akceptują wklejony token — the** Wklej klucz API** /** Importuj auth.json** w oknie dialogowym łączenia. Ta ścieżka nie ma wywołania zwrotnego pętli, więc działa z dowolnego źródła. Codex dodatkowo akceptuje token czystego dostępu lub obiekt blob sesji `~/.codex/auth.json`. Nieprzezroczysty osobisty token dostępu Codex (`at-...`) trafia do pliku** Token dostępu** patka. Konto jest sprawdzane przed zapisaniem tokena. Token ma ograniczony czas życia i należy go obracać, nawet jeśli wydawca nie oferuje możliwości wygaśnięcia. Usunięcie połączenia lokalnego nie unieważnia tokenu nadrzędnego. Odwołaj to w <https://chatgpt.com/admin/access-tokens>. Jest to zgodność z oficjalnym poświadczeniem dotyczącym zaufanego wdrożenia prywatnego, a nie z poparciem. Dedykowana strona tokenu dostępu opisuje obecnie obszary robocze Business i Enterprise; ogólna dokumentacja uwierzytelniania Codex nadal opisuje Enterprise.

---

## Zarządzanie tokenami

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ wyświetla sekret TYLKO RAZ — skopiuj go od razu
omniroute tokens list                 # zamaskowane: id, nazwa, zakres, prefiks, status, wygaśnięcie
omniroute tokens revoke <id|prefix>   # natychmiastowe unieważnienie
omniroute tokens scopes               # wyjaśnia trzy zakresy
```

Polecenia `tokens` wymagają poświadczenia **admin**. Tokeny możesz też zarządzać w panelu, w sekcji **Settings → Access Tokens** (tworzenie, unieważnianie, kopiowanie jednorazowe). Token nigdy nie może zostać wystawiony z większymi uprawnieniami, niż ma jego twórca. Token `admin` może utworzyć wyłącznie operator — sesja panelu, lokalne CLI na samym serwerze albo `omniroute connect` z hasłem. Poświadczenia maszynowe (token dostępu `admin` albo klucz API z zakresem `manage`/`admin`) mogą wystawiać wyłącznie tokeny `write` i `read`; żądanie od nich `--scope admin` zwraca `403`. Wyłączenie logowania nie otwiera wystawiania: token dostępu dowolnego zakresu jest poświadczeniem, które akceptują trasy zawsze uwierzytelniane, więc anonimowe wywołanie dostaje `401` przy każdym zakresie.

---

## Konfiguracja kodowania CLI ze zdalnego katalogu

`omniroute configure` czyta** aktywny serwer** katalog modeli na żywo i zapisuje konfigurację** twój** maszyna.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Selektor przechowuje tylko model IDs (nigdy URLs ani referencje) w lokalnym pliku `model-preferences.json`, w zakresie kontekstu i celu CLI. Ulubione są wyświetlane przed ostatnimi wyborami; użyj `--unfavorite`, aby usunąć wybrany model z tej listy context/target.

Zapisany profil odwołuje się do klucza wnioskowania poprzez env var (`OMNIROUTE_API_KEY`) — sekret nigdy nie jest zapisywany na dysku. Informacje na temat jednorazowej podstawowej konfiguracji Codex (blok `[model_providers.omniroute]` ) można znaleźć w artykule [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Uruchamianie CLI na pilocie (bez zapisanej konfiguracji)

`omniroute run <target>` honoruje również aktywny kontekst: zdalna baza URL i poświadczenia kontekstu są wstrzykiwane tylko do uruchomionego procesu.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Cele: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (pojedyncze źródło: `bin/cli/cli-manifest.mjs`). Qwen i Gemini działają z tymczasowym odizolowanym domem, który jest usuwany przy wyjściu, więc uruchomienie nigdy nie dotyka — ani nie powoduje wycieków do — twojej osobistej konfiguracji narzędzi.

### Polecenia konfiguracji per-CLI

Każde obsługiwane CLI ma zdalne polecenie konfiguracji (wszystkie honorują aktywny kontekst lub `--remote <url> --api-key <key>`). Narzędzie potrzebuje klucza API, ponieważ token dostępu nie jest przeznaczony dla modeli. Polecenia zapisujące klucz w ustawieniach narzędzia wykorzystują pierwszy z istniejących: `--api-key`, klucz API zapisany w kontekście, `OMNIROUTE_API_KEY`.

| CLI         | Rozkaz                     | Co pisze                                                                                                                                                                        |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profile `~/.codex/<name>.config.toml` (na model)                                                                                                                                |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (na model)                                                                                                                            |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — dostawca kompatybilny z `omniroute` openai z każdym modelem katalogu (uruchom `opencode -m omniroute/<model>`)                             |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (tryb CLI ) + drukuje ustawienia rozszerzenia kodu VS do wklejenia (kompatybilne z OpenAI, Base URL** bez** `/v1`)                   |
| Kod Kilo    | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Kod `kilocode.*` ustawienia — Zgodny z OpenAI, podstawowy URL** z** `/v1`                                                            |
| Kontynuować | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** z** `/v1`, klucz przez `${{ secrets.OMNIROUTE_API_KEY }}`                            |
| Cursor      | `omniroute setup-cursor`   | drukuje kroki w aplikacji (Ustawienia → Modele → Zastąp OpenAI Baza URL** z** `/v1` + klucz + model). konfiguracja Cursor jest nieprzezroczysta tylko dla panelu czatu SQLite — |
| Kod Roo     | `omniroute setup-roo`      | zapisuje Roo import JSON (`~/.omniroute/roo-settings.json`) + ustawia `roo-cline.autoImportSettingsPath` + drukuje kroki UI (kompatybilne z OpenAI, Base URL** z** `/v1`)       |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — `openai-compat` dostawca, `base_url`** z** `/v1`, klucz przez `$OMNIROUTE_API_KEY`                                                               |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** z** `/v1`, klucz odczytany przez Zed z `$OMNIROUTE_API_KEY` (nigdy nie zapisany)     |
| Gęś         | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** bez** `/v1` + `GOOSE_MODEL`) + env przepis                                                             |
| Pomocnik    | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** bez** `/v1` + `model: openai/<id>`) + env przepis (`aider --message --yes`)                                                            |
| Kod Qwen    | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 wpis `modelProviders.openai` + `OMNIROUTE_API_KEY` w `~/.qwen/.env`                                                                                  |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode ma również bogatsze** wtyczka** integracja: `omniroute setup opencode` (teraz zdalnie obsługujący poprzez `--remote`) instaluje `@omniroute/opencode-plugin`. `setup-opencode` to lekka alternatywa kompatybilna z Openai. Do klucza API odwołuje się poprzez `{env:OMNIROUTE_API_KEY}` — nigdy nie jest zapisywany na dysku.
>
> Na OpenCode v2 użyj zamiast tego `@omniroute/opencode-plugin-v2` : ten sam katalog, inna umowa modułu ładującego. Odczytuje klucz z własnego magazynu danych uwierzytelniających OpenCode po podłączeniu integracji, więc zdalna brama w ogóle nie potrzebuje klucza w `opencode.json`.

---

## Zarządzanie kontekstami (przełączanie między serwerami)

A** kontekst** to zapisany serwer (baseUrl + credential + zakres). `omniroute connect` tworzy jeden i aktywuje go; od tego momentu polecenia celują w niego. Zarządzaj i przełączaj się między nimi za pomocą `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Zmień serwery** Polecenia — podążają za aktywnym kontekstem, z wyjątkiem [tych, które pozostają na twoim komputerze](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Wybierz serwer jednego polecenia** bez przełączania. `--context` nadaje nazwę zapisanemu serwerowi, `--base-url` przyjmuje dowolny adres, a `--api-key` jest kluczem do wysłania. Działają przed i po poleceniu:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- Kolejność jest następująca: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, aktywny kontekst. `launch`, `launch-codex`, `fcc-claude` i polecenia `setup-*` nie czytają `OMNIROUTE_BASE_URL`. W poleceniu, które ma również `--port`, `--base-url` i `--context` wygrywają z nim.
- Poświadczenia kontekstu trafiają tylko do serwera tego kontekstu.
- Pusta wartość i niezapisany kontekst są błędami i żadne żądanie nie jest wysyłane.
- Polecenie wysyłające zmianę do innego serwera lub proszące o potwierdzenie, najpierw wypisuje adres na stderr: `Server: https://staging.example.com:20128`. `--quiet` to ukrywa.
- Kilka poleceń używa jednej z tych nazw do czegoś innego. Po `nodes add` `--base-url` jest adresem węzła; po `cost` `--api-key` pokazuje tylko klucz o tej nazwie lub identyfikatorze. Przed poleceniem oba nadal wybierają serwer i klucz.

**Dodaj kontekst ręcznie** (zamiast `connect`), sprawdź lub zmień nazwę:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Usuń kontekst** — prosi o potwierdzenie; przekaż `--yes`, aby go pominąć (wymagane w przypadku skryptów/nieinteraktywnych powłok, które w przeciwnym razie bezpiecznie odrzucają):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) nie może zostać usunięty. Usuwanie aktywnego kontekstu sprowadza się do `default`. Wskazówka: usunięcie kontekstu powoduje jedynie usunięcie** lokalny** zapisane dane uwierzytelniające — unieważniają token na serwerze za pomocą `omniroute tokens revoke <id>`, aby faktycznie zabić dostęp.

**Eksport / import** kontekstach (np. do przenoszenia ich pomiędzy maszynami). Eksporty domyślnie pomijają poświadczenia, w tym poświadczenia przechowywane przez plik zastępczy. Użyj `--include-secrets` jawnie, gdy potrzebna jest przenośna kopia zapasowa zawierająca dane uwierzytelniające:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` rozpoznaje odniesienia do pęku kluczy przed eksportem i kończy się niepowodzeniem, jeśli nie można odczytać żadnego z referencji referencyjnych. `--no-secrets` zawsze ma pierwszeństwo. Pliki eksportu są zapisywane atomowo w trybie `0600`. Traktuj wyraźny eksport zawierający tajemnicę jako materiał tajny. W systemach bezgłowych bez użytecznego pęku kluczy OS, CLI powraca do `config.json` w trybie `0600` i drukuje jednorazowe ostrzeżenie; domyślny eksport pozostaje zredagowany w tym trybie.

---

## Szybki test kompleksowy

Gotowy do skopiowania i wklejenia cykl pozwalający zweryfikować od podstaw konfigurację zdalną — połączenie, utworzenie
tokena o określonym zakresie, skierowanie polecenia, powrót do poprzedniego kontekstu i usunięcie konfiguracji. Zastąp
`192.168.0.15` nazwą hosta/adresem IP swojego serwera (Tailscale, LAN lub publicznym
adresem URL `https://…`).

```bash
# 1. Połącz się (hasło → token administratora zapisany jako kontekst, który staje się aktywny)
omniroute connect 192.168.0.15                 # lub: --key oma_live_xxxx  (bez hasła)
omniroute contexts current                     # wyświetla zdalny serwer i zakres

# 2. Użyj go — polecenia administracyjne są teraz wykonywane na serwerze zdalnym
omniroute tokens create --name laptop --scope read   # utwórz token o węższym zakresie
omniroute tokens list                                 # zamaskowana lista ze zdalnego serwera

# 3. Przełączaj się między kontekstami
omniroute contexts use default                 # → lokalny
omniroute contexts use 192-168-0-15            # → ponownie zdalny (nazwa z `contexts list`)

# 4. Usuń konfigurację. UWAGA: `contexts remove` usuwa tylko LOKALNE dane uwierzytelniające —
#    NIE unieważnia tokena na serwerze. Jeśli chcesz faktycznie odebrać dostęp,
#    najpierw unieważnij token po stronie serwera.
omniroute tokens revoke <id|prefix>            # odbiera dostęp na serwerze
omniroute contexts remove 192-168-0-15 --yes   # usuń lokalny kontekst (nawet jeśli jest aktywny → nastąpi powrót do default), bez pytania
```

> Opcja `--yes` sprawia, że `contexts remove` działa nieinteraktywnie (jest wymagana w skryptach/CI; bez
> niej nieinteraktywna powłoka bezpiecznie odrzuci operację zamiast się zawiesić). Usunięcie
> **aktywnego** kontekstu powoduje automatyczny powrót do `default`.

---

## Uwagi dotyczące bezpieczeństwa

- Token w postaci jawnej jest wyświetlany tylko raz; zapisywany jest wyłącznie skrót SHA-256 (tak samo jak w przypadku kluczy API).
- `omniroute connect` korzysta z tej samej blokady przed atakami brute-force oraz rejestrowania audytowego co logowanie.
- Do transportu preferuj HTTPS lub Tailnet; sam host domyślnie używa `http://`
  dla wygody w sieci LAN/Tailscale — aby użyć TLS, podaj pełny adres URL `https://…`.
- Preferowany lokalny plik kontekstu to `~/.omniroute/config.json` (`chmod 600`),
  zawierający wyłącznie `credentialRef`; sam token jest przechowywany w pęku
  kluczy systemu operacyjnego (`keytar`) i nigdy nie jest wypisywany w logach. Instalacje bez interfejsu
  użytkownika, które nie mają działającego natywnego pęku kluczy, korzystają z tego samego pliku z uprawnieniami `0600`
  jako jawnie wskazanego rozwiązania awaryjnego i jednorazowo wyświetlają
  ostrzeżenie. Po zainstalowaniu backendu pęku kluczy użyj polecenia
  `omniroute contexts migrate --yes`.

---

## Punkty końcowe API (materiał referencyjny)

| Metoda | Trasa                 | Uwierzytelnianie           | Zakres                          |
| ------ | --------------------- | -------------------------- | ------------------------------- |
| POST   | `/api/cli/connect`    | hasło; 2FA, jeśli włączone | — (publiczny, chroniony hasłem) |
| GET    | `/api/cli/whoami`     | token dostępu              | read                            |
| GET    | `/api/cli/tokens`     | token dostępu              | admin                           |
| POST   | `/api/cli/tokens`     | token dostępu              | admin                           |
| DELETE | `/api/cli/tokens/:id` | token dostępu              | admin                           |

Zobacz [openapi.yaml](../openapi.yaml), aby uzyskać pełne schematy.
