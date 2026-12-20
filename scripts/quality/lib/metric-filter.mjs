// scripts/quality/lib/metric-filter.mjs
// Metric-name filter shared by collect-metrics.mjs and check-quality-ratchet.mjs, so one CI job
// can own one slice of config/quality/quality-baseline.json and another job the rest:
//   --only <prefix>     the metrics whose name starts with <prefix>
//   --except <prefix>   every metric but those
// Neither flag: every metric. ci.yml runs `--only coverage.` in the Coverage job (right after it
// builds the merged report) and `--except coverage.` in the Quality Ratchet job;
// tests/unit/build/quality-ratchet-coverage-split.test.mjs proves the two slices partition the
// baseline.

const FLAGS = ["only", "except"];

/**
 * @param {string[]} argv
 * @returns {{only: string|null, except: string|null}}
 * @throws when a flag has no prefix, is repeated, or both flags are given
 */
export function parseMetricFilter(argv) {
  const filter = { only: null, except: null };
  for (const flag of FLAGS) {
    const at = argv.indexOf(`--${flag}`);
    if (at < 0) continue;
    if (argv.indexOf(`--${flag}`, at + 1) >= 0) throw new Error(`--${flag} given more than once`);
    const prefix = argv[at + 1];
    if (!prefix || prefix.startsWith("--")) {
      throw new Error(`--${flag} needs a metric-name prefix (e.g. --${flag} coverage.)`);
    }
    filter[flag] = prefix;
  }
  if (filter.only !== null && filter.except !== null) {
    throw new Error("--only and --except are mutually exclusive");
  }
  return filter;
}

/**
 * @param {string} key metric name
 * @param {{only: string|null, except: string|null}} filter
 */
export function metricSelected(key, filter) {
  if (filter.only !== null) return key.startsWith(filter.only);
  if (filter.except !== null) return !key.startsWith(filter.except);
  return true;
}

/** `--only coverage.`, `--except coverage.` or "" (for log lines). */
export function describeMetricFilter(filter) {
  if (filter.only !== null) return `--only ${filter.only}`;
  if (filter.except !== null) return `--except ${filter.except}`;
  return "";
}
