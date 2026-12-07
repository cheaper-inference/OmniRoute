# Radar Free-Model Catalog (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Source de vérité :** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Périmètre des éléments probants du service hébergé :** les règles côté serveur décrites ici ont été vérifiées le
> 2026-09-01 sur le serveur Radar intentionnellement privé, à la révision exacte
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Cette implémentation n’est pas distribuée dans
> ce dépôt OSS ; la disponibilité du service hébergé reste un état opérationnel distinct.

Radar est un **module complémentaire facultatif** qui superpose un catalogue signé et fraîchement élaboré de modèles gratuits sur la base de référence de la version (`FREE_MODEL_BUDGETS` dans
`open-sse/config/freeModelCatalog.data.ts`). Il existe parce que le paysage des offres gratuites évolue
plus rapidement que le rythme des versions : les fournisseurs ajoutent, réduisent ou suppriment leurs quotas gratuits entre les
versions, et le catalogue de référence ne peut être actualisé qu’à la publication d’une nouvelle version.

Le catalogue de la version est disponible sans attribuer d’étoile sur GitHub. Radar actualise les limites et
l’état au moment de la lecture et peut ajouter les modèles nouvellement découverts entre deux versions. Les opérateurs
peuvent masquer et restaurer des modèles localement. Consultez [Règles de fusion de la superposition au moment de la lecture](#read-time-overlay-merge-rules).

---

## État de livraison

| Domaine             | Comportement client                                                                                                                                                                                 |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catalogue signé     | `RADAR_ENABLED` expose Radar. L’activation volontaire démarre les téléchargements côté serveur avec vérification Ed25519, mise en cache locale et remplacements de modèles au moment de la lecture. |
| Liens de parrainage | Un flux signé séparément fournit des liens fixes et des campagnes selon son propre calendrier d’actualisation.                                                                                      |
| Promotions          | Un flux signé fournit la page Promotions. Les cartes affichent le montant, les conditions, les dates et l’état de vérification.                                                                     |
| Renseignements      | Un flux signé distinct fournit les classements, l’actualisation du catalogue et les mouvements du catalogue. La page Radar renvoie vers Intel lorsqu’un cache est disponible.                       |
| CLI                 | Les commandes `omniroute radar status` et `omniroute radar sync` utilisent l’API locale.                                                                                                            |

---

## Lecteur d’annonces publiques

Le lecteur d’annonces générique est indépendant de l’indicateur de fonctionnalité Radar. La page
d’accueil du tableau de bord et la vue du journal des modifications récupèrent le fichier public
`news.json` du dépôt via une simple requête `GET` vers
`NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Elles n’envoient aucun paramètre Radar,
aucune invite, aucune configuration de fournisseur, aucun enregistrement d’utilisation ni état de
masquage local.

`news.json` utilise le schéma v2 fermé implémenté par `parseNewsPayload()` :

- `schemaVersion: 2` et une collection `items[]` limitée ;
- des valeurs `id` d’annonce stables et uniques ;
- des champs explicites `active` et `publishedAt` au format ISO ;
- un texte anglais obligatoire, avec un texte localisé facultatif ;
- des liens HTTPS facultatifs sans identifiants et une icône figurant sur la liste blanche ;
- une sélection des annonces actives de la plus récente à la plus ancienne, un retour de langue vers
  l’anglais et un masquage local par ID.

L’analyseur accepte temporairement l’ancienne structure singulière `{ active, title, message, ... }`
afin que les anciens forks puissent migrer sans vue du journal des modifications défaillante.
Les flux invalides sont inertes. L’entrée de lancement de Radar est livrée avec `active: false` ;
la passer à `true` constitue une action de mise en production distincte, effectuée après la fusion
et le déploiement, et ne modifie ni `RADAR_ENABLED` ni l’activation indépendante de la
synchronisation du flux.

### Gravité et expiration (v3, opt-in)

Lorsque l’indicateur de fonctionnalité `ANNOUNCEMENT_SEVERITY_ENABLED` est activé (désactivé par
défaut), le lecteur comprend également une représentation v3 du même canal, publiée à
`public/announcements/v3.json` (`NEWS_V3_JSON_URL` dans `src/shared/utils/releaseNotes.ts`).
Lorsque l’indicateur est désactivé, le tableau de bord lit uniquement `news.json`, exactement comme
ci-dessus, et ne demande jamais le fichier v3.

`parseSeverityNewsPayload()` valide le schéma v3 fermé :

- `schemaVersion: 3`, les mêmes champs d’élément que pour v2, ainsi qu’une `severity` obligatoire
  parmi `info`, `warning` ou `critical` et un `expiresAt` facultatif (date-heure ISO, postérieure à
  `publishedAt`) ;
- une entrée `critical` doit comporter `expiresAt` ; il n’existe aucune fenêtre modale bloquante,
  une entrée critique est une bannière mise en évidence qui peut être masquée ;
- les mêmes limites que pour v2 : identifiants uniques, liens HTTPS sans identifiants, icône
  figurant sur la liste blanche et texte anglais obligatoire.

Règles de lecture (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`) :

- la requête v3 est une requête `GET` sans identifiants, avec une limite de taille de 64 KiB et une
  limite de temps de 5 s ;
- un flux v3 valide fait autorité, y compris lorsqu’il est vide : ainsi, une rétractation publiée
  dans v3 ne fait pas réapparaître une entrée v2 ; un fichier v3 indisponible, trop volumineux ou
  invalide entraîne un retour à `news.json` ;
- v2 et l’ancienne structure singulière conservent leur comportement et sont lues comme `info` ;
- une entrée est visible tant que `publishedAt <= now < expiresAt` ; le tableau de bord réévalue la
  situation au prochain instant de publication ou d’expiration (`nextNewsTransitionMs()`), de sorte
  qu’une annonce limitée dans le temps disparaît d’une page ouverte sans rechargement ni nouvelle
  requête ;
- la page d’accueil affiche une annonce, classée par gravité puis par date, en ignorant les
  identifiants masqués (le masquage reste associé à chaque identifiant) ; l’onglet des actualités du
  journal des modifications conserve l’ordre chronologique et indique la gravité de chaque entrée.

Le fichier v3 doit conserver les mêmes identifiants et le même état d’activation que `news.json` (les
entrées Radar restent `active: false`) ; `tests/unit/news-feed-contract.test.ts` l’impose.

---

<a id="flag-radar_enabled-default-off"></a>

## Indicateur : `RADAR_ENABLED` (écrans activés par défaut ; synchronisation sur activation explicite)

L’indicateur de fonctionnalité `RADAR_ENABLED` affiche les écrans Radar par défaut
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, catégorie `policies`,
`defaultValue: "true"`). Les téléchargements de flux nécessitent un consentement distinct.

**Lorsque l’indicateur est explicitement désactivé :**

- Les lectures et écritures de l’API Radar renvoient `404` avant l’authentification, y compris
  les points de terminaison d’état du modèle local.
- Le catalogue Radar, les combos, les offres et les pages Intel rendent `notFound()`.
  La configuration guidée affiche un message indiquant que l’indicateur est désactivé lorsqu’elle tente de charger un fournisseur.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) renvoie la référence de base inchangée —
  même nombre d’entrées, mêmes valeurs, chaque entrée étant marquée `origin: "baseline"` — et ne
  lit jamais le cache du flux.
- Chaque module de synchronisation renvoie `{ status: "disabled" }` avant de contacter le service de flux.

---

## La synchronisation des données est une activation DISTINCTE — l’engagement de confidentialité

