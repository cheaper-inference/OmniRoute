# CLI Machine-ID Token (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## மேலோட்டம்

OmniRoute CLI கட்டளைகள், `x-omniroute-cli-token` கோரிக்கைத் தலைப்பின் மூலம் அனுப்பப்படும்
`HMAC-SHA256(machine-id, salt)` டோக்கனைப் பயன்படுத்தி உள்ளூர் மேலாண்மை API-யிடம்
அங்கீகரிக்கின்றன.

இதனால், ஒவ்வொரு செயல்படுத்தலின்போதும் பயனர் JWT அல்லது கடவுச்சொல்லை வழங்க வேண்டிய
அவசியமின்றி CLI துணைக் கட்டளைகள் (`omniroute status`, `omniroute providers` போன்றவை)
மேலாண்மை endpoint-களை அழைக்க முடியும்.

## இது எப்படி வேலை செய்கிறது

1. `getMachineTokenSync()` வன்பொருள் இயந்திரம் ID `node-machine-id` வழியாகப் படிக்கிறது (தோல்வியின் போது வெற்று சரத்திற்குத் திரும்புகிறது, CLI அங்கீகாரத்தை முடக்குகிறது).
2. இது `HMAC-SHA256(machine_id, salt)` கணக்கிடுகிறது மற்றும் இந்த இயந்திரத்துடன் இணைக்கப்பட்ட 64-சார் ஹெக்ஸ் டைஜஸ்ட் — நிர்ணயிக்கும், மீளமுடியாத டோக்கனை வழங்குகிறது.
3. இந்த இயந்திரத்தின் சேவையகத்திற்கு மட்டுமே CLI டோக்கனை `x-omniroute-cli-token` ஆக அனுப்புகிறது: அந்த சேவையகத்தின் போர்ட்டில் ஒரு loopback URL (`localhost`, `127.0.0.0/8`, அல்லது loopback IPv6). அவை `PORT` இல் உள்ள போர்ட்கள் (20128 அமைக்கப்படாத போது), `DASHBOARD_PORT` மற்றும் `API_PORT`, மற்றும் இயங்கும் சர்வர் `<DATA_DIR>/server/.ports/` இல் எழுதியவை. மற்றொரு நிரல் வேறு எந்த போர்ட்டிலும் பதிலளிக்க முடியும், எனவே அங்கு ஒரு API விசை அல்லது சூழலைப் பயன்படுத்தவும். நீங்கள் `OMNIROUTE_CLI_TOKEN` இல் அமைத்த டோக்கன் எந்த லூப்பேக் URL க்கும் செல்லும். டோக்கனைக் கொண்டுள்ள கோரிக்கைகள் `redirect: error` பயன்படுத்துகின்றன, எனவே உள்ளூர் திசைதிருப்பலால் அதை வேறொரு தோற்றத்திற்கு அனுப்ப முடியாது. தொலைநிலை சூழல்கள் அதற்குப் பதிலாக ஸ்கோப்டு அணுகல் டோக்கன்களைப் பயன்படுத்துகின்றன. வழித்தோன்றல் கிடைக்கவில்லை என்றால், CLI தலைப்பைத் தவிர்த்துவிட்டு, வெற்று டோக்கனை செல்லுபடியாகக் கருதுவதற்குப் பதிலாக `omniroute doctor` தோல்வியைப் புகாரளிக்கும்.
4. சேவையகம் (`src/server/authz/policies/management.ts`) எதிர்பார்க்கப்படும் டோக்கனை அதே உப்புடன் மீண்டும் கணக்கிடுகிறது மற்றும் நேர அடிப்படையிலான பிரித்தலைத் தடுக்க `timingSafeEqual` வழியாக ஒப்பிடுகிறது.

## பாதுகாப்பு பண்புகள்

