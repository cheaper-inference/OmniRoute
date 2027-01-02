# ACP registry and registered CLI launchers (ខ្មែរ)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute បែងចែក **ការរកឃើញ CLI**, **Agent Client Protocol ដើម**, និង
**អាដាប់ទ័រ stdio ចាស់** ដាច់ពីគ្នា។ ការរកឃើញ binary ដែលបានដំឡើង មិនមែនជាភស្តុតាងបញ្ជាក់ពី
ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ ភាពត្រូវគ្នានៃម៉ូដែល ឬភាពរួចរាល់របស់វាក្នុងការដោះស្រាយ prompt នោះទេ។

ផ្ទាំងគ្រប់គ្រងប្រើ `GET /api/acp/agents` និង `POST /api/acp/agents` សម្រាប់សារពើភណ្ឌ
និងការចុះឈ្មោះ agent ផ្ទាល់ខ្លួន។ ទាំងនេះគឺជា route គ្រប់គ្រងសម្រាប់តែម៉ាស៊ីនមូលដ្ឋាន មិនមែនជា
API សាធារណៈសម្រាប់បង្កើត process ឬដាក់ស្នើ prompt ទេ។ `AcpManager`
ខាងក្នុង មិនក្លាយជាជម្រើសបម្រុងរបស់អ្នកផ្តល់សេវា HTTP ដោយស្វ័យប្រវត្តិទេ។

## កិច្ចសន្យាដែលបានចុះបញ្ជី

`config/cli-tools-manifest.json` គឺជាប្រភពនៃការពិតសម្រាប់ប្រព័ន្ធគោលពីរការចាប់ផ្តើមដែលមានស្រាប់នៅក្នុង, អាគុយម៉ង់, និងរបៀបកម្មវិធីខាងក្រោយ។ បញ្ជីឈ្មោះទាញយកនិយមន័យរបស់វាពីការបង្ហាញនោះ។ ការរកឃើញត្រូវបានទុកក្នុងឃ្លាំងសម្ងាត់រយៈពេល 60 វិនាទី។

- `acp`: កិច្ចសន្យា Gemini ចាប់ផ្តើម `gemini --acp`។ ធាតុ Antigravity CLI ដាច់ដោយឡែក (`agy`) ស៊ើបអង្កេត `agy --version` និងចាប់ផ្តើម `agy acp`។ ទាំងពីរប្រើ ACP JSON-RPC ដែលកំណត់ព្រំដែនថ្មីតាមរយៈ TypeScript SDK ផ្លូវការ។
- `stdio-adapter`: កិច្ចសន្យាដែលបានចុះបញ្ជីផ្សេងទៀតរក្សានូវកេរ្តិ៍ដំណែលបញ្ចូលបន្ទាត់ថ្មី អាដាប់ទ័រ stdout-output ។ រយៈពេលទំនេរនៃទិន្នផលពីរវិនាទីបញ្ចប់ការឆ្លើយតបរបស់វា។ អាដាប់ទ័រនេះធ្វើ** ទេ។** បញ្ជាក់ការគាំទ្រ ACP ដើមសម្រាប់ CLIs ទាំងនោះ។

