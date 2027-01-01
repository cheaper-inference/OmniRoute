---
title: "Pixel Router setup"
version: 3.8.56
lastUpdated: 2026-12-18
---

# Pixel Router

Use Pixel Router for one image or video per text prompt. In **Media Providers**,
choose **Pixel Router** and enter a [Pixel Router API key](https://pixelrouter.ai/dashboard?tab=keys).
The connection check reads the balance without creating a generation.

Use a sandbox key with simulated funds to test the flow with saved samples.
A live key spends prepaid funds. Keep the Pixel Router key on the server.
The examples use your OmniRoute key to call your running gateway.

## Generate an image

```sh
curl http://localhost:20128/v1/images/generations \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"pixelrouter/auto-image","prompt":"A small boat on a quiet lake","size":"1792x1024","max_cost":0.25}'
```

Choose `pixelrouter/bytedance/seedream-5-5` or `pixelrouter/google/nano-banana-3` to pin a model.
The gateway translates the image size to an aspect ratio. A live request can also set `resolution`.

## Generate a video

```sh
curl http://localhost:20128/v1/videos/generations \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"pixelrouter/auto-video","prompt":"A small boat drifts across a quiet lake","aspect_ratio":"16:9","max_cost":2}'
```

Choose `pixelrouter/alibaba/wan-3-0-video` or `pixelrouter/bytedance/seedance-2-5` to pin a model.
For live video, add `"duration":5` and `"resolution":"720p"` when the model supports those settings.
Sandbox requests omit both fields. Read the result URL from `data[0].url` and save the asset before the URL expires.

## Cost and retries

The server defaults to $0.25 per image and $2 per video. Adjust the positive
`PIXELROUTER_IMAGE_MAX_USD` and `PIXELROUTER_VIDEO_MAX_USD` limits in the
[environment](../reference/ENVIRONMENT.md). A positive request-level `max_cost` can lower the ceiling.

The adapter gets a quote, verifies Auto's chosen model with a second quote,
checks the balance and key budget, and submits once with an idempotency key.
Only receipt reads are retried. An interrupted request may already have been
accepted. Check Pixel Router activity before sending a new generation.

For images, OmniRoute records the verified receipt cost against the calling
key after successful delivery. Sandbox samples cost zero. Video combos with
Pixel Router run targets one at a time, including in priority order. If a
submission might already have started work, the combo stops. When Pixel Router
refuses the request or confirms that the job failed, the combo tries the next target.
If the failed receipt has `refunded: false`, the combo stops. A failed
receipt check or base64 download cannot trigger another paid generation.
