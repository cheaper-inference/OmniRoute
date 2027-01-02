# Tunnels Guide (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **სიმართლის წყარო:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute შეუძლია თავისი ლოკალური სერვერის (`http://localhost:20128`) გამოაშკარავება საჯარო ინტერნეტში სამი გვირაბის საყრდენის მეშვეობით. ეს სასარგებლოა:

- OAuth გამოძახებები ღრუბლის პროვაიდერებისგან (Antigravity, Gemini, Cursor), რომლებსაც სჭირდებათ საჯაროდ ხელმისაწვდომი გადამისამართება URL.
- თქვენი ადგილობრივი მაგალითის გაზიარება თანაგუნდელებთან VM გამოყენების გარეშე.
- მობილური, დისტანციური ან ქსელური ტესტირება.

სამივე backend-ის მართვა ხდება პროცესში — OmniRoute starts/stops ფუძემდებლური ორობითი ან SDK დაფიდან ან REST API. არ არის საჭირო საპირისპირო პროქსი ან სისტემური დაყენება.

## ბეკენდების მოკლე მიმოხილვა

| ბეკენდი                     | მუდმივობა                                                         | ღირებულება                    | დაყენება                                            |
| --------------------------- | ----------------------------------------------------------------- | ----------------------------- | --------------------------------------------------- |
| **Cloudflare Quick Tunnel** | დროებითი (URL ყოველი ხელახალი გაშვებისას იცვლება)                 | უფასო                         | არ საჭიროებს — `cloudflared` ავტომატურად ყენდება    |
| **ngrok**                   | სტაბილურია ფასიანი გეგმის ან ფიქსირებული დომენის კონფიგურირებისას | უფასო დონე + ფასიანი          | საჭიროა ngrok-ის ანგარიში + authtoken               |
| **Tailscale Funnel**        | სტაბილურია თითოეული კვანძისთვის თქვენს tailnet-ში                 | უფასოა პირადი გამოყენებისთვის | საჭიროა Tailscale-ის დაყენება + შესვლა + Funnel ACL |

იმპლემენტაციები განთავსებულია `src/lib/cloudflaredTunnel.ts`-ში,
`src/lib/ngrokTunnel.ts`-სა და `src/lib/tailscaleTunnel.ts`-ში. სამივე აბრუნებს
ერთნაირი სტრუქტურის `status` ობიექტს `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` და `lastError` ველებით, რათა დაფამ ისინი ერთგვაროვნად გამოსახოს.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` `cloudflared`-ს შვილობილი პროცესის სახით უშვებს.
მას ორი რეჟიმის მხარდაჭერა აქვს, რომელთა შერჩევაც სახელდებული გვირაბის
კონფიგურაციის არსებობაზეა დამოკიდებული:

- **სწრაფი გვირაბი (ნაგულისხმევი).** უშვებს `cloudflared tunnel --url
http://localhost:<apiPort>`-ს და stdout-იდან მინიჭებულ `*.trycloudflare.com` URL-ს
  ამოიღებს. URL-ები დროებითია და ყოველი ხელახალი გაშვებისას იცვლება.
- **სახელდებული გვირაბი (არჩევითი).** როდესაც `CLOUDFLARED_CONFIG` მიუთითებს
  ლოკალურად მართულ cloudflared-ის `config.yml`-ზე, OmniRoute უშვებს `cloudflared tunnel --no-autoupdate
--config <path> run`-ს, რაც გაძლევთ **სტაბილურ, სახელდებულ ჰოსტის სახელს**. კონფიგურაცია
  განსაზღვრავს გვირაბის UUID-ს, `credentials-file`-სა და `ingress` მარშრუტიზაციას,
  ამიტომ `--url` არ გადაიცემა და Zero Trust-ის დაფის ტოკენი საჭირო არ არის.
  `run` ავტორიზაციის მონაცემებს კონფიგურაციაში მითითებული `credentials-file`-ის
  აბსოლუტური ბილიკიდან კითხულობს — `cert.pem` საჭირო არ არის (ის მხოლოდ გვირაბის
  სასიცოცხლო ციკლის მართვისთვის გამოიყენება).

ძირითადი ქცევები:

- **ავტომატური დაყენება.** პირველი გამოყენებისას OmniRoute უახლეს `cloudflared`
  ბინარულ ფაილს GitHub-ის ოფიციალური რელიზებიდან ჩამოტვირთავს (მართული ინსტალაცია
  `DATA_DIR/cloudflared/`-ში ინახება). გაშვებამდე ჩამოტვირთული რესურსის SHA256
  რელიზის მანიფესტთან მოწმდება.
