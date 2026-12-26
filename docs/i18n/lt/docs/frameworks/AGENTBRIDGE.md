# AgentBridge (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge yra „OmniRoute“ MITM („Man-in-the-Middle“, tarpininko) tarpinis serveris, kuris perima HTTPS srautą iš IDE DI agentų ir nukreipia jį per „OmniRoute“ vieningą maršruto parinkimo variklį. Jis palaiko **10 IDE agentų** — Antigravity, Kiro, GitHub Copilot, GHE Copilot, OpenAI Codex, Cursor, Zed, Claude Code, Open Code ir Trae (tiriama) — todėl „OmniRoute“ yra plačiausią DI programavimo pagalbinių priemonių aprėptį rinkoje siūlantis MITM tarpinis serveris.

**Valdymo skydelio vieta:** `/dashboard/tools/agent-bridge`
**Šoninės juostos grupė:** Įrankiai (po „Cloud Agents“)
**Taip pat žr.:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — stebėkite visą perimtą srautą realiuoju laiku; `docs/security/MITM-TPROXY-DECRYPT.md` (git; nekompiliuojama į `/docs`) — Linux TPROXY skaidraus iššifravimo fiksavimo režimas, valdomas per `/api/tools/agent-bridge/tproxy` maršrutą.

---

## §1 Apžvalga

### Kas yra AgentBridge?

Kai IDE agentas (pvz., GitHub Copilot, Cursor, Claude kodas) atlieka API skambutį, jis tiesiogiai prisijungia prie AI tiekėjo prieš srovę (OpenAI, Anthropic ir kt.). AgentBridge perima tą ryšį skaidriai TLS lygiu — nereikalaujant jokio agento konfigūracijos keitimo — ir perrašo užklausą per OmniRoute.

Tai reiškia, kad galite:

- **Peradresuokite bet kurį agentą bet kuriam teikėjui** : Copilot kalbi su OpenAI? Nukreipkite jį į Anthropic Claude, Gemini arba bet kurį iš OmniRoute 541 teikėjų.
- **Taikykite modelių atvaizdus** : `gemini-3-flash` → `claude-sonnet-4.7` skaidriai prižiūrėtojo lygyje.
- **Stebėkite visą agento srautą** : kiekvienas perimtas prašymas paskelbiamas [eismo inspektoriui](./TRAFFIC_INSPECTOR.md).
- **Taikykite OmniRoute atsparumą** : kombinuotas maršruto parinkimas, grandinės pertraukikliai, atsarginės dalys ir išlaidų stebėjimo darbai, skirti IDE agentų srautui.

### Padėties nustatymas prieš rinką

| Funkcija                       | 9 maršrutizatorius | anti-api | llm-perėmėjas | **OmniRoute AgentBridge** |
| ------------------------------ | :----------------: | :------: | :-----------: | :-----------------------: |
| Antigravity                    |         ✓          |    ✓     |       —       |             ✓             |
| GitHub Copilot                 |         ✓          |    ✓     |       —       |             ✓             |
| Kiro (AWS)                     |         ✓          |    ✓     |       —       |             ✓             |
| OpenAI Codex                   |         —          |    ✓     |       —       |             ✓             |
| Cursor IDE                     |         ✓          |    ✓     |       —       |             ✓             |
| Zed Industries                 |         —          |    ✓     |       —       |             ✓             |
| Claude kodas                   |         —          |    —     |       ✓       |             ✓             |
| Atidaryti kodą                 |         —          |    —     |       ✓       |             ✓             |
| Trae                           |         —          |    —     |       —       |        🔍 Tiriant         |
| Prietaisų skydelis UI          |         ✓          |    ✗     |       ✗       |             ✓             |
| Eismo inspektorius             |         ✗          |    ✗     |       ✓       |             ✓             |
| OmniRoute maršrutizavimas      |         ✗          |    ✗     |       ✗       |             ✓             |
| Modelio žemėlapių sudarymas UI |         ✗          |    ✗     |       ✗       |             ✓             |
| Apėjimo sąrašas                |         ✗          |    ✗     |       ✓       |             ✓             |
| Prieš srovę CA sertifikatas    |         ✗          |    ✗     |       ✓       |             ✓             |

---

## §2 Architektūra

### 2.1 Komponentų apžvalga

```
IDE agentas (VS Code / Cursor / kt.)
    │  HTTPS (prievadas 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS peradresavimas
    │
    ▼
src/mitm/server.cjs  (prievadas 443, CJS antrinis procesas)
    │  nustato paskirties vietą pagal Host antraštės SNI
    │  generuoja kiekvienam SNI skirtą TLS sertifikatą, pasirašytą AgentBridge CA
    ├── Atitinka apėjimo sąrašą? → TCP tiesioginis perdavimas (be iššifravimo)
    ├── Atitinka paskirties vietą? → fetch → OmniRoute maršrutizatorius (prievadas 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() užklausos turiniui / antraštėms
    │               ├── TrafficBuffer.push() — paskelbia srauto inspektoriuje
    │               └── fetchRouter() → /v1/chat/completions
    └── Nėra atitikmens? → TCP tiesioginis perdavimas (be iššifravimo)
```

### 2.2 MITM serveris (`src/mitm/server.cjs`)

Pagrindinis MITM serveris veikia kaip Node.js CJS antrinis procesas (kad nereikėtų perrašyti esamos CJS kodų bazės). Jis:

- Klausosi 443 prievado (reikia privilegijų arba `authbind`/`setcap`)
- Priima CONNECT tunelius iš OS (per `/etc/hosts` DNS peradresavimą)
- Generuoja kiekvienam SNI skirtus TLS sertifikatus, pasirašytus AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Pagal Host antraštę nustato paskirties agentą, naudodamas `targets/index.ts` registrą
- Per HTTP perduoda užklausas TypeScript apdorojimo sluoksniui adresu `http://127.0.0.1:20128`

`TARGET_HOSTS` įkeliamas iš `DATA_DIR/mitm/targets.json` (paleidimo metu įrašo `targets/index.ts`), todėl galima dinamiškai atnaujinti neperleidžiant CJS serverio.

> **Šakninio CA modelis (#6684).** Anksčiau aprašytas kiekvienam SNI skirto sertifikato, pasirašyto CA,
> modelis yra #6684 pridėtas išliekantis šakninio CA modelis (`src/mitm/cert/rootCa.ts` +
> `src/mitm/_internal/rootCaShim.cjs`, pakartotinai naudojantis CA / galutinio sertifikato kriptografiją, kurios
> veikimas jau patvirtintas TPROXY faile `src/mitm/tproxy/dynamicCert.ts`) — jis pakeičia
> senesnį vieną statinį savarankiškai pasirašytą galutinį sertifikatą (`src/mitm/cert/generate.ts`, vis dar
> apribotą tik antigravity pagrindiniais kompiuteriais), kurį nurodo diske esanti `server.crt`/`server.key`
> pora. **Perkėlimo elgsena**: naujame diegime (be ankstesnio
> `server.crt`) šakninio CA modelis gaunamas automatiškai; diegimas, kuriame jau
> pasitikima senuoju statiniu galutiniu sertifikatu, jį naudoja tol, kol operatorius nustato
> `MITM_ROOT_CA_ENABLED=true` ir iš naujo paleidžia tiltą (`src/mitm/cert/migration.ts`
> yra grynoji sprendimo funkcija — patikimas MITM CA, galintis pasirašyti galutinį sertifikatą
> **bet kuriam** pagrindiniam kompiuteriui, turi gerokai daugiau galių nei senasis fiksuoto SAN galutinis
> sertifikatas, todėl perjungimas niekada neatliekamas nepastebimai diegime, kuriame juo jau pasitikima). CA sertifikatas įdiegiamas
> į tą pačią `omniroute-mitm.crt` patikimumo saugyklos vietą, kurią naudojo senasis galutinis sertifikatas
> (`cert/install.ts::installCaCert`) — dvigubo pasitikėjimo valyti nereikia.

### 2.3 Bazinė apdorojimo klasė (`src/mitm/handlers/base.ts`)

