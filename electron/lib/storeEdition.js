function isStoreEdition(proc = process, env = process.env) {
  return (
    proc.windowsStore === true ||
    env.OMNIROUTE_STORE_EDITION === "1" ||
    env.OMNIROUTE_STORE_EDITION === "true"
  );
}

module.exports = { isStoreEdition };
