# Tunnels Guide (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **የእውነት ምንጭ፡-** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute የአካባቢ አገልጋዩን (`http://localhost:20128`) ለህዝብ በይነመረብ በሶስት መሿለኪያ ጀርባ ማጋለጥ ይችላል። ይህ ለሚከተሉት ይጠቅማል፡

- OAuth ከደመና አቅራቢዎች (Antigravity፣ Gemini፣ Cursor) የሚመለሱ ጥሪዎች በይፋ ሊደረስ የሚችል ማዘዋወር URL ያስፈልጋቸዋል።
- VM ሳትጠቀም የአካባቢህን ምሳሌ ከቡድን አጋሮች ጋር ማጋራት።
- የሞባይል፣ የርቀት ወይም የኔትወርክ ሙከራ።

ሦስቱም የኋላ ክፍሎች የሚተዳደሩት በሂደት ላይ ነው — OmniRoute starts/stops የስር ሁለትዮሽ ወይም SDK ከዳሽቦርድ ወይም REST API። ምንም የተገላቢጦሽ ተኪ ወይም ስርዓት ያለው ማዋቀር አያስፈልግም።

## የባክኤንዶች አጭር መግለጫ

| ባክኤንድ                       | ቋሚነት                                      | ወጪ               | ማዋቀር                                      |
| --------------------------- | ----------------------------------------- | ---------------- | ----------------------------------------- |
| **Cloudflare Quick Tunnel** | ጊዜያዊ (በእያንዳንዱ ዳግም ማስጀመር URL ይለወጣል)        | ነፃ               | ምንም — `cloudflared`ን በራስ-ሰር ይጭናል          |
| **ngrok**                   | የሚከፈልበት ዕቅድ ወይም ቋሚ ዶሜይን እስከተዋቀረ ድረስ የተረጋጋ | ነፃ ደረጃ + የሚከፈልበት | የngrok መለያ + authtoken ያስፈልጋል             |
| **Tailscale Funnel**        | በእርስዎ tailnet ውስጥ በእያንዳንዱ ኖድ የተረጋጋ        | ለግል አጠቃቀም ነፃ     | የTailscale ጭነት + መግባት + Funnel ACL ያስፈልጋል |

አተገባበሮቹ በ`src/lib/cloudflaredTunnel.ts`፣
`src/lib/ngrokTunnel.ts` እና `src/lib/tailscaleTunnel.ts` ውስጥ ይገኛሉ። ሦስቱም `phase`፣ `running`፣ `publicUrl`፣ `apiUrl`፣
`targetUrl` እና `lastError` መስኮች ያሉት ተመሳሳይ ቅርጽ ያለው `status` ኦብጀክት ይመልሳሉ፤ ስለዚህ ዳሽቦርዱ በአንድ ወጥ መንገድ ሊያሳያቸው ይችላል።

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` `cloudflared`ን እንደ ልጅ ሂደት ያስኬዳል። የተሰየመ-ቱነል ውቅር መቅረቡ ወይም አለመቅረቡ በሚወስነው
ሁለት ሁነታዎችን ይደግፋል፦

- **ፈጣን ቱነል (ነባሪ)።** `cloudflared tunnel --url
http://localhost:<apiPort>`ን ያስኬዳል እና የተመደበውን `*.trycloudflare.com` URL
  ከstdout ይተነትናል። URL-ዎቹ ጊዜያዊ ሲሆኑ በእያንዳንዱ ዳግም ማስጀመር ይለወጣሉ።
