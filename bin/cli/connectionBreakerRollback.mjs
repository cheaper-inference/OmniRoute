import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  CONNECTION_BREAKER_MIGRATION_VERSION,
  CONNECTION_BREAKER_MIGRATION_NAME,
  reverseConnectionBreakerKeys,
} from "./connectionBreakerDowngrade.mjs";

const marker = `${CONNECTION_BREAKER_MIGRATION_VERSION}_${CONNECTION_BREAKER_MIGRATION_NAME}.sql`;

function verifyVersionPair(from, to) {
  const a = /^3\.8\.(0|[1-9]\d{0,3})$/.exec(from);
  const b = /^3\.8\.(0|[1-9]\d{0,3})$/.exec(to);
  if (!a || !b || Number(a[1]) !== Number(b[1]) + 1) {
    throw new Error("Only the adjacent previous stable 3.8 release is supported by this rollback");
  }
}

function main([command, ...args]) {
  switch (command) {
    case "marker":
      if (args.length !== 0) throw new Error("Unexpected marker arguments");
      console.log(marker);
      return;
    case "verify": {
      if (args.length !== 3)
        throw new Error("Expected source and target artifact reports and target version");
      const [sourceReport, targetReport, requested] = args.map(String);
      const source = JSON.parse(sourceReport);
      const target = JSON.parse(targetReport);
      verifyVersionPair(source.version, target.version);
      if (
        target.version !== requested ||
        source.name !== "omniroute" ||
        target.name !== "omniroute" ||
        source.marker !== true ||
        target.marker !== false
      ) {
        throw new Error(
          "The installed source and staged target do not prove a v2-to-legacy downgrade"
        );
      }
      console.log(source.version);
      return;
    }
    case "reverse": {
      if (args.length !== 3) throw new Error("Expected existing SQLite path and verified versions");
      const [file, from, to] = args;
      verifyVersionPair(from, to);
      if (
        !path.isAbsolute(file) ||
        path.basename(file) !== "storage.sqlite" ||
        !fs.lstatSync(file).isFile() ||
        fs.realpathSync(file) !== file
      ) {
        throw new Error("Expected the exact, existing, non-symlinked storage.sqlite file");
      }
      fs.accessSync(path.dirname(file), fs.constants.R_OK | fs.constants.W_OK | fs.constants.X_OK);
      fs.accessSync(file, fs.constants.R_OK | fs.constants.W_OK);
      const db = new DatabaseSync(file);
      try {
        const report = reverseConnectionBreakerKeys(db, { allowVersionPair: true });
        console.log(JSON.stringify(report));
      } finally {
        db.close();
      }
      return;
    }
    default:
      throw new Error("Unknown offline rollback operation");
  }
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(`[breaker rollback] ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
