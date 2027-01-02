# CLI Integrations (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇹 [pt](../../../pt/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Pour le manifeste exécutable partagé, les environnements enfants restreints et la configuration persistante Gemini, consultez [les contrats de lancement CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute fournit une famille de commandes `setup-*` qui configurent un CLI de codage (Codex, Claude Code, OpenCode, Cline, …) pour utiliser OmniRoute comme backend — afin que l'outil communique avec** un** le point de terminaison et OmniRoute sont acheminés vers le bon fournisseur avec repli automatique. Les commandes de configuration utilisent votre contexte OmniRoute local ou distant actif et configurent l'outil sur** ton** machine. Les recettes basées sur le catalogue récupèrent les modèles du serveur ; les recettes à modèle unique acceptent `--model` ou demandent un modèle ID. La clé API est référencée par une variable d'environnement partout où l'outil la prend en charge. Les commandes qui conservent un fichier d'environnement local d'outil sont indiquées ci-dessous.

Le catalogue et les commandes d'automatisation couvrent différents ensembles d'outils :

| Surface                        | Compter | Ce que cela signifie                                                                                                       |
| ------------------------------ | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| Catalogue d'outils             | 39      | Outils et agents de codage documentés, y compris les intégrations manuelles et IDE                                         |
| `omniroute run <target>`       | 8       | Lancez des adaptateurs qui fournissent le point de terminaison, les informations d'identification et le modèle de la cible |
| `omniroute configure <target>` | 12      | Recettes de configuration interactives soutenues par les commandes `setup-*`                                               |
| commandes `setup-*`            | 16      | Commandes de configuration enregistrées, y compris la configuration de l'éditeur guided/manual                             |

Les décomptes reflètent le [manifeste de l’outil](../../config/cli-tools-manifest.json) et [le registre des commandes](../../bin/cli/commands/registry.mjs) du 17/11/2026. Une entrée de catalogue n’implique pas un adaptateur de lancement. Consultez le [catalogue d'outils CLI](../reference/CLI-TOOLS.md) pour l'inventaire complet.

Il existe également un lanceur générique — `omniroute run <target>` — qui génère `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` ou `omp` avec le bon environnement injecté, sans écrire aucune configuration. Les cibles et leurs alias proviennent du manifeste canonique `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`), et `omniroute completion` propose les mêmes mots cibles dérivés du manifeste. `omniroute launch <tool>` démarre un outil de codage pris en charge avec un jeton de session par lancement et une liste de modèles construite à partir des fournisseurs que vous avez connectés, et démarre automatiquement une passerelle locale lorsqu'aucune n'est exécutée (voir [LAUNCH.md](./LAUNCH.md) ). Les anciens lanceurs par outil — `omniroute launch` sans nom d'outil (Claude Code) et `omniroute launch-codex` (Codex) — restent disponibles.

L'intégration du fournisseur est disponible à partir du même contexte local/remote. Les commandes API-first ci-dessous maintiennent l'authentification de gestion séparée des informations d'identification du fournisseur et n'impriment jamais d'informations d'identification dans une sortie structurée :

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Pour les scripts, préférez `--credential-stdin` ou `--credential-env`; `--credential` est conservé pour une utilisation locale contrôlée. `providers remove` nécessite `--yes` sur un terminal non interactif, et les cinq commandes respectent le contexte actif ou les options globales `--base-url`/`--api-key`.

Les sélecteurs de fournisseurs rejettent les préfixes, noms ou noms de fournisseurs ID ambigus ; utilisez une connexion complète ID lorsque plusieurs connexions correspondent. Les commandes de création et de modification relisent la connexion enregistrée et la suppression vérifie qu'elle n'est plus lisible. Une importation ignore une paire provider/name existante. Les entrées importées ne peuvent pas remplacer le point de terminaison de gestion, le contexte ou les informations d'identification de gestion fournies au CLI.

Pour la configuration de base unique et écrite à la main des deux intégrations les plus riches, consultez les analyses approfondies par outil :

