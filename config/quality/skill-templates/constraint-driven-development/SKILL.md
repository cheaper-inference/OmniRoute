---
name: constraint-driven-development
description: Keeps OmniRoute's written quality bar from being quietly lowered. In this repository the bar already exists — the Hard Rules in AGENTS.md, docs/architecture/QUALITY_GATES.md, and the baselines, allowlists and frozen suppressions under config/quality/ — so this skill reads that bar instead of writing a new one, and watches the diff for a weakened bar: new @ts-ignore or eslint-disable suppressions, skipped or deleted tests, assertions stripped out, unimplemented stubs, baselines raised or allowlist entries added to get to green. Use when an agent keeps silencing checks or skipping tests to get to green, when a diff touches config/quality/ or a gate script, when you need to know which number a change has to hold, or when someone proposes a new quality dimension or threshold.
---

# Constraint-Driven Development

> **OmniRoute adaptation** of `constraint-driven-development` from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) v0.6.18 (MIT). License and the list of changes: the "addyosmani/agent-skills" section of `THIRD_PARTY_NOTICES.md` at the repository root. Where this skill and the repository's `AGENTS.md` disagree, `AGENTS.md` wins. Other skills named here that are not in `config/quality/skill-templates/` come from the upstream pack: use the equivalent skill installed in your session, or skip that step.

## Overview

Other skills describe what good looks like. This one is about the written record of **this project's** bar: numbers that outlive the conversation and are checked mechanically.

The reason matters. When you wrote the code, reading it told you whether it was any good. An agent writes more in an afternoon than you will read that week, so the judgement moves out of your head and into checks that run around the loop. Those checks need to exist, they need numbers someone actually chose, and they need to fire close enough to the work that the agent fixes its own output.

OmniRoute already has that record. The upstream version of this skill interviews the user and writes a `CONSTRAINTS.md`. Here that would create a second source of truth next to the real one, add a file to a repository root that may only hold the files `AGENTS.md` lists, and edit protected instruction files. So in OmniRoute the skill does the other half of the job: it reads the bar before work starts and guards it while work happens.

## When to Use

- An agent hits a red check and reaches for a suppression, a skip, an allowlist entry or a baseline edit
- Reviewing a diff that touches `config/quality/`, `scripts/check/`, `scripts/quality/`, test files or CI workflows
- Before running an autonomous loop, to know which checks stand between it and the release branch
- You need to know which threshold a change has to hold, and where it is written
- Someone proposes a new quality dimension or a different number

**When NOT to use:**

- The user wants a code review of behavior, or a CI pipeline built or changed: those are their own tasks
- The base branch is red and you are repairing it: follow `../sweep-reds/SKILL.md`, which carries the same ban on weakening checks

## Loading Constraints

The guard (Step 3) needs only `git diff` and runs anywhere, including CI, `/loop` and autonomous runs. Loosening the bar (Step 4) needs the owner. In a non-interactive context, never loosen a baseline, an allowlist or a gate: report what you would change and stop. An edit that only tightens, such as pruning a fixed violation from `eslint-suppressions.json`, travels with the code.

## The Process

### Step 1: Read the bar before you write code

Never ask what you can read. In OmniRoute the bar lives here:

| What                                                                                              | Where                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Always-on bans and requirements                                                                   | `AGENTS.md` → Hard Rules (full text: `docs/ops/HARD_RULES_DETAIL.md`)                                                                                                                                                          |
| Gate inventory, and which CI job runs what                                                        | `docs/architecture/QUALITY_GATES.md`                                                                                                                                                                                           |
| Ratchet baseline (coverage, ESLint warnings and errors, cognitive complexity, mutation scores, …) | `config/quality/quality-baseline.json`; its `_policy` block names the active phase                                                                                                                                             |
| Per-gate frozen baselines (duplication, cyclomatic complexity, file size, typecheck, …)           | `config/quality/*-baseline.json`, `scripts/check/compression-budget-baseline.json`                                                                                                                                             |
| Allowlists and scanner exceptions                                                                 | `config/quality/*-allowlist.json`, `config/quality/.license-allowlist.json`, `scripts/check/allowlist-*.json`, the `KNOWN_*` sets inside the gate scripts in `scripts/check/`, `.gitleaks.toml`, `.zizmor.yml`, `.trivyignore` |
| Frozen ESLint violations                                                                          | `config/quality/eslint-suppressions.json`, applied by `npm run lint`                                                                                                                                                           |
| Quarantined Vitest files                                                                          | `config/quality/vitest-exclusions.json`                                                                                                                                                                                        |
| Gate manifest                                                                                     | `config/quality/gate-manifest.json`                                                                                                                                                                                            |

Say in two lines which of these the change will meet, then carry on.

### Step 2: Run the checks that cover the change, cheapest first

A check that stalls the agent gets switched off, and a gate people switched off is worse than no gate, because the bar still looks like it exists. So the fast checks run during the work and the slow ones at the end:

