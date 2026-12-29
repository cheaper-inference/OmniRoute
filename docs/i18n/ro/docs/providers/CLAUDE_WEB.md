# Providers — Claude Web (Română)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇮🇹 [it](../../../it/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` trimite cereri de chat în format OpenAI printr-o sesiune de browser `claude.ai` autentificată. Executorul normalizează cookie-ul furnizat, rezolvă o organizație autentificată, pregătește starea conversației, selectează un transport direct sau prin browser și traduce cu strictețe răspunsul SSE din amonte. Orchestrația este în `open-sse/executors/claude-web.ts:320`.

> **Nou pentru furnizorii de cookie-uri web?**
>
> Citire**`docs/getting-started/WEB-COOKIE-GUIDE.md`** pentru procesul general de configurare, îndrumări de autentificare, limitări și depanare înainte de a urma acest ghid specific furnizorului.

### Catalog de modele

Registrul furnizorului expune exact aceste patru modele statice IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Model ID                 | Numele de afișare       |
| ------------------------ | ----------------------- |
| `claude-sonnet-5-5`      | Claude Sonnet 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)  |
| `claude-sonnet-5`        | Claude Sonnet 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)     |

Orice alt model ID este refuzat cu un 400 înainte ca ceva să fie trimis către `claude.ai`.

> **Model retras:** `claude-sonnet-4-6` nu mai este oferit de selectorul gratuit de claude.ai (a fost listat ca fiind retras în captura din 2026-12-07 și eliminat până în 2026-12-15), așa că nu este în registru. Solicitările fixate în `cw/claude-sonnet-4-6` returnează acum un 400; utilizați în schimb un model listat (`claude-haiku-5-5` este implicit).

Descoperirea modelului dinamic nu este implementată pentru acest furnizor. Lista de mai sus este catalogul de rulare.

> [!WARNING]
> **Claude Web este o modalitate prin care utilizatorii gratuiti de claude.ai pot ajunge Claude, nu o modalitate pentru utilizatorii plătiți.** Un cont plătit care îl folosește este foarte probabil să fie interzis definitiv pentru încălcarea Termenilor și condițiilor. Din acest motiv, lista de modele a acestui furnizor conține doar modelele pe care un cont gratuit le poate folosi, plus Opus 3, pe care Claude Code nu le oferă.** Utilizatorii plătiți sunt foarte sfătuiți să folosească codul Claude sau Anthropic API** , cu excepția cazului în care au nevoie de Opus 3.

### Acreditările și rezoluția organizației

Furnizați fie antetul complet `claude.ai` Cookie, fie o valoare de sesiune completă. Valorile goale sunt normalizate la `sessionKey`; alte cookie-uri sunt păstrate dacă sunt furnizate. Executorul acceptă cookie-ul prin `cookie` sau `apiKey` și citește valorile opționale `deviceId` și `orgId` din datele de conexiune (`open-sse/executors/claude-web.ts:72`).

Dacă `orgId` este absent, executorul apelează `GET https://claude.ai/api/organizations` și utilizează prima organizație returnată de sesiunea Web Claude autentificată (`open-sse/executors/claude-web.ts:141`). Închiderea eșuează atunci când nu se returnează nicio organizație validă, raportează autorizarea de sesiune respinsă ca 401 și distinge o provocare Cloudflare de un eșec de autentificare.

### Operațiuni de conversație

Obiectul opțional `claude_web` de nivel superior este strict. Câmpurile necunoscute sunt respinse. Câmpurile sale acceptate sunt definite în `open-sse/executors/claude-web/session.ts:50`:

| Domeniu               | Sens                                                                   |
| --------------------- | ---------------------------------------------------------------------- |
| `operation`           | `completion` implicit; utilizați `retry` pentru o reîncercare          |
| `conversation_id`     | UUID explicit pentru o conversație existentă                           |
| `parent_message_uuid` | UUID explicit pentru mesajul asistentului parental                     |
| `timezone`            | Nume de fus orar IANA valid                                            |
| `locale`              | Localizare validă din punct de vedere structural                       |
| `tool_states`         | Matrice opțională a instrumentului de cont, limitată la 128 de intrări |

Solicitările pregătite folosesc unul dintre cele două puncte finale din amonte (`open-sse/executors/claude-web.ts:203`):

- Un turn nou sau ulterior postează pe `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- O reîncercare postează pe `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

O nouă viraj include `create_conversation_params`. O urmărire stocată în cache sau conectată explicit include `parent_message_uuid` și omite `create_conversation_params`. Reîncercarea necesită atât starea conversației, cât și a mesajului părinte și nu trimite nicio solicitare (`open-sse/executors/claude-web/session.ts:254`). Conversațiile noi deschid UI autentificat la `/new`; urmăririle stocate în cache sau conectate explicit deschid pagina de conversație exactă (`open-sse/executors/claude-web/session.ts:324`).

Starea conversației este o memorie cache introdusă de un cont SHA-256 și transcrierea canonică a apelantului. Intrările expiră după 30 de minute, iar memoria cache este limitată la 5.000 de intrări (`open-sse/executors/claude-web/session.ts:12`). Starea este comisă numai după ce parserul strict de flux observă `message_stop`; repornește procesul aruncați-l. La o pierdere a memoriei cache, o solicitare cu mai multe mesaje este serializată într-un singur prompt de recuperare, în loc să se renunțe la mesajele anterioare.

