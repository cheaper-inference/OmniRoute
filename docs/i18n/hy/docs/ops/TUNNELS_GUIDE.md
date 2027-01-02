# Tunnels Guide (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Ճշմարտության աղբյուրը.** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute կարող է հրապարակել իր տեղական սերվերը (`http://localhost:20128`) հանրային ինտերնետին երեք թունելի հետնամասերի միջոցով: Սա օգտակար է հետևյալի համար.

- OAuth հետադարձ զանգեր ամպային մատակարարներից (Antigravity, Gemini, Cursor), որոնց անհրաժեշտ է հանրությանը հասանելի վերահղում URL:
- Կիսելով ձեր տեղական օրինակը թիմակիցների հետ՝ առանց VM տեղակայման:
- Բջջային, հեռակառավարման կամ միջցանցային փորձարկում:

Բոլոր երեք հետնամասերը կառավարվում են գործընթացի ընթացքում — OmniRoute starts/stops հիմքում ընկած երկուական կամ SDK վահանակից կամ REST API ից: Ոչ մի հակադարձ պրոքսի կամ համակարգային կարգավորում չի պահանջվում:

## Բեքենդների համառոտ ակնարկ

| Բեքենդ                      | Կայունություն                                                      | Արժեք                             | Կարգավորում                                            |
| --------------------------- | ------------------------------------------------------------------ | --------------------------------- | ------------------------------------------------------ |
| **Cloudflare Quick Tunnel** | Ժամանակավոր (URL-ը փոխվում է յուրաքանչյուր վերագործարկման ժամանակ) | Անվճար                            | Չի պահանջվում՝ ինքնաշխատ տեղադրում է `cloudflared`-ը   |
| **ngrok**                   | Կայուն է, երբ կարգավորված է վճարովի պլան կամ հաստատուն տիրույթ     | Անվճար մակարդակ + վճարովի         | Պահանջում է ngrok հաշիվ + authtoken                    |
| **Tailscale Funnel**        | Կայուն է յուրաքանչյուր հանգույցի համար ձեր tailnet-ի ներսում       | Անձնական օգտագործման համար անվճար | Պահանջում է Tailscale-ի տեղադրում + մուտք + Funnel ACL |

Իրականացումները գտնվում են `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` և `src/lib/tailscaleTunnel.ts` ֆայլերում։ Երեքն էլ վերադարձնում են
միատեսակ կառուցվածքով `status` օբյեկտ՝ `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` և `lastError` դաշտերով, որպեսզի կառավարման վահանակը կարողանա դրանք միատեսակ ցուցադրել։

## 1. Cloudflare թունել (արագ թունել + անվանակոչված թունել)

`src/lib/cloudflaredTunnel.ts`-ը գործարկում է `cloudflared`-ը որպես ենթապրոցես։ Այն աջակցում է
երկու ռեժիմի, որոնք ընտրվում են՝ կախված անվանակոչված թունելի կազմաձևի առկայությունից․

- **Արագ թունել (լռելյայն)։** Գործարկում է `cloudflared tunnel --url
http://localhost:<apiPort>` և stdout-ից վերլուծում է նշանակված `*.trycloudflare.com` URL-ը։
  URL-ները ժամանակավոր են և փոխվում են յուրաքանչյուր վերագործարկման ժամանակ։
- **Անվանակոչված թունել (ըստ ցանկության)։** Երբ `CLOUDFLARED_CONFIG`-ը մատնանշում է տեղայնորեն կառավարվող
  cloudflared `config.yml`, OmniRoute-ը գործարկում է `cloudflared tunnel --no-autoupdate
--config <path> run`, ինչը տրամադրում է **կայուն, անվանակոչված հոսթանուն**։ Կազմաձևը
  սահմանում է թունելի UUID-ը, `credentials-file`-ը և `ingress` երթուղավորումը, ուստի
  `--url` չի փոխանցվում, և Zero Trust կառավարման վահանակի տոկեն չի պահանջվում։ `run`-ը
  հավաստագրերը կարդում է կազմաձևի `credentials-file`-ի բացարձակ ուղուց․ `cert.pem`
  անհրաժեշտ չէ (այն օգտագործվում է միայն թունելի կենսացիկլի կառավարման համար)։

Հիմնական վարքագծերը՝

