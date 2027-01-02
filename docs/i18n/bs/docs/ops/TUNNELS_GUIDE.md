# Tunnels Guide (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Izvor istine:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute može izložiti svoj lokalni server (`http://localhost:20128`) javnom internetu preko tri pozadina tunela. Ovo je korisno za:

- OAuth povratni pozivi od dobavljača u oblaku (Antigravity, Gemini, Cursor) kojima je potrebno javno dostupno preusmjeravanje URL.
- Dijeljenje lokalne instance sa saigračima bez postavljanja VM.
- Testiranje na mobilnom, daljinskom ili na više mreža.

Sva tri pozadina se upravljaju u procesu — OmniRoute starts/stops osnovnim binarnim programom ili SDK sa kontrolne table ili REST API. Nije potrebno podešavanje obrnutog proxyja ili systemd-a.

## Pregled pozadinskih sistema

| Pozadinski sistem           | Postojanost                                                | Cijena                      | Podešavanje                                            |
| --------------------------- | ---------------------------------------------------------- | --------------------------- | ------------------------------------------------------ |
| **Cloudflare Quick Tunnel** | Prolazno (URL se mijenja pri svakom ponovnom pokretanju)   | Besplatno                   | Nula — automatski instalira `cloudflared`              |
| **ngrok**                   | Stabilno dok je konfigurisan plaćeni plan ili fiksni domen | Besplatni nivo + plaćeno    | Zahtijeva ngrok nalog + authtoken                      |
| **Tailscale Funnel**        | Stabilno po čvoru unutar vaše tailnet mreže                | Besplatno za ličnu upotrebu | Zahtijeva Tailscale instalaciju + prijavu + Funnel ACL |

Implementacije se nalaze u `src/lib/cloudflaredTunnel.ts`, `src/lib/ngrokTunnel.ts` i `src/lib/tailscaleTunnel.ts`. Sva tri vraćaju `status` objekat zajedničkog oblika sa poljima `phase`, `running`, `publicUrl`, `apiUrl`, `targetUrl` i `lastError`, tako da ih kontrolna ploča može uniformno prikazati.

## 1. Cloudflare tunel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` pokreće `cloudflared` kao podproces. Podržava dva režima, koji se biraju na osnovu toga da li je obezbijeđena konfiguracija za imenovani tunel (named-tunnel):

- **Quick tunnel (podrazumijevano).** Pokreće `cloudflared tunnel --url http://localhost:<apiPort>` i parsira dodijeljeni `*.trycloudflare.com` URL iz stdout-a. URL-ovi su prolazni i mijenjaju se pri svakom ponovnom pokretanju.
- **Named tunnel (opciono).** Kada `CLOUDFLARED_CONFIG` pokazuje na lokalno upravljanu cloudflared `config.yml` datoteku, OmniRoute pokreće `cloudflared tunnel --no-autoupdate --config <path> run`, dajući vam **stabilan, imenovan hostname**. Konfiguracija obezbjeđuje UUID tunela, `credentials-file` i `ingress` rutiranje, tako da se `--url` ne prosljeđuje i nije potreban token sa Zero Trust kontrolne ploče. `run` čita akreditive sa apsolutne putanje `credentials-file` u konfiguraciji — `cert.pem` nije potreban (on se koristi samo za upravljanje životnim ciklusom tunela).

Ključna ponašanja:

- **Automatska instalacija.** Pri prvoj upotrebi, OmniRoute preuzima najnoviju `cloudflared` binarnu datoteku sa zvaničnih GitHub izdanja (upravljana instalacija se nalazi pod `DATA_DIR/cloudflared/`). SHA256 preuzetog resursa se provjerava u odnosu na manifest izdanja prije izvršenja.
- **Nadzor procesa.** PID cloudflared-a i razriješeni URL se čuvaju u `quick-tunnel-state.json` tako da kontrolna ploča može nastaviti status nakon ponovnog učitavanja.

### Podešavanje imenovanog tunela (stabilan hostname)

