import {
  isCanonicalEmbeddingItem,
  isJinaMergedContentGroup,
  isJinaNativeDoc,
  isJinaNativeEmbeddingItem,
  isPlainObject,
} from "./jinaNativeEmbeddingInput";
import {
  isGeminiNativeContent,
  isGeminiNativeEmbedRequest,
  isGeminiNativePart,
} from "./geminiNativeEmbeddingInput";

type NativeRecord = Record<string, unknown>;

// Keep the per-chunk guard lazy: earlier media may still be resolving.
function* groupDocuments(chunks: unknown[]): Iterable<NativeRecord> {
  for (const chunk of chunks) {
    if (isPlainObject(chunk)) yield chunk;
  }
}

export function classifyNativeEmbeddingInput(item: unknown, target: "jina" | "gemini") {
  if (typeof item === "string") return { kind: "text", text: item } as const;

  if (target === "jina") {
    if (isJinaNativeEmbeddingItem(item)) return { kind: "jina-native" } as const;
  } else {
    const native = classifyGeminiInput(item);
    if (native) return native;
  }
  return isCanonicalEmbeddingItem(item)
    ? ({ kind: "canonical" } as const)
    : ({ kind: "unknown" } as const);
}

function classifyGeminiInput(item: unknown) {
  // A request, Content and Part can overlap. Prefer the outermost Gemini shape.
  if (isGeminiNativeEmbedRequest(item)) {
    return { kind: "content", content: (item as { content: NativeRecord }).content } as const;
  }
  if (isGeminiNativeContent(item)) {
    return { kind: "content", content: item as NativeRecord } as const;
  }
  if (isGeminiNativePart(item)) return { kind: "part", part: item as NativeRecord } as const;
  if (isJinaMergedContentGroup(item)) {
    const chunks = (item as { content: unknown[] }).content;
    return { kind: "jina-group", documents: groupDocuments(chunks) } as const;
  }
  if (isJinaNativeDoc(item) && isPlainObject(item)) {
    return { kind: "jina-doc", document: item } as const;
  }
  return null;
}
