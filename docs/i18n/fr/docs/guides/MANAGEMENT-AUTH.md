# Management Authentication (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/MANAGEMENT-AUTH.md) · 🇪🇹 [am](../../../am/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇦 [ar](../../../ar/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇿 [az](../../../az/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇬 [bg](../../../bg/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇩 [bn](../../../bn/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇦 [bs](../../../bs/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇿 [cs](../../../cs/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇰 [da](../../../da/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇪 [de](../../../de/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇷 [el](../../../el/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇸 [es](../../../es/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇪 [et](../../../et/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇷 [fa](../../../fa/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇮 [fi](../../../fi/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇪 [ga](../../../ga/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [gu](../../../gu/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ha](../../../ha/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇱 [he](../../../he/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [hi](../../../hi/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇷 [hr](../../../hr/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇺 [hu](../../../hu/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇲 [hy](../../../hy/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇩 [id](../../../id/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ig](../../../ig/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇹 [it](../../../it/docs/guides/MANAGEMENT-AUTH.md) · 🇯🇵 [ja](../../../ja/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇪 [ka](../../../ka/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇭 [km](../../../km/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [kn](../../../kn/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇷 [ko](../../../ko/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇹 [lt](../../../lt/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇻 [lv](../../../lv/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ml](../../../ml/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [mr](../../../mr/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇾 [ms](../../../ms/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇹 [mt](../../../mt/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇲 [my](../../../my/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇵 [ne](../../../ne/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇱 [nl](../../../nl/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇴 [no](../../../no/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [or](../../../or/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [pa](../../../pa/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇭 [phi](../../../phi/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇱 [pl](../../../pl/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇹 [pt](../../../pt/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇴 [ro](../../../ro/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇺 [ru](../../../ru/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇰 [si](../../../si/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇰 [sk](../../../sk/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇮 [sl](../../../sl/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇸 [sr](../../../sr/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇪 [sv](../../../sv/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇪 [sw](../../../sw/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ta](../../../ta/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [te](../../../te/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇭 [th](../../../th/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇷 [tr](../../../tr/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇰 [ur](../../../ur/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇿 [uz](../../../uz/docs/guides/MANAGEMENT-AUTH.md) · 🇻🇳 [vi](../../../vi/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [yo](../../../yo/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/MANAGEMENT-AUTH.md)

---

OmniRoute dispose de **quatre familles d'identifiants** qui peuvent autoriser les routes de gestion.
Elles ne sont pas interchangeables. Les clés API d'inférence (`sk-…`) ne gèrent **pas** le
serveur, sauf si elles ont été explicitement autorisées avec la portée `manage` ou `admin`.

Implémentation canonique : `src/lib/api/requireManagementAuth.ts`.

| Identifiant                    | Forme typique                          | Créé où                                                | Utilisation prévue                  | Capacité de gestion                                                                                       |
| :----------------------------- | :------------------------------------- | :----------------------------------------------------- | :---------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| Session JWT du tableau de bord | cookie `auth_token`                    | Connexion au tableau de bord                           | Interface utilisateur du navigateur | Gestion complète du tableau de bord, soumise aux règles CSRF, de localité et de routes toujours protégées |
| Jeton machine-id CLI           | interne / local                        | Démarrage CLI (`omniroute` sur la même machine)        | CLI locale                          | Gestion locale uniquement                                                                                 |
| Jeton d'accès scopé            | `oma_live_…`                           | **Paramètres → Jetons d'accès** ou `omniroute connect` | CLI distante et API de gestion      | Doit satisfaire la portée `read`, `write` ou `admin` requise par la route                                 |
| Clé API d'inférence            | `sk-…` (et autres préfixes de clé API) | **Gestionnaire d'API / Clés API**                      | inférence `/v1/*`                   | **Aucune** sauf si les métadonnées de la clé incluent `manage` ou `admin`                                 |

Les identifiants `oma_` sont des identifiants de gestion/CLI. Ce ne sont **pas** des clés API d'inférence.

