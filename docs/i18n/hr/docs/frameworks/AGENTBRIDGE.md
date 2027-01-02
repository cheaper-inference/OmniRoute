# AgentBridge (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge je OmniRoute-ov MITM (Man-in-the-Middle) proxy. On presreće HTTPS promet od IDE AI agenata, bilježi ga u Traffic Inspector i šalje zahtjeve koji imaju mapiranje modela kroz OmniRoute-ov mehanizam za usmjeravanje. Mapiranje modela radi za Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code i otvoreni kod. Za Kiro, AgentBridge presreće samo `api.anthropic.com`, a ne hostove koje Kiro objavljuje. Cursor i Zed samo su za snimanje, a Trae je još pod istragom. §4 sadrži detalje za svakog agenta.

**Lokacija nadzorne ploče:** `/dashboard/tools/agent-bridge`** Grupa bočne trake:** Alati (nakon Cloud Agents)** Vidi također:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — nadzire sav presretnuti promet u stvarnom vremenu; `docs/security/MITM-TPROXY-DECRYPT.md` (git; nije kompajliran u `/docs`) — Linux TPROXY transparentno-dekriptirani način snimanja vođen `/api/tools/agent-bridge/tproxy` rutom.

---

## §1 Pregled

### Što je AgentBridge?

Kada IDE agent (npr. GitHub Copilot, Cursor, Claude Code) uputi API poziv, spaja se izravno na uzvodnog AI pružatelja (OpenAI, Anthropic, itd.). AgentBridge transparentno presreće tu vezu na TLS razini — bez potrebe za bilo kakvom promjenom konfiguracije agenta. Zahtjev čiji model ima spremljeno mapiranje ide na OmniRoute; bilo koji drugi zahtjev nastavlja se izvornom pružatelju nepromijenjen.

To znači da možete:

- **Preusmjerite agenta drugom pružatelju usluga** (za agente koji podržavaju mapiranje, pogledajte §4): Copilot traži OpenAI model? Pošaljite ga na Anthropic Claude, Gemini ili bilo koji od OmniRoute-ovih 590 pružatelja usluga.
- **Primijenite preslikavanja modela** : `gemini-3-flash` → `claude-sonnet-4.7`, bez promjene agenta.
- **Promatrajte sav promet agenata** : svaki presretnuti zahtjev objavljuje se [Prometnom inspektoru](./TRAFFIC_INSPECTOR.md).
- **Primijenite OmniRoute otpornost** : kombinirano usmjeravanje, prekidači strujnog kruga, povratna rješenja i praćenje troškova rade i za mapirane zahtjeve.

### Pozicioniranje nasuprot tržištu

| Značajka               | 9usmjerivač | anti-api | llm-presretač | **OmniRoute AgentBridge** |
| ---------------------- | :---------: | :------: | :-----------: | :-----------------------: |
| Antigravity            |      ✓      |    ✓     |       —       |             ✓             |
| GitHub Copilot         |      ✓      |    ✓     |       —       |             ✓             |
| Kiro (AWS)             |      ✓      |    ✓     |       —       |   Ograničeno (vidi §4)    |
| OpenAI Codex           |      —      |    ✓     |       —       |             ✓             |
| Cursor IDE             |      ✓      |    ✓     |       —       |       Samo snimanje       |
| Zed industrije         |      —      |    ✓     |       —       |       Samo snimanje       |
| Claude Code            |      —      |    —     |       ✓       |             ✓             |
| Otvoreni kod           |      —      |    —     |       ✓       |             ✓             |
| Trae                   |      —      |    —     |       —       |      🔍 Istraživanje      |
| Nadzorna ploča UI      |      ✓      |    ✗     |       ✗       |             ✓             |
| Prometni inspektor     |      ✗      |    ✗     |       ✓       |             ✓             |
| OmniRoute usmjeravanje |      ✗      |    ✗     |       ✗       |             ✓             |
| Mapiranje modela UI    |      ✗      |    ✗     |       ✗       |             ✓             |
| Zaobilazna lista       |      ✗      |    ✗     |       ✓       |             ✓             |
| Upstream CA cert       |      ✗      |    ✗     |       ✓       |             ✓             |

---

## §2 Arhitektura

### 2.1 Pregled komponenti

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

### 2.2 MITM poslužitelj (`src/mitm/server.cjs`)

Jezgreni MITM poslužitelj radi kao Node.js CJS podređeni proces (kako bi se izbjeglo ponovno pisanje postojeće CJS baze kodova). To:

- Sluša na portu 443 (zahtijeva privilegiju ili `authbind`/`setcap`)
- Prima CONNECT tunele od OS (preko `/etc/hosts` DNS preusmjeravanja)
- Generira per-SNI TLS certifikate potpisane od strane AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Rješava ciljnog agenta pomoću zaglavlja hosta putem `targets/index.ts` registra
- Otprema na sloj rukovatelja TypeScript preko HTTP do `http://127.0.0.1:20128`

`TARGET_HOSTS` se učitava iz `DATA_DIR/mitm/targets.json` (napisao ga je `targets/index.ts` pri pokretanju), dopuštajući dinamička ažuriranja bez ponovnog pokretanja CJS poslužitelja.

