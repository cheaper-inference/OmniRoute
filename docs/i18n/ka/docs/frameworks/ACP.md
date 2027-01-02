# ACP registry and registered CLI launchers (ქართული)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute ერთმანეთისგან განასხვავებს **CLI-ის აღმოჩენას**, **ნატიურ Agent Client Protocol-ს** და
**მემკვიდრეობით stdio ადაპტერებს**. დაინსტალირებული ბინარული ფაილის პოვნა არ ადასტურებს
მის ავთენტიფიკაციას, მოდელთან თავსებადობას ან მოთხოვნის დასამუშავებლად მზადყოფნას.

მართვის პანელი ინვენტარიზაციისა და მორგებული აგენტების რეგისტრაციისთვის იყენებს
`GET /api/acp/agents`-სა და `POST /api/acp/agents`-ს. ეს მხოლოდ ლოკალური მართვის
მარშრუტებია და არა პროცესების გასაშვებად ან მოთხოვნების გასაგზავნად განკუთვნილი
საჯარო API. შიდა `AcpManager` ავტომატურად არ ხდება HTTP-პროვაიდერის სათადარიგო ვარიანტი.

## რეგისტრირებული კონტრაქტები

`config/cli-tools-manifest.json` არის ჭეშმარიტების წყარო ჩაშენებული გაშვების ბინარებისთვის, არგუმენტებისთვის და უკანა რეჟიმებისთვის. რეესტრი იღებს თავის განმარტებებს ამ მანიფესტიდან. გამოვლენა ინახება 60 წამის განმავლობაში.

- `acp`: Gemini კონტრაქტი იწყებს `gemini --acp`. ცალკე Antigravity CLI ჩანაწერი (`agy`) იკვლევს `agy --version` და იწყებს `agy acp`. ორივე იყენებს ახალი ხაზებით შემოსაზღვრულ ACP JSON-RPC-ს ოფიციალურ TypeScript SDK მეშვეობით.
- `stdio-adapter`: სხვა რეგისტრირებულ კონტრაქტებში ინახება ახალი ხაზის შეყვანის, stdout-გამომავალი ადაპტერი. გამომავალი ორწამიანი უმოქმედობის პერიოდი ამთავრებს პასუხს. ეს ადაპტერი აკეთებს** არა** დაადასტურეთ მშობლიური ACP მხარდაჭერა იმ CLIs სთვის.

იხილეთ ოფიციალური გაშვების დოკუმენტაცია [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) და [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). კლიენტი იყენებს [ოფიციალურ ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) ინიციალიზაციისთვის, სესიის შესაქმნელად, სწრაფი მოთხოვნების, შეტყობინებებისა და გაუქმებისთვის.

საბაჟო აგენტის განმარტებები რჩება ადმინისტრატორის მიერ კონტროლირებად გაშვების კონტრაქტებში. ორობითი და არგუმენტების რეგისტრაცია, რომლებიც ამუშავებენ სერვერის მომხმარებლის ლოკალური შესრულების პრივილეგიებს; რეგისტრაცია არ არის ქვიშის ყუთი. ვერსიის ზონდები იღებენ მხოლოდ რეგისტრირებულ შესრულებად და აღიარებულ ვერსიას.

## შიდა გაშვება API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` წყვეტს შესრულებად და არგუმენტებს რეგისტრირებული განმარტებიდან და იღებს `cwd` და `env` როგორც მისი გაშვების ვარიანტები. სანდო აპლიკაციის კოდს შეუძლია გადასცეს ცალკე მესამე არგუმენტი `httpMcpServers` ით და ინსტრუმენტის განახლების გამოძახება მშობლიური სესიისთვის. ნაგულისხმევი გრანტი ცარიელია. აგენტმა უნდა განაცხადოს HTTP MCP მხარდაჭერა, სანამ ის მიიღებს სერვერის აღწერებს `session/new` ში. მენეჯერი იღებს გრანტს გაშვებისას და იყენებს იგივე მნიშვნელობებს სესიის შესაქმნელად. Antigravity ის გაშვება იყენებს `--process-per-session` ასეთი გრანტისთვის.

ბავშვი მემკვიდრეობით იღებს იგივე ოპერაციულ სისტემას, ტერმინალს, ლოკალს და სერთიფიკატების დასაშვებ სიას, როგორც CLI გამშვები. Server/provider საიდუმლოებები არ არის კოპირებული მშობლის გარემოდან. არჩეული CLI ისთვის საჭირო სერთიფიკატები უნდა გაიცეს ცალსახად ან მიწოდებული იყოს ამ CLI ის ადგილობრივი ავთენტიფიკაციის მეშვეობით. ბავშვს ჯერ კიდევ აქვს ადგილობრივი მომხმარებლის ფაილური სისტემის ნებართვები და შეუძლია წაიკითხოს საკუთარი კონფიგურაცია.

## მშობლიური სასიცოცხლო ციკლი და საზღვრები

