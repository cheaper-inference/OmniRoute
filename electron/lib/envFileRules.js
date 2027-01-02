/**
 * envFileRules.js: how the desktop app reads env files before it starts its server.
 */

const fs = require("fs");

/** The KEY=VALUE lines of an env file, or {} when there is no such file. */
function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const env = {};
  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq < 1) continue;
    env[t.slice(0, eq).trim()] = t.slice(eq + 1).trim();
  }
  return env;
}

/**
 * Merges env layers, the lowest first. An empty value never replaces a value from a lower layer:
 * `JWT_SECRET=` in a .env copied from .env.example is a placeholder, and letting it win made the
 * app generate a new secret and save it over the one in server.env.
 */
function mergeEnvLayers(...layers) {
  const merged = {};
  for (const layer of layers) {
    for (const [key, value] of Object.entries(layer)) {
      if (value !== "" || !merged[key]) merged[key] = value;
    }
  }
  return merged;
}

module.exports = { mergeEnvLayers, parseEnvFile };
