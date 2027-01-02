# 🗜️ Prompt Compression Guide — OmniRoute (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../compression/COMPRESSION_GUIDE.md) · 🇪🇹 [am](../../../am/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇿 [az](../../../az/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇰 [da](../../../da/docs/compression/COMPRESSION_GUIDE.md) · 🇩🇪 [de](../../../de/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇷 [el](../../../el/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇸 [es](../../../es/docs/compression/COMPRESSION_GUIDE.md) · 🇪🇪 [et](../../../et/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/compression/COMPRESSION_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇱 [he](../../../he/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/compression/COMPRESSION_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/compression/COMPRESSION_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇩 [id](../../../id/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇹 [it](../../../it/docs/compression/COMPRESSION_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/compression/COMPRESSION_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇭 [km](../../../km/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/compression/COMPRESSION_GUIDE.md) · 🇲🇲 [my](../../../my/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [or](../../../or/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/compression/COMPRESSION_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/compression/COMPRESSION_GUIDE.md) · 🇱🇰 [si](../../../si/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/compression/COMPRESSION_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/compression/COMPRESSION_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/compression/COMPRESSION_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/compression/COMPRESSION_GUIDE.md) · 🇮🇳 [te](../../../te/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇭 [th](../../../th/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/compression/COMPRESSION_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/compression/COMPRESSION_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/compression/COMPRESSION_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/compression/COMPRESSION_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/compression/COMPRESSION_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/compression/COMPRESSION_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/compression/COMPRESSION_GUIDE.md)

---

