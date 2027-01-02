# Tunnels Guide (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Source de vérité :** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute peut exposer son serveur local (`http://localhost:20128`) à l'Internet public via trois backends de tunnel. Ceci est utile pour :

- Rappels OAuth des fournisseurs de cloud (Antigravity, Gemini, Cursor) qui ont besoin d'une redirection URL accessible au public.
- Partagez votre instance locale avec des coéquipiers sans déployer de VM.
- Tests mobiles, à distance ou inter-réseaux.

Les trois backends sont gérés en cours de processus — OmniRoute starts/stops le binaire sous-jacent ou SDK à partir du tableau de bord ou REST API. Aucune configuration de proxy inverse ou systemd n’est requise.

## Présentation des backends

| Backend                     | Persistance                                                      | Coût                            | Configuration                                                          |
| --------------------------- | ---------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Éphémère (l’URL change à chaque redémarrage)                     | Gratuit                         | Aucune — installe automatiquement `cloudflared`                        |
| **ngrok**                   | Stable lorsqu’un forfait payant ou un domaine fixe est configuré | Offre gratuite + payante        | Nécessite un compte ngrok + un authtoken                               |
| **Tailscale Funnel**        | Stable par nœud au sein de votre tailnet                         | Gratuit pour un usage personnel | Nécessite l’installation de Tailscale + une connexion + une ACL Funnel |

Les implémentations se trouvent dans `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` et `src/lib/tailscaleTunnel.ts`. Toutes trois renvoient un
objet `status` de structure commune avec les champs `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` et `lastError`, afin que le tableau de bord puisse les afficher de manière uniforme.

## 1. Tunnel Cloudflare (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` exécute `cloudflared` en tant que processus enfant. Il prend en charge
deux modes, sélectionnés selon qu’une configuration de tunnel nommé est fournie ou non :

- **Tunnel rapide (par défaut).** Exécute `cloudflared tunnel --url
http://localhost:<apiPort>` et extrait l’URL `*.trycloudflare.com` attribuée
  depuis stdout. Les URL sont éphémères et changent à chaque redémarrage.
- **Tunnel nommé (facultatif).** Lorsque `CLOUDFLARED_CONFIG` pointe vers un
  fichier `config.yml` cloudflared géré localement, OmniRoute exécute `cloudflared tunnel --no-autoupdate
--config <path> run`, ce qui vous donne un **nom d’hôte nommé et stable**. La configuration
  fournit l’UUID du tunnel, `credentials-file` et le routage `ingress` ; ainsi, aucun
  `--url` n’est transmis et aucun jeton du tableau de bord Zero Trust n’est requis. `run` lit
  les identifiants depuis le chemin absolu `credentials-file` de la configuration — aucun `cert.pem`
  n’est nécessaire (celui-ci sert uniquement à la gestion du cycle de vie du tunnel).

Comportements principaux :

- **Installation automatique.** Lors de la première utilisation, OmniRoute télécharge la dernière version du binaire
  `cloudflared` depuis les versions officielles de GitHub (l’installation gérée se trouve sous
  `DATA_DIR/cloudflared/`). La somme SHA256 de l’artefact téléchargé est vérifiée par rapport au
  manifeste de la version avant l’exécution.
- **Supervision du processus.** Le PID de cloudflared et l’URL résolue sont enregistrés dans
  `quick-tunnel-state.json` afin que le tableau de bord puisse restaurer l’état après un rechargement.

### Configuration d’un tunnel nommé (nom d’hôte stable)

1. Créez un tunnel géré localement avec la CLI cloudflared (une seule fois) :

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Créez un fichier `~/.cloudflared/config.yml` qui achemine votre nom d’hôte vers le port local de
   l’API d’OmniRoute (20128 par défaut) :

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Indiquez la configuration à OmniRoute et (re)démarrez le tunnel :

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # facultatif — remplace le nom d’hôte indiqué par OmniRoute ; sinon, il est lu depuis la
   # première règle ingress de la configuration :
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Activez le tunnel de la même manière qu’un tunnel rapide (REST / tableau de bord / CLI
   ci-dessous). Un tunnel nommé n’émet aucune URL publique à extraire ; l’état prêt est donc détecté
   à partir de la connexion edge enregistrée de cloudflared, et `publicUrl`/`apiUrl` sont
   renseignés à partir de `CLOUDFLARED_HOSTNAME` (ou du premier nom d’hôte ingress de la configuration).

