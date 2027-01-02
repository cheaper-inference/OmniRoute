# Tunnels Guide (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Patiesības avots:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute var pakļaut savu vietējo serveri (`http://localhost:20128`) publiskajam internetam, izmantojot trīs tuneļa aizmugursistēmas. Tas ir noderīgi:

- OAuth atzvani no mākoņa pakalpojumu sniedzējiem (Antigravity, Gemini, Cursor), kuriem nepieciešama publiski pieejama novirzīšana URL.
- Vietējās instances kopīgošana ar komandas biedriem, neizvietojot VM.
- Mobilā, attālā vai vairāku tīklu testēšana.

Visas trīs aizmugursistēmas tiek pārvaldītas procesa laikā — OmniRoute starts/stops pamatā esošais binārs jeb SDK no informācijas paneļa vai REST API. Nav nepieciešama apgrieztā starpniekservera vai sistēmas iestatīšana.

## Aizmugursistēmu pārskats

| Aizmugursistēma             | Pastāvīgums                                                | Izmaksas                         | Iestatīšana                                                    |
| --------------------------- | ---------------------------------------------------------- | -------------------------------- | -------------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Īslaicīgs (URL mainās katrā restartēšanas reizē)           | Bez maksas                       | Nav nepieciešama — automātiski instalē `cloudflared`           |
| **ngrok**                   | Stabils, ja ir konfigurēts maksas plāns vai fiksēts domēns | Bezmaksas līmenis + maksas plāni | Nepieciešams ngrok konts un authtoken                          |
| **Tailscale Funnel**        | Stabils katram mezglam jūsu tailnet tīklā                  | Personīgai lietošanai bez maksas | Nepieciešama Tailscale instalēšana, pieteikšanās un Funnel ACL |

Implementācijas atrodas `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` un `src/lib/tailscaleTunnel.ts`. Visas trīs atgriež
vienādas struktūras `status` objektu ar laukiem `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` un `lastError`, lai informācijas panelis tos varētu attēlot vienotā veidā.

## 1. Cloudflare tunelis (ātrais tunelis + nosauktais tunelis)

`src/lib/cloudflaredTunnel.ts` palaiž `cloudflared` kā bērnprocesu. Tas atbalsta
divus režīmus, kas tiek izvēlēti atkarībā no tā, vai ir norādīta nosauktā tuneļa konfigurācija:

- **Ātrais tunelis (noklusējums).** Palaiž `cloudflared tunnel --url
http://localhost:<apiPort>` un no standarta izvades iegūst piešķirto `*.trycloudflare.com` URL.
  URL ir īslaicīgi un mainās katrā restartēšanas reizē.
- **Nosauktais tunelis (pēc izvēles).** Ja `CLOUDFLARED_CONFIG` norāda uz lokāli pārvaldītu
  cloudflared `config.yml`, OmniRoute palaiž `cloudflared tunnel --no-autoupdate
--config <path> run`, nodrošinot **stabilu, nosauktu resursdatora nosaukumu**. Konfigurācija
  nodrošina tuneļa UUID, `credentials-file` un `ingress` maršrutēšanu, tāpēc
  `--url` netiek nodots un Zero Trust informācijas paneļa pilnvara nav nepieciešama. `run` nolasa
  akreditācijas datus no konfigurācijā norādītā absolūtā `credentials-file` ceļa — `cert.pem`
  nav nepieciešams (tas tiek izmantots tikai tuneļa dzīves cikla pārvaldībai).

Galvenās darbības īpatnības:

- **Automātiska instalēšana.** Pirmajā lietošanas reizē OmniRoute lejupielādē jaunāko `cloudflared`
  bināro failu no oficiālajiem GitHub laidieniem (pārvaldītā instalācija atrodas zem
  `DATA_DIR/cloudflared/`). Pirms izpildes lejupielādētā artefakta SHA256 tiek pārbaudīta pret
  laidiena manifestu.
- **Procesa uzraudzība.** cloudflared PID un atrisinātais URL tiek saglabāti failā
  `quick-tunnel-state.json`, lai informācijas panelis varētu atjaunot statusu pēc pārlādēšanas.

### Nosauktā tuneļa iestatīšana (stabils resursdatora nosaukums)

