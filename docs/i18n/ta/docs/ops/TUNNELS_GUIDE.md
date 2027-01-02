# Tunnels Guide (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **உண்மையின் ஆதாரம்:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute அதன் உள்ளூர் சேவையகத்தை (`http://localhost:20128`) பொது இணையத்தில் மூன்று சுரங்கப் பின்முனைகள் வழியாக வெளிப்படுத்த முடியும். இது பயனுள்ளதாக இருக்கும்:

- கிளவுட் வழங்குநர்களிடமிருந்து (Antigravity, Gemini, Cursor)OAuth கால்பேக்குகள், பொதுவில் அணுகக்கூடிய வழிமாற்று URL தேவை.
- VM பயன்படுத்தாமல் உங்கள் உள்ளூர் நிகழ்வை அணியினருடன் பகிர்ந்து கொள்ளுங்கள்.
- மொபைல், ரிமோட் அல்லது கிராஸ்-நெட்வொர்க் சோதனை.

மூன்று பின்தளங்களும் செயல்பாட்டில் நிர்வகிக்கப்படும் — OmniRoute starts/stops அடிப்படை பைனரி அல்லது SDK டாஷ்போர்டில் இருந்து அல்லது REST API. ரிவர்ஸ்-ப்ராக்ஸி அல்லது systemd அமைப்பு தேவையில்லை.

## பின்தளங்கள் — ஒரு பார்வை

| பின்தளம்                      | நிலைத்தன்மை                                                         | செலவு                     | அமைப்பு                                      |
| --------------------------- | ----------------------------------------------------------------- | ------------------------- | ------------------------------------------- |
| **Cloudflare Quick Tunnel** | தற்காலிகமானது (ஒவ்வொரு மறுதொடக்கத்திலும் URL மாறும்)                    | இலவசம்                     | எதுவுமில்லை — `cloudflared` தானாக நிறுவப்படும் |
| **ngrok**                   | கட்டணத் திட்டம் அல்லது நிலையான domain உள்ளமைக்கப்பட்டிருக்கும்போது நிலையானது | இலவச அடுக்கு + கட்டணம்       | ngrok கணக்கு + authtoken தேவை                |
| **Tailscale Funnel**        | உங்கள் tailnet-இல் ஒவ்வொரு node-க்கும் நிலையானது                        | தனிப்பட்ட பயன்பாட்டிற்கு இலவசம் | Tailscale நிறுவல் + login + Funnel ACL தேவை  |

செயலாக்கங்கள் `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, மற்றும் `src/lib/tailscaleTunnel.ts` ஆகியவற்றில் உள்ளன. மூன்றுமே
`phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl`, மற்றும் `lastError` புலங்களைக் கொண்ட, பொதுவான வடிவமைப்பிலான `status` object-ஐத் திருப்பி வழங்குகின்றன; இதனால் dashboard அவற்றை ஒரே மாதிரியாகக் காட்ட முடியும்.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts`, `cloudflared`-ஐ ஒரு child process ஆக இயக்குகிறது. Named-tunnel config வழங்கப்பட்டுள்ளதா என்பதைப் பொறுத்து தேர்ந்தெடுக்கப்படும்
இரண்டு முறைகளை இது ஆதரிக்கிறது:

- **Quick tunnel (இயல்புநிலை).** `cloudflared tunnel --url
http://localhost:<apiPort>`-ஐ இயக்கி, ஒதுக்கப்பட்ட `*.trycloudflare.com` URL-ஐ
  stdout-இலிருந்து பிரித்தெடுக்கிறது. URL-கள் தற்காலிகமானவை; ஒவ்வொரு மறுதொடக்கத்திலும் மாறும்.
