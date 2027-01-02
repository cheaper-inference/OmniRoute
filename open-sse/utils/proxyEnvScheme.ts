/**
 * host:port is a common way to write HTTPS_PROXY and its siblings; other clients read it as an
 * HTTP proxy. A leaf module, so every reader of the variables can use the same rule.
 */
export function withProxyScheme(value: string): string {
  return /^(https?|socks5):|:\/\//i.test(value) ? value : `http://${value}`;
}