- [configuration Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [configuration Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Le mode distant](./REMOTE-MODE.md) — pilote un OmniRoute distant (VPS / Tailnet) depuis votre ordinateur portable
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — l'extension OmniCopilot ; il peut également exécuter ces commandes `setup-*` pour vous depuis l'éditeur

---

## Tableau maître

Chaque commandement honore le** contexte actif** (défini avec `omniroute connect`, voir [Remote Mode](./REMOTE-MODE.md) ) ou des indicateurs `--remote <url> --api-key <key>` explicites. "Local vs distant" ci-dessous signifie : sans indicateurs, il cible `http://localhost:20128`; avec `--remote` (ou un contexte distant actif), il configure ce serveur comme backend et écrit la configuration localement. Les recettes basées sur un catalogue récupèrent également des modèles à partir de ce serveur.

| Commande                   | Outil                            | Ce qu'il écrit                                                                                                                                                                                   | Indicateurs clés                                                                                                                           | Local ou distant |
| -------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                 | `~/.codex/<name>.config.toml` — un profil par modèle de texte compatible (`codex --profile <name>`)                                                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Les deux         |
| `omniroute setup-claude`   | Claude Code                      | `~/.claude/profiles/<name>/settings.json` — un profil par modèle correspondant (`CLAUDE_CONFIG_DIR`)                                                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Les deux         |
| `omniroute setup-opencode` | OpenCode (compatible openai)     | `~/.config/opencode/opencode.json` — `omniroute` fournisseur avec chaque modèle de catalogue (`opencode -m omniroute/<model>`)                                                                   | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Les deux         |
| `omniroute setup-cline`    | Cline                            | `~/.cline/data/{globalState,secrets}.json` (mode CLI ) + imprime les paramètres d'extension de code VS                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Les deux         |
| `omniroute setup-kilo`     | Code kilo                        | `~/.local/share/kilo/auth.json` (CLI) + fusionne `kilocode.*` dans VS Code `settings.json` s'il est présent                                                                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Les deux         |
| `omniroute setup-continue` | Continuer / `cn` CLI             | modèles `~/.continue/config.yaml` — `provider: openai`, clé via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                                               | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Les deux         |
| `omniroute setup-cursor`   | Cursor                           | Rien — n'imprime les étapes dans l'application (la configuration Cursor est opaque SQLite)                                                                                                       | `--remote` `--api-key` `--only` `--port`                                                                                                   | Les deux         |
| `omniroute setup-roo`      | Code Roo                         | `~/.omniroute/roo-settings.json` (import doc) + définit `roo-cline.autoImportSettingsPath` si un code VS `settings.json` existe                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Les deux         |
| `omniroute setup-crush`    | Crush                            | `~/.config/crush/crush.json` — `openai-compat` fournisseur, clé via `$OMNIROUTE_API_KEY`                                                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Les deux         |
| `omniroute setup-zed`      | Zed                              | Fournisseur `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modèles compatibles avec les outils ≤ 25), clé via `$OMNIROUTE_API_KEY`                                               | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Les deux         |
| `omniroute setup-goose`    | Oie                              | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + imprime la recette env                                                                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Les deux         |
| `omniroute setup-aider`    | Aide                             | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + imprime la recette env                                                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Les deux         |
| `omniroute setup-qwen`     | Code Qwen                        | `~/.qwen/settings.json` — V4 tableau `modelProviders.openai` + `OMNIROUTE_API_KEY` dans `~/.qwen/.env`                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Les deux         |
| `omniroute setup-gemini`   | Gemini CLI ( API Gemini natif)   | sélection et modèle d'authentification `~/.gemini/settings.json` — ; Clé `~/.gemini/.env` —, racine du serveur et environnement Gemini                                                           | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Les deux         |
| `omniroute setup-5dive`    | 5dive (flotte d'agents)          | Rien sous `$HOME` — écrit un 5dive** profil d'authentification** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root uniquement, s'exécute sur l'hôte de la flotte         | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Les deux         |
| `omniroute setup-whycodes` | WhyCodes                         | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); le chemin est `$WHYCODES_HOME/config.toml` ou `~/.whycodes/config.toml`                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Les deux         |
| `omniroute setup-omp`      | Oh mon Pi (`omp`)                | `~/.omp/agent/models.yml` (`providers.omniroute`, clé via env-var NAME) + facultatif `modelRoles` fusionner dans `~/.omp/agent/config.yml`                                                       | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Les deux         |
| `omniroute run <target>`   | Lancement du runtime (générique) | Rien — n'engendre `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` avec le bon environnement et les bons arguments ; Qwen et Gemini utilisent une maison isolée temporaire | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Les deux         |
| `omniroute launch`         | Claude Code                      | Rien — ne génère `claude` avec `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injecté                                                                                                               | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Les deux         |
| `omniroute launch <tool>`  | Tout outil pouvant être lancé    | Rien dans votre propre configuration : configuration par lancement dans un répertoire temporaire privé, un jeton de session                                                                      | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Les deux         |
| `omniroute launch-codex`   | OpenAI Codex CLI                 | Rien — ne génère `codex` avec le fournisseur `omniroute` injecté via les drapeaux `-c`                                                                                                           | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Les deux         |

Notes sur les indicateurs (vérifiés dans la source de commande) :

- `--remote <url>` — utilise un OmniRoute distant (remplace `--port` et le contexte actif). `--api-key <key>` fournit les informations d'identification pour ce serveur (par défaut, la variable d'environnement `OMNIROUTE_API_KEY` ou le jeton du contexte actif).
- `--only <patterns>` — sous-chaînes séparées par des virgules ; ne conservez que le modèle IDs qui correspond (par exemple `--only glm,kimi`). Disponible sur `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — imprime exactement ce qui serait écrit sans toucher au système de fichiers. Disponible sur chaque commande `setup-*`** sauf** `setup-cursor` (qui n'écrit jamais de fichier).
- `--model <id>` — requis (ou sélectionné de manière interactive) pour les outils qui n'ont pas de découverte automatique de modèle : Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Ces outils acceptent également `--yes` pour les exécutions non interactives (ce qui nécessite alors `--model`). `setup-opencode` prend `--model` pour définir le modèle de niveau supérieur par défaut. `setup-omp` a une découverte automatique de modèle, donc aucun indicateur n'est requis : `--model` épingle le rôle `default` et `--role <name>=<id[:thinking]>` (répétable, ou `--roles-all`) fusionne les épingles par rôle dans `modelRoles`; Les valeurs `@alias` sont citées dans le YAML écrit.
- `--model <id>` sur `omniroute run` suit le câblage par cible du manifeste (`bin/cli/cli-manifest.mjs`) :** aider** reçoit `--model openai/<id>`, et** code ouvert** et** omp** recevoir `--model omniroute/<id>` (le préfixe est ajouté uniquement lorsque l'identifiant ne le porte pas déjà) ;** qwen** et** Gémeaux** recevez l'identifiant textuellement ;** Claude** l'obtient via `ANTHROPIC_MODEL`,** oie** via `GOOSE_MODEL`,** pourquoicodes** via `-P omniroute -m <id>`, et** manuscrit** via les arguments `-c model_providers.omniroute.*`.**Qwen est la seule cible d'exécution qui nécessite fortement `--model`** — `omniroute run qwen` sans cela quitte `2` avec une erreur explicite.
- `--port <port>` — port OmniRoute local ( `20128` par défaut, ignoré lorsque `--remote` est défini). Présent sur tous `setup-*` et les deux lanceurs.
- Codes de sortie `omniroute run` : le propre code de sortie de l'enfant CLI est propagé textuellement ; Arguments invalides `2` = (cible non prise en charge, `--model` requis manquant, garde de conteneur) ; `127` = le binaire cible n'est pas dans `PATH`; `130`/`143`/`129` lorsque le lancement est terminé par `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = autre échec de lancement du runtime.
- Les deux lanceurs (`launch`, `launch-codex`) acceptent `--profile <name>` pour sélectionner un profil écrit par `setup-claude` / `setup-codex`, ainsi que des arguments pass-through pour le binaire `claude` / `codex` sous-jacent.

