# Tunnels Guide (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Izvor istine:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute može izložiti svoj lokalni poslužitelj (`http://localhost:20128`) javnom internetu putem tri pozadinske strane tunela. Ovo je korisno za:

- OAuth povratni pozivi od pružatelja usluga oblaka (Antigravity, Gemini, Cursor) koji trebaju javno dostupno preusmjeravanje URL.
- Dijeljenje vaše lokalne instance sa suigračima bez postavljanja VM.
- Mobilno, daljinsko ili međumrežno testiranje.

Sva tri pozadina upravljaju se unutar procesa — OmniRoute starts/stops temeljne binarne datoteke ili SDK s nadzorne ploče ili REST API. Nije potrebno postavljanje obrnutog proxyja ili systemd-a.

## Kratak pregled pozadinskih sustava

| Pozadinski sustav           | Trajnost                                                     | Cijena                       | Postavljanje                                            |
| --------------------------- | ------------------------------------------------------------ | ---------------------------- | ------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Privremeno (URL se mijenja pri svakom ponovnom pokretanju)   | Besplatno                    | Nije potrebno — automatski instalira `cloudflared`      |
| **ngrok**                   | Stabilno dok je konfiguriran plaćeni paket ili fiksna domena | Besplatna razina + plaćeno   | Zahtijeva ngrok račun + authtoken                       |
| **Tailscale Funnel**        | Stabilno po čvoru unutar vašeg tailneta                      | Besplatno za osobnu upotrebu | Zahtijeva instalaciju Tailscalea + prijavu + Funnel ACL |

Implementacije se nalaze u `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` i `src/lib/tailscaleTunnel.ts`. Sve tri vraćaju
objekt `status` zajedničkog oblika s poljima `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` i `lastError`, tako da ih nadzorna ploča može jednako prikazivati.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` pokreće `cloudflared` kao podređeni proces. Podržava
dva načina rada, odabrana ovisno o tome je li navedena konfiguracija imenovanog tunela:

- **Brzi tunel (zadano).** Pokreće `cloudflared tunnel --url
http://localhost:<apiPort>` i iz standardnog izlaza parsira dodijeljeni URL `*.trycloudflare.com`.
  URL-ovi su privremeni i mijenjaju se pri svakom ponovnom pokretanju.
- **Imenovani tunel (uključuje se po želji).** Kada `CLOUDFLARED_CONFIG` pokazuje na lokalno upravljanu
  cloudflared datoteku `config.yml`, OmniRoute pokreće `cloudflared tunnel --no-autoupdate
--config <path> run`, čime dobivate **stabilno, imenovano ime glavnog računala**. Konfiguracija
  sadrži UUID tunela, `credentials-file` i usmjeravanje `ingress`, pa se
  `--url` ne prosljeđuje i nije potreban token nadzorne ploče Zero Trust. `run` čita
  vjerodajnice iz apsolutne putanje `credentials-file` navedene u konfiguraciji — `cert.pem`
  nije potreban (upotrebljava se samo za upravljanje životnim ciklusom tunela).

Ključna ponašanja:

- **Automatska instalacija.** Pri prvoj upotrebi OmniRoute preuzima najnoviji binarni program `cloudflared`
  iz službenih GitHub izdanja (upravljana instalacija nalazi se u
  `DATA_DIR/cloudflared/`). SHA256 preuzete datoteke provjerava se prema
  manifestu izdanja prije izvršavanja.
- **Nadzor procesa.** PID procesa cloudflared i razriješeni URL spremaju se u
  `quick-tunnel-state.json` kako bi nadzorna ploča mogla nastaviti prikazivati status nakon ponovnog učitavanja.

### Postavljanje imenovanog tunela (stabilno ime glavnog računala)

1. Izradite lokalno upravljani tunel pomoću CLI-ja cloudflared (jednokratno):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Izradite `~/.cloudflared/config.yml` koji usmjerava vaše ime glavnog računala na lokalni
   API priključak OmniRoutea (zadano 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Usmjerite OmniRoute na konfiguraciju i (ponovno) pokrenite tunel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # neobavezno — nadjačava ime glavnog računala koje OmniRoute prijavljuje; inače se čita iz
   # prvog pravila ingress u konfiguraciji:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Omogućite tunel na isti način kao i brzi tunel (putem REST-a / nadzorne ploče / CLI-ja
   u nastavku). Imenovani tunel ne ispisuje javni URL koji bi se mogao izdvojiti, pa se spremnost otkriva
   putem registrirane rubne veze cloudflareda, a `publicUrl`/`apiUrl` prijavljuju se
   iz `CLOUDFLARED_HOSTNAME` (ili prvog imena glavnog računala u konfiguraciji `ingress`).

