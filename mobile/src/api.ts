import type { ChatCompletionChunk, ChatMessage, ModelsResponse, OmniModel } from './types';

export class OmniRouteError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = 'OmniRouteError';
  }
}

function endpoint(serverUrl: string, path: string) {
  return `${serverUrl.trim().replace(/\/$/, '')}${path}`;
}

function headers(apiKey: string) {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey.trim()}`,
  };
}

async function readError(response: Response) {
  const body = await response.text();
  try {
    const json = JSON.parse(body) as { error?: { message?: string }; message?: string };
    return json.error?.message ?? json.message ?? body;
  } catch {
    return body || response.statusText;
  }
}

export async function listModels(serverUrl: string, apiKey: string): Promise<OmniModel[]> {
  let response: Response;
  try {
    response = await fetch(endpoint(serverUrl, '/v1/models'), { headers: headers(apiKey) });
  } catch {
    throw new OmniRouteError('Não foi possível contactar o servidor. Confirme o URL e a rede.');
  }

  if (!response.ok) throw new OmniRouteError(await readError(response), response.status);
  const json = (await response.json()) as ModelsResponse;
  return Array.isArray(json.data) ? json.data : [];
}

export async function streamChat(
  serverUrl: string,
  apiKey: string,
  model: string,
  messages: ChatMessage[],
  signal: AbortSignal,
  onDelta: (text: string) => void,
) {
  let response: Response;
  try {
    response = await fetch(endpoint(serverUrl, '/v1/chat/completions'), {
      method: 'POST',
      headers: { ...headers(apiKey), Accept: 'text/event-stream' },
      signal,
      body: JSON.stringify({
        model,
        stream: true,
        messages: messages.map(({ role, content }) => ({ role, content })),
      }),
    });
  } catch (error) {
    if ((error as Error).name === 'AbortError') throw error;
    throw new OmniRouteError('Falha de rede ao enviar a mensagem.');
  }

  if (!response.ok) throw new OmniRouteError(await readError(response), response.status);
  if (!response.body) throw new OmniRouteError('O servidor não devolveu um stream de resposta.');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    const events = buffer.split(/\r?\n\r?\n/);
    buffer = events.pop() ?? '';

    for (const event of events) {
      const data = event
        .split(/\r?\n/)
        .filter((line) => line.startsWith('data:'))
        .map((line) => line.slice(5).trim())
        .join('');
      if (!data || data === '[DONE]') continue;
      const chunk = JSON.parse(data) as ChatCompletionChunk;
      if (chunk.error?.message) throw new OmniRouteError(chunk.error.message);
      const delta = chunk.choices?.[0]?.delta?.content;
      if (delta) onDelta(delta);
    }

    if (done) break;
  }
}
