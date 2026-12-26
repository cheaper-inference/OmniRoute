# Tag and multi-arch index digest (linux/amd64, linux/arm64) move together.
FROM mcr.microsoft.com/playwright:v1.66.1-resolute@sha256:07fc423d482c7c7f6d901f2f0ed3b1c8d091210f10d413a4ea03d8d3a24ec8d7

USER root
RUN mkdir -p /browser-profile /cdp-token && chown -R pwuser:pwuser /browser-profile /cdp-token
COPY --chown=pwuser:pwuser docker/chatgpt-web-codex-browser/cdp-proxy.mjs /opt/cdp-proxy.mjs
USER pwuser

EXPOSE 9223

CMD ["/bin/sh", "-lc", "node /opt/cdp-proxy.mjs & chrome_path=$(find /ms-playwright -path '*/chrome-linux*/chrome' -type f | head -n 1); test -n \"$chrome_path\"; exec xvfb-run -a --server-args='-screen 0 1920x1080x24 -nolisten tcp' \"$chrome_path\" --no-sandbox --disable-dev-shm-usage --remote-debugging-port=9222 --user-data-dir=/browser-profile about:blank"]
