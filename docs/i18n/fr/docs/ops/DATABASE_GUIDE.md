# Database Schema & Operations Guide (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/DATABASE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/DATABASE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/DATABASE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/DATABASE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/DATABASE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/DATABASE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/DATABASE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/DATABASE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/DATABASE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/DATABASE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/DATABASE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/DATABASE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/DATABASE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/DATABASE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/DATABASE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/DATABASE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/DATABASE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/DATABASE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/DATABASE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/DATABASE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/DATABASE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/DATABASE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/DATABASE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/DATABASE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/DATABASE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/DATABASE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/DATABASE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/DATABASE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/DATABASE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/DATABASE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/DATABASE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/DATABASE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/DATABASE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/DATABASE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/DATABASE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/DATABASE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/DATABASE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/DATABASE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/DATABASE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/DATABASE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/DATABASE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/DATABASE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/DATABASE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/DATABASE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/DATABASE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/DATABASE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/DATABASE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/DATABASE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/DATABASE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/DATABASE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/DATABASE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/DATABASE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/DATABASE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/DATABASE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/DATABASE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/DATABASE_GUIDE.md)

---

> **TL;DR** : OmniRoute utilise**SQLite avec la journalisation WAL** comme magasin principal, avec**AES-256-GCM** chiffrement au repos pour les champs sensibles. Ce guide couvre le schéma, les migrations, backup/recovery et les runbooks opérationnels.

**Sources :**

- `src/lib/db/core.ts` — singleton + SCHEMA_SQL (tables de base)
- migrations versionnées `src/lib/db/migrationRunner.ts` —
- `src/lib/db/migrations/` — versionné fichiers SQL
- aides au chiffrement `src/lib/db/encryption.ts` —
- `src/lib/db/backup.ts` — sauvegarde export/import
- `src/lib/db/healthCheck.ts` — diagnostic de santé

---

## Pourquoi SQLite ?

OmniRoute a choisi SQLite plutôt que PostgreSQL/MySQL pour plusieurs raisons :

| Facteur          | SQLite                                        | PostgreSQL                                       |
| ---------------- | --------------------------------------------- | ------------------------------------------------ |
| **Déploiement**  | Intégré — aucun serveur distinct              | Nécessite la configuration d’un serveur          |
| **Chiffrement**  | Couche applicative (AES-256-GCM)              | TDE intégré                                      |
| **Performances** | Plus rapide pour les charges faibles/moyennes | Meilleur pour les écritures simultanées massives |
| **Concurrence**  | Le mode WAL autorise les lectures simultanées | MVCC complet                                     |
| **Sauvegarde**   | Copie d’un fichier unique                     | `pg_dump` ou instantané du système de fichiers   |
| **Cas d’usage**  | Installation par utilisateur, intégrée        | SaaS mutualisé                                   |

Pour les déploiements **mono-utilisateur et à instance unique** (le principal cas d’usage d’OmniRoute), SQLite est plus simple et plus rapide.

### Journalisation WAL

`core.ts` ouvre la base de données en **mode WAL (Write-Ahead Logging, journalisation anticipée)** :

```ts
// src/lib/db/core.ts
db.pragma("journal_mode = WAL");
db.pragma("busy_timeout = 2000");
db.pragma("synchronous = NORMAL");
db.pragma(`cache_size = -${DEFAULT_DATABASE_SETTINGS.optimization.cacheSize}`);
```

WAL permet des **lectures simultanées** pendant les écritures — un point important pour le tableau de bord, qui exécute des requêtes pendant l’enregistrement des requêtes entrantes.

La taille par défaut du cache est de **65 536 Kio (64 Mio)**. SQLite interprète une valeur négative de
`cache_size` comme une limite supérieure approximative exprimée en Kio et alloue les pages à la demande.
**Paramètres > Système et stockage > Taille du cache** accepte des valeurs entières comprises entre **1 et
1 000 000 Kio** ; l’enregistrement du paramètre l’applique à la connexion active à la base de données,
et OmniRoute restaure la valeur persistée au démarrage.

---

## Emplacement de la base de données

Le fichier SQLite est stocké à l’emplacement suivant :

| SE      | Chemin                                                   |
| ------- | -------------------------------------------------------- |
| Linux   | `~/.omniroute/storage.sqlite`                            |
| macOS   | `~/.omniroute/storage.sqlite`                            |
| Windows | `%USERPROFILE%\.omniroute\storage.sqlite`                |
| Docker  | `/app/data/storage.sqlite` (configurable via `DATA_DIR`) |

Fichiers associés :

- `storage.sqlite-wal` — journal d’écriture anticipée
- `storage.sqlite-shm` — fichier de mémoire partagée
- `call_logs/` — artefacts des charges utiles des requêtes (si activé)

**Remplacer l’emplacement :**

```bash
DATA_DIR=/custom/path omniroute
```

---

## Architecture des modules de domaine

Le code de la base de données OmniRoute réside dans les modules TypeScript de niveau supérieur dans `src/lib/db/`. Chaque module de domaine :

- Possède une ou plusieurs tables spécifiques
- Exporte les fonctions CRUD tapées
- Ne touche jamais les tables d'un autre module
- Utilise `getDbInstance()` depuis `core.ts` pour accéder au DB

### Modules DB de niveau supérieur

Vous trouverez ci-dessous un échantillon de modules de base ; voir le répertoire `src/lib/db/` pour la liste complète :

| Module                  | Tableaux                                                       | Responsabilité                                                                            |
| ----------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `providers.ts`          | `provider_connections`                                         | enregistrement et informations d'identification du fournisseur de clés OAuth/API          |
| `models.ts`             | `key_value` (données du modèle)                                | Définitions de modèles, capacités, tarification                                           |
| `combos.ts`             | `combos`                                                       | Configurations et commande de routage combiné                                             |
| `apiKeys.ts`            | `api_keys`                                                     | Cycle de vie des clés API, portées, suivi des quotas                                      |
| `settings.ts`           | `key_value`, `api_keys`, `combos`                              | Configuration du système et magasin KV partagé                                            |
| `backup.ts`             | —                                                              | Sauvegarder les opérations export/import                                                  |
| `proxies.ts`            | `proxy_registry`, `proxy_assignments`, `provider_connections`  | Configurations de proxy et règles de routage                                              |
| `prompts.ts`            | `prompt_templates`                                             | Modèles d'invite réutilisables, gestion des versions                                      |
| `webhooks.ts`           | `webhooks`                                                     | Abonnements et journaux de webhooks basés sur des événements                              |
| `detailedLogs.ts`       | `request_detail_logs`                                          | Journalisation d'audit par demande (facultatif, volume élevé)                             |
| `domainState.ts`        | `domain_*`                                                     | Budgets de domaine, disjoncteurs, verrouillages, chaînes de secours, historique des coûts |
| `registeredKeys.ts`     | `registered_keys`, `account_key_limits`, `provider_key_limits` | Clés API sur liste blanche pour MCP/A2A                                                   |
| `quotaSnapshots.ts`     | `quota_snapshots`                                              | Utilisation historique des quotas                                                         |
| `modelComboMappings.ts` | `model_combo_mappings`                                         | Mapper les modèles aux valeurs par défaut combinées                                       |
| `cliToolState.ts`       | `cli_tool_state`                                               | État persistant spécifique à la CLI                                                       |
| `encryption.ts`         | —                                                              | Aides pour les champs encrypting/decrypting                                               |
| `readCache.ts`          | —                                                              | Cache en mémoire pour les opérations nécessitant beaucoup de lecture                      |
| `secrets.ts`            | `key_value` (entrées cryptées)                                 | Stockage secret crypté                                                                    |
| `stateReset.ts`         | —                                                              | état Wipe/reset DB pour les tests                                                         |
| `contextHandoffs.ts`    | `context_handoffs`                                             | Contexte de session pour le transfert d'agent                                             |
| `usage*.ts`             | `usage_history`, `call_logs`, `proxy_logs`                     | Suivi de l'utilisation                                                                    |
| `compression*.ts`       | `compression_settings`, `compression_combos`                   | Configuration de compression                                                              |

