---
title: "Budget Rules"
---

# Budget Rules

Budget Rules cap how much each person can spend, in USD. A person is one API key, which for Entra ID SSO users is the key OmniRoute created for them. Limits come from three places:

- **Group rules**: a rule attached to an API key group. It is either a per-member allowance (every member gets the amount) or a shared pool (the whole group shares the amount).
- **Personal overrides**: a rule attached to one key, set from the People tab or the bulk overrides endpoint.
- **Shared pools**: the pooled rules of every active group the key belongs to.

Manage them on the dashboard page **Costs > Budget Rules** (`/dashboard/costs/budget-rules`). Each key's effective budget is also shown read-only at the top of the **Limits** tab of the key editor.

## Concepts

- **Per-member allowance vs shared pool.** A per-member rule gives each member their own counter. A pooled rule has one counter for the group, which every member's spend adds to. A person is blocked by their own allowance or by any pool they belong to.
- **Highest rule per period.** When a person belongs to several groups, the highest per-member allowance for each period (daily, weekly, monthly, total) applies.
- **A personal override replaces all group allowances.** Once a key has an override, its group per-member allowances are ignored. Pools still apply.
- **No limit and Block.** An override with "No limit" makes the person exempt from allowances; pools still apply to them, and a person whose pool is used up is shown as blocked. Setting "No limit" removes the person's other personal budgets, and setting or adding an amount removes "No limit" (adding then starts from $0). An override of 0 ("Block") blocks the person.
- **End date.** An override can have an end date. After it passes, the person quietly falls back to their group rule.
- **Inactive groups.** Rules of an inactive group are ignored.

## Evaluation order

A request is checked against the person's allowances first, then against each pool the person belongs to. The first limit that is reached blocks the request.

What a blocked request looks like:

- On non-chat endpoints the response is HTTP 400 with one of the error codes `budget_allowance_exceeded`, `budget_pool_exceeded` or `budget_unpriced_usage`.
- For chat requests the check runs once per provider candidate, and the response is HTTP 429 with the code `BUDGET_EXCEEDED`. Flat-rate subscription providers stay usable when the person is over budget, because they add no per-request cost.
- `GET`, `HEAD` and `OPTIONS` requests are never blocked.

## How spend is counted

- Spend is the recorded cost of each request.
- Counters are seeded from the cost ledger when a counter is first needed:
  - Creating a rule or a personal budget seeds that rule's period only, and only counters that do not exist yet. An existing counter keeps its value, because it already holds live spend. Changing only a rule's amount, or deleting a rule, seeds nothing. Changing a rule's period seeds the new period.
  - A per-member rule seeds each member's own counter from their ledger spend in the current window. A pooled rule seeds the pool from the sum of the current members' ledger spend in the window.
  - When a key joins a group, its own counters are restarted from its ledger spend. Pool counters are not changed: a pool counts only spend made while the key was a member, and leaving a group does not remove past spend from the pool.
  - When a group is switched back on, its members' counters for its per-member periods and its pool counters are restarted from the ledger, because nothing was counted while it was off.
- Seeding costs one ledger query per member and period. For a `total` period it sums the key's whole ledger history, so a `total` budget includes spend from before the rule was created. A group is read in chunks of 10 ledger reads, with a turn of the event loop between chunks, so saving a rule for a large group does not stall requests (in a benchmark, 501 members and 1,000,000 ledger rows took about 140 ms of reading). The counters the seed owns are decided, and start at zero, in the same step as the rule write; the ledger totals, counted up to that moment, are added afterwards. Spend recorded while a group is being read is therefore kept on top of the history. Switching a group back on restarts its counters at zero first, so spend that was counted but not yet written to the ledger at that moment is dropped.
- Counters follow UTC windows: daily resets at 00:00, weekly on Monday 00:00, monthly on the 1st, and total never resets.

### Unpriced usage

The cost of a model with no configured price is unknown. By default (`UNPRICED_USAGE_BUDGET_POLICY=fail_closed`) a chat request to such a model is refused before it is sent, with HTTP 400 and the code `model_price_missing`. The person's other models keep working, and a combo moves on to its next target. The same refusal applies to a key with a USD usage limit, a dollar budget or a monthly USD quota, and to a key whose team has a budget. Three cases are not refused:

