# Quality Gates Reference (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/QUALITY_GATES.md) · 🇪🇹 [am](../../../am/docs/architecture/QUALITY_GATES.md) · 🇸🇦 [ar](../../../ar/docs/architecture/QUALITY_GATES.md) · 🇦🇿 [az](../../../az/docs/architecture/QUALITY_GATES.md) · 🇧🇬 [bg](../../../bg/docs/architecture/QUALITY_GATES.md) · 🇧🇩 [bn](../../../bn/docs/architecture/QUALITY_GATES.md) · 🇧🇦 [bs](../../../bs/docs/architecture/QUALITY_GATES.md) · 🇨🇿 [cs](../../../cs/docs/architecture/QUALITY_GATES.md) · 🇩🇰 [da](../../../da/docs/architecture/QUALITY_GATES.md) · 🇩🇪 [de](../../../de/docs/architecture/QUALITY_GATES.md) · 🇬🇷 [el](../../../el/docs/architecture/QUALITY_GATES.md) · 🇪🇸 [es](../../../es/docs/architecture/QUALITY_GATES.md) · 🇪🇪 [et](../../../et/docs/architecture/QUALITY_GATES.md) · 🇮🇷 [fa](../../../fa/docs/architecture/QUALITY_GATES.md) · 🇫🇮 [fi](../../../fi/docs/architecture/QUALITY_GATES.md) · 🇫🇷 [fr](../../../fr/docs/architecture/QUALITY_GATES.md) · 🇮🇪 [ga](../../../ga/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [gu](../../../gu/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ha](../../../ha/docs/architecture/QUALITY_GATES.md) · 🇮🇱 [he](../../../he/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [hi](../../../hi/docs/architecture/QUALITY_GATES.md) · 🇭🇷 [hr](../../../hr/docs/architecture/QUALITY_GATES.md) · 🇭🇺 [hu](../../../hu/docs/architecture/QUALITY_GATES.md) · 🇦🇲 [hy](../../../hy/docs/architecture/QUALITY_GATES.md) · 🇮🇩 [id](../../../id/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [ig](../../../ig/docs/architecture/QUALITY_GATES.md) · 🇮🇹 [it](../../../it/docs/architecture/QUALITY_GATES.md) · 🇯🇵 [ja](../../../ja/docs/architecture/QUALITY_GATES.md) · 🇬🇪 [ka](../../../ka/docs/architecture/QUALITY_GATES.md) · 🇰🇭 [km](../../../km/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [kn](../../../kn/docs/architecture/QUALITY_GATES.md) · 🇰🇷 [ko](../../../ko/docs/architecture/QUALITY_GATES.md) · 🇱🇹 [lt](../../../lt/docs/architecture/QUALITY_GATES.md) · 🇱🇻 [lv](../../../lv/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ml](../../../ml/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [mr](../../../mr/docs/architecture/QUALITY_GATES.md) · 🇲🇾 [ms](../../../ms/docs/architecture/QUALITY_GATES.md) · 🇲🇹 [mt](../../../mt/docs/architecture/QUALITY_GATES.md) · 🇲🇲 [my](../../../my/docs/architecture/QUALITY_GATES.md) · 🇳🇱 [nl](../../../nl/docs/architecture/QUALITY_GATES.md) · 🇳🇴 [no](../../../no/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [or](../../../or/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [pa](../../../pa/docs/architecture/QUALITY_GATES.md) · 🇵🇭 [phi](../../../phi/docs/architecture/QUALITY_GATES.md) · 🇵🇱 [pl](../../../pl/docs/architecture/QUALITY_GATES.md) · 🇵🇹 [pt](../../../pt/docs/architecture/QUALITY_GATES.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/QUALITY_GATES.md) · 🇷🇴 [ro](../../../ro/docs/architecture/QUALITY_GATES.md) · 🇷🇺 [ru](../../../ru/docs/architecture/QUALITY_GATES.md) · 🇱🇰 [si](../../../si/docs/architecture/QUALITY_GATES.md) · 🇸🇰 [sk](../../../sk/docs/architecture/QUALITY_GATES.md) · 🇸🇮 [sl](../../../sl/docs/architecture/QUALITY_GATES.md) · 🇷🇸 [sr](../../../sr/docs/architecture/QUALITY_GATES.md) · 🇸🇪 [sv](../../../sv/docs/architecture/QUALITY_GATES.md) · 🇰🇪 [sw](../../../sw/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [ta](../../../ta/docs/architecture/QUALITY_GATES.md) · 🇮🇳 [te](../../../te/docs/architecture/QUALITY_GATES.md) · 🇹🇭 [th](../../../th/docs/architecture/QUALITY_GATES.md) · 🇹🇷 [tr](../../../tr/docs/architecture/QUALITY_GATES.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/QUALITY_GATES.md) · 🇵🇰 [ur](../../../ur/docs/architecture/QUALITY_GATES.md) · 🇺🇿 [uz](../../../uz/docs/architecture/QUALITY_GATES.md) · 🇻🇳 [vi](../../../vi/docs/architecture/QUALITY_GATES.md) · 🇳🇬 [yo](../../../yo/docs/architecture/QUALITY_GATES.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/QUALITY_GATES.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/QUALITY_GATES.md)

---

यो दस्तावेज OmniRoute का सबै CI गुणस्तर गेटहरूको आधिकारिक सन्दर्भ हो।
यसले प्रत्येक गेट, त्यसले के प्रमाणीकरण गर्छ, त्यो कुन CI job मा चल्छ, त्यसले
ratchet baseline वा pass/fail नीति प्रयोग गर्छ कि गर्दैन, र त्यसले build रोक्छ वा केवल सल्लाहकारी हो भन्ने वर्णन गर्छ।

छोटो सारांश र allowlist नीतिका लागि `AGENTS.md` को "Quality Gates & Ratchets" खण्ड
हेर्नुहोस्। यही प्रणालीको महत्त्वपूर्ण मूल्याङ्कन, परिपक्वता वर्गीकरण, र उपकरण-निरपेक्ष
पुनरावृत्ति योजनाका लागि
[गुणस्तर गेट प्लेबुक](../ops/QUALITY_GATE_PLAYBOOK.md) हेर्नुहोस्।

---

## गेट सूची र कार्यान्वयन प्रोफाइल

### उम्मेदवार भर्ना

CI र क्वालिटी गेट्स कार्यप्रवाहले प्रत्येक स्थिर निर्णय उत्सर्जन गर्दछ: `Gate / CI` र `Gate / Quality`। तिनीहरूको संस्करण भर्ना नीतिले प्रत्येक अपस्ट्रीम कार्यलाई आवश्यक वा सल्लाहकारको रूपमा गणना गर्दछ। एक लागू आवश्यक काम सफल हुनुपर्दछ: हराइरहेको, रद्द गरिएको, छोडिएको, पेन्डिङ र अज्ञात परिणामहरूले PASS स्थापना गर्न सक्दैन। वैध कागजात-मात्र वा क्याटलग-मात्र वर्गीकरणले कोड लेनलाई लागू नहुन सक्छ; कोड बिनाको PR त्यसपछि `test-doc-pinned` कार्य (सर्त `pr-without-code`) को सट्टामा तिर्नु पर्छ; ड्राफ्ट PR स्वीकृत उम्मेद्वार होइन। एक `hotfix` लेबल प्रमाण माफ गर्दैन।

दुबै कार्यप्रवाहले PRs main/release शाखाहरूमा कभर गर्दछ, `main` मा पुश, म्यानुअल डिस्प्याच र मर्ज-समूह घटनाहरू। पुश, डिस्प्याच र मर्ज-समूह पूर्ण चयन चलाउनुहोस्। `release/**` मा पुश गर्दा तिनीहरूलाई सुरु गर्दैन (2026-10-18): प्रत्येक परिवर्तनले पहिले नै यसको PR मा म्याट्रिक्स चलाएको छ र मर्ज गरिएको संयोजन रिलीज-ग्रीनको काम हो (`docs/ops/RUNNER_BOX.md` → होस्टेड लेन)। फोर्क्स र मर्ज समूहहरूले कामका लागि होस्टेड धावकहरू प्रयोग गर्छन् जसले अन्यथा स्व-होस्ट गरिएका धावकहरू चयन गर्छन्; रोलआउट गर्नु अघि पर्याप्त होस्ट गरिएको क्षमता प्रमाणित गरिनु पर्छ।

एक साधारण PR छिटो चयन चलाउँछ। भर्ना नीतिको `full-code` लेनहरू (प्याकेज आर्टिफ्याक्ट, Electron धुवाँ, Bun SQLite, इकोसिस्टम र प्रोटोकल क्लाइन्टहरू) केवल मर्जिफाइ क्यु ड्राफ्टमा वा पूर्ण रूपमा चल्छन्: `gh workflow run ci.yml --ref <branch>`। एकीकरण सुइट (`test-integration`, दुई शार्डहरू) ले 2026-11-28 मा ती लेनहरू छोड्यो र प्रत्येक तयार कोड PR मा चल्यो: जबकि यो ओम्नी-क्यु ब्याचमा मात्र चल्यो, एक PR जसले एकीकरण परीक्षण तोड्यो आफ्नै रूपमा हरियो र ब्याचमा रातो थियो।

ब्राउजर E2E (`test-e2e`, नौ शार्ड्स, सर्त `e2e-surface`) ले तिनीहरूलाई 2026-11-29 मा यही कारणले छोड्यो: #21442 ड्यासबोर्ड मोडल परिवर्तन गर्‍यो, E2E आफ्नै CI मा छोड्यो र ओम्नी-क्यु ब्याचमा स्पेस असफल भयो। पूर्ण रनले अझै पनि यसलाई परीक्षण-मात्र होइन कोडको साथ प्रत्येक भिन्नताको लागि चलाउँछ। एक तयार PR यसलाई चलाउँछ, र `Gate / CI` लाई आवश्यक पर्दछ, जब डिफले E2E सतहलाई छुन्छ; अन्य PRs यसलाई छोड्नुहोस्। सतह एक वर्गीकरण आउटपुट हो, `e2eSurface` ( `scripts/quality/classify-pr-changes.mjs` मा`touchesE2eSurface()` ), दुबै कामको `if` र भर्ना अवस्था द्वारा पढ्नुहोस्। यसले आधार टिपको शीर्षमा PR के परिवर्तन गर्छ भनेर पढ्छ: मर्जका फाइलहरूले यसको पहिलो अभिभावक (`scripts/quality/pr-merge-files.mjs`, `--e2e-surface-from` सँग पारित) विरुद्ध रन चेक आउट गर्दछ। अन्य झण्डाहरू `base.sha..head.sha` पढ्छन्, र यसको आधार पछाडिको PR मा पनि भिन्नताहरू सूचीबद्ध गर्दछ, उल्टो, शाखा बिन्दु पछि आधार के परिवर्तन भयो (#21344, 103 पछि: 8 विरुद्ध 333 फाइलहरू)। जब मर्ज कमिटको सूची पढ्न सकिँदैन, `e2eSurface` `true` हो। सतह:

- इन्टरफेस: `ui` परिवर्तन डोमेन (`src/app/(dashboard)/**` र `src/shared/components/**`), बाँकी `src/app/**` बिना `src/app/api/**` र रूट ह्यान्डलरहरू बिना (ड्यासबोर्ड बाहिरका पृष्ठहरू, लेआउटहरू, `globals.css`, त्रुटि पृष्ठहरू) र विक्रेता किट `packages/ui-kit/**`, प्रत्येक अवस्थामा तिनीहरूको परीक्षण र कागजातहरू बिना;
- प्रविष्टिहरू प्रत्येक पृष्ठ मार्फत जान्छ: `src/proxy.ts` र `src/server/authz/**` (authz पाइपलाइनले प्रत्येक पृष्ठमा पहुँचको निर्णय गर्दछ, `/login` समावेश गर्ने तरिका), `next.config.*`, `postcss.config.*`, `package-lock.json` ( `next`, `react` वा `@playwright/test` को बम्पले एप वा सुइटको आफ्नै धावक परिवर्तन गर्दछ), `src/i18n/request.ts` र `src/i18n/routeNamespaces.generated.json` बिना तिनीहरूको परीक्षण;
- सुइटको आफ्नै फाइलहरू: त्यहाँ `*.test.*` फाइलहरू बिना `tests/e2e/**` (`ecosystem`, `protocol-clients` र `system-failover` अन्य कार्यहरूसँग सम्बन्धित छन्; Playwright को `testMatch` `**/*.spec.ts` हो, त्यसैले तिनीहरूले आयात गर्ने चश्मा र तिनीहरूको छेउमा रहेका मोड्युलहरू के गणना हुन्छ), `playwright.config.*`, `scripts/quality/balance-e2e-shards.mjs` र `config/quality/e2e-timings.json` Playwright `scripts/dev/run-next-playwright.mjs` )।

उद्देश्यमा छोडियो, त्यसैले यस्तो PR ले omni-queue ब्याचमा पहिले E2E चश्मा पूरा गर्छ:

- `package.json` एक्लै: यसको स्क्रिप्टहरू प्रायः परिवर्तन हुन्छन् र एप परिवर्तन गर्दैनन् (निर्भरता बम्पले पनि `package-lock.json` परिवर्तन गर्दछ, जुन गणना गर्दछ);
- `public/**`: सर्भरले जस्तै स्थिर फाइलहरू सेवा गर्दछ;
- `src/i18n/messages/**`: catalog-only diff कोड होइन, त्यसैले E2E कामको आवश्यकता यसको लागि चल्दैन, र अनुवाद तरंग रिलीजसँग सम्बन्धित छ;
- साझा हुकहरू र ती मार्गहरू बाहिर भण्डारहरू: कुनै पनि मार्ग उपसर्गले तिनीहरूलाई आयात ग्राफ बिना सीमांकन गर्दैन;
- ब्याकएन्ड कोड: `src/app/api/**` र हरेक अर्को मार्ग ह्यान्डलर (`route.ts`, `.tsx`, `.js`, `.mjs`) `src/app/**` अन्तर्गत अन्यत्र, जस्तै `src/app/a2a/route.ts` र `src/app/healthz/route.ts`। `src/app/(dashboard)/**` अन्तर्गतको ह्यान्डलर `ui` डोमेनमा रहन्छ।

PRs जसले `Gate / CI` अघि नौ शार्डहरू तिर्नु पर्छ यस अवस्थादेखि, सतहमा PRs बाहेक:

- रिलीज PR to `main`, एक पटक यसले ड्राफ्ट छोडेपछि: यसको मर्ज कमिटले सम्पूर्ण चक्र बोक्छ;
- सिंक-ब्याक PRs ( अर्को `release/vX.Y.Z` मा`main` ) जसको मर्जले इन्टरफेस फाइल वा माथिको प्रविष्टिहरू मध्ये एक ल्याउँछ;
- `chore/derived-refresh` बाट रोबोट PR जब यो `config/quality/e2e-timings.json` परिवर्तन हुन्छ।

प्रत्येक JSON रसिदले चेक-आउट SHA, कार्यप्रवाह रन र प्रयास पहिचान गर्दछ। CLI ले checkout/event SHA बेमेललाई अस्वीकार गर्दछ। कार्यप्रवाह परीक्षणहरूले नीति सदस्यतालाई निर्णय कार्यको `needs` सूचीमा बाँध्न्छन् त्यसैले नयाँ वा हटाइएको लेन चुपचाप हराउन सक्दैन। रसिदहरूले तिनीहरूको आफ्नै कार्यप्रवाहलाई कभर गर्दछ, प्रकाशन, तैनाती, वा अवस्थित सल्लाहकार स्क्यानरको आन्तरिक। शाखा नियमहरूमा दुबै चेक नामहरू सक्रिय गर्नु छुट्टै प्रशासनिक परिवर्तन हो; यी कामहरू थप्नु आफैमा शाखाको सुरक्षा गर्दैन।

### लाम मर्ज गर्नुहोस्

> **2026-11-19: Mergify मर्ज कतार सेवानिवृत्त भएको छ** (मालिकको निर्णय)। `.mergify.yml` अब लाम परिभाषित गर्दैन र पुल अनुरोध मर्ज वा पुन: लेख्ने Mergify आदेशहरूलाई अस्वीकार गर्दछ। रिलिज PRs रिपोजिटरी नियमसेट अन्तर्गत हातले मर्ज गरिएको छ "सक्रिय रिलीजमा हरियो गेटहरू आवश्यक छ" (`Gate / CI` + `Gate / Quality`) omni-queue लाइभ मोडमा नचल्दासम्म, र त्यसपछि omni-queue मार्फत ( [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) )। तल वर्णन गरिएको Mergify ड्राफ्टहरूको कार्यप्रवाह ह्यान्डलिङ अझै `ci.yml` र `quality.yml` मा छ, तर कुनै पनि Mergify मस्यौदा अब खोलिएको छैन।

`queue` लेबलले PR लाई Mergify कतारमा पठाउँछ (`.mergify.yml`)। Mergify ले `mergify/merge-queue/` शाखामा ड्राफ्ट PR खोल्छ, CI त्यहाँ पूर्ण चयन चलाउँछ, र `Gate / CI`, `Gate / Quality` र `Merge integrity (changelog + generated skills)` पास हुँदा मूल PR मर्ज हुन्छ।

डेक्यु पछि, धक्काले सधैं PR अनुरोध गर्दैन। यसमा `@mergifyio queue` कमेन्ट गर्नुहोस्।

### PR title/body सम्पादन र पुन: लक्ष्यहरू

`ci.yml`, `quality.yml` र `api-route-typecheck.yml` `pull_request` `edited` घटना सुन्नुहोस्, जुन GitHub दुई फरक चीजहरूको लागि पठाउँछ:

- **आधार परिवर्तन** (एक पुन: लक्ष्य, प्रत्येक रिलीज-फ्रिजमा जस्तै)। कार्यक्रमले `changes.base` लिन्छ। रनले आफ्नो नयाँ आधारमा हेडलाई ठ्याक्कै `synchronize` जस्तै, साझा समरूपी समूहमा प्रमाणित गर्दछ, त्यसैले यसले पुरानो आधारमा बासी रन रद्द गर्दछ।
- **शीर्षक वा शरीर सम्पादन** (`changes.title` वा `changes.body`, कुनै `changes.base`)। बटहरूले प्रति पुल अनुरोध धेरै बनाउँछन्: Mergify ले यसको ड्राफ्टमा आफ्नो लाइन सारांश लेख्छ, यसको सारांश CodeRabbit, Blacksmith एप यसको फुटर। यस्तो दौडले यसको आफ्नै समवर्ती समूह (`-metadata-edit-<run_id>`) लिन्छ, त्यसैले यसले एउटै टाउकोमा वास्तविक दौड रद्द गर्न सक्दैन, र प्रत्येक काम छोडिएको छ, `Merge integrity` समावेश छ। रन `skipped` समाप्त हुन्छ।

एक `edited` घटना जसले नाम परिवर्तन गर्दैन सबै चलाउँछ।

छाडिएको कार्यलाई यसको मूल्याङ्कन नगरिएको `name:` अभिव्यक्तिद्वारा नाम दिइएको छ, त्यसैले उपभोक्ताले नाम (`Gate / CI`, `Gate / Quality`, `Merge integrity (changelog + generated skills)`, `API Route Typecheck`) द्वारा पढेको जाँचको प्रत्येक कार्यको अभिव्यक्ति नाम हुन्छ। सम्पादन रनको छाडिएको कार्यले आवश्यक नाम लिँदैन, र वास्तविक रनको जाँच शाखा नियमहरू, मर्जिफाइ र ओम्नी-क्युको लागि त्यो नामको सबैभन्दा नयाँ रहन्छ। आवश्यक नामको साथ स्किप गरिएको चेकलाई शाखा नियमहरूमा पारित गरिएको र मर्जिफाइमा असफल भएको रूपमा पढिनेछ, जसले #18961 एक (2026-11-04) मा पङ्क्तिबद्ध गर्यो। omni-queue ले `skipped` ले त्यो टाउको ( [`docs/ops/OMNI_QUEUE.md`](../ops/OMNI_QUEUE.md#the-prs-own-gates-prchecksrequired) ) मा भएको वास्तविक रनलाई ओभरसेड गर्ने रन हुन दिँदैन। सम्झौता `tests/unit/ci-mergify-candidate.test.mjs` र `tests/unit/merge-queue/workflows.test.mjs` द्वारा पिन गरिएको छ।

### स्वीकृति रिड्यूसरमा प्रमाण राखिएको छ

`scripts/quality/validate-release-acceptance.mjs` आपूर्ति योजना र यसको प्रकटीकरण घटाउँछ; यो योजनाले पूर्ण विमोचन पाइपलाइनलाई समेट्छ भनेर स्थापित गर्दैन। यसको रिपोर्टहरूले स्पष्ट रूपमा `releaseAcceptance: false` सेट गर्दछ, त्यो योजना `VERIFIED` भए पनि। `release-acceptance.yml` कार्यप्रवाहले अझै पनि छाया फिक्स्चरहरू प्रयोग गर्दछ, वास्तविक निर्माण, प्याकेज, बुट वा पदोन्नति रसिदहरू होइन।

