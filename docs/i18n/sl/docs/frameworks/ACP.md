# ACP registry and registered CLI launchers (Slovenščina)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute ločuje **odkrivanje CLI-jev**, **izvorni Agent Client Protocol** in
**starejše adapterje stdio**. Najdba nameščene izvršljive datoteke ne dokazuje
njene avtentikacije, združljivosti modela ali pripravljenosti za obdelavo poziva.

Nadzorna plošča uporablja `GET /api/acp/agents` in `POST /api/acp/agents` za popis
in registracijo agentov po meri. To so upravljavske poti, dostopne samo lokalno,
in ne javni API za zaganjanje procesov ali pošiljanje pozivov. Notranji
`AcpManager` ne postane samodejno nadomestni ponudnik HTTP.

## Registrirane pogodbe

`config/cli-tools-manifest.json` je vir resnice za vgrajene zagonske binarne datoteke, argumente in zaledne načine. Register izhaja iz tega manifesta. Zaznavanje se shrani v predpomnilnik za 60 sekund.

- `acp`: pogodba Gemini lansira `gemini --acp`. Ločen vnos Antigravity CLI (`agy`) preišče `agy --version` in zažene `agy acp`. Oba uporabljata z novo vrstico ločen ACP JSON-RPC prek uradnega TypeScript SDK.
- `stdio-adapter`: druge registrirane pogodbe ohranjajo podedovani adapter za vnos nove vrstice, stdout-izhod. Dvosekundno obdobje mirovanja izhoda konča njegov odziv. Ta adapter omogoča** ne** potrdi izvorno podporo ACP za te CLIs.

Oglejte si uradno dokumentacijo za zagon [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) in [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Odjemalec uporablja [uradni ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) za inicializacijo, ustvarjanje seje, hitre zahteve, obvestila in preklic.

Definicije agentov po meri ostajajo pogodbe o zagonu, ki jih nadzoruje skrbnik. Registriranje binarne datoteke in odobritev argumentov, ki obdelujejo privilegije lokalnega izvajanja uporabnika strežnika; registracija ni peskovnik. Preizkušanje različic sprejme samo registrirano izvedljivo datoteko in prepoznano zastavico različice.

## Notranji zagon API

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

`spawn(agentId, options)` razreši izvedljivo datoteko in argumente iz registrirane definicije ter sprejme `cwd` in `env` kot svoji možnosti zagona. Koda zaupanja vredne aplikacije lahko posreduje ločen tretji argument z `httpMcpServers` in povratnim klicem posodobitve orodja za izvorno sejo. Privzeta dodelitev je prazna. Agent mora oglaševati podporo HTTP MCP preden prejme kateri koli deskriptor strežnika v `session/new`. Upravitelj zajame odobritev ob zagonu in uporabi iste vrednosti za ustvarjanje seje. Zagon Antigravity uporablja `--process-per-session` za takšno dodelitev.

Podrejeni podeduje isti operacijski sistem, terminal, jezik in seznam dovoljenih potrdil kot zaganjalniki CLI. skrivnosti Server/provider niso kopirane iz nadrejenega okolja. Poverilnice, ki jih potrebuje izbrani CLI morajo biti posredovane izrecno ali dobavljene prek lastne lokalne avtentikacije CLI. Otrok ima še vedno dovoljenja za datotečni sistem lokalnega uporabnika in lahko bere lastno konfiguracijo.

## Izvorni življenjski cikel in omejitve

1. Ustvarite registrirano dvojiško datoteko, inicializirajte ACP in ustvarite sejo s koreninami v izbranem delovnem imeniku. Inicializacija ima omejitev desetih sekund.
2. Pošljite poziv in zbirajte besedilna obvestila samo za to sejo. `sendPromptResult` vrne zajeto besedilo in razlog, sporočen v izvornem odzivu RPC. `sendPrompt` vrne besedilo za oba zaledja.
3. Uporabite en takojšnji rok, vključno z morebitno nedokončano inicializacijo; privzeto je 120 sekund. Sočasni pozivi v istem procesu so zavrnjeni.
4. Ob izvirni časovni omejitvi poskusite `session/cancel` in prekinite postopek. Omejeno 100 ms okno omogoča izpiranje obvestila pred prekinitvijo.
5. Zaprite stanje prenosa in odstranite sejo, ko inicializacija ne uspe, se povezava prekine, proces zapusti ali ga klicatelj prekine.

Zahteve za dovoljenje za orodje so zavrnjene. Ne oglašujejo se zmožnosti datotečnega sistema ali terminalskega odjemalca. Te omejitve ne postavijo v peskovnik samega podrejenega binarnega zapisa ali nadomestijo avtorizacijskih nastavitev CLI.

Tako izvorno besedilo kot podedovani stdout/stderr ohranita največ 1 MiB znakov, pri čemer se ohrani najnovejši izhod z obvestilom o prisekanju. Posamezni izvorni žični okvir je pred razčlenjevanjem SDK omejen na 2 MiB bajtov. Medpomnilniki se ponastavijo na poziv.

`kill(sessionId)` pošlje SIGTERM, nato SIGKILL po petih sekundah, če se proces ni končal. Starejše časovne omejitve poziva sprostijo poslušalce in časovnike, vendar pustijo sejo na voljo za drug poziv; kličoči ostanejo odgovorni za `kill()` ali `killAll()` ko končajo.

## Dogodki in pregled

Upravitelj oddaja `stdout`, `stderr` in `exit`, vsak z `sessionId`. `sessionError` poroča o napaki saniranega transporta. Dogodek združljivosti `error` se sproži le, če ima naročnika, zato manjkajoča dvojiška datoteka ne more povzročiti neobravnavane napake EventEmitter.

Izbirni povratni klic posodobitve orodja opazuje obvestila `tool_call` in `tool_call_update` za trenutni obrat izvorne seje. Vsaka posodobitev nosi klic orodja ID in lahko vključuje rezultate ali podatke o napakah. Delavec izvede klic orodja in neposredno prejme njegov rezultat. Vse opažene koristne obremenitve obravnavajte kot nezaupljive podatke.

- `getSession(sessionId)` vrne upravljano sejo ali `undefined`.
- `getActiveSessions()` izključuje ustavljene ali ustavljene seje.
- `sendInput(sessionId, input)` je na voljo samo za podedovani adapter v živo; izvorni ACP zavrne neobdelane vnose, da zaščiti svoj tok JSON-RPC.
- `killAll()` zaključi vsako sejo, ki jo upravlja ta primerek.

## Meje preverjanja

Deterministične testne priprave pokrivajo izvorno začetno usklajevanje,
besedilni izhod, zavrnjena dovoljenja, preklic, sočasne pozive, neuspešno
inicializacijo, končanje procesa, omejitve izhoda in izolacijo skrivnosti.
Obstoječe regresije starejših medpomnilnikov in poslušalcev ostajajo pokrite.
Ti preskusi ne dokazujejo delujoče prijave v Gemini ali uspešnega sklepanja
ponudnika; za to je potreben ločeno avtoriziran osnovni preizkus v ciljnem
okolju.

## Povezana dokumentacija

- [Protokoli agentov](./AGENT_PROTOCOLS_GUIDE.md)
- [Pogodbe za zagon CLI-jev](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Orodja CLI](../reference/CLI-TOOLS.md)
- [Strežnik A2A](./A2A-SERVER.md)
- [Agenti v oblaku](./CLOUD_AGENT.md)
