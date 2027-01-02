# Cost & Spend Tracking (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/COST_TRACKING.md) · 🇪🇹 [am](../../../am/docs/guides/COST_TRACKING.md) · 🇸🇦 [ar](../../../ar/docs/guides/COST_TRACKING.md) · 🇦🇿 [az](../../../az/docs/guides/COST_TRACKING.md) · 🇧🇬 [bg](../../../bg/docs/guides/COST_TRACKING.md) · 🇧🇩 [bn](../../../bn/docs/guides/COST_TRACKING.md) · 🇧🇦 [bs](../../../bs/docs/guides/COST_TRACKING.md) · 🇨🇿 [cs](../../../cs/docs/guides/COST_TRACKING.md) · 🇩🇰 [da](../../../da/docs/guides/COST_TRACKING.md) · 🇩🇪 [de](../../../de/docs/guides/COST_TRACKING.md) · 🇬🇷 [el](../../../el/docs/guides/COST_TRACKING.md) · 🇪🇸 [es](../../../es/docs/guides/COST_TRACKING.md) · 🇪🇪 [et](../../../et/docs/guides/COST_TRACKING.md) · 🇮🇷 [fa](../../../fa/docs/guides/COST_TRACKING.md) · 🇫🇮 [fi](../../../fi/docs/guides/COST_TRACKING.md) · 🇮🇪 [ga](../../../ga/docs/guides/COST_TRACKING.md) · 🇮🇳 [gu](../../../gu/docs/guides/COST_TRACKING.md) · 🇳🇬 [ha](../../../ha/docs/guides/COST_TRACKING.md) · 🇮🇱 [he](../../../he/docs/guides/COST_TRACKING.md) · 🇮🇳 [hi](../../../hi/docs/guides/COST_TRACKING.md) · 🇭🇷 [hr](../../../hr/docs/guides/COST_TRACKING.md) · 🇭🇺 [hu](../../../hu/docs/guides/COST_TRACKING.md) · 🇦🇲 [hy](../../../hy/docs/guides/COST_TRACKING.md) · 🇮🇩 [id](../../../id/docs/guides/COST_TRACKING.md) · 🇳🇬 [ig](../../../ig/docs/guides/COST_TRACKING.md) · 🇮🇹 [it](../../../it/docs/guides/COST_TRACKING.md) · 🇯🇵 [ja](../../../ja/docs/guides/COST_TRACKING.md) · 🇬🇪 [ka](../../../ka/docs/guides/COST_TRACKING.md) · 🇰🇭 [km](../../../km/docs/guides/COST_TRACKING.md) · 🇮🇳 [kn](../../../kn/docs/guides/COST_TRACKING.md) · 🇰🇷 [ko](../../../ko/docs/guides/COST_TRACKING.md) · 🇱🇹 [lt](../../../lt/docs/guides/COST_TRACKING.md) · 🇱🇻 [lv](../../../lv/docs/guides/COST_TRACKING.md) · 🇮🇳 [ml](../../../ml/docs/guides/COST_TRACKING.md) · 🇮🇳 [mr](../../../mr/docs/guides/COST_TRACKING.md) · 🇲🇾 [ms](../../../ms/docs/guides/COST_TRACKING.md) · 🇲🇹 [mt](../../../mt/docs/guides/COST_TRACKING.md) · 🇲🇲 [my](../../../my/docs/guides/COST_TRACKING.md) · 🇳🇵 [ne](../../../ne/docs/guides/COST_TRACKING.md) · 🇳🇱 [nl](../../../nl/docs/guides/COST_TRACKING.md) · 🇳🇴 [no](../../../no/docs/guides/COST_TRACKING.md) · 🇮🇳 [or](../../../or/docs/guides/COST_TRACKING.md) · 🇮🇳 [pa](../../../pa/docs/guides/COST_TRACKING.md) · 🇵🇭 [phi](../../../phi/docs/guides/COST_TRACKING.md) · 🇵🇱 [pl](../../../pl/docs/guides/COST_TRACKING.md) · 🇵🇹 [pt](../../../pt/docs/guides/COST_TRACKING.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/COST_TRACKING.md) · 🇷🇴 [ro](../../../ro/docs/guides/COST_TRACKING.md) · 🇷🇺 [ru](../../../ru/docs/guides/COST_TRACKING.md) · 🇱🇰 [si](../../../si/docs/guides/COST_TRACKING.md) · 🇸🇰 [sk](../../../sk/docs/guides/COST_TRACKING.md) · 🇸🇮 [sl](../../../sl/docs/guides/COST_TRACKING.md) · 🇷🇸 [sr](../../../sr/docs/guides/COST_TRACKING.md) · 🇸🇪 [sv](../../../sv/docs/guides/COST_TRACKING.md) · 🇰🇪 [sw](../../../sw/docs/guides/COST_TRACKING.md) · 🇮🇳 [ta](../../../ta/docs/guides/COST_TRACKING.md) · 🇮🇳 [te](../../../te/docs/guides/COST_TRACKING.md) · 🇹🇭 [th](../../../th/docs/guides/COST_TRACKING.md) · 🇹🇷 [tr](../../../tr/docs/guides/COST_TRACKING.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/COST_TRACKING.md) · 🇵🇰 [ur](../../../ur/docs/guides/COST_TRACKING.md) · 🇺🇿 [uz](../../../uz/docs/guides/COST_TRACKING.md) · 🇻🇳 [vi](../../../vi/docs/guides/COST_TRACKING.md) · 🇳🇬 [yo](../../../yo/docs/guides/COST_TRACKING.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/COST_TRACKING.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/COST_TRACKING.md)

