# Skills Framework (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/SKILLS.md) · 🇪🇹 [am](../../../am/docs/frameworks/SKILLS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/SKILLS.md) · 🇦🇿 [az](../../../az/docs/frameworks/SKILLS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/SKILLS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/SKILLS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/SKILLS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/SKILLS.md) · 🇩🇰 [da](../../../da/docs/frameworks/SKILLS.md) · 🇩🇪 [de](../../../de/docs/frameworks/SKILLS.md) · 🇬🇷 [el](../../../el/docs/frameworks/SKILLS.md) · 🇪🇸 [es](../../../es/docs/frameworks/SKILLS.md) · 🇪🇪 [et](../../../et/docs/frameworks/SKILLS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/SKILLS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/SKILLS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/SKILLS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/SKILLS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/SKILLS.md) · 🇮🇱 [he](../../../he/docs/frameworks/SKILLS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/SKILLS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/SKILLS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/SKILLS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/SKILLS.md) · 🇮🇩 [id](../../../id/docs/frameworks/SKILLS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/SKILLS.md) · 🇮🇹 [it](../../../it/docs/frameworks/SKILLS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/SKILLS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/SKILLS.md) · 🇰🇭 [km](../../../km/docs/frameworks/SKILLS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/SKILLS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/SKILLS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/SKILLS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/SKILLS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/SKILLS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/SKILLS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/SKILLS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/SKILLS.md) · 🇲🇲 [my](../../../my/docs/frameworks/SKILLS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/SKILLS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/SKILLS.md) · 🇳🇴 [no](../../../no/docs/frameworks/SKILLS.md) · 🇮🇳 [or](../../../or/docs/frameworks/SKILLS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/SKILLS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/SKILLS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/SKILLS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/SKILLS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/SKILLS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/SKILLS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/SKILLS.md) · 🇱🇰 [si](../../../si/docs/frameworks/SKILLS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/SKILLS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/SKILLS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/SKILLS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/SKILLS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/SKILLS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/SKILLS.md) · 🇮🇳 [te](../../../te/docs/frameworks/SKILLS.md) · 🇹🇭 [th](../../../th/docs/frameworks/SKILLS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/SKILLS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/SKILLS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/SKILLS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/SKILLS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/SKILLS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/SKILLS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/SKILLS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/SKILLS.md)

---

> **Source de vérité :** `src/lib/skills/` et `src/app/api/skills/`

OmniRoute expose un cadre de compétences extensible qui permet aux modèles de langage (et aux opérateurs) de composer des capacités réutilisables — à partir des lectures du système de fichiers et des requêtes HTTP jusqu'à l'exécution de code en bac à sable et aux compétences de marché organisées.

