# Tunnels Guide (മലയാളം)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **സത്യത്തിൻ്റെ ഉറവിടം:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute അതിൻ്റെ പ്രാദേശിക സെർവർ (`http://localhost:20128`) മൂന്ന് ടണൽ ബാക്കെൻഡുകളിലൂടെ പൊതു ഇൻ്റർനെറ്റിലേക്ക് തുറന്നുകാട്ടാൻ കഴിയും. ഇത് ഉപയോഗപ്രദമാണ്:

- പൊതുവായി എത്തിച്ചേരാവുന്ന റീഡയറക്ട് URL ആവശ്യമുള്ള ക്ലൗഡ് ദാതാക്കളിൽ നിന്നുള്ള (Antigravity, Gemini, Cursor)OAuth കോൾബാക്കുകൾ.
- ഒരു VM വിന്യസിക്കാതെ ടീമംഗങ്ങളുമായി നിങ്ങളുടെ പ്രാദേശിക ഉദാഹരണം പങ്കിടുന്നു.
- മൊബൈൽ, റിമോട്ട് അല്ലെങ്കിൽ ക്രോസ്-നെറ്റ്വർക്ക് ടെസ്റ്റിംഗ്.

REST ബാക്ക്കെൻഡുകളും കൈകാര്യം ചെയ്യുന്നത് — OmniRoute starts/stops SDK API റിവേഴ്സ്-പ്രോക്സി അല്ലെങ്കിൽ systemd സജ്ജീകരണം ആവശ്യമില്ല.

## ബാക്കെൻഡുകൾ ഒറ്റനോട്ടത്തിൽ

| ബാക്കെൻഡ്                     | സ്ഥിരത                                                 | ചെലവ്                     | സജ്ജീകരണം                                        |
| --------------------------- | ----------------------------------------------------- | ------------------------ | ----------------------------------------------- |
| **Cloudflare Quick Tunnel** | താൽക്കാലികം (ഓരോ റീസ്റ്റാർട്ടിലും URL മാറുന്നു)               | സൗജന്യം                   | ഒന്നുമില്ല — `cloudflared` സ്വയമേവ ഇൻസ്റ്റാൾ ചെയ്യുന്നു   |
| **ngrok**                   | പണമടച്ച പ്ലാനോ സ്ഥിര ഡൊമെയ്നോ കോൺഫിഗർ ചെയ്തിരിക്കുമ്പോൾ സ്ഥിരം | സൗജന്യ ടയർ + പണമടച്ചത്      | ngrok അക്കൗണ്ടും authtoken-ഉം ആവശ്യമാണ്              |
| **Tailscale Funnel**        | നിങ്ങളുടെ tailnet-നുള്ളിലെ ഓരോ നോഡിനും സ്ഥിരം               | വ്യക്തിഗത ഉപയോഗത്തിന് സൗജന്യം | Tailscale ഇൻസ്റ്റാളും ലോഗിനും Funnel ACL-ഉം ആവശ്യമാണ് |

ഇംപ്ലിമെന്റേഷനുകൾ `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, `src/lib/tailscaleTunnel.ts` എന്നിവയിലാണ്. മൂന്നും `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl`, `lastError` എന്നീ ഫീൽഡുകളുള്ള ഒരേ ഘടനയിലെ `status` ഒബ്ജക്റ്റ് തിരികെ നൽകുന്നതിനാൽ ഡാഷ്ബോർഡിന് അവയെ
ഒരേ രീതിയിൽ റെൻഡർ ചെയ്യാനാകും.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts`, `cloudflared`-നെ ഒരു ചൈൽഡ് പ്രോസസ്സായി പ്രവർത്തിപ്പിക്കുന്നു. പേരിട്ട ടണൽ കോൺഫിഗ്
നൽകിയിട്ടുണ്ടോ എന്നതനുസരിച്ച് തിരഞ്ഞെടുക്കപ്പെടുന്ന രണ്ട് മോഡുകൾ ഇതിന് പിന്തുണയുണ്ട്:

- **Quick tunnel (ഡിഫോൾട്ട്).** `cloudflared tunnel --url
http://localhost:<apiPort>` പ്രവർത്തിപ്പിക്കുകയും stdout-ൽ നിന്ന് അനുവദിച്ച `*.trycloudflare.com` URL പാർസ് ചെയ്യുകയും
  ചെയ്യുന്നു. URL-കൾ താൽക്കാലികമാണ്; ഓരോ റീസ്റ്റാർട്ടിലും അവ മാറും.