- **የተሰየመ ቱነል (በምርጫ)።** `CLOUDFLARED_CONFIG` በአካባቢው ወደሚተዳደር
  የcloudflared `config.yml` ሲያመለክት፣ OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run`ን ያስኬዳል፤ ይህም **የተረጋጋ፣ የተሰየመ የአስተናጋጅ ስም** ይሰጥዎታል። ውቅሩ
  የቱነሉን UUID፣ `credentials-file` እና `ingress` ማዘዋወር ያቀርባል፤ ስለዚህ
  `--url` አይተላለፍም እና የZero Trust ዳሽቦርድ ቶከን አያስፈልግም። `run`
  ማረጋገጫዎችን ከውቅሩ ፍጹም የ`credentials-file` ዱካ ያነባል — `cert.pem`
  አያስፈልግም (ይህ ለቱነል የሕይወት ዑደት አስተዳደር ብቻ ጥቅም ላይ ይውላል)።

ቁልፍ ባህሪያት፦

- **በራስ-ሰር መጫን።** በመጀመሪያ አጠቃቀም፣ OmniRoute የቅርብ ጊዜውን `cloudflared`
  ባይነሪ ከይፋዊው GitHub releases ያወርዳል (የሚተዳደረው ጭነት በ
  `DATA_DIR/cloudflared/` ስር ይገኛል)። የወረደው ንብረት SHA256 ከመፈጸሙ በፊት ከrelease manifest ጋር ይረጋገጣል።
- **የሂደት ክትትል።** የcloudflared PID እና የተፈታው URL በ
  `quick-tunnel-state.json` ውስጥ በቋሚነት ይቀመጣሉ፤ ይህም ዳሽቦርዱ ከዳግም ጭነቶች በኋላ ሁኔታውን እንዲቀጥል ያስችለዋል።

### የተሰየመ ቱነል ማዋቀር (የተረጋጋ የአስተናጋጅ ስም)

1. በcloudflared CLI በአካባቢው የሚተዳደር ቱነል ይፍጠሩ (አንድ ጊዜ ብቻ)፦

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. የአስተናጋጅ ስምዎን ወደ OmniRoute የአካባቢ API ወደብ (ነባሪ 20128) የሚያዘዋውር
   `~/.cloudflared/config.yml` ይጻፉ፦

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRouteን ወደ ውቅሩ ያመልክቱ እና ቱነሉን (ዳግም) ያስጀምሩ፦

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # አማራጭ — OmniRoute የሚዘግበውን የአስተናጋጅ ስም ይተካል፤ አለበለዚያ ከውቅሩ
   # የመጀመሪያ ingress ደንብ ይነበባል፦
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   ቱነሉን እንደ ፈጣን ቱነል በተመሳሳይ መንገድ ያንቁት (ከታች REST / ዳሽቦርድ / CLI)።
   የተሰየመ ቱነል ለማውጣት የሚታሰስ ሕዝባዊ URL አያመነጭም፤ ስለዚህ ዝግጁነት የሚለየው
   ከcloudflared የተመዘገበ የedge ግንኙነት ሲሆን፣ `publicUrl`/`apiUrl`
   ከ`CLOUDFLARED_HOSTNAME` (ወይም ከውቅሩ የመጀመሪያ ingress የአስተናጋጅ ስም) ይዘገባሉ።

### በREST በኩል ማንቃት / ማሰናከል

endpoint-ው የተለያዩ `start`/`stop` ዱካዎችን ሳይሆን `{action: "enable" | "disable"}` body ይጠቀማል።
የአስተዳደር ማረጋገጫ (የአስተዳዳሪ ክፍለ ጊዜ ወይም የአስተዳዳሪ API ቁልፍ) ያስፈልጋል።

```bash
# አንቃ
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# ሁኔታ
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# አሰናክል
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

ወይም በዳሽቦርዱ በኩል፦ **ቅንብሮች → ቱነሎች → Cloudflare**።

### አማራጭ env vars