L’activation de la synchronisation est stockée dans `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migration `136_radar_cache_settings.sql`). `syncRadar()` vérifie l’indicateur et le consentement avant de contacter le service de flux :

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Avant l’activation, le planificateur reste inactif, le catalogue fournit la base de référence de la version publiée,
et les lecteurs de flux ne transmettent ni les données ni les métadonnées mises en cache.

Lorsque l’indicateur et l’activation sont actifs, la synchronisation côté serveur télécharge les flux Radar publiés
via HTTPS. La requête du catalogue utilise `x-omniroute-radar-schema: 2`. Les auto-hébergeurs peuvent publier un
artefact v1 signé séparément pour les clients qui omettent l’en-tête de schéma.

Le service de flux voit l’adresse IP source. Si vous autorisez le [déverrouillage par étoile](#star-unlock),
OmniRoute envoie le jeton GitHub à Radar uniquement pour vérifier l’étoile. Il envoie le pass stocké, qui contient
votre identifiant utilisateur GitHub et votre identifiant de connexion, avec chaque synchronisation du catalogue,
des promotions, des offres ou d’Intel. Les requêtes d’état et de parrainage ne contiennent aucun pass.

La synchronisation Radar n’envoie jamais d’invites, de réponses, de conversations, d’identifiants de fournisseur,
de trafic de modèle, de disponibilité, de latence ni de configuration locale des fournisseurs. OmniRoute vérifie
chaque réponse de flux avant de mettre en cache sa charge utile. Consultez le [modèle de sécurité](#security-model).

Le planificateur vérifie le catalogue, les offres héritées et Intel environ une fois par jour. Pour ces flux, une
version correspondante peut renouveler `fetchedAt` sans remplacer la charge utile mise en cache. Les parrainages et
les promotions ont des fenêtres de fraîcheur de six heures. Les parrainages peuvent également être actualisés lors
de la lecture. La désactivation de la synchronisation efface les caches de flux signés, le pass étoile et le jeton
GitHub. Les remplacements de modèles locaux sont conservés.

---

## Règles d’accès et de sécurité affichées avant l’activation

Le tableau de bord inactif affiche les règles d’accès et de confidentialité de la
synchronisation avant le bouton d’activation. Consultez [Déverrouillage par étoile](#star-unlock) pour connaître les règles d’accès du serveur de flux.
Les promotions comportant une date de fin expirent à l’heure indiquée dans le flux.

---

## Activation de bout en bout et configuration guidée

1. Ouvrez `/dashboard/radar` et sélectionnez **Maintenir le catalogue à jour**, ou acceptez
   les mises à jour en direct sur `/dashboard/free-tiers`. Les deux actions enregistrent votre consentement avec
   `POST /api/radar/settings` et `{ optIn: true }`.
2. Laissez la page synchroniser le catalogue ou sélectionnez **Synchroniser maintenant**, puis confirmez
   la version affichée et l’heure de récupération. Un `GET /api/radar/status` authentifié affiche l’acceptation
   et l’état du cache pour chaque flux. `POST /api/radar/sync-all` peut actualiser tous les flux.
3. Ouvrez `/dashboard/radar/setup?provider=<provider>` et suivez le guide de configuration du fournisseur. Enregistrez votre connexion via le tableau de bord des fournisseurs, revenez à Radar, puis sélectionnez **Tester la connexion**.
4. Ouvrez `/dashboard/radar/combos` une fois que des connexions de fournisseurs compatibles sont actives.
   Examinez la famille suggérée et créez une combinaison.
5. Rechargez Radar et la page de configuration pour confirmer que l’acceptation, le catalogue mis en cache et
   la connexion au fournisseur sont conservés.

## Lien vers le panneau d’administration privé

`RADAR_ADMIN_URL` ajoute facultativement **Administration Radar ↗** immédiatement après l’élément Radar visible par l’utilisateur dans la section de la barre latérale Coûts. Il n’a délibérément aucune valeur par défaut : lorsque la variable n’est pas définie ou n’est pas valide, la barre latérale statique, la palette de commandes et l’écran de personnalisation de la barre latérale ne contiennent aucun élément d’administration ni aucune URL privée.

La valeur est résolue côté serveur et transmise via la réponse `GET /api/settings` authentifiée par la gestion uniquement à une session de tableau de bord authentifiée, ou au propriétaire de confiance via loopback lors d’une initialisation locale sans connexion. Les authentifications CLI, de service interne et par clé API avec portée de gestion ne la reçoivent pas. Le navigateur valide à nouveau la réponse avant de matérialiser le lien externe, qui s’ouvre avec `noopener noreferrer`.

Utilisez une URL de tunnel HTTPS ou de tailnet sans identifiants. Le HTTP simple n’est accepté que pour une redirection SSH via loopback telle que `http://127.0.0.1:9351` ; les autres schémas, les identifiants intégrés, les URL mal formées et les destinations HTTP distantes échouent de manière sécurisée et la navigation reste inactive.

---

## Modèle de sécurité

### Signature Ed25519 sur des octets exacts

La charge utile du flux est signée avec Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) vérifie la signature sur le** octets de réponse exacte** reçue par fil — la charge utile n'est jamais resérialisée avant vérification, donc un réencodage octet par octet ne peut pas invalider ou contourner silencieusement la vérification de signature. L'échec de la vérification (`invalid_signature`) abandonne la synchronisation avant que la charge utile ne soit analysée ou mise en cache.

### Rotation + de la clé publique épinglée

Les clés publiques de vérification sont épinglées dans `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). La clé qui signe aujourd'hui vient en premier, et une clé de réserve hors ligne est déjà épinglée après elle, donc une rotation n'attend pas la version du client. Un flux vérifie quand une clé épinglée accepte sa signature. Lors de la rotation, la nouvelle clé de signature se déplace vers l'avant et l'ancienne reste jusqu'à ce que chaque flux mis en cache soit re-signé. `RADAR_FEED_PUBKEY` remplace l'ensemble du tableau, donc un fork n'hérite pas de la clé de réserve.

### Remplacements d'environnement compatibles avec Fork

Deux variables d'environnement permettent aux forks et aux auto-hébergeurs de pointer le client vers leur propre flux au lieu du service OmniRoute par défaut. — voir [Comment auto-héberger un flux](#how-to-self-host-a-feed) ci-dessous :

| Var                 | But                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `RADAR_FEED_URL`    | Remplace la base de flux URL (par défaut `https://radar.omniroute.online`).                                        |
| `RADAR_FEED_PUBKEY` | Remplace la clé publique épinglée (base64-DER SPKI ou PEM), en remplaçant le tableau intégré par cette clé unique. |

### Version étage

`syncRadar()` compare le `version` signé d'un catalogue téléchargé avec la version mise en cache. `compareVersions()` lit `YYYY.MM.DD.n` un composant numérique à la fois. Une version supérieure remplace le cache. Une version antérieure ou égale renvoie `{ status: "stale" }` et la charge utile mise en cache reste. Cela empêche un point de terminaison de flux compromis ou mal configuré de restaurer un client vers une charge utile plus ancienne. Une version égale servie avec le même niveau renouvelle toujours `fetchedAt`.

Deux cas de compatibilité remplacent le cache au niveau ou en dessous du sol :

- Un catalogue servi en tant que `community` remplace un catalogue `live` en cache, même lorsque sa version est plus ancienne.
- Un catalogue de schéma v2 remplace un catalogue de schéma v1 mis en cache par la même version et le même niveau servi.

