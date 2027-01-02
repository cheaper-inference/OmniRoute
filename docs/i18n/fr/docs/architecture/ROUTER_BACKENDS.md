# Router Backends & Embedded Services — architecture contract (ADR) (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Statut:** Accepté ·** Contexte:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Contracter:** `domain/routing/routerBackends.ts` (le code — du registre tapé arrive avec [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Ce ADR précise comment les moteurs compatibles `ts` (natif), `bifrost`, `cliproxy`, `9router` et VibeProxy sont liés les uns aux autres, afin que les contributeurs arrêtent de confondre deux choses qui sont architecturalement distinctes. Il documente le registre typé introduit par le travail de registre du routeur-backend comme source unique de vérité pour ce modèle.

## La distinction fondamentale — deux axes orthogonaux

Le rôle d'un moteur est décrit selon **deux axes indépendants**, encodés conjointement dans le `RouterBackendDefinition` du registre :

1. **Cycle de vie** (`RouterBackendLifecycle`) — _comment le moteur s'exécute_ :
   - `in-process` — s'exécute au sein du processus Node d'OmniRoute (le pipeline TS natif).
   - `supervised` — un processus enfant local qu'OmniRoute installe, démarre, arrête et dont il vérifie l'état via `ServiceSupervisor`, puis qu'il utilise comme connexion de fournisseur.
   - `external` — un point de terminaison HTTP vers lequel OmniRoute distribue les requêtes, mais qu'il ne gère **pas** (configuré à l'aide d'une URL de base définie par une variable d'environnement).
   - `disabled` — enregistré, mais non sélectionnable.
2. **Axe de sélection** (backend de routage du relais) — _si le relais lui transmet les requêtes_ :
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` dans
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

L'erreur à éviter consiste à traiter « service embarqué » et « backend de routage » comme une seule et même liste. Ce n'est pas le cas. Un moteur `supervised` (9router/cliproxy) est une **connexion de fournisseur utilisée par le pipeline natif**, et non un backend alternatif de distribution du relais. `bifrost` est l'inverse : un backend de distribution du relais qui, historiquement, était uniquement `external`.

## Le registre — une source unique de vérité

Le contrat `domain/routing/routerBackends.ts` (le code atterrit avec [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) déclare chaque moteur une fois, avec son cycle de vie, ses capacités, son identité de service, son port par défaut, sa configuration d'intégrité et sa prise en charge de la télémétrie. Les consommateurs recherchent les moteurs via `getRouterBackend(id)`, `listRouterBackends()` et `listRouterBackendsByCapability(cap)` au lieu de créer un boîtier spécial pour chaque side-car.

| Back-end    | Cycle de vie | Service (axe A) | Backend de relais (axe B)  | Santé         | Port par défaut |
| ----------- | ------------ | --------------- | -------------------------- | ------------- | --------------- |
| `ts`        | `in-process` | —               | `ts` (natif)               | —             | —               |
| `bifrost`   | `external`¹  | —¹              | `bifrost` / `auto`         | `/health`     | —               |
| `cliproxy`  | `supervised` | `cliproxy`      | — (fournisseur)            | `/v1/models`  | 8317            |
| `9router`   | `supervised` | `9router`       | — (fournisseur)            | `/api/health` | 20130           |
| `vibeproxy` | `external`   | —               | — (adaptateur fournisseur) | `/v1/models`  | —               |

¹ La promotion de Bifrost vers un service intégré `supervised` (installable/startable from `/api/services/bifrost/`) est suivie dans [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; jusqu'à sa fusion, Bifrost est `external` -only (accessible uniquement via `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) permet aux appelants de filtrer en fonction de ce qu'un moteur peut réellement faire plutôt que de coder en dur les branches par identifiant.

## Services embarqués Axis A — (côté processus supervisé)

