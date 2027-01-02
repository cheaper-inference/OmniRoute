---
title: "Alibaba and Qwen provider families"
description: "Regional provider design for Alibaba Model Studio and Qwen Cloud products"
---

# Alibaba and Qwen provider families

This document records the implementation decision for
[Issue #7854](https://github.com/cheaper-inference/OmniRoute/issues/7854). The public products are
represented as three provider families. Region is connection data, not a separate product.

## Decision

| Provider family                            | OmniRoute ID            | Global region | China region |
| ------------------------------------------ | ----------------------- | ------------- | ------------ |
| Alibaba Cloud Model Studio (pay as you go) | `alibaba`               | Singapore     | Beijing      |
| Qwen Cloud (pay as you go)                 | `qwen-cloud`            | Global        | Beijing      |
| Qwen (Alibaba) Token Plan                  | `qwen-cloud-token-plan` | Singapore     | Beijing      |

The existing `alibaba-cn` ID remains a runtime compatibility alias for saved connections, model
routes, combos, and historical usage. Its dashboard card is folded into `alibaba`; no database
rewrite is required.

Qwen Cloud pay-as-you-go and Alibaba Cloud Model Studio currently share the DashScope-compatible
runtime hosts, but they remain separate provider identities because users obtain keys and manage
accounts through different product surfaces.

The Token Plan is one provider. Alibaba sells the same plan in the Model Studio and the Qwen Cloud
console: both list the same models, their hosts resolve to the same server, and one Singapore key
works on both over the three protocols (checked on 2027-01-02). The former ID
`bailian-coding-plan` and its alias `bcp` stay runtime aliases of `qwen-cloud-token-plan`
(`open-sse/config/mergedProviders.ts`), and a migration moves its saved connections.

## Endpoint matrix

| Provider family         | `global-sg`                                                   | `china-beijing`                                               | Wire format                  |
| ----------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------- |
| `alibaba`               | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1`      | `https://dashscope.aliyuncs.com/compatible-mode/v1`           | OpenAI                       |
| `qwen-cloud`            | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1`      | `https://dashscope.aliyuncs.com/compatible-mode/v1`           | OpenAI                       |
| `qwen-cloud-token-plan` | `https://token-plan.maas.qwencloudapi.com/compatible-mode/v1` | `https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1` | OpenAI, Responses, Anthropic |

The Token Plan serves Anthropic Messages on the same hosts under `/apps/anthropic/v1`. A request
keeps the protocol of its client, unless the connection names one in
`providerSpecificData.targetFormat`.

The API key and endpoint must belong to the same product and region. Selecting a region changes
the preset endpoint used by validation and normal requests.

## Connection contract

New connections store the stable region key in `providerSpecificData`:

```json
{
  "region": "global-sg"
}
```

Allowed values are `global-sg` and `china-beijing`. The endpoint is derived centrally from the
provider ID and region. A non-preset `providerSpecificData.baseUrl` remains an explicit operator
override and takes precedence, while old saved preset URLs are normalized back to the regional
matrix.

This keeps the connection schema extensible: another region can be added to the resolver without
creating another provider card or changing saved provider IDs.

## Compatibility and rollout

1. Add the regional endpoint resolver and retain current global defaults.
2. Use live regional DashScope `/models` discovery for `alibaba`, its `alibaba-cn` compatibility
   ID, and `qwen-cloud`. Their responses first pass one text-generation filter because the generic
   endpoint also returns image, video, audio, embedding, and other non-chat models. `qwen-cloud`
   then applies the maintained allowlist declared in its provider registry. Alibaba Model Studio
   and Qwen Cloud keep separate curated catalogs even though they currently share runtime hosts.
3. Seed `qwen-cloud-token-plan` with the current chat models that both consoles list.
4. Add a typed region selector to add/edit connection dialogs.
5. Hide the duplicate `alibaba-cn` card and include its existing connections on the `alibaba`
   provider page.
6. Keep custom endpoint overrides available for advanced and workspace-specific deployments.

Token Plan media models remain outside the chat catalog because they use dedicated endpoints.
`qwen-image-3.5` and `qwen-image-3.0-pro` are registered in `open-sse/config/imageRegistry.ts`, where
the older `wan2.7-image`, `wan2.7-image-pro`, and the Team Edition models `qwen-image-2.0` and
`qwen-image-2.0-pro` still answer by name; `happyhorse-1.1-i2v`, `happyhorse-1.1-t2v`,
`happyhorse-1.1-r2v`, `wan3.0-video`, and `happywan` are registered in
`open-sse/config/videoRegistry.ts`; `qwen-audio-3.0-tts-plus` and `qwen-audio-3.0-asr-flash` (up to 5
minutes of audio) are registered in `open-sse/config/audioRegistry.ts`. All of them reuse the
`qwen-cloud-token-plan` connection and its region-specific credentials. `qwen-image-3.0-pro` and
`happywan` need the provider prefix: the bare names belong to other providers.

The plan also has `qwen-audio-3.0-realtime-plus`, a voice chat over a WebSocket. OmniRoute does not
list it, because it has no `/v1/realtime` endpoint for any provider.

Regular Qwen Cloud has separate pay-as-you-go image and video catalogs under the `qwen-cloud`
identity. Its image models are `wan2.7-image-pro`, `wan2.7-image`, `qwen-image-3.0-pro`,
`qwen-image-2.0-pro-2026-06-22`, `qwen-image-2.0-2026-03-03`, and `z-image-turbo`. Its video
models are `happyhorse-1.1-i2v`, `happyhorse-1.1-t2v`, `happyhorse-1.1-r2v`,
`happyhorse-1.0-video-edit`, `wan2.7-t2v`, `wan2.7-i2v`, `wan2.7-r2v-2026-06-12`, and
`wan2.7-videoedit`. These models reuse only the regular `qwen-cloud` connection and regional
DashScope media endpoint. The Token Plan and pay-as-you-go registries do not inherit or merge
each other's model lists.

The regular `alibaba` identity has separate image and video allowlists. Its image models are
`qwen-image-3.0-pro`, `qwen-image-2.0-pro-2026-06-22`, `qwen-image-2.0`,
`z-image-turbo`, and `wan2.6-t2i`. Its added video models are `happyhorse-1.1-i2v`,
`happyhorse-1.1-t2v`, `happyhorse-1.1-r2v`, `happyhorse-1.0-video-edit`,
`wan2.7-i2v-2026-04-25`, `wan2.6-i2v-flash`, `wan2.7-t2v-2026-06-12`,
`wan2.7-r2v-2026-06-12`, and `wan2.7-videoedit`. These models use only the Alibaba Model Studio
connection and its selected regional media endpoint; they are not added to any Coding Plan or Qwen
Cloud registry.

The static Token Plan chat list holds the current models of both consoles. The older ones, such
as `qwen3.7-max` and `glm-5.3`, and the models that only the Team Edition sells come with a model
import, which an operator starts on the provider page. "Clear All Models" removes them again. A
request that names one works without an import.
`qwen4-35b-a3b` is in the consoles but not in the answer of `GET /models`. The accepted
`reasoning_effort` values are read from the 400 message of each model. `auto` lets Alibaba pick the
model and has to be called with its provider prefix, because `auto` alone is the auto combo of
OmniRoute. Wan and HappyHorse entries belong to the separate image and video generation APIs.

The plan is for interactive use in coding tools. Its terms exclude scripts, batch jobs and
application backends.

### Quota of the personal Token Plan

The inference API key cannot read the quota of a personal plan. "Log in for quota" on the connection
opens the login page of Alibaba Cloud (the international site for Singapore, the China site for
Beijing). After the login, `open-sse/services/modelStudioConsole.ts` exchanges the code for a token
pair, as the official Model Studio CLI does, and `open-sse/services/qwenTokenPlanLogin.ts` renews it
when it ends. The tokens are encrypted on the connection and used for the usage, tier limits and
subscription of the plan only.

The login page sends the browser back to `127.0.0.1`. When OmniRoute runs on another machine, the
operator pastes the address of that page into the login window. A console cookie in the connection
settings or `QWEN_CLOUD_COOKIE` still works, and is read when no login answers. It ends with the
browser session.

The regular Qwen Cloud chat catalog is intentionally narrower than the full live text response. Its
maintained allowlist lives in `open-sse/config/providers/registry/qwen-cloud/index.ts`; live
discovery only returns IDs present in both the upstream response and that registry list.

Alibaba Model Studio follows the same live-intersection rule with its independently maintained
allowlist in `open-sse/config/providers/registry/alibaba/index.ts`. The `alibaba-cn` compatibility
provider reuses that catalog while resolving discovery against the Beijing endpoint.

## Source of truth

- [Alibaba Cloud Model Studio base URLs](https://www.alibabacloud.com/help/en/model-studio/base-url)
- [Alibaba Cloud Token Plan overview](https://www.alibabacloud.com/help/en/model-studio/token-plan-overview)
- [Alibaba Cloud Token Plan quick start](https://www.alibabacloud.com/help/en/model-studio/token-plan-quickstart)
- [China Token Plan overview](https://help.aliyun.com/zh/model-studio/token-plan-overview)
- [Qwen Cloud Global Token Plan](https://www.qwencloud.com/pricing/token-plan)
- [Qwen Cloud Token Plan Individual model allowlist](https://docs.qwencloud.com/token-plan/personal/token-plan-personal-overview)
- [Qwen Cloud China Token Plan](https://platform.qianwenai.com/docs/token-plan/overview)
- [Qwen Cloud OpenAI compatibility](https://docs.qwencloud.com/api-reference/toolkitframework/openai-compatible/overview)

The code-level sources are `src/shared/constants/alibabaProviderRegions.ts`,
`open-sse/config/providers/registry/alibaba/index.ts`,
`open-sse/config/providers/registry/qwen-cloud/index.ts`, and
`open-sse/config/providers/registry/qwen-cloud-token-plan/index.ts`.
