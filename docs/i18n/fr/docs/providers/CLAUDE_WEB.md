# Providers — Claude Web (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` envoie des requêtes de discussion au format OpenAI via une session de navigateur `claude.ai` authentifiée. L'exécuteur normalise le cookie fourni, résout une organisation authentifiée, prépare l'état de la conversation, sélectionne un transport direct ou par navigateur et traduit strictement la réponse SSE en amont. L'orchestration est en `open-sse/executors/claude-web.ts:320`.

> **Vous êtes nouveau sur les fournisseurs de cookies Web ?**
>
> Lire**`docs/getting-started/WEB-COOKIE-GUIDE.md`** pour le processus de configuration général, les conseils d’authentification, les limitations et le dépannage avant de suivre ce guide spécifique au fournisseur.

### Catalogue de modèles

Le registre du fournisseur expose exactement ces quatre modèles statiques IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`) :

| Modèle ID                | Nom d'affichage              |
| ------------------------ | ---------------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (Internet) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (Internet)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)        |
| `claude-3-opus-20240229` | Claude Opus 3 (web)          |

Tout autre modèle ID est refusé avec un 400 avant que quoi que ce soit soit envoyé à `claude.ai`.

> **Modèle retraité :** `claude-sonnet-4-6` n'est plus proposé par le sélecteur gratuit claude.ai (il a été répertorié comme retraité lors de la capture du 07/12/2026 et supprimé le 15/12/2026), il n'est donc pas dans le registre. Les requêtes épinglées sur `cw/claude-sonnet-4-6` renvoient désormais un 400 ; utilisez plutôt un modèle répertorié (`claude-haiku-5-5` est la valeur par défaut).

La découverte de modèles dynamiques n'est pas implémentée pour ce fournisseur. La liste ci-dessus est le catalogue d'exécution.

> [!WARNING]
> **Claude Web est un moyen pour les utilisateurs gratuits de claude.ai d'atteindre Claude, pas un moyen pour les utilisateurs payants.** Un compte payant qui l'utilise est très susceptible d'être banni définitivement pour violation des conditions d'utilisation. Pour cette raison, la liste de modèles de ce fournisseur ne contient que les modèles qu'un compte gratuit peut utiliser, plus l'Opus 3, que Claude Code ne propose pas.** Il est fortement conseillé aux utilisateurs payants d'utiliser plutôt Claude Code ou Anthropic API** , à moins qu'ils n'aient besoin de l'Opus 3.

### Résolution des informations d’identification et de l’organisation

Fournissez soit l'en-tête complet du cookie `claude.ai`, soit une valeur de session nue. Les valeurs nues sont normalisées à `sessionKey`; les autres cookies sont conservés s'ils sont fournis. L'exécuteur accepte le cookie via `cookie` ou `apiKey` et lit les valeurs facultatives `deviceId` et `orgId` à partir des données de connexion (`open-sse/executors/claude-web.ts:72`).

Si `orgId` est absent, l'exécuteur appelle `GET https://claude.ai/api/organizations` et utilise la première organisation renvoyée par la session Web Claude authentifiée (`open-sse/executors/claude-web.ts:141`). La fermeture échoue lorsqu'aucune organisation valide n'est renvoyée, signale l'autorisation de session rejetée comme 401 et distingue un défi Cloudflare d'un échec d'authentification.

### Opérations de conversation

L'objet `claude_web` facultatif de niveau supérieur est strict. Les champs inconnus sont rejetés. Ses champs acceptés sont définis dans `open-sse/executors/claude-web/session.ts:50`:

| Champ                 | Signification                                                          |
| --------------------- | ---------------------------------------------------------------------- |
| `operation`           | `completion` par défaut ; utilisez `retry` pour une nouvelle tentative |
| `conversation_id`     | UUID explicite pour une conversation existante                         |
| `parent_message_uuid` | UUID explicite pour le message de l'assistant parent                   |
| `timezone`            | Nom de fuseau horaire IANA valide                                      |
| `locale`              | Paramètres régionaux structurellement valides                          |
| `tool_states`         | Tableau d'états d'outils de compte facultatif, limité à 128 entrées    |

Les requêtes préparées utilisent l'un des deux points de terminaison en amont (`open-sse/executors/claude-web.ts:203`) :

- Un nouveau message ou un suivi sur `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Une nouvelle tentative de publication sur `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Un nouveau tour inclut `create_conversation_params`. Un suivi mis en cache ou explicitement lié inclut `parent_message_uuid` et omet `create_conversation_params`. La nouvelle tentative nécessite à la fois l’état de la conversation et du message parent et n’envoie aucune invite (`open-sse/executors/claude-web/session.ts:254`). De nouvelles conversations ouvrent le UI authentifié sur `/new`; les suivis mis en cache ou explicitement liés ouvrent la page de conversation exacte (`open-sse/executors/claude-web/session.ts:324`).

L'état de la conversation est un cache en mémoire géré par la portée d'un compte SHA-256 et la transcription canonique de l'appelant. Les entrées expirent après 30 minutes et le cache est limité à 5 000 entrées (`open-sse/executors/claude-web/session.ts:12`). L'état n'est validé qu'après que l'analyseur de flux strict ait observé `message_stop`; le processus redémarre, jetez-le. En cas d'échec du cache, une demande multi-messages est sérialisée en une seule invite de récupération au lieu de supprimer silencieusement les messages précédents.

Les paramètres régionaux et le fuseau horaire utilisent cette priorité : demandez la valeur `claude_web`, la valeur de connexion, la valeur d'exécution, puis `en-US` pour les paramètres régionaux ou `UTC` pour le fuseau horaire (`open-sse/executors/claude-web/session.ts:218`).

