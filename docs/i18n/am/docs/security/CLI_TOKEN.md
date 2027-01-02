# CLI Machine-ID Token (አማርኛ)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## አጠቃላይ እይታ

የOmniRoute CLI ትዕዛዞች በ`x-omniroute-cli-token` የጥያቄ ራስጌ በኩል የሚላክን
`HMAC-SHA256(machine-id, salt)` ቶከን በመጠቀም ከአካባቢያዊው የአስተዳደር API ጋር
ማንነታቸውን ያረጋግጣሉ።

ይህ CLI ንዑስ ትዕዛዞች (`omniroute status`፣ `omniroute providers`፣ ወዘተ)
ተጠቃሚው በእያንዳንዱ ጥሪ JWT ወይም የይለፍ ቃል እንዲያቀርብ ሳያስፈልግ
የአስተዳደር መገናኛዎችን እንዲጠሩ ያስችላል።

## እንዴት እንደሚሰራ

1. `getMachineTokenSync()` የሃርድዌር ማሽኑን ID በ `node-machine-id` በኩል ያነባል (በውድቀት ላይ ወደ ባዶ ሕብረቁምፊ ይመለሳል፣ CLI authን ያሰናክላል)።
2. `HMAC-SHA256(machine_id, salt)` ያሰላል እና ሙሉውን ባለ 64-ቻር ሄክስ ዳይጀስት — ከዚህ ማሽን ጋር የተያያዘ ቆራጥ የሆነ የማይቀለበስ ቶከን ይመልሳል።
3. CLI ማስመሰያውን እንደ `x-omniroute-cli-token` የሚልከው ለዚህ ማሽን አገልጋይ ብቻ ነው፡ loopback URL (`localhost`፣ `127.0.0.0/8`፣ ወይም loopback IPv6) በዚያ አገልጋይ ወደብ ላይ። እነዚያ በ `PORT` (20128 ሳይዘጋጅ ሲቀር)፣ `DASHBOARD_PORT` እና `API_PORT` ውስጥ ያሉት ወደቦች፣ እና አሂድ አገልጋዩ በ `<DATA_DIR>/server/.ports/` ውስጥ የጻፋቸው ናቸው። ሌላ ፕሮግራም በማንኛውም ሌላ ወደብ ላይ መልስ መስጠት ይችላል, ስለዚህ አንድ API ቁልፍ ወይም አውድ በዚያ ይጠቀሙ. በ `OMNIROUTE_CLI_TOKEN` ውስጥ ያስቀመጡት ማስመሰያ ወደ ማንኛውም loopback URL ይሄዳል። ማስመሰያውን የያዙ ጥያቄዎች `redirect: error` ይጠቀማሉ፣ ስለዚህ የአካባቢ ማዘዋወር ወደ ሌላ ምንጭ ማስተላለፍ አይችልም። የርቀት አውዶች በምትኩ ሰፊ የመዳረሻ ቶከኖችን ይጠቀማሉ። መነሾው የማይገኝ ከሆነ፣ CLI ራስጌውን ይተዋል እና `omniroute doctor` ባዶ ማስመሰያ ልክ እንደሆነ ከማየት ይልቅ አለመሳካቱን ሪፖርት ያደርጋል።
4. አገልጋዩ (`src/server/authz/policies/management.ts`) የሚጠበቀውን ማስመሰያ በተመሳሳይ ጨው ያሰላል እና በጊዜ ላይ የተመሰረተ ማውጣትን ለመከላከል በ `timingSafeEqual` በኩል ያወዳድራል።

## የደህንነት ባህሪያት

