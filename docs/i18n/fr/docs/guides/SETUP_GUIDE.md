# 📖 Setup Guide — OmniRoute (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Référence complète pour la configuration d’OmniRoute. Pour la version rapide, consultez le [Démarrage rapide dans le README](../README.md#-quick-start).

## Table des matières

- [Méthodes d'installation](#install-methods)
- [Configuration de l'outil CLI](#cli-tool-configuration)
- [Configuration du protocole (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Configuration du délai d'attente](#timeout-configuration)
- [Mode port partagé](#split-port-mode)
- [Annuler Linux (xbps-src)](#void-linux-xbps-src-template)
- [Mise à jour](#updating)
- [Désinstallation](#uninstalling)

---

<a id="install-methods"></a>

## Méthodes d'installation

### npm (recommandé)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

Le tableau de bord s'ouvre sur `http://localhost:20128` et API base URL est `http://localhost:20128/v1`.

> **Utilisateurs npm :** La commande ignore volontairement les scripts d’installation du package. Les packages contiennent déjà les fichiers natifs prédéfinis. Pour savoir comment les vérifier, consultez [npm install-scripts blocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **Utilisateurs NPPM :** l'indicateur `--allow-build` est requis pour activer les scripts de construction natifs pour `better-sqlite3` et `@swc/core`. La commande `pnpm approve-builds -g` n'est pas prise en charge pour les installations globales sur pnpm v11.

### Arche Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

Le [package AUR](https://aur.archlinux.org/packages/omniroute-bin) installe OmniRoute et fournit un service utilisateur systemd.

### De la source

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **Windows :** Par défaut, OmniRoute utilise `%APPDATA%\omniroute` lorsque l'ancien répertoire `%USERPROFILE%\.omniroute` n'est pas présent. Définissez `DATA_DIR` pour choisir un emplacement de répertoire de données différent.

<!-- -->

> **Note:** `npm install` génère automatiquement `.env` à partir de `.env.example` lors de la première exécution. Les installations ultérieures n'écraseront pas un `.env` existant, les personnalisations sont donc préservées. Pour réamorcer, supprimez `.env` avant de réexécuter.

### Docker

Consultez le [guide Docker](./DOCKER_GUIDE.md) pour la configuration complète Docker, y compris les profils Compose et Caddy HTTPS.

### Application de bureau (Electron)

OmniRoute livre un wrapper de bureau construit sur Electron 41 + electronic-builder 26.10. Scripts disponibles (racine de l'espace de travail) :

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

Les versions des programmes d'installation de bureau sont jointes aux versions GitHub. Pour une analyse approfondie Electron (signature, pont IPC, distributions), voir [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(créé dans la phase postérieure)_.

### Serveur sans tête (CI/automation)

Pour les configurations sans assistance (Docker, Kubernetes, CI), utilisez :

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Combiné avec des variables d'environnement (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, etc.), cela vous permet de créer une instance OmniRoute entièrement scriptable.

### Options CLI

| Commande                | Description                                                                            |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `omniroute`             | Démarrer le serveur (`PORT=20128`, API et tableau de bord sur le même port)            |
| `omniroute setup`       | Intégration guidée CLI pour le mot de passe et le premier fournisseur                  |
| `omniroute doctor`      | Exécutez des vérifications de l'état locales sans démarrer le serveur                  |
| `omniroute providers`   | Découvrez, répertoriez, validez et testez les fournisseurs de CLI                      |
| `omniroute config`      | Configuration de l'outil CLI Liste —, obtenir, définir, valider les configurations     |
| `omniroute status`      | Tableau de bord d'état hors ligne version —, DB, outils, configuration                 |
| `omniroute logs`        | Diffusez les journaux d'utilisation à partir du API (prend en charge `--follow`)       |
| `omniroute update`      | Rechercher ou appliquer les mises à jour OmniRoute                                     |
| `omniroute provider`    | Gérer les connexions des fournisseurs — ajouter, lister, supprimer, tester, par défaut |
| `omniroute --port 3000` | Définir le port canonical/API sur 3000                                                 |
| `omniroute --mcp`       | Démarrer le serveur MCP (transport stdio)                                              |
| `omniroute --no-open`   | Ne pas ouvrir automatiquement le navigateur                                            |
| `omniroute --help`      | Afficher l'aide                                                                        |

La configuration sans tête peut être scriptée avec des indicateurs ou des variables d'environnement :

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Exécutez des diagnostics locaux sans ouvrir le tableau de bord :

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Gérez les fournisseurs à partir de SSH ou de scripts sans ouvrir le tableau de bord :

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## Configuration de l'outil CLI

### 1) Connectez les fournisseurs et créez une clé API

1. Ouvrez le tableau de bord → `Providers` et connectez au moins un fournisseur (clé OAuth ou API ).
2. Ouvrez le tableau de bord → `Endpoints` et créez une clé API.
3. (Facultatif) Ouvrez le tableau de bord → `Combos` et définissez votre chaîne de secours.

### 2) Pointez votre outil de codage

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Si votre éditeur ne peut pas envoyer `Authorization: Bearer ...`, utilisez plutôt la base de compatibilité tokenisée :

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

Le journal des requêtes et l'historique d'utilisation stockent ces chemins avec `[redacted]` à la place de la clé. Un proxy inverse ou un journal d'accès devant OmniRoute voit toujours le URL complet, préférez donc l'en-tête `Authorization` chaque fois que l'éditeur peut l'envoyer.

Fonctionne avec Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode et SDKs compatible OpenAI.

#### Configuration automatique avec `setup-*`

Au lieu de coller manuellement le URL et la clé de base, laissez OmniRoute écrire la propre configuration de chaque outil à partir du catalogue de modèles dynamiques. Une commande par outil :

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Chacun accepte `--remote <url> --api-key <key>` pour configurer un outil local par rapport à un** télécommande** OmniRoute, plus `--dry-run` pour prévisualiser. Pour lancer un CLI avec le bon environnement injecté et aucune configuration écrite, utilisez le lanceur générique `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini) ; les anciens lanceurs par outil `omniroute launch` (Claude Code) et `omniroute launch-codex` (Codex) restent disponibles.

Pour le tableau complet (ce qu'écrit chaque commande, chaque indicateur, local ou distant, conventions `/v1` d'URL de base), voir** [Intégrations CLI](./CLI-INTEGRATIONS.md)** .

Pour une configuration détaillée par outil (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot, et plus), consultez le site dédié** [Guide des outils CLI](../reference/CLI-TOOLS.md)** .

---

## Configuration du protocole (MCP + A2A)

### Configuration MCP (protocole de contexte de modèle)

Démarrez MCP transport en mode stdio :

```bash
omniroute --mcp
```

Flux de validation recommandé :

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Configuration du client MCP

**Claude Code:**

Claude Code connects over HTTP, which `omniroute --mcp` (stdio) does not start. Le transport HTTP est désactivé par défaut : activez-le d'abord sur le serveur en cours d'exécution. Lorsque la connexion au tableau de bord est activée, une demande sans informations d'identification obtient `401`, transmettez donc une clé API contenant `mcp:connect` (ou `manage`); une clé sans `manage`/`admin` nécessite également la portée de chaque outil (voir [Portées de l'outil MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Ajoutez à vos paramètres MCP (stdio, avec la clé pour que l'appelant ait un principal) :

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Ou, lorsque `mcpTransport` est `streamable-http` (définissez-le sur `/dashboard/mcp` ou avec `omniroute mcp enable --transport streamable-http`), pointez l'entrée du serveur MCP distant du client sur `http://localhost:20128/api/mcp/stream`.

La clé se déplace en tant que `Authorization: Bearer <api-key>` (voir [MCP Server → Accès à distance](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) pour les hôtes distants ; une clé distante a besoin `mcp:connect` plus ses étendues read/write ).

**Documentation complète MCP :** [MCP Server README](../../open-sse/mcp-server/README.md) —, configurations IDE, clients Python/TS/Go. Référence de l'opérateur pour les outils de compression CCR/dedup (marqueurs, prérequis, étendues par outil, pagination de récupération, diagnostics) : [Moteurs de compression → Prérequis / guide de l'opérateur](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Configuration A2A (protocole agent à agent)

Vérifiez la carte d'agent :

```bash
curl http://localhost:20128/.well-known/agent.json
```

Envoyer une tâche :

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Documentation complète A2A :** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, compétences, streaming, cycle de vie des tâches.

---

## Configuration du délai d'attente

### Délais d'attente de base

Pour la plupart des déploiements, vous n'avez besoin que de ces deux variables :

| Variable                 | Défaut                         | But                                                                                                                                                                                                                   |
| ------------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                       | Base de référence partagée pour le délai d'attente de démarrage de la réponse en amont, les délais d'attente Undici cachés, les demandes d'empreintes digitales TLS et les délais d'attente request/proxy du pont API |
| `STREAM_IDLE_TIMEOUT_MS` | hérite de `REQUEST_TIMEOUT_MS` | Écart maximum entre les morceaux de streaming avant que OmniRoute n'abandonne le flux SSE                                                                                                                             |

La compatibilité ascendante est préservée : les variables de délai d'expiration `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` et autres par couche existantes fonctionnent toujours et remplacent la ligne de base partagée.

### Notes spécifiques au fournisseur

Pour les amonts compatibles Claude Code(`anthropic-compatible-cc-*`), OmniRoute dérive l'en-tête `X-Stainless-Timeout` sortant du délai d'expiration de récupération résolu afin que les délais d'attente de lecture côté fournisseur restent alignés sur la configuration de votre environnement.

Pour les proxys inverses tiers compatibles Claude Code, OmniRoute conserve l'ensemble `anthropic-beta` par défaut conservateur et, lorsque `Client Cache Control` est laissé sur `Auto`, transmet uniquement les marqueurs `cache_control` fournis par le client. Activez la bascule par connexion « Activer la version bêta de la réflexion rédigée » uniquement lorsque l'amont nécessite spécifiquement des flux de réflexion Claude rédigés.

### Remplacements avancés du délai d'attente

| Variable                                 | Défaut                                     | But                                                                                               |
| ---------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | hérite de `REQUEST_TIMEOUT_MS`             | Délai d'expiration de début de réponse en amont utilisé jusqu'à l'arrivée des en-têtes de réponse |
| `FETCH_HEADERS_TIMEOUT_MS`               | hérite de `FETCH_TIMEOUT_MS`               | Délai Undici pour la réception des en-têtes de réponse en amont                                   |
| `FETCH_BODY_TIMEOUT_MS`                  | hérite de `FETCH_TIMEOUT_MS`               | Limite de temps Undici entre les morceaux de corps en amont (`0` le désactive)                    |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP connect timeout                                                                        |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Undici délai d'expiration du socket keep-alive inactif                                            |
| `TLS_CLIENT_TIMEOUT_MS`                  | hérite de `FETCH_TIMEOUT_MS`               | Délai d'expiration pour les demandes d'empreintes digitales TLS effectuées via `wreq-js`          |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | hérite de `REQUEST_TIMEOUT_MS` ou `600000` | Délai d'expiration pour le transfert du proxy `/v1` du port API vers le port du tableau de bord   |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Délai d'expiration des requêtes entrantes sur le serveur de pont API                              |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Délai d'expiration de l'en-tête entrant sur le serveur de pont API                                |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Délai d'expiration de conservation sur le serveur de pont API                                     |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Délai d'inactivité du socket sur le serveur de pont API (`0` le désactive)                        |

> **Note:** Pour les demandes de streaming, `FETCH_TIMEOUT_MS` couvre uniquement la configuration de la connexion/l'attente de la première réponse en amont. Une fois le flux actif, OmniRoute n'abandonnera qu'en cas de décrochage réel (`STREAM_IDLE_TIMEOUT_MS`) ou d'inactivité du corps Undici (`FETCH_BODY_TIMEOUT_MS`).

### Compatibilité du proxy inverse

Si vous exécutez OmniRoute derrière Nginx, Caddy, Cloudflare ou un autre proxy inverse, assurez-vous que les délais d'attente du proxy sont également supérieurs à vos délais d'attente OmniRoute stream/fetch.

Un proxy coupe également une connexion qui reste silencieuse trop longtemps. La durée pendant laquelle une réponse reste silencieuse dépend de sa nature :

- UN** flux** n'est pas silencieux. OmniRoute envoie un battement de coeur toutes les 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` le désactive). Il s'agit d'un Anthropic `ping`, d'un morceau OpenAI sans choix (un morceau vide sur la route Gemini ) ou d'un événement Responses `response.in_progress`. Pour les autres formats de flux, le battement de cœur est une ligne de commentaire `:` et il est envoyé uniquement lorsque `OMNIROUTE_SSE_COMMENTS=on`.
- UN** sans streaming** la réponse reste silencieuse jusqu'à ce qu'elle soit prête. OmniRoute n'envoie rien pendant ce temps, sauf si vous définissez `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Cela s'applique à `/v1/messages`, `/v1/responses` et `/v1/chat/completions`.

Ces signaux ne sont pas ajoutés lorsqu'un side-car Bifrost, ou un fournisseur défini dans `OMNIROUTE_SELF_HOSTED_PROVIDERS`, répond `/v1/chat/completions`, ou lorsque Bifrost diffuse `/v1/messages`. Là, définissez la limite du proxy au-dessus du silence le plus long de l'amont.

| Limite                                       | Ce que ça coupe                                                   | Ce qu'il faut faire                                                                                                                                                                                                                                                               |
| -------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (par défaut 60 s) | Une connexion sans octet de OmniRoute pendant aussi longtemps     | Les flux restent ouverts grâce au battement de cœur. Pour les réponses sans streaming, définissez-le au-dessus de votre réponse la plus lente ou définissez `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Le [guide VM](../ops/VM_DEPLOYMENT_GUIDE.md) utilise `600s`.                      |
| Cloudflare (erreur 524)                      | Une connexion sans octet de OmniRoute pendant 125 secondes        | Réglez `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Passé ce délai, OmniRoute envoie d'abord `200`. Une erreur tardive arrive alors sous la forme d'un corps d'erreur JSON sous ce `200`. Seules les zones Entreprise peuvent augmenter la limite, jusqu'à 6 000 secondes.           |
| `requestTimeout` du serveur principal        | Une requête que le client n'a pas fini d'envoyer au bout de 300 s | Rien. Il s'agit de la valeur par défaut du nœud et OmniRoute ne le définit pas sur le serveur principal. Il ne supprime pas une demande complète et attend une réponse lente. En mode split-port, le port API utilise `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tableau ci-dessus). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` est désactivé par défaut. Voir [ENVIRONMENT.md](../reference/ENVIRONMENT.md) pour le texte intégral.

---

## Mode à ports séparés

Exécutez l’API et le tableau de bord sur des ports distincts pour les scénarios avancés (proxy inverse, mise en réseau de conteneurs) :

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API :              http://localhost:20128/v1
# Tableau de bord :  http://localhost:20129
```

---

## Modèle Linux nul (xbps-src)

Pour les utilisateurs de Void Linux, vous pouvez créer un package natif en utilisant `xbps-src`. Enregistrez ce bloc sous `srcpkgs/omniroute/template`:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## Mise à jour

Ces étapes mettent à jour un npm install global (`npm install -g omniroute`). La commande `omniroute update` exécute `npm install -g`.

1. **Sauvegardez vos données.** La mise à jour effectue uniquement une copie des fichiers du programme CLI. Il ne copie pas votre base de données.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Recherchez une nouvelle version.**

   ```bash
   omniroute update --check
   ```

   Le code de sortie est `0` lorsque vous êtes à jour. Il s'agit `1` lorsqu'une version plus récente existe ou lorsque la dernière version ne peut pas être lue.

3. **Appliquez la mise à jour.**

   ```bash
   omniroute update --apply
   ```

   `--apply` ne demande pas de confirmation. Ajoutez plutôt `--dry-run` pour voir la commande d'installation sans l'exécuter. Pour mettre à jour manuellement, exécutez la même commande que celle exécutée par le programme de mise à jour :

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Redémarrez le serveur.** Un serveur en cours d'exécution conserve l'ancienne version jusqu'à son redémarrage.

   ```bash
   omniroute restart
   ```

   Si vous avez démarré le serveur avec `--port`, donnez le même `--port` ici. Si systemd ou pm2 exécute le serveur, redémarrez-le avec cet outil.

Pour obtenir une récupération automatique, ajoutez l'indicateur à la mise à jour elle-même : `omniroute update --apply --rollback-on-failure`. Si la nouvelle version ne démarre pas, le programme de mise à jour remet la version précédente et ses données. L'indicateur ne répare pas une mise à jour qui a déjà échoué sans lui. Cela fonctionne pour un npm install global sur Linux avec un service démon. Voir [Récupération après un échec de mise à jour](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Pour restaurer une sauvegarde de données, arrêtez d'abord le serveur. `omniroute restore` refuse de s'exécuter pendant que le serveur est opérationnel.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Désinstallation

| Commande                 | Action                                                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Supprime l’application du système, mais **conserve votre base de données et vos configurations** dans `~/.omniroute`. |
| `npm run uninstall:full` | Supprime l’application ET **efface définitivement toutes les configurations, clés et bases de données**.              |

> Pour obtenir des instructions de désinstallation détaillées pour toutes les méthodes, consultez [UNINSTALL.md](./UNINSTALL.md).
