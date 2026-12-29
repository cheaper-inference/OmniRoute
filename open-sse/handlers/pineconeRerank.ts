interface PineconeRerankRow {
  index: number;
  score: number;
}

interface PineconeRerankResponse {
  data?: PineconeRerankRow[];
  usage?: { rerank_units?: number };
}

type RerankDocument = string | { text?: string };

const documentText = (document?: RerankDocument) =>
  typeof document === "string" ? document : document?.text || "";

/** Pinecone ranks `{ text }` objects. Document text comes back from the caller's originals. */
export function buildPineconeRerankRequest(body: {
  model: string;
  query: string;
  documents: RerankDocument[];
  top_n?: number;
}) {
  return {
    model: body.model,
    query: body.query,
    documents: body.documents.map((document) => ({ text: documentText(document) })),
    top_n: body.top_n,
    return_documents: false,
  };
}

/** Map Pinecone's `data[].score` rows to Cohere's `results[].relevance_score`. */
export function normalizePineconeRerank(
  response: PineconeRerankResponse,
  options: { documents?: RerankDocument[]; return_documents?: boolean }
) {
  const results = (response.data ?? []).map(({ index, score }) => ({
    index,
    relevance_score: score,
    ...(options.return_documents !== false
      ? { document: { text: documentText(options.documents?.[index]) } }
      : {}),
  }));
  return {
    id: `rerank-${Date.now()}`,
    results: results.sort((a, b) => b.relevance_score - a.relevance_score),
    meta: {
      api_version: { version: "2" },
      billed_units: { search_units: response.usage?.rerank_units ?? 1 },
    },
  };
}
