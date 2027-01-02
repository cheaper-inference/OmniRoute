# CLI Machine-ID Token (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## अवलोकन

OmniRoute CLI आदेशहरूले `x-omniroute-cli-token` अनुरोध हेडरमार्फत पठाइने
`HMAC-SHA256(machine-id, salt)` टोकन प्रयोग गरेर स्थानीय व्यवस्थापन API मा प्रमाणीकरण गर्छन्।

यसले CLI उप-आदेशहरूलाई (`omniroute status`, `omniroute providers`, आदि)
प्रत्येक पटक आह्वान गर्दा प्रयोगकर्ताले JWT वा पासवर्ड उपलब्ध गराउनु नपरी
व्यवस्थापन इन्डपोइन्टहरू कल गर्न दिन्छ।

## यसले कसरी काम गर्छ

1. `getMachineTokenSync()` `node-machine-id` मार्फत हार्डवेयर मेसिन ID पढ्छ (असफलतामा खाली स्ट्रिङमा फर्किन्छ, CLI प्रमाणीकरण असक्षम पार्दै)।
2. यसले `HMAC-SHA256(machine_id, salt)` कम्प्युट गर्छ र पूर्ण 64-char hex digest — यस मेसिनमा बाँधिएको एक निर्धारक, गैर-उल्टाउन मिल्ने टोकन फर्काउँछ।
3. CLI यो मेसिनको सर्भरमा `x-omniroute-cli-token` को रूपमा टोकन पठाउँछ: त्यो सर्भरको पोर्टमा लुपब्याक URL (`localhost`, `127.0.0.0/8`, वा loopback IPv6)। ती `PORT` मा पोर्टहरू हुन् (20128 जब यो सेट गरिएको छैन), `DASHBOARD_PORT` र `API_PORT`, र चलिरहेको सर्भरले `<DATA_DIR>/server/.ports/` मा लेखेको छ। अर्को प्रोग्रामले कुनै पनि अन्य पोर्टमा जवाफ दिन सक्छ, त्यसैले त्यहाँ API कुञ्जी वा सन्दर्भ प्रयोग गर्नुहोस्। तपाईंले `OMNIROUTE_CLI_TOKEN` मा सेट गर्नुभएको टोकन कुनै पनि लुपब्याक URL मा जान्छ। टोकन बोक्ने अनुरोधहरूले `redirect: error` प्रयोग गर्दछ, त्यसैले स्थानीय रिडिरेक्टले यसलाई अर्को मूलमा फर्वार्ड गर्न सक्दैन। रिमोट सन्दर्भहरूले यसको सट्टा स्कोप गरिएको पहुँच टोकनहरू प्रयोग गर्दछ। यदि व्युत्पन्न अनुपलब्ध छ भने, CLI हेडर छोड्छ र `omniroute doctor` खाली टोकनलाई मान्य मान्नुको सट्टा असफलता रिपोर्ट गर्दछ।
4. सर्भर (`src/server/authz/policies/management.ts`) ले समान नुनको साथ अपेक्षित टोकन पुन: गणना गर्दछ र समय-आधारित निकासी रोक्न `timingSafeEqual` मार्फत तुलना गर्दछ।

## सुरक्षा गुणहरू

| सम्पत्ति                           | विवरण                                                                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **लुपब्याक-मात्र**                  | सर्भरको विश्वसनीय साथी-स्थानीय स्ट्याम्प (वास्तविक TCP साथी ठेगानाबाट व्युत्पन्न) ले लुपब्याक भनेपछि मात्र स्वीकार गरिन्छ। ग्राहक-नियन्त्रित `Host` हेडर स्थानीयताको लागि कहिल्यै भरपर्दो हुँदैन। |
| **स्थिर-समय तुलना**                | `crypto.timingSafeEqual` समय आक्रमणहरू रोक्छ।                                                                                                                          |
| **उल्टाउन नसकिने**                 | HMAC आउटपुटले मेसिन-आईडी रिकभर गर्न सक्दैन।                                                                                                                               |
| **`always` -protected मार्गहरूमा** | स्वीकृत, अन्य व्यवस्थापन मार्गहरूमा जस्तै: टोकन `isAlwaysProtectedPath()` अघि जाँच गरिन्छ, जसले लगइन असक्षम हुँदा मात्र यी मार्गहरूलाई लक राख्छ।                                       |
| **निर्यात नहुने**                   | टोकन कहिले पनि डिस्कमा लेखिएको वा लग गरिएको छैन।                                                                                                                        |

## पूर्वनिर्धारित salt (प्रत्येक स्थापनामा अनियमित)

`OMNIROUTE_CLI_SALT` सेट नगरिएको अवस्थामा, salt एकपटक उत्पन्न गरिएको अनियमित 64-अक्षरको hex स्ट्रिङ हुन्छ र `<DATA_DIR>/cli-token-salt.json` (`0600` मोड) मा स्थायी रूपमा भण्डारण गरिन्छ—रिपोजिटरीमा समावेश गरिएको स्थिर मान `omniroute-cli-auth-v1` होइन। `src/lib/machineToken.ts` को `getActiveSalt()` र `bin/cli/utils/cliToken.mjs` मा रहेको यसको समानान्तर कार्यान्वयन, दुवैले एउटै फाइल पढ्छन्। त्यसैले सर्भर र यस स्थापनामा हुने प्रत्येक CLI आह्वानले एउटै मान प्रयोग गर्छन्; कुनै स्थायी वा वातावरणीय salt अझै स्थापित गर्न नसकिने अवस्थामा मात्र (उदाहरणका लागि, सर्भर कहिल्यै नचलेको नयाँ CLI-मात्र स्थापना) रिपोजिटरीमा समावेश गरिएको स्थिर मानलाई अन्तिम विकल्पका रूपमा प्रयोग गरिन्छ। यसले पुरानो स्थिर पूर्वनिर्धारित मानको कमजोरी हटाउँछ: `/etc/machine-id` सामान्यतया सबैले पढ्न मिल्ने हुन्छ, त्यसैले अन्यथा कुनै पनि स्थानीय प्रयोगकर्ताले `OMNIROUTE_CLI_SALT` कहिल्यै सेट नगरेको प्रत्येक स्थापनाका लागि उही token निकाल्न सक्थ्यो।

