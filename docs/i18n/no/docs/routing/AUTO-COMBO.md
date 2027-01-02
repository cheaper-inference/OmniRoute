# OmniRoute Auto-Combo Engine (Norsk)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇴 [ro](../../../ro/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **For brukere** : Leter du etter en rask start? Se [Auto-Combo brukerveiledning](../getting-started/AUTO-COMBO-GUIDE.md) for enkle forklaringer og eksempler.

<!-- -->

> Selvadministrerende modellkjeder med adaptiv scoring + zero-config auto-ruting

## Zero-Config Auto-Routing (`auto/` prefiks)

Ingen kombinasjonsoppretting er nødvendig. Bruk `auto` eller en `auto/`-variant direkte i klienten din.

### Raske eksempler

| Modell ID           | Oppførsel                                                                                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Kvalifiserte leverandørmodeller, LKGP-strategi og balanserte vekter                                                                                        |
| `auto/coding`       | Kvalitet først vekter for koding oppgaver                                                                                                                  |
| `auto/fast`         | Foretrekker lavere ventetid og sunne leverandører                                                                                                          |
| `auto/cheap`        | Kostnadsbesparende vekter: scorer modellene til den siste kjente gode leverandøren; pris veier mest, men det er ikke en strengt billigste-første sortering |
| `auto/subscription` | Kun planinkludert kvote, bekreftet live; en tom pool gir HTTP 503, aldri en fakturert reserve                                                              |
| `auto/thrifty`      | abonnement → nøkkelfri → gratis → billig → premium, ett trinn om gangen; kan fakturere                                                                     |
| `auto/offline`      | favoriserer kvotetilgjengelighet og leverandørhelse (`offline-friendly` pack); ikke offline inferens — forespørsler går fortsatt til eksterne leverandører |
| `auto/smart`        | Kvalitet først vekter med 10 % letehastighet                                                                                                               |
| `auto/lkgp`         | Eksplisitt LKGP, med samme vekter som standard `auto`                                                                                                      |
| `auto/chaos`        | Parallelt panel med én modell per leverandør, opptil fem som standard, og returnerer ett svar                                                              |

Vektvariantene beholder LKGP klebrighet, så `fast` og `cheap` uttrykker preferanser i stedet for å garantere lavest ventetid eller pris på hver forespørsel. Innenfor den siste kjente gode tilbyderen er det kun de rutene som veier prisen mest som scorer modellene; de andre bruker den første i bassenget. `auto/chaos` foretar flere oppstrømsanrop. `auto/thrifty` kan bruke betalt kapasitet; retur til plankvoten avhenger av fornyet kvalifisering og tilkoblingsavkjøling, ikke bare tilbakestillingstiden. Se [Abonnement-først-ruting](./SUBSCRIPTION_LADDER.md).

Claude Code har sin egen rekkefølge på vanlig `auto`: Claude Sonnet får opptil to forsøk, den andre på en annen konto hvis det er en, og deretter fortsetter forespørselen i vanlig rekkefølge, og starter med en annen leverandør hvis en passer forespørselen. En Sonnet modell som er for liten for forespørselen, eller som ikke er kjent for å lese bildene, går ikke først. En samtale beholder den samme Sonnet modellen mens den svarer. Å velge en** Standard autovariant** annet enn "Last Known Good Provider" (Settings → Routing) slår dette av, men denne standarden gjelder for vanlig `auto` fra hver klient. Andre klienter og `auto/…` rutene holder orden. Når Vision Bridge flytter en bildeforespørsel til en synsmodell, kommer det fortsatt først.

### Kategori × nivåsammensetning (`auto/<category>:<tier>`)

