# ACP registry and registered CLI launchers (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute separa **rilevamento delle CLI**, **Agent Client Protocol nativo** e
**adattatori stdio legacy**. Il rilevamento di un binario installato non ne dimostra
l'autenticazione, la compatibilità con i modelli o la capacità di gestire un prompt.

La dashboard utilizza `GET /api/acp/agents` e `POST /api/acp/agents` per l'inventario
e la registrazione di agenti personalizzati. Si tratta di route di gestione esclusivamente
locali, non di un'API pubblica per avviare processi o inviare prompt. L'`AcpManager`
interno non diventa automaticamente un fallback del provider HTTP.

## Contratti registrati

`config/cli-tools-manifest.json` è la fonte della verità per i binari di avvio, gli argomenti e le modalità di backend integrati. Il registro deriva le sue definizioni da quel manifest. Il rilevamento viene memorizzato nella cache per 60 secondi.

- `acp`: il contratto Gemini lancia `gemini --acp`. La voce separata Antigravity CLI (`agy`) analizza `agy --version` e lancia `agy acp`. Entrambi utilizzano ACP JSON-RPC delimitato da nuova riga tramite TypeScript SDK ufficiale.
- `stdio-adapter`: altri contratti registrati mantengono l'adattatore legacy newline-input, stdout-output. Un periodo di inattività dell'uscita di due secondi termina la sua risposta. Questo adattatore lo fa** non** certificare il supporto ACP nativo per tali CLIs.

Consulta la documentazione ufficiale del lancio di [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) e [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Il client utilizza [ACP SDK ufficiale](https://github.com/agentclientprotocol/typescript-sdk) per l'inizializzazione, la creazione di sessioni, le richieste di prompt, le notifiche e l'annullamento.

Le definizioni dell'agente personalizzato rimangono contratti di lancio controllati dall'amministratore. La registrazione di un file binario e di argomenti garantisce all'elaborazione i privilegi di esecuzione locale dell'utente del server; la registrazione non è una sandbox. I controlli di versione accettano solo l'eseguibile registrato e un flag di versione riconosciuto.

## Lancio interno API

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

`spawn(agentId, options)` risolve l'eseguibile e gli argomenti dalla definizione registrata e accetta `cwd` e `env` come opzioni di avvio. Il codice dell'applicazione attendibile può passare un terzo argomento separato con `httpMcpServers` e un callback di aggiornamento dello strumento per una sessione nativa. La concessione predefinita è vuota. L'agente deve pubblicizzare il supporto HTTP MCP prima di ricevere qualsiasi descrittore del server in `session/new`. Il gestore acquisisce la concessione all'avvio e utilizza gli stessi valori per la creazione della sessione. Il lancio di Antigravity utilizza `--process-per-session` per tale sovvenzione.

Il bambino eredita lo stesso sistema operativo, terminale, impostazioni locali e lista consentita dei certificati dei lanciatori CLI. I segreti Server/provider non vengono copiati dall'ambiente principale. Le credenziali necessarie allo CLI scelto devono essere passate esplicitamente o fornite tramite l'autenticazione locale di CLI. Il bambino ha ancora le autorizzazioni del filesystem dell'utente locale e può leggere la propria configurazione.

## Ciclo di vita nativo e limiti

1. Genera il binario registrato, inizializza ACP e crea una sessione radicata nella directory di lavoro selezionata. L'inizializzazione ha un limite di dieci secondi.
2. Invia un messaggio e raccogli notifiche di testo solo per quella sessione. `sendPromptResult` restituisce il testo catturato e il motivo riportato nella risposta nativa RPC del prompt. `sendPrompt` restituisce il testo per entrambi i backend.
3. Utilizzare una scadenza immediata, inclusa qualsiasi inizializzazione non completata; il valore predefinito è 120 secondi. Le richieste simultanee nello stesso processo vengono rifiutate.
4. Al timeout nativo, prova `session/cancel` e termina il processo. Una finestra delimitata di 100 ms consente alla notifica di scaricarsi prima della terminazione.
5. Chiudi lo stato di trasporto e rimuovi la sessione quando l'inizializzazione fallisce, la connessione si chiude, il processo termina o il chiamante lo termina.

Le richieste di autorizzazione dello strumento vengono negate. Non vengono pubblicizzate funzionalità di file system o client terminale. Queste restrizioni non eseguono il sandboxing del binario figlio stesso né sostituiscono le impostazioni di autorizzazione di CLI.

Sia il testo nativo che quello legacy stdout/stderr conservano al massimo 1 MiB di caratteri, mantenendo l'output più recente con un avviso di troncamento. Un singolo wireframe nativo è limitato a 2 MiB di byte prima dell'analisi SDK. I buffer vengono reimpostati in base al prompt.

`kill(sessionId)` invia SIGTERM, quindi SIGKILL dopo cinque secondi se il processo non è terminato. I timeout dei prompt legacy rilasciano ascoltatori e timer ma lasciano la sessione disponibile per un altro prompt; i chiamanti rimangono responsabili di `kill()` o `killAll()` al termine.

## Eventi e sopralluoghi

Il manager emette `stdout`, `stderr` e `exit`, ciascuno con `sessionId`. `sessionError` segnala un errore di trasporto disinfettato. L'evento `error` di compatibilità viene emesso solo quando ha un sottoscrittore, quindi un binario mancante non può causare un errore EventEmitter non gestito.

La richiamata di aggiornamento dello strumento facoltativo osserva le notifiche `tool_call` e `tool_call_update` per il turno corrente della sessione di origine. Ogni aggiornamento porta la chiamata dello strumento ID e può includere dati sui risultati o sugli errori. L'operatore esegue la chiamata dello strumento e ne riceve direttamente il risultato. Tratta tutti i payload osservati come dati non attendibili.

- `getSession(sessionId)` restituisce una sessione gestita o `undefined`.
- `getActiveSessions()` esclude sessioni interrotte o in arresto.
- `sendInput(sessionId, input)` è disponibile solo per un adattatore legacy live; ACP nativo rifiuta l'input non elaborato per proteggere il flusso JSON-RPC.
- `killAll()` termina ogni sessione gestita da quell'istanza.

## Limiti della convalida

Le fixture deterministiche coprono l'handshake nativo, l'output testuale, le
autorizzazioni negate, l'annullamento, i prompt simultanei, l'inizializzazione non
riuscita, l'uscita del processo, i limiti dell'output e l'isolamento dei segreti.
Le regressioni esistenti relative a buffer/listener legacy rimangono coperte.
Questi test non dimostrano un accesso Gemini attivo né un'inferenza riuscita del
provider; tali verifiche richiedono uno smoke test autorizzato separatamente
nell'ambiente di destinazione.

## Documentazione correlata

- [Protocolli degli agenti](./AGENT_PROTOCOLS_GUIDE.md)
- [Contratti di avvio delle CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Strumenti CLI](../reference/CLI-TOOLS.md)
- [Server A2A](./A2A-SERVER.md)
- [Agenti cloud](./CLOUD_AGENT.md)
