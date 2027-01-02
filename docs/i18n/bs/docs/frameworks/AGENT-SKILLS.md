# OmniRoute Agent Skills Catalog (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Izvor istine:** `src/lib/agentSkills/` (katalog, generator, parseri) + `skills/` direktorij (SKILL.md datoteke)

Veštine agenta su strukturirane SKILL.md datoteke koje podučavaju eksterne agente, MCP klijente i A2A orkestratore kako da koriste OmniRoute-ove REST API i CLI. Za razliku od [Omni vještina](./SKILLS.md) (koje su definicije LLM alata koje se izvršavaju unutar OmniRoute), vještine agenta su _dokumentacijski katalog_ — statička oznaka koja se može unijeti direktno u kontekst agenta.

---

## Pregled

Katalog sadrži** 45 Vještine agenta** (23 REST API + 21 CLI + 1 radni tok konfiguracije). Svaka vještina ima:

- A** kanonski ID** (`omni-auth`, `cli-serve`, itd.)
- A**SKILL.md** datoteka u `skills/{id}/SKILL.md` sa YAML frontmatterom (`name`, `description`) + bogatim tijelom mardowna
- **REST krajnje tačke** (API vještine) ili**CLI podnaredbe** (CLI vještine) izvedeno iz OpenAPI specifikacije i CLI registra
- A**GitHub sirovo URL** za preuzimanje uživo: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arhitektura

```
src/shared/constants/agentSkills.ts    — kurirana lista od 45 unosa (ime/opis/kategorija/područje/ikona)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() zapisuje SKILL.md u skills/{id}/
  openapiParser.ts                     — ekstrahuje REST krajnje tačke iz docs/openapi.yaml
  cliRegistryParser.ts                 — ekstrahuje CLI podkomande iz bin/cli-registry.ts
  schemas.ts                           — Zod sheme: AgentSkillSchema, SkillCoverageSchema, itd.
  types.ts                             — TypeScript interfejsi: AgentSkill, SkillCoverage, itd.

skills/{id}/SKILL.md                   — Generisane + kurirane markdown datoteke (ukupno 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (potrebna autentifikacija)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP alata (list, get, coverage)
src/lib/a2a/skills/listCapabilities.ts        — A2A vještina: list-capabilities
```

---

## Format SKILL.md

```markdown
---
name: omni-providers
description: "Upravljanje konekcijama provajdera: dodavanje, testiranje, rotacija i uklanjanje akreditiva."
---

<!-- generisano pomoću src/lib/agentSkills/generator.ts; ručne izmjene će biti prepisane -->

## Pregled

...

## Autentifikacija

...

## Krajnje tačke

...

<!-- skill:custom-start -->

## Prilagođena sekcija (sačuvana tokom regeneracije)

...

<!-- skill:custom-end -->
```

Generator čuva sadržaj između `<!-- skill:custom-start -->` i `<!-- skill:custom-end -->` prilikom regeneracije. Deset vještina ima kurirane prilagođene blokove:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

## REST API Discovery

| Krajnja tačka                | Metoda | Opis                                                               | Auth       |
| :--------------------------- | :----- | :----------------------------------------------------------------- | :--------- |
| `/api/agent-skills`          | GET    | Spisak kataloga (opciono `?category=api\|cli\|config&area=<area>`) | menadžment |
| `/api/agent-skills/{id}`     | GET    | Dobijte metapodatke o jednoj vještini                              | menadžment |
| `/api/agent-skills/{id}/raw` | GET    | Dohvati SKILL.md kao `text/markdown`                               | menadžment |
| `/api/agent-skills/coverage` | GET    | Statistika pokrivenosti (koliko SKILL.md fajlova postoji)          | menadžment |
| `/api/agent-skills/generate` | POST   | Trigger generator (dryRun/prune/onlyIds)                           | menadžment |

Kada je prijava na kontrolnu ploču isključena, četiri GET rute su otvorene i `generate` i dalje zahtijeva autentifikaciju. Kada je prijava uključena, dodajte `-H "Authorization: Bearer YOUR_KEY"` primjerima `GET /api/agent-skills` u ovom vodiču, sa API ključem koji ima `manage` opseg. Primer GitHub ne treba ključ. Pošaljite ključ na drugu mašinu samo preko HTTPS.

Primjer — popis svih API vještina:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Primjer — dohvati jedan SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP Otkrivanje

Tri MCP alata su registrovana pod opsegom `read:catalog`:

| Alat                              | Opis                                                        |
| :-------------------------------- | :---------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Izlistaj vještine (opcionalni filteri `category` / `area`)  |
| `omniroute_agent_skills_get`      | Dohvati metapodatke + SKILL.md za jednu vještinu prema `id` |
| `omniroute_agent_skills_coverage` | Statistika pokrivenosti (API/CLI posjeduje/ukupno)          |

Pogledajte [MCP-SERVER.md](./MCP-SERVER.md) za povezivanje opsega i autentifikaciju.

---

## A2A Otkrivanje

