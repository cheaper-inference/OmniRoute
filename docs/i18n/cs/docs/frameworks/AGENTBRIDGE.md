# AgentBridge (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge je proxy MITM (Man-in-the-Middle) OmniRoute. Zachycuje provoz HTTPS od agentů IDE AI, zaznamenává jej v Traffic Inspector a odesílá požadavky, které mají mapování modelu, prostřednictvím směrovacího jádra OmniRoute. Mapování modelu funguje pro Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code a otevřený kód. Pro Kiro AgentBridge zachycuje pouze `api.anthropic.com`, nikoli hostitele, které Kiro publikuje. Cursor a Zed jsou pouze zachycení a Trae je stále vyšetřována. §4 obsahuje podrobnosti o každém agentovi.

**Umístění panelu:** `/dashboard/tools/agent-bridge`** Skupina postranního panelu:** Nástroje (po cloudových agentech)** Viz také:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — monitoruje veškerý zachycený provoz v reálném čase; `docs/security/MITM-TPROXY-DECRYPT.md` (git; není zkompilováno do `/docs`) — Linux TPROXY režim transparentního dešifrování řízený cestou `/api/tools/agent-bridge/tproxy`.

---

## §1 Přehled

### Co je AgentBridge?

Když agent IDE (např. GitHub Copilot, Cursor, Claude Code) provede volání API, připojí se přímo k poskytovateli AI upstream (OpenAI, Anthropic atd.). AgentBridge zachytí toto připojení transparentně na úrovni TLS — aniž by vyžadoval jakoukoli změnu konfigurace agenta. Požadavek, jehož model má uložené mapování, přejde na OmniRoute; jakýkoli jiný požadavek zůstává původnímu poskytovateli nezměněn.

To znamená, že můžete:

- **Přesměrujte agenta k jinému poskytovateli** (pro agenty, kteří podporují mapování, viz §4): Copilot žádá o model OpenAI ? Pošlete jej Anthropic Claude, Gemini nebo kterémukoli z 590 poskytovatelů OmniRoute.
- **Použít mapování modelu** : `gemini-3-flash` → `claude-sonnet-4.7`, bez změny agenta.
- **Sledujte veškerý provoz agentů** : každá zachycená žádost je zveřejněna [dopravnímu inspektorovi](./TRAFFIC_INSPECTOR.md).
- **Použijte odolnost OmniRoute** : kombinované směrování, jističe, záložní funkce a sledování nákladů fungují i pro mapované požadavky.

### Umístění vs. trh

| Funkce              | 9směrovač | anti-api | llm-interceptor | **OmniRoute AgentBridge** |
| ------------------- | :-------: | :------: | :-------------: | :-----------------------: |
| Antigravity         |     ✓     |    ✓     |        —        |             ✓             |
| GitHub Copilot      |     ✓     |    ✓     |        —        |             ✓             |
| Kiro (AWS)          |     ✓     |    ✓     |        —        |     Omezené (viz §4)      |
| OpenAI Codex        |     —     |    ✓     |        —        |             ✓             |
| Cursor IDE          |     ✓     |    ✓     |        —        |      Pouze zachytit       |
| Zed Industries      |     —     |    ✓     |        —        |      Pouze zachytit       |
| Claude Code         |     —     |    —     |        ✓        |             ✓             |
| Otevřete kód        |     —     |    —     |        ✓        |             ✓             |
| Trae                |     —     |    —     |        —        |      🔍 Vyšetřování       |
| Palubní deska UI    |     ✓     |    ✗     |        ✗        |             ✓             |
| Dopravní inspektor  |     ✗     |    ✗     |        ✓        |             ✓             |
| směrování OmniRoute |     ✗     |    ✗     |        ✗        |             ✓             |
| Mapování modelu UI  |     ✗     |    ✗     |        ✗        |             ✓             |
| Seznam vynechání    |     ✗     |    ✗     |        ✓        |             ✓             |
| Upstream CA cert    |     ✗     |    ✗     |        ✓        |             ✓             |

---

## §2 Architektura

### 2.1 Přehled komponent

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

Základní server MITM běží jako podřízený proces Node.js CJS (aby se předešlo přepisování stávající kódové základny CJS ). To:

- Naslouchá na portu 443 (vyžaduje oprávnění nebo `authbind`/`setcap`)
- Přijímá CONNECT tunely z OS (přes `/etc/hosts` DNS přesměrování)
- Generuje per-SNI TLS certifikáty podepsané AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Vyřeší cílového agenta podle hlavičky hostitele prostřednictvím registru `targets/index.ts`
- Odešle se do vrstvy obsluhy TypeScript přes HTTP do `http://127.0.0.1:20128`

`TARGET_HOSTS` je načten z `DATA_DIR/mitm/targets.json` (zapsaný `targets/index.ts` při bootování), což umožňuje dynamické aktualizace bez restartování serveru CJS.

