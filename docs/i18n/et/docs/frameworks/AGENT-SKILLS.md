# OmniRoute Agent Skills Catalog (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Tõe allikas:** `src/lib/agentSkills/` (kataloog, generaator, parserid) + `skills/` kataloog (SKILL.md failid)

Agent Skills on struktureeritud SKILL.md failid, mis õpetavad välisagentidele, MCP klientidele ja A2A orkestraatoritele kasutama OmniRouteREST API ja CLI. Erinevalt [Omni Skillsist](./SKILLS.md) (mis on LLM tööriistade määratlused, mis täidetakse OmniRoute sees), on agendioskused _dokumentatsioonikataloog_ — staatiline allahindlus, mida saab sisestada otse agendi konteksti.

---

## Ülevaade

Kataloog sisaldab** 45 Agendioskused** (23 REST API + 21 CLI + 1 konfiguratsiooni töövoog). Igal oskusel on:

- A** kanooniline ID** (`omni-auth`, `cli-serve` jne)
- A**SKILL.md** `skills/{id}/SKILL.md` faili koos YAML frontmatter (`name`, `description`) + rich markdown body
- **REST lõpp-punktid** (API oskused) või**CLI alamkäsud** (CLI oskused), mis on tuletatud OpenAPI spec ja CLI registrist
- A**GitHub toores URL** reaalajas toomiseks: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arhitektuur

```
src/shared/constants/agentSkills.ts    — 45 kirjega kureeritud loend (nimi/kirjeldus/kategooria/valdkond/ikoon)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() kirjutab SKILL.md faili asukohta skills/{id}/
  openapiParser.ts                     — eraldab REST lõpp-punktid failist docs/openapi.yaml
  cliRegistryParser.ts                 — eraldab CLI alamkäsud failist bin/cli-registry.ts
  schemas.ts                           — Zod-skeemid: AgentSkillSchema, SkillCoverageSchema jne
  types.ts                             — TypeScripti liidesed: AgentSkill, SkillCoverage jne

skills/{id}/SKILL.md                   — Genereeritud + kureeritud markdown-failid (kokku 45)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (autentimine nõutud)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 MCP tööriista (loend, hankimine, katvus)
src/lib/a2a/skills/listCapabilities.ts        — A2A oskus: list-capabilities
```

---

## SKILL.md vorming

```markdown
---
name: omni-providers
description: "Pakkujaühenduste haldamine: identimisteabe lisamine, testimine, vahetamine ja eemaldamine."
---

<!-- genereerinud src/lib/agentSkills/generator.ts; käsitsi tehtud muudatused kirjutatakse üle -->

## Ülevaade

...

## Autentimine

...

## Lõpp-punktid

...

<!-- skill:custom-start -->

## Kohandatud jaotis (säilitatakse uuesti genereerimisel)

...

<!-- skill:custom-end -->
```

Generaator säilitab uuesti genereerimisel markerite `<!-- skill:custom-start -->` ja `<!-- skill:custom-end -->` vahel oleva sisu. Kümnel oskusel on kureeritud kohandatud plokid:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Discovery

| Lõpp-punkt                   | meetod | Kirjeldus                                                            | Aut       |
| :--------------------------- | :----- | :------------------------------------------------------------------- | :-------- |
| `/api/agent-skills`          | GET    | Loendikataloog (valikuline `?category=api\|cli\|config&area=<area>`) | juhtimine |
| `/api/agent-skills/{id}`     | GET    | Hankige ühe oskuse metaandmed                                        | juhtimine |
| `/api/agent-skills/{id}/raw` | GET    | Hangi SKILL.md kui `text/markdown`                                   | juhtimine |
| `/api/agent-skills/coverage` | GET    | Katvuse statistika (kui palju SKILL.md faile on olemas)              | juhtimine |
| `/api/agent-skills/generate` | POST   | Päästikugeneraator (dryRun/prune/onlyIds)                            | juhtimine |

Kui armatuurlauale sisselogimine on välja lülitatud, on neli GET marsruuti avatud ja `generate` nõuab endiselt autentimist. Kui sisselogimine on sisse lülitatud, lisage `-H "Authorization: Bearer YOUR_KEY"` selle juhendi `GET /api/agent-skills` näidetele API-klahviga, millel on `manage` ulatus. GitHub näide ei vaja võtit. Saatke võti teise masinasse ainult HTTPS kaudu.

— näide loetleb kõik API oskused:

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Näide — toob ühe SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## MCP avastamine

Ulatuses `read:catalog` on registreeritud kolm MCP tööriista:

| Tööriist                          | Kirjeldus                                               |
| :-------------------------------- | :------------------------------------------------------ |
| `omniroute_agent_skills_list`     | Oskuste loend (valikulised `category` / `area` filtrid) |
| `omniroute_agent_skills_get`      | Ühe oskuse metaandmete ja SKILL.md hankimine `id` järgi |
| `omniroute_agent_skills_coverage` | Katvuse statistika (API/CLI olemas/kokku)               |

Ulatuse seadistamise ja autentimise kohta vaadake dokumenti [MCP-SERVER.md](./MCP-SERVER.md).

---

## A2A avastamine

A2A oskus `list-capabilities` tagastab täieliku 45 oskusega kataloogi markdown-tabeli artefaktina. Välised orkestreerijad saavad seda käivitada järgmiselt:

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

Protokolli üksikasjade kohta vaadake dokumenti [A2A-SERVER.md](./A2A-SERVER.md).

