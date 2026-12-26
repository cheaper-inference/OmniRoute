# Contributing to OmniRoute (Français)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇬🇪 [ka](../ka/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

Thank you for your interest in contributing! This guide covers everything you need to get started.

---

## Configuration du développement

### Conditions préalables

- **Node.js** `>=22.22.2 <23`, ou `>=24.0.0 <27` (recommandé : 24 LTS)
- **npm** 10 +

> **Windows avec le nœud 24 :** utilisez la version actuelle du correctif 24 LTS (au moins 24.20.0). Les versions antérieures peuvent s'abandonner après des tests réussis lorsque `--test-force-exit` ferme le processus. [Le correctif Windows libuv](https://github.com/nodejs/node/pull/61999) de Node résout ce crash d'exécution ; gardez les assertions de test et les contrôles de sortie du coureur activés.

- **Git**

### Cloner et installer

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

Utilisez une extraction avec sa propre arborescence de dépendances pour l'installation. Pour correspondre à la version npm de CI, utilisez la broche dans [config/ci/toolchain.json](../../../config/ci/toolchain.json).

`setup:dev` prépare l'exécutable Bun verrouillé, vérifie les runtimes natifs installés, synchronise `.env` et installe les hooks Husky. Préparez l'exécutable OpenCode avant d'exécuter la suite d'intégration localement.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### Variables d'environnement

Exécutez `npm run env:sync` pour créer `.env` à partir du modèle ou ajoutez les entrées manquantes. Il génère la machine ID salt pour un nouvel environnement et préserve les valeurs existantes. Le serveur provisionne les clés secrètes JWT et API au premier démarrage.

Variables clés pour le développement :

| Variable               | Défaut de développement  | Description                                                                                                                                                |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                  | Port du serveur                                                                                                                                            |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128` | Base URL pour le frontend                                                                                                                                  |
| `JWT_SECRET`           | (généré au démarrage)    | secret de signature JWT                                                                                                                                    |
| `INITIAL_PASSWORD`     | _(non défini)_           | Mot de passe de premier démarrage facultatif ; laisser non défini pour l'assistant d'intégration (jeton d'amorçage unique dans les journaux hors bouclage) |
| `APP_LOG_LEVEL`        | `info`                   | Niveau de verbosité du journal                                                                                                                             |

### Paramètres du tableau de bord

Le tableau de bord fournit des bascules UI pour les fonctionnalités qui peuvent également être configurées via des variables d'environnement :

| Emplacement de réglage | Basculer                        | Description                                       |
| ---------------------- | ------------------------------- | ------------------------------------------------- |
| Paramètres → Avancé    | Mode débogage                   | Activer les journaux de requêtes de débogage (UI) |
| Paramètres → Général   | Visibilité de la barre latérale | sections de la barre latérale Show/hide           |

Ces paramètres sont stockés dans la base de données et persistent lors des redémarrages, remplaçant les valeurs par défaut de la variable d'environnement lorsqu'elles sont définies.

### Exécution locale

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

La version du contributeur effectue une validation de compilation uniquement : elle n'assemble pas la distribution autonome et ne crée pas d'actifs d'empaquetage natifs facultatifs. Utilisez la version de production standard lorsque vous devez valider le bundle livrable.

### Créer une présentation de sortie

| Annuaire  | Contenu                                                                   | Suivi |
| --------- | ------------------------------------------------------------------------- | ----- |
| `src/`    | Source de l'application (TypeScript / TSX)                                | Oui   |
| `.build/` | Sortie intermédiaire — `next build` (gitignored, `distDir = .build/next`) | Non   |
| `dist/`   | Bundle livrable — assemblé par `assembleStandalone` (gitignoré)           | Non   |

Le pipeline de build s'effectue en un seul passage :

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` nettoie en outre d'abord les deux répertoires et écrit `dist/BUILD_SHA` (= `git rev-parse --short HEAD`) en tant que sentinelle d'intégrité de déploiement.