Localitatea și fusul orar folosesc această prioritate: solicitați valoarea `claude_web`, valoarea conexiunii, valoarea timpului de rulare, apoi `en-US` pentru local sau `UTC` pentru fusul orar (`open-sse/executors/claude-web/session.ts:218`).

### Instrumente și solicitări de încărcături utile

Solicitările directe transformă doar instrumentele funcționale OpenAI valide din punct de vedere structural, furnizate de apelant. Nu există nicio listă de instrumente implicite statică fabricată (`open-sse/executors/claude-web/payload.ts:102`).

În schimb, solicitările de browser captează solicitarea UI autentificată și își păstrează instrumentele contului, stările instrumentelor și stilurile personalizate. Câmpurile pregătite pentru conversație, model, raționament, prompt și mesaj UUID încă prevalează pe cererea capturată (`open-sse/executors/claude-web/browserTransport.ts:175`). Șabloanele de browser sunt acoperite de un hash de cont, organizație, cookie, localitate și fus orar și expiră după 30 de minute (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Când o solicitare directă nu are instrumente pentru apelant, poate reutiliza acel șablon definit; instrumentele de apelare explicite au prioritate (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Alegerea transportului

Calea implicită este `sendClaudeWebDirect()`, care apelează `tlsFetchClaude()` cu profilul Chrome 146 configurat și cookie-ul furnizat (`open-sse/services/claudeTlsClient.ts:23`). Nu lansează un solutor și nu produce un cookie de înlocuire.

Setați `WEB_COOKIE_USE_BROWSER` la `1`, `true` sau `on` pentru a face ca adaptorul de browser pentru cont să fie transportul principal. Setați `OMNIROUTE_BROWSER_POOL` la una dintre aceleași valori pentru a permite unei provocări Cloudflare 403 recunoscute să se retragă de la transportul direct la adaptorul de browser (`open-sse/executors/claude-web.ts:195`). Alte eșecuri HTTP nu declanșează această alternativă.

Adaptorul de browser păstrează cookie-urile în același context Playwright grupat, utilizează cheia hashed cu scop descris mai sus și trimite completarea din acel context (`open-sse/executors/claude-web/browserTransport.ts:444`). Nu exportă niciodată un cookie rezolvat de browser în clientul TLS direct. Reîncercările de browser necesită un șablon UI neexpirat legat de același context Playwright real (`open-sse/executors/claude-web/browserTransport.ts:467`). Citirile de răspuns ale browserului rulează progresiv în pagina autentificată, onorează anularea cererii și anulează corpul din amonte de îndată ce depășește 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

Executorul returnează o proiecție de audit redactată în înregistrarea de solicitare partajată: organizarea, conversația și mesajul UUIDs, textul prompt, definițiile instrumentelor, cookie-urile și identificatorii dispozitivului sunt excluse (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Excepțiile de transport returnează, de asemenea, o eroare de conexiune generică, mai degrabă decât mesajul aruncat.

### comportamentul SSE

`createClaudeWebResponse()` gestionează LF sau CRLF încadrarea și câmpurile `data:` cu mai multe linii. Mapează deltele de text la `content`, deltele de gândire la `reasoning_content` și evenimentele de metadate cunoscute la extensia de răspuns `claude_web`. Fiecare eveniment de metadate este proiectat prin propria listă permisă de câmp (`open-sse/executors/claude-web/stream.ts:37`). Metadatele conversației, mesajului părinte, mesajului asistent și operațiunii sunt returnate și în anteturile `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Analizorul nu reușește să se închidă pe JSON malformat, evenimente `error` din amonte, tipuri de evenimente necunoscute, ordine nevalidă, nepotriviri ale blocurilor de conținut sau EOF înainte de `message_stop`. Ieșirea de streaming emite o bucată de finisare și un `[DONE]`; ieșirea tamponată folosește același parser. Analizorul tratează `message_stop` ca terminal imediat, anulează datele din amonte și propagă anularea în aval către cititorul din amonte (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Liniile SSE neterminate și evenimentele acumulate sunt limitate la 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### Fișiere

| Fişier                                                   | Scop                                     |
| -------------------------------------------------------- | ---------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registrul model de furnizor static       |
| `open-sse/executors/claude-web.ts`                       | Orchestrarea executorului                |
| `open-sse/executors/claude-web/payload.ts`               | Sarcina utilă și transformarea uneltelor |
| `open-sse/executors/claude-web/session.ts`               | Rotiți starea și transcrierea cache-ului |
| `open-sse/executors/claude-web/transport.ts`             | Adaptor de transport direct              |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adaptor de browser pentru cont           |
| `open-sse/executors/claude-web/stream.ts`                | Traducere strictă SSE                    |
| `open-sse/services/claudeTlsClient.ts`                   | Transport TLS                            |
| `open-sse/services/browserPool.ts`                       | Contexte Playwright grupate              |

### Testare

Rulați suita web deterministă Claude fără acreditări reale:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

Cazurile dependente de dramaturg din `tests/unit/claude-web-auto-refresh.test.ts` sunt omise explicit. Acest depozit nu definește în prezent un script de testare live Claude Web cu acreditări, astfel încât acele cazuri ignorate nu sunt dovezi de rulare.

### Înființat

1. Porniți OmniRoute cu `npm run dev` sau cu o instalare construită.
2. Deschideți Dashboard → Providers → Add Provider.
3. Selectați categoria Web Cookie și Claude Web.
4. Lipiți antetul complet Cookie copiat dintr-o solicitare `claude.ai` autentificată.
