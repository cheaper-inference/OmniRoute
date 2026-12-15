import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import {
  checkMediaRoute,
  MediaError,
  type MediaFile,
  type NativeRoute,
} from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";

export const decisionSchema = z.strictObject({
  version: z.literal(1),
  token: z.string().regex(/^[A-Za-z0-9_-]{43}$/),
  validUntil: z.number().int().positive(),
});
export type Decision = z.infer<typeof decisionSchema>;
export type CheckInput = {
  model: string;
  sessionId: string;
  promptId: string;
  question: string;
  files: Pick<MediaFile, "mime" | "size">[];
};
type Verdict = ReturnType<typeof checkMediaRoute>;
type Admission = {
  owner: string;
  request: Request;
  input: CheckInput;
  route: NativeRoute;
  verdict: Verdict;
};

// A short-lived MAC binds the metadata-only preflight to prepare. It cannot
// replace authentication and never contains filenames or file hashes.
export class MediaAdmission {
  private readonly secret = randomBytes(32);
  private sign({ owner, request, input, route, verdict }: Admission, validUntil: number) {
    const { model, sessionId, promptId, question, files } = input;
    const data = JSON.stringify([
      1,
      owner,
      request.headers.get("x-omniroute-connection"),
      model,
      sessionId,
      promptId,
      question,
      files.map((file) => [file.mime, file.size]),
      route.target,
      verdict,
      validUntil,
    ]);
    return createHmac("sha256", this.secret).update(data).digest("base64url");
  }

  check(owner: string, request: Request, input: CheckInput, route: NativeRoute) {
    request.signal.throwIfAborted();
    const verdict = checkMediaRoute(route, input.files);
    const validUntil = Math.min(Date.now() + 120_000, route.evidenceExpiresAt ?? Infinity);
    const token = this.sign({ owner, request, input, route, verdict }, validUntil);
    const decision: Decision = { version: 1, token, validUntil };
    return { ...verdict, decision };
  }

  verify(admission: Admission, decision: Decision) {
    const checked = decisionSchema.safeParse(decision);
    if (
      !checked.success ||
      checked.data.validUntil <= Date.now() ||
      !timingSafeEqual(
        Buffer.from(checked.data.token),
        Buffer.from(this.sign(admission, checked.data.validUntil))
      )
    )
      throw new MediaError(
        "unverified",
        "Media authorization changed. Select the files again.",
        422
      );
  }
}