- **პროცესის ზედამხედველობა.** cloudflared-ის PID და განსაზღვრული URL ინახება
  `quick-tunnel-state.json`-ში, რათა დაფამ გადატვირთვების შემდეგ სტატუსის აღდგენა შეძლოს.

### სახელდებული გვირაბის კონფიგურაცია (სტაბილური ჰოსტის სახელი)

1. cloudflared CLI-ის საშუალებით შექმენით ლოკალურად მართული გვირაბი (ერთჯერადად):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. შექმენით `~/.cloudflared/config.yml`, რომელიც თქვენს ჰოსტის სახელს OmniRoute-ის
   ლოკალურ API პორტზე (ნაგულისხმევად 20128) გადაამისამართებს:

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. მიუთითეთ OmniRoute-ს კონფიგურაცია და (ხელახლა) გაუშვით გვირაბი:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # არასავალდებულო — ჩაანაცვლებს ჰოსტის სახელს, რომელსაც OmniRoute აჩვენებს; წინააღმდეგ შემთხვევაში ის წაიკითხება
   # კონფიგურაციის პირველი ingress წესიდან:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   გვირაბი იმავე გზით ჩართეთ, როგორც სწრაფი გვირაბი (ქვემოთ მოცემული REST / დაფა / CLI).
   სახელდებული გვირაბი ამოსაღებ საჯარო URL-ს არ გამოსცემს, ამიტომ მზადყოფნა
   cloudflared-ის რეგისტრირებული edge კავშირიდან განისაზღვრება, ხოლო
   `publicUrl`/`apiUrl` მიიღება `CLOUDFLARED_HOSTNAME`-იდან (ან კონფიგურაციის
   პირველი ingress ჰოსტის სახელიდან).

### REST-ის მეშვეობით ჩართვა / გამორთვა

ბოლო წერტილი ცალკეული `start`/`stop` ბილიკების ნაცვლად
`{action: "enable" | "disable"}` სხეულს იყენებს. საჭიროა მართვის ავტორიზაცია
(ადმინისტრატორის სესია ან ადმინისტრატორის API გასაღები).

```bash
# ჩართვა
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# სტატუსი
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# გამორთვა
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

ან დაფის მეშვეობით: **პარამეტრები → გვირაბები → Cloudflare**.

### არასავალდებულო გარემოს ცვლადები

| ცვლადი                                               | დანიშნულება                                                                                                                                                                     |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | ბინარული ფაილის ბილიკის გადაფარვა. თუ დაყენებულია და მართებულია, OmniRoute ჩამოტვირთვის ნაცვლად მას იყენებს.                                                                    |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | სატრანსპორტო პროტოკოლი (ნაგულისხმევად `http2`; ასევე `quic`, `auto`).                                                                                                           |
| `CLOUDFLARED_CONFIG`                                 | ლოკალურად მართული cloudflared-ის `config.yml`-ის ბილიკი. დაყენებისას OmniRoute სწრაფი გვირაბის ნაცვლად **სახელდებულ/მუდმივ** გვირაბს (`tunnel --config <path> run`) უშვებს.     |
| `CLOUDFLARED_HOSTNAME`                               | გადაფარავს სახელდებული გვირაბის მიერ მოწოდებულ საჯარო ჰოსტის სახელს (მაგ., `ai.example.com`). თუ დაყენებული არ არის, იკითხება კონფიგურაციის პირველი `ingress` ჰოსტის სახელიდან. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` იყენებს**`@ngrok/ngrok` SDK** (პროცესში, CLI ქვეპროცესი არ არის). მშობლიური მოდული იმპორტირებულია ზარმაცი პირველი დაწყებისას, ასე რომ პლატფორმები წინასწარ აშენებული ბინარების გარეშე არ არღვევს აპს ჩატვირთვისას.

### წინაპირობები

1. დარეგისტრირდით <https://ngrok.com>.
2. დააკოპირეთ თქვენი ავტორიზაცია ngrok დაფიდან.
3. მიაწოდეთ იგი ან:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ან
   - დაფა:** პარამეტრები → Tunnels → ngrok** , ან
   - REST კორპუსი (ერთჯერადი გასროლა): `{"action":"enable","authToken":"<token>"}`, მიიღება მხოლოდ ამ აპარატიდან ან მისი ლოკალური ქსელიდან (loopback ან კერძო LAN, არასდროს უკუ პროქსის მეშვეობით). დისტანციური დაფა ჩართავს გვირაბს სერვერის `NGROK_AUTHTOKEN` ით.

