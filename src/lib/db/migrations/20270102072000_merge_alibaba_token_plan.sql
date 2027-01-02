-- Merge the Alibaba Token Plan provider (bailian-coding-plan, alias bcp) into the Qwen Cloud Token
-- Plan provider (qwen-cloud-token-plan, alias qct). Alibaba sells one plan through two consoles.
--
-- Connections and current configuration move. Past requests and usage keep the provider id that
-- they were written with. The old names stay runtime aliases (open-sse/config/mergedProviders.ts).

-- Which of the two providers has connections now. Settings of the old one must not change what the
-- connections of the merged one do.
DROP TABLE IF EXISTS temp.token_plan_merge;
CREATE TEMP TABLE token_plan_merge AS
SELECT
  EXISTS (SELECT 1 FROM provider_connections WHERE provider = 'bailian-coding-plan') AS has_old,
  EXISTS (SELECT 1 FROM provider_connections WHERE provider = 'qwen-cloud-token-plan') AS has_new;

-- bailian-coding-plan spoke Anthropic by default and the merged provider speaks OpenAI. A connection
-- with an address of its own keeps the protocol and the exact URL that it was called with: the old
-- provider only added /messages, and the merged one knows more about the paths of such an address.
UPDATE provider_connections
SET provider_specific_data = json_set(
  provider_specific_data,
  '$.targetFormat', 'claude',
  '$.baseUrl', (
    SELECT CASE
      WHEN address LIKE '%/messages' THEN address
      ELSE address || '/messages'
    END
    FROM (
      SELECT replace(rtrim(trim(json_extract(provider_specific_data, '$.baseUrl')), '/'), '?beta=true', '') AS address
    )
  )
)
WHERE provider = 'bailian-coding-plan'
  AND json_valid(provider_specific_data)
  AND COALESCE(json_extract(provider_specific_data, '$.targetFormat'), '') IN ('', 'claude')
  AND COALESCE(trim(json_extract(provider_specific_data, '$.baseUrl')), '') <> ''
  AND rtrim(lower(trim(json_extract(provider_specific_data, '$.baseUrl'))), '/') NOT IN (
    'https://coding-intl.dashscope.aliyuncs.com/apps/anthropic/v1',
    'https://coding-intl.dashscope.aliyuncs.com/apps/anthropic/v1/messages',
    'https://coding.dashscope.aliyuncs.com/apps/anthropic/v1',
    'https://coding.dashscope.aliyuncs.com/apps/anthropic/v1/messages',
    'https://token-plan.ap-southeast-1.maas.aliyuncs.com/apps/anthropic/v1',
    'https://token-plan.ap-southeast-1.maas.aliyuncs.com/apps/anthropic/v1/messages',
    'https://token-plan.cn-beijing.maas.aliyuncs.com/apps/anthropic/v1',
    'https://token-plan.cn-beijing.maas.aliyuncs.com/apps/anthropic/v1/messages'
  );

-- The two official hosts are presets now, and a preset follows the region. Until now an address on
-- them was used as it is, so the region becomes the one of the host.
UPDATE provider_connections
SET provider_specific_data = json_set(
  provider_specific_data,
  '$.region',
  CASE
    WHEN lower(trim(json_extract(provider_specific_data, '$.baseUrl'))) || '/' LIKE 'https://token-plan.maas.qianwenaiapi.com/%' THEN 'china-beijing'
    ELSE 'global-sg'
  END
)
WHERE provider IN ('bailian-coding-plan', 'qwen-cloud-token-plan')
  AND json_valid(provider_specific_data)
  AND (
    lower(trim(json_extract(provider_specific_data, '$.baseUrl'))) || '/' LIKE 'https://token-plan.maas.qianwenaiapi.com/%'
    OR lower(trim(json_extract(provider_specific_data, '$.baseUrl'))) || '/' LIKE 'https://token-plan.maas.qwencloudapi.com/%'
  );

-- A proxy of the old provider stays a provider proxy when nothing of the merged one is there yet.
-- Otherwise it must not reach the connections of the merged provider, so it moves to each old
-- connection that has no proxy of its own.
DROP TABLE IF EXISTS temp.token_plan_proxy_heirs;
CREATE TEMP TABLE token_plan_proxy_heirs AS
SELECT c.id
FROM provider_connections AS c
WHERE c.provider = 'bailian-coding-plan'
  AND NOT EXISTS (SELECT 1 FROM proxy_assignments AS own WHERE own.scope = 'account' AND own.scope_id = c.id)
  AND NOT EXISTS (
    SELECT 1 FROM key_value AS own
    WHERE own.namespace = 'proxyConfig' AND own.key = 'keys' AND json_valid(own.value)
      AND COALESCE(json_type(own.value, '$."' || c.id || '"'), 'null') <> 'null'
  );
