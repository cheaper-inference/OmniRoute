# ACP registry and registered CLI launchers (Lietuvių)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute atskiria **CLI aptikimą**, **savitąjį Agent Client Protocol** ir
**senesnius stdio adapterius**. Įdiegto vykdomojo failo aptikimas nepatvirtina jo
autentifikavimo, modelio suderinamumo ar pasirengimo apdoroti užklausą.

Valdymo skydelis naudoja `GET /api/acp/agents` ir `POST /api/acp/agents` inventoriui
bei pasirinktinių agentų registracijai. Tai yra tik vietiniam naudojimui skirti valdymo maršrutai, o ne
viešoji API procesams paleisti ar užklausoms pateikti. Vidinis
`AcpManager` automatiškai netampa atsarginiu HTTP teikėju.

## Registruotos sutartys

`config/cli-tools-manifest.json` yra tiesos šaltinis apie integruotus dvejetainius paleidimo failus, argumentus ir pagrindinius režimus. Registras gauna apibrėžimus iš to manifesto. Aptikimas talpykloje saugomas 60 sekundžių.

- `acp`: Gemini sutartis paleidžiama `gemini --acp`. Atskiras Antigravity CLI įrašas (`agy`) patikrina `agy --version` ir paleidžia `agy acp`. Abu naudoja naujomis eilutėmis atskirtą ACP JSON-RPC per oficialų TypeScript SDK.
- `stdio-adapter`: kitose registruotose sutartyse išlaikomas senas naujos eilutės įvesties, stdout išvesties adapteris. Dviejų sekundžių išėjimo tuščiosios eigos laikotarpis baigia atsakymą. Šis adapteris tai daro** ne** patvirtinti vietinį ACP palaikymą tiems CLIs.

Žr. oficialią [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) ir [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) paleidimo dokumentaciją. Klientas naudoja [oficialų ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) inicijavimui, seanso kūrimui, greitoms užklausoms, pranešimams ir atšaukimui.

Tinkinto agento apibrėžimai išlieka administratoriaus valdomomis paleidimo sutartimis. Dvejetainės ir argumentų registravimas suteikia serverio vartotojo vietines vykdymo teises; registracija nėra smėlio dėžė. Versijų tyrimai priima tik registruotą vykdomąjį failą ir pripažintą versijos vėliavėlę.

## Vidinis paleidimas API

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

`spawn(agentId, options)` išsprendžia vykdomąjį failą ir argumentus iš užregistruoto apibrėžimo ir priima `cwd` ir `env` kaip paleidimo parinktis. Patikimas programos kodas gali perduoti atskirą trečiąjį argumentą su `httpMcpServers` ir įrankio atnaujinimo atgalinį iškvietimą vietiniam seansui. Numatytoji dotacija tuščia. Agentas turi reklamuoti HTTP MCP palaikymą prieš gaudamas serverio deskriptorius `session/new`. Valdytojas fiksuoja dotaciją paleidimo metu ir naudoja tas pačias reikšmes kurdamas seansą. Antigravity paleidimas tokiai dotacijai naudoja `--process-per-session`.

Vaikas paveldi tą pačią operacinę sistemą, terminalą, lokalę ir sertifikatų leistinų sąrašą kaip ir CLI paleidimo priemonės. Server/provider paslaptys nėra nukopijuojamos iš pirminės aplinkos. Kredencialai, reikalingi pasirinktam CLI turi būti aiškiai perduoti arba pateikti per to CLI vietinį autentifikavimą. Vaikas vis dar turi vietinio vartotojo failų sistemos leidimus ir gali skaityti savo konfigūraciją.

## Natūralus gyvavimo ciklas ir ribos