សូមមើលឯកសារបើកដំណើរការជាផ្លូវការសម្រាប់ [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) និង [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) ។ ម៉ាស៊ីនភ្ញៀវប្រើ [ACP SDK ផ្លូវការ](https://github.com/agentclientprotocol/typescript-sdk) សម្រាប់ការចាប់ផ្តើម ការបង្កើតវគ្គ សំណើភ្លាមៗ ការជូនដំណឹង និងការលុបចោល។

និយមន័យភ្នាក់ងារផ្ទាល់ខ្លួននៅតែជាកិច្ចសន្យាចាប់ផ្តើមដែលគ្រប់គ្រងដោយអ្នកគ្រប់គ្រង។ ការចុះឈ្មោះប្រព័ន្ធគោលពីរ និងអាគុយម៉ង់ផ្តល់សិទ្ធិឱ្យដំណើរការសិទ្ធិប្រតិបត្តិក្នុងតំបន់របស់អ្នកប្រើម៉ាស៊ីនមេ។ ការចុះឈ្មោះមិនមែនជាប្រអប់ខ្សាច់ទេ។ ការស៊ើបអង្កេតកំណែទទួលយកតែការប្រតិបត្តិដែលបានចុះឈ្មោះ និងទង់កំណែដែលទទួលស្គាល់ប៉ុណ្ណោះ។

## ការបើកដំណើរការផ្ទៃក្នុង API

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

`spawn(agentId, options)` ដោះស្រាយការប្រតិបត្តិ និងអាគុយម៉ង់ពីនិយមន័យដែលបានចុះឈ្មោះ ហើយទទួលយក `cwd` និង `env` ជាជម្រើសចាប់ផ្តើមរបស់វា។ លេខកូដកម្មវិធីដែលទុកចិត្តអាចឆ្លងផុតអាគុយម៉ង់ទីបីដាច់ដោយឡែកជាមួយ `httpMcpServers` និងការហៅត្រលប់មកវិញនូវបច្ចុប្បន្នភាពឧបករណ៍សម្រាប់វគ្គដើម។ ជំនួយលំនាំដើមគឺទទេ។ ភ្នាក់ងារត្រូវតែផ្សព្វផ្សាយការគាំទ្រ HTTP MCP មុនពេលវាទទួលបានអ្នកពិពណ៌នាម៉ាស៊ីនមេណាមួយនៅក្នុង `session/new`។ អ្នកគ្រប់គ្រងចាប់យកជំនួយនៅពេលចាប់ផ្តើម ហើយប្រើតម្លៃដូចគ្នាសម្រាប់ការបង្កើតវគ្គ។ ការបើកដំណើរការរបស់ Antigravity ប្រើ `--process-per-session` សម្រាប់ជំនួយបែបនេះ។

កូនទទួលមរតកប្រព័ន្ធប្រតិបត្តិការដូចគ្នា ស្ថានីយ ទីតាំង និងបញ្ជីអនុញ្ញាតវិញ្ញាបនបត្រដូចកម្មវិធីបើកដំណើរការ CLI ។ អាថ៌កំបាំង Server/provider មិនត្រូវបានចម្លងពីបរិស្ថានមេទេ។ លិខិតសម្គាល់ដែលត្រូវការដោយ CLI ដែលបានជ្រើសរើសត្រូវតែឆ្លងកាត់យ៉ាងច្បាស់ ឬផ្គត់ផ្គង់តាមរយៈការផ្ទៀងផ្ទាត់មូលដ្ឋានផ្ទាល់របស់ CLI នោះ។ កូននៅតែមានការអនុញ្ញាតប្រព័ន្ធឯកសាររបស់អ្នកប្រើក្នុងតំបន់ ហើយអាចអានការកំណត់របស់វាផ្ទាល់។

## វដ្តជីវិតដើម និងដែនកំណត់

1. បង្កើតប្រព័ន្ធគោលពីរដែលបានចុះឈ្មោះ ចាប់ផ្តើម ACP និងបង្កើតវគ្គដែលចាក់ឬសនៅថតការងារដែលបានជ្រើសរើស។ ការចាប់ផ្តើមមានដែនកំណត់ដប់វិនាទី។
2. ដាក់ស្នើការជូនដំណឹង និងប្រមូលការជូនដំណឹងជាអត្ថបទសម្រាប់តែសម័យនោះ។ `sendPromptResult` ត្រឡប់អត្ថបទដែលបានចាប់យក និងហេតុផលដែលបានរាយការណ៍នៅក្នុងការឆ្លើយតប RPC ប្រអប់បញ្ចូលដើម។ `sendPrompt` ត្រឡប់អត្ថបទសម្រាប់ផ្នែកខាងក្រោយទាំងពីរ។
3. ប្រើពេលវេលាកំណត់ភ្លាមៗមួយ រួមទាំងការចាប់ផ្តើមដែលមិនទាន់បានបញ្ចប់។ លំនាំដើមគឺ 120 វិនាទី។ ការជម្រុញដំណាលគ្នាក្នុងដំណើរការដូចគ្នាត្រូវបានបដិសេធ។
4. នៅពេលអស់ពេលដើម សូមព្យាយាម `session/cancel` និងបញ្ចប់ដំណើរការ។ បង្អួចដែលមានព្រំដែន 100 ms អនុញ្ញាតឱ្យការជូនដំណឹងហូរមុនពេលបិទ។
5. បិទស្ថានភាពដឹកជញ្ជូន ហើយដកវគ្គចេញ នៅពេលដែលការចាប់ផ្តើមដំណើរការបរាជ័យ ការតភ្ជាប់បិទ ដំណើរការចេញ ឬអ្នកហៅចូលសម្លាប់វា។

សំណើការអនុញ្ញាតឧបករណ៍ត្រូវបានបដិសេធ។ គ្មានប្រព័ន្ធឯកសារ ឬសមត្ថភាពម៉ាស៊ីនភ្ញៀវត្រូវបានផ្សព្វផ្សាយទេ។ ការរឹតបន្តឹងទាំងនេះមិន sandbox កូនគោលពីរខ្លួនឯង ឬជំនួសការកំណត់ការអនុញ្ញាតផ្ទាល់ខ្លួនរបស់ CLI ទេ។

ទាំងអត្ថបទដើម និងកេរ្តិ៍ដំណែល stdout/stderr រក្សាបានច្រើនបំផុត 1 MiB នៃតួអក្សរ ដោយរក្សាលទ្ធផលថ្មីបំផុតជាមួយនឹងការជូនដំណឹងអំពីការកាត់។ ស៊ុមលួសដើមនីមួយៗត្រូវបានកំណត់ត្រឹម 2 MiB នៃបៃមុនពេលញែក SDK ។ សតិបណ្ដោះអាសន្នកំណត់ឡើងវិញតាមប្រអប់បញ្ចូល។

`kill(sessionId)` ផ្ញើ SIGTERM បន្ទាប់មក SIGKILL បន្ទាប់ពីប្រាំវិនាទី ប្រសិនបើដំណើរការមិនទាន់បានចេញ។ ការអស់ពេលនៃការជម្រុញពីកេរ្តិ៍ដំណែលចេញផ្សាយអ្នកស្តាប់ និងកម្មវិធីកំណត់ម៉ោង ប៉ុន្តែទុកវគ្គដែលមានសម្រាប់ប្រអប់បញ្ចូលមួយទៀត។ អ្នកហៅចូលនៅតែទទួលខុសត្រូវចំពោះ `kill()` ឬ `killAll()` នៅពេលបញ្ចប់។

## ព្រឹត្តិការណ៍និងការត្រួតពិនិត្យ

អ្នកគ្រប់គ្រងបញ្ចេញ `stdout`, `stderr`, និង `exit` ដែលនីមួយៗមាន `sessionId`។ `sessionError` រាយការណ៍ពីបញ្ហាដឹកជញ្ជូនដែលមានអនាម័យ។ ព្រឹត្តិការណ៍ `error` ភាពឆបគ្នាត្រូវបានបញ្ចេញតែនៅពេលដែលវាមានអតិថិជន ដូច្នេះប្រព័ន្ធគោលពីរដែលបាត់មិនអាចបណ្តាលឱ្យមានកំហុស EventEmitter ដែលមិនបានគ្រប់គ្រង។

ឧបករណ៍ស្រេចចិត្តការហៅត្រលប់មកវិញនូវការជូនដំណឹង `tool_call` និង `tool_call_update` សម្រាប់វេនបច្ចុប្បន្ននៃសម័យដើម។ ការធ្វើបច្ចុប្បន្នភាពនីមួយៗអនុវត្តការហៅឧបករណ៍ ID ហើយអាចរួមបញ្ចូលទិន្នន័យលទ្ធផល ឬកំហុស។ កម្មករធ្វើការហៅឧបករណ៍ និងទទួលលទ្ធផលដោយផ្ទាល់។ ចាត់ទុកបន្ទុកដែលបានសង្កេតទាំងអស់ជាទិន្នន័យដែលមិនគួរឱ្យទុកចិត្ត។

- `getSession(sessionId)` ត្រឡប់វគ្គដែលបានគ្រប់គ្រង ឬ `undefined`។
- `getActiveSessions()` មិនរាប់បញ្ចូលការឈប់ ឬបញ្ឈប់វគ្គ។
- `sendInput(sessionId, input)` គឺអាចប្រើបានសម្រាប់តែអាដាប់ទ័របន្តផ្ទាល់ប៉ុណ្ណោះ។ ACP ដើមបដិសេធការបញ្ចូលឆៅដើម្បីការពារការផ្សាយ JSON-RPC របស់វា។
- `killAll()` បញ្ចប់រាល់វគ្គដែលគ្រប់គ្រងដោយឧទាហរណ៍នោះ។

## ព្រំដែននៃការផ្ទៀងផ្ទាត់

fixture ដែលផ្ដល់លទ្ធផលថេរ គ្របដណ្ដប់លើ handshake ដើម, output ជាអត្ថបទ, សិទ្ធិដែលត្រូវបានបដិសេធ,
ការលុបចោល, prompt ដំណាលគ្នា, ការចាប់ផ្ដើមដែលបរាជ័យ, ការចាកចេញរបស់ process, ដែនកំណត់ output,
និងការញែក secret ដាច់ពីគ្នា។ regression ដែលមានស្រាប់របស់ buffer/listener ចាស់
នៅតែត្រូវបានគ្របដណ្ដប់។ ការធ្វើតេស្តទាំងនេះមិនបង្ហាញពីការចូល Gemini ផ្ទាល់
ឬការសន្និដ្ឋានដោយជោគជ័យពីអ្នកផ្តល់សេវាទេ; ទាំងនេះត្រូវការការធ្វើតេស្ត smoke ដែលបានផ្ដល់សិទ្ធិដោយឡែក
នៅក្នុង environment គោលដៅ។

## ឯកសារពាក់ព័ន្ធ

- [ពិធីការរបស់ agent](./AGENT_PROTOCOLS_GUIDE.md)
- [កិច្ចសន្យាសម្រាប់ដំណើរការ CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [ឧបករណ៍ CLI](../reference/CLI-TOOLS.md)
- [server A2A](./A2A-SERVER.md)
- [agent លើ cloud](./CLOUD_AGENT.md)
