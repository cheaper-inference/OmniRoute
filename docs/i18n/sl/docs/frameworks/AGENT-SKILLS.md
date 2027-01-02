# OmniRoute Agent Skills Catalog (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Vir resnice:** `src/lib/agentSkills/` (katalog, generator, razčlenjevalniki) + imenik `skills/` (datoteke SKILL.md )

Agent Skills so strukturirane datoteke SKILL.md, ki učijo zunanje agente, odjemalce MCP in orkestratorje A2A, kako uporabljati OmniRouteREST in API CLI. Za razliko od [Omni Skills](./SKILLS.md) (ki so definicije orodij LLM izvedene znotraj OmniRoute), so Agent Skills _dokumentacijski katalog_ — statične oznake, ki jih je mogoče vnesti neposredno v agentski kontekst.

---

## Pregled

Katalog vsebuje** 45 Veščine agenta** (23 REST API + 21 CLI + 1 konfiguracijski potek dela). Vsaka veščina ima:

- A** kanonična ID** (`omni-auth`, `cli-serve` itd.)
- A**SKILL.md** datoteka v `skills/{id}/SKILL.md` z YAML frontmatter (`name`, `description`) + rich markdown body
- **končne točke REST** (API spretnosti) oz** podukazi CLI** (CLI spretnosti), ki izhaja iz registra OpenAPI spec in CLI
- A**GitHub surov URL** za prenos v živo: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arhitektura

```
src/shared/constants/agentSkills.ts    — ročno izbran seznam s 45 vnosi (ime/opis/kategorija/področje/ikona)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() zapisuje SKILL.md v skills/{id}/
  openapiParser.ts                     — pridobi končne točke REST iz docs/openapi.yaml
  cliRegistryParser.ts                 — pridobi podukaze CLI iz bin/cli-registry.ts
  schemas.ts                           — sheme Zod: AgentSkillSchema, SkillCoverageSchema itd.
  types.ts                             — vmesniki TypeScript: AgentSkill, SkillCoverage itd.

skills/{id}/SKILL.md                   — ustvarjene in ročno dopolnjene datoteke markdown (skupaj 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (zahtevana avtentikacija)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 orodja MCP (seznam, pridobivanje, pokritost)
src/lib/a2a/skills/listCapabilities.ts        — veščina A2A: list-capabilities
```

---

## Oblika SKILL.md

```markdown
---
name: omni-providers
description: "Upravljajte povezave ponudnikov: dodajajte, preizkušajte, menjajte in odstranjujte poverilnice."
---

<!-- ustvarjeno z src/lib/agentSkills/generator.ts; ročne spremembe bodo prepisane -->

## Pregled

...

## Avtentikacija

...

## Končne točke

...

<!-- skill:custom-start -->

## Razdelek po meri (ohranjen pri ponovnem ustvarjanju)

...

<!-- skill:custom-end -->
```

Generator pri ponovnem ustvarjanju ohrani vsebino med `<!-- skill:custom-start -->` in `<!-- skill:custom-end -->`. Deset veščin ima ročno dopolnjene bloke po meri:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Končna točka                 | Metoda | Opis                                                               | Auth        |
| :--------------------------- | :----- | :----------------------------------------------------------------- | :---------- |
| `/api/agent-skills`          | GET    | Seznam kataloga (izbirno `?category=api\|cli\|config&area=<area>`) | upravljanje |
| `/api/agent-skills/{id}`     | GET    | Pridobite metapodatke o posameznih spretnostih                     | upravljanje |
| `/api/agent-skills/{id}/raw` | GET    | Pridobi SKILL.md kot `text/markdown`                               | upravljanje |
| `/api/agent-skills/coverage` | GET    | Statistika pokritosti (koliko datotek SKILL.md obstaja)            | upravljanje |
| `/api/agent-skills/generate` | POST   | Sprožilni generator (dryRun/prune/onlyIds)                         | upravljanje |

Ko je prijava na nadzorno ploščo izklopljena, so štiri poti GET odprte in `generate` še vedno zahteva preverjanje pristnosti. Ko je prijava vklopljena, dodajte `-H "Authorization: Bearer YOUR_KEY"` primerom `GET /api/agent-skills` v tem priročniku s ključem API, ki ima obseg `manage`. Primer GitHub ne potrebuje ključa. Ključ pošlji drugemu stroju samo preko HTTPS.

Primer seznama — vseh spretnosti API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Primer — pridobi en sam SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Odkrivanje prek MCP-ja

Tri orodja MCP so registrirana v obsegu `read:catalog`:

| Orodje                            | Opis                                                        |
| :-------------------------------- | :---------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Seznam veščin (izbirna filtra `category` / `area`)          |
| `omniroute_agent_skills_get`      | Pridobi metapodatke + SKILL.md za eno veščino glede na `id` |
| `omniroute_agent_skills_coverage` | Statistika pokritosti (obstoječe/skupno za API/CLI)         |

Za povezovanje obsegov in avtentikacijo glejte [MCP-SERVER.md](./MCP-SERVER.md).

---

## Odkrivanje prek A2A

