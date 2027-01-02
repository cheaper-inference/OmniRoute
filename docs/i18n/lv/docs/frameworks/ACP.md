# ACP registry and registered CLI launchers (Latviešu)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute nodala **CLI noteikšanu**, **vietējo Agent Client Protocol** un
**mantotos stdio adapterus**. Instalēta binārā faila atrašana neapliecina tā
autentifikāciju, modeļa saderību vai gatavību apstrādāt uzvedni.

Informācijas panelis izmanto `GET /api/acp/agents` un `POST /api/acp/agents`, lai
uzskaitītu un reģistrētu pielāgotus aģentus. Tie ir tikai lokālai lietošanai
paredzēti pārvaldības maršruti, nevis publiska API procesu palaišanai vai uzvedņu
iesniegšanai. Iekšējais `AcpManager` automātiski nekļūst par HTTP nodrošinātāja
atkāpšanās mehānismu.

## Reģistrēti līgumi

`config/cli-tools-manifest.json` ir patiesības avots iebūvētajiem palaišanas binārajiem failiem, argumentiem un aizmugursistēmas režīmiem. Reģistrs iegūst definīcijas no šī manifesta. Noteikšana tiek saglabāta kešatmiņā 60 sekundes.

- `acp`: Gemini līgums palaiž `gemini --acp`. Atsevišķais Antigravity CLI ieraksts (`agy`) zondē `agy --version` un palaiž `agy acp`. Abi izmanto ar jaunām rindiņām atdalītu ACP JSON-RPC, izmantojot oficiālo TypeScript SDK.
- `stdio-adapter`: citos reģistrētajos līgumos tiek saglabāts mantotais jaunās rindas ievades, standarta izvades adapteris. Divu sekunžu izejas dīkstāves periods beidz atbildi. Šis adapteris to dara** nē** sertificēt vietējo ACP atbalstu šiem CLIs.

Skatiet [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) un [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) oficiālo palaišanas dokumentāciju. Klients izmanto [oficiālo ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) inicializēšanai, sesijas izveidei, tūlītējiem pieprasījumiem, paziņojumiem un atcelšanai.

Pielāgota aģenta definīcijas joprojām ir administratora kontrolēti palaišanas līgumi. Bināra un argumentu piešķiršanas reģistrēšana, kas apstrādā servera lietotāja lokālās izpildes privilēģijas; reģistrācija nav smilšu kaste. Versiju pārbaudes pieņem tikai reģistrēto izpildāmo failu un atpazīto versijas karogu.

## Iekšējā palaišana API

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

`spawn(agentId, options)` atrisina izpildāmo failu un argumentus no reģistrētās definīcijas un pieņem `cwd` un `env` kā palaišanas opcijas. Uzticams lietojumprogrammas kods var nodot atsevišķu trešo argumentu ar `httpMcpServers` un rīka atjaunināšanas atzvanīšanu vietējai sesijai. Noklusējuma dotācija ir tukša. Aģentam ir jāreklamē HTTP MCP atbalsts, pirms tas saņem servera deskriptorus `session/new` formātā. Pārzinis tver dotāciju palaišanas brīdī un izmanto tās pašas vērtības sesijas izveidei. Antigravity palaišanai šādai dotācijai tiek izmantots `--process-per-session`.

Bērns manto to pašu operētājsistēmu, termināli, lokalizāciju un sertifikātu atļaušanas sarakstu kā CLI palaišanas programmas. Server/provider noslēpumi netiek kopēti no vecāku vides. Izvēlētajam CLI nepieciešamie akreditācijas dati ir skaidri jānodod vai jāiesniedz, izmantojot šī CLI vietējo autentifikāciju. Bērnam joprojām ir vietējā lietotāja failu sistēmas atļaujas, un viņš var lasīt savu konfigurāciju.

## Vietējais dzīves cikls un ierobežojumi

