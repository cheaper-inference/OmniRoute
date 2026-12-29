const MAX_TRANSLATION_EVENTS = 200;
const DEFAULT_TRANSLATION_EVENT_LIMIT = 50;

interface TranslationEvent {
  id: string;
  timestamp: string | number;
  provider?: string;
  model?: unknown;
  sourceFormat?: string;
  targetFormat?: string;
  status?: "success" | "error";
  statusCode?: number;
  latency?: number;
  endpoint?: string;
  connectionId?: string | null;
  comboName?: string | null;
}

declare global {
  var __translatorEvents: TranslationEvent[] | undefined;
}

function ensureEventsBuffer() {
  if (!globalThis.__translatorEvents) {
    globalThis.__translatorEvents = [];
  }
  return globalThis.__translatorEvents;
}

export function logTranslationEvent(event: Partial<TranslationEvent>) {
  if (!event || typeof event !== "object") return;

  const events = ensureEventsBuffer();
  events.unshift({
    id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    timestamp: new Date().toISOString(),
    ...event,
  });

  if (events.length > MAX_TRANSLATION_EVENTS) {
    events.length = MAX_TRANSLATION_EVENTS;
  }
}

export function getTranslationEvents(limit = DEFAULT_TRANSLATION_EVENT_LIMIT) {
  const numericLimit = Number(limit);
  const boundedLimit =
    Number.isFinite(numericLimit) && numericLimit > 0
      ? Math.min(Math.floor(numericLimit), MAX_TRANSLATION_EVENTS)
      : DEFAULT_TRANSLATION_EVENT_LIMIT;

  const events = ensureEventsBuffer();
  const sortedEvents = events.toSorted((a, b) => {
    const aTime = new Date(a.timestamp).getTime();
    const bTime = new Date(b.timestamp).getTime();

    if (Number.isNaN(aTime)) return Number.isNaN(bTime) ? 0 : 1;
    return Number.isNaN(bTime) ? -1 : bTime - aTime;
  });

  return {
    events: sortedEvents.slice(0, boundedLimit),
    total: events.length,
  };
}

export { MAX_TRANSLATION_EVENTS };
