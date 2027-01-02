# Tunnels Guide (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Quelle der Wahrheit:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute kann seinen lokalen Server (`http://localhost:20128`) über drei Tunnel-Backends dem öffentlichen Internet zugänglich machen. Dies ist nützlich für:

- OAuth -Rückrufe von Cloud-Anbietern (Antigravity, Gemini, Cursor), die eine öffentlich erreichbare Weiterleitung URL benötigen.
- Teilen Sie Ihre lokale Instanz mit Teamkollegen, ohne ein VM bereitzustellen.
- Mobile, Remote- oder netzwerkübergreifende Tests.

Alle drei Backends werden prozessintern verwaltet — OmniRoute starts/stops die zugrunde liegende Binärdatei oder SDK über das Dashboard oder REST API. Es ist keine Reverse-Proxy- oder Systemd-Einrichtung erforderlich.

## Backends im Überblick

| Backend                     | Beständigkeit                                                                    | Kosten                              | Einrichtung                                               |
| --------------------------- | -------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Temporär (URL ändert sich bei jedem Neustart)                                    | Kostenlos                           | Keine — installiert `cloudflared` automatisch             |
| **ngrok**                   | Stabil, wenn ein kostenpflichtiger Tarif oder eine feste Domain konfiguriert ist | Kostenloser Tarif + kostenpflichtig | Erfordert ngrok-Konto + authtoken                         |
| **Tailscale Funnel**        | Stabil pro Knoten innerhalb Ihres Tailnets                                       | Für private Nutzung kostenlos       | Erfordert Tailscale-Installation + Anmeldung + Funnel-ACL |

Die Implementierungen befinden sich in `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` und `src/lib/tailscaleTunnel.ts`. Alle drei geben ein
einheitlich aufgebautes `status`-Objekt mit den Feldern `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` und `lastError` zurück, sodass das Dashboard sie einheitlich
darstellen kann.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` führt `cloudflared` als untergeordneten Prozess aus.
Es unterstützt zwei Modi, die danach ausgewählt werden, ob eine Named-Tunnel-Konfiguration
bereitgestellt wird:

- **Quick Tunnel (Standard).** Führt `cloudflared tunnel --url
http://localhost:<apiPort>` aus und liest die zugewiesene `*.trycloudflare.com`-URL
  aus stdout aus. URLs sind temporär und ändern sich bei jedem Neustart.
- **Named Tunnel (optional).** Wenn `CLOUDFLARED_CONFIG` auf eine lokal verwaltete
  cloudflared-`config.yml` verweist, führt OmniRoute `cloudflared tunnel --no-autoupdate
--config <path> run` aus, wodurch Sie einen **stabilen, benannten Hostnamen**
  erhalten. Die Konfiguration stellt die Tunnel-UUID, `credentials-file` und das
  `ingress`-Routing bereit, sodass kein `--url` übergeben wird und kein Token des
  Zero-Trust-Dashboards erforderlich ist. `run` liest die Anmeldedaten aus dem
  absoluten `credentials-file`-Pfad der Konfiguration — `cert.pem` wird nicht
  benötigt (es wird nur für die Verwaltung des Tunnel-Lebenszyklus verwendet).

Wichtige Verhaltensweisen:

- **Automatische Installation.** Bei der ersten Verwendung lädt OmniRoute die neueste
  `cloudflared`-Binärdatei aus den offiziellen GitHub-Releases herunter (die verwaltete
  Installation befindet sich unter `DATA_DIR/cloudflared/`). Der SHA256-Wert des
  heruntergeladenen Artefakts wird vor der Ausführung anhand des Release-Manifests
  überprüft.
- **Prozessüberwachung.** Die cloudflared-PID und die aufgelöste URL werden in
  `quick-tunnel-state.json` gespeichert, sodass das Dashboard den Status nach dem
  Neuladen wiederherstellen kann.

