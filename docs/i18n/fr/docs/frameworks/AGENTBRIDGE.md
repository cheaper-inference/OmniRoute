# AgentBridge (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge est le proxy OmniRoute(Man-in-the-Middle) de MITM. Il intercepte le trafic HTTPS des agents IDE AI, l'enregistre dans l'inspecteur de trafic et envoie les requêtes qui ont un mappage de modèle via le moteur de routage de OmniRoute. Le mappage de modèles fonctionne pour Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code et Open Code. Pour Kiro, AgentBridge intercepte uniquement `api.anthropic.com`, pas les hôtes publiés par Kiro. Cursor et Zed sont uniquement des captures et Trae fait toujours l'objet d'une enquête. Le §4 contient les détails de chaque agent.

**Emplacement du tableau de bord :** `/dashboard/tools/agent-bridge`** Groupe de la barre latérale :** Outils (après les agents cloud)** Voir aussi :** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — surveille tout le trafic intercepté en temps réel ; `docs/security/MITM-TPROXY-DECRYPT.md` (git ; non compilé dans `/docs`) — le mode de capture à décryptage transparent Linux TPROXY piloté par la route `/api/tools/agent-bridge/tproxy`.

---

## §1 Aperçu

### Qu’est-ce que AgentBridge?

Lorsqu'un agent IDE (par exemple, GitHub Copilot, Cursor, Claude Code) effectue un appel API, il se connecte directement au fournisseur AI en amont (OpenAI, Anthropic, etc.). AgentBridge intercepte cette connexion de manière transparente au niveau TLS — sans nécessiter de modification de la configuration de l'agent. Une requête dont le modèle a un mappage enregistré va à OmniRoute; toute autre demande continue d'être adressée au fournisseur d'origine sans modification.

Cela signifie que vous pouvez :

- **Rediriger un agent vers un autre fournisseur** (pour les agents prenant en charge le mappage, voir §4) : Copilot demande un modèle OpenAI ? Envoyez-le à Anthropic Claude, Gemini ou à l'un des 590 fournisseurs de OmniRoute.
- **Appliquer des mappages de modèles** : `gemini-3-flash` → `claude-sonnet-4.7`, sans changer d'agent.
- **Observez tout le trafic des agents** : toute demande interceptée est publiée à l' [Inspecteur de la Circulation](./TRAFFIC_INSPECTOR.md).
- **Appliquer la résilience OmniRoute** : routage combiné, disjoncteurs, solutions de secours et travail de suivi des coûts pour les demandes mappées également.

### Positionnement par rapport au marché

| Fonctionnalité               | 9routeur | anti-API | intercepteur llm | **OmniRoute AgentBridge** |
| ---------------------------- | :------: | :------: | :--------------: | :-----------------------: |
| Antigravity                  |    ✓     |    ✓     |        —         |             ✓             |
| GitHub Copilot               |    ✓     |    ✓     |        —         |             ✓             |
| Kiro (AWS)                   |    ✓     |    ✓     |        —         |     Limité (voir §4)      |
| OpenAI Codex                 |    —     |    ✓     |        —         |             ✓             |
| Cursor IDE                   |    ✓     |    ✓     |        —         |    Capturer uniquement    |
| Zed Industries               |    —     |    ✓     |        —         |    Capturer uniquement    |
| Claude Code                  |    —     |    —     |        ✓         |             ✓             |
| Code ouvert                  |    —     |    —     |        ✓         |             ✓             |
| Traé                         |    —     |    —     |        —         |        🔍 enquête         |
| Tableau de bord UI           |    ✓     |    ✗     |        ✗         |             ✓             |
| Inspecteur de la circulation |    ✗     |    ✗     |        ✓         |             ✓             |
| routage OmniRoute            |    ✗     |    ✗     |        ✗         |             ✓             |
| Cartographie du modèle UI    |    ✗     |    ✗     |        ✗         |             ✓             |
| Liste de contournement       |    ✗     |    ✗     |        ✓         |             ✓             |
| Certificat CA en amont       |    ✗     |    ✗     |        ✓         |             ✓             |

---

## §2 Architecture

### 2.1 Aperçu des composants

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 serveur MITM (`src/mitm/server.cjs`)

Le serveur MITM principal s'exécute en tant que processus enfant Node.js CJS (pour éviter de réécrire la base de code CJS existante). Il:

- Écoute sur le port 443 (nécessite un privilège ou `authbind`/`setcap`)
- Reçoit les tunnels CONNECT du OS (via la redirection `/etc/hosts` DNS )
- Génère des certificats TLS par SNI signés par le AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Résout l'agent cible par en-tête d'hôte via le registre `targets/index.ts`
- Envoie à la couche de gestionnaire TypeScript via HTTP vers `http://127.0.0.1:20128`

`TARGET_HOSTS` est chargé depuis `DATA_DIR/mitm/targets.json` (écrit par `targets/index.ts` au démarrage), permettant des mises à jour dynamiques sans redémarrer le serveur CJS.