### Activation / désactivation via REST

Le point de terminaison utilise un corps `{action: "enable" | "disable"}`, et non des chemins
`start`/`stop` distincts. Une authentification de gestion (session administrateur ou clé d’API administrateur) est
requise.

```bash
# Activer
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# État
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Désactiver
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Ou via le tableau de bord : **Settings → Tunnels → Cloudflare**.

### Variables d’environnement facultatives

| Variable                                             | Rôle                                                                                                                                                                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | Remplace le chemin du binaire. Si cette variable est définie et valide, OmniRoute l’utilise au lieu de le télécharger.                                                                                       |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Protocole de transport (`http2` par défaut ; également `quic`, `auto`).                                                                                                                                      |
| `CLOUDFLARED_CONFIG`                                 | Chemin vers un fichier `config.yml` cloudflared géré localement. Lorsqu’il est défini, OmniRoute exécute un tunnel **nommé/persistant** (`tunnel --config <path> run`) plutôt qu’un tunnel rapide.           |
| `CLOUDFLARED_HOSTNAME`                               | Remplace le nom d’hôte public indiqué pour le tunnel nommé (par ex. `ai.example.com`). Lorsque cette variable n’est pas définie, celui-ci est lu depuis le premier nom d’hôte `ingress` de la configuration. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` utilise le**`@ngrok/ngrok` SDK** (en cours, pas de sous-processus CLI ). Le module natif est importé paresseusement au premier démarrage afin que les plates-formes sans binaires prédéfinis ne cassent pas l'application au démarrage.

### Conditions préalables

1. Inscrivez-vous sur <https://ngrok.com>.
2. Copiez votre jeton d'authentification depuis le tableau de bord ngrok.
3. Fournissez-le soit via :
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ou
   - Tableau de bord:** Paramètres → Tunnels → ngrok** , ou
   - REST body (one-shot) : `{"action":"enable","authToken":"<token>"}`, accepté uniquement depuis cette machine ou son réseau local (bouclage ou LAN privé, jamais via un proxy inverse). Un tableau de bord distant active le tunnel avec le `NGROK_AUTHTOKEN` du serveur.

Si aucun des deux n'est configuré, le statut renvoie `phase: "needs_auth"`.

### Activer/désactiver via REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

La réponse inclut le `publicUrl` attribué (par exemple `https://abcd-1234.ngrok-free.app`). Les domaines personnalisés, les régions et les règles de politique doivent être configurés dans le tableau de bord ngrok — OmniRoute lui-même transmet uniquement la cible locale URL au SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orchestre le système `tailscale` CLI pour exposer le port API local via** Entonnoir** (sortie Internet public de Tailscale pour le service). Il prend en charge le cycle de vie complet : installation, connexion, démarrage du démon, activation, désactivation.

L'implémentation invoque `tailscale funnel --bg <port>` (mode arrière-plan). Le public URL a la forme `https://<machine>.<tailnet>.ts.net/`.

### Conditions préalables

1. Installez Tailscale (ou laissez OmniRoute le faire — voir le point de terminaison `install` ci-dessous).
2. Connectez-vous (`tailscale login` ou via le point de terminaison `login` de OmniRoute).
3. Activez l'entonnoir pour votre tailnet dans la console d'administration Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

Sur Linux et macOS le démon (`tailscaled`) nécessite le contrôle de `sudo`. Les points de terminaison POST acceptent un champ `sudoPassword` facultatif qui est transmis au cache de mot de passe MITM de OmniRoute(`getCachedPassword` / `setCachedPassword`) pendant la durée de l'appel. Windows utilise l'installation du service par défaut sur `C:\Program Files\Tailscale\tailscale.exe`.

### Qu'est-ce qui active et arrête le changement

OmniRoute gère une entrée dans Tailscale: `/` sur le port 443, pointant vers son propre port API.

**Activer** ouvre cette entrée. Lorsque le port 443 est déjà utilisé par une autre entrée Tailscale, ou lorsque les entrées actuelles ne peuvent pas être lues, il répond `409` avec la raison et ne change rien.

**Arrêt** ferme cette entrée, puis relit les entrées pour la confirmer. Si cela ne peut pas être confirmé, il répond `500`, le tunnel reste marqué comme activé et vous pouvez vérifier l'état avec `tailscale funnel status`. La réponse comporte deux autres champs :

