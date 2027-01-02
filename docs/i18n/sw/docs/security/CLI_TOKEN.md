# CLI Machine-ID Token (Kiswahili)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Muhtasari

Amri za OmniRoute CLI huthibitisha utambulisho dhidi ya API ya usimamizi ya ndani kwa kutumia
tokeni ya `HMAC-SHA256(machine-id, salt)` inayotumwa kupitia kichwa cha ombi cha
`x-omniroute-cli-token`.

Hii huruhusu amri ndogo za CLI (`omniroute status`, `omniroute providers`, n.k.)
kuita sehemu za mwisho za usimamizi bila kumhitaji mtumiaji kutoa JWT au
nenosiri kila zinapoendeshwa.

## Jinsi inavyofanya kazi

1. `getMachineTokenSync()` inasoma mashine ya maunzi ID kupitia `node-machine-id` (huanguka nyuma kwa kamba tupu juu ya kutofaulu, inalemaza CLI auth).
2. Hukusanya `HMAC-SHA256(machine_id, salt)` na kurudisha muhtasari kamili wa 64-char hex — tokeni inayobainika, isiyoweza kutenduliwa iliyounganishwa kwenye mashine hii.
3. CLI hutuma tokeni kama `x-omniroute-cli-token` pekee kwa seva ya mashine hii: kitanzi cha nyuma URL (`localhost`, `127.0.0.0/8`, au loopback IPv6) kwenye mlango wa seva hiyo. Hizo ni bandari katika `PORT` (20128 wakati haijawekwa), `DASHBOARD_PORT` na `API_PORT`, na zile ambazo seva inayoendesha iliandika `<DATA_DIR>/server/.ports/`. Programu nyingine inaweza kujibu kwenye bandari nyingine yoyote, kwa hivyo tumia kitufe cha API au muktadha hapo. Ishara ambayo umeweka katika `OMNIROUTE_CLI_TOKEN` huenda kwa loopback yoyote URL. Maombi yaliyobeba tokeni hutumia `redirect: error`, kwa hivyo uelekezaji upya wa ndani hauwezi kuisambaza kwa asili nyingine. Miktadha ya mbali hutumia tokeni za ufikiaji wa upeo badala yake. Ikiwa derition haipatikani, CLI huacha kichwa na `omniroute doctor` inaripoti kushindwa badala ya kutibu tokeni tupu kama halali.
4. Seva (`src/server/authz/policies/management.ts`) hukusanya tena tokeni inayotarajiwa na chumvi sawa na inalinganishwa kupitia `timingSafeEqual` ili kuzuia uchimbaji unaotegemea muda.

## Mali ya usalama

| Mali                                   | Maelezo                                                                                                                                                                                      |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Loopback-pekee**                     | Inakubaliwa tu wakati stempu ya seva-rika inayoaminika (inayotokana na anwani halisi ya rika TCP ) inasema loopback. Kichwa cha `Host` kinachodhibitiwa na mteja hakiaminiki kamwe kwa eneo. |
| **Linganisha mara kwa mara**           | `crypto.timingSafeEqual` huzuia mashambulizi ya wakati.                                                                                                                                      |
| **Isiyoweza kutenduliwa**              | HMAC pato haliwezi kurejesha kitambulisho cha mashine.                                                                                                                                       |
| **Kwenye njia za `always` -protected** | Imekubaliwa, kama ilivyo kwa njia zingine za usimamizi: tokeni huangaliwa kabla ya `isAlwaysProtectedPath()`, ambayo huweka njia hizi zikiwa zimefungwa wakati kuingia kumezimwa.            |
| **Isiyouzwa nje**                      | Ishara haijawahi kuandikwa kwa diski au kuingia.                                                                                                                                             |

## Salt chaguomsingi (ya nasibu kwa kila usakinishaji)

Wakati `OMNIROUTE_CLI_SALT` haijawekwa, salt huwa mfuatano wa heksadesimali wa nasibu wenye vibambo 64 unaozalishwa mara moja na kuhifadhiwa kwenye `<DATA_DIR>/cli-token-salt.json` (hali `0600`) — si thamani halisi `omniroute-cli-auth-v1` iliyohifadhiwa kwenye msimbo. `getActiveSalt()` katika `src/lib/machineToken.ts` pamoja na nakala yake katika `bin/cli/utils/cliToken.mjs` husoma faili hiyo hiyo, hivyo seva na kila utekelezaji wa CLI katika usakinishaji huu hutumia thamani hiyo hiyo; thamani halisi iliyohifadhiwa kwenye msimbo hutumiwa tu kama mbadala wa mwisho wakati salt iliyohifadhiwa au ya mazingira bado haiwezi kupatikana (kwa mfano, usakinishaji mpya wa CLI pekee kabla seva haijawahi kuendeshwa). Hii hurekebisha udhaifu wa chaguomsingi la zamani la thamani halisi isiyobadilika: `/etc/machine-id` kwa kawaida inaweza kusomwa na kila mtu, kwa hivyo mtumiaji yeyote wa ndani angeweza kupata tokeni hiyo hiyo kwa kila usakinishaji ambao haujawahi kuweka `OMNIROUTE_CLI_SALT`.

