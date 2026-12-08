import { getDbInstance } from "./core";
import { decrypt, encrypt } from "./encryption";

export interface RadarStarState {
  login: string | null;
  pass: string | null;
  passExpiresAt: string | null;
  githubToken: string | null;
}

function readRadarStarRow() {
  return getDbInstance()
    .prepare<RadarStarState & { optIn: number }>(
      `
      SELECT opt_in AS optIn, star_login AS login, star_pass_encrypted AS pass,
        star_pass_expires_at AS passExpiresAt, star_github_token_encrypted AS githubToken
      FROM radar_settings WHERE id = 1
    `
    )
    .get()!;
}

export function getRadarStarState(): RadarStarState {
  const row = readRadarStarRow();
  return {
    login: row.login,
    pass: decrypt(row.pass, { quiet: true }) ?? null,
    passExpiresAt: row.passExpiresAt,
    githubToken: decrypt(row.githubToken, { quiet: true }) ?? null,
  };
}

let starClearGeneration = 0;

/** Save a verification only while the credentials and opt-in still match its starting state. */
export function beginRadarStarVerification(): (next: RadarStarState) => boolean {
  const db = getDbInstance();
  const initial = readRadarStarRow();
  const generation = starClearGeneration;
  return (next) => {
    if (generation !== starClearGeneration) return false;

    const result = db
      .prepare(
        `UPDATE radar_settings SET star_login = ?, star_pass_encrypted = ?,
           star_pass_expires_at = ?, star_github_token_encrypted = ?
         WHERE id = 1 AND opt_in = ? AND star_login IS ? AND star_pass_encrypted IS ?
           AND star_pass_expires_at IS ? AND star_github_token_encrypted IS ?`
      )
      .run(
        next.login,
        encrypt(next.pass),
        next.passExpiresAt,
        encrypt(next.githubToken),
        initial.optIn,
        initial.login,
        initial.pass,
        initial.passExpiresAt,
        initial.githubToken
      );
    return result.changes === 1;
  };
}

export function setRadarStarGithubToken(githubToken: string): void {
  getDbInstance()
    .prepare("UPDATE radar_settings SET star_github_token_encrypted = ? WHERE id = 1")
    .run(encrypt(githubToken));
}

export function setRadarStarUnlocked(input: {
  login: string;
  pass: string;
  passExpiresAt: string;
}): void {
  getDbInstance()
    .prepare(
      `
      UPDATE radar_settings SET star_login = ?, star_pass_encrypted = ?, star_pass_expires_at = ?
      WHERE id = 1
    `
    )
    .run(input.login, encrypt(input.pass), input.passExpiresAt);
}

export function clearRadarStarPass(): void {
  getDbInstance()
    .prepare(
      `
      UPDATE radar_settings SET star_login = NULL, star_pass_encrypted = NULL,
        star_pass_expires_at = NULL WHERE id = 1
    `
    )
    .run();
}

export function clearRadarStar(): void {
  getDbInstance()
    .prepare(
      `
      UPDATE radar_settings SET star_login = NULL, star_pass_encrypted = NULL,
        star_pass_expires_at = NULL, star_github_token_encrypted = NULL WHERE id = 1
    `
    )
    .run();
  starClearGeneration++;
}
