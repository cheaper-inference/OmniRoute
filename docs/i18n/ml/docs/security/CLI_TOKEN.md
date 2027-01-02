# CLI Machine-ID Token (മലയാളം)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## അവലോകനം

OmniRoute CLI കമാൻഡുകൾ പ്രാദേശിക മാനേജ്മെന്റ് API-യുമായി പ്രാമാണീകരിക്കുന്നത്
`x-omniroute-cli-token` അഭ്യർത്ഥനാ ഹെഡർ വഴി അയയ്ക്കുന്ന
`HMAC-SHA256(machine-id, salt)` ടോക്കൺ ഉപയോഗിച്ചാണ്.

ഓരോ തവണ പ്രവർത്തിപ്പിക്കുമ്പോഴും ഉപയോക്താവ് JWT അല്ലെങ്കിൽ പാസ്വേഡ് നൽകേണ്ടതില്ലാതെ
മാനേജ്മെന്റ് എൻഡ്പോയിന്റുകൾ വിളിക്കാൻ CLI ഉപകമാൻഡുകളെ (`omniroute status`,
`omniroute providers` തുടങ്ങിയവ) ഇത് അനുവദിക്കുന്നു.

## ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു

1. `getMachineTokenSync()` ഹാർഡ്വെയർ മെഷീൻ ID വായിക്കുന്നത് `node-machine-id` വഴിയാണ് (പരാജയത്തിൽ ശൂന്യമായ ഒരു സ്ട്രിംഗിലേക്ക് മടങ്ങുന്നു, CLI auth പ്രവർത്തനരഹിതമാക്കുന്നു).
2. ഇത് `HMAC-SHA256(machine_id, salt)` കണക്കാക്കുകയും ഈ മെഷീനുമായി ബന്ധിപ്പിച്ചിട്ടുള്ള പൂർണ്ണമായ 64-char hex digest — ഒരു ഡിറ്റർമിനിസ്റ്റിക്, നോൺ-റിവേഴ്സിബിൾ ടോക്കൺ തിരികെ നൽകുകയും ചെയ്യുന്നു.
3. ഈ മെഷീൻ്റെ സെർവറിലേക്ക് മാത്രമാണ് CLI ടോക്കൺ `x-omniroute-cli-token` ആയി അയയ്ക്കുന്നത്: ആ സെർവറിൻ്റെ ഒരു പോർട്ടിൽ ഒരു ലൂപ്പ്ബാക്ക് URL (`localhost`, `127.0.0.0/8`, അല്ലെങ്കിൽ loopback IPv6). അവയാണ് `PORT` ലെ പോർട്ടുകൾ (20128 ഇത് സജ്ജീകരിക്കാത്തപ്പോൾ), `DASHBOARD_PORT`, `API_PORT` എന്നിവയും പ്രവർത്തിക്കുന്ന സെർവർ `<DATA_DIR>/server/.ports/` ൽ എഴുതിയവയുമാണ്. മറ്റൊരു പ്രോഗ്രാമിന് മറ്റേതെങ്കിലും പോർട്ടിൽ ഉത്തരം നൽകാൻ കഴിയും, അതിനാൽ അവിടെ ഒരു API കീ അല്ലെങ്കിൽ ഒരു സന്ദർഭം ഉപയോഗിക്കുക. നിങ്ങൾ `OMNIROUTE_CLI_TOKEN` ൽ സജ്ജമാക്കിയ ഒരു ടോക്കൺ ഏതെങ്കിലും ലൂപ്പ്ബാക്ക് URL ലേക്ക് പോകുന്നു. ടോക്കൺ ഉപയോഗിക്കുന്ന അഭ്യർത്ഥനകൾ `redirect: error`, അതിനാൽ ഒരു പ്രാദേശിക റീഡയറക്ട് മറ്റൊരു ഉറവിടത്തിലേക്ക് കൈമാറാൻ കഴിയില്ല. റിമോട്ട് സന്ദർഭങ്ങൾ പകരം സ്കോപ്പ്ഡ് ആക്സസ് ടോക്കണുകൾ ഉപയോഗിക്കുന്നു. ഡെറിവേഷൻ ലഭ്യമല്ലെങ്കിൽ, CLI തലക്കെട്ട് ഒഴിവാക്കുകയും `omniroute doctor` ഒരു ശൂന്യമായ ടോക്കൺ സാധുതയുള്ളതായി കണക്കാക്കുന്നതിന് പകരം പരാജയം റിപ്പോർട്ട് ചെയ്യുകയും ചെയ്യുന്നു.
4. സെർവർ (`src/server/authz/policies/management.ts`) പ്രതീക്ഷിക്കുന്ന ടോക്കൺ അതേ ഉപ്പ് ഉപയോഗിച്ച് വീണ്ടും കണക്കാക്കുകയും സമയത്തെ അടിസ്ഥാനമാക്കിയുള്ള വേർതിരിച്ചെടുക്കൽ തടയാൻ `timingSafeEqual` വഴി താരതമ്യം ചെയ്യുകയും ചെയ്യുന്നു.

