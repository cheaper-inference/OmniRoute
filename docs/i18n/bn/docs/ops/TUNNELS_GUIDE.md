# Tunnels Guide (বাংলা)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **সত্যের উত্স:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute তার স্থানীয় সার্ভার (`http://localhost:20128`) কে তিনটি টানেল ব্যাকএন্ডের মাধ্যমে পাবলিক ইন্টারনেটে প্রকাশ করতে পারে। এই জন্য দরকারী:

- ক্লাউড প্রোভাইডার (Antigravity, Gemini, Cursor) থেকেOAuth কলব্যাক যার জন্য একটি সর্বজনীনভাবে পৌঁছানো URL পুনঃনির্দেশ প্রয়োজন।
- VM মোতায়েন না করেই সতীর্থদের সাথে আপনার স্থানীয় উদাহরণ শেয়ার করা।
- মোবাইল, রিমোট বা ক্রস-নেটওয়ার্ক পরীক্ষা।

তিনটি ব্যাকএন্ডই ড্যাশবোর্ড বা REST API থেকে — OmniRoute starts/stops অন্তর্নিহিত বাইনারি বা SDK এর মাধ্যমে পরিচালিত হয়। কোনো বিপরীত-প্রক্সি বা সিস্টেমড সেটআপের প্রয়োজন নেই।

## এক নজরে ব্যাকএন্ডসমূহ

| ব্যাকএন্ড                     | স্থায়িত্ব                                                 | খরচ                           | সেটআপ                                          |
| --------------------------- | ------------------------------------------------------- | ----------------------------- | ---------------------------------------------- |
| **Cloudflare Quick Tunnel** | অস্থায়ী (প্রতিবার পুনরায় চালু করলে URL পরিবর্তিত হয়)         | বিনামূল্যে                      | কিছুই নয় — `cloudflared` স্বয়ংক্রিয়ভাবে ইনস্টল করে |
| **ngrok**                   | পেইড প্ল্যান বা নির্দিষ্ট ডোমেইন কনফিগার করা থাকলে স্থিতিশীল | বিনামূল্যের স্তর + পেইড          | ngrok অ্যাকাউন্ট + authtoken প্রয়োজন              |
| **Tailscale Funnel**        | আপনার tailnet-এর মধ্যে প্রতি নোডে স্থিতিশীল                | ব্যক্তিগত ব্যবহারের জন্য বিনামূল্যে | Tailscale ইনস্টল + লগইন + Funnel ACL প্রয়োজন     |

ইমপ্লিমেন্টেশনগুলো `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` এবং `src/lib/tailscaleTunnel.ts`-এ রয়েছে। তিনটিই
`phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` এবং `lastError` ফিল্ডসহ একই আকৃতির একটি `status` অবজেক্ট রিটার্ন করে, যাতে ড্যাশবোর্ড সেগুলোকে একইভাবে রেন্ডার করতে পারে।

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` একটি চাইল্ড প্রসেস হিসেবে `cloudflared` চালায়। এটি
দুটি মোড সমর্থন করে, যার মধ্যে কোনটি ব্যবহৃত হবে তা একটি named-tunnel কনফিগ দেওয়া হয়েছে কি না তার ওপর নির্ভর করে:

- **Quick tunnel (ডিফল্ট)।** `cloudflared tunnel --url
http://localhost:<apiPort>` চালায় এবং stdout থেকে নির্ধারিত `*.trycloudflare.com` URL
  পার্স করে। URL-গুলো অস্থায়ী এবং প্রতিবার পুনরায় চালু করলে পরিবর্তিত হয়।
