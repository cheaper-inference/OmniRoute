# CLI Machine-ID Token (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## მიმოხილვა

OmniRoute CLI-ის ბრძანებები ლოკალურ მართვის API-სთან ავთენტიფიკაციისთვის იყენებს
`HMAC-SHA256(machine-id, salt)` ტოკენს, რომელიც იგზავნება
`x-omniroute-cli-token` მოთხოვნის სათაურის მეშვეობით.

ეს საშუალებას აძლევს CLI-ის ქვე-ბრძანებებს (`omniroute status`, `omniroute providers` და სხვ.)
გამოიძახონ მართვის საბოლოო წერტილები ისე, რომ მომხმარებელს ყოველი გამოძახებისას
JWT-ის ან პაროლის მიწოდება არ დასჭირდეს.

## როგორ მუშაობს

1. `getMachineTokenSync()` კითხულობს აპარატურულ მანქანას ID `node-machine-id` საშუალებით (უბრუნდება ცარიელ სტრიქონს უკმარისობისას, გამორთავს CLI auth-ს).
2. ის ითვლის `HMAC-SHA256(machine_id, salt)` და აბრუნებს სრულ 64-char-იან ექვსკუთხედს — დეტერმინისტულ, შეუქცევად ჟეტონს, რომელიც მიბმულია ამ მანქანაზე.
3. CLI აგზავნის ჟეტონს, როგორც `x-omniroute-cli-token` მხოლოდ ამ აპარატის სერვერზე: loopback URL (`localhost`, `127.0.0.0/8`, ან loopback IPv6) ამ სერვერის პორტზე. ეს არის პორტები `PORT` ში (20128, როდესაც ის არ არის დაყენებული), `DASHBOARD_PORT` და `API_PORT` და ის, რაც გაშვებულმა სერვერმა დაწერა `<DATA_DIR>/server/.ports/` ში. სხვა პროგრამას შეუძლია პასუხის გაცემა ნებისმიერ სხვა პორტზე, ამიტომ გამოიყენეთ API გასაღები ან კონტექსტი. ჟეტონი, რომელიც თქვენ დააყენეთ `OMNIROUTE_CLI_TOKEN` ში, მიდის ნებისმიერ loopback URL ზე. ჟეტონის მატარებელი მოთხოვნები იყენებს `redirect: error`, ამიტომ ლოკალური გადამისამართება ვერ გადაგზავნის მას სხვა საწყისში. დისტანციური კონტექსტები სანაცვლოდ იყენებენ წვდომის ფარგლებს. თუ დერივაცია მიუწვდომელია, CLI გამოტოვებს სათაურს და `omniroute doctor` აცნობებს წარუმატებლობას იმის ნაცვლად, რომ ცარიელი ჟეტონი მართებულად განიხილოს.
4. სერვერი (`src/server/authz/policies/management.ts`) ხელახლა გამოთვლის მოსალოდნელ ჟეტონს იმავე მარილით და ადარებს `timingSafeEqual` მეშვეობით, რათა თავიდან აიცილოს დროზე დაფუძნებული მოპოვება.

## უსაფრთხოების თვისებები

| საკუთრება                           | დეტალი                                                                                                                                                                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Loopback-მხოლოდ**                 | მიიღება მხოლოდ მაშინ, როდესაც სერვერის სანდო თანატოლების ლოკალური შტამპი (მიმდინარეობს რეალური TCP თანატოლების მისამართიდან) ამბობს loopback. კლიენტის მიერ კონტროლირებადი `Host` სათაური არასოდეს არის სანდო ლოკალიზაციისთვის. |
| **მუდმივი დროის შედარება**          | `crypto.timingSafeEqual` ხელს უშლის დროის შეტევებს.                                                                                                                                                                             |
| **შეუქცევადი**                      | HMAC გამომავალი ვერ აღადგენს machine-id-ს.                                                                                                                                                                                      |
| **`always` -protected მარშრუტებზე** | მიღებულია, როგორც სხვა მართვის მარშრუტებზე: ჟეტონი მოწმდება `isAlwaysProtectedPath()` მდე, რომელიც ინახავს ამ მარშრუტებს დაბლოკილს მხოლოდ მაშინ, როცა შესვლა გამორთულია.                                                        |
| **არაექსპორტირებადი**               | ჟეტონი არასოდეს იწერება დისკზე ან არ არის შესული.                                                                                                                                                                               |

## ნაგულისხმევი salt (შემთხვევითი თითოეული ინსტალაციისთვის)

როდესაც `OMNIROUTE_CLI_SALT` დაყენებული არ არის, salt წარმოადგენს შემთხვევით, 64-სიმბოლოიან თექვსმეტობით სტრიქონს, რომელიც ერთხელ გენერირდება და ინახება `<DATA_DIR>/cli-token-salt.json`-ში (რეჟიმი `0600`) — და არა რეპოზიტორიაში ჩართული ლიტერალი `omniroute-cli-auth-v1`. როგორც `getActiveSalt()` ფუნქცია `src/lib/machineToken.ts`-ში, ისე მისი ანალოგი `bin/cli/utils/cliToken.mjs`-ში ერთსა და იმავე ფაილს კითხულობს, ამიტომ სერვერი და ამ ინსტალაციაში CLI-ის ყოველი გამოძახება ერთსა და იმავე მნიშვნელობას იყენებს; რეპოზიტორიაში ჩართული ლიტერალი გამოიყენება მხოლოდ უკიდურეს შემთხვევაში, როდესაც შენახული ან გარემოს ცვლადით განსაზღვრული salt ჯერ ვერ დგინდება (მაგალითად, ახალი მხოლოდ-CLI ინსტალაცია, სანამ სერვერი ერთხელაც არ გაშვებულა). ეს აღმოფხვრის ძველი, ფიქსირებული ნაგულისხმევი ლიტერალის სისუსტეს: `/etc/machine-id`, როგორც წესი, ყველასთვის წაკითხვადია, ამიტომ წინააღმდეგ შემთხვევაში ნებისმიერ ლოკალურ მომხმარებელს შეეძლებოდა ერთი და იმავე ტოკენის მიღება ყველა იმ ინსტალაციისთვის, რომლებშიც `OMNIROUTE_CLI_SALT` არასდროს დაყენებულა.