| Champ    | Valeur           | Signification                                                                          |
| -------- | ---------------- | -------------------------------------------------------------------------------------- |
| `funnel` | `closed`         | L'entonnoir est fermé                                                                  |
| `funnel` | `closed_port`    | L'entonnoir est fermé et l'entonnoir est désormais désactivé pour tout le port 443.    |
| `funnel` | `open_elsewhere` | l'entrée de OmniRoute est fermée, mais une autre maintient le port 443 ouvert          |
| `daemon` | `stopped`        | OmniRoute avait commencé `tailscaled`, et ça s'est terminé                             |
| `daemon` | `not_ours`       | OmniRoute n'a pas démarré `tailscaled`, donc il continue de fonctionner                |
| `daemon` | `needs_password` | OmniRoute a démarré `tailscaled`, mais a besoin `sudoPassword` pour l'arrêter          |
| `daemon` | `unverified`     | Il n'est pas certain que OmniRoute ait commencé `tailscaled`, ni qu'il se soit terminé |
| `daemon` | `kept_in_use`    | OmniRoute a démarré `tailscaled`, mais quelque chose d'autre est servi via celui-ci    |

Sur Windows, Tailscale est un service de toute la machine et OmniRoute ne l'arrête jamais.

### points de terminaison REST

Tailscale a une surface plus riche que les autres backends car l'installation, la connexion, le démon et le tunnel sont des préoccupations distinctes.

| Point de terminaison                  | Méthode | But                                                                                       |
| ------------------------------------- | ------- | ----------------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`   | Statut du tunnel agrégé (`phase`, `tunnelUrl`, `apiUrl`, etc.)                            |
| `/api/tunnels/tailscale/check`        | `GET`   | Vérification de niveau inférieur : installé ? connecté ? démon en cours d'exécution ?     |
| `/api/tunnels/tailscale/install`      | `POST`  | Installer Tailscale (événements de progression diffusés en continu par SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST`  | Démarrer `tailscaled` sur Linux/macOS                                                     |
| `/api/tunnels/tailscale/login`        | `POST`  | Commencez le flux de connexion ; renvoie `authUrl` pour l'ouvrir dans un navigateur       |
| `/api/tunnels/tailscale/enable`       | `POST`  | Démarrez l'entonnoir pour le port API                                                     |
| `/api/tunnels/tailscale/disable`      | `POST`  | Arrêtez l'entonnoir                                                                       |

Tous les points de terminaison Tailscale nécessitent une authentification de gestion (voir `routeUtils.ts :: requireTailscaleAuth`).

Exemple d'activation :

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Si Funnel n'est pas activé dans la console d'administration, la réponse inclut `funnelNotEnabled: true` plus un `enableUrl` à ouvrir dans un navigateur.

### Vars d'environnement facultatives

| Variable        | But                                     |
| --------------- | --------------------------------------- |
| `TAILSCALE_BIN` | Remplacer le chemin binaire `tailscale` |

## Résumé du point de terminaison

| Point de terminaison                  | Méthode | Corps                               | Authentification |
| ------------------------------------- | ------- | ----------------------------------- | ---------------- |
| `/api/tunnels/cloudflared`            | `GET`   | —                                   | gestion          |
| `/api/tunnels/cloudflared`            | `POST`  | `{action: "enable" \| "disable"}`   | gestion          |
| `/api/tunnels/ngrok`                  | `GET`   | —                                   | gestion          |
| `/api/tunnels/ngrok`                  | `POST`  | `{action, authToken?}`              | gestion          |
| `/api/tunnels/tailscale`              | `GET`   | —                                   | gestion          |
| `/api/tunnels/tailscale/check`        | `GET`   | —                                   | gestion          |
| `/api/tunnels/tailscale/install`      | `POST`  | `{sudoPassword?}` (SSE)             | gestion          |
| `/api/tunnels/tailscale/start-daemon` | `POST`  | `{sudoPassword?}`                   | gestion          |
| `/api/tunnels/tailscale/login`        | `POST`  | `{hostname?}`                       | gestion          |
| `/api/tunnels/tailscale/enable`       | `POST`  | `{sudoPassword?, hostname?, port?}` | gestion          |
| `/api/tunnels/tailscale/disable`      | `POST`  | `{sudoPassword?}`                   | gestion          |