| சொத்து                           | விவரம்                                                                                                                                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **லூப்பேக்-மட்டும்**                | சேவையகத்தின் நம்பகமான பியர்-லோகாலிட்டி ஸ்டாம்ப் (உண்மையான TCP பியர் முகவரியிலிருந்து பெறப்பட்டது) லூப்பேக் கூறும்போது மட்டுமே ஏற்றுக்கொள்ளப்படும். கிளையன்ட்-கட்டுப்படுத்தப்பட்ட `Host` தலைப்பு, இருப்பிடத்திற்கு ஒருபோதும் நம்பப்படாது. |
| **நிலையான நேர ஒப்பீடு**           | `crypto.timingSafeEqual` நேர தாக்குதல்களைத் தடுக்கிறது.                                                                                                                                                  |
| **மீள முடியாதது**                | HMAC வெளியீடு இயந்திர ஐடியை மீட்டெடுக்க முடியாது.                                                                                                                                                         |
| **`always` -protected வழிகளில்** | மற்ற நிர்வாக வழிகளைப் போலவே ஏற்றுக்கொள்ளப்பட்டது: டோக்கன் `isAlwaysProtectedPath()` க்கு முன் சரிபார்க்கப்பட்டது, இது உள்நுழைவு முடக்கப்பட்டிருக்கும் போது மட்டுமே இந்த வழிகளை பூட்டி வைக்கும்.                                 |
| **ஏற்றுமதி செய்ய முடியாதது**      | டோக்கன் வட்டில் எழுதப்படவில்லை அல்லது உள்நுழையவில்லை.                                                                                                                                                         |

## இயல்புநிலை salt (ஒவ்வொரு நிறுவலுக்கும் சீரற்றது)

`OMNIROUTE_CLI_SALT` அமைக்கப்படாதபோது, salt என்பது ஒருமுறை உருவாக்கப்பட்டு `<DATA_DIR>/cli-token-salt.json` (`0600` பயன்முறை) என்ற இடத்தில் நிலையாகச் சேமிக்கப்படும் சீரற்ற 64-எழுத்து hex சரமாகும் — களஞ்சியத்தில் சேர்க்கப்பட்டுள்ள நிலையான மதிப்பான `omniroute-cli-auth-v1` அல்ல. `src/lib/machineToken.ts`-இல் உள்ள `getActiveSalt()` மற்றும் `bin/cli/utils/cliToken.mjs`-இல் உள்ள அதன் இணைப் பதிப்பு ஆகிய இரண்டும் ஒரே கோப்பைப் படிப்பதால், இந்த நிறுவலில் சேவையகமும் ஒவ்வொரு CLI செயல்படுத்தலும் ஒரே மதிப்பைப் பயன்படுத்துகின்றன; நிலையாகச் சேமிக்கப்பட்ட salt அல்லது சூழல் salt எதையும் இன்னும் நிறுவ முடியாதபோது மட்டுமே (எடுத்துக்காட்டாக, சேவையகம் ஒருபோதும் இயங்குவதற்கு முன்புள்ள புதிய CLI-மட்டும் நிறுவல்), களஞ்சியத்தில் சேர்க்கப்பட்டுள்ள நிலையான மதிப்பு கடைசி வழி fallback ஆகப் பயன்படுத்தப்படுகிறது. இது பழைய நிலையான இயல்புநிலை மதிப்பின் பலவீனத்தைச் சரிசெய்கிறது: `/etc/machine-id` பொதுவாக அனைவராலும் படிக்கக்கூடியதாக இருப்பதால், `OMNIROUTE_CLI_SALT`-ஐ ஒருபோதும் அமைக்காத ஒவ்வொரு நிறுவலுக்கும் எந்த உள்ளூர் பயனரும் அதே token-ஐ உருவாக்கிவிட முடியும்.

salt-ஐப் படிக்கவோ உருவாக்கவோ முடியாவிட்டால், அந்த இணக்கத்தன்மை fallback-ஐப் பயன்படுத்துவதற்கு முன் சேவையகமும் CLI-யும் ஒவ்வொரு process-க்கும் ஒரு எச்சரிக்கையை வெளியிடும். அந்த எச்சரிக்கையில் salt, token, கோப்பு முறைமைப் பாதை அல்லது மூலப் பிழை எதுவும் இடம்பெறாது. `DATA_DIR`-க்கான அணுகலை மீட்டமைக்கவும் அல்லது `OMNIROUTE_CLI_SALT`-ஐ அமைக்கவும்; பின்னர் பாதிக்கப்பட்ட process-ஐ மறுதொடக்கம் செய்யவும். இந்த எச்சரிக்கை தோல்வியை வெளிப்படையாகத் தெரியப்படுத்துகிறது; இது பொதுவான fallback salt-ஐத் தனிப்பட்டதாக மாற்றவோ CLI அங்கீகாரத்தை முடக்கவோ செய்யாது. ஏற்கனவே செல்லுபடியாகும் நிலையாகச் சேமிக்கப்பட்ட salt-களும் வெளிப்படையான சூழல் override-களும் அவற்றின் முந்தைய token மதிப்புகளைத் தக்கவைத்துக்கொள்ளும்.

## Salt சுழற்சி