- **Named tunnel (ഐച്ഛികം).** `CLOUDFLARED_CONFIG`, ലോക്കലായി നിയന്ത്രിക്കപ്പെടുന്ന
  cloudflared `config.yml`-ലേക്ക് ചൂണ്ടുമ്പോൾ OmniRoute, `cloudflared tunnel --no-autoupdate
--config <path> run` പ്രവർത്തിപ്പിക്കുന്നു; ഇതിലൂടെ നിങ്ങൾക്ക് **സ്ഥിരമായ, പേരിട്ട ഹോസ്റ്റ്നെയിം** ലഭിക്കുന്നു. കോൺഫിഗ്
  ടണൽ UUID, `credentials-file`, `ingress` റൂട്ടിംഗ് എന്നിവ നൽകുന്നതിനാൽ
  `--url` കൈമാറുന്നില്ല, Zero Trust ഡാഷ്ബോർഡ് ടോക്കണും ആവശ്യമില്ല. `run`,
  കോൺഫിഗിലെ അബ്സല്യൂട്ട് `credentials-file` പാതയിൽ നിന്ന് ക്രെഡൻഷ്യലുകൾ വായിക്കുന്നു — `cert.pem`
  ആവശ്യമില്ല (അത് ടണൽ ലൈഫ്സൈക്കിൾ മാനേജ്മെന്റിന് മാത്രമാണ് ഉപയോഗിക്കുന്നത്).

പ്രധാന പ്രവർത്തനരീതികൾ:

- **സ്വയമേവ ഇൻസ്റ്റാൾ ചെയ്യൽ.** ആദ്യ ഉപയോഗത്തിൽ, ഔദ്യോഗിക GitHub റിലീസുകളിൽ നിന്ന് ഏറ്റവും പുതിയ `cloudflared`
  ബൈനറി OmniRoute ഡൗൺലോഡ് ചെയ്യുന്നു (നിയന്ത്രിത ഇൻസ്റ്റാൾ
  `DATA_DIR/cloudflared/`-ന് കീഴിലാണ്). ഡൗൺലോഡ് ചെയ്ത അസറ്റിന്റെ SHA256, പ്രവർത്തിപ്പിക്കുന്നതിന് മുമ്പ്
  റിലീസ് മാനിഫെസ്റ്റുമായി താരതമ്യം ചെയ്ത് സ്ഥിരീകരിക്കുന്നു.
- **പ്രോസസ് മേൽനോട്ടം.** റീലോഡുകൾക്കിടയിലും ഡാഷ്ബോർഡിന് സ്റ്റാറ്റസ് പുനരാരംഭിക്കാനായി cloudflared PID-യും കണ്ടെത്തിയ URL-ഉം
  `quick-tunnel-state.json`-ൽ നിലനിർത്തുന്നു.

### പേരിട്ട ടണൽ സജ്ജീകരണം (സ്ഥിര ഹോസ്റ്റ്നെയിം)

1. cloudflared CLI ഉപയോഗിച്ച് ലോക്കലായി നിയന്ത്രിക്കപ്പെടുന്ന ഒരു ടണൽ സൃഷ്ടിക്കുക (ഒറ്റത്തവണ):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. നിങ്ങളുടെ ഹോസ്റ്റ്നെയിമിനെ OmniRoute-ന്റെ ലോക്കൽ
   API പോർട്ടിലേക്ക് (ഡിഫോൾട്ട് 20128) റൂട്ട് ചെയ്യുന്ന `~/.cloudflared/config.yml` എഴുതുക:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. കോൺഫിഗിലേക്ക് OmniRoute-നെ ചൂണ്ടിച്ച ശേഷം ടണൽ (വീണ്ടും) ആരംഭിക്കുക:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # ഐച്ഛികം — OmniRoute റിപ്പോർട്ട് ചെയ്യുന്ന ഹോസ്റ്റ്നെയിം മാറ്റിസ്ഥാപിക്കുന്നു; അല്ലെങ്കിൽ
   # കോൺഫിഗിലെ ആദ്യ ingress റൂളിൽ നിന്ന് വായിക്കും:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   quick tunnel-ന്റെ അതേ രീതിയിൽ ടണൽ പ്രവർത്തനക്ഷമമാക്കുക (REST / ഡാഷ്ബോർഡ് / CLI
   താഴെ). പേരിട്ട ടണൽ ശേഖരിക്കാൻ ഒരു പൊതു URL പുറപ്പെടുവിക്കാത്തതിനാൽ,
   cloudflared-ന്റെ രജിസ്റ്റർ ചെയ്ത edge connection-ൽ നിന്ന് സന്നദ്ധത കണ്ടെത്തുന്നു; `publicUrl`/`apiUrl` എന്നിവ
   `CLOUDFLARED_HOSTNAME`-ൽ നിന്ന് (അല്ലെങ്കിൽ കോൺഫിഗിലെ ആദ്യ ingress ഹോസ്റ്റ്നെയിമിൽ നിന്ന്) റിപ്പോർട്ട് ചെയ്യുന്നു.