- **Named tunnel (விருப்பத்தேர்வு).** `CLOUDFLARED_CONFIG`, உள்ளூரில் நிர்வகிக்கப்படும்
  cloudflared `config.yml`-ஐச் சுட்டும்போது, OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run`-ஐ இயக்கி, உங்களுக்கு ஒரு **நிலையான, பெயரிடப்பட்ட hostname**-ஐ வழங்குகிறது. அந்த config,
  tunnel UUID, `credentials-file`, மற்றும் `ingress` routing ஆகியவற்றை வழங்குவதால்,
  `--url` அனுப்பப்படாது; Zero Trust dashboard token-மும் தேவையில்லை. `run`, config-இன் முழுமையான `credentials-file` path-இலிருந்து
  credentials-ஐப் படிக்கிறது — `cert.pem`
  தேவையில்லை (அது tunnel lifecycle நிர்வாகத்திற்கு மட்டுமே பயன்படுத்தப்படுகிறது).

முக்கிய நடத்தைகள்:

- **தானியங்கு நிறுவல்.** முதல் பயன்பாட்டின்போது, அதிகாரப்பூர்வ GitHub releases-இலிருந்து சமீபத்திய `cloudflared`
  binary-ஐ OmniRoute பதிவிறக்குகிறது (நிர்வகிக்கப்படும் நிறுவல்
  `DATA_DIR/cloudflared/`-இன் கீழ் இருக்கும்). பதிவிறக்கப்பட்ட asset-இன் SHA256, இயக்கப்படுவதற்கு முன்
  release manifest-க்கு எதிராகச் சரிபார்க்கப்படும்.
- **Process மேற்பார்வை.** Dashboard reload-களுக்கிடையிலும் status-ஐத் தொடர்வதற்காக,
  cloudflared PID மற்றும் கண்டறியப்பட்ட URL ஆகியவை
  `quick-tunnel-state.json`-இல் நிலையாகச் சேமிக்கப்படுகின்றன.

### Named tunnel அமைப்பு (நிலையான hostname)

1. Cloudflared CLI மூலம் உள்ளூரில் நிர்வகிக்கப்படும் tunnel ஒன்றை உருவாக்கவும் (ஒருமுறை மட்டும்):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. உங்கள் hostname-ஐ OmniRoute-இன் உள்ளூர்
   API port-க்கு (இயல்புநிலை 20128) route செய்யும் `~/.cloudflared/config.yml`-ஐ எழுதவும்:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute-ஐ அந்த config-ஐச் சுட்டுமாறு அமைத்து, tunnel-ஐ (மறு)தொடக்கம் செய்யவும்:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # விருப்பத்தேர்வு — OmniRoute தெரிவிக்கும் hostname-ஐ மேலெழுதுகிறது; இல்லையெனில்
   # config-இன் முதல் ingress விதியிலிருந்து படிக்கப்படும்:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Quick tunnel-ஐ இயக்கும் அதே முறையில் tunnel-ஐ இயக்கவும் (கீழே உள்ள REST / dashboard / CLI
   வழியாக). Named tunnel-இலிருந்து பிரித்தெடுக்கக்கூடிய public URL வெளிவராது; எனவே cloudflared-இன் பதிவு செய்யப்பட்ட edge connection மூலம் தயார்நிலை கண்டறியப்படுகிறது. மேலும் `publicUrl`/`apiUrl` ஆகியவை
   `CLOUDFLARED_HOSTNAME`-இலிருந்து (அல்லது config-இன் முதல் ingress hostname-இலிருந்து) தெரிவிக்கப்படுகின்றன.

### REST வழியாக இயக்குதல் / முடக்குதல்

இந்த endpoint, தனித்தனி `start`/`stop` path-களுக்குப் பதிலாக `{action: "enable" | "disable"}` body-ஐப் பயன்படுத்துகிறது.
Management auth (admin session அல்லது admin API key) தேவை.

```bash
# இயக்கவும்
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# நிலை
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# முடக்கவும்
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

அல்லது dashboard வழியாக: **Settings → Tunnels → Cloudflare**.

### விருப்ப env vars

| மாறி                                                 | நோக்கம்                                                                                                                                                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | பைனரி பாதையை மேலெழுதுகிறது. இது அமைக்கப்பட்டு செல்லுபடியாக இருந்தால், பதிவிறக்குவதற்குப் பதிலாக OmniRoute இதைப் பயன்படுத்தும்.                                                                                  |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | போக்குவரத்து நெறிமுறை (இயல்புநிலை `http2`; மேலும் `quic`, `auto`).                                                                                                                                     |
| `CLOUDFLARED_CONFIG`                                 | உள்ளூரில் நிர்வகிக்கப்படும் cloudflared `config.yml` கோப்புக்கான பாதை. இது அமைக்கப்பட்டால், விரைவுச் சுரங்கத்திற்குப் பதிலாக OmniRoute ஒரு **பெயரிடப்பட்ட/நிரந்தரமான** சுரங்கத்தை (`tunnel --config <path> run`) இயக்கும். |
| `CLOUDFLARED_HOSTNAME`                               | பெயரிடப்பட்ட சுரங்கம் தெரிவிக்கும் பொது ஹோஸ்ட்பெயரை மேலெழுதுகிறது (எ.கா. `ai.example.com`). இது அமைக்கப்படாதபோது, கட்டமைப்பின் முதல் `ingress` ஹோஸ்ட்பெயரிலிருந்து படிக்கப்படும்.                                      |