- **Named tunnel (ঐচ্ছিক)।** যখন `CLOUDFLARED_CONFIG` লোকালভাবে ব্যবস্থাপিত
  cloudflared `config.yml`-কে নির্দেশ করে, তখন OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run` চালায়, যা আপনাকে একটি **স্থিতিশীল, নামযুক্ত হোস্টনেম** দেয়। কনফিগটি
  tunnel UUID, `credentials-file` এবং `ingress` রাউটিং সরবরাহ করে, তাই কোনো
  `--url` পাঠানো হয় না এবং কোনো Zero Trust ড্যাশবোর্ড টোকেনের প্রয়োজন হয় না। `run`
  কনফিগের অ্যাবসোলিউট `credentials-file` পাথ থেকে ক্রেডেনশিয়াল পড়ে — কোনো `cert.pem`
  প্রয়োজন হয় না (এটি কেবল টানেলের লাইফসাইকেল ব্যবস্থাপনার জন্য ব্যবহৃত হয়)।

মূল আচরণসমূহ:

- **স্বয়ংক্রিয় ইনস্টল।** প্রথমবার ব্যবহারের সময় OmniRoute অফিসিয়াল GitHub রিলিজ থেকে সর্বশেষ `cloudflared`
  বাইনারি ডাউনলোড করে (ব্যবস্থাপিত ইনস্টলটি
  `DATA_DIR/cloudflared/`-এর অধীনে থাকে)। এক্সিকিউশনের আগে ডাউনলোড করা অ্যাসেটের SHA256
  রিলিজ ম্যানিফেস্টের বিপরীতে যাচাই করা হয়।
- **প্রসেস তত্ত্বাবধান।** cloudflared PID এবং নির্ধারিত URL
  `quick-tunnel-state.json`-এ সংরক্ষিত হয়, যাতে ড্যাশবোর্ড রিলোডের পরও স্ট্যাটাস পুনরুদ্ধার করতে পারে।

### Named tunnel সেটআপ (স্থিতিশীল হোস্টনেম)

1. cloudflared CLI দিয়ে লোকালভাবে ব্যবস্থাপিত একটি টানেল তৈরি করুন (একবারই করতে হবে):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. OmniRoute-এর লোকাল API পোর্টে (ডিফল্ট 20128) আপনার হোস্টনেম রাউট করে এমন একটি
   `~/.cloudflared/config.yml` লিখুন:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute-কে কনফিগটির দিকে নির্দেশ করুন এবং টানেলটি (পুনরায়) চালু করুন:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # ঐচ্ছিক — OmniRoute যে হোস্টনেম রিপোর্ট করে সেটি ওভাররাইড করে; অন্যথায়
   # কনফিগের প্রথম ingress নিয়ম থেকে পড়া হয়:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   quick tunnel-এর মতো একইভাবে টানেলটি সক্রিয় করুন (নিচে REST / ড্যাশবোর্ড / CLI
   দেখুন)। একটি named tunnel সংগ্রহ করার মতো কোনো public URL নির্গত করে না, তাই cloudflared-এর নিবন্ধিত edge connection থেকে
   প্রস্তুতি শনাক্ত করা হয় এবং `publicUrl`/`apiUrl`
   `CLOUDFLARED_HOSTNAME` (অথবা কনফিগের প্রথম ingress হোস্টনেম) থেকে রিপোর্ট করা হয়।

### REST-এর মাধ্যমে সক্রিয় / নিষ্ক্রিয় করুন

এন্ডপয়েন্টটি আলাদা `start`/`stop` পাথের পরিবর্তে একটি `{action: "enable" | "disable"}`
বডি ব্যবহার করে। ম্যানেজমেন্ট অথেন্টিকেশন (অ্যাডমিন সেশন বা অ্যাডমিন API key)
আবশ্যক।

```bash
# সক্রিয় করুন
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# স্ট্যাটাস
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# নিষ্ক্রিয় করুন
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

অথবা ড্যাশবোর্ডের মাধ্যমে: **Settings → Tunnels → Cloudflare**।

### ঐচ্ছিক env vars

| ভেরিয়েবল                                             | উদ্দেশ্য                                                                                                                                                                       |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | বাইনারি পাথ ওভাররাইড করে। এটি সেট করা এবং বৈধ হলে, OmniRoute ডাউনলোড করার পরিবর্তে এটি ব্যবহার করে।                                                                            |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | ট্রান্সপোর্ট প্রোটোকল (ডিফল্ট `http2`; এছাড়াও `quic`, `auto`)।                                                                                                                    |
| `CLOUDFLARED_CONFIG`                                 | স্থানীয়ভাবে পরিচালিত cloudflared `config.yml`-এর পাথ। এটি সেট করা থাকলে, OmniRoute একটি দ্রুত টানেলের পরিবর্তে একটি **নামযুক্ত/স্থায়ী** টানেল (`tunnel --config <path> run`) চালায়। |
| `CLOUDFLARED_HOSTNAME`                               | নামযুক্ত টানেলের প্রদর্শিত সর্বজনীন হোস্টনেম ওভাররাইড করে (যেমন `ai.example.com`)। সেট করা না থাকলে, কনফিগের প্রথম `ingress` হোস্টনেম থেকে পড়া হয়।                                   |

