import { existsSync, readFileSync } from "node:fs";
import { serverAddress } from "../api.mjs";
import { contextCredentialFor, resolveActiveContext } from "../contexts.mjs";
import { printWarning } from "../io.mjs";
import { writePrivateFileAtomic } from "../private-file.mjs";

const ACCESS_TOKENS = /oma_[A-Za-z0-9_-]{8,}/g;
/** What `omniroute tokens list` shows of a token, and `omniroute tokens revoke` takes. */
const TOKEN_PREFIX_LENGTH = "oma_live_".length + 6;

/** An access token manages the server. /v1 does not take one, so it is of no use to a tool. */
function isAccessToken(key) {
  return String(key).trim().startsWith("oma_");
}

/** The credentials that the context has for this server, API key first. */
function savedCredentials(opts, baseUrl) {
  let context;
  try {
    context = resolveActiveContext(opts.context ?? process.env.OMNIROUTE_CONTEXT);
  } catch {
    return []; // No context: the key comes from the options or from the environment.
  }
  // `connect --key` also takes an API key, and saves it as the access token.
  return [{ accessToken: undefined }, { apiKey: undefined }].map((without) =>
    contextCredentialFor({ ...context, ...without }, baseUrl)
  );
}

/**
 * The API key that a setup command gives to a tool, or "" when there is none: --api-key, then the
 * one saved in the context of this server, then OMNIROUTE_API_KEY. An access token is passed over,
 * and the command says what it uses in its place.
 */
export function toolApiKey(opts, baseUrl) {
  const server = serverAddress({ baseUrl });
  const candidates = [
    { key: opts.apiKey ?? opts["api-key"] },
    ...savedCredentials(opts, baseUrl).map((key) => ({ key, name: "the API key saved" })),
    { key: process.env.OMNIROUTE_API_KEY, name: "OMNIROUTE_API_KEY" },
  ].filter(({ key }) => key);
  const chosen = candidates.find(({ key }) => !isAccessToken(key));
  if (chosen !== candidates[0]) {
    const next = chosen
      ? `Using ${chosen.name} for ${server}`
      : `Create an API key on ${server}/dashboard/api-manager and run this command again with --api-key`;
    printWarning(`An access token is not for models. ${next}`);
  }
  return chosen?.key ?? "";
}

/**
 * Writes the file that has the tool's key, and says which access token is no longer in it. Some
 * tools copy the key to a place of their own, so the token has to be revoked too.
 */
export function writeToolKeyFile(filePath, text, write = writePrivateFileAtomic) {
  const before = existsSync(filePath) ? readFileSync(filePath, "utf8") : "";
  write(filePath, text);
  for (const token of new Set(before.match(ACCESS_TOKENS))) {
    if (text.includes(token)) continue;
    printWarning(
      `An access token was in ${filePath}, and the tool can have a copy. Cancel it with: omniroute tokens revoke ${token.slice(0, TOKEN_PREFIX_LENGTH)}\n` +
        "  If this CLI signs in with it, run `omniroute connect` again first."
    );
  }
}