## 2. ngrok

`src/lib/ngrokTunnel.ts` பயன்படுத்துகிறது**`@ngrok/ngrok` SDK** (செயல்முறையில், CLI துணைச் செயலாக்கம் இல்லை). நேட்டிவ் மாட்யூல் முதல் தொடக்கத்தில் சோம்பேறித்தனமாக இறக்குமதி செய்யப்படுகிறது, எனவே ப்ரீபில்ட் பைனரிகள் இல்லாத இயங்குதளங்கள் துவக்கத்தில் பயன்பாட்டை உடைக்காது.

### முன்நிபந்தனைகள்

1. <https://ngrok.com> இல் பதிவு செய்யவும்.
2. ngrok டாஷ்போர்டிலிருந்து உங்கள் அங்கீகாரத்தை நகலெடுக்கவும்.
3. பின்வரும் வழிகளில் ஒன்றை வழங்கவும்:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, அல்லது
   - டாஷ்போர்டு:** அமைப்புகள் → டன்னல்கள் → ngrok** , அல்லது
   - REST உடல் (ஒன்-ஷாட்): `{"action":"enable","authToken":"<token>"}`, இந்த இயந்திரம் அல்லது அதன் உள்ளூர் நெட்வொர்க்கிலிருந்து மட்டுமே ஏற்றுக்கொள்ளப்பட்டது (லூப்பேக் அல்லது பிரைவேட் LAN, ஒருபோதும் ரிவர்ஸ் ப்ராக்ஸி மூலம் அல்ல). ரிமோட் டாஷ்போர்டு சர்வரின் `NGROK_AUTHTOKEN` உடன் சுரங்கப்பாதையை செயல்படுத்துகிறது.

எதுவும் கட்டமைக்கப்படவில்லை எனில், நிலை `phase: "needs_auth"` வழங்கும்.

### REST வழியாக இயக்கவும் / முடக்கவும்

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

பதிலில் ஒதுக்கப்பட்ட `publicUrl` அடங்கும் (எ.கா. `https://abcd-1234.ngrok-free.app`). தனிப்பயன் களங்கள், பகுதிகள் மற்றும் கொள்கை விதிகள் ngrok டாஷ்போர்டில் கட்டமைக்கப்பட வேண்டும் — OmniRoute தானே உள்ளூர் இலக்கு URL SDK க்கு அனுப்புகிறது.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` `tailscale` CLI அமைப்பு மூலம் உள்ளூர் API போர்ட்டை வெளிப்படுத்தும்** புனல்** (சேவைக்கான Tailscale இன் பொது-இன்டர்நெட் எக்ரஸ்). இது முழு வாழ்க்கைச் சுழற்சியை ஆதரிக்கிறது: நிறுவவும், உள்நுழையவும், டீமான் தொடங்கவும், இயக்கவும், முடக்கவும்.

செயல்படுத்தல் `tailscale funnel --bg <port>` (பின்னணி பயன்முறை) செயல்படுத்துகிறது. பொது URL ஆனது `https://<machine>.<tailnet>.ts.net/` வடிவத்தைக் கொண்டுள்ளது.

### முன்நிபந்தனைகள்

1. Tailscale நிறுவவும் (அல்லது OmniRoute அதை செய்யட்டும் — கீழே உள்ள `install` இறுதிப் புள்ளியைப் பார்க்கவும்).
2. உள்நுழைக (`tailscale login` அல்லது OmniRoute இன் `login` இறுதிப்புள்ளி வழியாக).
3. Tailscale நிர்வாகி கன்சோலில் உங்கள் டெயில்நெட்டிற்கான Funnel ஐ இயக்கவும்:
   <https://login.tailscale.com/admin/settings/features>.

Linux மற்றும் macOS இல் டீமான் (`tailscaled`) கட்டுப்படுத்த `sudo` தேவைப்படுகிறது. POST எண்ட்புயிண்ட்ஸ் ஒரு விருப்பமான `sudoPassword` புலத்தை ஏற்றுக்கொள்கிறது, இது அழைப்பின் காலத்திற்கு OmniRoute இன் MITM கடவுச்சொல் கேச் (`getCachedPassword` / `setCachedPassword`) க்கு அனுப்பப்படும். Windows `C:\Program Files\Tailscale\tailscale.exe` இல் இயல்புநிலை சேவை நிறுவலைப் பயன்படுத்துகிறது.