### Einrichtung eines Named Tunnels (stabiler Hostname)

1. Erstellen Sie einmalig mit der cloudflared-CLI einen lokal verwalteten Tunnel:

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Erstellen Sie eine `~/.cloudflared/config.yml`, die Ihren Hostnamen an den lokalen
   API-Port von OmniRoute weiterleitet (standardmäßig 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Verweisen Sie OmniRoute auf die Konfiguration und starten Sie den Tunnel (neu):

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # optional — überschreibt den von OmniRoute gemeldeten Hostnamen; andernfalls wird er aus der
   # ersten ingress-Regel der Konfiguration gelesen:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Aktivieren Sie den Tunnel auf dieselbe Weise wie einen Quick Tunnel (REST /
   Dashboard / CLI unten). Ein Named Tunnel gibt keine öffentliche URL zum Auslesen
   aus, daher wird die Bereitschaft anhand der registrierten Edge-Verbindung von
   cloudflared erkannt, und `publicUrl`/`apiUrl` werden aus `CLOUDFLARED_HOSTNAME`
   (oder dem ersten ingress-Hostnamen der Konfiguration) übernommen.

### Aktivieren / Deaktivieren über REST

Der Endpunkt verwendet einen Body im Format `{action: "enable" | "disable"}` und
keine separaten `start`/`stop`-Pfade. Eine Verwaltungsautorisierung (Admin-Sitzung
oder Admin-API-Schlüssel) ist erforderlich.

```bash
# Aktivieren
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Deaktivieren
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Oder über das Dashboard: **Einstellungen → Tunnel → Cloudflare**.

### Optionale Umgebungsvariablen

| Variable                                             | Zweck                                                                                                                                                                                         |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Überschreibt den Pfad zur Binärdatei. Wenn der Pfad gesetzt und gültig ist, verwendet OmniRoute diese Binärdatei, anstatt sie herunterzuladen.                                                |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Transportprotokoll (Standard: `http2`; außerdem `quic`, `auto`).                                                                                                                              |
| `CLOUDFLARED_CONFIG`                                 | Pfad zu einer lokal verwalteten cloudflared-`config.yml`. Wenn gesetzt, führt OmniRoute einen **benannten/persistenten** Tunnel (`tunnel --config <path> run`) statt eines Quick Tunnels aus. |
| `CLOUDFLARED_HOSTNAME`                               | Überschreibt den gemeldeten öffentlichen Hostnamen des benannten Tunnels (z. B. `ai.example.com`). Wenn nicht gesetzt, wird er aus dem ersten `ingress`-Hostnamen der Konfiguration gelesen.  |

## 2. ngrok

`src/lib/ngrokTunnel.ts` verwendet die**`@ngrok/ngrok` SDK** (in Bearbeitung, kein CLI Unterprozess). Das native Modul wird beim ersten Start verzögert importiert, sodass Plattformen ohne vorgefertigte Binärdateien die App beim Booten nicht beschädigen.

### Voraussetzungen

1. Melden Sie sich bei <https://ngrok.com> an.
2. Kopieren Sie Ihr Authtoken aus dem ngrok Dashboard.
3. Geben Sie es entweder über:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, oder
   - Armaturenbrett:** Einstellungen → Tunnel → ngrok** , oder
   - REST Körper (einmalig): `{"action":"enable","authToken":"<token>"}`, wird nur von diesem Computer oder seinem lokalen Netzwerk akzeptiert (Loopback oder privater LAN, niemals über einen Reverse-Proxy). Ein Remote-Dashboard ermöglicht den Tunnel mit dem `NGROK_AUTHTOKEN` des Servers.

Wenn keines von beiden konfiguriert ist, gibt der Status `phase: "needs_auth"` zurück.

### Aktivieren/Deaktivieren über REST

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

Die Antwort enthält den zugewiesenen `publicUrl` (z. B. `https://abcd-1234.ngrok-free.app`). Benutzerdefinierte Domänen, Regionen und Richtlinienregeln müssen im ngrok Dashboard konfiguriert werden. — OmniRoute selbst leitet nur das lokale Ziel URL an SDK weiter.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orchestriert das System `tailscale` CLI um den lokalen API Port über verfügbar zu machen** Trichter** (Tailscale öffentlicher Internet-Ausgang für Serve). Es unterstützt den gesamten Lebenszyklus: Installation, Anmeldung, Daemon-Start, Aktivierung, Deaktivierung.

