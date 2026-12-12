-- The Ultra provider id gained its real name; connections, stored catalogs,
-- logs and provider-prefixed model strings must follow it.
UPDATE provider_connections SET provider = 'google-ai-ultra-hermes' WHERE provider = 'google-ai-ultra';
UPDATE key_value SET key = 'google-ai-ultra-hermes' WHERE namespace = 'customModels' AND key = 'google-ai-ultra';
UPDATE combos SET data = replace(data, 'google-ai-ultra/', 'google-ai-ultra-hermes/') WHERE data LIKE '%google-ai-ultra/%';
UPDATE combos SET data = replace(data, '"provider":"google-ai-ultra"', '"provider":"google-ai-ultra-hermes"') WHERE data LIKE '%"provider":"google-ai-ultra"%';
-- api_keys.allowed_models/blocked_models are runtime fallback columns (apiKeyColumnFallbacks),
-- so they may not exist yet on a fresh database; they are renamed on first key save.
UPDATE group_model_permissions SET provider = 'google-ai-ultra-hermes' WHERE provider = 'google-ai-ultra';
UPDATE group_model_permissions SET model_pattern = replace(model_pattern, 'google-ai-ultra/', 'google-ai-ultra-hermes/') WHERE model_pattern LIKE 'google-ai-ultra/%';
UPDATE usage_history SET provider = 'google-ai-ultra-hermes' WHERE provider = 'google-ai-ultra';
UPDATE call_logs SET provider = 'google-ai-ultra-hermes' WHERE provider = 'google-ai-ultra';
UPDATE proxy_logs SET provider = 'google-ai-ultra-hermes' WHERE provider = 'google-ai-ultra';
UPDATE compression_analytics SET provider = 'google-ai-ultra-hermes' WHERE provider = 'google-ai-ultra';
UPDATE seen_models SET provider = 'google-ai-ultra-hermes' WHERE provider = 'google-ai-ultra';
