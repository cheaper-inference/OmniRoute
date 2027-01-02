# Account-Ban / Banned-Keyword Detection (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute analyse les réponses d'erreur en amont à la recherche de signaux indiquant un fournisseur** le compte est définitivement mort** (suspendu / désactivé / ToS-banned) et, lorsqu'il correspond, déplace cette connexion dans un** état du terminal `banned`** il n'est donc plus sélectionné pour les demandes. C'est ce que le** Paramètres → Résilience Mots-clés interdits →** la carte de paramètres configure (« Mots-clés supplémentaires qui déclenchent la détection permanente d’interdiction de compte. Les mots-clés intégrés s’appliquent toujours. »).

Cette page documente la liste intégrée, le flux de détection, sa portée, comment ajouter des mots-clés personnalisés en toute sécurité et comment récupérer une connexion signalée. L'état terminal lui-même fait partie du modèle de résilience — voir [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) (« États terminaux »).

**Source de vérité :** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), plus `open-sse/services/errorClassifier.ts` pour la classe de vérification non terminale (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) et pour la branche 403 qui la consomme.

## Mots-clés intégrés

Ces 7 sous-chaînes s'appliquent toujours (insensible à la casse), quelle que soit la liste personnalisée :

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Cette liste évolue à mesure que les fournisseurs modifient la formulation de leur interdiction. La copie faisant autorité est `ACCOUNT_DEACTIVATED_SIGNALS` dans `open-sse/services/accountFallback.ts`; traitez le bloc ci-dessus comme un instantané.

### Ce n'est pas une interdiction : des invites de vérification exploitables par l'opérateur