salt पढ्न वा सिर्जना गर्न नसकिएमा, सर्भर र CLI दुवैले त्यो अनुकूलता fallback प्रयोग गर्नुअघि प्रत्येक process मा एउटा warning जारी गर्छन्। warning मा salt, token, filesystem path वा raw error समावेश हुँदैन। `DATA_DIR` मा पहुँच पुनर्स्थापित गर्नुहोस् वा `OMNIROUTE_CLI_SALT` सेट गर्नुहोस्, त्यसपछि प्रभावित process पुनः सुरु गर्नुहोस्। warning ले विफलतालाई देखिने बनाउँछ; यसले सार्वजनिक fallback salt लाई निजी बनाउँदैन वा CLI authentication लाई निष्क्रिय गर्दैन। पहिलेका मान्य स्थायी salt र स्पष्ट environment override हरूले आफ्ना अघिल्ला token मानहरू कायम राख्छन्।

## Salt रोटेसन

कोड परिवर्तन नगरी व्युत्पन्न टोकन रोटेट गर्न `OMNIROUTE_CLI_SALT` सेट गर्नुहोस् — यसले
सधैँ सुरक्षित रूपमा भण्डारण गरिएको प्रति-इन्स्टल salt भन्दा प्राथमिकता लिन्छ। रोटेसनपछि, यस
मेसिनका सबै CLI प्रक्रियाहरूले स्वचालित रूपमा नयाँ टोकन प्रयोग गर्नेछन्। अघिल्लो व्युत्पन्न मान
उजागर भएको हुन सक्ने प्रक्रिया-सूची चुहावटपछि यो उपयोगी हुन्छ।

```bash
# स्थायी रोटेसन (shell profile मा थप्नुहोस्)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# नयाँ टोकन प्रयोग भइरहेको छ भनी प्रमाणित गर्नुहोस्
omniroute status
```

## पुरानो ढाँचा (SHA-256, 32-अक्षर) — अझै पनि स्वीकार्य

माथिको HMAC ढाँचाअघि, CLI ले आफ्नो टोकन
`SHA-256(machineId + salt).hex[0..32]` (`bin/cli/utils/cliToken.mjs` मा रहेको
32-अक्षरको उपसर्ग; `src/lib/machineToken.ts` मा `getLegacyCliTokenSync`) का रूपमा व्युत्पन्न गर्थ्यो।

पछाडितर्फको अनुकूलताका लागि सर्भरले **दुवै** ढाँचा स्वीकार गर्छ: प्रमाणीकरणकर्ताले
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` बनाउँछ र
आगमन हेडरलाई प्रत्येकसँग `timingSafeEqual` प्रयोग गरेर तुलना गर्छ
(`src/server/authz/policies/management.ts` र `src/lib/middleware/cliTokenAuth.ts`)।
त्यसैले, कुनै टोकन 64-अक्षरको HMAC digest वा 32-अक्षरको
पुरानो SHA-256 उपसर्गमध्ये **कुनै एकसँग** मेल खाएमा मान्य हुन्छ।

**बाहिरिने विकल्प:** CLI टोकन संयन्त्र पूर्ण रूपमा असक्षम गर्न `OMNIROUTE_DISABLE_CLI_TOKEN=true`
(env वा `.env`) सेट गर्नुहोस्; त्यसपछि सबै पहुँचका लागि स्पष्ट API key आवश्यक हुन्छ। बहु-प्रयोगकर्ता
होस्टहरूमा यो सिफारिस गरिन्छ, किनकि `machine-id` प्रति-उपकरण हुन्छ (प्रति-प्रयोगकर्ता होइन) र सोही
होस्टमा रहेको अर्को प्रयोगकर्ताले उही टोकन गणना गर्न सक्छ।

## फाइलहरू

| फाइल                                      | उद्देश्य                               |
| ----------------------------------------- | ----------------------------------- |
| `src/lib/machineToken.ts`                 | टोकन व्युत्पन्न (`getMachineTokenSync`) |
| `bin/cli/utils/cliToken.mjs`              | उही व्युत्पन्न को CLI-साइड मिरर         |
| `<DATA_DIR>/cli-token-salt.json`          | निरन्तर अनियमित प्रति-स्थापना नुन       |
| `<DATA_DIR>/server/.ports/`               | चलिरहेको सर्भरहरूको Pid र पोर्टहरू       |
| `src/lib/runtime/serverPortsFile.ts`      | फाइलहरू `server/.ports/` मा लेख्छ      |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` स्थिर             |
| `src/server/authz/policies/management.ts` | सर्भर-साइड प्रमाणिकरण                 |
| `src/server/authz/routeGuard.ts`          | लूपब्याक होस्ट चेक (`isLoopbackHost`)   |

## यो पनि हेर्नुहोस्

- `docs/security/ROUTE_GUARD_TIERS.md` — route सुरक्षा तहहरू
- `docs/architecture/AUTHZ_GUIDE.md` — पूर्ण authorization pipeline
