# Release Checklist (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/RELEASE_CHECKLIST.md) · 🇪🇹 [am](../../../am/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇦 [ar](../../../ar/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇿 [az](../../../az/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇬 [bg](../../../bg/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇩 [bn](../../../bn/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇦 [bs](../../../bs/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇿 [cs](../../../cs/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇰 [da](../../../da/docs/ops/RELEASE_CHECKLIST.md) · 🇩🇪 [de](../../../de/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇷 [el](../../../el/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇸 [es](../../../es/docs/ops/RELEASE_CHECKLIST.md) · 🇪🇪 [et](../../../et/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇷 [fa](../../../fa/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇮 [fi](../../../fi/docs/ops/RELEASE_CHECKLIST.md) · 🇫🇷 [fr](../../../fr/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇪 [ga](../../../ga/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ha](../../../ha/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇱 [he](../../../he/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [hi](../../../hi/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇷 [hr](../../../hr/docs/ops/RELEASE_CHECKLIST.md) · 🇭🇺 [hu](../../../hu/docs/ops/RELEASE_CHECKLIST.md) · 🇦🇲 [hy](../../../hy/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇩 [id](../../../id/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [ig](../../../ig/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇹 [it](../../../it/docs/ops/RELEASE_CHECKLIST.md) · 🇯🇵 [ja](../../../ja/docs/ops/RELEASE_CHECKLIST.md) · 🇬🇪 [ka](../../../ka/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇭 [km](../../../km/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [kn](../../../kn/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇷 [ko](../../../ko/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇹 [lt](../../../lt/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇻 [lv](../../../lv/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ml](../../../ml/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [mr](../../../mr/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇾 [ms](../../../ms/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇹 [mt](../../../mt/docs/ops/RELEASE_CHECKLIST.md) · 🇲🇲 [my](../../../my/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇵 [ne](../../../ne/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇱 [nl](../../../nl/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇴 [no](../../../no/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [or](../../../or/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [pa](../../../pa/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇭 [phi](../../../phi/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇱 [pl](../../../pl/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇹 [pt](../../../pt/docs/ops/RELEASE_CHECKLIST.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇴 [ro](../../../ro/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇺 [ru](../../../ru/docs/ops/RELEASE_CHECKLIST.md) · 🇱🇰 [si](../../../si/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇰 [sk](../../../sk/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇮 [sl](../../../sl/docs/ops/RELEASE_CHECKLIST.md) · 🇷🇸 [sr](../../../sr/docs/ops/RELEASE_CHECKLIST.md) · 🇸🇪 [sv](../../../sv/docs/ops/RELEASE_CHECKLIST.md) · 🇰🇪 [sw](../../../sw/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [ta](../../../ta/docs/ops/RELEASE_CHECKLIST.md) · 🇮🇳 [te](../../../te/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇭 [th](../../../th/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇷 [tr](../../../tr/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/RELEASE_CHECKLIST.md) · 🇵🇰 [ur](../../../ur/docs/ops/RELEASE_CHECKLIST.md) · 🇺🇿 [uz](../../../uz/docs/ops/RELEASE_CHECKLIST.md) · 🇻🇳 [vi](../../../vi/docs/ops/RELEASE_CHECKLIST.md) · 🇳🇬 [yo](../../../yo/docs/ops/RELEASE_CHECKLIST.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/RELEASE_CHECKLIST.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/RELEASE_CHECKLIST.md)

---

> ઓટોમેશન માટે Claude Code skills નો ઉપયોગ કરતી સુવ્યવસ્થિત રિલીઝ પ્રક્રિયા.
>
> **રિલીઝ વચ્ચે queue/branch ને green રાખો:** [RELEASE_GREEN.md](./RELEASE_GREEN.md) જુઓ
> (`/green-prs` family + `npm run check:release-green` + `/babysit` + nightly).
> આ પ્રક્રિયા સમયાંતરે — અને ખાસ કરીને આ checklist પહેલાં — ચલાવવાથી release PR શરૂઆતથી green રહે છે.

## TL;DR

```bash
# 1. વર્ઝન વધારો + CHANGELOG બનાવો (skill)
/version-bump-cc patch    # અથવા minor/major

# 2. સ્થાનિક રીતે quality gate ચલાવો
npm run check              # lint + tests
npm run test:coverage      # સંપૂર્ણ coverage gate (60/60/60/60)

# 3. Build અને smoke test
npm run build
npm run test:e2e           # વૈકલ્પિક, પરંતુ ભલામણ કરેલ

# 4. Release બનાવો (skill)
/generate-release-cc

# 5. Deploy કરો (skill)
/deploy-vps-both-cc        # અથવા akamai-cc / local-cc

# 6. Release evidences capture કરો (skill)
/capture-release-evidences-cc
```

## npm ટ્રસ્ટેડ પબ્લિશિંગ (v3.8.51 થી ડિફોલ્ટ) — વિનંતી પર સ્ટેજ, ફૉલબેક તરીકે ડાયરેક્ટ

`npm-publish.yml` દ્વારા પ્રકાશિત થાય છે** npm ટ્રસ્ટેડ પબ્લિશિંગ (OIDC)** મૂળભૂત રીતે: `stage-npm` જોબ (ગીથબ-હોસ્ટેડ) તે રન માટે ટૂંકા ગાળાના npm ઓળખપત્ર માટે GitHub ના id-ટોકનનું વિનિમય કરે છે. રિપોઝીટરી સિક્રેટ્સમાં — લાંબા ગાળાના npm ટોકન નથી, કોઈ 2FA પ્રોમ્પ્ટ, પ્રોવેનન્સ જોડાયેલ નથી. તે હવે બાયપાસ એનપીએમ પ્રતિબંધો છે કે જે ટોકન્સ 2FA છોડે છે તે નિવૃત્ત કરવામાં આવી રહ્યા છે; તે WS1.3 ગેરંટી રાખતી વખતે પ્રોજેક્ટમાં v3.8.48 સુધીનો સંપૂર્ણ સ્વચાલિત પ્રવાહ પુનઃસ્થાપિત કરે છે (લીક થયેલ ટોકન એકલા — પ્રકાશિત કરી શકતું નથી ત્યાં કોઈ ટોકન નથી).

**વન-ટાઇમ સેટઅપ (માલિક):** npmjs.com → પેકેજ `omniroute` → સેટિંગ્સ → _Trusted Publisher_ → GitHub: માલિક `diegosouzapw`, રેપો `OmniRoute`, વર્કફ્લો `npm-publish.yml` (પર્યાવરણ: કોઈ નહીં). જ્યાં સુધી તે અસ્તિત્વમાં ન હોય ત્યાં સુધી, સ્વચાલિત પગલું `ENEEDAUTH` સાથે નિષ્ફળ જાય છે : `publish_mode=staged` (નીચે) અથવા `direct` સાથે ફરીથી મોકલો.

તેના ટારબોલને માન્ય કરવા માટે ઉમેદવાર રેફ પર `npm-publish.yml` મોકલો અને પ્રકાશિત કર્યા વિના મેટ્રિક્સ ઇન્સ્ટોલ `dry_run=true`. રન સારાંશ SHA-256 રેકોર્ડ કરે છે.

### તબક્કાવાર પ્રકાશન (વિનંતિ — `publish_mode=staged` પર)

npm-publish વર્કફ્લો હવે સીધો પ્રકાશિત થતો નથી: તે પેક્ડ ટારબોલ (`check:pack-boot`) ને બુટ કરે છે અને પછી `npm stage publish` — ચલાવે છે ચોક્કસ બાઇટ્સ રજિસ્ટ્રી પર પાર્ક કરવામાં આવે છે,** ઇન્સ્ટોલ કરી શકાય તેવું નથી** જ્યાં સુધી માલિક મંજૂર ન કરે. માનવ 2FA ગેટ AFTER સાબિતી માટે ખસેડવામાં આવ્યો હતો, તેની પહેલાં નહીં.