DROP TABLE IF EXISTS temp.token_plan_proxy_split;
CREATE TEMP TABLE token_plan_proxy_split AS
SELECT 1 AS split
WHERE (SELECT has_new FROM token_plan_merge)
  OR EXISTS (SELECT 1 FROM proxy_assignments WHERE scope = 'provider' AND scope_id = 'qwen-cloud-token-plan')
  OR EXISTS (
    SELECT 1 FROM key_value
    WHERE namespace = 'proxyConfig' AND key = 'providers' AND json_valid(value)
      AND COALESCE(json_type(value, '$."qwen-cloud-token-plan"'), 'null') <> 'null'
  );
-- A provider proxy of the registry comes before the proxy of a combo. If only the merged provider has
-- one, an old connection that used the proxy of a combo keeps it as its own.
DROP TABLE IF EXISTS temp.token_plan_combo_proxy;
CREATE TEMP TABLE token_plan_combo_proxy AS
SELECT combos.id, registry.proxy_id IS NOT NULL AS in_registry
FROM combos
LEFT JOIN proxy_assignments AS registry ON registry.scope = 'combo' AND registry.scope_id = combos.id
LEFT JOIN key_value AS map ON map.namespace = 'proxyConfig' AND map.key = 'combos' AND json_valid(map.value)
WHERE (combos.data LIKE '%"bailian-coding-plan%' OR combos.data LIKE '%"bcp/%')
  AND (
    registry.proxy_id IS NOT NULL
    OR COALESCE(json_type(map.value, '$."' || combos.id || '"'), 'null') IN ('object', 'text')
  )
  AND EXISTS (SELECT 1 FROM proxy_assignments WHERE scope = 'provider' AND scope_id = 'qwen-cloud-token-plan')
  AND NOT EXISTS (SELECT 1 FROM proxy_assignments WHERE scope = 'provider' AND scope_id = 'bailian-coding-plan')
ORDER BY combos.rowid, in_registry DESC
LIMIT 1;
INSERT OR IGNORE INTO proxy_scope_rotation (scope, scope_id, strategy, sticky_window_minutes)
SELECT 'account', heir.id, r.strategy, r.sticky_window_minutes
FROM proxy_scope_rotation AS r, token_plan_proxy_heirs AS heir, token_plan_combo_proxy AS combo
WHERE r.scope = 'combo' AND r.scope_id = combo.id AND combo.in_registry;
INSERT OR IGNORE INTO proxy_assignments (proxy_id, scope, scope_id, position)
SELECT a.proxy_id, 'account', heir.id, a.position
FROM proxy_assignments AS a, token_plan_proxy_heirs AS heir, token_plan_combo_proxy AS combo
WHERE a.scope = 'combo' AND a.scope_id = combo.id
  AND EXISTS (SELECT 1 FROM proxy_registry AS p WHERE p.id = a.proxy_id);
INSERT OR IGNORE INTO proxy_scope_rotation (scope, scope_id, strategy, sticky_window_minutes)
SELECT 'account', heir.id, r.strategy, r.sticky_window_minutes
FROM proxy_scope_rotation AS r, token_plan_proxy_heirs AS heir, token_plan_proxy_split
WHERE r.scope = 'provider' AND r.scope_id = 'bailian-coding-plan';
INSERT OR IGNORE INTO proxy_assignments (proxy_id, scope, scope_id, position)
SELECT a.proxy_id, 'account', heir.id, a.position
FROM proxy_assignments AS a, token_plan_proxy_heirs AS heir, token_plan_proxy_split
WHERE a.scope = 'provider' AND a.scope_id = 'bailian-coding-plan'
  AND EXISTS (SELECT 1 FROM proxy_registry AS p WHERE p.id = a.proxy_id);
