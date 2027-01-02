# AgentBridge (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge è il proxy MITM (Man-in-the-Middle) di OmniRoute. Intercetta il traffico HTTPS dagli agenti IDE AI, lo registra nell'ispettore traffico e invia le richieste che hanno una mappatura del modello attraverso il motore di routing di OmniRoute. La mappatura del modello funziona per Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code e Open Code. Per Kiro, AgentBridge intercetta solo `api.anthropic.com`, non gli host pubblicati da Kiro. Cursor e Zed vengono solo catturati e Trae è ancora sotto indagine. §4 contiene i dettagli per ciascun agente.

**Posizione del dashboard:** `/dashboard/tools/agent-bridge`** Gruppo della barra laterale:** Strumenti (dopo gli agenti cloud)** Vedi anche:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — monitora tutto il traffico intercettato in tempo reale; `docs/security/MITM-TPROXY-DECRYPT.md` (git; non compilato in `/docs`) — la modalità di acquisizione con decrittografia trasparente Linux TPROXY guidata dalla rotta `/api/tools/agent-bridge/tproxy`.

---

## §1 Panoramica

### Cos'è AgentBridge?

Quando un agente IDE (ad esempio GitHub Copilot, Cursor, Claude Code) effettua una chiamata API, si connette direttamente al provider AI upstream (OpenAI, Anthropic, ecc.). AgentBridge intercetta tale connessione in modo trasparente a livello TLS — senza richiedere alcuna modifica alla configurazione dell'agente. Una richiesta il cui modello ha una mappatura salvata va a OmniRoute; qualsiasi altra richiesta continua invariata al fornitore originale.

Ciò significa che puoi:

- **Reindirizzare un agente a un altro fornitore** (per gli agenti che supportano la mappatura, vedere §4): Copilot richiede un modello OpenAI ? Invialo a Anthropic Claude, Gemini o a uno qualsiasi dei 590 fornitori di OmniRoute.
- **Applicare mappature del modello** : `gemini-3-flash` → `claude-sonnet-4.7`, senza cambiare l'agente.
- **Osserva tutto il traffico degli agenti** : ogni richiesta intercettata viene pubblicata [all'ispettore del traffico](./TRAFFIC_INSPECTOR.md).
- **Applicare la resilienza OmniRoute** : il routing combinato, gli interruttori automatici, i fallback e il monitoraggio dei costi funzionano anche per le richieste mappate.

### Posizionamento rispetto al mercato

| Caratteristica           | 9router | anti-api | llm-interceptor | **OmniRoute AgentBridge** |
| ------------------------ | :-----: | :------: | :-------------: | :-----------------------: |
| Antigravity              |    ✓    |    ✓     |        —        |             ✓             |
| GitHub Copilot           |    ✓    |    ✓     |        —        |             ✓             |
| Kiro (AWS)               |    ✓    |    ✓     |        —        |    Limitato (vedi §4)     |
| OpenAI Codex             |    —    |    ✓     |        —        |             ✓             |
| Cursor IDE               |    ✓    |    ✓     |        —        |       Solo cattura        |
| Zed Industrie            |    —    |    ✓     |        —        |       Solo cattura        |
| Claude Code              |    —    |    —     |        ✓        |             ✓             |
| Apri codice              |    —    |    —     |        ✓        |             ✓             |
| Trae                     |    —    |    —     |        —        |     🔍 Investigativo      |
| Cruscotto UI             |    ✓    |    ✗     |        ✗        |             ✓             |
| Ispettore del traffico   |    ✗    |    ✗     |        ✓        |             ✓             |
| OmniRoute instradamento  |    ✗    |    ✗     |        ✗        |             ✓             |
| Mappatura del modello UI |    ✗    |    ✗     |        ✗        |             ✓             |
| Elenco esclusi           |    ✗    |    ✗     |        ✓        |             ✓             |
| A monte CA cert          |    ✗    |    ✗     |        ✓        |             ✓             |

---

## §2 Architettura

### 2.1 Panoramica dei componenti

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### Server MITM (`src/mitm/server.cjs`)

Il server MITM principale viene eseguito come processo figlio Node.js CJS (per evitare di riscrivere la codebase CJS esistente). Esso:

- Ascolta sulla porta 443 (richiede privilegio o `authbind`/`setcap`)
- Riceve tunnel CONNECT da OS (tramite reindirizzamento `/etc/hosts` DNS )
- Genera certificati TLS per-SNI firmati da AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Risolve l'agente di destinazione in base all'intestazione Host tramite il registro `targets/index.ts`
- Invia al livello del gestore TypeScript tramite HTTP a `http://127.0.0.1:20128`

`TARGET_HOSTS` viene caricato da `DATA_DIR/mitm/targets.json` (scritto da `targets/index.ts` all'avvio), consentendo aggiornamenti dinamici senza riavviare il server CJS.

> **Modello Root-CA (#6684).** La descrizione per-SNI-cert-signed-by-a-CA sopra è il modello CA root persistente aggiunto in #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, riutilizzando la crittografia CA/leaf già provata per TPROXY in `src/mitm/tproxy/dynamicCert.ts`) — sostituisce la vecchia singola foglia statica autofirmata (`src/mitm/cert/generate.ts`, ancora limitata solo agli host antigravità) indicata da una coppia `server.crt`/`server.key` nuda sul disco.** Comportamento migratorio** : una nuova installazione (nessuna `server.crt` precedente) ottiene automaticamente il modello root-CA; un'installazione che già considera affidabile la vecchia foglia statica continua a utilizzarla finché l'operatore non imposta `MITM_ROOT_CA_ENABLED=true` e riavvia il bridge (`src/mitm/cert/migration.ts` è la pura funzione decisionale — uno MITM CA affidabile che può firmare una foglia per** Qualunque** host è materialmente più potente della vecchia foglia con SAN fisso, quindi lo switch non è mai silenzioso per un'installazione già attendibile). Il certificato CA si installa nello stesso slot `omniroute-mitm.crt` trust-store utilizzato dal vecchio leaf (`cert/install.ts::installCaCert`) — non è necessaria la pulizia del dual-trust.

### 2.3 Base del gestore (`src/mitm/handlers/base.ts`)

Tutti i gestori degli agenti estendono `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Ogni gestore chiama `hookBufferStart()` prima dell'inoltro e `hookBufferUpdate()` una volta completato. Questi inseriscono le voci `InterceptedRequest` in `globalTrafficBuffer` (vedi [Ispettore Traffico](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registro dei bersagli (`src/mitm/targets/`)

Ogni agente ha un file di destinazione dichiarativo:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

Il registro (`targets/index.ts`) esporta `ALL_TARGETS` ed emette `DATA_DIR/mitm/targets.json` all'avvio.

### 2.5 Elenco passthrough e bypass (`src/mitm/passthrough.ts`)

**Elenco esclusi** (selezionato per primo, con precedenza sulla corrispondenza target):

- Modelli predefiniti: host bancari, `.gov.`, fornitori OAuth/SSO (Okta, Auth0), ecc.
- Modelli utente: memorizzati nella tabella DB `agent_bridge_bypass`
- Gli host bypassati ricevono un tunnel TCP trasparente — TLS is** mai decifrato**

**Impostazione predefinita pass-through** (nessuna corrispondenza target e non in bypass):

- Riceve anche un tunnel TCP e le connessioni — non vengono mai interrotte
- Impedisce a AgentBridge di interrompere il traffico HTTPS generale del sistema

Precedenza di instradamento:

```
bypass list → target match → passthrough
```

### 2.6 A monte CA certificato (`src/mitm/upstreamTrust.ts`)

Per ambienti di rete aziendale con CA personalizzato:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Se impostato, configura il dispatcher globale di `undici` con il certificato CA aggiuntivo, consentendo AgentBridge di raggiungere i fornitori upstream tramite proxy di terminazione TLS aziendali.

### 2.7 Mascheramento segreto (`src/mitm/maskSecrets.ts`)

Lo scanner indipendente per camera bianca viene applicato ai corpi delle richieste e alle intestazioni delle credenziali** Prima** entrano nel buffer di Traffic Inspector o in qualsiasi registro. Esegue un unico passaggio lineare:

- Token con prefisso `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- RFC 6750 credenziali `Authorization: Bearer <token>`, con precedenza dell'intero token
- Gettoni generici lunghi e opachi (≥ 40 caratteri), comprese le forme punteggiate e imbottite

`sanitizeHeaders()` mantiene i nomi in minuscolo, unisce i valori dell'array in modo deterministico, elimina la lista negata hop-by-hop/framing condivisa (inclusa l'autenticazione proxy), oscura completamente `cookie` e `set-cookie` e delega i valori delle credenziali allo scanner.

---

## §3 Configurazione

### 3.1 Start/stop il server MITM

Utilizza la scheda server AgentBridge su `/dashboard/tools/agent-bridge`:

| Azione                 | Descrizione                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Avvia Server           | Genera `src/mitm/server.cjs` sulla porta 443. Con il modello root-CA crea `ca.crt` al primo avvio e si fida del certificato attivo quando è disponibile una password sudo                                                                                                                                                                                                                                                         |
| Arresta il server      | Arresta con garbo il processo figlio                                                                                                                                                                                                                                                                                                                                                                                              |
| Riavvia il server      | Interrompi + start (rileva le modifiche al target e un certificato rigenerato)                                                                                                                                                                                                                                                                                                                                                    |
| Certificato di fiducia | Installa il certificato attivo nel trust store OS : `DATA_DIR/mitm/ca.crt` nel modello CA root, `DATA_DIR/mitm/server.crt` in un'installazione foglia legacy                                                                                                                                                                                                                                                                      |
| Scarica il certificato | Scarica il certificato attivo per l'installazione manuale (`omniroute-mitm-ca.crt` = `ca.crt` o `omniroute-mitm.crt` = `server.crt` su un'installazione foglia legacy)                                                                                                                                                                                                                                                            |
| Rigenera certificato   | Non cambia mai il modello del certificato. Installazione legacy-leaf: conia un nuovo `server.crt`/`server.key` (riavvia il server per servirlo). Modello Root-CA: ruota `ca.crt`/`ca.key`, rifiutata mentre il server è in esecuzione; un vecchio CA attendibile viene prima non attendibile (richiede la password sudo) oppure la rotazione viene interrotta. Successivamente i clienti dovranno fidarsi nuovamente del nuovo CA |

### 3.2 Fidati del certificato

Il certificato AgentBridge CA deve essere considerato attendibile da OS prima che IDEs accetti la connessione MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (Portachiavi):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Oppure utilizza il pulsante "Certificato di attendibilità" nella dashboard (esegue il comando appropriato per il tuo OS, con il prompt sudo se necessario).

#### IDEs basato su elettroni ignora il trust store OS (`NODE_EXTRA_CA_CERTS`)

Alcuni IDEs — in particolare**Antigravity IDE** e altre app Electron / VS derivate dal codice — raggruppano il proprio runtime Node.js che** non consulta il trust store OS** per l'uscita `fetch` /HTTPS. Affidarsi a CA a livello OS/NSS è sufficiente per il nativo di IDE** back-end** (ad esempio, un server di lingua Go che utilizza il bundle OS CA. È stato segnalato che quello in Antigravity 2.25.0 su macOS rifiuta un CA affidabile per il sistema operativo, vedere Limitazioni note in §5), ma il** frontend Electron** fallirà comunque TLS — emerge quando l'app viene _disconnessa_ o mostra un _"errore di connessione"_ anche se il registro MITM mostra le chiamate bootstrap del backend che restituiscono `200`. Sono necessari due passaggi ed entrambi contano:

1. Puntare esplicitamente il runtime su CA :

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Avvia IDE da quella shell.** Avviandolo dall'icona del desktop / Dock / menu Start lo fa** non** eredita le esportazioni della shell e `~/.config/environment.d/*.conf` si applica solo dopo un nuovo accesso grafico. Uscire completamente dal blocco singleton di IDE per primo — Electron significa che un secondo avvio si concentra solo sul processo esistente e il nuovo ambiente viene ignorato.

Il passaggio + NSS di attendibilità del sistema operativo riportato sopra rimane necessario (lo stack di rete Chromium utilizzato da alcuni flussi di autenticazione legge l'archivio NSS per utente e dispone dei propri pin statici per `*.googleapis.com` che uno CA attendibile localmente sovrascrive). `NODE_EXTRA_CA_CERTS` copre il percorso del nodo `fetch` sopra di esso.

### 3.3 DNS instradamento

Per ogni agente che desideri intercettare, i relativi host API devono risolversi in `127.0.0.1`. AgentBridge gestisce automaticamente le voci `/etc/hosts` quando si attiva/disattiva DNS per un agente nella configurazione guidata.

Esempi di voci `/etc/hosts` per GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mappatura del modello

Utilizza la tabella di mappatura del modello in ciascuna scheda agente per definire le mappature di destinazione → di origine:

| Modello di origine (nativo dell'agente) | Modello target (OmniRoute) |
| --------------------------------------- | -------------------------- |
| `gpt-4o`                                | `claude-sonnet-4.7`        |
| `*` (carattere jolly)                   | `claude-haiku-4.7`         |

Il carattere jolly `*` mappa qualsiasi modello non riconosciuto sulla destinazione specificata. Persistito nella tabella `agent_bridge_mappings`.

Il proxy applica le mappature solo ai percorsi elencati in `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), rispetto a percorsi interi. Antigravity è l'eccezione: qualsiasi percorso che contiene corrispondenze `:generateContent` o `:streamGenerateContent`. Qualsiasi altra richiesta va al fornitore dell'agente senza modifiche. Gli agenti hanno segnato** Solo cattura** al §4 non hanno tale percorso: le loro richieste compaiono nell'ispettore del traffico, ma la mappatura non ha alcun effetto su di loro.

Per Antigravity, una mappatura salvata qui ha la precedenza su quella memorizzata nella code page CLI o nella sincronizzazione del modello per lo stesso modello e una `*` salvata qui su qualsiasi delle altre. Il ragionamento impostato nella pagina CLI Code resta valido, finché le mappature della carta Antigravity non vengono nuovamente salvate.

> **Suggerimento — scopri il vero modello dell'agente IDs.** Uno IDE può inviare nomi di modelli che differiscono dalle etichette UI e che cambiano tra le versioni principali. Per esempio**Antigravity 2** invia `gemini-3.1-pro-low`, `gemini-pro-agent` e `gemini-3.1-flash-lite` via cavo — non `gemini-2.5-pro` mostrato nei documenti precedenti. Invia una chat senza mappatura corrispondente: MITM registra l'esatto `model:` in arrivo e passa la richiesta. Mappa quel valore letterale, quindi la richiesta successiva viene intercettata e instradata al tuo target.

### 3.5 Avviso sui rischi

AgentBridge intercetta le credenziali (token OAuth, chiavi API ) che IDE utilizza per autenticarsi con i fornitori upstream. Questi sono** mascherato prima della registrazione** (vedi §2.7) ma sono visibili al livello MITM di OmniRoute. Alla prima attivazione di ogni agente viene visualizzata una modale di avviso di rischio non ammissibile.

### 3.6 Manutenzione e diagnostica

La dashboard espone a** Manutenzione e diagnostica** carta (`AgentBridgeMaintenanceCard`, in `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) che fa emergere rotte operative MITM che in precedenza non avevano UI. Il suo sottotitolo: _"Testa automaticamente la pipeline di acquisizione, annulla lo stato rimanente del sistema e sposta la configurazione tra macchine."_ Gli aiutanti del client della scheda vivono in `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Pulsante                   | Itinerario                             | Cosa fa                                                                                                                                                                                                           |
| -------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnosticare**          | `GET /api/tools/agent-bridge/diagnose` | Esegue il test automatico della pipeline di acquisizione e mostra un report per controllo (suggerimento di correzione ✓/✗ + ).                                                                                    |
| **Riparazione**            | `POST /api/tools/agent-bridge/repair`  | Annulla lo stato di sistema MITM orfano (voci di spoofing DNS, root CA, proxy di sistema) lasciato indietro da un arresto anomalo o SIGKILL. — idempotente segnala "Niente da riparare" quando lo stato è pulito. |
| **Rimuovi CA**             | `DELETE /api/tools/agent-bridge/cert`  | Non attendibile e rimuove la radice MITM CA dall'archivio attendibilità OS (esplicito, idempotente). Visualizzato solo quando CA è attualmente attendibile; richiede un comando in linea "Rimuovi CA?" conferma.  |
| **Esporta configurazione** | `GET /api/tools/agent-bridge/config`   | Scarica la configurazione portatile JSON (vedere §3.7).                                                                                                                                                           |
| **Importa configurazione** | `POST /api/tools/agent-bridge/config`  | Carica una configurazione JSON precedentemente esportata (vedi §3.7).                                                                                                                                             |

Ogni carta agente ha anche la sua** Ripristina impostazione predefinita** pulsante (`POST /api/tools/agent-bridge/agents/{id}/reset`) — un annullamento con un clic per agente che annulla lo spoofing solo degli host di quell'agente, cancella le mappature del modello salvato e reimposta il suo stato `dns_enabled`/`setup_completed`, in modo che IDE comunichi di nuovo con l'upstream reale una volta riavviato completamente. Lo fa** non** toccare il server MITM condiviso o root CA (altri agenti potrebbero comunque dipendere da loro) — questi rimangono raggiungibili tramite la Server Card e il** Rimuovere CA** azione di cui sopra. Su Windows esegue anche il massimo sforzo `ipconfig /flushdns`, poiché il client Windows DNS memorizza nella cache le voci del file host e altrimenti non eliminerà uno spoofing appena rimosso.

**Controlli diagnostici** (`summarizeDiagnostics()` in `src/mitm/inspector/diagnostics.ts`). Il percorso esegue l'indagine effettiva per ciascuno e alimenta i booleani nel riepilogo puro; viene restituito un singolo verdetto `healthy` più un suggerimento per errore:

| Controlla il nome  | Cosa verifica                                                   | Suggerimento sul fallimento                                                                                                                                              |
| ------------------ | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `server-running`   | Il processo del server MITM è attivo                            | "Il server MITM non è in esecuzione. Avviarlo dalla scheda AgentBridge."                                                                                                 |
| `server-reachable` | Il server MITM accetta connessioni sulla sua porta (probe TCP ) | "Il server MITM non accetta connessioni sulla sua porta. Controlla che la porta sia libera e di avere i privilegi per vincolarla."                                       |
| `cert-exists`      | Il certificato MITM è stato generato su disco                   | "Nessun certificato MITM è stato ancora generato. Generane uno dalla scheda AgentBridge."                                                                                |
| `cert-trusted`     | La radice MITM CA si trova nel truststore OS                    | "La radice MITM CA non è considerata attendibile dall'archivio OS, quindi l'intercettazione TLS fallirà. Considera attendibile il certificato dalla scheda AgentBridge." |
| `dns-configured`   | I nomi host di destinazione vengono falsificati in `/etc/hosts` | "I nomi host di destinazione non vengono falsificati in /etc/hosts, quindi il traffico non raggiunge mai il proxy. Abilita DNS per gli agenti che desideri acquisire."   |

**Banner dello stato orfano:** quando la pagina rileva lo stato lasciato indietro da un arresto anomalo (DNS spoof / CA / proxy di sistema), la scheda mostra un banner color ambra — _"Una sessione precedente ha lasciato indietro lo stato del sistema (DNS spoof, CA o proxy di sistema). Esegui riparazione per ripulirlo."_ — ed evidenzia il** Riparazione** pulsante. `Repair` è l'analogo a livello di applicazione del flag `--cleanup` di ProxyBridge(delega a `repairMitm()` in `src/mitm/manager.ts`).

> La radice MITM CA viene mantenuta installata su stop/start per evitare ripetuti prompt sudo (lo stesso comportamento di mitmproxy/Charles), quindi rimuoverla è un'operazione esplicita** Rimuovere CA** azione piuttosto che qualcosa che avviene automaticamente quando si ferma.

### 3.7 Configurazione portatile import/export

AgentBridge può serializzare il file** sintonizzabile dall'operatore** state in un BLOB JSON con versione in modo che una configurazione possa essere replicata su più macchine. Il serializzatore è `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), convalidato da `AgentBridgeConfigSchema`.

L'esportazione include esattamente tre pezzi (le impostazioni predefinite integrate sono intenzionalmente**NOT** esportati, quindi l'importazione non li duplica né li combatte):

