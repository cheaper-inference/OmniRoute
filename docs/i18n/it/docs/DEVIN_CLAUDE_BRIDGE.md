# Devin Claude Bridge (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../DEVIN_CLAUDE_BRIDGE.md) · 🇪🇹 [am](../../am/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇸🇦 [ar](../../ar/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇦🇿 [az](../../az/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇧🇬 [bg](../../bg/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇧🇩 [bn](../../bn/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇧🇦 [bs](../../bs/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇨🇿 [cs](../../cs/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇩🇰 [da](../../da/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇩🇪 [de](../../de/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇬🇷 [el](../../el/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇪🇸 [es](../../es/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇪🇪 [et](../../et/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇷 [fa](../../fa/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇫🇮 [fi](../../fi/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇫🇷 [fr](../../fr/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇪 [ga](../../ga/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [gu](../../gu/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇳🇬 [ha](../../ha/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇱 [he](../../he/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [hi](../../hi/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇭🇷 [hr](../../hr/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇭🇺 [hu](../../hu/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇦🇲 [hy](../../hy/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇩 [id](../../id/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇳🇬 [ig](../../ig/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇯🇵 [ja](../../ja/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇬🇪 [ka](../../ka/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇰🇭 [km](../../km/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [kn](../../kn/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇰🇷 [ko](../../ko/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇱🇹 [lt](../../lt/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇱🇻 [lv](../../lv/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [ml](../../ml/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [mr](../../mr/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇲🇾 [ms](../../ms/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇲🇹 [mt](../../mt/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇲🇲 [my](../../my/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇳🇵 [ne](../../ne/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇳🇱 [nl](../../nl/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇳🇴 [no](../../no/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [or](../../or/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [pa](../../pa/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇵🇭 [phi](../../phi/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇵🇱 [pl](../../pl/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇵🇹 [pt](../../pt/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇷🇴 [ro](../../ro/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇷🇺 [ru](../../ru/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇱🇰 [si](../../si/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇸🇰 [sk](../../sk/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇸🇮 [sl](../../sl/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇷🇸 [sr](../../sr/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇸🇪 [sv](../../sv/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇰🇪 [sw](../../sw/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [ta](../../ta/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇮🇳 [te](../../te/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇹🇭 [th](../../th/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇹🇷 [tr](../../tr/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇵🇰 [ur](../../ur/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇺🇿 [uz](../../uz/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇻🇳 [vi](../../vi/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇳🇬 [yo](../../yo/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVIN_CLAUDE_BRIDGE.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVIN_CLAUDE_BRIDGE.md)

---

`devin-cli-agentic` consente al vero runtime del codice Claude di utilizzare l'endpoint locale dei messaggi Anthropic di OmniRoute mentre il Devin CLI ufficiale fornisce risposte del modello su ACP stdio. Non modifica i provider Anthropic, Claude OAuth, Claude Web o `devin-cli` esistenti.

Per le chiamate agli strumenti di proprietà del cliente, instradare tramite `devin-cli-agentic` (alias `dva`), il fornitore compatibile con gli strumenti in formato Claude. L'esecutore legacy `devin-cli` (`dv`) ACP è di solo testo: esegue il riepilogo no-tools di Devin e non può restituire chiamate agli strumenti. I metadati del suo modello sono contrassegnati di conseguenza in modo che il routing combinato richiesto dallo strumento lo eviti.

> **Stato attuale: Claude bloccato Codice `2.1.337` e Devin CLI `3000.16.16`; convalida offline e live registrata l'ultima volta su `2.1.220`.** Il pin `2.1.220` ha completato tre scenari isolati tramite Devin CLI `3000.2.17` e il modello `swe-1-7-lightning`; l'esecuzione live finale ha dimostrato le svolte `Read`, `Edit` e `Bash` di proprietà del cliente, risultati `npm test` positivi, scoperta di comandi e competenze del progetto, routing solo Devin e uscita Claude zero. I pin sono stati quindi sollevati a `2.1.258` e successivamente a `2.1.337` con Devin CLI `3000.16.16` e Node `26.15.1`. La precedente convalida locale sull'immagine di base bloccata (linux/arm64) copriva i livelli di installazione dello strumento, il checksum dell'archivio Devin, `claude --version` / `devin --version` e `compose config`; la convalida sul nodo `26.15.1` è ancora in sospeso. Lo scenario simulato offline e la suite di tre scenari live non sono stati rieseguiti da `2.1.220`. Eseguirli nuovamente (vedere "Aggiornamento degli strumenti bloccati") prima di fare affidamento sul bridge con questi pin.

## Architettura