1. Izveidojiet reģistrēto bināro failu, inicializējiet ACP un izveidojiet sesiju, kas sakņojas atlasītajā darba direktorijā. Inicializācijai ir desmit sekunžu ierobežojums.
2. Iesniedziet uzvedni un apkopojiet teksta paziņojumus tikai par šo sesiju. `sendPromptResult` atgriež tverto tekstu un iemeslu, kas norādīts vietējā uzvednes RPC atbildē. `sendPrompt` atgriež tekstu jebkurai aizmugursistēmai.
3. Izmantojiet vienu tūlītēju termiņu, ieskaitot nepabeigto inicializēšanu; pēc noklusējuma ir 120 sekundes. Vienlaicīgas uzvednes tajā pašā procesā tiek noraidītas.
4. Vietējā taimauta laikā mēģiniet `session/cancel` un pārtrauciet procesu. Ierobežots 100 ms logs ļauj paziņojumam izplūst pirms pārtraukšanas.
5. Aizveriet transportēšanas stāvokli un noņemiet sesiju, ja inicializācija neizdodas, savienojums tiek aizvērts, process tiek pārtraukts vai zvanītājs to nogalina.

Rīka atļauju pieprasījumi ir noraidīti. Failu sistēmas vai termināļa klienta iespējas netiek reklamētas. Šie ierobežojumi neaizstāj pašu pakārtoto bināro failu smilškastē un neaizstāj paša CLI autorizācijas iestatījumus.

Gan vietējais teksts, gan mantotais stdout/stderr saglabā ne vairāk kā 1 MiB rakstzīmes, saglabājot jaunāko izvadi ar paziņojumu par saīsināšanu. Atsevišķs vietējais vadu rāmis ir ierobežots līdz 2 MiB baitiem pirms SDK parsēšanas. Buferi tiek atiestatīti pēc uzvednes.

`kill(sessionId)` nosūta SIGTERM, pēc tam SIGKILL pēc piecām sekundēm, ja process nav izgājis. Mantotās uzvednes noildzes atbrīvo klausītājus un taimerus, bet atstāj sesiju pieejamu citai uzvednei; zvanītāji paliek atbildīgi par `kill()` vai `killAll()` kad tas ir pabeigts.

## Pasākumi un apskate

Pārvaldnieks izstaro `stdout`, `stderr` un `exit`, katrs ar `sessionId`. `sessionError` ziņo par sanitizētas transportēšanas kļūdu. Saderības `error` notikums tiek izvadīts tikai tad, ja tam ir abonents, tāpēc trūkstošs binārs nevar izraisīt neapstrādātu EventEmitter kļūdu.

Izvēles rīka atjauninājuma atzvanīšana novēro `tool_call` un `tool_call_update` paziņojumus par sākotnējās sesijas pašreizējo gājienu. Katrs atjauninājums veic rīka izsaukumu ID un var ietvert rezultātu vai kļūdu datus. Darbinieks veic instrumenta izsaukumu un tieši saņem tā rezultātu. Apstrādājiet visas novērotās lietderīgās kravas kā neuzticamus datus.

- `getSession(sessionId)` atgriež pārvaldītu sesiju vai `undefined`.
- `getActiveSessions()` neietver pārtrauktās vai apturēšanas sesijas.
- `sendInput(sessionId, input)` ir pieejams tikai mantotajam adapterim; native ACP noraida neapstrādātu ievadi, lai aizsargātu savu JSON-RPC straumi.
- `killAll()` pārtrauc katru šīs instances pārvaldīto sesiju.

## Validācijas robežas

Deterministiski testa dati aptver vietējo sākotnējo saziņu, teksta izvadi,
noraidītās atļaujas, atcelšanu, vienlaicīgas uzvednes, neveiksmīgu inicializāciju,
procesa beigšanu, izvades ierobežojumus un noslēpumu izolāciju. Joprojām tiek
aptvertas esošās mantoto buferu/klausītāju regresijas. Šie testi neapliecina
aktīvu Gemini pieteikšanos vai veiksmīgu nodrošinātāja secinājumu ģenerēšanu;
tam nepieciešams atsevišķi autorizēts pārbaudes tests mērķa vidē.

## Saistītā dokumentācija

- [Aģentu protokoli](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI palaišanas līgumi](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI rīki](../reference/CLI-TOOLS.md)
- [A2A serveris](./A2A-SERVER.md)
- [Mākoņa aģenti](./CLOUD_AGENT.md)
