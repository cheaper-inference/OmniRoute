import {
  DAILY_CHECK_IN_PROVIDERS,
  type DailyCheckInOutcome,
  type DailyCheckInProvider,
  type DailyCheckInStatus,
} from "@/shared/constants/dailyCheckIn";
import { getDbInstance } from "./core";

/** CodeBuddy CN, Qoder and WorkBuddy use the UTC+8 calendar day for rewards. */
export function dailyCheckInDay() {
  return new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function getEnabledDailyCheckInProviders(): DailyCheckInProvider[] {
  const rows = getDbInstance()
    .prepare("SELECT provider FROM daily_check_in_enabled_providers")
    .all() as {
    provider: string;
  }[];
  return DAILY_CHECK_IN_PROVIDERS.filter((provider) =>
    rows.some((row) => row.provider === provider)
  );
}

export function setDailyCheckInEnabled(provider: DailyCheckInProvider, enabled: boolean) {
  const db = getDbInstance();
  if (enabled) {
    db.prepare(
      "INSERT INTO daily_check_in_enabled_providers(provider) VALUES (?) ON CONFLICT DO NOTHING"
    ).run(provider);
  } else {
    db.prepare("DELETE FROM daily_check_in_enabled_providers WHERE provider = ?").run(provider);
  }
}

const ELIGIBLE_CONNECTION = `
  SELECT c.id, c.provider FROM provider_connections c
  INNER JOIN daily_check_in_enabled_providers e ON e.provider = c.provider
  WHERE c.id = @connection AND c.provider = @provider AND c.is_active = 1 AND c.auth_type = 'oauth'
    AND LOWER(TRIM(COALESCE(c.test_status, ''))) <> 'banned'
`;

/** Reserve before contacting the provider so an uncertain response or a restart cannot repeat a claim. */
export function reserveDailyCheckIn(
  connection: string,
  provider: DailyCheckInProvider,
  day: string
) {
  return (
    getDbInstance()
      .prepare(
        `
      INSERT INTO daily_check_in_attempts(connection_id, provider, claim_day, outcome)
      SELECT eligible.id, eligible.provider, @day, 'pending' FROM (${ELIGIBLE_CONNECTION}) eligible
      WHERE 1
      ON CONFLICT(connection_id) DO UPDATE SET
        provider = excluded.provider, claim_day = excluded.claim_day, outcome = excluded.outcome
      WHERE daily_check_in_attempts.claim_day < excluded.claim_day
    `
      )
      .run({ connection, provider, day }).changes === 1
  );
}

export function maySendDailyCheckIn(
  connection: string,
  provider: DailyCheckInProvider,
  day: string
) {
  if (day !== dailyCheckInDay()) return false;
  return Boolean(getDbInstance().prepare(ELIGIBLE_CONNECTION).get({ connection, provider }));
}

export function finishDailyCheckIn(connection: string, day: string, outcome: DailyCheckInOutcome) {
  getDbInstance()
    .prepare(
      "UPDATE daily_check_in_attempts SET outcome = ? WHERE connection_id = ? AND claim_day = ?"
    )
    .run(outcome, connection, day);
}

export function readDailyCheckInStatus(): DailyCheckInStatus {
  const enabled = new Set(getEnabledDailyCheckInProviders());
  const rows = getDbInstance()
    .prepare(
      `
      SELECT provider, outcome, COUNT(*) AS count FROM daily_check_in_attempts
      WHERE claim_day = ? GROUP BY provider, outcome
    `
    )
    .all(dailyCheckInDay()) as {
    provider: string;
    outcome: DailyCheckInOutcome | "pending";
    count: number;
  }[];
  const status = Object.fromEntries(
    DAILY_CHECK_IN_PROVIDERS.map((provider) => [
      provider,
      { enabled: enabled.has(provider), outcomes: {} },
    ])
  ) as DailyCheckInStatus;
  for (const row of rows) {
    if (Object.hasOwn(status, row.provider)) {
      status[row.provider as DailyCheckInProvider].outcomes[row.outcome] = row.count;
    }
  }
  return status;
}
