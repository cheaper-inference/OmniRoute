/** Strip trailing slashes and one API version before applying each CLI's URL convention. */
export function configBaseUrl(baseUrl: string): string {
  let end = baseUrl.length;
  while (end > 0 && baseUrl[end - 1] === "/") end--;
  const base = baseUrl.slice(0, end);
  return base.endsWith("/v1") ? base.slice(0, -3) : base;
}
