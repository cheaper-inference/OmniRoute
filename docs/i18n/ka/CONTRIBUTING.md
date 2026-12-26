# Contributing to OmniRoute (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../CONTRIBUTING.md) · 🇪🇹 [am](../am/CONTRIBUTING.md) · 🇸🇦 [ar](../ar/CONTRIBUTING.md) · 🇦🇿 [az](../az/CONTRIBUTING.md) · 🇧🇬 [bg](../bg/CONTRIBUTING.md) · 🇧🇩 [bn](../bn/CONTRIBUTING.md) · 🇧🇦 [bs](../bs/CONTRIBUTING.md) · 🇨🇿 [cs](../cs/CONTRIBUTING.md) · 🇩🇰 [da](../da/CONTRIBUTING.md) · 🇩🇪 [de](../de/CONTRIBUTING.md) · 🇬🇷 [el](../el/CONTRIBUTING.md) · 🇪🇸 [es](../es/CONTRIBUTING.md) · 🇪🇪 [et](../et/CONTRIBUTING.md) · 🇮🇷 [fa](../fa/CONTRIBUTING.md) · 🇫🇮 [fi](../fi/CONTRIBUTING.md) · 🇫🇷 [fr](../fr/CONTRIBUTING.md) · 🇮🇪 [ga](../ga/CONTRIBUTING.md) · 🇮🇳 [gu](../gu/CONTRIBUTING.md) · 🇳🇬 [ha](../ha/CONTRIBUTING.md) · 🇮🇱 [he](../he/CONTRIBUTING.md) · 🇮🇳 [hi](../hi/CONTRIBUTING.md) · 🇭🇷 [hr](../hr/CONTRIBUTING.md) · 🇭🇺 [hu](../hu/CONTRIBUTING.md) · 🇦🇲 [hy](../hy/CONTRIBUTING.md) · 🇮🇩 [id](../id/CONTRIBUTING.md) · 🇳🇬 [ig](../ig/CONTRIBUTING.md) · 🇮🇹 [it](../it/CONTRIBUTING.md) · 🇯🇵 [ja](../ja/CONTRIBUTING.md) · 🇰🇭 [km](../km/CONTRIBUTING.md) · 🇮🇳 [kn](../kn/CONTRIBUTING.md) · 🇰🇷 [ko](../ko/CONTRIBUTING.md) · 🇱🇹 [lt](../lt/CONTRIBUTING.md) · 🇱🇻 [lv](../lv/CONTRIBUTING.md) · 🇮🇳 [ml](../ml/CONTRIBUTING.md) · 🇮🇳 [mr](../mr/CONTRIBUTING.md) · 🇲🇾 [ms](../ms/CONTRIBUTING.md) · 🇲🇹 [mt](../mt/CONTRIBUTING.md) · 🇲🇲 [my](../my/CONTRIBUTING.md) · 🇳🇵 [ne](../ne/CONTRIBUTING.md) · 🇳🇱 [nl](../nl/CONTRIBUTING.md) · 🇳🇴 [no](../no/CONTRIBUTING.md) · 🇮🇳 [or](../or/CONTRIBUTING.md) · 🇮🇳 [pa](../pa/CONTRIBUTING.md) · 🇵🇭 [phi](../phi/CONTRIBUTING.md) · 🇵🇱 [pl](../pl/CONTRIBUTING.md) · 🇵🇹 [pt](../pt/CONTRIBUTING.md) · 🇧🇷 [pt-BR](../pt-BR/CONTRIBUTING.md) · 🇷🇴 [ro](../ro/CONTRIBUTING.md) · 🇷🇺 [ru](../ru/CONTRIBUTING.md) · 🇱🇰 [si](../si/CONTRIBUTING.md) · 🇸🇰 [sk](../sk/CONTRIBUTING.md) · 🇸🇮 [sl](../sl/CONTRIBUTING.md) · 🇷🇸 [sr](../sr/CONTRIBUTING.md) · 🇸🇪 [sv](../sv/CONTRIBUTING.md) · 🇰🇪 [sw](../sw/CONTRIBUTING.md) · 🇮🇳 [ta](../ta/CONTRIBUTING.md) · 🇮🇳 [te](../te/CONTRIBUTING.md) · 🇹🇭 [th](../th/CONTRIBUTING.md) · 🇹🇷 [tr](../tr/CONTRIBUTING.md) · 🇺🇦 [uk-UA](../uk-UA/CONTRIBUTING.md) · 🇵🇰 [ur](../ur/CONTRIBUTING.md) · 🇺🇿 [uz](../uz/CONTRIBUTING.md) · 🇻🇳 [vi](../vi/CONTRIBUTING.md) · 🇳🇬 [yo](../yo/CONTRIBUTING.md) · 🇨🇳 [zh-CN](../zh-CN/CONTRIBUTING.md) · 🇹🇼 [zh-TW](../zh-TW/CONTRIBUTING.md)

---

გმადლობთ კონტრიბუციით დაინტერესებისთვის! ეს სახელმძღვანელო მოიცავს ყველაფერს, რაც დასაწყებად გჭირდებათ.

