# CLI Machine-ID Token (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Überblick

OmniRoute-CLI-Befehle authentifizieren sich gegenüber der lokalen Verwaltungs-API mit einem
`HMAC-SHA256(machine-id, salt)`-Token, das über den Anfrage-Header
`x-omniroute-cli-token` gesendet wird.

Dadurch können CLI-Unterbefehle (`omniroute status`, `omniroute providers` usw.)
Verwaltungsendpunkte aufrufen, ohne dass der Benutzer bei jedem Aufruf ein JWT
oder Passwort angeben muss.

## Wie es funktioniert

1. `getMachineTokenSync()` liest die Hardware-Maschine ID über `node-machine-id` (fällt bei einem Fehler auf eine leere Zeichenfolge zurück und deaktiviert CLI Authentifizierung).
2. Es berechnet `HMAC-SHA256(machine_id, salt)` und gibt den vollständigen 64-Zeichen-Hex-Digest — zurück, ein deterministisches, nicht umkehrbares Token, das an diese Maschine gebunden ist.
3. Der CLI sendet das Token als `x-omniroute-cli-token` nur an den Server dieser Maschine: einen Loopback- URL (`localhost`, `127.0.0.0/8` oder Loopback- IPv6) auf einem Port dieses Servers. Dies sind die Ports in `PORT` (20128, wenn es nicht festgelegt ist), `DASHBOARD_PORT` und `API_PORT` sowie diejenigen, die der laufende Server in `<DATA_DIR>/server/.ports/` geschrieben hat. Ein anderes Programm kann auf jedem anderen Port antworten, also verwenden Sie dort eine API Taste oder einen Kontext. Ein Token, das Sie in `OMNIROUTE_CLI_TOKEN` festlegen, geht an jeden Loopback URL. Anfragen mit dem Token verwenden `redirect: error`, sodass eine lokale Umleitung es nicht an einen anderen Ursprung weiterleiten kann. Remote-Kontexte verwenden stattdessen bereichsbezogene Zugriffstoken. Wenn die Ableitung nicht verfügbar ist, lässt CLI den Header weg und `omniroute doctor` meldet den Fehler, anstatt ein leeres Token als gültig zu behandeln.
4. Der Server (`src/server/authz/policies/management.ts`) berechnet das erwartete Token mit demselben Salt neu und vergleicht es über `timingSafeEqual`, um eine zeitbasierte Extraktion zu verhindern.

## Sicherheitseigenschaften

| Eigentum                           | Detail                                                                                                                                                                                                                                        |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nur Loopback**                   | Wird nur akzeptiert, wenn der vertrauenswürdige Peer-Lokalitätsstempel des Servers (abgeleitet von der echten TCP-Peer-Adresse) „Loopback“ lautet. Dem vom Client gesteuerten `Host` Header wird hinsichtlich der Lokalität niemals vertraut. |
| **Zeitkonstanter Vergleich**       | `crypto.timingSafeEqual` verhindert Timing-Angriffe.                                                                                                                                                                                          |
| **Nicht umkehrbar**                | HMAC Ausgabe kann die Maschinen-ID nicht wiederherstellen.                                                                                                                                                                                    |
| **Auf `always` -protected-Routen** | Akzeptiert, wie bei den anderen Verwaltungsrouten: Das Token wird vor `isAlwaysProtectedPath()` überprüft, wodurch diese Routen nur gesperrt bleiben, wenn die Anmeldung deaktiviert ist.                                                     |
| **Nicht exportierbar**             | Das Token wird niemals auf die Festplatte geschrieben oder protokolliert.                                                                                                                                                                     |

## Standard-Salt (zufällig pro Installation)

Wenn `OMNIROUTE_CLI_SALT` nicht gesetzt ist, wird einmalig eine zufällige, 64 Zeichen lange Hexadezimalzeichenfolge als Salt generiert und unter `<DATA_DIR>/cli-token-salt.json` (Modus `0600`) dauerhaft gespeichert — nicht das eingecheckte Literal `omniroute-cli-auth-v1`. Sowohl `getActiveSalt()` in `src/lib/machineToken.ts` als auch dessen Entsprechung in `bin/cli/utils/cliToken.mjs` lesen dieselbe Datei, sodass der Server und jeder CLI-Aufruf in dieser Installation denselben Wert verwenden. Das eingecheckte Literal dient nur als letztmöglicher Rückfallwert, wenn noch kein dauerhaft gespeicherter oder über die Umgebung bereitgestellter Salt ermittelt werden kann (beispielsweise bei einer neuen reinen CLI-Installation, bevor der Server erstmals ausgeführt wurde). Dadurch wird eine Schwachstelle des bisherigen festen Standardliterals behoben: `/etc/machine-id` ist üblicherweise für alle Benutzer lesbar, sodass andernfalls jeder lokale Benutzer für jede Installation, in der `OMNIROUTE_CLI_SALT` nie gesetzt wurde, dasselbe Token ableiten könnte.

