import { createHash } from "node:crypto";
import { z } from "zod";
import { checkedTransport } from "@omniroute/open-sse/handlers/chatCore/nativeMediaTransport.ts";
import { dispatchMedia } from "@omniroute/open-sse/handlers/chatCore/nativeMedia.ts";
import {
  checkMediaRoute,
  removalConfirmed,
  MediaError,
  type MediaFile,
  type MediaOperation,
  type NativeRoute,
} from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import { mp3Fixture, mp4Fixture } from "./fixtures";

const approvalSchema = z.strictObject({
  scope: z.string().min(1),
  fixture: z.enum(["mp3-v1", "mp4-v1", "mp3-mp4-v1", "mp4-mp3-v1"]),
  operation: z.enum(["inlineAudio", "audioFile", "videoUpload", "hostedVideo", "mixed"]),
});
export type DiagnosticApproval = z.infer<typeof approvalSchema>;
type Input = Pick<MediaFile, "mime" | "size">;

function unverified(): never {
  throw new MediaError("unverified", "No current diagnostic confirms this media operation.", 422);
}

// This fingerprint stays on the server. A change to the reviewed protocol,
// authorization, model, workspace or connector invalidates earlier results.
export function diagnosticScope(owner: string, route: NativeRoute) {
  const t = route.target;
  return createHash("sha256")
    .update(
      JSON.stringify([
        "codex-media-v1",
        owner,
        t.provider,
        t.route,
        t.transport,
        t.model,
        t.connectionId,
        t.workspace,
        t.revision,
        route.diagnostic?.revision,
        route.limits,
      ])
    )
    .digest("base64url");
}
function operationKey(
  scope: string,
  op: MediaOperation,
  route: NativeRoute,
  files: readonly Input[]
) {
  if (op !== "mixed") return scope + ":" + op;
  const audio = route.operations.audioFile === "verified" ? "file" : "inline";
  return scope + ":mixed:" + audio + ":" + files.map((f) => f.mime).join(",");
}

function synthetic(approval: DiagnosticApproval) {
  const { operation, fixture } = approval;
  if (operation === "mixed") {
    if (fixture === "mp3-mp4-v1") return [mp3Fixture(), mp4Fixture()];
    if (fixture === "mp4-mp3-v1") return [mp4Fixture(), mp3Fixture()];
  } else if (operation === "inlineAudio" || operation === "audioFile") {
    if (fixture === "mp3-v1") return [mp3Fixture()];
  } else if (fixture === "mp4-v1") return [mp4Fixture()];
  return unverified();
}

/** Only the provider adapter can supply a documented diagnostic. There is no
 * endpoint for writing proofs, supplying files, or selecting a diagnostic URL. */
export class MediaEvidence {
  private readonly results = new Map<string, number>();
  private readonly running = new Set<string>();

  resolve(owner: string, route: NativeRoute, files: readonly Input[]): NativeRoute {
    if (!route.diagnostic) return route;
    const scope = diagnosticScope(owner, route);
    const bound = { ...route, operations: { ...route.operations } };
    const now = Date.now();
    const operations: MediaOperation[] = [
      "audioFile",
      "inlineAudio",
      "videoUpload",
      "hostedVideo",
      "mixed",
    ];
    for (const operation of operations) {
      if (bound.operations[operation] === "unsupported") continue;
      const expiry = this.results.get(operationKey(scope, operation, bound, files));
      const verified =
        expiry !== undefined && expiry > now && route.diagnostic.documented.includes(operation);
      bound.operations[operation] = verified ? "verified" : "unverified";
      if (verified) bound.evidenceExpiresAt = Math.min(expiry, bound.evidenceExpiresAt ?? Infinity);
    }
    return bound;
  }

