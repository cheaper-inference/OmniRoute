# AgentBridge (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge je OmniRoute-ov MITM (Man-in-the-Middle) proxy. Presreće HTTPS saobraćaj od IDE AI agenata, bilježi ga u Traffic Inspector i šalje zahtjeve koji imaju mapiranje modela kroz OmniRoute-ov mehanizam za rutiranje. Mapiranje modela radi za Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code i Open Code. Za Kiro, AgentBridge presreće samo `api.anthropic.com`, ne i hostove koje Kiro objavljuje. Cursor i Zed su samo zarobljeni, a Trae je još uvijek pod istragom. §4 sadrži detalje za svakog agenta.

**Lokacija kontrolne table:** `/dashboard/tools/agent-bridge`** Grupa bočne trake:** Alati (nakon Cloud Agenta)** Vidi također:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — prati sav presretnuti saobraćaj u realnom vremenu; `docs/security/MITM-TPROXY-DECRYPT.md` (git; nije kompajlirano u `/docs`) — Linux TPROXY transparentno-dešifrirajući način hvatanja vođen `/api/tools/agent-bridge/tproxy` rutom.

---

## §1 Pregled

### Šta je AgentBridge?

Kada IDE agent (npr. GitHub Copilot, Cursor, Claude Code) uputi API poziv, on se povezuje direktno na upstream AI provajdera (OpenAI, Anthropic, itd.). AgentBridge transparentno presreće tu vezu na TLS nivou — bez potrebe za promjenom konfiguracije agenta. Zahtjev čiji model ima sačuvano mapiranje ide u OmniRoute; svaki drugi zahtjev ostaje nepromijenjen originalnom provajderu.

To znači da možete:

- **Preusmjerite agenta na drugog provajdera** (za agente koji podržavaju mapiranje, pogledajte §4): Copilot traži OpenAI model? Pošaljite ga Anthropic Claude, Gemini, ili bilo kojem od OmniRoute-ovih 590 provajdera.
- **Primijenite mapiranja modela** : `gemini-3-flash` → `claude-sonnet-4.7`, bez promjene agenta.
- **Posmatrajte sav promet agenta** : svaki presretnuti zahtjev objavljuje se [Saobraćajnom inspektoru](./TRAFFIC_INSPECTOR.md).
- **Primijenite OmniRoute otpornost** : kombinovano rutiranje, prekidači, rezervni dijelovi i praćenje troškova također rade za mapirane zahtjeve.

### Pozicioniranje u odnosu na tržište

| Feature               | 9router | anti-api | llm-presretač | **OmniRoute AgentBridge** |
| --------------------- | :-----: | :------: | :-----------: | :-----------------------: |
| Antigravity           |    ✓    |    ✓     |       —       |             ✓             |
| GitHub Copilot        |    ✓    |    ✓     |       —       |             ✓             |
| Kiro (AWS)            |    ✓    |    ✓     |       —       |   Ograničeno (vidi §4)    |
| OpenAI Codex          |    —    |    ✓     |       —       |             ✓             |
| Cursor IDE            |    ✓    |    ✓     |       —       |       Samo snimanje       |
| Zed Industries        |    —    |    ✓     |       —       |       Samo snimanje       |
| Claude Code           |    —    |    —     |       ✓       |             ✓             |
| Otvorite kod          |    —    |    —     |       ✓       |             ✓             |
| Trae                  |    —    |    —     |       —       |     🔍 Investigating      |
| Dashboard UI          |    ✓    |    ✗     |       ✗       |             ✓             |
| Saobraćajni inspektor |    ✗    |    ✗     |       ✓       |             ✓             |
| OmniRoute ruting      |    ✗    |    ✗     |       ✗       |             ✓             |
| Mapiranje modela UI   |    ✗    |    ✗     |       ✗       |             ✓             |
| Lista zaobilaženja    |    ✗    |    ✗     |       ✓       |             ✓             |
| Upstream CA cert      |    ✗    |    ✗     |       ✓       |             ✓             |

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

### 2.2 MITM server (`src/mitm/server.cjs`)

Osnovni MITM server radi kao Node.js CJS podređeni proces (da bi se izbjeglo ponovno pisanje postojeće CJS baze koda). To:

- Sluša na portu 443 (zahtijeva privilegiju ili `authbind`/`setcap`)
- Prima CONNECT tunele od OS (preko `/etc/hosts` DNS preusmjeravanja)
- Generira per-SNI TLS certifikate potpisane od strane AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Razrješava ciljnog agenta po zaglavlju Host-a preko `targets/index.ts` registra
- Šalje se sloju rukovaoca TypeScript preko HTTP do `http://127.0.0.1:20128`

`TARGET_HOSTS` se učitava iz `DATA_DIR/mitm/targets.json` (napisao ga `targets/index.ts` pri pokretanju), dozvoljavajući dinamička ažuriranja bez ponovnog pokretanja CJS servera.

