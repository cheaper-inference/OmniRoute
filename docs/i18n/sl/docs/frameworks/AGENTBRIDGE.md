# AgentBridge (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge je OmniRoute-jev MITM (Man-in-the-Middle) proxy. Prestreže promet HTTPS od agentov IDE AI, ga zabeleži v prometnem inšpektorju in pošlje zahteve, ki imajo preslikavo modela, prek mehanizma za usmerjanje OmniRoute. Preslikava modela deluje za Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code in odprto kodo. Za Kiro AgentBridge prestreže samo `api.anthropic.com`, ne pa gostiteljev, ki jih Kiro objavi. Cursor in Zed sta samo zajem, Trae pa je še vedno pod preiskavo. §4 vsebuje podrobnosti za vsakega agenta.

**Lokacija nadzorne plošče:** `/dashboard/tools/agent-bridge`** Skupina stranske vrstice:** Orodja (po agentih v oblaku)** Glej tudi:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — spremlja ves prestreženi promet v realnem času; `docs/security/MITM-TPROXY-DECRYPT.md` (git; ni preveden v `/docs`) — Linux TPROXY pregleden način za dešifriranje, ki ga poganja pot `/api/tools/agent-bridge/tproxy`.

---

## §1 Pregled

### Kaj je AgentBridge?

Ko posrednik IDE (npr. GitHub Copilot, Cursor, Claude Code) opravi klic API, se neposredno poveže z zgornjim ponudnikom AI (OpenAI, Anthropic itd.). AgentBridge to povezavo pregledno prestreže na ravni TLS — ne da bi zahtevala kakršno koli spremembo konfiguracije agenta. Zahteva, katere model ima shranjeno preslikavo, gre v OmniRoute; vsaka druga zahteva se nespremenjena nadaljuje pri prvotnem ponudniku.

To pomeni, da lahko:

- **Preusmerite agenta k drugemu ponudniku** (za posrednike, ki podpirajo preslikavo, glejte §4): Copilot zahteva model OpenAI ? Pošljite ga Anthropic Claude, Gemini ali kateremu koli od 590 ponudnikov OmniRoute.
- **Uporabite preslikave modelov** : `gemini-3-flash` → `claude-sonnet-4.7`, brez menjave agenta.
- **Upoštevajte ves promet agentov** : vsaka prestrežena zahteva se objavi [prometnemu inšpektorju](./TRAFFIC_INSPECTOR.md).
- **Uporabite odpornost OmniRoute** : kombinirano usmerjanje, odklopniki, nadomestne možnosti in sledenje stroškov delujejo tudi za preslikane zahteve.

### Pozicioniranje proti trgu

| Funkcija              | 9usmerjevalnik | anti-api | llm-prestreznik | **OmniRoute AgentBridge** |
| --------------------- | :------------: | :------: | :-------------: | :-----------------------: |
| Antigravity           |       ✓        |    ✓     |        —        |             ✓             |
| GitHub Copilot        |       ✓        |    ✓     |        —        |             ✓             |
| Kiro (AWS)            |       ✓        |    ✓     |        —        |     Omejeno (glej §4)     |
| OpenAI Codex          |       —        |    ✓     |        —        |             ✓             |
| Cursor IDE            |       ✓        |    ✓     |        —        |      Samo zajemanje       |
| Zed Industries        |       —        |    ✓     |        —        |      Samo zajemanje       |
| Claude Code           |       —        |    —     |        ✓        |             ✓             |
| Odpri kodo            |       —        |    —     |        ✓        |             ✓             |
| Trae                  |       —        |    —     |        —        |       🔍 Preiskujem       |
| Nadzorna plošča UI    |       ✓        |    ✗     |        ✗        |             ✓             |
| Prometni inšpektor    |       ✗        |    ✗     |        ✓        |             ✓             |
| OmniRoute usmerjanje  |       ✗        |    ✗     |        ✗        |             ✓             |
| Preslikava modela UI  |       ✗        |    ✗     |        ✗        |             ✓             |
| Obhodni seznam        |       ✗        |    ✗     |        ✓        |             ✓             |
| Zgornji certifikat CA |       ✗        |    ✗     |        ✓        |             ✓             |

---

## §2 Arhitektura

### 2.1 Pregled komponent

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

### 2.2 strežnik MITM (`src/mitm/server.cjs`)

Osrednji strežnik MITM deluje kot podrejeni proces CJS Node.js da bi se izognili prepisovanju obstoječe kodne baze CJS ). To:

- Posluša na vratih 443 (zahteva privilegij ali `authbind`/`setcap`)
- Prejema tunele CONNECT iz OS (prek preusmeritve `/etc/hosts` DNS )
- Generira potrdila TLS na SNI, ki jih podpisuje AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Razreši ciljnega agenta z glavo gostitelja prek registra `targets/index.ts`
- Pošilja v sloj obdelovalnika TypeScript prek HTTP v `http://127.0.0.1:20128`

`TARGET_HOSTS` se naloži iz `DATA_DIR/mitm/targets.json` (napisal `targets/index.ts` ob zagonu), kar omogoča dinamične posodobitve brez ponovnega zagona strežnika CJS.

