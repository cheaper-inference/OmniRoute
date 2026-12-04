# Plugin Marketplace (मराठी)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_MARKETPLACE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_MARKETPLACE.md)

---

> **सत्याचा स्रोत:** `src/lib/plugins/` (`marketplace.ts`, `marketplaceIntegrity.ts`, `marketplaceArchive.ts`, `manager.ts`, `manifest.ts`, `scanner.ts`, `loader.ts`), `src/app/api/plugins/`, आणि `src/app/(dashboard)/dashboard/plugins/`

OmniRoute वर्डप्रेस-शैलीतील प्लगइन प्रणाली पाठवते. प्लगइन्स ही `plugin.json` मॅनिफेस्ट आणि एंट्री फाइल — असलेली — स्वयं-समाविष्ट निर्देशिका आहेत जी विनंती पाइपलाइन (`onRequest` / `onResponse` / `onError`) आणि लाइफसायकल इव्हेंटमध्ये (`onInstall` / `onActivate` / `onDeactivate` / `onUninstall`) जोडतात.

द** प्लगइन मार्केटप्लेस** त्या प्रणालीच्या वरचा शोध स्तर आहे. हे स्थापित करण्यायोग्य प्लगइनचे ब्राउझ करण्यायोग्य कॅटलॉग उघड करते. डीफॉल्टनुसार कॅटलॉग एक लहान अंगभूत बियाणे नोंदणी आहे; ऑपरेटर त्यास सानुकूल रिमोट रेजिस्ट्री URL कडे निर्देशित करू शकतो, अशा स्थितीत DNS-रिझोल्व्हिंग SSRF गार्डद्वारे फेच कठोर केले जाते ( [सुरक्षा](#security) पहा).

प्रत्येक प्लगइन मार्ग आहे** लूपबॅक-फक्त** (टियर 1 — `LOCAL_ONLY`): प्लगइन चाइल्ड प्रोसेसमध्ये कोड लोड करतात आणि अंमलात आणतात, त्यामुळे ऑथची पर्वा न करता नॉन-लूपबॅक मूळपासून मार्ग पोहोचू शकत नाहीत. [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) पहा.

## हे Together कसे बसते

```
Dashboard (/dashboard/plugins)
  ├─ "Installed" tab  → GET /api/plugins            (listPlugins)
  │                     POST /api/plugins/scan      (pluginManager.scan)
  │                     POST /api/plugins/{name}/activate|deactivate
  │                     DELETE /api/plugins/{name}   (uninstall)
  └─ "Marketplace" tab → GET /api/plugins/marketplace
                          → listMarketplacePlugins()
                            ├─ no custom URL → built-in SEED_REGISTRY
                            └─ custom URL → isSafeMarketplaceUrl() SSRF guard
                                          → safeOutboundFetch(guard:"public-only")
```

- **नोंदणी स्तर** — `src/lib/plugins/marketplace.ts`: सूची / कॅटलॉग शोधते, कोणत्याही अपयशावर बियाणे नोंदणीकडे परत येते.
- **जीवनचक्र स्तर** — `src/lib/plugins/manager.ts` (`pluginManager` सिंगलटन): स्थापित करा, अपग्रेड करा, सक्रिय करा, निष्क्रिय करा, अनइंस्टॉल करा, स्कॅन करा, स्टार्टअप लोड करा.
- **मॅनिफेस्ट लेयर** — `src/lib/plugins/manifest.ts`: `plugin.json` साठी Zod स्कीमा + डीफॉल्ट्स.
- **स्कॅनर** — `src/lib/plugins/scanner.ts`: प्लगइन डिरेक्टरी अंतर्गत डिस्कवर प्लगइन शोधते.
- **लोडर** — `src/lib/plugins/loader.ts`: प्रत्येक प्लगइन वेगळ्या Node.js चाइल्ड प्रक्रियेमध्ये तयार करतो आणि दलाल IPC वर कॉल करतात. मूल सँडबॉक्स नाही (खालील "प्लगइन एक्झिक्युशन आयसोलेशन" पहा).

## मार्केटप्लेस कॅटलॉग

`listMarketplacePlugins()` (`src/lib/plugins/marketplace.ts`) हे
`MarketplaceEntry` ऑब्जेक्टची सूची परत करते:

| फील्ड         | प्रकार   | नोंदी                                  |
| ------------- | -------- | -------------------------------------- |
| `name`        | string   | kebab-case प्लगइन नाव                  |
| `version`     | string   | semver                                 |
| `description` | string   | संक्षिप्त सारांश                       |
| `author`      | string   | लेखक / संस्था                          |
| `license`     | string   | SPDX-शैलीचा परवाना आयडी                |
| `downloadUrl` | string   | स्रोत डाउनलोड URL (रिकामा असू शकतो)    |
| `repository`  | string?  | पर्यायी रिपॉझिटरी URL                  |
| `tags`        | string[] | शोध/फिल्टर टॅग                         |
| `downloads`   | number   | डाउनलोड संख्या                         |
| `rating`      | number   | 0–5                                    |
| `verified`    | boolean  | नोंद सत्यापित म्हणून चिन्हांकित आहे का |
| `lastUpdated` | string   | ISO-सदृश दिनांक स्ट्रिंग               |

कोणताही सानुकूल रजिस्ट्री URL कॉन्फिगर केलेला नसल्यास, कॅटलॉग म्हणून अंगभूत
`SEED_REGISTRY` वापरली जाते (सध्या `request-logger`, `rate-limiter`, `cost-tracker`, आणि
`theme-manager`). सीड रजिस्ट्री नेहमी उपलब्ध असते — कॉन्फिगर केलेली रिमोट
रजिस्ट्री उपलब्ध नसल्यास, नॉन-`200` स्थिती परत केल्यास किंवा अपरिचित
बॉडी परत केल्यास, `listMarketplacePlugins()` एक इशारा लॉग करते आणि सीड सूचीचा वापर करते.

> टीप: मार्केटप्लेस **कॅटलॉग** (ब्राउझ/शोध) सुरुवातीपासून शेवटपर्यंत जोडलेला आहे, परंतु
> कॅटलॉगमधून एका क्लिकमध्ये मार्केटप्लेस **इन्स्टॉल** करण्याची सुविधा अद्याप लागू केलेली नाही —
> मार्केटप्लेस नोंदीवरील डॅशबोर्डचे "इन्स्टॉल" बटण सध्या
> "लवकरच उपलब्ध" अशी सूचना दाखवते. सध्या इन्स्टॉलेशन स्थानिक-पाथ इन्स्टॉल
> प्रवाहाद्वारे (`POST /api/plugins`) आणि डिस्कवरील शोधाद्वारे (`POST /api/plugins/scan`) केले जाते.

## REST API

सर्व एंडपॉइंट्सना व्यवस्थापन प्रमाणीकरण आवश्यक आहे (`requireManagementAuth`)** आणि** लूपबॅक-केवळ — `/api/plugins` आणि `/api/plugins/` `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) मध्ये सूचीबद्ध आहेत.

| शेवटचा बिंदू                       | पद्धत  | वर्णन                                                    |
| ---------------------------------- | ------ | -------------------------------------------------------- |
| `/api/plugins`                     | GET    | स्थापित प्लगइनची यादी करा (पर्यायी `?status=` फिल्टर)    |
| `/api/plugins`                     | POST   | प्लगइन स्त्रोत निर्देशिकेतून प्लगइन स्थापित करा          |
| `/api/plugins/scan`                | POST   | प्लगइन निर्देशिका स्कॅन करा आणि नवीन प्लगइनची नोंदणी करा |
| `/api/plugins/marketplace`         | GET    | मार्केटप्लेस कॅटलॉग नोंदी सूचीबद्ध करा                   |
| `/api/plugins/marketplace/install` | POST   | नावाने मार्केटप्लेस प्लगइन स्थापित करा (+ आवृत्ती)       |
| `/api/plugins/[name]`              | GET    | स्थापित प्लगइन तपशील मिळवा                               |
| `/api/plugins/[name]`              | DELETE | प्लगइन विस्थापित करा                                     |
| `/api/plugins/[name]/activate`     | POST   | सक्रिय करा ( + रजिस्टर हुक लोड करा)                      |
| `/api/plugins/[name]/deactivate`   | POST   | निष्क्रिय करा (फायर `onDeactivate`, अननोंदणी हुक)        |
| `/api/plugins/[name]/config`       | GET    | प्लगइन कॉन्फिगरेशन + कॉन्फिगरेशन स्कीमा मिळवा            |
| `/api/plugins/[name]/config`       | PUT    | प्लगइन कॉन्फिगरेशन अपडेट करा (स्कीमा विरुद्ध प्रमाणित)   |

`GET /api/plugins` `status` फिल्टर `installed` / `active` / `inactive` / `error` पैकी एक स्वीकारतो. अवैध मूल्य `400` मिळवते.

### स्थापित प्लगइन सूचीबद्ध करा

```bash
curl http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..."
```

### स्थानिक मार्गावरून स्थापित करा

```bash
curl -X POST http://localhost:20128/api/plugins \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "path": "/absolute/path/to/my-plugin" }'
```

`path` असणे आवश्यक आहे** निरपेक्ष** निर्देशिकेचा मार्ग** प्लगइन स्त्रोत निर्देशिकेत** : प्लगइन रूटच्या पुढे `plugin-sources`, त्यामुळे डीफॉल्टनुसार `~/.omniroute/plugin-sources/`, किंवा जेव्हा ते व्हेरिएबल सेट केले जाते तेव्हा `<parent of OMNIROUTE_PLUGINS_DIR>/plugin-sources/` (`getPluginSourcesDir()` मध्ये `src/lib/plugins/installSource.ts`). तेथे प्रथम प्लगइन कॉपी किंवा क्लोन करा. जेव्हा पथमध्ये `..` किंवा नल बाइट असते, त्या डिरेक्टरीच्या बाहेर असते, सिमलिंकद्वारे त्याचे निराकरण होते, सिमलिंक असते ज्याचे लक्ष्य त्याच्या बाहेर असते किंवा निर्देशिका अस्तित्वात नसते तेव्हा `400` सह इंस्टॉलेशन नाकारले जाते. स्त्रोत निर्देशिकेमध्ये वैध `plugin.json` (किंवा एकाचे पालक असणे) असणे आवश्यक आहे. यशस्वीतेवर प्रतिसाद स्थापित प्लगइन पंक्तीसह `201` आहे.

इतर प्लगइन मार्गांच्या विपरीत, लॉगिन अक्षम केलेले असतानाही यासाठी व्यवस्थापन क्रेडेन्शियल (डॅशबोर्ड सत्र किंवा व्यवस्थापित-स्कोप्ड API की) आवश्यक आहे (`requireLogin=false`): कोड स्थापित करणे ही कधीही निनावी क्रिया नसते. हेच `POST /api/plugins/marketplace/install` (body `{ "name": "<plugin>" }`) वर लागू होते.

### मार्केटप्लेस ब्राउझ करा

```bash
curl http://localhost:20128/api/plugins/marketplace \
  -H "Cookie: auth_token=..."
```

### साइन इन इन्स्टॉल (निवड करा)

`PLUGIN_MARKETPLACE_INTEGRITY_ENABLED` वैशिष्ट्य ध्वजाच्या मागे (डिफॉल्टनुसार बंद), `POST /api/plugins/marketplace/install` फक्त पासून स्थापित करते** अधिकृत स्वाक्षरी निर्देशांक** . ध्वज बंद केल्यावर खाली काहीही लागू होत नाही आणि मूळ करार (कस्टम रेजिस्ट्री URL सह) अपरिवर्तित आहे.

```bash
curl -X POST http://localhost:20128/api/plugins/marketplace/install \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "name": "my-plugin", "version": "1.2.0" }'
```

या मोडमध्ये `version` आवश्यक आहे. पायऱ्या, सर्व `src/lib/plugins/` मध्ये:

1. अनुक्रमणिका आणि त्याची विलग केलेली स्वाक्षरी (`marketplace.ts`, `public-only` गार्डसह `safeOutboundFetch` द्वारे, कालबाह्यता आणि आकार कॅप्स) आणा.
2. `verifyMarketplaceIndex()` (`marketplaceIntegrity.ts`) वर Ed25519 स्वाक्षरी तपासते** अचूक बाइट्स** कोणत्याही सध्याच्या विश्वासार्ह कीसह प्राप्त केले, आणि त्यानंतरच त्यांना बंद Zod स्कीमासह पार्स करा: HTTPS डाउनलोड URL, अनिवार्य SHA-256 प्रति पॅकेज, अद्वितीय नाव + आवृत्ती आणि एक `issuedAt` / `expiresAt` विंडो ज्यामध्ये वर्तमान वेळ असणे आवश्यक आहे.
3. सत्यापित निर्देशांकामध्ये अचूक `name` + `version` पहा.
4. पॅकेज डाउनलोड करा आणि `verifyMarketplaceArchive()` त्याच्या SHA-256 तुलना स्वाक्षरी केलेल्या निर्देशांक सूचीशी करते.
5. `extractMarketplaceArchive()` (`marketplaceArchive.ts`) खाजगी स्टेजिंग निर्देशिकेत समान बाइट्स अनपॅक करते. हे फक्त नियमित फाइल्स आणि डिरेक्ट्रीज लिहिते, आणि लिंक्स, ॲब्सोल्युट किंवा `..` पाथ, बॅकस्लॅश, NUL बाइट्स, डुप्लिकेट पाथ, 2000 पेक्षा जास्त नोंदी आणि 50 पेक्षा जास्त MiB अनपॅक केलेले नाकारते. आर्काइव्हमध्ये मुळात एक `plugin.json` धारण करणे आवश्यक आहे किंवा एक डिरेक्टरी खाली असणे आवश्यक आहे, ज्याचे `name` आणि `version` स्वाक्षरी केलेल्या एंट्रीच्या समान आहेत.
6. त्यानंतरच एक्सट्रॅक्ट केलेल्या डिरेक्टरीसह `pluginManager.install()` म्हणतात. यामध्ये आधीपासून स्थापित प्लगइनचा अपग्रेड मार्ग समाविष्ट आहे.

पडताळणीच्या चरणात अपयशी झाल्यास व्यवस्थापकापर्यंत पोहोचण्यापूर्वी `MarketplaceIntegrityError` वाढतो, त्यामुळे स्थापित प्लगइन आणि त्याची नोंदणीकृत आवृत्ती तशीच राहते. `pluginManager.install()` द्वारे उभी केलेली त्रुटी व्यवस्थापकाच्या विद्यमान वर्तनाचे अनुसरण करते आणि प्लगइन नोंदणीकृत सोडू शकते. पडताळणी अयशस्वी होण्याचा प्रतिसाद हा एक निश्चित संदेश आहे (`400` पडताळणी अयशस्वी, `404` अज्ञात नाव + आवृत्ती, `502` अनुक्रमणिका किंवा पॅकेज पोहोचण्यायोग्य नाही, `503` कॉन्फिगर केलेले नाही) `error.reason` मधील अयशस्वी चरणासह; अपस्ट्रीम होस्ट, पथ आणि स्टॅक ट्रेस कधीही परत केले जात नाहीत.** स्वाक्षरी केलेल्या मोडचे अपयश कधीही स्वाक्षरी न केलेले इंस्टॉल सक्षम करत नाही** : हा मोड `pluginMarketplaceUrl` सेटिंग अजिबात वाचत नाही.

#### ध्वज चालू करण्यापूर्वी मालक काय प्रदान करतो

ट्रस्ट अँकर `src/lib/plugins/marketplaceIntegrity.ts` मध्ये `OFFICIAL_MARKETPLACE_TRUST` आहे. ते जहाज** रिक्त** :

- `keys`: अधिकृत Ed25519 सार्वजनिक की(s), base64 SPKI-DER किंवा PEM. रोटेशनसाठी, नवीन की जोडा आणि जुन्याला ओव्हरलॅप विंडोसाठी `notAfter` द्या; निवृत्त आणि विकृत की वगळल्या आहेत. रिपॉजिटरीमध्ये फक्त सार्वजनिक की असतात.
- `indexUrl` आणि `signatureUrl`: निर्देशांक JSON चे HTTPS URLs आणि त्याच्या विलग केलेल्या स्वाक्षरीचे (बेस64 एड25519 अचूक इंडेक्स बाइट्सवर).

यापैकी कोणतेही रिकामे असताना, ध्वज सक्षम केल्याने प्रत्येक प्रतिष्ठापन `503` ("कॉन्फिगर केलेले नाही") सह अयशस्वी होते: ध्वज कोणत्याही गोष्टीला बायपास करण्यासाठी वापरला जाऊ शकत नाही.

#### सानुकूल नोंदणी (भावी पायरी)

स्वाक्षरी केलेले सत्यापन केवळ अधिकृत निर्देशांक समाविष्ट करते. ऑपरेटरने निवडलेल्या की सह स्वाक्षरी केलेली सानुकूल नोंदणी ही एक वेगळी, नंतरची पायरी आहे: ती स्थापित विनंतीच्या स्पष्ट फील्डद्वारे निवडलेली दुसरी `MarketplaceTrustSource` (इंडेक्स URL, स्वाक्षरी URL, की) जोडेल. विस्तार बिंदू `marketplaceIntegrity.ts` मध्ये दस्तऐवजीकरण केले आहे; ते अंमलात आणले जात नाही, आणि `pluginMarketplaceUrl` सेटिंग कधीही विश्वास स्रोत म्हणून मानली जात नाही.

### प्लगइन कॉन्फिगरेशन अपडेट करा

```bash
curl -X PUT http://localhost:20128/api/plugins/my-plugin/config \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{ "config": { "level": "debug", "maxItems": 100 } }'
```

`PUT .../config` प्लगइनच्या `configSchema` विरुद्ध (मॅनिफेस्टमध्ये घोषित) मुख्य भाग `src/lib/plugins/manifest.ts` कडून `validatePluginConfig()` सह प्रमाणित करते : प्रत्येक की स्कीमामध्ये घोषित केली जाणे आवश्यक आहे, मूल्ये घोषित प्रकाराशी जुळली पाहिजेत, `number` फील्ड्स `min`/`max` सन्मान , आणि `select` फील्ड घोषित `enum` जुळली पाहिजेत. कोणतेही उल्लंघन `400` परत करते आणि काहीही संग्रहित केले जात नाही. `configSchema` नाही घोषित करणाऱ्या प्लगइनमध्ये कॉन्फिगर करण्यायोग्य की नाहीत, म्हणून विनंती `400` सह नाकारली जाते ("प्लगइन कोणत्याही कॉन्फिगर करण्यायोग्य की घोषित करत नाही").

## कॉन्फिगरेशन

### प्लगइन डिरेक्टरी

प्लगइन्स OmniRoute डेटा डिरेक्टरीखाली असतात:

```
~/.omniroute/plugins/<plugin-name>/
  ├─ plugin.json
  └─ index.js          # (किंवा manifest.main ज्याकडे निर्देश करते ती फाइल)
```

`getDefaultPluginDir()` (`src/lib/plugins/scanner.ts`) ही डिरेक्टरी
तीन टप्प्यांत निर्धारित करते:

1. **`OMNIROUTE_PLUGINS_DIR`**, सेट केलेले असल्यास — `HOME` चे मूल्य काहीही असले तरी जसेच्या तसे वापरले जाते. Docker/K8s साठी
   हे स्पष्ट नियंत्रण आहे, जिथे प्लगइन ट्री अशा पाथवर बाइंड-माउंट केलेला असतो
   ज्याचा सामान्यतः कंटेनरच्या होम डिरेक्टरीशी काहीही संबंध नसतो (#11827).
2. `<home>/.omniroute/plugins`, जिथे `<home>` हे `HOME` / `USERPROFILE`
   पर्यावरण चलांमधून घेतले जाते.
3. `/tmp/.omniroute/plugins`, जेव्हा प्रक्रियेकडून कोणतीही होम डिरेक्टरी एक्सपोर्ट केली जात नाही.

निर्धारित डिरेक्टरी स्टार्टअपवेळी `scanner.dir_resolved` म्हणून एकदा लॉग केली जाते आणि
निवडलेले इनपुट (`OMNIROUTE_PLUGINS_DIR`, `home`, किंवा `no-home-fallback`) नमूद केले जाते — त्यामुळे एखादी इमेज
नकळत तिसऱ्या टप्प्यावर पोहोचल्यास, केवळ रिकामी प्लगइन यादी नोंदवण्याऐवजी तसे स्पष्टपणे सांगितले जाते.
`POST /api/plugins/scan` तेथील वैध `plugin.json` असलेली प्रत्येक सबडिरेक्टरी शोधून
तिची नोंदणी करते; हीच डिरेक्टरी `pluginManager.install()` प्लगइन्स कॉपी करण्यासाठी
रूट म्हणून वापरते, त्यामुळे ओव्हरराइड केल्यास शोध आणि स्थापना दोन्ही एकत्र स्थलांतरित होतात.

> **`OMNIROUTE_PLUGINS_DIR` हे `OMNIROUTE_PLUGIN_PATH` नाही.** नंतरचे मूल्य फक्त
> CLI कमांड-प्लगइन लोडर (`bin/cli/plugins.mjs`) द्वारे `omniroute` उपकमांड्स जोडणारी
> `omniroute-cmd-*` npm पॅकेजेस शोधण्यासाठी वाचले जाते — येथे वर्णन केलेल्या रनटाइम स्कॅनरवर
> त्याचा कोणताही परिणाम होत नाही. त्या भागासाठी [PLUGINS.md](./PLUGINS.md) पहा.

### सानुकूल मार्केटप्लेस रजिस्ट्री URL

मार्केटप्लेस कॅटलॉगचा स्रोत `pluginMarketplaceUrl` सेटिंगमधून वाचला जातो
(`src/lib/plugins/marketplace.ts` हे `settings.pluginMarketplaceUrl` वाचते). ते
`http(s)` URL वर सेट केलेले असल्यास, `listMarketplacePlugins()` त्या URL वरून डेटा आणते आणि
एकतर नोंदींचा शीर्ष-स्तरीय JSON अॅरे किंवा `plugins` अॅरे असलेला ऑब्जेक्ट स्वीकारते;
स्ट्रिंग `name` नसलेल्या नोंदी फिल्टर केल्या जातात. हे सेट केलेले नसल्यास (किंवा फेच
SSRF संरक्षकामुळे अयशस्वी झाल्यास / खराब प्रतिसाद मिळाल्यास), अंगभूत सीड रजिस्ट्री
वापरली जाते.

डॅशबोर्डवरील "Marketplace" टॅब या URL साठी एक फील्ड उपलब्ध करून देतो (जे
`GET /api/settings` मधून पुन्हा वाचले जाते).

> अंमलबजावणीविषयक टीप: डॅशबोर्डवरील "Save" क्रिया
> `pluginMarketplaceUrl` हे `PATCH /api/settings` कडे पाठवते. हे लिहित असताना ही
> की `updateSettingsSchema`
> (`src/shared/validation/settingsSchemas.ts`) मध्ये घोषित केलेली नाही, त्यामुळे तिच्यावर अवलंबून राहण्यापूर्वी
> तुमच्या रिलीजमध्ये ती कायम राहते का ते तपासा — सेटिंग्ज
> स्टोअरमध्ये की उपलब्ध झाल्यानंतर **वाचन** पाथ (`getSettings()` →
> `listMarketplacePlugins()`) तिचे पालन करतो.

## सुरक्षा

### फक्त रूट टियर — लूपबॅक

प्लगइन्स जन्मलेल्या चाइल्ड प्रक्रियेमध्ये कोड कार्यान्वित करतात, म्हणून संपूर्ण `/api/plugins` पृष्ठभागाचे वर्गीकरण `LOCAL_ONLY` (टियर 1) केले जाते. लूपबॅक अंमलबजावणी बिनशर्त चालते** आधी** कोणतीही प्रमाणीकरण तपासणी, त्यामुळे बोगद्यावरील बॉक्सपर्यंत पोहोचणारे लीक केलेले व्यवस्थापन टोकन अद्याप प्लगइन स्थापित, सक्रिय किंवा विस्थापित करू शकत नाही. [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) आणि कठोर नियम #15 / #17 पहा.

### मार्केटप्लेस नोंदणी SSRF गार्ड

सानुकूल रेजिस्ट्री URL हे आक्रमणकर्ते-प्रभावी कॉन्फिगरेशन आहे, म्हणून ते आणण्यापूर्वी `listMarketplacePlugins()` ते दोन स्तरांद्वारे चालवते:

1. **`isSafeMarketplaceUrl(url)`** (`src/lib/plugins/marketplace.ts`):
   - `http:` / `https:` नसलेली कोणतीही गोष्ट नाकारते.
   - शाब्दिक private/loopback/link-local/ULA होस्ट नाकारतो (IPv4** आणि** IPv6, IPv4-mapped सह ) कॅनॉनिकल `isPrivateHost` (`src/shared/network/outboundUrlGuard.ts`) द्वारे.
   - निराकरण करते** दोन्ही** `A` आणि `AAAA` रेकॉर्ड करते आणि असल्यास नाकारते** कोणतेही** निराकरण केलेला पत्ता खाजगी — आहे सार्वजनिक-होस्टनाव → खाजगी-आयपी बायपास बंद करत आहे.
   - **अयशस्वी बंद** : एक DNS ठराव अयशस्वी झाल्याने URL नाकारतो.
2. **`safeOutboundFetch(url, { guard: "public-only", timeoutMs: 5000 })`** (`src/shared/network/safeOutboundFetch.ts`): आणण्याच्या वेळी फक्त सार्वजनिक URL गार्ड पुन्हा लागू करतो आणि** ब्लॉक पुनर्निर्देशन** (सार्वजनिक → खाजगी `30x` पिव्होट नाही).

एकही थर अयशस्वी होणारा URL विनंती रद्द करत नाही — मार्केटप्लेस शांतपणे अंगभूत सीड रेजिस्ट्रीकडे परत येते आणि एक चेतावणी लॉग करते.

> हे गार्ड PR #3774 मध्ये विशेषतः A + AAAA निराकरण करण्यासाठी आणि IPv4-only चेक ऐवजी कॅनॉनिकल `isPrivateHost` वापरण्यासाठी कठोर केले गेले.

### प्लगइन अंमलबजावणी अलगाव

> **प्लगइन डीफॉल्टनुसार सँडबॉक्स केलेले नाहीत.** मूल ही OmniRoute वापरकर्ता म्हणून चालणारी एक सामान्य Node.js प्रक्रिया आहे, ज्यामध्ये कोणतेही VM संदर्भ आणि कोणतेही Node.js परवानगी ध्वज नाहीत, त्यामुळे प्लगइन कोड वापरकर्ता कोणतीही फाईल वाचू आणि लिहू शकतो, प्रोग्राम चालवू शकतो आणि नेटवर्कपर्यंत पोहोचू शकतो. `requires.permissions` फक्त ठरवते की मुलाला कोणते पर्यावरण व्हेरिएबल्स प्राप्त होतात; इतर परवानग्या लागू केल्या जात नाहीत. ऑप्ट-इन `PLUGIN_PERMISSION_MODEL_ENABLED` वैशिष्ट्य ध्वज (डिफॉल्टनुसार बंद) प्रत्येक प्लगइन त्या परवानग्यांमधून तयार केलेल्या Node.js परवानगी मॉडेल अंतर्गत चालवते, `network` वगळता, ज्याला Node.js प्रतिबंधित करू शकत नाही ( [`PLUGIN_SDK.md`](./PLUGIN_SDK.md#permission-system) पहा). फक्त तुमचा विश्वास असलेले प्लगइन स्थापित करा. खालील प्रक्रिया सीमा क्रॅश आणि हँग समाविष्टीत आहे; ही सुरक्षा सीमा नाही.

- **प्रक्रिया अलगाव** — `loadPlugin()` (`src/lib/plugins/loader.ts`) प्रत्येक प्लगइनला वेगळ्या Node.js चाइल्ड प्रक्रियेमध्ये तयार करते आणि IPC वर संप्रेषण करते. `SIGTERM` → `SIGKILL` एस्केलेशनसह हुक कॉल्सची कालबाह्यता असते.
- **Env परवानगी यादी** — मुलाला पर्यावरण व्हेरिएबल्सचा फक्त एक अनुमत संच प्राप्त होतो; जेव्हा मॅनिफेस्टने `env` परवानगीची विनंती केली तेव्हाच विस्तृत संच मंजूर केला जातो.
- **स्त्रोत प्रतिबंध स्थापित करा** — `POST /api/plugins` फक्त प्लगइन स्त्रोत निर्देशिकेतून वाचतो ("स्थानिक मार्गावरून स्थापित करा" पहा): पथ `realpath` सह कॅनॉनिकल केलेला आहे, त्या निर्देशिकेत काटेकोरपणे राहणे आवश्यक आहे, आणि एक सिमलिंक असलेले स्त्रोत ट्री जे सुटते ते काहीही कॉपी करण्यापूर्वी नाकारले जाते.
- **मार्ग प्रतिबंध** — install/upgrade/uninstall ठामपणे सांगतात की प्लगइन निर्देशिका आणि `manifest.main` निराकरण करतात** आत** कोणतीही कॉपी किंवा रिकर्सिव डिलीट करण्यापूर्वी व्यवस्थापित प्लगइन रूट (छेडछाड केलेल्या DB पथ आणि `manifest.main` मधील `../` ट्रॅव्हर्सल विरुद्ध रक्षक). सक्रियकरण `realpath` द्वारे सिमलिंक्सचे निराकरण करते आणि प्लगइन निर्देशिकेतून बाहेर पडणारा एंट्री पॉइंट लोड करण्यास नकार देते.
- **पर्यायी अखंडता पिन** — मॅनिफेस्ट एक `integrity` (`sha256-<base64>`, SRI स्वरूप) फील्ड घोषित करू शकते. उपस्थित असताना, लोडर लोडच्या वेळी एंट्री फाइल हॅशची पडताळणी करतो आणि जुळत नसल्यास सक्रिय करण्यास नकार देतो. हे छेडछाड-शोध निवडणे आहे,** नाही** सुरक्षा सीमा: लोड केलेले प्लगइन काय करू शकते यावर ते मर्यादित करत नाही.
- **हुकमध्ये क्लायंट क्रेडेन्शियल नाहीत** — संदर्भ `onRequest`, `onResponse` आणि `onError` ला दिलेला `authorization`, `x-api-key`, `proxy-authorization` आणि `cookie` शीर्षलेख काढून टाकला आहे आणि API की रेकॉर्डमध्ये कोणतेही मुख्य मूल्य नाही ( `src/lib/plugins/hooks.ts` मध्ये`redactPluginContext()` ).

## मॅनिफेस्ट (`plugin.json`)

`PluginManifestSchema` (`src/lib/plugins/manifest.ts`) द्वारे प्रमाणित :

| फील्ड              | प्रकार      | नोट्स                                                        |
| ------------------ | ----------- | ------------------------------------------------------------ |
| `name`             | स्ट्रिंग    | आवश्यक; कबाब-केस (`^[a-z0-9-]+$`), 1–100 वर्ण                |
| `version`          | स्ट्रिंग    | आवश्यक; सेमव्हर (`MAJOR.MINOR.PATCH`)                        |
| `description`      | स्ट्रिंग?   | ≤ 500 वर्ण                                                   |
| `author`           | स्ट्रिंग?   | ≤ 200 वर्ण                                                   |
| `license`          | स्ट्रिंग?   | `MIT` ला डीफॉल्ट                                             |
| `main`             | स्ट्रिंग?   | एंट्री फाइल; `index.js` ला डीफॉल्ट                           |
| `source`           | enum?       | `local` \| `marketplace` (डिफॉल्ट `local`)                   |
| `tags`             | स्ट्रिंग[]? | टॅग शोधा                                                     |
| `requires`         | वस्तू?      | `{ omniroute?, permissions[] }`                              |
| `hooks`            | वस्तू?      | कोणते हुक प्लगइन लागू करतात हे घोषित करणारे बुलियन           |
| `skills`           | ऑब्जेक्ट[]? | वैकल्पिक कौशल्य व्याख्या                                     |
| `enabledByDefault` | बुलियन?     | स्थापित केल्यावर स्वयं-सक्रिय करा                            |
| `configSchema`     | वस्तू?      | कॉन्फिग फील्डचा नकाशा (`string`/`number`/`boolean`/`select`) |
| `integrity`        | स्ट्रिंग?   | पर्यायी `sha256-<base64>` एंट्री-फाइल पिन                    |

परवानग्या enum `network` / `file-read` / `file-write` / `env` / `exec` वरून काढल्या जातात. फक्त `env` रनटाइम प्रभाव असतो (मुलासाठी थोडी मोठी पर्यावरण-चर अनुमत सूची); इतर घोषणा आहेत आणि अंमलात आणल्या जात नाहीत.

## जीवनचक्र प्रवाह

```
install (POST /api/plugins, path)
  → मॅनिफेस्ट स्कॅन/प्रमाणित करा → स्टेजिंगमध्ये कॉपी करा → main निर्देशिकेच्या आत असल्याची खात्री करा
  → ~/.omniroute/plugins/<name> मध्ये अणुस्तरीय rename करा → DB पंक्ती समाविष्ट करा
  → onInstall ट्रिगर करा → enabledByDefault असल्यास: activate

activate (POST /api/plugins/{name}/activate)
  → realpath अंतर्भाव तपासणी → loadPlugin() (चाइल्ड प्रोसेस सुरू करा)
  → घोषित hooks नोंदणीकृत करा → status = "active" → onActivate ट्रिगर करा

deactivate (POST /api/plugins/{name}/deactivate)
  → onDeactivate ट्रिगर करा (नोंदणी रद्द करण्यापूर्वी) → hooks ची नोंदणी रद्द करा
  → चाइल्ड प्रोसेस समाप्त करा → status = "inactive"

uninstall (DELETE /api/plugins/{name})
  → सक्रिय असल्यास deactivate करा → onUninstall ट्रिगर करा
  → अंतर्भाव-तपासणीसह प्लगइन निर्देशिका पुनरावर्तीपणे हटवा → DB पंक्ती हटवा
```

ज्या निर्देशिकेतील मॅनिफेस्ट आवृत्ती स्थापित आवृत्तीपेक्षा **निश्चितपणे
नवीन** आहे, तिच्यावर `install` पुन्हा चालवल्यास स्वयंचलित अपग्रेड होते (स्वच्छ पुनर्स्थापना; कॉन्फिगरेशन
डीफॉल्ट मूल्यांवर रीसेट होते). समान किंवा जुनी आवृत्ती नाकारली जाते.

## डेटाबेस

`plugins` तक्ता (मायग्रेशन `076_create_plugins.sql`):

| स्तंभ           | प्रकार  | नोंदी                                            |
| --------------- | ------- | ------------------------------------------------ |
| `id`            | TEXT PK | UUID                                             |
| `name`          | TEXT    | अद्वितीय                                         |
| `version`       | TEXT    | semver; डीफॉल्ट `1.0.0`                          |
| `description`   | TEXT    | वैकल्पिक                                         |
| `author`        | TEXT    | वैकल्पिक                                         |
| `license`       | TEXT    | डीफॉल्ट `MIT`                                    |
| `main`          | TEXT    | प्रवेशिका फाइल; डीफॉल्ट `index.js`               |
| `source`        | TEXT    | डीफॉल्ट `local`                                  |
| `tags`          | TEXT    | JSON अॅरे; डीफॉल्ट `[]`                          |
| `status`        | TEXT    | `installed` \| `active` \| `inactive` \| `error` |
| `enabled`       | INT     | 0/1; डीफॉल्ट 0                                   |
| `manifest`      | TEXT    | संपूर्ण मॅनिफेस्ट JSON                           |
| `config`        | TEXT    | JSON; डीफॉल्ट `{}`                               |
| `config_schema` | TEXT    | JSON; डीफॉल्ट `{}`                               |
| `hooks`         | TEXT    | घोषित hook नावांचे JSON अॅरे; डीफॉल्ट `[]`       |
| `permissions`   | TEXT    | JSON अॅरे; डीफॉल्ट `[]`                          |
| `plugin_dir`    | TEXT    | परिपूर्ण स्थापना निर्देशिका                      |
| `error_message` | TEXT    | `status = "error"` असताना सेट केले जाते          |
| `installed_at`  | TEXT    | `datetime('now')`                                |
| `updated_at`    | TEXT    | `datetime('now')`                                |
| `activated_at`  | TEXT    | सक्रियतेच्या वेळी सेट केले जाते                  |

प्लगइन मेट्रिक्स/विश्लेषण अतिरिक्त तक्त्यांमध्ये ट्रॅक केले जाते
(`090_plugin_metrics.sql`, `091_plugin_analytics.sql`).

## डॅशबोर्ड

`/dashboard/plugins` (`src/app/(dashboard)/dashboard/plugins/page.tsx`) वरील डॅशबोर्ड पृष्ठ दोन टॅब प्रदान करते:

- **स्थापित केले** — स्थापित प्लगइन्स त्यांच्या घोषित हुकसह, एक activate/deactivate टॉगल, एक अनइंस्टॉल बटण आणि "प्लगइनसाठी स्कॅन" क्रिया (`POST /api/plugins/scan`) सह सूचीबद्ध करते.
- **बाजारपेठ** — कस्टम रेजिस्ट्री URL सेट करण्यासाठी फील्डसह `GET /api/plugins/marketplace` मधील कॅटलॉग दाखवते.

पृष्ठ नेहमी चेतावणी दर्शवते की प्लगइन्स OmniRoute प्रक्रियेच्या पूर्ण विशेषाधिकारांसह चालतात.

प्रति-प्लगइन कॉन्फिगरेशन पृष्ठ `/dashboard/plugins/[name]/config` (`src/app/(dashboard)/dashboard/plugins/[name]/config/page.tsx`) वर राहतात.

## हे देखील पहा

- [`docs/security/ROUTE_GUARD_TIERS.md`](../security/ROUTE_GUARD_TIERS.md) —
  `/api/plugins` केवळ लूपबॅकपुरतेच का मर्यादित आहे (स्तर 1)
- [`docs/frameworks/SKILLS.md`](./SKILLS.md) — संबंधित कौशल्य फ्रेमवर्क
  (`src/lib/skills/`); प्लगइन त्यांच्या मॅनिफेस्टमध्ये कौशल्ये घोषित करू शकतात
- [`docs/frameworks/WEBHOOKS.md`](./WEBHOOKS.md) — घटनांद्वारे चालवल्या जाणाऱ्या आउटबाउंड
  एकत्रीकरणांसाठी
- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) —
  त्रुटी प्रतिसादांसाठी प्रत्येक प्लगइन रूट वापरत असलेला `buildErrorBody()` नमुना