`verify your account to continue`** était** dans la liste ci-dessus. Ce n'est pas un signal d'interdiction et réside désormais dans `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, qui est classé comme `PROJECT_ROUTE_ERROR` récupérable plutôt que de terminaliser la connexion.

Google Cloud Code / Antigravity le renvoie sous la forme `403 VALIDATION_REQUIRED`. C'est** transitoires et incendies sur des comptes sains et entièrement quotaés** — mesuré sur un déploiement en direct (2026-09-25, `proxy_logs`) : une connexion Antigravity a renvoyé 33 de ces 403 en 10 minutes et est restée `active`, tandis qu'une connexion frère détenant 100 % de son quota sur les 17 fenêtres a été définitivement bannie par un** célibataire** un. La seule différence était quelle tentative avait été servie.

La distinction est importante car une correspondance de terminal est `permanent: true` (temps de recharge d'un an, jamais de récupération automatique), tandis que l'opérateur efface une invite de vérification dans un navigateur. Le fait de conserver la phrase dans la liste d'interdiction a également rendu la branche récupérable du code cloud 403 dans `classifyProviderError` inaccessible pour cette formulation, car `accountDeactivated` est évalué en premier — de sorte que la récupération de route de projet ajoutée pour Gemini Code Assist dans [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) et [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) ne pourrait jamais s'exécuter.

Trois adjacents,** séparé** les tables de signaux ne font _pas_ partie de la détection des mots clés interdits :

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota épuisé (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** non terminal** ; une actualisation du jeton peut récupérer.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** non terminal** ; l'opérateur doit revérifier le compte en amont. Vit à `open-sse/services/errorClassifier.ts` (les deux autres vivent à `accountFallback.ts`). Voir la section ci-dessus.

Remarque : expressions transitoires courantes telles que**`rate limit`** / `429` sont gérés par le chemin rate-limit / connection-cooldown et sont** pas** interdire les signaux.

## Flux de détection

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Le match est un** sous-chaîne insensible à la casse** recherche sur la réponse** corps** (`isAccountDeactivated`, `accountFallback.ts`).
- UN** intégré** le mot-clé ne compte que dans les propres mots du fournisseur. Une page HTML provient d'un proxy ou d'un CDN devant le fournisseur, ce n'est donc pas un verdict. Un mot-clé que l'erreur ne répète qu'entre guillemets (`Unknown value: '...'`) n'en est pas un non plus.** Coutume** les mots-clés n’ont aucune exception.
- La terminalisation permanente `banned` se déclenche sur un corps de signal interdit à n'importe quel statut HTTP** sauf 408, 429 et 5xx** (un statut transitoire qui cite uniquement une phrase d'interdiction n'est pas une interdiction), via `markAccountUnavailable` → `checkFallbackError`. Le plus étroit**`deactivated`** l'étiquette est écrite par le chemin `chatCore.ts` en ligne sur**HTTP 401 / 403** (classé via `classifyProviderError` → `ACCOUNT_DEACTIVATED`) lorsque la connexion n'a pas de clés API de rechange et que le paramètre ci-dessus la désactive. Avec le paramètre désactivé ou en dehors de sa portée, ce chemin écrit `banned` et laisse `isActive` tel quel. Notez que le chemin `markAccountUnavailable()` écrit un statut de terminal _différent_ —**`expired`** — pour le même signal `ACCOUNT_DEACTIVATED` (via `resolveTerminalConnectionStatus`), de sorte que la même interdiction peut apparaître sous la forme `deactivated` ou `expired` selon le chemin qui a traité la réponse. (L'ancien commentaire de code dit "quand un corps 401 contient ces chaînes" — ce qui sous-estime le comportement actuel.)
- Une connexion `banned` est exclue de la sélection partout où les statuts des terminaux sont filtrés (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Portée — quels fournisseurs sont analysés

**Tous les fournisseurs.** La vérification s'exécute dans le pipeline générique de gestion des erreurs et indique que chaque requête en amont ayant échoué passe par —** pas** fermé aux grattoirs OAuth/subscription. L'état terminal résultant est par** connexion** , pas par fournisseur.

Cela dit, les _strings_ intégrées sont orientées vers les fournisseurs subscription/OAuth présentant un réel risque d'interdiction (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Un fournisseur de clé API ne déclenchera le détecteur que si son corps d'erreur contient littéralement l'une des sous-chaînes.

`autoDisableBannedScope` (`all` | `subscription`, `all` par défaut ) contrôle si une correspondance retourne également `isActive=false`. `subscription` signifie sièges de type connexion (abonnements payants et comptes gratuits, y compris les sessions de cookies Web). Il enregistre toujours `testStatus=banned` pour les clés API prépayées mais les laisse dans le pool de routage. La conception durable est un remplacement par fournisseur et par compte ; l'énumération globale est la première coupe.

Avec `autoDisableBannedAccounts` off (valeur par défaut), ou hors du périmètre, un compte refusé conserve `isActive=true`. Il ne reçoit toujours aucun trafic, car le statut `banned` à lui seul l'exclut de la sélection, et le test périodique de santé des informations d'identification l'ignore : une réussite au test d'informations d'identification ne prouve pas que l'amont a levé le refus. Les tâches en arrière-plan qui appellent l'amont par elles-mêmes (synchronisation du modèle, vérification de l'état du modèle, pings et réveils de quota, réinitialisation des crédits, enregistrement quotidien) ignorent également un compte `banned`. Une actualisation du jeton, un test de connexion échoué ou un nouveau temps de recharge ne remplace pas le statut `banned` d'un compte qui est resté activé.

## Mots clés interdits personnalisés

Ajouter ou supprimer des mots-clés dans** Paramètres → Résilience Mots-clés interdits →** (a persisté comme paramètre `customBannedSignals` global via `PATCH /api/settings`). Ils sont** ajouté à** la liste intégrée — ne remplace jamais — et recharge à chaud lors de la sauvegarde (et au démarrage) via `setCustomBannedSignals()`. Chaque mot-clé est limité à 200 caractères ; il n'y a pas de limite de longueur de tableau.

**⚠ Risque de faux positif — choisir des expressions spécifiques.** La détection est une correspondance brute de sous-chaîne sur l'ensemble du corps de la réponse, et une correspondance est** permanent** (temps de recharge d'un an, récupération manuelle). Un mot-clé large peut interdire une connexion parfaitement saine :

- **Mauvais:** `quota`, `limit`, `error`, `denied` — apparaissent dans de nombreuses erreurs transitoires.
- **Bien:** phrases d'interdiction complète, par exemple `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Préférez la phrase la plus longue et sans ambiguïté que le fournisseur renvoie sur une véritable interdiction. En cas de doute, regardez d'abord le `lastError` de la connexion, puis ajoutez le libellé exact.

## Récupérer une connexion signalée

