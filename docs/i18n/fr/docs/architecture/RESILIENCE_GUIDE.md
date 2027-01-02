# Resilience Guide (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute a trois mécanismes de résilience distincts mais liés. Chacun a une portée et un objectif différents. Gardez-les séparés lors du débogage du comportement de routage.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Source : [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Priorité Env-vs-dashboard pour les bascules de résilience.** Les bascules de résilience opt-in issues de l'environnement — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — ne fournissent que le _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Un booléen persistait dans `resilienceSettings` (Dashboard →** Paramètres de résilience →** / `PATCH /api/resilience`, stocké dans `key_value`) l'emporte sur la valeur env : la normalisation (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) conserve le booléen stocké chaque fois qu'il en existe un. Définir une telle variable d'environnement sur `true` sur un déploiement où le tableau de bord a déjà enregistré `false` ne change donc rien — activez la bascule** Paramètres de résilience →** (ou effacez le champ stocké) à la place.

## 1. Disjoncteur du fournisseur

**Portée:** fournisseur complet (par exemple, `glm`, `openai`, `anthropic`).

**But:** arrêtez d'envoyer du trafic à un fournisseur qui échoue à plusieurs reprises au niveau upstream/service.

**Mise en œuvre:**

- Classe de base : `src/shared/utils/circuitBreaker.ts`
- Câblage : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Statut API: `GET /api/monitoring/health`
- Réinitialiser API: `POST /api/resilience/reset`
- Emballages : `open-sse/services/accountFallback.ts`
- table DB : `domain_circuit_breakers`

**États :**

- `CLOSED` — trafic normal autorisé
- Le trafic `DEGRADED` — est toujours autorisé, mais les échecs élevés des fournisseurs sont suivis ; revient à `CLOSED` sur suffisamment de succès, sur un test de connexion valide, ou après la plus longue attente de `OPEN` pour le dernier type d'échec (sa valeur `cooldownByKind`, sinon `resetTimeout`, × `maxBackoffMultiplier`, au moins un temps de recharge) sans nouvel échec
- Le fournisseur `OPEN` — est temporairement bloqué ; le routage combo l'ignore
- le délai d'expiration de la réinitialisation `HALF_OPEN` — est écoulé ; demande de sonde autorisée

**Valeurs par défaut configurables (`open-sse/config/constants.ts`, exposées dans le tableau de bord Paramètres → Résilience → ) :**

| Classe  | Dégradé à | Ouvre à   | Réinitialiser le délai d'attente |
| ------- | --------- | --------- | -------------------------------- |
| OAuth   | 5 échecs  | 8 échecs  | années 60                        |
| Clé API | 7 échecs  | 12 échecs | années 30                        |

`degradationThreshold` contrôle le moment où un fournisseur entre dans `DEGRADED`; `failureThreshold` contrôle quand il s'ouvre et est ignoré. `PROVIDER_PROFILES.local` (2 échecs / 15s) est défini dans `open-sse/config/constants.ts` mais** pas encore câblé** : `getProviderCategory()` renvoie uniquement `oauth` ou `apikey`, les fournisseurs locaux utilisent donc le profil OAuth ou API-key.

**Codes de voyage :** uniquement les statuts au niveau du fournisseur `[408, 500, 502, 503, 504]`. Effectuez un voyage NOT pour les erreurs au niveau du compte (la plupart 401/403/429 — appartiennent au temps de recharge ou au verrouillage).

**Récupération paresseuse :** lorsque `OPEN` expire, `getStatus()`, `canExecute()`, `getRetryAfterMs()` actualise l'état en `HALF_OPEN`. Les mêmes lectures (et l'échec suivant) désintègrent un `DEGRADED` obsolète en `CLOSED`. Aucune minuterie d'arrière-plan n'est nécessaire.

---

### Désactivation du délai de récupération global du fournisseur (porte-fenêtre)

Un quatrième,** s'inscrire** calque (`PROVIDER_COOLDOWN_ENABLED`, par défaut** désactivé** ) conserve une mémoire de requêtes croisées des fournisseurs défaillants dans `open-sse/services/providerCooldownTracker.ts`, consultée par la résolution de la cible combo afin que les requêtes combo consécutives arrêtent de parcourir à nouveau un fournisseur qui vient d'échouer. Les entrées au niveau du fournisseur honorent la porte de la fenêtre `PROVIDER_PROFILES` :

| Profil  | voyages après (`providerFailureThreshold`) | à l'intérieur (`providerFailureWindowMs`) | cool pour (`providerCooldownMs`) |
| ------- | -----------------------------------------: | ----------------------------------------: | -------------------------------: |
| OAuth   |                                       `10` |                                   `15min` |                           `5min` |
| clé API |                                       `15` |                                   `30min` |                          `10min` |

En dessous du seuil, le fournisseur est** pas** considéré comme un refroidissement ; un succès efface la fenêtre. Les entrées au niveau de la connexion (`provider:connectionId`) conservent à la place l'intervalle exponentiel `minRetryCooldownMs → maxRetryCooldownMs`. Remplacements : `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Garde de régression : `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Temps de recharge de connexion

**Portée:** fournisseur unique connection/account/key.

**But:** ignorez une mauvaise clé pendant que d'autres connexions pour le même fournisseur continuent de fonctionner.

**Mise en œuvre:**

- Marquer indisponible : `src/sse/services/auth.ts::markAccountUnavailable()`
- Sélection : `getProviderCredentials*` dans le même fichier
- Calcul du temps de recharge : `open-sse/services/accountFallback.ts::checkFallbackError()`
- Paramètres : `src/lib/resilience/settings.ts`

**Champs par connexion :**

- horodatage `rateLimitedUntil` — jusqu'à l'expiration du temps de recharge
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — compteur de recul exponentiel

**Temps de recharge par défaut :**

- base OAuth : 5s
- Base de clé API : 3 s
- Clé API 429 : préfère le texte de réinitialisation `Retry-After` /reset headers/parseable en amont
- Retrait : `baseCooldownMs * 2 ** failureIndex`

**Délai de nouvelle tentative par fournisseur.** La page de détails du fournisseur comporte un** Délai de nouvelle tentative** sélectionner (Auto, 15s jusqu'à 1h). Il enregistre `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, via `PATCH /api/resilience`). Lorsqu'une erreur de limite de débit ne comporte aucun indice de nouvelle tentative en amont, cette valeur remplace l'intervalle d'attente mis à l'échelle pour le fournisseur et réinitialise `backoffLevel` à 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Priorité pour une erreur à débit limité, la plus élevée en premier : indice de nouvelle tentative en amont, puis par connexion `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, puis le délai de nouvelle tentative par fournisseur, puis env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, puis l'intervalle d'attente mis à l'échelle. Auto supprime le champ. Cela n'affecte que la raison de la limite de débit, jamais les états terminaux.

**Plafond `Retry-After` interne par prestataire.** Un `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` facultatif (entier, 1–2592000, `PATCH /api/resilience`, vide par défaut) délimite une attente interne NEW qui provient de l'en-tête `Retry-After` en amont : le temps de recharge connection/model dans `checkFallbackError()`, l'attente interne lue par les chemins d'erreur de streaming et de non-streaming (`internalRetryAfterMs`), la pause d'intégrité des clés et le temps de recharge de la rotation Codex. Il se résout dans le profil effectif comme `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Règles:

- Seules les attentes créées après l'enregistrement du paramètre sont plafonnées ; les temps de recharge déjà stockés expirent à leur heure d'origine.
- Avec le réglage du plafond, `Retry-After` se lit strictement : secondes entières positives ou date HTTP future. `60junk`, `-1`, `0`, `1.5` et les dates expirées sont ignorées, et un `X-RateLimit-Reset` valide s'applique alors toujours avec sa durée d'origine (il n'est jamais plafonné).
- Les temps de recharge explicites des règles, les chemins de quota quotidiens (TPD), hebdomadaires et de session, les astuces body/`RetryInfo` et la reformulation de la passerelle synthétique conservent leurs propres délais.
- Le `Retry-After` renvoyé aux clients n'est pas plafonné par ce paramètre, avec ou sans valeur, dans les erreurs de streaming et hors streaming : il reste tel qu'il a été envoyé en amont, sous réserve uniquement de `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Un fournisseur sans valeur conserve exactement le comportement précédent. Il n’y a pas d’indicateur de fonctionnalité.

**Garde-troupeau anti-tonnerre :** empêche les échecs simultanés de prolonger trop longtemps le temps de recharge ou de doubler incrémenter `backoffLevel`.

**Les 429 à limite de concurrence ne gravissent pas l’échelle de recul.** Un `429` dont le corps signale une limite de concurrence ("trop de demandes simultanées", "limite de concurrence", "limite de demandes parallèles", GLM `并发数过高`) signifie que le compte est sain mais occupé. `checkFallbackError()` renvoie la raison `concurrency_limited`: basculez vers la connexion suivante maintenant, refroidissez celle-ci pour un `CONCURRENCY_LIMIT_COOLDOWN_MS` fixe (1s) ou l'indice de nouvelle tentative en amont, gardez `backoffLevel` inchangé et définissez `skipProviderBreaker`. Un organisme de quotas explicites gagne toujours, donc un organisme qui correspond également à un modèle de quota reste un verdict de quota. Détection : `looksLikeConcurrencyLimit()` dans `src/shared/utils/classify429.ts`; Verdict : `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (le `FailureKind` du disjoncteur) est inchangé et lit toujours `rate_limit` pour ces corps.

**Les blocages de contenu en streaming ne refroidissent pas le compte.** Lorsque le chien de garde du décrochage du contenu (`open-sse/utils/streamHandler.ts`) abandonne un flux qui n'a envoyé aucune sortie de modèle à temps, `markAccountUnavailable()` enregistre l'erreur sur la connexion mais ne définit aucun temps de recharge : le décrochage appartient à cette requête, le plus souvent un long tour de raisonnement sans encore de sortie. Les opérateurs peuvent se réinscrire avec `resilienceSettings.streamStallCooldown.enabled` (par défaut `false`).

**Signal de latence opt-in pour la sélection du compte `p2c`.** Chaque tentative envoyée enregistre son temps d'accès au premier octet et son résultat par connexion (et par modèle de connexion + ) dans une fenêtre continue en mémoire : les 20 derniers échantillons dans les 15 minutes (`open-sse/services/connectionLatencyTracker.ts`, enregistrés à partir de `safeLogEvents()` dans `src/sse/handlers/chatHelpers.ts`). Lorsque `resilienceSettings.p2cLatency.weight` est supérieur à `0` (plage 0-20, `0` = désactivé par défaut), `compareP2CConnections()` dans `src/sse/services/auth.ts` totalise des points `weight` pour chaque candidat de la paire. La moitié de cela vient de la latence en tant que rapport au candidat le plus rapide (deux fois plus lent prend la moitié entière) et l'autre moitié du taux d'erreur de roulement. Le terme s'applique uniquement lorsque les deux candidats disposent d'au moins 3 échantillons, les nouveaux comptes ne sont donc pas pénalisés et son plafond reste inférieur aux pénalités de quota bloqué et d'épuisement de quota. Cette règle signifie qu'un compte lent continue de gagner des égalités contre un compte qui n'a jamais été essayé, de sorte que celui qui n'a jamais été essayé ne reçoit jamais ses premiers échantillons. `p2cLatency.oneSidedFloorMs` (plage 0-600000, `0` = désactivé par défaut) opte pour une comparaison unilatérale : lorsqu'un seul candidat a 3 échantillons, il prend la pénalité de latence si son TTFB moyen est au-dessus du plancher, mesuré par rapport au plancher (deux fois le plancher prend la moitié entière), plus la moitié de son taux d'erreur. Le candidat non jugé n'est jamais pénalisé. Il n'ajoute aucun circuit propre : les comptes défaillants sont toujours gérés par les couches de temps de recharge, de verrouillage et de disjoncteur. Réglez-le avec `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ou `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` pour ajouter le sol unilatéral.

**Les cadres de raisonnement relancent le budget de blocage du contenu.** Un modèle de raisonnement peut réfléchir quelques minutes avant son premier jeton visible : Claude diffuse des images `thinking_delta` dont le texte de réflexion peut être vide, et Responses API diffuse un élément de raisonnement après l'autre. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) reconnaît ces frames, et le chien de garde relance son budget sur chacune d'entre elles au lieu d'annuler le tour. Ils ne constituent toujours pas une sortie du modèle, donc un tour qui se termine uniquement par un raisonnement est toujours signalé comme vide, et un tour qui arrête le raisonnement et n'envoie que des battements de cœur déclenche toujours le chien de garde.

Les trames binaires `reasoningContentEvent` de Kiro avec une signature non vide préservent cette activité de raisonnement via l'exécuteur sous la forme d'un delta `reasoning_content` vide. La signature n'est pas transmise. Les métadonnées, les frames incomplètes et les signatures vides ne relancent pas le budget de contenu ; le délai d'expiration indépendant du flux actif et l'annulation du client s'appliquent toujours (`open-sse/executors/kiro/reasoning.ts`).

**États terminaux (temps de recharge NOT ) :**

- `banned` — défini par la détection de mot-clé banni / bannissement de compte (voir [BAN_DETECTION](../security/BAN_DETECTION.md) ). Les refus par requête en amont (`request_rejected`, par exemple Anthropic OAuth 403 "Demande non autorisée") ne le règlent jamais : ils sont comptés par connexion et par modèle et sortent ce modèle de la rotation avec un temps de recharge croissant plafonné à `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h), ou refroidissent la connexion lorsqu'aucun modèle n'est connu — `open-sse/services/requestRejectedStreak.ts`
- `expired` (transitions vers le terminal après des tentatives limitées — `EXPIRED_RETRY_MAX = 3` avec interruption exponentielle — afin que les erreurs OAuth transitoires puissent s'auto-réparer avant que le compte ne soit définitivement désactivé)
- `credits_exhausted`

Ceux-ci persistent jusqu'à ce que les informations d'identification changent ou qu'un opérateur les réinitialise. N'écrasez pas les états des terminaux par un état de refroidissement transitoire.

**Récupération paresseuse :** lorsque `rateLimitedUntil` est passé, la connexion redevient éligible. En cas d'utilisation réussie, `clearAccountError()` efface tous les champs d'erreur.

### Désactivation du refroidissement par connexion (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` maintient une connexion routable à chaque panne transitoire. L'erreur est toujours enregistrée (`lastError`, `errorCode`), mais :

- le refroidissement persistant ne colle jamais : `buildMergedConnectionUpdate()` dans `src/lib/db/providers.ts` laisse tomber un futur `rateLimitedUntil`, un `testStatus` transitoire (`unavailable` / `rate_limited`) et `backoffLevel` via `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), quel que soit l'auteur qui les a produits ; `setConnectionRateLimitUntil()` est un non-op ;
- l'activation de l'indicateur efface ce qui était déjà persistant et `clearCoolingForOptedOutConnections()` balaie ces lignes au démarrage ;
- les verrouillages de modèle (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), les temps de recharge Codex child (codex/spark), le disjoncteur limité à la connexion, le suivi du temps de recharge combo par connexion, le bloc sémaphore de compte et les pauses en amont du gestionnaire de limite de débit lisent tous `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, cache 2s).

