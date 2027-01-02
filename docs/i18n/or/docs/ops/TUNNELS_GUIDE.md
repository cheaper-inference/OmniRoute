# Tunnels Guide (ଓଡ଼ିଆ)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **ସତ୍ୟର ଉତ୍ସ:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute ଏହାର ସ୍ଥାନୀୟ ସର୍ଭର (`http://localhost:20128`) କୁ ତିନି ଟନେଲ ବ୍ୟାକେଣ୍ଡ ମାଧ୍ୟମରେ ସର୍ବସାଧାରଣ ଇଣ୍ଟରନେଟରେ ପ୍ରକାଶ କରିପାରିବ। ଏହା ପାଇଁ ଉପଯୋଗୀ:

- କ୍ଲାଉଡ୍ ପ୍ରଦାନକାରୀଙ୍କ ଠାରୁOAuth କଲବ୍ୟାକ୍ (Antigravity, Gemini, Cursor) ଯାହାକି ଏକ ସାର୍ବଜନୀନ ଭାବରେ ଉପଲବ୍ଧ ପୁନ ir ନିର୍ଦ୍ଦେଶ URL ଆବଶ୍ୟକ କରେ।
- VM ନିୟୋଜନ ନକରି ସାଥୀମାନଙ୍କ ସହିତ ଆପଣଙ୍କର ସ୍ଥାନୀୟ ଉଦାହରଣ ବାଣ୍ଟିବା।
- ମୋବାଇଲ୍, ରିମୋଟ୍, କିମ୍ବା କ୍ରସ୍ ନେଟୱାର୍କ ପରୀକ୍ଷା।

ସମସ୍ତ ତିନୋଟି ବ୍ୟାକେଣ୍ଡ୍ ଇନ୍-ପ୍ରୋସେସ୍ — OmniRoute starts/stops ଅନ୍ତର୍ନିହିତ ବାଇନାରୀ କିମ୍ବା SDK ଡ୍ୟାସବୋର୍ଡ କିମ୍ବା REST API ରୁ ପରିଚାଳିତ। କ re ଣସି ରିଭର୍ସ-ପ୍ରକ୍ସି କିମ୍ବା ସିଷ୍ଟମ ସେଟଅପ୍ ଆବଶ୍ୟକ ନାହିଁ।

## ବ୍ୟାକେଣ୍ଡ୍ଗୁଡ଼ିକର ଏକ ନଜରରେ ଅବଲୋକନ

| ବ୍ୟାକେଣ୍ଡ୍                     | ସ୍ଥାୟିତ୍ୱ                                              | ଖର୍ଚ୍ଚ                    | ସେଟଅପ୍                                         |
| --------------------------- | --------------------------------------------------- | ----------------------- | --------------------------------------------- |
| **Cloudflare Quick Tunnel** | ଅସ୍ଥାୟୀ (ପ୍ରତ୍ୟେକ ପୁନଃଆରମ୍ଭରେ URL ପରିବର୍ତ୍ତନ ହୁଏ)            | ମାଗଣା                   | କିଛି ନାହିଁ — `cloudflared` ସ୍ୱୟଂଚାଳିତ ଭାବେ ଇନ୍ଷ୍ଟଲ୍ ହୁଏ |
| **ngrok**                   | ଏକ ସଶୁଳ୍କ ପ୍ଲାନ୍ କିମ୍ବା ସ୍ଥିର ଡୋମେନ୍ କନ୍ଫିଗର୍ ହୋଇଥିବା ପର୍ଯ୍ୟନ୍ତ ସ୍ଥିର | ମାଗଣା ସ୍ତର + ସଶୁଳ୍କ        | ngrok ଆକାଉଣ୍ଟ୍ + authtoken ଆବଶ୍ୟକ                |
| **Tailscale Funnel**        | ଆପଣଙ୍କ tailnet ମଧ୍ୟରେ ପ୍ରତି ନୋଡ୍ ପାଇଁ ସ୍ଥିର                 | ବ୍ୟକ୍ତିଗତ ବ୍ୟବହାର ପାଇଁ ମାଗଣା | Tailscale ଇନ୍ଷ୍ଟଲେସନ୍ + ଲଗ୍ଇନ୍ + Funnel ACL ଆବଶ୍ୟକ  |

କାର୍ଯ୍ୟାନ୍ୱୟନଗୁଡ଼ିକ `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, ଏବଂ `src/lib/tailscaleTunnel.ts`ରେ ଅଛି। ତିନୋଟିଯାକ ଏକ
ସମାନ ଆକୃତିର `status` ଅବଜେକ୍ଟ୍ ଫେରାଏ, ଯେଉଁଥିରେ `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl`, ଏବଂ `lastError` ଫିଲ୍ଡ୍ ରହିଛି, ଯାହାଦ୍ୱାରା ଡ୍ୟାସ୍ବୋର୍ଡ୍ ସେଗୁଡ଼ିକୁ ଏକସମାନ ଭାବେ ପ୍ରଦର୍ଶନ କରିପାରେ।

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts`, `cloudflared`କୁ ଏକ ଚାଇଲ୍ଡ୍ ପ୍ରୋସେସ୍ ଭାବରେ ଚଲାଏ। ଏହା
ଦୁଇଟି ମୋଡ୍କୁ ସମର୍ଥନ କରେ, ଯେଉଁଥିରୁ ନାମିତ-ଟନେଲ୍ କନ୍ଫିଗ୍ ପ୍ରଦାନ କରାଯାଇଛି କି ନାହିଁ ତାହା ଆଧାରରେ ଗୋଟିଏ ଚୟନ ହୁଏ:

- **କ୍ୱିକ୍ ଟନେଲ୍ (ଡିଫଲ୍ଟ)।** `cloudflared tunnel --url
http://localhost:<apiPort>` ଚଲାଏ ଏବଂ stdoutରୁ ନ୍ୟସ୍ତ `*.trycloudflare.com` URLକୁ
  ପାର୍ସ କରେ। URLଗୁଡ଼ିକ ଅସ୍ଥାୟୀ ଏବଂ ପ୍ରତ୍ୟେକ ପୁନଃଆରମ୍ଭରେ ପରିବର୍ତ୍ତନ ହୁଏ।
- **ନାମିତ ଟନେଲ୍ (ଇଚ୍ଛାଧୀନ)।** ଯେତେବେଳେ `CLOUDFLARED_CONFIG` ଏକ ସ୍ଥାନୀୟ ଭାବରେ ପରିଚାଳିତ
  cloudflared `config.yml`କୁ ସୂଚାଏ, OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run` ଚଲାଏ, ଯାହା ଆପଣଙ୍କୁ ଏକ **ସ୍ଥିର, ନାମିତ ହୋଷ୍ଟନେମ୍** ଦିଏ। କନ୍ଫିଗ୍
  ଟନେଲ୍ UUID, `credentials-file`, ଏବଂ `ingress` ରାଉଟିଂ ପ୍ରଦାନ କରେ, ତେଣୁ କୌଣସି
  `--url` ପାସ୍ କରାଯାଏ ନାହିଁ ଏବଂ କୌଣସି Zero Trust ଡ୍ୟାସ୍ବୋର୍ଡ୍ ଟୋକେନ୍ ଆବଶ୍ୟକ ହୁଏ ନାହିଁ। `run`, କନ୍ଫିଗ୍ର ସମ୍ପୂର୍ଣ୍ଣ
  `credentials-file` ପଥରୁ କ୍ରେଡେନ୍ସିଆଲ୍ ପଢ଼େ — କୌଣସି `cert.pem`
  ଆବଶ୍ୟକ ନାହିଁ (ତାହା କେବଳ ଟନେଲ୍ ଲାଇଫ୍ସାଇକେଲ୍ ପରିଚାଳନା ପାଇଁ ବ୍ୟବହୃତ ହୁଏ)।

ମୁଖ୍ୟ ଆଚରଣଗୁଡ଼ିକ:

- **ସ୍ୱୟଂଚାଳିତ ଇନ୍ଷ୍ଟଲ୍।** ପ୍ରଥମ ବ୍ୟବହାରରେ, OmniRoute ଅଧିକୃତ GitHub ରିଲିଜ୍ରୁ ସର୍ବଶେଷ `cloudflared`
  ବାଇନାରି ଡାଉନ୍ଲୋଡ୍ କରେ (ପରିଚାଳିତ ଇନ୍ଷ୍ଟଲ୍
  `DATA_DIR/cloudflared/` ଅଧୀନରେ ରହେ)। ଡାଉନ୍ଲୋଡ୍ ହୋଇଥିବା ଆସେଟ୍ର SHA256କୁ ନିଷ୍ପାଦନ ପୂର୍ବରୁ
  ରିଲିଜ୍ ମାନିଫେଷ୍ଟ୍ ସହିତ ଯାଞ୍ଚ କରାଯାଏ।
- **ପ୍ରୋସେସ୍ ତଦାରଖ।** cloudflared PID ଏବଂ ନିର୍ଦ୍ଧାରିତ URLକୁ
  `quick-tunnel-state.json`ରେ ସ୍ଥାୟୀ ଭାବେ ସଞ୍ଚୟ କରାଯାଏ, ଯାହାଦ୍ୱାରା ଡ୍ୟାସ୍ବୋର୍ଡ୍ ପୁନଃଲୋଡ୍ ପରେ ମଧ୍ୟ ସ୍ଥିତି ପୁନରୁଦ୍ଧାର କରିପାରେ।

### ନାମିତ ଟନେଲ୍ ସେଟଅପ୍ (ସ୍ଥିର ହୋଷ୍ଟନେମ୍)

1. cloudflared CLI ବ୍ୟବହାର କରି ଏକ ସ୍ଥାନୀୟ ଭାବରେ ପରିଚାଳିତ ଟନେଲ୍ ତିଆରି କରନ୍ତୁ (ଗୋଟିଏ ଥର):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. ଆପଣଙ୍କ ହୋଷ୍ଟନେମ୍କୁ OmniRouteର ସ୍ଥାନୀୟ
   API ପୋର୍ଟ୍ (ଡିଫଲ୍ଟ 20128)କୁ ରାଉଟ୍ କରୁଥିବା ଏକ `~/.cloudflared/config.yml` ଲେଖନ୍ତୁ:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRouteକୁ କନ୍ଫିଗ୍କୁ ସୂଚାଇ ଟନେଲ୍କୁ (ପୁନଃ)ଆରମ୍ଭ କରନ୍ତୁ:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # ଇଚ୍ଛାଧୀନ — OmniRoute ରିପୋର୍ଟ୍ କରୁଥିବା ହୋଷ୍ଟନେମ୍କୁ ଓଭର୍ରାଇଡ୍ କରେ; ନଚେତ୍
   # କନ୍ଫିଗ୍ର ପ୍ରଥମ ingress ନିୟମରୁ ପଢ଼ାଯାଏ:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   କ୍ୱିକ୍ ଟନେଲ୍ ଭଳି ସମାନ ଉପାୟରେ ଟନେଲ୍କୁ ସକ୍ଷମ କରନ୍ତୁ (ନିମ୍ନରେ REST / ଡ୍ୟାସ୍ବୋର୍ଡ୍ / CLI)।
   ଏକ ନାମିତ ଟନେଲ୍ ସଂଗ୍ରହ କରିବା ପାଇଁ କୌଣସି ସାର୍ବଜନୀନ URL ନିର୍ଗତ କରେ ନାହିଁ, ତେଣୁ ପ୍ରସ୍ତୁତି ସ୍ଥିତି
   cloudflaredର ପଞ୍ଜୀକୃତ ଏଜ୍ ସଂଯୋଗରୁ ଚିହ୍ନଟ କରାଯାଏ, ଏବଂ `publicUrl`/`apiUrl`କୁ
   `CLOUDFLARED_HOSTNAME`ରୁ (କିମ୍ବା କନ୍ଫିଗ୍ର ପ୍ରଥମ ingress ହୋଷ୍ଟନେମ୍ରୁ) ରିପୋର୍ଟ୍ କରାଯାଏ।

### REST ମାଧ୍ୟମରେ ସକ୍ଷମ / ଅକ୍ଷମ କରନ୍ତୁ

ଏଣ୍ଡପଏଣ୍ଟ୍ ପୃଥକ `start`/`stop` ପଥ ବଦଳରେ ଏକ `{action: "enable" | "disable"}`
ବଡି ବ୍ୟବହାର କରେ। ପରିଚାଳନା ପ୍ରମାଣୀକରଣ (ଆଡ୍ମିନ୍ ସେସନ୍ କିମ୍ବା ଆଡ୍ମିନ୍ API କି)
ଆବଶ୍ୟକ।

```bash
# ସକ୍ଷମ କରନ୍ତୁ
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# ସ୍ଥିତି
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# ଅକ୍ଷମ କରନ୍ତୁ
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

