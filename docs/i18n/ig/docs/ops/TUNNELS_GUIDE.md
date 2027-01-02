# Tunnels Guide (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Isi mmalite nke eziokwu:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute nwere ike ikpughe ihe nkesa mpaghara ya (`http://localhost:20128`) na ịntanetị ọha site na azụ azụ azụ azụ atọ. Nke a bara uru maka:

- oku azụ OAuth sitere n'aka ndị na-eweta igwe ojii (Antigravity, Gemini, Cursor) chọrọ ntụgharị URL nwere ike iru n'ihu ọha.
- Ịkekọrịta ihe atụ mpaghara gị na ndị otu egwuregwu na-ebugaghị VM.
- Nnwale ekwentị mkpanaaka, nke dịpụrụ adịpụ, ma ọ bụ cross-network.

A na-ejikwa azụ azụ atọ a n'ime usoro — OmniRoute starts/stops ọnụọgụ abụọ dị n'okpuru ma ọ bụ SDK sitere na dashboard ma ọ bụ REST API. Ọ dịghị reverse-proxy ma ọ bụ nhazi usoro achọrọ.

## Nchịkọta backend

| Backend                     | Ịdịgide                                                          | Ọnụ ahịa                 | Nhazi                                         |
| --------------------------- | ---------------------------------------------------------------- | ------------------------ | --------------------------------------------- |
| **Cloudflare Quick Tunnel** | Nwa oge (URL na-agbanwe na mmalitegharị ọ bụla)                  | N'efu                    | Ọ dịghị — ọ na-etinye `cloudflared` n'onwe ya |
| **ngrok**                   | Na-adịgide mgbe ahaziri atụmatụ akwụ ụgwọ ma ọ bụ domain edoziri | Ọkwa efu + akwụ ụgwọ     | Chọrọ akaụntụ ngrok + authtoken               |
| **Tailscale Funnel**        | Na-adịgide maka node ọ bụla n'ime tailnet gị                     | N'efu maka ojiji nkeonwe | Chọrọ itinye Tailscale + nbanye + Funnel ACL  |

Mmejuputa ndị ahụ dị na `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts`, na `src/lib/tailscaleTunnel.ts`. Ha atọ na-eweghachi
object `status` nwere otu ụdị, nke nwere mpaghara `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl`, na `lastError`, ka dashboard nwee ike igosipụta ha n'otu ụzọ.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` na-agba `cloudflared` dịka child process. Ọ na-akwado
ọnọdụ abụọ, nke a na-ahọrọ dabere na ma e nyere nhazi named-tunnel:

- **Quick tunnel (ndabara).** Na-agba `cloudflared tunnel --url
http://localhost:<apiPort>` ma na-enyocha URL `*.trycloudflare.com` e kenyere
  site na stdout. URL ndị a bụ nwa oge ma na-agbanwe na mmalitegharị ọ bụla.
- **Named tunnel (nhọrọ).** Mgbe `CLOUDFLARED_CONFIG` na-atụ aka na
  `config.yml` nke cloudflared a na-ejikwa na mpaghara, OmniRoute na-agba `cloudflared tunnel --no-autoupdate
--config <path> run`, nke na-enye gị **hostname aha ya doro anya ma na-adịgide**. Nhazi ahụ
  na-enye UUID nke ọwara, `credentials-file`, na ntụgharị `ingress`, ya mere anaghị
  enyefe `--url`, achọghịkwa token dashboard Zero Trust. `run` na-agụ
  credentials site na path `credentials-file` zuru oke dị na nhazi ahụ — achọghị `cert.pem`
  (a na-eji nke ahụ naanị maka njikwa usoro ndụ ọwara).

Omume ndị dị mkpa:

- **Ntinye akpaka.** N'iji ya nke mbụ, OmniRoute na-ebudata binary `cloudflared`
  kacha ọhụrụ site na releases GitHub gọọmentị (ntinye a na-ejikwa dị n'okpuru
  `DATA_DIR/cloudflared/`). A na-enyocha SHA256 nke asset ebudatara megide manifest nke
  release ahụ tupu e mee ya.