თითოეული ცვლილებისთვის განსაზღვრული ოფიციალური სამუშაო პროცესის გასაცნობად დაიწყეთ
[კონტრიბუციის ძირითადი გზით](docs/ops/CONTRIBUTION_GOLDEN_PATH.md). ის პროვაიდერის, მარშრუტიზაციის,
UI/UX-ის, i18n-ის, CLI-ის, მონაცემთა ბაზისა და აგების/განთავსების ცვლილებებს აკავშირებს მათ კონტრაქტებთან, მიზნობრივ ტესტებთან, CI-ის
დაფარვასა და შეჯერების ეტაპებთან.

---

## განვითარების დაყენება

### წინაპირობები

- **Node.js** `>=22.22.2 <23`, ან `>=24.0.0 <27` (რეკომენდირებულია: 24 LTS)
- **npm** 10 +

> **Windows კვანძით 24:** გამოიყენეთ მიმდინარე 24 LTS პაჩის გამოშვება (მინიმუმ 24.20.0). ადრინდელი გამოშვებები შეიძლება შეწყდეს წარმატებული ტესტების შემდეგ, როდესაც `--test-force-exit` დახურავს პროცესს. Node's [Windows libuv fix](https://github.com/nodejs/node/pull/61999) მიმართავს ამ გაშვების ავარიას; ჩართოთ ტესტის მტკიცებები და მორბენალი გასვლის შემოწმებები.

- **გიტ**

### კლონირება და ინსტალაცია

```bash
git clone https://github.com/cheaper-inference/OmniRoute.git
cd OmniRoute
npm ci --ignore-scripts
npm run setup:dev
```

ინსტალაციისთვის გამოიყენეთ ანგარიშსწორება საკუთარი დამოკიდებულების ხის მქონე. CI ს npm ვერსიის შესატყვისად გამოიყენეთ პინი [config/ci/toolchain.json](../../../config/ci/toolchain.json) ში.

`setup:dev` ამზადებს ჩაკეტილ Bun შესრულებადს, ამოწმებს დაინსტალირებულ მშობლიურ გაშვებებს, სინქრონიზებს `.env` და აყენებს Husky Hook-ებს. მოამზადეთ OpenCode შესრულებადი ინტეგრაციის კომპლექტის ლოკალურად გაშვებამდე.

```bash
node scripts/ci/prepare-install-scripts.mjs --profile opencode-integration
npm run test:integration
```

### გარემოს ცვლადები

გაუშვით `npm run env:sync` შაბლონიდან `.env` შესაქმნელად ან დაამატეთ დაკარგული ჩანაწერები. ის წარმოქმნის მანქანას ID მარილს ახალი გარემოსთვის და ინარჩუნებს არსებულ მნიშვნელობებს. სერვერი უზრუნველყოფს JWT და API საკვანძო საიდუმლოებებს პირველი დაწყებისას.

განვითარების ძირითადი ცვლადები:

| ცვლადი                 | განვითარების ნაგულისხმევი   | აღწერა                                                                                                                                |
| ---------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                 | `20128`                     | სერვერის პორტი                                                                                                                        |
| `NEXT_PUBLIC_BASE_URL` | `http://localhost:20128`    | ბაზა URL for frontend                                                                                                                 |
| `JWT_SECRET`           | (გამომუშავებული გაშვებისას) | JWT ხელმოწერის საიდუმლო                                                                                                               |
| `INITIAL_PASSWORD`     | _(დაუყენებელი)_             | პირობითი პირველი ჩატვირთვის პაროლი; დატოვეთ დაუყენებელი ჩატვირთვის ოსტატისთვის (ერთჯერადი ჩამტვირთავი ჟეტონი ჟურნალებში off-loopback) |
| `APP_LOG_LEVEL`        | `info`                      | ჟურნალის სიტყვიერების დონე                                                                                                            |

### დაფის პარამეტრები

დაფა უზრუნველყოფს UI გადამრთველებს ფუნქციებისთვის, რომელთა კონფიგურაცია ასევე შესაძლებელია გარემოს ცვლადების საშუალებით:

| მდებარეობის დაყენება       | გადართვა                 | აღწერა                                   |
| -------------------------- | ------------------------ | ---------------------------------------- |
| პარამეტრები → გაფართოებული | გამართვის რეჟიმი         | გამართვის მოთხოვნის ჟურნალის ჩართვა (UI) |
| პარამეტრები → ზოგადი       | გვერდითი ზოლის ხილვადობა | Show/hide გვერდითი ზოლის სექციები        |

ეს პარამეტრები ინახება მონაცემთა ბაზაში და შენარჩუნებულია გადატვირთვის დროს, არღვევს env var ნაგულისხმევს, როდესაც დაყენებულია.

### ლოკალურად სირბილი

```bash
# Development mode (hot reload)
npm run dev

# Production build
npm run build    # next build → .build/next/ then assembleStandalone → dist/
npm run start

# Fast backend/API-only compile for contributor changes
npm run build:contributor

# Release build (clean rebuild + HEAD sentinel — required for deploy)
npm run build:release   # rm -rf .build dist && build + writes dist/BUILD_SHA

# Common port configuration
PORT=20128 NEXT_PUBLIC_BASE_URL=http://localhost:20128 npm run dev
```