Les états du terminal (`banned`, `expired`, `credits_exhausted`, `deactivated`) suppriment toujours la connexion, tout comme la protection des dépenses Claude "bloquer l'utilisation supplémentaire" (`lastErrorSource: "extra_usage"`), qui relève de la politique de l'opérateur plutôt que du refroidissement. Les mécanismes à l’échelle du fournisseur (disjoncteur du fournisseur, fenêtre de refroidissement du fournisseur) ne sont pas affectés.

### Mur d'utilisation Claude OAuth : réinitialisation de la limite de session + de la voie de priorité inférieure

**Portée:** une connexion d'abonnement Claude (OAuth). Les deux fonctionnalités sont** opt-in par connexion** (Modifiez la section de connexion → Claude → `lowPriorityMode` / `autoLimitReset` dans `providerSpecificData`, tous deux désactivés par défaut) et mettez en miroir les commandes Claude Code et `/low-priority` `/limit-reset` (contrat de fil capturé à partir de Claude Code 2.1.263).

**Mise en œuvre:**

- Classification de réponse + de la machine à états : `open-sse/services/claudeLowPriority.ts`
- Réinitialiser le client status/claim : `open-sse/services/claudeLimitReset.ts`
- Hook de l'exécuteur (injection d'en-tête + nouvelle tentative avec le même compte) : `open-sse/executors/base.ts::execute()`
- Persistance de l'inscription : `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Déclenchement:** le mur d'utilisation de 5 heures — a `429` dont les en-têtes portent `anthropic-ratelimit-unified-status: rejected` et, lorsque le compte est éligible, `anthropic-ratelimit-unified-slow-offer: treatment`. Rien n'est envoyé devant ce premier mur 429 ; une rafale 429 sans en-têtes unifiés suit le chemin de recharge normal.

**Voie de priorité inférieure** (`lowPriorityMode`):

- Sur le mur 429, l'exécuteur accepte l'offre et réessaye immédiatement** même** compte avec `anthropic-usage-limit: slow`; la voie reste active jusqu'au `anthropic-ratelimit-unified-reset` annoncé (grâce + 60s) et chaque requête dans cette fenêtre porte l'en-tête. Le 429 intercepté n'atteint jamais `handleChatCore`, la connexion est donc** pas** mis en temps de recharge et n'est pas déplacé.
- `anthropic-ratelimit-unified-slow-status` sur les réponses ultérieures : `active` / `not_needed` garde la voie ; `slot_busy` (429) ou un `529` attend le `anthropic-ratelimit-unified-slow-retry-after` du serveur (20 s par défaut, 5 à 600 s par défaut, ± 30 % de gigue) et réessayez, délimité par `anthropic-ratelimit-unified-slow-max-wait` (20 min par défaut, 1 min à 6 h) — après la fin de la voie et un refroidissement de 10 minutes bloque la réacceptation. L'attente est en outre plafonnée par ce qui reste du délai d'attente de démarrage en amont de la requête (`resolveFetchStartTimeout`, 10 min par défaut) moins une marge de 5 s : sans ce plafond, l'attente maximale par défaut de 20 minutes survivrait à la requête et la mise en veille serait interrompue à mi-attente, faisant apparaître un `TimeoutError` au lieu du refroidissement gracieux `max_wait` end +.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, un renversement de fenêtre de 5 heures, ou `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (qui se termine par `extra_usage` sur n'importe quel statut, puisque l'excédent payé couvre désormais le mur) termine la voie ; la réponse suit ensuite le chemin de recharge normal. `budget_exhausted` est mémorisé jusqu'à la réinitialisation du budget annoncée (≤ 8 jours).
- La vérification du mur s'exécute après les 400 tentatives intra-tentatives pilotées par l'exécuteur (édition de contexte, pinces thinking/effort, apprentissage automatique des paramètres), de sorte qu'un mur 429 qui ne fait surface que sur l'une de ces tentatives est toujours intercepté au lieu d'atteindre le chemin de recharge.
- L'état est en mémoire par connexion (un redémarrage coûte un mur supplémentaire 429 pour être ré-accepté).

**Réinitialisation de la limite de session** (`autoLimitReset`, essayé avant la voie quand les deux sont allumés) :