> **Root-CA model (#6684).** Gornji opis per-SNI-cert-signed-by-a-CA je postojani root-CA model dodan u #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, ponovna upotreba CA/leaf kripto već dokazane za TPROXY u `src/mitm/tproxy/dynamicCert.ts`) — zamjenjuje stariji pojedinačni statički samopotpisani list (`src/mitm/cert/generate.ts`, još uvijek ograničen samo na antigravitacijske hostove) koji goli `server.crt`/`server.key` par na disku označava.** Migracijsko ponašanje** : nova instalacija (bez prethodnog `server.crt`) automatski dobiva root-CA model; instalacija koja je već vjerovala starom statičkom listu nastavlja ga koristiti sve dok operater ne postavi `MITM_ROOT_CA_ENABLED=true` i ponovno ne pokrene most (`src/mitm/cert/migration.ts` je čista funkcija odlučivanja — pouzdani MITM CA koji može potpisati list za** bilo koji** host je materijalno moćniji od starog fiksnog SAN lista, tako da prekidač nikada nije tih za već pouzdanu instalaciju). CA certifikat instalira u isti `omniroute-mitm.crt` trust-store utor koji je koristio stari list (`cert/install.ts::installCaCert`) — nije potrebno čišćenje dvostrukog povjerenja.

### 2.3 Baza rukovatelja (`src/mitm/handlers/base.ts`)

Svi rukovatelji agenata proširuju `MitmHandlerBase`:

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

Svaki rukovatelj poziva `hookBufferStart()` prije proxyja i `hookBufferUpdate()` kada završi. Ovi guraju `InterceptedRequest` unose u `globalTrafficBuffer` (pogledajte [Prometni inspektor](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registar ciljeva (`src/mitm/targets/`)

Svaki agent ima deklarativnu ciljnu datoteku:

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

Registar (`targets/index.ts`) eksportira `ALL_TARGETS` i emitira `DATA_DIR/mitm/targets.json` pri dizanju.

### 2.5 Popis prolaza i zaobilaženja (`src/mitm/passthrough.ts`)

**Zaobilazna lista** (prvo označeno, s prednostom u odnosu na ciljano podudaranje):

- Zadani obrasci: bankarski hostovi, `.gov.`, OAuth/SSO pružatelji (Okta, Auth0), itd.
- Korisnički uzorci: pohranjeni u DB tablici `agent_bridge_bypass`
- Zaobiđeni hostovi dobivaju transparentni TCP tunel — TLS** nikada dešifrirano**

**Zadana vrijednost prolaza** (nema ciljanog podudaranja i nije u zaobilaznici):

- Također prima TCP tunel — veze se nikada ne prekidaju
- Sprječava AgentBridge da ometa opći HTTPS promet sustava

Prioritet usmjeravanja:

```
bypass list → target match → passthrough
```

### 2.6 Upstream CA certifikat (`src/mitm/upstreamTrust.ts`)

Za korporativna mrežna okruženja s prilagođenim CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Kada je postavljeno, konfigurira `undici`-in globalni dispečer s dodatnim CA certifikatom, dopuštajući AgentBridge da dosegne uzvodne pružatelje putem korporativnih TLS terminacijskih proxyja.

### 2.7 Tajno maskiranje (`src/mitm/maskSecrets.ts`)

Neovisni skener čiste sobe primjenjuje se na tijela zahtjeva i zaglavlja vjerodajnica** prije** ulaze u međuspremnik Traffic Inspector ili bilo koji dnevnik. Izvodi jedan linearni prolaz:

- `sk-` / `ak-` / `pk-` tokeni s prefiksom (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` vjerodajnice, s prvenstvom cijelog tokena
- Generički dugi neprozirni tokeni (≥ 40 znakova), uključujući isprekidane i podstavljene oblike

`sanitizeHeaders()` zadržana imena piše malim slovima, deterministički pridružuje vrijednosti polja, ispušta dijeljeni hop-by-hop/framing denylist (uključujući autentifikaciju proxyja), potpuno redigira `cookie` i `set-cookie` i delegira vrijednosti vjerodajnica skeneru.

---

## §3 Postavljanje

### 3.1 Start/stop MITM poslužitelj

Koristite AgentBridge karticu poslužitelja na `/dashboard/tools/agent-bridge`:

| Akcijski                      | Opis                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pokrenite poslužitelj         | Pokreće `src/mitm/server.cjs` na portu 443. Pod root-CA modelom stvara `ca.crt` pri prvom pokretanju i vjeruje aktivnom certifikatu kada je dostupna sudo lozinka                                                                                                                                                                                                      |
| Zaustavi poslužitelj          | Graciozno isključuje podređeni proces                                                                                                                                                                                                                                                                                                                                  |
| Ponovno pokrenite poslužitelj | Zaustavi + start (preuzima promjene cilja i regenerirani certifikat)                                                                                                                                                                                                                                                                                                   |
| Povjerenje Cert               | Instalira aktivni certifikat u OS pouzdanu pohranu: `DATA_DIR/mitm/ca.crt` pod root-CA modelom, `DATA_DIR/mitm/server.crt` na naslijeđenoj instalaciji                                                                                                                                                                                                                 |
| Preuzmite Cert                | Preuzima aktivni certifikat za ručnu instalaciju (`omniroute-mitm-ca.crt` = `ca.crt` ili `omniroute-mitm.crt` = `server.crt` na naslijeđenoj instalaciji)                                                                                                                                                                                                              |
| Ponovno generiraj Cert        | Nikada ne mijenja model certifikata. Legacy-leaf instalacija: kuje novi `server.crt`/`server.key` (ponovno pokrenite poslužitelj da ga posluži). Root-CA model: rotira `ca.crt`/`ca.key`, odbijeno dok poslužitelj radi; pouzdani stari CA je prvi nepouzdan (potrebna je sudo lozinka) ili se rotacija prekida. Klijenti nakon toga ponovno moraju vjerovati novom CA |

### 3.2 Vjerujte certifikatu

OS mora vjerovati AgentBridge CA certifikatu prije nego što IDEs prihvati MITM vezu.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (privjesak za ključeve):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Ili upotrijebite gumb "Trust Cert" na nadzornoj ploči (pokreće odgovarajuću naredbu za vaš OS, uz sudo prompt ako je potrebno).

#### Electron-based IDEs zanemari OS trust store (`NODE_EXTRA_CA_CERTS`)

Neki IDEs — posebno**Antigravity IDE** , i druge Electron / VS aplikacije izvedene iz koda — povezuju vlastito Node.js runtime koje** ne konzultira OS trust store** za odlazni `fetch` /HTTPS. Vjerovanje u CA na razini OS/NSS dovoljno je za IDE-ov native** pozadina** (npr. Go jezični poslužitelj koji koristi paket OS CA. Prijavljeno je da onaj u Antigravity 2.25.0 na macOS odbija CA kojem vjeruje OS, pogledajte Poznata ograničenja u §5), ali**Electron sučelje** i dalje neće uspjeti TLS — pojavljuje se kao da je aplikacija _odjavljena_ ili prikazuje _"pogrešku veze"_ iako MITM zapisnik pokazuje pozive pokretanja pozadine koji vraćaju `200`. Potrebna su dva koraka i oba su važna:

1. Izričito usmjerite vrijeme izvođenja na CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Pokrenite IDE iz te ljuske.** Pokretanje s ikone na radnoj površini / Dock / izbornika Start čini** ne** nasljeđuje izvoze ljuske, a `~/.config/environment.d/*.conf` se primjenjuje samo nakon nove grafičke prijave. Potpuno napustite IDE prvi — Electron jednostruko zaključavanje znači da drugo pokretanje samo fokusira postojeći proces, a novo okruženje se zanemaruje.

Gornji korak OS-trust + NSS ostaje neophodan (mrežni stog Chromiuma koji koriste neki tokovi autentifikacije čita pohranu NSS po korisniku i ima vlastite statičke pribadače za `*.googleapis.com` koje nadjačava lokalno pouzdani CA ). `NODE_EXTRA_CA_CERTS` pokriva stazu čvora `fetch` na vrhu.

### 3.3 DNS usmjeravanje

Za svakog agenta kojeg želite presresti, njegov API host(ovi) moraju razriješiti na `127.0.0.1`. AgentBridge automatski upravlja `/etc/hosts` unosima kada prebacite DNS za agenta u čarobnjaku za postavljanje.

Primjeri `/etc/hosts` unosa za GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mapiranje modela

Upotrijebite tablicu mapiranja modela u svakoj kartici agenta za definiranje izvornih → ciljnih mapiranja:

| Izvorni model (nativni agent) | Ciljni model (OmniRoute) |
| ----------------------------- | ------------------------ |
| `gpt-4o`                      | `claude-sonnet-4.7`      |
| `*` (zamjenski znak)          | `claude-haiku-4.7`       |

Zamjenski znak `*` preslikava svaki neprepoznati model u navedeni cilj. Postojano u `agent_bridge_mappings` tablici.

Proxy primjenjuje mapiranja samo na staze navedene u `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), u usporedbi kao cijele staze. Antigravity je iznimka: svaka staza koja sadrži `:generateContent` ili `:streamGenerateContent` odgovara. Svaki drugi zahtjev odlazi agentovom vlastitom davatelju nepromijenjen. Označeni agenti** Samo snimanje** u §4 nemaju takav put: njihovi se zahtjevi pojavljuju u Prometnom inspektoru, ali mapiranje nema učinka na njih.

Za Antigravity, mapiranje spremljeno ovdje ima prednost nad onim koje CLI kodna stranica ili sinkronizacija modela pohranjuje za isti model, a `*` spremljen ovdje nad bilo kojim njihovim. Pokušaj obrazloženja postavljen na stranici koda CLI i dalje se primjenjuje, sve dok se mapiranja Antigravity kartice ponovno ne spreme.

> **Savjet — otkrijte stvarni model agenta IDs.** IDE može poslati nazive modela koji se razlikuju od njegovih UI oznaka i koji se mijenjaju između glavnih verzija. Na primjer**Antigravity 2** šalje `gemini-3.1-pro-low`, `gemini-pro-agent` i `gemini-3.1-flash-lite` preko žice — ne `gemini-2.5-pro` prikazan u starijim dokumentima. Pošaljite jedan chat bez odgovarajućeg mapiranja: MITM bilježi točan dolazni `model:` i prosljeđuje zahtjev. Mapirajte tu literalnu vrijednost, a zatim se sljedeći zahtjev presreće i usmjerava na vaš cilj.

### 3.5 Obavijest o riziku

AgentBridge presreće vjerodajnice (OAuth tokene, API ključeve) koje IDE koristi za autentifikaciju kod uzvodnih pružatelja usluga. Ovo su** maskiran prije prijave** (vidi §2.7), ali su vidljivi sloju MITM OmniRoute. Prva aktivacija svakog agenta prikazuje modalnu obavijest o riziku koja se može odbaciti.

### 3.6 Održavanje i dijagnostika

Kontrolna ploča izlaže a** Održavanje i dijagnostika** kartica (`AgentBridgeMaintenanceCard`, u `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) koja prikazuje operativne MITM rute koje prethodno nisu imale UI. Njegov podnaslov: _"Samotestirajte cjevovod za snimanje, poništite zaostalo stanje sustava i premjestite svoje postavke između strojeva."_ Pomoćnici klijenta kartice žive u `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Gumb                    | Ruta                                   | Što radi                                                                                                                                                                             |
| ----------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Dijagnosticirati**    | `GET /api/tools/agent-bridge/diagnose` | Pokreće samoprovjeru cjevovoda za snimanje i prikazuje izvješće o provjeri (✓/✗ + savjet za ispravljanje).                                                                           |
| **Popravak**            | `POST /api/tools/agent-bridge/repair`  | Poništava oštećeno stanje MITM sustava ( lažni unosi DNS, root CA, proxy sustava) koje je ostavilo pad ili SIGKILL. Idempotentni — javlja "Ništa za popraviti" kada je stanje čisto. |
| **Ukloni CA**           | `DELETE /api/tools/agent-bridge/cert`  | Poništava povjerenje i uklanja MITM root CA iz OS trust store (eksplicitno, idempotentno). Prikazuje se samo kada je CA trenutno pouzdan; zahtijeva umetnuti "Ukloniti CA?" potvrda. |
| **Izvoz konfiguracije** | `GET /api/tools/agent-bridge/config`   | Preuzima prijenosnu konfiguraciju JSON (pogledajte §3.7).                                                                                                                            |
| **Uvezi konfiguraciju** | `POST /api/tools/agent-bridge/config`  | Učitava prethodno izvezenu konfiguraciju JSON (pogledajte §3.7).                                                                                                                     |

Svaka kartica agenta također ima svoju** Vrati zadano** gumb (`POST /api/tools/agent-bridge/agents/{id}/reset`) — poništavanje po agentu jednim klikom koje poništava lažiranje samo hostova tog agenta, briše njegova spremljena mapiranja modela i poništava njegovo `dns_enabled`/`setup_completed` stanje, tako da IDE ponovno razgovara sa stvarnim uzvodnim uređajem nakon potpunog ponovnog pokretanja. To čini** ne** dodirnite dijeljeni MITM poslužitelj ili root CA (ostali agenti i dalje mogu ovisiti o njima) — oni ostaju dostupni putem kartice poslužitelja i** Ukloni CA** akcija gore. Na Windows također pokreće `ipconfig /flushdns`, budući da Windows DNS klijent predmemorira unose host-datoteke i inače neće ispustiti upravo uklonjenu prevaru.

**Dijagnostičke provjere** (`summarizeDiagnostics()` u `src/mitm/inspector/diagnostics.ts`). Ruta pokreće učinkovitu sondu za svaku i ubacuje booleove u čisti sažimač; vraća se jedna `healthy` presuda plus savjet za pogrešku:

| Provjerite ime     | Što potvrđuje                                            | Nagovještaj neuspjeha                                                                                                                        |
| ------------------ | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Proces MITM poslužitelja je aktivan                      | " MITM poslužitelj ne radi. Pokrenite ga s kartice AgentBridge."                                                                             |
| `server-reachable` | MITM poslužitelj prihvaća veze na svom portu (TCP sonda) | " MITM poslužitelj ne prihvaća veze na svom priključku. Provjerite je li priključak slobodan i imate li privilegije za njegovo povezivanje." |
| `cert-exists`      | MITM certifikat je generiran na disku                    | "Još nije generiran MITM certifikat. Generirajte ga na kartici AgentBridge."                                                                 |
| `cert-trusted`     | MITM root CA je u OS trust storeu                        | " OS pohrana ne vjeruje MITM root CA, tako da TLS presretanje neće uspjeti. Vjerujte certifikatu sa AgentBridge kartice."                    |
| `dns-configured`   | Ciljana imena hostova lažirana su u `/etc/hosts`         | "Ciljna imena hostova nisu lažirana u /etc/hosts, tako da promet nikada ne doseže proxy. Omogućite DNS za agente koje želite uhvatiti."      |

**Zastavica države siročadi:** kada stranica otkrije stanje koje je zaostalo nakon rušenja (DNS spoof / CA / system proxy), kartica prikazuje jantarni natpis — _"Prethodna sesija ostavila je stanje sustava (DNS spoof, CA ili system proxy). Pokrenite Repair da biste to očistili."_ — i ističe** Popravak** dugme. `Repair` je analog aplikacijskog sloja ProxyBridge-ove zastave `--cleanup` (delegira `repairMitm()` u `src/mitm/manager.ts`).

> MITM root CA ostaje instaliran na cijelom stop/start kako bi se izbjegle ponovljene sudo upute (isto ponašanje kao mitmproxy/Charles), tako da je njegovo uklanjanje eksplicitno** Ukloni CA** radnju, a ne nešto što se automatski događa nakon zaustavljanja.

### 3.7 Prijenosna konfiguracija import/export

AgentBridge može serijalizirati** operateru podesiv** stanje u verzionirani JSON blob tako da se postava može replicirati na više strojeva. Serijalizator je `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), potvrđen od strane `AgentBridgeConfigSchema`.

Izvoz uključuje točno tri komada (ugrađene zadane postavke su namjerno**NOT** izvozi, tako da se uvoz nikada ne duplira niti se bori s njima):

| Polje            | Izvor                                                            | Bilješke                                                                      |
| ---------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `bypassPatterns` | korisnički definirani obrasci premosnice (`agent_bridge_bypass`) | zadani bank/gov/okta uzorci su isključeni                                     |
| `customHosts`    | Prilagođeni hostovi Traffic Inspector (`inspector_custom_hosts`) | svaki: `{ host, kind: "llm"\|"app"\|"custom", label? }`                       |
| `agentMappings`  | preslikavanja modela po agentu (`agent_bridge_mappings`)         | `{ [agentId]: [{ source, target }] }` za svakog agenta koji ima preslikavanja |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Uvozno ponašanje** (`POST /api/tools/agent-bridge/config`): obrasci zaobilaženja i preslikavanja po agentima** zamijeniti na veliko** ; dodaju se prilagođeni hostovi** idempotentno** (`INSERT OR IGNORE`). Datoteka koja mapira isti model više puta za jednog agenta odbija se sa `400` i ništa se ne pohranjuje. U odgovoru se navodi koliko je od svakog primijenjeno:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Što je**NOT** u konfiguraciji: stanje rada poslužitelja, staze certifikata, DNS stanje po agentu, uzvodna CA staza i TPROXY postavke — to su host/runtime stanje, a ne prijenosne postavke.

---

## §4 Referenca po agentu

| #   | Agent              | Status            | Domaćini su presreli                                               | Mapiranje modela odnosi se na                                               | Vrsta autentifikacije |
| --- | ------------------ | ----------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------------------- |
| 1   | **Antigravity**    | ✅ podržano       | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth        |
| 2   | **Kiro (AWS)**     | Ograničeno (1)    | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4             |
| 3   | **GitHub Copilot** | ✅ podržano       | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth          |
| 4   | **OpenAI Codex**   | ✅ podržan (2)    | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | ključ OpenAI          |
| 5   | **Cursor IDE**     | Samo snimanje (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth          |
| 6   | **Zed industrije** | Samo snimanje (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth             |
| 7   | **Claude Code**    | ✅ podržan (1)    | `api.anthropic.com` (uključenje)                                   | `/v1/messages`                                                              | ključ Anthropic       |
| 8   | **Otvoreni kod**   | ✅ podržano       | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` pod `/zen/v1` i `/zen/go/v1` | ključ API             |
| 9   | **Trae**           | 🔍 Istraživanje   | TBD — vidi §8                                                      | —                                                                           | TBD                   |
| 10  | **GHE Copilot**    | ✅ podržan (5)    | domaćini vaše GHE Copilot veze                                     | iste staze kao GitHub Copilot                                               | GitHub OAuth          |

Stupac mapiranja je provjeren slanjem svake staze kroz proxy s lažnim poslužiteljima, a ne s vlastitim aplikacijama agenata.

1. Kiro i Claude Code dijele `api.anthropic.com`. Zahtjev čiji `User-Agent` počinje sa `claude-cli/` ili `claude-code/` pripada Claude Code; bilo koji drugi zahtjev tom hostu pripada Kiro. Dok Claude Code kartica nema preslikavanje s ciljem, Claude Code koristi preslikavanja Kiro kartice, tako da njihovo zaustavljanje za Claude Code zahtijeva brisanje obje kartice. Kiro-ova vlastita [dokumentacija vatrozida](https://kiro.dev/docs/privacy-and-security/firewalls/) ne navodi `api.anthropic.com`; navodi `runtime.<region>.kiro.dev` i `q.<region>.amazonaws.com`, koje AgentBridge ne presreće.
2. samo HTTP zahtjevi. Codex prvo pokušava WebSocket ; proxy ga odbija sa `426`, a Codex zatim koristi HTTP za sesiju (pročitajte u izvoru Codex 0.180.0). Zstd tijelo koje se širi preko 16 MiB nije mapirano.
3. Cursor IDE razgovara sa `api2.cursor.sh` preko Connect/gRPC protobuf, koji proxy ne čita.
4. OmniRoute vlastiti Zed pružatelj poziva `cloud.zed.dev`, koji AgentBridge ne presreće.
5. **Pokrenite DNS** ne dodaje te hostove u `/etc/hosts` jer agent nema fiksni host. Sami dodajte unose.

### Koraci čarobnjaka za postavljanje (po agentu)

Svaka agentska kartica ima čarobnjaka za postavljanje u 3 koraka:

1. **Provjerite preduvjete** — poslužitelj radi? Vjeruje li se certifikat? IDE instaliran (automatski otkriven)?
2. **Omogući DNS** — Dodaje `/etc/hosts` unose (zahtijeva sudo). Točno pokazuje koji će se redovi dodati.
3. **Modeli karte** — Dodatna tablica mapiranja modela. Zamjenski znakovi prihvaćeni.

### Detekcija agenata

Za agente 1–8, AgentBridge pokušava automatski otkriti IDE instalaciju:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Detekcija koristi staze specifične za OS i binarne provjere (npr. `code --list-extensions | grep github.copilot` za Copilot, `~/.config/antigravity/` za Antigravity).

---

## §5 Sigurnost

### Primijenjena stroga pravila

| Pravilo                           | Primjena                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Sve pogreške rukovatelja saniraju se prije odgovora ili unosa međuspremnika                       |
| **#13** Shell env-passing         | `/etc/hosts` uređivanja koriste `env` opciju — bez interpolacije niza staza                       |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` je LOCAL_ONLY + SPAWN_CAPABLE — povratna petlja nametnuta prije autent |

### Popis zaobilaženja za osjetljive hostove

Zaobilazna lista osigurava da su financijske institucije, OAuth/SSO pružatelji usluga i drugi osjetljivi hostovi** nikada dešifrirano** . Njihov TLS promet prolazi kao prozirni TCP tunel — OmniRoute nikad ne vidi otvoreni tekst.

Zadani uzorci premosnice uključuju:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (usluge sustava Apple)

Uzorci zaobilaženja koje je dodao korisnik pohranjuju se u `agent_bridge_bypass` tablicu i imaju prednost nad svime.

### Tajno maskiranje

primjenjuje se `maskSecrets()` iz `src/mitm/maskSecrets.ts` :

- Na svakom tijelu zahtjeva prije `TrafficBuffer.push()`
- Na svakom zaglavlju prije zapisivanja ili emitiranja

Uzorci: `sk-`/`ak-`/`pk-` prefiksni tokeni, `Bearer` tokeni i generički tokeni ≥ 40 znakova.

### Upstream CA cert

Kada je `AGENTBRIDGE_UPSTREAM_CA_CERT` postavljen, datoteka se čita pri pokretanju. Ako staza postoji, ali je datoteka nečitljiva, AgentBridge bilježi jasnu pogrešku i odbija se pokrenuti (spriječava tihe kvarove TLS u korporativnim okruženjima).

### Poznata ograničenja

- **Port 443 zahtijeva privilegiju** : Na Linux, AgentBridge treba `setcap 'cap_net_bind_service=+ep'` na binarnom čvoru ili pokrenuti preko `authbind`. Čarobnjak za postavljanje prikazuje upute specifične za OS.
- **potrebno ponovno pokretanje IDE** : Nakon DNS preusmjeravanja, IDE se mora ponovno pokrenuti kako bi nova rezolucija hosta stupila na snagu.
- **Tvrdo kodirani OAuth tokeni** : Neki agenti (Kiro, Antigravity) pohranjuju OAuth tokene za osvježavanje lokalno. Oni su transparentni za AgentBridge — i vidi token nositelja u svakom zahtjevu, koji je maskiran prije prijave.
- **Electron sučelja trebaju `NODE_EXTRA_CA_CERTS`** : IDEs čije se sučelje izvodi na paketu Node/Electron runtimea zanemaruje OS/NSS trust store i mora se pokrenuti iz ljuske s postavljenim `NODE_EXTRA_CA_CERTS` om (pogledajte §3.2). Simptom kad nedostaje: IDE backend autentificira (MITM prikazuje `200` s), ali UI ostaje odjavljen.
- **Antigravity 2.25.0 na macOS: jezični poslužitelj ne prihvaća most CA** : u izvješću o Antigravity 2.25.0 (#18016), Go `language_server` ne uspijeva sa `x509: certificate signed by unknown authority` dok `security verify-cert` i `curl` prihvaćaju certifikat mosta na istom stroju. Binarna datoteka nosi ugrađeni Google korijenski popis i nema oznaku za prilagođene korijene. Njegovi nizovi imenuju `ca_cert_path` polje, ali nije pronađeno ništa što ga postavlja. Nije poznat nijedan podržani način da se ta verzija prihvati mosta CA, tako da ga AgentBridge ne može presresti. Druge verzije Antigravity a i druge platforme nisu provjerene.
- **Mapiranje ne može ciljati na pružatelja usluga do kojeg OmniRoute dolazi na hostu agenta** : na primjer Codex preslikan na `codex/` model (`chatgpt.com`), kada OmniRoute radi na stroju čiji je DNS preusmjeren. OmniRoute-ov vlastiti zahtjev se zatim vraća proxyju. Ne uspijeva na certifikatu. Ako je OmniRoute pokrenut sa `NODE_EXTRA_CA_CERTS` koji pokazuje na most CA, zahtjev prolazi ili se ponavlja bez kraja kada se mapira i model koji OmniRoute traži. Karta na pružatelja na drugom hostu.
- **Višestruke instalacije istog IDE su neovisne** : sistemska instalacija (npr. `/usr/share/antigravity/antigravity`) i "puna" instalacija lokalnog korisnika (npr. `~/AntigravityIDE_Full/antigravity-ide`) odvojeni su procesi sa svojim vlastitim vremenima izvođenja — svaki se mora ponovno pokrenuti s umetnutim CA. Identificirajte koji je pokrenut prema njegovom binarnom putu prije ponovnog pokretanja.
- **Identitet je postavljen upitom sustava agenta, a ne preusmjerenim modelom** : kada ponovno mapirate model agenta na drugog pružatelja, odgovor i dalje zahtijeva izvorni identitet agenta (npr. Antigravity odgovara "Pokreće me Gemini") jer IDE to ubacuje u odzivnik sustava. Potvrdite pravi backend u `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), a ne pitajući model tko je to.

---

## §6 Rješavanje problema

### Sukob priključka 443

Ako drugi proces već sluša port 443 (web poslužitelj, VPN, itd.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Ili premjestite drugu uslugu na drugi priključak. sam AgentBridge se ne može pomaknuti: DNS preusmjeravanje šalje hostove agenta na `127.0.0.1`, ali zadržava odredišni port, tako da proxy mora slušati na 443. OmniRoute ga uvijek pokreće tamo, a `MITM_LOCAL_PORT` to ne mijenja.

### Certifikat nije pouzdan

Ako IDE pokazuje TLS pogreške nakon pokretanja AgentBridge:

1. Provjerite je li certifikat instaliran: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) ili `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Neke aplikacije održavaju vlastitu povjerljivu trgovinu (Firefox, Chrome na Linux). Ponovno pokrenite "Trust Cert" i provjerite NSS/Firefox-specific cert store.
3. Ponovno pokrenite IDE nakon pouzdanja — TLS sesije tijekom leta koriste staro stanje pouzdanosti.

### IDE odjavljen/"pogreška veze" unatoč pouzdanom CA

Simptom: nakon preusmjeravanja DNS i vjerovanja CA, otvara se IDE baziran na Electron (npr. Antigravity)** odjavljen** ili pokazuje authentication/connection pogrešku, ali MITM zapisnik pokazuje bootstrap pozive (`loadCodeAssist`, `fetchAvailableModels`, …) koji vraćaju `200`.

Uzrok: IDE** paketno Node/Electron runtime ignorira OS trust store** . Izvorni backend (jezični poslužitelj Go) vjeruje OS CA i autentificira, ali Electron frontend ne — pa UI vjeruje da je izvan mreže.

Ako zapisnik jezičnog poslužitelja (`~/Library/Logs/Antigravity/language_server.log` na macOS) prikazuje `x509: certificate signed by unknown authority`, sama pozadina odbija CA i popravak u nastavku se ne primjenjuje. Pogledajte Poznata ograničenja u §5.

Popravak (oba koraka): izvoz `NODE_EXTRA_CA_CERTS=<ca.crt>`** i ponovno pokrenite IDE iz te ljuske** , a ne iz ikone na radnoj površini. Potpuno napustite IDE prvi — Electron jednostruko zaključavanje znači da drugo pokretanje samo fokusira postojeći proces, a novo okruženje se zanemaruje. Vidi §3.2. Ovo odražava otvoreno uzvodno izvješće gdje samostalni agent radi kroz MITM, ali IDE varijanta ne uspijeva pod istim postavkama.

### DNS se ne razmnožava

Provjerite je li `/etc/hosts` ažuriran:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Isprazni DNS predmemoriju:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE nije otkriven

Automatsko otkrivanje koristi uobičajene putove instalacije. Ako otkrivanje ne uspije, ali IDE je instaliran:

- Provjerite nalazi li se IDE binarna datoteka na nestandardnoj lokaciji
- Čarobnjak za postavljanje i dalje radi greška otkrivanja — samo znači da značka neće prikazivati put instalacije

### Pogreške rukovatelja (uzlazno dohvaćanje nije uspjelo)

Ako AgentBridge presreće, ali svi zahtjevi ne uspiju:

1. Provjerite je li barem jedan pružatelj povezan na `/dashboard/providers`
2. Provjerite zapisnike OmniRoute poslužitelja: `APP_LOG_LEVEL=debug` u `.env`
3. Provjerite pokazuje li `OMNIROUTE_BASE_URL` ispravnu krajnju točku usmjerivača (zadano: `http://127.0.0.1:20128`)

---

## §7 API referenca

Sve rute su `LOCAL_ONLY` (samo povratna petlja, nametnuta prije autentifikacije) i `SPAWN_CAPABLE`. Vidi `src/server/authz/routeGuard.ts`.

Osnovni put: `/api/tools/agent-bridge/`

| metoda              | Put                                            | Opis                                                                                                                                      |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Globalno stanje poslužitelja + po agentu detection/status                                                                                 |
| GET                 | `/api/tools/agent-bridge/agents`               | Popis registriranih agenata (id, ime, domaćini, održivost, stanje)                                                                        |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Stanje jednog agenta (ciljana konfiguracija + otkrivanje + pohranjeno stanje)                                                             |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Ažurirajte `setup_completed` za agenta                                                                                                    |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Pokreni detekciju sonde za agenta (`installed`, `version?`, `path?`)                                                                      |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS za agenta (`{enabled: boolean}`)                                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Preslikavanja modela za agenta                                                                                                            |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Zamijenite preslikavanja modela                                                                                                           |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Vrati zadano: poništi lažiranje DNS ovog agenta, izbriši njegova mapiranja, poništi njegovo stanje (pogledaj §3.6)                        |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart poslužitelj (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                    |
| GET                 | `/api/tools/agent-bridge/cert`                 | Status certifikata (`exists`, `trusted`, `path`)                                                                                          |
| POST                | `/api/tools/agent-bridge/cert`                 | Vjerujte (instalirajte) MITM root CA                                                                                                      |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Ne vjerujte (uklonite) MITM korijen CA — idempotent (vidi §3.6)                                                                           |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Ponovno generirajte aktivni certifikat bez mijenjanja modela certifikata (naslijeđeni list ili rotacija korijenskog CA — pogledajte §3.1) |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Strujanje aktivnog PEM certifikata za preuzimanje (`ca.crt` pod root-CA modelom, `server.crt` na naslijeđenoj instalaciji)                |
| GET                 | `/api/tools/agent-bridge/bypass`               | Popis uzoraka zaobilaženja (`default` + `user`)                                                                                           |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Zamjena korisnički definiranih premosnih uzoraka na veliko; poslužitelj ih čita kada se pokrene                                           |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Uklonite jedan korisnički definiran uzorak premosnice                                                                                     |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Samotestiranje zahvatnog cjevovoda (vidi §3.6)                                                                                            |
| POST                | `/api/tools/agent-bridge/repair`               | Poništavanje napuštenog stanja MITM sustava (pogledajte §3.6)                                                                             |
| GET                 | `/api/tools/agent-bridge/config`               | Izvoz prijenosne konfiguracije JSON (pogledajte §3.7)                                                                                     |
| POST                | `/api/tools/agent-bridge/config`               | Uvoz prijenosne konfiguracije JSON (pogledajte §3.7)                                                                                      |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Konfigurirajte uzvodni CA put                                                                                                             |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Provjera valjanosti + postojanosti uzvodne CA staze                                                                                       |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Samo provjera valjanosti (dry-run) uzvodna CA staza — ne postoji                                                                          |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY transparentno-dešifrirani način snimanja — vidi `docs/security/MITM-TPROXY-DECRYPT.md` (git; nije kompajliran u `/docs`)           |

Pune OpenAPI sheme: `docs/openapi.yaml` → oznaka `AgentBridge`.

---

## §8 Plan puta

### Trae istraga

Trae je relativno novi pomoćnik za AI kodiranje. Prije implementacije rukovatelja:

1. Identificirajte binary/extension u VS kodu / JetBrains tržnicama ili kao samostalnu aplikaciju
2. Hvatajte promet s mitmproxyjem kako biste otkrili API hostove i oblike krajnjih točaka
3. Odredite mehanizam provjere autentičnosti
4. Procijenite go/no-go na temelju TOS i API vidljivosti

Dok se istraga ne završi, kartica Trae na nadzornoj ploči prikazuje značku "Istraga" s vezom "Prijavi održivost". Rukovatelj stub na `src/mitm/handlers/trae.ts` daje strukturiranu `Not yet implemented` pogrešku.

### Zaostali agenti (potreban MITM — nema prilagođene baze URL podrške)

Sljedeći alati ne podržavaju prilagođenu bazu URLs u svojim trenutnim verzijama, što MITM čini jedinim putem presretanja. Procjena održivosti je u tijeku:

- **Windsurf** (Codeium/Cognition)
- **pojačalo** (Izvorni grafikon)
- **Amazon Q / Kiro CLI** (AWS Bedrock — odvojeno od Kiro IDE)
- **Cowork** (Anthropic desktop)

Napomena: GitHub Copilot CLI ≥ v1.0.19 podržava `COPILOT_PROVIDER_BASE_URL` — korištenje izravne konfiguracije umjesto MITM za taj alat.
