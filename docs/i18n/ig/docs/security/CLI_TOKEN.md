# CLI Machine-ID Token (Igbo)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Nchịkọta

Iwu OmniRoute CLI na-eme nkwenye njirimara megide API njikwa mpaghara site na iji
token `HMAC-SHA256(machine-id, salt)` nke a na-eziga site na nkụnye isi arịrịọ
`x-omniroute-cli-token`.

Nke a na-enye obere iwu CLI (`omniroute status`, `omniroute providers`, wdg.)
ohere ịkpọ endpoint njikwa na-achọghị ka onye ọrụ nye JWT ma ọ bụ
okwuntughe mgbe ọ bụla a kpọrọ iwu.

## Ka o si arụ ọrụ

1. `getMachineTokenSync()` na-agụ igwe ngwaike ID site na `node-machine-id` (dabere azụ na eriri efu na ọdịda, gbanyụọ CLI auth).
2. Ọ na-agbakọ `HMAC-SHA256(machine_id, salt)` wee weghachite — 64-char hex digest zuru ezu ihe nrịbama na-enweghị ike ịtụgharị na igwe a.
3. CLI na-eziga akara dị ka `x-omniroute-cli-token` naanị na ihe nkesa nke igwe a: loopback URL (`localhost`, `127.0.0.0/8`, ma ọ bụ loopback IPv6) na ọdụ ụgbọ mmiri nke ihe nkesa ahụ. Ndị ahụ bụ ọdụ ụgbọ mmiri dị na `PORT` (20128 mgbe edoghị ya), `DASHBOARD_PORT` na `API_PORT`, na ndị nkesa na-agba ọsọ dere na `<DATA_DIR>/server/.ports/`. Mmemme ọzọ nwere ike ịza na ọdụ ụgbọ mmiri ọ bụla ọzọ, yabụ jiri igodo API ma ọ bụ okirikiri ebe ahụ. Ihe akara ị debere na `OMNIROUTE_CLI_TOKEN` na-aga na loopback URL ọ bụla. Arịrịọ na-ebu akara na-eji `redirect: error`, yabụ ntụgharị mpaghara enweghị ike ibuga ya na mmalite ọzọ. Ihe ndị dịpụrụ adịpụ na-eji akara ohere obosara kama. Ọ bụrụ na enweghị mwepu, CLI na-ahapụ nkụnye eji isi mee ma `omniroute doctor` na-akọ ọdịda kama ilele akara efu ka ọ dị irè.
4. Ihe nkesa (`src/server/authz/policies/management.ts`) na-eji otu nnu na-atụgharị akara ngosi a tụrụ anya ya ma jiri ya tụnyere `timingSafeEqual` iji gbochie mmịpụta dabere na oge.

## Njirimara nchekwa

| Ngwongwo                       | Nkọwa                                                                                                                                                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Loopback-naanị**             | Anabata naanị mgbe stampụ mpaghara ndị ọgbọ ntụkwasị obi nke ihe nkesa (nke sitere na ezigbo adreesị ndị ọgbọ TCP ) kwuru loopback. Agaghị atụkwasị isi okwu `Host` nke onye ahịa na-achịkwa maka mpaghara. |
| **atụnyere oge mgbe niile**    | `crypto.timingSafeEqual` na-egbochi mwakpo oge.                                                                                                                                                             |
| **Enweghị ike ịtụgharị**       | mmepụta HMAC enweghị ike iweghachite igwe-id.                                                                                                                                                               |
| **Na `always` -protected ụzọ** | Nabata, dị ka ọ dị na ụzọ njikwa ndị ọzọ: a na-enyocha token tupu `isAlwaysProtectedPath()`, nke na-eme ka ụzọ ndị a kpọchie naanị mgbe nbanye nwere nkwarụ.                                                |
| **Enweghị mbupu**              | Agaghị ede akara na diski ma ọ bụ banye.                                                                                                                                                                    |

## Salt ndabara (nke a na-ahọrọ na-enweghị usoro n’oge nrụnye ọ bụla)

Mgbe edoghị `OMNIROUTE_CLI_SALT`, salt ahụ bụ eriri hex nwere mkpụrụedemede 64 nke a na-ahọrọ na-enweghị usoro, nke a na-emepụta naanị otu ugboro ma chekwaa na `<DATA_DIR>/cli-token-salt.json` (ọnọdụ `0600`) — ọ bụghị literal `omniroute-cli-auth-v1` nke dị na repository. Ma `getActiveSalt()` dị na `src/lib/machineToken.ts` na ụdị ya kwekọrọ dị na `bin/cli/utils/cliToken.mjs` na-agụ otu faịlụ ahụ, ya mere sava na oku CLI ọ bụla na nrụnye a na-eji otu uru ahụ; a na-eji literal dị na repository naanị dịka nhọrọ ndabere ikpeazụ mgbe enweghị ike ịchọta salt echekwara ma ọ bụ nke env (dịka ọmụmaatụ, nrụnye ọhụrụ nwere naanị CLI tupu sava ahụ amalite ịrụ ọrụ). Nke a na-emechi adịghị ike dị na literal ndabara ochie a na-adịghị agbanwe agbanwe: `/etc/machine-id` na-abụkarị nke onye ọ bụla nwere ike ịgụ, ya mere onye ọrụ mpaghara ọ bụla nwere ike ịmepụta otu token ahụ maka nrụnye ọ bụla nke na-edobeghị `OMNIROUTE_CLI_SALT`.