თუ არცერთი არ არის კონფიგურირებული, სტატუსი აბრუნებს `phase: "needs_auth"`.

### ჩართვა/გამორთვა REST საშუალებით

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

პასუხი მოიცავს მინიჭებულ `publicUrl` (მაგ. `https://abcd-1234.ngrok-free.app`). მორგებული დომენები, რეგიონები და პოლიტიკის წესები უნდა იყოს კონფიგურირებული ngrok საინფორმაციო დაფაზე — OmniRoute მხოლოდ გადასცემს ადგილობრივ სამიზნე URL ს SDK ზე.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` აორკესტრირებს `tailscale` CLI სისტემას ადგილობრივი API პორტის გამოსავლენად** ძაბრი** (Tailscale's public-internet egress for serve). იგი მხარს უჭერს სრულ სასიცოცხლო ციკლს: ინსტალაცია, შესვლა, დემონის დაწყება, ჩართვა, გამორთვა.

განხორციელება იწვევს `tailscale funnel --bg <port>` (ფონური რეჟიმი). საჯარო URL აქვს ფორმა `https://<machine>.<tailnet>.ts.net/`.

### წინაპირობები

1. დააინსტალირეთ Tailscale (ან მიეცით OmniRoute ამის გაკეთება — იხილეთ `install` ბოლო წერტილი ქვემოთ).
2. შედით (`tailscale login` ან OmniRoute ის `login` ბოლო წერტილის მეშვეობით).
3. ჩართეთ Funnel თქვენი tailnet-ისთვის Tailscale ადმინისტრატორის კონსოლში:
   <https://login.tailscale.com/admin/settings/features>.

Linux ზე და macOS დემონი (`tailscaled`) მოითხოვს `sudo` კონტროლს. POST ბოლო წერტილები იღებენ არასავალდებულო `sudoPassword` ველს, რომელიც გადაეგზავნება OmniRoute ის MITM პაროლის ქეშს (`getCachedPassword` / `setCachedPassword`) ზარის ხანგრძლივობის განმავლობაში. Windows იყენებს ნაგულისხმევი სერვისის ინსტალაციას `C:\Program Files\Tailscale\tailscale.exe` ზე.

### რა ცვლილებების ჩართვა და შეჩერება

OmniRoute მართავს ერთ ჩანაწერს Tailscale ში: `/` პორტში 443, მიუთითებს საკუთარ API პორტზე.

**ჩართვა** ხსნის იმ ჩანაწერს. როდესაც პორტი 443 უკვე გამოიყენება სხვა Tailscale ჩანაწერის მიერ, ან როდესაც მიმდინარე ჩანაწერების წაკითხვა შეუძლებელია, ის პასუხობს `409` მიზეზით და არაფერს ცვლის.

**გაჩერდი** ხურავს ამ ჩანაწერს, შემდეგ კვლავ კითხულობს ჩანაწერებს მის დასადასტურებლად. თუ ამის დადასტურება შეუძლებელია, ის პასუხობს `500`, გვირაბი რჩება მონიშნული, როგორც ჩართული და შეგიძლიათ შეამოწმოთ მდგომარეობა `tailscale funnel status` ით. პასუხს კიდევ ორი ველი აქვს:

| ველი     | ღირებულება       | მნიშვნელობა                                                                    |
| -------- | ---------------- | ------------------------------------------------------------------------------ |
| `funnel` | `closed`         | Funnel დახურულია                                                               |
| `funnel` | `closed_port`    | Funnel დახურულია და Funnel ახლა გამორთულია მთელი პორტისთვის 443                |
| `funnel` | `open_elsewhere` | OmniRoute ს შესვლა დახურულია, მაგრამ მეორე ინახავს პორტს 443 ღია               |
| `daemon` | `stopped`        | OmniRoute დაიწყო `tailscaled` და დასრულდა                                      |
| `daemon` | `not_ours`       | OmniRoute არ დაიწყო `tailscaled`, ასე რომ ის აგრძელებს მუშაობას                |
| `daemon` | `needs_password` | OmniRoute დაიწყო `tailscaled`, მაგრამ სჭირდება `sudoPassword` მის შესაჩერებლად |
| `daemon` | `unverified`     | არ არის გარკვეული, რომ OmniRoute დაიწყო `tailscaled`, ან რომ დასრულდა          |
| `daemon` | `kept_in_use`    | OmniRoute დაიწყო `tailscaled`, მაგრამ რაღაც სხვა ემსახურება მის მეშვეობით      |

