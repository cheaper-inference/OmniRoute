# Providers — Claude Web (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../providers/CLAUDE_WEB.md) · 🇪🇹 [am](../../../am/docs/providers/CLAUDE_WEB.md) · 🇸🇦 [ar](../../../ar/docs/providers/CLAUDE_WEB.md) · 🇦🇿 [az](../../../az/docs/providers/CLAUDE_WEB.md) · 🇧🇬 [bg](../../../bg/docs/providers/CLAUDE_WEB.md) · 🇧🇩 [bn](../../../bn/docs/providers/CLAUDE_WEB.md) · 🇧🇦 [bs](../../../bs/docs/providers/CLAUDE_WEB.md) · 🇨🇿 [cs](../../../cs/docs/providers/CLAUDE_WEB.md) · 🇩🇰 [da](../../../da/docs/providers/CLAUDE_WEB.md) · 🇩🇪 [de](../../../de/docs/providers/CLAUDE_WEB.md) · 🇬🇷 [el](../../../el/docs/providers/CLAUDE_WEB.md) · 🇪🇸 [es](../../../es/docs/providers/CLAUDE_WEB.md) · 🇪🇪 [et](../../../et/docs/providers/CLAUDE_WEB.md) · 🇮🇷 [fa](../../../fa/docs/providers/CLAUDE_WEB.md) · 🇫🇮 [fi](../../../fi/docs/providers/CLAUDE_WEB.md) · 🇫🇷 [fr](../../../fr/docs/providers/CLAUDE_WEB.md) · 🇮🇪 [ga](../../../ga/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [gu](../../../gu/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ha](../../../ha/docs/providers/CLAUDE_WEB.md) · 🇮🇱 [he](../../../he/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [hi](../../../hi/docs/providers/CLAUDE_WEB.md) · 🇭🇷 [hr](../../../hr/docs/providers/CLAUDE_WEB.md) · 🇭🇺 [hu](../../../hu/docs/providers/CLAUDE_WEB.md) · 🇦🇲 [hy](../../../hy/docs/providers/CLAUDE_WEB.md) · 🇮🇩 [id](../../../id/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [ig](../../../ig/docs/providers/CLAUDE_WEB.md) · 🇯🇵 [ja](../../../ja/docs/providers/CLAUDE_WEB.md) · 🇬🇪 [ka](../../../ka/docs/providers/CLAUDE_WEB.md) · 🇰🇭 [km](../../../km/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [kn](../../../kn/docs/providers/CLAUDE_WEB.md) · 🇰🇷 [ko](../../../ko/docs/providers/CLAUDE_WEB.md) · 🇱🇹 [lt](../../../lt/docs/providers/CLAUDE_WEB.md) · 🇱🇻 [lv](../../../lv/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ml](../../../ml/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [mr](../../../mr/docs/providers/CLAUDE_WEB.md) · 🇲🇾 [ms](../../../ms/docs/providers/CLAUDE_WEB.md) · 🇲🇹 [mt](../../../mt/docs/providers/CLAUDE_WEB.md) · 🇲🇲 [my](../../../my/docs/providers/CLAUDE_WEB.md) · 🇳🇵 [ne](../../../ne/docs/providers/CLAUDE_WEB.md) · 🇳🇱 [nl](../../../nl/docs/providers/CLAUDE_WEB.md) · 🇳🇴 [no](../../../no/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [or](../../../or/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [pa](../../../pa/docs/providers/CLAUDE_WEB.md) · 🇵🇭 [phi](../../../phi/docs/providers/CLAUDE_WEB.md) · 🇵🇱 [pl](../../../pl/docs/providers/CLAUDE_WEB.md) · 🇵🇹 [pt](../../../pt/docs/providers/CLAUDE_WEB.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/providers/CLAUDE_WEB.md) · 🇷🇴 [ro](../../../ro/docs/providers/CLAUDE_WEB.md) · 🇷🇺 [ru](../../../ru/docs/providers/CLAUDE_WEB.md) · 🇱🇰 [si](../../../si/docs/providers/CLAUDE_WEB.md) · 🇸🇰 [sk](../../../sk/docs/providers/CLAUDE_WEB.md) · 🇸🇮 [sl](../../../sl/docs/providers/CLAUDE_WEB.md) · 🇷🇸 [sr](../../../sr/docs/providers/CLAUDE_WEB.md) · 🇸🇪 [sv](../../../sv/docs/providers/CLAUDE_WEB.md) · 🇰🇪 [sw](../../../sw/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [ta](../../../ta/docs/providers/CLAUDE_WEB.md) · 🇮🇳 [te](../../../te/docs/providers/CLAUDE_WEB.md) · 🇹🇭 [th](../../../th/docs/providers/CLAUDE_WEB.md) · 🇹🇷 [tr](../../../tr/docs/providers/CLAUDE_WEB.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/providers/CLAUDE_WEB.md) · 🇵🇰 [ur](../../../ur/docs/providers/CLAUDE_WEB.md) · 🇺🇿 [uz](../../../uz/docs/providers/CLAUDE_WEB.md) · 🇻🇳 [vi](../../../vi/docs/providers/CLAUDE_WEB.md) · 🇳🇬 [yo](../../../yo/docs/providers/CLAUDE_WEB.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/providers/CLAUDE_WEB.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/providers/CLAUDE_WEB.md)

