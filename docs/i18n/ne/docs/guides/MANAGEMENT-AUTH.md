# Management Authentication (नेपाली)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/MANAGEMENT-AUTH.md) · 🇪🇹 [am](../../../am/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇦 [ar](../../../ar/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇿 [az](../../../az/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇬 [bg](../../../bg/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇩 [bn](../../../bn/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇦 [bs](../../../bs/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇿 [cs](../../../cs/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇰 [da](../../../da/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇪 [de](../../../de/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇷 [el](../../../el/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇸 [es](../../../es/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇪 [et](../../../et/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇷 [fa](../../../fa/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇮 [fi](../../../fi/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇷 [fr](../../../fr/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇪 [ga](../../../ga/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [gu](../../../gu/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ha](../../../ha/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇱 [he](../../../he/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [hi](../../../hi/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇷 [hr](../../../hr/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇺 [hu](../../../hu/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇲 [hy](../../../hy/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇩 [id](../../../id/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ig](../../../ig/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇹 [it](../../../it/docs/guides/MANAGEMENT-AUTH.md) · 🇯🇵 [ja](../../../ja/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇪 [ka](../../../ka/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇭 [km](../../../km/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [kn](../../../kn/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇷 [ko](../../../ko/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇹 [lt](../../../lt/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇻 [lv](../../../lv/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ml](../../../ml/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [mr](../../../mr/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇾 [ms](../../../ms/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇹 [mt](../../../mt/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇲 [my](../../../my/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇱 [nl](../../../nl/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇴 [no](../../../no/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [or](../../../or/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [pa](../../../pa/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇭 [phi](../../../phi/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇱 [pl](../../../pl/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇹 [pt](../../../pt/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇴 [ro](../../../ro/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇺 [ru](../../../ru/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇰 [si](../../../si/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇰 [sk](../../../sk/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇮 [sl](../../../sl/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇸 [sr](../../../sr/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇪 [sv](../../../sv/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇪 [sw](../../../sw/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ta](../../../ta/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [te](../../../te/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇭 [th](../../../th/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇷 [tr](../../../tr/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇰 [ur](../../../ur/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇿 [uz](../../../uz/docs/guides/MANAGEMENT-AUTH.md) · 🇻🇳 [vi](../../../vi/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [yo](../../../yo/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/MANAGEMENT-AUTH.md)

---

ओम्नीराउटमा **चारवटा प्रमाणिकरण परिवारहरू** छन् जसले व्यवस्थापन मार्गहरूलाई अधिकार दिन सक्छन्।
तिनीहरू एकअर्कासँग साट्न मिल्दैनन्। अनुमान API कुञ्जीहरू (`sk-…`) ले सर्भरलाई व्यवस्थापन गर्दैनन्
जबसम्म तिनीहरूलाई स्पष्ट रूपमा `manage` वा `admin` स्कोप प्रदान गरिएको छैन।

प्रामाणिक कार्यान्वयन: `src/lib/api/requireManagementAuth.ts`।

| प्रमाणिकरण | सामान्य रूप | कहाँ सिर्जना गरियो | अभिप्रेत प्रयोग | व्यवस्थापन क्षमता |
| --------------------- | ----------------------------------- | --------------------------------------------------- | ब्राउजर UI | पूर्ण ड्यासबोर्ड व्यवस्थापन, CSRF, स्थानीयता, र सधैं-सुरक्षित-मार्ग नियमहरूको अधीनमा |
| ड्यासबोर्ड JWT सत्र | `auth_token` कुकी | ड्यासबोर्ड लगइन | स्थानीय CLI | स्थानीय व्यवस्थापन मात्र |
| CLI मेसिन-आईडी टोकन | आन्तरिक / स्थानीय | CLI बुटस्ट्र्याप (`omniroute` उही मेसिनमा) | रिमोट CLI र व्यवस्थापन API | मार्गको आवश्यक `read`, `write`, वा `admin` स्कोप पूरा गर्नुपर्छ |
| स्कोप गरिएको पहुँच टोकन | `oma_live_…` | **सेटिङ्स → पहुँच टोकनहरू** वा `omniroute connect` | `/v1/*` अनुमान | **कुनै पनि होइन** जबसम्म कुञ्जी मेटाडेटामा `manage` वा `admin` समावेश छैन |
| अनुमान API कुञ्जी | `sk-…` (र अन्य API-कुञ्जी उपसर्गहरू) | **API प्रबन्धक / API कुञ्जीहरू** | | |

`oma_` प्रमाणिकरणहरू व्यवस्थापन/CLI प्रमाणिकरणहरू हुन्। तिनीहरू अनुमान API कुञ्जीहरू **होइनन्**।

यदि सर्भरको लागि लगइन/API-कुञ्जी प्रमाणीकरण असक्षम गरिएको छ भने, केही व्यवस्थापन मार्गहरूले
अप्रमाणित कलहरू स्वीकार गर्न सक्छन्। स्थानीय-मात्र र सधैं-सुरक्षित मार्गहरूले अझै पनि
आफ्नै नियमहरू लागू गर्छन्। त्यसैले यी मध्ये कुनै एक प्रमाणिकरण प्रस्तुत गर्नु विश्वव्यापी रूपमा
अनिवार्य छैन, र आवश्यक स्कोप र मार्ग स्थानीयता बिना यसको स्वामित्व विश्वव्यापी रूपमा पर्याप्त छैन।