- **Ինքնաշխատ տեղադրում։** Առաջին օգտագործման ժամանակ OmniRoute-ը ներբեռնում է վերջին `cloudflared`
  երկուական ֆայլը GitHub-ի պաշտոնական թողարկումներից (կառավարվող տեղադրումը գտնվում է
  `DATA_DIR/cloudflared/`-ի ներքո)։ Ներբեռնված նյութի SHA256-ը կատարումից առաջ ստուգվում է
  թողարկման մանիֆեստի նկատմամբ։
- **Պրոցեսի վերահսկում։** cloudflared-ի PID-ը և որոշված URL-ը պահպանվում են
  `quick-tunnel-state.json`-ում, որպեսզի կառավարման վահանակը վերաբեռնումներից հետո կարողանա վերականգնել կարգավիճակը։

### Անվանակոչված թունելի կարգավորում (կայուն հոսթանուն)

1. Ստեղծեք տեղայնորեն կառավարվող թունել cloudflared CLI-ի միջոցով (մեկ անգամ)․

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Ստեղծեք `~/.cloudflared/config.yml`, որը ձեր հոսթանունը կուղղորդի դեպի OmniRoute-ի տեղային
   API պորտը (լռելյայն՝ 20128)․

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. OmniRoute-ին ուղղեք դեպի կազմաձևը և (վերա)գործարկեք թունելը․

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # ըստ ցանկության՝ վերասահմանում է OmniRoute-ի հաղորդած հոսթանունը, հակառակ դեպքում այն կարդացվում է
   # կազմաձևի առաջին ingress կանոնից․
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Միացրեք թունելը նույն կերպ, ինչպես արագ թունելը (REST / կառավարման վահանակ / CLI՝
   ստորև)։ Անվանակոչված թունելը չի արտածում հանրային URL, որը հնարավոր լինի քաղել, ուստի պատրաստ լինելը որոշվում է
   cloudflared-ի գրանցված եզրային միացումից, իսկ `publicUrl`/`apiUrl`-ը
   հաղորդվում են `CLOUDFLARED_HOSTNAME`-ից (կամ կազմաձևի առաջին ingress հոսթանունից)։

### Միացնել / անջատել REST-ի միջոցով

Վերջնակետն օգտագործում է `{action: "enable" | "disable"}` մարմին, այլ ոչ թե առանձին
`start`/`stop` ուղիներ։ Պահանջվում է կառավարման նույնականացում (ադմինիստրատորի աշխատաշրջան կամ ադմինիստրատորի API բանալի)։

```bash
# Միացնել
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Կարգավիճակ
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Անջատել
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Կամ կառավարման վահանակի միջոցով՝ **Կարգավորումներ → Թունելներ → Cloudflare**։

### Ըստ ցանկության միջավայրի փոփոխականներ

| Փոփոխական                                            | Նպատակ                                                                                                                                                                                            |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Վերասահմանում է երկուական ֆայլի ուղին։ Եթե սահմանված է և վավեր, OmniRoute-ն այն օգտագործում է ներբեռնելու փոխարեն։                                                                                |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Փոխադրման արձանագրություն (լռելյայն՝ `http2`, նաև՝ `quic`, `auto`)։                                                                                                                               |
| `CLOUDFLARED_CONFIG`                                 | Տեղային եղանակով կառավարվող cloudflared `config.yml`-ի ուղին։ Սահմանված լինելու դեպքում OmniRoute-ը արագ թունելի փոխարեն գործարկում է **անվանված/մշտական** թունել (`tunnel --config <path> run`)։ |
| `CLOUDFLARED_HOSTNAME`                               | Վերասահմանում է անվանված թունելի հաղորդվող հանրային հոսթանունը (օրինակ՝ `ai.example.com`)։ Եթե սահմանված չէ, այն ընթերցվում է կազմաձևման առաջին `ingress` հոսթանունից։                            |

## 2. ngrok

`src/lib/ngrokTunnel.ts` օգտագործում է**`@ngrok/ngrok` SDK** (ընթացքում, ոչ CLI ենթագործընթաց): Մայրենի մոդուլը ծուլորեն ներմուծվում է առաջին իսկ մեկնարկից, այնպես որ պլատֆորմները առանց նախապես կառուցված երկուականների չեն խախտում հավելվածը բեռնման ժամանակ:

### Նախադրյալներ

1. Գրանցվեք <https://ngrok.com> ում:
2. Պատճենեք ձեր ինքնորոշումը ngrok վահանակից:
3. Տրամադրել այն կամ միջոցով՝
   - `.env`՝ `NGROK_AUTHTOKEN=<token>`, կամ
   - Վահանակ.** Կարգավորումներ → Թունելներ → ngrok** , կամ
   - REST մարմին (մեկ կրակոց). `{"action":"enable","authToken":"<token>"}`, ընդունվում է միայն այս մեքենայից կամ նրա տեղական ցանցից (loopback կամ մասնավոր LAN, երբեք հակադարձ պրոքսիի միջոցով): Հեռավոր վահանակը թույլ է տալիս թունելը սերվերի `NGROK_AUTHTOKEN` ով:

Եթե ոչ մեկը կազմաձևված չէ, ապա կարգավիճակը վերադարձնում է `phase: "needs_auth"`:

### Միացնել / անջատել REST միջոցով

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

Պատասխանը ներառում է նշանակված `publicUrl` (օրինակ՝ `https://abcd-1234.ngrok-free.app`): Հատուկ տիրույթները, տարածաշրջանները և քաղաքականության կանոնները պետք է կազմաձևվեն ngrok վահանակի վրա — OmniRoute ն միայն տեղական թիրախը URL է փոխանցում SDK ին:

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` կազմակերպում է `tailscale` CLI համակարգը՝ տեղական API պորտը բացահայտելու միջոցով** Ձագար** (Tailscale's public-internet egress for serve). Այն աջակցում է ողջ կյանքի ցիկլը. տեղադրել, մուտք գործել, daemon start, aable, disable.

Իրականացումը կանչում է `tailscale funnel --bg <port>` (ֆոնային ռեժիմ): Հանրային URL ունի `https://<machine>.<tailnet>.ts.net/` ձևը:

### Նախադրյալներ

1. Տեղադրեք Tailscale (կամ թույլ տվեք OmniRoute դա անել — տես `install` վերջնակետը ստորև):
2. Մուտք գործեք (`tailscale login` կամ OmniRoute ի `login` վերջնակետի միջոցով):
3. Միացնել Funnel-ը ձեր tailnet-ի համար Tailscale ադմինիստրատորի վահանակում.
   <https://login.tailscale.com/admin/settings/features>.

Linux և macOS վրա daemon-ը (`tailscaled`) պահանջում է `sudo` կառավարել: POST վերջնակետերն ընդունում են կամընտիր `sudoPassword` դաշտը, որն ուղարկվում է OmniRoute ի MITM գաղտնաբառի քեշին (`getCachedPassword` / `setCachedPassword`) զանգի տևողության համար: Windows օգտագործում է լռելյայն ծառայության տեղադրումը `C:\Program Files\Tailscale\tailscale.exe` ում:

### Ինչ է միացնել և դադարեցնել փոփոխությունը

OmniRoute կառավարում է Tailscale ում մեկ մուտք՝ `/` 443 նավահանգստում՝ մատնանշելով իր սեփական API պորտը:

**Միացնել** բացում է այդ մուտքը: Երբ 443 նավահանգիստն արդեն օգտագործվում է մեկ այլ Tailscale մուտքի կողմից, կամ երբ ընթացիկ գրառումները հնարավոր չէ կարդալ, այն պատասխանում է `409` պատճառաբանելով և ոչինչ չի փոխում:

**Դադարեցրեք** փակում է այդ մուտքը, այնուհետև նորից կարդում է գրառումները՝ այն հաստատելու համար: Եթե դա հնարավոր չէ հաստատել, այն պատասխանում է `500`, թունելը մնում է նշված որպես ակտիվացված, և դուք կարող եք ստուգել վիճակը `tailscale funnel status` ով: Պատասխանն ունի ևս երկու դաշտ.

| Դաշտ     | Արժեք            | Իմաստը                                                                        |
| -------- | ---------------- | ----------------------------------------------------------------------------- |
| `funnel` | `closed`         | Ձագարը փակ է                                                                  |
| `funnel` | `closed_port`    | Funnel-ը փակ է, և Funnel-ն այժմ անջատված է ամբողջ 443 նավահանգստի համար       |
| `funnel` | `open_elsewhere` | OmniRoute ի մուտքը փակ է, բայց մյուսը բաց է պահում 443 նավահանգիստը           |
| `daemon` | `stopped`        | OmniRoute սկսել էր `tailscaled`, և այն ավարտվեց                               |
| `daemon` | `not_ours`       | OmniRoute չի սկսել `tailscaled`, ուստի այն շարունակում է աշխատել              |
| `daemon` | `needs_password` | OmniRoute սկսեց `tailscaled`, բայց դրա դադարեցման համար `sudoPassword` է պետք |
| `daemon` | `unverified`     | Հստակ չէ, որ OmniRoute սկսել է `tailscaled`, կամ ավարտվել է                   |
| `daemon` | `kept_in_use`    | OmniRoute սկսել է `tailscaled`, բայց դրա միջոցով այլ բան է մատուցվում         |

