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

Il existe également un lanceur générique — `omniroute run <target>` — qui génère `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` ou `whycodes` avec le bon environnement injecté, sans écrire aucune configuration. Les cibles et leurs alias proviennent du manifeste canonique `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`), et `omniroute completion` propose les mêmes mots cibles dérivés du manifeste. `omniroute launch <tool>` démarre un outil de codage pris en charge avec un jeton de session par lancement et une liste de modèles construite à partir des fournisseurs que vous avez connectés, et démarre automatiquement une passerelle locale lorsqu'aucune n'est exécutée (voir [LAUNCH.md](./LAUNCH.md) ). Les anciens lanceurs par outil — `omniroute launch` sans nom d'outil (Claude Code) et `omniroute launch-codex` (Codex) — restent disponibles.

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

- [Configuration du code Claude](./CLAUDE-CODE-CONFIGURATION.md)
- [configuration Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Le mode distant](./REMOTE-MODE.md) — pilote un OmniRoute distant (VPS / Tailnet) depuis votre ordinateur portable
- [VS Code Copilot Chat](./VSCODE-COPILOT.md) — l'extension OmniCopilot ; il peut également exécuter ces commandes `setup-*` pour vous depuis l'éditeur

---

## Tableau maître

Chaque commandement honore le** contexte actif** (défini avec `omniroute connect`, voir [Remote Mode](./REMOTE-MODE.md) ) ou des indicateurs `--remote <url> --api-key <key>` explicites. "Local vs distant" ci-dessous signifie : sans indicateurs, il cible `http://localhost:20128`; avec `--remote` (ou un contexte distant actif), il configure ce serveur comme backend et écrit la configuration localement. Les recettes basées sur un catalogue récupèrent également des modèles à partir de ce serveur.

| Commande                   | Outil                            | Ce qu'il écrit                                                                                                                                                                                   | Indicateurs clés                                                                                                                           | Local ou distant |
| -------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                 | `~/.codex/<name>.config.toml` — un profil par modèle de texte compatible (`codex --profile <name>`)                                                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Les deux         |
| `omniroute setup-claude`   | Code Claude                      | `~/.claude/profiles/<name>/settings.json` — un profil par modèle correspondant (`CLAUDE_CONFIG_DIR`)                                                                                             | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Les deux         |
| `omniroute setup-opencode` | OpenCode (compatible openai)     | `~/.config/opencode/opencode.json` — `omniroute` fournisseur avec chaque modèle de catalogue (`opencode -m omniroute/<model>`)                                                                   | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Les deux         |
| `omniroute setup-cline`    | Cline                            | `~/.cline/data/{globalState,secrets}.json` (mode CLI ) + imprime les paramètres d'extension de code VS                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Les deux         |
| `omniroute setup-kilo`     | Code kilo                        | `~/.local/share/kilo/auth.json` (CLI) + fusionne `kilocode.*` dans VS Code `settings.json` s'il est présent                                                                                      | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Les deux         |
| `omniroute setup-continue` | Continuer / `cn` CLI             | modèles `~/.continue/config.yaml` — `provider: openai`, clé via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                                               | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Les deux         |
| `omniroute setup-cursor`   | Cursor                           | Rien — n'imprime les étapes dans l'application (la configuration Cursor est opaque SQLite)                                                                                                       | `--remote` `--api-key` `--only` `--port`                                                                                                   | Les deux         |
| `omniroute setup-roo`      | Code Roo                         | `~/.omniroute/roo-settings.json` (import doc) + définit `roo-cline.autoImportSettingsPath` si un code VS `settings.json` existe                                                                  | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Les deux         |
| `omniroute setup-crush`    | Écraser                          | `~/.config/crush/crush.json` — `openai-compat` fournisseur, clé via `$OMNIROUTE_API_KEY`                                                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Les deux         |
| `omniroute setup-zed`      | Zed                              | Fournisseur `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modèles compatibles avec les outils ≤ 25), clé via `$OMNIROUTE_API_KEY`                                               | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Les deux         |
| `omniroute setup-goose`    | Oie                              | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + imprime la recette env                                                                                            | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Les deux         |
| `omniroute setup-aider`    | Aide                             | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + imprime la recette env                                                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Les deux         |
| `omniroute setup-qwen`     | Code Qwen                        | `~/.qwen/settings.json` — V4 tableau `modelProviders.openai` + `OMNIROUTE_API_KEY` dans `~/.qwen/.env`                                                                                           | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Les deux         |
| `omniroute setup-gemini`   | Gemini CLI ( APIGemini natif)    | sélection et modèle d'authentification `~/.gemini/settings.json` — ; Clé `~/.gemini/.env` —, racine du serveur et environnement Gemini                                                           | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Les deux         |
| `omniroute setup-5dive`    | 5dive (flotte d'agents)          | Rien sous `$HOME` — écrit un 5dive** profil d'authentification** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; root uniquement, s'exécute sur l'hôte de la flotte         | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Les deux         |
| `omniroute setup-whycodes` | WhyCodes                         | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); le chemin est `$WHYCODES_HOME/config.toml` ou `~/.whycodes/config.toml`                                                    | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Les deux         |
| `omniroute run <target>`   | Lancement du runtime (générique) | Rien — n'engendre `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` avec le bon environnement et les bons arguments ; Qwen et Gemini utilisent une maison isolée temporaire | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Les deux         |
| `omniroute launch`         | Code Claude                      | Rien — ne génère `claude` avec `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injecté                                                                                                               | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Les deux         |
| `omniroute launch <tool>`  | Tout outil pouvant être lancé    | Rien dans votre propre configuration : configuration par lancement dans un répertoire temporaire privé, un jeton de session                                                                      | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Les deux         |
| `omniroute launch-codex`   | OpenAI Codex CLI                 | Rien — ne génère `codex` avec le fournisseur `omniroute` injecté via les drapeaux `-c`                                                                                                           | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Les deux         |

