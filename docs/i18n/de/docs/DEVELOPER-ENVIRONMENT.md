# Developer environment notes (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Diese Seite erläutert das lokale Verhalten der `.env`-Datei des Projekts und beschreibt den Umgang mit Umgebungsdateien und Geheimnissen bei der Entwicklung von OmniRoute.

## Kasseneinrichtung

Führen Sie diese Befehle in einem Checkout mit einem eigenen Abhängigkeitsbaum aus.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Das Setup-Skript bereitet das `root-dev` Profil vor, überprüft die installierten Abhängigkeiten, synchronisiert `.env` von `.env.example` und installiert Husky. Führen Sie `npm run env:sync` erneut aus, nachdem Sie Änderungen an der Vorlage vorgenommen haben. Vorhandene Werte bleiben erhalten.

CI wird mit `npm ci --ignore-scripts` installiert und verwendet [die überprüfte Richtlinie](../config/quality/npm-install-scripts.json) für Jobs, die Bun oder OpenCode benötigen. Es führt die nativen Laufzeitprüfungen durch und synchronisiert `.env` sowohl für Neuinstallationen als auch für wiederhergestellte Abhängigkeitscaches. Um zu sehen, welchen Hook ein Profil auswählt, führen Sie `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run` aus.

Kernpunkte:

- Das `.gitignore` des Repositorys ignoriert bereits `.env*` Dateien (siehe den `.gitignore` Eintrag). Entfernen oder ändern Sie diese Regel nicht, es sei denn, Sie beabsichtigen absichtlich, eine bestimmte Beispieldatei zu übernehmen und über einen dokumentierten Prozess dafür zu verfügen.
- Wenn ein echtes Geheimnis versehentlich in das Repo übernommen wird, müssen Sie die Anmeldeinformationen sofort rotate/revoke und aus dem Repository-Verlauf entfernen (z. B. mithilfe von `git filter-repo` oder einem gleichwertigen Behebungsworkflow). Wenden Sie sich an den security/contact Eigentümer, wenn Sie Hilfe benötigen.
- Verwenden Sie für CI und Produktion die CI Geheimnisse oder einen Geheimnismanager (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault usw.), anstatt Geheimnisse in Dateien zu übertragen.

## Empfohlener lokaler Arbeitsablauf

- Bewahren Sie `.env` ausschließlich in Ihrem lokalen Arbeitsbereich auf. Verwenden Sie die bereits versionierte `.env.example`, um erforderliche Variablen und zulässige Beispielwerte zu dokumentieren.
- Wenn Sie lokal Tests ausführen, die geheimnisähnliche Werte erfordern, verwenden Sie vorzugsweise synthetische Platzhalter oder zur Laufzeit erzeugte temporäre Schlüssel anstelle echter Zugangsdaten.
- Fügen Sie Tests, die Platzhalter verwenden, einen kurzen Kommentar hinzu, damit Prüfende erkennen, dass es sich um synthetische Testdaten handelt.

## Hinweise zu Scannern

- Einige kompilierte oder binäre Ressourcen, z. B. eingebettete Base64-WASM-Blobs, können ASCII-Teilzeichenfolgen enthalten, die wie Zugangsdaten aussehen und textbasierte Geheimnisscanner auslösen. Wenn diese Ressourcen legitim sind, nehmen Sie sie entweder in die Zulassungsliste des Scanners auf oder schließen Sie die entsprechenden Verzeichnisse in der Scannerkonfiguration aus.

## Wenn Sie ein Leck entdecken

1. Rotieren/widerrufen Sie den Schlüssel umgehend.
2. Entfernen Sie das Geheimnis aus dem Verlauf und erzwingen Sie bei Bedarf das Pushen eines bereinigten Branches.
3. Benachrichtigen Sie die Verantwortlichen und befolgen Sie die Checkliste Ihrer Organisation für die Reaktion auf Sicherheitsvorfälle.
