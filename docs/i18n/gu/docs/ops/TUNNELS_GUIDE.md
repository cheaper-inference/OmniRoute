# Tunnels Guide (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **સત્યનો સ્ત્રોત:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute તેના સ્થાનિક સર્વર (`http://localhost:20128`) ને ત્રણ ટનલ બેકએન્ડ દ્વારા જાહેર ઇન્ટરનેટ પર એક્સપોઝ કરી શકે છે. આ માટે ઉપયોગી છે:

- ક્લાઉડ પ્રદાતાઓ તરફથીOAuth કૉલબૅક્સ (Antigravity, Gemini, Cursor) કે જેને સાર્વજનિક રીતે પહોંચી શકાય તેવા રીડાયરેક્ટ URL જરૂર છે.
- VM નો ઉપયોગ કર્યા વિના સાથી ખેલાડીઓ સાથે તમારા સ્થાનિક દાખલાને શેર કરો.
- મોબાઇલ, રિમોટ અથવા ક્રોસ-નેટવર્ક પરીક્ષણ.

ત્રણેય બેકએન્ડ્સ — OmniRoute starts/stops અંતર્ગત બાઈનરી અથવા SDK ડેશબોર્ડ અથવા REST API માંથી મેનેજ કરવામાં આવે છે. કોઈ રિવર્સ-પ્રોક્સી અથવા સિસ્ટમ્ડ સેટઅપ જરૂરી નથી.

## બૅકએન્ડ્સ એક નજરે

| બૅકએન્ડ                     | સ્થાયિત્વ                                                          | ખર્ચ                     | સેટઅપ                                            |
| --------------------------- | ------------------------------------------------------------------ | ------------------------ | ------------------------------------------------ |
| **Cloudflare Quick Tunnel** | ક્ષણિક (દરેક રીસ્ટાર્ટ વખતે URL બદલાય છે)                          | મફત                      | શૂન્ય — `cloudflared` આપમેળે ઇન્સ્ટોલ કરે છે     |
| **ngrok**                   | પેઇડ પ્લાન અથવા નિશ્ચિત ડોમેન કૉન્ફિગર કરેલું હોય ત્યાં સુધી સ્થિર | મફત ટિયર + પેઇડ          | ngrok એકાઉન્ટ + authtoken જરૂરી                  |
| **Tailscale Funnel**        | તમારા tailnetમાં દરેક નોડ માટે સ્થિર                               | વ્યક્તિગત ઉપયોગ માટે મફત | Tailscale ઇન્સ્ટોલેશન + લૉગિન + Funnel ACL જરૂરી |

ઇમ્પ્લિમેન્ટેશન્સ `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` અને `src/lib/tailscaleTunnel.ts`માં છે. ત્રણેય `phase`,
`running`, `publicUrl`, `apiUrl`, `targetUrl` અને `lastError` ફીલ્ડ ધરાવતું એકસરખી
રચનાવાળું `status` ઑબ્જેક્ટ પરત કરે છે, જેથી ડૅશબોર્ડ તેમને એકસમાન રીતે રેન્ડર કરી શકે.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts`, `cloudflared`ને ચાઇલ્ડ પ્રોસેસ તરીકે ચલાવે છે. તે
બે મોડને સપોર્ટ કરે છે, જેની પસંદગી named-tunnel કૉન્ફિગ આપવામાં આવ્યું છે કે નહીં તેના આધારે થાય છે:

- **ક્વિક ટનલ (ડિફૉલ્ટ).** `cloudflared tunnel --url
http://localhost:<apiPort>` ચલાવે છે અને stdoutમાંથી ફાળવાયેલ `*.trycloudflare.com` URL
  પાર્સ કરે છે. URL ક્ષણિક હોય છે અને દરેક રીસ્ટાર્ટ વખતે બદલાય છે.