DELETE FROM proxy_scope_rotation
WHERE scope = 'provider' AND scope_id = 'bailian-coding-plan' AND EXISTS (SELECT 1 FROM token_plan_proxy_split);
DELETE FROM proxy_assignments
WHERE scope = 'provider' AND scope_id = 'bailian-coding-plan' AND EXISTS (SELECT 1 FROM token_plan_proxy_split);
UPDATE OR REPLACE proxy_scope_rotation SET scope_id = 'qwen-cloud-token-plan' WHERE scope = 'provider' AND scope_id = 'bailian-coding-plan';
UPDATE proxy_assignments SET scope_id = 'qwen-cloud-token-plan' WHERE scope = 'provider' AND scope_id = 'bailian-coding-plan';

-- A subscription binds its proxies again at every sync, to the providers in this list. An entry
-- account:<connection> binds one connection (src/lib/proxySubscription/scopes.ts). An empty list would
-- bind every provider, so one without an old connection keeps an entry that matches nothing.
UPDATE proxy_subscriptions
SET rule_providers = (
  SELECT json_group_array(entry)
  FROM (
    SELECT rule.value AS entry FROM json_each(proxy_subscriptions.rule_providers) AS rule WHERE rule.value <> 'bailian-coding-plan'
    UNION
    SELECT 'account:' || id FROM token_plan_proxy_heirs
    UNION
    SELECT 'account:bailian-coding-plan' WHERE NOT EXISTS (SELECT 1 FROM token_plan_proxy_heirs)
  )
)
WHERE json_valid(rule_providers) AND rule_providers LIKE '%"bailian-coding-plan"%' AND EXISTS (SELECT 1 FROM token_plan_proxy_split);
UPDATE proxy_subscriptions
SET rule_providers = replace(rule_providers, '"bailian-coding-plan"', '"qwen-cloud-token-plan"')
WHERE rule_providers LIKE '%"bailian-coding-plan"%';

-- The same for the proxy settings from before the proxy registry: a map of provider to proxy and one
-- of connection to proxy. There, the proxy of a combo came before the one of the provider.
INSERT OR IGNORE INTO key_value (namespace, key, value)
SELECT 'proxyConfig', 'keys', '{}' FROM token_plan_proxy_split WHERE EXISTS (SELECT 1 FROM token_plan_proxy_heirs);
UPDATE key_value
SET value = json_patch(value, (
  SELECT json_group_object(heir.id, json_extract(map.value, '$."' || combo.id || '"'))
  FROM token_plan_proxy_heirs AS heir, token_plan_combo_proxy AS combo, key_value AS map
  WHERE map.namespace = 'proxyConfig' AND map.key = 'combos' AND NOT combo.in_registry
))
WHERE namespace = 'proxyConfig' AND key = 'keys' AND json_valid(value)
  AND EXISTS (SELECT 1 FROM token_plan_combo_proxy WHERE NOT in_registry);
UPDATE key_value
SET value = json_patch(value, (
  SELECT json_group_object(heir.id, json_extract(map.value, '$."bailian-coding-plan"'))
  FROM token_plan_proxy_heirs AS heir, key_value AS map
  WHERE map.namespace = 'proxyConfig' AND map.key = 'providers' AND json_valid(map.value)
    AND json_type(map.value, '$."bailian-coding-plan"') IN ('object', 'text')
))
WHERE namespace = 'proxyConfig' AND key = 'keys' AND json_valid(value)
  AND EXISTS (SELECT 1 FROM token_plan_proxy_split)
  AND NOT EXISTS (
    SELECT 1 FROM combos
    WHERE (combos.data LIKE '%"bailian-coding-plan%' OR combos.data LIKE '%"bcp/%')
      AND (
        EXISTS (SELECT 1 FROM proxy_assignments AS a WHERE a.scope = 'combo' AND a.scope_id = combos.id)
        OR EXISTS (
          SELECT 1 FROM key_value AS map
          WHERE map.namespace = 'proxyConfig' AND map.key = 'combos' AND json_valid(map.value)
            AND COALESCE(json_type(map.value, '$."' || combos.id || '"'), 'null') <> 'null'
        )
      )
  );
UPDATE key_value
SET value = json_remove(value, '$."bailian-coding-plan"')
WHERE namespace = 'proxyConfig' AND key = 'providers' AND json_valid(value)
  AND json_type(value, '$."bailian-coding-plan"') IS NOT NULL
  AND EXISTS (SELECT 1 FROM token_plan_proxy_split);
UPDATE key_value
SET value = json_remove(
  json_set(value, '$."qwen-cloud-token-plan"', json_extract(value, '$."bailian-coding-plan"')),
  '$."bailian-coding-plan"'
)
WHERE namespace = 'proxyConfig' AND key = 'providers' AND json_valid(value)
  AND json_type(value, '$."bailian-coding-plan"') IS NOT NULL;
