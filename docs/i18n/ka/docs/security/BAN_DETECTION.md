# Account-Ban / Banned-Keyword Detection (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute სკანირებს ზედა დინების შეცდომის პასუხებს სიგნალებისთვის, რომლებიც მიუთითებს პროვაიდერზე** ანგარიში სამუდამოდ მკვდარია** (შეჩერებულია / გამორთულია / აკრძალულია) და, როდესაც შეესაბამება, გადააქვს ეს კავშირი** ტერმინალის `banned` მდგომარეობა** ამიტომ ის აღარ არის შერჩეული მოთხოვნებისთვის. ეს არის ის, რაც** პარამეტრები → Resilience → აკრძალული საკვანძო სიტყვები** პარამეტრების ბარათის კონფიგურაციები ("დამატებითი საკვანძო სიტყვები, რომლებიც იწვევს ანგარიშის მუდმივი აკრძალვის აღმოჩენას. ჩაშენებული საკვანძო სიტყვები ყოველთვის გამოიყენება.").

ეს გვერდი ასახავს ჩაშენებულ სიას, გამოვლენის ნაკადს, მის ფარგლებს, როგორ დავამატოთ მორგებული საკვანძო სიტყვები უსაფრთხოდ და როგორ აღვადგინოთ დროშით მონიშნული კავშირი. თავად ტერმინალური მდგომარეობა არის ელასტიურობის მოდელის ნაწილი — იხილეთ [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("ტერმინალური მდგომარეობები").

**სიმართლის წყარო:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), პლუს `open-sse/services/errorClassifier.ts` არატერმინალური ვერიფიკაციის კლასისთვის (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) და 403 ფილიალისთვის, რომელიც მოიხმარს მას.

## ჩამონტაჟებული საკვანძო სიტყვები

ეს 7 ქვესტრიქონი ყოველთვის გამოიყენება (გადაწყვეტილების გარეშე), ნებისმიერი მორგებული სიის მიუხედავად:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> ეს სია ვითარდება, როდესაც პროვაიდერები ცვლიან აკრძალვის ფორმულირებას. ავტორიტეტული ასლი არის `ACCOUNT_DEACTIVATED_SIGNALS` `open-sse/services/accountFallback.ts` ში; ზემოთ მოცემულ ბლოკს სნეპშოტად მოეპყარით.

### არ არის აკრძალვა: ოპერატორის მიერ მოქმედი გადამოწმების მოთხოვნა

`verify your account to continue`** ადრე იყო** ზემოთ ჩამოთვლილ სიაში. ეს არ არის აკრძალვის სიგნალი და ახლა ცხოვრობს `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` ში, რომელიც კლასიფიცირდება როგორც აღდგენილი `PROJECT_ROUTE_ERROR` ვიდრე კავშირის ტერმინალიზაცია.

Google Cloud Code / Antigravity დააბრუნეთ როგორც `403 VALIDATION_REQUIRED`. ეს არის** გარდამავალი და მუშაობს ჯანსაღ, სრულად კვოტირებულ ანგარიშებზე** — გაზომილი პირდაპირი განლაგებისას (2026-09-25, `proxy_logs`): ერთმა Antigravity კავშირმა დააბრუნა 33 ამ 403-დან 10 წუთში და დარჩა `active`, ხოლო ძმა და ძმა, რომელიც ფლობდა კვოტის 100%-ს 17-ვე ფანჯარაზე, სამუდამოდ აიკრძალა** მარტოხელა** ერთი. განსხვავება მხოლოდ ის იყო, თუ რომელი მცდელობა მოხდა.

განსხვავება მნიშვნელოვანია, რადგან ტერმინალის მატჩი არის `permanent: true` (1 წლიანი გაგრილება, არასოდეს აღდგება ავტომატურად), მაშინ როცა ოპერატორი ასუფთავებს დადასტურების მოთხოვნას ბრაუზერში. აკრძალვის სიაში ფრაზის შენახვამ ასევე გახადა ღრუბლოვანი კოდის 403 განშტოება `classifyProviderError` ში მიუწვდომელი ამ ფორმულირებისთვის, რადგან `accountDeactivated` ფასდება ჯერ —, ამიტომ Gemini Code Assist-ისთვის დამატებული პროექტის მარშრუტის აღდგენა [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) და [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) ში ვერასოდეს გაშვებული იქნება.

