type Segment = { text?: string; startIndex?: number; start_index?: number };
type Support = {
  segment?: Segment;
  groundingChunkIndices?: number[];
  grounding_chunk_indices?: number[];
};
type Grounding = {
  groundingChunks?: Array<{ web?: { uri?: string; title?: string } }>;
  grounding_chunks?: Grounding["groundingChunks"];
  groundingSupports?: Support[];
  grounding_supports?: Support[];
};
type ChatChunk = { choices?: Array<{ delta?: { content?: unknown } }> };

const ANSWER_LIMIT = 64 * 1024;

/** Keep the start of the answer the client receives, so a cited passage can be found in it. */
export function appendSentAnswer(sent: string | undefined, chunks: ChatChunk[]): string {
  let answer = sent ?? "";
  for (const chunk of chunks) {
    const content = chunk.choices?.[0]?.delta?.content;
    if (typeof content === "string" && answer.length < ANSWER_LIMIT) answer += content;
  }
  return answer;
}

/**
 * One Chat `url_citation` per web source of a grounded Gemini answer. The positions are those of the
 * first passage Gemini says the source supports. Gemini counts bytes inside its own part and Chat
 * counts characters of the whole answer, so the passage is looked up by its text. A source without
 * a passage carries no positions.
 */
export function geminiUrlCitations(metadata: unknown, answer: string) {
  const grounding = (metadata ?? {}) as Grounding;
  const chunks = grounding.groundingChunks ?? grounding.grounding_chunks;
  const supports = grounding.groundingSupports ?? grounding.grounding_supports;
  if (!Array.isArray(chunks)) return [];
  return chunks.flatMap((chunk, index) => {
    if (!chunk?.web?.uri) return [];
    const { uri: url, title = url } = chunk.web;
    const segment = (Array.isArray(supports) ? supports : []).find((support) =>
      (support?.groundingChunkIndices ?? support?.grounding_chunk_indices)?.includes(index)
    )?.segment;
    const position = findPassage(answer, segment);
    return [{ type: "url_citation", url_citation: { title, url, ...position } }];
  });
}

function findPassage(answer: string, segment: Segment | undefined) {
  if (!segment?.text) return {};
  // A character never sits after its byte offset, so the last match up to there is the cited one.
  let start = answer.lastIndexOf(segment.text, segment.startIndex ?? segment.start_index ?? 0);
  if (start < 0) start = answer.indexOf(segment.text);
  return start < 0 ? {} : { start_index: start, end_index: start + segment.text.length };
}
