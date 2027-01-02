# ACP registry and registered CLI launchers (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute razdvaja **otkrivanje CLI-ja**, **izvorni Agent Client Protocol** i
**naslijeđene stdio adaptere**. Pronalaženje instalirane binarne datoteke ne dokazuje njenu
autentifikaciju, kompatibilnost modela niti spremnost za obradu upita.

Kontrolna ploča koristi `GET /api/acp/agents` i `POST /api/acp/agents` za inventar
i registraciju prilagođenih agenata. Ovo su upravljačke rute dostupne samo lokalno, a ne
javni API za pokretanje procesa ili slanje upita. Interni
`AcpManager` ne postaje automatski rezervni HTTP pružalac.

## Registrovani ugovori

`config/cli-tools-manifest.json` je izvor istine za ugrađene binarne datoteke, argumente i pozadinske načine rada. Registar izvodi svoje definicije iz tog manifesta. Detekcija se kešira 60 sekundi.

- `acp`: Gemini ugovor pokreće `gemini --acp`. Odvojeni unos Antigravity CLI (`agy`) ispituje `agy --version` i pokreće `agy acp`. Oba koriste ACP JSON-RPC razdvojen novim redovima preko službenog TypeScript SDK.
- `stdio-adapter`: ostali registrovani ugovori zadržavaju naslijeđeni adapter za unos novog reda, stdout-output. Period mirovanja izlaza od dvije sekunde završava svoj odgovor. Ovaj adapter radi** ne** certificirati izvornu ACP podršku za te CLIs.

Pogledajte zvaničnu dokumentaciju za lansiranje za [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) i [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Klijent koristi [zvanični ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) za inicijalizaciju, kreiranje sesije, brze zahteve, obaveštenja i otkazivanje.

Definicije prilagođenog agenta ostaju ugovori o pokretanju koje kontrolira administrator. Registriranje binarne i argumenata dodjeljuje da obrađuju privilegije lokalnog izvršavanja korisnika servera; registracija nije sandbox. Probe verzije prihvataju samo registrovanu izvršnu datoteku i oznaku prepoznate verzije.

## Interno lansiranje API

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

`spawn(agentId, options)` rješava izvršnu datoteku i argumente iz registrirane definicije i prihvaća `cwd` i `env` kao svoje opcije pokretanja. Kôd pouzdane aplikacije može prenijeti zasebni treći argument sa `httpMcpServers` i povratnim pozivom za ažuriranje alata za izvornu sesiju. Podrazumevano odobrenje je prazno. Agent mora oglašavati podršku HTTP MCP prije nego što primi bilo kakve serverske deskriptore u `session/new`. Upravitelj bilježi odobrenje pri pokretanju i koristi iste vrijednosti za kreiranje sesije. Lansiranje Antigravity-a koristi `--process-per-session` za takav grant.

Dijete nasljeđuje isti operativni sistem, terminal, lokalizaciju i listu dozvoljenih certifikata kao i CLI pokretači. Server/provider tajne se ne kopiraju iz roditeljskog okruženja. Akreditivi potrebni odabranom CLI moraju biti eksplicitno proslijeđeni ili dostavljeni kroz vlastitu lokalnu autentifikaciju tog CLI. Dijete još uvijek ima dozvole za sistem datoteka lokalnog korisnika i može čitati vlastitu konfiguraciju.

## Prirodni životni ciklus i ograničenja

1. Postavite registrovani binarni fajl, inicijalizirajte ACP i kreirajte sesiju ukorijenjenu u odabranom radnom direktoriju. Inicijalizacija ima ograničenje od deset sekundi.
2. Pošaljite upit i prikupite tekstualna obavještenja samo za tu sesiju. `sendPromptResult` vraća snimljeni tekst i razlog prijavljen u izvornom prompt RPC odgovoru. `sendPrompt` vraća tekst za bilo koju pozadinu.
3. Koristite jedan brzi rok, uključujući bilo koju nedovršenu inicijalizaciju; podrazumevano je 120 sekundi. Istovremeni upiti u istom procesu se odbijaju.
4. Na izvornom isteku, pokušajte `session/cancel` i prekinuti proces. Ograničeni prozor od 100 ms omogućava ispiranje obavijesti prije završetka.
5. Zatvorite transportno stanje i uklonite sesiju kada inicijalizacija ne uspije, veza se zatvori, proces izađe ili ga pozivatelj ubije.

Zahtjevi za dozvolu alata su odbijeni. Nisu oglašene mogućnosti datotečnog sistema ili terminalnog klijenta. Ova ograničenja ne postavljaju u sandbox samu podređenu binarnu datoteku niti zamjenjuju CLI-ove vlastite postavke autorizacije.

I izvorni tekst i naslijeđeni stdout/stderr zadržavaju najviše 1 MiB znakova, zadržavajući najnoviji izlaz s napomenom o skraćenju. Pojedinačni izvorni žičani okvir je ograničen na 2 MiB bajtova prije SDK raščlanjivanja. Resetovanje bafera po promptu.

`kill(sessionId)` šalje SIGTERM, zatim SIGKILL nakon pet sekundi ako proces nije izašao. Vremenska ograničenja zastarjelih prompt-a oslobađaju slušaoce i tajmere, ali ostavljaju sesiju dostupnom za drugu prompt; pozivaoci ostaju odgovorni za `kill()` ili `killAll()` kada završe.

## Događaji i inspekcija

Menadžer emituje `stdout`, `stderr` i `exit`, svaki sa `sessionId`. `sessionError` prijavljuje grešku sanitiziranog transporta. Događaj kompatibilnosti `error` se emituje samo kada ima pretplatnika, tako da nedostajući binarni fajl ne može uzrokovati neobrađenu EventEmitter grešku.

Opcioni povratni poziv za ažuriranje alata posmatra `tool_call` i `tool_call_update` obavještenja za trenutni zaokret polazne sesije. Svako ažuriranje nosi poziv alata ID i može uključivati podatke o rezultatu ili grešci. Radnik obavlja poziv alata i direktno prima njegov rezultat. Tretirajte sve uočene korisne podatke kao nepouzdane podatke.

- `getSession(sessionId)` vraća upravljanu sesiju ili `undefined`.
- `getActiveSessions()` isključuje zaustavljene ili zaustavljene sesije.
- `sendInput(sessionId, input)` je dostupan samo za live legacy adapter; izvorni ACP odbija sirovi unos kako bi zaštitio svoj JSON-RPC tok.
- `killAll()` prekida svaku sesiju kojom upravlja ta instanca.

## Granice validacije

Determinističke probne implementacije pokrivaju izvorno uspostavljanje veze, tekstualni izlaz, odbijene
dozvole, otkazivanje, istovremene upite, neuspjelu inicijalizaciju, završetak procesa,
ograničenja izlaza i izolaciju tajni. Postojeće regresije naslijeđenih međuspremnika/osluškivača
ostaju pokrivene. Ovi testovi ne demonstriraju aktivnu Gemini prijavu
niti uspješno izvođenje zaključaka kod pružaoca; za to je potreban zasebno autorizovan smoke
test u ciljnom okruženju.

## Povezana dokumentacija

- [Protokoli agenata](./AGENT_PROTOCOLS_GUIDE.md)
- [Ugovori za pokretanje CLI-ja](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI alati](../reference/CLI-TOOLS.md)
- [A2A server](./A2A-SERVER.md)
- [Agenti u oblaku](./CLOUD_AGENT.md)