**વર્કફ્લો લીલો થઈ જાય પછી માલિકનો પ્રવાહ:**

1. `npm stage list omniroute` — સ્ટેજ આઈડી શોધો (વર્કફ્લો સારાંશમાં પણ મુદ્રિત).
2. સ્ટેજ કરેલ બાઇટ્સ ચકાસો (ભલામણ કરેલ): `npm stage download <id>`, પછી ડાઉનલોડ કરેલ ટારબોલને ટેમ્પ પ્રીફિક્સમાં ઇન્સ્ટોલ કરો અને તેને બુટ કરો (`npm run check:pack-boot` એ જ પેકને સ્વચાલિત કરે છે→CI માં→ બૂટ ચુકાદો ઇન્સ્ટોલ કરે છે).
3. `npm stage approve <id>` — ધ 2FA પ્રોમ્પ્ટ IS પ્રકાશિત કરો. `npm stage reject <id>` કાઢી નાખે છે.
4. પોસ્ટ-પબ્લિશ નેટ: પોસ્ટ-પબ્લિશ વેરિફાયર ( v3.8.49 પ્લાનનુંWS1.4) સાર્વજનિક રજિસ્ટ્રીમાંથી પ્રકાશિત સંસ્કરણને સ્વચ્છ કન્ટેનરમાં ઇન્સ્ટોલ કરે છે અને તેને બૂટ કરે છે.

**ઇમર્જન્સી ફોલબેક:** `publish_mode=direct` સાથે `workflow_dispatch` વારસાને તાત્કાલિક `npm publish` પુનઃસ્થાપિત કરે છે (જો સ્ટેજિંગ પોતે ગેરવર્તન કરે તો જ ઉપયોગ કરો; શા માટે રેકોર્ડ કરો).

**વન-ટાઇમ સખ્તાઇ (માલિક, npmjs.com):** માત્ર સ્ટેજ મોડમાં `omniroute` માટે ટ્રસ્ટેડ પબ્લિશરને ગોઠવો જેથી લીક થયેલ લાંબો સમય ટકી રહેલું ટોકન સીધું ગમે ત્યાંથી `npm publish` કરી શકતું નથી — CI માત્ર સ્ટેજ કરી શકે છે; માત્ર માલિકની 2FA રિલીઝ.

**તૂટેલી-આર્ટિફેક્ટ પ્લેબુક (અપરિવર્તિત):** `npm deprecate omniroute@<bad> "<reason> — use <fixed>"` મૂળભૂત રીફ્લેક્સ તરીકે (મિનિટ, ઉલટાવી શકાય તેવું); `npm unpublish` માત્ર 72h/no-dependents વિન્ડોની અંદર અને પ્રથમ ચાલ તરીકે ક્યારેય નહીં. Docker: સંસ્કરણ ટેગ ક્યારેય ફરીથી લખશો નહીં — રોલબેક એ `latest` છેલ્લા સારા ડાયજેસ્ટ પર ફરીથી નિર્દેશિત કરી રહ્યું છે.

