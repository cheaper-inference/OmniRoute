# ACP registry and registered CLI launchers (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute oddeľuje **zisťovanie CLI**, **natívny Agent Client Protocol** a
**staršie adaptéry stdio**. Nájdenie nainštalovaného binárneho súboru nepotvrdzuje jeho
autentifikáciu, kompatibilitu modelu ani pripravenosť spracovať prompt.

Dashboard používa `GET /api/acp/agents` a `POST /api/acp/agents` na inventarizáciu
a registráciu vlastných agentov. Ide o lokálne správcovské trasy, nie o
verejné API na spúšťanie procesov alebo odosielanie promptov. Interný
`AcpManager` sa automaticky nestáva záložným poskytovateľom HTTP.

## Registrované zmluvy

`config/cli-tools-manifest.json` je zdrojom pravdy pre vstavané spúšťacie binárne súbory, argumenty a backendové režimy. Register odvodzuje svoje definície z tohto manifestu. Detekcia sa uloží do vyrovnávacej pamäte na 60 sekúnd.

- `acp`: zmluva Gemini spúšťa `gemini --acp`. Samostatná položka Antigravity CLI (`agy`) skúma `agy --version` a spúšťa `agy acp`. Obe používajú ACP JSON-RPC oddelené novým riadkom prostredníctvom oficiálneho TypeScript SDK.
- `stdio-adapter`: ostatné registrované zmluvy si ponechajú starý adaptér pre nový riadok-vstup, stdout-výstup. Dvojsekundová perióda nečinnosti výstupu ukončí jeho odozvu. Tento adaptér áno** nie** certifikovať natívnu podporu ACP pre tieto CLIs.

