/** Open WebUI identity metadata reserved for the trusted gateway, not upstream providers. */
export const OPEN_WEBUI_USER_ASSERTION_HEADER = "x-openwebui-user-jwt";

export function isOpenWebUiIdentityHeader(name: string): boolean {
  return name.trim().toLowerCase().startsWith("x-openwebui-user-");
}