### Limites des modules

Une règle architecturale fondamentale :** les modules n'accèdent pas directement aux tables des autres** . Pour travailler avec les données d'un autre module, importez la fonction de ce module.

```ts
// ❌ WRONG: direct SQL from another module
db.prepare("SELECT * FROM provider_connections").all();

// ✅ RIGHT: use the providers module function
import { listProviders } from "@/lib/db/providers";
const providers = await listProviders();
```

Cette règle est appliquée par la révision du code — il n'y a pas de vérification statique, mais les violations sont signalées.

---

## Schéma de base

`core.ts` définit les tables de base dans `SCHEMA_SQL` et les crée lors de l'ouverture de la base de données, avant l'exécution des migrations. La migration `001_initial_schema.sql` est donc enregistrée comme déjà appliquée.

### Tableaux de base

| Tableau                    | But                                         | Colonnes clés                                                           |
| -------------------------- | ------------------------------------------- | ----------------------------------------------------------------------- |
| `provider_connections`     | Identifiants du fournisseur (cryptés)       | `id`, `provider`, `auth_type`, `api_key`, `is_active`                   |
| `provider_nodes`           | Informations de routage du nœud fournisseur | `id`, `type`, `name`, `base_url`, `created_at`                          |
| `key_value`                | Magasin général KV                          | `namespace`, `key`, `value`                                             |
| `combos`                   | Définitions des combos de routage           | `id`, `name`, `data`, `sort_order`                                      |
| `api_keys`                 | clés API pour la passerelle                 | `id`, `name`, `key`, `machine_id`, `allowed_models`                     |
| `db_meta`                  | Métadonnées de la base de données           | `key`, `value`                                                          |
| `usage_history`            | Demander des enregistrements d'utilisation  | `id`, `provider`, `model`, `tokens_input`, `tokens_output`, `timestamp` |
| `call_logs`                | Demander des charges utiles et des réponses | `id`, `timestamp`, `status`, `model`, `provider`, `latency_ms`          |
| `proxy_logs`               | Journaux de demandes de proxy               | `id`, `timestamp`, `proxy_type`, `status`, `provider`                   |
| `domain_fallback_chains`   | Chaînes modèle-fournisseur                  | `model`, `chain`                                                        |
| `domain_budgets`           | Budgets de dépenses par domaine             | `api_key_id`, `daily_limit_usd`, `warning_threshold`, `reset_interval`  |
| `domain_budget_reset_logs` | Historique de réinitialisation du budget    | `id`, `api_key_id`, `reset_interval`, `previous_spend`, `reset_at`      |
| `domain_cost_history`      | Suivi des coûts par domaine                 | `id`, `api_key_id`, `cost`, `timestamp`                                 |
| `domain_lockout_state`     | État limite de débit de domaine             | `identifier`, `attempts`, `locked_until`                                |
| `domain_circuit_breakers`  | État du disjoncteur par domaine             | `name`, `state`, `failure_count`, `last_failure_time`                   |
| `semantic_cache`           | cache de réponses LLM                       | `id`, `signature`, `model`, `prompt_hash`, `response`                   |
| `quota_snapshots`          | Instantanés historiques des quotas          | `id`, `provider`, `connection_id`, `window_key`, `remaining_percentage` |
| `key_templates`            | modèles de clés API                         | `id`, `name`, `revision`, `schema_version`, `policy`                    |

### Tables supplémentaires (ajoutées par des migrations ultérieures)

Les migrations ultérieures ajoutent des tables telles que :

- `cli_tool_state` (migration 011) état de l'outil — CLI
- `mcp_*` tables — audit du serveur MCP
- `a2a_*` tables — A2A état de la tâche
- `usage_*` tables suivi de l'utilisation —
- `plugin_*` tables système de plugin —
- `skill_executions` — historique d'exécution des compétences
- tables `memory_*` système de mémoire —
- tables `compression_*` système de compression —
- `webhook_*` tables journal de livraison du webhook —
- `acp_*` tables Protocole client de l'agent —
- tables `oneproxy_*` marché — 1proxy
- Liaisons de portée du proxy `proxy_assignments` —
- métadonnées des artefacts du journal des appels `detailed_call_artifacts` —
- audit d'alerte de quota `quota_alert_history` —
- Code de commande `command_code_auth_sessions` — sessions OAuth

La liste complète des tables est dans `src/lib/db/migrations/`.

---

## Migrations

OmniRoute utilise** migrations versionnées et idempotentes** en `src/lib/db/migrations/`. Chaque migration est un seul fichier SQL. Deux formats de dénomination coexistent ; la version enregistrée dans `_omniroute_migrations` est le préfixe numérique.

### Dénomination des migrations