| Campo            | Fonte                                                                | Note                                                                           |
| ---------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `bypassPatterns` | modelli di bypass definiti dall'utente (`agent_bridge_bypass`)       | i modelli bank/gov/okta predefiniti sono esclusi                               |
| `customHosts`    | Host personalizzati di Ispettore traffico (`inspector_custom_hosts`) | ciascuno: `{ host, kind: "llm"\|"app"\|"custom", label? }`                     |
| `agentMappings`  | mappature del modello per agente (`agent_bridge_mappings`)           | `{ [agentId]: [{ source, target }] }` per ogni agente che dispone di mappature |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Comportamento di importazione** (`POST /api/tools/agent-bridge/config`): modelli di bypass e mappature per agente** sostituire all'ingrosso** ; vengono aggiunti host personalizzati** idempotentemente** (`INSERT OR IGNORE`). Un file che mappa lo stesso modello più di una volta per un agente viene rifiutato con `400` e non viene archiviato nulla. La risposta riporta quanti di ciascuno sono stati applicati:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

Cosa è**NOT** nella configurazione: stato di esecuzione del server, percorsi dei certificati, stato DNS per agente, percorso CA upstream e impostazioni TPROXY — quelli sono lo stato host/runtime, non le preferenze portatili.

---

## §4 Riferimento per agente

