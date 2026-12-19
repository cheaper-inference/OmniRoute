# Webhooks (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Source de vérité :** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute peut déclencher des webhooks HTTP sur les événements de la plateforme. Utilisez-les pour les intégrer à Slack, PagerDuty, Datadog, aux services d'alerte internes ou à tout récepteur HTTP.

Le répartiteur signe chaque livraison avec HMAC-SHA256, réessaye en cas d'échecs transitoires, suit l'état de livraison par webhook et désactive automatiquement les points de terminaison qui continuent d'échouer.

## Événements pris en charge

Le type `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) définit les événements pris en charge :

| Événement                 | Se déclenche quand                                                                                                                                         |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Une demande proxy se termine avec succès                                                                                                                   |
| `request.failed`          | Une requête proxy échoue après tout retries/fallback                                                                                                       |
| `quota.exceeded`          | Une clé API franchit un seuil budget/quota                                                                                                                 |
| `proxy.set_aside`         | Un membre du proxy pool est mis de côté après des refus répétés (transition uniquement)                                                                    |
| `proxy.pool.exhausted`    | Chaque membre d'une portée de pool de proxy est mis de côté                                                                                                |
| `provider.reset_redeemed` | Appliquer automatiquement les réinitialisations en banque, échanger un crédit de réinitialisation ou la réinitialisation de la session hebdomadaire Claude |
| `provider.exhausted`      | Chaque compte d'un fournisseur se refroidit (au maximum une fois par fournisseur toutes les 10 minutes)                                                    |
| `connection.auth_failed`  | L'authentification d'un compte a échoué ou nécessite une réauthentification (abonnement explicite requis)                                                  |
| `token.refresh_failed`    | Une actualisation du jeton OAuth échoue pour une connexion fournisseur (abonnement explicite requis)                                                       |
| `test.ping`               | Événement synthétique utilisé par le point de terminaison du test                                                                                          |

Les abonnements acceptent `"*"` pour les événements standards. Ajoutez explicitement `"token.refresh_failed"` pour recevoir des alertes d'actualisation OAuth, y compris lors de l'abonnement avec `"*"`. Les alertes d'actualisation portent le fournisseur, la connexion ID et la classification `refresh_failed` fixe. Les informations d’identification et les détails des erreurs en amont sont exclus.

> Remarque : le répartiteur API est câblé, mais les sites d'appels de production pour certains événements non `test.ping` sont toujours en cours d'atterrissage. Vérifiez `grep dispatchEvent` pour voir quels chemins appellent actuellement le répartiteur dans votre version.

### `connection.auth_failed`

Nomme le compte (connexion) d'un pool de fournisseurs dont l'authentification a échoué, afin qu'un opérateur soit informé d'une connexion révoquée pendant que le routeur continue de servir les clients des autres comptes. Deux sources l'envoient :

- `stage: "request"`: une requête en direct a obtenu un verdict d'authentification 401/403 pour ce compte et le routeur a continué. Au maximum une fois par compte toutes les 10 minutes. Une requête dont le jeton a été actualisé à temps et dont la nouvelle tentative a réussi n'envoie rien.
- `needsReauth: true`: le statut du compte est passé à `expired` (un jeton de rafraîchissement rejeté, un jeton de rafraîchissement manquant, une connexion révoquée). Envoyé une fois par épisode, jamais dédupliqué ; `stage` est `"request"` lorsqu'une requête en direct a parqué le compte et `"refresh"` pour les actualisations en arrière-plan et les contrôles de santé. Un prestataire retraité n’est pas signalé.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` est le nom d'affichage de la connexion ou son adresse e-mail masquée. `code` est un code machine court (un code d'erreur en amont ou la classe d'erreur de OmniRoute) ; le texte libre est supprimé. La charge utile ne transporte jamais de jetons, de jetons d'actualisation ou de corps de réponse en amont.

Comme `token.refresh_failed`, cet événement n'est pas couvert par un abonnement `*` : un webhook le reçoit uniquement lorsque sa liste d'événements se nomme `connection.auth_failed`.

## Architecture

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

Le travailleur démarre avec le serveur Node.js et reprend les livraisons en attente après le redémarrage. Chaque livraison en file d'attente transporte le même `X-Webhook-Id` à toutes les tentatives. Un redémarrage après que le récepteur a accepté la demande et avant que SQLite n'enregistre le résultat peut provoquer un doublon. Les récepteurs peuvent utiliser le ID pour dédupliquer.

## Signature HMAC