### மாற்றத்தை இயக்கு மற்றும் நிறுத்து

OmniRoute தனது சொந்த API போர்ட்டை சுட்டிக்காட்டி, போர்ட் 443 இல் `/` : Tailscale இல் ஒரு நுழைவை நிர்வகிக்கிறது.

**இயக்கு** அந்த நுழைவை திறக்கிறது. போர்ட் 443 ஏற்கனவே மற்றொரு Tailscale உள்ளீட்டால் பயன்பாட்டில் இருக்கும்போது அல்லது தற்போதைய உள்ளீடுகளைப் படிக்க முடியாதபோது, அது `409` காரணத்துடன் பதிலளிக்கிறது மற்றும் எதையும் மாற்றாது.

**நிறுத்து** அந்த உள்ளீட்டை மூடுகிறது, பின்னர் அதை உறுதிப்படுத்த உள்ளீடுகளை மீண்டும் படிக்கிறது. அதை உறுதிப்படுத்த முடியாவிட்டால், அது `500` பதிலளிக்கும், சுரங்கப்பாதை இயக்கப்பட்டதாகக் குறிக்கப்படும், மேலும் நீங்கள் `tailscale funnel status` உடன் நிலையைச் சரிபார்க்கலாம். பதிலில் மேலும் இரண்டு புலங்கள் உள்ளன:

| களம்      | மதிப்பு           | பொருள்                                                                          |
| -------- | ---------------- | ------------------------------------------------------------------------------ |
| `funnel` | `closed`         | புனல் மூடப்பட்டுள்ளது                                                              |
| `funnel` | `closed_port`    | புனல் மூடப்பட்டுள்ளது, மேலும் 443 போர்ட் முழுவதும் இப்போது புனல் முடக்கப்பட்டுள்ளது          |
| `funnel` | `open_elsewhere` | OmniRoute இன் நுழைவு மூடப்பட்டது, ஆனால் மற்றொன்று போர்ட் 443 ஐத் திறந்து வைத்திருக்கிறது   |
| `daemon` | `stopped`        | OmniRoute `tailscaled` ஆரம்பித்தது, அது முடிந்தது                                 |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` தொடங்கவில்லை, எனவே அது தொடர்ந்து இயங்குகிறது                 |
| `daemon` | `needs_password` | OmniRoute `tailscaled` தொடங்கியது, ஆனால் அதை நிறுத்த `sudoPassword` தேவை          |
| `daemon` | `unverified`     | OmniRoute `tailscaled` ஆரம்பித்ததா அல்லது அது முடிந்ததா என்பது உறுதியாகத் தெரியவில்லை |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` தொடங்கியது, ஆனால் வேறு ஏதாவது அதன் மூலம் வழங்கப்படுகிறது      |

Windows இல், Tailscale என்பது முழு இயந்திரத்தின் சேவையாகும் மற்றும் OmniRoute அதை ஒருபோதும் நிறுத்தாது.

### REST இறுதிப்புள்ளிகள்

நிறுவல், உள்நுழைவு, டீமான் மற்றும் சுரங்கப்பாதை ஆகியவை தனித்தனி கவலைகளாக இருப்பதால்,Tailscale மற்ற பின்தளங்களை விட வளமான மேற்பரப்பைக் கொண்டுள்ளது.

| இறுதிப்புள்ளி                           | முறை   | நோக்கம்                                                                    |
| ------------------------------------- | ------ | ------------------------------------------------------------------------ |
| `/api/tunnels/tailscale`              | `GET`  | ஒருங்கிணைக்கப்பட்ட சுரங்கப்பாதை நிலை (`phase`, `tunnelUrl`, `apiUrl`, முதலியன) |
| `/api/tunnels/tailscale/check`        | `GET`  | கீழ்நிலை சரிபார்ப்பு: நிறுவப்பட்டுள்ளதா? உள்நுழைந்தீர்களா? டீமான் ஓடுகிறதா?           |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale (SSE-ஸ்ட்ரீம் செய்யப்பட்ட முன்னேற்ற நிகழ்வுகள்) — Linux/macOS ஐ நிறுவவும்  |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOS இல் `tailscaled` தொடங்கவும்                                     |
| `/api/tunnels/tailscale/login`        | `POST` | உள்நுழைவு ஓட்டத்தைத் தொடங்கவும்; உலாவியில் திறக்க `authUrl` வழங்குகிறது           |
| `/api/tunnels/tailscale/enable`       | `POST` | API துறைமுகத்திற்கான புனலைத் தொடங்கவும்                                       |
| `/api/tunnels/tailscale/disable`      | `POST` | புனலை நிறுத்துங்கள்                                                         |