- **Nlekọta process.** A na-echekwa PID nke cloudflared na URL a chọpụtara na
  `quick-tunnel-state.json` ka dashboard nwee ike ịmaliteghachi igosi status mgbe a reload.

### Nhazi named tunnel (hostname na-adịgide)

1. Jiri cloudflared CLI mepụta ọwara a na-ejikwa na mpaghara (naanị otu ugboro):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Dee `~/.cloudflared/config.yml` nke na-atụgharị hostname gị gaa na port API mpaghara
   nke OmniRoute (ndabara bụ 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Mee ka OmniRoute tụọ aka na nhazi ahụ ma (malitegharị) ọwara ahụ:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # nhọrọ — na-edochi hostname OmniRoute na-akọ; ma ọ bụghị ya, a ga-agụ ya site na
   # iwu ingress mbụ nke nhazi ahụ:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Kwado ọwara ahụ n'otu ụzọ ahụ dịka quick tunnel (REST / dashboard / CLI
   dị n'okpuru). Named tunnel anaghị ewepụta URL ọha a ga-enyocha, ya mere a na-achọpụta
   ịdị njikere site na njikọ edge nke cloudflared debanyere aha, a na-akọkwa `publicUrl`/`apiUrl`
   site na `CLOUDFLARED_HOSTNAME` (ma ọ bụ hostname ingress mbụ nke nhazi ahụ).

### Kwado / gbanyụọ site na REST

Endpoint ahụ na-eji body `{action: "enable" | "disable"}`, ọ bụghị path
`start`/`stop` dị iche iche. Achọrọ njirimara njikwa (session admin ma ọ bụ igodo API admin).

```bash
# Kwado
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Ọnọdụ
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Gbanyụọ
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Ma ọ bụ site na dashboard: **Settings → Tunnels → Cloudflare**.

### Env vars nhọrọ

| Ngbanwe                                              | Ebumnuche                                                                                                                                                                                    |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Dochie ụzọ faịlụ binary ahụ. Ọ bụrụ na edobere ya ma bụrụ nke ziri ezi, OmniRoute ga-eji ya kama ibudata ya.                                                                                 |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Protocol mbufe (ndabara bụ `http2`; e nwekwara `quic`, `auto`).                                                                                                                              |
| `CLOUDFLARED_CONFIG`                                 | Ụzọ gaa na cloudflared `config.yml` a na-elekọta na mpaghara. Mgbe edobere ya, OmniRoute na-agba ọwara **nwere aha/na-adịgide adịgide** (`tunnel --config <path> run`) kama ọwara ngwa ngwa. |
| `CLOUDFLARED_HOSTNAME`                               | Dochie aha nnabata ọha nke ọwara nwere aha na-akọ (dịka `ai.example.com`). Mgbe edoghị ya, a na-agụ ya site na aha nnabata `ingress` mbụ dị na nhazi ahụ.                                    |

## 2. ngrok

`src/lib/ngrokTunnel.ts` na-eji**`@ngrok/ngrok` SDK** (n'ime usoro, enweghị usoro CLI ). A na-ebubata modul nke ala ahụ n'ume n'isi mmalite nke mbụ ka nyiwe na-enweghị ọnụọgụ abụọ e bugoro ụzọ ghara imebi ngwa na buut.

### Ihe achọrọ

1. Debanye aha na <https://ngrok.com>.
2. Detuo akwụkwọ ikike gị site na dashboard ngrok.
3. Nye ya site na:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ma ọ bụ
   - Dashboard:** Ntọala → Tunnels → ngrok** , ma ọ bụ
   - ahụ REST (otu agba): `{"action":"enable","authToken":"<token>"}`, anara naanị site na igwe a ma ọ bụ netwọkụ mpaghara ya (loopback ma ọ bụ LAN nzuzo, ọ dịghị mgbe ọ bụla site na onye nnọchi anya). Dashboard dịpụrụ adịpụ na-eme ka ọwara ahụ nwee `NGROK_AUTHTOKEN` nkesa.

Ọ bụrụ na ahazighị nke ọ bụla, ọkwa ga-alaghachi `phase: "needs_auth"`.

### Kwado/ gbanyụọ site na REST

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

Nzaghachi gụnyere `publicUrl` ekenyere (dịka `https://abcd-1234.ngrok-free.app`). A ga-ahazirịrị ngalaba omenala, mpaghara na iwu amụma na ngrok dashboard — OmniRoute n'onwe ya na-ebuga URL mpaghara na SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` na-ahazi usoro `tailscale` CLI iji kpughee ọdụ ụgbọ mmiri API mpaghara site na** Funnel** (Tailscale's public-internet egress maka ozi). Ọ na-akwado okirikiri ndụ zuru oke: wụnye, nbanye, mmalite daemon, gbanye, gbanyụọ.

Mmejuputa a na-akpọ `tailscale funnel --bg <port>` (ụdị ndabere). URL ọha nwere udi `https://<machine>.<tailnet>.ts.net/`.

### Ihe achọrọ

1. Wụnye Tailscale (ma ọ bụ ka OmniRoute mee ya — hụ ebe njedebe `install` n'okpuru).
2. Banye (`tailscale login` ma ọ bụ site na njedebe OmniRoute's `login` ).
3. Kwado Funnel maka tailnet gị na njikwa njikwa Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

Na Linux na macOS daemon (`tailscaled`) chọrọ ka `sudo` jikwaa. Ebe njedebe POST na-anabata oghere `sudoPassword` nhọrọ nke ezigara na cache paswọọdụ OmniRoute's MITM (`getCachedPassword` / `setCachedPassword`) maka ogologo oge oku a. Windows na-eji ọrụ arụnyere na `C:\Program Files\Tailscale\tailscale.exe`.

### Ihe Kwado na Kwụsị mgbanwe

OmniRoute na-ejikwa otu ntinye na Tailscale: `/` na ọdụ ụgbọ mmiri 443, na-atụ aka na ọdụ ụgbọ mmiri API nke ya.

**Kwado** mepee ntinye ahụ. Mgbe ọdụ ụgbọ mmiri 443 ejirila Tailscale ọzọ, ma ọ bụ mgbe enweghị ike ịgụ ihe ndenye dị ugbu a, ọ na-aza `409` na ihe kpatara ya ma gbanwee ihe ọ bụla.

**Kwụsị** mechie ntinye ahụ, wee gụọ ndenye ahụ ọzọ iji kwado ya. Ọ bụrụ na enweghị ike ịkwado nke ahụ, ọ na-aza `500`, ọwara ahụ na-anọkwa akara ka enyere ya, ma ị nwere ike ịlele steeti na `tailscale funnel status`. Azịza ya nwere mpaghara abụọ ọzọ:

| Ubi      | Uru              | Pụtara                                                                 |
| -------- | ---------------- | ---------------------------------------------------------------------- |
| `funnel` | `closed`         | Emechiri Funnel ahụ                                                    |
| `funnel` | `closed_port`    | Emechiri Funnel, ma Funnel anọghị ugbu a maka ọdụ ụgbọ mmiri 443 niile |
| `funnel` | `open_elsewhere` | A na-emechi ntinye OmniRoute, mana nke ọzọ na-emepe ọdụ ụgbọ mmiri 443 |
| `daemon` | `stopped`        | OmniRoute amalitela `tailscaled`, o wee kwụsị                          |
| `daemon` | `not_ours`       | OmniRoute amaliteghị `tailscaled`, ya mere ọ na-aga n'ihu na-agba ọsọ  |
| `daemon` | `needs_password` | OmniRoute malitere `tailscaled`, mana ọ chọrọ `sudoPassword` ịkwụsị ya |
| `daemon` | `unverified`     | O doro anya na OmniRoute malitere `tailscaled`, ma ọ bụ na ọ kwụsịrị   |
| `daemon` | `kept_in_use`    | OmniRoute malitere `tailscaled`, ma ihe ọzọ na-eje ozi site na ya      |

Na Windows, Tailscale bụ ọrụ nke igwe dum na OmniRoute anaghị akwụsị ya.

### REST njedebe

Tailscale nwere elu dị elu karịa azụ azụ ndị ọzọ n'ihi na ntinye, nbanye, daemon, na ọwara bụ nchegbu dị iche iche.

| Ebe njedebe                           | Usoro  | Ebumnuche                                                       |
| ------------------------------------- | ------ | --------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Ọkwa ọwara agbakọtara (`phase`, `tunnelUrl`, `apiUrl`, wdg)     |
| `/api/tunnels/tailscale/check`        | `GET`  | Nlele ọkwa dị ala: arụnyere? banye? daemon na-agba ọsọ?         |
| `/api/tunnels/tailscale/install`      | `POST` | Wụnye Tailscale (mmemme ọganihu nke SSE) — Linux/macOS          |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Malite `tailscaled` na Linux/macOS                              |
| `/api/tunnels/tailscale/login`        | `POST` | Malite nbanye nbanye; weghachi `authUrl` imepe na ihe nchọgharị |
| `/api/tunnels/tailscale/enable`       | `POST` | Malite Funnel maka ọdụ ụgbọ mmiri API                           |
| `/api/tunnels/tailscale/disable`      | `POST` | Kwụsị Funnel ahụ                                                |

Ebe ngwụcha Tailscale niile chọrọ nyocha njikwa (lee `routeUtils.ts :: requireTailscaleAuth`).

Ọmụmaatụ nyere:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Ọ bụrụ na agbanyere Funnel na njikwa njikwa, nzaghachi a gụnyere `funnelNotEnabled: true` gbakwunyere `enableUrl` imepe na ihe nchọgharị.

### Nhọrọ env vars

| Na-agbanwe agbanwe | Ebumnuche                        |
| ------------------ | -------------------------------- |
| `TAILSCALE_BIN`    | Wepụ ụzọ ọnụọgụ abụọ `tailscale` |

## Nchịkọta njedebe

| Ebe njedebe                           | Usoro  | Ahụ                                 | Auth   |
| ------------------------------------- | ------ | ----------------------------------- | ------ |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | njikwa |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | njikwa |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | njikwa |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | njikwa |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | njikwa |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | njikwa |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | njikwa |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | njikwa |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | njikwa |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | njikwa |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | njikwa |

Enweghị ebe ngwụcha `/api/settings/tunnels` etiti — azụ azụ ọ bụla nwere onwe ya.

ngrok `POST` na-anabata `authToken` n'ime ahụ naanị site na loopback ma ọ bụ LAN nkeonwe; onye na-akpọ oku dịpụrụ adịpụ na-enweta `403` wee mee ka ọwara ahụ nwee `NGROK_AUTHTOKEN` nkesa.

## Ihe ndị a ga-atụle gbasara OAuth callback

Mgbe ị na-eme ka a nweta OmniRoute site na tunnel, dashboard na usoro OAuth ga-
eji aha host **ọha** wuo URL callback, ọ bụghị `localhost`. Ma ọ bụghị ya,
onye na-enye OAuth ga-akpọghachi onye ọrụ na URL nke sava ya enweghị ike iru,
usoro njikọ ahụ agaghịkwa aga nke ọma.

Mgbanwe dashboard na ichekwa ntọala anaghị achọ ka etinye aha host tunnel ahụ
n'ụzọ na-adịgide adịgide na `NEXT_PUBLIC_BASE_URL`. Dashboard a nyochara ikike ya
na-eziga arịrịọ ndị same-origin na-adịghị nchebe site na token CSRF ejikọtara na
session, ya mere a ka nwere ike iji host Cloudflare Quick Tunnel ndị na-adịru nwa
oge maka njikwa UI nkịtị mgbe ịbanyechara.

Tọọ:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

ma malitegharịa OmniRoute tupu ịmalite OAuth. Maka Cloudflare Quick Tunnels ndị
na-adịru nwa oge, URL na-agbanwe mgbe ọ bụla e malitegharịrị ya, ya mere maka iji
OAuth na production, họrọ ngrok nwere domain edobere iche ma ọ bụ Tailscale
Funnel.

## Ahụike na nlekota

Dashboard na-egosi ọnọdụ tunnel n'okpuru **Settings → Tunnels**:

- Backend ndị na-arụ ọrụ na `phase` dị ugbu a (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- URL ọha dị ugbu a na URL API e si na ya nweta (`<publicUrl>/v1`).
- URL target mpaghara nke tunnel na-ebuga arịrịọ na ya.
- Ozi njehie ikpeazụ, ma ọ bụrụ na e nwere.

Maka nlekota site na mmemme, na-enyocha endpoint `GET` nke backend ọ bụla mgbe
niile. A na-ekwe ka ihe karịrị otu backend rụọ ọrụ n'otu oge; OmniRoute ga-
eso nke ọ bụla n'onwe ya.

## Nchọpụta nsogbu

### "Ahụghị ọnụọgụ abụọ nke igwe ojii"

OmniRoute na-anwa ịwụnye akpaaka na ojiji mbụ. Ọ bụrụ na egbochiri nrụnye (netwọk amachibidoro, enweghị ohere GitHub ), jiri aka budata `cloudflared` site na
<https://github.com/cloudflare/cloudflared/releases> na set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: a chọrọ akwụkwọ ikike"

`phase: "needs_auth"` pụtara na ọnweghị akwụkwọ nyocha ahụrụ. Tọọ `NGROK_AUTHTOKEN` na `.env`, hazie ya site na dashboard, ma ọ bụ, site na igwe a ma ọ bụ netwọk mpaghara ya, gafere `authToken` n'ime ahụ POST.

### "tailscale: a naghị akwado oghere"

Mgbe nzaghachi nyere aka gụnyere `funnelNotEnabled: true`, Funnel nwere nkwarụ maka tailnet gị. Mepee `enableUrl` (ma ọ bụ ibe njikwa njikwa njikwa) laghachi azụ wee gbanye Funnel.

### "Ejilarị ọdụ ụgbọ mmiri 443 site na ntinye Tailscale ọzọ"

Gbaa `tailscale serve status` ka ịhụ ihe na-eji ọdụ ụgbọ mmiri 443. Bugharịa ntinye ahụ na ọdụ ụgbọ mmiri ọzọ ma ọ bụ gbanyụọ ya, wee mee ka Funnel ahụ ọzọ.

### Ọwara URL na-agbanwe ezumike OAuth

Jiri ngrok nwere ngalaba echekwara ma ọ bụ Tailscale Funnel (ha abụọ kwụsiri ike kwa ọnụ). Ọwara Cloudflare ngwa ngwa bụ ihe na-apụta site na imewe ma akwadoghị ya maka azụ azụ OAuth dị ogologo.

### Ajuru ikike na Linux/macOS maka Tailscale

`tailscaled` chọrọ mgbọrọgwụ. Nye `sudoPassword` na njedebe POST dị mkpa, ma ọ bụ mee daemon n'onwe gị (`sudo systemctl start tailscaled`).

## Hụkwa

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proxy ọpụpụ (1proxy, SOCKS5, HTTP) maka
  okporo ụzọ na-apụ apụ.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — ndepụta zuru ezu nke env vars gụnyere
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — ụzọ ndị ọzọ kama tunneling maka nnabata
  ọha kwụsiri ike.
- Isi mmalite: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