Notes sur les indicateurs (vérifiés dans la source de commande) :

- `--remote <url>` — utilise un OmniRoute distant (remplace `--port` et le contexte actif). `--api-key <key>` fournit les informations d'identification pour ce serveur (par défaut, la variable d'environnement `OMNIROUTE_API_KEY` ou le jeton du contexte actif).
- `--only <patterns>` — sous-chaînes séparées par des virgules ; ne conservez que le modèle IDs qui correspond (par exemple `--only glm,kimi`). Disponible sur `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — imprime exactement ce qui serait écrit sans toucher au système de fichiers. Disponible sur chaque commande `setup-*`** sauf** `setup-cursor` (qui n'écrit jamais de fichier).
- `--model <id>` — requis (ou sélectionné de manière interactive) pour les outils qui n'ont pas de découverte automatique de modèle : Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Ces outils acceptent également `--yes` pour les exécutions non interactives (ce qui nécessite alors `--model`). `setup-opencode` prend `--model` pour définir le modèle de niveau supérieur par défaut.
- `--model <id>` sur `omniroute run` suit le câblage par cible du manifeste (`bin/cli/cli-manifest.mjs`) :** aider** reçoit `--model openai/<id>` et** code ouvert** `--model omniroute/<id>` (le préfixe est ajouté uniquement lorsque l'identifiant ne le porte pas déjà) ;** qwen** et** Gémeaux** recevez l'identifiant textuellement ;** Claude** l'obtient via `ANTHROPIC_MODEL`,** oie** via `GOOSE_MODEL`,** pourquoicodes** via `-P omniroute -m <id>`, et** manuscrit** via les arguments `-c model_providers.omniroute.*`.**Qwen est la seule cible d'exécution qui nécessite fortement `--model`** — `omniroute run qwen` sans cela quitte `2` avec une erreur explicite.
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
```

`configure` délègue actuellement aux recettes testées `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive` et `whycodes`. Les entrées de catalogue IDE uniquement, MITM et guide uniquement restent des flux `setup-*`/manual explicites et ne sont pas présentées comme des cibles pouvant être lancées.

> `setup-opencode` est le** léger compatible openai** intégration OpenCode. Il existe également une intégration de plugin plus riche — `omniroute setup opencode` — qui installe `@omniroute/opencode-plugin`. Ce sont des commandes différentes ; le tableau ci-dessus documente `setup-opencode`.
>
> Le plugin est disponible en deux packages, un par OpenCode major, car les deux chargeurs attendent des points d'entrée différents : `@omniroute/opencode-plugin` pour OpenCode v1 et `@omniroute/opencode-plugin-v2` pour OpenCode v2. Le package v2 est nouveau (`0.1.0`) et suit un contrat hôte qui est toujours en mouvement, il lit donc la forme des graines OpenCode dans le brouillon du catalogue plutôt que d'en assumer une. Installez-le en ajoutant une entrée `plugins` à `opencode.json`; `omniroute setup opencode` installe toujours le package v1. Les options et l'ordre de recherche des informations d'identification se trouvent dans le package README.

---

## Utilisation locale

