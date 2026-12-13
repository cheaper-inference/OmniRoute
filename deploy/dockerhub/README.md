# OmniRoute

OmniRoute is a free, self-hosted AI gateway that connects your tools to AI providers through one endpoint. It routes requests to your configured providers and can automatically fall back when one is unavailable.

## Quick start

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

Open the dashboard at `http://localhost:20128`.

## Image variants

| Variant      | Tag suffix | Use                                                                   |
| ------------ | ---------- | --------------------------------------------------------------------- |
| Base         | None       | Standard Node.js image without Chromium.                              |
| Web          | `-web`     | Node.js image with Playwright and Chromium for web-session providers. |
| Bun          | `-bun`     | The same app on the Bun runtime, without Chromium.                    |
| Web with Bun | `-web-bun` | Bun image with Playwright and Chromium for web-session providers.     |

The Bun variants are a best-effort compatibility build, not a supported runtime; a release can ship without them.

## Tags

`latest` follows the highest published stable release. Pin an exact version tag (`X.Y.Z`, or `X.Y.Z-web`) in production. Every tag is a multi-platform manifest for `linux/amd64` and `linux/arm64`.

## Where images are published

The same stable release images are published to these three repositories.

- Docker Hub `cheaperinference/omniroute`
- Docker Hub `diegosouzapw/omniroute`
- GitHub Container Registry `ghcr.io/cheaper-inference/omniroute`

## Links

- [Docker guide](https://github.com/cheaper-inference/OmniRoute/blob/main/docs/guides/DOCKER_GUIDE.md)
- [Environment reference](https://github.com/cheaper-inference/OmniRoute/blob/main/docs/reference/ENVIRONMENT.md)
- [Source code](https://github.com/cheaper-inference/OmniRoute)
- [Issues](https://github.com/cheaper-inference/OmniRoute/issues)
- [MIT license](https://github.com/cheaper-inference/OmniRoute/blob/main/LICENSE)