### Deux dates, et pourquoi les deux sont conservées

Un flux mis en cache comporte deux dates distinctes, et les confondre est tout l’intérêt de conserver les deux :

| Champ         | Vient de                        | Réponses                                                           |
| ------------- | ------------------------------- | ------------------------------------------------------------------ |
| `generatedAt` | le corps du flux signé          | quel âge a le** données** est                                      |
| `fetchedAt`   | l'horloge de cette installation | quand cette installation a confirmé pour la dernière fois le cache |

Un flux récupéré il y a quelques minutes peut contenir des chiffres vieux de plusieurs semaines, donc `fetchedAt` ne peut pas à lui seul dire à un opérateur si la superposition est plus récente que la ligne de base sur laquelle elle repose. Les deux sont conservés dans `radar_feed_cache`, renvoyés par `getRadarCatalog().meta` et signalés séparément par `GET /api/radar/status`. Une ligne mise en cache avant l'existence de la colonne `generated_at` (migration 163) est relue car `null` — inconnu reste inconnu plutôt que d'emprunter l'heure de récupération. `radar_referrals_cache` a conservé son propre `generated_at` depuis la migration 142.

La version ci-dessus compare `version`, pas aucune des deux dates.

Le tableau de bord affiche `Last fetched`. Les offres et les caches Intel stockent uniquement `fetchedAt`, donc leurs entrées dans `GET /api/radar/status` omettent `generatedAt`.

### Validation du schéma

Les octets téléchargés sont analysés et validés par rapport à `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, un schéma Zod )** après** vérification de signature. Une incompatibilité de schéma renvoie `{ status: "invalid_schema" }` et le cache reste intact. La charge utile mise en cache est à nouveau validée de manière défensive à chaque lecture (`getRadarCatalog()`) — une ligne de cache corrompue ou modifiée manuellement retombe à la ligne de base plutôt que d'être servie.

### Capuchon de taille de réponse (10 MB)

`syncRadar()` applique un** 10 bouchons durs MB** sur le corps de réponse du flux — le flux signé est un document JSON à l'échelle de la Ko, donc tout ce qui dépasse cela indique un `RADAR_FEED_URL` mal configuré ou hostile (ou un déchet de service en amont), et non un catalogue légitime. L'application est à deux niveaux :

1. Une vérification en amont `Content-Length` ignore entièrement la lecture du corps lorsque l'en-tête déclare déjà une valeur sur le plafond.
2. Une vérification totale lors de la lecture du corps applique le plafond même lorsque `Content-Length` est absent ou sous-estime la taille réelle — l'en-tête n'est jamais fiable en lui-même. La concaténation des morceaux accumulés préserve les octets exacts nécessaires à la vérification ultérieure de la signature Ed25519.

Le dépassement du plafond renvoie `{ status: "too_large" }` et laisse le cache intact, en suivant le même modèle non destructif que tout autre échec de synchronisation (`invalid_signature`, `invalid_schema`, `stale`).

---

## Contrat d'hébergement et de flux

L'hébergeur officiel de Radar est un site statique. Il publie les fichiers JSON signés et ne prend aucune décision par demande concernant leur contenu. OmniRoute vérifie la signature Ed25519 sur les octets de réponse exacts avant d'analyser ou de mettre en cache un flux. Voir [Modèle de sécurité](#security-model).

Un hébergeur de flux répond à ces demandes. Seul le catalogue est requis.

| Demande                     | Ce que lit OmniRoute                                                               |
| --------------------------- | ---------------------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | Le catalogue de modèles libres signé.                                              |
| `GET /v1/referrals/latest`  | Le flux de liens de parrainage signés.                                             |
| `GET /v1/promotions/latest` | Le flux de promotions signées.                                                     |
| `GET /v1/offers/latest`     | Le flux d’offres héritées signées.                                                 |
| `GET /v1/intel/latest`      | Le flux Intel signé.                                                               |
| `GET /health`               | Le statut de la porte des étoiles dans `starGate`. Cette réponse n'est pas signée. |

Le contrat utilise trois en-têtes.

| En-tête                      | Direction            | Contracter                                                                                |
| ---------------------------- | -------------------- | ----------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Réponse              | Signature Base64 Ed25519 des octets de corps exacts, sur chaque flux signé.               |
| `x-omniroute-feed-tier`      | Réponse              | Etiquette de compatibilité. Voir [Niveaux](#tiers-community-and-live).                    |
| `x-omniroute-radar-schema`   | Demande de catalogue | OmniRoute envoie `2`. L'hôte officiel sert le même fichier de schéma v2 avec ou sans lui. |

### Versions et cadence de publication

L'éditeur officiel dérive le catalogue `version` à partir de la minute de publication UTC. Le format est `YYYY.MM.DD.n`, où `n` vaut 100 plus les minutes écoulées depuis minuit UTC. Une minute plus tardive donne une version supérieure, de sorte que chaque publication passe le [niveau de version](#version-floor) même lorsque les données du catalogue n'ont pas changé. L'hébergeur officiel publie au moins une fois par jour.

Après l'inscription, OmniRoute vérifie l'âge de ses caches toutes les heures. Il télécharge à nouveau le catalogue, les offres existantes et Intel après 24 heures. Les références et les promotions ont une fenêtre de six heures.

### Champs de catalogue additifs

`totals.rowSum`, `totals.socialGatedTokensPerMonth` et `priceReference` sont des ajouts facultatifs au catalogue. Si l'un d'entre eux échoue à la validation, le client le considère comme absent et accepte quand même le flux. `priceReference` est un objet avec deux nombres positifs, `yearlyUsd` et `lifetimeUsd`, et une date `checkedAt` au format `YYYY-MM-DD`.

### Rangées avec portes

L'éditeur officiel donne une ligne de catalogue qui répertorie `gates` un `budget.kind` de `rate_only`, qui ne comporte aucune allocation mensuelle. Lorsque le quota bloqué est connu, la ligne le porte séparément dans `gatedTokensPerMonth`, avec un `gatedPoolId` facultatif. OmniRoute utilise ce montant uniquement lorsque la ligne a une porte autre que `new-accounts-only`.

---

## Niveaux : `community` et `live`

L'hôte statique publie un fichier signé par flux. Chaque client pouvant récupérer un flux reçoit le même contenu. Le niveau est une étiquette de compatibilité. L'hébergeur envoie `community` avec le catalogue et les références, et `live` avec les promotions, les offres héritées et Intel. Le schéma du catalogue accepte toujours les deux valeurs.

Lorsque l'application des étoiles est active, une demande adressée à un flux étoilé nécessite un laissez-passer valide. Si le service rejette la demande faute de laissez-passer valide, la synchronisation peut renvoyer `star_required` et conserver le cache existant.

### Comment OmniRoute lit le niveau servi

Le niveau servi provient de l'en-tête de réponse `x-omniroute-feed-tier`. Sur l'hôte officiel, le corps du catalogue signé indique `live` et l'en-tête indique `community`. OmniRoute fait confiance à l'en-tête.

Pour le catalogue et les référencements, `parseServedTierHeader()` accepte `community` ou `live`. Si l'en-tête est manquant ou invalide, le lecteur de catalogue utilise le champ `tier` du corps signé et le lecteur de références utilise `community`. OmniRoute met en cache la valeur résolue et l'affiche dans le tableau de bord.

Les promotions nécessitent `live` dans l'en-tête et renvoient `wrong_tier` pour toute autre valeur. Les offres héritées et Intel ne lisent pas l'en-tête. Ils stockent `live` une fois qu'ils acceptent le flux signé.

---

## Déverrouillage avec une étoile

Le flux `GET /health` indique `starGate` avec `mode` (`off` ou `enforce`) et
`enforceAfter` (un horodatage ou `null`). La passerelle est actuellement
désactivée (`off`). L'accès ne change que lorsque le serveur de flux définit
`mode` sur `enforce` et que l'horodatage `enforceAfter`, le cas échéant, est
atteint. Lorsque `enforceAfter` est défini sur `null`, l'application de la
restriction commence immédiatement.

Une fois la restriction appliquée, les mises à jour du catalogue en direct, les
promotions, les offres et Intel nécessitent une étoile sur le
[dépôt GitHub OmniRoute](https://github.com/cheaper-inference/OmniRoute).
Les pages publiques, les totaux et la méthodologie du catalogue, les parrainages
et l'état de santé du flux sont accessibles sans étoile. Le catalogue des
versions reste également disponible. Le routage, `/v1/models` et `auto` utilisent
le catalogue des versions.

### Autoriser et vérifier

1. Sélectionnez **Déverrouiller avec GitHub** sur le tableau de bord Radar ou
   Free Tiers lorsque la carte de déverrouillage apparaît. Dans un terminal,
   exécutez `omniroute radar star`.
2. Saisissez le code affiché sur
   [github.com/login/device](https://github.com/login/device), puis autorisez
   l'appareil. Le flux d'appareil GitHub ne demande aucune portée OAuth.
3. OmniRoute envoie le jeton au serveur de flux Radar. Radar vérifie votre étoile
   et renvoie un laissez-passer signé. Le tableau de bord réessaie la
   synchronisation lorsque la vérification réussit et que la synchronisation est
   activée. Si Radar ne trouve pas l'étoile, ajoutez une étoile au dépôt, puis
   sélectionnez **Vérifier à nouveau**, ou utilisez `--recheck` pour réutiliser
   le jeton enregistré.

OmniRoute appelle `POST https://github.com/login/device/code` pour demander le
code et `POST https://github.com/login/oauth/access_token` pour interroger le
jeton. Radar effectue la vérification de l'étoile du dépôt sur son serveur de
flux. Pendant la synchronisation, OmniRoute tente de renouveler un laissez-passer
à l'approche de son expiration ou après que le flux a signalé son expiration.

