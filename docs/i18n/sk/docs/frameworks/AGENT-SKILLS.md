# OmniRoute Agent Skills Catalog (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Zdroj pravdy:** `src/lib/agentSkills/` (katalóg, generátor, analyzátory) adresár + `skills/` ( súbory SKILL.md )

Zručnosti agentov sú štruktúrované súbory SKILL.md API ktoré učia externých agentov, klientov MCP a orchestrátory A2A, ako používať OmniRouteREST a CLI. Na rozdiel od [Omni Skills](./SKILLS.md) (čo sú definície nástrojov LLM vykonávané v rámci OmniRoute), schopnosti agentov sú _dokumentačný katalóg_ — statického označenia, ktoré možno vložiť priamo do kontextu agenta.

---

## Prehľad

Katalóg obsahuje** 45 Schopnosti agentov** (23 REST API + 21 CLI + 1 konfiguračný pracovný postup). Každá zručnosť má:

- A** kanonická ID** (`omni-auth`, `cli-serve` atď.)
- A**SKILL.md** súbor vo formáte `skills/{id}/SKILL.md` so YAML frontmatter (`name`, `description`) + bohaté telo markdown
- **REST koncové body** (API skills) alebo** čiastkové príkazy CLI** (CLI skills) odvodené z registra OpenAPI spec a CLI
- A**GitHub surové URL** pre živé prinesenie: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Architektúra

```
src/shared/constants/agentSkills.ts    — Spravovaný zoznam 45 položiek (názov/opis/kategória/oblasť/ikona)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() zapisuje SKILL.md do skills/{id}/
  openapiParser.ts                     — extrahuje koncové body REST z docs/openapi.yaml
  cliRegistryParser.ts                 — extrahuje podpríkazy CLI z bin/cli-registry.ts
  schemas.ts                           — Schémy Zod: AgentSkillSchema, SkillCoverageSchema atď.
  types.ts                             — Rozhrania TypeScript: AgentSkill, SkillCoverage atď.

skills/{id}/SKILL.md                   — Vygenerované + spravované markdownové súbory (celkovo 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (vyžaduje sa autentifikácia)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 nástroje MCP (zoznam, získanie, pokrytie)
src/lib/a2a/skills/listCapabilities.ts        — Zručnosť A2A: list-capabilities
```

---

## Formát SKILL.md

```markdown
---
name: omni-providers
description: "Správa pripojení poskytovateľov: pridávanie, testovanie, rotácia a odstraňovanie prihlasovacích údajov."
---

<!-- vygenerované pomocou src/lib/agentSkills/generator.ts; manuálne úpravy budú prepísané -->

## Prehľad

...

## Autentifikácia

...

## Koncové body

...

<!-- skill:custom-start -->

## Vlastná sekcia (zachovaná pri opätovnom generovaní)

...

<!-- skill:custom-end -->
```

Generátor pri opätovnom generovaní zachová obsah medzi `<!-- skill:custom-start -->` a `<!-- skill:custom-end -->`. Desať zručností obsahuje spravované vlastné bloky:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Koncový bod                  | Metóda | Popis                                                                | Auth      |
| :--------------------------- | :----- | :------------------------------------------------------------------- | :-------- |
| `/api/agent-skills`          | GET    | Katalóg zoznamu (voliteľné `?category=api\|cli\|config&area=<area>`) | manažment |
| `/api/agent-skills/{id}`     | GET    | Získajte metadáta jednej zručnosti                                   | manažment |
| `/api/agent-skills/{id}/raw` | GET    | Načítať SKILL.md ako `text/markdown`                                 | manažment |
| `/api/agent-skills/coverage` | GET    | Štatistiky pokrytia (koľko súborov SKILL.md existuje)                | manažment |
| `/api/agent-skills/generate` | POST   | Spúšťací generátor (dryRun/prune/onlyIds)                            | manažment |

Keď je prihlásenie na dashboard vypnuté, štyri trasy GET sú otvorené a `generate` stále vyžaduje overenie. Keď je prihlásenie zapnuté, pridajte `-H "Authorization: Bearer YOUR_KEY"` do príkladov `GET /api/agent-skills` v tejto príručke pomocou kľúča API, ktorý má rozsah `manage`. Príklad GitHub nepotrebuje žiadny kľúč. Pošlite kľúč do iného zariadenia iba cez HTTPS.

Príklad — zoznamu všetkých zručností API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Príklad — získania jedného SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Vyhľadávanie MCP

V rámci rozsahu `read:catalog` sú zaregistrované tri nástroje MCP:

| Nástroj                           | Popis                                                          |
| :-------------------------------- | :------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Zoznam zručností (voliteľné filtre `category` / `area`)        |
| `omniroute_agent_skills_get`      | Získanie metadát a súboru SKILL.md jednej zručnosti podľa `id` |
| `omniroute_agent_skills_coverage` | Štatistiky pokrytia (existujúce/celkové API/CLI)               |

Zapojenie rozsahov a autentifikáciu nájdete v dokumente [MCP-SERVER.md](./MCP-SERVER.md).

---

## Vyhľadávanie A2A

