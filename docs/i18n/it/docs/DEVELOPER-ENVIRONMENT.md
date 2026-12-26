# Developer environment notes (Italiano)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Questa pagina descrive il comportamento locale del file `.env` del progetto e come gestire i file di ambiente e i segreti durante lo sviluppo di OmniRoute.

## Configurazione del pagamento

Esegui questi comandi in un checkout con il proprio albero delle dipendenze.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

Lo script di installazione prepara il profilo `root-dev`, verifica le dipendenze installate, sincronizza `.env` da `.env.example` e installa Husky. Esegui di nuovo `npm run env:sync` dopo aver apportato le modifiche al modello. I valori esistenti vengono conservati.

CI si installa con `npm ci --ignore-scripts` e utilizza [la policy rivista](../config/quality/npm-install-scripts.json) per i lavori che richiedono Bun o OpenCode. Esegue i controlli di runtime nativi e sincronizza `.env` sia per le nuove installazioni che per le cache delle dipendenze ripristinate. Per vedere quale hook seleziona un profilo, esegui `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Punti chiave:

- `.gitignore` del repository ignora già i file `.env*` (vedere la voce `.gitignore` ). Non rimuovere o alterare quella regola a meno che tu non intenda deliberatamente impegnare un file di esempio specifico e disponga di un processo documentato per esso.
- Se un vero segreto viene accidentalmente impegnato nel repository, rotate/revoke immediatamente la credenziale e rimuovila dalla cronologia del repository (ad esempio, utilizzando `git filter-repo` o un flusso di lavoro di riparazione equivalente). Contatta il proprietario security/contact se hai bisogno di aiuto.
- Per CI e la produzione, usare i segreti CI o un gestore dei segreti (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault e così via) anziché salvare i segreti nei file.

## Flusso di lavoro locale consigliato

- Conservare `.env` esclusivamente nell'area di lavoro locale. Utilizzare `.env.example` (già tracciato) per documentare le variabili richieste e i valori di esempio accettabili.
- Quando si eseguono localmente test che richiedono valori simili a segreti, preferire segnaposto sintetici o chiavi temporanee generate in fase di esecuzione anziché credenziali reali.
- Aggiungere un breve commento nei test che utilizzano segnaposto, affinché i revisori comprendano che i dati di test sono sintetici.

## Note sugli scanner

- Alcune risorse compilate o binarie (ad esempio, blob WASM in base64 incorporati) possono contenere sottostringhe ASCII simili a credenziali e attivare scanner di segreti basati sul testo. Se queste risorse sono legittime, aggiungerle all'elenco dei file consentiti dello scanner oppure escludere le relative directory nella configurazione dello scanner.

## Se si rileva una fuga di dati

1. Ruotare/revocare immediatamente la chiave.
2. Rimuovere il segreto dalla cronologia e, se necessario, eseguire il force push di un branch ripulito.
3. Informare i manutentori e seguire la checklist di risposta agli incidenti della propria organizzazione.
