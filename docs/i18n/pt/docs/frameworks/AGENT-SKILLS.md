# OmniRoute Agent Skills Catalog (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Fonte da verdade:** `src/lib/agentSkills/` (catálogo, gerador, analisadores) directório + `skills/` (ficheiros SKILL.md )

As competências de agente são ficheiros SKILL.md estruturados que ensinam os agentes externos, os clientes MCP e os orquestradores A2A a utilizar REST API e CLI do OmniRoute. Ao contrário [das Omni Skills](./SKILLS.md) (que são definições de ferramentas LLM executadas dentro de OmniRoute), as Agent Skills são um _catálogo de documentação_ — marcação estática que pode ser alimentada diretamente no contexto do agente.

---

## Visão geral

O catálogo contém** 45 competências do agente** (fluxo de trabalho de configuração 23 REST API + 21 CLI + 1). Cada habilidade possui:

- UM** ID canónico** (`omni-auth`, `cli-serve`, etc.)
- UM**SKILL.md** ficheiro em `skills/{id}/SKILL.md` com YAML frontmatter (`name`, `description`) + rich markdown body
- **Pontos de extremidade REST** (habilidades API ) ou** Subcomandos CLI** (CLI skills ) derivadas da especificação OpenAPI e do registo CLI
- UM**GitHub URL bruto** para pesquisa ao vivo: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arquitetura

```
src/shared/constants/agentSkills.ts    — Lista selecionada de 45 entradas (nome/descrição/categoria/área/ícone)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() escreve SKILL.md em skills/{id}/
  openapiParser.ts                     — extrai endpoints REST de docs/openapi.yaml
  cliRegistryParser.ts                 — extrai subcomandos da CLI de bin/cli-registry.ts
  schemas.ts                           — Esquemas Zod: AgentSkillSchema, SkillCoverageSchema, etc.
  types.ts                             — Interfaces TypeScript: AgentSkill, SkillCoverage, etc.

skills/{id}/SKILL.md                   — Ficheiros markdown gerados + selecionados (45 no total)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (autenticação necessária)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 ferramentas MCP (listar, obter, cobertura)
src/lib/a2a/skills/listCapabilities.ts        — Skill A2A: list-capabilities
```

---

## Formato do SKILL.md

```markdown
---
name: omni-providers
description: "Gerir ligações a fornecedores: adicionar, testar, rodar e remover credenciais."
---

<!-- gerado por src/lib/agentSkills/generator.ts; as edições manuais serão substituídas -->

## Visão geral

...

## Autenticação

...

## Endpoints

...

<!-- skill:custom-start -->

## Secção personalizada (preservada entre regenerações)

...

<!-- skill:custom-end -->
```

O gerador preserva o conteúdo entre `<!-- skill:custom-start -->` e `<!-- skill:custom-end -->` durante a regeneração. Dez skills têm blocos personalizados selecionados:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Descoberta

| Ponto final                  | Método | Descrição                                                              | Autenticação |
| :--------------------------- | :----- | :--------------------------------------------------------------------- | :----------- |
| `/api/agent-skills`          | GET    | Catálogo de listas (opcional `?category=api\|cli\|config&area=<area>`) | gestão       |
| `/api/agent-skills/{id}`     | GET    | Obtenha metadados de habilidade única                                  | gestão       |
| `/api/agent-skills/{id}/raw` | GET    | Pesquisar SKILL.md como `text/markdown`                                | gestão       |
| `/api/agent-skills/coverage` | GET    | Estatísticas de cobertura (quantos ficheiros SKILL.md existem)         | gestão       |
| `/api/agent-skills/generate` | POST   | Gerador de disparo (dryRun/prune/onlyIds)                              | gestão       |

Quando o login no painel está desativado, as quatro rotas GET estão abertas e `generate` ainda requer autenticação. Quando o login estiver ativado, adicione `-H "Authorization: Bearer YOUR_KEY"` aos exemplos `GET /api/agent-skills` neste guia, com uma chave API que tenha o escopo `manage`. O exemplo GitHub não necessita de chave. Envie a chave para outra máquina apenas por HTTPS.

Exemplo — lista todas as habilidades API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Exemplo — procura um único SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Descoberta MCP

Estão registadas três ferramentas MCP no âmbito `read:catalog`:

| Ferramenta                        | Descrição                                                     |
| :-------------------------------- | :------------------------------------------------------------ |
| `omniroute_agent_skills_list`     | Lista competências (filtros `category` / `area` opcionais)    |
| `omniroute_agent_skills_get`      | Obtém metadados + SKILL.md de uma competência através do `id` |
| `omniroute_agent_skills_coverage` | Estatísticas de cobertura (API/CLI existentes/total)          |

Consulte [MCP-SERVER.md](./MCP-SERVER.md) para obter informações sobre a configuração de âmbitos e a autenticação.

---

## Descoberta A2A

A competência A2A `list-capabilities` devolve o catálogo completo de 45 competências como um artefacto de tabela markdown. Os orquestradores externos podem invocá-la através de:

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