Il n'y a pas de point de terminaison `/api/settings/tunnels` central — chaque backend est indépendant.

Le ngrok `POST` accepte un `authToken` dans le corps uniquement à partir du bouclage ou du privé LAN; un appelant distant obtient `403` et active le tunnel avec le `NGROK_AUTHTOKEN` du serveur.

## Considérations relatives au rappel OAuth

Lorsque vous exposez OmniRoute via un tunnel, le tableau de bord et les flux OAuth doivent
construire les URL de rappel à partir du nom d’hôte **public**, et non de `localhost`. Sinon,
le fournisseur OAuth redirige l’utilisateur vers une URL inaccessible depuis ses serveurs,
et l’échange échoue.

Les modifications effectuées dans le tableau de bord et l’enregistrement des paramètres ne nécessitent pas de fixer le nom d’hôte du tunnel dans
`NEXT_PUBLIC_BASE_URL`. Le tableau de bord authentifié envoie les requêtes non sûres vers la même origine
avec un jeton CSRF lié à la session. Les hôtes éphémères Cloudflare Quick Tunnel
peuvent donc toujours être utilisés pour la gestion normale de l’interface utilisateur après la connexion.

Définissez :

```bash
NEXT_PUBLIC_BASE_URL=https://<votre-hôte-de-tunnel>
```

puis redémarrez OmniRoute avant de lancer OAuth. Pour les tunnels Cloudflare Quick Tunnel
éphémères, l’URL change après chaque redémarrage ; préférez donc ngrok avec un domaine
réservé ou Tailscale Funnel pour l’utilisation d’OAuth en production.

## Santé et surveillance

Le tableau de bord affiche l’état du tunnel sous **Paramètres → Tunnels** :

- Le ou les backends actifs et la `phase` actuelle (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- L’URL publique actuelle et l’URL de l’API dérivée (`<publicUrl>/v1`).
- L’URL cible locale vers laquelle le tunnel transfère le trafic.
- Le dernier message d’erreur, le cas échéant.

Pour une surveillance automatisée, interrogez régulièrement les points de terminaison `GET` propres à chaque backend. Il est possible d’exécuter
plusieurs backends simultanément ; OmniRoute suivra chacun d’eux
indépendamment.

## Dépannage

### "binaire cloudflared introuvable"

OmniRoute tente de s'installer automatiquement lors de la première utilisation. Si l'installation est bloquée (réseau restreint, pas d'accès GitHub ), téléchargez `cloudflared` manuellement depuis
<https://github.com/cloudflare/cloudflared/releases> et ensemble
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: jeton d'authentification requis "

`phase: "needs_auth"` signifie qu'aucun jeton d'authentification n'a été trouvé. Définissez `NGROK_AUTHTOKEN` dans `.env`, configurez-le via le tableau de bord ou, depuis cette machine ou son réseau local, transmettez `authToken` dans le corps d'activation POST.

### "tailscale : entonnoir non activé"

Lorsque la réponse d'activation inclut `funnelNotEnabled: true`, Funnel est désactivé pour votre tailnet. Ouvrez le `enableUrl` renvoyé (ou la page de fonctionnalités de la console d'administration) et activez l'entonnoir.

### "Le port 443 est déjà utilisé par une autre entrée Tailscale "

Exécutez `tailscale serve status` pour voir ce qui utilise le port 443. Déplacez cette entrée vers un autre port ou désactivez-la, puis réactivez l'entonnoir.

### Les modifications du tunnel URL interrompent OAuth

Utilisez ngrok avec un domaine réservé ou Tailscale Funnel (tous deux stables par nœud). Les tunnels rapides Cloudflare sont éphémères de par leur conception et ne sont pas recommandés pour les rappels OAuth de longue durée.

### Autorisation refusée sur Linux/macOS pour Tailscale

`tailscaled` a besoin de root. Fournissez `sudoPassword` au point de terminaison POST concerné ou exécutez le démon vous-même (`sudo systemctl start tailscaled`).

## Voir aussi

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proxy sortant (1proxy, SOCKS5, HTTP) pour le
  trafic sortant.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — liste complète des variables d’environnement, y compris
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternatives au tunneling pour un
  hébergement public stable.
- Source : `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