Zručnosť A2A `list-capabilities` vracia kompletný katalóg 45 zručností ako artefakt vo forme tabuľky Markdown. Externé orchestrátory ju môžu vyvolať prostredníctvom:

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

Podrobnosti o protokole nájdete v dokumente [A2A-SERVER.md](./A2A-SERVER.md).

---

## Katalóg — 45 Skill IDs

### API zručnosti (23)

| ID                     | Oblasť               | Vstupný bod                              |
| :--------------------- | :------------------- | :--------------------------------------- |
| `omni-auth`            | auth                 | Správa relácie Auth +                    |
| `omni-providers`       | poskytovateľov       | Správa pripojenia poskytovateľa          |
| `omni-models`          | modelov              | Katalóg modelov a možnosti               |
| `omni-combos-routing`  | kombá-smerovanie     | Kombinované stratégie smerovania         |
| `omni-api-keys`        | api-keys             | správa kľúčov API                        |
| `omni-usage-logs`      | denníky používania   | Denníky používania a nákladov            |
| `omni-budget`          | rozpočtu             | Strážcovia rozpočtu                      |
| `omni-settings`        | nastavenia           | Globálne nastavenia                      |
| `omni-proxies`         | proxy                | Správa proxy bazéna                      |
| `omni-cache`           | cache                | Sémantická vyrovnávacia pamäť príkazov + |
| `omni-compression`     | kompresia            | Motory na kompresiu kontextu             |
| `omni-context-rtk`     | kontext-rtk          | RTK kompresia                            |
| `omni-resilience`      | odolnosť             | Ističe + cooldowny                       |
| `omni-cli-tools`       | cli-tools            | nástroje CLI REST proxy                  |
| `omni-tunnels`         | tunely               | Správa tunelov                           |
| `omni-sync-cloud`      | synchronizačný cloud | Cloud synchronizácia                     |
| `omni-db-backups`      | db-backups           | Zálohy databázy                          |
| `omni-webhooks`        | webhooky             | Dispečer udalostí webhooku               |
| `omni-mcp`             | mcp                  | MCP server (stdio, SSE, HTTP stream)     |
| `omni-agents-a2a`      | agents-a2a           | protokol agenta A2A                      |
| `omni-version-manager` | správca verzií       | Správa verzií a aktualizácií             |
| `omni-inference`       | záver                | Priama inferencia / dokončenie           |

### CLI zručnosti (21)

| ID                    | Oblasť             | CLI príkazový koreň     |
| :-------------------- | :----------------- | :---------------------- |
| `cli-serve`           | cli-servis         | `omniroute serve`       |
| `cli-health`          | cli-zdravie        | `omniroute health`      |
| `cli-providers`       | cli-poskytovatelia | `omniroute providers`   |
| `cli-keys`            | klikacie klávesy   | `omniroute keys`        |
| `cli-models`          | cli-modely         | `omniroute models`      |
| `cli-chat`            | cli-chat           | `omniroute chat`        |
| `cli-routing`         | cli-routing        | `omniroute combo`       |
| `cli-resilience`      | cli-odolnosť       | `omniroute resilience`  |
| `cli-compression`     | cli-kompresia      | `omniroute compression` |
| `cli-contexts`        | cli-kontexty       | `omniroute contexts`    |
| `cli-cost-usage`      | cli-cost-použitie  | `omniroute cost`        |
| `cli-mcp`             | cli-mcp            | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a            | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunel          | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync    | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-audit   | `omniroute policy`      |
| `cli-batches`         | cli-dávky          | `omniroute batches`     |
| `cli-eval`            | cli-eval           | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills | `omniroute plugin`      |
| `cli-setup`           | cli-setup          | `omniroute setup`       |
| `cli-skill-collector` | cli-setup          | `omniroute skills`      |

### Pracovný postup konfigurácie (1)

| ID                 | Oblasť           | Vstupný bod                            |
| :----------------- | :--------------- | :------------------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI konfiguračný pracovný postup |

---

## Ako externí agenti využívajú zručnosti

### 1. Objav cez REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Objav cez MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Objav cez A2A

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

### 4. Priame načítanie GitHub raw (nevyžaduje sa server)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generátor

Generátor načíta spravovaný katalóg, špecifikáciu OpenAPI a register CLI a pre každú položku zapíše súbor `skills/{id}/SKILL.md`:

```bash
# Náhľad (skúšobné spustenie bez zápisu)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Úplné opätovné vygenerovanie
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Opätovné vygenerovanie konkrétnych ID
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Odpoveď generátora je objekt `GeneratorReport`:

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

## Pokrytie API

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

## Súvisiace zdroje

- [SKILLS.md](./SKILLS.md) — framework Omni Skills (vkladanie nástrojov LLM + trhovisko)
- [MCP-SERVER.md](./MCP-SERVER.md) — katalóg nástrojov MCP (nástroje `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — protokol A2A (zručnosť `list-capabilities`)
- `src/lib/agentSkills/` — katalóg, generátor a syntaktické analyzátory
- `skills/` — vygenerované súbory SKILL.md (45 položiek)
