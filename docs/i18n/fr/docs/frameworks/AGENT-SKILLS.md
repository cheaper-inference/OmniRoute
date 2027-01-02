# OmniRoute Agent Skills Catalog (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENT-SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENT-SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENT-SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENT-SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENT-SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENT-SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENT-SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENT-SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENT-SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENT-SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENT-SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENT-SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENT-SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENT-SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENT-SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENT-SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENT-SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENT-SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENT-SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENT-SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENT-SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENT-SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENT-SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENT-SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENT-SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENT-SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENT-SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENT-SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENT-SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENT-SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENT-SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENT-SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENT-SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENT-SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENT-SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENT-SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENT-SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENT-SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENT-SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENT-SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENT-SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENT-SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENT-SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENT-SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENT-SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENT-SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENT-SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENT-SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENT-SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENT-SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENT-SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENT-SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENT-SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENT-SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENT-SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENT-SKILLS.md)

---

> **Source de vérité :** `src/lib/agentSkills/` (catalogue, générateur, analyseurs) + répertoire `skills/` (fichiers SKILL.md )

Les compétences d'agent sont des fichiers SKILL.md structurés qui enseignent aux agents externes, aux clients MCP et aux orchestrateurs A2A comment utiliser les REST API et CLI de OmniRoute. Contrairement [aux Omni Skills](./SKILLS.md) (qui sont des définitions d'outils LLM exécutées dans OmniRoute), les compétences d'agent sont un _catalogue de documentation_ — démarque statique qui peut être introduite directement dans le contexte de l'agent.

---

## Aperçu

Le catalogue contient** 45 compétences d'agent** (23 flux de travail de configuration REST API + 21 CLI + 1). Chaque compétence possède :

- UN** ID canonique** (`omni-auth`, `cli-serve`, etc.)
- UN**SKILL.md** fichier en `skills/{id}/SKILL.md` avec le frontmatter YAML (`name`, `description`) corps de démarque riche +
- **points de terminaison REST** (compétences API ) ou** sous-commandes CLI** (compétences CLI ) dérivées de la spécification OpenAPI et du registre CLI
- UN**GitHub brut URL** pour la récupération en direct : `https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills/{id}/SKILL.md`

---

## Architecture

```
src/shared/constants/agentSkills.ts    — Liste organisée de 45 entrées (nom/description/catégorie/domaine/icône)
src/lib/agentSkills/
  catalog.ts                           — getCatalog(), getSkillById(), filterCatalog(), computeCoverage()
  generator.ts                         — generateAgentSkills() écrit les fichiers SKILL.md dans skills/{id}/
  openapiParser.ts                     — extrait les endpoints REST depuis docs/openapi.yaml
  cliRegistryParser.ts                 — extrait les sous-commandes CLI depuis bin/cli-registry.ts
  schemas.ts                           — Schémas Zod : AgentSkillSchema, SkillCoverageSchema, etc.
  types.ts                             — Interfaces TypeScript : AgentSkill, SkillCoverage, etc.

skills/{id}/SKILL.md                   — Fichiers markdown générés et organisés (45 au total)

src/app/api/agent-skills/
  route.ts                             — GET /api/agent-skills
  [id]/route.ts                        — GET /api/agent-skills/{id}
  [id]/raw/route.ts                    — GET /api/agent-skills/{id}/raw (text/markdown)
  coverage/route.ts                    — GET /api/agent-skills/coverage
  generate/route.ts                    — POST /api/agent-skills/generate (authentification requise)

open-sse/mcp-server/tools/agentSkillTools.ts  — 3 outils MCP (liste, récupération, couverture)
src/lib/a2a/skills/listCapabilities.ts        — Compétence A2A : list-capabilities
```

---

## Format SKILL.md

```markdown
---
name: omni-providers
description: "Gérer les connexions aux fournisseurs : ajouter, tester, renouveler et supprimer des identifiants."
---

<!-- généré par src/lib/agentSkills/generator.ts ; les modifications manuelles seront écrasées -->

## Vue d’ensemble

...

## Authentification

...

## Endpoints

...

<!-- skill:custom-start -->

## Section personnalisée (conservée lors des régénérations)

...

<!-- skill:custom-end -->
```

Le générateur conserve le contenu situé entre `<!-- skill:custom-start -->` et `<!-- skill:custom-end -->` lors de la régénération. Dix compétences comportent des blocs personnalisés organisés manuellement :

