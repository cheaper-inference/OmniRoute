# Electron Desktop Guide (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/ELECTRON_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/ELECTRON_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/ELECTRON_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/ELECTRON_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/ELECTRON_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/ELECTRON_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/ELECTRON_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/ELECTRON_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/ELECTRON_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/ELECTRON_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/ELECTRON_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/ELECTRON_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/ELECTRON_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/ELECTRON_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/ELECTRON_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/ELECTRON_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/ELECTRON_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/ELECTRON_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/ELECTRON_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/ELECTRON_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/ELECTRON_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/ELECTRON_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/ELECTRON_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/ELECTRON_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/ELECTRON_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/ELECTRON_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/ELECTRON_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/ELECTRON_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/ELECTRON_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/ELECTRON_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/ELECTRON_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/ELECTRON_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/ELECTRON_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/ELECTRON_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/ELECTRON_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/ELECTRON_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/ELECTRON_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/guides/ELECTRON_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/ELECTRON_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/ELECTRON_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/ELECTRON_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/ELECTRON_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/ELECTRON_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/ELECTRON_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/ELECTRON_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/ELECTRON_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/ELECTRON_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/ELECTRON_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/ELECTRON_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/ELECTRON_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/ELECTRON_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/ELECTRON_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/ELECTRON_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/ELECTRON_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/ELECTRON_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/ELECTRON_GUIDE.md)

---

> **Fonte da verdade:** espaço de trabalho `electron/`

OmniRoute fornece um aplicativo de desktop multiplataforma (Windows / macOS / Linux) construído em**Electron 45** +** construtor de elétrons 26.18** . O aplicativo de desktop gera o servidor autônomo Next.js como um processo filho, aponta um `BrowserWindow` para ele e adiciona uma bandeja do sistema, atualizador automático, ponte IPC e inicialização secreta de configuração zero.

## Arquitetura

```
┌──────────────────────────────────────────────┐
│ Electron main process (electron/main.js)     │
│ ├─ Single-instance lock                       │
│ ├─ Child process: Next.js standalone server  │
│ │   (spawned with Electron's Node runtime)   │
│ ├─ BrowserWindow → http://localhost:PORT     │
│ ├─ System tray + context menu                │
│ ├─ Auto-update via electron-updater          │
│ ├─ Content Security Policy (session headers) │
│ └─ Secret bootstrap (JWT / API_KEY_SECRET)   │
└──────────────────────────────────────────────┘
            ↕ IPC bridge (electron/preload.js)
┌──────────────────────────────────────────────┐
│ Renderer (Next.js dashboard)                  │
│   window.electronAPI.* (contextIsolation)     │
└──────────────────────────────────────────────┘
```

## Versões

Confirmado pelo `electron/package.json`:

| Pacote               | Versão                                                              |
| -------------------- | ------------------------------------------------------------------- |
| `electron`           | `^45.8.2`                                                           |
| `electron-builder`   | `^26.18.0`                                                          |
| `electron-updater`   | `^6.8.11`                                                           |
| `better-sqlite3`     | root `^13.0.3` (Node-API pré-construi — sem reconstrução Electron ) |
| Versão do aplicativo | `3.8.56`                                                            |
| ID do aplicativo     | `online.omniroute.desktop`                                          |
| Nome do produto      | `OmniRoute`                                                         |

## Scripts (raiz `package.json`)

| Roteiro                           | Propósito                                                                             |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| `npm run electron:dev`            | Inicia `npm run dev` + espera pelo `localhost:20128` + inicia Electron                |
| `npm run electron:build`          | Constrói Next.js e depois executa `electron-builder` para o OS atual                  |
| `npm run electron:build:win`      | Constrói o instalador Windows NSIS + portátil (x64)                                   |
| `npm run electron:build:mac`      | Constrói macOS DMG (Intel + Apple Silicon)                                            |
| `npm run electron:build:linux`    | Constrói Linux AppImage + DEB (x64 + arm64)                                           |
| `npm run electron:smoke:packaged` | Inicia o binário empacotado e investiga `/login` para HTTP 200 e, em seguida, desliga |