| #   | Agente             | Stato             | Host intercettati                                                  | La mappatura del modello si applica a                                         | Tipo di autenticazione |
| --- | ------------------ | ----------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------- | ---------------------- |
| 1   | **Antigravity**    | ✅ Supportato     | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                  | Firebase OAuth         |
| 2   | **Kiro (AWS)**     | Limitato (1)      | `api.anthropic.com`                                                | `/v1/messages`                                                                | AWS SigV4              |
| 3   | **GitHub Copilot** | ✅ Supportato     | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                             | GitHub OAuth           |
| 4   | **OpenAI Codex**   | ✅ Supportato (2) | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`         | OpenAI                 |
| 5   | **Cursor IDE**     | Solo cattura (3)  | `api2.cursor.sh`                                                   | —                                                                             | Cursor OAuth           |
| 6   | **Zed Industrie**  | Solo cattura (4)  | `api.zed.dev`                                                      | —                                                                             | Zed OAuth              |
| 7   | **Claude Code**    | ✅ Supportato (1) | `api.anthropic.com` (attivazione)                                  | `/v1/messages`                                                                | Anthropic              |
| 8   | **Apri codice**    | ✅ Supportato     | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` sotto `/zen/v1` e `/zen/go/v1` | API                    |
| 9   | **Trae**           | 🔍 Investigativo  | TBD — vedere §8                                                    | —                                                                             | TBD                    |
| 10  | **GHE Copilot**    | ✅ Supportato (5) | gli host della tua connessione GHE Copilot                         | stessi percorsi di GitHub Copilot                                             | GitHub OAuth           |