DROP TABLE token_plan_proxy_heirs;
DROP TABLE token_plan_proxy_split;

UPDATE provider_connections
SET provider = 'qwen-cloud-token-plan',
    default_model = CASE
      WHEN default_model LIKE 'bailian-coding-plan/%'
        THEN 'qwen-cloud-token-plan/' || substr(default_model, length('bailian-coding-plan/') + 1)
      WHEN default_model LIKE 'bcp/%' THEN 'qct/' || substr(default_model, length('bcp/') + 1)
      ELSE default_model
    END
WHERE provider = 'bailian-coding-plan';

UPDATE registered_keys SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';
UPDATE provider_plans SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';
UPDATE exclusive_connection_leases SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';
UPDATE persistent_responses SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';
UPDATE quota_snapshots SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';
UPDATE OR IGNORE provider_quota_reset_events SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';
UPDATE group_model_permissions SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';

-- Limits for issuing keys: the lower one of each pair, and the keys that both issued in one window.
INSERT INTO provider_key_limits (provider, max_active_keys, daily_issue_limit, hourly_issue_limit, daily_issued, hourly_issued, last_reset_day, last_reset_hour, updated_at)
SELECT 'qwen-cloud-token-plan', max_active_keys, daily_issue_limit, hourly_issue_limit, daily_issued, hourly_issued, last_reset_day, last_reset_hour, updated_at FROM provider_key_limits WHERE provider = 'bailian-coding-plan'
ON CONFLICT (provider) DO UPDATE SET
  max_active_keys = min(COALESCE(max_active_keys, excluded.max_active_keys), COALESCE(excluded.max_active_keys, max_active_keys)),
  daily_issue_limit = min(COALESCE(daily_issue_limit, excluded.daily_issue_limit), COALESCE(excluded.daily_issue_limit, daily_issue_limit)),
  hourly_issue_limit = min(COALESCE(hourly_issue_limit, excluded.hourly_issue_limit), COALESCE(excluded.hourly_issue_limit, hourly_issue_limit)),
  daily_issued = CASE
    WHEN last_reset_day = excluded.last_reset_day THEN daily_issued + excluded.daily_issued
    WHEN last_reset_day > excluded.last_reset_day THEN daily_issued
    ELSE excluded.daily_issued
  END,
  hourly_issued = CASE
    WHEN last_reset_hour = excluded.last_reset_hour THEN hourly_issued + excluded.hourly_issued
    WHEN last_reset_hour > excluded.last_reset_hour THEN hourly_issued
    ELSE excluded.hourly_issued
  END,
  last_reset_day = max(last_reset_day, excluded.last_reset_day),
  last_reset_hour = max(last_reset_hour, excluded.last_reset_hour);
DELETE FROM provider_key_limits WHERE provider = 'bailian-coding-plan';
INSERT OR IGNORE INTO model_context_overrides (provider, model_id, real_context, source, refreshed_at)
SELECT 'qwen-cloud-token-plan', model_id, real_context, source, refreshed_at FROM model_context_overrides WHERE provider = 'bailian-coding-plan';
DELETE FROM model_context_overrides WHERE provider = 'bailian-coding-plan';
INSERT OR IGNORE INTO model_capability_overrides (provider, model_id, override_key, override_value, refreshed_at)
SELECT 'qwen-cloud-token-plan', model_id, override_key, override_value, refreshed_at FROM model_capability_overrides WHERE provider = 'bailian-coding-plan';
DELETE FROM model_capability_overrides WHERE provider = 'bailian-coding-plan';
INSERT OR IGNORE INTO session_account_affinity (provider, session_key, connection_id, created_at, last_seen_at)
SELECT 'qwen-cloud-token-plan', session_key, connection_id, created_at, last_seen_at FROM session_account_affinity WHERE provider = 'bailian-coding-plan';
DELETE FROM session_account_affinity WHERE provider = 'bailian-coding-plan';

DELETE FROM upstream_proxy_config
WHERE provider_id = 'bailian-coding-plan'
  AND EXISTS (SELECT 1 FROM upstream_proxy_config AS kept WHERE kept.provider_id = 'qwen-cloud-token-plan');
UPDATE upstream_proxy_config SET provider_id = 'qwen-cloud-token-plan' WHERE provider_id = 'bailian-coding-plan';