> **Root-CA model (#6684).** Gornji opis per-SNI-cert-signed-by-a-CA je postojani root-CA model dodan u #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, ponovna upotreba CA/leaf kriptovalute koja je već dokazana za TPROXY u `src/mitm/tproxy/dynamicCert.ts`) — zamjenjuje stariji pojedinačni statički samopotpisani list (`src/mitm/cert/generate.ts`, antigravity koji je još uvijek opsežan za `server.crt` host bar `server.key` ) par na disku označava.** Migraciono ponašanje** : nova instalacija (bez prethodne `server.crt`) automatski dobija root-CA model; instalacija koja je već vjerovala starom statičkom listu nastavlja ga koristiti sve dok operater ne postavi `MITM_ROOT_CA_ENABLED=true` i ponovo pokrene most (`src/mitm/cert/migration.ts` je čista funkcija odlučivanja — pouzdani MITM CA koji može potpisati list za** bilo koji** host je materijalno moćniji od starog fiksnog SAN lista, tako da prekidač nikada ne miruje za već pouzdanu instalaciju). CA cert instalira u isti `omniroute-mitm.crt` slot skladišta povjerenja koji je koristio stari list (`cert/install.ts::installCaCert`) — nije potrebno čišćenje dvostrukog povjerenja.

### 2.3 Baza rukovaoca (`src/mitm/handlers/base.ts`)

Svi rukovaoci agentima proširuju `MitmHandlerBase`:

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

Svaki rukovalac poziva `hookBufferStart()` prije proxyja i `hookBufferUpdate()` kada je završen. Ovi guraju `InterceptedRequest` unose u `globalTrafficBuffer` (pogledajte [Saobraćajni inspektor](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registar ciljeva (`src/mitm/targets/`)

Svaki agent ima deklarativni ciljni fajl:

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

Registar (`targets/index.ts`) izvozi `ALL_TARGETS` i emituje `DATA_DIR/mitm/targets.json` pri pokretanju.

### 2.5 Lista prolaza i zaobilaženja (`src/mitm/passthrough.ts`)

**Lista zaobilaženja** (provjereno prvo, s prioritetom nad ciljnim podudaranjem):

- Zadani obrasci: bankarski hostovi, `.gov.`, OAuth/SSO provajderi (Okta, Auth0), itd.
- Korisnički obrasci: pohranjeni u DB tablici `agent_bridge_bypass`
- Zaobiđeni hostovi primaju transparentan TCP tunel — TLS je** nikad dešifrovan**

**Passthrough default** (bez mete i nije u zaobilaznici):

- Također prima TCP tunel — veze se nikada ne prekidaju
- Sprečava AgentBridge da ometa opšti sistem HTTPS saobraćaja

Prioritet usmjeravanja:

```
bypass list → target match → passthrough
```

### 2.6 Upstream CA cert (`src/mitm/upstreamTrust.ts`)

Za korporativna mrežna okruženja s prilagođenim CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Kada je postavljeno, konfigurira `undici`-in globalni dispečer s dodatnim CA certifikatom, omogućavajući AgentBridge da dođe do upstream provajdera preko korporativnih TLS proxy proxyja.

### 2.7 Tajno maskiranje (`src/mitm/maskSecrets.ts`)

Nezavisni skener čiste sobe primjenjuje se na tijela zahtjeva i zaglavlja vjerodajnica** prije** ulaze u bafer Traffic Inspector ili bilo koji dnevnik. Izvodi jedan linearni prolaz:

- `sk-` / `ak-` / `pk-` tokeni sa prefiksom (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` vjerodajnice, s prioritetom cijelog tokena
- Generički dugi neprozirni tokeni (≥ 40 znakova), uključujući točkaste i podstavljene oblike

`sanitizeHeaders()` zadržava mala slova, pridružuje vrijednosti niza deterministički, ispušta dijeljenu hop-by-hop/framing denylist (uključujući proxy autentifikaciju), potpuno rediguje `cookie` i `set-cookie` i delegira vrijednosti vjerodajnica skeneru.

---

## §3 Podešavanje

### 3.1 Start/stop MITM server

Koristite AgentBridge serversku karticu na `/dashboard/tools/agent-bridge`:

| Akcija                  | Opis                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pokrenite server        | Pojavljuje `src/mitm/server.cjs` na portu 443. Pod root-CA modelom kreira `ca.crt` pri prvom pokretanju i vjeruje aktivnom certifikatu kada je sudo lozinka dostupna                                                                                                                                                                                                           |
| Zaustavi server         | Graciozno isključuje dječji proces                                                                                                                                                                                                                                                                                                                                             |
| Ponovo pokrenite server | Zaustavi + start (podiže ciljne promjene i regenerirani certifikat)                                                                                                                                                                                                                                                                                                            |
| Trust Cert              | Instalira aktivni certifikat u OS trust store: `DATA_DIR/mitm/ca.crt` pod root-CA modelom, `DATA_DIR/mitm/server.crt` na legacy-leaf instalaciju                                                                                                                                                                                                                               |
| Preuzmite Cert          | Preuzima aktivni certifikat za ručnu instalaciju (`omniroute-mitm-ca.crt` = `ca.crt`, ili `omniroute-mitm.crt` = `server.crt` na legacy-leaf instalaciji)                                                                                                                                                                                                                      |
| Regenerate Cert         | Nikada ne mijenja model certifikata. Instalacija naslijeđenog lista: kuje novi `server.crt`/`server.key` (ponovno pokrenite server da biste ga poslužili). Root-CA model: rotira `ca.crt`/`ca.key`, odbija dok server radi; pouzdani stari CA prvo nije pouzdan (potrebna mu je sudo lozinka), ili je rotacija prekinuta. Klijenti nakon toga moraju ponovo vjerovati novom CA |

### 3.2 Vjerujte certifikatu

AgentBridge CA certifikat mora imati povjerenje od strane OS prije nego što IDEs prihvati MITM vezu.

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

Ili koristite dugme "Poverljivost" na kontrolnoj tabli (pokreće odgovarajuću komandu za vaš OS, sa sudo promptom ako je potrebno).

#### IDEs zasnovan na elektronima ignorira OS skladište povjerenja (`NODE_EXTRA_CA_CERTS`)

Neki IDEs — posebno**Antigravity IDE** , i druge Electron / VS aplikacije izvedene iz koda — povezuju vlastito Node.js vrijeme izvođenja koje** ne konsultuje OS trust store** za odlazni `fetch` /HTTPS. Poverenje CA na OS/NSS nivou je dovoljno za IDE native** backend** (npr. Go jezički server koji koristi OS CA paket. Prijavljeno je da je onaj u Antigravity 2.25.0 na macOS odbio CA kojem je pouzdan OS, pogledajte Poznata ograničenja u §5), ali**Electron frontend** i dalje neće uspjeti TLS — pojavljuje se kao aplikacija koja je _odjavljena_ ili pokazuje _"grešku u vezi"_ iako MITM dnevnik prikazuje backendove bootstrap pozive koji vraćaju `200`. Potrebna su dva koraka i oba su bitna:

1. Eksplicitno usmjerite vrijeme izvođenja na CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Pokrenite IDE iz te školjke.** Pokretanje sa ikone na radnoj površini / Dock / Start menija** ne** naslijediti izvoz ljuske, a `~/.config/environment.d/*.conf` se primjenjuje samo nakon svježe grafičke prijave. Potpuno napustite IDE prvo jednostruko zaključavanje — Electron znači da drugo pokretanje samo fokusira postojeći proces i da se novo okruženje ignoriše.

OS-trust + NSS korak iznad ostaje neophodan (Chromium mrežni stog koji koriste neki auth tokovi čita NSS skladište po korisniku i ima svoje statičke pinove za `*.googleapis.com` koje lokalno pouzdani CA nadjačava). `NODE_EXTRA_CA_CERTS` pokriva putanju čvora `fetch` na vrhu.

### 3.3 DNS rutiranje

Za svakog agenta kojeg želite presresti, njegovi API host(i) moraju se riješiti u `127.0.0.1`. AgentBridge automatski upravlja `/etc/hosts` unosima kada uključite DNS za agenta u čarobnjaku za podešavanje.

Primjer `/etc/hosts` unosa za GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mapiranje modela

Koristite tablicu mapiranja modela u svakoj kartici agenta da definirate izvorna → ciljna mapiranja:

| Izvorni model (urođeni agent) | Ciljni model (OmniRoute) |
| ----------------------------- | ------------------------ |
| `gpt-4o`                      | `claude-sonnet-4.7`      |
| `*` (zamjenski znak)          | `claude-haiku-4.7`       |

Zamjenski znak `*` mapira bilo koji neprepoznati model na navedeni cilj. Zadržao se u `agent_bridge_mappings` tabeli.

Proxy primjenjuje mapiranja samo na putanje navedene u `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), u poređenju sa cijelim putanjama. Antigravity je izuzetak: svaka staza koja sadrži `:generateContent` ili `:streamGenerateContent` podudaranja. Svaki drugi zahtjev ide do vlastitog provajdera agenta nepromijenjen. Agenti označeni** Samo snimanje** u §4 nemaju takvu putanju: njihovi zahtjevi se pojavljuju u Saobraćajnom inspektoru, ali mapiranje nema efekta na njih.

Za Antigravity, mapiranje koje je ovdje sačuvano ima prednost nad onim koje CLI kodna stranica ili sinhronizacija modela pohranjuje za isti model, a `*` sačuvan ovdje nad bilo kojim od njihovih. Napor razmišljanja postavljen na CLI kodnoj stranici se i dalje primjenjuje, sve dok se mapiranja Antigravity kartice ponovo ne sačuvaju.

> **Savjet — otkrijte agentov pravi model IDs.** IDE može poslati imena modela koja se razlikuju od njegovih UI oznaka i koja se mijenjaju između glavnih verzija. Na primjer**Antigravity 2** šalje `gemini-3.1-pro-low`, `gemini-pro-agent` i `gemini-3.1-flash-lite` preko žice — a ne `gemini-2.5-pro` prikazan u starijim dokumentima. Pošaljite jedan razgovor bez odgovarajućeg mapiranja: MITM bilježi tačan dolazni `model:` i prosljeđuje zahtjev. Mapirajte tu literalnu vrijednost, a zatim se sljedeći zahtjev presreće i usmjerava do vašeg cilja.

### 3.5 Obavijest o riziku

AgentBridge presreće vjerodajnice (OAuth tokene, API ključeve) koje IDE koristi za autentifikaciju kod upstream provajdera. Ovo su** maskiran prije logovanja** (vidi §2.7), ali su vidljivi OmniRoute-ovom MITM sloju. Prva aktivacija svakog agenta pokazuje modalnu obavijest o odbacivanju rizika.

### 3.6 Održavanje i dijagnostika

Kontrolna tabla izlaže a** Održavanje i dijagnostika** kartica (`AgentBridgeMaintenanceCard`, u `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) koja prikazuje operativne MITM rute koje ranije nisu imale UI. Njegov podnaslov: _"Samotestirajte cevovod za snimanje, poništite zaostalo stanje sistema i premjestite vaše postavke između mašina."_ Pomoćnici klijenta kartice žive u `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Dugme                   | Ruta                                   | Šta radi                                                                                                                                                                                     |
| ----------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dijagnosticirajte**   | `GET /api/tools/agent-bridge/diagnose` | Pokreće samotestiranje cjevovoda za snimanje i prikazuje izvještaj po provjeri (✓/✗ + savjet za popravku).                                                                                   |
| **Repair**              | `POST /api/tools/agent-bridge/repair`  | Poništava napušteno stanje MITM sistema (DNS lažne unose, root CA, sistemski proxy) koje je ostavilo rušenje ili SIGKILL. Idempotent — prijavljuje "Ništa za popravku" kada je stanje čisto. |
| **Ukloni CA**           | `DELETE /api/tools/agent-bridge/cert`  | Ne vjeruje i uklanja MITM root CA iz OS skladišta povjerenja (eksplicitno, idempotentno). Prikazuje se samo kada je CA trenutno pouzdan; zahtijeva inline "Remove CA?" potvrdu.              |
| **Izvoz konfiguracije** | `GET /api/tools/agent-bridge/config`   | Preuzima portable config JSON (pogledajte §3.7).                                                                                                                                             |
| **Import config**       | `POST /api/tools/agent-bridge/config`  | Učitava prethodno izvezenu konfiguraciju JSON (pogledajte §3.7).                                                                                                                             |

Svaka kartica agenta također ima svoju** Vrati zadano** dugme (`POST /api/tools/agent-bridge/agents/{id}/reset`) — poništenje jednim klikom po agentu koje de-spoofs samo hostove tog agenta, briše njegova sačuvana mapiranja modela i resetuje njegovo `dns_enabled`/`setup_completed` stanje, tako da IDE ponovo razgovara sa stvarnim uzvodnim putem kada se potpuno ponovo pokrene. Ima** ne** dodirnite zajednički MITM server ili root CA (drugi agenti mogu i dalje ovisiti o njima) — oni ostaju dostupni putem kartice servera i** Ukloni CA** radnja iznad. Na Windows u on takođe pokreće `ipconfig /flushdns`, budući da Windows DNS klijent kešira unose datoteka hosta i neće ispustiti upravo uklonjenu lažnu verziju.

**Dijagnostičke provjere** (`summarizeDiagnostics()` u `src/mitm/inspector/diagnostics.ts`). Ruta pokreće efikasnu sondu za svaku i unosi booleove vrijednosti u čisti sabirač; vraća se jedna `healthy` presuda plus savjet za neuspjeh:

| Provjerite ime     | Šta potvrđuje                                       | Nagoveštaj neuspjeha                                                                                                                              |
| ------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Proces MITM servera je aktivan                      | " MITM server ne radi. Pokrenite ga sa AgentBridge kartice."                                                                                      |
| `server-reachable` | MITM server prihvata veze na svom portu (TCP probe) | " MITM server ne prihvata veze na svom portu. Provjerite je li port slobodan i imate li privilegije da ga povežete."                              |
| `cert-exists`      | MITM certifikat je generiran na disku               | "Nijedan MITM certifikat još nije generiran. Generirajte ga na kartici AgentBridge."                                                              |
| `cert-trusted`     | MITM root CA nalazi se u OS skladištu povjerenja    | " MITM root CA nema povjerenje u OS store, tako da TLS presretanje neće uspjeti. Vjerujte certifikatu s kartice AgentBridge."                     |
| `dns-configured`   | Ciljna imena hostova su lažirana u `/etc/hosts`     | "Ciljna imena hostova nisu lažirana u /etc/hosts, tako da saobraćaj nikada ne stiže do proxyja. Omogućite DNS za agente koje želite da uhvatite." |

**Zastava države siročadi:** kada stranica otkrije stanje koje je zaostalo nakon pada (DNS spoof / CA / system proxy), kartica prikazuje žuti baner — _"Prethodna sesija je ostavila stanje sistema iza (DNS spoof, CA ili sistemski proxy). Pokrenite Repair da ga očistite."_ — i ističe** Repair** dugme. `Repair` je analog na nivou aplikacije ProxyBridge-ove `--cleanup` zastavice (delegira `repairMitm()` u `src/mitm/manager.ts`).

> MITM root CA se drži instaliran na stop/start kako bi se izbjeglo ponavljanje sudo upita (isto ponašanje kao mitmproxy/Charles), tako da je njegovo uklanjanje eksplicitno** Ukloni CA** radnju, a ne nešto što se dešava automatski pri zaustavljanju.

### 3.7 Prijenosna konfiguracija import/export

AgentBridge može serijalizirati** operator-podesiv** stanje u verzionisani JSON blob tako da se postavka može replicirati na više strojeva. Serializator je `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), potvrđen od strane `AgentBridgeConfigSchema`.

Izvoz uključuje tačno tri komada (ugrađene zadane postavke su namjerno**NOT** izvezeno, tako da uvoz nikada ne duplira ili se bori protiv njih):

| Polje            | Izvor                                                               | Bilješke                                                                  |
| ---------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `bypassPatterns` | korisnički definirani obrasci zaobilaženja (`agent_bridge_bypass`)  | zadani bank/gov/okta obrasci su isključeni                                |
| `customHosts`    | Prilagođeni hostovi prometnog inspektora (`inspector_custom_hosts`) | svaki: `{ host, kind: "llm"\|"app"\|"custom", label? }`                   |
| `agentMappings`  | mapiranja modela po agentu (`agent_bridge_mappings`)                | `{ [agentId]: [{ source, target }] }` za svakog agenta koji ima mapiranja |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Uvozno ponašanje** (`POST /api/tools/agent-bridge/config`): zaobići obrasce i mapiranja po agentu** zamijeniti veleprodaju** ; prilagođeni hostovi su dodani** idempotentno** (`INSERT OR IGNORE`). Datoteka koja mapira isti model više puta za jednog agenta se odbija sa `400` i ništa se ne pohranjuje. U odgovoru se navodi koliko je svaki od njih primijenjen:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Šta je**NOT** u konfiguraciji: stanje rada servera, staze certifikata, DNS stanje po agentu, uzvodna CA staza i TPROXY postavke — to su host/runtime stanje, a ne prenosive preferencije.

---

## §4 Referenca po agentu

| #   | Agent              | Status            | Domaćini presreli                                                  | Mapiranje modela se odnosi na                                               | Auth type      |
| --- | ------------------ | ----------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | -------------- |
| 1   | **Antigravity**    | ✅ Podržano       | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth |
| 2   | **Kiro (AWS)**     | ograničeno (1)    | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4      |
| 3   | **GitHub Copilot** | ✅ Podržano       | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth   |
| 4   | **OpenAI Codex**   | ✅ Podržano (2)   | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | OpenAI key     |
| 5   | **Cursor IDE**     | Samo snimanje (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth   |
| 6   | **Zed Industries** | Samo snimanje (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth      |
| 7   | **Claude Code**    | ✅ Podržano (1)   | `api.anthropic.com` (opt-in)                                       | `/v1/messages`                                                              | Anthropic key  |
| 8   | **Otvorite kod**   | ✅ Podržano       | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` pod `/zen/v1` i `/zen/go/v1` | API key        |
| 9   | **Trae**           | 🔍 Investigating  | TBD — videti §8                                                    | —                                                                           | TBD            |
| 10  | **GHE Copilot**    | ✅ Podržano (5)   | domaćini vaše GHE Copilot veze                                     | isti putevi kao GitHub Copilot                                              | GitHub OAuth   |

Kolona mapiranja je provjerena slanjem svake putanje kroz proxy sa lažnim serverima, a ne sa vlastitim aplikacijama agenata.

1. Kiro i Claude Code dijele `api.anthropic.com`. Zahtjev čiji `User-Agent` počinje sa `claude-cli/` ili `claude-code/` pripada Claude Code; bilo koji drugi zahtjev tom hostu pripada Kiro. Dok Claude Code kartica nema mapiranje sa ciljem, Claude Code koristi mapiranja Kiro kartice, tako da njihovo zaustavljanje za Claude Code zahtijeva brisanje obje kartice. Kiro-ova vlastita [dokumentacija zaštitnog zida](https://kiro.dev/docs/privacy-and-security/firewalls/) ne navodi `api.anthropic.com`; navodi `runtime.<region>.kiro.dev` i `q.<region>.amazonaws.com`, koje AgentBridge ne presreće.
2. HTTP samo zahtjeva. Codex prvo pokušava WebSocket ; proxy to odbija sa `426`, a Codex zatim koristi HTTP za sesiju (čitaj u izvoru Codex 0.180.0). Zstd tijelo koje se proširuje preko 16 MiB nije mapirano.
3. Cursor IDE razgovara sa `api2.cursor.sh` preko Connect/gRPC protobuf-a, koji proxy ne čita.
4. OmniRoute-ov vlastiti Zed provajder poziva `cloud.zed.dev`, koji AgentBridge ne presreće.
5. **Pokreni DNS** ne dodaje ove hostove u `/etc/hosts`, jer agent nema fiksni host. Dodajte unose sami.

### Koraci čarobnjaka za postavljanje (po agentu)

Svaka kartica agenta ima čarobnjaka za podešavanje u 3 koraka:

1. **Provjerite preduslove** — Server radi? Cert trusted? IDE instaliran (automatski otkriven)?
2. **Omogući DNS** — Dodaje `/etc/hosts` unose (zahtijeva sudo). Pokazuje tačno koje linije će biti dodate.
3. **Modeli mapa** — Opciona tabela mapiranja modela. Zamjenski znakovi prihvaćeni.

### Detekcija agenata

Za agente 1–8, AgentBridge pokušava automatski otkriti IDE instalaciju:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Detekcija koristi puteve specifične za OS i binarne provjere (npr. `code --list-extensions | grep github.copilot` za Copilot, `~/.config/antigravity/` za Antigravity).

---

## §5 Sigurnost

### Primijenjena su stroga pravila

| Pravilo                           | Aplikacija                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Sve greške rukovatelja se saniraju prije odgovora ili unosa međumemorije                        |
| **#13** Shell env-passing         | `/etc/hosts` uređivanja koriste `env` opciju — bez interpolacije nizova putanja                 |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` je LOCAL_ONLY + SPAWN_CAPABLE — povratna petlja nametnuta prije auth |

### Lista zaobilaženja za osjetljive hostove

Lista zaobilaženja osigurava da su finansijske institucije, OAuth/SSO provajderi i drugi osjetljivi domaćini** nikad dešifrovan** . Njihov TLS saobraćaj prolazi kroz providni TCP tunel — OmniRoute nikada ne vidi otvoreni tekst.

Zadani obrasci zaobilaženja uključuju:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (Apple sistemske usluge)

Obrasci zaobilaženja koje je dodao korisnik pohranjeni su u `agent_bridge_bypass` tabeli i imaju prednost nad svime.

### Tajno maskiranje

`maskSecrets()` iz `src/mitm/maskSecrets.ts` se primjenjuje:

- Na svaki zahtjev tijelo prije `TrafficBuffer.push()`
- Na svakom zaglavlju prije evidentiranja ili emitiranja

Obrasci: `sk-`/`ak-`/`pk-` prefiks tokeni, `Bearer` tokeni i generički tokeni ≥ 40 znakova.

### Upstream CA cert

Kada je `AGENTBRIDGE_UPSTREAM_CA_CERT` postavljen, datoteka se čita pri pokretanju. Ako putanja postoji, ali datoteka nije čitljiva, AgentBridge evidentira jasnu grešku i odbija da se pokrene (sprečava tihe TLS kvarove u korporativnim okruženjima).

### Poznata ograničenja

- **Port 443 zahtijeva privilegiju** : Na Linux, AgentBridge treba `setcap 'cap_net_bind_service=+ep'` na binarnom čvoru, ili se izvodi preko `authbind`. Čarobnjak za podešavanje prikazuje uputstva specifična za OS.
- **potrebno je ponovno pokretanje IDE** : Nakon DNS preusmjeravanja, IDE se mora ponovo pokrenuti da bi nova rezolucija hosta stupila na snagu.
- **Čvrsto kodirani OAuth tokeni** : Neki agenti (Kiro, Antigravity) lokalno pohranjuju OAuth tokene za osvježavanje. Oni su transparentni za AgentBridge — on vidi token nosioca u svakom zahtjevu, koji je maskiran prije evidentiranja.
- **Electron frontends treba `NODE_EXTRA_CA_CERTS`** : IDEs čiji frontend radi u paketu Node/Electron runtime zanemaruje OS/NSS skladište povjerenja i mora se pokrenuti iz ljuske sa `NODE_EXTRA_CA_CERTS` skupom (pogledajte §3.2). Simptom kada nedostaje: IDE backend autentifikuje (MITM pokazuje `200` s), ali UI ostaje odjavljen.
- **Antigravity 2.25.0 na macOS: jezički server ne prihvata most CA** : u izvještaju o Antigravity 2.25.0 (#18016), Go `language_server` ne uspijeva sa `x509: certificate signed by unknown authority` dok `security verify-cert` i `curl` prihvataju certifikat za premošćivanje na istoj mašini. Binarna datoteka nosi ugrađenu Google root listu i nema zastavicu za prilagođene korijene. Njegovi nizovi imenuju `ca_cert_path` polje, ali ništa nije pronađeno što bi ga postavilo. Nije poznat podržani način da se ta izgradnja prihvati most CA, tako da ga AgentBridge ne može presresti. Druge Antigravity verzije i druge platforme nisu provjerene.
- **Mapiranje ne može ciljati provajdera kojeg OmniRoute doseže na vlastitom hostu agenta** : na primjer Codex mapiran na `codex/` model (`chatgpt.com`), kada se OmniRoute izvodi na stroju čiji je DNS preusmjeren. OmniRoute-ov vlastiti zahtjev se zatim vraća na proxy. Ne uspijeva na certifikatu. Ako je OmniRoute pokrenut sa `NODE_EXTRA_CA_CERTS` koji pokazuje na most CA, zahtjev prolazi, ili se ponavlja bez kraja kada se mapira i model koji OmniRoute traži. Mapirajte do provajdera na drugom hostu.
- **Višestruke instalacije iste IDE su nezavisne** : sistemska instalacija (npr. `/usr/share/antigravity/antigravity`) i korisnička lokalna "Puna" instalacija (npr. `~/AntigravityIDE_Full/antigravity-ide`) su odvojeni procesi sa svojim vlastitim vremenima izvođenja — svaki se mora ponovo pokrenuti sa ubrizganim CA. Pre ponovnog pokretanja odredite koji se izvodi po svojoj binarnoj putanji.
- **Identitet je postavljen sistemskim promptom agenta, a ne usmjeravanjem modela** : kada ponovo mapirate model agenta na drugog provajdera, odgovor i dalje tvrdi izvorni identitet agenta (npr. Antigravity odgovara "I am powered by Gemini") jer IDE to ubacuje u sistemski prompt. Potvrdite pravi backend u `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), a ne pitajući model ko je to.

---

## §6 Rešavanje problema

### Sukob porta 443

Ako drugi proces već sluša na portu 443 (web server, VPN, itd.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Ili premjestite drugu uslugu na drugi port. sama AgentBridge ne može da se kreće: DNS preusmjeravanje šalje agentove hostove na `127.0.0.1`, ali zadržava odredišni port, tako da proxy mora slušati na 443. OmniRoute ga uvijek pokreće tamo, a `MITM_LOCAL_PORT` to ne mijenja.

### Certifikat nije pouzdan

Ako IDE pokazuje TLS greške nakon pokretanja AgentBridge:

1. Provjerite je li certifikat instaliran: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) ili `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Neke aplikacije održavaju vlastitu prodavnicu povjerenja (Firefox, Chrome na Linux). Ponovo pokrenite "Trust Cert" i provjerite NSS/Firefox-specific cert store.
3. Ponovo pokrenite IDE nakon pouzdanih — TLS sesija tokom leta koriste staro stanje povjerenja.

### IDE se odjavio / "greška veze" uprkos pouzdanom CA

Simptom: nakon preusmjeravanja DNS i povjerenja u CA, otvara se IDE baziran na elektronima (npr. Antigravity)** odjavljen** ili prikazuje authentication/connection grešku, ali MITM dnevnik prikazuje bootstrap pozive (`loadCodeAssist`, `fetchAvailableModels`, …) koji vraćaju `200`.

Uzrok: IDE-ovi** u paketu Node/Electron runtime zanemaruje OS skladište povjerenja** . Izvorni backend (poslužitelj Go jezika) vjeruje OS CA i autentifikuje, ali Electron frontend ne — tako da UI vjeruje da je offline.

Ako dnevnik poslužitelja jezika (`~/Library/Logs/Antigravity/language_server.log` na macOS) pokazuje `x509: certificate signed by unknown authority`, sama pozadina odbija CA i ispravka ispod se ne primjenjuje. Pogledajte Poznata ograničenja u §5.

Popravka (oba koraka): izvoz `NODE_EXTRA_CA_CERTS=<ca.crt>`** i ponovo pokrenite IDE iz te ljuske** , a ne sa ikone na radnoj površini. Potpuno napustite IDE prvo jednostruko zaključavanje — Electron znači da drugo pokretanje samo fokusira postojeći proces i da se novo okruženje ignoriše. Vidi §3.2. Ovo odražava otvoreni upstream izvještaj gdje samostalni agent radi kroz MITM, ali IDE varijanta ne uspijeva pod istim postavljanjem.

### DNS se ne razmnožava

Provjerite je li `/etc/hosts` ažuriran:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Ispraznite DNS keš memoriju:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE nije otkrivena

Automatsko otkrivanje koristi uobičajene instalacijske staze. Ako otkrivanje ne uspije, ali je IDE instaliran:

- Provjerite je li IDE binarni fajl na nestandardnoj lokaciji
- Čarobnjak za postavljanje i dalje radi greška pri otkrivanju — samo znači da značka neće pokazati putanju instalacije

### Greške rukovatelja (upstream dohvat nije uspio)

Ako AgentBridge presretne, ali svi zahtjevi ne uspiju:

1. Provjerite je li barem jedan provajder povezan na `/dashboard/providers`
2. Provjerite zapisnike OmniRoute servera: `APP_LOG_LEVEL=debug` u `.env`
3. Provjerite `OMNIROUTE_BASE_URL` ukazuje na ispravnu krajnju tačku rutera (podrazumevano: `http://127.0.0.1:20128`)

---

## §7 API reference

Sve rute su `LOCAL_ONLY` (samo povratna petlja, nametnuta prije auth) i `SPAWN_CAPABLE`. Vidi `src/server/authz/routeGuard.ts`.

Osnovni put: `/api/tools/agent-bridge/`

| Metoda              | Put                                            | Opis                                                                                                                               |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Globalno stanje servera + po agentu detection/status                                                                               |
| GET                 | `/api/tools/agent-bridge/agents`               | Navedite registrirane agente (id, ime, domaćini, održivost, stanje)                                                                |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Stanje jednog agenta (target config + detection + pohranjeno stanje)                                                               |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Ažurirajte `setup_completed` za agenta                                                                                             |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Pokreni sondu za detekciju agenta (`installed`, `version?`, `path?`)                                                               |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS za agenta (`{enabled: boolean}`)                                                                                |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Preslikavanje modela za agenta                                                                                                     |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Zamijenite mapiranja modela                                                                                                        |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Vrati zadano: poništi lažiranje DNS ovog agenta, obrišite njegova mapiranja, resetirajte njegovo stanje (pogledajte §3.6)          |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart server (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                  |
| GET                 | `/api/tools/agent-bridge/cert`                 | Status certifikata (`exists`, `trusted`, `path`)                                                                                   |
| POST                | `/api/tools/agent-bridge/cert`                 | Vjerujte (instalirajte) MITM root CA                                                                                               |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Ne vjerujete (uklonite) MITM korijen CA — idempotent (pogledajte §3.6)                                                             |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Regenerirajte aktivni certifikat bez promjene modela certifikata (naslijeđeni list ili root-CA rotacija — pogledajte §3.1)         |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Stream aktivni PEM certifikat za preuzimanje (`ca.crt` pod root-CA modelom, `server.crt` na legacy-leaf instalaciji)               |
| GET                 | `/api/tools/agent-bridge/bypass`               | Lista zaobilaznih obrazaca (`default` + `user`)                                                                                    |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Zamijenite korisnički definirane obrasce zaobilaženja na veliko; server ih čita kada se pokrene                                    |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Uklonite jedan korisnički definirani obrazac zaobilaženja                                                                          |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Samotestiranje cevovoda za snimanje (videti §3.6)                                                                                  |
| POST                | `/api/tools/agent-bridge/repair`               | Poništi stanje siročeta MITM sistema (pogledajte §3.6)                                                                             |
| GET                 | `/api/tools/agent-bridge/config`               | Izvezi prijenosnu konfiguraciju JSON (vidi §3.7)                                                                                   |
| POST                | `/api/tools/agent-bridge/config`               | Uvezite prijenosnu konfiguraciju JSON (pogledajte §3.7)                                                                            |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Konfigurirajte uzvodnu CA stazu                                                                                                    |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Potvrda + perzistiranja uzvodno CA putanje                                                                                         |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Samo potvrda (dry-run) uzvodna CA putanja — ne postoji                                                                             |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY transparentno-dešifrirajući način hvatanja — vidi `docs/security/MITM-TPROXY-DECRYPT.md` (git; nije kompajlirano u `/docs`) |

Pune OpenAPI sheme: `docs/openapi.yaml` → oznaka `AgentBridge`.

---

## §8 Plan razvoja

### Istraživanje Trae

Trae je relativno novi AI asistent za kodiranje. Prije implementacije handlera:

1. Identifikujte binarnu datoteku/ekstenziju na VS Code / JetBrains marketima ili kao samostalnu aplikaciju
2. Uhvatite saobraćaj pomoću mitmproxy kako biste otkrili API hostove i oblike endpointa
3. Odredite mehanizam autentifikacije
4. Procijenite go/no-go na osnovu TOS-a i mogućnosti otkrivanja API-ja

Dok se istraživanje ne završi, kartica Trae na kontrolnoj tabli prikazuje značku "Investigating" sa linkom "Report viability". Handler stub na `src/mitm/handlers/trae.ts` baca strukturiranu grešku `Not yet implemented`.

### Backlog agenti (potreban MITM — nema podrške za prilagođeni base URL)

Sljedeći alati ne podržavaju prilagođene base URL-ove u svojim trenutnim verzijama, što čini MITM jedinom putanjom za presretanje. Procjena izvodljivosti je na čekanju:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — odvojeno od Kiro IDE)
- **Cowork** (Anthropic desktop)

Napomena: GitHub Copilot CLI ≥v1.0.19 podržava `COPILOT_PROVIDER_BASE_URL` — koristite direktnu konfiguraciju umjesto MITM-a za taj alat.