`omni-mcp`, `omni-compression`, `cli-providers`, `cli-eval`, `omni-agents-a2a`, `omni-combos-routing`, `omni-auth`, `omni-resilience`, `omni-inference`, `cli-serve`.

---

## REST API Découverte

| Point de terminaison         | Méthode | Description                                                                | Authentification |
| :--------------------------- | :------ | :------------------------------------------------------------------------- | :--------------- |
| `/api/agent-skills`          | GET     | Catalogue de listes ( `?category=api\|cli\|config&area=<area>` facultatif) | gestion          |
| `/api/agent-skills/{id}`     | GET     | Obtenez des métadonnées de compétence unique                               | gestion          |
| `/api/agent-skills/{id}/raw` | GET     | Récupérer SKILL.md en tant que `text/markdown`                             | gestion          |
| `/api/agent-skills/coverage` | GET     | Statistiques de couverture (combien de fichiers SKILL.md existent)         | gestion          |
| `/api/agent-skills/generate` | POST    | Générateur de déclenchement (dryRun/prune/onlyIds)                         | gestion          |

Lorsque la connexion au tableau de bord est désactivée, les quatre routes GET sont ouvertes et `generate` nécessite toujours une authentification. Lorsque la connexion est activée, ajoutez `-H "Authorization: Bearer YOUR_KEY"` aux exemples `GET /api/agent-skills` de ce guide, avec une clé API ayant la portée `manage`. L'exemple GitHub ne nécessite aucune clé. Envoyez la clé à une autre machine uniquement via HTTPS.

Exemple — listant toutes les compétences API :

```bash
curl "http://localhost:20128/api/agent-skills?category=api"
```

Exemple — récupère un seul SKILL.md:

```bash
curl -H "Accept: text/markdown" "http://localhost:20128/api/agent-skills/omni-providers/raw"
```

---

## Découverte MCP

Trois outils MCP sont enregistrés sous la portée `read:catalog` :

| Outil                             | Description                                                              |
| :-------------------------------- | :----------------------------------------------------------------------- |
| `omniroute_agent_skills_list`     | Répertorier les compétences (filtres `category` / `area` facultatifs)    |
| `omniroute_agent_skills_get`      | Obtenir les métadonnées et le fichier SKILL.md d’une compétence par `id` |
| `omniroute_agent_skills_coverage` | Statistiques de couverture (API/CLI disponibles/total)                   |

Consultez [MCP-SERVER.md](./MCP-SERVER.md) pour la configuration des portées et l’authentification.

---

## Découverte A2A

La compétence A2A `list-capabilities` renvoie le catalogue complet des 45 compétences sous forme d’artefact de tableau Markdown. Les orchestrateurs externes peuvent l’invoquer via :

```json
{
  "jsonrpc": "2.0",
  "id": "1",
  "method": "message/send",
  "params": {
    "skill": "list-capabilities",
    "messages": [{ "role": "user", "content": "Répertorier toutes les fonctionnalités" }]
  }
}
```

Consultez [A2A-SERVER.md](./A2A-SERVER.md) pour les détails du protocole.

---

## Catalogue — 45 Compétence IDs

### Compétences API (23)

| ID                     | Zone                           | Point d'entrée                            |
| :--------------------- | :----------------------------- | :---------------------------------------- |
| `omni-auth`            | authentification               | Gestion des sessions d'authentification + |
| `omni-providers`       | fournisseurs                   | Gestion des connexions fournisseurs       |
| `omni-models`          | modèles                        | Catalogue de modèles et fonctionnalités   |
| `omni-combos-routing`  | combos-routage                 | Stratégies de routage combinées           |
| `omni-api-keys`        | clés API                       | gestion des clés API                      |
| `omni-usage-logs`      | journaux d'utilisation         | Journaux d'utilisation et de coûts        |
| `omni-budget`          | budget                         | Gardes budgétaires                        |
| `omni-settings`        | paramètres                     | Paramètres globaux                        |
| `omni-proxies`         | procurations                   | Gestion du pool proxy                     |
| `omni-cache`           | cache                          | Cache d'invite sémantique +               |
| `omni-compression`     | compression                    | Moteurs de compression de contexte        |
| `omni-context-rtk`     | contexte-rtk                   | compression RTK                           |
| `omni-resilience`      | résilience                     | Disjoncteurs + temps de recharge          |
| `omni-cli-tools`       | outils cli                     | outils CLI proxy REST                     |
| `omni-tunnels`         | tunnels                        | Gestion des tunnels                       |
| `omni-sync-cloud`      | synchronisation-cloud          | Synchronisation dans le cloud             |
| `omni-db-backups`      | sauvegardes de base de données | Sauvegardes de base de données            |
| `omni-webhooks`        | webhooks                       | Répartiteur d'événements Webhook          |
| `omni-mcp`             | MCP                            | serveur MCP (stdio, SSE, flux HTTP )      |
| `omni-agents-a2a`      | agents-a2a                     | protocole d'agent A2A                     |
| `omni-version-manager` | gestionnaire de versions       | Gestion des versions et des mises à jour  |
| `omni-inference`       | inférence                      | Inférence directe / complétions           |