Windows ում Tailscale ամբողջ մեքենայի ծառայությունն է, և OmniRoute երբեք չի դադարեցնում այն:

### REST վերջնակետեր

Tailscale ավելի հարուստ մակերես ունի, քան մյուս հետին պլանները, քանի որ տեղադրումը, մուտքը, դեյմոնը և թունելը առանձին մտահոգություններ են:

| Վերջնակետ                             | Մեթոդ  | Նպատակը                                                                     |
| ------------------------------------- | ------ | --------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Թունելի ընդհանուր կարգավիճակը (`phase`, `tunnelUrl`, `apiUrl` և այլն)       |
| `/api/tunnels/tailscale/check`        | `GET`  | Ստորին մակարդակի ստուգում. տեղադրված է? մուտք եք գործել Դեյմոն վազում?      |
| `/api/tunnels/tailscale/install`      | `POST` | Տեղադրեք Tailscale (SSE-հոսքային առաջընթաց իրադարձություններ) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Սկսեք `tailscaled` ն Linux/macOS ում                                        |
| `/api/tunnels/tailscale/login`        | `POST` | Սկսել մուտքի հոսքը; վերադարձնում է `authUrl` զննարկիչում բացելու համար      |
| `/api/tunnels/tailscale/enable`       | `POST` | Սկսեք ձագարը API նավահանգստի համար                                          |
| `/api/tunnels/tailscale/disable`      | `POST` | Դադարեցրեք ձագարը                                                           |

Բոլոր Tailscale վերջնակետերը պահանջում են կառավարման վավերացում (տես `routeUtils.ts :: requireTailscaleAuth`):

Օրինակ միացնել.

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Եթե Funnel-ը միացված չէ ադմինիստրատորի վահանակում, պատասխանը ներառում է `funnelNotEnabled: true` և `enableUrl` զննարկիչում բացելու համար:

### Ընտրովի env vars

| Փոփոխական       | Նպատակը                             |
| --------------- | ----------------------------------- |
| `TAILSCALE_BIN` | Անտեսեք `tailscale` երկուական ուղին |

## Վերջնակետի ամփոփում

| Վերջնակետ                             | Մեթոդ  | Մարմին                              | Հաստատություն |
| ------------------------------------- | ------ | ----------------------------------- | ------------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | կառավարում    |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | կառավարում    |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | կառավարում    |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | կառավարում    |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | կառավարում    |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | կառավարում    |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | կառավարում    |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | կառավարում    |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | կառավարում    |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | կառավարում    |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | կառավարում    |

Չկա կենտրոնական `/api/settings/tunnels` վերջնակետ — յուրաքանչյուր հետնամաս անկախ է:

ngrok `POST` ն մարմնի մեջ `authToken` է ընդունում միայն loopback-ից կամ մասնավոր LAN ից; հեռավոր զանգահարողը ստանում է `403` և միացնում է թունելը սերվերի `NGROK_AUTHTOKEN` ով:

## OAuth-ի հետադարձ կանչի նկատառումներ

Երբ OmniRoute-ը հասանելի եք դարձնում թունելի միջոցով, կառավարման վահանակը և OAuth-ի հոսքերը պետք է
հետադարձ կանչի URL-ները կազմեն՝ օգտագործելով **հանրային** հոսթի անունը, այլ ոչ թե `localhost`-ը։ Հակառակ դեպքում
OAuth մատակարարն օգտատիրոջը վերահղում է այնպիսի URL-ի, որին իր սերվերները չեն կարող հասնել,
և համաձայնեցումը ձախողվում է։

Կառավարման վահանակում փոփոխություններ կատարելու և կարգավորումները պահպանելու համար անհրաժեշտ չէ թունելի հոսթի անունը
ամրագրել `NEXT_PUBLIC_BASE_URL`-ում։ Նույնականացված կառավարման վահանակը նույն սկզբնաղբյուրին ուղղված՝ փոփոխություններ կատարող
հարցումներն ուղարկում է աշխատաշրջանին կապակցված CSRF թոքենով, ուստի Cloudflare Quick Tunnel-ի ժամանակավոր
հոսթերը մուտք գործելուց հետո դեռ կարող են օգտագործվել միջերեսի սովորական կառավարման համար։