> **Modèle racine-CA (#6684).** La description par-SNI-cert-signed-by-a-CA ci-dessus est le modèle racine-CA persistant ajouté dans #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, réutilisant le crypto CA/leaf déjà éprouvé pour TPROXY dans `src/mitm/tproxy/dynamicCert.ts`) — il remplace l'ancienne feuille statique auto-signée unique (`src/mitm/cert/generate.ts`, toujours limitée aux hôtes antigravité) qu'un simple `server.crt`/`server.key` paire sur le disque indique.** Comportement migratoire** : une nouvelle installation (pas `server.crt` préalable) obtient automatiquement le modèle root-CA ; une installation qui faisait déjà confiance à l'ancienne feuille statique continue de l'utiliser jusqu'à ce que l'opérateur définisse `MITM_ROOT_CA_ENABLED=true` et redémarre le pont (`src/mitm/cert/migration.ts` est la fonction de décision pure — un MITM CA de confiance qui peut signer une feuille pour** n'importe lequel** l'hôte est matériellement plus puissant que l'ancienne feuille SAN fixe, le commutateur n'est donc jamais silencieux pour une installation déjà fiable). Le certificat CA s'installe dans le même emplacement de magasin de confiance `omniroute-mitm.crt` que l'ancienne feuille utilisée (`cert/install.ts::installCaCert`) — aucun nettoyage à double confiance n'est nécessaire.

### 2.3 Base de manutention (`src/mitm/handlers/base.ts`)

Tous les gestionnaires d'agents étendent `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Chaque gestionnaire appelle `hookBufferStart()` avant le proxy et `hookBufferUpdate()` une fois terminé. Ceux-ci poussent les entrées `InterceptedRequest` dans `globalTrafficBuffer` (voir [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registre des cibles (`src/mitm/targets/`)

Chaque agent possède un fichier cible déclaratif :

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

Le registre (`targets/index.ts`) exporte `ALL_TARGETS` et émet `DATA_DIR/mitm/targets.json` au démarrage.

### 2.5 Liste de passage et de contournement (`src/mitm/passthrough.ts`)

**Liste de contournement** (vérifié en premier, avec priorité sur la correspondance cible) :

- Modèles par défaut : hôtes bancaires, fournisseurs `.gov.`, OAuth/SSO (Okta, Auth0), etc.
- Modèles utilisateur : stockés dans la table DB `agent_bridge_bypass`
- Les hôtes contournés reçoivent un tunnel TCP transparent — TLS est** jamais décrypté**

**Passthrough par défaut** (pas de correspondance de cible et pas en bypass) :

- Reçoit également un tunnel TCP, les connexions — ne sont jamais interrompues
- Empêche le AgentBridge de perturber le trafic HTTPS général du système

Priorité de routage :

```
bypass list → target match → passthrough
```

### 2.6 Certificat CA en amont (`src/mitm/upstreamTrust.ts`)

Pour les environnements réseau d'entreprise avec un CA personnalisé :

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Lorsqu'il est défini, configure le répartiteur global de `undici` avec le certificat CA supplémentaire, permettant à AgentBridge d'atteindre les fournisseurs en amont via les proxys de terminaison TLS d'entreprise.

### 2.7 Masquage secret (`src/mitm/maskSecrets.ts`)

Le scanner indépendant pour salle blanche est appliqué aux corps de demande et aux en-têtes d'informations d'identification** avant** ils entrent dans le tampon Traffic Inspector ou dans n’importe quel journal. Il effectue une seule passe linéaire :

- Jetons préfixés `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- identifiants RFC 6750 `Authorization: Bearer <token>`, avec priorité de jeton entier
- Jetons génériques longs et opaques (≥ 40 caractères), y compris les formes en pointillés et rembourrées

`sanitizeHeaders()` met en minuscules les noms conservés, joint les valeurs du tableau de manière déterministe, supprime la liste de refus hop-by-hop/framing partagée (y compris l'authentification proxy), supprime entièrement `cookie` et `set-cookie` et délègue les valeurs d'informations d'identification au scanner.

---

## §3 Configuration

### 3.1 Start/stop le serveur MITM

Utilisez la carte serveur AgentBridge chez `/dashboard/tools/agent-bridge`:

| Action                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Démarrer le serveur       | Génère `src/mitm/server.cjs` sur le port 443. Sous le modèle root-CA, il crée `ca.crt` au premier démarrage et fait confiance au certificat actif lorsqu'un mot de passe sudo est disponible                                                                                                                                                                                                                                                     |
| Arrêter le serveur        | Arrête gracieusement le processus enfant                                                                                                                                                                                                                                                                                                                                                                                                         |
| Redémarrer le serveur     | Arrêter le démarrage + (récupère les modifications de cible et un certificat régénéré)                                                                                                                                                                                                                                                                                                                                                           |
| Certificat de confiance   | Installe le certificat actif dans le magasin de confiance OS : `DATA_DIR/mitm/ca.crt` sous le modèle root-CA, `DATA_DIR/mitm/server.crt` sur une installation Legacy-Leaf                                                                                                                                                                                                                                                                        |
| Télécharger le certificat | Télécharge le certificat actif pour une installation manuelle (`omniroute-mitm-ca.crt` = `ca.crt` ou `omniroute-mitm.crt` = `server.crt` sur une installation Legacy-Leaf)                                                                                                                                                                                                                                                                       |
| Régénérer le certificat   | Ne change jamais le modèle de certificat. Installation Legacy-Leaf : crée un nouveau `server.crt`/`server.key` (redémarrez le serveur pour le servir). Modèle Root-CA : fait pivoter `ca.crt`/`ca.key`, refusé pendant l'exécution du serveur ; un ancien CA de confiance n'est pas fiable en premier (nécessite le mot de passe sudo), ou la rotation est interrompue. Les clients doivent à nouveau faire confiance au nouveau CA par la suite |

### 3.2 Faire confiance au certificat

Le certificat AgentBridge CA doit être approuvé par le OS avant que IDEs n'accepte la connexion MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (porte-clés) :**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Ou utilisez le bouton "Trust Cert" dans le tableau de bord (exécute la commande appropriée pour votre OS, avec l'invite sudo si nécessaire).

#### IDEs basé sur l'électron ignore le magasin de confiance OS (`NODE_EXTRA_CA_CERTS`)

Certains IDEs — notamment**Antigravity IDE** , et d'autres applications dérivées du code Electron / VS — regroupent leur propre environnement d'exécution Node.js qui** ne consulte pas le OS trust store** pour `fetch` /HTTPS sortants. Faire confiance au CA au niveau OS/NSS est suffisant pour le natif du IDE** back-end** (par exemple, un serveur de langue Go qui utilise le bundle OS CA. Celui de Antigravity 2.25.0 sur macOS aurait rejeté un CA approuvé par le système d'exploitation, voir Limitations connues au §5), mais le** interface Electron** échouera toujours TLS — il apparaît lorsque l'application est _déconnectée_ ou affiche une _"erreur de connexion"_ même si le journal MITM affiche les appels d'amorçage du backend renvoyant `200`. Deux étapes sont nécessaires, et toutes deux comptent :

1. Pointez explicitement le runtime vers CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Lancez le IDE depuis ce shell.** Le démarrer à partir de l'icône du bureau / Dock / Menu Démarrer ne** pas** hérite des exportations shell et `~/.config/environment.d/*.conf` ne s'applique qu'après une nouvelle connexion graphique. Quittez complètement le premier IDE Le verrouillage singleton de — Electron signifie qu'un deuxième lancement concentre simplement le processus existant et que le nouvel environnement est ignoré.

L'étape + NSS de confiance dans le système d'exploitation ci-dessus reste nécessaire (la pile réseau Chromium utilisée par certains flux d'authentification lit le magasin NSS par utilisateur et possède ses propres broches statiques pour `*.googleapis.com` qu'un CA de confiance localement remplace). `NODE_EXTRA_CA_CERTS` couvre le chemin Node `fetch` par-dessus.

### 3.3 Routage DNS

Pour chaque agent que vous souhaitez intercepter, son ou ses hôtes API doivent être résolus en `127.0.0.1`. AgentBridge gère automatiquement les entrées `/etc/hosts` lorsque vous activez DNS pour un agent dans l'assistant de configuration.

Exemples d'entrées `/etc/hosts` pour GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Cartographie du modèle

Utilisez la table de mappage de modèle dans chaque fiche d'agent pour définir les mappages de cible source → :

| Modèle source (agent natif) | Modèle cible (OmniRoute) |
| --------------------------- | ------------------------ |
| `gpt-4o`                    | `claude-sonnet-4.7`      |
| `*` (caractère générique)   | `claude-haiku-4.7`       |

Wildcard `*` mappe tout modèle non reconnu à la cible spécifiée. A persisté dans la table `agent_bridge_mappings`.

Le proxy applique les mappages uniquement aux chemins répertoriés dans `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), comparés à des chemins entiers. Antigravity est l'exception : tout chemin contenant des correspondances `:generateContent` ou `:streamGenerateContent`. Toute autre demande est adressée sans modification au fournisseur de l'agent. Agents marqués** Capturer uniquement** au §4 n'ont pas un tel chemin : leurs demandes apparaissent dans l'Inspecteur de la Circulation, mais une cartographie n'a aucun effet sur eux.

Pour Antigravity, un mappage enregistré ici a priorité sur celui que la page de code CLI ou la synchronisation du modèle stocke pour le même modèle, et un `*` enregistré ici sur l'un des leurs. L'effort de raisonnement défini sur la page CLI Code s'applique toujours, jusqu'à ce que les mappages de la carte Antigravity soient à nouveau enregistrés.

> **Astuce — découvrez le modèle réel de l'agent IDs.** Un IDE peut envoyer des noms de modèles qui diffèrent de ses étiquettes UI et qui changent entre les versions majeures. Par exemple**Antigravity 2** envoie `gemini-3.1-pro-low`, `gemini-pro-agent` et `gemini-3.1-flash-lite` sur le fil — non le `gemini-2.5-pro` affiché dans les documents plus anciens. Envoyez une conversation sans aucun mappage correspondant en place : le MITM enregistre le `model:` entrant exact et transmet la demande. Mappez cette valeur littérale, puis la requête suivante est interceptée et acheminée vers votre cible.

### 3.5 Avis de risque

AgentBridge intercepte les informations d'identification (jetons OAuth, clés API ) que le IDE utilise pour s'authentifier auprès des fournisseurs en amont. Ce sont** masqué avant la connexion** (voir §2.7) mais sont visibles par la couche MITM de OmniRoute. La première activation de chaque agent affiche un modal d'avis de risque révocable.

### 3.6 Entretien et diagnostics

Le tableau de bord expose un** Entretien et diagnostic** carte (`AgentBridgeMaintenanceCard`, en `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) qui fait apparaître les routes MITM opérationnelles qui n'avaient auparavant pas UI. Son sous-titre : _"Auto-testez le pipeline de capture, annulez l'état restant du système et déplacez votre configuration entre les machines."_ Les assistants du client de la carte vivent dans `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Bouton                        | Itinéraire                             | Ce que ça fait                                                                                                                                                                                                |
| ----------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnostiquer**             | `GET /api/tools/agent-bridge/diagnose` | Exécute l'autotest du pipeline de capture et affiche un rapport par vérification (indice de correction ✓/✗ + ).                                                                                               |
| **Réparation**                | `POST /api/tools/agent-bridge/repair`  | Annule l'état du système MITM orphelin (entrées d'usurpation d'identité DNS, racine CA, proxy système) laissé par un crash ou SIGKILL. idempotent — signale "Rien à réparer" lorsque l'état est propre.       |
| **Supprimer CA**              | `DELETE /api/tools/agent-bridge/cert`  | Annule la confiance et supprime la racine MITM CA du magasin de confiance OS (explicite, idempotent). Affiché uniquement lorsque le CA est actuellement approuvé ; nécessite un "Supprimer CA?" confirmation. |
| **Exporter la configuration** | `GET /api/tools/agent-bridge/config`   | Télécharge la configuration portable JSON (voir §3.7).                                                                                                                                                        |
| **Importer la configuration** | `POST /api/tools/agent-bridge/config`  | Télécharge une configuration JSON précédemment exportée (voir §3.7).                                                                                                                                          |

Chaque carte d'agent possède également sa propre carte** Restaurer les valeurs par défaut** bouton (`POST /api/tools/agent-bridge/agents/{id}/reset`) — une annulation en un clic par agent qui annule uniquement les hôtes de cet agent, efface ses mappages de modèles enregistrés et réinitialise son état `dns_enabled`/`setup_completed`, de sorte que le IDE parle à nouveau au véritable amont une fois complètement redémarré. C'est le cas** pas** touchez le serveur MITM partagé ou la racine CA (d'autres agents peuvent encore en dépendre) — ceux-ci restent accessibles via la carte serveur et le** Supprimer CA** action ci-dessus. Sur Windows il exécute également au mieux `ipconfig /flushdns`, puisque le client Windows DNS met en cache les entrées du fichier hosts et ne supprimera pas autrement une usurpation d'identité qui vient d'être supprimée.

**Contrôles de diagnostic** (`summarizeDiagnostics()` dans `src/mitm/inspector/diagnostics.ts`). La route exécute la sonde efficace pour chacun et alimente les booléens dans le résumé pur ; un seul verdict `healthy` plus un indice par échec est renvoyé :

| Vérifier le nom    | Ce qu'il vérifie                                                 | Indice d'échec                                                                                                                                                          |
| ------------------ | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | Le processus du serveur MITM est actif                           | "Le serveur MITM n'est pas en cours d'exécution. Démarrez-le depuis l'onglet AgentBridge."                                                                              |
| `server-reachable` | Le serveur MITM accepte les connexions sur son port (sonde TCP ) | "Le serveur MITM n'accepte pas les connexions sur son port. Vérifiez que le port est libre et que vous disposez des privilèges pour le lier."                           |
| `cert-exists`      | Le certificat MITM a été généré sur le disque                    | "Aucun certificat MITM n'a encore été généré. Générez-en un à partir de l'onglet AgentBridge."                                                                          |
| `cert-trusted`     | La racine MITM CA se trouve dans le magasin de confiance OS      | "La racine MITM CA n'est pas approuvée par le magasin OS, donc l'interception TLS échouera. Faites confiance au certificat de l'onglet AgentBridge."                    |
| `dns-configured`   | Les noms d'hôtes cibles sont usurpés dans `/etc/hosts`           | "Les noms d'hôtes cibles ne sont pas usurpés dans /etc/hosts, le trafic n'atteint donc jamais le proxy. Activez DNS pour le ou les agents que vous souhaitez capturer." |

**Bannière d'État orphelin :** lorsque la page détecte un état laissé par un crash (DNS spoof / CA / proxy système), la carte affiche une bannière orange — _ "Une session précédente a laissé l'état du système derrière (DNS spoof, CA ou proxy système). Exécutez Repair pour le nettoyer. "_ — et met en surbrillance le** Réparation** bouton. `Repair` est l'analogue de la couche application du drapeau `--cleanup` de ProxyBridge(il délègue à `repairMitm()` dans `src/mitm/manager.ts`).

> La racine MITM CA reste installée sur stop/start pour éviter les invites sudo répétées (le même comportement que mitmproxy/Charles), sa suppression est donc explicite** Supprimer CA** action plutôt que quelque chose qui se produit automatiquement à l’arrêt.

### 3.7 Configuration portable import/export

AgentBridge peut sérialiser le** réglable par l'opérateur** état dans un blob JSON versionné afin qu'une configuration puisse être répliquée sur plusieurs machines. Le sérialiseur est `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), validé par `AgentBridgeConfigSchema`.

L'exportation comprend exactement trois éléments (les valeurs par défaut intégrées sont intentionnellement**NOT** exportés, donc l'importation ne les duplique jamais ou ne les combat pas) :

| Champ            | Source                                                                     | Remarques                                                                     |
| ---------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `bypassPatterns` | modèles de contournement définis par l'utilisateur (`agent_bridge_bypass`) | les modèles bank/gov/okta par défaut sont exclus                              |
| `customHosts`    | Hôtes personnalisés de l'inspecteur de trafic (`inspector_custom_hosts`)   | chacun : `{ host, kind: "llm"\|"app"\|"custom", label? }`                     |
| `agentMappings`  | mappages de modèles par agent (`agent_bridge_mappings`)                    | `{ [agentId]: [{ source, target }] }` pour chaque agent disposant de mappages |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Comportement d'importation** (`POST /api/tools/agent-bridge/config`) : modèles de contournement et mappages par agent** remplacer en gros** ; des hôtes personnalisés sont ajoutés** idempotent** (`INSERT OR IGNORE`). Un fichier qui mappe le même modèle plus d'une fois pour un agent est refusé avec `400` et rien n'est stocké. La réponse indique combien de chacun ont été appliqués :

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Qu'est-ce que**NOT** dans la configuration : état d'exécution du serveur, chemins de certificat, état DNS par agent, chemin CA en amont et paramètres TPROXY — ce sont l'état host/runtime, pas les préférences portables.

---

## §4 Référence par agent

| #   | Agent              | Statut                  | Hôtes interceptés                                                  | Le mappage de modèle s'applique à                                             | Type d'authentification |
| --- | ------------------ | ----------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ----------------------- |
| 1   | **Antigravity**    | ✅ pris en charge       | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                  | Firebase OAuth          |
| 2   | **Kiro (AWS)**     | Limité (1)              | `api.anthropic.com`                                                | `/v1/messages`                                                                | AWS SigV4               |
| 3   | **GitHub Copilot** | ✅ pris en charge       | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                             | GitHub OAuth            |
| 4   | **OpenAI Codex**   | ✅ Pris en charge (2)   | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`         | clé OpenAI              |
| 5   | **Cursor IDE**     | Capturer uniquement (3) | `api2.cursor.sh`                                                   | —                                                                             | Cursor OAuth            |
| 6   | **Zed Industries** | Capturer uniquement (4) | `api.zed.dev`                                                      | —                                                                             | Zed OAuth               |
| 7   | **Claude Code**    | ✅ Pris en charge (1)   | `api.anthropic.com` (inscription)                                  | `/v1/messages`                                                                | clé Anthropic           |
| 8   | **Code ouvert**    | ✅ pris en charge       | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` sous `/zen/v1` et `/zen/go/v1` | clé API                 |
| 9   | **Traé**           | 🔍 enquête              | TBD — voir §8                                                      | —                                                                             | TBD                     |
| 10  | **GHE Copilot**    | ✅ Pris en charge (5)   | les hôtes de votre connexion GHE Copilot                           | mêmes chemins que GitHub Copilot                                              | GitHub OAuth            |

La colonne de mappage a été vérifiée en envoyant chaque chemin via le proxy avec de faux serveurs, et non avec les propres applications des agents.

1. Kiro et Claude Code partagent `api.anthropic.com`. Une requête dont `User-Agent` commence par `claude-cli/` ou `claude-code/` appartient à Claude Code; toute autre demande adressée à cet hôte appartient à Kiro. Bien que la carte Claude Code n'ait pas de mappage avec une cible, Claude Code utilise les mappages de la carte Kiro, donc les arrêter pour Claude Code nécessite d'effacer les deux cartes. La propre [documentation du pare-feu de](https://kiro.dev/docs/privacy-and-security/firewalls/) Kiro ne répertorie pas `api.anthropic.com`; il répertorie `runtime.<region>.kiro.dev` et `q.<region>.amazonaws.com`, que AgentBridge n'intercepte pas.
2. demandes HTTP uniquement. Codex essaie d'abord un WebSocket ; le proxy le refuse avec `426`, et Codex utilise alors HTTP pour la session (lire dans le source de Codex 0.180.0). Un corps zstd qui s'étend au-delà de 16 MiB n'est pas cartographié.
3. Le Cursor IDE parle à `api2.cursor.sh` via Connect/gRPC protobuf, que le proxy ne lit pas.
4. Le propre fournisseur Zed de OmniRoute appelle `cloud.zed.dev`, que AgentBridge n'intercepte pas.
5. **Démarrer DNS** n'ajoute pas ces hôtes à `/etc/hosts`, car l'agent n'a pas d'hôte fixe. Ajoutez vous-même les entrées.

### Étapes de l'assistant de configuration (par agent)

Chaque carte d'agent dispose d'un assistant de configuration en 3 étapes :

1. **Vérifier les prérequis** Le serveur — est en cours d'exécution ? Certifié fiable ? IDE installé (détecté automatiquement) ?
2. **Activer DNS** — Ajoute des entrées `/etc/hosts` (nécessite sudo). Montre exactement quelles lignes seront ajoutées.
3. **Modèles de cartes** — Table de mappage de modèle facultative. Caractères génériques acceptés.

### Détection d'agents

Pour les agents 1 à 8, AgentBridge tente de détecter automatiquement l'installation IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

La détection utilise des chemins spécifiques au système d'exploitation et des vérifications binaires (par exemple, `code --list-extensions | grep github.copilot` pour Copilot, `~/.config/antigravity/` pour Antigravity).

---

## §5 Sécurité

### Règles strictes appliquées

| Règle                                 | Application                                                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`        | Toutes les erreurs du gestionnaire sont nettoyées avant la réponse ou l'entrée dans le tampon             |
| **#13** Passage d'environnement Shell | les modifications `/etc/hosts` utilisent l'option `env` — aucune interpolation de chaîne des chemins      |
| **#15 + #17** `isLocalOnlyPath()`     | `/api/tools/agent-bridge/` est le bouclage LOCAL_ONLY + SPAWN_CAPABLE — appliqué avant l'authentification |

### Liste de contournement pour les hôtes sensibles

La liste de contournement garantit que les institutions financières, les fournisseurs OAuth/SSO et autres hôtes sensibles sont** jamais décrypté** . Leur trafic TLS passe par un tunnel TCP transparent — OmniRoute ne voit jamais le texte en clair.

Les modèles de contournement par défaut incluent :

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (services système Apple)

Les modèles de contournement ajoutés par l'utilisateur sont stockés dans la table `agent_bridge_bypass` et ont priorité sur tout.

### Masquage secret

`maskSecrets()` de `src/mitm/maskSecrets.ts` est appliqué :

- À chaque demande, corps avant `TrafficBuffer.push()`
- Sur chaque en-tête avant la journalisation ou la diffusion

Modèles : jetons de préfixe `sk-`/`ak-`/`pk-`, jetons `Bearer` et jetons génériques ≥ 40 caractères.

### Certificat CA en amont

Lorsque `AGENTBRIDGE_UPSTREAM_CA_CERT` est défini, le fichier est lu au démarrage. Si le chemin existe mais que le fichier est illisible, AgentBridge enregistre une erreur claire et refuse de démarrer (empêche les échecs silencieux TLS dans les environnements d'entreprise).

### Limites connues

- **Le port 443 nécessite un privilège** : Sur Linux, AgentBridge a besoin `setcap 'cap_net_bind_service=+ep'` sur le binaire Node, ou exécuté via `authbind`. L'assistant d'installation affiche des instructions spécifiques au système d'exploitation.
- **redémarrage IDE requis** : Après la redirection DNS, le IDE doit être redémarré pour que la nouvelle résolution de l'hôte prenne effet.
- **Jetons OAuth codés en dur** : Certains agents (Kiro, Antigravity) stockent localement les jetons d'actualisation OAuth. Ceux-ci sont transparents pour AgentBridge — il voit le jeton Bearer dans chaque requête, qui est masqué avant la journalisation.
- **les interfaces Electron ont besoin `NODE_EXTRA_CA_CERTS`** : IDEs dont l'interface s'exécute sur un runtime Node/Electron fourni ignore le magasin de confiance OS/NSS et doit être lancé à partir d'un shell avec `NODE_EXTRA_CA_CERTS` défini (voir §3.2). Symptôme en cas d'absence : le backend IDE s'authentifie (MITM affiche `200` s) mais le UI reste déconnecté.
- **Antigravity 2.25.0 sur macOS: le serveur de langue n'accepte pas le bridge CA** : dans un rapport sur Antigravity 2.25.0 (#18016), le Go `language_server` échoue avec `x509: certificate signed by unknown authority` alors que `security verify-cert` et `curl` acceptent le certificat de pont sur la même machine. Le binaire contient une liste de racines Google intégrée et n'a aucun indicateur pour les racines personnalisées. Ses chaînes nomment un champ `ca_cert_path`, mais rien n'a été trouvé pour le définir. Aucun moyen pris en charge pour que cette version accepte le pont CA n'est connu, donc AgentBridge ne peut pas l'intercepter. Les autres versions Antigravity et les autres plateformes n'ont pas été vérifiées.
- **Un mappage ne peut pas cibler un fournisseur que OmniRoute atteint sur le propre hôte de l'agent** : par exemple Codex mappé sur un modèle `codex/` (`chatgpt.com`), lorsque OmniRoute s'exécute sur la machine dont DNS est redirigé. La propre requête de OmniRoute revient ensuite au proxy. Il échoue sur le certificat. Si OmniRoute a été démarré avec `NODE_EXTRA_CA_CERTS` pointant vers le pont CA, la requête est transmise ou se répète sans fin lorsque le modèle demandé par OmniRoute est également mappé. Mapper vers un fournisseur sur un autre hôte.
- **Plusieurs installations du même IDE sont indépendantes** : une installation système (par exemple `/usr/share/antigravity/antigravity`) et une installation "complète" locale par l'utilisateur (par exemple `~/AntigravityIDE_Full/antigravity-ide`) sont des processus distincts avec leurs propres environnements d'exécution — chacun doit être relancé avec le CA injecté. Identifiez celui qui s'exécute par son chemin binaire avant de relancer.
- **L'identité est définie par l'invite système de l'agent, et non par le modèle routé** : lorsque vous remapper le modèle d'un agent vers un autre fournisseur, la réponse revendique toujours l'identité native de l'agent (par exemple Antigravity répond "Je suis alimenté par Gemini") car le IDE l'injecte dans l'invite système. Confirmez le vrai backend dans `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), pas en demandant au modèle de qui il s'agit.

---

## §6 Dépannage

### Conflit du port 443

Si un autre processus est déjà en écoute sur le port 443 (serveur web, VPN, etc.) :

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Ou déplacez l’autre service vers un autre port. AgentBridge lui-même ne peut pas bouger : la redirection DNS envoie les hôtes de l'agent vers `127.0.0.1` mais conserve le port de destination, le proxy doit donc écouter sur 443. OmniRoute le démarre toujours là, et `MITM_LOCAL_PORT` ne change rien à cela.

### Certificat non fiable

Si le IDE affiche des erreurs TLS après le démarrage AgentBridge:

1. Vérifiez que le certificat a été installé : `security find-certificate -c "OmniRoute AgentBridge"` (macOS) ou `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Certaines applications disposent de leur propre magasin de confiance (Firefox, Chrome sur Linux). Exécutez à nouveau "Trust Cert" et vérifiez le magasin de certificats NSS/Firefox-specific.
3. Redémarrez le IDE après avoir fait confiance aux sessions TLS en vol de — en utilisant l'ancien état de confiance.

### IDE déconnecté / "erreur de connexion" malgré un CA de confiance

Symptôme : après avoir redirigé DNS et fait confiance au CA, un IDE basé sur Electron (par exemple Antigravity) s'ouvre** déconnecté** ou affiche une erreur authentication/connection, mais le journal MITM affiche les appels d'amorçage (`loadCodeAssist`, `fetchAvailableModels`, …) renvoyant `200`.

Cause : les IDE** Le runtime Node/Electron fourni ignore le magasin de confiance OS** . Le backend natif (un serveur de langue Go) fait confiance au OS CA et s'authentifie, mais le frontend Electron ne fait pas —, donc le UI pense qu'il est hors ligne.

Si le journal du serveur de langue (`~/Library/Logs/Antigravity/language_server.log` sur macOS) affiche `x509: certificate signed by unknown authority`, le backend lui-même rejette le CA et le correctif ci-dessous ne s'applique pas. Voir Limitations connues au §5.

Correctif (les deux étapes) : exporter `NODE_EXTRA_CA_CERTS=<ca.crt>`** et relancez le IDE depuis ce shell** , pas depuis l'icône du bureau. Quittez complètement le premier IDE Le verrouillage singleton de — Electron signifie qu'un deuxième lancement concentre simplement le processus existant et que le nouvel environnement est ignoré. Voir §3.2. Cela reflète un rapport ouvert en amont dans lequel un agent autonome fonctionne via un MITM mais la variante IDE échoue sous la même configuration.

### DNS ne s'est pas propagé

Vérifiez que `/etc/hosts` a été mis à jour :

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Vider le cache DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE non détecté

La détection automatique utilise des chemins d'installation courants. Si la détection échoue mais que IDE est installé :

- Vérifiez si le binaire IDE se trouve dans un emplacement non standard
- L'assistant de configuration fonctionne toujours. L'échec de détection — signifie simplement que le badge n'affichera pas le chemin d'installation.

### Erreurs du gestionnaire (échec de la récupération en amont)

Si AgentBridge intercepte mais que toutes les requêtes échouent :

1. Vérifiez qu'au moins un fournisseur est connecté à `/dashboard/providers`
2. Vérifiez les journaux du serveur OmniRoute : `APP_LOG_LEVEL=debug` dans `.env`
3. Vérifiez `OMNIROUTE_BASE_URL` pointe vers le bon point de terminaison du routeur (par défaut : `http://127.0.0.1:20128`)

---

## §7 référence API

Toutes les routes sont `LOCAL_ONLY` (bouclage uniquement, appliqué avant l'authentification) et `SPAWN_CAPABLE`. Voir `src/server/authz/routeGuard.ts`.

Chemin de base : `/api/tools/agent-bridge/`

| Méthode             | Chemin                                         | Description                                                                                                                                      |
| ------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET                 | `/api/tools/agent-bridge/state`                | État global du serveur + par agent detection/status                                                                                              |
| GET                 | `/api/tools/agent-bridge/agents`               | Liste des agents enregistrés (identifiant, nom, hôtes, viabilité, état)                                                                          |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | État d'un agent (configuration cible, détection +, état stocké + )                                                                               |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Mettre à jour `setup_completed` pour l'agent                                                                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Exécuter une sonde de détection pour l'agent (`installed`, `version?`, `path?`)                                                                  |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS pour l'agent (`{enabled: boolean}`)                                                                                           |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Mappages de modèles pour l'agent                                                                                                                 |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Remplacer les mappages de modèles                                                                                                                |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Restaurer les valeurs par défaut : annuler l'usurpation d'identité du DNS de cet agent, effacer ses mappages, réinitialiser son état (voir §3.6) |
| POST                | `/api/tools/agent-bridge/server`               | serveur Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                               |
| GET                 | `/api/tools/agent-bridge/cert`                 | Statut du certificat (`exists`, `trusted`, `path`)                                                                                               |
| POST                | `/api/tools/agent-bridge/cert`                 | Faites confiance (installez) la racine MITM CA                                                                                                   |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Ne plus faire confiance (supprimer) la racine MITM CA — idempotente (voir §3.6)                                                                  |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Régénérez le certificat actif sans changer le modèle de certificat (feuille héritée ou rotation racine-CA — voir §3.1)                           |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Diffusez le certificat PEM actif en téléchargement (`ca.crt` sous le modèle root-CA, `server.crt` sur une installation Legacy-Leaf)              |
| GET                 | `/api/tools/agent-bridge/bypass`               | Liste des modèles de contournement (`default` + `user`)                                                                                          |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Remplacer en gros les modèles de contournement définis par l'utilisateur ; le serveur les lit au démarrage                                       |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Supprimer un seul modèle de contournement défini par l'utilisateur                                                                               |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autotest du pipeline de captage (voir §3.6)                                                                                                      |
| POST                | `/api/tools/agent-bridge/repair`               | Annuler l'état du système MITM orphelin (voir §3.6)                                                                                              |
| GET                 | `/api/tools/agent-bridge/config`               | Exporter la configuration portable JSON (voir §3.7)                                                                                              |
| POST                | `/api/tools/agent-bridge/config`               | Importer la configuration portable JSON (voir §3.7)                                                                                              |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Obtenez le chemin CA configuré en amont                                                                                                          |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Valider le chemin CA en amont de + persist                                                                                                       |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Valider uniquement (exécution à sec) un chemin CA en amont — ne persiste pas                                                                     |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY mode de capture à décryptage transparent — voir `docs/security/MITM-TPROXY-DECRYPT.md` (git ; non compilé dans `/docs`)                   |

Schémas OpenAPI complets : `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Feuille de route

### Étude de Trae

Trae est un assistant de programmation basé sur l’IA relativement récent. Avant d’implémenter un gestionnaire :

1. Identifier le binaire/l’extension dans les boutiques VS Code / JetBrains ou en tant qu’application autonome
2. Capturer le trafic avec mitmproxy afin de découvrir les hôtes d’API et la structure des points de terminaison
3. Déterminer le mécanisme d’authentification
4. Évaluer la décision de poursuivre ou non en fonction des conditions d’utilisation et de la facilité d’identification de l’API

Jusqu’à la fin de l’étude, la carte Trae du tableau de bord affiche un badge « En cours d’étude » avec un lien « Signaler la viabilité ». Le squelette du gestionnaire situé dans `src/mitm/handlers/trae.ts` lève une erreur structurée `Not yet implemented`.

### Agents en attente (MITM requis — aucune prise en charge d’une URL de base personnalisée)

Les outils suivants ne prennent pas en charge les URL de base personnalisées dans leurs versions actuelles, ce qui fait de MITM la seule méthode d’interception. Leur viabilité reste à évaluer :

- **Windsurf** (Codeium/Cognition)
- **Amp** (Sourcegraph)
- **Amazon Q / Kiro CLI** (AWS Bedrock — distinct de Kiro IDE)
- **Cowork** (application de bureau Anthropic)

Remarque : GitHub Copilot CLI ≥v1.0.19 prend en charge `COPILOT_PROVIDER_BASE_URL` — utilisez une configuration directe plutôt que MITM pour cet outil.