## സുരക്ഷാ പ്രോപ്പർട്ടികൾ

| സ്വത്ത്                            | വിശദാംശങ്ങൾ                                                                                                                                                                        |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ലൂപ്പ്ബാക്ക്-മാത്രം**               | സെർവറിൻ്റെ വിശ്വസ്ത പിയർ-ലോക്കാലിറ്റി സ്റ്റാമ്പ് (യഥാർത്ഥ TCP പിയർ വിലാസത്തിൽ നിന്ന് ഉരുത്തിരിഞ്ഞത്) ലൂപ്പ്ബാക്ക് പറയുമ്പോൾ മാത്രമേ സ്വീകരിക്കൂ. ക്ലയൻ്റ് നിയന്ത്രിത `Host` തലക്കെട്ട് പ്രദേശത്തിന് ഒരിക്കലും വിശ്വസനീയമല്ല. |
| **സ്ഥിരമായ സമയ താരതമ്യം**         | `crypto.timingSafeEqual` സമയ ആക്രമണങ്ങളെ തടയുന്നു.                                                                                                                                     |
| **തിരിച്ചെടുക്കാൻ പറ്റാത്തത്**        | HMAC ഔട്ട്പുട്ടിന് machine-id വീണ്ടെടുക്കാൻ കഴിയില്ല.                                                                                                                                      |
| **`always` -protected റൂട്ടുകളിൽ** | മറ്റ് മാനേജുമെൻ്റ് റൂട്ടുകളിലേത് പോലെ അംഗീകരിച്ചു: `isAlwaysProtectedPath()` ന് മുമ്പ് ടോക്കൺ പരിശോധിക്കുന്നു, ലോഗിൻ പ്രവർത്തനരഹിതമാക്കുമ്പോൾ മാത്രമേ ഈ റൂട്ടുകൾ ലോക്ക് ചെയ്യൂ.                                    |
| **കയറ്റുമതി ചെയ്യാനാവാത്തത്**        | ടോക്കൺ ഒരിക്കലും ഡിസ്കിൽ എഴുതുകയോ ലോഗിൻ ചെയ്യുകയോ ചെയ്തിട്ടില്ല.                                                                                                                             |

## ഡിഫോൾട്ട് സാൾട്ട് (ഓരോ ഇൻസ്റ്റാളിലും ക്രമരഹിതം)

`OMNIROUTE_CLI_SALT` സജ്ജീകരിച്ചിട്ടില്ലെങ്കിൽ, സാൾട്ട് ഒരിക്കൽ സൃഷ്ടിച്ച് `<DATA_DIR>/cli-token-salt.json`-ൽ (`0600` മോഡിൽ) സ്ഥിരമായി സംഭരിക്കുന്ന ക്രമരഹിതമായ 64-അക്ഷര ഹെക്സ് സ്ട്രിങ്ങാണ് — ശേഖരത്തിൽ ഉൾപ്പെടുത്തിയിട്ടുള്ള `omniroute-cli-auth-v1` എന്ന ലിറ്ററൽ അല്ല. `src/lib/machineToken.ts`-ലെ `getActiveSalt()`-ഉം `bin/cli/utils/cliToken.mjs`-ലെ അതിന്റെ സമാന പതിപ്പും ഒരേ ഫയൽ വായിക്കുന്നതിനാൽ, ഈ ഇൻസ്റ്റാളിലെ സെർവറും ഓരോ CLI ഇൻവൊക്കേഷനും ഒരേ മൂല്യം ഉപയോഗിക്കുന്നു; സ്ഥിരമായി സംഭരിച്ച സാൾട്ടോ എൻവയോൺമെന്റ് സാൾട്ടോ ഇതുവരെ ലഭ്യമാക്കാൻ കഴിയാത്തപ്പോൾ മാത്രം (ഉദാഹരണത്തിന്, സെർവർ ഒരിക്കലും പ്രവർത്തിപ്പിച്ചിട്ടില്ലാത്ത പുതിയ CLI-മാത്രം ഇൻസ്റ്റാളിൽ) ശേഖരത്തിൽ ഉൾപ്പെടുത്തിയിട്ടുള്ള ലിറ്ററൽ അവസാന ആശ്രയമായ ഫാൾബാക്കായി ഉപയോഗിക്കുന്നു. പഴയ സ്ഥിരമായ ലിറ്ററൽ ഡിഫോൾട്ടിന്റെ ഒരു ദൗർബല്യം ഇത് പരിഹരിക്കുന്നു: `/etc/machine-id` സാധാരണയായി എല്ലാ ഉപയോക്താക്കൾക്കും വായിക്കാവുന്നതാണ്, അതിനാൽ `OMNIROUTE_CLI_SALT` ഒരിക്കലും സജ്ജീകരിച്ചിട്ടില്ലാത്ത എല്ലാ ഇൻസ്റ്റാളുകൾക്കും ഒരേ ടോക്കൺ ഏതൊരു ലോക്കൽ ഉപയോക്താവിനും അല്ലെങ്കിൽ കണ്ടെത്താൻ കഴിയുമായിരുന്നു.

