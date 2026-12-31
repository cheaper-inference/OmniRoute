/**
 * Prompt-cache health summary.
 *
 * Context: production diagnosis on 2026-07-27 found that 18% of the Opus calls
 * carried 94% of all cache_creation tokens, while the median call wrote only
 * 848 tokens. A plain average hid this completely — `write/read = 0.385` looks
 * merely mediocre, and the aggregate says nothing about WHERE the waste is.
 * The summary therefore has to expose the concentration (heavy-write share),
 * not just the ratio, and split per model, because Sonnet sat at 0.13 while
 * Opus sat at 0.51 in the very same window.
 *
 * The numbers in these fixtures are the real shape observed on the box.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { summarizeCacheHealth, type CacheHealthRow } from "@/lib/usage/cacheHealth";

function row(
  model: string,
  cacheRead: number | null,
  cacheCreation: number | null,
  timestamp = "2026-07-28T02:00:00.000Z"
): CacheHealthRow {
  return { model, cacheRead, cacheCreation, timestamp };
}

test("uma conversa saudável: escreve o prefixo uma vez e depois só o delta", () => {
  const rows = [
    row("claude-sonnet-5", 0, 11660),
    row("claude-sonnet-5", 11660, 14),
    row("claude-sonnet-5", 11674, 15),
    row("claude-sonnet-5", 11689, 12),
  ];

  const s = summarizeCacheHealth(rows);

  assert.equal(s.totalCalls, 4);
  assert.equal(s.cacheReadTotal, 35023);
  assert.equal(s.cacheWriteTotal, 11701);
  // O write inicial é inevitável; o que importa é que os turnos seguintes leem.
  assert.equal(s.warmCalls, 3);
  assert.equal(s.coldCalls, 1);
  assert.equal(s.verdict, "healthy");
});

test("thrash: repaga o prefixo a cada turno em vez de ler", () => {
  const rows = [
    row("claude-opus-4-8", 0, 200000),
    row("claude-opus-4-8", 0, 205000),
    row("claude-opus-4-8", 0, 210000),
  ];

  const s = summarizeCacheHealth(rows);

  assert.equal(s.verdict, "thrash");
  assert.ok(
    s.writeReadRatio !== null && s.writeReadRatio > 1,
    "razão write/read acima de 1 é a assinatura do thrash"
  );
  assert.equal(s.warmCalls, 0);
});

test("expõe a CONCENTRAÇÃO do write, que a média esconde", () => {
  // 20 chamadas: 18 baratas + 2 caras. A média mente, a concentração não.
  const rows = [
    ...Array.from({ length: 18 }, () => row("claude-opus-4-8", 127000, 800)),
    row("claude-opus-4-8", 37509, 91878),
    row("claude-opus-4-8", 37509, 87949),
  ];

  const s = summarizeCacheHealth(rows);

  assert.equal(s.heavyWriteCalls, 2);
  assert.equal(s.heavyWriteCallShare, 0.1, "2 de 20 chamadas");
  assert.ok(
    s.heavyWriteTokenShare > 0.9,
    `essas 2 chamadas concentram >90% do write, não 10% (obtido: ${s.heavyWriteTokenShare})`
  );
  // A mediana continua barata — é exatamente por isso que o p50 sozinho engana.
  assert.equal(s.writeP50, 800);
  assert.ok(s.writeP90 > 50000, "o p90 é onde a dor aparece");
});

test("quebra por modelo — Opus e Sonnet na mesma janela têm saúde diferente", () => {
  const rows = [
    ...Array.from({ length: 8 }, () => row("claude-sonnet-5", 100000, 1000)),
    ...Array.from({ length: 6 }, () => row("claude-opus-4-8", 100000, 1000)),
    ...Array.from({ length: 2 }, () => row("claude-opus-4-8", 37509, 90000)),
  ];

  const s = summarizeCacheHealth(rows);
  const byModel = Object.fromEntries(s.byModel.map((m) => [m.model, m]));

  assert.equal(s.byModel.length, 2);
  const opusRatio = byModel["claude-opus-4-8"].writeReadRatio;
  const sonnetRatio = byModel["claude-sonnet-5"].writeReadRatio;
  assert.ok(
    opusRatio !== null && sonnetRatio !== null && opusRatio > sonnetRatio,
    "o modelo problemático tem de se destacar no relatório"
  );
  // Ordenado pelo pior primeiro: é o que o operador precisa ver de cara.
  assert.equal(s.byModel[0].model, "claude-opus-4-8");
});

test("chamadas sem cache nenhum são contadas à parte, não como thrash", () => {
  // Um modelo/rota que não cacheia não é um cache doente — é ausência de cache.
  const rows = [row("gpt-4o", 0, 0), row("gpt-4o", 0, 0), row("claude-sonnet-5", 9000, 20)];

  const s = summarizeCacheHealth(rows);

  assert.equal(s.uncachedCalls, 2);
  assert.equal(s.warmCalls, 1);
  assert.equal(s.verdict, "healthy", "ausência de cache não pode ser reportada como thrash");
});

test("janela vazia não divide por zero nem inventa veredicto", () => {
  const s = summarizeCacheHealth([]);

  assert.equal(s.totalCalls, 0);
  assert.equal(s.writeReadRatio, 0);
  assert.equal(s.heavyWriteTokenShare, 0);
  assert.equal(s.verdict, "no-data");
  assert.deepEqual(s.byModel, []);
});

test("tolera linhas com null vindas do banco (colunas são nullable)", () => {
  const rows = [row("claude-sonnet-5", null, 5000), row("claude-sonnet-5", 5000, null)];

  const s = summarizeCacheHealth(rows);

  assert.equal(s.cacheReadTotal, 5000);
  assert.equal(s.cacheWriteTotal, 5000);
  assert.equal(s.totalCalls, 2);
  assert.equal(s.unclassifiedCalls, 2);
  assert.equal(s.cacheReadUnreportedCalls, 1);
  assert.equal(s.cacheWriteUnreportedCalls, 1);
  assert.equal(s.warmCalls + s.coldCalls + s.rewriteCalls + s.uncachedCalls, 0);
  assert.equal(s.writeReadRatio, null, "no call reported both counters");
  assert.equal(s.verdict, "no-data");
});

test("a provider that never reports writes does not hide another model's cache thrash", () => {
  const s = summarizeCacheHealth([
    ...Array.from({ length: 10 }, () => row("claude-opus-4-8", 0, 9000)),
    ...Array.from({ length: 30 }, () => row("read-only", 5000, null)),
  ]);

  assert.equal(s.verdict, "thrash");
  assert.equal(s.unclassifiedCalls, 30);
  assert.equal(s.cacheReadTotal, 150_000);
  assert.equal(s.writeReadRatio, 90_000, "the reads without a write total stay out of the ratio");
});

test("the ratio uses only the calls that reported both counters", () => {
  const s = summarizeCacheHealth([row("m", 1000, 100), row("m", 9000, null), row("m", null, 700)]);

  assert.equal(s.writeReadRatio, 0.1);
  assert.equal(s.byModel[0].writeReadRatio, 0.1);
  assert.equal(s.cacheReadTotal, 10_000);
  assert.equal(s.cacheWriteTotal, 800);
  assert.equal(s.unclassifiedCalls, 2);
});

test("missing counters are unclassified while explicit zero remains uncached", () => {
  const missing = summarizeCacheHealth([row("m", null, null)]);
  const zero = summarizeCacheHealth([row("m", 0, 0)]);

  assert.equal(missing.uncachedCalls, 0);
  assert.equal(missing.unclassifiedCalls, 1);
  assert.equal(missing.cacheReadUnreportedCalls, 1);
  assert.equal(missing.cacheWriteUnreportedCalls, 1);
  assert.equal(missing.verdict, "no-data");
  assert.equal(zero.uncachedCalls, 1);
  assert.equal(zero.unclassifiedCalls, 0);
  assert.equal(zero.cacheReadUnreportedCalls, 0);
  assert.equal(zero.cacheWriteUnreportedCalls, 0);
  assert.equal(zero.verdict, "healthy");
});

test("one reported zero does not establish an uncached call", () => {
  const s = summarizeCacheHealth([row("m", null, 0), row("m", 0, null)]);

  assert.equal(s.uncachedCalls, 0);
  assert.equal(s.unclassifiedCalls, 2);
  assert.equal(s.verdict, "no-data");
});

test("mixed coverage preserves reported totals and per-model unknown counts", () => {
  const s = summarizeCacheHealth([
    row("complete", 800, 50),
    row("partial", null, 100),
    row("partial", 300, null),
    row("complete", 0, 0),
  ]);
  const models = Object.fromEntries(s.byModel.map((m) => [m.model, m]));

  assert.equal(s.cacheReadTotal, 1100);
  assert.equal(s.cacheWriteTotal, 150);
  assert.equal(s.warmCalls, 1);
  assert.equal(s.coldCalls, 0);
  assert.equal(s.uncachedCalls, 1);
  assert.equal(s.unclassifiedCalls, 2);
  assert.equal(s.verdict, "healthy");
  assert.equal(models.partial.unclassifiedCalls, 2);
  assert.equal(models.partial.cacheReadUnreportedCalls, 1);
  assert.equal(models.partial.cacheWriteUnreportedCalls, 1);
  assert.equal(models.complete.unclassifiedCalls, 0);
  assert.equal(models.complete.cacheReadUnreportedCalls, 0);
  assert.equal(models.complete.cacheWriteUnreportedCalls, 0);
});

test("sorts measured ratios first and breaks ties without depending on input order", () => {
  const rows = [
    row("z-partial-read", null, 100),
    row("a-partial-read", null, 100),
    row("partial-write", 10, null),
    row("z-measured", 10, 20),
    row("b-measured", 10, 20),
    row("a-measured", 20, 40),
    row("zero", 0, 0),
  ];
  const s = summarizeCacheHealth(rows);

  assert.equal(s.writeReadRatio, 2);
  assert.equal(s.cacheReadTotal, 50);
  assert.equal(s.cacheWriteTotal, 280);
  assert.equal(s.unclassifiedCalls, 3);
  assert.deepEqual(
    s.byModel.map(({ model, writeReadRatio }) => [model, writeReadRatio]),
    [
      ["a-measured", 2],
      ["b-measured", 2],
      ["z-measured", 2],
      ["zero", 0],
      ["a-partial-read", null],
      ["z-partial-read", null],
      ["partial-write", null],
    ]
  );
  assert.deepEqual(summarizeCacheHealth([...rows].reverse()).byModel, s.byModel);
});

test("invalid counters cannot become reported zero or affect classifications", () => {
  const s = summarizeCacheHealth([
    row("m", -1, 0),
    row("m", NaN, 0),
    row("m", Infinity, 0),
    row("m", 0, -1),
    row("m", 0, NaN),
    row("m", 0, Infinity),
  ]);

  assert.equal(s.unclassifiedCalls, 6);
  assert.equal(s.cacheReadUnreportedCalls, 3);
  assert.equal(s.cacheWriteUnreportedCalls, 3);
  assert.equal(s.uncachedCalls, 0);
  assert.equal(s.verdict, "no-data");
});

test("reported write tiers use the same total and coverage as the write summary", () => {
  const s = summarizeCacheHealth([
    { ...row("m", 200, null), cacheCreation5m: 60, cacheCreation1h: 40 },
  ]);

  assert.equal(s.cacheWriteTotal, 100);
  assert.equal(s.cacheWriteUnreportedCalls, 0);
  assert.equal(s.byModel[0].cacheWriteUnreportedCalls, 0);
  assert.equal(s.unclassifiedCalls, 0);
  assert.equal(s.warmCalls, 1);
});

test("unreported writes do not insert fabricated zeros into write percentiles", () => {
  const s = summarizeCacheHealth([row("m", 100, 25), row("m", 100, null), row("m", 100, null)]);

  assert.equal(s.writeP50, 25);
  assert.equal(s.writeP90, 25);
  assert.equal(s.cacheWriteUnreportedCalls, 2);
});

test("o limiar de 'heavy' acompanha a janela em vez de ser um número mágico fixo", () => {
  // Conversas pequenas (cache de ~2k) não podem ser julgadas pelo mesmo corte
  // absoluto de uma conversa de 130k, senão nada é 'heavy' e o relatório cala.
  const pequenas = [...Array.from({ length: 9 }, () => row("m", 2000, 20)), row("m", 500, 1800)];

  const s = summarizeCacheHealth(pequenas);

  assert.equal(s.heavyWriteCalls, 1, "a chamada cara relativa à janela tem de ser detectada");
});