Die Implementierung ruft `tailscale funnel --bg <port>` (Hintergrundmodus) auf. Das öffentliche URL hat die Form `https://<machine>.<tailnet>.ts.net/`.

### Voraussetzungen

1. Installieren Sie Tailscale (oder lassen Sie es OmniRoute erledigen — siehe `install` Endpunkt unten).
2. Melden Sie sich an (`tailscale login` oder über den `login`-Endpunkt von OmniRoute).
3. Aktivieren Sie Funnel für Ihr Tailnet in der Tailscale Administratorkonsole:
   <https://login.tailscale.com/admin/settings/features>.

Auf Linux und macOS benötigt der Daemon (`tailscaled`) `sudo` zur Steuerung. Die POST-Endpunkte akzeptieren ein optionales `sudoPassword` Feld, das für die Dauer des Anrufs an den MITM Passwort-Cache (`getCachedPassword` / `setCachedPassword`) von OmniRoute weitergeleitet wird. Windows verwendet die Standarddienstinstallation unter `C:\Program Files\Tailscale\tailscale.exe`.

### Was Veränderungen ermöglichen und stoppen

OmniRoute verwaltet einen Eintrag in Tailscale: `/` auf Port 443, der auf seinen eigenen API Port verweist.

**Aktivieren** öffnet diesen Eintrag. Wenn Port 443 bereits von einem anderen Tailscale Eintrag verwendet wird oder die aktuellen Einträge nicht gelesen werden können, antwortet er `409` mit dem Grund und ändert nichts.

**Stoppen** schließt diesen Eintrag und liest die Einträge dann erneut, um ihn zu bestätigen. Wenn dies nicht bestätigt werden kann, antwortet es `500`, der Tunnel bleibt als aktiviert markiert und Sie können den Status mit `tailscale funnel status` überprüfen. Die Antwort hat zwei weitere Felder:

| Feld     | Wert             | Bedeutung                                                                                   |
| -------- | ---------------- | ------------------------------------------------------------------------------------------- |
| `funnel` | `closed`         | Der Trichter ist geschlossen                                                                |
| `funnel` | `closed_port`    | Der Funnel ist geschlossen und der Funnel ist jetzt für den gesamten Port 443 ausgeschaltet |
| `funnel` | `open_elsewhere` | Der Eintrag von OmniRoute ist geschlossen, aber ein anderer hält Port 443 offen             |
| `daemon` | `stopped`        | OmniRoute hatte `tailscaled` gestartet und es endete                                        |
| `daemon` | `not_ours`       | OmniRoute hat `tailscaled` nicht gestartet, daher läuft es weiter                           |
| `daemon` | `needs_password` | OmniRoute hat `tailscaled` gestartet, benötigt aber `sudoPassword` um es zu stoppen         |
| `daemon` | `unverified`     | Es ist nicht sicher, ob OmniRoute `tailscaled` gestartet oder beendet hat                   |
| `daemon` | `kept_in_use`    | OmniRoute hat `tailscaled` gestartet, aber darüber wird noch etwas anderes bedient          |

Auf Windows ist Tailscale ein Dienst der gesamten Maschine und OmniRoute stoppt ihn nie.

### REST Endpunkte

Tailscale verfügt über eine umfangreichere Oberfläche als die anderen Backends, da Installation, Anmeldung, Daemon und Tunnel separate Bereiche sind.