### Stockage et suppression

OmniRoute stocke le laissez-passer, le jeton GitHub, l'identifiant de connexion
et l'expiration du laissez-passer dans la table SQLite locale
`radar_settings`. Il chiffre le laissez-passer et le jeton au repos lorsque
`STORAGE_ENCRYPTION_KEY` est configurée. Sans cette clé, il les stocke en texte
clair. Le serveur de flux ne conserve ni le jeton ni le laissez-passer.

Pour supprimer l'autorisation, exécutez `omniroute radar star --forget`, ou
envoyez une requête authentifiée `DELETE /api/radar/star` au tableau de bord.
Les deux opérations effacent le laissez-passer et le jeton enregistrés, ainsi
que l'identifiant de connexion et l'expiration du laissez-passer. La désactivation
de la synchronisation Radar les efface également.

### Options de l'interface en ligne de commande

| Option      | Comportement                                                                  |
| ----------- | ----------------------------------------------------------------------------- |
| `--status`  | Afficher l'état actuel du déverrouillage.                                     |
| `--forget`  | Effacer l'autorisation locale.                                                |
| `--recheck` | Vérifier à nouveau l'étoile avec le jeton enregistré.                         |
| `--json`    | Écrire le résultat au format JSON. Envoyer l'invite de l'appareil sur stderr. |

Utilisez l'une des options `--status`, `--forget` ou `--recheck` par invocation.
`--json` peut être combinée avec n'importe laquelle d'entre elles.

### Routes du tableau de bord local

Ces routes nécessitent une authentification et un indicateur `RADAR_ENABLED`
activé.

| Méthode  | Route                     | Comportement                                                           |
| -------- | ------------------------- | ---------------------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Démarrer l'autorisation de l'appareil et renvoyer le code utilisateur. |
| `POST`   | `/api/radar/star/poll`    | Interroger l'autorisation et vérifier l'étoile.                        |
| `POST`   | `/api/radar/star/recheck` | Vérifier l'étoile à l'aide du jeton enregistré.                        |
| `DELETE` | `/api/radar/star`         | Effacer l'autorisation enregistrée.                                    |

---

## Règles de fusion du remplacement au moment de la lecture

`applyFeed()` (`src/lib/radar/applyFeed.ts`) fusionne le flux mis en cache **par-dessus** la
référence statique **au moment de la lecture**, dans `getRadarCatalog()`. Le tableau de référence
(`FREE_MODEL_BUDGETS`) n'est jamais modifié — un `MergedEntry[]` est calculé à chaque appel.

Quatre règles, par ordre de priorité :

1. **Le flux n'écrase jamais un remplacement local.** Champ par champ : si l'opérateur a
   personnalisé un champ d'une entrée (map `localOverrides`, indexée par `provider:modelId`),
   la valeur du flux pour ce champ précis est ignorée — la valeur de l'opérateur est prioritaire.
2. **`enabled: false` désactive l'entrée, avec sa provenance.** Une entrée du flux qui désactive
   une entrée définit `enabled: false` et `disabledBy: "radar"` dans le résultat fusionné, afin
   que l'interface puisse expliquer _pourquoi_ une entrée est passée de disponible à désactivée.
3. **Une entrée ajoutée par l'utilisateur et absente du flux est conservée telle quelle.** Les
   entrées qui n'existent que dans la référence (ou qui ont été ajoutées localement) et qui ne
   possèdent aucune entrée correspondante dans le flux sont transmises sans modification.
4. **Une entrée supprimée logiquement n'est jamais recréée.** Si l'opérateur a explicitement
   supprimé une entrée (ensemble `tombstones`), le fait que le flux réintroduise ce
   `provider:modelId` dans une version ultérieure ne la fait pas réapparaître.

Les champs modifiables et les suppressions logiques sont conservés dans
`radar_local_model_state` (migration `153_radar_local_model_state.sql`). L'adaptateur DB public
(`src/lib/db/radar.ts`) convertit ces lignes en map `localOverrides` et en ensemble `tombstones`
utilisés par `applyFeed()` ; en production, `getRadarCatalog()` charge cet état une fois les
contrôles du flag, du cache et du schéma passés. Seuls `displayName` et `enabled` peuvent être
modifiés par l'opérateur. L'identité du fournisseur/modèle, la provenance du flux, le quota, les
capacités, les conditions d'utilisation et les données de configuration ne peuvent pas être
écrits via cette interface.

Le tableau de bord expose quatre actions locales :

- **Modifier** change le nom d'affichage local et l'état activé.
- **Réinitialiser les modifications locales** efface les deux champs modifiables sans modifier
  une suppression logique.
- **Masquer** crée une suppression logique ; les mises à jour ultérieures du flux ne peuvent
  donc pas recréer la ligne.
- **Restaurer** supprime la suppression logique ; tout remplacement enregistré séparément reste
  appliqué.

Un flux `enabled: false` reste l'exception de sécurité : il est prioritaire sur un
`enabled: true` local obsolète, maintient l'entrée fusionnée désactivée et enregistre
`disabledBy: "radar"`.

