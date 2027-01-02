# AgentBridge (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge je proxy MITM OmniRoute(Man-in-the-Middle). Zachytáva prevádzku HTTPS od agentov IDE AI, zaznamenáva ju v Traffic Inspector a odosiela požiadavky, ktoré majú model mapovania, prostredníctvom smerovacieho nástroja OmniRoute. Mapovanie modelu funguje pre Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code a otvorený kód. Pre Kiro AgentBridge zachytáva iba `api.anthropic.com`, nie hostiteľov, ktorých Kiro publikuje. Cursor a Zed sú len zajatie a Trae je stále predmetom vyšetrovania. § 4 obsahuje podrobnosti o každom agentovi.

**Umiestnenie palubnej dosky:** `/dashboard/tools/agent-bridge`** Skupina bočného panela:** Nástroje (po cloudových agentoch)** Pozri tiež:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — monitoruje všetku zachytenú premávku v reálnom čase; `docs/security/MITM-TPROXY-DECRYPT.md` (git; nie je kompilované do `/docs`) — Linux TPROXY transparentný dešifrovací režim snímania riadený cestou `/api/tools/agent-bridge/tproxy`.

---

## §1 Prehľad

### čo je AgentBridge?

Keď agent IDE (napr. GitHub Copilot, Cursor, Claude Code) uskutoční volanie API, pripojí sa priamo k poskytovateľovi AI upstream (OpenAI, Anthropic atď.). AgentBridge zachytí toto pripojenie transparentne na úrovni TLS — bez potreby akejkoľvek zmeny konfigurácie agenta. Požiadavka, ktorej model má uložené mapovanie, prejde na OmniRoute; akákoľvek iná požiadavka zostáva pôvodnému poskytovateľovi nezmenená.

To znamená, že môžete:

- **Presmerujte agenta k inému poskytovateľovi** (pre agentov, ktorí podporujú mapovanie, pozri §4): Copilot žiada o model OpenAI ? Pošlite ho Anthropic Claude, Gemini alebo ktorémukoľvek z 590 poskytovateľov OmniRoute.
- **Použiť modelové mapovania** : `gemini-3-flash` → `claude-sonnet-4.7`, bez zmeny agenta.
- **Sledujte všetku návštevnosť agentov** : každá zachytená žiadosť je zverejnená [dopravnému inšpektorovi](./TRAFFIC_INSPECTOR.md).
- **Použiť odolnosť OmniRoute** : kombinované smerovanie, ističe, núdzové riešenia a sledovanie nákladov fungujú aj pre mapované požiadavky.

### Umiestňovanie vs. trh

| Funkcia              | 9 smerovač | anti-api | llm-interceptor | **OmniRoute AgentBridge** |
| -------------------- | :--------: | :------: | :-------------: | :-----------------------: |
| Antigravity          |     ✓      |    ✓     |        —        |             ✓             |
| GitHub Copilot       |     ✓      |    ✓     |        —        |             ✓             |
| Kiro (AWS)           |     ✓      |    ✓     |        —        |   Obmedzené (pozri § 4)   |
| OpenAI Codex         |     —      |    ✓     |        —        |             ✓             |
| Cursor IDE           |     ✓      |    ✓     |        —        |       Iba zachytiť        |
| Zed Industries       |     —      |    ✓     |        —        |       Iba zachytiť        |
| Claude Code          |     —      |    —     |        ✓        |             ✓             |
| Otvorte kód          |     —      |    —     |        ✓        |             ✓             |
| Trae                 |     —      |    —     |        —        |      🔍 Vyšetrovanie      |
| Prístrojová doska UI |     ✓      |    ✗     |        ✗        |             ✓             |
| Dopravný inšpektor   |     ✗      |    ✗     |        ✓        |             ✓             |
| smerovanie OmniRoute |     ✗      |    ✗     |        ✗        |             ✓             |
| Mapovanie modelu UI  |     ✗      |    ✗     |        ✗        |             ✓             |
| Zoznam obchvatov     |     ✗      |    ✗     |        ✓        |             ✓             |
| Upstream CA cert     |     ✗      |    ✗     |        ✓        |             ✓             |

---

## §2 Architektúra

### 2.1 Prehľad komponentov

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

### Server 2.2 MITM (`src/mitm/server.cjs`)

Hlavný server MITM beží ako podriadený proces Node.js CJS (aby sa predišlo prepisovaniu existujúcej kódovej základne CJS ). to:

- Počúva na porte 443 (vyžaduje oprávnenie alebo `authbind`/`setcap`)
- Prijíma tunely CONNECT zo OS (cez presmerovanie `/etc/hosts` DNS )
- Generuje certifikáty TLS pre SNI podpísané AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Vyrieši cieľového agenta podľa hlavičky hostiteľa cez register `targets/index.ts`
- Odošle do vrstvy obsluhy TypeScript cez HTTP do `http://127.0.0.1:20128`

`TARGET_HOSTS` sa načítava zo `DATA_DIR/mitm/targets.json` (zapísaného `targets/index.ts` pri zavádzaní), čo umožňuje dynamické aktualizácie bez reštartovania servera CJS.