États du terminal `banned` / `deactivated`** jamais de récupération automatique** (ils sont exclus de la coche de récupération proactive — seuls les temps de recharge `unavailable` sont récupérés d'eux-mêmes). Un opérateur doit les effacer explicitement :

1. **Re-tester la connexion** — le tableau de bord** Test** action (`POST /api/providers/{id}/test`); une sonde réussie réinitialise `testStatus` à `active` et efface les champs d'erreur.
2. **Réauthentifier/modifier les informations d'identification** — pour les fournisseurs OAuth, reconnectez-vous ; pour les fournisseurs de clés API, enregistrez une nouvelle clé. Les routes create/import du fournisseur sont définies `isActive = true`. Une actualisation de jeton à elle seule ne supprime pas un compte resté actif.
3. **Réactiver la connexion** — si vous désactivez automatiquement l'ensemble `isActive = false` (portée `all` ou `subscription` pour une connexion OAuth/cookie/session ), réactivez-le après avoir corrigé le compte. Si le compte est resté activé, désactivez-le, puis réactivez-le. Dans tous les cas, le prochain test périodique d'identification peut effacer le statut, sauf sur les comptes Kimi Coding, dont les refus ne sont effacés par aucun test de connexion.

Il n'y a pas de bouton distinct « effacer le drapeau d'interdiction » : la récupération — consiste à re-tester, ré-authentifier ou réactiver, ce qui correspond à la règle générale de l'état du terminal dans [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolation des sondes (test de tous les modèles)

Un **échec provenant d’une sonde** (opérations de test global des modèles /
vérification d’intégrité exécutées dans `runAsProbe`) ne retire jamais une
connexion du pool (#9817) : il est **enregistré à des fins de visibilité**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`), mais ignore
**toute** modification du routage — délais de récupération, état terminal
(`banned` / `deactivated` / `credits_exhausted`), verrouillages par modèle,
disjoncteur du fournisseur, cache de quota de 5 minutes, actualisation du jeton
OAuth et désactivation automatique. Seul un échec sur le chemin d’une requête
réelle entraîne une désactivation. L’erreur enregistrée permet de rendre un
compte signalé visible dans le tableau de bord tout en continuant à traiter du
trafic.

Le point de décision unique est `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), consulté par **chaque** emplacement susceptible
de modifier l’état du routage à la suite d’un échec provenant d’une sonde :

- `markAccountUnavailable` (`auth.ts`) — enregistrement uniquement (`lastError`
  avec le texte brut, `lastErrorType`, `errorCode`, `lastErrorAt` ;
  délibérément **aucun** `backoffLevel`, car cela déclencherait la décroissance
  automatique au moment de la sélection et effacerait l’enregistrement)
- `maybeAutoDisableBannedAccount` — aucune désactivation automatique
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (enregistrement
  uniquement, aucun état terminal `credits_exhausted`), GEO_BLOCKED (aucune
  exclusion de 24 h), MODEL_NOT_FOUND (aucun `lockModel`), basculement par rotation
  de compte pour les erreurs codex 429 (aucun `markCodexScopeRateLimited`, aucune
  persistance de `rate_limited_until`, aucun effacement de l’affinité de session),
  `persistCodexQuotaState` (aucune écriture de l’état du quota, aucune invalidation
  du cache), `recordKeyHealthStatus` (mécanisme de rotation fondé sur l’état des
  clés inchangé)
- Actualisation OAuth — tant l’actualisation proactive dans la base de l’exécuteur
  (`base.ts` `execute()`, sans consommer la rotation du jeton d’actualisation) que
  le chemin réactif 401/403 dans `chatCore` (aucune désactivation `expired`)
- `chat.ts` — le disjoncteur du fournisseur et le cache de quota de 5 minutes
  (`markAccountExhaustedFrom429`) ne sont jamais dégradés

L’erreur enregistrée permet de rendre un compte signalé visible dans le tableau
de bord tout en continuant à traiter du trafic. Remarque : l’enregistrement de la
sonde conserve le texte d’erreur **brut** (non tronqué), contrairement à la
troncature `slice(0,100)` du chemin réel.

Les opérateurs qui utilisent le test global comme outil de maintenance peuvent
rétablir le comportement historique (la sonde compte comme une génération réelle)
de l’une des manières suivantes :

- le paramètre `probeCanDisable` (`POST /api/settings` avec
  `{"probeCanDisable": true}`, ou une modification directe de `key_value` dans la
  base de données), ou
- l’indicateur de fonctionnalité **`PROBE_CAN_DISABLE=true`** (variable
  d’environnement ou substitution dans la base de données ; prioritaire sur le
  paramètre).

Sécurité intégrée : si la consultation de l’indicateur ou des paramètres génère
une exception, l’isolation reste ACTIVÉE.

## Fichiers sources

| Sujet                                                | Fichier                                                                                                       |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tables de signaux + correspondance                   | `open-sse/services/accountFallback.ts`                                                                        |
| Finalisation / persistance                           | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Portée de la désactivation automatique               | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Classification en ligne                              | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Exclusion de la récupération d’un état terminal      | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Chargement à l’exécution des mots-clés personnalisés | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Interface des paramètres                             | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