Visi agentų apdorojimo moduliai išplečia `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Apsaugoti pagalbiniai metodai: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Kiekvienas apdorojimo modulis prieš tarpinį perdavimą iškviečia `hookBufferStart()`, o užbaigęs — `hookBufferUpdate()`. Šie metodai į `globalTrafficBuffer` įtraukia `InterceptedRequest` įrašus (žr. [Srauto inspektorius](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Paskirties vietų registras (`src/mitm/targets/`)

Kiekvienas agentas turi deklaratyvų paskirties vietos failą:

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

Registras (`targets/index.ts`) eksportuoja `ALL_TARGETS` ir paleidimo metu sukuria `DATA_DIR/mitm/targets.json`.

### 2.5 Tiesioginis perdavimas ir apėjimo sąrašas (`src/mitm/passthrough.ts`)

**Apėjimo sąrašas** (tikrinamas pirmiausia ir turi pirmenybę prieš paskirties vietos atitiktį):

- Numatytieji šablonai: bankų pagrindiniai kompiuteriai, `.gov.`, OAuth / SSO teikėjai (Okta, Auth0) ir kt.
- Naudotojo šablonai: saugomi DB lentelėje `agent_bridge_bypass`
- Apeiti pagrindiniai kompiuteriai gauna skaidrų TCP tunelį — TLS **niekada neiššifruojamas**

**Numatytasis tiesioginis perdavimas** (nėra paskirties vietos atitikties ir nėra apėjimo sąraše):

- Taip pat gauna TCP tunelį — ryšiai niekada nenutraukiami
- Neleidžia AgentBridge trikdyti bendro sistemos HTTPS srauto

Maršruto parinkimo pirmumas:

```
apėjimo sąrašas → paskirties vietos atitiktis → tiesioginis perdavimas
```

### 2.6 Išorinio serverio CA sertifikatas (`src/mitm/upstreamTrust.ts`)

Įmonių tinklo aplinkoms, naudojančioms pasirinktinį CA:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Kai nustatyta, `undici` visuotinis dispečeris sukonfigūruojamas naudojant papildomą CA sertifikatą, todėl AgentBridge gali pasiekti išorinius teikėjus per įmonės TLS užbaigimo tarpinius serverius.

### 2.7 Paslapčių maskavimas (`src/mitm/maskSecrets.ts`)

Nepriklausomas švarios patalpos skaitytuvas pritaikomas užklausų turiniui ir kredencialų antraštėms
**prieš** jiems patenkant į srauto inspektoriaus buferį ar bet kurį žurnalą. Jis atlieka vieną tiesinį perėjimą:

- `sk-` / `ak-` / `pk-` prefiksais prasidedantys prieigos raktai (OpenAI / Anthropic stiliaus)
- RFC 6750 `Authorization: Bearer <token>` kredencialai, pirmenybę teikiant visam prieigos raktui
- Bendrieji ilgi nepermatomi prieigos raktai (≥40 simbolių), įskaitant formas su taškais ir užpildymu

`sanitizeHeaders()` išsaugotus pavadinimus paverčia mažosiomis raidėmis, deterministiškai sujungia masyvų reikšmes, pašalina
bendrą tarpinių mazgų / kadravimo draudžiamųjų elementų sąrašą (įskaitant tarpinio serverio autentifikavimą), visiškai paslepia `cookie` ir
`set-cookie`, o kredencialų reikšmes perduoda skaitytuvui.

---

## §3 Sąranka

### 3.1 Start/stop MITM serveryje

Naudokite AgentBridge serverio kortelę `/dashboard/tools/agent-bridge`:

| Veiksmas                    | Aprašymas                                                                                                                                                                                                                                                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pradėti serverį             | Sukuria `src/mitm/server.cjs` 443 prievade. Pagal šakninio CA modelį jis sukuria `ca.crt` pirmą kartą paleidus ir pasitiki aktyviu sertifikatu, kai pasiekiamas sudo slaptažodis                                                                                                                                                                                                           |
| Sustabdyti serverį          | Grakščiai išjungia vaiko procesą                                                                                                                                                                                                                                                                                                                                                           |
| Iš naujo paleiskite serverį | Sustabdyti + start (paima tikslinius pakeitimus ir atkurtą sertifikatą)                                                                                                                                                                                                                                                                                                                    |
| Pasitikėjimo sertifikatas   | Įdiegia aktyvųjį sertifikatą patikimoje OS saugykloje: `DATA_DIR/mitm/ca.crt` pagal šakninio CA modelį, `DATA_DIR/mitm/server.crt` įdiegus seną lapą                                                                                                                                                                                                                                       |
| Atsisiųskite sertifikatą    | Atsisiunčia aktyvų sertifikatą, kad būtų galima įdiegti neautomatiniu būdu (`omniroute-mitm-ca.crt` = `ca.crt` arba `omniroute-mitm.crt` = `server.crt` senojo lapo diegimo atveju)                                                                                                                                                                                                        |
| Atkurti sertifikatą         | Niekada nekeiskite sertifikato modelio. Legacy-leaf diegimas: sukuria naują `server.crt`/`server.key` (iš naujo paleiskite serverį, kad jį aptarnautumėte). Root-CA modelis: sukasi `ca.crt`/`ca.key`, atsisakoma, kol serveris veikia; Patikimas senas CA pirmiausia yra nepatikimas (reikia sudo slaptažodžio) arba sukimas nutraukiamas. Po to klientai turi vėl pasitikėti naujuoju CA |

### 3.2 Pasitikėkite sertifikatu

Kad IDEs priimtų MITM ryšį, OS turi pasitikėti AgentBridge CA sertifikatu.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (raktų pakabukas):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Arba naudokite mygtuką „Trust Cert“ prietaisų skydelyje (paleidžia atitinkamą komandą jūsų OS, jei reikia, su sudo eilute).

#### Elektronų pagrindu sukurta IDEs nepaiso OS pasitikėjimo saugyklos (`NODE_EXTRA_CA_CERTS`)

Kai kurie IDEs — pastebimai**Antigravity IDE** , ir kitos Electron / VS kodo sukurtos programos — sujungia savo Node.js vykdymo laiką, kuris** nesikreipia į OS pasitikėjimo parduotuvę** siunčiamiems `fetch`/HTTPS. Pakanka pasitikėti CA OS/NSS lygiu IDE gimtajam** backend** (pvz., Go kalbos serveris, kuris naudoja OS CA paketą. Pranešama, kad Antigravity 2.25.0 versijoje esantis macOS atmeta OS patikimą CA, žr. Žinomi apribojimai §5), bet**Electron priekinė dalis** vis tiek nepavyks TLS — ji pasirodo, nes programa _atsijungiama_ arba rodoma _"ryšio klaida"_, net jei MITM žurnale rodomi užpakalinės programos įkrovos iškvietimai, grąžinantys `200`. Būtina atlikti du veiksmus ir abu svarbūs:

1. Aiškiai nurodykite vykdymo laiką į CA :
   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```
2. **Paleiskite IDE iš to apvalkalo.** Paleidus jį iš darbalaukio piktogramos / Dock / Start meniu** ne** paveldi apvalkalo eksportą, o `~/.config/environment.d/*.conf` taikoma tik po naujo grafinio prisijungimo. Visiškai išjungti IDE pirmąjį — Electron viengubą užraktą reiškia, kad antrasis paleidimas tiesiog sutelkia dėmesį į esamą procesą ir į naują aplinką nepaisoma.

Aukščiau nurodytas OS-trust + NSS veiksmas išlieka būtinas (kai kuriuose autentifikavimo srautuose naudojamas „Chromium“ tinklo dėklas nuskaito kiekvieno vartotojo NSS saugyklą ir turi savo statinius `*.googleapis.com` kaiščius, kuriuos vietoje patikimas CA nepaiso). `NODE_EXTRA_CA_CERTS` apima mazgo `fetch` kelią ant jo.

