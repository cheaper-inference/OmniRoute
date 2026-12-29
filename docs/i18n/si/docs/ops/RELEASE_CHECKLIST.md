# Release Checklist (සිංහල)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ස්වයංක්රීයකරණය සඳහා Claude Code skills භාවිත කරන සරල කළ release ප්රවාහය.
>
> **Releases අතර queue/branch එක green ලෙස තබා ගන්න:** [RELEASE_GREEN.md](./RELEASE_GREEN.md)
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly).
> මෙය නියමිත කාලාන්තරවලදී — විශේෂයෙන්ම මෙම checklist එකට **පෙර** — ධාවනය කිරීමෙන් release PR එක ආරම්භයේදීම green වේ.

## TL;DR

```bash
# 1. අනුවාදය වැඩි කර CHANGELOG ජනනය කරන්න (skill)
/version-bump-cc patch    # හෝ minor/major

# 2. ගුණාත්මකතා පරීක්ෂණය locally ධාවනය කරන්න
npm run check              # lint + tests
npm run test:coverage      # සම්පූර්ණ coverage gate (60/60/60/60)

# 3. Build සහ smoke පරීක්ෂණය
npm run build
npm run test:e2e           # විකල්පයකි, නමුත් නිර්දේශිතයි

# 4. Release එක ජනනය කරන්න (skill)
/generate-release-cc

# 5. Deploy කරන්න (skill)
/deploy-vps-both-cc        # හෝ akamai-cc / local-cc

# 6. Release සාක්ෂි එකතු කරන්න (skill)
/capture-release-evidences-cc
```

## npm විශ්වාසනීය ප්‍රකාශනය (v3.8.51 සිට පෙරනිමිය) — ඉල්ලීම මත වේදිකාගත කරන ලදී, ආපසු හැරීමක් ලෙස සෘජුව

`npm-publish.yml` මගින් ප්‍රකාශයට පත් කරයි** npm විශ්වාසනීය ප්‍රකාශනය (OIDC)** පෙරනිමියෙන්: `stage-npm` job (github-hosted) එම ධාවනය සඳහා කෙටි කාලීන npm අක්තපත්‍රයක් සඳහා GitHub හි id-ටෝකනය හුවමාරු කරයි — ගබඩා රහස් තුළ දිගුකාලීන npm ටෝකනයක් නොමැත, 2FA ප්‍රමාදයක් නැත, ප්‍රොවිනොන්ස් අමුණා ඇත. දැන් 2FA මඟහරින ටෝකන විශ්‍රාම යන නිසා බයිපාස් npm සම්බාධක එයයි; එය WS1.3 සහතිකය තබා ගනිමින් ව්‍යාපෘතියේ v3.8.48 දක්වා තිබූ සම්පූර්ණ ස්වයංක්‍රීය ප්‍රවාහය ප්‍රතිසාධනය කරයි (කාන්දු වූ ටෝකනයක් පමණක් ප්‍රකාශනය කළ නොහැක — ටෝකනයක් නොමැත).

**එක් වරක් පිහිටුවීම (හිමිකරු):** npmjs.com → පැකේජය `omniroute` → සැකසුම් → _Trusted Publisher_ → GitHub: හිමිකරු `diegosouzapw`, repo `OmniRoute`, වැඩ ප්‍රවාහ `npm-publish.yml` (පරිසරය: කිසිවක් නැත). එය පවතින තුරු, ස්වයංක්‍රීය පියවර `ENEEDAUTH` සමඟ අසාර්ථක වේ: `publish_mode=staged` (පහළ) හෝ `direct` සමඟ නැවත යැවීම.

එහි tarball වලංගු කිරීමට සහ ප්‍රකාශනයකින් තොරව matrix ස්ථාපනය කිරීමට `dry_run=true` සමඟ අපේක්ෂක ref වෙත `npm-publish.yml` යවන්න. ධාවන සාරාංශය SHA-256 වාර්තා කරයි.

### වේදිකාගත ප්‍රකාශනය (ඉල්ලීම මත — `publish_mode=staged`)

npm-publish කාර්ය ප්‍රවාහය තවදුරටත් සෘජුව ප්‍රකාශයට පත් නොකරයි: එය ඇසුරුම් කළ තාරබෝල (`check:pack-boot`) ආරම්භ කර පසුව `npm stage publish` — ධාවනය කරයි, රෙජිස්ට්‍රියේ නවතා ඇති නියම බයිට්,** ස්ථාපනය කළ නොහැක** අයිතිකරු අනුමත කරන තුරු. මානව 2FA ද්වාරය සාක්ෂිය AFTER වෙත මාරු විය, ඊට පෙර නොවේ.

**වැඩ ප්‍රවාහය කොළ පාටට ගිය පසු හිමිකරු ප්‍රවාහය:**

1. `npm stage list omniroute` — අදියර හැඳුනුම්පත සොයා ගන්න (වැඩ ප්‍රවාහ සාරාංශයේ ද මුද්‍රණය කර ඇත).
2. වේදිකාගත බයිට් සත්‍යාපනය කරන්න (නිර්දේශිතයි): `npm stage download <id>`, ඉන්පසු බාගත කළ ටාබෝලය තාවකාලික උපසර්ගයකට ස්ථාපනය කර එය ආරම්භ කරන්න (`npm run check:pack-boot` එම ඇසුරුම ස්වයංක්‍රීය කරයි→ ස්ථාපනය → ඇරඹුම් තීන්දුව CI හි ).
3. `npm stage approve <id>` — 2FA විමසුම IS ප්‍රකාශනය කරන්න. `npm stage reject <id>` ඉවත දමයි.
4. Post-publish net: post-publish verifier (WS1.4 of the v3.8.49 plan) public registry වෙතින් ප්‍රකාශිත අනුවාදය පිරිසිදු භාජනයක ස්ථාපනය කර එය ආරම්භ කරයි.

**හදිසි පසුබෑම:** `publish_mode=direct` සමඟ `workflow_dispatch` උරුමය ක්ෂණික `npm publish` ප්‍රතිසාධනය කරයි (වේදිකාගත කිරීම වැරදි ලෙස හැසිරෙන්නේ නම් පමණක් භාවිතා කරන්න; ඇයි වාර්තා කරන්න).

**එක් වරක් දැඩි කිරීම (හිමිකරු, npmjs.com):** `omniroute` සඳහා විශ්වාසදායි ප්‍රකාශකයා අදියර-පමණක් ආකාරයෙන් වින්‍යාස කරන්න, එවිට කාන්දු වූ දිගුකාලීන ටෝකනයකට ඕනෑම තැනක සිට කෙලින්ම `npm publish` කළ නොහැක — CI වේදිකාව පමණක් කළ හැකිය; හිමිකරුගේ 2FA නිකුතු පමණි.