କିମ୍ବା ଡ୍ୟାସ୍ବୋର୍ଡ୍ ମାଧ୍ୟମରେ: **Settings → Tunnels → Cloudflare**।

### ଇଚ୍ଛାଧୀନ env vars

| ଭେରିଏବଲ୍                                               | ଉଦ୍ଦେଶ୍ୟ                                                                                                                                                  |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | ବାଇନାରୀ ପଥକୁ ଓଭରରାଇଡ୍ କରେ। ଏହା ସେଟ୍ ହୋଇଥିଲେ ଏବଂ ବୈଧ ଥିଲେ, OmniRoute ଡାଉନଲୋଡ୍ କରିବା ପରିବର୍ତ୍ତେ ଏହାକୁ ବ୍ୟବହାର କରେ।                                                    |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | ପରିବହନ ପ୍ରୋଟୋକଲ୍ (ଡିଫଲ୍ଟ `http2`; `quic`, `auto` ମଧ୍ୟ ସମର୍ଥିତ)।                                                                                                 |
| `CLOUDFLARED_CONFIG`                                 | ସ୍ଥାନୀୟ ଭାବେ ପରିଚାଳିତ cloudflared `config.yml`ର ପଥ। ଏହା ସେଟ୍ ଥିଲେ, OmniRoute ଏକ ଦ୍ରୁତ ଟନେଲ୍ ପରିବର୍ତ୍ତେ ଏକ **ନାମିତ/ସ୍ଥାୟୀ** ଟନେଲ୍ (`tunnel --config <path> run`) ଚଲାଏ। |
| `CLOUDFLARED_HOSTNAME`                               | ନାମିତ ଟନେଲ୍ର ରିପୋର୍ଟ କରାଯାଇଥିବା ସାର୍ବଜନୀନ ହୋଷ୍ଟନାମ୍କୁ ଓଭରରାଇଡ୍ କରେ (ଯଥା `ai.example.com`)। ସେଟ୍ ନଥିଲେ, କନଫିଗ୍ର ପ୍ରଥମ `ingress` ହୋଷ୍ଟନାମ୍ରୁ ପଢ଼େ।                           |

## 2. ngrok

`src/lib/ngrokTunnel.ts` ବ୍ୟବହାର କରେ।**`@ngrok/ngrok` SDK** (ପ୍ରକ୍ରିୟା, କ z ଣସି CLI ସବ୍ ପ୍ରୋସେସ୍ ନାହିଁ)। ଦେଶୀ ମଡ୍ୟୁଲ୍ ପ୍ରଥମ ଆରମ୍ଭରେ ଅଳସୁଆ ଭାବରେ ଆମଦାନୀ ହୁଏ ତେଣୁ ପୂର୍ବ ନିର୍ମିତ ବାଇନାରୀ ବିନା ପ୍ଲାଟଫର୍ମଗୁଡିକ ବୁଟ୍ ସମୟରେ ଆପ୍ ଭାଙ୍ଗେ ନାହିଁ।