O espaço de trabalho `electron/` também expõe:

- `npm run prepare:bundle` — executa `scripts/build/prepare-electron-standalone.mjs`
- `npm run build:mac-x64` / `build:mac-arm64` — compilações macOS de arco único
- `npm run pack` — compilação somente de diretório para testes locais (sem instalador)

## Pacotes de tempo de execução opcionais

As compilações de desktop podem publicar arquivos de tempo de execução opcionais junto com seus instaladores. A carga útil do servidor instalado contém `optional-packs.index.json` (em `resources/app` em Windows e Linux). Para a entrada `browser-runtime`, leia `packs[].tarball` e baixe** esse nome de arquivo exato da mesma versão** . Os nomes dos arquivos incluem um resumo SHA-256 ; compilações diferentes podem exigir arquivos diferentes. Mantenha o nome do arquivo baixado inalterado.

Copie o índice do aplicativo instalado e o arquivo selecionado em um diretório e use o CLI da mesma versão:

```bash
omniroute packs list --source /path/to/packs
omniroute packs install browser-runtime --source /path/to/packs
```

`packs list` exibe o estado de instalação e verificação, não o nome do arquivo compactado. O índice incluído seleciona o arquivo. A instalação verifica a soma de verificação do arquivo antes da extração e a soma de verificação do pacote antes de substituir um pacote instalado. Lê arquivos locais; ele não baixa arquivos ausentes. Reinicie o aplicativo após a instalação. Se a versão não tiver recursos correspondentes, o pacote opcional não estará disponível nos ativos dessa versão.

## Layout do diretório

```
electron/
├── package.json              # Electron deps + electron-builder config
├── main.js                   # Main process (24 KB — see annotations below)
├── preload.js                # contextBridge IPC bridge
├── types.d.ts                # AppInfo / ServerStatus / ElectronAPI types
├── README.md                 # In-workspace notes
├── assets/                   # icon.png, icon.ico, icon.icns, tray-icon.png
└── dist-electron/            # electron-builder output (gitignored)

scripts/
├── build/
│   └── prepare-electron-standalone.mjs   # Stages .next/electron-standalone bundle
└── dev/
    └── smoke-electron-packaged.mjs       # Post-build smoke test
```

Tanto `main.js` quanto `preload.js` são** arquivos CommonJS `.js`** , não TypeScript. As tipificações do lado do renderizador residem em `electron/types.d.ts`.

## Ponte IPC (`preload.js`)

O pré-carregamento expõe um API na lista de permissões no `window.electronAPI` usando `contextBridge` com `contextIsolation: true` e `nodeIntegration: false`.

```javascript
const VALID_CHANNELS = {
  invoke: [
    "get-app-info",
    "open-external",
    "get-data-dir",
    "restart-server",
    "check-for-updates",
    "download-update",
    "install-update",
    "get-app-version",
  ],
  send: ["window-minimize", "window-maximize", "window-close"],
  receive: ["server-status", "port-changed", "update-status"],
};
```

Métodos expostos:

| Chamada de renderizador                                           | Tipo                           |
| ----------------------------------------------------------------- | ------------------------------ |
| `getAppInfo()` → `{ name, version, platform, isDev, port }`       | invocar                        |
| `openExternal(url)`                                               | invocar                        |
| `getDataDir()`                                                    | invocar                        |
| `restartServer()`                                                 | invocar                        |
| `getAppVersion()`                                                 | invocar                        |
| `checkForUpdates()` / `downloadUpdate()` / `installUpdate()`      | invocar                        |
| `minimizeWindow()` / `maximizeWindow()` / `closeWindow()`         | enviar                         |
| `onServerStatus(cb)` / `onPortChanged(cb)` / `onUpdateStatus(cb)` | receber (devolve o triturador) |

Os ajudantes de recebimento retornam um** função de triturador** em vez de depender de `removeAllListeners` — isso evita o acúmulo de ouvintes quando os componentes React são remontados.