CLI राखिएको प्रमाण प्रमाणित गर्न `--evidence-root` आवश्यक छ। फाइलहरू `<evidence-root>/<artifact_id>/<member>` को रूपमा समाधान गरिन्छ र SHA-256 को रूपमा ह्यास गरिन्छ। प्रमाण बिनाको PASS रेकर्ड, हराइरहेको वा परिवर्तन गरिएको फाइल, असुरक्षित मार्ग वा सिमलिङ्कले प्रमाणीकरणलाई रोक्छ। छुटेका फाइलहरू खाली सफल लगहरूसँग बराबर छैनन्। अवस्थित SHA/run/attempt जाँचहरू स्वतन्त्र रहन्छन्: मिल्दो बाइटहरूले बासी रसिदलाई बचाउन सक्दैन। फाइल अखण्डता कार्यान्वयन प्रामाणिकता वा कलाकृति पदोन्नति को प्रमाण होइन।

### स्थिर स्क्यान सूची

संस्करण गरिएको npm-alias सूची र स्थिर-स्क्यान सदस्यता `config/quality/gate-manifest.json` मा लाइभ छ। `package.json` विरुद्ध लिपि नामहरू र सही आदेशहरू प्रमाणित गर्न `npm run check:gate-manifest` चलाउनुहोस्; थप, हटाउने र कमाण्ड ड्रिफ्टले CI मा स्थानीय हुक र परिवर्तन-वर्गीकरण कार्यहरू दुवै असफल हुन्छ। उपनाम कार्यप्रवाह कार्य, म्याट्रिक्स उदाहरण वा परीक्षण केस होइन: यी गणनाहरू आदानप्रदान योग्यको रूपमा प्रस्तुत गरिनु हुँदैन।

तिनीहरूलाई कार्यान्वयन नगरी चयन गरिएका उपनामहरू निरीक्षण गर्न `npm run quality:scan -- --list` वा `npm run quality:scan:fast -- --list` प्रयोग गर्नुहोस्। धावकले npm प्रविष्टि बिन्दुलाई आह्वान गर्दछ, त्यसैले यसको रनटाइम (जहाँ कन्फिगर गरिएको Bun सहित) सुरक्षित हुन्छ। म्यानिफेस्ट रेकर्डहरू उपनामहरू ती प्रोफाइलहरू बाहिर छुट्टै बोलाइएको रूपमा, र मर्मत आदेशहरू पढ्न-मात्र स्क्यान प्रोफाइलहरूमा निषेधित छन्।

यी प्रोफाइलहरूले स्थिर स्क्यान मात्र कभर गर्दछ। तिनीहरूले उत्पादन परीक्षण, कभरेज, प्याकेजिङ्ग, बाह्य जाँच वा उम्मेद्वारको पूर्ण रिलीज स्वीकृति प्रमाणित गर्दैनन्। कार्यप्रवाह प्रवेशले लिङ्क गरिएको `config/quality/admission-policy.json` र `scripts/quality/admission-verdict.mjs` प्रयोग गर्दछ। रिलीज-पर्यवेक्षक प्रोफाइलहरू अलग रहन्छन्; तिनीहरूको लागू चेक र रसिदहरू स्वतन्त्र रूपमा निरीक्षण गर्नुहोस्। पूर्ण पर्यवेक्षकको स्थिर आदेशहरू `config/quality/release-green-static-profile.json` मा घोषित गरिन्छ, `audit:deps`, उत्परिवर्तन-परीक्षण चयन र अनुवाद जाँचहरू सहित। लोडरले package.json र मोडेल गरिएको CI/Quality घोषणाहरू विरुद्ध npm आदेशहरू मान्य गर्दछ; यसले तर्कको रूपमा शेल टोकनहरू कार्यान्वयन गर्नुको सट्टा बहावलाई अस्वीकार गर्दछ। आवश्यक स्क्यानर SKIP/INCOMPLETE आउटपुटले PASS स्थापना गर्न सक्दैन। प्रोफाइलले यसको बाह्य बहिष्करणहरू रेकर्ड गर्दछ र होस्ट गरिएको कभरेज, परीक्षण म्याट्रिक्स, प्याकेज वा तैनाती प्रमाणहरू प्रतिस्थापन गर्दैन। तलको गद्य सूची एउटा सन्दर्भ हो, गेट वास्तवमा दौडिएको प्रमाण होइन।

लिपिहरू `scripts/check/` (नीति गेट्स) र `scripts/quality/` (रचेट इन्जिन) अन्तर्गत रहन्छन्। सत्यको CI स्रोत `.github/workflows/ci.yml` हो।

### PR द्रुत मार्ग (`quality.yml`) जारी गर्नुहोस्

`.github/workflows/quality.yml` main/release PRs मा CI पूरक बनाउँछ, `main` मा धकेल्छ, प्रेषण र समूहहरू मर्ज गर्दछ। PRs पथ-फिल्टर गरिएको द्रुत जाँचहरू प्रयोग गर्दछ। स्थायी रूपमा असक्षम डुप्लिकेट निर्माण हटाइयो; वास्तविक build/package/boot चेकहरू CI मा रहन्छ। एकाइ सुइट र vitest CI (`Unit Tests (N/16)` र `Vitest`) मा मात्र चल्छ।

| जागिर                                            | स्कोप                                                                                                                      | अवरुद्ध गर्दै     |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `Docs Gates (fast-path)`                         | Docs/code PRs; API कागजात refs र कागजात-सबै                                                                                | हो                |
| `Fast Quality Gates`                             | कोड PRs; स्थिर जाँचहरू कुनै ci.yml काम चल्दैन, नयाँ-कोड र्याचेटहरू, TS7 र्याचेट, बिर्सिएका भाइबहिनी परीक्षणहरू (सल्लाहकार) | हो                |
| `Impacted unit tests (TIA shadow)`               | कोड PRs; एकाइले परिवर्तन प्रभावहरूको परीक्षण गर्दछ, #8084 ( `Gate / Quality` बाहिर) को प्रमाणको रूपमा।                     | छैन               |
| `Merge integrity (changelog + generated skills)` | गैर-ड्राफ्ट PRs; changelog र उत्पन्न कौशल सिंक                                                                             | हो, फोर्कहरू सहित |

#### बिर्सिएको भाइबहिनी परीक्षण रिपोर्ट

`npm run check:forgotten-sibling-tests` `Fast Quality Gates` को सल्लाहकार चरणको रूपमा चल्छ र परीक्षण-प्रभाव नक्सा पछाडि आयात समाधानकर्ता पुन: प्रयोग गर्दछ। प्रत्येक परिवर्तन गरिएको उत्पादन मोड्युलको लागि, यसले निर्धारक `changed module/symbol -> static consumer -> candidate sibling test` चेनहरू रिपोर्ट गर्दछ जब उम्मेद्वार परीक्षण पुल-अनुरोध भिन्नताबाट अनुपस्थित हुन्छ। मार्कडाउन सारांश र JSON नतिजा कुनै पनि अवरुद्ध रोलआउट अघि क्यालिब्रेसनको लागि `forgotten-sibling-tests` कार्यप्रवाह कलाकृतिको रूपमा राखिएको छ।

ब्यारेल पुन: निर्यात र गतिशील आयात मात्र संकल्प निदान हो; तिनीहरूले कहिल्यै अवरोध खोज सिर्जना गर्दैनन्। समीक्षा गरिएका अपवादहरू `config/quality/forgotten-sibling-allowlist.json` मा लाइभ छन्। प्रत्येक प्रविष्टिले उपभोक्ता र उम्मेद्वार परीक्षणको नाम दिनु पर्छ, एक विशिष्ट तर्क दिनुहोस्, र GitHub मुद्दा वा पुल अनुरोध लिङ्क गर्नुहोस्। विकृत प्रविष्टिहरू असफल बन्द। अपवादहरूले मेटाइएको उम्मेद्वार परीक्षण वा `.skip`/`.todo` थप्ने भिन्नतालाई दबाउन सक्दैन; दाबी कमजोर र अन्य मास्किङ स्वतन्त्र रूपमा अवरुद्ध `check:test-masking` गेटको स्वामित्वमा रहन्छ।

### काम: `lint`

स्वीकृत PRs मा `main` वा `release/**` मा कोड परिवर्तनहरूको लागि चल्छ। ब्लकहरू विफलतामा मर्ज हुन्छन्।

