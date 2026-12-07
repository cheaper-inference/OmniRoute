# Quality Gates Reference (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Ce document constitue la référence faisant autorité pour tous les contrôles qualité de CI d’OmniRoute.
Il décrit chaque contrôle, ce qu’il valide, la tâche de CI dans laquelle il s’exécute, s’il utilise
une base de référence à effet de cliquet ou une politique de réussite/échec, et s’il bloque la compilation ou est consultatif.

Pour un bref résumé et la politique de liste d’autorisation, consultez la section « Quality Gates & Ratchets »
dans `AGENTS.md`. Pour l’évaluation critique, la classification de maturité et le
plan de réplication indépendant des outils du même système, consultez le
[guide des contrôles qualité](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventaire des gates et profils d’exécution

### Admission des candidats

Les workflows CI et Quality Gates émettent chacun un verdict stable : `Gate / CI` et
`Gate / Quality`. Leur politique d’admission versionnée répertorie chaque tâche amont
comme requise ou consultative. Une tâche requise applicable doit réussir : les résultats
manquants, annulés, ignorés, en attente et inconnus ne peuvent pas établir PASS. Une
classification valide docs-only ou catalog-only peut rendre une voie de code non applicable ;
une PR sans code doit alors exécuter la tâche `test-doc-pinned` (condition `pr-without-code`) ;
une PR brouillon n’est pas un candidat accepté. Le label `hotfix` ne dispense pas de fournir
des éléments probants.

Les deux workflows couvrent les PR vers les branches main/release, les pushes vers `main`, les
déclenchements manuels et les événements merge-group. Les pushes, déclenchements et
merge-groups exécutent la sélection complète. Les pushes vers `release/**` ne les démarrent pas
(2026-10-18) : chaque modification a déjà exécuté la matrice sur sa PR et la combinaison
fusionnée relève de Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Les forks et les merge groups utilisent des runners hébergés pour les tâches qui sélectionnent
autrement des runners auto-hébergés ; une capacité hébergée suffisante doit être vérifiée avant
le déploiement.

Une PR ordinaire exécute la sélection rapide. Les voies `full-code` de la politique d’admission
(artefact de package, smoke test Electron, Bun SQLite, clients d’écosystème et de protocole)
s’exécutent uniquement sur un brouillon de file Mergify ou lors d’une exécution complète :
`gh workflow run ci.yml --ref <branch>`. La suite d’intégration (`test-integration`, deux
shards) a quitté ces voies le 2026-11-28 et s’exécute sur chaque PR de code prête : lorsqu’elle
ne s’exécutait que dans le lot omni-queue, une PR qui cassait un test d’intégration était verte
individuellement et rouge dans le lot.

Les tests E2E de navigateur (`test-e2e`, neuf shards, condition `e2e-surface`) les ont quittées
le 2026-11-29 pour la même raison : #21442 a modifié une modale du tableau de bord, ignoré les
tests E2E dans sa propre CI et échoué sur une spécification dans le lot omni-queue. Une
exécution complète les lance toujours pour chaque diff contenant du code qui n’est pas limité
aux tests. Une PR prête les exécute, et `Gate / CI` les exige, lorsque le diff touche la surface
E2E ; les autres PR les ignorent. La surface est une sortie unique du classifieur, `e2eSurface`
(`touchesE2eSurface()` dans `scripts/quality/classify-pr-changes.mjs`), lue à la fois par le
`if` de la tâche et par la condition d’admission. Elle lit ce que la PR modifie au-dessus du
dernier commit de base : les fichiers du commit de fusion extrait par l’exécution, comparés à
son premier parent
(`scripts/quality/pr-merge-files.mjs`, passé avec `--e2e-surface-from`). Les autres indicateurs
lisent `base.sha..head.sha`, et sur une PR en retard sur sa base, ce diff répertorie également,
dans le sens inverse, ce que la base a modifié depuis le point de divergence (#21344, 103 commits
de retard : 333 fichiers contre 8). Lorsque la liste du commit de fusion ne peut pas être lue,
`e2eSurface` vaut `true`. La surface comprend :

- l’interface : le domaine de modification `ui` (`src/app/(dashboard)/**` et
  `src/shared/components/**`), le reste de `src/app/**` sans `src/app/api/**` et sans les
  gestionnaires de routes (les pages hors du tableau de bord, les layouts, `globals.css`, les
  pages d’erreur) ainsi que le kit fourni `packages/ui-kit/**`, dans chaque cas sans leurs
  tests ni leurs documents ;
- les éléments par lesquels passe chaque page : `src/proxy.ts` et `src/server/authz/**` (le
  pipeline authz décide de l’accès à chaque page, y compris le chemin vers `/login`),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (une mise à niveau de `next`, `react`
  ou `@playwright/test` modifie l’application ou le propre runner de la suite),
  `src/i18n/request.ts` et `src/i18n/routeNamespaces.generated.json`, sans leurs tests ni
  leurs documents ;
- les propres fichiers de la suite : `tests/e2e/**` sans les fichiers `*.test.*` qui s’y
  trouvent (`ecosystem`, `protocol-clients` et `system-failover` relèvent d’autres tâches ;
  le `testMatch` de Playwright est `**/*.spec.ts`, donc ce qui compte, ce sont les specs et les
  modules voisins qu’elles importent), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` et
  `scripts/dev/run-next-playwright.mjs` (le serveur que Playwright démarre).

Délibérément exclus, afin qu’une telle PR satisfasse tout de même les specs E2E en premier dans
le lot omni-queue :

- `package.json` seul : ses scripts changent souvent et ne modifient pas l’application (une
  mise à niveau de dépendance modifie également `package-lock.json`, qui est pris en compte) ;
- `public/**` : les fichiers statiques que le serveur fournit tels quels ;
- `src/i18n/messages/**` : un diff limité au catalogue n’est pas du code, donc le build
  nécessaire à la tâche E2E ne s’exécute pas pour celui-ci, et la vague de traduction relève de
  la release ;
- les hooks et stores partagés en dehors de ces chemins : aucun préfixe de chemin ne permet de
  les délimiter sans graphe d’importation ;
- le code backend : `src/app/api/**` et chaque gestionnaire de routes Next
  (`route.ts`, `.tsx`, `.js`, `.mjs`) situé ailleurs sous `src/app/**`, comme
  `src/app/a2a/route.ts` et `src/app/healthz/route.ts`. Un gestionnaire sous
  `src/app/(dashboard)/**` reste dans le domaine `ui`.

Les PR qui doivent exécuter les neuf shards avant `Gate / CI` en raison de cette condition,
en plus des PR de fonctionnalités sur la surface :

- la PR de release vers `main`, dès qu’elle quitte l’état de brouillon : son commit de fusion
  porte l’intégralité du cycle ;
- les PR de synchronisation (`main` vers la prochaine `release/vX.Y.Z`) dont la fusion apporte
  un fichier d’interface ou l’un des éléments ci-dessus ;
- la PR robot issue de `chore/derived-refresh` lorsqu’elle modifie
  `config/quality/e2e-timings.json`.

Chaque reçu JSON identifie le SHA extrait, l’exécution du workflow et la tentative.
La CLI rejette toute discordance entre le SHA du checkout et celui de l’événement. Les tests
de workflow lient l’appartenance à la politique à la liste `needs` de la tâche de verdict afin
qu’une voie ajoutée ou supprimée ne puisse pas disparaître silencieusement. Les reçus couvrent
leur propre workflow, et non la publication, le déploiement ou les mécanismes internes d’un
scanner consultatif existant. L’activation des deux noms de contrôle dans les règles de branche
constitue une modification administrative distincte ; l’ajout de ces tâches ne protège pas à
lui seul une branche.

### File de fusion

> **2026-11-19 : la file de fusion Mergify est retirée** (décision du propriétaire). `.mergify.yml` ne
> définit plus de file et refuse les commandes Mergify qui fusionnent ou réécrivent une pull request.
> Les PR de publication sont fusionnées manuellement conformément aux règles du dépôt « Require green gates on the active
> release » (`Gate / CI` + `Gate / Quality`) jusqu'à ce que omni-queue fonctionne en mode réel, puis via
> omni-queue ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). La gestion par les workflows des brouillons Mergify décrite ci-dessous
> se trouve toujours dans `ci.yml` et `quality.yml`, mais aucun brouillon Mergify n'est désormais ouvert.

L'étiquette `queue` envoie une PR dans la file Mergify (`.mergify.yml`). Mergify ouvre une PR brouillon sur
une branche `mergify/merge-queue/`, la CI y exécute la sélection complète, puis la PR d'origine est fusionnée
lorsque `Gate / CI`, `Gate / Quality` et `Merge integrity (changelog + generated skills)` réussissent.

Après un retrait de la file, un push ne remet pas toujours la PR dans la file. Commentez `@mergifyio queue` dessus.

### Modifications du titre/corps de la PR et changements de cible

`ci.yml`, `quality.yml` et `api-route-typecheck.yml` écoutent l'événement `pull_request` `edited`,
que GitHub envoie pour deux raisons différentes :

- **Un changement de base** (une nouvelle cible, comme lors de chaque gel de publication). L'événement contient
  `changes.base`. L'exécution valide le head sur sa nouvelle base exactement comme lors d'un `synchronize`, dans
  le groupe de concurrence partagé, et annule donc l'exécution obsolète sur l'ancienne base.
- **Une modification du titre ou du corps** (`changes.title` ou `changes.body`, sans `changes.base`). Les bots en effectuent
  plusieurs par pull request : Mergify écrit le résumé de sa file dans ses brouillons, CodeRabbit son
  résumé, et l'application Blacksmith son pied de page. Une telle exécution utilise son propre groupe de concurrence
  (`-metadata-edit-<run_id>`), et ne peut donc pas annuler l'exécution réelle sur le même head ; chaque tâche est ignorée,
  y compris `Merge integrity`. L'exécution se termine par `skipped`.

Un événement `edited` qui ne nomme aucune modification exécute tout.

Une tâche ignorée est nommée par son expression `name:` non évaluée ; chaque tâche dont la vérification est
lue par un consommateur au moyen de son nom (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`) possède donc un nom d'expression. La tâche ignorée d'une exécution de modification
ne prend alors jamais le nom requis, et la vérification de l'exécution réelle reste la plus récente portant ce nom
pour les règles de branche, Mergify et omni-queue. Une vérification ignorée portant le nom requis serait considérée
comme réussie par les règles de branche et comme échouée par Mergify, ce qui a retiré la PR #18961 de la file à une
occasion (2026-11-04). omni-queue ne permet pas à une exécution qui s'est terminée par `skipped` de remplacer les
exécutions réelles sur ce head ([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Le contrat est verrouillé par `tests/unit/ci-mergify-candidate.test.mjs` et
`tests/unit/merge-queue/workflows.test.mjs`.

### Éléments de preuve conservés dans le réducteur d'acceptation

`scripts/quality/validate-release-acceptance.mjs` réduit un plan fourni et ses manifestes ; il n'établit pas que
le plan couvre l'intégralité du pipeline de publication. Ses rapports définissent explicitement
`releaseAcceptance: false`, même lorsque ce plan est `VERIFIED`. Le workflow `release-acceptance.yml` utilise
toujours des fixtures simulées, et non de véritables reçus de build, de package, de démarrage ou de promotion.

La CLI exige `--evidence-root` pour vérifier les éléments de preuve conservés. Les fichiers sont résolus comme
`<evidence-root>/<artifact_id>/<member>` et hachés avec SHA-256. Un enregistrement PASS sans élément de preuve,
un fichier manquant ou modifié, un chemin non sûr ou un lien symbolique empêche la vérification. Les fichiers
manquants ne sont pas équivalents à des journaux vides réussis. Les vérifications existantes de SHA, d'exécution et
de tentative restent indépendantes : des octets correspondants ne peuvent pas rattraper un reçu obsolète.
L'intégrité du fichier ne prouve ni l'authenticité de l'exécution ni la promotion de l'artefact.

### Inventaire de l'analyse statique

L'inventaire versionné des alias npm et l'appartenance à l'analyse statique se trouvent dans
`config/quality/gate-manifest.json`. Exécutez `npm run check:gate-manifest` pour valider les noms de scripts et
les commandes exactes par rapport à `package.json` ; les ajouts, suppressions et dérives de commandes font échouer
à la fois le hook local et les tâches de classification des modifications dans la CI. Un alias n'est ni une tâche
de workflow, ni une instance de matrice, ni un cas de test : ces nombres ne doivent pas être présentés comme
interchangeables.

Utilisez `npm run quality:scan -- --list` ou `npm run quality:scan:fast -- --list`
pour examiner les alias sélectionnés sans les exécuter. Le runner invoque le point d'entrée npm, et son environnement
d'exécution (y compris Bun lorsqu'il est configuré) est donc préservé. Le manifeste répertorie séparément les alias
situés en dehors de ces profils et interdit les commandes de maintenance dans les profils d'analyse en lecture seule.

Ces profils couvrent uniquement l'analyse statique. Ils ne certifient ni les tests du produit, ni la couverture,
ni le packaging, ni les vérifications externes, ni l'acceptation complète d'une publication candidate.
L'admission du workflow utilise `config/quality/admission-policy.json` et `scripts/quality/admission-verdict.mjs`
qui lui sont associés. Les profils de l'observateur des publications restent séparés ; examinez indépendamment
leurs vérifications et leurs reçus applicables. Les commandes statiques complètes de l'observateur sont déclarées
dans `config/quality/release-green-static-profile.json`, notamment `audit:deps`, la sélection des tests de mutation
et les vérifications de traduction. Le chargeur valide les commandes npm par rapport à package.json et aux déclarations
modélisées de CI/Quality ; il rejette les dérives au lieu d'exécuter les jetons shell comme des arguments. La sortie
SKIP/INCOMPLETE requise du scanner ne peut pas établir PASS. Le profil consigne ses exclusions externes et ne
remplace ni la couverture hébergée, ni les matrices de tests, ni les éléments de preuve de package ou de déploiement.
L'inventaire rédactionnel ci-dessous est une référence, et non la preuve qu'une porte de contrôle s'est réellement exécutée.

Les scripts se trouvent sous `scripts/check/` (portes de contrôle de politique) et `scripts/quality/` (moteur de
ratchet). La source de vérité de la CI est `.github/workflows/ci.yml`.

### Chemin rapide des PR de publication (`quality.yml`)

`.github/workflows/quality.yml` complète la CI pour les PR vers main/release, les push vers `main`,
le déclenchement manuel et les groupes de fusion. Les PR utilisent des vérifications rapides filtrées
selon les chemins. La compilation en double, désactivée en permanence, a été supprimée ; les
vérifications réelles de compilation, de création de paquet et de démarrage restent dans la CI.
La suite de tests unitaires et vitest s’exécutent uniquement dans la CI (`Unit Tests (N/16)` et `Vitest`).

| Job                                              | Portée                                                                                                                                                  | Bloquant                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `Docs Gates (fast-path)`                         | PR de documentation/code ; références de documentation de l’API et docs-all                                                                             | Oui                           |
| `Fast Quality Gates`                             | PR de code ; vérifications statiques qu’aucun job de ci.yml n’exécute, seuils sur le nouveau code, seuil TS7, tests frères oubliés (à titre informatif) | Oui                           |
| `Impacted unit tests (TIA shadow)`               | PR de code ; tests unitaires concernés par la modification, comme éléments probants pour #8084 (hors de `Gate / Quality`)                               | Non                           |
| `Merge integrity (changelog + generated skills)` | PR non brouillon ; synchronisation du changelog et des compétences générées                                                                             | Oui, y compris pour les forks |

#### Rapport sur les tests frères oubliés

`npm run check:forgotten-sibling-tests` s’exécute comme étape à titre informatif de `Fast Quality Gates` et réutilise
le résolveur d’importation utilisé par la carte d’impact des tests.
Pour chaque module de production modifié, il signale les chaînes déterministes
`changed module/symbol -> static consumer -> candidate sibling test` lorsque le test candidat
est absent du diff de la pull request. Le résumé Markdown et le résultat JSON sont conservés comme
artefact de workflow `forgotten-sibling-tests` pour permettre un étalonnage avant tout déploiement bloquant.

Les réexportations de barils et les importations dynamiques servent uniquement aux diagnostics de résolution ; elles ne créent
jamais de signalement bloquant. Les exceptions examinées se trouvent dans
`config/quality/forgotten-sibling-allowlist.json`. Chaque entrée doit nommer le consommateur et le test candidat,
fournir une justification précise et contenir un lien vers une issue ou une pull request GitHub. Les entrées mal formées
échouent par défaut. Les exceptions ne peuvent pas supprimer un test candidat supprimé ni un diff qui ajoute `.skip`/`.todo` ;
l’affaiblissement des assertions et les autres mécanismes de masquage restent pris en charge par la vérification
indépendamment bloquante `check:test-masking`.

### Job : `lint`

S’exécute pour les modifications de code dans les PR admises vers `main` ou `release/**`. Bloque la fusion en cas d’échec.

| Script (`npm run ...`)            | Valide                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Bloquant                                    |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | La version de Node.js se trouve dans la plage prise en charge                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Oui                                         |
| `check:cycles`                    | Les imports circulaires dans tout `src/` + `open-sse/` (basés sur l’AST, avec résolution de `paths` dans tsconfig). En mode autonome, se termine avec le code 1 dès qu’un cycle existe (échec par défaut depuis #15281) et répertorie les composantes fortement connexes. `check:cycles:ratchet` (ce qu’exécute la CI) bloque lorsque le nombre dépasse le plafond `metrics.cycles` dans `quality-baseline.json` — actuellement 14, `direction: down`, il ne peut donc que diminuer (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Oui (ratchet)                               |
| `check:boundary`                  | Couplage `open-sse → src` : imports uniques de fichier à fichier depuis le moteur vers l’application (`scripts/quality/measure-boundary.mjs` ; la liste des arêtes constitue le backlog de remédiation v4 core/module-split). En mode autonome = rapport informatif (comme `quality:boundary`). `check:boundary:ratchet` (ce qu’exécute la CI, également dans la boucle ratchet des fast-gates de `quality.yml`) bloque lorsque le nombre dépasse le plafond `metrics.boundaryOpenSseToSrc` dans `quality-baseline.json` — initialisé à la valeur mesurée de 771, `direction: down` ; `--update` ne peut que le réduire ; relatif à la base sur les PR (`--base-ref`, voir ci-dessous)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Oui (ratchet)                               |
| `check:route-validation:t06`      | Schémas Zod présents sur toutes les routes (politique de niveau 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Oui                                         |
| `check:any-budget:t11`            | Le nombre de `@ts-expect-error // any` ne dépasse pas le budget (catraca de niveau 11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Oui                                         |
| `check:provider-consistency`      | Chaque fournisseur dans `providers.ts` possède une entrée correspondante dans `providerRegistry.ts` (et inversement, dans la liste d’autorisation)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Oui                                         |
| `check:model-lifecycle`           | Les trois tables de routage maintenues manuellement restent cohérentes avec l’instantané du cycle de vie versionné (#11503) : `FITNESS_TABLE` (`taskFitness.ts`) n’attribue aucun score à un identifiant retiré que `REGISTRY` peut acheminer ; chaque cible de `BUILT_IN_ALIASES` est présente dans `REGISTRY` et absente de l’instantané des identifiants retirés ; chaque identifiant retiré encore présent dans `REGISTRY` est redirigé ou répertorié dans `allowedRetiredInCatalog` ; et aucune source ni aucune cible de `DEFAULT_DEGRADATION_MAP` n’apparaît comme retirée dans cet instantané. Cela ne prouve pas qu’un modèle est actuellement servi par un fournisseur en amont actif. Hors ligne — comparaison avec `config/quality/model-lifecycle.json`, actualisé manuellement avec `npm run quality:refresh-model-lifecycle` (réseau ; non intégré à la CI). `allowedRetiredInCatalog` est un mécanisme de réduction progressive : n’ajoutez une entrée qu’avec un ticket de suivi.                                                                                                                                                                                                                                                                           | Oui                                         |
| `check:fetch-targets`             | Chaque `fetch("/api/...")` dans `src/` côté client aboutit à un véritable `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Oui                                         |
| `check:deps`                      | Toutes les dépendances installables avec `npm install` dans chaque `package.json` du dépôt figurent dans `dependency-allowlist.json` ; les nouveaux paquets sans version épinglée ou usurpant le nom d’un autre paquet sont signalés                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Oui                                         |
| `audit:deps`                      | Audit npm de chacun des cinq fichiers de verrouillage indépendants (racine, Electron, plugins OpenCode v1/v2 et fournisseur). Les avis de gravité élevée et critique bloquent une pull request qui modifie un `package.json` ou un `package-lock.json` de ces racines, ainsi que chaque exécution qui n’est pas une pull request (la version nocturne Release-Green ouvre une base rouge) ; les autres pull requests reçoivent un avertissement. Les exceptions examinées et assorties d’une date d’expiration dans `config/quality/dependency-audit-exceptions.json` (partagées avec `check:vuln-ratchet`) peuvent couvrir les avis répertoriés et non critiques concernant un paquet utilisé uniquement pour le développement ; voir « Exceptions aux avis de dépendances » ci-dessous. Les audits manquants ou en échec sont INCOMPLETS et bloquent. Les hachages des fichiers de verrouillage et les rapports par périmètre sont conservés.                                                                                                                                                                                                                                                                                                                              | Oui                                         |
| `check:lockfile`                  | Intégrité de `package-lock.json` — registre https, hachages d’intégrité, aucun remplacement d’hôte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Oui                                         |
| `check:licenses`                  | Liste d’autorisation des licences SPDX pour les dépendances de production                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Oui                                         |
| `check:tracked-artifacts`         | Aucun artefact de build / aucun lien symbolique `node_modules` validé (s’exécute également dans le pre-commit de husky ; le pre-push reste volontairement léger — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Oui                                         |
| `check:ai-attribution`            | Aucun trailer `Co-Authored-By` de type IA/bot ni pied de page indiquant une génération par IA dans les commits, le titre ou le corps de la PR — Règle stricte #16 (dans la boucle fast-gates de `quality.yml` pour les PR vers `release/**` — lit la charge utile de l’événement, ne fait rien en dehors des PR — et une étape réservée aux PR dans le lint de `ci.yml` pour les PR vers `main` ; également dans le hook `commit-msg` de husky ; les coauteurs humains sont autorisés ; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:vitest-exclusions`         | Chaque exclusion Vitest indique un ticket de suivi et apparaît dans `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Oui                                         |
| `check:file-size`                 | Les fichiers source (`.ts`/`.tsx` dans `src/`, `open-sse/`, `electron/`, `bin/`) doivent respecter la limite `cap` et les fichiers de test (`*.test.ts(x)`) la limite `testCap` ; les fichiers gelés dans `file-size-baseline.json` (`frozen` / `testFrozen`) ne doivent pas dépasser la taille enregistrée                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Oui                                         |
| `check:error-helper`              | Les réponses d’erreur dans les exécuteurs/gestionnaires utilisent `buildErrorBody()` / `sanitizeErrorMessage()` (Règle stricte #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Oui                                         |
| `check:migration-numbering`       | Noms des fichiers de migration : l’ancienne série `001`–`241` est gelée et les nouveaux fichiers sont au format `YYYYMMDDHHMMSS_<description>.sql`. Par rapport à la base de la PR, cette vérification rejette une migration supprimée, une migration renommée sans entrée de compatibilité, ainsi qu’une migration dans le mauvais ordre ou modifiée dont le schéma final n’est pas commutatif. Elle s’exécute également dans le hook husky de pré-commit lorsque le commit met en staging un fichier sous `src/lib/db/migrations/` (noms, doublons et série gelée uniquement ; la comparaison avec la base reste effectuée dans la CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `check:public-creds`              | Aucun `client_id`/`client_secret` OAuth littéral ni aucune clé Web Firebase en dehors de `publicCreds.ts` (Règle stricte #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Oui                                         |
| `check:db-rules`                  | Aucun SQL brut en dehors des modules `src/lib/db/` ; aucun import groupé depuis `localDb.ts` (Règles strictes #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Oui                                         |
| `check:known-symbols`             | Les exécuteurs de fournisseurs, stratégies de routage et traducteurs enregistrés dans leurs tables de dispatch correspondent aux fichiers présents sur le disque — aucun symbole orphelin ou non déclaré                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Oui                                         |
| `check:route-guard-membership`    | Chaque route qui lance un processus enfant est classifiée par `isLocalOnlyPath()` (Règles strictes #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Oui                                         |
| `check:test-discovery`            | Chaque fichier `*.test.ts` / `*.spec.ts` du dépôt est collecté par au moins un exécuteur de tests (garde-fou : la liste des fichiers orphelins dans `test-discovery-baseline.json` ne peut que rétrécir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Oui                                         |
| `check:test-tla-order`            | Aucun fichier `node:test` sous `tests/unit` n’enregistre un test, n’atteint un `await` au niveau supérieur, puis n’enregistre d’autres tests (#18045 ; garde-fou : `test-tla-order-allowlist.json` ne peut que rétrécir)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Oui                                         |
| `check:agent-skills-sync`         | Les artefacts de compétences d’agent générés correspondent à leur catalogue source (aucune divergence). Le mode de publication vérifie chaque compétence ; une PR de fonctionnalité (mode `pr`) vérifie uniquement les compétences dont le texte généré est modifié — voir [Fichiers générés et bases de référence dérivées](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `check:provider-asset-provenance` | Les logos/ressources des fournisseurs disposent d’une entrée de provenance enregistrée                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `lint:json`                       | Les fichiers de configuration JSON sont analysés et respectent les règles de lint du dépôt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `typecheck:core`                  | Compilation TypeScript sans erreurs (avertissements consultatifs uniquement)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Oui                                         |
| `typecheck:noimplicit:core`       | `noImplicitAny` strict — tourné vers l’avenir ; de nombreux sites d’appel préexistants nécessitent encore des annotations                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | **Consultatif** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` limité à `src/app/(dashboard)/**` (#7033) — la liste blanche organisée de 27 fichiers de `typecheck:core` n’inclut aucun TSX du dashboard, et `next build` n’effectue jamais non plus son contrôle de types (`next.config.mjs` définit `ignoreBuildErrors: true`) ; les régressions d’identifiants orphelins qui en résultaient (#6625/#6909) étaient donc invisibles pour la CI. Compare les différences avec une référence figée du nombre d’erreurs par fichier et par code TS (`config/quality/dashboard-typecheck-baseline.json`, selon le même modèle d’application obsolète que `check:known-symbols`) — seules les NOUVELLES erreurs au-delà du nombre de référence font échouer la vérification ; diminuez progressivement la référence avec `--update` lorsqu’une erreur préexistante est corrigée.                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Oui                                         |
| `check:build-typecheck`           | Contrôle de types de production sur l’ensemble de l’application via `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), que la surface couverte par la liste blanche de 27 fichiers de `typecheck:core` et la vérification du dashboard ne couvrent pas. Compare les différences avec `config/quality/build-typecheck-baseline.json` ; une nouvelle occurrence ou une augmentation du nombre par paire (fichier, code) fait échouer la vérification, tandis qu’un nombre inférieur vous demande de diminuer progressivement la référence. `--update` refuse de s’exécuter tant que le contrôle contient une paire nouvelle ou augmentée, sauf si `--force-regressions` est fourni, et refuse également un fichier nouvellement réduit au silence, sauf si `--force-nocheck` est fourni ; ainsi, élargir la référence pour obtenir un résultat positif et accorder une désactivation permanente sont deux actions délibérées distinctes. Un simple `--force` est rejeté. Analyse également la portée de compilation à la recherche de `@ts-nocheck` par rapport à `config/quality/ts-nocheck-baseline.json`, car un fichier qui l’utilise ne signale aucun diagnostic et serait autrement invisible pour toutes les vérifications. | Oui                                         |

#### Deux programmes de contrôle de types donnent des réponses différentes

`typecheck:core` et `check:build-typecheck` compilent des programmes différents avec des
options différentes, et un même fichier peut être exempt d’erreurs dans l’un et en contenir
beaucoup dans l’autre.

`tsconfig.build.json` définit `"strict": false`, donc `noImplicitAny` est désactivé. La
configuration principale compile une liste blanche organisée de 27 fichiers avec des options
plus strictes et suit le graphe d’importations de chaque entrée ; les fichiers qui
n’apparaissent jamais dans le programme de compilation y sont donc tout de même vérifiés.

La conséquence est importante lorsqu’il s’agit de déterminer si un fichier est typé : **zéro diagnostic
avec `check:build-typecheck` ne signifie pas zéro diagnostic**. La suppression de `@ts-nocheck` de 26
fichiers a montré que 23 d’entre eux étaient exempts d’erreurs dans le programme de compilation ;
seize de ces fichiers ont fait apparaître environ 120 erreurs d’`implicit-any` dans le programme
strict. Vérifiez les deux avant de déclarer un fichier exempt d’erreurs.

### Tâche : `quality-gate`

S’exécute après `lint` (elle lit le rapport ESLint de la tâche de lint), en parallèle des sous-tâches de tests unitaires et de
`test-coverage` : elle n’attend pas la couverture. Bloque la fusion en cas d’échec.

| Script                       | Valide                                                                                                                                                                                                             | Bloquant                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| `quality:collect`            | Émet `quality-metrics.json` (nombres d'avertissements/d'erreurs ESLint issus du rapport de la tâche de lint, couverture OpenAPI et i18n de l'interface utilisateur ; aucun rapport de couverture dans cette tâche) | Oui (en amont de ratchet) |
| `quality:ratchet`            | Chaque métrique de `quality-baseline.json`, à l'exception de `coverage.*`, n'a pas régressé (`--allow-missing --except coverage.` ; avertissements ESLint ≤ référence)                                             | Oui                       |
| `check:duplication`          | La duplication du code (jscpd@4) ne dépasse pas la référence dans `quality-baseline.json`                                                                                                                          | Oui                       |
| `check:complexity`           | La complexité cyclomatique au niveau des fichiers ne dépasse pas la limite (règle ESLint principale `complexity` + `max-lines-per-function`)                                                                       | Oui                       |
| `check:cognitive-complexity` | Le ratchet de complexité cognitive (`eslint-plugin-sonarjs`) — passe ESLint distincte ; la CI exécute les deux dans l'étape unique `check:complexity-ratchets`                                                     | Oui                       |
| `check:dead-code`            | Le ratchet des exports/fichiers inutilisés (knip) ne régresse pas par rapport à la référence                                                                                                                       | Oui                       |
| `check:compression-budget`   | Budget de référence de compression — les planchers d'économies de jetons par moteur ne doivent pas régresser                                                                                                       | Oui                       |
| `check:type-coverage`        | Le ratchet du pourcentage typé (`type-coverage`) ne régresse pas ; il englobe en grande partie `typecheck:noimplicit:core`                                                                                         | Oui                       |
| `check:codeql-ratchet`       | Le nombre d'alertes CodeQL ouvertes ne régresse pas (lecture via `gh api` ; omission gracieuse sans jeton) — cadence d'actualisation et déclenchement manuel : voir « CodeQL ratchet » ci-dessous                  | Oui                       |
| `check:type-scale-ratchet`   | Échelle de types du kit : les tailles inférieures à 12 px et `font-bold` dans `src/` uniquement diminuent (`typeScaleSubFloorSizes`, `typeScaleFontBold`) ; également dans le hook de pré-commit                   | Oui                       |

#### Le ratchet de couverture s'exécute dans `test-coverage`

Les métriques `coverage.*` de `quality-baseline.json` ne sont pas évaluées dans `quality-gate`. La
tâche `test-coverage` (« Coverage ») les évalue elle-même, juste après l'étape qui construit le
rapport fusionné (`coverage/coverage-summary.json`) :

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` conserve les métriques dont le nom commence par le préfixe, tandis que `--except <prefix>`
  conserve toutes les autres métriques (`scripts/quality/lib/metric-filter.mjs`). Avec `--only coverage.`
  le collecteur lit le résumé de couverture et rien d'autre : aucun parcours ESLint et aucun artefact de lint,
  donc `test-coverage` ne dépend pas de `lint`.
- L'exécution dans `test-coverage` est stricte : elle n'utilise pas `--allow-missing`, donc une métrique
  `coverage.*` de la référence absente du rapport fait échouer la tâche. Un filtre qui ne sélectionne aucune
  métrique de la référence (une faute de frappe dans le préfixe) se termine avec le code 2 au lieu de réussir
  avec zéro métrique.
- Chaque métrique de la référence est évaluée par exactement l'une des deux tâches ;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` lit la référence et `ci.yml` et échoue lorsque
  les deux tranches se chevauchent ou qu'une métrique est omise.

Pourquoi cette séparation : `quality-gate` devait auparavant attendre `test-coverage` uniquement pour lire le
résumé de couverture, ce qui plaçait toute la tâche à la fin du chemin critique de la CI, et son `--allow-missing`
transformait l'absence d'un rapport de couverture en ratchet de couverture ignoré. Les ratchets déterministes
s'exécutent désormais quel que soit le résultat des fragments de tests unitaires ou de la tâche de couverture.
Une régression de couverture fait échouer la tâche `test-coverage` (consultez « Coverage »), et non plus
« Quality Ratchet ».

#### Couverture unitaire : fusionnée par fragment

Chaque fragment `test-unit` agrège sa propre couverture V8 brute, et `test-coverage` agrège les 16
résultats dans le rapport qui sert à la décision. Pour chaque événement (une pull request, un push, un candidat
omni-queue, `merge_group`, une exécution manuelle) :

- chaque fragment exécute la suite avec la couverture V8 brute, la scelle (`prepare-v8-coverage.mjs pack`),
  fusionne l'artefact scellé en un agrégat partiel unique (`prepare-v8-coverage.mjs merge-shard`,
  avec l'admission, la vérification et la fusion utilisées par `prepare`) et le téléverse sous
  `coverage-partial-<attempt>-<shard>`. Le fragment partiel contient le manifeste brut scellé à partir duquel
  il a été fusionné (`pack-manifest.json`, octet pour octet). Un fragment réussi ne téléverse rien d'autre ;
  un fragment en échec téléverse tout de même ses fichiers bruts sous
  `failed-unit-coverage-<attempt>-<shard>` ;
- `test-coverage` sélectionne le producteur de chaque fragment avec `select-v8-coverage.mjs <receipt> 16
partial` (la dernière tentative du fragment, réussie, dont les étapes de conditionnement, de fusion et de
  téléversement sont terminées : la règle suivie par les artefacts bruts, selon sa propre politique de preuve
  `v8-shard-partial-provenance-v1`), télécharge ces 16 artefacts partiels par identifiant d'artefact, les fusionne
  (`prepare-v8-coverage.mjs combine`) et génère le rapport c8 avec les seuils et le ratchet de couverture
  ci-dessus.

Il échoue par défaut. `combine` arrête le job avant l'exécution de c8 lorsqu'un partiel est manquant, appartient à une autre tentative, à une autre exécution ou à un autre candidat, a été modifié (son hash empaqueté ou brut), est un artefact brut portant le nom d'un partiel, ne fait pas partie de ceux choisis par le reçu, a été fusionné sous une autre racine de checkout que les autres, ou indique des entrées brutes, des octets ou des sources candidates autres que le manifeste scellé qu'il contient. `prepare` et `merge-shard` refusent un partiel sous le nom d'un artefact brut, et chaque shard attendu doit fournir une couverture instrumentée. La vérification par rapport au manifeste scellé est déclarative : elle prouve que le partiel et le manifeste qu'il contient concordent, mais pas que le partiel a été construit à partir de ces fichiers bruts ; ainsi, un partiel falsifié puis scellé de nouveau avec un manifeste correspondant passe, comme un artefact brut falsifié passait auparavant. `tests/unit/build/v8-shard-partials.test.mjs` et
`tests/unit/build/v8-partial-selection.test.mjs` figent les refus ;
`tests/unit/build/ci-coverage-per-shard.test.mjs` fige le workflow et exécute ses étapes de bout en bout.

Mesuré sur les exécutions réelles (46251359087 et 46277472990) : un partiel pèse 25–29 Mo, tandis que l'artefact brut du shard pesait 2,6–2,8 Go. Un shard s'exécute 40–70 s de plus : `merge-shard` prend 55–90 s, contre 15–26 s pour l'envoi brut qu'il remplace. Le shard le plus lent mesuré avec la fusion incluse a pris 27,8 minutes, soit environ 7 de moins que la limite de 35 de `test-unit` (sur chaque événement). L'étape de fusion a deux plafonds, de sorte qu'une fusion bloquée fait échouer l'étape et que le shard conserve tout de même ses fichiers bruts : la commande s'exécute sous `timeout --kill-after=30s 300` dans le shell du job, et le `timeout-minutes` de 6 minutes de l'étape reste le mécanisme de secours de l'agent d'exécution. Le plafond de l'agent seul ne s'est pas déclenché lorsque le shard 3 du candidat b156 s'est bloqué (job 142010779551, annulé à la limite du job 30 minutes plus tard). Son tas est de 2048 Mo par isolate V8 : le thread principal et jusqu'à 4 threads de vérification restent dans les 16 Go de l'agent d'exécution, alors que 8192 Mo chacun autorisaient 40 Go. Le temps est récupéré dans `test-coverage` : cette étape ne télécharge plus les artefacts bruts (126–259 s ; 211 Mo de partiels au lieu de 21,8 Go), ne libère plus d'abord l'espace disque de l'agent (52–147 s ; un agent hébergé disposait de 87 Go libres avant l'exécution de cette étape), et n'exécute plus la fusion brute, qui faisait durer Merge + report + gate 711–764 s ; `combine` a pris 26–29 s.

**Une modification dans les chiffres.** La fusion par shard concorde avec la fusion complète de chaque entrée brute sur le nombre d'exécutions à chaque offset de chaque fonction (87,079 fonctions comparées lors de cette exécution, aucune avec un nombre différent), ainsi que sur les instructions, les lignes et les fonctions, qui étaient identiques. Elle ne concorde pas sur la manière dont les plages adjacentes sont imbriquées : la bibliothèque de fusion joint à chaque étape les plages adjacentes de même nombre, de sorte que l'imbrication dépend de l'ordre dans lequel les échantillons se rencontrent, et c8 compte une branche par plage. Lors de cette exécution, la fusion par shard a compté 1 360 branches couvertes de plus et 1 359 branches de plus au total : 84,86 % est devenu 84,93 % (+0,07 point). Il s'agit d'un changement ponctuel de méthode, pas de bruit : réordonner les mêmes entrées de la fusion complète a modifié son nombre de branches de 5 au maximum sur 10,838, dans un échantillon de 159 fichiers bruts. Le ratchet de couverture ne bouge pas à cause de cela : `coverage.branches` (référence 65.08, direction à la hausse) échoue uniquement en cas de baisse, et `--require-tighten` est indicatif tandis que `_policy.requireTighten` vaut `false` (la phase de vélocité). La référence est remesurée par la release, jamais par cette modification.

**Comment le basculement a été décidé.** Jusqu'au basculement, la fusion par shard s'exécutait en mode shadow sur les pull requests, à côté de la fusion complète, et `scripts/ci/compare-v8-coverage-shadow.mjs` comparait les deux (artefact `coverage-shadow-compare`, conservé 14 jours). Son champ `acceptable` exigeait également que les totaux de branches restent dans la marge de bruit d'ordre mesurée (0,05 % de la référence), ce que la différence d'imbrication ci-dessus dépasse par construction ; le critère du basculement est donc `equivalent` : mêmes entrées, scripts, fonctions et source maps, même nombre à chaque offset, et instructions, lignes et fonctions identiques. La fusion complète (`prepare`, que `select-v8-coverage.mjs` continue de servir lorsqu'aucun kind n'est nommé) et la comparaison restent disponibles pour l'usage local : fusionner les mêmes artefacts bruts scellés des deux manières et comparer.

**Limite connue.** Un partiel ne contient aucune preuve de transformation, donc `combine` ne peut pas projeter la disposition d'un shard d'une source sur celle d'un autre : il refuse d'emblée les partiels fusionnés sous des racines de checkout différentes (`partial-checkout-roots-differ`). Les agents hébergés effectuent le checkout sous un seul chemin, de sorte que les shards qui s'y exécutent ne diffèrent jamais. La variable du dépôt qui envoie les shards de test d'un pull request vers les slots auto-hébergés (désactivée depuis le 2026-10-28) les exécute sous des chemins différents : lorsqu'elle est activée, le job Coverage de chaque pull request concerné échoue avec ce refus jusqu'à ce que les partiels contiennent cette preuve (`docs/ops/RUNNER_BOX.md`).

Un cas est connu pour modifier les nombres d'exécutions : un échantillon au niveau de la fonction (sans détail de bloc) qui contient un nombre. V8 ne signale les fonctions sans détail de bloc que lorsqu'elles n'ont jamais été exécutées, et aucun échantillon parmi 171 mille échantillons de fonctions réels ne contenait de nombre ; la fusion incrémentale conserverait le nombre des deux premiers de ces échantillons, de sorte que le résultat dépendrait des échantillons qui se rencontrent en premier.

### Job : `quality-extended`

Job mixte, sans `continue-on-error` au niveau du job : une étape qui transmet `--ratchet` fait échouer le job en cas de régression mesurée par rapport à `quality-baseline.json`. Seuls `check:circular-deps` et l'étape d'installation du scanner sont indicatifs (`continue-on-error: true` au niveau de l'étape). Les scanners externes s'installent via `gh release download` ; `check:secrets` s'auto-désactive (sortie 0) lorsque gitleaks est absent, tandis que `check:vuln-ratchet`, `check:workflows` et `check:openapi-breaking` échouent par défaut lorsque leur mesure est manquante.

| Script                   | Valide                                                                                                                                                                                                                                                                               | Blocage                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| `check:circular-deps`    | Absence de dépendances circulaires (dpdm)                                                                                                                                                                                                                                            | **Indicatif**                                          |
| `check:bundle-size`      | La taille du bundle ne dépasse pas la limite définie ; une taille impossible à mesurer échoue également                                                                                                                                                                              | **Bloquant avec --ratchet**                            |
| `check:secrets`          | Analyse des secrets (gitleaks) — ignorée si le binaire est absent                                                                                                                                                                                                                    | **Bloquant avec --ratchet**                            |
| `check:vuln-ratchet`     | Les vulnérabilités des dépendances (osv-scanner) ne régressent pas — `--ratchet` échoue avec le statut INCOMPLETE (code de sortie 2) si aucune mesure n’est disponible                                                                                                               | **Bloquant avec --ratchet**                            |
| `check:workflows`        | Lint des workflows (actionlint + zizmor) ; les analyseurs manquants ou défectueux, les rapports non valides ou l’absence d’une base de référence ratchet échouent avec le statut INCOMPLETE. Les résultats valides suivent la politique stricte, indicative ou ratchet sélectionnée  | Exécution requise ; ratchet zizmor bloquant dans la CI |
| `check:openapi-breaking` | Contrat d’API publique comparé aux commits d’événements épinglés (base de fusion de la PR, version précédente lors d’un push, base du groupe de fusion ; pour les exécutions planifiées ou manuelles, premier parent du checkout) ; une mesure requise échoue de manière restrictive | **Bloquant avec --ratchet**                            |

### Tâche : `docs-sync-strict`

S’exécute pour les modifications de documentation ou de code dans les PR admises vers `main` ou `release/**`. Bloque la fusion en cas d’échec.  
La tâche `docs-gates` dans `quality.yml` exécute également `check:docs-all` pour ces modifications.

| Script                         | Valide                                                                                                                                                                                                                           | Blocage                         |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `check:docs-all`               | Méta-contrôle qui exécute séquentiellement les 6 contrôles secondaires ci-dessous                                                                                                                                                | Oui                             |
| ↳ `check:docs-sync`            | Cohérence des versions de CHANGELOG et OpenAPI, miroirs stricts de `llm.txt` lorsque la PR modifie la racine, et vérification complète des miroirs en mode release                                                               | Oui                             |
| ↳ `check:docs-counts`          | Comptages dans la prose (nombre de fournisseurs, nombre de migrations, etc.). Deux modes : `pr` sur les PR de fonctionnalités, `release` ailleurs — voir « Valeurs dérivées » ci-dessous                                         | Oui                             |
| ↳ `check:env-doc-sync`         | Chaque variable d’environnement dans `.env.example` est documentée dans un tableau de la documentation, et inversement                                                                                                           | Oui                             |
| ↳ `check:deprecated-versions`  | Signale les versions explicitement attribuées à OmniRoute (3.6.x et antérieures). Ignore les dates.                                                                                                                              | Uniquement avec `--strict`      |
| ↳ `check:doc-links`            | Les liens Markdown internes de la documentation pointent vers de vrais fichiers (`[text]`/`(path)`)                                                                                                                              | Oui                             |
| ↳ `check:fabricated-docs`      | Les routes, variables d’environnement, commandes CLI, noms de hooks et chemins de fichiers cités dans la documentation existent dans la base de code. Contrôle bloquant via `--strict` ; échec non bloquant sans cet indicateur. | Oui (via `--strict` dans la CI) |
| `check:cli-i18n`               | Les clés `t()` de la CLI existent dans `bin/cli/locales/en.json` (les deux modes) ; parité entre pt-BR / zh-CN / zh-TW et `en.json` uniquement en mode release                                                                   | Oui                             |
| `check:openapi-coverage`       | La spécification OpenAPI couvre au moins un seuil ratcheté de routes réelles                                                                                                                                                     | Oui                             |
| `check:openapi-security-tiers` | Les annotations de niveau de sécurité dans `openapi.yaml` sont cohérentes avec les classifications de `routeGuard.ts`                                                                                                            | **Indicatif**                   |
| `check:openapi-routes`         | Chaque chemin de `openapi.yaml` correspond à un véritable `route.ts` (anti-hallucination)                                                                                                                                        | Oui                             |
| `check:docs-symbols`           | Chaque référence `/api/...` dans `docs/**/*.md` correspond à un véritable `route.ts` (anti-hallucination)                                                                                                                        | Oui                             |
| `i18n translation drift`       | Miroirs de `docs/i18n/**` comparés à `.i18n-state.json` — indicatif sur les PR (les miroirs sont actualisés par la vague de traduction), strict lors d’un push et chaque nuit                                                    | **Indicatif** sur les PR        |

#### Les miroirs de traduction sont des fichiers dérivés (mode PR contre mode release)

La vague de traduction (`docs/i18n-*` / `chore/i18n-*`, y compris le fichier planifié
`i18n-mirror-refresh.yml`) et l’actualisation de la release réécrivent les miroirs traduits et `.i18n-state.json`.
Les PR de fonctionnalités qui modifient le fichier racine `llm.txt` valident également ses copies mécaniques. Les contrôles des miroirs
déterminent leur mode via `scripts/check/lib/gateMode.mjs` dans cet ordre : `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, puis l’événement Actions. Les exécutions locales utilisent par défaut le mode `release`.

- `check:docs-sync` exécute chaque contrôle en mode release. Le mode PR vérifie les versions de package.json/OpenAPI, les titres du CHANGELOG racine et les documents remplacés. Une branche source déclarée comme rédactrice de traductions dans `config/quality/derived-paths/*.json` exécute strictement les deux contrôles des miroirs. Une PR qui modifie `llm.txt` ou ses copies exécute le contrôle strict de `llm.txt`, et une PR qui modifie les miroirs traduits du CHANGELOG exécute le contrôle strict du CHANGELOG. Les deux tâches de documentation utilisent le premier parent du commit de fusion de la PR Actions comme base de comparaison. Lorsqu’une PR modifie le fichier racine `llm.txt`, exécutez
  `node scripts/i18n/sync-llm-mirrors.mjs` et validez sa sortie avec la modification racine. Pour les autres
  PR, le contrôle de cohérence tolère une divergence héritée de `llm.txt` lorsque chaque miroir existe,
  conserve son séparateur `---` et contient soit le corps racine, soit le corps partagé par la plupart des miroirs.
- `check:pr-derived-paths` autorise ces copies mécaniques avec une modification racine de `llm.txt` lorsque les copies validées correspondent à la sortie du copieur à partir des versions de base, y compris leurs en-têtes de locale. Les autres traductions suivent les règles existantes des familles dérivées.
- Le hook de pré-commit exécute `check-docs-sync.mjs --mode=pr`, car une exécution locale simple utilise par défaut le mode
  release, dans lequel un miroir obsolète hérité de la base bloquerait chaque commit ultérieur
  jusqu’à l’exécution de la vague de traduction. La même règle s’applique à tout contrôle dépendant du mode exécuté par un hook Husky, le hook transmettant `--mode=pr` et les exécutions en mode release fournissant le verdict strict.
- Tests unitaires du contenu des miroirs (`tests/_helpers/mirrorFreshness.ts` : `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — le mode release vérifie chaque locale. Le mode PR vérifie uniquement les miroirs qui sont
  à jour avec la source anglaise selon `.i18n-state.json` (hachage du fichier entier ou hachage enregistré de la
  section ciblée par le test) et ignore les miroirs obsolètes en indiquant une raison. Les contrôles de provenance
  `target_hash` s’exécutent pour chaque locale dans les deux modes. La fraîcheur est définie par section `## `
  et l’unité `run-translation.mjs` calcule les hachages ; une longue section (l’inventaire des contrôles de ce fichier
  en représente environ la moitié) signifie que toute modification de celle-ci rend ces miroirs obsolètes,
  et que leurs assertions en mode PR sont ignorées jusqu’à la prochaine vague. Une ancre que la source anglaise ne contient plus revient à une comparaison du fichier entier.
- `i18n translation drift` — informatif sur les PR, strict lors des push, chaque nuit et lors de la publication de la release, afin qu’un miroir obsolète ne puisse pas être inclus dans une release.

`scripts/i18n/sync-llm-mirrors.mjs` (également exporté sous la forme `syncLlmMirrors()`, avec `--dry-run`)
réécrit les miroirs `llm.txt` dans la PR qui modifie leur source. L’actualisation de la release, la vague de
traduction et le fichier planifié `i18n-mirror-refresh.yml` l’exécutent également. L’actualisation planifiée
détecte les divergences héritées avec une exécution à blanc et synchronise les copies avant `check:docs-all`.

Les douze SVG de README sous `docs/diagrams/` sont générés (`scripts/docs/gen-readme-<name>.mjs` ;
`npm run docs:readme-diagrams` les régénère tous). Chacun possède un test unitaire de comparaison octet par octet
(`tests/unit/docs/readme-*-svg.test.ts`, tâche `test-unit`) qui échoue lorsque le fichier validé est obsolète en mode release ; dans une PR, `check:generated-artifacts` évalue un SVG modifié par la PR et la divergence de la base est laissée à l’actualisation de la release (voir [Fichiers générés et bases dérivées écrites lors de la release](#generated-files-and-derived-baselines-written-at-release)) — et `check:docs-counts` lit les nombres canoniques dans leurs nœuds `<text>` —, raison pour laquelle l’étape de vectorisation conserve chaque chaîne vectorisée dans le fichier sous forme de `<text>` invisible. Le contrôle des nombres canoniques des SVG lit les fichiers listés dans
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) : `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, ainsi que `public/images/tier-flow-dark.svg` et `tier-flow-light.svg` ;
les affirmations free-forever, catalog-entry, recurring-pool et scoring-factors lisent également
`promise-pillars.svg`, `free-tier-budget.svg` et `strategies-grid.svg`. Les nombres que ces
générateurs dessinent (total de fournisseurs, outils MCP, stratégies de routage, fournisseurs free-forever, …) proviennent de l’instantané des faits `docs/reference/derived-facts.json` via `scripts/docs/readmeFacts.mjs`,
et non de littéraux ; ainsi, régénérer un diagramme sur n’importe quelle branche reproduit le fichier validé.
`free-tier-budget.svg` dessine ses lignes à partir du même instantané (`code.freeTierBudget`, le résumé du catalogue enregistré par la sonde des faits), de sorte qu’une modification de `FREE_MODEL_BUDGETS` atteigne la carte lors de la prochaine actualisation au lieu de faire échouer la CI.

### Valeurs dérivées : les modes de contrôle `pr` et `release`

Une PR de fonctionnalité n’écrit jamais une valeur qui dépend de l’état de sa base : nombres de fournisseurs,
de migrations, d’outils MCP et de stratégies, nombres des SVG du README, instantané des faits. Une étape les
recalcule tous, `npm run release:refresh-derived`, exécutée par la release et par la PR d’actualisation dérivée
nocturne. Ainsi, **entre les releases, la base est volontairement en retard sur le code actif**, et un contrôle ou
un test qui comparerait l’arborescence au code actif échouerait sur chaque PR après l’ajout d’un fournisseur par
une PR sœur. Les contrôles qui évaluent les valeurs dérivées s’exécutent donc dans l’un des deux modes,
déterminés par `scripts/check/lib/gateMode.mjs` (la première correspondance est prioritaire) :

1. `--mode=pr|release` sur la ligne de commande ;
2. la variable d’environnement `OMNIROUTE_GATE_MODE` (`pr` ou `release`) ;
3. automatiquement, à partir de l’événement GitHub Actions : une `pull_request` dont la tête n’est pas `release/v*`,
   un `merge_group` ou un push vers `omni-queue/**` → `pr` ; tout le reste (push, schedule,
   dispatch, la PR de release `release/v* → main`, toute exécution locale) → `release`.

Ce qui fait échouer `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) dans chaque mode :

| Mode      | Échecs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Nécessite les faits réels |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `release` | Chaque vérification, avec une égalité stricte par rapport aux faits collectés dans l’arborescence (le comportement que la gate a toujours eu) : un décompte, une version, un seuil de couverture ou un nombre SVG obsolète constitue une divergence STRICTE                                                                                                                                                                                                                                                                                 | Oui                       |
| `pr`      | Uniquement ce que la modification a changé, comparé à la base de la PR avec les mêmes extracteurs d’affirmations : (1) une valeur gérée qui n’existait pas dans la base pour cette vérification et ce fichier (« la PR a modifié un nombre géré — restaurez la ligne avec le texte de la base ») ; (2) une affirmation requise présente dans la base mais absente de la tête. Les invariants de contenu qui ne nécessitent aucun fait s’exécutent comme en mode release ; les vérifications propres à release sont répertoriées et ignorées | Non                       |

Les fichiers d’instructions destinés aux agents ne contiennent **aucun décompte dérivé** : `AGENTS.md`, `llm.txt` (ainsi que ses
copies `docs/i18n/*/llm.txt`), le fork bs de `AGENTS.md`, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` et chaque `skills/*/SKILL.md` renvoient à la
source (par exemple `ROUTING_STRATEGY_VALUES` dans `src/shared/constants/routingStrategies.ts`) et à
`npm run facts`. L’invariant « No derived counts (agent-instruction file …) » échoue pour tout décompte
qui s’y trouve (fournisseurs, migrations, outils et portées MCP, stratégies de routage, facteurs de
notation, packs de modes) dans les deux modes, de sorte que l’actualisation de release n’a jamais besoin
de réécrire un fichier d’instructions.

En mode `pr`, les branches d’écriture peuvent modifier des valeurs gérées : `chore/derived-*` (la PR
d’actualisation nocturne), `release/v*` et les vagues de traduction `docs/i18n-*` et `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Les lots de la file (`merge_group`, brouillons Mergify,
`omni-queue/**`) ne sont pas réévalués : ils additionnent les PR que la gate a déjà évaluées une par une.

Codes de sortie : `0` propre · `1` divergence STRICTE (ou divergence souple avec `--strict`) ou violation
d’une valeur gérée · `2` infrastructure — les faits du code n’ont pas pu être collectés (la sonde tsx a
échoué ou a expiré ; le délai d’expiration est `OMNIROUTE_FACTS_TIMEOUT_MS`, par défaut 600000 ms) ou, dans
la CI, la base de comparaison de la PR n’a pas pu être résolue. Un code de sortie 2 n’est jamais une
divergence de documentation : relancez le job ou corrigez l’environnement.

Où s’exécute chaque mode :

| Où                                                                                                                                    | Mode                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PR de fonctionnalité — tâche `ci.yml` `docs-sync-strict`, étape « Docs accuracy » de `quality.yml`                                    | `pr` (automatique) ; la tâche transmet la base comme `BASE_SHA` et effectue le checkout avec `fetch-depth: 2`                                                                                                                                     |
| `merge_group`, candidats `omni-queue/**`, liste complète des contrôles du train de fusion                                             | `pr`                                                                                                                                                                                                                                              |
| PR de release (`release/v* → main`), push, exécutions planifiées et manuelles                                                         | `release`                                                                                                                                                                                                                                         |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                                          | Les éléments HARD s'exécutent avec `OMNIROUTE_GATE_MODE=pr` (« la base a-t-elle introduit une régression ? ») ; l'élément DRIFT `derived-refresh` exécute `npm run release:refresh-derived -- --check` (vue stricte, n'ouvre jamais une base-red) |
| Release (phases 0a et 1 de `/generate-release` ; le câblage de la skill est une modification distincte approuvée par le propriétaire) | `npm run release:refresh-derived` écrit les fichiers dérivés ; les propres contrôles de la PR de release s'exécutent ensuite en mode `release`                                                                                                    |
| `nightly-derived-refresh.yml` (quotidien, `release/vX.Y.Z` le plus élevé, ignoré pendant le gel des releases)                         | `npm run release:refresh-derived -- --profile=nightly` ; en cas de différence, conserve UNE PR ouverte depuis `chore/derived-refresh` ; ne fusionne jamais                                                                                        |

Les commandes associées :

- `npm run facts` affiche chaque valeur dérivée au format JSON (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` affiche une valeur, `--snapshot` lit l'instantané versionné au lieu de
  l'arborescence active. Code de sortie 2 lorsque les faits ne peuvent pas être collectés.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) recalcule les
  fichiers dérivés en un seul passage, dans cet ordre (identifiants d'étape pour `--only=`) :
  `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (l'instantané),
  `docker-pulls`, `numbers` (le plan de réécriture du contrôle des nombres appliqué à la
  documentation, puis répercuté dans ses miroirs `docs/i18n/`), `readme-diagrams`, `skills`
  (`SKILL.md` généré), `e2e-timings` (ignoré jusqu'à ce que l'arborescence fournisse
  `syncE2eTimings`), `ui-keys` (supprime les clés supprimées de `en.json` et, avec
  `--rewritten-since=<ref>` — par défaut `origin/main` — remet en file d'attente les valeurs
  anglaises réécrites depuis la dernière release ; les valeurs sont traduites lors de la même
  exécution par le backend configuré dans l'environnement ou dans `.env`
  (`OMNIROUTE_TRANSLATION_*`, seules ces clés sont lues), ou par le moteur Google. Sans backend,
  il n'écrit jamais de marqueurs `__MISSING__` : le profil de release échoue, l'exécution
  nocturne ignore les clés et `--allow-untranslated` les écrit volontairement), `llm-mirrors` et
  `verify-generated` (après une écriture, `check:generated-artifacts` et
  `check:agent-skills-sync` en mode release doivent réussir ; ignorés avec `--check` et lorsque
  `--only` les exclut ; un échec renvoie le code 2). L'étape `changelog` est facultative
  (`--with-changelog`, profil de release uniquement). `--profile=nightly` ne modifie jamais une
  revendication de version. Avec `-- --check`, rien n'est écrit et le code de sortie est 1
  lorsqu'un fichier serait modifié ou qu'une valeur gérée nécessite une modification manuelle
  (les deux sont listés) ; le code de sortie est 2 en cas d'échec de l'infrastructure. `--json`
  affiche le résultat au format JSON. L'étape `docker-pulls` additionne les nombres de
  téléchargements de `diegosouzapw/omniroute` et `cheaperinference/omniroute` sur Docker Hub et
  écrit le badge formaté dans `docs/badges/docker-pulls.json`. L'étape est ignorée avec
  `--check`, et l'actualisation continue avec tout fichier de badge existant intact si une
  requête Docker Hub échoue.
- `docs/reference/derived-facts.json` est l'instantané des faits utilisés par la dernière
  actualisation. Seule l'actualisation l'écrit. Les générateurs SVG du README le lisent, et les
  tests unitaires au moment de la PR comparent la documentation versionnée et les fichiers
  générés avec celui-ci — jamais avec le code actif. La seule comparaison active de la suite est
  « l'actualisation de la release ferme le cycle » dans
  `tests/unit/check-docs-counts-sync.test.ts` : avec les faits actifs, le plan de réécriture de
  l'actualisation appliqué en mémoire ne laisse aucune dérive STRICT non signalée, et une nouvelle
  planification n'apporte aucune modification.

Pour reproduire localement (une exécution locale utilise `release` par défaut) :

```bash
npm run check:docs-counts                                       # release : strict, faits actifs
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # ce sur quoi une PR de fonctionnalité est évaluée
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # ce que la release réécrirait
```

Sans base résoluble (ni `BASE_SHA`/`BASE_REF`, ni `origin/release/v<version>` local), une
exécution locale en mode `pr` affiche un avertissement et ignore la comparaison au lieu
d'échouer.

### Tâche : `i18n-ui-coverage`

| Script                            | Valide                                                                                                                                                                                                                                         | Bloquant                      |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check-ui-keys-coverage` (inline) | La couverture des clés i18n de l’interface est ≥ 65 %                                                                                                                                                                                          | Oui (les deux modes)          |
| `check:ui-icu`                    | Chaque message de chaque catalogue de l’interface se compile avec `IntlMessageFormat`                                                                                                                                                          | Oui (les deux modes)          |
| `check-ui-value-drift` (inline)   | Une **valeur** anglaise réécrite ne laisse aucune traduction obsolète                                                                                                                                                                          | Oui (mode release uniquement) |
| `check-new-key-coverage` (inline) | Une clé anglaise **nouvelle** est traduite dans chaque langue — un marqueur `__MISSING__:` est rejeté                                                                                                                                          | Oui (mode release uniquement) |
| `check-key-completeness` (inline) | Chaque catalogue de l’interface (et, avec `--catalog=cli`, chaque catalogue CLI) contient exactement l’ensemble de clés de son `en.json` ; en mode `pr`, chaque catalogue modifié par la PR est comparé à lui-même au niveau de base de fusion | Oui (les deux modes)          |
| `check-translation-ratio`         | Le ratio de traductions réelles par langue (identique à l’anglais / espace réservé / manquant, en dehors de la liste autorisée) ne doit pas dépasser `config/quality/i18n-translation-baseline.json` + marge                                   | Oui (mode release uniquement) |

Nécessite `fetch-depth: 0` — la vérification de dérive des valeurs compare `en.json` à la base de fusion.

**Deux modes (depuis le 13/11/2026).** Une PR de fonctionnalité ajoute ou réécrit des clés dans `en.json` (et
`bin/cli/locales/en.json`) et ne modifie aucune autre langue ; `check:pr-derived-paths` (tâche
`pr-test-policy`, famille `config/quality/derived-paths/translation.json`) échoue lorsqu’une PR de fonctionnalité le
fait. Les autres langues sont complétées une fois par version par `release:refresh-derived`, qui appelle
`syncUiKeys()` dans `scripts/i18n/sync-ui-keys.mjs` (ajouter les clés manquantes, supprimer celles qui ont été supprimées, marquer les
traductions de l’anglais réécrit avec `rewrittenSinceRef`, traduire), ou par une vague de traduction.
Les vérifications lisent le mode depuis `scripts/check/lib/gateMode.mjs` : en mode `pr` (PR de fonctionnalité,
`merge_group`, `omni-queue/**`), les vérifications du mode release ci-dessus affichent `SKIP reason=pr-mode` et se terminent avec le code
0 ; en mode `release` (la PR de publication, les pushes vers `main`, `workflow_dispatch`, les exécutions locales), elles restent
strictes comme auparavant et, sur la PR de publication, les vérifications sensibles aux différences reçoivent `BASE_REF=origin/main`, afin
d’évaluer chaque clé ajoutée ou réécrite pendant le cycle. Prévisualisez localement le verdict de la PR de fonctionnalité avec
`--mode=pr`.

Une PR qui modifie encore des catalogues de langues en mode `pr` (une vague de traduction, l’actualisation de la publication, une
correction limitée aux traductions) n’est pas ignorée : `check-key-completeness` évalue chaque catalogue modifié
par rapport au même catalogue au niveau de base de fusion (`scripts/i18n/lib/touched-catalogs.mjs`) et échoue si une clé a été
supprimée du catalogue, si une clé absente de `en.json` y figure, si une traduction réelle est devenue un marqueur `__MISSING__:`
ou le texte anglais, ou si une valeur n’interpole plus les espaces réservés/balises d’une chaîne anglaise que la PR n’a pas modifiée. Un
catalogue créé par la PR doit contenir l’ensemble des clés de `en.json`. Cela couvre, pour les catalogues qu’une PR modifie, ce que
verraient les vérifications du ratio et de la parité CLI.

Les tests unitaires de parité des langues (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) suivent les mêmes modes via `tests/_helpers/localeParityMode.ts` : en
mode `pr`, ils ignorent les assertions de parité des clés et laissent à l’actualisation de la publication la parité des espaces réservés
pour les clés dont l’anglais a changé depuis la base de fusion (toutes les clés lorsque le checkout superficiel de la tâche de tests
unitaires ne permet pas de la lire). Cet utilitaire est le **seul** saut conditionnel selon le mode autorisé :
`check:test-masking` compte `.skip(` et `{ skip: true }`, mais pas le
`{ skip: "<reason>" }` calculé qu’il renvoie ; `tests/unit/locale-parity-mode.test.ts` fige la liste des
tests autorisés à l’utiliser — l’ajout d’un élément constitue une modification révisée de cette liste.

#### `check-ui-value-drift` — vérification des traductions obsolètes

Détecte la seule régression i18n que les autres vérifications ne peuvent structurellement pas voir : une valeur anglaise
est réécrite et les traductions dérivées de l’anglais _précédent_ restent inchangées, de sorte que les utilisateurs non anglophones
continuent de lire un texte formulé avec assurance, mais désormais incorrect.

Cette vérification est réellement déployée. `oauthModal.googleOAuthWarning` a été réécrit lors de l’arrivée de l’assistant de
connexion Antigravity (#5203) ; **39 des 43 langues** ont conservé un texte indiquant aux opérateurs de « copier l’URL complète et de la
coller ci-dessous » — une procédure qui ne peut pas aboutir pour ce fournisseur. Le problème est passé inaperçu jusqu’à #8463, car :

- `sync-ui-keys` ne complète que les clés **absentes**, jamais celles qui sont **obsolètes** ;
- `check-ui-keys-coverage` compte la _présence_ des clés, de sorte qu’une traduction obsolète est considérée comme couverte ;
- `check-translation-drift` suit les miroirs de documentation `docs/i18n/<locale>/**.md` —
  il ne lit jamais `src/i18n/messages/*.json`. Il s’exécute dans la tâche `docs-sync-strict` : avec un rôle
  consultatif sur les PR, et de manière stricte lors des pushes et des exécutions nocturnes ; la vague de traduction actualise les miroirs,
  pas la PR de fonctionnalité.

**Conscient de la différence, et non basé sur une référence.** Il compare `en.json` au niveau de base de fusion avec
l'arbre de travail ; pour chaque clé dont la valeur anglaise a changé, toute locale contenant encore une
traduction intacte est obsolète. Cela **fige délibérément la dette préexistante** — une différence ne peut pas révéler de quelle
ancienne valeur anglaise provient une traduction ancienne ; le contrôle n'évalue donc que ce que la modification actuelle touche. L'alternative (une base de hachages par clé) coûterait un fichier généré d'environ
600 Ko, soit 3 fois la taille de la plus grande base existante, et provoquerait des changements à chaque PR i18n.

Deux façons de le satisfaire :

1. mettre à jour les traductions concernées, ou
2. les définir sur `__MISSING__:<new english>` — le runtime sert alors l'anglais corrigé
   (`src/i18n/request.ts::deepMergeFallback`, #7258) et la clé est mise en file d'attente pour traduction.

Si la **signification** de la chaîne a changé, préférez **renommer la clé** :
une nouvelle clé ne peut pas hériter d'une traduction obsolète. C'est le modèle utilisé par #8463.

```bash
npm run i18n:check-value-drift          # strict (ce que la CI exécute)
npm run i18n:check-value-drift:warn     # rapport uniquement
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Se termine avec le code 0 et `SKIP reason=base-unresolved` lorsque le catalogue de base ne peut pas être lu (clone superficiel
sans la référence de base), comme `check-openapi-breaking`. Mode release uniquement : une PR de fonctionnalité
réécrit l'anglais et s'arrête là ; l'actualisation de la release marque les traductions qu'elle a laissées derrière elle
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, avec le même `findStaleTranslations`).

### Tâche : `i18n`

Matrice complète de validation i18n (une tâche par locale). L'ensemble de la tâche est consultatif.

| Script                          | Valide                                  | Bloquant                                                               |
| ------------------------------- | --------------------------------------- | ---------------------------------------------------------------------- |
| `validate_translation.py quick` | Exhaustivité des traductions par locale | **Consultatif** (`continue-on-error: true` sur l'ensemble de la tâche) |

### Tâche : `pr-test-policy`

S'exécute uniquement sur les pull requests.

| Script                 | Valide                                                                                                                                                                          | Bloquant |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | Les PR qui modifient du code de production dans `src/`, `open-sse/`, `electron/` ou `bin/` doivent inclure ou mettre à jour des tests (Hard Rule #8)                            | Oui      |
| `check:test-masking`   | Les fichiers de test modifiés ne réduisent pas le nombre net d'assertions et n'ajoutent pas de tautologies `assert.ok(true)`                                                    | Oui      |
| `check:pr-evidence`    | Le corps de la PR cite des éléments probants issus des tests/VPS pour la modification (mécanise la Hard Rule #18 en recherchant dans le texte de la PR — fragile, voir Backlog) | Oui      |

### Tâche : `test-vitest`

S'exécute après `build`. Bloque la fusion en cas d'échec.

| Suite            | Valide                                                        | Bloquant                                                                                                                             |
| ---------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `test:vitest`    | Serveur MCP (110 outils), autoCombo, cache — exécuteur vitest | Oui                                                                                                                                  |
| `test:vitest:ui` | Tests des composants d'interface — exécuteur vitest           | **Bloquant** — les échecs préexistants sont explicitement exclus dans `vitest.config.ts` ; les nouveaux échecs font échouer la tâche |

### Tâche : `test-doc-pinned`

S'exécute sur une pull request sans code qui modifie des documents ou des catalogues de messages
(`code != 'true'` et `docs == 'true'` ou `i18n == 'true'`). Bloque la fusion en cas d'échec
(condition d'admission `pr-without-code`, qui reflète le `if` de la tâche).

Une telle PR ignore les tâches unitaires, Vitest et d'intégration, mais certains tests lisent un document ou un
catalogue en tant que fichier (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Jusqu'au 28/11/2026, ils ne s'exécutaient que dans le lot omni-queue, où une
PR de documentation qui en faisait échouer un rendait tout le lot rouge.

| Script                                        | Fonction                                                                                                                                           |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Répertorie les fichiers de test suivis qui nomment un document ou un catalogue modifié, ou un répertoire qui le contient                           |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Exécute cette liste avec les commandes de `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` et `test:vitest:ui`, lues dans `package.json` |

Les fichiers modifiés sont lus à partir du commit de fusion de la pull request, le premier parent étant comparé à la
fusion (`git diff --name-only --no-renames HEAD^1 HEAD`) : il s'agit de ce que la PR modifie par rapport à la pointe de base,
avec les deux chemins d'un renommage. La tâche ne nomme aucun SHA d'événement et ne récupère rien ; elle échoue
si le checkout n'est pas une fusion à deux parents.

Un test nomme un fichier par un littéral de chemin, par un import (relatif ou via les alias `@/` et
`@omniroute/open-sse/`), ou par un modèle avec interpolation, dont le répertoire statique est pris en compte
(`docs/i18n/${locale}/...` nomme `docs/i18n`). Un niveau d'assistants est suivi : un module qui n'est pas un test
sous `tests/` ou `scripts/` et qui nomme le fichier modifié épingle tous les tests qui l'importent ou nomment son chemin.
La sélection privilégie l'exécution d'un test. Un fichier qu'aucune suite de cette tâche ne collecte (une spécification e2e,
un test d'un sous-paquet) est répertorié dans le résumé de la tâche et n'est pas exécuté.

Une sélection vide termine le job avant toute installation. Avec du code dans le diff, le job est ignoré :
les jobs unitaires, Vitest et d’intégration exécutent tous les tests.

Ce que la sélection ne peut toujours pas détecter et qui continue donc à s’exécuter uniquement dans le lot :

- un document atteint via au moins deux modules utilitaires (un utilitaire d’un utilitaire) ;
- un document lu par un script lancé par le test sans nommer le chemin du script sous forme littérale,
  ou par un module situé sous `src/` ou `open-sse/` que le test importe.

### Workflows nocturnes (planifiés, à titre indicatif)

Ils s’exécutent selon une planification cron (et via `workflow_dispatch`), jamais sur les PR. Ils sont tous à titre indicatif.

| Workflow               | Valide                                                                                                                                                                          | Bloquant      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `nightly-property`     | tests de propriétés fast-check avec une graine aléatoire + un nombre élevé d’exécutions                                                                                         | **Indicatif** |
| `nightly-resilience`   | seuil de croissance du tas, injection de pannes chaotiques, tests de charge et d’endurance k6                                                                                   | **Indicatif** |
| `nightly-llm-security` | protection contre les injections promptfoo (mode bloquant) + sondes garak (ignorées sans secret de fournisseur)                                                                 | **Indicatif** |
| `nightly-schemathesis` | fuzzing du contrat OpenAPI (schemathesis) contre un OmniRoute actif à l’aide de `docs/openapi.yaml` — révèle les violations de spécification / les 500 non gérées (Phase 8 B.4) | **Indicatif** |
| `nightly-mutation`     | score de tests par mutation Stryker sur le parcours rapide des tests unitaires — les mutants survivants révèlent des assertions faibles                                         | **Indicatif** |
| `nightly-compat`       | matrice de compatibilité du moteur Node pour les plages `engines.node` prises en charge                                                                                         | **Indicatif** |

Les références de performance (tas, TTFB, temps de build) sont enregistrées et non utilisées comme seuils : voir [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Phase de vitesse (2026-08-30 → v4.0 LTS) : chaque ligne de base relâchée de 20 %

Décision du propriétaire (30/08/2026) : jusqu'à la modularisation v4.0, la vitesse d'expédition compte plus que le maintien de la ligne de dette. Chaque** numérique** La ligne de base du cliquet a été relâchée de 20 % en une seule passe auditable, et la phase est déclarée en `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Ce qui a changé                                                                                                                                                                                                                               | Où                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — le plus bas est le meilleur compte × 1.2, le plus élevé est le meilleur pourcentage ÷ 1.2 (le plancher de couverture 60 est conservé, `eslintErrors` reste 0, `eslintWarnings` 0 → 20 % du nombre de suppressions gelées) | `quality-baseline.json` (la note `_relax_velocity_2026_08_30` répertorie chaque avant → après)         |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                              | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, chaque plafond de ligne `frozen[*]` / `testFrozen[*]` × 1.2                                                                                                                                                                 | `file-size-baseline.json`                                                                              |
| par fichier / par code TS compte × 1.2                                                                                                                                                                                                        | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                           | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` devient consultatif tandis que `_policy.requireTighten === false`                                                                                                                                                         | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` fait une pause tous les soirs (cela mettrait en banque le rétrécissement mesuré et annulerait la marge)                                                                                                                | `.github/workflows/nightly-release-green.yml`                                                          |

Les listes autorisées (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) sont** pas** budgets et n’ont pas été touchés. Les portes de politique Pass/fail (secrets, règles SQL, contrat docs/env, parité i18n, tests unitaires) sont inchangées — un test rouge est toujours un test rouge.

**Outillage**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — la relaxation one-shot (`scripts/quality/relax-baselines.mjs`) ; refuse de courir deux fois avec la même note.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — mesure chaque porte numérique comme le fait CI et imprime la marge restante par porte (`scripts/quality/baseline-headroom.mjs`). La tâche `baseline-headroom` nocturne publie le tableau dans le résumé de l'exécution du flux de travail et télécharge son rapport JSON/Markdown sous le nom `baseline-headroom-<run_id>`, conservé pendant 90 jours. Les lignes d'avertissement et de critique identifient les portes à moins de 10 % de leur plafond ou déjà au-dessus de celui-ci. Examinez ces rapports comme alerte précoce pour les budgets consommés ; inspectez les notes `_rebaseline_*` de la porte incriminée. Le travail ne crée ou ne met plus à jour un problème permanent ; #12149 préserve l'historique du rapport précédent.

**Mode nouveau code (Clean-as-You-Code) — depuis le 30/08/2026, chemin rapide PR uniquement**

Lors des événements `pull_request` `quality.yml` transmet `--base-ref <PR base SHA>` à `check:file-size`, `check:complexity-ratchets` et `check:dead-code`. Pour `check:complexity-ratchets` et `check:dead-code` la porte compare HEAD avec la base de fusion** limité aux fichiers touchés par PR** (`scripts/check/newCodeMode.mjs`: la base de fusion est matérialisée dans un `git worktree` jetable, ESLint/knip s'exécute là-bas et sur HEAD, les décomptes par fichier sont différents) :

- **blocage** — le PR a ajouté des violations cyclomatic/cognitive ou des exportations mortes dans les fichiers qu'il a modifiés (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` dans le journal) ;
- **consultatif** — le total mondial par rapport à la référence gelée. La dérive héritée ne rend jamais un PR innocent ; la dérive est recongelée lors du rapprochement des versions et surveillée par le travail de marge.

`check:file-size` utilise la référence de base selon ses propres termes (`scripts/check/check-file-size.mjs`, #8522) : il vérifie chaque fichier source et test de l'arborescence, lit le nombre de lignes de chacun à la base PR avec `git show` et échoue un fichier uniquement lorsqu'il dépasse la plus grande de son plafond de base (`frozen` / `testFrozen` ou `cap` / `testCap` pour un fichier en dehors de la ligne de base) et de sa taille de base. Un dossier qui a déjà dérivé sur la base ne rend donc jamais un PR innocent.

`check:boundary:ratchet` applique la même règle à son numéro unique (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) : lors des événements PR, les fast-gates `quality.yml` et le travail `ci.yml` lint transmettent la base PR SHA, la validation de base est mesurée à partir d'une exportation `git archive`, et le PR échoue uniquement lorsque son nombre de bords `open-sse → src` dépasse le plus grand de `metrics.boundaryOpenSseToSrc` et le nombre sur la base. La dérive de la base au-dessus du plafond est signalée (`base drift herdado`) mais n'indique jamais un PR innocent ; push → main maintient le plafond absolu, et une base insoluble SHA y revient avec un avertissement. En cas d'échec relatif, la porte répertorie jusqu'à dix bords d'importation absents de la base en tant que `[boundary] new edge: <from> → <to>` avant le verdict et indique combien elle en a omis. Dans les actions GitHub, chaque bord répertorié produit également une annotation d'erreur, liée au fichier d'importation lorsque son chemin s'inscrit dans la limite d'affichage de 200 caractères et ne contient aucun marqueur de commande de flux de travail `##[` hérité.

Un candidat omni-file d'attente (un push vers `omni-queue/**`, voir [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) reçoit le même traitement qu'une pull request : les deux flux de travail transmettent la base de candidats (`needs.changes.outputs.candidateBase`) en tant que `--base-ref`, et `check:ts7-diagnostics-ratchet` s'exécute également contre elle. Pour les deux portes de nouveau code, la base de comparaison est ce SHA lui-même, et non le premier parent du commit de fusion supérieur, donc chaque demande d'extraction du lot est jugée.

`workflow_dispatch` s'exécute, le balayage release-green et le travail de marge nocturne n'ont pas de base PR et conservent la comparaison absolue (globale). La couverture, la duplication et la couverture de type restent globales pour l'instant (leurs outils ne produisent pas de différence par fichier à moindre coût) — candidats pour le même traitement.

**Clôture de la phase à la v4.0 (LTS = plus serré qu'avant, pas "retour à la normale")**

1. Sur le conseil pur `release/v4.0.0` : `npm run quality:headroom --json` pour mémoire, puis `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, `--update` — de chaque porte de vérification de type, chaque ligne de base tombe à la valeur mesurée.
2. Supprimez `_policy` de `quality-baseline.json` (réarme `--require-tighten` et les opérations bancaires nocturnes), restaurez `THRESHOLD = 36` (ou supérieur) dans `check-openapi-coverage.mjs`.
3. Resserrez au-delà de toute mesure là où la modularisation a porté ses fruits : taille de fichier `cap` revenue à 1000 (ou 800), niveaux de couverture + 5, exportations mortes 0 pour les packages modularisés.

## Référence de ratchet (`quality-baseline.json`)

Le moteur de ratchet (`scripts/quality/check-quality-ratchet.mjs`) lit `quality-baseline.json`
et le compare au fichier `quality-metrics.json` fraîchement collecté. Toute métrique qui régresse
au-delà de son epsilon fait échouer le build. Dans `ci.yml`, le moteur s'exécute deux fois, sur des
sous-ensembles disjoints de la référence : `--only coverage.` dans `test-coverage` et
`--except coverage.` dans `quality-gate` (voir
[Le ratchet de couverture s'exécute dans `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Métriques actuellement suivies :

| Métrique              | Direction | Signification                                           |
| --------------------- | --------- | ------------------------------------------------------- |
| `eslintWarnings`      | `down`    | Le nombre d'avertissements ESLint ne doit pas augmenter |
| `coverage.statements` | `up`      | La couverture des instructions ne doit pas diminuer     |
| `coverage.lines`      | `up`      | La couverture des lignes ne doit pas diminuer           |
| `coverage.functions`  | `up`      | La couverture des fonctions ne doit pas diminuer        |
| `coverage.branches`   | `up`      | La couverture des branches ne doit pas diminuer         |

Pour mettre à jour la référence après une amélioration réelle :

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

L'option `--update` écrit les valeurs actuellement mesurées dans `quality-baseline.json`.
La validation d'une amélioration relève du travail de release/nightly, et non d'une PR de fonctionnalité :
`--require-tighten` (Phase 6A.5) fait échouer une amélioration non validée uniquement en mode release (push, planification, la PR de release,
exécutions locales). Dans une PR de fonctionnalité (mode de validation `pr`), il
affiche l'amélioration à titre informatif et réussit ; une régression échoue dans les deux modes. Pendant la phase de vélocité, il est consultatif partout
(`_policy.requireTighten: false`). Voir
[Fichiers générés et références dérivées écrites lors de la release](#generated-files-and-derived-baselines-written-at-release).

### Ratchet CodeQL : cadence d'actualisation et déclenchement manuel

**Périmètre.** Lors d'une pull request (`CODEQL_RATCHET_SCOPE: auto` dans `ci.yml` → `quality-gate` et
`quality.yml` → `lint-guard`), la validation évalue ce que la PR introduit : les alertes CodeQL ouvertes issues de l'analyse propre à la PR
(`refs/pull/N/head`, au commit de tête) dont le numéro d'alerte n'est pas ouvert sur la branche de base. Elle échoue uniquement lorsque la PR introduit au moins une alerte et que le nombre de base augmenté des alertes introduites dépasse
`metrics.codeqlAlerts.value`. Elle attend jusqu'à
`CODEQL_RATCHET_WAIT_SECONDS` (900 dans les deux workflows ; `--wait` est prioritaire), en interrogeant toutes les 60 s,
l'analyse du commit de tête. Une erreur 5xx est réessayée une fois. En l'absence d'analyse, ou en cas d'une autre erreur d'API, elle revient au périmètre de release ci-dessous et l'indique
dans le journal. Lorsque la base dépasse déjà le plafond, le périmètre de PR affiche une annotation `::warning` ("release over the CodeQL ceiling: N > M")
sur la vérification de la PR sans la faire échouer. Reproduisez localement le verdict d'une PR avec
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Quand le périmètre de release bloque.** Le périmètre de release compare les alertes ouvertes de la branche par défaut au plafond. Il bloque uniquement les pushes vers `main` : `ci.yml` et `quality.yml` s'exécutent lors d'un push uniquement pour `main` et `omni-queue/**`, l'étape est en `continue-on-error` pour un candidat omni-queue, et Release-Green l'enregistre comme un élément DRIFT, qui n'ouvre jamais de base-red. Ainsi, avant `main`, un dépassement du plafond par la release ne bloque rien : deux PR qui ajoutent chacune une alerte à une base de 5 réussissent toutes deux, et la release atteint 7 sans vérification rouge, avec seulement le `::warning` sur les PR ultérieures. L'option d'activation
`validate-release-green.mjs --codeql-hard` (désactivée par défaut ; à la discrétion du responsable) rend un nombre mesuré supérieur au plafond HARD, de sorte qu'elle ouvre le problème base-red qui bloque les fusions. Une mesure ignorée reste DRIFT. Son activation dans `nightly-release-green.yml` nécessite également `security-events: read` et `GH_TOKEN` sur l'étape de validation. Sans ces éléments, le ratchet ignore la mesure et l'élément indique "not
measured".

Le périmètre de release lit **l'état du dépôt, actualisé selon une planification — et non par PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` renvoie
`state: configured`, `schedule: weekly` : il s'agit de l'analyse default-setup de GitHub, et non d'une analyse à chaque push. Conséquence : après la fusion d'une PR qui CORRIGE des alertes, le périmètre de release continue de lire l'ancien nombre, plus élevé, jusqu'à la prochaine analyse planifiée. Les PR ouvertes sont évaluées dans le périmètre de PR, de sorte que le nombre de release obsolète ne les fait plus passer au rouge.

**Actualisation manuelle** : `gh workflow run codeql.yml --ref release/vX.Y.Z` relance l'analyse et republie les alertes en quelques minutes. Lisez d'abord `.github/workflows/codeql.yml`
— son en-tête explique qu'il est limité à `workflow_dispatch` **car il entre en conflit avec le « default setup » de GitHub**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`). La restauration des déclencheurs `push`/`pull_request`/
`schedule` nécessite d'abord une **action du responsable** : Settings → Code security →
CodeQL: Default → Advanced. N'ajoutez pas de déclencheur `schedule:` sans cette modification — il
ne fera que produire des exécutions en échec.

**Resserrez la référence après la baisse du nombre** — `node scripts/check/check-codeql-ratchet.mjs
--update` écrit le nouveau nombre mesuré dans `quality-baseline.json` →
`metrics.codeqlAlerts.value`, afin que le ratchet n'autorise pas silencieusement une régression vers
l'ancien plafond. Exemple détaillé (2026-09-02/03) : la PR #12502 a corrigé 7 alertes réelles
(13 → 6 alertes ouvertes mesurées) ; la PR #12530 a resserré la référence gelée de 11 → 6 pour correspondre ; les 6 restantes ont ensuite été rejetées avec une justification pour chaque alerte, jusqu'à atteindre 0 alerte ouverte.

**Les rejets relèvent de la décision de l'opérateur (Règle stricte #14)** — ne rejetez jamais une alerte CodeQL
sans consigner la justification technique dans le commentaire du rejet : `won't fix` pour une exigence du protocole en amont, `used in tests` pour une fixture de test, `false positive`
pour un faux positif qu'un assainisseur que CodeQL ne peut pas voir ne permet pas de détecter (précédent : `docs/security/ERROR_SANITIZATION.md`).

---

## Politique de nouvelle tentative des tests (WS5.4, v3.8.49)

Les nouvelles tentatives sont propres à chaque exécuteur, jamais appliquées globalement — une nouvelle tentative généralisée transforme les régressions réelles
en instabilités invisibles :

| Exécuteur        | Politique                                                                                                                                                                   | Pourquoi                                                                                                                                                                                           |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` dans CI uniquement, avec `trace: on-first-retry`                                                                                                               | La temporisation du navigateur et du réseau est véritablement non déterministe ; toute nouvelle tentative avec une trace transforme une instabilité en artefact permettant d'établir un diagnostic |
| Vitest           | AUCUNE nouvelle tentative globale. Un test dont l'instabilité est avérée bénéficie d'une nouvelle tentative explicite par test (visible dans le diff et révisée dans la PR) | La liste de mise en quarantaine reste dans le dépôt, jamais opaque                                                                                                                                 |
| node:test (unit) | AUCUNE nouvelle tentative, jamais                                                                                                                                           | Un test unitaire instable est un bug dans le test — corrigez-le, ne le relancez pas                                                                                                                |

Objectifs SLO une fois la télémétrie des instabilités disponible (WS5.2/5.3) : taux d'instabilité <1 % par test
(seuil « corriger maintenant »), taux de réussite ≥95 % par pipeline. Valeurs de référence du secteur —
à recalibrer par rapport à nos propres mesures.

## Dérive des cliquets au niveau de la release (WS5.5, v3.8.49)

Lorsqu'un cliquet (taille de fichier, complexité, avertissements eslint) régresse sur la pointe PURE de la release
— c'est-à-dire que la COMBINAISON des fusions l'a fait régresser et qu'aucune PR prise isolément ne reproduit
la régression sur sa propre branche — la correction incombe au **responsable de la release, une seule fois, sur la
branche de release** : privilégiez l'extraction ou le refactoring ; ne redéfinissez la référence qu'avec l'entrée
de justification documentée. Ne reportez jamais une dérive combinée sur la PR d'un contributeur et ne
redéfinissez jamais la référence pour chaque PR (cela masque les véritables régressions). Commencez par faire
la distinction : reproduisez l'échec sur la pointe pure dans un worktree d'investigation avant de supposer que votre PR l'a causé.

## Fichiers générés et références dérivées (écrits lors de la release)

Plan 2026-11-13 (« nombres et textes dérivés résolus uniquement lors de la release ») : une PR de fonctionnalité modifie la
**source** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, le catalogue de compétences, le catalogue du niveau gratuit,
une nouvelle spécification e2e. Elle ne régénère pas les fichiers calculés à partir de cette source et n'intègre pas une amélioration
mesurée dans une référence. Ces fichiers sont réécrits une seule fois, par l'actualisation de la release
(`release:refresh-derived`) ou par une PR d'actualisation nocturne. Avant cela, chaque PR sœur emportait sa propre copie régénérée
et entrait en conflit avec la fusion suivante (2026-11-13 : 30 des 321 PR ouvertes réécrivaient
`PROVIDER_REFERENCE.md`, et 26 à 28 réécrivaient les diagrammes du README).

**La protection.** `check:pr-derived-paths` (tâche `pr-test-policy`) échoue pour une PR de fonctionnalité qui modifie un
fichier d'une famille répertoriée dans `config/quality/derived-paths/` :

| Famille     | Fichiers                                                                                                                                                                                                                                                                 | Réécrits par                                                                                                                                                                             |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; les douze SVG générés du README ; `skills/*/references/**` ; les fichiers `SKILL.md` qui n'ont pas de bloc personnalisé | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                        | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Les auteurs (`release/v*`, `chore/derived-*` et `chore/bank-ratchet-*` pour les références) sont exemptés ; il en va de même
pour une PR qui ne modifie qu'une seule famille ainsi que ses éléments associés (pour `generated` : les scripts générateurs,
leurs tests, les entrées des agent-skills — `src/shared/constants/agentSkills.ts`, la documentation `skills/**` rédigée
manuellement, `docs/openapi.yaml` — et `changelog.d/**`), par exemple une modification de la mise en page de la bannière
principale avec son SVG régénéré, ou une correction des skills dont le test lit les fichiers `SKILL.md` régénérés. Un
`SKILL.md` contenant un bloc `<!-- skill:custom-start -->` rédigé manuellement ne fait pas partie de la famille : son bloc
personnalisé reste modifiable à côté d'une fonctionnalité.

Le nettoyage des éléments orphelins n'est pas non plus évalué par les familles : une PR peut supprimer
`docs/i18n/<locale>/<doc>` lorsque la base de fusion contenait ce miroir et que `<doc>` n'existe plus dans la tête de la PR,
et peut modifier `.i18n-state.json` uniquement pour supprimer ces documents de `sources`. La protection répertorie ces
fichiers sous `orphan-cleanup`. La suppression du miroir d'un document qui existe toujours reste une violation : aucun autre
pipeline ne suit cet état, et les miroirs de `llm.txt` et de `CHANGELOG.md` ont leurs propres auteurs.

**Les vérifications, selon le mode de la porte** (`scripts/check/lib/gateMode.mjs` ; l'assistant
`scripts/check/lib/derivedArtifactScope.mjs`) :

| Check                                                                       | `release` (push, schedule, release PR, local)                                                                              | `pr` (feature PR, queue batch)                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `check:agent-skills-sync`                                                   | chaque compétence doit être identique à la sortie du générateur                                                            | uniquement les compétences dont le texte généré (hors bloc personnalisé) ou `references/` est modifié par la PR ; sinon `SKIP reason=pr-mode`                                                                                                          |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | chaque SVG doit être identique à celui produit par son générateur ; chaque spécification doit avoir une entrée de minutage | uniquement les artefacts modifiés par la PR ; les autres `SKIP reason=pr-mode` ; aucune base de comparaison → chaque artefact est évalué (échec par défaut)                                                                                            |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | chaque SVG                                                                                                                 | uniquement un SVG modifié par la PR, lorsque la base est résolue ; le checkout PR superficiel de `test-unit` n'a pas de base, le test est donc ignoré avec `SKIP reason=base-unresolved` et `check:generated-artifacts` prend en charge la comparaison |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | chaque spécification doit avoir une entrée                                                                                 | même règle que pour les tests SVG (une nouvelle spécification s'exécute avec le poids médian)                                                                                                                                                          |
| `check-quality-ratchet.mjs --require-tighten`                               | une amélioration non enregistrée échoue (sauf `_policy`)                                                                   | l'amélioration est signalée, sans jamais provoquer d'échec ; une régression échoue toujours                                                                                                                                                            |

Le mode release conserve les verdicts, les codes de sortie et les messages que ces vérifications
avaient avant la séparation ; au plus une ligne est ajoutée, indiquant le mode résolu
(`[agent-skills-sync] mode=release (auto: local run)`). Les tests sont ignorés via l'option `{ skip: releaseOnlyUnlessTouched(...) }` de node:test, que `check:test-masking` répertorie dans un bloc réservé aux rapports (ce n'est ni `.skip(` ni `{ skip: true }`, et cela ne compte donc pas comme un saut forcé). `check:generated-artifacts` s'exécute lorsque la base est résoluble : dans le job
`lint` (`fetch-depth: 0`), juste après `check:agent-skills-sync`. En local,
`npm run check:generated-artifacts -- --mode=pr` affiche ce que cette étape évalue sur une PR. La
vérification croisée du total des fournisseurs de `check:docs-counts` ("Provider reference total (doc vs live modules)") fait partie de la barrière des comptages et suit les propres modes de cette barrière.

Pas dans une famille, volontairement : les fichiers de stratégie définis par les personnes
(`gate-manifest.json`, les listes d'autorisation,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) et les plafonds qu'une
PR de fonctionnalité peut devoir modifier avec le code (`quality-baseline.json` metric entries, les
références de base du typecheck, de la taille des fichiers et de la complexité,
`eslint-suppressions.json` — élaguées par l'exécution d'ESLint du pre-commit lorsqu'une PR corrige une violation figée). `src/i18n/routeNamespaces.generated.json` est également généré, mais reste dans les PR de fonctionnalité : l'application l'importe lors de l'exécution, il ne peut donc pas attendre une actualisation.

## Enregistrement des réductions de cliquets — la direction descendante (#8584)

Le cliquet n'est qu'à moitié automatique, et c'est la mauvaise moitié. **Augmenter** une limite consiste en une
modification JSON manuelle qui prend dix secondes et constitue le moyen le plus rapide de débloquer une PR en échec.
**Réduire** une limite exige que quelqu'un exécute `--update` et commite le résultat — et jusqu'à l'arrivée
du job `bank-ratchet-shrinks`, aucun workflow ne le faisait. Conséquence mesurée
(2026-07-25) : 18 fichiers gelés se trouvent déjà au niveau ou en dessous de la limite de 800 lignes pour les nouveaux fichiers, le pire
étant à 132× (`src/shared/validation/schemas.ts`, 19 lignes pour une limite de 2 523) ; le
plafond de complexité est passé de `1794 → 2169` au fil d'environ 37 notes de redéfinition de référence, avec exactement une
diminution (−1) ; et « resserrer via `--update` au prochain cycle » a été écrit 31 fois et respecté
une seule fois. Une limite qui survit au code qui l'a justifiée transforme silencieusement chaque
décomposition achevée en marge de croissance pour la prochaine personne qui modifiera le fichier.

`nightly-release-green.yml` → le job **`bank-ratchet-shrinks`** referme cette boucle :

|             |                                                                                                                                  |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Exécuté sur | `schedule` (3×/jour) + `workflow_dispatch` — délibérément **pas** sur `push`                                                     |
| Mesure      | la branche `release/vX.Y.Z` la plus élevée, avec la même résolution et la même protection contre l'injection que `release-green` |
| Écrit       | `check:file-size --update` et `check:complexity-ratchets --update` (tous deux uniquement réducteurs par conception)              |
| Vérifie     | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                                         |
| Livre       | une seule PR toujours à jour ciblant la branche de release — mise à jour forcée, sans jamais générer de spam                     |

L'enregistrement est effectué par lots plutôt qu'à chaque push, car il n'a aucune exigence de latence (une réduction
enregistrée sous 8 h convient), tandis qu'une exécution à chaque fusion reconstruirait la branche de la PR à plusieurs reprises
pendant les campagnes de fusion et paierait à chaque fois le coût d'un parcours ESLint complet. La détection reste déclenchée lors du
push (`release-green`) ; seul l'enregistrement est effectué par lots.

### Le vérificateur de sécurité

Le job écrit dans les références sans surveillance ; `verify-ratchet-bank.mjs` est donc ce qui rend
cela acceptable. Il compare l'arborescence après `--update` à `HEAD` et **interrompt le job
avant qu'un commit n'existe** — sans ouvrir de PR — sauf si chaque modification correspond à l'un des cas suivants :

- une entrée numérique `frozen` / `testFrozen` **réduite** ou **supprimée**
- `complexity-baseline.json` → `count` **réduit**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **réduit**

Toute autre modification provoque un échec : augmenter un nombre, ajouter une entrée, modifier `cap`/`testCap`, ou
supprimer/réécrire une note `_rebaseline_*` (ces notes constituent la piste d'audit expliquant l'existence de chaque
plafond et sont stockées dans le même objet `frozen` que les entrées de fichiers).
Un bot capable d'augmenter une limite serait strictement pire que le statu quo. Protection contre les
régressions : `tests/unit/verify-ratchet-bank.test.ts`.

Le job n'effectue jamais de push vers `release/*` — un humain fusionne la PR, de sorte qu'une mauvaise mesure
ne puisse pas être intégrée sans examen.

## Politique de liste d'autorisation

Chaque porte qui ne peut pas échouer en raison de violations préexistantes utilise une liste verte gelée (par exemple, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). La politique est la suivante :

**Corrigez la cause première ; utilisez la liste verte uniquement lorsque la violation est préexistante et ne peut pas être corrigée dans le même PR.**

Lors de l'ajout d'une entrée à une liste verte :

1. Incluez un commentaire avec la justification.
2. Faites référence au problème de suivi (par exemple, `// #3498 — Phase 2 feature, not yet implemented`).
3. Supprimez l'entrée dans le même PR qui corrige la violation — Une entrée obsolète qui ne supprime plus une violation active est en soi un défaut (6A.3, l'application obsolète fera échouer la porte sur une entrée de liste autorisée orpheline une fois implémentée).

Faire** pas** ajoutez des entrées de liste verte pour accélérer la réussite des tests. Un portail vert avec une liste d’autorisation croissante est un faux sentiment de qualité.

### Quand un portail tombe en panne sur votre PR

1. **Lisez attentivement la sortie de la porte** — il vous indique exactement quel fichier ou symbole a violé la règle.
2. **Corriger la violation** — la plupart des portes sont des vérifications déterministes du système de fichiers qui réussissent dès que le code est correct.
3. **Si la violation est préexistante** (c'est-à-dire que vous ne l'avez pas introduit mais que la porte le couvre désormais) : ajoutez une entrée de liste verte avec un commentaire de justification et un problème de suivi.
4. **Si le portail est un cliquet** (couverture, avertissements ESLint, duplication, complexité) : votre modification a aggravé la métrique. Résolvez le problème sous-jacent ou (rarement) exécutez `npm run quality:ratchet -- --update` si le changement est intentionnel et que la dégradation des métriques est acceptable — mais expliquez pourquoi dans la description PR.
5. **Portes consultatives** (`continue-on-error: true`) sont — informatifs, ils ne bloquent pas la fusion mais apparaissent dans le résumé CI. Réparez-les quand même.

---

## Ajout d’une nouvelle garde

1. Créez `scripts/check/check-<name>.mjs` (ou `.ts`). Les gardes de politique se terminent avec le code 0/1.
   Les gardes à seuil progressif émettent une métrique dans `quality-metrics.json` via `collect-metrics.mjs`.
2. Ajoutez `"check:<name>": "node scripts/check/check-<name>.mjs"` à `package.json`.
3. Intégrez-la dans `.github/workflows/ci.yml` sous la tâche appropriée
   (politique → `lint` ou `docs-sync-strict` ; seuil progressif → `quality-gate`).
4. Si elle possède une liste d’autorisation, appliquez `reportStaleEntries()` depuis
   `scripts/check/lib/allowlist.mjs` afin que les entrées obsolètes soient détectées automatiquement.
5. Écrivez un test dans `tests/unit/build/` couvrant la logique de détection de la garde.
6. Mettez à jour ce document (ajoutez une ligne au tableau de la tâche concernée).

---

## Outillage pour agents : LSP intégré à la boucle (facultatif)

Au-delà des gardes de la CI, OmniRoute fournit une structure `agent-lsp` **facultative**
(un fichier `.mcp.json` au niveau du projet, tâche 15 de la phase 7). Créez `.mcp.json`
pour exposer un serveur de langage TypeScript aux agents de programmation, afin qu’ils résolvent les symboles /
diagnostics **avant** d’écrire du code — un complément de compilation avant validation à
`typecheck:core` qui élimine à la source les erreurs de « symbole inventé ». Ce fichier n’est volontairement
pas chargé automatiquement (vous choisissez et vérifiez le pont MCP↔LSP) ; une entrée défectueuse ne fait que consigner une
erreur de connexion et n’interrompt jamais les sessions.

---

## Backlog de rationalisation (revue du ROI — Phase 9 Vague 3)

Cet inventaire a été rapproché de `ci.yml` le 2026-06-17 (la version précédente omettait
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Une revue du ROI de l'ensemble rapproché
a identifié les candidats à la rationalisation suivants. **Les fusions sont des
modifications mécaniques de la CI ; les activations/désactivations/suppressions sont
des décisions de politique réservées à l'opérateur.** Rien de ce qui suit n'est encore
appliqué.

**Également non documentés ci-dessus** (indicatifs, faible signal) : le job `docs-lint`
(markdownlint + Vale, l'intégralité du job avec `continue-on-error`) et les workflows
autonomes de scan `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` se trouve dans
`quality-baseline.json`, mais n'est pas relié à un mécanisme de ratcheting bloquant dans
`ci.yml` — la métrique est actuellement orpheline.

### Fusion / déduplication (mécanique, risque moindre)

Chaque candidat a été validé par rapport à l'état réel des gates le 2026-06-17 (faire
confiance, mais vérifier) ; plusieurs fusions « évidentes » dissimulaient de la dette et
ne sont **pas des remplacements directs propres**.

- **`check:docs-sync` s'exécute deux fois** — de manière autonome dans le job `lint`, puis à nouveau dans `check:docs-all` (`docs-sync-strict`) et dans le hook pre-commit husky. ✅ **FAIT** — l'invocation autonome de `lint` a été supprimée.
- **Scan des CVE** — ❌ **PAS une fusion propre.** `audit:deps` bloque les avis de gravité élevée et critique (lors des exécutions hors PR et sur les pull requests qui modifient un manifeste de dépendances), ainsi que les audits incomplets sur les cinq lockfiles. `check:vuln-ratchet` (osv) échoue en cas de _régression_ par rapport à la baseline versionnée et rejette les mesures manquantes lorsqu'elles sont requises. Conserver les deux permet de conserver le seuil de gravité npm fixe, les justificatifs d'audit indépendants des paquets et la vérification de la baseline OSV.

### Exceptions aux avis de dépendances

`config/quality/dependency-audit-exceptions.json` contient les avis mis de côté par
`audit:deps` et `check:vuln-ratchet` lorsqu'un correctif ne peut pas encore être intégré
(`scripts/lib/dependency-audit-exceptions.mjs`).
Une entrée nomme un paquet en dessous d'une version, les identifiants GHSA qu'elle couvre,
les parents de développement autorisés à l'exiger, une date `expiresAt`, un ticket de
suivi et la raison. Une entrée ne s'applique que tant que :

- chaque copie du paquet située sous la version corrigée dans ce lockfile est `dev: true` et requise uniquement par les parents de développement listés (un chemin de production fait échouer la gate) ;
- l'avis est listé et n'est pas critique (un nouvel avis ou un avis critique bloque toujours) ;
- elle n'a pas expiré et les dernières versions dans `retireWhenLatest` ne dépendent pas encore de la version majeure corrigée.

L'ajout ou la prolongation d'une entrée relève de la décision du propriétaire. Entrée
actuelle : `tar` sous 8.0.0 (#21921).

- **Détection des cycles** — ✅ **FAIT** (#15159 G-01/G-02). L'ancien texte indiquait ici que `check:cycles` était la gate « verte et organisée » et justifiait son maintien comme gate bloquante, car `check:circular-deps` (dpdm) signalait 91 cycles. Cette indication verte était un **faux positif** : `check:cycles` analysait 5 sous-répertoires (450 fichiers), ne reconnaissait que les `import|export … from` statiques et ignorait tous les spécificateurs `@/` et `@omniroute/open-sse/`, si bien qu'il ne pouvait pas détecter les cycles d'imports dynamiques + alias qui dominaient le dépôt. Correction : la gate parcourt maintenant `src` + `open-sse` (5023 fichiers), collecte les spécificateurs depuis l'AST TypeScript (ainsi `import("…")` est pris en compte, tandis que `typeof import("…")` en position de type ne l'est pas) et résout les `paths` de tsconfig. Elle trouve **14** cycles, et non 0. Comme 14 cycles préexistants ne peuvent pas être corrigés dans une PR de gate, `check:cycles` est désormais un **ratchet** (`--ratchet`, plafond `metrics.cycles.value = 14` dans `quality-baseline.json`, `direction: down`) — il bloque toute _régression_ et le nombre ne peut que diminuer. La CI exécute `npm run check:cycles:ratchet`. La réduction progressive s'inscrit dans **A-01**. `check:circular-deps` (dpdm) reste indicatif comme second avis plus large.
- **Complexité** — ✅ **FAIT** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`) : un seul parcours ESLint, comptage par ruleId afin que les baselines de complexité cyclomatique + max-lines et de complexité cognitive restent indépendantes ; les `check:complexity` / `check:cognitive-complexity` individuels restent disponibles pour les mises à jour locales avec `--update`.
- **Anti-hallucination de `/api`** — ✅ **FAIT** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`) : un seul inventaire FS de `src/app/api`, les openapi-routes + docs-symbols continuent à produire des rapports indépendants ; les commandes individuelles restent disponibles pour les exécutions locales.
- **`check:node-runtime` s'exécute dans 11 jobs** — ⚠️ **faible ROI.** Chacun utilise un runner distinct et la vérification prend moins d'une seconde ; l'économie totale est d'environ 10 s, au prix de la perte d'une garde peu coûteuse par job. Le changement ne vaut pas les perturbations.
- **`typecheck:noimplicit:core` dans le lint de la CI** — ✅ **supprimé du job lint** (était indicatif avec `continue-on-error`) ; la surface de typage bloquante est constituée de `typecheck:core` + `check:type-coverage`. Le script local est conservé.

### Activer / décider (politique de l'opérateur)

- `check:openapi-security-tiers` (indicatif) — ❌ **Impossible à activer proprement.** Il se termine avec le code 0, mais avertit que plusieurs routes `traffic-inspector` sous `LOCAL_ONLY_API_PREFIXES` n'ont pas l'annotation `x-loopback-only: true`. Son application nécessite d'abord d'ajouter ces annotations à `openapi.yaml`.
- `typecheck:noimplicit:core` (indicatif) — largement absorbé par le ratchet bloquant `check:type-coverage`. Le transformer en ratchet ou supprimer le second passage redondant de `tsc`.
- `test:vitest:ui` (désormais **bloquant**) — les échecs préexistants sont explicitement exclus dans `vitest.config.ts` avec des commentaires de suivi `// #8618` ; les nouveaux échecs font échouer le job.
- `check:secrets` (gitleaks, ratchet bloquant figé à 3 faux positifs documentés) — ajouter les 3 à la liste blanche pour atteindre 0, ou le rétrograder en indicatif. Chevauche le secret-scanning natif de GitHub + `check:public-creds`.
- `check:pr-evidence` (bloquant, recherche par grep dans le texte de la PR) — risque élevé de faux positifs ; sa suppression affaiblirait l'application de la Hard Rule #18, il s'agit donc d'une véritable décision de politique.
- `semgrep` (autonome indicatif) — chevauche CodeQL pour les familles OWASP ; relier sa baseline à un ratchet ou le supprimer.

## Documentation connexe

- Chaîne d'approvisionnement (provenance, SBOM, Trivy, Scorecard) : [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### porte de parité à clé `check-key-completeness` —

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, travail `i18n-ui-coverage`). Compare le jeu de clés de feuille de chaque `src/i18n/messages/<locale>.json` avec `en.json` et échoue sur toute feuille absente ou supplémentaire, quel que soit le moment où la clé a été ajoutée. Les espaces réservés `__MISSING__:` comptent comme présents (leur contenu est l'affaire de la porte de ratio). C'est le complément absolu des deux portes diff-based/percentage : `check-ui-keys-coverage` applique un plancher de 80 % par locale (43 clés absentes sur ~ 13 000 lisent toujours 99,7 %) et `check-new-key-coverage` juge uniquement les clés qu'un PR ajoute à `en.json`. Un lot de paramètres régionaux est généré à partir du `en.json` du jour où sa branche est coupée et se traduit pendant des jours pendant que la base continue d'ajouter des clés ; le lot PR n'ajoute aucune clé lui-même, de sorte que les deux frères et sœurs sont restés silencieux lorsque le lot 1 (#13044) a atterri avec 43 clés courtes dans neuf paramètres régionaux et le lot 2 (#13660) avec 10 clés courtes dans huit (15/09/2026). Corriger un rouge avec `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; une feuille `extra` signifie que la source l'a déposé — `sync-ui-keys` le supprime (`--prune-extra`, la valeur par défaut). `--warn` rapporte sans échouer. `--catalog=cli` exécute la même comparaison sur `bin/cli/locales` (`npm run i18n:check-keys:cli`) ; les deux étapes vivent dans le travail `i18n-ui-coverage`. La vérification absolue concerne uniquement le mode release : une fonctionnalité PR voit `SKIP reason=pr-mode` et le correctif s'exécute lors de l'actualisation de la version ou d'une vague de traduction, jamais dans une fonctionnalité PR; un PR qui modifie les catalogues de paramètres régionaux voit chacun d'eux jugé par rapport à la base de fusion (voir "Deux modes" sous job `i18n-ui-coverage`).

#### `check-new-key-coverage` — nouvelle clé i18n porte

Frère et sœur de `check-ui-value-drift`. Celui-là capte une valeur anglaise qui était** réécrit** tandis que ses traductions ont été laissées pour compte ; celui-ci attrape une clé anglaise qui était** ajouté** alors que certains endroits ne l'ont jamais reçu.

`check-ui-keys-coverage` ne peut pas voir cette classe : il applique un pourcentage plancher par région, et onze clés absentes sur ~ 13 000 laissent une couverture à 99,9 %. Un pourcentage par langue ne peut pas exprimer "cette fonctionnalité livrée non traduite" — une fonctionnalité entière peut atterrir dans une nouvelle langue sans texte et ne jamais déplacer le numéro.

L'incident qu'il code : la phase 3 du canevas d'orchestration a traduit ses onze clés dans les 42 paramètres régionaux qui existaient à l'époque. Quelques heures plus tard, le lot en langue européenne (#13044) a porté le dépôt dans 51 locales, et les neuf nouveaux arrivants (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ne les ont jamais reçus. `deepMergeFallback` remplace l'anglais par une clé absente, donc le mode d'échec était UI non traduit plutôt que UI — réel vide, et silencieux par construction.

Comme son frère, c'est** conscient des différences** , en comparant l'anglais de la base de fusion à l'arbre de travail, de sorte que les lacunes préexistantes restent gelées et que la porte n'ait besoin d'aucune migration pour s'activer.

**Un marqueur `__MISSING__:<english>` ne le satisfait pas (depuis le 17/09/2026).** Auparavant, c'était le report documenté — le runtime revient à corriger l'anglais — jusqu'à ce que huit fonctionnalités PRs du 16/09/2026 ajoutent 61 clés et tamponnent le marqueur dans les 65 paramètres régionaux au lieu de traduire : cette porte a accepté tout le monde, rien n'a bloqué le PRs, et la porte de blocage du rapport de traduction réelle a ensuite échoué sur la pointe de publication pour tout le monde (pt-BR 3,2 % > 2,5 % + 0,5). Un marqueur est désormais jugé comme une traduction absente. Mode de sortie uniquement depuis le 13/11/2026 : une fonctionnalité PR voit `SKIP reason=pr-mode`, et lors de la version PR (`BASE_REF=origin/main`), la porte juge chaque clé ajoutée par le cycle. Corrigez un rouge dans l'actualisation de la version ou une vague de traduction avec `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, ou tous les paramètres régionaux en parallèle avec `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, détaché-safe, refuse de démarrer sans l'environnement `OMNIROUTE_TRANSLATION_*` ). Une clé qui doit rester en anglais (un nom product/engine/flag épinglé) appartient à `scripts/i18n/untranslatable-keys.json`, jamais derrière un marqueur. `vi` interdit purement et simplement les marqueurs (`tests/unit/i18n-vi-completeness.test.ts`).

#### porte d'essai garée `check-vitest-exclusions` —

Un fichier dans la liste `exclude` de `vitest.config.ts` est un test qui ne s'exécute pas, et il ressemble à une couverture pour quiconque lit l'arborescence. Soixante-deux fichiers accumulés derrière le commentaire `// #8618 — pre-existing failure; remove this exclusion when fixed`. Le numéro #8618 a été fermé le 11/08/2026 tandis que la liste qu'il suivait est passée de 45 entrées à 62, chaque nouvelle héritant d'un commentaire pointant vers un problème mort. Lorsque la liste a finalement été mesurée fichier par fichier (#13204),** 51 des 62 transmis à l'arborescence actuelle sans changement de source** .

La porte exige que chaque exclusion qui résout un fichier réel (a) nomme un problème de suivi et (b) apparaisse dans `config/quality/vitest-exclusions.json` avec son statut mesuré, donc en ajouter une est une différence révisable dans un fichier dédié plutôt qu'une ligne supplémentaire dans un tableau de 60 entrées. Il ne réexécute délibérément pas les tests exclus — qui coûtent ~ 10 minutes et appartiennent à un travail périodique ; l'inventaire enregistre la date à laquelle chacun a été mesuré pour la dernière fois.