Windows ზე Tailscale არის მთელი აპარატის სერვისი და OmniRoute არასოდეს აჩერებს მას.

### REST ბოლო წერტილები

Tailscale აქვს უფრო მდიდარი ზედაპირი, ვიდრე სხვა სარეზერვო სისტემა, რადგან ინსტალაცია, შესვლა, დემონი და გვირაბი ცალკე პრობლემაა.

| ბოლო წერტილი                          | მეთოდი | მიზანი                                                                       |
| ------------------------------------- | ------ | ---------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | აგრეგირებული გვირაბის სტატუსი (`phase`, `tunnelUrl`, `apiUrl` და ა.შ.)       |
| `/api/tunnels/tailscale/check`        | `GET`  | ქვედა დონის შემოწმება: დაინსტალირებულია? შესული ხართ? დემონი გაშვებული?      |
| `/api/tunnels/tailscale/install`      | `POST` | დააინსტალირეთ Tailscale (SSE-სტრიმირებული პროგრესის მოვლენები) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | დაიწყეთ `tailscaled` Linux/macOS ზე                                          |
| `/api/tunnels/tailscale/login`        | `POST` | დაიწყეთ შესვლის ნაკადი; აბრუნებს `authUrl` ბრაუზერში გასახსნელად             |
| `/api/tunnels/tailscale/enable`       | `POST` | დაიწყეთ Funnel API პორტისთვის                                                |
| `/api/tunnels/tailscale/disable`      | `POST` | გააჩერეთ Funnel                                                              |

ყველა Tailscale ბოლო წერტილი საჭიროებს მენეჯმენტის ავტორიზაციას (იხ. `routeUtils.ts :: requireTailscaleAuth`).

მაგალითი ჩართვა:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

თუ Funnel არ არის ჩართული ადმინისტრატორის კონსოლში, პასუხი მოიცავს `funnelNotEnabled: true` პლუს `enableUrl` ბრაუზერში გასახსნელად.

### სურვილისამებრ env vars

| ცვლადი          | მიზანი                            |
| --------------- | --------------------------------- |
| `TAILSCALE_BIN` | გადალახეთ `tailscale` ორობითი გზა |

## საბოლოო წერტილის შეჯამება

| ბოლო წერტილი                          | მეთოდი | სხეული                              | ავტორიზაცია |
| ------------------------------------- | ------ | ----------------------------------- | ----------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | მენეჯმენტი  |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | მენეჯმენტი  |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | მენეჯმენტი  |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | მენეჯმენტი  |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | მენეჯმენტი  |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | მენეჯმენტი  |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | მენეჯმენტი  |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | მენეჯმენტი  |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | მენეჯმენტი  |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | მენეჯმენტი  |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | მენეჯმენტი  |

არ არსებობს ცენტრალური `/api/settings/tunnels` საბოლოო წერტილი — თითოეული უკანა ნაწილი დამოუკიდებელია.

ngrok `POST` იღებს `authToken` სხეულში მხოლოდ loopback-დან ან კერძო LAN დან; დისტანციური აბონენტი იღებს `403` და ჩართავს გვირაბს სერვერის `NGROK_AUTHTOKEN` ით.

## OAuth callback-ის თავისებურებები

როდესაც OmniRoute-ს გვირაბის მეშვეობით ხელმისაწვდომს ხდით, დაფამ და OAuth-ის პროცესებმა callback URL-ები **საჯარო** hostname-ის საფუძველზე უნდა შექმნან და არა `localhost`-ის. წინააღმდეგ შემთხვევაში, OAuth provider მომხმარებელს გადაამისამართებს URL-ზე, რომელსაც მისი სერვერები ვერ უკავშირდებიან, და handshake ვერ შესრულდება.

დაფაზე ცვლილებების შეტანისა და პარამეტრების შენახვისთვის გვირაბის hostname-ის `NEXT_PUBLIC_BASE_URL`-ში ფიქსირება საჭირო არ არის. ავთენტიფიცირებული დაფა იმავე origin-ზე სახიფათო მოთხოვნებს session-თან მიბმული CSRF token-ით აგზავნის, ამიტომ ეფემერული Cloudflare Quick Tunnel-ის host-ების გამოყენება ჩვეულებრივი UI-ით მართვისთვის სისტემაში შესვლის შემდეგაც შესაძლებელია.

