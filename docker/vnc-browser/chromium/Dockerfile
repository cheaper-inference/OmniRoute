# OmniRoute persistent VNC login browser.
#
# Extends linuxserver/chromium, which ships Chromium + a noVNC-style web UI on
# port 3000 (Selkies) and a persistent profile dir at /config. We add:
#   - CHROME_CLI flags so the *visible* browser also opens a DevTools port, and
#   - a small in-container TCP bridge (cdp-bridge.py) that republishes
#     Chromium's loopback CDP (127.0.0.1:9222) onto 0.0.0.0:9223, because
#     Chrome 150 ignores --remote-debugging-address and binds loopback only.
#     The OmniRoute server harvests cookies over the host-mapped 9223.
#
# SECURITY (#12571): 9223 is gated by a per-session shared secret
# (CDP_BRIDGE_TOKEN, injected via `-e` by src/lib/vncSession/service.ts) that
# every caller must present as an `X-Omni-Cdp-Token` header before the bridge
# forwards a single byte to Chromium — see cdp-bridge.py for the check. The
# container also runs on a dedicated Docker network (not the default bridge)
# so sibling containers can't reach 9223 either. Do not remove either control
# or the CDP bridge reverts to an unauthenticated, full-session-takeover proxy.
#
# Alpine/Debian package mirrors are unreachable from the build sandbox, so we
# extend a prebuilt image rather than apt/apk-installing anything.
FROM linuxserver/chromium:version-4e17f678@sha256:9a0ba085234aa7e61d614f4dbe3e2b1be23e3a05160bff7b8eb0b1013436200b

COPY cdp-bridge.py /usr/local/bin/cdp-bridge.py
COPY svc-cdp-bridge-run /etc/s6-overlay/s6-rc.d/svc-cdp-bridge/run
RUN chmod +x /usr/local/bin/cdp-bridge.py /etc/s6-overlay/s6-rc.d/svc-cdp-bridge/run \
 && printf 'longrun\n' > /etc/s6-overlay/s6-rc.d/svc-cdp-bridge/type \
 && mkdir -p /etc/s6-overlay/s6-rc.d/svc-cdp-bridge/dependencies.d \
 && touch /etc/s6-overlay/s6-rc.d/svc-cdp-bridge/dependencies.d/init-services \
 && mkdir -p /etc/s6-overlay/s6-rc.d/user/contents.d \
 && touch /etc/s6-overlay/s6-rc.d/user/contents.d/svc-cdp-bridge

# 3000 = noVNC web UI (base), 9222 = Chromium CDP loopback (base),
# 9223 = bridged CDP on all interfaces (ours).
EXPOSE 3000 9222 9223

# The base launches the visible browser via ${CHROME_CLI}; we add the CDP port.
ENV CHROME_CLI="--remote-debugging-port=9222 --no-first-run --no-default-browser-check --disable-background-networking"