| ንብረት                               | ዝርዝር                                                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **ወደ ኋላ መመለስ-ብቻ**                  | ተቀባይነት ያለው የአገልጋዩ የታመነ የአቻ-አካባቢ ማህተም (ከእውነተኛው TCP አቻ አድራሻ የተወሰደ) loopback ሲል ብቻ ነው። በደንበኛ የሚቆጣጠረው `Host` ራስጌ ለአካባቢነት በፍጹም አይታመንም።     |
| **የቋሚ ጊዜ ማወዳደር**                   | `crypto.timingSafeEqual` የጊዜ ጥቃቶችን ይከላከላል.                                                                                            |
| **የማይቀለበስ**                        | HMAC ውፅዓት የማሽን-መታወቂያውን መልሶ ማግኘት አይችልም።                                                                                                |
| **በ `always` -protected መንገዶች ላይ** | ተቀባይነት ያለው፣ ልክ እንደሌሎች የአስተዳደር መንገዶች: ማስመሰያው ከ `isAlwaysProtectedPath()` በፊት ምልክት ይደረግበታል፣ ይህም መግቢያ ሲሰናከል ብቻ እነዚህን መንገዶች እንዲቆለፉ ያደርጋል። |
| **ወደ ውጭ የማይላክ**                    | ቶከን በዲስክ ላይ አይጻፍም ወይም አልገባም.                                                                                                          |

## ነባሪ salt (በእያንዳንዱ ጭነት በዘፈቀደ)

`OMNIROUTE_CLI_SALT` ካልተዋቀረ፣ salt-ው አንድ ጊዜ የሚፈጠር ባለ 64-ቁምፊ የዘፈቀደ hex ሕብረቁምፊ ሲሆን፣ በ`<DATA_DIR>/cli-token-salt.json` (ሁነታ `0600`) ውስጥ በቋሚነት ይቀመጣል — ወደ ማከማቻው የገባው ቃል-በቃል እሴት `omniroute-cli-auth-v1` አይደለም። በ`src/lib/machineToken.ts` ውስጥ ያለው `getActiveSalt()` እና በ`bin/cli/utils/cliToken.mjs` ውስጥ ያለው ተመሳሳዩ ሁለቱም ተመሳሳዩን ፋይል ያነባሉ፤ በዚህም አገልጋዩ እና በዚህ ጭነት ላይ የሚከናወኑ ሁሉም የCLI ጥሪዎች ተመሳሳይ እሴት ላይ ይስማማሉ። ወደ ማከማቻው የገባው ቃል-በቃል እሴት የሚጠቀመው፣ እስካሁን የተቀመጠ ወይም የአካባቢ salt ማቋቋም በማይቻልበት ጊዜ ብቻ እንደ የመጨረሻ አማራጭ ነው (ለምሳሌ፣ አገልጋዩ አንድም ጊዜ ከመሥራቱ በፊት አዲስ የCLI-ብቻ ጭነት)። ይህ የቀድሞውን ቋሚ ቃል-በቃል ነባሪ ድክመት ያስወግዳል፦ `/etc/machine-id` በተለምዶ በሁሉም ሰው ሊነበብ የሚችል ስለሆነ፣ ያለበለዚያ ማንኛውም የአካባቢ ተጠቃሚ `OMNIROUTE_CLI_SALT` ላላዋቀረ ለእያንዳንዱ ጭነት ተመሳሳዩን token ሊያመነጭ ይችል ነበር።

salt-ውን ማንበብ ወይም መፍጠር ካልተቻለ፣ አገልጋዩም ሆነ CLI ያንን የተኳኋኝነት የመጨረሻ አማራጭ ከመጠቀማቸው በፊት በእያንዳንዱ process አንድ ማስጠንቀቂያ ያወጣሉ። ማስጠንቀቂያው salt፣ token፣ የፋይል ስርዓት ዱካ ወይም ያልተስተካከለ ስህተት አይይዝም። የ`DATA_DIR` መዳረሻን መልሰው ያቋቁሙ ወይም `OMNIROUTE_CLI_SALT` ያዋቅሩ፣ ከዚያም ችግሩ የነካውን process እንደገና ያስጀምሩ። ማስጠንቀቂያው ውድቀቱን የሚታይ ያደርገዋል፤ ይፋዊውን የመጨረሻ አማራጭ salt የግል አያደርገውም ወይም የCLI ማረጋገጫን አያሰናክልም። ነባር ትክክለኛ የተቀመጡ salt እሴቶች እና ግልጽ የአካባቢ መሻሪያዎች የቀድሞ token እሴቶቻቸውን እንደያዙ ይቆያሉ።

## ሳልት ማዞር