| ተለዋዋጭ                                                | ዓላማ                                                                                                                                  |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | የሁለትዮሽ ፋይሉን ዱካ ይተካል። ከተዋቀረ እና ትክክለኛ ከሆነ፣ OmniRoute ከማውረድ ይልቅ ይህንን ይጠቀማል።                                                             |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | የማጓጓዣ ፕሮቶኮል (ነባሪው `http2`፤ `quic` እና `auto` እንዲሁም ይደገፋሉ)።                                                                            |
| `CLOUDFLARED_CONFIG`                                 | በአካባቢው የሚተዳደር የcloudflared `config.yml` ዱካ። ሲዋቀር፣ OmniRoute ፈጣን ቱነል ከማስኬድ ይልቅ **የተሰየመ/ቋሚ** ቱነል (`tunnel --config <path> run`) ያስኬዳል። |
| `CLOUDFLARED_HOSTNAME`                               | በተሰየመው ቱነል ሪፖርት የሚደረገውን ይፋዊ የአስተናጋጅ ስም ይተካል (ለምሳሌ `ai.example.com`)። ካልተዋቀረ፣ ከውቅሩ የመጀመሪያ `ingress` የአስተናጋጅ ስም ይነበባል።                 |

## 2. ngrok

`src/lib/ngrokTunnel.ts` ይጠቀማል**`@ngrok/ngrok` SDK** (በሂደት ላይ፣ ምንም CLI ንዑስ ሂደት የለም)። ቤተኛ ሞጁሉ በመጀመሪያ ጅምር ላይ በስንፍና ነው የሚመጣው ስለዚህ ቀደም ብለው የተገነቡ ሁለትዮሽዎች የሌላቸው መድረኮች በሚነሳበት ጊዜ መተግበሪያውን እንዳያበላሹት ነው።

### ቅድመ-ሁኔታዎች

1. <https://ngrok.com> ላይ ይመዝገቡ።
2. ማረጋገጫዎን ከ ngrok ዳሽቦርድ ይቅዱ።
3. በሁለቱም በኩል ያቅርቡ:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ወይም
   - ዳሽቦርድ፡** ቅንብሮች → Tunnels → ngrok** , ወይም
   - REST አካል (አንድ-ምት) `{"action":"enable","authToken":"<token>"}`፣ ከዚህ ማሽን ወይም ከአካባቢው አውታረመረብ (loopback or private LAN፣ በጭራሽ በተገላቢጦሽ ፕሮክሲ በኩል) ተቀባይነት ያለው። የርቀት ዳሽቦርድ ዋሻውን ከአገልጋዩ `NGROK_AUTHTOKEN` ጋር ያስችላል።

ሁለቱም ካልተዋቀሩ፣ ሁኔታ `phase: "needs_auth"` ይመልሳል።

### በ REST አንቃ/አቦዝን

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

ምላሹ የተመደበውን `publicUrl` (ለምሳሌ `https://abcd-1234.ngrok-free.app`) ያካትታል። ብጁ ጎራዎች፣ ክልሎች እና የፖሊሲ ህጎች በ ngrok ዳሽቦርድ ውስጥ መዋቀር አለባቸው — OmniRoute ራሱ የአካባቢን ኢላማ URL ወደ SDK ብቻ ያስተላልፋል።

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` ስርዓቱን ያቀናጃል `tailscale` CLI የአካባቢውን API ወደብ በ በኩል ለማጋለጥ** ፉነል** (Tailscale's public-internet egress for service)። ሙሉ የህይወት ኡደትን ይደግፋል፡ መጫን፣ መግባት፣ ዴሞን መጀመር፣ ማንቃት፣ ማሰናከል።

አተገባበሩ `tailscale funnel --bg <port>` (የዳራ ሁነታን) ይጠይቃል። የህዝብ URL ቅርፅ አለው `https://<machine>.<tailnet>.ts.net/`.

### ቅድመ-ሁኔታዎች

