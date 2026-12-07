# Quality Gates Reference (മലയാളം)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇵 [ne](../../../ne/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

ഈ പ്രമാണമാണ് OmniRoute-ലെ എല്ലാ CI ഗുണനിലവാര ഗേറ്റുകൾക്കുമുള്ള ആധികാരിക റഫറൻസ്.
ഓരോ ഗേറ്റും, അത് എന്താണ് സാധൂകരിക്കുന്നത്, ഏത് CI ജോബിലാണ് അത് പ്രവർത്തിക്കുന്നത്, അത്
ഒരു റാച്ചറ്റ് ബേസ്ലൈൻ ആണോ അതോ പാസ്/ഫെയിൽ നയമാണോ ഉപയോഗിക്കുന്നത്, ബിൽഡ് തടയുന്നതാണോ അതോ ഉപദേശാത്മകമാണോ എന്നിവ ഇതിൽ വിവരിക്കുന്നു.

ഒരു ഹ്രസ്വ സംഗ്രഹത്തിനും അനുവദനീയ പട്ടികാ നയത്തിനും `AGENTS.md`-ലെ
"ഗുണനിലവാര ഗേറ്റുകളും റാച്ചറ്റുകളും" വിഭാഗം കാണുക. ഇതേ സിസ്റ്റത്തിന്റെ നിർണായക വിലയിരുത്തൽ,
മെച്യൂരിറ്റി വർഗ്ഗീകരണം, ടൂൾ-അഗ്നോസ്റ്റിക് പുനരാവിഷ്കരണ പദ്ധതി എന്നിവയ്ക്കായി
[ഗുണനിലവാര ഗേറ്റ് പ്ലേബുക്ക്](../ops/QUALITY_GATE_PLAYBOOK.md) കാണുക.

---

## ഗേറ്റ് ഇൻവെന്ററിയും നിർവഹണ പ്രൊഫൈലുകളും

### സ്ഥാനാർത്ഥി പ്രവേശനം

CI, Quality Gates വർക്ക്ഫ്ലോകൾ ഓരോന്നും സ്ഥിരതയുള്ള ഒരു വിധി പുറപ്പെടുവിക്കുന്നു: `Gate / CI`, `Gate / Quality`. അവയുടെ പതിപ്പാക്കിയ പ്രവേശന നയം എല്ലാ അപ്സ്ട്രീം ജോലികളെയും ആവശ്യമായതോ ഉപദേശപരമായതോ ആയി പട്ടികപ്പെടുത്തുന്നു. ബാധകമായ ആവശ്യജോലി വിജയിക്കണം: ലഭ്യമല്ലാത്ത, റദ്ദാക്കിയ, ഒഴിവാക്കിയ, തീർപ്പാകാത്ത, അജ്ഞാത ഫലങ്ങൾക്ക് PASS സ്ഥാപിക്കാനാവില്ല. സാധുവായ docs-only അല്ലെങ്കിൽ catalog-only വർഗ്ഗീകരണം ഒരു code lane-നെ ബാധകമല്ലാത്തതാക്കാം; code ഇല്ലാത്ത PR-ന് പകരം `test-doc-pinned` ജോലി (condition `pr-without-code`) ആവശ്യമാണ്; draft PR അംഗീകരിച്ച സ്ഥാനാർത്ഥിയല്ല. `hotfix` ലേബൽ തെളിവ് ഒഴിവാക്കുന്നില്ല.

രണ്ട് വർക്ക്ഫ്ലോകളും main/release ബ്രാഞ്ചുകളിലേക്കുള്ള PR-കൾ, `main`-ലേക്കുള്ള pushes, മാനുവൽ dispatch, merge-group ഇവന്റുകൾ ഉൾക്കൊള്ളുന്നു. Push, dispatch, merge-group എന്നിവ പൂർണ്ണ selection നടത്തുന്നു. `release/**`-ലേക്കുള്ള pushes അവ ആരംഭിക്കില്ല (2026-10-18): ഓരോ മാറ്റവും അതിന്റെ PR-ൽ തന്നെ matrix പ്രവർത്തിപ്പിച്ചു കഴിഞ്ഞതാണ്, കൂടാതെ merged combination Release-Green-ന്റെ ജോലിയാണ് (`docs/ops/RUNNER_BOX.md` → Hosted lane). Fork-ുകളും merge group-ുകളും സാധാരണ self-hosted runners തിരഞ്ഞെടുക്കുന്ന ജോലികൾക്കായി hosted runners ഉപയോഗിക്കുന്നു; rollout-ന് മുമ്പ് മതിയായ hosted capacity പരിശോധിക്കണം.

ഒരു സാധാരണ PR fast selection നടത്തുന്നു. പ്രവേശന നയത്തിലെ `full-code` lanes (package artifact, Electron smoke, Bun SQLite, ecosystem, protocol clients) ഒരു Mergify queue draft-ലോ full run-ലോ മാത്രമേ പ്രവർത്തിക്കൂ:
`gh workflow run ci.yml --ref <branch>`. Integration suite (`test-integration`, രണ്ട് shards) 2026-11-28-ന് ആ lanes വിട്ട്, ഇപ്പോൾ ready code PR-കളിൽ എല്ലാം പ്രവർത്തിക്കുന്നു: അത് omni-queue batch-ൽ മാത്രമേ പ്രവർത്തിച്ചിരുന്നുള്ളൂവെങ്കിൽ, ഒരു integration test തകർത്ത PR സ്വന്തം നിലയിൽ green ആയിരിക്കയും batch-ൽ red ആയിരിക്കയും ചെയ്തേനേ.

Browser E2E (`test-e2e`, ഒൻപത് shards, condition `e2e-surface`) അതേ കാരണത്താൽ 2026-11-29-ന് അവ വിട്ടു: #21442 ഒരു dashboard modal മാറ്റി, സ്വന്തം CI-യിൽ E2E ഒഴിവാക്കുകയും omni-queue batch-ൽ ഒരു spec പരാജയപ്പെടുകയും ചെയ്തു. tests-only അല്ലാത്ത code ഉള്ള എല്ലാ diff-ുകൾക്കും full run ഇപ്പോഴും ഇത് പ്രവർത്തിപ്പിക്കുന്നു. diff E2E surface-നെ ബാധിക്കുമ്പോൾ ready PR ഇത് പ്രവർത്തിപ്പിക്കുകയും `Gate / CI` അത് ആവശ്യപ്പെടുകയും ചെയ്യുന്നു; മറ്റ് PR-കൾ ഇത് ഒഴിവാക്കുന്നു. Surface ഒരു classifier output ആണ്, `e2eSurface` (`scripts/quality/classify-pr-changes.mjs`-ലെ `touchesE2eSurface()`), ഇത് job-ന്റെ `if`-യും admission condition-ഉം ഒരുപോലെ വായിക്കുന്നു. Base tip-ന്റെ മുകളിൽ PR മാറ്റുന്നതെന്താണെന്ന് ഇത് വായിക്കുന്നു: run checkout ചെയ്യുന്ന merge commit-ന്റെ files, അതിന്റെ first parent-നെതിരെ (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` ഉപയോഗിച്ച് പാസാക്കുന്നു). മറ്റ് flags `base.sha..head.sha` വായിക്കുന്നു; base-നു പിന്നിലുള്ള PR-ൽ ആ diff branch point മുതൽ base മാറ്റിയതും, reversed ആയി, പട്ടികപ്പെടുത്തുന്നു (#21344, 103 commits പിന്നിൽ: 8-നെതിരെ 333 files). Merge commit-ന്റെ list വായിക്കാനാകാത്തപ്പോൾ `e2eSurface` `true` ആയിരിക്കും. Surface ഇതാണ്:

- interface: `ui` change domain (`src/app/(dashboard)/**`, `src/shared/components/**`), `src/app/api/**` ഇല്ലാതെയും route handlers ഇല്ലാതെയും `src/app/**`-യുടെ ശേഷിക്കുന്ന ഭാഗം (dashboard-ന് പുറത്തുള്ള pages, layouts, `globals.css`, error pages), കൂടാതെ vendored kit `packages/ui-kit/**`; ഓരോ കേസിലും അവയുടെ tests-ും documents-ും ഒഴികെ;
- ഓരോ page-ഉം കടന്നുപോകുന്ന entries: `src/proxy.ts`, `src/server/authz/**` (ഓരോ page-ലേക്കുമുള്ള access, `/login`-ലേക്കുള്ള വഴിയും ഉൾപ്പെടെ, authz pipeline തീരുമാനിക്കുന്നു), `next.config.*`, `postcss.config.*`, `package-lock.json` (`next`, `react`, അല്ലെങ്കിൽ `@playwright/test`-ന്റെ bump app-നെയോ suite-ന്റെ സ്വന്തം runner-നെയോ മാറ്റുന്നു), `src/i18n/request.ts`, `src/i18n/routeNamespaces.generated.json`; അവയുടെ tests-ും documents-ും ഒഴികെ;
- suite-ന്റെ സ്വന്തം files: അവിടെയുള്ള `*.test.*` files ഒഴികെയുള്ള `tests/e2e/**` (`ecosystem`, `protocol-clients`, `system-failover` എന്നിവ മറ്റ് ജോലികളുടേതാണ്; Playwright-ന്റെ `testMatch` `**/*.spec.ts` ആയതിനാൽ, കണക്കാക്കപ്പെടുന്നത് specs-ുകളും അവ import ചെയ്യുന്ന സമീപത്തെ modules-ഉം ആണ്), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs`, `config/quality/e2e-timings.json`, `scripts/dev/run-next-playwright.mjs` (server Playwright ആരംഭിക്കുന്നത്).

ഉദ്ദേശപൂർവ്വം ഒഴിവാക്കിയവ, അതിനാൽ അത്തരം PR ഇപ്പോഴും omni-queue batch-ൽ ആദ്യം E2E specs നിറവേറ്റുന്നു:

- `package.json` മാത്രം: അതിലെ scripts പതിവായി മാറുന്നു, പക്ഷേ app മാറുന്നില്ല (dependency bump `package-lock.json`-ലും മാറ്റം വരുത്തും, അത് കണക്കാക്കപ്പെടുന്നു);
- `public/**`: server യഥാവസ്ഥയിൽ serve ചെയ്യുന്ന static files;
- `src/i18n/messages/**`: catalog-only diff code അല്ല, അതിനാൽ E2E job-ന് ആവശ്യമായ build ഇതിന് പ്രവർത്തിക്കില്ല, കൂടാതെ translation wave release-ന്റേതാണ്;
- ആ paths-ന് പുറത്തുള്ള shared hooks, stores: import graph ഇല്ലാതെ അവയെ വേർതിരിക്കുന്ന path prefix ഇല്ല;
- backend code: `src/app/api/**`, കൂടാതെ `src/app/**`-ന് കീഴിലുള്ള മറ്റിടങ്ങളിലെ എല്ലാ Next route handlers-ുകളും (`route.ts`, `.tsx`, `.js`, `.mjs`), ഉദാഹരണത്തിന് `src/app/a2a/route.ts`, `src/app/healthz/route.ts`. `src/app/(dashboard)/**`-ന് കീഴിലുള്ള handler `ui` domain-ൽ തന്നെ തുടരും.

ഈ condition കാരണം `Gate / CI`-ന് മുമ്പ് ഒൻപത് shards ആവശ്യമായ PR-കൾ, surface-ലുള്ള feature PR-കൾക്ക് പുറമെ:

- `main`-ലേക്കുള്ള release PR, draft വിട്ടുകഴിഞ്ഞാൽ: അതിന്റെ merge commit മുഴുവൻ cycle വഹിക്കുന്നു;
- sync-back PR-കൾ (`main` അടുത്ത `release/vX.Y.Z`-ലേക്ക്), അവയുടെ merge interface file-നെയോ മുകളിലെ entries-ലൊന്നിനെയോ കൊണ്ടുവരുമ്പോൾ;
- `config/quality/e2e-timings.json` മാറ്റുന്ന `chore/derived-refresh`-ൽ നിന്നുള്ള robot PR.

ഓരോ JSON receipt-ഉം checkout ചെയ്ത SHA, workflow run, attempt എന്നിവ തിരിച്ചറിയുന്നു. CLI checkout/event SHA mismatch നിരസിക്കുന്നു. Workflow tests policy membership-നെ verdict job-ന്റെ `needs` list-ലേക്ക് ബന്ധിപ്പിക്കുന്നു, അതിനാൽ പുതിയതോ നീക്കം ചെയ്തതോ ആയ lane നിശ്ശബ്ദമായി അപ്രത്യക്ഷമാകില്ല. Receipts അവയുടെ സ്വന്തം workflow-നെ ഉൾക്കൊള്ളുന്നു, publication, deployment, അല്ലെങ്കിൽ നിലവിലുള്ള advisory scanner-ന്റെ internals എന്നിവയെ അല്ല. Branch rules-ൽ രണ്ട് check names സജീവമാക്കുന്നത് വേറിട്ട administrative change ആണ്; ഈ jobs ചേർത്തതുകൊണ്ട് മാത്രം ഒരു branch സംരക്ഷിക്കപ്പെടില്ല.

### Merge queue

> **2026-11-19: Mergify merge queue പിൻവലിച്ചു** (ഉടമയുടെ തീരുമാനം). `.mergify.yml` ഇനി ഒരു queue നിർവചിക്കുന്നില്ല, കൂടാതെ pull request merge ചെയ്യുകയോ rewrite ചെയ്യുകയോ ചെയ്യുന്ന Mergify കമാൻഡുകൾ നിരസിക്കുന്നു.
> Release PR-കൾ repository ruleset ആയ "Require green gates on the active release" (`Gate / CI` + `Gate / Quality`) പ്രകാരം omni-queue live mode-ൽ പ്രവർത്തിക്കുന്നതുവരെ കൈകൊണ്ട് merge ചെയ്യുന്നു; അതിന് ശേഷം omni-queue വഴിയും ([OMNI_QUEUE.md](../ops/OMNI_QUEUE.md)). താഴെ വിവരിച്ചിരിക്കുന്ന Mergify drafts കൈകാര്യം ചെയ്യുന്ന workflow ഇപ്പോഴും `ci.yml`, `quality.yml` എന്നിവയിൽ ഉണ്ട്, എന്നാൽ ഇനി Mergify draft ഒന്നും തുറക്കുന്നില്ല.

`queue` label ഒരു PR-നെ Mergify queue-ലേക്ക് (`.mergify.yml`) അയയ്ക്കുന്നു. Mergify ഒരു `mergify/merge-queue/` branch-ൽ draft PR തുറക്കുന്നു, അവിടെ CI പൂർണ്ണമായ selection പ്രവർത്തിപ്പിക്കുന്നു, കൂടാതെ `Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)` എന്നിവ വിജയിച്ചാൽ യഥാർത്ഥ PR merge ചെയ്യുന്നു.

ഒരു dequeue-നുശേഷം ഒരു push PR-നെ എല്ലായ്പ്പോഴും വീണ്ടും queue-ലേക്ക് അയയ്ക്കണമെന്നില്ല. അതിൽ `@mergifyio queue` comment ചെയ്യുക.

### PR title/body edits, retarget-ുകൾ

`ci.yml`, `quality.yml`, `api-route-typecheck.yml` എന്നിവ `pull_request`-ന്റെ `edited` event ശ്രദ്ധിക്കുന്നു; GitHub ഇത് രണ്ട് വ്യത്യസ്ത കാര്യങ്ങൾക്കായി അയയ്ക്കുന്നു:

- **ഒരു base മാറ്റം** (ഒരു retarget, ഓരോ release-freeze-ലും സംഭവിക്കുന്നതുപോലെ). Event-ൽ `changes.base` ഉണ്ടായിരിക്കും. പുതിയ base-ൽ head-നെ `synchronize` പോലെ തന്നെ, shared concurrency group-ൽ run validate ചെയ്യുന്നു; അതിനാൽ പഴയ base-ലുള്ള stale run cancel ചെയ്യപ്പെടുന്നു.
- **ഒരു title അല്ലെങ്കിൽ body edit** (`changes.title` അല്ലെങ്കിൽ `changes.body`, `changes.base` ഇല്ല). Bots ഓരോ pull request-ലും പലതും സൃഷ്ടിക്കുന്നു: Mergify അതിന്റെ queue summary drafts-ലേക്ക് എഴുതുന്നു, CodeRabbit അതിന്റെ summary എഴുതുന്നു, Blacksmith app അതിന്റെ footer എഴുതുന്നു. അത്തരമൊരു run സ്വന്തം concurrency group (`-metadata-edit-<run_id>`) എടുക്കുന്നു; അതിനാൽ അതേ head-ലുള്ള യഥാർത്ഥ run cancel ചെയ്യാൻ അതിന് കഴിയില്ല, കൂടാതെ `Merge integrity` ഉൾപ്പെടെ എല്ലാ job-ുകളും skip ചെയ്യപ്പെടുന്നു. Run `skipped` ആയി അവസാനിക്കുന്നു.

മാറ്റങ്ങളൊന്നും പേരെടുത്തുപറയാത്ത ഒരു `edited` event എല്ലാം പ്രവർത്തിപ്പിക്കുന്നു.

ഒരു skipped job-ന്റെ പേര് അതിന്റെ വിലയിരുത്താത്ത `name:` expression ഉപയോഗിച്ചാണ് നൽകുന്നത്; അതിനാൽ ഒരു consumer പേരുപയോഗിച്ച് check വായിക്കുന്ന ഓരോ job-നും (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) ഒരു expression name ഉണ്ടായിരിക്കും. അതിനുശേഷം ഒരു edit run-ന്റെ skipped job ആവശ്യമായ പേര് ഒരിക്കലും സ്വീകരിക്കില്ല, കൂടാതെ ആ branch rules, Mergify, omni-queue എന്നിവയ്ക്കായി യഥാർത്ഥ run-ന്റെ check ആ പേരിലുള്ളതിൽ ഏറ്റവും പുതിയതായി തുടരും. ആവശ്യമായ പേര് ഉള്ള ഒരു skipped check branch rules-ന് passed എന്നും Mergify-യ്ക്ക് failed എന്നും വായിക്കപ്പെടും; ഇത് ഒന്നിൽ (2026-11-04) #18961 dequeue ചെയ്യാൻ കാരണമായി.
omni-queue `skipped` ആയി അവസാനിച്ച ഒരു run-നെ ആ head-ലുള്ള യഥാർത്ഥ runs-നെ മറികടക്കാൻ അനുവദിക്കുന്നില്ല
([`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired)). ഈ contract
`tests/unit/ci-mergify-candidate.test.mjs`, `tests/unit/merge-queue/workflows.test.mjs` എന്നിവയിൽ ഉറപ്പിച്ചിരിക്കുന്നു.

### acceptance reducer-ൽ നിലനിർത്തിയ തെളിവുകൾ

`scripts/quality/validate-release-acceptance.mjs` നൽകിയിരിക്കുന്ന plan-ഉം അതിന്റെ manifests-ഉം reduce ചെയ്യുന്നു; plan പൂർണ്ണമായ release pipeline ഉൾക്കൊള്ളുന്നുവെന്ന് ഇത് സ്ഥാപിക്കുന്നില്ല. ആ plan `VERIFIED` ആയിരിക്കുമ്പോഴും അതിന്റെ reports `releaseAcceptance: false` എന്ന് വ്യക്തമായി സജ്ജീകരിക്കുന്നു. `release-acceptance.yml` workflow ഇപ്പോഴും യഥാർത്ഥ build, package, boot അല്ലെങ്കിൽ promotion receipts-ുകൾക്കുപകരം shadow fixtures ആണ് ഉപയോഗിക്കുന്നത്.

നിലനിർത്തിയ തെളിവുകൾ verify ചെയ്യാൻ CLI-ക്ക് `--evidence-root` ആവശ്യമാണ്. Files `<evidence-root>/<artifact_id>/<member>` ആയി resolve ചെയ്യുകയും SHA-256 ആയി hash ചെയ്യുകയും ചെയ്യുന്നു. Evidence ഇല്ലാത്ത PASS record, കാണാതായതോ മാറ്റം വരുത്തിയതോ ആയ file, സുരക്ഷിതമല്ലാത്ത path, അല്ലെങ്കിൽ symlink എന്നിവ verification തടയുന്നു. കാണാതായ files ശൂന്യമായ വിജയകരമായ logs-ന് തുല്യമല്ല. നിലവിലുള്ള SHA/run/attempt checks സ്വതന്ത്രമായി തുടരും: പൊരുത്തപ്പെടുന്ന bytes-ന് stale receipt ശരിയാക്കാനാവില്ല. File integrity execution authenticity-യുടെയോ artifact promotion-യുടെയോ തെളിവല്ല.

### Static scan inventory

Version ചെയ്ത npm-alias inventory-യും static-scan membership-ഉം
`config/quality/gate-manifest.json`-ൽ നിലനിൽക്കുന്നു. `package.json`-നുസരിച്ചുള്ള script names-ഉം കൃത്യമായ commands-ഉം validate ചെയ്യാൻ `npm run check:gate-manifest` പ്രവർത്തിപ്പിക്കുക; additions, removals, command drift എന്നിവ local hook-ഉം CI-യിലെ change-classification jobs-ഉം പരാജയപ്പെടുത്തും. ഒരു alias workflow job-ഓ, matrix instance-ഓ, test case-ഓ അല്ല: ഈ counts-നെ പരസ്പരം മാറ്റിസ്ഥാപിക്കാവുന്നതായി അവതരിപ്പിക്കരുത്.

അവ execute ചെയ്യാതെ തിരഞ്ഞെടുത്ത aliases പരിശോധിക്കാൻ `npm run quality:scan -- --list` അല്ലെങ്കിൽ `npm run quality:scan:fast -- --list` ഉപയോഗിക്കുക. Runner npm entrypoint invoke ചെയ്യുന്നതിനാൽ അതിന്റെ runtime (configured ആയിടത്ത് Bun ഉൾപ്പെടെ) നിലനിർത്തപ്പെടുന്നു. ഈ profiles-ന് പുറത്തുള്ള aliases separately invoked ആണെന്ന് manifest രേഖപ്പെടുത്തുന്നു, കൂടാതെ read-only scan profiles-ൽ maintenance commands നിരോധിച്ചിരിക്കുന്നു.

ഈ profiles static scan മാത്രം ഉൾക്കൊള്ളുന്നു. Product tests, coverage, packaging, external checks, അല്ലെങ്കിൽ ഒരു candidate-ന്റെ പൂർണ്ണ release acceptance എന്നിവയ്ക്ക് ഇവ certification നൽകുന്നില്ല. Workflow admission linked ആയിരിക്കുന്ന `config/quality/admission-policy.json`, `scripts/quality/admission-verdict.mjs` എന്നിവ ഉപയോഗിക്കുന്നു. Release-observer profiles വേർതിരിച്ചാണ് നിലനിൽക്കുന്നത്; അവയ്ക്ക് ബാധകമായ checks-ഉം receipts-ഉം സ്വതന്ത്രമായി പരിശോധിക്കുക. പൂർണ്ണ observer-ന്റെ static commands `config/quality/release-green-static-profile.json`-ൽ പ്രഖ്യാപിച്ചിരിക്കുന്നു; അതിൽ `audit:deps`, mutation-test selection, translation checks എന്നിവ ഉൾപ്പെടുന്നു. Loader `package.json`-നുസരിച്ചുള്ള npm commands-ഉം modeled CI/Quality declarations-ഉം validate ചെയ്യുന്നു; shell tokens arguments ആയി execute ചെയ്യുന്നതിനുപകരം drift നിരസിക്കുന്നു. ആവശ്യമായ scanner SKIP/INCOMPLETE output-ന് PASS സ്ഥാപിക്കാനാവില്ല. Profile അതിന്റെ external exclusions രേഖപ്പെടുത്തുന്നു; hosted coverage, test matrices, package അല്ലെങ്കിൽ deployment evidence എന്നിവയ്ക്ക് ഇത് പകരമല്ല. താഴെയുള്ള prose inventory ഒരു reference മാത്രമാണ്; ഒരു gate യഥാർത്ഥത്തിൽ പ്രവർത്തിച്ചുവെന്നതിനുള്ള തെളിവല്ല.

Scripts `scripts/check/` (policy gates), `scripts/quality/` (ratchet engine) എന്നിവയ്ക്ക് കീഴിലാണ്. CI-യുടെ source of truth `.github/workflows/ci.yml` ആണ്.

### Release PR fast-path (`quality.yml`)

`.github/workflows/quality.yml` main/release PRs, pushes to `main`,
dispatch, merge ഗ്രൂപ്പുകൾ എന്നിവയിലെ CI-യെ പൂരിപ്പിക്കുന്നു. PR-കൾ പാത-ഫിൽട്ടർ ചെയ്ത
വേഗത്തിലുള്ള പരിശോധനകൾ ഉപയോഗിക്കുന്നു. സ്ഥിരമായി പ്രവർത്തനരഹിതമാക്കിയിരുന്ന ഡ്യൂപ്ലിക്കേറ്റ്
ബിൽഡ് നീക്കം ചെയ്തു; യഥാർത്ഥ ബിൽഡ്/പാക്കേജ്/ബൂട്ട് പരിശോധനകൾ CI-യിൽ തുടരും.
യൂണിറ്റ് സ്യൂട്ടും vitest-ഉം CI-യിൽ മാത്രമേ പ്രവർത്തിക്കൂ (`Unit Tests (N/16)` കൂടാതെ `Vitest`).

| Job                                              | Scope                                                                                                                                                             | Blocking                     |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `Docs Gates (fast-path)`                         | ഡോക്സ്/കോഡ് PR-കൾ; API ഡോക്സ് റഫറൻസുകളും docs-all-ഉം                                                                                                              | അതെ                          |
| `Fast Quality Gates`                             | കോഡ് PR-കൾ; ci.yml ജോബ് പ്രവർത്തിപ്പിക്കാത്ത സ്റ്റാറ്റിക് പരിശോധനകൾ, പുതിയ കോഡിനുള്ള റാറ്റ്ചെറ്റുകൾ, TS7 റാറ്റ്ചെറ്റ്, മറന്നുപോയ സഹോദര ടെസ്റ്റുകൾ (അറിയിപ്പിനായി) | അതെ                          |
| `Impacted unit tests (TIA shadow)`               | കോഡ് PR-കൾ; മാറ്റം ബാധിക്കുന്ന യൂണിറ്റ് ടെസ്റ്റുകൾ, #8084-നുള്ള തെളിവായി (`Gate / Quality`-ന് പുറത്തായി)                                                          | ഇല്ല                         |
| `Merge integrity (changelog + generated skills)` | ഡ്രാഫ്റ്റ് അല്ലാത്ത PR-കൾ; ചേഞ്ച്ലോഗും ജനറേറ്റഡ് സ്കിൽ സിങ്കും                                                                                                    | അതെ, ഫോർക്ക് ചെയ്തവ ഉൾപ്പെടെ |

#### മറന്നുപോയ സഹോദര ടെസ്റ്റുകളുടെ റിപ്പോർട്ട്

`npm run check:forgotten-sibling-tests` `Fast Quality Gates`-ന്റെ ഒരു അറിയിപ്പു ഘട്ടമായി
പ്രവർത്തിക്കുകയും ടെസ്റ്റ്-ഇംപാക്ട് മാപ്പിന് പിന്നിലുള്ള ഇംപോർട്ട് റിസോൾവർ വീണ്ടും ഉപയോഗിക്കുകയും ചെയ്യുന്നു.
മാറ്റം വരുത്തിയ ഓരോ പ്രൊഡക്ഷൻ മോഡ്യൂളിനും, പുൾ-റിക്വസ്റ്റ് ഡിഫിൽ സ്ഥാനാർഥി
ടെസ്റ്റ് ഇല്ലാത്തപ്പോൾ, ഇത് നിർണയിക്കാവുന്ന
`changed module/symbol -> static consumer -> candidate sibling test` ശൃംഖലകൾ റിപ്പോർട്ട് ചെയ്യുന്നു.
Markdown സംഗ്രഹവും JSON ഫലവും കാലിബ്രേഷനായി
`forgotten-sibling-tests` വർക്ക്ഫ്ലോ ആർട്ടിഫാക്റ്റായി സൂക്ഷിക്കുന്നു; തടയുന്ന റോൾഔട്ടിന് മുമ്പ് ഇത് ഉപയോഗിക്കും.

ബാരൽ റീ-എക്സ്പോർട്ടുകളും ഡൈനാമിക് ഇംപോർട്ടുകളും റിസല്യൂഷൻ ഡയഗ്നോസ്റ്റിക്സ് മാത്രമാണ്; അവ ഒരിക്കലും
തടയുന്ന കണ്ടെത്തൽ സൃഷ്ടിക്കില്ല. പരിശോധിച്ച ഒഴിവാക്കലുകൾ
`config/quality/forgotten-sibling-allowlist.json`-ലാണ് ഉള്ളത്. ഓരോ എൻട്രിയും കൺസ്യൂമറിനെയും സ്ഥാനാർഥി
ടെസ്റ്റിനെയും വ്യക്തമാക്കുകയും, വ്യക്തമായ കാരണം നൽകുകയും, ഒരു GitHub ഇഷ്യൂവിലേക്കോ
പുൾ റിക്വസ്റ്റിലേക്കോ ലിങ്ക് ചെയ്യുകയും വേണം. തെറ്റായ ഘടനയുള്ള എൻട്രികൾ സുരക്ഷിതമായി പരാജയപ്പെടും.
ഇല്ലാതാക്കിയ സ്ഥാനാർഥി ടെസ്റ്റിനെയോ `.skip`/`.todo` ചേർക്കുന്ന ഡിഫിനെയോ ഒഴിവാക്കലുകൾക്ക്
അടിച്ചമർത്താനാകില്ല; അസർഷൻ ദുർബലപ്പെടുത്തലും മറ്റ് മറയ്ക്കൽ രീതികളും സ്വതന്ത്രമായി തടയുന്ന
`check:test-masking` ഗേറ്റിന്റെ ഉത്തരവാദിത്തത്തിലാണ്.

### ജോബ്: `lint`

`main` അല്ലെങ്കിൽ `release/**`-ലേക്കുള്ള അംഗീകരിക്കപ്പെട്ട PR-കളിലെ കോഡ് മാറ്റങ്ങൾക്ക് ഇത്
പ്രവർത്തിക്കുന്നു. പരാജയപ്പെട്ടാൽ ലയനം തടയും.

| Script (`npm run ...`)            | സാധൂകരിക്കുന്നത്                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | തടയുന്നത്                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `check:node-runtime`              | Node.js പതിപ്പ് പിന്തുണയ്ക്കുന്ന പരിധിക്കുള്ളിലാണോ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | അതെ                                         |
| `check:cycles`                    | `src/` + `open-sse/` എന്നിവയിലുടനീളമുള്ള ചാക്രിക ഇറക്കുമതികൾ (AST-അടിസ്ഥാനത്തിലുള്ളത്, tsconfig `paths` പരിഹരിച്ചിരിക്കുന്നു). ഏതെങ്കിലും ചാക്രികത നിലനിൽക്കുമ്പോഴെല്ലാം Bare 1 എന്ന നിലയിൽ പുറത്തുകടക്കുകയും SCC-കൾ പട്ടികപ്പെടുത്തുകയും ചെയ്യുന്നു (#15281 മുതൽ fail-closed). `check:cycles:ratchet` (CI പ്രവർത്തിപ്പിക്കുന്നത്) `quality-baseline.json`-ലുള്ള `metrics.cycles` ceiling-നെക്കാൾ എണ്ണം കൂടുതലാകുമ്പോൾ തടയുന്നു — നിലവിൽ 14, `direction: down`, അതിനാൽ ഇത് കുറയാൻ മാത്രമേ കഴിയൂ (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | അതെ (ratchet)                               |
| `check:boundary`                  | `open-sse → src` coupling: engine-ൽ നിന്ന് app-ിലേക്കുള്ള ഫയൽ-ടു-ഫയൽ ഇറക്കുമതികളുടെ തനതായ എണ്ണം (`scripts/quality/measure-boundary.mjs`; edge list v4 core/module-split പരിഹാര ബാക്ക്ലോഗാണ്). Bare = ഉപദേശാത്മക റിപ്പോർട്ട് (`quality:boundary`-ന് സമാനം). `check:boundary:ratchet` (CI പ്രവർത്തിപ്പിക്കുന്നത്, `quality.yml` fast-gates ratchet loop-ലും ഉൾപ്പെട്ടിരിക്കുന്നു) `quality-baseline.json`-ലുള്ള `metrics.boundaryOpenSseToSrc` ceiling-നെക്കാൾ എണ്ണം കൂടുതലാകുമ്പോൾ തടയുന്നു — അളന്ന 771-ൽ seed ചെയ്തിരിക്കുന്നു, `direction: down`; `--update` ഇത് കുറയ്ക്കുകയേ ചെയ്യൂ; PR-കളിൽ base-relative (`--base-ref`, താഴെ കാണുക)                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | അതെ (ratchet)                               |
| `check:route-validation:t06`      | എല്ലാ റൂട്ടുകളിലും Zod schemas നിലവിലുണ്ടോ (Tier 6 നയം)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | അതെ                                         |
| `check:any-budget:t11`            | `@ts-expect-error // any` എണ്ണ ബജറ്റിനെ കവിയുന്നില്ല (Tier 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | അതെ                                         |
| `check:provider-consistency`      | `providers.ts`-ലുള്ള ഓരോ provider-നും `providerRegistry.ts`-ൽ പൊരുത്തപ്പെടുന്ന ഒരു എൻട്രിയുണ്ട് (അനുവദനപ്പട്ടികയ്ക്കുള്ളിൽ തിരിച്ചും ഇതേ നിബന്ധന ബാധകം)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | അതെ                                         |
| `check:model-lifecycle`           | പരിശോധിച്ച് ഉൾപ്പെടുത്തിയ lifecycle snapshot (#11503)-നുസരിച്ച് കൈകൊണ്ട് പരിപാലിക്കുന്ന മൂന്ന് routing പട്ടികകളും പൊരുത്തത്തിൽ തുടരുന്നു: `FITNESS_TABLE` (`taskFitness.ts`) വഴി `REGISTRY`-ക്ക് route ചെയ്യാനാകുന്ന വിരമിച്ച id-കൾക്ക് score നൽകുന്നില്ല; എല്ലാ `BUILT_IN_ALIASES` target-ുകളും `REGISTRY`-ൽ നിലവിലുണ്ട്, കൂടാതെ വിരമിച്ച-id snapshot-ൽ ഇല്ല; `REGISTRY`-ൽ ഇപ്പോഴും ഉള്ള എല്ലാ വിരമിച്ച id-കളും forward ചെയ്യപ്പെടുകയോ `allowedRetiredInCatalog`-ൽ പട്ടികപ്പെടുത്തുകയോ ചെയ്യുന്നു; കൂടാതെ `DEFAULT_DEGRADATION_MAP`-ലെ source-ുകളോ target-ുകളോ ആ snapshot-ൽ വിരമിച്ചതായി അടയാളപ്പെടുത്തിയിട്ടില്ല. ഒരു model നിലവിൽ live upstream വഴി നൽകപ്പെടുന്നുണ്ടെന്ന് ഇത് തെളിയിക്കുന്നില്ല. Offline — `config/quality/model-lifecycle.json`-നോട് താരതമ്യം ചെയ്യുന്നു; `npm run quality:refresh-model-lifecycle` ഉപയോഗിച്ച് ഇത് കൈകൊണ്ട് പുതുക്കുന്നു (network; CI-യിൽ ബന്ധിപ്പിച്ചിട്ടില്ല). `allowedRetiredInCatalog` ഒരു burn-down ratchet ആണ്: tracking issue ഉള്ളപ്പോൾ മാത്രം ഒരു എൻട്രി ചേർക്കുക.                                                                                            | അതെ                                         |
| `check:fetch-targets`             | client-side `src/`-ലുള്ള ഓരോ `fetch("/api/...")`-വും യഥാർത്ഥമായ ഒരു `route.ts`-ലേക്ക് resolve ചെയ്യുന്നു                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | അതെ                                         |
| `check:deps`                      | repo-യിലെ എല്ലാ `package.json` ഫയലുകളിലുമുള്ള `npm install` ചെയ്യാനാകുന്ന എല്ലാ deps-ുകളും `dependency-allowlist.json`-ൽ ഉൾപ്പെട്ടിരിക്കുന്നു; പുതിയ unpinned അല്ലെങ്കിൽ slopsquatted packages അടയാളപ്പെടുത്തുന്നു                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | അതെ                                         |
| `audit:deps`                      | സ്വതന്ത്രമായ അഞ്ച് lockfile-കളുടെയും (root, Electron, OpenCode plugins v1/v2, provider) npm audit. ഈ root-കളിലെ `package.json` അല്ലെങ്കിൽ `package-lock.json` മാറ്റുന്ന pull request-ുകളെയും എല്ലാ non-PR run-ുകളെയും (nightly Release-Green base-red തുറക്കുന്നു) High, critical advisories തടയും; മറ്റ് pull request-ുകൾക്ക് ഒരു മുന്നറിയിപ്പ് ലഭിക്കും. `config/quality/dependency-audit-exceptions.json`-ലുള്ള പരിശോധിച്ചും കാലഹരണപ്പെടുന്നവയുമായ exceptions (`check:vuln-ratchet`-നുമായി പങ്കിടുന്നു) dev-only package-ന്റെ പട്ടികപ്പെടുത്തിയ, non-critical advisories ഉൾക്കൊള്ളാം; താഴെയുള്ള "Dependency advisory exceptions" കാണുക. കാണാതായതോ പരാജയപ്പെട്ടതോ ആയ audit-ുകൾ INCOMPLETE ആയി കണക്കാക്കി തടയും. ഓരോ scope-ലെയും lock hash-ുകളും report-ുകളും സൂക്ഷിക്കുന്നു.                                                                                                                                                                                                                                                                                                                            | അതെ                                         |
| `check:lockfile`                  | `package-lock.json` ഇന്റഗ്രിറ്റി — https രജിസ്ട്രി, ഇന്റഗ്രിറ്റി ഹാഷുകൾ, ഹോസ്റ്റ് ഓവർറൈഡുകളൊന്നുമില്ല                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | അതെ                                         |
| `check:licenses`                  | പ്രൊഡക്ഷൻ ഡിപെൻഡൻസികൾക്കായുള്ള SPDX ലൈസൻസ് അനുവദനീയ പട്ടിക                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | അതെ                                         |
| `check:tracked-artifacts`         | ബിൽഡ് ആർട്ടിഫാക്റ്റുകളോ കമ്മിറ്റ് ചെയ്ത `node_modules` സിംലിങ്കുകളോ ഇല്ല (husky pre-commit-ലും പ്രവർത്തിക്കുന്നു; pre-push ഉദ്ദേശപൂർവ്വം ലഘുവാണ് — #6716)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | അതെ                                         |
| `check:ai-attribution`            | PR കമ്മിറ്റുകളിലോ ശീർഷകത്തിലോ ബോഡിയിലോ AI/bot `Co-Authored-By` ട്രെയിലറോ AI-ജനറേഷൻ ഫൂട്ടറോ ഇല്ല — Hard Rule #16 (`quality.yml`-ലെ PR→`release/**` fast-gates ലൂപ്പിൽ — event payload വായിക്കുന്നു, PR-കൾക്ക് പുറത്തു no-op — കൂടാതെ PR→`main`-നുള്ള `ci.yml` lint-ലെ PR-only ഘട്ടം; husky `commit-msg` ഹുക്കിലും; മനുഷ്യ സഹ-രചയിതാക്കൾ അനുവദനീയമാണ്; #14436)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `check:vitest-exclusions`         | ഓരോ Vitest ഒഴിവാക്കലും ഒരു tracking issue വ്യക്തമാക്കുകയും `config/quality/vitest-exclusions.json`-ൽ പ്രത്യക്ഷപ്പെടുകയും വേണം (#13204)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | അതെ                                         |
| `check:file-size`                 | സോഴ്സ് ഫയലുകൾ (`src/`, `open-sse/`, `electron/`, `bin/` എന്നിവയിലെ `.ts`/`.tsx`) `cap`-നുള്ളിലും ടെസ്റ്റ് ഫയലുകൾ (`*.test.ts(x)`) `testCap`-നുള്ളിലും തുടരണം; `file-size-baseline.json`-ൽ ഫ്രീസ് ചെയ്ത ഫയലുകൾ (`frozen` / `testFrozen`) രേഖപ്പെടുത്തിയ വലുപ്പത്തിന് മുകളിലേക്ക് വളരരുത്                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | അതെ                                         |
| `check:error-helper`              | executors/handlers-ലെ പിശക് പ്രതികരണങ്ങൾ `buildErrorBody()` / `sanitizeErrorMessage()` ഉപയോഗിക്കുന്നു (Hard Rule #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | അതെ                                         |
| `check:migration-numbering`       | മൈഗ്രേഷൻ ഫയൽ പേരുകൾ: പഴയ `001`–`241` ശ്രേണി മാറ്റമില്ലാതെ നിലനിർത്തിയിരിക്കുന്നു, പുതിയ ഫയലുകൾ `YYYYMMDDHHMMSS_<description>.sql` എന്ന രീതിയിലാണ്. PR base-നെതിരെ ഇത് നീക്കം ചെയ്ത മൈഗ്രേഷൻ, compatibility entry ഇല്ലാതെ പേരുമാറ്റിയ മൈഗ്രേഷൻ, കൂടാതെ ക്രമം തെറ്റിയതോ തിരുത്തിയതോ ആയ മൈഗ്രേഷൻ (അവയുടെ അന്തിമ schema commutate ചെയ്യാത്തത്) നിരസിക്കുന്നു. `src/lib/db/migrations/`-ന് കീഴിലുള്ള ഒരു ഫയൽ commit stage ചെയ്യുമ്പോൾ husky pre-commit hook-ലും ഇത് പ്രവർത്തിക്കുന്നു (പേരുകൾ, duplicates, frozen series എന്നിവ മാത്രം; base-ുമായുള്ള താരതമ്യം CI-യിൽ തുടരും — #20578)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `check:public-creds`              | `publicCreds.ts`-ന് പുറത്തായി literal OAuth `client_id`/`client_secret` അല്ലെങ്കിൽ Firebase Web കീകൾ അനുവദനീയമല്ല (Hard Rule #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | അതെ                                         |
| `check:db-rules`                  | `src/lib/db/` മൊഡ്യൂളുകൾക്ക് പുറത്തായി raw SQL അനുവദനീയമല്ല; `localDb.ts`-ൽ നിന്ന് barrel-imports അനുവദനീയമല്ല (Hard Rules #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | അതെ                                         |
| `check:known-symbols`             | dispatch tables-ൽ രജിസ്റ്റർ ചെയ്ത Provider executors, routing strategies, translators എന്നിവ ഡിസ്കിലുള്ള ഫയലുകളുമായി പൊരുത്തപ്പെടുന്നു — orphaned അല്ലെങ്കിൽ undeclared symbols ഒന്നും ഉണ്ടാകരുത്                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | അതെ                                         |
| `check:route-guard-membership`    | child process സൃഷ്ടിക്കുന്ന ഓരോ route-നും `isLocalOnlyPath()` വഴി വർഗീകരിച്ചിരിക്കണം (Hard Rules #15/#17)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | അതെ                                         |
| `check:test-discovery`            | റിപ്പോസിറ്ററിയിലെ എല്ലാ `*.test.ts` / `*.spec.ts` ഫയലുകളും കുറഞ്ഞത് ഒരു ടെസ്റ്റ് റണ്ണറെങ്കിലും ശേഖരിക്കുന്നു (`test-discovery-baseline.json`-ലെ orphan പട്ടികയ്ക്ക് ചുരുങ്ങാൻ മാത്രമേ കഴിയൂ എന്ന ratchet)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | അതെ                                         |
| `check:test-tla-order`            | `tests/unit`-ന് കീഴിലുള്ള ഒരു `node:test` ഫയലും ടെസ്റ്റ് രജിസ്റ്റർ ചെയ്ത ശേഷം top-level `await` എത്തി വീണ്ടും ടെസ്റ്റ് രജിസ്റ്റർ ചെയ്യരുത് (#18045; `test-tla-order-allowlist.json`-ന് ചുരുങ്ങാൻ മാത്രമേ കഴിയൂ എന്ന ratchet)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | അതെ                                         |
| `check:agent-skills-sync`         | ജനറേറ്റ് ചെയ്ത agent-skills artifacts അവയുടെ source catalog-ുമായി പൊരുത്തപ്പെടുന്നു (drift ഇല്ല). Release മോഡ് എല്ലാ skill-ുകളും പരിശോധിക്കുന്നു; ഒരു feature PR (`pr` മോഡ്) ജനറേറ്റ് ചെയ്ത ടെക്സ്റ്റ് തിരുത്തുന്ന skill-ുകൾ മാത്രം പരിശോധിക്കുന്നു — [ജനറേറ്റ് ചെയ്ത ഫയലുകളും derived baselines-ുകളും](#generated-files-and-derived-baselines-written-at-release) കാണുക                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `check:provider-asset-provenance` | Provider logos/assets-ന് രേഖപ്പെടുത്തിയ provenance entry ഉണ്ടായിരിക്കണം                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `lint:json`                       | JSON config ഫയലുകൾ parse ചെയ്യുകയും റിപ്പോ lint നിയമങ്ങൾ പാലിക്കുകയും ചെയ്യുന്നു                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `typecheck:core`                  | പിശകുകളില്ലാത്ത TypeScript compilation (advisory warnings മാത്രം)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | അതെ                                         |
| `typecheck:noimplicit:core`       | കർശനമായ `noImplicitAny` — ഭാവിയിലേക്കുള്ള തയ്യാറെടുപ്പ്; മുമ്പേ നിലവിലുണ്ടായിരുന്ന നിരവധി call site-ുകൾക്ക് ഇപ്പോഴും annotations ആവശ്യമാണ്                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | **ഉപദേശാത്മകം** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `src/app/(dashboard)/**` പരിധിയിലുള്ള `tsc` (#7033) — `typecheck:core`-ന്റെ തിരഞ്ഞെടുത്ത 27-ഫയൽ allowlist-ൽ dashboard TSX ഒന്നും ഉൾപ്പെടുന്നില്ല. കൂടാതെ `next.config.mjs` `ignoreBuildErrors: true` സജ്ജമാക്കുന്നതിനാൽ `next build` ഒരിക്കലും ഇതിന്റെ type-check നടത്തുന്നതുമില്ല; അതിനാൽ അവിടെയുള്ള orphaned-identifier regression-ുകൾ (#6625/#6909) CI-യ്ക്ക് അദൃശ്യമായിരുന്നു. ഓരോ ഫയലിനും/TS കോഡിനുമുള്ള ഉറച്ച count baseline-ുമായി (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols`-നുള്ളതുപോലെയുള്ള stale-enforcement pattern) വ്യത്യാസം പരിശോധിക്കുന്നു — baselined count-നെക്കാൾ കൂടുതലായ **പുതിയ** പിശകുകൾ മാത്രമേ gate പരാജയപ്പെടുത്തൂ; മുമ്പേ ഉണ്ടായിരുന്ന ഒരു പിശക് പരിഹരിച്ചാൽ `--update` ഉപയോഗിച്ച് ratchet down ചെയ്യുക.                                                                                                                                                                                                                                                                                                                                        | അതെ                                         |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`) വഴി മുഴുവൻ ആപ്പിനുമുള്ള production type check; `typecheck:core`-ന്റെ 27-ഫയൽ allowlist-വും dashboard gate-വും ഉൾക്കൊള്ളാത്ത പരിധിയാണിത്. `config/quality/build-typecheck-baseline.json`-വുമായി വ്യത്യാസം പരിശോധിക്കുന്നു; ഓരോ (file, code) എണ്ണത്തിലും പുതിയതോ വർധിച്ചതോ ആയ എണ്ണം gate പരാജയപ്പെടുത്തും, കുറഞ്ഞ എണ്ണം കണ്ടാൽ ratchet ചെയ്യാൻ ആവശ്യപ്പെടും. റണ്ണിൽ പുതിയതോ വർധിച്ചതോ ആയ pair ഉണ്ടെങ്കിൽ `--update` നിരസിക്കും; `--force-regressions` നൽകിയാൽ മാത്രമേ അനുവദിക്കൂ. പുതുതായി നിശ്ശബ്ദമാക്കിയ ഫയലും `--force-nocheck` നൽകിയില്ലെങ്കിൽ നിരസിക്കും. അതിനാൽ green ആക്കാൻ baseline വിപുലീകരിക്കുന്നതും സ്ഥിരമായ ഒരു silence അനുവദിക്കുന്നതും വേർതിരിച്ചുള്ള, ഉദ്ദേശപൂർവമായ രണ്ട് നടപടികളാണ്. ഒരു bare `--force` നിരസിക്കപ്പെടും. കൂടാതെ build scope-ൽ `@ts-nocheck` ഉപയോഗിക്കുന്നുണ്ടോ എന്നും `config/quality/ts-nocheck-baseline.json`-നുസരിച്ച് പരിശോധിക്കുന്നു, കാരണം ഇത് ഉപയോഗിക്കുന്ന ഒരു ഫയൽ diagnostics ഒന്നും റിപ്പോർട്ട് ചെയ്യില്ല; അല്ലാത്തപക്ഷം എല്ലാ gate-ുകൾക്കും അത് അദൃശ്യമായിരിക്കും. | അതെ                                         |

#### രണ്ട് typecheck പ്രോഗ്രാമുകൾ വ്യത്യസ്ത ഉത്തരങ്ങൾ നൽകുന്നു

`typecheck:core`-വും `check:build-typecheck`-വും വ്യത്യസ്ത options-ുകൾക്ക് കീഴിൽ വ്യത്യസ്ത
program-ുകൾ compile ചെയ്യുന്നു; അതിനാൽ ഒരേ ഫയൽ ഒന്നിൽ പിശകുകളില്ലാത്തതും മറ്റൊന്നിൽ
പിശകുകൾ നിറഞ്ഞതുമായിരിക്കാം.

`tsconfig.build.json` `"strict": false` സജ്ജമാക്കുന്നതിനാൽ `noImplicitAny` പ്രവർത്തനരഹിതമാണ്. Core
config കൂടുതൽ കർശനമായ options-ുകളോടെ തിരഞ്ഞെടുത്ത 27-ഫയൽ allowlist compile ചെയ്യുകയും ഓരോ
entry-യുടെയും import graph പിന്തുടരുകയും ചെയ്യുന്നു. അതിനാൽ build program-ൽ ഒരിക്കലും
പ്രത്യക്ഷപ്പെടാത്ത ഫയലുകളും അവിടെ പരിശോധിക്കപ്പെടുന്നു.

ഫയൽ typed ആണോ എന്ന് വിലയിരുത്തുമ്പോൾ ഇതിന്റെ ഫലം പ്രധാനമാണ്: **`check:build-typecheck`-ന്
കീഴിലുള്ള zero diagnostics എന്നത് zero എന്നല്ല അർത്ഥമാക്കുന്നത്**. 26
ഫയലുകളിൽ നിന്ന് `@ts-nocheck` നീക്കിയപ്പോൾ build program-ൽ അവയിൽ 23 എണ്ണം clean ആണെന്ന്
കണ്ടു; അവയിൽ പതിനാറ് ഫയലുകൾ strict program-ൽ ഏകദേശം 120 implicit-any പിശകുകൾ
വെളിപ്പെടുത്തി. ഒരു ഫയൽ clean ആണെന്ന് പറയുന്നതിന് മുമ്പ് രണ്ടും പരിശോധിക്കുക.

### Job: `quality-gate`

`lint`-ന് ശേഷം ഇത് പ്രവർത്തിക്കുന്നു (`lint` job-ന്റെ ESLint report ഇത് വായിക്കുന്നു); unit shard-ുകളോടും
`test-coverage`-യോടും സമാന്തരമായി പ്രവർത്തിക്കുന്നു: coverage പൂർത്തിയാകുന്നത് വരെ ഇത് കാത്തിരിക്കില്ല.
പരാജയപ്പെട്ടാൽ merge തടയും.

| സ്ക്രിപ്റ്റ്                 | സാധൂകരിക്കുന്നത്                                                                                                                                                                      | തടയുന്നത്                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `quality:collect`            | `quality-metrics.json` പുറപ്പെടുവിക്കുന്നു (lint ജോലിയുടെ റിപ്പോർട്ടിൽ നിന്നുള്ള ESLint മുന്നറിയിപ്പ്/പിശക് എണ്ണങ്ങൾ, OpenAPI, i18n UI കവറേജ്; ഈ ജോലിയിൽ കവറേജ് റിപ്പോർട്ട് ഇല്ല)     | അതെ (ratchet-ന്റെ upstream) |
| `quality:ratchet`            | `quality-baseline.json`-ലെ `coverage.*` ഒഴികെയുള്ള ഓരോ മെട്രിക്കും regress ചെയ്തിട്ടില്ല (`--allow-missing --except coverage.`; ESLint മുന്നറിയിപ്പുകൾ ≤ baseline)                    | അതെ                         |
| `check:duplication`          | കോഡ് duplication (jscpd@4) `quality-baseline.json`-ലെ baseline കവിയുന്നില്ല                                                                                                           | അതെ                         |
| `check:complexity`           | ഫയൽ-തല cyclomatic complexity cap കവിയുന്നില്ല (core ESLint `complexity` + `max-lines-per-function`)                                                                                   | അതെ                         |
| `check:cognitive-complexity` | Cognitive complexity ratchet (`eslint-plugin-sonarjs`) — വേർതിരിച്ചുള്ള ESLint pass; CI രണ്ടും ചേർത്ത് ഒറ്റ `check:complexity-ratchets` ഘട്ടമായി പ്രവർത്തിപ്പിക്കുന്നു                | അതെ                         |
| `check:dead-code`            | ഉപയോഗിക്കാത്ത exports / files ratchet (knip) baseline-നോട് താരതമ്യപ്പെടുത്തുമ്പോൾ regress ചെയ്യുന്നില്ല                                                                               | അതെ                         |
| `check:compression-budget`   | Compression benchmark budget — ഓരോ engine-ന്റെയും token-savings floor-ുകൾ regress ചെയ്യുന്നില്ല                                                                                       | അതെ                         |
| `check:type-coverage`        | Percent-typed ratchet (`type-coverage`) regress ചെയ്യുന്നില്ല; `typecheck:noimplicit:core`-നെ വലിയ തോതിൽ ഉൾക്കൊള്ളുന്നു                                                               | അതെ                         |
| `check:codeql-ratchet`       | തുറന്ന CodeQL alert എണ്ണം regress ചെയ്യുന്നില്ല (`gh api` വഴി വായിക്കുന്നു; token ഇല്ലെങ്കിൽ graceful-skip) — refresh cadence-നും manual trigger-നും താഴെയുള്ള "CodeQL ratchet" കാണുക | അതെ                         |
| `check:type-scale-ratchet`   | Kit type scale: 12 px-ൽ താഴെയുള്ള sizes-ഉം `font-bold`-ഉം `src/`-ൽ മാത്രം കുറയുന്നു (`typeScaleSubFloorSizes`, `typeScaleFontBold`); pre-commit hook-ലും ഉണ്ട്                        | അതെ                         |

#### കവറേജ് ratchet `test-coverage`-ൽ പ്രവർത്തിക്കുന്നു

`quality-baseline.json`-ലെ `coverage.*` മെട്രിക്കുകൾ `quality-gate`-ൽ വിലയിരുത്തുന്നില്ല. `test-coverage` ജോലി ("Coverage") അവയെ സ്വയം വിലയിരുത്തുന്നു, merged report (`coverage/coverage-summary.json`) നിർമ്മിക്കുന്ന ഘട്ടത്തിന് തൊട്ടുപിന്നാലെ:

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` prefix-ൽ ആരംഭിക്കുന്ന പേരുള്ള മെട്രിക്കുകൾ നിലനിർത്തുന്നു, `--except <prefix>`
  മറ്റെല്ലാ മെട്രിക്കുകളും നിലനിർത്തുന്നു (`scripts/quality/lib/metric-filter.mjs`). `--only coverage.`
  ഉപയോഗിക്കുമ്പോൾ collector കവറേജ് summary മാത്രം വായിക്കുന്നു: ESLint walk-ഉം lint
  artifact-ഉം ഇല്ല, അതിനാൽ `test-coverage` `lint`-നെ ആശ്രയിക്കുന്നില്ല.
- `test-coverage`-ലെ run കർശനമാണ്: അതിൽ `--allow-missing` ഇല്ല, അതിനാൽ റിപ്പോർട്ടിൽ ഉൾപ്പെടാത്ത baseline-ലെ
  ഒരു `coverage.*` മെട്രിക് ജോലി പരാജയപ്പെടുത്തും. baseline മെട്രിക് ഒന്നും തിരഞ്ഞെടുക്കാത്ത filter
  (prefix-ലെ typo) പൂജ്യം മെട്രിക്കുകളോടെ വിജയിക്കുന്നതിന് പകരം 2 എന്ന exit status നൽകും.
- baseline-ലെ ഓരോ മെട്രിക്കും രണ്ട് ജോലികളിൽ ഏതെങ്കിലും ഒന്നിൽ മാത്രം വിലയിരുത്തപ്പെടുന്നു;
  `tests/unit/build/quality-ratchet-coverage-split.test.mjs` baseline-ഉം `ci.yml`-ഉം വായിച്ച്
  രണ്ട് slices overlap ചെയ്യുകയോ ഒരു മെട്രിക് ഒഴിവാക്കുകയോ ചെയ്താൽ പരാജയപ്പെടുന്നു.

വിഭജിച്ചതിന്റെ കാരണം: കവറേജ് summary വായിക്കാൻ മാത്രം `quality-gate` മുമ്പ് `test-coverage` പൂർത്തിയാകുന്നത് വരെ
കാത്തിരിക്കേണ്ടിയിരുന്നു; ഇതുമൂലം മുഴുവൻ ജോലിയും CI critical path-ന്റെ അവസാനം എത്തിയിരുന്നു, കൂടാതെ അതിലെ
`--allow-missing` ഇല്ലാത്ത കവറേജ് റിപ്പോർട്ടിനെ skipped coverage ratchet ആക്കി മാറ്റിയിരുന്നു. deterministic ratchet-ുകൾ
ഇപ്പോൾ unit shards-ലോ coverage job-ലോ സംഭവിക്കുന്നതനുസരിച്ച് പ്രവർത്തിക്കുന്നു. കവറേജ് regression ഉണ്ടെങ്കിൽ
`test-coverage` ജോലി (check "Coverage") പരാജയപ്പെടും, ഇനി "Quality Ratchet" അല്ല.

#### Unit കവറേജ്: ഓരോ shard-നും merge ചെയ്തത്

ഓരോ `test-unit` shard-ഉം സ്വന്തം raw V8 coverage fold ചെയ്യുന്നു, കൂടാതെ `test-coverage` റിപ്പോർട്ട് നിർണ്ണയിക്കുന്ന
16 ഫലങ്ങളും fold ചെയ്യുന്നു. ഓരോ event-ലും (pull request, push, omni-queue candidate,
`merge_group`, dispatch):

- ഓരോ shard-ഉം raw V8 coverage ഉപയോഗിച്ച് suite പ്രവർത്തിപ്പിക്കുകയും, അത് seal ചെയ്യുകയും ചെയ്യുന്നു (`prepare-v8-coverage.mjs pack`),
  sealed artifact-നെ ഒരു partial aggregate ആയി fold ചെയ്യുകയും ചെയ്യുന്നു (`prepare-v8-coverage.mjs merge-shard`,
  admission, verification, fold എന്നിവയ്ക്കായി `prepare` ഉപയോഗിക്കുന്നതുപോലെ) കൂടാതെ അതിനെ
  `coverage-partial-<attempt>-<shard>` ആയി upload ചെയ്യുകയും ചെയ്യുന്നു. partial-ൽ അത് fold ചെയ്ത sealed raw manifest
  (`pack-manifest.json`, byte for byte) ഉൾപ്പെടുന്നു. വിജയിച്ച shard മറ്റൊന്നും upload ചെയ്യുന്നില്ല; പരാജയപ്പെട്ട shard
  ഇപ്പോഴും raw files `failed-unit-coverage-<attempt>-<shard>` ആയി upload ചെയ്യുന്നു;
- `test-coverage`, ഓരോ shard-ന്റെയും producer-നെ `select-v8-coverage.mjs <receipt> 16
partial` ഉപയോഗിച്ച് തിരഞ്ഞെടുക്കുന്നു (shard-ന്റെ ഏറ്റവും പുതിയ attempt, വിജയിച്ചിരിക്കുന്നത്, അതിന്റെ packaging, merge,
  upload ഘട്ടങ്ങൾ പൂർത്തിയായിരിക്കുന്നത്: സ്വന്തം receipt policy
  `v8-shard-partial-provenance-v1` പ്രകാരം raw artifacts പിന്തുടർന്ന നിയമം), ആ 16 partial-ുകളും artifact id ഉപയോഗിച്ച്
  download ചെയ്യുകയും, അവയെ fold ചെയ്യുകയും ചെയ്യുന്നു (`prepare-v8-coverage.mjs combine`), തുടർന്ന് മുകളിലെ thresholds-ഉം
  coverage ratchet-ഉം ഉപയോഗിച്ച് c8 report render ചെയ്യുന്നു.

ഇത് പരാജയപ്പെടുമ്പോൾ തുടർനടപടി നിർത്തുന്നു. ഭാഗിക ഫയൽ ഇല്ലാതിരിക്കുകയോ, മറ്റൊരു ശ്രമം, റൺ, അല്ലെങ്കിൽ കാൻഡിഡേറ്റിന്റേതായിരിക്കുകയോ, അതിൽ മാറ്റം വരുത്തിയിരിക്കുകയോ (അതിന്റെ പാക്ക് ചെയ്തതോ റോ ആയതോ ആയ ഹാഷ് മാറിയിരിക്കുകയോ), ഭാഗിക ഫയലിന്റെ പേരിലുള്ള ഒരു റോ ആർട്ടിഫാക്ട് ആയിരിക്കുകയോ, രസീത് തിരഞ്ഞെടുത്തവയിൽ ഒന്നല്ലാതിരിക്കുകയോ, മറ്റുള്ളവയിൽനിന്ന് വ്യത്യസ്തമായ ചെക്ക്ഔട്ട് റൂട്ടിന് കീഴിൽ ലയിപ്പിച്ചിരിക്കുകയോ, താൻ വഹിക്കുന്ന സീൽ ചെയ്ത മാനിഫെസ്റ്റിൽനിന്ന് വ്യത്യസ്തമായ റോ ഇൻപുട്ടുകളോ ബൈറ്റുകളോ കാൻഡിഡേറ്റ് സ്രോതസ്സുകളോ പ്രസ്താവിക്കുകയോ ചെയ്താൽ, c8 പ്രവർത്തിക്കുന്നതിന് മുമ്പ് `combine` ജോലി നിർത്തുന്നു. `prepare`, `merge-shard` എന്നിവ റോ ആർട്ടിഫാക്ടിന്റെ പേരിലുള്ള ഭാഗിക ഫയൽ നിരസിക്കുന്നു, കൂടാതെ പ്രതീക്ഷിക്കുന്ന ഓരോ ഷാർഡും ഇൻസ്ട്രുമെന്റുചെയ്ത കവറേജ് കൊണ്ടുവരണം. സീൽ ചെയ്ത മാനിഫെസ്റ്റിനെതിരായ പരിശോധന ഡിക്ലറേറ്റീവ് ആണ്: ഭാഗിക ഫയലും അത് വഹിക്കുന്ന മാനിഫെസ്റ്റും തമ്മിൽ യോജിക്കുന്നുവെന്ന് മാത്രമാണ് ഇത് തെളിയിക്കുന്നത്; ആ റോ ഫയലുകളിൽനിന്നാണ് ഭാഗിക ഫയൽ നിർമ്മിച്ചതെന്ന് ഇത് തെളിയിക്കുന്നില്ല. അതിനാൽ, പൊരുത്തപ്പെടുന്ന മാനിഫെസ്റ്റുമായി കൃത്രിമമായി നിർമ്മിച്ച് വീണ്ടും സീൽ ചെയ്ത ഭാഗിക ഫയൽ പരിശോധന കടന്നുപോകും; മുമ്പ് കൃത്രിമമായി നിർമ്മിച്ച റോ ആർട്ടിഫാക്ട് കടന്നുപോയതുപോലെ. `tests/unit/build/v8-shard-partials.test.mjs`, `tests/unit/build/v8-partial-selection.test.mjs` എന്നിവ നിരസിക്കലുകൾ ഉറപ്പിക്കുന്നു;
`tests/unit/build/ci-coverage-per-shard.test.mjs` വർക്ക്ഫ്ലോ ഉറപ്പിക്കുകയും അതിന്റെ ഘട്ടങ്ങൾ ആരംഭം മുതൽ അവസാനം വരെ പ്രവർത്തിപ്പിക്കുകയും ചെയ്യുന്നു.

യഥാർഥ റൺകളിൽ (46251359087, 46277472990) അളന്നപ്പോൾ: ഒരു ഭാഗിക ഫയലിന് 25–29 MB വലുപ്പമുണ്ട്, ഷാർഡിന്റെ റോ ആർട്ടിഫാക്ടിന് 2.6–2.8 GB ആയിരുന്നു. ഒരു ഷാർഡ് 40–70 s അധികം എടുക്കുന്നു: `merge-shard` 55–90 s എടുക്കുമ്പോൾ, അത് മാറ്റിസ്ഥാപിച്ച റോ അപ്ലോഡിന് 15–26 s മാത്രമാണ് എടുത്തിരുന്നത്. മെർജ് ഉൾപ്പെടെ അളന്നതിൽ ഏറ്റവും മന്ദഗതിയിലുള്ള ഷാർഡ് 27.8 മിനിറ്റ് എടുത്തു; എല്ലാ ഇവന്റുകളിലും `test-unit`-ന്റെ 35 മിനിറ്റ് പരിധിയേക്കാൾ ഏകദേശം 7 മിനിറ്റ് കുറവ്. മെർജ് ഘട്ടത്തിന് രണ്ട് പരിധികളുണ്ട്. അതിനാൽ മെർജ് തങ്ങി നിൽക്കുകയാണെങ്കിൽ ഘട്ടം പരാജയപ്പെടുകയും ഷാർഡ് അതിന്റെ റോ ഫയലുകൾ നിലനിർത്തുകയും ചെയ്യും: ജോലി ഷെല്ലിനുള്ളിൽ കമാൻഡ് `timeout --kill-after=30s 300`-ന്റെ കീഴിൽ പ്രവർത്തിക്കുന്നു, കൂടാതെ ഘട്ടത്തിന്റെ 6-മിനിറ്റ് `timeout-minutes` റണ്ണർ ഏജന്റിന്റെ അവസാന സുരക്ഷാ പരിധിയായി തുടരും. ഷാർഡ് 3, കാൻഡിഡേറ്റ് b156-ൽ തങ്ങി നിന്നപ്പോൾ ഏജന്റിന്റെ പരിധി മാത്രം പ്രവർത്തിച്ചില്ല (ജോലി 142010779551, ജോലി പരിധിയായ 30 മിനിറ്റിന് ശേഷം റദ്ദാക്കി). ഓരോ V8 ഐസൊലേറ്റിനും അതിന്റെ ഹീപ്പ് 2048 MB ആണ്: പ്രധാന ത്രെഡും പരമാവധി 4 പരിശോധനാ ത്രെഡുകളും റണ്ണറിന്റെ 16 GB-യ്ക്കുള്ളിൽ തന്നെ തുടരുന്നു; ഓരോന്നിനും 8192 MB അനുവദിച്ചാൽ ആകെ 40 GB ആവുമായിരുന്നു. സമയം `test-coverage`-ൽ തിരിച്ചുകിട്ടുന്നു: ഇത് ഇനി റോ ആർട്ടിഫാക്ടുകൾ ഡൗൺലോഡ് ചെയ്യുന്നില്ല (126–259 s; 21.8 GB റോ ഫയലുകൾക്ക് പകരം 211 MB ഭാഗിക ഫയലുകൾ), ഇനി ആദ്യം റണ്ണർ ഡിസ്ക് ഒഴിവാക്കുന്നില്ല (52–147 s; ആ ഘട്ടം പ്രവർത്തിക്കുന്നതിന് മുമ്പ് ഒരു ഹോസ്റ്റഡ് റണ്ണറിൽ 87 GB സ്വതന്ത്രമായിരുന്നു), കൂടാതെ ഇനി റോ ഫോൾഡ് പ്രവർത്തിപ്പിക്കുന്നില്ല; അതിൽ Merge + report + gate 711–764 s എടുത്തിരുന്നു. `combine` 26–29 s എടുത്തു.

**അക്കങ്ങളിൽ ഒരു മാറ്റം.** ഓരോ ഷാർഡിലെയും ഫോൾഡ് എല്ലാ റോ ഇൻപുട്ടുകളുടെയും പൂർണ്ണ ഫോൾഡുമായി ഓരോ ഫംഗ്ഷന്റെയും ഓരോ ഓഫ്സെറ്റിലുമുള്ള എക്സിക്യൂഷൻ എണ്ണത്തിൽ യോജിക്കുന്നു (ആ റൺയിൽ 87,079 ഫംഗ്ഷനുകൾ താരതമ്യം ചെയ്തു, ഒന്നിനും വ്യത്യസ്ത എണ്ണമില്ല), അതുപോലെ സ്റ്റേറ്റ്മെന്റുകൾ, ലൈനുകൾ, ഫംഗ്ഷനുകൾ എന്നിവയിലും യോജിക്കുന്നു; അവ ഒരേപോലെയായിരുന്നു. എന്നാൽ സമീപസ്ഥ റേഞ്ചുകൾ എങ്ങനെ നെസ്റ്റുചെയ്യപ്പെടുന്നു എന്നതിൽ ഇത് യോജിക്കുന്നില്ല: ഓരോ ഘട്ടത്തിലും ഒരേ എണ്ണമുള്ള സമീപസ്ഥ റേഞ്ചുകളെ മെർജ് ലൈബ്രറി ചേർക്കുന്നു. അതിനാൽ സാമ്പിളുകൾ തമ്മിൽ കൂടിച്ചേരുന്ന ക്രമത്തെ ആശ്രയിച്ചാണ് നെസ്റ്റിംഗ് മാറുന്നത്, കൂടാതെ c8 ഓരോ റേഞ്ചിനും ഒരു ബ്രാഞ്ച് എണ്ണുന്നു. ആ റൺയിൽ ഓരോ ഷാർഡിലെയും ഫോൾഡ് 1,360 കൂടുതൽ കവർ ചെയ്ത ബ്രാഞ്ചുകളും ആകെ 1,359 കൂടുതൽ ബ്രാഞ്ചുകളും എണ്ണി: 84.86% എന്നത് 84.93% ആയി (+0.07 പോയിന്റ്) മാറി. ഇത് ശബ്ദമല്ല, രീതിയിലുണ്ടായ ഒരുതവണത്തെ മാറ്റമാണ്: പൂർണ്ണ ഫോൾഡിന്റെ അതേ ഇൻപുട്ടുകളുടെ ക്രമം മാറ്റിയപ്പോൾ, 159 റോ ഫയലുകളുടെ സാമ്പിളിൽ 10,838 എണ്ണത്തിൽ ബ്രാഞ്ച് എണ്ണം പരമാവധി 5 മാത്രമാണ് മാറിയത്. ഇതിന്റെ പേരിൽ കവറേജ് റാച്ചറ്റ് മാറുന്നില്ല: `coverage.branches` (ബേസ്ലൈൻ 65.08, ദിശ ഉയരുന്നത്) കുറവ് സംഭവിച്ചാൽ മാത്രമേ പരാജയപ്പെടൂ, കൂടാതെ `_policy.requireTighten` `false` ആയിരിക്കുമ്പോൾ (`--require-tighten` velocity ഘട്ടത്തിൽ ഉപദേശാത്മകമാണ്). ബേസ്ലൈൻ റിലീസ് വീണ്ടും അളക്കുന്നതാണ്; ഈ മാറ്റം അത് അളക്കുന്നില്ല.

**സ്വിച്ച് എങ്ങനെ തീരുമാനിച്ചു.** സ്വിച്ച് ചെയ്യുന്നതുവരെ, ഓരോ ഷാർഡിലെയും മെർജ് പുൾ റിക്വസ്റ്റുകളിൽ പൂർണ്ണ ഫോൾഡിന് സമീപം ഷാഡോ മോഡിൽ പ്രവർത്തിച്ചു, കൂടാതെ `scripts/ci/compare-v8-coverage-shadow.mjs` രണ്ടിനെയും താരതമ്യം ചെയ്തു (`coverage-shadow-compare` ആർട്ടിഫാക്ട് 14 ദിവസം സൂക്ഷിച്ചു). അതിലെ `acceptable` ഫലത്തിനും ബ്രാഞ്ച് ആകെ എണ്ണങ്ങൾ അളന്ന ക്രമ-ശബ്ദ പരിധിക്കുള്ളിൽ (റഫറൻസിന്റെ 0.05%) തുടരണമെന്ന് ആവശ്യമായിരുന്നു. മുകളിലെ നെസ്റ്റിംഗ് വ്യത്യാസം നിർമ്മാണപരമായി തന്നെ ആ പരിധി മറികടക്കുന്നതിനാൽ, സ്വിച്ചിന്റെ മാനദണ്ഡം `equivalent` ആണ്: അതേ ഇൻപുട്ടുകൾ, സ്ക്രിപ്റ്റുകൾ, ഫംഗ്ഷനുകൾ, സോഴ്സ് മാപ്പുകൾ; ഓരോ ഓഫ്സെറ്റിലുമുള്ള അതേ എണ്ണം; സ്റ്റേറ്റ്മെന്റുകൾ, ലൈനുകൾ, ഫംഗ്ഷനുകൾ എന്നിവ ഒരേപോലെ. പൂർണ്ണ ഫോൾഡ്
(`prepare`, kind പേരിടാത്തപ്പോൾ `select-v8-coverage.mjs` ഇപ്പോഴും നൽകുന്നത്), താരതമ്യം എന്നിവ പ്രാദേശിക ഉപയോഗത്തിനായി തുടരും: അതേ സീൽ ചെയ്ത റോ ആർട്ടിഫാക്ടുകൾ രണ്ട് രീതിയിലും ഫോൾഡ് ചെയ്ത് താരതമ്യം ചെയ്യുക.

**അറിയപ്പെടുന്ന പരിധി.** ഒരു ഭാഗിക ഫയലും ട്രാൻസ്ഫോം തെളിവ് വഹിക്കുന്നില്ല. അതിനാൽ ഒരു സ്രോതസ്സിന്റെ ഒരു ഷാർഡിലെ ലേഔട്ട് മറ്റൊരു ഷാർഡിലേക്കായി `combine` പ്രൊജക്റ്റ് ചെയ്യാൻ കഴിയില്ല: വ്യത്യസ്ത ചെക്ക്ഔട്ട് റൂട്ടുകൾക്ക് കീഴിൽ മെർജ് ചെയ്ത ഭാഗിക ഫയലുകൾ ഇത് തുടക്കത്തിൽ തന്നെ നിരസിക്കുന്നു (`partial-checkout-roots-differ`). ഹോസ്റ്റഡ് റണ്ണറുകൾ ഒരു പാതയ്ക്ക് കീഴിലാണ് ചെക്ക്ഔട്ട് ചെയ്യുന്നത്, അതിനാൽ അവിടെയുള്ള ഷാർഡുകൾ ഒരിക്കലും വ്യത്യസ്തമാകില്ല. ഒരു പുൾ റിക്വസ്റ്റിന്റെ ടെസ്റ്റ് ഷാർഡുകളെ സെൽഫ്-ഹോസ്റ്റഡ് സ്ലോട്ടുകളിലേക്ക് അയക്കുന്ന റിപ്പോസിറ്ററി വേരിയബിൾ (2026-10-28 മുതൽ ഓഫാണ്) അവയെ വ്യത്യസ്ത പാതകൾക്ക് കീഴിൽ പ്രവർത്തിപ്പിക്കുന്നു: ഇത് ഓണാക്കിയാൽ, അത്തരത്തിലുള്ള ഓരോ പുൾ റിക്വസ്റ്റിന്റെയും Coverage ജോലി, ഭാഗിക ഫയലുകളിൽ ആ തെളിവ് ഉൾപ്പെടുന്നതുവരെ, ആ നിരസിക്കലോടെ പരാജയപ്പെടും (`docs/ops/RUNNER_BOX.md`).

എക്സിക്യൂഷൻ എണ്ണങ്ങളിൽ മാറ്റമുണ്ടാക്കുമെന്ന് അറിയാവുന്ന ഒരു സാഹചര്യമുണ്ട്: ബ്ലോക്ക് വിശദാംശങ്ങളില്ലാത്ത, എണ്ണം വഹിക്കുന്ന ഫംഗ്ഷൻ-തല സാമ്പിൾ. ബ്ലോക്ക് വിശദാംശങ്ങളില്ലാത്ത ഫംഗ്ഷനുകൾ ഒരിക്കലും പ്രവർത്തിച്ചിട്ടില്ലെങ്കിൽ മാത്രമാണ് V8 റിപ്പോർട്ട് ചെയ്യുന്നത്, കൂടാതെ 171 ആയിരം യഥാർഥ ഫംഗ്ഷൻ സാമ്പിളുകളിൽ എണ്ണമുള്ള ഒന്നും പ്രത്യക്ഷപ്പെട്ടില്ല. ഇൻക്രിമെന്റൽ മെർജ് അത്തരത്തിലുള്ള ആദ്യ രണ്ട് സാമ്പിളുകളുടെ എണ്ണത്തിൽ ആദ്യത്തേതിന്റെ എണ്ണം നിലനിർത്തും; അതിനാൽ ഏത് സാമ്പിളുകളാണ് ആദ്യം കൂടിച്ചേരുന്നത് എന്നതിനെ ആശ്രയിച്ചായിരിക്കും ഫലം.

### ജോലി: `quality-extended`

ജോലി-തലത്തിൽ `continue-on-error` ഇല്ലാത്ത മിശ്ര ജോലി: `--ratchet` പാസാക്കുന്ന ഒരു ഘട്ടം `quality-baseline.json`-നോടുള്ള അളന്ന റിഗ്രഷൻ സംഭവിച്ചാൽ ജോലി പരാജയപ്പെടുത്തും. `check:circular-deps`-ഉം സ്കാനർ ഇൻസ്റ്റാൾ ഘട്ടവും മാത്രമാണ് ഉപദേശാത്മകമായത് (ഘട്ടതലത്തിൽ `continue-on-error: true`). ബാഹ്യ സ്കാനറുകൾ `gh release download` ഉപയോഗിച്ച് ഇൻസ്റ്റാൾ ചെയ്യുന്നു; gitleaks ഇല്ലാത്തപ്പോൾ `check:secrets` സ്വയം ഒഴിവാക്കി (exit 0) പോകുന്നു, അതേസമയം അവയുടെ അളവ് ലഭ്യമല്ലെങ്കിൽ `check:vuln-ratchet`, `check:workflows`, `check:openapi-breaking` എന്നിവ പരാജയപ്പെടുമ്പോൾ തുടർനടപടി നിർത്തുന്നു.

| Script                   | സാധുത പരിശോധിക്കുന്നത്                                                                                                                                                                                                                                                           | തടയൽ                                          |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `check:circular-deps`    | പരസ്പരാശ്രിതത്വങ്ങളൊന്നുമില്ല (dpdm)                                                                                                                                                                                                                                             | **ഉപദേശാത്മകം**                               |
| `check:bundle-size`      | ബണ്ടിൽ വലുപ്പം പരിധി കവിയുന്നില്ല; അളക്കാനാകാത്ത വലുപ്പവും പരാജയപ്പെടും                                                                                                                                                                                                          | **--ratchet ഉപയോഗിച്ച് തടയൽ**                 |
| `check:secrets`          | രഹസ്യങ്ങൾ സ്കാൻ ചെയ്യുന്നു (gitleaks) — ബൈനറി ലഭ്യമല്ലെങ്കിൽ ഒഴിവാക്കും                                                                                                                                                                                                          | **--ratchet ഉപയോഗിച്ച് തടയൽ**                 |
| `check:vuln-ratchet`     | ഡിപെൻഡൻസി ദുർബലതകൾ (osv-scanner) മോശമാകുന്നില്ല — അളക്കാൻ കഴിഞ്ഞില്ലെങ്കിൽ `--ratchet` INCOMPLETE ആയി പരാജയപ്പെടും (exit 2)                                                                                                                                                      | **--ratchet ഉപയോഗിച്ച് തടയൽ**                 |
| `check:workflows`        | വർക്ക്ഫ്ലോ ലിന്റ് (actionlint + zizmor); സ്കാനറുകൾ ഇല്ലാതിരിക്കുകയോ തകരാറിലായിരിക്കുകയോ, റിപ്പോർട്ടുകൾ അസാധുവായിരിക്കുകയോ, ratchet അടിസ്ഥാനരേഖ ഇല്ലാതിരിക്കുകയോ ചെയ്താൽ INCOMPLETE ആയി പരാജയപ്പെടും. സാധുവായ കണ്ടെത്തലുകൾ തിരഞ്ഞെടുത്ത strict/advisory/ratchet നയത്തെ പിന്തുടരും | നിർവഹണം ആവശ്യമാണ്; CI-യിൽ zizmor ratchet തടയൽ |
| `check:openapi-breaking` | പിൻ ചെയ്ത ഇവന്റ് കമ്മിറ്റുകൾക്കെതിരായ പൊതുവായ API കരാർ (PR merge-base, push-നു മുമ്പുള്ളത്, merge-group base; scheduled/manual checkout-ൽ ആദ്യ parent); ആവശ്യമായ അളക്കൽ പരാജയപ്പെടുമ്പോൾ അടച്ച നിലയിൽ പരാജയപ്പെടും                                                               | **--ratchet ഉപയോഗിച്ച് തടയൽ**                 |

### Job: `docs-sync-strict`

അംഗീകരിക്കപ്പെട്ട `main` അല്ലെങ്കിൽ `release/**` PR-കളിലെ ഡോക്യുമെന്റ് അല്ലെങ്കിൽ കോഡ് മാറ്റങ്ങൾക്ക് ഇത് പ്രവർത്തിക്കും. പരാജയപ്പെട്ടാൽ ലയനം തടയും.  
`quality.yml`-ലെ `docs-gates` job ഈ മാറ്റങ്ങൾക്കായി `check:docs-all`-ഉം പ്രവർത്തിപ്പിക്കും.

| Script                         | സാധുത പരിശോധിക്കുന്നത്                                                                                                                                                                   | തടയൽ                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `check:docs-all`               | താഴെയുള്ള 6 ഉപ-ഗേറ്റുകൾ ക്രമാനുസൃതമായി പ്രവർത്തിപ്പിക്കുന്ന മെറ്റാ-ഗേറ്റ്                                                                                                                | അതെ                               |
| ↳ `check:docs-sync`            | CHANGELOG, OpenAPI പതിപ്പ് ഏകോപനം, PR-ൽ root തിരുത്തുമ്പോൾ കർശനമായ `llm.txt` മിററുകൾ, release മോഡിലെ പൂർണ്ണ മിറർ പരിശോധനകൾ                                                               | അതെ                               |
| ↳ `check:docs-counts`          | പ്രോസിലുള്ള എണ്ണങ്ങൾ (provider എണ്ണം, migration എണ്ണം തുടങ്ങിയവ). രണ്ട് മോഡുകൾ: feature PR-കളിൽ `pr`, മറ്റിടങ്ങളിൽ `release` — താഴെയുള്ള "ഉത്ഭവിച്ച മൂല്യങ്ങൾ" കാണുക                     | അതെ                               |
| ↳ `check:env-doc-sync`         | `.env.example`-ലെ എല്ലാ env var-കളും docs പട്ടികയിൽ രേഖപ്പെടുത്തിയിട്ടുണ്ടെന്നും തിരിച്ചും ഉറപ്പാക്കുന്നു                                                                                | അതെ                               |
| ↳ `check:deprecated-versions`  | OmniRoute-നു വ്യക്തമായി ആപാദിച്ച പതിപ്പുകൾ ഫ്ലാഗ് ചെയ്യുന്നു (3.6.x-ഉം അതിന് മുമ്പുള്ളവയും). തീയതികൾ അവഗണിക്കുന്നു.                                                                      | `--strict` ഉപയോഗിക്കുമ്പോൾ മാത്രം |
| ↳ `check:doc-links`            | docs-ലെ ആന്തരിക markdown ലിങ്കുകൾ യഥാർത്ഥ ഫയലുകളിലേക്ക് പരിഹരിക്കപ്പെടുന്നുവെന്ന് ഉറപ്പാക്കുന്നു (`[text]`/`(path)` രൂപം)                                                                | അതെ                               |
| ↳ `check:fabricated-docs`      | docs-ൽ പരാമർശിച്ചിരിക്കുന്ന routes, env vars, CLI commands, hook names, file paths എന്നിവ codebase-ൽ നിലവിലുണ്ടെന്ന് ഉറപ്പാക്കുന്നു. `--strict` വഴി കർശന ഗേറ്റ്; flag ഇല്ലാതെ soft-fail. | CI-യിൽ `--strict` വഴി അതെ         |
| `check:cli-i18n`               | CLI `t()` keys `bin/cli/locales/en.json`-ൽ നിലവിലുണ്ടെന്ന് ഉറപ്പാക്കുന്നു (രണ്ട് മോഡുകളിലും); release മോഡിൽ മാത്രം pt-BR / zh-CN / zh-TW-യ്ക്ക് `en.json`-നോടുള്ള സമതുല്യത               | അതെ                               |
| `check:openapi-coverage`       | OpenAPI spec യഥാർത്ഥ routes-ന്റെ ratchet ചെയ്ത കുറഞ്ഞ പരിധിയെങ്കിലും ഉൾക്കൊള്ളുന്നു                                                                                                      | അതെ                               |
| `check:openapi-security-tiers` | `openapi.yaml`-ലെ security tier annotations `routeGuard.ts` വർഗ്ഗീകരണങ്ങളുമായി പൊരുത്തപ്പെടുന്നു                                                                                         | **ഉപദേശാത്മകം**                   |
| `check:openapi-routes`         | `openapi.yaml`-ലെ എല്ലാ paths-ഉം യഥാർത്ഥ `route.ts`-ലേക്ക് പരിഹരിക്കപ്പെടുന്നു (ഭാവനാപരമായ ഉള്ളടക്കം തടയൽ)                                                                               | അതെ                               |
| `check:docs-symbols`           | `docs/**/*.md`-ലെ എല്ലാ `/api/...` references-ഉം യഥാർത്ഥ `route.ts`-ലേക്ക് പരിഹരിക്കപ്പെടുന്നു (ഭാവനാപരമായ ഉള്ളടക്കം തടയൽ)                                                               | അതെ                               |
| `i18n translation drift`       | `docs/i18n/**` മിററുകളും `.i18n-state.json`-ഉം തമ്മിലുള്ള വ്യത്യാസം — PR-കളിൽ ഉപദേശാത്മകം (translation wave മിററുകൾ പുതുക്കും), push-ലും nightly-ലും കർശനം                               | PR-കളിൽ **ഉപദേശാത്മകം**           |

#### Translation mirrors ഉത്ഭവിച്ച ഫയലുകളാണ് (PR മോഡ് vs release മോഡ്)

വിവർത്തന തരംഗം (`docs/i18n-*` / `chore/i18n-*`, ഷെഡ്യൂൾ ചെയ്ത
`i18n-mirror-refresh.yml` ഉൾപ്പെടെ), കൂടാതെ റിലീസ് റിഫ്രെഷും വിവർത്തനം ചെയ്ത മിററുകളും `.i18n-state.json`-ഉം വീണ്ടും എഴുതുന്നു.
റൂട്ട് `llm.txt` മാറ്റുന്ന ഫീച്ചർ PR-കൾ അതിന്റെ മെക്കാനിക്കൽ പകർപ്പുകളും കമ്മിറ്റ് ചെയ്യുന്നു. മിറർ ഗേറ്റുകൾ അവയുടെ മോഡ്
`--mode=pr|release`, `OMNIROUTE_GATE_MODE`, തുടർന്ന് Actions ഇവന്റ് എന്ന ക്രമത്തിൽ
`scripts/check/lib/gateMode.mjs` വഴി പരിഹരിക്കുന്നു. ലോക്കൽ റൺകൾ ഡിഫോൾട്ടായി `release` ആണ്.

- `check:docs-sync` എല്ലാ പരിശോധനകളും റിലീസ് മോഡിൽ പ്രവർത്തിപ്പിക്കുന്നു. PR മോഡ് package.json/OpenAPI
  പതിപ്പുകളും റൂട്ട് CHANGELOG തലക്കെട്ടുകളും superseded ഡോക്യുമെന്റുകളും പരിശോധിക്കുന്നു. `config/quality/derived-paths/*.json`-ൽ
  വിവർത്തന എഴുത്തുകാരനായി പ്രഖ്യാപിച്ചിരിക്കുന്ന head branch രണ്ട് മിറർ പരിശോധനകളും കർശനമായി പ്രവർത്തിപ്പിക്കുന്നു. `llm.txt`-ലോ അതിന്റെ
  പകർപ്പുകളിലോ മാറ്റം വരുത്തുന്ന PR കർശനമായ `llm.txt` പരിശോധന പ്രവർത്തിപ്പിക്കുന്നു; വിവർത്തനം ചെയ്ത CHANGELOG
  മിററുകളിൽ മാറ്റം വരുത്തുന്ന PR കർശനമായ CHANGELOG പരിശോധന പ്രവർത്തിപ്പിക്കുന്നു. രണ്ട് docs ജോലികളും diff base ആയി Actions PR
  merge commit-ന്റെ ആദ്യ parent ഉപയോഗിക്കുന്നു. ഒരു PR റൂട്ട് `llm.txt` മാറ്റുമ്പോൾ,
  `node scripts/i18n/sync-llm-mirrors.mjs` പ്രവർത്തിപ്പിച്ച് അതിന്റെ ഔട്ട്പുട്ട് റൂട്ട് മാറ്റത്തോടൊപ്പം കമ്മിറ്റ് ചെയ്യുക. മറ്റ്
  PR-കൾക്കായി, എല്ലാ മിററുകളും നിലവിലുണ്ടെങ്കിൽ consistency പരിശോധന inherited `llm.txt` drift സഹിക്കുന്നു,
  അതിന്റെ `---` separator നിലനിർത്തുകയും റൂട്ട് body അല്ലെങ്കിൽ മിക്ക മിററുകളും പങ്കിടുന്ന body വഹിക്കുകയും ചെയ്യുന്നു.
- `check:pr-derived-paths` റൂട്ട് `llm.txt` മാറ്റത്തോടൊപ്പം ഈ മെക്കാനിക്കൽ പകർപ്പുകൾ അനുവദിക്കുന്നു; കമ്മിറ്റ് ചെയ്ത പകർപ്പുകൾ base പതിപ്പുകളിൽ നിന്നുള്ള
  copier output-നുമായി, അവയുടെ locale headers ഉൾപ്പെടെ, പൊരുത്തപ്പെടണം. മറ്റ് വിവർത്തനങ്ങൾ നിലവിലുള്ള derived-family
  നിയമങ്ങൾ പിന്തുടരുന്നു.
- pre-commit hook `check-docs-sync.mjs --mode=pr` പ്രവർത്തിപ്പിക്കുന്നു, കാരണം സാധാരണ ലോക്കൽ റൺ ഡിഫോൾട്ടായി
  release mode ഉപയോഗിക്കും; base-ൽ നിന്ന് പാരമ്പര്യമായി ലഭിച്ച stale mirror വിവർത്തന തരംഗം പ്രവർത്തിക്കുന്നതുവരെ തുടർന്നുള്ള എല്ലാ commit-ുകളും
  തടയും. Husky hook നടത്തുന്ന mode-aware gate റൺകൾക്കും ഇതേ നിയമം ബാധകം; hook `--mode=pr` കൈമാറുകയും release-mode റൺകൾ
  കർശനമായ verdict നൽകുകയും ചെയ്യുന്നു.
- Mirror-content unit tests (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`,
  `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`,
  `docs/*-locales`) — release mode എല്ലാ locale-കളും ഉറപ്പാക്കുന്നു. PR mode `.i18n-state.json` അനുസരിച്ച് English source-നോട്
  നിലവിൽ പൊരുത്തപ്പെടുന്ന മിററുകൾ മാത്രം ഉറപ്പാക്കുന്നു (മുഴുവൻ ഫയലിന്റെ hash, അല്ലെങ്കിൽ test pin ചെയ്യുന്ന section-ന്റെ
  രേഖപ്പെടുത്തിയ section hash) കൂടാതെ stale മിററുകൾ ഒരു കാരണത്തോടൊപ്പം ഒഴിവാക്കുന്നു. `target_hash` provenance പരിശോധനകൾ
  രണ്ട് മോഡുകളിലും എല്ലാ locale-കൾക്കും പ്രവർത്തിക്കുന്നു. Freshness ഓരോ `## ` section-നുമാണ്; unit `run-translation.mjs` hash ചെയ്യുന്നു;
  നീളമുള്ള ഒരു section (ഈ ഫയലിന്റെ gate inventory അതിന്റെ ഏകദേശം പകുതിയാണ്) അതിൽ വരുത്തുന്ന ഏതു തിരുത്തലും ആ മിററുകളെ stale ആക്കും,
  അടുത്ത തരംഗം വരുന്നതുവരെ അവയുടെ PR-mode assertions ഒഴിവാക്കപ്പെടും. English source-ൽ ഇനി ഇല്ലാത്ത anchor മുഴുവൻ ഫയൽ
  താരതമ്യത്തിലേക്ക് fallback ചെയ്യും.
- `i18n translation drift` — PR-കളിൽ advisory, push, nightly, release cut എന്നിവയിൽ strict; അതിനാൽ stale mirror
  ഒരു റിലീസിൽ ship ചെയ്യാൻ കഴിയില്ല.

`scripts/i18n/sync-llm-mirrors.mjs` (`syncLlmMirrors()` ആയും export ചെയ്തിരിക്കുന്നു, `--dry-run` സഹിതം)
source മാറ്റുന്ന PR-ൽ `llm.txt` മിററുകൾ വീണ്ടും എഴുതുന്നു. റിലീസ് റിഫ്രെഷും വിവർത്തന തരംഗവും ഷെഡ്യൂൾ ചെയ്ത `i18n-mirror-refresh.yml`-ഉം
ഇത് പ്രവർത്തിപ്പിക്കുന്നു. ഷെഡ്യൂൾ ചെയ്ത refresh dry run ഉപയോഗിച്ച് inherited drift കണ്ടെത്തുകയും `check:docs-all`-ന് മുമ്പ് പകർപ്പുകൾ
sync ചെയ്യുകയും ചെയ്യുന്നു.

`docs/diagrams/`-ലുള്ള പന്ത്രണ്ട് README SVG-കൾ generated ആണ് (`scripts/docs/gen-readme-<name>.mjs`;
`npm run docs:readme-diagrams` അവയെല്ലാം വീണ്ടും generate ചെയ്യുന്നു). ഓരോന്നിനും ഒരു byte-compare unit test
(`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) ഉണ്ട്; release mode-ൽ കമ്മിറ്റ് ചെയ്ത ഫയൽ stale ആണെങ്കിൽ അത് പരാജയപ്പെടും;
PR-ൽ, `check:generated-artifacts` PR തിരുത്തുന്ന SVG-യെ വിലയിരുത്തുകയും base-യുടെ drift release refresh-നായി മാറ്റിവയ്ക്കുകയും ചെയ്യുന്നു
([Generated files and derived baselines written at release](#generated-files-and-derived-baselines-written-at-release) കാണുക) — കൂടാതെ
`check:docs-counts` അവയുടെ `<text>` nodes-ൽ നിന്ന് canonical numbers വായിക്കുന്നു — അതുകൊണ്ടാണ് outlining step എല്ലാ outlined string-ുകളും
ഫയലിൽ invisible `<text>` ആയി നിലനിർത്തുന്നത്. SVG canonical-numbers check
`SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`)-ൽ നൽകിയിരിക്കുന്ന ഫയലുകൾ വായിക്കുന്നു:
`docs/diagrams/readme-hero.svg`,
`free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`,
`tier-cascade.svg`, കൂടാതെ
`public/images/tier-flow-dark.svg`, `tier-flow-light.svg`; free-forever, catalog-entry, recurring-pool, scoring-factors claims എന്നിവയും
`promise-pillars.svg`, `free-tier-budget.svg`, `strategies-grid.svg` വായിക്കുന്നു. ഈ
generators വരയ്ക്കുന്ന counts (provider total, MCP tools, routing strategies, free-forever providers, …) literals-ൽ നിന്നല്ല,
`scripts/docs/readmeFacts.mjs` വഴി facts snapshot `docs/reference/derived-facts.json`-ൽ നിന്നാണ് വരുന്നത്; അതിനാൽ ഏതൊരു branch-ലും
ഒരു diagram വീണ്ടും generate ചെയ്താൽ കമ്മിറ്റ് ചെയ്ത ഫയൽ പുനരുത്പാദിപ്പിക്കപ്പെടും. `free-tier-budget.svg` അതിന്റെ rows അതേ snapshot-ൽ നിന്ന്
വരയ്ക്കുന്നു (`code.freeTierBudget`, facts probe രേഖപ്പെടുത്തുന്ന catalog summary); അതിനാൽ `FREE_MODEL_BUDGETS`-ലെ മാറ്റം CI-യെ ചുവപ്പാക്കുന്നതിന്
പകരം അടുത്ത refresh-ൽ card-ലേക്ക് എത്തും.

### Derived values: `pr` and `release` gate modes

ഒരു feature PR അതിന്റെ base-ന്റെ state-നെ ആശ്രയിക്കുന്ന ഒരു value-യും എഴുതുന്നില്ല: provider, migration,
MCP-tool, strategy counts, README SVG numbers, facts snapshot എന്നിവ. ഒരു ഘട്ടം ഇവയെല്ലാം വീണ്ടും കണക്കാക്കുന്നു,
release-നും nightly derived-refresh PR-നും പ്രവർത്തിപ്പിക്കുന്ന `npm run release:refresh-derived` ആ ഘട്ടമാണ്. അതിനാൽ **റിലീസുകൾക്കിടയിൽ
base live code-നേക്കാൾ പിന്നിലായിരിക്കുക ഉദ്ദേശപൂർവ്വമാണ്**, കൂടാതെ live code-ുമായി tree താരതമ്യം ചെയ്യുന്ന ഒരു gate അല്ലെങ്കിൽ test
ഒരു സഹോദരൻ provider ചേർത്തതിന് ശേഷമുള്ള എല്ലാ PR-കളിലും red ആയിരിക്കും. അതിനാൽ derived values വിലയിരുത്തുന്ന gates
രണ്ട് മോഡുകളിൽ ഒന്നിൽ പ്രവർത്തിക്കുന്നു; `scripts/check/lib/gateMode.mjs` അവ പരിഹരിക്കുന്നു (ആദ്യ പൊരുത്തം വിജയിക്കും):

1. കമാൻഡ് ലൈനിൽ `--mode=pr|release`;
2. `OMNIROUTE_GATE_MODE` എൻവയോൺമെന്റ് വേരിയബിൾ (`pr` അല്ലെങ്കിൽ `release`);
3. GitHub Actions ഇവന്റിൽ നിന്ന് സ്വയമേവ: head `release/v*` അല്ലാത്ത ഒരു `pull_request`,
   ഒരു `merge_group`, അല്ലെങ്കിൽ `omni-queue/**`-ലേക്കുള്ള push → `pr`; മറ്റെല്ലാം (push, schedule,
   dispatch, release PR `release/v* → main`, ഏതെങ്കിലും ലോക്കൽ റൺ) → `release`.

ഓരോ മോഡിലും `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) പരാജയപ്പെടുന്നത്:

| മോഡ്      | പരാജയപ്പെടുന്നത്                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | ലൈവ് വസ്തുതകൾ ആവശ്യമാണ് |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `release` | എല്ലാ പരിശോധനകളും, ട്രീയിൽ നിന്ന് ശേഖരിച്ച വസ്തുതകളുമായുള്ള കർശന സമതുല്യത: പഴകിയ എണ്ണം, പതിപ്പ്, കവറേജ് പരിധി അല്ലെങ്കിൽ SVG നമ്പർ എന്നിവയിലെല്ലാം STRICT വ്യതിയാനം ഉണ്ടെങ്കിൽ പരാജയം                                                                                                                                                                                                                                                                                                  | അതെ                     |
| `pr`      | മാറ്റം വരുത്തിയത് മാത്രം, അതേ ക്ലെയിം എക്സ്ട്രാക്ടറുകൾ ഉപയോഗിച്ച് PR ബേസുമായി താരതമ്യം ചെയ്ത്: (1) ആ പരിശോധനയ്ക്കും ഫയലിനുമായി ബേസിൽ ഉണ്ടായിരുന്നില്ലാത്ത ഒരു മാനേജുചെയ്ത മൂല്യം ചേർത്താൽ ("PR ഒരു മാനേജുചെയ്ത നമ്പർ തിരുത്തി — വരി ബേസ് ടെക്സ്റ്റിലേക്ക് പുനഃസ്ഥാപിക്കുക"); (2) ബേസ് ഉൾക്കൊണ്ടിരുന്ന ഒരു ആവശ്യമായ ക്ലെയിം ഹെഡിൽ നഷ്ടപ്പെട്ടാൽ. വസ്തുതകൾ ആവശ്യമില്ലാത്ത ഉള്ളടക്ക ഇൻവേരിയന്റുകൾ release മോഡിലെപ്പോലെ പ്രവർത്തിക്കും; release-only പരിശോധനകൾ പട്ടികപ്പെടുത്തി ഒഴിവാക്കും | ഇല്ല                    |

ഏജന്റ്-നിർദ്ദേശ ഫയലുകളിൽ ഡിറൈവുചെയ്ത എണ്ണങ്ങളൊന്നുമില്ല: `AGENTS.md`, `llm.txt` (അതിന്റെ
`docs/i18n/*/llm.txt` പകർപ്പുകളും), bs `AGENTS.md` ഫോർക്ക്,
`open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`,
`skills/README.md`, കൂടാതെ എല്ലാ `skills/*/SKILL.md` ഫയലുകളും സോഴ്സിലേക്കാണ് ചൂണ്ടുന്നത്
(ഉദാഹരണത്തിന് `src/shared/constants/routingStrategies.ts`-ലെ `ROUTING_STRATEGY_VALUES`) കൂടാതെ
`npm run facts` ഉപയോഗിക്കാനും നിർദ്ദേശിക്കുന്നു. "No derived counts (agent-instruction file …)" എന്ന
ഇൻവേരിയന്റ് രണ്ട് മോഡുകളിലും അവിടെയുള്ള ഒരു എണ്ണം (providers, migrations, MCP tools and scopes,
routing strategies, scoring factors, mode packs) കണ്ടെത്തിയാൽ പരാജയപ്പെടും; അതിനാൽ release refresh-ന്
ഒരു നിർദ്ദേശ ഫയൽ വീണ്ടും എഴുതേണ്ടതില്ല.

`pr` മോഡിൽ writer ബ്രാഞ്ചുകൾക്ക് മാനേജുചെയ്ത മൂല്യങ്ങൾ തിരുത്താം: `chore/derived-*` (nightly refresh
PR), `release/v*`, കൂടാതെ translation waves `docs/i18n-*`, `chore/i18n-*`
(`scripts/check/lib/derivedClaimsDiff.mjs`). Queue ബാച്ചുകൾ (`merge_group`, Mergify drafts,
`omni-queue/**`) വീണ്ടും വിലയിരുത്തില്ല: gate ഇതിനകം ഓരോ PR-നെയും പ്രത്യേകം വിലയിരുത്തിയവയുടെ
തുകയാണവ.

Exit codes: `0` വൃത്തിയുള്ളത് · `1` STRICT വ്യതിയാനം (അല്ലെങ്കിൽ `--strict` ഉപയോഗിച്ചുള്ള soft drift)
അല്ലെങ്കിൽ മാനേജുചെയ്ത മൂല്യ ലംഘനം · `2` ഇൻഫ്രാസ്ട്രക്ചർ — കോഡ് വസ്തുതകൾ ശേഖരിക്കാനായില്ല
(tsx probe പരാജയപ്പെട്ടു അല്ലെങ്കിൽ സമയപരിധി കഴിഞ്ഞു; സമയപരിധി `OMNIROUTE_FACTS_TIMEOUT_MS`,
സ്ഥിരസ്ഥിതി 600000 ms) അല്ലെങ്കിൽ CI-യിൽ PR diff base പരിഹരിക്കാനായില്ല. Exit 2 ഒരിക്കലും
ഡോക്യുമെന്റേഷൻ വ്യതിയാനമല്ല: job വീണ്ടും പ്രവർത്തിപ്പിക്കുകയോ പരിസ്ഥിതി ശരിയാക്കുകയോ ചെയ്യുക.

ഓരോ മോഡും പ്രവർത്തിക്കുന്നിടങ്ങൾ:

| സ്ഥലം                                                                                                   | മോഡ്                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ഫീച്ചർ PR — `ci.yml` ജോലി `docs-sync-strict`, `quality.yml` ഘട്ടം "Docs accuracy"                       | `pr` (ഓട്ടോമാറ്റിക്); ജോലി ബേസ് `BASE_SHA` ആയി കൈമാറുകയും `fetch-depth: 2` ഉപയോഗിച്ച് ചെക്ക്ഔട്ട് ചെയ്യുകയും ചെയ്യുന്നു                                                                                                             |
| `merge_group`, `omni-queue/**` സ്ഥാനാർഥികൾ, മെർജ് ട്രെയിനിന്റെ പൂർണ്ണ ഗേറ്റ് ലിസ്റ്റ്                   | `pr`                                                                                                                                                                                                                                |
| റിലീസ് PR (`release/v* → main`), പുഷുകൾ, ഷെഡ്യൂൾ ചെയ്തതും മാനുവലുമായ റണ്ണുകൾ                            | `release`                                                                                                                                                                                                                           |
| Release-Green (`scripts/quality/validate-release-green.mjs`)                                            | HARD ഇനങ്ങൾ `OMNIROUTE_GATE_MODE=pr` ഉപയോഗിച്ച് പ്രവർത്തിക്കുന്നു ("ബേസ് തകരാറിലായോ?"); DRIFT ഇനം `derived-refresh`, `npm run release:refresh-derived -- --check` പ്രവർത്തിപ്പിക്കുന്നു (കർശന കാഴ്ച, ഒരിക്കലും base-red തുറക്കില്ല) |
| Release (`/generate-release` ഘട്ടങ്ങൾ 0a, 1; സ്കിൽ വയറിംഗ് പ്രത്യേക ഉടമ-അംഗീകരിച്ച മാറ്റമാണ്)           | `npm run release:refresh-derived` derived ഫയലുകൾ എഴുതുന്നു; തുടർന്ന് റിലീസ് PR-ന്റെ സ്വന്തം പരിശോധനകൾ `release` മോഡിൽ പ്രവർത്തിക്കുന്നു                                                                                             |
| `nightly-derived-refresh.yml` (ദിവസേന, ഏറ്റവും ഉയർന്ന `release/vX.Y.Z`, release-freeze-ൽ ഒഴിവാക്കുന്നു) | `npm run release:refresh-derived -- --profile=nightly`; വ്യത്യാസമുണ്ടെങ്കിൽ `chore/derived-refresh`-ൽ നിന്ന് ONE PR തുറന്നുവെക്കും; ഒരിക്കലും മെർജ് ചെയ്യില്ല                                                                       |

ഇതിന് പിന്നിലെ കമാൻഡുകൾ:

- `npm run facts` എല്ലാ derived നമ്പറുകളും JSON ആയി പ്രിന്റ് ചെയ്യുന്നു (`scripts/release/facts.mjs`).
  `--key=code.mcpTools` ഒരു മൂല്യം പ്രിന്റ് ചെയ്യുന്നു, `--snapshot` live tree-ന് പകരം commit ചെയ്ത snapshot വായിക്കുന്നു. facts ശേഖരിക്കാൻ കഴിയാത്തപ്പോൾ Exit 2.
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) derived ഫയലുകൾ ഒരൊറ്റ പാസിൽ, താഴെപ്പറയുന്ന ക്രമത്തിൽ പുനഃകണക്കാക്കുന്നു (`--only=`-ക്കുള്ള step id-കൾ): `provider-reference`
  (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (snapshot), `docker-pulls`, `numbers`
  (counts gate-ന്റെ rewrite plan docs-ൽ പ്രയോഗിച്ച്, തുടർന്ന് അവയുടെ `docs/i18n/` മിററുകളിലേക്കും കൈമാറുന്നു),
  `readme-diagrams`, `skills` (generated `SKILL.md`), `e2e-timings` (tree
  `syncE2eTimings` ഉൾക്കൊള്ളുന്നതുവരെ ഒഴിവാക്കുന്നു), `ui-keys` (`en.json`-ൽ നിന്ന് ഒഴിവാക്കിയ keys നീക്കം ചെയ്യുന്നു, കൂടാതെ
  `--rewritten-since=<ref>` — ഡീഫോൾട്ട് `origin/main` — ഉപയോഗിച്ച് കഴിഞ്ഞ റിലീസിന് ശേഷം പുനഃഎഴുതിയ
  ഇംഗ്ലീഷ് മൂല്യങ്ങൾ വീണ്ടും ക്യൂവിൽ ഇടുന്നു; പരിസ്ഥിതിയിലോ `.env`-ലോ ക്രമീകരിച്ചിരിക്കുന്ന backend
  (`OMNIROUTE_TRANSLATION_*`, ആ keys മാത്രമേ വായിക്കൂ) അല്ലെങ്കിൽ Google engine ഉപയോഗിച്ച് അതേ റണ്ണിൽ മൂല്യങ്ങൾ വിവർത്തനം ചെയ്യുന്നു. backend ഇല്ലെങ്കിൽ
  അത് ഒരിക്കലും `__MISSING__` markers എഴുതില്ല: release profile പരാജയപ്പെടും, nightly keys ഒഴിവാക്കും, `--allow-untranslated` അവ ഉദ്ദേശപൂർവ്വം എഴുതും), `llm-mirrors`, `verify-generated` എന്നിവ (എഴുത്തിന് ശേഷം
  `check:generated-artifacts`, `check:agent-skills-sync` എന്നിവ release മോഡിൽ വിജയിക്കണം; `--check`-ലും `--only`
  അത് ഒഴിവാക്കുമ്പോഴും skip ചെയ്യും; പരാജയം exit 2 ആയിരിക്കും). `changelog` ഘട്ടം opt-in ആണ് (`--with-changelog`, release profile മാത്രം). `--profile=nightly`
  ഒരിക്കലും version claim മാറ്റില്ല. `-- --check` ഉപയോഗിച്ച് ഇത് ഒന്നും എഴുതില്ല; ഏതെങ്കിലും ഫയൽ
  മാറുമെങ്കിൽ, അല്ലെങ്കിൽ managed value-യ്ക്ക് മാനുവൽ എഡിറ്റ് ആവശ്യമുണ്ടെങ്കിൽ, രണ്ടും ലിസ്റ്റ് ചെയ്ത് exit 1 നൽകും; infrastructure failure-ന് exit 2. `--json` ഫലം JSON ആയി പ്രിന്റ് ചെയ്യുന്നു. `docker-pulls` ഘട്ടം Docker Hub-ലെ `diegosouzapw/omniroute`, `cheaperinference/omniroute` എന്നിവയുടെ pull എണ്ണങ്ങൾ കൂട്ടിച്ചേർത്ത് ഫോർമാറ്റ് ചെയ്ത badge `docs/badges/docker-pulls.json`-ലേക്ക് എഴുതുന്നു. `--check`-ൽ ഈ ഘട്ടം skip ചെയ്യും; Docker Hub request പരാജയപ്പെട്ടാലും നിലവിലുള്ള badge ഫയൽ മാറ്റമില്ലാതെ refresh തുടരുന്നു.
- `docs/reference/derived-facts.json` അവസാന refresh ഉപയോഗിച്ച facts-ന്റെ snapshot ആണ്. ഇത് എഴുതുന്നത് refresh മാത്രമാണ്. README SVG generators ഇത് വായിക്കുന്നു; PR സമയത്തെ unit tests committed docs-ഉം generated files-ഉം live code-നോടല്ല, ഇതുമായി താരതമ്യം ചെയ്യുന്നു. suite-ന്റെ ഏക live comparison `tests/unit/check-docs-counts-sync.test.ts`-ലെ "the release refresh closes the cycle" ആണ്: live facts ഉപയോഗിച്ച് refresh-ന്റെ rewrite plan memory-യിൽ പ്രയോഗിച്ചപ്പോൾ അത് റിപ്പോർട്ട് ചെയ്യാത്ത STRICT drift ഒന്നും ശേഷിക്കില്ല, വീണ്ടും planning നടത്തിയാലും ഒന്നും മാറില്ല.

പ്രാദേശികമായി പുനഃസൃഷ്ടിക്കാൻ (local run-ന്റെ ഡീഫോൾട്ട് `release` ആണ്):

```bash
npm run check:docs-counts                                       # release: കർശനമായത്, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # feature PR വിലയിരുത്തപ്പെടുന്ന രീതി
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # release പുനഃഎഴുതുന്നവ
```

പരിഹരിക്കാനാകുന്ന base ഇല്ലെങ്കിൽ (`BASE_SHA`/`BASE_REF` ഇല്ല, പ്രാദേശിക `origin/release/v<version>` ഇല്ല) local
`pr` run ഒരു മുന്നറിയിപ്പ് പ്രിന്റ് ചെയ്ത് പരാജയപ്പെടുന്നതിനുപകരം diff ഒഴിവാക്കും.

### ജോലി: `i18n-ui-coverage`

| Script                            | Validates                                                                                                                                                                                                             | Blocking                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| `check-ui-keys-coverage` (inline) | UI i18n കീ കവറേജ് ≥ 65% ആണെന്ന് പരിശോധിക്കുന്നു                                                                                                                                                                       | അതെ (രണ്ട് മോഡുകളിലും)     |
| `check:ui-icu`                    | എല്ലാ UI കാറ്റലോഗുകളിലെയും ഓരോ സന്ദേശവും `IntlMessageFormat` ഉപയോഗിച്ച് കമ്പൈൽ ചെയ്യാനാകുന്നുവെന്ന് പരിശോധിക്കുന്നു                                                                                                   | അതെ (രണ്ട് മോഡുകളിലും)     |
| `check-ui-value-drift` (inline)   | പുനഃരചിച്ച ഇംഗ്ലീഷ് **value**-ന് പിന്നിൽ പഴയ വിവർത്തനം ശേഷിക്കുന്നില്ലെന്ന് പരിശോധിക്കുന്നു                                                                                                                           | അതെ (release മോഡിൽ മാത്രം) |
| `check-new-key-coverage` (inline) | ഒരു **പുതിയ** ഇംഗ്ലീഷ് കീ എല്ലാ locale-കളിലും വിവർത്തനം ചെയ്തിട്ടുണ്ടെന്ന് പരിശോധിക്കുന്നു — ഒരു `__MISSING__:` marker നിരസിക്കുന്നു                                                                                  | അതെ (release മോഡിൽ മാത്രം) |
| `check-key-completeness` (inline) | ഓരോ UI കാറ്റലോഗും (കൂടാതെ `--catalog=cli` നൽകിയാൽ ഓരോ CLI കാറ്റലോഗും) അതിന്റെ `en.json`-ലെ കൃത്യമായ കീ സെറ്റ് വഹിക്കുന്നു; `pr` മോഡിൽ, PR മാറ്റിയ ഓരോ കാറ്റലോഗും merge base-ൽ സ്വയം താരതമ്യം ചെയ്യുന്നു               | അതെ (രണ്ട് മോഡുകളിലും)     |
| `check-translation-ratio`         | ഓരോ locale-ലെയും യഥാർത്ഥ വിവർത്തന അനുപാതം (English-നോട് സമാനമായ / placeholder / missing ഉള്ളവ allowlist-ിന് പുറത്തുള്ളവ) `config/quality/i18n-translation-baseline.json` + slack-നെ കവിയുന്നില്ലെന്ന് പരിശോധിക്കുന്നു | അതെ (release മോഡിൽ മാത്രം) |

`fetch-depth: 0` ആവശ്യമാണ് — value-drift gate merge base-നോട് `en.json`-ന്റെ diff പരിശോധിക്കുന്നു.

**രണ്ട് മോഡുകൾ (2026-11-13 മുതൽ).** ഒരു feature PR `en.json`-ലും
`bin/cli/locales/en.json`-ലും കീകൾ ചേർക്കുകയോ പുനഃരചിക്കുകയോ ചെയ്യുകയും മറ്റൊരു locale-യും
മാറ്റാതിരിക്കുകയും ചെയ്യുന്നു; `check:pr-derived-paths` (`pr-test-policy` job,
`config/quality/derived-paths/translation.json` family) അങ്ങനെ ചെയ്യുന്ന feature PR-നെ പരാജയപ്പെടുത്തുന്നു.
മറ്റു locale-കൾ ഓരോ release-ലും ഒരിക്കൽ `release:refresh-derived` വഴി പൂർത്തിയാക്കുന്നു; അത്
`scripts/i18n/sync-ui-keys.mjs`-ലെ `syncUiKeys()` വിളിക്കുന്നു (നഷ്ടമായ കീകൾ ചേർക്കുക, നീക്കം ചെയ്തവ
prune ചെയ്യുക, പുനഃരചിച്ച ഇംഗ്ലീഷിന്റെ വിവർത്തനങ്ങൾ `rewrittenSinceRef` ഉപയോഗിച്ച് അടയാളപ്പെടുത്തുക,
വിവർത്തനം ചെയ്യുക), അല്ലെങ്കിൽ ഒരു translation wave വഴിയാണ് ഇത് ചെയ്യുന്നത്.
Gates മോഡ് വായിക്കുന്നത് `scripts/check/lib/gateMode.mjs`-ൽ നിന്നാണ്: `pr` മോഡിൽ (feature PR-കൾ,
`merge_group`, `omni-queue/**`) മുകളിലെ release-mode gates `SKIP reason=pr-mode` പ്രിന്റ് ചെയ്ത്
0-ൽ അവസാനിക്കുന്നു; `release` മോഡിൽ (release PR, `main`-ലേക്കുള്ള pushes,
`workflow_dispatch`, local runs) അവ മുമ്പത്തെ പോലെ കർശനമാണ്, കൂടാതെ release PR-ൽ diff-aware gates-ന്
`BASE_REF=origin/main` ലഭിക്കുന്നതിനാൽ cycle ചേർത്തതോ പുനഃരചിച്ചതോ ആയ എല്ലാ കീകളും അവ
വിലയിരുത്തുന്നു. `--mode=pr` ഉപയോഗിച്ച് feature-PR verdict പ്രാദേശികമായി preview ചെയ്യാം.

`pr` മോഡിൽ ഒരു PR locale കാറ്റലോഗുകൾ ഇപ്പോഴും മാറ്റുന്നുണ്ടെങ്കിൽ (ഒരു translation wave, release refresh,
translation-only fix), അത് skip ചെയ്യില്ല: `check-key-completeness` മാറ്റിയ ഓരോ കാറ്റലോഗിനെയും
merge base-ലുള്ള അതേ കാറ്റലോഗിനോട് താരതമ്യം ചെയ്യുന്നു (`scripts/i18n/lib/touched-catalogs.mjs`),
കൂടാതെ കാറ്റലോഗിൽ നിന്ന് നഷ്ടപ്പെട്ട കീ, `en.json`-ൽ ഇല്ലാത്ത കീ, ഒരു യഥാർത്ഥ വിവർത്തനം
`__MISSING__:` marker-ആയോ ഇംഗ്ലീഷ് ടെക്സ്റ്റ്-ആയോ മാറിയത്, അല്ലെങ്കിൽ PR മാറ്റാത്ത ഒരു ഇംഗ്ലീഷ് string-ന്റെ
placeholders/tags ഇനി interpolate ചെയ്യാത്ത value എന്നിവ കണ്ടെത്തിയാൽ പരാജയപ്പെടുന്നു. PR-ൽ പുതുതായി
ചേർന്ന ഒരു കാറ്റലോഗ് മുഴുവൻ `en.json` കീ സെറ്റ് വഹിക്കണം. ഒരു PR മാറ്റുന്ന കാറ്റലോഗുകൾക്കായി ratio,
CLI-parity gates കാണുന്ന കാര്യങ്ങൾ ഇതിലൂടെ ഉൾക്കൊള്ളുന്നു.

Locale-parity unit tests (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`,
`i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` വഴി അതേ മോഡുകൾ പിന്തുടരുന്നു:
`pr` മോഡിൽ അവ key-parity assertions skip ചെയ്യുകയും merge base മുതൽ ഇംഗ്ലീഷ് മാറിയ കീകളുടെ
placeholder parity release refresh-ന് വിട്ടുകൊടുക്കുകയും ചെയ്യുന്നു (unit-test job-ന്റെ shallow
checkout-ന് അത് വായിക്കാനാകാത്തപ്പോൾ എല്ലാ കീകളും). ഈ helper ആണ് അനുവദിച്ചിട്ടുള്ള ഏക
mode-conditional skip:
`check:test-masking` `.skip(`-കളും `{ skip: true }`-കളും എണ്ണുന്നു, എന്നാൽ അത് തിരികെ നൽകുന്ന
computed `{ skip: "<reason>" }` എണ്ണുന്നില്ല; അതിനാൽ `tests/unit/locale-parity-mode.test.ts`
ഇത് ഉപയോഗിക്കാൻ അനുവദിച്ചിട്ടുള്ള tests-ുകളുടെ പട്ടിക ഉറപ്പിക്കുന്നു — ഒന്നുകൂടി ചേർക്കുന്നത് ആ പട്ടികയിലേക്കുള്ള
review ചെയ്ത edit ആയിരിക്കും.

#### `check-ui-value-drift` — stale-translation gate

മറ്റു gates-ുകൾക്ക് ഘടനാപരമായി കാണാനാകാത്ത ഒരേയൊരു i18n regression ഇത് കണ്ടെത്തുന്നു: ഒരു ഇംഗ്ലീഷ് value
പുനഃരചിക്കപ്പെടുകയും മുൻ ഇംഗ്ലീഷിൽ നിന്ന് ഉരുത്തിരിഞ്ഞ വിവർത്തനങ്ങൾ പഴയപടി തുടരുകയും ചെയ്യുന്നു; അതിനാൽ
ഇംഗ്ലീഷ് അല്ലാത്ത ഉപയോക്താക്കൾ ആത്മവിശ്വാസത്തോടെ എഴുതിയതുപോലെ തോന്നുന്ന, എന്നാൽ ഇപ്പോൾ തെറ്റായ copy
വായിച്ചുകൊണ്ടിരിക്കുന്നു.

ഇത് യഥാർത്ഥ ഉപയോഗത്തിനായി shipped ചെയ്തതാണ്. Antigravity login helper എത്തിയപ്പോൾ
`oauthModal.googleOAuthWarning` പുനഃരചിക്കപ്പെട്ടു (#5203); **43 locale-കളിൽ 39-ലും** operators-നോട്
"copy the full URL and paste it below" എന്ന് പറയുന്ന ടെക്സ്റ്റ് തുടർന്നു — ആ provider-നായി പൂർത്തിയാക്കാൻ
കഴിയാത്ത ഒരു flow. #8463 വരെ ഇത് ശ്രദ്ധിക്കപ്പെട്ടില്ല, കാരണം:

- `sync-ui-keys` **absent** ആയ കീകൾ മാത്രമേ backfill ചെയ്യൂ, stale ആയവ ഒരിക്കലും ചെയ്യില്ല;
- `check-ui-keys-coverage` കീ _presence_ എണ്ണുന്നതിനാൽ, stale translation-നും covered എന്ന score ലഭിക്കുന്നു;
- `check-translation-drift` `docs/i18n/<locale>/**.md` documentation mirrors പിന്തുടരുന്നു —
  അത് ഒരിക്കലും `src/i18n/messages/*.json` വായിക്കുന്നില്ല. ഇത് `docs-sync-strict` job-ൽ പ്രവർത്തിക്കുന്നു:
  PR-കളിൽ advisory, push-ലും nightly-ലും strict; translation wave mirrors refresh ചെയ്യുന്നു,
  feature PR അല്ല.

**ഡിഫ്-അവബോധമുള്ളത്, baseline-നെ ആശ്രയിച്ചല്ല.** ഇത് merge base-ലുള്ള `en.json`-നെ working tree-യുമായി താരതമ്യം ചെയ്യുന്നു; English മൂല്യം മാറിയ ഓരോ key-ക്കും, മാറ്റമൊന്നും വരുത്താതെ translation കൈവശം വച്ചിരിക്കുന്ന locale-കൾ stale ആയിരിക്കും. ഇത് ഉദ്ദേശപൂർവ്വം **മുൻകാല കടം മരവിപ്പിക്കുന്നു** — ദീർഘകാലമായി നിലനിൽക്കുന്ന ഒരു translation ഏത് പഴയ English മൂല്യത്തിൽ നിന്നാണ് വന്നതെന്ന് ഒരു diff-ന് വെളിപ്പെടുത്താനാകില്ല, അതിനാൽ നിലവിലെ മാറ്റം ബാധിക്കുന്ന കാര്യങ്ങളെ മാത്രമാണ് gate വിലയിരുത്തുന്നത്. മറ്റൊരു മാർഗമായ per-key hash baseline-ന് ഏകദേശം 600 KB വലുപ്പമുള്ള generated file വേണം, നിലവിലുള്ള ഏറ്റവും വലിയ baseline-നേക്കാൾ 3 മടങ്ങ് വലുത്; ഓരോ i18n PR-ലും അത് മാറിക്കൊണ്ടിരിക്കും.

ഇത് നിറവേറ്റാൻ രണ്ട് മാർഗങ്ങളുണ്ട്:

1. ബാധിച്ച translations അപ്ഡേറ്റ് ചെയ്യുക, അല്ലെങ്കിൽ
2. അവയെ `__MISSING__:<new english>` ആയി സജ്ജമാക്കുക — runtime പിന്നീട് ശരിയാക്കിയ English നൽകും
   (`src/i18n/request.ts::deepMergeFallback`, #7258), കൂടാതെ key translation-നായി queue ചെയ്യും.

String-ന്റെ **അർത്ഥം** മാറിയിട്ടുണ്ടെങ്കിൽ, **key പുനർനാമകരണം ചെയ്യുന്നതാണ്** മുൻഗണന: പുതിയ key-ക്ക് stale translation പാരമ്പര്യമായി ലഭിക്കില്ല. #8463 ഉപയോഗിച്ച മാതൃക ഇതാണ്.

```bash
npm run i18n:check-value-drift          # കർശനമായത് (CI പ്രവർത്തിപ്പിക്കുന്നത്)
npm run i18n:check-value-drift:warn     # റിപ്പോർട്ട് മാത്രം
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

base catalog വായിക്കാനാകാത്തപ്പോൾ (base ref ഇല്ലാത്ത shallow clone) `SKIP reason=base-unresolved` സഹിതം 0 ആയി exit ചെയ്യും; ഇത് `check-openapi-breaking`-നെ അനുകരിക്കുന്നു. Release mode-ൽ മാത്രം: feature PR English പുനഃരചിച്ച് അവിടെ നിർത്തും; release refresh അത് പിന്നിൽ അവശേഷിപ്പിച്ച translations-നെ അടയാളപ്പെടുത്തും
(`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, അതേ `findStaleTranslations`).

### Job: `i18n`

പൂർണ്ണ i18n validation matrix (ഓരോ locale-ക്കും ഒരു job). മുഴുവൻ job-വും advisory ആണ്.

| Script                          | സാധൂകരിക്കുന്നത്                          | Blocking                                              |
| ------------------------------- | ----------------------------------------- | ----------------------------------------------------- |
| `validate_translation.py quick` | ഓരോ locale-ലെയും translation completeness | **Advisory** (`continue-on-error: true` on whole job) |

### Job: `pr-test-policy`

Pull request-ുകളിൽ മാത്രം പ്രവർത്തിക്കുന്നു.

| Script                 | സാധൂകരിക്കുന്നത്                                                                                                                                    | Blocking |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `check:pr-test-policy` | `src/`, `open-sse/`, `electron/`, അല്ലെങ്കിൽ `bin/`-ൽ production code മാറ്റുന്ന PR-കൾ tests ഉൾപ്പെടുത്തുകയോ അപ്ഡേറ്റ് ചെയ്യുകയോ വേണം (Hard Rule #8) | Yes      |
| `check:test-masking`   | മാറ്റിയ test files net assert count കുറയ്ക്കുകയോ `assert.ok(true)` tautologies ചേർക്കുകയോ ചെയ്യുന്നില്ല                                             | Yes      |
| `check:pr-evidence`    | മാറ്റത്തിന് test/VPS തെളിവുകൾ PR body-യിൽ ഉദ്ധരിച്ചിട്ടുണ്ടോ (PR prose grep ചെയ്ത് Hard Rule #18 mechanize ചെയ്യുന്നു — ദുർബലമാണ്, Backlog കാണുക)   | Yes      |

### Job: `test-vitest`

`build`-ന് ശേഷം പ്രവർത്തിക്കുന്നു. പരാജയപ്പെട്ടാൽ merge തടയും.

| Suite            | സാധൂകരിക്കുന്നത്                                         | Blocking                                                                                                                      |
| ---------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP server (110 tools), autoCombo, cache — vitest runner | Yes                                                                                                                           |
| `test:vitest:ui` | UI component tests — vitest runner                       | **Blocking** — നിലവിലുള്ള പരാജയങ്ങൾ `vitest.config.ts`-ൽ വ്യക്തമായി ഒഴിവാക്കിയിട്ടുണ്ട്; പുതിയ പരാജയങ്ങൾ job പരാജയപ്പെടുത്തും |

### Job: `test-doc-pinned`

documents അല്ലെങ്കിൽ message catalogs മാറ്റുന്ന code ഇല്ലാത്ത pull request-ൽ പ്രവർത്തിക്കുന്നു
(`code != 'true'` കൂടാതെ `docs == 'true'` അല്ലെങ്കിൽ `i18n == 'true'`). പരാജയപ്പെട്ടാൽ merge തടയും
(`pr-without-code` എന്ന admission condition, job-ന്റെ `if`-നെ അനുകരിക്കുന്നു).

അത്തരം PR unit, Vitest, integration jobs ഒഴിവാക്കുന്നു, എന്നാൽ ചില tests document അല്ലെങ്കിൽ
catalog ഒരു file ആയി വായിക്കുന്നു (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`,
`src/i18n/messages/en.json`). 2026-11-28 വരെ അവ omni-queue batch-ൽ മാത്രമാണ് പ്രവർത്തിച്ചിരുന്നത്; അവയിൽ ഒന്നിനെ തകർത്ത docs PR മുഴുവൻ batch-നെയും red ആക്കുമായിരുന്നു.

| Script                                        | ചെയ്യുന്നത്                                                                                                                                                                |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | മാറ്റിയ document അല്ലെങ്കിൽ catalog-നെ പേരെടുത്തുപറയുന്ന, അല്ലെങ്കിൽ അതിനെ ഉൾക്കൊള്ളുന്ന directory-യെ പേരെടുത്തുപറയുന്ന tracked test files പട്ടികപ്പെടുത്തുന്നു            |
| `scripts/quality/run-doc-pinned-tests.mjs`    | `package.json`-ൽ നിന്ന് വായിച്ച `test:unit:ci:shard`, `test:integration:ci`, `test:vitest`, `test:vitest:ui` എന്നിവയുടെ commands ഉപയോഗിച്ച് ആ പട്ടിക പ്രവർത്തിപ്പിക്കുന്നു |

മാറ്റിയ files pull request-ന്റെ merge commit-ൽ നിന്ന് വായിക്കുന്നു, merge-ന്റെ ആദ്യ parent-നെതിരായി
(`git diff --name-only --no-renames HEAD^1 HEAD`): base tip-ന്റെ മുകളിൽ PR വരുത്തുന്ന മാറ്റങ്ങൾ, rename-ന്റെ ഇരുവശങ്ങളിലുമുള്ള paths സഹിതം. Job event SHA-യ്ക്ക് പേരിടുകയോ ഒന്നും fetch ചെയ്യുകയോ ചെയ്യുന്നില്ല, കൂടാതെ checkout രണ്ട്-parent merge അല്ലെങ്കിൽ പരാജയപ്പെടും.

ഒരു test ഒരു file-നെ path literal വഴിയോ, import വഴിയോ (relative, അല്ലെങ്കിൽ `@/`, `@omniroute/open-sse/` aliases വഴിയോ), അല്ലെങ്കിൽ interpolation ഉള്ള template വഴിയോ പേരെടുത്തുപറയുന്നു; അതിലെ static directory പരിഗണിക്കപ്പെടും (`docs/i18n/${locale}/...` എന്നത് `docs/i18n`-നെ പേരെടുത്തുപറയുന്നു). Helpers-ന്റെ ഒരു level പിന്തുടരും: `tests/` അല്ലെങ്കിൽ `scripts/`-ന് കീഴിലുള്ള, മാറ്റിയ file-നെ പേരെടുത്തുപറയുന്ന non-test module അത് import ചെയ്യുകയോ അതിന്റെ path പേരെടുത്തുപറയുകയോ ചെയ്യുന്ന എല്ലാ tests-നെയും pin ചെയ്യും. ഒരു test പ്രവർത്തിപ്പിക്കാതിരിക്കുന്നതിനേക്കാൾ പ്രവർത്തിപ്പിക്കുന്നതിനെ മുൻഗണിക്കുന്ന രീതിയിലാണ് selection. ഈ job-ലെ ഒരു suite-വും ശേഖരിക്കാത്ത file (ഒരു e2e spec, ഒരു sub-package-ന്റെ test എന്നിവ) job summary-യിൽ പട്ടികപ്പെടുത്തും, എന്നാൽ പ്രവർത്തിപ്പിക്കില്ല.

ശൂന്യമായ തിരഞ്ഞെടുപ്പ് ഏതെങ്കിലും ഇൻസ്റ്റാൾ നടക്കുന്നതിന് മുമ്പ് ജോലി അവസാനിപ്പിക്കുന്നു. ഡിഫിൽ കോഡ് ഉണ്ടെങ്കിൽ ജോലി ഒഴിവാക്കുന്നു: യൂണിറ്റ്, Vitest, ഇന്റഗ്രേഷൻ ജോലികൾ എല്ലാ ടെസ്റ്റുകളും പ്രവർത്തിപ്പിക്കുന്നു.

തിരഞ്ഞെടുപ്പിന് ഇപ്പോഴും കാണാൻ കഴിയാത്തതിനാൽ ബാച്ചിൽ മാത്രം പ്രവർത്തിക്കുന്നവ:

- രണ്ടോ അതിലധികമോ ഹെൽപ്പർ മൊഡ്യൂളുകളിലൂടെ എത്തിച്ചേരുന്ന ഒരു ഡോക്യുമെന്റ് (ഒരു ഹെൽപ്പറിന്റെ ഹെൽപ്പർ);
- ടെസ്റ്റ് സ്ക്രിപ്റ്റിന്റെ പാതയെ ലിറ്ററൽ ആയി നാമകരണം ചെയ്യാതെ സ്പോൺ ചെയ്യുന്ന ഒരു സ്ക്രിപ്റ്റ് വായിക്കുന്ന ഡോക്യുമെന്റ്, അല്ലെങ്കിൽ ടെസ്റ്റ് ഇംപോർട്ട് ചെയ്യുന്ന `src/` അല്ലെങ്കിൽ `open-sse/` എന്നതിനു കീഴിലുള്ള ഒരു മൊഡ്യൂൾ.

### രാത്രികാല വർക്ക്ഫ്ലോകൾ (ഷെഡ്യൂൾ ചെയ്തവ, ഉപദേശാത്മകം)

ഇവ ഒരു ക്രോൺ ഷെഡ്യൂളിലും (`workflow_dispatch`) പ്രവർത്തിക്കുന്നു, PR-കളിൽ ഒരിക്കലും പ്രവർത്തിക്കില്ല. എല്ലാം ഉപദേശാത്മകമാണ്.

| വർക്ക്ഫ്ലോ             | സാധൂകരിക്കുന്നത്                                                                                                                                                                           | തടയുന്നത്       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| `nightly-property`     | റാൻഡം സീഡും ഉയർന്ന റൺ എണ്ണവും ഉപയോഗിച്ചുള്ള fast-check പ്രോപ്പർട്ടി ടെസ്റ്റുകൾ                                                                                                             | **ഉപദേശാത്മകം** |
| `nightly-resilience`   | ഹീപ്പ്-വളർച്ച ഗേറ്റ്, കയോസ് ഫോൾട്ട്-ഇൻജക്ഷൻ, k6 ലോഡ്/സോക്ക്                                                                                                                                | **ഉപദേശാത്മകം** |
| `nightly-llm-security` | promptfoo ഇൻജക്ഷൻ ഗാർഡ് (ബ്ലോക്ക് മോഡ്) + garak പ്രോബുകൾ (പ്രൊവൈഡർ സീക്രട്ട് ഇല്ലെങ്കിൽ ഒഴിവാക്കുന്നു)                                                                                     | **ഉപദേശാത്മകം** |
| `nightly-schemathesis` | `docs/openapi.yaml` ഉപയോഗിച്ച് പ്രവർത്തനക്ഷമമായ OmniRoute-നെതിരെയുള്ള OpenAPI കോൺട്രാക്ട് ഫസ്സിംഗ് (schemathesis) — സ്പെക് ലംഘനങ്ങൾ / കൈകാര്യം ചെയ്യാത്ത 500-കൾ കണ്ടെത്തുന്നു (Fase 8 B.4) | **ഉപദേശാത്മകം** |
| `nightly-mutation`     | ഫാസ്റ്റ് യൂണിറ്റ് ലെയിനിലുടനീളമുള്ള Stryker മ്യൂട്ടേഷൻ-ടെസ്റ്റിംഗ് സ്കോർ — നിലനിൽക്കുന്ന മ്യൂട്ടന്റുകൾ ദുർബലമായ അസെർട്ടുകൾ കണ്ടെത്തുന്നു                                                   | **ഉപദേശാത്മകം** |
| `nightly-compat`       | പിന്തുണയ്ക്കുന്ന `engines.node` പരിധികളിലുടനീളമുള്ള Node എഞ്ചിൻ അനുയോജ്യതാ മാട്രിക്സ്                                                                                                      | **ഉപദേശാത്മകം** |

പ്രകടന ബേസ്ലൈനുകൾ (ഹീപ്പ്, TTFB, ബിൽഡ് സമയം) രേഖപ്പെടുത്തുന്നതാണ്, ഗേറ്റ് ചെയ്യുന്നതല്ല: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) കാണുക (`npm run perf:lts-baseline`).

---

## വേഗത ഘട്ടം (2026-08-30 → v4.0 LTS): എല്ലാ അടിസ്ഥാന ലൈനുകളും 20% അഴിച്ചു

ഉടമയുടെ തീരുമാനം (2026-08-30): v4.0 മോഡുലറൈസേഷൻ വരെ, ഡെറ്റ് ലൈൻ പിടിക്കുന്നതിനേക്കാൾ ഷിപ്പിംഗ് വേഗത പ്രധാനമാണ്. ഓരോ** സംഖ്യാപരമായ** ഒരു ഓഡിറ്റബിൾ പാസിൽ റാറ്റ്ചെറ്റ് ബേസ്ലൈൻ 20% അയഞ്ഞു, ഘട്ടം `config/quality/quality-baseline.json` ൽ പ്രഖ്യാപിച്ചു:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| എന്താണ് മാറിയത്                                                                                                                                                                                                 | എവിടെ                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `metrics.*.value` — ലോവർ-ഇസ്-ബെറ്റർ കൗണ്ടുകൾ × 1.2, ഉയർന്നത്-മെച്ചപ്പെട്ട ശതമാനം ÷ 1.2 (കവറേജ് ഫ്ലോർ 60 സൂക്ഷിച്ചിരിക്കുന്നു, `eslintErrors` സ്റ്റേകൾ 0, `eslintWarnings` 0 → ശീതീകരിച്ച സപ്രഷൻ കൗണ്ടിൻ്റെ 20%) | `quality-baseline.json` (`_relax_velocity_2026_08_30` കുറിപ്പ് → മുമ്പുള്ള ഓരോന്നും ലിസ്റ്റുചെയ്യുന്നു) |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                                                                | `complexity-baseline.json`, `duplication-baseline.json`                                                 |
| `cap`, `testCap`, ഓരോ `frozen[*]` / `testFrozen[*]` ലൈൻ ക്യാപ് × 1.2                                                                                                                                            | `file-size-baseline.json`                                                                               |
| ഓരോ ഫയലിനും / ഓരോ ടിഎസ്-കോഡിനും × 1.2 എണ്ണം                                                                                                                                                                     | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json`  |
| `THRESHOLD` 36 → 30                                                                                                                                                                                             | `scripts/check/check-openapi-coverage.mjs`                                                              |
| `_policy.requireTighten === false` ആയിരിക്കുമ്പോൾ `--require-tighten` ഉപദേശമായി മാറുന്നു                                                                                                                        | `scripts/quality/check-quality-ratchet.mjs`                                                             |
| രാത്രിയിൽ `bank-ratchet-shrinks` താൽക്കാലികമായി നിർത്തുന്നു (അത് അളന്ന ചുരുങ്ങുകയും ഹെഡ്റൂം പഴയപടിയാക്കുകയും ചെയ്യും)                                                                                           | `.github/workflows/nightly-release-green.yml`                                                           |

അനുവദിക്കുന്നവർ (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) ആണ്** അല്ല** ബജറ്റുകൾ സ്പർശിച്ചിട്ടില്ല. Pass/fail പോളിസി ഗേറ്റുകൾ (രഹസ്യങ്ങൾ, SQL നിയമങ്ങൾ, docs/env കരാർ, i18n പാരിറ്റി, യൂണിറ്റ് ടെസ്റ്റുകൾ) മാറ്റമില്ലാത്ത — ഒരു റെഡ് ടെസ്റ്റ് ഇപ്പോഴും ഒരു ചുവന്ന പരിശോധനയാണ്.

**ടൂളിംഗ്**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — ഒരു ഷോട്ട് റിലാക്സേഷൻ (`scripts/quality/relax-baselines.mjs`); ഒരേ നോട്ടിൽ രണ്ടുതവണ ഓടാൻ വിസമ്മതിക്കുന്നു.
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — ഓരോ സംഖ്യാ ഗേറ്റും CI ചെയ്യുന്ന രീതിയിൽ അളക്കുകയും ഒരു ഗേറ്റിന് (`scripts/quality/baseline-headroom.mjs`) ശേഷിക്കുന്ന ഹെഡ്റൂം പ്രിൻ്റ് ചെയ്യുകയും ചെയ്യുന്നു. രാത്രിയിലെ `baseline-headroom` ജോലി, വർക്ക്ഫ്ലോ റൺ സംഗ്രഹത്തിൽ പട്ടിക പ്രസിദ്ധീകരിക്കുകയും അതിൻ്റെ JSON/Markdown റിപ്പോർട്ട് `baseline-headroom-<run_id>` ആയി അപ്ലോഡ് ചെയ്യുകയും 90 ദിവസത്തേക്ക് നിലനിർത്തുകയും ചെയ്യുന്നു. മുന്നറിയിപ്പും നിർണായകമായ വരികളും അവയുടെ തൊപ്പിയുടെ 10% ഉള്ളിലോ അതിനു മുകളിലോ ഉള്ള ഗേറ്റുകളെ തിരിച്ചറിയുന്നു. ബജറ്റുകൾ ഉപഭോഗം ചെയ്യുന്നതിനുള്ള മുൻകൂർ മുന്നറിയിപ്പായി ഈ റിപ്പോർട്ടുകൾ അവലോകനം ചെയ്യുക; കുറ്റകരമായ ഗേറ്റിൻ്റെ `_rebaseline_*` കുറിപ്പുകൾ പരിശോധിക്കുക. ജോലി മേലിൽ സ്ഥിരമായ ഒരു പ്രശ്നം സൃഷ്ടിക്കുകയോ അപ്ഡേറ്റ് ചെയ്യുകയോ ചെയ്യുന്നില്ല; #12149 മുമ്പത്തെ റിപ്പോർട്ട് ചരിത്രം സംരക്ഷിക്കുന്നു.

**2026-08-30 മുതൽ പുതിയ-കോഡ് മോഡ് (ക്ലീൻ-ആസ്-യു-കോഡ്) —, PR ഫാസ്റ്റ്-പാത്ത് മാത്രം**

`pull_request` ഇവൻ്റുകളിൽ `quality.yml` `--base-ref <PR base SHA>` ലേക്ക് `check:file-size`, `check:complexity-ratchets`, `check:dead-code` കടക്കുന്നു. `check:complexity-ratchets`, `check:dead-code` എന്നിവയ്ക്കായി ഗേറ്റ് HEAD മെർജ്-ബേസുമായി താരതമ്യം ചെയ്യുന്നു** PR സ്പർശിച്ച ഫയലുകളിലേക്ക് പരിമിതപ്പെടുത്തിയിരിക്കുന്നു** (`scripts/check/newCodeMode.mjs`: ലയന-അടിസ്ഥാനം ഒരു ത്രോവേ `git worktree` ൽ യാഥാർത്ഥ്യമാക്കപ്പെടുന്നു, ESLint/knip അവിടെ പ്രവർത്തിക്കുന്നു, HEAD ൽ, ഓരോ ഫയലിൻ്റെയും എണ്ണം വ്യത്യാസപ്പെട്ടിരിക്കുന്നു):

- **തടയുന്നു** — PR അത് മാറ്റിയ ഫയലുകളിൽ cyclomatic/cognitive ലംഘനങ്ങളോ ഡെഡ് എക്സ്പോർട്ടുകളോ ചേർത്തു (ലോഗിൽ `complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` );
- **ഉപദേശം** — ഗ്ലോബൽ ടോട്ടൽ vs. ഫ്രോസൺ ബേസ്ലൈൻ. പാരമ്പര്യമായി ലഭിച്ച ഡ്രിഫ്റ്റ് ഒരിക്കലും ഒരു നിരപരാധിയായ PR ചുവപ്പിക്കുന്നില്ല; റിലീസ് അനുരഞ്ജനത്തിൽ ഡ്രിഫ്റ്റ് വീണ്ടും ഫ്രീസ് ചെയ്യുകയും ഹെഡ്റൂം ജോലി നിരീക്ഷിക്കുകയും ചെയ്യുന്നു.

`check:file-size` അതിൻ്റേതായ നിബന്ധനകളിൽ (`scripts/check/check-file-size.mjs`, #8522) അടിസ്ഥാന ref ഉപയോഗിക്കുന്നു: ഇത് ട്രീയിലെ എല്ലാ ഉറവിടങ്ങളും ടെസ്റ്റ് ഫയലുകളും പരിശോധിക്കുന്നു, `git show` ഉപയോഗിച്ച് PR ബേസിൽ ഓരോരുത്തരുടെയും വരികളുടെ എണ്ണം വായിക്കുന്നു, കൂടാതെ ഒരു ഫയൽ അതിൻ്റെ ബേസ്ലൈൻ സീലിംഗിൻ്റെ വലുതായി വളരുമ്പോൾ മാത്രമേ പരാജയപ്പെടുകയുള്ളൂ (`frozen` / `testFrozen`, അല്ലെങ്കിൽ അടിസ്ഥാന വലുപ്പത്തിന് പുറത്തുള്ള `cap` `testCap` ഒരു ഫയൽ ഇതിനകം അടിത്തട്ടിൽ ഒഴുകിപ്പോയതിനാൽ ഒരു നിരപരാധിയായ PR ഒരിക്കലും ചുവപ്പാകില്ല.

`check:boundary:ratchet` അതിൻ്റെ സിംഗിൾ നമ്പറിന് (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) ഇതേ നിയമം ബാധകമാക്കുന്നു: PR ഇവൻ്റുകളിൽ `quality.yml` ഫാസ്റ്റ്-ഗേറ്റുകളും `ci.yml` ലിൻ്റ് ജോലിയും PR ബേസ് SHA കടന്നുപോകുന്നു, അടിസ്ഥാന പ്രതിബദ്ധത ഒരു `git archive` കയറ്റുമതിയിൽ നിന്ന് അളക്കുന്നു, കൂടാതെ PR അതിൻ്റെ `open-sse → src` സംഖ്യയുടെ വലിയ അളവിലും `metrics.boundaryOpenSseToSrc` എണ്ണത്തിലും കൂടുതലാകുമ്പോൾ മാത്രമേ പരാജയപ്പെടുകയുള്ളൂ. സീലിംഗിന് മുകളിലുള്ള ബേസ് ഡ്രിഫ്റ്റ് റിപ്പോർട്ട് ചെയ്യപ്പെടുന്നു (`base drift herdado`) എന്നാൽ ഒരിക്കലും ഒരു നിരപരാധിയായ PR ചുവപ്പിക്കില്ല; പുഷ് → മെയിൻ സമ്പൂർണ്ണ പരിധി നിലനിർത്തുന്നു, കൂടാതെ പരിഹരിക്കാനാകാത്ത അടിസ്ഥാന SHA ഒരു മുന്നറിയിപ്പോടെ അതിലേക്ക് മടങ്ങുന്നു. ആപേക്ഷിക പരാജയത്തിൽ, ഗേറ്റ് വിധിന് മുമ്പ് `[boundary] new edge: <from> → <to>` ആയി അടിത്തട്ടിൽ ഇല്ലാത്ത പത്ത് ഇംപോർട്ട് എഡ്ജുകൾ ലിസ്റ്റുചെയ്യുകയും അതിൽ എത്രയെണ്ണം ഒഴിവാക്കി എന്ന് റിപ്പോർട്ടുചെയ്യുകയും ചെയ്യുന്നു. GitHub പ്രവർത്തനങ്ങളിൽ, ലിസ്റ്റ് ചെയ്ത ഓരോ എഡ്ജും ഒരു പിശക് വ്യാഖ്യാനം നൽകുന്നു, അതിൻ്റെ പാത്ത് 200-പ്രദർശന പരിധിക്കുള്ളിൽ യോജിക്കുകയും ലെഗസി `##[` വർക്ക്ഫ്ലോ-കമാൻഡ് മാർക്കർ അടങ്ങിയിട്ടില്ലാതിരിക്കുകയും ചെയ്യുമ്പോൾ ഇറക്കുമതി ചെയ്യുന്ന ഫയലുമായി ലിങ്ക് ചെയ്തിരിക്കുന്നു.

ഒരു ഓമ്നി-ക്യൂ കാൻഡിഡേറ്റിന് ( `omni-queue/**` ലേക്കുള്ള പുഷ്, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) കാണുക) ഒരു പുൾ അഭ്യർത്ഥനയുടെ അതേ ട്രീറ്റ്മെൻ്റ് ലഭിക്കുന്നു: രണ്ട് വർക്ക്ഫ്ലോകളും കാൻഡിഡേറ്റ് ബേസിനെ (`needs.changes.outputs.candidateBase`) `--base-ref` ആയി കടന്നുപോകുന്നു, കൂടാതെ `check:ts7-diagnostics-ratchet` അതിനെതിരെയും പ്രവർത്തിക്കുന്നു. രണ്ട് പുതിയ-കോഡ് ഗേറ്റുകൾക്കായുള്ള താരതമ്യ അടിസ്ഥാനം SHA തന്നെയാണ്, മുകളിലെ ലയനത്തിൻ്റെ ആദ്യ രക്ഷകർത്താവല്ല, അതിനാൽ ബാച്ചിൻ്റെ ഓരോ പുൾ അഭ്യർത്ഥനയും വിലയിരുത്തപ്പെടുന്നു.

`workflow_dispatch` റണ്ണുകൾ, റിലീസ്-ഗ്രീൻ സ്വീപ്പ്, രാത്രിയിലെ ഹെഡ്റൂം ജോലി എന്നിവയ്ക്ക് PR അടിത്തറയില്ല, മാത്രമല്ല സമ്പൂർണ്ണ (ആഗോള) താരതമ്യം നിലനിർത്തുകയും ചെയ്യുന്നു. കവറേജ്, ഡ്യൂപ്ലിക്കേഷൻ, ടൈപ്പ്-കവറേജ് എന്നിവ ഇപ്പോൾ ആഗോളമായി തുടരുന്നു (അവരുടെ ടൂളുകൾ ഓരോ ഫയലിനും ഒരു വ്യത്യാസം വിലകുറഞ്ഞ രീതിയിൽ നിർമ്മിക്കുന്നില്ല) അതേ ചികിത്സയ്ക്കായി — കാൻഡിഡേറ്റുകൾ.

**v4.0-ൽ ഘട്ടം അടയ്ക്കുന്നു (LTS = മുമ്പത്തേക്കാൾ ഇറുകിയതാണ്, "സാധാരണ നിലയിലേക്ക് മടങ്ങുക" അല്ല)**

1. ശുദ്ധമായ `release/v4.0.0` നുറുങ്ങിൽ: റെക്കോർഡിനായി `npm run quality:headroom --json`, തുടർന്ന് `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, ഓരോ ടൈപ്പ് ചെക്ക് ഗേറ്റിൻ്റെയും `--update` — ഓരോ അടിസ്ഥാനരേഖയും അളന്ന മൂല്യത്തിലേക്ക് താഴുന്നു.
2. `quality-baseline.json` ൽ നിന്ന് `_policy` ഇല്ലാതാക്കുക (റീ-ആംസ് `--require-tighten`, രാത്രി ബാങ്കിംഗ്), `check-openapi-coverage.mjs` യിൽ `THRESHOLD = 36` (അല്ലെങ്കിൽ ഉയർന്നത്) പുനഃസ്ഥാപിക്കുക.
3. മോഡുലറൈസേഷൻ ഫലിച്ചിടത്ത് അളന്നതിലും കൂടുതൽ ശക്തമാക്കുക: ഫയൽ വലുപ്പം `cap` 1000 (അല്ലെങ്കിൽ 800), കവറേജ് ഫ്ലോറുകൾ + 5, മോഡുലറൈസ്ഡ് പാക്കേജുകൾക്കായി ഡെഡ് എക്സ്പോർട്ട് 0.

## റാച്ചറ്റ് ബേസ്ലൈൻ (`quality-baseline.json`)

റാച്ചറ്റ് എഞ്ചിൻ (`scripts/quality/check-quality-ratchet.mjs`) `quality-baseline.json` വായിച്ച്, പുതുതായി ശേഖരിച്ച `quality-metrics.json`-നുമായി താരതമ്യം ചെയ്യുന്നു. ഏതെങ്കിലും മെട്രിക് അതിന്റെ epsilon-നെക്കാൾ അധികം പിന്നോട്ടുപോയാൽ ബിൽഡ് പരാജയപ്പെടും. `ci.yml`-ൽ എഞ്ചിൻ ബേസ്ലൈനിലെ പരസ്പരം വേർതിരിച്ച രണ്ട് സ്ലൈസുകളിൽ രണ്ടുതവണ പ്രവർത്തിക്കുന്നു: `test-coverage`-ൽ `--only coverage.`, `quality-gate`-ൽ `--except coverage.` (കാണുക [കവറേജ് റാച്ചറ്റ് `test-coverage`-ൽ പ്രവർത്തിക്കുന്നു](#the-coverage-ratchet-runs-in-test-coverage)).

നിലവിൽ ട്രാക്ക് ചെയ്യുന്ന മെട്രിക്കുകൾ:

| മെട്രിക്              | ദിശ    | അർത്ഥം                                      |
| --------------------- | ------ | ------------------------------------------- |
| `eslintWarnings`      | `down` | ESLint മുന്നറിയിപ്പുകളുടെ എണ്ണം വർധിക്കരുത് |
| `coverage.statements` | `up`   | സ്റ്റേറ്റ്മെന്റ് കവറേജ് കുറയരുത്            |
| `coverage.lines`      | `up`   | ലൈൻ കവറേജ് കുറയരുത്                         |
| `coverage.functions`  | `up`   | ഫംഗ്ഷൻ കവറേജ് കുറയരുത്                      |
| `coverage.branches`   | `up`   | ബ്രാഞ്ച് കവറേജ് കുറയരുത്                    |

ഒരു യഥാർത്ഥ മെച്ചപ്പെടുത്തലിന് ശേഷം ബേസ്ലൈൻ അപ്ഡേറ്റ് ചെയ്യാൻ:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` ഫ്ലാഗ് നിലവിൽ അളന്ന മൂല്യങ്ങൾ `quality-baseline.json`-ലേക്ക് എഴുതുന്നു. ഒരു മെച്ചപ്പെടുത്തൽ ബാങ്ക് ചെയ്യുന്നത് റിലീസ്/നൈറ്റ്ലി ജോലിയാണ്, ഫീച്ചർ PR-ന്റേതല്ല: `--require-tighten` (ഘട്ടം 6A.5) ബാങ്ക് ചെയ്യാത്ത മെച്ചപ്പെടുത്തലിൽ റിലീസ് മോഡിൽ മാത്രം പരാജയപ്പെടുന്നു (push, schedule, റിലീസ് PR, ലോക്കൽ റണ്ണുകൾ). ഒരു ഫീച്ചർ PR-ൽ (`pr` ഗേറ്റ് മോഡ്) ഇത് മെച്ചപ്പെടുത്തലിനെ വിവരമായി പ്രിന്റ് ചെയ്ത് വിജയിക്കുന്നു; റിഗ്രഷൻ രണ്ട് മോഡുകളിലും പരാജയപ്പെടുന്നു. വേഗതാ ഘട്ടത്തിൽ ഇത് എല്ലായിടത്തും ഉപദേശാത്മകമാണ് (`_policy.requireTighten: false`). കാണുക
[റിലീസിൽ എഴുതുന്ന ജനറേറ്റഡ് ഫയലുകളും ഡിറൈവ്ഡ് ബേസ്ലൈനുകളും](#generated-files-and-derived-baselines-written-at-release).

### CodeQL റാച്ചറ്റ്: പുതുക്കൽ ഇടവേളയും മാനുവൽ ട്രിഗറും

**പരിധി.** ഒരു pull request-ൽ (`ci.yml` → `quality-gate`, `quality.yml` → `lint-guard` എന്നിവയിലെ `CODEQL_RATCHET_SCOPE: auto`) ഗേറ്റ് പരിശോധിക്കുന്നത് PR അവതരിപ്പിക്കുന്ന കാര്യങ്ങളാണ്: PR-യുടെ സ്വന്തം വിശകലനത്തിലെ (`refs/pull/N/head`, head commit-ൽ) തുറന്ന CodeQL അലർട്ടുകളിൽ, base branch-ൽ തുറന്നിട്ടില്ലാത്ത അലർട്ട് നമ്പറുകൾ. PR കുറഞ്ഞത് ഒരു അലർട്ടെങ്കിലും അവതരിപ്പിക്കുകയും, base എണ്ണവും അവതരിപ്പിച്ച അലർട്ടുകളും ചേർന്നത് `metrics.codeqlAlerts.value` കടക്കുകയും ചെയ്യുമ്പോഴേ ഇത് പരാജയപ്പെടൂ. head-ന്റെ വിശകലനത്തിനായി ഇത് `CODEQL_RATCHET_WAIT_SECONDS` (രണ്ട് workflow-കളിലും 900; `--wait` ഇതിനെ മറികടക്കും) വരെ കാത്തிருந்து ഓരോ 60 സെക്കൻഡിലും polling നടത്തുന്നു. 5xx ഒരിക്കൽ വീണ്ടും ശ്രമിക്കും. വിശകലനം ലഭ്യമല്ലെങ്കിൽ, അല്ലെങ്കിൽ മറ്റൊരു API പിശക് സംഭവിച്ചാൽ, ഇത് താഴെയുള്ള റിലീസ് പരിധിയിലേക്ക് fallback ചെയ്ത് ലോഗിൽ അതു വ്യക്തമാക്കും. base ഇതിനകം ceiling-നു മുകളിലായിരിക്കുമ്പോൾ, PR പരിധി PR check-ൽ ഒരു `::warning` annotation ("release over the CodeQL ceiling: N > M") പ്രിന്റ് ചെയ്യും, എന്നാൽ PR പരാജയപ്പെടില്ല. `node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>` ഉപയോഗിച്ച് ഒരു PR verdict ലോക്കലായി പുനർസൃഷ്ടിക്കാം.

**റിലീസ് പരിധി എവിടെയാണ് തടയുന്നത്.** റിലീസ് പരിധി default branch-ിലെ തുറന്ന അലർട്ടുകൾ ceiling-നോട് താരതമ്യം ചെയ്യുന്നു. ഇത് `main`-ലേക്കുള്ള push-ുകളിൽ മാത്രമാണ് തടയുന്നത്: `ci.yml`, `quality.yml` എന്നിവ `main`, `omni-queue/**` എന്നിവയ്ക്കു മാത്രമേ push-ൽ പ്രവർത്തിക്കൂ; omni-queue candidate-ൽ ഈ ഘട്ടം `continue-on-error` ആണ്; Release-Green ഇത് ഒരു DRIFT ഇനമായി രേഖപ്പെടുത്തുന്നു, അത് ഒരിക്കലും base-red തുറക്കില്ല. അതിനാൽ `main`-ന് മുമ്പ്, ceiling കവിഞ്ഞ റിലീസ് ഒന്നും തടയില്ല: 5 എന്ന base-ലേക്ക് ഓരോന്നായി ഒരു അലർട്ട് ചേർക്കുന്ന രണ്ട് PR-കളും വിജയിക്കും, കൂടാതെ release 7-ൽ എത്തും; പിന്നീടുള്ള PR-കളിലെ `::warning` ഒഴികെ red check ഉണ്ടാകില്ല. ഓപ്റ്റ്-ഇൻ ആയ `validate-release-green.mjs --codeql-hard` (സ്ഥിരസ്ഥിതിയായി ഓഫാണ്; ഉടമയുടെ തീരുമാനപ്രകാരം) ceiling-നു മുകളിലുള്ള അളന്ന എണ്ണം HARD ആക്കും, അതിനാൽ merge-കൾ തടയുന്ന base-red issue ഇത് തുറക്കും. അളക്കൽ ഒഴിവാക്കപ്പെട്ടാൽ അത് DRIFT ആയി തുടരും. ഇത് `nightly-release-green.yml`-ൽ ഓൺ ചെയ്യുന്നതിന് validation ഘട്ടത്തിൽ `security-events: read`, `GH_TOKEN` എന്നിവയും ആവശ്യമാണ്. അവ ഇല്ലെങ്കിൽ റാച്ചറ്റ് ഒഴിവാക്കപ്പെടുകയും ഇനം "not measured" എന്ന് റിപ്പോർട്ട് ചെയ്യുകയും ചെയ്യും.

റിലീസ് പരിധി വായിക്കുന്നത് **ഓരോ PR-ലും അല്ല, ഒരു schedule-ൽ പുതുക്കുന്ന repo state ആണ്.**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` `state: configured`, `schedule: weekly` എന്ന് റിപ്പോർട്ട് ചെയ്യുന്നു: ഇത് ഓരോ push-ലുമുള്ള വിശകലനമല്ല, GitHub-ന്റെ default-setup scan ആണ്. ഫലം: അലർട്ടുകൾ FIX ചെയ്യുന്ന ഒരു PR merge ചെയ്ത ശേഷവും, അടുത്ത scheduled scan പ്രവർത്തിക്കുന്നതുവരെ റിലീസ് പരിധി പഴയ, കൂടുതലുള്ള എണ്ണം വായിച്ചുകൊണ്ടിരിക്കും. തുറന്ന PR-കൾ PR പരിധിയിൽ വിലയിരുത്തപ്പെടുന്നതിനാൽ, പഴകിയ റിലീസ് എണ്ണം അവയെ ഇനി red ആക്കില്ല.

**മാനുവൽ പുതുക്കൽ**: `gh workflow run codeql.yml --ref release/vX.Y.Z` വിശകലനം വീണ്ടും പ്രവർത്തിപ്പിക്കുകയും ഏതാനും മിനിറ്റുകൾക്കുള്ളിൽ അലർട്ടുകൾ വീണ്ടും പ്രസിദ്ധീകരിക്കുകയും ചെയ്യും. ആദ്യം `.github/workflows/codeql.yml` വായിക്കുക — അതിന്റെ header ഇത് **GitHub-ന്റെ "default setup"-വുമായി conflicts ഉണ്ടാകുന്നതിനാൽ** `workflow_dispatch`-only ആണെന്ന് വിശദീകരിക്കുന്നു (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`). `push`/`pull_request`/`schedule` ട്രിഗറുകൾ പുനഃസ്ഥാപിക്കുന്നതിന് ആദ്യം ഒരു **ഉടമയുടെ നടപടി ആവശ്യമാണ്**: Settings → Code security → CodeQL: Default → Advanced. ആ switch ഇല്ലാതെ `schedule:` trigger ചേർക്കരുത് — അത് പരാജയപ്പെടുന്ന runs മാത്രമേ സൃഷ്ടിക്കൂ.

**എണ്ണം കുറഞ്ഞതിന് ശേഷം ബേസ്ലൈൻ കർശനമാക്കുക** — `node scripts/check/check-codeql-ratchet.mjs
--update` പുതിയ അളന്ന എണ്ണം `quality-baseline.json` → `metrics.codeqlAlerts.value`-ലേക്ക് എഴുതുന്നു; അതിനാൽ പഴയ ceiling-ലേക്ക് തിരിച്ചുള്ള റിഗ്രഷൻ റാച്ചറ്റ് നിശ്ശബ്ദമായി അനുവദിക്കില്ല. പ്രവർത്തിച്ച ഉദാഹരണം (2026-09-02/03): PR #12502 7 യഥാർത്ഥ അലർട്ടുകൾ പരിഹരിച്ചു (അളന്ന തുറന്ന അലർട്ടുകൾ 13 → 6); PR #12530 frozen baseline 11 → 6 ആയി കർശനമാക്കി; തുടർന്ന് ശേഷിച്ച 6 അലർട്ടുകൾ ഓരോ അലർട്ടിനുമുള്ള ന്യായീകരണത്തോടെ dismiss ചെയ്ത് തുറന്നവയുടെ എണ്ണം 0 ആയി കുറച്ചു.

**Dismissals ഓപ്പറേറ്ററുടെ തീരുമാനമാണ് (Hard Rule #14)** — dismissal comment-ൽ സാങ്കേതിക ന്യായീകരണം രേഖപ്പെടുത്താതെ ഒരിക്കലും CodeQL അലർട്ട് dismiss ചെയ്യരുത്: upstream-protocol ആവശ്യകതയ്ക്കായി `won't fix`, test fixture-നായി `used in tests`, CodeQL-ന് കാണാനാകാത്ത sanitizer-നായി `false positive` (മുൻനിദർശനം: `docs/security/ERROR_SANITIZATION.md`).

---

## ടെസ്റ്റ് റിട്രൈ നയം (WS5.4, v3.8.49)

റിട്രൈ ഓരോ റണ്ണറിനും പ്രത്യേകം ആയിരിക്കണം, ഒരിക്കലും ആഗോള ബ്ലാങ്കറ്റ് റിട്രൈ ആയിരിക്കരുത് — ബ്ലാങ്കറ്റ് റിട്രൈ യഥാർത്ഥ റിഗ്രഷനുകളെ
അദൃശ്യമായ ഫ്ലേക്കുകളാക്കി മാറ്റുന്നു:

| റണ്ണർ            | നയം                                                                                                                                    | കാരണം                                                                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Playwright (e2e) | CI-യിൽ മാത്രം `retries: 2`, കൂടാതെ `trace: on-first-retry` ഉപയോഗിക്കുക                                                                 | ബ്രൗസർ/നെറ്റ്വർക്ക് ടൈമിംഗ് യഥാർത്ഥത്തിൽ നിർണയിക്കാനാകാത്തതാണ്; ട്രേസോടുകൂടിയ ഏതൊരു റിട്രൈയും ഫ്ലേക്കിനെ രോഗനിർണയം നടത്താവുന്ന ആർട്ടിഫാക്റ്റാക്കി മാറ്റുന്നു |
| Vitest           | ആഗോള റിട്രൈ ഇല്ല. ഫ്ലേക്കിയാണെന്ന് തെളിയിച്ച ടെസ്റ്റിന് വ്യക്തമായ per-test റിട്രൈ നൽകണം (diff-ൽ ദൃശ്യമായിരിക്കണം, PR-ൽ റിവ്യൂ ചെയ്യണം) | ക്വാറന്റൈൻ ലിസ്റ്റ് റിപ്പോസിറ്ററിയിൽ തന്നെ നിലനിർത്തുന്നു, ഒരിക്കലും സുതാര്യമല്ലാത്തതാകില്ല                                                                  |
| node:test (unit) | ഒരിക്കലും റിട്രൈ ഇല്ല                                                                                                                  | ഫ്ലേക്കിയായ യൂണിറ്റ് ടെസ്റ്റ് ടെസ്റ്റിലെ ഒരു ബഗാണ് — അത് പരിഹരിക്കുക, വീണ്ടും പ്രവർത്തിപ്പിച്ച് ഫലം മാറ്റരുത്                                                |

ഫ്ലേക്ക് ടെലിമെട്രി ലഭിച്ചുകഴിഞ്ഞാൽ (WS5.2/5.3) ലക്ഷ്യമിടുന്ന SLOകൾ: ഓരോ ടെസ്റ്റിനും <1% ഫ്ലേക്ക് നിരക്ക്
("ഇപ്പോൾ പരിഹരിക്കുക" എന്ന പരിധി), ഓരോ പൈപ്പ്ലൈനിലും ≥95% പാസ് നിരക്ക്. വ്യവസായത്തിലെ റഫറൻസ് മൂല്യങ്ങൾ —
നമ്മുടെ സ്വന്തം അളവുകളെ അടിസ്ഥാനമാക്കി വീണ്ടും ക്രമീകരിക്കുക.

## റിലീസ്-തല റാച്ചറ്റ് ഡ്രിഫ്റ്റ് (WS5.5, v3.8.49)

ഒരു റാച്ചറ്റ് (ഫയൽ വലുപ്പം, സങ്കീർണ്ണത, eslint മുന്നറിയിപ്പുകൾ) ശുദ്ധമായ റിലീസ്
ടിപ്പിൽ റിഗ്രസ് ചെയ്യുമ്പോൾ — അതായത്, മെർജുകളുടെ **സംയോജനമാണ്** അതിനെ റിഗ്രസ് ചെയ്തത്, ഒരു PR-നും അതിന്റെ
സ്വന്തം ബ്രാഞ്ചിൽ ആ റിഗ്രഷൻ ഒറ്റയ്ക്ക് പുനരാവിഷ്കരിക്കാൻ കഴിയുന്നില്ല — പരിഹാരം **റിലീസ് ക്യാപ്റ്റന്റെ ഉത്തരവാദിത്തമാണ്; ഒരിക്കൽ മാത്രം,
റിലീസ് ബ്രാഞ്ചിൽ**: എക്സ്ട്രാക്ഷൻ/റീഫാക്ടർ ചെയ്യുന്നതിന് മുൻഗണന നൽകുക; രേഖപ്പെടുത്തിയ
ന്യായീകരണ എൻട്രിയോടുകൂടി മാത്രമേ റീബേസ്ലൈൻ ചെയ്യാവൂ. കോമ്പിനേഷൻ ഡ്രിഫ്റ്റ് ഒരിക്കലും ഒരു കോൺട്രിബ്യൂട്ടർ PR-ലേക്ക് തള്ളരുത്, കൂടാതെ
ഓരോ PR-നും പ്രത്യേകം റീബേസ്ലൈൻ ചെയ്യരുത് (അത് യഥാർത്ഥ റിഗ്രഷനുകൾ മറയ്ക്കുന്നു). ആദ്യം വേർതിരിച്ചറിയുക: നിങ്ങളുടെ PR ആണ് അതിന് കാരണമായതെന്ന് കരുതുന്നതിന് മുമ്പ്,
ഒരു പ്രോബ് വർക്ക്ട്രീയിൽ ശുദ്ധമായ ടിപ്പിനെതിരെ പരാജയം പുനരാവിഷ്കരിക്കുക.

## ജനറേറ്റ് ചെയ്ത ഫയലുകളും ഡിറൈവുചെയ്ത ബേസ്ലൈനുകളും (റിലീസ് സമയത്ത് എഴുതുന്നത്)

പ്ലാൻ 2026-11-13 ("ഡിറൈവുചെയ്ത നമ്പറുകളും ടെക്സ്റ്റുകളും റിലീസ് സമയത്ത് മാത്രം പരിഹരിക്കുന്നു"): ഒരു ഫീച്ചർ PR
**സോഴ്സ്** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, സ്കിൽ കാറ്റലോഗ്,
ഫ്രീ-ടയർ കാറ്റലോഗ്, ഒരു പുതിയ e2e സ്പെക് — മാറ്റുന്നു. ആ സോഴ്സിൽ നിന്ന് കണക്കാക്കുന്ന ഫയലുകൾ ഇത്
പുനഃസൃഷ്ടിക്കുന്നില്ല, കൂടാതെ അളന്ന മെച്ചപ്പെടുത്തൽ ഒരു ബേസ്ലൈനിൽ ബാങ്ക് ചെയ്യുന്നതുമില്ല. ആ ഫയലുകൾ ഒരിക്കൽ,
റിലീസ് റിഫ്രഷ് (`release:refresh-derived`) വഴിയോ nightly റിഫ്രഷ് PR വഴിയോ പുനഃഎഴുതപ്പെടുന്നു. ഇതിന് മുമ്പ്,
ഓരോ sibling PR-വും തനതായ പുനഃസൃഷ്ടിച്ച പകർപ്പ് ഉൾപ്പെടുത്തിയിരുന്നു, അത് അടുത്ത merge-ുമായി conflict ചെയ്തിരുന്നു
(2026-11-13: തുറന്ന 321 PR-കളിൽ 30 എണ്ണം `PROVIDER_REFERENCE.md` പുനഃഎഴുതി, 26–28 എണ്ണം README ഡയഗ്രാമുകൾ
പുനഃഎഴുതി).

**ഗാർഡ്.** `check:pr-derived-paths` (`pr-test-policy` job) `config/quality/derived-paths/`-ലെ ഒരു കുടുംബത്തിലെ
ഫയലിനെ സ്പർശിക്കുന്ന ഫീച്ചർ PR പരാജയപ്പെടുത്തുന്നു:

| കുടുംബം     | ഫയലുകൾ                                                                                                                                                                                                                                                          | പുനഃഎഴുതുന്നത്                                                                                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; ജനറേറ്റ് ചെയ്ത പന്ത്രണ്ട് README SVG-കൾ; `skills/*/references/**`; കസ്റ്റം ബ്ലോക്ക് ഇല്ലാത്ത `SKILL.md` ഫയലുകൾ | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (nightly), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                               | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                     |

റൈറ്റർമാർ (`release/v*`, `chore/derived-*`, ബേസ്ലൈനുകൾക്കായി `chore/bank-ratchet-*`) ഒഴിവാക്കപ്പെടുന്നു; ഒരു
കുടുംബവും അതിന്റെ companion-കളും മാത്രം മാറ്റുന്ന PR-വും അങ്ങനെ തന്നെ ( `generated`-നായി: ജനറേറ്റർ സ്ക്രിപ്റ്റുകൾ,
അവയുടെ ടെസ്റ്റുകൾ, agent-skill ഇൻപുട്ടുകൾ — `src/shared/constants/agentSkills.ts`, കൈയെഴുത്തായ `skills/**`
ഡോക്സ്, `docs/openapi.yaml` — കൂടാതെ `changelog.d/**`), ഉദാഹരണത്തിന് പുനഃസൃഷ്ടിച്ച SVG സഹിതമുള്ള hero
ലേഔട്ട് മാറ്റം, അല്ലെങ്കിൽ പുനഃസൃഷ്ടിച്ച `SKILL.md` ഫയലുകൾ വായിക്കുന്ന ടെസ്റ്റുള്ള skills പരിഹാരം. കൈയെഴുത്തായ
`<!-- skill:custom-start -->` ബ്ലോക്കുള്ള `SKILL.md` കുടുംബത്തിൽപ്പെടുന്നില്ല: അതിലെ custom ബ്ലോക്ക് ഒരു
ഫീച്ചറിനടുത്തായി തന്നെ എഡിറ്റ് ചെയ്യാവുന്നതാണ്.

Orphan cleanup-ഉം കുടുംബങ്ങൾ അടിസ്ഥാനമാക്കി പരിശോധിക്കപ്പെടുന്നില്ല: merge base-ൽ ആ mirror ഉണ്ടായിരിക്കുകയും
`<doc>` PR-ന്റെ head-ൽ ഇനി നിലനിൽക്കാതിരിക്കുകയും ചെയ്യുന്ന സാഹചര്യത്തിൽ ഒരു PR-ന്
`docs/i18n/<locale>/<doc>` ഇല്ലാതാക്കാം, കൂടാതെ അത്തരം ഡോക്യുമെന്റുകൾ `sources`-ൽ നിന്ന് നീക്കം ചെയ്യുന്നതിനായി
മാത്രം `.i18n-state.json` എഡിറ്റ് ചെയ്യാം. ഗാർഡ് ആ ഫയലുകളെ `orphan-cleanup` എന്നതിനു കീഴിൽ പട്ടികപ്പെടുത്തുന്നു.
ഇനിയും നിലനിൽക്കുന്ന ഒരു ഡോക്യുമെന്റിന്റെ mirror ഇല്ലാതാക്കുന്നത് ഇപ്പോഴും violation ആണ്: മറ്റൊരു pipeline-വും ആ
സ്ഥിതി ട്രാക്ക് ചെയ്യുന്നില്ല, കൂടാതെ `llm.txt`, `CHANGELOG.md` mirror-കൾക്ക് അവരുടേതായ റൈറ്റർമാരുണ്ട്.

**ഓരോ gate mode-ലുമുള്ള checks** (`scripts/check/lib/gateMode.mjs`; helper
`scripts/check/lib/derivedArtifactScope.mjs`):

| പരിശോധന                                                                     | `release` (push, schedule, release PR, local)                                                      | `pr` (feature PR, queue batch)                                                                                                                                                                                                                             |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | എല്ലാ skill-ുകളും generator output-നോട് തുല്യമായിരിക്കണം                                           | PR തിരുത്തുന്ന generated text (custom block-ിന് പുറത്തുള്ളത്) അല്ലെങ്കിൽ `references/` ഉൾപ്പെട്ട skill-ുകൾ മാത്രം; അല്ലാത്തപക്ഷം `SKIP reason=pr-mode`                                                                                                     |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | ഓരോ SVG-യും അതിന്റെ generator-നോട് തുല്യമായിരിക്കണം; ഓരോ spec-നും ഒരു timings entry ഉണ്ടായിരിക്കണം | PR തിരുത്തുന്ന artifacts മാത്രം; ബാക്കിയുള്ളവ `SKIP reason=pr-mode`; diff base ഇല്ലെങ്കിൽ → എല്ലാ artifacts-ുകളും വിലയിരുത്തും (fail-closed)                                                                                                               |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | എല്ലാ SVG-കളും                                                                                     | base resolve ചെയ്യുന്ന സാഹചര്യത്തിൽ PR തിരുത്തുന്ന SVG മാത്രം; `test-unit`-ന്റെ shallow PR checkout-ന് base ഇല്ലാത്തതിനാൽ അവിടെ test `SKIP reason=base-unresolved` ഉപയോഗിച്ച് skip ചെയ്യും, താരതമ്യത്തിന്റെ ഉത്തരവാദിത്തം `check:generated-artifacts`-നാണ് |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | ഓരോ spec-നും ഒരു entry ഉണ്ടായിരിക്കണം                                                              | SVG tests-ന്റെ അതേ നിയമം (പുതിയ spec median weight ഉപയോഗിച്ച് പ്രവർത്തിക്കും)                                                                                                                                                                              |
| `check-quality-ratchet.mjs --require-tighten`                               | bank ചെയ്യാത്ത improvement പരാജയപ്പെടും (`_policy` അല്ലെങ്കിൽ)                                     | improvement റിപ്പോർട്ട് ചെയ്യും, ഒരിക്കലും പരാജയമാകില്ല; regression ഇപ്പോഴും പരാജയപ്പെടും                                                                                                                                                                  |

Release mode-ൽ ഈ checks split ചെയ്യുന്നതിന് മുമ്പുണ്ടായിരുന്ന verdicts, exit codes, messages എന്നിവ നിലനിൽക്കും; പരിഹരിച്ച mode-ന്റെ പേര് നൽകുന്ന പരമാവധി ഒരു വരി മാത്രമേ ചേർക്കൂ (`[agent-skills-sync] mode=release (auto: local run)`).  
Tests node:test-ന്റെ `{ skip: releaseOnlyUnlessTouched(...) }` option ഉപയോഗിച്ച് skip ചെയ്യും; ഇത് `check:test-masking` report-only block-ൽ പട്ടികപ്പെടുത്തുന്നു (ഇത് `.skip(` അല്ലെങ്കിൽ `{ skip: true }` ഒന്നുമല്ലാത്തതിനാൽ hard skip ആയി കണക്കാക്കില്ല). `check:generated-artifacts` base resolve ചെയ്യാവുന്നിടത്ത് പ്രവർത്തിക്കും: job `lint` (`fetch-depth: 0`), `check:agent-skills-sync`-ന് തൊട്ടുപിന്നാലെ. Local ആയി, `npm run check:generated-artifacts -- --mode=pr` ഉപയോഗിച്ച് PR-ൽ ആ ഘട്ടം ഏത് കാര്യങ്ങളാണ് വിലയിരുത്തുന്നതെന്ന് കാണാം. `check:docs-counts`-ന്റെ provider-total cross-check ("Provider reference total (doc vs live modules)") counts gate-ന്റെ ഭാഗമാണ്, കൂടാതെ ആ gate-ന്റെ സ്വന്തം modes പിന്തുടരും.

ഒരു family-യിലും ഉൾപ്പെടാത്തവ, ഉദ്ദേശപൂർവ്വം: ആളുകൾ തീരുമാനിക്കുന്ന policy files (`gate-manifest.json`, allowlists, `admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`), കൂടാതെ ഒരു feature PR-ന് code-നൊപ്പം ഒരുമിച്ച് തിരുത്തേണ്ടിവരാവുന്ന ceilings (`quality-baseline.json` metric entries, typecheck/file-size/complexity baselines, `eslint-suppressions.json` — frozen violation ഒരു PR പരിഹരിക്കുമ്പോൾ pre-commit ESLint run ഇത് prune ചെയ്യും). `src/i18n/routeNamespaces.generated.json`-വും generated ആണെങ്കിലും feature PR-കളിൽ തന്നെ തുടരും: app ഇത് run time-ൽ import ചെയ്യുന്നതിനാൽ refresh വരുന്നതുവരെ കാത്തിരിക്കാനാവില്ല.

## റാച്ചറ്റ് ചുരുക്കങ്ങൾ ബാങ്ക് ചെയ്യൽ — താഴോട്ടുള്ള ദിശ (#8584)

റാച്ചറ്റ് പകുതി മാത്രമാണ് ഓട്ടോമാറ്റിക്, ഓട്ടോമാറ്റിക്കായിരിക്കുന്നത് തെറ്റായ പകുതിയുമാണ്. ഒരു പരിധി **ഉയർത്തുന്നത്**
പത്ത് സെക്കൻഡ് മാത്രം എടുക്കുന്ന മാനുവൽ JSON തിരുത്തലാണ്; പരാജയപ്പെടുന്ന PR-ന്റെ തടസ്സം നീക്കാനുള്ള ഏറ്റവും വേഗമേറിയ മാർഗവും അതാണ്.
ഒരു പരിധി **താഴ്ത്തുന്നതിന്**, ആരെങ്കിലും `--update` പ്രവർത്തിപ്പിച്ച് ഫലം കമ്മിറ്റ് ചെയ്യണം — കൂടാതെ
`bank-ratchet-shrinks` job വരുന്നതുവരെ ഒരു workflow-വും അത് പ്രവർത്തിപ്പിച്ചിരുന്നില്ല. അളന്ന ഫലം
(2026-07-25): 18 ഫ്രോസൺ ഫയലുകൾ ഇതിനകം 800-ലൈൻ പുതിയ-ഫയൽ പരിധിയിലോ അതിൽ താഴെയോ ആയിരുന്നു; ഏറ്റവും മോശമായത്
132× (`src/shared/validation/schemas.ts`, 2,523 പരിധി നിലനിർത്തുന്ന 19 വരികൾ); സങ്കീർണ്ണതാ പരിധി
~37 റീബേസ്ലൈൻ കുറിപ്പുകളിലൂടെ `1794 → 2169` ആയി ഉയർന്നു, കൃത്യമായി ഒരേയൊരു കുറവോടെ
(−1); കൂടാതെ "അടുത്ത സൈക്കിളിൽ `--update` വഴി കർശനമാക്കുക" എന്ന് 31 തവണ എഴുതിയെങ്കിലും
ഒരിക്കൽ മാത്രമാണ് പാലിക്കപ്പെട്ടത്. അതിന് അർഹത നൽകിയ കോഡിനേക്കാൾ കൂടുതൽ കാലം നിലനിൽക്കുന്ന ഒരു പരിധി, പൂർത്തിയാക്കിയ ഓരോ
ഡീകമ്പോസിഷനെയും നിശ്ശബ്ദമായി ആ ഫയൽ അടുത്തതായി തിരുത്തുന്നയാൾക്കുള്ള വളർച്ചാ അലവൻസാക്കി മാറ്റുന്നു.

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** ആ ലൂപ്പ് അടയ്ക്കുന്നു:

|                    |                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| പ്രവർത്തിക്കുന്നത് | `schedule` (ദിവസം 3×) + `workflow_dispatch` — മനഃപൂർവം `push`-ൽ **അല്ല**                                               |
| അളക്കുന്നത്        | ഏറ്റവും ഉയർന്ന `release/vX.Y.Z`; `release-green`-ലെ അതേ റെസല്യൂഷനും ഇൻജക്ഷൻ ഗാർഡും                                     |
| എഴുതുന്നത്         | `check:file-size --update`, `check:complexity-ratchets --update` എന്നിവ (രണ്ടും രൂപകൽപ്പനപ്രകാരം ചുരുക്കൽ മാത്രം)      |
| പരിശോധിക്കുന്നത്   | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                               |
| അയയ്ക്കുന്നത്      | റിലീസ് ബ്രാഞ്ചിനെതിരെ എല്ലായ്പ്പോഴും നിലവിലുള്ള ഒരൊറ്റ PR — നിർബന്ധിതമായി അപ്ഡേറ്റ് ചെയ്യും, ഒരിക്കലും സ്പാം ചെയ്യില്ല |

ബാങ്കിംഗ് ഓരോ പുഷിനും പകരം ബാച്ചായാണ് നടത്തുന്നത്, കാരണം അതിന് ലേറ്റൻസി ആവശ്യകതയില്ല (8h-നുള്ളിൽ
ഒരു ചുരുക്കം ബാങ്ക് ചെയ്താൽ മതി); അതേസമയം ഓരോ മെർജിനുമുള്ള റൺ, മെർജ് കാമ്പെയ്നുകളുടെ സമയത്ത് PR ബ്രാഞ്ച് ആവർത്തിച്ച്
റീബിൽഡ് ചെയ്യുകയും ഓരോ തവണയും സമ്പൂർണ്ണ ESLint പരിശോധനയ്ക്കുള്ള ചെലവ് വഹിക്കുകയും ചെയ്യും. കണ്ടെത്തൽ `push`-ൽ തന്നെ തുടരുന്നു
(`release-green`); ബാങ്കിംഗ് മാത്രമാണ് ബാച്ച് ചെയ്യുന്നത്.

### സുരക്ഷാ വെരിഫയർ

job മേൽനോട്ടമില്ലാതെ ബേസ്ലൈനുകളിലേക്ക് എഴുതുന്നതിനാൽ, അത് സ്വീകാര്യമാക്കുന്നത് `verify-ratchet-bank.mjs` ആണ്.
ഇത് `--update`-ന് ശേഷമുള്ള ട്രീയെ `HEAD`-മായി diff ചെയ്യുകയും, ഓരോ മാറ്റവും താഴെപ്പറയുന്നവയിൽ ഒന്നല്ലെങ്കിൽ,
**ഏതെങ്കിലും കമ്മിറ്റ് ഉണ്ടാകുന്നതിന് മുമ്പ് job നിർത്തലാക്കുകയും** ചെയ്യുന്നു — ഒരു PR-ഉം തുറക്കില്ല:

- `frozen` / `testFrozen` സംഖ്യാ എൻട്രി **താഴ്ത്തിയത്** അല്ലെങ്കിൽ **നീക്കിയത്**
- `complexity-baseline.json` → `count` **താഴ്ത്തിയത്**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **താഴ്ത്തിയത്**

മറ്റെന്തും പരാജയപ്പെടും: ഒരു സംഖ്യ ഉയർത്തുക, ഒരു എൻട്രി ചേർക്കുക, `cap`/`testCap` മാറ്റുക, അല്ലെങ്കിൽ
ഒരു `_rebaseline_*` കുറിപ്പ് ഇല്ലാതാക്കുക/വീണ്ടും എഴുതുക (ഓരോ പരിധിയും എന്തുകൊണ്ട് നിലവിലുണ്ട് എന്നതിനുള്ള ഓഡിറ്റ് ട്രെയിലാണ് ആ കുറിപ്പുകൾ;
ഫയൽ എൻട്രികൾക്കൊപ്പം അതേ `frozen` ഒബ്ജക്റ്റിനുള്ളിലാണ് അവ സൂക്ഷിച്ചിരിക്കുന്നത്).
ഒരു പരിധി ഉയർത്താൻ കഴിയുന്ന ബോട്ട് നിലവിലെ അവസ്ഥയെക്കാൾ തീർച്ചയായും മോശമായിരിക്കും. റിഗ്രഷൻ
ഗാർഡ്: `tests/unit/verify-ratchet-bank.test.ts`.

job ഒരിക്കലും `release/*`-ലേക്ക് പുഷ് ചെയ്യില്ല — ഒരു മനുഷ്യൻ PR മെർജ് ചെയ്യുന്നതിനാൽ, തെറ്റായ അളവ്
അവലോകനം ചെയ്യപ്പെടാതെ ഉൾപ്പെടാൻ കഴിയില്ല.

## അനുവദനീയ പട്ടിക നയം

മുൻകൂട്ടി നിലനിന്ന ലംഘനങ്ങളിൽ പരാജയപ്പെടാൻ കഴിയാത്ത എല്ലാ ഗേറ്റുകളും ഒരു മരവിപ്പിച്ച അനുവദനീയ പട്ടിക ഉപയോഗിക്കുന്നു
(ഉദാ., `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`). നയം ഇതാണ്:

**മൂലകാരണമാണ് പരിഹരിക്കേണ്ടത്; ലംഘനം മുൻകൂട്ടി നിലനിന്നതും അതേ PR-ൽ
പരിഹരിക്കാൻ കഴിയാത്തതുമായ സാഹചര്യങ്ങളിൽ മാത്രം അനുവദനീയ പട്ടിക ഉപയോഗിക്കുക.**

അനുവദനീയ പട്ടികയിൽ ഒരു എൻട്രി ചേർക്കുമ്പോൾ:

1. വിശദീകരണത്തോടുകൂടിയ ഒരു കമന്റ് ഉൾപ്പെടുത്തുക.
2. ട്രാക്കിംഗ് ഇഷ്യൂ പരാമർശിക്കുക (ഉദാ., `// #3498 — Phase 2 feature, not yet implemented`).
3. ലംഘനം പരിഹരിക്കുന്ന അതേ PR-ൽ എൻട്രി നീക്കം ചെയ്യുക — സജീവമായ ഒരു ലംഘനം ഇനി
   അടിച്ചമർത്താത്ത പഴകിയ എൻട്രി തന്നെ ഒരു തകരാറാണ് (നടപ്പിലാക്കിയാൽ 6A.3 stale-enforcement
   ഒരു അനാഥ അനുവദനീയ പട്ടിക എൻട്രിയിലുള്ള ഗേറ്റിൽ പരാജയപ്പെടും).

ടെസ്റ്റുകൾ വേഗത്തിൽ വിജയിപ്പിക്കാനായി അനുവദനീയ പട്ടിക എൻട്രികൾ ചേർക്കരുത്. വളർന്നുകൊണ്ടിരിക്കുന്ന
അനുവദനീയ പട്ടികയോടുകൂടിയ പച്ച ഗേറ്റ് ഗുണനിലവാരത്തെക്കുറിച്ചുള്ള തെറ്റായ ധാരണയാണ്.

### നിങ്ങളുടെ PR-ൽ ഒരു ഗേറ്റ് പരാജയപ്പെടുമ്പോൾ

1. **ഗേറ്റിന്റെ ഔട്ട്പുട്ട് ശ്രദ്ധാപൂർവം വായിക്കുക** — നിയമം ലംഘിച്ച കൃത്യമായ ഫയലോ സിംബലോ അത് വ്യക്തമാക്കുന്നു.
2. **ലംഘനം പരിഹരിക്കുക** — മിക്ക ഗേറ്റുകളും കോഡ് ശരിയായ ഉടൻ വിജയിക്കുന്ന നിർണയാത്മക ഫയൽസിസ്റ്റം പരിശോധനകളാണ്.
3. **ലംഘനം മുൻകൂട്ടി നിലനിന്നതാണെങ്കിൽ** (അതായത്, നിങ്ങൾ അത് അവതരിപ്പിച്ചിട്ടില്ലെങ്കിലും ഗേറ്റ് ഇപ്പോൾ അത് ഉൾക്കൊള്ളുന്നുവെങ്കിൽ): വിശദീകരണ കമന്റും ട്രാക്കിംഗ് ഇഷ്യൂവും സഹിതം അനുവദനീയ പട്ടിക എൻട്രി ചേർക്കുക.
4. **ഗേറ്റ് ഒരു റാച്ചറ്റാണെങ്കിൽ** (കവറേജ്, ESLint മുന്നറിയിപ്പുകൾ, ഡ്യൂപ്ലിക്കേഷൻ, സങ്കീർണ്ണത):
   നിങ്ങളുടെ മാറ്റം മെട്രിക് മോശമാക്കി. അടിസ്ഥാന പ്രശ്നം പരിഹരിക്കുക, അല്ലെങ്കിൽ (അപൂർവമായി മാത്രം)
   മാറ്റം ഉദ്ദേശ്യപ്രകാരമുള്ളതും മെട്രിക് കുറയുന്നത് അംഗീകരിക്കാവുന്നതുമായെങ്കിൽ
   `npm run quality:ratchet -- --update` പ്രവർത്തിപ്പിക്കുക — എന്നാൽ PR വിവരണത്തിൽ കാരണം രേഖപ്പെടുത്തുക.
5. **ഉപദേശാത്മക ഗേറ്റുകൾ** (`continue-on-error: true`) വിവരാവശ്യത്തിനുള്ളവയാണ് — അവ
   ലയനം തടയില്ലെങ്കിലും CI സംഗ്രഹത്തിൽ പ്രത്യക്ഷപ്പെടും. എന്നിരുന്നാലും അവ പരിഹരിക്കുക.

---

## ഒരു പുതിയ ഗേറ്റ് ചേർക്കൽ

1. `scripts/check/check-<name>.mjs` (അല്ലെങ്കിൽ `.ts`) സൃഷ്ടിക്കുക. നയ ഗേറ്റുകൾ 0/1 നിലയിൽ പുറത്തുകടക്കുന്നു.
   റാച്ചെറ്റ്-രീതിയിലുള്ള ഗേറ്റുകൾ `collect-metrics.mjs` വഴി `quality-metrics.json`-ലേക്ക് ഒരു മെട്രിക് പുറപ്പെടുവിക്കുന്നു.
2. `package.json`-ലേക്ക് `"check:<name>": "node scripts/check/check-<name>.mjs"` ചേർക്കുക.
3. ഉചിതമായ ജോബിന് കീഴിൽ `.github/workflows/ci.yml`-ൽ അത് ബന്ധിപ്പിക്കുക
   (നയം → `lint` അല്ലെങ്കിൽ `docs-sync-strict`; റാച്ചെറ്റ് → `quality-gate`).
4. അതിന് ഒരു അനുവദനീയ പട്ടികയുണ്ടെങ്കിൽ, കാലഹരണപ്പെട്ട എൻട്രികൾ സ്വയമേവ കണ്ടെത്തുന്നതിനായി
   `scripts/check/lib/allowlist.mjs`-ൽ നിന്നുള്ള `reportStaleEntries()` പ്രയോഗിക്കുക.
5. ഗേറ്റിന്റെ കണ്ടെത്തൽ ലോജിക് ഉൾക്കൊള്ളുന്ന ഒരു ടെസ്റ്റ് `tests/unit/build/`-ൽ എഴുതുക.
6. ഈ പ്രമാണം അപ്ഡേറ്റ് ചെയ്യുക (പ്രസക്തമായ ജോബ് പട്ടികയിൽ ഒരു വരി ചേർക്കുക).

---

## ഏജന്റ് ടൂളിംഗ്: ലൂപ്പിനുള്ളിലെ LSP (ഓപ്റ്റ്-ഇൻ)

CI ഗേറ്റുകൾക്ക് പുറമേ, OmniRoute ഒരു **ഓപ്റ്റ്-ഇൻ** `agent-lsp` സ്കാഫോൾഡ്
(ഒരു പ്രോജക്റ്റ്-തല `.mcp.json`, Fase 7 Task 15) ഉൾപ്പെടുത്തിയിട്ടുണ്ട്. കോഡിംഗ് ഏജന്റുകൾക്ക് ഒരു TypeScript ലാംഗ്വേജ് സർവർ ലഭ്യമാക്കാൻ `.mcp.json`
സൃഷ്ടിക്കുക; അങ്ങനെ അവർ കോഡ് എഴുതുന്നതിന് **മുമ്പ്** സിംബലുകളും /
ഡയഗ്നോസ്റ്റിക്സും പരിഹരിക്കും — ഉറവിടത്തിൽത്തന്നെ "കെട്ടിച്ചമച്ച സിംബൽ" പിശകുകൾ കുറയ്ക്കുന്ന
`typecheck:core`-ന്റെ കംപൈൽ-ബിഫോർ-ക്ലെയിം സഹചാരിയാണിത്. ഇത് മനഃപൂർവം
സ്വയമേവ ലോഡ് ചെയ്യപ്പെടുന്നില്ല (MCP↔LSP ബ്രിഡ്ജ് നിങ്ങൾ തിരഞ്ഞെടുത്ത് പരിശോധിക്കണം); തകരാറുള്ള ഒരു എൻട്രി ഒരു
കണക്ഷൻ പിശക് ലോഗ് ചെയ്യുക മാത്രമേ ചെയ്യൂ, സെഷനുകളെ ഒരിക്കലും തകർക്കുകയില്ല.

---

## യുക്തിസഹീകരണ ബാക്ക്ലോഗ് (ROI അവലോകനം — ഘട്ടം 9 തരംഗം 3)

ഈ ഇൻവെന്ററി 2026-06-17-ന് `ci.yml`-നെതിരെ പുനഃസമന്വയിപ്പിച്ചതാണ് (മുൻ പതിപ്പിൽ
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` എന്നിവ ഉൾപ്പെട്ടിരുന്നില്ല). പുനഃസമന്വയിപ്പിച്ച
സെറ്റിന്റെ ROI അവലോകനത്തിൽ താഴെപ്പറയുന്ന യുക്തിസഹീകരണ സ്ഥാനാർഥികളെ കണ്ടെത്തി.
**മർജുകൾ മെക്കാനിക്കൽ CI മാറ്റങ്ങളാണ്; ഫ്ലിപ്പുകൾ/ഡ്രോപ്പുകൾ ഓപ്പറേറ്റർക്കായി മാറ്റിവെച്ച
നയപരമായ തീരുമാനങ്ങളാണ്.** താഴെപ്പറയുന്നവയിൽ ഒന്നും ഇതുവരെ പ്രയോഗിച്ചിട്ടില്ല.

**മുകളിൽ രേഖപ്പെടുത്താതെ പോയവയും** (അഡ്വൈസറി, കുറഞ്ഞ സിഗ്നൽ): `docs-lint` ജോബ്
(markdownlint + Vale, മുഴുവൻ ജോബിനും `continue-on-error`) കൂടാതെ സ്വതന്ത്ര സ്കാനർ
വർക്ക്ഫ്ലോകളായ `semgrep.yml` / `codeql.yml` / `scorecard.yml`. `semgrepFindings: 0` എന്നത്
`quality-baseline.json`-ലുണ്ട്, പക്ഷേ `ci.yml`-ലെ ബ്ലോക്കിംഗ് റാച്ചറ്റുമായി ബന്ധിപ്പിച്ചിട്ടില്ല —
മെട്രിക് നിലവിൽ അനാഥമാണ്.

### മർജ് / ഡീഡ്യൂപ്പ് (മെക്കാനിക്കൽ, കുറഞ്ഞ അപകടസാധ്യത)

ഓരോ സ്ഥാനാർഥിയെയും 2026-06-17-ന് ലൈവ് ഗേറ്റ് നിലയ്ക്കെതിരെ സാധൂകരിച്ചു
(വിശ്വസിക്കൂ, പക്ഷേ പരിശോധിക്കൂ); വ്യക്തമായി തോന്നിയ പല മർജുകളിലും കടബാധ്യത മറഞ്ഞിരുന്നതായി
കണ്ടെത്തി, അതിനാൽ അവ **നേരിട്ട് പ്രയോഗിക്കാവുന്നവയല്ല**.

- **`check:docs-sync` രണ്ടുതവണ പ്രവർത്തിക്കുന്നു** — `lint` ജോബിൽ സ്വതന്ത്രമായും വീണ്ടും `check:docs-all`-ന്റെ ഉള്ളിൽ (`docs-sync-strict`), കൂടാതെ husky pre-commit ഹുക്കിലും. ✅ **പൂർത്തിയായി** — സ്വതന്ത്രമായ `lint` invocation നീക്കം ചെയ്തു.
- **CVE സ്കാനിംഗ്** — ❌ **വൃത്തിയായ മർജല്ല.** `audit:deps` ഉയർന്നതും നിർണായകവുമായ അഡ്വൈസറികൾ ബ്ലോക്ക് ചെയ്യുന്നു (PR അല്ലാത്ത റണ്ണുകളിലും dependency manifest മാറ്റുന്ന pull requestുകളിലും), കൂടാതെ അഞ്ച് lockfile-കളിലുമുള്ള അപൂർണ്ണ ഓഡിറ്റുകളെയും തടയുന്നു. `check:vuln-ratchet` (osv), ചെക്ക്-ഇൻ ചെയ്ത baseline-നെ അപേക്ഷിച്ചുള്ള _regression_-ൽ പരാജയപ്പെടുകയും ആവശ്യമായിടത്ത് കാണാതായ അളവുകൾ നിരസിക്കുകയും ചെയ്യുന്നു. നിശ്ചിത npm severity threshold, സ്വതന്ത്ര package audit receipts, OSV baseline check എന്നിവ നിലനിർത്താൻ രണ്ടും സൂക്ഷിക്കുക.

### Dependency advisory ഒഴിവാക്കലുകൾ

`config/quality/dependency-audit-exceptions.json`-ൽ `audit:deps`യും
`check:vuln-ratchet`യും പരിഹാരം വരുത്താൻ കഴിയാത്ത കാലയളവിൽ മാറ്റിവെക്കുന്ന അഡ്വൈസറികൾ
സൂക്ഷിക്കുന്നു (`scripts/lib/dependency-audit-exceptions.mjs`). ഒരു എൻട്രിയിൽ ഒരു പതിപ്പിന്
താഴെയുള്ള ഒരു package, അത് ഉൾക്കൊള്ളുന്ന GHSA id-കൾ, അത് ആവശ്യപ്പെടാൻ അനുവദിച്ചിരിക്കുന്ന
dev parent-ുകൾ, ഒരു `expiresAt`, ഒരു tracking issue, കാരണം എന്നിവ രേഖപ്പെടുത്തുന്നു. ഒരു
എൻട്രി താഴെപ്പറയുന്നവ നിലനിൽക്കുന്ന സമയത്ത് മാത്രമേ പ്രാബല്യത്തിൽ വരൂ:

- ആ lockfile-ൽ പരിഹാര പതിപ്പിനേക്കാൾ താഴെയുള്ള package-ന്റെ എല്ലാ പകർപ്പുകളും `dev: true` ആയിരിക്കണം, കൂടാതെ ലിസ്റ്റ് ചെയ്ത dev parent-ുകൾ മാത്രമേ അത് ആവശ്യപ്പെടാവൂ (ഒരു production path ഉണ്ടെങ്കിൽ ഗേറ്റ് പരാജയപ്പെടും);
- അഡ്വൈസറി ലിസ്റ്റ് ചെയ്തിരിക്കണം, കൂടാതെ critical ആയിരിക്കരുത് (പുതിയതോ critical ആയതോ ആയ അഡ്വൈസറി ഇപ്പോഴും ബ്ലോക്ക് ചെയ്യും);
- അത് കാലഹരണപ്പെട്ടിരിക്കരുത്, കൂടാതെ `retireWhenLatest`-ലെ ഏറ്റവും പുതിയ റിലീസുകൾ fixed major-നെ ആശ്രയിക്കുന്നതുവരെ എത്തിയിരിക്കരുത്.

ഒരു എൻട്രി ചേർക്കുകയോ നീട്ടുകയോ ചെയ്യുന്നത് ഉടമയുടെ തീരുമാനമാണ്. നിലവിലെ എൻട്രി: 8.0.0-നു
താഴെയുള്ള `tar` (#21921).

- **Cycle detection** — ✅ **പൂർത്തിയായി** (#15159 G-01/G-02). പഴയ ടെക്സ്റ്റിൽ `check:cycles`-നെ "പച്ച, ക്രമീകരിച്ച" ഗേറ്റ് എന്ന് വിളിക്കുകയും `check:circular-deps` (dpdm) 91 cycle-ുകൾ റിപ്പോർട്ട് ചെയ്തതിനാൽ അത് ബ്ലോക്കിംഗ് ആയി നിലനിർത്തണമെന്ന് ന്യായീകരിക്കുകയും ചെയ്തിരുന്നു. ആ പച്ചനില **തെറ്റായ പച്ചനില** ആയിരുന്നു: `check:cycles` 5 ഉപഡയറക്ടറികൾ (450 ഫയലുകൾ) മാത്രം സ്കാൻ ചെയ്തു, സ്റ്റാറ്റിക് `import|export … from`-നോട് മാത്രം പൊരുത്തപ്പെട്ടു, കൂടാതെ എല്ലാ `@/`-യും `@omniroute/open-sse/`-യും specifier-ുകൾ ഒഴിവാക്കി; അതിനാൽ റിപ്പോയിൽ ആധിപത്യം പുലർത്തിയ dynamic-import + alias cycle-ുകൾ കാണാൻ അതിന് കഴിഞ്ഞില്ല. പരിഹരിച്ചു: ഗേറ്റ് ഇപ്പോൾ `src` + `open-sse` (5023 ഫയലുകൾ) പരിശോധിക്കുകയും, TypeScript AST-യിൽ നിന്ന് specifier-ുകൾ ശേഖരിക്കുകയും ചെയ്യുന്നു (`import("…")` കണക്കാക്കും, type-position `typeof import("…")` കണക്കാക്കില്ല), കൂടാതെ tsconfig `paths` പരിഹരിക്കുകയും ചെയ്യുന്നു. ഇത് 0 അല്ല, **14** cycle-ുകൾ കണ്ടെത്തുന്നു. നിലവിലുള്ള 14 cycle-ുകൾ ഒരു ഗേറ്റ് PR-ൽ പരിഹരിക്കാൻ കഴിയാത്തതിനാൽ, `check:cycles` ഇപ്പോൾ ഒരു **റാച്ചറ്റാണ്** (`--ratchet`, `quality-baseline.json`-ലെ `metrics.cycles.value = 14` ceiling, `direction: down`) — ഇത് _regression_-നെ തടയുന്നു, എണ്ണം കുറയാൻ മാത്രമേ കഴിയൂ. CI `npm run check:cycles:ratchet` പ്രവർത്തിപ്പിക്കുന്നു. Burn-down **A-01**-നൊപ്പം നടക്കുന്നു. കൂടുതൽ വിപുലമായ രണ്ടാമത്തെ അഭിപ്രായമായി `check:circular-deps` (dpdm) അഡ്വൈസറിയായി തുടരുന്നു.
- **Complexity** — ✅ **പൂർത്തിയായി** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): ഒരു ESLint walk, `ruleId` അനുസരിച്ചുള്ള എണ്ണൽ; അതിനാൽ cyclomatic+max-lines, cognitive baseline-ുകൾ സ്വതന്ത്രമായി തുടരുന്നു; വ്യക്തിഗത `check:complexity` / `check:cognitive-complexity` പ്രാദേശിക `--update`-നായി നിലനിൽക്കും.
- **`/api` anti-hallucination** — ✅ **പൂർത്തിയായി** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api`-യുടെ ഒരു FS inventory; openapi-routes + docs-symbols ഇപ്പോഴും സ്വതന്ത്രമായി റിപ്പോർട്ട് ചെയ്യുന്നു; വ്യക്തിഗതവ പ്രാദേശിക റണ്ണുകൾക്കായി നിലനിൽക്കും.
- **`check:node-runtime` 11 ജോബുകളിൽ പ്രവർത്തിക്കുന്നു** — ⚠️ **കുറഞ്ഞ ROI.** ഓരോന്നും വേറിട്ട runner ആണ്, കൂടാതെ check <1s ആണ്; ഒരു വിലകുറഞ്ഞ per-job guard നഷ്ടപ്പെടുന്നതിനെതിരെ ആകെ ലാഭം ഏകദേശം ~10s മാത്രം. ഈ മാറ്റത്തിനുള്ള churn ന്യായീകരിക്കാനാകില്ല.
- **CI lint-ിലെ `typecheck:noimplicit:core`** — ✅ **lint ജോബിൽ നിന്ന് നീക്കം ചെയ്തു** (അഡ്വൈസറിയായ `continue-on-error` ആയിരുന്നു); ബ്ലോക്കിംഗ് type surface `typecheck:core` + `check:type-coverage` ആണ്. Local script നിലനിർത്തി.

### ഫ്ലിപ്പ് / തീരുമാനിക്കുക (ഓപ്പറേറ്റർ നയം)

- `check:openapi-security-tiers` (അഡ്വൈസറി) — ❌ **വൃത്തിയായി ഫ്ലിപ്പ് ചെയ്യാനാകില്ല.** `LOCAL_ONLY_API_PREFIXES`-ന് കീഴിലുള്ള നിരവധി `traffic-inspector` routes-ൽ `x-loopback-only: true` annotation ഇല്ലെന്ന് ഇത് മുന്നറിയിപ്പ് നൽകുന്നു, എങ്കിലും exit 0 ചെയ്യുന്നു. ഇത് enforced ആക്കാൻ ആദ്യം `openapi.yaml`-ൽ ആ annotation-ുകൾ ചേർക്കണം.
- `typecheck:noimplicit:core` (അഡ്വൈസറി) — ബ്ലോക്കിംഗ് `check:type-coverage` ratchet ഇത് വലിയ തോതിൽ ഉൾക്കൊള്ളുന്നു. ഒരു ratchet ആക്കി മാറ്റുകയോ redundant ആയ രണ്ടാമത്തെ `tsc` pass ഒഴിവാക്കുകയോ ചെയ്യുക.
- `test:vitest:ui` (ഇപ്പോൾ **blocking**) — നിലവിലുള്ള പരാജയങ്ങൾ `vitest.config.ts`-ൽ `// #8618` tracking comments ഉപയോഗിച്ച് വ്യക്തമായി ഒഴിവാക്കിയിട്ടുണ്ട്; പുതിയ പരാജയങ്ങൾ ജോബ് പരാജയപ്പെടുത്തും.
- `check:secrets` (gitleaks, 3 രേഖപ്പെടുത്തിയ false-positive-ുകളിൽ frozen ആയ blocking ratchet) — 0-ൽ എത്താൻ ആ 3-നും allowlist നൽകുക, അല്ലെങ്കിൽ advisory ആയി തരംതാഴ്ത്തുക. GitHub native secret-scanning + `check:public-creds` എന്നിവയുമായി overlap ഉണ്ട്.
- `check:pr-evidence` (blocking, PR-body prose grep ചെയ്യുന്നു) — false-positive ഉണ്ടാകാനുള്ള സാധ്യത കൂടുതലാണ്; ഇത് ഒഴിവാക്കിയാൽ Hard Rule #18-ന്റെ enforcement ദുർബലമാകും, അതിനാൽ ഇത് യഥാർത്ഥ നയപരമായ തീരുമാനമാണ്.
- `semgrep` (advisory standalone) — OWASP കുടുംബങ്ങൾക്കായി CodeQL-ുമായി overlap ചെയ്യുന്നു; അതിന്റെ baseline ഒരു ratchet-ുമായി ബന്ധിപ്പിക്കുകയോ ഒഴിവാക്കുകയോ ചെയ്യുക.

## അനുബന്ധ ഡോക്യുമെന്റേഷൻ

- Supply-chain (provenance, SBOM, Trivy, Scorecard): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — കീ-സെറ്റ് സമതുല്യതാ ഗേറ്റ്

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, job `i18n-ui-coverage`).
ഓരോ `src/i18n/messages/<locale>.json`-ലെയും ലീഫ് കീ-സെറ്റിനെ `en.json`-വുമായി താരതമ്യം ചെയ്യുകയും,
കീ ചേർത്ത സമയമെന്തായാലും, ഏതെങ്കിലും ലീഫ് ഇല്ലാതെയോ അധികമായോ ഉണ്ടെങ്കിൽ പരാജയപ്പെടുകയും ചെയ്യുന്നു.
`__MISSING__:` പ്ലേസ്ഹോൾഡറുകൾ നിലവിലുള്ളതായി കണക്കാക്കുന്നു (അവയുടെ ഉള്ളടക്കം ratio gate-ന്റെ
ബിസിനസ് ലാജിക്കിൽപ്പെടുന്നു). രണ്ട് diff-അടിസ്ഥാനത്തിലുള്ള/ശതമാന ഗേറ്റുകളുടെ പൂർണ്ണ പൂരകമാണിത്:
`check-ui-keys-coverage` ഓരോ locale-ക്കും 80 % floor നിർബന്ധമാക്കുന്നു (ഏകദേശം 13,000-ൽ 43 കീകൾ
ഇല്ലാതിരുന്നാലും 99.7 % ആയി വായിക്കും), കൂടാതെ `check-new-key-coverage` `en.json`-ലേക്ക് PR ചേർക്കുന്ന
കീകൾ മാത്രം വിലയിരുത്തുന്നു. ഒരു locale batch അതിന്റെ branch cut ചെയ്ത ദിവസത്തെ `en.json`-ൽ നിന്ന്
ജനറേറ്റ് ചെയ്യപ്പെടുകയും, base കൂടുതൽ കീകൾ ചേർക്കുന്നതിനിടെ ദിവസങ്ങളോളം വിവർത്തനം ചെയ്യപ്പെടുകയും
ചെയ്യുന്നു; batch PR സ്വയം കീ ഒന്നും ചേർക്കുന്നില്ല, അതിനാൽ batch 1 (#13044) ഒൻപത് locale-കളിൽ
43 കീകൾ കുറവായി എത്തിയപ്പോഴും batch 2 (#13660) എട്ട് locale-കളിൽ 10 കീകൾ കുറവായി എത്തിയപ്പോഴും
രണ്ട് sibling-ുകളും നിശ്ശബ്ദമായി തുടർന്നു (2026-09-15). ചുവന്ന ഗേറ്റ് പരിഹരിക്കാൻ
`node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` ഉപയോഗിക്കുക; ഒരു `extra`
ലീഫ് source-ൽ നിന്ന് നീക്കം ചെയ്തതിനെ സൂചിപ്പിക്കുന്നു — `sync-ui-keys` അത് നീക്കം ചെയ്യും
(`--prune-extra`, default). പരാജയപ്പെടുത്താതെ റിപ്പോർട്ട് ചെയ്യാൻ `--warn` ഉപയോഗിക്കുക.
`--catalog=cli` `bin/cli/locales`-ലും ഇതേ താരതമ്യം നടത്തുന്നു
(`npm run i18n:check-keys:cli`); രണ്ട് ഘട്ടങ്ങളും `i18n-ui-coverage` job-ലാണ്. ഈ absolute check
release mode-ൽ മാത്രം പ്രവർത്തിക്കുന്നു: ഒരു feature PR-ന് `SKIP reason=pr-mode` കാണുകയും,
പരിഹാരം release refresh-ലോ translation wave-ലോ നടത്തുകയും വേണം, feature PR-ൽ അല്ല; locale
catalog-ുകളിൽ മാറ്റം വരുത്തുന്ന ഒരു PR-ൽ അവയിൽ ഓരോന്നും merge base-നോട് താരതമ്യം ചെയ്താണ്
വിലയിരുത്തപ്പെടുന്നത് (`i18n-ui-coverage` job-ലെ "Two modes" കാണുക).

#### `check-new-key-coverage` — പുതിയ കീ i18n ഗേറ്റ്

`check-ui-value-drift`-ന്റെ sibling ആണിത്. translations മാറ്റിവെച്ചിരിക്കെ ഒരു English value
**rewritten** ചെയ്തതിനെ അത് കണ്ടെത്തുന്നു; ചില locale-കൾക്ക് ലഭിക്കാതെ ഒരു English key
**added** ചെയ്തതിനെ ഇത് കണ്ടെത്തുന്നു.

`check-ui-keys-coverage`-ന് ഈ വിഭാഗം കണ്ടെത്താനാകില്ല: ഓരോ locale-ക്കും അത് ഒരു percentage floor
നിർബന്ധമാക്കുന്നു, ഏകദേശം 13,000 ലീഫുകളിൽ പതിനൊന്ന് കീകൾ ഇല്ലാതിരുന്നാലും coverage 99.9 % ആയി
തുടരും. ഓരോ ഭാഷയ്ക്കുമുള്ള ഒരു ശതമാനം കൊണ്ട് "ഈ feature വിവർത്തനം ചെയ്യാതെ shipped ചെയ്തു"
എന്ന് പ്രകടിപ്പിക്കാനാകില്ല — text ഇല്ലാത്ത ഒരു പുതിയ locale-ൽ മുഴുവൻ feature-വും എത്തിച്ചേരുകയും
നമ്പർ ഒരിക്കലും മാറാതിരിക്കുകയും ചെയ്യാം.

ഇത് രേഖപ്പെടുത്തുന്ന incident ഇതാണ്: Orchestration Canvas-ന്റെ Phase 3, അന്നുണ്ടായിരുന്ന 42 locale-കളിൽ
തന്റെ പതിനൊന്ന് കീകൾ വിവർത്തനം ചെയ്തു. മണിക്കൂറുകൾക്കുശേഷം EU-language batch (#13044) repo-യെ
51 locale-കളാക്കി, കൂടാതെ പുതുതായി വന്ന ഒൻപത് (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`)
locale-കൾക്ക് അവ ഒരിക്കലും ലഭിച്ചില്ല. `deepMergeFallback` ഇല്ലാത്ത കീയ്ക്ക് പകരം English നൽകുന്നതിനാൽ,
failure mode ശൂന്യമായ UI അല്ല, വിവർത്തനം ചെയ്യാത്ത UI ആയിരുന്നു — യഥാർത്ഥവും രൂപകൽപ്പനാപരമായി
നിശ്ശബ്ദവുമായിരുന്നു.

അതിന്റെ sibling പോലെ ഇതും **diff-aware** ആണ്; merge base-ലെ English-നെ working tree-യുമായി
താരതമ്യം ചെയ്യുന്നതിനാൽ, മുമ്പുണ്ടായിരുന്ന gaps മാറ്റമില്ലാതെ തുടരുകയും gate പ്രവർത്തനക്ഷമമാക്കാൻ
migration ആവശ്യമില്ലാതിരിക്കുകയും ചെയ്തു.

**A `__MISSING__:<english>` marker does not satisfy it (since 2026-09-17).** ഇത് മുമ്പ്
രേഖപ്പെടുത്തിയ deferral ആയിരുന്നു — runtime ശരിയായ English-ിലേക്ക് fallback ചെയ്യുന്നു — എന്നാൽ
2026-09-16-ന് എട്ട് feature PR-കൾ 61 കീകൾ ചേർത്ത് വിവർത്തനം ചെയ്യുന്നതിന് പകരം 65 locale-കളിലും
marker പതിപ്പിച്ചു: ഈ gate ഓരോന്നും അംഗീകരിച്ചു, ഒന്നും PR-കളെ തടഞ്ഞില്ല, തുടർന്ന് blocking
real-translation ratio gate release tip-ൽ എല്ലാവർക്കുമായി പരാജയപ്പെട്ടു (pt-BR 3.2 % > 2.5 % + 0.5).
ഇപ്പോൾ marker-നെ absent translation ആയി വിലയിരുത്തുന്നു. 2026-11-13 മുതൽ release mode-ൽ മാത്രം:
ഒരു feature PR-ന് `SKIP reason=pr-mode` കാണും, കൂടാതെ release PR-ൽ (`BASE_REF=origin/main`) cycle
ചേർത്ത എല്ലാ കീകളും gate വിലയിരുത്തും. release refresh-ലോ translation wave-ലോ ചുവന്ന ഗേറ്റ്
പരിഹരിക്കാൻ `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40`
ഉപയോഗിക്കുക, അല്ലെങ്കിൽ `npm run i18n:translate-new-keys`
(`scripts/i18n/translate-new-keys.sh`, detached-safe, `OMNIROUTE_TRANSLATION_*` env ഇല്ലാതെ
ആരംഭിക്കാൻ വിസമ്മതിക്കുന്നു) ഉപയോഗിച്ച് എല്ലാ locale-കളിലും parallel ആയി നടത്തുക. English-ൽ തന്നെ
തുടരേണ്ട ഒരു key (pinned product/engine/flag name) `scripts/i18n/untranslatable-keys.json`-ൽ
ഉൾപ്പെടണം, marker-ന്റെ പിന്നിൽ ഒരിക്കലും വയ്ക്കരുത്. `vi` marker-ുകൾ പൂർണ്ണമായും നിരോധിക്കുന്നു
(`tests/unit/i18n-vi-completeness.test.ts`).

#### `check-vitest-exclusions` — പാർക്ക് ചെയ്ത ടെസ്റ്റ് ഗേറ്റ്

`vitest.config.ts`-ന്റെ `exclude` ലിസ്റ്റിലുള്ള ഒരു ഫയൽ പ്രവർത്തിക്കാത്ത ഒരു test ആണ്, കൂടാതെ
tree വായിക്കുന്ന ഒരാൾക്ക് അത് coverage ആണെന്ന് തോന്നും. `// #8618 — pre-existing failure; remove this exclusion when fixed`
എന്ന comment-ന്റെ പിന്നിൽ അറുപത്തിരണ്ട് ഫയലുകൾ കൂടിച്ചേർന്നു. Issue #8618 2026-08-11-ന് അടച്ചപ്പോഴും,
അത് track ചെയ്തിരുന്ന ലിസ്റ്റ് 45 entries-ൽ നിന്ന് 62 ആയി വളർന്നു; ഓരോ പുതിയ entry-യും dead issue-നെ
ചൂണ്ടിക്കാണിക്കുന്ന comment പാരമ്പര്യമായി കൈവരിച്ചു. ഒടുവിൽ ലിസ്റ്റ് ഓരോ ഫയലായി അളന്നപ്പോൾ (#13204),
62-ൽ **51 എണ്ണം source മാറ്റമൊന്നുമില്ലാതെ നിലവിലെ tree-നെതിരെ പാസായി**.

യഥാർത്ഥ ഫയലിലേക്ക് resolve ചെയ്യുന്ന ഓരോ exclusion-വും (a) ഒരു tracking issue വ്യക്തമാക്കുകയും
(b) അളന്ന status സഹിതം `config/quality/vitest-exclusions.json`-ൽ പ്രത്യക്ഷപ്പെടുകയും വേണമെന്ന് gate
ആവശ്യപ്പെടുന്നു. അതിനാൽ 60-entry array-യിൽ മറ്റൊരു വരി ചേർക്കുന്നതിന് പകരം, സമർപ്പിത ഫയലിലെ
review ചെയ്യാവുന്ന diff ആയി അത് രേഖപ്പെടുത്തുന്നു. Excluded tests വീണ്ടും പ്രവർത്തിപ്പിക്കാതിരിക്കുകയാണ്
ഇത് ഉദ്ദേശപൂർവ്വം ചെയ്യുന്നത് — അതിന് ഏകദേശം 10 മിനിറ്റ് ചെലവാകും, periodic job-ലാണ് അത് വേണ്ടത്;
ഓരോന്നും അവസാനമായി അളന്ന സമയം inventory രേഖപ്പെടുത്തുന്നു.
