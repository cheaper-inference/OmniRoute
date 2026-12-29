const LABEL_LIMIT = 60;

export function truncateLabel(text: string): string {
  return text.length > LABEL_LIMIT ? `${text.slice(0, LABEL_LIMIT - 1)}…` : text;
}