> Besparelser avhenger av motoren og det kvalifiserte innholdet i hver forespørsel. Se [README-komprimeringsoversikten](../../README.md#save-1595-tokens--automatically).

<a id="enable-and-verify-compression"></a>

## Aktiver og bekreft komprimering

1. Åpne** Dashboard → Kontekst → Innstillinger** . Umiddelbar kompresjon og motoren slår av skipet. Slå på hurtigkompresjon, og velg deretter motorene du ønsker. Velg for eksempel** Response Tool Output** for støttede verktøyresultater på Responses API, eller**RTK** for støyende kommandoutgang.
2. Sjekke** Effektiv rørledning** for hva en vanlig forespørsel vil bruke. Som standard bruker vanlige forespørsler den sikre planen til operatøren melder seg på. Slå på** Tillat tapskomprimering uten klientoverskrift** når du vil at konfigurerte trinn med tap skal kjøres uten å endre hver klient. Du kan angi denne policyen før du slår på komprimering. Når trinn med tap er tillatt, kan Lite avkorte tidligere verktøyresultater til 2000 tegn som standard. For å deaktivere Lites avkorting, åpne Lite-siden og slå av** Avkorte lange verktøyresultater proaktivt** .
3. Send en forespørsel med passende innhold og sjekk** Dashboard → Analytics →-komprimering** . En kort melding eller et verktøyresultat som motoren beskytter kan ikke spare noe selv når motoren går.** Effektiv rørledning** forteller deg hvilke motorer som er valgt; analytics forteller deg hva de har lagret. For en HTTP forespørsel identifiserer `X-OmniRoute-Compression` responsoverskriften, når den er tilstede, den valgte modusen og kilden.

**Oppgradering fra 3.8.56:** Den utgivelsen krever en [klientoverstyring](#per-request-override) for trinn med tap selv når bryterne er på. I 3.8.57 er opt-in på dashbordet av som standard, så eksisterende installasjoner med komprimerings- og tapsmotorer som allerede er valgt fortsetter å bruke den sikre planen for vanlige forespørsler etter oppgradering til en operatør snur** Tillat tapskomprimering uten klientoverskrift** på. Nettsteder som forlater komprimering er upåvirket.

## Oversikt

OmniRoute bruker den valgte ledetekstkomprimeringsrørledningen** før** sende forespørsler oppstrøms.

```
Client Request
  → Master switch or API key disables compression? → Skip compression
  → Select a plan from request, key, route, profile, or default settings
  → Client opt-in required but missing? → Use the safe plan
  → Selected Compression Mode
    → Off: No compression
    → Lite: Safe whitespace/formatting cleanup (~15%)
    → Standard: Caveman-speak filler removal (~30%)
    → Aggressive: History aging + summarization (~50%)
    → Ultra: Heuristic pruning + code-block thinning (~75%)
    → RTK: Command-aware terminal/tool-output filtering (60-90% upstream range)
    → Stacked: Ordered multi-engine pipeline, usually RTK then Caveman (78-95% eligible range)
  → Compressed Request → Provider
```

---

## Komprimeringsmoduser

### Av

Ingen kompresjon påført. Alle meldinger passerer uendret.

### Lite-modus (~ 15 % besparelse, < 1ms latens)

Lite gjør formateringsopprydding og kan avkorte tidligere verktøyresultater når `compressToolResults` er aktivert. Den sikre planen kjører Lite med `compressToolResults: false` og bevarer unike verktøyutdata ordrett.

| Teknikk                  | Beskrivelse                                                          |
| ------------------------ | -------------------------------------------------------------------- |
| `collapseWhitespace`     | Slå sammen påfølgende tomme linjer og etterfølgende mellomrom        |
| `dedupSystemPrompt`      | Fjern dupliserte systemmeldinger                                     |
| `compressToolResults`    | Kutt tidligere verktøyresultater til Lite-cap når tapstap er tillatt |
| `removeRedundantContent` | Fjern gjentatte instruksjoner                                        |
| `replaceImageUrls`       | Forkort base64 bildedata URIs                                        |

**Best for:** Alltid på bruk, sikkerhetskritiske arbeidsflyter.

### Standard modus (~ 30 % besparelse)

Inspirert av [Caveman](https://github.com/JuliusBrussee/caveman) fjerner — utfyllingsord og detaljerte fraseringer samtidig som betydningen bevares:

- Fjerner utfyllingsord ("vær så snill", "i utgangspunktet", "faktisk")
- Kondenserer verbose fraser ("for å" → "til", "som et resultat av" → "fordi")
- Fjerner høflig innramming ("Jeg lurte på om du kunne...", "Ville det være mulig å...")
- Beholder tvilsord ("sannsynligvis", "jeg tror det"), fordi å kutte dem angir en gjetning som et faktum
- 30 + regex-regler innstilt for kodingsprompter

**Best for:** Daglige arbeidsflyter for koding, kostnadsbevisste team.

### Aggressiv modus (~ 50 % besparelse)

Smart historieadministrasjon for lange økter:

- **Melding aldring** — eldre meldinger blir gradvis komprimert
- **Verktøyresultatkomprimering** — lange verktøyutganger avkuttet eller eliderte (first/last linjer, matchlinjefiltrering, JSON-tastkomprimering)
- **Strukturelle integritetsvakter** — sikrer `tool_use` + `tool_result` parene forblir konsistente
- **Bevissthet om kontekstvindu** — respekterer tokengrensene per modell

**Best for:** Utvidede feilsøkingsøkter, store kodebaser.

### Ultra-modus (~ 75 % besparelse)

Maksimal komprimering for token-kritiske scenarier:

- **Heuristisk beskjæring** — poengsumbasert token beskjæring av prosa
- **Bevaring av struktur** — inngjerdede kodeblokker, innebygd kode, URLs og identifikatorer er gravlagt og syet om ordrett, aldri beskjært
- **Valgfritt SLM-lag** — en liten lokal modell kan avgrense svisken når den er konfigurert
- Uavhengig av aggressiv modus: den kjører ikke meldingsaldring, verktøy-resultatkomprimering eller fallback summarizer (bare en SLM-nivåfeil kan rute en reservepassering gjennom aggressiv)

**Best for:** Når du treffer kontekstgrenser gjentatte ganger.

### RTK modus (60–90 % oppstrøms rekkevidde)

RTK modus er optimalisert for detaljerte verktøyutganger som vises i koding-agent-økter:

- Oppdager command/output klasser som `git status`, `git diff`, `git log`, testløpere, TypeScript/Vite/Webpack builds, ESLint/Biome/Prettier, npm audit/installs, Docker-logger, infra-utgang og generisk skallutgang
- Bruker JSON filterpakker fra `open-sse/services/compression/engines/rtk/filters/`
- Importerer RTK TOML schema v1-filtre fra prosjekt- eller globale `filters.toml` filer, med inline-testvalidering og trust-gating for prosjektfiler
- Sender 56 innebygde filtre med inline verifiseringsprøver
- Fjerner ANSI-kontrollsekvenser, fremdriftsindikatorer, gjentatte linjer og ikke-handlingsbar støy
- Bevarer feil, feil, advarsler, endrede filer, sammendrag og halen av lang utskrift
- Støtter pålitelige prosjektfiltre, globale filtre og valgfri gjenoppretting av redigert råutgang

**Best for:** Agentøkter med transkripsjoner av shell, build, test, git, grep og filutdata.

### Stablet modus (78–95 % kvalifisert område)

Stablet modus kjører flere motorer i rekkefølge. Den innebygde** Standard sparing** profilen begynner med `session-dedup → lite`. Et eksempelstabel for støyende verktøyutgang og detaljert prosa er:

```txt
RTK -> Caveman
```

Den rekkefølgen holder terminal/tool-utdata kompakt først, og bruker deretter Caveman semantisk kondensering på den gjenværende ledeteksten på naturlig språk. Stablede rørledninger kan konfigureres globalt eller gjennom kompresjonskombinasjoner tildelt til rutingkombinasjoner.

**Best for:** Blandet kontekst med store verktøylogger pluss menneskelige instruksjoner eller assistentsammendrag.

---

## Oppstrøms sparematematikk

OmniRoute dokumenterer kompresjonsbesparelser fra to kilder: oppstrøms prosjektreferanser og OmniRoute egen motorsammensetning.

| Kilde    | Oppstrøms README nummer brukes her                                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Hulemann | `~75%` færre output tokens, `65%` benchmark gjennomsnittlig produksjonsbesparelse, `22-87%` range og `~46%` input komprimeringsverktøy |
| RTK      | `60-90%` kommando-utgang sparing; prøveøkt `~118,000 -> ~23,900` tokens, eller `79.7%` lagret (`~80%`)                                 |

For overlappende tool/context nyttelaster, stabler RTK og Caveman-eksemplet motorene:

```txt
RTK -> Caveman
```

De kombinerte besparelsene er multiplikative, ikke additive:

```txt
combined = 1 - (1 - RTK savings) * (1 - Caveman input savings)
average  = 1 - (1 - 0.80) * (1 - 0.46) = 89.2%
range    = 1 - (1 - 0.60..0.90) * (1 - 0.46) = 78.4-94.6%
```

Dette `78-95%` tallet gjelder når både RTK og Caveman kan redusere den samme input/context nyttelasten. Utgangsmodus for Caveman-respons er separat: når den er aktivert, bruk Cavemans egne utgangsbesparelser (`65%` gjennomsnitt, `~75%` headline, `22-87%` range). Totale faktureringsbesparelser avhenger av prompt/output miksen din.

### Hva "kvalifisert" egentlig betyr

Overskriftsområdet på 15-95 % er reelt, men det gjelder kun for** overflødig eller ordrik** innhold — gjentatte feillinjer, en byggelogg som spammer den samme advarselen, en overdimensjonert `grep` /file-read dump. Det gjør det** ikke** betyr at hver forespørsel sparer så mye.

Verifisert empirisk (`tests/unit/compression/stacked-compression-tool-result-savings.test.ts`): en `stacked` (RTK + Caveman) løper mot en `tool_result`-blokk med antropisk form som inneholder 300 identiske feillinjer produsert** 95,93 % symbolbesparelse / 96,26 % tegnbesparelse** — rett i det annonserte området. Men den samme pipeline-kjøringen mot normal, ikke-redundant verktøyutgang (en ren `grep`-matchliste, en kort fil lest, vanlig samtaletekst) produserer riktig** nesten null besparelser** , fordi det ikke er noe repeterende å fjerne og `validateCompression()` (`validation.ts`) nekter å sende en omskriving som ville slippe eller endre kodeblokker, URLs, overskrifter, versjoner eller ALL-CAPS konstantidentifikatorer.

Dette er forventet, sikker oppførsel, ikke en feil: en kodingsøkt som for det meste reads/greps clean-filer vil se beskjedne totale besparelser selv med komprimering fullt aktivert, mens en økt som treffer en sviktende sløyfe eller en chatty linter vil se hele 78-95% rekkevidde på den trafikken. Ikke bruk en enkelt økts lave samlede spareprosent, da beviskomprimering er feilkonfigurert — sjekk om den underliggende verktøyutgangen faktisk var overflødig først.

---

## Visualisering av tokenbesparelser

```
Uten komprimering: 47K tokener sendt til LLM
Med Lite:          40K tokener sendt          (15% spart — trygt, alltid aktivert)
Med Standard:      33K tokener sendt          (30% spart — regler for huleboerspråk)
Med Aggressive:    24K tokener sendt          (50% spart — aldring + oppsummering)
Med Ultra:         12K tokener sendt          (75% spart — heuristisk beskjæring)
Med RTK:           19K-5K tokener sendt       (60-90% spart på kommando-/verktøyutdata)
Med Stacked:       10K-2.5K tokener sendt     (78-95% kvalifisert RTK+Caveman-intervall)
```

---

## Konfigurasjon

### Dashbord

Åpne** Kontekst** i dashbordet:

- **Hulemann** —-modusvalg, språkpakker, forhåndsvisning og globale standardinnstillinger
- **RTK** — kommando-filter forhåndsvisning, RTK sikkerhetsinnstillinger og filterkatalog
- **Komprimeringskombinasjoner** — navngitte motorrørledninger tilordnet til rutekombinasjoner
- **Innstillinger** — hovedbryter, motorvalg, tapskompresjonstilvalg og autoutløserterskel

### Per-kombo overstyring

I** Dashboard → Context → Compression Combos** , tilordne en kompresjonskombinasjon til en rutingkombinasjon:

```txt
Combo: "free-tier-fallback"
  Compression Combo: "coding-agent-stack"
  Pipeline: RTK -> Caveman
  Targets:
    1. if/kimi-k2.7-code
    2. if/qwen3.8-max-preview
```

Dette lar deg bruke stablet komprimering på free/coding leverandører mens du holder lite-modus på betalte abonnementer.

Denne "Per-Combo Override"-tildelingen er en annen kontroll enn** routing-combo komprimeringsmodus** overstyre (Default/Off/Lite/Standard/Aggressive/Ultra/Codex Responses — feltets skjema godtar også `rtk`, `stacked` og `omniglyph`) — den overstyringen velger ikke en navngitt kompresjonskombinasjonsrørledning; den setter bare `compressionMode` feltet konsultert av `resolveCompressionPlan`. Det kan settes enten på kombinasjonskortet (`Dashboard → Combos`) eller, siden #6760, per rutingkombinasjon i "Tilordne til ruting"-listen på `Dashboard → Context & Cache → Compression Combos`, rett ved siden av pipeline-tildelingsboksen som er dokumentert ovenfor. Begge overflatene vedvarer gjennom det samme `PUT /api/combos/{id}` endepunktet.

### Overstyring per forespørsel

Utelat `x-omniroute-compression` for å bruke den konfigurerte planen, med tapsgivende trinn hoppet over med mindre operatøren har meldt seg på. Send overskriften for å overstyre planen for en HTTP forespørsel, eller på Codex Responses WebSocket-håndtrykket for å angi overstyringen for hver sving på den forbindelsen. De globale og per-tast av-bryterne gjelder fortsatt; en header kan ikke slå på komprimering igjen. En nøkkel med en eksplisitt motorliste begrenser motorene forespørselen kan bruke.

| Verdi         | Effekt                                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| `off`         | Ingen komprimering for denne forespørselen.                                                                |
| `default`     | Den panelavledede standardprofilen (ignorerer den aktive profilen). Motorer med tap er utelatt.            |
| `safe`        | Bruk den konfigurerte planen med tapstrinn fjernet.                                                        |
| `allow-lossy` | Behold denne forespørselens operatørplan, inkludert sammendrag, relevansfiltre og stilomskrivinger.        |
| `engine:<id>` | En enkelt motor når den er aktivert, f.eks. `engine:rtk`. Dette er opt-in per forespørsel for den motoren. |
| `<combo>`     | En navngitt kombinasjon, matchet etter navn (uavhengig av store og små bokstaver) først, deretter med id.  |

For eksempel velger `x-omniroute-compression: engine:codex-responses` den aktiverte** Response Tool Output** motor. `x-omniroute-compression: allow-lossy` beholder den konfigurerte planen. Bare modusnavn som `standard` er ikke velgere med mindre en lagret komprimeringsprofil har det navnet. Ukjente verdier ignoreres, så forespørselen følger den konfigurerte policyen.

Når en tapsført standard, auto-trigger eller rutingoverstyring nedgraderes, holder OmniRoute de gjenkjente tapsfrie trinnene fra den konfigurerte stablede rørledningen i orden. Den faller tilbake til `session-dedup → lite` bare når ingen konfigurert tapsfri trinn overlever.

Innstillinger-panelet** Effektiv rørledning** forhåndsvisning viser planen for vanlige forespørsler og, hvis den er konfigurert, en egen plan for forespørsler som oppfyller terskelen for automatisk utløsning.

Den anvendte planen gjentas tilbake i `X-OmniRoute-Compression: <mode>; source=<source>`-responsoverskriften, der `<source>` er en av `request-header`, `api-key`, `routing-override`, `active-profile`, `auto-trigger`, `default` eller `off`.

### API

```bash
# Get compression settings
curl http://localhost:20128/api/settings/compression

# Enable compression and allow Responses Tool Output on ordinary requests
curl -X PUT http://localhost:20128/api/settings/compression \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"allowLossyByDefault":true,"engines":{"codex-responses":{"enabled":true}}}'

# Preview a specific RTK/stacked payload
curl -X POST http://localhost:20128/api/compression/preview \
  -H "Content-Type: application/json" \
  -d '{"mode":"rtk","messages":[{"role":"tool","content":"npm test output here"}]}'

# List RTK filter packs
curl http://localhost:20128/api/context/rtk/filters

# Test RTK directly with optional command metadata
curl -X POST http://localhost:20128/api/context/rtk/test \
  -H "Content-Type: application/json" \
  -d '{"command":"npm test","text":"FAIL tests/example.test.ts\nError: boom"}'
```

---

## Hva som beskyttes

Komprimeringsmotoren **bevarer alltid:**

- ✅ Kodeblokker (inngjerdede og integrerte)
- ✅ URL-er og filbaner
- ✅ JSON-strukturer og strukturerte data
- ✅ Identifikatorer og beskyttede tekniske symboler
- ✅ Matematiske uttrykk
- ✅ Definisjoner av verktøy-/funksjonskall
- ✅ Systeminstruksjoner (i Lite-modus)

Gjenoppretting av RTK-rådata maskerer vanlige API-nøkler, bearer-tokener, Slack-tokener, AWS-tilgangsnøkler,
passord, tokener og hemmeligheter før noe lagres.

---

## Komprimeringsstatistikk

Hver komprimerte forespørsel inkluderer statistikk i serverloggene:

```json
{
  "originalTokens": 47200,
  "compressedTokens": 40120,
  "savingsPercent": 15.0,
  "techniquesUsed": ["collapseWhitespace", "dedupSystemPrompt"],
  "mode": "lite",
  "engine": "caveman",
  "compressionComboId": "coding-agent-stack",
  "durationMs": 0.8,
  "rtkRawOutputPointers": []
}
```

---

## Faseplan

| Fase    | Moduser                                                                                                                                                     | Status     |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Fase 1  | Off, Lite                                                                                                                                                   | ✅ Lansert |
| Fase 2  | Standard, Aggressive, Ultra                                                                                                                                 | ✅ Lansert |
| Fase 3  | RTK, Stacked, Compression Combos                                                                                                                            | ✅ Lansert |
| Fase 4  | Output Styles, SLM-tier Ultra, eval harness                                                                                                                 | ✅ Lansert |
| Fase 4C | Adaptivt kontekstbudsjett ("dial") — beregningsmotor + API (`contextBudget` på `PUT /api/settings/compression`) + modus-/policykontroller i kontrollpanelet | ✅ Lansert |

---

## Anerkjennelser

Komprimeringsreglene for Standard-modus er inspirert av **[Caveman](https://github.com/JuliusBrussee/caveman)** av **[JuliusBrussee](https://github.com/JuliusBrussee)** (⭐ 51K+) — det virale «why use many token when few token do trick»-prosjektet. Caveman rapporterer `~75%` færre utdatatokener, en gjennomsnittlig besparelse på `65%` for referansetestens utdata, et utdataområde på `22-87%` og et verktøy for inndatakomprimering på `~46%`.

RTK-modus er inspirert av **[RTK - Rust Token Killer](https://github.com/rtk-ai/rtk)** av **[RTK AI](https://github.com/rtk-ai)** — prosjektet for høyytelseskomprimering av kommandoutdata for filtrering av terminal-, bygge-, test-, git- og verktøyutdata. RTK rapporterer besparelser på `60-90%`, og eksempeløkten i prosjektets README viser en besparelse på `~80%`.

---

## Avanserte kompresjonssystemer

Utover de 7 modusene beskrevet ovenfor (kilden aksepterer også `codex-responses` og `omniglyph`-moduser, som denne veiledningen ikke dekker), dekker delene nedenfor funksjoner som fungerer inne i eller ved siden av disse modusene: Verktøyresultatkomprimering og progressiv aldring er trinn 1 og 2 i den aggressive motoren (aggressiv modus og et `aggressive` trinn i en stablet rørledning), er Stacked-A-nedkjøringen. `aggressive` og `ultra` til `standard` for caching-leverandører mens komprimering er på, og Caveman Output Mode og Output Styles er opt-in system-prompt-instruksjoner, av som standard, som former modellens utdata i stedet for å komprimere forespørselen.

### Cache-bevisst komprimering

Noen leverandører (som Anthropic med hurtigbufring) støtter** hurtigbufring** , som lar dem bufre deler av forespørselen for å redusere kostnader og ventetid. Når caching er aktivert, kan aggressiv komprimering faktisk** skade** ytelse fordi den endrer de bufrede tokenene, og ugyldiggjør cachen.

`cachingAware.ts` modulen løser dette ved** oppdage hurtigbufferkontekst** og** justere kompresjonsstrategien** deretter.

#### Hvordan det fungerer

1. **Oppdag bufringskontekst** — Skanner forespørselsteksten for `cache_control` markører
2. **Identifiser caching-leverandører** — Sjekker om målleverandøren støtter caching
3. **Juster strategi** — Nedgraderer `aggressive`/`ultra` til `standard` for caching-leverandører
4. **Hopp over systemmeldingen** — Systemmeldinger er vanligvis bufret, så ikke komprimer dem

Strategihjelperen returnerer også et `deterministicOnly` flagg, men planbyggeren bruker bare strategien — ingenting nedstrøms leser flagget i dag.

#### Kode eksempel

```ts
import {
  detectCachingContext,
  getCacheAwareStrategy,
} from "@omniroute/open-sse/services/compression/cachingAware";

const body = {
  model: "anthropic/claude-sonnet-4.5",
  messages: [{ role: "user", content: "Hello" }],
  cache_control: { type: "ephemeral" }, // ← Cache marker
};

const ctx = detectCachingContext(body, { provider: "anthropic" });
// → { hasCacheControl: true, provider: "anthropic", targetFormat: null, isCachingProvider: true }

const strategy = getCacheAwareStrategy("aggressive", ctx);
// → { strategy: "standard", skipSystemPrompt: true, deterministicOnly: true }
```

#### Når du skal bruke

Cache-bevisst komprimering er** alltid på** — ingen konfigurasjon nødvendig. Den starter når komprimering er på og målleverandøren støtter hurtigbufring (Anthropic, OpenAI, etc.); eksplisitte `cache_control` markører er ikke nødvendig — en caching-leverandør alene utløser nedgraderingen, og markører alene gjør det aldri (markørdeteksjon mater cache-telemetri, ikke strategibeslutningen).

OpenRouter teller som en hurtigbufferleverandør bare for `anthropic/*` modeller: forespørsler beholder `cache_control` bruddpunktene klienten sendte (maks. 4) og guarden beskytter prefikset, mens annenhver OpenRouter familie (`openai/`, `google/`, `qwen/`, …) forblir strippet og ubevoktet.

#### Prefiksstabilitet (rullende bruddpunkter)

En leverandør matcher et bufret prefiks etter innhold, ikke etter hvor bruddpunktet sitter —, men bruddpunktet bestemmer hvilket prefiks som er bufret** i det hele tatt** . Når en klient flytter bruddpunktet hver tur (Claude Code markerer den nest siste meldingen), produserer en transformasjon som oppfører seg annerledes på en markert blokk en kropp hvis tidlige meldinger endres etter hvert som markøren beveger seg. Tilbyderen matcher da bare opp til det siste bruddpunktet som fortsatt samsvarer — vanligvis blir systemet bedt om — og fakturerer alt etter det på nytt.

Kompresjonen må derfor forbli en** ren funksjon av innholdet** : `cache_control` er metadata som føres gjennom urørt, aldri en grunn til å hoppe over en blokkering. Den regelen binder motorene per melding; `session-dedup` (innhold som allerede er sendt denne økten), `read-lifecycle` (bare etter at en senere read/write berører samme bane) og progressiv aldring (svingdistanse) er ikke funksjoner for meldingen alene, og det er derfor disse ID-ene er utenfor den deterministiske notathvitelisten (`open-sse/services/compression/resultMemo.ts:59`). `open-sse/services/compression/engines/rtk/index.ts` komprimerer en markert `tool_result` nøyaktig som en umerket av denne grunn (regresjon: `tests/unit/compression/rtk-cache-control-preserve.test.ts`), og live-sonen (`liveZone.ts`) håndhever den samme regelen ett nivå opp ved å gjenbruke et frosset, bytestabilt prefiks og overlegge kun gjeldende forespørsels markører.

### Progressiv aldring

Lange samtaler samler mange meldingsvendinger, men eldre svinger blir mindre relevante. `progressiveAging.ts`-modulen** forringer meldinger etter svingavstand** (avstand målt fra slutten av samtalen). Med de leverte standardinnstillingene (`verbatim: 2, light: 2, moderate: 3`):

- **Siste 2 svinger (avstand ≤ 2)** : Holdes ordrett
- **Avstand 3** : Caveman-komprimering (fjerning av fyllstoff)
- **Avstand 4 +** : Assistentmeldinger oppsummert; brukermeldinger redusert til første linje, begrenset til 120 tegn; andre roller uberørt. Systemmeldinger, meldinger som allerede er eldre og siste brukermelding holdes alltid ordrett uavhengig av avstand. Ingenting blir droppet direkte, og `light` båndet er utilgjengelig med de leverte standardinnstillingene (`light` er lik `verbatim`).

#### Kode eksempel

```ts
import { applyAging } from "@omniroute/open-sse/services/compression/progressiveAging";

const messages = [
  { role: "system", content: "You are a helpful assistant" },
  { role: "user", content: "What is 2+2?" },
  { role: "assistant", content: "4" },
  // ... 50 more turns ...
];

const { messages: aged, saved } = applyAging(messages, {
  verbatim: 3, // last 3 turns: verbatim
  light: 8, // distance <= 8: lite compression
  moderate: 20, // distance <= 20: caveman compression
  fullSummary: 5, // required by the type, not read by the banding code
  // distance > 20: summarized (assistant) / first line kept (user)
});

// saved = number of tokens saved
```

#### Når du skal bruke

Progressiv aldring er** alltid på** for `aggressive` modus — er det trinn 2 av `compressAggressive()`. Ultra-modus kjører den ikke. Det er spesielt effektivt for:

- Langvarige kodeøkter
- Flerdagers samtaler
- Agentarbeidsflyter med mange verktøykall

### Caveman utgangsmodus

Caveman utgangsmodus legger til** instruksjoner for systemet** som ber selve modellen om kortfattet utgang — `lite` nivået ber om kortfattede svar som beholder hele setninger, `full` ber den om å "svare kortfattet som smart hulemann", og `ultra` ber om telegrafisk utdata; instruksjoner bare spør, de kan ikke garantere det. Forespørsler mottar dem gjennom `applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`): `open-sse/handlers/chatCore.ts` løser først valget med back-compat shim (`resolveOutputStyleSelection()` in `open-sse/services/compression/outputStyles/backCompat.ts`), som, mens `outputStyles` er tom, tilordner en aktivert `cavemanOutputMode` til `terse-prose`-utdatastilen ved `cavemanOutputMode.intensity` (se Back-compat nedenfor); et ikke-tomt `outputStyles`-valg brukes som det er, og `cavemanOutputMode.enabled` og `intensity` har da ingen effekt, mens `autoClarity` vekslingen fortsatt gjelder. `outputMode.ts` inneholder instruksjonstekstene (`CAVEMAN_INSTRUCTION_BY_LANGUAGE`), innholdsforløpet og plasseringshjelperen som injeksjonen bruker; sin egen `applyCavemanOutputMode()` injektor har ingen produksjonsanrop.

#### Hvordan det fungerer

Denne modusen komprimerer ikke inngangen. Den legger til en instruksjonsblokk til systemprompten (se Hvordan injeksjon fungerer nedenfor), og enhver inngangskomprimeringsmodus valgt for forespørselen kjører fortsatt etterpå, på kroppen som nå bærer blokken. I forkant av delte grenser-klausulen som hvert nivå slutter med, lyder det engelske `full` nivået:

> "Svar kortfattet som en smart hulemann. Slipp artikler (a/an/the), filler (just/really/basically/actually/simply), hyggelige ting, sikring. Fragmenter OK. Korte synonymer (store ikke omfattende, fiks ikke implementer). Hold all teknisk substans, kode, feil, URLs, identifikatorer nøyaktige."

Dette fungerer spesielt godt for:

- Kodegenerering (terser-utgang = færre tokens)
- Rask spørsmål og svar (ikke behov for detaljerte forklaringer)
- Batchbehandling (maksimer gjennomstrømning)

#### Når du skal bruke

Caveman utgangsmodus er** melde deg på** . Med komprimering på (`enabled: true`, hovedbryteren på siden for komprimeringsinnstillinger), slå den på med `cavemanOutputMode.enabled`; `intensity` velger `lite`, `full` eller `ultra`:

```json
{
  "enabled": true,
  "cavemanOutputMode": {
    "enabled": true,
    "intensity": "full"
  }
}
```

En kompresjonskombinasjon** Utgangsmodus** toggle (`outputMode`, nivå i `outputModeIntensity`) setter den samme bryteren for forespørslene som kombinasjonen gjelder for, og `omniroute_set_compression_engine` MCP verktøyet skriver det gjennom det boolske `outputMode` argumentet. Et ikke-tomt `outputStyles`-valg har forrang over denne bryteren. I dashbordet aktiverer du** Terse prosa** output style injiserer den samme blokken (se Output Styles nedenfor).

### Utdatastiler (katalog)

Caveman utgangsmodus ovenfor er** eldre sti i én stil** . Fase 4 generaliserte det til en katalog med komponerbare utdatastiler: `OUTPUT_STYLE_CATALOG` i `open-sse/services/compression/outputStyles/catalog.ts`. Hver stil er en systeminstruksjon som ber selve modellen om billigere produksjon; stiler kan aktiveres sammen og injiseres i katalogrekkefølge.

| Stil                                | `id`            | Hva den gjør                                                                                                                                                                                                                                    | Instruksjonsspråk                             |
| ----------------------------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Terse prosa                         | `terse-prose`   | Slipp filler/articles/hedging; holde teknisk stoff nøyaktig. Samme tekst som den gamle hulemannens utdatamodus (referert til, ikke skrevet på nytt).                                                                                            | no, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Mindre kode                         | `less-code`     | YAGNI-stige: minste arbeidsforandring, ingen uønskede abstraksjoner.                                                                                                                                                                            | no, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Hestehale (lat seniorutvikler)      | `ponytail`      | "Den beste koden er koden som aldri er skrevet": gjenbruk > omskriving, rotårsak > symptom, korteste arbeidsdiff.                                                                                                                               | no, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Jeg har ADHD (action-first)         | `i-have-adhd`   | Handling først (command/path/snippet før prosa), nummererte avgrensede trinn, ONE konkrete neste trinn, ingen preamble/recap/closers. Tilpasset fra [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT).                          | no, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop UI filter                  | `antislop-ui`   | Hver visuell teknikk må bestå en formålstest (hierarki, identitet, lesbarhet); ingen standard gradients/glass/glow, avkortet palett, ingen maloppsett. Begge antislop-stilene legger til en grense uten-døde-kontroller / ikke-fabrikerte krav. | no, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Antislop kopi og menneskelig filter | `antislop-copy` | Spesifikk kopi (ingen em dash, generisk CTAs, buzzwords, chatbot closers, oppfunnet fakta) pluss folksregler: WCAG AA kontrast, synlig fokus, tastaturrekkevidde, empty/loading/error tilstander, mobil reflow.                                 | no, pt-BR, es, de, fr, it, ru, zh, ja, id, vi |
| Terse CJK (文言)                    | `terse-cjk`     | `full`/`ultra` svar på klassisk kinesisk (文言); `lite` ber bare om korte svar uten funksjonsord, hygge eller pynt.                                                                                                                             | zh (lokale gated, se nedenfor)                |

Hver stil sender tre intensitetsnivåer — `lite`, `full`, `ultra` — og hvert nivå slutter med delte grenser-klausulen (`SHARED_BOUNDARIES` i `outputMode.ts`), som holder kodeblokker, filstier, kommandoer, feil og URLs nøyaktige. `terse-prose` og `terse-cjk` nivåtekstene legger til identifikatorer til den listen.

`terse-cjk` er lokalisert til `zh` på to steder. Komprimeringsinnstillinger-siden viser raden bare når UI språket i dashbordet er kinesisk (`zh-CN` eller `zh-TW`), og `applyOutputStyles()` injiserer det bare når forespørselens løste språk (se Språkvalg nedenfor) er `zh`. Å skjule raden sletter ikke et lagret `terse-cjk` valg: innstillingene API godtar enhver stil-ID, og lagring av andre stiler på siden beholder den. På forespørselstidspunktet er `applyOutputStyles()` språkkontrollen den eneste lokale porten.

#### Hvordan injeksjon fungerer

`applyOutputStyles()` (`open-sse/services/compression/outputStyles/apply.ts`) løser utvalget mot katalogen (ukjente id-er og stiler som ikke samsvarer med lokaliteter blir slettet, aldri en feil; et valg som løser seg til ingen stil forlater kroppen uendret, hoppet over som `no_styles`), setter sammen de valgte instruksjonene i katalogrekkefølge, legger til grensesetningen** en gang** (pluss sikkerhetsklausulen, `SAFETY_BOUNDARIES` eller dens oversettelse, når `less-code` eller `ponytail` er valgt), og starter blokken med en enkelt idempotensmarkør (`[OmniRoute Output Styles]`), så re-søking er en no-op. Når det løste språket (se Språkvalg nedenfor) har en oversettelse, injiseres den lokaliserte instruksjonen i stedet for engelsk.

Idempotenssjekken kjører før innholdsbypasset. Hvis `[OmniRoute Output Styles]` markøren allerede vises i `system`-feltet på øverste nivå, en systemmelding med strenginnhold eller Responses `instructions` feltet for det tilsvarende forespørselsformatet, blir brødteksten uendret som `already_applied`. De** Auto-Clarity Bypass** toggle (`cavemanOutputMode.autoClarity`, på som standard) sjekker menneskelig brukertekst for sikkerhet, irreversibel handling, avklaring eller ordresensitive nøkkelord. Den hopper over assistentsvar, verktøyutdata og utnytter `<system-reminder>` segmenter i brukertekst. Den originale påminnelsesteksten når fortsatt modellen. Som standard bestemmer den siste menneskelige teksten for hver tur. Med `cavemanOutputMode.cacheStableDecision` på (av som standard; angi den gjennom `PUT /api/settings/compression`), lar en forespørsel hvis mål støtter hurtigbufring eller som har en hurtigbuffermarkør den første menneskelige ledeteksten angi valget for samtalen. Senere tekstmeldinger beholder da samme systemprefiks og stilens eksisterende sikkerhetsgrenser. Hvis du slår av Auto-Clarity, hopper du over søkeordkontrollen. Forespørsler som bærer media hopper fortsatt over stilinjeksjon for å bevare multimodal jording.

Når bypass slipper en sving med meldinger gjennom, bruker `placeSystemInstruction()` den første matchende plasseringen:

1. En ledende systemmelding med strenginnhold: blokken legges til etter teksten.
2. `system` feltet på øverste nivå: blokken legges til etter teksten til en streng, eller legges til som en ny tekstblokk i en innholdsblokk-array.
3. Den første senere systemmeldingen med strenginnhold: blokken legges til etter teksten.
4. En bufrbar Claude Messages forespørsel uten en systemmelding, med `cacheStableDecision` aktivert: det nye `system` feltet på toppnivå beholder blokken i prefikset.
5. En forespørsel om chatfullføringer som kan bufres uten en systemmelding, med `cacheStableDecision` aktivert: en ledende systemmelding holder blokken i samme posisjon.
6. Ellers legger du til en etterfølgende systemmelding. Claude translation håndterer det i henhold til rutens system-sving-policy.

For en svartekst sjekker Auto-Clarity `input` strengen eller den menneskelige brukeren sender inn en `input` matrise. Blokken legges til `instructions` strengen, eller blir `instructions` hvis kroppen bærer `input` og ikke har `instructions` streng. En kropp med verken et streng `instructions` felt eller en streng eller matrise `input` blir stående uendret og hoppet over som `no_messages`.

#### Hvordan aktivere

I dashbordet:** Komprimeringskontekst → Komprimeringsinnstillinger** (`/dashboard/context/settings`), Seksjon for utdatastiler: én rad per stil med en on/off-veksler og en nivåvelger. Stiler injiseres mens selve komprimeringen er på (sidens hovedbryter, `enabled`). De** Auto-Clarity Bypass** bryteren er på** Hulemann** side (`/dashboard/context/caveman`), i sin** Utgangsmodus** kort. Programmatisk vedvarer komprimeringskonfigurasjonen valget som:

```json
{
  "outputStyles": [
    { "id": "i-have-adhd", "level": "full" },
    { "id": "less-code", "level": "lite" }
  ]
}
```

Back-compat: mens `outputStyles` er tom, kartlegges den eldre `cavemanOutputMode.enabled`-innstillingen til `terse-prose` ved `cavemanOutputMode.intensity`. Blokken starter så med `[OmniRoute Output Styles]`-markøren, der den eldre `applyCavemanOutputMode()` injektoren skrev `[OmniRoute Caveman Output Mode]`. Under markøren samsvarer teksten med den gamle injeksjonen i en, pt-BR, es, de, fr, it, ru, id og vi; i ja og zh har den ett ekstra mellomrom før grensesetningen. `terse-prose` oversettes til pt-BR, es, de, fr, it, ru, zh, ja, id og vi, så en forespørsel hvis løste språk er `hu` får den engelske teksten der den gamle injektoren brukte sin ungarske.

Valg av utdatastil (`resolveOutputStyleLanguage()` in `outputStyles/apply.ts`): med `languageConfig.enabled` på, prøver `autoDetect` menneskelig brukertekst fra `messages` eller Responses `input` og kjører Caveman-motorens språkdetektor (`detectCompressionLanguage()`). Den leser den siste tekstbærende brukermeldingen, eller den første på en hurtigbufferbar forespørsel når `cavemanOutputMode.cacheStableDecision` er på. Detektoren returnerer `zh` for tekst med Han-tegn og ingen kana; ellers returnerer den den av `it`, `pt-BR`, `es`, `de`, `fr`, `ru`, `ja`, `hu` og `id` som har flest hintmatcher, og `en` når ingen samsvarer med — tekst den ikke kan klassifisere får engelsk, aldri `defaultLanguage`, og `vi` blir aldri oppdaget selv om stilene sendes `vi`. Når forespørselen ikke har noen menneskelig brukertekst, eller med `autoDetect` av, gjelder `defaultLanguage`, deretter engelsk. Med `languageConfig.enabled` av, er språket engelsk — med mindre en kompresjonskombinasjon gjelder for forespørselen (en kombinasjon som er tildelt forespørselens rutingkombinasjon, eller standard kompresjonskombo chatCore faller tilbake til for den innebygde stablede rørledningen): bruk av en kombinasjon slår på `languageConfig.enabled` for den forespørselen og setter combo-verdien til den ene fra den lagres `defaultLanguage` combo's packs, ellers combo's første pakke, som standard er `en`), mens den lagrede `autoDetect` (på som standard) fortsatt gjelder. Caveman-inndatamotoren velger regelpakken forskjellig — per tekstdel og, med auto-detect av, gated på `enabledPacks`.

Stilen × språkmatrisen er festet av `tests/unit/compression/output-styles-i18n-matrix.test.ts`: hver katalogstil trenger en oppføring i testens `BASELINE_LANGUAGES`; en stil som ikke er lokalisert, må sende en pt-BR-oversettelse (den lokaliserte `terse-cjk` er unntatt fra denne regelen) med mindre den er oppført i `KNOWN_ENGLISH_ONLY`, som kan inneholde bare stiler uten oversettelser i det hele tatt — en oppført stil som har noen oversettelse mislykkes i testen; og en stil mislykkes i testen når den mister et språk som dens `BASELINE_LANGUAGES` oppføring viser. For å legge til en stil, se [EXTENDING_COMPRESSION.md](./EXTENDING_COMPRESSION.md#adding-an-output-style).

### Verktøyresultatkomprimering

`compressToolResult()` i `open-sse/services/compression/toolResultCompressor.ts` komprimerer verktøyresultattekst med** 5 strategier** . Den prøver dem i denne rekkefølgen, og den første aktiverte strategien hvis sjekk samsvarer med innholdet avgjør resultatet:

1. **`fileContent`**: content of 3 or more lines in which at least one line, ignoring leading indentation, starts with `import`, `export`, `function`, `class`, `const`, `let`, `var` or `return` (the keyword plus a space), or with `if`, `for` or `while` followed by `(` or a space followed by `(`, keeps its first 20 and last 5 lines, with the elided middle marked.
2. **`grepSearch`** : innhold med minst én linje av formen `<path>:<digits>:`, der teksten før det første kolonet ikke har mellomrom, beholder bare disse linjene, maksimalt 30, etterfulgt av en telling av eventuelle ytterligere treff og listen over samsvarende filer; annenhver linje droppes. En slik linje er nok til å trigge strategien, så en logglinje som starter med et tidsstempel som `12:30:45` teller også.
3. **`shellOutput`** : utdata som inneholder en ANSI CSI sekvens (`ESC[` deretter sifre eller semikolon og deretter en bokstav, som i fargekoder) eller en `$` etterfulgt av mellomrom hvor som helst i teksten mister disse sekvensene (andre escapes, som `ESC[?25l` eller en OSC-vindustittelsekvens, beholdes) og beholder sine siste 50 kollapslinjer gjentatt, med consecutive linjer. Fordi denne sjekken kjører før `json` og `errorMessage`, JSON eller feilutgang som inneholder en slik `$` aldri når dem mens `shellOutput` er på.
4. **`json`** : en JSON nyttelast på over 2000 tegn som starter med `{` eller `[` (etter valgfri mellomrom) og analyser oppsummeres: en matrise med mer enn 7 elementer beholder sine første 5 og siste 2 elementer og det totale antallet, og et objekt beholder sine første 20 nøkler, med hvert nestet objekt eller en matriseverdi erstattet av en `{…N keys}` plassholder og (for en zq-verdiplassholder) `_remaining_<N>_keys` markør som teller nøklene som er falt forbi de første 20. Skalarverdier kopieres hele, så et objekt med 20 nøkler eller færre uten nestede verdier blir bare rykket inn igjen — en minifisert får tegn og forblir uendret.
5. **`errorMessage`** : utdata som inneholder, hvor som helst og uansett store og små bokstaver, `error:`, `error` (ordet etterfulgt av et mellomrom, som i `no error found`), `[error]`, `exception:`, `exception` etterfulgt av et mellomrom, `[exception]` eller `traceback` beholder sin første linje, de neste 10 linjene og de siste 3, med en `… [N frames elided] …` markør i stedet for linjene. Markøren vises bare når mer enn 13 linjer følger den første linjen, så feilutgang på 14 linjer eller færre forkortes ikke (ved 12 eller 13 linjer er de siste 3 repeterende linjene allerede holdt).

Etter at en strategi matcher, selv en som ikke sparer noe, blir ikke de senere strategiene prøvd. Når matchingsstrategien ikke lagrer noen estimerte tokens (lengde ÷ 4, rundet opp) — for eksempel en kodelignende fil på 25 linjer eller færre, eller en JSON array på over 2000 tegn med 7 elementer eller færre — beholder den aggressive motoren det opprinnelige verktøyresultatet: begge oppringere (`compressAggressive()` og `compressAnthropicToolResultBlock()` er stille når `saved` er under `compressToolResult()` ) returnerer den strategiens utgang. Verktøy-resultat-trinnet er ikke det siste ordet: motorens fallback summarizer kan fortsatt forkorte en `tool` eller `function` melding med mer enn 8 192 tegn (`maxTokensPerMessage`, 2 048, ganger 4).

#### Når du skal bruke

Verktøyresultatkomprimering er trinn 1 i den aggressive motoren (`compressAggressive()` i `open-sse/services/compression/aggressive.ts`), så den kjører i aggressiv modus og i et `aggressive` trinn i en stablet rørledning. Den komprimerer `tool` og `function` meldinger i OpenAI-form og teksten i Anthropic `tool_result` blokker. Hver strategi har sin egen bryter under `aggressive.toolStrategies`, alt på som standard. I dashbordet er bryterne på Caveman-siden** Avansert** vis mens komprimering er på og standardmodus er Aggressiv.

### Stablet rørledning

Den stablede modusen kjører** flere motorer i rekkefølge** — vanligvis RTK først (60-90 % besparelse på verktøyutgang), deretter Caveman på den gjenværende teksten (~ 46 % besparelse på input). Sammensatt, det er** 78–95 % kvalifisert rekkevidde** (se Upstream Savings Math ovenfor): `1 - (1 - 0.60..0.90) × (1 - 0.46)` er i gjennomsnitt ≈ 89%.

#### Hvordan det fungerer

```
Input (1000 tokens)
  → RTK (command-aware filter) → 200 tokens
    → Caveman (filler removal) → 108 tokens
  → Output (108 tokens, ~89% savings)
```

#### Når du skal bruke

Bruk stablet modus for:

- Verktøytunge arbeidsflyter (agentisk koding, forskning)
- Kostnadssensitiv batchbehandling
- Når du trenger maksimale symbolbesparelser

Stablede rørledninger konfigureres gjennom den globale `stackedPipeline` komprimeringsinnstillingen, eller gjennom en navngitt kompresjonskombinasjon tilordnet en rutingkombinasjon (se Per-Combo Override ovenfor) — ikke gjennom en auto-combo `modePack` (det feltet vekter kun auto-combo modellvalg på nytt, og `stacked` er ikke et gyldig pakkenavn).

---

## Overstyringer for komprimeringskombinasjoner

Du kan overstyre den globale komprimeringsmodusen **per kombinasjon** for å finjustere virkemåten
for ulike bruksområder:

```json
{
  "id": "coding-combo",
  "strategy": "priority",
  "config": {
    "weights": { "taskFit": 0.5 },
    "modePack": "quality-first"
  },
  "compressionOverride": "aggressive"
}
```

Dette er nyttig for:

- **Kodekombinasjoner**: Bruk `aggressive`-modus for lange økter
- **Kombinasjoner for raske spørsmål og svar**: Bruk `lite`-modus for raske svar
- **Verktøytunge kombinasjoner**: Bruk `stacked`-modus for størst mulig besparelse
- **Produksjonskombinasjoner**: La overstyringen være avslått for leverandører med hurtigbufring — den alltid aktive
  hurtigbufferbevisste justeringen nedgraderer `aggressive`/`ultra` til `standard` automatisk
  (det finnes ingen valgbar `cache-aware`-modus)

---

## Se også

- [Miljøkonfigurasjon](../reference/ENVIRONMENT.md) — Miljøvariabler for komprimering
- [Arkitekturveiledning](../architecture/ARCHITECTURE.md) — Intern virkemåte for komprimeringsforløpet
- [Brukerveiledning](../guides/USER_GUIDE.md) — Kom i gang med komprimering
- [RTK-komprimering](./RTK_COMPRESSION.md) — RTK-filtre, tillitsmodell, verifiseringsport og gjenoppretting av rådata
- [Komprimeringsmotorer](./COMPRESSION_ENGINES.md) — Caveman, RTK, stablet modus, API-er, MCP og kontrollpanel
- [Format for komprimeringsregler](./COMPRESSION_RULES_FORMAT.md) — JSON-format for regelpakker
- [Språkpakker for komprimering](./COMPRESSION_LANGUAGE_PACKS.md) — Språkspesifikke Caveman-regler
