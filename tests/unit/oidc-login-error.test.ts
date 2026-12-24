import test from "node:test";
import assert from "node:assert/strict";
import { oidcLoginErrorKey } from "../../src/app/login/oidcLoginError.ts";
import en from "../../src/i18n/messages/en.json" with { type: "json" };

const GROUPS = {
  oidcAccessDenied: ["role_not_allowed", "subject_not_allowed"],
  oidcSignInIncomplete: ["invalid_state", "missing_code"],
  oidcSignInUnavailable: [
    "not_configured",
    "token_exchange",
    "token_response",
    "no_id_token",
    "id_token_invalid",
    "server_misconfigured",
  ],
  errorOccurredRetry: ["something_new", "constructor", "__proto__"],
};

for (const [key, codes] of Object.entries(GROUPS)) {
  test(`${codes.join(", ")} -> auth.${key}`, () => {
    for (const code of codes) {
      assert.equal(oidcLoginErrorKey(`?oidc_error=${code}`), key, code);
    }
    assert.ok((en.auth as Record<string, string>)[key], `auth.${key} is missing from en.json`);
  });
}

test("no code, no message", () => {
  for (const search of ["", "?next=/dashboard", "?oidc_error="]) {
    assert.equal(oidcLoginErrorKey(search), null, search);
  }
});