1. Izveidojiet lokāli pārvaldītu tuneli, izmantojot cloudflared CLI (vienreizēja darbība):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Izveidojiet `~/.cloudflared/config.yml`, kas maršrutē jūsu resursdatora nosaukumu uz OmniRoute lokālo
   API portu (pēc noklusējuma 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Norādiet OmniRoute konfigurācijas failu un (atkārtoti) palaidiet tuneli:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # neobligāti — pārraksta OmniRoute uzrādīto resursdatora nosaukumu; pretējā gadījumā tas tiek nolasīts no
   # konfigurācijas pirmās ingress kārtulas:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Iespējojiet tuneli tāpat kā ātro tuneli (REST / informācijas panelis / CLI
   tālāk). Nosauktais tunelis neizvada publisku URL, ko varētu izgūt, tāpēc gatavība tiek noteikta
   pēc cloudflared reģistrētā savienojuma ar perifērijas tīklu, un `publicUrl`/`apiUrl` tiek
   uzrādīti no `CLOUDFLARED_HOSTNAME` (vai konfigurācijas pirmā ingress resursdatora nosaukuma).

### Iespējošana/atspējošana, izmantojot REST

Galapunkts izmanto pamattekstu `{action: "enable" | "disable"}`, nevis atsevišķus
`start`/`stop` ceļus. Ir nepieciešama pārvaldības autentifikācija (administratora sesija vai administratora API atslēga).

```bash
# Iespējot
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Statuss
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Atspējot
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Vai informācijas panelī: **Iestatījumi → Tuneļi → Cloudflare**.

### Neobligātie vides mainīgie

| Mainīgais                                            | Mērķis                                                                                                                                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Pārraksta binārā faila ceļu. Ja tas ir iestatīts un derīgs, OmniRoute izmanto to, nevis veic lejupielādi.                                                                                   |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transporta protokols (pēc noklusējuma `http2`; pieejami arī `quic`, `auto`).                                                                                                                |
| `CLOUDFLARED_CONFIG`                                 | Ceļš uz lokāli pārvaldītu cloudflared `config.yml`. Ja tas ir iestatīts, OmniRoute ātrā tuneļa vietā palaiž **nosauktu/pastāvīgu** tuneli (`tunnel --config <path> run`).                   |
| `CLOUDFLARED_HOSTNAME`                               | Pārraksta nosauktā tuneļa publiski uzrādīto resursdatora nosaukumu (piem., `ai.example.com`). Ja nav iestatīts, tas tiek nolasīts no konfigurācijas pirmā `ingress` resursdatora nosaukuma. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` izmanto**`@ngrok/ngrok` SDK** (procesā, bez CLI apakšprocesa). Vietējais modulis tiek slinki importēts pirmajā palaišanas reizē, tāpēc platformas bez iepriekš iebūvētiem binārajiem failiem neizjauc lietotni sāknēšanas laikā.

### Priekšnoteikumi

1. Reģistrējieties vietnē <https://ngrok.com>.
2. Kopējiet savu autentifikācijas kodu no ngrok informācijas paneļa.
3. Nodrošiniet to, izmantojot:
   - `.env`: `NGROK_AUTHTOKEN=<token>` vai
   - Informācijas panelis:** Iestatījumi → Tuneļi → ngrok** , vai
   - REST body (vienreizējs): `{"action":"enable","authToken":"<token>"}`, tiek pieņemts tikai no šīs iekārtas vai tās lokālā tīkla (atgriezeniskā cilpa vai privātais LAN, nekad ar reverso starpniekserveri). Attālais informācijas panelis iespējo tuneli ar servera `NGROK_AUTHTOKEN`.

Ja neviens no tiem nav konfigurēts, statuss atgriež `phase: "needs_auth"`.

### Iespējot / atspējot, izmantojot REST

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

Atbilde ietver piešķirto `publicUrl` (piemēram, `https://abcd-1234.ngrok-free.app`). Pielāgotie domēni, reģioni un politikas kārtulas ir jākonfigurē ngrok informācijas panelī. — OmniRoute pati pārsūta tikai vietējo mērķa URL uz SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` organizē sistēmu `tailscale` CLI, lai atklātu vietējo API portu, izmantojot** Piltuve** (Tailscale publiskā interneta izeja apkalpošanai). Tā atbalsta pilnu dzīves ciklu: instalēšana, pieteikšanās, dēmona palaišana, iespējošana, atspējošana.

Īstenošana izsauc `tailscale funnel --bg <port>` (fona režīmu). Publiskajam URL ir `https://<machine>.<tailnet>.ts.net/` forma.

### Priekšnoteikumi

1. Instalējiet Tailscale (vai ļaujiet OmniRoute to darīt — skatiet `install` galapunktu tālāk).
2. Pierakstieties (`tailscale login` vai caur OmniRoute `login` galapunktu).
3. Iespējojiet piltuvi savam gala tīklam Tailscale administratora konsolē:
   <https://login.tailscale.com/admin/settings/features>.