La colonna di mappatura è stata controllata inviando ciascun percorso attraverso il proxy con server falsi, non con le applicazioni degli agenti.

1. Kiro e Claude Code condividono `api.anthropic.com`. Una richiesta il cui `User-Agent` inizia con `claude-cli/` o `claude-code/` appartiene a Claude Code; qualsiasi altra richiesta a quell'host appartiene a Kiro. Sebbene la carta Claude Code non abbia una mappatura con un bersaglio, Claude Code utilizza le mappature della carta Kiro, quindi fermarle per Claude Code richiede la cancellazione di entrambe le carte. [La documentazione del firewall](https://kiro.dev/docs/privacy-and-security/firewalls/) di Kiro non elenca `api.anthropic.com`; elenca `runtime.<region>.kiro.dev` e `q.<region>.amazonaws.com`, che AgentBridge non intercetta.
2. solo richieste HTTP. Codex prova prima uno WebSocket ; il proxy lo rifiuta con `426` e Codex utilizza quindi HTTP per la sessione (leggi nel sorgente di Codex 0.180.0). Un corpo zstd che si espande oltre i 16 MiB non viene mappato.
3. Cursor IDE comunica con `api2.cursor.sh` tramite Connect/gRPC protobuf, che il proxy non legge.
4. Il provider Zed di OmniRoute chiama `cloud.zed.dev`, che AgentBridge non intercetta.
5. **Inizia DNS** non aggiunge questi host a `/etc/hosts` perché l'agente non ha host fissi. Aggiungi tu stesso le voci.

