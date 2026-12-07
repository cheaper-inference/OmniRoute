# Developer environment notes (Nederlands)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Deze pagina legt het lokale `.env`-gedrag van het project uit en beschrijft hoe je bij de ontwikkeling van OmniRoute moet omgaan met omgevingsbestanden en geheimen.

## Afrekenen instellen

Voer deze opdrachten uit in een kassa met een eigen afhankelijkheidsboom.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Het installatiescript bereidt het `root-dev` profiel voor, verifieert de geïnstalleerde afhankelijkheden, synchroniseert `.env` vanuit `.env.example` en installeert Husky. Voer `npm run env:sync` opnieuw uit nadat u de wijzigingen in de sjabloon hebt opgehaald. Bestaande waarden blijven behouden.

CI installeert met `npm ci --ignore-scripts` en gebruikt [het herziene beleid](../config/quality/npm-install-scripts.json) voor taken die Bun of OpenCode nodig hebben. Het voert de native runtime-controles uit en synchroniseert `.env` voor zowel nieuwe installaties als herstelde afhankelijkheidscaches. Om te zien welke hook een profiel selecteert, voer je `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run` uit.

Belangrijkste punten:

- De `.gitignore` van de repository negeert `.env*` bestanden al (zie het `.gitignore` item). Verwijder of wijzig deze regel niet, tenzij u opzettelijk van plan bent een specifiek voorbeeldbestand vast te leggen en daarvoor een gedocumenteerd proces hebt.
- Als er per ongeluk een echt geheim in de repository wordt opgeslagen, rotate/revoke dan onmiddellijk de referentie en verwijder deze uit de geschiedenis van de repository (bijvoorbeeld met behulp van `git filter-repo` of een gelijkwaardige herstelworkflow). Neem contact op met de security/contact eigenaar als u hulp nodig heeft.
- Voor CI en productie gebruikt u de CI geheimen of een geheimenmanager (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, enz.) in plaats van geheimen aan bestanden toe te voegen.

## Aanbevolen lokale werkwijze

- Bewaar `.env` uitsluitend in je lokale werkruimte. Gebruik `.env.example` (dat al wordt gevolgd) om vereiste variabelen en geldige voorbeeldwaarden te documenteren.
- Gebruik bij het lokaal uitvoeren van tests waarvoor geheimachtige waarden nodig zijn bij voorkeur synthetische tijdelijke aanduidingen of tijdens runtime gegenereerde tijdelijke sleutels in plaats van echte referentiegegevens.
- Voeg een korte opmerking toe aan tests die tijdelijke aanduidingen gebruiken, zodat reviewers begrijpen dat de testgegevens synthetisch zijn.

## Opmerkingen over scanners

- Sommige gecompileerde of binaire assets (bijvoorbeeld ingesloten base64-WASM-blobs) kunnen ASCII-tekenreeksen bevatten die op referentiegegevens lijken en tekstgebaseerde geheimenscanners kunnen activeren. Als deze assets legitiem zijn, voeg ze dan toe aan de toelatingslijst van de scanner of sluit de betreffende mappen uit in de scannerconfiguratie.

## Als je een lek ontdekt

1. Roteer de sleutel of trek deze onmiddellijk in.
2. Verwijder het geheim uit de geschiedenis en force-push indien nodig een opgeschoonde branch.
3. Breng de beheerders op de hoogte en volg de checklist voor incidentrespons van je organisatie.