### 3.3 DNS maršrutizavimas

Kiekvieno agento, kurį norite perimti, API priegloba (-iai) turi nustatyti `127.0.0.1`. AgentBridge tvarko `/etc/hosts` įrašus automatiškai, kai perjungiate DNS agentui sąrankos vedlyje.

`/etc/hosts` įrašų, skirtų GitHub Copilot pavyzdžiai:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

### 3.4 Modelio sudarymas

Naudokite modelio atvaizdavimo lentelę kiekvienoje agento kortelėje, kad nustatytumėte šaltinio → tikslinius susiejimus:

| Šaltinio modelis (savasis agentas) | Tikslinis modelis (OmniRoute) |
| ---------------------------------- | ----------------------------- |
| `gpt-4o`                           | `claude-sonnet-4.7`           |
| `*` (pakaitalas)                   | `claude-haiku-4.7`            |

Pakaitos simbolis `*` susieja bet kokį neatpažintą modelį su nurodytu tikslu. Išliko `agent_bridge_mappings` lentelėje.

> **Patarimas — atrasti tikrą agento modelį IDs.** IDE gali siųsti modelių pavadinimus, kurie skiriasi nuo jo UI etikečių ir kurie keičiasi tarp pagrindinių versijų. Pavyzdžiui**Antigravity 2** siunčia `gemini-3.1-pro-low`, `gemini-pro-agent` ir `gemini-3.1-flash-lite` per laidą — o ne `gemini-2.5-pro` rodomą senesniuose dokumentuose. Siųskite vieną pokalbį be atitinkamo susiejimo: MITM registruoja tikslų gaunamą `model:` ir perduoda užklausą. Susiekite tą pažodinę reikšmę, tada kita užklausa perimama ir nukreipiama į jūsų tikslą.

### 3.5 Pranešimas apie riziką

AgentBridge perima kredencialus (OAuth prieigos raktus, API raktus), kuriuos IDE naudoja autentifikavimui su aukštesnio srauto teikėjais. Tai yra** užmaskuotas prieš kirtimą** (žr. §2.7), bet yra matomi OmniRouteMITM sluoksniui. Pirmą kartą suaktyvinus kiekvieną agentą, rodomas įspėjimo apie pavojų būdas.

### 3.6 Priežiūra ir diagnostika