UPDATE OR IGNORE seen_models SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';
DELETE FROM seen_models WHERE provider = 'bailian-coding-plan';
UPDATE OR IGNORE radar_local_model_state SET provider = 'qwen-cloud-token-plan' WHERE provider = 'bailian-coding-plan';

-- Learned or discovered again on the next request or model sync.
DELETE FROM combo_adaptation_state WHERE provider_id = 'bailian-coding-plan';
DELETE FROM tier_assignments WHERE provider = 'bailian-coding-plan';
DELETE FROM model_availability_evidence WHERE provider_id = 'bailian-coding-plan';
DELETE FROM model_availability_requests WHERE provider_id = 'bailian-coding-plan';

-- Settings with one row per provider, saved under an id or an alias, become one row under the name
-- that is read first: the alias for prices, where the pricing page also saves them, and the id for the
-- rest. On a conflict the lower rank wins: what answered for the merged provider, then the old one.
DROP TABLE IF EXISTS temp.token_plan_rows;
CREATE TEMP TABLE token_plan_rows AS
SELECT
  source.namespace,
  source.key,
  CASE source.namespace WHEN 'pricing' THEN 'qct' ELSE 'qwen-cloud-token-plan' END AS target,
  CASE source.key WHEN 'qwen-cloud-token-plan' THEN 1 WHEN 'qct' THEN 2 WHEN 'bailian-coding-plan' THEN 3 ELSE 4 END AS rank,
  iif(json_valid(source.value), json_type(source.value), 'damaged') AS type,
  source.value
FROM key_value AS source
WHERE (
    source.namespace IN ('customModels', 'modelCompatOverrides', 'pricing', 'provider_param_filters')
    AND source.key IN ('qwen-cloud-token-plan', 'qct', 'bailian-coding-plan', 'bcp')
  ) OR (
    -- Nothing reads these under an alias.
    source.namespace IN ('providerAliases', 'modelHealthAutoHidden', 'interception_rules')
    AND source.key IN ('qwen-cloud-token-plan', 'bailian-coding-plan')
  );
-- A row that is alone under the right name stays as it is.
DELETE FROM token_plan_rows
WHERE NOT EXISTS (
  SELECT 1 FROM token_plan_rows AS other WHERE other.namespace = token_plan_rows.namespace AND other.key <> other.target
);
DELETE FROM key_value
WHERE EXISTS (SELECT 1 FROM token_plan_rows AS moved WHERE moved.namespace = key_value.namespace AND moved.key = key_value.key);

-- Lists of models. One that was hidden only for the old provider stays visible for connections of the
-- merged one. Content that one of them kept out of the call log stays out of it.
INSERT INTO key_value (namespace, key, value)
SELECT namespace, target, json_group_array(iif(type = 'object', json(entry), entry))
FROM (
  SELECT
    namespace, target, type, place,
    CASE
      WHEN no_log THEN json_replace(
        json_set(entry, '$.noLog', json('true')),
        '$.compatByProtocol.openai.noLog', json('true'),
        '$.compatByProtocol."openai-responses".noLog', json('true'),
        '$.compatByProtocol.claude.noLog', json('true')
      )
      WHEN no_log_openai OR no_log_responses OR no_log_claude THEN json_set(
        entry,
        iif(no_log_openai, '$.compatByProtocol.openai.noLog', '$."-"[1]'), json('true'),
        iif(no_log_responses, '$.compatByProtocol."openai-responses".noLog', '$."-"[1]'), json('true'),
        iif(no_log_claude, '$.compatByProtocol.claude.noLog', '$."-"[1]'), json('true')
      )
      ELSE entry
    END AS entry
  FROM (
    SELECT
      source.namespace, source.target, item.type, min(source.rank * 1000000 + item.key) AS place,
      total(iif(item.type = 'object', json_extract(item.value, '$.noLog') = 1, 0)) > 0 AS no_log,
      total(iif(item.type = 'object', json_extract(item.value, '$.compatByProtocol.openai.noLog') = 1, 0)) > 0 AS no_log_openai,
      total(iif(item.type = 'object', json_extract(item.value, '$.compatByProtocol."openai-responses".noLog') = 1, 0)) > 0 AS no_log_responses,
      total(iif(item.type = 'object', json_extract(item.value, '$.compatByProtocol.claude.noLog') = 1, 0)) > 0 AS no_log_claude,
      iif(
        item.type = 'object' AND source.rank > 2 AND (SELECT has_new FROM token_plan_merge),
        json_remove(item.value, '$.isHidden', '$.hiddenModalities'),
        item.value
      ) AS entry
    FROM token_plan_rows AS source, json_each(iif(source.type = 'array', source.value, '[]')) AS item
    WHERE source.namespace IN ('customModels', 'modelCompatOverrides')
    GROUP BY source.namespace, iif(item.type = 'object', COALESCE(json_extract(item.value, '$.id'), item.value), item.value)
  )
  ORDER BY place
)
GROUP BY namespace;
-- Maps of a model or an alias. The marks of the health check were once a list of models.
INSERT INTO key_value (namespace, key, value)
SELECT namespace, target, json_group_object(name, iif(type IN ('object', 'array'), json(entry), entry))
FROM (
  SELECT
    source.namespace, source.target, min(source.rank),
    iif(source.type = 'array', item.value, item.key) AS name,
    iif(source.type = 'array', 'text', item.type) AS type,
    iif(source.type = 'array', '', item.value) AS entry
  FROM token_plan_rows AS source, json_each(iif(source.type IN ('object', 'array'), source.value, '{}')) AS item
  WHERE source.namespace IN ('pricing', 'providerAliases', 'modelHealthAutoHidden')
  GROUP BY source.namespace, iif(source.type = 'array', item.value, item.key)
)
GROUP BY namespace;
-- Rules that belong together: one row stays whole.
INSERT INTO key_value (namespace, key, value)
SELECT namespace, target, value
FROM (SELECT namespace, target, value, min(rank) FROM token_plan_rows WHERE type = 'object' GROUP BY namespace)
WHERE namespace IN ('provider_param_filters', 'interception_rules');
DROP TABLE token_plan_rows;