| Endpunkt                              | Verfahren | Zweck                                                                            |
| ------------------------------------- | --------- | -------------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`     | Aggregierter Tunnelstatus (`phase`, `tunnelUrl`, `apiUrl` usw.)                  |
| `/api/tunnels/tailscale/check`        | `GET`     | Untergeordnete Prüfung: installiert? eingeloggt? Daemon läuft?                   |
| `/api/tunnels/tailscale/install`      | `POST`    | Installieren Sie Tailscale (SSE-gestreamte Fortschrittsereignisse) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST`    | Starten Sie `tailscaled` auf Linux/macOS                                         |
| `/api/tunnels/tailscale/login`        | `POST`    | Anmeldevorgang starten; gibt `authUrl` zurück, um es in einem Browser zu öffnen  |
| `/api/tunnels/tailscale/enable`       | `POST`    | Starten Sie den Trichter für den API Port                                        |
| `/api/tunnels/tailscale/disable`      | `POST`    | Stoppen Sie den Trichter                                                         |

Alle Tailscale Endpunkte erfordern eine Verwaltungsauthentifizierung (siehe `routeUtils.ts :: requireTailscaleAuth`).

Beispielfreigabe:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Wenn Funnel in der Admin-Konsole nicht aktiviert ist, enthält die Antwort `funnelNotEnabled: true` und ein `enableUrl` zum Öffnen in einem Browser.

### Optionale Umgebungsvariablen

| Variable        | Zweck                                       |
| --------------- | ------------------------------------------- |
| `TAILSCALE_BIN` | Überschreiben Sie den `tailscale` Binärpfad |

## Endpunktzusammenfassung

| Endpunkt                              | Verfahren | Körper                              | Auth       |
| ------------------------------------- | --------- | ----------------------------------- | ---------- |
| `/api/tunnels/cloudflared`            | `GET`     | —                                   | Management |
| `/api/tunnels/cloudflared`            | `POST`    | `{action: "enable" \| "disable"}`   | Management |
| `/api/tunnels/ngrok`                  | `GET`     | —                                   | Management |
| `/api/tunnels/ngrok`                  | `POST`    | `{action, authToken?}`              | Management |
| `/api/tunnels/tailscale`              | `GET`     | —                                   | Management |
| `/api/tunnels/tailscale/check`        | `GET`     | —                                   | Management |
| `/api/tunnels/tailscale/install`      | `POST`    | `{sudoPassword?}` (SSE)             | Management |
| `/api/tunnels/tailscale/start-daemon` | `POST`    | `{sudoPassword?}`                   | Management |
| `/api/tunnels/tailscale/login`        | `POST`    | `{hostname?}`                       | Management |
| `/api/tunnels/tailscale/enable`       | `POST`    | `{sudoPassword?, hostname?, port?}` | Management |
| `/api/tunnels/tailscale/disable`      | `POST`    | `{sudoPassword?}`                   | Management |

Es gibt keinen zentralen `/api/settings/tunnels` Endpunkt — ist jedes Backend unabhängig.

Der ngrok `POST` akzeptiert einen `authToken` im Körper nur vom Loopback oder dem privaten LAN; Ein Remote-Anrufer erhält `403` und aktiviert den Tunnel mit dem `NGROK_AUTHTOKEN` des Servers.

## Hinweise zum OAuth-Callback

Wenn Sie OmniRoute über einen Tunnel verfügbar machen, müssen das Dashboard und
die OAuth-Abläufe Callback-URLs unter Verwendung des **öffentlichen**
Hostnamens und nicht von `localhost` erstellen. Andernfalls leitet der
OAuth-Anbieter den Benutzer an eine URL zurück, die von seinen Servern nicht
erreichbar ist, und der Handshake schlägt fehl.