## 2. ngrok

`src/lib/ngrokTunnel.ts` ব্যবহার করে**`@ngrok/ngrok` SDK** (ইন-প্রসেস, CLI সাবপ্রসেস নেই)। নেটিভ মডিউলটি প্রথম শুরুতে অলসভাবে আমদানি করা হয় যাতে প্রি-বিল্ট বাইনারি ছাড়া প্ল্যাটফর্মগুলি বুট করার সময় অ্যাপটি ভাঙতে না পারে।

### পূর্বশর্ত

1. <https://ngrok.com> এ সাইন আপ করুন।
2. ngrok ড্যাশবোর্ড থেকে আপনার অথটোকেন কপি করুন।
3. এর মাধ্যমে এটি প্রদান করুন:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, বা
   - ড্যাশবোর্ড:** সেটিংস → টানেল → ngrok** , বা
   - REST বডি (এক-শট): `{"action":"enable","authToken":"<token>"}`, শুধুমাত্র এই মেশিন বা এর স্থানীয় নেটওয়ার্ক থেকে গৃহীত (লুপব্যাক বা ব্যক্তিগত LAN, বিপরীত প্রক্সির মাধ্যমে কখনই নয়)। একটি দূরবর্তী ড্যাশবোর্ড সার্ভারের `NGROK_AUTHTOKEN` সহ টানেলটিকে সক্ষম করে।

যদি কোনটিই কনফিগার করা না থাকে, তাহলে স্থিতি `phase: "needs_auth"` প্রদান করে।

### REST এর মাধ্যমে সক্ষম/অক্ষম করুন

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

প্রতিক্রিয়াতে নির্ধারিত `publicUrl` (যেমন `https://abcd-1234.ngrok-free.app`) অন্তর্ভুক্ত রয়েছে। কাস্টম ডোমেন, অঞ্চল এবং নীতির নিয়মগুলি অবশ্যই ngrok ড্যাশবোর্ডে কনফিগার করতে হবে — OmniRoute শুধুমাত্র স্থানীয় টার্গেট URL SDK এ ফরোয়ার্ড করে।

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` সিস্টেম `tailscale` CLI অর্কেস্ট্রেট করে স্থানীয় API পোর্টের মাধ্যমে প্রকাশ করার জন্য** ফানেল** (পরিষেবার জন্য Tailscale এর পাবলিক-ইন্টারনেট প্রস্থান)। এটি সম্পূর্ণ জীবনচক্র সমর্থন করে: ইনস্টল, লগইন, ডেমন শুরু, সক্ষম, নিষ্ক্রিয়।

বাস্তবায়ন `tailscale funnel --bg <port>` (পটভূমি মোড) আহ্বান করে। পাবলিক URL আকার `https://<machine>.<tailnet>.ts.net/` আছে।

### পূর্বশর্ত

1. Tailscale ইনস্টল করুন (বা OmniRoute এটি করতে দিন — নীচে `install` এন্ডপয়েন্ট দেখুন)।
2. সাইন ইন করুন (`tailscale login` বা OmniRoute এর `login` এন্ডপয়েন্টের মাধ্যমে)।
3. Tailscale অ্যাডমিন কনসোলে আপনার টেলনেটের জন্য ফানেল সক্ষম করুন:
   <https://login.tailscale.com/admin/settings/features>.

Linux এবং macOS এ ডেমন (`tailscaled`) নিয়ন্ত্রণ করতে `sudo` প্রয়োজন। POST এন্ডপয়েন্টগুলি একটি ঐচ্ছিক `sudoPassword` ক্ষেত্র গ্রহণ করে যা কলের সময়কালের জন্য OmniRoute এর MITM পাসওয়ার্ড ক্যাশে (`getCachedPassword` / `setCachedPassword`) এ ফরোয়ার্ড করা হয়। Windows `C:\Program Files\Tailscale\tailscale.exe` এ ডিফল্ট পরিষেবা ইনস্টল ব্যবহার করে।

