import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  applyRulesToText,
  cavemanCompress,
} from "../../../open-sse/services/compression/caveman.ts";
import {
  CAVEMAN_RULES,
  getRulesForContext,
} from "../../../open-sse/services/compression/cavemanRules.ts";

type Case = [language: string, intensity: "lite" | "full", text: string];

function compress(language: string, intensity: "lite" | "full", text: string): string {
  return applyRulesToText(text, getRulesForContext("user", intensity, language)).text;
}

const liteBuiltIn = CAVEMAN_RULES.filter((rule) => (rule.minIntensity ?? "lite") === "lite");

// Cutting the word after a negation makes the negation apply to what follows it.
const AFTER_NEGATION: Case[] = [
  ["en", "lite", "I am not happy to merge this"],
  ["en", "lite", "This is not simply a test"],
  ["en", "lite", "No thanks, keep the old file"],
  ["en", "lite", "This flag isn't currently used"],
  ["pt-BR", "lite", "Você não poderia apagar isso"],
  ["pt-BR", "full", "O backup não foi feito antes"],
  ["pt-BR", "full", "Não é necessário que você reinicie"],
  ["es", "lite", "No puedes borrar esta tabla"],
  ["es", "full", "No es importante que reinicies"],
  ["fr", "lite", "Ce n'est pas simplement un test"],
  ["de", "lite", "Das ist nicht einfach"],
  ["it", "lite", "Non puoi cancellare questa tabella"],
  ["it", "full", "Non è possibile che sia rotto"],
  ["ru", "lite", "Не обязательно удалять файл"],
];

// Cutting these words turns a doubt, or a claim that is only partly true, into a certainty.
const DOUBT: Case[] = [
  ["en", "lite", "This is probably the cause"],
  ["en", "lite", "I think that the migration is safe"],
  ["en", "lite", "It seems like the cache is stale"],
  ["en", "lite", "Use more or less memory than today"],
  ["en", "lite", "It kind of works"],
  ["en", "lite", "The code seems to leak memory"],
  ["pt-BR", "lite", "Não sei se a migração é segura"],
  ["pt-BR", "lite", "O erro talvez venha do cache"],
  ["pt-BR", "lite", "Demora mais ou menos dez segundos"],
  ["es", "lite", "No creo que la migración sea segura"],
  ["es", "lite", "Quizás la tabla esté vacía"],
  ["es", "lite", "El código parece perder memoria"],
  ["fr", "lite", "Cette commande est peut-être dangereuse"],
  ["fr", "lite", "Cela marche plus ou moins"],
  ["de", "lite", "Prüfe, ob die Datei vielleicht beschädigt ist"],
  ["de", "lite", "Es funktioniert irgendwie"],
  ["it", "lite", "Non credo che la migrazione sia sicura"],
  ["it", "lite", "La tabella forse serve ancora"],
  ["it", "lite", "Mi sai dire se la migrazione è sicura"],
  ["hu", "lite", "A fájl talán sérült"],
  ["id", "lite", "File ini mungkin rusak"],
  ["id", "lite", "Saya penasaran apakah migrasi ini aman"],
  ["ru", "lite", "Файл, возможно, повреждён"],
  ["ja", "lite", "この移行は安全ではないかもしれません"],
  ["zh", "full", "我觉得这个迁移是安全的"],
];

// Here the cut phrase is the negation itself.
const NEGATION: Case[] = [["hu", "lite", "Nincs mit törölni"]];

for (const [name, cases] of Object.entries({ AFTER_NEGATION, DOUBT, NEGATION })) {
  describe(`caveman keeps the meaning: ${name}`, () => {
    for (const [language, intensity, text] of cases) {
      it(`${language}: ${text}`, () => assert.equal(compress(language, intensity, text), text));
    }
  });
}

it("pt-BR: keeps a negation in an assistant message", () => {
  const text = "O deploy terminou sem problemas";
  const rules = getRulesForContext("assistant", "lite", "pt-BR");
  assert.equal(applyRulesToText(text, rules).text, text);
});

it("the built-in English copy keeps the doubt too", () => {
  for (const [language, , text] of DOUBT) {
    if (language !== "en") continue;
    assert.equal(applyRulesToText(text, liteBuiltIn).text, text);
  }
});

describe("caveman still compresses", () => {
  it("cuts a pleasantry that does not follow a negation", () => {
    assert.equal(compress("en", "lite", "Thanks, keep the old file"), "keep the old file");
    assert.equal(compress("en", "lite", "No, thanks, keep it"), "No, keep it");
  });

  it("cuts articles and abbreviates after a negation, which keeps the meaning", () => {
    assert.equal(compress("en", "full", "It is not the database"), "It is not database");
  });

  it("keeps the doubt through the whole engine", () => {
    const content =
      "The migration is probably safe, but I am not happy to merge it without a backup.";
    const { body } = cavemanCompress(
      { messages: [{ role: "user", content }] },
      { enabled: true, intensity: "lite" }
    );
    assert.equal((body.messages as Array<{ content: string }>)[0].content, content);
  });
});