Si la connexion/authentification par clé API est désactivée pour le serveur, certaines routes de gestion peuvent
accepter des appels non authentifiés. Les routes locales uniquement et toujours protégées appliquent toujours
leurs propres règles. La présentation de l'un de ces identifiants n'est donc pas universellement
obligatoire, et en posséder un n'est pas universellement suffisant sans la portée et la localité de route requises.

Lié : [Mode distant](./REMOTE-MODE.md) (comment `oma_live_…` est généré pour une CLI distante).

---

## Matrices de portée

Les étendues de gestion des clés API et les étendues des jetons d’accès sont des vocabulaires différents. Les portées de l'outil MCP sont un troisième vocabulaire, vérifié avec `scopeMatches` plutôt qu'avec l'une ou l'autre fonction dans les tableaux ci-dessous. Côte à côte : [trois espaces de noms de portée](../frameworks/MCP-SERVER.md#three-scope-namespaces).

### Portées du jeton d'accès (`oma_live_…`)

| Portée  | Opérations typiques                                                            |
| ------- | ------------------------------------------------------------------------------ |
| `read`  | List/status GETs que le jeton est autorisé à voir                              |
| `write` | Mutations (create/update/delete) sous l'administrateur                         |
| `admin` | Jeton CLI /connect à distance complet (mot de passe d'amorçage par défaut ici) |

Un jeton avec `read` ne peut pas appeler une route `write`. Forme du message d'exécution : `Access token scope '<have>' is insufficient; '<need>' required.`

Ces changements nécessitent `admin` (`src/server/authz/accessScopes.ts` a la liste complète) :

- connexions de fournisseur (`/api/providers`) et nœuds de fournisseur personnalisés (`/api/provider-nodes`) ;
- clés API (`/api/keys`);
- configuration CLI écrite sur l'hôte du serveur (`/api/cli-tools/apply`, `guide-settings`, `hermes-agent-settings` et `backups`) ;
- une nouvelle adresse pour un proxy ou une destination d'exportation de journaux qui conserve ses informations d'identification enregistrées. Avec `write`, envoyez à nouveau les informations d'identification dans la même demande. Un relais garde toujours son jeton, donc une nouvelle adresse a besoin `admin`.

### Portées de gestion des clés API

| Portée   | Signification                                                            |
| -------- | ------------------------------------------------------------------------ |
| (aucun)  | Inférence seulement. Les routes de gestion renvoient 403.                |
| `manage` | Gestion API (même porte que la branche clé API `requireManagementAuth` ) |
| `admin`  | Satisfait également `hasManageScope` (traité comme capable de gestion)   |

Activez `manage` sur la clé dans API Keys / API Manager UI. Ne réutilisez pas une clé client de chat pour l’automatisation, sauf si vous avez délibérément accordé cette portée.

---

## Création et révocation

### Session JWT du tableau de bord

1. Ouvrez `/login`, puis connectez-vous avec le mot de passe de gestion (`INITIAL_PASSWORD` au premier démarrage).
2. Le cookie `auth_token` est HttpOnly. Le tableau de bord Web l’utilise automatiquement.
3. Déconnectez-vous via `/api/auth/logout`. Il n’existe aucun secret de longue durée à copier.

### Jeton d’identifiant machine de la CLI

1. Exécutez `omniroute` sur le **même hôte** que le serveur (boucle locale).
2. La CLI initialise un jeton d’identifiant machine sous `~/.omniroute/` (chmod 600).
3. Cela ne fonctionne **pas** depuis une autre machine. Utilisez un jeton d’accès pour une CLI distante.

### Jeton d’accès avec portée (`oma_live_…`)

1. Tableau de bord : **Paramètres → Jetons d’accès** → créer (nom + portée). **Le secret n’est affiché qu’une seule fois.**
2. Ou via la CLI : `omniroute connect <host>` (mot de passe → jeton). Consultez [Mode distant](./REMOTE-MODE.md).
3. En-tête : `Authorization: Bearer oma_live_…`
4. Révoquez-le depuis la même page Jetons d’accès (ou supprimez le contexte de la CLI).
5. Le serveur ne stocke qu’un condensat. Traitez le texte en clair comme un mot de passe.

### Clé d’API avec portée de gestion

1. Tableau de bord : **Gestionnaire d’API / Clés d’API** → créez ou modifiez une clé → activez `manage` (ou `admin`).
2. En-tête : `Authorization: Bearer sk-…` (le préfixe réel de la clé).
3. Révoquez la clé ou retirez-lui la portée `manage` dans la même interface.
4. Pour appliquer le principe du moindre privilège à une automatisation qui n’utilise pas la CLI : préférez un jeton d’accès `read` pour les tâches limitées aux requêtes GET ; n’utilisez `manage` sur une clé d’API que lorsque l’appelant doit également communiquer avec `/v1` et l’API de gestion.

---

## Format de l’en-tête

```http
Authorization: Bearer oma_live_<secret>
Authorization: Bearer sk-<secret>
Cookie: auth_token=<dashboard-jwt>
```

Ne placez pas les identifiants de gestion dans le chemin de l’URL ni dans la chaîne de requête. L’authentification de gestion s’effectue uniquement par en-tête ou cookie.

---

## Exemples à copier-coller

Lecture seule (lister les fournisseurs). Utilisez un jeton d’accès `read` :

```bash
curl -sS "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<read-token>"
```

Modification (créer une connexion à un fournisseur). Utilisez un jeton d’accès `write`/`admin` ou une clé API dotée du périmètre `manage` :

```bash
curl -sS -X POST "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<write-or-admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","apiKey":"<upstream-key>"}'
```

Inférence (hors gestion). Clé API ordinaire, sans périmètre `manage` requis :

```bash
curl -sS "$OMNIROUTE_URL/v1/models" \
  -H "Authorization: Bearer sk-<inference-key>"
```

---

## Erreurs d'exécution actuelles (ne font pas écho aux secrets)

| Situation                                           | Statut typique | Message (assaini)                                                    |
| --------------------------------------------------- | -------------- | -------------------------------------------------------------------- |
| Aucune information d'identification                 | 401            | `Authentication required`                                            |
| Invalid/expired `oma_live_…`                        | 401            | `Invalid or expired access token`                                    |
| Clé API valide sans `manage`/`admin`                | 403            | `API key lacks 'manage' scope. Enable it in the API Keys dashboard.` |
| Clé API ordinaire invalide sur une route de gestion | 403            | `Invalid management token`                                           |
| Portée du jeton d'accès trop faible                 | 403            | `Access token scope '<have>' is insufficient; '<need>' required.`    |

"Jeton de gestion invalide" signifie que le porteur était** pas** accepté comme titre de gestion. C'est le cas** pas** vous dire quelle famille créer. Utilisez le tableau ci-dessus : les clés d'inférence nécessitent une portée `manage` ; CLI distant a besoin `oma_live_…`; le tableau de bord utilise le cookie de session.

---

## Choix recommandé du moindre privilège

| Appelant                                                            | Utilisation                                             |
| :------------------------------------------------------------------ | :------------------------------------------------------ |
| Navigateur                                                          | Session du tableau de bord                              |
| CLI sur l'hôte du serveur                                           | Jeton de machine                                        |
| CLI sur un ordinateur portable communiquant avec un serveur distant | `oma_live_…` depuis `omniroute connect`                 |
| CI / scripts (gestion uniquement)                                   | `oma_live_…` avec la portée la plus restreinte possible |
| CI qui doit appeler à la fois `/v1` et `/api`                       | Clé API avec `manage` **ou** deux identifiants          |