> **Root-CA model (#6684).** Vyššie uvedený popis per-SNI-cert-signed-by-a-CA je trvalý model root-CA pridaný v #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, s opätovným použitím kryptomeny CA/leaf už osvedčenej pre TPROXY v `src/mitm/tproxy/dynamicCert.ts`) — nahrádza starší jediný statický list s vlastným podpisom (`src/mitm/cert/generate.ts`, stále rozsahom iba na holý disk `server.crt` `server.key` ) na antigravit.** Migračné správanie** : nová inštalácia (bez predchádzajúceho `server.crt`) automaticky získa model root-CA; inštalácia, ktorá už dôverovala starému statickému listu, ho používa, kým operátor nenastaví `MITM_ROOT_CA_ENABLED=true` a reštartuje most (`src/mitm/cert/migration.ts` je čistá rozhodovacia funkcia — dôveryhodná MITM CA, ktorá môže podpísať list pre** akékoľvek** hostiteľ je materiálne výkonnejší ako starý list s pevnou sieťou SAN, takže prepínač nie je nikdy tichý pri už dôveryhodnej inštalácii). Certifikát CA nainštaluje do rovnakého slotu `omniroute-mitm.crt` trust-store, ktorý používal starý list (`cert/install.ts::installCaCert`) — nie je potrebné vyčistenie pomocou dvojitého trustu.

### 2.3 Základňa rukoväte (`src/mitm/handlers/base.ts`)

Všetci správcovia agentov rozširujú `MitmHandlerBase`:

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

Každý handler zavolá `hookBufferStart()` pred proxy a `hookBufferUpdate()` po dokončení. Tieto posúvajú záznamy `InterceptedRequest` do `globalTrafficBuffer` (pozri [dopravný inšpektor](./TRAFFIC_INSPECTOR.md) § 4).

### 2.4 Register cieľov (`src/mitm/targets/`)

Každý agent má deklaratívny cieľový súbor:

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

Register (`targets/index.ts`) exportuje `ALL_TARGETS` a vydáva `DATA_DIR/mitm/targets.json` pri zavádzaní systému.

### 2.5 Zoznam prechodov a vynechaní (`src/mitm/passthrough.ts`)

**Zoznam obchvatov** (najskôr začiarknuté, s prednosťou pred cieľovou zhodou):

- Predvolené vzory: bankoví hostitelia, `.gov.`, poskytovatelia OAuth/SSO (Okta, Auth0) atď.
- Používateľské vzory: uložené v tabuľke DB `agent_bridge_bypass`
- Vynechaní hostitelia dostanú transparentný tunel TCP — TLS is** nikdy nedešifrované**

**Predvolená hodnota prechodu** (žiadna zhoda cieľa a nie je v obchvate):

- Tiež prijíma TCP tunel — spojenia nie sú nikdy prerušené
- Zabraňuje AgentBridge narúšať všeobecnú systémovú prevádzku HTTPS

Priorita smerovania:

```
bypass list → target match → passthrough
```

### 2.6 Upstream CA cert (`src/mitm/upstreamTrust.ts`)

Pre podnikové sieťové prostredia s vlastným CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Keď je nastavený, nakonfiguruje globálneho dispečera `undici` s dodatočným certifikátom CA, čo umožňuje AgentBridge osloviť poskytovateľov upstream prostredníctvom firemných serverov proxy pre ukončenie TLS.

### 2.7 Tajné maskovanie (`src/mitm/maskSecrets.ts`)

Nezávislý skener čistých priestorov sa používa na telá žiadostí a hlavičky poverení** predtým** vstupujú do vyrovnávacej pamäte Traffic Inspector alebo do akéhokoľvek denníka. Vykonáva jeden lineárny prechod:

- tokeny s predponou `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- poverenia RFC 6750 `Authorization: Bearer <token>` s prioritou celého tokenu
- Všeobecné dlhé nepriehľadné tokeny (≥ 40 znakov), vrátane bodkovaných a vyplnených formulárov

`sanitizeHeaders()` zadáva zachované názvy malými písmenami, deterministicky spája hodnoty poľa, odstraňuje zdieľaný zoznam odmietnutých hop-by-hop/framing (vrátane autentifikácie proxy), úplne rediguje `cookie` a `set-cookie` a deleguje hodnoty poverení na skener.

---

## §3 Nastavenie

### 3.1 Start/stop server MITM

Použite serverovú kartu AgentBridge na `/dashboard/tools/agent-bridge`:

| Akcia              | Popis                                                                                                                                                                                                                                                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Spustite server    | Vytvorí `src/mitm/server.cjs` na porte 443. V rámci modelu root-CA vytvorí `ca.crt` pri prvom spustení a dôveruje aktívnemu certifikátu, keď je dostupné sudo heslo                                                                                                                                                                                                |
| Zastaviť server    | Elegantne vypne podriadený proces                                                                                                                                                                                                                                                                                                                                  |
| Reštartujte server | Zastaviť + štart (prevezme zmeny cieľa a vygenerovaný certifikát)                                                                                                                                                                                                                                                                                                  |
| Trust Cert         | Nainštaluje aktívny certifikát do dôveryhodného obchodu OS : `DATA_DIR/mitm/ca.crt` pod modelom root-CA, `DATA_DIR/mitm/server.crt` na starú inštaláciu listu                                                                                                                                                                                                      |
| Stiahnite si Cert  | Stiahne aktívny certifikát na manuálnu inštaláciu (`omniroute-mitm-ca.crt` = `ca.crt`, alebo `omniroute-mitm.crt` = `server.crt` v staršej inštalácii s listom)                                                                                                                                                                                                    |
| Obnoviť Cert       | Nikdy nemeňte model certifikátu. Inštalácia staršieho listu: vytvorí nový `server.crt`/`server.key` (reštartuje server, aby ho mohol podávať). Root-CA model: rotuje `ca.crt`/`ca.key`, odmietnuté, kým beží server; starý dôveryhodný CA je najskôr nedôveryhodný (potrebuje sudo heslo), alebo sa rotácia preruší. Klienti musia potom znova dôverovať novému CA |

### 3.2 Dôverujte certifikátu

Certifikátu AgentBridge CA musí OS dôverovať, kým IDEs prijme pripojenie MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (kľúčenka):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Alebo použite tlačidlo "Trust Cert" na ovládacom paneli (spustí príslušný príkaz pre váš OS, v prípade potreby s príkazovým riadkom sudo).

#### Elektrónový IDEs ignoruje OS trust store (`NODE_EXTRA_CA_CERTS`)

Niektoré IDEs — najmä**Antigravity IDE** a ďalšie aplikácie Electron / VS odvodené z kódu — spájajú svoje vlastné Node.js runtime, ktoré** nekonzultuje s obchodom OS trust store** pre odchádzajúce `fetch` /HTTPS. Dôverovať CA na úrovni OS/NSS stačí pre natívneho IDE** backend** (napr. server jazyka Go, ktorý používa balík OS CA. O serveri Antigravity 2.25.0 na macOS sa uvádzalo, že odmietol CA dôveryhodné pre operačný systém, pozri Známe obmedzenia v §5), ale**Electron frontend** stále zlyhá TLS — sa objaví, keď je aplikácia _odhlásená_ alebo zobrazuje _"chybu pripojenia"_, aj keď protokol MITM ukazuje, že volania bootstrapu backendu vracajú `200`. Vyžadujú sa dva kroky a oba sú dôležité:

1. Explicitne nasmerujte runtime na CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Spustite IDE z tohto shellu.** Spustenie z ikony na ploche / Dock / ponuky Štart áno** nie** zdediť exporty shellu a `~/.config/environment.d/*.conf` sa použije až po novom grafickom prihlásení. Úplne ukončite IDE first — Electron's singleton lock znamená, že druhé spustenie len zameria existujúci proces a nové prostredie sa ignoruje.

Vyššie uvedený krok OS-trust + NSS zostáva nevyhnutný (zásobník siete Chromium používaný niektorými autorizačnými tokmi číta úložisko NSS pre používateľa a má svoje vlastné statické piny pre `*.googleapis.com`, ktoré lokálne dôveryhodné CA prepíše). `NODE_EXTRA_CA_CERTS` pokrýva cestu `fetch` uzla nad ním.

### 3,3 DNS smerovanie

Pre každého agenta, ktorého chcete zachytiť, sa jeho hostiteľ(i) API musí vyriešiť na `127.0.0.1`. AgentBridge spravuje položky `/etc/hosts` automaticky, keď prepnete DNS pre agenta v Sprievodcovi nastavením.

Príklady položiek `/etc/hosts` pre GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mapovanie modelu

Pomocou tabuľky mapovania modelov na každej karte agenta definujte mapovanie zdroja → :

| Zdrojový model (natívny agent) | Cieľový model (OmniRoute) |
| ------------------------------ | ------------------------- |
| `gpt-4o`                       | `claude-sonnet-4.7`       |
| `*` (zástupný znak)            | `claude-haiku-4.7`        |

Zástupný znak `*` mapuje akýkoľvek nerozpoznaný model na zadaný cieľ. Pretrvával v tabuľke `agent_bridge_mappings`.

Proxy aplikuje mapovania iba na cesty uvedené v `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), v porovnaní s celými cestami. Antigravity je výnimka: akákoľvek cesta, ktorá obsahuje zhody `:generateContent` alebo `:streamGenerateContent`. Akákoľvek iná požiadavka smeruje k vlastnému poskytovateľovi agenta nezmenená. Označení agenti** Iba zachytiť** v § 4 nemajú takúto cestu: ich požiadavky sa objavia v dopravnom inšpektorovi, ale mapovanie na nich nemá žiadny vplyv.

V prípade Antigravity má tu uložené mapovanie prednosť pred mapovaním, ktoré kódová stránka CLI alebo synchronizácia modelu ukladá pre rovnaký model, a tu uložený `*` pred ktorýmkoľvek ich. Úsilie uvažovania nastavené na stránke kódu CLI stále platí, kým sa mapovania karty Antigravity znova neuložia.

> **Tip — objavte skutočný model agenta IDs.** IDE môže odosielať názvy modelov, ktoré sa líšia od jeho označení UI a ktoré sa medzi hlavnými verziami menia. Napríklad**Antigravity 2** posiela `gemini-3.1-pro-low`, `gemini-pro-agent` a `gemini-3.1-flash-lite` cez drôt — nie `gemini-2.5-pro` zobrazené v starších dokumentoch. Pošlite jeden chat bez zodpovedajúceho mapovania: MITM zaznamená presne prichádzajúce `model:` a odošle požiadavku. Zmapujte túto doslovnú hodnotu, potom bude ďalšia požiadavka zachytená a nasmerovaná do vášho cieľa.

### 3.5 Upozornenie na riziká

AgentBridge zachytáva poverenia (tokeny OAuth, kľúče API ), ktoré IDE používa na autentifikáciu u poskytovateľov upstream. Toto sú** maskované pred prihlásením** (pozri §2.7), ale sú viditeľné pre vrstvu MITM OmniRoute. Prvá aktivácia každého agenta zobrazí modálny oznam o odmietnutí rizika.

### 3.6 Údržba a diagnostika

Prístrojová doska odhaľuje a** Údržba a diagnostika** karta (`AgentBridgeMaintenanceCard`, v `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`), ktorá zobrazuje operačné trasy MITM, ktoré predtým nemali UI. Jeho podtitul: _"Samotestujte kanál zachytávania, zrušte zostávajúci stav systému a presuňte nastavenie medzi počítačmi."_ Pomocníci kartových klientov žijú v `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Tlačidlo                    | Trasa                                  | Čo to robí                                                                                                                                                                                          |
| --------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnostikujte**          | `GET /api/tools/agent-bridge/diagnose` | Spustí samočinný test zachytávacieho potrubia a zobrazí správu o každej kontrole (✓/✗ + tip na nápravu).                                                                                            |
| **Oprava**                  | `POST /api/tools/agent-bridge/repair`  | Zruší osamotený stav systému MITM (DNS spoof položky, root CA, systémový proxy), ktorý zostal po zlyhaní alebo SIGKILL. Idempotent — hlási „Nie je čo opraviť“, keď je stav čistý.                  |
| **Odstrániť CA**            | `DELETE /api/tools/agent-bridge/cert`  | Zruší dôveru a odstráni koreň MITM CA z dôveryhodného úložiska OS (explicitné, idempotentné). Zobrazuje sa iba vtedy, keď je CA momentálne dôveryhodný; vyžaduje inline "Odstrániť CA?" potvrdenie. |
| **Exportovať konfiguráciu** | `GET /api/tools/agent-bridge/config`   | Stiahne prenosnú konfiguráciu JSON (pozri § 3.7).                                                                                                                                                   |
| **Importovať konfiguráciu** | `POST /api/tools/agent-bridge/config`  | Nahrá predtým exportovanú konfiguráciu JSON (pozri § 3.7).                                                                                                                                          |

Každá karta agenta má tiež svoju vlastnú** Obnoviť predvolené** tlačidlo (`POST /api/tools/agent-bridge/agents/{id}/reset`) — jedno kliknutie pre každého agenta, ktoré zruší spoof iba hostiteľov daného agenta, vymaže jeho uložené modelové mapovania a resetuje jeho stav `dns_enabled`/`setup_completed`, takže IDE po úplnom reštartovaní znova hovorí so skutočným upstreamom. áno** nie** dotknite sa zdieľaného servera MITM alebo root CA (ostatní agenti môžu od nich stále závisieť) — tí zostávajú dostupní prostredníctvom karty servera a** Odstráňte CA** vyššie uvedená akcia. Na Windows tiež beží `ipconfig /flushdns`, pretože klient Windows DNS ukladá položky súborov hostiteľov do vyrovnávacej pamäte a inak nezahodí práve odstránený spoof.

**Diagnostické kontroly** (`summarizeDiagnostics()` v `src/mitm/inspector/diagnostics.ts`). Trasa spúšťa efektívnu sondu pre každú z nich a zavádza boolovské hodnoty do čistého sumarizátora; vráti sa jeden verdikt `healthy` plus nápoveda pre prípad zlyhania:

| Skontrolujte meno  | Čo overuje                                                  | Tip na zlyhanie                                                                                                                                   |
| ------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Proces servera MITM je aktívny                              | "Server MITM nebeží. Spustite ho z karty AgentBridge."                                                                                            |
| `server-reachable` | Server MITM prijíma pripojenia na svojom porte (probe TCP ) | "Server MITM neprijíma pripojenia na svojom porte. Skontrolujte, či je port voľný a či máte privilégiá na jeho prepojenie."                       |
| `cert-exists`      | Certifikát MITM bol vygenerovaný na disku                   | "Zatiaľ nebol vygenerovaný žiadny certifikát MITM. Vygenerujte ho na karte AgentBridge."                                                          |
| `cert-trusted`     | Koreň MITM CA je v dôveryhodnom obchode OS                  | "Koreň MITM CA nie je dôveryhodný úložiskom OS, takže zachytenie TLS zlyhá. Dôverujte certifikátu z karty AgentBridge."                           |
| `dns-configured`   | Cieľové názvy hostiteľov sú sfalšované v `/etc/hosts`       | "Cieľové názvy hostiteľov nie sú v /etc/hosts sfalšované, takže prenos nikdy nedosiahne proxy. Povoľte DNS pre agentov, ktorých chcete zachytiť." |

**Banner v osirotenom stave:** keď stránka zistí stav, ktorý zostal po zlyhaní (DNS spoof / CA / systémový proxy), na karte sa zobrazí žltý banner — _"Predchádzajúca relácia zanechala stav systému (DNS spoof, CA alebo systémový proxy). Vyčistite ho spustením opravy."_ — a zvýrazní** Oprava** tlačidlo. `Repair` je analóg na aplikačnej vrstve príznaku ProxyBridge `--cleanup` (deleguje na `repairMitm()` v `src/mitm/manager.ts`).

> Koreňový CA MITM je nainštalovaný cez stop/start, aby sa predišlo opakovaným výzvam sudo (rovnaké správanie ako mitmproxy/Charles), takže jeho odstránenie je explicitné** Odstrániť CA** namiesto niečoho, čo sa deje automaticky pri zastavení.

### 3.7 Prenosná konfigurácia import/export

AgentBridge môže serializovať** laditeľné operátorom** stav do blobu JSON s verziou, aby bolo možné nastavenie replikovať naprieč počítačmi. Serializátor je `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), overený `AgentBridgeConfigSchema`.

Export obsahuje presne tri kusy (vstavané predvolené hodnoty sú zámerne**NOT** exportované, takže import ich nikdy neduplikuje ani s nimi nebude bojovať):

| Pole             | Zdroj                                                           | Poznámky                                                                     |
| ---------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `bypassPatterns` | užívateľom definované vzory premostenia (`agent_bridge_bypass`) | predvolené vzory bank/gov/okta sú vylúčené                                   |
| `customHosts`    | Vlastní hostitelia Traffic Inspector (`inspector_custom_hosts`) | každý: `{ host, kind: "llm"\|"app"\|"custom", label? }`                      |
| `agentMappings`  | mapovania modelu podľa agenta (`agent_bridge_mappings`)         | `{ [agentId]: [{ source, target }] }` pre každého agenta, ktorý má mapovania |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Správanie importu** (`POST /api/tools/agent-bridge/config`): vzory premostenia a mapovania podľa agentov** nahradiť veľkoobchod** ; pridávajú sa vlastní hostitelia** idempotentne** (`INSERT OR IGNORE`). Súbor, ktorý mapuje rovnaký model viac ako raz pre jedného agenta, je odmietnutý s `400` a nič sa neuloží. Odpoveď uvádza, koľko z nich bolo použitých:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

čo je**NOT** v konfigurácii: stav servera, cesty certifikátu, stav DNS pre agenta, cesta CA upstream a nastavenia TPROXY — ide o stav host/runtime, nie prenosné preferencie.

---

## §4 Referencie na jedného agenta

| #   | agent              | Stav               | Zachytení hostitelia                                               | Mapovanie modelu platí pre                                                  | Typ autorizácie |
| --- | ------------------ | ------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------------- |
| 1   | **Antigravity**    | ✅ podporované     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth  |
| 2   | **Kiro (AWS)**     | Obmedzené (1)      | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4       |
| 3   | **GitHub Copilot** | ✅ podporované     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth    |
| 4   | **OpenAI Codex**   | ✅ podporované (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | kľúč OpenAI     |
| 5   | **Cursor IDE**     | Iba snímanie (3)   | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth    |
| 6   | **Zed Industries** | Iba snímanie (4)   | `api.zed.dev`                                                      | —                                                                           | Zed OAuth       |
| 7   | **Claude Code**    | ✅ podporované (1) | `api.anthropic.com` (prihlásenie)                                  | `/v1/messages`                                                              | kľúč Anthropic  |
| 8   | **Otvorte kód**    | ✅ podporované     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` pod `/zen/v1` a `/zen/go/v1` | kľúč API        |
| 9   | **Trae**           | 🔍 Vyšetrovanie    | TBD — pozri §8                                                     | —                                                                           | TBD             |
| 10  | **GHE Copilot**    | ✅ podporované (5) | hostitelia vášho pripojenia GHE Copilot                            | rovnaké cesty ako GitHub Copilot                                            | GitHub OAuth    |

Mapovací stĺpec bol skontrolovaný odoslaním každej cesty cez proxy s falošnými servermi, nie s vlastnými aplikáciami agentov.

1. Kiro a Claude Code zdieľajú `api.anthropic.com`. Požiadavka, ktorej `User-Agent` začína na `claude-cli/` alebo `claude-code/` patrí do Claude Code; akákoľvek iná požiadavka na tohto hostiteľa patrí Kiro. Zatiaľ čo karta Claude Code nemá žiadne mapovanie s cieľom, Claude Code používa mapovania karty Kiro, takže ich zastavenie pre Claude Code vyžaduje vymazanie oboch kariet. Vlastná [dokumentácia brány firewall](https://kiro.dev/docs/privacy-and-security/firewalls/) Kiro neuvádza `api.anthropic.com`; uvádza `runtime.<region>.kiro.dev` a `q.<region>.amazonaws.com`, ktoré AgentBridge nezachytáva.
2. iba žiadosti HTTP. Codex najprv vyskúša WebSocket ; proxy to odmietne pomocou `426` a Codex potom použije HTTP na reláciu (prečítajte si v zdroji Codex 0.180.0). Telo zstd, ktoré sa rozšíri nad 16 MiB nie je namapované.
3. Cursor IDE hovorí so `api2.cursor.sh` cez Connect/gRPC protobuf, ktorý proxy nečíta.
4. Vlastný poskytovateľ Zed OmniRoute volá `cloud.zed.dev`, ktoré AgentBridge nezachytáva.
5. **Začnite DNS** nepridá týchto hostiteľov do `/etc/hosts`, pretože agent nemá žiadneho pevného hostiteľa. Pridajte položky sami.

### Kroky sprievodcu nastavením (na agenta)

Každá karta agenta má 3-krokového sprievodcu nastavením:

1. **Overte si predpoklady** — Server beží? Certifikát dôveryhodný? IDE nainštalovaný (automaticky rozpoznaný)?
2. **Povoliť DNS** — Pridá položky `/etc/hosts` (vyžaduje sudo). Presne ukazuje, ktoré riadky budú pridané.
3. **Modely máp** — Voliteľná tabuľka mapovania modelov. Zástupné znaky sú akceptované.

### Detekcia agenta

Pre agentov 1–8 sa AgentBridge pokúsi automaticky zistiť inštaláciu IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Detekcia používa cesty špecifické pre OS a binárne kontroly (napr. `code --list-extensions | grep github.copilot` pre Copilot, `~/.config/antigravity/` pre Antigravity).

---

## §5 Zabezpečenie

### Platili tvrdé pravidlá

| Pravidlo                          | Aplikácia                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`    | Všetky chyby obsluhy sú dezinfikované pred zadaním odpovede alebo vyrovnávacej pamäte       |
| **#13** Shell env-passing         | `/etc/hosts` úpravy použite možnosť `env` — žiadna reťazcová interpolácia ciest             |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` je LOCAL_ONLY + SPAWN_CAPABLE — spätná slučka vynútená pred auth |

### Obídenie zoznamu pre citlivých hostiteľov

Zoznam obchvatov zabezpečuje, že finančné inštitúcie, poskytovatelia OAuth/SSO a iní citliví hostitelia sú** nikdy nedešifrované** . Ich prevádzka TLS prechádza ako transparentný tunel TCP — OmniRoute nikdy nevidí čistý text.

Medzi predvolené vzory bypassu patria:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (systémové služby Apple)

Používateľom pridané vzory premostenia sú uložené v tabuľke `agent_bridge_bypass` a majú prednosť pred všetkým.

### Tajné maskovanie

`maskSecrets()` z `src/mitm/maskSecrets.ts` sa použije:

- Na každú žiadosť telo pred `TrafficBuffer.push()`
- Na každej hlavičke pred prihlásením alebo vysielaním

Vzory: tokeny predpony `sk-`/`ak-`/`pk-`, tokeny `Bearer` a všeobecné tokeny ≥ 40 znakov.

### Upstream CA cert

Keď je nastavené `AGENTBRIDGE_UPSTREAM_CA_CERT`, súbor sa načíta pri spustení. Ak cesta existuje, ale súbor je nečitateľný, AgentBridge zaprotokoluje jasnú chybu a odmietne spustiť (zabraňuje tichým zlyhaniam TLS v podnikových prostrediach).

### Známe obmedzenia

- **Port 443 vyžaduje privilégium** : Na Linux potrebuje AgentBridge `setcap 'cap_net_bind_service=+ep'` na binárnom uzle alebo spustiť cez `authbind`. Sprievodca nastavením zobrazí pokyny špecifické pre operačný systém.
- **Vyžaduje sa reštart IDE** : Po presmerovaní DNS je potrebné reštartovať IDE, aby sa nové rozlíšenie hostiteľa prejavilo.
- **Pevne zakódované tokeny OAuth** : Niektorí agenti (Kiro, Antigravity) ukladajú obnovovacie tokeny OAuth lokálne. Tieto sú transparentné pre AgentBridge — vidí token nositeľa v každej požiadavke, ktorý je pred protokolovaním maskovaný.
- **Electron frontendy potrebujú `NODE_EXTRA_CA_CERTS`** : IDEs, ktorého frontend beží na pripojenom runtime Node/Electron ignoruje úložisko dôveryhodnosti OS/NSS a musí byť spustený z prostredia shell s nastaveným `NODE_EXTRA_CA_CERTS` (pozri § 3.2). Symptóm, keď chýba: backend IDE sa overí (MITM zobrazí `200` s), ale UI zostane odhlásený.
- **Antigravity 2.25.0 na macOS: jazykový server neakceptuje most CA** : v správe o Antigravity 2.25.0 (#18016) zlyhá Go `language_server` s `x509: certificate signed by unknown authority` zatiaľ čo `security verify-cert` a `curl` akceptujú premosťovací certifikát na tom istom počítači. Binárny obsahuje vložený koreňový zoznam Google a nemá žiadny príznak pre vlastné korene. Jeho reťazce pomenujú pole `ca_cert_path`, ale nenašlo sa nič, čo by ho nastavilo. Nie je známy žiadny podporovaný spôsob, ako zabezpečiť, aby táto zostava akceptovala most CA, takže ho AgentBridge nemôže zachytiť. Ostatné verzie Antigravity a iné platformy neboli skontrolované.
- **Mapovanie nemôže zacieliť na poskytovateľa, ktorého OmniRoute dosiahne na vlastnom hostiteľovi agenta** : napríklad Codex mapované na model `codex/` (`chatgpt.com`), keď OmniRoute beží na počítači, ktorého DNS je presmerovaný. Vlastná požiadavka OmniRoute sa potom vráti späť na server proxy. Na certifikáte zlyhá. Ak bolo OmniRoute spustené so `NODE_EXTRA_CA_CERTS` smerujúcim na most CA, požiadavka prejde, alebo sa zopakuje bez konca, keď sa zmapuje aj model, ktorý OmniRoute požaduje. Mapujte poskytovateľa na inom hostiteľovi.
- **Viaceré inštalácie rovnakého IDE sú nezávislé** : inštalácia systému (napr. `/usr/share/antigravity/antigravity`) a lokálna „úplná“ inštalácia používateľa (napr. `~/AntigravityIDE_Full/antigravity-ide`) sú samostatné procesy s vlastnými runtimemi — každý musí byť znovu spustený s vloženým CA. Pred opätovným spustením identifikujte, ktorý z nich je spustený, podľa jeho binárnej cesty.
- **Identitu nastavuje systémová výzva agenta, nie smerovaný model** : keď premapujete model agenta na iného poskytovateľa, odpoveď si stále nárokuje natívnu identitu agenta (napr. Antigravity odpovedá "Som poháňaný Gemini"), pretože IDE to vloží do systémovej výzvy. Potvrďte skutočný backend v `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), nie tým, že sa opýtate modelu, kto to je.

---

## §6 Riešenie problémov

### Konflikt portu 443

Ak na porte 443 už počúva iný proces (webový server, VPN atď.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Alebo presuňte druhú službu na iný port. Samotné AgentBridge sa nemôže pohybovať: presmerovanie DNS posiela hostiteľov agenta na `127.0.0.1`, ale zachováva cieľový port, takže proxy musí počúvať na 443. OmniRoute ho vždy spustí tam a `MITM_LOCAL_PORT` to nezmení.

### Certifikát nie je dôveryhodný

Ak IDE po spustení AgentBridge zobrazuje chyby TLS :

1. Overte, či bol certifikát nainštalovaný: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) alebo `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Niektoré aplikácie majú svoj vlastný dôveryhodný obchod (Firefox, Chrome na Linux). Znova spustite "Trust Cert" a skontrolujte obchod s certifikátmi NSS/Firefox-specific.
3. Reštartujte IDE po dôvere TLS — letu používajú starý stav dôveryhodnosti.

### IDE sa odhlásil / „chyba pripojenia“ napriek dôveryhodnému CA

Symptóm: po presmerovaní DNS a dôvere v CA sa otvorí IDE na báze elektrónov (napr. Antigravity)** odhlásený** alebo zobrazuje chybu authentication/connection, no protokol MITM zobrazuje volania bootstrapu (`loadCodeAssist`, `fetchAvailableModels`, ...) vracajúce `200`.

Príčina: IDE's** pribalené Node/Electron runtime ignoruje OS trust store** . Natívny backend (jazykový server Go) dôveruje OS CA a overuje sa, ale Electron frontend nie je — takže UI verí, že je offline.

Ak denník jazykového servera (`~/Library/Logs/Antigravity/language_server.log` na macOS) zobrazuje `x509: certificate signed by unknown authority`, samotný backend odmietne CA a oprava uvedená nižšie neplatí. Pozri Známe obmedzenia v §5.

Oprava (oba kroky): export `NODE_EXTRA_CA_CERTS=<ca.crt>`** a znova spustite IDE z tohto shellu** , nie z ikony na ploche. Úplne ukončite IDE first — Electron's singleton lock znamená, že druhé spustenie len zameria existujúci proces a nové prostredie sa ignoruje. Pozri § 3.2. Toto odzrkadľuje otvorenú upstream zostavu, kde samostatný agent pracuje cez MITM, ale variant IDE zlyhá pri rovnakom nastavení.

### DNS sa nerozmnožuje

Skontrolujte, či bol `/etc/hosts` aktualizovaný:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Vyprázdniť vyrovnávaciu pamäť DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE nebolo zistené

Automatická detekcia používa bežné inštalačné cesty. Ak detekcia zlyhá, ale IDE je nainštalovaný:

- Skontrolujte, či sa binárny súbor IDE nenachádza na neštandardnom mieste
- Sprievodca nastavením stále funguje zlyhanie detekcie — len znamená, že odznak nezobrazí cestu inštalácie

### Chyby obslužného programu (načítanie proti prúdu zlyhá)

Ak AgentBridge zachytí, ale všetky požiadavky zlyhajú:

1. Overte, či je na `/dashboard/providers` pripojený aspoň jeden poskytovateľ
2. Skontrolujte denníky servera OmniRoute : `APP_LOG_LEVEL=debug` v `.env`
3. Overte, že `OMNIROUTE_BASE_URL` ukazuje na správny koncový bod smerovača (predvolené: `http://127.0.0.1:20128`)

---

## §7 API odkaz

Všetky cesty sú `LOCAL_ONLY` (iba spätná slučka, vynútené pred overením) a `SPAWN_CAPABLE`. Pozri `src/server/authz/routeGuard.ts`.

Základná cesta: `/api/tools/agent-bridge/`

| Metóda              | Cesta                                          | Popis                                                                                                                          |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| GET                 | `/api/tools/agent-bridge/state`                | Globálny stav servera + na agenta detection/status                                                                             |
| GET                 | `/api/tools/agent-bridge/agents`               | Zoznam registrovaných agentov (id, meno, hostitelia, životaschopnosť, stav)                                                    |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Stav jedného agenta (cieľová konfigurácia + detekcia + uložený stav)                                                           |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Aktualizácia `setup_completed` pre agenta                                                                                      |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Spustiť detekčnú sondu pre agenta (`installed`, `version?`, `path?`)                                                           |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS pre agenta (`{enabled: boolean}`)                                                                           |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Modelové mapovania pre agenta                                                                                                  |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Nahradiť modelové mapovania                                                                                                    |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Obnoviť predvolené: zrušte sfalšovanie DNS tohto agenta, vymažte jeho mapovania, resetujte jeho stav (pozri § 3.6)             |
| POST                | `/api/tools/agent-bridge/server`               | server Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                              |
| GET                 | `/api/tools/agent-bridge/cert`                 | Stav certifikátu (`exists`, `trusted`, `path`)                                                                                 |
| POST                | `/api/tools/agent-bridge/cert`                 | Dôverujte (nainštalujte) koreňu MITM CA                                                                                        |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Zrušte dôveru (odstráňte) koreň MITM CA — idempotent (pozri § 3.6)                                                             |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Obnovte aktívny certifikát bez zmeny modelu certifikátu (starý list alebo rotácia koreňového CA — pozri § 3.1)                 |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Streamujte aktívny certifikát PEM na stiahnutie (`ca.crt` pod modelom root-CA, `server.crt` na starej inštalácii)              |
| GET                 | `/api/tools/agent-bridge/bypass`               | Zoznam vzorov obídenia (`default` + `user`)                                                                                    |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Veľkoobchodne nahradiť užívateľom definované vzory premostenia; server ich prečíta pri spustení                                |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Odstráňte jeden užívateľom definovaný vzor vynechania                                                                          |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autotest zachytávacieho potrubia (pozri § 3.6)                                                                                 |
| POST                | `/api/tools/agent-bridge/repair`               | Vrátiť späť stav osiroteného systému MITM (pozri § 3.6)                                                                        |
| GET                 | `/api/tools/agent-bridge/config`               | Exportovať prenosnú konfiguráciu JSON (pozri § 3.7)                                                                            |
| POST                | `/api/tools/agent-bridge/config`               | Importovať prenosnú konfiguráciu JSON (pozri § 3.7)                                                                            |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Získajte konfiguráciu upstream CA cestu                                                                                        |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Overte + persist upstream CA path                                                                                              |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Validate-only (dry-run) an upstream CA path — does not persist                                                                 |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY režim snímania transparent-decrypt — pozri `docs/security/MITM-TPROXY-DECRYPT.md` (git; nie je skompilovaný do `/docs`) |

Úplné schémy OpenAPI : značka `docs/openapi.yaml` → `AgentBridge`.

---

## §8 Cestovná mapa

### Trae vyšetrovanie

Trae je relatívne nový asistent kódovania AI. Pred implementáciou handlera:

1. Identifikujte binary/extension na trhoch VS Code / JetBrains alebo ako samostatnú aplikáciu
2. Zachyťte prevádzku pomocou mitmproxy a objavte hostiteľov API a tvary koncových bodov
3. Určite mechanizmus autentifikácie
4. Posúďte go/no-go na základe objaviteľnosti TOS a API

Kým sa vyšetrovanie nedokončí, karta Trae na paneli zobrazuje odznak „Vyšetruje sa“ s odkazom „Nahlásiť životaschopnosť“. Obslužný útržok na `src/mitm/handlers/trae.ts` vyvolá štruktúrovanú chybu `Not yet implemented`.

### Backlogoví agenti (MITM vyžaduje — bez vlastnej základnej podpory URL )

Nasledujúce nástroje nepodporujú vlastnú základnú URLs vo svojich aktuálnych verziách, takže MITM je jedinou cestou na zachytenie. Čaká sa na posúdenie životaschopnosti:

- **Windsurf** (Codeium/Cognition)
- **Amp** (zdrojový graf)
- **Amazon Q / Kiro CLI** (AWS podložie — oddelené od Kiro IDE)
- **Cowork** (Anthropic desktop)

Poznámka: GitHub Copilot CLI ≥ v1.0.19 podporuje `COPILOT_PROVIDER_BASE_URL` — použitie priamej konfigurácie namiesto MITM pre tento nástroj.
