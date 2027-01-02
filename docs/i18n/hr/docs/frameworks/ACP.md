# ACP registry and registered CLI launchers (Hrvatski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute razdvaja **otkrivanje CLI alata**, **izvorni Agent Client Protocol** i
**naslijeđene stdio adaptere**. Pronalaženje instalirane binarne datoteke ne potvrđuje njezinu
autentikaciju, kompatibilnost modela ni spremnost za obradu upita.

Nadzorna ploča koristi `GET /api/acp/agents` i `POST /api/acp/agents` za inventar
i registraciju prilagođenih agenata. To su upravljačke rute dostupne samo lokalno, a ne
javni API za pokretanje procesa ili slanje upita. Interni
`AcpManager` ne postaje automatski rezervni HTTP pružatelj.

## Registrirani ugovori

`config/cli-tools-manifest.json` je izvor istine za ugrađene binarne datoteke za pokretanje, argumente i pozadinske načine rada. Registar izvodi svoje definicije iz tog manifesta. Otkrivanje se pohranjuje u predmemoriju 60 sekundi.

- `acp`: Gemini ugovor pokreće `gemini --acp`. Odvojeni Antigravity CLI unos (`agy`) ispituje `agy --version` i pokreće `agy acp`. Oba koriste ACP JSON-RPC razgraničen novim redcima kroz službeni TypeScript SDK.
- `stdio-adapter`: drugi registrirani ugovori zadržavaju naslijeđeni adapter za unos novog retka, stdout-izlaz. Period mirovanja izlaza od dvije sekunde završava njegov odgovor. Ovaj adapter radi** ne** potvrditi izvornu ACP podršku za one CLIs.

Pogledajte službenu dokumentaciju o pokretanju [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) i [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klijent koristi [službeni ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) za inicijalizaciju, stvaranje sesije, brze zahtjeve, obavijesti i otkazivanje.

Definicije prilagođenih agenata ostaju ugovori o pokretanju koje kontrolira administrator. Registriranje binarnih i argumenata koji obrađuju lokalne izvršne privilegije korisnika poslužitelja; registracija nije sandbox. Probe verzije prihvaćaju samo registriranu izvršnu datoteku i oznaku prepoznate verzije.

## Interno pokretanje API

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

`spawn(agentId, options)` rješava izvršnu datoteku i argumente iz registrirane definicije i prihvaća `cwd` i `env` kao opcije pokretanja. Kôd pouzdane aplikacije može proslijediti zaseban treći argument sa `httpMcpServers` i povratnim pozivom ažuriranja alata za izvornu sesiju. Zadana dodjela je prazna. Agent mora oglasiti podršku HTTP MCP prije nego što primi deskriptore poslužitelja u `session/new`. Upravitelj bilježi odobrenje pri pokretanju i koristi iste vrijednosti za stvaranje sesije. Pokretanje Antigravity-a koristi `--process-per-session` za takvu dodjelu.

Dijete nasljeđuje isti operativni sustav, terminal, lokalizaciju i popis dopuštenih certifikata kao CLI pokretači. Server/provider tajne se ne kopiraju iz nadređenog okruženja. Vjerodajnice potrebne odabranom CLI moraju se proslijediti eksplicitno ili dostaviti kroz vlastitu lokalnu provjeru autentičnosti tog CLI. Dijete i dalje ima dopuštenja lokalnog korisničkog datotečnog sustava i može čitati vlastitu konfiguraciju.

## Izvorni životni ciklus i ograničenja

1. Izradite registriranu binarnu datoteku, inicijalizirajte ACP i kreirajte sesiju ukorijenjenu u odabranom radnom direktoriju. Inicijalizacija ima ograničenje od deset sekundi.
2. Pošaljite upit i prikupite tekstualne obavijesti samo za tu sesiju. `sendPromptResult` vraća snimljeni tekst i razlog prijavljen u izvornom promptnom RPC odgovoru. `sendPrompt` vraća tekst za bilo koji backend.
3. Koristite jedan brzi rok, uključujući nedovršenu inicijalizaciju; zadano je 120 sekundi. Odbijaju se istovremeni upiti u istom procesu.
4. Nakon izvornog vremenskog ograničenja, pokušajte `session/cancel` i prekinuti proces. Ograničeni prozor od 100 ms omogućuje ispiranje obavijesti prije prekida.
5. Zatvori stanje prijenosa i ukloni sesiju kada inicijalizacija ne uspije, veza se zatvori, proces izađe ili ga pozivatelj prekine.

Zahtjevi za dopuštenje alata su odbijeni. Ne oglašavaju se mogućnosti datotečnog sustava ili terminalskog klijenta. Ova ograničenja ne postavljaju samu binarnu datoteku dijete u sandbox niti zamjenjuju CLI ine vlastite postavke autorizacije.

I izvorni tekst i naslijeđeni stdout/stderr zadržavaju najviše 1 MiB znakova, zadržavajući najnoviji izlaz s obavijesti o skraćivanju. Pojedinačni nativni žičani okvir ograničen je na 2 MiB bajtova prije SDK analize. Resetiranje međuspremnika po upitu.

`kill(sessionId)` šalje SIGTERM, zatim SIGKILL nakon pet sekundi ako proces nije izašao. Istek naslijeđenog odzivnika oslobađa slušatelje i mjerače vremena, ali ostavlja sesiju dostupnom za drugi upit; pozivatelji ostaju odgovorni za `kill()` ili `killAll()` kada završe.

## Događaji i inspekcija

Upravitelj emitira `stdout`, `stderr` i `exit`, svaki sa `sessionId`. `sessionError` prijavljuje pogrešku saniranog transporta. Događaj kompatibilnosti `error` emitira se samo kada ima pretplatnika, tako da binarna datoteka koja nedostaje ne može uzrokovati neobrađenu pogrešku EventEmitter.

Neobavezni povratni poziv ažuriranja alata promatra `tool_call` i `tool_call_update` obavijesti za trenutni red početne sesije. Svako ažuriranje nosi poziv alata ID i može uključivati podatke o rezultatu ili pogrešci. Radnik izvodi poziv alata i izravno prima njegov rezultat. Tretirajte sve promatrane podatke kao nepouzdane podatke.

- `getSession(sessionId)` vraća upravljanu sesiju ili `undefined`.
- `getActiveSessions()` isključuje zaustavljene ili prekinute sesije.
- `sendInput(sessionId, input)` je dostupan samo za live legacy adapter; izvorni ACP odbija sirovi unos kako bi zaštitio svoj JSON-RPC tok.
- `killAll()` prekida svaku sesiju kojom upravlja ta instanca.

## Granice provjere valjanosti

Determinističke testne strukture obuhvaćaju izvorno uspostavljanje veze, tekstni izlaz, odbijena
dopuštenja, otkazivanje, istodobne upite, neuspjelu inicijalizaciju, završetak
procesa, ograničenja izlaza i izolaciju tajni. Postojeće regresije naslijeđenih međuspremnika/osluškivača
i dalje su pokrivene. Ti testovi ne dokazuju aktivnu prijavu u Gemini
ni uspješno izvođenje zaključivanja pružatelja; za to je potreban zasebno autoriziran osnovni
test u ciljnom okruženju.

## Povezana dokumentacija

- [Protokoli agenata](./AGENT_PROTOCOLS_GUIDE.md)
- [Ugovori za pokretanje CLI alata](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI alati](../reference/CLI-TOOLS.md)
- [A2A poslužitelj](./A2A-SERVER.md)
- [Agenti u oblaku](./CLOUD_AGENT.md)