அனைத்து Tailscale இறுதிப்புள்ளிகளுக்கும் மேலாண்மை அங்கீகாரம் தேவை (பார்க்க `routeUtils.ts :: requireTailscaleAuth`).

எடுத்துக்காட்டு இயக்கு:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

நிர்வாகி கன்சோலில் புனல் இயக்கப்படவில்லை என்றால், பதிலில் உலாவியில் திறக்க `funnelNotEnabled: true` மற்றும் `enableUrl` ஆகியவை அடங்கும்.

### விருப்ப env vars

| மாறி            | நோக்கம்                               |
| --------------- | ----------------------------------- |
| `TAILSCALE_BIN` | `tailscale` பைனரி பாதையை மேலெழுதவும் |

## இறுதிப்புள்ளி சுருக்கம்

| இறுதிப்புள்ளி                           | முறை   | உடல்                                 | அங்கீகாரம் |
| ------------------------------------- | ------ | ----------------------------------- | ------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | மேலாண்மை |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | மேலாண்மை |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | மேலாண்மை |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | மேலாண்மை |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | மேலாண்மை |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | மேலாண்மை |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | மேலாண்மை |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | மேலாண்மை |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | மேலாண்மை |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | மேலாண்மை |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | மேலாண்மை |

மத்திய `/api/settings/tunnels` இறுதிப்புள்ளி — இல்லை, ஒவ்வொரு பின்தளமும் சுயாதீனமானது.

ngrok `POST` லூப்பேக் அல்லது தனிப்பட்ட LAN இல் இருந்து மட்டுமே உடலில் ஒரு `authToken` ஏற்றுக்கொள்கிறது; தொலைநிலை அழைப்பாளர் `403` பெற்று, சேவையகத்தின் `NGROK_AUTHTOKEN` உடன் சுரங்கப்பாதையை இயக்குகிறார்.

## OAuth கால்பேக் தொடர்பான கருத்துகள்

ஒரு டன்னல் வழியாக OmniRoute-ஐ வெளிப்படுத்தும்போது, டாஷ்போர்டும் OAuth செயல்முறைகளும்
கால்பேக் URL-களை `localhost`-க்கு எதிராக அல்லாமல் **பொது** ஹோஸ்ட்பெயருக்கு எதிராக
உருவாக்க வேண்டும். இல்லையெனில், OAuth வழங்குநர் தனது சேவையகங்களால் அணுக முடியாத
ஒரு URL-க்கு பயனரைத் திருப்பிவிடுவதால், ஹேண்ட்ஷேக் தோல்வியடையும்.

டாஷ்போர்டு திருத்தங்களுக்கும் அமைப்புகளைச் சேமிப்பதற்கும் டன்னல் ஹோஸ்ட்பெயரை
`NEXT_PUBLIC_BASE_URL`-இல் நிலைநிறுத்த வேண்டியதில்லை. அங்கீகரிக்கப்பட்ட டாஷ்போர்டு,
அமர்வுடன் பிணைக்கப்பட்ட CSRF டோக்கனைக் கொண்டு அதே மூலத்திற்கான பாதுகாப்பற்ற
கோரிக்கைகளை அனுப்புகிறது. எனவே, உள்நுழைந்த பிறகு வழக்கமான UI நிர்வாகத்திற்கு
தற்காலிக Cloudflare Quick Tunnel ஹோஸ்ட்களையும் பயன்படுத்தலாம்.

இதை அமைக்கவும்:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

OAuth-ஐத் தொடங்குவதற்கு முன் OmniRoute-ஐ மறுதொடக்கம் செய்யவும். தற்காலிக Cloudflare Quick
Tunnels-இல் ஒவ்வொரு மறுதொடக்கத்திற்குப் பிறகும் URL மாறுவதால், தயாரிப்புச் சூழல் OAuth
பயன்பாட்டிற்கு முன்பதிவு செய்யப்பட்ட டொமைனுடன் ngrok அல்லது Tailscale Funnel-ஐப்
பயன்படுத்துவது சிறந்தது.