1. შექმენით რეგისტრირებული ორობითი, ინიციალიზაცია ACP და შექმენით სესია დაფუძნებული არჩეულ სამუშაო დირექტორიაში. ინიციალიზაციას აქვს ათი წამის ლიმიტი.
2. გაგზავნეთ მოთხოვნა და შეაგროვეთ ტექსტური შეტყობინებები მხოლოდ ამ სესიისთვის. `sendPromptResult` აბრუნებს გადაღებულ ტექსტს და მიზეზს, რომელიც მოხსენებულია მშობლიურ RPC პასუხში. `sendPrompt` აბრუნებს ტექსტს ორივე უკანა ნაწილისთვის.
3. გამოიყენეთ ერთი სწრაფი ვადა, ნებისმიერი დაუმთავრებელი ინიციალიზაციის ჩათვლით; ნაგულისხმევი არის 120 წამი. იმავე პროცესში ერთდროული მოთხოვნა უარყოფილია.
4. მშობლიური დროის ამოწურვისას, სცადეთ `session/cancel` და შეწყვიტეთ პროცესი. შემოსაზღვრული 100 ms ფანჯარა საშუალებას აძლევს შეტყობინებების გასუფთავებას შეწყვეტამდე.
5. დახურეთ სატრანსპორტო მდგომარეობა და ამოიღეთ სესია, როდესაც ინიციალიზაცია ვერ ხერხდება, კავშირი იხურება, პროცესი გადის ან აბონენტი კლავს მას.

ხელსაწყოს ნებართვის მოთხოვნა უარყოფილია. არ არის რეკლამირებული ფაილური სისტემის ან ტერმინალის კლიენტის შესაძლებლობები. ეს შეზღუდვები არ არღვევს თავად ბავშვის ორობით ჯგუფს და არ ცვლის CLI ს ავტორიზაციის პარამეტრებს.

როგორც მშობლიური ტექსტი, ასევე ძველი stdout/stderr ინარჩუნებს მაქსიმუმ 1 MiB სიმბოლოს, ინახავს უახლეს გამომავალს შეკვეცის შენიშვნით. ინდივიდუალური მშობლიური მავთულის ჩარჩო შეზღუდულია 2 MiB ბაიტით SDK ანალიზამდე. ბუფერების გადატვირთვა თითო მოთხოვნაზე.

`kill(sessionId)` აგზავნის SIGTERM, შემდეგ SIGKILL ხუთი წამის შემდეგ, თუ პროცესი არ გავიდა. მოძველებული მოთხოვნის ვადის ამოწურვა ათავისუფლებს მსმენელებსა და ტაიმერებს, მაგრამ სესიას ხელმისაწვდომს ტოვებს სხვა მოთხოვნისთვის; აბონენტები პასუხისმგებელნი რჩებიან `kill()` ან `killAll()` როდესაც დასრულდება.

## ღონისძიებები და შემოწმება

მენეჯერი ასხივებს `stdout`, `stderr` და `exit`, თითოეულს აქვს `sessionId`. `sessionError` იტყობინება გაწმენდილი ტრანსპორტის შეცდომა. თავსებადობის `error` მოვლენა ემიტირებულია მხოლოდ მაშინ, როდესაც მას ჰყავს აბონენტი, ამიტომ გამოტოვებული ორობითი ვერ გამოიწვევს დაუმუშავებელ EventEmitter შეცდომას.

არჩევითი ხელსაწყოს განახლების გამოძახება აკვირდება `tool_call` და `tool_call_update` შეტყობინებებს საწყისი სესიის მიმდინარე მონაცვლეობისთვის. თითოეული განახლება ატარებს ხელსაწყოს გამოძახებას ID და შეიძლება შეიცავდეს შედეგებს ან შეცდომის მონაცემებს. მუშაკი ასრულებს ხელსაწყოს გამოძახებას და პირდაპირ იღებს მის შედეგს. განიხილეთ ყველა დაკვირვებული დატვირთვა, როგორც არასანდო მონაცემი.

- `getSession(sessionId)` აბრუნებს მართულ სესიას ან `undefined`.
- `getActiveSessions()` გამორიცხავს შეჩერებულ ან შეჩერებულ სესიებს.
- `sendInput(sessionId, input)` ხელმისაწვდომია მხოლოდ ცოცხალი მოძველებული ადაპტერისთვის; მშობლიური ACP უარყოფს ნედლეულ შეყვანას თავისი JSON-RPC ნაკადის დასაცავად.
- `killAll()` წყვეტს ამ ინსტანციის მიერ მართულ ყველა სესიას.

## ვალიდაციის საზღვრები

დეტერმინისტული ფიქსტურები მოიცავს ნატიურ ხელის ჩამორთმევას, ტექსტურ გამოტანას,
უარყოფილ ნებართვებს, გაუქმებას, პარალელურ მოთხოვნებს, წარუმატებელ ინიციალიზაციას,
პროცესის დასრულებას, გამოტანის ლიმიტებსა და საიდუმლო მონაცემების იზოლაციას.
მემკვიდრეობითი ბუფერისა და მსმენელების არსებული რეგრესიებიც კვლავ დაფარულია.
ეს ტესტები არ ადასტურებს Gemini-ში რეალურ შესვლას ან პროვაიდერის მიერ წარმატებულ
ინფერენციას; ამისთვის სამიზნე გარემოში ცალკე ავტორიზებული საკონტროლო ტესტია საჭირო.

## დაკავშირებული დოკუმენტაცია

- [აგენტის პროტოკოლები](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI გაშვების კონტრაქტები](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI ხელსაწყოები](../reference/CLI-TOOLS.md)
- [A2A სერვერი](./A2A-SERVER.md)
- [ღრუბლოვანი აგენტები](./CLOUD_AGENT.md)
