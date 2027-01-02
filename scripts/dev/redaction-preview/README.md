# omniroute-redaction-preview

Opt-in preview of OmniRoute's built-in redaction rules, with an optional
local model. It is not wired into the server and it changes no default.

## Run

`redaction-decode.mjs` is generated from
`src/lib/guardrails/redactionPreview.ts` by `build-decode.mjs` using
`typescript.transpileModule` (ES2022, ESNext). Regenerate it after
changing that source. The packed copy runs without the checkout and
without `tsx`. It needs `onnxruntime-node` and the Python `tokenizers`
package, which are not installed by this package.

```
node redaction-preview.mjs --text '<one line>'
```

No model is downloaded. Without `--model` six patterns copied into this
package run: email, cpf, cnpj, credit_card, phone_br, ssn_us. They are not
the server's rules. The server's card check includes a Luhn test; this copy
does not. Names and street addresses are not recognised by these patterns.

```
node redaction-preview.mjs --model <int8 dir> --text '<one line>'
```

The directory must hold the AstrLink Guard INT8 files
(`model_int8.onnx`, `model_int8.onnx_data`, `tokenizer.json`,
`labels.json`). Revision checked here:
`7216b6a3b897ef903d4b1ba367ae6fb95b0fa5e4`, Apache-2.0. The weights are
not in this package.

## Results

- `unavailable`: `--unavailable`, or `--model` names a directory that is
  missing.
- `failed`: the tokenizer or the model exits non-zero, or the line is
  over 128 tokens. Nothing is cut short.
- `evaluated` with `spans: 0`: the model ran and found nothing. No text
  is printed, and this is not a claim that the line is clean.
- `--show-text` prints the redacted line and notes that a miss is not
  shown.

Needs the `tokenizers` Python package and `onnxruntime-node`. Nothing
here installs them. If either is missing the model path reports
`failed`.

## Scoring, from the checkout only

`redaction-eval.mjs` is not in the package. From the repo root, with the
repo's `tsx`:

```
node --import tsx/esm scripts/dev/redaction-preview/redaction-eval.mjs \
  <int8 dir> \
  scripts/dev/redaction-eval-set.json \
  scripts/dev/redaction-eval-truth-v2.json
```

The frozen forty-eight lines score exact spans. One recorded run:
matched 34, predicted 40, expected 39, not-run 0. That run is not a
claim about any other text.