### Omogućivanje / onemogućivanje putem REST-a

Krajnja točka upotrebljava tijelo `{action: "enable" | "disable"}`, a ne odvojene
putanje `start`/`stop`. Potrebna je administratorska autentifikacija (administratorska sesija ili administratorski API ključ).

```bash
# Omogući
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Onemogući
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Ili putem nadzorne ploče: **Postavke → Tuneli → Cloudflare**.

### Neobavezne varijable okruženja

| Varijabla                                            | Namjena                                                                                                                                                                                 |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Nadjačava putanju do izvršne datoteke. Ako je postavljena i valjana, OmniRoute je koristi umjesto preuzimanja.                                                                          |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transportni protokol (zadano `http2`; također `quic`, `auto`).                                                                                                                          |
| `CLOUDFLARED_CONFIG`                                 | Putanja do lokalno upravljane cloudflared datoteke `config.yml`. Kada je postavljena, OmniRoute pokreće **imenovani/trajni** tunel (`tunnel --config <path> run`) umjesto brzog tunela. |
| `CLOUDFLARED_HOSTNAME`                               | Nadjačava prijavljeno javno ime glavnog računala imenovanog tunela (npr. `ai.example.com`). Ako nije postavljena, čita se iz prvog imena glavnog računala `ingress` u konfiguraciji.    |

## 2. ngrok

`src/lib/ngrokTunnel.ts` koristi**`@ngrok/ngrok` SDK** (u procesu, nema CLI potprocesa). Izvorni modul uvozi se lijeno pri prvom pokretanju tako da platforme bez unaprijed izgrađenih binarnih datoteka ne prekidaju aplikaciju pri dizanju.

### Preduvjeti

1. Prijavite se na <https://ngrok.com>.
2. Kopirajte svoj authtoken sa ngrok nadzorne ploče.
3. Dostavite ga ili putem:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ili
   - Nadzorna ploča:** Postavke → Tuneli → ngrok** , ili
   - REST tijelo (jednokratno): `{"action":"enable","authToken":"<token>"}`, prihvaćeno samo s ovog računala ili njegove lokalne mreže (povratna petlja ili privatni LAN, nikad putem obrnutog proxyja). Udaljena nadzorna ploča omogućuje tunel sa `NGROK_AUTHTOKEN` poslužitelja.

Ako niti jedno nije konfigurirano, status vraća `phase: "needs_auth"`.

### Omogući/onemogući putem REST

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

Odgovor uključuje dodijeljeni `publicUrl` (npr. `https://abcd-1234.ngrok-free.app`). Prilagođene domene, regije i pravila pravila moraju se konfigurirati na nadzornoj ploči ngrok — sam OmniRoute samo prosljeđuje lokalni cilj URL u SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orkestrira sustav `tailscale` CLI za izlaganje lokalnog API porta putem** Dimnjak** (Tailscale-ov javni internetski izlaz za posluživanje). Podržava cijeli životni ciklus: instalacija, prijava, pokretanje demona, omogućivanje, onemogućavanje.

Implementacija poziva `tailscale funnel --bg <port>` (pozadinski način). Javni URL ima oblik `https://<machine>.<tailnet>.ts.net/`.

### Preduvjeti

1. Instalirajte Tailscale (ili pustite OmniRoute da to učini — pogledajte krajnju točku `install` u nastavku).
2. Prijavite se (`tailscale login` ili putem OmniRoute krajnje točke `login` ).
3. Omogućite Funnel za svoju tailnet u Tailscale administratorskoj konzoli:
   <https://login.tailscale.com/admin/settings/features>.

