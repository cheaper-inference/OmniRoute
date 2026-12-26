# Remote Mode (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Exécutez le `omniroute` CLI sur votre ordinateur portable pendant que OmniRoute lui-même s'exécute ailleurs (un VPS, un serveur domestique, une autre machine sur votre Tailnet). Vous vous connectez une fois avec `omniroute connect`, et à partir de là, les commandes CLI ciblent ce serveur distant — mêmes commandes, même sortie, juste exécutées sur le serveur distant. Quelques-uns ne peuvent agir que sur la machine sur laquelle ils s'exécutent : voir [Commandes qui restent sur votre machine](#commands-that-stay-on-your-machine).

Il n'y a pas de deuxième outil à installer : le mode distant est le `omniroute` CLI plus standard.** jetons d'accès** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Fonctionnement

```
votre ordinateur portable                OmniRoute distant (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (mot de passe → jeton)    │
│  contexte : vps    │ ───────────────►  │ émet un jeton d’accès doté    │
│  baseUrl, jeton    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ chaque route de gestion est    │
│ écrit les configs  │ ◄───────────────  │ vérifiée selon sa portée      │
│ LOCALEMENT         │                   └───────────────────────────────┘
└────────────────────┘
```

- Les **contextes** stockent chacun un serveur (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` change le serveur actif ; `default` correspond au serveur local.
- Les **jetons d’accès** (`oma_live_…`) autorisent les commandes de gestion. Ils sont
  distincts des clés d’API d’inférence (`sk-…`, utilisées pour `/v1/chat/completions`).
- Seul le hachage SHA-256 d’un jeton est stocké côté serveur. Le texte en clair n’est affiché
  qu’**une seule fois**, lors de sa création.

---

## De liaison

### Avec le mot de passe de gestion (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Le flux de mots de passe crée un** administrateur** token par défaut (vous détenez le mot de passe, vous avez donc déjà le contrôle total). Downscope avec `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Options : `--port <p>` (lorsque l'hôte n'en a pas), `--name <ctx>` (nom du contexte), `--scope read|write|admin`. Un URL complet est honoré tel quel : `omniroute connect https://omni.example.com`.

Lorsque le serveur a activé l'authentification à deux facteurs sur le tableau de bord (Paramètres → Security), le mot de passe seul est refusé : le CLI demande alors le code à l'application d'authentification (ou un code de récupération). Passez-le dès le départ avec `--totp <code>` pour une utilisation non interactive.

Le flux de mot de passe suit la politique de connexion du tableau de bord. Lorsque OIDC est le seul chemin de connexion ou que la connexion par mot de passe uniquement est activée, `omniroute connect` est refusé avec `403` de la même manière qu'une connexion par mot de passe sur un tableau de bord ; en mode mot de passe uniquement, il fonctionne toujours à partir de l'hôte lui-même. Utilisez plutôt un jeton pré-généré (section suivante).

### Avec un token pré-généré

Générez un jeton étendu dans le tableau de bord (ou avec `omniroute tokens create`) et collez-le — sans mot de passe :

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

Le CLI le valide via `GET /api/cli/whoami` et l'enregistre comme contexte actif.

---

## Portées

Trois niveaux, hiérarchiques (`admin ⊃ write ⊃ read`) :

| Portée  | Peut faire                                                                                       |
| ------- | ------------------------------------------------------------------------------------------------ |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                        |
| `write` | lire**+** configure/apply — `setup-codex`, `config set`, combos                                  |
| `admin` | écrire**+** gérer — `tokens` CRUD, ajouter des fournisseurs, des services, des politiques, oauth |

Le serveur déduit la portée requise par chaque route à partir de la méthode HTTP (lecture `GET` →, mutations → écriture) ainsi qu'une liste d'autorisation d'administrateur pour les surfaces sensibles (`/api/cli/tokens`, mutations `/api/providers`, `/api/oauth`, `/api/services`, …). Un jeton avec une portée insuffisante obtient `403` avec un message clair.

> Les routes qui génèrent des processus (`/api/services/*`, `/api/mcp/*`, …) restent** bouclage uniquement** — un jeton distant ne pourra jamais les atteindre, quelle que soit sa portée.

---

## Commandes qui restent sur votre machine

Ces commandes fonctionnent sur la base de données, les fichiers ou les processus de la machine sur laquelle elles s'exécutent :

| Commande                                                                                                                                                 | Pour le serveur distant, utilisez                                         |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` l'atteint pour un nœud compatible) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                        |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                           |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                          |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                               |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | la même commande, sur cette machine                                       |

Lorsque vous nommez un serveur distant avec `--context` ou `--base-url`, ils s'arrêtent, ne changent rien et impriment la commande à utiliser à la place. Lorsqu'il ne vient que du contexte actif ou de l'environnement, `keys add`, `keys list`, `keys remove` et `providers rotate` s'arrêtent aussi ; les autres agissent sur votre machine et le disent.

Les commandes `keys add`, `keys list`, `keys remove`, `providers rotate` et `combo` se tournent vers la base de données de votre machine uniquement lorsque la cible est le propre serveur de votre machine et que ce serveur est éteint. Les trois commandes `keys` le font également lorsque ce serveur ne dispose pas de la route dont il a besoin. Le propre serveur de votre machine signifie une adresse de bouclage sur `PORT` (par défaut `20128`), `DASHBOARD_PORT` ou `API_PORT`. Tout autre port de bouclage peut être un tunnel vers un serveur distant, il compte donc pour un. Un tunnel sur l'un des ports de votre machine ne peut pas être distingué : fermez-le avant d'exécuter ces commandes.

Si vous modifiez `PORT` après avoir enregistré un contexte, le contexte `default` conserve l'ancien port et compte également comme serveur distant. Enregistrez un contexte avec le nouveau port et basculez vers celui-ci :

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Connexion d’Antigravity sur une installation distante

Antigravity utilise l’écran de consentement firstparty/nativeapp de Google. Google ne
fournit le code d’autorisation que lorsque la **redirection loopback**
(`http://127.0.0.1:<port>/callback`) est **accessible depuis le navigateur qui
approuve la connexion**. Sur une installation distante sur un VPS, cette adresse loopback
se trouve sur le serveur, et non sur votre machine ; l’écran de consentement **reste donc
bloqué indéfiniment sans jamais générer de code** — la solution de secours habituelle
consistant à « coller l’URL de callback » ne fournit rien à coller. (Il s’agit d’une
contrainte imposée par Google : le même blocage se produit dans tout proxy utilisant le
client de bureau Antigravity intégré, pas uniquement dans OmniRoute.)

Le tableau de bord détecte ce problème avant que vous ne soyez bloqué : lorsque vous ouvrez
**Providers → Antigravity → Connect** depuis une adresse autre que localhost, l’avis
générique « copier l’URL de callback » est remplacé par les deux solutions ci-dessous,
avec votre hôte et votre port déjà renseignés. (Une adresse de réseau local est également
concernée — `192.168.x.x` n’est pas localhost pour ce callback.)

Il existe deux méthodes prises en charge pour connecter Antigravity à une instance
OmniRoute distante.

### Option A — assistant de connexion local (recommandé)

Exécutez le processus OAuth sur **votre propre ordinateur**, où `127.0.0.1` est accessible.
L’assistant communique directement avec Google, ce qui permet au consentement d’aboutir là
où la version du tableau de bord ne le peut pas.

**Si vous êtes déjà connecté** (`omniroute connect <host>`), vous n’avez rien à copier :
l’assistant transmet automatiquement l’identifiant à cette installation :

```bash
# Sur votre machine LOCALE (nécessite Node.js et un navigateur) :
omniroute connect 192.168.0.15        # une seule fois — génère un jeton de contexte avec une portée administrateur
npx omniroute login antigravity
#   ↳ ouvre l’écran de consentement Google, capture le callback sur un port loopback local,
#     l’échange, puis envoie l’identifiant par POST au contexte actif :
#
#   Antigravity connecté sur http://192.168.0.15:20128 (connexion abc123).
#   Rien à coller — vous pouvez fermer ce terminal.
```

L’envoi s’effectue automatiquement dès que le contexte actif pointe vers une autre
machine. Forcez-le dans un sens ou dans l’autre avec `--push` / `--no-push`, ou ciblez un
contexte précis avec `--context <name>`.

**Si votre machine ne peut pas accéder au VPS** (pare-feu, absence de SSH, poste isolé),
l’assistant fonctionne tout de même — il n’a réellement _besoin_ que de Google. Utilisez
`--no-push`, ou laissez simplement l’envoi échouer : il affichera alors le blob au lieu de
supprimer une autorisation que vous avez déjà effectuée.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Ensuite, dans le tableau de bord **distant** : **Providers → Antigravity → Connect**,
collez le blob `omniroute-cred-v1.…` dans le champ de l’**Étape 2** (il accepte soit une
URL de callback, soit un blob d’identifiant). OmniRoute le décode, exécute l’intégration
Cloud Code côté serveur et conserve la connexion.

> Le blob contient un jeton d’actualisation — traitez-le comme un mot de passe. Lors d’un
> envoi automatique, il est transmis une seule fois via la connexion authentifiée de
> votre contexte ; lors d’un collage, il est transmis via la connexion à votre tableau de
> bord. Dans les deux cas, il est stocké chiffré au repos, et un envoi réussi ne l’affiche
> jamais dans votre terminal.

Options : `--no-browser` (afficher l’URL au lieu de l’ouvrir automatiquement), `--port <n>`
(fixer le port loopback), `--timeout <ms>`, `--push` / `--no-push` (remplacer le mode de
transmission automatique), `--context <name>` (cibler un contexte précis).

### Option B — tunnel de redirection locale SSH

Si vous disposez d’un accès SSH au VPS, redirigez le port du tableau de bord afin que le
callback loopback revienne jusqu’au serveur par l’intermédiaire du tunnel :

```bash
# Sur votre machine LOCALE :
ssh -L 20128:127.0.0.1:20128 user@your-vps
# ouvrez ensuite http://localhost:20128 dans votre navigateur LOCAL et connectez Antigravity
# normalement — la redirection 127.0.0.1:20128/callback atteint désormais le VPS via SSH.
```

Comme vous accédez au tableau de bord à l’adresse `localhost:20128`, le consentement Google
aboutit et le callback est transmis au serveur par le même tunnel — aucun blob n’est
nécessaire. Maintenez le tunnel ouvert jusqu’à ce que la connexion soit indiquée comme
active.

Contrairement aux fournisseurs à loopback fixe ci-dessous, **une seule redirection
suffit** ici : le callback Antigravity utilise directement le port du tableau de bord ;
il n’est donc pas nécessaire de créer un second tunnel pour un port propre au fournisseur.

> Une autre solution entièrement sans interface graphique (sans assistant ni tunnel)
> consiste à configurer vos **propres** identifiants OAuth Web Google et une URL de base
> publique ; consultez les variables d’environnement OAuth du fournisseur. Les deux
> options ci-dessus ne nécessitent aucune configuration Google supplémentaire.

---

## Connexion de Codex / Grok sur une installation à distance (fournisseurs de bouclage fixe)

Codex, xAI (`xai-oauth`) et Grok CLI (`grok-cli`) enregistrent un** fixé** bouclage `redirect_uri` avec leur application OAuth en amont. OmniRoute ne peut pas le changer — le fournisseur renvoie toujours le navigateur à la même adresse codée en dur :

| Fournisseur | Correction du rappel vers lequel le fournisseur redirige |
| ----------- | -------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                    |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                        |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                        |

`localhost` ça veut dire** la machine exécutant le navigateur** , tandis que le serveur de rappel PKCE de OmniRoute écoute sur le** du serveur** bouclage. Ouvrez le tableau de bord à une adresse LAN comme `http://192.168.0.15:20128` et les deux ne se rencontrent jamais : le code d'autorisation est transmis au `localhost:1455` de votre propre ordinateur portable, où rien n'écoute, et le fournisseur échoue à la connexion sans faire apparaître d'erreur.

Le tableau de bord le détecte avant d'ouvrir la fenêtre contextuelle et affiche la commande tunnel au lieu de laisser la connexion échouer silencieusement (#8046).

### Réparer — en avant** les deux** ports

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Deux transferts sont nécessaires, et le transfert d'un seul échoue toujours :

- **`20128`** (le port du tableau de bord) rend l'origine true-localhost, ce qui fait que OmniRoute démarre le serveur de rappel PKCE du tout — une origine LAN n'atteint jamais cette branche.
- **`1455`** (le port de rappel fixe du fournisseur) est l'endroit vers lequel le navigateur est renvoyé ; il doit passer par le bouclage du serveur.

Remplacez `1455` par `56121`/`56122` lors de la connexion xAI ou Grok CLI, et `20128` par le port actuel de votre tableau de bord. Gardez le tunnel ouvert jusqu'à ce que la connexion s'affiche comme active.

> **Pas d'accès SSH ?** Codex et Grok CLI acceptent également un jeton collé — le** Coller la clé API** /** Importer auth.json** dans la boîte de dialogue de connexion. Ce chemin n'a pas de rappel de bouclage, il fonctionne donc depuis n'importe quelle origine. Codex accepte en outre un jeton d'accès nu ou un blob de session `~/.codex/auth.json`. Un jeton d'accès personnel Codex opaque (`at-...`) va dans le** Jeton d'accès** languette. Le compte est vérifié avant que le jeton ne soit enregistré. Le jeton a une durée de vie limitée et doit faire l'objet d'une rotation, même si l'émetteur ne propose aucune expiration. La suppression de la connexion locale ne révoque pas le jeton en amont. Révoquez-le sur https://chatgpt.com/admin/access-tokens. Il s'agit d'une compatibilité avec un identifiant officiel pour un déploiement privé de confiance, et non d'une approbation. La page dédiée au jeton d'accès décrit actuellement les espaces de travail Business et Enterprise ; les documents génériques d'authentification Codex décrivent toujours Enterprise.

---

## Gestion des jetons

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ affiche le secret UNE seule fois : copiez-le maintenant
omniroute tokens list                 # masqués : id, nom, portée, préfixe, statut, expiration
omniroute tokens revoke <id|prefix>   # révoque immédiatement
omniroute tokens scopes               # explique les trois portées
```

Les commandes `tokens` exigent un identifiant **admin**. Vous pouvez aussi gérer les jetons dans le tableau de bord, sous **Paramètres → Jetons d'accès** (créer, révoquer, copier une seule fois).

Un jeton ne peut jamais être créé avec plus de privilèges que n'en possède son créateur. Un jeton `admin` ne peut être créé que par l'opérateur : la session du tableau de bord, la CLI locale sur le serveur lui-même, ou `omniroute connect` avec le mot de passe. Les identifiants machine (un jeton d'accès `admin`, ou une clé d'API de portée `manage`/`admin`) ne peuvent créer que des jetons `write` et `read` ; demander `--scope admin` renvoie `403`. Désactiver la connexion n'ouvre pas la création : un jeton d'accès de n'importe quelle portée est un identifiant que les routes toujours authentifiées acceptent, si bien qu'un appel anonyme reçoit `401` quelle que soit la portée.

---

## Configurer une CLI de code depuis le catalogue distant

`omniroute configure` lit le catalogue de modèles en direct du **serveur actif** et écrit une configuration sur **votre** machine.

```bash
omniroute configure codex
#   Fournisseurs : glm, kmc, ollamacloud, opencode-go, …
#   Fournisseur : glm
#   Identifiant du modèle : glm/glm-5.2
#   ✔ Écrit ~/.codex/glm52.config.toml
#   Utilisation :  codex --profile glm52

# non interactif
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# garder un modèle fréquemment utilisé en tête du sélecteur interactif
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Le sélecteur ne conserve que les identifiants de modèle (jamais d'URL ni d'identifiants) dans le fichier local `model-preferences.json`, par contexte et par cible CLI. Les favoris s'affichent avant les sélections récentes ; utilisez `--unfavorite` pour retirer un modèle sélectionné de cette liste de contexte/cible.

Le profil écrit référence la clé d'inférence par une variable d'environnement (`OMNIROUTE_API_KEY`) : le secret n'est jamais écrit sur le disque. Pour la configuration de base unique de Codex (le bloc `[model_providers.omniroute]`), voir [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Lancer une CLI contre le serveur distant (sans écrire de configuration)

`omniroute run <target>` tient aussi compte du contexte actif : l'URL de base distante et l'identifiant du contexte ne sont injectés que dans le processus lancé.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → distant
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Aperçu exact de ce qui serait lancé (noms des variables d'environnement uniquement, jamais les valeurs) :
omniroute run codex --dry-run --json
```

Cibles : `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`
(source unique : `bin/cli/cli-manifest.mjs`). Qwen et Gemini s'exécutent dans un répertoire personnel temporaire isolé, supprimé à la sortie, de sorte que le lancement ne touche jamais votre configuration personnelle des outils et n'y fuite pas.

### Commandes de configuration par CLI

Chaque CLI prise en charge dispose d'une commande de configuration compatible avec le serveur distant (toutes respectent le contexte actif, ou `--remote <url> --api-key <key>`) :

| CLI         | Commande                   | Ce qu'elle écrit                                                                                                                                                                                          |
| ----------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profils `~/.codex/<name>.config.toml` (par modèle)                                                                                                                                                        |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (par modèle)                                                                                                                                                    |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` : le fournisseur `omniroute` compatible openai, avec chaque modèle du catalogue (lancez `opencode -m omniroute/<model>`)                                               |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (mode CLI) + affiche les paramètres de l'extension VS Code à coller (compatible OpenAI, Base URL **sans** `/v1`)                                               |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + paramètres VS Code `kilocode.*` : compatible OpenAI, Base URL **avec** `/v1`                                                                                      |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI `cn`) : `provider: openai`, `apiBase` **avec** `/v1`, clé via `${{ secrets.OMNIROUTE_API_KEY }}`                                                       |
| Cursor      | `omniroute setup-cursor`   | affiche les étapes dans l'application (Paramètres → Modèles → Override OpenAI Base URL **avec** `/v1` + clé + modèle). La configuration de Cursor est une base SQLite opaque : panneau de chat uniquement |
| Roo Code    | `omniroute setup-roo`      | écrit un JSON d'import Roo (`~/.omniroute/roo-settings.json`), définit `roo-cline.autoImportSettingsPath` et affiche les étapes de l'interface (compatible OpenAI, Base URL **avec** `/v1`)               |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` : fournisseur `openai-compat`, `base_url` **avec** `/v1`, clé via `$OMNIROUTE_API_KEY`                                                                                       |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` : `language_models.openai_compatible.omniroute`, `api_url` **avec** `/v1`, clé lue par Zed depuis `$OMNIROUTE_API_KEY` (jamais écrite)                                      |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **sans** `/v1` + `GOOSE_MODEL`) + recette d'environnement                                                                          |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **sans** `/v1` + `model: openai/<id>`) + recette d'environnement (`aider --message --yes`)                                                                         |
| Qwen Code   | `omniroute setup-qwen`     | entrée `modelProviders.openai` V4 dans `~/.qwen/settings.json` + `OMNIROUTE_API_KEY` dans `~/.qwen/.env`                                                                                                  |

```bash
# OpenCode (fournisseur compatible openai, tous les modèles du catalogue, VPS distant)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # ne garder que les modèles correspondants
opencode -m omniroute/glm/glm-5.2 "..."          # exportez d'abord OMNIROUTE_API_KEY
```

> OpenCode dispose aussi d'une intégration **plugin** plus riche : `omniroute setup opencode`
> (désormais compatible avec le serveur distant via `--remote`) installe `@omniroute/opencode-plugin`.
> `setup-opencode` est l'alternative légère compatible openai. La clé d'API est référencée via
> `{env:OMNIROUTE_API_KEY}` et n'est jamais écrite sur le disque.
>
> Sur OpenCode v2, utilisez plutôt `@omniroute/opencode-plugin-v2` : même catalogue, mais un
> contrat de chargement différent. Il lit la clé dans le magasin d'identifiants propre à OpenCode
> lorsque l'intégration est connectée, de sorte qu'une passerelle distante n'a besoin d'aucune clé
> dans `opencode.json`.

---

## Gestion des contextes (basculement entre serveurs)

UN** contexte** est un serveur enregistré (baseUrl + des informations d'identification + ). `omniroute connect` en crée un et le rend actif ; à partir de là, les commandes le ciblent. Gérez et basculez entre eux avec `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Changer de serveur** Les commandes — suivent le contexte actif, sauf [celles qui restent sur votre machine](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Ajouter un contexte manuellement** (au lieu de `connect`), inspectez ou renommez :

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Supprimer un contexte** — demande une confirmation ; passez `--yes` pour l'ignorer (obligatoire pour les scripts/shells non interactifs, qui autrement déclinent en toute sécurité) :

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) ne peut pas être supprimé. La suppression du contexte actif revient à `default`. Astuce : la suppression d'un contexte ne fait que supprimer le** locale** les informations d'identification enregistrées — révoquent le jeton sur le serveur avec `omniroute tokens revoke <id>` pour supprimer l'accès.

**Exporter/importer** contextes (par exemple pour les déplacer entre les machines). Les exportations omettent les informations d'identification par défaut, y compris les informations d'identification stockées par le fichier de secours. Utilisez `--include-secrets` explicitement lorsqu'une sauvegarde portable portant des informations d'identification est nécessaire :

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` résout les références du trousseau avant l'exportation et échoue si les informations d'identification référencées ne peuvent pas être lues. `--no-secrets` a toujours la priorité. Les fichiers d'exportation sont écrits de manière atomique avec le mode `0600`. Traitez une exportation explicite contenant un secret comme du matériel secret. Sur les systèmes sans tête sans trousseau OS utilisable, le CLI revient à `config.json` avec le mode `0600` et imprime un avertissement unique ; un export par défaut reste rédigé dans ce mode.

---

## Vérification rapide de bout en bout

Voici un cycle de vie prêt à copier-coller pour vérifier depuis zéro une configuration distante : connexion, création d’un
jeton à portée limitée, acheminement d’une commande, retour au contexte précédent et nettoyage. Remplacez
`192.168.0.15` par l’hôte ou l’adresse IP de votre serveur (Tailscale, réseau local ou URL
publique `https://…`).

```bash
# 1. Connexion (mot de passe → jeton administrateur, enregistré comme contexte qui devient actif)
omniroute connect 192.168.0.15                 # ou : --key oma_live_xxxx  (sans mot de passe)
omniroute contexts current                     # affiche le serveur distant et la portée

# 2. Utilisation — les commandes de gestion s’exécutent désormais sur le serveur distant
omniroute tokens create --name laptop --scope read   # crée un jeton avec une portée plus restreinte
omniroute tokens list                                 # liste masquée provenant du serveur distant

# 3. Basculement entre les contextes
omniroute contexts use default                 # → local
omniroute contexts use 192-168-0-15            # → de nouveau distant (nom obtenu via `contexts list`)

# 4. Nettoyage. REMARQUE : `contexts remove` supprime uniquement l’identifiant LOCAL —
#    cette commande ne révoque PAS le jeton sur le serveur. Révoquez-le d’abord côté serveur si vous
#    souhaitez réellement supprimer l’accès.
omniroute tokens revoke <id|prefix>            # supprime l’accès sur le serveur
omniroute contexts remove 192-168-0-15 --yes   # supprime le contexte local (même s’il est actif → retour à default), sans confirmation
```

> `--yes` rend `contexts remove` non interactif (requis dans les scripts/CI ; sans
> cette option, un shell non interactif refuse l’opération en toute sécurité au lieu de rester bloqué). La suppression du
> contexte **actif** entraîne automatiquement le retour à `default`.

---

## Notes de sécurité

- Le jeton en texte clair n’est affiché qu’une seule fois ; seul son hachage SHA-256 est conservé (comme pour les clés API).
- `omniroute connect` réutilise le verrouillage contre les attaques par force brute lors de la connexion ainsi que la journalisation d’audit.
- Privilégiez HTTPS ou un Tailnet pour le transport ; un hôte seul utilise par défaut `http://`
  pour faciliter l’utilisation sur un réseau local/Tailscale — transmettez une URL `https://…` complète pour TLS.
- Le fichier de contexte local recommandé est `~/.omniroute/config.json` (`chmod 600`)
  et ne contient qu’une `credentialRef` ; le jeton lui-même est stocké dans le
  trousseau du système d’exploitation (`keytar`) et n’est jamais affiché dans les journaux. Les installations sans interface qui ne disposent pas d’un
  trousseau natif fonctionnel utilisent explicitement le même fichier `0600` comme solution de secours et
  émettent un avertissement une seule fois. Utilisez `omniroute contexts migrate --yes` après avoir installé un
  backend de trousseau.

---

## Points de terminaison de l’API (référence)

| Méthode | Route                 | Authentification              | Portée                                  |
| ------- | --------------------- | ----------------------------- | --------------------------------------- |
| POST    | `/api/cli/connect`    | mot de passe ; 2FA si activée | — (publique, protégée par mot de passe) |
| GET     | `/api/cli/whoami`     | jeton d’accès                 | read                                    |
| GET     | `/api/cli/tokens`     | jeton d’accès                 | admin                                   |
| POST    | `/api/cli/tokens`     | jeton d’accès                 | admin                                   |
| DELETE  | `/api/cli/tokens/:id` | jeton d’accès                 | admin                                   |

Consultez [openapi.yaml](../openapi.yaml) pour les schémas complets.