Avec OmniRoute exécuté sur `localhost:20128`, lancez simplement la commande de configuration de votre
outil. Le catalogue est récupéré depuis le serveur local.

```bash
# Codex : écrire un profil par modèle correspondant dans ~/.codex/
omniroute setup-codex
codex --profile glm52            # utiliser un profil généré

# Claude Code : écrire des profils par modèle, puis en lancer un
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode : écrire le fournisseur compatible avec OpenAI avec tous les modèles du catalogue
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # référencée via {env:OMNIROUTE_API_KEY}, jamais sur le disque
opencode -m omniroute/glm/glm-5.2 "..."

# Les outils sans détection automatique nécessitent un modèle explicite :
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Prévisualiser sans rien écrire :
omniroute setup-continue --dry-run
```

Lancez sans écrire la moindre configuration (injection de variables d’environnement uniquement) :

```bash
omniroute launch                 # Claude Code → OmniRoute local
omniroute launch-codex           # Codex CLI → OmniRoute local
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Chemin de commande explicite : transmettre tel quel tout ce qui suit --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Utilisation à distance

Faites pointer n’importe quelle commande de configuration vers une instance OmniRoute distante avec `--remote` + `--api-key`. Le
catalogue est récupéré depuis l’instance distante ; la configuration est écrite sur votre machine locale.

```bash
# OpenCode avec un VPS distant, conserver uniquement les modèles glm/kimi
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # exporter d’abord OMNIROUTE_API_KEY

# Profils Codex issus d’un catalogue distant
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Lancer directement une CLI avec l’instance distante
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Au lieu de transmettre `--remote`/`--api-key` à chaque fois, connectez-vous une fois et laissez le
**contexte actif** les fournir automatiquement :

```bash
omniroute connect 192.168.0.15        # génère un jeton à portée limitée et stocke le contexte
omniroute setup-codex                 # ← utilise désormais le catalogue distant
omniroute setup-opencode              # ← idem
omniroute launch                      # ← Claude Code avec l’instance distante
```

Consultez [Mode distant](./REMOTE-MODE.md) pour en savoir plus sur les contextes, les portées et la gestion des jetons.

---

## 5 flottes d'agents de plongée

[5dive](https://5dive.ai) gère une flotte d'agents de codage de longue durée, chacun étant une unité systemd sous son propre utilisateur Unix. Ce n'est pas un CLI de codage lui-même, donc `omniroute run` n'a rien à lancer — `5dive` est un** configuration uniquement** cible.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Les deux formulaires écrivent un 5dive** profil d'authentification** , et chaque siège `claude` lié à ce profil parle ensuite à OmniRoute. Trois choses sont spécifiques à cette cible :

- **Il s'exécute sur l'hôte de la flotte, en tant que root.** Les verbes de 5dive agissent sur les unités systemd locales et sur un répertoire d'état appartenant à la racine ; il n'y a pas de mode à distance. La recette est réexécutée via `sudo` lorsqu'elle n'est pas déjà root (`--no-sudo` désactive cela et imprime la commande à la place).
- **Le point de terminaison doit être `https://` sauf s'il s'agit d'un bouclage.** La clé API de l'agent utilise ce URL à chaque requête, et 5dive refuse un point de terminaison en texte brut hors boîte. Une adresse LAN privée ne fait pas exception.
- **La goupille de modèle de chaque siège surpasse le profil.** Le profil porte `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, mais un siège toujours épinglé sur un identifiant de modèle d'origine échoue son premier tour avec _"Il y a un problème avec le modèle sélectionné"_. Passez `--agent <name>` (répétable) pour épingler également les sièges ; la recette imprime la commande lorsque vous ne le faites pas.

La clé API est remise à 5dive** entrée standard** (`--api-key=-`), donc il n'apparaît jamais dans la sortie `ps`.

Pointer le profil vers un OmniRoute** combo** plutôt qu'un modèle unique, c'est ce qui permet le basculement du fournisseur de flotte : lorsque le point de terminaison principal est tombé en panne au milieu de l'exécution enregistrée sur [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), l'agent a terminé ses étapes restantes lors du repli et n'a jamais fait surface de panne.

---

## Conventions de base URL (quels outils veulent `/v1`)

OmniRoute expose la surface OpenAI à `/v1`, la surface Anthropic à la racine et une surface Gemini native à `/v1beta`. Chaque intégration est câblée à la forme attendue par son outil (vérifiée dans la source de commande) :

| Intégration                                                                | Base URL écrite | `/v1`?                                      |
| -------------------------------------------------------------------------- | --------------- | ------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | racine          | Non - Cline ajoute `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | racine          | Non : Goose ajoute le chemin                |
| `setup-aider` (`OPENAI_API_BASE`)                                          | racine          | Non - LiteLLM ajoute `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | avec `/v1`      | Oui                                         |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | avec `/v1`      | Oui                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | racine          | Non - le code Claude ajoute `/v1/messages`  |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | avec `/v1`      | Oui                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | avec `/v1`      | Oui                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | racine          | Non : SDK ajoute `/v1beta/models/…`         |
| `setup-5dive` (`ANTHROPIC_BASE_URL` dans le profil d'authentification)     | racine          | Non - le code Claude ajoute `/v1/messages`  |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | avec `/v1`      | Oui — WhyCodes publie `/chat/completions`   |

---

## Garder les dépôts natifs à jour : `--include=optional`

Lorsque vous mettez à jour avec `omniroute update` (après confirmation, ou avec `--apply`), OmniRoute exécute l'installation avec `--include=optional` intégré :

```bash
npm install -g omniroute@latest --include=optional
```

C'est** pas** un indicateur que vous transmettez à `omniroute update` — est toujours appliqué par le programme de mise à jour. Il garantit que le `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, la pile LLMLingua SLM ) survive à la mise à jour même si votre configuration npm a défini `omit=optional`, ce qui autrement supprimerait silencieusement le pilote SQLite natif et la liaison du trousseau de clés du système d'exploitation. Pour prévisualiser la commande exacte sans l'appliquer :

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Autres indicateurs `omniroute update` (vérifiés dans la source) : `--check` (quitter 1 si obsolète), `--apply` (installer sans invite), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (voir ci-dessous).

