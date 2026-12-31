import assert from "node:assert/strict";
import test from "node:test";
import { strToU8, zipSync } from "fflate";
import {
  inspectLocalFile,
  parseCsv,
  renderStaticText,
  saveMarkdown,
  downloadApprovedCopy,
  safeCopyName,
  type ApprovedCopy,
} from "../../src/lib/playground/localPreview.ts";

test("nested ZIP members open only on request, with bounded expansion, depth, names and file count", async () => {
  const files = zipSync({ "folder/جدول.csv": strToU8("a,b\n1,2"), "readme.md": strToU8("hello") });
  const nested = zipSync({ "docs/nested.zip": files });
  const outer = await inspectLocalFile("outer.zip", nested);
  assert.equal(outer.kind, "zip");
  if (outer.kind !== "zip") return;
  assert.deepEqual(
    outer.entries.map((entry) => entry.name),
    ["docs/nested.zip"]
  );
  const inner = await outer.open("docs/nested.zip");
  assert.equal(inner.kind, "zip");
  if (inner.kind !== "zip") return;
  assert.equal((await inner.open("folder/جدول.csv")).kind, "csv");
  await assert.rejects(outer.open("../readme.md"));
  await assert.rejects(inspectLocalFile("large.zip", new Uint8Array(8 * 1024 * 1024 + 1)));
  await assert.rejects(inspectLocalFile("nested.zip", nested, 3));
  await assert.rejects(inspectLocalFile("unsafe.zip", zipSync({ "../x.md": strToU8("a") })));
  await assert.rejects(
    inspectLocalFile("large.zip", zipSync({ "large.txt": new Uint8Array(2_500_000) }))
  );
  await assert.rejects(
    inspectLocalFile(
      "crowded.zip",
      zipSync(
        Object.fromEntries(Array.from({ length: 257 }, (_, i) => [i + ".txt", strToU8("hi")]))
      )
    )
  );
});

test("Persian CSV preserves a BOM, CRLF, quoted delimiters, double quotes, embedded newlines and literal formulas", async () => {
  const text = 'نام;گفتار;عدد\r\nسام;"سلام;\r\n""جهان""";=1+1\r\n';
  const file = await inspectLocalFile("داده.csv", strToU8("\ufeff" + text));
  assert.equal(file.kind, "csv");
  if (file.kind !== "csv") return;
  assert.equal(file.source, text);
  assert.equal(file.encoding, "utf-8");
  assert.equal(file.delimiter, ";");
  assert.deepEqual(file.rows[1], ["سام", 'سلام;\r\n"جهان"', "=1+1"]);
  assert.deepEqual(parseCsv("a,b,\n1,2,3").rows, [
    ["a", "b", ""],
    ["1", "2", "3"],
  ]);
  assert.throws(() => parseCsv('"unfinished'));
  await assert.rejects(inspectLocalFile("bad.csv", Uint8Array.from([255, 0, 255])));
});

test("static HTML contains selectable text only and skips scripts, external assets and inline frames", async () => {
  const html =
    '<h1>Title</h1><p>Body &amp; text</p><script>alert(1)</script><img src="https://example.org"><iframe>untrusted</iframe>';
  const text = await renderStaticText(html);
  assert.match(text, /Title/);
  assert.match(text, /Body & text/);
  assert.doesNotMatch(text, /alert|example|untrusted/);
  await assert.rejects(inspectLocalFile("bad.pdf", strToU8("not a PDF")));
});

test("failed saves preserve previously selected Markdown, including byte order and line endings", async () => {
  const file = await inspectLocalFile("نمونه.md", strToU8("\ufeff# Old\r\n"));
  if (file.kind !== "markdown") assert.fail("not Markdown");
  await assert.rejects(
    saveMarkdown(file, "# New\n", async () => {
      throw new Error("cancelled");
    })
  );
  assert.equal(file.source, "# Old\r\n");
  let content = "";
  await saveMarkdown(file, "# New\n", async (name, blob) => {
    assert.equal(name, "نمونه.md");
    content = new TextDecoder("utf-8", { ignoreBOM: true }).decode(await blob.arrayBuffer());
  });
  assert.equal(content, "\ufeff# New\r\n");
});

test("a disconnected transfer cannot manufacture a copy or rewrite a Windows extension", async () => {
  const remote: ApprovedCopy = {
    name: "مشروع\\report:one.CSV",
    type: "text/csv",
    read: async () => {
      throw new Error("offline");
    },
  };
  let copied = false;
  await assert.rejects(
    downloadApprovedCopy(remote, () => {
      copied = true;
    })
  );
  assert.equal(copied, false);
  assert.equal(safeCopyName(remote.name), "report_one.CSV");
  await downloadApprovedCopy({ ...remote, read: async () => new Blob(["a,b"]) }, (name, bytes) => {
    assert.equal(name, "report_one.CSV");
    assert.equal(bytes.type, "text/csv");
    copied = true;
  });
  assert.equal(copied, true);
});

test("the PDF reader extracts real selectable text from an in-memory document", async () => {
  const stream = "BT /F1 12 Tf 16 40 Td (Blue sky) Tj ET";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 100] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
    "<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets: string[] = [];
  objects.forEach((object, index) => {
    offsets.push(String(pdf.length).padStart(10, "0") + " 00000 n \n");
    pdf += index + 1 + " 0 obj\n" + object + "\nendobj\n";
  });
  const start = pdf.length;
  pdf +=
    "xref\n0 6\n0000000000 65535 f \n" +
    offsets.join("") +
    "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" +
    start +
    "\n%%EOF\n";
  const result = await inspectLocalFile("sample.pdf", strToU8(pdf));
  if (result.kind !== "pdf") assert.fail("expected PDF");
  assert.match(result.source, /Blue sky/);
});

