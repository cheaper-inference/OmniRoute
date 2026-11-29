// Runs a script the way Scriptable runs it on an iPhone: a plain (non-module) script with
// top-level await, on a bare JavaScript engine with no Node globals (no process, require, fetch,
// URL, setTimeout or Buffer), plus in-memory stand-ins for the Scriptable APIs a script uses
// (FileManager, Request, Script, Keychain, QuickLook, config, args).
import vm from "node:vm";

export const SCRIPTABLE_DOCS =
  "/private/var/mobile/Library/Mobile Documents/iCloud~dk~simonbs~Scriptable/Documents";
/** Where FileManager.local() keeps documents when iCloud Drive is off. */
export const SCRIPTABLE_LOCAL_DOCS =
  "/private/var/mobile/Containers/Data/Application/SCRIPTABLE/Documents";

export interface SimReply {
  status?: number;
  body: string;
}

export interface SimOptions {
  /** Scriptable's `args` global, e.g. `{ shortcutParameter: "--format json --stdout" }`. */
  args?: Record<string, unknown>;
  /** Files already on the phone, by absolute path. */
  files?: Record<string, string>;
  /** Answers each `Request`; an undefined reply is a 404. */
  fetch?: (url: string) => SimReply | undefined;
  keychain?: Record<string, string>;
  runsInApp?: boolean;
  /** iCloud Drive is off: FileManager.iCloud() throws, as it does on such a phone. */
  iCloudOff?: boolean;
  /** How long to wait for `Script.complete()`. */
  timeoutMs?: number;
}

export interface SimResult {
  completed: boolean;
  thrown?: unknown;
  logs: string[];
  errors: string[];
  requests: { url: string; headers: Record<string, string> }[];
  presented: unknown[];
  shortcutOutput?: unknown;
  files: Record<string, string>;
}

function createFileManager(files: Map<string, string>, docs: string) {
  const dirs = new Set([docs]);
  const keys = () => [...files.keys(), ...dirs];
  const hasChildren = (p: string) => keys().some((k) => k.startsWith(`${p}/`));
  const fm = {
    documentsDirectory: () => docs,
    joinPath: (a: string, b: string) => `${a.replace(/\/+$/, "")}/${b.replace(/^\/+/, "")}`,
    fileExists: (p: string) => files.has(p) || dirs.has(p) || hasChildren(p),
    isDirectory: (p: string) => !files.has(p) && (dirs.has(p) || hasChildren(p)),
    readString: (p: string) => files.get(p) ?? null,
    writeString: (p: string, text: string) => {
      files.set(p, text);
    },
    createDirectory: (p: string) => {
      dirs.add(p);
    },
    isFileStoredIniCloud: () => true,
    isFileDownloaded: () => true,
    downloadFileFromiCloud: async () => {},
  };
  return fm;
}

export async function runInScriptable(
  source: string,
  options: SimOptions = {}
): Promise<SimResult> {
  const keychain = { ...options.keychain };
  const files = new Map(Object.entries(options.files ?? {}));
  const iCloudFm = createFileManager(files, SCRIPTABLE_DOCS);
  const localFm = createFileManager(files, SCRIPTABLE_LOCAL_DOCS);
  const result: SimResult = {
    completed: false,
    logs: [],
    errors: [],
    requests: [],
    presented: [],
    files: {},
  };
  let markComplete = () => {};
  const completion = new Promise<void>((resolve) => {
    markComplete = resolve;
  });

  class Request {
    url: string;
    headers: Record<string, string> = {};
    response?: { statusCode: number };
    constructor(url: string) {
      this.url = url;
    }
    async loadString() {
      result.requests.push({ url: this.url, headers: { ...this.headers } });
      const reply = options.fetch?.(this.url);
      this.response = { statusCode: reply ? (reply.status ?? 200) : 404 };
      return reply ? reply.body : "404: Not Found";
    }
  }

  const context = vm.createContext({
    FileManager: {
      iCloud: () => {
        if (options.iCloudOff) throw new Error("iCloud is not available");
        return iCloudFm;
      },
      local: () => localFm,
    },
    Request,
    Script: {
      setShortcutOutput: (value: unknown) => {
        result.shortcutOutput = value;
      },
      complete: () => {
        result.completed = true;
        markComplete();
      },
      name: () => "Extract Free Providers",
    },
    Keychain: {
      contains: (key: string) => Object.hasOwn(keychain, key),
      get: (key: string) => keychain[key],
      set: (key: string, value: string) => {
        keychain[key] = value;
      },
    },
    QuickLook: {
      present: async (item: unknown) => {
        result.presented.push(item);
      },
    },
    config: {
      runsInApp: options.runsInApp ?? false,
      runsWithSiri: false,
      runsInWidget: false,
      runsFromHomeScreen: false,
    },
    args: options.args ?? {},
    // Scriptable gives every script a `module` object (for importModule); a script must not
    // mistake it for Node.
    module: { exports: {}, filename: `${SCRIPTABLE_DOCS}/Extract Free Providers.js` },
    console: {
      log: (...parts: unknown[]) => result.logs.push(parts.join(" ")),
      warn: (...parts: unknown[]) => result.logs.push(parts.join(" ")),
      error: (...parts: unknown[]) => result.errors.push(parts.join(" ")),
    },
  });

  // Compiled as a classic script inside an async function, as Scriptable does: `import`/`export`
  // statements, `import.meta` and a leading `#!` line are syntax errors here.
  try {
    const script = new vm.Script(`(async () => {\n${source}\n})()`, {
      filename: "Extract Free Providers.js",
    });
    await script.runInContext(context);
    let timer: NodeJS.Timeout | undefined;
    const timeout = new Promise<void>((resolve) => {
      timer = setTimeout(resolve, options.timeoutMs ?? 5000);
    });
    await Promise.race([completion, timeout]);
    clearTimeout(timer);
  } catch (error) {
    result.thrown = error;
  }
  result.files = Object.fromEntries(files);
  return result;
}