Wenn der Salt weder gelesen noch erstellt werden kann, geben sowohl der Server als auch die CLI einmal pro Prozess eine Warnung aus, bevor sie diesen Kompatibilitäts-Rückfallwert verwenden. Die Warnung enthält weder den Salt noch das Token, einen Dateisystempfad oder den unbearbeiteten Fehler. Stellen Sie den Zugriff auf `DATA_DIR` wieder her oder setzen Sie `OMNIROUTE_CLI_SALT` und starten Sie anschließend den betroffenen Prozess neu. Die Warnung macht den Fehler sichtbar; sie macht den öffentlichen Rückfall-Salt weder geheim noch deaktiviert sie die CLI-Authentifizierung. Bereits vorhandene gültige gespeicherte Salts und explizite Umgebungsüberschreibungen behalten ihre bisherigen Tokenwerte bei.

## Salt-Rotation

Setze `OMNIROUTE_CLI_SALT`, um das abgeleitete Token ohne Codeänderungen zu rotieren — diese Variable hat stets Vorrang vor dem persistenten installationsspezifischen Salt. Nach der Rotation verwenden alle CLI-Prozesse auf diesem Rechner automatisch das neue Token. Dies ist nach einem Leak der Prozessliste nützlich, durch den der zuvor abgeleitete Wert offengelegt worden sein könnte.

```bash
# Persistente Rotation (zum Shell-Profil hinzufügen)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Überprüfen, ob das neue Token verwendet wird
omniroute status
```

## Legacy-Format (SHA-256, 32 Zeichen) — wird weiterhin akzeptiert

Vor dem oben beschriebenen HMAC-Format leitete die CLI ihr Token als
`SHA-256(machineId + salt).hex[0..32]` (ein Präfix mit 32 Zeichen) in
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` in `src/lib/machineToken.ts`) ab.

Aus Gründen der Abwärtskompatibilität akzeptiert der Server **beide** Formate: Der Verifizierer erstellt
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` und vergleicht den
eingehenden Header mittels `timingSafeEqual` mit jedem Token
(`src/server/authz/policies/management.ts` und `src/lib/middleware/cliTokenAuth.ts`).
Ein Token ist somit gültig, wenn es **entweder** mit dem 64 Zeichen langen HMAC-Digest oder dem 32 Zeichen langen
Legacy-SHA-256-Präfix übereinstimmt.

**Deaktivierung:** Setze `OMNIROUTE_DISABLE_CLI_TOKEN=true` (als Umgebungsvariable oder in `.env`), um den CLI-Token-Mechanismus vollständig zu deaktivieren. Jeder Zugriff erfordert dann einen expliziten API-Schlüssel. Auf Mehrbenutzersystemen wird dies empfohlen, da `machine-id` gerätebezogen (nicht benutzerbezogen) ist und ein anderer Benutzer auf demselben Host dasselbe Token berechnen könnte.

## Dateien

| Datei                                     | Zweck                                        |
| ----------------------------------------- | -------------------------------------------- |
| `src/lib/machineToken.ts`                 | Token-Ableitung (`getMachineTokenSync`)      |
| `bin/cli/utils/cliToken.mjs`              | CLI-Seitenspiegel derselben Ableitung        |
| `<DATA_DIR>/cli-token-salt.json`          | Behielt zufälliges Salz pro Installation bei |
| `<DATA_DIR>/server/.ports/`               | Pid und Ports der laufenden Server           |
| `src/lib/runtime/serverPortsFile.ts`      | Schreibt die Dateien in `server/.ports/`     |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` Konstante                 |
| `src/server/authz/policies/management.ts` | Serverseitige Überprüfung                    |
| `src/server/authz/routeGuard.ts`          | Loopback-Hostprüfung (`isLoopbackHost`)      |

## Siehe auch

- `docs/security/ROUTE_GUARD_TIERS.md` — Schutzstufen für Routen
- `docs/architecture/AUTHZ_GUIDE.md` — vollständige Autorisierungs-Pipeline
