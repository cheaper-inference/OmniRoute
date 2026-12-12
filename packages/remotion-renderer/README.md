# OmniRoute Remotion renderer (optional)

A small local render server that backs OmniRoute's `remotion/*` video models on
`POST /v1/videos/generations`. It renders templated MP4s with
[Remotion](https://www.remotion.dev): no upstream API and no API key.

This package is **not** part of the OmniRoute npm workspace. OmniRoute never
installs Remotion; you install and run this server yourself, the same way you
run ComfyUI or SD WebUI.

## License

Remotion is not MIT. Individuals, non-profits and for-profit companies with up
to 3 employees may use it for free. Larger for-profit organizations need a
[Remotion Company License](https://www.remotion.dev/license). Check which one
applies to you before running this server.

## Run it

```bash
cd packages/remotion-renderer
npm install
npm start            # http://127.0.0.1:3123
```

The first render bundles the compositions and downloads Chrome Headless Shell,
so it takes longer than the ones after it. On Linux, Chrome needs some shared
libraries: see Remotion's "Linux Dependencies" page.

| Variable        | Default     | Meaning                                                                   |
| --------------- | ----------- | ------------------------------------------------------------------------- |
| `REMOTION_HOST` | `127.0.0.1` | Bind address. The server has no auth: only widen it on a trusted network. |
| `REMOTION_PORT` | `3123`      | Port.                                                                     |

To preview and edit the templates, run `npm run studio`.

## Connect OmniRoute

In the dashboard, add a **Remotion** provider connection and set its base URL
(default `http://localhost:3123`; in Docker, for example `http://remotion:3123`).

## Templates

The model id is the composition id. The request `prompt` becomes the `text`
prop; `props` sets the rest.

| Model                   | What it renders                                      |
| ----------------------- | ---------------------------------------------------- |
| `remotion/title-card`   | Centered title springing in, optional subtitle       |
| `remotion/kinetic-text` | The text revealed word by word                       |
| `remotion/lower-third`  | Name bar sliding in from the left (overlay-friendly) |

Props every template reads: `text`, `subtitle`, `background`, `color`, `accent`.
`background`, `color` and `accent` must be plain colours (`#0B84F3`, `rgb(11,132,243)`,
`rgba(...)`, or a name such as `white` or `transparent`); anything else, such as
`url(...)` or a gradient, is rejected, so the renderer never fetches external resources.

```bash
curl http://localhost:20128/v1/videos/generations \
  -H "Authorization: Bearer $OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "remotion/title-card",
    "prompt": "Quarterly results",
    "size": "1920x1080",
    "fps": 30,
    "duration": 4,
    "props": { "subtitle": "Q3 2026", "accent": "#22C55E" }
  }'
```

The response is `{ "created": ..., "data": [{ "b64_json": "...", "format": "mp4" }] }`.

Limits: `size` 64–3840 per side (odd values are rounded down to even), `fps`
1–60, `duration` 1–60 seconds, up to 32 `props` of string, number or boolean.
The whole render request (prompt plus props) must fit in 64 KB: OmniRoute rejects a
larger one with a 400, and the server answers 413.

## Server API

- `GET /health` returns `{ "ok": true, "compositions": [...] }`.
- `POST /render` takes `{ composition, width, height, fps, durationInFrames, inputProps }`
  and returns `{ b64_json, format: "mp4" }`. Renders run one at a time.

To add a template, add a component under `src/compositions/`, register it in
`src/Root.tsx`, add its id to `COMPOSITIONS` in `server.mjs`, and add a model
entry to the `remotion` provider in `open-sse/config/videoRegistry.ts`.