### Passaggi della procedura guidata di configurazione (per agente)

Ogni scheda agente dispone di una procedura guidata di configurazione in 3 passaggi:

1. **Verificare i prerequisiti** — Server in esecuzione? Certificato attendibile? IDE installato (rilevato automaticamente)?
2. **Abilita DNS** — Aggiunge voci `/etc/hosts` (richiede sudo). Mostra esattamente quali righe verranno aggiunte.
3. **Modelli di mappa** — Tabella di mappatura del modello opzionale. Si accettano caratteri jolly.

### Rilevamento dell'agente

Per gli agenti da 1 a 8, AgentBridge tenta di rilevare automaticamente l'installazione IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

Il rilevamento utilizza percorsi specifici del sistema operativo e controlli binari (ad esempio, `code --list-extensions | grep github.copilot` per Copilot, `~/.config/antigravity/` per Antigravity).

---

## §5 Sicurezza

### Regole dure applicate

| Regola                            | Applicazione                                                                                           |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **#12** `sanitizeErrorMessage`    | Tutti gli errori del gestore vengono disinfettati prima della risposta o dell'immissione nel buffer    |
| **#13** Passaggio della shell     | le modifiche `/etc/hosts` utilizzano l'opzione `env` — senza interpolazione di stringhe di percorsi    |
| **#15 + #17** `isLocalOnlyPath()` | `/api/tools/agent-bridge/` è LOCAL_ONLY + SPAWN_CAPABLE — loopback applicato prima dell'autenticazione |

### Elenco di esclusione per host sensibili

L'elenco di bypass garantisce che gli istituti finanziari, i fornitori OAuth/SSO e altri host sensibili lo siano** mai decifrato** . Il loro traffico TLS passa come un tunnel TCP trasparente — OmniRoute non vede mai il testo in chiaro.

I modelli di bypass predefiniti includono:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (servizi di sistema Apple)

I modelli di bypass aggiunti dall'utente vengono archiviati nella tabella `agent_bridge_bypass` e hanno la precedenza su tutto.

### Mascheramento segreto

`maskSecrets()` da `src/mitm/maskSecrets.ts` viene applicato:

- Su ogni richiesta corpo prima di `TrafficBuffer.push()`
- Su ogni intestazione prima della registrazione o della trasmissione

Modelli: token con prefisso `sk-`/`ak-`/`pk-`, token `Bearer` e token generici ≥ 40 caratteri.

### A monte CA cert

Quando `AGENTBRIDGE_UPSTREAM_CA_CERT` è impostato, il file viene letto all'avvio. Se il percorso esiste ma il file è illeggibile, AgentBridge registra un errore chiaro e si rifiuta di avviarsi (previene errori TLS silenziosi negli ambienti aziendali).

### Limitazioni note