Suffikser i OpenRouter-stil skilles** hva slags rute** (kategori) fra** hvordan optimalisere den** (tier), slik at du kan komponere dem fritt (#4235 Phase B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Kategorier** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` beholde visjon-kompatible modeller; `reasoning` beholder reasoning/thinking modeller. `coding` og `chat` legger ikke til et kapasitetsfilter. Ikke-chatkategorier velger kvalitet først vekter før noen nivåoverstyring.
- **Nivåer** (velg poengvektene / bassengfilteret): `fast` (fraktfast) · `cheap` (alias `floor`, kostnadsbesparende) · `reliable` (kretsbryterhelse + latency stabilitet) · `free` / `pro` (filtrer bassenget etter modelllag via `classifyTier` — free-tier vs. premium). `subscription` og `thrifty` bruker den tilkoblingsbaserte [abonnementsstigen](./SUBSCRIPTION_LADDER.md).

| Eksempel               | Løser seg til                                                           |
| ---------------------- | ----------------------------------------------------------------------- |
| `auto/coding:fast`     | kvalifisert pool, vekter med lav latens                                 |
| `auto/coding:cheap`    | kvalifisert pool, kostnadsbesparende vekter (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Kun reasoning/thinking modeller, premium tier                           |
| `auto/vision`          | synskompatible modeller med kvalitets-først vekter                      |
| `auto/multimodal:free` | multimodal-kompatible modeller, kun gratis lag                          |

Enhver gyldig `auto/<category>[:<tier>]` løses på forespørsel; et kuratert delsett annonseres i `/v1/models` og dashbordet (`AUTO_SUFFIX_VARIANTS` in `open-sse/services/autoCombo/builtinCatalog.ts`). Category/tier filtrering er** fail-closed som standard** : hvis ingen kvalifiserte modeller matcher, blir ruten [avvist med HTTP 503](#when-an-auto-route-is-refused-http-503). Filteret er `narrowPoolByCategoryTier` i `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` gjenoppretter den gamle category/tier reserven til hele bassenget når filteret ikke samsvarer med noe; dette kan forkaste det forespurte nivået eller kapasitetsbegrensningen. Modellfamiliefiltre bruker aldri den reserverutingen, kun abonnementsruting krever fortsatt bekreftet kapasitet inkludert i abonnementet, og en rute som er stengt av en operatørinnstilling eller av en kontoekskludering av API nøkkelen forblir stengt.

### Modellfamilier og lag

`auto/<family>` beholder bare modellene til én familie, fra en hvilken som helst tilkoblet leverandør. Unntaket er `auto/zai`, som beholder modellene til z.ai-leverandøren. Familiene er `MODEL_FAMILIES` i `open-sse/services/autoCombo/modelFamily.ts`. `/v1/models` og dashbordet viser hver familie som en tilkoblet konto kan betjene.

Noen familier er en linje av en bredere familie:

| Større familie | Holder             | En linje av det                                                  |
| -------------- | ------------------ | ---------------------------------------------------------------- |
| `auto/gpt`     | hver GPT modell    | `auto/gpt-astra`, `auto/gpt-sol`                                 |
| `auto/gemini`  | hver Gemini modell | `auto/gemini-carbon`, `auto/gemini-neon`, `auto/gemini-hydrogen` |

Claude familiene (`auto/claude-opus`, `auto/claude-sonnet`, `auto/claude-haiku` og `auto/claude-fable`) deler ikke modeller.

En familie tar de samme nivåene som en kategori. Ruten beholder deretter modellene som matcher begge deler:

| Eksempel                    | Løser seg til                                          |
| --------------------------- | ------------------------------------------------------ |
| `auto/gpt-sol:subscription` | GPT Sol-modeller, bare på kontoer hvis plan dekker dem |
| `auto/claude-opus:cheap`    | Claude Opus modeller, kostnadsbesparende vekter        |
| `auto/gpt:free`             | GPT modeller, kun gratis lag                           |

Enhver gyldig `auto/<family>:<tier>` løses på forespørsel, men bare de nakne familiene er oppført. Uten et nivå bruker en familie standardvektene. Når ingen tilkoblet modell passer, [nektes ruten med HTTP 503](#when-an-auto-route-is-refused-http-503).

> **Live modellintelligens:** auto-ruting fitness er informert av live** Arena ELO** rangeringer +** models.dev** nivådata når `ARENA_ELO_SYNC_ENABLED` flagget er på (faller tilbake til det statiske treningskartet ellers).

**Slik bruker du:**

```bash
# Any IDE or CLI tool that supports OpenAI format
Base URL: http://localhost:20128/v1
API Key:  <your-endpoint-key>

# In your code/config, set model to:
model: "auto"                 # balanced default
model: "auto/coding"          # favor coding task fit
model: "auto/fast"            # favor lower latency
model: "auto/cheap"           # favor lower catalog cost
```

**Hva skjer:**

1. OmniRoute oppdager `auto/` prefiks i `src/sse/handlers/chat.ts`
2. Spørsmål alle** aktive leverandørforbindelser** fra databasen
3. Bruker filtre for legitimasjon, modellsynlighet og kvalifisering
4. Bygger logiske provider/model kandidater fra tilgjengelige modeller, og holder kvalifiserte kontotillatelseslister for utsendelse
5. Bygger en** virtuell kombo** i minnet (ikke lagret i DB)
6. Ruter som bruker den valgte variantens vektprofil + LKGP-strategi

Kjente verktøyoppringingsmodeller (ScaleDown Toolcall og Toolcall Fast på OpenRouter, ScaleDown Toolcall på Kilo Code) er ekskludert fra automatisk oppdagede kandidater, inkludert katalogreserve: de kan ikke produsere et endelig tekstsvar. Direkte modellforespørsler og eksplisitt konfigurerte kombinasjonsmål forblir tilgjengelige.

**Nøkkelegenskaper:**

- ✅** Alltid på:** Ingen veksling, ingen kombinasjonsoppretting, ingen konfigurasjon nødvendig
- ✅** Dynamisk:** Gjenspeiler gjeldende tilkoblede tilbydere automatisk
- ✅** Økt klissete:** LKGP sikrer at siste vellykkede leverandør blir prioritert
- ✅** Multi-konto klar:** Logiske provider/model kandidater beholder kvalifiserte kontogodkjenningslister
- ✅** Ingen lagret kombinasjon kreves:** Den virtuelle konfigurasjonen forblir i minnet; normale rutingberegninger og kjøretidstilstand kan fortsatt vedvare

### Når en `auto` rute blir avvist (HTTP 503)

Noen `auto`-ruter er** lukket** : når ingen kan betjene dem, svarer OmniRoute HTTP 503 i stedet for å fylle ruten fra resten av den aktive katalogen. Forespørselen når ingen leverandør, og den globale reservemodellen svarer heller ikke for den. En tom rute er stengt når:

- den filtrerer etter modellfamilie (`auto/glm`), etter kapasitet (`auto/vision`) eller etter `free`/`pro`-nivået (`auto/coding:free`), eller den er `auto/subscription`;
- en operatørinnstilling bestemmer hvem som kan betjene: `freeAccessPolicy: "strict"` gjør det alltid, og `hidePaidModels`, en modellsynlighetsliste og `excludeTosAvoid` gjør når de hopper over en modell av en tilkoblet konto, selv en som er satt på pause eller som `auto` utelater;
- API-tasten ekskluderer en konto på den kanalen (se neste avsnitt).

Enhver annen tom rute utvides fortsatt til de aktive forbindelsene.

Når bare en manglende kvoteavlesning etterlater en lukket rute tom, ber forespørselen først om kvoten, og fornyer kontoens utløpte pålogging hvis den må. Den venter i opptil 2,5 sekunder, for så å sjekke ruten på nytt før den avvises.

En rute som kun er stengt av en innstilling eller med nøkkel, uten eget filter, venter også på at en låst modell skal komme tilbake, opptil 90 sekunder som standard, men bare for låsene en [kombinasjon venter på](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Låsen etterlatt av en 429 fra en leverandør uten per-modell-grenser i OmniRoute (OpenAI eller Mistral, for eksempel) er ikke en av dem. For en slik lås, og for en midlertidig stoppet konto, er avslaget øyeblikkelig og medfører tiden som er igjen.

Meldingen gir årsaken uten å navngi kontoer. Årsaken ser bare på kontoene nøkkelen kan bruke:

| Grunn                                                               | Hva hjelper                                                                                                |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Resterende kvote er ikke kjent ennå                                 | Prøv igjen snart; hvis det fortsetter, logg på kontoen igjen                                               |
| De samsvarende kontoene er satt på pause                            | Prøv igjen når pausen er over                                                                              |
| De samsvarende kontoene har ingen kvote igjen                       | Prøv igjen etter tilbakestillingen                                                                         |
| De tilkoblede kontoene tilhører leverandører merket ToS "unngå"     | Slå på «Inkluder leverandører merket ToS: unngå i auto» på kombinasjonssiden, eller be om modellen direkte |
| De gjeldende rutinginnstillingene, eller nøkkelen, etterlater ingen | Endre dem, eller koble til en annen konto                                                                  |
| Ingen tilkoblede leverandør samsvarer                               | Koble til en, eller bruk en annen rute                                                                     |

Når ventetiden er kjent, bærer svaret `Retry-After`. `x-should-retry: false` ber klienten om ikke å gjenta forespørselen, fordi ventetiden er ukjent eller lengre enn 60 sekunder. En strømmeforespørsel som ventet kan allerede ha tilkoblingen åpen: den mottar samme årsak som en feilhendelse, uten disse overskriftene.

Et modellalias for en `auto`-rute får samme avslag, samme ventetid på kvoten og de samme ekskluderte kontoene. Det kan bli avslått med en gang der selve ruten ville vente på en låst modell.

Et trinn i en lagret kombinasjon avvises ikke: når ruten er tom, svarer neste trinn, og hvis ingen trinn kan, kan den globale reservemodellen fortsatt gjøre det. Et vanlig `auto` trinn venter på kvoten først; et `auto/…` trinn gjør det ikke. Kontoene nøkkelen ekskludert fra en rute holder seg utenfor den også som et trinn, og som den globale reservemodellen.

### Per-nøkkel kandidatkontroll (#7819, nivå 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = suffikset etter `auto/`, eller den bokstavelige `auto` for basiskanalen) er en** skrivebeskyttet** endepunkt som viser en `auto/*` kanals nåværende kandidatpool dekorert med direkte tilgjengelighet, gjenbruk av eksisterende motstandsevne (aldri rå breaker `state`):

- leverandør effektbryter — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- tilkoblingsavkjøling — `rateLimitedUntil` / `testStatus` på den løste `provider_connections` raden ( `unavailable` statusen kan vare pausen med omtrent ett minutt, mens ruter allerede bruker kontoen)
- modell lockout — `isModelLocked(provider, connectionId, model)`

Hver kandidat bærer også denne API-nøkkelens `excluded` flagg. Ekskluderinger lagres per API-nøkkel (`auto_candidate_overrides` tabell, migrering `128`) — OmniRoute er enkeltleier uten `users` tabell, så `apiKeyId` er den nærmeste virkelige per-oppringer-identiteten — og håndheves ved kandidat-pool-chokepunktet i `open-sse/services/autoCombo/virtualFactory.ts` via den rene, enhetstestede `filterExcludedCandidates()` (`open-sse/services/autoCombo/candidateOverrides.ts`). Filteret er** fail-open** : en unset apiKeyId/channel eller en DB-oppslagsfeil forlater begge bassenget ufiltrert, så en operatør uten konfigurert overstyring ser rutingbyte identisk med før denne funksjonen. Når en nøkkel utelukker en konto på en kanal, forblir en tom pool tom der: forespørselen [avvises](#when-an-auto-route-is-refused-http-503) i stedet for å nå den ekskluderte kontoen.

**Utsatt til et oppfølgingsproblem:** per-kandidat vekter + eksplisitt rekkefølge (nivå 3 — mates inn i eksisterende weighted/priority-strategistier) og fester en spesifikk `combo.ts` strategi per `auto/*` kanal (nivå 4). Se #7819 planen for det åpne spørsmålet om hvorvidt overstyringer skal forbli per API-nøkkel eller bli globale gitt single-tenant-modellen.

**Bak kulissene:**

```txt
Request: { model: "auto/coding" }
   ↓
src/sse/handlers/chat.ts detects prefix
   ↓
createVirtualAutoCombo('coding') → candidatePool from active connections
   ↓
handleComboChat (same engine as persisted combos)
   ↓
Auto-scoring selects best provider/model per request
```

**Implementeringsfiler:**

| Fil                                                       | Hensikt                                        |
| --------------------------------------------------------- | ---------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Prefiks-parser (`parseAutoPrefix`)             |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Oppretter virtuelle `AutoComboConfig` objekter |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testkrok for hånlig leverandørregister         |
| `src/sse/handlers/chat.ts`                                | Integrasjon: automatisk prefiks kortslutning   |
| `src/shared/constants/providers.ts`                       | `SYSTEM_PROVIDERS.auto` systemoppføring        |

## Kontopreferanser for lagrede automatiske kombinasjoner

Intelligent Auto-editoren tilbyr en valgfri** Kontopreferanser** del. Hver tilkobling kan være Foretrukket, Normal (standard), Reserver eller Ekskludert. Flere tilkoblinger kan dele et nivå. Auto velger innenfor det første kvalifiserte nivået, og beholder sin scoring/router oppførsel der; mislykkede forsøk faller gjennom til de resterende konkrete kontoene, foretrukket før normal før reserve. Ekskluderte tilkoblinger brukes aldri av denne kombinasjonen.

Innstillingen er lagret som `config.accountPreferences`, tastet inn av tilkoblingen ID:

```json
{
  "accountPreferences": {
    "connection-a": "preferred",
    "connection-b": "preferred",
    "connection-c": "reserve",
    "connection-d": "excluded"
  }
}
```

Et utelatt eller tomt kart beholder eksisterende ruting. Innstillinger aktiverer ikke deaktiverte tilkoblinger, gir ikke API-nøkkeltilgang, gjenoppretter kvoteblokkerte kandidater eller omgår budsjettsjekker. Hvert forsøk er begrenset til dens konkrete tilkobling, så kontoreservering kan ikke hoppe nivåer bak kombinasjonsruteren. Eksisterende økttilknytning kan beholde en kvalifisert konto; ekskludering av kontoen som er bundet til en naturlig sving, stopper den svingen i stedet for å skifte konto i det stille.

Konfigurerte preferanser bruker den kontobevisste automatiske banen: ubundet kontekstbuffer, smartpipeline, kaos og skyggesnarveier sendes ikke. Spekulativ sikring er deaktivert for disse forespørslene, så reservekontoer kan ikke konkurrere med foretrukne. Andre kombinasjonsstrategier tolker ikke denne innstillingen. Hvis du endrer en kombinasjon fra Auto, beholdes de lagrede innstillingene for en senere bytte tilbake.

## Kombinasjonsnavn som samsvarer med en ekte modell-ID

En kombinasjon hvis `name` er identisk med en bare modell-ID (f.eks. en kombinasjon kalt `gpt-5.5`) er en** tilsiktet, støttet mønster** , ikke en feil: det er mekanismen for fallback per modell-id-leverandør dokumentert i [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Fordi kombinasjonsoppløsning kontrolleres før bare-modell-id-oppløsning (`getComboForModel()` in `src/sse/services/model.ts`), blir en forespørsel om bare-id `gpt-5.5` rutet gjennom kombinasjonens mål (f.eks. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) i stedet for rett til en enkelt leverandør — dette gjenbruker combo-before-rewrite-precedensen bygget for [#3227/#3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) og z regrq og `tests/unit/responses-combo-resolution-3227.test.ts` / `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Opprette eller gi nytt navn til en kombinasjon til et navn som skygger for en ekte modell-ID** aldri avvist** — å gjøre det ville bryte denne dokumenterte arbeidsflyten. I stedet (#8530), knytter `POST /api/combos` og `PUT /api/combos/[id]` et ikke-blokkerende `warning` felt til svaret når det (nye) navnet kolliderer med en ekte modell-ID:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

Ved oppstart logger `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) også en én-linjes `[STARTUP]` -advarsel som teller opp hver eksisterende kombinasjon som skygger for en modell-ID, slik at operatører som treffer denne ved et uhell (i stedet for med vilje, per #6940) har et signal. Deteksjonshjelperen bor i `src/lib/combos/modelNameCollision.ts`.

## Ringe en tilpasset kombinasjon fra en klient

Vedvarende kombinasjoner (Settings → Combos) brukes bare når klienten sender kombinasjonens** eksakt navn** i `model` feltet — er det ingen uklar eller delvis matching av kombinasjonsnavnet, og ingen `auto/` prefiks involvert. Oppløsningsrekkefølge (`getComboForModel()` i `src/sse/services/model.ts`):

1. eksakt kombinasjonsnavn samsvar (`model: "my-combo"`),
2. `combo/<name>` prefiks (`model: "combo/my-combo"`),
3. modell → combo glob mappings (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

To vanlige fallgruver:

- **`auto` bruker ikke kombinasjonene dine.** `auto`/`auto/*` bygger sin egen nullkonfig-kandidatpool og konsulterer bare vedvarende kombinasjoner hvis en kombinasjon bokstavelig talt heter `auto` (anbefales ikke). For å rute gjennom en kombinasjon, send dets eksakte navn — ikke `auto`.
- **`openrouter/auto` er et ekte betalt OpenRouter-produkt** ("Auto Best Available"), ikke et OmniRoute alias. Det er den enkelt statiske modelloppføringen til OpenRouter registeret (`open-sse/config/providers/registry/openrouter/index.ts`) og faktureres separat. Bruk Innstillinger → Ruting → Skjul betalte modeller for å ekskludere den fra `auto`-puljer.

Se [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) og [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) for den originale forvirringen dette dokumenterer.

### Bekreftet overbelastning fallback for prioriterte chat-kombinasjoner

Sett `config.fallbackOnlyOnConfirmedOverload` til `true` på en prioritert kombinasjon med nøyaktig to eksplisitte `kind: "model"` trinn. Innstillingen er av som standard og endrer ingenting på andre kombinasjoner. Det gjelder når du ringer den chat-kombinasjonen på toppnivå direkte, ikke for utvidede nestede kombinasjonsreferanser, andre endepunktsruter eller globale kombinasjonsstandarder.

Det andre trinnet er kun kvalifisert etter en strukturert `provider_overloaded` avvisning fra OpenAI-kompatibel JSON eller en SSE feil før utdata. HTTP-status alene, manglende legitimasjon, policy- og budsjettfeil og feil etter innhold, resonnement eller et verktøykall kvalifiserer ikke. En kort avgrenset sonde behandler ukjente formater som ikke kvalifiserte. Denne kombinasjonen har ingen global reserve eller spekulativ utsendelse. Begge benene kjører fortsatt normal autorisasjon, tilkoblingsvalg og forespørselspolicysjekker, så en ratebegrenset konto overføres til neste konto av samme modell. En bekreftet overbelastning avslutter etappen med en gang, uten å prøve de andre kontoene. Den andre modellen får de originale meldingene, uten en universell overleveringsnotat eller sammendrag.

### Velg en kombinasjon fra ledeteksten

Med `PROMPT_TAG_ROUTING_ENABLED` på (den er av som standard), gir en `[tag]` i starten av en brukermelding navn på kombinasjonen som svarer. Klienten beholder én modell valgt, og personen bytter kombinasjoner mens han skriver:

```json
{
  "model": "coding-fast",
  "messages": [{ "role": "user", "content": "[audit-pro] review the patch" }]
}
```

Denne forespørselen går til `audit-pro` kombinasjonen, og leverandøren mottar `review the patch`.

- Taggen er kombinasjonsnavnet, med eller uten `combo/`. Store og små bokstaver teller bare når to kombinasjoner har samme navn ellers.
- Den nyeste koden holder til en annen skrives. Klienten må sende hele samtalen, slik agentklienter gjør.
- En kode som ikke gir navn til en kombinasjon er ren tekst: `[see the docs]` blir værende i ledeteksten. Det samme gjør navnet på en inaktiv kombinasjon, på en kombinasjon uten chat-modeller, eller på en som API-tasten kanskje ikke bruker.
- Forespørselen må be om en kombinasjon eller en `auto` rute. En konkret modell vinner alltid, også når en modell → combo mapping sender den til en combo.
- En pinned API nøkkel, `X-Route-Model`, en pre-request-hook, oppgave- eller nettsøk-ruting og en resonneringsregel beholder valget.
- En melding som bare er en kode velger fortsatt kombinasjonen, men beholder teksten, fordi noen leverandører nekter en tom melding.

Alle som kan skrive ledeteksten kan velge hvilken som helst kombinasjon API-tasten kan bruke. Begrens kombinasjonene av nøkkelen når andre skriver ledetekstene.

<a id="how-it-works-persisted-auto-combos"></a>

## Slik fungerer det (vedvarende autokombinasjoner)

Auto-Combo Engine scorer dynamisk provider/model kandidater ved hjelp av** 16 deklarerte faktorer** (definert i `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Standardvektene summerer til `1.0`; egendefinerte vekter renormaliseres av `normalizeScoringWeights()`. Tre faktorer har null vekt som standard: `cacheAffinity`, `resetWindowAffinity` og `reliability`. Moduspakker gir `reliability` en vekt på `0.03`, eller `0.04` i `reliability-first`; `quality` bærer `0.03` som standard og i `quality-first`, og `0.02` i de andre pakkene. `cacheAffinity` porter også prompt-cache-deduplisering utenfor den vektede poengsummen.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Kilde: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenerer via `npm run docs:render-diagrams`). Filnavnet er historisk; Kilden og det gjengitte diagrammet viser alle de 16 faktorene som er deklarert i `DEFAULT_WEIGHTS`.

| Faktor                | Standard vekt | Beskrivelse                                                                                                                                                                                               |
| :-------------------- | :------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `quota`               | 0.1429        | Gjenværende kvote / takstgrense takhøyde [0..1]                                                                                                                                                           |
| `health`              | 0.1605        | Helsepoeng fra strømbryter (CLOSED= 1.0, HALF_OPEN= 0.5, OPEN= 0.0)                                                                                                                                       |
| `costInv`             | 0.1429        | Omvendt** blandet** kostnad (60 % input + 40 % output token-pris, normalisert) — billigere = høyere poengsum                                                                                              |
| `latencyInv`          | 0.1143        | Invers p95-latens normalisert for å samle — raskere = høyere poengsum                                                                                                                                     |
| `taskFit`             | 0.0762        | Trening av oppgavetypen (koding, gjennomgang, planlegging, analyse, feilsøking, dokumenter)                                                                                                               |
| `stability`           | 0.0476        | Variansbasert stabilitet fra ventetid standardavvik — en kandidat hvis responstid svinger skårer lavere                                                                                                   |
| `tierPriority`        | 0.0476        | Kontonivåprioritet — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                 |
| `tierAffinity`        | 0.0476        | Tilhørighet mellom kandidatens nivå og det manifest-anbefalte nivået                                                                                                                                      |
| `specificityMatch`    | 0.0476        | Samsvar mellom forespørselsspesifisitet (manifest hint) og modellnivå                                                                                                                                     |
| `contextAffinity`     | 0.0476        | Affinitet mellom forespørselens kontekstvindubehov og modellens kontekstvindu                                                                                                                             |
| `sessionAvailability` | 0.0476        | OAuth økttilgjengelighet for kandidattilkoblingen for denne økten (`getOAuthSessionAvailability()`; ikke-OAuth-tilkoblinger score 1,0)                                                                    |
| `connectionDensity`   | 0.0476        | Fordeler belastningen på tilkoblinger til samme leverandør (anti-konsentrasjon)                                                                                                                           |
| `cacheAffinity`       | 0.00          | Rendezvous-hash-tilknytning til tilkoblingen som sannsynligvis allerede har denne forespørselens prompt-cache-prefiks (`open-sse/services/combo/promptCacheAffinity.ts`); deaktivert som standard (#8008) |
| `resetWindowAffinity` | 0.00          | Bias mot tilkoblinger hvis vindu for tilbakestilling av kvote er gunstig (deaktivert som standard)                                                                                                        |
| `quality`             | 0.03          | Tilbakemeldingsdrevet utgangskvalitetssignal fra kvalitetssporingen for rutinghendelse; kandidater uten observasjoner får nøytral 0,5                                                                     |
| `reliability`         | 0.00          | Observert suksessandel, `1 - failureRate`, fra 24 timers brukshistorikk bak en etasje med ti prøver (ellers sanntidsmålinger); kandidater uten observasjoner leses som 1.0. Deaktivert som standard       |

`quality` -sporingen i minnet (`open-sse/services/routing/quality.ts`) er tom etter en kald omstart, så hver kandidat scorer en nøytral `0.5` til de første observasjonene lander.

> **Uleselig kvote (#15347).** Når en leverandør har en kvotehenter, men den returnerer ikke noe lesbart (mislykket henting, manglende legitimasjon, bruk av bare meldinger eller et misformet øyeblikksbilde uten parsebar `windows` og ingen finitt `percentUsed`, inkludert `percentUsed: null`), skårer kandidaten `0` på `quota` aksen og dens samme sluttpoengsum multipliseres med `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` (0,5- `autoStrategy.ts`, soft). som tilkoblingsstatusstraff. En mislykket bruksavlesning er bevis på telemetrien, ikke leverandøren, så den rangerer strengt under enhver reell avlesning, inkludert en bekreftet 100 %-used, men blir aldri hardt blokkert eller kastet ut. En leverandør uten tak rapporterer `unlimited: true` og scorer som full kvote; en leverandør uten registrert kvotehenter har ingen telemetrikilde i det hele tatt og beholder standarden `100`.

**Sum:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` som deklarert i `DEFAULT_WEIGHTS`; brukerkonfigurerte vekter renormaliseres til en fordeling av `normalizeScoringWeights()` før scoring.

## Moduspakker

6 forhåndsdefinerte vektprofiler i `open-sse/services/autoCombo/modePacks.ts`. Hver pakke erstatter standardvektene direkte for å vri valget mot ett mål. Hver pakke summerer allerede til `1.0` (`0.9999` som skrevet ut med fire desimaler), så `normalizeScoringWeights()` har ingenting meningsfullt å korrigere når en pakke er aktiv — verdiene nedenfor er, til avrunding, de som scorer.

| Faktor                | sendes raskt | kostnadsbesparende | kvalitet først | offline-vennlig | pålitelighet først | kaos-modus |
| :-------------------- | :----------- | :----------------- | :------------- | :-------------- | :----------------- | :--------- |
| `quota`               | 0.1133       | 0.1133             | 0.0752         | **0.3324**      | 0.1133             | 0.0376     |
| `health`              | 0.2667       | 0.1810             | 0.1714         | 0.2667          | **0.3524**         | **0.4000** |
| `costInv`             | 0.0276       | **0.3324**         | 0.0276         | 0.0752          | 0.0181             | 0.0140     |
| `latencyInv`          | **0.3048**   | 0.0476             | 0.0476         | 0.0476          | 0.0476             | 0.0186     |
| `taskFit`             | 0.0952       | 0.0952             | **0.3524**     | 0.0000          | 0.0952             | 0.1905     |
| `stability`           | 0.0000       | 0.0476             | 0.1429         | 0.0952          | 0.1905             | 0.1714     |
| `tierPriority`        | 0.0376       | 0.0376             | 0.0276         | 0.0376          | 0.0276             | 0.0040     |
| `tierAffinity`        | 0.0000       | 0.0000             | 0.0000         | 0.0000          | 0.0000             | 0.0000     |
| `specificityMatch`    | 0.0000       | 0.0000             | 0.0000         | 0.0000          | 0.0000             | 0.0000     |
| `contextAffinity`     | 0.0095       | 0.0000             | 0.0000         | 0.0000          | 0.0000             | 0.0186     |
| `sessionAvailability` | 0.0476       | 0.0476             | 0.0476         | 0.0476          | 0.0476             | 0.0476     |
| `resetWindowAffinity` | 0.0000       | 0.0000             | 0.0000         | 0.0000          | 0.0000             | 0.0000     |
| `connectionDensity`   | 0.0476       | 0.0476             | 0.0476         | 0.0476          | 0.0476             | 0.0476     |
| `quality`             | 0.02         | 0.02               | **0.03**       | 0.02            | 0.02               | 0.02       |
| `reliability`         | 0.03         | 0.03               | 0.03           | 0.03            | **0.04**           | 0.03       |

Merknader:

- **Pakker har `quality` og `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) og erstatte vektkartet engros (`weights = pack`, ikke en sammenslåing). `DEFAULT_WEIGHTS` bærer `quality 0.03 / reliability 0`; å velge `balanced`/`default` beholder disse standardinnstillingene, valg av en pakke bruker pakkens verdier ovenfor. På et kaldt basseng (ingen observasjoner ennå, så `quality 0.5` og `reliability 1`) legger disse to faktorene til `+0.04` under en generisk pakke (`0.03 + 0.01`), `+0.045` under `quality-first` og `+0.05` under `reliability-first`.
- `tierAffinity`, `specificityMatch` og `resetWindowAffinity` er eksplisitt `0` i hver pakke.
- Hver pakkes vekt på et øyeblikk:
  - **sendes raskt** → latencyInv 0,3048 + helse 0,2667 (lav latens, sunne forbindelser)
  - **kostnadsbesparende** → costInv 0,3324 (billigste tokens gevinst)
  - **kvalitet først** → taskFit 0,3524 + stabilitet 0,1429 + kvalitet 0,03, den høyeste av noen pakke (beste modell for oppgaven, konsekvent)
  - **offline-vennlig** → kvote 0,3324 + helse 0,2667 (maks takhøyde uavhengig av speed/cost)
  - **pålitelighet først** → helse 0,3524 + stabilitet 0,1905 + pålitelighet 0,04, den høyeste av noen pakke (få overraskelser)
  - **kaos-modus** → health 0.4000 + taskFit 0.1905 (vektpakken `auto/chaos` tilordner panelmedlemmene sine; den parallelle viften leser ikke disse vektene, og dette er ikke en feilinjeksjonsprofil, se [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Kontroller per forespørsel (overskrifter) — #6023 / #6024 / #6025 / #3470

En `auto` kombo kan styres** per forespørsel** via tre overskrifter, uten å mutere kombinasjonens lagrede konfig. Disse gjelder kun for `auto` strategien og kun for forespørselen som bærer dem; kombinasjonens lagrede `modePack`/`budgetCap`/`budgetFallback` brukes når overskriften er fraværende.

| Overskrift                    | Godtar                                                                                                                                                                                               | Effekt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| :---------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `X-OmniRoute-Mode`            | et forhåndsinnstilt alias (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) eller et råpakkenavn (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Overstyrer poengvektene for denne forespørselen. `balanced`/`default` tvinger standardvektene (ingen pakke). Ukjente verdier ignoreres (konfigurasjon bevart).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `X-OmniRoute-Budget`          | et positivt tall (maks USD per forespørsel)                                                                                                                                                          | Hardt kostnadstak: kandidater hvis estimerte kostnad overstiger den, filtreres før seleksjon. Hva skjer når** hver eneste** kandidaten overskrider det kontrolleres av `X-OmniRoute-Budget-Fallback` nedenfor.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (standard, aliaser: `cheapest-viable`, `soft`) eller `strict` (aliaser: `block`, `hard`)                                                                                                  | `cheapest`: faller tilbake til den globalt billigste kandidaten selv om den fortsatt overskrider grensen (legacy atferd). `strict`: nekter å velge — forespørselen mislykkes raskt med `HTTP 402` i stedet for stille overforbruk. Ukjente verdier ignoreres.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `X-OmniRoute-Effort`          | `auto` (andre verdier reservert)                                                                                                                                                                     | På OpenAI Chat Completions-mål løser gatewayen `auto` til `low`, `medium` eller `high` fra siste brukermelding, kontekstlengde og verktøyresultater fra før gjeldende sving. Den ignorerer hendelser etter siste brukermelding for å holde innsatsen stabil i en verktøyløkke. Eksplisitte klientkontroller har forrang. Et `reasoning` objekt som bare inneholder en boolsk `exclude` kontrollerer synligheten, så hvert kombinasjonsmål kan fortsatt bruke sin innsats. Gatewayen bevarer `exclude` og legger til `reasoning.effort` på mål som godtar det objektet. Overskriften har ingen effekt på Claude eller Gemini -mål (se `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). For eksempel, med `reasoning: {"exclude": true}`, en `-medium` primær og en `-xhigh` fallback ber begge om skjult resonnement, men bruker forskjellige innsatsnivåer. Å sende `reasoning: {"exclude": true, "effort": "low"}` beholder `low` på begge forsøkene. Synlighetsflagget alene velger aldri en forespørsel til adaptiv innsats. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Oppløsning er en ren funksjon (`open-sse/services/autoCombo/requestControls.ts`); de oppløste verdiene mater motorens eksisterende `config.modePack` / `config.budgetCap` / `config.budgetFallback` -innganger. En kombinasjons lagrede `config.budgetFallback` ("streng" | "billigst") setter den vedvarende policyen; overskriften overstyrer den for en enkelt forespørsel.

For et mykt budsjett brukes det samme settet med kvalifiserte modeller for det første valget og gjenforsøk, uavhengig av ruterstrategi. Hvis minst én modell passer, faller ikke et mislykket forsøk gjennom til modeller hvis estimerte kostnad overstiger taket. Hvis ingen av de første kandidatene passer, forblir bare modellen(e) med lavest estimat i den innledende prøverekkefølgen. En ellers kvalifisert familiegjenoppretting kan fortsatt bruke et søsken som ikke er oppført i kombinasjonen, men bare med et kjent estimat innenfor taket (eller ikke høyere enn det laveste anslaget når den myke reserven gjelder). Med et strengt budsjett må utvinning også ha et kjent estimat innenfor taket.

## Alle rutingstrategier

OmniRoute kombinasjonsmotor støtter** 22 rutingstrategier** (erklært i `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Selve Auto Combo-motoren er utsatt under `auto` strategien; de andre er tilgjengelige for vedvarende kombinasjoner.

| Strategi            | Beskrivelse                                                                                                                                                                                                                                                                                                                                                                                      |
| :------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `priority`          | Førstemålsordnet liste med eksplisitt prioritet                                                                                                                                                                                                                                                                                                                                                  |
| `weighted`          | Proporsjonal tilfeldig trekning per forespørsel etter målvekt; de andre målene blir fallbacks (se nedenfor)                                                                                                                                                                                                                                                                                      |
| `round-robin`       | Bla gjennom målene i rekkefølge, i klebrige partier (3 suksesser per mål som standard; se nedenfor)                                                                                                                                                                                                                                                                                              |
| `context-relay`     | Prioritetsrekkefølge pluss et overleveringssammendrag når samtalen flyttes til en annen konto                                                                                                                                                                                                                                                                                                    |
| `fill-first`        | Fyll hvert måls kvote før du går videre til neste                                                                                                                                                                                                                                                                                                                                                |
| `p2c`               | Prøv to mål og foretrekk den sunnere og raskere                                                                                                                                                                                                                                                                                                                                                  |
| `random`            | Fersk Fisher-Yates shuffle per forespørsel; påfølgende forespørsler kan starte på samme mål                                                                                                                                                                                                                                                                                                      |
| `least-used`        | Velg målet med færrest registrerte forespørsler i denne kombinasjonen (per modell +-konto)                                                                                                                                                                                                                                                                                                       |
| `cost-optimized`    | Prøv den laveste katalogen input-token-prisen først; ukjente priser går sist (ikke den endelige forespørselskostnaden)                                                                                                                                                                                                                                                                           |
| `reset-aware` ⭐    | Poeng gjenværende økt og ukentlig kvote pluss hasteinnstilling; nesten bånd roterer                                                                                                                                                                                                                                                                                                              |
| `reset-window`      | Foretrekk mål hvis kvotevindu tilbakestilles snarest                                                                                                                                                                                                                                                                                                                                             |
| `expiry-first`      | Bruk kontoen hvis kvote ellers ville utløpt ubrukt først — den høyeste gjenværende med nærmeste tilbakestillingsfrist går først                                                                                                                                                                                                                                                                  |
| `headroom`          | Velg målet med mest gjenværende kvotefrihet                                                                                                                                                                                                                                                                                                                                                      |
| `quota-weighted`    | Fordel forespørsler etter kvotetilgjengelighet og belastning under fly; bevare økttilhørighet                                                                                                                                                                                                                                                                                                    |
| `strict-random`     | Blandet kortstokk per kombinasjon: hvert mål brukes én gang før omstokking; den siste av en syklus starter aldri den neste                                                                                                                                                                                                                                                                       |
| `auto`              | Bruk Auto Combo scoring (16-faktor) —** anbefales**                                                                                                                                                                                                                                                                                                                                              |
| `lkgp`              | Last-Known-Good Path (fester til den siste vellykkede leverandøren, og faller deretter tilbake til reglene)                                                                                                                                                                                                                                                                                      |
| `context-optimized` | Prøv det største kjente kontekstvinduet først (løste grenser for modellkapasitet)                                                                                                                                                                                                                                                                                                                |
| `cache-optimized`   | Foretrekk at den kvalifiserte tilkoblingen sannsynligvis vil ha ledetekstprefikset i hurtigbufferen (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                    |
| `fusion` 🧬         | Vift ut til et panel med modeller parallelt, og syntetiser deretter ett svar via en dommer (se nedenfor)                                                                                                                                                                                                                                                                                         |
| `pipeline`          | Kjør mål sekvensielt, og legg hvert trinns utdata inn i neste trinns input; bare det endelige svaret returneres (#6396)                                                                                                                                                                                                                                                                          |
| `jev`               | Brukerrangert preferanseliste; Jev innrømmer hvilke oppføringer som kjører for denne forespørselen. Vinneren først, resten beholder bestillingen din. Betalt: ringes bare når `COMBO_JEV_STRATEGY_ENABLED` er på (standard av); hvert anrop sender et avgrenset utdrag, eller søket eller siden URL, til api.typesafe.ai. Går tilbake til bestillingen din når den ikke er tilgjengelig (#15276) |

⭐ = Ny i v3.8.0 · 🧬 = Ny i v3.8.36

`jev` strategien foretar betalte TypeSafe-anrop kun når `COMBO_JEV_STRATEGY_ENABLED` er aktivert. En lagret TypeSafe nøkkel alene aktiverer den ikke. Med flagget av, holder kombinasjonen operatørens rekkefølge uten å foreta det anropet (`open-sse/services/combo/jevAsk.ts`). Når OmniRoute ikke finner noen brukertekst å sende, beholder kombinasjonen også den rekkefølgen uten å ringe. Den leser bare `messages`, `input` og `prompt`, så dette dekker en omrangering, en innbyggingsforespørsel hvis `input` er en liste, et bilde i en samtale uten tekst og et søk eller en sidehenting i en kombinasjon som valgte `jev` kun for chat.

En kombinasjon kan også velge `jev` for sin `search` eller `web-fetch` rute. Den ruten sender søket eller siden URL til api.typesafe.ai, aldri resultatene eller sideteksten. URL går uten brukerinformasjonen, fragmentet og spørringsparametrene som ikke er på tillatelseslisten i `open-sse/services/combo/jevWebCapabilities.ts`; dens vei sendes som den er. Leverandøren som Jev velger kjører først, og hvert annet mål forblir i bestillingen din som reserve.

### Prioritetsrekkefølge og forespørselskompatibilitet

`priority` starter med rekkefølgen som er lagret i kombinasjonen. Det er grunnlinjen, ikke et løfte om at det første konfigurerte målet vil bli forsøkt for hver forespørsel.

For eksempel kan en kort forespørsel beholde den lagrede rekkefølgen, mens en lang forespørsel kan prøve en lavere rangert modell først. Hvis forespørselen anslås å overskride et måls kjente kontekstgrense og flere kandidater gjenstår, kan kompatibilitetsfilteret fremme mål som ser ut til å passe. Anslaget kan inkludere både input og forespurt utgangsbudsjett. De promoterte målene beholder sin lagrede rekkefølge, og målene med et underdimensjonert eller ukjent kontekstvindu følger dem, også i lagret rekkefølge. Et underdimensjonert eller ukjent kontekstvindu er ikke i seg selv en hard eksklusjon. Ett tilfelle omorganiserer fortsatt tilpasningsmålene: når estimatet er over en manuell kontekstoverstyring, men ikke mer enn fem ganger det, går tilpasningsmålene med en lagret overstyring først, deretter det manuelle overstyringsmålet, deretter tilpasningsmålene hvis grense kun kommer fra katalogen. En lagret overstyring kan komme fra automatisk modelloppdagelse så vel som en operatørredigering.

Kombinasjonsalternativet `demoteZeroOutputHeadroom`, av som standard, lar også den forespurte utgangen endre rekkefølgen. Med den på, når en forespørsel ber om resonnement og et resonnementsmåls kjente utgangstak er lik `max_tokens`, prøves de senere målene med et kjent større tak før det, fordi resonnement kan bruke hele budsjettet før svaret starter. Slå den på i kombinasjonens avanserte innstillinger ("Prøv modeller med mer utgangsrom først") eller sett den i kombinasjonens `config`. Den globale kombinasjonsstandarden og leverandørens overstyringer nekter det.

Alternativet endrer bare rekkefølgen. Den hever aldri klientens `max_tokens`, så i seg selv sender den samme verdi til målet med det større taket (`open-sse/services/reasoningTokenBuffer.ts`). Det større taket brukes i to tilfeller:

- En forespørsel i OpenAI-format går til et mål i Claude-format med et numerisk tenkebudsjett. Oversetteren legger til dette budsjettet til `max_tokens`, opp til målets tak (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` er satt over den forespurte verdien. OmniRoute hever deretter `max_tokens` til den etasjen, opp til målets tak.

Fem ting begrenser endringen:

- Et mål som er satt til å avansere kun ved kvotebruk, beholder sin plass, og ingen senere mål går foran det.
- I en `weighted` kombinasjon beveger et mål hvis trinn har vekt `0` aldri fremover. Det forblir et fallback.
- Et mål med et ukjent kontekstvindu passerer aldri et som er kjent for å passe.
- Ingen mål flytter seg fra en kontekstgruppe til en annen. Når forespørselen er estimert til å overskride et måls kjente kontekstgrense, danner tilpasningsmålene med en lagret kontekstoverstyring en gruppe som ligger foran de kun katalogene, selv uten utmatingsrom igjen. `priority` og `auto` deler gruppene bare når estimatet er over en manuell kontekstoverstyring, men ikke mer enn fem ganger det (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` beholder den lagrede rekkefølgen.

Alternativet har ingen effekt i `round-robin`, `jev`, `fusion` og `pipeline`-kombinasjoner. Den omorganiserer heller ikke oppføringene til en kombinasjon som kjører en nestet kombinasjon med `nestedComboMode: "execute"`; den nestede kombinasjonen følger sin egen innstilling. I strategier som `cost-optimized`, `least-used` og `random` kjører prompt-cache-affinitet senere og kan omorganisere målene igjen. I `context-relay` skjer det bare når klienten sender en `prompt_cache_key`, på toppnivå eller i `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separat, hvis `evalRouting` er aktivert, kan kvalifiserte nylige evalueringsresultater omorganisere mål før kompatibilitetsfilteret kjøres.

Når du undersøker en endring i rekkefølge, sammenligne målforsøkene for den faktiske forespørselen med den lagrede listen. Se etter eval-drevet ruting samt målenes kontekstvinduer og overstyringer. `Trying model N/M`-loggen gir posisjonen i forespørselens forsøksrekkefølge, ikke det konfigurerte sporet. MCP-verktøyet `omniroute_simulate_route` rapporterer et reservetre fra den konfigurerte listen. Den godtar et symbolsk estimat for kostnadsberegning, ikke en forespørselstekst, og kjører ikke live-forespørselskompatibilitetsfilteret. En kort sonde eller simuleringen kan derfor vise en annen rekkefølge enn en lang forespørsel.

### `weighted` semantikk

`weighted` er en** proporsjonal tilfeldig trekning per forespørsel** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), ikke en equalizer:

- Hver forespørsel trekker** en** trinn med sannsynlighet `weight / totalWeight`; de resterende trinnene er sortert etter synkende vekt som reservekjede for den forespørselen.
- Et trinn hvis vekt er `0` (eller mangler) er** aldri tegnet** mens ethvert annet trinn har en vekt > 0 — kan det bare tjene som en reserve etter at det tegnede trinnet mislykkes. Bare når** alle** vektene er 0 blir utvalget ensartet.
- Trinn hvis mål er utilgjengelige — leverandørs strømbryter `OPEN`, tilkoblingsavkjøling, modellsperre — fjernes fra trekningen før det skjer (`open-sse/services/combo/targetResolution.ts`), så et enkelt sunt trinn kan midlertidig vinne hver forespørsel.
- `stickyWeightedLimit` (combo config, standard `1` = off) fester det tegnede trinnet for så mange suksesser på rad før det tegnes på nytt.

For streng rotasjon bruk `round-robin`; like vekter på `weighted` gir statistisk — ikke streng — balanse.

### Agentisk rørledningsmodus

En `pipeline` kombinasjon med minst to modeller kan velge planner/executor-ruting med `config.agenticOrchestration.enabled`. Det første målet eier planlegging og endelige svar; det andre målet sender ut klientinnbygde verktøykall. OmniRoute oppdager verktøyresultatfortsettelser fra forespørselsprotokollen, spør planleggeren om en ny verktøyrunde er nødvendig, og gjør dynamisk enten utføreren eller planleggeren til det klientvendte siste trinnet.

Valgfri `config.agenticOrchestration.contextCompaction` bruker et separat nyttelastbudsjett før hver planlegger- eller utførende sending. Aktiver det eksplisitt:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Dette er serialiserte JSON tegnbudsjetter valgt av operatøren, ikke tokenkontekstvinduer eller garanterte oppstrømsgrenser. Nøyaktig modell IDs overstyrer standarden. Over terskelen fjerner komprimering identiske verktøydefinisjoner, trimmer overdimensjonerte verktøybevis med et sammendrag og fjerner gamle komplette historiegrupper mot målforholdet. Den beholder system/developer-instruksjoner, den siste brukerforespørselen, den siste verktøyrunden inkludert parallell calls/results og Gemini ledende rutinginstruksjon. Instruksjoner og verktøyinnstillinger på toppnivå er bevart. En utelatelsesmarkør registrerer fjernet historikk; dette er deterministisk trimming, ikke en semantisk oppsummering. Hvis den festede konteksten fortsatt overskrider budsjettet, returnerer forespørselen 413 før du kontakter modellen. Med komprimering deaktivert eller under terskelen går forespørselen gjennom uendret.

På fortsettelse av verktøyresultater, stopper OmniRoute også kjøringen når to påfølgende fullførte runder gjentar de samme verktøykallene med uendrede resultater, eller når hvert eksplisitt markert resultat i to påfølgende runder mislyktes. Endrede resultater tillater gjentatte anrop (for eksempel polling). Vakten tilbakestiller på en ny brukerforespørsel, grupperer parallelle samtaler i én runde og støtter Anthropic, Chat-fullføringer, Svar og Gemini historier. Planleggeren får begrunnelsen og eier det endelige svaret selv om den ber om en ny verktøyrunde.

Ytterligere modeller etter det andre målet er bestilte eksekutørsikkerhetskopier. Et mislykket HTTP svar eller transportunntak går videre til neste utfører, med den samme planleggerbeslutningen og de opprinnelige verktøyene, men den eksekutørens egen trinnmelding og løste tilkobling. Det første vellykkede svaret returneres uendret, inkludert SSE-streaming; feil etter en vellykket strømstart kan ikke prøves på nytt her. Hvis alle utførere mislykkes, returneres den siste feilen. Klienten avbryter sendingen.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Eksekutøren kan sende ut flere uavhengige anrop i ett svar. Avhengige samtaler håndteres i senere klientverktøy-resultatvendinger, med planleggeren som gjennomgår hvert resultat. `maxToolRounds` er standard til `8` og aksepterer `1`–`32`; når den er nådd, må planleggeren produsere det beste tilgjengelige endelige svaret. Interne planleggerbeslutninger bufres, mens det valgte klientvendte svaret bevarer den opprinnelige strømmingspreferansen.

### `round-robin` sticky batch og kontoutvidelse

Round-robin er gruppert, ikke én forespørsel per trinn:

- `stickyRoundRobinLimit` (combo config, deretter `comboStickyRoundRobinLimit`, deretter `settings.stickyRoundRobinLimit`, standard** 3** ) holder samme mål for så mange suksesser på rad før den roteres. Sett kombinasjonsoverstyringen til `1` for rotasjon med én forespørsel. Kombinasjonsredigeringsprogrammet viser den effektive verdien og hvilket lag den kom fra.
- `connectionAwareExpansion` (combo config, deretter innstillinger, standard** falsk** ) utvider hvert trinn på leverandørnivå til mål per konto før rotasjon. Gruppe-B-strategier (prioritet, vektet, round-robin, random, p2c, minst brukt, kostnadsoptimalisert, lkgp, fill-first, strict-random, kontekstoptimalisert, cache-optimalisert, kontekst-relé, fusjon, pipeline, jev) beholder en visning på leverandørnivå til dette er på. Kombinasjonseditoren viser arv / på / av; arv bruker den globale standarden (av).
- Prompt-cache-lokalitetsruting (`promptCacheAffinityEnabled`, standard** ekte** ) omorganiserer festede tilkoblinger slik at matchende hurtigbuffernøkler forblir på én konto. Den har forrang over round-robin og vektet rotasjon på tvers av festede trinn per konto. Slå den av under Innstillinger → Combo standarder hvis du trenger streng rotasjon. Det er ingen per-kombinasjonsoverstyring.

For rotasjon av flere kontoer på én modell, foretrekk** ett trinn med dynamisk konto** (tom `connectionId`, hele bassenget) med sticky limit `1`, ikke tre pinnede `connectionId` er. Festede trinn pluss affinitet kollapser på samme konto selv mens RR telleren går videre.

### Begrunnelse for tilbakehold (valg på)

Som standard forplikter en kombinasjon et strømmingsmål i det øyeblikket dens første hendelse bærer resonnement. Et mål som resonnerer en stund og deretter kuttes, har allerede begått strømmen, så kombinasjonen kan ikke feile rent. Holdbacken lukker det gapet for kombinasjoner som ber om det:

- Den trenger funksjonsflagget `COMBO_REASONING_HOLDBACK_ENABLED` (standard** av** ) og `retainReasoningBeforeAnswer: true` i kombinasjonene** egen** konfig. Innstillinger → Combo standarder gir det aldri.
- Omfang: en streaming, enkeltvalgs-chatfullføringsforespørsel med en ren teksthistorikk (ingen verktøy, verktøyresultater eller media), ingen bundet økt eller festet modell, og sekvensiell sending (ingen sikring, ingen beskyttet prioritert mål). Alt annet beholder dagens oppførsel. Den kjører innenfor per-mål-første-utgangsporten, så den trenger også en per-mål-timeout over `0`: med timeout deaktivert blir ikke holdback brukt (resonnementet strømmer som vanlig) og løperen logger en advarsel som navngir målet.
- Mens målet bare sender resonnementer, rollehendelser eller kommentarer, holdes strømmen. Det første svartokenet, verktøykallet, avslaget, sluttårsak eller ukjent ramme forplikter det, og hver holdt byte når klienten én gang, i rekkefølge. På det meste** 64 KiB** holdes, og målets gjenværende førstegangsbudsjett gjelder fortsatt.
- Hvis målet er kuttet, tidsavbrutt eller overstiger grensen mens du resonnerer, flyttes kombinasjonen til neste mål. Det samme skjer når turn stenger på utgangsgrensen (`finish_reason` `length`, eller en rå `max_tokens`) bare etter resonnement: ingenting av det målet når klienten, og når ingen senere mål svarer, returnerer kombinasjonen sin aggregerte `502` feil. Bare et kutt eller tidsavbrudd etterlater et utkast; overløp og utgangsgrensen aldri fremover en. Utkastet videresendes bare til et mål hvis leverandør er oppført i kombinasjonens `reasoningCheckpointProviders`, sitert som upålitelige JSON data i en ledende systemmelding med påloggingsformede strenger som er fjernet. Et mål som ikke er oppført, eller en forespørsel som kan kalle verktøy, får den opprinnelige kroppen. Signert, kryptert eller skjult resonnement er aldri en del av et utkast.
- Utkastet lever i minnet kun for forespørselen. Den blir aldri loggført, og sendingen som videresender den, håndteres som en forespørsel uten logg: ingen anropslogg, pipeline-fangst eller beholdt nyttelast for forespørsel beholder kroppen som bærer den (bruktellere og utfall blir fortsatt registrert).

```json
{
  "name": "careful-reasoner",
  "strategy": "priority",
  "models": [{ "model": "provider-a/reasoner" }, { "model": "provider-b/answerer" }],
  "config": {
    "retainReasoningBeforeAnswer": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

### Gjenoppta en kuttet strøm (valg på)

Holdbacken over håndterer et kutt under resonnement. Et kutt etter at en del av svaret nådde klienten er et annet tilfelle: kombinasjonen kan gjenoppta den ved neste mål.

- Den trenger funksjonsflagget `COMBO_STREAM_CHECKPOINT_ENABLED` (standard** av** ), `resumeStreamFromCheckpoint: true` i kombinasjonen** egen** config og en ikke-tom `reasoningCheckpointProviders`; bare et senere mål for en børsnotert leverandør kan ta over. Den trenger ikke `retainReasoningBeforeAnswer`.
- Omfanget er det samme som tilbakeholdingen (streaming, enkeltvalgs chatfullføringer, ren teksthistorikk, ingen bundet økt eller festet modell, sekvensiell sending).
- Én utskifting per kutt, innrømmet av de vanlige portene, ved bruk av ett spor med `maxGlobalAttempts`. Den må gjengi et eksakt anker fra den leverte teksten; klienten mottar da kun det som følger. Uten et matchende anker, eller ved noen feil, beholder klienten sitt prefiks og får den opprinnelige feilen.

Detaljer, begrensninger og forrang over samme mål fortsettelse: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

```json
{
  "name": "resumable-answer",
  "strategy": "priority",
  "models": [{ "model": "provider-a/answerer" }, { "model": "provider-b/answerer" }],
  "config": {
    "resumeStreamFromCheckpoint": true,
    "reasoningCheckpointProviders": ["provider-b"]
  }
}
```

## Fusjonsstrategi

`fusion` er den eneste strategien som **ikke** velger ett enkelt mål. Den sender forespørselen
til **alle panelmodellene parallelt**, og deretter sammenfatter en konfigurerbar **dommermodell**
ett endelig svar fra alle panelsvarene. Portert fra oppstrømsprosjektet `decolua/9router`
(OpenRouters Fusion-design); implementasjonen finnes i `open-sse/services/fusion.ts`.

Slik fungerer det:

0. **Forbikobling for verktøybruk** — en forespørsel som inneholder en ikke-tom `tools`-matrise der
   `tool_choice` ikke uttrykkelig er satt til `"none"`, hopper over panelet helt: den rutes direkte til
   én enkelt modell (den konfigurerte dommeren eller `panel[0]`), med `tools`/`tool_choice`
   videresendt uendret. Panelmedlemmene har ikke tilgang til verktøy, og dommerens
   sammenfattingsinstruks fraråder generering av verktøykall, slik at agentbaserte klienter og klienter
   som bruker verktøykall, får en reell avgjørelse om verktøykall i stedet for sammenfattet prosa (#6771).
1. **Utsending** (bare forespørsler uten verktøy) — forespørselen sendes til alle panelmodellene
   samtidig, med strømming tvangsdeaktivert og verktøy fjernet (dommeren trenger fullstendig
   prosa for å kunne sammenfatte).
2. **Innsamling med quorumfrist** — så snart `minPanel` svar har ankommet, starter en kort
   fristtidsmåler for etternølerne, og deretter fortsetter fusjonen med det som er samlet inn.
   Dette begrenser hvor mye den tregeste modellen påvirker den totale responstiden, innenfor en absolutt tidsavbruddsgrense.
3. **Dommersammenfatting** — panelsvarene anonymiseres (`Source 1`, `Source 2`, … — slik at
   dommeren vurderer innholdet, ikke modellmerket) og overleveres til dommeren, som analyserer
   konsensus / motsetninger / delvis dekning / unik innsikt / blindsoner, og deretter
   skriver **ett** autoritativt svar. Dommerkallet beholder klientens opprinnelige
   `stream`-flagg og verktøy, slik at strømming og etterfølgende verktøybruk fortsatt fungerer.
4. **Robust degradering** — 0 panelsvar → `503`; nøyaktig 1 gjenværende svar → dette svaret
   returneres direkte (ingenting å sammenfatte); et panel med én modell svarer direkte.

Et panelmedlem kan også være et `combo-ref`-trinn (`{kind: "combo-ref", comboName: "..."}`) som refererer
til en annen kombinasjon — det løses som **én svart boks-panelstemme** (en fullstendig rekursiv videresending til
den refererte kombinasjonen, ikke en utsending til kombinasjonens egne mål), med den samme dybde-/syklusbeskyttelsen
som alle andre strategier som bruker combo-ref, allerede benytter (#6764).

### Konfigurasjon

Konfigureres i kombinasjonens `config`-blob (ingen skjemamigrering — den gjenbruker den eksisterende
`combos`-tabellen):

| Felt                                     | Type     | Standardverdi      | Formål                                                                                          |
| :--------------------------------------- | :------- | :----------------- | :---------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | første panelmodell | Modell som sammenfatter det endelige svaret                                                     |
| `config.fusionTuning.minPanel`           | `number` | `2`                | Antall vellykkede svar som kreves før fristtidsmåleren starter (begrenset til `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`             | Hvor lenge det ventes på etternølere etter at quorum er nådd                                    |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`            | Absolutt grense som hindrer at én fastlåst modell forsinker forespørselen                       |

Standardverdiene finnes i `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Eksempel

```bash
curl -X POST http://localhost:20128/api/combos \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "fusion-panel",
    "strategy": "fusion",
    "targets": [
      { "model": "cc/claude-opus-4-7" },
      { "model": "cx/gpt-5.5" },
      { "model": "glm/glm-5.1" }
    ],
    "config": {
      "judgeModel": "cc/claude-opus-4-7",
      "fusionTuning": { "minPanel": 2, "stragglerGraceMs": 8000, "panelHardTimeoutMs": 90000 }
    }
  }'
```

Kall den deretter som en hvilken som helst kombinasjon: `{"model":"fusion-panel","messages":[...]}`.

## Virtual Auto-Combo Factory

Auto Combo-motoren krever ikke forhåndsdefinerte kombinasjoner. I stedet bygger `open-sse/services/autoCombo/virtualFactory.ts` kandidater på farten:

1. Trekker `getProviderConnections({ isActive: true })` (alle aktiverte tilkoblinger)
2. Filtre til de med gyldig legitimasjon (API nøkkel eller ikke-utløpt OAuth token via `hasUsableOAuthToken()`)
3. Kryssreferanser med `getProviderRegistry()` for modelltilgjengelighet + priser
4. For hver tuppel `(provider, model, connection)` bygger en `VirtualAutoComboCandidate`
5. Velger `connection.defaultModel` (eller registerets første modell) som utsendelsesmål
6. Scorer hver kandidat ved å bruke 16-faktor `scorePool()` og variantens vektpakke
7. Returnerer den resulterende i-minnet `AutoComboConfig` for `handleComboChat()` — aldri vedvarte til DB

Dette betyr** å legge til en ny leverandør med `auto/*` aktivert utvider automatisk kandidatutvalget** — trenger ingen manuell kombinasjonsredigering. Den virtuelle kombinasjonen gjenoppbygges per forespørsel, så nytilføyde eller nylig friske tilkoblinger plukkes opp umiddelbart.

Kandidatbyggeren gjenbruker dekodede synkroniserte og tilpassede katalograder bare når gjeldende SQLite verdi er uendret. Den cacher ikke kandidatpoolen, så katalogredigeringer og fjerninger gjenspeiles i neste bygg.

## Selvhelbreding

- **Midlertidig ekskludering**: Poengsum < 0.2 → ekskludert i 5 min (progressiv tilbakekobling, maks. 30 min)
- **Bevissthet om effektbryter**: OPEN → automatisk ekskludert; HALF_OPEN → testforespørsler
- **Hendelsesmodus**: >50 % OPEN → deaktiver utforsking, maksimer stabiliteten
- **Gjenoppretting etter nedkjøling**: Etter ekskludering er den første forespørselen en «test» med redusert tidsavbrudd

## Bandit Exploration

5 % av forespørslene (konfigurerbare) blir rutet til tilfeldige leverandører for utforskning. Deaktivert i hendelsesmodus.

En samtale som allerede har en brukbar konto deltar ikke i tilfeldige trekninger: verken utforskning eller rotasjon mellom nære poengsum flytter den, fordi et trekk koster oppstrøms hurtigbufferen. Den forblir på modellen den åpnet på selv når en billigere er tilgjengelig: prisfordelen til en annen modell teller ikke med å flytte den, og en høyere pris teller fortsatt mot den modellen. Den endrer modell når en annen kandidats poengsum er minst 0,1 høyere uten den fordelen (for eksempel ble begge målt og den andre er mye raskere), når modellen er over forespørselsbudsjettet, eller når kontoen er satt på pause, utenfor kvoten eller utenfor API-nøkkelens liste. En modell uten målt latens blir skåret med en antatt en; når hver side av den sammenligningen antas, teller den andre modellen ikke som raskere enn den som er i bruk. Nye samtaler deltar fortsatt, og det samme gjør hver forespørsel når `disableSessionStickiness` er på. Dette gjelder for `rules` og `score`-ruterne.

## API

Det er det** ikke noe dedikert `POST /api/combos/auto` endepunkt** — Auto-Combo forbrukes på to måter:

1. **Zero-config (anbefalt):** Send en hvilken som helst forespørsel om fullføring av chat med `model: "auto"` eller `model: "auto/<variant>"`. Den virtuelle fabrikken bygger kombinasjonen per forespørsel — ingen utholdenhet, ingen API-anrop er nødvendig.

2. **Vedvarende kombinasjon med `strategy: "auto"`:** Lag en vanlig kombinasjon via `POST /api/combos` og sett `strategy: "auto"` pluss `config.auto.weights` / `config.auto.candidatePool`. Den samme scoringsmotoren brukes; kombinasjonen er lagret i `combos` og kan gjenbrukes av ID.

For oppdagelse, lister `GET /api/combos/auto` opp hver variant med sin løste kandidatpool pluss `context_length` / `max_output_tokens` — MAX over kandidatpuljens vinduer. Klienter (f.eks. opencode-plugin-modulen) må annonsere disse verdiene i stedet for `0`: en null-kontekst deaktiverer opencodes automatiske komprimering helt, og lar økter vokse til gatewayens historierensing ødelegger konteksten. MAX er trygt å annonsere fordi forhåndsfilteret for automatisk kombinasjonskontekst sender overdimensjonerte forespørsler til kandidater med store vinduer.

```bash
# Zero-config usage (no combo creation)
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto/coding","messages":[{"role":"user","content":"Hello"}]}'

# Persisted auto combo via the regular combos endpoint
curl -X POST http://localhost:20128/api/combos \
  -H "Content-Type: application/json" \
  -d '{"id":"my-auto","name":"Auto Coder","strategy":"auto","config":{"auto":{"candidatePool":["anthropic","google","openai"],"weights":{"quota":0.15,"health":0.3,"costInv":0.05,"latencyInv":0.35,"taskFit":0.1,"stability":0,"tierPriority":0.05}}}}'
```

<a id="auto-router-strategies"></a>

### Strategier for automatisk ruter

Vedvarende `strategy: "auto"` kombinasjoner kan sette `config.routerStrategy` (eller eldre `config.auto.routerStrategy`) til en av:

- `rules` — standard vektet scoring
- `score` — velger den høyeste konfigurerte vektede poengsummen. Nøyaktige bånd bevarer konfigurert kandidatrekkefølge; de eksisterende `explorationRate` prøvene fra den fullstendig rangerte poolen. En samtale som pågår forblir på modellen med mindre en annen scorer minst 0,1 høyere uten å telle en lavere pris.
- `cost` / `eco` — billigste sunne leverandør
- `latency` / `fast` — laveste p95-forsinkelse med pålitelighetsstraff
- `sla-aware` / `sla` — foretrekker kandidater som tilfredsstiller p95-forsinkelse, feilrate og valgfrie kostnader SLOs
- `lkgp` — sist kjente gode leverandør først
- `nadir` — spør [Nadirs](https://getnadir.com) avgjørelse API hvilken modell i bassenget forespørselen trenger; opt-in, fail-open til `rules`
- `decision` — spør en konfigurert bestemmer (TypeSafe System One, din egen beslutning URL, eller en av komboens egne modeller) hvilken modell i bassenget som passer forespørselen; bak standard-off `COMBO_DECISION_ROUTER_ENABLED` flagget, fail-open til `rules`

### Ruterstrategier i detalj

Auto-combo-motoren viser 7 pluggbare**RouterStrategy** implementeringer som du kan bytte via `config.routerStrategy` (eller eldre `config.auto.routerStrategy`). Hver strategi velger én leverandør fra kandidatpoolen, gitt en `RoutingContext` (oppgavetype, tool/vision-hint, token-estimat, valgfri SLA policy, valgfri sist kjente-bra leverandør).

#### 1. `rules` (standard) — 16-faktor vektet scoring

Pakker inn den eksisterende scoringsmotoren. Filtrerer ut `OPEN`-bryterkandidater, og kjører deretter `scorePool()` med gjeldende oppgavetype og `getTaskFitness()`, og velger leverandøren med toppscore.

```ts
class RulesStrategyImpl implements RouterStrategy {
  readonly name = "rules";
  readonly description = "16-factor weighted scoring (see DEFAULT_WEIGHTS)";

  select(pool, context) {
    const eligible = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const ranked = scorePool(
      eligible.length > 0 ? eligible : pool,
      context.taskType,
      undefined,
      getTaskFitness
    );
    return { provider: ranked[0].provider /* ... */ };
  }
}
```

**Når du skal bruke** : Standard. Bruk når du vil ha en balansert avveining på tvers av alle signaler.

**Alias** : `rules` (ingen alias)

---

#### 2. `cost` / `eco` — billigste sunne leverandør

Sorterer kandidatpuljen etter `costPer1MTokens` (stigende) og velger den billigste. Filtrerer ut `OPEN` kandidater først.

```ts
class CostStrategyImpl implements RouterStrategy {
  readonly name = "cost";
  readonly description = "Always selects cheapest available provider";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort((a, b) => a.costPer1MTokens - b.costPer1MTokens);
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Når du skal bruke** : Kostnadssensitive arbeidsbelastninger, batchbehandling eller bakgrunnsjobber.

**Aliaser** : `cost`, `eco`

---

#### 3. `latency` / `fast` — laveste p95-latens med pålitelighetsstraff

Sorterer etter `p95LatencyMs + (errorRate * 1000)`. Feilfrekvensstraffen sikrer at upålitelige leverandører rangeres lavere selv om deres nominelle ventetid er lav.

```ts
class LatencyStrategyImpl implements RouterStrategy {
  readonly name = "latency";
  readonly description = "Prioritizes lowest p95 latency with reliability weighting";

  select(pool, context) {
    const healthy = pool.filter((c) => c.circuitBreakerState !== "OPEN");
    const sorted = [...healthy].sort(
      (a, b) => a.p95LatencyMs + a.errorRate * 1000 - (b.p95LatencyMs + b.errorRate * 1000)
    );
    return { provider: sorted[0].provider /* ... */ };
  }
}
```

**Når du skal bruke** : Latency-sensitive arbeidsbelastninger som sanntidschat, autofullføring eller interaktive kodeassistenter.

**Aliaser** : `latency`, `fast`

---

#### 4. overholdelse av `sla-aware` / `sla` — latency/error/cost SLO

Scorer hver kandidat etter hvor godt den tilfredsstiller den konfigurerte SLO policyen:

| Faktor           | Vekt | Formel                                               |
| ---------------- | ---- | ---------------------------------------------------- |
| Latency score    | 35%  | `threshold / max(value, ε)`                          |
| Feilpoengsum     | 35%  | `threshold / max(value, ε)`                          |
| Helsepoeng       | 15%  | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN)    |
| Kostnadspoeng    | 10%  | `threshold / max(value, ε)` eller invers normalisert |
| Stabilitetsscore | 5%   | invers normalisert latens stddev                     |

Når `hardConstraints: true` sorteres kandidater primært etter** bruddpoeng** (hvor langt de overskrider noen SLO), deretter etter sammensatt poengsum. Ellers er det bare den sammensatte poengsummen.

```ts
class SLAStrategyImpl implements RouterStrategy {
  readonly name = "sla-aware";
  readonly description =
    "Selects the provider most likely to satisfy latency, error-rate, and cost SLOs";

  select(pool, context) {
    // ... scores each candidate against policy: { targetP95Ms, maxErrorRate, maxCostPer1MTokens, hardConstraints }
  }
}
```

**SLA felt** (sett på kombinasjonskonfigurasjonen):

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

**Når du skal bruke** : Produksjonsarbeidsbelastninger med strenge ventetider, feilfrekvens- eller kostnadsbudsjetter.

**Aliaser** : `sla-aware`, `sla`

---

#### 5. `lkgp` — sist kjente gode leverandør først

Prøver** siste kjente gode leverandør** (hvis satt) først, faller deretter tilbake til `rules` strategien. Nyttig for økt klissete — samme leverandør håndterer oppfølgingsforespørsler i en samtale.

Når prisen har den største vekten ( `cost-saver` pakken, eller tilpassede vekter som gjør det samme), scorer den modellene til den leverandøren og velger den beste. Hastighet teller bare når hver av disse modellene har en målt latenstid. En samtale forblir på sin nåværende modell med mindre en annen tydelig vinner. Med andre vekter velger den den første modellen i bassenget.

```ts
class LKGPStrategyImpl implements RouterStrategy {
  readonly name = "lkgp";
  readonly description = "Tries last known good provider first, then falls back to rules";

  select(pool, context) {
    if (context.lkgpEnabled === false) {
      return getStrategy("rules").select(pool, context);
    }

    if (context.lastKnownGoodProvider) {
      const candidates = pool.filter(
        (c) => c.provider === context.lastKnownGoodProvider && c.circuitBreakerState !== "OPEN"
      );
      if (candidates.length > 0) {
        if (weighsPriceMost(context.weights)) {
          const guessed = candidates.some((c) => c.latencyAssumed);
          const scored = getStrategy("score").select(candidates, {
            ...context,
            weights: guessed
              ? { ...context.weights, latencyInv: 0, stability: 0 }
              : context.weights,
            explorationRate: 0,
          });
          return { ...scored, strategy: this.name /* ... */ };
        }
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Når du skal bruke** : Multi-turn-samtaler der du vil at den samme leverandøren skal håndtere oppfølgingsforespørsler (f.eks. for hurtigbufring, kontekstkontinuitet eller priskonsistens).

**Alias** : `lkgp` (ingen alias)

---

#### 6. `nadir` — prompt-bevisst modellvalg via Nadir

Hver strategi ovenfor rangerer kandidatene etter deres egen telemetri; ingen av dem leser forespørselen. `nadir` sender den siste brukerturen pluss bassengets modell-ID til [Nadirs](https://getnadir.com) beslutning API (`POST /v1/bucket`) og ruter til modellen Nadir velger fra den menyen (`simple` → den billigste modellen, `complex` → den grense). Tilkoblingen som betjener den modellen velges fortsatt av `rules`, så kvote, helse og kostnader bestemmer fortsatt hvilken konto.

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "nadir",
    "nadir": {
      "apiKey": "ndr_...",
      "baseUrl": "https://api.getnadir.com",
      "timeoutMs": 2000
    }
  }
}
```

`OMNIROUTE_NADIR_API_KEY` og `OMNIROUTE_NADIR_BASE_URL` er env fallbacks for de to strengene. `baseUrl` er bare nødvendig for en selvvertsbasert Nadir (en etterfølgende `/v1` tolereres). Nøkkelløse samtaler lander på Nadirs anonyme nivå, som er takstbegrenset per IP. Med en nøkkel ( [opprett en](https://app.getnadir.com/dashboard/api-keys) ), logges hver beslutning til Nadir-dashbordet ditt og teller som en Nadir-forespørsel: de første 50 i måneden er gratis, deretter trekker hver avgjørelse et gebyr per forespørsel fra en forhåndsbetalt saldo ( [gjeldende pris](https://getnadir.com/pricing) ). På en tom saldo svarer Nadir HTTP 402, logglinjen bærer sin `balance_empty` årsak, og kombinasjonsrutene med `rules` til du fyller på. Full oppsett og verifisering: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Det som forlater boksen: den siste brukermeldingens tekst (første 16 000 tegn), kandidatmodell-IDene og en `source: "omniroute"`-kanaltag. Ingen systemmelding, historikk, verktøy eller overskrifter.

Feiloppførsel er feilåpen: et tidsavbrudd (standard 2000 ms), en non-2xx, en uoppnåelig vert, et misformet svar eller et valg utenfor bassenget løser `rules`-avgjørelsen, og årsaken er prefikset `NadirStrategy: fallback (…)`. Etter en mislykket samtale hopper strategien over nettverket i 30 s, så et strømbrudd koster én timeout per 30 s i stedet for én per forespørsel; etter en 401, 402 eller 403 (dårlig nøkkel eller tom saldo) venter den 5 minutter. Rutinghendelser rapporterer `strategy: "nadir"` bare når Nadir faktisk tok valget.

**Når du skal bruke** : Trafikk med blandet vanskelighetsgrad på et basseng som spenner over modellnivåer (en liten, en mid- og en frontier-modell), der alltid-frontier er kostnaden du ønsker å kutte.

**Alias** : `nadir` (ingen alias)

---

#### 7. `decision` — pluggbar avgjørelse velger modellen

spør `decision` a** bestemmer** hvilken modell i bassenget som passer forespørselen, begrenser deretter bassenget til den modellen og lar `rules` velge tilkoblingen (kvote, helse og kostnad fortsatt velge kontoen). Avgjørelsen settes i kombinasjonens beslutningsblokk — `config.decision` når ruterknappene sitter på toppen av `config` (hva dashbordet skriver), eller `config.auto.decision` ved siden av `config.auto.routerStrategy`:

| `decider`     | Hvem svarer                                                                                                               | Behov                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), standardmodell `jev-latest`                            | en `typesafe` tilkobling eller env-nøkkelen      |
| `http`        | din egen avgjørelse på `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) eller `"openai-chat"` (chatfullføringer) | `baseUrl` + `model`; nøkkel valgfri              |
| `combo-model` | en av leverandørmodellene dine, kalt inn i prosessen som fusjonsdommeren                                                  | `model` som `provider/model` (ingen kombinasjon) |

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "decision",
    "decision": {
      "decider": "http",
      "baseUrl": "https://decider.example.com",
      "wire": "openai-chat",
      "model": "qwen-small",
      "connectionId": "<stored connection id>",
      "timeoutMs": 2000,
      "minConfidence": 0.6,
      "descriptions": { "gpt-4o-mini": "Quick drafts and short answers" }
    }
  }
}
```

Felter (validert av et strengt skjema ved lagring og igjen på forespørselstidspunkt):

- `decider` — `systemone`, `http` eller `combo-model`.
- `model` — TypeSafe modellen, beslutningsmodellen på URL din eller `provider/model` til en kombinasjonsmodell-anrop (opptil 200 tegn).
- `baseUrl` — kun `http` : en `http(s)` URL opptil 500 tegn, uten legitimasjon, spørring eller fragment. En URL som peker på denne OmniRoute (loopback + `PORT`) blir avvist.
- `wire` — kun `http` : `systemone` (standard) eller `openai-chat`.
- `connectionId` — den lagrede tilkoblingen hvis nøkkel brukes (bare innenfor den anropende API nøkkelens tillatte tilkoblinger). Uten den leser `systemone` en `typesafe`-tilkobling og hver nettverksbeslutning faller tilbake til `OMNIROUTE_DECISION_API_KEY`. Det er ikke noe `apiKey` felt: en nøkkel lagres aldri i en kombinasjon.
- `timeoutMs` — heltall, 100–5000, standard 2000.
- `minConfidence` — 0–1; et svar med lavere konfidens faller tilbake til `rules` (en avgjørelse som rapporterer manglende konfidens teller som 0).
- `descriptions` — opptil 50 oppføringer (tast opptil 300, tekst opptil 1000 tegn), tastet inn av modell-ID eller `provider/model`; uaktiverte oppføringer får en generert kostnadsrangeringsbeskrivelse.

**Flagg.** `COMBO_DECISION_ROUTER_ENABLED` (standard `false`) porterer hver avgjører. Mens den er av, leser en `decision` kombinasjon ingen legitimasjon, ringer ikke og ruter med `rules`; loggen sier `fallback (disabled)`. En lagret nøkkel alene slår den aldri på. Kombinasjoner uten beslutningsblokk påvirkes ikke i det hele tatt.

**Hva forlater boksen.** Bare teksten til den siste brukermeldingen (opptil 8000 tegn; chat/Claude `messages` eller Responses `input`) og menyen med modell-ID-er med deres beskrivelser. Aldri systemmeldingen, svar `instructions`, verktøy, historikk, overskrifter eller kontodata. Nettverksanrop går gjennom leverandørens utgående vakt uten gjenforsøk, ingen omdirigeringer og et svartak på 64 KB. `combo-model`-anropet er ikke-streaming, verktøyfritt, `temperature: 0`, med et budsjett på 256 token; en beslutning startet i en beslutningssamtale avvises.

**Feiladferd** er feilåpen: enhver feil løser seg etter `rules`-avgjørelsen, og årsaken er `decision(<decider>): fallback (<reason>)`, med `<reason>` en av `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion`, `low_confidence`, `single_option` eller `no_user_text`. Etter en tidsavbrudd, HTTP feil eller nettverksfeil hoppes endepunktet over i 30 s. Et vellykket valg leser `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Ingen URL, nøkkel, forespørsel eller oppstrøms kropp når loggen.

Kombinasjonsbyggeren viser disse feltene når ruterstrategien er `decision`, med de genererte beskrivelsene som plassholdere og en** Testbeslutning** knapp som kaller `POST /api/combos/decision-preview` én gang med de ulagrede innstillingene (samme flagg).

**Når du skal bruke** : Trafikk med blandet vanskelighetsgrad der du vil at nivået skal velges per forespørsel av en klassifisering du velger, ikke spesifikt av Nadir.

**Alias** : `decision` (ingen alias)

---

### Egendefinerte ruterstrategier

Du kan registrere din egen `RouterStrategy` implementering via den offentlige API:

```ts
import {
  registerStrategy,
  type RouterStrategy,
} from "@omniroute/open-sse/services/autoCombo/routerStrategy";

class MyCustomStrategy implements RouterStrategy {
  readonly name = "my-custom";
  readonly description = "My custom routing strategy";

  select(pool, context) {
    // Your routing logic here
    return {
      provider: pool[0].provider,
      model: pool[0].model,
      strategy: this.name,
      reason: "MyCustomStrategy: ...",
      candidatesConsidered: pool.length,
      finalScore: 1.0,
    };
  }
}

registerStrategy("my-custom", new MyCustomStrategy());
```

Bruk den deretter:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Veiledning for valg av ruterstrategi

| Bruk case                 | Strategi    | Grunn                                       |
| ------------------------- | ----------- | ------------------------------------------- |
| Balansert arbeidsmengde   | `rules`     | Standard — vurderer alle faktorer           |
| Minimer kostnadene        | `cost`      | Plukker alltid det billigste                |
| Minimer latens            | `latency`   | Velger den raskeste pålitelige leverandøren |
| Strenge SLOs              | `sla-aware` | Filtrerer etter p95/error/cost-terskler     |
| Multi-turn chat           | `lkgp`      | Økt klissete                                |
| Blandet vanskelighetsgrad | `nadir`     | Velger modellnivået per forespørsel         |
| Egen klassifiserer        | `decision`  | Din avgjører velger modellen                |

SLA-bevisste felt:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "sla-aware",
    "slaTargetP95Ms": 1500,
    "slaMaxErrorRate": 0.05,
    "slaMaxCostPer1MTokens": 5,
    "slaHardConstraints": true
  }
}
```

## Oppgaveegnethet

30+ modeller er vurdert på tvers av 6 oppgavetyper (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Støtter jokertegnmønstre (f.eks. `*-coder` → høy poengsum for koding).

## Oppsummering av autovarianter

`AutoVariant` i `autoPrefix.ts` erklærer** 7 verdier** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together med bare `auto` (håndtert av `parseAutoPrefix()` som `variant: undefined`) og de to flate overleggene `auto/subscription` og `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` i `builtinCatalog.ts`), er det** 10 flat modell IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Utover disse løses også `auto/<category>[:<tier>]` og [`auto/<family>[:<tier>]`](#model-families-and-tiers)-komposisjonene og `auto/best-*` / `auto/pro-*` aliasene i `builtinCatalog.ts`.

## Hvordan nivåer passer inn i Auto-Combo

Poengfunksjonen med 16 faktorer (`open-sse/services/autoCombo/scoring.ts`) behandler nivåtilhørighet som to signaler: `tierPriority` (0.0476) og `tierAffinity` (0.0476). Se den kanoniske [tabellen over poengfaktorer](#how-it-works-persisted-auto-combos) ovenfor for hele `DEFAULT_WEIGHTS`-settet — overstyringene per pakke (ship-fast/cost-saver/quality-first/
offline-friendly) er oppført i tabellen «Vektprofiler per pakke».

Nivå alene tvinger **ikke** Tier 1 til å komme først — hvis latensen for Tier 1 er dårlig eller forholdet mellom kostnad og kvalitet ikke er optimalt, vinner Tier 2. For å tvinge nivårekkefølgen bruker du kombinasjonsstrategien `priority` og ordner leverandørene etter nivå.

For å favorisere Tier 1 (abonnement) sterkt øker du vekten for `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Se [`docs/guides/TIERS.md`](../guides/TIERS.md) for nivådefinisjoner og klassifisering av leverandører.

## Testing og dekning

### Deterministisk rutebeslutningsmatrise (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` beviser rutingen** avgjørelse** av de offentlige strategiene dekker den ende-til-ende gjennom den virkelige kombinasjonsrørledningen med en hånet oppstrøms. Dekningen inkluderer:

- 18 av de 22 offentlige `ROUTING_STRATEGY_VALUES` strategiene (ordnet, vektet, kostnad, kontekst, fusjon, …); `quota-weighted`, `cache-optimized`, `pipeline` og `jev` utøves ikke av matrisen og er avhengig av sine egne enhetstester.
- `quota-share` (intern) ende-til-ende: DRR rettferdighet + metningsdeprioritering via den virkelige `selectQuotaShareTarget` sømmen (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- `context-relay` universell overleveringsdekning på tvers av hver måltelling.

Denne suiten kjører i CI (`test:integration` jobb) med `--test-concurrency=1` og `--test-force-exit`, så den er deterministisk og krever ikke live-legitimasjon.

### Gated live smoke (NOT i CI — ekte leverandører)

| Kommando                               | Hva den gjør                                                                            |
| :------------------------------------- | :-------------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Reell ruting under prosess med `RUN_COMBO_LIVE=1`; øyeblikksbilder en live OmniRoute DB |
| `npm run test:combo:live:vps`          | HTTP kaller mot en live OmniRoute server (sett `COMBO_LIVE_BASE_URL`)                   |
| `npm run test:combo:live:vps:failover` | Samme med bevisste failover-scenarier                                                   |

Disse røyktestene utøver den virkelige ledningsbanen (combo → provider → completion). De er med vilje ekskludert fra CI fordi de krever live-legitimasjon og VPS tilgang.

---

## Filer

| Fil                                                       | Hensikt                                                                                                          |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| `open-sse/services/autoCombo/scoring.ts`                  | 16-faktor poengfunksjon, `DEFAULT_WEIGHTS`, bassengnorm                                                          |
| `open-sse/services/autoCombo/taskFitness.ts`              | Modell × task fitness lookup                                                                                     |
| `open-sse/services/autoCombo/engine.ts`                   | Utvalgslogikk, banditt, budsjetttak                                                                              |
| `open-sse/services/autoCombo/selfHealing.ts`              | Ekskludering, sonder, hendelsesmodus                                                                             |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 vektprofiler (frakt-rask, kostnadsbesparende, kvalitet først, offline-vennlig, pålitelighet først, kaos-modus) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefiks parser + 6 varianter                                                                             |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Bygger i minnet `AutoComboConfig` fra live-tilkoblinger                                                          |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Testkrok for hånlig leverandørregister                                                                           |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 strategier)                                                                        |
| `src/sse/handlers/chat.ts`                                | Integrasjon: auto-prefiks kortslutning                                                                           |