### Outils et charges utiles de requête

Les requêtes directes transforment uniquement les outils de fonction OpenAI structurellement valides fournis par l'appelant. Il n’existe pas de liste d’outils statiques par défaut fabriquée (`open-sse/executors/claude-web/payload.ts:102`).

Les requêtes du navigateur capturent à la place la requête UI authentifiée et conservent ses outils de compte, ses états d'outils et ses styles personnalisés. Les champs UUID de conversation préparée, de modèle, de raisonnement, d'invite et de message remplacent toujours la demande capturée (`open-sse/executors/claude-web/browserTransport.ts:175`). Les modèles de navigateur sont limités à un hachage de compte, d'organisation, de cookie, de paramètres régionaux et de fuseau horaire et expirent après 30 minutes (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Lorsqu'une requête directe ne dispose d'aucun outil d'appelant, elle peut réutiliser ce modèle étendu ; les outils d'appelant explicite sont prioritaires (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Sélection des transports

Le chemin par défaut est `sendClaudeWebDirect()`, qui appelle `tlsFetchClaude()` avec le profil Chrome 146 configuré et le cookie fourni (`open-sse/services/claudeTlsClient.ts:23`). Il ne lance pas de solveur et ne fabrique pas de cookie de remplacement.

Définissez `WEB_COOKIE_USE_BROWSER` sur `1`, `true` ou `on` pour faire de l'adaptateur de navigateur étendu au compte le transport principal. Définissez `OMNIROUTE_BROWSER_POOL` sur l'une des mêmes valeurs pour permettre à un défi Cloudflare 403 reconnu de passer du transport direct à l'adaptateur de navigateur (`open-sse/executors/claude-web.ts:195`). Les autres échecs HTTP ne déclenchent pas cette solution de repli.

L'adaptateur de navigateur conserve les cookies dans le même contexte Playwright regroupé, utilise la clé hachée étendue décrite ci-dessus et envoie la complétion à partir de ce contexte (`open-sse/executors/claude-web/browserTransport.ts:444`). Il n'exporte jamais un cookie résolu par le navigateur vers le client TLS direct. Les tentatives du navigateur nécessitent un modèle UI non expiré lié au même contexte Playwright réel (`open-sse/executors/claude-web/browserTransport.ts:467`). Les lectures de réponse du navigateur s'exécutent de manière incrémentielle dans la page authentifiée, honorent l'annulation de la demande et annulent le corps en amont dès qu'il dépasse 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

L'exécuteur renvoie une projection d'audit rédigée à l'enregistreur de requêtes partagé : l'organisation, la conversation et le message UUIDs, le texte d'invite, les définitions d'outils, les cookies et les identifiants d'appareil sont exclus (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Les exceptions de transport renvoient également une erreur de connexion générique plutôt que le message émis.

### comportement SSE

`createClaudeWebResponse()` gère le cadrage LF ou CRLF et les champs `data:` multilignes. Il mappe les deltas de texte à `content`, les deltas de pensée à `reasoning_content` et les événements de métadonnées connus à l'extension de réponse `claude_web`. Chaque événement de métadonnées est projeté via sa propre liste d'autorisation de champ (`open-sse/executors/claude-web/stream.ts:37`). Les métadonnées de conversation, de message parent, de message d'assistant et d'opération sont également renvoyées dans les en-têtes `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

L'analyseur échoue en cas de fermeture d' JSON mal formé, d'événements `error` en amont, de types d'événements inconnus, d'un ordre non valide, de non-concordances de blocs de contenu ou EOF avant `message_stop`. La sortie de streaming émet un finish chunk et un `[DONE]`; la sortie mise en mémoire tampon utilise le même analyseur. L'analyseur traite immédiatement `message_stop` comme terminal, annule les données de fin en amont et propage l'annulation en aval au lecteur en amont (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Les lignes SSE non terminées et les événements accumulés sont plafonnés à 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Fichiers

| Déposer                                                  | But                                             |
| -------------------------------------------------------- | ----------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registre de modèles de fournisseurs statiques   |
| `open-sse/executors/claude-web.ts`                       | Orchestration de l'exécuteur                    |
| `open-sse/executors/claude-web/payload.ts`               | Transformation de la charge utile et des outils |
| `open-sse/executors/claude-web/session.ts`               | Activer le cache d'état et de transcription     |
| `open-sse/executors/claude-web/transport.ts`             | Adaptateur de transport direct                  |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptateur de navigateur au niveau du compte    |
| `open-sse/executors/claude-web/stream.ts`                | Traduction stricte SSE                          |
| `open-sse/services/claudeTlsClient.ts`                   | Transport TLS natif                             |
| `open-sse/services/browserPool.ts`                       | Contextes Playwright regroupés                  |

### Essai

Exécutez la suite Web déterministe Claude sans véritables informations d'identification :

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Les cas dépendants du dramaturge dans `tests/unit/claude-web-auto-refresh.test.ts` sont explicitement ignorés. Ce référentiel ne définit actuellement pas de script de test en direct Web Claude accrédité, donc ces cas ignorés ne sont pas à l'épreuve de l'exécution.

### Installation

1. Démarrez OmniRoute avec `npm run dev` ou une installation intégrée.
2. Ouvrez le tableau de bord Fournisseurs → → Ajouter un fournisseur.
3. Sélectionnez la catégorie Web Cookie et Claude Web.
4. Collez l'en-tête Cookie complet copié à partir d'une requête `claude.ai` authentifiée.