`npm run build:contributor` utilise le profil de construction backend uniquement. Il supprime temporairement les fichiers UI du tableau de bord lors de la construction, conserve les gestionnaires de route API et restaure les fichiers d'origine après la construction. Utilisez `npm run build` pour les modifications qui affectent le tableau de bord UI ou pour la validation complète de la version ; le profil du contributeur ne remplace pas la version finale.

> **Remarque sur le déploiement de VPS :** le répertoire d'images distantes `/usr/lib/node_modules/omniroute/app/` est inchangé. Les compétences de déploiement y synchronisent le contenu de `dist/`. Seul le chemin de sortie de la build dans le dépôt a été déplacé (`app/` → `dist/`).

URLs par défaut :

- **Tableau de bord** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Flux de travail Git

> ⚠️ **Ne faites JAMAIS de commit directement sur `main`.** Utilisez toujours des branches de fonctionnalités.
>
> **Base de la PR :** ciblez la branche `release/vX.Y.Z` active (et non `main`). Consultez
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md) pour en savoir plus sur le
> modèle avec une branche par version et une balise lors de la livraison.

```bash
# Créez une branche à partir de la pointe de la version active (exemple : release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... apportez vos modifications ...
git commit -m "feat: décrivez votre modification"
git push -u origin feat/your-feature-name
# Ouvrez une Pull Request avec base = release/v3.8.49
```

### Nommage des branches

| Préfixe     | Objectif                          |
| ----------- | --------------------------------- |
| `feat/`     | Nouvelles fonctionnalités         |
| `fix/`      | Corrections de bogues             |
| `refactor/` | Restructuration du code           |
| `docs/`     | Modifications de la documentation |
| `test/`     | Ajouts/corrections de tests       |
| `chore/`    | Outillage, CI, dépendances        |

### Messages de commit