1. Tailscale ጫን (ወይም OmniRoute እንዲያደርገው — ከዚህ በታች `install` ነጥብ ይመልከቱ)።
2. ይግቡ (`tailscale login` ወይም በ OmniRoute's `login` መጨረሻ ነጥብ)።
3. በ Tailscale አስተዳዳሪ ኮንሶል ውስጥ Funnel ን ለ tailnet ያንቁ፡-
   <https://login.tailscale.com/admin/settings/features>.

በ Linux እና macOS ላይ ዴሞን (`tailscaled`) ለመቆጣጠር `sudo` ያስፈልገዋል። የ POST የመጨረሻ ነጥቦች ለጥሪው ጊዜ ወደ OmniRoute's MITM የይለፍ ቃል መሸጎጫ (`getCachedPassword` / `setCachedPassword`) የሚተላለፈውን አማራጭ `sudoPassword` መስክ ይቀበላሉ። Windows ነባሪ አገልግሎትን በ `C:\Program Files\Tailscale\tailscale.exe` ይጠቀማል።

### ለውጥን የሚያነቃቁ እና የሚያቆሙት።

OmniRoute አንድ ግቤት በ Tailscale ያስተዳድራል `/` በወደብ 443 ላይ የራሱን API ወደብ እየጠቆመ።

**አንቃ** ያንን ግቤት ይከፍታል። ወደብ 443 ቀድሞውንም በሌላ Tailscale ግቤት ጥቅም ላይ ሲውል ወይም አሁን ያሉት ግቤቶች ሊነበቡ በማይችሉበት ጊዜ `409` በምክንያት ይመልሳል እና ምንም አይቀይረውም።

**ተወ** ያንን ግቤት ይዘጋዋል፣ እና እሱን ለማረጋገጥ ግቤቶችን እንደገና ያንብቡ። ያ ካልተረጋገጠ `500` ይመልሳል፣ ዋሻው እንደነቃ ምልክት ተደርጎበት ይቆያል እና ግዛቱን በ `tailscale funnel status` ማረጋገጥ ይችላሉ። መልሱ ሁለት ተጨማሪ መስኮች አሉት።

| መስክ      | ዋጋ               | ትርጉም                                                            |
| -------- | ---------------- | --------------------------------------------------------------- |
| `funnel` | `closed`         | ፉነል ተዘግቷል።                                                      |
| `funnel` | `closed_port`    | ፉነል ተዘግቷል፣ እና ፉንኔል አሁን ለመላው ወደብ 443 ጠፍቷል                        |
| `funnel` | `open_elsewhere` | የ OmniRoute መግቢያ ተዘግቷል፣ሌላው ግን ወደብ 443 ክፍት ያደርገዋል                |
| `daemon` | `stopped`        | OmniRoute `tailscaled` ጀምሯል እና አበቃ                              |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` አልጀመረም ስለዚህ መሮጡን ይቀጥላል                   |
| `daemon` | `needs_password` | OmniRoute `tailscaled` ጀምሯል፣ ግን እሱን ለማቆም `sudoPassword` ያስፈልገዋል |
| `daemon` | `unverified`     | OmniRoute `tailscaled` እንደጀመረ ወይም እንደጨረሰ እርግጠኛ አይደለም።           |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` ጀምሯል፣ ነገር ግን ሌላ ነገር በእሱ በኩል ይቀርባል        |

Windows ላይ፣ Tailscale የመላው ማሽን አገልግሎት ነው እና OmniRoute በጭራሽ አያቆመውም።

### REST የመጨረሻ ነጥቦች

Tailscale ከሌሎቹ የኋላ ክፍሎች የበለጠ የበለፀገ ወለል አለው ምክንያቱም መጫን፣ መግባት፣ ዴሞን እና መሿለኪያ የተለያዩ ስጋቶች ናቸው።

| የመጨረሻ ነጥብ                             | ዘዴ     | ዓላማ                                                     |
| ------------------------------------- | ------ | ------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | የተዋሃደ የመሿለኪያ ሁኔታ (`phase`፣ `tunnelUrl`፣ `apiUrl`፣ ወዘተ.) |
| `/api/tunnels/tailscale/check`        | `GET`  | ዝቅተኛ ደረጃ ፍተሻ፡ ተጭኗል? ገብቷል? ዴሞን እየሮጠ ነው?                  |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale (በኤስኤስኢ የሚተላለፉ የሂደት ክስተቶች) — Linux/macOS ጫን   |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `tailscaled` በ Linux/macOS ጀምር                          |
| `/api/tunnels/tailscale/login`        | `POST` | የመግቢያ ፍሰት ይጀምሩ; በአሳሽ ውስጥ ለመክፈት `authUrl` ይመልሳል          |
| `/api/tunnels/tailscale/enable`       | `POST` | API ወደብ ፉነልን ይጀምሩ                                       |
| `/api/tunnels/tailscale/disable`      | `POST` | ፉነሉን አቁም።                                               |

ሁሉም Tailscale የመጨረሻ ነጥቦች የአስተዳደር ማረጋገጫ ያስፈልጋቸዋል ( `routeUtils.ts :: requireTailscaleAuth` ይመልከቱ)።

ምሳሌ ማንቃት፡-

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Funnel በአስተዳዳሪ ኮንሶል ውስጥ ካልነቃ ምላሹ `funnelNotEnabled: true` እና `enableUrl` በአሳሽ ውስጥ ለመክፈት ያካትታል።

### አማራጭ env vars

| ተለዋዋጭ           | ዓላማ                           |
| --------------- | ----------------------------- |
| `TAILSCALE_BIN` | የ `tailscale` ሁለትዮሽ መንገድን ይሽሩ |

## የመጨረሻ ነጥብ ማጠቃለያ

| የመጨረሻ ነጥብ                             | ዘዴ     | አካል                                 | እውነት   |
| ------------------------------------- | ------ | ----------------------------------- | ------ |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | አስተዳደር |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | አስተዳደር |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | አስተዳደር |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | አስተዳደር |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | አስተዳደር |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | አስተዳደር |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | አስተዳደር |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | አስተዳደር |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | አስተዳደር |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | አስተዳደር |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | አስተዳደር |

ምንም ማእከላዊ `/api/settings/tunnels` የመጨረሻ ነጥብ የለም — እያንዳንዱ ጀርባ ራሱን የቻለ ነው።

ngrok `POST` በሰውነት ውስጥ አንድ `authToken` ከ loopback ወይም ከግል LAN ብቻ ይቀበላል; የርቀት ደዋይ `403` ያገኛል እና መሿለኪያውን በአገልጋዩ `NGROK_AUTHTOKEN` ያስችለዋል።

## የOAuth callback ግምትዎች

OmniRouteን በtunnel በኩል ሲያጋልጡ፣ dashboard እና የOAuth ፍሰቶች
የcallback URLዎችን በ`localhost` ሳይሆን በ**ይፋዊ** hostname መሠረት
መገንባት አለባቸው። ካልሆነ፣ የOAuth አቅራቢው ተጠቃሚውን አገልጋዮቹ
ሊደርሱበት ወደማይችሉት URL ይመልሰዋል፣ እና handshake አይሳካም።

የdashboard ማስተካከያዎች እና የቅንብሮች ማስቀመጫዎች የtunnel hostnameን
በ`NEXT_PUBLIC_BASE_URL` ውስጥ ማስቀመጥን አይጠይቁም። ማረጋገጫ ያለፈው
dashboard ከsession ጋር በተሳሰረ CSRF token ተመሳሳይ-origin unsafe
ጥያቄዎችን ይልካል፤ ስለዚህ ephemeral Cloudflare Quick Tunnel hostዎችም
ከገቡ በኋላ ለመደበኛ የUI አስተዳደር ጥቅም ላይ ሊውሉ ይችላሉ።

ይህን ያቀናብሩ፦

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

OAuthን ከማስጀመርዎ በፊት OmniRouteን እንደገና ያስጀምሩ። ለephemeral
Cloudflare Quick Tunnels URLው ከእያንዳንዱ ዳግም ማስጀመር በኋላ ይቀየራል፤
ስለዚህ በproduction ውስጥ OAuthን ለመጠቀም የተጠበቀ domain ያለውን ngrok
ወይም Tailscale Funnelን ይምረጡ።

## ጤና እና ክትትል

dashboard የtunnel ሁኔታን በ**ቅንብሮች → Tunnels** ሥር ያሳያል፦

- ንቁ backend(ዎች) እና የአሁኑ `phase` (`stopped`፣ `starting`፣ `running`፣
  `needs_auth`፣ `error`)።
- የአሁኑ ይፋዊ URL እና ከእሱ የተወሰነው API URL (`<publicUrl>/v1`)።
- tunnelው የሚያስተላልፍበት የአካባቢ target URL።
- ካለ፣ የመጨረሻው የስህተት መልዕክት።

በፕሮግራም ለመከታተል የእያንዳንዱን backend `GET` መዳረሻ ነጥብ በየጊዜው
ይጠይቁ። ከአንድ በላይ backendን በአንድ ጊዜ ማስኬድ ይፈቀዳል፤ OmniRoute
እያንዳንዱን ለብቻው ይከታተላል።

## መላ መፈለግ

### "በደመና የተቃጠለ ሁለትዮሽ አልተገኘም"

OmniRoute በመጀመሪያ አጠቃቀም ላይ በራስ-ሰር ለመጫን ይሞክራል። መጫኑ ከታገደ (የተገደበ አውታረ መረብ፣ ምንም GitHub መዳረሻ የለም)፣ `cloudflared` እራስዎ ያውርዱ
<https://github.com/cloudflare/cloudflared/releases> እና አዘጋጅ
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: ማረጋገጫ ያስፈልጋል"

`phase: "needs_auth"` ማለት ምንም ማረጋገጫ አልተገኘም ማለት ነው። `NGROK_AUTHTOKEN` በ `.env` ያዋቅሩት፣ በዳሽቦርዱ በኩል ያዋቅሩት፣ ወይም፣ ከዚህ ማሽን ወይም ከአካባቢው አውታረ መረብ፣ በሚነቃው POST አካል ውስጥ `authToken` ይለፉ።

### "tailscale: ፈንገስ አልነቃም"

የነቃ ምላሹ `funnelNotEnabled: true` ሲያጠቃልል፣ Funnel ለእርስዎ tailnet ተሰናክሏል። የተመለሰውን `enableUrl` (ወይም የአስተዳዳሪ ኮንሶል ባህሪ ገጽ) ይክፈቱ እና Funnel ያብሩት።

### "ወደብ 443 አስቀድሞ በሌላ Tailscale መግቢያ ጥቅም ላይ ውሏል"

ወደብ የሚጠቀመውን ለማየት `tailscale serve status` ያሂዱ 443. ያንን ግቤት ወደ ሌላ ወደብ ያንቀሳቅሱት ወይም ያጥፉት እና ከዚያ ፉንፉን እንደገና ያንቁት።

### Tunnel URL እረፍት OAuth ይለውጣል

ngrok ከተያዘው ጎራ ወይም Tailscale Funnel (ሁለቱም የተረጋጋ በኖድ) ይጠቀሙ። Cloudflare ፈጣን ዋሻዎች በንድፍ ጊዜ ያለፈባቸው ናቸው እና ለረጅም ጊዜ OAuth ጥሪ መልሶ መደወል አይመከርም።

### ለ Linux/macOS ፍቃድ ተከልክሏል Tailscale

`tailscaled` ሥር ያስፈልገዋል. `sudoPassword` ለሚመለከተው POST የመጨረሻ ነጥብ ያቅርቡ ወይም ዴሞንን እራስዎ ያሂዱ (`sudo systemctl start tailscaled`)።

## በተጨማሪ ይመልከቱ

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — ለወጪ ትራፊክ outbound proxy (1proxy, SOCKS5, HTTP)።
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL`ን ጨምሮ ሙሉ የenv vars ዝርዝር።
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — ለተረጋጋ የወል ማስተናገጃ ከtunneling ሌላ አማራጮች።
- ምንጭ፦ `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
