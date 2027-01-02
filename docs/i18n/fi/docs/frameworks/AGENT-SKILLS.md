# OmniRoute Agent Skills Catalog (Suomi)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Totuuden lähde:** `src/lib/agentSkills/` (katalogi, generaattori, jäsentimet) + `skills/` hakemisto (SKILL.md tiedostot)

Agent Skills ovat jäsenneltyjä SKILL.md tiedostoja, jotka opettavat ulkoisille agenteille, MCP asiakkaille ja A2A -orkestereille käyttämään OmniRoute:n REST API ja CLI-tiedostoja. Toisin kuin [Omni Skills](./SKILLS.md) (jotka ovat LLM -työkalumäärityksiä, jotka suoritetaan OmniRoute sisällä), Agent Skills ovat _dokumentaatioluettelo_ — staattinen merkintä, joka voidaan syöttää suoraan agenttikontekstiin.

---

## Yleiskatsaus

Luettelo sisältää** 45 agenttitaidot** (23 REST API + 21 CLI + 1 määritystyönkulku). Jokaisella taidolla on:

- A** kanoninen ID** (`omni-auth`, `cli-serve` jne.)
- A**SKILL.md** tiedosto `skills/{id}/SKILL.md` :llä YAML frontmatter (`name`, `description`) + rich markdown body
- **REST päätepisteitä** (API -taidot) tai**CLI alikomennot** (CLI -taidot) johdettu OpenAPI spec- ja CLI -rekisteristä
- A**GitHub raaka URL** live-haulle: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arkkitehtuuri

```
src/shared/constants/agentSkills.ts    — 45 kohdan kuratoitu luettelo (nimi/kuvaus/luokka/alue/kuvake)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() kirjoittaa SKILL.md-tiedoston hakemistoon skills/{id}/
  openapiParser.ts                     — poimii REST-päätepisteet tiedostosta docs/openapi.yaml
  cliRegistryParser.ts                 — poimii CLI-alikomennot tiedostosta bin/cli-registry.ts
  schemas.ts                           — Zod-skeemat: AgentSkillSchema, SkillCoverageSchema jne.
  types.ts                             — TypeScript-rajapinnat: AgentSkill, SkillCoverage jne.

skills/{id}/SKILL.md                   — Generoidut ja kuratoidut markdown-tiedostot (yhteensä 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (todennus vaaditaan)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP-työkalua (luettelo, nouto, kattavuus)
src/lib/a2a/skills/listCapabilities.ts        — A2A-skill: list-capabilities
```

---

## SKILL.md-muoto

```markdown
---
name: omni-providers
description: "Hallitse palveluntarjoajayhteyksiä: lisää, testaa, kierrätä ja poista tunnistetietoja."
---

<!-- generoitu tiedostolla src/lib/agentSkills/generator.ts; manuaaliset muokkaukset korvataan -->

## Yleiskatsaus

...

## Todennus

...

## Päätepisteet

...

<!-- skill:custom-start -->

## Mukautettu osio (säilytetään uudelleengeneroinnin yhteydessä)

...

<!-- skill:custom-end -->
```

Generaattori säilyttää tunnisteiden `<!-- skill:custom-start -->` ja `<!-- skill:custom-end -->` välisen sisällön uudelleengeneroinnin yhteydessä. Kymmenellä skillillä on kuratoidut mukautetut lohkot:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Päätepiste                   | Menetelmä | Kuvaus                                                                  | Tod      |
| :--------------------------- | :-------- | :---------------------------------------------------------------------- | :------- |
| `/api/agent-skills`          | GET       | Luetteloluettelo (valinnainen `?category=api\|cli\|config&area=<area>`) | hallinta |
| `/api/agent-skills/{id}`     | GET       | Hanki yhden taidon metatiedot                                           | hallinta |
| `/api/agent-skills/{id}/raw` | GET       | Hae SKILL.md muodossa `text/markdown`                                   | hallinta |
| `/api/agent-skills/coverage` | GET       | Kattavuustilastot (kuinka monta SKILL.md tiedostoa on olemassa)         | hallinta |
| `/api/agent-skills/generate` | POST      | Liipaisingeneraattori (dryRun/prune/onlyIds)                            | hallinta |