```text
Claude Code 2.1.337 (isolated non-root Linux container)
  -> http://omniroute:20128/v1/messages
  -> devin-cli-agentic (Claude-format, no-auth provider)
  -> devin acp --agent-type summarizer (official ACP stdio, no Devin tools)
  -> Devin account in the dedicated devin-auth volume
```

L'agente ACP predefinito di CLI ufficiale può eseguire i propri strumenti, quindi questo bridge non lo utilizza. Avvia l'agente `summarizer` ACP fisso, la cui modalità CLI ufficiale non dispone di strumenti, e inquadra la richiesta Anthropic serializzata come traccia di esecuzione. Quando è necessaria un'altra azione di proprietà di Claude, la risposta deve contenere esattamente una busta dello strumento client. Qualsiasi ACP `tool_call` o `tool_call_update` viene rifiutato prima che una risposta possa essere segnalata come riuscita.

Il serializzatore in `open-sse/executors/devin-agentic/serializer.ts` preserva `system`, `text`, `tool_use`, `tool_result`, `thinking`, `redacted_thinking`, `tool_choice` e gli strumenti forniti da Claude Code. Immagini e blocchi sconosciuti falliscono esplicitamente. I risultati degli strumenti di grandi dimensioni utilizzano un indicatore di troncamento visibile.

Il parser accetta un inviluppo `<tool>{...}</tool>` autonomo per turno del modello. Controlla il nome rispetto all'elenco degli strumenti della richiesta, convalida gli argomenti rispetto allo schema JSON di quello strumento, rifiuta narrative/actions misto e consente una riparazione limitata. Claude Code esegue quindi il risultante Anthropic `tool_use` localmente e invia `tool_result` indietro tramite OmniRoute.

## Routing automatico

Il provider è idoneo per i pool di candidati `auto/*` di OmniRoute quando non è bloccato.
L'idoneità come candidato non ne garantisce la selezione: la strategia di routing della combinazione (ad esempio,
l'ultima configurazione nota come funzionante) potrebbe preferire un altro provider. Utilizzare `dva/<model>` o una combinazione che dia priorità a Devin quando
è necessario che ogni richiesta venga instradata tramite Devin.

## Isolamento e modello delle minacce

L'installazione, l'account e la configurazione di Claude sull'host non rientrano nell'ambito e sono considerati
inaccessibili. I servizi Compose:

- vengono eseguiti con UID/GID `10001:10001`, con un file system radice di sola lettura, capability rimosse e
  `no-new-privileges`;
- utilizzano una directory `/home/bridge` privata, un volume dedicato per la configurazione di Claude, dati OmniRoute isolati
  e un volume `devin-auth` separato;
- montano esclusivamente workspace/prove `.sandbox` usa e getta;
- non montano la home dell'host, Keychain, credenziali SSH o cloud, né il socket Docker;
- costruiscono ambienti espliciti e rimuovono le variabili API/OAuth/di routing di Anthropic;
- indirizzano l'inferenza di Claude Code esclusivamente a `http://omniroute:20128` con una chiave solo locale.

Il profilo offline utilizza una rete interna. Nel profilo live, OmniRoute raggiunge gli
endpoint ufficiali di Devin esclusivamente tramite `network-guard`; le destinazioni non correlate vengono bloccate.
Claude Code dispone di una protezione in uscita separata che blocca tutto e può raggiungere esclusivamente il servizio OmniRoute
locale tramite `NO_PROXY`. I file di audit delle protezioni vengono montati esclusivamente dal rispettivo processo di protezione. Gli
script verificano proprietà, modalità, conteggio dei collegamenti e ogni decisione prima di esportare
prove prive di token.

Esegui in modo indipendente la verifica dell'isolamento:

```bash
./scripts/devin-bridge/verify-anthropic-isolation
```

Questa verifica convalida la topologia, i mount denominati, le impostazioni non-root/di sola lettura, il routing locale esplicito,
l'assenza di variabili d'ambiente sensibili, l'assenza del socket Docker, l'accesso bloccato a
`api.anthropic.com` e `claude.ai`, la selezione esclusiva del provider Devin e l'errore esplicito quando
il backend ACP non è disponibile.

## Configurazione iniziale e utilizzo normale

Crea l'immagine con versioni bloccate:

```bash
./scripts/devin-bridge/build
```

Autentica esclusivamente il volume Devin isolato:

```bash
ENABLE_LIVE_DEVIN_TESTS=1 ./scripts/devin-bridge/login-devin
```

Il comando di accesso utilizza il flusso ufficiale con token manuale, destinato agli ambienti
remoti/containerizzati. Il valore viene immesso direttamente nel prompt della CLI; non viene passato come
argomento di processo, scritto su Git o copiato dall'host.

