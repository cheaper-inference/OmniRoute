# OmniRoute Agent Skills Catalog (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Fonte da verdade:** `src/lib/agentSkills/` (catálogo, gerador, analisadores) diretório + `skills/` (arquivos SKILL.md )

Habilidades de agente são arquivos SKILL.md estruturados que ensinam agentes externos, clientes MCP e orquestradores A2A como usar REST API e CLI do OmniRoute. Ao contrário [das Omni Skills](./SKILLS.md) (que são definições de ferramentas LLM executadas dentro de OmniRoute), as Agent Skills são um _catálogo de documentação_ — marcação estática que pode ser alimentada diretamente no contexto do agente.

---

## Visão geral

O catálogo contém** 45 habilidades do agente** (fluxo de trabalho de configuração 23 REST API + 21 CLI + 1). Cada habilidade possui:

- UM** ID canônico** (`omni-auth`, `cli-serve`, etc.)
- UM**SKILL.md** arquivo em `skills/{id}/SKILL.md` com YAML frontmatter (`name`, `description`) + rich markdown body
- **Pontos de extremidade REST** (habilidades API ) ou** Subcomandos CLI** (habilidades CLI ) derivadas da especificação OpenAPI e do registro CLI
- UM**GitHub URL bruto** para busca ao vivo: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arquitetura

```
src/shared/constants/agentSkills.ts    — lista selecionada com 45 entradas (nome/descrição/categoria/área/ícone)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() grava SKILL.md em skills/{id}/
  openapiParser.ts                     — extrai endpoints REST de docs/openapi.yaml
  cliRegistryParser.ts                 — extrai subcomandos da CLI de bin/cli-registry.ts
  schemas.ts                           — esquemas Zod: AgentSkillSchema, SkillCoverageSchema etc.
  types.ts                             — interfaces TypeScript: AgentSkill, SkillCoverage etc.

skills/{id}/SKILL.md                   — Arquivos markdown gerados + selecionados (45 no total)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (autenticação obrigatória)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 ferramentas MCP (listar, obter, cobertura)
src/lib/a2a/skills/listCapabilities.ts        — Skill A2A: list-capabilities
```

---

## Formato do SKILL.md

```markdown
---
name: omni-providers
description: "Gerencie conexões de provedores: adicione, teste, alterne e remova credenciais."
---

<!-- gerado por src/lib/agentSkills/generator.ts; edições manuais serão sobrescritas -->

## Visão geral

...

## Autenticação

...

## Endpoints

...

<!-- skill:custom-start -->

## Seção personalizada (preservada entre regenerações)

...

<!-- skill:custom-end -->
```

O gerador preserva o conteúdo entre `<!-- skill:custom-start -->` e `<!-- skill:custom-end -->` durante a regeneração. Dez skills possuem blocos personalizados selecionados:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Descoberta

| Ponto final                  | Método | Descrição                                                             | Autenticação  |
| :--------------------------- | :----- | :-------------------------------------------------------------------- | :------------ |
| `/api/agent-skills`          | GET    | Catálogo de lista (opcional `?category=api\|cli\|config&area=<area>`) | gerenciamento |
| `/api/agent-skills/{id}`     | GET    | Obtenha metadados de habilidade única                                 | gerenciamento |
| `/api/agent-skills/{id}/raw` | GET    | Buscar SKILL.md como `text/markdown`                                  | gerenciamento |
| `/api/agent-skills/coverage` | GET    | Estatísticas de cobertura (quantos arquivos SKILL.md existem)         | gerenciamento |
| `/api/agent-skills/generate` | POST   | Gerador de gatilho (dryRun/prune/onlyIds)                             | gerenciamento |

Quando o login no painel está desativado, as quatro rotas GET estão abertas e `generate` ainda requer autenticação. Quando o login estiver ativado, adicione `-H "Authorization: Bearer YOUR_KEY"` aos exemplos `GET /api/agent-skills` neste guia, com uma chave API que tenha o escopo `manage`. O exemplo GitHub não precisa de chave. Envie a chave para outra máquina somente por HTTPS.

Exemplo — lista todas as habilidades API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Exemplo — busca um único SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Descoberta do MCP

Três ferramentas MCP estão registradas no escopo `read:catalog`:

| Ferramenta                        | Descrição                                                 |
| :-------------------------------- | :-------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Lista habilidades (filtros `category` / `area` opcionais) |
| `omniroute_agent_skills_get`      | Obtém metadados + SKILL.md de uma habilidade pelo `id`    |
| `omniroute_agent_skills_coverage` | Estatísticas de cobertura (API/CLI existentes/total)      |

Consulte [MCP-SERVER.md](./MCP-SERVER.md) para saber mais sobre a configuração de escopos e a autenticação.

---

## Descoberta do A2A