**Docker હબ `latest` (દરેક સ્થિર SemVer પ્રકાશન પર જરૂરી છે):** `docker-publish` વર્કફ્લોને ટેગ કરવું આવશ્યક છે** બંને** `X.Y.Z` અને, જ્યારે `should-promote-latest.sh` સંમત થાય છે ત્યારે આ સૌથી વધુ સ્થિર SemVer છે, `:latest` સાથે** સમાન પાચન** . નોકરી પછી: હબ `latest` ડાયજેસ્ટ નવા SemVer ડાયજેસ્ટ અને `last_updated` ખસેડવામાં આવે છે. `:latest` જૂની બિલ્ડ પર છોડશો નહીં જ્યારે રીલીઝ નોટ્સ ફિક્સેસ વિશે વાત કરે છે જે ફક્ત git પર અસ્તિત્વ ધરાવે છે. કંપોઝ ક્વિકસ્ટાર્ટ્સ `:latest` ઉપયોગ કરે છે; GitOps `X.Y.Z` પિન કરતા રહેવું જોઈએ. [Docker રિલીઝ ચેનલો](../guides/DOCKER_GUIDE.md#release-channels) અને #10317 જુઓ.

**Docker હબ સંસ્થા ભંડાર (`cheaperinference/omniroute`):** Docker હબ નેમસ્પેસ વચ્ચે રીપોઝીટરીને ખસેડી શકતું નથી, તેથી `diegosouzapw/omniroute` તેનો પુલ હિસ્ટ્રી અને દરેક રીલીઝ રાખે છે, અને `docker-publish` નું `mirror-org-dockerhub` જોબ `ghcr.io/cheaper-inference/omniroute` થી ઓર્ગેનાઈઝેશન રીપોઝીટરીમાં દરેક રીલીઝ થયેલ વર્ઝન (અને `:latest` જ્યારે પ્રમોટ કરવામાં આવે છે) ની નકલ કરે છે. તેને `DOCKERHUB_ORG_USERNAME` / `DOCKERHUB_ORG_TOKEN` રહસ્યોની જરૂર છે; તેમના વિના જોબ "Docker Hub org mirror skipped" ચેતવણી સાથે લીલી રહે છે અને અન્ય રજિસ્ટ્રી સામાન્ય રીતે પ્રકાશિત થાય છે. ત્યાં પછીથી પ્રકાશિત સંસ્કરણ પ્રકાશિત કરવા માટે, ચલાવો** ક્રિયાઓ → મિરર Docker ઇમેજને Docker હબ org → રન વર્કફ્લો** `version=X.Y.Z` (અને ઉચ્ચતમ સ્થિર સંસ્કરણ માટે `promote_latest` ): તે હાલની છબીઓની નકલ કરે છે, કોઈ પુનઃબીલ્ડ નથી. તે રીપોઝીટરીનું Docker હબ વિહંગાવલોકન હાથ દ્વારા સેટ કરવામાં આવ્યું છે: API કે જે તેને સંપાદિત કરે છે તે સંસ્થા એક્સેસ ટોકન્સને નકારે છે. `deploy/dockerhub/README.md` ની સામગ્રી પેસ્ટ કરો, તે જ ફાઇલ જે પ્રકાશિત વર્કફ્લો `diegosouzapw/omniroute` ને મોકલે છે.

આ જ વર્કફ્લો 2027-06-30 સુધી લેગસી GHCR પેકેજ `ghcr.io/diegosouzapw/omniroute` પર દરેક રિલીઝની નકલ પણ કરે છે, તેથી તેના પર પિન કરેલા ઇન્સ્ટૉલ અપડેટ થતા રહે છે; તેની અનુક્રમણિકા " `ghcr.io/cheaper-inference/omniroute` પર ખસેડવામાં" વર્ણન ધરાવે છે. તેને `GHCR_LEGACY_TOKEN` સિક્રેટની જરૂર છે ( `write:packages` સાથે `diegosouzapw` નું ક્લાસિક વ્યક્તિગત એક્સેસ ટોકન); તેના વિના "લેગસી GHCR મિરર સ્કીપ્ડ" ચેતવણી સાથે જોબ સ્કીપ થાય છે.

### સ્થિર પ્રકાશન માટે ઉમેદવારની છબી

એકવાર તે ડિફોલ્ટ બ્રાન્ચ બનવાનું બંધ કરી દે તે પછી`docker-publish` રીલીઝ બ્રાન્ચ પર દબાણ કરે છે. ટેગીંગ કરતા પહેલા, મેન્યુઅલી ચલાવો**Docker ઉમેદવારની છબી** `ref` સાથે સ્થિર પ્રકાશન શાખા અથવા સંપૂર્ણ કમિટ SHA પર સેટ કરો. વર્કફ્લો ઇમેજ બનાવે છે, સ્મોક-ટેસ્ટ લોગિન અને પાસકીઝ બનાવે છે અને ડિફોલ્ટ રૂપે ઇમેજને પ્રકાશિત કર્યા વિના 3-દિવસના આર્ટિફેક્ટ તરીકે રાખે છે.

### DigitalOcean માર્કેટપ્લેસ છબી

એકવાર વર્કફ્લો ડિફોલ્ટ બ્રાન્ચ પર પહોંચી જાય, [DigitalOcean માર્કેટપ્લેસ ઇમેજ વર્કફ્લો](../../.github/workflows/digitalocean-marketplace.yml) સફળ થઈ શકે છે** Docker હબ પર પ્રકાશિત કરો** સ્થિર ટેગ માટે ચલાવો. રીપોઝીટરી વેરીએબલ `DO_MARKETPLACE_AUTO` મેન્યુઅલ ડિસ્પેચ માટે ડિફોલ્ટ થાય છે જ્યારે સેટ ન હોય અથવા `off`. સ્નેપશોટ માટે `build` ઉપયોગ કરો અને HTTPS સ્મોક ટેસ્ટ અથવા `submit` પણ પરીક્ષણ કરેલ સ્નેપશોટ સમીક્ષા માટે મોકલો. હાલના સ્નેપશોટ સાથે સ્વચાલિત સ્કીપ વર્ઝન ચાલે છે.

રીબિલ્ડ કરવા માટે રીલીઝ વર્ઝન સાથે મેન્યુઅલી ડિસ્પેચ કરો. ડિફૉલ્ટ `submit=false` બિલ્ડ અને સ્મોક-ટેસ્ટ; `submit=true` પણ સબમિટ કરે છે. બંને ટ્રિગર્સને રિલીઝ ટેગ અને `cheaperinference/omniroute:latest` માટે મેચિંગ ડાયજેસ્ટની જરૂર છે. ઓળખપત્ર અને સૂચિ ચકાસણી માટે [છબી કીટ](../../deploy/digitalocean/README.md) જુઓ.

## હોટફિક્સ ફાસ્ટ-લેન (લેબલ `hotfix`)

`hotfix` લેબલ ધરાવતો PR ભારે CI મેટ્રિક્સ (9-શાર્ડ E2E, કવરેજ રેચેટ,
ક્વોલિટી-ગેટ, ક્વોલિટી-એક્સ્ટેન્ડેડ)ને બાયપાસ કરે છે અને ઝડપી, ઉચ્ચ-સિગ્નલ ગેટ્સ જાળવી રાખે છે: બિલ્ડ,
યુનિટ શાર્ડ્સ, ઇન્ટિગ્રેશન, vitest, lint/typecheck, docs-sync, `check:pack-artifact`
અને ટારબોલ બૂટ-સ્મોક (`check:pack-boot`). લક્ષ્ય: લગભગ 33 મિનિટને બદલે ≤15 મિનિટમાં ગ્રીન.

**એન્ટ્રી પોલિસી — ચારેય આવશ્યક (Chromium/VS Code/Node ઇમર્જન્સી લેનના આધારે):**

1. **તીવ્રતા**: પ્રોડક્શન તૂટેલું છે — પ્રકાશિત આર્ટિફેક્ટ બૂટ વખતે ક્રેશ થાય છે / સુરક્ષા ફિક્સ છે / રિલીઝના દરેક વપરાશકર્તાને અસર થાય છે. "મહત્વપૂર્ણ" એટલે "તૂટેલું" નથી.
2. **સત્તા**: માત્ર રિપોઝિટરીનો માલિક જ `hotfix` લેબલ લાગુ કરે છે. લેબલ જ મંજૂરી છે — કૅમ્પેઇન PR પર ક્યારેય સ્વ-સેવા ન કરવી.
3. **પુરાવો**: PR બોડીમાં અગાઉના સંપૂર્ણ-ગ્રીન ભારે રન (જે સ્કિપ થયેલી જોબ્સ ફરીથી ચકાસત)ની લિંક તેમજ ફિક્સની પોતાની નિષ્ફળ-પછી-સફળ ટેસ્ટની લિંક હોવી જોઈએ.
4. **સ્કોપ**: માત્ર cherry-pick — ન્યૂનતમ ફિક્સ, કોઈ રિફેક્ટર નહીં, કોઈ વધારાના ફેરફારો નહીં.

સ્કિપ થયેલી કવરેજ/રેચેટ સપાટી રિલીઝ બ્રાન્ચ પરના આગામી સંપૂર્ણ રન દ્વારા ફરીથી માન્ય કરવામાં આવે છે
(continuous release-green) — લેન WAITINGને સ્કિપ કરે છે, વૅલિડેશનને નહીં.
માત્ર ટેસ્ટ ધરાવતા ડિફ્સ (બધી ફાઇલો `tests/` હેઠળ અને `tests/e2e/` હેઠળ એકપણ નહીં)
E2E મેટ્રિક્સને આપમેળે સ્કિપ કરે છે, કોઈ લેબલ વિના.

## વિગતવાર ચેકલિસ્ટ

### પૂર્વ-પ્રકાશન

- [ ] આ પ્રકાશન માટે લક્ષિત તમામ PRs `release/vX.Y.0` માં મર્જ કરવામાં આવ્યા છે
- [ ] આ સંસ્કરણ માટેની તમામ ખુલ્લી Linear/issue આઇટમ્સ બંધ છે અથવા આગલા માઇલસ્ટોન પર ધકેલવામાં આવી છે
- [ ] `release/vX.Y.0` શાખા પર CI લીલો
- [ ] કોડમાં કોઈ `TODO(release)` માર્કર નથી: `grep -r "TODO(release)" src/ open-sse/`
- [ ] Docker `runtime-os` બેઝ ઇમેજ અપ ટુ ડેટ (હાલમાં `cgr.dev/chainguard/wolfi-base:latest@sha256:cc7d4006ee760d035bbfb8475cabbed324d2ee400bfce8972742a318608d31fd`)

### સંસ્કરણ અને ચેન્જલોગ

- [ ] `/version-bump-cc <patch|minor|major>` ચલાવો (Claude કોડ કૌશલ્ય)
  - બમ્પ્સ `package.json`, `electron/package.json`
  - છેલ્લા ટૅગથી ગિટ કમિટમાંથી `CHANGELOG.md` પુનઃજનરેટ કરે છે
  - README.md બેજેસ અપડેટ કરે છે
- [ ] CHANGELOG.md જાતે જ સમીક્ષા કરો અને જો જરૂરી હોય તો પ્રતિબદ્ધ સંદેશાઓ સાફ કરો
- [ ] `CHANGELOG.md` ઇક્વલ્સ `package.json` વર્ઝનમાં નવીનતમ સેમવર વિભાગની ખાતરી કરો
- [ ] આગામી કાર્ય માટે `## [Unreleased]` પ્રથમ ચેન્જલોગ વિભાગ તરીકે રાખો
- [ ] અપડેટ `docs/openapi.yaml` → `info.version` `package.json` સંસ્કરણની બરાબર હોવું જોઈએ

### કોડ ગુણવત્તા

- [ ] `npm run lint` — 0 ભૂલો (ચેતવણીઓ પહેલાથી અસ્તિત્વમાં છે)
- [ ] `npm run typecheck:core` — સ્વચ્છ
- [ ] `npm run typecheck:noimplicit:core` — સ્વચ્છ (કડક)
- [ ] સ્થિર `metrics.cycles` સીલિંગની અંદર `npm run check:cycles:ratchet` — (કોઈપણ ચક્ર પર એકદમ `check:cycles` 1 બહાર નીકળે છે, #15281)
- [ ] બજેટની અંદર `npm run check:any-budget:t11` —
- [ ] `npm run check:route-validation:t06` — સ્વચ્છ
- [ ] `npm run check:node-runtime` — સપોર્ટેડ રનટાઇમ ફ્લોર મેટ (`>=22.22.2 <23`, `>=24.0.0 <27`, `src/shared/utils/nodeRuntimeSupport.ts` માં `SUPPORTED_NODE_RANGE` દીઠ; `package.json` `engines` સાથે સંરેખિત)

### પરીક્ષણ

- [ ] `npm run test:unit` — પાસ
- [ ] `npm run test:vitest` — પાસ (MCP સર્વર, autoCombo, કેશ)
- [ ] `npm run test:coverage` — ગેટ 60/60/60/60 સંતુષ્ટ (statements/lines/functions/branches)
- [ ] `npm run test:integration` — પાસ (જો ફેરફાર થાય તો DB / હેન્ડલર્સને ટચ કરો)
- [ ] `npm run test:combo:matrix` — પાસ (કોમ્બો વ્યૂહરચના મેટ્રિક્સ: તમામ 22 સાર્વજનિક રૂટીંગ વ્યૂહરચનાઓની પસંદગીના નિર્ણયોને નિર્ણાયક રીતે સાબિત કરે છે; કોમ્બો રૂટીંગ, વ્યૂહરચના રીઝોલ્યુશન અથવા ફોલબેક લોજિકને સ્પર્શ કરતી વખતે ચલાવો)
- [ ] `RUN_COMBO_LIVE=1 npm run test:combo:live` —**optional/manual** (ગેટેડ રીઅલ-અપસ્ટ્રીમ સ્મોક; VPS `root@192.168.0.15` માંથી ફક્ત વાંચવા માટેનો DB સ્નેપશોટ સ્ત્રોતો; વાસ્તવિક પ્રદાતાઓને હિટ કરે છે, ક્રેડિટ ખર્ચ થાય છે; CI માં ક્યારેય ચાલતું નથી; ગેટ વગર સ્વચ્છ રીતે છોડે છે)
- [ ] `npm run test:combo:live:vps` —**optional/manual** (Phase-3 VPS લાઇવ સ્મોક: પ્લેન નોડ ESM દ્વારા લાઇવ `.15` સર્વર સામે 7 HTTP દૃશ્યો; `ssh root@192.168.0.15` ની જરૂર છે; creates/deletes માત્ર `__live_test__*` કોમ્બોઝ; વાસ્તવિક પ્રદાતાઓને હિટ કરે છે; CI માં ક્યારેય ચાલતું નથી)
- [ ] `npm run test:e2e` — પાસ (UI ફેરફારો)
- [ ] `npm run test:protocols:e2e` — પાસ (MCP/A2A ફેરફારો)
- [ ] `npm run test:ecosystem` — પાસ

### હુક્સ (હસ્કી માન્ય)

હસ્કી હુક્સ `.husky/` માં રહે છે અને git ઑપરેશન પર આપમેળે ચાલે છે.

- **પૂર્વ પ્રતિબદ્ધ:** `npx lint-staged + node scripts/check/check-docs-sync.mjs + npm run check:any-budget:t11`
- **પૂર્વ દબાણ:** ફાસ્ટ ડિટરમિનિસ્ટિક ગેટ્સ — `npm run check:any-budget:t11 && npm run check:tracked-artifacts` (સક્રિય 2026-06-13). ઇરાદાપૂર્વક `test:unit` (ધીમી; CI `test-unit` જોબ દ્વારા આવરી લેવામાં આવે છે) બાકાત કરે છે.
  - પ્રકાશન શાખાઓને દબાણ કરતા પહેલા `npm run test:unit` જાતે ચલાવો.

જો હૂક નિષ્ફળ જાય તો: અંતર્ગત સમસ્યાને ઠીક કરો, `--no-verify` સાથે બાયપાસ કરશો નહીં.

### પરંપરાગત પ્રતિબદ્ધતાઓ

તમામ રીલીઝ-બાઉન્ડ કમિટોએ `type(scope): subject` ફોર્મેટને અનુસરવું આવશ્યક છે.

**માન્ય પ્રકારો:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `style`, `ci`

**માન્ય અવકાશ:** `db`, `sse`, `oauth`, `dashboard`, `api`, `cli`, `docker` `authz` `ci`, `mcp`, `a2a`, `memory`, `skills`, `cloud-agent`, `guardrails`, `compression`, `auto-combo`, `resilience`, `providers`, `executors`, `translator`, `domain`

બ્રેકિંગ ફેરફારો: સ્કોપ પછી `BREAKING CHANGE:` ફૂટર અથવા `!` ઉમેરો (દા.ત. `feat(api)!: drop /v0`).

### દસ્તાવેજીકરણ

- [ ] `npm run check:docs-sync` પાસ (પ્રી-કમિટ દ્વારા ઓટો-રન)
- [ ] `npm run check:docs-all` પાસ. તેની સલાહકાર `check:deprecated-versions` ફ્લેગ આવૃત્તિઓ સ્પષ્ટપણે OmniRoute (3.6.x અને પહેલાની) ને આભારી છે અને તારીખોને અવગણે છે.
- [ ] `npm run check:env-doc-sync` બહાર નીકળે છે 0 — કોડ ↔ `.env.example` ↔ `docs/reference/ENVIRONMENT.md` env કરાર અકબંધ છે
- [ ] `npm run check:doc-links` પુનઃરચના પછી 0 — કોઈ તૂટેલા આંતરિક માર્કડાઉન સંદર્ભોમાંથી બહાર નીકળે છે
- [ ] `docs/architecture/ARCHITECTURE.md` storage/runtime ડ્રિફ્ટ માટે સમીક્ષા કરી
- [ ] `docs/guides/TROUBLESHOOTING.md` એ env var અને ઓપરેશનલ ડ્રિફ્ટ માટે સમીક્ષા કરી
- [ ] જો `.env.example` બદલાયેલ છે: `docs/reference/ENVIRONMENT.md` અપડેટ કરેલ છે
- [ ] જો નવી સુવિધામાં UI હોય તો : `docs/guides/USER_GUIDE.md` તેનો ઉલ્લેખ કરે છે
- [ ] જો નવી સુવિધામાં API છે : `docs/reference/API_REFERENCE.md` + `docs/openapi.yaml` અપડેટ કરવામાં આવ્યું છે
- [ ] જો નવી સુવિધા મોડ્યુલ છે: સમર્પિત `docs/<MODULE>.md` અસ્તિત્વમાં છે
- [ ] જો ફેરફાર થાય તો: `docs/guides/TROUBLESHOOTING.md` પાસે સ્થળાંતર નોંધ છે

### i18n

- [ ] `npm run i18n:check` સ્ત્રોત દસ્તાવેજો સાથે સુમેળમાં 0 — અનુવાદ સ્થિતિ (`.i18n-state.json`) માંથી બહાર નીકળે છે (કડક મોડમાં કોઈ ડ્રિફ્ટ કરેલ સ્રોત નથી; ચેતવણી-મોડ એડવાઈઝરી છેલ્લી મિનિટના દસ્તાવેજ ટચ-અપ્સ માટે સ્વીકાર્ય છે, પરંતુ ટેગિંગ પહેલાં 0 હોવી જોઈએ)
- [ ] 80% કવરેજ ફ્લોર પર અથવા તેનાથી ઉપરના દરેક UI લોકેલમાંથી`npm run i18n:check-ui-coverage` 0 — બહાર નીકળે છે
- [ ] `npm run i18n:sync-ui:dry` તમામ 66 લક્ષ્ય લોકેલમાં 0 ખૂટતી કીની જાણ કરે છે ( `en` સ્ત્રોત સિવાય દરેક લોકેલ)
- [ ] જો સ્ત્રોત અંગ્રેજી દસ્તાવેજ બદલાયો હોય, તો ટેગ કરતા પહેલા `npm run i18n:run` ( `.env` માં `OMNIROUTE_TRANSLATION_API_KEY` જરૂર છે) ચલાવો
- [ ] અનુવાદનું યોગદાન જો નાનું હોય તો આગામી પ્રકાશન માટે સ્થગિત કરી શકાય છે ( CHANGELOG માં ટ્રૅક કરો)

### ડેટાબેઝ સ્થળાંતર

- [ ] જો `src/lib/db/migrations/` પાસે નવી ફાઈલો છે:
  - [ ] પ્રત્યેક સ્થળાંતર નિર્દોષ છે (`CREATE TABLE IF NOT EXISTS`, વગેરે.)
  - [ ] વ્યવહારોમાં લપેટાયેલું સ્થળાંતર
  - [ ] યોગ્ય રીતે ક્રમાંકિત (ક્રમમાં કોઈ અંતર નથી)
- [ ] તાજા ઇન્સ્ટોલ પર પરીક્ષણ કરો: `~/.omniroute/omniroute.db` કાઢી નાખો અને `npm run dev` ચલાવો
- [ ] હાલના ઇન્સ્ટોલ પર પરીક્ષણ કરો: બેકઅપ DB, સ્થળાંતર ચલાવો, સ્કીમા ચકાસો
- [ ] WAL ફાઇલો (`-wal`, `-shm`) યોગ્ય રીતે હેન્ડલ કરવામાં આવે છે જો સ્થળાંતર કોષ્ટકોને ફરીથી લખે છે

### પ્રદાતા કેટલોગ (Zod-માન્યતા)

- [ ] `src/shared/constants/providers.ts` Zod સ્કીમા લોડ સમયે માન્ય છે
  - [ ] બધા પ્રદાતાઓ પાસે આવશ્યક ક્ષેત્રો છે (`id`, `label`, `kind`, વગેરે.)
  - [ ] `freeNote` નવા મફત પ્રદાતાઓ માટે પ્રદાન કરે છે
  - [ ] OAuth પ્રદાતાઓએ `src/lib/oauth/constants/oauth.ts` માં `oauthConfig` નોંધાયેલ છે
- [ ] જો નવો પ્રદાતા ઉમેરાયો હોય તો: `open-sse/executors/` માં અનુરૂપ એક્ઝિક્યુટર
- [ ] જો બિન-ઓપનએઆઈ ફોર્મેટ: `open-sse/translator/` માં અનુવાદક
- [ ] `open-sse/config/providerRegistry.ts` માં નોંધાયેલ મોડેલો
- [ ] `tests/unit/` કવર પ્રદાતા વર્ગીકરણ અને રૂટીંગમાં એકમ પરીક્ષણો

### ડેસ્કટોપ (Electron)

જો `electron/` બદલાઈ જાય:

- [ ] `npm run electron:smoke:packaged` પાસ
- [ ] `:win`, `:mac`, `:linux` માંથી ઓછામાં ઓછા એક માટે પરીક્ષણ કરેલ બિલ્ડ્સ
- [ ] કોડ હસ્તાક્ષર પ્રમાણપત્રની સમયસીમા સમાપ્ત થઈ નથી (જો હસ્તાક્ષર કરતા હોય તો)
- [ ] `electron/package.json` વર્ઝન રૂટ `package.json` સાથે મેળ ખાય છે
- [ ] ઓટો-અપડેટ ચેનલ પોઇન્ટર અપડેટ થાય છે જો `stable` પર રિલીઝ કરવામાં આવે છે

### લેઆઉટ બનાવો

રિપોઝીટરી ત્રણ અલગ-અલગ આઉટપુટ ડિરેક્ટરીઓનો ઉપયોગ કરે છે — તેમને ક્યારેય મિશ્રિત કરતું નથી:

| ડિરેક્ટરી | હેતુ                                                       | ટ્રૅક કર્યું? |
| --------- | ---------------------------------------------------------- | ------------- |
| `src/`    | એપ્લિકેશન સ્ત્રોત (TypeScript / TSX)                       | હા            |
| `.build/` | મધ્યવર્તી — `next build` આઉટપુટ બનાવો (`distDir`)          | ના (અવગણાયેલ) |
| `dist/`   | `assembleStandalone` દ્વારા એસેમ્બલ કરેલ શિપેબલ npm બંડલ — | ના (અવગણાયેલ) |

> **ઓપરેટરની નોંધ:** રિમોટ VPS ઇમેજ ડિરેક્ટરી `/usr/lib/node_modules/omniroute/app/` રહે છે. માત્ર આ** ઇન-રેપો** બિલ્ડ આઉટપુટ ખસેડ્યું (`app/` → `dist/`). રિમોટ `app/` dir — no VPS પાથ ફેરફારોની આવશ્યકતામાં કૌશલ્યો rsync `dist/` સમાવિષ્ટો ગોઠવે છે.

**સિંગલ-બિલ્ડ ફ્લો:**

```
npm run build:release
  └─ rm -rf .build dist          (clean)
  └─ next build → .build/next/   (intermediates)
  └─ assembleStandalone          (copies standalone + static + public + natives → dist/)
  └─ writes dist/BUILD_SHA       (HEAD sentinel)
```

શું NOT ચલાવો `npm run build` જમાવવા માટે અલગ `npm run build:cli` પછી — નો ઉપયોગ કરો `npm run build:release` જે એક આદેશમાં સ્વચ્છ + કરે છે.

### આર્ટિફેક્ટ માન્યતા

- [ ] `npm run build:release` સફળ થાય છે અને `dist/BUILD_SHA` == `git rev-parse --short HEAD`
- [ ] `npm run check:pack-artifact` સ્વચ્છ — નો `app.__qa_backup`, `scripts/scratch`, `package-lock.json`, અથવા અન્ય સ્થાનિક અવશેષો
- [ ] `dist/server.js` બિલ્ડ પછી અસ્તિત્વમાં છે
- [ ] વૈકલ્પિક સ્થાનિક પેકેજ્ડ-રનટાઇમ સ્મોક: `npm run dev:candidate -- validate` પછી `npm run dev:candidate -- build` પેક્ડ ટારબોલને એક અલગ `DATA_DIR` પર બૂટ કરે છે અને `/api/health` + `/v1/models` તપાસે છે ( [યોગદાન ગોલ્ડન પાથ](CONTRIBUTION_GOLDEN_PATH.md#local-candidate-loop) જુઓ )

### ટેગીંગ અને રીલીઝ

- [ ] `/generate-release-cc` ચલાવો (Claude કોડ કૌશલ્ય):
  - ટૅગ `vX.Y.Z` બનાવે છે
  - ટેગ અને શાખાને દબાણ કરે છે
  - ચેન્જલોગ બોડી સાથે GitHub રિલીઝ ખોલે છે
  - Electron ઇન્સ્ટોલર્સ જોડે છે (જો બનેલ હોય તો)
- [ ] અથવા મેન્યુઅલી:
  ```bash
  git tag -a vX.Y.Z -m "Release vX.Y.Z"
  git push origin vX.Y.Z
  gh release create vX.Y.Z --notes-from-tag
  ```

### જમાવટ કરો

ડિપ્લોય કૌશલ્યો પ્રકાશ rsync ફ્લો — no `npm pack`, no `npm i -g` ઉપયોગ કરે છે:

- [ ] ડિપ્લોય કૌશલ્યનો ઉપયોગ કરો જે લક્ષ્ય સાથે મેળ ખાય છે:
  - `/deploy-vps-local-cc` — સ્થાનિક VPS (192.168.0.15)
  - `/deploy-vps-akamai-cc` — અકામાઈ VPS (69.164.221.35)
  - `/deploy-vps-both-cc` — બંને
- [ ] જમાવતા પહેલા, `dist/BUILD_SHA` == `git rev-parse --short HEAD` ની પુષ્ટિ કરો
- [ ] જ્યાં `node_modules` વાસ્તવિક હોય ત્યાં બિલ્ડ ચાલવું આવશ્યક છે (મુખ્ય ચેકઆઉટ અથવા `npm ci` વર્કટ્રી — NOT એ સિમલિંક્ડ વર્કટ્રી)
- [ ] સ્મોક ટેસ્ટ જમાવવામાં આવેલ ઉદાહરણ:
  - ઓપન `/dashboard/health` → ચેક વર્ઝન સ્ટ્રિંગ મેચ રીલીઝ
  - જાણીતા પ્રદાતા સામે `/v1/chat/completions` વિનંતી ચલાવો
  - ચકાસો `/api/monitoring/health` `CLOSED` સર્કિટ બ્રેકર્સ આપે છે
  - MCP પરિવહન પ્રતિસાદની પુષ્ટિ કરો (`/mcp` HTTP, `/mcp-sse` SSE)

### પોસ્ટ-પ્રકાશન

- [ ] `/capture-release-evidences-cc` ચલાવો (Claude કોડ કૌશલ્ય)
  - નવી સુવિધાઓના WebP screenshots/recordings કેપ્ચર કરે છે
  - રીલીઝ નોટ્સ / બ્લોગ પોસ્ટ સાથે જોડે છે
- [ ] રિલીઝની જાહેરાત સાથે GitHub ચર્ચાઓ / Discord અપડેટ કરો
- [ ] આગલા સંસ્કરણ માટે માઇલસ્ટોન ખોલો
- [ ] જો મહત્વપૂર્ણ હોય તો: એપ્લિકેશનમાં બેનર માટે ચર્ચાને પિન કરો અથવા `news.json` માં પોસ્ટ કરો

### રડાર જાહેર-લોંચ ગેટ

રડાર જાહેરાત ઇરાદાપૂર્વક `active: false` સાથે પ્રતિબદ્ધ છે. નીચેની દરેક આઇટમના પુરાવા મળ્યા પછી સક્રિયકરણ એ એક અલગ ફેરફાર છે:

- [ ] બધા સ્ટેક્ડ રડાર PRs મર્જ કરવામાં આવ્યા છે અને રિલીઝ-ટિપ CI લીલો છે
- [ ] ડિપ્લોય કરો અને કન્ફર્મ કરો કે રડાર સ્ક્રીન ડિફૉલ્ટ રૂપે દૃશ્યમાન છે અને ફીડ સિંક પસંદ ન થાય ત્યાં સુધી નિષ્ક્રિય રહે છે
- [ ] નામના રડાર હોસ્ટ પર `GET /planos`, `/termos`, `/privacidade`, અને `/reembolso` ધુમાડો
- [ ] ખાનગી સેવામાં રેકોર્ડ ઓપરેટર identity/contact/address અને માલિક-મંજૂર કાનૂની સમીક્ષા
- [ ] માત્ર ટેસ્ટ મોડમાં જ સ્ટ્રાઇપ ચેકઆઉટ અને હસ્તાક્ષરિત વેબહૂકનો ઉપયોગ કરો
- [ ] મંજૂર sender/domain સાથે એક એન્ક્રિપ્ટેડ ટ્રાન્ઝેક્શનલ-ઈમેલ ડિલિવરીનો અભ્યાસ કરો
- [ ] બેકઅપ પુનઃસ્થાપિત કરો અને એક નિરીક્ષણ કરેલ, બજેટ-કેપ્ડ સંશોધન ચલાવો
- [ ] દાન પુરાવા સ્વીકારતા પહેલા BRL/PIX સમીક્ષા નીતિને મંજૂર કરો
- [ ] પહેલાના ગેટ પછી જ સાર્વજનિક ચેકઆઉટ સક્ષમ કરો, પછી નવા `news.json` ID સક્રિય કરો
- [ ] ચકાસો કે હોમ બેનર સ્થાનિક નકલનો ઉપયોગ કરે છે અને જૂની ID બરતરફ કર્યા પછી એક નવો ID ફરીથી દેખાય છે

## Embedded Services સ્મોક (v3.8.4+)

Embedded servicesમાં ફેરફારો સમાવતી કોઈપણ રિલીઝ મોકલતા પહેલાં, ચકાસો:

### Fresh-DB બૂટ (માઇગ્રેશન અથડામણો પકડે છે — v3.8.4 હોટફિક્સ પછી ઉમેરાયું)

- [ ] `DATA_DIR=$(mktemp -d) npm start &` — બૂટ માટે 10 સેકન્ડ રાહ જુઓ
- [ ] `curl -s http://127.0.0.1:20128/api/services/9router/status | jq '.tool'` `"9router"` પરત કરે છે (404 નહીં, 500 નહીં). આથી ખાતરી થાય છે કે માઇગ્રેશન `071_services.sql` લાગુ થયું છે અને પંક્તિ seed કરવામાં આવી છે.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(version_manager);" | grep -E "provider_expose|logs_buffer_path|last_sync_at"` 3 પંક્તિઓ પરત કરે છે.
- [ ] `sqlite3 $DATA_DIR/storage.sqlite "PRAGMA table_info(webhooks);" | grep -E "kind|metadata_encrypted"` 2 પંક્તિઓ પરત કરે છે (`070_webhooks_kind_metadata.sql` લાગુ થયાની માન્યતા આપે છે).
- [ ] `node --import tsx/esm --test tests/unit/db/no-migration-collisions.test.ts` સફળ થાય છે — ભવિષ્યની અથડામણો સામે સુરક્ષા આપે છે.

### 9Router

- [ ] `POST /api/services/9router/install` 2 મિનિટની અંદર `installedVersion` સાથે 200 પરત કરે છે
- [ ] `POST /api/services/9router/start` 30 સેકન્ડની અંદર 200 અને `state: "running"` પરત કરે છે
- [ ] `GET /api/services/9router/status` `health: "healthy"` દર્શાવે છે
- [ ] `"model": "9router/auto/..."` સાથેનું `POST /v1/chat/completions` 200 પરત કરે છે (9Router મારફતે end-to-end રૂટિંગ)
- [ ] `GET /dashboard/providers/services/9router/embed/dashboard` પ્રોક્સીની અંદર 9Routerનું નેટિવ UI રેન્ડર કરે છે (સીધો `127.0.0.1:port` iframe નહીં)
- [ ] `POST /api/services/9router/rotate-key` `{ keyRotated: true }` પરત કરે છે અને સેવા સ્વચ્છ રીતે પુનઃશરૂ થાય છે
- [ ] `POST /api/services/9router/stop` 200 અને `state: "stopped"` પરત કરે છે
- [ ] `GET /api/services/9router/logs?tail=50` તાજેતરની પંક્તિઓ ધરાવતી `snapshot` ઇવેન્ટ સાથે SSE સ્ટ્રીમ પરત કરે છે
- [ ] `PATH`માં `npm` વિનાના પર્યાવરણમાં ઇન્સ્ટોલ કરવાથી સ્ટેક ટ્રેસ વિનાનો, વપરાશકર્તા-મૈત્રીપૂર્ણ ભૂલ સંદેશ સાથે 500 પરત થાય છે

### CLIProxyAPI

- [ ] `POST /api/services/cliproxy/install` 2 મિનિટની અંદર 200 પરત કરે છે
- [ ] `POST /api/services/cliproxy/start` 30 સેકન્ડની અંદર 200 અને `state: "running"` પરત કરે છે
- [ ] `GET /api/services/cliproxy/status` `health: "healthy"` દર્શાવે છે
- [ ] `POST /api/services/cliproxy/stop` 200 અને `state: "stopped"` પરત કરે છે
- [ ] `GET /api/services/cliproxy/logs?tail=50` SSE સ્ટ્રીમ પરત કરે છે

### સુરક્ષા રિગ્રેશન

- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/9router/start` `403 LOCAL_ONLY` પરત કરે છે
- [ ] `curl -H "X-Forwarded-For: 1.2.3.4" http://localhost:20128/api/services/cliproxy/start` `403 LOCAL_ONLY` પરત કરે છે
- [ ] `/api/services/*` તરફથી મળતા ભૂલ પ્રતિસાદોમાં `err.stack` અથવા સંપૂર્ણ ફાઇલ પાથ સમાવિષ્ટ નથી

## v3.8.0+ ચકાસણીઓ

કોઈપણ v3.8.x રિલીઝ મોકલતા પહેલાં, આ વધારાની બાબતો ચકાસો:

- [ ] `omniroute --tray` macOS પર બૂટ થાય છે (`~/.omniroute/runtime/`માં systray2 ઇન્સ્ટોલ કરેલું છે)
- [ ] `omniroute --tray` Linux પર બૂટ થાય છે (DISPLAY જરૂરી છે; સેટ ન હોય ત્યારે સૌમ્ય ભૂલ)
- [ ] `omniroute --tray` Windows પર બૂટ થાય છે (PowerShell NotifyIcon, કોઈ વધારાના બાઇનરી નહીં)
- [ ] `omniroute config tray enable` autostart એન્ટ્રી બનાવે છે; disable તેને દૂર કરે છે
- [ ] `npm install -g omniroute@<this-version>` ઘાતક રીતે બહાર નીકળ્યા વિના postinstall ચલાવે છે
- [ ] અપડેટ પાથ વૈકલ્પિક deps જાળવી રાખે છે: `omniroute update --apply` અને auto-updater
      `npm install -g … --include=optional` ચલાવે છે, જેથી `optionalDependencies` (better-sqlite3,
      keytar, tls-client, અને llmlingua SLM stack: `@atjsh/llmlingua-2@2.0.5`,
      `js-tiktoken`) અપડેટ પછી પણ જળવાઈ રહે. ultra `modelPath` SLM tier માટે
      tinybert model પણ જરૂરી છે, જે પ્રથમ ઉપયોગ વખતે `${DATA_DIR}/models/llmlingua` પર
      આપમેળે ડાઉનલોડ થાય છે. ત્યારબાદ postinstall
      (`scripts/build/colocateOptionals.mjs`) SLM optional closureને
      `dist/node_modules`માં સાથે રાખે છે, જેથી worker `@huggingface/transformers` ^4.2.0
      નો SINGLE instance resolve કરે — standalone trace bundlesમાં માત્ર transformers હોય છે,
      dynamically-imported optionals નહીં; તેથી આ વિના worker rootના transformers સામે
      llmlingua-2 લોડ કરશે અને SLM tier નિઃશબ્દ રીતે fail-open થશે.
- [ ] `.env` વિના `omniroute status` કાર્ય કરે છે (CLI token path, માત્ર loopback)
- [ ] `curl http://localhost:20128/api/shutdown` 401 પરત કરે છે (હંમેશાં સુરક્ષિત route)
- [ ] `curl -H "host: evil.com" http://localhost:20128/api/mcp/sse` 401 પરત કરે છે (loopback guard)
- [ ] પ્રથમ રન વખતે SQLite runtime `bundled` પર resolve થાય છે (bundled binary પ્લેટફોર્મ માટે માન્ય છે)
- [ ] `node_modules/better-sqlite3` કાઢી નાખવામાં આવે ત્યારે SQLite runtime `runtime` પર fallback થાય છે
- [ ] Smart MCP filter વાસ્તવિક `playwright-mcp browser_snapshot` આઉટપુટને સંકુચિત કરે છે (≥50% ઘટાડો)
- [ ] તમામ 10 `skills/omniroute*/SKILL.md` ફાઇલો raw GitHub URL મારફતે જાહેર રીતે fetch કરી શકાય છે
- [ ] નવા સેટઅપ વખતે onboarding wizard "How It Works" tier tour પગલું દર્શાવે છે
- [ ] Home dashboard tier coverage widget configured/active ગણતરીઓ દર્શાવે છે

---

## 3.9.0 LTS કટ (3.8.58 માં રિહર્સલ કરાયેલ)

v3.8.59 પછીનું આગલું વર્ઝન 3.9.0 છે, અને તેનું tip બે લાંબા સમય સુધી જળવાતા બ્રાન્ચમાં ફેરવાય છે:
`stable/v3` (v3 LTS લાઇન, npm `latest`) અને `develop` (v4, જેને 4.0.0 પર બમ્પ કરવામાં આવ્યું છે, npm
`nightly`). બ્રાન્ચ/ચૅનલ મોડેલ, forward-port અને લેબલ્સ
[RELEASE_STRATEGY.md](./RELEASE_STRATEGY.md) માં છે; યોજના [ROADMAP](../../ROADMAP.md) (Phase 3) માં છે. કટ એક જ વાર ચાલે છે;
3.8.58 તેને fork પર શરૂઆતથી અંત સુધી રિહર્સલ કરે છે, અને 3.8.59
[GO/NO-GO checklist](./LTS_GO_NO_GO.md) સાથે પૂર્ણ થાય છે.

### ડ્રાય-રન (ફક્ત વાંચવા માટે, કોઈપણ સમયે સુરક્ષિત)

```bash
npm run release:dry-run-lts-cut                       # વાસ્તવિક કટ: HEAD માંથી 3.9.0, અગાઉનું ટૅગ v3.8.59
npm run release:dry-run-lts-cut -- --from <3.9.0-tip> # સ્રોત કમિટને નિશ્ચિત કરો
```

`scripts/release/dry-run-lts-cut.mjs` કંઈપણ ચલાવતું નથી: તે git અને `gh` વાંચે છે અને
આખો ક્રમ પ્રિન્ટ કરે છે — પૂર્વશરતો (સ્રોત resolve થાય છે, સ્રોત રિપોઝિટરીમાં સંપૂર્ણ ઇતિહાસ છે —
shallow clone `stable/v3` push કરી શકતું નથી, receiving side પ્રથમ grafted parent પર pack નકારી દે છે,
તેથી full cloneમાંથી કટ કરો અથવા પહેલાં `git fetch --unshallow origin` ચલાવો — અગાઉનું
tag અસ્તિત્વમાં છે, `package.json` target version છે, `release-freeze` issue ખુલ્લો છે, હાલની release branch પર
કોઈ ખુલ્લી `Release branch not green` issue નથી
— અસ્તિત્વમાં ન હોય તેવી branch `?` unknown દર્શાવે છે, ક્યારેય green નહીં — omni-queue release PRs ને merge કરે છે (G11:
`config/merge-queue/config.json` માન્ય છે, તેના `bases` release branchનું સંચાલન કરે છે,
`mode` `live` છે, તેનું label અસ્તિત્વમાં છે), `release/*` ruleset હજી deletion અને force-pushને અવરોધે છે, અને
`stable/v3` તથા `develop` હજી અસ્તિત્વમાં નથી), બે branch પગલાં, કયા dormant-workflow
triggers અને `if:` conditions true થાય છે (અને કયા repository variable દ્વારા gated રહે છે અથવા canonical repository પર
pinned રહે છે), અપેક્ષિત dist-tags (`latest` → 3.9.0, `next` અને
`nightly` ખાલી) અને rollback. Exit `0` = `RESULT: READY`, `1` = કોઈ blocking precondition
નિષ્ફળ થઈ (`✗`), `2` = usage error. `--advisory <id,...>` કોઈ checkને warning (`!`)માં
downgrade કરે છે, તેને છુપાવ્યા વિના.

3.9.0 release freeze હજી ખુલ્લો હોય ત્યારે વાસ્તવિક cutનો dry-run ચલાવો — branches tag પછી અને Phase 12c દ્વારા
freeze હટાવવામાં આવે તે પહેલાં બનાવવામાં આવે છે.

### 3.8.58 રિહર્સલ (ફક્ત fork પર)

```bash
# 1. રિહર્સલ પરિમાણો સાથે વર્તમાન tip પર dry-run
npm run release:dry-run-lts-cut -- --target-version 3.8.58 --previous-tag v3.8.57 \
  --advisory freeze,base-green

# 2. FORK remote સામે ચલાવો (origin અથવા જેનું URL canonical
#    repository હોય તે કોઈપણ remote નકારવામાં આવે છે; દરેક પગલું terminal પર પુષ્ટિ માંગે છે)
git remote add rehearsal https://github.com/<you>/OmniRoute.git
node scripts/release/dry-run-lts-cut.mjs --execute --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green

# 3. forkમાં dormant workflows ચલાવો (જ્યાં dry-run canonical-repository pin દર્શાવે ત્યાં workflow_dispatch),
#    પછી rollback કરો
node scripts/release/dry-run-lts-cut.mjs --execute --rollback --remote rehearsal \
  --target-version 3.8.58 --previous-tag v3.8.57 --advisory freeze,base-green
```

develop bump commit git plumbing વડે બનાવવામાં આવે છે (working treeને સ્પર્શ્યા વિના) અને cycle-open commit જેવી જ
આ પાંચ filesમાં bump કરે છે: `package.json`, `open-sse/package.json`,
`electron/package.json`, `package-lock.json` અને `docs/openapi.yaml`. `[4.0.0]`
CHANGELOG section અને તેના i18n mirrors `develop` પર ત્યારબાદ ખોલવામાં આવે છે, તેની પ્રથમ
PR પહેલાં. સ્ક્રિપ્ટ npm dist-tagsમાં ક્યારેય ફેરફાર કરતી નથી — તેનો રિહર્સલ scratch package પર કરો.

### PR preview artifact (એક વાર build કરો, એ જ bytesને promote કરો)

`.github/workflows/preview-artifact.yml` PR headમાંથી એક production tarball build કરે છે અને
એ જ ચોક્કસ buildને validate કરે છે (#8084 slice (a)). ફક્ત same-repository PRs; કંઈપણ publish થતું નથી.

```bash
gh workflow run preview-artifact.yml -f pr_number=<N>   # અથવા `preview-artifact` label ઉમેરો
gh run download <run-id> --name preview-artifact-pr<N>-<sha7> --dir preview
cd preview && sha256sum -c SHA256SUMS
gh attestation verify omniroute-*.tgz --repo cheaper-inference/OmniRoute
npm install -g ./omniroute-*.tgz                          # preview install
```

Run `npm ci`, `npm run build:release`, `npm run check:pack-artifact` કરે છે, tarball pack કરે છે,
`npm run check:pack-boot` ચલાવે છે (fake secrets, ephemeral data dir), ફરીથી pack કરે છે અને
digest સમાન ન હોય તો નિષ્ફળ જાય છે, ત્યારબાદ `artifact-identity.json` (head SHA, base
SHA, lockfile hash, platform, arch, node ABI, bundler, build policy —
`scripts/release/artifact-identity.mjs`) રેકોર્ડ કરે છે અને અલગ jobમાં tarballને attest કરે છે. Previewને promote કરવાનો અર્થ
એ tarball install કરવાનો છે: sourceમાંથી ક્યારેય ફરીથી build ન કરો.

### કટ (3.9.0, GO પછી)

1. GO [LTS_GO_NO_GO.md](./LTS_GO_NO_GO.md) માં રેકોર્ડ કરવામાં આવ્યું.
2. `npm run release:dry-run-lts-cut -- --from v3.9.0` `RESULT: READY` પ્રિન્ટ કરે છે.
3. dry-run દ્વારા પ્રિન્ટ કરવામાં આવતી commands વડે `origin` પર branches હાથેથી બનાવો —
   સ્ક્રિપ્ટ `origin` પર push કરવાનો ઇનકાર કરે છે. સમીક્ષા કરાયેલ develop commitનો ફરી ઉપયોગ કરવા માટે,
   પહેલાં તમારા fork સામે 3.9.0 tip પર `--execute` rehearsal ચલાવો; તે બંને SHAs પ્રિન્ટ કરે છે, અને
   એ જ commits push કરી શકાય છે:

   ```bash
   git push origin <stable-sha>:refs/heads/stable/v3 <develop-sha>:refs/heads/develop
   ```

4. પ્રથમ PR આવે તે પહેલાં `stable/v3` અને `develop`ને સુરક્ષિત કરો (નિયમસેટ + મર્જ કતાર).
5. નિષ્ક્રિય વર્કફ્લો શાખાના અસ્તિત્વથી સક્રિય થાય છે: `forward-port.yml` (`stable/v3` પર push), `validate-stable-pr.yml` (`stable/v3` માટેના PRs) અને `nightly-v4-build.yml` (`develop`ના builds). Go-live પહેલાં, રિપોઝિટરી સિક્રેટ `secrets.FORWARD_PORT_TOKEN` સેટ કરો (જેથી CI forward-port PRs પર ચાલે); માલિક રિપોઝિટરી વેરિએબલ `vars.NIGHTLY_PUBLISH`ને `true` પર સેટ કરે અને npm Trusted Publishing `nightly-v4-build.yml` સ્વીકારે ત્યાં સુધી nightly publishing બંધ રહેશે. ચેનલનું નિર્ધારણ `scripts/release/dist-tag.mjs`માં થાય છે, અને `npm-publish.yml` પણ એ જ resolver વાપરે છે.
6. ચેનલો ચકાસો: `npm view omniroute dist-tags --json`માં `latest` = 3.9.0 દેખાવું જોઈએ અને v4 publish થાય ત્યાં સુધી `next` / `nightly` ન હોવા જોઈએ.
7. જરૂર પડે તો rollback કરો: `git push origin --delete refs/heads/stable/v3 refs/heads/develop`
   અને `npm dist-tag add omniroute@3.8.59 latest`.

---

## રોલબૅક

જો રિલીઝમાં ગંભીર સમસ્યા હોય:

1. `gh release edit vX.Y.Z --prerelease` (તેને નવીનતમ તરીકે ચિહ્નિત ન કરે)
2. `git tag -d vX.Y.Z && git push --delete origin vX.Y.Z` (માત્ર ત્યારે, જ્યારે વપરાશકર્તાઓએ તેને હજી અપનાવ્યું ન હોય)
3. અથવા: `release/vX.Y.0` પર હોટફિક્સ → પૅચ રિલીઝ `vX.Y.(Z+1)`
4. GitHub Discussions અને Discord પર તરત જ જાણ કરો

## કડક નિયમો

- ક્યારેય પણ સીધા `main` પર કમિટ કરશો નહીં
- ક્યારેય પણ `main` અથવા `release/*` બ્રાન્ચ પર `git push --force` નો ઉપયોગ કરશો નહીં
- ક્યારેય પણ Husky હૂક્સને (`--no-verify`) બાયપાસ કરશો નહીં
- ક્યારેય પણ સિક્રેટ્સ, ઓળખપત્રો અથવા `.env` ફાઇલો કમિટ કરશો નહીં
- કવરેજ ≥60/60/60/60 (સ્ટેટમેન્ટ્સ/લાઇન્સ/ફંક્શન્સ/બ્રાન્ચેસ) જાળવવું આવશ્યક છે
- `src/`, `open-sse/`, `electron/`, અથવા `bin/` માં પ્રોડક્શન કોડ બદલતી વખતે હંમેશાં ટેસ્ટ ઉમેરો અથવા અપડેટ કરો

## ઑટોમેટેડ સિંક તપાસ

PR ખોલતા પહેલાં સ્થાનિક રીતે ડૉક્સ સિંક ગાર્ડ ચલાવો:

```bash
npm run check:docs-sync
```

CI પણ આ તપાસ `.github/workflows/ci.yml` માં (લિન્ટ જોબ) ચલાવે છે.