---

Comment OmniRoute estime, enregistre et présente le coût de chaque requête — et pourquoi le
chiffre du tableau de bord est un **indicateur d’économies**, et non une facture.

Voir aussi : [Guide de l’utilisateur](./USER_GUIDE.md) · [Galerie des fonctionnalités](./FEATURES.md)

---

## Ce que c’est (et ce que ce n’est pas)

OmniRoute attribue un coût en USD à chaque requête de complétion en multipliant le nombre
de jetons par les tarifs du modèle. Ces chiffres alimentent le tableau de bord **Coûts**,
les commandes CLI `omniroute cost` / `omniroute usage`, les exportations CSV/JSON et les
budgets par clé API.

> **Le « coût » du tableau de bord est un indicateur d’économies, pas une facture.** OmniRoute
> ne vous facture jamais — il achemine vos requêtes vers des fournisseurs que vous avez
> déjà connectés (vos propres abonnements, offres gratuites et clés API). Un « coût total
> de 290 $ » entièrement cumulé sur des modèles gratuits signifie qu’environ **290 $ n’ont
> _pas_ été payés** à une API payante. Ce chiffre est une _estimation_ de ce que le même
> trafic aurait coûté aux tarifs catalogue standard, afin que vous puissiez voir où se
> concentre votre utilisation et combien l’acheminement vers des fournisseurs moins chers
> ou gratuits vous fait économiser.

Cette présentation est indiquée directement dans le fichier [README](../../README.md) du
projet (« le “coût” du tableau de bord est un indicateur d’économies, pas une facture »).

Comme ce chiffre est une estimation :

- Il dépend de la grille tarifaire dont OmniRoute dispose pour chaque modèle. Un modèle
  sans entrée tarifaire contribue un coût de `0` (il apparaît comme une ligne
  « Ancien / Gratuit » dans l’explorateur).
- Le trafic relevant d’une offre gratuite ou d’un abonnement cumule tout de même un coût
  _estimé_ — il s’agit du montant que vous économisez, et non d’un montant dû.

---

## Comment les coûts sont estimés

### La source des prix

Les coûts proviennent du tableau de tarification fusionné dans [`src/lib/db/settings/pricing.ts`](../../src/lib/db/settings/pricing.ts), dans cet ordre de priorité (** le plus élevé en premier** ) :

