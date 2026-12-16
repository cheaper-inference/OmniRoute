import { expect, test, type Page, type Route } from "@playwright/test";
import { gotoDashboardRoute } from "./helpers/dashboardAuth";

const NAVIGATION_TIMEOUT_MS = 75_000;
const FLOW_ID = "5b0f3f7e-3c55-4a8e-9d1a-0c7d2f0b6a11";
const USER_CODE = "WDJB-MJHT";
const LOGIN = "octo-test";

type StarState = "locked" | "announced" | "unlocked" | "not_required";
type StarCheck = { status?: number; body: Record<string, unknown> };

interface StarApi {
  /** Answers for POST /api/radar/star/poll, in order; the last one repeats. */
  poll?: StarCheck[];
  /** Answers for POST /api/radar/star/recheck, in order; the last one repeats. */
  recheck?: StarCheck[];
  /** Status for POST /api/radar/star/start; 200 answers a device flow. */
  startStatus?: number;
}

async function fulfillJson(route: Route, body: unknown, status = 200) {
  await route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
}

/**
 * Serves the Radar status and the star routes the unlock card calls. The free-tier
 * summary still comes from the real server, so the page renders its own content.
 */
async function installStarApi(
  page: Page,
  initial: { state: StarState; enforceAfter?: string | null },
  api: StarApi = {}
) {
  const star = { state: initial.state, login: null as string | null };
  const calls = { start: 0, poll: [] as unknown[], recheck: [] as (string | null)[] };
  const next = (answers: StarCheck[] | undefined, index: number): StarCheck =>
    answers?.[Math.min(index, answers.length - 1)] ?? { body: { state: "unavailable" } };

  await page.route("**/api/radar/**", async (route) => {
    const request = route.request();
    const { pathname } = new URL(request.url());

    if (pathname === "/api/radar/status") {
      await fulfillJson(route, {
        settings: { optIn: false },
        star: {
          state: star.state,
          login: star.login,
          enforceAfter: initial.enforceAfter ?? null,
        },
        feeds: { catalog: { available: false } },
      });
      return;
    }

    if (pathname === "/api/radar/star/start" && request.method() === "POST") {
      calls.start += 1;
      const status = api.startStatus ?? 200;
      if (status !== 200) {
        await fulfillJson(route, { error: { code: "star_unavailable" } }, status);
        return;
      }
      await fulfillJson(route, {
        flowId: FLOW_ID,
        userCode: USER_CODE,
        verificationUri: "https://github.com/login/device",
        expiresInSeconds: 900,
        intervalSeconds: 1,
      });
      return;
    }

    if (pathname === "/api/radar/star/poll" && request.method() === "POST") {
      calls.poll.push(request.postDataJSON());
      const answer = next(api.poll, calls.poll.length - 1);
      if (answer.body.state === "unlocked") {
        star.state = "unlocked";
        star.login = String(answer.body.login);
      }
      await fulfillJson(route, answer.body, answer.status ?? 200);
      return;
    }

    if (pathname === "/api/radar/star/recheck" && request.method() === "POST") {
      calls.recheck.push(request.postData());
      const answer = next(api.recheck, calls.recheck.length - 1);
      if (answer.body.state === "unlocked") {
        star.state = "unlocked";
        star.login = String(answer.body.login);
      }
      await fulfillJson(route, answer.body, answer.status ?? 200);
      return;
    }

    if (pathname === "/api/radar/sync-all") {
      await fulfillJson(route, {});
      return;
    }

    await route.continue();
  });

  return calls;
}

async function openFreeTiers(page: Page) {
  await gotoDashboardRoute(page, "/dashboard/free-tiers", { timeoutMs: NAVIGATION_TIMEOUT_MS });
}

// The UI Kit Alert renders role="status" for the info and warning variants the card uses.
function unlockCard(page: Page) {
  return page.getByRole("status").filter({ hasText: "Unlock the live catalog with a GitHub star" });
}

