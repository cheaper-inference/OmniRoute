/**
 * Receiver-side checks of the `X-Webhook-Signature` header, shown with a copy button.
 *
 * They live here, not in the message catalogs, because code is not translated. The header is
 * `sha256=<hex>` (`signedWebhookHeaders` in src/lib/webhooks/transport.ts), so each one compares
 * the prefix too. tests/unit/webhook-signature-snippets.test.ts runs them against that function.
 * The import says "crypto", without the `node:` prefix, because the client-bundle guard
 * (client-bundle-no-server-only-10692.test.ts) reads import lines from the text of this file.
 */
export const NODE_SIGNATURE_SNIPPET = `import { createHmac, timingSafeEqual } from "crypto";

// rawBody: the request body exactly as received, before any JSON parsing.
// signature: the X-Webhook-Signature header.
function verifySignature(rawBody, signature, secret) {
  const digest = createHmac("sha256", secret).update(rawBody).digest("hex");
  const expected = Buffer.from("sha256=" + digest);
  const received = Buffer.from(signature ?? "");
  return expected.length === received.length && timingSafeEqual(expected, received);
}`;

export const PYTHON_SIGNATURE_SNIPPET = `import hashlib
import hmac

# raw_body: the request body (bytes) exactly as received, before any JSON parsing.
# signature: the X-Webhook-Signature header.
def verify_signature(raw_body, signature, secret):
    digest = hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()
    expected = "sha256=" + digest
    return hmac.compare_digest(expected.encode(), (signature or "").encode())`;

export const BASH_SIGNATURE_SNIPPET = `# For checking one delivery by hand. In a server, use the Node.js or Python code:
# here the secret shows in the process list.
# body.json: the request body exactly as received.
# SIGNATURE: the X-Webhook-Signature header. SECRET: the webhook secret.
expected="sha256=$(openssl dgst -sha256 -hmac "$SECRET" -r body.json | cut -d' ' -f1)"
if [ "$expected" = "$SIGNATURE" ]; then echo "valid"; else echo "invalid"; fi`;

export const WEBHOOK_SIGNATURE_SNIPPETS = [
  { label: "Node.js", code: NODE_SIGNATURE_SNIPPET },
  { label: "Python", code: PYTHON_SIGNATURE_SNIPPET },
  { label: "Bash", code: BASH_SIGNATURE_SNIPPET },
];
