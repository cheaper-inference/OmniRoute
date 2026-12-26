# Quality Gates Reference (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

Ang dokumentong ito ang awtoritatibong sanggunian para sa lahat ng CI quality gate sa OmniRoute.
Inilalarawan nito ang bawat gate, kung ano ang bine-validate nito, kung saang CI job ito tumatakbo, kung gumagamit ito
ng ratchet baseline o patakarang pass/fail, at kung hinaharangan nito ang build o nagsisilbi lamang bilang abiso.

Para sa maikling buod at patakaran sa allowlist, tingnan ang seksyong "Quality Gates & Ratchets"
sa `AGENTS.md`. Para sa kritikal na pagtatasa, klasipikasyon ng maturity, at tool-agnostic na
plano ng replikasyon ng parehong sistema, tingnan ang
[Playbook ng Quality Gate](../ops/QUALITY_GATE_PLAYBOOK.md).

---

## Imbentaryo ng gate at mga execution profile

### Pagpasok ng kandidato

Ang mga workflow na CI at Quality Gates ay kapwa naglalabas ng matatag na hatol: `Gate / CI` at
`Gate / Quality`. Inililista ng kanilang versioned admission policy ang bawat upstream job bilang kinakailangan o advisory. Dapat magtagumpay ang isang naaangkop na kinakailangang job: hindi makapagtatatag ng PASS ang mga nawawala, nakansela, nalaktawan, nakabinbin at hindi kilalang resulta. Maaaring gawing hindi naaangkop ang isang code lane ng wastong docs-only o catalog-only classification;
ang PR na walang code ay sa halip kailangang magpatakbo ng `test-doc-pinned` job (condition `pr-without-code`);
ang draft PR ay hindi tinatanggap na kandidato. Hindi nag-aalis ng pangangailangan sa ebidensya ang label na `hotfix`.

Sinasaklaw ng parehong workflow ang mga PR patungo sa main/release branch, mga push sa
`main`, manual dispatch at mga merge-group event. Isinasagawa ng push, dispatch at merge-group ang buong selection. Hindi sinisimulan ng mga push sa `release/**` ang mga ito (2026-10-18): tumakbo na ang bawat pagbabago sa matrix sa PR nito at ang pinagsamang kombinasyon ay trabaho ng Release-Green (`docs/ops/RUNNER_BOX.md` → Hosted lane).
Gumagamit ang mga fork at merge group ng hosted runner para sa mga job na karaniwang pumipili ng self-hosted
runner; kailangang ma-verify ang sapat na hosted capacity bago ang rollout.

Isinasagawa ng isang ordinaryong PR ang fast selection. Tumatakbo lamang ang mga `full-code` lane ng admission policy
(package artifact, Electron smoke, Bun SQLite, ecosystem at protocol clients) sa isang Mergify queue draft o sa isang buong run:
`gh workflow run ci.yml --ref <branch>`. Umalis ang integration suite (`test-integration`, dalawang
shard) sa mga lane na iyon noong 2026-11-28 at tumatakbo sa bawat ready code PR: habang tumatakbo lamang ito
sa omni-queue batch, ang isang PR na nakasira ng integration test ay green nang mag-isa at red sa batch.

Umalis ang Browser E2E (`test-e2e`, siyam na shard, condition `e2e-surface`) sa mga iyon noong 2026-11-29 sa
parehong dahilan: binago ng #21442 ang isang dashboard modal, nilaktawan ang E2E sa sarili nitong CI at bumagsak ang isang spec sa omni-queue batch. Tumatakbo pa rin ito sa isang buong run para sa bawat diff na may code na hindi tests-only.
Pinapatakbo ito ng isang ready PR, at hinihingi ito ng `Gate / CI`, kapag may binabago ang diff sa E2E surface; nilalaktawan ito ng ibang PR. Ang surface ay isang classifier output, `e2eSurface`
(`touchesE2eSurface()` sa `scripts/quality/classify-pr-changes.mjs`), na binabasa ng parehong `if` ng job at
ng admission condition. Binabasa nito kung ano ang binabago ng PR sa ibabaw ng base tip: ang mga file ng merge commit na chine-check out ng run, laban sa unang parent nito
(`scripts/quality/pr-merge-files.mjs`, ipinapasa gamit ang `--e2e-surface-from`). Binabasa ng ibang flag ang
`base.sha..head.sha`, at sa isang PR na nahuhuli sa base, inililista rin ng diff na iyon, nang baligtad, ang binago ng base mula noong branch point (#21344, 103 commit na nahuhuli: 333 file laban sa 8). Kapag hindi mabasa ang listahan ng merge commit, `e2eSurface` ay `true`. Ang surface:

- ang interface: ang `ui` change domain (`src/app/(dashboard)/**` at
  `src/shared/components/**`), ang natitirang `src/app/**` na wala sa `src/app/api/**` at wala sa mga route handler (ang mga page sa labas ng dashboard, ang mga layout, `globals.css`, ang mga error page) at ang vendored kit na `packages/ui-kit/**`, sa bawat kaso ay hindi kasama ang kanilang mga test at dokumento;
- ang mga entry na dinaraanan ng bawat page: `src/proxy.ts` at `src/server/authz/**` (ang authz
  pipeline ang nagpapasya ng access sa bawat page, kabilang ang daan patungo sa `/login`), `next.config.*`,
  `postcss.config.*`, `package-lock.json` (ang pagtaas ng bersyon ng `next`, `react` o `@playwright/test`
  ay nagbabago sa app o sa sariling runner ng suite), `src/i18n/request.ts` at `src/i18n/routeNamespaces.generated.json`, nang hindi kasama ang kanilang mga test at dokumento;
- ang sariling mga file ng suite: `tests/e2e/**` na hindi kasama ang mga `*.test.*` file doon (`ecosystem`,
  `protocol-clients` at `system-failover` ay kabilang sa ibang mga job; ang `testMatch` ng Playwright ay
  `**/*.spec.ts`, kaya ang binibilang ay ang mga spec at ang mga module sa tabi ng mga ito na ini-import nila),
  `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`,
  `config/quality/e2e-timings.json` at `scripts/dev/run-next-playwright.mjs` (ang server na sinisimulan ng Playwright).

Sadyang hindi isinama, upang matugunan pa rin ng naturang PR ang mga E2E spec bago ang mga ito sa omni-queue batch:

- `package.json` lamang: madalas magbago ang mga script nito at hindi nito binabago ang app (binabago rin ng dependency bump ang `package-lock.json`, na binibilang);
- `public/**`: mga static file na inihahatid ng server kung paano ang mga ito;
- `src/i18n/messages/**`: ang catalog-only diff ay hindi code, kaya hindi tumatakbo rito ang build na kailangan ng E2E job, at kabilang ang translation wave sa release;
- mga shared hook at store sa labas ng mga path na iyon: walang path prefix na naglilimita sa mga ito nang walang import graph;
- backend code: `src/app/api/**` at bawat Next route handler
  (`route.ts`, `.tsx`, `.js`, `.mjs`) sa ibang bahagi sa ilalim ng `src/app/**`, gaya ng `src/app/a2a/route.ts`
  at `src/app/healthz/route.ts`. Nanatili sa `ui` domain ang isang handler sa ilalim ng `src/app/(dashboard)/**`.

Ang mga PR na kailangang magpatakbo ng siyam na shard bago ang `Gate / CI` dahil sa condition na ito, bukod sa mga feature PR sa surface:

- ang release PR patungo sa `main`, kapag umalis na ito sa draft: dala ng merge commit nito ang buong cycle;
- ang mga sync-back PR (`main` papunta sa susunod na `release/vX.Y.Z`) na nagdadala sa merge nito ng isang interface file o isa sa mga entry sa itaas;
- ang robot PR mula sa `chore/derived-refresh` kapag binago nito ang `config/quality/e2e-timings.json`.

Tinutukoy ng bawat JSON receipt ang SHA na chine-check out, workflow run at attempt.
Tinatanggihan ng CLI ang hindi nagtutugmang checkout/event SHA. Ibinabind ng mga workflow test ang pagiging kabilang sa policy sa listahan ng `needs` ng verdict job upang hindi tahimik na mawala ang isang bago o inalis na lane.
Sinasaklaw ng mga receipt ang sarili nilang workflow, hindi ang publication, deployment, o mga internal ng isang umiiral na advisory scanner. Hiwalay na administrative change ang pag-activate ng parehong check name sa branch rules; hindi awtomatikong pinoprotektahan ng pagdaragdag ng mga job na ito ang isang branch.

### Pagsamahin ang pila

> **2026-11-19: ang Megify merge queue ay itinigil na** (desisyon ng may-ari). `.mergify.yml` no
> Ang mas mahaba ay tumutukoy sa isang pila at tinatanggihan ang mga utos ng Mergify na nagsasama o muling nagsusulat ng kahilingan sa paghila.
> Ang release PRs ay pinagsama-sama sa pamamagitan ng kamay sa ilalim ng repository ruleset "Require green gates on the active
> release" (`Gate / CI` + `Gate / Quality`) hanggang sa tumakbo ang omni-queue sa live na mode, at hanggang
> omni-queue pagkatapos noon ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ). Nasa `ci.yml` at `quality.yml` pa rin ang daloy ng trabaho sa mga draft ng Mergify na inilarawan sa ibaba, ngunit wala nang nabuksang draft ng Mergify.

Ang `queue` label ay nagpapadala ng PR sa Megify queue (`.mergify.yml`). Binubuksan ng Mergify ang draft PR sa isang `mergify/merge-queue/` branch, pinapatakbo CI ang buong seleksyon doon, at nagsasama ang orihinal PR kapag pumasa `Gate / CI`, `Gate / Quality` at `Merge integrity (changelog + generated skills)`.

Pagkatapos ng isang dequeue, ang isang push ay hindi palaging requeue ang PR. Comment `@mergifyio queue` dito.

### Mga pag-edit sa pamagat/body ng PR at mga retarget

Nakikinig ang `ci.yml`, `quality.yml` at `api-route-typecheck.yml` sa `pull_request` na `edited`
event, na ipinapadala ng GitHub para sa dalawang magkaibang bagay:

- **Pagbabago ng base** (isang retarget, gaya ng ginagawa sa bawat release-freeze). Taglay ng event ang
  `changes.base`. Bine-validate ng run ang head sa bago nitong base na eksaktong gaya ng isang
  `synchronize`, sa shared concurrency group, kaya kinakansela nito ang lumang run sa dating base.
- **Pag-edit sa pamagat o body** (`changes.title` o `changes.body`, walang `changes.base`). Gumagawa ang
  mga bot ng ilan sa mga ito para sa bawat pull request: isinusulat ng Mergify ang queue summary
  nito sa mga draft nito, ang CodeRabbit naman ang summary nito, at ang Blacksmith app ang footer
  nito. Gumagamit ang ganitong run ng sarili nitong concurrency group
  (`-metadata-edit-<run_id>`), kaya hindi nito makakansela ang totoong run sa parehong head, at
  nilalaktawan ang bawat job, kabilang ang `Merge integrity`. Nagtatapos ang run bilang
  `skipped`.

Ang isang `edited` event na walang tinutukoy na alinmang pagbabago ay nagpapatakbo ng lahat.