| लिपि (`npm run ...`)              | प्रमाणीकरण गर्दछ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | अवरुद्ध गर्दै                          |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `check:node-runtime`              | Node.js संस्करण समर्थित दायरा भित्र छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | हो                                     |
| `check:cycles`                    | सबै `src/` + `open-sse/` (AST-आधारित, tsconfig `paths` समाधान गरिएको) मा सर्कुलर आयातहरू। कुनै पनि चक्र अवस्थित हुँदा Bare 1 बाट बाहिर निस्कन्छ ( #15281 देखि असफल बन्द) र SCCs लाई सूचीबद्ध गर्दछ। `check:cycles:ratchet` (के CI चल्छ) ब्लक हुन्छ जब गणना `quality-baseline.json` — हाल 14, `direction: down` मा `metrics.cycles` छत नाघेको छ, त्यसैले यो मात्र खस्न सक्छ (#15159 G-01/G-02)                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | हो (रैचेट)                             |
| `check:boundary`                  | `open-sse → src` युग्मन: एपमा इन्जिनबाट फाइल-टु-फाइल आयातहरू (`scripts/quality/measure-boundary.mjs`; किनारा सूची v4 core/module-split remediation ब्याकलग हो)। Bare = सल्लाहकार रिपोर्ट ( `quality:boundary` जस्तै)। `check:boundary:ratchet` (के CI चल्छ, `quality.yml` फास्ट-गेट्स र्याचेट लुपमा पनि) ब्लक हुन्छ जब गणना `quality-baseline.json` — मा `metrics.boundaryOpenSseToSrc` छत नापेको 771 मा `direction: down`; `--update` मात्र यसलाई कम गर्छ; PRs मा आधार-सापेक्ष (`--base-ref`, तल हेर्नुहोस्)                                                                                                                                                                                                                                                                                                                                                        | हो (रैचेट)                             |
| `check:route-validation:t06`      | Zod योजनाहरू सबै मार्गहरूमा उपस्थित छन् (टियर 6 नीति)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | हो                                     |
| `check:any-budget:t11`            | `@ts-expect-error // any` गणना बजेट भन्दा बढी छैन (टियर 11 catraca)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | हो                                     |
| `check:provider-consistency`      | `providers.ts` मा प्रत्येक प्रदायकसँग `providerRegistry.ts` मा मिल्दो प्रविष्टि छ (र यसको विपरीत, अनुमति सूची भित्र)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | हो                                     |
| `check:model-lifecycle`           | तीनवटा ह्यान्ड-मेन्टेन राउटिङ तालिकाहरू चेक-इन गरिएको लाइफसायकल स्न्यापसट (#11503) सँग एकरूप रहन्छन् : `FITNESS_TABLE` (`taskFitness.ts`) `REGISTRY` ले रुट गर्न सक्ने कुनै रिटायर आइडी स्कोर गर्दैन; प्रत्येक `BUILT_IN_ALIASES` लक्ष्य `REGISTRY` मा उपस्थित छ र रिटायर-आईडी स्न्यापसटबाट अनुपस्थित छ; `REGISTRY` मा रहेको प्रत्येक सेवानिवृत्त आईडी `allowedRetiredInCatalog` मा फर्वार्ड वा सूचीबद्ध गरिएको छ; र त्यो स्न्यापसटमा कुनै `DEFAULT_DEGRADATION_MAP` स्रोत वा लक्ष्य रिटायर भएको देखिँदैन। यसले प्रमाणित गर्दैन कि मोडेल हाल लाइभ अपस्ट्रीम द्वारा सेवा गरिएको छ। अफलाइन — `config/quality/model-lifecycle.json` विरुद्ध तुलना गर्दछ, `npm run quality:refresh-model-lifecycle` (नेटवर्क; CI मा तार नभएको) सँग हातले ताजा गरिएको। `allowedRetiredInCatalog` एक बर्न-डाउन र्याचेट हो: ट्र्याकिङ मुद्दाको साथ मात्र प्रविष्टि थप्नुहोस्।               | हो                                     |
| `check:fetch-targets`             | ग्राहक-साइड `src/` मा प्रत्येक `fetch("/api/...")` वास्तविक `route.ts` मा समाधान गर्दछ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | हो                                     |
| `check:deps`                      | सबै `npm install` -able deps रेपोमा प्रत्येक `package.json` मा `dependency-allowlist.json` मा छन्; नयाँ अनपिन वा स्लोप्सक्वाटेड प्याकेजहरू झण्डा लगाइयो                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | हो                                     |
| `audit:deps`                      | सबै पाँच स्वतन्त्र लकफाइलहरूको npm अडिट (रूट, Electron, OpenCode प्लगइनहरू v1/v2 र प्रदायक)। उच्च र आलोचनात्मक सल्लाहहरूले ती जराहरूको `package.json` वा `package-lock.json` परिवर्तन गर्ने पुल अनुरोधलाई रोक्छ, र प्रत्येक गैर-PR रन (रातको रिलिज-ग्रीन बेस-रातो खुल्छ); अन्य पुल अनुरोधहरूले चेतावनी पाउँछन्। समीक्षा गरिएको, `config/quality/dependency-audit-exceptions.json` ( `check:vuln-ratchet` सँग साझेदारी गरिएको) मा म्याद समाप्त हुने अपवादहरूले dev-मात्र प्याकेजको सूचीबद्ध, गैर-महत्वपूर्ण सल्लाहहरू समावेश गर्न सक्छ; तल "निर्भरता सल्लाह अपवाद" हेर्नुहोस्। हराइरहेको वा असफल अडिटहरू INCOMPLETE र ब्लक हुन्। प्रति-स्कोप लक ह्यास र रिपोर्टहरू राखिएका छन्।                                                                                                                                                                                       | हो                                     |
| `check:lockfile`                  | प्रत्येक ट्र्याक गरिएको `package-lock.json` (रूट, Electron र OpenCode प्याकेजहरू) को पूर्णता — https रजिस्ट्री, पूर्णता ह्यासहरू, कुनै होस्ट ओभरराइडहरू छैनन्।                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | हो                                     |
| `check:licenses`                  | उत्पादन निर्भरताहरूको लागिSPDX लाइसेन्स अनुमति सूची                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | हो                                     |
| `check:tracked-artifacts`         | कुनै निर्माण कलाकृतिहरू / प्रतिबद्ध `node_modules` सिमलिङ्कहरू छैनन् (हस्की प्रि-कमिटमा पनि चल्छ; पूर्व-पुश जानाजानी हल्का — #6716 हो)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | हो                                     |
| `check:ai-attribution`            | PR कमिट, शीर्षक वा बडी — हार्ड नियम #16 मा कुनै AI/bot `Co-Authored-By` ट्रेलर वा AI-जेनेरेसन फुटर छैन `commit-msg` PR→ `release/**` — को लागि `quality.yml` फास्ट-गेट्स लुपमा घटना पेलोड पढ्छ, no-op off PRs — -PR र in `ci.yml` PR→; मानव सह `main` लेखकहरूलाई पनि अनुमति दिइएको छ #14436                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `check:vitest-exclusions`         | प्रत्येक Vitest बहिष्करणले ट्र्याकिङ समस्याको नाम दिन्छ र `config/quality/vitest-exclusions.json` (#13204) मा देखिन्छ।                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | हो                                     |
| `check:file-size`                 | स्रोत फाइलहरू (`.ts`/`.tsx` in `src/`, `open-sse/`, `electron/`, `bin/`) `cap` भित्र र परीक्षण फाइलहरू (`*.test.ts(x)`) `testCap` भित्र रहन्छन् ; `file-size-baseline.json` (`frozen` / `testFrozen`) मा फ्रिज गरिएका फाइलहरू तिनीहरूको रेकर्ड गरिएको आकारभन्दा अघि बढ्नु हुँदैन।                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | हो                                     |
| `check:error-helper`              | executors/handlers मा त्रुटि प्रतिक्रियाहरू `buildErrorBody()` / `sanitizeErrorMessage()` प्रयोग गर्दछ (हार्ड नियम #12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | हो                                     |
| `check:migration-numbering`       | माइग्रेसन फाइल नामहरू: पुरानो `001`-`241` शृङ्खला जमेको छ र नयाँ फाइलहरू `YYYYMMDDHHMMSS_<description>.sql` छन्। PR आधारको विरुद्धमा यसले हटाइएको माइग्रेसन, अनुकूलता प्रविष्टि बिना पुन: नामाकरण गरिएको, र अन्तिम स्कीमा कम्युट नगर्ने आउट-अफ-अर्डर वा सम्पादन गरिएको अस्वीकार गर्दछ। हस्की प्रि-कमिट हुकमा पनि चल्छ जब कमिटले फाइललाई `src/lib/db/migrations/` अन्तर्गत राख्छ (नाम, डुप्लिकेट र फ्रिज गरिएको श्रृंखला मात्र; आधारसँगको तुलना CI — #20578 मा रहन्छ)                                                                                                                                                                                                                                                                                                                                                                                                 |
| `check:public-creds`              | `publicCreds.ts` बाहिर कुनै शाब्दिक OAuth `client_id`/`client_secret` वा फायरबेस वेब कुञ्जीहरू छैनन् (हार्ड नियम #11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | हो                                     |
| `check:db-rules`                  | `src/lib/db/` मोड्युल बाहिर कुनै कच्चा SQL छैन; `localDb.ts` बाट ब्यारेल-आयात छैन (हार्ड नियम #2/#5)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | हो                                     |
| `check:known-symbols`             | प्रदायक निष्पादकहरू, राउटिंग रणनीतिहरू, र तिनीहरूको प्रेषण तालिकाहरूमा दर्ता गरिएका अनुवादकहरू डिस्क — कुनै अनाथ वा अघोषित प्रतीकहरूमा फाइलहरूसँग मेल खाँदैनन्।                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | हो                                     |
| `check:route-guard-membership`    | प्रत्येक मार्ग जसले बाल प्रक्रियालाई जन्म दिन्छ `isLocalOnlyPath()` (कठोर नियम #15/#17) द्वारा वर्गीकृत गरिन्छ।                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | हो                                     |
| `check:test-discovery`            | रेपोमा प्रत्येक `*.test.ts` / `*.spec.ts` फाइल कम्तिमा एक परीक्षण धावक द्वारा सङ्कलन गरिन्छ (ratchet: `test-discovery-baseline.json` मा अनाथ सूची मात्र संकुचित हुन सक्छ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | हो                                     |
| `check:test-tla-order`            | `tests/unit` अन्तर्गत कुनै `node:test` फाइलले परीक्षण दर्ता गर्दैन, शीर्ष-स्तर `await` मा हिट गर्छ, त्यसपछि थप दर्ता गर्दछ (#18045; ratchet: `test-tla-order-allowlist.json` मात्र संकुचित हुन सक्छ)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | हो                                     |
| `check:agent-skills-sync`         | उत्पन्न एजेन्ट-कौशल कलाकृतिहरू तिनीहरूको स्रोत सूचीसँग मेल खान्छ (कुनै बहाव छैन)। रिलीज मोडले हरेक कौशल जाँच गर्दछ; एक सुविधा PR (`pr` मोड) ले केवल सीपहरू जाँच गर्दछ जसको उत्पन्न पाठ यसले — सम्पादन गर्दछ [उत्पन्न फाइलहरू र व्युत्पन्न आधार रेखाहरू](#generated-files-and-derived-baselines-written-at-release) हेर्नुहोस्                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `check:provider-asset-provenance` | प्रदायक logos/assets ले रेकर्ड गरिएको प्रोभेन्स प्रविष्टि बोक्छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `lint:json`                       | JSON कन्फिगरेसन फाइलहरू पार्स र repo lint नियमहरू सन्तुष्ट                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `typecheck:core`                  | त्रुटि बिनाTypeScript संकलन (सल्लाहकारी चेतावनी मात्र)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | हो                                     |
| `typecheck:noimplicit:core`       | कडा `noImplicitAny` — अग्रगामी; धेरै पूर्व-अवस्थित कल साइटहरूलाई अझै एनोटेसनहरू चाहिन्छ                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | **सल्लाह** (`continue-on-error: true`) |
| `check:dashboard-typecheck`       | `tsc` scoped to `src/app/(dashboard)/**` (#7033) — `typecheck:core` को क्युरेट गरिएको 27-फाइल अनुमति सूचीमा कुनै पनि ड्यासबोर्ड TSX समावेश छैन, र `next build` यसलाई कहिले पनि टाइप-जाँच गर्दैन (`next.config.mjs` सेट गर्दछ `ignoreBuildErrors: true`), त्यसैले अनाथ-पहिचानकर्ता रिग्रेसनहरू त्यहाँ (#6625/#6909CI. फ्रिज गरिएको per-file/per-TS-code गणना आधार रेखा (`config/quality/dashboard-typecheck-baseline.json`, `check:known-symbols` जस्तै बासी-प्रवर्तन ढाँचा ) NEW — गेट असफल हुन्छन्; पूर्व-अवस्थित त्रुटि फिक्स हुँदा `--update` सँग र्याचेट डाउन।                                                                                                                                                                                                                                                                                                   | हो                                     |
| `check:build-typecheck`           | `tsconfig.build.json` (`src`, `open-sse`, `packages`, `bin`, `scripts`, `electron/**/*.d.ts`), सतह `typecheck:core` को 27-फाइल अनुमति सूची र ड्यासबोर्ड गेटले कभर गर्दैन। `config/quality/build-typecheck-baseline.json` विरुद्ध भिन्नता; नयाँ वा बढेको प्रति-(फाइल, कोड) गणना असफल हुन्छ, कम गणनाले तपाईंलाई र्याचेट गर्न सोध्छ। रनमा `--force-regressions` पास नभएसम्म नयाँ वा उठाइएको जोडी समावेश हुँदा `--update` अस्वीकार गर्दछ, र `--force-nocheck` पास नभएसम्म नयाँ मौन फाइल अस्वीकार गर्दछ, त्यसैले हरियो प्राप्त गर्न आधाररेखा फराकिलो बनाउन र स्थायी मौन प्रदान गर्नु दुई छुट्टै जानाजानी कार्यहरू हुन्। एक खाली `--force` अस्वीकार गरिएको छ। `config/quality/ts-nocheck-baseline.json` बिरूद्ध `@ts-nocheck` को लागि निर्माण स्कोप पनि स्क्यान गर्दछ, किनकि यसलाई प्रयोग गर्ने फाइलले कुनै पनि निदान रिपोर्ट गर्दैन र अन्यथा प्रत्येक गेटमा अदृश्य हुनेछ। | हो                                     |

#### दुई टाइपचेक कार्यक्रमहरू फरक जवाफ दिन्छन्

`typecheck:core` र `check:build-typecheck` विभिन्न विकल्पहरू अन्तर्गत विभिन्न कार्यक्रमहरू कम्पाइल गर्दछ, र एउटै फाइल एउटामा सफा र अर्कोमा त्रुटिहरूले भरिएको हुन सक्छ।

`tsconfig.build.json` `"strict": false` सेट गर्छ, त्यसैले `noImplicitAny` बन्द छ। कोर कन्फिगरेसनले कडा विकल्पहरूको साथ क्युरेट गरिएको 27-फाइल अनुमति सूची कम्पाइल गर्छ र प्रत्येक प्रविष्टिको आयात ग्राफलाई पछ्याउँछ, त्यसैले निर्माण कार्यक्रममा कहिल्यै नदेखिने फाइलहरू अझै पनि त्यहाँ जाँच गरिन्छ।

फाइल टाइप गरिएको छ कि छैन भनेर निर्णय गर्दा परिणाम महत्त्वपूर्ण छ:** `check:build-typecheck` अन्तर्गत शून्य निदानको मतलब शून्य होइन** । 26 फाइलहरूबाट `@ts-nocheck` स्ट्रिप गर्दा तिनीहरूमध्ये 23 निर्माण कार्यक्रममा सफा देखियो; ती मध्ये सोह्र 120 निहित - कडा एक मा कुनै त्रुटिहरू देखा पर्यो। फाइल सफा गर्नु अघि दुवै जाँच गर्नुहोस्।

### काम: `quality-gate`

`lint` पछि चल्छ (यसले लिन्ट कार्यको ESLint रिपोर्ट पढ्छ), एकाई शार्ड र `test-coverage` सँग समानान्तरमा: यसले कभरेजको लागि पर्खदैन। ब्लकहरू विफलतामा मर्ज हुन्छन्।

| लिपि                         | प्रमाणीकरण गर्दछ                                                                                                                                                | अवरुद्ध गर्दै          |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| `quality:collect`            | `quality-metrics.json` उत्सर्जन गर्दछ (ESLint warning/error lint कार्यको रिपोर्टबाट गणना गर्दछ, OpenAPI र i18n UI कभरेज; यस काममा कुनै कभरेज रिपोर्ट छैन)       | हो (रैचेटको अपस्ट्रीम) |
| `quality:ratchet`            | `quality-baseline.json` मा `coverage.*` बाहेक प्रत्येक मेट्रिक रिग्रेस गरिएको छैन (`--allow-missing --except coverage.`; ESLint चेतावनी ≤ आधार रेखा)            | हो                     |
| `check:duplication`          | कोड नक्कल (jscpd@4) `quality-baseline.json` मा आधारभूत भन्दा बढी छैन                                                                                            | हो                     |
| `check:complexity`           | फाइल-स्तर चक्रीय जटिलता क्याप (कोर ESLint `complexity` + `max-lines-per-function`) भन्दा बढी हुँदैन                                                             | हो                     |
| `check:cognitive-complexity` | संज्ञानात्मक जटिलता र्याचेट (`eslint-plugin-sonarjs`) — अलग ESLint पास; CI रन दुबैलाई एकल `check:complexity-ratchets` चरणको रूपमा मर्ज गरियो                    | हो                     |
| `check:dead-code`            | प्रयोग नगरिएको निर्यात / फाइलहरू र्याचेट (निप) आधार रेखा बनाम रिग्रेस गर्दैन                                                                                    | हो                     |
| `check:compression-budget`   | कम्प्रेसन बेन्चमार्क बजेट — प्रति-इन्जिन टोकन-बचत फ्लोरहरू रिग्रेस हुनु हुँदैन                                                                                  | हो                     |
| `check:type-coverage`        | प्रतिशत-टाइप गरिएको र्याचेट (`type-coverage`) रिग्रेस गर्दैन; ठूलो मात्रामा `typecheck:noimplicit:core` सब्सम गर्दछ                                             | हो                     |
| `check:codeql-ratchet`       | खुला CodeQL अलर्ट गणना रिग्रेस गर्दैन ( `gh api` मार्फत पढिन्छ; टोकन बिना ग्रेसफुल स्किप) — रिफ्रेस क्याडेन्स र म्यानुअल ट्रिगर: तल "CodeQL ratchet" हेर्नुहोस् | हो                     |
| `check:type-scale-ratchet`   | किट प्रकार स्केल: 12 px मुनिको आकार र `src/` मा `font-bold` मात्र तल जान्छ (`typeScaleSubFloorSizes`, `typeScaleFontBold`); पूर्व प्रतिबद्धता हुकमा पनि         | हो                     |

#### कभरेज र्याचेट `test-coverage` मा चल्छ

`quality-baseline.json` को `coverage.*` मेट्रिक्स `quality-gate` मा न्याय गरिदैन। `test-coverage` कार्य ("कभरेज") ले मर्ज गरिएको रिपोर्ट (`coverage/coverage-summary.json`):

```bash
node scripts/quality/collect-metrics.mjs --only coverage.
node scripts/quality/check-quality-ratchet.mjs --only coverage. --summary coverage/coverage-ratchet.md
node scripts/quality/check-quality-ratchet.mjs --only coverage. --require-tighten
```

- `--only <prefix>` मेट्रिक्स राख्छ जसको नाम उपसर्गबाट सुरु हुन्छ, `--except <prefix>` प्रत्येक अन्य मेट्रिक (`scripts/quality/lib/metric-filter.mjs`) राख्छ। `--only coverage.` साथ कलेक्टरले कभरेज सारांश पढ्छ र अरू केहि छैन: कुनै ESLint हिँड्ने छैन र lint आर्टिफ्याक्ट छैन, त्यसैले `test-coverage` `lint` मा निर्भर गर्दैन।
- `test-coverage` मा दौड कडा छ: यसमा कुनै `--allow-missing` छैन, त्यसैले आधार रेखाको `coverage.*` मेट्रिक जुन रिपोर्टमा छैन त्यो काम असफल हुन्छ। कुनै आधार रेखा मेट्रिक चयन नगर्ने फिल्टर (उपसर्गमा टाइपो) शून्य मेट्रिक्सको साथ पास गर्नुको सट्टा २ बाट बाहिर निस्कन्छ।
- आधाररेखाको प्रत्येक मेट्रिकलाई दुई कार्यहरू मध्ये एकद्वारा न्याय गरिन्छ; `tests/unit/build/quality-ratchet-coverage-split.test.mjs` आधार रेखा र `ci.yml` पढ्छ र दुई स्लाइसहरू ओभरल्याप गर्दा वा मेट्रिक बाहिर छोड्दा असफल हुन्छ।

किन विभाजन: `quality-gate` कभरेज सारांश पढ्नको लागि `test-coverage` लाई मात्र पर्खिन्थ्यो, जसले सम्पूर्ण कार्यलाई CI महत्वपूर्ण मार्गको अन्त्यमा राख्छ, र यसको `--allow-missing` अनुपस्थित कभरेज रिपोर्टलाई स्किप कभरेज र्याचेटमा परिणत गर्‍यो। निर्धारणवादी र्याचेटहरू अब एकाइ शार्डहरू वा कभरेज कार्यमा जे भए पनि चलाउँछन्। कभरेज रिग्रेसनले `test-coverage` कार्यलाई असफल पार्छ ("कभरेज" जाँच गर्नुहोस्), अब "गुणवत्ता र्याचेट" हुँदैन।

#### एकाइ कभरेज: प्रति शार्ड मर्ज

प्रत्येक `test-unit` शार्डले आफ्नै कच्चा V8 कभरेजलाई फोल्ड गर्दछ, र `test-coverage` निर्णय गर्ने रिपोर्टमा 16 परिणामहरू फोल्ड गर्दछ। प्रत्येक घटनामा (एक पुल अनुरोध, एक धक्का, एक ओम्नी-क्यु उम्मेद्वार, `merge_group`, एक प्रेषण):

- प्रत्येक शर्डले कच्चा V8 कभरेजको साथ सुइट चलाउँछ, यसलाई (`prepare-v8-coverage.mjs pack`), छाप लगाइएको कलाकृतिलाई एक आंशिक कुलमा फोल्ड गर्दछ (`prepare-v8-coverage.mjs merge-shard`, प्रवेश, प्रमाणिकरण र फोल्ड `prepare` प्रयोगहरू सहित) र यसलाई `coverage-partial-<attempt>-<shard>` को रूपमा अपलोड गर्दछ। आंशिकले सील गरिएको कच्चा म्यानिफेस्ट बोक्छ जुन यसलाई (`pack-manifest.json`, बाइटको लागि बाइट) बाट फोल्ड गरिएको थियो। हरियो शार्डले अरू केही अपलोड गर्दैन; रातो शार्डले अझै पनि यसको कच्चा फाइलहरू `failed-unit-coverage-<attempt>-<shard>` को रूपमा अपलोड गर्दछ;
- `test-coverage` प्रत्येक शार्डको उत्पादकलाई `select-v8-coverage.mjs <receipt> 16 partial` सँग छान्छ (शार्डको पछिल्लो प्रयास सफल, यसको प्याकेजिङ्ग, मर्ज र अपलोड चरणहरू पूरा भयो: कच्चा कलाकृतिहरूले पालना गरेको नियम, यसको आफ्नै रसिद नीति `v8-shard-partial-provenance-v1` अन्तर्गत), ती 16 वटा अंशहरूलाई आर्टिफ्याक्ट आईडीद्वारा डाउनलोड गर्छ, तिनीहरूलाई फोल्ड गर्दछ र पुरानो रिपोर्टहरू (`prepare-v8-coverage.mjs combine`)। कभरेज र्याचेट माथि।

यो बन्द असफल हुन्छ। `combine` c8 चल्नु अघि काम रोक्छ जब एक आंशिक हराइरहेको छ, अर्को प्रयासको हो, चलाउन वा उम्मेदवारको हो, परिवर्तन गरिएको थियो (यसको प्याक गरिएको वा कच्चा ह्यास), आंशिकको नाम अन्तर्गत कच्चा कलाकृति हो, एक रसिद छनोट गरिएको होइन, अन्य भन्दा अर्को चेकआउट रूट अन्तर्गत मर्ज गरिएको थियो, वा कच्चा इनपुटहरू, बाइट्स वा सील गरिएको उम्मेद्वार बाहेक अन्य स्रोतहरू बताउँछ। `prepare` र `merge-shard` कच्चा कलाकृतिको नाम अन्तर्गत आंशिक अस्वीकार गर्दछ, र प्रत्येक अपेक्षित शार्डले इन्स्ट्रुमेन्टेड कभरेज ल्याउनु पर्छ। सिल गरिएको म्यानिफेस्ट विरुद्धको चेक घोषणात्मक हो: यसले प्रमाणित गर्छ कि आंशिक र यसमा बोकिएको म्यानिफेस्ट सहमत छ, न कि आंशिक ती कच्चा फाइलहरूबाट फोल्ड गरिएको थियो, त्यसैले आंशिक नक्कली र मिल्दो म्यानिफेस्ट पासको साथ फेरि सिल गरिएको, नक्कली कच्चा कलाकृति पहिले पारित भएको रूपमा। `tests/unit/build/v8-shard-partials.test.mjs` र `tests/unit/build/v8-partial-selection.test.mjs` अस्वीकारहरू पिन गर्नुहोस्; `tests/unit/build/ci-coverage-per-shard.test.mjs` कार्यप्रवाहलाई पिन गर्छ र यसको चरणहरू अन्त्यसम्म चलाउँछ।

वास्तविक रनहरूमा मापन गरिएको (४६२५१३५९०८७ र ४६२७७४७२९९०): आंशिकको तौल २५–२९ MB हुन्छ जहाँ शार्डको कच्चा कलाकृतिको तौल २.६–२.८ GB हुन्छ। एक शार्ड 40-70 सेकेन्ड लामो चल्छ: `merge-shard` 55-90 सेकेन्ड लिन्छ र यसलाई प्रतिस्थापन गरेको कच्चा अपलोडले 15-26 सेकेन्ड लिन्छ। भित्र मर्जको साथ मापन गरिएको सबैभन्दा ढिलो शार्डले 27.8 मिनेट लियो, 35 को `test-unit` सीमा अन्तर्गत लगभग 7 (प्रत्येक घटनामा)। मर्ज चरणमा दुईवटा छतहरू छन्, त्यसैले झुण्डिएको मर्जले चरण असफल हुन्छ र शार्डले अझै पनि यसको कच्चा फाइलहरू राख्छ: आदेश कार्यको खोल भित्र `timeout --kill-after=30s 300` अन्तर्गत चल्छ, र चरणको 6-मिनेट `timeout-minutes` धावक एजेन्टको ब्याकस्टपको रूपमा रहन्छ। उम्मेदवार b156 को शार्ड 3 झुण्डिएको बेला एजेन्टको छत एक्लै आगो लागेन (काम 142010779551, 30 मिनेट पछि काम सीमामा रद्द गरियो)। यसको हिप 2048 MB प्रति V8 अलग छ: मुख्य थ्रेड र 4 प्रमाणीकरण थ्रेडहरू रनरको 16 GB भित्र रहन्छन्, जहाँ 8192 MB प्रत्येकले 40 GB अनुमति दिन्छ। समय `test-coverage` मा फिर्ता आउँछ: यसले अब कच्चा कलाकृतिहरू डाउनलोड गर्दैन (126-259 s; 21.8 GB को सट्टा आंशिकहरूको 211 MB ), अब रनर डिस्कलाई पहिले खाली गर्दैन (52-147 s; होस्ट गरिएको धावकसँग 87 GB नि: शुल्क थियो), त्यो भन्दा पहिले रन बनाइयो, जुन स्टेप रन छैन + + टेक 711-764 s; `combine` ले 26-29 सेकेन्ड लिए।

**संख्यामा एक परिवर्तन।** प्रति-शर्ड फोल्डले प्रत्येक प्रकार्यको प्रत्येक अफसेटमा कार्यान्वयन गणनामा प्रत्येक कच्चा इनपुटको पूर्ण तहसँग सहमत हुन्छ (त्यो रनको तुलनामा 87,079 प्रकार्यहरू, फरक गणनाको साथ कुनै पनि छैन), र यस्तै बयानहरू, रेखाहरू र कार्यहरू, जुन समान थिए। यसले छेउछाउका दायराहरू कसरी नेस्ट गरिएको छ भन्ने कुरामा सहमत छैन: मर्ज लाइब्रेरीले प्रत्येक चरणमा समान गणनाको छेउछाउका दायराहरू जोड्दछ, त्यसैले नेस्टिङले नमूनाहरू मिल्ने क्रममा निर्भर गर्दछ, र c8 प्रति दायरा एक शाखा गणना गर्दछ। त्यो दौडमा प्रति-शर्ड फोल्डले 1,360 थप कभर शाखाहरू र 1,359 थप शाखाहरू कुलमा गणना गरे: 84.86% 84.93% (+ 0.07 अंक) भयो। यो विधिको एक पटकको परिवर्तन हो, शोर होइन: पूर्ण तहको समान इनपुटहरू पुन: क्रमबद्ध गर्दा 159 कच्चा फाइलहरूको नमूनामा 10,838 मा बढीमा 5 ले यसको शाखा गणना सारियो। कभरेज र्याचेट यसको कारणले सर्दैन: `coverage.branches` (आधार रेखा 65.08, दिशा अप) ड्रपमा मात्र असफल हुन्छ, र `--require-tighten` सल्लाहकार हुन्छ जबकि `_policy.requireTighten` `false` (वेग चरण) हो। आधाररेखालाई रिलीजद्वारा पुन: मापन गरिन्छ, यो परिवर्तनद्वारा कहिल्यै।

**कसरी स्विच निर्णय गरियो।** स्विच नहुँदासम्म प्रति-शार्ड मर्ज पुल अनुरोधहरूमा छायामा दौडियो, पूर्ण तहको छेउमा, र `scripts/ci/compare-v8-coverage-shadow.mjs` दुईको तुलना गर्‍यो (artifact `coverage-shadow-compare`, 14 दिन राखिएको)। यसको `acceptable` मापन गरिएको अर्डर आवाज (सन्दर्भको ०.०५%) भित्र रहन शाखा कुलहरू पनि आवश्यक छ, जुन माथिको नेस्टिङ भिन्नता निर्माणले नाघ्छ, त्यसैले स्विचको मापदण्ड `equivalent` हो: उही इनपुटहरू, लिपिहरू, प्रकार्यहरू र स्रोत नक्साहरू, प्रत्येक अफसेटमा उही गणना, र प्रकार्यहरू, रेखाहरू र कार्यहरू। पूर्ण तह (`prepare`, जुन `select-v8-coverage.mjs` कुनै प्रकारको नाम नभएको बेला पनि सेवा गर्दछ) र स्थानीय प्रयोगको लागि तुलना रहनुहोस्: उही सिल गरिएको कच्चा कलाकृतिहरूलाई दुबै तरिकाले फोल्ड गर्नुहोस् र तुलना गर्नुहोस्।

**ज्ञात सीमा।** आंशिकले कुनै रूपान्तरण प्रमाण बोक्दैन, त्यसैले `combine` स्रोतको एक शर्डको लेआउटलाई अर्कोमा प्रोजेक्ट गर्न सक्दैन: यसले विभिन्न चेकआउट जराहरू अगाडि (`partial-checkout-roots-differ`) अन्तर्गत मर्ज गरिएका आंशिकहरूलाई अस्वीकार गर्दछ। होस्ट गरिएका धावकहरूले एउटै मार्ग अन्तर्गत चेक आउट गर्छन्, त्यसैले त्यहाँ शार्डहरू कहिल्यै फरक हुँदैनन्। रिपोजिटरी चर जसले पुल अनुरोधको परीक्षण शार्डहरू स्व-होस्ट गरिएका स्लटहरूमा पठाउँछ (2026-10-28 देखि बन्द) तिनीहरूलाई विभिन्न मार्गहरू अन्तर्गत चलाउँछ: खोलिएको छ, त्यस्ता प्रत्येक पुल अनुरोधको कभरेज कार्य त्यस अस्वीकारको साथ असफल हुन्छ जबसम्म अंशहरूले त्यो प्रमाण (`docs/ops/RUNNER_BOX.md`) बोक्दैन।

एउटा केस कार्यान्वयन गणनाहरू परिवर्तन गर्न जानिन्छ: एक प्रकार्य-स्तर नमूना (कुनै ब्लक विवरण) जसले गणना गर्दछ। V8 ब्लक विवरण बिना कार्यहरू रिपोर्ट गर्दछ जब तिनीहरू कहिल्यै दौडिएनन्, र 171 हजार वास्तविक प्रकार्य नमूनाहरूमा गणना नभएको कुनै पनि देखा पर्दैन। वृद्धिशील मर्जले पहिलो दुईवटा नमूनाहरूको गणना राख्नेछ, त्यसैले परिणाम कुन नमूनाहरू पहिले भेटिन्छ भन्नेमा निर्भर हुनेछ।

### काम: `quality-extended`

मिश्रित काम, कुनै काम-स्तर `continue-on-error` बिना: `--ratchet` पास गर्ने एक चरणले मापन गरिएको प्रतिगमन बनाम `quality-baseline.json` मा काम असफल हुन्छ। केवल `check:circular-deps` र स्क्यानर स्थापना चरणहरू सल्लाहकार हुन् (चरण-स्तर `continue-on-error: true`)। बाह्य स्क्यानरहरू `gh release download` मार्फत स्थापना हुन्छ; gitleaks अनुपस्थित हुँदा `check:secrets` सेल्फ-स्किप (निकास 0), जबकि `check:vuln-ratchet`, `check:workflows` र `check:openapi-breaking` असफल बन्द हुँदा तिनीहरूको मापन हराइरहेको छ।

| लिपि                     | प्रमाणीकरण गर्दछ                                                                                                                                                                                                         | अवरुद्ध गर्दै                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| `check:circular-deps`    | कुनै गोलाकार निर्भरता (dpdm)                                                                                                                                                                                             | **सल्लाह**                                       |
| `check:bundle-size`      | बन्डल आकार टोपी भन्दा बढी छैन; नाप्न नसकिने साइज पनि असफल हुन्छ                                                                                                                                                          | **--ratchet सँग अवरुद्ध गर्दै**                  |
| `check:secrets`          | बाइनरी अनुपस्थित भएमा गोप्य स्क्यानिङ (gitleaks) — स्किप हुन्छ                                                                                                                                                           | **--ratchet सँग अवरुद्ध गर्दै**                  |
| `check:vuln-ratchet`     | निर्भरता कमजोरीहरू (osv-scanner) — `--ratchet` फेल INCOMPLETE (निकास 2) मापन नगरिएको खण्डमा असफल हुन्छ।                                                                                                                  | **--ratchet सँग अवरुद्ध गर्दै**                  |
| `check:workflows`        | कार्यप्रवाह लिन्ट (एक्शनलिन्ट + zizmor); missing/broken स्क्यानरहरू, अमान्य रिपोर्टहरू वा हराएको र्याचेट आधार रेखा INCOMPLETE को रूपमा असफल हुन्छ। वैध निष्कर्षहरू चयन गरिएको strict/advisory/ratchet नीतिको पालना गर्दछ | कार्यान्वयन आवश्यक; CI मा zizmor ratchet अवरुद्ध |
| `check:openapi-breaking` | पिन गरिएको घटना कमिटहरू विरुद्ध सार्वजनिक API अनुबंध (PR मर्ज-बेस, पुश अघि, मर्ज-समूह आधार; scheduled/manual चेकआउट पहिलो अभिभावक); आवश्यक मापन असफल बन्द                                                                | **--ratchet सँग अवरुद्ध गर्दै**                  |

### काम: `docs-sync-strict`

कागजातहरूको लागि चल्छ वा स्वीकार गरिएको PRs मा `main` वा `release/**` मा कोड परिवर्तन हुन्छ। ब्लकहरू विफलतामा मर्ज हुन्छन्। `quality.yml` मा `docs-gates` कार्यले पनि ती परिवर्तनहरूको लागि `check:docs-all` चलाउँछ।

| लिपि                           | प्रमाणीकरण गर्दछ                                                                                                                                      | अवरुद्ध गर्दै                 |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `check:docs-all`               | मेटा-गेट जसले क्रमिक रूपमा तल 6 उप-गेटहरू चलाउँछ                                                                                                      | हो                            |
| ↳ `check:docs-sync`            | CHANGELOG र OpenAPI संस्करण स्थिरता, PR मूल सम्पादन गर्दा कडा `llm.txt` मिररहरू, र रिलीज मोडमा पूर्ण मिरर जाँच गर्दछ                                  | हो                            |
| ↳ `check:docs-counts`          | गद्यमा गणना (प्रदायक गणना, माइग्रेसन गणना, आदि)। दुई मोडहरू: सुविधामा `pr` PRs, `release` अन्यत्र — तल "व्युत्पन्न मानहरू" हेर्नुहोस्                 | हो                            |
| ↳ `check:env-doc-sync`         | `.env.example` मा प्रत्येक env var कागजात तालिकामा दस्तावेज गरिएको छ, र यसको विपरित                                                                   | हो                            |
| ↳ `check:deprecated-versions`  | झण्डा संस्करणहरू स्पष्ट रूपमा OmniRoute (3.6.x र अघिल्लो) मा एट्रिब्यूट। मितिहरू बेवास्ता गर्छ।                                                       | केवल `--strict` संग           |
| ↳ `check:doc-links`            | कागजातहरूमा आन्तरिक मार्कडाउन लिङ्कहरू वास्तविक फाइलहरूमा समाधान गर्दछ (`[text]`/`(path)` फारम)                                                       | हो                            |
| ↳ `check:fabricated-docs`      | मार्गहरू, env vars, CLI आदेशहरू, हुक नामहरू, र कागजातहरूमा उद्धृत फाइल मार्गहरू कोडबेसमा अवस्थित छन्। `--strict` मार्फत कडा गेट; झण्डा बिना सफ्ट-फेल। | हो ( `--strict` मार्फत CI मा) |
| `check:cli-i18n`               | CLI `t()` कुञ्जीहरू `bin/cli/locales/en.json` (दुबै मोड) मा अवस्थित छन्; pt-BR / zh-CN / zh-TW समानता `en.json` को साथ रिलीज मोडमा मात्र              | हो                            |
| `check:openapi-coverage`       | OpenAPI spec ले कम्तिमा वास्तविक मार्गहरूको र्याचेटेड फ्लोर कभर गर्दछ                                                                                 | हो                            |
| `check:openapi-security-tiers` | `openapi.yaml` मा सुरक्षा टियर एनोटेसनहरू `routeGuard.ts` वर्गीकरणसँग मिल्दोजुल्दो छ                                                                  | **अवरुद्ध (एक दिशा)**         |
| `check:openapi-routes`         | `openapi.yaml` मा हरेक बाटो एक वास्तविक `route.ts` (विरोधी भ्रम) मा समाधान गर्दछ                                                                      | हो                            |
| `check:docs-symbols`           | `docs/**/*.md` मा प्रत्येक `/api/...` सन्दर्भले वास्तविक `route.ts` (विरोधी भ्रम) लाई समाधान गर्दछ।                                                   | हो                            |
| `i18n translation drift`       | `docs/i18n/**` मिरर बनाम `.i18n-state.json` — PRs मा सल्लाह (एर्ना अनुवाद तरंग द्वारा ताजा गरिन्छ), धक्का मा कडा र राती                               | **सल्लाह** PRs                |

#### अनुवाद मिररहरू व्युत्पन्न फाइलहरू हुन् (PR मोड बनाम रिलीज मोड)

अनुवाद लहर (`docs/i18n-*` / `chore/i18n-*`, अनुसूचित `i18n-mirror-refresh.yml` सहित) र रिलीज रिफ्रेस अनुवादित मिरर र `.i18n-state.json` पुन: लेख्नुहोस्। रूट `llm.txt` परिवर्तन गर्ने सुविधा PRs ले यसको मेकानिकल प्रतिलिपिहरू पनि कमिट गर्दछ। मिरर गेटहरूले आफ्नो मोडलाई `scripts/check/lib/gateMode.mjs` मार्फत यस क्रममा, `--mode=pr|release`, `OMNIROUTE_GATE_MODE`, त्यसपछि कार्य घटनामा समाधान गर्छ। स्थानीय रनहरू `release` मा पूर्वनिर्धारित छन्।

- `check:docs-sync` रिलीज मोडमा प्रत्येक चेक चलाउँछ। PR मोडले package.json/OpenAPI संस्करणहरू, रूट CHANGELOG शीर्षकहरू र सुपरसेडेड कागजातहरू जाँच गर्दछ। `config/quality/derived-paths/*.json` मा अनुवाद लेखकको रूपमा घोषणा गरिएको एक प्रमुख शाखाले कडाईका साथ दुवै ऐना जाँचहरू चलाउँछ। एक PR जसले `llm.txt` वा यसको प्रतिलिपिहरू सम्पादन गर्दछ कडा `llm.txt` जाँच चलाउँछ, र एक PR जसले अनुवादित CHANGELOG मिररहरू सम्पादन गर्दछ कडा CHANGELOG जाँच चलाउँछ। दुबै कागजात कार्यहरूले फरक आधारको रूपमा कार्यहरू PR मर्ज कमिटको पहिलो अभिभावक प्रयोग गर्दछ। जब PR रूट `llm.txt` परिवर्तन गर्दछ, `node scripts/i18n/sync-llm-mirrors.mjs` चलाउनुहोस् र रूट परिवर्तनको साथ यसको आउटपुट कमिट गर्नुहोस्। अन्य PRs को लागि स्थिरता जाँचले प्रत्येक मिरर अवस्थित हुँदा विरासतमा प्राप्त `llm.txt` बहावलाई सहन सक्छ, यसको `---` विभाजक राख्छ र या त मूल शरीर वा शरीर अधिकांश मिरर साझा गर्दछ।
- `check:pr-derived-paths` मूल `llm.txt` परिवर्तनको साथमा यी मेकानिकल प्रतिलिपिहरूलाई अनुमति दिन्छ जब प्रतिबद्ध प्रतिलिपिहरू तिनीहरूको लोकेल हेडरहरू सहित आधार संस्करणहरूबाट कपियर आउटपुटसँग मेल खान्छ। अन्य अनुवादहरू अवस्थित व्युत्पन्न-परिवार नियमहरू पालना गर्छन्।
- प्रि-कमिट हुकले `check-docs-sync.mjs --mode=pr` चलाउँछ किनभने एक सादा स्थानीय रन रिलिज मोडमा पूर्वनिर्धारित हुन्छ, जहाँ आधारबाट इनहेरिट गरिएको बासी मिररले अनुवाद लहर नचल्दासम्म प्रत्येक पछिको कमिटलाई रोक्छ। उही नियम हस्की हुकद्वारा सञ्चालित कुनै पनि मोड-अवेयर गेटमा लागू हुन्छ, हुक पासिंग `--mode=pr` र रिलीज-मोड रनहरूले कडा निर्णय प्रदान गर्दछ।
- मिरर-सामग्री एकाइ परीक्षणहरू (`tests/_helpers/mirrorFreshness.ts`: `cycle-docs-mirror-contract`, `resilience-pre-dispatch-docs-mirrors`, `cli-env-quality-docs-mirrors`, `docs/*-locales`) — रिलीज मोडले प्रत्येक लोकेललाई जोड दिन्छ। PR मोडले `.i18n-state.json` (पूर्ण-फाइल ह्यास, वा परीक्षण पिनको खण्डको रेकर्ड गरिएको खण्ड ह्यास) अनुसार अङ्ग्रेजी स्रोतसँग हालको दर्पणलाई मात्र दाबी गर्छ र बासीलाई कारणसहित छोड्छ। `target_hash` प्रोभेन्स चेक दुबै मोडहरूमा प्रत्येक लोकेलको लागि चल्छ। ताजापन प्रति `## ` खण्ड हो, एकाइ `run-translation.mjs` ह्यास; लामो खण्ड (यस फाइलको गेट इन्भेन्टरी यसको लगभग आधा छ) मतलब यसमा कुनै पनि सम्पादनले ती मिररहरू बासी छोड्छ, र तिनीहरूको PR-मोड दावीहरू अर्को लहर सम्म छोड्छन्। अङ्ग्रेजी स्रोतले अब समावेश नगर्ने एङ्कर सम्पूर्ण फाइल तुलनामा फर्किन्छ।
- `i18n translation drift` — PRs मा सल्लाह, पुशमा कडा, राती र रिलीज कट, त्यसैले बासी ऐना रिलीजमा पठाउन सक्दैन।

`scripts/i18n/sync-llm-mirrors.mjs` ( `syncLlmMirrors()` को रूपमा पनि निर्यात गरिन्छ, `--dry-run` सँग) ले PR मा `llm.txt` मिररहरू पुन: लेख्छ जसले तिनीहरूको स्रोत परिवर्तन गर्दछ। रिलिज रिफ्रेस, अनुवाद तरंग र अनुसूचित `i18n-mirror-refresh.yml` ले पनि यसलाई चलाउँछ। अनुसूचित रिफ्रेसले ड्राई रनको साथ वंशाणुगत बहाव पत्ता लगाउँदछ र `check:docs-all` अघि प्रतिलिपिहरू सिंक गर्दछ।

`docs/diagrams/` अन्तर्गत बाह्र README SVGs उत्पन्न हुन्छ (`scripts/docs/gen-readme-<name>.mjs`; `npm run docs:readme-diagrams` ती सबैलाई पुन: उत्पन्न गर्दछ)। प्रत्येकसँग बाइट-तुलना इकाई परीक्षण (`tests/unit/docs/readme-*-svg.test.ts`, job `test-unit`) हुन्छ जुन प्रतिबद्ध फाइल रिलीज मोडमा बासी हुँदा असफल हुन्छ; PR मा, `check:generated-artifacts` SVG को PR सम्पादनहरू न्याय गर्दछ र आधारको बहाव रिलीज रिफ्रेस गर्न छोडिन्छ ( [जेनरेट गरिएको फाइलहरू र व्युत्पन्न आधाररेखाहरू](#generated-files-and-derived-baselines-written-at-release) हेर्नुहोस्) — र `check:docs-counts` तिनीहरूको `<text>` नोडहरू — बाट क्यानोनिकल नम्बरहरू पढ्छ जसको कारणले गर्दा बाह्यरेखा गरिएको `<text>` फाइलमा प्रत्येक आउटलाइनिंग चरणमा राखिएको छ। SVG क्यानोनिकल-नम्बर चेकले `SVG_DIAGRAM_FILES` (`scripts/check/check-docs-counts-sync.mjs`) मा सूचीबद्ध फाइलहरू पढ्छ: `docs/diagrams/readme-hero.svg`, `free-tier-budget.svg`, `promise-pillars.svg`, `comparison-table.svg`, `cli-terminal.svg`, `tier-cascade.svg`, प्लस `public/images/tier-flow-dark.svg` र `tier-flow-light.svg`; फ्री-सदाका लागि, क्याटलग-प्रविष्टि, पुनरावर्ती-पूल र स्कोरिङ-कारक दावीहरू पनि `promise-pillars.svg`, `free-tier-budget.svg` र `strategies-grid.svg` पढ्छन्। यी जेनेरेटरहरूले निकाल्ने गणनाहरू (प्रदायक कुल, MCP उपकरणहरू, राउटिंग रणनीतिहरू, नि: शुल्क-सदाका लागि प्रदायकहरू, ...) तथ्य स्न्यापसट `docs/reference/derived-facts.json` बाट `scripts/docs/readmeFacts.mjs` मार्फत आउँछन्, शाब्दिकबाट होइन, त्यसैले कुनै पनि शाखामा रेखाचित्र पुन: उत्पन्न गर्दा प्रतिबद्ध फाइल पुन: उत्पादन हुन्छ। `free-tier-budget.svg` एउटै स्न्यापसटबाट आफ्नो पङ्क्तिहरू कोर्छ (`code.freeTierBudget`, तथ्याङ्क जाँचको क्याटलग सारांश), त्यसैले `FREE_MODEL_BUDGETS` मा परिवर्तन CI रातो बदल्नुको सट्टा अर्को रिफ्रेसमा कार्डमा पुग्छ।

### व्युत्पन्न मानहरू: `pr` र `release` गेट मोडहरू

एक सुविधा PR कहिल्यै मान लेख्दैन जुन यसको आधारको स्थितिमा निर्भर हुन्छ: प्रदायक, माइग्रेसन, MCP-उपकरण र रणनीति गणनाहरू, README SVG नम्बरहरू, तथ्य स्न्यापसट। एक चरणले ती सबैको पुन: गणना गर्दछ, `npm run release:refresh-derived`, रिलीज द्वारा र रातको व्युत्पन्न-रिफ्रेस PR द्वारा। त्यसैले** रिलीजहरू बीचको आधार डिजाइनद्वारा लाइभ कोडको पछाडि छ** , र प्रत्यक्ष कोडसँग रूखको तुलना गर्ने गेट वा परीक्षण प्रत्येक PR मा एक दाजुभाइले प्रदायक थपेपछि रातो हुनेछ। त्यसकारण व्युत्पन्न मानहरूको न्याय गर्ने गेटहरू दुई मोडहरू मध्ये एउटामा चल्छन्, `scripts/check/lib/gateMode.mjs` (पहिलो खेलको जीत):

1. आदेश रेखामा`--mode=pr|release` ;
2. `OMNIROUTE_GATE_MODE` वातावरण चर (`pr` वा `release`);
3. स्वचालित, GitHub कार्य घटनाबाट: एक `pull_request` जसको टाउको `release/v*` छैन, `merge_group`, वा `omni-queue/**` → `pr` मा पुश; अन्य सबै (पुश, तालिका, प्रेषण, रिलीज PR `release/v* → main`, कुनै पनि स्थानीय रन) → `release`।

कुन `check:docs-counts` (`scripts/check/check-docs-counts-sync.mjs`) प्रत्येक मोडमा असफल हुन्छ:

| मोड       | असफल हुन्छ                                                                                                                                                                                                                                                                                                                                                                      | प्रत्यक्ष तथ्यहरू चाहिन्छ |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `release` | प्रत्येक जाँच, रूखबाट सङ्कलन गरिएका तथ्यहरू विरुद्ध कडा समानता (गेटले सधैं गरेको व्यवहार): बासी गणना, संस्करण, कभरेज फ्लोर वा SVG नम्बर STRICT बहाव हो।                                                                                                                                                                                                                         | हो                        |
| `pr`      | परिवर्तनले मात्र के गर्यो, उही दावी एक्स्ट्रक्टरहरूसँग PR आधार विरुद्ध भिन्न भयो: (1) त्यो चेक र फाइलको लागि आधारमा अवस्थित नभएको व्यवस्थित मान ("PR ले व्यवस्थित नम्बर — लाई आधार पाठमा पुनर्स्थापना गर्यो"); (२) आधार बोकेको र टाउको हराएको आवश्यक दाबी। सामग्री अपरिवर्तनीयहरू जसलाई कुनै तथ्यहरू आवश्यक पर्दैन रिलीज मोडमा चल्छ; रिलीज-मात्र जाँचहरू सूचीबद्ध र छोडिएका छन् | छैन                       |

एजेन्ट-निर्देशन फाइलहरू बोक्छन्** छैन** व्युत्पन्न गणना सबैमा: `AGENTS.md`, `llm.txt` (र यसको `docs/i18n/*/llm.txt` प्रतिलिपिहरू), bs `AGENTS.md` फोर्क, `open-sse/services/AGENTS.md`, `src/shared/constants/agentSkills.ts`, `skills/README.md` र प्रत्येक `skills/*/SKILL.md` ले स्रोतलाई संकेत गर्दछ (उदाहरणका लागि `src/shared/constants/routingStrategies.ts` मा `ROUTING_STRATEGY_VALUES` ) र यसको सट्टा `npm run facts` । अपरिवर्तनीय "कुनै व्युत्पन्न गणनाहरू (एजेन्ट-निर्देशन फाइल ...)" त्यहाँ गणना असफल हुन्छ (प्रदायकहरू, माइग्रेसनहरू, MCP उपकरणहरू र स्कोपहरू, मार्ग रणनीतिहरू, स्कोरिङ कारकहरू, मोड प्याकहरू) दुवै मोडहरूमा, त्यसैले रिलीज रिफ्रेसले कहिल्यै निर्देशन फाइल पुन: लेख्नु पर्दैन।

`pr` मोडमा लेखक शाखाहरूले व्यवस्थित मानहरू सम्पादन गर्न सक्छन्: `chore/derived-*` (राइटली रिफ्रेस PR), `release/v*`, र अनुवाद तरंगहरू `docs/i18n-*` र `chore/i18n-*` (`scripts/check/lib/derivedClaimsDiff.mjs`)। लाम ब्याचहरू (`merge_group`, Mergify ड्राफ्टहरू, `omni-queue/**`) फेरि न्याय गरिँदैनन्: तिनीहरूले पहिले नै एक-एक गरेर न्याय गरिसकिएको गेटलाई PRs ।

Exit codes: `0` clean · `1` STRICT drift (or soft drift with `--strict`) or a managed-value violation · `2` infrastructure — the code facts could not be collected (the tsx probe failed or timed out; the timeout is `OMNIROUTE_FACTS_TIMEOUT_MS`, default 600000 ms) or, in CI, the PR diff base could not be resolved. An exit 2 is never a documentation divergence: re-run the job or fix the environment.

जहाँ प्रत्येक मोड चल्छ:

| कहाँ                                                                                        | मोड                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| फिचर PR — `ci.yml` कार्य `docs-sync-strict`, `quality.yml` चरण "कागजात सटीकता"              | `pr` (स्वचालित); कामले आधारलाई `BASE_SHA` को रूपमा पास गर्छ र `fetch-depth: 2` सँग चेक आउट गर्छ                                                                                               |
| `merge_group`, `omni-queue/**` उम्मेद्वारहरू, मर्ज ट्रेनको पूर्ण गेट सूची                   | `pr`                                                                                                                                                                                          |
| PR (`release/v* → main`), पुश, निर्धारित र म्यानुअल रनहरू रिलीज गर्नुहोस्                   | `release`                                                                                                                                                                                     |
| रिलीज-हरियो (`scripts/quality/validate-release-green.mjs`)                                  | HARD वस्तुहरू `OMNIROUTE_GATE_MODE=pr` सँग चल्छन् ("के आधार टुट्यो?"); DRIFT वस्तु `derived-refresh` चल्छ `npm run release:refresh-derived -- --check` (कडा दृश्य, आधार-रातो कहिल्यै खोल्दैन) |
| रिलीज (`/generate-release` चरणहरू 0a र 1; कौशल तारिङ एक अलग मालिक-अनुमोदित परिवर्तन हो)     | `npm run release:refresh-derived` व्युत्पन्न फाइलहरू लेख्छ; रिलीज PR को आफ्नै चेक त्यसपछि `release` मोडमा चलाउनुहोस्                                                                          |
| `nightly-derived-refresh.yml` (दैनिक, उच्चतम `release/vX.Y.Z`, रिलीज-फ्रिज अन्तर्गत छोडियो) | `npm run release:refresh-derived -- --profile=nightly`; फरकमा यसले ONE PR `chore/derived-refresh` बाट खुला राख्छ; कहिल्यै विलय हुँदैन                                                         |

यसको पछाडि आदेशहरू:

- `npm run facts` प्रत्येक व्युत्पन्न नम्बरलाई JSON (`scripts/release/facts.mjs`) को रूपमा छाप्छ। `--key=code.mcpTools` एउटा मान छाप्छ, `--snapshot` लाइभ रूखको सट्टा प्रतिबद्ध स्न्यापसट पढ्छ। तथ्यहरू सङ्कलन गर्न नसकिने अवस्थामा 2 बाहिर निस्कनुहोस्।
- `npm run release:refresh-derived` (`scripts/release/refresh-derived.mjs`) ले व्युत्पन्न फाइलहरूलाई एक पासमा पुन: गणना गर्दछ, यस क्रममा ( `--only=` को लागि चरण ids): `provider-reference` (`docs/reference/PROVIDER_REFERENCE.md`), `facts` (स्न्यापसट), `docker-pulls`, `numbers` (काउन्ट गेटको पुनर्लेखन योजना कागजातहरूमा लागू गरियो), त्यसपछि तिनीहरूको `docs/i18n/` मा लगियो `readme-diagrams`(जेनरेट गरिएको `SKILL.md`), `skills` (ट्री शिप `syncE2eTimings` सम्म छोडियो), `e2e-timings` `ui-keys` छाँट्ने कुञ्जीहरू `en.json` छोडियो र, `--rewritten-since=<ref>` — पूर्वनिर्धारित `origin/main` — `OMNIROUTE_TRANSLATION_*`: पङ्क्तिमा अङ्ग्रेजी मानहरू पछिल्लो विमोचन पछि पुन: लेखिएका छन्; मानहरू समान रूपमा अनुवाद गरिएका छन्। कुञ्जीहरू पढिन्छन्) वा `.env` इन्जिनद्वारा ब्याकएन्ड बिना यो कहिल्यै `__MISSING__` मार्करहरू लेख्दैन: रिलिज प्रोफाइल असफल हुन्छ, रातीले कुञ्जीहरू छोड्छ, र Google `--allow-untranslated` उद्देश्यमा लेख्छ), `llm-mirrors` र `verify-generated` (लेखिएपछि, रिलीज मोडमा `check:generated-artifacts` र `check:agent-skills-sync` पास हुनुपर्छ; `--check` मा छाड्नु र असफल हुँदा `--only` आउट हुन्छ)। `changelog` चरण अप्ट-इन हो (`--with-changelog`, प्रोफाइल मात्र रिलीज गर्नुहोस्)। `--profile=nightly` संस्करण दाबीलाई कहिल्यै छुँदैन। `-- --check` सँग यसले केहि पनि लेख्दैन र 1 बाहिर निस्कन्छ जब कुनै फाइल परिवर्तन हुन्छ वा व्यवस्थित मानलाई म्यानुअल सम्पादन चाहिन्छ (दुवैलाई सूचीबद्ध गर्दै); पूर्वाधार विफलतामा 2 बाहिर निस्कनुहोस्। `--json` परिणामलाई JSON को रूपमा छाप्छ। `docker-pulls` चरणले Docker Hub मा `diegosouzapw/omniroute` र `cheaperinference/omniroute` को पुल गणनाहरू जोड्छ र `docs/badges/docker-pulls.json` मा ढाँचा गरिएको ब्याज लेख्छ। यो चरण `--check` मा छोडिएको छ, र Docker हब अनुरोध असफल भएमा कुनै पनि अवस्थित ब्याज फाइल अक्षुण्ण रूपमा रिफ्रेस जारी रहन्छ।
- `docs/reference/derived-facts.json` अन्तिम रिफ्रेस प्रयोग गरिएको तथ्यहरूको स्न्यापसट हो। रिफ्रेसले मात्र लेख्छ। README SVG जेनरेटरहरूले यसलाई पढ्छन्, र PR-समय एकाइ परीक्षणहरूले प्रतिबद्ध कागजातहरू र उत्पन्न गरिएका फाइलहरू — सँग कहिल्यै लाइभ कोडसँग तुलना गर्छन्। सुइटको एकल प्रत्यक्ष तुलना `tests/unit/check-docs-counts-sync.test.ts` मा "रिलिज रिफ्रेसले चक्र बन्द गर्दछ" हो: प्रत्यक्ष तथ्यहरूसँग, मेमोरीमा लागू गरिएको STRICT पुनर्लेखन योजनाले रिपोर्ट गर्दैन, र पुन: योजनाले कुनै परिवर्तन गर्दैन।

स्थानीय रूपमा पुन: उत्पादन गर्न (एक स्थानीय रन पूर्वनिर्धारित `release` मा):

```bash
npm run check:docs-counts                                       # release: strict, live facts
node scripts/check/check-docs-counts-sync.mjs --mode=pr          # what a feature PR is judged on
OMNIROUTE_GATE_MODE=pr BASE_REF="origin/release/v$(node -p "require('./package.json').version")" npm run check:docs-counts
npm run release:refresh-derived -- --check                       # what the release would rewrite
```

एक समाधानयोग्य आधार बिना (कुनै `BASE_SHA`/`BASE_REF`, कुनै स्थानीय `origin/release/v<version>` छैन) स्थानीय `pr` रनले चेतावनी छाप्छ र असफल हुनुको सट्टा भिन्नता छोड्छ।

### काम: `i18n-ui-coverage`

| लिपि                              | प्रमाणीकरण गर्दछ                                                                                                                                                                         | अवरुद्ध गर्दै        |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `check-ui-keys-coverage` (इनलाइन) | UI i18n कुञ्जी कभरेज ≥ 65% छ                                                                                                                                                             | हो (दुबै मोडहरू)     |
| `check:ui-icu`                    | प्रत्येक UI क्याटलगको प्रत्येक सन्देश `IntlMessageFormat` सँग कम्पाइल हुन्छ                                                                                                              | हो (दुबै मोडहरू)     |
| `check-ui-value-drift` (इनलाइन)   | पुन: लेखिएको अंग्रेजी** मूल्य** कुनै बासी अनुवाद पछि छोड्दैन                                                                                                                             | हो (रिलिज मोड मात्र) |
| `check-new-key-coverage` (इनलाइन) | ए** नयाँ** अंग्रेजी कुञ्जी प्रत्येक लोकेलमा अनुवाद गरिएको छ — `__MISSING__:` मार्कर अस्वीकार गरिएको छ                                                                                    | हो (रिलिज मोड मात्र) |
| `check-key-completeness` (इनलाइन) | प्रत्येक UI क्याटलग (र, `--catalog=cli` संग, प्रत्येक CLI क्याटलग) ले यसको `en.json` को कुञ्जी सेट ठ्याक्कै बोक्छ; `pr` मोडमा, प्रत्येक क्याटलग PR मर्ज आधारमा आफैंमा परिवर्तन भयो       | हो (दुबै मोडहरू)     |
| `check-translation-ratio`         | प्रति लोकेल वास्तविक-अनुवाद अनुपात (समान-देखि-अंग्रेजी / प्लेसहोल्डर / अनुमति सूची बाहिर हराइरहेको पातहरू) `config/quality/i18n-translation-baseline.json` + ढिलो भन्दा बढी हुनु हुँदैन। | हो (रिलिज मोड मात्र) |

`fetch-depth: 0` — आवश्यक छ मूल्य-बहाव गेट मर्ज आधार विरुद्ध `en.json` भिन्न हुन्छ।

**दुई मोड (२०२६-११-१३ देखि)।** एक सुविधा PR `en.json` (र `bin/cli/locales/en.json`) मा कुञ्जीहरू थप्छ वा पुन: लेख्छ र अरू कुनै लोकेललाई छुँदैन; `check:pr-derived-paths` (job `pr-test-policy`, family `config/quality/derived-paths/translation.json`) ले PR लाई असफल बनाउँछ। अन्य लोकेलहरू `release:refresh-derived` द्वारा प्रति विमोचन एक पटक पूरा हुन्छन्, जसले `scripts/i18n/sync-ui-keys.mjs` मा `syncUiKeys()` कल गर्छ (हराएको कुञ्जीहरू थप्नुहोस्, छाँट्नेहरू, `rewrittenSinceRef` मार्फत पुन: लेखिएको अंग्रेजीको अनुवाद चिन्ह लगाउनुहोस्, अनुवाद गर्नुहोस्), वा अनुवाद लहरद्वारा। गेटहरूले `scripts/check/lib/gateMode.mjs` बाट मोड पढ्छन्: `pr` मोडमा (फिचर PRs, `merge_group`, `omni-queue/**`) रिलिज-मोड गेटहरू माथि `SKIP reason=pr-mode` र निकास ०; `release` मोडमा (रिलिज PR, pushes to `main`, `workflow_dispatch`, स्थानीय रनहरू) तिनीहरू पहिलेको जस्तै कडा छन्, र रिलीज PR मा भिन्न-अभिज्ञहरूले `BASE_REF=origin/main` प्राप्त गर्छन्, त्यसैले तिनीहरूले प्रत्येक कुञ्जीलाई थपिएको वा पुन: लेखिएको चक्रलाई न्याय गर्छन्। `--mode=pr` को साथ स्थानीय रूपमा सुविधा-PR निर्णय पूर्वावलोकन गर्नुहोस्।

एक PR जसले अझै पनि `pr` मोडमा लोकेल क्याटलगहरू परिवर्तन गर्दछ (एक अनुवाद तरंग, रिलिज रिफ्रेस, अनुवाद-मात्र समाधान) छोडिएको छैन: `check-key-completeness` मर्ज आधारमा उही क्याटलग विरुद्ध परिवर्तन भएको प्रत्येक क्याटलगलाई न्याय गर्दछ (`scripts/i18n/lib/touched-catalogs.mjs`) र क्याटलग हराएको कुञ्जीमा असफल हुन्छ, कुञ्जी `en.json` पाठमा परिणत हुन्छ वा वास्तविक अनुवादमा परिणत हुन्छ, `__MISSING__:` मा परिवर्तन हुन्छ। PR नछोएको अंग्रेजी स्ट्रिङको placeholders/tags अब इन्टरपोलेट गर्ने मान। PR मा नयाँ क्याटलगले सम्पूर्ण `en.json` कुञ्जी सेट बोक्नुपर्छ। यसले कभर गर्दछ, क्याटलगहरूको लागि PR छुन्छ, अनुपात र CLI-समानता गेटहरूले के देख्नेछन्।

लोकेल-समानता एकाइ परीक्षणहरू (`cli-i18n-catalog`, `i18n-pt-br`, `i18n-vi-completeness`, `i18n-placeholder-parity`) `tests/_helpers/localeParityMode.ts` मार्फत उही मोडहरू पछ्याउँछन्: `pr` मोडमा तिनीहरू कुञ्जी-समानता दावीहरू छोड्छन् र रिलीजमा छोड्छन् जसको अंग्रेजी मर्ज आधारदेखि परिवर्तन भएको कुञ्जीहरूको प्लेसहोल्डर समानता रिफ्रेस हुन्छ (प्रत्येक कुञ्जीले 'एकाइले पढ्दा काम जाँच गर्न सक्दैन)। त्यो सहयोगी हो** मात्र** स्वीकृत मोड-सशर्त स्किप: `check:test-masking` `.skip(` र `{ skip: true }` लाई गणना गर्दछ तर गणना गरिएको `{ skip: "<reason>" }` लाई फिर्ता गर्दैन, त्यसैले `tests/unit/locale-parity-mode.test.ts` यसलाई प्रयोग गर्न अनुमति दिएको परीक्षणहरूको सूची पिन गर्दछ — त्यो सूचीमा समीक्षा गरिएको सम्पादन हो।

#### `check-ui-value-drift` — बासी-अनुवाद गेट

एक i18n प्रतिगमनलाई अन्य गेटहरूले संरचनात्मक रूपमा देख्न सक्दैनन्: एक अंग्रेजी मान पुन: लेखिएको छ र _previous_ अंग्रेजीबाट व्युत्पन्न गरिएका अनुवादहरू पछाडि रहन्छन्, त्यसैले गैर-अंग्रेजी प्रयोगकर्ताहरूले आत्मविश्वासपूर्वक-शब्दहरू, अहिले-गलत प्रतिलिपि पढ्न जारी राख्छन्।

यो वास्तविक लागि पठाइयो। `oauthModal.googleOAuthWarning` पुन: लेखिएको थियो जब Antigravity लगइन सहायक अवतरण भयो (#5203);** 43 को 39 लोकेलहरू** अपरेटरहरूलाई "पूरा URL प्रतिलिपि गरेर तल — " भनी पाठ राख्यो जुन त्यो प्रदायकको लागि पूरा हुन सक्दैन। यो #8463 सम्म बेवास्ता भयो किनभने:

- `sync-ui-keys` ले ब्याकफिल कुञ्जीहरू मात्र हुन्** अनुपस्थित** , त्यो कहिल्यै होइन** बासी** ;
- `check-ui-keys-coverage` कुञ्जी _presence_ लाई गणना गर्छ, त्यसैले बासी अनुवादको स्कोर कभर हुन्छ;
- `check-translation-drift` `docs/i18n/<locale>/**.md` कागजातहरू मिररहरू — लाई ट्र्याक गर्दछ यसले `src/i18n/messages/*.json` कहिल्यै पढ्दैन। यो काम `docs-sync-strict` मा चल्छ: PRs मा सल्लाह, धक्का मा कडा र राती; अनुवाद तरंगले ऐनालाई ताजा गर्छ, सुविधा PR होइन।

**फरक-सचेत, आधारभूत-समर्थित होइन।** यसले काम गर्ने रूखसँग मर्ज आधारमा `en.json` तुलना गर्छ; प्रत्येक कुञ्जीको लागि जसको अङ्ग्रेजी मान परिवर्तन भयो, कुनै पनि लोकेलले अझै पनि अछोएको अनुवाद बासी छ। यो जानाजानी** पूर्व अवस्थित ऋण फ्रिज गर्दछ** — a diff ले लामो समयदेखि चलिरहेको अनुवाद कुन पुरानो अंग्रेजीबाट आएको हो भनेर खुलासा गर्न सक्दैन, त्यसैले गेटले हालको परिवर्तनले के छुन्छ भनेर मात्र न्याय गर्दछ। वैकल्पिक (एक प्रति-कुञ्जी ह्यास आधार रेखा) को लागत ~ 600 KB उत्पन्न फाइल हुनेछ, 3 × सबैभन्दा ठूलो अवस्थित आधार रेखा, प्रत्येक i18n PR मा मंथन।

यसलाई सन्तुष्ट पार्न दुई तरिकाहरू:

1. प्रभावित अनुवादहरू अपडेट गर्नुहोस्, वा
2. तिनीहरूलाई `__MISSING__:<new english>` — मा रनटाइम सेट गर्नुहोस् त्यसपछि सही अंग्रेजी (`src/i18n/request.ts::deepMergeFallback`, #7258) र अनुवादको लागि कुञ्जी लामहरू सेवा गर्दछ।

यदि तार छ** अर्थ** परिवर्तन, प्राथमिकता** कुञ्जी पुन: नामाकरण गर्दै** : नयाँ कुञ्जीले पुरानो अनुवाद इनहेरिट गर्न सक्दैन। त्यो ढाँचा #8463 प्रयोग गरिएको छ।

```bash
npm run i18n:check-value-drift          # strict (what CI runs)
npm run i18n:check-value-drift:warn     # report only
BASE_REF=origin/release/vX.Y.Z npm run i18n:check-value-drift
```

`SKIP reason=base-unresolved` सँग 0 बाहिर निस्कन्छ जब आधार क्याटलग पढ्न सकिँदैन (बेस रेफ बिना उथले क्लोन), मिररिङ `check-openapi-breaking`। रिलीज मोड मात्र: एक सुविधा PR ले अंग्रेजी पुन: लेख्छ र त्यहाँ रोकिन्छ; रिलिज रिफ्रेसले पछाडि छोडेका अनुवादहरूलाई चिन्ह लगाउँदछ (`node scripts/i18n/sync-ui-keys.mjs --rewritten-since=<ref>`, समान `findStaleTranslations`)।

### काम: `i18n`

पूर्ण i18n प्रमाणीकरण म्याट्रिक्स (प्रति लोकेल एक काम)। सम्पूर्ण काम सल्लाह हो।

| लिपि                            | प्रमाणीकरण गर्दछ           | अवरुद्ध गर्दै                                         |
| ------------------------------- | -------------------------- | ----------------------------------------------------- |
| `validate_translation.py quick` | प्रति लोकेल अनुवाद पूर्णता | **सल्लाह** (सम्पूर्ण काममा`continue-on-error: true` ) |

### काम: `pr-test-policy`

पुल अनुरोधमा मात्र चल्छ।

| लिपि                   | प्रमाणीकरण गर्दछ                                                                                                                            | अवरुद्ध गर्दै |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `check:pr-test-policy` | PRs जसले `src/`, `open-sse/`, `electron/`, वा `bin/` मा उत्पादन कोड परिवर्तन गर्दछ परीक्षणहरू समावेश वा अद्यावधिक गर्नुपर्छ (हार्ड नियम #8) | हो            |
| `check:test-masking`   | परिवर्तन गरिएका परीक्षण फाइलहरूले शुद्ध दाबी गणना घटाउँदैन वा `assert.ok(true)` tautologies थप्दैन                                          | हो            |
| `check:pr-evidence`    | PR बडीले परिवर्तनको लागि test/VPS प्रमाण उद्धृत गर्दछ ( PR गद्य — नाजुक ग्रिप गरेर हार्ड नियम #18 मेकानाइज गर्दछ, ब्याकलग हेर्नुहोस्)       | हो            |

### काम: `test-vitest`

`build` पछि दौडन्छ। ब्लकहरू विफलतामा मर्ज हुन्छन्।

| सुइट             | प्रमाणीकरण गर्दछ                                      | अवरुद्ध गर्दै                                                                                                                 |
| ---------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `test:vitest`    | MCP सर्भर (110 उपकरण), autoCombo, क्यास — vitest धावक | हो                                                                                                                            |
| `test:vitest:ui` | UI कम्पोनेन्ट परीक्षण — vitest धावक                   | **अवरुद्ध गर्दै** — पूर्व-अवस्थित विफलताहरू स्पष्ट रूपमा `vitest.config.ts` मा बहिष्कृत छन्; नयाँ असफलताले कामलाई असफल बनाउँछ |

### काम: `test-doc-pinned`

कागजात वा सन्देश क्याटलगहरू (`code != 'true'` र `docs == 'true'` वा `i18n == 'true'`) परिवर्तन गर्ने कोड बिना पुल अनुरोधमा चल्छ। असफलतामा ब्लकहरू मर्ज हुन्छन् (प्रवेश शर्त `pr-without-code`, जसले कामको `if` प्रतिबिम्बित गर्दछ)।

यस्तो PR एकाइ, Vitest र एकीकरण कार्यहरू छोड्छ, तर केही परीक्षणहरूले फाइलको रूपमा कागजात वा क्याटलग पढ्छन् (`AGENTS.md`, `docs/ops/OMNI_QUEUE.md`, `docs/openapi.yaml`, `src/i18n/messages/en.json`)। 2026-11-28 सम्म तिनीहरू ओम्नी-क्यु ब्याचमा मात्र दौडिए, जहाँ एउटा कागजात PR ले पूरै ब्याचलाई रातो बनायो।

| लिपि                                          | गर्छ                                                                                                                                         |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/quality/select-doc-pinned-tests.mjs` | ट्र्याक गरिएका परीक्षण फाइलहरू सूचीबद्ध गर्दछ जसले परिवर्तन गरिएको कागजात वा सूचीलाई नाम दिन्छ, वा यसमा समावेश भएको डाइरेक्टरी               |
| `scripts/quality/run-doc-pinned-tests.mjs`    | त्यो सूचीलाई `test:unit:ci:shard`, `test:integration:ci`, `test:vitest` र `test:vitest:ui`, `package.json` बाट पढ्नुहोस् आदेशहरू चलाउनुहोस्। |

परिवर्तन गरिएका फाइलहरू पुल अनुरोधको मर्ज कमिटबाट पढिन्छन्, मर्जको विरुद्धमा पहिलो अभिभावक (`git diff --name-only --no-renames HEAD^1 HEAD`): PR ले आधार टिपको शीर्षमा के परिवर्तन गर्छ, पुन: नामाकरण गर्ने दुवै मार्गहरूसँग। कार्यले कुनै घटना SHA नाम दिदैन र केहि पनि ल्याउँदैन, र यदि चेकआउट दुई-अभिभावक मर्ज होइन भने यो असफल हुन्छ।

एउटा परीक्षणले फाईललाई पथ शाब्दिक, आयात (सापेक्ष, वा `@/` र `@omniroute/open-sse/` उपनामहरू मार्फत), वा इन्टरपोलेसनको साथ टेम्प्लेटद्वारा नाम दिन्छ, जसको स्थिर डाइरेक्टरी गणना हुन्छ (`docs/i18n/${locale}/...` नामहरू `docs/i18n`)। मद्दतकर्ताहरूको एउटा स्तर पछ्याइएको छ: `tests/` वा `scripts/` अन्तर्गतको गैर-परीक्षण मोड्युल जसले परिवर्तन गरिएको फाइललाई आयात गर्ने वा यसको मार्ग नाम दिने प्रत्येक परीक्षणलाई पिन गर्छ। परीक्षण चलाउने पक्षमा चयन त्रुटिहरू। यो कामको कुनै सुइटले सङ्कलन गर्ने फाइल (e2e spec, उप-प्याकेजको परीक्षण) कार्य सारांशमा सूचीबद्ध गरिएको छ र चलाइएको छैन।

खाली चयनले कुनै पनि स्थापना गर्नु अघि कार्य समाप्त गर्दछ। भिन्नतामा कोडको साथ काम छोड्छ: एकाइ, Vitest र एकीकरण कार्यहरूले प्रत्येक परीक्षण चलाउँछ।

के छनोटले अझै देख्न सक्दैन, र त्यसैले अझै पनि ब्याचमा मात्र चल्छ:

- कागजात दुई वा बढी सहायक मोड्युलहरू मार्फत पुग्यो (एक सहायकको सहायक);
- लिपिद्वारा पढिएको कागजातले लिपिको मार्गलाई शाब्दिक रूपमा नाम नदिइकन परीक्षण स्पोन गर्छ, वा परीक्षणले आयात गर्ने `src/` वा `open-sse/` अन्तर्गतको मोड्युलद्वारा।

### रातको कार्यप्रवाह (अनुसूचित, सल्लाहकार)

यी क्रोन तालिका (र `workflow_dispatch`) मा चल्छन्, PRs मा कहिल्यै हुँदैन। सबै सल्लाहकार छन्।

| कार्यप्रवाह            | प्रमाणीकरण गर्दछ                                                                                                                                      | अवरुद्ध गर्दै |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `nightly-property`     | अनियमित बीज + उच्च रन गणना संग द्रुत-जाँच सम्पत्ति परीक्षण                                                                                            | **सल्लाह**    |
| `nightly-resilience`   | हिप-वृद्धि गेट, अराजकता दोष-इंजेक्शन, k6 load/soak                                                                                                    | **सल्लाह**    |
| `nightly-llm-security` | promptfoo इंजेक्शन गार्ड (ब्लक मोड) + garak प्रोब (प्रदायक गोप्य बिना छोडियो)                                                                         | **सल्लाह**    |
| `nightly-schemathesis` | OpenAPI अनुबंध फजिङ (स्कीमाथेसिस) प्रत्यक्ष OmniRoute विरुद्ध `docs/openapi.yaml` — सतह विशिष्ट उल्लङ्घनहरू / अनह्यान्डल 500s (Fase 8 B.4) प्रयोग गरी | **सल्लाह**    |
| `nightly-mutation`     | स्ट्राइकर उत्परिवर्तन-परीक्षण स्कोर फास्ट एकाइ लेन — मा जीवित म्युटेन्टहरू कमजोर दाबीहरू                                                              | **सल्लाह**    |
| `nightly-compat`       | समर्थित `engines.node` दायराहरूमा नोड इन्जिन अनुकूलता म्याट्रिक्स                                                                                     | **सल्लाह**    |

प्रदर्शन आधारभूत रेखाहरू (heap, TTFB, निर्माण समय) रेकर्ड गरिएको छ, गेट गरिएको छैन: [`PERF_BASELINE.md`](../ops/PERF_BASELINE.md) (`npm run perf:lts-baseline`) हेर्नुहोस्।

---

## वेग चरण (2026-08-30 → v4.0 LTS): प्रत्येक आधार रेखा 20% द्वारा ढीला

मालिकको निर्णय (2026-08-30): v4.0 मोड्युलराइजेसन सम्म, ढुवानी गति ऋण रेखा होल्ड गर्नु भन्दा बढी महत्त्वपूर्ण छ। हरेक** संख्यात्मक** र्याचेट आधाररेखा एक लेखा योग्य पासमा 20% द्वारा ढीला गरिएको थियो, र चरण `config/quality/quality-baseline.json` मा घोषित गरिएको छ:

```json
"_policy": { "phase": "velocity", "since": "2026-08-30", "until": "4.0.0",
             "relaxPct": 20, "requireTighten": false }
```

| के परिवर्तन भयो                                                                                                                                                        | कहाँ                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `metrics.*.value` — low-is-राम्रो गणना × 1.2, उच्च-is-राम्रो प्रतिशत ÷ 1.2 (कभरेज फ्लोर 60 राखिएको छ, `eslintErrors` रहन्छ 0, `eslintWarnings` 0 → 20% जमेको दमन गणना) | `quality-baseline.json` (`_relax_velocity_2026_08_30` note lists every before → after)                 |
| `count` ×1.2 / `percentage` ×1.2                                                                                                                                       | `complexity-baseline.json`, `duplication-baseline.json`                                                |
| `cap`, `testCap`, हरेक `frozen[*]` / `testFrozen[*]` लाइन टोपी × 1.2                                                                                                   | `file-size-baseline.json`                                                                              |
| प्रति-फाइल / प्रति-TS-कोड गणना × 1.2                                                                                                                                   | `api-typecheck-baseline.json`, `dashboard-typecheck-baseline.json`, `open-sse-typecheck-baseline.json` |
| `THRESHOLD` 36 → 30                                                                                                                                                    | `scripts/check/check-openapi-coverage.mjs`                                                             |
| `--require-tighten` सल्लाहकार बन्छ जबकि `_policy.requireTighten === false`                                                                                             | `scripts/quality/check-quality-ratchet.mjs`                                                            |
| राती `bank-ratchet-shrinks` पजहरू (यसले मापन गरिएको संकुचनलाई बैंक गर्नेछ र हेडरूमलाई पूर्ववत गर्नेछ)                                                                  | `.github/workflows/nightly-release-green.yml`                                                          |

अनुमति सूचीहरू (`eslint-suppressions.json`, `test-masking-allowlist.json`, `test-discovery-baseline.json`, …) हुन्** होइन** बजेट र छोइएन। Pass/fail नीति गेट्स (गोप्य, SQL नियमहरू, docs/env अनुबंध, i18n समानता, एकाइ परीक्षणहरू) अपरिवर्तित — एक रातो परीक्षण अझै पनि रातो परीक्षण हो।

**उपकरण**

- `npm run quality:relax-baselines -- --pct 20 --note velocity_YYYY_MM_DD [--dry-run]` — एक-शट विश्राम (`scripts/quality/relax-baselines.mjs`); एउटै नोटको साथ दुई पटक चल्न अस्वीकार गर्दछ।
- `npm run quality:headroom [-- --only deadExports,fileSize] [--json out.json --md out.md]` — प्रत्येक संख्यात्मक गेटलाई CI जस्तै मापन गर्छ र बाँकी हेडरूम प्रति गेट (`scripts/quality/baseline-headroom.mjs`) छाप्छ। रातको `baseline-headroom` कार्यले कार्यप्रवाह रन सारांशमा तालिका प्रकाशित गर्दछ र `baseline-headroom-<run_id>` को रूपमा यसको JSON/Markdown रिपोर्ट अपलोड गर्दछ, 90 दिनको लागि राखिएको छ। चेतावनी र आलोचनात्मक पङ्क्तिहरूले तिनीहरूको क्यापको 10% भित्र वा पहिले नै माथि गेटहरू पहिचान गर्दछ। यी प्रतिवेदनहरूलाई बजेट खपत हुने प्रारम्भिक चेतावनीको रूपमा समीक्षा गर्नुहोस्; अपमानजनक गेटको `_rebaseline_*` नोटहरू निरीक्षण गर्नुहोस्। कामले अब स्थायी समस्या सिर्जना वा अद्यावधिक गर्दैन; #12149 अघिल्लो रिपोर्ट इतिहास सुरक्षित गर्दछ।

**नयाँ-कोड मोड (Clean-as-You-Code) — 2026-08-30 देखि, PR द्रुत-मार्ग मात्र**

`pull_request` घटनाहरूमा `quality.yml` `--base-ref <PR base SHA>` `check:file-size`, `check:complexity-ratchets` र `check:dead-code` पास गर्छ। `check:complexity-ratchets` र `check:dead-code` को लागि गेटले HEAD मर्ज-बेससँग तुलना गर्छ।** PR ले छुने फाइलहरूमा सीमित** (`scripts/check/newCodeMode.mjs`: मर्ज-बेस एक थ्रोअवे `git worktree` मा भौतिक बनाइन्छ, ESLint/knip त्यहाँ रन HEAD मा, प्रति-फाइल गणनाहरू भिन्न हुन्छन्):

- **अवरुद्ध** — PR ले cyclomatic/cognitive उल्लङ्घनहरू वा फाइलहरूमा मृत निर्यातहरू यसलाई परिवर्तन गर्यो (`complexityNewCode=`, `cognitiveComplexityNewCode=`, `deadExportsNewCode=` लगमा);
- **सल्लाहकार** — विश्वव्यापी कुल बनाम जमेको आधार रेखा। वंशाणुगत बहावले निर्दोष PR लाई कहिल्यै रातो गर्दैन; बहाव रिलिज मेलमिलापमा पुन: जमेको छ र हेडरूम कार्य द्वारा हेरिएको छ।

`check:file-size` आधार रेफलाई आफ्नै सर्तहरूमा प्रयोग गर्दछ (`scripts/check/check-file-size.mjs`, #8522): यसले रूखमा प्रत्येक स्रोत र परीक्षण फाइल जाँच गर्दछ, `git show` को साथ PR आधारमा प्रत्येकको लाइन गणना पढ्छ, र फाइल असफल हुन्छ जब यो यसको आधारभूत छतको ठूलो भन्दा अघि बढ्छ (`frozen` / `testFrozen`/ `cap` बाहिर आधारभूत फाइलको लागि)। आकार `testCap` एक फाइल जुन पहिले नै आधारमा बगेको छ त्यसैले निर्दोष PR कहिल्यै रातो गर्दैन।

`check:boundary:ratchet` यसको एकल संख्या (`scripts/quality/measure-boundary.mjs --ratchet --base-ref <sha>`) मा समान नियम लागू गर्दछ: PR घटनाहरूमा दुबै `quality.yml` फास्ट-गेट्स र `ci.yml` lint कार्यले PR आधार SHA पास गर्दछ, आधार कमिटलाई `git archive` निर्यातबाट मापन गरिन्छ, र PR असफल हुन्छ जब यसको `open-sse → src` किनारा गणना `metrics.boundaryOpenSseToSrc` मा ठूलो गणना हुन्छ। छत माथि आधार बहाव रिपोर्ट गरिएको छ (`base drift herdado`) तर एक निर्दोष PR कहिल्यै रातो गर्दैन; push → main ले निरपेक्ष छत राख्छ, र एक समाधान गर्न नसकिने आधार SHA चेतावनीको साथ फिर्ता आउँछ। सापेक्षिक विफलतामा, गेटले निर्णय अघि `[boundary] new edge: <from> → <to>` को रूपमा आधारबाट अनुपस्थित दश आयात किनारहरू सूचीबद्ध गर्दछ र कति मेटाइयो रिपोर्ट गर्दछ। GitHub कार्यहरूमा, प्रत्येक सूचीबद्ध किनाराले त्रुटि एनोटेसन पनि उत्पादन गर्दछ, आयात गर्ने फाइलमा लिङ्क गरिएको छ जब यसको मार्ग 200-क्यारेक्टर प्रदर्शन सीमा भित्र फिट हुन्छ र कुनै लिगेसी `##[` कार्यप्रवाह-कमान्ड मार्कर समावेश गर्दैन।

एक ओम्नी-क्यु उम्मेद्वार ( `omni-queue/**` लाई धक्का, [OMNI_QUEUE.md](../ops/OMNI_QUEUE.md) हेर्नुहोस्) लाई पुल अनुरोधको रूपमा समान व्यवहार गरिन्छ: दुबै कार्यप्रवाहहरूले उम्मेद्वार आधार (`needs.changes.outputs.candidateBase`) लाई `--base-ref` को रूपमा पास गर्दछ, र `check:ts7-diagnostics-ratchet` यसको विरुद्धमा पनि चल्छ। दुई नयाँ-कोड गेटहरूको लागि तुलनाको आधार भनेको SHA आफैं हो, शीर्ष मर्ज कमिटको पहिलो अभिभावक होइन, त्यसैले ब्याचको प्रत्येक पुल अनुरोधलाई न्याय गरिन्छ।

`workflow_dispatch` रन, रिलिज-ग्रीन स्वीप र रातको हेडरूम कार्यको कुनै PR आधार छैन र निरपेक्ष (ग्लोबल) तुलना राख्नुहोस्। कभरेज, नक्कल र प्रकार-कभरेज अहिलेको लागि विश्वव्यापी रहन्छन् (उनीहरूको उपकरणले सस्तोमा प्रति-फाइल भिन्नता उत्पादन गर्दैन) समान उपचारको लागि — उम्मेद्वारहरू।

**चरण v4.0 मा बन्द गर्दै (LTS = पहिले भन्दा कडा, "सामान्यमा फिर्ता" होइन)**

1. शुद्ध `release/v4.0.0` टिपमा: रेकर्डको लागि `npm run quality:headroom --json`, त्यसपछि `npm run quality:ratchet -- --update`, `check:file-size --update`, `check:complexity-ratchets --update`, `check:dead-code --update`, प्रत्येक टाइपचेक गेटको `--update` — प्रत्येक आधार रेखा मापन गरिएको मानमा झर्छ।
2. `quality-baseline.json` बाट `_policy` मेटाउनुहोस् (पुनः हतियार `--require-tighten` र राती बैंकिङ), `check-openapi-coverage.mjs` मा `THRESHOLD = 36` (वा उच्च) पुनर्स्थापित गर्नुहोस्।
3. मोड्युलराइजेशनले भुक्तान गरेको मापनभन्दा बाहिर कडा गर्नुहोस्: फाइल-साइज `cap` फिर्ता 1000 (वा 800), कभरेज फ्लोर + 5, मोड्युलराइज्ड प्याकेजहरूको लागि मृत निर्यात 0।

## र्याचेट आधाररेखा (`quality-baseline.json`)

र्याचेट इन्जिन (`scripts/quality/check-quality-ratchet.mjs`) ले `quality-baseline.json` पढ्छ
र त्यसलाई भर्खरै सङ्कलन गरिएको `quality-metrics.json` सँग तुलना गर्छ। कुनै पनि मेट्रिक
आफ्नो epsilon भन्दा बढी पछाडि गएमा बिल्ड असफल हुन्छ। `ci.yml` मा इन्जिन आधाररेखाका
अलग-अलग भागहरूमा दुई पटक चल्छ: `test-coverage` मा `--only coverage.` र
`quality-gate` मा `--except coverage.` (हेर्नुहोस्
[कभरेज र्याचेट `test-coverage` मा चल्छ](#the-coverage-ratchet-runs-in-test-coverage))।

हाल ट्र्याक गरिएका मेट्रिकहरू:

| मेट्रिक               | दिशा   | अर्थ                                     |
| --------------------- | ------ | ---------------------------------------- |
| `eslintWarnings`      | `down` | ESLint चेतावनीहरूको सङ्ख्या बढ्नु हुँदैन |
| `coverage.statements` | `up`   | स्टेटमेन्ट कभरेज घट्नु हुँदैन            |
| `coverage.lines`      | `up`   | लाइन कभरेज घट्नु हुँदैन                  |
| `coverage.functions`  | `up`   | फङ्सन कभरेज घट्नु हुँदैन                 |
| `coverage.branches`   | `up`   | ब्रान्च कभरेज घट्नु हुँदैन               |

वास्तविक सुधारपछि आधाररेखा अद्यावधिक गर्न:

```bash
npm run quality:ratchet -- --update
git add quality-baseline.json
```

`--update` फ्ल्यागले हाल मापन गरिएका मानहरू `quality-baseline.json` मा लेख्छ।
सुधारलाई आधाररेखामा समावेश गर्नु रिलिज/नाइटली कार्य हो, फिचर PR को होइन:
`--require-tighten` (चरण 6A.5) ले रिलिज मोडमा मात्र आधाररेखामा समावेश नगरिएको सुधारमा
असफल हुन्छ (push, schedule, रिलिज PR, स्थानीय रनहरू)। फिचर PR (`pr` गेट मोड) मा यसले
सुधारलाई जानकारीका रूपमा देखाउँछ र पास हुन्छ; रिग्रेसन भने दुवै मोडमा असफल हुन्छ।
वेग चरणमा यो सबै ठाउँमा सल्लाहकारी हुन्छ (`_policy.requireTighten: false`)। हेर्नुहोस्
[रिलिजमा लेखिने उत्पन्न फाइलहरू र व्युत्पन्न आधाररेखाहरू](#generated-files-and-derived-baselines-written-at-release)।

### CodeQL र्याचेट: रिफ्रेस तालिका र म्यानुअल ट्रिगर

**दायरा।** पुल रिक्वेस्टमा (`ci.yml` को `quality-gate` र `quality.yml` को
`lint-guard` मा `CODEQL_RATCHET_SCOPE: auto`) गेटले PR ले ल्याएका कुराको मूल्याङ्कन गर्छ:
PR को आफ्नै विश्लेषण (`refs/pull/N/head`, हेड कमिटमा) का खुला CodeQL अलर्टहरू, जसको
अलर्ट नम्बर आधार शाखामा खुला छैन। PR ले कम्तीमा एउटा अलर्ट ल्याएको र आधार सङ्ख्या तथा
ल्याइएका अलर्टहरूको योग `metrics.codeqlAlerts.value` भन्दा बढी भएको अवस्थामा मात्र यो
असफल हुन्छ। यसले हेडको विश्लेषणका लागि `CODEQL_RATCHET_WAIT_SECONDS` (दुवै
वर्कफ्लोमा 900; `--wait` ले यसलाई प्राथमिकता दिन्छ) सम्म प्रतीक्षा गर्छ र प्रत्येक 60
सेकेन्डमा पोल गर्छ। 5xx लाई एक पटक पुनःप्रयास गरिन्छ। विश्लेषण नभएमा वा अर्को API
त्रुटि आएमा, यसले तलको रिलिज दायरामा फर्कन्छ र लगमा त्यसो भएको उल्लेख गर्छ। आधार
पहिल्यै सीमा नाघिसकेको अवस्थामा PR दायराले PR चेकमा `::warning` एनोटेसन
("release over the CodeQL ceiling: N > M") देखाउँछ, तर PR असफल बनाउँदैन। स्थानीय रूपमा
PR को निर्णय पुन: उत्पादन गर्न:
`node scripts/check/check-codeql-ratchet.mjs --scope pr --pr <N> --head <sha> --base <branch>`।

**रिलिज दायराले कहाँ रोक्छ।** रिलिज दायराले डिफल्ट शाखाका खुला अलर्टहरूलाई सीमाविरुद्ध
गन्छ। यसले `main` मा गरिएका push मा मात्र रोक लगाउँछ: `ci.yml` र `quality.yml` ले
push मा `main` र `omni-queue/**` का लागि मात्र चल्छन्, omni-queue उम्मेदवारमा यो
चरण `continue-on-error` हुन्छ, र Release-Green ले यसलाई DRIFT वस्तुका रूपमा अभिलेख
गर्छ, जसले कहिल्यै base-red खोल्दैन। त्यसैले `main` अघि, सीमाभन्दा माथिको रिलिजले
केही रोक्दैन: 5 को आधारमा प्रत्येकले एक-एक अलर्ट थपेका दुई PR दुवै पास हुन्छन्, र
रिलिज 7 मा पुग्छ—कुनै red check बिना, पछिल्ला PR हरूमा केवल `::warning` सहित।
वैकल्पिक `validate-release-green.mjs --codeql-hard` (डिफल्टमा बन्द; मालिकको निर्णय)
ले सीमा नाघेको मापन गरिएको सङ्ख्यालाई HARD बनाउँछ, त्यसैले यसले मर्ज रोक्ने base-red
इश्यू खोल्छ। स्किप गरिएको मापन DRIFT नै रहन्छ। यसलाई
`nightly-release-green.yml` मा सक्रिय गर्दा प्रमाणीकरण चरणमा
`security-events: read` र `GH_TOKEN` पनि आवश्यक हुन्छ। ती बिना र्याचेटले स्किप गर्छ
र वस्तुले "not measured" रिपोर्ट गर्छ।

रिलिज दायराले **प्रति PR होइन, तालिकाअनुसार रिफ्रेस गरिएको रिपोजिटरी अवस्था पढ्छ।**
`gh api repos/cheaper-inference/OmniRoute/code-scanning/default-setup` ले
`state: configured`, `schedule: weekly` रिपोर्ट गर्छ: यो GitHub को default-setup
स्क्यान हो, प्रति-push विश्लेषण होइन। परिणामस्वरूप, अलर्टहरू **FIX** गर्ने PR मर्ज
भएपछि पनि अर्को तालिकाबद्ध स्क्यान नचल्दासम्म रिलिज दायराले पुरानो, उच्च सङ्ख्या पढिरहन्छ।
खुला PR हरूको मूल्याङ्कन PR दायरामा हुने भएकाले, पुरानो रिलिज सङ्ख्याले अब तिनलाई
red बनाउँदैन।

**म्यानुअल रिफ्रेस**: `gh workflow run codeql.yml --ref release/vX.Y.Z` ले
विश्लेषण पुनःचलाउँछ र केही मिनेटभित्र अलर्टहरू पुनःप्रकाशित गर्छ। पहिले
`.github/workflows/codeql.yml` पढ्नुहोस्—यसको हेडरले यो
**GitHub को "default setup" सँग द्वन्द्व हुने भएकाले** `workflow_dispatch`-मात्र
किन हो भनेर बताउँछ (`CodeQL analyses from advanced configurations cannot be processed when the default setup is enabled`)।
`push`/`pull_request`/`schedule` ट्रिगरहरू पुनर्स्थापित गर्नुअघि **मालिकको कारबाही
पहिले आवश्यक छ**: Settings → Code security → CodeQL: Default → Advanced।
त्यो स्विच नगरी `schedule:` ट्रिगर नथप्नुहोस्—यसले असफल रनहरू मात्र उत्पादन गर्नेछ।

**सङ्ख्या घटेपछि आधाररेखा कस्नुहोस्** — `node scripts/check/check-codeql-ratchet.mjs
--update` ले नयाँ मापन गरिएको सङ्ख्या `quality-baseline.json` →
`metrics.codeqlAlerts.value` मा लेख्छ, ताकि र्याचेटले पुरानो सीमासम्मको रिग्रेसनलाई
चुपचाप अनुमति नदियोस्। काम गरेको उदाहरण (2026-09-02/03): PR #12502 ले 7 वास्तविक
अलर्ट समाधान गर्यो (13 → 6 मापन गरिएका खुला); PR #12530 ले स्थिर आधाररेखालाई
11 → 6 मा कस्दै त्यससँग मिलायो; त्यसपछि बाँकी 6 लाई प्रत्येक अलर्टका औचित्यसहित
dismiss गरेर 0 खुलामा झारियो।

**Dismissal सञ्चालकको निर्णय हो (कडा नियम #14)** — dismissal टिप्पणीमा प्राविधिक
औचित्य अभिलेख नगरी CodeQL अलर्ट कहिल्यै dismiss नगर्नुहोस्: अपस्ट्रिम-प्रोटोकल
आवश्यकताका लागि `won't fix`, परीक्षण फिक्स्चरका लागि `used in tests`, र CodeQL ले
देख्न नसक्ने sanitizer का लागि `false positive` प्रयोग गर्नुहोस् (पूर्व उदाहरण:
`docs/security/ERROR_SANITIZATION.md`)।

---

## परीक्षण पुनःप्रयास नीति (WS5.4, v3.8.49)

पुनःप्रयास प्रत्येक रनरका लागि हुन्छ, कहिल्यै पनि विश्वव्यापी रूपमा लागू हुँदैन — विश्वव्यापी पुनःप्रयासले वास्तविक रिग्रेसनहरूलाई अदृश्य फ्लेकमा रूपान्तरण गर्छ:

| रनर              | नीति                                                                                                                                          | कारण                                                                                                                                            |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright (e2e) | CI मा मात्र `retries: 2`, साथै `trace: on-first-retry`                                                                                        | ब्राउजर/नेटवर्क समय निर्धारण वास्तवमै अनिश्चित हुन्छ; ट्रेससहितको कुनै पनि पुनःप्रयासले फ्लेकलाई निदान गर्न सकिने आर्टिफ्याक्टमा रूपान्तरण गर्छ |
| Vitest           | कुनै विश्वव्यापी पुनःप्रयास छैन। प्रमाणित रूपमा फ्लेकी परीक्षणले स्पष्ट प्रति-परीक्षण पुनःप्रयास पाउँछ (diff मा देखिने, PR मा समीक्षा गरिएको) | क्वारेन्टाइन सूची रिपोजिटरीमै राख्छ, कहिल्यै अपारदर्शी हुँदैन                                                                                   |
| node:test (unit) | कहिल्यै पनि पुनःप्रयास छैन                                                                                                                    | फ्लेकी युनिट परीक्षण परीक्षणमै भएको बग हो — यसलाई ठीक गर्नुहोस्, फेरि चलाएर नहेर्नुहोस्                                                         |

फ्लेक टेलिमेट्री उपलब्ध भएपछि (WS5.2/5.3) लक्षित SLO हरू: प्रति परीक्षण फ्लेक दर <1%
("अहिले नै ठीक गर्नुहोस्" सीमा), प्रति पाइपलाइन पास दर ≥95%। उद्योग सन्दर्भ मानहरू —
हाम्रा आफ्नै मापनहरूसँग पुनःक्यालिब्रेट गर्नुहोस्।

## रिलिज-स्तरीय र्याचेट ड्रिफ्ट (WS5.5, v3.8.49)

जब कुनै र्याचेट (फाइल आकार, जटिलता, eslint चेतावनीहरू) शुद्ध रिलिज
टिपमा रिग्रेस हुन्छ — अर्थात्, मर्जहरूको संयोजनले त्यसलाई रिग्रेस गराएको हो र कुनै एकल PR ले आफ्नै
ब्रान्चमा उक्त रिग्रेसन पुनरुत्पादन गर्दैन — तब सुधारको जिम्मेवारी **रिलिज क्याप्टेनको हुन्छ, एकपटक,
रिलिज ब्रान्चमा**: एक्स्ट्र्याक्सन/रिफ्याक्टरलाई प्राथमिकता दिनुहोस्; दस्तावेजीकृत
औचित्य प्रविष्टिसहित मात्र पुनःबेसलाइन गर्नुहोस्। संयोजन ड्रिफ्टलाई योगदानकर्ताको PR माथि कहिल्यै नथोपर्नुहोस्, र प्रत्येक
PR का लागि पुनःबेसलाइन कहिल्यै नगर्नुहोस् (त्यसले वास्तविक रिग्रेसनहरू लुकाउँछ)। पहिले छुट्याएर पहिचान गर्नुहोस्: तपाईंको PR ले यो निम्त्याएको हो भनी मान्नुअघि
प्रोब worktree मा शुद्ध टिपविरुद्ध असफलता पुनरुत्पादन गर्नुहोस्।

## उत्पन्न फाइलहरू र व्युत्पन्न आधाररेखाहरू (रिलिजको समयमा लेखिने)

योजना 2026-11-13 ("व्युत्पन्न सङ्ख्या र पाठहरू रिलिजको समयमा मात्र समाधान गरिने"): एउटा सुविधा PR ले
**स्रोत** — `src/shared/constants/providers.ts`, `docs/openapi.yaml`, सीप क्याटलग,
फ्री-टियर क्याटलग, र नयाँ e2e स्पेक — परिवर्तन गर्छ। यसले उक्त स्रोतबाट गणना गरिने फाइलहरू पुनःउत्पन्न
गर्दैन, र मापन गरिएको सुधारलाई आधाररेखामा समावेश गर्दैन। ती फाइलहरू रिलिज रिफ्रेस
(`release:refresh-derived`) वा रात्रीकालीन रिफ्रेस PR द्वारा एकपटक पुनःलेखिन्छन्। यसअघि, प्रत्येक सहोदर
PR ले आफ्नै पुनःउत्पन्न प्रतिलिपि बोकेको हुन्थ्यो र अर्को मर्जसँग द्वन्द्व हुन्थ्यो (2026-11-13: 321 मध्ये
30 वटा खुला PR ले `PROVIDER_REFERENCE.md` पुनःलेखे, 26–28 वटाले README का रेखाचित्रहरू पुनःलेखे)।

**गार्ड।** `check:pr-derived-paths` (`pr-test-policy` जॉब) ले
`config/quality/derived-paths/` मा रहेको कुनै परिवारको फाइल छोएको सुविधा PR लाई असफल बनाउँछ:

| परिवार      | फाइलहरू                                                                                                                                                                                                                                                  | पुनःलेख्ने प्रक्रिया                                                                                                                                                                         |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `generated` | `docs/reference/derived-facts.json`; `docs/reference/reach-facts.json`; `docs/badges/docker-pulls.json`; `docs/reference/PROVIDER_REFERENCE.md`; उत्पन्न गरिएका बाह्र README SVG हरू; `skills/*/references/**`; आफू अनुकूल ब्लक नभएका `SKILL.md` फाइलहरू | `release:refresh-derived` (facts, docker-pulls), `node scripts/release/reach-facts.mjs` (रात्रीकालीन), `gen:provider-reference`, `docs:readme-diagrams`, `generate-agent-skills.mjs --apply` |
| `baselines` | `config/quality/e2e-timings.json`                                                                                                                                                                                                                        | `balance-e2e-shards.mjs --sync` (`syncE2eTimings()`)                                                                                                                                         |

लेखकहरू (`release/v*`, `chore/derived-*`, र आधाररेखाहरूका लागि `chore/bank-ratchet-*`) लाई छुट
दिइन्छ; त्यसैगरी एउटा मात्र परिवार र त्यसका सहायक फाइलहरू परिवर्तन गर्ने PR लाई पनि छुट दिइन्छ
(`generated` का लागि: जेनेरेटर स्क्रिप्टहरू, तिनका परीक्षणहरू, एजेन्ट-सीपका इनपुटहरू —
`src/shared/constants/agentSkills.ts`, हातैले लेखिएका `skills/**` कागजातहरू,
`docs/openapi.yaml` — र `changelog.d/**`), उदाहरणका लागि, पुनःउत्पन्न गरिएको SVG सहितको हिरो
लेआउट परिवर्तन, वा पुनःउत्पन्न गरिएका `SKILL.md` फाइलहरू पढ्ने परीक्षणसहितको सीपसम्बन्धी सुधार।
हातैले लेखिएको `<!-- skill:custom-start -->` ब्लक भएको `SKILL.md` परिवारमा पर्दैन: यसको आफू अनुकूल
ब्लक सुविधासँगै सम्पादनयोग्य रहन्छ।

अनाथ सफाइलाई पनि परिवारहरूद्वारा जाँचिँदैन: मर्ज बेसमा त्यो मिरर रहेको र `<doc>` अब PR को
हेडमा नरहेको अवस्थामा PR ले `docs/i18n/<locale>/<doc>` मेटाउन सक्छ, र त्यस्ता कागजातहरूलाई
`sources` बाट हटाउन `.i18n-state.json` मात्र सम्पादन गर्न सक्छ। गार्डले ती फाइलहरू
`orphan-cleanup` अन्तर्गत सूचीबद्ध गर्छ। अझै अस्तित्वमा रहेको कागजातको मिरर मेट्नु उल्लङ्घन नै
रहन्छ: त्यो अवस्था अरू कुनै पाइपलाइनले ट्र्याक गर्दैन, र `llm.txt` तथा `CHANGELOG.md` मिररहरूका
आफ्नै लेखकहरू छन्।

**प्रत्येक गेट मोडअनुसारका जाँचहरू** (`scripts/check/lib/gateMode.mjs`; सहायक
`scripts/check/lib/derivedArtifactScope.mjs`):

| जाँच                                                                        | `release` (push, schedule, release PR, local)                                                 | `pr` (feature PR, queue batch)                                                                                                                                                                                       |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check:agent-skills-sync`                                                   | प्रत्येक स्किल generator output सँग बराबर हुनुपर्छ                                            | PR ले सम्पादन गरेका, उत्पन्न पाठ (custom block बाहिर) वा `references/` परिवर्तन भएका स्किलहरू मात्र; अन्यथा `SKIP reason=pr-mode`                                                                                    |
| `check:generated-artifacts` (README SVGs + e2e timings; needs full history) | प्रत्येक SVG आफ्नो generator सँग बराबर हुनुपर्छ; प्रत्येक spec का लागि timings entry हुनुपर्छ | PR ले सम्पादन गरेका artifacts मात्र; बाँकीका लागि `SKIP reason=pr-mode`; diff base नभए → प्रत्येक artifact को निर्णय गरिन्छ (fail-closed)                                                                            |
| README SVG byte-compare tests (`tests/unit/docs/readme-*-svg.test.ts`)      | प्रत्येक SVG                                                                                  | base resolve हुँदा PR ले सम्पादन गरेको SVG मात्र; `test-unit` को shallow PR checkout मा base नभएकाले, त्यहाँ परीक्षण `SKIP reason=base-unresolved` का साथ skip हुन्छ र `check:generated-artifacts` ले तुलना सम्हाल्छ |
| e2e timings completeness (`tests/unit/balance-e2e-shards.test.ts`)          | प्रत्येक spec का लागि entry हुनुपर्छ                                                          | SVG परीक्षणहरूकै नियम (नयाँ spec median weight का साथ चल्छ)                                                                                                                                                          |
| `check-quality-ratchet.mjs --require-tighten`                               | bank नगरिएको सुधार असफल हुन्छ ( `_policy` बाहेक)                                              | सुधार रिपोर्ट गरिन्छ, कहिल्यै असफलता हुँदैन; regression भने अझै असफल हुन्छ                                                                                                                                           |

Release mode ले split हुनुअघि यी जाँचहरूले प्रयोग गरेका verdicts, exit codes र messages कायम राख्छ; बढीमा
resolved mode को नाम दिने एउटा लाइन थपिन्छ (`[agent-skills-sync] mode=release (auto: local run)`)।
परीक्षणहरू node:test को `{ skip: releaseOnlyUnlessTouched(...) }` option मार्फत skip हुन्छन्, जसलाई
`check:test-masking` ले report-only block मा सूचीबद्ध गर्छ (यो `.skip(` पनि होइन र `{ skip: true }` पनि
होइन, त्यसैले hard skip का रूपमा गणना हुँदैन)। `check:generated-artifacts` base resolve हुने ठाउँमा चल्छ:
job `lint` (`fetch-depth: 0`) मा, `check:agent-skills-sync` पछि तुरुन्तै। स्थानीय रूपमा,
`npm run check:generated-artifacts -- --mode=pr` ले PR मा उक्त चरणले के जाँच गर्छ भन्ने देखाउँछ। `check:docs-counts` को
provider-total cross-check ("Provider reference total (doc vs live modules)") counts gate को हिस्सा हो र
त्यस gate का आफ्नै modes अनुसरण गर्छ।

परिवारमा नराखिएका, जानीजानी: मानिसहरूले निर्णय गर्ने policy files (`gate-manifest.json`, allowlists,
`admission-policy.json`, `provider-assets-provenance.jsonl`, `model-lifecycle.json`) र feature
PR ले code सँगै सम्पादन गर्नुपर्ने हुन सक्ने ceilings (`quality-baseline.json` metric entries,
typecheck/file-size/complexity baselines, `eslint-suppressions.json` — PR ले frozen violation समाधान गर्दा
pre-commit ESLint run द्वारा prune गरिन्छ)। `src/i18n/routeNamespaces.generated.json` पनि generated हो,
तर feature PR हरूमा नै रहन्छ: app ले यसलाई run time मा import गर्छ, त्यसैले refresh नहुँदासम्म पर्खन सक्दैन।

## र्याचेटका कमीहरू सञ्चित गर्ने — घट्दो दिशा (#8584)

र्याचेट आधा मात्र स्वचालित छ, र त्यो गलत आधा हो। क्याप **बढाउनु** भनेको
दस सेकेन्ड लाग्ने म्यानुअल JSON सम्पादन हो र असफल PR लाई अवरोधमुक्त गर्ने सबैभन्दा छिटो तरिका हो।
क्याप **घटाउन** कसैले `--update` चलाएर नतिजा commit गर्नुपर्छ — र
`bank-ratchet-shrinks` job उपलब्ध नहुँदासम्म कुनै workflow ले यसलाई चलाउँदैनथ्यो। मापन गरिएको परिणाम
(2026-07-25): 18 वटा frozen फाइलहरू पहिले नै 800-लाइनको नयाँ-फाइल क्यापमा वा त्यसभन्दा तल थिए, सबैभन्दा खराब
132× मा (`src/shared/validation/schemas.ts`, 19 लाइनले 2,523 को क्याप बोकेको); जटिलता
सीमा ~37 वटा पुनःबेसलाइन नोटहरूमा `1794 → 2169` पुग्यो, जसमा ठ्याक्कै एकपटक मात्र
कमी (−1) भयो; र "अर्को चक्रमा `--update` मार्फत कस्नुहोस्" 31 पटक लेखियो तर
एकपटक मात्र पालना गरियो। जुन कोडका कारण क्याप तय भएको थियो, त्यो कोडभन्दा लामो समयसम्म क्याप कायम रहँदा सम्पन्न गरिएको हरेक
विघटन चुपचाप उक्त फाइल अर्को पटक सम्पादन गर्ने व्यक्तिका लागि वृद्धि अनुमतिमा बदलिन्छ।

`nightly-release-green.yml` → job **`bank-ratchet-shrinks`** ले त्यो चक्र पूरा गर्छ:

|               |                                                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| चल्छ          | `schedule` (दिनमा 3×) + `workflow_dispatch` — जानाजानी `push` मा **होइन**                                  |
| मापन गर्छ     | उच्चतम `release/vX.Y.Z`, `release-green` कै जस्तो रिजोल्युसन + इन्जेक्सन गार्ड                             |
| लेख्छ         | `check:file-size --update` र `check:complexity-ratchets --update` (दुवै संरचनागत रूपमा घटाउन मात्र मिल्ने) |
| प्रमाणित गर्छ | `npm run check:ratchet-bank` (`scripts/quality/verify-ratchet-bank.mjs`)                                   |
| पठाउँछ        | रिलिज ब्रान्चविरुद्ध सधैँ अद्यावधिक रहने एउटा PR — बलपूर्वक अद्यावधिक गरिने, कहिल्यै स्प्याम नगरिने        |

सञ्चय प्रत्येक push मा नगरी ब्याचमा गरिन्छ, किनकि यसमा विलम्बसम्बन्धी कुनै आवश्यकता हुँदैन (8h भित्र
सञ्चित गरिएको कमी पर्याप्त हुन्छ), तर प्रत्येक merge मा चलाउँदा merge अभियानका क्रममा PR ब्रान्च बारम्बार
पुनर्निर्माण हुन्थ्यो र हरेक पटक पूर्ण ESLint वाकको लागत लाग्थ्यो। पहिचान भने
push (`release-green`) मै रहन्छ; सञ्चय मात्र ब्याचमा गरिन्छ।

### सुरक्षा प्रमाणक

job ले मानवीय हस्तक्षेपबिना baselines मा लेख्छ, त्यसैले `verify-ratchet-bank.mjs` ले
त्यसलाई स्वीकार्य बनाउँछ। यसले `--update` पछिको tree लाई `HEAD` सँग diff गर्छ र हरेक परिवर्तन निम्नमध्ये एउटा नभएसम्म
**कुनै commit बन्नुअघि नै job रोक्छ** — र कुनै PR खोल्दैन:

- `frozen` / `testFrozen` को सङ्ख्यात्मक प्रविष्टि **घटाइएको** वा **हटाइएको**
- `complexity-baseline.json` → `count` **घटाइएको**
- `quality-baseline.json` → `metrics.cognitiveComplexity.value` **घटाइएको**

अरू कुनै पनि परिवर्तन असफल हुन्छ: सङ्ख्या बढाउने, प्रविष्टि थप्ने, `cap`/`testCap` परिवर्तन गर्ने, वा
`_rebaseline_*` नोट मेटाउने/पुनर्लेखन गर्ने (ती नोटहरू प्रत्येक
सीमा किन अस्तित्वमा छ भन्ने अडिट ट्रेल हुन् र फाइल प्रविष्टिहरू रहेकै `frozen` object भित्र भण्डारण गरिएका हुन्छन्)।
क्याप बढाउन सक्ने bot विद्यमान अवस्थाभन्दा निश्चित रूपमा झन् खराब हुन्थ्यो। रिग्रेसन
गार्ड: `tests/unit/verify-ratchet-bank.test.ts`।

job ले `release/*` मा कहिल्यै push गर्दैन — कुनै मानवले PR merge गर्छ, त्यसैले गलत मापन
समीक्षा नभई समावेश हुन सक्दैन।

## अनुमोदित नीति

पूर्व-अवस्थित उल्लङ्घनहरूमा असफल हुन नसक्ने प्रत्येक गेटले फ्रिज गरिएको अनुमति सूची (जस्तै, `KNOWN_STALE_DOC_REFS`, `KNOWN_MISSING`, `KNOWN_RAW_SQL`) प्रयोग गर्दछ। नीति छ:

**मूल कारण ठीक गर्नुहोस्; उल्लङ्घन पूर्व-अवस्थित छ र उही PR मा फिक्स गर्न सकिँदैन भने मात्र अनुमति सूची प्रयोग गर्नुहोस्।**

अनुमति सूचीमा प्रविष्टि थप्दा:

1. औचित्य सहित टिप्पणी समावेश गर्नुहोस्।
2. ट्र्याकिङ मुद्दा सन्दर्भ गर्नुहोस् (जस्तै, `// #3498 — Phase 2 feature, not yet implemented`)।
3. उही PR मा प्रविष्टि हटाउनुहोस् जसले उल्लङ्घन — फिक्स गर्छ जुन सक्रिय उल्लङ्घनलाई अब दबाउन सक्दैन एक बासी प्रविष्टि आफैंमा एक दोष हो (6A.3 बासी-प्रवर्तनले एक पटक लागू गरेपछि अनाथ अनुमति सूची प्रविष्टिमा गेट असफल हुनेछ)।

गर** होइन** परीक्षणहरू छिटो पास गर्न अनुमति सूची प्रविष्टिहरू थप्नुहोस्। बढ्दो अनुमति सूचीको साथ हरियो गेट गुणस्तरको गलत अर्थ हो।

### जब तपाईंको PR मा गेट असफल हुन्छ

1. **गेट आउटपुट ध्यानपूर्वक पढ्नुहोस्** — ले तपाईंलाई कुन फाइल वा प्रतीकले नियम उल्लङ्घन गरेको छ भन्ने कुरा बताउँछ।
2. **उल्लङ्घन ठीक गर्नुहोस्** — धेरै जसो गेटहरू नियतात्मक फाइल प्रणाली जाँचहरू हुन् जुन कोड सही हुने बित्तिकै पास हुन्छ।
3. **यदि उल्लङ्घन पहिले नै अवस्थित छ** (अर्थात्, तपाईंले यो परिचय दिनुभएन तर गेटले अब यसलाई कभर गर्दछ): औचित्य टिप्पणी र ट्र्याकिङ मुद्दाको साथ अनुमति सूची प्रविष्टि थप्नुहोस्।
4. **यदि गेट एक र्याचेट हो** (कभरेज, ESLint चेतावनी, नक्कल, जटिलता): तपाईंको परिवर्तनले मेट्रिकलाई खराब बनायो। अन्तर्निहित समस्या समाधान गर्नुहोस्, वा (विरलै) `npm run quality:ratchet -- --update` चलाउनुहोस् यदि परिवर्तन जानाजानी हो र मेट्रिक डिग्रेडेसन स्वीकार्य — छ तर PR विवरणमा किन कागजात गर्नुहोस्।
5. **सल्लाहकार गेटहरू** (`continue-on-error: true`) जानकारीमूलक — हो तिनीहरू मर्जलाई रोक्दैनन् तर CI सारांशमा देखा पर्दछन्। तिनीहरूलाई जसरी पनि ठीक गर्नुहोस्।

---

## नयाँ गेट थप्ने

1. `scripts/check/check-<name>.mjs` (वा `.ts`) सिर्जना गर्नुहोस्। नीति गेटहरू 0/1 निकास गर्छन्।
   र्याचेट-शैलीका गेटहरूले `collect-metrics.mjs` मार्फत `quality-metrics.json` मा मेट्रिक उत्सर्जन गर्छन्।
2. `package.json` मा `"check:<name>": "node scripts/check/check-<name>.mjs"` थप्नुहोस्।
3. यसलाई `.github/workflows/ci.yml` मा उपयुक्त जबअन्तर्गत जडान गर्नुहोस्
   (नीति → `lint` वा `docs-sync-strict`; र्याचेट → `quality-gate`)।
4. यसमा अनुमति-सूची छ भने, पुराना प्रविष्टिहरू स्वतः पत्ता लगाउन
   `scripts/check/lib/allowlist.mjs` बाट `reportStaleEntries()` लागू गर्नुहोस्।
5. गेटको पहिचान तर्क समेट्ने परीक्षण `tests/unit/build/` मा लेख्नुहोस्।
6. यो कागजात अद्यावधिक गर्नुहोस् (सान्दर्भिक जब तालिकामा एउटा पङ्क्ति थप्नुहोस्)।

---

## एजेन्ट टुलिङ: LSP-in-the-loop (ऐच्छिक)

CI गेटहरूभन्दा बाहिर, OmniRoute ले **ऐच्छिक** `agent-lsp` स्काफोल्ड
(परियोजना-स्तरीय `.mcp.json`, Fase 7 Task 15) उपलब्ध गराउँछ। कोडिङ एजेन्टहरूलाई TypeScript भाषा सर्भर उपलब्ध गराउन `.mcp.json`
सिर्जना गर्नुहोस्, ताकि तिनले कोड लेख्नुभन्दा **पहिले** प्रतीकहरू /
डायग्नोस्टिक्स समाधान गरून् — यो `typecheck:core` को compile-before-claim सहायक हो,
जसले "आविष्कार गरिएका प्रतीक" त्रुटिहरूलाई स्रोतमै घटाउँछ। यसलाई जानाजानी
स्वतः लोड गरिँदैन (तपाईंले MCP↔LSP ब्रिज छान्नुहुन्छ र प्रमाणीकरण गर्नुहुन्छ); बिग्रिएको प्रविष्टिले
जडान त्रुटि मात्र लग गर्छ र सेसनहरूलाई कहिल्यै बिगार्दैन।

---

## युक्तिसंगतीकरण ब्याकलग (ROI समीक्षा — चरण ९ लहर ३)

यो सूची 2026-06-17 मा `ci.yml` विरुद्ध मिलान गरिएको थियो (अघिल्लो संस्करणमा
`audit:deps`, `check:tracked-artifacts`, `check:lockfile`, `check:licenses`,
`check:dead-code`, `check:cognitive-complexity`, `check:type-coverage`,
`check:codeql-ratchet`, `check:pr-evidence` छुटेका थिए)। मिलान गरिएको सेटको ROI
समीक्षाले निम्न युक्तिसंगतीकरण उम्मेदवारहरू पहिचान गर्यो। **मर्जहरू यान्त्रिक CI
परिवर्तनहरू हुन्; फ्लिप/हटाउने निर्णयहरू अपरेटरका लागि सुरक्षित गरिएका नीति निर्णयहरू
हुन्।** तलका कुनै पनि कुरा अझै लागू गरिएको छैन।

**माथि अभिलेखीकृत नगरिएका कुरा** (सल्लाहात्मक, न्यून संकेत): `docs-lint` job
(markdownlint + Vale, सम्पूर्ण job `continue-on-error`) र स्वतन्त्र scanner workflows
`semgrep.yml` / `codeql.yml` / `scorecard.yml`। `semgrepFindings: 0` मा
`quality-baseline.json` छ, तर `ci.yml` मा blocking ratchet सँग जोडिएको छैन — यो
metric हाल orphaned छ।

### मर्ज / डुप्लिकेसन हटाउने (यान्त्रिक, कम जोखिम)

प्रत्येक उम्मेदवारलाई 2026-06-17 मा live gate state विरुद्ध प्रमाणीकरण गरिएको थियो
(trust-but-verify); धेरै "स्पष्ट" मर्जहरूले लुकेको ऋण देखाए र **सिधै प्रयोग गर्न
मिल्ने परिवर्तनहरू होइनन्।**

- **`check:docs-sync` दुई पटक चल्छ** — `lint` job मा standalone र `check:docs-all` (`docs-sync-strict`) भित्र फेरि, साथै husky pre-commit hook मा। ✅ **सम्पन्न** — standalone `lint` invocation हटाइयो।
- **CVE scanning** — ❌ **स्वच्छ मर्ज होइन।** `audit:deps` ले high र critical advisories (non-PR runs मा र dependency manifest परिवर्तन गर्ने pull requests मा) तथा सबै पाँच lockfiles मा incomplete audits लाई रोक्छ। `check:vuln-ratchet` (osv) ले checked-in baseline सँगको _regression_ मा fail गर्छ र आवश्यक हुँदा हराइरहेका measurements अस्वीकार गर्छ। निश्चित npm severity threshold, स्वतन्त्र package audit receipts र OSV baseline check कायम राख्न दुवै राख्नुहोस्।

### Dependency advisory अपवादहरू

`config/quality/dependency-audit-exceptions.json` मा `audit:deps` र
`check:vuln-ratchet` ले fix लागू हुन नसकुञ्जेल अलग राख्ने advisories हरू छन्
(`scripts/lib/dependency-audit-exceptions.mjs`)।
प्रत्येक entry ले एउटा version भन्दा कमको package, त्यसले समेट्ने GHSA ids, त्यसलाई
require गर्न अनुमति भएका dev parents, एउटा `expiresAt`, tracking issue र कारण उल्लेख
गर्छ। Entry निम्न अवस्थाहरूमा मात्र लागू हुन्छ:

- त्यस lockfile मा fix भन्दा कम version को package का प्रत्येक copy `dev: true` हो र सूचीबद्ध dev parents ले मात्र त्यसलाई require गरेका छन् (production path भए gate fail हुन्छ);
- advisory सूचीबद्ध छ र critical छैन (नयाँ वा critical advisory ले अझै रोक्छ);
- यो expire भएको छैन, र `retireWhenLatest` मा भएका नवीनतम releases ले अझै fixed major मा निर्भर गर्दैनन्।

Entry थप्ने वा विस्तार गर्ने निर्णय owner को हो। हालको entry: `tar` 8.0.0 भन्दा कम (#21921)।

- **Cycle detection** — ✅ **सम्पन्न** (#15159 G-01/G-02)। यहाँको पुरानो पाठले `check:cycles` लाई "the green, curated" gate भनेको थियो र `check:circular-deps` (dpdm) ले 91 cycles रिपोर्ट गरेको कारण यसलाई blocking राख्नुपर्ने औचित्य दिएको थियो। त्यो green **false green** थियो: `check:cycles` ले 5 वटा subdirectories (450 files) scan गर्थ्यो, static `import|export … from` मात्र match गर्थ्यो र हरेक `@/` तथा `@omniroute/open-sse/` specifier हटाउँथ्यो, त्यसैले repo मा प्रमुख रहेका dynamic-import + alias cycles देख्न सक्दैनथ्यो। सुधार गरिएको छ: gate ले अब `src` + `open-sse` (5023 files) मा विचरण गर्छ, TypeScript AST बाट specifiers सङ्कलन गर्छ (त्यसैले `import("…")` गनिन्छ र type-position `typeof import("…")` गनिँदैन), र tsconfig `paths` resolve गर्छ। यसले 0 होइन, **14** cycles भेट्टाउँछ। 14 वटा पूर्व-अवस्थित cycles लाई gate PR मा सुधार्न नसकिने भएकाले `check:cycles` अब **ratchet** (`--ratchet`, `quality-baseline.json` मा ceiling `metrics.cycles.value = 14`, `direction: down`) हो — यसले कुनै _regression_ रोक्छ र संख्या घट्न मात्र सक्छ। CI ले `npm run check:cycles:ratchet` चलाउँछ। Burn-down **A-01** सँगै अघि बढ्छ। `check:circular-deps` (dpdm) फराकिलो दोस्रो रायका रूपमा सल्लाहात्मक नै रहन्छ।
- **Complexity** — ✅ **सम्पन्न** (`check:complexity-ratchets` / `eslint.complexity-ratchets.config.mjs`): एउटा ESLint walk, ruleId अनुसार count गर्छ, त्यसैले cyclomatic+max-lines र cognitive baselines स्वतन्त्र रहन्छन्; व्यक्तिगत `check:complexity` / `check:cognitive-complexity` स्थानीय `--update` का लागि कायम छन्।
- **`/api` anti-hallucination** — ✅ **सम्पन्न** (`check:api-docs-refs` + `scripts/check/lib/apiRoutes.mjs`): `src/app/api` को एउटा FS inventory, openapi-routes + docs-symbols ले अझै स्वतन्त्र रूपमा report गर्छन्; individuals स्थानीय runs का लागि कायम छन्।
- **`check:node-runtime` 11 वटा jobs मा चल्छ** — ⚠️ **कम ROI।** प्रत्येक छुट्टै runner हो र check <1s को छ; सस्तो per-job guard गुमाउने बदलामा कुल बचत ~10s मात्र हुन्छ। यो churn उपयोगी छैन।
- **CI lint मा `typecheck:noimplicit:core`** — ✅ **lint job बाट हटाइयो** (advisory `continue-on-error` थियो); blocking type surface `typecheck:core` + `check:type-coverage` हो। Local script कायम राखिएको छ।

### फ्लिप / निर्णय (अपरेटर नीति)

- `check:openapi-security-tiers` (advisory) — ❌ **स्वच्छ रूपमा flip गर्न मिल्दैन।** यसले 0 exit गर्छ, तर `LOCAL_ONLY_API_PREFIXES` अन्तर्गतका धेरै `traffic-inspector` routes मा `x-loopback-only: true` annotation नभएको चेतावनी दिन्छ। यसलाई enforce गर्नुअघि `openapi.yaml` मा ती annotations थप्नुपर्छ।
- `typecheck:noimplicit:core` (advisory) — blocking `check:type-coverage` ratchet ले धेरै हदसम्म समेटिसकेको छ। यसलाई ratchet मा flip गर्ने वा दोहोरिएको दोस्रो `tsc` pass हटाउने।
- `test:vitest:ui` (अब **blocking**) — पूर्व-अवस्थित failures लाई `vitest.config.ts` मा `// #8618` tracking comments सहित स्पष्ट रूपमा exclude गरिएको छ; नयाँ failures ले job fail गराउँछन्।
- `check:secrets` (gitleaks, 3 वटा documented false-positives मा blocking ratchet frozen) — 0 मा पुग्न ती 3 लाई allowlist गर्ने वा advisory मा demote गर्ने। GitHub native secret-scanning + `check:public-creds` सँग overlap हुन्छ।
- `check:pr-evidence` (blocking, PR-body prose मा greps गर्ने) — false-positive को जोखिम उच्च छ; हटाइएमा Hard Rule #18 को enforcement कमजोर हुन्छ, त्यसैले यो वास्तविक policy call हो।
- `semgrep` (advisory standalone) — OWASP families का लागि CodeQL सँग overlap हुन्छ; यसको baseline लाई ratchet सँग जोड्ने वा हटाउने।

---

## सम्बन्धित दस्तावेज

- आपूर्ति श्रृंखला (प्रोभेन्स, SBOM, Trivy, स्कोरकार्ड): [`docs/security/SUPPLY_CHAIN.md`](../security/SUPPLY_CHAIN.md)

#### `check-key-completeness` — कुञ्जी-सेट समानता गेट

`scripts/i18n/check-key-completeness.mjs` (`npm run i18n:check-keys`, काम `i18n-ui-coverage`)। प्रत्येक `src/i18n/messages/<locale>.json` को पात कुञ्जी सेटलाई `en.json` सँग तुलना गर्छ र कुनै पनि अनुपस्थित वा अतिरिक्त पातमा असफल हुन्छ, चाहे जब कुञ्जी थपिएको थियो। `__MISSING__:` प्लेसहोल्डरहरू वर्तमानको रूपमा गणना गर्छन् (तिनीहरूको सामग्री अनुपात गेटको व्यवसाय हो)। यो दुई diff-based/percentage गेटहरूको पूर्ण पूरक हो: `check-ui-keys-coverage` 80 % फ्लोर प्रति लोकेल लागू गर्दछ ( ~ 13,000 मध्ये 43 अनुपस्थित कुञ्जीहरू अझै 99.7 % पढ्छन्) र `check-new-key-coverage` PR ले `en.json` मा थप्ने कुञ्जीहरूलाई मात्र न्याय गर्दछ। यसको शाखा काटिएको दिनको `en.json` बाट लोकेल ब्याच उत्पन्न हुन्छ र आधारले कुञ्जीहरू थपिरहँदा दिनसम्म अनुवाद गर्छ; ब्याच PR ले कुनै कुञ्जी थप्दैन, त्यसैले ब्याच 1 (#13044) ले नौ स्थानहरूमा 43 कुञ्जीहरू छोटो र ब्याच 2 (#13660) 10 कुञ्जीहरू आठ (2026-09-15) मा छोटो हुँदा दुवै भाइबहिनी चुपचाप बसे। `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers` सँग रातो फिक्स गर्नुहोस्; एक `extra` पात भनेको स्रोतले यसलाई छोडेको हो — `sync-ui-keys` यसलाई छोड्छ (`--prune-extra`, पूर्वनिर्धारित)। `--warn` असफल बिना रिपोर्ट। `--catalog=cli` `bin/cli/locales` (`npm run i18n:check-keys:cli`) मा उही तुलना चलाउँछ; दुबै चरणहरू काम `i18n-ui-coverage` मा बस्छन्। निरपेक्ष जाँच रिलीज मोड मात्र हो: एक सुविधा PR ले `SKIP reason=pr-mode` देख्छ र फिक्स रिलिज रिफ्रेस वा अनुवाद तरंगमा चल्छ, PR सुविधामा कहिल्यै हुँदैन; एक PR जसले लोकेल क्याटलगहरू परिवर्तन गर्दछ तिनीहरूमध्ये प्रत्येकलाई मर्ज आधारको सट्टामा न्याय गरिएको छ (कार्य `i18n-ui-coverage` अन्तर्गत "दुई मोडहरू" हेर्नुहोस्)।

#### `check-new-key-coverage` — नयाँ-कुञ्जी i18n गेट

`check-ui-value-drift` को दाजुभाइ। त्यो एक अंग्रेजी मूल्य समात्छ कि थियो** पुन: लेखिएको** जबकि यसको अनुवादहरू पछाडि छोडियो; यसले एउटा अंग्रेजी कुञ्जी समात्छ जुन थियो** थपियो** जबकि केही स्थानीयहरूले यसलाई कहिल्यै प्राप्त गरेनन्।

`check-ui-keys-coverage` यो वर्ग देख्न सक्दैन: यसले प्रति लोकेल प्रतिशत फ्लोर लागू गर्छ, र ~ 13,000 बाट एघार अनुपस्थित कुञ्जीहरू 99.9% मा कभरेज छोड्छ। प्रति भाषा प्रतिशतले "यस सुविधालाई अनुवाद नगरिएको पठाइएको" — व्यक्त गर्न सक्दैन, सम्पूर्ण सुविधाले कुनै पाठ बिना नयाँ लोकेलमा अवतरण गर्न सक्छ र संख्यालाई कहिल्यै सार्न सक्दैन।

यसले सङ्केत गरेको घटना: अर्केस्ट्रेशन क्यानभासको चरण 3 ले त्यस समयमा अवस्थित 42 स्थानहरूमा यसको एघार कुञ्जीहरू अनुवाद गर्यो। घन्टा पछि EU-भाषा ब्याच (#13044) ले 51 लोकेलहरूमा रिपो लियो, र नौ नयाँ आगमनहरू (`el`, `et`, `ga`, `hr`, `lt`, `lv`, `mt`, `sl`, `sr`) ले तिनीहरूलाई कहिल्यै प्राप्त गरेनन्। `deepMergeFallback` अनुपस्थित कुञ्जीको लागि अंग्रेजीलाई प्रतिस्थापन गर्दछ, त्यसैले असफलता मोडलाई खाली UI — वास्तविकको सट्टा अनुवाद नगरिएको UI थियो, र निर्माणद्वारा मौन थियो।

यो आफ्नो दाजुभाइ जस्तै छ** भिन्न-अभिज्ञ** , काम गर्ने रूखको बिरूद्ध मर्ज आधारमा अङ्ग्रेजी तुलना गर्दै, त्यसैले पूर्व-अवस्थित ग्यापहरू स्थिर रहन्छन् र गेटलाई खोल्न कुनै माइग्रेसन आवश्यक पर्दैन।

**एक `__MISSING__:<english>` मार्करले यसलाई सन्तुष्ट गर्दैन (2026-09-17 देखि)।** यो 2026-09-16 मा आठ सुविधा PRs सम्म 61 कुञ्जीहरू थपे र मार्करलाई अनुवादको सट्टामा सबै 65 लोकेलहरूमा स्ट्याम्प गरिएको: यो गेटले सबैलाई स्वीकार गर्‍यो, PRs लाई रोकेको छैन, र प्रत्येक BR रिलिजमा वास्तविक- — लागि ब्लक गर्न असफल भयो। 3.2 % — 2.5 % > + )। मार्करलाई अब अनुपस्थित अनुवादको रूपमा न्याय गरिन्छ। 2026-11-13 देखि मात्र रिलीज मोड: PR ले `SKIP reason=pr-mode` देख्छ, र रिलीजमा PR (`BASE_REF=origin/main`) गेटले चक्र थपिएको प्रत्येक कुञ्जीलाई न्याय गर्दछ। रिलिज रिफ्रेसमा रातो फिक्स गर्नुहोस् वा `node scripts/i18n/sync-ui-keys.mjs --locale=<codes> --translate-markers --batch-size=40` सँग अनुवाद तरंग, वा `npm run i18n:translate-new-keys` सँग समानान्तरमा सबै लोकेलहरू (`scripts/i18n/translate-new-keys.sh`, पृथक-सुरक्षित, `OMNIROUTE_TRANSLATION_*` env बिना सुरु गर्न अस्वीकार गर्दछ)। एउटा कुञ्जी जुन अङ्ग्रेजीमा रहनुपर्छ (पिन गरिएको product/engine/flag नाम) `scripts/i18n/untranslatable-keys.json` मा पर्छ, मार्करको पछाडि कहिल्यै हुँदैन। `vi` मार्करहरूलाई पूर्ण रूपमा प्रतिबन्धित गर्दछ (`tests/unit/i18n-vi-completeness.test.ts`)।

#### `check-vitest-exclusions` — पार्क गरिएको-परीक्षण गेट

`vitest.config.ts` को `exclude` सूचीमा भएको फाइल एक परीक्षण हो जुन चल्दैन, र यो रूख पढ्ने जो कोहीलाई कभरेज जस्तो देखिन्छ। `// #8618 — pre-existing failure; remove this exclusion when fixed` कमेन्टको पछाडि जम्मा भएका ६२ फाइलहरू। मुद्दा #8618 2026-08-11 मा बन्द गरिएको थियो जबकि यो ट्र्याक गरिएको सूची 45 प्रविष्टिहरू बाट 62 मा बढ्यो, प्रत्येक नयाँले एक मृत मुद्दामा औंल्याउदै टिप्पणी प्राप्त गर्दछ। जब सूची अन्ततः फाइल द्वारा फाइल मापन गरियो (#13204),** 62 मध्ये 51 कुनै स्रोत परिवर्तन बिना हालको रूख विरुद्ध पारित भयो** ।

गेटलाई वास्तविक फाइलमा समाधान गर्ने प्रत्येक बहिष्कार चाहिन्छ (a) ट्र्याकिङ समस्याको नाम दिनुहोस् र (b) `config/quality/vitest-exclusions.json` मा यसको मापन गरिएको स्थितिमा देखा पर्दछ, त्यसैले 60-प्रविष्टि एरेमा एक थप लाइनको सट्टा एक समर्पित फाइलमा समीक्षा गर्न सकिने भिन्नता हो। यसले जानाजानी बहिष्कृत परीक्षणहरू — पुन: चलाउँदैन जुन ~ 10 मिनेट खर्च हुन्छ र आवधिक काममा पर्दछ; प्रत्येक अन्तिम मापन गर्दा सूची रेकर्ड।