- bloc `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; quand `arm: "reset"` et `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` avec `{ "program": "juniper_tide" }` (organisation UUID de `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → la requête est réessayée à pleine vitesse (pas d'en-tête lent). `already_used` / `not_offered` memoise `next_available_at` (par défaut une semaine) ; tout échec recule de 15 minutes. La réinitialisation a lieu une fois par semaine et compte toujours dans la limite hebdomadaire.

Gardes de régression : `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Appliquer automatiquement les réinitialisations bancaires

**Portée:** Connexions d'abonnement Codex et Claude (OAuth).** S'inscrire** : le paramètre `bankedResetAutoApply` est désactivé et en mode `dry-run` par défaut (Paramètres → AI → Appliquer automatiquement les réinitialisations bancaires).

**But:** dépenser eux-mêmes les réinitialisations en banque lorsqu'un compte atteint un mur d'utilisation, au lieu d'attendre qu'un opérateur appuie sur « Échanger » sur la page Limites du fournisseur.

| Type de crédit (`creditTypes`) | Ce qui est racheté                                                       | Où ça court                                                        |
| ------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `codexCredits`                 | Codex réinitialiser les crédits                                          | travail en arrière-plan, toutes les 60 s                           |
| `claudeCredits`                | subventions en banque Claude (crédits `GRANT` )                          | travail en arrière-plan, toutes les 60 s                           |
| `claudeSessionReset`           | Réinitialisation hebdomadaire de la limite de session Claude (ci-dessus) | chemin de demande, via la même politique que la bascule par compte |

**Mise en œuvre:**

- Décision pure (une règle définie pour les deux chemins) : `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Travail en arrière-plan : `src/lib/services/bankedResetAutoApply.ts` (démarré dans `src/instrumentation-node.ts`)
- Porte de chemin de requête Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, enregistrée via `setClaudeLimitResetPolicy()` dans `open-sse/services/claudeLimitReset.ts`
- Historique, majuscules et webhook : `src/lib/usage/bankedResetAudit.ts`
- Historique API: `GET /api/settings/banked-reset-auto/history?limit=50` (gestion auth)

**Ordonnance de décision** (la première règle défaillante est la raison enregistrée) :

1. Fonctionnalité désactivée, type de crédit désactivé ou compte hors de portée (`accountScope` `all` / `selected` plus la carte `connections` par compte).
2. En dehors de l'horaire facultatif UTC (`startHourUtc` > `endHourUtc` passe minuit).
3. Caps sur les dernières 24 h : `maxPerAccountPerDay` (1), `maxPerDay` (3) et `minSpacingMinutes` (30) entre deux rachats quelconques.
4. Déclencheur : une fenêtre `session` ou `weekly` murée (lue depuis `getQuotaWindowStatus().reachedThreshold`, pas `isAccountQuotaExhausted()`, qui ne signale qu'un compte avec chaque fenêtre dépensée), ou un crédit expirant dans `expiringCreditHours` (24) sur un compte qui a utilisé au moins `expiringCreditMinUsedPercent` (50).
5. Garde à réinitialisation naturelle : ignorez lorsque la fenêtre murée de 5 heures se réinitialise dans `sessionResetGuardMinutes` (90) ou la fenêtre hebdomadaire murée dans `weeklyResetGuardHours` (12).
6. Plancher hebdomadaire : ignorez une réinitialisation de 5 heures lorsque le temps restant hebdomadaire est inférieur à `weeklyFloorPercent` (10).
7. Mode `last-resort` : ignorer pendant qu'un autre compte concerné du même fournisseur a au moins `poolHeadroomPercent` (10) dans les deux fenêtres. Les déclencheurs de crédit expirant contournent cela.
8. `dry-run` enregistre une ligne et ne rachète rien ; `last-resort` et `eager` rachètent.

Les données de quota manquantes ne débloquent jamais un échange : une heure de réinitialisation inconnue ou des sauts d'utilisation hebdomadaire.

**Réinitialisation de la session Claude :** avec la fonctionnalité désactivée ou `claudeSessionReset` désactivé, la bascule `autoLimitReset` par compte décide exactement comme avant. Lorsque les deux sont activés, la fonctionnalité remplace les bascules par compte : un compte concerné ne peut réclamer que lorsque la politique le permet, et en mode `dry-run`, aucune réclamation n'est effectuée.

**Sécurité:** le travail rachète au plus un crédit par tick, décide avant de lister les crédits (un compte ignoré n'est jamais répertorié), utilise les clés d'idempotence `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` et sauvegarde un compte pendant 1 h après un échec de listage ou de rachat. Chaque décision de rachat, d'échec et d'exécution à sec est écrite dans `audit_log` (`action: "bankedReset.redeem"`, pas de jetons ni d'identifiants de crédit) ; les majuscules sont comptées à partir de ces lignes, elles survivent donc aux redémarrages. Les rachats réussis déclenchent également le webhook `provider.reset_redeemed`.

Gardes de régression : `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Affinité de session (#7274)

**Portée:** une session client (en-tête `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) épinglée sur une connexion, par exemple** n'importe lequel** fournisseur.

**But:** conservez un agent multi-tours (Claude Code, aider, agents personnalisés) sur le même compte pour toutes les demandes, réduisant ainsi la perte de contexte entre comptes et les 429 de démarrage à froid répétés sur les fournisseurs avec un état de session par compte.

**Mise en œuvre:**

- résolution TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Épingle selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Nouvelles épingles : `fill-first`, `priority` et `cost-optimized` épinglent une nouvelle session sur le premier compte éligible dans l'ordre de priorité (en sautant les comptes à leur plafond de concurrence), de sorte que les priorités inférieures restent uniquement en cas de basculement. `expiry-first` avec `expiryFirstOrder: "deadline"` l'épingle sur le compte dont le quota est réinitialisé en premier. Les autres stratégies de compte, et `expiry-first` dans son ordre `rate` par défaut, l'épinglent sur le compte le moins récemment utilisé (`startsNewSessionsOnLru()`).
- Extraction d'en-tête (générique, n'importe quel fournisseur) : `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Table de broches persistantes : `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Paramètre : `sessionAffinityTtlMs` ( TTL global en ms, `0` désactivé) — `src/lib/db/settings.ts`. Renommé à partir du `codexSessionAffinityTtlMs` réservé au Codex uniquement par migration `124_generic_session_affinity_ttl.sql`, qui reprend tout Codex TTL précédemment configuré comme nouvelle valeur par défaut.

Avant #7274, `resolveSessionAffinityTtlMs()` était basé sur `0` pour chaque fournisseur à l'exception `codex`, de sorte que le paramètre TTL (et les en-têtes de session) n'avaient aucun effet ailleurs, même si le mécanisme d'épinglage et l'extraction d'en-tête étaient déjà indépendants du fournisseur. Le correctif a supprimé ce retour anticipé ; le TTL s'applique désormais uniformément à chaque fournisseur une fois défini globalement au-dessus de `0`.

Les trois en-têtes d'affinité de session ne sont jamais transmis aux exécuteurs — en amont qui créent leurs propres en-têtes en amont à partir de zéro plutôt que de transmettre les en-têtes client, cela reste donc uniquement un identifiant de corrélation interne.

### Basculement après un identifiant révoqué (`revokedCredentialFailover`)

**Portée:** une requête client (chaque cible d'une requête combo la partage). S'inscrire ; absent ou `any-account` conserve le basculement par défaut.

**But:** lorsqu'un compte répond avec une classe de révocation 401 (`token_invalidated`, `token_revoked`, un jeton de rafraîchissement rejeté, un compte désactivé), le routeur par défaut rejoue la requête sur le compte suivant. Pour les sièges OAuth qui partagent un espace de travail en amont (par exemple plusieurs sièges ChatGPT Business/Team ), cela rejoue une conversation qui a commencé sur le siège révoqué sur un siège frère du même espace de travail. Les opérateurs qui préfèrent faire apparaître le 401 peuvent limiter ou désactiver ce basculement.

- Paramètre : `revokedCredentialFailover: { mode, providers }` — `mode` est `any-account` (par défaut), `other-workspace` (ignorer les comptes avec le même `providerSpecificData.workspaceId`, la valeur Codex envoie comme `chatgpt-account-id`) ou `none` (aucun autre compte du fournisseur ; le client obtient le 401). `providers` remplace `mode` par identifiant de fournisseur. Schéma : `src/shared/validation/settingsSchemas.ts`; résolution : `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Application : `src/sse/handlers/chat/revokedCredentialFailover.ts` (classificateur et garde à l'échelle de la demande), câblé dans `handleSingleModelChat` dans `src/sse/handlers/chat.ts`. Une cible combinée que le garde bloque reçoit une réponse locale avec `revoked_credential_failover_blocked`, un code à l'échelle de la requête, de sorte que le compte qu'il n'a jamais composé n'est pas refroidi.
- Seul le basculement demandé change. Le compte révoqué est toujours marqué par `markAccountUnavailable` et le chemin d'actualisation comme auparavant, et une demande ultérieure est acheminée normalement. Les comptes sans identifiant d'espace de travail ne sont jamais traités comme en partageant un ; utilisez `none` quand c'est trop permissif.

Garde de régression : `tests/unit/revoked-credential-failover.test.ts`.

### Baux de connexion de session gérés exclusifs

**Portée:** un HTTP client/session géré actif possède une connexion OmniRoute éligible.

**But:** fournir une propriété de connexion exclusive et durable aux clients qui ont besoin d’une barrière de routage stricte entre les demandes. Cela diffère de l'affinité de session, qui est une préférence de continuité douce : un bail exclusif conserve l'état du cycle de vie dans SQLite, applique l'unicité globale du propriétaire actif et de la connexion active et rejette une génération obsolète avant l'envoi du fournisseur.

La fonctionnalité est opt-in par clé API. Une clé gérée doit avoir la portée `lease:exclusive` et une liste `allowedConnections` explicite non vide. N'importe quel client HTTP peut utiliser le point de terminaison du cycle de vie ; aucun nom de client, agent utilisateur, fournisseur, méthode OAuth ou modèle n'est requis. Le bail possède une connexion, pas un modèle, donc un changement de modèle conserve la liaison tandis que la connexion reste normalement éligible. Les règles normales de modèle, de quota, de santé, de temps de recharge et de liste d'autorisation restent faisant autorité et peuvent faire passer la même génération vers une autre connexion éligible gratuite.

Le cycle de vie est `POST /api/v1/session-leases` avec les actions JSON `acquire`, `renew` et `release`. Les requêtes d'inférence gérées présentent la valeur opaque `X-OmniRoute-Lease-Owner` et la valeur exacte `X-OmniRoute-Lease-Generation`. Le propriétaire utilise `vlo_` suivi de 43 caractères base64url ; seul son hachage SHA-256 est stocké. Chaque barrière de répartition finale lie également la clé API authentifiée ID et la connexion active ID. Les en-têtes de contrôle de bail sont supprimés des journaux, des instantanés de requêtes conservés et des en-têtes de l'exécuteur en amont.

Si le routage ordinaire a des candidats gérés éligibles mais que chaque candidat libre est occupé par un bail actif étranger, OmniRoute renvoie HTTP `429`, le code de capacité de location indisponible, un état d'attente de capacité et un `Retry-After` limité dérivé de la première expiration pertinente. L'éligibilité vide ordinaire n'est pas un conflit de bail et conserve sa sémantique d'erreur de routage existante.

Les mécanismes associés restent distincts :

- L'occupation de session OAuth est une distribution logicielle locale de processus pour les comptes OAuth.
- Les sémaphores de compte accordent des autorisations de simultanéité de demande et se terminent lorsqu'une demande est terminée.
- Les baux de session gérés exclusifs constituent une propriété durable sur le cycle de vie avec une clôture de génération.

---

## 3. Verrouillage du modèle

**Portée:** fournisseur de connexion + modèle + triple.

**Périmètre clé par statut :** l'état d'échec décide sur quelle clé un verrouillage écrit (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`) :

- `429` / `403` / `402` — un signal de quota ou de droit — verrouille le** famille de quotas** : pour le codex, toute la portée `codex` / `spark` (chaque modèle `gpt-5*` de la connexion), pour les autres fournisseurs `getQuotaScopedModelForProvider()`.
- `404` verrouille le modèle nu (`getModelLockKey()` rétrécit `not_found`).
- Tout autre statut d'échec — `5xx` transport/server et le propre `502` synthétisé de OmniRoute à partir de la validation de la qualité — verrouille le** exact** tuple provider/connection/model uniquement. Un mauvais flux sur un modèle ne constitue pas une preuve du quota du compte ; avant cette règle, une réponse vide sur `codex/gpt-5.6-luna` supprimait chaque modèle `gpt-5*` de cette connexion du routage pendant 2 à 30 minutes (escalade) alors que son quota restait intact.
- L'option `scope` explicite d'un appelant gagne toujours (Antigravity passe `"exact"`).

**But:** évitez de désactiver toute une connexion lorsqu’un seul modèle est indisponible ou limité par un quota.

**Exemples :**

- Les fournisseurs de quotas par modèle renvoient 429
- Les fournisseurs locaux renvoient 404 pour un modèle manquant
- Échecs d'autorisation mode/model spécifiques au fournisseur (par exemple, modes Grok )

**Mise en œuvre:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Tableau de bord des temps de recharge du modèle (v3.8.0)

UI: Paramètres des temps de recharge du modèle → (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Répertorie les verrouillages actifs avec : fournisseur, connexion, modèle, raison, expiresAt. Les opérateurs peuvent réactiver manuellement un modèle à partir de la carte.

**REST API:**

- `GET /api/resilience/model-cooldowns` — liste les verrouillages actifs
- `DELETE /api/resilience/model-cooldowns` — réactivation manuelle. Corps : `{provider, connection, model}`. Authentification : gestion.

### Gestionnaire de temps de recharge

UI: Surveillance de → Cooldown Manager (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Une page pour chaque connexion hors routage pour une raison passagère, au lieu d'ouvrir la page de chaque fournisseur. Il répertorie les temps de recharge des connexions, les verrouillages de modèle et les états des terminaux, les efface par connexion, pour une sélection ou pour toutes les connexions d'un fournisseur, et modifie les règles de refroidissement les plus ajustées : `streamStallCooldown.enabled` et le temps de recharge de base OAuth / API-key `connectionCooldown` et les étapes d'attente maximales (enregistrées via `PATCH /api/resilience`). Les états des terminaux (`banned`, `expired`, `credits_exhausted`) sont répertoriés mais jamais effacés ici.

Le** Règles de temps de recharge des erreurs** La carte sur la même page modifie les règles d'erreur de l'opérateur (`settings.providerErrorRules`) et les valeurs par défaut fourre-tout par fournisseur (`settings.providerErrorDefaults`) via `PATCH /api/settings` — voir « Règles déclarées par l'opérateur » au §7 pour savoir comment elles correspondent. Les durées sont par défaut (pas de temps de recharge explicite), 30 min, 1 h, 5 h, 24 h ou une durée personnalisée de 1 à 43 200 minutes (30 jours).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth : gestion ) :

- Connexions `GET /api/resilience/cooldowns[?provider=]` — avec état, temps de recharge restant, niveau d'attente, dernier type d'erreur et verrouillages du modèle (pas d'informations d'identification)
- `POST /api/resilience/cooldowns` — corps `{connectionIds: string[]}` ou `{all: true, provider?}`; renvoie `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Paramètres de verrouillage UI + success-decay recovery (v3.8.23)

Le verrouillage du modèle est passé d'un comportement codé en dur permanent à une fonctionnalité opt-in entièrement configurable avec sa propre carte de paramètres et un chemin de récupération automatique.

**Carte de paramètres :** Paramètres de verrouillage du modèle → (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). C'est** distinct** à partir du `ModelCooldownsCard` en lecture seule ci-dessus (qui _liste_ uniquement les verrouillages actifs) — la nouvelle carte _configure les paramètres_. Les valeurs par défaut résident dans `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`) :

| Paramètre               | Défaut                           | Signification                                                                   |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------- |
| `enabled`               | `false`                          | Le verrouillage du modèle — à bascule principale est** désactivé par défaut** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Statuts en amont qui comptent comme un échec à l’échelle du modèle.             |
| `baseCooldownMs`        | `120_000` (120 s)                | Durée de verrouillage initiale pour la première panne.                          |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Limitez le temps de recharge accru.                                             |
| `maxBackoffSteps`       | `10`                             | Étapes d'escalade exponentielles maximales.                                     |
| `useExponentialBackoff` | `true`                           | Si des échecs répétés augmentent le temps de recharge de manière exponentielle. |

Les paramètres sont conservés dans le magasin de paramètres normaux et validés via le schéma des paramètres de résilience ; la carte pince `baseCooldownMs`/`maxCooldownMs` (avec `maxCooldownMs ≥ baseCooldownMs`) et `maxBackoffSteps`.

**Récupération succès-décroissance :** la récupération est** pas** purement l'expiration du minuteur. Une réponse saine fait reculer le compte à rebours des échecs du modèle, de sorte qu'un modèle qui a récupéré au milieu de la fenêtre cesse de s'escalader (et s'efface) avant que son minuteur ne le fasse. Sur une cible combo réussie, `open-sse/services/combo.ts` appelle `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), qui** moitiés** le `failureCount` stocké (`Math.floor(failureCount / 2)`); lorsqu'il atteint `0` l'entrée de verrouillage est entièrement supprimée. L'équivalent `recordModelLockoutFailure()` incrémente le décompte (et augmente le temps de recharge) des échecs dans la fenêtre d'escalade. Ce déclin du succès s'ajoute à l'expiration du minuteur simple — l'un ou l'autre chemin peut réactiver un modèle.

### Temps de recharge du modèle Cross-Key (opt-in, désactivé par défaut)

**Portée:** modèle + du fournisseur, sur chaque connection/key de ce fournisseur.

**But:** empêcher qu’une seule panne transitoire en amont ne soit multipliée par la taille du pool de clés. Lorsque plusieurs clés distinctes d'un fournisseur répondent au même modèle avec une erreur de serveur transitoire, la rotation des clés restantes brûle simplement chaque tentative sur le même échec. Une fois que le garde se déclenche, il refroidit le modèle sur les touches ALL pendant une courte période afin que le routage avance immédiatement vers un modèle frère ou une cible ; les autres modèles du même fournisseur restent éligibles.

**Mise en œuvre:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), enregistré à partir de `markAccountUnavailable()` dans `src/sse/services/auth.ts`, consulté par `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` dans `open-sse/services/accountFallback.ts`, et effacé par `clearModelLock()`, `decayModelFailureCount()` (réponse saine) et `clearAllModelLockouts()`. `scanTransientModelLock()` et l'assistant de recharge du combo classent la raison pour laquelle `cross_key_model_cooldown` est transitoire pour les courtes attentes de nouvelle tentative de combo.

**Invariants :**

- Désactivé sauf si `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (par défaut `false`).
- Déplacements uniquement après >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` ( `2` par défaut)** distinct** `connectionId` échouent au même `(provider, model)` avec un statut de qualification au sein `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` ( `120000` par défaut).
- Une clé défaillante à plusieurs reprises ne la déclenche jamais ; la fenêtre d'échec se réinitialise lorsque le temps de recharge se déclenche.
- `429` n'est jamais compté, même s'il est répertorié ; seuls les codes 5xx transitoires sont acceptés (par défaut `502,503,504`).
- La durée du temps de recharge est `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` ( `45000` par défaut) ; l'expiration est paresseuse et failures/entries périmés sont élagués en lecture et en écriture, avec une carte délimitée afin que l'état ne puisse pas fuir la mémoire.
- Filtre de fournisseur facultatif : `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (identifiants canoniques séparés par des virgules, = non défini pour tous les fournisseurs).

Garde de régression : `tests/unit/cross-key-model-cooldown.test.ts`.

**État:** les lock-out ont lieu** en mémoire** ( `Map` s par processus de `ModelLockoutEntry` saisis par `provider:connectionId:model`, verrous de portée exacte par `provider:connectionId:exact:model`), non conservés dans le DB — ils sont perdus au redémarrage. Les _settings_ sont conservés ; l'_state_ de verrouillage actif est éphémère.

---

## 4. Contrôle de la concurrence par partage de quotas (v3.8.36)

Les comptes d'abonnement (GLM, MiniMax, etc.) n'acceptent souvent que ~ 1 à 3 requêtes simultanées ; le dépassement déclenche des 429 et des temps de recharge. Ceci est aigu sous** quote-part** (`qtSd/…`) combos, où plusieurs clés API partagent un compte en amont. Trois couches empêchent un compte partagé d'être inondé.

### Plafond de concurrence par connexion (`max_concurrent`)

Chaque connexion du fournisseur peut déclarer un plafond `max_concurrent` (`provider_connections.max_concurrent`, défini dans la connexion modal / API / DB). Laissez-le vide sans limite. Il s'agit du seul bouton qui pilote la couche de sérialisation sous — et la définit sur la concurrence réelle du compte (par exemple, GLM ~ 1, MiniMax ~ 2).

Dans un combo avec une stratégie ordonnée, une cible dont les connexions sont toutes au maximum est ignorée tandis qu'une autre cible peut répondre à la demande. Lorsqu'une étape ne signale aucune connexion, la stratégie de compte du fournisseur choisit parmi les connexions disposant encore d'un slot. Lorsque personne ne le peut, ou lorsque le combo n'a qu'une seule cible, une étape qui ne nomme aucune connexion attend un emplacement. Une étape qui nomme sa connexion, ou que la stratégie développe en une cible par connexion, n'attend que si son fournisseur dispose de sa propre file d'attente de compte : lorsque chaque étape est ignorée de cette façon, la réponse est `429 concurrency_limited`. Avec `queueDepth` au-dessus `0` sur le combo, les deux types d'étapes attendent jusqu'à `queueTimeoutMs` pour un emplacement avant que le combo ne continue.

### Plafonds de concurrence par modèle (`modelConcurrency`)

Une connexion peut en outre déclarer des plafonds de concurrence exacts par modèle dans sa carte `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Définissez-le dans le modal de connexion (** La limite de débit remplace → les plafonds de concurrence par modèle** , un `model=cap` par ligne) ou via `PATCH /api/providers/[id]` avec la même forme JSON. Sémantique clé :

- **À l’échelle de la connexion ou spécifique au modèle :** `maxConcurrent` reste le plafond partagé à l’échelle de la connexion. Lorsque les deux s'appliquent, les deux portes sont acquises atomiquement dans la même porte composite (`global → provider → account → model`) ; le comportement effectif est la limite applicable la plus stricte.
- **Correspondance exacte modèle-clé :** la clé est la chaîne de modèle transmise à l'exécuteur après la résolution du routage — normalement l'identifiant de modèle en amont (`glm-5`), pas un alias `provider/model` côté client (`zai/glm-5` ne correspond pas `glm-5`). Les valeurs sont des plafonds de demandes simultanées positives.
- **File d'attente locale, pas de découverte :** les requêtes excédentaires sont mises en file d'attente localement avec la sémantique queue/timeout existante (erreurs d'admission tapées `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` ). OmniRoute ne découvre ni ne déduit la politique en amont — il applique les plafonds exacts configurés par l'opérateur. Une porte de modèle saturée ne désactive jamais le fournisseur et ne crée jamais de verrouillage permanent du modèle ; le comportement 429/cooldown/fallback en amont reste le filet de sécurité contre les erreurs.
- **Portée par connexion et par processus :** les majuscules sont par connexion à la base de données et conservées en mémoire, de sorte que deux connexions réutilisant la même clé API en amont ne se coordonnent pas.
- **Non configuré signifie inchangé :** omettre la carte (ou laisser le champ du tableau de bord vide) n'ajoute aucune porte de modèle. Exemple de configuration sans affirmer de limite de fournisseur universel :

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Plafond de demandes quotidiennes par connexion (`rpd`)

`rateLimitOverrides.rpd` limite le nombre de demandes de chat qu'une connexion envoie par jour. Définissez-le dans le modal de connexion (** La limite de débit remplace → RPD** ) ou via le API; `0` ou un champ vide signifie pas de plafond :

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Réinitialiser:** `rolling` (par défaut) compte les dernières 24 heures ; `fixed` commence une nouvelle journée à `rpdResetTime` (UTC, `00:00` par défaut).
- **Fenêtre:** `rpdWindowHours` (1–24, 24 par défaut) raccourcit la période couverte par le plafond. Rouler compte autant d’heures en arrière. Correction du comptage des fenêtres de cette longueur depuis `rpdResetTime` et commence là-bas tous les jours : `5` depuis `00:00` se réinitialise à 05, 10, 15, 20 et 00 h.
- **Ce qui compte :** chaque tentative de chat remise au fournisseur, celles qui ont échoué et les tests de modèle de tableau de bord inclus. Une requête refusée par la file d'attente locale lui rend son emplacement.
- **Au bouchon :** la connexion obtient `rate_limited_until` = sa prochaine réinitialisation et la demande est dirigée vers un autre compte ou une autre cible combo. S'il n'en reste plus, le client obtient une erreur de limite de débit. C'est un refus local : pas de panne de disjoncteur, pas de verrouillage du modèle.
- **Changer la casquette** lève la pause que l'ancien a écrite et tient le décompte. Un temps de recharge plus long défini par le fournisseur n'est jamais raccourci ni supprimé.
- **Redémarrage:** les décomptes sont conservés dans `key_value` (espace de noms `rpdCounters`), écrits dans les 15 secondes et à l'arrêt.

### Sérialisation des demandes de partage de quota

Lorsqu'une répartition en partage de quota cible une connexion qui déclare un `max_concurrent` positif, les requêtes simultanées adressées à ce dernier** compte** sont sérialisés via un sémaphore par connexion (clé `qsconn:<connectionId>`) : requêtes excédentaires** attendre dans la file d'attente** au lieu d'inonder le compte. C'est** échec d'ouverture** — une file d'attente saturée ou un délai d'attente se déroule sans créneau plutôt que de jamais rejeter une demande distribuable. Activer** Paramètres → Résilience → Concurrence de partage de quota par connexion** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, activé par défaut). Sans plafond `max_concurrent` le comportement est inchangé.

> La porte de routage de partage de quota (`selectQuotaShareTarget`, DRR + P2C) est elle-même ouverte en cas d'échec et ne _dépriorise_ qu'une connexion au plafond — avec un pool de connexion unique qu'elle ne peut pas limiter de manière stricte, donc ce sémaphore est ce qui contient réellement l'inondation.

### Nouvelle tentative prenant en compte le temps de recharge du combo

Pour chaque stratégie de combo, à l'exception du round-robin, de la fusion et du pipeline (lorsqu'ils sont activés), une requête qui cristalliserait un 429 pour un temps de recharge transitoire SHORT l'attend et le réexpédie au lieu de renvoyer le 429 — Cela couvre les fenêtres TPM/RPM de classe Gemini (~ 60s réessai après) sur les combos multi-modèles, par exemple les deux cibles d'un combo à 2 modèles atteignant une limite de débit par modèle. Délimité par `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) dans** Paramètres → Résilience** ; Les variables d'environnement `COMBO_COOLDOWN_WAIT_*` définissent les valeurs par défaut jusqu'à ce qu'une valeur y soit enregistrée. Il n'attend jamais pour des raisons `quota_exhausted` (verrouillé jusqu'à minuit) ou auth/not-found. Avec `comboTimeoutMs` défini, une attente qui ne peut pas se terminer avant cette date limite ne commence pas (#18998) : le combo répond immédiatement avec sa réponse de terminal au lieu d'un `COMBO_TIMEOUT` 504.

Une cible dont le verrouillage s'est épuisé alors qu'une cible plus lente refusait toujours est déjà libre, donc le combo démarre un tour supplémentaire d'un coup au lieu d'attendre le tour le plus lent. Le tour supplémentaire ne compte pas pour `maxAttempts`, mais ses appels comptent pour `maxGlobalAttempts`. En cas d'échec, l'attente suivante concerne les cibles qui étaient encore verrouillées au démarrage, et cette attente compte. Il n'y a pas de tour supplémentaire lorsqu'aucune attente n'est autorisée ou lorsque `comboTimeoutMs` laisse moins de temps que le dernier tour.

Le round-robin utilise toujours cette attente pour un tour Codex natif épinglé sur une connexion.

Un combo peut se désinscrire avec `config.comboCooldownWaitEnabled: false`. Seul `false` littéral désactive ces attentes combinées partagées (temps de recharge après expédition et attentes circuit-open/model-lock avant expédition) et leur extension de délai d'expiration du budget d'attente. Missing ou `true` préserve la politique globale ; `true` ne peut pas activer l'attente globalement désactivée. Un `targetTimeoutMs` explicite gagne toujours. Cette désinscription ne modifie pas l’attente préalable à l’expédition des broches Codex natives.

La même porte couvre le cas de pré-envoi (#16319) : lorsque chaque cible d'un combo est ignorée avant qu'une tentative ne soit effectuée parce que son modèle se trouve dans un court verrouillage transitoire, le chemin de tentative zéro attend le verrouillage sous les mêmes plafonds et ré-envoie, au lieu de répondre à un `503 ALL_TARGETS_SKIPPED` sans indice. Lorsqu'aucune attente n'est autorisée (plafond, tentative ou budget épuisé, ou fonctionnalité désactivée), la réponse du terminal passe à `429 rate_limit_error` transportant `retry_after` / `reset_at` à partir de la première expiration du verrouillage transitoire ; les verrous de quota, d'authentification et non trouvés conservent le 503 sans indice.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Contrôle d'admission de la file de requêtes (v3.8.49 · issue #6593)

**Portée** : la file locale de limitation de débit par fournisseur+connexion (`open-sse/services/rateLimitManager.ts`, adossée à Bottleneck), un niveau en dessous des trois mécanismes ci-dessus.

**`maxWaitMs` borne l'attente en file ; `executionMaxWaitMs` borne l'exécution.**
Les deux sont délibérément distincts, et aucun n'alimente l'autre.

`resilienceSettings.requestQueue.maxWaitMs` est le **budget d'attente en file** : il couvre l'attente d'un emplacement chez le fournisseur puis le séjour à l'état QUEUED, et son minuteur est annulé dès que la tâche quitte QUEUED et commence à s'exécuter (`rateLimitManager.ts`, `wrappedFn`). Une requête qui le dépasse n'atteint jamais l'amont. Valeur par défaut 30000 ms, fournie par `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` dans `src/lib/resilience/settings.ts` et figée par `tests/unit/ratelimit-admission-control-6593.test.ts`, de sorte qu'une modification de cette valeur fait échouer ce test au lieu de laisser ce paragraphe silencieusement obsolète.

`resilienceSettings.requestQueue.executionMaxWaitMs` est ce que Bottleneck reçoit comme `expiration` de la tâche, dont le minuteur ne démarre qu'après la distribution. C'est un garde-fou pour les exécuteurs dépourvus de leur propre délai d'attente amont, et il est porté au délai de démarrage du fetch propre à l'exécuteur lorsque celui-ci est plus long, de sorte qu'il ne peut pas couper une réponse saine en cours de transmission. Valeur par défaut 600000 ms (10 min).

Injecter le budget de file dans `expiration` est ce qui tuait autrefois les passerelles non incrémentales en plein vol — elles tournent légitimement pendant des minutes avant les premiers octets — et c'est pourquoi une expiration est exposée sous `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) tandis que le budget de file porte le code de dépassement de file. Remplacez l'un ou l'autre via `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ou le tableau de bord (**Settings → Resilience**). Les deux sont bornés entre 1 ms et 24 h lors de la normalisation.

**Priorité, pour les deux :** la variable d'environnement ne fournit que la valeur _par défaut_. Une valeur persistée dans `resilienceSettings.requestQueue` (tableau de bord / patch API, stockée dans `key_value`) l'emporte sur elle, et un `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` par connexion l'emporte sur celle-là. Définir la variable d'environnement sur un déploiement qui possède déjà une valeur persistée ne change donc rien — effacez ou mettez à jour le paramètre persisté à la place.

Le séjour en file est borné par `maxWaitMs` ; `maxQueueDepth` ci-dessous borne combien d'appelants peuvent être en file simultanément.

**Réessais déclarés dans le corps : cadencement vs verrouillage.** Un corps 429 peut nommer sa propre attente (Gemini `RetryInfo.retryDelay`, texte "retry after Ns"), que `updateFromResponseBody` lit. Une attente qui tient dans le `maxWaitMs` de la connexion est du cadencement : le limiteur vide son réservoir pendant cette durée et les appels en file sont distribués quand il se remplit à nouveau. Une attente plus longue que `maxWaitMs` n'est pas quelque chose que la file peut patienter — Gemini répond à un quota quotidien épuisé avec `retryDelay: "86399s"`. Le `Retry-After` relayé sur le 429 reconstruit (#16528) fait déjà verrouiller le modèle par le moteur de repli pour cette fenêtre, mais suspendre le limiteur pour cela aussi bloquerait encore tout appel qui atteint la clé en avance (après une réinitialisation de résilience, par exemple) pendant tout le `maxWaitMs`. Lorsqu'une telle attente provient d'un détail Google typé `RetryInfo` (la provenance `google_rpc_retry_info`) et que le limiteur de la clé est déjà restreint au modèle (voir `getLimiterKey`), le 429 devient à la place un verrouillage de modèle sur cette connexion (`lockModelForLongBodyRetry` dans `open-sse/services/rateLimitManager/bodyRetryPause.ts`, plafonné à 24 h), et le limiteur n'est pas suspendu. La sélection de compte saute sur ce verrou via `isModelLocked()`, et la barrière de pré-distribution du combo fait de même pour les cibles épinglées à la connexion. Sur antigravity, dont le limiteur est par famille de quota, le verrou porte sur le modèle exact, comme ses autres verrous de quota. Le nom demandé par le client est verrouillé aussi lorsqu'un alias l'a résolu vers ce modèle, car ces vérifications utilisent le nom demandé ; il est verrouillé de façon exacte (`lockExactModel`), de sorte qu'un alias qui traverse une famille de quota antigravity ou une portée codex ne verrouille jamais le sien. Un indice en texte libre, un `retryDelay` non typé ou un limiteur partagé par toute la connexion conserve la pause. Lorsque le limiteur que le chemin 429 vient de reconstruire se met effectivement en pause, un appelant dont le temps de file restant s'achève avant la fin de la pause est rejeté immédiatement avec le code de dépassement de file (`checkLimiterPause`) plutôt que d'attendre l'écoulement de ce délai ; la fin enregistrée est ancrée avant la construction du limiteur, là où Bottleneck démarre son horloge de rafraîchissement, et toute modification ultérieure du réservoir l'oublie. Couvert par `tests/unit/rate-limit-long-body-retry-lockout.test.ts` et `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — plafond d'admission optionnel (nouveau).** `resilienceSettings.requestQueue.maxQueueDepth` borne combien de requêtes peuvent rester en file (pas encore distribuées) pour un même fournisseur+connexion à la fois. Lorsque la file contient déjà `maxQueueDepth` requêtes, une nouvelle requête est rejetée rapidement avec une erreur typée `code: "RATE_LIMIT_QUEUE_FULL"` **avant** même d'atteindre `limiter.schedule()` — le rejet est donc peu coûteux et se produit en amont de tout travail de compression de prompt / traduction en aval pour cette requête. Valeur par défaut `0` = désactivé, ce qui préserve le comportement existant de file non bornée ; borné entre 0 et 100000. Remplacement via `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ou `resilienceSettings.requestQueue.maxQueueDepth` (tableau de bord / patch API).

La vérification d'admission elle-même est une fonction pure (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`) afin d'être testable unitairement sans véritable limiteur Bottleneck.