- **નેમ્ડ ટનલ (ઑપ્ટ-ઇન).** જ્યારે `CLOUDFLARED_CONFIG` સ્થાનિક રીતે સંચાલિત
  cloudflared `config.yml` તરફ નિર્દેશ કરે છે, ત્યારે OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run` ચલાવે છે, જે તમને **સ્થિર, નામવાળું હોસ્ટનેમ** આપે છે. કૉન્ફિગ
  ટનલ UUID, `credentials-file` અને `ingress` રૂટિંગ પૂરું પાડે છે, તેથી કોઈ
  `--url` પાસ કરવામાં આવતું નથી અને કોઈ Zero Trust ડૅશબોર્ડ ટોકનની જરૂર પડતી નથી. `run`,
  કૉન્ફિગના સંપૂર્ણ `credentials-file` પાથમાંથી ક્રેડેન્શિયલ્સ વાંચે છે — `cert.pem`
  જરૂરી નથી (તેનો ઉપયોગ માત્ર ટનલ લાઇફસાઇકલ મેનેજમેન્ટ માટે થાય છે).

મુખ્ય વર્તણૂકો:

- **ઑટો-ઇન્સ્ટોલ.** પ્રથમ ઉપયોગ વખતે OmniRoute અધિકૃત GitHub releasesમાંથી નવીનતમ
  `cloudflared` બાઇનરી ડાઉનલોડ કરે છે (સંચાલિત ઇન્સ્ટોલ
  `DATA_DIR/cloudflared/` હેઠળ રહે છે). એક્ઝિક્યુશન પહેલાં ડાઉનલોડ કરેલી ઍસેટનું SHA256,
  રિલીઝ મેનિફેસ્ટ સામે ચકાસવામાં આવે છે.
- **પ્રોસેસ સુપરવિઝન.** cloudflared PID અને નિર્ધારિત URLને
  `quick-tunnel-state.json`માં સાચવવામાં આવે છે, જેથી ડૅશબોર્ડ રિલોડ પછી પણ સ્થિતિ ફરી મેળવી શકે.

### નેમ્ડ ટનલ સેટઅપ (સ્થિર હોસ્ટનેમ)

1. cloudflared CLI વડે સ્થાનિક રીતે સંચાલિત ટનલ બનાવો (એક વખત):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. તમારા હોસ્ટનેમને OmniRouteના સ્થાનિક API પોર્ટ (ડિફૉલ્ટ 20128) તરફ રૂટ કરતી
   `~/.cloudflared/config.yml` ફાઇલ લખો:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRouteને કૉન્ફિગ તરફ નિર્દેશિત કરો અને ટનલને (ફરીથી) શરૂ કરો:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # વૈકલ્પિક — OmniRoute જે હોસ્ટનેમ દર્શાવે છે તેને ઓવરરાઇડ કરે છે; અન્યથા તે
   # કૉન્ફિગના પ્રથમ ingress નિયમમાંથી વાંચવામાં આવે છે:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   ટનલને ક્વિક ટનલની જેમ જ સક્ષમ કરો (નીચે REST / ડૅશબોર્ડ / CLI).
   નેમ્ડ ટનલ સ્ક્રેપ કરવા માટે કોઈ જાહેર URL ઉત્સર્જિત કરતી નથી, તેથી તૈયારીની સ્થિતિ
   cloudflaredના નોંધાયેલા edge કનેક્શન પરથી શોધવામાં આવે છે અને `publicUrl`/`apiUrl`
   `CLOUDFLARED_HOSTNAME` (અથવા કૉન્ફિગના પ્રથમ ingress હોસ્ટનેમ) પરથી દર્શાવવામાં આવે છે.

### REST દ્વારા સક્ષમ / અક્ષમ કરવું

આ એન્ડપોઇન્ટ અલગ `start`/`stop` પાથને બદલે `{action: "enable" | "disable"}` બૉડીનો
ઉપયોગ કરે છે. મેનેજમેન્ટ ઑથ (ઍડમિન સેશન અથવા ઍડમિન API કી) જરૂરી છે.

```bash
# સક્ષમ કરો
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# સ્થિતિ
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# અક્ષમ કરો
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

અથવા ડૅશબોર્ડ દ્વારા: **Settings → Tunnels → Cloudflare**.

### વૈકલ્પિક env vars

| વેરિએબલ                                              | હેતુ                                                                                                                                                                        |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | બાઇનરી પાથને ઓવરરાઇડ કરે છે. જો તે સેટ અને માન્ય હોય, તો OmniRoute તેને ડાઉનલોડ કરવાને બદલે તેનો ઉપયોગ કરે છે.                                                              |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | ટ્રાન્સપોર્ટ પ્રોટોકોલ (ડિફૉલ્ટ `http2`; તેમજ `quic`, `auto`).                                                                                                              |
| `CLOUDFLARED_CONFIG`                                 | સ્થાનિક રીતે સંચાલિત cloudflared `config.yml` નો પાથ. જ્યારે સેટ કરેલું હોય, ત્યારે OmniRoute ક્વિક ટનલને બદલે **નામિત/કાયમી** ટનલ (`tunnel --config <path> run`) ચલાવે છે. |
| `CLOUDFLARED_HOSTNAME`                               | નામિત ટનલ દ્વારા દર્શાવાતા જાહેર હોસ્ટનામને ઓવરરાઇડ કરે છે (દા.ત. `ai.example.com`). સેટ ન હોય ત્યારે, કૉન્ફિગના પ્રથમ `ingress` હોસ્ટનામમાંથી વાંચે છે.                    |