Kun kojelautaan kirjautuminen on pois päältä, neljä GET-reittiä ovat avoinna ja `generate` vaatii edelleen todennuksen. Kun kirjautuminen on päällä, lisää `-H "Authorization: Bearer YOUR_KEY"` tämän oppaan `GET /api/agent-skills` esimerkkeihin API näppäimellä, jolla on `manage` alue. GitHub esimerkki ei tarvitse avainta. Lähetä avain toiseen koneeseen vain HTTPS kautta.

Esimerkki — listaa kaikki API-taidot:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Esimerkki — hae yksittäinen SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP-löytäminen

Kolme MCP-työkalua on rekisteröity käyttöalueeseen `read:catalog`:

| Työkalu                           | Kuvaus                                                             |
| :-------------------------------- | :----------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Luettele taidot (valinnaiset `category`- / `area`-suodattimet)     |
| `omniroute_agent_skills_get`      | Hae yhden taidon metatiedot + SKILL.md tunnisteen `id` perusteella |
| `omniroute_agent_skills_coverage` | Kattavuustilastot (API/CLI: olemassa/yhteensä)                     |

Katso käyttöalueen kytkennät ja todennus tiedostosta [MCP-SERVER.md](./MCP-SERVER.md).

---

## A2A-löytäminen

A2A-taito `list-capabilities` palauttaa koko 45 taidon katalogin markdown-taulukkoartefaktina. Ulkoiset orkestroijat voivat kutsua sitä seuraavasti:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "List all capabilities" }]
  }
}
```

Katso protokollan tiedot tiedostosta [A2A-SERVER.md](./A2A-SERVER.md).

---

## Luettelo — 45 Skill IDs

### API taidot (23)

| ID                     | Alue              | Sisääntulopiste                        |
| :--------------------- | :---------------- | :------------------------------------- |
| `omni-auth`            | tod               | Auth +-istunnon hallinta               |
| `omni-providers`       | tarjoajat         | Palveluntarjoajan yhteydenhallinta     |
| `omni-models`          | mallit            | Malliluettelo ja ominaisuudet          |
| `omni-combos-routing`  | combo-reititys    | Yhdistetyt reititysstrategiat          |
| `omni-api-keys`        | api-avaimet       | API avainten hallinta                  |
| `omni-usage-logs`      | käyttölokit       | Käyttö- ja kustannuslokit              |
| `omni-budget`          | budjetti          | Budjettivartijat                       |
| `omni-settings`        | asetukset         | Globaalit asetukset                    |
| `omni-proxies`         | välityspalvelimet | Välityspalvelimen hallinta             |
| `omni-cache`           | välimuisti        | Semanttinen +-kehotevälimuisti         |
| `omni-compression`     | puristus          | Kontekstikompressiomoottorit           |
| `omni-context-rtk`     | konteksti-rtk     | RTK-pakkaus                            |
| `omni-resilience`      | joustavuutta      | Katkaisijat + cooldowns                |
| `omni-cli-tools`       | cli-työkalut      | CLI työkalut REST-välityspalvelin      |
| `omni-tunnels`         | tunnelit          | Tunnelin hallinta                      |
| `omni-sync-cloud`      | synkronointipilvi | Pilvisynkronointi                      |
| `omni-db-backups`      | db-varmuuskopiot  | Tietokannan varmuuskopiot              |
| `omni-webhooks`        | webhookit         | Webhook-tapahtuman välittäjä           |
| `omni-mcp`             | mcp               | MCP palvelin (stdio, SSE, HTTP stream) |
| `omni-agents-a2a`      | agents-a2a        | A2A agenttiprotokolla                  |
| `omni-version-manager` | versionhallinta   | Versio- ja päivityshallinta            |
| `omni-inference`       | päättely          | Suora päätelmä / täydennykset          |

### CLI taidot (21)

| ID                    | Alue                  | CLI komentojuuri        |
| :-------------------- | :-------------------- | :---------------------- |
| `cli-serve`           | cli-palvelu           | `omniroute serve`       |
| `cli-health`          | kli-terveys           | `omniroute health`      |
| `cli-providers`       | cli-palveluntarjoajat | `omniroute providers`   |
| `cli-keys`            | napsautusnäppäimiä    | `omniroute keys`        |
| `cli-models`          | cli-malleja           | `omniroute models`      |
| `cli-chat`            | cli-chat              | `omniroute chat`        |
| `cli-routing`         | cli-reititys          | `omniroute combo`       |
| `cli-resilience`      | kliininen sietokyky   | `omniroute resilience`  |
| `cli-compression`     | cli-kompressio        | `omniroute compression` |
| `cli-contexts`        | kliin kontekstit      | `omniroute contexts`    |
| `cli-cost-usage`      | cli-kustannus-käyttö  | `omniroute cost`        |
| `cli-mcp`             | cli-mcp               | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a               | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunneli           | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync       | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-audit      | `omniroute policy`      |
| `cli-batches`         | cli-erät              | `omniroute batches`     |
| `cli-eval`            | kliininen             | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-taidot    | `omniroute plugin`      |
| `cli-setup`           | cli-asetukset         | `omniroute setup`       |
| `cli-skill-collector` | cli-asetukset         | `omniroute skills`      |

### Määritystyönkulku (1)

| ID                 | Alue             | Sisääntulopiste                 |
| :----------------- | :--------------- | :------------------------------ |
| `config-codex-cli` | config-codex-cli | Codex CLI-määrityksen työnkulku |

---

## Kuinka ulkoiset edustajat kuluttavat taitoja

### 1. Löytö REST kautta

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Löytö MCP kautta

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Löytö A2A kautta

```python
import requests

