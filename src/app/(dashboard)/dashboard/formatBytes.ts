export function formatResponseBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function formatFileBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return formatResponseBytes(bytes);
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