Le sélecteur interactif est également partagé par les recettes de configuration :

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` délègue actuellement aux recettes testées `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` et `omp`. Les entrées de catalogue IDE uniquement, MITM et guide uniquement restent des flux `setup-*` /manual explicites et ne sont pas présentées comme des cibles pouvant être lancées.

> `setup-opencode` est le** léger compatible openai** intégration OpenCode. Il existe également une intégration de plugin plus riche — `omniroute setup opencode` — qui installe `@omniroute/opencode-plugin`. Ce sont des commandes différentes ; le tableau ci-dessus documente `setup-opencode`.
>
> Le plugin est disponible en deux packages, un par OpenCode major, car les deux chargeurs attendent des points d'entrée différents : `@omniroute/opencode-plugin` pour OpenCode v1 et `@omniroute/opencode-plugin-v2` pour OpenCode v2. Le package v2 est nouveau (`0.1.0`) et suit un contrat hôte qui est toujours en mouvement, il lit donc la forme des graines OpenCode dans le brouillon du catalogue plutôt que d'en assumer une. Installez-le en ajoutant une entrée `plugins` à `opencode.json`; `omniroute setup opencode` installe toujours le package v1. Les options et l'ordre de recherche des informations d'identification se trouvent dans le package README.

---

## OpenCode 2.x : paramètres de compatibilité des modèles

OpenCode 2.x (vérifié sur 2.4.5) lit un bloc `compatibility` optionnel sur chaque modèle. Il indique OpenCode les bizarreries du API derrière ce modèle. `setup-opencode` n'en écrit aucun. Le bloc existe uniquement dans la carte `providers` 2.x. L'entrée `provider` écrite par `setup-opencode` n'a pas de champ `compatibility` sur ses modèles, ajoutez donc un deuxième fournisseur sous un nouvel identifiant, tel que `omniroute-compat`.

| Paramètre                             | Réglez-le pour                                                                               | Qu'est-ce que OmniRoute en fait                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `reasoningField: "reasoning_content"` | Modèles de réflexion qui nécessitent le renvoi de leur raisonnement, tels que DeepSeek, Kimi | OpenCode envoie le champ de raisonnement sur chaque message d'assistant précédent. Cela active également `requireReasoning`, que OpenCode active déjà pour les identifiants de modèle DeepSeek. OmniRoute conserve `reasoning_content` lors des appels d'outils antérieurs pour les fournisseurs qui en ont besoin.                                                                              |
| `supportsPromptCacheKey: true`        | Modèles dont l'amont accepte `prompt_cache_key`                                              | OpenCode envoie ensuite un `prompt_cache_key` stable. OmniRoute conserve une clé envoyée par le client au lieu de créer la sienne, l'utilise comme clé d'affinité lorsqu'un combo commande des cibles pour les accès au cache et la conserve dans le corps au format OpenAI. Il laisse tomber la clé pour NVIDIA NIM. Laissez-le désactivé lorsque l'amont rejette les champs de corps inconnus. |

`cacheFormat` n'a aucun effet sur les modèles Claude servis par OmniRoute en mode par défaut. OmniRoute place ses propres points d'arrêt de cache sur les requêtes Claude et supprime les marqueurs `cache_control` ajoutés par OpenCode, car sur les cibles au format Claude, il conserve les marqueurs client uniquement pour Claude Code (et pour les marqueurs explicites sur les cibles DigitalOcean ). Les cibles qui acceptent les marqueurs au format OpenAI, tels que les modèles Bedrock et OpenRouter `anthropic/*`, conservent les marqueurs de chaque client.

```json
{
  "providers": {
    "omniroute-compat": {
      "name": "OmniRoute",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": {
        "<deepseek or kimi model id>": {
          "compatibility": { "reasoningField": "reasoning_content" }
        },
        "<model id whose upstream accepts prompt_cache_key>": {
          "compatibility": { "supportsPromptCacheKey": true }
        }
      }
    }
  }
}
```

Utilisez les identifiants de modèle de `/v1/models`. Sélectionnez-en un avec `opencode -m omniroute-compat/<model id>`. Voir [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) pour savoir comment OmniRoute restaure le raisonnement abandonné par un client.

---

## OpenCode 2.x : modèles Gemini et fournisseur `google`

OmniRoute sert le Gemini à générer API sous `/v1beta/models/<model>:generateContent` et `:streamGenerateContent`. Il n'a pas de route `/v1beta/interactions` : une requête y répond `404` avec le code `unknown_route`.

Dans OpenCode 2.x, le fournisseur `google` peut utiliser l'un ou l'autre de ces deux APIs. OpenCode en choisit un dans son catalogue de modèles, et un `baseURL` que vous définissez ne modifie pas ce choix. Pour un modèle que le catalogue marque pour les interactions API, un fournisseur `google` avec `settings.baseURL` défini sur OmniRoute appelle la route manquante et échoue avec `404`.

Pour utiliser un tel modèle, ne définissez pas le `baseURL` du fournisseur `google`. Ajoutez plutôt un fournisseur compatible OpenAI, sous la même forme que `omniroute-compat` dans la section ci-dessus : package `@opencode/ai/providers/openai-compatible` et `baseURL` `http://localhost:20128/v1`. Utilisez un identifiant de modèle de `/v1/models` et sélectionnez-le avec `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` écrit déjà un fournisseur compatible OpenAI, il n'a donc pas ce problème.

---

## Utilisation locale

Avec OmniRoute exécuté sur `localhost:20128`, exécutez simplement la commande setup de votre outil. Le catalogue est récupéré sur le serveur local.

```bash
# Codex: write a profile per matched model into ~/.codex/
omniroute setup-codex
codex --profile glm52            # use a generated profile

# Claude Code: write per-model profiles, then launch one
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: write the openai-compatible provider with all catalog models
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenced via {env:OMNIROUTE_API_KEY}, never on disk
opencode -m omniroute/glm/glm-5.2 "..."

# Oh My Pi: write providers.omniroute into ~/.omp/agent/models.yml (+ optional role pins)
omniroute setup-omp --model glm/glm-5.2
omp -p "..."                   # key read from $OMNIROUTE_API_KEY, never on disk
# omp's /model picker mirrors /v1/models one-to-one (combos, image and free-tier
# catalogs included) — narrow with `omp models find <pattern>` or pin roles.

# Tools without auto-discovery need an explicit model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Preview without writing anything:
omniroute setup-continue --dry-run
```

Lancez sans écrire aucune configuration (env-injection uniquement) :

```bash
omniroute launch                 # Claude Code → local OmniRoute
omniroute launch-codex           # Codex CLI → local OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute run omp --model glm/glm-5.2 -- -p "reply OK"

# Explicit command path: pass through whatever comes after --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Utilisation à distance

Pointez n'importe quelle commande de configuration vers un OmniRoute distant avec `--remote` + `--api-key`. Le catalogue est récupéré depuis la télécommande ; la configuration est écrite sur votre machine locale.

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key sk-xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key sk-xxx
```

Au lieu de passer `--remote`/`--api-key` à chaque fois, connectez-vous une fois et laissez le** contexte actif** fournissez-les automatiquement :

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Voir [Mode distant](./REMOTE-MODE.md) pour les contextes, les étendues et la gestion des jetons.

---

## 5 flottes d'agents de plongée

[5dive](https://5dive.ai) gère une flotte d'agents de codage de longue durée, chacun étant une unité systemd sous son propre utilisateur Unix. Ce n'est pas un CLI de codage lui-même, donc `omniroute run` n'a rien à lancer — `5dive` est un** configuration uniquement** cible.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Les deux formulaires écrivent un 5dive** profil d'authentification** , et chaque siège `claude` lié à ce profil parle ensuite à OmniRoute. Trois choses sont spécifiques à cette cible :

- **Il s'exécute sur l'hôte de la flotte, en tant que root.** Les verbes de 5dive agissent sur les unités systemd locales et sur un répertoire d'état appartenant à la racine ; il n'y a pas de mode à distance. La recette est réexécutée via `sudo` lorsqu'elle n'est pas déjà root (`--no-sudo` désactive cela et imprime la commande à la place).
- **Le point de terminaison doit être `https://` sauf s'il s'agit d'un bouclage.** La clé API de l'agent utilise ce URL à chaque demande, et 5dive refuse un point de terminaison en texte brut hors boîte. Une adresse LAN privée ne fait pas exception.
- **La goupille de modèle de chaque siège surpasse le profil.** Le profil porte `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, mais un siège toujours épinglé sur un identifiant de modèle d'origine échoue son premier tour avec _"Il y a un problème avec le modèle sélectionné"_. Passez `--agent <name>` (répétable) pour épingler également les sièges ; la recette imprime la commande lorsque vous ne le faites pas.

La clé API est remise à 5dive** entrée standard** (`--api-key=-`), donc il n'apparaît jamais dans la sortie `ps`.

Pointer le profil vers un OmniRoute** combo** plutôt qu'un modèle unique, c'est ce qui permet le basculement du fournisseur de flotte : lorsque le point de terminaison principal est tombé en panne au milieu de l'exécution enregistrée sur [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), l'agent a terminé ses étapes restantes lors du repli et n'a jamais fait surface de panne.

---

## Qoder CLI en tant que fournisseur personnalisé (à la main)

Qoder CLI (`qodercli`) peut envoyer ses requêtes à un point de terminaison compatible OpenAI que vous déclarez en tant que fournisseur personnalisé. Il n'y a pas de commande `setup-*` ni de carte de tableau de bord, vous modifiez donc le fichier de paramètres vous-même. Cette section concerne Qoder CLI en tant que client de OmniRoute. Le fournisseur Qoder appelé par OmniRoute est décrit dans le [Guide des fournisseurs](../getting-started/PROVIDERS-GUIDE.md).

Ajoutez le fournisseur à `~/.qoder/settings.json` et conservez les clés déjà présentes :

```json
{
  "providers": {
    "omniroute": {
      "protocol": "openai",
      "authType": "bearer",
      "baseUrl": "http://localhost:20128/v1",
      "apiKey": "$OMNIROUTE_API_KEY",
      "model": "<OmniRoute model id>",
      "models": [{ "model": "<OmniRoute model id>", "contextWindow": 200000 }]
    }
  }
}
```

Exportez ensuite la clé et choisissez le modèle avec `-m <provider id>/<model id>`. Ajoutez `-p` pour une exécution unique :

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Utilisez le formulaire OpenAI avec `/v1`, comme ci-dessus. Qoder ajoute `/chat/completions` au chemin de `baseUrl`. La valeur doit être un HTTP(S) URL sans informations d'identification, requête ou fragment.
- **Clé.** `apiKey` est requis et le client recommande une référence d'environnement telle que `$OMNIROUTE_API_KEY` afin que la clé reste en dehors du fichier. Envoyez-le en tant que jeton au porteur (`authType: "bearer"`, la valeur par défaut).
- **Identifiant du fournisseur et clé de modèle.** L'identifiant (`omniroute` ci-dessus) commence par une lettre ou un chiffre et ne contient que des lettres, des chiffres, un point, un trait de soulignement et un tiret. `qoder` et `qwen-subscription` sont réservés. Qoder divise la valeur `-m` au premier `/`: la partie gauche sélectionne le fournisseur et la partie droite est l'identifiant du modèle, donc `-m omniroute/glm/glm-5.2` sélectionne le modèle `glm/glm-5.2`.
- **Fenêtre contextuelle.** Un modèle sans entrée `models` obtient les valeurs par défaut conservatrices du client. Répertoriez chaque modèle que vous utilisez et définissez `contextWindow` sur son `context_length` à partir de `GET /v1/models`.
- **Exigence de compte.** Qoder permet à un modèle de fournisseur personnalisé de s'exécuter uniquement pour un compte connecté doté du commutateur de fonctionnalité `allow_byok` au niveau 2 ou supérieur. Les autres comptes et comptes de service sont refusés avant qu'une demande parvienne à OmniRoute. Les fournisseurs personnalisés sont également désactivés dans les exécutions `--bare`. Ceci est lu à partir de la source client et n'est pas testé avec un compte réel.

---

## Conventions de base URL (quels outils veulent `/v1`)

OmniRoute expose la surface OpenAI à `/v1`, la surface Anthropic à la racine et une surface Gemini native à `/v1beta`. Chaque intégration est câblée à la forme attendue par son outil (vérifiée dans la source de commande) :

| Intégration                                                                | Base URL écrite | `/v1`?                                      |
| -------------------------------------------------------------------------- | --------------- | ------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | racine          | Non — Cline ajoute `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | racine          | Non, — Goose ajoute le chemin               |
| `setup-aider` (`OPENAI_API_BASE`)                                          | racine          | Non — LiteLLM ajoute `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | avec `/v1`      | Oui                                         |
| Crush, fournisseur `anthropic` fait main (`base_url`)                      | racine          | Pas — Crush ajoute `/v1/messages`           |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | avec `/v1`      | Oui                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | racine          | Pas — Claude Le code ajoute `/v1/messages`  |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | avec `/v1`      | Oui                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | avec `/v1`      | Oui                                         |
| `setup-omp` (`providers.omniroute.baseUrl` dans `~/.omp/agent/models.yml`) | avec `/v1`      | Oui                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | racine          | Non — le SDK ajoute `/v1beta/models/…`      |
| `setup-5dive` (`ANTHROPIC_BASE_URL` dans le profil d'authentification)     | racine          | Pas — Claude Le code ajoute `/v1/messages`  |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | avec `/v1`      | Oui — WhyCodes publie `/chat/completions`   |

Remarque Crush : un fournisseur Crush de type `anthropic` (ou `messages`) ne supprime pas `/v1` de son `base_url`, donc un URL de base qui se termine par `/v1` fait que Crush publie `/v1/v1/messages`. OmniRoute sert également ce chemin doublé (il est réécrit en `/v1/messages`), mais la racine URL est la forme propre. Le fournisseur `openai-compat` écrit par `setup-crush` est d'un type différent et conserve `/v1`.

---

## Format de messages Anthropic pour les fournisseurs personnalisés

Cline, jcode et OpenCode peuvent également communiquer avec OmniRoute au format Anthropic Messages. Aucune commande `setup-*` n'écrit ce formulaire, vous le définissez donc à la main. Deux règles les couvrent toutes :

- **La base URL doit se terminer par `/v1`.** Ces clients ajoutent `/messages` à la base URL et OmniRoute ne sert que `/v1/messages`. Il n'a pas de route ou de réécriture `/messages` nue, donc `http://localhost:20128` sans `/v1` ne fonctionne pas.
- **Envoyer la clé OmniRoute en tant que `x-api-key`** avec l'en-tête `anthropic-version`. Les trois clients envoient les deux. `Authorization: Bearer` est également accepté.

| Client           | Où le placer                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` du fournisseur `anthropic` (voir ci-dessous)           |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, mode clé API (une connexion OAuth l'ignore) |
| OpenCode 2.4.5   | `options.baseURL` d'un fournisseur qui utilise `@ai-sdk/anthropic` (voir ci-dessous)        |

**Cline.** `cline auth` rejette `--baseurl` pour le fournisseur `anthropic`, écrivez donc le URL de base dans le fichier `settings/providers.json` du répertoire de données Cline. Conservez tous les autres fournisseurs déjà présents dans le fichier :

```json
{
  "version": 1,
  "providers": {
    "anthropic": {
      "settings": {
        "provider": "anthropic",
        "apiKey": "<your OmniRoute key>",
        "baseUrl": "http://localhost:20128/v1",
        "model": "<OmniRoute model id or combo>"
      },
      "updatedAt": "2026-01-01T00:00:00.000Z",
      "tokenSource": "manual"
    }
  }
}
```

Pour Cline le chemin compatible OpenAI écrit par `setup-cline` reste la valeur par défaut. Utilisez le formulaire ci-dessus uniquement lorsque vous souhaitez le format Messages.

**jcode.** En mode clé API, jcode publie sur `$ANTHROPIC_BASE_URL/messages` avec `x-api-key` et `anthropic-version`. Définissez la clé comme jcode l'attend pour une clé Anthropic API (la variable `ANTHROPIC_API_KEY` ) et placez-y la clé OmniRoute. Si `ANTHROPIC_AUTH_TOKEN` est défini, jcode utilise cette valeur à la place et l'envoie sous la forme `Authorization: Bearer`.

**OpenCode.** Ajoutez un deuxième fournisseur à côté de celui écrit par `setup-opencode`. Conservez la référence `{env:OMNIROUTE_API_KEY}` pour que la clé reste en dehors du fichier :

```json
{
  "provider": {
    "omniroute-anthropic": {
      "npm": "@ai-sdk/anthropic",
      "name": "OmniRoute (Anthropic format)",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": { "<OmniRoute model id or combo>": { "name": "<OmniRoute model id or combo>" } }
    }
  }
}
```

OpenCode supprime un `/` final de la base URL et ajoute `/messages`. Cela n'ajoute aucun `/v1`, alors écrivez-le vous-même. Sélectionnez le modèle avec `opencode -m omniroute-anthropic/<model>`.

---

## Garder les dépôts natifs à jour : `--include=optional`

Lorsque vous mettez à jour avec `omniroute update` (après confirmation, ou avec `--apply`), OmniRoute exécute l'installation avec `--include=optional` intégré :

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

C'est** pas** un indicateur que vous transmettez à `omniroute update` — est toujours appliqué par le programme de mise à jour. Il garantit que le `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, la pile LLMLingua SLM ) survive à la mise à jour même si votre configuration npm a défini `omit=optional`, ce qui autrement supprimerait silencieusement le pilote SQLite natif et la liaison du trousseau de clés du système d'exploitation. Pour prévisualiser la commande exacte sans l'appliquer :

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Autres indicateurs `omniroute update` (vérifiés dans la source) : `--check` (quitter 1 si obsolète), `--apply` (installer sans invite), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (voir ci-dessous).

### Récupération après un échec de mise à jour : `--rollback-on-failure`

`omniroute update --rollback-on-failure` (désactivé par défaut) installe exactement la nouvelle version et, si elle ne peut pas être prouvée saine, remet la version précédente et ses données. Le bouton de mise à jour du tableau de bord fait la même chose lorsque l'indicateur de fonctionnalité `MANAGED_UPDATE_ROLLBACK_ENABLED` est activé (voir [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Avec l'option ou le drapeau désactivé, `omniroute update` et le tableau de bord se comportent exactement comme avant.

**Soutenu:** un npm install global sur Linux, exécuté en tant que service géré par la CLI (`omniroute serve --daemon`, le fichier pid sous `DATA_DIR/server/`).** Non pris en charge** (la mise à jour conserve le flux d'aujourd'hui, avec un message expliquant pourquoi) : Docker, Electron, Windows, installations à partir des sources, le superviseur de premier plan (`omniroute serve` sans `--daemon`) et services exécutés par systemd ou pm2. Un hôte pris en charge est refusé avant que quoi que ce soit ne change lorsqu'une autre mise à jour gérée est en cours d'exécution ou lorsque le disque ne peut pas contenir l'instantané.

Ce qu'il fait, dans l'ordre :

1. Pré-vol : vérifie la coupe ci-dessus, la version installée, l'environnement de service (répertoire de données, port, pas TLS) et l'espace disque libre.
2. Démarre un coordinateur détaché qui s'exécute à partir d'une copie en dehors de l'arborescence des packages, car `npm install -g` remplace cette arborescence. Il prend un verrou exclusif et enregistre son état dans `DATA_DIR/managed-update/<operation id>/state.json`.
3. Arrête le service, puis copie `DATA_DIR` (sans `managed-update/`) et le package installé dans ce répertoire d'opérations.
4. Exécute `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, redémarre le service et attend jusqu'à 3 minutes pour être prêt.
5. La préparation signifie un processus qui ne fait pas partie des processus arrêtés, la version cible sur le disque et `/api/health/ping` répondant à 200 (il vérifie SQLite). Les 200 d'un ancien processus ne comptent jamais.
6. Si cela échoue, il arrête le candidat, déplace les données du candidat et l'arborescence des packages défaillants (`candidate-data/` et `<package>.failed-<id>`; ils sont conservés pour le diagnostic, jamais supprimés), restaure l'instantané une fois, démarre la version précédente et la prouve prête de la même manière.

Le résultat est l'un des suivants `updated`, `rolled-back` (sortie 1, la version précédente est à nouveau exécutée), `manual-recovery` (sortie 1) ou `unsupported`. Après `manual-recovery` l'instantané est conservé et la commande imprime les étapes ; en bref : exécutez `omniroute stop`, déplacez le contenu actuel `DATA_DIR` de côté (ne le supprimez pas), copiez `DATA_DIR/managed-update/<operation id>/data-snapshot/`, réinstallez la version précédente si nécessaire (`npm install -g omniroute@<previous>`), puis `omniroute serve --daemon`. Une copie du package précédent se trouve à côté de l'instantané de données (`previous-package/`). En cas de succès et lors d'une restauration propre, les copies d'instantanés sont supprimées ; le fichier d'état, les journaux et les artefacts d'échec conservés restent.

Limites à connaître : le service est en panne pendant que le package est échangé, et le candidat répond au trafic réel pendant sa fenêtre de préparation. Une session de tableau de bord constate une courte panne ; la page conserve la dernière phase connue et lit le résultat final par identifiant (`GET /api/system/version?operationId=<id>`, management auth) une fois le serveur de retour.

---

## CLI Google Gemini via `omniroute run gemini`

Contrat vérifié avec `@google/gemini-cli` 0.50.0 : la CLI respecte
`GOOGLE_GEMINI_BASE_URL` et envoie des requêtes `POST /v1beta/models/<model>:generateContent`
(et `:streamGenerateContent?alt=sse`) à cette URL — exactement l’interface Gemini native
d’OmniRoute (`/v1beta`). `omniroute run gemini` configure cela automatiquement :

- `GOOGLE_GEMINI_BASE_URL` → l’URL de base OmniRoute active (racine, sans `/v1`) ;
- `GEMINI_API_KEY` → l’identifiant OmniRoute résolu (option/environnement/contexte) ;
- un **`GEMINI_CLI_HOME` temporaire et isolé** dont le fichier `.gemini/settings.json`
  sélectionne l’authentification `gemini-api-key`, afin qu’une session Google OAuth enregistrée (Code Assist)
  ne remplace jamais le lancement dirigé vers OmniRoute — supprimé après la fermeture ;
- **hygiène de l’environnement** : les variables `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` et `GOOGLE_GENAI_USE_GCA` sont retirées de l’environnement du processus enfant
  (elles redirigeraient l’authentification vers Vertex/Code Assist), et `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` est
  défini comme sécurité supplémentaire — les autres cibles `run` bénéficient du même
  traitement pour leurs propres variables conflictuelles ;
- injection de `--model <id>` depuis `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

La protection de confiance de l’espace de travail de Gemini s’applique toujours en mode sans interface — transmettez
vous-même `--skip-trust` (ou approuvez le répertoire de manière interactive) ; le lanceur
ne la contourne délibérément pas. Ce lanceur est distinct de l’**enregistrement ACP**
(`src/lib/acp/registry.ts`, `gemini --acp`), qui reste l’intégration au protocole d’agent pour
`/dashboard/acp-agents`.

---

## Mettre à jour un Antigravity CLI installé

Sur la machine sur laquelle vous exécutez Antigravity CLI, utilisez :

```bash
omniroute runtime update-agy
agy --version
```

La commande trouve `agy` sur PATH de votre terminal (`agy.exe` sur Windows) et exécute [le programme de mise à jour natif](https://antigravity.google/docs/cli/reference#command-line-subcommands) de Google. Le programme de mise à jour sélectionne la version la plus récente et signale le résultat dans votre terminal. Il a besoin d'un accès réseau à Google et d'une autorisation en écriture pour l'installation. Définissez `HTTPS_PROXY` dans votre terminal avant d'exécuter la commande si votre réseau nécessite un proxy. Redémarrez toutes les sessions Antigravity en cours une fois la mise à jour terminée.

---

## Harnais DeepSeek (`dsh`) à la main

`omniroute launch deepseek` configure DeepSeek Harness pour une session sans toucher à vos fichiers (voir [LAUNCH.md](./LAUNCH.md) ). Pour utiliser une configuration persistante, pointez vous-même le harnais vers OmniRoute. Il n'y a pas de commande `setup-*` ni de carte de tableau de bord pour cela.

DeepSeek Harness parle aux messages DeepSeek API (le format de messages Anthropic ) et publie sur `<base>/v1/messages`. OmniRoute dessert cette route.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Utilisez la racine OmniRoute sans `/v1`, comme ci-dessus. Le harnais ajoute `/v1/messages`. Il réutilise un segment `/v1` final exact, donc `http://127.0.0.1:20128/v1` donne le même URL. Tout autre préfixe de chemin reste devant `/v1/messages`: `http://host/api` publie sur `/api/v1/messages`. La valeur doit être un HTTP(S) URL sans informations d'identification, requête ou fragment.
- **Où il est lu.** Le harnais lit cette variable depuis l'environnement qui démarre `dsh` ou depuis `$DSH_HOME/.env`. Un `.env` dans un répertoire de projet est volontairement ignoré.
- **Clé.** `DEEPSEEK_API_KEY` est envoyé comme `x-api-key` avec `anthropic-version`. OmniRoute accepte cette paire comme clé API, alors mettez-y une clé OmniRoute.
- **Liste des modèles.** Le harnais demande du `/models` uniquement sur l'origine officielle DeepSeek. Grâce à OmniRoute il ne répertorie pas les modèles, déclarez donc ceux que vous souhaitez dans l'entrée `llm-deepseek` de `$DSH_HOME/profiles/<profile>/cordis.patch.yml` et reformulez les champs que vous conservez :

  ```yaml
  - id: llm-deepseek
    name: "@deepseek-ai/dsh-llm-deepseek-api-key"
    config:
      baseURL: http://127.0.0.1:20128
      apiKeyEnv: DEEPSEEK_API_KEY
      models:
        - id: <OmniRoute model id>
          name: <label>
          contextWindow: <tokens>
  ```

  Le remplacement de `models` remplace la liste entière. L'identifiant du modèle va à OmniRoute inchangé.

- **Identifiant de la session.** Le harnais envoie son identifiant de session dans `x-deepseek-harness-session-id`. OmniRoute ne lit pas cet en-tête, donc l'épinglage de compte par session revient au premier message de la conversation.

---

## Véritable balayage de fumée (opt-in)

La régression déterministe du plan de lancement s'exécute dans CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Pour valider les binaires REAL par rapport à un serveur REAL OmniRoute, un harnais opt-in existe sur `tests/integration/upstream-cli-smoke.int.test.ts`. Il ne s'exécute jamais automatiquement (chaque sous-test saute à moins que `RUN_CLI_SMOKE=1`), transmet les informations d'identification par env-var NAME (jamais par valeur), supprime les chaînes en forme de clé de toute sortie enregistrée, ignore les cibles dont le binaire n'est pas installé et classe les échecs comme auth/amont/config au lieu d'un simple booléen :

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Facultatif : `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` restreint le balayage ; `OMNIROUTE_SMOKE_TIMEOUT_MS` remplace le délai d'attente de 120 secondes par cible.

---

## Déconnecter, reconnecter ou désinstaller

`omniroute config disconnect <tool>` retire OmniRoute du code Claude (`claude`) ou Codex (`codex`). Lorsqu'une sauvegarde antérieure OmniRoute existe, elle rétablit les valeurs que ces paramètres avaient là. Le Codex `OPENAI_API_KEY` dans `~/.codex/auth.json` est l'exception : il est seulement supprimé, jamais restauré, alors remettez vous-même votre propre clé si vous en aviez une. `omniroute config reconnect <tool>` copie les paramètres OmniRoute à partir de la sauvegarde la plus récente effectuée pendant que l'outil était connecté. Tous deux travaillent avec OmniRoute arrêté : ils éditent les propres fichiers de l'outil et réutilisent les sauvegardes dans `<DATA_DIR>/backups/<tool>/`. Voir [Quand OmniRoute lui-même est inaccessible](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

Claude Code compte comme connecté à OmniRoute lorsque son `env.ANTHROPIC_BASE_URL` est une adresse localhost sur le port de OmniRoute, ou qu'un URL OmniRoute y a écrit lui-même : le tableau de bord Apply et `omniroute config set claude` enregistrent chaque URL qu'ils écrivent dans `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Tout autre URL est votre propre fournisseur, que `disconnect` restaure et `reconnect` remplace. La carte du tableau de bord utilise le même test. Un URL distant ou tunnel que vous avez tapé manuellement dans `settings.json` compte une fois que vous l'avez appliqué depuis OmniRoute.

`omniroute uninstall` supprime le package npm global et conserve le répertoire de données. `omniroute uninstall --full` efface également le répertoire de données, après en avoir copié les sauvegardes de configuration client. Consultez le [Guide de désinstallation](./UNINSTALL.md).

## Voir aussi

- [Configuration du code Claude](./CLAUDE-CODE-CONFIGURATION.md) — le guide du code Claude plus profond
- [Codex configuration CLI](./CODEX-CLI-CONFIGURATION.md) — la configuration de base `[model_providers.omniroute]` unique
- Contextes — [en mode distant](./REMOTE-MODE.md), jetons d'accès étendus, pilotage d'un serveur distant
- [Référence des outils CLI](../reference/CLI-TOOLS.md) — le catalogue complet des outils pris en charge pages du tableau de bord +
- [Guide de configuration](./SETUP_GUIDE.md) Méthodes d'installation — et intégration pour la première fois
- [Affinité de session](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` conserve un compte par session pour tout fournisseur, y compris Qoder; le `0` par défaut le laisse désactivé
- [Désinstaller Guide](./UNINSTALL.md) — rétablir la configuration du client et supprimer OmniRoute