Ang isang nilaktawang job ay pinapangalanan gamit ang hindi pa nae-evaluate nitong `name:`
expression, kaya ang bawat job na binabasa ng consumer ang check ayon sa pangalan (`Gate / CI`,
`Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ay
may expression name. Dahil dito, hindi kailanman nakukuha ng skipped job ng isang edit run ang
kinakailangang pangalan, at nananatiling pinakabago sa branch rules, Mergify at omni-queue ang
check ng totoong run na may ganoong pangalan. Ang isang skipped check na may kinakailangang
pangalan ay mababasa bilang pumasa ng branch rules at bilang bumagsak ng Mergify, na nag-dequeue
sa #18961 noong isang pagkakataon (2026-11-04). Hindi hinahayaan ng omni-queue na maungusan ng
isang run na nagtapos bilang `skipped` ang totoong mga run sa head na iyon
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)).
Naka-pin ang kontrata sa `tests/unit/ci-mergify-candidate.test.mjs` at
`tests/unit/merge-queue/workflows.test.mjs`.

### Napanatiling ebidensiya sa acceptance reducer

Binabawasan ng `scripts/quality/validate-release-acceptance.mjs` ang ibinigay na plan at ang
mga manifest nito; hindi nito itinatatag na sinasaklaw ng plan ang buong release pipeline.
Malinaw na itinatakda ng mga report nito ang `releaseAcceptance: false`, kahit na ang plan ay
`VERIFIED`. Gumagamit pa rin ang `release-acceptance.yml` workflow ng mga shadow fixture, hindi
ng mga totoong build, package, boot o promotion receipt.

Kinakailangan ng CLI ang `--evidence-root` upang ma-verify ang napanatiling ebidensiya. Nire-resolve
ang mga file bilang `<evidence-root>/<artifact_id>/<member>` at hina-hash bilang SHA-256.
Pinipigilan ng isang PASS record na walang ebidensiya, nawawala o nabagong file, hindi ligtas na
path o symlink ang verification. Hindi katumbas ng walang laman na matagumpay na log ang mga
nawawalang file. Nanatiling magkakahiwalay ang mga umiiral na SHA/run/attempt check: hindi
maililigtas ng magkatugmang bytes ang isang lipas na receipt. Ang integridad ng file ay hindi
patunay ng pagiging tunay ng execution o ng artifact promotion.

### Imbentaryo ng static scan

Nasa `config/quality/gate-manifest.json` ang versioned npm-alias inventory at ang membership sa
static-scan. Patakbuhin ang `npm run check:gate-manifest` upang ma-validate ang mga pangalan ng
script at eksaktong command laban sa `package.json`; nagdudulot ng failure ang mga pagdaragdag,
pag-aalis at command drift sa local hook at sa mga change-classification job sa CI.
Ang isang alias ay hindi workflow job, matrix instance o test case: hindi dapat ipakita ang mga
bilang na ito bilang magkakapareho o maaaring ipagpalit.

Gamitin ang `npm run quality:scan -- --list` o `npm run quality:scan:fast -- --list` upang
suriin ang mga napiling alias nang hindi isinasagawa ang mga ito. Tinutukoy ng runner ang npm
entrypoint, kaya napapanatili ang runtime nito, kabilang ang Bun kung naka-configure.
Itinatala ng manifest ang mga alias na nasa labas ng mga profile na iyon bilang hiwalay na
ini-invoke, at ipinagbabawal ang mga maintenance command sa read-only scan profile.

Static scan lamang ang sinasaklaw ng mga profile na ito. Hindi nito pinatutunayan ang mga
product test, coverage, packaging, external check o buong release acceptance ng isang candidate.
Ginagamit ng workflow admission ang naka-link na `config/quality/admission-policy.json` at
`scripts/quality/admission-verdict.mjs`. Nananatiling hiwalay ang mga release-observer profile;
suriin nang magkahiwalay ang mga naaangkop na check at receipt ng mga ito. Idinedeklara ang
buong static command ng observer sa `config/quality/release-green-static-profile.json`,
kabilang ang `audit:deps`, mutation-test selection at translation check. Bine-validate ng loader
ang mga npm command laban sa package.json at sa modeled CI/Quality declaration; tinatanggihan
nito ang drift sa halip na isagawa ang mga shell token bilang argument. Hindi makapagtatatag ng
PASS ang kinakailangang scanner SKIP/INCOMPLETE output. Itinatala ng profile ang mga external
exclusion nito at hindi nito pinapalitan ang hosted coverage, test matrix, package o deployment
evidence. Ang prose inventory sa ibaba ay sanggunian lamang, hindi patunay na aktuwal na
tumakbo ang isang gate.

Nasa `scripts/check/` ang mga script (mga policy gate) at nasa `scripts/quality/` naman ang
mga ito (ratchet engine). Ang source of truth ng CI ay `.github/workflows/ci.yml`.

### Mabilis na daan para sa Release PR (`quality.yml`)

`.github/workflows/quality.yml` ay sumusuporta sa CI sa mga PR para sa main/release,
push sa `main`, dispatch, at merge groups. Gumagamit ang mga PR ng mga fast check na
nakabatay sa path. Inalis na ang permanenteng naka-disable na duplicate build; nananatili
sa CI ang mga aktuwal na build/package/boot check. Tumatakbo lamang sa CI ang unit suite at
vitest (`Unit Tests (N/16)` at `Vitest`).

| Gawain                                           | Saklaw                                                                                                                                                         | Nagba-block               |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `Docs Gates (fast-path)`                         | Mga PR sa docs/code; mga reference ng API docs at docs-all                                                                                                     | Oo                        |
| `Fast Quality Gates`                             | Mga PR sa code; mga static check na walang job sa ci.yml na nagpapatakbo, mga ratchet ng bagong code, TS7 ratchet, at mga nakalimutang sibling test (advisory) | Oo                        |
| `Impacted unit tests (TIA shadow)`               | Mga PR sa code; mga unit test na naaapektuhan ng pagbabago, bilang ebidensya para sa #8084 (labas sa `Gate / Quality`)                                         | Hindi                     |
| `Merge integrity (changelog + generated skills)` | Mga PR na hindi draft; pag-sync ng changelog at mga nabuong skill                                                                                              | Oo, kabilang ang mga fork |

#### Ulat sa nakalimutang sibling test

Ang `npm run check:forgotten-sibling-tests` ay tumatakbo bilang advisory step ng `Fast Quality Gates` at muling gumagamit
ng import resolver na nasa likod ng test-impact map.
Para sa bawat binagong production module, nag-uulat ito ng mga deterministikong
`changed module/symbol -> static consumer -> candidate sibling test` chain kapag wala ang candidate
test sa diff ng pull request. Ang Markdown summary at JSON result ay pinananatili bilang
`forgotten-sibling-tests` workflow artifact para sa calibration bago ang anumang rollout na nagba-block.

Ang barrel re-export at dynamic import ay mga diagnostic lamang sa resolution; hindi kailanman
lumilikha ang mga ito ng finding na nagba-block. Nasa
`config/quality/forgotten-sibling-allowlist.json` ang mga nasuring exception. Dapat pangalanan ng bawat entry ang consumer at candidate
test, magbigay ng partikular na rationale, at mag-link sa isang GitHub issue o pull request. Ang mga
maling format na entry ay fail closed. Hindi maaaring sugpuin ng mga exception ang isang
candidate test na dinelete o isang diff na nagdaragdag ng `.skip`/`.todo`;
ang pagpapahina ng assertion at iba pang masking ay pinamamahalaan ng hiwalay at nagba-block na
`check:test-masking` gate.

### Gawain: `lint`

Tumatakbo para sa mga pagbabago sa code sa mga pinapasok na PR sa `main` o `release/**`. Hinaharangan nito ang merge kapag may pagkabigo.

| Script (`npm run ...`)            | Nagbe-validate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Nagba-block                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| `check:node-runtime`              | Ang bersyon ng Node.js ay nasa loob ng sinusuportahang saklaw                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Oo                                       |
| `check:cycles`                    | Mga circular import sa lahat ng `src/` + `open-sse/` (batay sa AST, ni-resolve ang `paths` ng tsconfig). Palaging nag-e-exit sa 1 ang Bare kapag may anumang cycle (fail-closed mula pa noong #15281) at inililista ang mga SCC. Ang `check:cycles:ratchet` (ang pinapatakbo ng CI) ay nagba-block kapag lumampas ang bilang sa ceiling ng `metrics.cycles` sa `quality-baseline.json` — kasalukuyang 14, `direction: down`, kaya maaari lamang itong bumaba (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Oo (ratchet)                             |
| `check:boundary`                  | Coupling mula `open-sse → src`: mga natatanging file-to-file import mula sa engine papunta sa app (`scripts/quality/measure-boundary.mjs`; ang listahan ng edge ay backlog ng remediation para sa v4 core/module-split). Ang Bare ay advisory report (kapareho ng `quality:boundary`). Ang `check:boundary:ratchet` (ang pinapatakbo ng CI, kasama rin sa ratchet loop ng fast-gates ng `quality.yml`) ay nagba-block kapag lumampas ang bilang sa ceiling ng `metrics.boundaryOpenSseToSrc` sa `quality-baseline.json` — sinimulan sa nasukat na 771, `direction: down`; ibinababa lamang ito ng `--update`; relative sa base sa mga PR (`--base-ref`, tingnan sa ibaba)                                                                                                                                                                                                                                                                                                                                                                                                                                          | Oo (ratchet)                             |
| `check:route-validation:t06`      | Mga Zod schema na nasa lahat ng route (patakaran ng Tier 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Oo                                       |
| `check:any-budget:t11`            | Hindi lalampas ang bilang ng `@ts-expect-error // any` sa budget (Tier 11 na catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Oo                                       |
| `check:provider-consistency`      | Ang bawat provider sa `providers.ts` ay may katugmang entry sa `providerRegistry.ts` (at kabaliktaran, ayon sa allowlist)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Oo                                       |
| `check:model-lifecycle`           | Nananatiling magkakapareho ang tatlong routing table na manu-manong pinapanatili ayon sa naka-check-in na lifecycle snapshot (#11503): ang `FITNESS_TABLE` (`taskFitness.ts`) ay hindi nag-iiskor ng retiradong id na maaaring iruta ng `REGISTRY`; ang bawat target ng `BUILT_IN_ALIASES` ay nasa `REGISTRY` at wala sa snapshot ng mga retiradong id; ang bawat retiradong id na nasa `REGISTRY` pa rin ay ipinapasa o nakalista sa `allowedRetiredInCatalog`; at walang source o target ng `DEFAULT_DEGRADATION_MAP` ang lumilitaw bilang retirado sa snapshot na iyon. Hindi nito pinatutunayang kasalukuyang inihahatid ang isang modelo ng aktibong upstream. Offline — ikinukumpara sa `config/quality/model-lifecycle.json`, na manu-manong nire-refresh gamit ang `npm run quality:refresh-model-lifecycle` (network; hindi konektado sa CI). Ang `allowedRetiredInCatalog` ay isang ratchet para sa unti-unting pagbabawas: magdagdag lamang ng entry kapag may tracking issue.                                                                                                                          | Oo                                       |
| `check:fetch-targets`             | Ang bawat `fetch("/api/...")` sa client-side na `src/` ay tumutukoy sa isang aktuwal na `route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Oo                                       |
| `check:deps`                      | Ang lahat ng dependency na maaaring i-install gamit ang `npm install` sa bawat `package.json` sa repo ay nasa `dependency-allowlist.json`; tina-flag ang mga bagong package na walang pin o na-slopsquat                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Oo                                       |
| `audit:deps`                      | npm audit ng lahat ng limang independiyenteng lockfile (root, Electron, mga OpenCode plugin v1/v2 at provider). Hinaharangan ng mga high at critical na advisory ang isang pull request na nagbabago ng `package.json` o `package-lock.json` ng mga root na iyon, pati na rin ang bawat run na hindi PR (binubuksan ng nightly Release-Green ang base-red); nakatatanggap naman ng babala ang iba pang pull request. Maaaring sumaklaw ang mga nirepaso at may expiration na exception sa `config/quality/dependency-audit-exceptions.json` (ibinabahagi sa `check:vuln-ratchet`) sa mga nakalista at hindi-kritikal na advisory ng isang package na para lamang sa development; tingnan ang "Mga exception sa advisory ng dependency" sa ibaba. Ang mga audit na nawawala o nabigo ay INCOMPLETE at humaharang. Pinananatili ang mga hash ng lock ayon sa scope at ang mga report.                                                                                                                                                                                                                                | Oo                                       |
| `check:lockfile`                  | Integridad ng bawat sinusubaybayang `package-lock.json` (root, Electron at ang OpenCode packages) — https registry, integrity hash, walang host overrides                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Oo                                       |
| `check:licenses`                  | SPDX license allowlist para sa mga production dependency                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Oo                                       |
| `check:tracked-artifacts`         | Walang build artifact / committed na `node_modules` symlink (tumatakbo rin sa husky pre-commit; sadyang magaan ang pre-push — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Oo                                       |
| `check:ai-attribution`            | Walang `Co-Authored-By` trailer mula sa AI/bot o footer ng AI generation sa mga PR commit, pamagat, o katawan — Mahigpit na Panuntunan #16 (sa loop ng fast-gates ng `quality.yml` para sa PR→`release/**` — binabasa ang event payload, walang ginagawa kapag hindi PR — at isang hakbang na para lamang sa PR sa lint ng `ci.yml` para sa PR→`main`; gayundin ang husky `commit-msg` hook; pinapayagan ang mga human co-author; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:vitest-exclusions`         | Ang bawat Vitest exclusion ay nagtatala ng tracking issue at lumilitaw sa `config/quality/vitest-exclusions.json` (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Oo                                       |
| `check:file-size`                 | Ang mga source file (`.ts`/`.tsx` sa `src/`, `open-sse/`, `electron/`, `bin/`) ay nananatili sa loob ng `cap` at ang mga test file (`*.test.ts(x)`) ay nasa loob ng `testCap`; ang mga file na naka-freeze sa `file-size-baseline.json` (`frozen` / `testFrozen`) ay hindi dapat lumampas sa naitalang laki ng mga ito                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Oo                                       |
| `check:error-helper`              | Ang mga tugon sa error sa mga executor/handler ay gumagamit ng `buildErrorBody()` / `sanitizeErrorMessage()` (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Oo                                       |
| `check:migration-numbering`       | Mga pangalan ng migration file: naka-freeze ang lumang seryeng `001`–`241` at ang mga bagong file ay `YYYYMMDDHHMMSS_<description>.sql`. Batay sa PR base, tinatanggihan nito ang tinanggal na migration, ang pinalitan ng pangalan nang walang compatibility entry, at ang wala sa tamang pagkakasunod-sunod o na-edit na migration na ang huling schema ay hindi nagko-commute. Tumatakbo rin ito sa husky pre-commit hook kapag may na-stage na file ang commit sa ilalim ng `src/lib/db/migrations/` (mga pangalan, duplicate, at naka-freeze na serye lamang; nananatili sa CI ang paghahambing sa base — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `check:public-creds`              | Walang literal na OAuth `client_id`/`client_secret` o Firebase Web key sa labas ng `publicCreds.ts` (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Oo                                       |
| `check:db-rules`                  | Walang raw SQL sa labas ng mga module sa `src/lib/db/`; walang barrel import mula sa `localDb.ts` (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Oo                                       |
| `check:known-symbols`             | Ang mga provider executor, routing strategy, at translator na nakarehistro sa kanilang mga dispatch table ay tumutugma sa mga file sa disk — walang orphaned o hindi idineklarang symbol                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Oo                                       |
| `check:route-guard-membership`    | Ang bawat route na naglulunsad ng child process ay inuuri ng `isLocalOnlyPath()` (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Oo                                       |
| `check:test-discovery`            | Ang bawat `*.test.ts` / `*.spec.ts` na file sa repo ay kinokolekta ng kahit isang test runner (ratchet: maaari lamang lumiit ang orphan list sa `test-discovery-baseline.json`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Oo                                       |
| `check:test-tla-order`            | Walang `node:test` file sa ilalim ng `tests/unit` na nagrerehistro ng test, tumatama sa top-level `await`, at pagkatapos ay nagrerehistro pa ng iba (#18045; ratchet: maaari lamang lumiit ang `test-tla-order-allowlist.json`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Oo                                       |
| `check:agent-skills-sync`         | Tumutugma ang mga nabuong agent-skills artifact sa source catalog ng mga ito (walang drift). Sinusuri ng release mode ang bawat skill; sinusuri ng isang feature PR (`pr` mode) ang mga skill lamang na ine-edit ng nabuong text ng mga ito — tingnan ang [Mga nabuong file at derived baseline](#generated-files-and-derived-baselines-written-at-release)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | May nakatalang provenance entry ang mga logo/asset ng provider                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `lint:json`                       | Napapa-parse ang mga JSON config file at nakatutugon ang mga ito sa mga lint rule ng repo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `typecheck:core`                  | TypeScript compilation na walang error (mga advisory warning lamang)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Oo                                       |
| `typecheck:noimplicit:core`       | Mahigpit na `noImplicitAny` — nakatuon sa hinaharap; marami pang dati nang call site ang nangangailangan ng mga annotation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | **Advisory** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` na nakatuon sa `src/app/(dashboard)/**` (#7033) — hindi kasama sa curated na allowlist na 27 file ng `typecheck:core` ang anumang dashboard TSX, at hindi rin kailanman nagta-type-check ang `next build` dito (`next.config.mjs` ay nagse-set ng `ignoreBuildErrors: true`), kaya hindi nakikita ng CI ang mga regression ng orphaned identifier doon (#6625/#6909). Inihahambing ang mga diff sa isang nakapirming per-file/per-TS-code count baseline (`config/quality/dashboard-typecheck-baseline.json`, kapareho ng stale-enforcement pattern ng `check:known-symbols`) — tanging mga BAGONG error na lampas sa naka-baseline na bilang ang nagpapabagsak sa gate; ibaba ang ratchet gamit ang `--update` kapag naayos ang dati nang error.                                                                                                                                                                                                                                                                                                                                                            | Oo                                       |
| `check:build-typecheck`           | Production type check ng buong app sa `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), na hindi nasasaklaw ng surface ng 27-file allowlist ng `typecheck:core` at ng dashboard gate. Inihahambing ang mga diff sa `config/quality/build-typecheck-baseline.json`; ang bagong count o pagtaas ng per-(file, code) count ay nagpapabagsak, habang ang mas mababang count ay humihiling sa iyong mag-ratchet. Tumatanggi ang `--update` habang may bagong pair o pair na tumaas sa run maliban kung ipinasa ang `--force-regressions`, at tumatanggi ito sa bagong pinatahimik na file maliban kung ipinasa ang `--force-nocheck`, kaya ang pagpapalawak ng baseline para maging green at ang pagbibigay ng permanenteng silence ay dalawang magkahiwalay at sinadyang aksyon. Tinatanggihan ang walang kasamang `--force`. Sinusuri rin ang build scope para sa `@ts-nocheck` batay sa `config/quality/ts-nocheck-baseline.json`, dahil ang file na gumagamit nito ay hindi nag-uulat ng anumang diagnostic at kung hindi ay magiging hindi nakikita sa lahat ng gate. | Oo                                       |

#### Magkaiba ang sagot ng dalawang typecheck program

Magkaibang program ang kino-compile ng `typecheck:core` at `check:build-typecheck` sa ilalim ng magkaibang
option, at maaaring malinis ang parehong file sa isa ngunit puno ng mga error sa isa pa.

Itinatakda ng `tsconfig.build.json` ang `"strict": false`, kaya naka-off ang `noImplicitAny`. Kino-compile ng core
config ang isang curated na allowlist na 27 file na may mas mahihigpit na option at sinusundan ang import graph ng bawat
entry, kaya nasusuri pa rin doon ang mga file na hindi kailanman lumilitaw sa build program.

Mahalaga ang kahihinatnan kapag hinuhusgahan kung typed ang isang file: **ang zero diagnostics
sa ilalim ng `check:build-typecheck` ay hindi nangangahulugang zero**. Nang alisin ang
`@ts-nocheck` sa 26 na file, 23 sa mga ito ang lumabas na malinis sa build program; labing-anim
sa mga iyon ang nagpakita ng humigit-kumulang 120 implicit-any error sa mahigpit na program. Suriin ang
pareho bago sabihing malinis ang isang file.

### Trabaho: `quality-gate`

Tumatakbo pagkatapos ng `lint` (binabasa nito ang ulat ng ESLint ng lint job), kasabay ng mga unit shard at
`test-coverage`: hindi ito naghihintay sa coverage. Hinaharangan nito ang merge kapag nabigo.

| Script                       | Nagva-validate                                                                                                                                                                                                               | Nagba-block                   |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `quality:collect`            | Naglalabas ng `quality-metrics.json` (mga bilang ng babala/error ng ESLint mula sa ulat ng lint job, saklaw ng OpenAPI at i18n UI; walang ulat ng coverage sa job na ito)                                                    | Oo (nasa upstream ng ratchet) |
| `quality:ratchet`            | Walang regression ang bawat metric sa `quality-baseline.json` maliban sa `coverage.*` (`--allow-missing --except coverage.`; ang mga babala ng ESLint ay ≤ baseline)                                                         | Oo                            |
| `check:duplication`          | Hindi lalampas ang code duplication (jscpd@4) sa baseline sa `quality-baseline.json`                                                                                                                                         | Oo                            |
| `check:complexity`           | Hindi lalampas ang cyclomatic complexity sa antas ng file sa cap (core ESLint na `complexity` + `max-lines-per-function`)                                                                                                    | Oo                            |
| `check:cognitive-complexity` | Ratchet ng cognitive complexity (`eslint-plugin-sonarjs`) — hiwalay na ESLint pass; pinagsasama ng CI ang dalawa bilang iisang hakbang na `check:complexity-ratchets`                                                        | Oo                            |
| `check:dead-code`            | Walang regression kumpara sa baseline ang ratchet ng mga hindi ginagamit na export / file (knip)                                                                                                                             | Oo                            |
| `check:compression-budget`   | Budget ng compression benchmark — hindi dapat bumaba ang mga floor ng natitipid na token para sa bawat engine                                                                                                                | Oo                            |
| `check:type-coverage`        | Walang regression ang ratchet ng porsiyento ng mga na-type (`type-coverage`); sa malaking bahagi ay sinasaklaw nito ang `typecheck:noimplicit:core`                                                                          | Oo                            |
| `check:codeql-ratchet`       | Walang regression ang bilang ng bukas na CodeQL alert (binabasa sa pamamagitan ng `gh api`; maayos na nag-skip kapag walang token) — para sa cadence ng pag-refresh at manual trigger: tingnan ang "CodeQL ratchet" sa ibaba | Oo                            |
| `check:type-scale-ratchet`   | Type scale ng Kit: ang mga size na mas mababa sa 12 px at `font-bold` sa `src/` lamang ay maaari lang bumaba (`typeScaleSubFloorSizes`, `typeScaleFontBold`); kasama rin sa pre-commit hook                                  | Oo                            |

#### Tumatakbo ang coverage ratchet sa `test-coverage`

Hindi hinuhusgahan sa `quality-gate` ang mga metric na `coverage.*` ng `quality-baseline.json`. Ang
job na `test-coverage` ("Coverage") ang mismong humuhusga sa mga ito, kaagad pagkatapos ng hakbang na bumubuo sa pinagsamang
ulat (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- Pinananatili ng `--only <prefix>` ang mga metric na nagsisimula sa prefix, habang
  pinananatili ng `--except <prefix>` ang lahat ng iba pang metric
  (`scripts/quality/lib/metric-filter.mjs`). Sa `--only coverage.`, binabasa ng collector ang coverage summary at wala nang iba pa: walang ESLint walk at walang lint
  artifact, kaya hindi nakadepende ang `test-coverage` sa `lint`.
- Mahigpit ang pagtakbo sa `test-coverage`: wala itong `--allow-missing`, kaya magpapabagsak sa job ang isang `coverage.*` metric ng
  baseline na wala sa ulat. Kapag walang napiling baseline metric ang filter (maling prefix), lalabas ito nang may code 2 sa halip na pumasa na may zero metric.
- Ang bawat metric ng baseline ay hinuhusgahan ng eksaktong isa sa dalawang job;
  binabasa ng `tests/unit/build/quality-ratchet-coverage-split.test.mjs` ang baseline at `ci.yml` at
  nagfa-fail kapag nagsasapawan ang dalawang slice o may naiwan na metric.

Bakit hinati: Dati, naghihintay ang `quality-gate` sa `test-coverage` para lamang basahin ang coverage
summary, kaya napupunta sa pinakahuli ng critical path ng CI ang buong job, at ginagawang skipped
coverage ratchet ng `--allow-missing` ang kawalan ng coverage report. Ngayon, tumatakbo ang mga deterministic ratchet
anuman ang mangyari sa mga unit shard o sa coverage job. Nagpapabagsak ang regression sa coverage sa
job na `test-coverage` (tingnan ang "Coverage"), hindi na sa "Quality Ratchet".

#### Unit coverage: pinagsama-sama sa bawat shard

Pinagsasama ng bawat `test-unit` shard ang sarili nitong raw V8 coverage, at pinagsasama ng `test-coverage` ang 16
resulta sa ulat na siyang nagpapasya. Sa bawat event (pull request, push, omni-queue
candidate, `merge_group`, dispatch):

- pinapatakbo ng bawat shard ang suite na may raw V8 coverage, sini-seal ito (`prepare-v8-coverage.mjs pack`),
  pinagsasama ang sealed artifact sa isang partial aggregate (`prepare-v8-coverage.mjs merge-shard`,
  gamit ang admission, verification at fold na ginagamit ng `prepare`) at ina-upload ito bilang
  `coverage-partial-<attempt>-<shard>`. Taglay ng partial ang sealed raw manifest na pinanggalingan ng pag-fold dito
  (`pack-manifest.json`, byte for byte). Walang iba pang ina-upload ang green shard; ang red shard
  ay nag-a-upload pa rin ng mga raw file nito bilang `failed-unit-coverage-<attempt>-<shard>`;
- Pinipili `test-coverage` ang producer ng bawat shard na may `select-v8-coverage.mjs <receipt> 16 partial` (ang pinakahuling pagtatangka ng shard, matagumpay, kasama ang mga hakbang sa pag-package, pagsasanib at pag-upload nito: ang panuntunang sinusunod ng mga raw artifact, sa ilalim ng sarili nitong patakaran sa pagtanggap `v8-shard-partial-provenance-v1`), dina-download ang 16 na partial na iyon sa pamamagitan ng artifact id, tiklop ang mga ito (`prepare-v8-coverage.mjs combine`) at i-render ang ulat ng c8 na may mga ratchet sa itaas at ang coverage.

Nabibigo ito nang sarado. Pinipigilan ng `combine` ang job bago tumakbo ang c8 kapag may nawawalang partial, kabilang sa ibang
attempt, run o candidate, nabago (ang packed o raw hash nito), isang raw artifact sa ilalim ng pangalan ng
partial, hindi kabilang sa mga pinili ng receipt, na-merge sa ilalim ng ibang checkout root kaysa sa iba,
o nagsasaad ng mga raw input, byte o source ng candidate na iba sa sealed manifest na dala nito. Tumatanggi ang
`prepare` at `merge-shard` sa partial sa ilalim ng pangalan ng isang raw artifact, at dapat magdala ng
instrumented coverage ang bawat inaasahang shard. Declarative ang pagsusuri laban sa sealed manifest:
pinatutunayan nitong nagtutugma ang partial at ang manifest na dala nito, hindi na ang partial ay
nabuo mula sa mga raw file na iyon, kaya pumapasa ang isang partial na pineke at muling sinelyuhan
gamit ang tumutugmang manifest, gaya ng dati ring pumasa ang isang pekeng raw artifact.
Pinagtitibay ng `tests/unit/build/v8-shard-partials.test.mjs` at
`tests/unit/build/v8-partial-selection.test.mjs` ang mga pagtanggi;
pinagtitibay ng `tests/unit/build/ci-coverage-per-shard.test.mjs` ang workflow at pinapatakbo ang mga hakbang nito nang end to end.

Sinukat sa aktuwal na mga run (46251359087 at 46277472990): ang isang partial ay may sukat na 25–29 MB samantalang ang raw
artifact ng shard ay may sukat na 2.6–2.8 GB. Tumatakbo ang isang shard nang 40–70 s na mas matagal:
inaabot ng `merge-shard` ang 55–90 s at ang raw upload na pinapalitan nito ay umabot ng 15–26 s.
Ang pinakamabagal na shard na sinukat na kasama ang merge ay umabot ng 27.8 minuto, humigit-kumulang 7
minuto ang luwag sa `test-unit` limit na 35 (sa bawat event). May dalawang ceiling ang merge
step, kaya nabibigo ang step kapag nag-hang ang merge at napapanatili pa rin ng shard ang mga raw file nito:
tumatakbo ang command sa ilalim ng `timeout --kill-after=30s 300` sa loob ng shell ng job, at nananatiling backstop ng runner agent ang
6-minutong `timeout-minutes` ng step. Hindi umabot sa ceiling ng agent nang mag-hang ang shard 3 ng candidate b156
(job 142010779551, kinansela sa limit ng job makalipas ang 30 minuto). Ang heap nito ay 2048 MB bawat V8 isolate:
nanatili sa loob ng 16 GB ng runner ang main thread at hanggang 4 na verification thread, samantalang
40 GB ang pinahintulutan kapag 8192 MB bawat isa. Nabawi ang oras sa `test-coverage`: hindi na nito dina-download ang mga raw artifact
(126–259 s; 211 MB na partial sa halip na 21.8 GB), hindi na nito kailangang magpaluwag muna ng runner disk (52–147 s;
may 87 GB na malayang espasyo ang isang hosted runner bago tumakbo ang step na iyon), at hindi na nito
pinapatakbo ang raw fold, na nagpaabot sa Merge + report + gate ng 711–764 s; umabot ang `combine` sa 26–29 s.

**Isang pagbabago sa mga numero.** Sumasang-ayon ang per-shard fold sa buong fold ng bawat raw input sa
execution count sa bawat offset ng bawat function (87,079 function ang ikinumpara sa run na iyon,
walang may naiibang count), at ganoon din sa statements, lines at functions, na magkakapareho.
Hindi ito sumasang-ayon sa paraan ng paglalagay ng magkakatabing range sa loob ng isa't isa: pinagdudugtong
ng merge library ang magkakatabing range na may parehong count sa bawat hakbang, kaya nakadepende ang
nesting sa pagkakasunod kung kailan nagtatagpo ang mga sample, at binibilang ng c8 ang isang branch bawat range.
Sa run na iyon, nakabilang ang per-shard fold ng 1,360 pang covered branch at 1,359 pang branch sa kabuuan:
naging 84.86% ang 84.93% (+0.07 point). Isang beses na pagbabago ito sa pamamaraan, hindi ingay:
ang muling pag-aayos ng parehong input ng buong fold ay nagpalipat sa branch count nito nang hanggang 5 lamang
sa 10,838 sa sample na 159 raw file. Hindi gumalaw ang coverage ratchet dahil dito:
ang `coverage.branches` (baseline 65.08, direksiyong pataas) ay nabibigo lamang kapag may pagbaba, at
advisory ang `--require-tighten` habang `false` ang `_policy.requireTighten` (ang velocity phase). Ang baseline ay
muling sinusukat ng release, hindi ng pagbabagong ito.

**Paano napagpasyahan ang paglipat.** Bago ang paglipat, tumatakbo nang shadow ang per-shard merge sa mga pull
request, kasabay ng buong fold, at ikinumpara ng `scripts/ci/compare-v8-coverage-shadow.mjs` ang dalawa
(artifact na `coverage-shadow-compare`, pinanatili nang 14 na araw). Kinailangan din ng `acceptable` nito
na manatili ang mga total ng branch sa loob ng nasukat na ingay dulot ng pagkakasunod (0.05% ng reference),
na nilalampasan ng pagkakaiba sa nesting sa itaas ayon sa pagkakagawa nito, kaya `equivalent` ang pamantayan
ng paglipat: parehong input, script, function at source map, parehong count sa bawat offset, at magkapareho
ang statements, lines at functions. Nanatili ang buong fold
(`prepare`, na patuloy na inihahatid ng `select-v8-coverage.mjs` kapag walang pinangalanang kind) at ang paghahambing
para sa lokal na paggamit: i-fold sa parehong sealed raw artifact sa dalawang paraan at paghambingin.

**Alam na limitasyon.** Walang dalang ebidensiya ng transform ang isang partial, kaya hindi maiprojekta ng
`combine` ang layout ng isang shard para sa source papunta sa isa pa: agad nitong tinatanggihan ang mga
partial na na-merge sa magkakaibang checkout root (`partial-checkout-roots-differ`). Nagche-checkout ang mga
hosted runner sa iisang path, kaya hindi nagkakaiba ang mga shard doon. Ang repository variable na nagpapadala
sa mga test shard ng pull request sa mga self-hosted slot (naka-off mula 2026-10-28) ay nagpapatakbo sa mga ito sa magkakaibang path:
kapag binuksan, nabibigo ang Coverage job ng bawat gayong pull request dahil sa pagtangging iyon hanggang sa
magdala ng ebidensiyang iyon ang mga partial (`docs/ops/RUNNER_BOX.md`).

May isang kilalang kasong nagbabago sa execution count: isang sample sa antas ng function (walang detalye ng
block) na may dalang count. Iniuulat ng V8 ang mga function na walang detalye ng block kapag hindi kailanman
tumakbo ang mga ito, at walang lumitaw na may count sa 171 libong aktuwal na function sample; pananatilihin ng
incremental merge ang count ng unang dalawang gayong sample, kaya nakadepende ang resulta sa kung aling mga
sample ang unang magtatagpo.

### Job: `quality-extended`

Mixed job ito, na walang `continue-on-error` sa antas ng job: nabibigo ang job ng isang step na nagpapasa ng
`--ratchet` kapag may nasukat na regression kumpara sa `quality-baseline.json`. Tanging ang `check:circular-deps` at
ang scanner install step ang advisory (`continue-on-error: true` sa antas ng step). Nag-i-install ang mga
external scanner sa pamamagitan ng `gh release download`; awtomatikong nilalaktawan ng `check:secrets` ang sarili
(exit 0) kapag wala ang gitleaks, samantalang nabibigo nang sarado ang `check:vuln-ratchet`, `check:workflows` at
`check:openapi-breaking` kapag nawawala ang kanilang sukat.

| Script                   | Sinusuri                                                                                                                                                                                                                                          | Pagharang                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `check:circular-deps`    | Walang circular dependencies (dpdm)                                                                                                                                                                                                               | **Paalala lamang**                                                |
| `check:bundle-size`      | Hindi lalampas ang laki ng bundle sa limitasyon; mabibigo rin kapag hindi nasusukat ang laki                                                                                                                                                      | **Nagba-block gamit ang --ratchet**                               |
| `check:secrets`          | Pag-scan ng mga lihim (gitleaks) — nilalaktawan kung wala ang binary                                                                                                                                                                              | **Nagba-block gamit ang --ratchet**                               |
| `check:vuln-ratchet`     | Hindi lumalala ang mga kahinaan sa dependency (osv-scanner) — mabibigo bilang INCOMPLETE (exit 2) ang `--ratchet` kung hindi nasukat                                                                                                              | **Nagba-block gamit ang --ratchet**                               |
| `check:workflows`        | Lint ng workflow (actionlint + zizmor); ang nawawala o sirang scanner, mga invalid na report, o nawawalang ratchet baseline ay mabibigo bilang INCOMPLETE. Ang mga wastong finding ay sumusunod sa napiling patakaran na strict/advisory/ratchet  | Kinakailangan ang execution; nagba-block ang zizmor ratchet sa CI |
| `check:openapi-breaking` | Pampublikong kontrata ng API laban sa mga naka-pin na event commit (merge-base ng PR, bago ang push, base ng merge-group; sa scheduled/manual checkout, unang parent); mabibigo ang kinakailangang pagsukat kapag hindi ito maisagawa nang ligtas | **Nagba-block gamit ang --ratchet**                               |

### Job: `docs-sync-strict`

Tumatakbo para sa mga pagbabago sa docs o code sa mga admission na PR patungo sa `main` o `release/**`. Hinaharangan nito ang merge kapag nabigo.
Tumatakbo rin ang job na `docs-gates` sa `quality.yml` ng `check:docs-all` para sa mga pagbabagong iyon.

| Script                         | Pinapatunayan                                                                                                                                                                           | Hinaharang                              |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `check:docs-all`               | Meta-gate na nagpapatakbo ng 6 na sub-gate sa ibaba nang sunud-sunod                                                                                                                    | Oo                                      |
| ↳ `check:docs-sync`            | CHANGELOG at OpenAPI version consistency, mahigpit na `llm.txt` mirror kapag na-edit ng PR ang root, at full mirror checks in release mode                                              | Oo                                      |
| ↳ `check:docs-counts`          | Nagbibilang sa prosa (bilang ng provider, bilang ng migration, atbp.). Dalawang mode: `pr` sa feature PRs, `release` sa ibang lugar — tingnan ang "Derived values" sa ibaba             | Oo                                      |
| ↳ `check:env-doc-sync`         | Ang bawat env var sa `.env.example` ay nakadokumento sa isang docs table, at vice versa                                                                                                 | Oo                                      |
| ↳ `check:deprecated-versions`  | Mga bersyon ng flag na tahasang iniuugnay sa OmniRoute (3.6.x at mas nauna). Hindi pinapansin ang mga petsa.                                                                            | Sa `--strict` lang                      |
| ↳ `check:doc-links`            | Ang mga panloob na link ng markdown sa mga doc ay nalutas sa mga totoong file (`[text]`/`(path)` form)                                                                                  | Oo                                      |
| ↳ `check:fabricated-docs`      | Ang mga ruta, env vars, CLI command, hook name, at file path na binanggit sa mga doc ay umiiral sa codebase. Matigas na gate sa pamamagitan ng `--strict`; soft-fail na walang bandila. | Oo (sa pamamagitan ng `--strict` sa CI) |
| `check:cli-i18n`               | CLI `t()` key ay umiiral sa `bin/cli/locales/en.json` (parehong mga mode); pt-BR / zh-CN / zh-TW parity na may `en.json` sa release mode lang                                           | Oo                                      |
| `check:openapi-coverage`       | Sinasaklaw ng OpenAPI spec ang hindi bababa sa isang ratcheted floor ng mga totoong ruta                                                                                                | Oo                                      |
| `check:openapi-security-tiers` | Ang mga anotasyon ng tier ng seguridad sa `openapi.yaml` ay pare-pareho sa mga klasipikasyon `routeGuard.ts`                                                                            | **Pag-block (isang direksyon)**         |
| `check:openapi-routes`         | Ang bawat landas sa `openapi.yaml` ay lumulutas sa isang tunay na `route.ts` (anti-hallucination)                                                                                       | Oo                                      |
| `check:docs-symbols`           | Ang bawat reference `/api/...` sa `docs/**/*.md` ay nagre-resolve sa isang real `route.ts` (anti-hallucination)                                                                         | Oo                                      |
| `i18n translation drift`       | `docs/i18n/**` mirrors vs `.i18n-state.json` — advisory sa PRs (mga salamin ay nire-refresh ng translation wave), mahigpit sa push at gabi-gabi                                         | **Advisory** sa PRs                     |

#### Mga derived file ang mga translation mirror (PR mode kumpara sa release mode)

Isinusulat muli ng translation wave (`docs/i18n-*` / `chore/i18n-*`, kabilang ang naka-schedule na
`i18n-mirror-refresh.yml`) at ng release refresh ang mga isinaling mirror at `.i18n-state.json`.
Ang mga feature PR na nagbabago sa root na `llm.txt` ay kino-commit din ang mga mekanikal na kopya nito. Nireresolba ng mga mirror gate ang mode nito sa pamamagitan ng `scripts/check/lib/gateMode.mjs` sa ganitong pagkakasunod-sunod: `--mode=pr|release`,
`OMNIROUTE_GATE_MODE`, at pagkatapos ay ang event ng Actions. Ang mga lokal na run ay
naka-default sa `release`.

- Pinapatakbo ng `check:docs-sync` ang bawat check sa release mode. Sa PR mode, sinusuri nito ang mga bersyon ng package.json/OpenAPI, mga heading ng root CHANGELOG, at mga pinalitang docs. Ang head branch na idineklarang translation writer sa `config/quality/derived-paths/*.json` ay nagpapatakbo ng parehong mirror check nang mahigpit. Ang PR na nag-e-edit ng `llm.txt` o ng mga kopya nito ay nagpapatakbo ng mahigpit na `llm.txt` check, at ang PR na nag-e-edit ng mga isinaling CHANGELOG mirror ay nagpapatakbo ng mahigpit na CHANGELOG check. Parehong ginagamit ng mga docs job ang unang parent ng Actions PR merge commit bilang diff base. Kapag binago ng isang PR ang root na `llm.txt`, patakbuhin ang
  `node scripts/i18n/sync-llm-mirrors.mjs` at i-commit ang output nito kasama ng root change. Para sa iba pang
  PR, pinahihintulutan ng consistency check ang minanang drift ng `llm.txt` kapag umiiral ang bawat mirror,
  nananatili ang `---` separator nito, at dala nito ang alinman sa root body o ang body na pinaghahatian ng karamihan sa mga mirror.
- Pinahihintulutan ng `check:pr-derived-paths` ang mga mekanikal na kopyang ito kasabay ng root na `llm.txt` change kapag tumutugma ang mga naka-commit na kopya sa output ng copier mula sa mga bersyon ng base, kabilang ang mga locale header ng mga ito. Sinusunod ng iba pang translation ang umiiral na derived-family rules.
- Pinapatakbo ng pre-commit hook ang `check-docs-sync.mjs --mode=pr` dahil ang karaniwang lokal na run ay naka-default sa
  release mode, kung saan maaaring harangan ng isang stale mirror na minana mula sa base ang bawat kasunod na commit
  hanggang sa tumakbo ang translation wave. Nalalapat din ang parehong panuntunan sa anumang mode-aware gate na pinapatakbo ng Husky hook, kung saan ipinapasa ng hook ang `--mode=pr` at ibinibigay ng mga release-mode run ang mahigpit na hatol.
- Ang mga mirror-content unit test (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — tinitiyak ng release mode ang bawat locale. Tinitiyak naman ng PR mode ang mga mirror lamang na
  kasalukuyang tugma sa English source ayon sa `.i18n-state.json` (whole-file hash, o ang naitalang section hash ng seksyong sinusuri ng test) at nilalaktawan ang mga stale na mirror na may dahilan. Pinapatakbo ang mga `target_hash` provenance check para sa bawat locale sa parehong mode. Bawat `## `
  section ang saklaw ng freshness; hina-hash ng unit na `run-translation.mjs`; nangangahulugan ang mahabang seksyon (halos kalahati nito ang gate inventory ng file na ito) na ang anumang pag-edit dito ay nag-iiwan sa mga mirror na stale, at nilalaktawan ang mga assertion ng mga ito sa PR mode hanggang sa susunod na wave. Kapag wala na sa English source ang isang anchor, bumabalik ito sa whole-file comparison.
- Ang `i18n translation drift` ay advisory sa mga PR, mahigpit sa push, nightly at release cut, upang hindi maisama ang stale na mirror sa isang release.

Ang `scripts/i18n/sync-llm-mirrors.mjs` (ini-export din bilang `syncLlmMirrors()`, na may `--dry-run`)
ay muling nagsusulat ng mga `llm.txt` mirror sa PR na nagbabago sa source ng mga ito. Pinapatakbo rin ito ng release refresh, translation wave at ng naka-schedule na `i18n-mirror-refresh.yml`. Tinutukoy ng naka-schedule na refresh ang minanang drift gamit ang dry run at sini-sync ang mga kopya bago ang `check:docs-all`.

Ang labindalawang README SVG sa ilalim ng `docs/diagrams/` ay binubuo (`scripts/docs/gen-readme-<name>.mjs`;
muling binubuo ng `npm run docs:readme-diagrams` ang lahat ng ito). May byte-compare unit test ang bawat isa
(`tests/unit/docs/readme-*-svg.test.ts`, job na `test-unit`) na nabibigo kapag stale ang naka-commit na file sa release mode; sa isang PR, hinuhusgahan ng `check:generated-artifacts` ang SVG na ine-edit ng PR at iniiwan ang drift ng base sa release refresh (tingnan ang [Mga nabuong file at derived baseline na isinusulat sa release](#generated-files-and-derived-baselines-written-at-release)) — at binabasa ng `check:docs-counts` ang mga canonical number mula sa kanilang `<text>` nodes — kaya pinananatili ng outlining step ang bawat naka-outline na string sa file bilang hindi nakikitang `<text>`. Binabasa ng SVG canonical-numbers check ang mga file na nakalista sa
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`): `docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, pati ang `public/images/tier-flow-dark.svg` at `tier-flow-light.svg`; binabasa rin ng
mga claim na free-forever, catalog-entry, recurring-pool at scoring-factors ang
`promise-pillars.svg`, `free-tier-budget.svg` at `strategies-grid.svg`. Ang mga bilang na iginuguhit ng mga
generator na ito (kabuuang provider, MCP tools, routing strategies, free-forever providers, …) ay
nagmumula sa facts snapshot na `docs/reference/derived-facts.json` sa pamamagitan ng `scripts/docs/readmeFacts.mjs`,
hindi sa mga literal, kaya ang muling pagbuo ng diagram sa anumang branch ay muling lumilikha ng naka-commit na file.
Iginuguhit ng `free-tier-budget.svg` ang mga row nito mula sa parehong snapshot (`code.freeTierBudget`, ang
catalog summary na itinatala ng facts probe), kaya ang pagbabago sa `FREE_MODEL_BUDGETS` ay umaabot sa card sa susunod na refresh sa halip na magpula ang CI.

### Mga derived value: ang mga gate mode na `pr` at `release`

Hindi kailanman nagsusulat ang isang feature PR ng halagang nakadepende sa estado ng base: mga bilang ng provider, migration,
MCP-tool at strategy, mga numero ng README SVG, at facts snapshot. Isang hakbang ang muling nagkakalkula sa lahat ng ito,
`npm run release:refresh-derived`, na pinapatakbo ng release at ng nightly
derived-refresh PR. Kaya **sa pagitan ng mga release, sadyang nahuhuli ang base sa live code**, at magiging pula ang isang
gate o test na nagko-compare ng tree sa live code sa bawat PR matapos magdagdag ng provider ang isang kapatid na branch. Ang mga gate na humahatol sa derived value ay tumatakbo sa isa sa dalawang mode,
na nireresolba ng `scripts/check/lib/gateMode.mjs` (nauuna ang unang tumugma):

1. `--mode=pr|release` sa command line;
2. ang environment variable na `OMNIROUTE_GATE_MODE` (`pr` o `release`);
3. awtomatiko, mula sa event ng GitHub Actions: isang `pull_request` na ang head ay hindi `release/v*`,
   isang `merge_group`, o isang push sa `omni-queue/**` → `pr`; lahat ng iba pa (push, schedule,
   dispatch, ang release PR na `release/v* → main`, anumang lokal na run) → `release`.

Ano ang pinapabagsak ng `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) sa bawat mode:

| Mode      | Pinapabagsak                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Kailangan ang mga aktuwal na datos |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `release` | Bawat check, na may mahigpit na pagkakapantay laban sa mga datos na nakolekta mula sa tree (ang gawi na palaging mayroon ang gate): ang lumang bilang, bersyon, minimum na coverage o numero ng SVG ay isang MAHIGPIT na drift                                                                                                                                                                                                                                                               | Oo                                 |
| `pr`      | Tanging ang ginawa ng pagbabago, inihambing sa base ng PR gamit ang parehong claim extractor: (1) isang pinamamahalaang value na wala sa base para sa check at file na iyon ("Nag-edit ang PR ng isang pinamamahalaang numero — ibalik ang linya sa teksto ng base"); (2) isang kinakailangang claim na nasa base ngunit nawala sa head. Tumatakbo gaya ng release mode ang mga content invariant na hindi nangangailangan ng datos; nakalista at nilalaktawan ang mga check na release-only | Hindi                              |

Walang derived count ang mga file ng tagubilin para sa agent: ang `AGENTS.md`, `llm.txt` (at ang
mga kopya nito sa `docs/i18n/*/llm.txt`), ang fork ng bs na `AGENTS.md`,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md` at bawat `skills/*/SKILL.md` ay tumutukoy sa source (halimbawa,
`ROUTING_STRATEGY_VALUES` sa `src/shared/constants/routingStrategies.ts`) at sa
`npm run facts` sa halip. Ang invariant na "Walang derived counts (agent-instruction file …)" ay
magpapabagsak sa isang bilang doon (mga provider, migration, MCP tool at scope,
routing strategy, scoring factor, mode pack) sa parehong mode, kaya hindi na kailangang muling
sumulat ang release refresh sa isang instruction file.

Sa `pr` mode, maaaring mag-edit ng mga pinamamahalaang value ang mga writer branch:
`chore/derived-*` (ang nightly refresh PR), `release/v*`, at ang mga translation wave na
`docs/i18n-*` at `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`). Ang mga queue batch
(`merge_group`, Mergify draft, `omni-queue/**`) ay hindi na muling sinusuri: pinagsasama-sama
lamang ng mga ito ang mga PR na nasuri na ng gate nang paisa-isa.