### Récupération après un échec de mise à jour : `--rollback-on-failure`

`omniroute update --rollback-on-failure` (désactivé par défaut) installe exactement la nouvelle version et, si elle ne peut pas être prouvée saine, remet la version précédente et ses données. Le bouton de mise à jour du tableau de bord fait la même chose lorsque l'indicateur de fonctionnalité `MANAGED_UPDATE_ROLLBACK_ENABLED` est activé (voir [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Avec l'option ou le drapeau désactivé, `omniroute update` et le tableau de bord se comportent exactement comme avant.

**Soutenu:** une installation globale npm sur Linux, exécutée en tant que service géré par la CLI (`omniroute serve --daemon`, le fichier pid sous `DATA_DIR/server/`).** Non pris en charge** (la mise à jour conserve le flux d'aujourd'hui, avec un message expliquant pourquoi) : Docker, Electron, Windows, installations à partir des sources, le superviseur de premier plan (`omniroute serve` sans `--daemon`) et services exécutés par systemd ou pm2. Un hôte pris en charge est refusé avant que quoi que ce soit ne change lorsqu'une autre mise à jour gérée est en cours d'exécution ou lorsque le disque ne peut pas contenir l'instantané.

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

## Test de fumée réel (facultatif)

Des tests de régression déterministes du plan de lancement s’exécutent dans la CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Pour valider les VRAIS binaires auprès d’un VRAI
serveur OmniRoute, un banc de test facultatif est disponible dans
`tests/integration/upstream-cli-smoke.int.test.ts`. Il ne s’exécute jamais automatiquement
(chaque sous-test est ignoré sauf si `RUN_CLI_SMOKE=1`), transmet l’identifiant via le NOM
d’une variable d’environnement (jamais par sa valeur), masque les chaînes ressemblant à des clés dans toute sortie enregistrée, ignore
les cibles dont le binaire n’est pas installé et classe les échecs dans les catégories
auth / upstream / config plutôt que sous la forme d’un simple booléen :

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Facultatif : `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` limite le test ;
`OMNIROUTE_SMOKE_TIMEOUT_MS` remplace le délai d’expiration de 120 s par cible.

---

## Voir aussi

- [Configuration de Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — le guide détaillé de Claude Code
- [Configuration de Codex CLI](./CODEX-CLI-CONFIGURATION.md) — la configuration initiale de base de `[model_providers.omniroute]`
- [Mode distant](./REMOTE-MODE.md) — contextes, jetons d’accès à portée limitée et pilotage d’un serveur distant
- [Référence des outils CLI](../reference/CLI-TOOLS.md) — le catalogue complet des outils pris en charge et des pages du tableau de bord
- [Guide d’installation](./SETUP_GUIDE.md) — méthodes d’installation et intégration lors de la première exécution