### কি পরিবর্তন সক্ষম এবং বন্ধ করুন

OmniRoute Tailscale এ একটি এন্ট্রি পরিচালনা করে: `/` পোর্ট 443-এ, তার নিজস্ব API পোর্টের দিকে নির্দেশ করে।

**সক্ষম করুন** যে এন্ট্রি খোলে। যখন পোর্ট 443 ইতিমধ্যেই অন্য Tailscale এন্ট্রি দ্বারা ব্যবহৃত হয়, বা যখন বর্তমান এন্ট্রিগুলি পড়া যায় না, তখন এটি কারণ সহ `409` উত্তর দেয় এবং কিছুই পরিবর্তন করে না।

**থামো** যে এন্ট্রি বন্ধ করে, তারপর এটি নিশ্চিত করতে আবার এন্ট্রি পড়ে। যদি এটি নিশ্চিত করা না যায় তবে এটি `500` উত্তর দেয়, টানেলটি সক্রিয় হিসাবে চিহ্নিত থাকে এবং আপনি `tailscale funnel status` দিয়ে রাজ্যটি পরীক্ষা করতে পারেন। উত্তরে আরও দুটি ক্ষেত্র রয়েছে:

| মাঠ      | মান              | অর্থ                                                                      |
| -------- | ---------------- | ------------------------------------------------------------------------ |
| `funnel` | `closed`         | ফানেল বন্ধ                                                                |
| `funnel` | `closed_port`    | ফানেল বন্ধ, এবং ফানেল এখন পুরো পোর্ট 443-এর জন্য বন্ধ                         |
| `funnel` | `open_elsewhere` | OmniRoute এর এন্ট্রি বন্ধ, কিন্তু অন্য একটি পোর্ট 443 খোলা রাখে                 |
| `daemon` | `stopped`        | OmniRoute `tailscaled` শুরু করেছিল, এবং এটি শেষ হয়েছিল                     |
| `daemon` | `not_ours`       | OmniRoute `tailscaled` শুরু করেনি, তাই এটি চলতে থাকে                       |
| `daemon` | `needs_password` | OmniRoute `tailscaled` শুরু করেছে, কিন্তু এটি বন্ধ করতে `sudoPassword` প্রয়োজন |
| `daemon` | `unverified`     | এটা নিশ্চিত নয় যে OmniRoute `tailscaled` শুরু করেছে, নাকি শেষ হয়েছে         |
| `daemon` | `kept_in_use`    | OmniRoute `tailscaled` শুরু করেছে, কিন্তু এর মাধ্যমে অন্য কিছু পরিবেশন করা হয়   |

Windows তে, Tailscale পুরো মেশিনের একটি পরিষেবা এবং OmniRoute কখনই এটি বন্ধ করে না।

### REST শেষ পয়েন্ট

অন্যান্য ব্যাকএন্ডের তুলনায়Tailscale একটি সমৃদ্ধ পৃষ্ঠ রয়েছে কারণ ইনস্টলেশন, লগইন, ডেমন এবং টানেল আলাদা উদ্বেগের বিষয়।

| শেষবিন্দু                               | পদ্ধতি  | উদ্দেশ্য                                                         |
| ------------------------------------- | ------ | -------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | সমষ্টিগত টানেলের অবস্থা (`phase`, `tunnelUrl`, `apiUrl`, ইত্যাদি) |
| `/api/tunnels/tailscale/check`        | `GET`  | নিম্ন স্তরের চেক: ইনস্টল? লগ ইন? ডেমন চলমান?                      |
| `/api/tunnels/tailscale/install`      | `POST` | Tailscale ইনস্টল করুন (SSE-স্ট্রিমযুক্ত অগ্রগতি ইভেন্ট) — Linux/macOS  |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Linux/macOS এ `tailscaled` শুরু করুন                              |
| `/api/tunnels/tailscale/login`        | `POST` | লগইন প্রবাহ শুরু করুন; একটি ব্রাউজারে খুলতে `authUrl` ফেরত দেয়       |
| `/api/tunnels/tailscale/enable`       | `POST` | API পোর্টের জন্য ফানেল শুরু করুন                                    |
| `/api/tunnels/tailscale/disable`      | `POST` | ফানেল বন্ধ করুন                                                  |

