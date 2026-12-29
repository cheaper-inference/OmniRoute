export async function saveBlockedProviders(
  next: string[],
  fallbackMessage: () => string
): Promise<string[]> {
  const response = await fetch("/api/settings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ blockedProviders: next }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error?.message || data?.error || fallbackMessage());
  }
  return Array.isArray(data.blockedProviders) ? data.blockedProviders : next;
}
