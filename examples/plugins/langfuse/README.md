# Langfuse Plugin

Emits [Langfuse](https://langfuse.com/) generation traces for every LLM completion routed through OmniRoute.

Records **prompt, response, model, provider, token usage, latency, and error details** to Langfuse cloud (`cloud.langfuse.com` or `us.cloud.langfuse.com`) or a self-hosted Langfuse instance.

## Install

Copy the `examples/plugins/langfuse/` directory to your OmniRoute plugins path, or install directly from the marketplace UI.

## Configuration

Fill these fields in the plugin config panel:

| Key             | Required | Default                      | Notes                                                                         |
| --------------- | -------- | ---------------------------- | ----------------------------------------------------------------------------- |
| `publicKey`     | Yes      | `""`                         | Langfuse public key (`pk-lf-...`)                                             |
| `secretKey`     | Yes      | `""`                         | Langfuse secret key (`sk-lf-...`)                                             |
| `host`          | No       | `https://cloud.langfuse.com` | Also `https://us.cloud.langfuse.com` or self-hosted URL                       |
| `enabled`       | No       | `true`                       | Set to `false` to make the plugin a no-op without uninstalling                |
| `sampleRate`    | No       | `1.0`                        | `0.1` = trace 10% of requests                                                 |
| `flushAt`       | No       | `15`                         | Events to buffer before flushing                                              |
| `flushInterval` | No       | `10000`                      | Max ms between flushes                                                        |
| `redactBody`    | No       | `false`                      | Set `true` to strip prompt + completion from traces (metadata still recorded) |

Get keys at [cloud.langfuse.com](https://cloud.langfuse.com) → Settings → API keys.

## What gets traced

Each LLM completion emits one Langfuse `generation` observation inside a per-request trace:

- **Trace:** `omniroute:<model>` with `userId`
- **Generation:** `chat.completion` with:
  - model — full model ID
  - model parameters — `temperature`, `max_tokens`, `top_p`
  - input — messages array (redacted if `redactBody: true`)
  - output — assistant message (redacted if `redactBody: true`)
  - usage — `input`, `output`, `total` tokens
  - metadata — `provider`, `requestId`, `omnirouteVersion`
  - start and end time — for latency

A streaming request is traced when the stream ends, with prompt, usage and status but without the completion text. Request translation errors and streams that end in an error emit a generation with `level: "ERROR"` and `statusMessage`; other failed requests are not traced.

## Transport

Spans are posted as OTLP/HTTP JSON to `<host>/api/public/otel/v1/traces`, so there is nothing to `npm install`. Each batch logs one line with the span count and the HTTP status. A batch that fails to send is dropped.

A self-hosted Langfuse needs version 3.22.0 or later.

## Privacy

- Prompts and completions are sent to Langfuse cloud (or your self-host) in cleartext unless `redactBody: true`
- The Langfuse keys are stored in the plugin config in OmniRoute's database, without field-level encryption
- Set `sampleRate < 1.0` to reduce data volume
- Set `enabled: false` to disable without removing configuration

## Related

- [Langfuse docs](https://langfuse.com/docs)
- [Langfuse OpenTelemetry endpoint](https://langfuse.com/integrations/native/opentelemetry)
- OmniRoute plugin SDK: `docs/frameworks/PLUGIN_SDK.md`