სამი მიმდებარე,** ცალკე** სიგნალის ცხრილები _ არ არის აკრძალული საკვანძო სიტყვების ამოცნობის ნაწილი:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota ამოწურულია (`insufficient_quota`, `credit_balance_too_low`, `payment required`,…) → ტერმინალი `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** არატერმინალური** ; სიმბოლური განახლება შეიძლება აღდგეს.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** არატერმინალური** ; ოპერატორმა ხელახლა უნდა გადაამოწმოს ანგარიში ზემოთ. ცხოვრობს `open-sse/services/errorClassifier.ts` ში (დანარჩენი ორი ცხოვრობს `accountFallback.ts` ში). იხილეთ განყოფილება ზემოთ.

შენიშვნა: ჩვეულებრივი გარდამავალი ფრაზები, როგორიცაა**`rate limit`** / `429` დამუშავებულია სიჩქარის ლიმიტის / კავშირის გაგრილების ბილიკით და არიან** არა** აკრძალვის სიგნალები.

## გამოვლენის ნაკადი

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- მატჩი არის ა** რეგისტრის მგრძნობიარე ქვესტრიქონი** მოძებნეთ პასუხზე** სხეული** (`isAccountDeactivated`, `accountFallback.ts`).
- ა** ჩაშენებული** საკვანძო სიტყვა ითვლის მხოლოდ პროვაიდერის საკუთარ სიტყვებში. HTML გვერდი მოდის პროქსი ან CDN პროვაიდერის წინ, ასე რომ, ეს არ არის განაჩენი. საკვანძო სიტყვა, რომელსაც შეცდომა მხოლოდ ბრჭყალებს შორის მეორდება (`Unknown value: '...'`) არც ერთი არ არის.** საბაჟო** საკვანძო სიტყვებს არც გამონაკლისი აქვთ.
- მუდმივი `banned` ტერმინალიზაცია მუშაობს აკრძალული სიგნალის სხეულზე ნებისმიერ HTTP სტატუსზე** გარდა 408, 429 და 5xx** (გარდამავალი სტატუსი, რომელიც მხოლოდ აკრძალვის ფრაზას ციტირებს, არ არის აკრძალვა), via `markAccountUnavailable` → `checkFallbackError`. რაც უფრო ვიწრო**`deactivated`** ლეიბლი იწერება inline `chatCore.ts` ბილიკით**HTTP 401 / 403** (კლასიფიცირებული `classifyProviderError` → `ACCOUNT_DEACTIVATED`) როდესაც კავშირს არ აქვს სათადარიგო API კლავიშები და ზემოთ მოცემული პარამეტრი გამორთავს მას. გათიშვისას, ან მის ფარგლებს გარეთ, ეს გზა წერს `banned` და ტოვებს `isActive` როგორც არის. გაითვალისწინეთ, რომ `markAccountUnavailable()` გზა წერს _different_ ტერმინალის სტატუსს —**`expired`** — იგივე `ACCOUNT_DEACTIVATED` სიგნალისთვის ( `resolveTerminalConnectionStatus` საშუალებით), ასე რომ, იგივე აკრძალვა შეიძლება გამოჩნდეს როგორც `deactivated` ან `expired` იმისდა მიხედვით, თუ რომელი გზა ამუშავებს პასუხს. (ძველი კოდის კომენტარი ამბობს: "როდესაც 401 სხეული შეიცავს ამ სტრიქონებს" —, რაც ამცირებს მიმდინარე ქცევას.)
- `banned` კავშირი გამორიცხულია შერჩევიდან ყველგან, სადაც ტერმინალის სტატუსები გაფილტრულია (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Scope — რომლის პროვაიდერები სკანირებულნი არიან

**ყველა პროვაიდერი.** შემოწმება გადის ზოგადი შეცდომების დამუშავების მილსადენში, რომ ყოველი წარუმატებელი მოთხოვნა მიედინება — ში.** არა** დახურულია OAuth/subscription საფხეკები. შედეგად მიღებული ტერმინალური მდგომარეობა არის თითო** კავშირი** , არა თითო პროვაიდერზე.

ამის თქმით, ჩაშენებული _strings_ ორიენტირებულია subscription/OAuth პროვაიდერებზე რეალური აკრძალვის რისკის მქონე (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). API-გასაღების პროვაიდერი გამორთავს დეტექტორს მხოლოდ იმ შემთხვევაში, თუ მისი შეცდომის სხეული სიტყვასიტყვით შეიცავს ერთ-ერთ ქვესტრიქონს.

`autoDisableBannedScope` (`all` | `subscription`, ნაგულისხმევი `all`) აკონტროლებს თუ არა დამთხვევა `isActive=false`. `subscription` ნიშნავს შესვლის სტილის ადგილებს (ფასიანი გამოწერები და უფასო ანგარიშები, მათ შორის ვებ ქუქიების სესიები). ის კვლავ იწერს `testStatus=banned` წინასწარ გადახდილი API გასაღებებისთვის, მაგრამ ტოვებს მათ მარშრუტიზაციის აუზში. გამძლე დიზაინი არის თითო პროვაიდერზე და თითო ანგარიშზე გადაფარვა; გლობალური სია პირველი ჭრილია.

თუ `autoDisableBannedAccounts` გამორთულია (ნაგულისხმევი) ან ფარგლებს გარეთ, უარყოფილი ანგარიში ინახავს `isActive=true`. ის მაინც არ იღებს ტრაფიკს, რადგან მხოლოდ `banned` სტატუსი გამორიცხავს მას შერჩევისგან, და პერიოდული სერთიფიკატის ჯანმრთელობის ტესტი გამოტოვებს მას: დამადასტურებელი სერთიფიკატის ტესტი არ ამტკიცებს, რომ ზემოთ ნაკადმა გააუქმა უარი. ფონური სამუშაოები, რომლებიც დამოუკიდებლად იძახებენ ზემოთ დინებაში (მოდელის სინქრონიზაცია, მოდელის ჯანმრთელობის შემოწმება, კვოტის პინგები და გაღვიძება, კრედიტების გადატვირთვა, ყოველდღიური შემოწმება) ასევე გამოტოვებენ `banned` ანგარიშს. სიმბოლოს განახლება, კავშირის წარუმატებელი ტესტი ან ახალი გაგრილება არ ცვლის ჩართული ანგარიშის `banned` სტატუსს.

## მორგებული აკრძალული საკვანძო სიტყვები

საკვანძო სიტყვების დამატება ან წაშლა** პარამეტრები → Resilience → აკრძალული საკვანძო სიტყვები** (შენარჩუნებულია, როგორც გლობალური `customBannedSignals` პარამეტრი `PATCH /api/settings` მეშვეობით). ისინი არიან** დაემატა** ჩაშენებული სია — არასოდეს შემცვლელია — და ცხელი გადატვირთვა შენახვაზე (და გაშვებისას) `setCustomBannedSignals()` საშუალებით. თითოეული საკვანძო სიტყვა დახურულია 200 სიმბოლოზე; არ არსებობს მასივის სიგრძის ლიმიტი.

**⚠ ცრუ-დადებითი რისკი — აირჩიეთ კონკრეტული ფრაზები.** Detection არის ნედლეული ქვესტრიქონის შესატყვისი მთელ საპასუხო სხეულზე და დამთხვევა არის** მუდმივი** (1 წლიანი გაგრილება, ხელით აღდგენა). ფართო საკვანძო სიტყვას შეუძლია აკრძალოს სრულიად ჯანსაღი კავშირი:

- **ცუდი:** `quota`, `limit`, `error`, `denied` — ჩნდება ბევრ გარდამავალ შეცდომაში.
- **კარგი:** სრული აკრძალვის წინადადებები, მაგ. `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