> La RFC qui a ouvert #6593 proposait également un flag
> `bypassCompressionOnRateLimit`. Le pipeline `open-sse/services/compression/`
> de ce dépôt concerne la compression du prompt/contexte sur la requête LLM
> sortante (`chatCore.ts`, autour du bloc
> `resolveCompressionSettings`/`selectCompressionStrategy`), et non la
> compression des réponses HTTP sur les corps 429 synthétisés — il n'existe
> aucun chemin de code correspondant pour un flag de contournement littéral.
> Cette étape de compression du prompt s'exécute en outre actuellement _avant_
> `withRateLimit()` dans le pipeline de requêtes, donc la réorganiser pour
> l'ignorer lors d'un rejet pour file d'attente pleine est un changement
> distinct et plus important que la portée de ce ticket ; il a été
> intentionnellement **non** implémenté ici et est laissé en travail de suivi
> si le gain d'économie de CPU vaut le risque de réorganisation.

### Filet de sécurité d'activation automatique de la limitation de débit et protection des connexions (`rateLimitProtection`)

**Filet de sécurité d'activation automatique** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, par défaut `true`) :
Par défaut, OmniRoute active automatiquement la protection par file d'attente de limitation de débit pour toutes les connexions actives de fournisseurs à clé API (`getProviderCategory(provider) === "apikey"`). Cela garantit que les requêtes entrantes vers des clés API amont sensibles au débit sont mises en file d'attente et limitées via Bottleneck, plutôt que de provoquer des rafales d'erreurs 429 amont. Le filet de sécurité peut être remplacé via la variable d'environnement `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` désactive, `true`/`1`/`on` force l'activation), qui prime sur le paramètre persistant du tableau de bord (**Paramètres → Résilience** / `PATCH /api/resilience`).