Consulte [A2A-SERVER.md](./A2A-SERVER.md) para obter detalhes do protocolo.

---

## Catálogo — 45 Habilidade IDs

### Competências API (23)

| ID                     | Área                     | Ponto de entrada                         |
| :--------------------- | :----------------------- | :--------------------------------------- |
| `omni-auth`            | autenticação             | Gestão de sessão de autenticação +       |
| `omni-providers`       | provedores               | Gestão de conexão do provedor            |
| `omni-models`          | modelos                  | Catálogo de modelos e características    |
| `omni-combos-routing`  | encaminhamento de combos | Estratégias de encaminhamento combinadas |
| `omni-api-keys`        | chaves API               | gestão de chaves API                     |
| `omni-usage-logs`      | Registos de uso          | Registos de uso e custo                  |
| `omni-budget`          | orçamento                | Guardas de orçamento                     |
| `omni-settings`        | configurações            | Configurações globais                    |
| `omni-proxies`         | procuradores             | Gestão de pool de proxy                  |
| `omni-cache`           | esconderijo              | Cache de prompt semântico +              |
| `omni-compression`     | compressão               | Mecanismos de compressão de contexto     |
| `omni-context-rtk`     | contexto-rtk             | compressão RTK                           |
| `omni-resilience`      | resiliência              | Arrefecimentos dos disjuntores +         |
| `omni-cli-tools`       | ferramentas cli          | ferramentas CLI proxy REST               |
| `omni-tunnels`         | túneis                   | Gestão de túnel                          |
| `omni-sync-cloud`      | nuvem de sincronização   | Sincronização na nuvem                   |
| `omni-db-backups`      | backups de base de dados | Backups de base de dados                 |
| `omni-webhooks`        | webhooks                 | Despachante de eventos Webhook           |
| `omni-mcp`             | MCP                      | servidor MCP (stdio, SSE, HTTP stream )  |
| `omni-agents-a2a`      | agents-a2a               | protocolo do agente A2A                  |
| `omni-version-manager` | Gestor de versão         | Gestão de versões e atualizações         |
| `omni-inference`       | inferência               | Inferência/conclusões diretas            |

### Competências CLI (21)

| ID                    | Área                         | Raiz do comando CLI     |
| :-------------------- | :--------------------------- | :---------------------- |
| `cli-serve`           | atendimento ao cliente       | `omniroute serve`       |
| `cli-health`          | cli-saúde                    | `omniroute health`      |
| `cli-providers`       | Os fornecedores cli          | `omniroute providers`   |
| `cli-keys`            | teclas cli                   | `omniroute keys`        |
| `cli-models`          | modelos cli                  | `omniroute models`      |
| `cli-chat`            | cli-chat                     | `omniroute chat`        |
| `cli-routing`         | encaminhamento cli           | `omniroute combo`       |
| `cli-resilience`      | resiliência cli              | `omniroute resilience`  |
| `cli-compression`     | compressão cli               | `omniroute compression` |
| `cli-contexts`        | contextos cli                | `omniroute contexts`    |
| `cli-cost-usage`      | utilização de custo cli      | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                      | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                      | `omniroute a2a`         |
| `cli-tunnel`          | túnel cli                    | `omniroute tunnel`      |
| `cli-backup-sync`     | sincronização de backup cli  | `omniroute backup`      |
| `cli-policy-audit`    | auditoria de política cli    | `omniroute policy`      |
| `cli-batches`         | lotes cli                    | `omniroute batches`     |
| `cli-eval`            | avaliação cli                | `omniroute eval`        |
| `cli-plugins-skills`  | competências de plug-ins cli | `omniroute plugin`      |
| `cli-setup`           | configuração do cli          | `omniroute setup`       |
| `cli-skill-collector` | configuração do cli          | `omniroute skills`      |

### Fluxo de trabalho de configuração (1)

| ID                 | Área             | Ponto de entrada                            |
| :----------------- | :--------------- | :------------------------------------------ |
| `config-codex-cli` | config-codex-cli | Fluxo de trabalho de configuração Codex CLI |

---

## Como os Agentes Externos Consomem Competências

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

### 4. Pesquisa bruta GitHub direta (sem necessidade de servidor)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Gerador

O gerador lê o catálogo selecionado + a especificação OpenAPI + o registo da CLI e escreve `skills/{id}/SKILL.md` para cada entrada:

```bash
# Pré-visualizar (execução de teste, sem escritas)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Regeneração completa
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Regenerar IDs específicos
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

## Relacionado

- [SKILLS.md](./SKILLS.md) — framework Omni Skills (injeção de ferramentas em LLM + marketplace)
- [MCP-SERVER.md](./MCP-SERVER.md) — catálogo de ferramentas MCP (ferramentas `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — protocolo A2A (competência `list-capabilities`)
- `src/lib/agentSkills/` — catálogo, gerador, analisadores
- `skills/` — ficheiros SKILL.md gerados (45 entradas)