Avvia il runtime isolato di Claude Code:

```bash
./scripts/devin-bridge/launch
```

`launch` ricontrolla l'isolamento, l'autenticazione Devin e l'individuazione dei modelli prima di avviare
Claude Code nel container. Non esegue mai l'eseguibile Claude dell'host. Gli alias dei modelli possono essere
impostati in `.env.devin-bridge`; ogni valore configurato deve mantenere il prefisso
`devin-cli-agentic/`.

## Comandi di convalida

Il percorso offline riproducibile non richiede alcun account Devin e non dispone di Internet durante l'esecuzione:

```bash
./scripts/devin-bridge/test-unit
./scripts/devin-bridge/test-contract
./scripts/devin-bridge/test-e2e-mock
./scripts/devin-bridge/verify-anthropic-isolation
```

Il percorso live autenticato e facoltativo è:

```bash
ENABLE_LIVE_DEVIN_TESTS=1 ./scripts/devin-bridge/test-live-devin
```

Il runner live attende tra gli scenari per evitare di aprire sessioni ACP in rapida successione e
convalida gli eventi strutturati del flusso di Claude anziché fidarsi di dichiarazioni testuali. I suoi tre
scenari dimostrano:

1. letture dirette del progetto e analisi dei difetti;
2. un vero `Edit`, un `Bash` `npm test` gestito dal client e un risultato terminale;
3. `/bridge-check` insieme all'individuazione di `bridge-proof`, letture del progetto, un altro
   `npm test` gestito dal client completato con successo e il completamento senza attività in sospeso.

Il controllo finale verifica inoltre l'audit di rete di Devin e richiede che l'audit del traffico in uscita di Claude
rimanga vuoto.

## Aggiornamento degli strumenti con versione fissata

L'immagine fissa le versioni di Node, Claude Code e Devin CLI in
`docker/devin-bridge/Dockerfile`. Per aggiornarle:

1. modificare le versioni esplicite;
2. sostituire entrambi i checksum degli archivi Devin specifici per architettura con i valori dell'artefatto
   ufficiale;
3. ricostruire ed eseguire tutti i comandi di convalida offline;
4. confermare le versioni all'interno dell'immagine;
5. rieseguire la suite live autenticata con tre scenari.

Non installare globalmente nessuna delle due CLI sull'host e non sostituire la verifica del checksum con un
download non verificato.

## Diagnosi e pulizia

- `docker compose -f docker/devin-bridge/compose.yml --profile offline logs omniroute`
  mostra il routing locale e gli errori sanitizzati dell'esecutore.
- `.sandbox/evidence/mock-acp.jsonl` registra le azioni ACP simulate e deterministiche.
- `.sandbox/evidence/claude-stream.jsonl` registra l'esecuzione offline reale di Claude Code.
- `.sandbox/evidence/live-*.jsonl` registra i tre flussi live convalidati.
- `.sandbox/evidence/egress.jsonl` e `.sandbox/evidence/claude-egress.jsonl` sono copie convalidate,
  prive di token, degli audit del sistema di protezione.

Arrestare i container e le reti di proprietà del bridge, preservando i volumi di accesso/configurazione:

```bash
./scripts/devin-bridge/clean
```

Rimuovere l'intero ambiente di proprietà del bridge, inclusi i volumi denominati:

```bash
./scripts/devin-bridge/clean --all
```

## Limiti

- Il bridge si basa sul ruolo `summarizer` fisso no-tools perché Devin CLI (selezionato su `3000.2.17`) non espone un agente ACP neutro no-tools. L'adattatore compensa le risposte intermedie sotto forma di riepilogo, ma una riparazione limitata può comunque fallire esplicitamente.
- Le chiamate ACP in tempo reale possono restituire risposte `502`/`504` transitorie. Gli scenari degli spazi di cablaggio; il fallimento persistente rimane chiuso e non seleziona mai un altro provider.
- Il contesto ACP viene ricostruito da ogni richiesta Anthropic ; non c'è affinità process/session.
- È supportata una chiamata allo strumento per risposta del modello; le chiamate parallele vengono rifiutate.
- Le immagini sono esplicitamente non supportate. La visione, la capacità di pensare, i controlli dello sforzo e una finestra di contesto di 1 milione non sono pubblicizzati.
- SSE utilizza eventi del ciclo di vita Anthropic validi ma viene emesso dopo la raccolta del turno ACP limitato; I blocchi ACP non vengono inoltrati in modo incrementale.
