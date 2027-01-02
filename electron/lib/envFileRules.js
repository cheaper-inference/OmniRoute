/**
 * envFileRules.js: how the desktop app reads env files before it starts its server.
 */

const fs = require("fs");
const path = require("path");
// The command line's own rules. This path works in a checkout and in the package, where
// build.extraResources puts the files next to app.asar.
const {
  cwdEnvRejection,
  printableEnvKey,
  printablePath,
} = require("../../bin/cli/utils/untrustedCwdEnv.mjs");

/** How many names the message box lists; the log has them all. */
const MAX_NAMES_ON_SCREEN = 20;
const MAX_NAME_LENGTH = 80;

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

/**
 * Reads the .env file the server gets. The one in the data folder can set every key. Without it,
 * the one in the folder the app was opened from can set what the command line accepts from its
 * working directory, and `notUsed` names its other lines. A line that would have had no effect,
 * because it is empty or `processEnv` sets the key, is not reported.
 */
function readEnvFile(dataEnvPath, launchDir, processEnv) {
  if (fs.existsSync(dataEnvPath)) return { env: parseEnvFile(dataEnvPath), notUsed: [] };
  const filePath = path.join(launchDir, ".env");
  const lines = parseEnvFile(filePath);
  const env = {};
  const notUsed = [];
  for (const [key, value] of Object.entries(lines)) {
    if (value === "" || processEnv[key]) continue;
    if (cwdEnvRejection(key, value) === null) env[key] = value;
    else notUsed.push(printableEnvKey(key.slice(0, MAX_NAME_LENGTH)));
  }
  const dataFolder = notUsed.includes("DATA_DIR") ? path.resolve(launchDir, lines.DATA_DIR) : null;
  return { filePath, env, notUsed, dataFolder };
}

/** The message about the lines in `notUsed`: their names and where to put them, never a value. */
function describeLinesNotUsed({ filePath, notUsed, dataFolder }, { dataDir, dataEnvPath }) {
  const more = notUsed.length - MAX_NAMES_ON_SCREEN;
  const names =
    notUsed.slice(0, MAX_NAMES_ON_SCREEN).join(", ") + (more > 0 ? ` and ${more} more` : "");
  const paragraphs = [
    `File: ${printablePath(filePath)}\nNot used: ${names}`,
    "This file is in the folder OmniRoute was opened from. As in the command line, it can only turn on REQUIRE_API_KEY and set the language, time zone and color variables.",
    `If you wrote these lines for OmniRoute, move them to the file below. Then quit OmniRoute and open it again.\n${printablePath(dataEnvPath)}`,
  ];
  if (dataFolder) {
    paragraphs.push(
      `Your file also names a data folder, but OmniRoute is using ${printablePath(dataDir)}. To use yours, write its full path:\nDATA_DIR=${printablePath(dataFolder)}`
    );
  }
  return {
    id: `${filePath}: ${notUsed.join(", ")}`,
    log: `Lines not used in ${printablePath(filePath)}: ${notUsed.join(", ")}. Put them in ${printablePath(dataEnvPath)}.`,
    message: "OmniRoute did not use some lines of a .env file",
    detail: paragraphs.join("\n\n"),
  };
}

module.exports = { describeLinesNotUsed, mergeEnvLayers, parseEnvFile, readEnvFile };