> **Model Root-CA (#6684).** Zgornji opis per-SNI-cert-signed-by-a-CA je obstojen model root-CA, dodan v #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, ponovna uporaba kripto CA/leaf, ki je že dokazano za TPROXY v `src/mitm/tproxy/dynamicCert.ts`) — nadomešča starejši enojni statični samopodpisani list (`src/mitm/cert/generate.ts`, še vedno obsega le antigravitacijske gostitelje), ki je goli `server.crt`/`server.key` par na disku označuje.** Migracijsko vedenje** : nova namestitev (brez predhodnega `server.crt`) samodejno pridobi model root-CA; namestitev, ki je že zaupala staremu statičnemu listu, ga uporablja, dokler operater ne nastavi `MITM_ROOT_CA_ENABLED=true` in znova zažene most (`src/mitm/cert/migration.ts` je čista funkcija odločanja — zaupanja vreden MITM CA, ki lahko podpiše list za** katerikoli** gostitelj je bistveno zmogljivejši od starega lista s fiksnim SAN-om, tako da stikalo ni nikoli tiho za že zaupanja vredno namestitev). Certifikat CA namesti v isto režo za shranjevanje zaupanja `omniroute-mitm.crt` kot je bil uporabljen stari list (`cert/install.ts::installCaCert`). Čiščenje z dvojnim zaupanjem — ni potrebno.

### 2.3 Podnožje vodnika (`src/mitm/handlers/base.ts`)

Vsi upravljalci agentov razširijo `MitmHandlerBase`:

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

Vsak upravljavec pokliče `hookBufferStart()` pred proxyjem in `hookBufferUpdate()`, ko je končan. Ti potisnejo vnose `InterceptedRequest` v `globalTrafficBuffer` (glejte [Prometni inšpektor](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Register ciljev (`src/mitm/targets/`)

Vsak agent ima deklarativno ciljno datoteko:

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

Register (`targets/index.ts`) izvozi `ALL_TARGETS` in odda `DATA_DIR/mitm/targets.json` ob zagonu.

### 2.5 Seznam prehodov in obvodov (`src/mitm/passthrough.ts`)

**Obhodni seznam** (najprej označeno, s prednostjo pred ciljnim ujemanjem):

- Privzeti vzorci: bančni gostitelji, ponudniki `.gov.`, OAuth/SSO (Okta, Auth0) itd.
- Uporabniški vzorci: shranjeni v tabeli DB `agent_bridge_bypass`
- Zaobideni gostitelji prejmejo pregleden tunel TCP — TLS** nikoli dešifrirano**

**Privzeti prehod** (brez ciljnega ujemanja in ni v obvodu):

- Prejme tudi tunel TCP Povezave — niso nikoli prekinjene
- Preprečuje, da bi AgentBridge motil splošni sistemski promet HTTPS

Prednost usmerjanja:

```
bypass list → target match → passthrough
```

### 2.6 Potrdilo CA navzgor (`src/mitm/upstreamTrust.ts`)

Za poslovna omrežna okolja z CA po meri:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Ko je nastavljeno, konfigurira globalni dispečer `undici` z dodatnim potrdilom CA, kar AgentBridge omogoča, da doseže ponudnike navzgor prek korporativnih posrednikov za zaključek TLS.

### 2.7 Skrivno maskiranje (`src/mitm/maskSecrets.ts`)

Neodvisni pregledovalnik čistih prostorov se uporablja za telesa zahtev in glave poverilnic** prej** vnesejo medpomnilnik Traffic Inspector ali kateri koli dnevnik. Izvaja en linearni prehod:

- žetoni s predpono `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- RFC 6750 `Authorization: Bearer <token>` poverilnice s prednostjo celotnega žetona
- Generični dolgi neprozorni žetoni (≥ 40 znakov), vključno s pikčastimi in oblazinjenimi oblikami

`sanitizeHeaders()` ohranjena imena piše z malimi črkami, deterministično združuje vrednosti matrike, opusti seznam zavrnitev hop-by-hop/framing v skupni rabi (vključno s preverjanjem pristnosti posrednika), v celoti redigira `cookie` in `set-cookie` ter delegira vrednosti poverilnic optičnemu bralniku.

---

## §3 Nastavitev

### 3.1 Start/stop strežnik MITM

Uporabite strežniško kartico AgentBridge pri `/dashboard/tools/agent-bridge`:

| Akcija                    | Opis                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zaženite strežnik         | Ustvari `src/mitm/server.cjs` na vratih 443. V modelu root-CA ustvari `ca.crt` ob prvem zagonu in zaupa aktivnemu potrdilu, ko je na voljo geslo sudo                                                                                                                                                                                                                |
| Ustavi strežnik           | Elegantno zaustavi podrejeni proces                                                                                                                                                                                                                                                                                                                                  |
| Ponovno zaženite strežnik | Ustavi zagon + (pobere ciljne spremembe in ponovno generirano potrdilo)                                                                                                                                                                                                                                                                                              |
| Trust Cert                | Namesti aktivno potrdilo v zaupanja vredno OS : `DATA_DIR/mitm/ca.crt` pod modelom root-CA, `DATA_DIR/mitm/server.crt` pri namestitvi starega lista                                                                                                                                                                                                                  |
| Prenesite Cert            | Prenese aktivno potrdilo za ročno namestitev (`omniroute-mitm-ca.crt` = `ca.crt` ali `omniroute-mitm.crt` = `server.crt` pri namestitvi starega lista)                                                                                                                                                                                                               |
| Obnovi cert               | Nikoli ne spremeni modela certifikata. Legacy-leaf install: kuje nov `server.crt`/`server.key` (znova zaženite strežnik, da ga služi). Model Root-CA: vrti `ca.crt`/`ca.key`, zavrnjen med delovanjem strežnika; zaupanja vreden stari CA je najprej nezaupljiv (potrebuje geslo sudo) ali pa je rotacija prekinjena. Stranke morajo kasneje znova zaupati novemu CA |

### 3.2 Zaupajte potrdilu

AgentBridge mora zaupati potrdilu OS CA, preden IDEs sprejme povezavo MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (obesek za ključe):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Ali pa uporabite gumb »Trust Cert« na nadzorni plošči (zažene ustrezen ukaz za vaš OS, po potrebi s pozivom sudo).

#### IDEs na osnovi elektronov prezri zaupanja vredno shrambo OS (`NODE_EXTRA_CA_CERTS`)

Predvsem nekateri IDEs —**Antigravity IDE** in druge aplikacije Electron / VS ki izhajajo iz kode, — združujejo svoj izvajalni čas Node.js ki** se ne posvetuje z OS trust store** za odhodni `fetch` /HTTPS. Zaupanje v CA na ravni OS/NSS zadostuje za izvirnika IDE** backend** (npr. jezikovni strežnik Go, ki uporablja sveženj OS CA. Poročali so, da tisti v Antigravity 2.25.0 na macOS zavrača CA, ki mu zaupa OS, glejte Znane omejitve v §5), vendar**Electron frontend** še vedno ne bo uspelo TLS — se pojavi, ko je aplikacija _odjavljena_ ali prikazuje _"napako povezave"_, čeprav dnevnik MITM prikazuje zagonske klice zaledja, ki vračajo `200`. Potrebna sta dva koraka in oba sta pomembna:

1. Izrecno usmerite izvajalno okolje na CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Zaženi IDE iz te lupine.** Če ga zaženete z ikone na namizju / Dock / menija Start** ne** podeduje izvoz lupine, `~/.config/environment.d/*.conf` pa se uporabi šele po novi grafični prijavi. Popolnoma IDE prvi — Electron enojno zaklepanje pomeni, da drugi zagon samo osredotoči obstoječi proces, novo okolje pa je prezrto.

Zgornji korak OS-trust + NSS ostaja potreben (omrežni sklad Chromium, ki ga uporabljajo nekateri poteki za preverjanje avtorizacije, bere shrambo NSS za posameznega uporabnika in ima lastne statične zatiče za `*.googleapis.com`, ki jih lokalno zaupanja vreden CA preglasi). `NODE_EXTRA_CA_CERTS` pokriva pot vozlišča `fetch` na vrhu.

### 3.3 usmerjanje DNS

Za vsakega agenta, ki ga želite prestreči, se morajo njegovi gostitelji API razrešiti na `127.0.0.1`. AgentBridge samodejno upravlja vnose `/etc/hosts`, ko v čarovniku za namestitev preklopite DNS za agenta.

Primeri vnosov `/etc/hosts` za GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Preslikava modela

Uporabite tabelo preslikav modela v vsaki kartici posrednika, da definirate izvorne ciljne preslikave → :

| Izvorni model (izvorni agent) | Ciljni model (OmniRoute) |
| ----------------------------- | ------------------------ |
| `gpt-4o`                      | `claude-sonnet-4.7`      |
| `*` (nadomestni znak)         | `claude-haiku-4.7`       |

Nadomestni znak `*` preslika kateri koli neprepoznan model v navedeni cilj. Vztrajal v tabeli `agent_bridge_mappings`.

Proxy uporablja preslikave samo za poti, navedene v `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), v primerjavi s celimi potmi. Antigravity je izjema: vsaka pot, ki vsebuje `:generateContent` ali `:streamGenerateContent` se ujema. Morebitna druga zahteva gre nespremenjeno k agentovemu ponudniku. Označeni agenti** Samo zajemanje** v §4 nimajo take poti: njihove zahteve se prikažejo v prometnem inšpektorju, vendar preslikava nanje ne vpliva.

Za Antigravity ima tukaj shranjena preslikava prednost pred tisto, ki jo shrani kodna stran CLI ali sinhronizacija modela za isti model, in `*` shranjen tukaj, pred katerim koli njihovim. Utemeljitev, nastavljena na kodni strani CLI še vedno velja, dokler se preslikave kartice Antigravity znova ne shranijo.

> **Nasvet — odkrijte agentov pravi model IDs.** IDE lahko pošlje imena modelov, ki se razlikujejo od njegovih oznak UI in se med glavnimi različicami spreminjajo. Na primer**Antigravity 2** pošlje `gemini-3.1-pro-low`, `gemini-pro-agent` in `gemini-3.1-flash-lite` po žici — in ne `gemini-2.5-pro` prikazanega v starejših dokumentih. Pošlji en klepet brez ujemajočega se preslikave: MITM beleži natančen dohodni `model:` in posreduje zahtevo. Preslikajte to dobesedno vrednost, nato pa bo naslednja zahteva prestrežena in usmerjena k vašemu cilju.

### 3.5 Obvestilo o tveganju

AgentBridge prestreže poverilnice (žetone OAuth, ključe API ), ki jih IDE uporablja za preverjanje pristnosti pri ponudnikih navzgor. To so** zamaskiran pred prijavo** (glejte §2.7), vendar so vidni sloju MITM OmniRoute. Prva aktivacija vsakega agenta prikaže modal obvestila o tveganju, ki ga je mogoče opustiti.

### 3.6 Vzdrževanje in diagnostika

Armaturna plošča izpostavlja a** Vzdrževanje in diagnostika** kartica (`AgentBridgeMaintenanceCard`, v `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`), ki prikazuje delujoče poti MITM, ki prej niso imele UI. Njegov podnaslov: _"Samopreizkusite cevovod za zajemanje, razveljavite stanje preostalega sistema in premaknite svoje nastavitve med stroji."_ Pomočniki odjemalca kartice živijo v `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Gumb                     | Pot                                    | Kaj počne                                                                                                                                                                                          |
| ------------------------ | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnosticirajte**     | `GET /api/tools/agent-bridge/diagnose` | Zažene samopreizkus cevovoda za zajemanje in prikaže poročilo o preverjanju (✓/✗ + namig za popravilo).                                                                                            |
| **Popravilo**            | `POST /api/tools/agent-bridge/repair`  | Razveljavi osirotelo stanje sistema MITM (lažni vnosi DNS, korenski CA, sistemski proxy), ki je ostalo zaradi zrušitve ali SIGKILL. Idempotentni — poroča "Nič za popraviti", ko je stanje čisto.  |
| **Odstrani CA**          | `DELETE /api/tools/agent-bridge/cert`  | Prekliče zaupanje in odstrani MITM root CA iz zaupanja vredne shrambe OS (eksplicitno, idempotentno). Prikazano le, če je CA trenutno zaupanja vreden; zahteva v vrstici "Odstrani CA?" potrditev. |
| **Izvozi konfiguracijo** | `GET /api/tools/agent-bridge/config`   | Prenese prenosno konfiguracijo JSON (glejte §3.7).                                                                                                                                                 |
| **Uvozi konfiguracijo**  | `POST /api/tools/agent-bridge/config`  | Naloži predhodno izvoženo konfiguracijo JSON (glejte §3.7).                                                                                                                                        |

Vsaka agentska karta ima tudi svojo** Obnovi privzeto** gumb (`POST /api/tools/agent-bridge/agents/{id}/reset`) — razveljavitev z enim klikom za posameznega agenta, ki razveljavi ponarejanje samo gostiteljev tega agenta, počisti njegove shranjene preslikave modela in ponastavi njegovo stanje `dns_enabled`/`setup_completed`, tako da IDE znova komunicira z resničnim navzgornjim tokom, ko se popolnoma znova zažene. Res je** ne** dotaknite se strežnika MITM v skupni rabi ali korenskega CA (drugi agenti so morda še vedno odvisni od njih) — ti ostanejo dosegljivi prek strežniške kartice in** Odstrani CA** dejanje zgoraj. Na Windows tudi po najboljših močeh zažene `ipconfig /flushdns`, saj odjemalec Windows DNS predpomni vnose datotek gostiteljev in sicer ne bo izpustil pravkar odstranjenega ponaredka.

**Diagnostični pregledi** (`summarizeDiagnostics()` in `src/mitm/inspector/diagnostics.ts`). Pot zažene učinkovito sondo za vsakega in poda logične vrednosti v čisti seštevalec; vrnjena je ena sodba `healthy` in namig za vsako napako:

| Preverite ime      | Kaj potrjuje                                                  | Namig o neuspehu                                                                                                                                  |
| ------------------ | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Proces strežnika MITM je aktiven                              | "Strežnik MITM se ne izvaja. Zaženite ga z zavihka AgentBridge."                                                                                  |
| `server-reachable` | Strežnik MITM sprejema povezave na svojih vratih (sonda TCP ) | "Strežnik MITM ne sprejema povezav na svojih vratih. Preverite, ali so vrata prosta in ali imate privilegije za njihovo povezovanje."             |
| `cert-exists`      | Potrdilo MITM je bilo ustvarjeno na disku                     | "Ustvarjeno še ni bilo nobeno potrdilo MITM. Ustvarite ga na zavihku AgentBridge."                                                                |
| `cert-trusted`     | The MITM root CA is in the OS trust store                     | " CA MITM ne zaupa korenskemu OS, zato prestrezanje TLS ne bo uspelo. Zaupajte potrdilu z zavihka AgentBridge."                                   |
| `dns-configured`   | Imena ciljnih gostiteljev so v `/etc/hosts` ponarejena        | "Ciljna imena gostiteljev niso ponarejena v /etc/hosts, zato promet nikoli ne doseže proxyja. Omogočite DNS za posrednike, ki jih želite zajeti." |

**Prapor osirotele države:** ko stran zazna stanje, ki je ostalo zaradi zrušitve (DNS spoof / CA / system proxy), kartica prikaže oranžno pasico — _"Prejšnja seja je pustila stanje sistema (DNS spoof, CA ali sistemski proxy). Zaženite Repair, da ga počistite."_ — in označi** Popravilo** gumb. `Repair` je analog aplikacijskega sloja zastavice ProxyBridge `--cleanup` (delegira `repairMitm()` v `src/mitm/manager.ts`).

> Korenski MITM CA ostane nameščen v stop/start, da se izognete ponavljajočim se pozivom sudo (enako vedenje kot mitmproxy/Charles), zato je njegova odstranitev eksplicitna** Odstrani CA** dejanje in ne nekaj, kar se samodejno zgodi ob postanku.

### 3.7 Prenosna konfiguracija import/export

AgentBridge lahko serializira** nastavljiv za operaterja** stanje v verzionirano blob JSON, tako da je nastavitev mogoče podvojiti na več računalnikih. Serializator je `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), potrjen z `AgentBridgeConfigSchema`.

Izvoz vključuje točno tri dele (vgrajene privzete nastavitve so namerno**NOT** izvoženih, tako da se pri uvozu nikoli ne podvojijo ali se z njimi borijo):

| Polje            | Vir                                                             | Opombe                                                                     |
| ---------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `bypassPatterns` | uporabniško določeni vzorci obvoda (`agent_bridge_bypass`)      | privzeti vzorci bank/gov/okta so izključeni                                |
| `customHosts`    | Gostitelji po meri Traffic Inspector (`inspector_custom_hosts`) | vsak: `{ host, kind: "llm"\|"app"\|"custom", label? }`                     |
| `agentMappings`  | preslikave modela na agenta (`agent_bridge_mappings`)           | `{ [agentId]: [{ source, target }] }` za vsakega agenta, ki ima preslikave |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Uvozno vedenje** (`POST /api/tools/agent-bridge/config`): vzorci obvoda in preslikave po agentih** zamenjati na debelo** ; dodani so gostitelji po meri** idempotentno** (`INSERT OR IGNORE`). Datoteka, ki preslika isti model več kot enkrat za enega agenta, je zavrnjena z `400` in nič ni shranjeno. Odgovor poroča, koliko od vsakega je bilo uporabljenih:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Kaj je**NOT** v konfiguraciji: stanje delovanja strežnika, poti potrdil, stanje DNS za posameznega agenta, pot CA navzgor in nastavitve TPROXY — to je stanje host/runtime, ne prenosne nastavitve.

---

## §4 Referenca na agenta

| #   | Agent              | Stanje         | Gostitelji so posredovali                                          | Preslikava modela velja za                                                   | Vrsta avtorizacije |
| --- | ------------------ | -------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ------------------ |
| 1   | **Antigravity**    | ✅ podprto     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                 | Firebase OAuth     |
| 2   | **Kiro (AWS)**     | Omejeno (1)    | `api.anthropic.com`                                                | `/v1/messages`                                                               | AWS SigV4          |
| 3   | **GitHub Copilot** | ✅ podprto     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                            | GitHub OAuth       |
| 4   | **OpenAI Codex**   | ✅ podprto (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`        | ključ OpenAI       |
| 5   | **Cursor IDE**     | Samo zajem (3) | `api2.cursor.sh`                                                   | —                                                                            | Cursor OAuth       |
| 6   | **Zed Industries** | Samo zajem (4) | `api.zed.dev`                                                      | —                                                                            | Zed OAuth          |
| 7   | **Claude Code**    | ✅ podprto (1) | `api.anthropic.com` (opt-in)                                       | `/v1/messages`                                                               | ključ Anthropic    |
| 8   | **Odpri kodo**     | ✅ podprto     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` pod `/zen/v1` in `/zen/go/v1` | ključ API          |
| 9   | **Trae**           | 🔍 Preiskujem  | TBD — glej §8                                                      | —                                                                            | TBD                |
| 10  | **GHE Copilot**    | ✅ podprto (5) | gostitelji vaše povezave GHE Copilot                               | iste poti kot GitHub Copilot                                                 | GitHub OAuth       |

Stolpec za preslikavo je bil preverjen s pošiljanjem vsake poti prek proxyja z lažnimi strežniki, ne z lastnimi aplikacijami agentov.

1. Kiro in Claude Code si delita `api.anthropic.com`. Zahteva, katere `User-Agent` se začne z `claude-cli/` ali `claude-code/` pripada Claude Code; vsaka druga zahteva temu gostitelju pripada Kiro. Medtem ko kartica Claude Code nima preslikave s ciljem, Claude Code uporablja preslikave kartice Kiro, zato je za njihovo zaustavitev za Claude Code potrebno počistiti obe kartici. lastna [dokumentacija požarnega](https://kiro.dev/docs/privacy-and-security/firewalls/) zidu Kiro ne navaja `api.anthropic.com`; navaja `runtime.<region>.kiro.dev` in `q.<region>.amazonaws.com`, ki ju AgentBridge ne prestreže.
2. samo zahteve HTTP. Codex najprej poskusi z WebSocket ; proxy ga zavrne z `426`, Codex pa nato za sejo uporabi HTTP (preberite v viru Codex 0.180.0). Telo zstd, ki se razširi nad 16 MiB, ni preslikano.
3. Cursor IDE se pogovarja z `api2.cursor.sh` prek Connect/gRPC protobuf, ki ga proxy ne bere.
4. OmniRoute lastni ponudnik Zed kliče `cloud.zed.dev`, ki ga AgentBridge ne prestreže.
5. **Zaženi DNS** ne doda teh gostiteljev v `/etc/hosts`, ker agent nima fiksnega gostitelja. Vnose dodajte sami.

### Koraki čarovnika za namestitev (na agenta)

Vsaka agentska kartica ima čarovnika za nastavitev v treh korakih:

1. **Preverite predpogoje** strežnik — deluje? Cert zaupanja vreden? IDE nameščen (samodejno zaznan)?
2. **Omogoči DNS** — Dodaja vnose `/etc/hosts` (zahteva sudo). Natančno prikazuje, katere vrstice bodo dodane.
3. **Modeli zemljevidov** — Izbirna tabela preslikave modela. Nadomestni znaki so sprejeti.

### Odkrivanje agentov

Za agente 1–8 poskusi AgentBridge samodejno zaznati namestitev IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Zaznavanje uporablja poti, specifične za OS, in binarna preverjanja (npr. `code --list-extensions | grep github.copilot` za Copilot, `~/.config/antigravity/` za Antigravity).

---

## §5 Varnost

### Uporabljena so stroga pravila

| Pravilo                           | Aplikacija                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Vse napake obdelovalca so razčiščene pred odzivom ali vnosom medpomnilnika                      |
| **#13** Shell env-passing         | urejanje `/etc/hosts` uporablja možnost `env` — brez interpolacije nizov poti                   |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` je LOCAL_ONLY + SPAWN_CAPABLE — povratna zanka uveljavljena pred avt |

### Obhodni seznam za občutljive gostitelje

Obvodni seznam zagotavlja, da so finančne institucije, ponudniki OAuth/SSO in drugi občutljivi gostitelji** nikoli dešifrirano** . Njihov TLS promet gre skozi kot pregleden TCP tunel — OmniRoute nikoli ne vidi odprtega besedila.

Privzeti vzorci obvoda vključujejo:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (sistemske storitve Apple)

Vzorci obvodov, ki jih doda uporabnik, so shranjeni v tabeli `agent_bridge_bypass` in imajo prednost pred vsem.

### Skrivno maskiranje

`maskSecrets()` iz `src/mitm/maskSecrets.ts` se uporablja:

- Na vsakem telesu zahteve pred `TrafficBuffer.push()`
- Na vsaki glavi pred beleženjem ali oddajanjem

Vzorci: žetoni predpone `sk-`/`ak-`/`pk-`, žetoni `Bearer` in generični žetoni ≥ 40 znakov.

### Zgornji certifikat CA

Ko je `AGENTBRIDGE_UPSTREAM_CA_CERT` nastavljen, se datoteka prebere ob zagonu. Če pot obstaja, vendar je datoteka neberljiva, AgentBridge zabeleži jasno napako in se noče zagnati (preprečuje tihe napake TLS v okoljih podjetij).

### Znane omejitve

- **Vrata 443 zahtevajo privilegij** : Na Linux AgentBridge potrebuje `setcap 'cap_net_bind_service=+ep'` na binarnem vozlišču ali zagon prek `authbind`. Čarovnik za namestitev prikaže navodila, specifična za OS.
- **potreben ponovni zagon IDE** : Po preusmeritvi DNS je treba IDE znova zagnati, da začne veljati nova resolucija gostitelja.
- **Trdo kodirani žetoni OAuth** : Nekateri agenti (Kiro, Antigravity) lokalno shranjujejo žetone za osvežitev OAuth. Ti so pregledni za AgentBridge — v vsaki zahtevi vidi žeton nosilca, ki je zamaskiran pred prijavo.
- **Electron vmesniki potrebujejo `NODE_EXTRA_CA_CERTS`** : IDEs, katerega sprednji del teče v združenem izvajalnem okolju Node/Electron ignorira shrambo zaupanja OS/NSS in ga je treba zagnati iz lupine z nastavljenim `NODE_EXTRA_CA_CERTS` (glejte §3.2). Simptom, ko manjka: zaledje IDE preverja pristnost (MITM prikazuje `200` s), vendar UI ostane odjavljen.
- **Antigravity 2.25.0 na macOS: jezikovni strežnik ne sprejema mosta CA** : v poročilu o Antigravity 2.25.0 (#18016) Go `language_server` ne uspe z `x509: certificate signed by unknown authority` medtem ko `security verify-cert` in `curl` sprejmeta premostitveni certifikat na istem računalniku. Dvojiška datoteka vsebuje vdelan korenski seznam Google in nima oznake za korenine po meri. Njegovi nizi imenujejo polje `ca_cert_path`, vendar ni bilo najdenega ničesar, kar bi ga nastavilo. Podprt način, da bi ta zgradba sprejela most CA, ni znan, zato ga AgentBridge ne more prestreči. Druge različice Antigravity in druge platforme niso bile preverjene.
- **Preslikava ne more ciljati na ponudnika, ki ga OmniRoute doseže na lastnem gostitelju agenta** : na primer Codex preslikan v model `codex/` (`chatgpt.com`), ko se OmniRoute izvaja na računalniku, katerega DNS je preusmerjen. lastna zahteva OmniRoute se nato vrne k posredniku. Na potrdilu ne uspe. Če je bil OmniRoute zagnan z `NODE_EXTRA_CA_CERTS`, ki kaže na most CA, gre zahteva skozi ali se ponavlja brez konca, ko je preslikan tudi model, ki ga zahteva OmniRoute. Preslikava na ponudnika pri drugem gostitelju.
- **Več namestitev istega IDE je neodvisnih** : sistemska namestitev (npr. `/usr/share/antigravity/antigravity`) in lokalna uporabniška "polna" namestitev (npr. `~/AntigravityIDE_Full/antigravity-ide`) sta ločena procesa s svojimi izvajalnimi časi — vsakega je treba znova zagnati z vstavljenim CA. Pred ponovnim zagonom ugotovite, kateri se izvaja po njegovi binarni poti.
- **Identiteta je nastavljena s sistemskim pozivom posrednika, ne z usmerjenim modelom** : ko model agenta preslikate na drugega ponudnika, odgovor še vedno zahteva izvorno identiteto agenta (npr. Antigravity odgovori "Poganja me Gemini"), ker IDE to vnese v sistemski poziv. Potrdite pravo zaledje v `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), ne tako, da vprašate modela, kdo je.

---

## §6 Odpravljanje težav

### Konflikt vrat 443

Če drug proces že posluša na vratih 443 (spletni strežnik, VPN itd.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Ali premaknite drugo storitev na druga vrata. sam AgentBridge se ne more premakniti: preusmeritev DNS pošlje agentove gostitelje v `127.0.0.1`, vendar obdrži ciljna vrata, zato mora proxy poslušati na 443. OmniRoute ga vedno zažene tam in `MITM_LOCAL_PORT` tega ne spremeni.

### Potrdilo ni zaupanja vredno

Če IDE prikaže napake TLS po zagonu AgentBridge:

1. Preverite, ali je bil certifikat nameščen: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) ali `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Nekatere aplikacije vzdržujejo lastno shrambo zaupanja (Firefox, Chrome na Linux). Znova zaženite "Trust Cert" in preverite trgovino z potrdili NSS/Firefox-specific.
3. Znova zaženite IDE, ko zaupate — med letom TLS seje uporabljajo staro stanje zaupanja.

### IDE odjavljen / "napaka povezave" kljub zaupanja vrednemu CA

Simptom: po preusmeritvi DNS in zaupanju CA se odpre IDE, ki temelji na Electron (npr. Antigravity).** odjavljen** ali prikazuje napako authentication/connection, vendar dnevnik MITM prikazuje zagonske klice (`loadCodeAssist`, `fetchAvailableModels`, …), ki vrnejo `200`.

Vzrok: IDE** združeno izvajalno okolje Node/Electron ignorira zaupanja vredno shrambo OS** . Domače zaledje (jezikovni strežnik Go) zaupa OS CA in preverja pristnost, vendar Electron frontend ne — zato UI meni, da je brez povezave.

Če dnevnik jezikovnega strežnika (`~/Library/Logs/Antigravity/language_server.log` na macOS) prikazuje `x509: certificate signed by unknown authority`, zaledje samo zavrne CA in spodnji popravek ne velja. Glejte Znane omejitve v §5.

Popravek (oba koraka): izvoz `NODE_EXTRA_CA_CERTS=<ca.crt>`** in znova zaženite IDE iz te lupine** , ne iz ikone na namizju. Popolnoma IDE prvi — Electron enojno zaklepanje pomeni, da drugi zagon samo osredotoči obstoječi proces, novo okolje pa je prezrto. Glej §3.2. To odraža odprto poročilo navzgor, kjer samostojni agent deluje prek MITM, vendar različica IDE ne uspe pod isto nastavitvijo.

### DNS se ne razmnožuje

Preverite, ali je bil `/etc/hosts` posodobljen:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Izprazni predpomnilnik DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE ni zaznan

Samodejno zaznavanje uporablja običajne namestitvene poti. Če zaznavanje ne uspe, vendar je IDE nameščen:

- Preverite, ali je dvojiška IDE na nestandardni lokaciji
- Čarovnik za namestitev še vedno deluje. Napaka zaznavanja — samo pomeni, da značka ne prikazuje namestitvene poti

### Napake upravljalnika (pridobivanje navzgor ni uspelo)

Če AgentBridge prestreže, vendar vse zahteve ne uspejo:

1. Preverite, ali je vsaj en ponudnik povezan z `/dashboard/providers`
2. Preverite dnevnike strežnika OmniRoute : `APP_LOG_LEVEL=debug` in `.env`
3. Preverite, ali `OMNIROUTE_BASE_URL` kaže na pravilno končno točko usmerjevalnika (privzeto: `http://127.0.0.1:20128`)

---

## Referenca §7 API

Vse poti so `LOCAL_ONLY` (samo povratna zanka, uveljavljena pred avtorizacijo) in `SPAWN_CAPABLE`. Glej `src/server/authz/routeGuard.ts`.

Osnovna pot: `/api/tools/agent-bridge/`

| Metoda              | Pot                                            | Opis                                                                                                                            |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Globalno stanje strežnika + na agenta detection/status                                                                          |
| GET                 | `/api/tools/agent-bridge/agents`               | Seznam registriranih agentov (id, ime, gostitelji, sposobnost preživetja, stanje)                                               |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Stanje enega agenta (ciljna konfiguracija + zaznavanje + shranjeno stanje)                                                      |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Posodobite `setup_completed` za agenta                                                                                          |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Zagon detekcijske sonde za agenta (`installed`, `version?`, `path?`)                                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS za agenta (`{enabled: boolean}`)                                                                             |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Preslikave modelov za agenta                                                                                                    |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Zamenjaj preslikave modela                                                                                                      |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Obnovi privzeto: razveljavi ponarejanje DNS tega agenta, počisti njegove preslikave, ponastavi njegovo stanje (glejte §3.6)     |
| POST                | `/api/tools/agent-bridge/server`               | strežnik Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                             |
| GET                 | `/api/tools/agent-bridge/cert`                 | Stanje potrdila (`exists`, `trusted`, `path`)                                                                                   |
| POST                | `/api/tools/agent-bridge/cert`                 | Zaupajte (namestite) MITM root CA                                                                                               |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Prekliči zaupanje (odstrani) koren MITM CA — idempotent (glej §3.6)                                                             |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Znova ustvarite aktivno potrdilo, ne da bi spremenili model potrdila (podedovani list ali rotacija korenskega CA — glejte §3.1) |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Pretakajte aktivno potrdilo PEM za prenos (`ca.crt` pod modelom root-CA, `server.crt` pri namestitvi podedovanega lista)        |
| GET                 | `/api/tools/agent-bridge/bypass`               | Seznam vzorcev obvoda (`default` + `user`)                                                                                      |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Zamenjajte uporabniško določene vzorce obvodov na debelo; strežnik jih prebere, ko se zažene                                    |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Odstranite en sam uporabniško določen vzorec obvoda                                                                             |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Samotestiranje zajemnega cevovoda (glejte §3.6)                                                                                 |
| POST                | `/api/tools/agent-bridge/repair`               | Razveljavi osirotelo stanje sistema MITM (glejte §3.6)                                                                          |
| GET                 | `/api/tools/agent-bridge/config`               | Izvozi prenosno konfiguracijo JSON (glejte §3.7)                                                                                |
| POST                | `/api/tools/agent-bridge/config`               | Uvozite prenosno konfiguracijo JSON (glejte §3.7)                                                                               |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Konfigurirajte gorvodno pot CA                                                                                                  |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Preverjanje obstoja + navzgor CA poti                                                                                           |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Pot CA navzgor — samo za preverjanje (dry-run) ne obstaja                                                                       |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY način zajemanja transparentnega dešifriranja — glej `docs/security/MITM-TPROXY-DECRYPT.md` (git; ni preveden v `/docs`)  |

Full OpenAPI schemas: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Načrt razvoja

### Preiskava orodja Trae

Trae je razmeroma nov pomočnik za programiranje z umetno inteligenco. Pred implementacijo obdelovalnika:

1. Poiščite binarno datoteko/razširitev na tržnicah za VS Code / JetBrains ali kot samostojno aplikacijo
2. Z orodjem mitmproxy zajemite promet, da odkrijete gostitelje API-ja in oblike končnih točk
3. Določite mehanizem preverjanja pristnosti
4. Na podlagi pogojev uporabe in možnosti odkrivanja API-ja ocenite, ali nadaljevati ali ne

Dokler preiskava ni končana, je na kartici Trae na nadzorni plošči prikazana značka »V preiskavi« s povezavo »Poročaj o izvedljivosti«. Osnutek obdelovalnika v `src/mitm/handlers/trae.ts` sproži strukturirano napako `Not yet implemented`.

### Agenti na seznamu čakajočih nalog (zahtevan MITM — brez podpore za osnovni URL po meri)

Naslednja orodja v trenutnih različicah ne podpirajo osnovnih URL-jev po meri, zato je MITM edini način prestrezanja. Ocena izvedljivosti še ni dokončana:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — ločeno od Kiro IDE)
- **Cowork** (namizna aplikacija Anthropic)

Opomba: GitHub Copilot CLI ≥v1.0.19 podpira `COPILOT_PROVIDER_BASE_URL` — za to orodje namesto MITM-a uporabite neposredno konfiguracijo.