সমস্ত Tailscale এন্ডপয়েন্টের জন্য ব্যবস্থাপনা প্রমাণীকরণ প্রয়োজন ( `routeUtils.ts :: requireTailscaleAuth` দেখুন)।

উদাহরণ সক্ষম করুন:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

অ্যাডমিন কনসোলে ফানেল সক্ষম না থাকলে, প্রতিক্রিয়াতে একটি ব্রাউজারে খোলার জন্য `funnelNotEnabled: true` প্লাস একটি `enableUrl` অন্তর্ভুক্ত থাকে।

### ঐচ্ছিক env vars

| পরিবর্তনশীল      | উদ্দেশ্য                               |
| --------------- | ------------------------------------ |
| `TAILSCALE_BIN` | `tailscale` বাইনারি পাথ ওভাররাইড করুন |

## শেষবিন্দু সারাংশ

| শেষবিন্দু                               | পদ্ধতি  | শরীর                                | প্রমাণ     |
| ------------------------------------- | ------ | ----------------------------------- | --------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | ব্যবস্থাপনা |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | ব্যবস্থাপনা |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | ব্যবস্থাপনা |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | ব্যবস্থাপনা |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | ব্যবস্থাপনা |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | ব্যবস্থাপনা |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | ব্যবস্থাপনা |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | ব্যবস্থাপনা |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | ব্যবস্থাপনা |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | ব্যবস্থাপনা |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | ব্যবস্থাপনা |

কোন কেন্দ্রীয় `/api/settings/tunnels` এন্ডপয়েন্ট — নেই প্রতিটি ব্যাকএন্ড স্বাধীন।

ngrok `POST` শুধুমাত্র লুপব্যাক বা ব্যক্তিগত LAN থেকে শরীরে একটি `authToken` গ্রহণ করে; একজন রিমোট কলার `403` পায় এবং সার্ভারের `NGROK_AUTHTOKEN` দিয়ে টানেল চালু করে।

## OAuth কলব্যাক-সংক্রান্ত বিবেচনা

আপনি যখন কোনো টানেলের মাধ্যমে OmniRoute উন্মুক্ত করেন, তখন ড্যাশবোর্ড এবং OAuth ফ্লোগুলোকে
`localhost` নয়, বরং **পাবলিক** হোস্টনেমের ভিত্তিতে কলব্যাক URL তৈরি করতে হবে। অন্যথায়
OAuth প্রদানকারী ব্যবহারকারীকে এমন একটি URL-এ ফেরত পাঠাবে যেখানে তার সার্ভারগুলো পৌঁছাতে পারে না,
ফলে হ্যান্ডশেক ব্যর্থ হবে।

ড্যাশবোর্ডে সম্পাদনা এবং সেটিংস সংরক্ষণের জন্য টানেলের হোস্টনেমকে
`NEXT_PUBLIC_BASE_URL`-এ নির্দিষ্ট করে রাখার প্রয়োজন নেই। প্রমাণীকৃত ড্যাশবোর্ড একই অরিজিনে অনিরাপদ
অনুরোধগুলো একটি সেশন-সংযুক্ত CSRF টোকেনসহ পাঠায়, তাই লগইন করার পর ক্ষণস্থায়ী Cloudflare Quick Tunnel
হোস্টগুলোও স্বাভাবিক UI ব্যবস্থাপনার জন্য ব্যবহার করা যেতে পারে।

সেট করুন:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

এবং OAuth শুরু করার আগে OmniRoute পুনরায় চালু করুন। ক্ষণস্থায়ী Cloudflare Quick
Tunnel-এর URL প্রতিবার পুনরায় চালু করার পর পরিবর্তিত হয়, তাই প্রোডাকশনে OAuth ব্যবহারের জন্য সংরক্ষিত
ডোমেইনসহ ngrok অথবা Tailscale Funnel ব্যবহার করাই শ্রেয়।

## স্বাস্থ্য ও পর্যবেক্ষণ