-- Keys with the provider in front of a connection, and switches for a provider or for one model.
INSERT OR IGNORE INTO key_value (namespace, key, value)
SELECT namespace, 'qwen-cloud-token-plan:' || substr(key, length('bailian-coding-plan:') + 1), value
FROM key_value
WHERE namespace IN ('syncedAvailableModels', 'discoveryState') AND key LIKE 'bailian-coding-plan:%';
DELETE FROM key_value
WHERE namespace IN ('syncedAvailableModels', 'discoveryState') AND key LIKE 'bailian-coding-plan:%';

UPDATE OR IGNORE key_value
SET key = CASE
  WHEN key = 'provider:bailian-coding-plan' THEN 'provider:qwen-cloud-token-plan'
  WHEN key LIKE 'model:bcp/%' THEN 'model:qct/' || substr(key, length('model:bcp/') + 1)
  ELSE 'model:qwen-cloud-token-plan/' || substr(key, length('model:bailian-coding-plan/') + 1)
END
WHERE namespace IN ('ccDiscoveryAliases', 'functionalGatewayMirrors')
  AND (key = 'provider:bailian-coding-plan' OR key LIKE 'model:bailian-coding-plan/%' OR key LIKE 'model:bcp/%');

UPDATE key_value
SET value = replace(replace(value, '"bailian-coding-plan/', '"qwen-cloud-token-plan/'), '"bcp/', '"qct/')
WHERE namespace = 'modelAliases' AND (value LIKE '%"bailian-coding-plan/%' OR value LIKE '%"bcp/%')
  AND NOT EXISTS (SELECT 1 FROM combos WHERE '"' || combos.name || '"' = key_value.value);

-- The merged provider is hidden only if every provider with connections was hidden.
UPDATE key_value
SET value = (
  SELECT json_group_array(entry)
  FROM (
    SELECT item.value AS entry FROM json_each(key_value.value) AS item
    WHERE item.value NOT IN ('bailian-coding-plan', 'bcp', 'qwen-cloud-token-plan', 'qct')
    UNION ALL
    SELECT 'qwen-cloud-token-plan' FROM token_plan_merge
    WHERE (NOT has_old OR EXISTS (SELECT 1 FROM json_each(key_value.value) AS item WHERE item.value IN ('bailian-coding-plan', 'bcp')))
      AND (NOT has_new OR EXISTS (SELECT 1 FROM json_each(key_value.value) AS item WHERE item.value IN ('qwen-cloud-token-plan', 'qct')))
  )
)
WHERE namespace = 'settings' AND key = 'blockedProviders' AND json_valid(value) AND json_type(value) = 'array'
  AND EXISTS (
    SELECT 1 FROM json_each(key_value.value) AS item
    WHERE item.value IN ('bailian-coding-plan', 'bcp', 'qwen-cloud-token-plan', 'qct')
  );