Ikiwa salt haiwezi kusomwa au kuundwa, seva na CLI zote hutoa onyo moja kwa kila mchakato kabla ya kutumia mbadala huo wa uoanifu. Onyo hilo halina salt, tokeni, njia ya mfumo wa faili wala hitilafu ghafi. Rejesha ufikiaji wa `DATA_DIR` au uweke `OMNIROUTE_CLI_SALT`, kisha uanzishe upya mchakato ulioathirika. Onyo hufanya hitilafu ionekane; halifanyi salt mbadala ya umma kuwa ya siri wala kulemaza uthibitishaji wa CLI. Salt halali zilizohifadhiwa tayari na thamani bayana za mazingira zinazobatilisha chaguomsingi huhifadhi thamani zao za awali za tokeni.

## Ubadilishaji wa salt

Weka `OMNIROUTE_CLI_SALT` ili kubadilisha tokeni inayozalishwa bila kubadilisha msimbo — kila
wakati hupewa kipaumbele dhidi ya salt iliyohifadhiwa ya kila usakinishaji. Baada ya kubadilisha,
michakato yote ya CLI kwenye mashine hii itatumia tokeni mpya kiotomatiki. Hii ni muhimu baada ya
kuvuja kwa orodha ya michakato ambako huenda kulifichua thamani ya awali iliyozalishwa.

```bash
# Ubadilishaji wa kudumu (ongeza kwenye wasifu wa shell)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Thibitisha kuwa tokeni mpya inatumika
omniroute status
```

## Umbizo la zamani (SHA-256, herufi 32) — bado linakubalika

Kabla ya umbizo la HMAC lililo hapo juu, CLI ilizalisha tokeni yake kama
`SHA-256(machineId + salt).hex[0..32]` (kiambishi awali cha herufi 32) katika
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` katika `src/lib/machineToken.ts`).

Kwa uoanifu wa nyuma, seva inakubali miundo **yote miwili**: kithibitishaji huunda
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` na kulinganisha
kichwa kinachoingia dhidi ya kila moja kwa kutumia `timingSafeEqual`
(`src/server/authz/policies/management.ts` na `src/lib/middleware/cliTokenAuth.ts`).
Kwa hivyo, tokeni ni halali ikiwa inalingana na **ama** muhtasari wa HMAC wa herufi 64 au
kiambishi awali cha zamani cha SHA-256 cha herufi 32.

**Kujiondoa:** weka `OMNIROUTE_DISABLE_CLI_TOKEN=true` (katika mazingira au `.env`) ili kulemaza
kabisa utaratibu wa tokeni ya CLI; ufikiaji wote kisha utahitaji ufunguo bayana wa API. Kwenye seva
zenye watumiaji wengi, hili linapendekezwa, kwa kuwa `machine-id` ni ya kila kifaa (si ya kila mtumiaji)
na mtumiaji mwingine kwenye seva hiyo hiyo anaweza kukokotoa tokeni hiyo hiyo.

## Faili

| Faili                                     | Kusudi                                                   |
| ----------------------------------------- | -------------------------------------------------------- |
| `src/lib/machineToken.ts`                 | Utoaji wa ishara (`getMachineTokenSync`)                 |
| `bin/cli/utils/cliToken.mjs`              | Kioo cha upande wa CLI cha derivation sawa               |
| `<DATA_DIR>/cli-token-salt.json`          | Chumvi inayoendelea bila mpangilio kwa kila usakinishaji |
| `<DATA_DIR>/server/.ports/`               | Pid na bandari za seva zinazoendesha                     |
| `src/lib/runtime/serverPortsFile.ts`      | Huandika faili katika `server/.ports/`                   |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` mara kwa mara                         |
| `src/server/authz/policies/management.ts` | Uthibitishaji wa upande wa seva                          |
| `src/server/authz/routeGuard.ts`          | Cheki mwenyeji wa loopback (`isLoopbackHost`)            |

## Tazama pia

- `docs/security/ROUTE_GUARD_TIERS.md` — viwango vya ulinzi wa njia
- `docs/architecture/AUTHZ_GUIDE.md` — mchakato kamili wa uidhinishaji