## ஆரோக்கிய நிலையும் கண்காணிப்பும்

டாஷ்போர்டு, **Settings → Tunnels** என்பதன் கீழ் டன்னல் நிலையைக் காட்டுகிறது:

- செயலில் உள்ள பின்தளம் அல்லது பின்தளங்கள் மற்றும் தற்போதைய `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- தற்போதைய பொது URL மற்றும் அதிலிருந்து பெறப்பட்ட API URL (`<publicUrl>/v1`).
- டன்னல் கோரிக்கைகளை அனுப்பும் உள்ளூர் இலக்கு URL.
- கடைசிப் பிழைச் செய்தி, ஏதேனும் இருந்தால்.

நிரல் வழிக் கண்காணிப்பிற்கு, ஒவ்வொரு பின்தளத்திற்குமான `GET` எண்ட்பாயிண்ட்களையும்
தொடர்ந்து வினவவும். ஒரே நேரத்தில் ஒன்றுக்கு மேற்பட்ட பின்தளங்களை இயக்கலாம்; OmniRoute
ஒவ்வொன்றையும் தனித்தனியாகக் கண்காணிக்கும்.

## சரிசெய்தல்

### "கிளவுட்ஃப்ளேர்டு பைனரி கிடைக்கவில்லை"

OmniRoute முதல் பயன்பாட்டில் தானாக நிறுவ முயற்சிக்கிறது. நிறுவல் தடுக்கப்பட்டிருந்தால் (கட்டுப்படுத்தப்பட்ட பிணையம், GitHub அணுகல் இல்லை), `cloudflared` கைமுறையாக பதிவிறக்கவும்
<https://github.com/cloudflare/cloudflared/releases> மற்றும் தொகுப்பு
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: அங்கீகாரம் தேவை"

`phase: "needs_auth"` என்றால் அங்கீகாரம் கிடைக்கவில்லை. `NGROK_AUTHTOKEN` `.env` இல் அமைக்கவும், அதை டாஷ்போர்டு வழியாக உள்ளமைக்கவும் அல்லது, இந்த இயந்திரம் அல்லது அதன் உள்ளூர் நெட்வொர்க்கில் இருந்து, POST பாடியில் `authToken` அனுப்பவும்.

### "டெயில்ஸ்கேல்: புனல் இயக்கப்படவில்லை"

இயக்கு பதிலில் `funnelNotEnabled: true` இருக்கும் போது, உங்கள் டெயில்நெட்டிற்கு Funnel முடக்கப்படும். திரும்பிய `enableUrl` (அல்லது நிர்வாகி கன்சோல் அம்சப் பக்கத்தை) திறந்து Funnel ஐ இயக்கவும்.

### "போர்ட் 443 ஏற்கனவே மற்றொரு Tailscale நுழைவு மூலம் பயன்பாட்டில் உள்ளது"

போர்ட் 443 ஐப் பயன்படுத்துவதைப் பார்க்க `tailscale serve status` இயக்கவும். அந்த உள்ளீட்டை மற்றொரு போர்ட்டுக்கு நகர்த்தவும் அல்லது அதை அணைக்கவும், பின்னர் புனலை மீண்டும் இயக்கவும்.

### சுரங்கப்பாதை URL மாற்றங்கள் முறிவு OAuth

ஒதுக்கப்பட்ட டொமைன் அல்லது Tailscale Funnel உடன் ngrok பயன்படுத்தவும் (இரண்டும் ஒரு முனைக்கு நிலையானது). Cloudflare விரைவு சுரங்கங்கள் வடிவமைப்பால் இடைநிலையானவை மற்றும் நீண்ட கால OAuth அழைப்புகளுக்கு பரிந்துரைக்கப்படவில்லை.

### Tailscale க்கான Linux/macOS மீது அனுமதி மறுக்கப்பட்டது

`tailscaled` ரூட் தேவை. தொடர்புடைய POST இறுதிப்புள்ளிக்கு `sudoPassword` வழங்கவும் அல்லது டீமானை நீங்களே இயக்கவும் (`sudo systemctl start tailscaled`).

## மேலும் காண்க

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — வெளிச்செல்லும் போக்குவரத்திற்கான outbound proxy (1proxy, SOCKS5, HTTP).
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` உட்பட env vars-இன் முழுப் பட்டியல்.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — நிலையான பொது ஹோஸ்டிங்கிற்காக tunneling-க்கு மாற்று வழிகள்.
- மூலம்: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
