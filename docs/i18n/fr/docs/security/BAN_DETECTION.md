# Account-Ban / Banned-Keyword Detection (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute analyse les réponses d’erreur en amont afin d’y détecter des signaux indiquant qu’un
**compte fournisseur est définitivement inutilisable** (suspendu / désactivé / banni pour violation des conditions d’utilisation) et, lorsqu’une
correspondance est trouvée, place cette connexion dans un **état terminal `banned`** afin qu’elle ne soit
plus sélectionnée pour les requêtes. C’est ce que configure la carte de paramètres **Sécurité → Mots-clés de bannissement**
(« Mots-clés supplémentaires déclenchant la détection d’un bannissement permanent du
compte. Les mots-clés intégrés s’appliquent toujours. »).

Cette page documente la liste intégrée, le processus de détection, sa portée, la manière d’ajouter
des mots-clés personnalisés en toute sécurité et de restaurer une connexion signalée. L’état terminal
lui-même fait partie du modèle de résilience — consultez
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) (« États terminaux »).

**Source de référence :** `open-sse/services/accountFallback.ts`
(`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`),
ainsi que `open-sse/services/errorClassifier.ts` pour la classe de vérification non terminale
(`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) et pour
la branche 403 qui l’utilise.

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
  → isAccountDeactivated(body): getMergedBannedSignals().some(sig => body.includes(sig))   [substring match]
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- Le match est un** sous-chaîne insensible à la casse** recherche sur la réponse** corps** (`isAccountDeactivated`, `accountFallback.ts`).
- La terminalisation permanente `banned` se déclenche sur un corps de signal interdit à n'importe quel statut HTTP** sauf 408, 429 et 5xx** (un statut transitoire qui cite uniquement une phrase d'interdiction n'est pas une interdiction), via `markAccountUnavailable` → `checkFallbackError`. Le plus étroit**`deactivated`** l'étiquette (`isActive=false` lorsque la connexion n'a pas de clés API de rechange) est écrite par le chemin `chatCore.ts` en ligne sur**HTTP 401/403** (classé via `classifyProviderError` → `ACCOUNT_DEACTIVATED`). Notez que le chemin `markAccountUnavailable()` écrit un statut de terminal _différent_ —**`expired`** — pour le même signal `ACCOUNT_DEACTIVATED` (via `resolveTerminalConnectionStatus`), de sorte que la même interdiction peut apparaître sous la forme `deactivated` ou `expired` selon le chemin qui a traité la réponse. (L'ancien commentaire de code dit "quand un corps 401 contient ces chaînes" — qui sous-estime le comportement actuel.)
- Une connexion `banned` est exclue de la sélection partout où les statuts des terminaux sont filtrés (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Périmètre — quels fournisseurs sont analysés

**Tous les fournisseurs.** La vérification s’exécute dans le pipeline générique de
gestion des erreurs par lequel transite chaque requête en amont ayant échoué — elle
n’est **pas** limitée aux scrapers OAuth/d’abonnement. L’état terminal qui en résulte
s’applique à chaque **connexion**, et non à chaque fournisseur.

Cela dit, les _chaînes_ intégrées sont orientées vers les fournisseurs
d’abonnement/OAuth présentant un risque réel de bannissement (ChatGPT Web Codex,
Claude Web, Codex, Muse Spark, Antigravity). Un fournisseur utilisant une clé API
ne déclenchera le détecteur que si le corps de son erreur contient littéralement
l’une des sous-chaînes.

`autoDisableBannedScope` (`all` | `subscription`, valeur par défaut `all`) détermine
si une correspondance définit également `isActive=false`. `subscription` désigne
les accès de type connexion (abonnements payants et comptes gratuits, y compris
les sessions utilisant des cookies Web). Le système enregistre toujours
`testStatus=banned` pour les clés API prépayées, mais les laisse dans le pool de
routage. La conception pérenne prévoit une substitution par fournisseur et par
compte ; l’énumération globale constitue la première version.

## Mots-clés de bannissement personnalisés

Ajoutez ou supprimez des mots-clés dans **Sécurité → Mots-clés de bannissement**
(enregistrés dans le paramètre global `customBannedSignals` via
`PATCH /api/settings`). Ils sont **ajoutés à** la liste intégrée — ils ne la
remplacent jamais — et sont rechargés à chaud lors de l’enregistrement (ainsi
qu’au démarrage) via `setCustomBannedSignals()`. Chaque mot-clé est limité à
200 caractères ; la longueur du tableau n’est pas limitée.

**⚠ Risque de faux positifs — choisissez des phrases précises.** La détection
repose sur une correspondance brute de sous-chaîne dans l’intégralité du corps de
la réponse, et une correspondance est **permanente** (délai de récupération d’un
an, rétablissement manuel). Un mot-clé trop général peut bannir une connexion
parfaitement saine :

- **Mauvais :** `quota`, `limit`, `error`, `denied` — apparaissent dans de nombreuses erreurs transitoires.
- **Bon :** des phrases complètes de bannissement, par ex. `your account has been suspended for`,
  `account permanently banned`, `violation of our terms`.

Privilégiez la phrase non ambiguë la plus longue renvoyée par le fournisseur lors
d’un bannissement réel. En cas de doute, observez d’abord le champ `lastError` de
la connexion, puis ajoutez la formulation exacte.

## Rétablissement d’une connexion signalée

Les états terminaux `banned` / `deactivated` ne sont **jamais rétablis
automatiquement** (ils sont exclus du cycle de récupération proactive — seuls les
délais de récupération `unavailable` se résolvent d’eux-mêmes). Un opérateur doit
les effacer explicitement :

1. **Tester à nouveau la connexion** — l’action **Tester** du tableau de bord
   (`POST /api/providers/{id}/test`) ; une sonde réussie réinitialise `testStatus`
   sur `active` et efface les champs d’erreur.
2. **Se réauthentifier / modifier les identifiants** — pour les fournisseurs OAuth,
   relancez le flux de connexion / d’actualisation ; les routes de création/importation
   de fournisseur définissent `isActive = true`.
3. **Réactiver la connexion** — si la désactivation automatique a défini
   `isActive = false` (périmètre `all`, ou `subscription` pour une connexion
   OAuth/cookie/session), réactivez-la après avoir corrigé le compte.

Il n’existe aucun bouton distinct « effacer l’indicateur de bannissement » — le
rétablissement passe par un nouveau test, une nouvelle authentification ou une
réactivation, conformément à la règle générale relative aux états terminaux dans
[RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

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
