// Runs electron/main.js in plain Node: Electron is a stub, and the embedded server is not started.
// Prints one line, `PROBE <json>`, with the environment the server would get and every message box.
// Usage: node electronMainProbe.cjs <resourcesPath> (the cwd is the folder the app is opened from)
const { EventEmitter } = require("node:events");
const childProcess = require("node:child_process");
const Module = require("node:module");
const os = require("node:os");
const path = require("node:path");

const stub = () => {
  const target = function () {};
  const proxy = new Proxy(target, {
    get: (fn, key) => {
      if (key === "then") return undefined;
      if (key === Symbol.toPrimitive) return () => "";
      return key === "prototype" ? fn.prototype : proxy;
    },
    apply: () => proxy,
    construct: () => proxy,
    set: () => true,
  });
  return proxy;
};
const anything = stub();
const withDefaults = (known) =>
  new Proxy(known, { get: (object, key) => (key in object ? object[key] : anything) });

const messageBoxes = [];
const electron = withDefaults({
  app: withDefaults({
    isPackaged: process.env.PROBE_UNPACKAGED !== "1",
    requestSingleInstanceLock: () => true,
    whenReady: () => Promise.resolve(),
    getPath: () => path.join(os.homedir(), ".config", "omniroute-desktop"),
    getAppPath: () => process.argv[2],
    getVersion: () => "0.0.0",
  }),
  dialog: withDefaults({
    showMessageBox: (...args) => {
      messageBoxes.push(args.at(-1));
      const checkboxChecked = process.env.PROBE_TICK_CHECKBOX === "1";
      return Promise.resolve({ response: 0, checkboxChecked });
    },
  }),
});

let serverEnv = null;
childProcess.spawn = (_command, _args, options) => {
  serverEnv = options.env;
  return Object.assign(new EventEmitter(), {
    pid: 0,
    stdout: new EventEmitter(),
    stderr: new EventEmitter(),
    kill: () => true,
  });
};

const load = Module._load;
Module._load = function (request, ...rest) {
  if (request === "electron") return electron;
  if (request === "electron-updater") return { autoUpdater: anything };
  return load.call(this, request, ...rest);
};
Object.defineProperty(process, "resourcesPath", { value: process.argv[2] });

const finish = (error) => {
  console.log("PROBE " + JSON.stringify({ serverEnv, messageBoxes, error: error?.message }));
  process.exit(0);
};
process.on("unhandledRejection", finish);
process.on("uncaughtException", finish);
require(path.join(__dirname, "..", "..", "electron", "main.js"));
// startNextServer() and the start-up notice both run in the turn after app.whenReady().
setTimeout(finish, 300);