Veščina A2A `list-capabilities` vrne celoten katalog 45 veščin kot artefakt v obliki tabele markdown. Zunanji orkestratorji jo lahko prikličejo prek:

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

Za podrobnosti protokola glejte [A2A-SERVER.md](./A2A-SERVER.md).

---

## Katalog — 45 Skill IDs

### API spretnosti (23)

| ID                     | Območje                | Vstopna točka                       |
| :--------------------- | :--------------------- | :---------------------------------- |
| `omni-auth`            | avt                    | Upravljanje seje Auth +             |
| `omni-providers`       | ponudniki              | Upravljanje povezave ponudnika      |
| `omni-models`          | modeli                 | Katalog modelov in zmogljivosti     |
| `omni-combos-routing`  | kombinirano usmerjanje | Kombinirane strategije usmerjanja   |
| `omni-api-keys`        | api-ključi             | upravljanje ključev API             |
| `omni-usage-logs`      | dnevniki uporabe       | Dnevniki uporabe in stroškov        |
| `omni-budget`          | proračun               | Varuhi proračuna                    |
| `omni-settings`        | nastavitve             | Globalne nastavitve                 |
| `omni-proxies`         | pooblaščenci           | Upravljanje bazena proxy            |
| `omni-cache`           | predpomnilnik          | Semantični predpomnilnik +          |
| `omni-compression`     | stiskanje              | Motorji za stiskanje konteksta      |
| `omni-context-rtk`     | kontekst-rtk           | stiskanje RTK                       |
| `omni-resilience`      | odpornost              | Odklopniki + ohladitve              |
| `omni-cli-tools`       | cli-orodja             | CLI orodja REST proxy               |
| `omni-tunnels`         | tuneli                 | Upravljanje predora                 |
| `omni-sync-cloud`      | sinhronizacijski oblak | Sinhronizacija v oblaku             |
| `omni-db-backups`      | db-varnostne kopije    | Varnostne kopije baz podatkov       |
| `omni-webhooks`        | webhooks               | Odpremnik dogodkov Webhook          |
| `omni-mcp`             | mcp                    | strežnik MCP (stdio, SSE, HTTP tok) |
| `omni-agents-a2a`      | agents-a2a             | protokol agenta A2A                 |
| `omni-version-manager` | upravitelj različic    | Upravljanje različic in posodobitev |
| `omni-inference`       | sklepanje              | Neposredno sklepanje/dokončanje     |

### CLI spretnosti (21)

| ID                    | Območje            | koren ukaza CLI         |
| :-------------------- | :----------------- | :---------------------- |
| `cli-serve`           | cli-server         | `omniroute serve`       |
| `cli-health`          | cli-zdravje        | `omniroute health`      |
| `cli-providers`       | cli-ponudniki      | `omniroute providers`   |
| `cli-keys`            | cli-ključi         | `omniroute keys`        |
| `cli-models`          | cli-modeli         | `omniroute models`      |
| `cli-chat`            | kli-klepet         | `omniroute chat`        |
| `cli-routing`         | cli-usmerjanje     | `omniroute combo`       |
| `cli-resilience`      | cli-odpornost      | `omniroute resilience`  |
| `cli-compression`     | cli-stiskanje      | `omniroute compression` |
| `cli-contexts`        | kli-konteksti      | `omniroute contexts`    |
| `cli-cost-usage`      | cli-cost-usage     | `omniroute cost`        |
| `cli-mcp`             | cli-mcp            | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a            | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunel          | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync    | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-audit   | `omniroute policy`      |
| `cli-batches`         | cli-serije         | `omniroute batches`     |
| `cli-eval`            | cli-eval           | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-skills | `omniroute plugin`      |
| `cli-setup`           | cli-nastavitev     | `omniroute setup`       |
| `cli-skill-collector` | cli-nastavitev     | `omniroute skills`      |

### Potek dela konfiguracije (1)

| ID                 | Območje          | Vstopna točka                      |
| :----------------- | :--------------- | :--------------------------------- |
| `config-codex-cli` | config-codex-cli | potek dela konfiguracije Codex CLI |

---

## Kako zunanji agenti porabljajo spretnosti

### 1. Odkritje prek REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Odkritje prek MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Odkritje prek A2A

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

### 4. Neposredni neobdelani vir GitHub (strežnik ni potreben)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generator

Generator prebere ročno urejen katalog, specifikacijo OpenAPI in register CLI ter za vsak vnos zapiše `skills/{id}/SKILL.md`:

```bash
# Predogled (poskusni zagon brez zapisovanja)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Popolna ponovna izdelava
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Ponovna izdelava določenih ID-jev
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Odziv generatorja je `GeneratorReport`:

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

## Pokritost API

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

## Sorodno

- [SKILLS.md](./SKILLS.md) — ogrodje Omni Skills (vstavljanje orodij LLM + tržnica)
- [MCP-SERVER.md](./MCP-SERVER.md) — katalog orodij MCP (orodja `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — protokol A2A (veščina `list-capabilities`)
- `src/lib/agentSkills/` — katalog, generator, razčlenjevalniki
- `skills/` — ustvarjene datoteke SKILL.md (45 vnosov)