### ପ୍ରାଥମିକତା

1. <https://ngrok.com> ରେ ସାଇନ୍ ଅପ୍ କରନ୍ତୁ।
2. ngrok ଡ୍ୟାସବୋର୍ଡରୁ ଆପଣଙ୍କର ଅଟ୍ଟୋକେନ୍ କପି କରନ୍ତୁ।
3. ଏହା ମାଧ୍ୟମରେ ପ୍ରଦାନ କରନ୍ତୁ:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, କିମ୍ବା
   - ଡ୍ୟାସବୋର୍ଡ:** ସେଟିଙ୍ଗ୍ → ଟନେଲ୍ → ngrok** , କିମ୍ବା
   - REST ଶରୀର (ଗୋଟିଏ-ସଟ): `{"action":"enable","authToken":"<token>"}`, କେବଳ ଏହି ମେସିନ୍ କିମ୍ବା ଏହାର ସ୍ଥାନୀୟ ନେଟୱାର୍କରୁ ଗ୍ରହଣ କରାଯାଇଛି (ଲୁପ୍ ବ୍ୟାକ୍ କିମ୍ବା ବ୍ୟକ୍ତିଗତ LAN, କେବେ ବି ଓଲଟା ପ୍ରକ୍ସି ମାଧ୍ୟମରେ)। ଏକ ସୁଦୂର ଡ୍ୟାସବୋର୍ଡ ସର୍ଭରର `NGROK_AUTHTOKEN` ସହିତ ଟନେଲକୁ ସକ୍ଷମ କରିଥାଏ।

ଯଦି ଉଭୟ ବିନ୍ୟାସ ହୋଇନାହିଁ, ସ୍ଥିତି `phase: "needs_auth"` ଫେରସ୍ତ କରେ।

### REST ମାଧ୍ୟମରେ ସକ୍ଷମ / ଅକ୍ଷମ କରନ୍ତୁ।

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

ପ୍ରତିକ୍ରିୟାରେ ନ୍ୟସ୍ତ ହୋଇଥିବା `publicUrl` ଅନ୍ତର୍ଭୁକ୍ତ (ଯଥା `https://abcd-1234.ngrok-free.app`)। କଷ୍ଟମ୍ ଡୋମେନ୍, ଅଞ୍ଚଳ, ଏବଂ ନୀତି ନିୟମ ନିଶ୍ଚିତ ଭାବରେ ngrok ଡ୍ୟାସବୋର୍ଡରେ ବିନ୍ୟାସିତ ହେବା ଉଚିତ — OmniRoute ନିଜେ କେବଳ ସ୍ଥାନୀୟ ଲକ୍ଷ୍ୟ URL କୁ SDK କୁ ପଠାଇଥାଏ।

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` ସ୍ଥାନୀୟ API ପୋର୍ଟ ମାଧ୍ୟମରେ ଏକ୍ସପୋଜର୍ କରିବାକୁ `tailscale` CLI ସିଷ୍ଟମ୍ ଅର୍କେଷ୍ଟ୍ରେଟ୍ କରେ।** ଫନେଲ୍।** (ସେବା ପାଇଁTailscale ର ସର୍ବସାଧାରଣ-ଇଣ୍ଟରନେଟ୍ ଇଗ୍ରେସ୍)। ଏହା ସମ୍ପୂର୍ଣ୍ଣ ଜୀବନଚକ୍ରକୁ ସମର୍ଥନ କରେ: ସଂସ୍ଥାପନ, ଲଗଇନ୍, ଡେମନ୍ ଆରମ୍ଭ, ସକ୍ଷମ, ଅକ୍ଷମ।

କାର୍ଯ୍ୟକାରିତା `tailscale funnel --bg <port>` (ପୃଷ୍ଠଭୂମି ମୋଡ୍) କୁ ଆହ୍ .ାନ କରେ। ଜନସାଧାରଣ URL `https://<machine>.<tailnet>.ts.net/` ଆକୃତି ଅଛି।

### ପ୍ରାଥମିକତା

1. Tailscale ସଂସ୍ଥାପନ କରନ୍ତୁ (କିମ୍ବା OmniRoute ଏହାକୁ — କରିବାକୁ ଦିଅନ୍ତୁ ନିମ୍ନରେ `install` ଶେଷ ପଏଣ୍ଟ ଦେଖନ୍ତୁ)।
2. ସାଇନ୍ ଇନ୍ କରନ୍ତୁ (`tailscale login` କିମ୍ବା OmniRoute ର `login` ଶେଷ ପଏଣ୍ଟ ମାଧ୍ୟମରେ)।
3. Tailscale ଆଡମିନ କନସୋଲରେ ଆପଣଙ୍କ ଟେଲନେଟ ପାଇଁ ଫନେଲ ସକ୍ଷମ କରନ୍ତୁ:
   <https://login.tailscale.com/admin/settings/features>.