Prietaisų skydelis atskleidžia a** Priežiūra ir diagnostika** kortelė (`AgentBridgeMaintenanceCard`, in `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) , kuri parodo veikiančius MITM maršrutus , kurie anksčiau neturėjo UI. Jo paantraštė: _"Patikrinkite fiksavimo konvejerį, anuliuokite likusią sistemos būseną ir perkelkite sąranką iš vieno įrenginio į kitą."_ Kortelės kliento pagalbininkai gyvena `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Mygtukas                      | Maršrutas                              | Ką tai daro                                                                                                                                                                                           |
| ----------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnozuoti**               | `GET /api/tools/agent-bridge/diagnose` | Vykdo fiksavimo dujotiekio savitikrą ir parodo kiekvienos patikros ataskaitą (✓/✗ + taisymo užuomina).                                                                                                |
| **Remontas**                  | `POST /api/tools/agent-bridge/repair`  | Anuliuoja našlaičių MITM sistemos būseną (DNS apgaulingi įrašai, šakninis CA, sistemos tarpinis serveris), kurią paliko strigtis arba SIGKILL. Idempotent — praneša „Nieko taisyti“, kai būklė švari. |
| **Pašalinti CA**              | `DELETE /api/tools/agent-bridge/cert`  | Nepasitiki ir pašalina MITM šaknį CA iš OS pasitikėjimo saugyklos (aiškus, idempotentas). Rodoma tik tada, kai CA šiuo metu patikimas; reikia eilutinio "Pašalinti CA?" patvirtinimas.                |
| **Eksportuoti konfigūraciją** | `GET /api/tools/agent-bridge/config`   | Atsisiunčia nešiojamą konfigūraciją JSON (žr. §3.7).                                                                                                                                                  |
| **Importuoti konfigūraciją**  | `POST /api/tools/agent-bridge/config`  | Įkelia anksčiau eksportuotą konfigūraciją JSON (žr. §3.7).                                                                                                                                            |

Kiekviena agento kortelė taip pat turi savo** Atkurti numatytuosius nustatymus** mygtukas (`POST /api/tools/agent-bridge/agents/{id}/reset`) — vienu spustelėjimu, kiekvienam agentui skirtas anuliavimas, kuris pašalina tik to agento pagrindinius kompiuterius, išvalo išsaugotus modelio atvaizdus ir iš naujo nustato `dns_enabled`/`setup_completed` būseną, todėl visiškai paleidus IDE vėl susisiekia su realia prieš srovę. Taip** ne** palieskite bendrinamą MITM serverį arba root CA (kiti agentai vis tiek gali priklausyti nuo jų) — jie lieka pasiekiami per serverio kortelę ir** Pašalinti CA** aukščiau esantis veiksmas. Windows taip pat geriausia paleisti `ipconfig /flushdns`, nes Windows DNS klientas talpykloje saugo pagrindinio kompiuterio failo įrašus ir kitaip neišmes ką tik pašalinto klasto.

**Diagnostikos patikrinimai** (`summarizeDiagnostics()` in `src/mitm/inspector/diagnostics.ts`). Maršrutas paleidžia efektyvų zondą kiekvienam ir pateikia loginius duomenis į gryną suvestinę; grąžinamas vienas `healthy` verdiktas ir užuomina apie nesėkmę:

| Patikrinkite vardą | Ką tai patvirtina                                          | Užuomina apie nesėkmę                                                                                                                                                                     |
| ------------------ | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | MITM serverio procesas aktyvus                             | " MITM serveris neveikia. Paleiskite jį iš AgentBridge skirtuko."                                                                                                                         |
| `server-reachable` | MITM serveris priima ryšius per savo prievadą (TCP zondas) | " MITM serveris nepriima jungčių savo prievade. Patikrinkite, ar prievadas laisvas ir ar turite privilegijų jį susieti."                                                                  |
| `cert-exists`      | MITM sertifikatas buvo sugeneruotas diske                  | "Dar nesukurtas joks MITM sertifikatas. Sugeneruokite jį iš AgentBridge skirtuko."                                                                                                        |
| `cert-trusted`     | MITM šaknis CA yra OS pasitikėjimo parduotuvėje            | " OS parduotuvė nepasitiki MITM šakniniu CA, todėl TLS perėmimas nepavyks. Pasitikėkite sertifikatu iš AgentBridge skirtuko."                                                             |
| `dns-configured`   | Tikslinių kompiuterių pavadinimai suklastoti `/etc/hosts`  | "Tiksliniai prieglobos pavadinimai nėra suklastoti aplanke /etc/hosts, todėl srautas niekada nepasiekia tarpinio serverio. Įgalinkite DNS agentui (-ams), kurį (-ias) norite užfiksuoti." |

**Našlaičių valstybės reklamjuostė:** kai puslapis aptinka būseną, kurią paliko strigtis (DNS spoof / CA / sistemos tarpinis serveris), kortelėje rodoma geltona reklamjuostė — _"Ankstesnė sesija paliko sistemos būseną (DNS spoof, CA arba sistemos tarpinis serveris). Paleiskite taisymą, kad jį išvalytumėte."_ — ir paryškina** Remontas** mygtuką. `Repair` yra ProxyBridge `--cleanup` vėliavėlės programos lygmens analogas (jis perduoda `repairMitm()` į `src/mitm/manager.ts`).

> MITM šaknis CA lieka įdiegta visoje stop/start kad būtų išvengta pasikartojančių sudo raginimų (tokia pati elgsena kaip ir mitmproxy/Charles), todėl jos pašalinimas yra aiškus** Pašalinti CA** veiksmas, o ne kažkas, kas vyksta automatiškai sustojus.

### 3.7 Nešiojamoji konfigūracija import/export

AgentBridge gali serializuoti** operatorius derinamas** būseną į JSON blob versiją, kad sąranką būtų galima pakartoti įrenginiuose. Serializatorius yra `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), patvirtintas `AgentBridgeConfigSchema`.

Eksportuojame tiksliai tris dalis (įtaisytieji numatytieji nustatymai yra sąmoningai**NOT** eksportuojami, todėl importas niekada nedubliuoja ir su jais kovoja):

| Laukas           | Šaltinis                                                                 | Pastabos                                                                       |
| ---------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `bypassPatterns` | vartotojo nustatyti apėjimo šablonai (`agent_bridge_bypass`)             | numatytieji bank/gov/okta modeliai neįtraukiami                                |
| `customHosts`    | Eismo inspektoriaus pasirinktiniai prieglobos (`inspector_custom_hosts`) | kiekvienas: `{ host, kind: "llm"\|"app"\|"custom", label? }`                   |
| `agentMappings`  | pagal agentą modelio atvaizdavimas (`agent_bridge_mappings`)             | `{ [agentId]: [{ source, target }] }` kiekvienam agentui, kuris turi atvaizdus |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Importavimo elgsena** (`POST /api/tools/agent-bridge/config`): apėjimo šablonai ir agentų atvaizdai** pakeisti didmenine prekyba** ; pridedami pasirinktiniai pagrindiniai kompiuteriai** idempotiškai** (`INSERT OR IGNORE`). Atsakyme nurodoma, kiek jų buvo pritaikyta:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Kas yra**NOT** konfigūracijoje: serverio veikimo būsena, sertifikavimo keliai, kiekvieno agento DNS būsena, priešsrovinis CA kelias ir TPROXY nustatymai — yra host/runtime būsena, o ne nešiojamosios nuostatos.

---

## §4 Kiekvieno agento informacija

| #   | Agentas            | Būsena        | Perimami pagrindiniai kompiuteriai                                 | Autentifikavimo tipas |
| --- | ------------------ | ------------- | ------------------------------------------------------------------ | --------------------- |
| 1   | **Antigravity**    | ✅ Palaikomas | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | Firebase OAuth        |
| 2   | **Kiro (AWS)**     | ✅ Palaikomas | `prod.kiro.aws`, `dev.kiro.aws`                                    | AWS SigV4             |
| 3   | **GitHub Copilot** | ✅ Palaikomas | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | GitHub OAuth          |
| 4   | **OpenAI Codex**   | ✅ Palaikomas | `api.openai.com` (Codex keliai), `chatgpt.com`                     | OpenAI raktas         |
| 5   | **Cursor IDE**     | ✅ Palaikomas | `api2.cursor.sh`, `api.cursor.sh`                                  | Cursor OAuth          |
| 6   | **Zed Industries** | ✅ Palaikomas | `api.zed.dev`, `llm.zed.dev`                                       | Zed OAuth             |
| 7   | **Claude Code**    | ✅ Palaikomas | `api.anthropic.com` (pasirenkama)                                  | Anthropic raktas      |
| 8   | **Open Code**      | ✅ Palaikomas | `openrouter.ai`, `api.openai.com` (zen keliai)                     | API raktas            |
| 9   | **Trae**           | 🔍 Tiriamas   | Nenustatyta — žr. §8                                               | Nenustatyta           |

### Sąrankos vediklio veiksmai (kiekvienam agentui)

Kiekvienoje agento kortelėje yra 3 veiksmų sąrankos vediklis:

1. **Patikrinkite būtinąsias sąlygas** — ar serveris veikia? Ar sertifikatas patikimas? Ar IDE įdiegta (aptinkama automatiškai)?
2. **Įjunkite DNS** — prideda įrašus į `/etc/hosts` (reikalingas sudo). Tiksliai parodo, kurios eilutės bus pridėtos.
3. **Susiekite modelius** — pasirenkama modelių susiejimo lentelė. Priimami pakaitos simboliai.

### Agento aptikimas

1–8 agentams AgentBridge bando automatiškai aptikti IDE diegimą:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Grąžina: { installed: boolean, version?: string, path?: string }
```

Aptikimui naudojami konkrečiai OS pritaikyti keliai ir dvejetainių failų patikros (pvz., `code --list-extensions | grep github.copilot`, skirta Copilot, `~/.config/antigravity/`, skirta Antigravity).

---

## §5 Saugumas

### Taikomos griežtos taisyklės

| Taisyklė                          | Taikymas                                                                                                     |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **#12** `sanitizeErrorMessage`    | Visos tvarkyklės klaidos išvalomos prieš atsakant arba įvedant buferį                                        |
| **#13** Apvalkalo pralaidumas     | `/etc/hosts` redagavimuose naudojama `env` parinktis — be eilučių kelių interpoliacijos                      |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` yra LOCAL_ONLY + SPAWN_CAPABLE — grįžtamasis ryšys vykdomas prieš autentifikavimą |

### Apeiti jautrių kompiuterių sąrašą

Apėjimo sąrašas užtikrina, kad finansinės institucijos, OAuth/SSO teikėjai ir kiti jautrūs prieglobos yra** niekada nebuvo iššifruotas** . Jų TLS srautas praeina kaip skaidrus TCP tunelis — OmniRoute niekada nemato paprasto teksto.

Numatytieji apėjimo modeliai apima:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` („Apple“ sistemos paslaugos)

Vartotojo pridėti apėjimo modeliai yra saugomi `agent_bridge_bypass` lentelėje ir turi viršenybę prieš viską.

### Slaptas maskavimas

`maskSecrets()` iš `src/mitm/maskSecrets.ts` taikomas:

- Pagal kiekvieną prašymą įstaiga prieš `TrafficBuffer.push()`
- Kiekvienoje antraštėje prieš registruojant ar transliuojant

Šablonai: `sk-`/`ak-`/`pk-` priešdėlių žetonai, `Bearer` raktai ir bendrieji prieigos raktai ≥ 40 simbolių.

### Prieš srovę CA sertifikatas

Kai nustatytas `AGENTBRIDGE_UPSTREAM_CA_CERT`, failas nuskaitomas paleidžiant. Jei kelias yra, bet failas neįskaitomas, AgentBridge registruoja aiškią klaidą ir atsisako paleisti (apsaugo nuo tylių TLS gedimų įmonės aplinkoje).

### Žinomi apribojimai

- **443 prievadui reikia privilegijų** : LinuxAgentBridge reikia `setcap 'cap_net_bind_service=+ep'` mazgo dvejetainiame faile arba paleisti per `authbind`. Sąrankos vedlys rodo konkrečias OS instrukcijas.
- **reikia iš naujo paleisti IDE** : po DNS peradresavimo, IDE reikia paleisti iš naujo, kad įsigaliotų nauja pagrindinio kompiuterio skiriamoji geba.
- **Užkoduoti OAuth žetonai** : Kai kurie agentai (Kiro, Antigravity) saugo OAuth atnaujinimo prieigos raktus vietoje. Jie yra skaidrūs AgentBridge — jis mato nešiklio prieigos raktą kiekvienoje užklausoje, kuris užmaskuojamas prieš registruojant.
- **Electron frontends reikia `NODE_EXTRA_CA_CERTS`** : IDEs, kurio sąsaja veikia sujungtoje Node/Electron vykdymo aplinkoje, nepaiso OS/NSS patikimumo saugyklos ir turi būti paleista iš apvalkalo su `NODE_EXTRA_CA_CERTS` rinkiniu (žr. §3.2). Požymis, kai trūksta: IDE backend autentifikuoja (MITM rodo `200` s), bet UI lieka atjungtas.
- **Antigravity 2.25.0 macOS: kalbos serveris nepriima tilto CA** : ataskaitoje apie Antigravity 2.25.0 (#18016), Go `language_server` nepavyksta su `x509: certificate signed by unknown authority`, o `security verify-cert` ir `curl` priima tilto sertifikatą tame pačiame įrenginyje. Dvejetainis turi įterptą Google šaknų sąrašą ir neturi pasirinktinių šaknų vėliavėlės. Jo eilutės įvardija `ca_cert_path` lauką, bet nieko, kas jį nustatytų, nerasta. Nežinomas joks palaikomas būdas, kaip padaryti, kad ši konstrukcija priimtų tiltą CA, todėl AgentBridge negali jo perimti. Kitos Antigravity versijos ir kitos platformos nebuvo tikrinamos.
- **Keli tos pačios IDE diegimai yra nepriklausomi** : sistemos diegimas (pvz., `/usr/share/antigravity/antigravity`) ir vartotojo vietinis „visas“ diegimas (pvz., `~/AntigravityIDE_Full/antigravity-ide`) yra atskiri procesai, turintys savo vykdymo laiką — kiekvienas turi būti paleistas iš naujo, įterpus CA. Prieš paleisdami iš naujo, nustatykite, kuris iš jų veikia dvejetainiu keliu.
- **Tapatybę nustato agento sistemos raginimas, o ne nukreipiamas modelis** : kai perjungiate agento modelį į kitą teikėją, atsakyme vis tiek nurodoma vietinė agento tapatybė (pvz., Antigravity atsako „Aš maitinau Gemini“), nes IDE įveda tai į sistemos raginimą. Patvirtinkite tikrąją užpakalinę programą `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), o ne klausdami modelio, kas tai yra.

