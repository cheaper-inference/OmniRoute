# Developer environment notes (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Denne side forklarer projektets lokale `.env`-adfærd, og hvordan miljøfiler og hemmeligheder skal håndteres under udviklingen af OmniRoute.

## Checkout opsætning

Kør disse kommandoer i en checkout med sit eget afhængighedstræ.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Opsætningsscriptet forbereder `root-dev` profilen, verificerer de installerede afhængigheder, synkroniserer `.env` fra `.env.example` og installerer Husky. Kør `npm run env:sync` igen efter at have trukket ændringer til skabelonen. Eksisterende værdier bevares.

CI installerer med `npm ci --ignore-scripts` og bruger [den gennemgåede politik](../config/quality/npm-install-scripts.json) til job, der kræver Bun eller OpenCode. Den kører de native runtime-tjek og synkroniserer `.env` for både friske installationer og gendannede afhængighedscacher. Kør `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run` for at se, hvilken hook en profil vælger.

Nøglepunkter:

- Depotets `.gitignore` ignorerer allerede `.env*` filer (se `.gitignore` indgangen). Fjern eller ændr ikke denne regel, medmindre du bevidst har til hensigt at begå en specifik eksempelfil og har en dokumenteret proces for den.
- Hvis en reel hemmelighed ved et uheld bliver overgivet til repoen, skal du straks rotate/revoke legitimationsoplysningerne og fjerne den fra lagerhistorikken (for eksempel ved at bruge `git filter-repo` eller en tilsvarende afhjælpningsarbejdsgang). Kontakt security/contact ejeren, hvis du har brug for hjælp.
- Til CI og produktion skal du bruge CI -hemmelighederne eller en hemmelighedsmanager (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault osv.) i stedet for at begå hemmeligheder til filer.

## Anbefalet lokal arbejdsgang

- Behold kun `.env` i dit lokale arbejdsområde. Brug `.env.example` (som allerede spores) til at dokumentere påkrævede variabler og acceptable eksempelværdier.
- Når du kører lokale tests, som kræver værdier, der ligner hemmeligheder, bør du foretrække syntetiske pladsholdere eller midlertidige nøgler, der genereres under kørsel, frem for reelle legitimationsoplysninger.
- Tilføj en kort kommentar i tests, der bruger pladsholdere, så reviewere forstår, at testdataene er syntetiske.

## Bemærkninger om scannere

- Nogle kompilerede eller binære aktiver (f.eks. indlejrede base64-WASM-blokke) kan indeholde ASCII-delstrenge, der ligner legitimationsoplysninger og kan udløse tekstbaserede hemmelighedsscannere. Hvis disse aktiver er legitime, skal du enten føje dem til scannerens tilladelsesliste eller udelukke mapperne i scannerkonfigurationen.

## Hvis du finder en lækage

1. Roter/tilbagekald nøglen med det samme.
2. Fjern hemmeligheden fra historikken, og gennemtving et push af en renset branch, hvis det er nødvendigt.
3. Underret vedligeholderne, og følg din organisations tjekliste for håndtering af sikkerhedshændelser.