## 2. ngrok

`src/lib/ngrokTunnel.ts` નો ઉપયોગ કરે છે**`@ngrok/ngrok` SDK** (પ્રક્રિયામાં, કોઈ CLI સબપ્રોસેસ નથી). નેટિવ મોડ્યુલને પ્રથમ પ્રારંભમાં આળસપૂર્વક આયાત કરવામાં આવે છે જેથી પ્રીબિલ્ટ બાઈનરી વગરના પ્લેટફોર્મ બૂટ વખતે એપ્લિકેશનને તોડી ન શકે.

### પૂર્વજરૂરીયાતો

1. <https://ngrok.com> પર સાઇન અપ કરો.
2. ngrok ડેશબોર્ડ પરથી તમારા ઓથટોકનની નકલ કરો.
3. તે ક્યાં તો આના દ્વારા પ્રદાન કરો:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, અથવા
   - ડેશબોર્ડ:** સેટિંગ્સ → ટનલ → ngrok** , અથવા
   - REST બોડી (વન-શોટ): `{"action":"enable","authToken":"<token>"}`, ફક્ત આ મશીન અથવા તેના સ્થાનિક નેટવર્કમાંથી સ્વીકારવામાં આવે છે (લૂપબેક અથવા ખાનગી LAN, વિપરીત પ્રોક્સી દ્વારા ક્યારેય નહીં). રિમોટ ડેશબોર્ડ સર્વરના `NGROK_AUTHTOKEN` સાથે ટનલને સક્ષમ કરે છે.

જો બેમાંથી એક પણ ગોઠવાયેલ નથી, તો સ્થિતિ `phase: "needs_auth"` પરત કરે છે.

### REST દ્વારા સક્ષમ / અક્ષમ કરો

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

પ્રતિભાવમાં સોંપેલ `publicUrl` (દા.ત. `https://abcd-1234.ngrok-free.app`) નો સમાવેશ થાય છે. કસ્ટમ ડોમેન્સ, પ્રદેશો અને નીતિ નિયમો ngrok ડેશબોર્ડ — OmniRoute માં ગોઠવેલા હોવા જોઈએ જે ફક્ત સ્થાનિક લક્ષ્ય URL ને SDK પર ફોરવર્ડ કરે છે.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts`, સ્થાનિક API પોર્ટને **Funnel** (સર્વ કરવા માટે
Tailscaleનું જાહેર-ઇન્ટરનેટ ઇગ્રેસ) મારફતે ઉપલબ્ધ કરાવવા માટે સિસ્ટમના
`tailscale` CLIનું સંચાલન કરે છે. તે સંપૂર્ણ જીવનચક્રને સપોર્ટ કરે છે: ઇન્સ્ટૉલ,
લૉગિન, ડેમન પ્રારંભ, સક્ષમ અને અક્ષમ કરવું.

અમલીકરણ `tailscale funnel --bg <port>` (બૅકગ્રાઉન્ડ મોડ) ચલાવે છે. જાહેર URLનું
સ્વરૂપ `https://<machine>.<tailnet>.ts.net/` હોય છે.

### પૂર્વજરૂરિયાતો

1. Tailscale ઇન્સ્ટૉલ કરો (અથવા OmniRouteને તે કરવા દો — નીચેનું `install` એન્ડપૉઇન્ટ જુઓ).
2. સાઇન ઇન કરો (`tailscale login` અથવા OmniRouteના `login` એન્ડપૉઇન્ટ દ્વારા).
3. Tailscale ઍડમિન કન્સોલમાં તમારા tailnet માટે Funnel સક્ષમ કરો:
   <https://login.tailscale.com/admin/settings/features>.

Linux અને macOS પર ડેમન (`tailscaled`)ને નિયંત્રિત કરવા માટે `sudo` જરૂરી છે.
POST એન્ડપૉઇન્ટ વૈકલ્પિક `sudoPassword` ફીલ્ડ સ્વીકારે છે, જેને કૉલના સમયગાળા
માટે OmniRouteના MITM પાસવર્ડ કૅશ (`getCachedPassword` / `setCachedPassword`)
પર ફૉર્વર્ડ કરવામાં આવે છે. Windows અહીં ડિફૉલ્ટ સર્વિસ ઇન્સ્ટૉલેશનનો ઉપયોગ કરે છે:
`C:\Program Files\Tailscale\tailscale.exe`.

