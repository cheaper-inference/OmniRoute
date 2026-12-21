import type { EvalCase } from "./types.ts";

/**
 * Curated seed corpus (D-D5). Small, diverse content kinds; pinned for reproducible runs.
 * Anonymized captured cases append to this array with `captured: true` (loader vets PII).
 * Keep every `context` synthetic / public so the corpus carries no real user data.
 */
export const SEED_CORPUS: EvalCase[] = [
  {
    id: "prose-1",
    kind: "prose",
    context:
      "The deployment pipeline has three stages. First, the build stage compiles the " +
      "TypeScript sources and bundles them. Second, the test stage runs the unit suite " +
      "and the integration suite in parallel. Third, the deploy stage pushes the artifact " +
      "to the staging environment and waits for a manual approval before promoting to prod.",
    question: "How many stages does the deployment pipeline have, and what is the last stage?",
    gold: "Three stages; the last is the deploy stage (push to staging, manual approval before prod).",
  },
  {
    id: "code-1",
    kind: "code",
    context:
      "export function clamp(n: number, lo: number, hi: number): number {\n" +
      "  if (n < lo) return lo;\n  if (n > hi) return hi;\n  return n;\n}",
    question: "What does clamp(5, 0, 3) return?",
    gold: "3",
  },
  {
    id: "tool-output-json-1",
    kind: "tool-output-json",
    context:
      '{"status":"ok","results":[{"id":1,"name":"alpha","score":0.91},' +
      '{"id":2,"name":"beta","score":0.42},{"id":3,"name":"gamma","score":0.77}]}',
    question: "Which result has the highest score?",
    gold: "alpha (score 0.91)",
  },
  {
    id: "logs-1",
    kind: "logs",
    context:
      "2026-06-22T10:00:01Z INFO  worker started pid=4821\n" +
      "2026-06-22T10:00:02Z WARN  retrying upstream attempt=1\n" +
      "2026-06-22T10:00:03Z ERROR upstream timeout after=30000ms\n" +
      "2026-06-22T10:00:04Z INFO  fell back to secondary provider",
    question: "What error occurred and what happened after it?",
    gold: "An upstream timeout after 30000ms; the worker then fell back to the secondary provider.",
  },
  {
    id: "multi-turn-1",
    kind: "multi-turn",
    context:
      "User: I need to rename the column user_name to username in the users table.\n" +
      "Assistant: You can run ALTER TABLE users RENAME COLUMN user_name TO username.\n" +
      "User: Will that drop the data in the column?\n" +
      "Assistant: No — RENAME COLUMN only changes the column name; the data is preserved.",
    question: "Does renaming the column drop its data?",
    gold: "No; RENAME COLUMN preserves the data.",
  },
  {
    id: "tool-output-prose-doc-1",
    kind: "tool-output-prose",
    asToolResult: true,
    context: [
      "# Alder Relay compression profiles",
      "",
      "## Receipt mode",
      "Receipt mode retains the acknowledgement that a receiving worker returns after a " +
        "handoff. It discards repeated status prose from the same handoff so the next worker " +
        "can see which deliveries completed without reading the entire transfer transcript.",
      "Set `receiptFallback: keep-original` to retain the original tool output when the " +
        "acknowledgement is missing. The fallback applies before the relay estimates how much " +
        "space the transcript will occupy in the next request.",
      "The receipt scan checks up to 24 acknowledgements and waits at most 800 milliseconds.",
      "",
      "## Previewing a profile",
      "The preview panel lists the selected profile beside a small text sample. The panel keeps " +
        "the same sample when you change the preview theme, making it easier to compare the " +
        "layout in a bright workspace with the layout on a wall-mounted display.",
      "The sample chooser starts on the most recently opened collection. Operators who share a " +
        "workstation can pin a collection in the sidebar so it appears in the same position " +
        "after the browser reloads. Each collection can have a short display name.",
      "Preview exports include a heading for each collection and an empty row between examples. " +
        "The export uses the collection name as its initial filename. A saved export can be " +
        "opened in an ordinary editor for discussion during a team review.",
      "",
      "## Workspace layout",
      "The navigation area puts collections above the activity feed. A compact layout combines " +
        "the feed and the collection switcher into a drawer. The drawer remembers its last width " +
        "and returns to the selected collection when reopened.",
      "Activity cards can show the person who created a collection and the last time an example " +
        "was edited. Teams that share a screen often hide the author field so the sample and " +
        "the collection title fit side by side on narrow displays.",
      "",
      "## Reviewing examples",
      "Each example can carry a short label and a paragraph of review notes. The notes appear " +
        "below the sample in the reader and in the comments panel when a reviewer opens the " +
        "example from the activity feed. Saving a note leaves the sample text intact.",
      "The collection owner can sort examples by label or keep them in the order they were " +
        "added. Sorting affects the reader and the gallery. The example remains open while its " +
        "position in the gallery is updated.",
      "Archived examples can be restored from the collection history. A restored example " +
        "inherits the visibility of its collection and returns with its review notes. The " +
        "archive view groups entries by the collection they belonged to when archived.",
      "An exported gallery includes the collection labels and the visible order of examples. " +
        "The workspace theme determines its font and background, so reviewers can use the " +
        "same exported layout in the reader and in the browser print dialog.",
    ].join("\n"),
    question: "Which receipt fallback keeps the tool output when the acknowledgement is missing?",
    gold: "Set `receiptFallback: keep-original`.",
  },
  {
    id: "tool-output-prose-release-notes-1",
    kind: "tool-output-prose",
    asToolResult: true,
    context: [
      "# Cedar Dispatch release notes",
      "",
      "## Recovery after a restart",
      "The retry queue now resumes from the last confirmed receipt after a restart.",
      "Previously the worker recreated the queue from the start of the active batch after it " +
        "reconnected. This could repeat a handoff while a receiving worker was still processing " +
        "the original. The recovered queue now starts with the first unconfirmed handoff.",
      "",
      "## Workspace changes",
      "The workspace switcher now shows each team's preferred display name. Long names can " +
        "wrap to a second row in the menu. The current workspace still appears at the top of " +
        "the list, where it can be selected using the keyboard.",
      "The activity feed groups changes from the same editor into a single card. The card can " +
        "be expanded to reveal individual edits. When a card includes an archived item, the " +
        "item label and the editor's note remain visible in the expanded view.",
      "The project browser keeps its scroll position when an operator opens an example and " +
        "returns to the list. It also remembers the active collection tab when the browser " +
        "reloads, so a reviewer can continue reading from the same collection.",
      "",
      "## Export and display",
      "Plain text exports now include the workspace display name above the item labels. A " +
        "workspace owner can omit the display name by clearing the corresponding check box " +
        "in the export dialog. The preview updates as soon as the box changes.",
      "The empty-state illustration has a darker outline in the high-contrast theme. " +
        "The surrounding text can be selected and copied in every supported browser.",
    ].join("\n"),
    question: "Where does the retry queue resume after a restart?",
    gold: "It resumes from the last confirmed receipt.",
  },
  {
    id: "tool-output-logs-migrations-1",
    kind: "logs",
    asToolResult: true,
    context: [
      ...Array.from({ length: 8 }, () => [
        "[DB] Added call_logs.channel column",
        "[DB] Added call_logs.envelope column",
        "[DB] Added call_logs.checksum column",
        "[DB] Added call_logs.receipt column",
        "[DB] Added call_logs.worker column",
      ]).flat(),
      "Error: archive database is read-only",
      "    at migration.ts:42",
      "Error: receipt index creation aborted",
    ].join("\n"),
    question: "Why did receipt index creation abort?",
    gold: "The archive database is read-only.",
  },
];