Linux ଏବଂ macOS ରେ ଡେମନ୍ (`tailscaled`) ନିୟନ୍ତ୍ରଣ କରିବାକୁ `sudo` ଆବଶ୍ୟକ କରେ। POST ଏଣ୍ଡପଏଣ୍ଟଗୁଡିକ ଏକ ଇଚ୍ଛାଧୀନ `sudoPassword` ଫିଲ୍ଡ ଗ୍ରହଣ କରେ ଯାହା କଲ୍ ଅବଧି ପାଇଁ OmniRoute ର MITM ପାସୱାର୍ଡ କ୍ୟାଚ୍ (`getCachedPassword` / `setCachedPassword`) କୁ ପଠାଯାଏ। Windows `C:\Program Files\Tailscale\tailscale.exe` ରେ ଡିଫଲ୍ଟ ସେବା ସଂସ୍ଥାପନ ବ୍ୟବହାର କରେ।

### କ’ଣ ସକ୍ଷମ ଏବଂ ପରିବର୍ତ୍ତନ ବନ୍ଦ କର।

OmniRoute Tailscale ରେ ଗୋଟିଏ ଏଣ୍ଟ୍ରି ପରିଚାଳନା କରେ: `/` ପୋର୍ଟ 443 ରେ, ନିଜ API ପୋର୍ଟକୁ ସୂଚାଇଥାଏ।

**ସକ୍ଷମ କରନ୍ତୁ।** ସେହି ଏଣ୍ଟ୍ରି ଖୋଲିବ। ଯେତେବେଳେ ପୋର୍ଟ 443 ଅନ୍ୟ Tailscale ଏଣ୍ଟ୍ରି ଦ୍ୱାରା ବ୍ୟବହାର ହୋଇସାରିଛି, କିମ୍ବା ଯେତେବେଳେ ସାମ୍ପ୍ରତିକ ଏଣ୍ଟ୍ରିଗୁଡିକ ପ read ିହେବ ନାହିଁ, ଏହା `409` କାରଣ ସହିତ ଉତ୍ତର ଦେଇଥାଏ ଏବଂ କିଛି ପରିବର୍ତ୍ତନ କରେ ନାହିଁ।

**ବନ୍ଦ କର।** ସେହି ଏଣ୍ଟ୍ରି ବନ୍ଦ କରେ, ତାପରେ ଏହାକୁ ନିଶ୍ଚିତ କରିବା ପାଇଁ ପୁନର୍ବାର ଏଣ୍ଟ୍ରିଗୁଡ଼ିକୁ ପ read େ। ଯଦି ତାହା ନିଶ୍ଚିତ ହୋଇପାରିବ ନାହିଁ, ଏହା `500` ଉତ୍ତର ଦେଇଥାଏ, ଟନେଲ୍ ସକ୍ଷମ ଭାବରେ ଚିହ୍ନିତ ରହିଥାଏ, ଏବଂ ଆପଣ `tailscale funnel status` ସହିତ ରାଜ୍ୟ ଯାଞ୍ଚ କରିପାରିବେ। ଉତ୍ତରର ଆଉ ଦୁଇଟି କ୍ଷେତ୍ର ଅଛି:

| କ୍ଷେତ୍ର    | ମୂଲ୍ୟ              | ଅର୍ଥ                                                                              |
| -------- | ---------------- | -------------------------------------------------------------------------------- |
| `funnel` | `closed`         | ଫନେଲ୍ ବନ୍ଦ ଅଛି।                                                                     |
| `funnel` | `closed_port`    | ଫନେଲ୍ ବନ୍ଦ ଅଛି, ଏବଂ ଫନେଲ୍ ବର୍ତ୍ତମାନ ପୁରା ପୋର୍ଟ 443 ପାଇଁ ବନ୍ଦ ଅଛି।                           |
| `funnel` | `open_elsewhere` | OmniRoute ର ଏଣ୍ଟ୍ରି ବନ୍ଦ ଅଛି, କିନ୍ତୁ ଅନ୍ୟଟି ପୋର୍ଟ 443 କୁ ଖୋଲା ରଖେ।                           |
| `daemon` | `stopped`        | OmniRoute `tailscaled` ଆରମ୍ଭ କରିଥିଲା, ଏବଂ ଏହା ସମାପ୍ତ ହେଲା।                           |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` ଆରମ୍ଭ କରିନଥିଲା, ତେଣୁ ଏହା ଚାଲୁ ରହିଥାଏ।                           |
| `daemon` | `needs_password` | OmniRoute `tailscaled` ଆରମ୍ଭ କଲା, କିନ୍ତୁ ଏହାକୁ ବନ୍ଦ କରିବା ପାଇଁ `sudoPassword` ଆବଶ୍ୟକ କରେ। |
| `daemon` | `unverified`     | ଏହା ନିଶ୍ଚିତ ନୁହେଁ ଯେ OmniRoute `tailscaled` ଆରମ୍ଭ କରିଛି, କିମ୍ବା ଏହା ସମାପ୍ତ ହୋଇଛି।            |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` ଆରମ୍ଭ କଲା, କିନ୍ତୁ ଏହା ମାଧ୍ୟମରେ ଅନ୍ୟ କିଛି ପରିବେଷଣ କରାଯାଏ।           |

Windows ରେ, Tailscale ହେଉଛି ପୁରା ଯନ୍ତ୍ରର ଏକ ସେବା ଏବଂ OmniRoute ଏହାକୁ କେବେବି ବନ୍ଦ କରେ ନାହିଁ।

