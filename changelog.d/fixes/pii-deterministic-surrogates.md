## PII: optional deterministic surrogates restore prompt caching (#22920)

The reversible PII vault used a random per-request nonce, so any PII in a prompt changed the
request body on every turn and provider-side prompt caching could not hit (measured ~4% cache
reads on turn two versus ~95% on a direct path).

New opt-in `PII_TOKEN_MODE=deterministic` with `PII_TOKEN_SECRET` derives the surrogate from
`HMAC(secret, scope ‖ type ‖ retry ‖ value)`, so the same value maps to the same token on every
request and prompt prefixes stay byte-stable. Without a secret, or with a weak one, the vault
keeps the legacy random behaviour, and an explicitly supplied nonce always wins.

The trade-off is linkability inside `PII_TOKEN_SCOPE` (default `global`): the upstream can tell
that two requests contain the same value, though not what it is. See `docs/security/GUARDRAILS.md`
and `docs/reference/ENVIRONMENT.md` for the threat model and key handling.