Les publications du catalogue utilisent `schemaVersion: 2`. `contextWindow` et chacun des
champs `tools`, `vision` et `thinking` sont indépendamment de type `number | null` /
`boolean | null` : `null` signifie inconnu, tandis que `false` signifie qu'une source officielle
du fournisseur confirmée par D16 indique explicitement que la capacité est absente. Les indicateurs
internes du registre et des spécifications de modèles OmniRoute ne sont jamais promus directement
en tant que faits du flux. Le client accepte toujours les instantanés v1 ; comme l'ancien
générateur utilisait `false` comme valeur fictive d'absence, `false` en v1 est normalisé comme
inconnu, tandis que `true` en v1 reste factuel. Les versions de schéma inconnues échouent de
manière sécurisée et le dernier cache valide reste disponible. Chaque modèle v2 dont le contexte
ou une capacité est non nul doit contenir un `metadataEvidenceUrls[]` HTTPS sans identifiants ;
sinon, la validation du schéma échoue et le cache n'est pas remplacé. Le tableau du catalogue
affiche les trois états sous la forme `✓`, `✕` et `?`.

### Combinaisons guidées et accès MCP

Les valeurs `familyId` confirmées sont conservées par le remplacement au moment de la lecture et
alimentent le module pur `buildRadarComboSuggestions()`
(`src/lib/radar/comboSuggestions.ts`). Une famille est suggérée uniquement lorsque au moins deux
fournisseurs distincts disposent de connexions actives et exposent l'ID de modèle sélectionné
exact. Les modèles désactivés, les fournisseurs inactifs, les ID de modèle manquants, les familles
à membre unique et les correspondances ambiguës par alias/préfixe échouent de manière sécurisée.
Les suggestions utilisent la stratégie `priority` existante, en classant en premier le budget
mensuel récurrent le plus élevé ; l'interface ne les crée que via `POST /api/combos`.

L'interface guidée se trouve à `/dashboard/radar/combos`. Elle lit uniquement les points de
terminaison locaux `GET /api/radar/catalog` et `GET /api/combos/builder/options`. Elle ne
déclenche jamais de synchronisation Radar, ne lit pas les identifiants des fournisseurs et
n'écrit pas directement dans la base de données des combinaisons.

Les clients MCP peuvent lire la même projection locale avec `omniroute_radar_catalog`
(`read:radar`). Les filtres facultatifs `provider`, `familyId` et `enabledOnly` sont évalués
après une seule lecture locale via `GET /api/radar/catalog`. Sa sortie fermée inclut les
métadonnées du catalogue ainsi que le fournisseur/modèle, le nom d'affichage, `familyId`, le
quota, les capacités, l'état activé, l'origine et `disabledBy` ; les URL de configuration, les
étapes, les connexions, les adresses e-mail, les clés et les données de parrainage ne sont
jamais renvoyées. Cet outil est en lecture seule et n'appelle jamais `/api/radar/sync`.
Lorsque le flux mis en cache est antérieur au catalogue installé, `meta.olderThanRelease` vaut
`true` et l'outil renvoie les modèles du catalogue installé, avec les remplacements locaux et
les suppressions logiques appliqués.

### Marqueurs de provenance

Chaque entrée fusionnée comporte un champ `origin` que l'interface affiche sous forme de badge :

- `"baseline"` — inchangée depuis le catalogue statique de la version.
- `"radar"` — un ou plusieurs champs ont été actualisés par le flux.
- `"local"` — l'opérateur possède au moins un remplacement local pour cette entrée (les
  remplacements locaux sont toujours prioritaires sur le flux conformément à la règle 1,
  indépendamment de ce qu'indique le flux).

---

## Surfaces locales — jamais un proxy de flux

Les familles de routes Radar locales ci-dessous prennent en charge l’interface utilisateur sous `src/app/api/radar/` :