### REST ଶେଷ ବିନ୍ଦୁ।

Tailscale ଅନ୍ୟ ବ୍ୟାକେଣ୍ଡ ଅପେକ୍ଷା ଏକ ସମୃଦ୍ଧ ପୃଷ୍ଠ ଅଛି କାରଣ ସ୍ଥାପନ, ଲଗଇନ୍, ଡେମନ୍, ଏବଂ ଟନେଲ୍ ଅଲଗା ଚିନ୍ତା।

| ଶେଷ ପଏଣ୍ଟ।                             | ପଦ୍ଧତି   | ଉଦ୍ଦେଶ୍ୟ                                                        |
| ------------------------------------- | ------ | ------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | ଏକତ୍ରିତ ଟନେଲ୍ ସ୍ଥିତି (`phase`, `tunnelUrl`, `apiUrl`, ଇତ୍ୟାଦି)        |
| `/api/tunnels/tailscale/check`        | `GET`  | ନିମ୍ନ ସ୍ତରର ଯାଞ୍ଚ: ସଂସ୍ଥାପିତ? ଲଗ୍ ଇନ୍ କରିଛନ୍ତି କି? ଡେମନ୍ ଚାଲୁଛି?             |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale (SSE- ଷ୍ଟ୍ରିମିଡ୍ ପ୍ରଗତି ଇଭେଣ୍ଟ) — Linux/macOS ସଂସ୍ଥାପନ କରନ୍ତୁ। |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOS ରେ `tailscaled` ଆରମ୍ଭ କରନ୍ତୁ।                        |
| `/api/tunnels/tailscale/login`        | `POST` | ଲଗଇନ୍ ପ୍ରବାହ ଆରମ୍ଭ କରନ୍ତୁ; ଏକ ବ୍ରାଉଜରରେ ଖୋଲିବାକୁ `authUrl` ରିଟର୍ନ କରେ।  |
| `/api/tunnels/tailscale/enable`       | `POST` | API ପୋର୍ଟ ପାଇଁ ଫନେଲ୍ ଆରମ୍ଭ କରନ୍ତୁ।                                  |
| `/api/tunnels/tailscale/disable`      | `POST` | ଫନେଲ୍ ବନ୍ଦ କରନ୍ତୁ।                                                |

ସମସ୍ତ Tailscale ଶେଷ ପଏଣ୍ଟଗୁଡିକ ପରିଚାଳନା auth ଆବଶ୍ୟକ କରେ ( `routeUtils.ts :: requireTailscaleAuth` ଦେଖନ୍ତୁ)।

ଉଦାହରଣ ସକ୍ଷମ:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

ଯଦି ଆଡମିନ୍ କନସୋଲରେ ଫନେଲ୍ ସକ୍ଷମ ନୁହେଁ, ପ୍ରତିକ୍ରିୟାରେ `funnelNotEnabled: true` ପ୍ଲସ୍ ଏବଂ ଏକ ବ୍ରାଉଜରରେ ଖୋଲିବାକୁ `enableUrl` ଅନ୍ତର୍ଭୁକ୍ତ।

### ବ tion କଳ୍ପିକ env vars

| ଭେରିଏବଲ୍          | ଉଦ୍ଦେଶ୍ୟ                              |
| --------------- | ----------------------------------- |
| `TAILSCALE_BIN` | `tailscale` ବାଇନାରୀ ପଥକୁ ନବଲିଖନ କରନ୍ତୁ। |

## ଶେଷ ପଏଣ୍ଟ ସାରାଂଶ

| ଶେଷ ପଏଣ୍ଟ।                             | ପଦ୍ଧତି   | ଶରୀର                                | Auth    |
| ------------------------------------- | ------ | ----------------------------------- | ------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | ପରିଚାଳନା |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | ପରିଚାଳନା |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | ପରିଚାଳନା |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | ପରିଚାଳନା |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | ପରିଚାଳନା |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | ପରିଚାଳନା |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | ପରିଚାଳନା |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | ପରିଚାଳନା |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | ପରିଚାଳନା |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | ପରିଚାଳନା |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | ପରିଚାଳନା |

କ central ଣସି କେନ୍ଦ୍ରୀୟ `/api/settings/tunnels` endpoint — ନାହିଁ ପ୍ରତ୍ୟେକ ବ୍ୟାକେଣ୍ଡ ସ୍ୱାଧୀନ।

ngrok `POST` ଶରୀରରେ ଏକ `authToken` କେବଳ ଲୁପବ୍ୟାକ୍ କିମ୍ବା ବ୍ୟକ୍ତିଗତ LAN ରୁ ଗ୍ରହଣ କରେ। ଏକ ରିମୋଟ୍ କଲର୍ `403` ପାଇଥାଏ ଏବଂ ସର୍ଭରର `NGROK_AUTHTOKEN` ସହିତ ଟନେଲ୍ ସକ୍ଷମ କରିଥାଏ।

## OAuth କଲ୍ବ୍ୟାକ୍ ବିଚାରଣୀୟ ବିଷୟ