### REST വഴി പ്രവർത്തനക്ഷമമാക്കൽ / പ്രവർത്തനരഹിതമാക്കൽ

വേറിട്ട `start`/`stop` പാതകളല്ല, `{action: "enable" | "disable"}` ബോഡിയാണ് എൻഡ്പോയിന്റ് ഉപയോഗിക്കുന്നത്.
മാനേജ്മെന്റ് ഓതന്റിക്കേഷൻ (അഡ്മിൻ സെഷൻ അല്ലെങ്കിൽ അഡ്മിൻ API കീ)
ആവശ്യമാണ്.

```bash
# പ്രവർത്തനക്ഷമമാക്കുക
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# സ്റ്റാറ്റസ്
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# പ്രവർത്തനരഹിതമാക്കുക
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

അല്ലെങ്കിൽ ഡാഷ്ബോർഡ് വഴി: **Settings → Tunnels → Cloudflare**.

### ഐച്ഛിക env vars

| വേരിയബിൾ                                             | ഉദ്ദേശ്യം                                                                                                                                                                                     |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | ബൈനറി പാത്ത് അസാധുവാക്കുന്നു. ഇത് സജ്ജീകരിച്ചിട്ടുണ്ടെന്നും സാധുവാണെന്നും ആണെങ്കിൽ, ഡൗൺലോഡ് ചെയ്യുന്നതിനുപകരം OmniRoute ഇത് ഉപയോഗിക്കുന്നു.                                                                              |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | ട്രാൻസ്പോർട്ട് പ്രോട്ടോക്കോൾ (സ്ഥിരസ്ഥിതി `http2`; `quic`, `auto` എന്നിവയും ലഭ്യമാണ്).                                                                                                                   |
| `CLOUDFLARED_CONFIG`                                 | പ്രാദേശികമായി കൈകാര്യം ചെയ്യുന്ന cloudflared `config.yml`-ലേക്കുള്ള പാത്ത്. ഇത് സജ്ജീകരിച്ചിരിക്കുമ്പോൾ, ക്വിക്ക് ടണലിന് പകരം OmniRoute ഒരു **പേരുള്ള/സ്ഥിരമായ** ടണൽ (`tunnel --config <path> run`) പ്രവർത്തിപ്പിക്കുന്നു. |
| `CLOUDFLARED_HOSTNAME`                               | പേരുള്ള ടണൽ റിപ്പോർട്ട് ചെയ്യുന്ന പബ്ലിക് ഹോസ്റ്റ്നെയിം അസാധുവാക്കുന്നു (ഉദാ. `ai.example.com`). ഇത് സജ്ജീകരിച്ചിട്ടില്ലെങ്കിൽ, കോൺഫിഗിലെ ആദ്യത്തെ `ingress` ഹോസ്റ്റ്നെയിമിൽ നിന്ന് വായിക്കുന്നു.                              |

## 2. ngrok

`src/lib/ngrokTunnel.ts` ഉപയോഗിക്കുന്നു**`@ngrok/ngrok` SDK** (പ്രക്രിയയിലുണ്ട്, CLI ഉപപ്രോസസ് ഇല്ല). നേറ്റീവ് മൊഡ്യൂൾ ആദ്യ ആരംഭത്തിൽ അലസമായി ഇറക്കുമതി ചെയ്യുന്നതിനാൽ പ്രീ-ബിൽറ്റ് ബൈനറികളില്ലാത്ത പ്ലാറ്റ്ഫോമുകൾ ബൂട്ടിൽ ആപ്പ് തകർക്കില്ല.

### മുൻവ്യവസ്ഥകൾ

1. <https://ngrok.com> ൽ സൈൻ അപ്പ് ചെയ്യുക.
2. ngrok ഡാഷ്ബോർഡിൽ നിന്ന് നിങ്ങളുടെ ഓത്ത്ടോക്കൺ പകർത്തുക.
3. ഒന്നുകിൽ ഇത് നൽകുക:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, അല്ലെങ്കിൽ
   - ഡാഷ്ബോർഡ്:** ക്രമീകരണങ്ങൾ → ടണലുകൾ → ngrok** , അല്ലെങ്കിൽ
   - REST ബോഡി (വൺ-ഷോട്ട്): `{"action":"enable","authToken":"<token>"}`, ഈ മെഷീനിൽ നിന്നോ അതിൻ്റെ പ്രാദേശിക നെറ്റ്വർക്കിൽ നിന്നോ മാത്രം സ്വീകരിക്കുന്നു (ലൂപ്പ്ബാക്ക് അല്ലെങ്കിൽ സ്വകാര്യ LAN, ഒരിക്കലും റിവേഴ്സ് പ്രോക്സി വഴിയല്ല). ഒരു റിമോട്ട് ഡാഷ്ബോർഡ് സെർവറിൻ്റെ `NGROK_AUTHTOKEN` ഉപയോഗിച്ച് ടണൽ പ്രവർത്തനക്ഷമമാക്കുന്നു.

രണ്ടും കോൺഫിഗർ ചെയ്തിട്ടില്ലെങ്കിൽ, സ്റ്റാറ്റസ് `phase: "needs_auth"` നൽകുന്നു.

### REST വഴി പ്രവർത്തനക്ഷമമാക്കുക / പ്രവർത്തനരഹിതമാക്കുക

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

പ്രതികരണത്തിൽ നിയുക്ത `publicUrl` ഉൾപ്പെടുന്നു (ഉദാ `https://abcd-1234.ngrok-free.app`). ഇഷ്ടാനുസൃത ഡൊമെയ്നുകളും പ്രദേശങ്ങളും നയ നിയമങ്ങളും ngrok ഡാഷ്ബോർഡിൽ കോൺഫിഗർ ചെയ്യണം — OmniRoute തന്നെ പ്രാദേശിക ടാർഗെറ്റ് URL SDK ലേക്ക് കൈമാറുന്നു.