| Route                                 | Méthode | Objectif                                                                                                                                                  |
| ------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET     | Renvoie le catalogue fusionné (`getRadarCatalog()`) depuis le cache local.                                                                                |
| `/api/radar/sync`                     | POST    | Déclenche `syncRadar()` côté serveur ; renvoie l’état obtenu.                                                                                             |
| `/api/radar/settings`                 | GET     | Renvoie `{ optIn }`.                                                                                                                                      |
| `/api/radar/settings`                 | POST    | Définit le consentement à partir de `{ optIn: boolean }`.                                                                                                 |
| `/api/radar/referrals`                | GET     | Renvoie `{ fixed, campaigns, tier }` depuis le cache local — voir [Liens de parrainage](#referral-links-free-credits) ci-dessous.                         |
| `/api/radar/promotions`               | GET     | Renvoie `{ promotions, meta }` depuis le cache local des promotions.                                                                                      |
| `/api/radar/promotions/sync`          | POST    | Exécute `syncRadarPromotions()` côté serveur lorsque le consentement a été donné.                                                                         |
| `/api/radar/promotions/{id}/feedback` | POST    | Envoie un vote anonyme `works` ou `ended` lorsque le consentement à la synchronisation Radar a été donné.                                                 |
| `/api/radar/offers`                   | GET     | Renvoie les entrées actives depuis l’ancien cache des offres.                                                                                             |
| `/api/radar/offers/sync`              | POST    | Exécute `syncRadarOffers()` côté serveur lorsque le consentement a été donné.                                                                             |
| `/api/radar/intel`                    | GET     | Renvoie les renseignements Intel locaux vérifiés ainsi que les métadonnées de leur cache.                                                                 |
| `/api/radar/intel/sync`               | POST    | Déclenche `syncRadarIntel()` côté serveur lorsque le consentement a été donné.                                                                            |
| `/api/radar/status`                   | GET     | Renvoie l’état local en lecture seule des paramètres et du cache pour le catalogue, les parrainages, les offres et Intel, sans secrets.                   |
| `/api/radar/sync-all`                 | POST    | Exécute côté serveur la synchronisation du catalogue, des parrainages, des anciennes offres, des promotions et d’Intel. Renvoie un état pour chaque flux. |
| `/api/radar/local-model-state`        | GET     | Répertorie les remplacements persistants et les marqueurs de suppression pour les commandes de modification et de restauration.                           |
| `/api/radar/local-model-state`        | PATCH   | Définit ou efface les champs de remplacement validés `displayName`/`enabled`.                                                                             |
| `/api/radar/local-model-state`        | PUT     | Crée ou supprime un marqueur de suppression avec `{ provider, modelId, tombstoned }`.                                                                     |
| `/api/radar/local-model-state`        | DELETE  | Efface les champs de remplacement modifiables tout en conservant tout marqueur de suppression.                                                            |

Le navigateur communique avec le serveur OmniRoute local. Les téléchargements de flux s’exécutent côté serveur dans
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` et
`intelSync.ts`.

Tous les points de terminaison Radar renvoient `404` lorsque `RADAR_ENABLED` est désactivé (voir
[Indicateur](#flag-radar_enabled-default-off) ci-dessus) et font passer les réponses d’erreur des routes par
`buildErrorBody()`/`sanitizeErrorMessage()`, conformément à la règle d’assainissement des erreurs appliquée à l’ensemble du dépôt
(`docs/security/ERROR_SANITIZATION.md`).

### Authentification

Tous les points de terminaison Radar exigent une authentification via `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — un cookie de session du tableau de bord ou une clé
API limitée à la gestion, soit le même contrôle d’accès que celui qui protège le reste de `/api/settings/*`. La vérification
`404` lorsque l’indicateur est désactivé s’exécute toujours **avant** la vérification d’authentification, afin qu’une installation où `RADAR_ENABLED`
est désactivé reste strictement identique octet pour octet (aucune invite d’authentification simplement pour découvrir que la surface n’existe pas) ;
une fois l’indicateur activé, une requête non authentifiée reçoit `401` avant toute lecture ou
écriture dans la base de données.

`GET /api/free-tier/summary` fournit le catalogue de l’offre gratuite utilisé par le tableau de bord.
Une surcouche Radar actuelle est disponible pour chaque appelant. Le catalogue de la version publiée sert de
solution de repli lorsqu’aucune surcouche actuelle n’est disponible.
Les totaux existants et `perModel` respectent `?excludeTosAvoid=1`. L’utilisation de l’instance
et les jetons restants ne sont disponibles qu’avec une authentification.

- `source` fournit le `kind` (`release` ou `radar`) du catalogue, ainsi que la `version`,
  `generatedAt` et `servedAt` en UTC. Pour une release, `version` vaut `null` et
  `generatedAt` correspond à la date de curation du catalogue de release.
- `realTokens` compte les tokens récurrents éligibles, chaque quota partagé n'étant compté qu'une fois,
  à l'exclusion des entrées `avoid` des conditions d'utilisation. `socialGatedTokens` indique le total
  séparé derrière des restrictions sociales. Les deux utilisent le catalogue servi et appliquent les
  règles publiques des chiffres principaux, quel que soit le filtre de la requête.
- `rowSum` contient la méthode `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` et `retiredShare`. Il additionne les quotas récurrents ligne par ligne, y compris les offres
  terminées éligibles. `rowSumSource` identifie le flux ou le calcul de release.
  Une méthode de flux absente ou non prise en charge utilise le calcul de release. Les clients
  ne doivent afficher la somme des lignes à côté de `realTokens` que lorsque `rowSumSource`
  correspond à `source.kind`.
- `priceReference` vaut `{ yearlyUsd, lifetimeUsd, checkedAt }` lorsque le flux Radar servi
  contient une référence valide. Sinon, il vaut `null`. `checkedAt` utilise le format
  `YYYY-MM-DD`.
- Chaque ligne `perModel` inclut `inRelease` pour indiquer l'appartenance au catalogue de modèles gratuits
  distribué et `routable` pour indiquer l'appartenance du fournisseur au registre local.
- `activePromotions` fournit `{ tokens, count, nextExpiry, asOf }` depuis le cache local des promotions. Il
  vaut `null` lorsque Radar est désactivé ou que le cache est indisponible.
  Les règles d'éligibilité sont indiquées sous [Promotions](#promotions).

### Comment envoyer une proposition de promotion

Utilisez le [formulaire GitHub de proposition de promotion Radar](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
pour nous signaler une offre d'un fournisseur. Indiquez le nom du fournisseur, le lien vers l'offre sur son propre site et
ce que comprend l'offre. Si le fournisseur n'a pas de page consacrée à l'offre, indiquez sa page d'accueil et expliquez
où vous avez vu l'offre dans les détails.

Ajoutez la date de fin si vous la connaissez, l'endroit où vous avez vu l'offre et un lien source distinct si vous
en avez un. Confirmez les deux déclarations. La case de récompense est facultative.
Les champs relatifs au lien de parrainage et aux conditions du programme de parrainage sont tous deux facultatifs et publics.

Une personne vérifie chaque proposition avant toute publication de l'offre.

### Politique du club des offres

1. Une publication est une proposition, pas une preuve. Nous vérifions chaque offre avant de l'ajouter à la liste. Si nous la trouvons sur le propre site du fournisseur, elle reçoit un badge « Vérifiée » ainsi que la date à laquelle nous l'avons vérifiée. Si nous ne pouvons pas l'y trouver, elle peut tout de même être ajoutée à la liste, avec la mention non vérifiée.
2. Ce qui est accepté : crédits d'inscription, crédits récurrents, promotions à durée limitée, modèles gratuits pendant une durée limitée, bonus issus du programme de parrainage officiel d'un fournisseur et offres que nous avons négociées nous-mêmes.
3. Ce qui n'est jamais accepté : codes tiers, clés partagées, liens raccourcis, liens sortant du domaine du fournisseur, astuces liées à l'utilisation de plusieurs comptes, failles de facturation, offres « connectez votre portefeuille » et tout ce qui nécessite un logiciel tiers. Uniquement de vraies offres. Aucune astuce.
4. Certains liens sont des liens de parrainage. La plupart sont les nôtres. Si vous suggérez une offre que nous approuvons et envoyez votre propre lien de parrainage avec celle-ci, nous affichons votre lien sur cette offre pendant 7 jours, dans la mesure où les conditions du programme autorisent sa publication publique. Ensuite, l'offre revient à notre lien ou à la page officielle. Chaque lien de parrainage porte la mention « Lien de parrainage » à côté du bouton, avec le lien officiel juste à côté. Nous ne répertorions que les programmes de parrainage dont les conditions autorisent la publication publique.
5. Les promotions ne modifient pas nos nombres de tokens gratuits. Tant qu'une promotion est active, elle apparaît comme un élément supplémentaire signalé au-dessus du nombre officiel et disparaît à la fin de la promotion. Seules les promotions que le fournisseur exprime en tokens sont comptabilisées dans cet élément supplémentaire. Les crédits en dollars restent exprimés en dollars.
6. Les bots ne font que trouver les offres. Une personne approuve chacune d'elles, une par une. Un bot ne retire une offre que lorsqu'elle expire ou lorsque la page que nous avons vérifiée est inaccessible deux fois de suite.
7. Par défaut, nous ne conservons pas le nom, le pseudonyme ni le texte de la personne qui a envoyé une proposition. Vous voulez une récompense ? Cochez la case dans le formulaire de proposition, ajoutez votre lien de parrainage, ou les deux. La première personne à envoyer une offre qui s'avère valide reçoit une récompense dès que l'offre est publiée. Un lien de parrainage que vous envoyez reste associé à l'offre pendant 7 jours (voir le point 4), et tout ce que le programme verse pour les inscriptions effectuées via ce lien vous revient. Les deux champs de parrainage sont publics, comme le reste de la demande.
8. N'importe qui peut marquer une offre comme « Fonctionne » ou « Terminée ». Les compteurs apparaissent sur la fiche et sont remis à zéro chaque fois que nous vérifions à nouveau l'offre. Trois votes « Terminée » ou plus, en nombre supérieur aux votes « Fonctionne », font passer l'offre en tête de nos vérifications et ajoutent une note « Nous vérifions ». Les votes ne retirent jamais une offre. Nous n'enregistrons pas l'identité des votants. Un vote ne conserve qu'un identifiant brouillé, et la limite anti-abus conserve une forme brouillée de votre adresse IP pendant 10 minutes.

## Promotions

Ouvrez **Promotions** dans Radar pour voir les offres du flux signé `GET /v1/promotions/latest`.
La page du tableau de bord est `/dashboard/radar/offers`. Elle masque les entrées à leur date
de fin et affiche les dates de début et de fin lorsque le flux les fournit.

Chaque carte répertorie les conditions, y compris les contraintes telles qu'une carte ou un
numéro de téléphone requis. Les offres disponibles uniquement dans l'outil d'un fournisseur
portent le badge **Uniquement dans l'outil**.
Les cartes affichent **Vérifiée sur la page du fournisseur** ou **Non vérifiée** selon la valeur de
`verified`. La date de vérification apparaît séparément après **Vérifiée sur la page du fournisseur le**
ou **Vérifiée manuellement le**, selon la méthode de vérification.
Les crédits exprimés en dollars sont affichés en dollars.
Lorsqu'une carte contient un lien de parrainage, **Lien de parrainage** apparaît à côté de
**S'inscrire**. Le lien **Page officielle (sans parrainage)** se trouve à côté.

Le navigateur lit `GET /api/radar/promotions` pour charger le cache local. Il peut demander une
actualisation via `POST /api/radar/promotions/sync`. `syncRadarPromotions()` télécharge le
flux après consentement et vérifie la signature avant d'analyser et de mettre en cache la
charge utile.
Le planificateur horaire actualise le cache des promotions lorsqu'il a au moins six heures.
Une version de flux identique met à jour l'heure de récupération. Une actualisation échouée
laisse le cache disponible.

`GET /api/free-tier/summary` comptabilise séparément les promotions actives dans
`activePromotions`. Une offre est éligible si elle a commencé, possède une date de fin future,
fournit des jetons API et n'a aucune contrainte. La somme accepte les quantités de jetons
quotidiennes, mensuelles et uniques. Les quantités quotidiennes utilisent 30 jours. Pour chaque
fournisseur, la somme retient la plus grande quantité éligible. Les deux états de vérification
peuvent être éligibles. Le montant récurrent, `rowSum` et `socialGatedTokens` sont calculés
à partir du catalogue de l'offre gratuite.

---

## Intel Radar, badge de soutien et CLI

Les données Intel sont un artefact signé disponible à `GET /v1/intel/latest`. Le `RadarIntelFeedSchema` fermé n’accepte que les classements ELO appartenant à Radar, calculés par le conservateur privé à partir de comparaisons confirmées, ainsi que les écarts factuels d’âge/nombre du catalogue dérivés d’instantanés signés du catalogue. La méthodologie est fixée à une note initiale de 1000 et K=32. Un classement vide est valide lorsqu’aucune comparaison n’a été confirmée ; le client n’en génère jamais.

`syncRadarIntel()` télécharge le flux public après activation et vérifie les octets exacts de la réponse avec Ed25519 avant la validation du schéma. Une version plus récente remplace l’instantané local, et une version identique met uniquement à jour son heure de récupération. Un `404` en amont renvoie `{ status: "unpublished" }` et efface le cache Intel. Les autres erreurs HTTP conservent le cache. La page principale de Radar affiche le lien Intel lorsque l’état local indique qu’un cache est disponible. L’ouverture directe de `/dashboard/radar/intel` affiche l’état vide lorsqu’aucun instantané n’est disponible.

Le badge `radar-supporter` récompense les premiers soutiens de Radar. Les récompenses existantes restent enregistrées. La synchronisation de Radar n’attribue plus le badge.

La CLI expose `omniroute radar status` et `omniroute radar sync`. Les deux communiquent avec l’API OmniRoute locale. `status` lit `GET /api/radar/status`. `sync` envoie une seule requête `POST /api/radar/sync-all` et affiche le résultat pour chaque flux.

---

## Liens de parrainage (crédits gratuits)

Radar synchronise les liens de parrainage depuis le flux autonome `GET /v1/referrals/latest` selon son propre calendrier. Le flux est ouvert sans étoile GitHub.

```ts
// Corps de la réponse GET /v1/referrals/latest (signé avec Ed25519, même clé
// épinglée que pour le flux du catalogue) :
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — déterministe : max(updatedAt) parmi les
                                  // liens de parrainage, de sorte que deux requêtes
                                  // identiques produisent exactement les mêmes octets
                                  // signés/la même signature
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure étend RadarReferral avec des champs de divulgation facultatifs.
```

Le corps ne contient aucun champ `tier`. L’en-tête de réponse `x-omniroute-feed-tier` indique le niveau servi
(`referralsSync.ts::syncRadarReferrals`) ; l’absence d’en-tête ou une valeur non reconnue revient à
`"community"`, l’hypothèse la moins privilégiée. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) valide l’ensemble du corps. Les deux listes utilisent
`RadarReferralWithDisclosureSchema`, qui étend `RadarReferralSchema` avec les champs facultatifs
`officialUrl`, `userBenefit`, `projectBenefit` et `termsUrl`. L’analyseur ignore un champ facultatif malformé et conserve le reste de l’entrée. Chaque URL de parrainage doit utiliser HTTPS.

L’ancien champ `referrals` intégré au catalogue dans `RadarFeedSchema` (`feedSchema.ts`) est
conservé pour assurer la rétrocompatibilité avec les flux de catalogue déjà mis en cache, mais `getRadarReferrals()`
ne le lit plus — voir [Accesseur](#accessor) ci-dessous.

### Synchronisation

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) est le SEUL module qui
accède au réseau pour les parrainages, en reproduisant exactement le contrat de `syncRadar()` : indicateur désactivé
→ `disabled` ; consentement désactivé → `opt_out` ; téléchargement de `${RADAR_FEED_URL}/v1/referrals/latest`
(mêmes substitutions de `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` que pour le catalogue), vérification de la
signature Ed25519 sur les octets exacts de la réponse (`verifyFeedBytes`), validation par rapport à
`RadarReferralsFeedSchema`, puis mise en cache dans la table `radar_referrals_cache`
(migration `142_radar_referrals_cache.sql`) — une table entièrement distincte de
`radar_feed_cache`, le cache du catalogue. Une limite de réponse de 10 Mo et une borne inférieure `generatedAt`
rejettent un flux entrant plus ancien que celui mis en cache, afin de se prémunir contre la relecture d’un artefact signé
plus ancien. Un horodatage identique est accepté : le serveur attribue intentionnellement aux variantes de parrainage de la communauté
et en direct le même `generatedAt` déterministe, de sorte que la charge utile signée et le niveau servi
puissent changer sans que l’ensemble de liens sous-jacent ne change. Ne lève jamais d’exception — renvoie toujours un objet d’état ; les erreurs ne contiennent jamais de trace de pile
dans `reason`.

Deux déclencheurs maintiennent le cache des parrainages à jour, indépendamment de la propre cadence de 24 h du catalogue :

- **Synchronisation à la lecture** — après le consentement, `GET /api/radar/referrals` appelle `syncRadarReferrals()`
  en ligne chaque fois que le cache est absent ou date d’au moins `REFERRALS_STALE_MS` (6 h,
  `shouldSyncReferralsOnRead()`), avant de servir la réponse. C’est ce qui rend les liens fixes
  « toujours à jour » dès le chargement suivant du tableau de bord, sans attendre de minuteur en arrière-plan.
- **Synchronisation secondaire du planificateur** — `radarSchedulerTick()` (`scheduler.ts`) évalue
  indépendamment l’obsolescence des parrainages lors du même tick horaire que celui utilisé pour le catalogue, en appelant
  `syncRadarReferrals()` lorsque nécessaire. Cela s’exécute indépendamment du fait que le catalogue lui-même
  doive être synchronisé lors de ce tick, et n’affecte jamais la forme de `RadarTickResult` (effet secondaire
  au mieux, ignoré en cas d’erreur).

### Accesseur

`src/lib/radar/index.ts` exporte deux accesseurs en lecture seule. Ils renvoient des résultats vides
lorsque l’indicateur est désactivé, que la synchronisation n’a pas de consentement ou que le cache est absent ou invalide.

- `getRadarReferrals()` lit les liens fixes et les campagnes depuis `radar_referrals_cache`
  et les valide avec `RadarReferralsFeedSchema`. `filterLiveCampaigns()` conserve les
  campagnes sans date de fin ainsi que celles dont `validUntil` est dans le futur. Une
  campagne disparaît de la réponse à son heure de fin.
- `getDefaultReferralFor(provider)` → le parrainage `fixed` avec `isDefault: true` pour
  ce fournisseur, ou `null`. Examine uniquement `fixed` — une campagne n’est jamais utilisée comme lien
  « par défaut » d’un fournisseur.

La règle effective déterminant « quel parrainage est le lien par défaut d’un fournisseur » se trouve dans
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), une petite fonction pure **sans
import de DB** — elle peut être importée sans risque dans un composant `"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (dans `index.ts`) chargent `@/lib/db/radar` et restent donc réservés au serveur ; le tableau de bord des fournisseurs importe directement `referrals.ts` plutôt que `index.ts` (voir ci-dessous) afin d’éviter d’inclure `better-sqlite3` dans le navigateur.

### `GET /api/radar/referrals`

Suit exactement le même ordre de contrôles que toutes les autres routes Radar : `RADAR_ENABLED` désactivé →
`404` (vérifié en premier, inertie identique octet par octet) ; non authentifié → `401` ; sinon,
déclenche une synchronisation à la lecture (voir ci-dessus) lorsque le cache est obsolète, puis renvoie `200` avec
`{ fixed, campaigns, tier }` — `tier` provient directement de la ligne du cache (éventuellement actualisée à l’instant)
et est purement informatif. Ne relaie jamais directement le flux du serveur — le code source de la route
ne contient aucun appel `fetch(` ; le réseau n’est utilisé que dans `syncRadarReferrals()`, selon le même
principe de cache local uniquement que `/api/radar/catalog`.

### Interface du tableau de bord — onglet « Crédits gratuits » sur `/dashboard/radar`

Réutilise la page Radar existante (`src/app/(dashboard)/dashboard/radar/page.tsx`) comme
second onglet plutôt qu’une nouvelle route — cela réduit la surface de routage et d’i18n pour une fonctionnalité qui constitue
une variation des données déjà récupérées par la page. Une fois le consentement donné, la barre d’onglets propose
**Catalogue** (tableau existant) et **Crédits gratuits** :

- Les cartes dont `requiredAction` commence par `Referral link · Prefer no referral?` affichent
  **Lien de parrainage** à côté de **S’inscrire**, avec **Page officielle (sans parrainage)** à côté.
  Le lien officiel est l’action principale lorsque `userBenefit` est absent ou `null`. Les conditions
  du programme disposent de leur propre lien lorsqu’il est disponible.
- Les cartes dont l’action commence par `No referral ·` affichent uniquement le lien officiel. Les
  cartes héritées affichent leurs instructions existantes ainsi qu’un lien **Réclamer les crédits**.
- Les campagnes affichent la date de fin lorsqu’elle est disponible. Les liens s’ouvrent dans un nouvel onglet avec `noopener noreferrer`.

### En-tête du fournisseur

Le nom du fournisseur renvoie vers le site officiel. Lorsqu’un parrainage est disponible,
`ReferralDisclosure` affiche **Lien de parrainage** à côté de **S’inscrire**. La page officielle
constitue l’action principale. Les conditions du programme disposent de leur propre lien lorsqu’il
est disponible.

`ProviderDetailPageClient` lit la liste fixe depuis `GET /api/radar/referrals`.
Une entrée Radar fournit les liens d’en-tête lorsque son type est `fixo`, que
`isDefault` vaut `true`, que `referralDisclosureOf(requiredAction)` renvoie `"referral"` et que
`officialUrl` est présent. Son URL officielle et son lien de parrainage sont prioritaires par rapport
aux liens du catalogue.

Si aucune entrée Radar ne répond à ces critères, `resolveProviderHeaderLinks()` utilise le
`website` du catalogue et le `referral` facultatif. Cela couvre les cas où Radar est désactivé, où
la synchronisation s’effectue sans consentement, où le cache est vide et où un fournisseur ne dispose
d’aucun parrainage par défaut. Les liens de sponsors hérités utilisent l’URL du catalogue.

`ProviderSchema` valide le champ facultatif `referral` dans les constantes des fournisseurs :

- `url` est l’URL HTTPS du parrainage.
- `userBenefitKey` est une clé des messages de l’interface utilisateur en anglais ou `null`.
- `termsUrl` est l’URL HTTPS requise des conditions du programme.

---

## Comment auto-héberger un flux

Un fork ou un auto-hébergeur qui souhaite avoir un contrôle total sur le catalogue peut publier son propre flux sans toucher au code client. Tout hôte statique qui définit des en-têtes de réponse par chemin peut le servir.

1. Créez un catalogue JSON qui satisfait `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) avec `schemaVersion: 2`. Donnez à chaque nouvel instantané un `version` plus élevé que le précédent. Voir [Version étage](#version-floor).
2. Signez les octets exacts du fichier avec une paire de clés Ed25519. Servez le fichier sur `GET /v1/catalog/latest` avec la signature base64 dans l'en-tête de réponse `x-omniroute-feed-signature`. Publiez le fichier et sa signature ensemble, car OmniRoute rejette un corps qui ne correspond pas à sa signature. Définissez également `x-omniroute-feed-tier` sur `community`. Sans cet en-tête, OmniRoute utilise le champ `tier` du corps signé. OmniRoute envoie `x-omniroute-radar-schema: 2` avec la demande de catalogue, et un hôte statique peut l'ignorer.
3. Définissez `RADAR_FEED_URL` sur la nouvelle base URL et `RADAR_FEED_PUBKEY` sur la clé publique correspondante (base64-DER SPKI ou PEM) — consultez la [référence env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Avec les écrans Radar activés, inscrivez-vous via `POST /api/radar/settings` (`{ optIn: true }`).

Aucune autre modification de code n'est requise — `verifyFeedBytes()` récupère automatiquement le remplacement (`getFeedPublicKeys()` dans `src/lib/radar/pinnedKeys.ts`), et la comparaison des versions, la validation du schéma et les règles de fusion s'appliquent de la même manière à un flux auto-hébergé.

Les liens de parrainage (voir [Liens de parrainage (crédits gratuits)](#referral-links-free-credits) ci-dessus) sont un artefact distinct et facultatif : un fork qui ne sert que `/v1/catalog/latest` fonctionne toujours pleinement — `syncRadarReferrals()` se dégrade en `{ status: "error" }` sur un `404` de `/v1/referrals/latest` et le cache reste simplement vide, donc `GET /api/radar/referrals` continue de renvoyer `{ fixed: [], campaigns: [], tier: null }` au lieu d'échouer le reste de la page. Pour proposer également des liens de parrainage, servez `GET /v1/referrals/latest` satisfaisant `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) et signez-le avec la même paire de clés Ed25519 que le flux du catalogue.

Les promotions utilisent l'artefact `GET /v1/promotions/latest` facultatif. Servez la forme acceptée par `parseRadarPromotionsFeed()` dans `src/lib/radar/promotionsSchema.ts`. Définissez l'en-tête de réponse `x-omniroute-feed-tier` sur `live` et signez les octets exacts avec la même clé.

Intel est facultatif de la même manière. Un auto-hébergeur peut servir `GET /v1/intel/latest` en utilisant `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) et signer les octets exacts avec la clé Ed25519 partagée. Un `404` de ce point de terminaison efface le cache Intel local.

---

## Documentation associée

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — le
  modèle de réponse d’erreur suivi par les routes `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting)
  — référence de `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.