Uz Linux un macOS dēmonam (`tailscaled`) ir nepieciešams `sudo`, lai kontrolētu. POST galapunkti pieņem izvēles `sudoPassword` lauku, kas tiek pārsūtīts uz OmniRoute MITM paroles kešatmiņu (`getCachedPassword` / `setCachedPassword`) zvana laikā. Windows izmanto noklusējuma pakalpojuma instalēšanu vietnē `C:\Program Files\Tailscale\tailscale.exe`.

### Kas Iespējot un Apturēt izmaiņas

OmniRoute pārvalda vienu ierakstu Tailscale: `/` portā 443, norādot uz savu API portu.

**Iespējot** atver šo ierakstu. Ja portu 443 jau izmanto cits Tailscale ieraksts vai ja pašreizējos ierakstus nevar nolasīt, tas atbild uz `409` ar iemeslu un neko nemaina.

**Stop** aizver šo ierakstu, pēc tam vēlreiz nolasa ierakstus, lai to apstiprinātu. Ja to nevar apstiprināt, tas atbild `500`, tunelis paliek atzīmēts kā iespējots, un jūs varat pārbaudīt stāvokli ar `tailscale funnel status`. Atbildei ir vēl divi lauki:

| Lauks    | Vērtība          | Nozīme                                                                           |
| -------- | ---------------- | -------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Piltuve ir aizvērta                                                              |
| `funnel` | `closed_port`    | Piltuve ir aizvērta, un piltuve tagad ir izslēgta visam 443. portam              |
| `funnel` | `open_elsewhere` | OmniRoute ieeja ir aizvērta, bet cita tur 443. portu atvērtu                     |
| `daemon` | `stopped`        | OmniRoute bija sācis `tailscaled`, un tas beidzās                                |
| `daemon` | `not_ours`       | OmniRoute nesāka `tailscaled`, tāpēc tas turpina darboties                       |
| `daemon` | `needs_password` | OmniRoute sāka `tailscaled`, bet ir nepieciešams `sudoPassword`, lai to apturētu |
| `daemon` | `unverified`     | Nav skaidrs, vai OmniRoute sāka `tailscaled` vai ka tas beidzās                  |
| `daemon` | `kept_in_use`    | OmniRoute sākās `tailscaled`, bet caur to tiek pasniegts kaut kas cits           |

Vietnē Windows Tailscale ir visas iekārtas pakalpojums, un OmniRoute to nekad neaptur.

### REST galapunkti

Tailscale virsma ir bagātāka nekā citām aizmugurprogrammām, jo instalēšana, pieteikšanās, dēmons un tunelis ir atsevišķi jautājumi.

| Galapunkts                            | Metode | Mērķis                                                                   |
| ------------------------------------- | ------ | ------------------------------------------------------------------------ |
| `/api/tunnels/tailscale`              | `GET`  | Apkopotais tuneļa statuss (`phase`, `tunnelUrl`, `apiUrl` utt.)          |
| `/api/tunnels/tailscale/check`        | `GET`  | Zemākā līmeņa pārbaude: instalēta? pieteicies? dēmons darbojas?          |
| `/api/tunnels/tailscale/install`      | `POST` | Instalējiet Tailscale (SSE straumēti progresa notikumi) — Linux/macOS    |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Sāciet `tailscaled` uz Linux/macOS                                       |
| `/api/tunnels/tailscale/login`        | `POST` | Sākt pieteikšanās plūsmu; atgriež `authUrl`, lai atvērtu pārlūkprogrammā |
| `/api/tunnels/tailscale/enable`       | `POST` | Sāciet piltuvi API portam                                                |
| `/api/tunnels/tailscale/disable`      | `POST` | Apturiet piltuvi                                                         |

Visiem Tailscale galapunktiem ir nepieciešama pārvaldības autentifikācija (skatiet `routeUtils.ts :: requireTailscaleAuth`).

Iespējošanas piemērs:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Ja piltuve nav iespējota administratora konsolē, atbilde ietver `funnelNotEnabled: true` un `enableUrl`, lai atvērtu pārlūkprogrammā.

### Izvēles env vars

| Mainīgs         | Mērķis                          |
| --------------- | ------------------------------- |
| `TAILSCALE_BIN` | Ignorēt `tailscale` bināro ceļu |

## Rezultātu kopsavilkums

| Gala punkts                           | Metode | Ķermenis                            | Auth   |
| ------------------------------------- | ------ | ----------------------------------- | ------ |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | vadība |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | vadība |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | vadība |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | vadība |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | vadība |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | vadība |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | vadība |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | vadība |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | vadība |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | vadība |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | vadība |

Nav centrālā `/api/settings/tunnels` beigu punkta — katra aizmugursistēma ir neatkarīga.

