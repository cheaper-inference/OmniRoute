# ACP registry and registered CLI launchers (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute eristab **CLI tuvastamist**, **natiivset Agent Client Protocoli** ja
**pärand-stdio-adaptereid**. Installitud binaarfaili leidmine ei tõenda selle
autentimist, mudeliga ühilduvust ega valmisolekut viipa töötlemiseks.

Töölaud kasutab inventuuri ja kohandatud agentide registreerimise jaoks
`GET /api/acp/agents` ja `POST /api/acp/agents`. Need on ainult kohalikuks
halduseks mõeldud marsruudid, mitte avalik API protsesside käivitamiseks või
viipade saatmiseks. Sisemine `AcpManager` ei muutu automaatselt HTTP-pakkuja
varumehhanismiks.

## Registreeritud lepingud

`config/cli-tools-manifest.json` on sisseehitatud käivitusbinaarfailide, argumentide ja taustarežiimide tõeallikas. Registri määratlused tuletatakse sellest manifestist. Tuvastamist hoitakse vahemällu 60 sekundit.

- `acp`: Gemini leping käivitab `gemini --acp`. Eraldi Antigravity CLI kirje (`agy`) uurib `agy --version` ja käivitab `agy acp`. Mõlemad kasutavad reavahetusega eraldatud ACP JSON-RPC-d ametliku TypeScript SDK kaudu.
- `stdio-adapter`: muud registreeritud lepingud säilitavad pärandreavahetuse sisendi, stdout-väljundi adapteri. Kahesekundiline väljundi jõudeoleku periood lõpetab reageerimise. See adapter teeb seda** mitte** sertifitseerima nende CLIs natiivse ACP toe.