Pozrite si oficiálnu dokumentáciu k spusteniu [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) a [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klient používa [oficiálny ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) na inicializáciu, vytváranie relácií, rýchle požiadavky, upozornenia a zrušenie.

Definície vlastných agentov zostávajú zmluvami o spustení riadenými správcom. Registrácia binárneho súboru a udelenie argumentov, ktoré spracujú privilégiá lokálneho spúšťania používateľa servera; registrácia nie je pieskovisko. Testy verzie akceptujú iba zaregistrovaný spustiteľný súbor a príznak rozpoznanej verzie.

## Interné spustenie API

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

`spawn(agentId, options)` rieši spustiteľný súbor a argumenty zo zaregistrovanej definície a akceptuje `cwd` a `env` ako svoje možnosti spustenia. Kód dôveryhodnej aplikácie môže odovzdať samostatný tretí argument s `httpMcpServers` a spätné volanie aktualizácie nástroja pre natívnu reláciu. Predvolený grant je prázdny. Agent musí inzerovať podporu HTTP MCP predtým, ako dostane akékoľvek serverové deskriptory v `session/new`. Manažér zachytí grant pri spustení a použije rovnaké hodnoty na vytvorenie relácie. spustenie Antigravity používa na takýto grant `--process-per-session`.

Dieťa zdedí rovnaký operačný systém, terminál, miestne nastavenie a zoznam povolených certifikátov ako spúšťače CLI. tajomstvá Server/provider sa neskopírujú z nadradeného prostredia. Poverenia potrebné pre zvolený CLI musia byť odovzdané explicitne alebo poskytnuté prostredníctvom vlastnej lokálnej autentifikácie daného CLI. Dieťa má stále oprávnenia na súborový systém lokálneho používateľa a môže čítať svoju vlastnú konfiguráciu.

## Natívny životný cyklus a limity

1. Spustite zaregistrovaný binárny súbor, inicializujte ACP a vytvorte reláciu zakorenenú vo vybranom pracovnom adresári. Inicializácia má desaťsekundový limit.
2. Odošlite výzvu a zbierajte textové upozornenia iba pre túto reláciu. `sendPromptResult` vráti zachytený text a dôvod uvedený v odpovedi RPC natívnej výzvy. `sendPrompt` vráti text pre ktorýkoľvek backend.
3. Použite jeden rýchly termín vrátane akejkoľvek nedokončenej inicializácie; predvolená hodnota je 120 sekúnd. Súbežné výzvy v rovnakom procese sú odmietnuté.
4. Pri natívnom časovom limite skúste `session/cancel` a ukončite proces. Ohraničené 100 ms okno umožňuje, aby sa upozornenie pred ukončením vyplo.
5. Zatvorte transportný stav a odstráňte reláciu, keď inicializácia zlyhá, spojenie sa uzavrie, proces sa ukončí alebo ho volajúci zabije.

Žiadosti o povolenie nástroja sú zamietnuté. Nie sú inzerované žiadne možnosti súborového systému alebo terminálového klienta. Tieto obmedzenia neupravujú samotný podriadený binárny súbor ani nenahrádzajú vlastné nastavenia autorizácie CLI.

Natívny text aj starý stdout/stderr si zachovajú najviac 1 MiB znakov, pričom najnovší výstup zostane s upozornením na skrátenie. Pred analýzou SDK je individuálny natívny drôtový rámec obmedzený na 2 MiB bajtov. Vyrovnávacie pamäte sa resetujú na výzvu.

`kill(sessionId)` odošle SIGTERM, potom SIGKILL po piatich sekundách, ak sa proces neukončil. Časové limity starších výziev uvoľnia poslucháčov a časovačov, ale ponechávajú reláciu k dispozícii pre ďalšiu výzvu; volajúci zostávajú po dokončení zodpovední za `kill()` alebo `killAll()`.

## Udalosti a kontrola

Manažér vydáva `stdout`, `stderr` a `exit`, každý so `sessionId`. `sessionError` hlási chybu dezinfikovanej prepravy. Udalosť kompatibility `error` sa vysiela iba vtedy, keď má predplatiteľa, takže chýbajúci binárny súbor nemôže spôsobiť neošetrenú chybu EventEmitter.

Voliteľné spätné volanie aktualizácie nástroja sleduje upozornenia `tool_call` a `tool_call_update` pre aktuálny ťah pôvodnej relácie. Každá aktualizácia nesie volanie nástroja ID a môže obsahovať údaje o výsledkoch alebo chybách. Pracovník vykoná volanie nástroja a priamo dostane jeho výsledok. Zaobchádzajte so všetkými pozorovanými užitočnými zaťaženiami ako s nedôveryhodnými údajmi.

- `getSession(sessionId)` vráti riadenú reláciu alebo `undefined`.
- `getActiveSessions()` nezahŕňa zastavené alebo zastavujúce relácie.
- `sendInput(sessionId, input)` je k dispozícii iba pre živý pôvodný adaptér; natívne ACP odmieta nespracovaný vstup, aby chránil svoj tok JSON-RPC.
- `killAll()` ukončí každú reláciu spravovanú touto inštanciou.

## Hranice overovania

Deterministické testovacie prípravky pokrývajú natívne nadviazanie spojenia,
textový výstup, zamietnuté oprávnenia, zrušenie, súbežné prompty, neúspešnú
inicializáciu, ukončenie procesu, limity výstupu a izoláciu tajných údajov.
Existujúce regresie vyrovnávacej pamäte a poslucháčov staršieho adaptéra zostávajú
pokryté. Tieto testy nepreukazujú funkčné prihlásenie do Gemini ani úspešnú inferenciu
poskytovateľa; tie vyžadujú samostatne autorizovaný základný test v cieľovom prostredí.

## Súvisiaca dokumentácia

- [Protokoly agentov](./AGENT_PROTOCOLS_GUIDE.md)
- [Spúšťacie kontrakty CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Nástroje CLI](../reference/CLI-TOOLS.md)
- [Server A2A](./A2A-SERVER.md)
- [Cloudoví agenti](./CLOUD_AGENT.md)