-- A pattern that hid models of the merged provider's connections still does. One of the old provider
-- applies if the merged one has no connections, or has the same pattern.
UPDATE key_value
SET value = (
  SELECT json_group_array(DISTINCT iif(
    item.value LIKE 'bailian-coding-plan/%',
    'qwen-cloud-token-plan/' || substr(item.value, length('bailian-coding-plan/') + 1),
    item.value
  ))
  FROM json_each(key_value.value) AS item, token_plan_merge
  WHERE NOT (
      item.value LIKE 'bailian-coding-plan/%' AND has_new AND NOT EXISTS (
        SELECT 1 FROM json_each(key_value.value) AS twin
        WHERE twin.value = 'qwen-cloud-token-plan/' || substr(item.value, length('bailian-coding-plan/') + 1)
      )
    )
    AND NOT (
      item.value LIKE 'qwen-cloud-token-plan/%' AND has_old AND NOT has_new AND NOT EXISTS (
        SELECT 1 FROM json_each(key_value.value) AS twin
        WHERE twin.value = 'bailian-coding-plan/' || substr(item.value, length('qwen-cloud-token-plan/') + 1)
      )
    )
)
WHERE namespace = 'settings' AND key = 'modelVisibilityDenylist' AND json_valid(value) AND json_type(value) = 'array'
  AND (value LIKE '%"bailian-coding-plan/%' OR value LIKE '%"qwen-cloud-token-plan/%');

-- Other settings name a provider as a map key or in a list. Where a map has both providers, the
-- merged one keeps its own entry: routing strategy, error rules and defaults, quota rows, combo
-- overrides, then the nested maps in the order of the paths below.
UPDATE key_value
SET value = json_remove(
  value,
  iif(
    json_type(value, '$."qwen-cloud-token-plan"') IS NULL
      AND NOT (key = 'quotaVisibility' AND (SELECT has_new FROM token_plan_merge)),
    '$."-"', '$."bailian-coding-plan"'
  ),
  -- systemTransforms and revokedCredentialFailover
  iif(json_type(value, '$.providers."qwen-cloud-token-plan"') IS NULL, '$."-"', '$.providers."bailian-coding-plan"'),
  -- resilienceSettings
  iif(json_type(value, '$.providerQuotaOverrides."qwen-cloud-token-plan"') IS NULL, '$."-"', '$.providerQuotaOverrides."bailian-coding-plan"'),
  iif(json_type(value, '$.quotaPreflight.providerWindowDefaults."qwen-cloud-token-plan"') IS NULL, '$."-"', '$.quotaPreflight.providerWindowDefaults."bailian-coding-plan"'),
  iif(json_type(value, '$.preferredAccountFailover.providerTimeoutsMs."qwen-cloud-token-plan"') IS NULL, '$."-"', '$.preferredAccountFailover.providerTimeoutsMs."bailian-coding-plan"')
)
WHERE namespace = 'settings' AND value LIKE '%"bailian-coding-plan"%' AND json_valid(value);
UPDATE key_value
SET value = replace(value, '"bailian-coding-plan"', '"qwen-cloud-token-plan"')
WHERE namespace IN ('settings', 'lkgp') AND value LIKE '%"bailian-coding-plan"%'
  -- These map a name that a client sends, old ones included, or name a combo.
  AND key NOT IN ('modelAliases', 'backgroundDegradation', 'activeCombo')
  -- This one is a list, and its first entry for a provider wins.
  AND NOT (key = 'chaosModeConfig' AND value LIKE '%"qwen-cloud-token-plan"%');
-- A model in any other setting can be the name of a combo, and the old prefix still works there.
UPDATE key_value
SET value = replace(replace(value, '"bailian-coding-plan/', '"qwen-cloud-token-plan/'), '"bcp/', '"qct/')
WHERE namespace = 'settings' AND key IN ('resilienceSettings', 'modelVisibilityAllowlist')
  AND (value LIKE '%"bailian-coding-plan/%' OR value LIKE '%"bcp/%');
UPDATE tier_config
SET value = replace(value, '"bailian-coding-plan"', '"qwen-cloud-token-plan"')
WHERE value LIKE '%"bailian-coding-plan"%' AND value NOT LIKE '%"qwen-cloud-token-plan"%';