Vaadake [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) ja [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/) ametlikku käivitamisdokumentatsiooni. Klient kasutab [ametlikku ACP SDK](https://github.com/agentclientprotocol/typescript-sdk) initsialiseerimiseks, seansi loomiseks, viipade päringute, teavituste ja tühistamise jaoks.

Kohandatud agendi määratlused jäävad administraatori kontrollitavateks käivituslepinguteks. Kahendkoodi ja argumentide registreerimine, mis töötlevad serverikasutaja kohalikke täitmisõigusi; registreerimine ei ole liivakast. Versiooniproovid aktsepteerivad ainult registreeritud käivitatavat faili ja tunnustatud versiooni lippu.

## Sisemine käivitus API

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

`spawn(agentId, options)` lahendab käivitatava faili ja argumendid registreeritud definitsioonist ning aktsepteerib käivitusvalikutena `cwd` ja `env`. Usaldusväärne rakenduse kood võib edastada eraldi kolmanda argumendi koos `httpMcpServers` ja tööriistavärskenduse tagasihelistamisega algseansi jaoks. Vaikimisi toetus on tühi. Agent peab reklaamima HTTP MCP tuge, enne kui ta saab `session/new` mis tahes serverikirjeldusi. Haldur hõivab toetuse käivitamisel ja kasutab seansi loomisel samu väärtusi. Antigravity käivitamisel kasutatakse sellise toetuse jaoks `--process-per-session`.

Laps pärib sama operatsioonisüsteemi, terminali, lokaadi ja sertifikaatide lubatud loendi nagu CLI käivitusprogrammid. Server/provider saladusi ei kopeerita vanemkeskkonnast. Valitud CLI jaoks vajalikud mandaadid tuleb edastada selgesõnaliselt või edastada selle CLI enda kohaliku autentimise kaudu. Lapsel on endiselt kohaliku kasutaja failisüsteemi õigused ja ta võib lugeda oma konfiguratsiooni.

## Algne elutsükkel ja piirangud

1. Looge registreeritud binaarfail, lähtestage ACP ja looge valitud töökataloogis juurdunud seanss. Initsialiseerimisel on kümne sekundi piirang.
2. Esitage viip ja koguge tekstteatisi ainult selle seansi kohta. `sendPromptResult` tagastab jäädvustatud teksti ja natiivses RPC vastuses teatatud põhjuse. `sendPrompt` tagastab teksti kummagi taustaprogrammi jaoks.
3. Kasutage üht kiiret tähtaega, sealhulgas lõpetamata lähtestamist; vaikimisi on 120 sekundit. Sama protsessi samaaegsed viibad lükatakse tagasi.
4. Natiivse ajalõpu korral proovige `session/cancel` ja lõpetage protsess. Piiratud 100 ms aken laseb teatisel enne lõpetamist loputada.
5. Sulgege transpordi olek ja eemaldage seanss, kui lähtestamine ebaõnnestub, ühendus sulgub, protsess väljub või helistaja selle tapab.

Tööriista lubade taotlused on tagasi lükatud. Failisüsteemi ega terminali kliendi võimalusi ei reklaamita. Need piirangud ei muuda alambinaarfaili liivakasti ega asenda CLI enda autoriseerimisseadeid.

Nii algtekst kui ka pärand stdout/stderr säilitavad maksimaalselt 1 MiB tähemärki, säilitades uusima väljundi koos kärpimisteatisega. Individuaalne natiivne traatkaader on enne SDK sõelumist piiratud 2 MiB baidiga. Puhvrid lähtestatakse iga viipa kohta.

`kill(sessionId)` saadab SIGTERM, seejärel SIGKILL viie sekundi pärast, kui protsess ei ole väljunud. Pärandviiba ajalõpud vabastavad kuulajad ja taimerid, kuid jätavad seansi teise viipa jaoks kättesaadavaks; Pärast lõpetamist vastutavad helistajad `kill()` või `killAll()` eest.

## Üritused ja ülevaatus

Haldur väljastab `stdout`, `stderr` ja `exit`, millest igaühel on `sessionId`. `sessionError` teatab desinfitseeritud transpordiveast. Ühilduvuse `error` sündmus väljastatakse ainult siis, kui sellel on abonent, nii et puuduv kahendfail ei saa põhjustada töötlemata EventEmitter tõrget.

Valikuline tööriistavärskenduse tagasihelistamine jälgib `tool_call` ja `tool_call_update` teatisi algava seansi praeguse käigu kohta. Iga värskendus kannab tööriistakutset ID ja võib sisaldada tulemuse või vea andmeid. Töötaja teeb tööriistakõne ja saab selle tulemuse otse vastu. Käsitlege kõiki vaadeldud kasulikke koormusi ebausaldusväärsete andmetena.

- `getSession(sessionId)` tagastab hallatud seansi või `undefined`.
- `getActiveSessions()` välistab peatatud või peatatud seansid.
- `sendInput(sessionId, input)` on saadaval ainult reaalajas pärandadapteri jaoks; native ACP lükkab toorsisendi tagasi, et kaitsta oma JSON-RPC voogu.
- `killAll()` lõpetab iga selle eksemplari hallatava seansi.

## Valideerimise piirid

Deterministlikud testandmed hõlmavad natiivset kätlust, tekstiväljundit, keelatud
õigusi, tühistamist, samaaegseid viipasid, nurjunud lähtestamist, protsessi
väljumist, väljundipiiranguid ja saladuste isoleerimist. Olemasolevad pärandpuhvri
ja kuularite regressioonid on jätkuvalt kaetud. Need testid ei tõenda toimivat
Gemini sisselogimist ega edukat pakkujapoolset järeldamist; need nõuavad
sihtkeskkonnas eraldi autoriseeritud suitsutesti.

## Seotud dokumentatsioon

- [Agendiprotokollid](./AGENT_PROTOCOLS_GUIDE.md)
- [CLI-käivituslepingud](../guides/CLI-LAUNCH-CONTRACTS.md)
- [CLI-tööriistad](../reference/CLI-TOOLS.md)
- [A2A-server](./A2A-SERVER.md)
- [Pilveagendid](./CLOUD_AGENT.md)