- **La porta 443 richiede privilegi** : Su Linux, AgentBridge necessita `setcap 'cap_net_bind_service=+ep'` sul binario Node o viene eseguito tramite `authbind`. L'installazione guidata visualizza istruzioni specifiche del sistema operativo.
- **IDE riavvio richiesto** : dopo il reindirizzamento DNS, IDE deve essere riavviato affinché la nuova risoluzione host abbia effetto.
- **Token OAuth hardcoded** : alcuni agenti (Kiro, Antigravity) archiviano localmente i token di aggiornamento OAuth. Questi sono trasparenti per AgentBridge — vede il token Bearer in ogni richiesta, che viene mascherato prima della registrazione.
- **I frontend Electron necessitano `NODE_EXTRA_CA_CERTS`** : IDEs il cui frontend viene eseguito su un runtime Node/Electron in bundle ignora il trust store OS/NSS e deve essere lanciato da una shell con `NODE_EXTRA_CA_CERTS` impostato (vedere §3.2). Sintomo in caso di mancanza: il backend IDE esegue l'autenticazione (MITM mostra `200` s) ma UI rimane disconnesso.
- **Antigravity 2.25.0 su macOS: il server della lingua non accetta il bridge CA** : in un rapporto su Antigravity 2.25.0 (#18016), il Go `language_server` fallisce con `x509: certificate signed by unknown authority` mentre `security verify-cert` e `curl` accettano il certificato bridge sulla stessa macchina. Il binario contiene un elenco root Google incorporato e non ha flag per root personalizzate. Le sue stringhe nominano un campo `ca_cert_path`, ma non è stato trovato nulla che lo imposti. Non è noto alcun modo supportato per far sì che la build accetti il bridge CA, quindi AgentBridge non può intercettarlo. Altre versioni Antigravity e altre piattaforme non sono state controllate.
- **Una mappatura non può prendere di mira un provider che OmniRoute raggiunge presso l'host dell'agente** : ad esempio Codex mappato su un modello `codex/` (`chatgpt.com`), quando OmniRoute viene eseguito sulla macchina il cui DNS viene reindirizzato. La richiesta di OmniRoute ritorna quindi al proxy. Fallisce sul certificato. Se OmniRoute è stato avviato con `NODE_EXTRA_CA_CERTS` che punta al bridge CA, la richiesta viene eseguita o si ripete senza fine quando viene mappato anche il modello richiesto da OmniRoute. Mappare su un provider su un altro host.
- **Installazioni multiple dello stesso IDE sono indipendenti** : un'installazione di sistema (ad esempio `/usr/share/antigravity/antigravity`) e un'installazione "completa" locale dell'utente (ad esempio `~/AntigravityIDE_Full/antigravity-ide`) sono processi separati con i propri tempi di esecuzione — ciascuno deve essere riavviato con CA iniettato. Identificare quale è in esecuzione tramite il relativo percorso binario prima di riavviare.
- **L'identità viene impostata dal prompt del sistema dell'agente, non dal modello instradato** : quando rimappi il modello di un agente su un provider diverso, la risposta rivendica comunque l'identità nativa dell'agente (ad esempio Antigravity risponde "Sono alimentato da Gemini") perché IDE la inserisce nel prompt del sistema. Conferma il vero backend in `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), non chiedendo al modello chi è.

---

## §6 Risoluzione dei problemi

### Conflitto sulla porta 443

Se un altro processo è già in ascolto sulla porta 443 (server web, VPN, ecc.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Oppure sposta l'altro servizio in un porto diverso. AgentBridge stesso non può spostarsi: il reindirizzamento DNS invia gli host dell'agente a `127.0.0.1` ma mantiene la porta di destinazione, quindi il proxy deve ascoltare su 443. OmniRoute lo avvia sempre da lì e `MITM_LOCAL_PORT` non lo cambia.

### Certificato non attendibile

Se IDE mostra errori TLS dopo aver avviato AgentBridge:

1. Verificare che il certificato sia stato installato: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) o `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Alcune app mantengono il proprio trust store (Firefox, Chrome su Linux). Esegui nuovamente "Trust Cert" e controlla l'archivio certificati NSS/Firefox-specific.
3. Riavvia IDE dopo aver considerato attendibile — Le sessioni TLS in volo utilizzano il vecchio stato di attendibilità.

### IDE si è disconnesso/"errore di connessione" nonostante uno CA attendibile

Sintomo: dopo aver reindirizzato DNS e aver dato fiducia a CA, si apre uno IDE basato su elettroni (ad esempio Antigravity)** disconnesso** oppure mostra un errore authentication/connection, ma il log MITM mostra le chiamate bootstrap (`loadCodeAssist`, `fetchAvailableModels`, …) che restituiscono `200`.

Causa: la IDE's** Il runtime Node/Electron in bundle ignora il trust store OS** . Il backend nativo (un server in lingua Go) si fida di OS CA e si autentica, ma il frontend Electron non esegue — quindi UI ritiene che sia offline.

Se il registro del server della lingua (`~/Library/Logs/Antigravity/language_server.log` su macOS) mostra `x509: certificate signed by unknown authority`, il backend stesso rifiuta CA e la correzione seguente non si applica. Vedere Limitazioni note nel §5.

Correzione (entrambi i passaggi): esporta `NODE_EXTRA_CA_CERTS=<ca.crt>`** e riavviare IDE da quella shell** , non dall'icona del desktop. Uscire completamente dal blocco singleton di IDE per primo — Electron significa che un secondo avvio si concentra solo sul processo esistente e il nuovo ambiente viene ignorato. Vedi §3.2. Ciò rispecchia un report upstream aperto in cui un agente autonomo funziona tramite MITM ma la variante IDE non riesce con la stessa configurazione.

### DNS non propagato

Controlla che `/etc/hosts` sia stato aggiornato:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Svuota la cache DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE non rilevato

Il rilevamento automatico utilizza percorsi di installazione comuni. Se il rilevamento fallisce ma IDE è installato:

- Controlla se il file binario IDE si trova in una posizione non standard
- L'installazione guidata funziona ancora. L'errore di rilevamento — significa semplicemente che il badge non mostrerà il percorso di installazione

### Errori del gestore (recupero upstream non riuscito)

Se AgentBridge intercetta ma tutte le richieste falliscono:

1. Verifica che almeno un provider sia connesso a `/dashboard/providers`
2. Controlla i log del server OmniRoute : `APP_LOG_LEVEL=debug` in `.env`
3. Verifica che `OMNIROUTE_BASE_URL` punti all'endpoint del router corretto (impostazione predefinita: `http://127.0.0.1:20128`)

---

## §7 API riferimento

Tutti i percorsi sono `LOCAL_ONLY` (solo loopback, applicato prima dell'autenticazione) e `SPAWN_CAPABLE`. Vedi `src/server/authz/routeGuard.ts`.

Percorso base: `/api/tools/agent-bridge/`

| Metodo              | Sentiero                                       | Descrizione                                                                                                                                         |
| ------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Stato globale del server + per agente detection/status                                                                                              |
| GET                 | `/api/tools/agent-bridge/agents`               | Elenca gli agenti registrati (ID, nome, host, viabilità, stato)                                                                                     |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Stato di un agente (configurazione target + rilevamento + stato memorizzato)                                                                        |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Aggiorna `setup_completed` per l'agente                                                                                                             |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Esegui la sonda di rilevamento per l'agente (`installed`, `version?`, `path?`)                                                                      |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS per l'agente (`{enabled: boolean}`)                                                                                              |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Mappature del modello per l'agente                                                                                                                  |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Sostituisci le mappature del modello                                                                                                                |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Ripristina le impostazioni predefinite: annulla lo spoofing di DNS di questo agente, cancella le sue mappature, ripristina il suo stato (vedi §3.6) |
| POST                | `/api/tools/agent-bridge/server`               | server Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                                   |
| GET                 | `/api/tools/agent-bridge/cert`                 | Stato del certificato (`exists`, `trusted`, `path`)                                                                                                 |
| POST                | `/api/tools/agent-bridge/cert`                 | Fidati (installa) di MITM root CA                                                                                                                   |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Untrust (rimuovere) la radice MITM CA — idempotente (vedere §3.6)                                                                                   |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Rigenera il certificato attivo senza modificare il modello del certificato (legacy leaf o rotazione root-CA — vedi §3.1)                            |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Trasmetti in streaming il certificato PEM attivo per il download (`ca.crt` nel modello CA root, `server.crt` in un'installazione foglia legacy)     |
| GET                 | `/api/tools/agent-bridge/bypass`               | Elenca i modelli di bypass (`default` + `user`)                                                                                                     |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Sostituire all'ingrosso i modelli di bypass definiti dall'utente; il server li legge all'avvio                                                      |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Rimuovere un singolo modello di bypass definito dall'utente                                                                                         |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autotest della pipeline di cattura (vedere §3.6)                                                                                                    |
| POST                | `/api/tools/agent-bridge/repair`               | Annulla lo stato del sistema MITM orfano (vedi §3.6)                                                                                                |
| GET                 | `/api/tools/agent-bridge/config`               | Esporta configurazione portatile JSON (vedi §3.7)                                                                                                   |
| POST                | `/api/tools/agent-bridge/config`               | Importa configurazione portatile JSON (vedi §3.7)                                                                                                   |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Ottieni il percorso CA upstream configurato                                                                                                         |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Convalida + persiste il percorso CA upstream                                                                                                        |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Solo convalida (esecuzione a prova) di un percorso CA upstream — non persistente                                                                    |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY modalità di acquisizione con decrittografia trasparente — vedere `docs/security/MITM-TPROXY-DECRYPT.md` (git; non compilato in `/docs`)      |

Schemi OpenAPI completi: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Tabella di marcia

### Indagine su Trae

Trae è un assistente di codifica AI relativamente nuovo. Prima di implementare un gestore:

1. Identifica binary/extension nei marketplace VS Code/ JetBrains o come app autonoma
2. Cattura il traffico con mitmproxy per scoprire host API e forme endpoint
3. Determinare il meccanismo di autenticazione
4. Valutare go/no-go in base alla rilevabilità TOS e API

Fino al completamento dell'indagine, la scheda Trae nella dashboard mostra un badge "Investigazione in corso" con un collegamento "Segnala fattibilità". Lo stub del gestore su `src/mitm/handlers/trae.ts` genera un errore strutturato `Not yet implemented`.

### Agenti di backlog (MITM richiesto — nessun supporto URL di base personalizzato)

I seguenti strumenti non supportano URLs di base personalizzato nelle versioni attuali, rendendo MITM l'unico percorso di intercettazione. Si attende la valutazione della fattibilità:

- **Windsurf** (Codeium/Cognition)
- **Amp** (Fonte grafico)
- **Amazon Q / Kiro CLI** (AWS Bedrock — separato da Kiro IDE)
- **Collaborazione** (desktop Anthropic )

Nota: GitHub Copilot CLI ≥ v1.0.19 supporta `COPILOT_PROVIDER_BASE_URL` — usa la configurazione diretta invece di MITM per quello strumento.