1. Sukurkite registruotą dvejetainį failą, inicijuokite ACP ir sukurkite seansą, įsišaknijusią pasirinktame darbiniame kataloge. Inicijuoti yra dešimties sekundžių riba.
2. Pateikite raginimą ir rinkite tekstinius pranešimus tik apie tą seansą. `sendPromptResult` grąžina užfiksuotą tekstą ir priežastį, nurodytą savajame RPC atsakyme. `sendPrompt` grąžina bet kurios užpakalinės programos tekstą.
3. Naudokite vieną greitą terminą, įskaitant bet kokį nebaigtą inicijavimą; numatytasis yra 120 sekundžių. Vienalaikiai raginimai tame pačiame procese atmetami.
4. Pasibaigus vietiniam skirtajam laikui, pabandykite `session/cancel` ir nutraukite procesą. Apribotas 100 ms langas leidžia pranešimui išplauti prieš nutraukiant.
5. Uždarykite transportavimo būseną ir pašalinkite seansą, kai inicijavimas nepavyksta, ryšys užsidaro, procesas baigiasi arba skambinantis asmuo jį nužudo.

Įrankio leidimo užklausos atmetamos. Jokios failų sistemos ar terminalo kliento galimybės nėra reklamuojamos. Šie apribojimai nepakeičia paties antrinio dvejetainio failo arba nepakeičia paties CLI autorizacijos nustatymų.

Tiek vietiniame tekste, tiek senajame stdout/stderr išlaikoma daugiausia 1 MiB simbolių, išsaugoma naujausia išvestis su sutrumpinimo pranešimu. Atskiras vietinis laidinis rėmelis ribojamas iki 2 MiB baitų prieš SDK analizę. Buferiai nustatomi iš naujo pagal raginimą.

`kill(sessionId)` siunčia SIGTERM, tada SIGKILL po penkių sekundžių, jei procesas nebuvo baigtas. Pasenę raginimo skirtis laikas atleidžia klausytojus ir laikmačius, bet palieka seansą prieinamą kitam raginimui; Baigę skambintojai lieka atsakingi už `kill()` arba `killAll()`.

## Renginiai ir apžiūra

Valdytojas skleidžia `stdout`, `stderr` ir `exit`, kiekvienas su `sessionId`. `sessionError` praneša apie dezinfekuotą transportavimo klaidą. Suderinamumo `error` įvykis siunčiamas tik tada, kai jis turi abonentą, todėl trūkstamas dvejetainis negali sukelti neapdorotos EventEmitter klaidos.

Pasirenkamas įrankio atnaujinimo atgalinis skambutis stebi `tool_call` ir `tool_call_update` pranešimus apie dabartinį pradinės sesijos eigą. Kiekvienas naujinimas turi įrankio iškvietimą ID ir gali apimti rezultatų arba klaidų duomenis. Darbuotojas atlieka įrankio iškvietimą ir tiesiogiai gauna jo rezultatą. Laikykite visus pastebėtus naudingus krovinius kaip nepatikimus duomenis.

- `getSession(sessionId)` grąžina valdomą seansą arba `undefined`.
- `getActiveSessions()` neapima sustabdytų arba sustabdytų seansų.
- `sendInput(sessionId, input)` galima tik naudojant seną adapterį; native ACP atmeta neapdorotą įvestį, kad apsaugotų savo JSON-RPC srautą.
- `killAll()` nutraukia kiekvieną to egzemplioriaus valdomą seansą.

## Tikrinimo ribos

Deterministiniai testiniai duomenys apima savąją užmezgimo procedūrą, tekstinę išvestį, atmestus
leidimus, atšaukimą, lygiagrečias užklausas, nepavykusį inicijavimą, proceso
baigimą, išvesties ribas ir paslapčių izoliavimą. Esamos senesnių buferių ir klausytojų
regresijos tebėra testuojamos. Šie testai nepatvirtina veikiančio Gemini prisijungimo
ar sėkmingos teikėjo inferencijos; tam tikslinėje aplinkoje reikalingas atskirai autorizuotas kontrolinis
testas.

## Susijusi dokumentacija

- [Agentų protokolai](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI paleidimo sutartys](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI įrankiai](../reference/CLI-TOOLS.md)
- [A2A serveris](./A2A-SERVER.md)
- [Debesijos agentai](./CLOUD_AGENT.md)