---

## `claude-web`

`claude-web` invia richieste di chat in formato OpenAI tramite una sessione del browser `claude.ai` autenticata. L'esecutore normalizza il cookie fornito, risolve un'organizzazione autenticata, prepara lo stato della conversazione, seleziona un trasporto diretto o del browser e traduce rigorosamente la risposta SSE upstream. L'orchestrazione è in `open-sse/executors/claude-web.ts:320`.

> **Nuovo per i fornitori di cookie Web?**
>
> Leggere**`docs/getting-started/WEB-COOKIE-GUIDE.md`** per il processo di configurazione generale, le indicazioni per l'autenticazione, le limitazioni e la risoluzione dei problemi prima di seguire questa guida specifica del provider.

### Catalogo dei modelli

Il registro del provider espone esattamente questi quattro modelli statici IDs (`open-sse/config/providers/registry/claude/web/index.ts:17`):

| Modello ID               | Nome da visualizzare     |
| ------------------------ | ------------------------ |
| `claude-sonnet-5-5`      | Claude Sonetto 5.5 (web) |
| `claude-haiku-5-5`       | Claude Haiku 5.5 (web)   |
| `claude-sonnet-5`        | Claude Sonetto 5 (web)   |
| `claude-3-opus-20240229` | Claude Opus 3 (web)      |

Qualsiasi altro modello ID viene rifiutato con un 400 prima che qualsiasi cosa venga inviata a `claude.ai`.

> **Modello in pensione:** `claude-sonnet-4-6` non è più offerto dal selettore gratuito claude.ai (era indicato come ritirato nell'acquisizione del 07-12-2026 e rimosso entro il 15-12-2026), quindi non è nel registro. Le richieste aggiunte a `cw/claude-sonnet-4-6` ora restituiscono 400; utilizzare invece un modello elencato (`claude-haiku-5-5` è l'impostazione predefinita).

Il rilevamento del modello dinamico non è implementato per questo provider. L'elenco sopra è il catalogo di runtime.

> [!WARNING]
> **Claude Web è un modo per gli utenti gratuiti di claude.ai di raggiungere Claude, non un modo per gli utenti a pagamento.** Un account a pagamento che lo utilizza è molto probabile che venga bannato permanentemente per aver violato i Termini di servizio. Per questo motivo l'elenco dei modelli di questo fornitore contiene solo i modelli che un account gratuito può utilizzare, più Opus 3, che Claude Code non offre.** Agli utenti a pagamento si consiglia vivamente di utilizzare invece Claude Code o Anthropic API** , a meno che non abbiano bisogno dell'Opus 3.

### Credenziali e risoluzione dell'organizzazione

Fornisci l'intestazione `claude.ai` Cookie completa o un semplice valore di sessione. I valori semplici sono normalizzati in `sessionKey`; altri cookie vengono conservati se forniti. L'esecutore accetta il cookie tramite `cookie` o `apiKey` e legge i valori `deviceId` e `orgId` opzionali dai dati di connessione (`open-sse/executors/claude-web.ts:72`).

Se `orgId` è assente, l'esecutore chiama `GET https://claude.ai/api/organizations` e utilizza la prima organizzazione restituita dalla sessione Web Claude autenticata (`open-sse/executors/claude-web.ts:141`). Non riesce a chiudersi quando non viene restituita alcuna organizzazione valida, segnala l'autorizzazione della sessione rifiutata come 401 e distingue una sfida Cloudflare da un errore di autenticazione.

### Operazioni di conversazione

L'oggetto `claude_web` opzionale di livello superiore è rigoroso. I campi sconosciuti vengono rifiutati. I suoi campi accettati sono definiti in `open-sse/executors/claude-web/session.ts:50`:

| Campo                 | Senso                                                                           |
| --------------------- | ------------------------------------------------------------------------------- |
| `operation`           | `completion` per impostazione predefinita; usa `retry` per riprovare            |
| `conversation_id`     | UUID esplicito per una conversazione esistente                                  |
| `parent_message_uuid` | UUID esplicito per il messaggio dell'assistente genitore                        |
| `timezone`            | Nome del fuso orario IANA valido                                                |
| `locale`              | Impostazioni locali strutturalmente valide                                      |
| `tool_states`         | Array facoltativo dello stato dello strumento dell'account, limitato a 128 voci |

Le richieste preparate utilizzano uno dei due endpoint upstream (`open-sse/executors/claude-web.ts:203`):

- Un post di turno nuovo o successivo su `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/completion`.
- Un nuovo tentativo pubblica su `POST https://claude.ai/api/organizations/{orgId}/chat_conversations/{conversationId}/retry_completion`.

Un nuovo turno include `create_conversation_params`. Un follow-up memorizzato nella cache o collegato esplicitamente include `parent_message_uuid` e omette `create_conversation_params`. Il nuovo tentativo richiede sia la conversazione che lo stato del messaggio principale e non invia alcun prompt (`open-sse/executors/claude-web/session.ts:254`). Le nuove conversazioni aprono lo UI autenticato su `/new`; i follow-up memorizzati nella cache o collegati esplicitamente aprono la pagina esatta della conversazione (`open-sse/executors/claude-web/session.ts:324`).

Lo stato della conversazione è una cache in memoria codificata dall'ambito di un account SHA-256 e dalla trascrizione canonica del chiamante. Le voci scadono dopo 30 minuti e la cache è limitata a 5.000 voci (`open-sse/executors/claude-web/session.ts:12`). Lo stato viene impegnato solo dopo che il parser del flusso rigoroso osserva `message_stop`; il processo si riavvia e scartalo. In caso di mancato riscontro nella cache, una richiesta di più messaggi viene serializzata in un prompt di ripristino invece di eliminare silenziosamente i messaggi precedenti.

Le impostazioni locali e il fuso orario utilizzano questa precedenza: richiedi il valore `claude_web`, il valore della connessione, il valore di runtime, quindi `en-US` per le impostazioni locali o `UTC` per il fuso orario (`open-sse/executors/claude-web/session.ts:218`).

### Strumenti e richieste di payload

Le richieste dirette trasformano solo gli strumenti di funzione OpenAI strutturalmente validi forniti dal chiamante. Non esiste un elenco di strumenti predefiniti statici fabbricati (`open-sse/executors/claude-web/payload.ts:102`).

Le richieste del browser acquisiscono invece la richiesta UI autenticata e conservano gli strumenti dell'account, gli stati degli strumenti e gli stili personalizzati. I campi UUID di conversazione, modello, ragionamento, prompt e messaggio preparati continuano a sovrascrivere la richiesta acquisita (`open-sse/executors/claude-web/browserTransport.ts:175`). I modelli del browser hanno come ambito un hash di account, organizzazione, cookie, impostazioni locali e fuso orario e scadono dopo 30 minuti (`open-sse/executors/claude-web/browserTransport.ts:11`, `open-sse/executors/claude-web/browserTransport.ts:158`). Quando una richiesta diretta non dispone di strumenti chiamante, può riutilizzare il modello con ambito; gli strumenti chiamanti espliciti hanno la precedenza (`open-sse/executors/claude-web/browserTransport.ts:214`).

### Selezione del trasporto

Il percorso predefinito è `sendClaudeWebDirect()`, che chiama `tlsFetchClaude()` con il profilo Chrome 146 configurato e il cookie fornito (`open-sse/services/claudeTlsClient.ts:23`). Non avvia un risolutore né produce un cookie sostitutivo.

Imposta `WEB_COOKIE_USE_BROWSER` su `1`, `true` o `on` per rendere l'adattatore browser con ambito account il trasporto principale. Impostare `OMNIROUTE_BROWSER_POOL` su uno degli stessi valori per consentire a una sfida Cloudflare 403 riconosciuta di ricorrere al trasporto diretto all'adattatore del browser (`open-sse/executors/claude-web.ts:195`). Altri errori HTTP non attivano tale fallback.

L'adattatore del browser mantiene i cookie all'interno dello stesso contesto Playwright in pool, utilizza la chiave hash con ambito descritta sopra e invia il completamento da tale contesto (`open-sse/executors/claude-web/browserTransport.ts:444`). Non esporta mai un cookie risolto dal browser nel client TLS diretto. I tentativi del browser richiedono un modello UI non scaduto associato allo stesso contesto Playwright effettivo (`open-sse/executors/claude-web/browserTransport.ts:467`). Le letture della risposta del browser vengono eseguite in modo incrementale nella pagina autenticata, rispettano l'annullamento della richiesta e annullano il corpo upstream non appena supera 16 MiB (`open-sse/executors/claude-web/browserTransport.ts:259`).