Na Linux i macOS demon (`tailscaled`) zahtijeva `sudo` za kontrolu. POST krajnje točke prihvaćaju izborno `sudoPassword` polje koje se prosljeđuje u OmniRoute MITM predmemoriju lozinki (`getCachedPassword` / `setCachedPassword`) za vrijeme trajanja poziva. Windows koristi zadanu instalaciju usluge na `C:\Program Files\Tailscale\tailscale.exe`.

### Što se mijenja Omogući i Zaustavi

OmniRoute upravlja jednim unosom u Tailscale: `/` na portu 443, pokazujući na vlastiti API port.

**Omogućiti** otvara taj unos. Kada port 443 već koristi drugi Tailscale unos ili kada se trenutni unosi ne mogu pročitati, odgovara `409` s razlogom i ne mijenja ništa.

**Stop** zatvara taj unos, a zatim ponovno čita unose za potvrdu. Ako se to ne može potvrditi, odgovara `500`, tunel ostaje označen kao omogućen, a možete provjeriti stanje pomoću `tailscale funnel status`. Odgovor ima još dva polja:

| Polje    | Vrijednost       | Značenje                                                                    |
| -------- | ---------------- | --------------------------------------------------------------------------- |
| `funnel` | `closed`         | Lijevak je zatvoren                                                         |
| `funnel` | `closed_port`    | Lijevak je zatvoren, a lijevak je sada isključen za cijeli priključak 443   |
| `funnel` | `open_elsewhere` | OmniRoute-in unos je zatvoren, ali drugi drži port 443 otvorenim            |
| `daemon` | `stopped`        | OmniRoute je započeo `tailscaled` i završio                                 |
| `daemon` | `not_ours`       | OmniRoute nije pokrenuo `tailscaled`, pa nastavlja raditi                   |
| `daemon` | `needs_password` | OmniRoute je pokrenuo `tailscaled`, ali treba `sudoPassword` da ga zaustavi |
| `daemon` | `unverified`     | Nije sigurno da je OmniRoute započeo `tailscaled` ili da je završio         |
| `daemon` | `kept_in_use`    | OmniRoute je pokrenuo `tailscaled`, ali se kroz njega servira nešto drugo   |

Na Windows, Tailscale je usluga cijelog stroja i OmniRoute ga nikada ne zaustavlja.

### REST krajnje točke

Tailscale ima bogatiju površinu od ostalih pozadina jer su instalacija, prijava, demon i tunel odvojene stvari.

| Krajnja točka                         | metoda | Svrha                                                                 |
| ------------------------------------- | ------ | --------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Skupni status tunela (`phase`, `tunnelUrl`, `apiUrl`, itd.)           |
| `/api/tunnels/tailscale/check`        | `GET`  | Provjera niže razine: instalirana? prijavljeni? demon radi?           |
| `/api/tunnels/tailscale/install`      | `POST` | Instalirajte Tailscale (SSE-streamed događaji napretka) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Pokrenite `tailscaled` na Linux/macOS                                 |
| `/api/tunnels/tailscale/login`        | `POST` | Započni tijek prijave; vraća `authUrl` za otvaranje u pregledniku     |
| `/api/tunnels/tailscale/enable`       | `POST` | Pokrenite lijevak za API port                                         |
| `/api/tunnels/tailscale/disable`      | `POST` | Zaustavite lijevak                                                    |

Sve Tailscale krajnje točke zahtijevaju autorizaciju upravljanja (pogledajte `routeUtils.ts :: requireTailscaleAuth`).

Primjer omogućavanja:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Ako Funnel nije omogućen u administratorskoj konzoli, odgovor uključuje `funnelNotEnabled: true` plus `enableUrl` za otvaranje u pregledniku.

### Izborne env vars

| Varijabilna     | Svrha                            |
| --------------- | -------------------------------- |
| `TAILSCALE_BIN` | Nadjačaj `tailscale` binarni put |

## Sažetak krajnje točke

| Krajnja točka                         | metoda | Tijelo                              | Auth        |
| ------------------------------------- | ------ | ----------------------------------- | ----------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | upravljanje |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | upravljanje |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | upravljanje |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | upravljanje |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | upravljanje |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | upravljanje |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | upravljanje |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | upravljanje |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | upravljanje |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | upravljanje |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | upravljanje |

Ne postoji središnja `/api/settings/tunnels` krajnja točka — svaka pozadina je neovisna.

