export type OmniModel = {
  id: string;
  object?: string;
  owned_by?: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
};

export type ModelsResponse = {
  data?: OmniModel[];
};

export type ChatCompletionChunk = {
  choices?: Array<{
    delta?: { content?: string | null };
    finish_reason?: string | null;
  }>;
  error?: { message?: string };
};