test.describe("Radar star unlock card", () => {
  test.describe.configure({ timeout: 300_000 });

  test("announced: shows the cut-off date and unlocks through the GitHub device code", async ({
    page,
  }) => {
    const calls = await installStarApi(
      page,
      { state: "announced", enforceAfter: "2027-01-06T00:00:00Z" },
      {
        poll: [{ body: { state: "pending" } }, { body: { state: "unlocked", login: LOGIN } }],
      }
    );
    await openFreeTiers(page);

    const card = unlockCard(page);
    await expect(card).toBeVisible({ timeout: NAVIGATION_TIMEOUT_MS });
    await expect(card).toContainText(
      "From January 6, 2027, live Radar updates will ask for a GitHub star."
    );

    await card.getByRole("button", { name: "Unlock with GitHub" }).click();
    await expect(card).toContainText(`Enter this code on GitHub: ${USER_CODE}`);
    await expect(card.getByRole("link", { name: "Open github.com/login/device" })).toHaveAttribute(
      "href",
      "https://github.com/login/device"
    );

    await expect(page.getByText(`Unlocked as @${LOGIN}. Thank you for the star.`)).toBeVisible({
      timeout: 30_000,
    });
    await expect(unlockCard(page)).toHaveCount(0);
    expect(calls.start).toBe(1);
    expect(calls.poll.length).toBeGreaterThanOrEqual(2);
    for (const body of calls.poll) expect(body).toEqual({ flowId: FLOW_ID });
  });

  test("locked without a star: asks to star the repository, then a recheck unlocks", async ({
    page,
  }) => {
    const calls = await installStarApi(
      page,
      { state: "locked" },
      {
        poll: [{ body: { state: "not_starred" } }],
        recheck: [{ body: { state: "unlocked", login: LOGIN } }],
      }
    );
    await openFreeTiers(page);

    const card = unlockCard(page);
    await expect(card).toBeVisible({ timeout: NAVIGATION_TIMEOUT_MS });
    await expect(card).not.toContainText("live Radar updates will ask for a GitHub star");

    await card.getByRole("button", { name: "Unlock with GitHub" }).click();
    await expect(card).toContainText(
      "We could not find your star yet. Star the repository, then check again.",
      { timeout: 30_000 }
    );
    await expect(card.getByRole("link", { name: "Star the repository" })).toHaveAttribute(
      "href",
      /github\.com\/cheaper-inference\/OmniRoute/
    );

    await card.getByRole("button", { name: "Check again" }).click();
    await expect(page.getByText(`Unlocked as @${LOGIN}. Thank you for the star.`)).toBeVisible({
      timeout: 30_000,
    });
    // A recheck reuses the stored authorization: no new device code, no request body.
    expect(calls.start).toBe(1);
    expect(calls.recheck).toEqual([null]);
  });

  test("a failed code request shows the outage and lets the user try again", async ({ page }) => {
    const calls = await installStarApi(page, { state: "locked" }, { startStatus: 503 });
    await openFreeTiers(page);

    const card = unlockCard(page);
    await expect(card).toBeVisible({ timeout: NAVIGATION_TIMEOUT_MS });
    await card.getByRole("button", { name: "Unlock with GitHub" }).click();
    await expect(card).toContainText("GitHub did not answer. Try again in a few minutes.");
    await expect(card.getByRole("button", { name: "Unlock with GitHub" })).toBeEnabled();
    expect(calls.start).toBe(1);
  });

  test("no card while the Radar does not require a star", async ({ page }) => {
    await installStarApi(page, { state: "not_required" });
    await openFreeTiers(page);

    // Wait for the loaded content (the decide note renders only after both fetches finish).
    await expect(page.getByText(/Radar updates change what this page shows/)).toBeVisible({
      timeout: NAVIGATION_TIMEOUT_MS,
    });
    await expect(page.getByRole("button", { name: "Unlock with GitHub" })).toHaveCount(0);
    await expect(unlockCard(page)).toHaveCount(0);
  });
});