**Sémantique du champ `rateLimitProtection` par connexion :**
La protection contre la limitation de débit par connexion est suivie via le champ booléen `rateLimitProtection` des connexions de fournisseurs (persisté sous `rate_limit_protection` dans SQLite) :

- **Activé explicitement (`rateLimitProtection === true`)** : la protection contre la limitation de débit est explicitement activée pour cette connexion, quelle que soit la catégorie du fournisseur ou l'état du filet de sécurité d'activation automatique.
- **Désactivé explicitement (`rateLimitProtection === false`)** : désactive la protection explicite, mais **ne** soustrait **pas** une connexion active à clé API au filet de sécurité global d'activation automatique. Dans `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` et `undefined` sont équivalents : seul `rateLimitProtection === true` est traité comme un remplacement explicite. Si `rateLimitProtection` vaut `false` (ou n'est pas défini), une connexion active à clé API remplit toujours la condition d'activation automatique et reste protégée contre la limitation de débit.
- **Pas d'exclusion par connexion** : un opérateur ne peut actuellement pas exprimer « cette seule connexion active à clé API doit fonctionner sans protection par file d'attente de limitation de débit » tout en gardant l'activation automatique active pour les autres. Pour faire fonctionner les connexions à clé API sans files d'attente de limitation de débit, le filet de sécurité doit être désactivé globalement (`RATE_LIMIT_AUTO_ENABLE=false` ou `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Chemins d'écriture pris en charge :**

- **`POST /api/rate-limits`** : le chemin d'écriture de gestion pris en charge pour basculer `rateLimitProtection` d'une connexion (`{ connectionId: string, enabled: boolean }`). L'appeler avec `enabled: true` active la protection explicite ; l'appeler avec `enabled: false` supprime la protection explicite (les connexions actives à clé API restant toutefois couvertes par le filet de sécurité global si l'activation automatique est active).
- **`PUT /api/providers/[id]`** : n'accepte ni ne bascule délibérément **pas** `rateLimitProtection` (#11278). La mise à jour des métadonnées d'une connexion de fournisseur via `PUT /api/providers/[id]` ne modifiera jamais l'état persisté de la protection contre la limitation de débit.

---

## 6. Chien de garde à débit lent (#9709)

Le garde `resilienceSettings.streamRecovery.throughputWatchdog` en option détecte un amont qui envoie toujours des morceaux mais produit une sortie assistante inférieure au débit de sortie utile configuré. Il est délibérément distinct du délai d'inactivité : les battements de cœur et les métadonnées ne réinitialisent ni le minuteur et ne comptent pas comme une progression. Il se distingue également du délai de tentative difficile (#9153), qui reste un plafond de sécurité absolu quelle que soit la qualité du résultat.

Le chien de garde nécessite une période de préchauffage suivie d'une fenêtre continue complète avant de pouvoir abandonner. Il compte les deltas de texte des événements de sortie API de réussite et de réponse de chat (un proxy d'octet UTF-8 conservateur), ignore les événements d'utilisation uniquement et vides, et suspend le jugement pendant que les événements d'appel d'outil ou de raisonnement sont en cours. Il est désactivé par défaut et peut être activé avec `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (cette valeur d'environnement ne fait que générer le — par défaut, un booléen `resilienceSettings.streamRecovery.throughputWatchdog.enabled` enregistré gagne ; voir la note de priorité env-vs-dashboard en haut de ce guide) ; la fenêtre, l'échauffement, le taux minimum et la sortie minimale mesurable sont délimités par la couche de normalisation des paramètres de résilience normaux.

Lorsqu’elle est activée, un abandon du chien de garde est appliqué uniquement à la tentative active en amont. Avant tout octet visible par le client, le chemin de récupération anticipée existant du même compte peut rouvrir la tentative. Après la validation, le flux n'est jamais relu aveuglément ; seul le contrat de continuation sécurisé à mi-parcours existant peut ajouter un suffixe. La finalisation reste ponctuelle, donc la comptabilité d'utilisation et la libération du sémaphore ne sont pas dupliquées.

---

## 7. Retraitement du statut en amont (erreurs de quota mal déclarées)

**Portée:** une passerelle en amont qui signale un épuisement temporaire du quota avec un mauvais statut HTTP.

**But:** corrigez une classification BEFORE de statut trompeuse, afin que les consommateurs en aval (moteur de secours, agrégation combinée, réponse destinée au client) voient la véritable nature réessayable de l'échec.

Certaines passerelles signalent l'épuisement du quota TEMPORARY avec un statut HTTP non réessayable. `agentrouter.org` renvoie `403` (parfois `400`) avec un corps chinois (`用户额度不足` / `额度不足`) au lieu du `429` standard. Les clients comme Claude Code traitent `403` comme permanent et abandonnent la session, et sans correction, le moteur de secours le classerait comme `AUTH_ERROR` au lieu d'un événement de quota.

**Mise en œuvre:**

- Registre + matcher : `open-sse/config/upstreamStatusRestatement.ts` — une liste de règles par fournisseur (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), correspondant via `applyStatusRestatement()`.
- Site d'appel : le bloc `providerFailure:` dans `open-sse/handlers/chatCore.ts` (autour de la ligne 3654), juste après que `parseUpstreamError()` analyse une réponse en amont avec un statut d'erreur HTTP (`!providerResponse.ok`), et avant toute exécution de classification, afin que chaque consommateur en aval voie le statut corrigé. Les erreurs intégrées dans un flux `200` SSE suivent un chemin d'analyse de flux distinct, ultérieur et sont** pas** couvert par ce hook aujourd'hui — une limitation connue, pas encore nécessaire pour le mauvais statut de l'agentrouter (qui apparaît comme une erreur de statut HTTP ).
- Éligibilité à la nouvelle tentative : `429` est dans `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), donc une erreur reformulée comporte une véritable fenêtre de nouvelle tentative au lieu de faire surface comme un `403` mort.
- Le `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) synthétique est uniquement ce que la réponse reformulée indique au** client** ; ce n'est pas lui-même la durée cooldown/lockout interne de la connexion — qui est régie séparément par le mécanisme qui gère réellement l'erreur retraitée (l'intervalle d'attente croissant de Connection Cooldown, §2, `3s` de base pour les fournisseurs de clés API ; ou le verrouillage de modèle, §3, pour les fournisseurs de quota par modèle comme agentrouter). Le routeur peut devenir éligible pour réessayer en interne plus tôt que la fenêtre des années 60 qu'il annonce au client avec une marge intentionnelle —, pas un bug.

Les erreurs permanentes ( `无权访问模型` — de l'agentrouter n'ayant pas accès à ce modèle) sont reformulées en NEVER : `excludeMarkers` oppose son veto à la règle même lorsque `textMarkers` frappe, de sorte que l'erreur conserve son statut d'origine et que rien ne la réessaye pour toujours. La règle de classification du fournisseur correspondant (`agentrouter-model-access-denied` dans `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, un temps de recharge de base déclaré par `6h` ) est consultée par `checkFallbackError` (`open-sse/services/accountFallback.ts`) _avant_ le retour anticipé `FORBIDDEN` de catégorie apikey générique, bloqué sur `honorsRuleLockScope(provider)` (#10334 — actuellement exclusif à l'agentrouter via la liste autorisée `HONORS_RULE_LOCK_SCOPE_PROVIDERS` dans `providerErrorRules.ts`). Le temps de recharge déclaré de 6 heures par la règle s'écoule sous la forme `fallbackResult.baseCooldownMs`, mais il alimente toujours le chemin de verrouillage préexistant par quota par modèle (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, inchangé par #10334 sauf pour la source du temps de recharge) : il est limité au `mlSettings.maxCooldownMs` de l'opérateur ( `1_800_000ms` / 30min par défaut), comme tout autre verrouillage de modèle, et la _raison de verrouillage persistante_ reste la préexistante. `"forbidden"` codé en dur, pas le `"auth_error"` — de la règle, seule la durée du temps de recharge est respectée de bout en bout, pas la chaîne de raison. La connexion elle-même reste active ; les modèles frères et sœurs sur la même connexion ne sont pas affectés.

Les erreurs de quota reformulées (`额度不足`) atteignent une règle de fournisseur en production (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, aucun temps de recharge déclaré de son propre — la valeur par défaut d'intervalle de temps de persistance de la couche de persistance s'applique). Depuis #10334, `scope` sur `ProviderErrorRuleMatch` IS consommé de bout en bout, mais** seulement** pour les fournisseurs de la liste autorisée `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — aujourd'hui uniquement `"agentrouter"`, fermé via `honorsRuleLockScope()`). Pour tous les autres fournisseurs, `scope` reste informatif, exactement comme avant #10334. `checkFallbackError` fait apparaître la portée de la règle correspondante comme `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) est la garde partagée qui confirme qu'un `ruleScope` est véritablement sûr à honorer en tant que signal à récupération automatique à l'échelle de la connexion (portée `"connection"`, raison `quota_exhausted`, jamais `permanent`, jamais `creditsExhausted` — une défense contre une future règle associant la portée `"connection"` à un état de compte permanent). Deux consommateurs l'appellent :

- **Persistance** (`markAccountUnavailable()`, `src/sse/services/auth.ts`) : au lieu de tomber dans le fournisseur de relais** par modèle** branche de verrouillage (agentrouter est `passthroughModels: true` → `hasPerModelQuota()` renvoie `true`), il applique un** temps de recharge temporaire de la connexion** — `testStatus: "unavailable"` + `rateLimitedUntil`, jamais d'état de terminal (`credits_exhausted`/`banned`/`expired`) — afin que la connexion se rétablisse automatiquement une fois le temps de recharge écoulé au lieu de nécessiter une réinitialisation manuelle des informations d'identification. Ignoré pour les connexions avec `disableCooling: true` (#2997) : cette désactivation ignore également le verrouillage par modèle, de sorte que la connexion reste routable (voir « Désactivation du refroidissement par connexion » ci-dessous).
- **Routage combiné à la même demande** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`) : le même garde marque la connexion dans l'ensemble `exhaustedConnections` en mémoire, saisi `${provider}:${connectionId}`. Cela ignore uniquement une cible SAME-REQUEST restante qui _elle-même porte déjà exactement ce `connectionId`_ sur son propre objet cible (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` avant la recherche `exhaustedConnections` ) — une simple combinaison de liste de modèles, où les cibles sœurs ne portent pas de `connectionId` épinglé et l'une d'elles n'est résolue que par expédition à partir de l'en-tête `X-OmniRoute-Selected-Connection-Id` de la réponse, n'atteint jamais cette correspondance clé. Pour ce cas courant, la véritable protection contre une jambe restante réutilisant le compte qui vient d'être épuisé est NOT ce Set — c'est la couche de persistance ci-dessus (le `rateLimitedUntil` de la connexion est maintenant dans le futur) combinée avec cette même garde supprimant `transientRateLimitedProviders` en cas d'échec (voir "Conception en deux étapes" et le commentaire de code sur la branche `isAgentrouterConnectionQuotaScope` dans `targetExhaustion.ts`) : avec ce Set laissé non marqué, le `allowRateLimitedConnection` de `combo.ts` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT entre en jeu pour les jambes restantes du fournisseur, donc le filtre `rateLimitedUntil` de sélection des informations d'identification (`src/sse/services/auth.ts:1238`) est honoré normalement et une jambe restante choisit une connexion agentrouter différente et toujours éligible ou échoue sans informations d'identification disponibles — elle ne force pas son retour sur la connexion, cette branche vient de se refroidir.

### Conception en deux étapes : retraitement du statut, puis classement

Le retraitement du statut (`upstreamStatusRestatement.ts`) et les règles de classification des fournisseurs (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) sont des registres distincts qui contiennent tous deux l'identifiant du fournisseur et les marqueurs de texte, mais ils s'exécutent à des endroits différents et servent des objectifs différents : le retraitement réécrit le statut HTTP au début de `chatCore.ts`; les règles de classification sélectionnent le `reason` de secours et verrouillent `scope` (`model` / `provider` / `connection`) à l'intérieur `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Les règles de classification ne voient que l'erreur complète** texte** (nécessaire pour correspondre aux marqueurs de corps comme `额度不足`) pour les fournisseurs répertoriés dans la liste autorisée `FULL_TEXT_RULE_PROVIDERS` dans `providerErrorRules.ts` — actuellement uniquement `"agentrouter"`. Pour tous les autres** catalogue intégré** fournisseur, `checkFallbackError` transmet à `getProviderErrorRuleMatch` uniquement l'erreur structurée (`{code, type}`), qui est suffisante pour les règles header/status/code-based mais aveugle aux marqueurs de corps de texte. L'assistant `resolveRuleMatchBody()` effectue cette sélection : texte d'erreur complet pour les fournisseurs sur liste autorisée, sinon l'erreur structurée. Ajout d'un** intégré** Le fournisseur vers `FULL_TEXT_RULE_PROVIDERS` est un — opt-in explicite par fournisseur, il existe de sorte que le chemin par défaut de chaque fournisseur ne figurant pas sur la liste reste octet par octet inchangé.

Le `scope` (`model` / `provider` / `connection`) d'une règle est un opt-in distinct de `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` ne le présente que comme `fallbackResult.ruleScope`, et les consommateurs en aval ne l'honorent que comme autre chose qu'une étiquette informative, pour les fournisseurs de la liste blanche `HONORS_RULE_LOCK_SCOPE_PROVIDERS` dans le même fichier (gated via `honorsRuleLockScope()` — aujourd'hui uniquement `"agentrouter"`). Voir « Erreurs de quota reformulées » ci-dessus pour savoir ce que fait réellement une correspondance `scope: "connection"` une fois qu'un fournisseur figure sur cette liste autorisée.

**Les règles déclarées par l'opérateur #11104 — contournent les deux listes autorisées.** Un opérateur peut déclarer une règle par fournisseur lors de l'exécution via `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) sans modifier ce fichier. Gating une règle d'opérateur derrière les listes autorisées `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — destinée à protéger le** défaut** le comportement des règles de catalogue intégrées — rendrait le mécanisme de configuration inerte pour chaque fournisseur, à l'exception de ceux déjà répertoriés, puisque la déclaration de la règle est déjà l'opt-in explicite de l'opérateur. `resolveRuleMatchBody()` et `honorsRuleLockScope()` vérifient tous deux d'abord `hasOperatorRuleForProvider()` : un fournisseur avec une règle d'opérateur obtient le texte d'erreur brut et voit son `scope` déclaré honoré, qu'il apparaisse également ou non dans l'une ou l'autre des listes autorisées.

**Règles déclarées par l'opérateur** (`OperatorProviderErrorRule`) : chaque règle a un `status` facultatif et un `match` facultatif (une sous-chaîne simple et insensible à la casse du texte d'erreur, jamais un RegExp, elle ne peut donc pas provoquer ReDoS), et doit définir au moins l'un des deux. Lorsque les deux sont définis, ils sont combinés AND ; un champ omis correspond à n'importe quoi, donc `{match: "insufficient_quota"}` correspond à n'importe quel statut portant ce code. La première règle correspondante gagne. `cooldownMs` accepte jusqu'à 30 jours ; au maximum 50 règles au total.