A2A vještina `list-capabilities` vraća kompletan katalog od 45 vještina kao markdown tabelarni artefakt. Vanjski orkestratori je mogu pozvati putem:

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

Pogledajte [A2A-SERVER.md](./A2A-SERVER.md) za detalje protokola.

---

## Katalog — 45 Skill IDs

### API vještine (23)

| ID                     | Područje          | Entry Point                          |
| :--------------------- | :---------------- | :----------------------------------- |
| `omni-auth`            | auth              | Auth + upravljanje sesijom           |
| `omni-providers`       | provajderi        | Upravljanje vezom provajdera         |
| `omni-models`          | modeli            | Katalog modela i mogućnosti          |
| `omni-combos-routing`  | combos-routing    | Kombinirane strategije rutiranja     |
| `omni-api-keys`        | api-ključevi      | API upravljanje ključevima           |
| `omni-usage-logs`      | dnevnike upotrebe | Dnevnici upotrebe i troškova         |
| `omni-budget`          | budžet            | Budžetski čuvari                     |
| `omni-settings`        | postavke          | Globalne postavke                    |
| `omni-proxies`         | opunomoćenici     | Upravljanje proxy poolom             |
| `omni-cache`           | cache             | Semantička + prompt keš memorija     |
| `omni-compression`     | kompresija        | Motori za kompresiju konteksta       |
| `omni-context-rtk`     | context-rtk       | RTK kompresija                       |
| `omni-resilience`      | otpornost         | Prekidači + cooldowns                |
| `omni-cli-tools`       | cli-tools         | CLI tools REST proxy                 |
| `omni-tunnels`         | tuneli            | Upravljanje tunelima                 |
| `omni-sync-cloud`      | sync-cloud        | Sinhronizacija u oblaku              |
| `omni-db-backups`      | db-backups        | Sigurnosne kopije baze podataka      |
| `omni-webhooks`        | webhooks          | Dispečer događaja Webhook            |
| `omni-mcp`             | mcp               | MCP server (stdio, SSE, HTTP stream) |
| `omni-agents-a2a`      | agents-a2a        | A2A agent protokol                   |
| `omni-version-manager` | verzija-menadžer  | Upravljanje verzijama i ažuriranjima |
| `omni-inference`       | zaključivanje     | Direktno zaključivanje/dovršenje     |

### CLI vještine (21)

| ID                    | Područje              | CLI Command Root        |
| :-------------------- | :-------------------- | :---------------------- |
| `cli-serve`           | cli-serve             | `omniroute serve`       |
| `cli-health`          | kli-zdravlje          | `omniroute health`      |
| `cli-providers`       | kli-provajderi        | `omniroute providers`   |
| `cli-keys`            | kli-tasteri           | `omniroute keys`        |
| `cli-models`          | kli-modeli            | `omniroute models`      |
| `cli-chat`            | cli-chat              | `omniroute chat`        |
| `cli-routing`         | cli-routing           | `omniroute combo`       |
| `cli-resilience`      | kli-otpornost         | `omniroute resilience`  |
| `cli-compression`     | kli-kompresija        | `omniroute compression` |
| `cli-contexts`        | kli-konteksti         | `omniroute contexts`    |
| `cli-cost-usage`      | cli-cost-usage        | `omniroute cost`        |
| `cli-mcp`             | cli-mcp               | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a               | `omniroute a2a`         |
| `cli-tunnel`          | kli-tunel             | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync       | `omniroute backup`      |
| `cli-policy-audit`    | kli-politika-revizija | `omniroute policy`      |
| `cli-batches`         | kli-serije            | `omniroute batches`     |
| `cli-eval`            | cli-eval              | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills    | `omniroute plugin`      |
| `cli-setup`           | cli-setup             | `omniroute setup`       |
| `cli-skill-collector` | cli-setup             | `omniroute skills`      |

### tok rada konfiguracije (1)

| ID                 | Područje         | Entry Point                       |
| :----------------- | :--------------- | :-------------------------------- |
| `config-codex-cli` | config-codex-cli | radni tok konfiguracije Codex CLI |

---

## Kako vanjski agenti troše vještine

### 1. Otkriće putem REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Otkriće putem MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Otkriće putem A2A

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

### 4. Direktno GitHub sirovo preuzimanje (nije potreban server)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generator

Generator čita uređeni katalog + OpenAPI specifikaciju + CLI registar i zapisuje `skills/{id}/SKILL.md` za svaki unos:

```bash
# Pregled (probno pokretanje, bez zapisivanja)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Puna regeneracija
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Regeneriši specifične ID-ove
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Odgovor generatora je `GeneratorReport`:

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

## Pokrivenost API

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

## Povezano

- [SKILLS.md](./SKILLS.md) — Omni Skills okvir (LLM ubacivanje alata + tržište)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP katalog alata (`omniroute_agent_skills_*` alati)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A protokol (`list-capabilities` vještina)
- `src/lib/agentSkills/` — katalog, generator, parseri
- `skills/` — generisane SKILL.md datoteke (45 unosa)
