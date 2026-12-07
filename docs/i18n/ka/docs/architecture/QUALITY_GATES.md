# Quality Gates Reference (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

ეს დოკუმენტი OmniRoute-ში CI-ის ხარისხის ყველა ბარიერის ავტორიტეტული ცნობარია.
იგი აღწერს თითოეულ ბარიერს, რას ამოწმებს ის, რომელ CI დავალებაში სრულდება, იყენებს თუ არა
ეტალონის ეტაპობრივი გამკაცრების ან ჩაბარება/ჩავარდნის პოლიტიკას და ბლოკავს თუ არა აგებას, თუ მხოლოდ სარეკომენდაციო ხასიათი აქვს.

მოკლე შეჯამებისა და დაშვებული გამონაკლისების სიის პოლიტიკისთვის იხილეთ სექცია „Quality Gates & Ratchets“
ფაილში `AGENTS.md`. იმავე სისტემის კრიტიკული შეფასების, სიმწიფის კლასიფიკაციისა და კონკრეტულ ხელსაწყოებზე დამოუკიდებელი
გამეორების გეგმისთვის იხილეთ
[ხარისხის ბარიერების სახელმძღვანელო](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Gate-ის ინვენტარი და შესრულების პროფილები

### კანდიდატის მიღება

CI და Quality Gates-ის workflow-ები თითოეული გასცემს სტაბილურ გადაწყვეტილებას: `Gate / CI` და
`Gate / Quality`. მათი ვერსიონირებული მიღების პოლიტიკა ყველა upstream job-ს აუცილებელ ან
სარეკომენდაციოდ ასახელებს. შესაბამისმა აუცილებელმა job-მა წარმატებით უნდა დასრულდეს:
დაკარგული, გაუქმებული, გამოტოვებული, მოლოდინის რეჟიმში მყოფი და უცნობი შედეგები PASS-ს ვერ
დაადასტურებს. მოქმედ docs-only ან catalog-only კლასიფიკაციას შეუძლია code lane შეუსაბამოდ
გამოაცხადოს; კოდის გარეშე PR-ს ამის ნაცვლად ეკისრება `test-doc-pinned` job (პირობა
`pr-without-code`); draft PR მიღებულ კანდიდატად არ ითვლება. `hotfix` იარლიყი მტკიცებულებებს
არ აუქმებს.

ორივე workflow მოიცავს PR-ებს main/release ბრANCHებში, push-ებს `main`-ზე, ხელით გაშვებას
და merge-group მოვლენებს. Push, dispatch და merge-group სრულ შერჩევას ასრულებს. Push-ები
`release/**`-ზე მათ არ იწყებს (2026-10-18): თითოეულმა ცვლილებამ მატრიცა უკვე გაუშვა თავის
PR-ზე, ხოლო გაერთიანებული კომბინაცია Release-Green-ის მოვალეობაა
(`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork-ები და merge group-ები იმ job-ებისთვის,
რომლებიც სხვა შემთხვევაში self-hosted runner-ებს აირჩევდნენ, hosted runner-ებს იყენებს;
გაშვებამდე საკმარისი hosted capacity უნდა გადამოწმდეს.

ჩვეულებრივი PR სწრაფ შერჩევას ასრულებს. მიღების პოლიტიკის `full-code` lane-ები (package
artifact, Electron smoke, Bun SQLite, ecosystem და protocol clients) მხოლოდ Mergify-ის
queue draft-ზე ან სრული გაშვებისას სრულდება:
`gh workflow run ci.yml --ref <branch>`. ინტეგრაციის suite-მა (`test-integration`, ორი
shard) ეს lane-ები 2026-11-28 დატოვა და ახლა ყველა ready code PR-ზე ეშვება: როდესაც ის
მხოლოდ omni-queue batch-ში მუშაობდა, PR, რომელმაც ინტეგრაციის ტესტი გააფუჭა, დამოუკიდებლად
მწვანე იყო, batch-ში კი — წითელი.

Browser E2E-მაც (`test-e2e`, ცხრა shard, პირობა `e2e-surface`) ისინი იმავე მიზეზით
2026-11-29 დატოვა: #21442-მა dashboard modal შეცვალა, საკუთარ CI-ზე E2E გამოტოვა და
omni-queue batch-ში spec ჩავარდა. სრული გაშვება მას მაინც ასრულებს ყველა იმ diff-ისთვის,
რომელიც tests-only არ არის და კოდს შეიცავს. Ready PR მას ასრულებს და `Gate / CI` მას
ითხოვს, როდესაც diff E2E surface-ს ეხება; სხვა PR-ები მას გამოტოვებს. Surface ერთი
classifier-ის შედეგია, `e2eSurface`
(`touchesE2eSurface()` in `scripts/quality/classify-pr-changes.mjs`), რომელსაც job-ის
`if` და მიღების პირობა ორივე კითხულობს. ის კითხულობს, რას ცვლის PR base tip-ის ზემოთ:
იმ merge commit-ის ფაილებს, რომელსაც run checkout-ს უკეთებს, მისი პირველი parent-ის
წინააღმდეგ (`scripts/quality/pr-merge-files.mjs`, გადაცემული `--e2e-surface-from`-ით).
სხვა flags კითხულობს `base.sha..head.sha`-ს, ხოლო PR-ზე, რომელიც base-ს ჩამორჩება, ეს
diff ასევე, შებრუნებული სახით, ჩამოთვლის იმას, რაც branch point-ის შემდეგ base-მა შეცვალა
(#21344, 103 commit-ით ჩამორჩენილი: 8-ის წინააღმდეგ 333 ფაილი). როდესაც merge commit-ის
სიის წაკითხვა შეუძლებელია, `e2eSurface` არის `true`. Surface მოიცავს:

- ინტერფეისს: `ui` change domain-ს (`src/app/(dashboard)/**` და
  `src/shared/components/**`), `src/app/**`-ის დანარჩენ ნაწილს `src/app/api/**`-ის
  გარეშე და route handler-ების გარეშე (dashboard-ის გარეთ არსებული გვერდები, layout-ები,
  `globals.css`, error page-ები) და vendored kit-ს `packages/ui-kit/**`-ში; ყველა
  შემთხვევაში მათი ტესტებისა და დოკუმენტების გარეშე;
- ჩანაწერებს, რომლებზეც ყველა page გადის: `src/proxy.ts` და `src/server/authz/**`
  (authz pipeline წვდომას ყველა page-ზე, მათ შორის `/login`-ისკენ მიმავალ გზაზე, წყვეტს),
  `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react` ან
  `@playwright/test`-ის bump ცვლის app-ს ან suite-ის საკუთარ runner-ს),
  `src/i18n/request.ts` და `src/i18n/routeNamespaces.generated.json`, მათი ტესტებისა და
  დოკუმენტების გარეშე;
- suite-ის საკუთარ ფაილებს: `tests/e2e/**` იქ არსებული `*.test.*` ფაილების გარეშე
  (`ecosystem`, `protocol-clients` და `system-failover` სხვა job-ებს ეკუთვნის;
  Playwright-ის `testMatch` არის `**/*.spec.ts`, ამიტომ ითვლება spec-ები და მათ გვერდით
  არსებული, იმპორტირებული მოდულები), `playwright.config.*`,
  `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json` და
  `scripts/dev/run-next-playwright.mjs` (სერვერი, რომელსაც Playwright იწყებს).

განზრახ გამოტოვებულია, რათა ასეთმა PR-მა E2E spec-ები ჯერ კიდევ omni-queue batch-ში
დააკმაყოფილოს:

- მხოლოდ `package.json`: მისი scripts ხშირად იცვლება და app-ს არ ცვლის (dependency bump
  ასევე ცვლის `package-lock.json`-ს, რომელიც ითვლება);
- `public/**`: static ფაილები, რომლებსაც server უცვლელად აწვდის;
- `src/i18n/messages/**`: catalog-only diff კოდი არ არის, ამიტომ მისთვის E2E job-ისთვის
  საჭირო build არ ეშვება, ხოლო თარგმნის ტალღა release-ს ეკუთვნის;
- shared hooks და stores ამ გზების გარეთ: import graph-ის გარეშე მათი გამყოფი path prefix
  არ არსებობს;
- backend code: `src/app/api/**` და ყველა Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) `src/app/**`-ის სხვა ადგილებში, მაგალითად
  `src/app/a2a/route.ts` და `src/app/healthz/route.ts`. `src/app/(dashboard)/**`-ის
  ქვეშ არსებული handler `ui` domain-ში რჩება.

PR-ები, რომლებსაც ამ პირობის გამო `Gate / CI`-მდე ცხრა shard-ის შესრულება ევალებათ,
surface-ზე არსებული feature PR-ების გარდა:

- release PR `main`-ზე, როგორც კი draft-იდან გამოვა: მისი merge commit მთელი cycle-ის
  ცვლილებებს შეიცავს;
- sync-back PR-ები (`main`-იდან შემდეგ `release/vX.Y.Z`-ში), რომელთა merge-ს interface
  ფაილი ან ზემოთ ჩამოთვლილი ჩანაწერებიდან ერთ-ერთი შემოაქვს;
- robot PR `chore/derived-refresh`-იდან, როდესაც ის ცვლის
  `config/quality/e2e-timings.json`-ს.

თითოეული JSON receipt მიუთითებს checkout-ის SHA-ს, workflow run-სა და attempt-ს.
CLI checkout/event SHA-ს შეუსაბამობას უარყოფს. Workflow-ის ტესტები policy membership-ს
verdict job-ის `needs` სიას აბამს, რათა ახალმა ან წაშლილმა lane-მა ჩუმად ვერ გაქრეს.
Receipts ფარავს საკუთარ workflow-ს და არა publication-ს, deployment-ს ან არსებული
advisory scanner-ის შიდა მექანიზმებს. Branch rules-ში ორივე check name-ის გააქტიურება
ცალკე ადმინისტრაციული ცვლილებაა; ამ job-ების დამატება თავისთავად branch-ს არ იცავს.

### Merge queue

> **2026-11-19: the Mergify merge queue is retired** (მფლობელის გადაწყვეტილებით). `.mergify.yml` აღარ
> განსაზღვრავს რიგს და უარყოფს Mergify-ის ბრძანებებს, რომლებიც pull request-ს აერთიანებს ან
> თავიდან წერს. რელიზის PR-ები ხელით ერთიანდება რეპოზიტორიის ruleset-ის „Require green gates on the active
> release“ (`Gate / CI` + `Gate / Quality`) მიხედვით, სანამ omni-queue live რეჟიმში გაეშვება, ხოლო ამის
> შემდეგ — omni-queue-ის მეშვეობით ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). ქვემოთ აღწერილი Mergify-ის
> draft-ების დამმუშავებელი workflow კვლავ არის `ci.yml`-სა და `quality.yml`-ში, თუმცა Mergify-ის
> draft-ები აღარ იხსნება.

`queue` იარლიყი PR-ს Mergify-ის რიგში (`.mergify.yml`) აგზავნის. Mergify draft PR-ს ხსნის
`mergify/merge-queue/` ბრანჩზე, CI იქ სრულ შერჩევას ასრულებს, ხოლო თავდაპირველი PR ერთიანდება,
როდესაც `Gate / CI`, `Gate / Quality` და `Merge integrity (changelog + generated skills)` წარმატებით გაივლის.

რიგიდან ამოღების შემდეგ push ყოველთვის არ აბრუნებს PR-ს რიგში. მასზე დააკომენტარეთ `@mergifyio queue`.

### PR-ის სათაურისა და ტექსტის რედაქტირება და სამიზნის შეცვლა

`ci.yml`, `quality.yml` და `api-route-typecheck.yml` უსმენენ `pull_request` `edited`
მოვლენას, რომელსაც GitHub ორი განსხვავებული მიზეზით აგზავნის:

- **ბაზის ცვლილება** (სამიზნის შეცვლა, როგორც ეს ყოველი release-freeze-ის დროს ხდება). მოვლენა შეიცავს
  `changes.base`-ს. გაშვება ახალ ბაზაზე head-ს ზუსტად `synchronize`-ის მსგავსად ამოწმებს, საერთო
  კონკურენტულობის ჯგუფში, ამიტომ ძველ ბაზაზე მოძველებულ გაშვებას აუქმებს.
- **სათაურის ან ტექსტის რედაქტირება** (`changes.title` ან `changes.body`, `changes.base`-ის გარეშე). ბოტები
  თითო pull request-ზე რამდენიმეს ასრულებენ: Mergify თავის რიგის შეჯამებას draft-ებში წერს, CodeRabbit — თავის
  შეჯამებას, Blacksmith app კი თავის ქვედა კოლონტიტულს. ასეთ გაშვებას საკუთარი კონკურენტულობის ჯგუფი აქვს
  (`-metadata-edit-<run_id>`), ამიტომ მას არ შეუძლია იმავე head-ზე რეალური გაშვების გაუქმება, ხოლო ყველა
  job გამოტოვებულია, მათ შორის `Merge integrity`-ც. გაშვება სრულდება სტატუსით `skipped`.

`edited` მოვლენა, რომელიც არც ერთ ცვლილებას არ ასახელებს, ყველაფერს ასრულებს.

გამოტოვებულ job-ს მისი არაშეფასებული `name:` გამოსახულება ეწოდება, ამიტომ თითოეულ job-ს, რომლის შემოწმებასაც
მომხმარებელი სახელით კითხულობს (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated
skills)`, `API Route Typecheck`), აქვს გამოსახულებითი სახელი. რედაქტირების გაშვების გამოტოვებული job
საჭირო სახელს ვერასდროს მიიღებს, ხოლო რეალური გაშვების შემოწმება ამ სახელით რჩება ფილიალის წესებისთვის,
Mergify-სა და omni-queue-სთვის უახლესად. საჭირო სახელის მქონე გამოტოვებული შემოწმება ფილიალის წესებისთვის
წარმატებულად იკითხებოდა, Mergify-სთვის კი წარუმატებლად, რის გამოც ერთ შემთხვევაში (2026-11-04) #18961
რიგიდან ამოიღეს. omni-queue არ აძლევს სტატუსით `skipped` დასრულებულ გაშვებას უფლებას, ამ head-ზე რეალურ
გაშვებებს გადაანაცვლოს
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
კონტრაქტი დაფიქსირებულია `tests/unit/ci-mergify-candidate.test.mjs`-სა და
`tests/unit/merge-queue/workflows.test.mjs`-ში.

### შენარჩუნებული მტკიცებულებები acceptance reducer-ში

`scripts/quality/validate-release-acceptance.mjs` მოწოდებულ გეგმასა და მის მანიფესტებს ამცირებს; ის არ
ადგენს, ფარავს თუ არა გეგმა რელიზის სრულ pipeline-ს. მისი ანგარიშები პირდაპირ ადგენს
`releaseAcceptance: false`-ს მაშინაც კი, როდესაც ეს გეგმა `VERIFIED`-ია. `release-acceptance.yml`
workflow კვლავ იყენებს shadow fixture-ებს და არა რეალური build-ის, package-ის, boot-ის ან promotion-ის
ქვითრებს.

CLI მოითხოვს `--evidence-root`-ს შენარჩუნებული მტკიცებულებების დასადასტურებლად. ფაილები განისაზღვრება
როგორც `<evidence-root>/<artifact_id>/<member>` და ჰეშდება SHA-256-ის გამოყენებით. მტკიცებულების გარეშე
PASS ჩანაწერი, დაკარგული ან შეცვლილი ფაილი, სახიფათო ბილიკი ან სიმბოლური ბმული ვერიფიკაციას აფერხებს.
დაკარგული ფაილები არ არის ცარიელი წარმატებული log-ების ეკვივალენტი. არსებული SHA/run/attempt შემოწმებები
დამოუკიდებელი რჩება: ბაიტების დამთხვევა მოძველებულ ქვითარს ვერ გამოასწორებს. ფაილის მთლიანობა არ არის
შესრულების ავთენტურობის ან არტეფაქტის promotion-ის მტკიცებულება.

### სტატიკური სკანირების ინვენტარი

ვერსიონირებული npm-alias ინვენტარი და static-scan-ის წევრობა ინახება
`config/quality/gate-manifest.json`-ში. გაუშვით `npm run check:gate-manifest`, რათა დადასტურდეს
სკრიპტების სახელები და ზუსტი ბრძანებები `package.json`-თან მიმართებით; დამატებები, წაშლები და
ბრძანებების აცდენა ჩავარდება როგორც ლოკალურ hook-ში, ისე CI-ის ცვლილებების კლასიფიკაციის job-ებში.
Alias არ არის workflow job, matrix instance ან test case: ეს რაოდენობები ურთიერთშემცვლელად არ უნდა
წარადგინოთ.

გამოიყენეთ `npm run quality:scan -- --list` ან `npm run quality:scan:fast -- --list`, რათა შესრულების
გარეშე შეამოწმოთ შერჩეული alias-ები. runner იძახებს npm-ის entrypoint-ს, ამიტომ მისი runtime
(მათ შორის Bun, სადაც კონფიგურირებულია) შენარჩუნებულია. მანიფესტში ამ პროფილების გარეთ მყოფი alias-ები
ცალკე გამოძახებადაა ჩაწერილი, ხოლო maintenance ბრძანებები მხოლოდ წაკითხვის რეჟიმის სკანირების
პროფილებში აკრძალულია.

ეს პროფილები მხოლოდ სტატიკურ სკანირებას მოიცავს. ისინი არ ადასტურებს პროდუქტის test-ებს, coverage-ს,
packaging-ს, გარე შემოწმებებს ან კანდიდატის release acceptance-ს სრულად. Workflow-ის დაშვება იყენებს
დაკავშირებულ `config/quality/admission-policy.json`-სა და `scripts/quality/admission-verdict.mjs`-ს.
Release-observer პროფილები ცალკე რჩება; მათი შესაბამისი შემოწმებები და ქვითრები დამოუკიდებლად შეამოწმეთ.
სრული observer-ის სტატიკური ბრძანებები გამოცხადებულია
`config/quality/release-green-static-profile.json`-ში, მათ შორის `audit:deps`, mutation-test-ის შერჩევა
და translation-ის შემოწმებები. loader npm-ის ბრძანებებს ამოწმებს package.json-თან და CI/Quality-ის
მოდელირებულ დეკლარაციებთან მიმართებით; ის აცდენას უარყოფს და shell token-ებს არგუმენტებად არ ასრულებს.
საჭირო scanner-ის SKIP/INCOMPLETE გამოსავალი PASS-ს ვერ ადგენს. პროფილში ჩაწერილია მისი გარე გამონაკლისები
და ის არ ანაცვლებს hosted coverage-ს, test matrix-ებს, package-ის ან deployment-ის მტკიცებულებებს.
ქვემოთ მოცემული პროზაული ინვენტარი საცნობარო მასალაა და არა იმის მტკიცებულება, რომ gate რეალურად
გაეშვა.

სკრიპტები განთავსებულია `scripts/check/`-ში (policy gate-ები) და `scripts/quality/`-ში (ratchet engine).
CI-ის სიმართლის წყაროა `.github/workflows/ci.yml`.

### Release PR-ის სწრაფი გზა (`quality.yml`)

`.github/workflows/quality.yml` ავსებს CI-ს main/release PR-ებზე, push-ებზე `main`-ში,
dispatch-სა და merge ჯგუფებზე. PR-ები იყენებს გზებით გაფილტრულ სწრაფ შემოწმებებს. მუდმივად
გამორთული დუბლირებული build წაიშალა; რეალური build/package/boot შემოწმებები CI-ში რჩება.
Unit suite და vitest მხოლოდ CI-ში ეშვება (`Unit Tests (N/16)` და `Vitest`).

| Job                                              | Scope                                                                                                                                                               | Blocking                |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `Docs Gates (fast-path)`                         | Docs/code PR-ები; API docs refs და docs-all                                                                                                                         | დიახ                    |
| `Fast Quality Gates`                             | Code PR-ები; სტატიკური შემოწმებები, რომლებსაც ci.yml-ის არცერთი job არ ასრულებს, ახალი კოდის ratchet-ები, TS7 ratchet, დავიწყებული sibling ტესტები (სარეკომენდაციო) | დიახ                    |
| `Impacted unit tests (TIA shadow)`               | Code PR-ები; ცვლილების გავლენის ქვეშ მოქცეული unit ტესტები, #8084-ის მტკიცებულებად (`Gate / Quality`-ის გარეთ)                                                      | არა                     |
| `Merge integrity (changelog + generated skills)` | არა-draft PR-ები; changelog-ისა და გენერირებული skill-ების სინქრონიზაცია                                                                                            | დიახ, fork-ების ჩათვლით |

#### დავიწყებული sibling ტესტების ანგარიში

`npm run check:forgotten-sibling-tests` ეშვება `Fast Quality Gates`-ის სარეკომენდაციო ეტაპად და
ხელახლა იყენებს test-impact map-ის უკან მდგომ import resolver-ს.
თითოეული შეცვლილი production მოდულისთვის ის ანგარიშს უწევს დეტერმინისტულ
`changed module/symbol -> static consumer -> candidate sibling test` ჯაჭვებს, როდესაც კანდიდატი
ტესტი pull-request-ის diff-ში არ არსებობს. Markdown-ის შეჯამება და JSON შედეგი ინახება
`forgotten-sibling-tests` workflow artifact-ად, რათა მოხდეს კალიბრაცია ნებისმიერი ბლოკირებადი
გაშვების წინ.

Barrel re-export-ები და dynamic import-ები მხოლოდ resolution დიაგნოსტიკაა; ისინი არასოდეს
ქმნის ბლოკირებად აღმოჩენას. განხილული გამონაკლისები მდებარეობს
`config/quality/forgotten-sibling-allowlist.json`-ში. თითოეულ ჩანაწერში უნდა იყოს მითითებული consumer
და candidate test, მოცემული იყოს კონკრეტული დასაბუთება და მითითებული იყოს GitHub issue ან pull request.
არასწორად ფორმატირებული ჩანაწერები შემოწმებას წარუმატებლად ასრულებს. გამონაკლისებს არ შეუძლიათ
წაშლილი candidate test-ის ან ისეთი diff-ის ჩახშობა, რომელიც `.skip`/`.todo`-ს ამატებს;
assertion-ის შესუსტება და დაფარვის სხვა გზები ეკუთვნის დამოუკიდებლად ბლოკირებად
`check:test-masking` gate-ს.

### Job: `lint`

ეშვება `main`-ზე ან `release/**`-ზე დაშვებულ PR-ებში კოდის ცვლილებებისთვის. წარუმატებლობის შემთხვევაში
ბლოკავს merge-ს.

| სკრიპტი (`npm run ...`)           | ამოწმებს                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | ბლოკავს                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `check:node-runtime`              | Node.js-ის ვერსია მხარდაჭერილ დიაპაზონშია                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | დიახ                                          |
| `check:cycles`                    | ციკლური იმპორტები `src/` + `open-sse/`-ის მასშტაბით (AST-ზე დაფუძნებული, tsconfig-ის `paths`-ები ამოხსნილია). Bare ყოველთვის ასრულებს მუშაობას 1-ით, როცა რომელიმე ციკლი არსებობს (დახურვის პრინციპით მუშაობს #15281-დან) და ჩამოთვლის SCC-ებს. `check:cycles:ratchet` (რასაც CI უშვებს) ბლოკავს, როცა რაოდენობა `quality-baseline.json`-ში `metrics.cycles` ჭერს აჭარბებს — ამჟამად 14-ს, `direction: down`-ით, ამიტომ რაოდენობა მხოლოდ შეიძლება შემცირდეს (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | დიახ (რატჩეტი)                                |
| `check:boundary`                  | `open-sse → src`-ის დაკავშირება: ძრავიდან აპში ფაილიდან ფაილზე უნიკალური იმპორტები (`scripts/quality/measure-boundary.mjs`; კავშირების სია v4 core/module-split-ის გამოსწორებების სამუშაოების ჩამონათვალია). Bare = საინფორმაციო ანგარიში (იგივე, რაც `quality:boundary`). `check:boundary:ratchet` (რასაც CI უშვებს და რომელიც ასევე შედის `quality.yml`-ის fast-gates რატჩეტის ციკლში) ბლოკავს, როცა რაოდენობა `quality-baseline.json`-ში `metrics.boundaryOpenSseToSrc` ჭერს აჭარბებს — საწყის მნიშვნელობად გაზომილი 771, `direction: down`-ით; `--update` მას მხოლოდ ამცირებს; PR-ებზე საბაზისო რეფერენსთან მიმართებით (`--base-ref`, იხილეთ ქვემოთ)                                                                                                                                                                                                                                                                                                                                                                                                                                                | დიახ (რატჩეტი)                                |
| `check:route-validation:t06`      | Zod-ის სქემები ყველა მარშრუტზე წარმოდგენილია (Tier 6-ის პოლიტიკა)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | დიახ                                          |
| `check:any-budget:t11`            | `@ts-expect-error // any` რაოდენობა არ აღემატება ლიმიტს (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | დიახ                                          |
| `check:provider-consistency`      | `providers.ts`-ში არსებულ ყველა პროვაიდერს აქვს შესაბამისი ჩანაწერი `providerRegistry.ts`-ში (და პირიქით, დაშვებული სიიდან)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | დიახ                                          |
| `check:model-lifecycle`           | ხელით შენარჩუნებული მარშრუტიზაციის სამივე ცხრილი თანმიმდევრულია შემოწმებულ lifecycle-ის snapshot-თან (#11503): `FITNESS_TABLE` (`taskFitness.ts`) არ აფასებს არცერთ გაუქმებულ id-ს, რომლის მარშრუტიზაციაც `REGISTRY`-ს შეუძლია; `BUILT_IN_ALIASES`-ის ყველა სამიზნე წარმოდგენილია `REGISTRY`-ში და არ არის გაუქმებული id-ების snapshot-ში; `REGISTRY`-ში ჯერ კიდევ არსებული ყველა გაუქმებული id გადამისამართებულია ან ჩამოთვლილია `allowedRetiredInCatalog`-ში; და არცერთი `DEFAULT_DEGRADATION_MAP`-ის წყარო ან სამიზნე არ არის მონიშნული გაუქმებულად ამ snapshot-ში. ეს არ ამტკიცებს, რომ მოდელს ამჟამად ცოცხალი upstream ემსახურება. ოფლაინ რეჟიმში — შედარება ხდება `config/quality/model-lifecycle.json`-თან, რომლის განახლებაც ხელით ხდება `npm run quality:refresh-model-lifecycle`-ით (ქსელი; CI-ში ჩართული არ არის). `allowedRetiredInCatalog` არის ეტაპობრივი შემცირების ratchet: დაამატეთ ჩანაწერი მხოლოდ tracking issue-სთან ერთად.                                                                                                                                                         | დიახ                                          |
| `check:fetch-targets`             | კლიენტის მხარეს არსებულ `src/`-ში ყოველი `fetch("/api/...")` წყდება ნამდვილ `route.ts`-მდე                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | დიახ                                          |
| `check:deps`                      | რეპოზიტორიის ყველა `package.json`-ში არსებული `npm install`-ით დასაყენებელი ყველა დამოკიდებულება შეტანილია `dependency-allowlist.json`-ში; ახალი დაუბლოკავი ან slopsquatted პაკეტები მონიშნულია                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | დიახ                                          |
| `audit:deps`                      | npm audit-ის შემოწმება ხუთივე დამოუკიდებელი lockfile-ისთვის (root, Electron, OpenCode plugins v1/v2 და provider). მაღალი და კრიტიკული გაფრთხილებები ბლოკავს pull request-ს, რომელიც ცვლის ამ root-ებიდან რომელიმე `package.json`-ს ან `package-lock.json`-ს, და ასევე ყველა არა-PR გაშვებას (ღამის Release-Green ხსნის base-red-ს); სხვა pull request-ები იღებენ გაფრთხილებას. `config/quality/dependency-audit-exceptions.json`-ში არსებული განხილული, ვადის მქონე გამონაკლისები (გაზიარებული `check:vuln-ratchet`-თან) შეიძლება მოიცავდეს development-only პაკეტის ჩამოთვლილ, არაკრიტიკულ გაფრთხილებებს; იხილეთ ქვემოთ მოცემული „Dependency advisory exceptions“. გამოტოვებული ან წარუმატებელი audit-ები არასრულია და ბლოკავს. თითოეული scope-ის lock hash-ები და ანგარიშები ინახება.                                                                                                                                                                                                                                                                                                                 | დიახ                                          |
| `check:lockfile`                  | `package-lock.json` integrity — https registry, integrity hashes, no host overrides                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | დიახ                                          |
| `check:licenses`                  | SPDX ლიცენზიების დაშვებული სია production დამოკიდებულებებისთვის                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | დიახ                                          |
| `check:tracked-artifacts`         | არ უნდა არსებობდეს build არტეფაქტები / commit-ში დამატებული `node_modules` symlink-ები (ასევე ეშვება husky pre-commit-ში; pre-push განზრახ მსუბუქია — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | დიახ                                          |
| `check:ai-attribution`            | PR commit-ებში, სათაურში ან ძირითად ტექსტში არ უნდა არსებობდეს AI/bot-ის `Co-Authored-By` trailer ან AI-გენერაციის footer — Hard Rule #16 (`quality.yml`-ის fast-gates ციკლში PR→`release/**`-ისთვის — კითხულობს event payload-ს, PR-ების გარეთ არაფერს აკეთებს — და PR-ისთვის განკუთვნილი ნაბიჯი `ci.yml` lint-ში PR→`main`-ისთვის; ასევე husky-ს `commit-msg` hook-ში; ადამიანური თანაავტორები დაშვებულია; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `check:vitest-exclusions`         | Vitest-ის თითოეულ exclusion-ში მითითებული უნდა იყოს tracking issue და ის უნდა ჩანდეს `config/quality/vitest-exclusions.json`-ში (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | დიახ                                          |
| `check:file-size`                 | Source ფაილები (`.ts`/`.tsx` `src/`, `open-sse/`, `electron/`, `bin/` დირექტორიებში) უნდა ჯდებოდეს `cap`-ის ფარგლებში, ხოლო test ფაილები (`*.test.ts(x)`) — `testCap`-ის ფარგლებში; `file-size-baseline.json`-ში გაყინული (`frozen` / `testFrozen`) ფაილების ზომა არ უნდა გაიზარდოს მათში ჩაწერილ ზომაზე მეტად                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | დიახ                                          |
| `check:error-helper`              | ეგზეკუტორებში/ჰენდლერებში შეცდომის პასუხები იყენებს `buildErrorBody()` / `sanitizeErrorMessage()`-ს (მკაცრი წესი #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | დიახ                                          |
| `check:migration-numbering`       | მიგრაციის ფაილების სახელები: ძველი `001`–`241` სერია გაყინულია, ხოლო ახალი ფაილებია `YYYYMMDDHHMMSS_<description>.sql`. PR-ის საბაზისო ვერსიასთან შედარებით ის უარყოფს წაშლილ მიგრაციას, თავსებადობის ჩანაწერის გარეშე გადარქმეულ მიგრაციას და არათანმიმდევრულ ან შეცვლილ მიგრაციას, რომლის საბოლოო სქემა ეკვივალენტური არ არის. ასევე ეშვება husky-ის pre-commit ჰუკში, როდესაც commit-ში დასტეიჯებულია ფაილი `src/lib/db/migrations/`-ში (მხოლოდ სახელები, დუბლიკატები და გაყინული სერია; საბაზისო ვერსიასთან შედარება CI-ში რჩება — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:public-creds`              | `publicCreds.ts`-ის გარეთ არ უნდა არსებობდეს OAuth-ის ლიტერალური `client_id`/`client_secret` ან Firebase-ის Web გასაღებები (მკაცრი წესი #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | დიახ                                          |
| `check:db-rules`                  | `src/lib/db/` მოდულების გარეთ დაუმუშავებელი SQL არ უნდა არსებობდეს; `localDb.ts`-დან barrel-import-ები აკრძალულია (მკაცრი წესები #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | დიახ                                          |
| `check:known-symbols`             | პროვაიდერის ეგზეკუტორები, მარშრუტიზაციის სტრატეგიები და ტრანსლატორები, რომლებიც რეგისტრირებულია dispatch-ის ცხრილებში, უნდა ემთხვეოდეს დისკზე არსებულ ფაილებს — არ უნდა არსებობდეს ობოლი ან გამოუცხადებელი სიმბოლოები                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | დიახ                                          |
| `check:route-guard-membership`    | ყოველი route, რომელიც შვილობილ პროცესს ქმნის, კლასიფიცირებული უნდა იყოს `isLocalOnlyPath()`-ის მიერ (მკაცრი წესები #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | დიახ                                          |
| `check:test-discovery`            | რეპოზიტორიის ყველა `*.test.ts` / `*.spec.ts` ფაილი შეგროვებულია მინიმუმ ერთი ტესტის runner-ის მიერ (ratchet: ობოლი ფაილების სია `test-discovery-baseline.json`-ში შეიძლება მხოლოდ შემცირდეს)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | დიახ                                          |
| `check:test-tla-order`            | `tests/unit`-ში არცერთი `node:test` ფაილი არ არეგისტრირებს ტესტს, არ ხვდება top-level `await`-ზე და შემდეგ დამატებით ტესტებს არ არეგისტრირებს (#18045; ratchet: `test-tla-order-allowlist.json` შეიძლება მხოლოდ შემცირდეს)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | დიახ                                          |
| `check:agent-skills-sync`         | გენერირებული agent-skills არტეფაქტები ემთხვევა მათ საწყის კატალოგს (განსხვავება არ არსებობს). რელიზის რეჟიმი ამოწმებს ყველა skill-ს; feature PR-ის (`pr` mode) შემთხვევაში მოწმდება მხოლოდ ის skill-ები, რომელთა გენერირებულ ტექსტსაც ის ცვლის — იხილეთ [გენერირებული ფაილები და წარმოებული საბაზისო მონაცემები](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:provider-asset-provenance` | provider-ის ლოგოებსა და აქტივებს თან ახლავს წარმოშობის ჩაწერილი ჩანაწერი                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `lint:json`                       | JSON-ის კონფიგურაციის ფაილები მუშავდება შეცდომების გარეშე და აკმაყოფილებს რეპოზიტორიის lint-ის წესებს                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `typecheck:core`                  | TypeScript-ის კომპილაცია შეცდომების გარეშე (მხოლოდ საინფორმაციო გაფრთხილებები)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | დიახ                                          |
| `typecheck:noimplicit:core`       | მკაცრი `noImplicitAny` — მომავალზე ორიენტირებული; მრავალი წინასწარ არსებული გამოძახების ადგილი კვლავ საჭიროებს ანოტაციებს                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | **საკონსულტაციო** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc`, შეზღუდული `src/app/(dashboard)/**`-ით (#7033) — `typecheck:core`-ის შერჩეული 27-ფაილიანი დაშვებული სია არ მოიცავს არცერთ dashboard-ის TSX ფაილს, ხოლო `next build` მას საერთოდ არ ამოწმებს ტიპებზე (`next.config.mjs`-ში მითითებულია `ignoreBuildErrors: true`), ამიტომ იქ ობოლი იდენტიფიკატორების რეგრესიები (#6625/#6909) CI-სთვის უხილავი იყო. განსხვავებებს ადარებს თითოეული ფაილის/TS კოდის მიხედვით გაყინულ რაოდენობათა საბაზისო მონაცემებს (`config/quality/dashboard-typecheck-baseline.json`, იგივე მოძველებული-აღსრულების ნიმუში, რაც `check:known-symbols`-შია) — მხოლოდ საბაზისო რაოდენობაზე მეტი ახალი შეცდომები აჩერებს შემოწმებას; შეამცირეთ რაოდენობა `--update`-ით, როცა წინასწარ არსებული შეცდომა გამოსწორდება.                                                                                                                                                                                                                                                                                                                                                                | დიახ                                          |
| `check:build-typecheck`           | მთელი აპის production ტიპების შემოწმება `tsconfig.build.json`-ის მეშვეობით (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), რომელსაც `typecheck:core`-ის 27-ფაილიანი დაშვებული სია და dashboard-ის შემოწმება არ ფარავს. განსხვავებებს ადარებს `config/quality/build-typecheck-baseline.json`-ს; თითოეული (ფაილი, კოდი)-ს მიხედვით ახალი ან გაზრდილი რაოდენობა აჩერებს შემოწმებას, შემცირებული რაოდენობა კი გთხოვთ, შეამციროთ საბაზისო მნიშვნელობა. `--update` უარს ამბობს, სანამ გაშვება ახალ ან გაზრდილ წყვილს შეიცავს, თუ მითითებული არ არის `--force-regressions`, და ასევე უარს ამბობს ახლად დადუმებულ ფაილზე, თუ მითითებული არ არის `--force-nocheck`, ამიტომ საბაზისო მონაცემების გაფართოება მწვანე შედეგის მისაღებად და მუდმივი დადუმების მინიჭება ორი ცალკე, გააზრებული ქმედებაა. უბრალო `--force` უარყოფილია. ასევე ამოწმებს build-ის არეალს `@ts-nocheck`-ის არსებობაზე `config/quality/ts-nocheck-baseline.json`-თან მიმართებით, რადგან მისი გამოყენებისას ფაილი საერთოდ არ აფიქსირებს დიაგნოსტიკას და წინააღმდეგ შემთხვევაში ყველა შემოწმებისთვის უხილავი იქნებოდა. | დიახ                                          |

#### ორი typecheck პროგრამა განსხვავებულ პასუხებს იძლევა

`typecheck:core` და `check:build-typecheck` სხვადასხვა პროგრამებს სხვადასხვა
პარამეტრებით აკომპილირებს და ერთი და იგივე ფაილი ერთში სუფთა, მეორეში კი შეცდომებით
სავსე შეიძლება იყოს.

`tsconfig.build.json` ადგენს `"strict": false`-ს, ამიტომ `noImplicitAny` გამორთულია. core-ის
კონფიგურაცია უფრო მკაცრი პარამეტრებით აკომპილირებს შერჩეულ 27-ფაილიან დაშვებულ სიას
და მიჰყვება თითოეული ჩანაწერის იმპორტების გრაფს, ამიტომ ფაილები, რომლებიც build-ის
პროგრამაში არასდროს ჩნდება, იქ მაინც მოწმდება.

ამას მნიშვნელობა აქვს, როცა აფასებთ, არის თუ არა ფაილი ტიპიზებული: **`check:build-typecheck`-ის
ფარგლებში ნულოვანი დიაგნოსტიკა ნულს არ ნიშნავს**. 26 ფაილიდან `@ts-nocheck`-ის
მოცილებამ აჩვენა, რომ build-ის პროგრამაში 23 მათგანი სუფთა იყო; მათგან თექვსმეტმა
მკაცრ პროგრამაში დაახლოებით 120 implicit-any შეცდომა გამოავლინა. ფაილის სუფთად
გამოცხადებამდე ორივე შეამოწმეთ.

### Job: `quality-gate`

ეშვება `lint`-ის შემდეგ (კითხულობს lint job-ის ESLint ანგარიშს), unit-ის ფრაგმენტებთან და
`test-coverage`-თან პარალელურად: coverage-ს არ ელოდება. წარუმატებლობის შემთხვევაში
merge-ს ბლოკავს.

| Script                       | Validates                                                                                                                                                                                                                  | Blocking                        |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `quality:collect`            | გამოსცემს `quality-metrics.json`-ს (ESLint-ის გაფრთხილებების/შეცდომების რაოდენობები lint-ამოცანის ანგარიშიდან, OpenAPI-ისა და i18n UI-ის დაფარვა; ამ ამოცანაში დაფარვის ანგარიში არ იქმნება)                               | დიახ (ratchet-ის ზედა დინებაში) |
| `quality:ratchet`            | `quality-baseline.json`-ის თითოეული მეტრიკა, `coverage.*`-ის გარდა, არ გაუარესებულა (`--allow-missing --except coverage.`; ESLint-ის გაფრთხილებები ≤ baseline-ს)                                                           | დიახ                            |
| `check:duplication`          | კოდის დუბლირება (jscpd@4) `quality-baseline.json`-ში მითითებულ baseline-ს არ აღემატება                                                                                                                                     | დიახ                            |
| `check:complexity`           | ფაილის დონის ციკლომატური სირთულე ლიმიტს არ აღემატება (core ESLint-ის `complexity` + `max-lines-per-function`)                                                                                                              | დიახ                            |
| `check:cognitive-complexity` | კოგნიტიური სირთულის ratchet (`eslint-plugin-sonarjs`) — ცალკე ESLint-ის გავლა; CI ორივეს აერთიანებს ერთ `check:complexity-ratchets` ეტაპად                                                                                 | დიახ                            |
| `check:dead-code`            | გამოუყენებელი ექსპორტების / ფაილების ratchet (knip) baseline-თან შედარებით არ გაუარესებულა                                                                                                                                 | დიახ                            |
| `check:compression-budget`   | შეკუმშვის ბენჩმარკის ბიუჯეტი — თითოეული ძრავისთვის ტოკენების დაზოგვის მინიმალური ზღვარი არ უნდა გაუარესდეს                                                                                                                 | დიახ                            |
| `check:type-coverage`        | ტიპიზაციის პროცენტული ratchet (`type-coverage`) არ გაუარესებულა; დიდწილად მოიცავს `typecheck:noimplicit:core`-ს                                                                                                            | დიახ                            |
| `check:codeql-ratchet`       | CodeQL-ის ღია გაფრთხილებების რაოდენობა არ გაუარესებულა (იკითხება `gh api`-ის მეშვეობით; ტოკენის გარეშე გამოტოვება უსაფრთხოდ ხდება) — განახლების პერიოდულობისა და ხელით გაშვების შესახებ იხილეთ ქვემოთ, „CodeQL-ის ratchet“ | დიახ                            |
| `check:type-scale-ratchet`   | Kit-ის ტიპების მასშტაბი: 12 px-ზე ნაკლები ზომები და `font-bold` მხოლოდ `src/`-ში მცირდება (`typeScaleSubFloorSizes`, `typeScaleFontBold`); ასევე გამოიყენება pre-commit hook-ში                                            | დიახ                            |

#### დაფარვის ratchet მუშაობს `test-coverage`-ში

`quality-baseline.json`-ის `coverage.*` მეტრიკები `quality-gate`-ში არ ფასდება. `test-coverage` ამოცანა („დაფარვა“) მათ თავად აფასებს, გაერთიანებული ანგარიშის (`coverage/coverage-summary.json`) შემქმნელი ეტაპის დასრულებისთანავე:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` ტოვებს მეტრიკებს, რომელთა სახელიც პრეფიქსით იწყება, ხოლო `--except <prefix>`
  ტოვებს ყველა სხვა მეტრიკას (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`-ის შემთხვევაში
  კოლექტორი კითხულობს მხოლოდ დაფარვის შეჯამებას და სხვას არაფერს: არც ESLint-ის გავლას და არც lint-ის
  არტეფაქტს, ამიტომ `test-coverage` არ არის დამოკიდებული `lint`-ზე.
- `test-coverage`-ში გაშვება მკაცრია: მას არ აქვს `--allow-missing`, ამიტომ baseline-ის `coverage.*` მეტრიკა,
  რომელსაც ანგარიში არ შეიცავს, ამოცანას ჩააგდებს. თუ ფილტრი baseline-ის არცერთ მეტრიკას არ არჩევს
  (პრეფიქსში შეცდომაა), დასრულების კოდი იქნება 2, ნაცვლად იმისა, რომ გაშვება ნულოვანი მეტრიკებით წარმატებით დასრულდეს.
- baseline-ის თითოეული მეტრიკა ფასდება ზუსტად ერთ-ერთი ორი ამოცანის მიერ;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` კითხულობს baseline-სა და `ci.yml`-ს
  და ჩავარდნას იწვევს, როდესაც ორი სეგმენტი ერთმანეთს ფარავს ან რომელიმე მეტრიკას გამოტოვებს.

რატომ ხდება გაყოფა: ადრე `quality-gate` `test-coverage`-ის დასრულებას ელოდებოდა მხოლოდ დაფარვის
შეჯამების წასაკითხად, რაც მთელ ამოცანას CI-ის კრიტიკული გზის ბოლოში ათავსებდა, ხოლო მისი `--allow-missing`
დაკარგულ დაფარვის ანგარიშს გამოტოვებულ დაფარვის ratchet-ად აქცევდა. ახლა დეტერმინისტული ratchet-ები
უშვებენ იმას, რაც არ უნდა მოხდეს unit shard-ებში ან დაფარვის ამოცანაში. დაფარვის რეგრესია ჩავარდნას იწვევს
`test-coverage` ამოცანაში (შემოწმება „დაფარვა“), და აღარ იწვევს „Quality Ratchet“-ის ჩავარდნას.

#### Unit-ის დაფარვა: გაერთიანებული თითოეული shard-ის მიხედვით

თითოეული `test-unit` shard საკუთარ V8-ის დაუმუშავებელ დაფარვას აერთიანებს, ხოლო `test-coverage` ანგარიშისთვის,
რომელიც საბოლოო გადაწყვეტილებას იღებს, 16 შედეგს აერთიანებს. ყველა მოვლენაზე (pull request-ზე, push-ზე, omni-queue-ის
კანდიდატზე, `merge_group`-ზე, dispatch-ზე):

- თითოეული shard უშვებს suite-ს დაუმუშავებელი V8-ის დაფარვით, ახდენს მის დალუქვას (`prepare-v8-coverage.mjs pack`),
  დალუქულ არტეფაქტს აერთიანებს ერთ ნაწილობრივ აგრეგატში (`prepare-v8-coverage.mjs merge-shard`,
  იმ დაშვებით, შემოწმებითა და გაერთიანებით, რომელსაც `prepare` იყენებს) და ტვირთავს მას როგორც
  `coverage-partial-<attempt>-<shard>`. ნაწილობრივი აგრეგატი შეიცავს დალუქულ დაუმუშავებელ მანიფესტს, საიდანაც ის
  გაერთიანდა (`pack-manifest.json`, ბაიტობრივად უცვლელი). წარმატებული shard სხვა არაფერს ტვირთავს; წარუმატებელი
  shard მაინც ტვირთავს თავის დაუმუშავებელ ფაილებს როგორც `failed-unit-coverage-<attempt>-<shard>`;
- `test-coverage` თითოეული shard-ის პროდიუსერს ირჩევს `select-v8-coverage.mjs <receipt> 16
partial`-ით (shard-ის უახლეს მცდელობას, რომელიც წარმატებულია და რომლის შეფუთვის, გაერთიანებისა და ატვირთვის
  ეტაპები დასრულებულია: ეს არის წესი, რომელსაც დაუმუშავებელი არტეფაქტები მიჰყვებოდა, საკუთარი receipt-ის პოლიტიკის
  `v8-shard-partial-provenance-v1` ფარგლებში), ჩამოტვირთავს ამ 16 partial-ს არტეფაქტის ID-ებით, აერთიანებს მათ
  (`prepare-v8-coverage.mjs combine`) და ქმნის c8-ის ანგარიშს ზემოთ მოცემული ზღვრებითა და დაფარვის ratchet-ით.

ის უსაფრთხოდ წყვეტს მუშაობას შეცდომის შემთხვევაში. `combine` აჩერებს job-ს, სანამ c8 გაეშვება, თუ partial აკლია, სხვა attempt-ს, run-ს ან candidate-ს ეკუთვნის, შეცვლილია (მისი packed ან raw hash), partial-ის სახელით raw artifact-ს წარმოადგენს, receipt-ის მიერ არჩეული არ არის, სხვებისგან განსხვავებული checkout root-ის ქვეშ არის გაერთიანებული, ან აცხადებს ისეთ raw inputs-ს, bytes-ს ან candidate sources-ს, რომლებიც მის მიერ თანდართულ sealed manifest-ში არ არის მითითებული. `prepare` და `merge-shard` უარს ამბობენ partial-ზე raw artifact-ის სახელით, ხოლო ყველა მოსალოდნელმა shard-მა instrumented coverage უნდა მოიტანოს. sealed manifest-თან შემოწმება დეკლარაციულია: ის ამტკიცებს, რომ partial და მასში თანდართული manifest თანხვედრილია, მაგრამ არა იმას, რომ partial სწორედ ამ raw files-ებიდან შეიკრა, ამიტომ matching manifest-ით ხელახლა გაყალბებული და დალუქული partial გაივლის, ისევე როგორც ადრე გაყალბებული raw artifact გადიოდა. `tests/unit/build/v8-shard-partials.test.mjs` და `tests/unit/build/v8-partial-selection.test.mjs` აფიქსირებს უარყოფის შემთხვევებს;
`tests/unit/build/ci-coverage-per-shard.test.mjs` აფიქსირებს workflow-ს და მის ნაბიჯებს თავიდან ბოლომდე ასრულებს.

რეალურ გაშვებებზე (46251359087 და 46277472990) გაზომვისას: partial იწონის 25–29 MB-ს, მაშინ როცა shard-ის raw artifact 2.6–2.8 GB-ს იწონიდა. Shard 40–70 წამით მეტხანს მუშაობს: `merge-shard` 55–90 წამს მოითხოვს, ხოლო მის მიერ ჩანაცვლებულ raw upload-ს 15–26 წამი სჭირდებოდა. merge-ის შიგნით შესრულებისას გაზომილმა ყველაზე ნელმა shard-მა 27.8 წუთი მოითხოვა, რაც `test-unit`-ის 35-წუთიან ლიმიტზე დაახლოებით 7 წუთით ნაკლებია (ყველა event-ზე). merge ნაბიჯს ორი ზღვარი აქვს, ამიტომ გაჭედილი merge ნაბიჯს ჩავარდნილს ხდის და shard-ს მაინც უნარჩუნებს raw files-ს: command job-ის shell-ში ეშვება `timeout --kill-after=30s 300`-ის ქვეშ, ხოლო ნაბიჯის 6-წუთიანი `timeout-minutes` runner agent-ის სარეზერვო ზღუდედ რჩება. მხოლოდ agent-ის ზღვარი არ ამოქმედდა, როცა candidate b156-ის shard 3 გაიჭედა (job 142010779551, რომელიც job-ის 30-წუთიანი ლიმიტიდან 30 წუთის შემდეგ გაუქმდა). მისი heap თითო V8 isolate-ზე 2048 MB-ს შეადგენს: მთავარი thread და მაქსიმუმ 4 verification thread runner-ის 16 GB-ში რჩება, მაშინ როცა თითოეულისთვის 8192 MB-ის დაშვება 40 GB-ს მოითხოვდა. დაზოგილი დრო `test-coverage`-ში ბრუნდება: ის აღარ ტვირთავს raw artifacts-ს (126–259 წამი; 21.8 GB-ის ნაცვლად partials-ის 211 MB), აღარ ათავისუფლებს runner-ის დისკს წინასწარ (52–147 წამი; hosted runner-ს ამ ნაბიჯის გაშვებამდე 87 GB თავისუფალი ადგილი ჰქონდა) და აღარ ასრულებს raw fold-ს, რის გამოც Merge + report + gate 711–764 წამს მოითხოვდა; `combine`-ს 26–29 წამი დასჭირდა.

**რიცხვებში ერთი ცვლილება.** თითოეული shard-ის fold ყველა raw input-ის სრულ fold-ს ემთხვევა ყველა function-ის ყველა offset-ზე execution count-ის მიხედვით (იმ გაშვებაზე 87,079 function შედარდა და არც ერთს არ ჰქონდა განსხვავებული count), ასევე statements-ის, lines-ისა და functions-ის მიხედვით, რომლებიც იდენტური იყო. ის არ ემთხვევა იმას, თუ როგორ არის ჩასმული ერთმანეთში მიმდებარე ranges: merge library ყოველ ნაბიჯზე ერთნაირი count-ის მქონე მიმდებარე ranges-ს აერთიანებს, ამიტომ nesting დამოკიდებულია იმაზე, რა თანმიმდევრობით ხვდება samples ერთმანეთს, ხოლო c8 თითო range-ზე ერთ branch-ს ითვლის. იმ გაშვებაზე თითოეული shard-ის fold-მა 1,360-ით მეტი covered branch და მთლიანობაში 1,359-ით მეტი branch დაითვალა: 84.86% გახდა 84.93% (+0.07 point). ეს მეთოდის ერთჯერადი ცვლილებაა და არა noise: full fold-ის იგივე inputs-ის თანმიმდევრობის შეცვლამ 159 raw file-ის ნიმუშზე branch count მაქსიმუმ 5-ით შეცვალა 10,838-დან. Coverage ratchet ამის გამო არ იცვლება: `coverage.branches` (baseline 65.08, მიმართულება up) მხოლოდ შემცირებისას ჩავარდება, ხოლო `--require-tighten` advisory-ა, რადგან `_policy.requireTighten` არის `false` (velocity phase). Baseline-ს release ხელახლა ზომავს და არა ეს ცვლილება.

**როგორ გადაწყდა გადართვა.** გადართვამდე თითოეული shard-ის merge pull request-ებზე shadow რეჟიმში ეშვებოდა, full fold-ის გვერდით, ხოლო `scripts/ci/compare-v8-coverage-shadow.mjs` ამ ორს ადარებდა (artifact `coverage-shadow-compare`, ინახებოდა 14 დღე). მისი `acceptable` ასევე მოითხოვდა, რომ branch totals გაზომილი order noise-ის ფარგლებში დარჩენილიყო (reference-ის 0.05%), რასაც ზემოთ აღწერილი nesting-ის განსხვავება კონსტრუქციულად აჭარბებს, ამიტომ გადართვის კრიტერიუმია `equivalent`: იგივე inputs, scripts, functions და source maps, იგივე count ყველა offset-ზე და იდენტური statements, lines და functions. Full fold
(`prepare`, რომელსაც `select-v8-coverage.mjs` კვლავ იყენებს, როცა kind დასახელებული არ არის) და comparison ადგილობრივი გამოყენებისთვის რჩება: იგივე sealed raw artifacts ორივე გზით დააფოლდეთ და შეადარეთ.

**ცნობილი შეზღუდვა.** Partial არ შეიცავს transform evidence-ს, ამიტომ `combine` ვერ დააპროექტებს ერთი shard-ის source-ის layout-ს მეორეზე: ის თავიდანვე უარს ამბობს სხვადასხვა checkout root-ის ქვეშ გაერთიანებულ partial-ებზე (`partial-checkout-roots-differ`). Hosted runner-ები ერთ path-ში აკეთებენ checkout-ს, ამიტომ იქ shard-ები არასდროს განსხვავდება. Repository variable, რომელიც pull request-ის test shard-ებს self-hosted slot-ებში აგზავნის (გამორთულია 2026-10-28-დან), მათ სხვადასხვა path-ის ქვეშ ამუშავებს: ჩართვის შემთხვევაში, ყოველი ასეთი pull request-ის Coverage job ჩავარდება ამ უარყოფის გამო, სანამ partial-ები ამ evidence-ს არ ატარებს (`docs/ops/RUNNER_BOX.md`).

ცნობილია ერთი შემთხვევა, რომელიც execution counts-ს ცვლის: function-level sample (block detail-ის გარეშე), რომელსაც count ახლავს. V8 block detail-ის გარეშე functions-ს მხოლოდ მაშინ აბრუნებს, როცა ისინი არასდროს გაშვებულა, და 171 ათას რეალურ function sample-ში count-იანი არც ერთი გამოჩენილა; incremental merge შეინარჩუნებდა პირველი ორი ასეთი sample-ის count-ს, ამიტომ შედეგი დამოკიდებული იქნებოდა იმაზე, რომელი samples შეხვდებოდა ერთმანეთს პირველად.

### Job: `quality-extended`

შერეული job, job-level `continue-on-error`-ის გარეშე: ნაბიჯი, რომელიც `--ratchet`-ს გადასცემს, job-ს ჩავარდნილს ხდის `quality-baseline.json`-თან შედარებით გაზომილი რეგრესიის შემთხვევაში. მხოლოდ `check:circular-deps` და scanner install ნაბიჯია advisory (step-level `continue-on-error: true`). გარე scanner-ები ინსტალდება `gh release download`-ის მეშვეობით; `check:secrets` საკუთარ თავს გამოტოვებს (exit 0), როცა gitleaks არ არსებობს, ხოლო `check:vuln-ratchet`, `check:workflows` და `check:openapi-breaking` უსაფრთხოდ უარს ამბობენ, როცა მათი გაზომვა აკლია.

| Script                   | Validates                                                                                                                                                                                                                                 | Blocking                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `check:circular-deps`    | ციკლური დამოკიდებულებების არარსებობა (dpdm)                                                                                                                                                                                               | **სარეკომენდაციო**                                     |
| `check:bundle-size`      | ბანდლის ზომა ზღვარს არ უნდა აღემატებოდეს; ასევე, გაზომვადი ზომის არქონა ჩავარდნას იწვევს                                                                                                                                                  | **ბლოკირება --ratchet-თან ერთად**                      |
| `check:secrets`          | საიდუმლოებების სკანირება (gitleaks) — გამოტოვებულია, თუ ბინარული ფაილი არ არსებობს                                                                                                                                                        | **ბლოკირება --ratchet-თან ერთად**                      |
| `check:vuln-ratchet`     | დამოკიდებულებების მოწყვლადობები (osv-scanner) არ უნდა გაუარესდეს — `--ratchet` გაზომვის არქონის შემთხვევაში ჩავარდნას აფიქსირებს როგორც INCOMPLETE (გასვლის კოდი 2)                                                                       | **ბლოკირება --ratchet-თან ერთად**                      |
| `check:workflows`        | Workflow-ების ლინტინგი (actionlint + zizmor); დაკარგული/გაფუჭებული სკანერები, არასწორი ანგარიშები ან დაკარგული ratchet-ის საბაზისო მდგომარეობა იწვევს INCOMPLETE-ს. ვალიდური აღმოჩენები მიჰყვება არჩეულ strict/advisory/ratchet პოლიტიკას | შესრულება სავალდებულოა; zizmor ratchet ბლოკირებს CI-ში |
| `check:openapi-breaking` | საჯარო API-ის კონტრაქტი მიბმული event commit-ების წინააღმდეგ (PR-ის merge-base, push-მდე არსებული commit, merge-group-ის base; დაგეგმილი/ხელით გაშვებისას checkout-ის პირველი parent); სავალდებულო გაზომვა წარუმატებლად სრულდება          | **ბლოკირება --ratchet-თან ერთად**                      |

### Job: `docs-sync-strict`

ეშვება `main`-ში ან `release/**`-ში დაშვებულ PR-ებში დოკუმენტაციის ან კოდის ცვლილებებისთვის. ჩავარდნის შემთხვევაში merge-ს ბლოკავს.  
`quality.yml`-ის `docs-gates` job ასევე უშვებს `check:docs-all`-ს ამ ცვლილებებისთვის.

| Script                         | Validates                                                                                                                                                                                   | Blocking                          |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `check:docs-all`               | მეტაშემოწმება, რომელიც ქვემოთ მოცემულ 6 ქვეშემოწმებას თანმიმდევრულად უშვებს                                                                                                                 | დიახ                              |
| ↳ `check:docs-sync`            | CHANGELOG-ისა და OpenAPI-ის ვერსიების თანმიმდევრულობა, მკაცრი `llm.txt` სარკეები, როდესაც PR ცვლის root-ს, და სრული სარკეების შემოწმებები release რეჟიმში                                   | დიახ                              |
| ↳ `check:docs-counts`          | რაოდენობები პროზაში (პროვაიდერების რაოდენობა, მიგრაციების რაოდენობა და სხვ.). ორი რეჟიმი: `pr` feature PR-ებში, `release` კი სხვა შემთხვევებში — იხილეთ ქვემოთ, „გამომდინარე მნიშვნელობები“ | დიახ                              |
| ↳ `check:env-doc-sync`         | `.env.example`-ში არსებული ყველა env var დოკუმენტირებულია დოკუმენტაციის ცხრილში და პირიქით                                                                                                  | დიახ                              |
| ↳ `check:deprecated-versions`  | აფიქსირებს ვერსიებს, რომლებიც პირდაპირ OmniRoute-ს მიეწერება (3.6.x და უფრო ადრინდელი). თარიღებს არ ითვალისწინებს.                                                                          | მხოლოდ `--strict`-თან ერთად       |
| ↳ `check:doc-links`            | დოკუმენტაციაში არსებული შიდა markdown ბმულები რეალურ ფაილებზე მიუთითებს (`[text]`/`(path)` ფორმა)                                                                                           | დიახ                              |
| ↳ `check:fabricated-docs`      | დოკუმენტაციაში მითითებული route-ები, env var-ები, CLI ბრძანებები, hook სახელები და ფაილის გზები კოდბაზაში არსებობს. `--strict`-ით მკაცრი შემოწმებაა; ალმის გარეშე რბილად იგნორირდება.       | დიახ (`--strict`-ის გავლით CI-ში) |
| `check:cli-i18n`               | CLI-ის `t()` გასაღებები არსებობს `bin/cli/locales/en.json`-ში (ორივე რეჟიმში); pt-BR / zh-CN / zh-TW შესაბამისობა `en.json`-თან მხოლოდ release რეჟიმში                                      | დიახ                              |
| `check:openapi-coverage`       | OpenAPI-ის სპეციფიკაცია მოიცავს რეალური route-ების ratchet-ით დადგენილ მინიმუმს                                                                                                             | დიახ                              |
| `check:openapi-security-tiers` | `openapi.yaml`-ში უსაფრთხოების დონის ანოტაციები თანმიმდევრულია `routeGuard.ts`-ის კლასიფიკაციებთან                                                                                          | **სარეკომენდაციო**                |
| `check:openapi-routes`         | `openapi.yaml`-ში არსებული ყველა path რეალურ `route.ts`-ზე მიუთითებს (ჰალუცინაციების საწინააღმდეგო შემოწმება)                                                                               | დიახ                              |
| `check:docs-symbols`           | `docs/**/*.md`-ში არსებული ყველა `/api/...` მითითება რეალურ `route.ts`-ზე მიუთითებს (ჰალუცინაციების საწინააღმდეგო შემოწმება)                                                                | დიახ                              |
| `i18n translation drift`       | `docs/i18n/**`-ის სარკეები `.i18n-state.json`-თან შედარებით — PR-ებში სარეკომენდაციოა (სარკეები განახლდება თარგმნის ტალღის მიერ), push-ისას და nightly რეჟიმში მკაცრია                      | **სარეკომენდაციო** PR-ებში        |

#### თარგმანის სარკეები წარმოებული ფაილებია (PR რეჟიმი release რეჟიმის წინააღმდეგ)

თარგმნის ტალღა (`docs/i18n-*` / `chore/i18n-*`, მათ შორის დაგეგმილი
`i18n-mirror-refresh.yml`) და რელიზის განახლება ხელახლა წერს თარგმნილ mirror-ებსა და `.i18n-state.json`-ს.
ფუნქციური PR-ები, რომლებიც root `llm.txt`-ს ცვლის, ასევე აკომიტებენ მის მექანიკურ ასლებს. Mirror-ის გეითები
რეჟიმს `scripts/check/lib/gateMode.mjs`-ის მეშვეობით ამ თანმიმდევრობით ადგენენ: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, შემდეგ კი Actions-ის ივენთი. ლოკალური გაშვებები ნაგულისხმევად `release` რეჟიმშია.

- `check:docs-sync` release რეჟიმში ყველა შემოწმებას ასრულებს. PR რეჟიმი ამოწმებს package.json/OpenAPI-ის
  ვერსიებს, root CHANGELOG-ის სათაურებსა და ჩანაცვლებულ დოკუმენტებს. `config/quality/derived-paths/*.json`-ში
  თარგმნის ავტორად გამოცხადებული head branch ორივე mirror-ის შემოწმებას მკაცრად ასრულებს. PR, რომელიც
  `llm.txt`-ს ან მის ასლებს ცვლის, მკაცრ `llm.txt` შემოწმებას ასრულებს, ხოლო PR, რომელიც თარგმნილ CHANGELOG
  mirror-ებს ცვლის — მკაცრ CHANGELOG შემოწმებას. ორივე docs job diff-ის საფუძვლად Actions-ის PR
  merge commit-ის პირველ parent-ს იყენებს. როდესაც PR root `llm.txt`-ს ცვლის, გაუშვით
  `node scripts/i18n/sync-llm-mirrors.mjs` და მისი შედეგი root ცვლილებასთან ერთად დააკომიტეთ. სხვა
  PR-ებისთვის თანმიმდევრულობის შემოწმება ითმენს მემკვიდრეობით `llm.txt`-ის აცდენას, თუ ყველა mirror არსებობს,
  ინარჩუნებს მის `---` გამყოფს და შეიცავს ან root-ის სხეულს, ან სხეულს, რომელსაც mirror-ების უმეტესობა იზიარებს.
- `check:pr-derived-paths` root `llm.txt`-ის ცვლილებასთან ერთად ამ მექანიკურ ასლებს უშვებს, როდესაც
  დაკომიტებული ასლები ემთხვევა base ვერსიებიდან copier-ის შედეგს, მათი ლოკალის სათაურების ჩათვლით.
  სხვა თარგმანებზე მოქმედებს არსებული derived-family წესები.
- pre-commit hook უშვებს `check-docs-sync.mjs --mode=pr`-ს, რადგან ჩვეულებრივი ლოკალური გაშვება
  ნაგულისხმევად release რეჟიმშია, სადაც base-იდან მემკვიდრეობით მიღებული მოძველებული mirror დაბლოკავდა
  ყოველ მომდევნო commit-ს, სანამ თარგმნის ტალღა არ გაეშვებოდა. იგივე წესი ვრცელდება Husky hook-ის მიერ
  გაშვებულ ნებისმიერ რეჟიმზე დამოკიდებულ gate-ზე: hook გადასცემს `--mode=pr`-ს, ხოლო release-რეჟიმში
  გაშვებები მკაცრ verdict-ს იძლევა.
- Mirror-ის შიგთავსის unit ტესტები (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release რეჟიმი ყველა ლოკალს ამოწმებს. PR რეჟიმი ამოწმებს მხოლოდ იმ mirror-ებს,
  რომლებიც `.i18n-state.json`-ის მიხედვით ინგლისურ source-თან მიმდინარეა (მთელი ფაილის hash-ით, ან
  იმ სექციის ჩაწერილი hash-ით, რომელსაც ტესტი ამაგრებს) და მოძველებულებს მიზეზის მითითებით გამოტოვებს.
  `target_hash` provenance-ის შემოწმებები ორივე რეჟიმში ყველა ლოკალზე სრულდება. სიახლე თითოეულ `## `
  სექციაზე განისაზღვრება, unit `run-translation.mjs` hash-ს ითვლის; გრძელი სექცია (ამ ფაილის gate
  inventory მისი დაახლოებით ნახევარია) ნიშნავს, რომ მასში ნებისმიერი ცვლილება შესაბამის mirror-ებს
  მოძველებულად ტოვებს და მათი PR-რეჟიმის შემოწმებები შემდეგ ტალღამდე გამოტოვებული იქნება. თუ anchor,
  რომელსაც ინგლისური source აღარ შეიცავს, გამოიყენება, შედარება მთელი ფაილის მიხედვით ხდება.
- `i18n translation drift` — advisory PR-ებზე, მკაცრი push-ზე, nightly-ზე და release cut-ზე, რათა
  მოძველებულმა mirror-მა release-ში ვერ გაიაროს.

`scripts/i18n/sync-llm-mirrors.mjs` (ასევე ექსპორტირებულია როგორც `syncLlmMirrors()`, `--dry-run`-ით)
ხელახლა წერს `llm.txt` mirror-ებს იმ PR-ში, რომელიც მათ source-ს ცვლის. რელიზის განახლება, თარგმნის
ტალღა და დაგეგმილი `i18n-mirror-refresh.yml` ასევე უშვებენ მას. დაგეგმილი განახლება dry run-ით
მემკვიდრეობით მიღებულ აცდენას აღმოაჩენს და `check:docs-all`-მდე ასლებს ასინქრონებს.

`docs/diagrams/`-ის ქვეშ არსებული თორმეტი README SVG გენერირებულია (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` ყველა მათგანს ხელახლა აგენერირებს). თითოეულს აქვს byte-compare unit ტესტი
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`), რომელიც release რეჟიმში დაკომიტებული ფაილის
მოძველებისას ჩავარდება; PR-ში `check:generated-artifacts` აფასებს PR-ის მიერ შეცვლილ SVG-ს, ხოლო base-ის
აცდენა release-ის განახლებას რჩება (იხილეთ [გენერირებული ფაილები და release-ზე ჩაწერილი derived baseline-ები](#generated-files-and-derived-baselines-written-at-release)) — და `check:docs-counts` კანონიკურ რიცხვებს მათი `<text>` კვანძებიდან კითხულობს — ამიტომ outline-ის
ნაბიჯი ყველა outlined სტრიქონს ფაილში უხილავი `<text>`-ის სახით ინარჩუნებს. SVG კანონიკური რიცხვების
შემოწმება კითხულობს `SVG_DIAGRAM_FILES`-ში ჩამოთვლილ ფაილებს (`scripts/check/check-docs-counts-sync.mjs`):
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, ასევე `public/images/tier-flow-dark.svg` და `tier-flow-light.svg`;
free-forever, catalog-entry, recurring-pool და scoring-factors მტკიცებები ასევე კითხულობს
`promise-pillars.svg`, `free-tier-budget.svg` და `strategies-grid.svg`-ს. რიცხვები, რომლებსაც ეს
გენერატორები ხატავენ (provider-ის ჯამური რაოდენობა, MCP tools, routing strategies, free-forever providers
და სხვ.), მოდის facts snapshot-იდან `docs/reference/derived-facts.json`, `scripts/docs/readmeFacts.mjs`-ის
მეშვეობით და არა ლიტერალებიდან, ამიტომ ნებისმიერ branch-ზე დიაგრამის ხელახლა გენერირება დაკომიტებულ
ფაილს კვლავ აწარმოებს. `free-tier-budget.svg`-ს rows ასევე იმავე snapshot-იდან მოაქვს
(`code.freeTierBudget`, catalog summary, რომელსაც facts probe იწერს), ამიტომ `FREE_MODEL_BUDGETS`-ის
ცვლილება შემდეგ განახლებაზე ბარათამდე აღწევს და CI-ს წითლად არ აქცევს.

### Derived values: `pr` და `release` gate რეჟიმები

Feature PR არასოდეს წერს მნიშვნელობას, რომელიც მისი base-ის მდგომარეობაზეა დამოკიდებული: provider,
migration, MCP-tool და strategy რაოდენობები, README SVG-ის რიცხვები, facts snapshot. ერთი ნაბიჯი
ყველა მათგანს ხელახლა ითვლის — `npm run release:refresh-derived` — რომელსაც release და nightly
derived-refresh PR უშვებენ. ამიტომ **release-ებს შორის base განზრახ ჩამორჩება live code-ს**, ხოლო gate
ან ტესტი, რომელიც tree-ს live code-ს შეადარებდა, წითელი იქნებოდა ყოველ PR-ზე მას შემდეგ, რაც sibling
provider-ს დაამატებდა. Gate-ები, რომლებიც derived მნიშვნელობებს აფასებენ, ამიტომ ორიდან ერთ რეჟიმში
ეშვებიან, რომელსაც `scripts/check/lib/gateMode.mjs` ადგენს (პირველი დამთხვევა იმარჯვებს):

1. `--mode=pr|release` ბრძანების სტრიქონში;
2. `OMNIROUTE_GATE_MODE` გარემოს ცვლადი (`pr` ან `release`);
3. ავტომატურად, GitHub Actions-ის მოვლენის მიხედვით: `pull_request`, რომლის head არ არის `release/v*`,
   `merge_group` ან `omni-queue/**`-ზე push → `pr`; ყველაფერი დანარჩენი (push, schedule,
   dispatch, release PR `release/v* → main`, ნებისმიერი ლოკალური გაშვება) → `release`.

რას ვერ გადის `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) თითოეულ რეჟიმში:

| რეჟიმი    | ვერ გადის                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | საჭიროებს ცოცხალ ფაქტებს |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `release` | ყოველი შემოწმება, ხეში შეგროვებულ ფაქტებთან მკაცრი თანხვედრით (ქცევა, რომელიც gate-ს ყოველთვის ჰქონდა): მოძველებული რაოდენობა, ვერსია, coverage-ის ზღვარი ან SVG-ის რიცხვი არის STRICT აცდენა                                                                                                                                                                                                                                                                                         | დიახ                     |
| `pr`      | მხოლოდ ის, რაც ცვლილებამ შეცვალა, PR-ის base-თან შედარებით იმავე claim extractor-ებით: (1) მართული მნიშვნელობა, რომელიც base-ში ამ შემოწმებისა და ფაილისთვის არ არსებობდა („PR-მა შეცვალა მართული რიცხვი — აღადგინეთ სტრიქონი base-ის ტექსტზე“); (2) სავალდებულო claim, რომელსაც base შეიცავდა და head-მა დაკარგა. კონტენტის ინვარიანტები, რომლებსაც ფაქტები არ სჭირდება, release რეჟიმის მსგავსად ეშვება; მხოლოდ release-ისთვის განკუთვნილი შემოწმებები ჩამოთვლილია და გამოტოვებულია | არა                      |

აგენტის ინსტრუქციის ფაილები საერთოდ არ შეიცავს წარმოებულ რაოდენობებს: `AGENTS.md`, `llm.txt` (და მისი
`docs/i18n/*/llm.txt` ასლები), bs `AGENTS.md`-ის fork-ი, `open-sse/services/AGENTS.md`,
`src/shared/constants/agentSkills.ts`, `skills/README.md` და ყველა `skills/*/SKILL.md` მიუთითებს
წყაროზე (მაგალითად, `ROUTING_STRATEGY_VALUES`-ზე `src/shared/constants/routingStrategies.ts`-ში)
და სანაცვლოდ `npm run facts`-ზე. ინვარიანტი „No derived counts (agent-instruction file …)“ ორივე რეჟიმში
ვერ გადის, თუ იქ რაოდენობაა (providers, migrations, MCP tools და scopes, routing strategies, scoring factors,
mode packs), ამიტომ release-ის განახლებას ინსტრუქციის ფაილის ხელახლა ჩაწერა აღარ უწევს.

`pr` რეჟიმში writer-ის branch-ებს შეუძლიათ მართული მნიშვნელობების შეცვლა: `chore/derived-*` (ღამის
განახლების PR), `release/v*` და თარგმნის ტალღები `docs/i18n-*` და `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue batch-ები (`merge_group`, Mergify-ის draft-ები,
`omni-queue/**`) ხელახლა არ მოწმდება: ისინი აჯამებს PR-ებს, რომლებიც gate-მა უკვე სათითაოდ შეაფასა.

გამოსვლის კოდები: `0` სუფთაა · `1` STRICT აცდენა (ან soft აცდენა `--strict`-თან ერთად) ან მართული
მნიშვნელობის დარღვევა · `2` ინფრასტრუქტურის პრობლემა — კოდის ფაქტების შეგროვება ვერ მოხერხდა (tsx probe
ჩაიშალა ან ვადა ამოეწურა; timeout არის `OMNIROUTE_FACTS_TIMEOUT_MS`, ნაგულისხმევად 600000 ms) ან CI-ში PR-ის diff
base ვერ განისაზღვრა. გამოსვლის კოდი 2 არასოდეს ნიშნავს დოკუმენტაციის აცდენას: ხელახლა გაუშვით job ან
გაასწორეთ გარემო.

სად ეშვება თითოეული რეჟიმი:

| სად                                                                                                           | რეჟიმი                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ფუნქციის PR — `ci.yml` job `docs-sync-strict`, `quality.yml` step "დოკუმენტაციის სიზუსტე"                     | `pr` (ავტომატური); job base-ს გადასცემს როგორც `BASE_SHA`-ს და checkout-ს ახორციელებს `fetch-depth: 2`-ით                                                                                                             |
| `merge_group`, `omni-queue/**` კანდიდატები, merge train-ის სრული gate სია                                     | `pr`                                                                                                                                                                                                                  |
| Release PR (`release/v* → main`), push-ები, დაგეგმილი და ხელით გაშვებები                                      | `release`                                                                                                                                                                                                             |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                  | HARD ელემენტები სრულდება `OMNIROUTE_GATE_MODE=pr`-ით („დაარღვია თუ არა base-მა?“); DRIFT ელემენტი `derived-refresh` სრულდება `npm run release:refresh-derived -- --check`-ით (მკაცრი ხედი, არასოდეს ხსნის base-red-ს) |
| Release (`/generate-release` ფაზები 0a და 1; skill-ის wiring ცალკე owner-approved ცვლილებაა)                  | `npm run release:refresh-derived` წერს derived ფაილებს; release PR-ის საკუთარი შემოწმებები შემდეგ `release` რეჟიმში სრულდება                                                                                          |
| `nightly-derived-refresh.yml` (ყოველდღიურად, უმაღლესი `release/vX.Y.Z`, გამოტოვებულია release-freeze-ის დროს) | `npm run release:refresh-derived -- --profile=nightly`; diff-ის არსებობისას ღიად ტოვებს ONE PR-ს `chore/derived-refresh`-დან; არასოდეს აერთიანებს                                                                     |

ამის უკან მდგომი ბრძანებები:

- `npm run facts` ყველა derived რიცხვს JSON-ის სახით ბეჭდავს (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` ბეჭდავს ერთ მნიშვნელობას, `--snapshot` კი live tree-ის ნაცვლად commit-ებულ snapshot-ს კითხულობს. Exit 2, როდესაც facts-ის შეგროვება შეუძლებელია.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) derived ფაილებს ერთი გავლით, ამ თანმიმდევრობით, ხელახლა ითვლის (`--only=`-ის step id-ები): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate-ის rewrite plan, რომელიც docs-ზე გამოიყენება და შემდეგ მათ `docs/i18n/` mirror-ებში გადადის),
  `readme-diagrams`, `skills` (გენერირებული `SKILL.md`), `e2e-timings` (გამოტოვებულია, სანამ tree-ში
  `syncE2eTimings` არ იქნება), `ui-keys` (წაშლის `en.json`-იდან ამოღებულ key-ებს და, `--rewritten-since=<ref>`-თან ერთად — ნაგულისხმევად `origin/main` — ხელახლა რიგში აყენებს ბოლო release-ის შემდეგ გადაწერილ ინგლისურ მნიშვნელობებს; მნიშვნელობები ითარგმნება იმავე გაშვებაში environment-ში ან `.env`-ში კონფიგურირებული backend-ით (`OMNIROUTE_TRANSLATION_*`, იკითხება მხოლოდ ეს key-ები) ან Google engine-ით. Backend-ის გარეშე ის არასოდეს წერს `__MISSING__` marker-ებს: release profile ვერ გადის, nightly გამოტოვებს key-ებს, ხოლო `--allow-untranslated` მათ განზრახ წერს), `llm-mirrors` და `verify-generated` (ჩაწერის შემდეგ release რეჟიმში `check:generated-artifacts`
  და `check:agent-skills-sync` უნდა გავიდეს წარმატებით; გამოტოვებულია `--check`-ში და მაშინ, როდესაც
  `--only` მას არ მოიცავს; შეცდომა არის exit 2). `changelog` step არჩევითია (`--with-changelog`, მხოლოდ release profile-ში). `--profile=nightly`
  არასოდეს ეხება version claim-ს. `-- --check`-თან ერთად ის არაფერს წერს და აბრუნებს exit 1-ს, როდესაც რომელიმე ფაილი შეიცვლებოდა ან managed მნიშვნელობას ხელით რედაქტირება სჭირდება (ჩამოთვლის ორივეს); infrastructure failure-ისას აბრუნებს exit 2-ს. `--json` შედეგს JSON-ის სახით ბეჭდავს. `docker-pulls` step Docker Hub-ზე `diegosouzapw/omniroute`-ისა და `cheaperinference/omniroute`-ის pull count-ებს აჯამებს და formatted badge-ს `docs/badges/docker-pulls.json`-ში წერს. Step გამოტოვებულია `--check`-ში და refresh გრძელდება არსებული badge file-ის უცვლელად შენარჩუნებით, თუ Docker Hub-ის request ვერ შესრულდა.
- `docs/reference/derived-facts.json` არის facts-ის snapshot, რომელიც ბოლო refresh-მა გამოიყენა. მას მხოლოდ refresh წერს. README SVG generator-ები მას კითხულობენ, ხოლო PR-time unit test-ები commit-ებულ docs-სა და generated file-ებს მას ადარებენ — არასოდეს live code-ს. Suite-ის ერთადერთი live comparison არის „release refresh ხურავს ციკლს“ `tests/unit/check-docs-counts-sync.test.ts`-ში: live facts-ით refresh-ის rewrite plan-ის მეხსიერებაში გამოყენებისას აღარ რჩება არცერთი STRICT drift, რომელსაც ის არ აცნობებს, და ხელახლა დაგეგმვა არაფერს ცვლის.

ლოკალურად გასამეორებლად (ლოკალური გაშვება ნაგულისხმევად `release`-ზე მუშაობს):

```bash
npm run check:docs-counts                                       # release: მკაცრი, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # რაზე ფასდება ფუნქციის PR
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # რის გადაწერას შეასრულებდა release
```

გადაჭრადი base-ის გარეშე (არც `BASE_SHA`/`BASE_REF`, არც ლოკალური `origin/release/v<version>`) ლოკალური
`pr` გაშვება ბეჭდავს გაფრთხილებას და failure-ის ნაცვლად diff-ს გამოტოვებს.

### Job: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                                                            | Blocking                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n გასაღებების დაფარვა არის ≥ 65%                                                                                                                                                                                               | Yes (both modes)        |
| `check:ui-icu`                    | ყველა UI კატალოგის ყოველი შეტყობინება კომპილირდება `IntlMessageFormat`-ით                                                                                                                                                            | Yes (both modes)        |
| `check-ui-value-drift` (inline)   | გადაწერილი ინგლისური **მნიშვნელობა** აღარ ტოვებს მოძველებულ თარგმანს                                                                                                                                                                 | Yes (release mode only) |
| `check-new-key-coverage` (inline) | ყოველი **ახალი** ინგლისური გასაღები ნათარგმნია ყველა ლოკალში — `__MISSING__:` მარკერი უარყოფილია                                                                                                                                     | Yes (release mode only) |
| `check-key-completeness` (inline) | ყოველი UI კატალოგი (ხოლო `--catalog=cli`-ით — ყოველი CLI კატალოგიც) შეიცავს ზუსტად მისი `en.json`-ის გასაღებების ერთობლიობას; `pr` რეჟიმში, ყოველი კატალოგი, რომელიც PR-მა შეცვალა, შემოწმდება merge base-ზე საკუთარ მდგომარეობასთან | Yes (both modes)        |
| `check-translation-ratio`         | თითოეული ლოკალის რეალური თარგმანის თანაფარდობა (ინგლისურის იდენტური / placeholder / დასაშვები სიიდან გამოტოვებული მნიშვნელობები) არ უნდა აღემატებოდეს `config/quality/i18n-translation-baseline.json` + slack-ს                      | Yes (release mode only) |

საჭიროებს `fetch-depth: 0`-ს — value-drift gate ადარებს `en.json`-ს merge base-ს.

**ორი რეჟიმი (2026-11-13-დან).** Feature PR ამატებს ან გადაწერს გასაღებებს `en.json`-ში (და
`bin/cli/locales/en.json`-ში) და სხვა ლოკალს არ ეხება; `check:pr-derived-paths` (`pr-test-policy` job,
`config/quality/derived-paths/translation.json` family) ჩავარდნის შემთხვევაში აჩერებს feature PR-ს,
რომელიც ამას აკეთებს. სხვა ლოკალები სრულდება თითოეული release-ის დროს
`release:refresh-derived`-ით, რომელიც იძახებს `syncUiKeys()`-ს `scripts/i18n/sync-ui-keys.mjs`-ში
(ამატებს გამოტოვებულ გასაღებებს, შლის წაშლილებს, გადაწერილი ინგლისურის თარგმანებს აღნიშნავს
`rewrittenSinceRef`-ით, თარგმნის), ან translation wave-ის მეშვეობით.
Gate-ები რეჟიმს კითხულობენ `scripts/check/lib/gateMode.mjs`-დან: `pr` რეჟიმში (feature PR-ები,
`merge_group`, `omni-queue/**`) ზემოთ აღნიშნული release-mode gate-ები ბეჭდავენ `SKIP reason=pr-mode`-ს
და ასრულებენ მუშაობას 0-ით; `release` რეჟიმში (release PR, `main`-ზე push-ები,
`workflow_dispatch`, ლოკალური გაშვებები) ისინი კვლავ მკაცრია, როგორც ადრე, ხოლო release PR-ზე
diff-aware gate-ები იღებენ `BASE_REF=origin/main`-ს, ამიტომ აფასებენ ციკლის განმავლობაში დამატებულ
ან გადაწერილ ყველა გასაღებს. feature-PR-ის შედეგის ადგილობრივად წინასწარი ნახვა შესაძლებელია
`--mode=pr`-ით.

PR, რომელიც `pr` რეჟიმში კვლავ ცვლის ლოკალის კატალოგებს (translation wave, release refresh,
translation-only fix), არ გამოტოვებს შემოწმებას: `check-key-completeness` ამოწმებს მის მიერ შეცვლილ
თითოეულ კატალოგს merge base-ზე იმავე კატალოგთან (`scripts/i18n/lib/touched-catalogs.mjs`) და
ჩავარდნის მიზეზი ხდება კატალოგიდან დაკარგული გასაღები, გასაღები, რომელიც `en.json`-ს აკლია,
რეალური თარგმანის `__MISSING__:` მარკერად ან ინგლისურ ტექსტად ქცევა, ან მნიშვნელობა, რომელიც
აღარ ახდენს იმ ინგლისური სტრიქონის placeholder-ების/ტეგების ინტერპრეტაციას, რომელსაც PR არ შეხებია.
PR-ში ახალი კატალოგი უნდა შეიცავდეს `en.json`-ის გასაღებების სრულ ერთობლიობას. ეს ფარავს იმ
კატალოგებისთვის, რომლებსაც PR ეხება, იმას, რასაც ratio და CLI-parity gate-ები დაინახავდნენ.

ლოკალის parity-ის unit test-ები (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) იმავე რეჟიმებს მიჰყვებიან `tests/_helpers/localeParityMode.ts`-ის
მეშვეობით: `pr` რეჟიმში ისინი ტოვებენ key-parity assertion-ებს და placeholder parity-ს იმ
გასაღებებისთვის, რომელთა ინგლისურიც merge base-ის შემდეგ შეიცვალა, release refresh-ს უტოვებენ
(ყველა გასაღებს, როცა unit-test job-ის shallow checkout მას ვერ კითხულობს). ეს helper არის
რეჟიმზე დამოკიდებული skip-ის **ერთადერთი** სანქცირებული გამოყენება:
`check:test-masking` ითვლის `.skip(`-ებს და `{ skip: true }`-ს, მაგრამ არა გამოთვლილ
`{ skip: "<reason>" }`-ს, რომელსაც ის აბრუნებს, ამიტომ `tests/unit/locale-parity-mode.test.ts`
აფიქსირებს იმ test-ების სიას, რომლებსაც მისი გამოყენება ნებადართული აქვთ — ერთის დამატება ამ
სიის გადახედვას საჭიროებს.

#### `check-ui-value-drift` — მოძველებული თარგმანის gate

იჭერს i18n-ის იმ რეგრესიას, რომელსაც სხვა gate-ები სტრუქტურულად ვერ ხედავენ: ინგლისური მნიშვნელობა
გადაწერილია, ხოლო წინა ინგლისურიდან ნაწარმოები თარგმანები უცვლელი დარჩა, ამიტომ
არაინგლისურენოვანი მომხმარებლები კვლავ კითხულობენ თავდაჯერებულად ფორმულირებულ, მაგრამ ახლა უკვე
არასწორ ტექსტს.

ეს რეალურად გაეშვა. `oauthModal.googleOAuthWarning` გადაიწერა, როდესაც Antigravity-ის
login helper დაემატა (#5203); **43 ლოკალიდან 39**-მა შეინარჩუნა ტექსტი, რომელიც ოპერატორებს
ეუბნებოდა, „დააკოპირეთ სრული URL და ჩასვით ქვემოთ“ — პროცესი, რომელიც ამ პროვაიდერისთვის ვერ
სრულდება. ეს შეუმჩნეველი დარჩა #8463-მდე, რადგან:

- `sync-ui-keys` ავსებს მხოლოდ **არარსებულ** გასაღებებს და არასდროს ასწორებს **მოძველებულებს**;
- `check-ui-keys-coverage` ითვლის გასაღების _არსებობას_, ამიტომ მოძველებული თარგმანი დაფარულად ითვლება;
- `check-translation-drift` აკონტროლებს `docs/i18n/<locale>/**.md` დოკუმენტაციის ასლებს —
  ის არასდროს კითხულობს `src/i18n/messages/*.json`-ს. ის ეშვება `docs-sync-strict` job-ში:
  PR-ებზე საკონსულტაციო რეჟიმში, push-სა და nightly გაშვებებზე კი მკაცრ რეჟიმში; translation wave
  აახლებს ასლებს და არა feature PR-ს.

**საბაზისო ვერსიაზე არა, ცვლილებებზე ორიენტირებული.** ის ადარებს `en.json`-ს merge base-ში სამუშაო ხესთან; ყველა გასაღებისთვის, რომლის ინგლისური მნიშვნელობაც შეიცვალა, ნებისმიერი ლოკალი, რომელიც ჯერ კიდევ უცვლელ თარგმანს შეიცავს, მოძველებულია. ეს განზრახ **ყინავს წინასწარ არსებულ დავალიანებას** — diff ვერ გამოავლენს, რომელი ძველი ინგლისური ტექსტიდან მომდინარეობს დიდი ხნის წინ არსებული თარგმანი, ამიტომ gate აფასებს მხოლოდ იმას, რასაც მიმდინარე ცვლილება ეხება. ალტერნატივა (თითოეული გასაღებისთვის hash baseline) მოითხოვდა დაახლოებით 600 კბ-იან გენერირებულ ფაილს, რაც 3-ჯერ აღემატება უდიდეს არსებულ baseline-ს და იცვლება ყოველ i18n PR-ზე.

ამის დაკმაყოფილების ორი გზა არსებობს:

1. განაახლეთ შესაბამისი თარგმანები, ან
2. დააყენეთ ისინი `__MISSING__:<new english>`-ზე — runtime შემდეგ გამოიყენებს შესწორებულ ინგლისურ ტექსტს
   (`src/i18n/request.ts::deepMergeFallback`, #7258), ხოლო გასაღები თარგმნის რიგში მოხვდება.

თუ სტრიქონის **მნიშვნელობა** შეიცვალა, უპირატესობა მიანიჭეთ **გასაღების გადარქმევას**: ახალი გასაღები მოძველებულ თარგმანს ვერ გადაიღებს. სწორედ ეს მიდგომა გამოიყენა #8463-მა.

```bash
npm run i18n:check-value-drift          # მკაცრი (რასაც CI უშვებს)
npm run i18n:check-value-drift:warn     # მხოლოდ ანგარიშის შექმნა
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

აბრუნებს 0-ს `SKIP reason=base-unresolved`-ით, როდესაც საბაზისო კატალოგის წაკითხვა შეუძლებელია (shallow clone საბაზისო ref-ის გარეშე), `check-openapi-breaking`-ის ანალოგიურად. მხოლოდ release რეჟიმი: feature PR ინგლისურ ტექსტს თავიდან წერს და აქ ჩერდება; release refresh აღნიშნავს მის მიერ ხელუხლებლად დატოვებულ თარგმანებს
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, იგივე `findStaleTranslations`).

### Job: `i18n`

i18n-ის ვალიდაციის სრული მატრიცა (თითო job თითო ლოკალზე). მთელი job მხოლოდ საინფორმაციოა.

| Script                          | ამოწმებს                          | ბლოკირება                                                |
| ------------------------------- | --------------------------------- | -------------------------------------------------------- |
| `validate_translation.py quick` | თითოეულ ლოკალში თარგმნის სისრულეს | **საინფორმაციო** (`continue-on-error: true` მთელ job-ზე) |

### Job: `pr-test-policy`

ეშვება მხოლოდ pull request-ებზე.

| Script                 | ამოწმებს                                                                                                                                                                 | ბლოკირება |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `check:pr-test-policy` | PR-ებს, რომლებიც საწარმოო კოდს ცვლიან `src/`, `open-sse/`, `electron/` ან `bin/`-ში, უნდა ჰქონდეთ ტესტები ან განაახლონ ისინი (Hard Rule #8)                              | დიახ      |
| `check:test-masking`   | შეცვლილი ტესტის ფაილები არ ამცირებს assert-ების ჯამურ რაოდენობას და არ ამატებს `assert.ok(true)` ტავტოლოგიებს                                                            | დიახ      |
| `check:pr-evidence`    | PR-ის აღწერაში ცვლილებისთვის ტესტის/VPS-ის მტკიცებულებაა მითითებული (Hard Rule #18-ის მექანიზებული შემოწმება PR-ის ტექსტში grep-ის გამოყენებით — მყიფეა, იხილეთ Backlog) | დიახ      |

### Job: `test-vitest`

ეშვება `build`-ის შემდეგ. შეცდომის შემთხვევაში merge-ს ბლოკავს.

| Suite            | ამოწმებს                                                            | ბლოკირება                                                                                                                        |
| ---------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP სერვერს (110 ხელსაწყო), autoCombo-სა და cache-ს — vitest runner | დიახ                                                                                                                             |
| `test:vitest:ui` | UI კომპონენტების ტესტებს — vitest runner                            | **ბლოკირება** — წინასწარ არსებული შეცდომები ცალსახად გამორიცხულია `vitest.config.ts`-ში; ახალი შეცდომები job-ს ჩავარდნის მიზეზია |

### Job: `test-doc-pinned`

ეშვება pull request-ზე, რომელშიც არ არის კოდი, რომელიც ცვლის დოკუმენტებს ან შეტყობინებების კატალოგებს
(`code != 'true'` და `docs == 'true'` ან `i18n == 'true'`). შეცდომის შემთხვევაში merge-ს ბლოკავს
(დაშვების პირობა `pr-without-code`, რომელიც job-ის `if`-ს იმეორებს).

ასეთი PR გამოტოვებს unit, Vitest და integration job-ებს, თუმცა ზოგი ტესტი დოკუმენტს ან
კატალოგს ფაილად კითხულობს (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28-მდე ისინი მხოლოდ omni-queue batch-ში ეშვებოდა, სადაც
დოკუმენტების PR-ის მიერ ერთ-ერთი მათგანის გაფუჭება მთელ batch-ს წითლად აქცევდა.

| Script                                        | რას აკეთებს                                                                                                                                     |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | ჩამოთვლის tracked ტესტის ფაილებს, რომლებშიც მოხსენიებულია შეცვლილი დოკუმენტი ან კატალოგი, ან დირექტორია, რომელიც მას შეიცავს                    |
| `scripts/quality/run-doc-pinned-tests.mjs`    | ამ სიას უშვებს `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` და `test:vitest:ui` ბრძანებებით, რომლებიც `package.json`-დან იკითხება |

შეცვლილი ფაილები იკითხება pull request-ის merge commit-იდან, merge-ის მიმართ პირველი parent-ის გამოყენებით
(`git diff --name-only --no-renames HEAD^1 HEAD`): რას ცვლის PR base-ის tip-ზე ზემოდან, rename-ის ორივე გზით.
job არც ერთ event SHA-ს არ ასახელებს და არაფერს fetch-ავს; ის ჩავარდება, თუ checkout ორპარენტიან merge-ს არ წარმოადგენს.

ტესტი ფაილს ასახელებს path literal-ით, import-ით (relative გზით ან `@/` და `@omniroute/open-sse/` alias-ების გავლით), ან interpolation-იანი template-ით, რომლის სტატიკური დირექტორიაც ითვლება (`docs/i18n/${locale}/...` ასახელებს `docs/i18n`-ს). მოჰყვება helper-ების ერთი დონე: `tests/` ან `scripts/`-ში არსებული არატესტური მოდული, რომელიც შეცვლილ ფაილს ასახელებს, pin-ავს ყველა ტესტს, რომელიც მას import-ავს ან მის path-ს ასახელებს. შერჩევა ტესტის გაშვების სასარგებლოდ ცდება. ფაილი, რომელსაც ამ job-ის არც ერთი suite არ აგროვებს (e2e spec, ქვეპაკეტის ტესტი), job-ის შეჯამებაში ჩამოითვლება და არ გაეშვება.

ცარიელი არჩევანი სამუშაოს ნებისმიერი ინსტალაციის დაწყებამდე ასრულებს. დიფში კოდის არსებობისას სამუშაო გამოტოვებს: unit, Vitest-ისა და integration-ის სამუშაოები ყველა ტესტს ყოველ ჯერზე უშვებს.

რასაც არჩევანი ჯერ კიდევ ვერ ხედავს და ამიტომ მხოლოდ batch-ში ეშვება:

- დოკუმენტს, რომელზეც ორი ან მეტი დამხმარე მოდულის გავლით მიიღწევა (დამხმარის დამხმარე);
- დოკუმენტს, რომელსაც ტესტის მიერ გაშვებული სკრიპტი კითხულობს ისე, რომ სკრიპტის ბილიკი ლიტერალის სახით მითითებული არ არის, ან რომელსაც `src/`-ის ან `open-sse/`-ის ქვეშ მდებარე მოდული კითხულობს, რომელსაც ტესტი იმპორტირებს.

### Nightly workflows (დაგეგმილი, საინფორმაციო)

ეს სამუშაოები cron-ის განრიგით (და `workflow_dispatch`-ით) ეშვება და არასდროს ეშვება PR-ებზე. ყველა მათგანი საინფორმაციოა.

| Workflow               | Validates                                                                                                                                                                               | Blocking         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `nightly-property`     | fast-check-ის property-ტესტები შემთხვევითი seed-ითა და გაშვებების დიდი რაოდენობით                                                                                                       | **საინფორმაციო** |
| `nightly-resilience`   | heap-ის ზრდის ზღვარი, chaos fault-injection, k6-ის დატვირთვისა და ხანგრძლივი მდგრადობის ტესტირება                                                                                       | **საინფორმაციო** |
| `nightly-llm-security` | promptfoo-ს injection guard (block რეჟიმი) + garak-ის probes (provider secret-ის გარეშე გამოტოვებულია)                                                                                  | **საინფორმაციო** |
| `nightly-schemathesis` | OpenAPI-ის კონტრაქტის fuzzing (schemathesis) გაშვებული OmniRoute-ის წინააღმდეგ `docs/openapi.yaml`-ის გამოყენებით — ავლენს სპეციფიკაციის დარღვევებს / დაუმუშავებელ 500-ებს (ფაზა 8 B.4) | **საინფორმაციო** |
| `nightly-mutation`     | Stryker-ის mutation-testing-ის ქულა fast unit lane-ზე — გადარჩენილი მუტანტები სუსტ ასერტებს ავლენს                                                                                      | **საინფორმაციო** |
| `nightly-compat`       | Node-ის ძრავის თავსებადობის მატრიცა მხარდაჭერილ `engines.node` დიაპაზონებში                                                                                                             | **საინფორმაციო** |

წარმადობის საბაზისო მაჩვენებლები (heap, TTFB, build-ის დრო) იწერება, მაგრამ ზღვრულად არ კონტროლდება: იხილეთ [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## სიჩქარის ფაზა (2026-08-30 → v4.0 LTS): ყოველი საბაზისო ხაზი შესუსტებულია 20%-ით

მფლობელის გადაწყვეტილება (2026-08-30): v4.0 მოდულარიზაციამდე, გადაზიდვის სიჩქარე უფრო მნიშვნელოვანია, ვიდრე ვალის ხაზის შენარჩუნება. ყოველი** რიცხვითი** რაკეტის საბაზისო ხაზი გაფხვიერდა 20%-ით ერთი აუდიტორული პასით და ფაზა გამოცხადებულია `config/quality/quality-baseline.json` ში:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| რა შეიცვალა                                                                                                                                                                                               | სად                                                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — ქვედა-უკეთესი ითვლის × 1.2, უფრო მაღალია-უკეთესი პროცენტები ÷ 1.2 (დაფარვის სართული 60 შენარჩუნებულია, `eslintErrors` რჩება 0, `eslintWarnings` 0 → გაყინული ჩახშობის რაოდენობის 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` ჩანიშვნები ჩამოთვლილია ყველა → მდე შემდეგ)       |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                          | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, ყოველი `frozen[*]` / `testFrozen[*]` ხაზის ქუდი × 1.2                                                                                                                                   | `file-size-baseline.json`                                                                              |
| თითო ფაილი / თითო TS კოდი ითვლის × 1.2                                                                                                                                                                    | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                       | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` ხდება საკონსულტაციო ხოლო `_policy.requireTighten === false`                                                                                                                           | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| ღამის `bank-ratchet-shrinks` პაუზებს (იგი გაზომილი შეკუმშვის კუმშვით და სათავეს გააუქმებს)                                                                                                                | `.github/workflows/nightly-release-green.yml`                                                          |

დაშვებული სიები (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`,…) არის** არა** ბიუჯეტები და არ შეხებია. Pass/fail პოლიტიკის კარიბჭე (საიდუმლოები, SQL წესები, docs/env კონტრაქტი, i18n პარიტეტი, ერთეული ტესტები) უცვლელია — წითელი ტესტი კვლავ წითელი ტესტია.

**ხელსაწყოები**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ერთჯერადი რელაქსაცია (`scripts/quality/relax-baselines.mjs`); უარს ამბობს ორჯერ ერთი და იმავე შენიშვნით გაშვებაზე.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — ზომავს ყველა ციფრულ კარიბჭეს ისე, როგორც ამას CI აკეთებს და ბეჭდავს დარჩენილ სათავეს თითო კარიბჭეზე (`scripts/quality/baseline-headroom.mjs`). ღამის `baseline-headroom` სამუშაო აქვეყნებს ცხრილს სამუშაო პროცესის შეჯამებაში და ატვირთავს მის JSON/Markdown ანგარიშს, როგორც `baseline-headroom-<run_id>`, ინახება 90 დღის განმავლობაში. გაფრთხილება და კრიტიკული რიგები განსაზღვრავს კარიბჭეებს მათი ქუდის 10%-ში ან უკვე მის ზემოთ. გადახედეთ ამ ანგარიშებს, როგორც ადრეული გაფრთხილება მოხმარებული ბიუჯეტის შესახებ; შეამოწმეთ შეურაცხმყოფელი კარიბჭის `_rebaseline_*` შენიშვნები. სამუშაო აღარ ქმნის ან განაახლებს მუდმივ საკითხს; #12149 ინახავს ადრინდელი მოხსენების ისტორიას.

**ახალი კოდის რეჟიმი (Clean-as-You-Code) — 2026-08-30 წლიდან, მხოლოდ PR სწრაფი გზა**

`pull_request` მოვლენებზე `quality.yml` გადადის `--base-ref <PR base SHA>` -ზე `check:file-size`, `check:complexity-ratchets` და `check:dead-code`. `check:complexity-ratchets` და `check:dead-code` სთვის კარიბჭე ადარებს HEAD შერწყმის ფუძესთან** შემოიფარგლება მხოლოდ იმ ფაილებით, რომლებსაც PR შეეხო** (`scripts/check/newCodeMode.mjs`: შერწყმის ბაზა მატერიალიზებულია გადაყრილ `git worktree` ში, ESLint/knip გაშვებულია იქ და HEAD ზე, თითო ფაილის რაოდენობა განსხვავდება):

- **ბლოკირება** — PR დაამატა cyclomatic/cognitive დარღვევები ან მკვდარი ექსპორტი შეცვლილ ფაილებში (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` ჟურნალში);
- **საკონსულტაციო** — გლობალური ჯამი გაყინული საბაზისო ხაზის წინააღმდეგ. მემკვიდრეობით მიღებული დრიფტი არასოდეს აწითლებს უდანაშაულო PR; დრიფტი ხელახლა იყინება გამოშვების შეჯერებისას და უყურებს სათავე ოთახის სამუშაოს.

`check:file-size` იყენებს საბაზისო ref-ს საკუთარი პირობებით (`scripts/check/check-file-size.mjs`, #8522): ის ამოწმებს ხეში არსებულ ყველა წყაროს და სატესტო ფაილს, კითხულობს თითოეული სტრიქონის რაოდენობას PR ბაზაზე `git show` ით და არღვევს ფაილს მხოლოდ მაშინ, როდესაც ის გაიზრდება საბაზისო ჭერის (`frozen` / `testFrozen`, ან `cap` / `testCap` ) და ფაილის საბაზისო ზომის გარეთ. ფაილი, რომელიც უკვე დრეიფირებულია ბაზაზე, ამიტომ არასოდეს აწითლდება უდანაშაულო PR.

`check:boundary:ratchet` იყენებს იმავე წესს მის ერთ რიცხვზე (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): PR მოვლენებზე, როგორც `quality.yml` სწრაფი კარიბჭე, ასევე `ci.yml` lint სამუშაო გადის PR საფუძველს SHA, ბაზის ჩადენა იზომება `git archive` ექსპორტიდან და PR მარცხდება მხოლოდ მაშინ, როდესაც მისი `open-sse → src` კიდეების რაოდენობა აღემატება `metrics.boundaryOpenSseToSrc` და ფუძის რაოდენობას. ჭერის ზემოთ ბაზის დრიფტი არის მოხსენებული (`base drift herdado`), მაგრამ არასოდეს წითლდება უდანაშაულო PR; push → main ინარჩუნებს აბსოლუტურ ჭერს, და გადაუჭრელი ბაზა SHA ისევ მასზე მოდის გაფრთხილებით. შედარებითი წარუმატებლობის შემთხვევაში, კარიბჭე ჩამოთვლის ათამდე იმპორტის კიდეებს, რომლებიც არ არის ფუძიდან `[boundary] new edge: <from> → <to>` ვერდიქტიმდე და აცნობებს რამდენი გამოტოვებულია. GitHub ქმედებებში, თითოეული ჩამოთვლილი კიდე ასევე აწარმოებს შეცდომის ანოტაციას, რომელიც დაკავშირებულია იმპორტირებულ ფაილთან, როდესაც მისი ბილიკი ჯდება 200-სიმბოლოიანი ჩვენების ლიმიტის ფარგლებში და არ შეიცავს მემკვიდრეობით `##[` workflow-command მარკერს.

omni-queue კანდიდატი (ბიძგი `omni-queue/**` მდე, იხ. [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) იღებს იგივე მოპყრობას, როგორც pull მოთხოვნა: ორივე სამუშაო ნაკადი გადის კანდიდატის ბაზას (`needs.changes.outputs.candidateBase`) როგორც `--base-ref`, და `check:ts7-diagnostics-ratchet` ასევე ეწინააღმდეგება მას. ორი ახალი კოდის კარიბჭისთვის შედარების საფუძველია ის, რომ SHA თავად არის და არა ზედა შერწყმის პირველი მშობელი, ასე რომ, ჯგუფის ყოველი pull მოთხოვნა შეფასებულია.

`workflow_dispatch` გაშვებები, გათავისუფლების მწვანე სვიპი და ღამის სათავე სამუშაოს არ აქვთ PR ბაზა და ინარჩუნებენ აბსოლუტურ (გლობალურ) შედარებას. დაფარვა, დუბლირება და ტიპის დაფარვა ამჟამად რჩება გლობალურად (მათი ხელსაწყოები არ აწარმოებენ თითო ფაილზე იაფად განსხვავებას) — კანდიდატები იგივე მკურნალობისთვის.

**ფაზის დახურვა v4.0-ზე (LTS = უფრო მჭიდრო, ვიდრე ადრე, არა "ჩვეულებისამებრ")**

1. სუფთა `release/v4.0.0` წვერიზე: `npm run quality:headroom --json` ჩანაწერისთვის, შემდეგ `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, თითოეული ტიპის შემოწმების კარიბჭის `--update` — ყოველი საბაზისო ხაზი ეცემა გაზომილ მნიშვნელობამდე.
2. წაშალე `_policy` `quality-baseline.json` დან (ხელახლა შეიარაღება `--require-tighten` და ღამის ბანკინგი), აღადგინე `THRESHOLD = 36` (ან უფრო მაღალი) `check-openapi-coverage.mjs` ში.
3. გაზომვის მიღმა გამკაცრდით, სადაც მოდულარიზაციამ შედეგი გამოიღო: ფაილის ზომა `cap` დააბრუნეთ 1000-მდე (ან 800), დაფარვის სართულები + 5, მკვდარი ექსპორტი 0 მოდულირებული პაკეტებისთვის.

## Ratchet-ის საბაზისო მნიშვნელობა (`quality-baseline.json`)

Ratchet-ის ძრავა (`scripts/quality/check-quality-ratchet.mjs`) კითხულობს `quality-baseline.json`-ს
და ადარებს მას ახლად შეგროვებულ `quality-metrics.json`-ს. ნებისმიერი მეტრიკა, რომელიც
epsilon-ზე მეტად უარესდება, ბილდს ჩავარდნილად აქცევს. `ci.yml`-ში ძრავა ორჯერ ეშვება, საბაზისო
მნიშვნელობების ურთიერთგამომრიცხავ ნაწილებზე: `--only coverage.` `test-coverage`-ში და
`--except coverage.` `quality-gate`-ში (იხილეთ
[Coverage ratchet ეშვება `test-coverage`-ში](#the-coverage-ratchet-runs-in-test-coverage)).

ამჟამად თვალყურის დევნებადი მეტრიკები:

| მეტრიკა               | მიმართულება | მნიშვნელობა                                          |
| --------------------- | ----------- | ---------------------------------------------------- |
| `eslintWarnings`      | `down`      | ESLint-ის გაფრთხილებების რაოდენობა არ უნდა გაიზარდოს |
| `coverage.statements` | `up`        | ინსტრუქციების დაფარვა არ უნდა შემცირდეს              |
| `coverage.lines`      | `up`        | ხაზების დაფარვა არ უნდა შემცირდეს                    |
| `coverage.functions`  | `up`        | ფუნქციების დაფარვა არ უნდა შემცირდეს                 |
| `coverage.branches`   | `up`        | განშტოებების დაფარვა არ უნდა შემცირდეს               |

ნამდვილი გაუმჯობესების შემდეგ საბაზისო მნიშვნელობის გასაახლებლად:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` დროშა მიმდინარე გაზომილ მნიშვნელობებს წერს `quality-baseline.json`-ში.
გაუმჯობესების დარეზერვება რელიზის/ღამის სამუშაოა და არა ფუნქციური PR-ის: `--require-tighten`
(ფაზა 6A.5) დაურეზერვებელ გაუმჯობესებას მხოლოდ რელიზის რეჟიმში აფიქსირებს (push, schedule, რელიზის PR,
ლოკალური გაშვებები). ფუნქციურ PR-ში (`pr` gate რეჟიმი) ის გაუმჯობესებას საინფორმაციოდ ბეჭდავს
და წარმატებით სრულდება; რეგრესია ორივე რეჟიმში ჩავარდნას იწვევს. სიჩქარის ფაზაში ის ყველგან
საკონსულტაციოა (`_policy.requireTighten: false`). იხილეთ
[გენერირებული ფაილები და წარმოებული საბაზისო მნიშვნელობები](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: განახლების პერიოდულობა და ხელით გაშვება

**ფარგლები.** Pull request-ის დროს (`CODEQL_RATCHET_SCOPE: auto` `ci.yml` → `quality-gate`-ში და
`quality.yml` → `lint-guard`-ში) gate აფასებს იმას, რასაც PR ამატებს: PR-ის საკუთარი ანალიზის
ღია CodeQL გაფრთხილებებს (`refs/pull/N/head`, head commit-ზე), რომელთა გაფრთხილების ნომერი
საბაზისო ბრანჩზე ღია არ არის. ის ჩავარდნას იწვევს მხოლოდ მაშინ, როდესაც PR ამატებს სულ მცირე
ერთ გაფრთხილებას და საბაზისო რაოდენობას დამატებულ გაფრთხილებებთან ერთად გადაკვეთს
`metrics.codeqlAlerts.value`-ს. ის ელოდება მაქსიმუმ
`CODEQL_RATCHET_WAIT_SECONDS`-ს (ორივე workflow-ში 900; `--wait` მასზე პრიორიტეტულია), head-ის
ანალიზისთვის და ყოველ 60 წამში ამოწმებს. 5xx შეცდომა ერთხელ მეორდება. ანალიზის არარსებობისას ან
სხვა API შეცდომის დროს ის გადადის ქვემოთ აღწერილ რელიზის ფარგლებზე და ამას ლოგში უთითებს.
როდესაც საბაზისო რაოდენობა უკვე აღემატება ზღვარს, PR-ის ფარგლები PR-ის შემოწმებაზე ბეჭდავს
`::warning` ანოტაციას ("release over the CodeQL ceiling: N > M"), თუმცა PR-ს ჩავარდნილად არ აცხადებს.
PR-ის ვერდიქტის ლოკალურად გამეორება შესაძლებელია შემდეგი ბრძანებით:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**სად ბლოკავს რელიზის ფარგლები.** რელიზის ფარგლები ნაგულისხმევი ბრანჩის ღია გაფრთხილებებს
ადარებს ზღვარს. ის მხოლოდ `main`-ზე push-ების დროს ბლოკავს: `ci.yml` და `quality.yml` push-ზე
ეშვება მხოლოდ `main`-ისა და `omni-queue/**`-სთვის, ეს ნაბიჯი `continue-on-error`-ია omni-queue-ის
კანდიდატზე, ხოლო Release-Green მას DRIFT ელემენტად აღრიცხავს, რომელიც base-red-ს არასოდეს ხსნის.
ამიტომ `main`-მდე რელიზის მიერ ზღვრის გადაჭარბება არაფერს ბლოკავს: ორი PR, რომლებიც თითო
გაფრთხილებას ამატებს 5-იან საბაზისო მნიშვნელობას, ორივე წარმატებით გაივლის, ხოლო რელიზი 7-მდე
მივა წითელი შემოწმების გარეშე და მოგვიანებით PR-ებზე მხოლოდ `::warning` გამოჩნდება. არჩევითი
`validate-release-green.mjs --codeql-hard` (ნაგულისხმევად გამორთულია; გადაწყვეტილებას მფლობელი
იღებს) ზღვარზე მეტი გაზომილი რაოდენობის შემთხვევაში HARD რეჟიმს რთავს, რის შედეგადაც იხსნება
base-red issue, რომელიც merge-ებს აჩერებს. გამოტოვებული გაზომვა DRIFT-ად რჩება. მისი ჩართვა
`nightly-release-green.yml`-ში ასევე მოითხოვს `security-events: read`-სა და `GH_TOKEN`-ს
ვალიდაციის ნაბიჯზე. მათ გარეშე ratchet გაზომვას გამოტოვებს და ელემენტში გამოჩნდება
"not measured".

რელიზის ფარგლები კითხულობს **რეპოზიტორიის მდგომარეობას, რომელიც განრიგის მიხედვით ახლდება — არა თითოეული PR-ის მიხედვით.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` აბრუნებს
`state: configured`, `schedule: weekly`: ეს GitHub-ის default-setup სკანირებაა და არა თითოეულ
push-ზე შესრულებული ანალიზი. შედეგად, მას შემდეგ, რაც გაფრთხილებების **გამომსწორებელი** PR
დამერჯდება, რელიზის ფარგლები კვლავ ძველ, უფრო მაღალ რაოდენობას კითხულობს, სანამ შემდეგი
დაგეგმილი სკანირება არ გაეშვება. ღია PR-ები ფასდება PR-ის ფარგლებში, ამიტომ მოძველებული
რელიზის რაოდენობა მათ უკვე აღარ აწითლებს.

**ხელით განახლება**: `gh workflow run codeql.yml --ref release/vX.Y.Z` ხელახლა ასრულებს
ანალიზს და გაფრთხილებებს რამდენიმე წუთში ხელახლა აქვეყნებს. ჯერ წაიკითხეთ
`.github/workflows/codeql.yml` — მისი სათაური განმარტავს, რომ ის მხოლოდ
`workflow_dispatch`-ზეა, **რადგან კონფლიქტში მოდის GitHub-ის „default setup“-თან**
(`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`). `push`/`pull_request`/
`schedule` ტრიგერების აღდგენას ჯერ **მფლობელის მოქმედება სჭირდება**: Settings → Code security →
CodeQL: Default → Advanced. არ დაამატოთ `schedule:` ტრიგერი ამ გადართვის გარეშე — ის მხოლოდ
ჩავარდნილ გაშვებებს შექმნის.

**რაოდენობის შემცირების შემდეგ გაამკაცრეთ საბაზისო მნიშვნელობა** — `node scripts/check/check-codeql-ratchet.mjs
--update` ახალ გაზომილ რაოდენობას წერს `quality-baseline.json` →
`metrics.codeqlAlerts.value`-ში, რათა ratchet-მა ჩუმად არ დაუშვას ძველ ზღვრამდე რეგრესია. სამუშაო
მაგალითი (2026-09-02/03): PR #12502-მა გამოასწორა 7 რეალური გაფრთხილება
(13 → 6 გაზომილი ღია); PR #12530-მა გაყინული საბაზისო მნიშვნელობა 11-დან → 6-მდე გაამკაცრა
შესაბამისობისთვის; შემდეგ დარჩენილი 6 გაფრთხილება თითოეული გაფრთხილების დასაბუთებით იქნა
dismissed და ღია რაოდენობა 0-მდე შემცირდა.

**Dismissal-ები ოპერატორის გადაწყვეტილებაა (Hard Rule #14)** — არასოდეს dismiss-ოთ CodeQL-ის გაფრთხილება
გაუქმების კომენტარში ტექნიკური დასაბუთების ჩაწერის გარეშე: `won't fix` upstream-პროტოკოლის
მოთხოვნისთვის, `used in tests` სატესტო ფიქსჩერისთვის, `false positive` sanitizer-ისთვის,
რომელსაც CodeQL ვერ ხედავს (პრეცედენტი: `docs/security/ERROR_SANITIZATION.md`).

---

## ტესტების განმეორებით გაშვების პოლიტიკა (WS5.4, v3.8.49)

განმეორებითი გაშვება თითოეულ runner-ზე ცალ-ცალკე განისაზღვრება და არასოდეს არის გლობალური წესი — გლობალური განმეორებითი გაშვება რეალურ რეგრესიებს
უხილავ შემთხვევით ჩავარდნებად აქცევს:

| Runner           | პოლიტიკა                                                                                                                                                                                         | მიზეზი                                                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` მხოლოდ CI-ში, `trace: on-first-retry`-თან ერთად                                                                                                                                     | ბრაუზერის/ქსელის დროის პარამეტრები ნამდვილად არადეტერმინირებულია; trace-ით ნებისმიერი განმეორებითი გაშვება შემთხვევით ჩავარდნას დიაგნოსტირებად არტეფაქტად აქცევს |
| Vitest           | გლობალური განმეორებითი გაშვება არ გამოიყენება. დადასტურებულად არასტაბილურ ტესტს აქვს ცალსახად მითითებული, ტესტის დონეზე განსაზღვრული განმეორებითი გაშვება (ცვლილებაში ხილული და PR-ში განხილული) | კვარანტინის სია რეპოზიტორიაში ინახება და არასოდეს ხდება გაუმჭვირვალე                                                                                             |
| node:test (unit) | განმეორებითი გაშვება არასოდეს გამოიყენება                                                                                                                                                        | არასტაბილური unit ტესტი თავად ტესტში არსებული ხარვეზია — გამოასწორეთ, თავიდან უბრალოდ აღარ გაუშვათ                                                               |

მიზნობრივი SLO-ები flake ტელემეტრიის დამატების შემდეგ (WS5.2/5.3): <1% flake rate თითოეულ ტესტზე
(„ახლავე გამოასწორეთ“ ზღვარი), ≥95% pass rate თითოეულ pipeline-ზე. ინდუსტრიული საცნობარო მნიშვნელობები —
ხელახლა დააკალიბრეთ ჩვენი საკუთარი გაზომვების მიხედვით.

## Release-ის დონის Ratchet-ის გადახრა (WS5.5, v3.8.49)

როდესაც ratchet (ფაილის ზომა, სირთულე, eslint-ის გაფრთხილებები) რეგრესირებს release-ის სუფთა
წვერზე — ანუ merge-ების კომბინაციამ გამოიწვია რეგრესია და არცერთი ცალკეული PR არ იმეორებს
რეგრესიას საკუთარ branch-ზე — გამოსწორება ეკუთვნის **release captain-ს, ერთხელ, release
branch-ზე**: უპირატესობა მიანიჭეთ გამოყოფას/რეფაქტორინგს; საბაზისო მნიშვნელობა ხელახლა დააყენეთ მხოლოდ დოკუმენტირებული
დასაბუთების ჩანაწერით. არასდროს გადააკისროთ კომბინაციური გადახრა contributor-ის PR-ს და არასდროს
განაახლოთ საბაზისო მნიშვნელობა თითოეული PR-ისთვის (ეს რეალურ რეგრესიებს მალავს). ჯერ განასხვავეთ მიზეზები: სანამ ჩათვლით, რომ პრობლემა თქვენმა PR-მა გამოიწვია,
წითელი შედეგი probe worktree-ში, სუფთა წვერის მიმართ გაიმეორეთ.

## გენერირებული ფაილები და წარმოებული საბაზისო მაჩვენებლები (რელიზისას ჩაწერილი)

გეგმა 2026-11-13 („წარმოებული რიცხვები და ტექსტები მხოლოდ რელიზისას წყდება“): ფუნქციური PR ცვლის
**წყაროს** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, უნარების კატალოგს,
უფასო ტარიფის კატალოგს და ახალ e2e სპეციფიკაციას. ის არ აგენერირებს ხელახლა ამ წყაროდან გამოთვლილ
ფაილებს და გაზომილ გაუმჯობესებას საბაზისო მაჩვენებელში არ აფიქსირებს. ეს ფაილები ერთხელ იწერება
რელიზის განახლების (`release:refresh-derived`) ან ღამის განახლების PR-ის მიერ. მანამდე თითოეულ
მომიჯნავე PR-ს ახლიდან გენერირებული საკუთარი ასლი მოჰქონდა და მომდევნო შერწყმას კონფლიქტს უქმნიდა
(2026-11-13: 321 ღია PR-იდან 30-მა `PROVIDER_REFERENCE.md` ახლიდან ჩაწერა, 26–28-მა კი README-ის
დიაგრამები).

**დაცვის მექანიზმი.** `check:pr-derived-paths` (`pr-test-policy` job) ვერ ატარებს ფუნქციურ PR-ს, თუ ის
ეხება `config/quality/derived-paths/`-ში განსაზღვრული რომელიმე ოჯახის ფაილს:

| ოჯახი       | ფაილები                                                                                                                                                                                                                                                           | ხელახლა იწერება                                                                                                                                                                        |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; თორმეტი გენერირებული README SVG; `skills/*/references/**`; `SKILL.md` ფაილები, რომლებსაც მორგებული ბლოკი არ აქვთ | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (ღამით), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                 | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                   |

ჩამწერები (`release/v*`, `chore/derived-*` და `chore/bank-ratchet-*` საბაზისო მაჩვენებლებისთვის)
გამონაკლისს წარმოადგენენ; ასევე გამონაკლისია PR, რომელიც ცვლის მხოლოდ ერთ ოჯახს და მის თანმხლებ
ფაილებს (`generated`-ისთვის: გენერატორის სკრიპტებს, მათ ტესტებს, agent-skill-ის შემავალ მონაცემებს —
`src/shared/constants/agentSkills.ts`, ხელით დაწერილ `skills/**` დოკუმენტაციას,
`docs/openapi.yaml`-ს — და `changelog.d/**`-ს), მაგალითად, hero-ს განლაგების ცვლილებას მის
ხელახლა გენერირებულ SVG-თან ერთად, ან უნარების შესწორებას, რომლის ტესტიც ახლიდან გენერირებულ
`SKILL.md` ფაილებს კითხულობს. ხელით დაწერილი `<!-- skill:custom-start -->` ბლოკის მქონე
`SKILL.md` ოჯახში არ შედის: მისი მორგებული ბლოკი ფუნქციურ ცვლილებასთან ერთად რედაქტირებადი რჩება.

ობოლი ფაილების გასუფთავება არც ოჯახების მიხედვით მოწმდება: PR-ს შეუძლია წაშალოს
`docs/i18n/<locale>/<doc>`, როდესაც შერწყმის საბაზისო ვერსიაში ეს სარკე არსებობდა და `<doc>` აღარ
არსებობს PR-ის მიმდინარე ვერსიაში; ასევე შეუძლია შეცვალოს `.i18n-state.json` მხოლოდ იმისთვის, რომ
ასეთი დოკუმენტები `sources`-დან ამოიღოს. დაცვის მექანიზმი ამ ფაილებს `orphan-cleanup`-ის ქვეშ
ჩამოთვლის. დოკუმენტის სარკის წაშლა, როდესაც თავად დოკუმენტი ჯერ კიდევ არსებობს, კვლავ დარღვევად
რჩება: სხვა pipeline ამ მდგომარეობას არ აკონტროლებს, ხოლო `llm.txt` და `CHANGELOG.md` სარკეებს
საკუთარი ჩამწერები აქვთ.

**შემოწმებები, gate-ის რეჟიმის მიხედვით** (`scripts/check/lib/gateMode.mjs`; დამხმარე
`scripts/check/lib/derivedArtifactScope.mjs`):

| Check                                                                       | `release` (push, schedule, release PR, local)                                          | `pr` (feature PR, queue batch)                                                                                                                                                                                                   |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | ყველა skill უნდა ემთხვეოდეს გენერატორის შედეგს                                         | მხოლოდ ის skill-ები, რომელთა გენერირებულ ტექსტს (custom block-ის გარეთ) ან `references/`-ს PR ცვლის; წინააღმდეგ შემთხვევაში `SKIP reason=pr-mode`                                                                                |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | ყველა SVG უნდა ემთხვეოდეს თავის გენერატორს; ყველა spec-ს უნდა ჰქონდეს timings ჩანაწერი | მხოლოდ ის არტეფაქტები, რომლებსაც PR ცვლის; დანარჩენებისთვის `SKIP reason=pr-mode`; diff base-ის არქონის შემთხვევაში → ყველა არტეფაქტი ფასდება (fail-closed)                                                                      |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | ყველა SVG                                                                              | მხოლოდ ის SVG, რომელსაც PR ცვლის, როდესაც base განისაზღვრება; `test-unit`-ის shallow PR checkout-ს base არ აქვს, ამიტომ იქ test გამოტოვებულია `SKIP reason=base-unresolved`-ით და შედარებას `check:generated-artifacts` ასრულებს |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | ყველა spec-ს უნდა ჰქონდეს ჩანაწერი                                                     | იგივე წესი, რაც SVG test-ებისთვის (ახალი spec ეშვება median weight-ით)                                                                                                                                                           |
| `check-quality-ratchet.mjs --require-tighten`                               | დაუბანკავი გაუმჯობესება იწვევს შეცდომას (თუ `_policy`-ს არ ეხება)                      | გაუმჯობესება იტყობინება, მაგრამ არასდროს იწვევს შეცდომას; რეგრესია კვლავ იწვევს შეცდომას                                                                                                                                         |

Release mode ინარჩუნებს ამ check-ების გაყოფამდე არსებულ verdict-ებს, exit code-ებსა და შეტყობინებებს; ემატება
მაქსიმუმ ერთი ხაზი, რომელიც განსაზღვრულ mode-ს ასახელებს (`[agent-skills-sync] mode=release (auto: local run)`).
Test-ები გამოტოვებულია node:test-ის `{ skip: releaseOnlyUnlessTouched(...) }` option-ის მეშვეობით, რომელსაც
`check:test-masking` report-only ბლოკში ჩამოთვლის (ეს არც `.skip(`-ია და არც `{ skip: true }`, ამიტომ
hard skip-ად არ ითვლება). `check:generated-artifacts` ეშვება იქ, სადაც base განისაზღვრება: job
`lint`-ში (`fetch-depth: 0`), `check:agent-skills-sync`-ის უშუალოდ შემდეგ. ლოკალურად,
`npm run check:generated-artifacts -- --mode=pr` აჩვენებს, რას აფასებს ეს ეტაპი PR-ზე. `check:docs-counts`-ის
provider-total cross-check („Provider reference total (doc vs live modules)“) counts gate-ის ნაწილია და
ამ gate-ის საკუთარ mode-ებს მიჰყვება.

განზრახ არც ერთ family-ში არ შედის: ადამიანების მიერ განსაზღვრული policy ფაილები (`gate-manifest.json`, allowlist-ები,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) და ის ზღვრული მნიშვნელობები, რომელთა
კოდთან ერთად რედაქტირებაც feature PR-ს შეიძლება დასჭირდეს (`quality-baseline.json`-ის metric ჩანაწერები,
typecheck/file-size/complexity baseline-ები, `eslint-suppressions.json` — იწმინდება pre-commit
ESLint run-ის მიერ, როდესაც PR გაყინულ violation-ს ასწორებს). `src/i18n/routeNamespaces.generated.json` ასევე
გენერირებულია, მაგრამ feature PR-ებში რჩება: app მას run time-ზე import-ავს, ამიტომ refresh-ს ვერ დაელოდება.

## Ratchet-ის შემცირებების დაფიქსირება — დაღმავალი მიმართულება (#8584)

Ratchet მხოლოდ სანახევროდ არის ავტომატიზებული და თანაც არასწორი ნახევარია. ზღვრის **გაზრდა**
JSON-ის ხელით, ათწამიანი რედაქტირებაა და წითელი PR-ის განბლოკვის უსწრაფესი გზა.
ზღვრის **შემცირება** მოითხოვს, რომ ვინმემ გაუშვას `--update` და შედეგი commit-ში შეიტანოს — ხოლო
`bank-ratchet-shrinks` job-ის დანერგვამდე ამას არცერთი workflow არ ასრულებდა. გაზომილი შედეგი
(2026-07-25): 18 გაყინული ფაილი უკვე 800-სტრიქონიანი ახალი ფაილის ზღვარზე ან მის ქვემოთ იყო, ყველაზე უარესი
132×-ით (`src/shared/validation/schemas.ts`, 19 სტრიქონი 2,523-იანი ზღვრით);
სირთულის ზედა ზღვარი დაახლოებით 37 ხელახალი საბაზისო მნიშვნელობის შენიშვნის განმავლობაში `1794 → 2169`-მდე გაიზარდა, ზუსტად ერთი
შემცირებით (−1); ხოლო ფრაზა „შემდეგ ციკლში `--update`-ით გამკაცრება“ 31-ჯერ დაიწერა და
ერთხელ შესრულდა. ზღვარი, რომელიც მის გამომწვევ კოდზე დიდხანს ცოცხლობს, თითოეულ დასრულებულ
დეკომპოზიციას ჩუმად აქცევს ზრდის ნებართვად იმისთვის, ვინც შემდეგში ფაილს დაარედაქტირებს.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** ამ ციკლს ხურავს:

|          |                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------ |
| ეშვება   | `schedule`-ით (დღეში 3×) + `workflow_dispatch` — განზრახ **არა** `push`-ით                                         |
| ზომავს   | უმაღლეს `release/vX.Y.Z`-ს, იმავე resolution + injection guard-ით, რომლებსაც `release-green` იყენებს               |
| წერს     | `check:file-size --update` და `check:complexity-ratchets --update` (ორივე კონსტრუქციულად მხოლოდ შემცირებას ახდენს) |
| ამოწმებს | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                           |
| აგზავნის | ერთ, ყოველთვის აქტუალურ PR-ს release branch-ის მიმართ — იძულებით განახლებადს და არასდროს სპამირებულს               |

შემცირებების დაფიქსირება თითოეული push-ის ნაცვლად პაკეტურად ხდება, რადგან მას დაყოვნების მოთხოვნა არ აქვს (შემცირების
8 საათში დაფიქსირება მისაღებია), ხოლო თითოეულ merge-ზე გაშვება merge-კამპანიების დროს PR branch-ს განმეორებით
ააწყობდა და ყოველ ჯერზე ESLint-ის სრული გავლის ღირებულებას წარმოშობდა. აღმოჩენა კვლავ push-ზე ხდება
(`release-green`); მხოლოდ შემცირებების დაფიქსირება სრულდება პაკეტურად.

### უსაფრთხოების შემმოწმებელი

job საბაზისო მნიშვნელობებში ზედამხედველობის გარეშე წერს, ამიტომ სწორედ `verify-ratchet-bank.mjs` ხდის
ამას მისაღებს. ის `--update`-ის შემდგომ tree-ს `HEAD`-თან ადარებს და **job-ს მანამდე წყვეტს,
სანამ რაიმე commit შეიქმნება** — ყოველგვარი PR-ის გახსნის გარეშე — თუ ყველა ცვლილება ქვემოთ ჩამოთვლილთაგან ერთ-ერთი არ არის:

- `frozen` / `testFrozen`-ის რიცხვითი ჩანაწერი **შემცირებულია** ან **წაშლილია**
- `complexity-baseline.json` → `count` **შემცირებულია**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **შემცირებულია**

ნებისმიერი სხვა რამ შეცდომით სრულდება: რიცხვის გაზრდა, ჩანაწერის დამატება, `cap`/`testCap`-ის შეცვლა ან
`_rebaseline_*` შენიშვნის წაშლა/გადაწერა (ეს შენიშვნები წარმოადგენს თითოეული
ზღვრის არსებობის მიზეზის აუდიტის კვალს და ინახება იმავე `frozen` ობიექტში, სადაც ფაილების ჩანაწერებია).
ბოტი, რომელსაც ზღვრის გაზრდა შეეძლებოდა, არსებულ მდგომარეობაზე მნიშვნელოვნად უარესი იქნებოდა. რეგრესიისგან
დაცვა: `tests/unit/verify-ratchet-bank.test.ts`.

job არასდროს ასრულებს push-ს `release/*`-ში — PR-ს ადამიანი აერთიანებს, ამიტომ მცდარი გაზომვა
შემოწმების გარეშე ვერ მოხვდება სისტემაში.

## ნებადართული სიის პოლიტიკა

ყველა კარიბჭე, რომელიც არ შეიძლება წარუმატებელი იყოს ადრე არსებულ დარღვევებზე, იყენებს გაყინულ დაშვებულ სიას (მაგ., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). პოლიტიკა არის:

**გამოასწორეთ ძირეული მიზეზი; გამოიყენეთ ნებადართული სია მხოლოდ მაშინ, როდესაც დარღვევა უკვე არსებობს და არ შეიძლება დაფიქსირდეს იმავე PR ში.**

დაშვებულ სიაში ჩანაწერის დამატებისას:

1. შეიტანეთ კომენტარი დასაბუთებით.
2. მიუთითეთ თვალთვალის საკითხი (მაგ., `// #3498 — Phase 2 feature, not yet implemented`).
3. წაშალეთ ჩანაწერი იმავე PR ში, რომელიც აფიქსირებს დარღვევას — შემორჩენილი ჩანაწერი, რომელიც აღარ თრგუნავს აქტიურ დარღვევას, თავისთავად დეფექტია (6A.3 შემორჩენილი აღსრულება გაუქმდება კარიბჭეზე ობოლი უფლებათა სიაში ჩანაწერის განხორციელების შემდეგ).

გააკეთე** არა** დაამატეთ ნებადართული ჩანაწერები, რათა ტესტები უფრო სწრაფად გაიაროს. მწვანე კარიბჭე მზარდი დასაშვები სიით არის ხარისხის ცრუ გრძნობა.

### როცა ჭიშკარი ჩავარდება შენს PR

1. **ყურადღებით წაიკითხეთ კარიბჭის გამოსავალი** — ის ზუსტად გეტყვით რომელმა ფაილმა ან სიმბოლომ დაარღვია წესი.
2. **გაასწორეთ დარღვევა** — კარიბჭეების უმეტესობა არის განმსაზღვრელი ფაილური სისტემის შემოწმება, რომელიც გადის როგორც კი კოდი სწორია.
3. **თუ დარღვევა უკვე არსებობს** (ანუ თქვენ არ გააცანი, მაგრამ კარიბჭე ახლა ფარავს მას): დაამატეთ ნებადართული ჩანაწერი დასაბუთებული კომენტარით და თვალთვალის საკითხით.
4. **თუ კარიბჭე არის რაჭეტი** (გაშუქება, ESLint გაფრთხილებები, დუბლირება, სირთულე): თქვენმა ცვლილებამ გააუარესა მეტრიკა. მოაგვარეთ ძირითადი პრობლემა, ან (იშვიათად) გაუშვით `npm run quality:ratchet -- --update` თუ ცვლილება განზრახ არის და მეტრიკული დეგრადაცია მისაღებია — მაგრამ დააფიქსირეთ რატომ PR აღწერაში.
5. **საკონსულტაციო კარიბჭეები** (`continue-on-error: true`) არის ინფორმაციული —, ისინი არ ბლოკავს შერწყმას, მაგრამ გამოჩნდება CI შეჯამებაში. გაასწორეთ ისინი მაინც.

---

## ახალი შემოწმების დამატება

1. შექმენით `scripts/check/check-<name>.mjs` (ან `.ts`). პოლიტიკის შემოწმებები სრულდება 0/1 კოდით.
   ზღვრული მაჩვენებლის ტიპის შემოწმებები მეტრიკას `collect-metrics.mjs`-ის მეშვეობით `quality-metrics.json`-ში წერენ.
2. `package.json`-ში დაამატეთ `"check:<name>": "node scripts/check/check-<name>.mjs"`.
3. დააკავშირეთ ის `.github/workflows/ci.yml`-ში, შესაბამის დავალებაში
   (პოლიტიკა → `lint` ან `docs-sync-strict`; ზღვრული მაჩვენებელი → `quality-gate`).
4. თუ მას დაშვებული გამონაკლისების სია აქვს, გამოიყენეთ `reportStaleEntries()` ფაილიდან
   `scripts/check/lib/allowlist.mjs`, რათა მოძველებული ჩანაწერები ავტომატურად გამოვლინდეს.
5. `tests/unit/build/`-ში დაწერეთ ტესტი, რომელიც შემოწმების გამოვლენის ლოგიკას მოიცავს.
6. განაახლეთ ეს დოკუმენტი (შესაბამისი დავალების ცხრილს დაამატეთ სტრიქონი).

---

## აგენტის ხელსაწყოები: LSP-in-the-loop (არჩევითი)

CI-ის შემოწმებების გარდა, OmniRoute-ს მოჰყვება **არჩევითი** `agent-lsp`-ის საწყისი სტრუქტურა
(პროექტის დონის `.mcp.json`, Fase 7 Task 15). შექმენით `.mcp.json`,
რათა კოდის დამწერ აგენტებს TypeScript-ის ენის სერვერზე წვდომა მისცეთ და მათ კოდის დაწერამდე
ამოხსნან სიმბოლოები / დიაგნოსტიკა — `typecheck:core`-ის კომპილაცია-მტკიცებამდე მიდგომის თანამგზავრი,
რომელიც „გამოგონილი სიმბოლოების“ შეცდომებს წყაროშივე ამცირებს. ის განზრახ არ იტვირთება
ავტომატურად (MCP↔LSP ხიდს თავად ირჩევთ და ამოწმებთ); გაუმართავი ჩანაწერი მხოლოდ
კავშირის შეცდომას აღრიცხავს და სესიებს არასოდეს არღვევს.

---

## რაციონალიზაციის ბექლოგი (ROI-ის მიმოხილვა — ფაზა 9, ტალღა 3)

ეს ინვენტარი შეჯერებულია `ci.yml`-თან 2026-06-17-ს (წინა ვერსიაში არ იყო
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). შეჯერებული ნაკრების ROI-ის მიმოხილვამ
გამოავლინა რაციონალიზაციის შემდეგი კანდიდატები. **შერწყმები მექანიკური CI
ცვლილებებია; ჩართვა/გამორთვა და ამოღება ოპერატორისთვის განკუთვნილი პოლიტიკის
გადაწყვეტილებებია.** ქვემოთ ჩამოთვლილთაგან ჯერ არაფერი არის გამოყენებული.

**ასევე ზემოთ არადოკუმენტირებული** (საკონსულტაციო, დაბალი სიგნალი): `docs-lint` job
(markdownlint + Vale, მთელ job-ზე `continue-on-error`) და დამოუკიდებელი სკანერის სამუშაო პროცესები
`semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` არის
`quality-baseline.json`-ში, მაგრამ `ci.yml`-ში არ არის მიერთებული ბლოკირებად ratchet-თან —
ეს მეტრიკა ამჟამად მოწყვეტილია.

### შერწყმა / დუბლირების აღმოფხვრა (მექანიკური, ნაკლები რისკით)

თითოეული კანდიდატი გადამოწმდა აქტიური gate-ის მდგომარეობასთან 2026-06-17-ს (ნდობა, მაგრამ
გადამოწმება); რამდენიმე „აშკარა“ შერწყმა დამალულ ტექნიკურ ვალს შეიცავდა და **სუფთა ჩანაცვლება
არ აღმოჩნდა**.

- **`check:docs-sync` ორჯერ ეშვება** — ცალკე `lint` job-ში და კვლავ `check:docs-all`-ის შიგნით (`docs-sync-strict`), ასევე husky-ის pre-commit hook-ში. ✅ **შესრულებულია** — ცალკე `lint`-ის გამოძახება ამოღებულია.
- **CVE-ს სკანირება** — ❌ **სუფთა შერწყმა არ არის.** `audit:deps` ბლოკავს მაღალი და კრიტიკული სიმძიმის advisories-ს (არა-PR გაშვებებზე და იმ pull request-ებზე, რომლებიც dependency manifest-ს ცვლიან) და არასრულ audit-ებს ხუთივე lockfile-ში. `check:vuln-ratchet` (osv) ეცემა შემოწმებულ baseline-თან შედარებით _რეგრესიის_ გამო და უარყოფს საჭირო გაზომვების არქონას. ორივე შეინარჩუნეთ ფიქსირებული npm-ის სიმძიმის ზღვრისთვის, დამოუკიდებელი package audit-ის დამადასტურებელი ჩანაწერებისა და OSV baseline-ის შემოწმებისთვის.

### Dependency advisory-ის გამონაკლისები

`config/quality/dependency-audit-exceptions.json` შეიცავს advisories-ს, რომლებსაც
`audit:deps` და `check:vuln-ratchet` გვერდზე ტოვებენ, სანამ გამოსწორება ვერ შევა (`scripts/lib/dependency-audit-exceptions.mjs`).
ჩანაწერი ასახელებს ერთ package-ს ერთ ვერსიაზე ქვემოთ, მის მიერ მოცულ GHSA id-ებს, მის მოთხოვნას
დაშვებულ dev parent-ებს, `expiresAt`-ს, tracking issue-ს და მიზეზს. ჩანაწერი მოქმედებს მხოლოდ მაშინ, როცა:

- ამ lockfile-ში package-ის ყველა ასლი, რომელიც გამოსწორებულ ვერსიაზე დაბალია, არის `dev: true` და საჭიროა მხოლოდ ჩამოთვლილი dev parent-ების მიერ (production path gate-ის ჩავარდნას იწვევს);
- advisory ჩამოთვლილია და არ არის კრიტიკული (ახალი ან კრიტიკული advisory კვლავ ბლოკავს);
- მას ვადა არ გასვლია და `retireWhenLatest`-ში არსებული უახლესი რელიზები ჯერ კიდევ არ არის დამოკიდებული გამოსწორებულ major-ზე.

ჩანაწერის დამატება ან გახანგრძლივება მფლობელის გადაწყვეტილებაა. მიმდინარე ჩანაწერი: `tar` 8.0.0-ზე ქვემოთ (#21921).

- **ციკლების აღმოჩენა** — ✅ **შესრულებულია** (#15159 G-01/G-02). ძველი ტექსტი აქ `check:cycles`-ს „მწვანე, კურირებულ“ gate-ს უწოდებდა და მის ბლოკირებად შენარჩუნებას ამართლებდა, რადგან `check:circular-deps` (dpdm) 91 ციკლს აფიქსირებდა. ეს მწვანე შედეგი **ცრუ მწვანე** იყო: `check:cycles` ამოწმებდა 5 ქვედირექტორიას (450 ფაილს), პოულობდა მხოლოდ სტატიკურ `import|export … from`-ს და აგდებდა ყველა `@/` და `@omniroute/open-sse/` specifier-ს, ამიტომ ვერ ხედავდა dynamic-import + alias ციკლებს, რომლებიც რეპოზიტორიაში ჭარბობდა. გამოსწორებულია: gate ახლა გადის `src` + `open-sse`-ზე (5023 ფაილი), specifier-ებს აგროვებს TypeScript AST-დან (ამიტომ `import("…")` ითვლება, ხოლო type-position `typeof import("…")` — არა) და ხსნის tsconfig-ის `paths`-ს. ის პოულობს **14** ციკლს და არა 0-ს. ვინაიდან 14 წინასწარ არსებული ციკლის გამოსწორება gate-ის PR-ში შეუძლებელია, `check:cycles` ახლა არის **ratchet** (`--ratchet`, ზღვარი `metrics.cycles.value = 14` `quality-baseline.json`-ში, `direction: down`) — ის ბლოკავს ნებისმიერ _რეგრესიას_ და რაოდენობა მხოლოდ შეიძლება შემცირდეს. CI ეშვება `npm run check:cycles:ratchet`-ს. შემცირების სამუშაო მიმდინარეობს **A-01**-თან ერთად. `check:circular-deps` (dpdm) რჩება საკონსულტაციოდ, როგორც უფრო ფართო მეორე მოსაზრება.
- **კომპლექსურობა** — ✅ **შესრულებულია** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): ერთი ESLint გავლა, დათვლა ruleId-ის მიხედვით, რათა cyclomatic+max-lines და cognitive baseline-ები დამოუკიდებელი დარჩეს; ცალკეული `check:complexity` / `check:cognitive-complexity` ადგილობრივი `--update`-ისთვის კვლავ რჩება.
- **`/api`-ის ანტიჰალუცინაცია** — ✅ **შესრულებულია** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`-ის ერთი FS ინვენტარი, openapi-routes + docs-symbols კვლავ დამოუკიდებლად ანგარიშობენ; ცალკეული ბრძანებები ადგილობრივი გაშვებებისთვის რჩება.
- **`check:node-runtime` 11 job-ში ეშვება** — ⚠️ **დაბალი ROI.** თითოეული ცალკე runner-ია და შემოწმებას <1s სჭირდება; ჯამური დაზოგვა ~10s იქნება, იაფი თითოეული job-ის guard-ის დაკარგვის ფასად. ცვლილებების გამოწვევად არ ღირს.
- **`typecheck:noimplicit:core` CI lint-ზე** — ✅ **ამოღებულია lint job-იდან** (იყო საკონსულტაციო `continue-on-error`); ბლოკირებადი type surface არის `typecheck:core` + `check:type-coverage`. ლოკალური script შენარჩუნებულია.

### ჩართვა / გადაწყვეტილება (ოპერატორის პოლიტიკა)

- `check:openapi-security-tiers` (საკონსულტაციო) — ❌ **სუფთად ჩართვა შეუძლებელია.** ის გამოდის 0 კოდით, მაგრამ აფრთხილებს, რომ `LOCAL_ONLY_API_PREFIXES`-ის ქვეშ არსებული რამდენიმე `traffic-inspector` route-ს აკლია `x-loopback-only: true` ანოტაცია. მისი enforcement-ისთვის ჯერ საჭიროა ამ ანოტაციების დამატება `openapi.yaml`-ში.
- `typecheck:noimplicit:core` (საკონსულტაციო) — დიდწილად ჩანაცვლებულია ბლოკირებადი `check:type-coverage` ratchet-ით. გადააქციეთ ratchet-ად ან ამოიღეთ მეორე, დუბლირებული `tsc` გავლა.
- `test:vitest:ui` (ახლა **ბლოკირებადი**) — წინასწარ არსებული ჩავარდნები ცალსახად გამორიცხულია `vitest.config.ts`-ში `// #8618` tracking კომენტარებით; ახალი ჩავარდნები job-ს ჩააგდებს.
- `check:secrets` (gitleaks, 3 დოკუმენტირებულ ცრუ დადებითზე გაყინული ბლოკირებადი ratchet) — დაამატეთ ეს 3 allowlist-ში, რათა 0-მდე მივიდეს, ან გადაიყვანეთ საკონსულტაციო რეჟიმში. ემთხვევა GitHub-ის native secret-scanning-ს + `check:public-creds`-ს.
- `check:pr-evidence` (ბლოკირებადი, PR body-ის prose-ს grep-ავს) — ცრუ დადებითის მაღალი რისკი აქვს; მისი ამოღება ასუსტებს Hard Rule #18-ის enforcement-ს, ამიტომ ეს რეალურად პოლიტიკის გადაწყვეტილებაა.
- `semgrep` (დამოუკიდებელი საკონსულტაციო) — OWASP-ის ოჯახებისთვის CodeQL-ს ემთხვევა; მიაერთეთ მისი baseline ratchet-ს ან ამოიღეთ.

## შესაბამისი დოკუმენტაცია

- მიწოდების ჯაჭვი (წარმოშობა, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — ღილაკების დაყენების პარიტეტული კარიბჭე

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, სამუშაო `i18n-ui-coverage`). ადარებს ყველა `src/i18n/messages/<locale>.json` ის ფურცლის კლავიშების კომპლექტს `en.json` ს და ვერ ხერხდება რომელიმე არარსებულ ან დამატებით ფურცელზე, მიუხედავად იმისა, როდის დაემატა გასაღები. `__MISSING__:` ჩანაცვლების დამფუძნებლები ითვლება როგორც ამჟამინდელი (მათი შინაარსი თანაფარდობის კარიბჭის საქმეა). ეს არის ორი diff-based/percentage კარიბჭის აბსოლუტური შევსება: `check-ui-keys-coverage` ახორციელებს 80% სართულს თითო ლოკალზე (43 არარსებობის ~ 13000 კლავიშიდან კვლავ იკითხება 99.7%) და `check-new-key-coverage` განიხილავს მხოლოდ იმ კლავიშებს, რომლებიც PR ამატებს `en.json` ს. ლოკალური პარტია წარმოიქმნება `en.json` დან მისი ტოტის მოჭრის დღის და ითარგმნება დღეების განმავლობაში, ხოლო ბაზა განაგრძობს გასაღებების დამატებას; Batch PR არ ამატებს გასაღებს, ასე რომ, ორივე ძმა ჩუმად დარჩა, როდესაც პარტია 1 (#13044) დაეშვა 43 კლავიშს ცხრა ლოკალში, ხოლო ჯგუფი 2 (#13660) 10 კლავიშს მოკლე რვაში (2026-09-15). შეასწორეთ წითელი `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` ით; `extra` ფოთოლი ნიშნავს, რომ წყარომ დააგდო — `sync-ui-keys` ჩამოაგდო ის (`--prune-extra`, ნაგულისხმევი). `--warn` იუწყება უშეცდომოდ. `--catalog=cli` აწარმოებს იგივე შედარებას `bin/cli/locales` ზე (`npm run i18n:check-keys:cli`); ორივე ნაბიჯი ცხოვრობს სამუშაო `i18n-ui-coverage` ში. აბსოლუტური შემოწმება არის მხოლოდ გამოშვების რეჟიმი: ფუნქცია PR ხედავს `SKIP reason=pr-mode` და შესწორება გადის გამოშვების განახლებაში ან თარგმანის ტალღაში, არასოდეს ფუნქცია PR ში; PR, რომელიც ცვლის ლოკალურ კატალოგებს, თითოეულ მათგანს აფასებს შერწყმის ბაზის მიხედვით (იხ. „ორი რეჟიმი“ სამუშაო `i18n-ui-coverage` ში).

#### `check-new-key-coverage` — ახალი გასაღებით i18n კარიბჭე

`check-ui-value-drift` ძმა. ეს ერთი იჭერს ინგლისურ მნიშვნელობას, რომელიც იყო** გადაწერილი** ხოლო მისი თარგმანები დარჩა; ეს იჭერს ინგლისურ გასაღებს, რომელიც იყო** დაემატა** ხოლო ზოგიერთმა ადგილობრივმა ის არასოდეს მიიღო.

`check-ui-keys-coverage` ვერ ხედავს ამ კლასს: ის აძლიერებს პროცენტულ სართულს თითო ლოკალზე და თერთმეტი არარსებობის გასაღები ~ 13,000-დან ტოვებს დაფარვას 99,9%. პროცენტი თითოეულ ენაზე ვერ გამოხატავს "ეს ფუნქცია გადაუთარგმნელად არის გაგზავნილი" — მთელი ფუნქცია შეიძლება დაეშვას ახალ ლოკალს ტექსტის გარეშე და არასოდეს გადაიტანოს ნომერი.

ინციდენტი მასში დაშიფრულია: საორკესტრო ტილოს მე-3 ფაზამ თარგმნა მისი თერთმეტი გასაღები 42 ლოკალზე, რომელიც იმ დროს არსებობდა. რამდენიმე საათის შემდეგ ევროკავშირის ენაზე (#13044) აიღო რეპო 51 ლოკალამდე, ხოლო ცხრა ახალმოსულმა (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) არასოდეს მიუღია ისინი. `deepMergeFallback` ანაცვლებს ინგლისურს არარსებული კლავიშით, ამიტომ წარუმატებლობის რეჟიმი იყო თარგმნილი UI ვიდრე ცარიელი UI — რეალური, და ჩუმად კონსტრუქციით.

როგორც მისი ძმა არის** განსხვავებულად შეგნებული** , ინგლისური ენის შერწყმის ბაზაზე სამუშაო ხესთან შედარება, ასე რომ, მანამდე არსებული ხარვეზები რჩება გაყინული და კარიბჭეს არ სჭირდებოდა მიგრაცია ჩასართავად.

**`__MISSING__:<english>` მარკერი არ აკმაყოფილებს მას (2026-09-17 წლიდან).** ეს იყო დოკუმენტირებული გადადება — გაშვების დრო ბრუნდება ინგლისური — შესწორებამდე, სანამ რვა ფუნქცია PRs 2026-09-16-ზე დაამატა 61 კლავიში და მარკერი თარგმნის ნაცვლად 65-ვე ლოკალში შეიტანა: ამ კარიბჭემ მიიღო ყველა, არაფერი დაბლოკა PRs და დაბლოკვა რეალური-თარგმანისთვის ვერ მოხერხდა %2 წვერი. > 2,5 % + 0,5). მარკერი ახლა განიხილება, როგორც არმყოფი თარგმანი. გამოშვების რეჟიმი მხოლოდ 2026-11-13 წლიდან: ფუნქცია PR ხედავს `SKIP reason=pr-mode`, ხოლო გამოშვების დროს PR (`BASE_REF=origin/main`) კარიბჭე განსჯის ყველა დამატებულ ციკლს. დააფიქსირეთ წითელი გამოშვების განახლებაში ან თარგმანის ტალღა `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` ით, ან ყველა ლოკალი `npm run i18n:translate-new-keys` ის პარალელურად (`scripts/i18n/translate-new-keys.sh`, detached-safe, უარს ამბობს დაწყებაზე `OMNIROUTE_TRANSLATION_*` env-ის გარეშე). გასაღები, რომელიც უნდა დარჩეს ინგლისურად (დამაგრებული product/engine/flag სახელი) ეკუთვნის `scripts/i18n/untranslatable-keys.json` და არასოდეს არ არის მარკერის მიღმა. `vi` პირდაპირ კრძალავს მარკერებს (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — გაჩერებული-სატესტო კარიბჭე

ფაილი `vitest.config.ts` ს `exclude` სიაში არის ტესტი, რომელიც არ მუშაობს და ის გაშუქებას ჰგავს, ვინც კითხულობს ხეს. `// #8618 — pre-existing failure; remove this exclusion when fixed` კომენტარის მიღმა დაგროვდა 62 ფაილი. Issue #8618 დაიხურა 2026-08-11, ხოლო სია, რომელიც მას ადევნებდა თვალყურს, გაიზარდა 45 ჩანაწერიდან 62-მდე, ყოველი ახალი მემკვიდრეობით იღებდა კომენტარს, რომელიც მიუთითებს მკვდარ საკითხზე. როდესაც სია საბოლოოდ გაიზომა ფაილი ფაილი (#13204),** 62-დან 51 გავიდა მიმდინარე ხესთან, წყაროს ცვლილების გარეშე** .

კარიბჭე მოითხოვს ყველა გამორიცხვას, რომელიც გადაწყვეტს რეალურ ფაილს, რათა (ა) დაასახელოს თვალთვალის საკითხი და (ბ) გამოჩნდეს `config/quality/vitest-exclusions.json` ში მისი გაზომილი სტატუსით, ასე რომ, ერთის დამატება არის განხილვადი განსხვავება გამოყოფილ ფაილში და არა კიდევ ერთი ხაზი 60-ჩართულიანი მასივში. იგი განზრახ არ აწარმოებს გამორიცხულ ტესტებს —, რომელიც ღირს ~ 10 წუთი და მიეკუთვნება პერიოდულ სამუშაოს; ინვენტარის ჩანაწერები, როდესაც თითოეული იყო ბოლოს გაზომილი.