-- The combos of a quota pool: qtSd/<group>/<provider>/<model>. One of the merged provider wins.
UPDATE OR IGNORE combos
SET name = replace(name, '/bailian-coding-plan/', '/qwen-cloud-token-plan/')
WHERE name LIKE 'qtSd/%'
  AND substr(name, 6 + instr(substr(name, 6), '/')) LIKE 'bailian-coding-plan/%';
DELETE FROM combos
WHERE name LIKE 'qtSd/%'
  AND substr(name, 6 + instr(substr(name, 6), '/')) LIKE 'bailian-coding-plan/%';
UPDATE combos
SET data = json_set(data, '$.name', name)
WHERE name LIKE 'qtSd/%/qwen-cloud-token-plan/%' AND json_valid(data);

-- Steps, candidate pools and provider lists of a combo. The names of combos stay, in the combo and
-- in a step that refers to another one.
UPDATE combos
SET data = json_replace(
  replace(
    replace(
      replace(data, '"comboName":"bailian-coding-plan"', '"comboName":"=bailian-coding-plan"'),
      '"bailian-coding-plan"', '"qwen-cloud-token-plan"'
    ),
    '"comboName":"=bailian-coding-plan"', '"comboName":"bailian-coding-plan"'
  ),
  '$.name', json_extract(data, '$.name')
)
WHERE data LIKE '%"bailian-coding-plan"%' AND json_valid(data);
-- A model with an old prefix still works, so nothing is renamed when a combo has such a name.
UPDATE combos
SET data = replace(replace(data, '"bailian-coding-plan/', '"qwen-cloud-token-plan/'), '"bcp/', '"qct/')
WHERE (data LIKE '%"bailian-coding-plan/%' OR data LIKE '%"bcp/%')
  AND NOT EXISTS (
    SELECT 1 FROM combos AS named WHERE named.name LIKE 'bailian-coding-plan/%' OR named.name LIKE 'bcp/%'
  );
UPDATE domain_fallback_chains
SET chain = replace(chain, '"bailian-coding-plan"', '"qwen-cloud-token-plan"')
WHERE chain LIKE '%"bailian-coding-plan"%';

-- Rules that name the provider, or the provider in front of a model. The model lists of API keys
-- and relay tokens need no change: they are read with the old prefixes as the new ones.
UPDATE group_model_permissions
SET model_pattern = 'qwen-cloud-token-plan/' || substr(model_pattern, instr(model_pattern, '/') + 1)
WHERE model_pattern LIKE 'bailian-coding-plan/%' OR model_pattern LIKE 'bcp/%';
UPDATE reasoning_routing_rules
SET model_pattern = 'qwen-cloud-token-plan/' || substr(model_pattern, instr(model_pattern, '/') + 1)
WHERE model_pattern LIKE 'bailian-coding-plan/%' OR model_pattern LIKE 'bcp/%';
UPDATE reasoning_routing_rules
SET target_model = 'qwen-cloud-token-plan/' || substr(target_model, instr(target_model, '/') + 1)
WHERE target_model LIKE 'bailian-coding-plan/%' OR target_model LIKE 'bcp/%';
UPDATE api_key_self_service_settings
SET shared_quota_providers = replace(shared_quota_providers, '"bailian-coding-plan"', '"qwen-cloud-token-plan"')
WHERE shared_quota_providers LIKE '%"bailian-coding-plan"%';
UPDATE key_templates
SET policy = replace(
  replace(policy, '"modelPattern":"bailian-coding-plan/', '"modelPattern":"qwen-cloud-token-plan/'),
  '"modelPattern":"bcp/', '"modelPattern":"qwen-cloud-token-plan/'
)
WHERE policy LIKE '%"modelPattern":"bailian-coding-plan/%' OR policy LIKE '%"modelPattern":"bcp/%';

-- Token limits, whose counter goes with their id. A limit that already exists under the new name
-- stays as it is, and the old one keeps its old name next to it: src/lib/db/tokenLimits.ts applies
-- both to the merged provider.
UPDATE OR IGNORE api_key_token_limits
SET scope_value = 'qwen-cloud-token-plan'
WHERE scope_type = 'provider' AND scope_value = 'bailian-coding-plan';
UPDATE OR IGNORE api_key_token_limits
SET scope_value = 'qwen-cloud-token-plan/' || substr(scope_value, instr(scope_value, '/') + 1)
WHERE scope_type = 'model'
  AND (scope_value LIKE 'bailian-coding-plan/%' OR scope_value LIKE 'bcp/%');

DROP TABLE token_plan_merge;