സാൾട്ട് വായിക്കാനോ സൃഷ്ടിക്കാനോ കഴിയുന്നില്ലെങ്കിൽ, ആ അനുയോജ്യതാ ഫാൾബാക്ക് ഉപയോഗിക്കുന്നതിന് മുമ്പ് സെർവറും CLI-യും ഓരോ പ്രോസസ്സിലും ഒരു മുന്നറിയിപ്പ് പുറപ്പെടുവിക്കും. മുന്നറിയിപ്പിൽ സാൾട്ട്, ടോക്കൺ, ഫയൽസിസ്റ്റം പാത്ത്, അല്ലെങ്കിൽ അസംസ്കൃത പിശക് എന്നിവയൊന്നും അടങ്ങിയിരിക്കില്ല. `DATA_DIR`-ലേക്കുള്ള ആക്സസ് പുനഃസ്ഥാപിക്കുക അല്ലെങ്കിൽ `OMNIROUTE_CLI_SALT` സജ്ജീകരിക്കുക, തുടർന്ന് ബാധിച്ച പ്രോസസ്സ് പുനരാരംഭിക്കുക. മുന്നറിയിപ്പ് പരാജയം ദൃശ്യമാക്കുന്നു; അത് പൊതു ഫാൾബാക്ക് സാൾട്ടിനെ സ്വകാര്യമായി മാറ്റുകയോ CLI ഓതന്റിക്കേഷൻ പ്രവർത്തനരഹിതമാക്കുകയോ ചെയ്യുന്നില്ല. നിലവിലുള്ള സാധുവായ സ്ഥിരമായി സംഭരിച്ച സാൾട്ടുകളും വ്യക്തമായ എൻവയോൺമെന്റ് ഓവർറൈഡുകളും അവയുടെ മുമ്പത്തെ ടോക്കൺ മൂല്യങ്ങൾ നിലനിർത്തുന്നു.

## സാൾട്ട് റൊട്ടേഷൻ

കോഡ് മാറ്റങ്ങളില്ലാതെ ഡെറൈവ് ചെയ്ത ടോക്കൺ റൊട്ടേറ്റ് ചെയ്യാൻ `OMNIROUTE_CLI_SALT` സജ്ജമാക്കുക — സ്ഥിരമായി സൂക്ഷിച്ചിരിക്കുന്ന ഓരോ ഇൻസ്റ്റാളേഷനിലെയും സാൾട്ടിനെക്കാൾ ഇതിന് എല്ലായ്പ്പോഴും മുൻഗണനയുണ്ട്. റൊട്ടേഷനുശേഷം, ഈ മെഷീനിലെ എല്ലാ CLI പ്രോസസ്സുകളും പുതിയ ടോക്കൺ സ്വയമേവ ഉപയോഗിക്കും. മുമ്പ് ഡെറൈവ് ചെയ്ത മൂല്യം വെളിപ്പെടുത്തിയിരിക്കാനിടയുള്ള ഒരു പ്രോസസ്-ലിസ്റ്റ് ചോർച്ചയ്ക്കുശേഷം ഇത് ഉപകാരപ്രദമാണ്.

```bash
# സ്ഥിരമായ റൊട്ടേഷൻ (ഷെൽ പ്രൊഫൈലിലേക്ക് ചേർക്കുക)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# പുതിയ ടോക്കൺ ഉപയോഗത്തിലുണ്ടെന്ന് പരിശോധിക്കുക
omniroute status
```

