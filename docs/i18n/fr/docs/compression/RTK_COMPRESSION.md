# RTK Compression (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/RTK_COMPRESSION.md) · 🇪🇹 [am](../../../am/docs/compression/RTK_COMPRESSION.md) · 🇸🇦 [ar](../../../ar/docs/compression/RTK_COMPRESSION.md) · 🇦🇿 [az](../../../az/docs/compression/RTK_COMPRESSION.md) · 🇧🇬 [bg](../../../bg/docs/compression/RTK_COMPRESSION.md) · 🇧🇩 [bn](../../../bn/docs/compression/RTK_COMPRESSION.md) · 🇧🇦 [bs](../../../bs/docs/compression/RTK_COMPRESSION.md) · 🇨🇿 [cs](../../../cs/docs/compression/RTK_COMPRESSION.md) · 🇩🇰 [da](../../../da/docs/compression/RTK_COMPRESSION.md) · 🇩🇪 [de](../../../de/docs/compression/RTK_COMPRESSION.md) · 🇬🇷 [el](../../../el/docs/compression/RTK_COMPRESSION.md) · 🇪🇸 [es](../../../es/docs/compression/RTK_COMPRESSION.md) · 🇪🇪 [et](../../../et/docs/compression/RTK_COMPRESSION.md) · 🇮🇷 [fa](../../../fa/docs/compression/RTK_COMPRESSION.md) · 🇫🇮 [fi](../../../fi/docs/compression/RTK_COMPRESSION.md) · 🇮🇪 [ga](../../../ga/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [gu](../../../gu/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ha](../../../ha/docs/compression/RTK_COMPRESSION.md) · 🇮🇱 [he](../../../he/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [hi](../../../hi/docs/compression/RTK_COMPRESSION.md) · 🇭🇷 [hr](../../../hr/docs/compression/RTK_COMPRESSION.md) · 🇭🇺 [hu](../../../hu/docs/compression/RTK_COMPRESSION.md) · 🇦🇲 [hy](../../../hy/docs/compression/RTK_COMPRESSION.md) · 🇮🇩 [id](../../../id/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [ig](../../../ig/docs/compression/RTK_COMPRESSION.md) · 🇮🇹 [it](../../../it/docs/compression/RTK_COMPRESSION.md) · 🇯🇵 [ja](../../../ja/docs/compression/RTK_COMPRESSION.md) · 🇬🇪 [ka](../../../ka/docs/compression/RTK_COMPRESSION.md) · 🇰🇭 [km](../../../km/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [kn](../../../kn/docs/compression/RTK_COMPRESSION.md) · 🇰🇷 [ko](../../../ko/docs/compression/RTK_COMPRESSION.md) · 🇱🇹 [lt](../../../lt/docs/compression/RTK_COMPRESSION.md) · 🇱🇻 [lv](../../../lv/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ml](../../../ml/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [mr](../../../mr/docs/compression/RTK_COMPRESSION.md) · 🇲🇾 [ms](../../../ms/docs/compression/RTK_COMPRESSION.md) · 🇲🇹 [mt](../../../mt/docs/compression/RTK_COMPRESSION.md) · 🇲🇲 [my](../../../my/docs/compression/RTK_COMPRESSION.md) · 🇳🇵 [ne](../../../ne/docs/compression/RTK_COMPRESSION.md) · 🇳🇱 [nl](../../../nl/docs/compression/RTK_COMPRESSION.md) · 🇳🇴 [no](../../../no/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [or](../../../or/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [pa](../../../pa/docs/compression/RTK_COMPRESSION.md) · 🇵🇭 [phi](../../../phi/docs/compression/RTK_COMPRESSION.md) · 🇵🇱 [pl](../../../pl/docs/compression/RTK_COMPRESSION.md) · 🇵🇹 [pt](../../../pt/docs/compression/RTK_COMPRESSION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/RTK_COMPRESSION.md) · 🇷🇴 [ro](../../../ro/docs/compression/RTK_COMPRESSION.md) · 🇷🇺 [ru](../../../ru/docs/compression/RTK_COMPRESSION.md) · 🇱🇰 [si](../../../si/docs/compression/RTK_COMPRESSION.md) · 🇸🇰 [sk](../../../sk/docs/compression/RTK_COMPRESSION.md) · 🇸🇮 [sl](../../../sl/docs/compression/RTK_COMPRESSION.md) · 🇷🇸 [sr](../../../sr/docs/compression/RTK_COMPRESSION.md) · 🇸🇪 [sv](../../../sv/docs/compression/RTK_COMPRESSION.md) · 🇰🇪 [sw](../../../sw/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [ta](../../../ta/docs/compression/RTK_COMPRESSION.md) · 🇮🇳 [te](../../../te/docs/compression/RTK_COMPRESSION.md) · 🇹🇭 [th](../../../th/docs/compression/RTK_COMPRESSION.md) · 🇹🇷 [tr](../../../tr/docs/compression/RTK_COMPRESSION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/RTK_COMPRESSION.md) · 🇵🇰 [ur](../../../ur/docs/compression/RTK_COMPRESSION.md) · 🇺🇿 [uz](../../../uz/docs/compression/RTK_COMPRESSION.md) · 🇻🇳 [vi](../../../vi/docs/compression/RTK_COMPRESSION.md) · 🇳🇬 [yo](../../../yo/docs/compression/RTK_COMPRESSION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/RTK_COMPRESSION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/RTK_COMPRESSION.md)

---

La compression RTK est le moteur de compression d’OmniRoute sensible aux commandes pour les sorties de terminal et d’outils. Elle est conçue pour les sessions d’agents de codage, dans lesquelles l’essentiel de l’augmentation du contexte provient des journaux de tests, des sorties de build, du bruit des gestionnaires de paquets, des transcriptions shell, des sorties Docker, des sorties git et des traces de pile.

RTK peut s’exécuter directement avec `defaultMode: "rtk"` ou comme première étape d’un pipeline empilé, généralement :

```txt
rtk -> caveman
```

Cet ordre compresse d’abord les sorties machine bruyantes, puis permet à Caveman de condenser le texte restant.

Le projet RTK en amont annonce des économies de `60-90%` sur les sorties de commandes. Dans l’exemple de session de son README, le volume passe de `~118,000` jetons standard à `~23,900` jetons RTK, soit une économie de `79.7%` (`~80%`). OmniRoute utilise cette moyenne en amont pour calculer les économies cumulées avec la compression des entrées de Caveman :