Une compétence est une unité de travail versionnée et définie par un schéma. OmniRoute peut injecter des compétences en tant que définitions d'outils dans les requêtes sortantes, intercepter les appels d'outils revenant du modèle, exécuter le gestionnaire de correspondance et, sur les requêtes sans streaming avec la boucle d'outils appartenant au serveur activée, renvoyer le résultat au modèle afin que la conversation puisse continuer (voir [Streaming et boucle d'outils appartenant au serveur](#streaming-and-the-server-owned-tool-loop) ). Le modèle ne voit jamais l'implémentation — uniquement l'interface de l'outil.

---

## Compétences d'agent vs compétences omni

OmniRoute dispose de deux systèmes de compétences distincts mais complémentaires :

| Dimension        | **Compétences omniprésentes** (ce document)                                    | **Compétences des agents**                                                                   |
| :--------------- | :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- |
| But              | injection d'outil LLM exécution en bac à sable +                               | catalogue SKILL.md pour les agents externes à découvrir et à consommer                       |
| Source de vérité | `src/lib/skills/` + marché                                                     | `src/lib/agentSkills/` + `skills/` répertoire                                                |
| Mode d'exécution | Injecté dans les requêtes sortantes, exécuté lors d'événements d'appel d'outil | Catalogue de démarques statiques points de terminaison de découverte + REST/MCP/A2A          |
| Qui l'utilise    | OmniRoute lui-même (routage combiné, appels LLM entrants)                      | Agents externes, clients MCP, orchestrateurs A2A                                             |
| Compter          | Variable (axée sur le marché)                                                  | 45 entrées de catalogue (23 API + 21 CLI + 1 config)                                         |
| Format           | `SkillDefinition` avec schéma d'outil gestionnaire +                           | `SKILL.md` frontmatter corps de démarque +                                                   |
| Découverte       | `/api/skills/*` REST + `omniroute_skills_*` MCP outils                         | `/api/agent-skills/*` REST + `omniroute_agent_skills_*` MCP outils + A2A `list-capabilities` |

**Compétences omniprésentes** sont le moteur d'exécution — ils définissent ce que OmniRoute _peut faire_ lorsqu'un LLM appelle un outil.

**Compétences des agents** sont le catalogue de documentation — API OmniRouteREST CLI, avec des fichiers SKILL.md structurés qui peuvent être introduits directement dans les invites des agents.

Pour le catalogue de compétences d'agent, le générateur, les outils MCP et la compétence A2A, voir [docs/frameworks/AGENT-SKILLS.md](./AGENT-SKILLS.md).

---

## Concepts

### Sources de compétences

Trois sources de compétences cohabitent dans un même registre :

1. **Compétences intégrées** (`src/lib/skills/builtins.ts`) — livré avec OmniRoute. Couvrez les cas courants :
   - `file_read`, `file_write` — espace de travail sandbox par clé API sous `<DATA_DIR>/skills/workspaces/<hashed-key>/`
   - `http_request` — sortant HTTP via `safeOutboundFetch` avec `guard: "public-only"`
   - `web_search` — fournisseur de recherche enfichable avec mise en cache (`executeWebSearch`)
   - `eval_code` — Exécution `node` ou `python` dans un bac à sable Docker
   - `execute_command` — Commande shell Docker-sandbox
2. **SkillsMP** (le marché OmniRoute ) — récupéré sur `https://skillsmp.com/api/v1/skills/search`. Nécessite `skillsmpApiKey` dans les paramètres.
3. **SkillsSH** (catalogue de la communauté `skills.sh` ) — récupéré de `https://skills.sh/api/search`. Aucune authentification nécessaire ; contenu SKILL.md extrait de GitHub raw.

Un seul « fournisseur actif » contrôle à partir duquel le catalogue des installations du tableau de bord (`src/lib/skills/providerSettings.ts`). Basculez-le sous** Paramètres → Mémoire et compétences** . Par défaut : `skillsmp`.

### Identité des compétences

Les compétences sont saisies par `name@version` dans le registre en mémoire (`src/lib/skills/registry.ts`). La version doit être semver (`^\d+\.\d+\.\d+$`). `resolveVersion()` comprend `^`, `~`, `>`, `>=`, `<`, `<=`, `==` et les contraintes de correspondance exacte.

### Mode Compétence

Chaque compétence dispose d'un mode d'exécution qui contrôle le moment où elle est injectée :

| Mode   | Comportement                                                                                           |
| ------ | ------------------------------------------------------------------------------------------------------ |
| `on`   | Toujours injecté comme définition d'outil                                                              |
| `off`  | Jamais injecté, jamais exécutable                                                                      |
| `auto` | Noté par rapport à la demande entrante ; injecté uniquement si score ≥ `AUTO_MIN_SCORE` (par défaut 3) |

`auto` est la valeur par défaut pour les compétences installées sur la place de marché. `enabled=true` et `mode="off"` signifient ensemble "enregistré mais inactif". — basculer `enabled` via la colonne héritée supprime également `mode` afin que les anciens chemins de code restent cohérents (`src/app/api/skills/[id]/route.ts`).

Les compétences sont injectées uniquement dans les requêtes que OmniRoute exécute sans streaming, donc une requête avec `"stream": true` n'en obtient normalement aucune, quel que soit le mode. Voir [Streaming et boucle d'outils appartenant au serveur](#streaming-and-the-server-owned-tool-loop).

### Statut (exécutions)

Les exécutions de compétences sont suivies dans la table `skill_executions` avec les statuts suivants (`src/lib/skills/types.ts`) :

```ts
enum SkillStatus {
  PENDING = "pending",
  RUNNING = "running",
  SUCCESS = "success",
  ERROR = "error",
  TIMEOUT = "timeout",
}
```

### Cache de registre

`SkillRegistry` est un singleton avec un cache TTL de 60 secondes (`registry.ts:14`). `loadFromDatabase()` est idempotent et dédupe les appels simultanés via `pendingLoad`. Toute écriture (`register`/`unregister`/`unregisterById`) invalide le cache. Recherchez les versions via `getSkillVersions(name)` et `resolveVersion(name, constraint)`.

### Injection consciente du fournisseur

`injectSkills()` dans `src/lib/skills/injection.ts` est le point d'entrée qui transforme les compétences enregistrées en définitions d'outils spécifiques au fournisseur :

- **OpenAI** — `{ type: "function", function: { name, description, parameters } }`
- **Anthropic** — `{ name, description, input_schema }`
- **Google (Gemini)** — `{ name, description, parameters }`

Le nom de l'outil est codé en `name@version` afin que le gestionnaire puisse choisir la bonne version lorsque le modèle la rappelle.

### Notation AUTO

Lorsque `mode="auto"`, chaque compétence du candidat est notée par rapport au contexte de la demande (`scoreAutoSkill()` dans `injection.ts`) :

| Signal                                                                           | Points        |
| -------------------------------------------------------------------------------- | ------------- |
| Le nom de la compétence apparaît textuellement dans son contexte                 | +6            |
| Chaque jeton de nom correspond à un jeton de contexte                            | +2            |
| Chaque sous-chaîne de balise correspond au contexte                              | +3            |
| Chaque jeton de description correspond au contexte                               | +1            |
| La raison d'arrière-plan correspond à un jeton de nom                            | 2 + par jeton |
| La raison de l'arrière-plan correspond à une balise                              | 2 + par jeton |
| L'indice du fournisseur dans les balises correspond au fournisseur de la demande | +2 / −2       |

Les meilleures compétences `AUTO_MAX_SKILLS = 5` avec `score >= AUTO_MIN_SCORE = 3` sont injectées. Les égalités sont rompues par `installCount` (desc), puis par nom alphabétique (`injection.ts:225-235`).

### Interception d'appel d'outil

`handleToolCallExecution()` dans `src/lib/skills/interception.ts` est invoqué par le gestionnaire de discussion après que l'amont ait renvoyé une réponse d'appel d'outil :

1. `extractToolCalls()` lit les formes spécifiques au fournisseur (OpenAI `tool_calls` / Responses `function_call`, Anthropic `tool_use`, Gemini `functionCalls`).
2. Les alias d'outils intégrés (par exemple `omniroute_web_search` → `web_search`) sont résolus en premier. Les gestionnaires intégrés fonctionnent en ligne.
3. Tout le reste passe par `skillExecutor.execute(name@version, args, { apiKeyId, sessionId })`.
4. Les résultats sont réintégrés dans la réponse : un tableau `tool_results` sur les achèvements de discussion, des éléments `function_call_output` sur les réponses API et des blocs de texte d'assistant brut sur les messages Anthropic, car Anthropic n'accepte les blocs `tool_result` que dans les messages utilisateur. L'exception est `omniroute_web_search`, qui devient une paire `server_tool_use` + `web_search_tool_result`.

`customSkillExecutionEnabled` dans le contexte d'exécution peut être défini sur `false` pour autoriser uniquement l'interception intégrée (utilisée par les chemins de requête qui désactivent explicitement les gestionnaires définis par l'utilisateur).

### Streaming et boucle d'outils appartenant au serveur

Les compétences et les outils de mémoire intégrés sont injectés uniquement dans les requêtes que OmniRoute exécute sans streaming (`open-sse/handlers/chatCore/memorySkillsInjection.ts`). OmniRoute intercepte les appels d'outils uniquement sur le chemin non-streaming, et un client de streaming exécute lui-même ses outils, donc une requête avec `"stream": true` ne reçoit aucun outil injecté et ne reçoit jamais un outil qu'il n'a pas déclaré. L'exception est un client API de réponses en streaming, ou un client Claude acheminé vers Cursor, qui déclare un outil `web_search` OmniRoute remplace par son propre repli : OmniRoute exécute cette demande sans streaming et relit la réponse finale en tant que SSE (`open-sse/handlers/chatCore.ts`), il suit donc les règles de non-streaming ci-dessous. Un agent de streaming qui a besoin de compétences ou de mémoire peut les appeler via MCP, avec les outils `omniroute_skills_*` (voir [MCP Tools](#mcp-tools) ) et les outils `omniroute_memory_*`.

Sur une requête sans streaming, ce qui se passe après que le modèle appelle une compétence injectée dépend de l'indicateur de fonctionnalité `SERVER_OWNED_TOOL_LOOP_ENABLED` ( [FEATURE_FLAGS.md](../reference/FEATURE_FLAGS.md) ), qui est désactivé par défaut :

- **Signalement désactivé (par défaut).** OmniRoute exécute la compétence et ajoute le résultat à la réponse, comme décrit dans [Tool Call Interception](#tool-call-interception), mais il n'appelle pas à nouveau le modèle, de sorte que le modèle ne voit jamais le résultat. Lors de la fin du chat, la réponse se termine toujours par l'appel de l'outil du modèle (`finish_reason: "tool_calls"`) et transporte la sortie dans `tool_results`. Pour continuer, le client doit renvoyer lui-même le résultat.
- **Activez le drapeau.** Pour les discussions terminées (`/v1/chat/completions`) et les messages Anthropic (`/v1/messages`), OmniRoute renvoie les résultats des compétences au modèle et renvoie la réponse suivante du modèle (`src/lib/skills/serverOwnedToolLoop.ts`). Il effectue au maximum 3 appels de suivi (`MAX_FOLLOW_UPS`) dans un budget de 120 secondes (`LOOP_BUDGET_MS`). La boucle s'arrête plus tôt et la réponse porte les résultats des compétences rassemblés jusqu'à présent, lorsque le modèle appelle également un outil déclaré par le client, lorsque la sortie de l'outil atteint sa taille limite, ou lorsque le nombre de suivis ou le budget de temps est épuisé.

La boucle ne s'exécute que pour ces deux APIs. Il ne s'exécute jamais pour les requêtes de streaming ou pour les réponses API (`/v1/responses`), quoi que dise le drapeau (`open-sse/handlers/chatCore/serverOwnedToolLoopGate.ts`). Son exécution sur les requêtes de streaming est suivie dans [#22478](https://github.com/cheaper-inference/OmniRoute/issues/22478).

---

## Bac à sable Docker

Les chemins de code non intégrés (`eval_code`, `execute_command`) s’exécutent dans Docker via `SandboxRunner` (`src/lib/skills/sandbox.ts`). Chaque conteneur est lancé avec :

```
--rm --network none|bridge --cap-drop ALL
--security-opt no-new-privileges --pids-limit 100
--cpus <cpuLimit/1000> --memory <memoryLimit>m
--tmpfs /tmp:rw,noexec,nosuid,size=64m
--tmpfs /workspace:rw,noexec,nosuid,size=64m
--read-only (lorsque readOnly=true)
```

Valeurs par défaut (`SandboxRunner.DEFAULT_CONFIG`) :

| Champ            | Valeur par défaut | Remarques                                                          |
| ---------------- | ----------------- | ------------------------------------------------------------------ |
| `cpuLimit`       | 100 (= 0,1 CPU)   | Divisé par 1000 avant d’être transmis à `--cpus`                   |
| `memoryLimit`    | 256 MB            | Limite stricte                                                     |
| `timeout`        | 30000 ms          | Arrêt progressif via `SIGTERM` + `docker kill`                     |
| `networkEnabled` | `false`           | Devient `--network none`                                           |
| `readOnly`       | `true`            | FS racine en lecture seule ; `/tmp` et `/workspace` sont des tmpfs |

`SandboxRunner.kill(id)` et `killAll()` sont exposées pour l’arrêt ; les conteneurs en cours d’exécution sont suivis dans `runningContainers: Map<string, ChildProcess>`.

### Variables d’environnement du bac à sable

Configurées via `process.env` dans `src/lib/skills/builtins.ts` :

| Variable d’environnement          | Valeur par défaut | Objectif                                                                                                  |
| --------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------- |
| `SKILLS_MAX_FILE_BYTES`           | `1048576` (1 MB)  | Limite pour `file_read` et `file_write`                                                                   |
| `SKILLS_MAX_HTTP_RESPONSE_BYTES`  | `256000`          | Limite pour le corps de la réponse de `http_request`                                                      |
| `SKILLS_MAX_SANDBOX_OUTPUT_CHARS` | `100000`          | Limite pour stdout/stderr renvoyés à l’appelant                                                           |
| `SKILLS_SANDBOX_TIMEOUT_MS`       | `10000`           | Délai d’expiration par défaut des commandes isolées ; plafonné à 60 s                                     |
| `SKILLS_SANDBOX_NETWORK_ENABLED`  | `false`           | Contrôle principal des sorties réseau. Définissez sur `1` ou `true` pour autoriser l’activation par appel |
| `SKILLS_ALLOWED_SANDBOX_IMAGES`   | (voir ci-dessous) | Liste d’images Docker autorisées, séparées par des virgules                                               |

Images autorisées par défaut : `alpine:3.20`, `node:22-alpine`, `python:3.12-alpine`. Tout ajout via `SKILLS_ALLOWED_SANDBOX_IMAGES` est fusionné avec les valeurs par défaut ; les images inconnues sont rejetées par `normalizeImage()`.

> Remarque : il n’existe aucune variable d’environnement `SKILLS_EXECUTION_TIMEOUT_MS` distincte. Le délai d’expiration du gestionnaire hors bac à sable est codé en dur à 30 s dans `SkillExecutor` (`executor.ts:13`), mais peut être remplacé à l’exécution via `skillExecutor.setTimeout(ms)`.

### Isolation de l’espace de travail

`file_read` et `file_write` résolvent chaque chemin relativement à un espace de travail propre à chaque clé d’API situé dans `<DATA_DIR>/skills/workspaces/<sha256(apiKeyId).slice(0,24)>/`. La traversée de chemins (`..`) et les segments interdits (`.env`, `.git`, `.ssh`, `.omniroute`, `.codex`, `secrets`) sont rejetés avant toute E/S disque.

### Renforcement de la sécurité HTTP

`http_request` (`builtins.ts:257`) :

- Liste des méthodes autorisées : `GET, HEAD, POST, PUT, PATCH, DELETE`
- En-têtes sortants bloqués : `host, connection, content-length, cookie, set-cookie, authorization, proxy-authorization`
- Redirections désactivées (`allowRedirect: false`)
- Acheminement via `safeOutboundFetch` avec `guard: "public-only"` (plages privées et de bouclage bloquées)
- Réponse tronquée à `SKILLS_MAX_HTTP_RESPONSE_BYTES` ; le client reçoit `truncated: true`

---

## Stockage

Le schéma est défini dans deux migrations :

- `src/lib/db/migrations/016_create_skills.sql` — tables de base `skills` et `skill_executions`, avec des index sur `(api_key_id, name)` et `(skill_id, status, created_at)`.
- `src/lib/db/migrations/027_skill_mode_and_metadata.sql` — ajoute `mode`, `source_provider`, `tags` (JSON), `install_count` à `skills`.

`skill_executions.status` est soumis à une contrainte au niveau de la base de données : `CHECK(status IN ('pending', 'running', 'success', 'error', 'timeout'))`.

---

## REST API

Tous les points de terminaison vivent sous `src/app/api/skills/`. Les points de terminaison de gestion (`/api/skills`, `/api/skills/[id]`, `/api/skills/install`) nécessitent** authentification de gestion** via `requireManagementAuth()`. Les flux marketplace/install utilisent le `isAuthenticated()` plus léger (clé de session ou API ).

| Point de terminaison | Méthode | But |
| --------------------------------- | ------ | ------------------------------------------------------------------------ | --- | ------------------------ | -------- | ------------------ |
| `/api/skills` | GET | Répertoriez les compétences enregistrées. Prend en charge `?q=`, `?mode=on                        | off | auto`, `?source=skillsmp | skillssh | local`, pagination |
| `/api/skills/[id]` | PUT | Mettre à jour `enabled` ou `mode` |
| `/api/skills/[id]` | DELETE | Se désinscrire par identifiant |
| `/api/skills/install` | POST | Installer une compétence personnalisée (schéma + du code du gestionnaire) |
| `/api/skills/marketplace` | GET | Rechercher dans le catalogue SkillsMP (renvoie les valeurs par défaut les plus courantes lorsque `q` est vide) |
| `/api/skills/marketplace/install` | POST | Installer une compétence SkillsMP (nécessite le fournisseur actif = `skillsmp`) |
| `/api/skills/skillssh` | GET | Rechercher dans le catalogue skills.sh (`?q=&limit=`, plafonné à 100) |
| `/api/skills/skillssh/install` | POST | Installer une compétence skills.sh (nécessite le fournisseur actif = `skillssh`) |
| `/api/skills/executions` | GET | Historique d'exécution paginé (`?apiKeyId=`) |
| `/api/skills/executions` | POST | Exécuter une compétence enregistrée ad hoc |

Le point de terminaison `POST /api/skills/executions` renvoie HTTP `503` avec `{ error: "Skills execution is disabled..." }` lorsque `settings.skillsEnabled === false` (`executor.ts:42-45`). Les opérateurs peuvent basculer l'interrupteur principal de** Paramètres → AI** .

### Exemple : installer une compétence personnalisée

```bash
curl -X POST http://localhost:20128/api/skills/install \
  -H "Authorization: Bearer $OMNIROUTE_MGMT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "reverse-text",
    "version": "1.0.0",
    "description": "Reverses a string",
    "schema": {
      "input":  { "type": "object", "properties": { "text": { "type": "string" } }, "required": ["text"] },
      "output": { "type": "object", "properties": { "reversed": { "type": "string" } } }
    },
    "handlerCode": "echo-handler",
    "apiKeyId": "your-api-key-id"
  }'
```

La chaîne `handlerCode` est un** recherche du nom du gestionnaire** — n'est pas un code exécutable. L'exécuteur le mappe via `skillExecutor.registerHandler(name, fn)` (`src/lib/skills/executor.ts`). Les installations Marketplace stockent le texte `SKILL.md` dans ce champ à la place : lorsque le modèle appelle un tel outil, OmniRoute renvoie ce texte comme résultat de l'outil, jusqu'à 32 000 caractères et avec une notification lorsqu'il a été tronqué. La source arbitraire fournie par l'utilisateur n'est pas évaluée et aucun code provenant d'un marché n'est exécuté.

---

## Outils MCP

Quatre outils MCP encapsulent l'interface des compétences (`open-sse/mcp-server/tools/skillTools.ts`). Ils sont enregistrés automatiquement au démarrage du serveur MCP.

| Outil                         | Description                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| `omniroute_skills_list`       | Répertorie les compétences, avec filtres facultatifs : `apiKeyId`, `name`, `enabled` |
| `omniroute_skills_enable`     | Active/désactive une compétence via `skillId`                                        |
| `omniroute_skills_execute`    | Exécute une compétence avec une charge utile d'entrée                                |
| `omniroute_skills_executions` | Historique récent des exécutions (50 par défaut, 100 au maximum)                     |

Consultez [MCP-SERVER.md](./MCP-SERVER.md) pour la configuration du transport et l'attribution des portées.

---

## Ajout d'une nouvelle compétence intégrée

1. **Définir le gestionnaire** en `src/lib/skills/builtins.ts`. Signature : `(input, { apiKeyId, sessionId }) => Promise<output>`.
2. **Chemin de code en bac à sable ?** Appelez `sandboxRunner.run(image, command, env, sandboxConfig({...}))`. Utilisez `normalizeImage()` contre la liste verte.
3. **Chemin du système de fichiers ?** Passez toujours par `resolveWorkspacePath(input, context)` avant de toucher le disque.
4. **Appel réseau ?** Utiliser `safeOutboundFetch` avec `guard: "public-only"`; désinfecter les en-têtes via `sanitizeHeaders()`.
5. **Registre** en ajoutant l'entrée à `builtinSkills`.
6. **Alias d’outils intégrés de fil** (facultatif) dans `BUILTIN_TOOL_ALIASES` (`interception.ts:23`) si le modèle en amont émet un nom différent.
7. **Essais** dans `src/lib/skills/__tests__/` (Vitest).

---

## Ajout d'une compétence personnalisée (non intégrée)

1. Enregistrez le gestionnaire au démarrage du processus :
   ```ts
   skillExecutor.registerHandler("my-handler", async (input, ctx) => { ... });
   ```
2. Insérez la compétence via `POST /api/skills/install` (le champ `handlerCode` doit correspondre au nom du gestionnaire enregistré).
3. Basculez `mode` sur `on` ou `auto` via `PUT /api/skills/[id]`.

---

## Conseils opérationnels

- **Interrupteur principal :** `settings.skillsEnabled = false` bloque toute exécution et renvoie une réponse HTTP `503` sur `/api/skills/executions`. Le registre continue à se charger.
- **Verrouillage des sorties réseau :** laissez `SKILLS_SANDBOX_NETWORK_ENABLED` non défini (valeur par défaut) pour une exécution en bac à sable totalement isolée du réseau. La valeur `networkEnabled: true` par appel nécessite toujours l'activation de l'interrupteur principal.
- **Autorisation d'images spécifiques :** définissez `SKILLS_ALLOWED_SANDBOX_IMAGES="myorg/sandbox:1.0,node:22-alpine"` pour étendre la liste d'autorisation.
- **Audit des exécutions :** `/dashboard/skills/executions` et `omniroute_skills_executions` interrogent tous deux `skill_executions`. Les exécutions réussies incluent `durationMs` ; les échecs incluent `errorMessage`.
- **Invalidation du cache :** appelez `skillRegistry.invalidateCache()` après des modifications manuelles de la base de données ; sinon, attendez 60 s.
- **Espace de travail anonyme :** lorsque `apiKeyId` est vide, tous les appels sont hachés vers le même espace de travail `"anonymous"` — le code tenant compte du partage doit toujours transmettre une clé réelle.

---

## Cycle de vie d'exécution (v3.8.16 +)

Le `SkillExecutor` (`src/lib/skills/executor.ts`) est un** singleton** qui gère chaque invocation de compétences. Comprendre son cycle de vie est essentiel pour le débogage des délais d'attente, des tentatives et de l'état d'exécution.

### Le cycle de vie en 5 étapes

```
   execute() called
        │
        ▼
  ┌─────────────┐
  │  PENDING    │  ← queued, not yet started (DB row created)
  └──────┬──────┘
         │ start handler
         ▼
  ┌─────────────┐
  │  RUNNING    │  ← handler invoked with timeout
  └──────┬──────┘
         │
    ┌────┴────┬──────────┬──────────┐
    │         │          │          │
    ▼         ▼          ▼          ▼
  SUCCESS   ERROR     TIMEOUT   (no other path — killed by parent)
    │         │          │
    └────┬────┴──────────┘
         │
         ▼
   DB row updated with status, output, durationMs
```

### Configuration par défaut

| Paramètre | Défaut        | Configurable via               |
| --------- | ------------- | ------------------------------ |
| `timeout` | `30000` (30s) | `skillExecutor.setTimeout(ms)` |

> **Important** : L'exécuteur est un singleton — appelant `setTimeout()` qui affecte globalement tous les invocations ultérieures. Les délais d'expiration par compétence ne sont actuellement pas pris en charge ; si vous avez besoin de délais d'attente différents par compétence, soumettez des processus distincts ou créez l'exécuteur testamentaire.

### Valeurs d'état

De `src/lib/skills/types.ts`:

```ts
enum SkillStatus {
  PENDING = "pending", // Queued, not yet started
  RUNNING = "running", // Handler invoked
  SUCCESS = "success", // Handler returned valid output
  ERROR = "error", // Handler threw an exception
  TIMEOUT = "timeout", // Exceeded the executor's timeout
}
```

> **Note** : Le statut `TIMEOUT` est défini dans l'énumération mais est** pas réellement écrit sur le DB** par l'implémentation actuelle de l'exécuteur, les délais d'attente — apparaissent sous la forme `ERROR` avec le message `"Skill execution timed out"`. L'énumération de statut est réservée pour une utilisation future.

### Inspection des exécutions

```ts
import { skillExecutor } from "omniroute/skills/executor";

// Get a specific execution by ID
const exec = skillExecutor.getExecution("exec-uuid-123");
if (exec) {
  console.log(`${exec.skillName}: ${exec.status} in ${exec.durationMs}ms`);
}

// List recent executions for an API key
const recent = skillExecutor.listExecutions("api-key-id", 50, 0);
for (const e of recent) {
  console.log(`${e.skillName} → ${e.status} (${e.durationMs}ms)`);
}

// Count total executions
const total = skillExecutor.countExecutions("api-key-id");
```

### Comportement de nouvelle tentative

L'exécuteur ne réessaye pas. Sa méthode `execute()` effectue une seule tentative. `maxRetries` est toujours un champ de la configuration des compétences (`SkillConfigSchema` dans `src/lib/skills/schemas.ts`, `3` par défaut), mais l'exécuteur ne le lit pas.

Pour l’instant, les nouvelles tentatives doivent être implémentées dans le gestionnaire de compétences lui-même. Les compétences intégrées sont enregistrées auprès de l'exécuteur testamentaire (par exemple `registerBuiltinSkills(executor)`); quel que soit le gestionnaire que vous enregistrez, il peut encapsuler sa propre boucle de nouvelle tentative :

```ts
// inside a skill handler
async function handler(input, ctx) {
  const maxRetries = 3;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchSomething(input);
    } catch (err) {
      lastError = err as Error;
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, 1000 * attempt));
      }
    }
  }
  throw lastError;
}
```

---

## SkillMode en détail

L’énumération `SkillMode` (`src/lib/skills/types.ts`) détermine **quand et comment** les compétences sont invoquées :

```ts
enum SkillMode {
  AUTO = "auto", // Le LLM décide quand appeler la compétence
  MANUAL = "manual", // Invoquée uniquement à la demande explicite de l’utilisateur
  HYBRID = "hybrid", // Évaluation AUTO + remplacement manuel
}
```

> **Remarque** : Le code source définit `SkillMode` (AUTO/MANUAL/HYBRID), tandis que le champ `Skill.mode` utilise une structure différente (`"on" | "off" | "auto"`). Ils sont liés, mais ne sont pas identiques — `SkillMode` concerne la politique de l’exécuteur, tandis que `Skill.mode` concerne l’activation de chaque compétence.

### Quand utiliser chaque mode

| Mode     | Comportement du LLM                                                                                 | Cas d’utilisation                                                      |
| -------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `AUTO`   | Le LLM peut appeler la compétence lorsqu’il le juge nécessaire                                      | Compétences à usage général (lecture de fichiers, requêtes HTTP)       |
| `MANUAL` | Le LLM ne peut pas appeler la compétence ; seul un appel explicite à l’API `executeSkill` l’invoque | Opérations sensibles (écritures en base de données, paiements)         |
| `HYBRID` | Le LLM peut suggérer la compétence ; l’utilisateur doit confirmer                                   | Compétences ayant des effets de bord, mais qui ne sont pas dangereuses |

### Évaluation AUTO

Lorsque le mode `AUTO` est actif, chaque compétence candidate est évaluée par rapport au contexte de la requête
par `scoreAutoSkill()` dans `src/lib/skills/injection.ts` — un système additif
de points entiers (correspondance du nom de la compétence, chevauchement des jetons du nom/des étiquettes/de la description,
indices liés aux raisons d’arrière-plan, bonus/pénalité liés aux indications du fournisseur). Les
`AUTO_MAX_SKILLS = 5` meilleures compétences ayant un `score >= AUTO_MIN_SCORE = 3` sont injectées comme
outils appelables, les égalités étant départagées par `installCount`, puis par nom. Consultez le tableau complet des points
dans [**Génération du schéma des outils → Évaluation AUTO**](#auto-scoring), plus haut dans ce
document ; il n’existe aucun seuil décimal de type `0.6` ni aucune évaluation dans `registry.ts`.

---

## Catalogue de compétences intégré

OmniRoute est livré avec un ensemble organisé de compétences intégrées (`src/lib/skills/builtins.ts`). Les plus courants :

### Autres catégories intégrées

| Catégorie         | Compétences                                      | Mode   |
| ----------------- | ------------------------------------------------ | ------ |
| Fichier I/O       | `file_read`, `file_write`                        | AUTO   |
| HTTP              | `http_request`                                   | AUTO   |
| Recherche         | `web_search`                                     | AUTO   |
| Exécution de code | `eval_code` ( JavaScript/Python en bac à sable)  | HYBRID |
| Système           | `execute_command` (exécution CLI en bac à sable) | MANUAL |

### Ajout d'une compétence personnalisée

Consultez le [plugin SDK & Skills Integration](./PLUGIN_SDK.md) pour savoir comment ajouter une compétence personnalisée via le système de plugin.

---

## Voir aussi

- [MCP-SERVER.md](./MCP-SERVER.md) — enregistrement des outils MCP et transports
- [A2A-SERVER.md](./A2A-SERVER.md) — cycle de vie des tâches A2A et répartition des compétences
- [USER_GUIDE.md](../guides/USER_GUIDE.md#-skills-system) — introduction destinée aux utilisateurs
- [ARCHITECTURE.md](../architecture/ARCHITECTURE.md) — pipeline de requêtes et cartographie des composants
- Source : `src/lib/skills/`, `src/app/api/skills/`, `open-sse/mcp-server/tools/skillTools.ts`
- Tests : `src/lib/skills/__tests__/integration.test.ts`