ngrok `POST` prihvaća `authToken` u tijelu samo iz povratne petlje ili privatnog LAN; udaljeni pozivatelj dobiva `403` i omogućuje tunel s poslužiteljevim `NGROK_AUTHTOKEN`.

## Napomene za OAuth povratni poziv

Kada OmniRoute učinite dostupnim putem tunela, nadzorna ploča i OAuth tokovi moraju
izrađivati URL-ove povratnog poziva koristeći **javni** naziv glavnog računala, a ne `localhost`. U suprotnom
pružatelj OAuth usluge preusmjerava korisnika natrag na URL kojem njegovi poslužitelji ne mogu pristupiti,
pa uspostavljanje veze ne uspijeva.

Za uređivanje nadzorne ploče i spremanje postavki nije potrebno fiksirati naziv glavnog računala tunela u
`NEXT_PUBLIC_BASE_URL`. Autentificirana nadzorna ploča šalje nesigurne zahtjeve istog izvora
s CSRF tokenom vezanim uz sesiju, pa se efemerna glavna računala Cloudflare Quick Tunnela
i dalje mogu upotrebljavati za uobičajeno upravljanje putem korisničkog sučelja nakon prijave.

Postavite:

```bash
NEXT_PUBLIC_BASE_URL=https://<vaše-glavno-računalo-tunela>
```

i ponovno pokrenite OmniRoute prije pokretanja OAuth postupka. Za efemerne Cloudflare Quick
Tunele URL se mijenja nakon svakog ponovnog pokretanja, stoga za upotrebu OAutha u produkciji odaberite ngrok s rezerviranom
domenom ili Tailscale Funnel.

## Stanje i nadzor

Nadzorna ploča prikazuje stanje tunela u odjeljku **Postavke → Tuneli**:

- Aktivni pozadinski sustavi i trenutačna vrijednost `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Trenutačni javni URL i izvedeni API URL (`<publicUrl>/v1`).
- Lokalni ciljni URL na koji tunel prosljeđuje promet.
- Posljednja poruka o pogrešci, ako postoji.

Za programski nadzor periodički provjeravajte `GET` krajnje točke pojedinačnih pozadinskih sustava. Istodobno pokretanje više
pozadinskih sustava dopušteno je; OmniRoute će svaki pratiti
neovisno.

## Rješavanje problema

### "cloudflared binary not found"

OmniRoute se pokušava automatski instalirati pri prvom korištenju. Ako je instalacija blokirana (ograničena mreža, nema pristupa GitHub ), preuzmite `cloudflared` ručno s
<https://github.com/cloudflare/cloudflared/releases> i set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: potreban authtoken"

`phase: "needs_auth"` znači da authtoken nije pronađen. Postavite `NGROK_AUTHTOKEN` u `.env`, konfigurirajte ga putem nadzorne ploče ili, s ovog stroja ili njegove lokalne mreže, proslijedite `authToken` u tijelu za omogućavanje POST.

### "tailscale: tok nije omogućen"

Kada odgovor za uključivanje uključuje `funnelNotEnabled: true`, Funnel je onemogućen za vašu tailnet. Otvorite vraćeni `enableUrl` (ili stranicu sa značajkama administratorske konzole) i uključite Funnel.

### "Port 443 već koristi drugi Tailscale unos"

Pokrenite `tailscale serve status` da vidite što koristi priključak 443. Premjestite taj unos na drugi priključak ili ga isključite, a zatim ponovno omogućite tok.

### Tunel URL mijenja break OAuth

Koristite ngrok s rezerviranom domenom ili Tailscale Funnel (oba stabilna po čvoru). Cloudflare brzi tuneli su po dizajnu prolazni i ne preporučuju se za dugotrajne OAuth povratne pozive.

### Dopuštenje odbijeno na Linux/macOS za Tailscale

`tailscaled` treba root. Osigurajte `sudoPassword` relevantnoj POST krajnjoj točki ili sami pokrenite demon (`sudo systemctl start tailscaled`).

## Vidi također

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — izlazni proxy (1proxy, SOCKS5, HTTP) za
  odlazni promet.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — potpuni popis varijabli okruženja, uključujući
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternative tuneliranju za stabilan
  javni hosting.
- Izvor: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