### Compétences CLI (21)

| ID                    | Zone                    | Racine de commande CLI  |
| :-------------------- | :---------------------- | :---------------------- |
| `cli-serve`           | cli-serve               | `omniroute serve`       |
| `cli-health`          | cli-santé               | `omniroute health`      |
| `cli-providers`       | fournisseurs cli        | `omniroute providers`   |
| `cli-keys`            | touches cliquables      | `omniroute keys`        |
| `cli-models`          | modèles cli             | `omniroute models`      |
| `cli-chat`            | clic-chat               | `omniroute chat`        |
| `cli-routing`         | cli-routage             | `omniroute combo`       |
| `cli-resilience`      | cli-résilience          | `omniroute resilience`  |
| `cli-compression`     | compression cli         | `omniroute compression` |
| `cli-contexts`        | contextes cli           | `omniroute contexts`    |
| `cli-cost-usage`      | cli-coût-utilisation    | `omniroute cost`        |
| `cli-mcp`             | cli-mcp                 | `omniroute mcp`         |
| `cli-a2a`             | cli-a2a                 | `omniroute a2a`         |
| `cli-tunnel`          | cli-tunnel              | `omniroute tunnel`      |
| `cli-backup-sync`     | cli-sauvegarde-sync     | `omniroute backup`      |
| `cli-policy-audit`    | audit-politique-cli     | `omniroute policy`      |
| `cli-batches`         | cli-batchs              | `omniroute batches`     |
| `cli-eval`            | cli-évaluation          | `omniroute eval`        |
| `cli-plugins-skills`  | cli-plugins-compétences | `omniroute plugin`      |
| `cli-setup`           | configuration cli       | `omniroute setup`       |
| `cli-skill-collector` | configuration cli       | `omniroute skills`      |

### Flux de travail de configuration (1)

| ID                 | Zone             | Point d'entrée                             |
| :----------------- | :--------------- | :----------------------------------------- |
| `config-codex-cli` | config-codex-cli | flux de travail de configuration Codex CLI |

---

## Comment les agents externes consomment leurs compétences

### 1. Découverte via REST

```bash
# Get the full catalog
curl "https://your-omniroute/api/agent-skills" | jq '.skills[] | {id, name, category}'

# Get SKILL.md for context injection
curl "https://your-omniroute/api/agent-skills/omni-providers/raw" > omni-providers.md
```

### 2. Découverte via MCP

```typescript
// In a Claude Desktop / Cursor MCP client:
const result = await client.callTool("omniroute_agent_skills_list", { category: "api" });
// result.skills → array of AgentSkill with rawUrl for each
```

### 3. Découverte via A2A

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

### 4. Récupération directe GitHub Raw (aucun serveur requis)

```bash
BASE="https://raw.githubusercontent.com/cheaper-inference/OmniRoute/refs/heads/main/skills"
curl "${BASE}/omni-providers/SKILL.md"
```

---

## Générateur

Le générateur lit le catalogue sélectionné, la spécification OpenAPI et le registre CLI, puis écrit `skills/{id}/SKILL.md` pour chaque entrée :

```bash
# Aperçu (simulation, aucune écriture)
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'

# Régénération complète
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"prune":false}'

# Régénérer des identifiants spécifiques
curl -X POST http://localhost:20128/api/agent-skills/generate \
  -H "Authorization: Bearer <admin-key>" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":false,"onlyIds":["omni-providers","cli-serve"]}'
```

La réponse du générateur est un `GeneratorReport` :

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

## Couverture API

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

## Ressources associées

- [SKILLS.md](./SKILLS.md) — Cadre Omni Skills (injection d’outils LLM + place de marché)
- [MCP-SERVER.md](./MCP-SERVER.md) — Catalogue d’outils MCP (outils `omniroute_agent_skills_*`)
- [A2A-SERVER.md](./A2A-SERVER.md) — Protocole A2A (compétence `list-capabilities`)
- `src/lib/agentSkills/` — catalogue, générateur, analyseurs
- `skills/` — fichiers SKILL.md générés (45 entrées)