---

## §6 Trikčių šalinimas

### 443 prievado konfliktas

Jei kitas procesas jau klauso 443 prievade (žiniatinklio serveris, VPN ir kt.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Arba AgentBridge nustatymuose sukonfigūruokite neprivilegijuotą prievadą ir nustatykite `iptables` / `pf` peradresavimo taisykles.

### Sertifikatas nepatikimas

Jei IDE rodo TLS klaidas paleidus AgentBridge:

1. Patikrinkite, ar sertifikatas buvo įdiegtas: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) arba `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Kai kurios programos turi savo patikimumo saugyklą („Firefox“, „Chrome on Linux“). Dar kartą paleiskite „Trust Cert“ ir patikrinkite NSS/Firefox-specific sertifikatų parduotuvę.
3. Iš naujo paleiskite IDE kai pasitikėjimo — skrydžio TLS seansuose naudojama senoji pasitikėjimo būsena.

### IDE atsijungė / "ryšio klaida", nepaisant patikimo CA

Požymis: peradresavus DNS ir pasitikėjus CA, atsidaro elektronų pagrindu sukurtas IDE (pvz., Antigravity)** atsijungęs** arba rodo authentication/connection klaidą, tačiau MITM žurnale rodomi įkrovos iškvietimai (`loadCodeAssist`, `fetchAvailableModels`, …), grąžinantys `200`.

Priežastis: IDE's** Node/Electron vykdymo laikas nepaiso OS patikimumo saugyklos** . Gimtoji užpakalinė programa (Go kalbos serveris) pasitiki OS CA ir autentifikuoja, bet Electron sąsaja neatlieka — todėl UI mano, kad ji neprisijungusi.

Jei kalbos serverio žurnale (`~/Library/Logs/Antigravity/language_server.log` on macOS) rodoma `x509: certificate signed by unknown authority`, pati backend atmeta CA ir toliau pateikta pataisa netaikoma. Žr. Žinomi apribojimai §5.

Pataisyti (abu žingsniai): eksportuoti `NODE_EXTRA_CA_CERTS=<ca.crt>`** ir iš naujo paleiskite IDE iš to apvalkalo** , o ne iš darbalaukio piktogramos. Visiškai išjungti IDE pirmąjį — Electron viengubą užraktą reiškia, kad antrasis paleidimas tiesiog sutelkia dėmesį į esamą procesą ir į naują aplinką nepaisoma. Žr. §3.2. Tai atspindi atvirą prieš srovę ataskaitą, kurioje atskiras agentas veikia per MITM, bet IDE variantas nepavyksta naudojant tą pačią sąranką.

### DNS nepadaugintas

Patikrinkite, ar `/etc/hosts` buvo atnaujinta:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Išplauti DNS talpyklą:

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE neaptikta

Automatinis aptikimas naudoja įprastus diegimo kelius. Jei aptikimas nepavyksta, bet IDE įdiegtas:

- Patikrinkite, ar dvejetainis IDE yra nestandartinėje vietoje
- Sąrankos vedlys vis dar veikia. — aptikimo gedimas reiškia, kad ženklelis nerodys diegimo kelio

### Valdiklio klaidos (nepavyko gauti prieš srovę)

Jei AgentBridge perima, bet visos užklausos nepavyksta:

1. Patikrinkite, ar bent vienas teikėjas yra prijungtas prie `/dashboard/providers`
2. Patikrinkite OmniRoute serverio žurnalus: `APP_LOG_LEVEL=debug` `.env`
3. Patikrinkite, ar `OMNIROUTE_BASE_URL` taškai nukreipia į tinkamą maršrutizatoriaus galinį tašką (numatytasis nustatymas: `http://127.0.0.1:20128`)