Mga exit code: `0` malinis · `1` MAHIGPIT na drift (o soft drift kapag may `--strict`) o paglabag sa
pinamamahalaang value · `2` imprastraktura — hindi makolekta ang mga code fact (nabigo o nag-timeout
ang tsx probe; ang timeout ay `OMNIROUTE_FACTS_TIMEOUT_MS`, default na 600000 ms) o, sa CI, hindi
malutas ang base ng diff ng PR. Ang exit 2 ay hindi kailanman divergence ng dokumentasyon: muling
patakbuhin ang job o ayusin ang environment.

Kung saan tumatakbo ang bawat mode:

| Saan                                                                                                           | Mode                                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Feature PR — `ci.yml` job `docs-sync-strict`, hakbang na "Docs accuracy" sa `quality.yml`                      | `pr` (awtomatiko); ipinapasa ng job ang base bilang `BASE_SHA` at nagche-check out gamit ang `fetch-depth: 2`                                                                                                                                         |
| `merge_group`, mga kandidato ng `omni-queue/**`, buong listahan ng gate ng merge train                         | `pr`                                                                                                                                                                                                                                                  |
| Release PR (`release/v* → main`), mga push, naka-iskedyul at manu-manong run                                   | `release`                                                                                                                                                                                                                                             |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                                   | Ang HARD items ay tumatakbo gamit ang `OMNIROUTE_GATE_MODE=pr` ("nasira ba ng base?"); ang DRIFT item na `derived-refresh` ay nagpapatakbo ng `npm run release:refresh-derived -- --check` (mahigpit na view, hindi kailanman nagbubukas ng base-red) |
| Release (`/generate-release` phases 0a at 1; hiwalay na pagbabagong inaprubahan ng owner ang skill wiring)     | Isinusulat ng `npm run release:refresh-derived` ang mga derived file; pagkatapos ay tumatakbo sa `release` mode ang sariling mga check ng release PR                                                                                                  |
| `nightly-derived-refresh.yml` (araw-araw, pinakamataas na `release/vX.Y.Z`, nilalaktawan kapag release-freeze) | `npm run release:refresh-derived -- --profile=nightly`; kapag may diff, pinananatili nitong bukas ang ISANG PR mula sa `chore/derived-refresh`; hindi kailanman mina-merge                                                                            |