1. **Remplacements par l'utilisateur** Prix — définis dans le tableau de bord ou via `PATCH /api/pricing` (l'espace de noms `pricing` ).
2. **Catalogue des fournisseurs** — le prix qu'un fournisseur publie pour son propre modèle dans `/v1/models`, stocké avec la liste de modèles lors de son importation ou de sa synchronisation. Uniquement pour les fournisseurs dont l'entrée de registre définit `catalogPricing`, car les catalogues ne s'accordent pas sur l'unité. Aujourd'hui, c'est FreeTheAi. Lorsque les comptes voient des prix différents pour un modèle, le tarif le plus élevé de chaque type est utilisé.
3. **synchronisation models.dev** Tarifs — extraits de `https://models.dev/api.json` (l'espace de noms `models_dev_pricing` ).
4. **synchronisation LiteLLM** prix — extraits du `model_prices_and_context_window.json` public de LiteLLM(l'espace de noms `pricing_synced` ).
5. **Valeurs par défaut codées en dur** tarifs — expédiés en [`src/shared/constants/pricing/`](../../src/shared/constants/pricing/).

Pour le même provider/model, les valeurs des couches de priorité supérieure écrasent les champs correspondants des couches inférieures ; des champs absents d'une couche supérieure peuvent néanmoins provenir d'une couche inférieure. L'ordre est fixe même lorsque les deux tâches de synchronisation indépendantes s'exécutent en même temps. `GET /api/pricing?includeSources=1` renvoie `pricing` et `sourceMap`, dont les étiquettes par modèle (`user`, `catalog`, `modelsDev`, `litellm`, `default`) identifient la couche la plus prioritaire contenant ce modèle.

**synchronisation LiteLLM** est opt-in, désactivé par défaut. Ses variables d'environnement (voir [`.env.example`](../../.env.example) ) sont :

| Variable d'environnement | Défaut    | But                                                                                                       |
| ------------------------ | --------- | --------------------------------------------------------------------------------------------------------- |
| `PRICING_SYNC_ENABLED`   | `false`   | Activez la synchronisation des prix LiteLLM en arrière-plan.                                              |
| `PRICING_SYNC_INTERVAL`  | `86400`   | Intervalle de synchronisation en secondes (quotidiennement).                                              |
| `PRICING_SYNC_SOURCES`   | `litellm` | Sélection de source pour cette synchronisation uniquement ; `litellm` et `freetheai` sont pris en charge. |

**synchronisation models.dev** est distinct de la synchronisation LiteLLM et est également désactivé par défaut. Activez-le dans Paramètres (synchronisation models.dev) ou utilisez ces variables :

| Variable d'environnement   | Défaut         | But                                                                                                                                                              |
| -------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MODELS_DEV_SYNC_ENABLED`  | _(non défini)_ | La désactivation suit la bascule Paramètres ; `1/true/on/yes` force l'activation et `0/false/off/no` force la désactivation (même si les paramètres l'activent). |
| `MODELS_DEV_SYNC_INTERVAL` | `86400`        | Intervalle de synchronisation models.dev par défaut en secondes (quotidiennement).                                                                               |

`PRICING_SYNC_SOURCES` fait** pas** activer models.dev ; il contrôle uniquement la synchronisation LiteLLM. La suppression d'un remplacement d'utilisateur n'efface aucun des espaces de noms synchronisés ; la prochaine couche de tarification disponible entre en vigueur. Pour un modèle sans prix, vérifiez les paramètres de synchronisation et le `sourceMap` avant d'ajouter une commande manuelle.

### La formule du coût

Le coût est calculé par requête à partir du nombre de jetons et des taux par million de jetons en [`src/lib/usage/costCalculator.ts`](../../src/lib/usage/costCalculator.ts) (`computeCostFromPricing` / `calculateCost`) :

- **Jetons d'entrée** (moins les lectures de cache et les jetons de création de cache) taux × `input`.
- **Jetons de lecture du cache** taux × `cached` (retombe au taux d'entrée).
- **Jetons de création de cache** taux × `cache_creation` (retombe au taux d'entrée).
- **Jetons de sortie** taux × `output`.
- **Jetons de raisonnement** taux × `reasoning` (retombe au taux de sortie).

Tous les taux sont interprétés en USD pour 1 000 000 de jetons. Un niveau de service Codex « rapide »/« prioritaire » ou « flex » applique un multiplicateur de coût (`getCodexFastCostMultiplier`) — par exemple, flex est facturé avec une remise symbolique de 50 %, présenté comme** économies flexibles** dans le tableau de bord.

Les noms de modèles sont d'abord normalisés (les préfixes du chemin du fournisseur tels que `openai/` ou `accounts/fireworks/models/` sont supprimés), de sorte que les lignes historiques correspondent toujours à un prix.

### Comment les dépenses sont enregistrées

- Le coût par demande est calculé à la fin de la demande. La consommation de quota partagé est planifiée lors du prochain tick de boucle d'événement via [`src/lib/quota/spendRecorder.ts`](../../src/lib/quota/spendRecorder.ts).
- Les dépenses en clé API sont mises en mémoire tampon et vidées par lots par le [`SpendBatchWriter`](../../src/lib/spend/batchWriter.ts) (intervalle de vidage par défaut de 60 s, tampon de 1 000 entrées). Réglable via :

  | Variable d'environnement            | Défaut  | But                                                               |
  | ----------------------------------- | ------- | ----------------------------------------------------------------- |
  | `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` | `60000` | Intervalle de rinçage en millisecondes.                           |
  | `OMNIROUTE_SPEND_MAX_BUFFER_SIZE`   | `1000`  | Nombre maximal d'entrées mises en mémoire tampon avant le vidage. |

Les coûts préfèrent les frais exacts déclarés par le fournisseur (`provider_cost_usd`), puis un instantané de la demande au prix du catalogue (`calculated_cost_usd`), puis une retarification symbolique à partir du catalogue actuel. Les coûts stockés ne sont pas facturés à nouveau via leur nombre de jetons. Les anciennes lignes réservées aux jetons changent toujours lorsque leur prix catalogue change.

### OCR et intégrations

- Les requêtes `/v1/ocr` réussies utilisent `usage_info.pages_processed` en amont, et non la plage de pages demandée ou le nombre d'objets de page renvoyés. L'estimation est de pages × `ocr_cost_per_page` ( USD/page absolu,** pas** USD/million).
- Les demandes avec des annotations de document ou de cadre de délimitation nécessitent un tarif `ocr_cost_per_annotated_page` distinct. Sans cela, le coût reste inconnu ; le tarif ordinaire OCR ne s’y substitue pas silencieusement.
- LiteLLM sync mappe son champ `annotation_cost_per_page` en amont dans `ocr_cost_per_annotated_page`, en conservant la valeur absolue USD/page et les entrées d'annotation uniquement, y compris le zéro explicite. Un champ canonique fourni est prioritaire ; les valeurs d'alias non valides sont ignorées. Les remplacements de prix utilisateur conservent leur priorité normale. Voir [les clés de tarification OCR de LiteLLM](https://docs.litellm.ai/docs/providers/mistral_batches#batch-ocr-cost-tracking).
- L'utilisation OCR stocke le nombre de pages, le prix unitaire, le coût USD calculé, la clé API et la connexion sélectionnée. Les pages ne sont jamais représentées comme des jetons. Les journaux d'appels contiennent des métadonnées de facturation, pas le document URLs, les octets PDF ou le texte extrait.
- Les requêtes `/v1/embeddings` réussies enregistrent une ligne d'utilisation par lot physique, y compris des lots distincts terminés dans la même milliseconde. Les frais signalés par le fournisseur ont priorité sur les estimations de jetons ; Les emballages combo n’ajoutent pas de frais.
- L'historique d'utilisation, l'analyse des coûts, les fenêtres provider/account, les limites de dépenses des clés API, le grand livre des coûts des demandes et les cumuls d'utilisation quotidienne incluent ces frais. Les clés sans journal conservent la comptabilité numérique sans conserver le texte source.
- Les utilisations ou tarifs manquants sont** inconnu** , pas gratuit : l'en-tête de coût de réponse est omis et la politique d'utilisation non tarifée existante s'applique aux clés API limitées. Les taux zéro explicitement configurés restent une utilisation valable sans coût.

Il s’agit d’une comptabilité prospective uniquement. Les anciens appels OCR/embedding qui n'ont jamais écrit d'historique d'utilisation ne peuvent pas être reconstruits à partir de cette migration. Les estimations du catalogue sont des estimations USD, pas une facture, et n'incluent pas la conversion de devises, les taxes ou les remises.

### Discours et images

- Les tentatives réussies de génération d'images `/v1/audio/transcriptions`, `/v1/audio/speech` et partagent une comptabilité numérique. Les appels directs et combinés portent la clé API de l'appelant et la connexion sélectionnée ; un wrapper combo n’ajoute jamais de deuxième débit.
- USD signalé par le fournisseur l'emporte sur une estimation de catalogue, y compris des frais explicites nuls. OpenRouter JSON de `usage.cost` est normalisé en `cost_usd`. Sinon, les jetons mesurés utilisent les prix des jetons, les secondes de transcription utilisent les prix à la seconde, la saisie vocale utilise le nombre de caractères Unicode et les images à prix forfaitaire utilisent le nombre réellement renvoyé, et non le `n` demandé.
- Le binaire OpenRouter TTS n'a pas de corps d'utilisation JSON. Une fois l'audio terminé ou l'appelant annulé, OmniRoute interroge sa génération ID sur le** même** origine OpenRouter configurée. Une requête EU ne revient jamais à l'origine globale. Il s'agit d'une recherche limitée en lecture seule ; la synthèse n’est pas retentée pour la comptabilité. Les enregistrements de facturation peuvent apparaître une fois l'audio terminé : les tentatives de recherche s'exécutent en arrière-plan pendant environ 52 secondes, y compris les délais du réseau.
- Au cours de cette recherche, la réponse audio a `X-OmniRoute-Cost-Status: pending` et aucun en-tête de coût de réponse. Son montant final apparaît dans l'historique d'utilisation, les analyses et le grand livre après rapprochement. Si les métadonnées ne sont pas disponibles, un instantané de tarif configuré est utilisé ; sinon le coût reste inconnu.
- Les secondes, les caractères et les images ont des champs d'unité de facturation distincts, jamais de faux comptes de jetons. La comptabilité ne conserve que l'utilisation numérique, pas le texte vocal, les transcriptions ou les octets d'image. Les exemptions existantes pour les images non tarifées restent inchangées : un tarif d'image véritablement manquant ne verrouille pas à nouveau une clé limitée, et la réponse omet l'en-tête de coût plutôt que de déclarer l'appel gratuit. Un échec de magasin de tarification conserve toujours des preuves d'utilisation pour l'application de la fermeture en cas d'échec.

Aucune charge historique speech/image n’est inventée ou comblée. La facturation du fournisseur reste la référence pour les factures et pour les appels dont le tarif n'a pas été signalé.

---

## Tableau de bord : la page Coûts

Le** Frais** la page vit sur `/dashboard/costs` (`src/app/(dashboard)/dashboard/costs/`). Sa vue principale est la** Aperçu des coûts** tab (`src/app/(dashboard)/dashboard/costs/CostOverviewTab.tsx`), qui charge tout depuis `GET /api/usage/analytics`.

Ce que cela montre :

- **Dépenser des tuiles** — dépenses estimées pour _Aujourd'hui (1j)_, _7d_, _30d_ et la fenêtre sélectionnée. Sélecteur de plage : `7d`, `30d`, `90d`, `all`.
- **Statistiques principales** Demandes — dans la fenêtre, fournisseurs actifs, modèles actifs, coût moyen par demande.
- **Explorateur de coûts** — une table sortable/filterable regroupée par** fournisseur** ,** modèle** ,** clé API** ,** compte** , ou** niveau de service** , avec le coût, les requêtes, les jetons, le cost/request moyen et la part du total %.
- **Utilisation des jetons** — total / jetons d'entrée / sortie et rapport entrée: sortie.
- **Efficacité du routage** Nombre de solutions de repli —, taux de repli et couverture du modèle demandé.
- **Prévisions mensuelles** — les dépenses de ce mois jusqu'à présent, plus la moyenne quotidienne récente pour chaque jour restant dans le mois.
- **Comparaison des périodes** — % de changement entre la première et la seconde moitié de la fenêtre.
- **Graphiques** Tendance des coûts quotidiens —, part des fournisseurs (gâteau), principaux fournisseurs, meilleurs modèles, coût par clé API, coût par compte, modèle d'utilisation hebdomadaire et carte thermique des activités.
- **Exporter** — télécharger la fenêtre actuelle en tant que**CSV** ou**JSON** (les boutons apparaissent dès qu'il y a des données à coût non nul).

Lorsqu'il n'y a pas de trafic tarifé, les lignes s'affichent sous la forme d'une étiquette « Legacy / Free » au lieu de `$0`, reflétant le modèle de suivi des économies.

### Sous-pages Coûts associés

La zone Coûts héberge également (le tout sous `/dashboard/costs/`) :

- **Tarifs** (`/dashboard/costs/pricing`) — affiche et remplace les prix par modèle (affiche l'onglet Tarification partagé).
- **Budget** (`/dashboard/costs/budget`) — définit les limites de dépenses par portée (rend l'onglet Budget partagé).
- **Partage des quotas** (`/dashboard/costs/quota-share`) Pools à quota partagé — et vues du taux de combustion.

---

## points de terminaison API

Tous ces éléments nécessitent une authentification de gestion (loopback/JWT, via `requireManagementAuth`), sauf indication contraire.

### Analyse de l'utilisation et des coûts

| Méthode | Point de terminaison     | But                                                                                                                                                                                    |
| ------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`   | `/api/usage/analytics`   | Analyse cost/usage complète : résumé, tendance quotidienne, par provider/model/API key/account/tier. Requête : `range`, `startDate`, `endDate`, `apiKeyIds`, `billingType`, `presets`. |
| `GET`   | `/api/usage/utilization` | Utilisation des quotas par fournisseur au fil du temps. Requête : `range` (`1h`/`24h`/`7d`/`30d`), `provider`.                                                                         |
| `GET`   | `/api/usage/history`     | Lignes de l'historique d'utilisation brute.                                                                                                                                            |
| `GET`   | `/api/usage/call-logs`   | Journaux d'appels par requête (modèle, jetons, coût, latence, statut).                                                                                                                 |
| `GET`   | `/api/usage/quota`       | Statut du quota du fournisseur.                                                                                                                                                        |
| `GET`   | `/api/usage/proxy-logs`  | Journaux de demandes de proxy.                                                                                                                                                         |

`billingType` est `all` (par défaut), `api` ou `subscription`, et la page Analytics propose le même choix. `subscription` couvre les forfaits, les sessions Web, les connexions OAuth et ClinePass. `api` couvre tout le reste, y compris Cline et Kilo Code, qui dépensent des crédits prépayés même après votre connexion. Les jours archivés ne conservent aucune connexion, ils sont donc classés uniquement par fournisseur : le trafic provenant d'une clé API sur Codex compte comme `api` jusqu'à ce que sa journée soit archivée, et comme `subscription` après cela.

### Budgets

| Méthode | Point de terminaison     | But                                                                                                          |
| ------- | ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `GET`   | `/api/usage/budget`      | Récapitulatif des coûts, vérification du budget + pour une clé API (paramètre de requête `apiKeyId` requis). |
| `POST`  | `/api/usage/budget`      | Définir daily/weekly/monthly USD limite le seuil d'avertissement + pour une clé API.                         |
| `GET`   | `/api/usage/budget/bulk` | Résumés budgétaires groupés sur les clés API.                                                                |

> Le budget API est défini par** clé API** (`apiKeyId`). Les limites renvoyées par `GET /api/usage/budget` incluent `dailyLimitUsd`, `weeklyLimitUsd`, `monthlyLimitUsd`, a `warningThreshold` et les totaux cumulés (`totalCostToday`, `totalCostMonth`,…).

### Tarifs

| Méthode  | Point de terminaison    | But                                                                                                                                                                                          |
| -------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`    | `/api/pricing`          | Tarification fusionnée à cinq niveaux (utilisateur, catalogue de fournisseurs, models.dev, LiteLLM, valeurs par défaut). `?includeSources=1` renvoie `pricing` + `sourceMap`.                |
| `PATCH`  | `/api/pricing`          | Remplacer le prix pour `{ provider: { model: { input, output, cached, … } } }`.                                                                                                              |
| `DELETE` | `/api/pricing`          | Supprimer les remplacements de prix utilisateur (éventuellement limités à `?provider=&model=`) ; les taux synchronisés ou les valeurs par défaut intégrées restent comme solutions de repli. |
| `GET`    | `/api/pricing/defaults` | Afficher les taux de repli per-1M par défaut.                                                                                                                                                |
| `GET`    | `/api/pricing/models`   | Prix indiqués par modèle.                                                                                                                                                                    |
| `POST`   | `/api/pricing/sync`     | Déclenchez une synchronisation manuelle à partir de sources externes (LiteLLM).                                                                                                              |
| `GET`    | `/api/pricing/sync`     | État de synchronisation actuel.                                                                                                                                                              |
| `DELETE` | `/api/pricing/sync`     | Effacer uniquement la tarification synchronisée avec LiteLLM (`pricing_synced`) ; Les données models.dev sont distinctes.                                                                    |

### Autres paramètres liés aux coûts

| Méthode | Point de terminaison          | But                                                                                       |
| ------- | ----------------------------- | ----------------------------------------------------------------------------------------- |
| `GET`   | `/api/free-tier/summary`      | Totaux des jetons du modèle gratuit, utilisés ce mois-ci et allocation gratuite restante. |
| `GET`   | `/api/quota/pools/[id]/usage` | Utilisation pour un pool à quota partagé.                                                 |

---

## CLI

OmniRoute de CLI expose les commandes de coût, d'utilisation et de tarification (enregistrées dans [`bin/cli/commands/registry.mjs`](../../bin/cli/commands/registry.mjs) ).

### `omniroute cost`

Un rapport de coûts regroupé à partir de `/api/usage/analytics`.

```bash
omniroute cost                          # last 30d, grouped by provider
omniroute cost --period 7d              # last 7 days
omniroute cost --group-by model         # group by provider | model | combo | api-key | day
omniroute cost --since 2026-06-01 --until 2026-06-13
omniroute cost --api-key <name-or-id> --limit 50
```

`--since` et `--until` prennent une date ou un horodatage UTC tel que `2026-06-13T12:00:00Z`. Une date seule dans `--until` inclut cette journée entière, dans UTC: `--until 2026-06-13` s'étend jusqu'à la fin du 13 juin. Le paramètre `endDate` de `/api/usage/analytics` et `/api/usage/requests-by-provider-date` fonctionne de la même manière.

Colonnes : groupe, demandes, jetons in/out, coût (USD) et % du total. Une ligne de total général est imprimée à la fin (supprimée avec `--quiet` ou `--output json`).

`--group-by combo` lit le journal des appels, il couvre donc uniquement les demandes qui ont suivi un combo et sont toujours dans la conservation du journal des appels.

### `omniroute usage`

```bash
omniroute usage analytics --period 30d [--provider <id>]   # per-provider cost summary
omniroute usage logs [--limit 100] [--follow] [--api-key <name-or-id>] [--search <q>]
omniroute usage quota [--provider <id>] [--check]
omniroute usage agy [--json]
omniroute usage utilization
omniroute usage history [--limit 100]
omniroute usage proxy-logs [--limit 100]

# Budgets: each one belongs to an API key, <key> is its name or ID
omniroute usage budget list
omniroute usage budget get [key]
omniroute usage budget set <amount> --scope <key> [--period daily|weekly|monthly]
omniroute usage budget reset <key> [--yes]   # removes every limit, asks first without --yes
```

Exécutez `omniroute usage agy` sur la machine sur laquelle vous vous connectez à Antigravity CLI. Il transmet [le rapport de quota natif](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.22) de `agy usage`. `--json` et `--output json` renvoient tous deux la réponse JSON native. Le rapport appartient au compte connecté à ce CLI local. Pour les soldes créditeurs achetés, ouvrez le [panneau `/credits`](https://antigravity.google/docs/cli/commands/credits/) natif. L'utilisation du crédit est facultative. Activez [`useG1Credits`](https://antigravity.google/docs/cli/credits/#settings-configuration) dans les paramètres Antigravity CLI pour qu'un compte personnel éligible puisse dépenser des crédits une fois le quota de votre plan épuisé.

### `omniroute pricing`

```bash
omniroute pricing list [--provider <p>] [--model <m>] [--limit 200]
omniroute pricing get <model>
omniroute pricing sync [--provider <p>] [--force]   # POST /api/pricing/sync
omniroute pricing diff [--model <m>]
omniroute pricing defaults show
omniroute pricing defaults set [--input <p>] [--output-price <p>] [--cache-read <p>] [--cache-write <p>]
```

> `pricing list` correspond à `--provider` par identifiant ou alias et `--model` par partie de l'identifiant du modèle. `pricing diff` imprime uniquement les prix que vous avez modifiés, à côté du prix en amont.
>
> `pricing defaults show` lit `GET /api/pricing/defaults`. Pour modifier les prix de modèles individuels, utilisez le** Tarifs** page de tableau de bord ou `PATCH /api/pricing`.

---

## Dépannage

- **Tous les coûts affichent 0 $ / « Legacy / Free ».** Les modèles utilisés ne disposent d’aucune entrée tarifaire.
  Activez la synchronisation externe (`PRICING_SYNC_ENABLED=true`) et exécutez `omniroute pricing sync`, ou
  définissez les prix manuellement via la page Tarification / `PATCH /api/pricing`.
- **Le prix d’un modèle historique est incorrect.** Corrigez le prix (par remplacement ou resynchronisation) — le coût est
  recalculé à partir du nombre de jetons à chaque lecture des données analytiques, les estimations sont donc mises à jour rétroactivement.
- **Les dépenses sont actualisées avec un décalage par rapport au temps réel.** Les dépenses par clé sont traitées par lots ; réduisez
  `OMNIROUTE_SPEND_FLUSH_INTERVAL_MS` si vous avez besoin de données plus récentes.

---

Pour savoir comment ces fonctionnalités s’intègrent au tableau de bord dans son ensemble, consultez le [Guide de l’utilisateur](./USER_GUIDE.md) et
la [Galerie des fonctionnalités](./FEATURES.md).

## Moins cher Inférence PAYG balance

Les limites du fournisseur peuvent afficher les montants USD disponibles et réservés du compte Cheaper Inference.

1. Ouvrez [les clés API d'inférence moins chères](https://api.cheaperinference.com/dashboard/keys) et modifiez la clé existante utilisée par OmniRoute.
2. Activer** Lire les données du compte** (`account:read`) et enregistrez. Garder** Exécuter l'inférence** activé si cette clé sert également les requêtes de modèle.
3. Dans OmniRoute, ouvrez** Quota du fournisseur Limites du fournisseur →** et rafraîchir** Inférence moins chère** . Si le fournisseur a émis une valeur de clé de remplacement, mettez à jour la connexion du fournisseur enregistrée avant d'actualiser.

La carte utilise `available_usd` dépensable pour** Disponible** et affiche toutes les retenues en vol sous** Réservé** .