| Format                                              | Exemple                              | Utilisé pour                                                                                                                                                                 |
| --------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NNN_description.sql` (exactement 3 chiffres)       | `241_seen_models.sql`                | L'ancienne série `001`–`241`. Gelé à l'arrivée du format d'horodatage (`240` et `241` ont été fusionnés juste avant) : aucun nouveau fichier ne reçoit de numéro séquentiel. |
| `YYYYMMDDHHMMSS_description.sql` (14 chiffres, UTC) | `20261113120000_add_usage_index.sql` | Chaque migration créée à partir du 2026-11-13.                                                                                                                               |

Pourquoi ce changement : avec les nombres séquentiels, PRs parallèles sélectionnaient le même numéro suivant et tous sauf un devaient renuméroter avant de fusionner. Un horodatage UTC donne à chaque PR sa propre version.

Règles pour le format d'horodatage (appliquées par `npm run check:migration-numbering`, partagées avec le générateur dans `scripts/check/lib/migrationNaming.mjs`) :

- L'horodatage est une date et une heure UTC réelles, pas plus tôt que `20261113000000` et pas plus de 10 minutes dans le futur.
- La description est `snake_case` minuscule commençant par une lettre (`a-z`, `0-9`, un seul `_` entre les mots), d'un maximum de 80 caractères.
- Deux fichiers avec le même horodatage constituent un doublon.
- La règle de non-espacement s'applique uniquement aux anciennes séries : chaque nombre de `001` à `241` doit exister, à l'exception des espaces connus `026`, `055` et `121`. La suppression de `241` (ou de tout ancien fichier) fait échouer la porte. `001` et `241` ne peuvent jamais être ajoutés à la liste autorisée `KNOWN_GAPS`. Les fichiers horodatés ne créent jamais d’espace.
- Chaque entrée dans `src/lib/db/migrations/` doit être un fichier normal avec un nom `.sql` minuscule valide. Un répertoire, un lien symbolique, un fichier `.SQL` ou `.sql.bak`, un fichier caché ou un nom avec un espace échoue à la porte, car le coureur l'ignorerait silencieusement ou planterait au démarrage.

**Appliquer la commande.** Le coureur trie par la valeur numérique du préfixe, pas par texte : les anciens fichiers `001`–`241` d'abord, puis les fichiers horodatés dans l'ordre d'horodatage, puis tous les répertoires avec espace de noms enregistrés avec `OMNIROUTE_EXTRA_MIGRATIONS_DIRS` (versions telles que `ee-001`). Une migration en attente est tout fichier dont la version n'est pas dans `_omniroute_migrations`, donc une migration à partir d'une ancienne branche qui fusionne après une plus récente s'applique toujours aux bases de données existantes.

**L'horodatage correspond à l'ordre de création et non à l'ordre de fusion.** Si votre migration dépend d'une table ou d'une colonne créée par une migration avec un** plus récent** horodatage (par exemple, celui d'un autre PR qui a fusionné en premier), une nouvelle base de données exécuterait la vôtre en premier et échouerait. Pendant que votre PR est toujours ouvert, régénérez le nom du fichier avec `npm run db:new-migration` afin qu'il obtienne un horodatage plus récent, ou rendez-le indépendant. `npm run test:migrations:fresh` applique chaque migration à une base de données vide et l'attrape.

### Une migration fusionnée n'est jamais supprimée ni renommée

Une fois qu'un fichier de migration se trouve sur une branche de version ou `main`, il a déjà été exécuté sur les bases de données homologues et de développement, sur les installations VPS et dans la synchronisation Enterprise. Dès lors :

- **Ne le supprimez jamais.** Les nouvelles installations perdraient leur schéma tandis que les bases de données mises à niveau le conserveraient.
- **Ne le renommez jamais.** La version dans `_omniroute_migrations` ne correspondrait plus à un fichier, donc chaque base de données qui l'appliquait déjà l'exécuterait à nouveau. SQL non idempotent duplique ensuite les données ou arrête le démarrage.
- **Besoin d'un schéma différent ?** Créez une nouvelle migration avec `npm run db:new-migration`.

Renommer n'est sûr que pour un fichier qui n'a pas encore été fusionné, ce à quoi font référence les indications de la porte. Une balise de version ne change rien ici : chaque poussée vers une branche `release/v*` publie l'image Docker `:next` et s'exécute sur l'homologue, les installations VPS et la synchronisation Enterprise, donc une migration fusionnée s'est exécutée sur de vraies bases de données avant qu'une balise `vX.Y.Z` n'existe. La porte échoue à chaque suppression d'un fichier de base, balisé ou non.

- **Annulation d'une migration fusionnée.** Un `git revert` qui supprime le fichier échoue à la porte. Conservez le fichier et annulez son schéma dans une nouvelle migration : `npm run db:new-migration -- <description>`, avec `DROP TABLE IF EXISTS`, `DROP INDEX IF EXISTS` et ainsi de suite. Les bases de données mises à niveau et fraîches se terminent alors par le même schéma.
- **Le seul renom accepté : une entrée de compatibilité et un contenu identique.** Si un fichier fusionné doit être déplacé (par exemple, deux fichiers fusionnés partagent un horodatage et le runner s'arrête avec une collision de version), renommez le dernier sans toucher à son SQL et ajoutez `{ fromVersion, fromName, toVersion, toName }` à `RENAMED_MIGRATION_COMPATIBILITY` dans `src/lib/db/migrationRunner/constants.ts`. Les bases de données qui appliquaient l'ancienne version voient leur ligne `_omniroute_migrations` déplacée au lieu de réexécuter le fichier. La porte avertit d'un tel changement de nom et exécute toujours la vérification de commutation, quel que soit le nouvel horodatage : les nouvelles installations appliquent le fichier à sa nouvelle position, les bases de données mises à niveau ne le font pas, alors choisissez un nouvel horodatage proche de l'ancien. La porte échoue au changement de nom si le contenu a changé (un changement de schéma est toujours effectué dans une nouvelle migration) ou si le fichier cible de l'entrée n'est pas sur le disque.
- **Ne renommez jamais dans le même horodatage.** Un changement de nom qui conserve l'horodatage et modifie uniquement la description échoue à la porte, avec ou sans entrée. Avec une entrée dont `toVersion` est égal à son `fromVersion`, le coureur supprime l'ancienne ligne `_omniroute_migrations` et applique à nouveau le fichier sur chaque base de données qui l'a déjà exécuté. Sans entrée, le runner ne suit que la version : il ignore le fichier dans ces bases de données (le nouveau contenu n'y est jamais exécuté) et enregistre une erreur de renumérotation à chaque démarrage. Utilisez un autre horodatage plus une entrée de compatibilité, ou conservez le nom.
- **La porte vérifie que le fichier renommé ne s'exécute pas à nouveau.** Pour chaque changement de nom couvert, la porte transmet le nouveau nom de fichier au contrôle de commutation avec `--must-not-apply`. La vérification démarre la base de données mise à niveau avec le véritable exécuteur, et si l'exécuteur applique à nouveau ce fichier (par exemple, parce que l'entrée a une version ou un nom incorrect, ou parce que l'analyseur de texte de la porte lit `constants.ts` différemment de TypeScript), la porte échoue avec `migration renomeada rodaria de novo` et vous demande de vérifier les anciennes et nouvelles versions et noms de l'entrée.

### Ce que la porte vérifie par rapport à la base

Lors des exécutions de requêtes d'extraction et de file d'attente de fusion, `npm run check:migration-numbering` compare `src/lib/db/migrations/` sur le disque avec le même répertoire sur la branche de base. La base est, dans cet ordre : `--base-latest-tag`, `--base <ref>`, la variable `MIGRATION_BASE_REF` ou, lorsque `GITHUB_EVENT_NAME` est `pull_request`, `pull_request_target` ou `merge_group`, le premier parent de la validation de fusion, le `merge_group.base_sha` de la charge utile de l'événement, ou `git merge-base HEAD origin/$GITHUB_BASE_REF`. Dans une demande d'extraction ou une exécution de file d'attente de fusion sans base résoluble, la porte échoue. En dehors CI sans `--base`, il imprime `comparação com a base: pulada (sem --base)` et ignore ces règles.

`--base-latest-tag` se compare à la balise de version la plus récente (`vX.Y.Z` dans l'ordre semver ; les balises suffixées telles que les nocturnes ne comptent pas) qui se trouve dans l'histoire de `HEAD`, avec les mêmes règles que `--base`. Release-Green (`scripts/quality/validate-release-green.mjs`) exécute la porte de cette façon, car les exécutions push et planifiées n'ont pas de base de demande d'extraction et une fusion peut atterrir sans une nouvelle exécution CI. Sans balise de version dans l'historique, la porte échoue ; exécutez `git fetch --tags` (dans CI, `actions/checkout` avec `fetch-depth: 0` apporte les balises).

| Modification sur la pull request                                                                                        | Résultat                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Un fichier qui existe sur la base est renommé, avec une entrée `RENAMED_MIGRATION_COMPATIBILITY`                        | **Avertissement** si le contenu est identique, et que le contrôle de commutation s'exécute quel que soit le nouvel horodatage ; il échoue si la nouvelle position modifie le schéma final (annulez le changement de nom ou choisissez un autre nouvel horodatage là où il fait la navette) ou si le coureur applique à nouveau le fichier renommé sur une base de données mise à niveau.** Échec** si le contenu change. |
| Un fichier qui existe sur la base est renommé en gardant son horodatage (seule la description change)                   | **Échec** , avec ou sans entrée : le coureur l'appliquerait à nouveau (avec l'entrée) ou l'ignorerait par version (sans une). Utilisez un autre horodatage plus une entrée de compatibilité, ou conservez le nom.                                                                                                                                                                                                        |
| Un fichier existant sur la base est supprimé ou renommé sans entrée                                                     | **Échec** , que le fichier soit ou non dans une balise de version. Pour l'annuler, restaurez le fichier avec `git checkout <base> -- src/lib/db/migrations/<file>`; pour rétablir son schéma, ajoutez une nouvelle migration avec `DROP ... IF EXISTS`.                                                                                                                                                                  |
| Un fichier qui existe sur la base a un contenu différent                                                                | **Avertissement** (une annotation `::warning` dans GitHub Actions) et la vérification de commutation s'exécute. Cela échoue si la modification modifie le schéma final, car les bases de données mises à niveau n'appliquent plus le fichier modifié : placez la modification dans une nouvelle migration. Une modification inoffensive (un commentaire, `IF NOT EXISTS`) ne fait qu'avertir.                            |
| Un fichier horodaté est ajouté avec un horodatage pas plus récent que le plus récent de la base                         | Exécute le contrôle de commutation, décrit ci-dessous.                                                                                                                                                                                                                                                                                                                                                                   |
| Un fichier `NNN_` ancien format est ajouté avec un numéro en dessous du fichier ancien format le plus récent de la base | **Échec** , même si `KNOWN_GAPS` est édité dans la même pull request : l'ancienne série est figée, créez la migration avec `npm run db:new-migration`. Les fichiers ancien format au-dessus du plus récent de la base (une pull request `release/v*` vers `main` ) sont acceptés.                                                                                                                                        |
| Un fichier dans le désordre, modifié ou renommé contient des instructions `INSERT`, `UPDATE`, `DELETE` ou `REPLACE`     | **Avertissement** : le contrôle de commutation ne compare pas les données, vérifiez donc si l'ordre dans lequel les bases de données mises à niveau et fraîches l'appliquent modifie le résultat.                                                                                                                                                                                                                        |

Une exécution du contrôle de commutation couvre ensemble les fichiers en panne, les fichiers modifiés et renommés.

Le contrôle de commutation (`scripts/check/migration-commutation.ts`) crée deux bases de données temporaires avec le chemin d'installation réel : un** mis à niveau** un (démarrer avec les migrations de base, puis redémarrer sur le même fichier avec les migrations de la pull request) et un** frais** un (un démarrage avec les migrations de la pull request). Il compare les schémas résultants : tables et colonnes (en ignorant l'ordre des colonnes), les contraintes UNIQUE / PRIMARY KEY et FOREIGN KEY, le texte `CREATE TABLE` normalisé de chaque table (qui couvre les contraintes CHECK, les classements, les colonnes générées et les options de table), les index, les déclencheurs et les vues. Les données des lignes ne sont pas comparées. S'ils correspondent, la porte indique que le fichier est en panne mais fait la navette et passe. S'ils diffèrent, la porte échoue avec la différence et un indice pour le cas : pour un fichier dans le désordre, régénérez son nom avec `npm run db:new-migration`, ce qui est sûr car le fichier n'est pas encore fusionné ; pour un fichier de base modifié, restaurer le contenu de base et placer la modification dans une nouvelle migration ; pour un fichier renommé, annulez le changement de nom ou choisissez un autre nouvel horodatage là où il fait la navette, jamais le même horodatage avec un autre nom. Si la vérification elle-même ne peut pas s'exécuter, la porte échoue dans CI et n'avertit que localement. Pour un fichier de base modifié, la base de données mise à niveau est construite avec le contenu de base de ce fichier, et le deuxième démarrage l'ignore car sa version est déjà enregistrée. Pour un fichier renommé, la base de données mise à niveau est construite avec le fichier sous son ancien nom, et le deuxième démarrage déplace sa ligne `_omniroute_migrations` via l'entrée de compatibilité au lieu de l'exécuter à nouveau ; la porte transmet le nouveau nom avec `--must-not-apply`, donc la vérification échoue si le deuxième démarrage l'applique. Si une migration de demande d'extraction ne parvient pas à s'appliquer sur le chemin mis à niveau, c'est-à-dire après chaque migration de base (qu'elle échoue également ou non lors d'une nouvelle installation), la porte signale `migration do PR não aplica` et vous demande de corriger le SQL par rapport au schéma actuel de la base ; si le fichier dépend d'une autre migration de demande d'extraction avec un horodatage ultérieur, régénérez son nom avec `npm run db:new-migration`.

Pour exécuter la même comparaison localement, transmettez explicitement la base, par exemple `npm run check:migration-numbering -- --base origin/<base-branch>` ou `npm run check:migration-numbering -- --base-latest-tag` pour comparer avec la dernière version.

### Conversion d'une migration `NNN` d'un PR ouvert

Une pull request ouverte avant le commutateur peut toujours contenir un fichier séquentiel tel que `242_add_widgets.sql`. Les anciens nombres au-dessus de `241` sont rejetés, alors convertissez-les avant de fusionner :

1. **Renommez le fichier avec le générateur en conservant la description.** Exécutez `npm run db:new-migration -- <same description>` pour obtenir le nouveau nom, déplacez-y le SQL et supprimez l'ancien fichier `NNN_`. La description doit rester identique : l'entrée de compatibilité ci-dessous y correspond.
2. **Ajoutez une entrée de compatibilité si une base de données persistante exécutait l'ancien numéro.** Si une base de données conservée (homologue, un VPS, la propre installation d'un contributeur) a exécuté une construction du PR avec le fichier `NNN_`, ajoutez `{ fromVersion: "<NNN>", fromName: "<description>", toVersion: "<YYYYMMDDHHMMSS>", toName: "<description>" }` à `RENAMED_MIGRATION_COMPATIBILITY` dans `src/lib/db/migrationRunner/constants.ts`. C'est** requis pour `237` à `241`** : ces emplacements contiennent désormais les fichiers canoniques `237_usage_history_calculated_cost.sql`, `238_codex_connection_fences.sql`, `239_call_logs_pending_detail_index.sql`, `240_provider_node_custom_json_config.sql` et `241_seen_models.sql`, et sans l'entrée, une telle base de données ignore définitivement la migration canonique et exécute à nouveau la migration convertie. Cela fonctionne également pour un emplacement qui reste vide, comme `242`, lorsque la destination est un horodatage. En cas de doute, ajoutez l'entrée. L'endroit où vous l'ajoutez dans le tableau n'a pas d'importance : lorsque l'emplacement cible d'une entrée contient toujours une ligne qu'une autre entrée éloigne (par exemple `237` tenant une ligne PR pendant qu'une ligne `usage_history_calculated_cost` plus ancienne attend de se déplacer dans `237`), le coureur laisse cette entrée attendre que l'emplacement soit libre. Seul un conflit réel, tel qu'un emplacement détenu par une ligne sans mouvement d'entrée, ou deux entrées qui échangent des emplacements, arrête le démarrage avec `Cannot reconcile ...`.
3. **Gardez le SQL idempotent** (`CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `INSERT OR IGNORE`), car la migration convertie peut rencontrer une base de données où son schéma existe déjà.
4. **Déplacez les cas spéciaux liés à la version.** Si le PR a ajouté une casse pour son ancien numéro dans `isSchemaAlreadyApplied()` (`src/lib/db/migrationRunner.ts`) ou dans `OPTIONAL_FTS5_MIGRATION_VERSIONS` (`src/lib/db/migrationRunner/constants.ts`), remplacez la clé par le nouvel horodatage.