**Valeurs par défaut fourre-tout** (`settings.providerErrorDefaults`, opt-in, défini via `setOperatorProviderErrorDefaults`) : `{[provider]: {cooldownMs, scope?, reason?}}` avec `cooldownMs` de 1 minute à 30 jours. Une valeur par défaut s'applique uniquement lorsqu'aucune règle d'opérateur ni aucune règle de catalogue intégrée ne correspond, et uniquement aux erreurs 402, 403, 408, 429 et 5xx. Les erreurs de forme de requête (400, 404, 409, 413, 422) et les 401 nus conservent leur propre gestion. Sans `reason` explicite, la raison vient du statut, de la même manière que `classifyError` le fait. La déclaration d'une valeur par défaut compte comme une règle d'opérateur pour `hasOperatorRuleForProvider()`, donc son `scope` ( `"connection"` par défaut) est honoré. Le temps de recharge effectif d'une valeur par défaut est le plus long de son `cooldownMs` et de l'indice de nouvelle tentative du fournisseur (`Retry-After`, `x-ratelimit-reset` ou un indice de réinitialisation dans le corps, le même indice que le moteur honore lorsque le paramètre de temps de recharge de connexion "utiliser les indices de nouvelle tentative en amont" est activé), donc une valeur par défaut peut étendre un court indice en amont mais ne jamais interrompre une véritable réinitialisation. Une règle d'opérateur explicite conserve son `cooldownMs` exact. Ni une règle ni une valeur par défaut ne contournent les protections contre le temps de recharge de connexion dans `markAccountUnavailable`: un temps de recharge actif et plus long n'est jamais raccourci et l'état d'un terminal n'est jamais écrasé. Les détecteurs de texte intégrés qui s'exécutaient auparavant dans `checkFallbackError` (crédits épuisés, quota quotidien, compte désactivé) ont toujours la priorité pour leurs propres phrases.

