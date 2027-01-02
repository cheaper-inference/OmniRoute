# Release Checklist (Հայերեն)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [gu](../../../gu/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> Հեշտացված թողարկման հոսք, որն օգտագործում է Claude Code-ի հմտությունները ավտոմատացման համար:
>
> **Պահպանեք queue/branch կանաչը թողարկումների միջև.** տե՛ս [RELEASE_GREEN.md](./RELEASE_GREEN.md) (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly). Վազում այս պարբերաբար — եւ հատկապես** առաջ** այս ստուգաթերթը — դարձնում է PR թողարկումը սկսել կանաչ:

## Կարճ տարբերակ

```bash
# 1. Բարձրացրեք տարբերակը + ստեղծեք CHANGELOG (հմտություն)
/version-bump-cc patch    # կամ minor/major

# 2. Տեղային միջավայրում գործարկեք որակի ստուգումը
npm run check              # lint + թեստեր
npm run test:coverage      # ծածկույթի ամբողջական շեմ (60/60/60/60)

# 3. Հավաքեք և կատարեք նախնական ստուգում
npm run build
npm run test:e2e           # ընտրովի է, բայց խորհուրդ է տրվում

# 4. Ստեղծեք թողարկումը (հմտություն)
/generate-release-cc

# 5. Տեղակայեք (հմտություն)
/deploy-vps-both-cc        # կամ akamai-cc / local-cc

# 6. Հավաքեք թողարկման ապացույցները (հմտություն)
/capture-release-evidences-cc
```

## npm Trusted Publishing (կանխադրված է v3.8.51-ից) — բեմադրվել է խնդրանքով, ուղղակի որպես հետադարձ

`npm-publish.yml` հրապարակում է միջոցով** npm Trusted Publishing (OIDC)** լռելյայնորեն. `stage-npm` աշխատանքը (github-հոսթինգ) փոխանակում է GitHub ի id-token-ը կարճատև npm հավատարմագրով այդ գործարկման համար — ոչ երկարատև npm նշան պահոցի գաղտնիքներում, ոչ 2FA հուշում, կցված ծագում: Դա շրջանցող npm պատժամիջոցներն են, երբ 2FA-ն շրջանցող նշանները հեռացվում են. այն վերականգնում է լիովին ավտոմատ հոսքը, որն ուներ նախագիծը մինչև v3.8.48՝ պահպանելով WS1.3 երաշխիքը (արտահոսած նշանը չի կարող միայնակ հրապարակել — չկա նշան):

**Միանգամյա կարգավորում (սեփականատեր).** npmjs.com → փաթեթ `omniroute` → Կարգավորումներ → _Trusted Publisher_ → GitHub. սեփականատեր `diegosouzapw`, repo `OmniRoute`, աշխատանքային հոսք `npm-publish.yml` (միջավայր՝ ոչ մեկը): Քանի դեռ դա գոյություն չունի, ավտոմատ քայլը ձախողվում է `ENEEDAUTH` ով. նորից ուղարկել `publish_mode=staged` ով (ներքևում) կամ `direct`:

**Պահանջվում է յուրաքանչյուր պիտակից առաջ.** ուղարկել `npm-publish.yml` `dry_run=true` ով վերջնական հանձնման վրա: Այն կառուցում, փաթեթավորում, կոշիկներ և տեղադրում է tarball-ը այնպես, ինչպես դա անում է հրապարակումը, առանց հրապարակելու. գործարկման ամփոփագիրը գրանցում է SHA-256 ը:

```bash
gh workflow run npm-publish.yml --ref release/vX.Y.Z -f dry_run=true   # dry_run defaults to false, which publishes
```

- **Կանաչ** նշանակում է `publish` և ամեն `validate-npm-install` ոտքը հաջողվել է, և հրատարակչական աշխատանքները բաց են թողնվել:
- **Կարմիր** նշանակում է ոչ մի պիտակ. ամրացրեք արձակման ճյուղը և փորձեք նոր գլուխը:
- Կրկին փորձեք, երբ առաքված ֆայլը փոխվել է փորձից հետո, կամ երբ այն ավելի քան 24 ժամ է. `npm install` լուծում է կախվածության միջակայքերը գործարկման օրը:
- Պիտակը շարունակվում է `main` ի կատարման վրա: Գործարկել `git fetch origin main`. Եթե `git diff --name-only <rehearsed commit> origin/main` թվարկում է առաքվող ֆայլ, փորձեք նաև `main` (`--ref main`):

### Բեմական հրատարակություն (ըստ ցանկության — `publish_mode=staged`)

npm-publish աշխատանքային հոսքն այլևս ուղղակիորեն չի հրապարակվում. այն բեռնում է փաթեթավորված tarball-ը (`check:pack-boot`) և այնուհետև գործարկում `npm stage publish` — ճշգրիտ բայթերը կայանված են գրանցամատյանում,** տեղադրման ենթակա չէ** մինչև սեփականատերը հաստատի: Մարդկային 2FA դարպասը շարժվեց AFTER համար, ոչ թե դրանից առաջ:

**Աշխատանքային ընթացքից հետո սեփականատերերի հոսքը կանաչ է դառնում.**