ଆପଣ ଏକ ଟନେଲ୍ ମାଧ୍ୟମରେ OmniRouteକୁ ପ୍ରକାଶ କଲେ, ଡ୍ୟାସ୍ବୋର୍ଡ ଏବଂ OAuth ପ୍ରବାହଗୁଡ଼ିକୁ
`localhost` ନୁହେଁ, **ସାର୍ବଜନୀନ** ହୋଷ୍ଟନାମ ଆଧାରରେ କଲ୍ବ୍ୟାକ୍ URL ନିର୍ମାଣ କରିବାକୁ
ହେବ। ନଚେତ୍, OAuth ପ୍ରଦାନକାରୀ ବ୍ୟବହାରକାରୀଙ୍କୁ ଏପରି ଏକ URLକୁ ପୁନଃନିର୍ଦ୍ଦେଶିତ କରେ
ଯେଉଁଥିରେ ତାହାର ସର୍ଭରଗୁଡ଼ିକ ପହଞ୍ଚିପାରିବେ ନାହିଁ, ଏବଂ ହ୍ୟାଣ୍ଡସେକ୍ ବିଫଳ ହୁଏ।

ଡ୍ୟାସ୍ବୋର୍ଡ ସମ୍ପାଦନା ଏବଂ ସେଟିଂସ୍ ସଞ୍ଚୟ ପାଇଁ ଟନେଲ୍ ହୋଷ୍ଟନାମକୁ
`NEXT_PUBLIC_BASE_URL`ରେ ସ୍ଥିର କରିବା ଆବଶ୍ୟକ ନାହିଁ। ପ୍ରାମାଣିକୃତ ଡ୍ୟାସ୍ବୋର୍ଡ
ଏକ ସେସନ୍-ବାଉଣ୍ଡ CSRF ଟୋକନ୍ ସହିତ ସମାନ-ଉତ୍ସର ଅସୁରକ୍ଷିତ ଅନୁରୋଧ ପଠାଏ,
ତେଣୁ ଲଗ୍ଇନ୍ କରିବା ପରେ ଅସ୍ଥାୟୀ Cloudflare Quick Tunnel ହୋଷ୍ଟଗୁଡ଼ିକୁ ମଧ୍ୟ
ସାଧାରଣ UI ପରିଚାଳନା ପାଇଁ ବ୍ୟବହାର କରାଯାଇପାରିବ।

ସେଟ୍ କରନ୍ତୁ:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

ଏବଂ OAuth ଆରମ୍ଭ କରିବା ପୂର୍ବରୁ OmniRouteକୁ ପୁନଃଚାଳୁ କରନ୍ତୁ। ଅସ୍ଥାୟୀ
Cloudflare Quick Tunnels ପାଇଁ ପ୍ରତ୍ୟେକ ପୁନଃଚାଳନ ପରେ URL ପରିବର୍ତ୍ତିତ ହୁଏ,
ତେଣୁ ପ୍ରଡକ୍ସନ୍ OAuth ବ୍ୟବହାର ପାଇଁ ସଂରକ୍ଷିତ ଡୋମେନ୍ ସହିତ ngrok କିମ୍ବା
Tailscale Funnelକୁ ପ୍ରାଧାନ୍ୟ ଦିଅନ୍ତୁ।

## ସ୍ୱାସ୍ଥ୍ୟ ଏବଂ ନିରୀକ୍ଷଣ

ଡ୍ୟାସ୍ବୋର୍ଡ **Settings → Tunnels** ଅଧୀନରେ ଟନେଲ୍ର ସ୍ଥିତି ଦେଖାଏ:

- ସକ୍ରିୟ ବ୍ୟାକଏଣ୍ଡ(ଗୁଡ଼ିକ) ଏବଂ ବର୍ତ୍ତମାନର `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`)।
- ବର୍ତ୍ତମାନର ସାର୍ବଜନୀନ URL ଏବଂ ତାହାରୁ ପ୍ରାପ୍ତ API URL (`<publicUrl>/v1`)।
- ଟନେଲ୍ ଯେଉଁ ସ୍ଥାନୀୟ ଲକ୍ଷ୍ୟ URLକୁ ଅନୁରୋଧ ଅଗ୍ରସର କରୁଛି।
- ଶେଷ ତ୍ରୁଟି ସନ୍ଦେଶ, ଯଦି କିଛି ଥାଏ।

ପ୍ରୋଗ୍ରାମାଟିକ୍ ନିରୀକ୍ଷଣ ପାଇଁ ପ୍ରତ୍ୟେକ ବ୍ୟାକଏଣ୍ଡର `GET` ଏଣ୍ଡପଏଣ୍ଟକୁ ନିୟମିତ
ପୋଲ୍ କରନ୍ତୁ। ଏକାସାଙ୍ଗରେ ଏକାଧିକ ବ୍ୟାକଏଣ୍ଡ ଚଲାଇବା ଅନୁମୋଦିତ; OmniRoute
ପ୍ରତ୍ୟେକକୁ ସ୍ୱାଧୀନ ଭାବେ ଟ୍ରାକ୍ କରିବ।

## ତ୍ରୁଟି ନିବାରଣ

### "କ୍ଲାଉଡ୍ ଫ୍ଲେଡ୍ ବାଇନାରୀ ମିଳିଲା ନାହିଁ"

