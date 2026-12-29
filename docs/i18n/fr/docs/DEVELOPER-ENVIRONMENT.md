# Developer environment notes (Français)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Cette page explique le comportement local du fichier `.env` du projet ainsi que la manière de gérer les fichiers d’environnement et les secrets lors du développement d’OmniRoute.

## Configuration du paiement

Exécutez ces commandes dans une caisse avec sa propre arborescence de dépendances.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Le script d'installation prépare le profil `root-dev`, vérifie les dépendances installées, synchronise `.env` à partir de `.env.example` et installe Husky. Exécutez à nouveau `npm run env:sync` après avoir apporté les modifications au modèle. Les valeurs existantes sont préservées.

CI s'installe avec `npm ci --ignore-scripts` et utilise [la politique révisée](../config/quality/npm-install-scripts.json) pour les tâches nécessitant Bun ou OpenCode. Il exécute les vérifications d'exécution natives et synchronise `.env` pour les nouvelles installations et les caches de dépendances restaurés. Pour voir quel hook un profil sélectionne, exécutez `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Points clés :

- Le `.gitignore` du référentiel ignore déjà les fichiers `.env*` (voir l'entrée `.gitignore` ). Ne supprimez ou ne modifiez pas cette règle, sauf si vous avez délibérément l'intention de valider un exemple de fichier spécifique et de disposer d'un processus documenté pour celui-ci.
- Si un vrai secret est accidentellement validé dans le référentiel, rotate/revoke immédiatement les informations d'identification et supprimez-le de l'historique du référentiel (par exemple, en utilisant `git filter-repo` ou un workflow de correction équivalent). Contactez le propriétaire security/contact si vous avez besoin d'aide.
- Pour CI et la production, utilisez les secrets CI ou un gestionnaire de secrets (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, etc.) plutôt que de valider des secrets dans des fichiers.

## Workflow local recommandé

- Conservez `.env` uniquement dans votre espace de travail local. Utilisez `.env.example` (déjà suivi) pour documenter les variables requises et les valeurs d’exemple acceptables.
- Lorsque vous exécutez localement des tests nécessitant des valeurs similaires à des secrets, privilégiez des valeurs fictives synthétiques ou des clés éphémères générées lors de l’exécution plutôt que de véritables identifiants.
- Ajoutez un court commentaire dans les tests qui utilisent des valeurs fictives afin que les relecteurs comprennent que les données de test sont synthétiques.

## Remarques sur les outils d’analyse

- Certaines ressources compilées ou binaires (par exemple, des blobs WASM intégrés et encodés en base64) peuvent contenir des sous-chaînes ASCII ressemblant à des identifiants et ainsi déclencher les outils textuels de détection de secrets. Si ces ressources sont légitimes, ajoutez-les à la liste d’autorisation de l’outil d’analyse ou excluez les répertoires concernés dans sa configuration.

## Si vous découvrez une fuite

1. Effectuez immédiatement une rotation ou une révocation de la clé.
2. Supprimez le secret de l’historique et effectuez, si nécessaire, un envoi forcé de la branche nettoyée.
3. Informez les responsables de la maintenance et suivez la liste de contrôle de réponse aux incidents de votre organisation.