> **Root-CA model (#6684).** Výše uvedený popis per-SNI-cert-signed-by-a-CA je trvalý model root-CA přidaný v #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, opětovně používá krypto CA/leaf již osvědčené pro TPROXY v `src/mitm/tproxy/dynamicCert.ts`) — nahrazuje starší jediný `server.crt` list s vlastním podpisem (`src/mitm/cert/generate.ts`, stále rozsahem pouze na agavit `server.key` )** Migrační chování** : nová instalace (bez předchozího `server.crt`) automaticky získá model root-CA; instalace, která již důvěřovala starému statickému listu, jej používá, dokud operátor nenastaví `MITM_ROOT_CA_ENABLED=true` a restartuje most (`src/mitm/cert/migration.ts` je čistě rozhodovací funkce — důvěryhodná MITM CA, která může podepsat list pro** žádný** hostitel je materiálně výkonnější než stará pevná síť SAN, takže přepínač není nikdy tichý pro již důvěryhodnou instalaci). Certifikát CA instaluje do stejného slotu důvěryhodného úložiště `omniroute-mitm.crt` který používal starý list (`cert/install.ts::installCaCert`) — není třeba provádět čištění pomocí dvou důvěryhodných serverů.

### 2.3 Základna rukojeti (`src/mitm/handlers/base.ts`)

Všichni agenti rozšiřují `MitmHandlerBase`:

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

Každý handler volá `hookBufferStart()` před proxy a `hookBufferUpdate()` po dokončení. Tyto tlačí záznamy `InterceptedRequest` do `globalTrafficBuffer` (viz [Dopravní inspektor](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registr cílů (`src/mitm/targets/`)

Každý agent má deklarativní cílový soubor:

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

Registr (`targets/index.ts`) exportuje `ALL_TARGETS` a vydává `DATA_DIR/mitm/targets.json` při bootování.

### 2.5 Seznam průchodů a vynechání (`src/mitm/passthrough.ts`)

**Seznam vynechání** (nejprve zaškrtnuto, s předností před cílovou shodou):

- Výchozí vzory: bankovní hostitelé, `.gov.`, poskytovatelé OAuth/SSO (Okta, Auth0) atd.
- Uživatelské vzory: uloženy v tabulce DB `agent_bridge_bypass`
- Vynechaní hostitelé obdrží transparentní tunel TCP — TLS is** nikdy dešifrováno**

**Výchozí nastavení průchodu** (žádná shoda cíle a není v bypassu):

- Také přijímá TCP tunel — spojení nejsou nikdy přerušena
- Zabraňuje AgentBridge narušit obecný systémový provoz HTTPS

Priorita směrování:

```
bypass list → target match → passthrough
```

### 2.6 Upstream CA cert (`src/mitm/upstreamTrust.ts`)

Pro podniková síťová prostředí s vlastním CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Je-li nastaveno, nakonfiguruje globálního dispečera `undici` s extra certifikátem CA, což umožňuje AgentBridge oslovit upstream poskytovatele prostřednictvím firemních TLS terminačních proxy.

### 2.7 Tajné maskování (`src/mitm/maskSecrets.ts`)

Nezávislý skener čistých prostor se používá na těla požadavků a záhlaví pověření** před** vstoupí do vyrovnávací paměti Traffic Inspector nebo do jakéhokoli protokolu. Provádí jeden lineární průchod:

- tokeny s předponou `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- pověření RFC 6750 `Authorization: Bearer <token>` s prioritou celého tokenu
- Obecné dlouhé neprůhledné tokeny (≥ 40 znaků), včetně tečkovaných a vycpaných formulářů

`sanitizeHeaders()` používá malá písmena uchovaných názvů, deterministicky spojuje hodnoty pole, odstraňuje sdílený denylist hop-by-hop/framing (včetně ověřování proxy), plně rediguje `cookie` a `set-cookie` a deleguje hodnoty pověření na skener.

---

## §3 Nastavení

### 3.1 Start/stop server MITM

Použijte kartu serveru AgentBridge na `/dashboard/tools/agent-bridge`:

| Akce               | Popis                                                                                                                                                                                                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Spusťte server     | Vytvoří `src/mitm/server.cjs` na portu 443. V rámci modelu root-CA vytvoří `ca.crt` při prvním spuštění a důvěřuje aktivnímu certifikátu, když je k dispozici sudo heslo                                                                                                                                                                                      |
| Zastavit server    | Elegantně vypne podřízený proces                                                                                                                                                                                                                                                                                                                              |
| Restartujte server | Zastavit + start (zaznamená změny cíle a regenerovaný certifikát)                                                                                                                                                                                                                                                                                             |
| Trust Cert         | Nainstaluje aktivní certifikát do důvěryhodného úložiště OS : `DATA_DIR/mitm/ca.crt` pod modelem root-CA, `DATA_DIR/mitm/server.crt` na starší instalaci                                                                                                                                                                                                      |
| Stáhnout Cert      | Stáhne aktivní certifikát pro ruční instalaci (`omniroute-mitm-ca.crt` = `ca.crt` nebo `omniroute-mitm.crt` = `server.crt` na starší instalaci)                                                                                                                                                                                                               |
| Obnovit Cert       | Nikdy neměňte model certifikátu. Legacy-leaf install: vyrazí nový `server.crt`/`server.key` (restartujte server, aby jej mohl obsluhovat). Root-CA model: rotuje `ca.crt`/`ca.key`, odmítá, zatímco server běží; staré důvěryhodné CA je nejdříve nedůvěryhodné (potřebuje heslo sudo), nebo je rotace přerušena. Klienti poté musí novému CA znovu důvěřovat |

### 3.2 Důvěřovat certifikátu

Certifikát AgentBridge CA musí být důvěryhodný OS, než IDEs přijme připojení MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (klíčenka):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Nebo použijte tlačítko "Trust Cert" na řídicím panelu (spustí příslušný příkaz pro váš OS, v případě potřeby s příkazem sudo).

#### Elektronová IDEs ignoruje důvěryhodný obchod OS (`NODE_EXTRA_CA_CERTS`)

Některé IDEs — pozoruhodně**Antigravity IDE** a další aplikace Electron / VS odvozené z kódu — nabízejí své vlastní běhové prostředí Node.js, které** nekonzultuje důvěryhodný obchod OS** pro odchozí `fetch` /HTTPS. Důvěřování CA na úrovni OS/NSS stačí pro nativní IDE** backend** (např. jazykový server Go, který používá balíček OS CA. U serveru Antigravity 2.25.0 na macOS bylo hlášeno, že odmítá CA důvěryhodné pro OS, viz Známá omezení v §5), ale**Electron frontend** stále selže TLS — se objeví, když je aplikace _odhlášena_ nebo se zobrazuje _"chyba připojení"_, i když protokol MITM zobrazuje zaváděcí volání backendu vracející `200`. Jsou vyžadovány dva kroky a oba jsou důležité:

1. Nasměrujte běhový modul explicitně na CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Spusťte IDE z tohoto shellu.** Spuštění z ikony na ploše / Dock / nabídky Start ano** ne** zdědit exporty shellu a `~/.config/environment.d/*.conf` se použije pouze po novém grafickém přihlášení. Úplné ukončení prvního IDE Jednotný zámek — Electron znamená, že druhé spuštění pouze zaměří stávající proces a nové prostředí je ignorováno.

Výše uvedený krok OS-trust + NSS zůstává nezbytný (zásobník sítě Chromium používaný některými toky ověřování čte úložiště NSS pro jednotlivé uživatele a má své vlastní statické piny pro `*.googleapis.com`, které lokálně důvěryhodné CA přepíše). `NODE_EXTRA_CA_CERTS` pokrývá cestu `fetch` uzlu nad ním.

### 3,3 DNS směrování

U každého agenta, kterého chcete zachytit, se jeho hostitel (hostitelé) API musí přeložit na `127.0.0.1`. AgentBridge spravuje položky `/etc/hosts` automaticky, když v Průvodci nastavením přepnete DNS pro agenta.

Příklad položek `/etc/hosts` pro GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mapování modelu

Pomocí tabulky mapování modelu na každé kartě agenta definujte zdrojová mapování cíle → :

| Zdrojový model (nativní agent) | Cílový model (OmniRoute) |
| ------------------------------ | ------------------------ |
| `gpt-4o`                       | `claude-sonnet-4.7`      |
| `*` (zástupný znak)            | `claude-haiku-4.7`       |

Zástupný znak `*` mapuje jakýkoli nerozpoznaný model na zadaný cíl. Přetrvával v tabulce `agent_bridge_mappings`.

Proxy aplikuje mapování pouze na cesty uvedené v `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), ve srovnání s celými cestami. Antigravity je výjimka: jakákoli cesta obsahující `:generateContent` nebo `:streamGenerateContent` se shoduje. Jakýkoli jiný požadavek jde k vlastnímu poskytovateli agenta beze změny. Agenti označeni** Pouze zachytit** v §4 žádnou takovou cestu nemají: jejich požadavky se objeví v Dopravním inspektoru, ale mapování na ně nemá žádný vliv.

Pro Antigravity má zde uložené mapování přednost před mapováním, které kódová stránka CLI nebo synchronizace modelu ukládá pro stejný model, a zde uložený `*` před kterýmkoli jejich. Úsilí o uvažování nastavené na kódové stránce CLI stále platí, dokud se mapování karty Antigravity znovu neuloží.

> **Tip — objev agentův skutečný model IDs.** IDE může odesílat názvy modelů, které se liší od jeho označení UI a které se mezi hlavními verzemi mění. Například**Antigravity 2** posílá `gemini-3.1-pro-low`, `gemini-pro-agent` a `gemini-3.1-flash-lite` přes drát — nikoli `gemini-2.5-pro` zobrazený ve starších dokumentech. Odešlete jeden chat bez odpovídajícího mapování: MITM zaznamená přesný příchozí `model:` a předá požadavek. Mapujte tuto doslovnou hodnotu, pak je další požadavek zachycen a směrován k vašemu cíli.

### 3.5 Upozornění na rizika

AgentBridge zachycuje pověření (tokeny OAuth, klíče API ), které IDE používá k ověření u poskytovatelů upstream. Toto jsou** maskované před přihlášením** (viz §2.7), ale jsou viditelné pro vrstvu MITM OmniRoute. První aktivace každého agenta zobrazí modální upozornění na riziko.

### 3.6 Údržba a diagnostika

Přístrojová deska odhaluje a** Údržba a diagnostika** karta (`AgentBridgeMaintenanceCard`, v `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) , která povrchy operačních tras MITM, které dříve neměly žádné UI. Jeho podtitul: _"Samotestujte zachycovací kanál, vraťte zbývající stav systému a přesuňte nastavení mezi počítači."_ Pomocníci kartových klientů žijí v `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Tlačítko                   | Trasa                                  | Co to dělá                                                                                                                                                                                              |
| -------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnostikovat**         | `GET /api/tools/agent-bridge/diagnose` | Spustí autotest sběrného potrubí a zobrazí zprávu o každé kontrole (nápověda k nápravě ✓/✗ + ).                                                                                                         |
| **Opravit**                | `POST /api/tools/agent-bridge/repair`  | Vrátí osiřelý stav systému MITM (DNS spoof položky, kořenový CA, systémový proxy), který zůstal po havárii nebo SIGKILL. Idempotent — hlásí "Nic k opravě", když je stav čistý.                         |
| **Odebrat CA**             | `DELETE /api/tools/agent-bridge/cert`  | Zruší důvěru a odebere kořenový MITM CA z úložiště důvěryhodnosti OS (explicitní, idempotentní). Zobrazuje se pouze v případě, že je CA aktuálně důvěryhodný; vyžaduje vložené "Odebrat CA?" potvrzení. |
| **Exportovat konfiguraci** | `GET /api/tools/agent-bridge/config`   | Stáhne přenosnou konfiguraci JSON (viz §3.7).                                                                                                                                                           |
| **Importovat konfiguraci** | `POST /api/tools/agent-bridge/config`  | Nahraje dříve exportovanou konfiguraci JSON (viz §3.7).                                                                                                                                                 |

Každá karta agenta má také svou vlastní** Obnovit výchozí** button (`POST /api/tools/agent-bridge/agents/{id}/reset`) — jedno kliknutí zpět pro každého agenta, které odkryje pouze hostitele daného agenta, vymaže jeho uložená mapování modelu a resetuje jeho stav `dns_enabled`/`setup_completed`, takže IDE po úplném restartu znovu mluví se skutečným upstreamem. To ano** ne** dotknout se sdíleného serveru MITM nebo kořenového CA (ostatní agenti na nich mohou stále záviset) — ti zůstanou dosažitelní prostřednictvím karty serveru a** Odstraňte CA** akce výše. Na Windows také best-effort spouští `ipconfig /flushdns`, protože klient Windows DNS ukládá položky souborů hostitelů do mezipaměti a jinak nezahodí právě odstraněný spoof.

**Diagnostické kontroly** (`summarizeDiagnostics()` v `src/mitm/inspector/diagnostics.ts`). Trasa vede efektivní sondu pro každou z nich a přivádí logické hodnoty do čistého sumarizátoru; vrátí se jeden verdikt `healthy` plus nápověda pro případ selhání:

| Zkontrolujte jméno | Co ověřuje                                               | Tip na selhání                                                                                                                             |
| ------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `server-running`   | Proces serveru MITM je aktivní                           | "Server MITM neběží. Spusťte jej z karty AgentBridge."                                                                                     |
| `server-reachable` | Server MITM přijímá připojení na svém portu (probe TCP ) | "Server MITM nepřijímá připojení na svém portu. Zkontrolujte, zda je port volný a zda máte oprávnění jej svázat."                          |
| `cert-exists`      | Certifikát MITM byl vygenerován na disku                 | "Zatím nebyl vygenerován žádný certifikát MITM. Vygenerujte jej na kartě AgentBridge."                                                     |
| `cert-trusted`     | Kořen MITM CA je v úložišti důvěryhodnosti OS            | "Kořenový CA MITM úložištěm OS důvěryhodný, takže zachycení TLS selže. Důvěřujte certifikátu z karty AgentBridge."                         |
| `dns-configured`   | Názvy cílových hostitelů jsou falešné v `/etc/hosts`     | "Názvy cílových hostitelů nejsou v /etc/hosts falešné, takže provoz nikdy nedosáhne proxy. Povolte DNS pro agenty, které chcete zachytit." |

**Banner osiřelého stavu:** když stránka detekuje stav, který zůstal po havárii (DNS spoof / CA / proxy systému), na kartě se zobrazí jantarový banner — _"Předchozí relace zanechala stav systému za sebou (DNS spoof, CA nebo systémový proxy). Spusťte opravu, abyste to vyčistili."_ — a zvýrazní** Opravit** tlačítko. `Repair` je analogií příznaku ProxyBridge `--cleanup` na aplikační vrstvě (deleguje na `repairMitm()` v `src/mitm/manager.ts`).

> Kořen MITM CA je nainstalovaný napříč stop/start, aby se zabránilo opakovaným výzvám sudo (stejné chování jako mitmproxy/Charles), takže jeho odstranění je explicitní** Odebrat CA** akci spíše než něco, co se děje automaticky při zastavení.

### 3.7 Přenosná konfigurace import/export

AgentBridge může serializovat** laditelné operátorem** stav do verzovaného JSON blobu, takže nastavení lze replikovat mezi počítači. Serializátor je `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), ověřený `AgentBridgeConfigSchema`.

Export obsahuje přesně tři kusy (vestavěné výchozí hodnoty jsou záměrně**NOT** exportovány, takže import je nikdy neduplikuje ani s nimi nebude bojovat):

| Pole             | Zdroj                                                          | Poznámky                                                                    |
| ---------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `bypassPatterns` | uživatelem definované vzory obcházení (`agent_bridge_bypass`)  | výchozí vzory bank/gov/okta jsou vyloučeny                                  |
| `customHosts`    | Vlastní hostitelé Traffic Inspector (`inspector_custom_hosts`) | každý: `{ host, kind: "llm"\|"app"\|"custom", label? }`                     |
| `agentMappings`  | mapování modelu na agenta (`agent_bridge_mappings`)            | `{ [agentId]: [{ source, target }] }` pro každého agenta, který má mapování |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Chování při importu** (`POST /api/tools/agent-bridge/config`): vzory obcházení a mapování podle agentů** nahradit velkoobchod** ; jsou přidáni vlastní hostitelé** idempotentně** (`INSERT OR IGNORE`). Soubor, který mapuje stejný model více než jednou pro jednoho agenta, je odmítnut pomocí `400` a nic se neukládá. Odpověď uvádí, kolik z nich bylo použito:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

co je**NOT** v konfiguraci: stav běhu serveru, cesty certifikátu, stav DNS na agenta, cesta CA upstream a nastavení TPROXY — to jsou stav host/runtime, nikoli přenosné preference.

---

## §4 Reference na agenta

| #   | Činidlo            | Postavení          | Hostitelé zachyceni                                                | Mapování modelu platí pro                                                   | Typ ověření    |
| --- | ------------------ | ------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | -------------- |
| 1   | **Antigravity**    | ✅ podporováno     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth |
| 2   | **Kiro (AWS)**     | Omezené (1)        | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4      |
| 3   | **GitHub Copilot** | ✅ podporováno     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth   |
| 4   | **OpenAI Codex**   | ✅ podporováno (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | OpenAI klíč    |
| 5   | **Cursor IDE**     | Pouze zachytit (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth   |
| 6   | **Zed Industries** | Pouze zachytit (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth      |
| 7   | **Claude Code**    | ✅ podporováno (1) | `api.anthropic.com` (přihlášení)                                   | `/v1/messages`                                                              | Anthropic klíč |
| 8   | **Otevřete kód**   | ✅ podporováno     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` pod `/zen/v1` a `/zen/go/v1` | API klíč       |
| 9   | **Trae**           | 🔍 Vyšetřování     | TBD — viz §8                                                       | —                                                                           | TBD            |
| 10  | **GHE Copilot**    | Podporováno ✅ (5) | hostitelé vašeho připojení GHE Copilot                             | stejné cesty jako GitHub Copilot                                            | GitHub OAuth   |

Sloupec mapování byl zkontrolován odesláním každé cesty přes proxy s falešnými servery, nikoli s vlastními aplikacemi agentů.

1. Kiro a Claude Code podíl `api.anthropic.com`. Požadavek, jehož `User-Agent` začíná na `claude-cli/` nebo `claude-code/` patří do Claude Code; jakýkoli jiný požadavek na tohoto hostitele patří Kiro. Zatímco karta Claude Code nemá žádné mapování s cílem, Claude Code používá mapování karty Kiro, takže jejich zastavení pro Claude Code vyžaduje vyčištění obou karet. Vlastní [dokumentace brány firewall](https://kiro.dev/docs/privacy-and-security/firewalls/) Kiro neuvádí `api.anthropic.com`; uvádí `runtime.<region>.kiro.dev` a `q.<region>.amazonaws.com`, které AgentBridge nezachycuje.
2. pouze požadavky HTTP. Codex nejprve zkouší WebSocket ; proxy to odmítne pomocí `426` a Codex pak použije HTTP pro relaci (přečtěte si ve zdroji Codex 0.180.0). Tělo zstd, které přesahuje 16 MiB není mapováno.
3. Cursor IDE mluví se `api2.cursor.sh` přes Connect/gRPC protobuf, který proxy nečte.
4. Vlastní poskytovatel Zed OmniRoute volá `cloud.zed.dev`, které AgentBridge nezachytí.
5. **Začněte DNS** nepřidá tyto hostitele do `/etc/hosts`, protože agent nemá žádného pevného hostitele. Přidejte položky sami.

### Kroky průvodce nastavením (na agenta)

Každá karta agenta má 3fázového průvodce nastavením:

1. **Ověřte předpoklady** — Server běží? Certifikát důvěryhodný? IDE nainstalováno (automaticky zjištěno)?
2. **Povolit DNS** — Přidá položky `/etc/hosts` (vyžaduje sudo). Ukazuje přesně, které řádky budou přidány.
3. **Mapové modely** — Volitelná tabulka mapování modelu. Zástupné znaky jsou přijímány.

### Detekce agenta

U agentů 1–8 se AgentBridge pokusí automaticky detekovat instalaci IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Detekce používá cesty specifické pro OS a binární kontroly (např. `code --list-extensions | grep github.copilot` pro Copilot, `~/.config/antigravity/` pro Antigravity).

---

## §5 Zabezpečení

### Byla použita tvrdá pravidla

| Pravidlo                          | Aplikace                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Všechny chyby obsluhy jsou dezinfikovány před zadáním odpovědi nebo vyrovnávací paměti      |
| **#13** Shell env-passing         | Úpravy `/etc/hosts` používají volbu `env` — žádná řetězcová interpolace cest                |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` je LOCAL_ONLY + SPAWN_CAPABLE — zpětná smyčka vynucená před auth |

### Obejit seznam pro citlivé hostitele

Seznam bypassů zajišťuje, že finanční instituce, poskytovatelé OAuth/SSO a další citliví hostitelé jsou** nikdy dešifrováno** . Jejich provoz TLS prochází jako transparentní tunel TCP — OmniRoute nikdy nevidí prostý text.

Mezi výchozí vzory bypassu patří:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (systémové služby Apple)

Uživatelem přidané vzory vynechání jsou uloženy v tabulce `agent_bridge_bypass` a mají přednost před vším.

### Tajné maskování

`maskSecrets()` z `src/mitm/maskSecrets.ts` se použije:

- Na každou žádost tělo před `TrafficBuffer.push()`
- Na každé hlavičce před protokolováním nebo vysíláním

Vzory: tokeny předpon `sk-`/`ak-`/`pk-`, tokeny `Bearer` a obecné tokeny ≥ 40 znaků.

### Upstream CA cert

Když je nastaveno `AGENTBRIDGE_UPSTREAM_CA_CERT`, soubor se čte při spuštění. Pokud cesta existuje, ale soubor je nečitelný, AgentBridge zaprotokoluje jasnou chybu a odmítne se spustit (zabraňuje tichým selháním TLS v podnikových prostředích).

### Známá omezení

- **Port 443 vyžaduje oprávnění** : Na Linux potřebuje AgentBridge `setcap 'cap_net_bind_service=+ep'` na binárním uzlu nebo spustit přes `authbind`. Průvodce nastavením zobrazí pokyny specifické pro operační systém.
- **nutný restart IDE** : Po přesměrování DNS je nutné restartovat IDE, aby se nové rozlišení hostitele projevilo.
- **Pevně zakódované tokeny OAuth** : Někteří agenti (Kiro, Antigravity) ukládají obnovovací tokeny OAuth lokálně. Tyto jsou transparentní pro AgentBridge — vidí token Nositele v každém požadavku, který je před protokolováním maskován.
- **Electron frontendy potřebují `NODE_EXTRA_CA_CERTS`** : IDEs, jehož frontend běží na přibaleném běhovém prostředí Node/Electron ignoruje úložiště důvěryhodnosti OS/NSS a musí být spuštěno z prostředí s nastaveným `NODE_EXTRA_CA_CERTS` (viz §3.2). Příznak, když chybí: backend IDE se ověřuje (MITM ukazuje `200` s), ale UI zůstává odhlášen.
- **Antigravity 2.25.0 na macOS: jazykový server nepřijímá most CA** : v sestavě na Antigravity 2.25.0 (#18016) selže Go `language_server` s `x509: certificate signed by unknown authority`, zatímco `security verify-cert` a `curl` přijímají přemosťovací certifikát na stejném počítači. Binární soubor nese vložený kořenový seznam Google a nemá žádný příznak pro vlastní kořeny. Jeho řetězce pojmenovávají pole `ca_cert_path`, ale nebylo nalezeno nic, co by jej nastavilo. Není znám žádný podporovaný způsob, jak zajistit, aby tato sestava přijala most CA, takže jej AgentBridge nemůže zachytit. Jiné verze Antigravity a další platformy nebyly zkontrolovány.
- **Mapování nemůže cílit na poskytovatele, kterého OmniRoute dosáhne na vlastním hostiteli agenta** : například Codex mapované na model `codex/` (`chatgpt.com`), když OmniRoute běží na počítači, jehož DNS je přesměrováno. Vlastní požadavek OmniRoute se pak vrátí zpět k proxy. Na certifikátu selže. Pokud bylo OmniRoute zahájeno `NODE_EXTRA_CA_CERTS` ukazujícím na můstek CA, požadavek projde nebo se opakuje bez konce, když je také mapován model, o který se OmniRoute žádá. Mapujte na poskytovatele u jiného hostitele.
- **Vícenásobné instalace stejného IDE jsou nezávislé** : systémová instalace (např. `/usr/share/antigravity/antigravity`) a uživatelská „úplná“ instalace (např. `~/AntigravityIDE_Full/antigravity-ide`) jsou samostatné procesy s vlastním runtimem — každý musí být znovu spuštěn s vloženým CA. Před opětovným spuštěním určete, který z nich běží, pomocí jeho binární cesty.
- **Identitu nastavuje systémová výzva agenta, nikoli směrovaný model** : když přemapujete model agenta na jiného poskytovatele, odpověď si stále nárokuje nativní identitu agenta (např. Antigravity odpoví "Jsem poháněn Gemini"), protože IDE to vloží do systémové výzvy. Potvrďte skutečný backend v `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), nikoli dotazem modelu, kdo to je.

---

## §6 Odstraňování problémů

### Konflikt portu 443

Pokud na portu 443 již naslouchá jiný proces (webový server, VPN atd.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Nebo přesuňte druhou službu na jiný port. Samotné AgentBridge se nemůže přesunout: přesměrování DNS posílá hostitele agenta na `127.0.0.1`, ale zachovává cílový port, takže proxy musí naslouchat na 443. OmniRoute ho vždy spustí tam a `MITM_LOCAL_PORT` to nemění.

### Certifikát není důvěryhodný

Pokud IDE po spuštění AgentBridge zobrazuje chyby TLS :

1. Ověřte, zda byl certifikát nainstalován: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) nebo `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Některé aplikace udržují svůj vlastní důvěryhodný obchod (Firefox, Chrome na Linux). Spusťte znovu "Trust Cert" a zkontrolujte obchod s certifikáty NSS/Firefox-specific.
3. Restartujte IDE poté, co důvěřovat relacím — během letu TLS používají starý stav důvěryhodnosti.

### IDE se odhlásil / "chyba připojení" navzdory důvěryhodnému CA

Příznak: po přesměrování DNS a důvěře v CA se otevře IDE na bázi elektronů (např. Antigravity)** odhlášen** nebo zobrazuje chybu authentication/connection, přesto protokol MITM ukazuje volání bootstrapu (`loadCodeAssist`, `fetchAvailableModels`, …) vracející `200`.

Příčina: IDE** přibalené běhové prostředí Node/Electron ignoruje úložiště důvěryhodnosti OS** . Nativní backend (jazykový server Go) důvěřuje OS CA a ověřuje se, ale frontend Electron — takže UI věří, že je offline.

Pokud protokol jazykového serveru (`~/Library/Logs/Antigravity/language_server.log` na macOS) zobrazuje `x509: certificate signed by unknown authority`, samotný backend odmítne CA a níže uvedená oprava se nepoužije. Viz Známá omezení v §5.

Oprava (oba kroky): export `NODE_EXTRA_CA_CERTS=<ca.crt>`** a znovu spusťte IDE z tohoto shellu** , nikoli z ikony na ploše. Úplné ukončení prvního IDE Jednotný zámek — Electron znamená, že druhé spuštění pouze zaměří stávající proces a nové prostředí je ignorováno. Viz §3.2. To zrcadlí otevřenou upstream sestavu, kde samostatný agent pracuje přes MITM, ale varianta IDE selže při stejném nastavení.

### DNS se nešíří

Zkontrolujte, zda byl `/etc/hosts` aktualizován:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Vyprázdnit mezipaměť DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE nebyl zjištěn

Automatická detekce používá běžné instalační cesty. Pokud detekce selže, ale IDE je nainstalován:

- Zkontrolujte, zda se binární soubor IDE nenachází na nestandardním místě
- Průvodce nastavením stále funguje selhání detekce — jen znamená, že odznak neukáže cestu instalace

### Chyby obslužné rutiny (načítání proti proudu se nezdaří)

Pokud AgentBridge zachytí, ale všechny požadavky selžou:

1. Ověřte, že je na `/dashboard/providers` připojen alespoň jeden poskytovatel
2. Zkontrolujte protokoly serveru OmniRoute : `APP_LOG_LEVEL=debug` v `.env`
3. Ověřte `OMNIROUTE_BASE_URL` body ke správnému koncovému bodu routeru (výchozí: `http://127.0.0.1:20128`)

---

## §7 API reference

Všechny cesty jsou `LOCAL_ONLY` (pouze zpětná smyčka, vynucené před auth) a `SPAWN_CAPABLE`. Viz `src/server/authz/routeGuard.ts`.

Základní cesta: `/api/tools/agent-bridge/`

| Metoda              | Cesta                                          | Popis                                                                                                                           |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Globální stav serveru + na agenta detection/status                                                                              |
| GET                 | `/api/tools/agent-bridge/agents`               | Seznam registrovaných agentů (id, jméno, hostitelé, životaschopnost, stav)                                                      |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Stav jednoho agenta (cílová konfigurace + detekce + uložený stav)                                                               |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Aktualizujte `setup_completed` pro agenta                                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Spustit detekční sondu pro agenta (`installed`, `version?`, `path?`)                                                            |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS pro agenta (`{enabled: boolean}`)                                                                            |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Mapování modelu pro agenta                                                                                                      |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Vyměňte mapování modelu                                                                                                         |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Obnovit výchozí: zrušte DNS tohoto agenta, vymažte jeho mapování, resetujte jeho stav (viz §3.6)                                |
| POST                | `/api/tools/agent-bridge/server`               | Start/stop/restart server (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                               |
| GET                 | `/api/tools/agent-bridge/cert`                 | Stav certifikátu (`exists`, `trusted`, `path`)                                                                                  |
| POST                | `/api/tools/agent-bridge/cert`                 | Důvěřujte (nainstalujte) kořenovému MITM CA                                                                                     |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Zrušte důvěru (odstraňte) kořen MITM CA — idempotent (viz §3.6)                                                                 |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Obnovte aktivní certifikát bez změny modelu certifikátu (starší list nebo rotace kořenového CA — viz §3.1)                      |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Streamujte aktivní certifikát PEM ke stažení (`ca.crt` pod modelem root-CA, `server.crt` na starší instalaci)                   |
| GET                 | `/api/tools/agent-bridge/bypass`               | Seznam vzorů vynechání (`default` + `user`)                                                                                     |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Nahraďte uživatelem definované vzory bypassu velkoobchodně; server je přečte při spuštění                                       |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Odstraňte jeden uživatelsky definovaný vzor vynechání                                                                           |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autotest sběrného potrubí (viz §3.6)                                                                                            |
| POST                | `/api/tools/agent-bridge/repair`               | Vrátit zpět osiřelý stav systému MITM (viz §3.6)                                                                                |
| GET                 | `/api/tools/agent-bridge/config`               | Export portable config JSON (viz §3.7)                                                                                          |
| POST                | `/api/tools/agent-bridge/config`               | Importovat přenosnou konfiguraci JSON (viz §3.7)                                                                                |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Nakonfigurujte předřazenou cestu CA                                                                                             |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Ověřte + persist upstream CA cestu                                                                                              |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Cesta CA proti proudu — nepřetrvává pouze pro ověření (suché spuštění).                                                         |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY transparentní-dešifrovací režim snímání — viz `docs/security/MITM-TPROXY-DECRYPT.md` (git; není zkompilováno do `/docs`) |

Úplná schémata OpenAPI : značka `docs/openapi.yaml` → `AgentBridge`.

---

## §8 Plán

### Trae vyšetřování

Trae je relativně nový asistent kódování AI. Před implementací handleru:

1. Identifikujte binary/extension na tržištích VS Code / JetBrains nebo jako samostatnou aplikaci
2. Zachyťte provoz pomocí mitmproxy a objevte hostitele API a tvary koncových bodů
3. Určete mechanismus ověřování
4. Posuďte go/no-go na základě zjistitelnosti TOS a API

Dokud vyšetřování neskončí, na kartě Trae na řídicím panelu se zobrazuje odznak „Vyšetřování“ s odkazem „Nahlásit životaschopnost“. Obslužný útržek na `src/mitm/handlers/trae.ts` vyvolá strukturovanou chybu `Not yet implemented`.

### Backlog agenti (MITM vyžaduje — žádná vlastní základní podpora URL )

Následující nástroje nepodporují vlastní základní URLs ve svých aktuálních verzích, takže MITM je jedinou cestou zachycení. Čeká se na posouzení životaschopnosti:

- **Windsurf** (Codeium/Cognition)
- **Amp** (zdrojový graf)
- **Amazon Q / Kiro CLI** (AWS Bedrock — oddělené od Kiro IDE)
- **Cowork** (Anthropic desktop)

Poznámka: GitHub Copilot CLI ≥ v1.0.19 podporuje `COPILOT_PROVIDER_BASE_URL` — použití přímé konfigurace místo MITM pro tento nástroj.