L'esecutore restituisce una proiezione di controllo redatta al logger delle richieste condivise: organizzazione, conversazione e messaggio UUIDs, testo del prompt, definizioni dello strumento, cookie e identificatori del dispositivo sono esclusi (`open-sse/executors/claude-web.ts:237`, `open-sse/executors/claude-web.ts:252`). Anche le eccezioni di trasporto restituiscono un errore di connessione generico anziché il messaggio generato.

### comportamento SSE

`createClaudeWebResponse()` gestisce il framing LF o CRLF e i campi `data:` multilinea. Mappa i delta di testo su `content`, i delta di pensiero su `reasoning_content` e gli eventi di metadati noti sull'estensione di risposta `claude_web`. Ogni evento di metadati viene proiettato attraverso la propria lista consentita del campo (`open-sse/executors/claude-web/stream.ts:37`). Anche i metadati della conversazione, del messaggio genitore, del messaggio dell'assistente e dell'operazione vengono restituiti nelle intestazioni `X-OmniRoute-Claude-Web-*` (`open-sse/executors/claude-web/stream.ts:364`).

Il parser non riesce a chiudersi in caso di JSON con formato errato, eventi `error` upstream, tipi di eventi sconosciuti, ordinamenti non validi, mancate corrispondenze dei blocchi di contenuto o EOF prima `message_stop`. L'output dello streaming emette un pezzo finale e uno `[DONE]`; l'output bufferizzato utilizza lo stesso parser. Il parser tratta immediatamente `message_stop` come terminale, cancella i dati upstream finali e propaga la cancellazione downstream al lettore upstream (`open-sse/executors/claude-web/stream.ts:461`, `open-sse/executors/claude-web/stream.ts:563`). Le linee SSE non terminate e gli eventi accumulati sono limitati a 1 MiB (`open-sse/executors/claude-web/stream.ts:17`, `open-sse/executors/claude-web/stream.ts:62`).

### File

| File                                                     | Scopo                                             |
| -------------------------------------------------------- | ------------------------------------------------- |
| `open-sse/config/providers/registry/claude/web/index.ts` | Registro del modello di provider statico          |
| `open-sse/executors/claude-web.ts`                       | Orchestrazione dell'esecutore                     |
| `open-sse/executors/claude-web/payload.ts`               | Trasformazione del carico utile e degli strumenti |
| `open-sse/executors/claude-web/session.ts`               | Attiva la cache dello stato e della trascrizione  |
| `open-sse/executors/claude-web/transport.ts`             | Adattatore per trasporto diretto                  |
| `open-sse/executors/claude-web/browserTransport.ts`      | Adattatore browser con ambito account             |
| `open-sse/executors/claude-web/stream.ts`                | Traduzione SSE rigorosa                           |
| `open-sse/services/claudeTlsClient.ts`                   | Trasporto TLS nativo                              |
| `open-sse/services/browserPool.ts`                       | Contesti Playwright raggruppati                   |

### Test

Esegui la suite Web deterministica Claude senza credenziali reali:

```powershell
node --import tsx/esm --test tests/unit/claude-web-auto-refresh.test.ts tests/unit/claude-web-browser-transport.test.ts tests/unit/claude-web-executor-split.test.ts tests/unit/claude-web-live-alignment.test.ts tests/unit/claude-web-payload-runtime.test.ts tests/unit/claude-web-session.test.ts tests/unit/claude-web-sonnet5-registry-6209.test.ts tests/unit/claude-web-stream.test.ts tests/unit/claude-web-transport.test.ts tests/unit/claude-web.test.ts tests/unit/issue-6662-repro.test.ts
```

I casi dipendenti dal drammaturgo in `tests/unit/claude-web-auto-refresh.test.ts` vengono esplicitamente saltati. Questo repository attualmente non definisce uno script di test live Claude Web con credenziali, quindi i casi saltati non sono a prova di runtime.

### Impostare

1. Avvia OmniRoute con `npm run dev` o un'installazione integrata.
2. Apri Dashboard → Provider → Aggiungi provider.
3. Seleziona la categoria Cookie Web e Claude Web.
4. Incolla l'intestazione completa del cookie copiata da una richiesta `claude.ai` autenticata.