## ലെഗസി ഫോർമാറ്റ് (SHA-256, 32 പ്രതീകങ്ങൾ) — ഇപ്പോഴും സ്വീകരിക്കുന്നു

മുകളിലുള്ള HMAC ഫോർമാറ്റിന് മുമ്പ്, CLI അതിന്റെ ടോക്കൺ
`SHA-256(machineId + salt).hex[0..32]` (`bin/cli/utils/cliToken.mjs`-ൽ ഒരു 32-പ്രതീക പ്രിഫിക്സ്; `src/lib/machineToken.ts`-ൽ `getLegacyCliTokenSync`) ആയി ഡെറൈവ് ചെയ്തിരുന്നു.

പിന്നോട്ടുള്ള അനുയോജ്യതയ്ക്കായി സെർവർ **രണ്ട്** ഫോർമാറ്റുകളും സ്വീകരിക്കുന്നു: വെരിഫയർ
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` നിർമ്മിക്കുകയും ഇൻകമിങ് ഹെഡറിനെ ഓരോന്നുമായും `timingSafeEqual` ഉപയോഗിച്ച് താരതമ്യം ചെയ്യുകയും ചെയ്യുന്നു
(`src/server/authz/policies/management.ts`, `src/lib/middleware/cliTokenAuth.ts` എന്നിവയിൽ).
അതുകൊണ്ട്, ഒരു ടോക്കൺ 64-പ്രതീക HMAC ഡൈജസ്റ്റുമായോ 32-പ്രതീക ലെഗസി SHA-256 പ്രിഫിക്സുമായോ **ഏതെങ്കിലും ഒന്നുമായി** പൊരുത്തപ്പെടുന്നുവെങ്കിൽ അത് സാധുവാണ്.

**ഒഴിവാക്കൽ:** CLI ടോക്കൺ സംവിധാനം പൂർണ്ണമായും പ്രവർത്തനരഹിതമാക്കാൻ `OMNIROUTE_DISABLE_CLI_TOKEN=true` (env അല്ലെങ്കിൽ `.env`) സജ്ജമാക്കുക; തുടർന്ന് എല്ലാ ആക്സസിനും വ്യക്തമായി നൽകിയ API കീ ആവശ്യമാണ്. `machine-id` ഓരോ ഉപയോക്താവിനുമല്ല, ഓരോ ഉപകരണത്തിനുമുള്ളതായതിനാൽ, ഒരേ ഹോസ്റ്റിലെ മറ്റൊരു ഉപയോക്താവിന് അതേ ടോക്കൺ കണക്കാക്കാൻ കഴിയാം; അതിനാൽ മൾട്ടി-യൂസർ ഹോസ്റ്റുകളിൽ ഇത് ശുപാർശ ചെയ്യുന്നു.

## ഫയലുകൾ

| ഫയൽ                                       | ഉദ്ദേശം                                 |
| ----------------------------------------- | -------------------------------------- |
| `src/lib/machineToken.ts`                 | ടോക്കൺ ഡെറിവേഷൻ (`getMachineTokenSync`) |
| `bin/cli/utils/cliToken.mjs`              | അതേ ഡെറിവേേഷൻ്റെ CLI-സൈഡ് മിറർ           |
| `<DATA_DIR>/cli-token-salt.json`          | പെർസിസ്റ്റഡ് റാൻഡം പെർ-ഇൻസ്റ്റാൾ ഉപ്പ്        |
| `<DATA_DIR>/server/.ports/`               | പ്രവർത്തിക്കുന്ന സെർവറുകളുടെ പിഡും പോർട്ടുകളും    |
| `src/lib/runtime/serverPortsFile.ts`      | `server/.ports/` യിൽ ഫയലുകൾ എഴുതുന്നു       |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` സ്ഥിരാങ്കം            |
| `src/server/authz/policies/management.ts` | സെർവർ സൈഡ് പരിശോധന                      |
| `src/server/authz/routeGuard.ts`          | ലൂപ്പ്ബാക്ക് ഹോസ്റ്റ് ചെക്ക് (`isLoopbackHost`)  |

## ഇതും കാണുക

- `docs/security/ROUTE_GUARD_TIERS.md` — റൂട്ട് സംരക്ഷണ ടിയറുകൾ
- `docs/architecture/AUTHZ_GUIDE.md` — പൂർണ്ണ ഓതറൈസേഷൻ പൈപ്പ്ലൈൻ