---

## Kataloog — 45 Skill IDs

### API oskused (23)

| ID                     | Piirkond                    | Sisenemispunkt                          |
| :--------------------- | :-------------------------- | :-------------------------------------- |
| `omni-auth`            | aut                         | Auth + seansi haldamine                 |
| `omni-providers`       | pakkujad                    | Pakkuja ühenduse haldamine              |
| `omni-models`          | mudelid                     | Mudelikataloog ja võimalused            |
| `omni-combos-routing`  | kombineeritud marsruutimine | Kombineeritud marsruutimise strateegiad |
| `omni-api-keys`        | api-võtmed                  | API võtmehaldus                         |
| `omni-usage-logs`      | kasutuslogid                | Kasutus- ja kululogid                   |
| `omni-budget`          | eelarve                     | Eelarve valvurid                        |
| `omni-settings`        | seaded                      | Globaalsed seaded                       |
| `omni-proxies`         | puhverserverid              | Puhverserveri haldamine                 |
| `omni-cache`           | vahemälu                    | Semantiline + kiire vahemälu            |
| `omni-compression`     | kokkusurumine               | Konteksti kompressioonmootorid          |
| `omni-context-rtk`     | kontekst-rtk                | RTK kompressioon                        |
| `omni-resilience`      | vastupidavus                | Kaitselülitid + jahutused               |
| `omni-cli-tools`       | klii-tööriistad             | CLI tööriistad REST puhverserver        |
| `omni-tunnels`         | tunnelid                    | Tunneli haldamine                       |
| `omni-sync-cloud`      | sünkroonimispilv            | Pilvesünkroonimine                      |
| `omni-db-backups`      | db-varukoopiad              | Andmebaasi varukoopiad                  |
| `omni-webhooks`        | veebihaagid                 | Veebihaagi sündmuste dispetšer          |
| `omni-mcp`             | mcp                         | MCP server (stdio, SSE, HTTP voog)      |
| `omni-agents-a2a`      | agents-a2a                  | A2A agendi protokoll                    |
| `omni-version-manager` | versioonihaldur             | Versioonide ja värskenduste haldamine   |
| `omni-inference`       | järeldus                    | Otsene järeldus / lõpetamine            |

### CLI oskused (21)

| ID                    | Piirkond                | CLI käsujuur            |
| :-------------------- | :---------------------- | :---------------------- |
| `cli-serve`           | kli-server              | `omniroute serve`       |
| `cli-health`          | kli-tervis              | `omniroute health`      |
| `cli-providers`       | klipi pakkujad          | `omniroute providers`   |
| `cli-keys`            | klikiklahvid            | `omniroute keys`        |
| `cli-models`          | kliimudelid             | `omniroute models`      |
| `cli-chat`            | klikivestlus            | `omniroute chat`        |
| `cli-routing`         | Cli-marsruutimine       | `omniroute combo`       |
| `cli-resilience`      | kliiniline vastupidavus | `omniroute resilience`  |
| `cli-compression`     | kli-kompressioon        | `omniroute compression` |
| `cli-contexts`        | kli-kontekstid          | `omniroute contexts`    |
| `cli-cost-usage`      | kli-kulu-kasutus        | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                 | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                 | `omniroute a2a`         |
| `cli-tunnel`          | kli-tunnel              | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-backup-sync         | `omniroute backup`      |
| `cli-policy-audit`    | cli-policy-audit        | `omniroute policy`      |
| `cli-batches`         | kliipartiid             | `omniroute batches`     |
| `cli-eval`            | kliiniline              | `omniroute eval`        |
| `cli-plugins-skills`  | Cli-pluginad-oskused    | `omniroute plugin`      |
| `cli-setup`           | klii seadistus          | `omniroute setup`       |
| `cli-skill-collector` | klii seadistus          | `omniroute skills`      |

### Konfiguratsiooni töövoog (1)

| ID                 | Piirkond         | Sisenemispunkt                     |
| :----------------- | :--------------- | :--------------------------------- |
| `config-codex-cli` | config-codex-cli | Codex CLI konfiguratsiooni töövoog |

---

## Kuidas välisagendid oskusi kasutavad

### 1. Avastamine REST kaudu

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Avastamine MCP kaudu

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Avastamine A2A kaudu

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

### 4. Otsene GitHub töötlemata toomine (serverit pole vaja)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generaator

Generaator loeb kureeritud kataloogi, OpenAPI spetsifikatsiooni ja CLI registrit ning kirjutab iga kirje jaoks faili `skills/{id}/SKILL.md`:

```bash
# Eelvaade (proovikäivitus, midagi ei kirjutata)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Täielik taasgenereerimine
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Konkreetsete ID-de taasgenereerimine
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

Generaatori vastus on `GeneratorReport`:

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

## Katvus API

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

## Seotud materjalid

- [SKILLS.md](./SKILLS.md) — Omni Skillsi raamistik (LLM-i tööriistade sisestamine + turuplats)
- [MCP-SERVER.md](./MCP-SERVER.md) — MCP tööriistakataloog (`omniroute_agent_skills_*` tööriistad)
- [A2A-SERVER.md](./A2A-SERVER.md) — A2A protokoll (`list-capabilities` oskus)
- `src/lib/agentSkills/` — kataloog, generaator, parserid
- `skills/` — genereeritud SKILL.md failid (45 kirjet)