1. `npm stage list omniroute` — գտեք փուլի id-ը (նաև տպված է աշխատանքային հոսքի ամփոփագրում):
2. `npm stage download <id>` փուլային բայթերը ( CI `npm run check:pack-boot` տրվում →→
3. `npm stage approve <id>` — 2FA հուշում է IS հրապարակել: `npm stage reject <id>` մերժում է.
4. Հետհրապարակման ցանց. հետհրապարակման ստուգիչը (v3.8.49 պլանի WS1.4) տեղադրում է հրապարակված տարբերակը հանրային ռեեստրից մաքուր կոնտեյներով և բեռնաթափում այն:

**Արտակարգ իրավիճակների վերադարձ.** `workflow_dispatch` `publish_mode=direct` ով վերականգնում է ժառանգական անմիջական `npm publish` (օգտագործել միայն այն դեպքում, եթե բեմադրությունն ինքն իրեն սխալ է պահում. գրանցել ինչու):

**Միանգամյա կարծրացում (սեփականատեր, npmjs.com):** կարգավորեք Trusted Publisher-ը `omniroute` համար միայն փուլային ռեժիմում, որպեսզի արտահոսած երկարատև նշանը չկարողանա `npm publish` ուղղակիորեն ցանկացած վայրից, որտեղ — CI կարող է միայն բեմադրել. միայն սեփականատիրոջ 2FA թողարկումները:

**Կոտրված արտեֆակտ խաղագիրք (անփոփոխ).** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` որպես լռելյայն ռեֆլեքս (րոպե, շրջելի); `npm unpublish` միայն 72h/no-dependents պատուհանի ներսում և երբեք որպես առաջին քայլ: Docker. երբեք մի վերաշարադրիր տարբերակի պիտակը — հետադարձը `latest` ին վերադարձնում է վերջին լավ ամփոփումը:

**Docker Hub `latest` (պահանջվում է յուրաքանչյուր կայուն SemVer հրապարակման համար).** `docker-publish` աշխատանքային հոսքը պետք է հատկորոշվի** երկուսն էլ** `X.Y.Z` եւ, երբ `should-promote-latest.sh` համաձայնում է սա ամենաբարձր կայուն SemVer, `:latest` հետ** նույն մարսողությունը** . Աշխատանքից հետո. Hub `latest` digest-ը հավասար է նոր SemVer digest-ին և `last_updated` տեղափոխվածին: Մի թողեք `:latest` ավելի հին նախագծում, մինչդեռ թողարկման նշումները խոսում են շտկումների մասին, որոնք գոյություն ունեն միայն git-ում: Կազմեք արագ մեկնարկներ, օգտագործեք `:latest`; GitOps պետք է շարունակի կապել `X.Y.Z`: Տես [Docker թողարկման ալիքները](../guides/DOCKER_GUIDE.md#release-channels) և #10317:

**Docker Hub կազմակերպության պահոց (`cheaperinference/omniroute`):** Docker Hub-ը չի կարող պահեստը տեղափոխել անվանատարածքների միջև, ուստի `diegosouzapw/omniroute` պահպանում է իր ձգման պատմությունը և յուրաքանչյուր թողարկում, իսկ `docker-publish` ի `mirror-org-dockerhub` աշխատանքը պատճենում է յուրաքանչյուր թողարկված տարբերակը (և `:latest`, երբ առաջխաղացվում է) `ghcr.io/cheaper-inference/omniroute` ից կազմակերպության պահեստ: Դրան անհրաժեշտ են `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` գաղտնիքները; առանց դրանց աշխատանքը մնում է կանաչ՝ «Docker Hub org mirror-ը բաց է թողնվել» նախազգուշացումով, իսկ մյուս գրանցամատյանները սովորաբար հրապարակվում են: Ավելի ուշ այնտեղ թողարկված տարբերակը հրապարակելու համար գործարկեք** Գործողություններ → Հայելի Docker պատկերը Docker Hub org → Գործարկել աշխատանքային հոսքը** `version=X.Y.Z` ով (և `promote_latest` ամենաբարձր կայուն տարբերակի համար). այն պատճենում է առկա պատկերները, առանց վերակառուցման: Այդ պահեստի Docker Hub-ի ակնարկը սահմանվում է ձեռքով. API, որոնք այն խմբագրում են, մերժում են Կազմակերպության մուտքի նշանները: Տեղադրեք `deploy/dockerhub/README.md` ի բովանդակությունը, նույն ֆայլը, որը հրապարակման աշխատանքային հոսքն ուղարկում է `diegosouzapw/omniroute` ին:

The same workflow also copies every release to the legacy GHCR package `ghcr.io/diegosouzapw/omniroute` until 2027-06-30, so installs still pinned to it keep updating; its index carries a "moved to `ghcr.io/cheaper-inference/omniroute`" description. It needs the `GHCR_LEGACY_TOKEN` secret (a classic personal access token of `diegosouzapw` with `write:packages`); without it that job skips with a "Legacy GHCR mirror skipped" warning.

### Սառեցված թողարկման թեկնածուի պատկեր

`docker-publish` բաց է թողնում մղումները դեպի թողարկման ճյուղ, երբ այն դադարում է լինել լռելյայն ճյուղ: Նախքան հատկորոշելը, ձեռքով գործարկեք**Docker թեկնածուի պատկեր** `ref` ով դրված է սառեցված թողարկման ճյուղին կամ ամբողջական commit SHA: Աշխատանքային հոսքը կառուցում է պատկերը, ծխի փորձարկում է մուտքի և անցաբառերի ստեղները և լռելյայն պահում է պատկերը որպես 3-օրյա գործարկվող արտեֆակտ՝ առանց այն հրապարակելու:

### DigitalOcean Marketplace-ի պատկեր

Երբ աշխատանքային հոսքը հասնում է լռելյայն ճյուղին, [DigitalOcean Marketplace-ի պատկերի աշխատանքային հոսքը](../../.github/workflows/digitalocean-marketplace.yml) կարող է հետևել հաջող ընթացքին** Հրապարակել Docker Hub-ում** վազել կայուն պիտակի համար: Պահեստի `DO_MARKETPLACE_AUTO` փոփոխականը կանխադրված է ձեռքով ուղարկել միայն այն ժամանակ, երբ կարգավորված չէ կամ `off`: Օգտագործեք `build` լուսանկարի և HTTPS ծխի թեստի համար կամ `submit` ստուգված լուսանկարը վերանայման ուղարկելու համար: Ավտոմատ կերպով գործարկում է բաց թողնված տարբերակները առկա պատկերով:

Ձեռքով ուղարկեք թողարկման տարբերակով վերակառուցելու համար: Լռելյայն `submit=false` կառուցումներ և ծխի թեստեր; `submit=true` նույնպես ներկայացնում է. Երկու գործարկիչները պահանջում են համապատասխանող ամփոփումներ թողարկման պիտակի և `cheaperinference/omniroute:latest` համար: Տեսեք [պատկերի հավաքածուն](../../deploy/digitalocean/README.md) ՝ հավատարմագրերի և ցուցակի ստուգման համար:

## Թեժ շտկումների արագ ուղի (պիտակ՝ `hotfix`)

`hotfix` պիտակով PR-ը շրջանցում է CI-ի ծանր մատրիցը (9-շարդանոց E2E, ծածկույթի շեմի բարձրացում,
quality-gate, quality-extended) և պահպանում է արագ, բարձր ազդանշանային ստուգումները՝ build,
unit շարդեր, integration, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
և tarball-ի մեկնարկային smoke ստուգումը (`check:pack-boot`)։ Նպատակ՝ կանաչ արդյունք ստանալ ≤15 րոպեում՝ ~33 րոպեի փոխարեն։

**Մուտքի քաղաքականություն — բոլոր չորս պահանջները պարտադիր են (մոդելավորված Chromium/VS Code/Node արտակարգ ուղիների հիման վրա).**

1. **Խստություն**. production-ը խափանված է՝ հրապարակված արտեֆակտը մեկնարկի ժամանակ խափանվում է /
   անվտանգության շտկում է / թողարկման յուրաքանչյուր օգտատեր տուժում է։ «Կարևոր»-ը չի նշանակում «խափանված»։
2. **Լիազորություն**. միայն պահոցի սեփականատերն է կիրառում `hotfix` պիտակը։ Պիտակն ԻՆՔՆԻՆ
   հաստատումն է՝ երբեք ինքնուրույն մի կիրառեք campaign PR-ի վրա։
3. **Ապացույց**. PR-ի նկարագրությունը հղում է տալիս նախորդ՝ ամբողջությամբ կանաչ ծանր գործարկմանը (այն հավաքակազմին,
   որը շրջանցված առաջադրանքները կրկին կվավերացնեին), ինչպես նաև տվյալ շտկման՝ սկզբում ձախողվող, ապա հաջող անցնող թեստին։
4. **Ծավալ**. միայն cherry-pick-ի համար՝ նվազագույն շտկում, առանց վերակառուցումների և կողմնակի փոփոխությունների։

Շրջանցված coverage/ratchet մակերեսը կրկին վավերացվում է release ճյուղի հաջորդ ամբողջական գործարկմամբ
(թողարկման շարունակական կանաչ վիճակ)՝ այս ուղին շրջանցում է ՍՊԱՍՈՒՄԸ, ոչ երբեք վավերացումը։
Միայն թեստեր պարունակող տարբերությունները (բոլոր ֆայլերը՝ `tests/`-ի տակ, ոչ մեկը՝ `tests/e2e/`-ի տակ) ավտոմատ կերպով շրջանցում են E2E
մատրիցը՝ առանց որևէ պիտակի։

## Մանրամասն ստուգաթերթ

### Նախնական թողարկում

- [ ] Բոլոր PRs որոնք ուղղված են այս թողարկմանը, միացվել են `release/vX.Y.0` ին
- [ ] Բոլոր բաց Linear/issue տարրերն այս տարբերակի համար փակ են կամ տեղափոխվում են հաջորդ հանգրվան
- [ ] CI green `release/vX.Y.0` ճյուղի վրա
- [ ] Կոդում `TODO(release)` մարկեր չկա՝ `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` բազային պատկերը թարմացված է (ներկայումս `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### Տարբերակ և փոփոխություն

- [ ] Run `/version-bump-cc <patch|minor|major>` (Claude Code հմտություն)
  - Բամպեր `package.json`, `electron/package.json`
  - Վերականգնում է `CHANGELOG.md` git պարտավորություններից՝ վերջին հատկորոշումից հետո
  - Թարմացնում է README.md կրծքանշանները
- [ ] Ձեռքով վերանայեք CHANGELOG.md և անհրաժեշտության դեպքում մաքրեք պարտավորությունների հաղորդագրությունները
- [ ] Համոզվեք, որ վերջին semver բաժինը `CHANGELOG.md` ում հավասար է `package.json` տարբերակին
- [ ] Պահպանեք `## [Unreleased]` որպես գալիք աշխատանքի առաջին փոփոխության մատյան բաժին
- [ ] `docs/openapi.yaml` → `info.version` թարմացումը պետք է հավասար լինի `package.json` տարբերակին

### Կոդի որակ

- [ ] `npm run lint` — 0 սխալներ (նախազգուշացումները նախապես գոյություն ունեն)
- [ ] `npm run typecheck:core` — մաքուր
- [ ] `npm run typecheck:noimplicit:core` — մաքուր (խիստ)
- [ ] `npm run check:cycles:ratchet` — սառեցված `metrics.cycles` առաստաղի ներսում (մերկ `check:cycles` դուրս է գալիս 1-ից ցանկացած ցիկլում, #15281)
- [ ] `npm run check:any-budget:t11` — բյուջեի շրջանակներում
- [ ] `npm run check:route-validation:t06` — մաքուր
- [ ] `npm run check:node-runtime` — աջակցում է գործարկման ժամանակի հատակը (`>=22.22.2 <23`, `>=24.0.0 <27`, per `SUPPORTED_NODE_RANGE` in `src/shared/utils/nodeRuntimeSupport.ts`; հավասարեցված `package.json` `engines` հետ)

### Փորձարկում

- [ ] `npm run test:unit` — pass
- [ ] `npm run test:vitest` — անցաթուղթ (MCP սերվեր, autoCombo, քեշ)
- [ ] `npm run test:coverage` — gate 60/60/60/60 գոհ է (statements/lines/functions/branches)
- [ ] `npm run test:integration` — անցաթուղթ (եթե փոփոխությունները դիպչում են DB / կարգավորիչներին)
- [ ] `npm run test:combo:matrix` — անցում (համակցված ռազմավարության մատրիցա. ապացուցում է բոլոր 22 հանրային երթուղային ռազմավարությունների ընտրության որոշումները վճռականորեն. գործարկել կոմբին երթուղի, ռազմավարության լուծման կամ հետադարձ տրամաբանության վրա հպվելիս)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (փակված իրական հոսանքին հակառակ ծուխը, աղբյուրը VPS `root@192.168.0.15` ից միայն կարդալու DB պատկերն է, հարվածում է իրական մատակարարներին, ծախսում է վարկեր, երբեք չի աշխատում CI, մաքուր բաց է թողնում առանց դարպասի)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS կենդանի ծուխ. 7 HTTP սցենար կենդանի `.15` սերվերի դեմ պարզ Node ESM միջոցով; պահանջում է `ssh root@192.168.0.15`; creates/deletes միայն `__live_test__*` կոմբինացիաներ; հարվածում է իրական մատակարարներին; երբեք չի աշխատում CI ում)
- [ ] `npm run test:e2e` — pass (UI փոփոխություններ)
- [ ] `npm run test:protocols:e2e` — pass (MCP/A2A փոփոխություններ)
- [ ] `npm run test:ecosystem` — pass

### Կեռիկներ (Հասկի վավերացված)

Հասկի կեռիկներն ապրում են `.husky/` ում և ավտոմատ կերպով աշխատում են git գործողությունների ժամանակ:

- **նախապես ստանձնել.** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **նախնական հրում:** արագ դետերմինիստական դարպասներ — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (ակտիվացված 2026-06-13): Դիտավորյալ բացառում է `test:unit` (դանդաղ; ծածկված է CI `test-unit` աշխատանքով):
  - Գործարկեք `npm run test:unit` ձեռքով, նախքան ազատման ճյուղերը սեղմելը:

Եթե կեռիկը ձախողվի. շտկեք հիմքում ընկած խնդիրը, մի շրջանցեք `--no-verify` ով:

### Պայմանական պարտավորություններ

Թողարկման հետ կապված բոլոր պարտավորությունները պետք է հետևեն `type(scope): subject` ձևաչափին:

**Վավեր տեսակներ.** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**Վավեր շրջանակներ.** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

Ընդհատվող փոփոխություններ. շրջանակից հետո ավելացրեք `BREAKING CHANGE:` ստորագիր կամ `!` (օրինակ՝ `feat(api)!: drop /v0`):

### Փաստաթղթեր

- [ ] `npm run check:docs-sync` փոխանցումներ (ավտոմատ վազում նախնական կատարմամբ)
- [ ] `npm run check:docs-all` անցնում. Դրա խորհրդատվական `check:deprecated-versions` նշում է OmniRoute ին բացահայտ վերագրված տարբերակները (3.6.x և ավելի վաղ) և անտեսում է ամսաթվերը:
- [ ] `npm run check:env-doc-sync` դուրս է գալիս 0 — կոդը ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env պայմանագիրը անփոփոխ է
- [ ] `npm run check:doc-links` դուրս է գալիս 0 — ոչ մի կոտրված ներքին նշագրման հղումներ վերակառուցումից հետո
- [ ] `docs/architecture/ARCHITECTURE.md` վերանայվել է storage/runtime դրեյֆի համար
- [ ] `docs/guides/TROUBLESHOOTING.md` վերանայվել է env var-ի և գործառնական դրեյֆի համար
- [ ] Եթե `.env.example` փոխվել է՝ `docs/reference/ENVIRONMENT.md` թարմացվել է
- [ ] Եթե նոր հատկանիշն ունի UI, `docs/guides/USER_GUIDE.md` նշում է այն
- [ ] Եթե նոր առանձնահատկությունն ունի API. `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` թարմացվել է
- [ ] Եթե նոր հատկանիշը մոդուլ է, գոյություն ունի հատուկ `docs/<MODULE>.md`
- [ ] Եթե խախտում է փոփոխությունը. `docs/guides/TROUBLESHOOTING.md` ունի միգրացիոն նշում

### i18n

- [ ] `npm run i18n:check` դուրս է գալիս 0 — թարգմանության վիճակից (`.i18n-state.json`)՝ սկզբնաղբյուր փաստաթղթերի հետ համաժամանակյա (խիստ ռեժիմում չկա շեղված աղբյուրներ, զգուշացման ռեժիմի մասին ծանուցումն ընդունելի է վերջին րոպեին փաստաթղթերի հպումների համար, բայց պետք է լինի 0՝ նախքան հատկորոշելը)
- [ ] `npm run i18n:check-ui-coverage` դուրս է գալիս 0 — յուրաքանչյուր UI տեղակայում 80% ծածկույթի հատակից կամ դրանից բարձր
- [ ] `npm run i18n:sync-ui:dry` հաղորդում է 0 բացակայող բանալին բոլոր 66 թիրախային տեղանքում (յուրաքանչյուր տեղանք, բացառությամբ `en` աղբյուրի)
- [ ] Եթե սկզբնաղբյուր անգլերեն փաստաթղթերը փոխվել են, գործարկեք `npm run i18n:run` (պահանջում է `OMNIROUTE_TRANSLATION_API_KEY` `.env` ում) նախքան հատկորոշելը
- [ ] Թարգմանության ներդրումը կարող է հետաձգվել հաջորդ թողարկմանը, եթե փոքր է (հետքերը CHANGELOG ում)

### Տվյալների բազայի միգրացիաներ

- [ ] Եթե `src/lib/db/migrations/` ունի նոր ֆայլեր.
  - [ ] Յուրաքանչյուր միգրացիա անիմաստ է (`CREATE TABLE IF NOT EXISTS` և այլն)
  - [ ] Միգրացիաներ՝ փաթեթավորված գործարքներով
  - [ ] Ճիշտ համարակալված (հերթականության մեջ բացեր չկան)
- [ ] Փորձարկեք թարմ տեղադրման ժամանակ. ջնջեք `~/.omniroute/omniroute.db` և գործարկեք `npm run dev`
- [ ] Փորձարկում առկա տեղադրման վրա. կրկնօրինակեք DB, գործարկեք միգրացիան, ստուգեք սխեման
- [ ] WAL ֆայլերը (`-wal`, `-shm`) ճիշտ են մշակվում, եթե միգրացիան վերագրում է աղյուսակները

### Մատակարարների կատալոգ (Zod-ով վավերացված)

- [ ] `src/shared/constants/providers.ts` Zod սխեման վավեր է բեռնման ժամանակ
  - [ ] Բոլոր մատակարարներն ունեն պարտադիր դաշտեր (`id`, `label`, `kind` և այլն)
  - [ ] `freeNote` տրամադրել է նոր անվճար պրովայդերների
  - [ ] OAuth պրովայդերները `oauthConfig` գրանցված են `src/lib/oauth/constants/oauth.ts` ում
- [ ] Եթե ավելացվի նոր մատակարար՝ համապատասխան կատարող `open-sse/executors/` ում
- [ ] Եթե ոչ OpenAI ձևաչափը՝ թարգմանիչ `open-sse/translator/` ում
- [ ] `open-sse/config/providerRegistry.ts` ում գրանցված մոդելներ
- [ ] Միավորի թեստեր `tests/unit/` ծածկույթի մատակարարի դասակարգման և երթուղղման մեջ

### Աշխատասեղան (Electron)

Եթե `electron/` փոխվել է.

- [ ] `npm run electron:smoke:packaged` անցնում
- [ ] Կառուցումներ փորձարկվել են `:win`, `:mac`, `:linux` ից առնվազն մեկի համար
- [ ] Կոդի ստորագրման վկայականները ժամկետանց չեն (ստորագրման դեպքում)
- [ ] `electron/package.json` տարբերակը համապատասխանում է `package.json` արմատին
- [ ] Ավտոմատ թարմացվող ալիքի ցուցիչը թարմացվել է, եթե թողարկվի `stable`

### Կառուցման դասավորությունը

Պահեստն օգտագործում է երեք հստակ ելքային դիրեկտորիա — երբեք չի խառնում դրանք.

| տեղեկատու | Նպատակը                                                  | Հետևե՞լ եք:   |
| --------- | -------------------------------------------------------- | ------------- |
| `src/`    | Հավելվածի աղբյուրը (TypeScript / TSX)                    | Այո՛          |
| `.build/` | Կառուցեք միջանկյալ — `next build` ելք (`distDir`)        | Ոչ (անտեսված) |
| `dist/`   | Առաքվող npm փաթեթ — հավաքված `assembleStandalone` կողմից | Ոչ (անտեսված) |

> **Օպերատորի նշում.** հեռավոր VPS պատկերների գրացուցակը մնում է `/usr/lib/node_modules/omniroute/app/`: Միայն** ռեպո-ում** build output տեղափոխվել (`app/` → `dist/`). Հմտությունների տեղակայումը rsync `dist/` բովանդակությունը հեռավոր `app/` dir — չի պահանջվում VPS ճանապարհի փոփոխություններ:

**Մեկ կառուցման հոսք.**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

Կատարեք NOT գործարկեք `npm run build` որին հաջորդում է առանձին `npm run build:cli` — տեղակայման համար, օգտագործեք `npm run build:release`, որը մաքուր վերակառուցում է + պահակետը մեկ հրամանով:

### Արտեֆակտի վավերացում

- [ ] `npm run build:release` հաջողվում է եւ `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` մաքուր — չկա `app.__qa_backup`, `scripts/scratch`, `package-lock.json` կամ այլ տեղական մնացորդ
- [ ] `dist/server.js` գոյություն ունի կառուցելուց հետո
- [ ] Լրացուցիչ տեղային փաթեթավորված ժամանակի ծուխ. `npm run dev:candidate -- validate` `npm run dev:candidate -- build` ից հետո խցկում է փաթեթավորված tarball-ը մեկուսացված `DATA_DIR` վրա և ստուգում `/api/health` + `/v1/models` (տես [Ներդրում Golden Path](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) )

<a id="tagging--release"></a>

### Նշում և թողարկում

- [ ] Նախքան ազատման PR միաձուլումը. յուրաքանչյուր ոտքը**Docker տեղադրման վավերացում** հաջողվեց իր գլխին. PR փակումը չեղարկում է այն գործարկումները, որոնք այն դեռ հերթագրված է կամ ընթացքի մեջ է
- [ ] Նախքան պիտակը. `npm-publish.yml` փորձը (`dry_run=true`) կանաչ է պիտակավորման պարտավորության համար ( [մանրամասներ](#npm-trusted-publishing-default-since-v3851--staged-on-request-direct-as-fallback) )
- [ ] Ազատման PR ի գլխում `Lint`, `Build` և `Unit Tests` աշխատանքները ավարտվեցին որպես `success`: `Gate / CI` նույնպես անցնում է, երբ դրանք բաց են թողնվել
- [ ] Միաձուլումից հետո գործարկեք `git fetch origin main` և համեմատեք ֆայլերը՝ `git diff --name-only <release PR head> origin/main`. Ելք չունենալը նշանակում է, որ `main` ունի նույն ֆայլերը, ինչ PR ը: Թեգից առաջ սպասեք `main` run-ի յուրաքանչյուր աշխատանքին, քանի որ ոմանք աշխատում են միայն այնտեղ, օրինակ՝ `Ecosystem E2E` և `Electron Package Smoke`: Բացառություն են կազմում `Unit Tests`, որն արդեն փոխանցվել է PR ին, և դրանց կարիք ունեցող աշխատանքները՝ `Coverage`, `SonarQube`, `Gate / CI` և `CI Dashboard`: Կարդացեք դրանք, երբ վազքը ավարտվի: Կարմիր աշխատանքը դադարեցնում է պիտակը, մինչև ինչ-որ մեկը այն կարդա: Ցանկացած արդյունք նշանակում է սպասել ամբողջ վազքին: Ամեն դեպքում, npm-ի փորձը և Docker վերևի տեղադրումները մնում են պարտադիր
- [ ] Run `/generate-release-cc` (Claude Code հմտություն):
  - Ստեղծում է թեգ `vX.Y.Z`
  - Հրում է պիտակը և ճյուղը
  - Բացում է GitHub Release-ը փոփոխության լոգի մարմնով
  - Կցում է Electron տեղադրողներին (եթե կառուցված է)

Թողարկման վիճակագրությունը գալիս է պիտակի `CHANGELOG.md` ից, այնպես որ նախքան հատկորոշելը ստուգեք դրա ընդհանուր գումարները: Մինչև վերջին հաշտեցումը զորակոչված մարմինը կարող է ունենալ այլ հաշվարկներ: Ներկայացրեք երկու ֆայլերը միասին** հատկորոշումից հետո** , և դադարեցնել, եթե մատուցումը ձախողվի: Ամբողջական մատյանը կարող է գերազանցել GitHub ի 125,000 նիշերի սահմանաչափը, ուստի այն մտնում է հավելվածում, և մարմինը պահպանում է ընտրված սևագիրը հատկորոշված վիճակագրությամբ:

- [ ] Կամ ձեռքով.

  ```bash
  tag=vX.Y.Z
  git tag -a "$tag" -m "Release $tag"
  git push origin "$tag"
  release_files="$(mktemp -d)"
  draft_body=path/to/release-draft.md
  node scripts/release/render-release-notes.mjs "$tag" "$release_files" "$draft_body" &&
    gh release create "$tag" "$release_files/CHANGELOG-$tag.md" \
      --verify-tag --notes-file "$release_files/release-body.md"
  ```

Երրորդ փաստարկը Markdown-ի մշակված նախագիծն է՝ արդիականացման նշումներ, կարևոր կետեր և վարկեր: Առանց դրա, մարմինը ունի միայն հատկորոշված վիճակագրություն և ցուցիչ դեպի հավելված:

Օգտագործեք թարմ ելքային գրացուցակ: Սևագիրը պետք է ներառի մեկ `Release by the numbers` բաժին երկու աջակցող տողերով: Եթե դրա հարակից `Entries by type` պիտակը առկա է, ապա դրան պետք է հաջորդի իր աղյուսակը: Renderer-ը փոխարինում է ստեղծված աղյուսակները հատկորոշված տարբերակով և պահպանում է շրջապատող կարևորագույն կետերը. այն երբեք չի կարդում աշխատանքային ծառի փոփոխության մատյանը կամ վերահաշվարկում է ներդրողների գումարները: Նախքան GitHub թողարկումը հրապարակելը կամ թարմացնելը ստուգեք ներկայացված մարմինը և ակտիվը: Մի հրապարակեք ավելի վաղ նախագիծը:

### Տեղակայել

Տեղակայման հմտությունները օգտագործեք թեթև rsync հոսքը — no `npm pack`, no `npm i -g`:

- [ ] Օգտագործեք տեղակայման հմտությունը, որը համապատասխանում է թիրախին.
  - `/deploy-vps-local-cc` — տեղական VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — Akamai VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — երկուսն էլ
- [ ] Նախքան տեղակայելը, հաստատեք `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] Build-ը պետք է գործարկվի այնտեղ, որտեղ `node_modules` իրական է (հիմնական դրամարկղ կամ `npm ci`'d worktree — NOT մի համակցված աշխատանքային ծառ)
- [ ] Ծխի թեստի տեղակայված օրինակ.
  - Բացեք `/dashboard/health` → ստուգման տարբերակը, որը համապատասխանում է լարային թողարկմանը
  - Գործարկել `/v1/chat/completions` հարցումը հայտնի մատակարարի դեմ
  - Ստուգեք `/api/monitoring/health` վերադարձնում է `CLOSED` անջատիչները
  - Հաստատեք MCP transports պատասխանը (`/mcp` HTTP, `/mcp-sse` SSE)

### Հետթողարկում

- [ ] Նախքան PR բացելը, որը `main` ին վերադարձնում է հաջորդ թողարկման ճյուղ, գործարկեք կատալոգի կանոնը, որին կբախվի PR : Գործարկեք այն PR ի սեփական ճյուղի վրա (թողարկման ճյուղի վրա այն տպում է `SKIP`), `BASE_SHA` դրված է թողարկման ճյուղի ծայրին. `node scripts/i18n/check-key-completeness.mjs --mode=pr`, այնուհետև նորից `--catalog=cli` ով: Բացեք PR, որը պատրաստ է վերանայման, այլ ոչ որպես նախագիծ
- [ ] Run `/capture-release-evidences-cc` (Claude Code հմտություն)
  - Գրավում է WebP screenshots/recordings նոր հնարավորությունները
  - Կցվում է թողարկման նշումների / բլոգի գրառմանը
- [ ] Թարմացրեք GitHub Discussions / Discord թողարկման հայտարարությամբ
- [ ] Բացել նշաձողը հաջորդ տարբերակի համար
- [ ] Եթե կարևոր է. ամրացրեք քննարկումը կամ տեղադրեք `news.json` ներծրագրային դրոշի համար

### Ռադարի հանրային արձակման դարպաս

Ռադարի հայտարարությունը միտումնավոր է կատարվել `active: false` հետ: Ակտիվացումը առանձին փոփոխություն է ստորև նշված յուրաքանչյուր կետի ապացույցից հետո.

- [ ] Բոլոր կուտակված Radar PRs միաձուլվել են, և բաց թողնված CI կանաչ է
- [ ] Տեղադրեք և հաստատեք, որ Radar-ի էկրանները տեսանելի են լռելյայն, և թարմացվող բովանդակության համաժամացումը մնում է անգործուն մինչև միանալը
- [ ] Smoke `GET /planos`, `/termos`, `/privacidade` և `/reembolso` անվանված Radar հյուրընկալողի վրա
- [ ] Ձայնագրման օպերատոր identity/contact/address և սեփականատիրոջ կողմից հաստատված իրավական վերանայում մասնավոր ծառայության մեջ
- [ ] Կիրառեք Stripe Checkout-ը և ստորագրված վեբ-կեռիկը միայն թեստային ռեժիմում
- [ ] Կատարեք մեկ կոդավորված գործարքային էլփոստի առաքում հաստատված sender/domain հետ
- [ ] Ապացուցեք կրկնօրինակի վերականգնումը և մեկ վերահսկվող, բյուջեով սահմանափակված հետազոտական աշխատանք
- [ ] Հաստատեք BRL/PIX վերանայման քաղաքականությունը՝ նախքան նվիրատվության ապացույցներն ընդունելը
- [ ] Միացրեք հանրային Checkout-ը միայն նախորդ դարպասներից հետո, այնուհետև ակտիվացրեք նոր `news.json` ID
- [ ] Հաստատեք, որ «Տուն» ազդագիրը օգտագործում է տեղայնացված պատճենը, և նոր ID նորից կհայտնվի ավելի հին ID անջատումից հետո

## Ներկառուցված ծառայությունների արագ ստուգում (v3.8.4+)

Ներկառուցված ծառայությունների փոփոխություններ պարունակող որևէ թողարկում հրապարակելուց առաջ ստուգեք՝

### Թարմ DB-ի գործարկում (հայտնաբերում է միգրացիաների բախումները — ավելացվել է v3.8.4-ի թեժ ուղղումից հետո)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — սպասեք 10 վրկ՝ գործարկման համար
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` վերադարձնում է `"9router"` (ՈՉ 404, ՈՉ 500)։ Հաստատում է, որ `071_services.sql` միգրացիան կիրառվել է և տողը սկզբնարժեքավորվել է։
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` վերադարձնում է 3 տող։
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` վերադարձնում է 2 տող (հաստատում է, որ `070_webhooks_kind_metadata.sql` կիրառվել է)։
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` հաջողությամբ ավարտվում է՝ պաշտպանելով ապագա բախումներից։

### 9Router

- [ ] `POST /api/services/9router/install` վերադարձնում է 200՝ `installedVersion`-ով, 2 րոպեից պակաս ժամանակում
- [ ] `POST /api/services/9router/start` վերադարձնում է 200 և `state: "running"`՝ 30 վրկ-ից պակաս ժամանակում
- [ ] `GET /api/services/9router/status` հաղորդում է `health: "healthy"`
- [ ] `POST /v1/chat/completions`՝ `"model": "9router/auto/..."`-ով, վերադարձնում է 200 (ծայրից ծայր երթուղավորում 9Router-ի միջոցով)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` ցուցադրում է 9Router-ի բնիկ UI-ը պրոքսիի ներսում (առանց անմիջական `127.0.0.1:port` iframe-ի)
- [ ] `POST /api/services/9router/rotate-key` վերադարձնում է `{ keyRotated: true }`, և ծառայությունը մաքուր կերպով վերագործարկվում է
- [ ] `POST /api/services/9router/stop` վերադարձնում է 200 և `state: "stopped"`
- [ ] `GET /api/services/9router/logs?tail=50` վերադարձնում է SSE հոսք՝ վերջին տողերը պարունակող `snapshot` իրադարձությամբ
- [ ] Առանց PATH-ում `npm`-ի միջավայրում տեղադրումը վերադարձնում է 500՝ հասկանալի (առանց stack trace-ի) սխալի հաղորդագրությամբ

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` վերադարձնում է 200՝ 2 րոպեից պակաս ժամանակում
- [ ] `POST /api/services/cliproxy/start` վերադարձնում է 200 և `state: "running"`՝ 30 վրկ-ից պակաս ժամանակում
- [ ] `GET /api/services/cliproxy/status` հաղորդում է `health: "healthy"`
- [ ] `POST /api/services/cliproxy/stop` վերադարձնում է 200 և `state: "stopped"`
- [ ] `GET /api/services/cliproxy/logs?tail=50` վերադարձնում է SSE հոսք

### Անվտանգության հետընթացի ստուգում

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` վերադարձնում է `403 LOCAL_ONLY`
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` վերադարձնում է `403 LOCAL_ONLY`
- [ ] `/api/services/*`-ի սխալների պատասխանները չեն պարունակում `err.stack` կամ բացարձակ ֆայլային ուղիներ

## v3.8.0 + ստուգումներ

Նախքան ցանկացած v3.8.x թողարկում առաքելը, ստուգեք այս լրացուցիչ տարրերը.

- [ ] `omniroute --tray` կոշիկներ macOS ում (systray2-ը տեղադրված է `~/.omniroute/runtime/` ում)
- [ ] `omniroute --tray` կոշիկներ Linux վրա (պահանջում է DISPLAY; նրբագեղ սխալ, եթե չի դրված)
- [ ] `omniroute --tray` կոշիկներ Windows վրա (PowerShell NotifyIcon, առանց լրացուցիչ երկուականների)
- [ ] `omniroute config tray enable` ստեղծում է autostart մուտք; անջատելը հեռացնում է այն
- [ ] `npm install -g omniroute@<this-version>` աշխատում է postinstall առանց ճակատագրական ելքի
- [ ] Թարմացման ուղին պահպանում է ընտրովի խորքերը. `omniroute update --apply` և ավտոմատ թարմացնողը գործարկվում են `npm install -g … --include=optional` այնպես, որ `optionalDependencies` (better-sqlite3, keytar և llmlingua SLM ստեկը. `@atjsh/llmlingua-2@3.0.0`, `@huggingface/transformers`, `js-tiktoken`) գոյատևում են թարմացումից: Ultra `modelPath` SLM մակարդակին անհրաժեշտ է նաև tinybert մոդելը, որն առաջին անգամ օգտագործելուց հետո ավտոմատ կերպով ներբեռնվի `${DATA_DIR}/models/llmlingua` ում: Postinstall-ը (`scripts/build/colocateOptionals.mjs`), այնուհետև տեղադրում է SLM կամընտիր փակումը `dist/node_modules` ում, որպեսզի աշխատողը լուծի SINGLE `@huggingface/transformers` ^4.3.2 օրինակը — առանձին հետքը միավորում է միայն տրանսֆորմատորները, ոչ թե դինամիկ ներմուծվող ընտրանքները, այնպես որ առանց դրա աշխատողը կբեռներ llmlingua-2 և տրանսֆորմատորը SLM վրա:
- [ ] `omniroute status` աշխատում է առանց `.env` (CLI նշանային ուղի, միայն շրջադարձ)
- [ ] `curl http://localhost:20128/api/shutdown` վերադարձնում է 401 (միշտ պաշտպանված երթուղի)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` վերադարձնում է 401 (loopback guard)
- [ ] SQLite գործարկման ժամանակն առաջին գործարկման ժամանակ որոշվում է `bundled` (կապված երկուական վավեր է հարթակի համար)
- [ ] SQLite գործարկման ժամանակը վերադառնում է `runtime`, երբ `node_modules/better-sqlite3` ջնջվում է
- [ ] Խելացի MCP ֆիլտրը սեղմում է իրական `playwright-mcp browser_snapshot` ելքը (≥ 50% կրճատում)
- [ ] Բոլոր 10 `skills/omniroute*/SKILL.md` ֆայլերը հասանելի են հանրությանը հում GitHub URL միջոցով
- [ ] Ներբեռնման հրաշագործը ցույց է տալիս «Ինչպես է այն աշխատում» մակարդակի շրջագայության քայլը նոր կարգավորումից հետո
- [ ] Տան վահանակի մակարդակի ծածկույթի վիջեթը ցույց է տալիս configured/active հաշվարկները

---

## 3.9.0 LTS cut (փորձված է 3.8.58-ում)

v3.8.59-ից հետո հաջորդ տարբերակը 3.9.0-ն է, և դրա ծայրը դառնում է երկու երկարակյաց ճյուղեր՝ `stable/v3` (v3 LTS գիծ, npm `latest`) և `develop` (v4, bumped 4.0.0, npm `nightly`): branch/channel մոդելը, առաջ-պորտը և պիտակները [RELEASE_STRATEGY են .md](./RELEASE_STRATEGY.md) ; պլանը գտնվում է [ROADMAP](../../ROADMAP.md) ում (փուլ 3): Կտրումը կատարվում է մեկ անգամ; 3.8.58-ը կրկնում է այն ծայրից ծայր պատառաքաղի վրա, իսկ 3.8.59-ը փակվում է [GO/NO-GO ստուգաթերթով](./LTS_GO_NO_GO.md) :

### Չոր աշխատանք (միայն կարդալու, ցանկացած պահի անվտանգ)

```bash
npm run release:dry-run-lts-cut                       # the real cut: 3.9.0 from HEAD, previous tag v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # pin the source commit
```

`scripts/release/dry-run-lts-cut.mjs` executes nothing: it reads git and `gh` and prints the whole sequence — preconditions (source resolves, the source repository has full history — a shallow clone cannot push `stable/v3`, the receiving side rejects the pack at the first grafted parent, so cut from a full clone or `git fetch --unshallow origin` first — previous tag exists, `package.json` is the target version, a `release-freeze` issue is open, no open `Release branch not green` issue on an existing release branch — a branch that does not exist reports `?` unknown, never green — omni-queue lands the release PRs (G11: `config/merge-queue/config.json` valid, its `bases` manage the release branch, `mode` `live`, its label exists), the `release/*` ruleset still blocks deletion and force-push, and `stable/v3` and `develop` do not exist yet), the two branch steps, which dormant-workflow triggers and `if:` conditions turn true (and which stay gated by a repository variable or pinned to the canonical repository), the expected dist-tags (`latest` → 3.9.0, `next` and `nightly` empty) and the rollback. Exit `0` = `RESULT: READY`, `1` = a blocking precondition failed (`✗`), `2` = usage error. `--advisory <id,...>` downgrades a check to a warning (`!`) without hiding it.

Գործարկեք իրական կտրվածքի չոր գործարկումը, — 3.9.0 թողարկման սառեցումը դեռ բաց է:

### 3.8.58 փորձ (միայն պատառաքաղ)

```bash
# 1. Dry-run on the current tip with rehearsal parameters
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. Execute against a FORK remote (origin, or any remote whose URL is the canonical
#    repository, is refused; every step asks for confirmation on the terminal)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. Exercise the dormant workflows in the fork (workflow_dispatch where the dry-run
#    reports a canonical-repository pin), then roll back
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

Development bump commit-ը կառուցված է git plumbing-ով (աշխատող ծառ չի դիպչում) և բախվում է նույն հինգ ֆայլերին, ինչ ցիկլային բաց կոմիտը՝ `package.json`, `open-sse/package.json`, `electron/package.json`, `package-lock.json` և `docs/openapi.yaml`: `[4.0.0]` CHANGELOG հատվածը և նրա i18n հայելիները բացվում են `develop` վրա այնուհետև՝ նրա առաջին PR առաջ: Սցենարը երբեք չի փոխվում npm dist-tags — rehearse of a scratch փաթեթի վրա:

### PR նախադիտման արտեֆակտ (կառուցել մեկ անգամ, խթանել նույն բայթերը)

`.github/workflows/preview-artifact.yml` կառուցում է մեկ արտադրական tarball PR գլխից և հաստատում է այդ ճշգրիտ կառուցվածքը (#8084 կտոր (a)): Միայն PRs նույն պահոցը; ոչինչ չի հրապարակվում.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # or add the `preview-artifact` label
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Գործարկումը կատարում է `npm ci`, `npm run build:cli-api`, `npm run build:release`, `npm run check:pack-artifact`, փաթեթավորում է tarball-ը, գործարկում `npm run check:pack-boot` (կեղծ գաղտնիքներ, ժամանակավոր տվյալների dir), նորից փաթեթավորում և ձախողվում է, քանի դեռ ամփոփումը նույնական չէ, այնուհետև գրանցում է `artifact-identity.json` (գլուխ SHA, բազային SHA, lockfile hash, lockfile ABI, պլատֆորմ, —, քաղաքականություն, `scripts/release/artifact-identity.mjs`) և առանձին աշխատանքով հավաստում է թարբոլը։ Նախադիտումը խթանելը նշանակում է տեղադրել այդ tarball-ը. երբեք մի վերակառուցեք աղբյուրից:

### Կտրումը (3.9.0, GO ից հետո)

1. GO արձանագրվել է [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md).
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` տպում `RESULT: READY`.
3. Ձեռքով ստեղծեք `origin` ի ճյուղերը՝ այն հրամաններով, որոնք տպում են dry-run — սցենարը հրաժարվում է մղել `origin` ին: Վերանայված մշակման հանձնառությունը կրկին օգտագործելու համար նախ գործարկեք `--execute` փորձը 3.9.0 հուշումով ձեր պատառաքաղի վրա; այն տպում է և՛ SHAs, և՛ նույն պարտավորությունները կարող են մղվել.

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. Պաշտպանեք `stable/v3` և `develop` (կանոնների + միաձուլման հերթը) նախքան առաջին PR վայրէջք կատարելը:
5. Հանգիստ աշխատանքային հոսքերը միանում են ըստ ճյուղերի առկայության՝ `forward-port.yml` (մղում դեպի `stable/v3`), `validate-stable-pr.yml` (PRs դեպի `stable/v3`) և `nightly-v4-build.yml` (կառուցում է `develop`): Նախքան live-ը, սահմանեք `secrets.FORWARD_PORT_TOKEN` պահեստի գաղտնիքը (այսպես, CI աշխատում է առաջընթաց-պորտ PRs ում); Գիշերային հրատարակումն անջատվում է այնքան ժամանակ, մինչև սեփականատերը շտեմարանի `vars.NIGHTLY_PUBLISH` փոփոխականը դնի `true`, իսկ npm Trusted Publishing-ը կընդունի `nightly-v4-build.yml`: Ալիքի լուծումը `scripts/release/dist-tag.mjs` է, նույն լուծիչը օգտագործում է `npm-publish.yml` :
6. Ստուգեք ալիքները. `npm view omniroute dist-tags --json` ցույց է տալիս `latest` = 3.9.0 և ոչ մի `next` / `nightly` մինչև v4-ի հրապարակումը:
7. Վերադարձ, եթե անհրաժեշտ է՝ `git push origin --delete refs/heads/stable/v3 refs/heads/develop` և `npm dist-tag add omniroute@3.8.59 latest`:

---

## Հետադարձում

Եթե թողարկումն ունի լուրջ խնդիր՝

1. `gh release edit vX.Y.Z --prerelease` (նշում է որպես ոչ վերջին)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (միայն եթե օգտատերերը դեռ չեն սկսել օգտագործել այն)
3. Կամ՝ թեժ շտկում `release/vX.Y.0`-ում → շտկող թողարկում `vX.Y.(Z+1)`
4. Անմիջապես տեղեկացնել GitHub Discussions-ում և Discord-ում

## Խիստ կանոններ

- Երբեք ուղղակիորեն կոմիթ չանել `main`-ում
- Երբեք չօգտագործել `git push --force` հրամանը `main` կամ `release/*` ճյուղերի համար
- Երբեք բաց չթողնել Husky-ի հուքերը (`--no-verify`)
- Երբեք կոմիթ չանել գաղտնիքներ, մուտքային տվյալներ կամ `.env` ֆայլեր
- Ծածկույթը պետք է մնա ≥60/60/60/60 (հրահանգներ/տողեր/ֆունկցիաներ/ճյուղեր)
- `src/`, `open-sse/`, `electron/` կամ `bin/` պանակներում արտադրական կոդը փոփոխելիս միշտ ներառել կամ թարմացնել թեստերը

## Համաժամացման ավտոմատացված ստուգում

Նախքան PR բացելը՝ տեղային միջավայրում գործարկեք փաստաթղթերի համաժամացման պաշտպանիչ ստուգումը՝

```bash
npm run check:docs-sync
```

CI-ն նույնպես գործարկում է այս ստուգումը `.github/workflows/ci.yml`-ում (lint առաջադրանք)։