Սահմանեք՝

```bash
NEXT_PUBLIC_BASE_URL=https://<ձեր-թունելի-հոսթը>
```

և վերագործարկեք OmniRoute-ը՝ նախքան OAuth-ը սկսելը։ Cloudflare Quick Tunnel-ի ժամանակավոր
թունելների դեպքում URL-ը փոխվում է յուրաքանչյուր վերագործարկումից հետո, ուստի արտադրական միջավայրում OAuth-ն օգտագործելիս նախընտրեք
ամրագրված տիրույթով ngrok-ը կամ Tailscale Funnel-ը։

## Առողջական վիճակ և մոնիթորինգ

Կառավարման վահանակը թունելի վիճակը ցուցադրում է **Կարգավորումներ → Թունելներ** բաժնում՝

- Ակտիվ հետին համակարգը կամ համակարգերը և ընթացիկ `phase`-ը (`stopped`, `starting`, `running`,
  `needs_auth`, `error`)։
- Ընթացիկ հանրային URL-ը և դրանից ստացված API URL-ը (`<publicUrl>/v1`)։
- Լոկալ նպատակային URL-ը, որին թունելն ուղղորդում է հարցումները։
- Վերջին սխալի հաղորդագրությունը, եթե կա։

Ծրագրային մոնիթորինգի համար պարբերաբար հարցումներ ուղարկեք յուրաքանչյուր հետին համակարգի `GET` վերջնակետին։ Միաժամանակ մեկից ավելի
հետին համակարգի գործարկումը թույլատրված է. OmniRoute-ը յուրաքանչյուրին կհետևի
անկախորեն։

## Անսարքությունների վերացում

### «ամպային երկուականը չի գտնվել»

OmniRoute փորձում է ինքնատեղադրվել առաջին իսկ օգտագործման ժամանակ: Եթե տեղադրումն արգելափակված է (սահմանափակված ցանց, GitHub մուտք չկա), ներբեռնեք `cloudflared` ձեռքով
<https://github.com/cloudflare/cloudflared/releases> եւ set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### «ngrok. պահանջվում է ինքնորոշում»

`phase: "needs_auth"` նշանակում է, որ ոչ մի ինքնորոշում չի գտնվել: Սահմանեք `NGROK_AUTHTOKEN` `.env` ում, կարգավորեք այն վահանակի միջոցով կամ այս մեքենայից կամ նրա տեղական ցանցից փոխանցեք `authToken` enable POST մարմնի մեջ:

### «պոչի սանդղակ. ձագարը միացված չէ»

Երբ միացման պատասխանը ներառում է `funnelNotEnabled: true`, Funnel-ն անջատված է ձեր tailnet-ի համար: Բացեք վերադարձված `enableUrl` (կամ ադմինիստրատորի վահանակի առանձնահատկությունների էջը) և միացրեք Funnel-ը:

### «Պորտ 443-ն արդեն օգտագործվում է մեկ այլ Tailscale մուտքի կողմից»

Գործարկեք `tailscale serve status` ՝ տեսնելու, թե ինչն է օգտագործում 443 նավահանգիստը: Տեղափոխեք այդ մուտքը մեկ այլ նավահանգիստ կամ անջատեք այն, այնուհետև նորից միացրեք Funnel-ը:

### Թունելի URL փոփոխությունները կոտրել OAuth

Օգտագործեք ngrok վերապահված տիրույթով կամ Tailscale Funnel ով (երկուսն էլ կայուն յուրաքանչյուր հանգույցի համար): Cloudflare Արագ թունելները նախագծով անցողիկ են և խորհուրդ չեն տրվում երկարատև OAuth հետ կանչերի համար:

### Linux/macOS Tailscale թույլտվությունը մերժվել է

`tailscaled` արմատ է պետք: Տրամադրեք `sudoPassword` համապատասխան POST վերջնակետին կամ գործարկեք դեյմոնը ինքներդ (`sudo systemctl start tailscaled`):

## Տես նաև

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — ելքային պրոքսի (1proxy, SOCKS5, HTTP)՝
  ելքային տրաֆիկի համար։
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — միջավայրի փոփոխականների ամբողջական ցանկը՝ ներառյալ
  `NEXT_PUBLIC_BASE_URL`։
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — թունելավորման այլընտրանքներ՝ կայուն
  հանրային հոսթինգի համար։
- Աղբյուր՝ `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`։
