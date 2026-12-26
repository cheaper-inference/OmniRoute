# Quality Gates Reference (Malti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Dan id-dokument huwa r-referenza awtorevoli għall-gates kollha tal-kwalità tas-CI f’OmniRoute.
Jiddeskrivi kull gate, x’jivvalida, f’liema job tas-CI jitħaddem, jekk jużax
linja bażi ratchet jew politika ta’ suċċess/falliment, u jekk jimblokkax il-build jew huwiex konsultattiv.

Għal sommarju qasir u l-politika tal-allowlist, ara t-taqsima "Quality Gates & Ratchets"
f’`AGENTS.md`. Għall-valutazzjoni kritika, il-klassifikazzjoni tal-maturità, u l-pjan
ta’ replikazzjoni indipendenti mill-għodda tal-istess sistema, ara l-
[Manwal tal-Gates tal-Kwalità](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Inventarju tal-bieb u profili ta 'eżekuzzjoni

### Dħul tal-kandidat

Il-flussi tax-xogħol CI u Quality Gates kull wieħed jarmu verdett stabbli: `Gate / CI` u `Gate / Quality`. Il-politika ta' ammissjoni verġjonata tagħhom tinnumera kull xogħol upstream kif meħtieġ jew konsultattiv. Xogħol meħtieġ applikabbli għandu jirnexxi: riżultati nieqes, ikkanċellati, maqbuż, pendenti u mhux magħrufa ma jistgħux jistabbilixxu PASS. Klassifikazzjoni valida ta' docs-only jew ta' katalogu biss tista' tagħmel korsija tal-kodiċi inapplikabbli; PR mingħajr kodiċi mbagħad għandu l-impjieg `test-doc-pinned` (kundizzjoni `pr-without-code`) minflok; abbozz PR mhux kandidat a//ettat. Tikketta `hotfix` ma tirrinunzjax evidenza.

Iż-żewġ flussi tax-xogħol ikopru PRs f'fergħat main/release, pushes to `main`, dispaċċ manwali u avvenimenti ta' grupp ta' amalgamazzjoni. Imbotta, dispaċċ u merge-group imexxu l-għażla sħiħa. Pushes għal `release/**` ma jibdewhom (2026-10-18): kull bidla diġà dam il-matriċi fuq PR tagħha u l-kombinazzjoni magħquda hija l-impjieg ta 'Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane). Il-frieket u l-gruppi jingħaqdu jużaw runners ospitati għal impjiegi li inkella jagħżlu runners li jospitaw lilhom infushom; kapaċità ospitata suffiċjenti għandha tiġi vverifikata qabel it-tnedija.

PR ordinarja tmexxi l-għażla veloċi. Il-korsiji `full-code` tal-politika tad-dħul (artifact tal-pakkett, Electron smoke, Bun SQLite, ekosistema u klijenti tal-protokoll) jimxu biss fuq abbozz tal-kju Mergify jew fuq run sħiħa: `gh workflow run ci.yml --ref <branch>`. Il-suite ta 'integrazzjoni (`test-integration`, żewġ shards) ħalla dawk il-korsiji fuq 2026-11-28 u timxi fuq kull kodiċi lest PR: filwaqt li dam biss fil-lott omni-queue, PR li kiser test ta' integrazzjoni kien aħdar waħdu u aħmar fil-lott.

Il-browser E2E (`test-e2e`, nine shards, condition `e2e-surface`) ħallihom fl-2026-11-29 għall-istess raġuni: #21442 bidlet modal tad-dashboard, qabeż E2E waħdu CI u falla spec fil-lott omni-queue. Ġirja sħiħa għadha taħdem għal kull diff b'kodiċi li mhux testijiet biss. PR lest imexxiha, u `Gate / CI` teħtieġha, meta d-diff imiss mal-wiċċ E2E ; ohra PRs skip it. Il-wiċċ huwa output wieħed tal-klassifikatur, `e2eSurface` (`touchesE2eSurface()` `scripts/quality/classify-pr-changes.mjs`), moqri kemm mill- `if` tax-xogħol kif ukoll mill-kundizzjoni tal-ammissjoni. Jaqra dak li l- PR jinbidel fuq il-ponta bażi: il-fajls tal-merge jikkommettu l-run checks out, kontra l-ewwel ġenitur tiegħu (`scripts/quality/pr-merge-files.mjs`, mgħoddi `--e2e-surface-from`). Il-bnadar l-oħra jaqraw `base.sha..head.sha`, u fuq PR wara l-bażi tagħha li diff jelenka wkoll, maqluba, x'inbidel il-bażi mill-punt tal-fergħa (#21344, 103 jikkommetti wara: 333 fajl kontra 8). Meta l-lista tal-commit tal-merge ma tistax tinqara, `e2eSurface` huwa `true`. Il-wiċċ:

- l-interface: id-dominju tal-bidla `ui` (`src/app/(dashboard)/**` u `src/shared/components/**`), il-bqija ta ' `src/app/**` mingħajr `src/app/api/**` u mingħajr ir-route handlers (il-paġni barra mid-dashboard, it-tqassim, `globals.css`, il-paġni tal-iżball) u l-kit tal-bejgħ `packages/ui-kit/**`, f'kull każ mingħajr it-testijiet u d-dokumenti tagħhom;
- l-entrati li tgħaddi minnu kull paġna: `src/proxy.ts` u `src/server/authz/**` (il-pipeline tal-authz jiddeċiedi l-aċċess għal kull paġna, il-mod għal `/login` inkluż), `next.config.*`, `postcss.config.*`, `package-lock.json` (bump of `next`, `react` jew `@playwright/test` jibdel l-app jew ir-runner tas-suite stess), `src/i18n/request.ts`, u mingħajr `src/i18n/routeNamespaces.generated.json` dokumenti tagħhom;
- il-fajls tas-suite stess: `tests/e2e/**` mingħajr il-fajls `*.test.*` hemmhekk (`ecosystem`, `protocol-clients` u `system-failover` jappartjenu għal impjiegi oħra; Playwright's `testMatch` huwa `**/*.spec.ts`, allura dak li jgħodd huma l-ispeċifikazzjonijiet u l-moduli ħdejnhom li jimportaw), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` (is-server Playwright `scripts/dev/run-next-playwright.mjs`.

Tħalla barra apposta, għalhekk PR bħal dan xorta jilħaq l-ispeċifikazzjonijiet E2E l-ewwel fil-lott omni-queue:

- `package.json` waħdu: l-iskripts tiegħu jinbidlu spiss u ma jbiddlux l-app (bump tad-dipendenza wkoll ibiddel `package-lock.json`, li jgħodd);
- `public/**`: fajls statiċi li s-server iservi kif inhuma;
- `src/i18n/messages/**`: diff ta 'katalgu biss mhuwiex kodiċi, għalhekk il-bini tax-xogħol E2E jeħtieġ ma jimxi għaliha, u l-mewġa ta' traduzzjoni tappartjeni għar-rilaxx;
- ganċijiet u ħwienet kondiviżi barra dawk il-mogħdijiet: l-ebda prefiss tal-passaġġ ma jiddelimitahom mingħajr graff tal-importazzjoni;
- kodiċi backend: `src/app/api/**` u kull Li jmiss route handler (`route.ts`, `.tsx`, `.js`, `.mjs`) x'imkien ieħor taħt `src/app/**`, bħal `src/app/a2a/route.ts` u `src/app/healthz/route.ts`. Maniġer taħt `src/app/(dashboard)/**` jibqa' fid-dominju `ui`.

PRs li nirrispettaw id-disa shards qabel `Gate / CI` peress li din il-kundizzjoni, minbarra karatteristika PRs fuq il-wicc:

- ir-rilaxx PR għal `main`, ladarba jħalli l-abbozz: il-commit tal-merge tagħha jġorr iċ-ċiklu kollu;
- is-sinkronizzazzjoni lura PRs (`main` fis- `release/vX.Y.Z` li jmiss ) li l-għaqda tagħha ġġib fajl interface jew waħda mill-entrati ta 'hawn fuq;
- ir-robot PR minn `chore/derived-refresh` meta jibdel `config/quality/e2e-timings.json`.

Kull irċevuta JSON tidentifika l- SHA iċċekkjat, il-fluss tax-xogħol u t-tentattiv. CLI jirrifjuta nuqqas ta' checkout/event SHA. It-testijiet tal-fluss tax-xogħol jorbtu s-sħubija tal-politika mal-lista `needs` tax-xogħol tal-verdett sabiex korsija ġdida jew imneħħija ma tistax tisparixxi fis-skiet. L-irċevuti jkopru l-fluss tax-xogħol tagħhom stess, mhux il-pubblikazzjoni, l-iskjerament, jew l-intern ta 'skaner konsultattiv eżistenti. L-attivazzjoni taż-żewġ ismijiet tal-kontroll fir-regoli tal-fergħat hija bidla amministrattiva separata; iż-żieda ta' dawn l-impjiegi ma tipproteġix fergħa hi stess.

### Merge kju

> **2026-11-19: il-kju ta' amalgamazzjoni Mergify huwa rtirat** (deċiżjoni tas-sid). `.mergify.yml` m'għadux jiddefinixxi kju u jirrifjuta l-kmandi Mergify li jingħaqdu jew jiktbu mill-ġdid pull request. Ir-rilaxx PRs huma magħquda bl-idejn taħt ir-regoli tar-repożitorju "Jeħtieġu gradi ħodor fuq ir-rilaxx attiv" (`Gate / CI` + `Gate / Quality`) sakemm omni-queue jaħdem fil-modalità ħaj, u permezz ta 'omni-queue wara dak ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). L-immaniġġjar tal-fluss tax-xogħol ta' Mergify abbozzi deskritti hawn taħt għadu `ci.yml` u `quality.yml`, iżda l-ebda abbozz ta' Mergify ma jinfetaħ aktar.

It-tikketta `queue` tibgħat PR lill-kju Mergify (`.mergify.yml`). Mergify tiftaħ abbozz PR fuq fergħa `mergify/merge-queue/`, CI imexxi l-għażla sħiħa hemmhekk, u l- PR oriġinali jingħaqad meta jgħaddu `Gate / CI`, `Gate / Quality` u `Merge integrity (changelog + generated skills)`.

Wara dequeue, push mhux dejjem jerġa' jpoġġi l- PR. Ikkummenta `@mergifyio queue` fuqha.

### PR title/body edits u retargets

`ci.yml`, `quality.yml` u `api-route-typecheck.yml` jisimgħu l-avveniment `edited` `pull_request`, li GitHub jibgħat għal żewġ affarijiet differenti:

- **Bidla bażi** (retarget, bħal f'kull rilaxx-iffriżar). L-avveniment iġorr `changes.base`. Il-ġirja tuża l-grupp tal-konkorrenza kondiviża, u għalhekk tikkanċella l-ġirja skaduta fuq il-bażi l-antika. Bħal `synchronize`, jittestja l-għaqda tat-test ta ' GitHub ta' l- PR, iżda retarget mhux dejjem jerġa 'jibni dik l-għaqda: f'rilaxx-iffriżar GitHub jżomm wieħed iżgħar minn 12-il siegħa, u l-ġirja tittestja l-bażi l-antika mill-ġdid. `scripts/release/rehome-open-prs.mjs` jistenna għal dawk it-12-il siegħa, u `--recheck` tiegħu jelenka l- PRs li l-aħħar CI tiegħu dam fuq il-bażi l-antika. Ir-regola hi fi `scripts/release/lib/test-merge.mjs`.
- **Titlu jew editjar tal-korp** (`changes.title` jew `changes.body`, no `changes.base`). Il-bots jagħmlu bosta għal kull talba tal-ġibda: Mergify jikteb is-sommarju tal-kju tiegħu fl-abbozzi tiegħu, CodeRabbit is-sommarju tiegħu, l-app Blacksmith fil-footer tagħha. Tali ġirja tieħu l-grupp ta 'konkorrenza tagħha stess (`-metadata-edit-<run_id>`), għalhekk ma tistax tikkanċella l-ġirja reali fuq l-istess ras, u kull xogħol jinqabeż, `Merge integrity` inkluż. Il-ġirja tikkonkludi `skipped`.

Avveniment `edited` li jsemmi la tibdil imexxi kollox.

Xogħol maqbeż huwa msemmi bl-espressjoni `name:` mhux evalwata tiegħu, għalhekk kull xogħol li l-kontroll tiegħu konsumatur jaqra b'isem (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) għandu isem ta' espressjoni. Ix-xogħol maqbeż ta' ġirja ta' editjar imbagħad qatt ma jieħu l-isem meħtieġ, u l-kontroll tal-ġirja reali jibqa' l-aktar ġdid ta' dak l-isem għar-regoli tal-fergħa, Mergify u omni-queue. Kontroll maqbuż bl-isem meħtieġ kien jinqara bħala mgħoddi lir-regoli tal-fergħa u bħala naqas minn Mergify, li neħħiet #18961 fuq wieħed (2026-11-04). omni-queue ma jħallix ġirja li konkluża `skipped` tieħu post il-ġirjiet reali fuq dik ir-ras ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ). Il-kuntratt huwa ippinjat minn `tests/unit/ci-mergify-candidate.test.mjs` u `tests/unit/merge-queue/workflows.test.mjs`.

### Evidenza miżmuma fir-reducer ta 'aċċettazzjoni

`scripts/quality/validate-release-acceptance.mjs` tnaqqas pjan fornut u l-manifesti taghha; ma jistabbilixxix li l-pjan ikopri l-pipeline tar-rilaxx sħiħ. Ir-rapporti tagħha jistabbilixxu b'mod espliċitu `releaseAcceptance: false`, anki meta dak il-pjan huwa `VERIFIED`. Il-fluss tax-xogħol `release-acceptance.yml` għadu juża shadow fixtures, mhux irċevuti ta 'bini reali, pakkett, boot jew promozzjoni.

Iż CLI teħtieġ `--evidence-root` tivverifika l-evidenza miżmuma. Il-fajls jiġu solvuti bħala `<evidence-root>/<artifact_id>/<member>` u bil-haxx bħala SHA-256. Rekord PASS mingħajr evidenza, fajl nieqes jew mibdul, passaġġ mhux sikur jew symlink jipprevjeni l-verifika. Fajls neqsin mhumiex ekwivalenti għal zkuk ta' suċċess vojta. Il-kontrolli SHA/run/attempt eżistenti jibqgħu indipendenti: bytes li jaqblu ma jistgħux isalvaw irċevuta skaduta. L-integrità tal-fajl mhijiex prova tal-awtentiċità tal-eżekuzzjoni jew il-promozzjoni tal-artifact.

### Inventarju ta 'skannjar statiku

L-inventarju verżjoni npm-alias u s-sħubija static-scan jgħixu `config/quality/gate-manifest.json`. Mexxi `npm run check:gate-manifest` biex tivvalida l-ismijiet tal-iskript u l-kmandi eżatti kontra `package.json`; iż-żidiet, it-tneħħija u d-drift tal-kmand ifallu kemm il-ganċ lokali kif ukoll l-impjiegi tal-klassifikazzjoni tal-bidla CI. Psewdonimu mhuwiex xogħol ta' fluss tax-xogħol, istanza ta' matriċi jew każ ta' test: dawn l-għadd m'għandhomx jiġu ppreżentati bħala interkambjabbli.

Uża `npm run quality:scan -- --list` jew `npm run quality:scan:fast -- --list` biex tispezzjona l-psewdonimi magħżula mingħajr ma tesegwihom. Ir-runner jinvoka l-punt tad-dħul npm, għalhekk ir-runtime tiegħu (inkluż Bun fejn ikkonfigurat) jiġi ppreservat. Il-manifest jirreġistra psewdonimi barra dawk il-profili kif invokati separatament, u l-kmandi tal-manutenzjoni huma pprojbiti fil-profili tal-iskanjar li jinqraw biss.

Dawn il-profili jkopru l-iskan statiku biss. Ma jiċċertifikawx it-testijiet tal-prodott, il-kopertura, l-ippakkjar, il-kontrolli esterni jew l-aċċettazzjoni tar-rilaxx sħiħ tal-kandidat. Id-dħul tal-fluss tax-xogħol juża `config/quality/admission-policy.json` u `scripts/quality/admission-verdict.mjs` konnessi. Il-profili tal-osservatur tar-rilaxx jibqgħu separati; jispezzjonaw il-kontrolli u l-irċevuti applikabbli tagħhom b'mod indipendenti. Il-kmandi statiċi sħaħ tal-osservatur huma ddikjarati `config/quality/release-green-static-profile.json`, inklużi `audit:deps`, l-għażla tat-test tal-mutazzjoni u l-kontrolli tat-traduzzjoni. Il-loader jivvalida kmandi npm kontra dikjarazzjonijiet package.json u CI/Quality immudellati; tirrifjuta drift minflok tesegwixxi shell tokens bħala argumenti. L-output SKIP/INCOMPLETE tal-iskaner meħtieġ ma jistax jistabbilixxi PASS. Il-profil jirreġistra l-esklużjonijiet esterni tiegħu u ma jissostitwixxix il-kopertura ospitata, il-matriċi tat-test, il-pakkett jew l-evidenza tal-iskjerament. L-inventarju tal-proża hawn taħt huwa referenza, mhux prova li gate fil-fatt dam.

Skripts jgħixu taħt `scripts/check/` (policy gates) u `scripts/quality/` (ratchet engine). Is-sors CI tal-verità huwa `.github/workflows/ci.yml`.

### Eħles PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` tikkumplimenta CI fuq main/release PRs, timbotta għal `main`, tibgħat u tgħaqqad gruppi. PRs juża kontrolli veloċi ffiltrati mill-mogħdija. Il-bini duplikat b'diżabbiltà permanenti tneħħa; il-kontrolli build/package/boot reali jibqgħu CI. L-unità suite u vitest jimxu biss CI (`Unit Tests (N/16)` u `Vitest`).

| Job                                              | Ambitu                                                                                                                                     | Imblukkar            |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API docs refs u docs-all                                                                                                    | Iva                  |
| `Fast Quality Gates`                             | Code PRs; l-istatiku jiċċekkja l-ebda xogħol ci.yml runs, ratchets ta 'kodiċi ġdid, ratchet TS7, testijiet ta' aħwa minsija (konsultattiv) | Iva                  |
| `Impacted unit tests (TIA shadow)`               | Code PRs; l-unità tittestja l-impatti tal-bidla, bħala evidenza għal #8084 (barra `Gate / Quality`)                                        | Nru                  |
| `Merge integrity (changelog + generated skills)` | Non-draft PRs; changelog u s-sinkronizzazzjoni tal-ħiliet ġġenerati                                                                        | Iva, inklużi frieket |

#### Rapport tat-testijiet tal-aħwa minsija

`npm run check:forgotten-sibling-tests` jaħdem bħala pass konsultattiv ta' `Fast Quality Gates` u juża mill-ġdid is-solvent tal-importazzjoni wara l-mappa tal-impatt tat-test. Għal kull modulu ta 'produzzjoni mibdul, jirrapporta ktajjen `changed module/symbol -> static consumer -> candidate sibling test` deterministiċi meta t-test tal-kandidat ikun assenti mid-diff tat-talba tal-ġibda. Is-sommarju tal-Markdown u r-riżultat JSON jinżammu bħala l-artifact tal-fluss tax-xogħol `forgotten-sibling-tests` għall-kalibrazzjoni qabel kwalunkwe rollout li jimblokka.

L-esportazzjonijiet mill-ġdid tal-barmil u l-importazzjonijiet dinamiċi huma dijanjostiċi tar-riżoluzzjoni biss; huma qatt ma joħolqu sejba imblukkata. Eccezzjonijiet riveduti live in `config/quality/forgotten-sibling-allowlist.json`. Kull entrata trid issemmi t-test tal-konsumatur u l-kandidat, tagħti raġunament speċifiku, u torbot kwistjoni GitHub jew pull request. Entrati b'forma ħażina ma jingħalqu. Eċċezzjonijiet ma jistgħux inaqqsu test ta' kandidat imħassra jew diff li jżid `.skip`/`.todo`; asserzjoni tiddgħajjef u maskra oħra jibqgħu proprjetà tal-bieb `check:test-masking` li jimblokka b'mod indipendenti.

### Job: `lint`

Runs għal bidliet fil-kodiċi PRs ammessi għal `main` jew `release/**`. Blokki jingħaqdu mal-falliment.

| Script (`npm run ...`)            | Jivvalida                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Imblukkar                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `check:node-runtime`              | Node.js verżjoni hija fil-medda appoġġjata                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Iva                                          |
| `check:cycles`                    | Importazzjonijiet ċirkolari madwar `src/` + `open-sse/` kollha (ibbażati fuq AST, tsconfig `paths` solvuti). Bare exits 1 kull meta jeżisti xi ċiklu (fail-closed peress #15281) u telenka l- SCCs. `check:cycles:ratchet` (dak li jmexxi CI ) jimblokka meta l-għadd jaqbeż il-limitu `metrics.cycles` `quality-baseline.json` — bħalissa 14, `direction: down`, għalhekk jista' jaqa' biss (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Iva (ratchet)                                |
| `check:boundary`                  | `open-sse → src` coupling: importazzjonijiet uniċi minn fajl għal fajl mill-magna fl-app (`scripts/quality/measure-boundary.mjs`; il-lista tat-tarf hija l-backlog tar-rimedju v4 core/module-split ). Bare = advisory report (l-istess bħal `quality:boundary`). `check:boundary:ratchet` (what CI runs, also in the `quality.yml` fast-gates ratchet loop) blokki meta l-għadd jaqbeż il-limitu `metrics.boundaryOpenSseToSrc` `quality-baseline.json` — miżrugħa fil-kejl 771, `direction: down`; `--update` inaqqasha biss; relattiv bażi fuq PRs (`--base-ref`, ara hawn taħt)                                                                                                                                                                                                                                                                                                                                                                                 | Iva (ratchet)                                |
| `check:route-validation:t06`      | skemi Zod preżenti fuq ir-rotot kollha (politika tal-Livell 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Iva                                          |
| `check:any-budget:t11`            | għadd ta `@ts-expect-error // any` ma jaqbiżx il-baġit (Livell 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Iva                                          |
| `check:provider-consistency`      | Kull fornitur `providers.ts` għandu entrata li taqbel `providerRegistry.ts` (u viċeversa, fil-lista ta' permessi)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Iva                                          |
| `check:model-lifecycle`           | It-tliet tabelli tar-rotot miżmuma bl-idejn jibqgħu konsistenti mal-istampa taċ-ċiklu tal-ħajja checked-in (#11503): `FITNESS_TABLE` (`taskFitness.ts`) punteġġi l-ebda id irtirat li `REGISTRY` jista 'jrotta; kull mira `BUILT_IN_ALIASES` hija preżenti `REGISTRY` u assenti mill-istampa tal-id irtirat; kull id irtirat li jkun ghadu `REGISTRY` jintbaghat jew imniżżel `allowedRetiredInCatalog`; u l-ebda sors jew mira `DEFAULT_DEGRADATION_MAP` ma jidher irtirat f'dik l-istampa. Dan ma jipprovax li mudell huwa attwalment moqdi minn live upstream. Offline — iqabbel ma' `config/quality/model-lifecycle.json`, aggornat bl-idejn `npm run quality:refresh-model-lifecycle` (netwerk; mhux bil-fili CI). `allowedRetiredInCatalog` huwa ratchet burn-down: żid dħul biss bi kwistjoni ta 'traċċar.                                                                                                                                                   | Iva                                          |
| `check:fetch-targets`             | Kull `fetch("/api/...")` `src/` min-naħa tal-klijent jirrisolvi għal `route.ts` reali                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Iva                                          |
| `check:deps`                      | Kollha `npm install` -able deps madwar kull `package.json` fir-repo huma `dependency-allowlist.json`; pakketti ġodda unpinned jew slopsquatted mmarkati                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Iva                                          |
| `audit:deps`                      | verifika npm tal-ħames lockfiles indipendenti kollha (root, Electron, plugins OpenCode v1/v2 u fornitur). Konsulenzi għoljin u kritiċi jimblukkaw talba ta 'ġibda li tbiddel `package.json` jew `package-lock.json` ta' dawk l-għeruq, u kull ġirja mhux PR (ir-Rilaxx-Aħdar ta 'kull filgħaxija jiftaħ bażi-aħmar); talbiet oħra tal-ġibda jiksbu twissija. Eċċezzjonijiet riveduti u li jiskadu `config/quality/dependency-audit-exceptions.json` (kondiviżi ma' `check:vuln-ratchet`) jistgħu jkopru pariri elenkati u mhux kritiċi ta' pakkett dev-only; ara "Eċċezzjonijiet konsultattivi tad-Dipendenza" hawn taħt. Verifiki nieqsa jew falluti huma INCOMPLETE u blokk. Il-hashes u r-rapporti tal-lock għal kull ambitu jinżammu.                                                                                                                                                                                                                           | Iva                                          |
| `check:lockfile`                  | Integrità ta' kull `package-lock.json` tracked (root, Electron u l-pakketti OpenCode ) — https reġistru, integrità hashes, indirizzi li jaqblu mal-isem tal-pakkett, l-ebda host overrides                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Iva                                          |
| `check:licenses`                  | lista ta' permessi ta' liċenzja SPDX għal dipendenzi tal-produzzjoni                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Iva                                          |
| `check:tracked-artifacts`         | L-ebda artifacts tal-bini / symlinks `node_modules` impenjati (jiġi wkoll f'husky pre-commit; pre-push huwa intenzjonalment ħafif — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Iva                                          |
| `check:ai-attribution`            | L-ebda karru AI/bot `Co-Authored-By` jew footer tal-ġenerazzjoni tal-AI PR ma jikkommetti, titolu jew korp — Hard Rule #16 (fil-loop `quality.yml` fast-gates għal PR→ `release/**` — jaqra l-loadload tal-avveniment, no-op off PRs — → pass PR-only `main` PR in `ci.yml` ; ukoll il-husky `commit-msg` ko-awturi #14436;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:vitest-exclusions`         | Kull esklużjoni Vitest issemmi kwistjoni ta' traċċar u tidher `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Iva                                          |
| `check:file-size`                 | Fajls tas-sors (`.ts`/`.tsx` `src/`, `open-sse/`, `electron/`, `bin/`) jibqgħu fi ħdan `cap` u test files (`*.test.ts(x)`) fi ħdan `testCap`; fajls iffriżati `file-size-baseline.json` (`frozen` / `testFrozen`) m'għandhomx jikbru wara d-daqs irreġistrat tagħhom                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Iva                                          |
| `check:error-helper`              | Risposti għall-iżbalji executors/handlers jużaw `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Iva                                          |
| `check:migration-numbering`       | Ismijiet tal-fajls tal-migrazzjoni: is-serje l-antika `001`–`241` hija ffriżata u fajls ġodda huma `YYYYMMDDHHMMSS_<description>.sql`. Kontra l-bażi PR tirrifjuta migrazzjoni mneħħija, waħda imsemmija mill-ġdid mingħajr dħul ta 'kompatibilità, u waħda mhux ta' ordni jew editjata li l-iskema finali tagħha ma tibdel. Jiġi wkoll fil-husky pre-commit hook meta l-commit jagħmel fajl taħt `src/lib/db/migrations/` (ismijiet, duplikati u s-serje ffriżata biss; il-paragun mal-bażi jibqa' CI — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:public-creds`              | L-ebda ċwievet litterali OAuth `client_id`/`client_secret` jew Firebase Web barra `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Iva                                          |
| `check:db-rules`                  | Ebda SQL mhux maħdum barra `src/lib/db/` moduli; l-ebda barmil-importazzjonijiet minn `localDb.ts` (Regoli iebsa #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Iva                                          |
| `check:known-symbols`             | L-eżekuturi tal-fornitur, l-istrateġiji tar-routing, u t-tradutturi rreġistrati fit-tabelli tad-dispaċċ tagħhom jaqblu mal-fajls fuq id-diska — ebda simboli orfni jew mhux iddikjarati                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Iva                                          |
| `check:route-guard-membership`    | Kull rotta li tbid proċess tifel hija kklassifikata minn `isLocalOnlyPath()` (Regoli Ibsin #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Iva                                          |
| `check:test-discovery`            | Kull fajl `*.test.ts` / `*.spec.ts` fir-repo jinġabar minn mill-inqas test runner wieħed (ratchet: lista orfni `test-discovery-baseline.json` tista' tiċkien biss)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Iva                                          |
| `check:test-tla-order`            | L-ebda fajl `node:test` taħt `tests/unit` ma jirreġistra test, jolqot `await` tal-ogħla livell, imbagħad jirreġistra aktar (#18045; ratchet: `test-tla-order-allowlist.json` jista 'jiċkien biss)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Iva                                          |
| `check:agent-skills-sync`         | L-artifatti tal-ħiliet tal-aġent iġġenerati jaqblu mal-katalogu tas-sors tagħhom (l-ebda drift). Il-mod tar-rilaxx jiċċekkja kull ħila; karatteristika PR (mod `pr` ) tiċċekkja biss il-ħiliet li t-test iġġenerat tagħhom teditja — ara [Fajls ġenerati u linji bażi derivati](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:provider-asset-provenance` | Provider logos/assets iġorr reġistrazzjoni ta’ provenjenza reġistrata                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `lint:json`                       | JSON config files parse u jissodisfaw ir-regoli lint repo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `typecheck:core`                  | TypeScript kumpilazzjoni mingħajr żbalji (twissijiet konsultattivi biss)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Iva                                          |
| `typecheck:noimplicit:core`       | Strict `noImplicitAny` — li jhares 'il quddiem; ħafna siti ta' sejħiet pre-eżistenti għadhom jeħtieġu annotazzjonijiet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **Konsultattiv** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` skoped to `src/app/(dashboard)/**` (#7033) — `typecheck:core`'s 27-file allowlist ikkurat ma tinkludi ebda dashboard TSX, u `next build` qatt ma tiċċekkjaha lanqas (`next.config.mjs` settijiet `ignoreBuildErrors: true`), sabiex ir-rigressjonijiet ta' identifikatur orfni hemmhekk (#6625/#6909) kienu inviżibbli għal CI. Diffs kontra linja bażi ta' għadd iffriżat per-file/per-TS-code (`config/quality/dashboard-typecheck-baseline.json`, l-istess mudell ta' infurzar mhux użat bħal `check:known-symbols`) — biss NEW żbalji lil hinn mill-għadd tal-linja bażi jonqsu l-bieb; ratchet isfel ma `--update` meta żball pre-eżistenti huwa ffissat.                                                                                                                                                                                                                                                                                                | Iva                                          |
| `check:build-typecheck`           | Iċċekkja tat-tip tal-produzzjoni ta 'app kollu fuq `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), il-lista ta' permessi ta' 27 fajl tal-wiċċ `typecheck:core` u l-bieb tad-dashboard ma jkoprux. Diffs kontra `config/quality/build-typecheck-baseline.json`; għadd ġdid jew mgħolli għal kull (fajl, kodiċi) jonqos, għadd aktar baxx jitloblek ratchet. `--update` jirrifjuta waqt li l-ġirja jkun fiha par ġdid jew imqajjem sakemm `--force-regressions` ma jgħaddix, u jirrifjuta fajl imsikkta ġdid sakemm ma jgħaddix `--force-nocheck`, għalhekk it-twessigħ tal-linja bażi biex isir aħdar u l-għoti ta 'silenzju permanenti huma żewġ atti deliberati separati. A bare `--force` huwa miċħud. Skennja wkoll l-ambitu tal-bini għal `@ts-nocheck` kontra `config/quality/ts-nocheck-baseline.json`, minħabba li fajl li jużah ma jirrapporta l-ebda dijanjostika u inkella jkun inviżibbli għal kull gate. | Iva                                          |

#### Żewġ programmi typecheck iwieġbu b'mod differenti

`typecheck:core` u `check:build-typecheck` jikkompilaw programmi differenti taħt għażliet differenti, u l-istess fajl jista 'jkun nadif f'wieħed u mimli żbalji fl-ieħor.

`tsconfig.build.json` jistabbilixxi `"strict": false`, għalhekk `noImplicitAny` huwa mitfi. Il-konfigurazzjoni tal-qalba tiġbor lista permessa ta' 27 fajl b'għażliet aktar stretti u ssegwi l-graff ta' importazzjoni ta' kull entrata, għalhekk fajls li qatt ma jidhru fil-programm tal-bini jkunu għadhom iċċekkjati hemmhekk.

Il-konsegwenza hija importanti meta tiġġudika jekk fajl huwiex ittajpjat:** zero diagnostics taht `check:build-typecheck` ma jfissirx zero** . It-tqaxxir ta `@ts-nocheck` minn 26 fajl wera 23 minnhom nodfa fil-programm tal-bini; sittax minn dawk ħarġu madwar 120 impliċita-kwalunkwe żball f'dik stretta. Iċċekkja t-tnejn qabel issejjaħ fajl nadif.

### Job: `quality-gate`

Tiġri wara `lint` (taqra r-rapport ESLint tal-lint job), b'mod parallel mal-unità shards u `test-coverage`: ma tistenniex kopertura. Blokki jingħaqdu mal-falliment.

| Iskript                      | Jivvalida                                                                                                                                                                       | Imblukkar                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `quality:collect`            | Jarmi `quality-metrics.json` (ESLint warning/error jgħodd mir-rapport tal-lint job, OpenAPI u i18n UI coverage; ebda rapport ta' kopertura f'dan ix-xogħol)                     | Iva (upstream tar-ratchet) |
| `quality:ratchet`            | Kull metrika `quality-baseline.json` ħlief `coverage.*` ma naqsitx lura (`--allow-missing --except coverage.`; ESLint twissijiet ≤ linja bażi)                                  | Iva                        |
| `check:duplication`          | Id-duplikazzjoni tal-kodiċi (jscpd@4) ma taqbiżx il-linja bażi `quality-baseline.json`                                                                                          | Iva                        |
| `check:complexity`           | Il-kumplessità ċiklomatika fil-livell tal-fajl ma taqbiżx il-limitu (qalba ESLint `complexity` + `max-lines-per-function`)                                                      | Iva                        |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — separat ESLint pass; CI runs kemm magħquda bħala l-pass `check:complexity-ratchets` wieħed                             | Iva                        |
| `check:dead-code`            | Esportazzjonijiet / fajls mhux użati ratchet (knip) ma jirrigressux vs linja bażi                                                                                               | Iva                        |
| `check:compression-budget`   | Baġit ta 'referenza ta' kompressjoni — għal kull magna token-saving floors m'għandhomx imorru lura                                                                              | Iva                        |
| `check:type-coverage`        | ratchet ittajpjat fil-mija (`type-coverage`) ma jmurx lura; fil-biċċa l-kbira tassumi `typecheck:noimplicit:core`                                                               | Iva                        |
| `check:codeql-ratchet`       | L-għadd ta' twissija CodeQL miftuħa ma jmurx lura (jaqra permezz ta `gh api`; graceful-skip mingħajr token) — refresh cadence u manwali trigger: ara "CodeQL ratchet" hawn taħt | Iva                        |
| `check:type-scale-ratchet`   | Skala tat-tip ta' kit: daqsijiet taħt it-12 px u `font-bold` `src/` jinżlu biss (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ukoll fil-pre-commit hook                      | Iva                        |

#### Ir-ratchet tal-kopertura jimxi fi `test-coverage`

Il-metriċi ta `coverage.*` ta' `quality-baseline.json` mhumiex iġġudikati `quality-gate`. Ix-xogħol `test-coverage` ("Kopertura") jiġġudikahom huwa stess, eżatt wara l-pass li jibni r-rapport magħqud (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` iżomm il-metriċi li isimhom jibda bil-prefiss, `--except <prefix>` iżomm kull metrika oħra (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.` il-kollettur jaqra s-sommarju tal-kopertura u xejn aktar: l-ebda ESLint walk u l-ebda artifact lint, allura `test-coverage` ma jiddependix fuq `lint`.
- Il-ġirja `test-coverage` hija stretta: m'għandha l-ebda `--allow-missing`, għalhekk metrika `coverage.*` tal-linja bażi li r-rapport ma jġorrx ifalli x-xogħol. Filtru li ma jagħżel l-ebda metrika bażi (typo fil-prefiss) joħroġ minn 2 minflok ma jgħaddi b'metriċi żero.
- Kull metrika tal-linja bażi hija ġġudikata eżattament minn wieħed miż-żewġ impjiegi; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` jaqra l-linja bażi u `ci.yml` u jfalli meta ż-żewġ slices jikkoinċidu jew iħallu metrika barra.

Għaliex il-qasma: `quality-gate` kienet tistenna għal `test-coverage` biss biex jaqra s-sommarju tal-kopertura, li poġġa x-xogħol kollu fit-tmiem tal-mogħdija kritika CI, u `--allow-missing` tiegħu bidlet rapport ta 'kopertura assenti f'ratchet ta' kopertura skipped. Il-ratchets deterministiċi issa jmexxu dak kollu li jiġri mill-frak tal-unità jew għax-xogħol tal-kopertura. Rigressjoni tal-kopertura tfalli l-biċċa xogħol `test-coverage` (iċċekkja "Kopertura"), m'għadhiex "Ratchet ta 'Kwalità".

#### Kopertura tal-unità: magħquda għal kull shard

Kull `test-unit` jintewa l-kopertura V8 mhux maħduma tiegħu stess, u `test-coverage` jintewa s-16-il riżultat fir-rapport li jiddeċiedi. F'kull avveniment (talba ta' ġibda, spinta, kandidat omni-queue, `merge_group`, dispaċċ):

- kull shard imexxi s-suite b'kopertura V8 mhux ipproċessata, tissiġillaha (`prepare-v8-coverage.mjs pack`), jintewa l-artifact issiġillat f'aggregat parzjali wieħed (`prepare-v8-coverage.mjs merge-shard`, bl-ammissjoni, il-verifika u t-tinja `prepare` juża) u jtellah bħala `coverage-partial-<attempt>-<shard>`. Il-parzjali jġorr il-manifest mhux maħdum issiġillat li kien mitwi minnu (`pack-manifest.json`, byte għal byte). A shard aħdar uploads xejn aktar; shard aħmar għadu jtella' l-fajls mhux maħduma tiegħu bħala `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` jagħżel il-produttur ta 'kull shard `select-v8-coverage.mjs <receipt> 16 partial` (l-aħħar tentattiv tal-shard, b'suċċess, bil-passi tal-ippakkjar tiegħu, jingħaqdu u ttella' magħmul: ir-regola li l-artifacts mhux maħduma segwiti, taħt il-politika tal-irċevuta tagħha stess `v8-shard-partial-provenance-v1`), iniżżel dawk is-16-il parzjali bl-artifact id, titwihom (`prepare-v8-coverage.mjs combine`) u tirrendi l-kopertura r-rapport ta' hawn fuq.

Jfalli magħluq. `combine` jwaqqaf ix-xogħol qabel ma jmur c8 meta parzjali jkun nieqes, ikun ta' tentattiv ieħor, run jew kandidat, ġie mibdul (ippakkjat jew hash mhux ipproċessat), huwa artifact mhux ipproċessat taħt isem parzjali, mhuwiex wieħed li l-irċevuta għażlet, ġie magħqud taħt għerq ta' checkout ieħor mill-oħrajn, jew jiddikjara inputs mhux ipproċessati, bytes jew sorsi kandidati għajr is-sorsi kandidati. `prepare` u `merge-shard` jirrifjutaw parzjali taħt l-isem ta 'artifact mhux maħdum, u kull shard mistenni għandu jġib kopertura strumentata. Il-kontroll kontra l-manifest issiġillat huwa dikjarattiv: jipprova li l-parzjali u l-manifest li jġorr jaqblu, mhux li l-parzjali kien mitwi minn dawk il-fajls mhux maħduma, għalhekk parzjali falsifikati u ssiġillati mill-ġdid b'manifest li jaqbel jgħaddi, bħala artifact mhux maħdum falsifikat għadda qabel. `tests/unit/build/v8-shard-partials.test.mjs` u `tests/unit/build/v8-partial-selection.test.mjs` pin ir-rifjuti; `tests/unit/build/ci-coverage-per-shard.test.mjs` pins il-fluss tax-xogħol u jmexxi l-passi tiegħu tarf sa tarf.

Imkejla fuq il-ġirjiet reali (46251359087 u 46277472990): parzjali jiżen 25–29 MB fejn l-artifact mhux ipproċessat tal-shard kien jiżen 2.6–2.8 GB. Shard idum 40–70 s itwal: `merge-shard` jieħu 55–90 s u l-upload mhux maħdum li jieħu post ħa 15–26 s. L-aktar shard bil-mod imkejjel bl-għaqda ġewwa ħa 27.8 minuti, madwar 7 taħt il-limitu `test-unit` ta '35 (fuq kull avveniment). Il-pass tal-għaqda għandu żewġ limiti, għalhekk amalgamazzjoni mdendla tfalli l-pass u l-shard għadu jżomm il-fajls mhux maħduma tiegħu: il-kmand jimxi taħt `timeout --kill-after=30s 300` ġewwa l-qoxra tax-xogħol, u `timeout-minutes` ta '6 minuti tal-pass jibqa' bħala backstop tal-aġent tar-runner. Il-limitu tal-aġent waħdu ma sparax meta shard 3 tal-kandidat b156 imdendel (job 142010779551, ikkanċellat fil-limitu tax-xogħol 30 minuta wara). Il-borġ tiegħu huwa 2048 MB għal kull iżolat V8: il-ħajt prinċipali u sa 4 ħjut ta 'verifika jibqgħu ġewwa s-16 GB tar-runner , fejn 8192 MB kull wieħed ippermetta 40 GB. Iż-żmien jasal lura `test-coverage`: m'għadux tniżżel l-artifacts mhux maħduma (126–259 s; 211 MB ta' parzjali minflok 21.8 GB), m'għadhiex teħles id-disk tar-runner l-ewwel (52–147 s; runner ospitat kellu 87 GB b'xejn qabel dak il-pass, li sar ir-rapport Mergez), u m'għadux iġorr + + gate jieħdu 711–764 s; `combine` ħadu 26–29 s.

**Bidla waħda fin-numri.** It-tinja għal kull shard taqbel mat-tinja sħiħa ta 'kull input mhux ipproċessat fuq l-għadd ta' eżekuzzjoni f'kull offset ta 'kull funzjoni (87,079 funzjoni meta mqabbla ma' dik il-ġirja, l-ebda waħda b'għadd differenti), u l-bqija dikjarazzjonijiet, linji u funzjonijiet, li kienu identiċi. Ma jaqbilx dwar kif il-firxiet maġenb huma mnaqqsa: il-librerija tal-għaqda tingħaqad ma 'firxiet maġenb xulxin ta' għadd ugwali f'kull pass, għalhekk it-tbejjit jiddependi fuq l-ordni li fiha jiltaqgħu l-kampjuni, u c8 jgħodd fergħa waħda għal kull firxa. F'dik il-ġirja t-tinja għal kull shard għadd 1,360 fergħa aktar koperti u 1,359 fergħa aktar b'kollox: 84.86% saru 84.93% (+ 0.07 punt). Hija bidla ta 'darba tal-metodu, mhux storbju: l-ordni mill-ġdid tal-istess inputs tat-tinja sħiħa mċaqlaq l-għadd tal-fergħat tiegħu b'mhux aktar minn 5 f'10,838 fuq kampjun ta' 159 fajl mhux maħdum. Ir-ratchet tal-kopertura ma jiċċaqlaqx minħabba dan: `coverage.branches` (linja bażi 65.08, direzzjoni 'l fuq) jonqos biss fuq qatra, u `--require-tighten` huwa konsultattiv filwaqt li `_policy.requireTighten` huwa `false` (il-fażi tal-veloċità). Il-linja bażi hija mkejla mill-ġdid bir-rilaxx, qatt b'din il-bidla.

**Kif ġie deċiż il-bidla.** Sakemm il-bidla l-għaqda għal kull shard dam fid-dell fuq talbiet ta 'ġibda, ħdejn it-tinja sħiħa, u `scripts/ci/compare-v8-coverage-shadow.mjs` qabbel it-tnejn (artifact `coverage-shadow-compare`, miżmuma 14-il jum). `acceptable` tiegħu kien jeħtieġ ukoll li t-totali tal-fergħa jibqgħu fi ħdan l-istorbju tal-ordni mkejjel (0.05% tar-referenza), li d-differenza tal-bejta t'hawn fuq taqbeż bil-kostruzzjoni, għalhekk il-kriterju tal-iswiċċ huwa `equivalent`: l-istess inputs, skripts, funzjonijiet u mapep tas-sors, l-istess għadd f'kull offset, u dikjarazzjonijiet, linji u funzjonijiet identiċi. It-tinja sħiħa (`prepare`, li `select-v8-coverage.mjs` għadu jservi meta l-ebda tip ma jkun imsemmi) u l-paragun jibqgħu għall-użu lokali: itwi l-istess artifacts mhux maħduma ssiġillati fiż-żewġ modi u jqabblu.

**Limitu magħruf.** Parzjali ma jġorr l-ebda evidenza ta' trasformazzjoni, għalhekk `combine` ma tistax tipproġetta tqassim ta' shard wieħed ta' sors fuq ieħor: jirrifjuta parzjali magħquda taħt għeruq ta' checkout differenti bil-quddiem (`partial-checkout-roots-differ`). Ir-runners ospitati jiċċekkjaw taħt mogħdija waħda, għalhekk shards hemm qatt ma jvarjaw. Il-varjabbli tar-repożitorju li tibgħat il-frak tat-test ta 'talba ta' ġibda lejn is-slots ospitati waħedhom (mitfija minn 2026-10-28) tmexxihom taħt mogħdijiet differenti: mixgħula, ix-xogħol Kopertura ta 'kull talba ta' ġibda bħal din jonqos b'dik ir-rifjut sakemm il-parzjali jġorru dik l-evidenza (`docs/ops/RUNNER_BOX.md`).

Każ wieħed huwa magħruf li jbiddel l-għadd tal-eżekuzzjoni: kampjun fil-livell tal-funzjoni (l-ebda dettall tal-blokk) li jġorr għadd. V8 jirrapporta funzjonijiet mingħajr dettall tal-blokk biss meta qatt ma damu, u ħadd b'għadd ma deher f'171 elf kampjun ta 'funzjoni reali; l-għaqda inkrementali żżomm l-għadd tal-ewwel żewġ kampjuni bħal dawn, għalhekk ir-riżultat ikun jiddependi fuq liema kampjuni jiltaqgħu l-ewwel.

### Job: `quality-extended`

Xogħol imħallat, mingħajr `continue-on-error` fil-livell tax-xogħol : pass li jgħaddi `--ratchet` jonqos l-impjieg fuq rigressjoni mkejla vs `quality-baseline.json`. `check:circular-deps` u l-pass tal-installazzjoni tal-iskaner biss huma konsultattivi ( `continue-on-error: true` fil-livell tal-pass ). L-iskaners esterni jinstallaw permezz ta `gh release download`; `check:secrets` self-skips (ħruġ 0) meta gitleaks ikun assenti, filwaqt li `check:vuln-ratchet`, `check:workflows` u `check:openapi-breaking` ifallu magħluqa meta l-kejl tagħhom ikun nieqes.

| Iskript                  | Jivvalida                                                                                                                                                                                                | Imblukkar                                           |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `check:circular-deps`    | L-ebda dipendenzi ċirkolari (dpdm)                                                                                                                                                                       | **Konsultattiv**                                    |
| `check:bundle-size`      | Id-daqs tal-gozz ma jaqbiżx il-kappa; daqs li ma jitkejjel jonqos ukoll                                                                                                                                  | **Imblukkar bi --ratchet**                          |
| `check:secrets`          | Skennjar sigriet (gitleaks) — skips jekk binarju assenti                                                                                                                                                 | **Imblukkar bi --ratchet**                          |
| `check:vuln-ratchet`     | Vulnerabbiltajiet tad-dipendenza (osv-scanner) ma jmurx lura — `--ratchet` ifalli bħala INCOMPLETE (ħruġ 2) jekk mhux imkejjel                                                                           | **Imblukkar bi --ratchet**                          |
| `check:workflows`        | Workflow lint (actionlint + zizmor); missing/broken scanners, rapporti invalidi jew ratchet linja bażi nieqsa jfallu bħala INCOMPLETE. Sejbiet validi jsegwu l-politika strict/advisory/ratchet magħżula | Eżekuzzjoni meħtieġa; zizmor ratchet blocking fi CI |
| `check:openapi-breaking` | Kuntratt API pubbliku kontra kommessi ta 'avveniment ippinjat (PR merge-base, push before, merge-group base; scheduled/manual checkout first parent); kejl meħtieġ jonqos magħluqa                       | **Imblukkar bi --ratchet**                          |

### Job: `docs-sync-strict`

Runs għal docs jew bidliet fil-kodiċi PRs ammessi għal `main` jew `release/**`. Blokki jingħaqdu mal-falliment. Ix-xogħol `docs-gates` `quality.yml` jaħdem ukoll `check:docs-all` għal dawk il-bidliet.

| Iskript                        | Jivvalida                                                                                                                                                              | Imblukkar                        |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `check:docs-all`               | Meta-gate li tmexxi s-6 sub-gates hawn taħt sekwenzjali                                                                                                                | Iva                              |
| ↳ `check:docs-sync`            | Konsistenza tal-verżjoni CHANGELOG u OpenAPI, mirja `llm.txt` stretti meta l- PR teditja l-għerq, u kontrolli mera sħiħa fil-mod ta 'rilaxx                            | Iva                              |
| ↳ `check:docs-counts`          | Għadd fil-proża (għadd tal-fornitur, għadd tal-migrazzjoni, eċċ.). Żewġ modi: `pr` fuq il-karatteristika PRs, `release` band'oħra — ara "Valuri derivati" hawn taħt    | Iva                              |
| ↳ `check:env-doc-sync`         | Kull env var `.env.example` hija dokumentata f'tabella docs, u viċi versa                                                                                              | Iva                              |
| ↳ `check:deprecated-versions`  | Verżjonijiet tal-bnadar attribwiti b'mod espliċitu lil OmniRoute (3.6.x u preċedenti). Tinjora d-dati.                                                                 | Biss bi `--strict`               |
| ↳ `check:doc-links`            | Il-links interni tal-markdown fid-doks jirrisolvu għal fajls reali (formola `[text]`/`(path)` )                                                                        | Iva                              |
| ↳ `check:fabricated-docs`      | Rotot, vars env, kmandi CLI, ismijiet tal-ganċ, u mogħdijiet tal-fajls ikkwotati fid-doks jeżistu fil-codebase. Hard gate via `--strict`; soft-fail mingħajr bandiera. | Iva (permezz ta `--strict` CI)   |
| `check:cli-i18n`               | CLI `t()` keys jeżistu `bin/cli/locales/en.json` (iż-żewġ modi); parità pt-BR / zh-CN / zh-TW `en.json` fil-mod ta' rilaxx biss                                        | Iva                              |
| `check:openapi-coverage`       | OpenAPI spec tkopri mill-inqas art ratcheted ta 'rotot reali                                                                                                           | Iva                              |
| `check:openapi-security-tiers` | L-annotazzjonijiet tal-livell tas-sigurtà `openapi.yaml` huma konsistenti mal-klassifikazzjonijiet `routeGuard.ts`                                                     | **Imblukkar (direzzjoni waħda)** |
| `check:openapi-routes`         | Kull mogħdija fiż `openapi.yaml` tissolva għal `route.ts` reali (kontra l-alluċinazzjoni)                                                                              | Iva                              |
| `check:docs-symbols`           | Kull referenza `/api/...` `docs/**/*.md` tissolva għal `route.ts` reali (kontra l-alluċinazzjoni)                                                                      | Iva                              |
| `i18n translation drift`       | `docs/i18n/**` mirja vs `.i18n-state.json` — konsultattiv fuq PRs (il-mirja jiġu aggornati mill-mewġa tat-traduzzjoni), stretta fuq l-imbottatura u filgħaxija         | **Konsultattiv** fuq PRs         |

#### Il-mirja tat-traduzzjoni huma fajls derivati (mod PR vs modalità rilaxx)

Il-mewġa ta 'traduzzjoni (`docs/i18n-*` / `chore/i18n-*`, inkluż il- `i18n-mirror-refresh.yml` skedat) u r-rilaxx refresh jikteb mill-ġdid mirja tradotti u `.i18n-state.json`. Karatteristika PRs li jibdlu l-għerq `llm.txt` jikkommettu wkoll il-kopji mekkaniċi tiegħu. Il-gradi tal-mera jsolvu l-modalità tagħhom permezz ta' `scripts/check/lib/gateMode.mjs` f'din l-ordni, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, imbagħad l-avveniment Azzjonijiet. Lokali runs default għal `release`.

- `check:docs-sync` imexxi kull check fil-modalità ta' rilaxx. Il-mod PR jiċċekkja l-verżjonijiet package.json/OpenAPI, l-intestaturi CHANGELOG tal-għeruq u d-docs sostitwiti. Fergħa tar-ras iddikjarata bħala kittieb tat-traduzzjoni `config/quality/derived-paths/*.json` tmexxi ż-żewġ kontrolli tal-mera b'mod strett. PR li jeditja `llm.txt` jew il-kopji tiegħu jmexxi l-kontroll `llm.txt` strett, u PR li jeditja l-mirja CHANGELOG tradotti jmexxi l-kontroll CHANGELOG strett. Iż-żewġ impjiegi docs jużaw l-ewwel ġenitur tal-Azzjonijiet PR merge commit bħala l-bażi tad-diff. Meta PR jibdel l-għerq `llm.txt`, mexxi `node scripts/i18n/sync-llm-mirrors.mjs` u ikkommetti l-output tiegħu bil-bidla tal-għeruq. Għal PRs oħra l-kontroll tal-konsistenza jittollera drift `llm.txt` wiret meta kull mera teżisti, iżżomm is-separatur `---` tagħha u ġġorr jew il-ġisem tal-għeruq jew il-korp li l-biċċa l-kbira tal-mirja jaqsmu.
- `check:pr-derived-paths` jippermetti dawn il-kopji mekkaniċi flimkien ma' bidla root `llm.txt` meta l-kopji impenjati jaqblu mal-output tal-kopjatur mill-verżjonijiet bażi, inklużi l-intestaturi lokali tagħhom. Traduzzjonijiet oħra jsegwu r-regoli eżistenti tal-familja derivata.
- Il-ganċ ta' qabel l-impenn jaħdem `check-docs-sync.mjs --mode=pr` minħabba li ġirja lokali sempliċi tonqos għall-modalità ta' rilaxx, fejn mera stale wiret mill-bażi timblokka kull impenn sussegwenti sakemm tiġri l-mewġa tat-traduzzjoni. L-istess regola tapplika għal kwalunkwe gate konxju tal-mod immexxi minn ganċ Husky, bil-ganċ li jgħaddi `--mode=pr` u runs tal-modalità ta 'rilaxx jipprovdu l-verdett strett.
- Mirror-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — release mode jasserixxi kull lokalità. Il-mod PR jasserixxi biss il-mirja li huma kurrenti mas-sors Ingliż skont `.i18n-state.json` (hash tal-fajl kollu, jew is-sezzjoni reġistrata hash tas-sezzjoni tal-pinnijiet tat-test) u taqbeż dawk skaduti b'raġuni. Il-kontrolli tal-provenjenza `target_hash` jimxu għal kull lokalità fiż-żewġ modi. Il-freskezza hija għal kull taqsima `## `, l-unità `run-translation.mjs` hashes; sezzjoni twila (l-inventarju tal-bieb ta 'dan il-fajl huwa madwar nofsu) ifisser li kwalunkwe editja fiha tħalli dawk il-mirja friski, u l-asserzjonijiet tal-modalità PR tagħhom jaqbżu sal-mewġa li jmiss. Ankra li s-sors Ingliż m'għadux fih taqa' lura għall-paragun tal-fajl kollu.
- `i18n translation drift` — konsultattiv fuq PRs, stretta fuq l-imbottatura, filgħaxija u r-rilaxx maqtugħ, għalhekk mera stale ma tistax tintbagħat f'rilaxx.

`scripts/i18n/sync-llm-mirrors.mjs` (esportat ukoll bħala `syncLlmMirrors()`, bi `--dry-run`) jikteb mill-ġdid il-mirja `llm.txt` fiż PR li jibdel is-sors tagħhom. L-aġġornament tar-rilaxx, il-mewġa tat-traduzzjoni u l- `i18n-mirror-refresh.yml` skedat imexxuh ukoll. L-aġġornament skedat jiskopri drift wiret b'run dry u jissinkronizza kopji qabel `check:docs-all`.

It-tnax- README SVGs taħt `docs/diagrams/` jiġu ġġenerati (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` jirriġenerahom kollha). Kull wieħed għandu byte-compare unit test (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) li jfalli meta l-fajl kommess ikun skadut fil-modalità rilaxx; fi PR, `check:generated-artifacts` jiġġudika an SVG l- PR edits u drift tal-bażi titħalla għall-aġġornament tar-rilaxx (ara [Fajls ġenerati u linji bażi derivati](#generated-files-and-derived-baselines-written-at-release) ) — u `check:docs-counts` jaqra numri kanoniċi min-nodi `<text>` tagħhom — u huwa għalhekk li l-pass tal-kontorn iżomm kull string inviżibbli fil- `<text>`. Il-kontroll SVG canonical-numri jaqra l-fajls elenkati fi `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, plus `public/images/tier-flow-dark.svg` and `tier-flow-light.svg`; il-pretensjonijiet ta 'free-forever, catalog-entry, rikorrenti-pool u scoring-factors jaqraw ukoll `promise-pillars.svg`, `free-tier-budget.svg` u `strategies-grid.svg`. L-għadd li jiġbdu dawn il-ġeneraturi (total tal-fornitur, għodod MCP, strateġiji ta’ rotta, fornituri b’xejn għal dejjem, …) ġejjin mill-istampa tal-fatti `docs/reference/derived-facts.json` sa `scripts/docs/readmeFacts.mjs`, mhux minn letterali, għalhekk ir-riġenerazzjoni ta’ dijagramma fuq kwalunkwe fergħa tirriproduċi l-fajl impenjat. `free-tier-budget.svg` jiġbed ir-ringieli tiegħu mill-istess snapshot (`code.freeTierBudget`, is-sommarju tal-katalgu tar-rekords tas-sonda tal-fatti), għalhekk bidla għal `FREE_MODEL_BUDGETS` tilħaq il-karta fl-aġġornament li jmiss minflok ma tinbidel CI aħmar.

### Valuri derivati: il-modi tal-bieb `pr` u `release`

Karatteristika PR qatt ma tikteb valur li jiddependi fuq l-istat tal-bażi tagħha: il-fornitur, il-migrazzjoni, l-għadd tal-għodda MCP u l-istrateġija, in-numri README SVG, l-istampa tal-fatti. Pass wieħed jerġa' jikkalkulahom kollha, `npm run release:refresh-derived`, immexxija mir-rilaxx u mill-derivat-refresh filgħaxija PR. Allura** bejn ir-rilaxxi l-bażi hija wara l-kodiċi ħajjin bid-disinn** , u gate jew test li qabbel is-siġra mal-kodiċi ħajjin ikun aħmar fuq kull PR wara li aħwa żied fornitur. Il-gradi li jiġġudikaw il-valuri derivati għalhekk jimxu f'waħda minn żewġ modi, solvuti `scripts/check/lib/gateMode.mjs` (l-ewwel partita tirbaħ):

1. `--mode=pr|release` fuq il-linja tal-kmand;
2. il-varjabbli tal-ambjent `OMNIROUTE_GATE_MODE` (`pr` jew `release`);
3. awtomatiku, mill-avveniment Azzjonijiet GitHub : `pull_request` li rasu mhix `release/v*`, a `merge_group`, jew push to `omni-queue/**` → `pr`; kull ħaġa oħra (push, skeda, dispaċċ, ir-rilaxx PR `release/v* → main`, kwalunkwe ġirja lokali) → `release`.

Liema `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) ifalli f'kull mod:

| Modalità  | Jfalli                                                                                                                                                                                                                                                                                                                                                                                                                                          | Bżonnijiet il-fatti ħajjin |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `release` | Kull verifika, ugwaljanza stretta kontra l-fatti miġbura mis-siġra (l-imġieba li l-bieb dejjem kellu): għadd stale, verżjoni, kopertura art jew numru SVG huwa drift STRICT                                                                                                                                                                                                                                                                     | Iva                        |
| `pr`      | Dak li l-bidla għamlet biss, iddifferixxiet mal-bażi PR bl-istess estratturi tal-pretensjoni: (1) valur ġestit li ma kienx jeżisti fil-bażi għal dak il-kontroll u l-fajl ("PR edited a managed number — restore the line to the base text "); (2) pretensjoni meħtieġa li l-bażi tinġarr u r-ras mitlufa. Invarjanti tal-kontenut li ma jeħtieġu l-ebda fatti jimxu bħal fil-mod ta 'rilaxx; kontrolli ta' rilaxx biss huma elenkati u maqbuża | Nru                        |

Il-fajls aġent-istruzzjoni jġorru** le** għadd derivat fil-livelli kollha: `AGENTS.md`, `llm.txt` (u l-kopji `docs/i18n/*/llm.txt` tagħha), il-furketta bs `AGENTS.md`, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` u kull `skills/*/SKILL.md` jippuntaw lejn is-sors (per eżempju `ROUTING_STRATEGY_VALUES` fi `src/shared/constants/routingStrategies.ts`) u lejn `npm run facts` minflok. L-invarjant "L-ebda għadd derivat (fajl aġent-istruzzjoni ...)" jonqos għadd hemmhekk (fornituri, migrazzjonijiet, għodod u ambiti MCP, strateġiji ta 'routing, fatturi ta' punteġġ, pakketti ta 'modi) fiż-żewġ modi, għalhekk l-aġġornament tar-rilaxx qatt ma jkollu jikteb fajl ta' struzzjoni mill-ġdid.

Fil-modalità `pr` il-fergħat tal-kittieb jistgħu jeditjaw valuri ġestiti: `chore/derived-*` (l-aġġornament ta' kull filgħaxija PR), `release/v*`, u l-mewġ tat-traduzzjoni `docs/i18n-*` u `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Il-lottijiet tal-kju (`merge_group`, Mergify drafts, `omni-queue/**`) ma jerġgħux jiġu ġġudikati: jingħaqdu PRs il-bieb diġà ġġudikat wieħed wieħed.

Kodiċi ta' ħruġ: `0` clean · `1` STRICT drift (jew soft drift `--strict`) jew vjolazzjoni ta' valur amministrat · `2` infrastructure — il-fatti tal-kodiċi ma setgħux jinġabru (is-sonda tsx falliet jew skadiet; il-timeout huwa `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 CI, il-bażi ma setgħetx tiġi solvuta, fi PR. Ħruġ 2 qatt mhu diverġenza fid-dokumentazzjoni: erġa' ħaddem ix-xogħol jew jiffissa l-ambjent.

Fejn taħdem kull modalità:

| Fejn                                                                                                     | Modalità                                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Karatteristika PR — `ci.yml` job `docs-sync-strict`, `quality.yml` pass "Eżattezza tad-Dokumenti"        | `pr` (awtomatiku); ix-xogħol jgħaddi l-bażi bħala `BASE_SHA` u jiċċekkja ma `fetch-depth: 2`                                                                                                        |
| `merge_group`, kandidati `omni-queue/**`, il-lista sħiħa tal-gate tal-merge tal-ferrovija                | `pr`                                                                                                                                                                                                |
| Rilaxx PR (`release/v* → main`), pushes, ġirjiet skedati u manwali                                       | `release`                                                                                                                                                                                           |
| Rilaxx-Aħdar (`scripts/quality/validate-release-green.mjs`)                                              | oġġetti HARD jimxu ma `OMNIROUTE_GATE_MODE=pr` ("il-bażi waqfet?"); l-oġġett DRIFT `derived-refresh` jaħdem `npm run release:refresh-derived -- --check` (vista stretta, qatt ma tiftaħ bażi-aħmar) |
| Rilaxx (`/generate-release` fażijiet 0a u 1; il-wiring tal-ħiliet huwa bidla separata approvata mis-sid) | `npm run release:refresh-derived` jikteb il-fajls derivati; il-kontrolli stess tar-rilaxx PR imbagħad jimxu fil-modalità `release`                                                                  |
| `nightly-derived-refresh.yml` (kuljum, l-ogħla `release/vX.Y.Z`, maqbuża taħt rilaxx-friża)              | `npm run release:refresh-derived -- --profile=nightly`; fuq diff iżomm ONE PR miftuħ minn `chore/derived-refresh`; qatt ma jingħaqad                                                                |

Il-kmandi warajha:

- `npm run facts` jistampa kull numru derivat bħala JSON (`scripts/release/facts.mjs`). `--key=code.mcpTools` jistampa valur wieħed, `--snapshot` jaqra l-istampa kommessa minflok is-siġra ħaj. Ħruġ 2 meta l-fatti ma jistgħux jinġabru.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) jikkalkula mill-ġdid il-fajls derivati f'pass wieħed, f'din l-ordni (ids tal-pass għal `--only=`): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (l `e2e-timings` istampa), `docker-pulls`, `numbers` (il-pjan ta' kitba mill-ġdid tal-gate tal-għadd applikat għad-docs, imbagħad jinġarr lejn il `SKILL.md` mirja `docs/i18n/` ġenerati tagħhom), ), `readme-diagrams`(maqbeż sakemm is `skills` siġra tibgħat `syncE2eTimings`), `ui-keys` (prunes keys `en.json` waqgħet u, `--rewritten-since=<ref>` — default `origin/main` — re-queues Ingliżi valuri miktuba mill-ġdid mill-aħħar rilaxx; il-valuri huma tradotti fl-istess tmexxija mill-backend konfigurat fl-ambjent jew biss (`OMNIROUTE_TRANSLATION_*` `.env` keys) Google engine. Mingħajr backend qatt ma jikteb `__MISSING__` markers: il-profil tar-rilaxx ifalli, il-lejl jaqbeż iċ-ċwievet, u `--allow-untranslated` jiktebhom apposta), `llm-mirrors` u `verify-generated` (wara write, `check:generated-artifacts` u `check:agent-skills-sync` fil-modalità tar-rilaxx iridu jgħaddu; skipped in `--check` u meta `--only` jitlaq). Il-pass `changelog` huwa opt-in (`--with-changelog`, profil tar-rilaxx biss). `--profile=nightly` qatt ma tmiss verżjoni talba. Bi `-- --check` ma jikteb xejn u joħroġ 1 meta xi fajl jinbidel jew valur ġestit jeħtieġ editjar manwali (li jelenka t-tnejn); ħruġ 2 fuq ħsara fl-infrastruttura. `--json` jistampa r-riżultat bħala JSON. Il-pass `docker-pulls` jiġbor l-għadd tal-ġibda ta' `diegosouzapw/omniroute` u `cheaperinference/omniroute` fuq Docker Hub u jikteb il-badge ifformattjat `docs/badges/docker-pulls.json`. Il-pass jinqabeż `--check`, u l-aġġornament ikompli bi kwalunkwe fajl tal-badge eżistenti intatt jekk talba Docker Hub tfalli.
- `docs/reference/derived-facts.json` hija l-istampa tal-fatti l-aħħar refresh użat. Biss l-aġġornament jiktebha. Il-ġeneraturi README SVG jaqrawha, u t-testijiet tal-unità tal-ħin PR iqabblu d-doks impenjati u l-fajls iġġenerati magħha — qatt mal-kodiċi live. Il-paragun wieħed live tas-suite huwa "l-aġġornament tar-rilaxx jagħlaq iċ-ċiklu" `tests/unit/check-docs-counts-sync.test.ts`: bil-fatti ħajjin, il-pjan ta 'kitba mill-ġdid tal-aġġornament applikat fil-memorja ma jħalli l-ebda drift STRICT li ma jirrapportax, u l-ippjanar mill-ġdid ma jbiddel xejn.

Biex tirriproduċi lokalment (run lokali hija default għal `release`):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

Mingħajr bażi riżolvabbli (l-ebda `BASE_SHA`/`BASE_REF`, l-ebda `origin/release/v<version>` lokali) ġirja `pr` lokali tipprintja twissija u taqbeż id-diff minflok ma tfalli.

### Job: `i18n-ui-coverage`

| Iskript                           | Jivvalida                                                                                                                                                                                                      | Imblukkar                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `check-ui-keys-coverage` (inline) | kopertura taċ-ċavetta UI i18n hija ≥ 65%                                                                                                                                                                       | Iva (iż-żewġ modi)        |
| `check:ui-icu`                    | Kull messagg ta' kull katalgu ta' UI jigbor ma' `IntlMessageFormat`                                                                                                                                            | Iva (iż-żewġ modi)        |
| `check-ui-value-drift` (inline)   | Ingliż miktub mill-ġdid** valur** ma jħalli l-ebda traduzzjoni qadima lura                                                                                                                                     | Iva (mod ta' rilaxx biss) |
| `check-new-key-coverage` (inline) | A** ġdid** Ċavetta Ingliża tiġi tradotta f'kull lokalità — a marker `__MISSING__:` jiġi miċħud                                                                                                                 | Iva (mod ta' rilaxx biss) |
| `check-key-completeness` (inline) | Kull katalgu UI (u, bi `--catalog=cli`, kull katalogu CLI ) iġorr eżattament is-sett taċ-ċavetta `en.json` tiegħu; fil-modalità `pr`, kull katalogu l- PR inbidel kontrih innifsu fil-bażi tal-għaqda          | Iva (iż-żewġ modi)        |
| `check-translation-ratio`         | Proporzjon ta' traduzzjoni reali għal kull lokalità (identiku għall-Ingliż / placeholder / weraq nieqsa barra mil-lista ta' permessi) m'għandux jaqbeż `config/quality/i18n-translation-baseline.json` + slack | Iva (mod ta' rilaxx biss) |

Bżonnijiet `fetch-depth: 0` — il-gate value-drift diffs `en.json` kontra l-bażi tal-għaqda.

**Żewġ modi (mill-2026-11-13).** Karatteristika PR żżid jew tikteb mill-ġdid ċwievet `en.json` (u `bin/cli/locales/en.json`) u ma tmiss l-ebda lokalità oħra; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) ifalli karatteristika PR li tagħmel. Il-lokalijiet l-oħra jitlestew darba għal kull ħarġa minn `release:refresh-derived`, li jsejjaħ `syncUiKeys()` `scripts/i18n/sync-ui-keys.mjs` (żid ċwievet nieqsa, aqra 'dawk imwaqqfa, immarka traduzzjonijiet ta' Ingliż miktub mill-ġdid bi `rewrittenSinceRef`, tradott), jew permezz ta 'mewġa ta' traduzzjoni. Il-gradi jaqraw il-mod minn `scripts/check/lib/gateMode.mjs`: fil-modalità `pr` (karatteristika PRs, `merge_group`, `omni-queue/**`) il-gradi tal-modalità ta 'rilaxx hawn fuq print `SKIP reason=pr-mode` u ħruġ 0; fil-mod `release` (ir-rilaxx PR, pushes to `main`, `workflow_dispatch`, ġirjiet lokali) huma stretti bħal qabel, u fuq ir-rilaxx PR dawk diff-aware jiksbu `BASE_REF=origin/main`, sabiex jiġġudikaw kull ċavetta li ċ-ċiklu miżjud jew miktub mill-ġdid. Preview-verdett tal-karatteristika-PR lokalment `--mode=pr`.

A PR li għadha tbiddel il-katalgi tal-lokal fil-modalità `pr` (mewġa ta’ traduzzjoni, aġġornament tar-rilaxx, soluzzjoni ta’ traduzzjoni biss) ma tinqabeż: `check-key-completeness` jiġġudika kull katalogu li nbidel kontra l-istess katalgu fil-bażi tal-merge (`scripts/i18n/lib/touched-catalogs.mjs`) u jonqos fuq ċavetta l-katalgu mitluf, ċavetta `en.json` nieqsa, traduzzjoni reali mibdula f’dak it-test `__MISSING__:`, interpolati jew apolates itwal. placeholders/tags ta spag Ingliż iż- PR ma messx. Katalgu ġdid fiż PR għandu jġorr is-sett kollu taċ-ċavetta `en.json`. Li jkopri, għall-katalgi li jmiss PR, dak li jaraw il-proporzjon u l-gradi tal-parità CLI.

It-testijiet tal-unità tal-parità tal-locale (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) isegwu l-istess modi permezz `tests/_helpers/localeParityMode.ts`: fil-modalità `pr` jaqbżu l-asserzjonijiet tal-parità taċ-ċavetta u jħallu għar-rilaxx jġedded il-parità tal-placeholder ta’ ċwievet li l-Ingliż tagħhom inbidel mill-bażi tal-merge (kull ċavetta meta l-biċċa tax-xogħol tat-test tal-unità ma tistax taqrah). Dak il-helper huwa l-** biss** skip mod-kondizzjonali sanzjonat: `check:test-masking` jgħodd `.skip(` u `{ skip: true }` iżda mhux iż `{ skip: "<reason>" }` ikkalkulat li jirritorna, għalhekk `tests/unit/locale-parity-mode.test.ts` pins il-lista ta 'testijiet permessi li jużawha — iż-żieda ta' waħda hija editja riveduta għal dik il-lista.

#### `check-ui-value-drift` — stale-translation gate

Qabdiet ir-rigressjoni waħda i18n li l-gradi l-oħra ma jistgħux jaraw strutturalment: valur Ingliż jinkiteb mill-ġdid u t-traduzzjonijiet derivati mill-Ingliż _previous_ jibqgħu lura, sabiex utenti mhux Ingliżi jibqgħu jaqraw kopja miktuba b'mod kunfidenti, issa żbaljata.

Dan mibgħut għal reali. `oauthModal.googleOAuthWarning` nkiteb mill-ġdid meta żbarka l-helper tal-login Antigravity (#5203);** 39 minn 43 lokali** żammet test li jgħid lill-operaturi biex "kopja l- URL sħiħ u waħħalha taħt" — fluss li ma jistax jitlesta għal dak il-fornitur. Baqgħet inosservata sa #8463 għax:

- `sync-ui-keys` biss backfills ċwievet li huma** assenti** , qatt dawk li huma** friska** ;
- `check-ui-keys-coverage` jgħodd _presence_ ewlenin, għalhekk traduzzjoni mhux użata tiskurja kif kopert;
- `check-translation-drift` jsegwi d-dokumentazzjoni `docs/i18n/<locale>/**.md` tirrifletti — qatt ma jaqra `src/i18n/messages/*.json`. Hija taħdem f'impjieg `docs-sync-strict`: konsulenza fuq PRs, stretta fuq push u filgħaxija; il-mewġa tat-traduzzjoni jġedded il-mirja, mhux il-karatteristika PR.

**Diff-konxju, mhux appoġġjat mill-linja bażi.** Tqabbel `en.json` fil-bażi tal-għaqda kontra s-siġra tax-xogħol; għal kull ċavetta li l-valur Ingliż tagħha nbidel, kwalunkwe lokalità li għadha żżomm traduzzjoni mhux mittiefsa hija skaduta. Dan apposta** jiffriża dejn pre-eżistenti** — a diff ma jistax jiżvela minn liema Ingliż antik ġiet traduzzjoni li ilha teżisti, għalhekk il-gate jiġġudika biss dak li tmiss il-bidla attwali. L-alternattiva (linja bażi tal-hash għal kull ċavetta) tkun tiswa fajl iġġenerat ~ 600 KB, 3 × l-akbar linja bażi eżistenti, taqlib fuq kull i18n PR.

Żewġ modi kif tissodisfah:

1. taġġorna t-traduzzjonijiet affettwati, jew
2. issettjahom għal `__MISSING__:<new english>` — ir-runtime imbagħad iservi l-Ingliż ikkoreġut (`src/i18n/request.ts::deepMergeFallback`, #7258) u l-kjuwijiet ewlenin għat-traduzzjoni.

Jekk is-sekwenza** tifsira** mibdula, jippreferu** tibdel l-isem taċ-ċavetta** : ċavetta ġdida ma tistax tirret traduzzjoni skaduta. Dik hija l-mudell #8463 użat.

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Joħroġ 0 bi `SKIP reason=base-unresolved` meta l-katalgu bażi ma jistax jinqara (klonu baxx mingħajr ir-ref bażi), li jirrifletti `check-openapi-breaking`. Release mode biss: karatteristika PR tikteb mill-ġdid l-Ingliż u tieqaf hemm; l-aġġornament tar-rilaxx jimmarka t-traduzzjonijiet li ħalliet warajhom (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, istess `findStaleTranslations`).

### Job: `i18n`

Matriċi ta' validazzjoni sħiħa tal-i18n (biċċa xogħol waħda għal kull lokalità). L-impjieg kollu huwa konsultattiv.

| Iskript                         | Jivvalida                                      | Imblukkar                                                     |
| ------------------------------- | ---------------------------------------------- | ------------------------------------------------------------- |
| `validate_translation.py quick` | Kompletezza tat-traduzzjoni għal kull lokalità | **Konsultattiv** (`continue-on-error: true` fuq xoghol kollu) |

### Job: `pr-test-policy`

Timxi fuq talbiet tal-ġibda biss.

| Iskript                | Jivvalida                                                                                                                                    | Imblukkar |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `check:pr-test-policy` | PRs li jibdlu l-kodiċi tal-produzzjoni `src/`, `open-sse/`, `electron/`, jew `bin/` għandhom jinkludu jew jaġġornaw testijiet (Hard Rule #8) | Iva       |
| `check:test-masking`   | Fajls tat-test mibdula ma jnaqqsux l-għadd nett tal-asserzjonijiet jew iżidu tawtoloġiji `assert.ok(true)`                                   | Iva       |
| `check:pr-evidence`    | PR body jiċċita evidenza test/VPS għall-bidla (jimkanalizza Hard Rule #18 billi grepping PR prose — fraġli, ara Backlog)                     | Iva       |

### Job: `test-vitest`

Tigi wara `build`. Blokki jingħaqdu mal-falliment.

| Suite            | Jivvalida                                                 | Imblukkar                                                                                                                 |
| ---------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 għodda), autoCombo, cache — vitest runner | Iva                                                                                                                       |
| `test:vitest:ui` | UI komponenti testijiet — vitest runner                   | **Imblukkar** — fallimenti pre-eżistenti huma espliċitament esklużi `vitest.config.ts`; fallimenti ġodda jfallu l-impjieg |

### Job: `test-doc-pinned`

Tmexxi fuq talba pull mingħajr kodiċi li tbiddel id-dokumenti jew il-katalgi tal-messaġġi (`code != 'true'` u `docs == 'true'` jew `i18n == 'true'`). Il-blokki jingħaqdu mal-falliment (kundizzjoni ta' ammissjoni `pr-without-code`, li tirrifletti `if` tax-xogħol).

Tali PR taqbeż l-impjiegi tal-unità, Vitest u integrazzjoni, iżda xi testijiet jaqraw dokument jew katalogu bħala fajl (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`). Sa 2026-11-28 kienu damu biss fil-lott omni-queue, fejn docs PR li kissru wiehed dawru l-lott kollu ahmar.

| Iskript                                       | Jagħmel                                                                                                                                    |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `scripts/quality/select-doc-pinned-tests.mjs` | Jelenka l-fajls tat-test traċċati li jsemmu dokument jew katalgu mibdul, jew direttorju li fih                                             |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Imexxi dik il-lista bil-kmandi ta' `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` u `test:vitest:ui`, aqra minn `package.json` |

Il-fajls mibdula jinqraw mill-commit tal-għaqda tat-talba tal-ġibda, l-ewwel ġenitur kontra l-għaqda (`git diff --name-only --no-renames HEAD^1 HEAD`): dak li l- PR jinbidel fuq il-ponta bażi, biż-żewġ mogħdijiet ta 'isem ġdid. Ix-xogħol ma jsemmi l-ebda avveniment SHA u ma jġib xejn, u jfalli jekk iċ-checkout ma jkunx amalgamazzjoni b'żewġ ġenituri.

Test isemmi fajl b'mogħdija letterali, b'importazzjoni (relattiva, jew permezz tal-psewdonimi `@/` u `@omniroute/open-sse/` ), jew b'mudell b'interpolazzjoni, li d-direttorju statiku tiegħu jgħodd (`docs/i18n/${locale}/...` names `docs/i18n`). Livell wieħed ta' helpers jiġi segwit: modulu mhux tat-test taħt `tests/` jew `scripts/` li jsemmi l-fajl mibdul jippinja kull test li jimportah jew isemmi l-mogħdija tiegħu. L-għażla tiżbalja min-naħa tat-tmexxija ta' test. Fajl li ma jiġbor l-ebda suite ta' dan ix-xogħol (spec e2e, test ta' sub-pakkett) huwa elenkat fis-sommarju tax-xogħol u mhux jaħdem.

Għażla vojta ttemm ix-xogħol qabel kwalunkwe installazzjoni. Bil-kodiċi fid-diff ix-xogħol taqbeż: l-impjiegi unit, Vitest u integrazzjoni jmexxu kull test.

Dak li l-għażla għadha ma tistax tara, u għalhekk għadha taħdem biss fil-lott:

- dokument milħuq permezz ta' żewġ moduli helper jew aktar (helper ta' helper);
- dokument moqri minn skript it-test ibid mingħajr ma jsemmi l-mogħdija tal-iskritt bħala letterali, jew minn modulu taħt `src/` jew `open-sse/` li t-test jimporta.

### Flussi tax-xogħol filgħaxija (skedati, konsultattivi)

Dawn jimxu fuq skeda cron (u `workflow_dispatch`), qatt fuq PRs. Kollha huma konsultattivi.

| Fluss tax-xogħol       | Jivvalida                                                                                                                                                                     | Imblukkar        |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | iċċekkja malajr testijiet tal-proprjetà b’għadd ta’ runs għoli ta’ żerriegħa każwali +                                                                                        | **Konsultattiv** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                                         | **Konsultattiv** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (skipped mingħajr sigriet tal-fornitur)                                                                                 | **Konsultattiv** |
| `nightly-schemathesis` | OpenAPI kuntratt fuzzing (skematesi) kontra OmniRoute ħaj bl-użu ta `docs/openapi.yaml` — uċuħ vjolazzjonijiet tal-ispeċifikazzjonijiet / 500s mhux immaniġġjati (Fase 8 B.4) | **Konsultattiv** |
| `nightly-mutation`     | Punteġġ tal-ittestjar tal-mutazzjoni Stryker fuq il-korsija tal-unità mgħaġġla — mutanti superstiti wiċċ asserzjonijiet dgħajfa                                               | **Konsultattiv** |
| `nightly-compat`       | Matriċi tal-kompatibilità tal-magna tan-nodi tul il-firxiet `engines.node` appoġġjati                                                                                         | **Konsultattiv** |

Linji bażi tal-prestazzjoni (heap, TTFB, build time) huma rreġistrati, mhux gated: ara [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Fażi tal-veloċità (2026-08-30 → v4.0 LTS): kull linja bażi maħlula b'20%

Deċiżjoni tas-sid (2026-08-30): sal-modularizzazzjoni v4.0, il-veloċità tat-tbaħħir hija importanti aktar milli żżomm il-linja tad-dejn. Kull** numeriku** Il-linja bażi tar-ratchet ġiet maħlula b'20% f'pass wieħed verifikabbli, u l-fażi hija ddikjarata `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Dak li nbidel                                                                                                                                                                                               | Fejn                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — għadd baxx huwa aħjar × 1.2, perċentwali ogħla huwa aħjar ÷ 1.2 (l-art ta' kopertura 60 miżmuma, `eslintErrors` jibqa' 0, `eslintWarnings` 0 → 20% tal-għadd ta' soppressjoni ffriżata) | `quality-baseline.json` (listi ta' noti `_relax_velocity_2026_08_30` kull qabel → wara)                |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                            | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, kull `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                         | `file-size-baseline.json`                                                                              |
| għal kull fajl / għal kull kodiċi TS għadd × 1.2                                                                                                                                                            | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                         | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` ssir konsultattiva filwaqt li `_policy.requireTighten === false`                                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| `bank-ratchet-shrinks` ta' filgħaxija tieqaf (jagħmel il-bank tal-shrink imkejjel u jneħħu l-headroom)                                                                                                      | `.github/workflows/nightly-release-green.yml`                                                          |

Listi permessi (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) huma** le** baġits u ma ġewx mimsus. Il-gradi tal-politika Pass/fail (sigrieti, regoli SQL, kuntratt docs/env, parità i18n, testijiet tal-unità) mhumiex mibdula — test aħmar għadu test aħmar.

**Għodda**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ir-rilassament one-shot (`scripts/quality/relax-baselines.mjs`); jirrifjuta li jiddekorri darbtejn bl-istess nota.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — ikejjel kull bieb numeriku kif jagħmel CI u jistampa l-ispazju għar-ras li jifdal għal kull bieb (`scripts/quality/baseline-headroom.mjs`). Ix-xogħol `baseline-headroom` ta' kull filgħaxija jippubblika t-tabella fis-sommarju tal-ġirja tal-fluss tax-xogħol u jtella' r-rapport JSON/Markdown tiegħu bħala `baseline-headroom-<run_id>`, miżmuma għal 90 jum. Ir-ringieli ta 'twissija u kritiċi jidentifikaw xtiebi f'10% tal-limitu tagħhom jew diġà fuqu. Irrevedi dawn ir-rapporti bħala t-twissija bikrija għall-baġits li qed jiġu kkunsmati; jispezzjona n-noti `_rebaseline_*` tal-bieb li joffendi. L-impjieg ma jibqax joħloq jew jaġġorna kwistjoni permanenti; #12149 jippreserva l-istorja tar-rapport preċedenti.

**Mod ta' kodiċi ġdid (Clean-as-You-Code) — mill-2026-08-30, PR fast-path biss**

Fuq avvenimenti `pull_request` `quality.yml` jgħaddi `--base-ref <PR base SHA>` għal `check:file-size`, `check:complexity-ratchets` u `check:dead-code`. Għal `check:complexity-ratchets` u `check:dead-code` il-bieb iqabbel HEAD mal-merge-base** ristrett għall-fajls li l PR mimsus** (`scripts/check/newCodeMode.mjs`: il-merge-base hija mmaterjalizzata fi `git worktree` throwaway , ESLint/knip run hemm u fuq HEAD, l-għadd għal kull fajl huma differenti):

- **imblukkar** — l- PR miżjud vjolazzjonijiet cyclomatic/cognitive jew esportazzjonijiet mejta fil-fajls li nbidlet (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` fil-log);
- **konsultattiv** — it-total globali vs il-linja bażi ffriżata. Inherited drift qatt reds an innocent PR; id-drift jiġi ffriżat mill-ġdid fir-rikonċiljazzjoni tar-rilaxx u jarah mill-impjieg headroom.

`check:file-size` juża r-rif bażi fuq it-termini tiegħu stess (`scripts/check/check-file-size.mjs`, #8522): jiċċekkja kull sors u fajl tat-test fis-siġra, jaqra l-għadd tal-linji ta 'kull wieħed fil-bażi PR `git show`, u jfalli fajl biss meta jikber wara l-akbar tal-limitu massimu tal-linja bażi tiegħu (`frozen` / `testFrozen`, jew `cap`, jew il-linja bażi tiegħu għal aq `testCap`. Fajl li diġà drifted fuq il-bażi għalhekk qatt ma ħamra PR innoċenti.

`check:boundary:ratchet` tapplika l-istess regola għan-numru uniku tagħha (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): fuq avvenimenti PR kemm `quality.yml` fast-gates kif ukoll ix-xogħol lint `ci.yml` jgħaddu l-bażi PR SHA, il-commit bażi jitkejjel minn esportazzjoni `git archive`, u PR jonqos biss meta `open-sse → src` edge għadd tiegħu jaqbeż l-akbar u l-għadd tal-bażi `metrics.boundaryOpenSseToSrc`. Id-drift tal-bażi 'l fuq mis-saqaf huwa rrappurtat (`base drift herdado`) iżda qatt ma ħamra PR innoċenti; push → main iżomm il-limitu assolut, u bażi mhux solvabbli SHA jaqa lura għaliha bi twissija. Fuq falliment relattiv, il-bieb jelenka sa għaxar truf tal-importazzjoni li huma assenti mill-bażi bħala `[boundary] new edge: <from> → <to>` qabel il-verdett u jirrapporta kemm ħalla barra. F'Azzjonijiet GitHub, kull tarf elenkat jipproduċi wkoll annotazzjoni ta 'żball, marbuta mal-fajl li jimporta meta l-passaġġ tiegħu taqbel fil-limitu tal-wiri ta' 200 karattru u ma fih l-ebda markatur tal-kmand tal-fluss tax-xogħol `##[` legacy.

Kandidat omni-queue (a push to `omni-queue/**`, ara [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) jieħu l-istess trattament bħal pull request: iż-żewġ flussi tax-xogħol jgħaddu l-bażi tal-kandidati (`needs.changes.outputs.candidateBase`) bħala `--base-ref`, u `check:ts7-diagnostics-ratchet` tmur kontriha wkoll. Għaż-żewġ xtiebi ta 'kodiċi ġdid il-bażi tat-tqabbil hija li SHA innifsu, mhux l-ewwel ġenitur tal-top merge commit, għalhekk kull talba tal-ġibda tal-lott tiġi ġġudikata.

`workflow_dispatch` runs, ir-rilaxx-green sweep u l-impjieg headroom ta 'filgħaxija m'għandhom l-ebda bażi PR u jżommu l-paragun assolut (globali). Kopertura, duplikazzjoni u kopertura tat-tip jibqgħu globali għal issa (l-għodod tagħhom ma jipproduċux diff għal kull fajl bl-irħis) — kandidati għall-istess trattament.

**L-għeluq tal-fażi f'v4.0 (LTS = aktar strett minn qabel, mhux "lura għan-normal")**

1. Fuq il-ponta `release/v4.0.0` pura: `npm run quality:headroom --json` għar-rekord, imbagħad `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, kull typecheck gate's `--update` — kull linja bażi tinżel għall-valur imkejjel.
2. Ħassar `_policy` minn `quality-baseline.json` (re-arms `--require-tighten` and the nightly banking), restawr `THRESHOLD = 36` (jew ogħla) fi `check-openapi-coverage.mjs`.
3. Issikka lil hinn mill-kejl fejn il-modularizzazzjoni ħallset: `cap` tad-daqs tal-fajl lura għal 1000 (jew 800), artijiet ta 'kopertura + 5, esportazzjonijiet mejta 0 għall-pakketti modularizzati.

## Linja bażi tar-ratchet (`quality-baseline.json`)

Il-magna tar-ratchet (`scripts/quality/check-quality-ratchet.mjs`) taqra `quality-baseline.json`
u tqabbilha ma' `quality-metrics.json` miġbur frisk. Kwalunkwe metrika li tmur għall-agħar
aktar mill-epsilon tagħha tfalli l-build. F'`ci.yml` il-magna titħaddem darbtejn, fuq porzjonijiet
disġunti tal-linja bażi: `--only coverage.` f'`test-coverage` u `--except coverage.` f'`quality-gate` (ara
[Ir-ratchet tal-coverage jitħaddem f'`test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Metriki attwalment traċċati:

| Metrika               | Direzzjoni | Tifsira                                             |
| --------------------- | ---------- | --------------------------------------------------- |
| `eslintWarnings`      | `down`     | In-numru ta' twissijiet ta' ESLint ma jistax jikber |
| `coverage.statements` | `up`       | Il-coverage tal-istatements ma jistax jonqos        |
| `coverage.lines`      | `up`       | Il-coverage tal-linji ma jistax jonqos              |
| `coverage.functions`  | `up`       | Il-coverage tal-funzjonijiet ma jistax jonqos       |
| `coverage.branches`   | `up`       | Il-coverage tal-fergħat ma jistax jonqos            |

Biex taġġorna l-linja bażi wara titjib ġenwin:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Il-flag `--update` jikteb il-valuri mkejla attwali f'`quality-baseline.json`.
Li jiġi rreġistrat titjib huwa xogħol ta' release/nightly, mhux ta' PR ta' feature:
`--require-tighten` (Fażi 6A.5) ifalli titjib mhux irreġistrat biss fil-modalità ta' release (push, skeda, il-PR ta' release,
runs lokali). F'PR ta' feature (modalità ta' gate `pr`) jistampa t-titjib bħala informazzjoni u
jgħaddi; regressjoni tfalli fiż-żewġ modalitajiet. Matul il-fażi tal-veloċità huwa konsultattiv kullimkien
(`_policy.requireTighten: false`). Ara
[Fajls iġġenerati u linji bażi derivati miktuba fir-release](#generated-files-and-derived-baselines-written-at-release).

### Ratchet ta' CodeQL: frekwenza tal-aġġornament u trigger manwali

**Ambitu.** Fuq pull request (`CODEQL_RATCHET_SCOPE: auto` f'`ci.yml` → `quality-gate` u
`quality.yml` → `lint-guard`) il-gate jevalwa dak li jintroduċi l-PR: it-twissijiet miftuħa ta' CodeQL tal-analiżi
tal-PR stess (`refs/pull/N/head`, fil-commit head) li n-numru tat-twissija tagħhom mhuwiex miftuħ fil-fergħa bażi. Dan ifalli biss meta l-PR jintroduċi mill-inqas twissija waħda u l-għadd tal-bażi flimkien ma' dawk introdotti jgħaddi minn `metrics.codeqlAlerts.value`. Jistenna sa
`CODEQL_RATCHET_WAIT_SECONDS` (900 fiż-żewġ workflows; `--wait` għandu prijorità fuqu), u jagħmel polling kull 60 sekonda,
għall-analiżi tal-head. Żball 5xx jerġa' jiġi ppruvat darba. Mingħajr analiżi, jew bi żball ieħor tal-API, jaqa' lura għall-ambitu ta' release hawn taħt u jgħid hekk fil-log. Meta l-bażi tkun diġà 'l fuq mil-limitu, l-ambitu tal-PR jistampa annotazzjoni `::warning` ("release over the CodeQL ceiling: N > M")
fuq il-kontroll tal-PR mingħajr ma jfalli l-PR. Irreproduċi verdett ta' PR lokalment b'
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Fejn jimblokka l-ambitu ta' release.** L-ambitu ta' release jgħodd it-twissijiet miftuħa tal-fergħa default
kontra l-limitu. Jimblokka biss fuq pushes lejn `main`: `ci.yml` u `quality.yml` jitħaddmu fuq push
biss għal `main` u `omni-queue/**`, il-pass huwa `continue-on-error` fuq kandidat ta' omni-queue,
u Release-Green jirreġistrah bħala oġġett DRIFT, li qatt ma jiftaħ base-red. Għalhekk qabel `main`, release
li jaqbeż il-limitu ma jimblokka xejn: żewġ PRs li kull wieħed iżid twissija waħda ma' bażi ta' 5 jgħaddu,
u r-release jilħaq 7 mingħajr kontroll aħmar, biss bil-`::warning` fuq PRs aktar tard. L-għażla volontarja
`validate-release-green.mjs --codeql-hard` (mitfija b'mod awtomatiku; deċiżjoni tas-sid) tagħmel għadd imkejjel
li jaqbeż il-limitu HARD, u għalhekk tiftaħ il-kwistjoni base-red li żżomm l-merges. Kejl maqbuż jibqa' DRIFT.
Li tixgħelha f'`nightly-release-green.yml` jeħtieġ ukoll `security-events: read` u
`GH_TOKEN` fuq il-pass ta' validazzjoni. Mingħajrhom ir-ratchet jinqabeż u l-oġġett jirrapporta "not
measured".

L-ambitu ta' release jaqra **l-istat tar-repo, aġġornat skont skeda — mhux għal kull PR.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` jirrapporta
`state: configured`, `schedule: weekly`: skan tal-default-setup ta' GitHub, mhux analiżi għal kull push.
Konsegwenza: wara li jingħaqad PR li jirranġa t-twissijiet, l-ambitu ta' release jibqa' jaqra l-għadd l-antik u ogħla
sakemm jitħaddem l-iskan skedat li jmiss. Il-PRs miftuħa jiġu evalwati fl-ambitu tal-PR, għalhekk l-għadd skadut ta' release ma jagħmilhomx ħomor aktar.

**Aġġornament manwali**: `gh workflow run codeql.yml --ref release/vX.Y.Z` jerġa' jħaddem l-
analiżi u jerġa' jippubblika t-twissijiet fi ftit minuti. Aqra `.github/workflows/codeql.yml`
l-ewwel — il-header tiegħu jispjega li huwa `workflow_dispatch`-only **għax jikkonflitti ma'
"setup default" ta' GitHub** (`CodeQL analyses from advanced configurations cannot be
processed when the default setup is enabled`). Ir-restawr tat-triggers `push`/`pull_request`/
`schedule` jeħtieġ **azzjoni tas-sid l-ewwel**: Settings → Code security →
CodeQL: Default → Advanced. Żidx trigger `schedule:` mingħajr dik il-bidla — dan
joħloq biss runs li jfallu.

**Issikka l-linja bażi wara li jonqos l-għadd** — `node scripts/check/check-codeql-ratchet.mjs
--update` jikteb l-għadd imkejjel il-ġdid f'`quality-baseline.json` →
`metrics.codeqlAlerts.value`, sabiex ir-ratchet ma jippermettix b'mod sieket regressjoni lura
għal-limitu l-antik. Eżempju maħdum (2026-09-02/03): PR #12502 irranġa 7 twissijiet reali
(13 → 6 miftuħa mkejla); PR #12530 issikka l-linja bażi ffriżata minn 11 → 6 biex taqbel; is-6
li kien fadal imbagħad ġew miċħuda b'ġustifikazzjoni għal kull twissija sa 0 miftuħa.

**Iċ-ċaħdiet huma deċiżjoni tal-operatur (Regola Iebsa #14)** — qatt tiċħad twissija ta' CodeQL
mingħajr ma tirreġistra l-ġustifikazzjoni teknika fil-kumment taċ-ċaħda: `won't fix` għal
rekwiżit ta' protokoll upstream, `used in tests` għal fixture tat-test, `false positive`
għal sanitizer li CodeQL ma jistax jara (preċedent: `docs/security/ERROR_SANITIZATION.md`).

---

## Politika tal-Ipprovar mill-Ġdid tat-Testijiet (WS5.4, v3.8.49)

L-ipprovar mill-ġdid isir għal kull runner, u qatt bħala politika ġenerali globali — politika ġenerali ta’ pprovar mill-ġdid tittrasforma regressjonijiet reali f’fallimenti intermittenti inviżibbli:

| Runner           | Politika                                                                                                                                                              | Għaliex                                                                                                                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` f’CI biss, b’`trace: on-first-retry`                                                                                                                     | Il-ħin tal-browser/network huwa ġenwinament nondeterministiku; kwalunkwe pprovar mill-ġdid bi trace jittrasforma falliment intermittenti f’artefatt li jista’ jiġi djanjostikat |
| Vitest           | L-EBDA pprovar mill-ġdid globali. Test ippruvat li jfalli b’mod intermittenti jikseb pprovar mill-ġdid espliċitu għal kull test (viżibbli fid-diff, u rivedut fil-PR) | Iżomm il-lista ta’ kwarantina fir-repożitorju, u qatt opaka                                                                                                                     |
| node:test (unit) | L-EBDA pprovar mill-ġdid, qatt                                                                                                                                        | Test unitarju li jfalli b’mod intermittenti huwa bug fit-test — irranġah, terġax tħaddmu mill-ġdid                                                                              |

L-SLOs fil-mira ladarba t-telemetrija tal-fallimenti intermittenti tkun disponibbli (WS5.2/5.3): rata ta’ fallimenti intermittenti ta’ <1% għal kull test
(limitu ta’ “irranġah issa”), rata ta’ suċċess ta’ ≥95% għal kull pipeline. Valuri ta’ referenza tal-industrija —
ikkalibrahom mill-ġdid skont il-kejl tagħna stess.

## Devjazzjoni tar-Ratchet fil-Livell tar-Release (WS5.5, v3.8.49)

Meta ratchet (daqs tal-fajl, kumplessità, twissijiet tal-eslint) jirrigressa fit-tip PUR tar-release
— jiġifieri l-KOMBINAZZJONI tal-merges ikkawżat ir-rigressjoni, u l-ebda PR waħdu ma jirriproduċi
r-rigressjoni fuq il-branch tiegħu stess — ir-responsabbiltà għat-tiswija hija tal-**kaptan tar-release, darba biss, fuq
il-branch tar-release**: ippreferi estrazzjoni/refactor; erġa' stabbilixxi l-baseline biss b'entrata ta'
ġustifikazzjoni ddokumentata. Qatt titfa' devjazzjoni kkawżata mill-kombinazzjoni fuq PR ta' kontributur, u qatt
terġa' tistabbilixxi l-baseline għal kull PR (dan jaħbi rigressjonijiet reali). L-ewwel iddistingwi: irriproduċi
l-istatus aħmar fuq it-tip pur f'worktree ta' prova qabel tassumi li l-PR tiegħek ikkawżah.

## Fajls i linji bażi derivati (miktuba fir-rilaxx)

Pjan 2026-11-13 ("in-numri u t-testi derivati jiġu solvuti biss fir-rilaxx"): PR ta' funzjonalità jibdel
is-**sors** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, il-katalgu tal-ħiliet, il-katalgu tal-livell b'xejn, u speċifikazzjoni e2e ġdida. Ma jiġġenerax mill-ġdid il-fajls ikkalkulati minn dak is-sors, u ma jdaħħalx titjib imkejjel f'linja bażi. Dawk il-fajls jinkitbu mill-ġdid darba, mill-aġġornament tar-rilaxx (`release:refresh-derived`) jew minn PR ta' aġġornament ta' kull lejl. Qabel dan, kull PR aħwa kien iġorr il-kopja tiegħu ġġenerata mill-ġdid u kien jidħol f'kunflitt mal-merge li jmiss (2026-11-13: 30 minn 321 PR miftuħa kitbu mill-ġdid `PROVIDER_REFERENCE.md`, u 26–28 kitbu mill-ġdid id-dijagrammi tar-README).

**Il-kontroll.** `check:pr-derived-paths` (job `pr-test-policy`) ifalli PR ta' funzjonalità li jmiss fajl ta' familja f'`config/quality/derived-paths/`:

| Familja     | Fajls                                                                                                                                                                                                                                                                     | Miktuba mill-ġdid minn                                                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; it-tnax-il SVG iġġenerati tar-README; `skills/*/references/**`; il-fajls `SKILL.md` li m'għandhomx blokka personalizzata | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (bil-lejl), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                         | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                      |

Il-kittieba (`release/v*`, `chore/derived-*`, u `chore/bank-ratchet-*` għal-linji bażi) huma eżentati; hekk ukoll PR li jibdel familja waħda biss flimkien mal-kumpanji tagħha (għal `generated`: l-iskripts tal-ġeneratur, it-testijiet tagħhom, l-inputs tal-ħiliet tal-aġent — `src/shared/constants/agentSkills.ts`, id-dokumentazzjoni miktuba bl-idejn f'`skills/**`, `docs/openapi.yaml` — u `changelog.d/**`), pereżempju bidla fit-tqassim tal-eroj flimkien mal-SVG tagħha ġġenerata mill-ġdid, jew soluzzjoni għall-ħiliet li t-test tagħha jaqra l-fajls `SKILL.md` iġġenerati mill-ġdid. `SKILL.md` bi blokka `<!-- skill:custom-start -->` miktuba bl-idejn mhuwiex fil-familja: il-blokka personalizzata tiegħu tibqa' editabbli ħdejn funzjonalità.

It-tindif tal-orfni lanqas ma jiġi vvalutat mill-familji: PR jista' jħassar `docs/i18n/<locale>/<doc>` meta l-bażi tal-merge kellha dik il-mera u `<doc>` ma għadux jeżisti fil-head tal-PR, u jista' jeditja `.i18n-state.json` biss biex ineħħi dawn id-dokumenti minn `sources`. Il-kontroll jelenka dawk il-fajls taħt `orphan-cleanup`. It-tħassir tal-mera ta' dokument li għadu jeżisti jibqa' ksur: l-ebda pipeline oħra ma ssegwi dak l-istat, u l-mirja ta' `llm.txt` u `CHANGELOG.md` għandhom il-kittieba tagħhom.

**Il-kontrolli, skont il-modalità tal-gate** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                                   | `pr` (feature PR, queue batch)                                                                                                                                                                                                              |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | kull ħila trid tkun ugwali għall-output tal-ġeneratur                                           | il-ħiliet biss li t-test iġġenerat tagħhom (barra mill-blokka personalizzata) jew `references/` jiġu editjati mill-PR; inkella `SKIP reason=pr-mode`                                                                                        |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | kull SVG għandu jkun ugwali għall-ġeneratur tiegħu; kull spec għandu jkollu entrata tat-timings | biss l-artifacts li l-PR jeditja; il-bqija `SKIP reason=pr-mode`; mingħajr bażi tad-diff → kull artifact jiġi ġġudikat (fail-closed)                                                                                                        |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | kull SVG                                                                                        | SVG biss li l-PR jeditja, meta l-bażi tiġi solvuta; il-checkout superfiċjali tal-PR ta' `test-unit` m'għandux bażi, għalhekk hemmhekk it-test jaqbeż b'`SKIP reason=base-unresolved` u `check:generated-artifacts` jieħu f'idejh il-paragun |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | kull spec għandu jkollu entrata                                                                 | l-istess regola bħat-testijiet tal-SVG (spec ġdid jitħaddem bil-piż medjan)                                                                                                                                                                 |
| `check-quality-ratchet.mjs --require-tighten`                               | titjib mhux irreġistrat ifalli (sakemm ma jkunx `_policy`)                                      | it-titjib jiġi rrappurtat, qatt ma jikkawża falliment; rigressjoni xorta tikkawża falliment                                                                                                                                                 |

Il-modalità Release iżżomm il-verdetti, il-kodiċijiet tal-ħruġ u l-messaġġi li dawn il-checks kellhom qabel il-qsim; tiżdied l-iktar linja waħda, li ssemmi l-modalità solvuta (`[agent-skills-sync] mode=release (auto: local run)`).  
It-testijiet jaqbżu permezz tal-għażla `{ skip: releaseOnlyUnlessTouched(...) }` ta' node:test, li `check:test-masking` jelenka fi blokka ta' rapport biss (la hija `.skip(` u lanqas `{ skip: true }`, għalhekk ma tgħoddx bħala skip iebes). `check:generated-artifacts` jitħaddem fejn il-bażi tista' tiġi solvuta: fil-job `lint` (`fetch-depth: 0`), immedjatament wara `check:agent-skills-sync`. Lokalment, `npm run check:generated-artifacts -- --mode=pr` juri x'jiġġudika dak il-pass fuq PR. Il-kontroll inkroċjat tat-total tal-fornituri ta' `check:docs-counts` ("Provider reference total (doc vs live modules)") jagħmel parti mill-gate tal-għadd u jsegwi l-modi tiegħu stess.

Mhux f'familja, apposta: fajls tal-politika deċiżi min-nies (`gate-manifest.json`, il-listi ta' permessi, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) u limiti massimi li PR ta' karatteristika jista' jkollu jeditja flimkien mal-kodiċi (`quality-baseline.json` metric entries, il-baselines tat-typecheck/daqs tal-fajls/komplessità, `eslint-suppressions.json` — imnaqqsa mit-tħaddim ta' ESLint tal-pre-commit meta PR jirranġa ksur iffriżat). `src/i18n/routeNamespaces.generated.json` huwa wkoll iġġenerat iżda jibqa' fil-PRs tal-karatteristiċi: l-app timportah waqt ir-runtime, għalhekk ma jistax jistenna refresh.

## Kif Jiġu Bankjati t-Tnaqqisiet tar-Ratchet — id-direzzjoni 'l isfel (#8584)

Ir-ratchet huwa awtomatiku biss bin-nofs, u huwa n-nofs il-ħażin. **Li tgħolli** limitu huwa
editjar manwali tal-JSON li jieħu għaxar sekondi u huwa l-aktar mod veloċi biex tiżblokka PR aħmar.
**Li tbaxxi** limitu jeħtieġ li xi ħadd iħaddem `--update` u jagħmel commit tar-riżultat — u sakemm
daħal il-job `bank-ratchet-shrinks`, l-ebda workflow ma kien iħaddmu. Il-konsegwenza mkejla
(2026-07-25): 18-il fajl iffriżat diġà kienu fil-limitu l-ġdid ta' 800 linja għal kull fajl jew taħtu, bl-agħar wieħed
f'132× (`src/shared/validation/schemas.ts`, 19-il linja b'limitu ta' 2,523); il-limitu massimu
tal-kumplessità mexa `1794 → 2169` tul ~37 nota ta' stabbiliment mill-ġdid tal-baseline b'tnaqqis wieħed eżatt
(−1); u "issikka permezz ta' `--update` fiċ-ċiklu li jmiss" inkiteb 31 darba u ġie rrispettat
darba. Limitu li jibqa' jeżisti wara l-kodiċi li ġġustifikah jikkonverti fis-skiet kull
dekompożizzjoni kompluta f'konċessjoni għat-tkabbir għal min imiss li jeditja l-fajl.

`nightly-release-green.yml` → il-job **`bank-ratchet-shrinks`** jagħlaq dak iċ-ċiklu:

|             |                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| Jaħdem fuq  | `schedule` (3×/jum) + `workflow_dispatch` — deliberatament **mhux** `push`                                          |
| Ikejjel     | l-ogħla `release/vX.Y.Z`, bl-istess riżoluzzjoni + protezzjoni kontra l-injezzjoni bħal `release-green`             |
| Jikteb      | `check:file-size --update` u `check:complexity-ratchets --update` (it-tnejn inaqqsu biss minħabba d-disinn tagħhom) |
| Jivverifika | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                            |
| Jibgħat     | PR wieħed dejjem aġġornat kontra l-branch tar-release — aġġornat bil-forza, qatt ripetut bħala spam                 |

L-ibbankjar isir f'lottijiet minflok ma' kull push għax m'għandu l-ebda rekwiżit ta' latenza (tnaqqis
ibbankjat fi żmien 8 sigħat huwa aċċettabbli), filwaqt li eżekuzzjoni għal kull merge terġa' tibni l-branch tal-PR ripetutament
waqt kampanji ta' merge u tħallas għal passaġġ sħiħ tal-ESLint kull darba. Id-detezzjoni tibqa' ssir fuq
push (`release-green`); l-ibbankjar biss isir f'lottijiet.

### Il-verifikatur tas-sigurtà

Il-job jikteb fil-baselines mingħajr superviżjoni, għalhekk `verify-ratchet-bank.mjs` huwa dak li jagħmel
dan aċċettabbli. Huwa jqabbel id-differenzi tas-siġra wara `--update` ma' `HEAD` u **jwaqqaf il-job
qabel ma jeżisti kwalunkwe commit** — mingħajr ma jiftaħ PR — sakemm kull bidla ma tkunx waħda minn dawn:

- entrata numerika `frozen` / `testFrozen` **imnaqqsa** jew **imneħħija**
- `complexity-baseline.json` → `count` **imnaqqas**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **imnaqqas**

Kull ħaġa oħra tfalli: li tgħolli numru, iżżid entrata, tibdel `cap`/`testCap`, jew
tħassar/tikteb mill-ġdid nota `_rebaseline_*` (dawk in-noti huma r-rekord tal-awditjar ta' għaliex jeżisti kull
limitu massimu u huma maħżuna fl-istess oġġett `frozen` bħall-entrati tal-fajls).
Bot li jista' jgħolli limitu jkun strettament agħar mill-istatus quo. Protezzjoni kontra r-rigressjoni:
`tests/unit/verify-ratchet-bank.test.ts`.

Il-job qatt ma jagħmel push lejn `release/*` — bniedem jagħmel merge tal-PR, għalhekk kejl ħażin
ma jistax jidħol mingħajr rieżami.

## Politika tal-lista ta' permessi

Kull bieb li ma jistax ifalli fuq vjolazzjonijiet pre-eżistenti juża lista ta' permess iffriżata (eż., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Il-politika hija:

**Waħħal il-kawża ewlenija; uża l-lista ta' permessi biss meta l-vjolazzjoni tkun teżisti minn qabel u ma tistax tiġi ffissata fl-istess PR.**

Meta żżid dħul għal lista ta' permessi:

1. Inkludi kumment mal-ġustifikazzjoni.
2. Irreferi għall-kwistjoni tat-traċċar (eż., `// #3498 — Phase 2 feature, not yet implemented`).
3. Neħħi l-iskrizzjoni fl-istess PR li tiffissa l-ksur — dħul qadim li ma jibqax trażżan vjolazzjoni attiva hija nnifisha difett (6A.3 stale-enforcement se tfalli l-gate fuq dħul orfni fil-lista ta' permessi ladarba jiġi implimentat).

Do** le** żid entrati tal-lista ta' permessi biex it-testijiet jgħaddu aktar malajr. Xatba aħdar b'lista ta 'permessi li qed tikber hija sens falz ta' kwalità.

### Meta gate jonqos fuq PR tieghek

1. **Aqra bir-reqqa l-output tal-bieb** — jgħidlek eżattament liema fajl jew simbolu kiser ir-regola.
2. **Waħħal il-ksur** — l-biċċa l-kbira tal-gradi huma kontrolli tas-sistema tal-fajls deterministiċi li jgħaddu hekk kif il-kodiċi huwa korrett.
3. **Jekk il-ksur ikun pre-eżistenti** (jiġifieri, ma daħħalhiex imma l-bieb issa jkopriha): żid entrata tal-lista ta' permessi b'kumment ta' ġustifikazzjoni u kwistjoni ta' traċċar.
4. **Jekk il-bieb huwa ratchet** (kopertura, twissijiet ESLint, duplikazzjoni, kumplessità): il-bidla tiegħek għamlet il-metrika agħar. Waħħal il-kwistjoni sottostanti, jew (rari) ħaddem `npm run quality:ratchet -- --update` jekk il-bidla hija intenzjonata u d-degradazzjoni metrika hija aċċettabbli — iżda ddokumenta għaliex fid-deskrizzjoni PR.
5. **Xtiebi ta' konsulenza** (`continue-on-error: true`) huma informattivi — ma jimblukkawx merge imma jidhru fis-sommarju CI. Waħħalhom xorta waħda.

---

## Żieda ta' Gate Ġdid

1. Oħloq `scripts/check/check-<name>.mjs` (jew `.ts`). Il-gates tal-politika joħorġu b'0/1.
   Gates tat-tip ratchet joħorġu metrika lejn `quality-metrics.json` permezz ta' `collect-metrics.mjs`.
2. Żid `"check:<name>": "node scripts/check/check-<name>.mjs"` ma' `package.json`.
3. Qabbdu f'`.github/workflows/ci.yml` taħt il-job xieraq
   (politika → `lint` jew `docs-sync-strict`; ratchet → `quality-gate`).
4. Jekk ikollu lista ta' permessi, applika `reportStaleEntries()` minn
   `scripts/check/lib/allowlist.mjs` sabiex l-entrati skaduti jiġu identifikati awtomatikament.
5. Ikteb test f'`tests/unit/build/` li jkopri l-loġika ta' identifikazzjoni tal-gate.
6. Aġġorna dan id-dokument (żid ringiela mat-tabella tal-job rilevanti).

---

## Għodod għall-aġenti: LSP-in-the-loop (opt-in)

Lil hinn mill-gates tas-CI, OmniRoute jipprovdi scaffold **opt-in** `agent-lsp`
(`.mcp.json` fil-livell tal-proġett, Fażi 7 Kompitu 15). Oħloq `.mcp.json`
biex tesponi server tal-lingwa TypeScript lill-aġenti tal-ipprogrammar, sabiex isolvu s-simboli /
id-dijanjostiċi **qabel** jiktbu l-code — għodda komplementari ta' kompilazzjoni qabel dikjarazzjoni għal
`typecheck:core` li tnaqqas l-iżbalji ta' "simboli vvintati" mis-sors tagħhom. Intenzjonalment
ma jitgħabbiex awtomatikament (int tagħżel u tivverifika l-bridge MCP↔LSP); entrata difettuża tirreġistra biss
żball ta' konnessjoni u qatt ma tinterrompi s-sessjonijiet.

---

## Backlog tar-Razzjonalizzazzjoni (reviżjoni ROI — Fażi 9 Mewġa 3)

Dan l-inventarju ġie rikonċiljat ma’ `ci.yml` fis-2026-06-17 (il-verżjoni preċedenti ma kinitx tinkludi
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Reviżjoni ROI tas-sett rikonċiljat
identifikat il-kandidati għar-razzjonalizzazzjoni li ġejjin. **L-għaqdiet huma bidliet mekkaniċi fis-CI; it-tibdiliet/l-abbanduni huma deċiżjonijiet ta’ politika riżervati għall-operatur.** S’issa ma ġie applikat xejn minn hawn taħt.

**Mhux dokumentati wkoll hawn fuq** (konsultattivi, b’sinjal dgħajjef): ix-xogħol `docs-lint`
(markdownlint + Vale, ix-xogħol kollu `continue-on-error`) u l-flussi tax-xogħol standalone tal-iskanners
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` jinsab fi
`quality-baseline.json` iżda mhuwiex ikkonnettjat ma’ ratchet li jimblokka f’`ci.yml` — il-metrika bħalissa hija orfni.

### Għaqda / deduplikazzjoni (mekkanika, riskju aktar baxx)

Kull kandidat ġie vvalidat mal-istat attiv tal-gates fis-2026-06-17 (afda iżda vverifika);
diversi għaqdiet “ovvji” irriżultaw li kienu jaħbu dejn u **mhumiex inserimenti diretti nodfa**.

- **`check:docs-sync` jaħdem darbtejn** — standalone fix-xogħol `lint` u għal darb’oħra ġewwa `check:docs-all` (`docs-sync-strict`) u l-hook pre-commit ta’ husky. ✅ **LLEST** — tneħħiet l-invokazzjoni standalone ta’ `lint`.
- **L-iskannjar tas-CVE** — ❌ **MHUX għaqda nadifa.** `audit:deps` jimblokka avviżi ta’ severità għolja u kritika (fuq runs mhux PR u fuq pull requests li jbiddlu manifest tad-dipendenza) u awditi mhux kompluti fil-ħames lockfiles kollha. `check:vuln-ratchet` (osv) ifalli fuq _rigressjoni_ meta mqabbel mal-baseline check-in u jirrifjuta kejl nieqes meta meħtieġ. Żomm it-tnejn biex jinżamm il-limitu fiss tas-severità ta’ npm, irċevuti indipendenti tal-awditjar tal-pakketti, u l-kontroll tal-baseline ta’ OSV.

### Eċċezzjonijiet għall-avviżi tad-dipendenzi

`config/quality/dependency-audit-exceptions.json` fih l-avviżi li `audit:deps` u
`check:vuln-ratchet` iwarrbu sakemm ma tistax tidħol soluzzjoni (`scripts/lib/dependency-audit-exceptions.mjs`).
Entrata ssemmi pakkett taħt verżjoni waħda, l-IDs GHSA li tkopri, il-ġenituri dev
permessi li jeħtieġuh, `expiresAt`, issue ta’ traċċar u r-raġuni. Entrata tapplika biss meta:

- kull kopja tal-pakkett taħt is-soluzzjoni f’dak il-lockfile tkun `dev: true` u meħtieġa biss mill-ġenituri dev elenkati (mogħdija ta’ produzzjoni tikkawża li l-gate tfalli);
- l-avviż ikun elenkat u mhux kritiku (avviż ġdid jew kritiku xorta jimblokka);
- ma jkunx skada, u r-rilaxxi l-aktar reċenti f’`retireWhenLatest` għadhom ma jiddependux fuq il-major fiss.

Iż-żieda jew l-estensjoni ta’ entrata hija deċiżjoni tas-sid. Entrata kurrenti: `tar` taħt 8.0.0 (#21921).

- **Sejbien taċ-ċikli** — ✅ **LLEST** (#15159 G-01/G-02). It-test l-antik hawnhekk kien isejjaħ lil `check:cycles` il-gate “aħdar u kkurat” u jiġġustifika li jinżamm jimblokka minħabba li `check:circular-deps` (dpdm) kien jirrapporta 91 ċiklu. Dak l-aħdar kien **aħdar falz**: `check:cycles` skannja 5 subdirettorji (450 fajl), qabad biss `import|export … from` statiċi, u neħħa kull speċifikatur `@/` u `@omniroute/open-sse/`, għalhekk ma setax jara ċ-ċikli ta’ import dinamiku + alias li kienu jiddominaw ir-repo. Irranġat: il-gate issa jimxi fuq `src` + `open-sse` (5023 fajl), jiġbor l-ispeċifikaturi mill-AST ta’ TypeScript (għalhekk `import("…")` jgħodd u `typeof import("…")` fil-pożizzjoni tat-tip ma jgħoddx), u jsolvi `paths` ta’ tsconfig. Isib **14** ċiklu, mhux 0. Peress li 14-il ċiklu eżistenti minn qabel ma jistgħux jiġu rranġati f’PR tal-gate, `check:cycles` issa huwa **ratchet** (`--ratchet`, limitu `metrics.cycles.value = 14` f’`quality-baseline.json`, `direction: down`) — jimblokka kwalunkwe _rigressjoni_ u l-għadd jista’ jonqos biss. Is-CI iħaddem `npm run check:cycles:ratchet`. It-tnaqqis gradwali jimxi ma’ **A-01**. `check:circular-deps` (dpdm) jibqa’ konsultattiv bħala t-tieni opinjoni usa’.
- **Il-kumplessità** — ✅ **LLEST** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): mixja waħda ta’ ESLint, tgħodd skont ruleId sabiex il-baselines ċiklomatiku + max-lines u konjittivi jibqgħu indipendenti; `check:complexity` / `check:cognitive-complexity` individwali jibqgħu għal `--update` lokali.
- **Kontra l-alluċinazzjoni ta’ `/api`** — ✅ **LLEST** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): inventarju FS wieħed ta’ `src/app/api`, openapi-routes + docs-symbols għadhom jirrapportaw b’mod indipendenti; l-individwi jibqgħu għal runs lokali.
- **`check:node-runtime` jaħdem fi 11-il xogħol** — ⚠️ **ROI baxx.** Kull wieħed juża runner separat u l-kontroll jieħu <1s; l-iffrankar totali huwa ta’ madwar 10s, bi telf ta’ guard irħis għal kull xogħol. Mhuwiex ta’ min jagħmel dan it-tibdil kollu.
- **`typecheck:noimplicit:core` fuq il-lint tas-CI** — ✅ **tneħħa mix-xogħol lint** (kien konsultattiv `continue-on-error`); il-wiċċ tat-tip li jimblokka huwa `typecheck:core` + `check:type-coverage`. L-iskript lokali nżamm.

### Aqleb / iddeċiedi (politika tal-operatur)

- `check:openapi-security-tiers` (konsultattiv) — ❌ **Ma jistax jinqaleb b’mod nadif.** Joħroġ 0 iżda jwissi li diversi rotot `traffic-inspector` taħt `LOCAL_ONLY_API_PREFIXES` m’għandhomx l-annotazzjoni `x-loopback-only: true`. L-infurzar tiegħu jeħtieġ li l-ewwel jiżdiedu dawk l-annotazzjonijiet ma’ `openapi.yaml`.
- `typecheck:noimplicit:core` (konsultattiv) — fil-biċċa l-kbira huwa assorbit mir-ratchet li jimblokka `check:type-coverage`. Aqilbu għal ratchet jew neħħi t-tieni pass redundanti ta’ `tsc`.
- `test:vitest:ui` (issa **jimblokka**) — il-fallimenti eżistenti minn qabel huma esklużi b’mod espliċitu f’`vitest.config.ts` b’kummenti ta’ traċċar `// #8618`; fallimenti ġodda jfallu x-xogħol.
- `check:secrets` (gitleaks, ratchet li jimblokka ffriżat fuq 3 pożittivi foloz dokumentati) — ħalli l-allowlist tat-3 tilħaq 0, jew iddegradah għal konsultattiv. Jikkoinċidi ma’ secret-scanning nattiv ta’ GitHub + `check:public-creds`.
- `check:pr-evidence` (jimblokka, ifittex fil-proża tal-korp tal-PR) — riskju għoli ta’ pożittivi foloz; jekk jitneħħa jdgħajjef l-infurzar ta’ Hard Rule #18, għalhekk din hija deċiżjoni ġenwina ta’ politika.
- `semgrep` (standalone konsultattiv) — jikkoinċidi ma’ CodeQL għall-familji OWASP; ikkonnettja l-baseline tiegħu ma’ ratchet jew neħħih.

## Dokumentazzjoni Relatata

- Supply-chain (provenjenza, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — key-set parity gate

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`). Iqabbel is-sett taċ-ċavetta tal-weraq ta 'kull `src/i18n/messages/<locale>.json` ma `en.json` u jfalli fuq kwalunkwe werqa assenti jew żejda, irrispettivament minn meta ġiet miżjuda ċ-ċavetta. `__MISSING__:` placeholders jgħoddu bħala preżenti (il-kontenut tagħhom huwa n-negozju tal-bieb tal-proporzjon). Hija l-kompliment assolut taż-żewġ gradi diff-based/percentage : `check-ui-keys-coverage` jinforza art ta' 80 % għal kull lokal (43 ċwievet assenti minn ~ 13,000 għadhom jinqraw 99.7 %) u `check-new-key-coverage` jiġġudika biss iċ-ċwievet li PR iżid maż `en.json`. Lott tal-lokal huwa ġġenerat mill- `en.json` tal-ġurnata li tinqata' l-fergħa tagħha u tittraduċi għal jiem filwaqt li l-bażi tibqa 'żżid iċ-ċwievet; il-lott PR ma jżid l-ebda ċavetta innifsu, għalhekk iż-żewġ aħwa baqgħu siekta meta l-lott 1 (#13044) niżel 43 ċwievet qasir f’disa’ lokali u l-lott 2 (#13660) 10 ċwievet qasir fi tmienja (2026-09-15). Waħħal aħmar bi `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; werqa `extra` tfisser li s-sors niżelha — `sync-ui-keys` qatraha (`--prune-extra`, id-default). `--warn` rapporti bla ma jonqsu. `--catalog=cli` imexxi l-istess paragun fuq `bin/cli/locales` (`npm run i18n:check-keys:cli`); iż-żewġ passi jgħixu fl-impjieg `i18n-ui-coverage`. Il-verifika assoluta hija l-modalità tar-rilaxx biss: karatteristika PR tara `SKIP reason=pr-mode` u l-iffissar taħdem fl-aġġornament tar-rilaxx jew mewġa ta 'traduzzjoni, qatt f'karatteristika PR; PR li jibdel il-katalgi tal-lokal għandu kull wieħed minnhom iġġudikat kontra l-bażi tal-għaqda minflok (ara "Żewġ modi" taħt xogħol `i18n-ui-coverage`).

#### `check-new-key-coverage` — new-key i18n gate

Aħwa `check-ui-value-drift`. Dak jaqbad valur Ingliż li kien** miktuba mill-ġdid** filwaqt li t-traduzzjonijiet tagħha tħallew lura; dan jaqbad ċavetta Ingliża li kienet** miżjud** filwaqt li xi lokali qatt ma rċevewh.

`check-ui-keys-coverage` ma tistax tara din il-klassi: tinforza perċentwal ta' livell għal kull lokal, u ħdax-il ċavetta assenti minn ~ 13,000 iħalli kopertura f'99.9%. Persentaġġ għal kull lingwa ma jistax jesprimi "din il-karatteristika mibgħuta mhux tradotta" — karatteristika sħiħa tista' tinżel f'lokal ġdid mingħajr test u qatt ma tmexxi n-numru.

L-inċident li jikkodifika: Il-Fażi 3 tal-Orchestration Canvas ittraduċiet il-ħdax-il ċavetta tagħha fit-42 lokalità li kienu jeżistu dak iż-żmien. Sigħat wara l-lott tal-lingwa tal-UE (#13044) ħa r-repo għal 51 lokal, u d-disa’ ġodda (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) qatt ma rċevewhom. `deepMergeFallback` jissostitwixxi l-Ingliż għal ċavetta assenti, għalhekk il-modalità tal-falliment kienet UI mhux tradotta aktar milli UI — vojta reali, u siekta mill-kostruzzjoni.

Bħal aħwa huwa** diff-konxju** , billi tqabbel l-Ingliż fil-bażi tal-għaqda kontra s-siġra tax-xogħol, għalhekk lakuni pre-eżistenti jibqgħu ffriżati u l-bieb ma kellu bżonn l-ebda migrazzjoni biex jinxtegħel.

**Marker `__MISSING__:<english>` ma jissodisfahx (mill-2026-09-17).** Kien ikun id-differiment dokumentat — ir-runtime jaqa' lura biex jikkoreġi — bl-Ingliż sakemm tmien karatteristika PRs fuq 2026-09-16 żiedu 61 ċavetta u ttimbraw il-markatur fil-65 lokalitajiet kollha minflok ma jittraduċi: dan il-bieb aċċetta kull wieħed, xejn mblokka l- PRs, u l-imblukkar gate r-translation imbagħad fallew il-proporzjoni 3.2 % > 2.5 % + 0.5). Marker issa huwa ġġudikat bħala traduzzjoni assenti. Mod ta 'rilaxx biss mill-2026-11-13: karatteristika PR tara `SKIP reason=pr-mode`, u fuq ir-rilaxx PR (`BASE_REF=origin/main`) il-bieb jiġġudika kull ċavetta li ċ-ċiklu miżjud. Waħħal aħmar fl-aġġornament tar-rilaxx jew mewġa ta 'traduzzjoni ma' `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, jew il-lokalijiet kollha b'mod parallel ma ' `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, jirrifjuta li jibda mingħajr l- `OMNIROUTE_TRANSLATION_*` env). Ċavetta li trid tibqa' bl-Ingliż (isem product/engine/flag ippinjat) tappartjeni `scripts/i18n/untranslatable-keys.json`, qatt wara markatur. `vi` jipprojbixxi l-markers għal kollox (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parked-test gate

Fajl fil-lista `exclude` ta' `vitest.config.ts` huwa test li ma jaħdimx, u qisu kopertura għal min jaqra s-siġra. Tnejn u sittin fajl akkumulaw wara l-kumment `// #8618 — pre-existing failure; remove this exclusion when fixed`. Il-ħarġa #8618 ingħalqet fl-2026-08-11 filwaqt li l-lista li segwiet kibret minn 45 entrata għal 62, kull waħda ġdida wiret kumment li jindika kwistjoni mejta. Meta l-lista kienet finalment imkejla fajl b'fajl (#13204),** 51 mit-62 għaddew kontra s-siġra attwali mingħajr ebda bidla fis-sors** .

Il-bieb jeħtieġ kull esklużjoni li tissolva għal fajl reali biex (a) issemmi kwistjoni ta 'traċċar u (b) tidher `config/quality/vitest-exclusions.json` bl-istatus imkejjel tagħha, għalhekk iż-żieda ta' waħda hija diff revedibbli f'fajl iddedikat aktar milli linja waħda aktar f'firxa ta '60 dħul. Deliberatament ma jerġax iwettaq it-testijiet esklużi — li jiswa ~ 10 minuti u jappartjeni għal xogħol perjodiku; l-inventarju jirreġistra meta kull wieħed tkejjel l-aħħar.
