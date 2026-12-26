# OmniRoute Auto-Combo Engine (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../routing/AUTO-COMBO.md) · 🇪🇹 [am](../../../am/docs/routing/AUTO-COMBO.md) · 🇸🇦 [ar](../../../ar/docs/routing/AUTO-COMBO.md) · 🇦🇿 [az](../../../az/docs/routing/AUTO-COMBO.md) · 🇧🇬 [bg](../../../bg/docs/routing/AUTO-COMBO.md) · 🇧🇩 [bn](../../../bn/docs/routing/AUTO-COMBO.md) · 🇧🇦 [bs](../../../bs/docs/routing/AUTO-COMBO.md) · 🇨🇿 [cs](../../../cs/docs/routing/AUTO-COMBO.md) · 🇩🇰 [da](../../../da/docs/routing/AUTO-COMBO.md) · 🇩🇪 [de](../../../de/docs/routing/AUTO-COMBO.md) · 🇬🇷 [el](../../../el/docs/routing/AUTO-COMBO.md) · 🇪🇸 [es](../../../es/docs/routing/AUTO-COMBO.md) · 🇪🇪 [et](../../../et/docs/routing/AUTO-COMBO.md) · 🇮🇷 [fa](../../../fa/docs/routing/AUTO-COMBO.md) · 🇫🇮 [fi](../../../fi/docs/routing/AUTO-COMBO.md) · 🇫🇷 [fr](../../../fr/docs/routing/AUTO-COMBO.md) · 🇮🇪 [ga](../../../ga/docs/routing/AUTO-COMBO.md) · 🇮🇳 [gu](../../../gu/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ha](../../../ha/docs/routing/AUTO-COMBO.md) · 🇮🇱 [he](../../../he/docs/routing/AUTO-COMBO.md) · 🇮🇳 [hi](../../../hi/docs/routing/AUTO-COMBO.md) · 🇭🇷 [hr](../../../hr/docs/routing/AUTO-COMBO.md) · 🇭🇺 [hu](../../../hu/docs/routing/AUTO-COMBO.md) · 🇦🇲 [hy](../../../hy/docs/routing/AUTO-COMBO.md) · 🇮🇩 [id](../../../id/docs/routing/AUTO-COMBO.md) · 🇳🇬 [ig](../../../ig/docs/routing/AUTO-COMBO.md) · 🇮🇹 [it](../../../it/docs/routing/AUTO-COMBO.md) · 🇯🇵 [ja](../../../ja/docs/routing/AUTO-COMBO.md) · 🇬🇪 [ka](../../../ka/docs/routing/AUTO-COMBO.md) · 🇰🇭 [km](../../../km/docs/routing/AUTO-COMBO.md) · 🇮🇳 [kn](../../../kn/docs/routing/AUTO-COMBO.md) · 🇰🇷 [ko](../../../ko/docs/routing/AUTO-COMBO.md) · 🇱🇹 [lt](../../../lt/docs/routing/AUTO-COMBO.md) · 🇱🇻 [lv](../../../lv/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ml](../../../ml/docs/routing/AUTO-COMBO.md) · 🇮🇳 [mr](../../../mr/docs/routing/AUTO-COMBO.md) · 🇲🇾 [ms](../../../ms/docs/routing/AUTO-COMBO.md) · 🇲🇹 [mt](../../../mt/docs/routing/AUTO-COMBO.md) · 🇲🇲 [my](../../../my/docs/routing/AUTO-COMBO.md) · 🇳🇵 [ne](../../../ne/docs/routing/AUTO-COMBO.md) · 🇳🇱 [nl](../../../nl/docs/routing/AUTO-COMBO.md) · 🇳🇴 [no](../../../no/docs/routing/AUTO-COMBO.md) · 🇮🇳 [or](../../../or/docs/routing/AUTO-COMBO.md) · 🇮🇳 [pa](../../../pa/docs/routing/AUTO-COMBO.md) · 🇵🇭 [phi](../../../phi/docs/routing/AUTO-COMBO.md) · 🇵🇱 [pl](../../../pl/docs/routing/AUTO-COMBO.md) · 🇵🇹 [pt](../../../pt/docs/routing/AUTO-COMBO.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/routing/AUTO-COMBO.md) · 🇷🇺 [ru](../../../ru/docs/routing/AUTO-COMBO.md) · 🇱🇰 [si](../../../si/docs/routing/AUTO-COMBO.md) · 🇸🇰 [sk](../../../sk/docs/routing/AUTO-COMBO.md) · 🇸🇮 [sl](../../../sl/docs/routing/AUTO-COMBO.md) · 🇷🇸 [sr](../../../sr/docs/routing/AUTO-COMBO.md) · 🇸🇪 [sv](../../../sv/docs/routing/AUTO-COMBO.md) · 🇰🇪 [sw](../../../sw/docs/routing/AUTO-COMBO.md) · 🇮🇳 [ta](../../../ta/docs/routing/AUTO-COMBO.md) · 🇮🇳 [te](../../../te/docs/routing/AUTO-COMBO.md) · 🇹🇭 [th](../../../th/docs/routing/AUTO-COMBO.md) · 🇹🇷 [tr](../../../tr/docs/routing/AUTO-COMBO.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/routing/AUTO-COMBO.md) · 🇵🇰 [ur](../../../ur/docs/routing/AUTO-COMBO.md) · 🇺🇿 [uz](../../../uz/docs/routing/AUTO-COMBO.md) · 🇻🇳 [vi](../../../vi/docs/routing/AUTO-COMBO.md) · 🇳🇬 [yo](../../../yo/docs/routing/AUTO-COMBO.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/routing/AUTO-COMBO.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/routing/AUTO-COMBO.md)

---

> **Pentru utilizatori**: Căutați un ghid de pornire rapidă? Consultați [Ghidul utilizatorului Auto-Combo](../getting-started/AUTO-COMBO-GUIDE.md) pentru explicații simple și exemple.

> Lanțuri de modele care se autogestionează, cu evaluare adaptivă + rutare automată fără configurare

## Rutare automată Zero-Config (prefixul `auto/` )

Nu este necesară crearea de combo. Utilizați `auto` sau o variantă `auto/` direct în clientul dvs.

### Exemple rapide

| Model ID            | Comportament                                                                                                                                                                     |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Modele de furnizori eligibili, strategie LKGP și ponderi echilibrate                                                                                                             |
| `auto/coding`       | Greutăți de calitate pe primul loc pentru sarcinile de codare                                                                                                                    |
| `auto/fast`         | Favorizează o latență mai mică și furnizorii sănătoși                                                                                                                            |
| `auto/cheap`        | Greutăți de reducere a costurilor: favorizează prețuri de catalog mai mici; păstrează LKGP lipiciune, nu un strict cel mai ieftin-prim sort                                      |
| `auto/subscription` | Numai cotă inclusă în plan, verificată în direct; un pool gol returnează HTTP 503, niciodată o rezervă facturată                                                                 |
| `auto/thrifty`      | abonament → keyless → free → ieftin → premium, câte o treaptă; poate factura                                                                                                     |
| `auto/offline`      | Favorizează disponibilitatea cotelor și sănătatea furnizorului (pachet `offline-friendly` ); Cererile — nu de inferență offline ajung în continuare la furnizorii de la distanță |
| `auto/smart`        | Calitatea pe primul loc pondere cu o rată de explorare de 10%.                                                                                                                   |
| `auto/lkgp`         | LKGP explicit, cu aceleași ponderi ca și `auto` implicit                                                                                                                         |
| `auto/chaos`        | Panou paralel cu un model pentru fiecare furnizor, până la cinci implicit, returnând un răspuns                                                                                  |

Variantele de greutate păstrează lipiciitatea LKGP, astfel încât `fast` și `cheap` exprimă preferințe mai degrabă decât să garanteze cea mai mică latență sau preț la fiecare solicitare. `auto/chaos` efectuează mai multe apeluri în amonte. `auto/thrifty` poate folosi capacitatea plătită; revenirea la cota planului depinde de eligibilitatea reînnoită și de timpul de răcire a conexiunii, nu doar de timpul de resetare. Consultați [rutarea abonamentului mai întâi](./SUBSCRIPTION_LADDER.md).

### Categoria × Compoziția nivelului (`auto/<category>:<tier>`)