Ang mga command sa likod nito:

- Ini-print ng `npm run facts` ang bawat derived number bilang JSON (`scripts/release/facts.mjs`).
  Nagpi-print ang `--key=code.mcpTools` ng isang value, at binabasa ng `--snapshot` ang committed snapshot sa halip na ang live tree. Exit 2 kapag hindi makolekta ang facts.
- Muling kinakalkula ng `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ang mga derived file sa isang pasada, sa ganitong pagkakasunod-sunod (mga step id para sa `--only=`): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (ang snapshot), `docker-pulls`, `numbers`
  (ang rewrite plan ng counts gate na inilapat sa docs, pagkatapos ay ipinasa sa mga mirror ng
  `docs/i18n/`), `readme-diagrams`, `skills` (generated na `SKILL.md`), `e2e-timings` (nilalaktawan hanggang sa maipadala ng tree ang `syncE2eTimings`), `ui-keys` (inaalis ang mga key na tinanggal sa `en.json` at, gamit ang
  `--rewritten-since=<ref>` — default na `origin/main` — muling ipinapila ang mga English value na muling isinulat mula noong huling release; isinasalin ang mga value sa parehong run gamit ang backend na naka-configure sa environment o sa `.env` (`OMNIROUTE_TRANSLATION_*`, ang mga key na iyon lamang ang binabasa) o gamit ang Google engine. Kung walang backend, hindi ito kailanman nagsusulat ng mga marker na `__MISSING__`: mabibigo ang release profile, nilalaktawan ng nightly ang mga key, at sadyang isinusulat ng `--allow-untranslated` ang mga ito), `llm-mirrors` at `verify-generated` (pagkatapos ng pagsusulat, kailangang pumasa sa release mode ang `check:generated-artifacts`
  at `check:agent-skills-sync`; nilalaktawan sa `--check` at kapag inalis ito ng `--only`;
  ang failure ay exit 2). Ang `changelog` step ay opt-in (`--with-changelog`, release profile lamang). Hindi kailanman hinahawakan ng `--profile=nightly`
  ang isang version claim. Gamit ang `-- --check`, walang isinusulat ang command at nag-e-exit ito sa 1 kapag may file na magbabago o may managed value na nangangailangan ng manu-manong pag-edit (parehong inililista); exit 2 kapag may infrastructure failure. Ini-print ng `--json` ang resulta bilang JSON. Pinagsasama ng `docker-pulls` step ang bilang ng pulls ng
  `diegosouzapw/omniroute` at `cheaperinference/omniroute` sa Docker Hub at isinusulat ang naka-format na badge sa `docs/badges/docker-pulls.json`. Nilalaktawan ang step sa `--check`, at nagpapatuloy ang refresh nang hindi binabago ang umiiral na badge file kung mabigo ang isang Docker Hub request.
- Ang `docs/reference/derived-facts.json` ay snapshot ng facts na ginamit ng huling refresh. Ang refresh lamang ang sumusulat dito. Binabasa ito ng mga README SVG generator, at ikinukumpara ng mga unit test sa oras ng PR ang committed docs at mga generated file dito — hindi kailanman sa live code. Ang nag-iisang live comparison ng suite ay "the release refresh closes the cycle" sa
  `tests/unit/check-docs-counts-sync.test.ts`: gamit ang live facts, ang rewrite plan ng refresh na inilapat sa memory ay walang iniuulat na STRICT drift, at walang binabago ang muling pagpaplano.

Para muling patakbuhin nang lokal (ang lokal na run ay default na `release`):

```bash
npm run check:docs-counts                                       # release: mahigpit, live na facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # kung ano ang sinusuri sa isang feature PR
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # kung ano ang isusulat muli ng release
```

Kung walang maresolbang base (walang `BASE_SHA`/`BASE_REF`, walang lokal na `origin/release/v<version>`) ang lokal na
`pr` run ay nagpi-print ng babala at nilalaktawan ang diff sa halip na mabigo.

### Job: `i18n-ui-coverage`

| Script                            | Nagva-validate                                                                                                                                                                                                | Nagba-block              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `check-ui-keys-coverage` (inline) | Ang saklaw ng mga UI i18n key ay ≥ 65%                                                                                                                                                                        | Oo (parehong mode)       |
| `check:ui-icu`                    | Ang bawat mensahe ng bawat UI catalog ay nagko-compile gamit ang `IntlMessageFormat`                                                                                                                          | Oo (parehong mode)       |
| `check-ui-value-drift` (inline)   | Walang naiiwang lipas na translation kapag muling isinulat ang English na **value**                                                                                                                           | Oo (release mode lamang) |
| `check-new-key-coverage` (inline) | Ang **bagong** English key ay may translation sa bawat locale — tinatanggihan ang marker na `__MISSING__:`                                                                                                    | Oo (release mode lamang) |
| `check-key-completeness` (inline) | Taglay ng bawat UI catalog (at, kapag may `--catalog=cli`, bawat CLI catalog) ang eksaktong key set ng `en.json`; sa `pr` mode, sinusuri ang bawat catalog na binago ng PR laban sa sarili nito sa merge base | Oo (parehong mode)       |
| `check-translation-ratio`         | Ang real-translation ratio bawat locale (identical-to-English / placeholder / missing na nasa labas ng allowlist) ay hindi dapat lumampas sa `config/quality/i18n-translation-baseline.json` + slack          | Oo (release mode lamang) |

Kailangan ang `fetch-depth: 0` — kino-compute ng value-drift gate ang diff ng `en.json` laban sa merge base.

**Dalawang mode (mula 2026-11-13).** Nagdaragdag o muling nagsusulat ang isang feature PR ng mga key sa `en.json` (at
`bin/cli/locales/en.json`) at hindi humahawak sa iba pang locale; tinatanggihan ng `check:pr-derived-paths` (job
`pr-test-policy`, family `config/quality/derived-paths/translation.json`) ang feature PR na gumagawa nito. Kinukumpleto ang ibang
locale isang beses bawat release ng `release:refresh-derived`, na tumatawag sa `syncUiKeys()` sa
`scripts/i18n/sync-ui-keys.mjs` (nagdaragdag ng mga nawawalang key, nag-aalis ng mga tinanggal, minamarkahan ang
mga translation ng muling isinulat na English gamit ang `rewrittenSinceRef`, at nagsasalin), o sa pamamagitan ng translation wave.
Binabasa ng mga gate ang mode mula sa `scripts/check/lib/gateMode.mjs`: sa `pr` mode (mga feature PR,
`merge_group`, `omni-queue/**`) nagpi-print ang mga gate na nasa release mode sa itaas ng `SKIP reason=pr-mode` at lumalabas
nang may 0; sa `release` mode (ang release PR, mga push sa `main`, `workflow_dispatch`, at mga local run) mahigpit ang mga ito
tulad ng dati, at sa release PR ang mga diff-aware gate ay gumagamit ng `BASE_REF=origin/main`, kaya sinusuri ng mga ito
ang bawat key na idinagdag o muling isinulat ng cycle. I-preview nang lokal ang hatol para sa feature PR gamit ang
`--mode=pr`.

Ang PR na nagbabago pa rin ng mga locale catalog sa `pr` mode (isang translation wave, ang release refresh, isang
translation-only fix) ay hindi nilalaktawan: sinusuri ng `check-key-completeness` ang bawat catalog na binago nito
laban sa parehong catalog sa merge base (`scripts/i18n/lib/touched-catalogs.mjs`) at nabibigo kapag may key na
nawala sa catalog, key na wala sa `en.json`, totoong translation na naging marker na `__MISSING__:` o naging English text,
o value na hindi na nag-i-interpolate ng mga placeholder/tag ng English string na hindi ginalaw ng PR.
Dapat taglay ng catalog na bago sa PR ang buong key set ng `en.json`. Sinasaklaw nito, para sa mga catalog na
ginalaw ng isang PR, ang makikita ng ratio at CLI-parity gate.

Sinusunod ng mga locale-parity unit test (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) ang parehong mga mode sa pamamagitan ng `tests/_helpers/localeParityMode.ts`: sa
`pr` mode, nilalaktawan ng mga ito ang mga assertion para sa key-parity at ipinauubaya sa release refresh ang
placeholder parity ng mga key na nagbago ang English mula sa merge base (bawat key kapag hindi ito mabasa ng
shallow checkout ng unit-test job). Ang helper na iyon lamang ang pinapahintulutang conditional skip batay sa mode:
binibilang ng `check:test-masking` ang `.skip(` at `{ skip: true }` ngunit hindi ang computed na
`{ skip: "<reason>" }` na ibinabalik nito, kaya itinatakda ng `tests/unit/locale-parity-mode.test.ts` ang listahan ng
mga test na pinapayagang gumamit nito — ang pagdaragdag ng isa ay isang edit sa listahang sinusuri.

#### `check-ui-value-drift` — gate para sa lipas na translation

Nahuhuli nito ang i18n regression na hindi kayang makita nang estruktural ng ibang gate: muling isinulat ang isang English value
at naiwan ang mga translation na hinango mula sa _nakaraang_ English, kaya patuloy na nakakabasa ang mga user na hindi
English ng kopyang mukhang tiyak ngunit mali na ngayon.

Talagang na-release ito. Muling isinulat ang `oauthModal.googleOAuthWarning` nang dumating ang Antigravity
login helper (#5203); **39 sa 43 locale** ang nagpanatili ng tekstong nagsasabing "copy the full URL and paste it below"
sa mga operator — isang flow na hindi makukumpleto para sa provider na iyon. Hindi ito napansin hanggang #8463 dahil:

- Ang `sync-ui-keys` ay nagba-backfill lamang ng mga key na **wala**, hindi ng mga key na **luma**;
- Binibilang ng `check-ui-keys-coverage` ang _presensya_ ng key, kaya itinuturing na covered ang isang lipas na translation;
- Sinusubaybayan ng `check-translation-drift` ang mga documentation mirror na `docs/i18n/<locale>/**.md` —
  hindi nito binabasa ang `src/i18n/messages/*.json`. Tumatakbo ito sa job na `docs-sync-strict`: advisory sa mga PR,
  mahigpit sa push at nightly; nire-refresh ng translation wave ang mga mirror, hindi ang feature PR.

**May kamalayan sa diff, hindi nakabatay sa baseline.** Inihahambing nito ang `en.json` sa merge base laban sa
working tree; para sa bawat key na nagbago ang English value, lipas na ang anumang locale na
may hindi pa nabagong salin. Sinasadya nitong **i-freeze ang dati nang utang** — hindi matutukoy ng
diff kung aling lumang English ang pinagmulan ng matagal nang salin, kaya hinahatulan lamang ng gate
ang mga bahaging ginalaw ng kasalukuyang pagbabago. Ang alternatibo (isang per-key hash baseline)
ay mangangailangan ng ~600 KB na nabuong file, 3× na mas malaki kaysa sa pinakamalaking kasalukuyang
baseline, at magdudulot ng pagbabago sa bawat i18n PR.

Dalawang paraan para matugunan ito:

1. i-update ang mga apektadong salin, o
2. itakda ang mga ito sa `__MISSING__:<new english>` — ihahatid ng runtime ang itinamang English
   (`src/i18n/request.ts::deepMergeFallback`, #7258) at ilalagay ang key sa pila para sa pagsasalin.

Kung nagbago ang **kahulugan** ng string, mas mainam na **palitan ang pangalan ng key**: hindi maaaring
magmana ang isang bagong key ng lipas na salin. Iyan ang pattern na ginamit ng #8463.

```bash
npm run i18n:check-value-drift          # mahigpit (ito ang pinapatakbo ng CI)
npm run i18n:check-value-drift:warn     # mag-ulat lamang
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

Lumalabas na 0 na may `SKIP reason=base-unresolved` kapag hindi mabasa ang base catalog (shallow
clone na walang base ref), na tumutulad sa `check-openapi-breaking`. Release mode lamang: muling
sinusulat ng feature PR ang English at hihinto roon; minamarkahan ng release refresh ang mga saling
iniwan nito (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, parehong
`findStaleTranslations`).

### Job: `i18n`

Buong validation matrix ng i18n (isang job bawat locale). Buong job ay advisory.

| Script                          | Vina-validate                                   | Nagba-block                                           |
| ------------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| `validate_translation.py quick` | Pagiging kumpleto ng pagsasalin sa bawat locale | **Advisory** (`continue-on-error: true` sa buong job) |

### Job: `pr-test-policy`

Tumatakbo lamang sa mga pull request.

| Script                 | Vina-validate                                                                                                                                                             | Nagba-block |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| `check:pr-test-policy` | Ang mga PR na nagbabago ng production code sa `src/`, `open-sse/`, `electron/`, o `bin/` ay dapat may kasamang mga test o nag-a-update ng mga ito (Hard Rule #8)          | Oo          |
| `check:test-masking`   | Hindi binabawasan ng mga binagong test file ang net assert count o nagdaragdag ng mga tautolohiyang `assert.ok(true)`                                                     | Oo          |
| `check:pr-evidence`    | Nagbabanggit ang PR body ng test/VPS na ebidensya para sa pagbabago (isinasagawa ang Hard Rule #18 sa pamamagitan ng pag-grep sa PR prose — marupok, tingnan ang Backlog) | Oo          |

### Job: `test-vitest`

Tumatakbo pagkatapos ng `build`. Hinaharangan ang merge kapag nabigo.

| Suite            | Vina-validate                                            | Nagba-block                                                                                                                           |
| ---------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | Oo                                                                                                                                    |
| `test:vitest:ui` | Mga test ng UI component — vitest runner                 | **Nagba-block** — tahasang hindi isinama ang mga dati nang failure sa `vitest.config.ts`; magpapabagsak sa job ang mga bagong failure |

### Job: `test-doc-pinned`

Tumatakbo sa isang pull request na walang code na nagbabago ng mga dokumento o message catalog
(`code != 'true'` at `docs == 'true'` o `i18n == 'true'`). Hinaharangan ang merge kapag nabigo
(admission condition na `pr-without-code`, na tumutulad sa `if` ng job).

Nilalaktawan ng ganitong PR ang mga unit, Vitest at integration job, ngunit may ilang test na
bumabasa ng dokumento o catalog bilang file (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). Hanggang 2026-11-28, tumatakbo lamang ang mga ito sa omni-queue batch, kung saan
ang isang docs PR na nakasira ng isa sa mga ito ay nagpapapula sa buong batch.

| Script                                        | Ginagawa                                                                                                                                                                   |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | Inililista ang mga sinusubaybayang test file na tumutukoy sa binagong dokumento o catalog, o sa direktoryong naglalaman nito                                               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | Pinapatakbo ang listahang iyon gamit ang mga command ng `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` at `test:vitest:ui`, na binabasa mula sa `package.json` |

Binabasa ang mga binagong file mula sa merge commit ng pull request, gamit ang unang parent laban
sa merge (`git diff --name-only --no-renames HEAD^1 HEAD`): ang binabago ng PR sa ibabaw ng base
tip, kasama ang parehong path ng isang rename. Walang event SHA na pinapangalanan ang job at wala itong
fina-fetch, at nabibigo ito kung ang checkout ay hindi two-parent merge.

Tinutukoy ng isang test ang isang file sa pamamagitan ng literal na path, sa pamamagitan ng import
(relative, o sa mga alias na `@/` at `@omniroute/open-sse/`), o sa pamamagitan ng template na may
interpolation, kung saan binibilang ang static na direktoryo nito (`docs/i18n/${locale}/...` ay
tumutukoy sa `docs/i18n`). Sinusundan ang isang antas ng mga helper: ang isang non-test module sa ilalim
ng `tests/` o `scripts/` na tumutukoy sa binagong file ay nagpi-pin sa bawat test na nag-i-import dito
o tumutukoy sa path nito. Pinipili ang mga test nang may pagkiling sa pagpapatakbo ng test. Ang file na
walang kinokolektang suite mula sa job na ito (isang e2e spec, isang test ng sub-package) ay inililista
sa job summary at hindi pinapatakbo.

Tinatapos ng isang walang laman na selection ang job bago ang anumang pag-install. Kapag may code sa diff, nilalaktawan ng job ang:
unit, Vitest at integration jobs ay nagpapatakbo ng bawat test.

Ang hindi pa rin nakikita ng selection, kaya tumatakbo pa rin lamang sa batch:

- isang dokumentong naaabot sa pamamagitan ng dalawa o higit pang helper module (helper ng helper);
- isang dokumentong binabasa ng script na sinisimulan ng test nang hindi tinutukoy ang path ng script bilang literal,
  o ng module sa ilalim ng `src/` o `open-sse/` na ini-import ng test.

### Mga nightly workflow (naka-schedule, nagbibigay-payo)

Tumatakbo ang mga ito ayon sa iskedyul ng cron (at `workflow_dispatch`), at hindi kailanman sa mga PR. Lahat ay nagbibigay-payo lamang.

| Workflow               | Pinapatunayan                                                                                                                                                                      | Nakakaharang        |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `nightly-property`     | Mga property test ng fast-check na may random seed + mataas na bilang ng pagtakbo                                                                                                  | **Nagbibigay-payo** |
| `nightly-resilience`   | heap-growth gate, chaos fault-injection, k6 load/soak                                                                                                                              | **Nagbibigay-payo** |
| `nightly-llm-security` | promptfoo injection guard (block mode) + garak probes (nilalaktawan kung walang provider secret)                                                                                   | **Nagbibigay-payo** |
| `nightly-schemathesis` | OpenAPI contract fuzzing (schemathesis) laban sa isang live na OmniRoute gamit ang `docs/openapi.yaml` — inilalantad ang mga paglabag sa spec / hindi nahawakang 500s (Fase 8 B.4) | **Nagbibigay-payo** |
| `nightly-mutation`     | Stryker mutation-testing score sa fast unit lane — inilalantad ng mga mutant na nakaligtas ang mahihinang assert                                                                   | **Nagbibigay-payo** |
| `nightly-compat`       | Node engine compatibility matrix sa mga sinusuportahang saklaw ng `engines.node`                                                                                                   | **Nagbibigay-payo** |

Itinatala ang mga baseline ng performance (heap, TTFB, oras ng build), ngunit hindi ginagamit bilang gate: tingnan ang [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`).

---

## Bilis ng yugto (2026-08-30 → v4.0 LTS): bawat baseline ay lumuwag ng 20%

Desisyon ng may-ari (2026-08-30): hanggang sa v4.0 modularization, ang bilis ng pagpapadala ay mas mahalaga kaysa sa paghawak sa linya ng utang. Bawat** numeric** Ang ratchet baseline ay lumuwag ng 20% sa isang auditable pass, at ang phase ay idineklara sa `config/quality/quality-baseline.json`:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| Ano ang nagbago                                                                                                                                                                                                                    | saan                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — lower-is-better na bilang ng × 1.2, mas mataas-is-better na porsyento ÷ 1.2 (pinapanatili ang coverage na floor 60, nananatiling 0 `eslintErrors`, `eslintWarnings` 0 → 20% ng bilang ng nakapirming pagsugpo) | `quality-baseline.json` (`_relax_velocity_2026_08_30` note ay naglilista tuwing bago → pagkatapos)     |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                                   | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, bawat `frozen[*]` / `testFrozen[*]` line cap × 1.2                                                                                                                                                               | `file-size-baseline.json`                                                                              |
| per-file / per-TS-code ay nagbibilang ng × 1.2                                                                                                                                                                                     | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                                                                                | `scripts/check/check-openapi-coverage.mjs`                                                             |
| Nagiging advisory `--require-tighten` habang `_policy.requireTighten === false`                                                                                                                                                    | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| gabi-gabi na humihinto `bank-ratchet-shrinks` (ito ay magbabangko sa sinusukat na pag-urong at aalisin ang headroom)                                                                                                               | `.github/workflows/nightly-release-green.yml`                                                          |

Ang mga allowlist (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) ay** hindi** badyet at hindi ginalaw. Pass/fail policy gates (mga lihim, SQL rules, docs/env contract, i18n parity, unit tests) ay hindi nagbabago — red test ay red test pa rin.

**Tooling**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ang one-shot relaxation (`scripts/quality/relax-baselines.mjs`); tumangging tumakbo ng dalawang beses na may parehong nota.
- sinusukat `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — ang bawat numeric na gate sa paraang ginagawa CI at ini-print ang natitirang headroom bawat gate (`scripts/quality/baseline-headroom.mjs`). Ang gabi-gabing `baseline-headroom` job ay nagpa-publish ng talahanayan sa buod ng workflow run at ina-upload ang JSON/Markdown na ulat nito bilang `baseline-headroom-<run_id>`, na pinananatili sa loob ng 90 araw. Tinutukoy ng mga babala at kritikal na row ang mga gate sa loob ng 10% ng kanilang cap o higit pa rito. Suriin ang mga ulat na ito bilang maagang babala para sa mga badyet na ginagamit; siyasatin ang mga `_rebaseline_*` na tala ng nakakasakit na gate. Ang trabaho ay hindi na lumilikha o nag-a-update ng isang permanenteng isyu; Pinapanatili #12149 ang naunang kasaysayan ng ulat.

**New-code mode (Clean-as-You-Code) — mula noong 2026-08-30, PR fast-path lang**

Sa mga kaganapang `pull_request`, ipinapasa ng `quality.yml` `--base-ref <PR base SHA>` sa `check:file-size`, `check:complexity-ratchets` at `check:dead-code`. Para sa `check:complexity-ratchets` at `check:dead-code` inihahambing ng gate HEAD sa merge-base** limitado sa mga file na hinawakan ng PR** (`scripts/check/newCodeMode.mjs`: ang merge-base ay materialized sa isang throwaway `git worktree`, ESLint/knip run doon at sa HEAD, ang per-file counts ay diffed):

- **pagharang** — ang PR ay nagdagdag ng mga paglabag cyclomatic/cognitive o mga patay na pag-export sa mga file na binago nito (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` sa log);
- **pagpapayo** — ang kabuuang kabuuan kumpara sa nakapirming baseline. Ang minanang drift ay hindi kailanman nagpapapula ng isang inosenteng PR; ang drift ay muling na-frozen sa release reconciliation at pinapanood ng headroom job.

Ginagamit `check:file-size` ang base ref sa sarili nitong mga termino (`scripts/check/check-file-size.mjs`, #8522): sinusuri nito ang bawat source at test file sa tree, binabasa ang bilang ng linya ng bawat isa sa PR base na may `git show`, at nabigo lang ang isang file kapag lumampas ito sa mas malaki ng baseline na kisame nito (`frozen` / `testFrozen`, o `cap` / `testCap` para sa isang file sa labas ng baseline) at ang laki nito sa labas ng baseline) at ang laki nito. Ang isang file na naanod na sa base samakatuwid ay hindi kailanman nagpapapula ng isang inosenteng PR.

Inilalapat `check:boundary:ratchet` ang parehong panuntunan sa iisang numero nito (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`): sa PR na kaganapan, parehong `quality.yml` fast-gates at ang `ci.yml` lint job ay pumasa sa PR base SHA, ang base commit ay sinusukat mula sa isang `git archive` export, at ang PR ay nabigo lamang kapag `open-sse → src` edge count nito ay lumampas sa mas malaki sa `metrics.boundaryOpenSseToSrc` at ang bilang sa base. Base drift sa itaas ng kisame ay iniulat (`base drift herdado`) ngunit hindi kailanman pinapula ang isang inosenteng PR; Ang push → main ay nagpapanatili ng ganap na kisame, at ang isang hindi malulutas na base SHA ay bumabalik dito nang may babala. Sa isang kamag-anak na pagkabigo, ang gate ay naglilista ng hanggang sampung mga gilid ng pag-import na wala sa base bilang `[boundary] new edge: <from> → <to>` bago ang hatol at iniulat kung ilan ang tinanggal nito. Sa GitHub Actions, ang bawat nakalistang gilid ay gumagawa din ng error annotation, na naka-link sa pag-import ng file kapag ang path nito ay umaangkop sa 200-character na limitasyon sa pagpapakita at walang legacy `##[` workflow-command marker.

Ang isang omni-queue na kandidato (isang push to `omni-queue/**`, tingnan [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) ) ay nakakakuha ng parehong pagtrato bilang isang pull request: ang parehong workflow ay pumasa sa candidate base (`needs.changes.outputs.candidateBase`) bilang `--base-ref`, at `check:ts7-diagnostics-ratchet` ay tumatakbo laban din dito. Para sa dalawang bagong-code na gate ang base ng paghahambing ay ang SHA mismo, hindi ang unang magulang ng nangungunang merge na gumawa, kaya hinuhusgahan ang bawat pull request ng batch.

`workflow_dispatch` runs, ang release-green sweep at ang nightly headroom job ay walang PR base at panatilihin ang absolute (global) na paghahambing. Ang coverage, duplication at type-coverage ay nananatiling pandaigdigan sa ngayon (ang kanilang mga tool ay hindi gumagawa ng per-file diff na mura) ng mga kandidato — para sa parehong paggamot.

**Isinasara ang phase sa v4.0 (LTS = mas mahigpit kaysa dati, hindi "bumalik sa normal")**

1. Sa purong `release/v4.0.0` tip: `npm run quality:headroom --json` para sa talaan, pagkatapos ay `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, ang `--update` — ng bawat baseline ng gate ng typecheck ay bumaba sa sinusukat na halaga.
2. Tanggalin `_policy` mula sa `quality-baseline.json` (muling armasan `--require-tighten` at ang gabi-gabing pagbabangko), ibalik `THRESHOLD = 36` (o mas mataas) sa `check-openapi-coverage.mjs`.
3. Higpitan nang hindi nasusukat kung saan nagbunga ang modularization: file-size `cap` pabalik sa 1000 (o 800), coverage floor + 5, dead exports 0 para sa modularized na mga pakete.

## Baseline ng Ratchet (`quality-baseline.json`)

Binabasa ng ratchet engine (`scripts/quality/check-quality-ratchet.mjs`) ang `quality-baseline.json`
at ikinukumpara ito sa bagong nakalap na `quality-metrics.json`. Nabibigo ang build kapag may
anumang metric na bumaba nang higit sa epsilon nito. Sa `ci.yml`, dalawang beses tumatakbo ang
engine sa magkahiwalay na slice ng baseline: `--only coverage.` sa `test-coverage` at
`--except coverage.` sa `quality-gate` (tingnan ang
[Ang coverage ratchet ay tumatakbo sa `test-coverage`](#the-coverage-ratchet-runs-in-test-coverage)).

Mga kasalukuyang sinusubaybayang metric:

| Metric                | Direksiyon | Kahulugan                                         |
| --------------------- | ---------- | ------------------------------------------------- |
| `eslintWarnings`      | `down`     | Hindi dapat dumami ang bilang ng babala ng ESLint |
| `coverage.statements` | `up`       | Hindi dapat bumaba ang coverage ng statement      |
| `coverage.lines`      | `up`       | Hindi dapat bumaba ang coverage ng linya          |
| `coverage.functions`  | `up`       | Hindi dapat bumaba ang coverage ng function       |
| `coverage.branches`   | `up`       | Hindi dapat bumaba ang coverage ng branch         |

Para i-update ang baseline pagkatapos ng tunay na pagbuti:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

Isinusulat ng flag na `--update` ang kasalukuyang nasukat na mga value sa `quality-baseline.json`.
Ang pagre-record ng pagbuti ay gawain para sa release/nightly, hindi para sa feature PR:
ang `--require-tighten` (Fase 6A.5) ay nagbababâ sa isang hindi na-record na pagbuti
lamang sa release mode (push, schedule, release PR, mga lokal na run). Sa feature PR
(`pr` gate mode), ipinapakita nito ang pagbuti bilang impormasyon at nagtatagumpay;
ang regression ay nabibigo sa parehong mode. Sa yugto ng velocity, advisory ito saanman
(`_policy.requireTighten: false`). Tingnan ang
[Mga nabuong file at derived baseline na isinusulat sa release](#generated-files-and-derived-baselines-written-at-release).

### CodeQL ratchet: dalas ng pag-refresh at manu-manong trigger

**Saklaw.** Sa isang pull request (`CODEQL_RATCHET_SCOPE: auto` sa `ci.yml` → `quality-gate` at
`quality.yml` → `lint-guard`), sinusuri ng gate kung ano ang ipinakilala ng PR: ang mga bukas na
CodeQL alert mula sa sariling analysis ng PR (`refs/pull/N/head`, sa head commit) na walang
katumbas na alert number na bukas sa base branch. Nabibigo lamang ito kapag nagpakilala ang PR
ng kahit isang alert at ang bilang sa base na pinagsama sa mga ipinakilala ay lumampas sa
`metrics.codeqlAlerts.value`. Naghihintay ito nang hanggang
`CODEQL_RATCHET_WAIT_SECONDS` (900 sa parehong workflow; mananaig ang `--wait` rito), at
nagpo-poll bawat 60 s para sa analysis ng head. Muling sinusubukan nang isang beses ang isang
5xx. Kapag walang analysis, o may ibang error sa API, bumabalik ito sa release scope sa ibaba
at sinasabi ito sa log. Kapag lampas na sa ceiling ang base, nagpi-print ang PR scope ng
`::warning` annotation ("release over the CodeQL ceiling: N > M") sa PR check nang hindi
nabibigo ang PR. Gamitin ang sumusunod para lokal na kopyahin ang verdict ng PR:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`.

**Kung saan humaharang ang release scope.** Binibilang ng release scope ang mga bukas na alert
ng default branch laban sa ceiling. Sa mga push lamang sa `main` ito humaharang:
tumatakbo ang `ci.yml` at `quality.yml` sa push lamang para sa `main` at `omni-queue/**`,
ang step ay `continue-on-error` sa isang omni-queue candidate, at itinatala ito ng
Release-Green bilang DRIFT item, na hindi kailanman nagbubukas ng base-red. Kaya bago ang
`main`, walang hinaharangan ang release na lampas sa ceiling: parehong nagtatagumpay ang
dalawang PR na bawat isa ay nagdaragdag ng isang alert sa base na may 5, at umaabot ang
release sa 7 nang walang red check, tanging `::warning` sa mga susunod na PR. Ginagawang
HARD ng opt-in na `validate-release-green.mjs --codeql-hard` (naka-off bilang default;
desisyon ito ng owner) ang nasukat na bilang na lampas sa ceiling, kaya binubuksan nito ang
base-red issue na pumipigil sa mga merge. Nananatiling DRIFT ang isang nilaktawang
measurement. Ang pag-on nito sa `nightly-release-green.yml` ay nangangailangan din ng
`security-events: read` at `GH_TOKEN` sa validation step. Kung wala ang mga ito, lalaktawan
ng ratchet ang pagsusuri at iuulat ng item na "hindi nasukat".

Binabasa ng release scope ang **estado ng repo, na nire-refresh ayon sa schedule — hindi bawat PR.**
Iniuulat ng `gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` ang
`state: configured`, `schedule: weekly`: default-setup scan ito ng GitHub, hindi analysis sa
bawat push. Bunga nito: pagkatapos ma-merge ang PR na **nagtatama** ng mga alert, patuloy na
binabasa ng release scope ang luma at mas mataas na bilang hanggang sa tumakbo ang susunod na
naka-schedule na scan. Sinusuri ang mga bukas na PR sa PR scope, kaya hindi na nagiging red
ang mga ito dahil sa lumang bilang ng release.

**Manu-manong pag-refresh**: muling pinapatakbo ng `gh workflow run codeql.yml --ref release/vX.Y.Z`
ang analysis at muling inilalathala ang mga alert sa loob ng ilang minuto. Basahin muna ang
`.github/workflows/codeql.yml` — ipinapaliwanag sa header nito na `workflow_dispatch`-only ito
**dahil sumasalungat ito sa "default setup" ng GitHub** (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`). Ang pagpapanumbalik ng mga trigger na `push`/`pull_request`/
`schedule` ay nangangailangan muna ng **aksyon ng owner**: Settings → Code security →
CodeQL: Default → Advanced. Huwag magdagdag ng trigger na `schedule:` nang hindi muna
ina-activate ang switch na iyon — magbubunga lamang ito ng mga nabibigong run.

**Higpitan ang baseline pagkatapos bumaba ang bilang** — isinusulat ng `node scripts/check/check-codeql-ratchet.mjs
--update` ang bagong nasukat na bilang sa `quality-baseline.json` →
`metrics.codeqlAlerts.value`, upang hindi tahimik na payagan ng ratchet ang regression na
bumalik sa dating ceiling. Halimbawa (2026-09-02/03): itinama ng PR #12502 ang 7 tunay na
alert (13 → 6 na bukas na alert na nasukat); hinigpitan ng PR #12530 ang nakapirming baseline
mula 11 → 6 upang tumugma; pagkatapos ay na-dismiss ang natitirang 6 na may paliwanag para
sa bawat alert hanggang maging 0 ang mga bukas.

**Desisyon ng operator ang mga dismissal (Hard Rule #14)** — huwag kailanman mag-dismiss ng
CodeQL alert nang hindi itinatala ang teknikal na paliwanag sa dismissal comment:
`won't fix` para sa kinakailangan ng upstream protocol, `used in tests` para sa test fixture,
`false positive` para sa sanitizer na hindi nakikita ng CodeQL (precedent:
`docs/security/ERROR_SANITIZATION.md`).

---

## Patakaran sa Muling Pagsubok ng Test (WS5.4, v3.8.49)

Ang muling pagsubok ay para sa bawat runner, hindi isang pandaigdigang blanket — ang blanket retry ay nagtatago ng mga tunay na regression
bilang mga hindi nakikitang flake:

| Runner           | Patakaran                                                                                                                       | Dahilan                                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | `retries: 2` sa CI lamang, kasama ang `trace: on-first-retry`                                                                   | Tunay na hindi deterministiko ang timing ng browser/network; anumang retry na may trace ay ginagawang artifact na maaaring masuri ang isang flake |
| Vitest           | WALANG global retry. Ang napatunayang flaky na test ay binibigyan ng tahasang per-test retry (makikita sa diff, sinusuri sa PR) | Pinananatili sa repo ang listahan ng quarantine, hindi kailanman malabo                                                                           |
| node:test (unit) | WALANG retry, kailanman                                                                                                         | Ang flaky na unit test ay bug sa test — ayusin ito, huwag itong patakbuhin muli                                                                   |

Mga target na SLO kapag available na ang telemetry ng flake (WS5.2/5.3): <1% na flake rate bawat test
("ayusin ngayon" na threshold), ≥95% na pass rate bawat pipeline. Mga halagang sanggunian sa industriya —
muling i-calibrate batay sa sarili nating mga sukat.

## Paglihis ng Ratchet sa Antas ng Release (WS5.5, v3.8.49)

Kapag nag-regress ang isang ratchet (laki ng file, complexity, mga babala ng eslint) sa PURONG release
tip — ibig sabihin, ang KOMBINASYON ng mga merge ang nagdulot ng regression, at walang iisang PR na nakakagawa
muli ng regression sa sarili nitong branch — ang pag-aayos ay responsibilidad ng **release captain, nang isang beses, sa
release branch**: unahin ang extraction/refactor; mag-rebaseline lamang kapag may nakatalang
justification entry. Huwag kailanman ipasa ang combination drift sa PR ng isang contributor, at huwag kailanman
mag-rebaseline sa bawat PR (itinatago nito ang mga tunay na regression). Tukuyin muna: gawin muli ang
red na resulta laban sa purong tip sa isang probe worktree bago ipalagay na ang iyong PR ang sanhi nito.

## Mga nabuong file at mga derived baseline (isinusulat sa release)

Plano 2026-11-13 ("mga derived na numero at teksto ay nireresolba lamang sa release"): binabago ng isang feature PR ang
**source** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, ang katalogo ng skill, ang katalogo ng
free tier, at isang bagong e2e spec. Hindi nito muling binubuo ang mga file na kinukuwenta mula sa source na iyon,
at hindi nito ibinabangko ang nasukat na pagpapahusay sa isang baseline. Isinusulat muli ang mga file na iyon nang
isang beses, ng release refresh (`release:refresh-derived`) o ng nightly refresh PR. Bago nito, bawat sibling
PR ay may sarili nitong regenerated copy at sumasalungat sa susunod na merge (2026-11-13: 30 sa 321 bukas na
PR ang muling sumulat sa `PROVIDER_REFERENCE.md`, 26–28 ang muling sumulat sa mga diagram ng README).

**Ang guard.** Nabibigo ang `check:pr-derived-paths` (job `pr-test-policy`) kapag may feature PR na humipo sa isang
file ng isang family sa `config/quality/derived-paths/`:

| Family      | Mga file                                                                                                                                                                                                                                                           | Muling isinusulat ng                                                                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; ang labindalawang nabuong README SVG; `skills/*/references/**`; ang mga file na `SKILL.md` na walang custom block | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                                  | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

Ang mga writer (`release/v*`, `chore/derived-*`, at `chore/bank-ratchet-*` para sa baselines) ay exempted; gayundin
ang PR na nagbabago lamang ng isang family kasama ang mga kaugnay nito (para sa `generated`: ang mga script ng
generator, ang mga test ng mga ito, ang mga input ng agent-skill — `src/shared/constants/agentSkills.ts`, ang mga
manwal na ginawang dokumento sa `skills/**`, `docs/openapi.yaml` — at `changelog.d/**`), gaya ng pagbabago sa
hero layout kasama ang regenerated SVG nito, o pag-aayos ng skills na binabasa ng test ang mga nabuong file na
`SKILL.md`. Ang isang `SKILL.md` na may manwal na ginawang block na `<!-- skill:custom-start -->` ay wala sa family:
nananatiling mae-edit ang custom block nito katabi ng isang feature.

Hindi rin hinuhusgahan ng mga family ang paglilinis ng mga orphan: maaaring mag-delete ang isang PR ng
`docs/i18n/<locale>/<doc>` kapag nasa merge base ang mirror na iyon at hindi na umiiral ang `<doc>` sa head ng PR,
at maaaring i-edit ang `.i18n-state.json` para lamang alisin ang mga dokumentong iyon mula sa `sources`. Inililista
ng guard ang mga file na iyon sa ilalim ng `orphan-cleanup`. Ang pag-delete sa mirror ng isang dokumentong umiiral
pa rin ay nananatiling paglabag: walang ibang pipeline ang sumusubaybay sa estadong iyon, at may sarili nitong mga
writer ang mga mirror ng `llm.txt` at `CHANGELOG.md`.

**Ang mga check, ayon sa gate mode** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| Pagsusuri                                                                            | `release` (push, schedule, release PR, lokal)                                         | `pr` (feature PR, queue batch)                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                            | dapat tumugma ang bawat skill sa output ng generator                                  | ang mga skill lamang na may nabuong text (sa labas ng custom block) o `references/` na ine-edit ng PR; kung hindi, `SKIP reason=pr-mode`                                                                                                            |
| `check:generated-artifacts` (README SVGs + e2e timings; kailangan ang buong history) | dapat tumugma ang bawat SVG sa generator nito; dapat may timings entry ang bawat spec | ang mga artifact lamang na ine-edit ng PR; ang iba ay `SKIP reason=pr-mode`; kapag walang diff base → huhusgahan ang bawat artifact (fail-closed)                                                                                                   |
| Mga byte-compare test para sa README SVG (`tests/unit/docs/readme-*-svg.test.ts`)    | bawat SVG                                                                             | SVG lamang na ine-edit ng PR, kapag naresolba ang base; walang base ang shallow PR checkout ng `test-unit`, kaya nag-skip ang test doon gamit ang `SKIP reason=base-unresolved` at ang `check:generated-artifacts` ang nangangasiwa sa paghahambing |
| Pagkakumpleto ng e2e timings (`tests/unit/balance-e2e-shards.test.ts`)               | dapat may entry ang bawat spec                                                        | parehong tuntunin gaya ng mga SVG test (ang bagong spec ay tumatakbo gamit ang median weight)                                                                                                                                                       |
| `check-quality-ratchet.mjs --require-tighten`                                        | mabibigo ang improvement na hindi na-bank (maliban kung `_policy`)                    | iniuulat ang improvement, ngunit hindi kailanman nagdudulot ng failure; nagdudulot pa rin ng failure ang regression                                                                                                                                 |

Pinananatili ng release mode ang mga verdict, exit code, at mensahe na mayroon ang mga check na ito bago ang paghahati; may idinaragdag na hindi hihigit sa isang linya, na nagbabanggit sa naresolbang mode (`[agent-skills-sync] mode=release (auto: local run)`). Nag-skip ang mga test sa pamamagitan ng opsyong `{ skip: releaseOnlyUnlessTouched(...) }` ng node:test, na inililista ng `check:test-masking` sa isang report-only block (hindi ito `.skip(` o `{ skip: true }`, kaya hindi ito itinuturing na hard skip). Tumatakbo ang `check:generated-artifacts` kung nareresolba ang base: sa job na `lint` (`fetch-depth: 0`), kaagad pagkatapos ng `check:agent-skills-sync`. Sa lokal, ipinapakita ng `npm run check:generated-artifacts -- --mode=pr` kung ano ang hinuhusgahan ng hakbang na iyon sa isang PR. Bahagi ng counts gate ang cross-check ng kabuuang provider ng `check:docs-counts` ("Provider reference total (doc vs live modules)") at sumusunod ito sa mga sariling mode ng gate na iyon.

Hindi kabilang sa isang pamilya, sadyang ganoon: mga policy file na pinagpapasyahan ng mga tao (`gate-manifest.json`, ang mga allowlist, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) at mga ceiling na maaaring kailangang i-edit ng isang feature PR kasabay ng code (`quality-baseline.json` metric entries, ang mga baseline ng typecheck/file-size/complexity, `eslint-suppressions.json` — pinuputol ng pre-commit ESLint run kapag inaayos ng PR ang isang nakapirming violation). Generated din ang `src/i18n/routeNamespaces.generated.json` ngunit nananatili ito sa mga feature PR: ini-import ito ng app sa run time, kaya hindi ito maaaring maghintay ng refresh.

## Pagba-bank ng mga Pagliit ng Ratchet — ang pababang direksyon (#8584)

Kalahati lamang ang awtomatiko sa ratchet, at iyon pa ang maling kalahati. Ang **pagtataas** ng cap ay isang
manu-manong pag-edit sa JSON na tumatagal ng sampung segundo at siyang pinakamabilis na paraan upang ma-unblock ang isang red na PR.
Ang **pagpapababa** nito ay nangangailangan na may magpatakbo ng `--update` at mag-commit ng resulta — at hanggang
sa nailunsad ang job na `bank-ratchet-shrinks`, walang workflow na nagpapatakbo nito. Ang nasukat na resulta
(2026-07-25): 18 frozen na file ang nasa o mas mababa na sa 800-line na cap para sa bagong file, kung saan ang pinakamalala
ay nasa 132× (`src/shared/validation/schemas.ts`, 19 na linyang may cap na 2,523); ang
complexity ceiling ay umakyat mula `1794 → 2169` sa humigit-kumulang 37 rebaseline note na may eksaktong isang
pagbaba (−1); at ang "higpitan sa pamamagitan ng `--update` sa susunod na cycle" ay isinulat nang 31 beses at sinunod
nang isang beses. Ang cap na nananatili kahit wala na ang code na naging dahilan nito ay tahimik na ginagawang
growth allowance ang bawat natapos na decomposition para sa susunod na mag-e-edit ng file.

Isinasara ng `nightly-release-green.yml` → job na **`bank-ratchet-shrinks`** ang loop na iyon:

|              |                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------- |
| Tumatakbo sa | `schedule` (3×/araw) + `workflow_dispatch` — sadyang **hindi** sa `push`                                      |
| Sinusukat    | ang pinakamataas na `release/vX.Y.Z`, na may parehong resolution + injection guard gaya ng `release-green`    |
| Isinusulat   | `check:file-size --update` at `check:complexity-ratchets --update` (parehong shrink-only ayon sa pagkakagawa) |
| Bine-verify  | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                      |
| Ipinapadala  | isang palaging kasalukuyang PR laban sa release branch — force-updated, hindi kailanman inuulit bilang spam   |

Ginagawa nang batch ang pagba-bank sa halip na sa bawat push dahil wala itong kinakailangan sa latency (katanggap-tanggap
ang shrink na na-bank sa loob ng 8h), samantalang paulit-ulit na ire-rebuild ng per-merge na pagtakbo ang PR branch
sa panahon ng mga merge campaign at babayaran ang buong ESLint walk sa bawat pagkakataon. Nananatili sa
push (`release-green`) ang detection; ang pagba-bank lamang ang ginagawa nang batch.

### Ang safety verifier

Sumusulat ang job sa mga baseline nang hindi binabantayan, kaya ang `verify-ratchet-bank.mjs` ang dahilan kung bakit
katanggap-tanggap iyon. Dini-diff nito ang tree pagkatapos ng `--update` laban sa `HEAD` at **ina-abort ang job
bago magkaroon ng anumang commit** — nang hindi nagbubukas ng PR — maliban kung ang bawat pagbabago ay isa sa mga sumusunod:

- isang numeric na entry na `frozen` / `testFrozen` na **ibinaba** o **inalis**
- `complexity-baseline.json` → `count` na **ibinaba**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` na **ibinaba**

Nabibigo ang anumang iba pa: pagtataas ng numero, pagdaragdag ng entry, pagbabago sa `cap`/`testCap`, o
pag-delete/pagsulat muli ng `_rebaseline_*` note (ang mga note na iyon ang audit trail kung bakit umiiral ang bawat
ceiling at nakaimbak sa loob ng parehong `frozen` object gaya ng mga entry ng file).
Ang bot na makapagtataas ng cap ay magiging mas masama kaysa sa status quo. Regression
guard: `tests/unit/verify-ratchet-bank.test.ts`.

Hindi kailanman nagpu-push ang job sa `release/*` — isang tao ang nagme-merge ng PR, kaya hindi
maaaring mailunsad nang hindi nasusuri ang maling sukat.

## Patakaran sa Allowlist

Ang bawat gate na hindi mabibigo sa mga umiiral nang paglabag ay gumagamit ng nakapirming allowlist (hal., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). Ang patakaran ay:

**Ayusin ang ugat na sanhi; gamitin lang ang allowlist kapag ang paglabag ay dati nang umiiral at hindi maaayos sa parehong PR.**

Kapag nagdaragdag ng entry sa isang allowlist:

1. Magsama ng komento na may katwiran.
2. Sanggunian ang isyu sa pagsubaybay (hal., `// #3498 — Phase 2 feature, not yet implemented`).
3. Alisin ang entry sa parehong PR na nag-aayos ng paglabag — isang lipas na entry na hindi na pinipigilan ang isang aktibong paglabag ay isang depekto mismo (6A.3 lipas na-pagpapatupad ay mabibigo ang gate sa isang ulila allowlist entry kapag ipinatupad).

Gawin** hindi** magdagdag ng mga entry sa allowlist para mas mabilis na makapasa ang mga pagsusulit. Ang isang berdeng gate na may lumalagong allowlist ay isang maling kahulugan ng kalidad.

### Kapag nabigo ang isang gate sa iyong PR

1. **Basahing mabuti ang output ng gate** — ito ay nagsasabi sa iyo nang eksakto kung aling file o simbolo ang lumabag sa panuntunan.
2. **Ayusin ang paglabag** — karamihan sa mga gate ay deterministic filesystem checks na pumasa sa sandaling tama ang code.
3. **Kung ang paglabag ay dati nang umiiral** (ibig sabihin, hindi mo ito ipinakilala ngunit sakop na ito ngayon ng gate): magdagdag ng entry sa allowlist na may komento sa pagbibigay-katwiran at isyu sa pagsubaybay.
4. **Kung ang gate ay kalansing** (saklaw, mga babala ESLint, pagdoble, pagiging kumplikado): pinalala ng iyong pagbabago ang sukatan. Ayusin ang pinagbabatayan na isyu, o (bihirang) patakbuhin `npm run quality:ratchet -- --update` kung ang pagbabago ay sinadya at ang pagbabawas ng sukatan ay katanggap-tanggap — ngunit idokumento kung bakit sa paglalarawan PR.
5. **Advisory gate** (`continue-on-error: true`) ay nagbibigay-kaalaman — hindi nila hinaharangan ang pagsasama ngunit lumalabas sa buod CI. Ayusin mo pa rin sila.

---

## Pagdaragdag ng Bagong Gate

1. Gumawa ng `scripts/check/check-<name>.mjs` (o `.ts`). Ang mga policy gate ay nag-e-exit nang 0/1.
   Ang mga ratchet-style gate ay naglalabas ng metric sa `quality-metrics.json` sa pamamagitan ng `collect-metrics.mjs`.
2. Idagdag ang `"check:<name>": "node scripts/check/check-<name>.mjs"` sa `package.json`.
3. Ikonekta ito sa `.github/workflows/ci.yml` sa ilalim ng naaangkop na job
   (policy → `lint` o `docs-sync-strict`; ratchet → `quality-gate`).
4. Kung mayroon itong allowlist, ilapat ang `reportStaleEntries()` mula sa
   `scripts/check/lib/allowlist.mjs` upang awtomatikong matukoy ang mga stale na entry.
5. Sumulat ng test sa `tests/unit/build/` na sumasaklaw sa detection logic ng gate.
6. I-update ang dokumentong ito (magdagdag ng row sa talahanayan ng nauugnay na job).

---

## Tooling ng agent: LSP-in-the-loop (opt-in)

Bukod sa mga CI gate, kasama sa OmniRoute ang isang **opt-in** na `agent-lsp` scaffold
(isang project-level na `.mcp.json`, Fase 7 Task 15). Gumawa ng `.mcp.json`
upang ilantad ang isang TypeScript language server sa mga coding agent, nang sa gayon ay maresolba nila ang mga simbolo /
diagnostic **bago** magsulat ng code — isang compile-before-claim na katuwang ng
`typecheck:core` na pumipigil sa mga error na "invented symbol" sa pinagmulan pa lamang. Sadyang
hindi ito awtomatikong nilo-load (ikaw ang pipili at magbe-verify ng MCP↔LSP bridge); ang sirang entry ay nagla-log lamang ng
connection error at hindi kailanman nakasisira ng mga session.

---

## Backlog ng Rationalization (pagsusuri ng ROI — Yugto 9 Alon 3)

Ang imbentaryong ito ay itinugma sa `ci.yml` noong 2026-06-17 (hindi isinama ng naunang bersyon ang
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence`). Tinukoy ng pagsusuri ng ROI sa itinugmang set
ang mga sumusunod na kandidato para sa rationalization. **Mga mekanikal na pagbabago sa CI ang mga merge; mga desisyon sa patakaran na nakalaan sa operator ang mga flip/drop.** Wala sa mga ito ang nailalapat pa.

**Hindi rin nakadokumento sa itaas** (advisory, mababang signal): ang `docs-lint` job
(markdownlint + Vale, ang buong job ay `continue-on-error`) at ang mga standalone scanner workflow
na `semgrep.yml` / `codeql.yml` / `scorecard.yml`. Nasa
`quality-baseline.json` ang `semgrepFindings: 0` ngunit hindi ito nakakabit sa blocking ratchet sa
`ci.yml` — kasalukuyang walang nakakagamit sa metric.

### Merge / dedup (mekanikal, mas mababang panganib)

Ang bawat kandidato ay binalido laban sa aktuwal na gate state noong 2026-06-17 (magtiwala ngunit mag-verify);
lumabas na may utang ang ilan sa mga "halatang" merge at **hindi** sila malilinis na drop-in.

- **Dalawang beses tumatakbo ang `check:docs-sync`** — standalone sa `lint` job at muli sa loob ng `check:docs-all` (`docs-sync-strict`) at ng husky pre-commit hook. ✅ **TAPOS** — inalis ang standalone na invocation sa `lint`.
- **Pag-scan ng CVE** — ❌ **HINDI malinis na merge.** Bina-block ng `audit:deps` ang mga high at critical na advisory (sa mga run na hindi PR at sa mga pull request na nagbabago ng dependency manifest) at ang mga hindi kumpletong audit sa lahat ng limang lockfile. Nabibigo ang `check:vuln-ratchet` (osv kapag may _regression_ kumpara sa baseline na naka-check in at tinatanggihan ang mga nawawalang measurement kapag kinakailangan. Panatilihin ang dalawa upang mapanatili ang nakatakdang npm severity threshold, mga hiwalay na resibo ng package audit, at ang OSV baseline check.

### Mga exception sa dependency advisory

Nasa `config/quality/dependency-audit-exceptions.json` ang mga advisory na isinasantabi ng `audit:deps` at
`check:vuln-ratchet` habang hindi pa nailalabas ang isang fix (`scripts/lib/dependency-audit-exceptions.mjs`).
Tinutukoy ng isang entry ang isang package na mas mababa sa isang bersyon, ang mga GHSA id na saklaw nito, ang mga dev parent na pinapayagang mangailangan nito, isang `expiresAt`, isang tracking issue at ang dahilan. Nalalapat lamang ang isang entry habang:

- ang bawat kopya ng package na mas mababa sa fix sa lockfile na iyon ay `dev: true` at kinakailangan lamang ng mga nakalistang dev parent (magiging sanhi ng pagbagsak ng gate ang production path);
- nakalista ang advisory at hindi ito critical (bina-block pa rin ng bago o critical na advisory);
- hindi pa ito nag-expire, at ang mga pinakabagong release sa `retireWhenLatest` ay hindi pa nakadepende sa fixed major.

Desisyon ng owner ang pagdaragdag o pagpapahaba ng isang entry. Kasalukuyang entry: `tar` na mas mababa sa 8.0.0 (#21921).

- **Pagtukoy ng cycle** — ✅ **TAPOS** (#15159 G-01/G-02). Tinawag ng lumang teksto rito ang `check:cycles` na "green, curated" gate at binigyang-katwiran ang pagpapanatili nito bilang blocking dahil nag-ulat ang `check:circular-deps` (dpdm) ng 91 cycle. Ang green na iyon ay isang **false green**: nag-scan ang `check:cycles` ng 5 subdirectory (450 file), tumugma lamang sa static na `import|export … from`, at inalis ang bawat `@/` at `@omniroute/open-sse/` specifier, kaya hindi nito nakita ang mga cycle ng dynamic-import + alias na nangingibabaw sa repo. Naayos na: nilalakbay na ngayon ng gate ang `src` + `open-sse` (5023 file), kumokolekta ng mga specifier mula sa TypeScript AST (kaya binibilang ang `import("…")` at hindi binibilang ang type-position na `typeof import("…")`), at nireresolba ang `paths` ng tsconfig. Nakakahanap ito ng **14** na cycle, hindi 0. Dahil hindi maaayos ang 14 na dati nang cycle sa isang gate PR, isa nang **ratchet** ang `check:cycles` (`--ratchet`, ceiling na `metrics.cycles.value = 14` sa `quality-baseline.json`, `direction: down`) — bina-block nito ang anumang _regression_ at maaari lamang bumaba ang bilang. Pinapatakbo ng CI ang `npm run check:cycles:ratchet`. Kasama ng **A-01** ang burn-down. Nananatiling advisory ang `check:circular-deps` (dpdm) bilang mas malawak na second opinion.
- **Complexity** — ✅ **TAPOS** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): isang ESLint walk, nagbibilang ayon sa ruleId upang manatiling hiwalay ang cyclomatic+max-lines at cognitive baseline; nananatili ang indibidwal na `check:complexity` / `check:cognitive-complexity` para sa lokal na `--update`.
- **Anti-hallucination ng `/api`** — ✅ **TAPOS** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): isang FS inventory ng `src/app/api`, patuloy na hiwalay na nag-uulat ang openapi-routes + docs-symbols; nananatili ang mga indibidwal para sa mga lokal na run.
- **Tumatakbo ang `check:node-runtime` sa 11 job** — ⚠️ **mababang ROI.** Hiwalay na runner ang bawat isa at mas mababa sa 1 segundo ang check; humigit-kumulang 10 segundo ang kabuuang matitipid, kapalit ng pagkawala ng murang per-job guard. Hindi sulit ang churn.
- **`typecheck:noimplicit:core` sa CI lint** — ✅ **inalis sa lint job** (advisory na `continue-on-error`); `typecheck:core` + `check:type-coverage` ang blocking type surface. Pinanatili ang lokal na script.

### Flip / magpasya (patakaran ng operator)

- `check:openapi-security-tiers` (advisory) — ❌ **Hindi malinis na mai-flip.** Lumalabas ito na 0 ngunit nagbababala na walang `x-loopback-only: true` annotation ang ilang `traffic-inspector` route sa ilalim ng `LOCAL_ONLY_API_PREFIXES`. Para maipatupad ito, kailangang idagdag muna ang mga annotation na iyon sa `openapi.yaml`.
- `typecheck:noimplicit:core` (advisory) — malaking bahagi nito ay nasasaklaw na ng blocking na `check:type-coverage` ratchet. I-flip ito sa ratchet o i-drop ang redundant na ikalawang `tsc` pass.
- `test:vitest:ui` (ngayon ay **blocking**) — tahasang ibinubukod ang mga dati nang failure sa `vitest.config.ts` gamit ang mga tracking comment na `// #8618`; magpapabagsak sa job ang mga bagong failure.
- `check:secrets` (gitleaks, blocking ratchet na naka-freeze sa 3 dokumentadong false-positive) — i-allowlist ang 3 upang umabot sa 0, o i-demote sa advisory. Nag-o-overlap ito sa native secret-scanning ng GitHub + `check:public-creds`.
- `check:pr-evidence` (blocking, nag-gre-grep ng prose sa PR body) — mataas ang panganib ng false-positive; pinahihina nito ang pagpapatupad ng Hard Rule #18 kapag ni-drop, kaya tunay itong desisyon sa patakaran.
- `semgrep` (standalone na advisory) — nag-o-overlap sa CodeQL para sa mga OWASP family; ikabit ang baseline nito sa ratchet o i-drop.

## Kaugnay na Dokumentasyon

- Supply-chain (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — key-set parity gate

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, trabaho `i18n-ui-coverage`). Ikinukumpara ang leaf key set ng bawat `src/i18n/messages/<locale>.json` sa `en.json` at nabigo sa anumang absent o dagdag na leaf, kahit kailan idinagdag ang key. Ang mga placeholder `__MISSING__:` ay binibilang bilang kasalukuyan (ang kanilang nilalaman ay ang negosyo ng gate ng ratio). Ito ang ganap na komplemento ng dalawang gate diff-based/percentage : nagpapatupad `check-ui-keys-coverage` ng 80 % floor bawat locale (43 absent keys mula sa ~ 13,000 ay 99.7 %) pa rin ang nababasa at `check-new-key-coverage` ay naghuhusga lamang ng mga key na idinaragdag ng PR sa `en.json`. Ang isang lokal na batch ay nabuo mula sa `en.json` ng araw na ang sangay nito ay pinutol at nagsasalin ng ilang araw habang ang base ay patuloy na nagdaragdag ng mga susi; ang batch PR ay hindi nagdaragdag ng susi mismo, kaya ang magkapatid ay nanatiling tahimik nang ang batch 1 (#13044) ay nakakuha ng 43 keys short sa siyam na lokal at batch 2 (#13660) 10 keys short sa walo (2026-09-15). Ayusin ang isang pula na may `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers`; ang ibig sabihin ng dahon `extra` ay inihulog ito ng pinagmulan — ibinabagsak ito ng `sync-ui-keys` (`--prune-extra`, ang default). `--warn` ay nag-uulat nang hindi nabigo. `--catalog=cli` ay nagpapatakbo ng parehong paghahambing sa `bin/cli/locales` (`npm run i18n:check-keys:cli`); ang parehong mga hakbang ay nakatira sa trabaho `i18n-ui-coverage`. Ang absolute check ay release mode lang: isang feature PR ang nakikita `SKIP reason=pr-mode` at ang fix ay tumatakbo sa release refresh o isang translation wave, hindi kailanman sa isang feature PR; Ang isang PR na nagbabago ng mga lokal na katalogo ay hinatulan ang bawat isa sa kanila laban sa merge base sa halip (tingnan ang "Dalawang mode" sa ilalim ng trabaho `i18n-ui-coverage`).

#### `check-new-key-coverage` — bagong-key i18n gate

Kapatid ni `check-ui-value-drift`. Ang isang iyon ay nakakakuha ng halaga sa Ingles noon** muling isinulat** habang ang mga salin nito ay naiwan; ang isang ito ay nakakakuha ng isang English key noon** idinagdag** habang ang ilang mga lokal ay hindi kailanman nakatanggap nito.

Hindi nakikita `check-ui-keys-coverage` ang klase na ito: nagpapatupad ito ng porsyentong palapag sa bawat lokal, at labing-isang absent key sa ~ 13,000 ang nag-iiwan ng coverage sa 99.9%. Ang isang porsyento sa bawat wika ay hindi maaaring magpahayag ng "ang tampok na ito na naipadala na hindi naisalin" — ang isang buong tampok ay maaaring mapunta sa isang bagong lokal na walang teksto at hindi kailanman ilipat ang numero.

Ang insidente na ine-encode nito: Isinalin ng Phase 3 ng Orchestration Canvas ang labing-isang key nito sa 42 lokal na umiiral noong panahong iyon. Pagkalipas ng ilang oras, dinala ng batch ng EU-language (#13044) ang repo sa 51 na lokal, at hindi natanggap ng siyam na bagong dating (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ang mga ito. Pinapalitan ng `deepMergeFallback` ang English para sa isang absent na key, kaya ang failure mode ay hindi naisalin na UI sa halip na blangko UI — real, at tahimik sa pamamagitan ng pagbuo.

Katulad ng kapatid nito** diff-aware** , ang paghahambing ng English sa merge base laban sa working tree, kaya ang mga dati nang gaps ay mananatiling frozen at ang gate ay hindi nangangailangan ng paglipat upang i-on.

**Ang isang `__MISSING__:<english>` marker ay hindi nakakatugon dito (mula noong 2026-09-17).** Dati itong dokumentadong deferral — ang runtime ay bumabalik upang itama ang English — hanggang sa walong feature PRs noong 2026-09-16 ay nagdagdag ng 61 na susi at itinatak ang marker sa lahat ng 65 lokal na lugar sa halip na isalin: tinanggap ng gate na ito ang bawat isa, walang nakaharang sa PRs, at ang pag-block sa bawat real-translation ratio na gate ay nabigo pagkatapos 3BR. > 2.5 % + 0.5). Ang isang marker ay hinuhusgahan na ngayon bilang isang walang pagsasalin. Release mode lang mula noong 2026-11-13: nakikita ng isang feature PR `SKIP reason=pr-mode`, at sa paglabas ng PR (`BASE_REF=origin/main`) hinuhusgahan ng gate ang bawat key na idinagdag ng cycle. Ayusin ang isang pula sa release refresh o isang translation wave na may `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`, o lahat ng mga lokal na kahanay ng `npm run i18n:translate-new-keys` (`scripts/i18n/translate-new-keys.sh`, detached-safe, tumangging magsimula nang wala ang `OMNIROUTE_TRANSLATION_*` env). Ang isang susi na dapat manatili sa Ingles (isang naka-pin na product/engine/flag na pangalan) ay nasa `scripts/i18n/untranslatable-keys.json`, hindi kailanman nasa likod ng isang marker. Ipinagbabawal `vi` ang mga marker nang tahasan (`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — parked-test gate

Ang isang file sa `exclude` list ni `vitest.config.ts` ay isang pagsubok na hindi tumatakbo, at mukhang saklaw ito sa sinumang nagbabasa ng puno. Animnapu't dalawang file ang naipon sa likod ng komento `// #8618 — pre-existing failure; remove this exclusion when fixed`. Ang isyung #8618 ay isinara noong 2026-08-11 habang ang listahan na sinusubaybayan nito ay lumago mula 45 entry hanggang 62, bawat isa ay nagmana ng komentong tumuturo sa isang patay na isyu. Kapag ang listahan ay sa wakas nasusukat file sa pamamagitan ng file (#13204),** 51 sa 62 ay pumasa laban sa kasalukuyang puno na walang pagbabago sa pinagmulan** .

Ang gate ay nangangailangan ng bawat pagbubukod na lumulutas sa isang tunay na file upang (a) pangalanan ang isang isyu sa pagsubaybay at (b) lumabas sa `config/quality/vitest-exclusions.json` kasama ang nasusukat na katayuan nito, kaya ang pagdaragdag ng isa ay isang nasusuri na pagkakaiba sa isang nakatalagang file sa halip na isa pang linya sa isang 60-entry array. Sinadya nitong hindi muling patakbuhin ang mga ibinukod na pagsusulit — na nagkakahalaga ng ~ 10 minuto at kabilang sa isang pana-panahong trabaho; ang mga talaan ng imbentaryo kung kailan huling sinukat ang bawat isa.