**L'écart connu — `providerRuleRegistry` n'est jamais consulté pour HTTP 400.** La branche `BAD_REQUEST` de `checkFallbackError` classe le statut 400 entièrement via ses propres tableaux de modèles (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, etc. dans `accountFallback.ts`) et revient avant que la branche `configuredRule`/`getProviderErrorRuleMatch` au-dessus ne soit atteinte. Une règle de catalogue intégrée (ou une règle d'opérateur) avec `status: 400` est syntaxiquement valide mais ne se déclenchera jamais. Aucune règle existante ne cible 400 aujourd'hui, donc rien en production n'est affecté — mais une future règle 400 nécessite que cette branche soit touchée en premier, ce qui représente un changement plus important que l'ajout d'une règle (il reclasse 400 pour chaque fournisseur s'appuyant déjà sur le comportement de tableau de modèles) et est hors de portée pour l'ajout d'une règle à fournisseur unique.

### Ajout d'une nouvelle passerelle de quotas erronés

1. Enregistrez un tableau de règles dans `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Gardez le fournisseur `textMarkers` spécifique ; ne réutilisez jamais d’expressions anglaises génériques qui entrent en collision avec `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Enregistrez éventuellement les règles de classification dans `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) pour choisir la bonne étendue de verrouillage (`connection` pour le quota à l'échelle du compte, `model` pour les erreurs par modèle). Cette étape ne prend effet en production que pour les fournisseurs dont les règles nécessitent le texte d'erreur complet (marqueurs de corps) : ajoutez l'identifiant du fournisseur à `FULL_TEXT_RULE_PROVIDERS` dans le même fichier — sinon `checkFallbackError` ne remet la règle que l'erreur `{code, type}` structurée et une règle de corps de texte ne correspondra jamais au trafic en direct. Les règles qui correspondent uniquement à `status`/`headers` (comme celles d'Opencode ou de Minimax) n'ont pas besoin de cet opt-in. Séparément, si la règle déclare `scope: "connection"` et que l'intention est un temps de recharge réel à l'échelle de la connexion plus un saut combo de la même demande (pas seulement une étiquette informative), ajoutez l'identifiant du fournisseur à `HONORS_RULE_LOCK_SCOPE_PROVIDERS` dans le même fichier — c'est ce qui contrôle la consommation `isAgentrouterConnectionQuotaScope()` -style dans `markAccountUnavailable()` (`src/sse/services/auth.ts`) et `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); sans cela, `scope` circule toujours à travers `fallbackResult.ruleScope` mais rien n'agit sur lui.
3. Ajoutez des tests unitaires reflétant `tests/unit/upstream-status-restatement.test.ts` et `tests/unit/agentrouter-error-rules.test.ts` (y compris les gardes non permanents / non-crédits épuisés, et — si le fournisseur a besoin de la liste autorisée — un test affirmant que `resolveRuleMatchBody()` renvoie le texte intégral uniquement pour ce fournisseur).

Aucune modification de `chatCore.ts`, `classifyError` ou combo n'est nécessaire.

#### Verrouillage de sortie (#10880)