सम्बन्धित: [रिमोट मोड](./REMOTE-MODE.md) (रिमोट CLI को लागि `oma_live_…` कसरी बनाइन्छ)।

---

## स्कोप म्याट्रिक्स

API-कुञ्जी व्यवस्थापन स्कोपहरू र पहुँच-टोकन स्कोपहरू फरक शब्दावलीहरू हुन्। MCP उपकरण स्कोपहरू तेस्रो शब्दावली हो, तलको तालिकामा कुनै प्रकार्यको सट्टा `scopeMatches` मार्फत जाँच गरिन्छ। छेउछाउमा: [तीन स्कोप नेमस्पेसहरू](../frameworks/MCP-SERVER.md#three-scope-namespaces)।

### पहुँच टोकन स्कोपहरू (`oma_live_…`)

| स्कोप    | सामान्य कार्यहरू                                               |
| ------- | ----------------------------------------------------------- |
| `read`  | List/status GETs कि टोकन हेर्न अनुमति छ                        |
| `write` | म्युटेशन (create/update/delete) तल व्यवस्थापक                    |
| `admin` | पूर्ण रिमोट CLI / जडान टोकन (पासवर्ड बुटस्ट्र्याप पूर्वनिर्धारित यहाँ) |

`read` भएको टोकनले `write` मार्गलाई कल गर्न सक्दैन। रनटाइम सन्देश आकार: `Access token scope '<have>' is insufficient; '<need>' required.`

यी परिवर्तनहरूलाई `admin` चाहिन्छ (`src/server/authz/accessScopes.ts` सँग पूर्ण सूची छ):

- प्रदायक जडानहरू (`/api/providers`) र अनुकूलन प्रदायक नोडहरू (`/api/provider-nodes`);
- API कुञ्जीहरू (`/api/keys`);
- सर्भर होस्टमा लेखिएकोCLI कन्फिगरेसन (`/api/cli-tools/apply`, `guide-settings`, `hermes-agent-settings` र `backups`);
- प्रोक्सी वा लग निर्यात गन्तव्यको लागि नयाँ ठेगाना जसले यसको सुरक्षित प्रमाणहरू राख्छ। `write` को साथ, उही अनुरोधमा पुन: प्रमाण पत्र पठाउनुहोस्। रिले सधैं आफ्नो टोकन राख्छ, त्यसैले यसको लागि नयाँ ठेगाना `admin` चाहिन्छ।

### API-कुञ्जी व्यवस्थापन स्कोपहरू

| स्कोप     | अर्थ                                                                  |
| -------- | -------------------------------------------------------------------- |
| (कुनै पनि) | अनुमान मात्र। व्यवस्थापन मार्गहरू 403 फिर्ता।                               |
| `manage` | व्यवस्थापन API ( `requireManagementAuth` API-कुञ्जी शाखाको रूपमा समान गेट) |
| `admin`  | `hasManageScope` पनि सन्तुष्ट गर्दछ (व्यवस्थापन-सक्षम मानिन्छ)               |

API कुञ्जी / API प्रबन्धक UI मा कुञ्जीमा `manage` सक्षम गर्नुहोस्। स्वचालनका लागि च्याट क्लाइन्ट कुञ्जी पुन: प्रयोग नगर्नुहोस् जबसम्म तपाईंले जानाजानी त्यो दायरा प्रदान गर्नुभएको छैन।

---

## कसरी सिर्जना र रद्द गर्ने

### Dashboard JWT सत्र

1. `/login` खोल्नुहोस् र व्यवस्थापन password प्रयोग गरेर sign in गर्नुहोस् (पहिलो boot मा `INITIAL_PASSWORD`)।
2. `auth_token` कुकी HttpOnly हुन्छ। ब्राउजर dashboard ले यसलाई स्वचालित रूपमा प्रयोग गर्छ।
3. `/api/auth/logout` मार्फत log out गर्नुहोस्। प्रतिलिपि गर्न मिल्ने दीर्घकालीन secret हुँदैन।

### CLI machine-id टोकन

1. सर्भर भएकै **उही host** मा `omniroute` चलाउनुहोस् (loopback)।
2. CLI ले `~/.omniroute/` अन्तर्गत machine-id टोकन bootstrap गर्छ (chmod 600)।
3. यसले अर्को मेसिनबाट काम **गर्दैन**। रिमोट CLI का लागि Access Token प्रयोग गर्नुहोस्।

### स्कोपयुक्त Access Token (`oma_live_…`)

1. Dashboard: **Settings → Access Tokens** → सिर्जना गर्नुहोस् (नाम + स्कोप)। **Secret एक पटक मात्र देखाइन्छ।**
2. वा CLI: `omniroute connect <host>` (password → टोकन)। [रिमोट मोड](./REMOTE-MODE.md) हेर्नुहोस्।
3. Header: `Authorization: Bearer oma_live_…`
4. उही Access Tokens पृष्ठबाट रद्द गर्नुहोस् (वा CLI context मेटाउनुहोस्)।
5. सर्भरले hash मात्र भण्डारण गर्छ। Plaintext लाई password सरह सुरक्षित राख्नुहोस्।

### `manage`-स्कोप भएको API कुञ्जी

1. Dashboard: **API Manager / API Keys** → कुञ्जी सिर्जना वा सम्पादन गर्नुहोस् → `manage` (वा `admin`) सक्षम गर्नुहोस्।
2. Header: `Authorization: Bearer sk-…` (कुञ्जीको वास्तविक prefix)।
3. उही UI बाट रद्द गर्नुहोस् वा `manage` हटाउनुहोस्।
4. CLI नभएको स्वचालनका लागि न्यूनतम विशेषाधिकार अपनाउनुहोस्: GET-मात्र कार्यहरूका लागि `read` Access Token रोज्नुहोस्; caller ले `/v1` र व्यवस्थापन दुवैसँग सञ्चार गर्नैपर्ने अवस्थामा मात्र API कुञ्जीमा `manage` प्रयोग गर्नुहोस्।

---

## हेडर ढाँचा

```http
Authorization: Bearer oma_live_<secret>
Authorization: Bearer sk-<secret>
Cookie: auth_token=<dashboard-jwt>
```

व्यवस्थापन क्रेडेन्सियलहरूलाई URL पाथ वा क्वेरी स्ट्रिङमा नराख्नुहोस्। व्यवस्थापन
प्रमाणीकरण हेडर/कुकीमार्फत मात्र हुन्छ।

---

## सिधै प्रतिलिपि गरेर प्रयोग गर्न मिल्ने उदाहरणहरू

पढ्न-मात्र (प्रदायकहरूको सूची हेर्न)। `read` Access Token प्रयोग गर्नुहोस्:

```bash
curl -sS "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<read-token>"
```

परिमार्जन गर्ने (प्रदायक जडान सिर्जना गर्न)। `write`/`admin` Access Token वा
manage स्कोप भएको API key प्रयोग गर्नुहोस्:

```bash
curl -sS -X POST "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<write-or-admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","apiKey":"<upstream-key>"}'
```

इन्फरेन्स (व्यवस्थापन होइन)। सामान्य API key प्रयोग गर्नुहोस्, `manage` आवश्यक पर्दैन:

```bash
curl -sS "$OMNIROUTE_URL/v1/models" \
  -H "Authorization: Bearer sk-<inference-key>"
```

---

## हालको रनटाइम त्रुटिहरू (गोप्य प्रतिध्वनि नगर्नुहोस्)

| स्थिति                               | सामान्य स्थिति | सन्देश (सेनिटाइज)                                                       |
| ----------------------------------- | ------------ | -------------------------------------------------------------------- |
| कुनै प्रमाण छैन                         | 401          | `Authentication required`                                            |
| Invalid/expired `oma_live_…`        | 401          | `Invalid or expired access token`                                    |
| `manage`/`admin` बिना मान्य API कुञ्जी | 403          | `API key lacks 'manage' scope. Enable it in the API Keys dashboard.` |
| व्यवस्थापन मार्गमा अवैध सामान्य API कुञ्जी | 403          | `Invalid management token`                                           |
| पहुँच टोकन स्कोप धेरै कम छ               | 403          | `Access token scope '<have>' is insufficient; '<need>' required.`    |

"अमान्य व्यवस्थापन टोकन" को अर्थ वाहक थियो** होइन** व्यवस्थापन प्रमाणको रूपमा स्वीकार गरियो। यसले गर्छ** होइन** कुन परिवारलाई टकसाल गर्ने भन। माथिको तालिका प्रयोग गर्नुहोस्: अनुमान कुञ्जीहरूलाई `manage` स्कोप चाहिन्छ; रिमोट CLI `oma_live_…` चाहिन्छ; ड्यासबोर्डले सत्र कुकी प्रयोग गर्दछ।

---

## सिफारिस गरिएको न्यूनतम-अधिकार विकल्प

| कल गर्ने                                | प्रयोग                                         |
| :------------------------------------ | :-------------------------------------------- |
| ब्राउजर                                | ड्यासबोर्ड सत्र                                  |
| सर्भर होस्टमा CLI                       | मेसिन टोकन                                     |
| रिमोट सर्भरसँग कुरा गर्ने ल्यापटपमा CLI     | `oma_live_…` `omniroute connect` बाट          |
| CI / स्क्रिप्टहरू (व्यवस्थापन मात्र)         | `oma_live_…` सबैभन्दा सानो कार्य गर्ने स्कोप सहित   |
| CI जसले `/v1` र `/api` दुवैलाई कल गर्नुपर्छ | `manage` सहितको API कुञ्जी **वा** दुईवटा प्रमाणहरू |