- The provider sends the cost of each request with the response.
- The provider is a flat-rate subscription and the key has no USD usage limit and no team budget.
- The provider is free and takes no sign-in. Its usage costs $0.

Unpriced usage that is recorded another way, such as on an endpoint other than chat, still makes the allowance unverifiable, and further requests are blocked with `budget_unpriced_usage`. Saving the person's rule again reopens that block. One person's unpriced call never blocks a pool. With `count_as_zero` the usage counts as $0 and priced spend keeps being enforced. See [`UNPRICED_USAGE_BUDGET_POLICY`](../reference/ENVIRONMENT.md).

## Modes

`BUDGET_RULES_MODE` selects the behavior:

| Value               | Behavior                                                      |
| ------------------- | ------------------------------------------------------------- |
| `enforce` (default) | Requests over a limit are blocked.                            |
| `shadow`            | Would-be blocks are only logged and the request goes through. |
| `off`               | The check is skipped.                                         |

Spend is recorded in every mode, so switching from `shadow` to `enforce` starts from accurate counters when the store is healthy.

### Store failures

`BUDGET_RULES_ERROR_POLICY` controls what happens if the budget plan or spend counters cannot be read in `enforce` mode. The default, `fail_open`, preserves compatibility: log the failure and allow the request. Set `fail_closed` to refuse spending requests with HTTP 503 (`budget_unavailable` in the OpenAI-compatible error envelope). An invalid non-empty policy value also fails closed; unset or empty means `fail_open`.

Deferred chat routing applies this check to metered candidates only, as with existing dollar-budget limits; flat-rate candidates that do not draw on the budget remain available. A local store failure is not an upstream provider failure, and GET/HEAD/OPTIONS requests are not blocked by this check. `shadow` still logs and allows, and `off` still skips the check.

The setting governs read failures. Spend recording remains best-effort, so a write failure can still cause incomplete accounting; changing this setting does not turn Budget Rules into a transactional spend ledger.

## Scope and accuracy

- **Per instance.** Budgets are counted per OmniRoute instance. Independent installations do not share caps.
- **Overshoot.** Cost is known only after a request finishes, so in-flight requests can push a person past the cap by up to cost x concurrency. A pool can overshoot by the sum of that across its members.

## Self-service visibility

`GET /v1/me/status` lists every enabled limit of the calling key in `limits[]`. Budget rule allowances and pools appear there with `source: "budget_rule"`. Entra users call it with their Entra access token as the bearer token. Like any key, the SSO shadow key needs the `self:usage` scope for this; shadow keys are created without scopes.

## Admin API

All routes require management authentication.

| Method and path                           | Purpose                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------ |
| `GET /api/budget-rules/rules`             | List group rules and groups with member counts.                                            |
| `POST /api/budget-rules/rules`            | Create a group rule (`groupId`, `kind`, `period`, `amountUsd`).                            |
| `PATCH /api/budget-rules/rules/{id}`      | Change a group rule's amount or period.                                                    |
| `DELETE /api/budget-rules/rules/{id}`     | Delete a group rule.                                                                       |
| `POST /api/budget-rules/overrides`        | Set, add to, or exempt many keys at once (`op`: `set`, `add`, `exempt`).                   |
| `DELETE /api/budget-rules/overrides`      | Remove personal overrides by rule id.                                                      |
| `GET /api/budget-rules/people`            | Paged list of people with their status (`all`, `override`, `expiring`, `near`, `blocked`). |
| `GET /api/budget-rules/effective/{keyId}` | One key's allowances, pools, replaced group rules and other limits.                        |

## Known limitations

- The Codex Responses WebSocket transport (`src/app/api/internal/codex-responses-ws/route.ts`) checks Budget Rules when a session is prepared (it runs the same API-key policy as HTTP), but spend made over that transport is never recorded in any budget. This is an existing gap that also affects the dollar budget and token limits, so a person can overshoot a cap while a WebSocket session is open.
- There is no end-user web page yet; the self-service view is API only.
- Per-provider caps and CSV import are not implemented.
- A deactivated group's budget is switched off.