OmniRoute ପ୍ରଥମ ବ୍ୟବହାରରେ ଅଟୋ-ଇନଷ୍ଟଲ୍ କରିବାକୁ ଚେଷ୍ଟା କରେ। ଯଦି ସଂସ୍ଥାପନ ଅବରୋଧିତ ହୋଇଛି (ସୀମିତ ନେଟୱାର୍କ, GitHub ପ୍ରବେଶ ନାହିଁ), `cloudflared` ମାନୁଆଲୀ ଡାଉନଲୋଡ୍ କରନ୍ତୁ।
<https://github.com/cloudflare/cloudflared/releases> ଏବଂ ସେଟ୍।
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: authtoken ଆବଶ୍ୟକ"

`phase: "needs_auth"` ଅର୍ଥ କ aut ଣସି ଅଟ୍ଟୋକେନ୍ ମିଳିଲା ନାହିଁ। `.env` ରେ `NGROK_AUTHTOKEN` ସେଟ୍ କରନ୍ତୁ, ଏହାକୁ ଡ୍ୟାସବୋର୍ଡ ମାଧ୍ୟମରେ ବିନ୍ୟାସ କରନ୍ତୁ, କିମ୍ବା, ଏହି ମେସିନ କିମ୍ବା ଏହାର ସ୍ଥାନୀୟ ନେଟୱାର୍କରୁ, POST ଶରୀରରେ `authToken` ପାସ୍ କରନ୍ତୁ।

### "ଟେଲ୍ସ୍କେଲ୍: ଫନେଲ୍ ସକ୍ଷମ ନୁହେଁ"

ଯେତେବେଳେ ସକ୍ଷମ ପ୍ରତିକ୍ରିୟାରେ `funnelNotEnabled: true` ଅନ୍ତର୍ଭୂକ୍ତ ହୁଏ, ଫନେଲ ଆପଣଙ୍କ ଟେଲନେଟ ପାଇଁ ଅକ୍ଷମ ହୋଇଥାଏ। ଫେରସ୍ତ ହୋଇଥିବା `enableUrl` (କିମ୍ବା ଆଡମିନି କନସୋଲ୍ ବ feature ଶିଷ୍ଟ୍ୟ ପୃଷ୍ଠା) ଖୋଲନ୍ତୁ ଏବଂ ଫନେଲ୍ ଟୋଗଲ୍ କରନ୍ତୁ।

### "ପୋର୍ଟ 443 ଅନ୍ୟ ଏକ Tailscale ଏଣ୍ଟ୍ରି ଦ୍ୱାରା ବ୍ୟବହାର ହୋଇସାରିଛି।"

ପୋର୍ଟ 443 କ’ଣ ବ୍ୟବହାର କରେ ତାହା ଦେଖିବା ପାଇଁ `tailscale serve status` ଚଲାନ୍ତୁ। ସେହି ପ୍ରବେଶକୁ ଅନ୍ୟ ପୋର୍ଟକୁ ଘୁଞ୍ଚାନ୍ତୁ କିମ୍ବା ଏହାକୁ ବନ୍ଦ କରନ୍ତୁ, ତାପରେ ପୁନର୍ବାର ଫନେଲକୁ ସକ୍ଷମ କରନ୍ତୁ।

### ଟନେଲ୍ URL ପରିବର୍ତ୍ତନ ବ୍ରେକ୍ OAuth

ଏକ ସଂରକ୍ଷିତ ଡୋମେନ୍ କିମ୍ବା Tailscale Funnel ସହିତ ngrok ବ୍ୟବହାର କରନ୍ତୁ (ଉଭୟ ନୋଡ୍ ସ୍ଥିର)। Cloudflare ଦ୍ରୁତ ଟନେଲଗୁଡିକ ଡିଜାଇନ୍ ଦ୍ ep ାରା ଏଫେମେରାଲ୍ ଏବଂ ଦୀର୍ଘସ୍ଥାୟୀ OAuth କଲବ୍ୟାକ୍ ପାଇଁ ସୁପାରିଶ କରାଯାଏ ନାହିଁ।

### Tailscale ପାଇଁ Linux/macOS ରେ ଅନୁମତି ପ୍ରତ୍ୟାଖ୍ୟାନ।

`tailscaled` ମୂଳ ଆବଶ୍ୟକ କରେ। ସମ୍ପୃକ୍ତ POST ଶେଷ ପଏଣ୍ଟକୁ `sudoPassword` ପ୍ରଦାନ କରନ୍ତୁ, କିମ୍ବା ନିଜେ ଡେମନ୍ ଚଲାନ୍ତୁ (`sudo systemctl start tailscaled`)।

## ଏହା ମଧ୍ୟ ଦେଖନ୍ତୁ

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — ଆଉଟ୍ବାଉଣ୍ଡ ପ୍ରକ୍ସି (1proxy, SOCKS5, HTTP) ଦ୍ୱାରା
  ନିର୍ଗମନ ଟ୍ରାଫିକ୍।
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` ସମେତ
  ପରିବେଶ ଭେରିଏବଲ୍ଗୁଡ଼ିକର ସମ୍ପୂର୍ଣ୍ଣ ତାଲିକା।
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — ସ୍ଥିର ସାର୍ବଜନୀନ ହୋଷ୍ଟିଂ ପାଇଁ ଟନେଲିଂର
  ବିକଳ୍ପଗୁଡ଼ିକ।
- ଉତ୍ସ: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`।
