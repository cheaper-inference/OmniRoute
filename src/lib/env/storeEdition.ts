export function isStoreEdition(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.OMNIROUTE_STORE_EDITION === "1" || env.OMNIROUTE_STORE_EDITION === "true";
}