---

## §7 API žinynas

Visi maršrutai yra `LOCAL_ONLY` (pasiekiami tik per grįžtamąją sąsają; tai užtikrinama prieš autentifikavimą) ir `SPAWN_CAPABLE`. Žr. `src/server/authz/routeGuard.ts`.

Bazinis kelias: `/api/tools/agent-bridge/`

| Metodas             | Kelias                                         | Aprašymas                                                                                                                                               |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Visuotinė serverio būsena + kiekvieno agento aptikimo informacija ir būsena                                                                             |
| GET                 | `/api/tools/agent-bridge/agents`               | Registruotų agentų sąrašas (ID, pavadinimas, pagrindiniai kompiuteriai, tinkamumas, būsena)                                                             |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Vieno agento būsena (paskirties konfigūracija + aptikimo informacija + išsaugota būsena)                                                                |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Atnaujinti agento `setup_completed`                                                                                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Paleisti agento aptikimo patikrą (`installed`, `version?`, `path?`)                                                                                     |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Įjungti arba išjungti agento DNS (`{enabled: boolean}`)                                                                                                 |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Agento modelių susiejimai                                                                                                                               |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Pakeisti modelių susiejimus                                                                                                                             |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Atkurti numatytąją būseną: atšaukti šio agento DNS klastojimą, išvalyti jo susiejimus ir iš naujo nustatyti jo būseną (žr. §3.6)                        |
| POST                | `/api/tools/agent-bridge/server`               | Paleisti, sustabdyti arba paleisti iš naujo serverį (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                             |
| GET                 | `/api/tools/agent-bridge/cert`                 | Sertifikato būsena (`exists`, `trusted`, `path`)                                                                                                        |
| POST                | `/api/tools/agent-bridge/cert`                 | Patikėti (įdiegti) MITM šakninę CA                                                                                                                      |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Atšaukti pasitikėjimą MITM šaknine CA (pašalinti ją) — idempotentinė operacija (žr. §3.6)                                                               |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Iš naujo sugeneruoti aktyvų sertifikatą nekeičiant sertifikato modelio (senasis galutinio subjekto sertifikatas arba šakninės CA rotacija — žr. §3.1)   |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Srautiniu būdu pateikti aktyvų PEM sertifikatą atsisiųsti (`ca.crt` šakninės CA modelyje, `server.crt` senojo galutinio subjekto sertifikato dieginyje) |
| GET                 | `/api/tools/agent-bridge/bypass`               | Išimčių šablonų sąrašas (`default` + `user`)                                                                                                            |
| POST                | `/api/tools/agent-bridge/bypass`               | Visiškai pakeisti naudotojo apibrėžtus išimčių šablonus                                                                                                 |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Pašalinti vieną naudotojo apibrėžtą išimties šabloną                                                                                                    |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Perėmimo konvejerio savitikra (žr. §3.6)                                                                                                                |
| POST                | `/api/tools/agent-bridge/repair`               | Atšaukti našlaitinę MITM sistemos būseną (žr. §3.6)                                                                                                     |
| GET                 | `/api/tools/agent-bridge/config`               | Eksportuoti perkeliamą konfigūraciją JSON formatu (žr. §3.7)                                                                                            |
| POST                | `/api/tools/agent-bridge/config`               | Importuoti perkeliamą konfigūraciją JSON formatu (žr. §3.7)                                                                                             |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Gauti sukonfigūruotą aukštesniojo lygmens CA kelią                                                                                                      |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Patikrinti ir išsaugoti aukštesniojo lygmens CA kelią                                                                                                   |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Tik patikrinti aukštesniojo lygmens CA kelią (bandomasis vykdymas) — neišsaugoma                                                                        |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY skaidraus iššifravimo perėmimo režimas — žr. `docs/security/MITM-TPROXY-DECRYPT.md` (git; nekompiliuojama į `/docs`)                             |

Išsamios OpenAPI schemos: `docs/openapi.yaml` → žyma `AgentBridge`.

---

## §8 Veiksmų planas

### Trae tyrimas

Trae yra palyginti naujas AI kodavimo asistentas. Prieš įdiegiant tvarkyklę:

1. Identifikuokite binary/extension VS kodo / JetBrains prekyvietėse arba kaip atskirą programą
2. Užfiksuokite srautą naudodami mitmproxy, kad atrastumėte API pagrindinius kompiuterius ir galinių taškų formas
3. Nustatykite autentifikavimo mechanizmą
4. Įvertinkite go/no-go pagal TOS ir API aptinkamumą

Kol tyrimas nebus baigtas, Trae kortelėje prietaisų skydelyje rodomas ženklelis „Tiriamas“ su nuoroda „Pranešti apie gyvybingumą“. `src/mitm/handlers/trae.ts` prižiūrėtojo stuburas pateikia struktūrizuotą `Not yet implemented` klaidą.

### Atsilikimo agentai (reikia MITM — nėra pasirinktinio bazinio URL palaikymo)

Šie įrankiai nepalaiko pasirinktinės bazės URLs dabartinėse versijose, todėl MITM yra vienintelis perėmimo kelias. Laukiama gyvybingumo įvertinimo:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Šaltinio grafikas)
- **Amazon Q / Kiro CLI** (AWS pamatinė uoliena — atskirta nuo Kiro IDE)
- **Bendradarbis** (Anthropic darbalaukis)

Pastaba: GitHub Copilot CLI ≥ v1.0.19 palaiko `COPILOT_PROVIDER_BASE_URL` — naudokite tiesioginę konfigūraciją, o ne MITM tam įrankiui.