### REST એન્ડપૉઇન્ટ

Tailscaleની સપાટી અન્ય બૅકએન્ડ કરતાં વધુ સમૃદ્ધ છે, કારણ કે ઇન્સ્ટૉલેશન,
લૉગિન, ડેમન અને ટનલ અલગ-અલગ બાબતો છે.

| એન્ડપૉઇન્ટ                            | પદ્ધતિ | હેતુ                                                                            |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | એકત્રિત ટનલ સ્થિતિ (`phase`, `tunnelUrl`, `apiUrl`, વગેરે)                      |
| `/api/tunnels/tailscale/check`        | `GET`  | નિમ્ન-સ્તરીય તપાસ: ઇન્સ્ટૉલ થયેલું છે? લૉગ ઇન છે? ડેમન ચાલી રહ્યું છે?          |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale ઇન્સ્ટૉલ કરો (SSE દ્વારા સ્ટ્રીમ કરેલી પ્રગતિ ઇવેન્ટ્સ) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOS પર `tailscaled` શરૂ કરો                                             |
| `/api/tunnels/tailscale/login`        | `POST` | લૉગિન પ્રવાહ શરૂ કરો; બ્રાઉઝરમાં ખોલવા માટે `authUrl` પરત કરે છે                |
| `/api/tunnels/tailscale/enable`       | `POST` | API પોર્ટ માટે Funnel શરૂ કરો                                                   |
| `/api/tunnels/tailscale/disable`      | `POST` | Funnel બંધ કરો                                                                  |

બધા Tailscale એન્ડપૉઇન્ટ માટે વ્યવસ્થાપન પ્રમાણીકરણ આવશ્યક છે
(`routeUtils.ts :: requireTailscaleAuth` જુઓ).

સક્ષમ કરવાનું ઉદાહરણ:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

જો ઍડમિન કન્સોલમાં Funnel સક્ષમ ન હોય, તો પ્રતિસાદમાં
`funnelNotEnabled: true` તેમજ બ્રાઉઝરમાં ખોલવા માટેનું `enableUrl` સામેલ હોય છે.

### વૈકલ્પિક env vars

| વેરિએબલ         | હેતુ                                 |
| --------------- | ------------------------------------ |
| `TAILSCALE_BIN` | `tailscale` બાઇનરી પાથને ઓવરરાઇડ કરો |

## અંતિમ બિંદુ સારાંશ

| અંતિમ બિંદુ                           | પદ્ધતિ | શરીર                                | ઓથ     |
| ------------------------------------- | ------ | ----------------------------------- | ------ |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | સંચાલન |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | સંચાલન |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | સંચાલન |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | સંચાલન |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | સંચાલન |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | સંચાલન |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | સંચાલન |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | સંચાલન |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | સંચાલન |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | સંચાલન |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | સંચાલન |

ત્યાં કોઈ કેન્દ્રિય `/api/settings/tunnels` એન્ડપોઇન્ટ — નથી દરેક બેકએન્ડ સ્વતંત્ર છે.

ngrok `POST` શરીરમાં ફક્ત લૂપબેક અથવા ખાનગી LAN થી `authToken` સ્વીકારે છે; રિમોટ કોલરને `403` મળે છે અને સર્વરના `NGROK_AUTHTOKEN` સાથે ટનલને સક્ષમ કરે છે.

## OAuth કૉલબૅક સંબંધિત બાબતો

જ્યારે તમે OmniRouteને ટનલ દ્વારા જાહેર કરો છો, ત્યારે ડૅશબોર્ડ અને OAuth પ્રવાહોએ
કૉલબૅક URLને `localhost` નહીં, પરંતુ **સાર્વજનિક** હોસ્ટનામના આધારે બનાવવા જોઈએ. અન્યથા
OAuth પ્રદાતા વપરાશકર્તાને એવા URL પર પાછા રીડાયરેક્ટ કરે છે જ્યાં તેના સર્વરો પહોંચી શકતા નથી,
અને હેન્ડશેક નિષ્ફળ જાય છે.

ડૅશબોર્ડમાં ફેરફારો અને સેટિંગ્સ સાચવવા માટે ટનલ હોસ્ટનામને
`NEXT_PUBLIC_BASE_URL`માં નિશ્ચિત કરવાની જરૂર નથી. પ્રમાણિત ડૅશબોર્ડ સેશન-બાઉન્ડ
CSRF ટોકન સાથે સમાન-ઑરિજિન અસુરક્ષિત વિનંતીઓ મોકલે છે, તેથી લૉગ ઇન કર્યા પછી
અલ્પજીવી Cloudflare Quick Tunnel હોસ્ટનો સામાન્ય UI વ્યવસ્થાપન માટે હજુ પણ ઉપયોગ કરી શકાય છે.