```txt
Moyenne RTK :   80% économisés
Entrée Caveman : 46% économisés
Cumulée :       1 - (1 - 0.80) * (1 - 0.46) = 89.2% économisés
Plage :         1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

## Ce qu'il compresse

Le catalogue intégré est actuellement livré avec 56 filtres répartis dans les catégories suivantes :

| Catégorie | Exemples                                                      |
| --------- | ------------------------------------------------------------- |
| `git`     | `git status`, `git branch`, `git diff`, `git log`             |
| `test`    | Vitest, Jest, Pytest, PHPUnit, Playwright, Go, tests Cargo    |
| `build`   | TypeScript, ESLint, Biome, Prettier, Vite, Webpack, Turbo, Nx |
| `package` | `npm install`, `npm audit`, `pip`, `uv sync`, Poetry, Bundler |
| `shell`   | `ls`, `find`, `grep`, journaux shell génériques               |
| `docker`  | `docker ps`, journaux Docker                                  |
| `infra`   | Terraform, OpenTofu, `systemctl status`                       |
| `generic` | sortie JSON, traces de pile, repli sur une sortie générique   |

Le détecteur dans `open-sse/services/compression/engines/rtk/commandDetector.ts` classifie la sortie
avant la sélection du filtre. Les filtres peuvent également correspondre par motif de commande ou
expression régulière sur la sortie lorsqu'une classe de commande ne suffit pas.

## Résolution des filtres

RTK charge les filtres dans l’ordre suivant :

1. Filtres du projet provenant de `.rtk/filters.toml` et `.rtk/filters.json`, uniquement lorsqu’ils sont approuvés.
2. Filtres globaux provenant de `DATA_DIR/rtk/filters.toml` et `DATA_DIR/rtk/filters.json`.
3. Filtres intégrés provenant de `open-sse/services/compression/engines/rtk/filters/`.

Au sein d’une même portée, les filtres du schéma TOML v1 de RTK ont priorité sur les filtres JSON d’OmniRoute. Les expressions TOML `match_command` sont vérifiées avant la correspondance par type de commande, afin qu’un filtre importé propre à une commande puisse remplacer un filtre plus général dans cette portée. La portée du projet reste prioritaire sur la portée globale, quel que soit le format de fichier.

Les filtres de projet sont intentionnellement soumis à une vérification de confiance, car les filtres utilisant des expressions régulières peuvent modifier la manière dont les sorties d’outils sont présentées aux agents. Un fichier de filtres de projet est accepté lorsque l’une des conditions suivantes est remplie :

- `rtkConfig.trustProjectFilters` vaut `true`.
- `OMNIROUTE_RTK_TRUST_PROJECT_FILTERS=1` est défini.
- `.rtk/trust.json` contient le hachage SHA-256 correspondant au fichier de filtres du projet.

Exemple de fichier de confiance :

```json
{
  "filtersSha256": "0123456789abcdef...",
  "filtersTomlSha256": "fedcba9876543210..."
}
```

Les hachages sont distincts : `filtersSha256` approuve `.rtk/filters.json`, tandis que `filtersTomlSha256` approuve `.rtk/filters.toml`. La modification de l’un ou l’autre fichier invalide uniquement son entrée de confiance respective. Les fichiers globaux sont installés par l’administrateur et utilisent le comportement existant de confiance des filtres globaux.

Les filtres personnalisés peuvent être constitués d’un objet de filtre unique ou d’un tableau d’objets de filtre. Les filtres personnalisés non valides sont ignorés et signalés par les diagnostics de `/api/context/rtk/filters`. Les filtres intégrés non valides provoquent un échec immédiat.

## Compatibilité avec le schéma RTK TOML v1

OmniRoute peut analyser, valider, tester et installer des fichiers de filtres déclaratifs utilisant le schéma RTK TOML v1.
Les champs pris en charge sont `description`, `match_command`, `strip_ansi`, `filter_stderr`,
`strip_lines_matching`, `keep_lines_matching`, `replace`, `match_output`, `truncate_lines_at`,
`head_lines`, `tail_lines`, `max_lines`, `on_empty` et les tests intégrés `[[tests.<filter>]]`.
Les champs inconnus, les expressions régulières non valides ou non sûres, l'utilisation simultanée de règles de suppression et de conservation, les fichiers dépassant
1 MiB et les références à des filtres inconnus sont rejetés. Un fichier dont les tests intégrés échouent peut être
validé à des fins d'inspection, mais ne peut pas être installé ni chargé. Les échecs de chargement de fichiers personnalisés restent
non bloquants : le fichier non valide est ignoré et les autres filtres continuent de fonctionner.

OmniRoute reçoit la sortie de l'outil après sa capture par le client ; `filter_stderr = true`
ne peut donc pas modifier la capture du processus. Le champ est accepté sans produire d'effet et la validation renvoie un avertissement.
Cette fonctionnalité est intentionnellement décrite comme une **compatibilité avec le schéma RTK TOML v1**, et non comme une compatibilité complète
avec l'exécutable RTK, les hooks de shell, les implémentations de commandes en Rust ou la structure de son magasin de confiance.

La vue RTK avancée du tableau de bord accepte le contenu TOML collé ou téléversé. La validation est effectuée en lecture seule.
L'installation écrit `DATA_DIR/rtk/filters.toml` de façon atomique avec des permissions restrictives et actualise
le catalogue de filtres actif sans redémarrage. Le remplacement d'un fichier existant nécessite une confirmation explicite via `overwrite`
et crée d'abord `DATA_DIR/rtk/filters.toml.bak`.

## DSL des filtres

Les filtres utilisent le schéma JSON décrit dans [Format des règles de compression](./COMPRESSION_RULES_FORMAT.md).
L'environnement d'exécution applique ces étapes dans l'ordre suivant :

```txt
stripAnsi -> filterStderr -> replace -> matchOutput -> suppression/inclusion de lignes
  -> truncateLineAt -> head/tail/maxLines -> onEmpty
```

Champs importants :

| Champ                        | Objectif                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------- |
| `rules.stripAnsi`            | Supprimer les séquences de couleur/contrôle du terminal avant la correspondance |
| `rules.filterStderr`         | Normaliser les préfixes stderr courants avant la correspondance/le filtrage     |
| `rules.replace`              | Appliquer des remplacements ordonnés par expression régulière                   |
| `rules.matchOutput`          | Renvoyer un résumé compact lorsque la sortie correspond à une condition connue  |
| `rules.matchOutput[].unless` | Ignorer le raccourci lorsqu'un motif d'erreur ou d'échec est présent            |
| `rules.dropPatterns`         | Supprimer les lignes parasites                                                  |
| `rules.includePatterns`      | Privilégier les lignes exploitables                                             |
| `rules.collapsePatterns`     | Regrouper les lignes correspondantes répétées                                   |
| `rules.deduplicate`          | Activation par filtre : regrouper les lignes consécutives dupliquées            |
| `rules.truncateLineAt`       | Tronquer chaque ligne en préservant Unicode                                     |
| `rules.onEmpty`              | Message de secours si toutes les lignes sont filtrées                           |
| `tests[]`                    | Exemples intégrés utilisés par le contrôle de vérification                      |

Les filtres intégrés doivent normalement inclure des exemples de test `tests[]`. Les filtres personnalisés devraient également
en inclure, en particulier lorsqu'ils sont partagés entre plusieurs projets.

## Déduplication de ligne (deux couches)

RTK réduit les lignes en double sur deux calques indépendants :

1. **`deduplicate` par filtre (opt-in, `false` par défaut).** Un filtre peut configurer `rules.deduplicate: true` pour réduire les lignes en double consécutives _dans la sortie correspondante de ce filtre_, avant la troncature. Cela s'exécute à l'intérieur `lineFilter.ts`. Pour les filtres existants, il est automatiquement activé lorsque le filtre définit `collapsePatterns`. Schéma : `deduplicate: z.boolean().default(false)` dans `open-sse/services/compression/engines/rtk/filterSchema.ts`.
2. **`deduplicateThreshold` à l’échelle du moteur ( `3` par défaut).** Une fois tous les filtres exécutés, le moteur réduit toute série de lignes consécutives identiques `>= deduplicateThreshold` sur l'ensemble du résultat (`deduplicateRepeatedLines`, appliqué dans `engines/rtk/index.ts`). La valeur est limitée à 2-100 lors de la normalisation.

Le passage par filtre s'exécute en premier (à l'intérieur du filtre), le passage à l'échelle du moteur s'exécute en dernier (sur la sortie jointe), de sorte que les deux se composent sans double comptage.

## Regroupement des lignes (`enableGrouping`)

Lorsque `rtkConfig.enableGrouping` vaut `true` (valeur par défaut : `false`), RTK exécute un traitement `groupSimilarLines`
supplémentaire sur le résultat après déduplication, lequel regroupe les séquences de lignes consécutives _presque équivalentes_ (et non identiques
octet par octet). `rtkConfig.groupingThreshold` (valeur par défaut : `3`) correspond à la longueur minimale d’une séquence déclenchant
le regroupement. Il s’agit du pendant structurel de `deduplicateThreshold` : la déduplication traite les répétitions exactes,
tandis que le regroupement traite « la même structure avec de petites différences ». Ces deux options font partie du JSON `rtkConfig`
persisté dans la table `key_value` (voir la section Configuration ci-dessus), de sorte que le paramètre est conservé après les redémarrages.

## Rendus structurels (opt-in)

Le résultat d’un outil peut être résumé par son format au lieu d’être coupé par les filtres. Ceci est désactivé par défaut et nécessite tous : l'indicateur de fonctionnalité `OMNIROUTE_RTK_STRUCTURAL_RENDERERS_ENABLED` (voir [Feature Flags](../reference/FEATURE_FLAGS.md) ), `rtkConfig.enableRenderers: true`, `rtkConfig.applyToToolResults: true` et une requête dont la politique de compression autorise RTK (une requête `safe` n'exécute jamais RTK, elle n'atteint donc jamais ce chemin). Lorsque l’un d’entre eux est désactivé, la sortie est identique en octets à celle du pipeline existant. L'indicateur est lu une fois par requête au point d'entrée de compression et est transmis avec la requête à la clé de mémorisation et au travailleur de compression ; il ne peut pas être défini à partir de `stepConfig`.

Le premier format est un `git diff` unifié (`engines/rtk/renderers/gitDiff.ts`, `renderUnifiedDiff`). Il conserve chaque en-tête de fichier, les métadonnées importantes (fichiers créés, supprimés, renommés, copiés et modifiés en mode), chaque en-tête de morceau et chaque ligne modifiée, ajoute un nombre `# +N -M` par fichier calculé à partir de l'ensemble de l'entrée et supprime les identifiants de blob et le contexte inchangé. L'expédition vit à `engines/rtk/renderers/structural.ts`:

- Il s'exécute sur la sortie d'origine, avant tout filtre, déduplication ou troncature. Un résumé accepté va directement à la comptabilité des jetons et à la conservation des résultats bruts.
- Le format provient de la commande shell corrélée (`git diff` / `git show`) lorsqu'il y en a une, sinon d'une signature diff sur la première ligne. Les outils non-shell, le texte de l'assistant et les blocs de code ne sont jamais acheminés ici, à une exception près : l'outil natif `Grep` (voir "Rechercher des correspondances" ci-dessous), sélectionné par nom d'outil ; dans un corps de réponses, seul un `local_shell_call_output` éligible est. Les blocs Anthropic `tool_result` marqués `is_error: true` ou portant `cache_control` sont restitués intacts, comme auparavant.
- Une différence reconnue qui ne peut pas être résumée fidèlement est renvoyée** inchangé** : différences combinées (fusion), marqueurs de conflit, sections binaires (`Binary files … differ`, `GIT binary patch`), morceaux dont le nombre de lignes déclaré ne correspond pas, sortie de différence de mots (`--word-diff`, `--color-words` ou un morceau sans ligne modifiée), sections tronquées ou texte de fin. La même chose s'applique lorsque le résumé dépasse `maxLinesPerResult` / `maxCharsPerResult` (après la mise à l'échelle d'intensité de `effectiveMaxLines`, qui ne descend jamais en dessous d'une ligne, donc un `maxLinesPerResult` de `0` est ici un budget d'une ligne ; sur le chemin hérité, il coupe toute sortie plus longue qu'une ligne mais conserve la tête et la queue complètes) ou n'est pas plus petit en jetons.
- Plafond d'analyse : une saisie sur 512 KiB, 8 192 lignes ou 16 KiB (UTF-8 octets) sur une ligne ignore l'analyseur et utilise l'ancien RTK; la règle `rtk:structural:over-budget` est enregistrée afin que l'incidence puisse être mesurée.
- Un projet ou un filtre global qui correspond à la commande, tout filtre explicitement activé ou le filtre correspondant explicitement désactivé conserve le chemin hérité. La liste blanche `rtkConfig.renderers` est comparée au nom du format (`git-diff`, `shell-grep`, `git-status`, `docker-logs`, `json-output`, `aws`, un nom d'exécuteur pour la sortie du test et les formats de liste ci-dessous).

### Listes de fichiers

`engines/rtk/renderers/fileListing.ts` résume les listes de répertoires et de fichiers. Chaque nom et chemin est conservé ; seules les colonnes qui ne contiennent aucune information de chemin sont supprimées. Liste autorisée des noms entre parenthèses.

| Source (nom `rtkConfig.renderers` )                   | Reconnu par                                                                                                                                                                | Résumé                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ls -l` (`shell-ls`)                                  | commande corrélée avec un court cluster d'options contenant `l`                                                                                                            | ligne `total`, puis `mode size name` par entrée (les liens symboliques conservent `name -> target`). Le nombre de liens et les dates sont supprimés ; un owner/group identique sur chaque ligne devient une ligne `owner:group`, sinon il reste par entrée.                                                                |
| `find` (`shell-find`)                                 | commande corrélée                                                                                                                                                          | Chemins regroupés par répertoire sous la forme `dir/ (N)` plus les N noms indentés, par ordre de première apparition. Un répertoire comportant moins de 3 entrées conserve ses chemins complets.                                                                                                                           |
| `tree` (`shell-tree`)                                 | commande corrélée, ou (pas de commande) une ligne racine, un connecteur sur la ligne 2 et un pied de page dont les comptes correspondent                                   | Deux espaces par niveau au lieu de dessiner des caractères (dispositions Unicode, ASCII et espaces insécables), `/` après un répertoire qui a des enfants, pied de page conservé textuellement.                                                                                                                            |
| `Glob` natif et listes d'annuaires (`native-listing`) | nom de l'outil `glob`, `glob_file_search`, `ls`, `list`, `list_dir`, `list_directory`, `listfiles`, `list_files`, `find_files`, `file_search` ou `dir` (dans tous les cas) | Un chemin par ligne, éventuellement derrière un en-tête `Found N files` dont le nombre doit correspondre. Regroupé comme pour `find`, mais une série de chemins se termine lorsque le répertoire change, car l'ordre d'un résultat Glob est significatif. L'enveloppe du message `tool_result` /tool n'est jamais touchée. |

Une liste est renvoyée** inchangé** lorsqu'une ligne n'est pas classée : un diagnostic (`find: …: Permission denied`, `ls: cannot open …`), une note de troncature, des correspondances de recherche (`path:12:text`), un mauvais nombre `Found N` ou de pied de page d'arbre, des terminaisons CRLF/LF mixtes (un seul CR peut faire partie d'un nom) ou une option qui modifie la mise en page (`ls -i`/`-R`/`--full-time`, `find -exec` /`-printf`/`-print0`/`-ls`, `tree -f`/`-F`/`-s`/`-J`). Les listes CRLF sont lues et résumées avec LF. `ls` sans `-l`, un canal vers autre chose que `head`/`tail`/`sort`/`uniq`/`cat` et un résultat `find` ou `ls` sans commande corrélée restent sur le chemin hérité. Sans économie de jetons, ou au-dessus des limites de lignes et de caractères RTK, l'original est également conservé.

### Rechercher des correspondances (`rg`, `grep`, `ag`, native `Grep`)

`renderSearchMatches` (`renderers/searchMatches.ts`, format `shell-grep`) résume le résultat de la recherche en mode contenu, où chaque ligne est `path:line:text` (`rg -n`, `grep -rn`). Par fichier, dans l'ordre d'apparition, il conserve le chemin, le nombre total de correspondances, les cinq premières correspondances textuellement (numéro de ligne inclus) et un décompte `(+N omitted)` ; un en-tête `N matches in M files` d'une ligne ouvre le résumé. La commande est reconnue à partir de l'appel shell corrélé (`rg`, `grep`, `ag`) et la sortie doit également s'ouvrir comme une liste de correspondances, sinon le chemin hérité s'exécute. Pour `rg` et `grep` la commande doit également demander des numéros de ligne (`-n`, `--line-number`, `--vimgrep`; le dernier des `-n` / `-N` / `--no-line-number` gagne) : sans eux, un préfixe numérique est le contenu du fichier, pas un emplacement, donc la sortie revient inchangée.

L'outil `Grep` natif est acheminé par son nom d'outil (insensible à la casse) via `NATIVE_TOOL_ROUTES` dans `structural.ts`, car RTK n'exécute jamais de filtres shell sur des outils non-shell. La sortie en mode contenu est résumée de la même manière ; un en-tête `Found N matches` facultatif et un pied de page `[Showing results with pagination = …]` sont conservés textuellement, de sorte que l'enveloppe survit. Les sorties `files_with_matches`, count et "no matches" ne s'ouvrent pas comme une liste de correspondances et restent sur le chemin hérité.

Le moteur de rendu valide l'intégralité de la liste et refuse la première ligne qui ne rentre pas : une ligne de contexte (`path-12-text`) ou un séparateur `--`, une notification `Binary file … matches`, une erreur I/O telle que `rg: … No such file or directory`, une ligne vide, un champ de ligne non numérique ou un chemin avec deux points ambigus (un chemin de lecteur Windows ). Un listing qui commence valide et se termine par une ligne inconnue est donc renvoyé dans son intégralité, jamais avec un décompte partiel.

### Statut Git (`git status --porcelain`, `--short`)

`renderGitStatus` (`renderers/gitStatus.ts`, format `git-status`) accepte uniquement la forme textuelle v1 : une ligne `## branch` facultative, puis des entrées `XY path`. Il conserve la ligne secondaire textuellement et divise les entrées en `staged`, `unstaged`, `unmerged`, `untracked` et `ignored`, chacune avec son total. Un fichier modifié sur les deux axes (`MM`) apparaît sous les deux, avec la lettre de chaque axe ; les renommages et les copies conservent les deux côtés (`R old.ts -> new.ts`). Les entrées mises en scène, non mises en scène et non fusionnées sont répertoriées dans leur intégralité ; les fichiers non suivis et ignorés sont regroupés par répertoire avec un total et leurs trois premiers noms. Les chemins cités (noms avec espaces ou octets spéciaux) sont répertoriés tels qu'écrits, jamais regroupés.

La commande doit demander ce format (`--porcelain`, `--porcelain=v1`, `-s`, `--short`) ; le `git status` lisible par l'homme reste sur le chemin hérité. sortie `-z` (NUL séparé), porcelaine v2, codes de couleur, lettres d'état inconnues, un renommage sans les deux côtés, une ligne `##` après la première ou toute ligne parasite sont renvoyés dans leur intégralité : `-z` et v2 sont reconnus à partir de la commande seule afin qu'ils n'atteignent jamais un filtre tronquant.

### Sortie du programme d'exécution de test (Vitest, Jest, pytest)

`renderTestSummary` (`engines/rtk/renderers/testGreen.ts`) résume un test qui a réussi. Le format est nommé par la commande corrélée (`vitest`, `jest`, `pytest`, également derrière `npx`, `pnpm exec`, `yarn`, `python -m` et `uv run`) ; un script de package tel que `npm test` ne route que lorsque la sortie elle-même identifie le coureur. Sans commande, rien n'est deviné. Les noms de la liste blanche `rtkConfig.renderers` sont `test-vitest`, `test-jest` et `test-pytest`, et un résumé accepté est étiqueté `rtk-render:test-summary`.

- **Gardé:** les propres totaux du coureur (Vitest `Test Files` / `Tests` / `Snapshots` / `Start at` / `Duration`; Jest `Test Suites` / `Tests` / `Snapshots` / `Time` / `Ran all test suites`; pytest `collected N items` et la ligne finale `N passed, M skipped in Xs` ), derrière une note d'une ligne avec le nombre de lignes de progression omises. Les lignes de transmission par fichier, par test et par points de progression sont supprimées.
- **La classification est stricte.** La sortie est lue avec les codes ANSI supprimés (le résumé n'en comporte aucun), et chaque ligne non vide doit être celle que le coureur imprime pour une course de réussite. Les décomptes du coureur doivent être en accord entre eux (les totaux déclarés sont égaux aux résultats) et avec les lignes de progression (points pytest et lignes `PASSED` par rapport aux décomptes finaux, lignes Vitest et Jest par fichier par rapport aux décomptes de fichiers et de suites), et le résumé final doit être présent. `failed: 0` / `0 failed` est accepté ; tout échec ou nombre d’erreurs supérieur à zéro ne l’est pas. Les protections contre les pannes de `renderTestGreen` (`hasFailureSignal`) parcourent les lignes conservées.
- **Tout le reste est restitué entier** , non transmis aux filtres hérités : un échec, un diff d'instantané ou une trace de pile, une console ou un bloc `stdout |`, des avertissements pytest, des tables de couverture, un résumé manquant ou tronqué, des en-têtes Jest verbeux, une sortie xdist ou en mode montre, des codes de redessin du terminal (mouvement du curseur, ligne d'effacement), un format de coureur mixte ou des décomptes qui ne s'additionnent pas.
- L'entrée sur le plafond d'analyse ci-dessus utilise toujours l'ancien RTK (une commande de test sur les enregistrements de plafond `rtk:structural:over-budget`).

**Journaux répétés** (`docker logs`, `docker compose logs`; `engines/rtk/renderers/repeatedLogs.ts`, nom du format `docker-logs`). Le format provient uniquement de la commande corrélée. Le moteur de rendu réduit une série de lignes `>= 3` identiques en octets, consécutives et routinières (niveaux `TRACE`, `DEBUG`, `INFO`, `NOTICE`, avec un préfixe de composition et un horodatage facultatifs) dans la première ligne plus `[N repetições omitidas]`, où `N` est le nombre de lignes supprimées. Il compte les exécutions avec le même assistant que celui utilisé par le déduplicateur existant (`identicalRunLength`), dont la sortie reste inchangée. Tout le reste est copié textuellement et dans l'ordre : les niveaux de diagnostic (`WARN`, `ERROR`, `FATAL`, ...) même lorsqu'ils sont répétés, les lignes de routine qui mentionnent un mot d'échec du vocabulaire de gravité partagé ou portent un résultat (`started`, `finished`, `listening`, ...), les lignes de continuation (frames de pile, charges utiles, lignes vides) et un enregistrement de routine qui possède les lignes de continuation. Deux salves séparées par une autre ligne sont comptées séparément. Une entrée qui contient déjà une ligne en forme de marqueur d'omission est ambiguë et est renvoyée inchangée, comme l'est tout texte sans passage à réduire.

### JSON (`json-output`, `aws`)

`engines/rtk/renderers/jsonOutput.ts` (`renderJsonOutput`) compacte un document JSON en retrait. Il valide l'intégralité du texte avec `JSON.parse`, puis supprime uniquement les espaces entre les jetons (espace, tabulation, CR, LF) avec une analyse linéaire prenant en compte les chaînes, de sorte que la sortie n'est pas une re-sérialisation : l'ordre des clés, les clés en double, les lexèmes numériques (`9007199254740993`, `1.50`, `1E+400`) et les échappements de chaîne sortent octet par octet au fur et à mesure de leur entrée, et les espaces à l'intérieur des chaînes sont conservés.

- Routage : la commande corrélée doit être `jq`, `cat <file>.json` ou `aws` sans indicateur `--output` ou `--output json` (tout autre `--output` reste sur le chemin hérité). Le texte doit commencer par `{` ou `[`. Un appel sans commande n'est jamais acheminé vers JSON. La liste autorisée `rtkConfig.renderers` correspond à `json-output` pour `jq`/`cat` et `aws` pour `aws`, les mêmes noms utilisés par le détecteur existant.
- JSON déjà compact, ou un document sans espace à supprimer, est renvoyé** inchangé** . Il n'y a pas de mode d'échantillonnage ou d'omission.
- Le texte qui n'est pas exactement un document valide (tronqué, virgule de fin, plusieurs documents concaténés, mots de fin) est renvoyé inchangé.
- Un document compacté qui ne rentre pas dans `maxCharsPerResult` est renvoyé inchangé, comme pour tout autre format.
- L'entrée au-delà du plafond d'analyse (512 KiB, 8 192 lignes, 16 KiB sur une ligne) va à l'ancien RTK sans que l'analyseur soit appelé (`rtk:structural:over-budget`).
- Avec le chemin structurel activé, un appel acheminé vers JSON n'atteint plus l'ancien moteur de rendu `structured-table` : un tableau d'objets JSON est compacté avec chaque ligne et colonne, ou conservé intact, au lieu d'être réduit en table. Le moteur de rendu de table est inchangé et sert toujours dans tous les autres cas (drapeau désactivé, saisie de dépassement de budget, commande différente).

## Suppression des commentaires de code (`stripCodeComments` / `preserveDocstrings`)

Lorsque `rtkConfig.applyToCodeBlocks` est activé, RTK peut également supprimer les commentaires des blocs de code délimités :

- `stripCodeComments` (valeur par défaut : `false`) — optionnel. Lorsque cette option vaut `true`, RTK supprime les commentaires des blocs délimités
  JavaScript et TypeScript. Historiquement, cette option était lue mais jamais appliquée ; la valeur par défaut reste donc
  « conserver » afin d’éviter une modification silencieuse en production.
- `preserveDocstrings` (valeur par défaut : `true`) — lors de la suppression des commentaires, les commentaires de bloc JSDoc/`/** … */` sont
  conservés (ils contiennent une documentation d’API dont la valeur dépasse le coût en octets). Définissez cette option sur `false` pour les supprimer
  également.

La suppression des commentaires est implémentée dans `open-sse/services/compression/engines/rtk/codeStripper.ts`. Elle utilise
l’**analyseur TypeScript** (et non une expression régulière), afin que les chaînes, les gabarits et les littéraux d’expression régulière ne soient jamais confondus
avec des commentaires. Elle abandonne entièrement le traitement lorsque du JSX est détecté (afin que les commentaires des conteneurs d’expressions JSX ne soient
jamais altérés). La suppression des commentaires ne s’applique actuellement **qu’à JavaScript et TypeScript** — les autres
langages de l’ensemble `CodeLanguage` de l’outil de suppression (Python, Rust, Go, Ruby, Java) bénéficient de la suppression des lignes vides et
de la réduction des espaces, mais pas de la suppression des commentaires. L’exécution sur le bloc nettoyé est marquée `rtk:code-strip` dans
`rulesApplied`.

> **Remarque — GCF / l’encodage tabulaire est un moteur distinct.** RTK ne contient **pas** l’encodeur JSON tabulaire/colonnaire « GCF »
> (Graph Compact Format). Cet encodeur — qui a remplacé un ancien encodeur
> `omni-tabular` — se trouve dans le moteur **headroom**
> (`open-sse/services/compression/engines/headroom/`, avec le codec intégré sous
> `headroom/gcf/`). Il n’est pas lié au pipeline de filtres RTK documenté ici.

## Configuration

Les paramètres globaux sont disponibles via `/api/settings/compression`. Les paramètres propres à RTK sont également
disponibles via `/api/context/rtk/config`.

```json
{
  "defaultMode": "stacked",
  "autoTriggerMode": "stacked",
  "autoTriggerTokens": 32000,
  "stackedPipeline": [
    { "engine": "rtk", "intensity": "standard" },
    { "engine": "caveman", "intensity": "full" }
  ],
  "rtkConfig": {
    "enabled": true,
    "intensity": "standard",
    "applyToToolResults": true,
    "applyToCodeBlocks": false,
    "applyToAssistantMessages": false,
    "enabledFilters": [],
    "disabledFilters": [],
    "maxLinesPerResult": 120,
    "maxCharsPerResult": 12000,
    "deduplicateThreshold": 3,
    "customFiltersEnabled": true,
    "trustProjectFilters": false,
    "rawOutputRetention": "never",
    "rawOutputMaxBytes": 1048576,
    "enableGrouping": false,
    "groupingThreshold": 3,
    "stripCodeComments": false,
    "preserveDocstrings": true
  }
}
```

`enabledFilters` et `disabledFilters` utilisent des identifiants de filtre, par exemple `test-vitest` ou `git-diff`.

La structure complète de `rtkConfig` est définie par `RtkConfig` / `DEFAULT_RTK_CONFIG` dans
`open-sse/services/compression/types.ts`. L’objet entier est conservé sous la forme d’une valeur JSON unique dans
la table SQLite `key_value` sous `namespace = "compression"`, `key = "rtkConfig"`
(`src/lib/db/compression.ts`), et normalisé à la lecture par `normalizeRtkConfig`. Ainsi, chaque champ ci-dessous
— y compris `enableGrouping`, `groupingThreshold`, `stripCodeComments` et `preserveDocstrings` —
effectue un aller-retour dans le même stockage et persiste après un redémarrage.

| Clé                    | Valeur par défaut | Rôle                                                                                                        |
| ---------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------- |
| `deduplicateThreshold` | `3`               | Pour tout le moteur : nombre minimal de lignes identiques consécutives à réduire (de 2 à 100)               |
| `enableGrouping`       | `false`           | Option facultative : réduire les suites de lignes consécutives presque équivalentes                         |
| `groupingThreshold`    | `3`               | Nombre minimal de lignes similaires consécutives déclenchant le regroupement                                |
| `stripCodeComments`    | `false`           | Option facultative : supprimer les commentaires des blocs de code délimités (nécessite `applyToCodeBlocks`) |
| `preserveDocstrings`   | `true`            | Lors de la suppression des commentaires, conserver les blocs JSDoc/`/** … */`                               |

## API

| Route                              | Méthode | Rôle                                                                 |
| ---------------------------------- | ------- | -------------------------------------------------------------------- |
| `/api/context/rtk/config`          | GET     | Lire la configuration RTK                                            |
| `/api/context/rtk/config`          | PUT     | Mettre à jour la configuration RTK                                   |
| `/api/context/rtk/filters`         | GET     | Répertorier le catalogue de filtres et les diagnostics de chargement |
| `/api/context/rtk/import`          | POST    | Valider ou installer des fichiers de schéma TOML RTK v1              |
| `/api/context/rtk/test`            | POST    | Prévisualiser la compression RTK d’une charge utile textuelle        |
| `/api/context/rtk/raw-output/[id]` | GET     | Lire la sortie brute expurgée conservée                              |
| `/api/compression/preview`         | POST    | Prévisualiser n’importe quel mode de compression                     |

Charge utile de test RTK :

```json
{
  "command": "npm test",
  "text": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed",
  "config": {
    "intensity": "standard"
  }
}
```

Charge utile de prévisualisation de la compression :

```json
{
  "mode": "stacked",
  "messages": [
    {
      "role": "tool",
      "content": "FAIL tests/example.test.ts\nAssertionError: expected true\nTest Files 1 failed"
    }
  ],
  "config": {
    "rtkConfig": {
      "rawOutputRetention": "failures"
    }
  }
}
```

Les routes de gestion nécessitent l’authentification de gestion du tableau de bord ou la stratégie de clé API correspondante.

Charge utile de validation TOML RTK :

```json
{
  "action": "validate",
  "content": "schema_version = 1\n\n[filters.my-tool]\nmatch_command = \"^my-tool\\\\b\"\nmax_lines = 20\n"
}
```

Utilisez `"action": "install"` pour installer globalement le fichier validé. Ajoutez `"overwrite": true` uniquement
après avoir examiné et confirmé le remplacement d’un fichier global existant.

## Récupération de la sortie brute

RTK ne renvoie normalement que du texte compressé. Pour le débogage, `rawOutputRetention` peut conserver la sortie brute expurgée :

| Valeur     | Comportement                                                             |
| ---------- | ------------------------------------------------------------------------ |
| `never`    | Ne pas conserver la sortie brute                                         |
| `failures` | Conserver uniquement les sorties correspondant probablement à des échecs |
| `always`   | Conserver chaque sortie brute compressée par RTK, après expurgation      |

Les fichiers conservés sont écrits sous :

```txt
DATA_DIR/rtk/raw-output/
```

Les secrets sont expurgés avant la persistance, notamment les jetons Bearer courants, les clés d’API, les jetons Slack, les clés d’accès AWS et les valeurs de type affectation `token=...`, `secret=...`, `password=...`. Les données analytiques ne stockent que l’identifiant du pointeur, la taille et les métadonnées de hachage.

## Barrière de vérification

La barrière de vérification ciblée exécute les tests de filtres intégrés sans recourir à des commandes externes :

```bash
node --import tsx/esm --test tests/unit/compression/rtk-verify.test.ts
```

La barrière RTK plus générale est :

```bash
node --import tsx/esm --test \
  tests/unit/compression/rtk-*.test.ts \
  tests/unit/compression/pipeline-integration.test.ts \
  tests/unit/compression/context-compression-api.test.ts
```

Exécutez la barrière générale de compression avant la publication :

```bash
node --import tsx/esm --test \
  tests/unit/compression/*.test.ts \
  tests/golden-set/*.test.ts \
  tests/integration/compression-pipeline.test.ts \
  tests/unit/api/compression/compression-api.test.ts
```

## Extension de RTK

1. Ajoutez ou mettez à jour un fichier JSON de filtre.
2. Incluez au moins un exemple `tests[]` démontrant le comportement important.
3. Ajoutez un jeu de données sous `tests/unit/compression/fixtures/rtk/` pour les nouvelles familles de commandes.
4. Ajoutez une couverture de détection des commandes lors de l’introduction d’une nouvelle classe de sortie.
5. Exécutez les barrières de vérification et RTK générale.
6. Si le filtre est local au projet, validez `.rtk/filters.json` et actualisez `.rtk/trust.json` uniquement après vérification.

---

## Niveaux d'intensité (v3.8.16 +)

RTK prend en charge** 3 niveaux d'intensité** ce compromis entre** agressivité en compression** et** sécurité** . Le niveau est défini via `config.intensity` dans la configuration du moteur.

### Les 3 niveaux

| Niveau                  | Budget linéaire (`maxLinesPerResult` x) | Tête/queue conservée | Économies de jetons | Risque      | Idéal pour                            |
| ----------------------- | --------------------------------------- | -------------------- | ------------------- | ----------- | ------------------------------------- |
| `minimal`               | x1,5 (180 lignes par défaut 120)        | 24 / 24              | ~20-40%             | Très faible | Production avec contexte critique     |
| `standard` (par défaut) | x1 (120 lignes)                         | 24 / 24              | ~50-70%             | Faible      | Séances de codage quotidiennes        |
| `aggressive`            | x0,5 (60 lignes)                        | 16 / 16              | ~70-90%             | Moyen       | Longues sessions, économies maximales |

L'intensité ne mesure que la** budget line/char** . Ce n'est pas un interrupteur de sécurité : chaque étape de filtre fonctionne à tous les niveaux, donc `minimal` supprime toujours les lignes correspondant au `dropPatterns` d'un filtre et applique toujours son `includePatterns`.

### Où se produit la troncature

Le budget est calculé en `open-sse/services/compression/engines/rtk/index.ts:573` (`effectiveMaxLines`), adapté à `maxLinesPerResult` / `maxCharsPerResult` sur le site d'appel (`index.ts:369-374`) et appliqué par `smartTruncate()` (`engines/rtk/smartTruncate.ts`) :

```ts
// index.ts:372-374
maxLines: effectiveMaxLines(config.maxLinesPerResult, config.intensity),
maxChars: config.maxCharsPerResult,
preserveHead: config.intensity === "aggressive" ? 16 : 24,
```

Les deux** tête** et** queue** de chaque section sont conservés ; le contenu du milieu est supprimé lorsque la troncature entre en jeu. Les lignes de gravité et les lignes correspondant `preserve.*Patterns` d'un filtre sont conservées en dehors de ces tranches, et le marqueur `[rtk:truncated N lines]` est recompté après le passage du caractère, de sorte que le numéro dans le texte correspond toujours à ce qui manque.

Lorsque `maxLinesPerResult` est égal ou supérieur `1` et que le budget mis à l'échelle est trop petit pour la tête et la queue complètes, le capuchon final rétrécit proportionnellement jusqu'à ce qu'ils s'ajustent, ligne de marquage incluse. Les lignes de gravité arrivent toujours en tête, donc une sortie avec plusieurs d'entre elles peut être plus longue que le budget. Ce pas de ligne laisse toujours la première et la dernière ligne, donc son plus petit résultat est de trois lignes ; la limite de caractères peut encore être réduite davantage. `0` conserve la tête et la queue complètes, et `headLines` / `tailLines` d'un filtre ne sont jamais réduits.

### Ce qui reste ou ce qui est coupé

| Contenu                                     | minimal           | standard          | agressif          |
| ------------------------------------------- | ----------------- | ----------------- | ----------------- |
| Erreurs/traces de pile                      | ✅ préservé       | ✅ préservé       | ✅ préservé       |
| Échecs des tests                            | ✅ préservé       | ✅ préservé       | ✅ préservé       |
| Erreurs de construction                     | ✅ préservé       | ✅ préservé       | ✅ préservé       |
| Passes de test (verbeux)                    | ✅ préservé       | 🟡 s'est effondré | 🟡 s'est effondré |
| Sortie de routine (journaux d'informations) | 🟡 s'est effondré | 🟡 s'est effondré | ❌ a chuté        |
| Barres de progression                       | 🟡 s'est effondré | ❌ a chuté        | ❌ a chuté        |
| Bannière / art ASCII                        | 🟡 s'est effondré | ❌ a chuté        | ❌ a chuté        |

### Garanties des étages de la ligne

- **Les lignes de résultats survivent.** Une ligne d'état de sortie (`exit code 0` / `exit code 1`), un jeton d'état en majuscules tel que ceux que les scripts impriment lors d'un contrôle de réussite, et les propres marqueurs `[rtk:...]` / `[dedup:...]` / `[ccr:...]` / `[COMPRESSED:...]` du pipeline sont exemptés de `dropPatterns`, toujours conservés par `includePatterns` et jamais réduits (`severityVocabulary.ts:isOutcomeLine`, appelé depuis `lineFilter.ts`). Les lignes verbeuses par test (une ligne par test se terminant par `ok`, ou une ligne `PASS` nommant un fichier de test) peuvent toujours être supprimées : c'est à cela que servent les listes d'inclusion jest/cargo.
- **Un filtre ne peut supprimer des lignes que lorsque sa commande est confirmée.** La sélection du filtre revient également au propre `match.patterns` du filtre, et l'un des résultats du contenu est la confiance `0.25`. Les étapes de suppression de ligne (`includePatterns` / `dropPatterns` / `collapsePatterns`) nécessitent donc la confiance du détecteur `>= 0.5` ou le propre modèle `commands` du filtre correspondant à la commande détectée (`index.ts:258`, `filterLoader.ts:filterMatchesCommand`). Sur des preuves plus faibles, le filtre apporte toujours ses modèles preserve/priority, il ne peut tout simplement rien supprimer.
- **Les résultats multi-fichiers sont éliminés par fichier.** Le résultat d'un outil qui concatène plusieurs fichiers (`--- path ---`, `=== path ===`, `<file path=...>`) est divisé en segments et chacun conserve son propre en-tête plus une tranche de son propre contenu, chacun avec son propre nombre de gouttes (`smartTruncate.ts:splitFileSegments`). Moins de deux en-têtes signifie qu’il n’y a pas de fractionnement, donc une lecture d’un seul fichier n’est jamais remodelée.
- **Une lecture non-shell n’est pas limitée à un seul accès au détecteur de contenu.** Pour les outils de style `read`/`glob`/`grep` une classification nécessite deux modèles de contenu alignés avant que le plafond générique line/char ne s'applique (`index.ts:isDocumentLikeRead`).

### Choisir la bonne intensité

```
                  Is losing context catastrophic?
                  │
      ┌───────────┼───────────┐
      │           │           │
    YES          NO          NOT SURE
      │           │           │
      ▼           │           │
   minimal        │           │
      │           │           │
      │           ▼           ▼
      │      How critical    Try `standard` first
      │      is throughput?  (works for 80% of
      │           │          cases)
      │      ┌────┴────┐
      │      │         │
      │     LOW       HIGH
      │      │         │
      │      ▼         ▼
      │   standard   aggressive
      │      │         │
      └──────┴─────────┘
```

### Configuration de l'intensité

**Par combo** (en configuration combo) :

```json
{
  "combo": "my-coding-combo",
  "routing": {/* ... */},
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive"
  }
}
```

**Par programmation** :

`rtkEngine` (`@omniroute/open-sse/services/compression/engines/rtk`) est un `CompressionEngine` et n'a pas de méthode `updateConfig`. Mettez plutôt à jour la configuration d'un moteur via l'assistant de registre :

```ts
import { updateEngineConfig } from "@omniroute/open-sse/services/compression/engines/registry";

updateEngineConfig("rtk", { intensity: "aggressive" });
```

### Vérifier l'effet

Utilisez le** Vérifier la porte** (voir ci-dessous) pour confirmer que votre filtre est sûr à l'intensité choisie :

```ts
import { runRtkFilterTests } from "omniroute/compression/engines/rtk/verify";

const result = runRtkFilterTests({ intensity: "aggressive" });
if (!result.passed) {
  console.error("Filters failed at aggressive intensity");
}
```

---

## Développement de filtres personnalisés (v3.8.16 +)

Le répertoire `engines/rtk/filters/` contient** 49 fichiers JSON de filtre intégré +** . Vous pouvez ajouter le vôtre pour compresser la sortie des outils personnalisés non couverts par les valeurs par défaut.

### Schéma de filtre (Zod)

```ts
{
  "id": "string",                      // Required. Filter identifier (kebab-case, e.g., "python-traceback")
  "label": "string",                   // Required. Human-readable filter name
  "description": "string",             // Optional (default: ""). Short description of what filter does
  "category": "git|test|build|shell|docker|package|infra|cloud|generic",
  "priority": number,                  // Optional (0-100, default: 50). Execution order (higher = first)
  "match": {
    "commands": ["string"],            // Command names to match (e.g., "python", "pytest")
    "patterns": ["string"],            // Regex patterns to match output
    "outputTypes": ["string"]          // Detected output classes (e.g., "test-failure")
  },
  "rules": {
    "stripAnsi": boolean,              // Optional (default: false). Strip ANSI color codes
    "replace": [                       // Find-and-replace rules (default: [])
      { "pattern": "regex", "replacement": "..." }
    ],
    "matchOutput": [                   // Short-circuit on pattern match (default: [])
      {
        "pattern": "regex",
        "message": "short summary",
        "unless": "regex"              // Skip if this pattern matches
      }
    ],
    "includePatterns": ["string"],     // Lines to keep (regex patterns, default: [])
    "dropPatterns": ["string"],        // Lines to drop (regex patterns, default: [])
    "collapsePatterns": ["string"],    // Lines to collapse to single occurrence (default: [])
    "deduplicate": boolean,            // Optional (default: false). Remove duplicate lines
    "truncateLineAt": number,          // Optional (default: 0). Truncate lines to max chars
    "maxLines": number,                // Optional (default: 0). Hard cap on total lines
    "headLines": number,               // Optional (default: 20). Keep first N lines of matched output
    "tailLines": number,               // Optional (default: 20). Keep last N lines of matched output
    "onEmpty": "string",               // Optional (default: ""). Fallback message if all lines filtered
    "filterStderr": boolean            // Optional (default: false). Also filter stderr output
  },
  "preserve": {
    "errorPatterns": ["string"],       // Patterns that must always be preserved (default: [])
    "summaryPatterns": ["string"]      // Patterns for final summary line (default: [])
  },
  "tests": [                           // Inline tests for verification (default: [])
    {
      "name": "string",               // Required. Test name
      "input": "sample output",        // Required. Sample input text
      "expected": "expected output",   // Required. Expected compressed output
      "command": "optional command"    // Optional. Command context
    }
  ]
}
```

### Exemple : filtre de traçage Python

```json
{
  "id": "python-traceback",
  "label": "Python Traceback Filter",
  "description": "Compresses Python tracebacks to essential file/line locations and error type",
  "category": "test",
  "priority": 60,
  "match": {
    "commands": ["python", "python3", "pytest", "uv", "poetry"],
    "patterns": ["Traceback \\(most recent call last\\)", "Error", "Exception"],
    "outputTypes": ["error-traceback"]
  },
  "rules": {
    "stripAnsi": true,
    "includePatterns": [
      "Traceback \\(most recent call last\\)",
      "^\\s*File \".+\", line \\d+",
      "^\\s*[A-Z][a-zA-Z]+Error:",
      "^\\s*[A-Z][a-zA-Z]+Exception"
    ],
    "dropPatterns": ["site-packages/", "^\\s+[a-z_]+\\([^)]*\\)$"],
    "headLines": 5,
    "tailLines": 3,
    "maxLines": 25,
    "filterStderr": true
  },
  "preserve": {
    "errorPatterns": ["Error:", "Exception:", "Traceback"],
    "summaryPatterns": ["^[A-Z][a-zA-Z]+(?:Error|Exception):"]
  },
  "tests": [
    {
      "name": "preserves-error-type-and-location",
      "input": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n    do_thing()\n  File \"lib/utils.py\", line 17, in helper\n    return 1 / 0\nZeroDivisionError: division by zero",
      "expected": "Traceback (most recent call last):\n  File \"app.py\", line 42, in main\n  File \"lib/utils.py\", line 17, in helper\nZeroDivisionError: division by zero",
      "command": "python app.py"
    }
  ]
}
```

### Chargement de filtres personnalisés

Placez le fichier dans un emplacement reconnu :

```
~/.omniroute/rtk/filters/my-filter.json     # User-level
<project>/.rtk/filters/my-filter.json      # Project-level
```

Les filtres sont chargés automatiquement au démarrage via `loadRtkFilters()` dans `open-sse/services/compression/engines/rtk/filterLoader.ts`. Le chargeur découvre les filtres de :

- Catalogue intégré : `open-sse/services/compression/engines/rtk/filters/`
- Annuaire des utilisateurs : `~/.omniroute/rtk/filters/`
- Répertoire du projet : `<project>/.rtk/filters/`

Pour charger des filtres par programme :

```ts
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";

// Options: customFiltersEnabled (load user/project filters, default on),
// trustProjectFilters, refresh.
const filters = loadRtkFilters({ customFiltersEnabled: true });
```

### Validation

Les filtres sont validés par rapport au schéma Zod au chargement. Un filtre avec une mauvaise structure ne parviendra pas à se charger et enregistrera une erreur :

```
RTK_FILTER_LOADER: filter "my-filter" failed validation:
  - rules.replace.0.pattern: Invalid regex
  - match.commands: must not be empty
```

Pour valider tous les filtres installés, appelez `runRtkFilterTests()` qui est exporté depuis `open-sse/services/compression/engines/rtk/verify.ts`.

### Meilleures pratiques

1. **Incluez toujours `tests[]`** — ils prouvent que votre filtre fonctionne et empêchent les régressions
2. **Utiliser `matchOutput` pour les courts-circuits** — si une seule ligne raconte l'histoire, remplacez tout le bloc
3. **Préférez `keep` à `strip`** Les règles explicites de « toujours préserver » — sont plus sûres que « toujours supprimer »
4. **Testez aux 3 niveaux d’intensité** — `minimal` ne fait qu'élargir le budget de ligne, donc un filtre qui supprime trop y est également visible ; `aggressive` devrait toujours conserver les erreurs
5. **Utilisez le champ `unless`** — garde les courts-circuits avec "ne pas déclencher si X est présent"

---

## Récupération de sortie brute et porte de vérification

Lorsque RTK compresse la sortie de manière agressive, vous pouvez** récupérer le texte original** pour le débogage, l’audit ou la relecture.

### Comment fonctionne la récupération des sorties brutes

```
Original output (10K tokens)
        │
        ▼
RTK compress (with rawOutput.enabled=true)
        │
        ├─▶ Compressed output (2K tokens)  ──▶ to LLM
        │
        └─▶ Original output (10K tokens)   ──▶ stored in DB
                                                  (linked by request_id)
```

### Activation du stockage des sorties brutes

**Par demande** (en configuration combo) :

```json
{
  "compression": {
    "engine": "rtk",
    "intensity": "aggressive",
    "rawOutput": {
      "enabled": true,
      "maxBytes": 1048576 // 1MB cap
    }
  }
}
```

**Défaut** : `rawOutput.enabled: false` (économise le stockage).

### Coût de stockage

| Par demande               | Limite de 1 Mo | Limite de 10 Mo |
| ------------------------- | -------------- | --------------- |
| Sortie compressée moyenne | ~ 5 Ko         | ~ 5 Ko          |
| Sortie brute stockée      | ~ 50-500 Ko    | ~ 500 Ko-5 Mo   |
| Avec 1000 requests/day    | 50-500MB/day   | 500MB-5GB/day   |

> **Recommandation** : Activer uniquement la sortie brute pour** sessions de débogage** ou** audit par sondage** , pas toujours allumé.

### Récupération de l'original

```ts
import { readRtkRawOutput } from "omniroute/compression/engines/rtk/rawOutput";

const raw = readRtkRawOutput(pointerId); // pointerId from compression stats
if (raw) {
  console.log("Original output:", raw);
}
```

Le `pointerId` est renvoyé dans `CompressionStats.rtkRawOutputPointers[]` après compression. Voir `open-sse/services/compression/engines/rtk/rawOutput.ts:102` pour la signature de fonction.

### La porte de vérification

Le** Vérification du filtre RTK** (`open-sse/services/compression/engines/rtk/verify.ts`) valide tous les filtres par rapport à leur `tests[]` et garantit que le comportement est correct aux 3 niveaux d'intensité.

**Appeler `runRtkFilterTests()`** pour exécuter la vérification :

```ts
import { runRtkFilterTests } from "open-sse/services/compression/engines/rtk/verify";

const result = runRtkFilterTests();
console.log(`Passed: ${result.outcomes.filter((o) => o.passed).length}`);
console.log(`Failed: ${result.outcomes.filter((o) => !o.passed).length}`);
if (!result.passed) {
  console.error("Filters failed verification");
  result.outcomes
    .filter((o) => !o.passed)
    .forEach((o) => {
      console.error(
        `  - ${o.filterId} / ${o.testName}: expected "${o.expected}", got "${o.actual}"`
      );
    });
}
```

**Ce qu'il valide** :

1. Chaque filtre se charge et réussit la validation du schéma
2. Chaque entrée `tests[]` produit le résultat attendu
3. L'intensité `minimal` élargit le budget de ligne (x1,5) mais applique toujours chaque étage de filtre
4. L'intensité `aggressive` préserve les erreurs, les échecs de test et les traces de pile
5. La sortie compressée n'est jamais plus grande que l'entrée d'origine

- Source : `open-sse/services/compression/engines/rtk/` (modules moteur plus `filters/`)

- **Avant de fusionner un changement de filtre** — s'assure toujours que les tests réussissent
- **Après la mise à niveau du moteur RTK** le schéma — a peut-être changé
- **Périodiquement en surveillance** — protège contre la dérive dans les montages de test
- **Lors de l'ajout d'une nouvelle famille tool/command** — prouve que le nouveau filtre fonctionne

---

## Voir aussi

- [COMPRESSION_GUIDE.md](./COMPRESSION_GUIDE.md) — Présentation complète du pipeline de compression
- [COMPRESSION_ENGINES.md](./COMPRESSION_ENGINES.md) Registre du moteur — et moteurs intégrés
- [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md) — Moteurs personnalisés, modules linguistiques, pipelines empilés
- Source : `open-sse/services/compression/engines/rtk/` (modules moteur plus `filters/`)
