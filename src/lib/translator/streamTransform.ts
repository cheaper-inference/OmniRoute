import { createResponsesApiTransformStream } from "@omniroute/open-sse/transformer/responsesTransformer.ts";
import { extractToolSchemaMap } from "@omniroute/open-sse/translator/response/openai-responses/toolSchemas.ts";

// `tools` are the request's tool declarations: with them an optional empty argument is dropped,
// without them every argument is kept.
export async function transformChatCompletionSseToResponses(
  rawSse: string,
  tools?: unknown[]
): Promise<string> {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const inputStream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(rawSse));
      controller.close();
    },
  });

  const outputStream = inputStream.pipeThrough(
    createResponsesApiTransformStream(null, undefined, {
      toolSchemas: extractToolSchemaMap({ tools }),
    })
  );
  const reader = outputStream.getReader();

  let output = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    output += decoder.decode(value, { stream: true });
  }

  output += decoder.decode();
  return output;
}
