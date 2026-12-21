# Developer environment notes (ગુજરાતી)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

આ પાનું પ્રોજેક્ટની સ્થાનિક `.env` વર્તણૂક અને OmniRoute વિકસાવતી વખતે એન્વાયરમેન્ટ ફાઇલો તથા સિક્રેટ્સને કેવી રીતે સંભાળવા તે સમજાવે છે.

## ચેકઆઉટ સેટઅપ

આ આદેશોને તેના પોતાના નિર્ભરતા વૃક્ષ સાથે ચેકઆઉટમાં ચલાવો.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

સેટઅપ સ્ક્રિપ્ટ `root-dev` પ્રોફાઇલ તૈયાર કરે છે, ઇન્સ્ટોલ કરેલ અવલંબનને ચકાસે છે, `.env.example` થી `.env` સમન્વયિત કરે છે, અને Husky ઇન્સ્ટોલ કરે છે. નમૂનામાં ફેરફારો ખેંચ્યા પછી ફરીથી `npm run env:sync` ચલાવો. હાલના મૂલ્યો સચવાય છે.

CI `npm ci --ignore-scripts` સાથે ઇન્સ્ટોલ કરે છે અને Bun અથવા OpenCode જરૂર હોય તેવી નોકરીઓ માટે [સમીક્ષા કરેલ નીતિનો](../config/quality/npm-install-scripts.json) ઉપયોગ કરે છે. તે નેટિવ રનટાઇમ ચેક્સ ચલાવે છે અને તાજા ઇન્સ્ટોલ અને રિસ્ટોર ડિપેન્ડન્સી કેશ બંને માટે `.env` સિંક કરે છે. પ્રોફાઇલ કયો હૂક પસંદ કરે છે તે જોવા માટે, `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run` ચલાવો.

મુખ્ય મુદ્દાઓ:

- રિપોઝીટરીનો `.gitignore` પહેલેથી જ `.env*` ફાઇલોને અવગણે છે ( `.gitignore` એન્ટ્રી જુઓ). તે નિયમને દૂર કરશો નહીં અથવા બદલશો નહીં સિવાય કે તમે ઇરાદાપૂર્વક કોઈ ચોક્કસ ઉદાહરણ ફાઇલ કરવા અને તેના માટે દસ્તાવેજીકૃત પ્રક્રિયા ધરાવો છો.
- જો વાસ્તવિક રહસ્ય આકસ્મિક રીતે રેપો માટે પ્રતિબદ્ધ છે, તો તરત જ ઓળખપત્રને rotate/revoke અને તેને રિપોઝીટરી ઇતિહાસમાંથી દૂર કરો (ઉદાહરણ તરીકે, `git filter-repo` અથવા સમકક્ષ ઉપાય વર્કફ્લોનો ઉપયોગ કરીને). જો તમને મદદની જરૂર હોય તો security/contact માલિકનો સંપર્ક કરો.
- CI અને ઉત્પાદન માટે, ફાઇલોમાં રહસ્યો મોકલવાને બદલે CI સિક્રેટ અથવા સિક્રેટ મેનેજર (GitHub એક્શન સિક્રેટ્સ, Azure કી વૉલ્ટ, HashiCorp વૉલ્ટ, વગેરે) નો ઉપયોગ કરો.

## ભલામણ કરેલ સ્થાનિક વર્કફ્લો

- `.env` ને માત્ર તમારા સ્થાનિક વર્કસ્પેસમાં રાખો. જરૂરી વેરિએબલ્સ અને સ્વીકાર્ય ઉદાહરણ મૂલ્યોનું દસ્તાવેજીકરણ કરવા માટે `.env.example` (જે પહેલેથી ટ્રૅક થયેલી છે) નો ઉપયોગ કરો.
- સિક્રેટ જેવા મૂલ્યોની જરૂર હોય તેવા પરીક્ષણો સ્થાનિક રીતે ચલાવતી વખતે, વાસ્તવિક ક્રેડેન્શિયલ્સને બદલે કૃત્રિમ પ્લેસહોલ્ડર્સ અથવા રનટાઇમ દરમિયાન જનરેટ થતી અલ્પજીવી કીઝને પ્રાધાન્ય આપો.
- પ્લેસહોલ્ડર્સનો ઉપયોગ કરતા પરીક્ષણોમાં ટૂંકી ટિપ્પણી ઉમેરો, જેથી સમીક્ષકો સમજી શકે કે ફિક્સ્ચર કૃત્રિમ છે.

## સ્કેનર નોંધો

- કેટલીક કમ્પાઇલ કરેલી અથવા બાઇનરી એસેટ્સ (દા.ત., એમ્બેડ કરેલા base64 WASM બ્લોબ્સ) માં ક્રેડેન્શિયલ્સ જેવા દેખાતા ASCII સબસ્ટ્રિંગ્સ હોઈ શકે છે અને તે ટેક્સ્ટ-આધારિત સિક્રેટ સ્કેનર્સને ટ્રિગર કરી શકે છે. જો આ એસેટ્સ કાયદેસર હોય, તો તેમને સ્કેનરની allowlist માં ચિહ્નિત કરો અથવા સ્કેનર કૉન્ફિગમાં તે ડિરેક્ટરીઓને બાકાત રાખો.

## જો તમને લીક મળે

1. કીને તાત્કાલિક રોટેટ/રિવોક કરો.
2. ઇતિહાસમાંથી સિક્રેટ દૂર કરો અને જો જરૂરી હોય તો સાફ કરેલી બ્રાન્ચને force-push કરો.
3. મેઇન્ટેનર્સને જાણ કરો અને તમારી સંસ્થાની ઇન્સિડન્ટ રિસ્પોન્સ ચેકલિસ્ટનું પાલન કરો.