დააყენეთ:

```bash
NEXT_PUBLIC_BASE_URL=https://<თქვენი-გვირაბის-host>
```

და OAuth-ის დაწყებამდე გადატვირთეთ OmniRoute. ეფემერული Cloudflare Quick Tunnel-ებისთვის URL ყოველი გადატვირთვის შემდეგ იცვლება, ამიტომ საწარმოო გარემოში OAuth-ის გამოსაყენებლად უპირატესობა მიანიჭეთ ngrok-ს რეზერვირებული domain-ით ან Tailscale Funnel-ს.

## მდგომარეობა და მონიტორინგი

დაფა გვირაბის მდგომარეობას აჩვენებს განყოფილებაში **პარამეტრები → გვირაბები**:

- აქტიური backend-ები და მიმდინარე `phase` (`stopped`, `starting`, `running`, `needs_auth`, `error`).
- მიმდინარე საჯარო URL და მისგან მიღებული API URL (`<publicUrl>/v1`).
- ლოკალური სამიზნე URL, რომელზეც გვირაბი ტრაფიკს გადაამისამართებს.
- ბოლო შეცდომის შეტყობინება, თუ ასეთი არსებობს.

პროგრამული მონიტორინგისთვის პერიოდულად გამოითხოვეთ თითოეული backend-ის `GET` endpoint. ერთზე მეტი backend-ის ერთდროულად გაშვება ნებადართულია; OmniRoute თითოეულს დამოუკიდებლად აკონტროლებს.

## პრობლემების მოგვარება

### "ღრუბლოვანი ორობითი ვერ მოიძებნა"

OmniRoute ცდილობს ავტომატური ინსტალაციას პირველივე გამოყენებისას. თუ ინსტალაცია დაბლოკილია (შეზღუდული ქსელი, GitHub წვდომა არ არის), ჩამოტვირთეთ `cloudflared` ხელით
<https://github.com/cloudflare/cloudflared/releases> და კომპლექტი
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: საჭიროა ავტორიზაცია"

`phase: "needs_auth"` ნიშნავს, რომ ავტორიზაცია არ იქნა ნაპოვნი. დააყენეთ `NGROK_AUTHTOKEN` `.env` ში, დააკონფიგურირეთ იგი დაფის საშუალებით, ან ამ აპარატიდან ან მისი ლოკალური ქსელიდან, ჩაატარეთ `authToken` ჩართვის POST სხეულში.

### "tailscale: funnel ჩართული არ არის"

როდესაც ჩართვის პასუხი მოიცავს `funnelNotEnabled: true`, Funnel გამორთულია თქვენი tailnet-ისთვის. გახსენით დაბრუნებული `enableUrl` (ან ადმინისტრატორის კონსოლის ფუნქციის გვერდი) და ჩართეთ Funnel.

### "პორტი 443 უკვე გამოიყენება სხვა Tailscale ჩანაწერის მიერ"

გაუშვით `tailscale serve status`, რომ ნახოთ რა იყენებს პორტს 443. გადაიტანეთ ეს ჩანაწერი სხვა პორტში ან გამორთეთ, შემდეგ ისევ ჩართეთ Funnel.

### გვირაბის URL ცვლილებები არღვევს OAuth

გამოიყენეთ ngrok რეზერვირებული დომენით ან Tailscale Funnel (ორივე სტაბილური თითო კვანძზე). Cloudflare სწრაფი გვირაბები დიზაინით ეფემერულია და არ არის რეკომენდირებული გრძელვადიანი OAuth გამოძახებისთვის.

### ნებართვა უარყოფილია Linux/macOS ზე Tailscale ისთვის

`tailscaled` სჭირდება root. მიაწოდეთ `sudoPassword` შესაბამის POST საბოლოო წერტილს, ან თავად გაუშვით დემონი (`sudo systemctl start tailscaled`).

## აგრეთვე იხილეთ

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — გამავალი პროქსი (1proxy, SOCKS5, HTTP)
  გამავალი ტრაფიკისთვის.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — გარემოს ცვლადების სრული სია,
  მათ შორის `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — სტაბილური საჯარო ჰოსტინგისთვის
  გვირაბის გამოყენების ალტერნატივები.
- წყარო: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