## Ciclo de vida do servidor

`main.js` gera o pacote autônomo Next.js diretamente com o tempo de execução do nó Electron para evitar incompatibilidade do módulo nativo ABI com o nó do sistema:

```js
spawn(process.execPath, [serverScript], {
  cwd: NEXT_SERVER_PATH,
  env: { ...serverEnv, PORT, NODE_ENV: "production", ELECTRON_RUN_AS_NODE: "1", NODE_PATH },
  stdio: "pipe",
});
```

Destaques:

- `waitForServer()` pesquisa o URL até 30 s antes de mostrar a janela (sem tela em branco na inicialização a frio).
- `stdio: "pipe"` captura stdout/stderr; frases prontas (`Ready` / `listening`) emitem `server-status: running` sobre IPC.
- `before-quit` espera até 5 s pelo SIGTERM gracioso (ponto de verificação WAL ) e depois envia SIGKILL.
- O comutador de porta na bandeja (`20128`, `3000`, `8080`) para e reinicia o servidor e recarrega o BrowserWindow.

### Próxima porta gratuita (opt-in)

Por padrão, o servidor embarcado solicita a porta `20128` e para aí. Com `ELECTRON_LOCAL_PORT_FALLBACK_ENABLED=true` (um sinalizador de recurso necessário para reinicialização, desativado por padrão), um `20128` ocupado faz com que o aplicativo tente `20129` para `20133`, um de cada vez, e use o primeiro que puder vincular.

- **Onde a bandeira é lida.** O processo principal Electron é CommonJS e inicia o servidor antes que qualquer banco de dados ou painel exista, portanto ele lê o sinalizador de seu ambiente: o ambiente do processo, `<DATA_DIR>/.env` ou `<DATA_DIR>/server.env`. Uma substituição do sinalizador no painel não é lida pelo processo principal; defina a variável de ambiente e reinicie o aplicativo. O aplicativo empacotado não tem dependência de zod, portanto, o valor do sinalizador e os eventos IPC são validados manualmente no `electron/lib/localServerStartup.js` (tipo estrito, intervalo de portas, código limitado, token correspondente).
- **Apenas uma ligação confirmada conta.** O wrapper do servidor (`server-ws.mjs`) relata `listening` ou o erro de escuta ao shell por meio de um canal IPC privado, marcado com um token por tentativa que o shell passa pelo ambiente (`OMNIROUTE_EMBEDDED_BIND_TOKEN`). O shell se move para a próxima porta somente após um `EADDRINUSE` relatado pelo filho ativo e a saída desse filho. Outro programa que responde `200` em `20128` nunca autoriza nada: a janela URL, bandeja, `port-changed`, `server-status`, `get-app-info` e o `PORT`/`OMNIROUTE_PORT` do servidor seguem a porta que o filho ativo confirmou (e passou na verificação de integridade).
- **Escopo.** Modo gráfico local apenas com a porta padrão. Um `PORT` ou `OMNIROUTE_PORT` explícito, um `API_PORT`/`DASHBOARD_PORT` dividido, um servidor remoto, modo dev e modo headless mantêm a inicialização de porta única. Reinicia e o comutador de porta da bandeja continua usando a porta confirmada e nunca mais pesquisa. Não há substituto de porta aleatória.
- **Quando todos os portos estão ocupados** (ou a ligação falha por outro motivo, como `EACCES`), o aplicativo mostra uma caixa de erro e é encerrado em vez de abrir uma janela.
- **Pacotes legados.** Um pacote cujo `server-ws.mjs` não relata sua ligação (compilações mais antigas ou um `server.js` vazio) não pode confirmar uma porta, então a pesquisa permanece desativada e a inicialização é a herdada.

## Bootstrap secreto de configuração zero

Na primeira inicialização, o processo principal gera automaticamente e persiste os segredos ausentes:

| Segredo                  | Fonte                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| `JWT_SECRET`             | `crypto.randomBytes(64).toString("hex")`                                                     |
| `STORAGE_ENCRYPTION_KEY` | `crypto.randomBytes(32).toString("hex")` (recusa se já existirem credenciais criptografadas) |
| `API_KEY_SECRET`         | `crypto.randomBytes(32).toString("hex")`                                                     |

Persistiu em `<DATA_DIR>/server.env`. `DATA_DIR` resolve para:

- Windows: `%APPDATA%\omniroute`
- Linux: `$XDG_CONFIG_HOME/omniroute` ou `~/.omniroute`
- macOS: `~/.omniroute`

## Pesquisa de arquivo de ambiente

Antes de gerar o servidor, o processo principal (`readEnvFile()` em `electron/lib/envFileRules.js`) escolhe** um** Arquivo `.env` : o primeiro deles que existe.

1. `$DATA_DIR/.env`, quando `DATA_DIR` está definido no ambiente com o qual o aplicativo foi iniciado.
2. `<resolved DATA_DIR>/.env`, usando os mesmos padrões acima: `%APPDATA%\omniroute\.env` em Windows, `$XDG_CONFIG_HOME/omniroute/.env` ou `~/.omniroute/.env` em Linux e macOS.
3. `.env` no diretório de trabalho do processo, a pasta a partir da qual o aplicativo foi aberto.

Os dois primeiros podem definir todas as variáveis. O terceiro segue a mesma regra da linha de comando: pode definir apenas `REQUIRE_API_KEY` (para ligá-lo), `LANG`, `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `TZ`, `NO_COLOR` e `FORCE_COLOR`. Quando possui outras linhas, uma mensagem as nomeia e mostra o arquivo para o qual movê-las. No modo headless os nomes vão apenas para o log. Se uma das linhas for `DATA_DIR`, escreva o caminho completo dessa pasta no novo arquivo.

O processo principal lê apenas o arquivo escolhido; os candidatos posteriores não são mesclados. O ambiente do servidor é então construído com esta precedência (a mais alta primeiro):

1. O ambiente do processo Electron (variáveis herdadas de tudo o que iniciou o aplicativo).
2. O arquivo `.env` selecionado.
3. `<DATA_DIR>/server.env` (os segredos do bootstrap acima).

Um valor vazio nunca substitui um de nível inferior, portanto `JWT_SECRET=` em uma cópia de `.env.example` deixa o segredo salvo em uso.

O ambiente do processo é capturado quando o aplicativo é iniciado, portanto, uma variável de ambiente do sistema ou do usuário definida enquanto o aplicativo está em execução (inclusive enquanto ele permanece na bandeja após a janela ser fechada) não chega ao servidor até que o aplicativo seja totalmente encerrado e reiniciado. Para botões de tempo de execução como `CONTEXT_LENGTH_<PROVIDER>` (consulte [Variáveis de ambiente: comprimento de contexto por provedor](../reference/ENVIRONMENT.md#per-provider-context-length-context_length_provider) ), prefira o arquivo `.env` e saia completamente (bandeja,** Desistir** ) e relançar.

## Janela e bandeja

- `BrowserWindow`: 1400 × 900 (min 1024 × 700), `backgroundColor: "#0a0a0a"`.
- macOS: `titleBarStyle: "hiddenInset"`, semáforo em `{ x: 16, y: 16 }`.
- Windows/Linux: barra de título nativa.
- O botão Fechar minimiza para a bandeja; o menu da bandeja tem** Abrir OmniRoute** ,** Abra o painel** (navegador externo),** Porta do servidor** submenu,** Verifique se há atualizações** ,** Desistir** .

### Correndo sem janela

Inicie o aplicativo com `--headless` para executar seu servidor sem janela e sem ícone na bandeja. Não abre um navegador para você: abra o painel em `http://127.0.0.1:20128`. `OMNIROUTE_HEADLESS=true` também desliga o painel (consulte [Modo sem cabeça](./HEADLESS.md) ).