குறியீட்டு மாற்றங்கள் இல்லாமல் பெறப்பட்ட token-ஐச் சுழற்ற `OMNIROUTE_CLI_SALT`-ஐ அமைக்கவும் — இது
எப்போதும் நிறுவலுக்கான நிலைத்த salt-ஐ விட முன்னுரிமை பெறும். சுழற்சிக்குப் பிறகு, இந்தக் கணினியில் உள்ள அனைத்து CLI
process-களும் புதிய token-ஐத் தானாகப் பயன்படுத்தும். முந்தைய பெறப்பட்ட மதிப்பை வெளிப்படுத்தியிருக்கக்கூடிய
process-list கசிவுக்குப் பிறகு இது பயனுள்ளதாக இருக்கும்.

```bash
# நிலையான சுழற்சி (shell profile-இல் சேர்க்கவும்)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# புதிய token பயன்பாட்டில் உள்ளதா என்பதைச் சரிபார்க்கவும்
omniroute status
```

## மரபுவழி வடிவம் (SHA-256, 32 எழுத்துகள்) — இன்னும் ஏற்கப்படுகிறது

மேலே உள்ள HMAC வடிவத்திற்கு முன்பு, CLI தனது token-ஐ
`SHA-256(machineId + salt).hex[0..32]` (`bin/cli/utils/cliToken.mjs`-இல் 32 எழுத்துகள் கொண்ட முன்னொட்டு;
`src/lib/machineToken.ts`-இல் `getLegacyCliTokenSync`) எனப் பெற்றது.

பின்தங்கிய இணக்கத்தன்மைக்காக server **இரண்டு** வடிவங்களையும் ஏற்கிறது: சரிபார்ப்பான்
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]`-ஐ உருவாக்கி, உள்வரும்
header-ஐ ஒவ்வொன்றுடனும் `timingSafeEqual` பயன்படுத்தி ஒப்பிடுகிறது
(`src/server/authz/policies/management.ts` மற்றும் `src/lib/middleware/cliTokenAuth.ts`).
எனவே, ஒரு token 64 எழுத்துகள் கொண்ட HMAC digest அல்லது 32 எழுத்துகள் கொண்ட
மரபுவழி SHA-256 முன்னொட்டு ஆகியவற்றில் **ஏதேனும் ஒன்றுடன்** பொருந்தினால் அது செல்லுபடியாகும்.

**விலகல்:** CLI token செயல்முறையை முழுவதுமாக முடக்க `OMNIROUTE_DISABLE_CLI_TOKEN=true`-ஐ
(env அல்லது `.env`-இல்) அமைக்கவும்; அதன் பிறகு அனைத்து அணுகல்களுக்கும் வெளிப்படையான API key தேவைப்படும். பல பயனர்கள் உள்ள
host-களில் இது பரிந்துரைக்கப்படுகிறது, ஏனெனில் `machine-id` என்பது ஒவ்வொரு சாதனத்திற்குமானது (ஒவ்வொரு பயனருக்குமானது அல்ல), மேலும் அதே
host-இல் உள்ள மற்றொரு பயனர் அதே token-ஐக் கணக்கிட முடியும்.

## கோப்புகள்

| கோப்பு                                     | நோக்கம்                                   |
| ----------------------------------------- | --------------------------------------- |
| `src/lib/machineToken.ts`                 | டோக்கன் வழித்தோன்றல் (`getMachineTokenSync`) |
| `bin/cli/utils/cliToken.mjs`              | அதே வழித்தோன்றலின் CLI பக்க கண்ணாடி          |
| `<DATA_DIR>/cli-token-salt.json`          | ஒவ்வொரு நிறுவலுக்கும் தொடர்ந்து சீரற்ற உப்பு    |
| `<DATA_DIR>/server/.ports/`               | இயங்கும் சேவையகங்களின் பிட் மற்றும் போர்ட்கள்     |
| `src/lib/runtime/serverPortsFile.ts`      | கோப்புகளை `server/.ports/` இல் எழுதுகிறது |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` மாறிலி               |
| `src/server/authz/policies/management.ts` | சர்வர் பக்க சரிபார்ப்பு                      |
| `src/server/authz/routeGuard.ts`          | லூப்பேக் ஹோஸ்ட் சோதனை (`isLoopbackHost`)    |

## மேலும் காண்க

- `docs/security/ROUTE_GUARD_TIERS.md` — route பாதுகாப்பு நிலைகள்
- `docs/architecture/AUTHZ_GUIDE.md` — முழுமையான authorization pipeline