- **Registre des processus supervisés :** `src/lib/services/bootstrap.ts` `SERVICES[]` (aujourd'hui : `9router`, `cliproxy`).
- **Propriétaire du cycle de vie :** `src/lib/services/ServiceSupervisor.ts` — `start()` engendre l'enfant, se lance sur `waitForHealthy()`, tape stdout/stderr dans un tampon en anneau ; `stop()` SIGTERM→SIGKILL; le tout sérialisé sous une serrure.
- **Union d'État** (`src/lib/services/types.ts`) : `not_installed | stopped | starting | running | stopping | error`, plus un `HealthState = healthy | unhealthy | unknown` orthogonal.
- **Pourquoi un processus séparé (pas un SDK in-proc) ?** L'isolation des processus est ce qui rend install/start/stop/health/logs contrôlable indépendamment par side-car et permet au spawn-guard de bouclage de s'appliquer. La modélisation d'un adaptateur in-proc est un travail futur — l'indicateur de capacité `native-hot-path` est l'endroit où cela serait exprimé.

### Contrat de parcours de vie (`/api/services/<tool>/…`)

Les codes d'état sont**state/verb/path-specific par conception** — c'est le contrat, pas une incohérence :

| Appel                                  | Condition                                 | Statut                               |
| -------------------------------------- | ----------------------------------------- | ------------------------------------ |
| `POST .../start`                       | service `not_installed`                   | **409** (condition préalable)        |
| `POST .../stop`                        | déjà arrêté                               | **200** (idempotent sans opération)  |
| `GET .../status`                       | OK                                        | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`                       | échec d'apparition                        | **503** (transitoire)                |
| `GET .../status`, `.../stop`           | erreur non détectée                       | **500**                              |
| `GET /api/services/<x>/logs`           | outil inconnu `<x>`                       | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`            | `X-Reveal-Confirm: yes` manquant          | **403** (9routeur uniquement)        |
| **n'importe lequel** `/api/services/*` | l'appelant n'est pas loopback/private-LAN | **403 LOCAL_ONLY**                   |

Tous les corps d'erreur sont façonnés par `createErrorResponse()` → `{ error: { message, type }, requestId }`, où `type` est dérivé du statut (`500→server_error`, `404→not_found`, `409→conflict`, else `invalid_request`) et est le discriminateur exploitable par la machine. Les messages sont pré-assainis (`sanitizeErrorMessage()`, Hard Rule #12).

**La garde de bouclage** est la source la plus courante d'un `403`: `/api/services/` est dans `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) et `src/server/authz/policies/management.ts` rejette tout appelant sans bouclage/non-LAN privé** avant l'authentification** , car ces routes génèrent des processus enfants (Règles strictes 15 et 17). Les atteindre via un tunnel public est `403` par conception.

## Backend de routage de relais — l'axe B (côté expédition)

Le chemin du proxy relais `/api/v1/relay/chat/completions` sélectionne un backend de répartition. `/v1/chat/completions` et `/v1/messages` lisent le même paramètre via `src/shared/services/bifrost/bifrostRouting.ts` et conservent certaines requêtes sur le pipeline natif : voir [Points de terminaison Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Sélection** (`resolveRelayRoutingBackend`) : une seule bascule d'environnement globale — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. S'il n'est pas défini, `auto` lorsque Bifrost est configuré + activé, sinon `ts`.
- **Comportement:**
  - `bifrost` (forcé) : échec du Bifrost → hard `502`, pas de repli. Une requête qui reste native (un commutateur de rédaction est activé, sinon le garde de l'agent refuserait le client) est servie par le pipeline natif.
  - `auto`: essayez Bifrost, sur failure/cooldown passez silencieusement au mode natif.
  - `ts` / post-fallback : le pipeline natif `open-sse` translator/executor.
- **Refroidir:** par-`baseUrl` échec de refroidissement dans `bifrostCooldown.ts`.

La sélection est** tout ou rien au niveau relais aujourd'hui** — il n'y a pas d'échange de moteur par fournisseur ou par demande sur `release/v3.8.43`. La porte par requête est ajoutée par le travail de manifeste side-car ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), qui permet `auto` d'acheminer uniquement les fournisseurs éligibles au manifeste via Bifrost.

## Intégration au tableau de bord

Le tableau de bord des services interroge `GET /api/services/<tool>/status` toutes les 5 s via
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
qui renvoie `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Il n’existe aucun fournisseur partagé de contexte de disponibilité —
chaque composant appelle le hook pour chaque outil. Lorsque `!res.ok`, le hook affiche actuellement
un simple `HTTP <status>` ; l’association du champ `error.type` à une explication compréhensible
constitue une amélioration UX suivie, et non une modification du contrat.

## Conséquences

- Les nouveaux moteurs s’enregistrent une seule fois dans `ROUTER_BACKENDS` ; les consommateurs y accèdent grâce aux requêtes
  de capacités, sans ajouter de nouvelles branches propres à chaque identifiant.
- La question « S’agit-il d’un service ou d’un backend de routage ? » trouve sa réponse dans le champ `lifecycle`, et non
  dans la liste où un identifiant se trouve apparaître.
- La supervision de Bifrost (#5817) et la migration du chemin critique natif (#5670) s’appuient sur ce
  contrat partagé au lieu de traiter chaque side-car comme un cas particulier.