- **Escreva exatamente `true`.** O servidor e o CLI também aceitam `1`, `yes` e `on`. No aplicativo, esses valores abrem a janela em `{"error":"dashboard disabled (headless)"}`, a `404`.
- **Defina-o no ambiente a partir do qual o aplicativo é iniciado.** Um arquivo `.env` chega ao servidor, mas não à janela, então o mesmo erro aparece, mesmo com `true`.
- **Para verificar se está funcionando,** abra `http://127.0.0.1:20128/api/monitoring/health`. Iniciar o aplicativo novamente não mostra nada.
- **Para parar com isso,** use o terminal que iniciou o aplicativo. Sem bandeja não há** Desistir** menu, e o aplicativo imprime `Press Ctrl+C to terminate the process.` lá quando seu servidor estiver pronto.

## Política de segurança de conteúdo

Definido via `session.defaultSession.webRequest.onHeadersReceived`. Diretivas notáveis:

- `frame-ancestors 'none'`, `object-src 'none'`, `child-src 'none'`
- `connect-src 'self' http://localhost:* http://127.0.0.1:* ws://localhost:* ws://127.0.0.1:* https://*.omniroute.online https://*.omniroute.dev`
- O modo Dev adiciona `'unsafe-eval'` apenas ao `script-src`

## Atualização automática

Usa `electron-updater` com o provedor GitHub (`cheaper-inference/OmniRoute`).

- `autoDownload = false`, `autoInstallOnAppQuit = true`
- Eventos encaminhados para o renderizador via `update-status` IPC: `checking`, `available`, `not-available`, `downloading` (com `percent`), `downloaded`, `error`
- `installUpdate()` mata o servidor e depois chama `autoUpdater.quitAndInstall()`
- Ignorado no modo dev (`!app.isPackaged`)

## Construir pipeline

1. `npm run build` → Next.js autônomo em `.next/standalone`.
2. `prepare-electron-standalone.mjs` → é reorganizado em `.next/electron-standalone` e reescreve caminhos absolutos dentro `server.js` + `required-server-files.json` para que o pacote seja relocável.
3. pacotes `electron-builder` `main.js`, `preload.js`, `node_modules` e `extraResources: { ../.next/electron-standalone → app }`.

### Instalar com scripts de ciclo de vida desabilitados

Execute `npm ci --ignore-scripts` em `electron/`. O lockfile da área de trabalho não possui ganchos de instalação aprovados. O fluxo de trabalho de lançamento usa a mesma instalação raiz sem script para o autônomo compartilhado e o substituto por executor e, em seguida, hidrata os opcionais da plataforma antes do empacotamento.

`prepare:bundle` requer o pacote `better-sqlite3` preparado e a pré-construção Node-API para o host. Para pacotes cruzados, configure `ELECTRON_TARGET_PLATFORM` e `ELECTRON_TARGET_ARCHS` para corresponder aos destinos do instalador. A versão Linux usa `linux` e `x64,arm64` para verificar ambas as pré-construções da glibc.

### Construir metas

| OS      | Alvos                                          |
| ------- | ---------------------------------------------- |
| Windows | instalador NSIS + portátil (x64)               |
| macOS   | DMG (Intel + arm64, arrastar para aplicativos) |
| Linux   | AppImage + DEB (x64 + arm64)                   |

Configurações NSIS : `oneClick: false`, permite ao usuário escolher o diretório de instalação, cria atalhos na área de trabalho e no menu Iniciar.

### Edição da loja Microsoft

Construa o x64 MSIX em Windows. Depois de reservar o aplicativo no Partner Center, copie o nome da identidade do pacote, o nome distinto do editor e o nome de exibição do editor dos detalhes de identidade do aplicativo. Com as dependências root e Electron instaladas, execute estes comandos no repo root em PowerShell.

```powershell
$env:MSSTORE_IDENTITY_NAME = "<package identity name>"
$env:MSSTORE_PUBLISHER = "<publisher distinguished name>"
$env:MSSTORE_PUBLISHER_DISPLAY_NAME = "<publisher display name>"
npm run build
npm --prefix electron run build:win-store
```

