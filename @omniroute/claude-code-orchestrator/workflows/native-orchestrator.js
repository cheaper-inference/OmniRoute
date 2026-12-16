export const meta = {
  name: "native-orchestrator",
  description:
    "Plan, implement in up to three isolated worktrees, and independently review the evidence.",
};

const input = typeof args === "string" ? args : args?.task;
if (typeof input !== "string" || !input.trim() || input.length > 8_000) {
  return { status: "invalid-input", message: "Pass a task of 1–8,000 characters." };
}

const strings = { type: "array", items: { type: "string" } };
const plan = await agent(
  `Plan the following user task. Return at most three independently editable scopes with exact, repository-relative file paths. Put coupled work in one scope. Do not edit files.\n\n${input}`,
  {
    agentType: "omni-planner",
    label: "Plan",
    schema: {
      type: "object",
      properties: {
        scopes: {
          type: "array",
          maxItems: 3,
          items: {
            type: "object",
            properties: { task: { type: "string" }, files: { ...strings, minItems: 1 } },
            required: ["task", "files"],
            additionalProperties: false,
          },
        },
      },
      required: ["scopes"],
      additionalProperties: false,
    },
  }
);
if (!plan) return { status: "interrupted", stage: "plan" };

function pathKey(file) {
  if (typeof file !== "string" || file.length > 250 || /[\u0000-\u001f\\:*?\[\]<>|]/.test(file))
    return "";
  const parts = file.split("/");
  if (parts.some((part) => !part || part === "." || part === ".." || part.toLowerCase() === ".git"))
    return "";
  return file.normalize("NFC").toLowerCase();
}

const scopes = plan.scopes;
if (!Array.isArray(scopes) || scopes.length === 0 || scopes.length > 3) {
  return { status: "invalid-plan", message: "The planner must provide one to three scopes." };
}
const occupied = new Set();
for (const scope of scopes) {
  if (
    typeof scope.task !== "string" ||
    !scope.task.trim() ||
    !Array.isArray(scope.files) ||
    scope.files.length === 0 ||
    scope.files.length > 30
  ) {
    return {
      status: "invalid-plan",
      message: "Each scope needs a concrete task and up to 30 exact files.",
    };
  }
  for (const file of scope.files) {
    const key = pathKey(file);
    if (
      !key ||
      [...occupied].some(
        (other) => other === key || other.startsWith(`${key}/`) || key.startsWith(`${other}/`)
      )
    ) {
      return { status: "invalid-plan", message: "The planned paths were invalid or overlapping." };
    }
    occupied.add(key);
  }
}

const evidenceSchema = {
  type: "object",
  properties: {
    worktree: { type: "string" },
    changedFiles: strings,
    checks: strings,
    blockers: strings,
  },
  required: ["worktree", "changedFiles", "checks", "blockers"],
  additionalProperties: false,
};
const reviewSchema = {
  type: "object",
  properties: {
    verdict: { type: "string", enum: ["pass", "changes-requested", "incomplete"] },
    findings: strings,
  },
  required: ["verdict", "findings"],
  additionalProperties: false,
};

function implement(scope, index, correction) {
  return agent(
    `Work only in your allocated worktree and only in these exact files: ${JSON.stringify(scope.files)}. Never edit another worker's worktree, merge, or push. Use the repository checks. Return your actual worktree path, changed files, executed checks with outcomes, and blockers.\n\nTask: ${scope.task}${correction ? `\n\nThis single correction starts in a fresh worktree. Read the prior evidence and worktree without editing either. Carry over the relevant change into your own worktree and address the findings: ${JSON.stringify(correction)}` : ""}`,
    {
      agentType: "omni-executor",
      label: `${correction ? "Correct" : "Implement"} ${index + 1}`,
      isolation: "worktree",
      schema: evidenceSchema,
    }
  );
}

function inspect(evidence, iteration) {
  return agent(
    `Independently review these worktree changes against the task and exact scope. Read changed files in the provided worktrees and verify their validation evidence. Report requested changes or incomplete evidence. Do not modify files.\n\nTask: ${input}\nScopes: ${JSON.stringify(scopes)}\nEvidence: ${JSON.stringify(evidence)}`,
    {
      agentType: "omni-reviewer",
      label: iteration ? "Review correction" : "Independent review",
      schema: reviewSchema,
    }
  );
}

function evidenceMatches(evidence) {
  return (
    evidence.every((item, index) => {
      if (
        !item ||
        typeof item.worktree !== "string" ||
        !item.worktree.trim() ||
        !Array.isArray(item.changedFiles) ||
        !Array.isArray(item.checks) ||
        !Array.isArray(item.blockers)
      )
        return false;
      const permitted = new Set(scopes[index].files.map(pathKey));
      return item.changedFiles.every((file) => permitted.has(pathKey(file)));
    }) &&
    new Set(evidence.map((item) => item.worktree.replace(/[\\/]+$/, "").toLowerCase())).size ===
      evidence.length
  );
}

function summarize(evidence) {
  return evidence.map(({ worktree, changedFiles, checks, blockers }, index) => ({
    scope: scopes[index].task,
    worktree,
    changedFiles,
    checks,
    blockers,
  }));
}

function reviewed(evidence, review) {
  return review?.verdict === "pass" && evidence.every((worker) => worker.blockers.length === 0);
}

const evidence = await parallel(scopes.map((scope, index) => () => implement(scope, index)));
if (!evidenceMatches(evidence)) return { status: "incomplete", stage: "implementation", evidence };
const review = await inspect(evidence, 0);
if (review?.verdict !== "changes-requested") {
  return {
    status: reviewed(evidence, review) ? "reviewed" : "incomplete",
    scopes: summarize(evidence),
    review,
  };
}

const corrected = await parallel(
  scopes.map(
    (scope, index) => () =>
      implement(scope, index, { prior: evidence[index], findings: review.findings })
  )
);
if (!evidenceMatches(corrected))
  return { status: "incomplete", stage: "correction", evidence, review, corrected };
const finalReview = await inspect(corrected, 1);
return {
  status: reviewed(corrected, finalReview) ? "reviewed" : "incomplete",
  scopes: summarize(corrected),
  initialReview: review,
  review: finalReview,
};
