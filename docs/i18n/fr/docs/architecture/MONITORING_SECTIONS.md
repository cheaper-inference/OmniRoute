# Monitoring & Costs — Navigation Structure (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Implémenté dans le groupe B (plan 16). Voir `src/shared/constants/sidebarVisibility.ts`.

---

## Navigation de haut niveau

La barre latérale du tableau de bord (après le groupe B) comporte les sections de premier niveau suivantes, dans cet ordre :

```
Accueil
Fournisseurs
Combinaisons
Clés API
Paramètres
Analytique
Coûts          ← NOUVEAU (groupe B, plan 16)
Surveillance   ← RÉORGANISÉ (groupe B, plan 16)
...
```

---

## Section Coûts (nouveau, niveau 1)

Préfixe du chemin : `/dashboard/costs/`

| Article               | URL                                  | Description                                             |
| --------------------- | ------------------------------------ | ------------------------------------------------------- |
| Aperçu                | `/dashboard/costs`                   | Tableau de bord des coûts agrégés (déplacé d'Analytics) |
| Tarifs                | `/dashboard/costs/pricing`           | Tableau de prix par modèle                              |
| Budget                | `/dashboard/costs/budget`            | Seuils budgétaires alertes +                            |
| Partage de quotas     | `/dashboard/costs/quota-share`       | Utilisation + dans les pools de partage de quotas       |
| Configuration du plan | `/dashboard/costs/quota-share/plans` | Remplacements de forfait par fournisseur                |

**Raisonnement** : La tarification, le budget et le partage de quotas étaient auparavant sous `Monitoring > Costs Parameters`. Les déplacer vers une section dédiée de niveau supérieur les rend détectables sans naviguer dans les outils d'observabilité.

---

## Section Surveillance (réorganisée)

La section Surveillance comporte désormais **Activité en premier**, suivie de **3 sous-groupes** :

```
Surveillance
├── Activité              ← Flux chronologique (élément de premier niveau)
├── Groupe Journaux
│   ├── Journaux (tous)
│   ├── Journaux du proxy
│   └── Journaux de la console
├── Groupe Audit
│   ├── Journal d’audit
│   ├── Audit MCP
│   └── Audit A2A
└── Groupe Système
    ├── État
    └── Exécution
```

### Changements par rapport à l’ancienne structure

| Avant                                                                                             | Après                                         |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Activité = onglet dans Journaux qui affichait le Journal d’audit                                  | Activité = flux dédié (`/dashboard/activity`) |
| Groupe Paramètres de coûts dans Surveillance                                                      | Déplacé vers la section Coûts                 |
| Liste à plat : Journaux, Activité (journaux), Audit, État, Exécution, Tarification, Budget, Quota | Structure en 3 groupes + section Coûts dédiée |

---

## Journal d'activité et d'audit

Ces deux éléments sont désormais distincts :

| Dimension               | Activité (`/dashboard/activity`)                                              | Journal d'audit (`/dashboard/audit`)      |
| ----------------------- | ----------------------------------------------------------------------------- | ----------------------------------------- |
| **But**                 | Flux d'événements destiné aux utilisateurs (« ce qui s'est passé récemment ») | Journal de conformité/sécurité            |
| **Source de données**   | `GET /api/compliance/audit-log?level=high`                                    | `GET /api/compliance/audit-log?level=all` |
| **Format**              | Chronologie, regroupée par jour, verbes lisibles par l'homme, icônes +        | Tableau paginé dense, 50/page             |
| **Filtres**             | Catégorie de type d'événement                                                 | Action, gravité, acteur, plage de dates   |
| **Exporter**            | Pas disponible                                                                | exportation JSON                          |
| **Filtre d'acteur**     | Sans objet                                                                    | Filtrable par acteur                      |
| **Événements affichés** | Actions de haut niveau uniquement (liste verte)                               | Tous les événements d'audit               |

### Liste autorisée d'actions de haut niveau

Défini dans `src/lib/audit/highLevelActions.ts`. Contrôle les événements qui apparaissent dans le flux d'activité. La liste verte comprend :

- Identifiants du fournisseur créés, appliqués, mis à jour, révoqués, importés ou exportés et tentatives SSRF bloquées
- clés API créées, régénérées, supprimées, interdites, non bannies, activées ou désactivées, et modifications de la portée
- Combos qui ont perdu ou utilisent encore un modèle ayant quitté le catalogue du fournisseur, trouvés par la synchronisation des modèles. La création, la modification et la suppression d'un combo n'enregistre aucun événement
- Connexions par mot de passe, tentatives les plus échouées et déconnexion. Les événements `auth.passkey.*`, `auth.mfa.*` et `cli.connect.*` se trouvent uniquement dans le journal d'audit
- Mises à jour des paramètres, y compris celles qui ont échoué
- Webhook create/update/delete
- Pool de quotas, planification et stockage des modifications (actions `quota.*`, groupe B)
- Jetons de synchronisation créés ou révoqués et révélation d'une clé de service API

Les événements ne figurant pas dans cette liste apparaissent uniquement dans le journal d'audit.

### Ajout d'une nouvelle action de haut niveau

Modifiez `src/lib/audit/highLevelActions.ts` et ajoutez la chaîne d'action à `HIGH_LEVEL_ACTIONS`. Cela nécessite un PR (la liste est du code, non configurable par la base de données). L'icône correspondante peut être ajoutée à `src/lib/audit/activityIcons.ts`.

---

## Redirection : `/dashboard/logs/activity`

L’ancien chemin `/dashboard/logs/activity` est redirigé de façon permanente (HTTP 308) vers
`/dashboard/activity` via `permanentRedirect()` dans
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

L’identifiant historique de la barre latérale `logs-activity` est conservé dans `HIDEABLE_SIDEBAR_ITEM_IDS`
(mais supprimé de `SIDEBAR_DEFINITIONS`) afin d’éviter de rendre inutilisables les préréglages utilisateur qui
font référence à l’ancien identifiant.

---

## i18n

Espaces de noms ajoutés par le groupe B :

| Clé de l’espace de noms | Portée                                                                     |
| ----------------------- | -------------------------------------------------------------------------- |
| `sidebar.costsSection`  | Libellé de la section Coûts                                                |
| `sidebar.activity`      | Élément Activité de la barre latérale                                      |
| `sidebar.logsGroup`     | Libellé du sous-groupe Journaux                                            |
| `sidebar.systemGroup`   | Libellé du sous-groupe Système                                             |
| `sidebar.costsOverview` | Élément de vue d’ensemble des coûts                                        |
| `activity.*`            | Toutes les chaînes de la page Activité (titre, verbes, filtres, état vide) |

Les paramètres régionaux faisant autorité sont `pt-BR` et `en`. Les 40 autres paramètres régionaux utilisent
l’anglais comme solution de repli via le mécanisme de repli de `next-intl` (configuré dans `src/i18n/config.ts`).