આ સેટ કરો:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

અને OAuth શરૂ કરતાં પહેલાં OmniRouteને ફરી શરૂ કરો. અલ્પજીવી Cloudflare Quick
Tunnels માટે દરેક રીસ્ટાર્ટ પછી URL બદલાય છે, તેથી પ્રોડક્શન OAuth ઉપયોગ માટે આરક્ષિત
ડોમેન સાથે ngrok અથવા Tailscale Funnelને પ્રાધાન્ય આપો.

## સ્વાસ્થ્ય અને મોનિટરિંગ

ડૅશબોર્ડ **Settings → Tunnels** હેઠળ ટનલની સ્થિતિ દર્શાવે છે:

- સક્રિય બૅકએન્ડ અને વર્તમાન `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- વર્તમાન સાર્વજનિક URL અને તેમાંથી મેળવેલ API URL (`<publicUrl>/v1`).
- સ્થાનિક લક્ષ્ય URL, જ્યાં ટનલ વિનંતીઓ ફૉર્વર્ડ કરે છે.
- છેલ્લો ભૂલ સંદેશ, જો કોઈ હોય તો.

પ્રોગ્રામેટિક મોનિટરિંગ માટે દરેક બૅકએન્ડના `GET` એન્ડપોઇન્ટને નિયમિત રીતે પોલ કરો. એકસાથે એક કરતાં
વધુ બૅકએન્ડ ચલાવવાની મંજૂરી છે; OmniRoute દરેકને
સ્વતંત્ર રીતે ટ્રૅક કરશે.

## મુશ્કેલીનિવારણ

### "ક્લાઉડફ્લાર્ડ બાઈનરી મળી નથી"

OmniRoute પ્રથમ ઉપયોગ પર ઓટો-ઇન્સ્ટોલ કરવાનો પ્રયાસ કરે છે. જો ઇન્સ્ટોલ અવરોધિત છે (પ્રતિબંધિત નેટવર્ક, GitHub ઍક્સેસ નથી), તો `cloudflared` મેન્યુઅલી ડાઉનલોડ કરો
<https://github.com/cloudflare/cloudflared/releases> અને સેટ
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: ઓથટોકન જરૂરી છે"

`phase: "needs_auth"` એટલે કોઈ ઓથટોકન મળ્યું નથી. `NGROK_AUTHTOKEN` `.env` માં સેટ કરો, તેને ડેશબોર્ડ દ્વારા ગોઠવો, અથવા, આ મશીન અથવા તેના સ્થાનિક નેટવર્કમાંથી, POST બૉડીને સક્ષમ કરોમાં `authToken` પાસ કરો.

### "ટેલસ્કેલ: ફનલ સક્ષમ નથી"

જ્યારે સક્ષમ પ્રતિસાદમાં `funnelNotEnabled: true` સમાવેશ થાય છે, ત્યારે તમારા ટેલનેટ માટે ફનલ અક્ષમ કરવામાં આવે છે. પરત કરેલ `enableUrl` (અથવા એડમિન કન્સોલ ફીચર પેજ) ખોલો અને ફનલને ચાલુ કરો.

### ટનલ URL ફેરફારો બ્રેક OAuth

આરક્ષિત ડોમેન અથવા Tailscale ફનલ (બંને નોડ દીઠ સ્થિર) સાથે ngrok ઉપયોગ કરો. Cloudflare ક્વિક ટનલ ડિઝાઇન દ્વારા ક્ષણિક છે અને લાંબા સમય સુધી OAuth કૉલબૅક્સ માટે ભલામણ કરવામાં આવતી નથી.

### Linux/macOS પર Tailscale માટે પરવાનગી નકારી

`tailscaled` રુટની જરૂર છે. સંબંધિત POST એન્ડપોઇન્ટને `sudoPassword` પ્રદાન કરો, અથવા ડિમન જાતે ચલાવો (`sudo systemctl start tailscaled`).

## આ પણ જુઓ

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — બહાર જતા ટ્રાફિક માટે આઉટબાઉન્ડ પ્રોક્સી (1proxy, SOCKS5, HTTP).
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` સહિતના env varsની સંપૂર્ણ સૂચિ.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — સ્થિર જાહેર હોસ્ટિંગ માટે ટનલિંગના વિકલ્પો.
- સ્રોત: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