Suivez la convention [Conventional Commits](https://www.conventionalcommits.org/) :

```
feat: ajouter un disjoncteur pour les appels aux fournisseurs
fix: résoudre un cas limite de validation du secret JWT
docs: mettre à jour SECURITY.md avec la protection des PII
test: ajouter des tests unitaires d’observabilité
refactor(db): regrouper les tables de limitation de débit
```

Périmètres (v3.8) : `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## Exécution de tests

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

Notes de couverture :

- `npm run test:coverage` efface `coverage/` avant d'exécuter `c8`. Il mesure la couverture des sources pour la suite de tests unitaires principale, exclut `tests/**` et inclut `open-sse/**`.
- Ses drapeaux `--check-coverage` appliquent 60% statements/lines/functions/branches. C'est le plancher absolu de la Hard Rule 9 dans [`AGENTS.md`](../../../AGENTS.md), pas la barre qui décide d'une pull request.
- La barre de blocage est le cliquet de couverture : les métriques `coverage.*` dans [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json), jugées par le CI** Couverture** vérifier. Lisez les valeurs actuelles de ce fichier, pas d'un document : la version les resserre avec `npm run quality:ratchet -- --update`. Une course qui dépasse le plancher de 60 % peut toujours échouer.
- Sur une machine de développement typique, le `npm run test:coverage` monolithique peut ne pas se terminer. L'ensemble de la suite écrit des dizaines de gigaoctets de couverture V8 brute, et `c8` plie tout cela à la fin de l'exécution. CI ne l'exécute pas de cette façon. Chaque fragment d'unité replie sa propre couverture et la tâche de couverture combine les résultats de la fragmentation en un seul rapport ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), sections « Couverture unitaire : fusionnée par fragment » et « Le cliquet de couverture s'exécute dans `test-coverage`»).
- Pour lire le résultat qui décide d'une pull request, ouvrez son** Couverture** vérifier. Le résumé de la tâche contient le rapport de couverture et le résultat du ratchet, et l'artefact `coverage-report` contient `coverage-summary.json` et `coverage-report.md`. Le travail s'exécute uniquement lorsque chaque fragment d'unité a été exécuté et réussi. Sur un brouillon de demande d'extraction, sur une demande d'extraction, le CI est classé comme n'ayant aucun changement de code, ou après un fragment rouge,** Couverture** s'affiche comme ignoré, sans résumé ni artefact. Sur une demande d'extraction non brouillon qui modifie le code et a été ouverte à partir d'une branche de ce référentiel, le** Commentaire sur la couverture PR** job publie le rapport sous forme de commentaire. Lorsque la couverture n'a pas été exécutée, ce commentaire indique que l'artefact de couverture n'était pas disponible.
- Si un PR modifie le code de production dans `src/`, `open-sse/`, `electron/` ou `bin/`, il doit ajouter ou mettre à jour des tests automatisés dans le même PR
- `npm run coverage:report` imprime le rapport détaillé fichier par fichier de la dernière analyse de couverture
- `npm run test:coverage:legacy` préserve l'ancienne métrique pour une comparaison historique
- Voir `docs/ops/COVERAGE_PLAN.md` pour la feuille de route d'amélioration progressive de la couverture

### Exigences de la demande de tirage

Avant d'ouvrir un PR, utilisez le [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md) pour exécuter la boucle ciblée pour ce que vous avez modifié. La suite complète d'unités (partagée dans CI, voir [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, le plancher de couverture et le cliquet (voir "Notes de PR " ci-dessus) et la version de production sont sous la responsabilité #8084CI—

- Exécutez les fichiers de test qui couvrent votre modification : `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- Exécuter `npm run lint`
- Inclure ou mettre à jour les tests automatisés dans le même PR chaque fois que le code de production change
- Dans les fichiers `node:test`, placez chaque `await` de niveau supérieur (tel que `await import(...)`) avant le premier `test()` / `describe()`: sous `--test-force-exit`, les tests enregistrés après ne peuvent jamais s'exécuter en silence (#18045; appliqué par `npm run check:test-tla-order`)
- Incluez les fichiers de test modifiés ou ajoutés dans la description PR lorsque le code de production a changé
- Vérifiez le résultat SonarQube sur le PR lorsque les secrets du projet sont configurés dans CI

Statut actuel des tests :** 122 fichiers de tests unitaires** revêtement:

- Fournisseurs de traducteurs et conversion de format
- Limitation de débit, disjoncteur et résilience
- Cache sémantique, idempotence, suivi des progrès
- Opérations et schéma de base de données (21 modules DB )
- flux OAuth et authentification
- validation du point de terminaison API (Zod v4)
- outils de serveur MCP et application de la portée
- Systèmes de mémoire et de compétences

---

## Style du code

- **ESLint** — Exécutez `npm run lint` avant de valider
- **Prettier** — Formatage automatique via `lint-staged` lors de la validation (2 espaces, points-virgules, guillemets doubles, largeur de 100 caractères, virgules finales es5)
- **TypeScript** — Tout le code de `src/` utilise `.ts`/`.tsx` ; `open-sse/` utilise `.ts`/`.js` ; documentez avec TSDoc (`@param`, `@returns`, `@throws`)
- **Pas de `eval()`** — ESLint applique `no-eval`, `no-implied-eval`, `no-new-func`
- **Validation Zod** — Utilisez des schémas Zod v4 pour valider toutes les entrées d’API
- **Nommage** : fichiers = camelCase/kebab-case, composants = PascalCase, constantes = UPPER_SNAKE

### Gestion des erreurs / blocs catch vides

Ne laissez jamais un `catch` sans explication. Classez-le dans l’une des deux catégories suivantes (cela rend opérationnelle la règle stricte « ne jamais ignorer silencieusement les erreurs dans les flux SSE ») :

- **Intentionnel (notre propre nettoyage/télémétrie au mieux)** — un échec est ici attendu et
  sans conséquence ; ajoutez un commentaire d’une ligne expliquant la raison, sans journalisation (la journalisation à chaque requête est précisément le bruit que cette convention vise à éviter).

  ```ts
  } catch {} // la fermeture d’un contrôleur déjà fermé après la déconnexion du client est attendue
  ```

- **À journaliser (code externe/fourni par l’appelant, ou lorsque l’erreur ignorée modifie le flux de contrôle)** — conservez
  le bloc catch (ne le laissez jamais interrompre le flux), mais émettez un `console.debug`/`warn` contextuel afin que
  l’échec puisse être détecté.

  ```ts
  } catch (e) {
    console.debug("[STREAM] erreur du rappel onFailure :", e);
  }
  ```

Consultez `open-sse/utils/stream.ts` et `open-sse/utils/streamHandler.ts` pour des exemples d’application.

---

## Structure du projet

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## Ajout d’un nouveau fournisseur

### Étape 1 : Enregistrer les constantes du fournisseur

Ajoutez-les à `src/shared/constants/providers.ts` — elles sont validées par Zod au chargement du module.

### Étape 2 : Ajouter un exécuteur (si une logique personnalisée est nécessaire)

Créez un exécuteur dans `open-sse/executors/your-provider.ts` en étendant l’exécuteur de base.

### Étape 3 : Ajouter un traducteur (si le format n’est pas celui d’OpenAI)

Créez des traducteurs de requêtes/réponses dans `open-sse/translator/`.

### Étape 4 : Ajouter une configuration OAuth (si le fournisseur utilise OAuth)

Ajoutez les identifiants OAuth dans `src/lib/oauth/constants/oauth.ts` et le service dans `src/lib/oauth/services/`.

Si le fournisseur en amont distribue un client_id/secret OAuth public ou une clé d’API Web Firebase dans son CLI public ou son bundle de navigateur, **ne l’intégrez pas** sous forme de chaîne littérale. Utilisez `resolvePublicCred()` depuis `open-sse/utils/publicCreds.ts` et ajoutez une entrée d’octets masquée à `EMBEDDED_DEFAULTS`. Le processus obligatoire complet est documenté dans [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md).

Dans les gestionnaires/exécuteurs, les messages d’erreur transmis au client doivent passer par `buildErrorBody()` / `sanitizeErrorMessage()` depuis `open-sse/utils/error.ts` — ne placez jamais directement `err.stack` ou `err.message` dans le corps d’une réponse. Consultez [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### Étape 5 : Enregistrer les modèles

Ajoutez les définitions des modèles dans `open-sse/config/providerRegistry.ts`.

### Étape 6 : Ajouter des tests

Écrivez des tests unitaires dans `tests/unit/` couvrant au minimum :

- L’enregistrement du fournisseur
- La traduction des requêtes/réponses
- La gestion des erreurs

---

## Réparer un forfait gratuit en 10 minutes

1. Ouvrez la page officielle du fournisseur. Copiez la phrase ou le champ JSON qui montre le changement.
2. Trouvez la ligne dans `open-sse/config/freeModelCatalog.data.ts`. Mettez à jour `monthlyTokens`, `freeType` ou IDs selon vos besoins. Mettez à jour le commentaire `// evidence:` avec le URL, la date et le devis. Définissez `FREE_CATALOG_CURATED_AT` sur la date à laquelle vous avez vérifié la source.
3. Pour une ligne qui accorde toujours un accès gratuit, exécutez l'assistant avec le fournisseur et le modèle mis à jour IDs et la source officielle URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   Ajoutez le JSON au tableau `evidence` dans `config/quality/free-catalog-evidence.json`, en remplaçant toute entrée pour cette ligne. Remplissez chaque `TODO` avec l'extrait source si demandé, un résumé, les limitations et votre nom ou identifiant GitHub. Supprimez l'ancienne clé de la ligne de `debt` si elle est présente. Supprimez les enregistrements obsolètes du modèle IDs qui ont été supprimés, renommés ou marqués `discontinued`.

4. Dans le même PR, mettez à jour la sonde du fournisseur dans `scripts/quality/catalog-drift/manifest.json`. Mettez à jour la phrase attendue ou l'assertion JSON, `excerpt.sha256_16` et `backs` le cas échéant. Ajoutez une sonde si le fournisseur n'en a pas. Utilisez un GET public sur une page ou API sur le propre domaine du fournisseur. Si la source d'aujourd'hui contredit le catalogue et que le correctif doit attendre, ne modifiez pas `backs` pour le masquer. Dites-le dans le numéro et dans la description PR. Si la sonde détecte toujours le même changement après la clôture d'un problème, le détecteur indique que la sonde voit toujours l'ancienne ligne de base.
5. Exécutez les deux vérifications.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. Ouvrez le PR et ajoutez `Closes #<issue>` à sa description.

[Signalez un changement vers un forfait gratuit](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). Lorsque l'écriture de problèmes est activée, le détecteur quotidien ouvre les problèmes `catalog-drift` que tout le monde peut détecter.

---

## Liste de contrôle des demandes de tirage

- [ ] Les tests réussissent (`npm test`)
- [ ] Passes de peluchage (`npm run lint`)
- [ ] La construction réussit (`npm run build`)
- [ ] types TypeScript ajoutés pour les nouvelles fonctions et interfaces publiques
- [ ] Pas de secrets codés en dur ni de valeurs de secours
- [ ] Informations d'identification publiques en amont intégrées via `resolvePublicCred()` (voir [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md) ), jamais sous forme de littéraux
- [ ] Les réponses d'erreur transitent par `buildErrorBody()` / `sanitizeErrorMessage()` — aucune trace de pile brute dans les corps de réponse (voir [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md) )
- [ ] Les commandes Shell (`exec` / `spawn`) transmettent les valeurs d'exécution via `env`, et non via une interpolation de chaîne
- [ ] Toutes les entrées validées avec les schémas Zod
- [ ] Journal des modifications** fragment** ajouté sous `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md` pour les modifications destinées aux utilisateurs (voir [`changelog.d/README.md`](../../../changelog.d/README.md) ) — do** pas** éditez directement `CHANGELOG.md` ; les fragments sont regroupés au moment de la sortie et ne sont jamais en conflit entre PRs
- [ ] Documentation mise à jour (le cas échéant)
- [ ] Aucune nouvelle alerte CodeQL /Secret-Scanning ouverte, ou chacune d'entre elles est rejetée avec une justification technique faisant référence à la documentation `docs/security/` correspondante.
- [ ] Routes qui génèrent des processus enfants (`/api/mcp/`, `/api/cli-tools/runtime/`) classés comme `isLocalOnlyPath()` dans `src/server/authz/routeGuard.ts` — voir [Hard Rule #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] Aucune bande-annonce AI/bot `Co-authored-by` dans les messages de validation (Hard Rule #16) Les collaborateurs humains — dont le travail est réutilisé sont crédités de bandes-annonces `Co-authored-by: Name <email>` standard

---

## Publication

Les publications sont gérées via le workflow `/generate-release`. Lorsqu’une nouvelle version GitHub est créée, le package est **automatiquement publié sur npm** via GitHub Actions.

Pour les déploiements sur VPS, utilisez `npm run build:release` (et non `npm run build`) — cette commande effectue une reconstruction complète à partir de zéro, assemble le bundle dans `dist/` et écrit le fichier sentinelle `dist/BUILD_SHA`.
Utilisez ensuite les skills `/deploy-vps-*-cc`, qui synchronisent `dist/` avec le répertoire distant `app/` via rsync.

---

## Obtenir de l'aide

- **Architecture** : Voir [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **Référence API** : Voir [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **Documents de sécurité** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **Documents opérationnels** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **Problèmes** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
