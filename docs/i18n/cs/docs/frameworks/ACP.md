# ACP registry and registered CLI launchers (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute odděluje **zjišťování CLI**, **nativní Agent Client Protocol** a
**starší adaptéry stdio**. Nalezení nainstalovaného binárního souboru nepotvrzuje
jeho autentizaci, kompatibilitu modelu ani připravenost zpracovat prompt.

Řídicí panel používá `GET /api/acp/agents` a `POST /api/acp/agents` pro inventář
a registraci vlastních agentů. Jedná se o místní trasy pro správu, nikoli o
veřejné API pro spouštění procesů nebo odesílání promptů. Interní
`AcpManager` se automaticky nestává záložním poskytovatelem HTTP.

## Registrované smlouvy

`config/cli-tools-manifest.json` je zdrojem pravdy pro vestavěné spouštěcí binární soubory, argumenty a backendové režimy. Registr odvozuje své definice z tohoto manifestu. Detekce je uložena v mezipaměti po dobu 60 sekund.

- `acp`: smlouva Gemini spouští `gemini --acp`. Samostatná položka Antigravity CLI (`agy`) prozkoumá `agy --version` a spustí `agy acp`. Oba používají nový řádek ACP JSON-RPC prostřednictvím oficiálního TypeScript SDK.
- `stdio-adapter`: ostatní registrované smlouvy si uchovávají starší adaptér pro vstup nového řádku, stdout-výstup. Dvousekundová perioda nečinnosti výstupu ukončí jeho odezvu. Tento adaptér ano** ne** certifikovat nativní podporu ACP pro tyto CLIs.

Podívejte se na oficiální spouštěcí dokumentaci pro [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) a [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klient používá [oficiální ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) pro inicializaci, vytváření relace, žádosti o výzvy, upozornění a zrušení.

Definice vlastních agentů zůstávají spouštěcími smlouvami řízenými správcem. Registrace binárního souboru a udělení argumentů, které zpracovávají oprávnění lokálního spuštění uživatele serveru; registrace není sandbox. Testy verze přijímají pouze registrovaný spustitelný soubor a příznak rozpoznané verze.

## Interní spuštění API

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

`spawn(agentId, options)` řeší spustitelný soubor a argumenty z registrované definice a přijímá `cwd` a `env` jako své možnosti spuštění. Kód důvěryhodné aplikace může předat samostatný třetí argument s `httpMcpServers` a zpětné volání aktualizace nástroje pro nativní relaci. Výchozí grant je prázdný. Agent musí inzerovat podporu HTTP MCP než obdrží deskriptory serveru v `session/new`. Správce zachytí grant při spuštění a použije stejné hodnoty pro vytvoření relace. Spuštění Antigravity používá pro takový grant `--process-per-session`.

Dítě zdědí stejný operační systém, terminál, národní prostředí a seznam povolených certifikátů jako spouštěče CLI. Tajné klíče Server/provider se nekopírují z nadřazeného prostředí. Pověření potřebná pro vybraný CLI musí být předána explicitně nebo poskytnuta prostřednictvím vlastního místního ověřování daného CLI. Dítě má stále oprávnění k souborovému systému místního uživatele a může číst svou vlastní konfiguraci.

## Nativní životní cyklus a limity

1. Vytvořte registrovanou binárku, inicializujte ACP a vytvořte relaci zakořeněnou ve vybraném pracovním adresáři. Inicializace má limit deseti sekund.
2. Odešlete výzvu a shromažďujte textová oznámení pouze pro tuto relaci. `sendPromptResult` vrátí zachycený text a důvod uvedený v odpovědi RPC nativní výzvy. `sendPrompt` vrátí text pro kterýkoli backend.
3. Použijte jeden promptní termín, včetně jakékoli nedokončené inicializace; výchozí hodnota je 120 sekund. Souběžné výzvy ve stejném procesu jsou odmítnuty.
4. Při nativním časovém limitu zkuste `session/cancel` a ukončete proces. Ohraničené 100 ms okno umožňuje vyprázdnění oznámení před ukončením.
5. Zavřete transportní stav a odeberte relaci, když selže inicializace, zavře se připojení, proces se ukončí nebo jej volající ukončí.

Žádosti o povolení nástroje jsou zamítnuty. Nejsou inzerovány žádné možnosti souborového systému nebo terminálového klienta. Tato omezení neupravují samotný podřízený binární soubor ani nenahrazují vlastní nastavení autorizace CLI.

Nativní text i starší stdout/stderr si zachovají maximálně 1 MiB znaků, přičemž nejnovější výstup zůstane s upozorněním na zkrácení. Individuální nativní drátový rámec je před analýzou SDK omezen na 2 MiB bytů. Vyrovnávací paměti se resetují na výzvu.

`kill(sessionId)` odešle SIGTERM, poté SIGKILL po pěti sekundách, pokud proces neukončil. Časové limity starší výzvy uvolní posluchače a časovače, ale ponechávají relaci dostupnou pro další výzvu; volající zůstávají po dokončení odpovědní za `kill()` nebo `killAll()`.

## Akce a kontrola

Manažer vysílá `stdout`, `stderr` a `exit`, každý s `sessionId`. `sessionError` hlásí chybu dezinfikovaného transportu. Událost kompatibility `error` se vysílá pouze v případě, že má předplatitele, takže chybějící binární soubor nemůže způsobit neošetřenou chybu EventEmitter.

Volitelné zpětné volání aktualizace nástroje sleduje upozornění `tool_call` a `tool_call_update` pro aktuální tah původní relace. Každá aktualizace nese volání nástroje ID a může obsahovat data o výsledcích nebo chybách. Pracovník provede vyvolání nástroje a přímo obdrží jeho výsledek. Zacházejte se všemi pozorovanými daty jako s nedůvěryhodnými daty.

- `getSession(sessionId)` vrací spravovanou relaci nebo `undefined`.
- `getActiveSessions()` vylučuje zastavené nebo zastavující relace.
- `sendInput(sessionId, input)` je k dispozici pouze pro živý starší adaptér; nativní ACP odmítá nezpracovaný vstup, aby chránil svůj stream JSON-RPC.
- `killAll()` ukončí každou relaci spravovanou touto instancí.

## Hranice validace

Deterministické testovací přípravky pokrývají nativní navázání komunikace,
textový výstup, odmítnutá oprávnění, rušení, souběžné prompty, neúspěšnou
inicializaci, ukončení procesu, limity výstupu a izolaci tajných údajů.
Stávající regrese vyrovnávacích pamětí a posluchačů staršího adaptéru zůstávají
pokryty. Tyto testy neprokazují funkční přihlášení ke Gemini ani úspěšnou
inference poskytovatele; ty vyžadují samostatně autorizovaný základní test
v cílovém prostředí.

## Související dokumentace

- [Protokoly agentů](./AGENT_PROTOCOLS_GUIDE.md)
- [Kontrakty spouštění CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Nástroje CLI](../reference/CLI-TOOLS.md)
- [Server A2A](./A2A-SERVER.md)
- [Cloudoví agenti](./CLOUD_AGENT.md)