ამჯობინეთ ყველაზე გრძელი ცალსახა ფრაზა, რომელსაც პროვაიდერი აბრუნებს რეალურ აკრძალვაზე. როდესაც ეჭვი გეპარებათ, ჯერ უყურეთ კავშირის `lastError`, შემდეგ დაამატეთ ზუსტი ფორმულირება.

## დროშით მონიშნული კავშირის აღდგენა

ტერმინალი `banned` / `deactivated` შტატები** არასოდეს ავტომატური აღდგენა** (ისინი გამოირიცხება პროაქტიული აღდგენის ტიკიდან — მხოლოდ `unavailable` გაგრილებები თავისთავად აღდგება). ოპერატორმა უნდა გაასუფთავოს ისინი აშკარად:

1. **ხელახლა შეამოწმეთ კავშირი** — დაფა** ტესტი** მოქმედება (`POST /api/providers/{id}/test`); წარმატებული ზონდი აბრუნებს `testStatus` `active` ზე და ასუფთავებს შეცდომის ველებს.
2. **ხელახლა ავთენტიფიკაცია/რედაქტირება სერთიფიკატები** — OAuth პროვაიდერებისთვის, შედით ხელახლა; API გასაღების პროვაიდერებისთვის შეინახეთ ახალი გასაღები. პროვაიდერის create/import მარშრუტები მითითებული `isActive = true`. მხოლოდ სიმბოლური განახლება არ ასუფთავებს ანგარიშს, რომელიც დარჩა.
3. **ხელახლა ჩართეთ კავშირი** — თუ ავტომატურად გამორთავთ `isActive = false` კომპლექტს (ფარგლები `all`, ან `subscription` OAuth/cookie/session კავშირისთვის), ისევ ჩართეთ იგი ანგარიშის დაფიქსირების შემდეგ. თუ ანგარიში დარჩა ჩართული, გამორთეთ და ისევ ჩართეთ. ნებისმიერ შემთხვევაში, რწმუნებათა სიგელების შემდეგ პერიოდულ ტესტს შეუძლია გაასუფთავოს სტატუსი, გარდა Kimi კოდირების ანგარიშებისა, რომელთა უარს არანაირი კავშირის ტესტი არ ასუფთავებს.

