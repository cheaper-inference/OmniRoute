-- Immutable per-key profile revisions and exact native prompt bindings.
CREATE TABLE IF NOT EXISTS orchestration_profiles (
  owner_id TEXT NOT NULL,
  profile_id TEXT NOT NULL,
  current_revision INTEGER NOT NULL CHECK (current_revision >= 1),
  PRIMARY KEY (owner_id, profile_id)
);

CREATE TABLE IF NOT EXISTS orchestration_profile_revisions (
  owner_id TEXT NOT NULL,
  profile_id TEXT NOT NULL,
  revision INTEGER NOT NULL CHECK (revision >= 1),
  profile_json TEXT NOT NULL,
  PRIMARY KEY (owner_id, profile_id, revision),
  FOREIGN KEY (owner_id, profile_id) REFERENCES orchestration_profiles (owner_id, profile_id)
);

CREATE TABLE IF NOT EXISTS orchestration_profile_sessions (
  owner_id TEXT NOT NULL,
  launch_namespace TEXT NOT NULL,
  session_key TEXT NOT NULL,
  profile_id TEXT NOT NULL,
  observed_at TEXT,
  PRIMARY KEY (owner_id, launch_namespace, session_key),
  FOREIGN KEY (owner_id, profile_id) REFERENCES orchestration_profiles (owner_id, profile_id)
);

CREATE TABLE IF NOT EXISTS orchestration_prompt_bindings (
  owner_id TEXT NOT NULL,
  launch_namespace TEXT NOT NULL,
  session_key TEXT NOT NULL,
  prompt_key TEXT NOT NULL,
  binding_id TEXT NOT NULL UNIQUE,
  profile_id TEXT NOT NULL,
  revision INTEGER NOT NULL,
  bound_at TEXT NOT NULL,
  PRIMARY KEY (owner_id, launch_namespace, session_key, prompt_key),
  FOREIGN KEY (owner_id, profile_id, revision)
    REFERENCES orchestration_profile_revisions (owner_id, profile_id, revision)
);

CREATE INDEX IF NOT EXISTS orchestration_prompt_bindings_session_activity
  ON orchestration_prompt_bindings (owner_id, launch_namespace, session_key, bound_at DESC);