Les fournisseurs de `EGRESS_BUCKETED_LOCK_PROVIDERS` (famille opencode) sont traités comme étant regroupés en IP en amont (le niveau gratuit opencode est regroupé en IP, et non en compartiments de compte — voir #9611) : un status-429 classé `quota_exhausted`** ou** `rate_limit_exceeded` refroidit chaque connexion de famille sur liste autorisée dont la dernière sortie connue IP correspond à celle de la connexion défaillante, avant que la rotation puisse les essayer — en évitant les appels en amont à échec garanti N-1 (même forme que #10460/#10525). `rate_limit_exceeded` est inclus délibérément : sur le chemin `markAccountUnavailable` les règles spécifiques à l'opencode ne correspondent jamais (aucun headers/body n'est transmis à `checkFallbackError`, l'opencode n'est pas dans `FULL_TEXT_RULE_PROVIDERS`), donc un 429 dont le corps contient le texte du quota d'abonnement ("limite d'utilisation mensuelle atteinte") est classé `quota_exhausted` par le texte de repli du quota (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h de temps de recharge) avant que la règle `status_429` ne soit atteinte — tandis qu'un quota-text-free 429 (limitation de débit simple) se classe via la règle `status_429` comme `rate_limit_exceeded` et refroidit toujours la famille IP. Pour un fournisseur sur liste blanche, une limite de débit IP regroupée est le même signal qu'un quota épuisé. Limites honnêtes :

- **Meilleur effort** : le verrou résout le dernier `egress_ip` connu de la connexion depuis `proxy_logs` (fenêtre de 24h, synchrone, pas de cache). Cache froid (sortie IP jamais sondée) ou aucune ligne → la connexion défaillante est toujours refroidie par la branche (enregistrée comme aujourd'hui), seul aucun frère n'est verrouillé.
- **Jamais terminal** : le temps de recharge est une fenêtre de quota de renouvellement (`testStatus: "unavailable"`); un état permanent n'est jamais dérivé d'un signal de niveau IP. Les connexions `disableCooling` ignorent complètement la branche.
- **Verrouiller les modifications de granularité pour la famille sur liste autorisée** : il s'agit d'un changement de portée, pas seulement d'une optimisation fraternelle. opencode est un fournisseur `passthroughModels`, donc avant cette branche, un 429 produisait un verrouillage par MODÈLE ; il produit désormais un temps de recharge de connexion — y compris pour un opérateur exécutant une seule connexion sans aucun frère. C'est la granularité que la table de règles opencode déclare déjà correcte (`scope: "connection"`, `providerErrorRules.ts`), jamais honorée jusqu'à présent car l'opencode n'est pas dans `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. La branche écrit elle-même le temps de recharge de la connexion défaillante + `backoffLevel`, reflétant la branche agentrouter au niveau de la connexion, et renvoie — le bloc par modèle et le chemin générique ci-dessous ne sont jamais atteints.
- **Combo inclus** : comme la branche agentrouter, la portée ignore délibérément le déclassement `persistUnavailableState`/`isCombo` qu'un appelant combo applique à un 429. Un verrouillage par modèle n'est pas une forme plus faible de cette portée, c'est la mauvaise unité : il ne dit rien sur le IP épuisé, donc la rotation combo continuerait à brûler un appel à échec garanti par frère.
- **Sécurité des frères et sœurs** : un frère déjà terminal (banned/credits_exhausted) ou déjà dans un temps de recharge plus long n'est jamais écrasé.
- **Liste d'autorisation exclusive** : l'élargissement `EGRESS_BUCKETED_LOCK_PROVIDERS` est une décision explicite du propriétaire ; pas de câblage générique (schéma #10334/#10419). La requête frère lie cette même liste autorisée plutôt que de la répéter sous forme de littéral SQL, donc son élargissement reste un changement sur une seule ligne.
- **Rotation IP de sortie, dans les deux sens** : la fenêtre de recherche (24h) est beaucoup plus large que le cache IP de sortie TTL (5 min), donc "dernier IP connu" est l'historique, pas l'état actuel. Si le proxy d'une connexion pivote dans la fenêtre, le verrou peut** manquer** un IP véritablement partagé (le IP enregistré est le nouveau, non épuisé) — et symétriquement il peut** refroidir un frère ou une sœur qui s'est éloigné depuis** du IP épuisé. Le deuxième cas coûte à ce frère une fenêtre de temps de recharge ; les deux sont des limites de meilleur effort acceptées d’une recherche basée sur l’historique.
- **Coût** : deux analyses limitées de `proxy_logs` (filtrées par fenêtre via `idx_pl_timestamp`), uniquement à la fréquence 429. Pas de nouvel index (migration 134 YAGNI). Mesuré sur une copie DB du trafic réel de taille modérée ; une instance à haut débit contient proportionnellement plus de lignes dans la même fenêtre.

---

## Autres fonctionnalités de résilience

- **22 stratégies de routage** (priorité, pondéré, round-robin, relais de contexte, remplissage en premier, p2c, aléatoire, le moins utilisé, optimisé en termes de coût, tenant compte de la réinitialisation, fenêtre de réinitialisation, expiration en premier, marge, pondéré par quota, aléatoire strict, auto, lkgp, optimisé pour le contexte, optimisé pour le cache, fusion, pipeline, jev) — voir [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Routage compatible avec la réinitialisation** (v3.8.0) — donne la priorité aux connexions en fonction du temps de réinitialisation du quota.
- **Dégradation du mode arrière-plan** — une requête Responses API qui passe par Chat Completions perd `background: true` et se termine de manière synchrone, avec un avertissement dans le journal. Les fournisseurs qui utilisent directement le Responses API ne le prennent pas encore en charge : voir [Dépannage](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Détection dynamique des limites d'outils** — recule devant les fournisseurs lorsque les limites du nombre d'outils sont atteintes.
- **Repli d'urgence** — contrôlé par `OMNIROUTE_EMERGENCY_FALLBACK`; les opérateurs peuvent le remplacer à partir de la page Indicateurs de fonctionnalités sans redémarrage. Les cibles combinées et les sondes automatisées (le test du compte du tableau de bord, le test combiné en direct, les évaluations) ne l'acceptent jamais, donc un test signale la propre erreur du compte testé.

---

## Quand OmniRoute lui-même est inaccessible

Le disjoncteur du fournisseur, le temps de refroidissement de la connexion et le verrouillage du modèle fonctionnent tous à l'intérieur de la passerelle. Si le client ne peut pas atteindre la passerelle, il obtient une erreur de connexion. OmniRoute ne peut pas intercepter cet échec. Le client décide s'il doit réessayer et quel message afficher.

OmniRoute échoue rapidement et ne fournit aucune solution de repli automatique côté client. Envoyer des demandes directement à un fournisseur alors que la passerelle est en panne ignorerait les budgets, les politiques clés, les garde-fous et les journaux de demandes, et facturerait le compte fournisseur de l'utilisateur sans préavis. Pour utiliser un client sans OmniRoute, changez-le explicitement :

- `omniroute config disconnect claude` (ou `codex`) renvoie le client vers son propre fournisseur. Il fonctionne passerelle arrêtée : il édite uniquement le fichier de configuration du client et réutilise les sauvegardes dans `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ou `codex`) renvoie le client vers OmniRoute avec les paramètres enregistrés lors de sa connexion.

- `GET /api/health` vérifie l'activité sans authentification.
- `GET /api/health/ping` vérifie l'état de préparation, notamment si la base de données répond.
- `GET /api/monitoring/health` donne aux appelants authentifiés un aperçu plus approfondi de leur état de santé.
- `omniroute launch <tool>` sonde `/api/monitoring/health` avant de démarrer le client. Il peut démarrer automatiquement une passerelle locale. Avec `--no-start`, une passerelle inaccessible entraîne `GatewayUnreachable` et le code de sortie `69`.

Pour déconnecter un client de OmniRoute, suivez [Revert client configuration](../guides/UNINSTALL.md#revert-client-configuration).

---

## Débogage

- Le combo pondéré répond `503 all_targets_cooling_down` (`Retry-After` défini, `diagnostics.excluded` liste chaque cible avec `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → le pool est configuré et connecté, chaque cible est simplement exclue par un minuteur de résilience ; l'avertissement `[COMBO] Weighted selection: every target excluded before dispatch — …` indique les raisons et les secondes restantes. Un `404 no_executable_targets` provenant du même combo signifie qu'aucun minuteur de résilience n'est en cause (rien à exécuter, ou chaque compte a échoué à la sonde de disponibilité). Implémenté dans `open-sse/services/combo/pinRecovery.ts` à partir des exclusions collectées dans `targetResolution.ts`.
- Toutes les clés d'un fournisseur ignorées → vérifiez à la fois l'état du disjoncteur ET le `rateLimitedUntil`/`testStatus` de chaque connexion.
- Fournisseur définitivement exclu après la fenêtre de réinitialisation → le code lit `state` brut au lieu de `getStatus()`/`canExecute()`.
- Une clé échoue, les autres devraient fonctionner → privilégiez le refroidissement de connexion au disjoncteur.
- Un seul modèle échoue → privilégiez le verrouillage du modèle au refroidissement de connexion.
- L'état devrait se rétablir de lui-même mais ne le fait pas → vérifiez la présence d'un horodatage futur + un chemin de lecture qui rafraîchit l'état expiré. Les statuts permanents nécessitent des modifications manuelles.

---

## Indisponibilité confirmée du modèle

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` est désactivé par défaut et peut être activé sans redémarrage. Il s'applique aux connexions OpenAI persistantes à clé unique et aux connexions compatibles avec un point de terminaison de discussion ou de réponses en amont vérifiable. Un HTTP 404 explicite doit identifier le modèle exact envoyé en amont. Deux demandes indépendantes dans les 24 heures confirment l'absence pour cette connexion, révision, point final et modèle. La confirmation expire 30 jours après la deuxième observation. Une réponse réussie acceptée pour la même étendue l'efface, et les modifications des informations d'identification ou du point de terminaison donnent à la connexion mise à jour une nouvelle révision. Les sondes peuvent toujours vérifier le modèle et leurs échecs ne contribuent pas à la confirmation.

Le routage ignore les cibles confirmées et peut toujours sélectionner une autre connexion ou une autre cible combinée. Si aucune cible ne reste éligible en raison d'une absence confirmée, le chat direct renvoie `404 model_not_found`. L'expiration ne fournit jamais de `Retry-After` orienté client. La visibilité du catalogue et les temps de recharge ordinaires sont gérés séparément.

<a id="runtime-state--agent-quick-reference"></a>

## Référence rapide de l'agent — sur l'état d'exécution

> Déplacement textuel de `AGENTS.md` → "Resilience Runtime State" (PR #12743) afin que le guide de l'agent reste en dessous du budget contextuel de 40 000. Il s’agit de la vue condensée des sections ci-dessus, orientée vers l’agent ; les sections numérotées restent la référence complète.

OmniRoute a trois mécanismes de défaillance temporaire liés mais distincts. Gardez leur portée séparée lors du débogage du comportement de routage. Voir le [diagramme de résilience à 3 couches](../diagrams/exported/resilience-3layers.svg) (source : [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) pour une carte d'un coup d'œil.

### Disjoncteur du fournisseur

**Portée** : fournisseur complet, par exemple `glm`, `openai`, `anthropic`.

**But** : arrêtez d'envoyer du trafic à un fournisseur qui échoue à plusieurs reprises au niveau upstream/service, afin qu'un fournisseur en mauvais état ne ralentisse pas chaque demande.

**Mise en œuvre** :

- Classe de base : `src/shared/utils/circuitBreaker.ts`
- Câblage du chat gate/execution : `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Statut d'exécution API: `src/app/api/monitoring/health/route.ts`
- Wrappers partagés : `open-sse/services/accountFallback.ts`
- Table d'état persistante : `domain_circuit_breakers`

**États** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: la circulation normale est autorisée.
- `DEGRADED`: les défaillances de la bande d'alerte précoce — ont franchi le seuil de dégradation mais pas encore le seuil de disjoncteur ; le trafic circule toujours, les tableaux de bord affichent l'avertissement. Un test de connexion valide ou une fenêtre silencieuse sans nouvel échec le renvoie à `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` a la fenêtre).
- `OPEN`: le fournisseur est temporairement bloqué ; les appelants reçoivent une réponse du fournisseur à circuit ouvert ou un routage combiné passe à une autre cible.
- `HALF_OPEN`: le délai de réinitialisation est écoulé ; autoriser une demande de sonde. Le succès ferme le disjoncteur, l'échec l'ouvre à nouveau.

**Valeurs par défaut** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consommé via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` dans `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` dans `src/sse/handlers/chatHelpers.ts`). Le disjoncteur du fournisseur complet fonctionne sur `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil  | se dégrade à | ouvre à (`circuitBreakerThreshold`) | réinitialiser (`circuitBreakerReset`) |
| ------- | -----------: | ----------------------------------: | ------------------------------------: |
| OAuth   |          `5` |                                 `8` |                                 `60s` |
| clé API |          `7` |                                `12` |                                 `30s` |

Un profil `local` (`2` failed / `15s`) existe également dans `PROVIDER_PROFILES`, mais il n'est pas connecté au disjoncteur : `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) n'accepte que `oauth` ou `apikey`, et `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) renvoie l'un de ces deux (les fournisseurs non enregistrés obtiennent `apikey`).

`PROVIDER_PROFILES` définit également `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) et `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, où les valeurs locales sont inertes pour la même raison que ci-dessus : celles-ci alimentent le** porte de fenêtre du temps de recharge global du fournisseur opt-in** (`PROVIDER_COOLDOWN_ENABLED`, désactivé par défaut) — une entrée au niveau du fournisseur dans `open-sse/services/providerCooldownTracker.ts` ne compte comme refroidissement qu'après des échecs `providerFailureThreshold` dans `providerFailureWindowMs`, puis se refroidit pour `providerCooldownMs`. Ils sont NOT les seuils du disjoncteur sous tension — ne les ajustent pas en attendant le comportement du disjoncteur. Chaque valeur par défaut peut être remplacée via les variables d'environnement `OMNIROUTE_PROVIDER_BREAKER_*` et `OMNIROUTE_CIRCUIT_BREAKER_*` ; la table de référence précise à l'exécution réside dans `docs/architecture/RESILIENCE_GUIDE.md`.

Seuls les états de défaillance au niveau du fournisseur doivent déclencher le disjoncteur du fournisseur :

```ts
(408, 500, 502, 503, 504);
```

Ne déclenchez pas le disjoncteur du fournisseur global pour les erreurs account/key/model normales comme la plupart des cas `401`, `403` ou `429`. Ceux-ci appartiennent généralement au temps de recharge de la connexion ou au verrouillage du modèle. Un fournisseur de clé API générique `403` doit être récupérable à moins qu'il ne soit classé comme une erreur provider/account de terminal.

Le disjoncteur utilise une récupération paresseuse, pas une minuterie en arrière-plan. Lorsque `OPEN` expire, des lectures telles que `getStatus()`, `canExecute()` et `getRetryAfterMs()` actualisent l'état en `HALF_OPEN`, de sorte que les tableaux de bord et les générateurs de candidats combo n'excluent pas pour toujours un fournisseur expiré.

### Temps de recharge de connexion

**Portée** : un fournisseur connection/account/key.

**But** : ignore temporairement un mauvais key/account tout en permettant aux autres connexions du même fournisseur de continuer à répondre aux demandes.

**Mise en œuvre** :

- chemin Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Compte selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Calcul du temps de recharge : `open-sse/services/accountFallback.ts::checkFallbackError()`
- Paramètres : `src/lib/resilience/settings.ts`

Champs importants sur les connexions du fournisseur :

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Lors de la sélection du compte, une connexion est ignorée lorsque :

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Les temps de recharge sont également paresseux : lorsque `rateLimitedUntil` est passé, la connexion redevient éligible. En cas d'utilisation réussie, `clearAccountError()` efface `testStatus`, `rateLimitedUntil`, les champs d'erreur et `backoffLevel`.

Comportement par défaut du temps de recharge de la connexion :

- Temps de recharge de base OAuth : `5s`.
- Temps de recharge de la base de la clé API : `3s`.
- La clé API `429` devrait préférer les conseils de nouvelle tentative en amont (`Retry-After`, en-têtes de réinitialisation ou texte de réinitialisation analysable) lorsqu'ils sont disponibles.
- Les échecs récupérables répétés utilisent un intervalle exponentiel :

```ts
baseCooldownMs * 2 ** failureIndex;
```

La protection anti-tonnerre empêche les pannes simultanées sur la même connexion de prolonger à plusieurs reprises le temps de recharge ou de doubler incrémenter `backoffLevel`.

Les états terminaux ne sont pas des temps de recharge. `banned`, `expired` (qui ne devient terminal qu'après N tentatives limitées via `EXPIRED_RETRY_MAX`) et `credits_exhausted` sont destinés à rester indisponibles jusqu'à ce que credentials/settings change ou qu'un opérateur les réinitialise. N'écrasez pas les états des terminaux par un état de refroidissement transitoire.

### Verrouillage du modèle

**Portée** : fournisseur de connexion + modèle +.

**But** : évitez de désactiver une connexion entière lorsqu'un seul modèle est indisponible ou limité par un quota pour cette connexion.

Exemples :

- Fournisseurs de quotas par modèle renvoyant `429`.
- Les fournisseurs locaux renvoient `404` pour un modèle manquant.
- Échecs d’autorisation mode/model spécifiques au fournisseur, tels que les modes Grok sélectionnés.

Le verrouillage du modèle réside dans `open-sse/services/accountFallback.ts` et permet à la même connexion de continuer à servir d'autres modèles.

### Guide de débogage

- Si toutes les clés d'un fournisseur sont ignorées, inspectez à la fois l'état du disjoncteur du fournisseur et `rateLimitedUntil`/`testStatus` de chaque connexion.
- Si un fournisseur apparaît définitivement exclu après la fenêtre de réinitialisation, vérifiez si le code lit `state` brut au lieu d'utiliser `getStatus()`/`canExecute()`.
- Si une clé de fournisseur échoue mais que d'autres devraient fonctionner, préférez le temps de recharge de la connexion au disjoncteur du fournisseur.
- Si un seul modèle tombe en panne, préférez le verrouillage du modèle au temps de recharge de la connexion.
- Si un état doit s'auto-récupérer, il doit avoir un futur délai d'expiration timestamp/reset et un chemin de lecture qui actualise l'état expiré. Les statuts permanents nécessitent des informations d’identification manuelles ou des modifications de configuration.

---

## Empreinte TLS & Furtivité

La furtivité spécifique au fournisseur (JA3/JA4, CCH, obfuscation) est documentée séparément — voir `docs/security/STEALTH_GUIDE.md` (git ; non compilé dans `/docs`).

---

## Tests de résilience (Phase 8 · Bloc C)

Au-delà des tests unitaires de la logique de résilience, trois tests sollicitent le runtime
dans des conditions réelles de stress/défaillance (tous integration/nightly — aucun ne bloque les PR) :

| Test        | Description                                                                                                                                                                                  | Exécution                                |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Le nœud fake-upstream injecte de la latence/reset/timeout/503 réels ; valide que le disjoncteur s'ouvre/se rétablit et que `checkFallbackError` classifie le 503 comme fallback récupérable. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 flux par `createSSEStream` sous `--expose-gc` ; échoue si le tas dépasse le plafond (protection OOM #3069).                                                                             | `npm run test:heap`                      |
| k6 soak     | Charge soutenue contre `/api/monitoring/health` ; seuils p95/erreur.                                                                                                                         | `k6 run tests/load/k6-soak.js` (nightly) |

Orchestré par `.github/workflows/nightly-resilience.yml` (cron + dispatch). Dans le
`test:integration` par défaut, chaos et heap s'ignorent d'eux-mêmes (sans `RUN_CHAOS_INT`/`--expose-gc`).

---

## Voir aussi

- [Guide d'architecture](./ARCHITECTURE.md) — Architecture système et mécanismes internes
- [Guide utilisateur](../guides/USER_GUIDE.md) — Fournisseurs, combos, intégration CLI
- [Moteur Auto-Combo](../routing/AUTO-COMBO.md) — Scoring à 16 facteurs, packs de modes