1. Kreirajte lokalno upravljan tunel pomoću cloudflared CLI-ja (jednokratno):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Napišite `~/.cloudflared/config.yml` koji rutira vaš hostname na lokalni API port OmniRoute-a (podrazumijevano 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Usmjerite OmniRoute na konfiguraciju i (ponovo) pokrenite tunel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # opciono — nadjačava hostname koji OmniRoute prijavljuje; u suprotnom se čita iz prvog ingress pravila konfiguracije:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Omogućite tunel na isti način kao i quick tunnel (REST / kontrolna ploča / CLI ispod). Imenovani tunel ne emituje javni URL za skrapiranje, pa se spremnost detektuje iz registrovane edge konekcije cloudflared-a, a `publicUrl`/`apiUrl` se prijavljuju iz `CLOUDFLARED_HOSTNAME` (ili prvog ingress hostname-a iz konfiguracije).

### Omogućavanje / onemogućavanje putem REST-a

Endpoint koristi `{action: "enable" | "disable"}` tijelo, a ne odvojene `start`/`stop` putanje. Potrebna je administrativna autorizacija (admin sesija ili admin API ključ).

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

Ili putem kontrolne ploče: **Settings → Tunnels → Cloudflare**.

### Opcione varijable okruženja

| Varijabla                                            | Svrha                                                                                                                                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | Nadjačava putanju do binarne datoteke. Ako je postavljena i ispravna, OmniRoute je koristi umjesto preuzimanja.                                                                            |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transportni protokol (podrazumijevano `http2`; također `quic`, `auto`).                                                                                                                    |
| `CLOUDFLARED_CONFIG`                                 | Putanja do lokalno upravljane `config.yml` datoteke za cloudflared. Kada je postavljena, OmniRoute pokreće **imenovani/trajni** tunel (`tunnel --config <path> run`) umjesto brzog tunela. |
| `CLOUDFLARED_HOSTNAME`                               | Nadjačava prijavljeno javno ime hosta imenovanog tunela (npr. `ai.example.com`). Kada nije postavljeno, čita se iz prvog `ingress` imena hosta u konfiguraciji.                            |

## 2. ngrok

`src/lib/ngrokTunnel.ts` koristi**`@ngrok/ngrok` SDK** (u procesu, bez CLI potprocesa). Izvorni modul se uvozi lijeno pri prvom pokretanju, tako da platforme bez unaprijed izgrađenih binarnih datoteka ne pokvare aplikaciju pri pokretanju.

### Preduvjeti

1. Prijavite se na <https://ngrok.com>.
2. Kopirajte svoj authtoken sa ngrok kontrolne table.
3. Navedite ili putem:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ili
   - Kontrolna tabla:** Postavke → Tuneli → ngrok** , ili
   - REST tijelo (jednokratno): `{"action":"enable","authToken":"<token>"}`, prihvaćeno samo sa ovog stroja ili njegove lokalne mreže (loopback ili privatni LAN, nikad preko obrnutog proxyja). Udaljena kontrolna tabla omogućava tunel sa `NGROK_AUTHTOKEN` servera.

Ako nijedno nije konfigurirano, status vraća `phase: "needs_auth"`.

### Omogućite/onemogućite preko REST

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

Odgovor uključuje dodijeljeni `publicUrl` (npr. `https://abcd-1234.ngrok-free.app`). Prilagođene domene, regije i pravila politike moraju se konfigurirati na ngrok kontrolnoj tabli — OmniRoute sam samo prosljeđuje lokalni cilj URL na SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orkestrira sistem `tailscale` CLI da izloži lokalni API port preko** Lijevak** (Tailscale-ov javni-internet izlaz za servis). Podržava cijeli životni ciklus: instaliranje, prijava, pokretanje demona, omogućavanje, onemogućavanje.

Implementacija poziva `tailscale funnel --bg <port>` (pozadinski način rada). Javni URL ima oblik `https://<machine>.<tailnet>.ts.net/`.

### Preduvjeti

1. Instalirajte Tailscale (ili pustite OmniRoute da to uradi — pogledajte `install` krajnju tačku ispod).
2. Prijavite se (`tailscale login` ili preko OmniRoute `login` krajnje tačke).
3. Omogućite tok za vaš tailnet u Tailscale admin konzoli:
   <https://login.tailscale.com/admin/settings/features>.

Na Linux i macOS demon (`tailscaled`) zahtijeva `sudo` za kontrolu. Krajnje tačke POST prihvataju opciono `sudoPassword` polje koje se prosleđuje u OmniRoute MITM keš lozinke (`getCachedPassword` / `setCachedPassword`) za vreme trajanja poziva. Windows koristi zadanu instalaciju usluge na `C:\Program Files\Tailscale\tailscale.exe`.

### Šta se omogućava i šta zaustavlja se menja

OmniRoute upravlja jednim unosom u Tailscale: `/` na portu 443, pokazujući na svoj vlastiti API port.

**Omogući** otvara taj unos. Kada je port 443 već u upotrebi od strane drugog Tailscale unosa, ili kada se trenutni unosi ne mogu pročitati, on odgovara `409` sa razlogom i ništa ne mijenja.

**Stani** zatvara taj unos, a zatim ponovo čita unose da potvrdi. Ako se to ne može potvrditi, odgovara `500`, tunel ostaje označen kao omogućen, a stanje možete provjeriti pomoću `tailscale funnel status`. Odgovor ima još dva polja:

| Polje    | Vrijednost       | Značenje                                                                    |
| -------- | ---------------- | --------------------------------------------------------------------------- |
| `funnel` | `closed`         | Lijevak je zatvoren                                                         |
| `funnel` | `closed_port`    | Lijevak je zatvoren, a lijevak je sada isključen za cijeli port 443         |
| `funnel` | `open_elsewhere` | OmniRoute ulaz je zatvoren, ali drugi drži port 443 otvorenim               |
| `daemon` | `stopped`        | OmniRoute je započela `tailscaled` i završila se                            |
| `daemon` | `not_ours`       | OmniRoute nije pokrenuo `tailscaled`, pa nastavlja raditi                   |
| `daemon` | `needs_password` | OmniRoute je pokrenuo `tailscaled`, ali treba `sudoPassword` da ga zaustavi |
| `daemon` | `unverified`     | Nije sigurno da je OmniRoute započela `tailscaled` ili da je završila       |
| `daemon` | `kept_in_use`    | OmniRoute je pokrenuo `tailscaled`, ali nešto drugo se servira preko njega  |

Na Windows, Tailscale je servis cijele mašine i OmniRoute je nikada ne zaustavlja.

### REST krajnje tačke

Tailscale ima bogatiju površinu od ostalih backenda jer su instalacija, prijava, demon i tunel odvojeni problemi.

| Krajnja tačka                         | Metoda | Svrha                                                                 |
| ------------------------------------- | ------ | --------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Agregirani status tunela (`phase`, `tunnelUrl`, `apiUrl`, itd.)       |
| `/api/tunnels/tailscale/check`        | `GET`  | Provjera nižeg nivoa: instalirano? prijavljen? daemon running?        |
| `/api/tunnels/tailscale/install`      | `POST` | Instalirajte Tailscale (SSE-streamed napredak događaja) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Pokrenite `tailscaled` na Linux/macOS                                 |
| `/api/tunnels/tailscale/login`        | `POST` | Započni tok prijave; vraća `authUrl` za otvaranje u pretraživaču      |
| `/api/tunnels/tailscale/enable`       | `POST` | Pokrenite lijevak za API port                                         |
| `/api/tunnels/tailscale/disable`      | `POST` | Zaustavite lijevak                                                    |

Sve Tailscale krajnje tačke zahtijevaju autorizaciju upravljanja (pogledajte `routeUtils.ts :: requireTailscaleAuth`).

Primjer omogućavanja:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Ako tok nije omogućen u administratorskoj konzoli, odgovor uključuje `funnelNotEnabled: true` plus `enableUrl` za otvaranje u pregledniku.

### Opcioni env vars

| Varijabilna     | Svrha                                  |
| --------------- | -------------------------------------- |
| `TAILSCALE_BIN` | Nadjačajte `tailscale` binarnu putanju |

## Sažetak krajnje tačke

| Krajnja tačka                         | Metoda | Tijelo                              | Auth       |
| ------------------------------------- | ------ | ----------------------------------- | ---------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | menadžment |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | menadžment |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | menadžment |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | menadžment |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | menadžment |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | menadžment |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | menadžment |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | menadžment |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | menadžment |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | menadžment |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | menadžment |

Ne postoji centralna `/api/settings/tunnels` krajnja tačka — svaka pozadina je nezavisna.

ngrok `POST` prihvata `authToken` u tijelu samo iz povratne petlje ili privatnog LAN; udaljeni pozivalac dobija `403` i omogućava tunel sa `NGROK_AUTHTOKEN` servera.

## Razmatranja o OAuth povratnom pozivu (callback)

Kada izlažete OmniRoute kroz tunel, kontrolna tabla i OAuth tokovi moraju kreirati URL-ove povratnih poziva (callback URLs) prema **javnom** nazivu hosta, a ne prema `localhost`. U suprotnom, OAuth provajder preusmjerava korisnika nazad na URL kojem njegovi serveri ne mogu pristupiti, i rukovanje (handshake) ne uspijeva.

Izmjene na kontrolnoj tabli i čuvanje postavki ne zahtijevaju fiksiranje naziva hosta tunela u `NEXT_PUBLIC_BASE_URL`. Autentifikovana kontrolna tabla šalje nesigurne zahtjeve istog porijekla (same-origin) sa CSRF tokenom vezanim za sesiju, tako da se efemerni Cloudflare Quick Tunnel hostovi i dalje mogu koristiti za normalno upravljanje korisničkim interfejsom nakon prijave.

Postavite:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

i ponovo pokrenite OmniRoute prije pokretanja OAuth-a. Za efemerne Cloudflare Quick Tunnele URL se mijenja nakon svakog ponovnog pokretanja, stoga za produkcijsku upotrebu OAuth-a preferirajte ngrok sa rezervisanom domenom ili Tailscale Funnel.

## Zdravlje i praćenje

Površine kontrolne ploče u stanju tunela ispod** Postavke → Tunels** :

- Aktivni backend(i) i trenutni `phase` (`stopped`, `starting`, `running`, `needs_auth`, `error`).
- Trenutni javni URL i izvedeni API URL (`<publicUrl>/v1`).
- Lokalni cilj URL tunel prosljeđuje.
- Zadnja poruka o grešci, ako postoji.

Za programsko praćenje anketirajte krajnje tačke `GET` po pozadinskom dijelu. Dozvoljeno je pokretanje više od jednog backenda istovremeno; OmniRoute će pratiti svaki nezavisno.

## Rješavanje problema

### "binarni fajl sa oblakom nije pronađen"

OmniRoute pokušava da se automatski instalira pri prvoj upotrebi. Ako je instalacija blokirana (ograničena mreža, nema GitHub pristupa), preuzmite `cloudflared` ručno sa
<https://github.com/cloudflare/cloudflared/releases> i set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: potreban je authtoken"

`phase: "needs_auth"` znači da nije pronađen authtoken. Postavite `NGROK_AUTHTOKEN` u `.env`, konfigurišite ga preko kontrolne table ili, sa ove mašine ili njene lokalne mreže, prosledite `authToken` u telu omogućavanja POST.

### "tailscale: lijevak nije omogućen"

Kada odgovor za omogućavanje uključuje `funnelNotEnabled: true`, lijevak je onemogućen za vaš tailnet. Otvorite vraćeni `enableUrl` (ili stranicu sa funkcijama konzole administratora) i uključite Funnel.

### "Port 443 je već u upotrebi od strane drugog unosa Tailscale "

Pokrenite `tailscale serve status` da vidite šta koristi port 443. Premjestite taj unos na drugi port ili ga isključite, a zatim ponovo omogućite tok.

### Tunel URL promjene prekidaju OAuth

Koristite ngrok sa rezerviranom domenom ili Tailscale Funnel (oba stabilna po čvoru). Cloudflare brzi tuneli su efemerni po dizajnu i ne preporučuju se za dugotrajne OAuth povratne pozive.

### Odbijena dozvola za Linux/macOS za Tailscale

`tailscaled` treba root. Dajte `sudoPassword` relevantnoj krajnjoj tački POST ili sami pokrenite demon (`sudo systemctl start tailscaled`).

## Vidi također

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — odlazni proxy (1proxy, SOCKS5, HTTP) za
  odlazni saobraćaj.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — potpuna lista env varijabli uključujući
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternative tuneliranju za stabilan
  javni hosting.
- Izvor: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
