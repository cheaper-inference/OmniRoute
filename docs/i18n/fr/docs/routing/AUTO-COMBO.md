# OmniRoute Auto-Combo Engine (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Pour les utilisateurs** : Vous recherchez un démarrage rapide ? Consultez le [guide de l'utilisateur Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md) pour des explications et des exemples simples.

<!-- -->

> Chaînes de modèles autogérées avec routage automatique + Zero-Config à notation adaptative

## Routage automatique sans configuration (préfixe `auto/` )

Aucune création de combo n'est requise. Utilisez `auto` ou une variante `auto/` directement dans votre client.

### Exemples rapides

| Modèle ID           | Comportement                                                                                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Modèles de fournisseurs éligibles, stratégie LKGP et pondérations équilibrées                                                                                                 |
| `auto/coding`       | Des pondérations axées sur la qualité pour les tâches de codage                                                                                                               |
| `auto/fast`         | Favorise une latence plus faible et des fournisseurs sains                                                                                                                    |
| `auto/cheap`        | Pondérations économiques : note les modèles du dernier bon fournisseur connu ; le prix pèse le plus, mais il ne s'agit pas d'un tri strict en premier                         |
| `auto/subscription` | Quota inclus dans le forfait uniquement, vérifié en direct ; un pool vide renvoie HTTP 503, jamais de repli facturé                                                           |
| `auto/thrifty`      | abonnement → sans clé → gratuit → pas cher → premium, un échelon à la fois ; peut facturer                                                                                    |
| `auto/offline`      | Favorise la disponibilité des quotas et la santé du fournisseur (`offline-friendly` pack) ; les demandes — d'inférence non hors ligne vont toujours aux fournisseurs distants |
| `auto/smart`        | Des poids de qualité supérieure avec un taux d'exploration de 10 %                                                                                                            |
| `auto/lkgp`         | LKGP explicite, avec les mêmes poids que `auto` par défaut                                                                                                                    |
| `auto/chaos`        | Panel parallèle avec un modèle par fournisseur, jusqu'à cinq par défaut, renvoyant une réponse                                                                                |