A habilidade A2A `list-capabilities` retorna o catálogo completo de 45 habilidades como um artefato de tabela Markdown. Orquestradores externos podem invocá-la por meio de:

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "Liste todos os recursos" }]
  }
}
```

Consulte [A2A-SERVER.md](./A2A-SERVER.md) para obter detalhes do protocolo.

---

## Catálogo — 45 Habilidade IDs

### Habilidades API (23)

| ID                     | Área                      | Ponto de entrada                          |
| :--------------------- | :------------------------ | :---------------------------------------- |
| `omni-auth`            | autenticação              | Gerenciamento de sessão de autenticação + |
| `omni-providers`       | provedores                | Gerenciamento de conexão do provedor      |
| `omni-models`          | modelos                   | Catálogo de modelos e recursos            |
| `omni-combos-routing`  | roteamento de combos      | Estratégias de roteamento combinadas      |
| `omni-api-keys`        | chaves de API             | gerenciamento de chaves API               |
| `omni-usage-logs`      | logs de uso               | Registros de uso e custo                  |
| `omni-budget`          | orçamento                 | Guardas de orçamento                      |
| `omni-settings`        | configurações             | Configurações globais                     |
| `omni-proxies`         | procuradores              | Gerenciamento de pool de proxy            |
| `omni-cache`           | esconderijo               | Cache de prompt semântico +               |
| `omni-compression`     | compressão                | Mecanismos de compactação de contexto     |
| `omni-context-rtk`     | contexto-rtk              | compressão RTK                            |
| `omni-resilience`      | resiliência               | Resfriamentos dos disjuntores +           |
| `omni-cli-tools`       | ferramentas cli           | ferramentas CLI proxy REST                |
| `omni-tunnels`         | túneis                    | Gerenciamento de túnel                    |
| `omni-sync-cloud`      | nuvem de sincronização    | Sincronização na nuvem                    |
| `omni-db-backups`      | backups de banco de dados | Backups de banco de dados                 |
| `omni-webhooks`        | webhooks                  | Despachante de eventos Webhook            |
| `omni-mcp`             | MCP                       | servidor MCP (stdio, SSE, fluxo HTTP )    |
| `omni-agents-a2a`      | agents-a2a                | protocolo do agente A2A                   |
| `omni-version-manager` | gerenciador de versão     | Gerenciamento de versões e atualizações   |
| `omni-inference`       | inferência                | Inferência/conclusões diretas             |

### Habilidades CLI (21)

| ID                    | Área                        | Raiz do comando CLI     |
| :-------------------- | :-------------------------- | :---------------------- |
| `cli-serve`           | atendimento ao cliente      | `omniroute serve`       |
| `cli-health`          | cli-saúde                   | `omniroute health`      |
| `cli-providers`       | provedores cli              | `omniroute providers`   |
| `cli-keys`            | teclas cli                  | `omniroute keys`        |
| `cli-models`          | modelos cli                 | `omniroute models`      |
| `cli-chat`            | cli-chat                    | `omniroute chat`        |
| `cli-routing`         | roteamento cli              | `omniroute combo`       |
| `cli-resilience`      | resiliência cli             | `omniroute resilience`  |
| `cli-compression`     | compressão cli              | `omniroute compression` |
| `cli-contexts`        | contextos cli               | `omniroute contexts`    |
| `cli-cost-usage`      | uso de custo cli            | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                     | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                     | `omniroute a2a`         |
| `cli-tunnel`          | túnel cli                   | `omniroute tunnel`      |
| `cli-backup-sync`     | sincronização de backup cli | `omniroute backup`      |
| `cli-policy-audit`    | auditoria de política cli   | `omniroute policy`      |
| `cli-batches`         | lotes cli                   | `omniroute batches`     |
| `cli-eval`            | avaliação cli               | `omniroute eval`        |
| `cli-plugins-skills`  | habilidades de plug-ins cli | `omniroute plugin`      |
| `cli-setup`           | configuração do cli         | `omniroute setup`       |
| `cli-skill-collector` | configuração do cli         | `omniroute skills`      |

### Fluxo de trabalho de configuração (1)

| ID                 | Área             | Ponto de entrada                            |
| :----------------- | :--------------- | :------------------------------------------ |
| `config-codex-cli` | config-codex-cli | Fluxo de trabalho de configuração Codex CLI |

---

## Como os Agentes Externos Consomem Habilidades

### 1. Descoberta via REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Descoberta via MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Descoberta via A2A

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

### 4. Busca bruta GitHub direta (sem necessidade de servidor)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Gerador

O gerador lê o catálogo selecionado + a especificação OpenAPI + o registro da CLI e grava `skills/{id}/SKILL.md` para cada entrada:

```bash
# Visualização prévia (execução simulada, sem gravações)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Regeneração completa
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Regenera IDs específicos
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

A resposta do gerador é um `GeneratorReport`:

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

## Cobertura API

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

## Relacionados

- [SKILLS.md](./SKILLS.md) — framework Omni Skills (injeção de ferramentas em LLM + marketplace)
- [MCP-SERVER.md](./MCP-SERVER.md) — catálogo de ferramentas MCP (ferramentas `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — protocolo A2A (skill `list-capabilities`)
- `src/lib/agentSkills/` — catálogo, gerador, analisadores
- `skills/` — arquivos SKILL.md gerados (45 entradas)