test("a corrupt unopened member does not block its sibling and fails integrity verification when selected", async () => {
  const bytes = zipSync({ "bad.md": strToU8("bad"), "ok.md": strToU8("good") }, { level: 0 });
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const offset = 30 + view.getUint16(26, true) + view.getUint16(28, true);
  bytes[offset] ^= 1;
  const result = await inspectLocalFile("selected.zip", bytes);
  if (result.kind !== "zip") assert.fail("expected archive");
  assert.equal((await result.open("ok.md")).kind, "markdown");
  await assert.rejects(result.open("bad.md"));
});

test("repeated saves preserve the selected Markdown file's original line endings", async () => {
  const file = await inspectLocalFile("notes.md", strToU8("# Old\r\n"));
  if (file.kind !== "markdown") assert.fail("expected Markdown");
  const copies: string[] = [];
  const write = async (_name: string, blob: Blob) => {
    copies.push(await blob.text());
  };
  const saved = await saveMarkdown(file, "First\n", write);
  assert.equal(saved.source, "First\r\n");
  await saveMarkdown(saved, "Second\nThird\n", write);
  assert.deepEqual(copies, ["First\r\n", "Second\r\nThird\r\n"]);
});

test("a PDF deadline rejects even when both loading and cleanup stay pending", async (t) => {
  const { extractPdf } = await import("../../src/lib/playground/previewPdf.ts");
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const never = new Promise<never>(() => {});
  let destroyed = 0;
  const result = extractPdf({
    promise: never,
    destroy: () => {
      destroyed++;
      return never;
    },
  });
  t.mock.timers.tick(10000);
  await assert.rejects(result, /timed out/);
  assert.equal(destroyed, 1);
});

const markdownFormats = {
  utf8: (source: string) => Buffer.from(source),
  utf8Bom: (source: string) => Buffer.from("\ufeff" + source),
  utf16le: (source: string) => Buffer.from("\ufeff" + source, "utf16le"),
  utf16be: (source: string) => Buffer.from("\ufeff" + source, "utf16le").swap16(),
};

for (const [format, encode] of Object.entries(markdownFormats)) {
  test("Markdown retains untouched separators and Unicode after reopening " + format, async () => {
    const file = await inspectLocalFile("نامه.markdown", encode("# First\r\nKeep\nLast"));
    if (file.kind !== "markdown") assert.fail("expected Markdown");
    const expected = "# First\r\nKeep\nسلام 日本語 🎵";
    const saved = await saveMarkdown(file, "# First\nKeep\nسلام 日本語 🎵", async (name, blob) => {
      assert.equal(name, file.name);
      assert.deepEqual(Buffer.from(await blob.arrayBuffer()), encode(expected));
    });
    assert.deepEqual(saved, await inspectLocalFile(file.name, encode(expected)));
    assert.equal(file.source, "# First\r\nKeep\nLast");
  });
}

test("inserting and deleting Markdown lines preserves mixed endings on either side", async () => {
  const file = await inspectLocalFile("notes.md", strToU8("A\r\nB\nC\rD\r\nE"));
  if (file.kind !== "markdown") assert.fail("expected Markdown");
  const inserted = await saveMarkdown(file, "A\nnew\nB\nC\nD\nE", async (_name, blob) => {
    assert.equal(await blob.text(), "A\r\nnew\r\nB\nC\rD\r\nE");
  });
  await saveMarkdown(inserted, "A\nB\nC\nD\nE", async (_name, blob) => {
    assert.equal(await blob.text(), file.source);
  });
});

test("Markdown at the serialized character limit reopens with the same baseline", async () => {
  for (const encode of Object.values(markdownFormats)) {
    const file = await inspectLocalFile("notes.md", encode("# Title\r\n"));
    if (file.kind !== "markdown") assert.fail("expected Markdown");
    const draft = "a\n".repeat(87381) + "z";
    const saved = await saveMarkdown(file, draft, async (name, blob) => {
      const contents = new Uint8Array(await blob.arrayBuffer());
      const reopened = await inspectLocalFile(name, contents);
      if (reopened.kind !== "markdown") assert.fail("expected Markdown");
      assert.equal(reopened.source.length, 262144);
      assert.equal(reopened.source, "a\r\n".repeat(87381) + "z");
      assert.equal(reopened.encoding, file.encoding);
      assert.equal(reopened.bom, file.bom);
    });
    assert.equal(saved.source.length, 262144);
    await assert.rejects(
      saveMarkdown(saved, draft + "z", () => assert.fail("unexpected write")),
      /too long/
    );
  }
});

test("oversized or lossy Markdown never reaches the writer", async () => {
  const file = await inspectLocalFile("notes.md", strToU8("# Title\r\n"));
  if (file.kind !== "markdown") assert.fail("expected Markdown");
  let writes = 0;
  for (const draft of ["a\n".repeat(100000), "bad\0data", "\ud800", "\ufeffunexpected BOM"]) {
    await assert.rejects(
      saveMarkdown(file, draft, () => {
        writes++;
      })
    );
  }
  assert.equal(writes, 0);
  assert.equal(file.source, "# Title\r\n");
});

test("a new copy of an existing line cannot steal the untouched line's separator", async () => {
  const file = await inspectLocalFile("notes.md", strToU8("A\r\nB\nC\rD\r\nE"));
  if (file.kind !== "markdown") assert.fail("expected Markdown");
  await saveMarkdown(file, "A\nC\nC\nD\nE", async (_name, blob) => {
    assert.equal(await blob.text(), "A\r\nC\nC\rD\r\nE");
  });
  await saveMarkdown(file, "A\nC\nB\nC\nD\nE", async (_name, blob) => {
    assert.equal(await blob.text(), "A\r\nC\r\nB\nC\rD\r\nE");
  });
});