Ọ bụrụ na enweghị ike ịgụ ma ọ bụ mepụta salt ahụ, ma sava ma CLI na-ewepụta otu ịdọ aka ná ntị maka process ọ bụla tupu ha ejiri nhọrọ ndabere ndakọrịta ahụ. Ịdọ aka ná ntị ahụ enweghị salt, token, ụzọ filesystem, ma ọ bụ raw error. Weghachite ohere ịnweta `DATA_DIR` ma ọ bụ tọọ `OMNIROUTE_CLI_SALT`, wee malitegharịa process emetụtara. Ịdọ aka ná ntị ahụ na-eme ka ọdịda ahụ pụta ìhè; ọ naghị eme ka salt ndabere ọha bụrụ nke nzuzo ma ọ bụ gbanyụọ nyocha njirimara CLI. Salt ndị echekwara nke ka dị irè na ntọala environment ndị akọwapụtara kpọmkwem ga-ejigide uru token ha gara aga.

## Mgbanwe salt

Tọọ `OMNIROUTE_CLI_SALT` iji gbanwee token ewepụtara na-enweghị mgbanwe koodu — ọ
na-ebute ụzọ mgbe niile karịa salt nke echekwara maka nrụnye ọ bụla. Mgbe mgbanwe ahụ gasịrị, usoro CLI
niile dị na kọmputa a ga-eji token ọhụrụ ahụ na-akpaghị aka. Ọ bara uru mgbe
ndepụta usoro pụrụ ikpughe uru ewepụtara na mbụ.

```bash
# Mgbanwe na-adịgide adịgide (tinye na profaịlụ shell)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Nyochaa na a na-eji token ọhụrụ ahụ
omniroute status
```

## Usoro ochie (SHA-256, mkpụrụedemede 32) — a ka na-anabata ya

Tupu usoro HMAC dị n'elu, CLI na-ewepụta token ya dịka
`SHA-256(machineId + salt).hex[0..32]` (nganiihu nwere mkpụrụedemede 32) n'ime
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` n'ime `src/lib/machineToken.ts`).

Maka ndakọrịta na ụdị ochie, sava na-anabata usoro **abụọ ahụ**: onye nyocha na-emepụta
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` ma jiri `timingSafeEqual`
tụnyere header batara na nke ọ bụla
(`src/server/authz/policies/management.ts` na `src/lib/middleware/cliTokenAuth.ts`).
Ya mere, token bara uru ma ọ bụrụ na ọ dabara na **otu n'ime** digest HMAC nwere mkpụrụedemede 64 ma ọ bụ
nganiihu SHA-256 ochie nwere mkpụrụedemede 32.

**Ịkwụsị iji ya:** tọọ `OMNIROUTE_DISABLE_CLI_TOKEN=true` (env ma ọ bụ `.env`) iji gbanyụọ usoro
token CLI kpamkpam; mgbe ahụ, ohere niile ga-achọ API key e nyere n'ụzọ doro anya. N'igwe
ndị ọtụtụ mmadụ na-eji, a na-atụ aro nke a, ebe ọ bụ na `machine-id` bụ nke ngwaọrụ ọ bụla (ọ bụghị nke onye ọrụ ọ bụla), onye ọrụ ọzọ
n'otu igwe ahụ nwekwara ike ịgbakọ otu token ahụ.

## Faịlụ

| Faịlụ                                     | Ebumnuche                                    |
| ----------------------------------------- | -------------------------------------------- |
| `src/lib/machineToken.ts`                 | Mwepụta akara (`getMachineTokenSync`)        |
| `bin/cli/utils/cliToken.mjs`              | CLI-n'akụkụ mirror nke otu ewepụtara         |
| `<DATA_DIR>/cli-token-salt.json`          | Nnu na-aga n'ihu na-enweghị usoro kwa ntinye |
| `<DATA_DIR>/server/.ports/`               | Pid na ọdụ ụgbọ mmiri nke sava na-agba ọsọ   |
| `src/lib/runtime/serverPortsFile.ts`      | Na-ede faịlụ na `server/.ports/`             |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` mgbe niile                |
| `src/server/authz/policies/management.ts` | Nkwenye n'akụkụ nkesa                        |
| `src/server/authz/routeGuard.ts`          | Nlele nnabata loopback (`isLoopbackHost`)    |

## Hụkwa

- `docs/security/ROUTE_GUARD_TIERS.md` — ọkwa nchekwa route
- `docs/architecture/AUTHZ_GUIDE.md` — usoro authorization zuru ezu
