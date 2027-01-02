# OmniRoute Agent Skills Catalog (Español)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Fuente de la verdad:** `src/lib/agentSkills/` (catálogo, generador, analizadores) + directorio `skills/` (archivos SKILL.md )

Las habilidades de los agentes son archivos SKILL.md estructurados que enseñan a los agentes externos, clientes MCP y orquestadores A2A cómo usar OmniRouteREST y API de CLI. A diferencia de [Omni Skills](./SKILLS.md) (que son definiciones de herramientas LLM ejecutadas dentro de OmniRoute), Agent Skills son un descuento estático de _catálogo de documentación_ — que se puede introducir directamente en el contexto del agente.

---

## Descripción general

El catálogo contiene** 45 habilidades del agente** (23 REST API + 21 CLI + 1 flujo de trabajo de configuración). Cada habilidad tiene:

- A** ID canónico** (`omni-auth`, `cli-serve`, etc.)
- A**SKILL.md** archivo en `skills/{id}/SKILL.md` con YAML frontmatter (`name`, `description`) + cuerpo de rebajas rico
- **puntos finales REST** (habilidades API ) o** subcomandos CLI** (habilidades CLI ) derivadas de la especificación OpenAPI y el registro CLI
- A**GitHub crudo URL** para búsqueda en vivo: `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Arquitectura

```
src/shared/constants/agentSkills.ts    — Lista seleccionada de 45 entradas (nombre/descripción/categoría/área/icono)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() escribe SKILL.md en skills/{id}/
  openapiParser.ts                     — Extrae endpoints REST de docs/openapi.yaml
  cliRegistryParser.ts                 — Extrae subcomandos de la CLI de bin/cli-registry.ts
  schemas.ts                           — Esquemas de Zod: AgentSkillSchema, SkillCoverageSchema, etc.
  types.ts                             — Interfaces de TypeScript: AgentSkill, SkillCoverage, etc.

skills/{id}/SKILL.md                   — Archivos markdown generados + seleccionados (45 en total)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (requiere autenticación)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 herramientas MCP (listar, obtener, cobertura)
src/lib/a2a/skills/listCapabilities.ts        — Skill A2A: list-capabilities
```

---

## Formato de SKILL.md

```markdown
---
name: omni-providers
description: "Gestiona las conexiones con proveedores: añade, prueba, rota y elimina credenciales."
---

<!-- generado por src/lib/agentSkills/generator.ts; las ediciones manuales se sobrescribirán -->

## Descripción general

...

## Autenticación

...

## Endpoints

...

<!-- skill:custom-start -->

## Sección personalizada (se conserva entre regeneraciones)

...

