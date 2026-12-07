// A raw JSON body may escape slashes and hide query delimiters behind unicode escapes.
const GOOGLE_MYACCOUNT_URL =
  /https?:(?:\\\/\\\/|\/\/)myaccount\.google\.com(?![\w.@-])[^\s"'<>]*/gi;

export function redactGoogleMyAccountUrls(text: string): string {
  return text.replace(GOOGLE_MYACCOUNT_URL, "[verification-url]");
}