**කැඩුණු-කෞතුක භාණ්ඩ ක්රීඩා පොත (වෙනස් නොවී):** පෙරනිමි reflex ලෙස `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` (විනාඩි, ආපසු හැරවිය හැකි); `npm unpublish` 72h/no-dependents කවුළුව තුළ පමණක් වන අතර කිසි විටෙකත් පළමු පියවර ලෙස නොවේ. Docker: කිසි විටක අනුවාද ටැගය නැවත ලියන්න එපා — rollback යනු `latest` අවසාන හොඳ සාරාංශයට නැවත යොමු කරයි.

**Docker Hub `latest` (සෑම ස්ථාවර SemVer ප්‍රකාශනයකම අවශ්‍ය වේ):** `docker-publish` කාර්ය ප්‍රවාහය ටැග් කළ යුතුය** දෙකම** `X.Y.Z` සහ, `should-promote-latest.sh` එකඟ වන විට මෙය ඉහළම ස්ථායී SemVer වේ , `:latest` සමඟ** එකම ජීර්ණය** . කාර්යයෙන් පසුව: Hub `latest` digest නව SemVer digest හා `last_updated` ගෙන යන ලද සමාන වේ. නිකුතු සටහන් git මත පමණක් පවතින නිවැරදි කිරීම් ගැන කතා කරන අතර `:latest` පැරණි ගොඩනැගීමක් මත තබන්න එපා. ඉක්මන් ආරම්භයන් `:latest` භාවිතා කරන්න; GitOps `X.Y.Z` pin කරමින් සිටිය යුතුය. [Docker නිකුතු නාලිකා](../guides/DOCKER_GUIDE.md#release-channels) සහ #10317 බලන්න.

**Docker Hub සංවිධාන ගබඩාව (`cheaperinference/omniroute`):** Docker Hub හට නාම අවකාශ අතර ගබඩාවක් ගෙන යා නොහැක, එබැවින් `diegosouzapw/omniroute` එහි ඇදීමේ ඉතිහාසය සහ සෑම නිකුතුවක්ම තබා ගනී, සහ `docker-publish` හි `mirror-org-dockerhub` කාර්යය නිකුත් කරන ලද සෑම අනුවාදයක්ම (සහ `:latest` උසස් කරන විට) `ghcr.io/cheaper-inference/omniroute` සිට ආයතන ගබඩාවට පිටපත් කරයි. එයට `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` රහස් අවශ්‍ය වේ; ඔවුන් නොමැතිව කාර්යය "Docker Hub org කණ්නාඩි මඟ හැරිය" අනතුරු ඇඟවීමක් සමඟ කොළ පැහැයෙන් පවතින අතර අනෙකුත් රෙජිස්ට්‍රි සාමාන්‍යයෙන් ප්‍රකාශයට පත් කරයි. පසුව නිකුත් කළ අනුවාදයක් එහි පළ කිරීමට, ධාවනය කරන්න** ක්‍රියා → Mirror Docker රූපය Docker Hub org → වෙත ලබා දීම කාර්ය ප්‍රවාහය ධාවනය කරන්න** `version=X.Y.Z` සමඟ (සහ ඉහළම ස්ථායී අනුවාදය සඳහා `promote_latest` ): එය පවතින රූප පිටපත් කරයි, නැවත ගොඩනැගීමක් නැත. එම ගබඩාවේ Docker Hub දළ විශ්ලේෂණය අතින් සකසා ඇත: එය සංස්කරණය කරන API ආයතන ප්‍රවේශ ටෝකන ප්‍රතික්ෂේප කරයි. `deploy/dockerhub/README.md` හි අන්තර්ගතය අලවන්න, ප්‍රකාශන කාර්ය ප්‍රවාහය `diegosouzapw/omniroute` වෙත යවන එකම ගොනුව.

එම කාර්ය ප්‍රවාහය 2027-06-30 දක්වා සෑම නිකුතුවක්ම ලෙගසි GHCR පැකේජය `ghcr.io/diegosouzapw/omniroute` වෙත පිටපත් කරයි, එබැවින් තවමත් එයට අමුණා ඇති ස්ථාපනයන් යාවත්කාලීන වෙමින් පවතී; එහි දර්ශකය " `ghcr.io/cheaper-inference/omniroute` වෙත ගෙන ගිය" විස්තරයක් දරයි. එයට `GHCR_LEGACY_TOKEN` රහස අවශ්‍ය වේ ( `write:packages` සමඟ `diegosouzapw` හි සම්භාව්‍ය පුද්ගලික ප්‍රවේශ ටෝකනයක් ); එය නොමැතිව "Legacy GHCR කණ්නාඩි මඟ හැරිය" අනතුරු ඇඟවීමක් සමඟ රැකියාව මඟ හැරේ.

### ශීත කළ නිකුතුවක් සඳහා අපේක්ෂක රූපය

`docker-publish` skips එය පෙරනිමි ශාඛාව වීම නැවැත්වූ පසු මුදා හැරීමේ ශාඛාවකට තල්ලු කරයි. ටැග් කිරීමට පෙර, අතින් ධාවනය කරන්න**Docker අපේක්ෂක රූපය** `ref` සමඟ ශීත කළ මුදා හැරීමේ ශාඛාව හෝ සම්පූර්ණ කැපවීම SHA වෙත සකසා ඇත. කාර්ය ප්‍රවාහය රූපය ගොඩනඟයි, දුම්-පරීක්ෂණ පිවිසුම් සහ මුරපද, සහ පෙරනිමියෙන් රූපය ප්‍රකාශනය නොකර දින 3ක ධාවන කෞතුක වස්තුවක් ලෙස තබා ගනී.

### DigitalOcean Marketplace රූපය

කාර්ය ප්‍රවාහය පෙරනිමි ශාඛාව වෙත ළඟා වූ පසු, [DigitalOcean Marketplace රූප කාර්ය ප්‍රවාහය](../../.github/workflows/digitalocean-marketplace.yml) සාර්ථක ලෙස අනුගමනය කළ හැක** Docker Hub වෙත ප්‍රකාශ කරන්න** ස්ථාවර ටැගයක් සඳහා ධාවනය කරන්න. නිධිය විචල්‍ය `DO_MARKETPLACE_AUTO` පෙරනිමියෙන් අතින් යැවීමට සිදු වන්නේ සකසා නොමැති විට හෝ `off` විට පමණි. snapshot සඳහා `build` සහ HTTPS දුම් පරීක්ෂණය හෝ `submit` පරීක්‍ෂා කළ සැණ රුව සමාලෝචනය සඳහා යැවීමට භාවිත කරන්න. පවතින ස්නැප්ෂොට් එකක් සමඟ ස්වයංක්‍රීයව ධාවනය වන අනුවාදයන් මඟ හැරේ.

නැවත ගොඩනැංවීම සඳහා නිකුත් කරන ලද අනුවාදය සමඟ හස්තීයව යවන්න. පෙරනිමි `submit=false` ගොඩනැගීම සහ දුම්-පරීක්ෂණ; `submit=true` ද ඉදිරිපත් කරයි. ප්‍රේරක දෙකටම මුදා හැරීමේ ටැගය සහ `cheaperinference/omniroute:latest` සඳහා ගැළපෙන ජීර්ණ අවශ්‍ය වේ. අක්තපත්‍ර සහ ලැයිස්තුගත කිරීමේ සත්‍යාපනය සඳහා [රූප කට්ටලය](../../deploy/digitalocean/README.md) බලන්න.

## Hotfix වේගවත් මාර්ගය (ලේබලය `hotfix`)

`hotfix` ලේබලය සහිත PR එකක් බර CI matrix එක (9-shard E2E, coverage ratchet,
quality-gate, quality-extended) මඟහරින අතර, වේගවත් සහ ඉහළ සංඥා-ගුණාත්මක gates: build,
unit shards, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
සහ tarball boot-smoke (`check:pack-boot`) තබා ගනී. ඉලක්කය: ~33min වෙනුවට ≤15min තුළ
green තත්ත්වයට පැමිණීමයි.

**ඇතුළත් වීමේ ප්රතිපත්තිය — අවශ්ය කරුණු හතරම සපුරාලිය යුතුය (Chromium/VS Code/Node emergency lanes අනුව):**

1. **තීව්රතාව**: production බිඳවැටී ඇත — ප්රකාශිත artifact එකක් boot වීමේදී crash වේ / security fix එකක් අවශ්ය වේ / release එක භාවිත කරන සෑම පරිශීලකයෙකුටම බලපායි. "වැදගත්" යන්න "බිඳවැටී ඇත" යන්න නොවේ.
2. **අධිකාරිය**: repository owner පමණක් `hotfix` ලේබලය යෙදිය යුතුය. ලේබලයම අනුමැතිය වේ — campaign PR එකකදී කිසිවිටෙක self-serve නොකරන්න.
3. **සාක්ෂි**: PR body එක skipped jobs නැවත වලංගු කරන suite එකේ පෙර සම්පූර්ණයෙන්-green heavy run එකට සබැඳියක් සහ fix එකේම failing-then-passing test එකට සබැඳියක් ඇතුළත් කළ යුතුය.
4. **විෂය පථය**: cherry-pick-only — අවම fix එක පමණක්, refactors හෝ ride-alongs නොමැත.

මඟහරින coverage/ratchet surface එක release branch එකේ මීළඟ full run මඟින් නැවත වලංගු කරනු ලැබේ (continuous release-green) — මෙම lane එක WAITING පමණක් මඟහරියි, validation නොවේ.
Tests-only diffs (`tests/` යටතේ ඇති සියලුම files, `tests/e2e/` යටතේ කිසිවක් නොමැත) කිසිදු ලේබලයක් නොමැතිව E2E
matrix එක ස්වයංක්රීයව මඟහරියි.

## සවිස්තර පිරික්සුම් ලැයිස්තුව

### පූර්ව නිකුතුව

- [ ] මෙම නිකුතුව ඉලක්ක කරගත් සියලුම PRs `release/vX.Y.0` වෙත ඒකාබද්ධ කෙරේ
- [ ] මෙම අනුවාදය සඳහා සියලු විවෘත Linear/issue අයිතම වසා හෝ ඊළඟ සන්ධිස්ථානයට තල්ලු කර ඇත
- [ ] `release/vX.Y.0` ශාඛාව මත CI කොළ
- [ ] කේතයෙහි `TODO(release)` සලකුණු නොමැත: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` පාදක රූපය යාවත්කාලීනයි (දැනට `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### අනුවාදය සහ චේන්ජ්ලොග්

- [ ] `/version-bump-cc <patch|minor|major>` ධාවනය කරන්න (Claude කේත කුසලතාව)
  - ගැටිති `package.json`, `electron/package.json`
  - අවසන් ටැගයේ සිට git commits වලින් `CHANGELOG.md` නැවත උත්පාදනය කරයි
  - README.md ලාංඡන යාවත්කාලීන කරයි
- [ ] CHANGELOG.md අතින් සමාලෝචනය කර අවශ්‍ය නම් කැපවීම් පණිවිඩ පිරිසිදු කරන්න
- [ ] `CHANGELOG.md` හි නවතම semver කොටස `package.json` අනුවාදයට සමාන බව සහතික කර ගන්න
- [ ] ඉදිරියට එන වැඩ සඳහා පළමු changelog කොටස ලෙස `## [Unreleased]` තබා ගන්න
- [ ] `docs/openapi.yaml` → `info.version` යාවත්කාලීන කිරීම `package.json` අනුවාදයට සමාන විය යුතුය

### කේතයේ ගුණාත්මකභාවය

- [ ] `npm run lint` — 0 දෝෂ (අනතුරු ඇඟවීම් කලින් පවතී)
- [ ] `npm run typecheck:core` — පිරිසිදු
- [ ] `npm run typecheck:noimplicit:core` — පිරිසිදු (දැඩි)
- [ ] `npm run check:cycles:ratchet` — frozen `metrics.cycles` ceiling තුළ පවතී (bare `check:cycles` ඕනෑම cycle එකකදී 1 exit code එකක් ලබා දෙයි, #15281)
- [ ] අයවැය තුළ `npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — පිරිසිදු
- [ ] `npm run check:node-runtime` — සහය දක්වන ධාවන කාල තට්ටුව හමු විය (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` හි `SUPPORTED_NODE_RANGE` එකකට; `package.json` `engines` සමඟ පෙළගැසී ඇත)

### පරීක්ෂා කිරීම

- [ ] `npm run test:unit` — සමත්
- [ ] `npm run test:vitest` — pass (MCP server, autoCombo, cache)
- [ ] `npm run test:coverage` — ගේට්ටුව 60/60/60/60 තෘප්තිමත් (statements/lines/functions/branches)
- [ ] `npm run test:integration` — pass (වෙනස්කම් DB / හසුරුවන්න ස්පර්ශ කළහොත්)
- [ ] `npm run test:combo:matrix` — pass (combo මූලෝපාය අනුකෘතිය: පොදු මාර්ගගත කිරීමේ උපාය මාර්ග 22 තේරීම් තීරණ තීරණාත්මකව ඔප්පු කරයි; Combo routing, උපාය විභේදනය, හෝ පසුබැසීමේ තර්කනය ස්පර්ශ කරන විට ධාවනය කරන්න)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (ගේටඩ් රියල්-උප්ස්ට්‍රීම් දුම; VPS `root@192.168.0.15` වෙතින් කියවීමට-පමණක් DB ස්නැප්ෂොට් එකක් මූලාශ්‍ර කරයි; සැබෑ සපයන්නන්ට පහර දෙයි, බැර කිරීම්; කිසි විටෙකත් CI හි ධාවනය නොවේ; ගේට්ටුව නොමැතිව පිරිසිදුව මඟ හැරේ)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS සජීවී දුම: සාමාන්‍ය නෝඩ් ESM හරහා සජීවී `.15` සේවාදායකයට එරෙහිව HTTP අවස්ථා 7 ක්; `ssh root@192.168.0.15` අවශ්‍යයි; creates/deletes පමණක් `__live_test__*` සංයෝජන; සැබෑ සපයන්නන්ට පහර දෙයි; කිසි විටෙකත් CI හි ධාවනය නොවේ)
- [ ] `npm run test:e2e` — pass (UI වෙනස්කම්)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A වෙනස්කම්)
- [ ] `npm run test:ecosystem` — සමත්

