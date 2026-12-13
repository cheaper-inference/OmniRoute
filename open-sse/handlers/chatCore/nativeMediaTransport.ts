import {
  checkMediaRoute,
  integrity,
  type MediaFile,
  type NativeRoute,
  type MediaOperation,
} from "./nativeMediaContract.ts";
import { initialOutcome } from "./nativeMediaOutcome.ts";

// Bind one observer to one request. Revalidate the same selection after any
// credential refresh or wait and before each upload and inference call.
export function checkedTransport(
  route: NativeRoute,
  files: Pick<MediaFile, "mime" | "size">[],
  verify: () => Promise<void>,
  diagnosticOperation?: MediaOperation
): NativeRoute {
  const { connector } = route;
  if (!connector) integrity();
  checkMediaRoute(route, files);
  const outcome = initialOutcome(files.some((file) => file.mime === "video/mp4"));
  const before = async (signal: AbortSignal) => {
    signal.throwIfAborted();
    await verify();
    signal.throwIfAborted();
    checkMediaRoute(route, files);
  };
  return {
    ...route,
    delivery: { outcome, diagnosticOperation },
    connector: {
      ...connector,
      async upload(file, bytes, signal) {
        await before(signal);
        const uploaded = await connector.upload(file, bytes, signal);
        if (
          uploaded.id &&
          uploaded.connectionId === route.target.connectionId &&
          uploaded.mime === file.mime
        )
          outcome.uploaded++;
        return uploaded;
      },
      async send(serialized, signal) {
        await before(signal);
        const result = await connector.send(serialized, signal);
        if (!result.ok) outcome.request = "rejected";
        return result;
      },
    },
  };
}