  async diagnose(
    owner: string,
    signal: AbortSignal,
    input: DiagnosticApproval,
    resolve: () => Promise<NativeRoute>
  ) {
    const parsed = approvalSchema.safeParse(input);
    if (!parsed.success || !owner) unverified();
    const approved = parsed.data;
    const { operation, scope } = approved;
    const deadline = AbortSignal.any([signal, AbortSignal.timeout(30_000)]);
    deadline.throwIfAborted();
    const raw = await resolve();
    if (
      !raw.diagnostic?.revision ||
      !raw.diagnostic.documented.includes(operation) ||
      !raw.connector ||
      diagnosticScope(owner, raw) !== scope ||
      this.running.has(scope)
    )
      unverified();
    const samples = synthetic(approved);
    const files: MediaFile[] = samples.map((bytes) => ({
      mime: bytes[0] === 73 ? "audio/mpeg" : "video/mp4",
      size: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    }));
    const route = this.resolve(owner, raw, files);
    if (route.operations[operation] === "unsupported")
      throw new MediaError("unsupported", "The selected diagnostic is unsupported.", 422);
    const key = operationKey(scope, operation, route, files);
    this.running.add(scope);
    this.results.delete(key);
    try {
      const verify = async () => {
        deadline.throwIfAborted();
        const current = await resolve();
        if (
          diagnosticScope(owner, current) !== scope ||
          !current.diagnostic?.documented.includes(operation) ||
          current.operations[operation] === "unsupported"
        )
          unverified();
        deadline.throwIfAborted();
      };
      await verify();
      if (operation === "videoUpload")
        await verifyUpload(route, owner, files[0], samples[0], deadline, verify);
      else await verifyResponse(route, owner, operation, files, samples, deadline, verify);
      await verify();
      const now = Date.now();
      for (const [entry, expires] of this.results) if (expires <= now) this.results.delete(entry);
      if (this.results.size >= 1024) unverified();
      const expiresAt = now + 30 * 60_000;
      this.results.set(key, expiresAt);
      return { operation, expiresAt };
    } finally {
      this.running.delete(scope);
    }
  }
}

async function verifyUpload(
  route: NativeRoute,
  owner: string,
  file: MediaFile,
  sample: Buffer,
  signal: AbortSignal,
  verify: () => Promise<void>
) {
  const { connector } = route;
  if (
    !connector ||
    route.target.provider !== "codex" ||
    route.target.route !== "responses" ||
    route.target.transport !== "http"
  )
    unverified();
  await connector.authorize?.(owner, signal);
  await verify();
  let consumed = false;
  async function* bytes() {
    yield sample;
    consumed = true;
  }
  const uploaded = await connector.upload(file, bytes(), signal);
  if (!uploaded.id || uploaded.connectionId !== route.target.connectionId) unverified();
  try {
    if (!consumed || uploaded.bytes !== sample.length || uploaded.mime !== file.mime) unverified();
  } finally {
    if (connector.remove) {
      const outcome = await connector.remove(uploaded.id, AbortSignal.timeout(5_000));
      if (!removalConfirmed(outcome)) unverified();
    }
  }
}

async function verifyResponse(
  route: NativeRoute,
  owner: string,
  operation: MediaOperation,
  files: MediaFile[],
  samples: Buffer[],
  signal: AbortSignal,
  verify: () => Promise<void>
) {
  // This private copy applies only to these generated bytes. Mixed and hosted
  // diagnostics still require positive evidence for every prerequisite.
  const operations = { ...route.operations, [operation]: "verified" as const };
  if (operation === "inlineAudio") operations.audioFile = "unverified";
  const syntheticRoute = { ...route, operations };
  checkMediaRoute(syntheticRoute, files);
  const question = "Describe the supplied synthetic fixture.";
  const cleanup: Array<() => Promise<void>> = [];
  const observed = checkedTransport(syntheticRoute, files, verify, operation);
  const outcome = observed.delivery?.outcome;
  try {
    await dispatchMedia({
      owner,
      route: observed,
      files,
      signal,
      index: 0,
      question,
      parts: [],
      toolIds: [],
      body: {
        model: route.target.model,
        stream: false,
        messages: [{ role: "user", content: question }],
      },
      bytes: async function* (i) {
        yield samples[i];
      },
      own: async (remove) => {
        cleanup.push(remove);
      },
      beginSend: () => signal.throwIfAborted(),
      finish: async () => {
        signal.throwIfAborted();
      },
    });
    if (
      !observed.delivery?.confirmed ||
      outcome?.request !== "accepted" ||
      outcome.response !== "completed" ||
      (files.some((f) => f.mime === "video/mp4") && outcome.hostedRead !== "completed")
    )
      unverified();
  } finally {
    await Promise.all(cleanup.map((remove) => remove()));
  }
}