Lorsqu’un webhook possède un `secret`, OmniRoute signe le corps JSON et envoie :

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <événement>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<HMAC-SHA256 hexadécimal(secret, corps)>
```

> Les noms des en-têtes utilisent le préfixe `X-Webhook-*` (et non `X-OmniRoute-*`). La valeur de la signature
> est `sha256=<hex>` — vérifiez le préfixe complet.

Si `createWebhook` est appelé sans secret, le module de base de données en génère un
(`whsec_<48 hex>`) afin que tous les webhooks soient signés par défaut.

### Vérification côté récepteur

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Effectuez toujours la vérification à partir du corps **brut** de la requête, avant toute analyse JSON.

## Politique de nouvelle tentative et d'échec

Les diffusions en file d'attente utilisent la stratégie suivante :

- Délai d'attente de 10 secondes par tentative (`AbortController`).
- HTTP 2xx compte comme un succès.
- HTTP 4xx et les destinations bloquées échouent sans réessayer. Les redirections sont vérifiées par le garde URL sortant à chaque saut.
- HTTP 5xx et les erreurs réseau sont réessayées avec une interruption exponentielle : `2^attempt * 1000 ms` (1s, 2s, 4s).
- Après quatre tentatives, la livraison est enregistrée comme échouée.
- Chaque livraison met à jour `last_triggered_at`, `last_status` et réinitialise ou incrémente `failure_count`.
- Un webhook avec `failure_count >= 10` est automatiquement désactivé.

## Base de données

Table `webhooks` (migration `011_webhooks.sql`) :

| Colonne             | Taper   | Remarques                                                  |
| ------------------- | ------- | ---------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                       |
| `url`               | TEXT    | Destination URL                                            |
| `events`            | TEXT    | tableau JSON ; `["*"]` par défaut                          |
| `secret`            | TEXT    | secret HMAC (généré automatiquement s'il n'est pas fourni) |
| `enabled`           | INT     | 0/1; la valeur par défaut est 1                            |
| `description`       | TEXT    | Étiquette humaine facultative                              |
| `created_at`        | TEXT    | `datetime('now')`                                          |
| `last_triggered_at` | TEXT    | Mis à jour à chaque tentative de livraison                 |
| `last_status`       | INT     | statut HTTP de la dernière tentative (réseau 0 = )         |
| `failure_count`     | INT     | Se réinitialise à 0 en cas de succès, + 1 en cas d'échec   |

L'historique des livraisons est conservé dans la table `webhook_deliveries` dédiée (migration `069_webhook_deliveries.sql`) lorsqu'une livraison atteint un résultat final, en plus des compteurs agrégés sur la ligne `webhooks`. La table `webhook_delivery_queue` stocke les charges utiles en attente, le nombre de tentatives et les planifications de nouvelles tentatives jusqu'à la fin. Les métadonnées de type (Slack / Discord / Telegram / custom payload transformers) ont été ajoutées par `070_webhooks_kind_metadata.sql`.

## REST API

Tous les points de terminaison nécessitent une authentification de gestion (`requireManagementAuth`).

| Point de terminaison            | Méthode | Description                                      |
| ------------------------------- | ------- | ------------------------------------------------ |
| `/api/webhooks`                 | GET     | Liste des webhooks (secrets masqués)             |
| `/api/webhooks`                 | POST    | Créer un webhook                                 |
| `/api/webhooks/[id]`            | GET     | Détail du webhook (secret total)                 |
| `/api/webhooks/[id]`            | PUT     | Mettre à jour les champs                         |
| `/api/webhooks/[id]`            | DELETE  | Retirer                                          |
| `/api/webhooks/[id]/test`       | POST    | Tirer un `test.ping` (pas de tentatives)         |
| `/api/webhooks/[id]/deliveries` | GET     | Tentatives de livraison récentes pour un webhook |
| `/api/webhooks/validate-url`    | POST    | Validation URL avant vol (garde SSRF )           |

`GET /api/webhooks` masque le secret de `<first 10 chars>...` pour éviter les fuites sur les pages de listing. Utilisez le `[id]` GET lorsque vous avez réellement besoin du secret.

### Créer un webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

Si `secret` est omis, le serveur génère un secret `whsec_<hex>` et le renvoie dans la réponse.

### Tester le webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Renvoie `{ delivered, status, error }`. Aucune tentative n'est tentée — utile pour valider rapidement que le récepteur accepte la charge utile et la signature.

## Tableau de bord

La page du tableau de bord située à l’adresse `/dashboard/webhooks` (voir
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) permet de :

- Créer/modifier des webhooks avec un sélecteur d’événements
- Afficher un indicateur d’état (actif / inactif / en erreur) basé sur `enabled`,
  `failure_count` et `last_status`
- Effectuer une livraison de test en un clic
- Activer/désactiver manuellement un webhook

## Exemples de charge utile

### demande.terminée

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### test.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Les formes de champ pour les événements non-`test.ping` sont définies par les sites d'appels qui les émettent ; traitez l'objet `data` comme compatible avec les versions ultérieures (ajoutez des champs, ne dépendez pas de l'absence).

## Bonnes pratiques

- **Vérifiez la signature à chaque livraison** à partir du corps brut — cela empêche
  les requêtes POST usurpées provenant de toute personne ayant deviné l’URL de votre webhook.
- **Répondez avec un code 2xx dans un délai d’environ 5 secondes** — le répartiteur expire après 10 s. Les
  récepteurs lents épuiseront les tentatives et augmenteront `failure_count`.
- **Rendez les gestionnaires idempotents** — les nouvelles tentatives et la sémantique de livraison
  au moins une fois impliquent que des doublons sont possibles.
- **Limitez les abonnements au strict nécessaire** — indiquez uniquement les événements que vous consommez réellement ; `"*"`
  entraînera des coûts supplémentaires sur les récepteurs que vous ne contrôlez pas.
- **Surveillez `failure_count`** — les points de terminaison sont automatiquement désactivés après 10
  échecs consécutifs ; réinitialisez-les en appelant `PUT /api/webhooks/[id]` avec `enabled: true`
  après avoir corrigé le récepteur.
- **Renouvelez régulièrement les secrets** — envoyez un nouveau `secret` avec `PUT`, déployez la nouvelle valeur
  sur le récepteur, puis confirmez son fonctionnement via le point de terminaison de test.

## Voir aussi

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — surface complète de l’API de gestion
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — sémantique du disjoncteur / délai de récupération
  pour les défaillances de fournisseurs exposées via `request.failed`
- Source : `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