Les variantes de poids conservent l'adhésivité LKGP, de sorte que `fast` et `cheap` expriment leurs préférences plutôt que de garantir la latence ou le prix le plus bas pour chaque demande. Au sein du dernier bon fournisseur connu, seuls les itinéraires qui pèsent le plus sur le prix marquent les modèles ; les autres utilisent le premier dans la piscine. `auto/chaos` effectue plusieurs appels en amont. `auto/thrifty` peut utiliser de la capacité payante ; le retour au quota du plan dépend du renouvellement de l'éligibilité et du temps de recharge de la connexion, et pas seulement du temps de réinitialisation. Voir [Routage par abonnement d'abord](./SUBSCRIPTION_LADDER.md).

Claude Code a sa propre commande sur plain `auto`: Claude Sonnet obtient jusqu'à deux essais, le second sur un autre compte s'il y en a un, puis la requête continue dans l'ordre habituel, en commençant par un autre fournisseur s'il correspond à la demande. Un modèle Sonnet trop petit pour la requête, ou non connu pour lire ses images, ne passe pas en premier. Une conversation conserve le même modèle Sonnet pendant qu'elle répond. Choisir un** Variante automatique par défaut** autre que "Dernier bon fournisseur connu" (Paramètres → Routing) désactive cette option, mais cette valeur par défaut s'applique au `auto` simple de chaque client. Les autres clients et les itinéraires `auto/…` conservent leur commande. Lorsque Vision Bridge déplace une demande d’image vers un modèle de vision, cela vient toujours en premier.

### Catégorie Composition de niveau × (`auto/<category>:<tier>`)

Les suffixes de style OpenRouter sont séparés** quel genre d'itinéraire** (catégorie) de** comment l'optimiser** (niveau), vous pouvez donc les composer librement (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`) :

- **Catégories** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` conserve les modèles capables de vision ; `reasoning` conserve les modèles reasoning/thinking. `coding` et `chat` n'ajoutent pas de filtre de capacité. Les catégories hors chat sélectionnent des pondérations axées sur la qualité avant tout remplacement de niveau.
- **Niveaux** (choisissez les poids de notation/filtre de pool) : `fast` (ship-fast) · `cheap` (alias `floor`, économiseur de coûts) · `reliable` (santé du disjoncteur, stabilité de la latence + ) · `free` / `pro` (filtrer le pool par niveau de modèle via `classifyTier` — free-tier vs premium). `subscription` et `thrifty` appliquent l' [échelle d'abonnement](./SUBSCRIPTION_LADDER.md) basée sur la connexion.

| Exemple                | Décide de                                                       |
| ---------------------- | --------------------------------------------------------------- |
| `auto/coding:fast`     | pool éligible, pondérations à faible latence                    |
| `auto/coding:cheap`    | pool éligible, poids économiques (alias `auto/coding:floor`)    |
| `auto/reasoning:pro`   | modèles reasoning/thinking uniquement, niveau premium           |
| `auto/vision`          | modèles capables de vision avec des poids de qualité avant tout |
| `auto/multimodal:free` | modèles multimodaux, niveau gratuit uniquement                  |

Tout `auto/<category>[:<tier>]` valide se résout sur demande ; un sous-ensemble organisé est annoncé dans `/v1/models` et dans le tableau de bord (`AUTO_SUFFIX_VARIANTS` dans `open-sse/services/autoCombo/builtinCatalog.ts`). le filtrage Category/tier est** fermé par défaut** : si aucun modèle éligible ne correspond, le parcours est [refusé avec HTTP 503](#when-an-auto-route-is-refused-http-503). Le filtre est `narrowPoolByCategoryTier` dans `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` restaure l'ancien repli category/tier vers le pool complet lorsque le filtre ne correspond à rien ; cela peut éliminer le niveau demandé ou la contrainte de capacité. Les filtres de famille de modèles n'utilisent jamais cette solution de secours, le routage par abonnement uniquement nécessite toujours une capacité vérifiée incluse dans le plan, et un itinéraire fermé par un paramètre d'opérateur ou par une exclusion de compte de la clé API reste fermé.

### Familles et niveaux modèles

`auto/<family>` ne conserve que les modèles d'une même famille, de n'importe quel fournisseur connecté. L'exception est `auto/zai`, qui conserve les modèles du fournisseur z.ai. Les familles sont `MODEL_FAMILIES` dans `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` et le tableau de bord répertorient chaque famille qu'un compte connecté peut servir.

Certaines familles constituent une lignée d’une famille plus large :

| Famille plus large | Garde                | Une ligne de celui-ci                                            |
| ------------------ | -------------------- | ---------------------------------------------------------------- |
| `auto/gpt`         | chaque modèle GPT    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`      | chaque modèle Gemini | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Les familles Claude (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` et `auto/claude-fable`) ne partagent pas de modèles.

Une famille prend les mêmes niveaux qu'une catégorie. L'itinéraire conserve alors les modèles qui correspondent aux deux parties :

| Exemple                     | Décide de                                                           |
| --------------------------- | ------------------------------------------------------------------- |
| `auto/gpt-sol:subscription` | Modèles GPT Sol, uniquement sur les comptes dont le plan les couvre |
| `auto/claude-opus:cheap`    | modèles Claude Opus, poids économiques                              |
| `auto/gpt:free`             | modèles GPT, niveau gratuit uniquement                              |

Tout `auto/<family>:<tier>` valide est résolu à la demande, mais seules les familles nues sont répertoriées. Sans niveau, une famille utilise les pondérations par défaut. Lorsqu'aucun modèle connecté ne rentre, le parcours est [refusé avec HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Intelligence du modèle vivant :** la condition physique du routage automatique est informée en direct** Arena ELO** classement +** modèles.dev** données de niveau lorsque l'indicateur `ARENA_ELO_SYNC_ENABLED` est activé (sinon, on revient à la carte de condition physique statique).

**Comment utiliser :**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**Ce qui se produit:**

1. OmniRoute détecte le préfixe `auto/` dans `src/sse/handlers/chat.ts`
2. Requêtes toutes** connexions de fournisseur actives** de la base de données
3. Applique des filtres d’informations d’identification, de visibilité du modèle et d’éligibilité
4. Crée des candidats provider/model logiques à partir des modèles disponibles, en conservant les listes autorisées de comptes éligibles pour l'envoi
5. Construit un** combinaison virtuelle** en mémoire (non stocké dans DB)
6. Itinéraires utilisant le profil de poids de la variante sélectionnée, stratégie + LKGP

Les modèles connus utilisant uniquement des appels d'outils (ScaleDown Toolcall et Toolcall Fast sur OpenRouter, ScaleDown Toolcall sur Kilo Code) sont exclus des candidats découverts automatiquement, y compris les solutions de secours du catalogue : ils ne peuvent pas produire de réponse textuelle finale. Les requêtes de modèle directes et les cibles combinées explicitement configurées restent disponibles.

**Propriétés clés :**

- ✅** Toujours actif :** Pas de bascule, pas de création de combo, aucune configuration nécessaire
- ✅** Dynamique:** Reflète automatiquement les fournisseurs connectés actuels
- ✅** Adhérence de la session :** LKGP garantit que le dernier fournisseur réussi est prioritaire
- ✅** Compatible avec plusieurs comptes :** Les candidats provider/model logiques conservent les listes autorisées de comptes éligibles
- ✅** Aucun combo enregistré requis :** La configuration virtuelle reste en mémoire ; les métriques de routage normales et l'état d'exécution peuvent toujours persister

### Lorsqu'un itinéraire `auto` est refusé (HTTP 503)

Certains itinéraires `auto` sont** fermé** : quand personne ne peut les servir, OmniRoute répond HTTP 503 au lieu de remplir la route depuis le reste du catalogue actif. La requête n’atteint aucun fournisseur et le modèle de repli global n’y répond pas non plus. Une route vide est fermée lorsque :

- il filtre par famille de modèles (`auto/glm`), par capacité (`auto/vision`) ou par niveau `free`/`pro` (`auto/coding:free`), ou c'est `auto/subscription`;
- un paramètre d'opérateur décide qui peut servir : `freeAccessPolicy: "strict"` le fait toujours, et `hidePaidModels`, une liste de visibilité des modèles et `excludeTosAvoid` le font lorsqu'ils ignorent un modèle d'un compte connecté, même celui qui est en pause ou que `auto` laisse de côté ;
- la clé API exclut un compte sur cette chaîne (voir la section suivante).

Toute autre route vide s'étend toujours aux connexions actives.

Lorsque seule une lecture de quota manquante laisse une route fermée vide, la demande demande d'abord le quota, renouvelant la connexion expirée du compte si nécessaire. Il attend jusqu'à 2,5 secondes, puis vérifie à nouveau l'itinéraire avant de le refuser.

Un itinéraire fermé uniquement par un réglage ou par la clé, sans filtre propre, attend également le retour d'un modèle verrouillé, jusqu'à 90 secondes par défaut, mais uniquement pour les serrures [attendues par un combo](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Le verrou laissé par un 429 d'un fournisseur sans limites par modèle dans OmniRoute (OpenAI ou Mistral, par exemple) n'en fait pas partie. Pour un tel blocage, et pour un compte en pause, le refus est immédiat et porte le temps restant.

Le message donne la raison sans nommer les comptes. La raison ne s'intéresse qu'aux comptes que la clé peut utiliser :

| Raison                                                                      | Qu'est-ce qui aide                                                                                                   |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Le quota restant n'est pas encore connu                                     | Réessayez sous peu ; si cela continue, reconnectez-vous au compte                                                    |
| Les comptes correspondants sont suspendus                                   | Réessayez à la fin de la pause                                                                                       |
| Les comptes correspondants n'ont plus de quota                              | Réessayez après la réinitialisation                                                                                  |
| Les comptes connectés appartiennent à des fournisseurs marqués ToS "éviter" | Activez "Inclure les fournisseurs marqués ToS: éviter en auto" sur la page Combos, ou demandez directement le modèle |
| Les paramètres de routage actuels, ou la clé, ne laissent personne          | Modifiez-les ou connectez un autre compte                                                                            |
| Aucune correspondance avec le fournisseur connecté                          | Connectez-en un ou utilisez un itinéraire différent                                                                  |

Lorsque l'attente est connue, la réponse porte `Retry-After`. `x-should-retry: false` dit au client de ne pas répéter la demande, car l'attente est inconnue ou dure plus de 60 secondes. Une requête de streaming en attente peut déjà avoir sa connexion ouverte : elle reçoit la même raison qu'un événement d'erreur, sans ces en-têtes.

Un alias modèle d'une route `auto` obtient le même refus, la même attente de quota et les mêmes comptes exclus. Il peut être refusé immédiatement lorsque l'itinéraire lui-même attendrait un modèle verrouillé.

Une étape d'un combo stocké n'est pas refusée : lorsque sa route est vide, l'étape suivante répond, et si aucune étape ne le peut, le modèle de repli global le peut toujours. Une simple étape `auto` attend d'abord le quota ; une étape `auto/…` ne le fait pas. Les comptes dont la clé est exclue d'un itinéraire restent en dehors de celui-ci également en tant qu'étape et en tant que modèle de repli global.

### Contrôle candidat par clé (#7819, niveau 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = le suffixe après `auto/`, ou le littéral `auto` pour le canal de base) est un** en lecture seule** point de terminaison qui répertorie le pool de candidats actuel d'un canal `auto/*` décoré avec une accessibilité en direct, en réutilisant les lectures de résilience existantes (jamais de disjoncteur brut `state`) :

- fournisseur disjoncteur — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- temps de recharge de connexion — `rateLimitedUntil` / `testStatus` sur la ligne `provider_connections` résolue (le statut `unavailable` peut durer environ une minute après la pause, alors que les routes utilisent déjà le compte)
- modèle de verrouillage — `isModelLocked(provider, connectionId, model)`

Chaque candidat porte également le drapeau `excluded` de cette clé API. Les exclusions sont stockées par clé API (table `auto_candidate_overrides`, migration `128`). — OmniRoute est à locataire unique sans table `users`, donc `apiKeyId` est l'identité réelle par appelant la plus proche — et appliquée au point d'étranglement du pool de candidats dans `open-sse/services/autoCombo/virtualFactory.ts` via le `filterExcludedCandidates()` pur et testé unitaire (`open-sse/services/autoCombo/candidateOverrides.ts`). Le filtre est** échec d'ouverture** : un apiKeyId/channel non défini ou un échec de recherche DB laissent tous deux le pool non filtré, donc un opérateur sans remplacement configuré voit un octet de routage identique à celui avant cette fonctionnalité. Dès qu'une clé exclut un compte sur un canal, un pool vide y reste vide : la demande est [refusée](#when-an-auto-route-is-refused-http-503) au lieu d'atteindre le compte exclu.

**Reporté à un problème de suivi :** par candidat pondère l'ordre explicite + (le niveau 3 — alimente les chemins de stratégie weighted/priority existants) et l'épinglage d'une stratégie `combo.ts` spécifique par canal `auto/*` (niveau 4). Consultez le plan #7819 pour la question ouverte de savoir si les remplacements doivent rester par clé API ou devenir globaux compte tenu du modèle à locataire unique.

**Dans les coulisses:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Fichiers de mise en œuvre :**

| Déposer                                                   | But                                                     |
| --------------------------------------------------------- | ------------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Analyseur de préfixe (`parseAutoPrefix`)                |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Crée des objets `AutoComboConfig` virtuels              |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Hook de test pour le registre des fournisseurs moqueurs |
| `src/sse/handlers/chat.ts`                                | Intégration : court-circuit de préfixe automatique      |
| `src/shared/constants/providers.ts`                       | entrée du système `SYSTEM_PROVIDERS.auto`               |

## Préférences de compte pour les combos automatiques enregistrés

L'éditeur Intelligent Auto propose en option un** Préférences de compte** section. Chaque connexion peut être Préférée, Normale (par défaut), Réserve ou Exclue. Plusieurs connexions peuvent partager un niveau. Sélection automatique au sein du premier niveau éligible, en y conservant son comportement scoring/router ; les tentatives infructueuses se répercutent sur les comptes concrets restants, préférés avant la normale avant la réserve. Les connexions exclues ne sont jamais utilisées par ce combo.

Le paramètre est stocké sous `config.accountPreferences`, saisi par la connexion ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Une carte omise ou vide conserve le routage existant. Les préférences n'activent pas les connexions désactivées, n'accordent pas l'accès aux clés API, ne restaurent pas les candidats bloqués par quota ou ne contournent pas les contrôles budgétaires. Chaque tentative est limitée à sa connexion concrète, de sorte que le compte de secours ne peut pas sauter de niveau derrière le routeur combiné. L'affinité de session existante peut conserver un compte éligible ; l'exclusion du compte lié à un tour natif arrête ce tour au lieu de changer de compte silencieusement.

Les préférences configurées utilisent le chemin automatique prenant en compte le compte : les raccourcis de cache contextuel non lié, de pipeline intelligent, de chaos et d'ombre ne sont pas distribués. La couverture spéculative est désactivée pour ces demandes, de sorte que les comptes de réserve ne peuvent pas rivaliser avec les comptes préférés. Les autres stratégies de combo n'interprètent pas ce paramètre. Changer un combo en dehors de Auto conserve les préférences enregistrées pour un retour ultérieur.

## Noms combinés qui correspondent à un véritable identifiant de modèle

Un combo dont `name` est identique à un identifiant de modèle nu (par exemple un combo nommé `gpt-5.5`) est un** modèle intentionnel et pris en charge** , pas un bug : c'est le mécanisme de secours du fournisseur par identifiant de modèle documenté dans [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Étant donné que la résolution du combo est vérifiée avant la résolution de l'identifiant de modèle nu (`getComboForModel()` dans `src/sse/services/model.ts`), une demande pour l'identifiant nu `gpt-5.5` est acheminée via les cibles du combo (par exemple `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) au lieu de directement vers un seul fournisseur — Cela réutilise la priorité de combo avant réécriture construite pour [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) et est testée par régression par `tests/unit/responses-combo-resolution-3227.test.ts` et `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Créer ou renommer un combo en un nom qui masque un véritable identifiant de modèle est** jamais rejeté** —, cela interromprait ce flux de travail documenté. Au lieu de cela (#8530), `POST /api/combos` et `PUT /api/combos/[id]` attachent un champ `warning` non bloquant à la réponse lorsque le (nouveau) nom entre en collision avec un identifiant de modèle réel :

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Au démarrage, `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) enregistre également un avertissement `[STARTUP]` sur une ligne énumérant chaque combinaison existante qui masque un identifiant de modèle, afin que les opérateurs qui l'ont atteint par accident (plutôt qu'intentionnellement, par #6940) aient un signal. L'assistant de détection vit à `src/lib/combos/modelNameCollision.ts`.

## Appel d'un combo personnalisé à partir d'un client

Les combos persistants (Paramètres → Combos) ne sont utilisés que lorsque le client envoie le combo** nom exact** dans le champ `model` — il n'y a pas de correspondance floue ou partielle du nom du combo, et aucun préfixe `auto/` n'est impliqué. Ordre de résolution (`getComboForModel()` dans `src/sse/services/model.ts`) :

1. correspondance exacte du nom de la combinaison (`model: "my-combo"`),
2. préfixe `combo/<name>` (`model: "combo/my-combo"`),
3. modèlez les mappages globaux combo →(`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Deux pièges courants :

- **`auto` n'utilise pas vos combos.** `auto`/`auto/*` construit son propre pool de candidats sans configuration et ne consulte les combos persistants que si un combo est littéralement nommé `auto` (non recommandé). Pour parcourir un combo, envoyez son nom exact — et non `auto`.
- **`openrouter/auto` est un vrai produit OpenRouter payant** ("Auto Best Available"), pas un alias OmniRoute. Il s'agit de la seule entrée de modèle statique du registre OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) et est facturée séparément. Utilisez Paramètres → Routing → Masquer les modèles payants pour les exclure des pools `auto`.

Voir [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) et [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) pour la confusion originale de ce document.

### Solution de secours de surcharge confirmée pour les combinaisons de discussion prioritaires

Définissez `config.fallbackOnlyOnConfirmedOverload` sur `true` sur un combo prioritaire avec exactement deux étapes `kind: "model"` explicites. Le paramètre est désactivé par défaut et ne change rien sur les autres combos. Cela s'applique lors de l'appel direct de cette combinaison de discussion de niveau supérieur, et non aux références de combinaison imbriquées étendues, à d'autres itinéraires de point de terminaison ou aux valeurs par défaut de combinaison globale.

La deuxième étape n'est éligible qu'après un rejet `provider_overloaded` structuré de JSON compatible OpenAI ou une erreur SSE avant la sortie. Le statut HTTP seul, les informations d'identification manquantes, les erreurs de politique et de budget, ainsi que les erreurs après le contenu, le raisonnement ou un appel d'outil ne sont pas admissibles. Une sonde à courte portée traite les formats inconnus comme inéligibles. Ce combo n’a pas de repli global ni d’envoi spéculatif. Les deux étapes exécutent toujours les vérifications normales d’autorisation, de sélection de connexion et de politique de demande, de sorte qu’un compte à débit limité passe le relais au compte suivant du même modèle. Une surcharge confirmée termine sa jambe d'un coup, sans essayer les autres comptes. Le deuxième modèle récupère les messages originaux, sans note de transfert universelle ni résumé.

### Choisissez un combo à partir de l'invite

Avec `PROMPT_TAG_ROUTING_ENABLED` activé (il est désactivé par défaut), un `[tag]` au début d'un message utilisateur nomme le combo qui répond. Le client conserve un modèle sélectionné et la personne change de combinaison tout en tapant :

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Cette requête est envoyée au combo `audit-pro` et le fournisseur reçoit `review the patch`.

- La balise est le nom du combo, avec ou sans `combo/`. Les majuscules et les minuscules ne comptent que lorsque deux combos portent le même nom.
- La balise la plus récente est conservée jusqu'à ce qu'une autre soit saisie. Le client doit envoyer l’intégralité de la conversation, comme le font les clients agents.
- Une balise qui ne nomme aucun combo est du texte brut : `[see the docs]` reste dans l'invite. Il en va de même pour le nom d'un combo inactif, d'un combo sans modèle de chat ou d'un combo que la touche API ne peut pas utiliser.
- La demande doit demander un itinéraire combo ou `auto`. Un modèle concret gagne toujours, même lorsqu'un mappage combo modèle → l'envoie à un combo.
- Une clé API épinglée, `X-Route-Model`, un hook de pré-demande, un routage de tâche ou de recherche sur le Web et une règle de raisonnement conservent leur choix.
- Un message qui n'est qu'une balise sélectionne toujours le combo, mais conserve son texte, car certains fournisseurs refusent un message vide.

Toute personne capable d'écrire l'invite peut choisir n'importe quelle combinaison que la touche API peut utiliser. Limitez les combinaisons de touches lorsque d'autres personnes écrivent les invites.

<a id="how-it-works-persisted-auto-combos"></a>

## Comment ça marche (Combos automatiques persistants)

Le moteur Auto-Combo note dynamiquement les candidats provider/model à l'aide** 16 facteurs déclarés** (défini dans `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). La somme des poids par défaut est `1.0`; les poids personnalisés sont renormalisés par `normalizeScoringWeights()`. Trois facteurs ont un poids nul par défaut : `cacheAffinity`, `resetWindowAffinity` et `reliability`. Les packs de modes donnent `reliability` un poids de `0.03`, ou `0.04` dans `reliability-first`; `quality` porte `0.03` par défaut et dans `quality-first`, et `0.02` dans les autres packs. `cacheAffinity` bloque également la déduplication du cache d'invite en dehors du score pondéré.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Source : [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (régénérer via `npm run docs:render-diagrams`). Le nom du fichier est historique ; la source et le diagramme rendu montrent les 16 facteurs déclarés dans `DEFAULT_WEIGHTS`.

| Facteur               | Poids par défaut | Description                                                                                                                                                                                                                                                          |
| :-------------------- | :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429           | Quota restant/marge de limite de débit [0..1]                                                                                                                                                                                                                        |
| `health`              | 0.1605           | Score de santé du disjoncteur (CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                                                                                               |
| `costInv`             | 0.1429           | Inverse** mélangé** coût (60 % d'entrée + 40 % de sortie prix du jeton, normalisé) — moins cher = score plus élevé                                                                                                                                                   |
| `latencyInv`          | 0.1143           | Latence inverse p95 normalisée pour regrouper — plus rapidement, = score plus élevé                                                                                                                                                                                  |
| `taskFit`             | 0.0762           | Aptitude au type de tâche (codage, révision, planification, analyse, débogage, documentation)                                                                                                                                                                        |
| `stability`           | 0.0476           | Stabilité basée sur la variance par rapport à l'écart type de latence — un candidat dont le temps de réponse oscille obtient des scores inférieurs                                                                                                                   |
| `tierPriority`        | 0.0476           | Priorité au niveau du compte — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                                                                  |
| `tierAffinity`        | 0.0476           | Affinité entre le niveau du candidat et le niveau recommandé par le manifeste                                                                                                                                                                                        |
| `specificityMatch`    | 0.0476           | Correspondance entre la spécificité de la demande (indice du manifeste) et le niveau du modèle                                                                                                                                                                       |
| `contextAffinity`     | 0.0476           | Affinité entre le besoin de fenêtre contextuelle de la requête et la fenêtre contextuelle du modèle                                                                                                                                                                  |
| `sessionAvailability` | 0.0476           | disponibilité de la session OAuth de la connexion candidate pour cette session (`getOAuthSessionAvailability()`; score des connexions non OAuth 1,0)                                                                                                                 |
| `connectionDensity`   | 0.0476           | Répartit la charge sur les connexions du même fournisseur (anti-concentration)                                                                                                                                                                                       |
| `cacheAffinity`       | 0.00             | Affinité de hachage de rendez-vous avec la connexion la plus susceptible de contenir déjà le préfixe de cache d'invite de cette requête (`open-sse/services/combo/promptCacheAffinity.ts`) ; désactivé par défaut (#8008)                                            |
| `resetWindowAffinity` | 0.00             | Biais en faveur des connexions dont la fenêtre de réinitialisation des quotas est favorable (désactivée par défaut)                                                                                                                                                  |
| `quality`             | 0.03             | Signal de qualité de sortie piloté par rétroaction provenant du système de suivi de la qualité des événements de routage ; les candidats sans observations reçoivent une note neutre de 0,5                                                                          |
| `reliability`         | 0.00             | Part de réussite observée, `1 - failureRate`, à partir de 24 heures d'historique d'utilisation derrière un plancher de dix échantillons (dans le cas contraire, métriques en temps réel) ; les candidats sans observations se lisent comme 1,0. Désactivé par défaut |

Le tracker `quality` en mémoire (`open-sse/services/routing/quality.ts`) est vide après un redémarrage à froid, donc chaque candidat obtient un `0.5` neutre jusqu'à ce que les premières observations arrivent.

> **Quota illisible (#15347).** Lorsqu'un fournisseur dispose d'un outil de récupération de quota mais qu'il ne renvoie rien de lisible (échec de la récupération, informations d'identification manquantes, utilisation de messages uniquement ou instantané mal formé sans `windows` analysable et sans `percentUsed` fini, y compris `percentUsed: null`), le candidat obtient un score `0` sur l'axe `quota` et son score final est multiplié par `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5, `autoStrategy.ts`), le même modèle de pénalité douce que la pénalité de statut de connexion. Une lecture d'utilisation échouée est une preuve de la télémétrie, et non du fournisseur, elle se classe donc strictement en dessous de toute lecture réelle, y compris une lecture confirmée à 100 %-used, mais n'est jamais bloquée ou expulsée. Un fournisseur sans plafond déclare `unlimited: true` et obtient un quota complet ; un fournisseur sans outil de récupération de quota enregistré n'a aucune source de télémétrie et conserve la valeur par défaut `100`.

**Somme:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` comme déclaré dans `DEFAULT_WEIGHTS`; les poids configurés par l'utilisateur sont renormalisés en une distribution par `normalizeScoringWeights()` avant la notation.

## Packs de modes

6 profils de poids prédéfinis en `open-sse/services/autoCombo/modePacks.ts`. Chaque pack remplace complètement les pondérations par défaut pour orienter la sélection vers un objectif. Chaque pack totalise déjà `1.0` (`0.9999` imprimé à quatre décimales), donc `normalizeScoringWeights()` n'a rien de significatif à corriger lorsqu'un pack est actif. — les valeurs ci-dessous sont, arrondies, celles que le marqueur applique.

| Facteur               | navire rapide | économiseur de coûts | la qualité avant tout | compatible hors ligne | la fiabilité avant tout | mode chaos |
| :-------------------- | :------------ | :------------------- | :-------------------- | :-------------------- | :---------------------- | :--------- |
| `quota`               | 0.1133        | 0.1133               | 0.0752                | **0.3324**            | 0.1133                  | 0.0376     |
| `health`              | 0.2667        | 0.1810               | 0.1714                | 0.2667                | **0.3524**              | **0.4000** |
| `costInv`             | 0.0276        | **0.3324**           | 0.0276                | 0.0752                | 0.0181                  | 0.0140     |
| `latencyInv`          | **0.3048**    | 0.0476               | 0.0476                | 0.0476                | 0.0476                  | 0.0186     |
| `taskFit`             | 0.0952        | 0.0952               | **0.3524**            | 0.0000                | 0.0952                  | 0.1905     |
| `stability`           | 0.0000        | 0.0476               | 0.1429                | 0.0952                | 0.1905                  | 0.1714     |
| `tierPriority`        | 0.0376        | 0.0376               | 0.0276                | 0.0376                | 0.0276                  | 0.0040     |
| `tierAffinity`        | 0.0000        | 0.0000               | 0.0000                | 0.0000                | 0.0000                  | 0.0000     |
| `specificityMatch`    | 0.0000        | 0.0000               | 0.0000                | 0.0000                | 0.0000                  | 0.0000     |
| `contextAffinity`     | 0.0095        | 0.0000               | 0.0000                | 0.0000                | 0.0000                  | 0.0186     |
| `sessionAvailability` | 0.0476        | 0.0476               | 0.0476                | 0.0476                | 0.0476                  | 0.0476     |
| `resetWindowAffinity` | 0.0000        | 0.0000               | 0.0000                | 0.0000                | 0.0000                  | 0.0000     |
| `connectionDensity`   | 0.0476        | 0.0476               | 0.0476                | 0.0476                | 0.0476                  | 0.0476     |
| `quality`             | 0.02          | 0.02                 | **0.03**              | 0.02                  | 0.02                    | 0.02       |
| `reliability`         | 0.03          | 0.03                 | 0.03                  | 0.03                  | **0.04**                | 0.03       |

Remarques :

- **Les packs contiennent `quality` et `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) et remplacez la carte de poids en gros (`weights = pack`, pas une fusion). `DEFAULT_WEIGHTS` porte `quality 0.03 / reliability 0`; la sélection de `balanced`/`default` conserve ces valeurs par défaut, la sélection d'un pack utilise les valeurs du pack ci-dessus. Sur un pool froid (pas encore d'observations, donc `quality 0.5` et `reliability 1`) ces deux facteurs ajoutent `+0.04` sous un pack générique (`0.03 + 0.01`), `+0.045` sous `quality-first` et `+0.05` sous `reliability-first`.
- `tierAffinity`, `specificityMatch` et `resetWindowAffinity` sont explicitement `0` dans chaque pack.
- L'accent mis sur chaque pack en un coup d'œil :
  - **navire rapide** → latencyInv 0,3048 + health 0,2667 (faible latence, connexions saines)
  - **économiseur de coûts** → costInv 0,3324 (les jetons les moins chers gagnent)
  - **la qualité avant tout** → taskFit 0,3524 stabilité + 0,1429 qualité + 0,03, la plus élevée de tous les packs (meilleur modèle pour la tâche, cohérent)
  - **compatible hors ligne** quota → 0,3324 santé + 0,2667 (marge maximale quel que soit speed/cost)
  - **la fiabilité avant tout** santé → 0,3524 stabilité + 0,1905 fiabilité + 0,04, la plus élevée de tous les packs (moins de surprises)
  - **mode chaos** → health 0,4000 + taskFit 0,1905 (le pack de poids `auto/chaos` attribue à ses membres du panel ; la sortance parallèle ne lit pas ces poids, et ce n'est pas un profil d'injection de fautes, voir [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Contrôles par demande (en-têtes) — #6023 / #6024 / #6025 / #3470

Un combo `auto` peut être piloté** par demande** via trois en-têtes, sans muter la configuration stockée du combo. Celles-ci s'appliquent uniquement à la stratégie `auto` et uniquement pour la requête qui les porte ; les `modePack`/`budgetCap`/`budgetFallback` enregistrés du combo sont utilisés lorsque l'en-tête est absent.

| En-tête                       | Accepte                                                                                                                                                                                         | Effet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :---------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | un alias prédéfini (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) ou un nom de pack brut (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Remplace les pondérations de notation pour cette demande. `balanced`/`default` force les poids par défaut (pas de pack). Les valeurs inconnues sont ignorées (configuration préservée).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `X-OmniRoute-Budget`          | un nombre positif (max USD par demande)                                                                                                                                                         | Plafond de coût ferme : les candidats dont le coût estimé le dépasse sont filtrés avant sélection. Que se passe-t-il quand** chaque** le candidat dépasse qu'il soit contrôlé par `X-OmniRoute-Budget-Fallback` ci-dessous.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (par défaut, alias : `cheapest-viable`, `soft`) ou `strict` (alias : `block`, `hard`)                                                                                                | `cheapest`: revient au candidat le moins cher au monde même s'il dépasse toujours le plafond (comportement hérité). `strict`: refuse de sélectionner — la demande échoue rapidement avec `HTTP 402` au lieu de dépenser trop en silence. Les valeurs inconnues sont ignorées.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `X-OmniRoute-Effort`          | `auto` (autres valeurs réservées)                                                                                                                                                               | Sur les cibles OpenAI Chat Completions, la passerelle résout `auto` en `low`, `medium` ou `high` à partir du dernier message utilisateur, de la longueur du contexte et des résultats de l'outil avant le tour en cours. Il ignore les événements après le dernier message utilisateur pour maintenir l'effort stable dans une boucle d'outils. Les contrôles client explicites sont prioritaires. Un objet `reasoning` contenant uniquement un booléen `exclude` contrôle la visibilité, de sorte que chaque cible combo peut toujours appliquer son effort. La passerelle préserve `exclude` et ajoute `reasoning.effort` sur les cibles qui acceptent cet objet. L'en-tête n'a aucun effet sur les cibles Claude ou Gemini (voir `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). Par exemple, avec `reasoning: {"exclude": true}`, un `-medium` primaire et un `-xhigh` fallback demandent tous deux un raisonnement caché mais utilisent des niveaux d'effort différents. L'envoi de `reasoning: {"exclude": true, "effort": "low"}` conserve `low` lors des deux tentatives. Le drapeau de visibilité à lui seul n’engage jamais une demande dans un effort adaptatif. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

La résolution est une fonction pure (`open-sse/services/autoCombo/requestControls.ts`) ; les valeurs résolues alimentent les entrées `config.modePack` / `config.budgetCap` / `config.budgetFallback` existantes du moteur. Le `config.budgetFallback` stocké d'un combo ("strict" | "le moins cher") définit la politique persistante ; l'en-tête le remplace pour une seule requête.

Pour un budget souple, le même ensemble de modèles éligibles est utilisé pour le choix initial et les tentatives, quelle que soit la stratégie du routeur. Si au moins un modèle convient, une tentative ratée ne sera pas appliquée aux modèles dont le coût estimé dépasse le plafond. Si aucun des candidats initiaux ne correspond, seuls les modèles ayant l'estimation la plus basse restent dans l'ordre de nouvelle tentative initial. Une récupération par une même famille par ailleurs éligible peut toujours utiliser un frère ou une sœur qui ne figure pas dans la liste combinée, mais uniquement avec une estimation connue dans les limites du plafond (ou pas supérieure à l'estimation la plus basse lorsque la solution de secours souple s'applique). Avec un budget strict, la récupération doit également avoir une estimation connue dans la limite du plafond.

## Toutes les stratégies de routage

Le moteur combo de OmniRoute prend en charge** 22 stratégies de routage** (déclaré dans `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Le moteur Auto Combo lui-même est exposé dans le cadre de la stratégie `auto` ; les autres sont disponibles pour des combos persistants.

| Stratégie           | Description                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Liste ordonnée de première cible avec priorité explicite                                                                                                                                                                                                                                                                                                                                                                                             |
| `weighted`          | Tirage au sort proportionnel par demande selon le poids cible ; les autres cibles deviennent des replis (voir ci-dessous)                                                                                                                                                                                                                                                                                                                            |
| `round-robin`       | Parcourez les cibles dans l'ordre, par lots persistants (3 succès par cible par défaut ; voir ci-dessous)                                                                                                                                                                                                                                                                                                                                            |
| `context-relay`     | Ordre de priorité plus un résumé du transfert lorsque la conversation est transférée vers un autre compte                                                                                                                                                                                                                                                                                                                                            |
| `fill-first`        | Remplissez le quota de chaque cible avant de passer à la suivante                                                                                                                                                                                                                                                                                                                                                                                    |
| `p2c`               | Échantillonnez deux cibles et préférez la plus saine et la plus rapide                                                                                                                                                                                                                                                                                                                                                                               |
| `random`            | Mélange frais Fisher-Yates sur demande ; les requêtes consécutives peuvent démarrer sur la même cible                                                                                                                                                                                                                                                                                                                                                |
| `least-used`        | Choisissez la cible avec le moins de requêtes enregistrées dans ce combo (par modèle de compte + )                                                                                                                                                                                                                                                                                                                                                   |
| `cost-optimized`    | Essayez d’abord le prix du jeton d’entrée du catalogue le plus bas ; les prix inconnus sont les derniers (pas le coût final de la demande)                                                                                                                                                                                                                                                                                                           |
| `reset-aware` ⭐    | Marquez la session restante et le quota hebdomadaire ainsi que l'urgence de réinitialisation ; rotation des liens proches                                                                                                                                                                                                                                                                                                                            |
| `reset-window`      | Préférer les cibles dont la fenêtre de quota se réinitialise le plus tôt                                                                                                                                                                                                                                                                                                                                                                             |
| `expiry-first`      | Dépensez en premier le compte dont le quota expirerait autrement, inutilisé — le reste le plus élevé avec la date limite de réinitialisation la plus proche passe en premier.                                                                                                                                                                                                                                                                        |
| `headroom`          | Choisissez la cible avec la plus grande marge de quota restante                                                                                                                                                                                                                                                                                                                                                                                      |
| `quota-weighted`    | Répartir les demandes par disponibilité de quotas et charge en vol ; préserver l'affinité de la session                                                                                                                                                                                                                                                                                                                                              |
| `strict-random`     | Deck mélangé par combo : chaque cible est utilisée une fois avant d'être remaniée ; le dernier d'un cycle ne commence jamais le suivant                                                                                                                                                                                                                                                                                                              |
| `auto`              | Utiliser le score Auto Combo (16 facteurs) —** recommandé**                                                                                                                                                                                                                                                                                                                                                                                          |
| `lkgp`              | Dernier bon chemin connu (épingle au dernier fournisseur réussi, puis revient aux règles)                                                                                                                                                                                                                                                                                                                                                            |
| `context-optimized` | Essayez d'abord la plus grande fenêtre de contexte connue (limites de capacité du modèle résolues)                                                                                                                                                                                                                                                                                                                                                   |
| `cache-optimized`   | Préférer la connexion éligible susceptible de contenir le préfixe d'invite en cache (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                                                        |
| `fusion` 🧬         | Répartissez-vous sur un panel de modèles en parallèle, puis synthétisez une réponse via un juge (voir ci-dessous)                                                                                                                                                                                                                                                                                                                                    |
| `pipeline`          | Exécutez les cibles de manière séquentielle, en intégrant le résultat de chaque étape dans l'entrée de l'étape suivante ; seule la réponse finale est renvoyée (#6396)                                                                                                                                                                                                                                                                               |
| `jev`               | Liste de préférences classées par les utilisateurs ; Jev admet quelles entrées sont exécutées pour cette demande. Le gagnant en premier, les autres conservent votre commande. Payant : appelé uniquement lorsque `COMBO_JEV_STRATEGY_ENABLED` est activé (désactivé par défaut) ; chaque appel envoie un extrait délimité, ou la requête de recherche ou la page URL, à api.typesafe.ai. Revient à votre commande en cas d'indisponibilité (#15276) |

⭐ = Nouveau dans la v3.8.0 · 🧬 = Nouveau dans la v3.8.36

La stratégie `jev` effectue des appels TypeSafe payants uniquement lorsque `COMBO_JEV_STRATEGY_ENABLED` est activé. Une clé TypeSafe stockée à elle seule ne l'active pas. Avec le drapeau éteint, le combo conserve la commande de l'opérateur sans passer cet appel (`open-sse/services/combo/jevAsk.ts`). Lorsque OmniRoute ne trouve aucun texte utilisateur à envoyer, le combo conserve également cet ordre sans appel. Il lit uniquement `messages`, `input` et `prompt`, cela couvre donc un reclassement, une demande d'intégration dont `input` est une liste, une image dans une conversation sans texte et une recherche ou une récupération de page dans un combo qui a choisi `jev` uniquement pour le chat.

Un combo peut également choisir `jev` pour son itinéraire `search` ou `web-fetch`. Cet itinéraire envoie la requête de recherche ou la page URL à api.typesafe.ai, jamais les résultats ou le texte de la page. Le URL se passe de ses informations utilisateur, de son fragment et des paramètres de requête qui ne figurent pas sur la liste autorisée dans `open-sse/services/combo/jevWebCapabilities.ts`; son chemin est envoyé tel quel. Le fournisseur choisi par Jev s'exécute en premier et toutes les autres cibles restent dans votre commande en guise de solution de secours.

### Ordre de priorité et compatibilité des demandes

`priority` commence par la commande enregistrée dans le combo. Il s'agit de la base de référence et non d'une promesse selon laquelle la première cible configurée sera tentée pour chaque requête.

Par exemple, une requête courte peut conserver la commande enregistrée, tandis qu'une requête longue peut essayer d'abord un modèle de rang inférieur. Si l'on estime que la demande dépasse la limite de contexte connue d'une cible et qu'il reste plusieurs candidats, le filtre de compatibilité peut promouvoir les cibles qui semblent correspondre. L’estimation peut inclure à la fois le budget d’entrée et le budget de sortie demandé. Les cibles promues conservent leur ordre enregistré, et les cibles avec une fenêtre de contexte sous-dimensionnée ou inconnue les suivent, également dans l'ordre enregistré. Une fenêtre contextuelle sous-dimensionnée ou inconnue n’est pas, en soi, une exclusion définitive. Un cas encore réorganise les cibles d'ajustement : lorsque l'estimation est supérieure à un remplacement de contexte manuel mais pas plus de cinq fois, les cibles d'ajustement avec un remplacement stocké passent en premier, puis cette cible de remplacement manuel, puis les cibles d'ajustement dont la limite provient uniquement du catalogue. Un remplacement stocké peut provenir d'une découverte automatique de modèle ainsi que d'une modification par un opérateur.

L'option combo `demoteZeroOutputHeadroom`, désactivée par défaut, permet également à la sortie demandée de modifier l'ordre. Lorsqu'elle est activée, lorsqu'une requête demande un raisonnement et que le plafond de sortie connu d'une cible de raisonnement est égal `max_tokens`, les cibles ultérieures avec un plafond connu plus grand sont essayées avant elle, car le raisonnement peut utiliser tout le budget avant le début de la réponse. Activez-le dans les paramètres avancés du combo ("Essayez d'abord les modèles avec plus d'espace de sortie") ou définissez-le dans le `config` du combo. Le combo global est par défaut et les remplacements du fournisseur le refusent.

L'option modifie uniquement l'ordre. Il n'augmente jamais le `max_tokens` du client, donc il envoie lui-même la même valeur à la cible avec le plafond le plus élevé (`open-sse/services/reasoningTokenBuffer.ts`). Le plafond le plus grand est utilisé dans deux cas :

- Une requête au format OpenAI est adressée à une cible au format Claude avec un budget de réflexion numérique. Le traducteur ajoute ce budget à `max_tokens`, jusqu'au plafond de la cible (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` est défini au-dessus de la valeur demandée. OmniRoute élève ensuite `max_tokens` à cet étage, jusqu'au plafond de la cible.

Cinq choses limitent le changement :

- Un objectif fixé pour avancer uniquement après épuisement des quotas conserve sa place, et aucun objectif ultérieur ne le devance.
- Dans un combo `weighted`, une cible dont le pas a un poids `0` n'avance jamais. Cela reste une solution de repli.
- Une cible avec une fenêtre de contexte inconnue ne dépasse jamais celle dont on sait qu'elle convient.
- Aucune cible ne passe d'un groupe de contexte à un autre. Lorsqu'il est estimé que la demande dépasse la limite de contexte connue d'une cible, les cibles d'ajustement avec un remplacement de contexte stocké forment un groupe qui reste en avance sur celles du catalogue uniquement, même s'il ne reste plus d'espace de sortie. `priority` et `auto` divisent les groupes uniquement lorsque l'estimation est supérieure à un remplacement de contexte manuel, mais pas plus de cinq fois (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` conserve la commande enregistrée.

L'option n'a aucun effet dans les combos `round-robin`, `jev`, `fusion` et `pipeline`. Il ne réorganise pas non plus les entrées d'un combo qui exécute un combo imbriqué avec `nestedComboMode: "execute"`; le combo imbriqué suit son propre paramètre. Dans des stratégies telles que `cost-optimized`, `least-used` et `random`, l'affinité du cache d'invite s'exécute plus tard et peut réorganiser les cibles. Dans `context-relay` cela se produit uniquement lorsque le client envoie un `prompt_cache_key`, au niveau supérieur ou dans `metadata` (`open-sse/services/combo/targetResolution.ts`).

Par ailleurs, si `evalRouting` est activé, les résultats d'évaluation récents éligibles peuvent réorganiser les cibles avant l'exécution du filtre de compatibilité.

Lorsque vous étudiez un changement d'ordre, comparez les cibles tentées pour la demande réelle avec la liste enregistrée. Vérifiez le routage basé sur l'évaluation ainsi que les fenêtres contextuelles et les remplacements des cibles. Le journal `Trying model N/M` donne la position dans l'ordre de tentative de la requête, et non l'emplacement configuré. L'outil MCP `omniroute_simulate_route` signale une arborescence de secours à partir de la liste configurée. Il accepte une estimation de jeton pour le calcul des coûts, pas un corps de requête, et n'exécute pas le filtre de compatibilité de requête en direct. Une sonde courte ou la simulation peut donc montrer un ordre différent d'une requête longue.

### sémantique `weighted`

`weighted` est un** tirage au sort proportionnel par demande** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), pas un égaliseur :

- Chaque demande attire** un** pas avec probabilité `weight / totalWeight`; les étapes restantes sont classées par poids décroissant comme chaîne de repli pour cette demande.
- Un pas dont le poids est `0` (ou manquant) est** jamais dessiné** alors que toute autre étape a un poids > 0 — elle ne peut servir de solution de repli qu'après l'échec de l'étape dessinée. Seulement quand** tous** les poids sont 0 et la sélection devient uniforme.
- Les étapes dont les cibles sont toutes indisponibles le disjoncteur du fournisseur — `OPEN`, le temps de recharge de la connexion et le verrouillage du modèle — sont supprimés du tirage avant qu'ils ne se produisent (`open-sse/services/combo/targetResolution.ts`), de sorte qu'une seule étape saine peut temporairement gagner chaque demande.
- `stickyWeightedLimit` (configuration combinée, `1` = off par défaut) épingle l'étape dessinée pour autant de succès consécutifs avant de redessiner.

Pour une rotation stricte, utilisez `round-robin`; des poids égaux sur `weighted` donnent un équilibre statistique — et non un équilibre — strict.

### Mode pipeline agent

Un combo `pipeline` avec au moins deux modèles peut opter pour le routage planner/executor avec `config.agenticOrchestration.enabled`. La première cible possède la planification et les réponses finales ; la deuxième cible émet des appels d’outils natifs du client. OmniRoute détecte les suites des résultats de l'outil à partir du protocole de requête, demande au planificateur si un autre cycle d'outils est nécessaire et fait de l'exécuteur ou du planificateur l'étape finale face au client de manière dynamique.

`config.agenticOrchestration.contextCompaction` facultatif applique un budget de charge utile distinct avant chaque expédition du planificateur ou de l'exécuteur. Activez-le explicitement :

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Il s'agit de budgets de caractères JSON sérialisés sélectionnés par l'opérateur, et non de fenêtres de contexte de jeton ou de limites en amont garanties. Le modèle exact IDs remplace la valeur par défaut. Au-dessus du seuil, le compactage supprime les définitions d'outils identiques, réduit les preuves d'outils surdimensionnées avec un résumé et supprime les anciens groupes d'historique complet pour atteindre le ratio cible. Il conserve les instructions system/developer, la dernière demande de l'utilisateur, le dernier cycle d'outils incluant calls/results parallèle et l'instruction de routage principale de Gemini. Les instructions de niveau supérieur et les paramètres des outils sont conservés. Un marqueur d'omission enregistre l'historique des suppressions ; il s'agit d'un découpage déterministe, pas d'un résumé sémantique. Si le contexte épinglé dépasse toujours le budget, la requête renvoie 413 avant de contacter le modèle. Avec le compactage désactivé ou en dessous du seuil, la requête passe sans modification.

Lors des continuations de résultats d'outils, OmniRoute arrête également l'exécution lorsque deux tours consécutifs terminés répètent les mêmes appels d'outil avec des résultats inchangés, ou lorsque chaque résultat explicitement marqué dans deux tours consécutifs a échoué. Les résultats modifiés autorisent des appels répétés (par exemple, un sondage). La protection se réinitialise à la demande d'un nouvel utilisateur, regroupe les appels parallèles en un seul cycle et prend en charge les historiques Anthropic, Chat Completions, Réponses et Gemini. Le planificateur reçoit la raison et possède la réponse finale même s'il demande un autre tour d'outil.

Les modèles supplémentaires après la deuxième cible reçoivent des sauvegardes d'exécuteur ordonnées. Une réponse HTTP ou une exception de transport ayant échoué passe à l'exécuteur suivant, transportant la même décision de planificateur et les mêmes outils natifs, mais l'invite d'étape et la connexion résolue de cet exécuteur. La première réponse réussie est renvoyée inchangée, y compris le streaming SSE ; les échecs après le démarrage réussi d’un flux ne peuvent pas être réessayés ici. Si tous les exécuteurs échouent, le dernier échec est renvoyé. Le client abandonne l’envoi d’arrêt.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

L'exécuteur peut émettre plusieurs appels indépendants en une seule réponse. Les appels dépendants sont traités lors des tours ultérieurs de résultat de l'outil client, le planificateur examinant chaque résultat. `maxToolRounds` est par défaut `8` et accepte `1`–`32`; une fois atteint, le planificateur doit produire la meilleure réponse finale disponible. Les décisions du planificateur interne sont mises en mémoire tampon, tandis que la réponse sélectionnée destinée au client conserve la préférence de diffusion en continu d'origine.

### `round-robin` sticky batch et extension de compte

Le round-robin est un processus groupé et non une requête par étape :

- `stickyRoundRobinLimit` (configuration combinée, puis `comboStickyRoundRobinLimit`, puis `settings.stickyRoundRobinLimit`, par défaut** 3** ) conserve le même objectif pour autant de succès consécutifs avant la rotation. Définissez le remplacement du combo sur `1` pour une rotation à une demande. L'éditeur de combo affiche la valeur effective et de quelle couche elle provient.
- `connectionAwareExpansion` (configuration combinée, puis paramètres, par défaut** FAUX** ) étend chaque étape au niveau du fournisseur en cibles par compte avant la rotation. Les stratégies du groupe B (prioritaire, pondérée, round-robin, aléatoire, p2c, la moins utilisée, optimisée en termes de coût, lkgp, fill-first, strict-random, optimisée pour le contexte, optimisée pour le cache, relais contextuel, fusion, pipeline, jev) conservent une vue au niveau du fournisseur jusqu'à ce que cette option soit activée. L'éditeur combo expose hériter/on/off ; hériter utilise la valeur par défaut globale (off).
- Routage de localité d'invite-cache (`promptCacheAffinityEnabled`, par défaut** vrai** ) réorganise les connexions épinglées afin que les clés de cache correspondantes restent sur un seul compte. Il a la priorité sur la rotation circulaire et pondérée entre les étapes épinglées par compte. Désactivez-le sous Paramètres par défaut de → Combo si vous avez besoin d'une rotation stricte. Il n’y a pas de remplacement par combo.

Pour une rotation multi-comptes sur un seul modèle, préférez** une étape de compte dynamique** ( `connectionId` vide, pool entier) avec limite collante `1`, pas trois `connectionId` épinglés. Les étapes épinglées et l'affinité s'effondrent sur le même compte même pendant que le compteur RR avance.

### Retenue de raisonnement (opt-in)

Par défaut, un combo valide une cible de streaming au moment où son premier événement comporte un raisonnement. Une cible qui raisonne pendant un moment puis est coupée a déjà validé le flux, donc le combo ne peut pas basculer proprement. La retenue comble cet écart pour les combos qui le demandent :

- Il a besoin de l'indicateur de fonctionnalité `COMBO_REASONING_HOLDBACK_ENABLED` (par défaut** désactivé** ) et `retainReasoningBeforeAnswer: true` dans les combos** propre** configuration. Les paramètres par défaut de → Combo ne l'accordent jamais.
- Portée : une demande de discussion en streaming à choix unique avec un historique en texte brut (pas d'outils, de résultats d'outils ou de média), pas de session liée ou de modèle épinglé et une expédition séquentielle (pas de couverture, pas de cible prioritaire protégée). Tout le reste conserve le comportement d'aujourd'hui. Il s'exécute à l'intérieur de la porte de première sortie par cible, il a donc également besoin d'un délai d'attente par cible supérieur à `0`: avec le délai d'attente désactivé, la retenue n'est pas appliquée (le raisonnement circule comme d'habitude) et le coureur enregistre un avertissement qui nomme la cible.
- Pendant que la cible envoie uniquement des raisonnements, des événements de rôle ou des commentaires, le flux est suspendu. Le premier jeton de réponse, l'appel d'outil, le refus, la raison de fin ou la trame non reconnue le valident et chaque octet détenu atteint le client une fois, dans l'ordre. Au plus** 64 KiB** est maintenu, et le budget de premier résultat restant de l'objectif s'applique toujours.
- Si la cible est coupée, expire ou dépasse le plafond pendant le raisonnement, le combo passe à la cible suivante. La même chose se produit lorsque le tour se ferme sur la limite de sortie (`finish_reason` `length`, ou un `max_tokens` brut ) après raisonnement uniquement : rien de cette cible n'atteint le client, et lorsqu'aucune cible ultérieure ne répond, le combo renvoie son erreur `502` agrégée. Seule une coupure ou un délai d'attente laisse un brouillon ; le débordement et la limite de sortie n'en transmettent jamais un. Le brouillon est transmis uniquement à une cible dont le fournisseur est répertorié dans le combo `reasoningCheckpointProviders`, cité comme données JSON non fiables dans un message système principal avec des chaînes en forme d'informations d'identification rédigées. Une cible qui n'est pas répertoriée, ou une requête qui pourrait appeler des outils, récupère le corps d'origine. Un raisonnement signé, chiffré ou caché ne fait jamais partie d’un brouillon.
- Le brouillon reste en mémoire pour la demande uniquement. Il n'est jamais enregistré et la répartition qui le transmet est traitée comme une requête sans journalisation : aucun journal d'appels, capture de pipeline ou charge utile de requête conservée ne conserve le corps qui le transporte (les compteurs d'utilisation et les résultats sont toujours enregistrés).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Reprendre un flux coupé (opt-in)

La retenue ci-dessus gère une coupure pendant le raisonnement. Une coupure après qu'une partie de la réponse soit parvenue au client est un cas différent : le combo peut la reprendre à la cible suivante.

- Il a besoin de l'indicateur de fonctionnalité `COMBO_STREAM_CHECKPOINT_ENABLED` (par défaut** désactivé** ), `resumeStreamFromCheckpoint: true` dans les combos** propre** config et un `reasoningCheckpointProviders` non vide ; seule une cible ultérieure d'un fournisseur coté peut prendre le relais. Il n'a pas besoin `retainReasoningBeforeAnswer`.
- La portée est la même que celle de la retenue (streaming, achèvements de chat à choix unique, historique en texte brut, pas de session liée ni de modèle épinglé, envoi séquentiel).
- Un remplacement par coupe, admis par les portes normales, en utilisant un emplacement de `maxGlobalAttempts`. Il doit faire écho à une ancre exacte du texte délivré ; le client ne reçoit alors que ce qui suit. Sans ancre correspondante, ou en cas d'échec, le client conserve son préfixe et obtient l'échec d'origine.

Détails, limites et préséance sur la continuation de même cible : [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Stratégie de fusion

`fusion` est la seule stratégie qui ne sélectionne **pas** une cible unique. Elle distribue la requête
à **tous les modèles du panel en parallèle**, puis un **modèle juge** configurable synthétise
une réponse finale unique à partir de toutes les réponses du panel. Portée depuis le projet amont `decolua/9router`
(conception Fusion d’OpenRouter) ; implémentation dans `open-sse/services/fusion.ts`.

Fonctionnement :

0. **Contournement pour les requêtes avec outils** — une requête contenant un tableau `tools` non vide avec
   `tool_choice` qui n’est pas explicitement défini sur `"none"` ignore entièrement le panel : elle est acheminée directement vers
   un modèle unique (le juge configuré ou `panel[0]`), avec `tools`/`tool_choice`
   transmis sans modification. Les membres du panel n’ont pas accès aux outils, et la
   directive de synthèse du juge décourage l’émission d’appels d’outils ; les clients
   agentiques ou utilisant des appels d’outils obtiennent ainsi une véritable décision d’appel d’outil plutôt qu’un texte synthétisé (#6771).
1. **Distribution** (uniquement pour les requêtes sans outils) — la requête est envoyée simultanément à chaque
   modèle du panel, en imposant le mode non-streaming et en retirant les outils (le juge a besoin d’un
   texte complet pour effectuer la synthèse).
2. **Collecte avec délai de grâce après quorum** — dès que `minPanel` réponses sont reçues, un court
   délai de grâce démarre pour les retardataires, puis la fusion se poursuit avec les réponses collectées.
   Cela limite l’impact du modèle le plus lent sur le temps d’exécution total, dans la limite d’un délai d’expiration strict.
3. **Synthèse par le juge** — les réponses du panel sont anonymisées (`Source 1`, `Source 2`, … — afin que
   le juge évalue le fond plutôt que la marque du modèle) et transmises au juge, qui analyse
   le consensus, les contradictions, la couverture partielle, les perspectives uniques et les angles morts, puis
   rédige **une** réponse faisant autorité. L’appel au juge conserve le paramètre `stream` d’origine
   du client ainsi que les outils, afin que le streaming et l’utilisation ultérieure d’outils restent possibles.
4. **Dégradation contrôlée** — 0 réponse du panel → `503` ; exactement 1 réponse survivante → cette réponse
   est renvoyée directement (rien à fusionner) ; un panel constitué d’un seul modèle répond directement.

Un membre du panel peut également être une étape `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) référençant
un autre combo — il est résolu comme **une seule voix opaque du panel** (une distribution récursive complète vers le
combo référencé, et non une distribution vers les propres cibles de ce combo), avec les mêmes protections contre
la profondeur excessive et les cycles que celles déjà utilisées par toutes les autres stratégies consommant des références `combo-ref` (#6764).

### Configuration

La configuration s’effectue dans le blob `config` du combo (aucune migration de schéma — elle réutilise la table
`combos` existante) :

| Champ                                    | Type     | Valeur par défaut       | Objectif                                                                                            |
| :--------------------------------------- | :------- | :---------------------- | :-------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | premier modèle du panel | Modèle qui synthétise la réponse finale                                                             |
| `config.fusionTuning.minPanel`           | `number` | `2`                     | Nombre de réponses réussies requis avant le démarrage du délai de grâce (limité à `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`                  | Durée d’attente des retardataires une fois le quorum atteint                                        |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`                 | Limite absolue empêchant un modèle bloqué de retarder indéfiniment la requête                       |

Les valeurs par défaut sont définies dans `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Exemple

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Appelez-le ensuite comme n’importe quel autre combo : `{"model":"fusion-panel","messages":[...]}`.

## Usine virtuelle de combos automatiques

Le moteur Auto Combo ne nécessite pas de combos prédéfinis. Au lieu de cela, `open-sse/services/autoCombo/virtualFactory.ts` crée des candidats à la volée :

1. Extrait `getProviderConnections({ isActive: true })` (toutes les connexions activées)
2. Filtre ceux qui disposent d'informations d'identification valides (clé API ou jeton OAuth non expiré via `hasUsableOAuthToken()`)
3. Références croisées avec `getProviderRegistry()` pour la disponibilité des modèles, tarification +
4. Pour chaque tuple `(provider, model, connection)`, construit un `VirtualAutoComboCandidate`
5. Choisit `connection.defaultModel` (ou le premier modèle du registre) comme cible de répartition
6. Note chaque candidat en utilisant le `scorePool()` à 16 facteurs et le poids de la variante
7. Renvoie le `AutoComboConfig` en mémoire résultant pour `handleComboChat()` — n'a jamais persisté dans DB

Cela signifie** l'ajout d'un nouveau fournisseur avec `auto/*` activé élargit automatiquement le pool de candidats** — aucune édition manuelle de combo n'est nécessaire. Le combo virtuel est reconstruit à la demande, de sorte que les connexions nouvellement ajoutées ou nouvellement saines sont immédiatement récupérées.

Le générateur de candidats réutilise les lignes de catalogue décodées, synchronisées et personnalisées uniquement lorsque la valeur SQLite actuelle est inchangée. Il ne met pas en cache le pool de candidats, de sorte que les modifications et suppressions du catalogue sont reflétées dans la prochaine version.

## Autoréparation

- **Exclusion temporaire** : score < 0,2 → exclusion pendant 5 min (temporisation progressive, 30 min max.)
- **Prise en compte du disjoncteur** : OPEN → exclusion automatique ; HALF_OPEN → requêtes de test
- **Mode incident** : >50 % OPEN → désactivation de l’exploration, maximisation de la stabilité
- **Récupération après temporisation** : après une exclusion, la première requête est un « test » avec un délai d’expiration réduit

## Exploration des bandits

5 % des requêtes (configurables) sont acheminées vers des fournisseurs aléatoires pour exploration. Désactivé en mode incident.

Une conversation qui possède déjà un compte utilisable ne participe pas aux tirages aléatoires : ni l'exploration ni la rotation entre scores proches ne la déplacent, car un déplacement coûte le cache d'invites amont. Il reste sur le modèle sur lequel il a ouvert même lorsqu'un modèle moins cher est disponible : l'avantage de prix d'un autre modèle ne compte pas pour le déplacer, et un prix plus élevé compte toujours pour ce modèle. Il change de modèle lorsque le score d'un autre candidat est supérieur d'au moins 0,1 sans cet avantage (par exemple, les deux ont été mesurés et l'autre est beaucoup plus rapide), lorsque son modèle est au-dessus du budget de la demande, ou lorsque son compte est en pause, hors quota ou en dehors de la liste des clés API. Un modèle sans latence mesurée est noté avec une latence supposée ; lorsque l'on suppose l'un ou l'autre côté de cette comparaison, l'autre modèle ne compte pas plus rapidement que celui utilisé. De nouvelles conversations sont toujours présentes, tout comme chaque demande lorsque `disableSessionStickiness` est activé. Cela s'applique aux routeurs `rules` et `score`.

## API

Il y a** pas de point de terminaison `POST /api/combos/auto` dédié** — Auto-Combo est consommé de deux manières :

1. **Zéro configuration (recommandé) :** Envoyez toute demande de fin de chat avec `model: "auto"` ou `model: "auto/<variant>"`. L'usine virtuelle construit le combo par requête — sans persistance, aucun appel API n'est nécessaire.

2. **Combo persistant avec `strategy: "auto"`:** Créez un combo régulier via `POST /api/combos` et définissez `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Le même moteur de notation est utilisé ; le combo est stocké dans `combos` et réutilisable par ID.

Pour la découverte, `GET /api/combos/auto` répertorie chaque variante avec son pool de candidats résolus plus `context_length` / `max_output_tokens` — le MAX dans les fenêtres du pool de candidats. Les clients (par exemple le plugin opencode) doivent annoncer ces valeurs au lieu de `0`: un contexte nul désactive complètement l'auto-compaction de l'opencode, laissant les sessions se développer jusqu'à ce que la purge de l'historique de la passerelle détruise le contexte. MAX peut faire de la publicité en toute sécurité, car le pré-filtre de contexte de combinaison automatique achemine les demandes surdimensionnées vers des candidats à grande fenêtre.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Stratégies de routeur automatique

Les combos `strategy: "auto"` persistants peuvent définir `config.routerStrategy` (ou l'ancien `config.auto.routerStrategy`) sur l'un des éléments suivants :

- `rules` — notation pondérée par défaut
- `score` — sélectionne le score pondéré configuré le plus élevé. Les liens exacts préservent l’ordre configuré des candidats ; les échantillons `explorationRate` existants du pool classé complet. Une conversation en cours reste sur son modèle sauf si une autre obtient un score supérieur d'au moins 0,1 sans compter un prix inférieur.
- `cost` / `eco` — fournisseur sain le moins cher
- `latency` / `fast` — latence p95 la plus basse avec pénalité de fiabilité
- `sla-aware` / `sla` — préfère les candidats qui satisfont à la latence p95, au taux d'erreur et au coût optionnel SLOs
- `lkgp` — dernier bon fournisseur connu en premier
- `nadir` — demande la décision de [Nadir](https://getnadir.com) API de quel modèle dans le pool l'invite a besoin ; opt-in, échec d'ouverture à `rules`
- `decision` — demande à un décideur configuré (TypeSafe System One, votre propre décision URL ou l'un des propres modèles du combo) quel modèle du pool correspond à la demande ; derrière l'indicateur `COMBO_DECISION_ROUTER_ENABLED` désactivé par défaut, ouverture en cas d'échec sur `rules`

### Stratégies de routeur en détail

Le moteur auto-combo expose 7 enfichables**RouterStrategy** implémentations que vous pouvez échanger via `config.routerStrategy` (ou l'ancien `config.auto.routerStrategy`). Chaque stratégie sélectionne un fournisseur dans le pool de candidats, en fonction d'un `RoutingContext` (type de tâche, conseils tool/vision, estimation du jeton, politique SLA facultative, dernier fournisseur bon connu facultatif).

#### 1. `rules` (par défaut) — notation pondérée à 16 facteurs

Encapsule le moteur de notation existant. Filtre les candidats au disjoncteur `OPEN`, puis exécute `scorePool()` avec le type de tâche actuel et `getTaskFitness()`, en sélectionnant le fournisseur le mieux noté.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Quand utiliser** : Défaut. À utiliser lorsque vous souhaitez un compromis équilibré sur tous les signaux.

**Alias** : `rules` (pas d'alias)

---

#### 2. `cost` / `eco` — fournisseur sain le moins cher

Trie le pool de candidats par `costPer1MTokens` (croissant) et sélectionne le moins cher. Filtre d'abord les candidats `OPEN`.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Quand utiliser** : charges de travail sensibles au coût, traitement par lots ou tâches en arrière-plan.

**Alias** : `cost`, `eco`

---

#### 3. `latency` / `fast` — latence p95 la plus basse avec pénalité de fiabilité

Trie par `p95LatencyMs + (errorRate * 1000)`. La pénalité liée au taux d'erreur garantit que les fournisseurs peu fiables sont classés moins bien, même si leur latence nominale est faible.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Quand utiliser** : charges de travail sensibles à la latence comme le chat en temps réel, la saisie semi-automatique ou les assistants de codage interactifs.

**Alias** : `latency`, `fast`

---

#### 4. Conformité `sla-aware` / `sla` — latency/error/cost SLO

Note chaque candidat en fonction de sa conformité à la politique SLO configurée :

| Facteur            | Poids | Formule                                           |
| ------------------ | ----- | ------------------------------------------------- |
| Score de latence   | 35%   | `threshold / max(value, ε)`                       |
| Score d'erreur     | 35%   | `threshold / max(value, ε)`                       |
| Bilan de santé     | 15%   | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| Note de coût       | 10%   | `threshold / max(value, ε)` ou inverse normalisé  |
| Score de stabilité | 5%    | latence normalisée inverse stddev                 |

Lorsque `hardConstraints: true`, les candidats sont triés principalement par** score d'infraction** (dans quelle mesure ils dépassent n'importe quel SLO), puis par score composite. Sinon, c'est juste le score composite.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**champs SLA** (défini sur la configuration combo):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Quand utiliser** : charges de travail de production avec des budgets de latence, de taux d'erreur ou de coûts stricts.

**Alias** : `sla-aware`, `sla`

---

#### 5. `lkgp` — dernier bon fournisseur connu en premier

Essaie le** dernier bon fournisseur connu** (si défini) d'abord, puis revient à la stratégie `rules`. Utile pour la persistance de la session — le même fournisseur gère les demandes de suivi dans une conversation.

Lorsque le prix a le poids le plus élevé (le pack `cost-saver` ou des poids personnalisés qui font la même chose), il note les modèles de ce fournisseur et sélectionne le meilleur. La vitesse ne compte que lorsque chacun de ces modèles a une latence mesurée. Une conversation reste sur son modèle actuel à moins qu’une autre ne l’emporte clairement. Avec tout autre poids, il sélectionne le premier modèle de la piscine.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Quand utiliser** : conversations à plusieurs tours dans lesquelles vous souhaitez que le même fournisseur gère les demandes de suivi (par exemple, pour la mise en cache, la continuité du contexte ou la cohérence des prix).

**Alias** : `lkgp` (pas d'alias)

---

#### 6. Choix du modèle à détection d'invite `nadir` — via Nadir

Chaque stratégie ci-dessus classe les candidats selon leur propre télémétrie ; aucun d’eux ne lit la demande. `nadir` envoie le dernier tour de l'utilisateur ainsi que les identifiants de modèle du pool à la décision de [Nadir](https://getnadir.com) API (`POST /v1/bucket`) et achemine vers le modèle que Nadir sélectionne dans ce menu (`simple` → le modèle le moins cher, `complex` → celui de la frontière). La connexion desservant ce modèle est toujours sélectionnée par `rules`, donc le quota, la santé et le coût continuent de décider quel compte.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` et `OMNIROUTE_NADIR_BASE_URL` sont des solutions de secours env pour les deux chaînes. `baseUrl` n'est nécessaire que pour un Nadir auto-hébergé (un `/v1` final est toléré). Les appels sans clé atterrissent sur le niveau anonyme de Nadir, dont le débit est limité par IP. Avec une clé ( [créer une](https://app.getnadir.com/dashboard/api-keys) ), chaque décision est enregistrée sur votre tableau de bord Nadir et compte comme une demande Nadir : les 50 premières par mois sont gratuites, puis chacune prélève des frais par demande sur un solde prépayé ( [prix actuel](https://getnadir.com/pricing) ). Sur un solde vide, Nadir répond HTTP 402, la ligne de journal porte sa raison `balance_empty` et le combo route avec `rules` jusqu'à ce que vous rechargez. Configuration complète et vérification : [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Ce qui sort de la boîte : le texte du dernier message utilisateur (16 000 premiers caractères), les identifiants du modèle candidat et une balise de canal `source: "omniroute"`. Aucune invite système, historique, outils ou en-têtes.

Le comportement d'échec est un échec d'ouverture : un délai d'attente (2 000 ms par défaut), un non-2xx, un hôte inaccessible, une réponse mal formée ou une sélection en dehors du pool se résout en décision `rules` et la raison est préfixée `NadirStrategy: fallback (…)`. Après un appel échoué, la stratégie ignore le réseau pendant 30 s, donc une panne coûte un délai d'attente toutes les 30 s au lieu d'un par demande ; après un 401, 402 ou 403 (clé défectueuse ou solde vide) il attend 5 minutes. Les événements de routage signalent `strategy: "nadir"` uniquement lorsque Nadir a réellement fait son choix.

**Quand utiliser** : trafic à difficulté mixte sur un pool qui s'étend sur plusieurs niveaux de modèle (un modèle petit, intermédiaire et frontalier), où toujours frontière est le coût que vous souhaitez réduire.

**Alias** : `nadir` (pas d'alias)

---

#### 7. Le décideur enfichable `decision` — choisit le modèle

`decision` demande à un** décideur** quel modèle dans le pool correspond à la demande, puis restreint le pool à ce modèle et laisse `rules` choisir la connexion (le quota, la santé et le coût choisissent toujours le compte). Le décideur est défini dans le bloc de décision du combo — `config.decision` lorsque les boutons du routeur se trouvent en haut de `config` (ce qu'écrit le tableau de bord), ou `config.auto.decision` à côté de `config.auto.routerStrategy`:

| `decider`     | Qui répond                                                                                                                   | Besoins                                       |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), modèle par défaut `jev-latest`                            | une connexion `typesafe` ou la clé env        |
| `http`        | votre propre décideur sur `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) ou `"openai-chat"` (achèvements de chat) | `baseUrl` + `model`; clé en option            |
| `combo-model` | un de vos modèles prestataires, appelé en cours comme le juge de fusion                                                      | `model` comme `provider/model` (pas de combo) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Champs (validés par un schéma strict à la sauvegarde et à nouveau au moment de la requête) :

- `decider` — `systemone`, `http` ou `combo-model`.
- Modèle `model` — TypeSafe, le modèle de décision de votre URL ou le `provider/model` d'un appel de modèle combo (jusqu'à 200 caractères).
- `baseUrl` — `http` uniquement : un `http(s)` URL jusqu'à 500 caractères, sans informations d'identification, requête ou fragment. Un URL pointant sur ce OmniRoute (loopback + `PORT`) est refusé.
- `wire` — `http` uniquement : `systemone` (par défaut) ou `openai-chat`.
- `connectionId` — la connexion stockée dont la clé est utilisée (uniquement dans les connexions autorisées de la clé API appelante). Sans cela, `systemone` lit une connexion `typesafe` et chaque décideur réseau revient à `OMNIROUTE_DECISION_API_KEY`. Il n'y a pas de champ `apiKey` : une clé n'est jamais stockée dans un combo.
- `timeoutMs` — entier, 100-5 000, 2 000 par défaut.
- `minConfidence` — 0–1 ; une réponse de faible confiance revient à `rules` (un décideur qui ne rapporte aucune confiance compte pour 0).
- `descriptions` — jusqu'à 50 entrées (clé jusqu'à 300, texte jusqu'à 1 000 caractères), saisies par identifiant de modèle ou `provider/model`; les entrées non définies obtiennent une description générée du classement des coûts.

**Drapeau.** `COMBO_DECISION_ROUTER_ENABLED` (par défaut `false`) bloque chaque décideur. Lorsqu'il est éteint, un combo `decision` ne lit aucun identifiant, n'effectue aucun appel et achemine avec `rules`; le journal indique `fallback (disabled)`. Une clé stockée seule ne l’allume jamais. Les combos sans bloc de décision ne sont pas du tout affectés.

**Ce qui sort de la boîte.** Uniquement le texte du dernier message utilisateur (jusqu'à 8000 caractères ; chat/Claude `messages` ou Réponses `input`) et le menu des identifiants de modèle avec leurs descriptions. Jamais l'invite du système, les réponses `instructions`, les outils, l'historique, les en-têtes ou les données de compte. Les appels réseau passent par la garde sortante du fournisseur sans nouvelle tentative, sans redirection et avec un plafond de réponse de 64 KB. L'appel `combo-model` est sans streaming, sans outil, `temperature: 0`, avec un budget de 256 jetons ; une décision lancée dans un appel de décision est refusée.

**Comportement d'échec** est fail-open : tout échec est résolu par la décision `rules`, et la raison se lit `decision(<decider>): fallback (<reason>)`, avec `<reason>` l'un des `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` ou `no_user_text`. Après un délai d'attente, une erreur HTTP ou une erreur réseau, le point de terminaison est ignoré pendant 30 s. Une sélection réussie lit `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Aucun URL, clé, invite ou corps en amont n'atteint le journal.

Le générateur de combo affiche ces champs lorsque la stratégie du routeur est `decision`, avec les descriptions générées comme espaces réservés et un** Décision de test** bouton qui appelle `POST /api/combos/decision-preview` une fois avec les paramètres non enregistrés (même indicateur).

**Quand utiliser** : trafic à difficulté mixte où vous souhaitez que le niveau soit sélectionné par demande par un classificateur que vous choisissez, et non par Nadir spécifiquement.

**Alias** : `decision` (pas d'alias)

---

### Stratégies de routeur personnalisées

Vous pouvez enregistrer votre propre implémentation `RouterStrategy` via le API public :

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Alors utilisez-le :

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Guide de sélection de stratégie de routeur

| Cas d'utilisation            | Stratégie   | Raison                                         |
| ---------------------------- | ----------- | ---------------------------------------------- |
| Charge de travail équilibrée | `rules`     | — par défaut prend en compte tous les facteurs |
| Minimiser les coûts          | `cost`      | Choisit toujours le moins cher                 |
| Minimiser la latence         | `latency`   | Choisit le fournisseur fiable le plus rapide   |
| SLOs strict                  | `sla-aware` | Filtres par seuils p95/error/cost              |
| Chat multi-tours             | `lkgp`      | Adhérence de la session                        |
| Difficulté mixte             | `nadir`     | Sélectionne le niveau de modèle par invite     |
| Propre classificateur        | `decision`  | Votre décideur choisit le modèle               |

Champs compatibles SLA :

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Adéquation aux tâches

Plus de 30 modèles évalués sur 6 types de tâches (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Prend en charge les motifs génériques (par ex., `*-coder` → score élevé en programmation).

## Récapitulatif des variantes automatiques

`AutoVariant` dans `autoPrefix.ts` déclare** 7 valeurs** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together avec `auto` nu (géré par `parseAutoPrefix()` comme `variant: undefined`) et les deux superpositions de niveau plat `auto/subscription` et `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` dans `builtinCatalog.ts`), il y a** 10 modèle plat IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Au-delà de ceux-ci, les compositions `auto/<category>[:<tier>]` et [`auto/<family>[:<tier>]`](#model-families-and-tiers) et les alias `auto/best-*` / `auto/pro-*` dans `builtinCatalog.ts` sont également résolus.

## Comment les niveaux s’intègrent à Auto-Combo

La fonction de notation à 16 facteurs (`open-sse/services/autoCombo/scoring.ts`) traite l’appartenance à un niveau comme deux signaux : `tierPriority` (0.0476) et `tierAffinity` (0.0476). Consultez le [tableau canonique des facteurs de notation](#how-it-works-persisted-auto-combos) ci-dessus pour voir l’ensemble complet de `DEFAULT_WEIGHTS` — les substitutions propres à chaque pack (ship-fast/cost-saver/quality-first/
offline-friendly) sont répertoriées dans le tableau « Profils de pondération par pack ».

Le niveau seul ne force **pas** la priorité du niveau 1 : si la latence du niveau 1 est mauvaise ou si le rapport coût-qualité n’est pas optimal, le niveau 2 l’emporte. Pour imposer l’ordre des niveaux, utilisez la stratégie de combinaison `priority` et classez les fournisseurs par niveau.

Pour favoriser fortement le niveau 1 (abonnement), augmentez le poids de `tierPriority` :

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Consultez [`docs/guides/TIERS.md`](../guides/TIERS.md) pour connaître les définitions des niveaux et la classification des fournisseurs.

## Tests et couverture

### Matrice déterministe de décision de routage (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` prouve le routage** décision** des stratégies publiques qu'il couvre de bout en bout à travers le véritable pipeline combo avec un amont simulé. La couverture comprend :

- 18 des 22 stratégies publiques `ROUTING_STRATEGY_VALUES` (ordonnées, pondérées, coût, contexte, fusion, …) ; `quota-weighted`, `cache-optimized`, `pipeline` et `jev` ne sont pas exercés par la matrice et s'appuient sur leurs propres tests unitaires.
- `quota-share` (interne) de bout en bout : équité DRR dépriorisation de la saturation + via la vraie couture `selectQuotaShareTarget` (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- Couverture de transfert universelle `context-relay` sur chaque nombre de cibles.

Cette suite s'exécute dans CI (`test:integration` job) avec `--test-concurrency=1` et `--test-force-exit`, elle est donc déterministe et ne nécessite pas d'informations d'identification en direct.

### Fumée en direct fermée (NOT chez CI — vrais fournisseurs)

| Commande                               | Ce que ça fait                                                                         |
| :------------------------------------- | :------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Routage réel en cours avec `RUN_COMBO_LIVE=1`; instantanés d'un OmniRoute DB en direct |
| `npm run test:combo:live:vps`          | appels HTTP contre un serveur OmniRoute en direct (set `COMBO_LIVE_BASE_URL`)          |
| `npm run test:combo:live:vps:failover` | Idem, avec des scénarios de basculement délibérés                                      |

Ces tests de fumée exercent le chemin réel du fil (combo → supplier → complétion). Ils sont intentionnellement exclus de CI car ils nécessitent des informations d'identification en direct et un accès VPS.

---

## Fichiers

| Déposer                                                   | But                                                                                                                             |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `open-sse/services/autoCombo/scoring.ts`                  | Fonction de notation à 16 facteurs, `DEFAULT_WEIGHTS`, norme de pool                                                            |
| `open-sse/services/autoCombo/taskFitness.ts`              | Recherche de condition physique de tâche modèle ×                                                                               |
| `open-sse/services/autoCombo/engine.ts`                   | Logique de sélection, bandit, plafond budgétaire                                                                                |
| `open-sse/services/autoCombo/selfHealing.ts`              | Exclusion, sondes, mode incident                                                                                                |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 profils de poids (expédition rapide, économie de coûts, qualité d'abord, convivial hors ligne, fiabilité d'abord, mode chaos) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | analyseur de préfixe `auto/` + 6 variantes                                                                                      |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Construit `AutoComboConfig` en mémoire à partir de connexions en direct                                                         |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Hook de test pour le registre des fournisseurs moqueurs                                                                         |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 stratégies)                                                                                       |
| `src/sse/handlers/chat.ts`                                | Intégration : court-circuit de préfixe automatique                                                                              |