<!-- skill:custom-end -->
```

El generador conserva el contenido situado entre `<!-- skill:custom-start -->` y `<!-- skill:custom-end -->` durante la regeneración. Diez skills tienen bloques personalizados seleccionados manualmente:

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Descubrimiento

| Punto final                  | Método | Descripción                                                            | autenticación |
| :--------------------------- | :----- | :--------------------------------------------------------------------- | :------------ |
| `/api/agent-skills`          | GET    | Lista de catálogo ( `?category=api\|cli\|config&area=<area>` opcional) | gestión       |
| `/api/agent-skills/{id}`     | GET    | Obtener metadatos de habilidades únicas                                | gestión       |
| `/api/agent-skills/{id}/raw` | GET    | Obtener SKILL.md como `text/markdown`                                  | gestión       |
| `/api/agent-skills/coverage` | GET    | Estadísticas de cobertura (cuántos archivos SKILL.md existen)          | gestión       |
| `/api/agent-skills/generate` | POST   | Generador de disparadores (dryRun/prune/onlyIds)                       | gestión       |

Cuando el inicio de sesión en el panel está desactivado, las cuatro rutas GET están abiertas y `generate` aún requiere autenticación. Cuando el inicio de sesión esté activado, agregue `-H "Authorization: Bearer YOUR_KEY"` a los ejemplos `GET /api/agent-skills` en esta guía, con una clave API que tenga el alcance `manage`. El ejemplo GitHub no necesita clave. Envíe la clave a otra máquina solo a través de HTTPS.

Ejemplo — que enumera todas las habilidades API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Ejemplo — buscar un solo SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Descubrimiento de MCP

Hay tres herramientas MCP registradas en el ámbito `read:catalog`:

| Herramienta                       | Descripción                                                        |
| :-------------------------------- | :----------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Lista las habilidades (filtros `category` / `area` opcionales)     |
| `omniroute_agent_skills_get`      | Obtiene los metadatos y SKILL.md de una habilidad mediante su `id` |
| `omniroute_agent_skills_coverage` | Estadísticas de cobertura (API/CLI disponibles/totales)            |

Consulte [MCP-SERVER.md](./MCP-SERVER.md) para obtener información sobre la configuración de ámbitos y la autenticación.

---

## Descubrimiento de A2A

La habilidad A2A `list-capabilities` devuelve el catálogo completo de 45 habilidades como un artefacto de tabla en markdown. Los orquestadores externos pueden invocarla mediante:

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

Consulte [A2A-SERVER.md](./A2A-SERVER.md) para obtener información sobre el protocolo.

---

## Catálogo — 45 Habilidad IDs

### Habilidades API (23)

| ID                     | Área                                 | Punto de entrada                        |
| :--------------------- | :----------------------------------- | :-------------------------------------- |
| `omni-auth`            | autenticación                        | Gestión de sesiones de autenticación +  |
| `omni-providers`       | proveedores                          | Gestión de conexión de proveedores      |
| `omni-models`          | modelos                              | Catálogo de modelos y capacidades.      |
| `omni-combos-routing`  | enrutamiento de combos               | Estrategias de enrutamiento combinadas  |
| `omni-api-keys`        | claves api                           | gestión de claves API                   |
| `omni-usage-logs`      | registros de uso                     | Registros de uso y costos               |
| `omni-budget`          | presupuesto                          | Guardias de presupuesto                 |
| `omni-settings`        | ajustes                              | Configuraciones globales                |
| `omni-proxies`         | apoderados                           | Gestión del grupo de proxy              |
| `omni-cache`           | cache                                | Caché de aviso semántico +              |
| `omni-compression`     | compresión                           | Motores de compresión de contexto       |
| `omni-context-rtk`     | contexto-rtk                         | compresión RTK                          |
| `omni-resilience`      | resiliencia                          | Disyuntores + tiempos de reutilización  |
| `omni-cli-tools`       | herramientas cli                     | herramientas CLI proxy REST             |
| `omni-tunnels`         | túneles                              | Gestión de túneles                      |
| `omni-sync-cloud`      | nube de sincronización               | Sincronización en la nube               |
| `omni-db-backups`      | copias de seguridad de base de datos | Copias de seguridad de bases de datos   |
| `omni-webhooks`        | ganchos web                          | Despachador de eventos de webhook       |
| `omni-mcp`             | mcp                                  | servidor MCP (stdio, SSE, HTTP stream)  |
| `omni-agents-a2a`      | agents-a2a                           | protocolo del agente A2A                |
| `omni-version-manager` | administrador de versiones           | Gestión de versiones y actualizaciones. |
| `omni-inference`       | inferencia                           | Inferencia directa / completaciones     |

### Habilidades CLI (21)

| ID                    | Área                                  | Raíz de comando CLI     |
| :-------------------- | :------------------------------------ | :---------------------- |
| `cli-serve`           | cli-servir                            | `omniroute serve`       |
| `cli-health`          | cli-salud                             | `omniroute health`      |
| `cli-providers`       | proveedores de cli                    | `omniroute providers`   |
| `cli-keys`            | teclas cli                            | `omniroute keys`        |
| `cli-models`          | modelos-cli                           | `omniroute models`      |
| `cli-chat`            | clic-chat                             | `omniroute chat`        |
| `cli-routing`         | enrutamiento cli                      | `omniroute combo`       |
| `cli-resilience`      | resiliencia climática                 | `omniroute resilience`  |
| `cli-compression`     | compresión cli                        | `omniroute compression` |
| `cli-contexts`        | contextos-cli                         | `omniroute contexts`    |
| `cli-cost-usage`      | uso-costo-cli                         | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                               | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                               | `omniroute a2a`         |
| `cli-tunnel`          | túnel-cli                             | `omniroute tunnel`      |
| `cli-backup-sync`     | sincronización-copia de seguridad-cli | `omniroute backup`      |
| `cli-policy-audit`    | auditoría-de-política-cli             | `omniroute policy`      |
| `cli-batches`         | lotes cli                             | `omniroute batches`     |
| `cli-eval`            | evaluación climática                  | `omniroute eval`        |
| `cli-plugins-skills`  | habilidades-plugins-cli               | `omniroute plugin`      |
| `cli-setup`           | configuración cli                     | `omniroute setup`       |
| `cli-skill-collector` | configuración cli                     | `omniroute skills`      |

### Flujo de trabajo de configuración (1)

| ID                 | Área             | Punto de entrada                            |
| :----------------- | :--------------- | :------------------------------------------ |
| `config-codex-cli` | config-codex-cli | Flujo de trabajo de configuración Codex CLI |

---

## Cómo los agentes externos consumen habilidades

### 1. Descubrimiento a través de REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Descubrimiento a través de MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Descubrimiento a través de A2A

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

### 4. Búsqueda directa GitHub raw (no se requiere servidor)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Generador

El generador lee el catálogo seleccionado + la especificación OpenAPI + el registro de la CLI y escribe `skills/{id}/SKILL.md` para cada entrada:

```bash
# Vista previa (ejecución de prueba, sin escritura)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Regeneración completa
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Regenerar ID específicos
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

La respuesta del generador es un `GeneratorReport`:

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

## Recursos relacionados

- [SKILLS.md](./SKILLS.md) — Framework Omni Skills (inyección de herramientas para LLM + marketplace)
- [MCP-SERVER.md](./MCP-SERVER.md) — Catálogo de herramientas MCP (herramientas `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — Protocolo A2A (habilidad `list-capabilities`)
- `src/lib/agentSkills/` — catálogo, generador y analizadores
- `skills/` — archivos SKILL.md generados (45 entradas)
