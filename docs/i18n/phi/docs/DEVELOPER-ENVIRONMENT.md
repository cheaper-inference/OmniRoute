# Developer environment notes (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Ipinapaliwanag ng pahinang ito ang lokal na gawi ng `.env` sa proyekto at kung paano pangasiwaan ang mga environment file at lihim habang dine-develop ang OmniRoute.

## Setup ng checkout

Patakbuhin ang mga command na ito sa isang checkout na may sarili nitong dependency tree.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Inihahanda ng script ng pag-setup ang `root-dev` profile, bini-verify ang mga naka-install na dependencies, sini-sync `.env` mula sa `.env.example`, at ini-install ang Husky. Patakbuhin muli `npm run env:sync` pagkatapos hilahin ang mga pagbabago sa template. Ang mga kasalukuyang halaga ay pinapanatili.

Nag-i-install CI gamit ang `npm ci --ignore-scripts` at ginagamit [ang nasuri na patakaran](../config/quality/npm-install-scripts.json) para sa mga trabahong nangangailangan Bun o OpenCode. Pinapatakbo nito ang mga native na runtime na pagsusuri at sini-sync `.env` para sa parehong mga bagong pag-install at naibalik na mga cache ng dependency. Upang makita kung aling hook ang pipiliin ng isang profile, patakbuhin `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Mga pangunahing punto:

- Binabalewala na `.gitignore` ng repositoryo ang mga `.env*` file (tingnan ang `.gitignore` entry). Huwag alisin o baguhin ang panuntunang iyon maliban kung sinasadya mong gumawa ng isang partikular na halimbawang file at magkaroon ng dokumentadong proseso para dito.
- Kung ang isang tunay na sikreto ay hindi sinasadyang naibigay sa repo, rotate/revoke kaagad ang kredensyal at alisin ito sa kasaysayan ng repositoryo (halimbawa, gamit `git filter-repo` o isang katumbas na daloy ng trabaho sa remediation). Makipag-ugnayan sa may-ari security/contact kung kailangan mo ng tulong.
- Para sa CI at produksyon, gamitin ang CI secrets o secrets manager (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, atbp.) sa halip na gumawa ng mga lihim sa mga file.

## Inirerekomendang lokal na workflow

- Panatilihin lamang ang `.env` sa iyong lokal na workspace. Gamitin ang `.env.example` (naka-track na) upang idokumento ang mga kinakailangang variable at katanggap-tanggap na halimbawang value.
- Kapag lokal na nagpapatakbo ng mga test na nangangailangan ng mga value na parang lihim, piliin ang mga sintetikong placeholder o mga ephemeral key na binuo sa runtime sa halip na mga tunay na credential.
- Magdagdag ng maikling komento sa mga test na gumagamit ng mga placeholder upang maunawaan ng mga reviewer na sintetiko ang fixture.

## Mga tala tungkol sa scanner

- Ang ilang compiled o binary asset (hal., mga naka-embed na base64 WASM blob) ay maaaring maglaman ng mga ASCII substring na mukhang mga credential at maaaring mag-trigger ng mga text-based na secret scanner. Kung lehitimo ang mga asset na ito, markahan ang mga ito sa allowlist ng scanner o huwag isama ang mga directory sa config ng scanner.

## Kung may makita kang leak

1. Agad na palitan/bawiin ang key.
2. Alisin ang lihim mula sa history at i-force-push ang nalinis na branch kung kinakailangan.
3. Abisuhan ang mga maintainer at sundin ang checklist ng iyong organisasyon para sa pagtugon sa insidente.
