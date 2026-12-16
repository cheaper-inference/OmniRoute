# Developer environment notes (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

ეს გვერდი განმარტავს პროექტის ლოკალური `.env`-ის ქცევას და იმას, თუ როგორ უნდა მართოთ გარემოს ფაილები და საიდუმლო მონაცემები OmniRoute-ის შემუშავებისას.

## შეკვეთის დაყენება

გაუშვით ეს ბრძანებები სალაროში საკუთარი დამოკიდებულების ხის საშუალებით.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

დაყენების სკრიპტი ამზადებს `root-dev` პროფილს, ამოწმებს დაყენებულ დამოკიდებულებებს, სინქრონიზებს `.env` `.env.example` დან და აყენებს Husky-ს. შაბლონში ცვლილებების შეტანის შემდეგ კვლავ გაუშვით `npm run env:sync`. არსებული ფასეულობები შენარჩუნებულია.

CI ინსტალაციას ახდენს `npm ci --ignore-scripts` ით და იყენებს [განხილულ პოლიტიკას](../config/quality/npm-install-scripts.json) სამუშაოებისთვის, რომლებსაც სჭირდებათ Bun ან OpenCode. ის აწარმოებს გაშვების დროის ჩეკებს და სინქრონიზებს `.env` როგორც ახალი ინსტალაციისთვის, ასევე აღდგენილი დამოკიდებულების ქეშისთვის. იმის სანახავად, თუ რომელ ჰუკს აირჩევს პროფილი, გაუშვით `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

ძირითადი პუნქტები:

- საცავი `.gitignore` უკვე უგულებელყოფს `.env*` ფაილებს (იხილეთ `.gitignore` ჩანაწერი). არ წაშალოთ ან შეცვალოთ ეს წესი, თუ განზრახ არ აპირებთ კონკრეტული მაგალითის ფაილის ჩადებას და არ გაქვთ დოკუმენტირებული პროცესი.
- თუ რეალური საიდუმლო შემთხვევით იქნა ჩადენილი რეპოსთვის, დაუყოვნებლივ rotate/revoke რწმუნებათა სიგელები და ამოიღეთ იგი საცავის ისტორიიდან (მაგალითად, `git filter-repo` ან ექვივალენტური გამოსწორების სამუშაო ნაკადის გამოყენებით). დაუკავშირდით security/contact მფლობელს, თუ დახმარება გჭირდებათ.
- CI და წარმოებისთვის გამოიყენეთ CI საიდუმლოებები ან საიდუმლოების მენეჯერი (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault და ა.შ.), ვიდრე ფაილებისთვის საიდუმლოების ჩაბარება.

## რეკომენდებული ლოკალური სამუშაო პროცესი

- შეინახეთ `.env` მხოლოდ თქვენს ლოკალურ სამუშაო სივრცეში. საჭირო ცვლადებისა და მისაღები მაგალითითი მნიშვნელობების დასადოკუმენტირებლად გამოიყენეთ `.env.example` (რომელიც უკვე კონტროლდება ვერსიების მართვის სისტემით).
- ისეთი ტესტების ლოკალურად გაშვებისას, რომლებიც საიდუმლო მონაცემების მსგავს მნიშვნელობებს მოითხოვს, რეალური ავტორიზაციის მონაცემების ნაცვლად უპირატესობა მიანიჭეთ სინთეზურ ჩამნაცვლებლებს ან შესრულების დროს გენერირებულ დროებით გასაღებებს.
- ტესტებს, რომლებიც ჩამნაცვლებლებს იყენებს, დაუმატეთ მოკლე კომენტარი, რათა რეცენზენტებმა იცოდნენ, რომ სატესტო მონაცემი სინთეზურია.

## სკანერთან დაკავშირებული შენიშვნები

- ზოგიერთი კომპილირებული ან ბინარული რესურსი (მაგ., ჩაშენებული base64 WASM ბლობები) შეიძლება შეიცავდეს ASCII ქვესტრიქონებს, რომლებიც ავტორიზაციის მონაცემებს ჰგავს და ტექსტზე დაფუძნებული საიდუმლო მონაცემების სკანერების ამოქმედება გამოიწვიოს. თუ ეს რესურსები ლეგიტიმურია, ან დაამატეთ ისინი სკანერის დაშვებულთა სიაში, ან გამორიცხეთ შესაბამისი დირექტორიები სკანერის კონფიგურაციაში.

## თუ გაჟონვას აღმოაჩენთ

1. დაუყოვნებლივ შეცვალეთ/გააუქმეთ გასაღები.
2. წაშალეთ საიდუმლო მონაცემი ისტორიიდან და, საჭიროების შემთხვევაში, გასუფთავებული ბრენჩი იძულებით ატვირთეთ.
3. შეატყობინეთ პროექტის პასუხისმგებელ პირებს და მიჰყევით თქვენი ორგანიზაციის ინციდენტებზე რეაგირების საკონტროლო სიას.