Für Änderungen im Dashboard und das Speichern von Einstellungen muss der
Tunnel-Hostname nicht in `NEXT_PUBLIC_BASE_URL` festgelegt werden. Das
authentifizierte Dashboard sendet unsichere Same-Origin-Anfragen mit einem an
die Sitzung gebundenen CSRF-Token. Daher können kurzlebige Hosts von Cloudflare
Quick Tunnel nach der Anmeldung weiterhin für die normale Verwaltung über die
Benutzeroberfläche verwendet werden.

Legen Sie Folgendes fest:

```bash
NEXT_PUBLIC_BASE_URL=https://<Ihr-Tunnel-Host>
```

und starten Sie OmniRoute neu, bevor Sie OAuth initiieren. Bei kurzlebigen
Cloudflare Quick Tunnels ändert sich die URL nach jedem Neustart. Bevorzugen Sie
daher für den produktiven OAuth-Einsatz ngrok mit einer reservierten Domain oder
Tailscale Funnel.

## Systemzustand und Überwachung

Das Dashboard zeigt den Tunnelstatus unter **Einstellungen → Tunnel** an:

- Aktive Backends und die aktuelle `phase` (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- Die aktuelle öffentliche URL und die daraus abgeleitete API-URL
  (`<publicUrl>/v1`).
- Die lokale Ziel-URL, an die der Tunnel weiterleitet.
- Die letzte Fehlermeldung, sofern vorhanden.

Fragen Sie zur programmatischen Überwachung regelmäßig die backend-spezifischen
`GET`-Endpunkte ab. Der gleichzeitige Betrieb mehrerer Backends ist zulässig;
OmniRoute verfolgt jedes davon unabhängig.

## Fehlerbehebung

### „Cloudflared-Binärdatei nicht gefunden“

OmniRoute versucht bei der ersten Verwendung eine automatische Installation. Wenn die Installation blockiert ist (eingeschränktes Netzwerk, kein GitHub Zugriff), laden Sie `cloudflared` manuell herunter von
<https://github.com/cloudflare/cloudflared/releases> und set
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### „ngrok: Authentifizierungstoken erforderlich“

`phase: "needs_auth"` bedeutet, dass kein Authentifizierungstoken gefunden wurde. Legen Sie `NGROK_AUTHTOKEN` in `.env` fest, konfigurieren Sie es über das Dashboard oder übergeben Sie `authToken` von diesem Computer oder seinem lokalen Netzwerk aus im POST Enable-Body.

### „Tailscale: Trichter nicht aktiviert“

Wenn die Aktivierungsantwort `funnelNotEnabled: true` enthält, ist Funnel für Ihr Tailnet deaktiviert. Öffnen Sie das zurückgegebene `enableUrl` (oder die Funktionsseite der Admin-Konsole) und schalten Sie Funnel ein.

### „Port 443 wird bereits von einem anderen Tailscale Eintrag verwendet“

Führen Sie `tailscale serve status` aus, um zu sehen, was Port 443 verwendet. Verschieben Sie diesen Eintrag auf einen anderen Port oder schalten Sie ihn aus und aktivieren Sie dann den Trichter erneut.

### Tunnel- URL-Änderungen unterbrechen OAuth

Verwenden Sie ngrok mit einer reservierten Domäne oder Tailscale Funnel (beide stabil pro Knoten). Cloudflare Schnelltunnel sind von Natur aus kurzlebig und werden nicht für langlebige OAuth Rückrufe empfohlen.

### Berechtigung für Linux/macOS für Tailscale verweigert

`tailscaled` braucht root. Stellen Sie `sudoPassword` für den entsprechenden POST Endpunkt bereit oder führen Sie den Daemon selbst aus (`sudo systemctl start tailscaled`).

## Siehe auch

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — ausgehender Proxy (1proxy, SOCKS5, HTTP) für
  ausgehenden Datenverkehr.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — vollständige Liste der Umgebungsvariablen einschließlich
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — Alternativen zu Tunneling für stabiles
  öffentliches Hosting.
- Quellcode: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