### කොකු (හස්කි වලංගු)

හස්කි කොකු `.husky/` හි ජීවත් වන අතර git මෙහෙයුම් මත ස්වයංක්‍රීයව ක්‍රියාත්මක වේ.

- **පූර්ව කැපවීම:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **පෙර තල්ලු:** වේගවත් නිර්ණායක ගේට්ටු — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (සක්‍රිය 2026-06-13). හිතාමතාම `test:unit` බැහැර කරයි (මන්දගාමී; CI `test-unit` රැකියාවෙන් ආවරණය වේ).
  - මුදා හැරීමේ ශාඛා තල්ලු කිරීමට පෙර `npm run test:unit` අතින් ධාවනය කරන්න.

කොක්කක් අසමත් වුවහොත්: යටින් පවතින ගැටළුව විසඳන්න, `--no-verify` සමඟ මඟ නොහරින්න.

### සාම්ප්‍රදායික බැඳීම්

සියලුම මුදා හැරීමට බැඳී ඇති බැඳීම් `type(scope): subject` ආකෘතිය අනුගමනය කළ යුතුය.

**වලංගු වර්ග:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**වලංගු විෂය පථයන්:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker`, `ci`, `mcp`, `a2a`, `skills`, `cloud-agent`, `guardrails` `memory` `compression` `translator` `auto-combo`, `resilience`, `providers`, `executors` `authz` `domain`

බිඳෙන වෙනස්කම්: විෂය පථයට පසුව `BREAKING CHANGE:` පාදකය හෝ `!` එක් කරන්න (උදා `feat(api)!: drop /v0`).

### ලේඛනගත කිරීම

- [ ] `npm run check:docs-sync` සමත් (පූර්ව කැපවීමෙන් ස්වයංක්‍රීයව ධාවනය)
- [ ] `npm run check:docs-all` සමත් වේ. එහි උපදේශන `check:deprecated-versions` OmniRoute (3.6.x සහ ඊට පෙර) වෙත පැහැදිලිවම ආරෝපණය කරන ලද අනුවාද සලකුණු කරන අතර දින නොසලකා හරියි.
- [ ] `npm run check:env-doc-sync` පිටවීම 0 — කේතය ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env කොන්ත්‍රාත්තුව නොවෙනස්ව පවතී
- [ ] `npm run check:doc-links` ප්‍රතිව්‍යුහගත කිරීමෙන් පසු 0 — වලින් පිටවන අභ්‍යන්තර සලකුණු සටහන් නොමැත
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtime ප්ලාවිතය සඳහා සමාලෝචනය කරන ලදී
- [ ] `docs/guides/TROUBLESHOOTING.md` env var සහ මෙහෙයුම් ප්ලාවිතය සඳහා සමාලෝචනය කරන ලදී
- [ ] `.env.example` වෙනස් වී ඇත්නම්: `docs/reference/ENVIRONMENT.md` යාවත්කාලීන කර ඇත
- [ ] නව විශේෂාංගයේ UI තිබේ නම් : `docs/guides/USER_GUIDE.md` එය සඳහන් කරයි
- [ ] නව විශේෂාංගයේ API තිබේ නම් : `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` යාවත්කාලීන කර ඇත
- [ ] නව විශේෂාංගය මොඩියුලයක් නම්: කැප වූ `docs/<MODULE>.md` පවතී
- [ ] වෙනස් කිරීම කඩන්නේ නම්: `docs/guides/TROUBLESHOOTING.md` සංක්‍රමණ සටහනක් ඇත

### i18n

- [ ] `npm run i18n:check` 0 — පරිවර්තන තත්වයෙන් (`.i18n-state.json`) පිටවෙයි මූලාශ්‍ර ලේඛන සමඟ සමමුහුර්ත කිරීම (දැඩි ආකාරයෙන් ප්ලාවිත මූලාශ්‍ර නොමැත; අනතුරු ඇඟවීමේ මාදිලියේ උපදේශනය අවසාන මොහොතේ ලේඛන ස්පර්ශ කිරීම් සඳහා පිළිගත හැකි නමුත් ටැග් කිරීමට පෙර 0 විය යුතුය)
- [ ] `npm run i18n:check-ui-coverage` 0 — සෑම UI පෙදෙසකින්ම 80% ආවරණ තට්ටුවෙන් හෝ ඊට ඉහළින් පිටවෙයි
- [ ] `npm run i18n:sync-ui:dry` ඉලක්කගත ස්ථාන 66 පුරාවටම නැතිවූ යතුරු 0ක් වාර්තා කරයි ( `en` මූලාශ්‍රය හැර සෑම පෙදෙසක්ම)
- [ ] මූලාශ්‍ර ඉංග්‍රීසි ලේඛන වෙනස් වී ඇත්නම්, ටැග් කිරීමට පෙර `npm run i18n:run` ධාවනය කරන්න ( `.env` හි `OMNIROUTE_TRANSLATION_API_KEY` අවශ්‍යයි)
- [ ] පරිවර්තන දායකත්වය සුළු නම් ( CHANGELOG හි ධාවන පථය) නම් ඊළඟ නිකුතුවට කල් දැමිය හැක.

### දත්ත සමුදා සංක්‍රමණය

- [ ] `src/lib/db/migrations/` හි නව ගොනු තිබේ නම්:
  - [ ] සෑම සංක්‍රමණයක්ම දුර්වලයි (`CREATE TABLE IF NOT EXISTS`, ආදිය)
  - [ ] ගණුදෙණු වලින් ඔතා ඇති සංක්‍රමණ
  - [ ] නිවැරදිව අංකනය කර ඇත (අනුපිළිවෙලෙහි හිඩැස් නොමැත)
- [ ] නැවුම් ස්ථාපනය පරීක්ෂා කරන්න: `~/.omniroute/omniroute.db` මකා `npm run dev` ධාවනය කරන්න
- [ ] පවතින ස්ථාපනය මත පරීක්ෂා කරන්න: උපස්ථ DB, සංක්‍රමණය ධාවනය කරන්න, යෝජනා ක්‍රමය සත්‍යාපනය කරන්න
- [ ] සංක්‍රමණය වගු නැවත ලියන්නේ නම්WAL ගොනු (`-wal`, `-shm`) නිවැරදිව හසුරුවනු ලැබේ

### සපයන්නාගේ නාමාවලිය (Zod වලංගු)

- [ ] `src/shared/constants/providers.ts` Zod යෝජනා ක්‍රමය පැටවීමේ වේලාවේදී වලංගු වේ
  - [ ] සියලුම සැපයුම්කරුවන්ට අවශ්‍ය ක්ෂේත්‍ර ඇත (`id`, `label`, `kind`, ආදිය.)
  - [ ] `freeNote` නව නොමිලේ සපයන්නන් සඳහා ලබා දී ඇත
  - [ ] OAuth සපයන්නන් `src/lib/oauth/constants/oauth.ts` හි `oauthConfig` ලියාපදිංචි කර ඇත
- [ ] නව සැපයුම්කරු එකතු කර ඇත්නම්: `open-sse/executors/` හි අනුරූප විධායකය
- [ ] OpenAI ආකෘතිය නොවන නම්: `open-sse/translator/` හි පරිවර්තකය
- [ ] `open-sse/config/providerRegistry.ts` හි ලියාපදිංචි වූ ආකෘති
- [ ] `tests/unit/` ආවරණ සැපයුම්කරු වර්ගීකරණය සහ මාර්ගගත කිරීමේ ඒකක පරීක්ෂණ

### වැඩතලය (Electron)

`electron/` වෙනස් වී ඇත්නම්:

- [ ] `npm run electron:smoke:packaged` සමත් වේ
- [ ] අවම වශයෙන් `:win`, `:mac`, `:linux` වලින් එකක් සඳහා පරීක්‍ෂා කර ඇත
- [ ] කේත අත්සන් කිරීමේ සහතික කල් ඉකුත් වී නැත (අත්සන් කරන්නේ නම්)
- [ ] `electron/package.json` අනුවාදය root `package.json` සමඟ ගැලපේ
- [ ] `stable` වෙත නිකුත් කරන්නේ නම් ස්වයංක්‍රීය යාවත්කාලීන නාලිකා දර්ශකය යාවත්කාලීන වේ

### පිරිසැලසුම සාදන්න

ගබඩාව — වෙනස් නිමැවුම් නාමාවලි තුනක් භාවිතා කරයි, ඒවා කිසි විටෙකත් මිශ්‍ර නොකරයි:

| නාමාවලිය   | අරමුණ                                                         | ලුහුබැඳ ගියාද?         |
| --------- | ------------------------------------------------------------ | ------------------- |
| `src/`    | යෙදුම් මූලාශ්රය (TypeScript / TSX)                               | ඔව්                  |
| `.build/` | අතරමැදි — `next build` ප්‍රතිදානය (`distDir`) සාදන්න             | නැත (නොසලකා හරින ලද) |
| `dist/`   | නැව්ගත කළ හැකි npm බණ්ඩලය — `assembleStandalone` මගින් එකලස් කර ඇත | නැත (නොසලකා හරින ලද) |

> **ක්රියාකරු සටහන:** දුරස්ථ VPS රූප නාමාවලිය `/usr/lib/node_modules/omniroute/app/` ලෙස පවතී. පමණක්** in-repo** ගොඩනැගීමේ ප්‍රතිදානය ගෙන යන ලදී (`app/` → `dist/`). නිපුණතා rsync `dist/` අන්තර්ගතයන් දුරස්ථ `app/` dir — වෙත යෙදවීම VPS මාර්ගය වෙනස් කිරීම අවශ්‍ය නොවේ.

**තනි ගොඩනැගීමේ ප්රවාහය:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

NOT ධාවනය `npm run build` කරන්න, ඉන්පසු — භාවිතා කිරීම සඳහා වෙනම `npm run build:cli` එකක් යොදන්න `npm run build:release` එය එක් විධානයකින් + සෙන්ටිනල් නැවත ගොඩනැගීම සිදු කරයි.

### කෞතුක භාණ්ඩ වලංගුකරණය

- [ ] `npm run build:release` සාර්ථක වන අතර `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` පිරිසිදු — no `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, හෝ වෙනත් දේශීය අපද්‍රව්‍ය
- [ ] ගොඩනැගීමෙන් පසුව `dist/server.js` පවතී
- [ ] විකල්ප දේශීය ඇසුරුම් කරන ලද ධාවන කාල දුම: `npm run dev:candidate -- validate` පසු `npm run dev:candidate -- build` හුදකලා `DATA_DIR` මත අසුරන ලද තාරබෝල බූට් කර `/api/health` + `/v1/models` පරීක්ෂා කරයි ( [දායකත්ව රන් මාවත](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) බලන්න)