კონტრიბუტორი build ასრულებს მხოლოდ კომპილაციის ვალიდაციას: ის არ აწყობს დამოუკიდებელ დისტრიბუციას ან არ აშენებს არჩევით ადგილობრივ შეფუთვას. გამოიყენეთ რეგულარული წარმოების კონსტრუქცია, როდესაც გჭირდებათ გადაზიდვის პაკეტის დადასტურება.

### შექმენით გამომავალი განლაგება

| დირექტორია | შინაარსი                                                                  | ადევნებდა თვალყურს |
| ---------- | ------------------------------------------------------------------------- | ------------------ |
| `src/`     | აპლიკაციის წყარო (TypeScript / TSX)                                       | დიახ               |
| `.build/`  | შუალედური — `next build` გამომავალი (gitignored, `distDir = .build/next`) | არა                |
| `dist/`    | გადაზიდვის პაკეტი — აწყობილი `assembleStandalone` ით (იგნორირებული)       | არა                |

სამშენებლო მილსადენი არის ერთი გადასასვლელი:

```
npm run build
  └─ next build → .build/next/standalone  (Next.js output)
  └─ assembleStandalone()                 (copies standalone + static + public + native assets)
       └─ output: dist/                   (server.js, .next/static/, public/, node_modules/)
```

`npm run build:release` დამატებით ასუფთავებს ორივე დირექტორიას ჯერ და წერს `dist/BUILD_SHA` (= `git rev-parse --short HEAD`), როგორც განლაგების მთლიანობის სენტინელი.

`npm run build:contributor` იყენებს მხოლოდ backend-ის აშენების პროფილს. ის დროებით აჩერებს დაფის UI ფაილებს მშენებლობის დროს, ინახავს API მარშრუტის დამმუშავებლებს და აღადგენს ორიგინალ ფაილებს აშენების შემდეგ. გამოიყენეთ `npm run build` ცვლილებებისთვის, რომლებიც გავლენას ახდენენ დაფის UI ან სრული გამოშვების ვალიდაციისთვის; კონტრიბუტორის პროფილი არ არის გამოშვების შემცვლელი.

> **VPS განლაგების შენიშვნა:** დისტანციური სურათების დირექტორია `/usr/lib/node_modules/omniroute/app/` უცვლელია. განლაგების უნარები რსინქრონებს მასში `dist/` ის შინაარსს. გადაადგილებულია მხოლოდ რეპოში ჩაშენებული გამომავალი გზა (`app/` → `dist/`).

ნაგულისხმევი URLs:

- **დაფა** : `http://localhost:20128/dashboard`
- **API**: `http://localhost:20128/v1`

---

## Git-ის სამუშაო პროცესი

> ⚠️ **არასოდეს შეიტანოთ commit პირდაპირ `main`-ში.** ყოველთვის გამოიყენეთ ფუნქციური განშტოებები.
>
> **PR-ის საბაზისო განშტოება:** სამიზნედ მიუთითეთ აქტიური `release/vX.Y.Z` განშტოება (და არა `main`). თითო გამოშვებაზე ცალკე განშტოებისა და გამოშვებისას ტეგის შექმნის მოდელის შესახებ იხილეთ
> [`docs/ops/BRANCHING_MODEL.md`](docs/ops/BRANCHING_MODEL.md).

```bash
# შექმენით განშტოება აქტიური გამოშვების ბოლო წერტილიდან (მაგალითად: release/v3.8.49)
git fetch origin
git checkout -b feat/your-feature-name origin/release/v3.8.49
# ... შეიტანეთ ცვლილებები ...
git commit -m "feat: აღწერეთ თქვენი ცვლილება"
git push -u origin feat/your-feature-name
# გახსენით Pull Request, სადაც base = release/v3.8.49
```

### განშტოებების დასახელება

| პრეფიქსი    | დანიშნულება                         |
| ----------- | ----------------------------------- |
| `feat/`     | ახალი ფუნქციები                     |
| `fix/`      | შეცდომების გამოსწორება              |
| `refactor/` | კოდის რესტრუქტურიზაცია              |
| `docs/`     | დოკუმენტაციის ცვლილებები            |
| `test/`     | ტესტების დამატება/შესწორება         |
| `chore/`    | ინსტრუმენტები, CI, დამოკიდებულებები |

### Commit-შეტყობინებები