Sufixele în stil OpenRouter sunt separate** ce fel de traseu** (categorie) din** cum să-l optimizezi** (nivel), astfel încât să le puteți compune liber (#4235 Faza B, `open-sse/services/autoCombo/suffixComposition.ts`):

- **Categorii** : `coding` · `reasoning` · `vision` · `chat` · `multimodal`. `vision`/`multimodal` păstrează modelele capabile de viziune; `reasoning` păstrează modelele reasoning/thinking. `coding` și `chat` nu adaugă un filtru de capacitate. Categoriile care nu fac parte din chat selectează ponderea pe primul loc la calitate înainte de orice modificare a nivelului.
- **Niveluri** (alegeți greutățile de punctare / filtrul de grup): `fast` (rapid de navă) · `cheap` (alias `floor`, economisitor de costuri) · `reliable` (sănătate întrerupător + stabilitatea latenței) · `free` / `pro` (filtrați pool-ul după nivelul de model prin `classifyTier` — free-tier vs. premium). `subscription` și `thrifty` aplică [scara de abonament](./SUBSCRIPTION_LADDER.md) bazată pe conexiune .

| Exemplu                | Se rezolvă să                                                               |
| ---------------------- | --------------------------------------------------------------------------- |
| `auto/coding:fast`     | pool eligibil, ponderi cu latență scăzută                                   |
| `auto/coding:cheap`    | grup eligibil, ponderi de reducere a costurilor (alias `auto/coding:floor`) |
| `auto/reasoning:pro`   | Numai modelele reasoning/thinking, nivel premium                            |
| `auto/vision`          | modele capabile de viziune cu greutăți de calitate pe primul loc            |
| `auto/multimodal:free` | modele cu capacitate multimodală, numai nivel gratuit                       |

Orice `auto/<category>[:<tier>]` valid se rezolvă la cerere; un subset organizat este anunțat în `/v1/models` și tabloul de bord (`AUTO_SUFFIX_VARIANTS` în `open-sse/services/autoCombo/builtinCatalog.ts`). filtrarea Category/tier este** fail-closed implicit** : dacă nu se potrivește modele eligibile, traseul este [refuzat cu HTTP 503](#when-an-auto-route-is-refused-http-503). Filtrul este `narrowPoolByCategoryTier` în `open-sse/services/autoCombo/virtualFactory.ts`.

`OMNIROUTE_AUTO_FREE_FALLBACK_TO_FULL_POOL=true` restabilește moștenirea category/tier fallback la pool-ul complet atunci când filtrul nu corespunde cu nimic; aceasta poate elimina nivelul solicitat sau constrângerea de capacitate. Filtrele din familia de modele nu folosesc niciodată această alternativă, rutarea doar cu abonament necesită încă o capacitate verificată inclusă în plan, iar o rută închisă de o setare a operatorului sau de excluderea contului a cheii API rămâne închisă.

> **Inteligența modelului în direct:** fitness-ul de rutare automată este informat prin live** Arena ELO** clasamente +** modele.dev** date de nivel atunci când indicatorul `ARENA_ELO_SYNC_ENABLED` este activat (în caz contrar, revine la harta statică de fitness).

**Cum se utilizează:**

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

**Ce se întâmplă:**

1. OmniRoute detectează prefixul `auto/` în `src/sse/handlers/chat.ts`
2. Întrebări toate** conexiuni active la furnizor** din baza de date
3. Aplică filtre de acreditări, de vizibilitate a modelului și de eligibilitate
4. Construiește candidați logici provider/model din modelele disponibile, păstrând listele permise pentru conturi eligibile pentru expediere
5. Construiește a** combinație virtuală** în memorie (nu este stocat în DB)
6. Rute utilizând strategia + LKGP a profilului de greutate al variantei selectate

**Proprietăți cheie:**

- ✅** Întotdeauna activat:** Fără comutare, fără creare de combo, fără configurare necesară
- ✅** Dinamic:** Reflectează automat furnizorii actuali conectați
- ✅** Adezivitatea sesiunii:** LKGP asigură prioritatea ultimului furnizor de succes
- ✅** Conștient de mai multe conturi:** Candidații logici provider/model păstrează listele permise pentru conturi eligibile
- ✅** Nu este necesară o combinație salvată:** Configurația virtuală rămâne în memorie; valorile normale de rutare și starea de rulare pot persista

### Când o rută `auto` este refuzată (HTTP 503)

Unele rute `auto` sunt** închis** : când nimeni nu le poate servi, OmniRoute răspunde HTTP 503 în loc să completeze traseul din restul catalogului activ. Solicitarea nu ajunge la niciun furnizor, iar modelul global de rezervă nu răspunde nici pentru aceasta. Un traseu gol este închis atunci când:

- filtrează după familia de modele (`auto/glm`), după capacitate (`auto/vision`) sau după nivelul `free`/`pro` (`auto/coding:free`), sau este `auto/subscription`;
- o setare de operator decide cine poate servi: `freeAccessPolicy: "strict"` face întotdeauna, iar `hidePaidModels`, o listă de vizibilitate a modelului și `excludeTosAvoid` fac atunci când omit un model al unui cont conectat, chiar și unul care este întrerupt sau pe care `auto` îl omite;
- tasta API exclude un cont pe acel canal (vezi secțiunea următoare).

Orice altă rută goală se extinde în continuare la conexiunile active.

Când doar o citire a cotei lipsă lasă o rută închisă goală, solicitarea solicită mai întâi cota, reînnoind conectarea expirată a contului dacă este necesar. Așteaptă până la 2,5 secunde, apoi verifică din nou ruta înainte de a fi refuzată.

O rută închisă doar de o setare sau de cheie, fără filtru propriu, așteaptă, de asemenea, ca un model blocat să revină, până la 90 de secunde în mod implicit, dar numai pentru încuietorile [pe care le așteaptă un combo](../architecture/RESILIENCE_GUIDE.md#combo-cooldown-aware-retry). Blocarea lăsată de un 429 de la un furnizor fără limite per model în OmniRoute (OpenAI sau Mistral, de exemplu) nu este una dintre ele. Pentru o astfel de blocare, și pentru un cont întrerupt, refuzul este imediat și poartă timpul rămas.

Mesajul dă motivul fără a denumi conturile. Motivul se uită numai la conturile pe care cheia le poate folosi:

| Motiv                                                           | Ce ajută                                                                                                    |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Cota rămasă nu este încă cunoscută                              | Încercați din nou în scurt timp; dacă continuă, conectați-vă din nou la cont                                |
| Conturile care se potrivesc sunt întrerupte                     | Încercați din nou când se termină pauza                                                                     |
| Conturile care se potrivesc nu mai au nicio cotă                | Încercați din nou după resetare                                                                             |
| Conturile conectate aparțin furnizorilor marcați cu ToS „avoid” | Activați „Include furnizorii marcați ToS: evitați în automat” pe pagina Combo sau solicitați direct modelul |
| Setările curente de rutare sau cheia nu lasă pe nimeni          | Schimbați-le sau conectați alt cont                                                                         |
| Niciun furnizor conectat nu se potrivește                       | Conectați unul sau utilizați un alt traseu                                                                  |

Când așteptarea este cunoscută, răspunsul poartă `Retry-After`. `x-should-retry: false` îi spune clientului să nu repete cererea, deoarece așteptarea este necunoscută sau mai mare de 60 de secunde. O solicitare de streaming care a așteptat poate avea deja conexiunea deschisă: primește același motiv ca un eveniment de eroare, fără aceste anteturi.

Un alias model al unei rute `auto` primește același refuz, aceeași așteptare pentru cotă și aceleași conturi excluse. Poate fi refuzat imediat acolo unde traseul în sine ar aștepta un model blocat.

Un pas dintr-un combo stocat nu este refuzat: atunci când traseul său este gol, următorul pas răspunde, iar dacă nici un pas nu poate, modelul global de rezervă încă poate. Un pas simplu `auto` așteaptă mai întâi cota; un pas `auto/…` nu. Conturile excluse ale cheii nu sunt citite pentru pașii unui combo stocat, pentru un model de rezervă global setat la `auto` sau pentru un alias utilizat în timp ce rutarea automată este dezactivată.

### Control candidat pentru fiecare cheie (#7819, Nivel 1 + 2)

`GET /v1/auto-combo/{channel}/candidates` (`{channel}` = sufixul după `auto/`, sau `auto` literal pentru canalul de bază) este un** numai pentru citire** Punct final care listează pool-ul de candidați curent al unui canal `auto/*` decorat cu accesibilitate live, reutilizand citirile de reziliență existente (niciodată raw breaker `state`):

- furnizor întrerupător — `getCircuitBreaker(provider).getStatus()` / `.canExecute()`
- cooldown conexiune — `rateLimitedUntil` / `testStatus` pe rândul `provider_connections` rezolvat (starea `unavailable` poate rezista pauzei cu aproximativ un minut, în timp ce rutele folosesc deja contul)
- blocare model — `isModelLocked(provider, connectionId, model)`

Fiecare candidat poartă și steagul `excluded` al acestei chei API. Excluderile sunt stocate pe cheie API ( tabel `auto_candidate_overrides`, migrare `128`) — OmniRoute este un singur chiriaș fără tabel `users`, deci `apiKeyId` este cea mai apropiată identitate reală per apelant — și aplicată la punctul de sufocare al grupului de candidat în `open-sse/services/autoCombo/virtualFactory.ts` prin intermediul `filterExcludedCandidates()` pur, testat în unitate (`open-sse/services/autoCombo/candidateOverrides.ts`). Filtrul este** fail-deschide** : un apiKeyId/channel nesetat sau o eșec de căutare DB lasă ambele pool nefiltrat, astfel încât un operator fără suprascrieri configurate vede rutarea octet-identică cu cea dinaintea acestei caracteristici. Odată ce o cheie exclude un cont pe un canal, un pool gol rămâne acolo: cererea este [refuzată](#when-an-auto-route-is-refused-http-503) în loc să ajungă la contul exclus.

**Amânat pentru o problemă ulterioară:** pondere pentru fiecare candidat + ordonare explicită (Nivelul 3 — alimentează căile existente ale strategiei weighted/priority ) și fixarea unei anumite strategii `combo.ts` pe canal `auto/*` (Nivelul 4). Consultați planul #7819 pentru întrebarea deschisă dacă suprascrierile ar trebui să rămână pe cheie API sau să devină globale, având în vedere modelul cu un singur locatar.

**În culise:**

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

**Fișiere de implementare:**

| Fişier                                                    | Scop                                                           |
| --------------------------------------------------------- | -------------------------------------------------------------- |
| `open-sse/services/autoCombo/autoPrefix.ts`               | Analizator de prefix (`parseAutoPrefix`)                       |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Creează obiecte `AutoComboConfig` virtuale                     |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Cârlig de testare pentru batjocorirea registrului furnizorului |
| `src/sse/handlers/chat.ts`                                | Integrare: scurtcircuit cu prefix automat                      |
| `src/shared/constants/providers.ts`                       | intrare în sistem `SYSTEM_PROVIDERS.auto`                      |

## Preferințele contului pentru combinațiile automate salvate

Editorul automat inteligent oferă opțional** Preferințele contului** secțiune. Fiecare conexiune poate fi Preferată, Normală (implicit), Rezervată sau Exclusă. Conexiunile multiple pot partaja un nivel. Selectează automat în primul nivel eligibil, păstrându-și comportamentul scoring/router acolo; încercările eșuate revin la conturile concrete rămase, de preferat înaintea normalului înainte de rezervă. Conexiunile excluse nu sunt niciodată folosite de acest combo.

Setarea este stocată ca `config.accountPreferences`, tastată de conexiunea ID:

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

O hartă omise sau goală păstrează ruta existentă. Preferințele nu permit conexiunile dezactivate, nu acordă acces la cheia API, nu restabilește candidații blocați de cote sau nu ocolesc verificările bugetare. Fiecare încercare este limitată la conexiunea sa concretă, astfel încât back-ul de rezervă a contului nu poate sări trepte în spatele routerului combo. Afinitatea de sesiune existentă poate păstra un cont eligibil; excluderea contului legat de un turn nativ se oprește care se rotesc în loc să schimbe în tăcere conturile.

Preferințele configurate folosesc calea automată conștientă de cont: comenzile rapide nelegate de context-cache, smart-pipeline, haos și umbră nu sunt trimise. Acoperirea speculativă este dezactivată pentru aceste solicitări, astfel încât conturile de rezervă nu pot concura cu cele preferate. Alte strategii combinate nu interpretează această setare. Schimbarea unei combinații de la Auto păstrează preferințele salvate pentru o comutare ulterioară înapoi.

## Nume combinate care se potrivesc cu un ID de model real

Un combo al cărui `name` este identic cu un id de model simplu (de exemplu, un combo numit `gpt-5.5`) este un** model intenționat, susținut** , nu o eroare: este mecanismul de rezervă pentru furnizorul de id-uri de model documentat în [#6940](https://github.com/cheaper-inference/OmniRoute/issues/6940). Deoarece rezoluția combo este verificată înainte de rezoluția bare-model-id (`getComboForModel()` în `src/sse/services/model.ts`), o solicitare pentru bare id `gpt-5.5` este direcționată prin țintele combo-ului (de ex. `acme-responses/gpt-5.5`, `backup-responses/gpt-5.5`) în loc să fie direct către un singur furnizor — acest lucru reutilizează combo-before-rewrite precedența este construită pentru regresia `tests/unit/responses-combo-resolution-3227.test.ts` [-#3227 și #3233](https://github.com/cheaper-inference/OmniRoute/issues/3227) `tests/unit/combo-name-codex-responses-rewrite.test.ts`.

Crearea sau redenumirea unui combo cu un nume care umbrește un ID de model real este** niciodată respinsă** — făcând acest lucru ar întrerupe acest flux de lucru documentat. În schimb (#8530), `POST /api/combos` și `PUT /api/combos/[id]` atașează un câmp `warning` neblocant răspunsului atunci când numele (nou) se ciocnește cu un id de model real:

```json
{ "warning": { "code": "COMBO_NAME_SHADOWS_MODEL", "modelId": "gpt-5.5", "providerId": "openai" } }
```

La pornire, `scanComboModelNameCollisionsAtBoot()` (`src/instrumentation-node.ts`) înregistrează, de asemenea, un avertisment `[STARTUP]` pe o linie care enumerează fiecare combo existent care umbră un id de model, astfel încât operatorii care au lovit acest lucru accidental (mai degrabă decât intenționat, per #6940) au un semnal. Asistentul de detectare locuiește în `src/lib/combos/modelNameCollision.ts`.

## Apelarea unui combo personalizat de la un client

Combo-urile persistente (Setări → Combo) sunt folosite numai atunci când clientul trimite combo-ul** numele exact** în câmpul `model` — nu există o potrivire neclară sau parțială a numelui combo și nici un prefix `auto/` implicat. Ordinea rezoluției (`getComboForModel()` în `src/sse/services/model.ts`):

1. potrivire exactă a numelui combinat (`model: "my-combo"`),
2. prefix `combo/<name>` (`model: "combo/my-combo"`),
3. model → combo glob mappings (`/api/model-combo-mappings`).

```bash
curl -X POST http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <key>" \
  -H "Content-Type: application/json" \
  -d '{"model":"my-combo","messages":[{"role":"user","content":"Hello"}]}'
```

Două capcane comune:

- **`auto` nu vă folosește combo-urile.** `auto`/`auto/*` își construiește propriul pool de candidați zero-config și consultă numai combo-urile persistente dacă un combo este numit literal `auto` (nu este recomandat). Pentru a trece printr-un combo, trimiteți numele exact — nu `auto`.
- **`openrouter/auto` este un produs OpenRouter cu adevărat plătit** ("Auto Best Available"), nu un alias OmniRoute. Este intrarea unică de model static a registrului OpenRouter (`open-sse/config/providers/registry/openrouter/index.ts`) și este facturată separat. Utilizați Setări → Routing → Ascunde modele plătite pentru a le exclude din pool-urile `auto`.

Consultați [#7992](https://github.com/cheaper-inference/OmniRoute/issues/7992) și [#7111](https://github.com/cheaper-inference/OmniRoute/issues/7111) pentru confuzia originală din acest document.

<a id="how-it-works-persisted-auto-combos"></a>

## Cum funcționează (combo-uri automate persistente)

Motorul Auto-Combo punctează dinamic candidații provider/model folosind** 16 factori declarați** (definit în `open-sse/services/autoCombo/scoring.ts` → `DEFAULT_WEIGHTS`). Suma ponderilor implicite este `1.0`; Greutățile personalizate sunt renormalizate prin `normalizeScoringWeights()`. Trei factori au pondere zero în mod implicit: `cacheAffinity`, `resetWindowAffinity` și `reliability`. Pachetele de moduri dau `reliability` o pondere de `0.03` sau `0.04` în `reliability-first`; `quality` poartă `0.03` în mod implicit și în `quality-first` și `0.02` în celelalte pachete. `cacheAffinity` permite, de asemenea, deduplicarea prompt-cache în afara scorului ponderat.

![Auto-Combo 16-factor scoring](../diagrams/exported/auto-combo-scoring.svg)

> Sursa: [diagrams/auto-combo-scoring.mmd](../diagrams/auto-combo-scoring.mmd) (regenerare prin `npm run docs:render-diagrams`). Numele fișierului este istoric; sursa și diagrama redată arată toți cei 16 factori declarați în `DEFAULT_WEIGHTS`.

| Factor                | Greutate implicită | Descriere                                                                                                                                                                                                                       |
| :-------------------- | :----------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `quota`               | 0.1429             | Cotă rămasă/limită de rate [0..1]                                                                                                                                                                                               |
| `health`              | 0.1605             | Scorul de sănătate de la întrerupător (CLOSED= 1,0, HALF_OPEN= 0,5, OPEN= 0,0)                                                                                                                                                  |
| `costInv`             | 0.1429             | Invers** amestecate** cost (60% intrare + 40% preț jeton de ieșire, normalizat) — mai ieftin = scor mai mare                                                                                                                    |
| `latencyInv`          | 0.1143             | Latența inversă p95 s-a normalizat pentru a pune în comun — mai rapid = scor mai mare                                                                                                                                           |
| `taskFit`             | 0.0762             | Fitness-tip de sarcină (codificare, revizuire, planificare, analiză, depanare, documente)                                                                                                                                       |
| `stability`           | 0.0476             | Stabilitate bazată pe varianță de la abaterea standard a latenței — un candidat al cărui timp de răspuns variază scoruri mai mici                                                                                               |
| `tierPriority`        | 0.0476             | Prioritate la nivelul contului — Ultra = 1.0, Pro = 0.67, Standard = 0.33, Free = 0.0                                                                                                                                           |
| `tierAffinity`        | 0.0476             | Afinitate între nivelul candidatului și nivelul recomandat de manifest                                                                                                                                                          |
| `specificityMatch`    | 0.0476             | Potrivire între specificul cererii (hint manifest) și nivelul modelului                                                                                                                                                         |
| `contextAffinity`     | 0.0476             | Afinitate între nevoia de fereastră de context a cererii și fereastra de context a modelului                                                                                                                                    |
| `sessionAvailability` | 0.0476             | Disponibilitatea sesiunii OAuth a conexiunii candidate pentru această sesiune (`getOAuthSessionAvailability()`; conexiunile non-OAuth scor 1,0)                                                                                 |
| `connectionDensity`   | 0.0476             | Împrăștie sarcina între conexiunile aceluiași furnizor (anti-concentrare)                                                                                                                                                       |
| `cacheAffinity`       | 0.00               | Afinitatea hash de întâlnire față de conexiunea este cel mai probabil să dețină deja prefixul prompt-cache al acestei solicitări (`open-sse/services/combo/promptCacheAffinity.ts`); dezactivat implicit (#8008)                |
| `resetWindowAffinity` | 0.00               | Prejudecăți față de conexiunile a căror fereastră de resetare a cotei este favorabilă (dezactivată implicit)                                                                                                                    |
| `quality`             | 0.03               | Semnal de calitate de ieșire bazat pe feedback de la instrumentul de urmărire a calității evenimentului de rutare; candidații fără observații primesc un 0,5 neutru                                                             |
| `reliability`         | 0.00               | Cota de succes observată, `1 - failureRate`, din 24 de ore de istoric de utilizare în spatele unui nivel de zece eșantioane (valori în timp real în caz contrar); candidații fără observații citesc ca 1.0. Dezactivat implicit |

Instrumentul de urmărire `quality` din memorie (`open-sse/services/routing/quality.ts`) este gol după o repornire la rece, astfel încât fiecare candidat obține un `0.5` neutru până când primele observații aterizează.

> **Cotă imposibil de citit (#15347).** Când un furnizor are o cotă de preluare, dar nu returnează nimic care poate fi citit (preluare eșuată, acreditări lipsă, utilizare numai pentru mesaje sau un instantaneu incorect, fără `windows` analizabil și fără `percentUsed` finit, inclusiv `percentUsed: null`), candidatul obține scoruri `0` pe `autoStrategy.ts` `quota` și scorul final este înmulțit cu `UNREADABLE_QUOTA_SOFT_DEPRIORITIZE_FACTOR` model soft-penalty ca penalizare pentru starea conexiunii. O citire de utilizare eșuată este o dovadă despre telemetrie, nu despre furnizor, așa că se clasează strict sub orice citire reală, inclusiv una confirmată 100%-used, dar nu este niciodată blocată sau evacuată. Un furnizor fără plafon raportează `unlimited: true` și punctează ca cotă completă; un furnizor fără cotă de preluare înregistrată nu are deloc sursă de telemetrie și păstrează valoarea implicită a `100`.

**Sumă:** `0.1429 + 0.1605 + 0.1429 + 0.1143 + 0.0762 + (7 × 0.0476) + 0.00 + 0.00 + 0.03 + 0.00 = 1.0` așa cum este declarat în `DEFAULT_WEIGHTS`; Greutățile configurate de utilizator sunt renormalizate într-o distribuție prin `normalizeScoringWeights()` înainte de scor.

## Pachete de moduri

6 profile de greutate predefinite în `open-sse/services/autoCombo/modePacks.ts`. Fiecare pachet înlocuiește ponderile implicite pentru a orienta selecția către un singur obiectiv. Fiecare pachet însumează deja `1.0` (`0.9999` așa cum este tipărit la patru zecimale), așa că `normalizeScoringWeights()` nu are nimic semnificativ de corectat atunci când un pachet este activ — valorile de mai jos sunt, la rotunjire, cele pe care le aplică marcatorul.

| Factor                | navă-rapid | economisitor de costuri | calitate-în primul rând | prietenos offline | fiabilitatea-în primul rând | mod haos   |
| :-------------------- | :--------- | :---------------------- | :---------------------- | :---------------- | :-------------------------- | :--------- |
| `quota`               | 0.1133     | 0.1133                  | 0.0752                  | **0.3324**        | 0.1133                      | 0.0376     |
| `health`              | 0.2667     | 0.1810                  | 0.1714                  | 0.2667            | **0.3524**                  | **0.4000** |
| `costInv`             | 0.0276     | **0.3324**              | 0.0276                  | 0.0752            | 0.0181                      | 0.0140     |
| `latencyInv`          | **0.3048** | 0.0476                  | 0.0476                  | 0.0476            | 0.0476                      | 0.0186     |
| `taskFit`             | 0.0952     | 0.0952                  | **0.3524**              | 0.0000            | 0.0952                      | 0.1905     |
| `stability`           | 0.0000     | 0.0476                  | 0.1429                  | 0.0952            | 0.1905                      | 0.1714     |
| `tierPriority`        | 0.0376     | 0.0376                  | 0.0276                  | 0.0376            | 0.0276                      | 0.0040     |
| `tierAffinity`        | 0.0000     | 0.0000                  | 0.0000                  | 0.0000            | 0.0000                      | 0.0000     |
| `specificityMatch`    | 0.0000     | 0.0000                  | 0.0000                  | 0.0000            | 0.0000                      | 0.0000     |
| `contextAffinity`     | 0.0095     | 0.0000                  | 0.0000                  | 0.0000            | 0.0000                      | 0.0186     |
| `sessionAvailability` | 0.0476     | 0.0476                  | 0.0476                  | 0.0476            | 0.0476                      | 0.0476     |
| `resetWindowAffinity` | 0.0000     | 0.0000                  | 0.0000                  | 0.0000            | 0.0000                      | 0.0000     |
| `connectionDensity`   | 0.0476     | 0.0476                  | 0.0476                  | 0.0476            | 0.0476                      | 0.0476     |
| `quality`             | 0.02       | 0.02                    | **0.03**                | 0.02              | 0.02                        | 0.02       |
| `reliability`         | 0.03       | 0.03                    | 0.03                    | 0.03              | **0.04**                    | 0.03       |

Note:

- **Pachetele au `quality` și `reliability`** (`quality 0.02`, `quality-first 0.03`; `reliability 0.03`, `reliability-first 0.04`) și înlocuiți harta de greutate en gros (`weights = pack`, nu o îmbinare). `DEFAULT_WEIGHTS` poartă `quality 0.03 / reliability 0`; selectarea `balanced`/`default` păstrează aceste valori implicite, selectarea unui pachet folosește valorile pachetului de mai sus. Pe un bazin rece (încă nu există observații, deci `quality 0.5` și `reliability 1`) acești doi factori adaugă `+0.04` sub un pachet generic (`0.03 + 0.01`), `+0.045` sub `quality-first` și `+0.05` sub `reliability-first`.
- `tierAffinity`, `specificityMatch` și `resetWindowAffinity` sunt explicit `0` în fiecare pachet.
- Accentul fiecărui pachet dintr-o privire:
  - **navă-rapid** → latencyInv 0,3048 + sănătate 0,2667 (latență scăzută, conexiuni sănătoase)
  - **economisitor de costuri** → costInv 0,3324 (cele mai ieftine jetoane câștigate)
  - **calitate-în primul rând** → taskFit 0,3524 + stabilitate 0,1429 + calitate 0,03, cea mai mare dintre orice pachet (cel mai bun model pentru sarcină, consecvent)
  - **prietenos offline** cota → 0,3324 + sănătate 0,2667 (încălcare maximă, indiferent de speed/cost)
  - **fiabilitatea-în primul rând** → health 0,3524 + stabilitate 0,1905 + fiabilitate 0,04, cea mai mare dintre toate pachetele (cele mai puține surprize)
  - **mod haos** → health 0,4000 + taskFit 0,1905 (pachetul de greutate `auto/chaos` alocă membrilor săi panoului; fan-out-ul paralel nu citește aceste greutăți, iar acesta nu este un profil de injectare a erorilor, vezi [CHAOS-MODE.md](../guides/CHAOS-MODE.md#autochaos-parallel-fan-out) )

### Controale per cerere (anteturi) — #6023 / #6024 / #6025 / #3470

Un combo `auto` poate fi condus** la cerere** prin trei anteturi, fără a modifica configurația stocată a combo-ului. Acestea se aplică doar strategiei `auto` și numai pentru cererea care le poartă; `modePack`/`budgetCap`/`budgetFallback` salvate din combo sunt folosite atunci când antetul este absent.

| Antet                         | Acceptă                                                                                                                                                                                               | Efect                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| :---------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `X-OmniRoute-Mode`            | un alias prestabilit (`fast`, `balanced`, `quality`, `cheap`, `reliable`, `offline`) sau un nume de pachet brut (`ship-fast`, `cost-saver`, `quality-first`, `offline-friendly`, `reliability-first`) | Ignoră ponderile de punctare pentru această solicitare. `balanced`/`default` forțează greutățile implicite (fără pachet). Valorile necunoscute sunt ignorate (configurația păstrată).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `X-OmniRoute-Budget`          | un număr pozitiv (maximum USD per cerere)                                                                                                                                                             | Plafonul dur al costurilor: candidații al căror cost estimat îl depășește sunt filtrați înainte de selecție. Ce se întâmplă când** fiecare** candidatul depășește este controlat de `X-OmniRoute-Budget-Fallback` de mai jos.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `X-OmniRoute-Budget-Fallback` | `cheapest` (implicit, aliasuri: `cheapest-viable`, `soft`) sau `strict` (aliasuri: `block`, `hard`)                                                                                                   | `cheapest`: revine la cel mai ieftin candidat la nivel global, chiar dacă încă depășește plafonul (comportament moștenit). `strict`: refuză să selecteze — cererea eșuează rapid cu `HTTP 402` în loc să cheltuiască în tăcere. Valorile necunoscute sunt ignorate.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `X-OmniRoute-Effort`          | `auto` (alte valori rezervate)                                                                                                                                                                        | Pe țintele OpenAI Chat Completions, gateway-ul rezolvă `auto` în `low`, `medium` sau `high` din ultimul mesaj de utilizator, lungimea contextului și rezultatele instrumentului dinainte de turnarea curentă. Ignoră evenimentele după ultimul mesaj de utilizator pentru a menține efortul stabil într-o buclă de instrumente. Controalele explicite ale clientului au prioritate. Un obiect `reasoning` care conține doar un `exclude` boolean controlează vizibilitatea, astfel încât fiecare țintă combo își poate aplica în continuare efortul. Poarta de acces păstrează `exclude` și adaugă `reasoning.effort` pe ținte care acceptă acel obiect. Antetul nu are efect asupra țintelor Claude sau Gemini (vezi `open-sse/handlers/chatCore/adaptiveEffortWiring.ts`). De exemplu, cu `reasoning: {"exclude": true}`, un `-medium` primar și un `-xhigh` fallback solicită ambele raționament ascuns, dar folosesc niveluri de efort diferite. Trimiterea `reasoning: {"exclude": true, "effort": "low"}` păstrează `low` la ambele încercări. Numai indicatorul de vizibilitate nu acceptă niciodată o solicitare în efortul de adaptare. |

```bash
# Force the fastest profile, cap this request at $0.05, and hard-block instead of overspending
curl -sS http://localhost:20128/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "X-OmniRoute-Mode: fast" \
  -H "X-OmniRoute-Budget: 0.05" \
  -H "X-OmniRoute-Budget-Fallback: strict" \
  -d '{"model":"auto","messages":[{"role":"user","content":"hi"}]}'
```

Rezoluția este o funcție pură (`open-sse/services/autoCombo/requestControls.ts`); valorile rezolvate alimentează intrările `config.modePack` / `config.budgetCap` / `config.budgetFallback` existente ale motorului. `config.budgetFallback` stocat al unui combo ("strict" | "cel mai ieftin") stabilește politica persistentă; antetul îl înlocuiește pentru o singură cerere.

Pentru un buget redus, același set de modele eligibile este utilizat pentru alegerea inițială și reîncercări, indiferent de strategia routerului. Dacă cel puțin un model se potrivește, o încercare eșuată nu se încadrează în modelele al căror cost estimat depășește plafonul. Dacă niciunul dintre candidații inițiali nu se potrivește, doar modelul (modelele) cu cea mai mică estimare rămâne în ordinea inițială a reîncercării. O recuperare altfel eligibilă pentru aceeași familie poate folosi în continuare un frate care nu este listat în combo, dar numai cu o estimare cunoscută în plafon (sau nu mai mare decât cea mai mică estimare atunci când se aplică soluția de rezervă). Cu un buget strict, recuperarea trebuie să aibă și o estimare cunoscută în plafon.

## Toate strategiile de rutare

Suportă motorul combo al lui OmniRoute** 22 de strategii de rutare** (declarat în `src/shared/constants/routingStrategies.ts` → `ROUTING_STRATEGY_VALUES`). Motorul Auto Combo în sine este expus în cadrul strategiei `auto` ; celelalte sunt disponibile pentru combo-uri persistente.

| Strategie           | Descriere                                                                                                                                                                                                                                                                                                                                                                                                           |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `priority`          | Lista ordonată pentru prima țintă cu prioritate explicită                                                                                                                                                                                                                                                                                                                                                           |
| `weighted`          | Extragere aleatorie proporțională per cerere în funcție de greutatea țintă; celelalte ținte devin alternative (vezi mai jos)                                                                                                                                                                                                                                                                                        |
| `round-robin`       | Parcurgeți ținte în ordine, în loturi sticky (3 succese per țintă în mod implicit; vezi mai jos)                                                                                                                                                                                                                                                                                                                    |
| `context-relay`     | Ordine de prioritate plus un rezumat de transfer atunci când conversația se mută într-un alt cont                                                                                                                                                                                                                                                                                                                   |
| `fill-first`        | Completați cota fiecărei ținte înainte de a trece la următoarea                                                                                                                                                                                                                                                                                                                                                     |
| `p2c`               | Eșantionați două ținte și preferați-o pe cea mai sănătoasă, mai rapidă                                                                                                                                                                                                                                                                                                                                              |
| `random`            | Fisher-Yates proaspăt amestecat la cerere; cererile consecutive pot începe pe aceeași țintă                                                                                                                                                                                                                                                                                                                         |
| `least-used`        | Alegeți ținta cu cele mai puține solicitări înregistrate în acest combo (pe model de cont + )                                                                                                                                                                                                                                                                                                                       |
| `cost-optimized`    | Încercați mai întâi cel mai mic preț al jetonului de intrare de catalog; prețurile necunoscute merg ultimele (nu costul final al cererii)                                                                                                                                                                                                                                                                           |
| `reset-aware` ⭐    | Scoateți sesiunea rămasă și cota săptămânală plus urgența de resetare; aproape legăturile se rotesc                                                                                                                                                                                                                                                                                                                 |
| `reset-window`      | Preferați ținte a căror fereastră de cotă se resetează cel mai curând                                                                                                                                                                                                                                                                                                                                               |
| `expiry-first`      | Cheltuiește contul a cărui cotă ar expira altfel neutilizată mai întâi — cea mai mare rămasă cu cel mai apropiat termen de resetare este primul                                                                                                                                                                                                                                                                     |
| `headroom`          | Alegeți ținta cu cel mai mare spațiu de cotă rămas                                                                                                                                                                                                                                                                                                                                                                  |
| `quota-weighted`    | Distribuiți cererile în funcție de disponibilitatea cotei și încărcarea în zbor; păstrează afinitatea sesiunii                                                                                                                                                                                                                                                                                                      |
| `strict-random`     | Punctul amestecat per combo: fiecare țintă este folosită o dată înainte de remaniere; ultimul dintr-un ciclu nu începe niciodată următorul                                                                                                                                                                                                                                                                          |
| `auto`              | Utilizați scorul Combo automat (16 factori) —** recomandat**                                                                                                                                                                                                                                                                                                                                                        |
| `lkgp`              | Ultima cale cunoscută (fixează ultimul furnizor de succes, apoi revine la reguli)                                                                                                                                                                                                                                                                                                                                   |
| `context-optimized` | Încercați mai întâi cea mai mare fereastră de context cunoscută (limitele de capacitate a modelului rezolvate)                                                                                                                                                                                                                                                                                                      |
| `cache-optimized`   | Preferați conexiunea eligibilă care poate să dețină prefixul prompt în cache (`open-sse/services/combo/promptCacheAffinity.ts`, #8008)                                                                                                                                                                                                                                                                              |
| `fusion` 🧬         | Distribuiți pe un grup de modele în paralel, apoi sintetizați un răspuns prin intermediul unui judecător (vezi mai jos)                                                                                                                                                                                                                                                                                             |
| `pipeline`          | Rulați ținte secvențial, conectând rezultatul fiecărui pas în intrarea pasului următor; este returnat doar răspunsul final (#6396)                                                                                                                                                                                                                                                                                  |
| `jev`               | Lista de preferințe clasate de utilizator; TypeSafe Jev admite ce intrări rulează pentru această solicitare. Câștigătorul mai întâi, alte ținte admise vă păstrează comanda. Înscrieți-vă și plătiți: apelat numai când `COMBO_JEV_STRATEGY_ENABLED` este activat (dezactivat implicit); fiecare apel trimite un fragment delimitat către api.typesafe.ai. Revine la comanda dvs. când nu este disponibilă (#15276) |

⭐ = Nou în v3.8.0 · 🧬 = Nou în v3.8.36

Strategia `jev` efectuează apeluri TypeSafe plătite numai când `COMBO_JEV_STRATEGY_ENABLED` este activat. Numai o cheie TypeSafe stocată nu o activează. Cu indicatorul dezactivat, combo-ul păstrează comanda operatorului fără a efectua acel apel (`open-sse/services/combo/jevAsk.ts`). Când OmniRoute nu găsește niciun text utilizator de trimis, combo-ul păstrează, de asemenea, această ordine fără un apel. Citește numai `messages`, `input` și `prompt`, deci aceasta acoperă o căutare, o preluare a paginii, o reclasificare, o solicitare de încorporare a cărei `input` este o listă și o imagine într-o conversație fără text.

### Ordine prioritară și compatibilitate cerere

`priority` începe cu comanda salvată în combo. Aceasta este linia de bază, nu o promisiune că prima țintă configurată va fi încercată pentru fiecare solicitare.

De exemplu, o solicitare scurtă poate păstra comanda salvată, în timp ce o cerere lungă poate încerca mai întâi un model de rang inferior. Dacă se estimează că cererea depășește limita de context cunoscută a unei ținte și rămân mai mulți candidați, filtrul de compatibilitate poate promova ținte care par să se potrivească. Estimarea poate include atât bugetul de intrare, cât și bugetul de ieșire solicitat. Țintele promovate își păstrează ordinea salvată, iar țintele cu o fereastră de context subdimensionată sau necunoscută le urmează, tot în ordinea salvată. O fereastră de context subdimensionată sau necunoscută nu este, în sine, o excludere grea. Un caz încă reordonează țintele de potrivire: atunci când estimarea este peste o modificare manuală a contextului, dar nu depășește de cinci ori, țintele de potrivire cu o modificare stocată merg mai întâi, apoi ținta de modificare manuală, apoi țintele de potrivire a căror limită provine numai din catalog. O modificare stocată poate proveni din descoperirea automată a modelului, precum și din editarea unui operator.

Opțiunea combinată `demoteZeroOutputHeadroom`, dezactivată în mod implicit, permite ieșirii solicitate să schimbe și ordinea. Cu acesta activat, atunci când o solicitare solicită raționament și plafonul de ieșire cunoscut al unei ținte de raționament este egal `max_tokens`, țintele ulterioare cu un plafon cunoscut mai mare sunt încercate înaintea acesteia, deoarece raționamentul poate folosi întregul buget înainte de a începe răspunsul. Activați-l în setările avansate ale combo-ului („Încercați mai întâi modelele cu mai mult spațiu de ieșire”) sau setați-l în `config` combo-ului. Combo globală este implicită și înlocuirea furnizorului îl refuză.

Opțiunea modifică doar ordinea. Nu crește niciodată `max_tokens` clientului, așa că de la sine trimite aceeași valoare țintei cu plafonul mai mare (`open-sse/services/reasoningTokenBuffer.ts`). Tavanul mai mare este utilizat în două cazuri:

- O solicitare în format OpenAI merge către o țintă în format Claude cu un buget de gândire numerică. Traducătorul adaugă acel buget la `max_tokens`, până la plafonul țintei (`open-sse/translator/request/openai-to-claude/thinkingBudget.ts`).
- `OMNIROUTE_REASONING_MIN_BUDGET` este setat deasupra valorii solicitate. OmniRoute ridică apoi `max_tokens` la acel etaj, până la plafonul țintei.

Cinci lucruri limitează schimbarea:

- O țintă setată să avanseze numai la epuizarea cotei își păstrează locul și nicio țintă ulterioară nu se deplasează înaintea acesteia.
- Într-un combo `weighted`, o țintă al cărei pas are greutate `0` nu avansează niciodată. Rămâne o rezervă.
- O țintă cu o fereastră de context necunoscută nu trece niciodată de una despre care se știe că se potrivește.
- Nicio țintă nu se mută de la un grup de context la altul. Când se estimează că cererea depășește limita de context cunoscută a unei ținte, țintele care se potrivesc cu o modificare a contextului stocat formează un grup care rămâne înaintea celor doar din catalog, chiar și fără încăpere de ieșire. `priority` și `auto` împart grupurile numai atunci când estimarea este peste o modificare manuală a contextului, dar nu mai mult de cinci ori (`open-sse/services/combo/comboStructure.ts`).
- `outputLimitAdvisory: true` păstrează ordinea salvată.

Opțiunea nu are efect în combinațiile `round-robin`, `jev`, `fusion` și `pipeline`. De asemenea, nu reordonează intrările unui combo care rulează un combo imbricat cu `nestedComboMode: "execute"`; combo imbricat își urmează propria setare. În strategii precum `cost-optimized`, `least-used` și `random`, afinitatea prompt-cache rulează mai târziu și poate reordona țintele din nou. În `context-relay` asta se întâmplă doar atunci când clientul trimite un `prompt_cache_key`, la nivelul superior sau în `metadata` (`open-sse/services/combo/targetResolution.ts`).

Separat, dacă `evalRouting` este activat, rezultatele evaluărilor recente eligibile pot reordona ținte înainte de rularea filtrului de compatibilitate.

Când investigați o modificare a ordinii, comparați țintele încercate pentru cererea reală cu lista salvată. Verificați rutarea condusă de eval, precum și ferestrele de context și suprascrierile țintelor. Jurnalul `Trying model N/M` oferă poziția în ordinea încercării cererii, nu slotul configurat. Instrumentul MCP `omniroute_simulate_route` raportează un arbore alternativ din lista configurată. Acceptă o estimare a simbolului pentru calcularea costurilor, nu un corp de solicitare și nu rulează filtrul de compatibilitate a cererii live. O sondă scurtă sau simularea poate, prin urmare, să arate o ordine diferită de o solicitare lungă.

### semantica `weighted`

`weighted` este a** extragere aleatorie proporțională per cerere** (`open-sse/services/combo/targetSorters.ts` → `selectWeightedTarget`), nu un egalizator:

- Fiecare cerere retrage** unul** pas cu probabilitate `weight / totalWeight`; pașii rămași sunt ordonați în funcție de greutatea descendentă ca lanț de rezervă pentru cererea respectivă.
- Un pas a cărui greutate este `0` (sau lipsește) este** niciodată desenat** în timp ce orice alt pas are o pondere > 0 — acesta poate servi doar ca alternativă după ce pasul desenat eșuează. Doar când** toate** ponderile sunt 0, selecția devine uniformă.
- Pașii ale căror ținte sunt toate indisponibile — provider circuit breaker `OPEN`, cooldown connection, model lockout — sunt eliminați din extragere înainte de a se întâmpla (`open-sse/services/combo/targetResolution.ts`), astfel încât un singur pas sănătos poate câștiga temporar fiecare cerere.
- `stickyWeightedLimit` (configurație combo, `1` = implicit dezactivat) fixează pasul desenat pentru atâtea succese consecutive înainte de re-desenare.

Pentru rotație strictă utilizați `round-robin`; ponderi egale pe `weighted` dau — statistic nu echilibru — strict.

### Mod pipeline agentic

Un combo `pipeline` cu cel puțin două modele poate opta pentru rutarea planner/executor cu `config.agenticOrchestration.enabled`. Prima țintă deține planificarea și răspunsurile finale; a doua țintă emite apeluri de instrumente native client. OmniRoute detectează continuarea rezultatelor sculei din protocolul de solicitare, întreabă planificatorul dacă este nevoie de o altă rundă de scule și face ca executantul sau planificatorul să fie în mod dinamic pasul final orientat spre client.

Opțional, `config.agenticOrchestration.contextCompaction` aplică un buget de sarcină utilă separat înainte de fiecare expediere a planificatorului sau executorului. Activați-l în mod explicit:

```json
{
  "enabled": true,
  "defaultMaxChars": 400000,
  "targetRatio": 0.72,
  "toolResultMaxChars": 24000,
  "modelMaxChars": { "provider/planner": 175000, "provider/executor": 300000 }
}
```

Acestea sunt bugete de caractere JSON serializate selectate de operator, nu ferestre de context simbol sau limite garantate în amonte. Modelul exact IDs înlocuiește valoarea implicită. Deasupra pragului, compactarea elimină definițiile identice ale sculelor, decupează dovezile de scule supradimensionate cu un rezumat și elimină grupurile vechi de istoric complet către raportul țintă. Acesta păstrează instrucțiunile system/developer, cea mai recentă solicitare a utilizatorului, ultima rundă de instrumente, inclusiv calls/results paralel și instrucțiunea de rutare principală a lui Gemini. Instrucțiunile de nivel superior și setările instrumentului sunt păstrate. Un marcator de omisiune înregistrează istoricul eliminat; aceasta este o tăiere deterministă, nu un rezumat semantic. Dacă contextul fixat depășește în continuare bugetul, cererea returnează 413 înainte de a contacta modelul. Cu compactarea dezactivată sau sub prag, cererea trece neschimbată.

În continuarea rezultatelor instrumentului, OmniRoute oprește și execuția atunci când două runde finalizate consecutive repetă aceleași apeluri de instrumente cu rezultate neschimbate sau când fiecare rezultat marcat în mod explicit din două runde consecutive a eșuat. Rezultatele modificate permit apeluri repetate (de exemplu, sondaje). Paza se resetează la o nouă solicitare a utilizatorului, grupează apelurile paralele într-o singură rundă și acceptă Anthropic, Terminări de chat, Răspunsuri și istoricul Gemini. Planificatorul primește motivul și deține răspunsul final chiar dacă solicită o altă rundă de instrumente.

Modelele suplimentare după a doua țintă sunt comandate de copii de siguranță ale executorului. Un răspuns HTTP eșuat sau o excepție de transport înaintează către următorul executant, purtând aceeași decizie a planificatorului și instrumente native, dar propriul pas al executorului prompt și conexiunea rezolvată. Primul răspuns de succes este returnat neschimbat, inclusiv SSE streaming; eșecurile după începerea cu succes a unui flux nu pot fi reîncercate aici. Dacă toți executanții eșuează, ultimul eșec este returnat. Clientul anulează oprirea expedierii.

```json
{
  "strategy": "pipeline",
  "models": [{ "model": "provider/planner" }, { "model": "provider/executor" }],
  "config": {
    "agenticOrchestration": { "enabled": true, "maxToolRounds": 8 }
  }
}
```

Executorul poate emite mai multe apeluri independente într-un singur răspuns. Apelurile dependente sunt gestionate în rândurile ulterioare ale instrumentului clientului, planificatorul revizuind fiecare rezultat. `maxToolRounds` este implicit `8` și acceptă `1`–`32`; odată ajuns, planificatorul trebuie să producă cel mai bun răspuns final disponibil. Deciziile planificatorului intern sunt tamponate, în timp ce răspunsul selectat orientat către client păstrează preferința de streaming inițială.

### `round-robin` sticky lot și extinderea contului

Round-robin este grupat, nu o singură cerere pe pas:

- `stickyRoundRobinLimit` (configurație combo, apoi `comboStickyRoundRobinLimit`, apoi `settings.stickyRoundRobinLimit`, implicit** 3** ) păstrează aceeași țintă pentru atâtea succese consecutive înainte de rotație. Setați suprascrierea combo la `1` pentru rotația cu o singură cerere. Editorul combo arată valoarea efectivă și din ce strat provine.
- `connectionAwareExpansion` (configurație combinată, apoi setări, implicit** fals** ) extinde fiecare pas la nivel de furnizor în obiective pentru fiecare cont înainte de rotație. Strategiile de grup B (prioritate, ponderate, round-robin, aleatoriu, p2c, cel mai puțin utilizat, optimizat pentru cost, lkgp, umplere mai întâi, strict aleatoriu, optimizat pentru context, optimizat pentru cache, context-releu, fuziune, pipeline, jev) păstrează o vizualizare la nivel de furnizor până când aceasta este activată. Editorul combo expune moștenire / activare / dezactivare; moștenire utilizează valoarea implicită globală (dezactivată).
- Rutarea localității prompt-cache (`promptCacheAffinityEnabled`, implicit** adevărat** ) reordonează conexiunile fixate, astfel încât cheile cache corespunzătoare rămân într-un singur cont. Are prioritate față de rotația round-robin și ponderată între pași fixați pentru fiecare cont. Dezactivați-l din Setări → Combo implicite dacă aveți nevoie de rotație strictă. Nu există o modificare per combo.

Pentru rotația cu mai multe conturi pe un singur model, preferați** un singur pas de cont dinamic** ( `connectionId` gol, bazin întreg) cu limită lipicioasă `1`, nu trei `connectionId` fixate. Pașii fixați plus afinitatea se prăbușesc în același cont chiar și în timp ce contorul RR avansează.

### Reținere de rațiune (opt-in)

În mod implicit, un combo comite o țintă de streaming în momentul în care primul său eveniment poartă raționament. O țintă care motivează pentru un timp și apoi este tăiată a comis deja fluxul, astfel încât combo-ul nu poate eșua în mod curat. Reținerea închide acel decalaj pentru combo-urile care o solicită:

- Are nevoie de indicatorul caracteristicii `COMBO_REASONING_HOLDBACK_ENABLED` (implicit** oprit** ) și `retainReasoningBeforeAnswer: true` în combo-uri** proprii** config. Setări → Combo implicite nu o acordă niciodată.
- Domeniu de aplicare: o solicitare de finalizare a chatului cu o singură alegere în flux, cu un istoric de text simplu (fără instrumente, rezultate de instrumente sau media), fără sesiune legată sau model fixat și trimitere secvențială (fără acoperire, fără țintă prioritară protejată). Orice altceva păstrează comportamentul de astăzi. Se rulează în interiorul porții de primă ieșire per țintă, deci are nevoie și de un timeout per-țintă peste `0`: cu timeout-ul dezactivat, reținerea nu este aplicată (raționamentul se transmite ca de obicei) și alergătorul înregistrează un avertisment care numește ținta.
- În timp ce ținta trimite doar raționament, evenimente de rol sau comentarii, fluxul este reținut. Primul simbol de răspuns, apelul instrumentului, refuzul, motivul final sau cadru nerecunoscut îl comite și fiecare octet reținut ajunge la client o dată, în ordine. Cel mult** 64 KiB** este deținută, iar bugetul de primă ieșire rămas al țintei încă se aplică.
- Dacă ținta este tăiată, expiră sau depășește limita în timpul raționamentului, combo-ul trece la următoarea țintă. Același lucru se întâmplă atunci când turnul se închide pe limita de ieșire (`finish_reason` `length`, sau un `max_tokens` brut ) numai după raționament: nimic din acea țintă nu ajunge la client, iar când nicio țintă ulterioară nu răspunde, combo-ul returnează eroarea sa `502` agregată. Doar o tăiere sau un timeout lasă o ciornă; depășire și limita de ieșire nu înaintează niciodată una. Schița este redirecționată numai către o țintă al cărei furnizor este listat în `reasoningCheckpointProviders` al combo-ului, citat ca date JSON nesigure într-un mesaj de sistem principal cu șirurile în formă de acreditări redactate. O țintă care nu este listată sau o solicitare care ar putea apela instrumente primește corpul original. Raționamentul semnat, criptat sau ascuns nu face parte niciodată dintr-o schiță.
- Proiectul rămâne în memorie doar pentru cerere. Nu este niciodată înregistrată, iar expedierea care o redirecționează este tratată ca o solicitare fără jurnal: niciun jurnal de apeluri, captarea conductei sau sarcina utilă a cererii reținute păstrează corpul care o transportă (contoarele de utilizare și rezultatele sunt încă înregistrate).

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

### Reluarea unui flux tăiat (înscriere)

Reținerea de mai sus se ocupă de o tăietură în timpul raționamentului. O tăietură după ce o parte din răspuns a ajuns la client este un caz diferit: combo-ul o poate relua la următoarea țintă.

- Are nevoie de indicatorul caracteristicii `COMBO_STREAM_CHECKPOINT_ENABLED` (implicit** oprit** ), `resumeStreamFromCheckpoint: true` în combo-uri** proprii** config și un `reasoningCheckpointProviders` nevid; doar o țintă ulterioară a unui furnizor listat poate prelua. Nu are nevoie `retainReasoningBeforeAnswer`.
- Domeniul de aplicare este același cu reținerea (streaming, finalizări de chat cu alegere unică, istoric de text simplu, fără sesiune legată sau model fixat, trimitere secvențială).
- O singură înlocuire per tăietură, admisă de porțile normale, folosind un slot de `maxGlobalAttempts`. Trebuie să ecou o ancoră exactă din textul livrat; clientul primeşte atunci doar ceea ce urmează. Fără o ancoră de potrivire, sau la orice eșec, clientul își păstrează prefixul și primește eșecul original.

Detalii, limite și prioritate față de continuarea aceeași țintă: [`REASONING_REPLAY.md`](REASONING_REPLAY.md#resuming-a-cut-stream-at-the-next-target-opt-in).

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

## Strategia Fusion

`fusion` este singura strategie care **nu** selectează o singură țintă. Aceasta distribuie promptul
către **fiecare model din panel, în paralel**, după care un **model evaluator** configurabil sintetizează
un singur răspuns final din toate răspunsurile panelului. Portată din proiectul upstream `decolua/9router`
(designul Fusion al OpenRouter); implementarea se află în `open-sse/services/fusion.ts`.

Cum funcționează:

0. **Ocolire pentru cererile cu instrumente** — o cerere care conține un array `tools` nevid, cu
   `tool_choice` nesetat explicit la `"none"`, omite complet panelul: este direcționată direct către
   un singur model (evaluatorul configurat sau `panel[0]`), iar `tools`/`tool_choice`
   sunt transmise nemodificate. Membrii panelului nu au acces la instrumente, iar directiva de
   sinteză a evaluatorului descurajează emiterea apelurilor de instrumente, astfel încât clienții
   agentici/care apelează instrumente primesc o decizie reală de apelare a unui instrument, în locul
   unei descrieri sintetizate (#6771).
1. **Distribuire în evantai** (doar pentru cererile fără instrumente) — promptul este trimis simultan
   către fiecare model din panel, cu modul non-streaming impus și instrumentele eliminate (evaluatorul
   are nevoie de textul complet pentru a realiza sinteza).
2. **Colectare cu cvorum și perioadă de grație** — imediat ce sosesc `minPanel` răspunsuri, pornește
   un scurt temporizator de grație pentru modelele întârziate, după care fuziunea continuă cu toate
   răspunsurile colectate. Astfel, impactul celui mai lent model asupra timpului total este limitat,
   în cadrul unei expirări stricte.
3. **Sinteza evaluatorului** — răspunsurile panelului sunt anonimizate (`Source 1`, `Source 2`, … —
   astfel încât evaluatorul să analizeze conținutul, nu marca modelului) și transmise evaluatorului,
   care analizează consensul / contradicțiile / acoperirea parțială / perspectivele unice / punctele
   oarbe, apoi redactează **un singur** răspuns cu autoritate. Apelul evaluatorului păstrează valoarea
   originală `stream` a clientului și instrumentele acestuia, astfel încât streamingul și utilizarea
   ulterioară a instrumentelor să funcționeze în continuare.
4. **Degradare controlată** — 0 răspunsuri din panel → `503`; exact 1 răspuns supraviețuitor → acel
   răspuns este returnat direct (nu există nimic de combinat); un panel cu un singur model răspunde direct.

Un membru al panelului poate fi și un pas `combo-ref` (`{kind: "combo-ref", comboName: "..."}`) care face
referire la un alt combo — acesta este rezolvat ca **o singură voce opacă în panel** (o rutare recursivă
completă către combo-ul referit, nu o distribuire către țintele acelui combo), cu aceeași protecție
împotriva adâncimii excesive și a ciclurilor pe care o folosesc deja toate celelalte strategii care
consumă `combo-ref` (#6764).

### Configurare

Se configurează în obiectul `config` al combo-ului (fără migrare de schemă — reutilizează tabela
existentă `combos`):

| Câmp                                     | Tip      | Valoare implicită      | Scop                                                                                                     |
| :--------------------------------------- | :------- | :--------------------- | :------------------------------------------------------------------------------------------------------- |
| `config.judgeModel`                      | `string` | primul model din panel | Modelul care sintetizează răspunsul final                                                                |
| `config.fusionTuning.minPanel`           | `number` | `2`                    | Răspunsuri reușite necesare înainte de pornirea temporizatorului de grație (limitat la `[2, panelSize]`) |
| `config.fusionTuning.stragglerGraceMs`   | `number` | `8000`                 | Cât timp sunt așteptate modelele întârziate după atingerea cvorumului                                    |
| `config.fusionTuning.panelHardTimeoutMs` | `number` | `90000`                | Limită absolută, astfel încât un model blocat să nu poată întârzia cererea                               |

Valorile implicite se află în `FUSION_DEFAULTS` (`open-sse/services/fusion.ts`).

### Exemplu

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

Apoi apelați-l ca pe orice alt combo: `{"model":"fusion-panel","messages":[...]}`.

## Fabrica Virtuală de Combo Auto

Motorul Auto Combo nu necesită combo predefinite. În schimb, `open-sse/services/autoCombo/virtualFactory.ts` construiește candidați din mers:

1. Trage `getProviderConnections({ isActive: true })` (toate conexiunile activate)
2. Filtrează către cei cu acreditări valide ( cheie API sau indicativ OAuth neexpirat prin `hasUsableOAuthToken()`)
3. Referințe încrucișate cu `getProviderRegistry()` pentru disponibilitatea modelului și prețurile +
4. Pentru fiecare tuplu `(provider, model, connection)`, construiește un `VirtualAutoComboCandidate`
5. Alege `connection.defaultModel` (sau primul model al registrului) ca țintă de expediere
6. Punctează fiecare candidat folosind `scorePool()` cu 16 factori și pachetul de greutate al variantei
7. Returnează `AutoComboConfig` rezultat în memorie pentru `handleComboChat()` — nu a persistat niciodată la DB

Acest lucru înseamnă** adăugarea unui nou furnizor cu `auto/*` activat extinde automat grupul de candidați** — nu este nevoie de editare combinată manuală. Combinația virtuală este reconstruită la cerere, astfel încât conexiunile nou adăugate sau nou-sănătoase sunt preluate imediat.

Generatorul candidat reutiliza rândurile de catalog decodificate, sincronizate și personalizate numai atunci când valoarea curentă SQLite este neschimbată. Nu memorează în cache pool-ul de candidați, așa că editările și eliminările de catalog sunt reflectate în următoarea versiune.

## Auto-remediere

- **Excludere temporară**: Scor < 0.2 → excludere timp de 5 min (backoff progresiv, maximum 30 min)
- **Detectarea stării întrerupătorului de circuit**: OPEN → excludere automată; HALF_OPEN → solicitări de testare
- **Mod incident**: >50% OPEN → dezactivează explorarea, maximizează stabilitatea
- **Recuperare după perioada de așteptare**: După excludere, prima solicitare este una de „testare”, cu un timeout redus

## Explorare de tip bandit

5% dintre solicitări (procent configurabil) sunt direcționate către furnizori aleatori în scop de explorare. Aceasta este dezactivată în modul incident.

## API

Există** nici un punct final `POST /api/combos/auto` dedicat** — Auto-Combo este consumat în două moduri:

1. **Zero-config (recomandat):** Trimiteți orice cerere de finalizare a chatului cu `model: "auto"` sau `model: "auto/<variant>"`. Fabrica virtuală construiește combo per cerere — fără persistență, fără apeluri API necesare.

2. **Combo persistent cu `strategy: "auto"`:** Creați un combo obișnuit prin `POST /api/combos` și setați `strategy: "auto"` plus `config.auto.weights` / `config.auto.candidatePool`. Este folosit același motor de scoring; combo-ul este stocat în `combos` și reutilizabil de ID.

Pentru descoperire, `GET /api/combos/auto` listează fiecare variantă cu pool-ul de candidați rezolvat plus `context_length` / `max_output_tokens` — MAX în ferestrele pool-ului de candidat. Clienții (de exemplu, pluginul opencode) trebuie să facă publicitate acestor valori în loc de `0`: un context zero dezactivează complet compactarea automată a opencode, lăsând sesiunile să crească până când curățarea istoricului gateway-ului distruge contextul. MAX este sigur pentru a face publicitate, deoarece prefiltrul de context combo automat direcționează cererile supradimensionate către candidații cu ferestre mari.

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

### Strategii de ruter automat

Combinările `strategy: "auto"` persistente pot seta `config.routerStrategy` (sau `config.auto.routerStrategy` moștenit) la una dintre:

- `rules` — punctaj ponderat implicit
- `score` — selectează cel mai mare scor ponderat configurat. Legăturile exacte păstrează ordinea configurată a candidaților; mostrele `explorationRate` existente din grupul complet clasat.
- `cost` / `eco` — cel mai ieftin furnizor sănătos
- `latency` / `fast` — cea mai mică latență p95 cu penalizare de fiabilitate
- `sla-aware` / `sla` — preferă candidații care satisfac latența p95, rata de eroare și costul opțional SLOs
- `lkgp` — ultimul furnizor bun cunoscut primul
- `nadir` — cere decizia lui [Nadir](https://getnadir.com) API care model din pool are nevoie de prompt; opt-in, fail-deschidere la `rules`
- `decision` — întrebați un decident configurat (TypeSafe System One, propria decizie URL, sau unul dintre modelele proprii ale combo-ului) care model din grup se potrivește cererii; în spatele steagului `COMBO_DECISION_ROUTER_ENABLED` dezactivat implicit, deschiderea eșuată la `rules`

### Strategii de router în detaliu

Motorul auto-combo expune 7 conectabile**RouterStrategy** implementări pe care le puteți schimba prin `config.routerStrategy` (sau `config.auto.routerStrategy` moștenit). Fiecare strategie alege un furnizor din grupul de candidați, având în vedere un `RoutingContext` (tip de sarcină, indicii tool/vision, estimare de simbol, politică opțională SLA, furnizor opțional de ultimul bun cunoscut).

#### 1. `rules` (implicit) — scor ponderat în 16 factori

Încheie motorul de notare existent. Filtrează candidații de întrerupător `OPEN`, apoi rulează `scorePool()` cu tipul de sarcină curent și `getTaskFitness()`, alegând furnizorul cu cel mai mare punctaj.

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

**Când să utilizați** : Implicit. Utilizați atunci când doriți un compromis echilibrat între toate semnalele.

**Alias** : `rules` (fără alias)

---

#### 2. `cost` / `eco` — cel mai ieftin furnizor sănătos

Sortează grupul de candidați după `costPer1MTokens` (crescător) și îl alege pe cel mai ieftin. Filtrează mai întâi candidații `OPEN`.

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

**Când să utilizați** : sarcini de lucru sensibile la costuri, procesare în loturi sau lucrări de fundal.

**Aliasuri** : `cost`, `eco`

---

#### 3. `latency` / `fast` — cea mai mică latență p95 cu penalizare pentru fiabilitate

Sortează după `p95LatencyMs + (errorRate * 1000)`. Penalizarea ratei de eroare asigură că furnizorii de încredere sunt clasați mai jos, chiar dacă latența lor nominală este scăzută.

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

**Când să utilizați** : sarcinile de lucru sensibile la latență, cum ar fi chatul în timp real, completarea automată sau asistenții de codare interactiv.

**Aliasuri** : `latency`, `fast`

---

#### 4. `sla-aware` / `sla` — latency/error/cost SLO conformitate

Punctează fiecare candidat în funcție de cât de bine îndeplinește politica SLO configurată:

| Factor                | Greutate | Formula                                           |
| --------------------- | -------- | ------------------------------------------------- |
| Scorul de latență     | 35%      | `threshold / max(value, ε)`                       |
| Scorul de eroare      | 35%      | `threshold / max(value, ε)`                       |
| Scorul de sănătate    | 15%      | `1.0` (CLOSED) / `0.5` (HALF_OPEN) / `0.0` (OPEN) |
| Scorul costurilor     | 10%      | `threshold / max(value, ε)` sau invers normalizat |
| Scorul de stabilitate | 5%       | latență normalizată inversă stddev                |

Când `hardConstraints: true`, candidații sunt sortați în primul rând după** scor de încălcare** (cât de mult depășesc orice SLO), apoi prin scorul compus. Altfel, este doar scorul compus.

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

**SLA** (setat în configurația combo):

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

**Când să utilizați** : sarcini de producție cu latență strictă, rata de eroare sau bugete de cost.

**Aliasuri** : `sla-aware`, `sla`

---

#### 5. `lkgp` — ultimul furnizor bun cunoscut primul

Încearcă** ultimul furnizor bun cunoscut** (dacă este setată) mai întâi, apoi revine la strategia `rules`. Util pentru adezivitatea sesiunii — același furnizor se ocupă de solicitările de urmărire într-o conversație.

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
        return { provider: candidates[0].provider /* ... */ };
      }
    }

    // Fallback to rules strategy
    return getStrategy("rules").select(pool, context);
  }
}
```

**Când să utilizați** : conversații cu mai multe rânduri în care doriți ca același furnizor să se ocupe de solicitările de urmărire (de exemplu, pentru stocarea în cache, continuitatea contextului sau coerența prețurilor).

**Alias** : `lkgp` (fără alias)

---

#### 6. `nadir` — alegerea modelului prompt-aware prin Nadir

Fiecare strategie de mai sus clasifică candidații după propria telemetrie; niciunul dintre ei nu citește cererea. `nadir` trimite ultimul rând de utilizator plus ID-urile modelului pool-ului la decizia lui [Nadir](https://getnadir.com) API (`POST /v1/bucket`) și rute către modelul pe care Nadir îl selectează din acel meniu (`simple` → cel mai ieftin model capabil, `complex` → cel de frontieră). Conexiunea care deservește acel model este încă aleasă de `rules`, așa că cota, sănătatea și costul decid în continuare ce cont.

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

`OMNIROUTE_NADIR_API_KEY` și `OMNIROUTE_NADIR_BASE_URL` sunt alternative env pentru cele două șiruri. `baseUrl` este necesar doar pentru un Nadir auto-găzduit (un `/v1` final este tolerat). Apelurile fără cheie aterizează pe nivelul anonim al lui Nadir, care este limitat la tarif pe IP. Cu o cheie ( [creați una](https://app.getnadir.com/dashboard/api-keys) ), fiecare decizie este înregistrată în tabloul de bord Nadir și contează ca o solicitare Nadir: primele 50 pe lună sunt gratuite, apoi fiecare extrage o taxă pe cerere dintr-un sold preplătit ( [prețul curent](https://getnadir.com/pricing) ). Pe un sold gol, Nadir răspunde HTTP 402, linia de jurnal poartă motivul său `balance_empty`, iar combo rute cu `rules` până când încărcați. Configurare și verificare completă: [getnadir.com/docs/gateway-omniroute](https://getnadir.com/docs/gateway-omniroute/).

Ce părăsește caseta: textul ultimului mesaj de utilizator (primele 16.000 de caractere), ID-urile modelului candidat și o etichetă de canal `source: "omniroute"`. Fără prompter de sistem, istoric, instrumente sau anteturi.

Comportamentul eșecului este deschis: un timeout (implicit 2000 ms), o non-2xx, o gazdă inaccesabilă, un răspuns incorect sau o selecție în afara pool-ului se rezolvă la decizia `rules`, iar motivul este prefixat `NadirStrategy: fallback (…)`. După un apel eșuat, strategia omite rețeaua timp de 30 de secunde, deci o întrerupere costă un timeout la 30 de secunde, mai degrabă decât unul per cerere; dupa un 401, 402 sau 403 (cheie proasta sau sold gol) asteapta 5 minute. Evenimentele de rutare raportează `strategy: "nadir"` numai atunci când Nadir a făcut de fapt alegerea.

**Când să utilizați** : trafic cu dificultăți mixte pe o piscină care se întinde pe niveluri de model (un model mic, unul mijlociu și unul de frontieră), unde întotdeauna-frontieră este costul pe care doriți să îl reduceți.

**Alias** : `nadir` (fără alias)

---

#### 7. `decision` — pluggable decider alege modelul

`decision` întreabă a** decident** care model din pool se potrivește cererii, apoi restrânge pool-ul la acel model și îl lasă `rules` să aleagă conexiunea (cota, sănătatea și costul să aleagă în continuare contul). Decizia este setată în blocul de decizie al combo-ului — `config.decision` când butoanele routerului se află în partea de sus a `config` (ce scrie tabloul de bord) sau `config.auto.decision` lângă `config.auto.routerStrategy`:

| `decider`     | Cine raspunde                                                                                                                | Nevoi                                    |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `systemone`   | TypeSafe System One (`POST https://api.typesafe.ai/v1/systemone`), model implicit `jev-latest`                               | o conexiune `typesafe` sau tasta env     |
| `http`        | propriul dvs. decident la `baseUrl`: `wire: "systemone"` (`{baseUrl}/v1/systemone`) sau `"openai-chat"` (finalizări de chat) | `baseUrl` + `model`; cheie opțională     |
| `combo-model` | unul dintre modelele dvs. de furnizor, numit în proces ca judecătorul de fuziune                                             | `model` ca `provider/model` (fără combo) |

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

Câmpuri (validate printr-o schemă strictă la salvare și din nou la momentul solicitării):

- `decider` — `systemone`, `http` sau `combo-model`.
- `model` — TypeSafe model, modelul de decizie la URL dvs. sau `provider/model` al unui apel de model combo (până la 200 de caractere).
- Numai `baseUrl` — `http` : un `http(s)` URL de până la 500 de caractere, fără acreditări, interogare sau fragment. Un URL care indică acest OmniRoute (loopback + `PORT`) este refuzat.
- numai `wire` — `http` : `systemone` (implicit) sau `openai-chat`.
- `connectionId` — conexiunea stocată a cărei cheie este utilizată (numai în interiorul conexiunilor permise ale cheii API apelante). Fără el, `systemone` citește o conexiune `typesafe` și fiecare decident de rețea revine la `OMNIROUTE_DECISION_API_KEY`. Nu există câmp `apiKey` : o cheie nu este niciodată stocată într-un combo.
- `timeoutMs` — întreg, 100–5000, implicit 2000.
- `minConfidence` — 0–1; un răspuns cu încredere mai mică revine la `rules` (un decident care raportează lipsa de încredere contează ca 0).
- `descriptions` — până la 50 de intrări (cheie până la 300, text până la 1000 de caractere), tastate după id-ul modelului sau `provider/model`; intrările nesetate primesc o descriere generată de rang de cost.

**Pavilion.** `COMBO_DECISION_ROUTER_ENABLED` (implicit `false`) pornește fiecare decident. În timp ce este dezactivat, un combo `decision` nu citește nicio acreditare, nu efectuează apeluri și rutează cu `rules`; jurnalul spune `fallback (disabled)`. O cheie stocată singură nu o pornește niciodată. Combo-urile fără bloc de decizie nu sunt afectate deloc.

**Ce părăsește cutia.** Doar textul ultimului mesaj utilizator (până la 8000 de caractere; chat/Claude `messages` sau Responses `input`) și meniul de ID-uri de model cu descrierile acestora. Niciodată mesajul de sistem, răspunsurile `instructions`, instrumentele, istoricul, anteturile sau datele contului. Apelurile în rețea trec prin gardul de ieșire al furnizorului fără reîncercări, fără redirecționări și cu un plafon de răspuns de 64 KB. Apelul `combo-model` este non-streaming, fără instrumente, `temperature: 0`, cu un buget de 256 de jetoane; o decizie începută în cadrul unui apel de decizie este refuzată.

**Comportament de eșec** este fail-open: orice eșec se rezolvă la decizia `rules`, iar motivul este `decision(<decider>): fallback (<reason>)`, cu `<reason>` unul dintre `disabled`, `not_configured`, `missing_credential`, `timeout`, `http_error`, `invalid_response`, `out_of_menu`, `refused`, `cooldown`, `network_error`, `recursion` sau `low_confidence`, `single_option` `no_user_text` După un timeout, o eroare HTTP sau o eroare de rețea, punctul final este omis timp de 30 de secunde. O alegere reușită citește `decision(<decider>): selected <model> from <n>; confidence <c> (<rules reason>)`. Niciun URL, cheie, prompt sau corp din amonte nu ajunge în jurnal.

Generatorul de combinații arată aceste câmpuri când strategia routerului este `decision`, cu descrierile generate ca substituenți și un** Decizia de testare** butonul care apelează `POST /api/combos/decision-preview` o dată cu setările nesalvate (același steag).

**Când să utilizați** : trafic cu dificultăți mixte în care doriți ca nivelul să fie ales la cerere de către un clasificator pe care îl alegeți, nu de către Nadir în mod specific.

**Alias** : `decision` (fără alias)

---

### Strategii de router personalizate

Vă puteți înregistra propria implementare `RouterStrategy` prin intermediul API public:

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

Atunci folosește-l:

```json
{
  "strategy": "auto",
  "config": {
    "routerStrategy": "my-custom"
  }
}
```

---

### Ghid de selectare a strategiei de router

| Caz de utilizare            | Strategie   | Motiv                                      |
| --------------------------- | ----------- | ------------------------------------------ |
| Volumul de lucru echilibrat | `rules`     | — implicit ia în considerare toți factorii |
| Minimizați costul           | `cost`      | Întotdeauna alege cele mai ieftine         |
| Minimizați latența          | `latency`   | Alege cel mai rapid furnizor de încredere  |
| Strict SLOs                 | `sla-aware` | Filtrează după praguri p95/error/cost      |
| Chat în mai multe rânduri   | `lkgp`      | Lipiciitatea sesiunii                      |
| Dificultate mixtă           | `nadir`     | Alege nivelul modelului pe solicitare      |
| Clasificator propriu        | `decision`  | Decidentul tău alege modelul               |

Câmpuri compatibile cu SLA:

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

## Adecvarea pentru sarcini

Peste 30 de modele evaluate pentru 6 tipuri de sarcini (`coding`, `review`, `planning`, `analysis`, `debugging`, `documentation`). Acceptă modele wildcard (de exemplu, `*-coder` → scor ridicat pentru programare).

## Recapitulare variante auto

`AutoVariant` în `autoPrefix.ts` declară** 7 valori** (`coding`, `fast`, `cheap`, `offline`, `smart`, `lkgp`, `chaos`). Together cu `auto` gol (tratată de `parseAutoPrefix()` ca `variant: undefined`) și cele două suprapuneri de niveluri plate `auto/subscription` și `auto/thrifty` (`FLAT_TIER_OVERLAY_IDS` în `builtinCatalog.ts`), există** 10 model plat IDs** :

`auto`, `auto/coding`, `auto/fast`, `auto/cheap`, `auto/offline`, `auto/smart`, `auto/lkgp`, `auto/chaos`, `auto/subscription`, `auto/thrifty`

Dincolo de acestea, se rezolvă și compozițiile `auto/<category>[:<tier>]`, familia de model IDs (de exemplu `auto/claude-opus`) și aliasurile `auto/best-*` / `auto/pro-*` din `builtinCatalog.ts`.

## Cum se integrează nivelurile în Auto-Combo

Funcția de evaluare cu 16 factori (`open-sse/services/autoCombo/scoring.ts`) tratează apartenența
la un nivel drept două semnale: `tierPriority` (0.0476) și `tierAffinity` (0.0476). Consultați
[tabelul canonic al factorilor de evaluare](#how-it-works-persisted-auto-combos) de mai sus pentru setul
complet `DEFAULT_WEIGHTS` — suprascrierile pentru fiecare pachet (ship-fast/cost-saver/quality-first/
offline-friendly) sunt enumerate în tabelul „Profiluri de ponderi pentru fiecare pachet”.

Nivelul singur **nu** impune ca Nivelul 1 să fie primul — dacă latența Nivelului 1 este mare sau
raportul cost-calitate este suboptim, câștigă Nivelul 2. Pentru a impune ordonarea după nivel, utilizați
strategia de combinație `priority` și organizați furnizorii în funcție de nivel.

Pentru a favoriza puternic Nivelul 1 (abonament), măriți ponderea `tierPriority`:

```json
{
  "strategy": "auto",
  "config": { "auto": { "weights": { "tierPriority": 0.3, "costInv": 0.05 } } }
}
```

Consultați [`docs/guides/TIERS.md`](../guides/TIERS.md) pentru definițiile nivelurilor și clasificarea furnizorilor.

## Testare și acoperire

### Matrice de decizie de rutare deterministă (`npm run test:combo:matrix`)

`tests/integration/combo-matrix/*.test.ts` demonstrează rutarea** decizie** a strategiilor publice pe care le acoperă end-to-end prin conducta combo reală cu un amonte batjocorit. Acoperirea include:

- 18 din cele 22 de strategii publice `ROUTING_STRATEGY_VALUES` (ordonate, ponderate, cost, context, fuziune, …); `quota-weighted`, `cache-optimized`, `pipeline` și `jev` nu sunt exercitate de matrice și se bazează pe propriile teste unitare.
- `quota-share` (intern) end-to-end: DRR fairness + saturație deprioritizare prin cusătura `selectQuotaShareTarget` reală (`registerQuotaFetcher` / `setLKGP` / `__setHeadroomSaturationFetcherForTests`).
- Acoperire universală `context-relay` pentru fiecare număr țintă.

Această suită rulează în CI (`test:integration` job) cu `--test-concurrency=1` și `--test-force-exit`, deci este deterministă și nu necesită acreditări live.

### Fum viu închis (NOT în CI — furnizori reali)

| Comanda                                | Ce face                                                                           |
| :------------------------------------- | :-------------------------------------------------------------------------------- |
| `npm run test:combo:live`              | Rutare reală în proces cu `RUN_COMBO_LIVE=1`; instantanee un OmniRoute DB         |
| `npm run test:combo:live:vps`          | apeluri HTTP împotriva unui server OmniRoute live (setează `COMBO_LIVE_BASE_URL`) |
| `npm run test:combo:live:vps:failover` | La fel, cu scenariile de failover intenționate                                    |

Aceste teste de fum exercită calea reală a firului (combo → provider → finalisation). Sunt excluși în mod intenționat din CI, deoarece necesită acreditări live și acces VPS.

---

## Fișiere

| Fişier                                                    | Scop                                                                                                                                        |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| `open-sse/services/autoCombo/scoring.ts`                  | Funcția de notare cu 16 factori, `DEFAULT_WEIGHTS`, normă de grup                                                                           |
| `open-sse/services/autoCombo/taskFitness.ts`              | Căutare de fitness model × task                                                                                                             |
| `open-sse/services/autoCombo/engine.ts`                   | Logica de selecție, bandit, plafon bugetar                                                                                                  |
| `open-sse/services/autoCombo/selfHealing.ts`              | Excluderea, sondele, modul incident                                                                                                         |
| `open-sse/services/autoCombo/modePacks.ts`                | 6 profiluri de greutate (navigare rapidă, economisire a costurilor, calitate mai întâi, prietenos offline, fiabilitate mai întâi, mod haos) |
| `open-sse/services/autoCombo/autoPrefix.ts`               | `auto/` prefix parser + 6 variante                                                                                                          |
| `open-sse/services/autoCombo/virtualFactory.ts`           | Construiește `AutoComboConfig` în memorie din conexiuni live                                                                                |
| `open-sse/services/autoCombo/providerRegistryAccessor.ts` | Cârlig de testare pentru batjocorirea registrului furnizorului                                                                              |
| `src/shared/constants/routingStrategies.ts`               | `ROUTING_STRATEGY_VALUES` (22 de strategii)                                                                                                 |
| `src/sse/handlers/chat.ts`                                | Integrare: scurtcircuit auto-prefix                                                                                                         |