`tests/unit/db/codex-fence-migration-rename.test.ts` est un exemple fonctionnel de test pour une migration renommée.

### Rétroportages vers les branches avant le changement

Ne sélectionnez jamais et ne rétroportez jamais un fichier `YYYYMMDDHHMMSS_` vers une branche antérieure au commutateur (par exemple une ancienne branche `release/v*` ). Le coureur y trie les noms de fichiers sous forme de texte, donc un fichier horodaté s'exécuterait entre `201_` et `202_` sur une nouvelle base de données, et l'ancienne porte ne comprend pas les préfixes à 14 chiffres. Sur une telle branche, écrivez la modification en tant que fichier `NNN_` suivant de cette branche, idempotent, donc ce n'est pas une opération lorsque la version horodatée arrive plus tard.

### Comment fonctionnent les migrations

Au démarrage, `migrationRunner.ts`:

1. Crée une table `_omniroute_migrations` si elle n'existe pas
2. Requêtes pour les migrations déjà appliquées
3. Applique toutes les nouvelles migrations dans l'ordre, chacune dans une transaction
4. Enregistre chaque migration appliquée avec horodatage

```ts
// src/lib/db/migrationRunner.ts (simplified)
export async function runMigrations(db: SqliteDatabase, migrationsDir: string) {
  const applied = getAppliedMigrations(db);
  const available = readMigrationFiles(migrationsDir);

  for (const migration of available) {
    if (applied.includes(migration.id)) continue;
    db.transaction(() => {
      db.exec(migration.sql);
      recordAppliedMigration(db, migration.id);
    })();
  }
}
```