| Stage         | What runs                                                                                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| After an edit | `npm run lint`, `npm run typecheck:core`. On commit, the Husky pre-commit hook runs lint-staged (Prettier, ESLint) and the cheap local gates; never bypass it with `--no-verify` (Hard Rule #10) |
| Task end      | The most focused test file for the changed code, then `npm run test:unit` and `npm run test:vitest`: both runners must pass                                                                      |
| Before the PR | `npm run check:cycles:ratchet`; `npm run check:docs-all` after documentation edits. CI runs the full set listed in `docs/architecture/QUALITY_GATES.md`                                          |

Two rules keep this tolerable:

1. **Scope to the diff.** Check the lines this change touched, not the whole repo. Coverage of changed lines is a number the agent can move; project coverage is one it inherited.
2. **Cost decides placement.** Anything over a few seconds moves out of the edit loop.

### Step 3: Guard the bar itself

Someone will point out that if the agent writes the code and the checks, the checks prove nothing. Half right, and worth engineering around.

Agents don't craft clever loopholes. They hit a red check and take the cheapest road to green. Watch for these five moves in `git diff <base>...HEAD`, at review time:

1. **The threshold moved.** A number in `config/quality/quality-baseline.json` or a `*-baseline.json` went the loose way, a gate was dropped from `package.json` or a workflow, or a gate script started passing more. A feature PR never loosens a baseline on its own (Step 4 names the one documented exception).
2. **A test got easier.** `.skip`, `.todo` or `.only` added, a test file deleted, assertions pulled out of tests that stayed, a tautology such as `assert.ok(true)`. `npm run check:test-masking` catches these against the PR base in `.test.ts(x)` and `.spec.ts(x)` files; locally, set `GITHUB_BASE_REF` to the base branch name (for example `GITHUB_BASE_REF=release/vX.Y.Z npm run check:test-masking`). It reads committed changes only, and it does not look at `.test.mjs` files (many tests under `tests/` are `.mjs`) or count skips and assertions in new test files, so read those in the diff yourself.
3. **A checker got silenced.** A new `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck` or `eslint-disable`, or new entries in `config/quality/eslint-suppressions.json`. In `open-sse/` and `tests/`, `no-explicit-any` is an error and new violations are fixed, never frozen. `c8 ignore` and `istanbul ignore` comments deserve the same attention: they drop code from coverage instead of testing it. The reverse is fine: a PR that fixes a frozen violation removes its now-unused entry from `eslint-suppressions.json`, and `npm run lint` fails until it does (its message names `--prune-suppressions`). That is tightening, and `docs/architecture/QUALITY_GATES.md` lists it among the ceilings a feature PR may edit together with code.
4. **Work is unfinished.** A stub that throws, an empty `catch` turning a failure into silence (in an SSE stream that breaks Hard Rule #6), a `TODO` standing where the implementation should be.
5. **An exception appeared.** A new allowlist entry or a new file in `config/quality/vitest-exclusions.json`. An allowlist entry covers only a pre-existing violation the PR cannot fix, and carries a justification comment and a tracking issue (`AGENTS.md` → "Allowlist policy"). Two `KNOWN_*` lists work the other way: `KNOWN_TRANSLATOR_PAIRS` and `KNOWN_MCP_TOOL_NAMES` in `scripts/check/check-known-symbols.ts` are snapshots of what must keep existing, so deleting an entry there is the loosening move.

None of this needs tooling beyond `git diff`. Tightening the bar should be silent; loosening it should be loud.

**Not all checks are equally circular.** Rank them by one question: can the agent make this pass by writing code that doesn't work?

- **External** — CodeQL, and the vulnerability ratchet (`scripts/check/check-vuln-ratchet.mjs`), which measures against osv-scanner's vulnerability database. The agent can't argue with these.
- **Project** — the lint rules, the cycle gate, the Hard Rules and the allowlists. A human owns the file. The dependency allowlist (`config/quality/dependency-allowlist.json`) belongs here: its gate passes once a package is added, so the human review of that entry is the real check.
- **Suite** — the project's own tests. Most useful, and the only genuinely circular one, which is why `check:test-masking` exists.

A bar made entirely of the third kind is worth less than one with an outside opinion in it.

### Step 4: Changing the bar

The bar changes in a few ways only, and none of them is "to get this PR green":

- **Banking an improvement** in `quality-baseline.json` happens at release: `npm run quality:ratchet -- --update` (Hard Rule #9). A feature PR never runs `--update`, and a regression still fails. Some ceilings do travel with code: `docs/architecture/QUALITY_GATES.md` names the ones a feature PR may have to edit together with it, such as pruning a fixed violation from `eslint-suppressions.json`. Such an edit must not loosen the bar; a looser number is the owner's call. The one documented exception: when a newly disclosed CVE with no upstream fix turns the vulnerability ratchet red, `docs/security/SUPPLY_CHAIN.md` has the PR re-baseline `vulnCount` by hand, with a justification note and a tracking issue.
- **The velocity phase** (`_policy` in `config/quality/quality-baseline.json`, until v4.0) loosened every numeric baseline once, by owner decision. It is not a precedent for loosening one more.
- **An allowlist entry** covers a pre-existing violation the PR cannot fix, with a justification comment and a tracking issue.
- **A new gate, a new dimension or a different number** is its own PR, proposed to the owner with the number and its reason. Step 5 helps pick the number.
- **A broken gate**, one that fails on correct code, is a scoped gate-repair task with RED-to-GREEN proof, not a quiet edit inside a feature PR (`../sweep-reds/SKILL.md` → Boundaries).

If you catch yourself loosening a baseline, an allowlist or a gate script in the same PR as the code that was failing, stop and tell the user.

### Step 5: Proposing a new dimension

When something OmniRoute does not enforce yet should be enforced, bring the owner a proposal, not a commit:

- **Name the de facto tool.** Don't invent your own checker when a de facto one exists: its rule format and thresholds are what everything else in the ecosystem targets. Any new package also needs an entry in `config/quality/dependency-allowlist.json`.
- **Measure before you set a number.** Set 80% coverage on code at 62% and you get a red build forever, then a team that learns to ignore red builds. Record where you are and refuse to get worse — the pattern `quality-baseline.json` already uses.
- **Prove it bites.** Before calling a check enforced, run its actual CI command against a known violation and a clean control. The violation must fail, the control must pass, and a scanner error must fail too. For a severity threshold, also confirm a below-threshold finding passes.
- **State the number and the reason together.** A threshold without a rationale gets deleted by the next person who hits it.

Sane defaults, when nobody has a number in mind:

| Constraint                 | Default                                 | Why this number                                                |
| -------------------------- | --------------------------------------- | -------------------------------------------------------------- |
| Coverage of changed lines  | ≥ 80%                                   | High enough to force a test, low enough to allow a config line |
| Project coverage           | today's value, must not fall            | No argument needed to adopt                                    |
| Mutation score (if used)   | ≥ 60% to start                          | Typical for a suite never mutated before; 80% is mature        |
| Dependency vulnerabilities | nothing at high or above                | Below that is mostly noise                                     |
| LCP                        | ≤ 2500 ms                               | Core Web Vitals "good" threshold                               |
| CLS                        | ≤ 0.1                                   | Same                                                           |
| Accessibility              | zero critical or serious axe violations | Moderate and minor are often debatable                         |
| Exception lifetime         | 90 days                                 | Long enough to plan the fix, short enough to remember          |
| Ratchet tolerance          | 0.5%                                    | Absorbs drift when an unrelated file moves the number          |

Numbers already in `config/quality/` win over this table.

## Common Rationalizations

| Excuse                                     | Reality                                                                                                                           |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| "The tests are the constraints"            | Tests you wrote prove you agree with yourself; they say nothing about coverage of new code, dependency risk or bundle growth      |
| "The baseline is wrong, I'll just bump it" | A feature PR never loosens a baseline on its own. If the number is wrong, that is the owner's call, in its own PR                 |
| "It's only one allowlist entry"            | Allowlists grow one reasonable-looking entry at a time. Without a justification and a tracking issue, an entry is a loosened rule |
| "This suppression is temporary"            | Suppressions outlive the reason for them. Fix the code, or freeze it through the documented path with an issue                    |
| "We can't hit 80% coverage"                | Then don't propose 80%. The ratchet holds today's number                                                                          |
| "This will slow the agent down"            | Only if slow checks sit in the fast loop. That's a placement error, not an argument against the check                             |
| "The gates will block us shipping"         | An allowlist entry with a justification and an issue unblocks you. Deleting the gate unblocks everyone forever                    |

## Red Flags

Stop and reconsider if you notice:

- A baseline, allowlist, suppression file or gate script loosened in the same commit as the code that was failing
- A new `eslint-disable`, `@ts-ignore` or `eslint-suppressions.json` entry instead of a fix
- `.skip` or `.only` added, a test deleted, or assertions removed to get to green
- A new allowlist entry with no justification comment or tracking issue
- `npm run quality:ratchet -- --update` run outside a release
- `--no-verify` used to get past a Husky hook
- A `CONSTRAINTS.md`, or any other parallel record of the bar, created in the repository
- The agent proposed relaxing a threshold instead of fixing the code
- A dimension proposed with a number but no tool behind it, or a hand-rolled checker where a de facto one exists

## Verification

The skill was applied correctly when:

- [ ] The parts of the bar the change meets were read before the first edit
- [ ] The fast checks ran during the work and the task-end checks ran before calling it done
- [ ] `git diff <base>...HEAD` shows none of the five moves, or each one was called out to the user with its reason
- [ ] No baseline, allowlist, suppression file or gate script was loosened in this PR
- [ ] Any proposed new constraint names its number, its reason and its enforcing command, and was shown to fail on a violation and pass on a clean control

## See Also

- `docs/architecture/QUALITY_GATES.md` — gate inventory, per-job breakdown, velocity phase
- `docs/ops/HARD_RULES_DETAIL.md` — complete text of the Hard Rules
- `../sweep-reds/SKILL.md` — repairing a red base without weakening checks
- `../_shared/validation-gate.md` — what counts as verified evidence