A compilação Store prepara o pacote independente e grava `.msix` em `.build/electron-store/`. A Loja assina o pacote enviado quando nenhum certificado de assinatura foi fornecido. Gere novamente as imagens do bloco após alterar o ícone do aplicativo com `node scripts/build/generate-appx-tiles.mjs`.

Os pacotes da loja habilitam esta edição automaticamente. Para exercer as restrições da Loja em uma construção de desktop normal, defina `OMNIROUTE_STORE_EDITION=1` ou `true` no ambiente do processo principal Electron antes da inicialização. O processo principal define a edição para seu servidor embarcado. Use `.env` ou `server.env` para esse sinalizador somente ao executar o servidor por conta própria.

A edição Store desativa a inicialização automática do desktop, os controles MITM e de interceptação de tráfego, o túnel cloudflared gerenciado (download e inicialização binários) e o instalador Tailscale. ngrok e um cliente Tailscale que já está instalado permanecem disponíveis. Ele bloqueia todas as solicitações para manipuladores de serviços incorporados em `/api/services`, ignora a inicialização automática do serviço incorporado e marca seus modelos armazenados como indisponíveis. Ele também bloqueia mutações em `/api/local` (iniciadores de serviços locais), `/api/vnc-session` e `/api/system/version`.

A edição Store bloqueia instalações de plugins no marketplace via `POST /api/plugins/marketplace/install` e bloqueia a pesquisa de atualização CLIProxyAPI em `/api/version-manager/check-update` para cada método HTTP tratado pela política de gerenciamento, incluindo `GET`. Plug-ins instalados e plug-ins de pastas locais permanecem disponíveis. As leituras de status local para cloudflared e AgentBridge permanecem disponíveis. As habilidades integradas `eval_code` e `execute_command` rejeitam solicitações antes de iniciar um contêiner de sandbox.

Quando um controle está desabilitado, o painel mostra "Indisponível na edição Microsoft Store". em vez de deixar a ação falhar. O aviso aparece no cartão Antigravity MITM, nas ações Cloudflare tunnel e Tailscale install, nas páginas Agent Bridge, Traffic Inspector e serviços integrados e na sandbox de habilidades.