resp = requests.post("https://your-omniroute/a2a", json={
    "jsonrpc": "2.0", "id": "1",
    "method": "message/send",
    "params": {"skill": "list-capabilities", "messages": [{"role": "user", "content": "list"}]}
})
table = resp.json()["result"]["artifacts"][0]["content"]
# table is a markdown table with all 45 skill IDs + rawUrl columns
```

### 4. Suora GitHub-raakahaku (palvelinta ei tarvita)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generaattori

Generaattori lukee kuratoidun luettelon, OpenAPI-määrityksen ja CLI-rekisterin sekä kirjoittaa kullekin tietueelle tiedoston `skills/{id}/SKILL.md`:

```bash
# Esikatselu (koeajo, ei kirjoituksia)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Täysi uudelleengenerointi
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Generoi tietyt tunnukset uudelleen
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Generaattorin vastaus on `GeneratorReport`:

```json
{
  "generated": ["omni-providers", "cli-serve"],
  "unchanged": [],
  "pruned": [],
  "orphansDetected": [],
  "errors": []
}
```

---

## Kattavuus API

```bash
curl "http://localhost:20128/api/agent-skills/coverage"
```

```json
{
  "api": { "have": 23, "total": 23 },
  "cli": { "have": 21, "total": 21 },
  "config": { "have": 1, "total": 1 },
  "totalSkills": 45,
  "generatedAt": "2026-08-02T00:00:00.000Z"
}
```

---

## Aiheeseen liittyvät

- [SKILLS.md](./SKILLS.md) — Omni Skills -kehys (LLM-työkalujen injektointi + markkinapaikka)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP-työkaluluettelo (`omniroute_agent_skills_*`-työkalut)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A-protokolla (`list-capabilities`-taito)
- `src/lib/agentSkills/` — luettelo, generaattori ja jäsentimet
- `skills/` — generoidut SKILL.md-tiedostot (45 tietuetta)