የተዋቀረውን ቶከን ያለ ኮድ ለውጥ ለማዞር `OMNIROUTE_CLI_SALT`ን ያዘጋጁ — ይህ
ሁልጊዜ በእያንዳንዱ ጭነት ከተከማቸው ሳልት የበለጠ ቅድሚያ ያገኛል። ከማዞሩ በኋላ በዚህ ማሽን
ላይ ያሉ ሁሉም የCLI ሂደቶች አዲሱን ቶከን በራስ-ሰር ይጠቀማሉ። ቀዳሚውን የተዋቀረ እሴት
አጋልጦ ሊሆን ከሚችል የሂደት ዝርዝር መረጃ ፍሰት በኋላ ጠቃሚ ነው።

```bash
# ቋሚ ማዞር (ወደ shell መገለጫ ያክሉ)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# አዲሱ ቶከን ጥቅም ላይ መዋሉን ያረጋግጡ
omniroute status
```

## የቀድሞ ቅርጸት (SHA-256፣ 32-ቁምፊ) — አሁንም ተቀባይነት አለው

ከላይ ካለው የHMAC ቅርጸት በፊት፣ CLI ቶከኑን
በ`bin/cli/utils/cliToken.mjs` ውስጥ እንደ `SHA-256(machineId + salt).hex[0..32]`
(ባለ 32-ቁምፊ ቅድመ ቅጥያ) ያዋቅር ነበር (`getLegacyCliTokenSync` በ
`src/lib/machineToken.ts` ውስጥ)።

ከቀድሞ ስሪቶች ጋር ለመጣጣም ሰርቨሩ **ሁለቱንም** ቅርጸቶች ይቀበላል፦ አረጋጋጩ
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]`ን ይገነባል እና የገባውን
ርዕስ ከእያንዳንዳቸው ጋር `timingSafeEqual`ን በመጠቀም ያነጻጽራል
(`src/server/authz/policies/management.ts` እና `src/lib/middleware/cliTokenAuth.ts`)።
ስለዚህ አንድ ቶከን ከ64-ቁምፊው የHMAC ዲጀስት **ወይም** ከ32-ቁምፊው
የቀድሞ SHA-256 ቅድመ ቅጥያ ከአንዳቸው ጋር ከተዛመደ ትክክለኛ ነው።

**ላለመጠቀም፦** የCLI ቶከን ስልቱን ሙሉ በሙሉ ለማሰናከል
`OMNIROUTE_DISABLE_CLI_TOKEN=true`ን (በenv ወይም `.env`) ያዘጋጁ፤ ከዚያ በኋላ ሁሉም
መዳረሻ ግልጽ የAPI ቁልፍ ይፈልጋል። በብዙ ተጠቃሚ አስተናጋጆች ላይ `machine-id`
ለእያንዳንዱ መሣሪያ (ለእያንዳንዱ ተጠቃሚ ሳይሆን) የተለየ ስለሆነ እና በዚያው
አስተናጋጅ ላይ ያለ ሌላ ተጠቃሚ ተመሳሳዩን ቶከን ሊያሰላ ስለሚችል ይህ ይመከራል።

## ፋይሎች

| ፋይል                                       | ዓላማ                                   |
| ----------------------------------------- | ------------------------------------- |
| `src/lib/machineToken.ts`                 | ማስመሰያ (`getMachineTokenSync`)         |
| `bin/cli/utils/cliToken.mjs`              | CLI-የጎን መስታወት ተመሳሳይ አመጣጥ              |
| `<DATA_DIR>/cli-token-salt.json`          | ቋሚ የዘፈቀደ በእያንዳንዱ-ጭነት ጨው               |
| `<DATA_DIR>/server/.ports/`               | የሩጫ አገልጋዮች ፒድ እና ወደቦች                 |
| `src/lib/runtime/serverPortsFile.ts`      | ፋይሎቹን በ `server/.ports/` ይጽፋል         |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` ቋሚ                 |
| `src/server/authz/policies/management.ts` | የአገልጋይ-ጎን ማረጋገጫ                       |
| `src/server/authz/routeGuard.ts`          | Loopback አስተናጋጅ ቼክ (`isLoopbackHost`) |

## እንዲሁም ይመልከቱ

- `docs/security/ROUTE_GUARD_TIERS.md` — የመስመር ጥበቃ ደረጃዎች
- `docs/architecture/AUTHZ_GUIDE.md` — ሙሉ የፈቃድ አሰጣጥ ሂደት
