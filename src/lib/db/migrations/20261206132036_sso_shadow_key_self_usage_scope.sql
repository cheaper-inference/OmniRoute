-- Migration: sso_shadow_key_self_usage_scope
-- Version:   20261206132036 (UTC YYYYMMDDHHMMSS; creation order, not merge order)
-- Created by `npm run db:new-migration`. Guide: docs/ops/DATABASE_GUIDE.md
--
-- Rules:
--   * Idempotent DDL: CREATE TABLE IF NOT EXISTS, CREATE INDEX IF NOT EXISTS,
--     DROP ... IF EXISTS, INSERT OR IGNORE. The runner wraps the file in a transaction.
--   * Do not depend on a migration with a NEWER timestamp: files apply in timestamp
--     order (old 001-241 first, then date-named ones, then ee- ones), so a
--     dependency on a newer file breaks fresh databases.
--   * Regenerate the name only while the migration is not merged. Once merged,
--     never rename or delete it (databases that applied it would run it again):
--     create a new migration instead.
--   * Before opening the PR run: npm run test:migrations:fresh
--     and npm run check:migration-numbering
--
-- One-time backfill: SSO shadow keys (api_keys.source = 'sso') were created with no scopes, so
-- an Entra user could not read their own usage and limits at /v1/me/status. Manual keys got
-- "self:usage" from migration 075 and at creation; this gives existing shadow keys the same.
-- New shadow keys get it in provisionSsoIdentity (src/lib/db/ssoIdentities.ts). Applied once
-- by the runner, so an operator who later removes the scope from a key keeps that choice.

UPDATE api_keys
SET scopes = json_array('self:usage')
WHERE source = 'sso'
  AND (
    scopes IS NULL
    OR trim(scopes) = ''
    OR json_valid(scopes) = 0
    OR CASE
      WHEN json_valid(scopes) = 1 THEN json_type(scopes) != 'array'
      ELSE 0
    END
  );

UPDATE api_keys
SET scopes = json_insert(scopes, '$[#]', 'self:usage')
WHERE source = 'sso'
  AND scopes IS NOT NULL
  AND trim(scopes) != ''
  AND json_valid(scopes) = 1
  AND json_type(scopes) = 'array'
  AND NOT EXISTS (
    SELECT 1
    FROM json_each(api_keys.scopes)
    WHERE value = 'self:usage'
  );