### Idempotence

Les migrations doivent être** idempotent** — les exécuter deux fois devrait être un échec :

```sql
-- 004_proxy_registry.sql
CREATE TABLE IF NOT EXISTS proxy_registry (
  id TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  port INTEGER NOT NULL,
  ...
);
```

Utilisez généreusement les clauses `IF NOT EXISTS`, `IF EXISTS` et `OR IGNORE` / `OR REPLACE`.

### Ajouter une nouvelle migration

1. **Créez le fichier avec le générateur** : `npm run db:new-migration -- <description>` (par exemple `npm run db:new-migration -- add combo priority`). Il écrit `src/lib/db/migrations/<YYYYMMDDHHMMSS>_<description>.sql` avec l'heure UTC actuelle et un en-tête de commentaire, avance d'une seconde si cet horodatage est pris et n'écrase jamais un fichier. Ne choisissez pas un numéro à la main.
2. **Utilisez DDL en toute sécurité** : `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN`
3. **Remplissez soigneusement les données** : utilisez `UPDATE ... WHERE ...` pour gérer les lignes existantes
4. **Vérifier l'ordre et le nom** : `npm run test:migrations:fresh` (toutes les migrations sur une base de données vide) et `npm run check:migration-numbering`. Le hook de pré-commit husky exécute `check:migration-numbering` seul lorsque la validation prépare un fichier sous `src/lib/db/migrations/`, donc un nom trié sur le volet ou mal formé (par exemple `242_x.sql`) échoue à la validation localement avec le même message CI imprime. Le hook vérifie uniquement les noms, les doublons et les séries `001`–`241` gelées ; la comparaison avec la base PR (migrations supprimées, renommées ou dans le désordre) fonctionne toujours en CI
5. **Test sur copie** : n'exécutez jamais de migrations non testées en production
6. **Une table créée à partir de code nécessite également une migration** : si un module crée également la table paresseusement (`CREATE TABLE IF NOT EXISTS`, conservé comme chemin d'auto-réparation), une migration doit la créer avec le même DDL. Sinon, une nouvelle installation et une installation mise à niveau se retrouvent avec des schémas différents, selon que ce chemin de code a été exécuté ou non. `tests/unit/db/lazy-table-migration-guard.test.ts` analyse `src/` et `open-sse/` et échoue sur un `CREATE` paresseux sans migration (#20557). Exemple : `src/lib/db/migrations/20261118120853_compression_run_telemetry.sql`.

Exemple:

```sql
-- 20261113120000_add_combo_priority.sql
ALTER TABLE combos ADD COLUMN priority INTEGER DEFAULT 100;
UPDATE combos SET priority = 100 WHERE priority IS NULL;
CREATE INDEX IF NOT EXISTS idx_combos_priority ON combos(priority);
```

> **Modifications rétrocompatibles** (par exemple, supprimer des colonnes) sont délicats. OmniRoute prend NOT il en charge la rétrogradation — une fois la migration appliquée, le changement de schéma est permanent. Planifiez en conséquence.

---

## Chiffrement au repos

Les champs sensibles (clés API, jetons OAuth, chaînes de connexion) sont chiffrés au repos à l'aide de**AES-256-GCM** .

### Comment ça marche

```ts
// src/lib/db/encryption.ts (simplified)
const key = deriveKeyFromPassphrase(passphrase, salt);
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
return { encrypted, iv, authTag };
```

### Où il est utilisé

- `provider_connections.api_key` — chiffré au niveau de l'application
- `provider_connections.access_token`, `refresh_token`, `id_token` — chiffré au niveau de l'application
- entrées `key_value` avec `namespace = "secrets"` — chiffrées au niveau de l'application
- `proxy_registry.password` — chiffré au niveau de l'application
- `webhooks.secret` — chiffré au niveau de l'application (la clé avec laquelle la signature du webhook est créée)

Les mots de passe proxy et les secrets des webhooks sont cryptés lorsqu'ils sont enregistrés avec `STORAGE_ENCRYPTION_KEY` set. Les lignes enregistrées avant la définition de la clé ne sont pas réécrites au démarrage : elles restent en texte brut jusqu'à ce qu'elles soient modifiées et enregistrées à nouveau, et elles continuent de fonctionner entre-temps. Pour chiffrer une ancienne ligne, ouvrez le proxy ou le webhook dans le tableau de bord et enregistrez-le à nouveau.

### Clé de cryptage

La clé de chiffrement est dérivée d'un** phrase secrète** (défini via `STORAGE_ENCRYPTION_KEY` env var) et un** sel** (stocké dans le DB). Les deux sont nécessaires pour décrypter les données.

```bash
# Generate a secure passphrase
openssl rand -hex 32

# Set in .env
STORAGE_ENCRYPTION_KEY=<your-key>
```

> **Critique** : Perdre la clé de cryptage signifie perdre l'accès à toutes les données cryptées.** Sauvegarder la clé séparément de la base de données** .

### Qu'est-ce que NOT crypté

Pour des raisons de performances, les éléments suivants sont stockés en texte brut :

- Noms d’affichage des fournisseurs
- Définitions des modèles (déjà publiques)
- Règles de routage
- Enregistrements d'utilisation (pas PII)

---

## Points d’attention concernant le chiffrement (v3.8.16+)

OmniRoute utilise **`migrateLegacyEncryptedString()`** pour gérer de manière transparente deux mécanismes de chiffrement :

- **Ancien** (avant v3.5.0) : « chiffrement » basé sur XOR (il ne s’agit pas d’un véritable chiffrement)
- **Actuel** : AES-256-GCM avec un vecteur d’initialisation et une balise d’authentification appropriés

L’utilitaire de migration détecte l’ancien format et rechiffre les données avec le nouveau mécanisme lors de la première lecture. Cela signifie que vous pouvez mettre à niveau une ancienne base de données sans perdre les identifiants.

---

## Cache de lecture

Pour les données fréquemment consultées (modèles, fournisseurs, paramètres), `readCache.ts` fournit un **cache en mémoire** :

```ts
// Mis en cache au démarrage, invalidé lors d’une écriture
const providers = await getCachedProviders(); // Rapide, en mémoire
const fresh = await listProviders(); // Lent, interroge la BDD
```

| Entité mise en cache   | Clé de cache   | Durée de vie         |
| ---------------------- | -------------- | -------------------- |
| `models`               | `models:v1`    | Jusqu’à une écriture |
| `provider_connections` | `providers:v1` | Jusqu’à une écriture |
| `settings`             | `settings:v1`  | Jusqu’à une écriture |
| `combos`               | `combos:v1`    | Jusqu’à une écriture |

Le cache est invalidé à chaque écriture dans la table correspondante.

---

## Sauvegarde et récupération

### Sauvegarde manuelle

```bash
# Use the CLI to create a local backup
omniroute backup create --name pre-migration

# Or via the API
curl -X PUT http://localhost:20128/api/db-backups \
  -H "Authorization: Bearer $MANAGEMENT_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name": "pre-migration"}'
```

Le fichier de sauvegarde comprend :

- Toutes les tables DB (sérialisées en JSON)
- Artefacts du journal des appels (base64-encoded, facultatif)
- Paramètres secrets + (cryptés)
- Configuration du plugin

### Restaurer

```bash
# Via CLI
omniroute restore pre-migration

# Via API
curl -X POST http://localhost:20128/api/db-backups \
  -H "Cookie: auth_token=$DASHBOARD_SESSION" \
  -H "Content-Type: application/json" \
  -d '{"backupId": "db_2026-12-31T12-00-00-000Z_manual.sqlite"}'
```

> **Avertissement** : La restauration écrase l'intégralité DB. Arrêtez les clients et tout autre processus utilisant ce répertoire de données, y compris les instances de secours, avant de démarrer une restauration ou une importation de sauvegarde SQLite. Gardez ces processus arrêtés jusqu'à ce que l'opération soit terminée.

La restauration en ligne (`POST /api/db-backups`) et l'importation SQLite (`POST /api/db-backups/import`) renvoient HTTP 409 si elles détectent une autre connexion utilisant la base de données SQLite native en mode WAL (journal à écriture anticipée). Il s'agit d'une vérification au mieux et non d'un verrouillage exclusif lors du remplacement du fichier. Il peut manquer un processus qui a ouvert le fichier mais n'a pas exécuté sa première instruction SQL, ou un processus qui ouvre le fichier après la vérification finale. Il n'est pas disponible pour les fichiers non-WAL ou le pilote `sql.js`. Une restauration ou une importation réussie ne constitue pas une preuve que d'autres processus ont été arrêtés.

### Sauvegardes automatisées

```bash
# Enable automated daily backups via CLI
omniroute backup auto enable --cron "0 2 * * *" --retention 7
```

La planification est exécutée côté serveur par une tâche en arrière-plan qui s'exécute toutes les 30 secondes (par défaut) et évalue l'expression cron par rapport à l'heure du serveur local.

| Variable                                    | Défaut  | Description                                                                                                                            |
| ------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `OMNIROUTE_BACKUP_SCHEDULE_JOB_INTERVAL_MS` | `30000` | Intervalle de coche en ms (min `5000`). Doit être inférieur à 60 s pour atterrir de manière fiable dans la minute cron correspondante. |

### Sauvegarde à chaud SQLite

Pour une sauvegarde sans temps d'arrêt d'un DB en direct :

```bash
sqlite3 ~/.omniroute/storage.sqlite ".backup /backups/omniroute-hot.db"
```

Cela utilise la sauvegarde en ligne SQLite API safe de — pour s'exécuter pendant que OmniRoute est en cours d'exécution.

---

## Optimisation des performances

### Mode WAL

WAL est activé par défaut. Pour les charges de travail à écriture élevée, pensez à :

```sql
PRAGMA wal_autocheckpoint = 1000;  -- Checkpoint every 1000 pages
```

OmniRoute ne définit pas `journal_size_limit`. Un point de contrôle déplace les images WAL dans le fichier principal, mais le fichier WAL conserve sa plus grande taille allouée. Le `OMNIROUTE_WAL_GUARD_MAX_MB` guard avertit et exécute uniquement `wal_checkpoint(RESTART)`, qu'il ignore pendant qu'un contrôle de santé, `VACUUM` ou un lecteur de lecture ouvre le fichier ; ce n'est pas un plafond de la taille d'un disque.

### Index

Index clés de performance (créés automatiquement par les migrations) :

- Recherches de modèles `idx_models_provider` — par fournisseur
- Extension de cible combinée `idx_combo_targets_combo_id` —
- analyse d'utilisation de — `idx_usage_history_api_key_timestamp`
- suivi des quotas `idx_quota_snapshots_api_key_window` —
- `idx_call_logs_timestamp` — requêtes du journal des appels

Pour ajouter un nouvel index, créez une migration :

```sql
-- 023_add_my_index.sql
CREATE INDEX IF NOT EXISTS idx_my_table_my_column ON my_table(my_column);
```

### I/O mappé en mémoire

Pour les très grandes bases de données (> 10 Go), le mappage de la mémoire peut être ajusté via SQLite pragma :

```sql
-- Set via SQLite pragma (adjust in core.ts or runtime)
PRAGMA mmap_size = 268435456;  -- 256MB
```

### Compactage

Les instances OmniRoute de longue durée bénéficient de `VACUUM` occasionnels :

```bash
sqlite3 ~/.omniroute/storage.sqlite "VACUUM;"
```

Exécutez-le mensuellement pendant les fenêtres à faible trafic. (le mode WAL réduit le besoin, mais ne l'élimine pas.)

Le serveur exécute également `VACUUM` lui-même, sur le planning de la page Stockage ou depuis son bouton (`src/lib/db/vacuumScheduler.ts`). Un `VACUUM` complet s'exécute dans un processus enfant, donc les requêtes et `/healthz` continuent de fonctionner, mais SQLite maintient le verrou en écriture jusqu'à la fin :** les écritures échouent entre-temps** , y compris l'historique d'utilisation, les journaux de demandes et les paramètres. A cause de ça :

- Les informations d'identification actualisées, l'utilisation limite des jetons, les dépenses budgétaires et le temps de recharge ou la dernière erreur d'un compte sont enregistrés à la fin du `VACUUM`. Jusque-là, une limite ne prend pas en compte cette utilisation, et un compte qui a refusé une demande peut être réessayé lors de la suivante.
- Les limites USD par clé lisent l'historique d'utilisation. Ses écritures sont réessayées pendant environ 30 secondes, puis abandonnées, de sorte que la plupart des utilisations d'un `VACUUM` plus long ne sont jamais prises en compte.
- La dernière utilisation d'un compte ou d'une clé API, le code PIN d'affinité de session et le modèle de combo utilisé dans une session ne sont pas enregistrés, le tourniquet peut donc choisir à nouveau le même compte.
- Après un `401` une requête attend jusqu'à 30 secondes pour le `VACUUM` avant d'essayer le compte suivant.
- Une demande contenant un bail de connexion exclusif échoue car le bail ne peut pas être vérifié.
- Les actualisations OAuth sont retenues pendant un `VACUUM`, car certains fournisseurs n'acceptent chaque jeton d'actualisation qu'une seule fois et le nouveau n'a pas pu être enregistré. Un compte dont le jeton d'accès expire entre-temps ne peut pas être utilisé jusqu'à la fin `VACUUM`.
- Une `VACUUM` est arrêtée au bout de 24 heures. SQLite rejette ensuite la reconstruction partielle.
- Sur une base de données de 128 MiB ou plus, le planning ne démarre jamais un `VACUUM` complet. Il enregistre un avertissement et laisse la demande en attente. Démarrez-le à partir de la page Stockage dans une fenêtre silencieuse ou exécutez-le hors ligne avec le serveur arrêté, ce qui ne perd aucune écriture. La page demande d'abord une confirmation.
- Une base de données déjà `auto_vacuum = INCREMENTAL`, sans autre mode enregistré, n'a pas besoin `VACUUM` complet ; le planning récupère un lot limité de pages de n'importe quelle taille.
- L'enregistrement d'un mode `auto_vacuum` différent ne reconstruit pas le fichier. Le changement est enregistré et appliqué par le prochain `VACUUM` complet ; en attendant, la page Stockage affiche le mode que le fichier utilise toujours. Pour convertir une grande base de données hors ligne :

  ```bash
  sqlite3 ~/.omniroute/storage.sqlite "PRAGMA auto_vacuum = INCREMENTAL; VACUUM;"
  ```

- Une nouvelle taille de page est appliquée lors de l'enregistrement uniquement en dessous de 128 MiB.

Autorisez un espace disque libre d'environ deux fois la taille de la base de données, pour la copie temporaire de SQLite et le WAL.

---

## Bilan de santé

`src/lib/db/healthCheck.ts` fournit** Diagnostics d'intégrité au niveau de la base de données** :

Les deux verbes nécessitent une authentification (`401` sinon). Diagnostics `GET` uniquement ; `POST` exécute la même vérification avec `autoRepair` activé.

```bash
GET  /api/db/health   # diagnose
POST /api/db/health   # diagnose + repair
```

La réponse est le `DbHealthCheckResult` produit par `runDbHealthCheck()` (`src/lib/db/healthCheck.ts`) :

```json
{
  "isHealthy": false,
  "issues": [
    {
      "type": "broken_reference",
      "table": "domain_budgets",
      "description": "Domain budgets referenced API keys that no longer exist.",
      "count": 2
    }
  ],
  "repairedCount": 0,
  "backupCreated": false,
  "autoRepair": false,
  "checkedAt": "2026-08-18T09:00:00.000Z",
  "driver": { "name": "better-sqlite3", "degraded": false }
}
```

| Champ             | Signification                                                                                                                                                                                   |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isHealthy`       | `true` lorsque `issues` est vide. `driver` ne l'influence jamais.                                                                                                                               |
| `issues[].type`   | L'un des `integrity_check_failed`, `broken_reference`, `stale_snapshot`, `invalid_state`.                                                                                                       |
| `repairedCount`   | Rangées réparées au cours de cette exécution ; toujours `0` quand `autoRepair` est faux.                                                                                                        |
| `backupCreated`   | Si une sauvegarde a été effectuée avant la réparation.                                                                                                                                          |
| `checkedAt`       | horodatage ISO partagé par l'exécution et par toute note de réparation qu'il écrit.                                                                                                             |
| `driver.name`     | Pilote SQLite desservant la base de données vérifiée.                                                                                                                                           |
| `driver.degraded` | `true` lorsque les écritures ne sont pas durablement sauvegardées par le fichier de base de données — le repli `sql.js` WASM (persistance du fichier entier) ou une base de données en mémoire. |

La même charge utile est renvoyée par l'outil `omniroute_db_health_check` MCP.

La vérification s'exécute également au démarrage et, par défaut, toutes les 6 heures. `OMNIROUTE_DB_HEALTHCHECK_INTERVAL_MS` change l'intervalle ; `0` désactive la vérification périodique. Sauf au démarrage sur une base de données inférieure à 128 MiB, il s'exécute dans un processus fils et s'arrête au bout de 30 minutes. Les bases de données de secours `sql.js` et en mémoire n'ont pas de processus enfant : là, la vérification bloque le serveur et n'a pas de limite de temps. Une base de données `sql.js` de n'importe quelle taille est vérifiée avant la première requête, sauf si `DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED` est activé. Le journal affiche le début, la taille de la base de données, la durée et tout problème détecté. Une restauration de sauvegarde est refusée pendant l'exécution d'une vérification ou d'un `VACUUM`.

Exécutez `PRAGMA integrity_check` pour détecter la corruption :

```bash
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA integrity_check;"
# Should print: ok
```

S'il renvoie autre chose que `ok`,** arrêtez immédiatement d'utiliser la base de données** et restaurer à partir d'une sauvegarde.

---

## Reprise après sinistre

### Scénario 1 : fichier WAL perdu

Le fichier `-wal` est manquant mais `-shm` et main DB sont intacts :

```bash
# Recovers automatically on next open
omniroute
```

Si SQLite ne parvient pas à récupérer automatiquement :

```bash
sqlite3 ~/.omniroute/storage.sqlite ".recover" > recovered.sql
sqlite3 recovered.db < recovered.sql
mv recovered.db ~/.omniroute/storage.sqlite
```

### Scénario 2 : fichier DB principal corrompu

Lorsque OmniRoute ne peut pas lire `storage.sqlite`, il renomme le fichier en `storage.sqlite.probe-failed-<timestamp>`, arrête d'ouvrir la base de données et nomme ce fichier dans l'erreur. Rien n'est supprimé et aucune base de données vide ne prend sa place.

Si vous avez une sauvegarde effectuée avec `omniroute backup create` ou `omniroute backup auto enable`, arrêtez OmniRoute et restaurez-la :

```bash
omniroute restore --list
omniroute restore <backup-id>
```

Sinon, utilisez l'une des copies automatiques que le serveur conserve dans `db_backups/`. L'erreur nomme le plus récent qui s'ouvre et contient des données. Avec OmniRoute arrêté :

```bash
cd ~/.omniroute
rm -f storage.sqlite storage.sqlite-wal storage.sqlite-shm
cp db_backups/<copy-named-in-the-error> storage.sqlite
```

Conservez le fichier `storage.sqlite.probe-failed-*` jusqu'à ce que vous ayez vérifié vos données. Pour commencer avec une base de données vide, déplacez ce fichier vers un autre dossier et démarrez OmniRoute.

`omniroute sync pull [outPath]` télécharge uniquement une archive `.tar.gz` complète à partir d'un serveur en cours d'exécution (`GET /api/db-backups/exportAll`, informations d'identification de l'opérateur requises) ; cela ne restaure rien.

### Scénario 3 : clé de cryptage perdue

**Aucune récupération possible** sans la clé. Les champs cryptés sont illisibles. Ajoutez à nouveau tous les fournisseurs manuellement avec de nouvelles informations d'identification.

> **Atténuation** : Sauvegardez toujours la clé de cryptage séparément, idéalement dans un gestionnaire de mots de passe ou KMS.

### Scénario 4 : disque plein

SQLite renverra des erreurs `SQLITE_FULL`. Espace disque libre, puis :

```bash
# Checkpoint WAL to free up space
sqlite3 ~/.omniroute/storage.sqlite "PRAGMA wal_checkpoint(TRUNCATE);"
```

---

## Opérations courantes

### Inspecter une table

```bash
sqlite3 ~/.omniroute/storage.sqlite "SELECT * FROM api_keys LIMIT 5;"
```

### Compter les lignes dans toutes les tables

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%';
EOF
```

### Réinitialiser (effacer) toutes les données

```bash
# Stop OmniRoute first
omniroute stop

# Delete the DB file, and any unreadable one kept as storage.sqlite.probe-failed-*
rm ~/.omniroute/storage.sqlite*

# Restart (will recreate empty DB)
omniroute
```

Pour un** sélectif** réinitialiser (conserver les fournisseurs, effacer l'utilisation) :

```bash
DELETE FROM usage_history WHERE timestamp < datetime('now', '-30 day');
DELETE FROM call_logs WHERE timestamp < datetime('now', '-30 day');
DELETE FROM proxy_logs WHERE timestamp < datetime('now', '-30 day');
```

### Exporter une seule table

```bash
sqlite3 ~/.omniroute/storage.sqlite <<EOF
.mode csv
.output api_keys.csv
SELECT * FROM api_keys;
EOF
```

---

## Dépannage

### « La base de données est verrouillée »

Un autre processus détient un verrou en écriture. Vous pouvez :

- Attendre que l'autre processus se termine (vérifiez avec `lsof | grep storage.sqlite`)
- Arrêter l'autre processus
- Si le problème persiste, redémarrer OmniRoute

### « Échec de la contrainte de clé étrangère »

Un module de domaine enfreint l'intégrité référentielle. Vérifiez :

- Les lignes orphelines dans les tables dépendantes
- Les suppressions en cascade qui ne se sont pas propagées
- Une migration récente ayant modifié une clé étrangère

Exécutez `PRAGMA foreign_key_check;` pour trouver les violations.

### « Mémoire insuffisante »

Les E/S mappées en mémoire de SQLite dépassent la limite du système d'exploitation. Réduisez leur taille à l'aide d'un pragma SQLite :

```sql
PRAGMA mmap_size = 134217728;  -- 128 Mo au lieu de 256 Mo
```

Ou désactivez-les :

```sql
PRAGMA mmap_size = 0;
```

### « Échec de la migration en cours d'exécution »

La migration a été exécutée dans une transaction ; elle devrait donc avoir été annulée. Si ce n'est pas le cas :

1. **Arrêtez OmniRoute** (pour empêcher de nouvelles tentatives)
2. **Vérifiez l'état de la base de données** avec `sqlite3`
3. **Corrigez manuellement** la migration partielle
4. **Relancez** OmniRoute (la migration sera retentée)

Pour éviter ce problème, testez toujours d'abord les migrations sur une copie.

---

## Voir aussi

- [USAGE_QUOTA_GUIDE.md](../guides/USAGE_QUOTA_GUIDE.md) tableaux d'utilisation —
- [MONITORING_GUIDE.md](./MONITORING_GUIDE.md) surveillance de la santé —
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) flux de version —
- Source : `src/lib/db/`