ngrok `POST` pieņem `authToken` pamattekstā tikai no loopback vai privātā LAN; attālais zvanītājs saņem `403` un iespējo tuneli ar servera `NGROK_AUTHTOKEN`.

## OAuth atzvanīšanas apsvērumi

Kad OmniRoute tiek padarīts pieejams, izmantojot tuneli, informācijas panelim un OAuth plūsmām
atzvanīšanas vietrāži URL ir jāveido, izmantojot **publisko** resursdatora nosaukumu, nevis `localhost`. Pretējā gadījumā
OAuth nodrošinātājs novirza lietotāju atpakaļ uz vietrādi URL, kuru tā serveri nevar sasniegt,
un rokasspiediens neizdodas.

Informācijas paneļa labojumiem un iestatījumu saglabāšanai nav nepieciešams piesaistīt tuneļa resursdatora nosaukumu
mainīgajā `NEXT_PUBLIC_BASE_URL`. Autentificētais informācijas panelis sūta vienas izcelsmes nedrošos
pieprasījumus ar sesijai piesaistītu CSRF marķieri, tādēļ īslaicīgos Cloudflare Quick Tunnel
resursdatorus joprojām var izmantot parastai lietotāja saskarnes pārvaldībai pēc pieteikšanās.

Iestatiet:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

un pirms OAuth sākšanas restartējiet OmniRoute. Īslaicīgajiem Cloudflare Quick
Tunnels vietrādis URL mainās pēc katras restartēšanas, tādēļ OAuth izmantošanai produkcijas vidē dodiet priekšroku ngrok ar rezervētu
domēnu vai Tailscale Funnel.

## Darbspēja un pārraudzība

Informācijas panelī tuneļa stāvoklis ir redzams sadaļā **Iestatījumi → Tuneļi**:

- Aktīvā(-ās) aizmugursistēma(-as) un pašreizējais `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Pašreizējais publiskais vietrādis URL un no tā atvasinātais API vietrādis URL (`<publicUrl>/v1`).
- Lokālais mērķa vietrādis URL, uz kuru tunelis pārsūta savienojumu.
- Pēdējais kļūdas ziņojums, ja tāds ir.

Programmiskai pārraudzībai periodiski aptaujājiet katras aizmugursistēmas `GET` galapunktus. Vairāku
aizmugursistēmu vienlaicīga darbināšana ir atļauta; OmniRoute katru no tām izsekos
neatkarīgi.

## Problēmu novēršana

### "cloudflared binārs nav atrasts"

OmniRoute mēģina automātiski instalēt pirmajā lietošanas reizē. Ja instalēšana ir bloķēta (ierobežots tīkls, bez GitHub piekļuves), lejupielādējiet `cloudflared` manuāli no
<https://github.com/cloudflare/cloudflared/releases> un iestatīt
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: nepieciešama autentifikācija"

`phase: "needs_auth"` nozīmē, ka autentifikācija netika atrasta. Iestatiet `NGROK_AUTHTOKEN` `.env`, konfigurējiet to, izmantojot informācijas paneli, vai no šīs iekārtas vai tās lokālā tīkla ievadiet `authToken` iespējot POST pamattekstā.

### "astes mērogs: piltuve nav iespējota"

Ja iespējošanas atbildē ir iekļauts `funnelNotEnabled: true`, piltuve jūsu gala tīklam ir atspējota. Atveriet atgriezto `enableUrl` (vai administratora konsoles līdzekļu lapu) un ieslēdziet piltuvi.

### "Portu 443 jau izmanto cits Tailscale ieraksts"

Palaidiet `tailscale serve status`, lai redzētu, kas izmanto 443. portu. Pārvietojiet šo ierakstu uz citu portu vai izslēdziet to, pēc tam vēlreiz iespējojiet piltuvi.

### Tuneļa URL izmaiņas pārtraukums OAuth

Izmantojiet ngrok ar rezervētu domēnu vai Tailscale Funnel (abi stabili katrā mezglā). Cloudflare ātrie tuneļi pēc konstrukcijas ir īslaicīgi un nav ieteicami ilgstošiem OAuth atzvaniem.

### Linux/macOS Tailscale atļauja liegta

`tailscaled` vajag sakni. Nodrošiniet `sudoPassword` attiecīgajam POST galapunktam vai palaidiet dēmonu pats (`sudo systemctl start tailscaled`).

## Skatiet arī

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — izejošais starpniekserveris (1proxy, SOCKS5, HTTP)
  izejošajai datplūsmai.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — pilns vides mainīgo saraksts, tostarp
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — tunelēšanas alternatīvas stabilai
  publiskai mitināšanai.
- Avots: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