ড্যাশবোর্ডে **Settings → Tunnels**-এর অধীনে টানেলের অবস্থা দেখানো হয়:

- সক্রিয় ব্যাকএন্ড(গুলো) এবং বর্তমান `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`)।
- বর্তমান পাবলিক URL এবং তা থেকে নির্ণীত API URL (`<publicUrl>/v1`)।
- টানেলটি যে লোকাল টার্গেট URL-এ ফরোয়ার্ড করছে।
- সর্বশেষ ত্রুটি বার্তা, যদি থাকে।

প্রোগ্রামভিত্তিক পর্যবেক্ষণের জন্য প্রতিটি ব্যাকএন্ডের `GET` এন্ডপয়েন্ট নিয়মিত পোল করুন। একই সঙ্গে একাধিক
ব্যাকএন্ড চালানোর অনুমতি রয়েছে; OmniRoute প্রতিটিকে
স্বতন্ত্রভাবে ট্র্যাক করবে।

## সমস্যা সমাধান

### "ক্লাউডফ্লারেড বাইনারি পাওয়া যায়নি"

OmniRoute প্রথম ব্যবহারে স্বয়ংক্রিয়ভাবে ইনস্টল করার চেষ্টা করে। যদি ইনস্টল ব্লক করা হয় (নিয়ন্ত্রিত নেটওয়ার্ক, কোন GitHub অ্যাক্সেস নেই), এখান থেকে ম্যানুয়ালি `cloudflared` ডাউনলোড করুন
<https://github.com/cloudflare/cloudflared/releases> এবং সেট
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: অথটোকেন প্রয়োজন"

`phase: "needs_auth"` মানে কোন অথটোকেন পাওয়া যায়নি। `.env` এ `NGROK_AUTHTOKEN` সেট করুন, ড্যাশবোর্ডের মাধ্যমে কনফিগার করুন, অথবা, এই মেশিন বা এর স্থানীয় নেটওয়ার্ক থেকে, POST বডি সক্ষম করুন-এ `authToken` পাস করুন।

### "টেইলস্কেল: ফানেল সক্ষম নয়"

যখন সক্রিয় প্রতিক্রিয়া `funnelNotEnabled: true` অন্তর্ভুক্ত করে, তখন আপনার টেলনেটের জন্য ফানেল অক্ষম করা হয়। ফিরে আসা `enableUrl` (অথবা অ্যাডমিন কনসোল বৈশিষ্ট্য পৃষ্ঠা) খুলুন এবং ফানেল টগল করুন।

### "পোর্ট 443 ইতিমধ্যেই অন্য Tailscale এন্ট্রি দ্বারা ব্যবহার করা হচ্ছে"

পোর্ট 443 কি ব্যবহার করে তা দেখতে `tailscale serve status` চালান। সেই এন্ট্রিটিকে অন্য পোর্টে নিয়ে যান বা এটি বন্ধ করুন, তারপর আবার ফানেল সক্ষম করুন।

### টানেল URL পরিবর্তন OAuth বিরতি

একটি সংরক্ষিত ডোমেন বা Tailscale Funnel (উভয় স্থিতিশীল প্রতি-নোড) সহ ngrok ব্যবহার করুন। Cloudflare কুইক টানেলগুলি ডিজাইন অনুসারে ক্ষণস্থায়ী এবং দীর্ঘজীবী OAuth কলব্যাকের জন্য সুপারিশ করা হয় না।

### Tailscale এর জন্য Linux/macOS তে অনুমতি অস্বীকার করা হয়েছে

`tailscaled` রুট প্রয়োজন. প্রাসঙ্গিক POST এন্ডপয়েন্টে `sudoPassword` প্রদান করুন, অথবা ডেমন নিজে চালান (`sudo systemctl start tailscaled`)।

## আরও দেখুন

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — বহির্গামী ট্রাফিকের জন্য আউটবাউন্ড প্রক্সি (1proxy, SOCKS5, HTTP)।
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — `NEXT_PUBLIC_BASE_URL`-সহ এনভায়রনমেন্ট ভেরিয়েবলের সম্পূর্ণ তালিকা।
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — স্থিতিশীল পাবলিক হোস্টিংয়ের জন্য টানেলিংয়ের বিকল্প।
- সোর্স: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`।