თუ salt-ის წაკითხვა ან შექმნა ვერ ხერხდება, ამ თავსებადობის სარეზერვო მნიშვნელობის გამოყენებამდე სერვერიც და CLI-ც თითო პროცესზე ერთ გაფრთხილებას გამოსცემს. გაფრთხილება არ შეიცავს salt-ს, ტოკენს, ფაილური სისტემის ბილიკს ან დაუმუშავებელ შეცდომას. აღადგინეთ `DATA_DIR`-ზე წვდომა ან დააყენეთ `OMNIROUTE_CLI_SALT`, შემდეგ კი გადატვირთეთ შესაბამისი პროცესი. გაფრთხილება პრობლემას ხილულს ხდის; ის საჯარო სარეზერვო salt-ს პრივატულად არ აქცევს და CLI ავთენტიკაციას არ თიშავს. უკვე არსებული მოქმედი შენახული salt-ები და გარემოს ცვლადებით ცხადად განსაზღვრული მნიშვნელობები ინარჩუნებს ტოკენების წინა მნიშვნელობებს.

## Salt-ის როტაცია

დააყენეთ `OMNIROUTE_CLI_SALT`, რათა მიღებული token კოდის ცვლილებების გარეშე შეცვალოთ — მას ყოველთვის პრიორიტეტი ენიჭება თითოეული ინსტალაციისთვის შენახულ salt-თან შედარებით. როტაციის შემდეგ ამ მოწყობილობაზე გაშვებული ყველა CLI პროცესი ავტომატურად გამოიყენებს ახალ token-ს. ეს სასარგებლოა პროცესების სიის გაჟონვის შემდეგ, რომელმაც შესაძლოა წინა მიღებული მნიშვნელობა გაამჟღავნა.

```bash
# მუდმივი როტაცია (დაამატეთ shell-ის პროფილში)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# შეამოწმეთ, რომ ახალი token გამოიყენება
omniroute status
```

## ძველი ფორმატი (SHA-256, 32 სიმბოლო) — კვლავ მხარდაჭერილია

ზემოთ აღწერილ HMAC ფორმატამდე CLI თავის token-ს იღებდა ფორმულით
`SHA-256(machineId + salt).hex[0..32]` (32-სიმბოლოიანი პრეფიქსი) ფაილში
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` ფაილში `src/lib/machineToken.ts`).

უკუთავსებადობისთვის სერვერი იღებს **ორივე** ფორმატს: შემმოწმებელი ქმნის
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]`-ს და შემომავალ
header-ს თითოეულ მათგანთან `timingSafeEqual`-ის გამოყენებით ადარებს
(`src/server/authz/policies/management.ts` და `src/lib/middleware/cliTokenAuth.ts`).
ამრიგად, token მოქმედია, თუ ის ემთხვევა **ან** 64-სიმბოლოიან HMAC digest-ს, **ან** ძველი ფორმატის
32-სიმბოლოიან SHA-256 პრეფიქსს.

**გამორთვა:** CLI token-ის მექანიზმის სრულად გასათიშად დააყენეთ `OMNIROUTE_DISABLE_CLI_TOKEN=true` (გარემოში ან `.env`-ში); ამის შემდეგ ნებისმიერი წვდომა მოითხოვს ცხადად მითითებულ API key-ს. მრავალმომხმარებლიან
host-ებზე ეს რეკომენდებულია, რადგან `machine-id` განისაზღვრება მოწყობილობისთვის (და არა მომხმარებლისთვის) და იმავე host-ზე სხვა მომხმარებელსაც შეუძლია იმავე token-ის გამოთვლა.

## ფაილები

| ფაილი                                     | მიზანი                                       |
| ----------------------------------------- | -------------------------------------------- |
| `src/lib/machineToken.ts`                 | ტოკენის წარმოშობა (`getMachineTokenSync`)    |
| `bin/cli/utils/cliToken.mjs`              | იგივე წარმოშობის CLI-ის გვერდითი სარკე       |
| `<DATA_DIR>/cli-token-salt.json`          | მდგრადია შემთხვევითი თითო ინსტალაციის მარილი |
| `<DATA_DIR>/server/.ports/`               | გაშვებული სერვერების Pid და პორტები          |
| `src/lib/runtime/serverPortsFile.ts`      | წერს ფაილებს `server/.ports/` ში             |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` მუდმივი                   |
| `src/server/authz/policies/management.ts` | სერვერის მხრიდან გადამოწმება                 |
| `src/server/authz/routeGuard.ts`          | Loopback ჰოსტის შემოწმება (`isLoopbackHost`) |

## იხილეთ აგრეთვე

- `docs/security/ROUTE_GUARD_TIERS.md` — route-ის დაცვის დონეები
- `docs/architecture/AUTHZ_GUIDE.md` — ავტორიზაციის სრული pipeline