არ არსებობს ცალკე ღილაკი "გასუფთავებული აკრძალვის დროშის" ღილაკი — აღდგენა არის ხელახალი ტესტირება, ხელახლა ავტორიზაცია ან ხელახლა ჩართვა, რომელიც შეესაბამება [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ის ზოგადი ტერმინალის მდგომარეობის წესს.

## შემოწმების იზოლაცია (ყველა მოდელის ტესტირება)

**შემოწმებიდან წარმოშობილი წარუმატებლობა** (ყველა მოდელის ტესტირება /
მდგომარეობის შემოწმების გაგზავნები, რომლებიც `runAsProbe`-ში სრულდება) კავშირს
პულიდან არასოდეს შლის (#9817): ის **ხილვადობისთვის ფიქსირდება**
(`last_error`, `last_error_type`, `error_code`, `last_error_at`), მაგრამ
გამოტოვებს მარშრუტიზაციის **ყველა** ცვლილებას — მოლოდინის პერიოდებს,
ტერმინალურ მდგომარეობას (`banned` / `deactivated` / `credits_exhausted`),
თითოეული მოდელის ბლოკირებებს, პროვაიდერის ამომრთველს, 5-წუთიან კვოტის კეშს,
OAuth ტოკენის განახლებასა და ავტომატურ გამორთვას. დეაქტივაციას მხოლოდ რეალური
მოთხოვნის გზაზე წარმოშობილი წარუმატებლობა იწვევს. დაფიქსირებული შეცდომის
წყალობით მონიშნული ანგარიში დაფაზე ჩანს, თუმცა ის ტრაფიკის მომსახურებას
აგრძელებს.

გადაწყვეტილების ერთადერთი წერტილია `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), რომელსაც მიმართავს **ყველა** ადგილი,
სადაც შემოწმებიდან წარმოშობილმა წარუმატებლობამ შეიძლება მარშრუტიზაციის
მდგომარეობა შეცვალოს:

- `markAccountUnavailable` (`auth.ts`) — მხოლოდ დაფიქსირება (`lastError`-ში
  დაუმუშავებელი ტექსტი, `lastErrorType`, `errorCode`, `lastErrorAt`; განზრახ
  **არ არის** `backoffLevel`, რადგან ის შერჩევისას ავტომატურ შემცირებას
  აამოქმედებდა და ჩანაწერს წაშლიდა)
- `maybeAutoDisableBannedAccount` — ავტომატური გამორთვის გარეშე
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (მხოლოდ
  დაფიქსირება, ტერმინალური `credits_exhausted`-ის გარეშე), GEO_BLOCKED
  (24-საათიანი გამორიცხვის გარეშე), MODEL_NOT_FOUND (`lockModel`-ის გარეშე),
  codex 429-ის ანგარიშის როტაციაზე გადართვა (`markCodexScopeRateLimited`-ის
  გარეშე, შენახული `rate_limited_until`-ის გარეშე, სესიასთან მიბმის
  გასუფთავების გარეშე), `persistCodexQuotaState` (კვოტის მდგომარეობის
  ჩაწერისა და კეშის გაუქმების გარეშე), `recordKeyHealthStatus` (გასაღების
  მდგომარეობის როტატორი ხელუხლებელია)
- OAuth-ის განახლება — როგორც პროაქტიული განახლება შემსრულებლის საბაზო ნაწილში
  (`base.ts` `execute()`, განახლების ტოკენის როტაციის გამოყენების გარეშე),
  ისე რეაქტიული 401/403 გზა `chatCore`-ში (`expired` დეაქტივაციის გარეშე)
- `chat.ts` — პროვაიდერის ამომრთველი და 5-წუთიანი კვოტის კეში
  (`markAccountExhaustedFrom429`) არასოდეს უარესდება

დაფიქსირებული შეცდომის წყალობით მონიშნული ანგარიში დაფაზე ჩანს, თუმცა ის
ტრაფიკის მომსახურებას აგრძელებს. შენიშვნა: შემოწმების ჩანაწერი ინახავს
**დაუმუშავებელ** (მოუჭრელ) შეცდომის ტექსტს, რეალური გზის
`slice(0,100)`-ით შემოკლებისგან განსხვავებით.

ოპერატორებს, რომლებიც ყველა მოდელის ტესტირებას ტექნიკური მომსახურების
ინსტრუმენტად იყენებენ, შეუძლიათ ისტორიული ქცევა აღადგინონ (შემოწმება ჩაითვლება
რეალურ გენერაციად) ერთ-ერთი შემდეგი გზით:

- `probeCanDisable` პარამეტრი (`POST /api/settings`
  `{"probeCanDisable": true}`-ით, ან პირდაპირი `key_value` DB რედაქტირება), ან
- ფუნქციური ალამი **`PROBE_CAN_DISABLE=true`** (env ან DB გადაფარვა;
  პარამეტრზე პრიორიტეტულია).

ავარიულად უსაფრთხო ქცევა: თუ ალმის ან პარამეტრების მოძიება შეცდომას გამოიწვევს,
იზოლაცია ჩართული რჩება.

## საწყისი ფაილები

| დანიშნულება                                            | ფაილი                                                                                                         |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| სიგნალების ცხრილები + დამთხვევა                        | `open-sse/services/accountFallback.ts`                                                                        |
| ტერმინალიზაცია / მუდმივი შენახვა                       | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| ავტომატური გამორთვის არეალი                            | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| ჩაშენებული კლასიფიკაცია                                | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| ტერმინალური მდგომარეობის აღდგენის გამორიცხვა           | `src/lib/quota/connectionRecovery.ts`                                                                         |
| მორგებული საკვანძო სიტყვების შესრულების დროს ჩატვირთვა | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| პარამეტრების UI                                        | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