A Microsoft Store oferece atualizações de aplicativos. O painel ignora as pesquisas de lançamento e oculta o banner de atualização e o link de download. [Políticas da loja Microsoft](https://learn.microsoft.com/en-us/windows/apps/publish/store-policies-and-code-of-conduct)

O painel também oculta os cartões de parceiros na página inicial (Kimi, Cheaper Inference e OmniCopilot) e a predefinição de codificação Kimi na página Combos.

Na edição Store, pesquisas automáticas de versão para Claude Code, GitHub Copilot CLI e Codex CLI requerem uma conexão ativa para o provedor correspondente. As estatísticas do provedor OpenRouter são atualizadas sob demanda e o aquecimento do catálogo de modelos de inicialização ignora a atualização ao vivo AI Horde. Os seletores de idioma do painel e da documentação usam sinalizadores empacotados, e a detecção de prefixo global do npm desativa o notificador de atualização do npm.

#### Construindo o .msix

Quando o fluxo de trabalho estiver na ramificação padrão do repositório, abra** Ações → Construir Microsoft Armazenar MSIX → Executar fluxo de trabalho** . Copie os valores do seu aplicativo** Gerenciamento de produtos → Identidade do produto** página no Partner Center.

- `msstore_identity_name` — `Package/Identity/Name`
- `msstore_publisher` — `Package/Identity/Publisher`
- `msstore_publisher_display_name` — `Package/Properties/PublisherDisplayName`

Depois que a execução for bem-sucedida, baixe `omniroute-store-msix` em** Artefatos** . Ele contém o `.msix` x64 não assinado e é retido por três dias.

## Versão empacotada para teste de fumaça

```bash
npm run electron:smoke:packaged
```

`scripts/dev/smoke-electron-packaged.mjs`:

- Descobre automaticamente o binário empacotado em `electron/dist-electron/` para a plataforma atual.
- É lançado com diretórios `HOME`/`APPDATA`/`XDG_*` isolados para não afetar os dados do desenvolvedor.
- Pesquisa `http://127.0.0.1:20128/login` para HTTP 200 em 45 s.
- Observa stderr/stdout em busca de padrões fatais (`Cannot find module`, `MODULE_NOT_FOUND`, `ERR_DLOPEN_FAILED`, `Failed to start server`, etc.).
- Aguarda 2 s de tempo de execução estável após a prontidão, depois emite SIGTERM e aguarda a liberação da porta.
- Em CI, passa automaticamente `--no-sandbox --disable-gpu` (e `--disable-dev-shm-usage` em Linux).

Substituições de ambiente: `ELECTRON_SMOKE_APP_EXECUTABLE`, `ELECTRON_SMOKE_URL`, `ELECTRON_SMOKE_TIMEOUT_MS`, `ELECTRON_SMOKE_SETTLE_MS`, `ELECTRON_SMOKE_DATA_DIR`, `ELECTRON_SMOKE_KEEP_DATA`, `ELECTRON_SMOKE_STREAM_LOGS`.

## Assinatura de código

`electron/package.json` faz** não** transferir credenciais de assinatura diretamente. Passe-os via env vars para `electron-builder`:

### macOS

```bash
export APPLE_ID=<email>
export APPLE_APP_SPECIFIC_PASSWORD=<password>
export APPLE_TEAM_ID=<id>
export CSC_LINK=path/to/cert.p12
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:mac
```

### Windows

```bash
export CSC_LINK=path/to/cert.pfx
export CSC_KEY_PASSWORD=<cert-password>
npm run electron:build:win
```

### Linux

A assinatura AppImage é opcional — set `LINUX_GPG_KEY` se estiver assinando.

## Distribuição

Artefatos pousam em `electron/dist-electron/`:

- `OmniRoute.Setup.X.Y.Z.exe`, `OmniRoute X.Y.Z.exe` (Windows)
- `OmniRoute-X.Y.Z-mac.dmg`, `OmniRoute-X.Y.Z-arm64-mac.dmg` (macOS)
- `OmniRoute-X.Y.Z.AppImage`, `omniroute-desktop_X.Y.Z_amd64.deb` (Linux)

As versões são publicadas em GitHub Releases (`cheaper-inference/OmniRoute`), que também é onde `electron-updater` verifica novas versões.

## Solução de problemas

| Sintoma                                                            | Consertar                                                                                                                                                              |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Cannot find module 'better-sqlite3'` após Electron grande colisão | better-sqlite3 v13 envia pré-construções Node-API — executa novamente `npm install` na raiz e `prepare:bundle` (ele verifica a pré-construção para a plataforma atual) |
| `ERR_DLOPEN_FAILED` para módulo nativo                             | Execute novamente `prepare:bundle` — ele falha rapidamente quando a pré-construção da API do Node para a plataforma atual está faltando                                |
| A janela aparece em branco no Linux                                | Confirme se o servidor Next.js está realmente vinculado ao PORT (verifique os logs `[Server]` )                                                                        |
| barracas de reconhecimento de firma macOS                          | Certifique-se de `APPLE_*` vars sejam exportados, não apenas em `.env`                                                                                                 |
| aviso Windows SmartScreen                                          | Assine com EV cert ou os usuários cliquem com o botão direito em → "Executar mesmo assim"                                                                              |
| O teste de fumaça falha com porta em uso                           | Pare qualquer servidor de desenvolvimento local em 20128 antes de executar `electron:smoke:packaged`                                                                   |

## Veja também

- [SETUP_GUIDE](./SETUP_GUIDE.md)
- [RELEASE_CHECKLIST](../ops/RELEASE_CHECKLIST.md)
- Fonte: `electron/main.js`, `electron/preload.js`, `electron/package.json`
- Ajudantes: `scripts/build/prepare-electron-standalone.mjs`, `scripts/dev/smoke-electron-packaged.mjs`