### ටැග් කිරීම සහ මුදා හැරීම

- [ ] `/generate-release-cc` ධාවනය කරන්න (Claude කේත කුසලතාව):
  - ටැග් `vX.Y.Z` නිර්මාණය කරයි
  - ටැගය සහ ශාඛාව තල්ලු කරයි
  - චේන්ජ්ලොග් බොඩි සමඟ GitHub නිකුතුව විවෘත කරයි
  - Electron ස්ථාපකයන් අමුණන්න (ඉදි කර ඇත්නම්)
- [ ] හෝ අතින්:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### යොදවන්න

නිපුණතා යෙදවීම සැහැල්ලු rsync ප්‍රවාහය — no `npm pack`, no `npm i -g` භාවිතා කරන්න:

- [ ] ඉලක්කයට ගැලපෙන යෙදවීමේ කුසලතාව භාවිතා කරන්න:
  - `/deploy-vps-local-cc` — දේශීය VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — දෙකම
- [ ] යෙදවීමට පෙර, `dist/BUILD_SHA` == `git rev-parse --short HEAD` තහවුරු කරන්න
- [ ] ගොඩනැගීම `node_modules` සත්‍ය වන තැන ධාවනය විය යුතුය (ප්‍රධාන පිටවීම හෝ `npm ci`'d worktree — NOT a symlinked worktree)
- [ ] දුම් පරීක්ෂාව යොදවා ඇති අවස්ථාව:
  - `/dashboard/health` → චෙක් අනුවාද තන්තු ගැලපීම් නිකුතුව විවෘත කරන්න
  - දන්නා සැපයුම්කරුවෙකුට එරෙහිව `/v1/chat/completions` ඉල්ලීමක් ක්‍රියාත්මක කරන්න
  - `/api/monitoring/health` ආපසු `CLOSED` පරිපථ කඩනයන් සත්‍යාපනය කරන්න
  - MCP ප්‍රවාහන ප්‍රතිචාර තහවුරු කරන්න (`/mcp` HTTP, `/mcp-sse` SSE)

### පසු මුදා හැරීම

- [ ] `/capture-release-evidences-cc` ධාවනය කරන්න (Claude කේත කුසලතාව)
  - නව විශේෂාංග WebP screenshots/recordings ග්‍රහණය කරයි
  - සටහන් / බ්ලොග් සටහන නිකුත් කිරීමට අමුණන්න
- [ ] නිකුතු නිවේදනය සමඟ GitHub සාකච්ඡා / Discord යාවත්කාලීන කරන්න
- [ ] ඊළඟ අනුවාදය සඳහා සන්ධිස්ථානය විවෘත කරන්න
- [ ] විවේචනාත්මක නම්: ඇප්-තුළ බැනරය සඳහා සාකච්ජාව හෝ `news.json` හි පළ කරන්න

### රේඩාර් මහජන දියත් කිරීමේ දොරටුව

රේඩාර් නිවේදනය හිතාමතාම `active: false` සමඟ කැපවී ඇත. පහත දැක්වෙන සෑම අයිතමයක්ම සාක්ෂි දැරීමෙන් පසුව සක්‍රිය කිරීම වෙනම වෙනස් කිරීමකි:

- [ ] ගොඩගැසී ඇති සියලුම රේඩාර් PRs ඒකාබද්ධ කර ඇති අතර මුදා හැරීමේ ඉඟිය CI කොළ පාටයි
- [ ] රේඩාර් තිර පෙරනිමියෙන් පෙනෙන බව යොදවා තහවුරු කරන්න
- [ ] නම් කරන ලද රේඩාර් ධාරකය මත `GET /planos`, `/termos`, `/privacidade`, සහ `/reembolso` දුම් දමන්න
- [ ] වාර්තා ක්‍රියාකරු identity/contact/address සහ පුද්ගලික සේවයේ හිමිකරු-අනුමත නීති සමාලෝචනය
- [ ] Exercise Stripe Checkout සහ අත්සන් කරන ලද webhook පරීක්‍ෂණ ආකාරයෙන් පමණි
- [ ] අනුමත sender/domain සමඟ එක් සංකේතාත්මක ගනුදෙනු-ඊමේල් බෙදාහැරීමක් අභ්‍යාස කරන්න
- [ ] උපස්ථ ප්‍රතිසාධනය සහ එක් අධීක්ෂණය කරන ලද, අයවැය ආවරණය කළ පර්යේෂණ ධාවනය ඔප්පු කරන්න
- [ ] පරිත්‍යාග සාක්ෂි පිළිගැනීමට පෙර BRL/PIX සමාලෝචන ප්‍රතිපත්තිය අනුමත කරන්න
- [ ] පෙර දොරටු වලින් පසුව පමණක් පොදු පිටවීම සබල කරන්න, පසුව නව `news.json` ID සක්‍රිය කරන්න
- [ ] මුල් පිටුව බැනරය දේශීයකරණය කළ පිටපතක් භාවිතා කරන බව තහවුරු කර පැරණි ID ඉවත දැමූ පසු නව ID නැවත දිස් වේ

## Embedded Services smoke (v3.8.4+)

Embedded services වෙනස්කම් ඇතුළත් ඕනෑම release එකක් නිකුත් කිරීමට පෙර, පහත දෑ සත්යාපනය කරන්න:

### Fresh-DB boot (migration collisions හඳුනා ගනී — v3.8.4 hotfix එකෙන් පසු එක් කරන ලදී)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — boot වීමට තත්පර 10ක් රැඳී සිටින්න
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` මඟින් `"9router"` ලබා දෙයි (404 නොවේ, 500 නොවේ). `071_services.sql` migration එක යෙදී ඇති බවත් row එක seed කර ඇති බවත් තහවුරු කරයි.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` මඟින් rows 3ක් ලබා දෙයි.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` මඟින් rows 2ක් ලබා දෙයි (`070_webhooks_kind_metadata.sql` යෙදී ඇති බව තහවුරු කරයි).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` සාර්ථක වේ — අනාගත collisions වලින් ආරක්ෂා කරයි.

### 9Router

- [ ] `POST /api/services/9router/install` මිනිත්තු 2කට අඩු කාලයකදී `installedVersion` සමඟ 200 ලබා දෙයි
- [ ] `POST /api/services/9router/start` තත්පර 30කට අඩු කාලයකදී 200 සහ `state: "running"` ලබා දෙයි
- [ ] `GET /api/services/9router/status` මඟින් `health: "healthy"` වාර්තා කරයි
- [ ] `"model": "9router/auto/..."` සමඟ `POST /v1/chat/completions` 200 ලබා දෙයි (9Router හරහා end-to-end routing)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` proxy එක තුළ 9Router native UI render කරයි (සෘජු `127.0.0.1:port` iframe එකක් නොවේ)
- [ ] `POST /api/services/9router/rotate-key` මඟින් `{ keyRotated: true }` ලබා දෙන අතර service එක පිරිසිදුව නැවත ආරම්භ වේ
- [ ] `POST /api/services/9router/stop` 200 සහ `state: "stopped"` ලබා දෙයි
- [ ] `GET /api/services/9router/logs?tail=50` මඟින් මෑත පේළි අඩංගු `snapshot` event එකක් සහිත SSE stream එකක් ලබා දෙයි
- [ ] PATH තුළ `npm` නොමැති environment එකක install කිරීම, මිත්රශීලී (stack trace නොවන) error message එකක් සමඟ 500 ලබා දෙයි

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` මිනිත්තු 2කට අඩු කාලයකදී 200 ලබා දෙයි
- [ ] `POST /api/services/cliproxy/start` තත්පර 30කට අඩු කාලයකදී 200 සහ `state: "running"` ලබා දෙයි
- [ ] `GET /api/services/cliproxy/status` මඟින් `health: "healthy"` වාර්තා කරයි
- [ ] `POST /api/services/cliproxy/stop` 200 සහ `state: "stopped"` ලබා දෙයි
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE stream එකක් ලබා දෙයි

### Security regression

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` මඟින් `403 LOCAL_ONLY` ලබා දෙයි
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` මඟින් `403 LOCAL_ONLY` ලබා දෙයි
- [ ] `/api/services/*` වෙතින් ලැබෙන error responses තුළ `err.stack` හෝ absolute file paths අඩංගු නොවේ

## v3.8.0+ checks

ඕනෑම v3.8.x release එකක් නිකුත් කිරීමට පෙර, පහත අමතර අයිතම සත්යාපනය කරන්න:

- [ ] `omniroute --tray` macOS මත boot වේ (`systray2` `~/.omniroute/runtime/` තුළ ස්ථාපනය කර ඇත)
- [ ] `omniroute --tray` Linux මත boot වේ (DISPLAY අවශ්යයි; එය සකසා නොමැති විට graceful error එකක් ලබා දෙයි)
- [ ] `omniroute --tray` Windows මත boot වේ (PowerShell NotifyIcon, අමතර binaries නොමැත)
- [ ] `omniroute config tray enable` autostart entry එකක් සාදයි; disable කිරීමෙන් එය ඉවත් කරයි
- [ ] `npm install -g omniroute@<this-version>` fatal exit එකකින් තොරව postinstall ධාවනය කරයි
- [ ] Update path එක optional deps රඳවා ගනී: `omniroute update --apply` සහ auto-updater
      `npm install -g … --include=optional` ධාවනය කරන බැවින් `optionalDependencies` (`better-sqlite3`,
      `keytar`, `tls-client`, සහ llmlingua SLM stack එක: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) update එකකින් පසුවද පවතී. Ultra `modelPath` SLM tier එකට
      tinybert model එකද අවශ්ය වන අතර, එය පළමු භාවිතයේදී `${DATA_DIR}/models/llmlingua` වෙත
      ස්වයංක්රීයව download වේ. ඉන්පසු postinstall
      (`scripts/build/colocateOptionals.mjs`) මඟින් SLM optional closure එක `dist/node_modules` වෙත
      co-locate කරයි, එවිට worker එක SINGLE `@huggingface/transformers` ^4.2.0
      instance එක resolve කරයි — standalone trace bundles මඟින් transformers පමණක් bundle කරන අතර, dynamically-imported
      optionals bundle නොකරයි. එබැවින් මෙය නොමැති විට worker එක root හි transformers භාවිතයෙන්
      llmlingua-2 load කරන අතර SLM tier එක නිහඬව fail-open වේ.
- [ ] `.env` නොමැති විට `omniroute status` ක්රියා කරයි (CLI token path, loopback only)
- [ ] `curl http://localhost:20128/api/shutdown` මඟින් 401 ලබා දෙයි (සෑම විටම ආරක්ෂිත route එකකි)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` මඟින් 401 ලබා දෙයි (loopback guard)
- [ ] පළමු run එකේදී SQLite runtime එක `bundled` ලෙස resolve වේ (platform එකට වලංගු bundled binary එකකි)
- [ ] `node_modules/better-sqlite3` මකා දැමූ විට SQLite runtime එක `runtime` වෙත fallback වේ
- [ ] Smart MCP filter එක සැබෑ `playwright-mcp browser_snapshot` output compress කරයි (අවම වශයෙන් 50% reduction)
- [ ] `skills/omniroute*/SKILL.md` files 10ම raw GitHub URL හරහා public ලෙස fetch කළ හැක
- [ ] Fresh setup එකකදී Onboarding wizard එක "How It Works" tier tour step එක පෙන්වයි
- [ ] Home dashboard tier coverage widget එක configured/active counts පෙන්වයි

---

## 3.9.0 LTS කප්පාදුව (3.8.58 හි පෙරහුරු කරන ලදී)

v3.8.59 න් පසු ඊළඟ අනුවාදය 3.9.0 වන අතර, එහි tip එක දිගුකාලීන ශාඛා දෙකක් බවට පත්වේ:
`stable/v3` (v3 LTS රේඛාව, npm `latest`) සහ `develop` (v4, 4.0.0 දක්වා වැඩි කර ඇති, npm
`nightly`). ශාඛා/චැනල් ආකෘතිය, forward-port සහ ලේබල
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) හි ඇත; සැලැස්ම [ROADMAP](../../ROADMAP.md) (Phase 3) හි ඇත. කප්පාදුව එක් වරක් ක්රියාත්මක වේ;
3.8.58 එය fork එකක ආරම්භයේ සිට අවසානය දක්වා පෙරහුරු කරන අතර, 3.8.59
[GO/NO-GO checklist](./LTS_GO_NO_GO.md) සමඟ අවසන් වේ.

### වියළි ධාවනය (කියවීමට පමණි, ඕනෑම වේලාවක ආරක්ෂිතයි)

```bash
npm run release:dry-run-lts-cut                       # සැබෑ කප්පාදුව: HEAD වෙතින් 3.9.0, පෙර tag එක v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # මූලාශ්ර commit එක ස්ථිර කරන්න
```

`scripts/release/dry-run-lts-cut.mjs` කිසිවක් ක්රියාත්මක නොකරයි: එය git සහ `gh` කියවා
සම්පූර්ණ අනුක්රමය මුද්රණය කරයි — පූර්ව කොන්දේසි (මූලාශ්රය resolve වේ, මූලාශ්ර repository එකට සම්පූර්ණ ඉතිහාසය ඇත —
shallow clone එකකට `stable/v3` push කළ නොහැක, receiving පැත්ත පළමු grafted parent හිදී pack එක ප්රතික්ෂේප කරයි, එබැවින්
සම්පූර්ණ clone එකකින් කප්පාදු කරන්න හෝ පළමුව `git fetch --unshallow origin` ක්රියාත්මක කරන්න — පෙර
tag එක පවතී, `package.json` යනු ඉලක්ක අනුවාදයයි, `release-freeze` issue එකක් විවෘතව ඇත, පවතින release branch එකක
විවෘත `Release branch not green` issue එකක් නොමැත
— නොපවතින ශාඛාවක් `?` unknown ලෙස වාර්තා කරයි, කිසිවිටෙක green ලෙස නොවේ — omni-queue මඟින් release PR land කරයි (G11: `config/merge-queue/config.json` වලංගුය, එහි
`bases` මඟින් release branch කළමනාකරණය කරයි, `mode` `live` වේ, එහි label එක පවතී), `release/*` ruleset එක මකා දැමීම සහ force-push කිරීම තවමත් අවහිර කරයි, සහ
`stable/v3` සහ `develop` තවමත් නොපවතී), ශාඛා පියවර දෙක, dormant-workflow
triggers සහ `if:` conditions සත්ය වන්නේ කුමන ඒවාද (සහ repository variable එකකින් gated වන හෝ canonical repository එකට
pinned වන කුමන ඒවාද), අපේක්ෂිත dist-tags (`latest` → 3.9.0, `next` සහ
`nightly` හිස්) සහ rollback එක. Exit `0` = `RESULT: READY`, `1` = අවහිර කරන පූර්ව කොන්දේසියක්
අසමත් විය (`✗`), `2` = භාවිත දෝෂයකි. `--advisory <id,...>` මඟින් check එකක් warning (`!`) දක්වා පහත හෙළයි,
නමුත් එය සඟවන්නේ නැත.

3.9.0 release freeze එක තවමත් විවෘතව පවතින අතරතුර සැබෑ කප්පාදුවේ dry-run එක ක්රියාත්මක කරන්න — ශාඛා නිර්මාණය කරන්නේ tag එකෙන් පසුවත් Phase 12c මඟින් freeze එක ඉවත් කිරීමට පෙරත්ය.

### 3.8.58 පෙරහුරුව (fork පමණි)

```bash
# 1. පෙරහුරු පරාමිතීන් සමඟ වත්මන් tip එක මත dry-run ක්රියාත්මක කරන්න
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK remote එකකට එරෙහිව ක්රියාත්මක කරන්න (origin හෝ canonical
#    repository එක වන URL එකක් සහිත ඕනෑම remote එකක් ප්රතික්ෂේප කෙරේ; සෑම පියවරක්ම terminal හි තහවුරු කිරීමක් ඉල්ලයි)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. fork එකේ dormant workflows පරීක්ෂා කරන්න (dry-run මඟින් canonical-repository
#    pin එකක් වාර්තා කරන ස්ථානවල workflow_dispatch), ඉන්පසු rollback කරන්න
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit එක git plumbing සමඟ ගොඩනඟනු ලැබේ (working tree එකට කිසිදු බලපෑමක් නොකර) සහ cycle-open commit එකක් ලෙස එකම ගොනු පහ වැඩි කරයි: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` සහ `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG කොටස සහ එහි i18n mirrors, එහි පළමු PR එකට පෙර, පසුව `develop` මත විවෘත කෙරේ. script එක කිසිවිටෙක npm dist-tags වෙනස් නොකරයි — ඒවා scratch package එකක පෙරහුරු කරන්න.

### PR පෙරදසුන් artifact (එක් වරක් ගොඩනඟා, එම bytes ම ප්රවර්ධනය කරන්න)

`.github/workflows/preview-artifact.yml` මඟින් PR head එකකින් එක් production tarball එකක් ගොඩනඟා එම නිවැරදි build එක වලංගු කරයි (#8084 slice (a)). එකම repository හි PR පමණි; කිසිවක් publish නොකෙරේ.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # හෝ `preview-artifact` label එක එක් කරන්න
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # පෙරදසුන් ස්ථාපනය
```

ධාවනය `npm ci`, `npm run build:release`, `npm run check:pack-artifact` ක්රියාත්මක කර, tarball එක pack කර,
`npm run check:pack-boot` (ව්යාජ secrets, තාවකාලික data dir) ක්රියාත්මක කර, නැවත pack කර digest එක සමාන නොවේ නම් අසමත් වේ, ඉන්පසු `artifact-identity.json` (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) සටහන් කර වෙනම job එකකින් tarball එකට attestation ලබා දෙයි. පෙරදසුනක් ප්රවර්ධනය කිරීම යනු එම tarball එක ස්ථාපනය කිරීමයි: මූලාශ්රයෙන් කිසිවිටෙක නැවත build නොකරන්න.

### කප්පාදුව (3.9.0, GO පසුව)

1. GO [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) හි සටහන් කර ඇත.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` මඟින් `RESULT: READY` මුද්රණය කරයි.
3. dry-run මඟින් මුද්රණය කරන commands භාවිතයෙන් `origin` මත ශාඛා අතින් නිර්මාණය කරන්න —
   script එක `origin` වෙත push කිරීම ප්රතික්ෂේප කරයි. සමාලෝචනය කළ develop commit එකක් නැවත භාවිත කිරීමට, පළමුව ඔබේ fork එකට එරෙහිව 3.9.0 tip මත `--execute` පෙරහුරුව ක්රියාත්මක කරන්න; එය SHA දෙකම මුද්රණය කරයි, එම commits push කළ හැක:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. පළමු PR එක ඇතුළත් වීමට පෙර `stable/v3` සහ `develop` ආරක්ෂා කරන්න (rulesets + merge queue).
5. නිද්රාගත workflows ශාඛාව පැවතීම අනුව සක්රිය වේ: `forward-port.yml` (`stable/v3` වෙත push කිරීමේදී), `validate-stable-pr.yml` (`stable/v3` වෙත ඇති PR සඳහා) සහ `nightly-v4-build.yml` (`develop` build කරයි). Go-live කිරීමට පෙර, repository secret එකක් ලෙස `secrets.FORWARD_PORT_TOKEN` සකසන්න (එවිට forward-port PR සඳහා CI ක්රියාත්මක වේ); nightly ප්රකාශනය, හිමිකරු repository variable එකක් වන `vars.NIGHTLY_PUBLISH` වෙත `true` සකසා `npm` Trusted Publishing විසින් `nightly-v4-build.yml` පිළිගන්නා තෙක් අක්රියව පවතී. Channel resolution සිදු කරන්නේ `scripts/release/dist-tag.mjs` වන අතර, `npm-publish.yml` ද භාවිත කරන්නේ එම resolver එකමය.
6. Channels සත්යාපනය කරන්න: `npm view omniroute dist-tags --json` මඟින් `latest` = 3.9.0 ලෙස පෙන්විය යුතු අතර, v4 ප්රකාශනය වන තෙක් `next` / `nightly` නොතිබිය යුතුය.
7. අවශ්ය නම් rollback කරන්න: `git push origin --delete refs/heads/stable/v3 refs/heads/develop` සහ `npm dist-tag add omniroute@3.8.59 latest`.

---

## ආපසු හැරවීම

නිකුතුවේ තීරණාත්මක ගැටලුවක් තිබේ නම්:

1. `gh release edit vX.Y.Z --prerelease` (එය නවතම නිකුතුව නොවන ලෙස සලකුණු කරයි)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (පරිශීලකයන් විසින් තවමත් භාවිතයට ගෙන නොමැති නම් පමණි)
3. නැතහොත්: `release/vX.Y.0` මත හදිසි නිවැරදි කිරීමක් → පැච් නිකුතුව `vX.Y.(Z+1)`
4. GitHub Discussions සහ Discord හරහා වහාම දැනුම් දෙන්න

## දැඩි නීති

- `main` වෙත කිසිවිටෙක සෘජුව commit නොකරන්න
- `main` හෝ `release/*` ශාඛා වෙත `git push --force` කිසිවිටෙක භාවිත නොකරන්න
- Husky hooks (`--no-verify`) කිසිවිටෙක මඟ නොහරින්න
- රහස්, අක්තපත්ර හෝ `.env` ගොනු කිසිවිටෙක commit නොකරන්න
- Coverage ≥60/60/60/60 (ප්රකාශන/පේළි/ශ්රිත/ශාඛා) ලෙස පවත්වා ගත යුතුය
- `src/`, `open-sse/`, `electron/` හෝ `bin/` තුළ නිෂ්පාදන කේතය වෙනස් කරන විට සෑම විටම පරීක්ෂණ එක් කරන්න හෝ යාවත්කාලීන කරන්න

## ස්වයංක්රීය සමමුහුර්ත පරීක්ෂාව

PR එකක් විවෘත කිරීමට පෙර ලේඛන සමමුහුර්ත ආරක්ෂක පරීක්ෂාව දේශීයව ධාවනය කරන්න:

```bash
npm run check:docs-sync
```

CI විසින්ද මෙම පරීක්ෂාව `.github/workflows/ci.yml` හි (lint කාර්යය තුළ) ධාවනය කරයි.