დაიცავით [Conventional Commits](https://www.conventionalcommits.org/)-ის წესები:

```
feat: პროვაიდერის გამოძახებებისთვის circuit breaker-ის დამატება
fix: JWT საიდუმლოს ვალიდაციის განსაკუთრებული შემთხვევის მოგვარება
docs: SECURITY.md-ის განახლება PII-ის დაცვით
test: დაკვირვებადობის მოდულური ტესტების დამატება
refactor(db): სიხშირის შეზღუდვის ცხრილების გაერთიანება
```

არეები (v3.8): `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`, `authz`.

---

## გაშვებული ტესტები

```bash
# All tests (unit + vitest + ecosystem + e2e)
npm run test:all

# Single test file (Node.js native test runner — most tests use this)
node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/your-file.test.ts

# Only the unit tests impacted by your change (same TIA selector as the CI gate, #8084)
npm run test:scoped            # changes in the last commit (or the working tree)
npm run test:scoped:staged     # staged changes only — pairs well with a pre-commit run
npm run test:scoped:full       # rebuild the import-graph map first (after adding/moving files)
# Exit 1 + "run the full suite" means a hub file (tsconfig, package.json, …) or an
# unmapped source changed — the selector fails safe, it never silently skips.

# Vitest (MCP server, autoCombo, cache)
npm run test:vitest

# E2E tests (requires Playwright)
npm run test:e2e

# Protocol clients E2E (MCP transports, A2A)
npm run test:protocols:e2e

# Ecosystem compatibility tests
npm run test:ecosystem

# Full-suite coverage with the 60% floor (the blocking bar is the CI ratchet, see "Coverage notes")
npm run test:coverage
npm run coverage:report

# Lint + format check
npm run lint
npm run check

# Gated real-upstream combo smoke (requires VPS access + real provider credits)
# Hits REAL providers — costs a little. NEVER runs in CI. Skips cleanly without the gate.
# Needs: ssh root@192.168.0.15 access (sources a read-only DB snapshot from the VPS).
RUN_COMBO_LIVE=1 npm run test:combo:live

# Phase-3 VPS live smoke — plain Node ESM scripts, hit the live .15 server directly.
# Requires: ssh root@192.168.0.15 access (combos created/torn down via SSH sqlite).
# Hits REAL providers (small cost). Creates/deletes only __live_test__* combos. NEVER runs in CI.
# REQUIRE_API_KEY=false on .15 so no API key needed, but honors COMBO_LIVE_BASE_URL / COMBO_LIVE_API_KEY if set.
npm run test:combo:live:vps              # 7 HTTP scenarios (priority/round-robin/weighted/cost/fusion/auto + health)
npm run test:combo:live:vps:failover     # adds a real cross-provider failover scenario (8 total)
```

გაშუქების შენიშვნები:

- `npm run test:coverage` ასუფთავებს `coverage/` `c8` გაშვებამდე. ის ზომავს წყაროს დაფარვას ძირითადი ერთეულის სატესტო კომპლექტისთვის, გამორიცხავს `tests/**` და მოიცავს `open-sse/**`.
- მისი `--check-coverage` დროშები ახორციელებს 60% statements/lines/functions/branches. ეს არის Hard Rule 9-ის აბსოლუტური სართული [`AGENTS.md`](../../../AGENTS.md) ში, და არა ზოლი, რომელიც წყვეტს მოზიდვის მოთხოვნას.
- დაბლოკვის ზოლი არის დაფარვის ზოლი: `coverage.*` მეტრიკა [`config/quality/quality-baseline.json`](../../../config/quality/quality-baseline.json) ში, შეფასებული CI ით** გაშუქება** შემოწმება. წაიკითხეთ მიმდინარე მნიშვნელობები ამ ფაილიდან და არა დოკუმენტიდან: გამოშვება აძლიერებს მათ `npm run quality:ratchet -- --update` ით. სირბილი, რომელიც გადის 60%-იან სართულს, მაინც შეიძლება ავარიდეს.
- ტიპიური განვითარების მანქანაზე მონოლითური `npm run test:coverage` შეიძლება არ დასრულდეს. მთელი კომპლექტი წერს ათობით გიგაბაიტიან უმი V8 დაფარვას და `c8` იკეცება ეს ყველაფერი გაშვების ბოლოს. CI ასე არ მუშაობს. თითოეული ერთეულის ფრაგმენტი იკეცება საკუთარი გაშუქება და დაფარვის დავალება აერთიანებს ფრაგმენტების შედეგებს ერთ ანგარიშში ( [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md), განყოფილებები "ერთეულის დაფარვა: შერწყმულია თითო ნაწილზე" და "დაფარვის ჩოგანი მუშაობს `test-coverage` ში").
- იმისათვის, რომ წაიკითხოთ შედეგი, რომელიც გადაწყვეტს მოზიდვის მოთხოვნას, გახსენით იგი** გაშუქება** შემოწმება. სამუშაოს შეჯამება შეიცავს დაფარვის ანგარიშს და შეჯამების შედეგს, ხოლო `coverage-report` არტეფაქტი შეიცავს `coverage-summary.json` და `coverage-report.md`. სამუშაო მუშაობს მხოლოდ მაშინ, როდესაც ყველა ერთეული ნატეხი გაიქცა და გავიდა. ამოღების მოთხოვნის პროექტზე, ამოღების მოთხოვნისას, CI კლასიფიცირდება როგორც კოდის ცვლილების გარეშე, ან წითელი ფრაგმენტის შემდეგ,** გაშუქება** ნაჩვენებია როგორც გამოტოვებული, შეჯამების ან არტეფაქტის გარეშე. არა-დრაფტის ამოღების მოთხოვნისას, რომელიც ცვლის კოდს და გაიხსნა ამ საცავის ფილიალიდან,**PR დაფარვის კომენტარი** სამუშაო აქვეყნებს ანგარიშს კომენტარის სახით. როდესაც Coverage არ მუშაობდა, ეს კომენტარი ამბობს, რომ დაფარვის არტეფაქტი არ იყო ხელმისაწვდომი.
- თუ PR ცვლის წარმოების კოდს `src/`, `open-sse/`, `electron/` ან `bin/` ში, მან უნდა დაამატოს ან განაახლოს ავტომატური ტესტები იმავე PR ში.
- `npm run coverage:report` ბეჭდავს დეტალურ ანგარიშს ფაილი-ფაილი ბოლო გაშუქებიდან
- `npm run test:coverage:legacy` ინახავს ძველ მეტრიკას ისტორიული შედარებისთვის
- იხილეთ `docs/ops/COVERAGE_PLAN.md` ეტაპობრივი დაფარვის გაუმჯობესების საგზაო რუქისთვის

### გაიყვანეთ მოთხოვნის მოთხოვნები

PR გახსნამდე გამოიყენეთ [Contribution Golden Path](docs/ops/CONTRIBUTION_GOLDEN_PATH.md), რათა გაატაროთ ფოკუსირებული ციკლი იმის შესახებ, რაც შეცვალეთ. სრული ერთეულის კომპლექტი (გატეხილი CI, იხ. [`docs/architecture/QUALITY_GATES.md`](docs/architecture/QUALITY_GATES.md) ), Vitest, დაფარვის იატაკი და ღვეზელი (იხ. ზემოთ „დაფარვის შენიშვნები“) და წარმოების კონსტრუქცია CI ს პასუხისმგებლობაა — მათ ადგილობრივად გაშვება არ ამატებს სიგნალს, რომ PR შემოწმება უკვე არ მოგცემთ, ხოლო პატარა მანქანებზე მას შეუძლია გაჯერდეს მასპინძელი (#8084):

- გაუშვით სატესტო ფაილები, რომლებიც მოიცავს თქვენს ცვლილებას: `node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/<file>.test.ts`
- გაუშვით `npm run lint`
- ჩართეთ ან განაახლეთ ავტომატური ტესტები იმავე PR ში, როდესაც შეიცვლება წარმოების კოდი
- `node:test` ფაილებში მოათავსეთ ყველა უმაღლესი დონის `await` (როგორიცაა `await import(...)`) პირველ `test()` / `describe()` მდე: `--test-force-exit` ქვეშ, ტესტები, რომლებიც რეგისტრირებულია მას შემდეგ, რაც ის ჩუმად ვერასოდეს გაშვება (#18045; იძულებითი `npm run check:test-tla-order`)
- ჩართეთ შეცვლილი ან დამატებული სატესტო ფაილები PR აღწერაში, როდესაც წარმოების კოდი შეიცვალა
- შეამოწმეთ SonarQube შედეგი PR ზე, როდესაც პროექტის საიდუმლოებები კონფიგურირებულია CI ში

ამჟამინდელი ტესტის სტატუსი:** 122 ერთეული სატესტო ფაილი** დაფარვა:

- პროვაიდერის მთარგმნელები და ფორმატის კონვერტაცია
- სიჩქარის შეზღუდვა, ამომრთველი და ელასტიურობა
- სემანტიკური ქეში, იმპოტენცია, პროგრესის თვალყურის დევნება
- მონაცემთა ბაზის ოპერაციები და სქემა (21 DB მოდული)
- OAuth ნაკადები და ავთენტიფიკაცია
- API საბოლოო წერტილის ვალიდაცია (Zod v4)
- MCP სერვერის ინსტრუმენტები და ფარგლების აღსრულება
- მეხსიერების და უნარების სისტემები

---

## კოდის სტილი

- **ESLint** — კომიტამდე გაუშვით `npm run lint`
- **Prettier** — კომიტისას ავტომატურად ფორმატირდება `lint-staged`-ის მეშვეობით (2 სივრცე, წერტილ-მძიმეები, ორმაგი ბრჭყალები, 100-სიმბოლოიანი სიგანე, es5-ის სტილის ბოლო მძიმეები)
- **TypeScript** — `src/`-ში არსებული ყველა კოდი იყენებს `.ts`/`.tsx`-ს; `open-sse/` იყენებს `.ts`/`.js`-ს; დოკუმენტირება მოახდინეთ TSDoc-ით (`@param`, `@returns`, `@throws`)
- **`eval()` აკრძალულია** — ESLint უზრუნველყოფს `no-eval`, `no-implied-eval`, `no-new-func` წესების დაცვას
- **Zod-ით ვალიდაცია** — API-ის ყველა შეყვანის ვალიდაციისთვის გამოიყენეთ Zod v4-ის სქემები
- **დასახელება**: ფაილები = camelCase/kebab-case, კომპონენტები = PascalCase, კონსტანტები = UPPER_SNAKE

### შეცდომების დამუშავება / ცარიელი catch ბლოკები

არასოდეს დატოვოთ `catch` განმარტების გარეშე. მიაკუთვნეთ ის ორი კატეგორიიდან ერთ-ერთს (ეს პრაქტიკაში ახორციელებს მკაცრ წესს — „არასოდეს ჩაყლაპოთ შეცდომები უხმოდ SSE ნაკადებში“):

- **განზრახული (ჩვენივე მაქსიმალური ძალისხმევით შესრულებული გასუფთავება/ტელემეტრია)** — აქ შეცდომა მოსალოდნელი და უვნებელია; დაამატეთ მიზეზის განმარტების ერთსტრიქონიანი კომენტარი, ლოგირების გარეშე (ეს შეთანხმება თავიდან გვაცილებს ყოველ მოთხოვნაზე ლოგირებით წარმოქმნილ ხმაურს).

  ```ts
  } catch {} // კლიენტის გათიშვის შემდეგ უკვე დახურული კონტროლერის დახურვა მოსალოდნელია
  ```

- **უნდა დალოგირდეს (გარე/გამომძახებლის მიერ მოწოდებული კოდი, ან ჩაყლაპვა ცვლის მართვის ნაკადს)** — შეინარჩუნეთ catch (არასოდეს მისცეთ მას ნაკადის დარღვევის უფლება), მაგრამ გამოიტანეთ კონტექსტური `console.debug`/`warn`, რათა შეცდომის აღმოჩენა შესაძლებელი იყოს.

  ```ts
  } catch (e) {
    console.debug("[STREAM] onFailure უკუგამოძახების შეცდომა:", e);
  }
  ```

პრაქტიკაში გამოყენებული მაგალითებისთვის იხილეთ `open-sse/utils/stream.ts` და `open-sse/utils/streamHandler.ts`.

---

## პროექტის სტრუქტურა

```
src/                        # TypeScript (.ts / .tsx)
├── app/                    # Next.js 16 App Router
│   ├── (dashboard)/        # Dashboard pages (23 sections)
│   ├── api/                # API routes (51 directories)
│   └── login/              # Auth pages (.tsx)
├── domain/                 # Policy engine (policyEngine, comboResolver, costRules, etc.)
├── lib/                    # Core business logic (.ts)
│   ├── a2a/                # Agent-to-Agent v0.3 protocol server
│   ├── acp/                # Agent Communication Protocol registry
│   ├── compliance/         # Compliance policy engine
│   ├── db/                 # SQLite domain modules + 130 migrations
│   ├── memory/             # Persistent conversational memory
│   ├── oauth/              # OAuth providers, services, and utilities
│   ├── skills/             # Extensible skill framework
│   ├── usage/              # Usage tracking and cost calculation
│   └── localDb.ts          # Re-export layer only — never add logic here
├── middleware/              # Request middleware (promptInjectionGuard)
├── mitm/                   # MITM proxy (cert, DNS, target routing)
├── shared/
│   ├── components/         # React components (.tsx)
│   ├── constants/          # Provider definitions (329), MCP scopes, 22 routing strategies
│   ├── utils/              # Circuit breaker, sanitizer, auth helpers
│   └── validation/         # Zod v4 schemas
└── sse/                    # SSE proxy pipeline

open-sse/                   # @omniroute/open-sse workspace
├── executors/              # 150 executor modules (executor classes + per-provider helpers)
├── handlers/               # 11 request handlers (chat, responses, embeddings, images, etc.)
├── mcp-server/             # MCP server (110 unique tools, 3 transports, 33 scopes)
├── services/               # 178 top-level services (combo, autoCombo, rateLimitManager, etc.)
├── translator/             # Format translators (OpenAI ↔ Claude ↔ Gemini ↔ Responses ↔ Ollama)
├── transformer/            # Responses API transformer
└── utils/                  # 22 utility modules (stream, TLS, proxy, logging)

electron/                   # Electron desktop app (cross-platform)

tests/
├── unit/                   # Node.js test runner (1,574 test files)
├── integration/            # Integration tests
├── e2e/                    # Playwright tests
├── security/               # Security tests
├── translator/             # Translator-specific tests
└── load/                   # Load tests

docs/
├── adr/                     # Architecture Decision Records
├── architecture/            # System architecture & resilience
├── comparison/              # OmniRoute vs alternatives
├── compression/             # Compression guides & rules
├── dev/                     # Development guides
├── diagrams/                # Architecture diagrams
├── frameworks/              # MCP, A2A, OpenCode, Memory, Skills
├── guides/                  # User guide, Docker, setup, troubleshooting
├── i18n/                    # Internationalized README translations
├── marketing/               # Marketing materials
├── ops/                     # Deployment, proxy, coverage, releases
├── providers/               # Provider-specific docs
├── reference/               # API reference, env vars, CLI tools, free tiers
├── releases/                # Release notes
├── routing/                 # Auto-combo engine, reasoning replay
├── screenshots/             # Dashboard screenshots
├── security/                # Guardrails, compliance, stealth, tokens
└── specs/                   # Design specs
```

---

## ახალი პროვაიდერის დამატება

### ნაბიჯი 1: პროვაიდერის კონსტანტების რეგისტრაცია

დაამატეთ `src/shared/constants/providers.ts`-ში — მოდულის ჩატვირთვისას მოწმდება Zod-ის მეშვეობით.

### ნაბიჯი 2: შემსრულებლის დამატება (თუ საჭიროა მორგებული ლოგიკა)

შექმენით შემსრულებელი `open-sse/executors/your-provider.ts`-ში, რომელიც საბაზო შემსრულებელს გააფართოებს.

### ნაბიჯი 3: ტრანსლატორის დამატება (თუ ფორმატი OpenAI-ის არ არის)

შექმენით მოთხოვნის/პასუხის ტრანსლატორები `open-sse/translator/`-ში.

### ნაბიჯი 4: OAuth-ის კონფიგურაციის დამატება (თუ OAuth-ზეა დაფუძნებული)

დაამატეთ OAuth-ის ავტორიზაციის მონაცემები `src/lib/oauth/constants/oauth.ts`-ში, ხოლო სერვისი — `src/lib/oauth/services/`-ში.

თუ ზედა დონის პროვაიდერი საჯარო OAuth `client_id`/საიდუმლოს ან Firebase Web API გასაღებს თავის საჯარო CLI-ში / ბრაუზერის პაკეტში ავრცელებს, **არ** ჩასვათ ის სტრიქონულ ლიტერალად. გამოიყენეთ `resolvePublicCred()` ფაილიდან `open-sse/utils/publicCreds.ts` და დაამატეთ შენიღბული ბაიტური ჩანაწერი `EMBEDDED_DEFAULTS`-ში. სრული სავალდებულო სამუშაო პროცესი აღწერილია [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)-ში.

დამმუშავებლებსა/შემსრულებლებში კლიენტამდე მისული შეცდომის შეტყობინებები უნდა დამუშავდეს `buildErrorBody()` / `sanitizeErrorMessage()` ფუნქციებით ფაილიდან `open-sse/utils/error.ts` — არასოდეს ჩასვათ დაუმუშავებელი `err.stack` ან `err.message` Response-ის სხეულში. იხილეთ [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md).

### ნაბიჯი 5: მოდელების რეგისტრაცია

დაამატეთ მოდელების განსაზღვრებები `open-sse/config/providerRegistry.ts`-ში.

### ნაბიჯი 6: ტესტების დამატება

დაწერეთ ერთეულოვანი ტესტები `tests/unit/`-ში, რომლებიც მინიმუმ შემდეგს მოიცავს:

- პროვაიდერის რეგისტრაცია
- მოთხოვნის/პასუხის ტრანსლაცია
- შეცდომების დამუშავება

---

## დააფიქსირეთ უფასო გეგმა 10 წუთში

1. გახსენით პროვაიდერის ოფიციალური გვერდი. დააკოპირეთ წინადადება ან JSON ველი, რომელიც აჩვენებს ცვლილებას.
2. იპოვეთ მწკრივი `open-sse/config/freeModelCatalog.data.ts` ში. საჭიროების შემთხვევაში განაახლეთ `monthlyTokens`, `freeType` ან IDs. განაახლეთ `// evidence:` კომენტარი URL ით, თარიღით და ციტატით. დააყენეთ `FREE_CATALOG_CURATED_AT` იმ თარიღზე, როდესაც შეამოწმეთ წყარო.
3. რიგისთვის, რომელიც ჯერ კიდევ იძლევა უფასო წვდომას, გაუშვით დამხმარე განახლებული პროვაიდერით და მოდელი IDs და ოფიციალური წყარო URL.

   ```bash
   npm run quality:evidence-stub -- --provider '<id>' --model '<id>' --url '<url>' --source-type public-page
   ```

   დაამატეთ JSON `evidence` მასივს `config/quality/free-catalog-evidence.json` ში, ჩაანაცვლეთ ამ მწკრივის ნებისმიერი ჩანაწერი. შეავსეთ ყველა `TODO` წყაროს ამონაწერით, მოთხოვნის შემთხვევაში, რეზიუმე, შეზღუდვები და თქვენი სახელი ან GitHub სახელური. ამოიღეთ რიგის ძველი გასაღები `debt` დან, თუ ეს არის. წაშალეთ ძველი ჩანაწერები IDs მოდელისთვის, რომლებიც წაიშალა, დაარქვეს ან მოინიშნა `discontinued`.

4. იმავე PR ში განაახლეთ პროვაიდერის ზონდი `scripts/quality/catalog-drift/manifest.json` ში. განაახლეთ მოსალოდნელი ფრაზა ან JSON მტკიცება, `excerpt.sha256_16` და `backs` საჭიროებისამებრ. დაამატეთ ზონდი, თუ პროვაიდერს არ აქვს. გამოიყენეთ საჯარო GET გვერდზე ან API პროვაიდერის საკუთარ დომენში. თუ დღევანდელი წყარო ეწინააღმდეგება კატალოგს და გამოსწორება უნდა დაელოდო, არ შეცვალოთ `backs` მის დასამალად. ასე თქვით გამოცემაში და PR აღწერაში. თუ ზონდი კვლავ აღმოაჩენს იგივე ცვლილებას საკითხის დახურვის შემდეგ, როგორც დასრულებული, დეტექტორი კომენტარს აკეთებს, რომ ზონდი კვლავ ხედავს ძველ საბაზისო ხაზს.
5. გაუშვით ორივე შემოწმება.

   ```bash
   npm run check:free-catalog-evidence
   node --import tsx/esm --import ./open-sse/utils/setupPolyfill.ts --import ./tests/_setup/isolateDataDir.ts --test tests/unit/catalog-drift-live-manifest.test.ts
   ```

6. გახსენით PR და დაამატეთ `Closes #<issue>` მის აღწერას.

[შეატყობინეთ ცვლილებას უფასო გეგმაში](https://github.com/cheaper-inference/OmniRoute/issues/new?template=free_tier_change.yml). როდესაც საკითხის ჩაწერა ჩართულია, ყოველდღიური დეტექტორი ხსნის `catalog-drift` საკითხებს, რომელთა ამოღება ნებისმიერს შეუძლია.

---

## Pull Request-ის საკონტროლო სია

- [ ] ტესტები წარმატებით სრულდება (`npm test`)
- [ ] ლინტინგი წარმატებით სრულდება (`npm run lint`)
- [ ] აგება წარმატებით სრულდება (`npm run build`)
- [ ] ახალ საჯარო ფუნქციებსა და ინტერფეისებს დამატებული აქვს TypeScript-ის ტიპები
- [ ] არ არის მყარად გაწერილი საიდუმლო მონაცემები ან სარეზერვო მნიშვნელობები
- [ ] საჯარო upstream ავტორიზაციის მონაცემები ჩაშენებულია `resolvePublicCred()`-ის მეშვეობით (იხილეთ [`docs/security/PUBLIC_CREDS.md`](./docs/security/PUBLIC_CREDS.md)) და არასდროს — პირდაპირი ლიტერალების სახით
- [ ] შეცდომის პასუხები მუშავდება `buildErrorBody()` / `sanitizeErrorMessage()`-ის მეშვეობით — პასუხის სხეულებში არ არის დაუმუშავებელი stack trace-ები (იხილეთ [`docs/security/ERROR_SANITIZATION.md`](./docs/security/ERROR_SANITIZATION.md))
- [ ] გარსის ბრძანებები (`exec` / `spawn`) შესრულების დროის მნიშვნელობებს გადასცემს `env`-ის მეშვეობით და არა სტრიქონული ინტერპოლაციით
- [ ] ყველა შეყვანილი მონაცემი ვალიდირებულია Zod-ის სქემებით
- [ ] მომხმარებლისთვის ხილული ცვლილებებისთვის `changelog.d/{features|fixes|maintenance}/<PR>-<slug>.md`-ში დამატებულია ცვლილებების ჟურნალის **ფრაგმენტი** (იხილეთ [`changelog.d/README.md`](../../../changelog.d/README.md)) — **არ** დაარედაქტიროთ `CHANGELOG.md` პირდაპირ; ფრაგმენტები ერთიანდება რელიზის დროს და Pull Request-ებს შორის კონფლიქტს არასდროს იწვევს
- [ ] დოკუმენტაცია განახლებულია (თუ საჭიროა)
- [ ] არ გახსნილა CodeQL-ის / Secret-Scanning-ის ახალი გაფრთხილებები, ან თითოეული მათგანი უარყოფილია ტექნიკური დასაბუთებით, შესაბამის `docs/security/` დოკუმენტზე მითითებით
- [ ] მარშრუტები, რომლებიც შვილობილ პროცესებს უშვებს (`/api/mcp/`, `/api/cli-tools/runtime/`), კლასიფიცირებულია როგორც `isLocalOnlyPath()` ფაილში `src/server/authz/routeGuard.ts` — იხილეთ [მკაცრი წესი #15](docs/security/ROUTE_GUARD_TIERS.md)
- [ ] commit-ის შეტყობინებებში არ არის AI/bot-ის `Co-authored-by` ტრეილერები (მკაცრი წესი #16) — ადამიან თანამშრომლებს, რომელთა ნამუშევარიც ხელახლა გამოიყენება, მიეთითებათ ავტორობა სტანდარტული `Co-authored-by: Name <email>` ტრეილერებით

---

## რელიზების გამოშვება

რელიზები იმართება `/generate-release` სამუშაო პროცესის მეშვეობით. ახალი GitHub Release-ის შექმნისას პაკეტი GitHub Actions-ის მეშვეობით **ავტომატურად ქვეყნდება npm-ზე**.

VPS-ზე განთავსებისთვის გამოიყენეთ `npm run build:release` (`npm run build`-ის ნაცვლად) — ის ასრულებს
სუფთა ხელახალ აგებას, კრებს პაკეტს `dist/`-ში და ქმნის `dist/BUILD_SHA` საკონტროლო ფაილს.
შემდეგ გამოიყენეთ `/deploy-vps-*-cc` უნარები, რომლებიც rsync-ის მეშვეობით `dist/`-ს დისტანციურ `app/` დირექტორიაში ასინქრონებენ.

---

## დახმარების მიღება

- **არქიტექტურა** : იხილე [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md)
- **API მითითება** : იხილეთ [`docs/reference/API_REFERENCE.md`](docs/reference/API_REFERENCE.md)
- **უსაფრთხოების დოკუმენტები** : [`docs/security/CLI_TOKEN.md`](docs/security/CLI_TOKEN.md), [`docs/security/ROUTE_GUARD_TIERS.md`](docs/security/ROUTE_GUARD_TIERS.md), [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md), [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md)
- **ოპერაციული დოკუმენტები** : [`docs/ops/SQLITE_RUNTIME.md`](docs/ops/SQLITE_RUNTIME.md)
- **საკითხები** : [github.com/cheaper-inference/OmniRoute/issues](https://github.com/cheaper-inference/OmniRoute/issues)