## 3. Tailscale Funnel

ലോക്കൽ API പോർട്ട് തുറന്നുകാട്ടാൻ `src/lib/tailscaleTunnel.ts` സിസ്റ്റം `tailscale` CLI ക്രമീകരിക്കുന്നു** ഫണൽ** (സേവനത്തിനായുള്ള Tailscale യുടെ പൊതു-ഇൻ്റർനെറ്റ് എഗ്രസ്). ഇത് മുഴുവൻ ജീവിതചക്രത്തെയും പിന്തുണയ്ക്കുന്നു: ഇൻസ്റ്റാൾ ചെയ്യുക, ലോഗിൻ ചെയ്യുക, ഡെമൺ ആരംഭിക്കുക, പ്രവർത്തനക്ഷമമാക്കുക, പ്രവർത്തനരഹിതമാക്കുക.

നടപ്പിലാക്കൽ `tailscale funnel --bg <port>` (പശ്ചാത്തല മോഡ്) ആവശ്യപ്പെടുന്നു. പൊതു URL ന് `https://<machine>.<tailnet>.ts.net/` ആകൃതിയുണ്ട്.

### മുൻവ്യവസ്ഥകൾ

1. Tailscale ഇൻസ്റ്റാൾ ചെയ്യുക (അല്ലെങ്കിൽ OmniRoute അത് ചെയ്യട്ടെ — താഴെയുള്ള `install` എൻഡ്പോയിൻ്റ് കാണുക).
2. സൈൻ ഇൻ ചെയ്യുക (`tailscale login` അല്ലെങ്കിൽ OmniRoute's `login` എൻഡ്പോയിൻ്റ് വഴി).
3. Tailscale അഡ്മിൻ കൺസോളിൽ നിങ്ങളുടെ ടെയിൽനെറ്റിനായി ഫണൽ പ്രവർത്തനക്ഷമമാക്കുക:
   <https://login.tailscale.com/admin/settings/features>.

Linux, macOS എന്നിവയിൽ ഡെമൺ (`tailscaled`) നിയന്ത്രിക്കാൻ `sudo` ആവശ്യമാണ്. POST എൻഡ്പോയിൻ്റുകൾ ഒരു ഓപ്ഷണൽ `sudoPassword` ഫീൽഡ് സ്വീകരിക്കുന്നു, അത് കോളിൻ്റെ സമയത്തേക്ക് OmniRoute ൻ്റെ MITM പാസ്വേഡ് കാഷെയിലേക്ക് (`getCachedPassword` / `setCachedPassword`) കൈമാറുന്നു. Windows `C:\Program Files\Tailscale\tailscale.exe` ൽ സ്ഥിരസ്ഥിതി സേവന ഇൻസ്റ്റാളേഷൻ ഉപയോഗിക്കുന്നു.

### എന്താണ് മാറ്റം പ്രവർത്തനക്ഷമമാക്കുകയും നിർത്തുകയും ചെയ്യുക

OmniRoute സ്വന്തം API പോർട്ടിലേക്ക് വിരൽ ചൂണ്ടിക്കൊണ്ട് Tailscale: `/` പോർട്ട് 443-ൽ ഒരു എൻട്രി കൈകാര്യം ചെയ്യുന്നു.

**പ്രവർത്തനക്ഷമമാക്കുക** ആ എൻട്രി തുറക്കുന്നു. മറ്റൊരു Tailscale എൻട്രി വഴി പോർട്ട് 443 ഉപയോഗത്തിലായിരിക്കുമ്പോൾ, അല്ലെങ്കിൽ നിലവിലെ എൻട്രികൾ വായിക്കാൻ കഴിയാത്തപ്പോൾ, അത് `409` കാരണം സഹിതം ഉത്തരം നൽകുകയും ഒന്നും മാറ്റാതിരിക്കുകയും ചെയ്യുന്നു.

**നിർത്തുക** ആ എൻട്രി അടയ്ക്കുന്നു, തുടർന്ന് അത് സ്ഥിരീകരിക്കുന്നതിന് എൻട്രികൾ വീണ്ടും വായിക്കുന്നു. അത് സ്ഥിരീകരിക്കാൻ കഴിയുന്നില്ലെങ്കിൽ, അത് `500` ഉത്തരം നൽകുന്നു, തുരങ്കം പ്രവർത്തനക്ഷമമാക്കിയതായി അടയാളപ്പെടുത്തി, നിങ്ങൾക്ക് `tailscale funnel status` ഉപയോഗിച്ച് സംസ്ഥാനം പരിശോധിക്കാം. ഉത്തരത്തിന് രണ്ട് ഫീൽഡുകൾ കൂടി ഉണ്ട്:

| ഫീൽഡ്     | മൂല്യം             | അർത്ഥം                                                                  |
| -------- | ---------------- | ---------------------------------------------------------------------- |
| `funnel` | `closed`         | ഫണൽ അടച്ചിരിക്കുന്നു                                                        |
| `funnel` | `closed_port`    | ഫണൽ അടച്ചിരിക്കുന്നു, 443 പോർട്ട് മുഴുവനായും ഫണൽ ഇപ്പോൾ ഓഫാണ്                      |
| `funnel` | `open_elsewhere` | OmniRoute യുടെ എൻട്രി അടച്ചു, എന്നാൽ മറ്റൊന്ന് പോർട്ട് 443 തുറന്ന് സൂക്ഷിക്കുന്നു         |
| `daemon` | `stopped`        | OmniRoute `tailscaled` ആരംഭിച്ചു, അത് അവസാനിച്ചു                            |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` ആരംഭിച്ചിട്ടില്ല, അതിനാൽ അത് പ്രവർത്തിക്കുന്നു            |
| `daemon` | `needs_password` | OmniRoute `tailscaled` ആരംഭിച്ചു, പക്ഷേ അത് നിർത്താൻ `sudoPassword` ആവശ്യമാണ് |
| `daemon` | `unverified`     | OmniRoute `tailscaled` ആരംഭിച്ചുവെന്നോ അത് അവസാനിച്ചുവെന്നോ ഉറപ്പില്ല           |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` ആരംഭിച്ചു, പക്ഷേ അതിലൂടെ മറ്റെന്തെങ്കിലും നൽകുന്നു         |

Windows യിൽ, Tailscale എന്നത് മുഴുവൻ മെഷീൻ്റെയും സേവനമാണ്, OmniRoute ഒരിക്കലും അത് നിർത്തുന്നില്ല.

### REST അവസാന പോയിൻ്റുകൾ

ഇൻസ്റ്റാളേഷൻ, ലോഗിൻ, ഡെമൺ, ടണൽ എന്നിവ പ്രത്യേക ആശങ്കകളായതിനാൽ Tailscale മറ്റ് ബാക്കെൻഡുകളേക്കാൾ സമ്പന്നമായ ഉപരിതലമുണ്ട്.

| അവസാന പോയിൻ്റ്                          | രീതി   | ഉദ്ദേശം                                                               |
| ------------------------------------- | ------ | -------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | സമാഹരിച്ച ടണൽ നില (`phase`, `tunnelUrl`, `apiUrl`, മുതലായവ)            |
| `/api/tunnels/tailscale/check`        | `GET`  | ലോവർ ലെവൽ ചെക്ക്: ഇൻസ്റ്റാൾ ചെയ്തിട്ടുണ്ടോ? ലോഗിൻ ചെയ്തിട്ടുണ്ടോ? ഡെമൺ ഓടുന്നത്?    |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale (SSE-സ്ട്രീം ചെയ്ത പ്രോഗ്രസ് ഇവൻ്റുകൾ) — Linux/macOS ഇൻസ്റ്റാൾ ചെയ്യുക |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOS ൽ `tailscaled` ആരംഭിക്കുക                                  |
| `/api/tunnels/tailscale/login`        | `POST` | ലോഗിൻ ഫ്ലോ ആരംഭിക്കുക; ഒരു ബ്രൗസറിൽ തുറക്കാൻ `authUrl` നൽകുന്നു                |
| `/api/tunnels/tailscale/enable`       | `POST` | API പോർട്ടിനായുള്ള ഫണൽ ആരംഭിക്കുക                                         |
| `/api/tunnels/tailscale/disable`      | `POST` | ഫണൽ നിർത്തുക                                                           |

എല്ലാ Tailscale എൻഡ് പോയിൻ്റുകൾക്കും മാനേജ്മെൻ്റ് ഓത്ത് ആവശ്യമാണ് ( `routeUtils.ts :: requireTailscaleAuth` കാണുക).

ഉദാഹരണം പ്രവർത്തനക്ഷമമാക്കുക:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

അഡ്മിൻ കൺസോളിൽ ഫണൽ പ്രവർത്തനക്ഷമമാക്കിയിട്ടില്ലെങ്കിൽ, പ്രതികരണത്തിൽ ബ്രൗസറിൽ തുറക്കാൻ `funnelNotEnabled: true` കൂടാതെ ഒരു `enableUrl` ഉൾപ്പെടുന്നു.

### ഓപ്ഷണൽ env vars

| വേരിയബിൾ        | ഉദ്ദേശം                          |
| --------------- | ------------------------------- |
| `TAILSCALE_BIN` | `tailscale` ബൈനറി പാത അസാധുവാക്കുക |

## എൻഡ്പോയിൻ്റ് സംഗ്രഹം

| അവസാന പോയിൻ്റ്                          | രീതി   | ശരീരം                               | ഓത്ത്       |
| ------------------------------------- | ------ | ----------------------------------- | --------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | മാനേജ്മെൻ്റ് |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | മാനേജ്മെൻ്റ് |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | മാനേജ്മെൻ്റ് |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | മാനേജ്മെൻ്റ് |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | മാനേജ്മെൻ്റ് |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | മാനേജ്മെൻ്റ് |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | മാനേജ്മെൻ്റ് |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | മാനേജ്മെൻ്റ് |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | മാനേജ്മെൻ്റ് |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | മാനേജ്മെൻ്റ് |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | മാനേജ്മെൻ്റ് |

സെൻട്രൽ `/api/settings/tunnels` എൻഡ്പോയിൻ്റ് — ഇല്ല ഓരോ ബാക്കെൻഡും സ്വതന്ത്രമാണ്.

ngrok `POST` ശരീരത്തിൽ ഒരു `authToken` സ്വീകരിക്കുന്നത് ലൂപ്പ്ബാക്കിൽ നിന്നോ സ്വകാര്യ LAN നിന്നോ മാത്രമാണ്; ഒരു റിമോട്ട് കോളർക്ക് `403` ലഭിക്കുകയും സെർവറിൻ്റെ `NGROK_AUTHTOKEN` ഉപയോഗിച്ച് ടണൽ പ്രവർത്തനക്ഷമമാക്കുകയും ചെയ്യുന്നു.

## OAuth കോൾബാക്ക് പരിഗണനകൾ

ഒരു ടണൽ വഴി OmniRoute ലഭ്യമാക്കുമ്പോൾ, ഡാഷ്ബോർഡും OAuth ഫ്ലോകളും കോൾബാക്ക്
URL-കൾ `localhost`-ന് എതിരെയല്ല, **പബ്ലിക്** ഹോസ്റ്റ്നെയിമിന് എതിരെയാണ്
നിർമ്മിക്കേണ്ടത്. അല്ലെങ്കിൽ OAuth പ്രൊവൈഡർ ഉപയോക്താവിനെ അതിന്റെ സെർവറുകൾക്ക്
എത്തിച്ചേരാനാകാത്ത ഒരു URL-ലേക്ക് തിരിച്ചുവിടുകയും ഹാൻഡ്ഷേക്ക് പരാജയപ്പെടുകയും ചെയ്യും.

ഡാഷ്ബോർഡ് തിരുത്തലുകൾക്കും ക്രമീകരണങ്ങൾ സംരക്ഷിക്കുന്നതിനും ടണൽ ഹോസ്റ്റ്നെയിം
`NEXT_PUBLIC_BASE_URL`-ൽ സ്ഥിരപ്പെടുത്തേണ്ടതില്ല. പ്രാമാണീകരിച്ച ഡാഷ്ബോർഡ്,
സെഷനുമായി ബന്ധിപ്പിച്ച CSRF ടോക്കൺ ഉപയോഗിച്ച് ഒരേ ഒറിജിനിലേക്കുള്ള സുരക്ഷിതമല്ലാത്ത
അഭ്യർത്ഥനകൾ അയയ്ക്കുന്നതിനാൽ, ലോഗിൻ ചെയ്തശേഷമുള്ള സാധാരണ UI മാനേജ്മെന്റിന്
താൽക്കാലിക Cloudflare Quick Tunnel ഹോസ്റ്റുകൾ തുടർന്നും ഉപയോഗിക്കാം.

ഇങ്ങനെ സജ്ജമാക്കുക:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

OAuth ആരംഭിക്കുന്നതിനുമുമ്പ് OmniRoute പുനരാരംഭിക്കുക. താൽക്കാലിക Cloudflare Quick
Tunnels-ൽ ഓരോ പുനരാരംഭത്തിനുശേഷവും URL മാറുന്നതിനാൽ, പ്രൊഡക്ഷൻ OAuth
ഉപയോഗത്തിനായി റിസർവ് ചെയ്ത ഡൊമെയ്നുള്ള ngrok അല്ലെങ്കിൽ Tailscale Funnel
തിരഞ്ഞെടുക്കുന്നതാണ് ഉചിതം.

## ആരോഗ്യം, നിരീക്ഷണം

ഡാഷ്ബോർഡ് **Settings → Tunnels** എന്നതിന് കീഴിൽ ടണലിന്റെ നില കാണിക്കുന്നു:

- സജീവമായ ബാക്ക്എൻഡ്(കൾ), നിലവിലെ `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- നിലവിലെ പബ്ലിക് URL, അതിൽനിന്ന് ലഭിക്കുന്ന API URL (`<publicUrl>/v1`).
- ടണൽ ഫോർവേഡ് ചെയ്യുന്ന ലോക്കൽ ടാർഗറ്റ് URL.
- എന്തെങ്കിലും ഉണ്ടെങ്കിൽ, അവസാനത്തെ പിശക് സന്ദേശം.

പ്രോഗ്രാമാറ്റിക് നിരീക്ഷണത്തിനായി ഓരോ ബാക്ക്എൻഡിന്റെയും `GET` എൻഡ്പോയിന്റുകൾ
പോൾ ചെയ്യുക. ഒരേസമയം ഒന്നിലധികം ബാക്ക്എൻഡുകൾ പ്രവർത്തിപ്പിക്കാൻ അനുമതിയുണ്ട്;
OmniRoute ഓരോന്നിനെയും സ്വതന്ത്രമായി ട്രാക്ക് ചെയ്യും.

## ട്രബിൾഷൂട്ടിംഗ്

### "ക്ലൗഡ്ഫ്ലേർഡ് ബൈനറി കണ്ടെത്തിയില്ല"

ആദ്യ ഉപയോഗത്തിൽ തന്നെOmniRoute ഓട്ടോ-ഇൻസ്റ്റാൾ ചെയ്യാൻ ശ്രമിക്കുന്നു. ഇൻസ്റ്റാളേഷൻ തടഞ്ഞിട്ടുണ്ടെങ്കിൽ (നിയന്ത്രിത നെറ്റ്വർക്ക്, GitHub ആക്സസ് ഇല്ല), `cloudflared` സ്വമേധയാ ഡൗൺലോഡ് ചെയ്യുക
<https://github.com/cloudflare/cloudflared/releases> ആൻഡ് സെറ്റ്
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: ആധികാരികത ആവശ്യമാണ്"

`phase: "needs_auth"` എന്നാൽ ആധികാരികത കണ്ടെത്തിയില്ല എന്നാണ് അർത്ഥമാക്കുന്നത്. `.env` ൽ `NGROK_AUTHTOKEN` സജ്ജമാക്കുക, ഡാഷ്ബോർഡ് വഴി കോൺഫിഗർ ചെയ്യുക, അല്ലെങ്കിൽ, ഈ മെഷീനിൽ നിന്നോ അതിൻ്റെ ലോക്കൽ നെറ്റ്വർക്കിൽ നിന്നോ, POST ബോഡി പ്രാപ്തമാക്കുന്നതിൽ `authToken` പാസ്സാക്കുക.

### "ടെയിൽസ്കെയിൽ: ഫണൽ പ്രവർത്തനക്ഷമമാക്കിയിട്ടില്ല"

പ്രവർത്തനക്ഷമമാക്കുന്ന പ്രതികരണത്തിൽ `funnelNotEnabled: true` ഉൾപ്പെടുമ്പോൾ, നിങ്ങളുടെ ടെയിൽനെറ്റിനായി ഫണൽ പ്രവർത്തനരഹിതമാകും. തിരികെ ലഭിച്ച `enableUrl` (അല്ലെങ്കിൽ അഡ്മിൻ കൺസോൾ ഫീച്ചർ പേജ്) തുറന്ന് ഫണൽ ഓണാക്കുക.

### "പോർട്ട് 443 ഇതിനകം മറ്റൊരു Tailscale എൻട്രി ഉപയോഗത്തിലാണ്"

പോർട്ട് 443 എന്താണ് ഉപയോഗിക്കുന്നതെന്ന് കാണാൻ `tailscale serve status` പ്രവർത്തിപ്പിക്കുക. ആ എൻട്രി മറ്റൊരു പോർട്ടിലേക്ക് നീക്കുക അല്ലെങ്കിൽ അത് ഓഫ് ചെയ്യുക, തുടർന്ന് ഫണൽ വീണ്ടും പ്രവർത്തനക്ഷമമാക്കുക.

### ടണൽ URL മാറ്റങ്ങൾ ബ്രേക്ക് OAuth

ഒരു റിസർവ്ഡ് ഡൊമെയ്ൻ അല്ലെങ്കിൽ Tailscale Funnel (രണ്ടും സ്ഥിരതയുള്ള ഓരോ നോഡും) ഉപയോഗിച്ച് ngrok ഉപയോഗിക്കുക. Cloudflare ദ്രുത തുരങ്കങ്ങൾ രൂപകല്പന പ്രകാരം എഫെമെറൽ ആണ്, ദീർഘകാല OAuth കോൾബാക്കുകൾക്ക് ശുപാർശ ചെയ്യുന്നില്ല.

### Tailscale യ്ക്കുള്ള Linux/macOS യുടെ അനുമതി നിരസിച്ചു

`tailscaled` റൂട്ട് ആവശ്യമാണ്. പ്രസക്തമായ POST അവസാന പോയിൻ്റിലേക്ക് `sudoPassword` നൽകുക, അല്ലെങ്കിൽ ഡെമൺ സ്വയം പ്രവർത്തിപ്പിക്കുക (`sudo systemctl start tailscaled`).

## ഇതും കാണുക

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — ഔട്ട്ഗോയിംഗ് ട്രാഫിക്കിനായുള്ള ഔട്ട്ബൗണ്ട് പ്രോക്സി (1proxy, SOCKS5, HTTP).
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL` ഉൾപ്പെടെയുള്ള പരിസ്ഥിതി വേരിയബിളുകളുടെ പൂർണ്ണ പട്ടിക.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — സ്ഥിരതയുള്ള പൊതു ഹോസ്റ്റിംഗിനായി ടണലിംഗിനുള്ള ബദൽ മാർഗങ്ങൾ.
- ഉറവിടം: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
