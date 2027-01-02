# 📖 Setup Guide — OmniRoute (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/SETUP_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/SETUP_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/SETUP_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/SETUP_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/SETUP_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/SETUP_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/SETUP_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/SETUP_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/SETUP_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/SETUP_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/SETUP_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/SETUP_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/SETUP_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/SETUP_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/SETUP_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/SETUP_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/SETUP_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/SETUP_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/SETUP_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/SETUP_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/SETUP_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/SETUP_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/SETUP_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/SETUP_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/SETUP_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/SETUP_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/SETUP_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/SETUP_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/SETUP_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/SETUP_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/SETUP_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/SETUP_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/SETUP_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/SETUP_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/SETUP_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/SETUP_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/SETUP_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/SETUP_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/SETUP_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/SETUP_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/SETUP_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/SETUP_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/SETUP_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/SETUP_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/SETUP_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/SETUP_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/SETUP_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/SETUP_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/SETUP_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/SETUP_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/SETUP_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/SETUP_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/SETUP_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/SETUP_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/SETUP_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/SETUP_GUIDE.md)

---

> Referência completa de configuração do OmniRoute. Para a versão rápida, consulte o [Início Rápido no README](../README.md#-quick-start).

## Índice

- [Métodos de instalação](#install-methods)
- [Configuração da ferramenta CLI](#cli-tool-configuration)
- [Configuração do protocolo (MCP + A2A)](#protocol-setup-mcp--a2a)
- [Configuração de tempo limite](#timeout-configuration)
- [Modo de porta dividida](#split-port-mode)
- [Linux nulo (xbps-src)](#void-linux-xbps-src-template)
- [Atualizando](#updating)
- [Desinstalando](#uninstalling)

---

<a id="install-methods"></a>

## Métodos de instalação

### npm (recomendado)

```bash
npm install -g --ignore-scripts --include=optional omniroute
omniroute
```

O painel abre em `http://localhost:20128` e API base URL é `http://localhost:20128/v1`.

> **utilizadores npm:** O comando ignora os scripts de instalação de pacotes propositadamente. Os pacotes já carregam os ficheiros nativos pré-construídos. Para saber como verificá-los, consulte [npm install-scriptsblocked](./TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).

### pnpm

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core
omniroute
```

> **utilizadores pnpm:** o sinalizador `--allow-build` é necessário para ativar os scripts de construção nativos para `better-sqlite3` e `@swc/core`. O comando `pnpm approve-builds -g` não é compatível com instalações globais no pnpm v11.

### Arco Linux (AUR)

```bash
yay -S omniroute-bin
systemctl --user enable --now omniroute.service
```

O [pacote AUR](https://aur.archlinux.org/packages/omniroute-bin) instala OmniRoute e fornece um serviço de utilizador systemd.

### Da fonte

```bash
npm install
PORT=20128 DASHBOARD_PORT=20129 NEXT_PUBLIC_BASE_URL=http://localhost:20129 npm run dev
```

> **nota Windows :** Por predefinição, OmniRoute utiliza `%APPDATA%\omniroute` quando o diretório `%USERPROFILE%\.omniroute` herdado não está presente. Configure `DATA_DIR` para escolher um local de diretório de dados diferente.

<!-- -->

> **Nota:** `npm install` gera automaticamente `.env` a partir de `.env.example` na primeira execução. As instalações subsequentes não substituirão um `.env` existente, pelo que as personalizações serão preservadas. Para propagar novamente, apague `.env` antes de executar novamente.

### Docker

Consulte o [Guia Docker](./DOCKER_GUIDE.md) para obter a configuração completa Docker, incluindo os perfis do HTTPS Compose e Caddy .

### Aplicação desktop (Electron)

OmniRoute fornece um invólucro de desktop construído no Electron 41 + electron-builder 26.10. Scripts disponíveis (raiz do espaço de trabalho):

```bash
npm run electron:dev          # Run desktop with hot-reload
npm run electron:build        # Build for current OS (auto-detected)
npm run electron:build:win    # Windows installer (NSIS + portable)
npm run electron:build:mac    # macOS (dmg + zip, arm64+x64)
npm run electron:build:linux  # Linux (AppImage + deb + rpm)
npm run electron:smoke:packaged  # Smoke-test packaged build
```

As versões dos instaladores de desktop estão anexadas às versões GitHub. Para o aprofundamento completo Electron (assinatura, ponte IPC, distros), ver [`ELECTRON_GUIDE.md`](./ELECTRON_GUIDE.md) _(criado numa fase posterior)_.

### Servidor sem cabeça (CI/automation)

Para definições autónomas (Docker, Kubernetes, CI), utilize:

```bash
omniroute setup --non-interactive
omniroute providers test-batch
```

Combinado com as vars env (`INITIAL_PASSWORD`, `OMNIROUTE_WS_BRIDGE_SECRET`, etc.), isto permite criar uma instância OmniRoute totalmente programável por script.

### Opções CLI

| Comando                 | Descrição                                                                     |
| ----------------------- | ----------------------------------------------------------------------------- |
| `omniroute`             | Iniciar servidor (`PORT=20128`, API e dashboard na mesma porta)               |
| `omniroute setup`       | Integração guiada CLI para a password e primeiro fornecedor                   |
| `omniroute doctor`      | Execute verificações de integridade locais sem iniciar o servidor             |
| `omniroute providers`   | Descubra, liste, valide e teste fornecedores do CLI                           |
| `omniroute config`      | configuração da ferramenta CLI lista —, obter, definir, validar configurações |
| `omniroute status`      | Versão — do painel de estado offline, DB, ferramentas, configuração           |
| `omniroute logs`        | Transmitir logs de utilização do API (suporta `--follow`)                     |
| `omniroute update`      | Verifique ou aplique atualizações OmniRoute                                   |
| `omniroute provider`    | Gerir ligações de fornecedores — adicionar, listar, remover, testar, padrão   |
| `omniroute --port 3000` | Defina a porta canonical/API para 3000                                        |
| `omniroute --mcp`       | Inicie o servidor MCP (transporte stdio)                                      |
| `omniroute --no-open`   | Não abra o browser automaticamente                                            |
| `omniroute --help`      | Mostrar ajuda                                                                 |

A configuração headless pode ser programada com sinalizadores ou variáveis de ambiente:

```bash
omniroute setup --non-interactive --password "$OMNIROUTE_PASSWORD"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY"
omniroute setup --non-interactive --add-provider --provider openai --api-key "$OPENAI_API_KEY" --test-provider
```

Execute diagnósticos locais sem abrir o painel:

```bash
omniroute doctor
omniroute doctor --json
omniroute doctor --no-liveness
```

Gerir fornecedores de SSH ou scripts sem abrir o painel:

```bash
omniroute providers available
omniroute providers available --search openai
omniroute providers available --category api-key
omniroute providers list
omniroute providers test <id-or-name>
omniroute providers test-all
omniroute providers validate
```

---

## Configuração da ferramenta CLI

### 1) Ligue fornecedores e crie chave API

1. Abra o Dashboard → `Providers` e ligue pelo menos um fornecedor (chave OAuth ou API ).
2. Abra o Dashboard → `Endpoints` e crie uma chave API.
3. (Opcional) Abra o Dashboard → `Combos` e defina a sua cadeia de fallback.

### 2) Aponte a sua ferramenta de codificação

```txt
Base URL: http://localhost:20128/v1
API Key:  [copy from Endpoint page]
Model:    if/qwen3.8-max-preview (or any provider/model prefix)
```

Se o seu editor não conseguir enviar `Authorization: Bearer ...`, utilize a base de compatibilidade tokenizada:

```txt
Base URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/
Models URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/models
Chat URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/chat/completions
Ollama Tags URL: http://localhost:20128/api/v1/vscode/YOUR_KEY/api/tags
```

O registo de pedidos e o histórico de utilização armazenam estes caminhos com `[redacted]` no lugar da chave. Um proxy reverso ou um registo de acesso à frente do OmniRoute ainda vê o URL completo, por isso prefira o cabeçalho `Authorization` sempre que o editor o puder enviar.

Funciona com Claude Code, Codex CLI, Cursor, Cline, OpenClaw, OpenCode e SDKs compatível com OpenAI.

#### Configuração automática com `setup-*`

Em vez de colar o URL base e a chave manualmente, deixe OmniRoute escrever a configuração de cada ferramenta no catálogo de modelos ativos. Um comando por ferramenta:

```bash
omniroute setup-codex        # ~/.codex/<name>.config.toml profiles
omniroute setup-claude       # ~/.claude/profiles/<name>/settings.json
omniroute setup-opencode     # ~/.config/opencode/opencode.json (openai-compatible)
omniroute setup-cline        # Cline CLI + VS Code extension settings
omniroute setup-kilo         # Kilo Code
omniroute setup-continue     # ~/.continue/config.yaml (Continue / cn)
omniroute setup-cursor       # prints Cursor's in-app steps
omniroute setup-roo          # Roo Code import + autoImport pointer
omniroute setup-crush        # ~/.config/crush/crush.json
omniroute setup-zed          # ~/.config/zed/settings.json (openai_compatible)
omniroute setup-goose        # ~/.config/goose/config.yaml
omniroute setup-aider        # ~/.aider.conf.yml
omniroute setup-qwen         # ~/.qwen/settings.json + ~/.qwen/.env
```

Cada um aceita `--remote <url> --api-key <key>` para configurar uma ferramenta local em relação a um** remoto** OmniRoute, mais `--dry-run` para visualizar. Para iniciar um CLI com o ambiente correto injetado e sem configuração escrita, utilize o iniciador genérico `omniroute run <target>` (claude, codex, aider, goose, opencode, qwen, gemini); os lançadores herdados por ferramenta `omniroute launch` (Claude Code) e `omniroute launch-codex` (Codex) continuam disponíveis.

Para a tabela completa (o que cada comando escreve, cada sinalizador, local versus remoto, convenções `/v1` de URL base), consulte** [Integrações CLI](./CLI-INTEGRATIONS.md)** .

Para configuração detalhada por ferramenta (Claude Code, Codex CLI, Cursor, Cline, OpenClaw, Kilo Code, Copilot e mais), consulte o dedicado** [Guia de ferramentas CLI](../reference/CLI-TOOLS.md)** .

---

## Configuração do protocolo (MCP + A2A)

### Configuração MCP (protocolo de contexto do modelo)

Inicie o transporte MCP no modo stdio:

```bash
omniroute --mcp
```

Fluxo de validação recomendado:

```bash
# 1. Start MCP server
omniroute --mcp

# 2. From your MCP client, call:
omniroute_get_health        # Should return system health
omniroute_list_combos       # Should return active combos

# 3. Or run the full E2E suite:
npm run test:protocols:e2e
```

#### Configuração do cliente MCP

**Claude Code:**

Claude Code liga-se por HTTP, que `omniroute --mcp` (stdio) não inicia. O transporte HTTP está desativado por defeito: ative-o primeiro no servidor em execução. Quando o login do painel está ativado, um pedido sem credencial obtém `401`, pelo que passa uma chave API que contém `mcp:connect` (ou `manage`); uma chave sem `manage`/`admin` também necessita do âmbito de cada ferramenta (consulte [os escopos da ferramenta MCP Server → MCP](../frameworks/MCP-SERVER.md#mcp-tool-scopes) ).

```bash
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer your-key"
```

**Cursor / Cline:**

Adicione às definições do MCP (stdio, com a chave para que o chamador tenha um principal):

```json
{
  "mcpServers": {
    "omniroute": {
      "command": "omniroute",
      "args": ["--mcp"],
      "env": {
        "OMNIROUTE_API_KEY": "your-key",
        "OMNIROUTE_BASE_URL": "http://localhost:20128"
      }
    }
  }
}
```

Ou, quando `mcpTransport` for `streamable-http` (configure-o em `/dashboard/mcp` ou com `omniroute mcp enable --transport streamable-http`), aponte a entrada do servidor MCP remoto do cliente para `http://localhost:20128/api/mcp/stream`.

A chave viaja como `Authorization: Bearer <api-key>` (consulte [MCP Server → Acesso remoto](../frameworks/MCP-SERVER.md#remote-access-manage-scope-bypass) para hosts remotos; uma chave remota necessita `mcp:connect` mais os seus escopos read/write ).

**Documentação completa MCP :** Ferramentas [MCP Server README](../../open-sse/mcp-server/README.md) —, configurações IDE, clientes Python/TS/Go. Referência do operador para as ferramentas CCR/dedup de compressão (marcadores, pré-requisitos, escopos por ferramenta, paginação de recuperação, diagnóstico): [Mecanismos de compressão → Pré-requisitos/guia do operador](../compression/COMPRESSION_ENGINES.md#prerequisites--operator-guide-ccr--session-dedup).

### Configuração A2A (protocolo agente para agente)

Verifique o cartão do agente:

```bash
curl http://localhost:20128/.well-known/agent.json
```

Enviar uma tarefa:

```bash
curl -X POST http://localhost:20128/a2a \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":"quickstart","method":"message/send","params":{"skill":"quota-management","messages":[{"role":"user","content":"Give me a short quota summary."}]}}'
```

**Documentação completa A2A :** [A2A Server README](../../src/lib/a2a/README.md) — JSON-RPC 2.0, competências, streaming, ciclo de vida das tarefas.

---

## Configuração de tempo limite

### Tempos limite básicos

Para a maioria das implementações, só precisa destas duas variáveis:

| Variável                 | Predefinição               | Finalidade                                                                                                                                                                                |
| ------------------------ | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `REQUEST_TIMEOUT_MS`     | `600000`                   | Linha de base partilhada para o tempo limite de início de resposta upstream, tempos limites ocultos de Undici, pedidos de impressão digital TLS e tempos limites API bridge request/proxy |
| `STREAM_IDLE_TIMEOUT_MS` | herda `REQUEST_TIMEOUT_MS` | Intervalo máximo entre blocos de streaming antes de OmniRoute abortar o fluxo SSE                                                                                                         |

A compatibilidade com versões anteriores é preservada: `FETCH_TIMEOUT_MS`, `API_BRIDGE_PROXY_TIMEOUT_MS` e outras variáveis de tempo limite por camada existentes ainda funcionam e substituem a linha de base partilhada.

### Notas específicas do prestador

Para upstreams compatíveis com Claude Code(`anthropic-compatible-cc-*`), OmniRoute deriva o cabeçalho `X-Stainless-Timeout` de saída do tempo limite de pesquisa resolvido para que os tempos limite de leitura do lado do fornecedor permaneçam alinhados com a sua configuração de ambiente.

Para proxies reversos compatíveis Claude Code de terceiros, OmniRoute mantém o conjunto `anthropic-beta` padrão conservador e, quando `Client Cache Control` é deixado em `Auto`, apenas encaminha os marcadores `cache_control` fornecidos pelo cliente. Ative a alternância "Ativar beta de pensamento de escrita" por ligação apenas quando o upstream exigir especificamente fluxos de pensamento Claude editados.

### Substituições avançadas de tempo limite

| Variável                                 | Predefinição                               | Finalidade                                                                                     |
| ---------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `FETCH_TIMEOUT_MS`                       | herda `REQUEST_TIMEOUT_MS`                 | Tempo limite de início de resposta upstream utilizado até à chegada dos cabeçalhos de resposta |
| `FETCH_HEADERS_TIMEOUT_MS`               | herda `FETCH_TIMEOUT_MS`                   | Limite de tempo Undici para receção de cabeçalhos de resposta a montante                       |
| `FETCH_BODY_TIMEOUT_MS`                  | herda `FETCH_TIMEOUT_MS`                   | Limite de tempo Undici entre partes do corpo a montante (`0` desativa)                         |
| `FETCH_CONNECT_TIMEOUT_MS`               | `30000`                                    | Undici TCP tempo limite de ligação                                                             |
| `FETCH_KEEPALIVE_TIMEOUT_MS`             | `4000`                                     | Tempo limite do socket keep-alive inativo Undici                                               |
| `TLS_CLIENT_TIMEOUT_MS`                  | herda `FETCH_TIMEOUT_MS`                   | Tempo limite para pedidos de impressão digital TLS feitos através do `wreq-js`                 |
| `API_BRIDGE_PROXY_TIMEOUT_MS`            | herda `REQUEST_TIMEOUT_MS` ou `600000`     | Tempo limite para o encaminhamento do proxy `/v1` da porta API para a porta do painel          |
| `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS`   | `max(API_BRIDGE_PROXY_TIMEOUT_MS, 300000)` | Tempo limite de pedido de entrada no servidor ponte API                                        |
| `API_BRIDGE_SERVER_HEADERS_TIMEOUT_MS`   | `60000`                                    | Tempo limite do cabeçalho de entrada no servidor ponte API                                     |
| `API_BRIDGE_SERVER_KEEPALIVE_TIMEOUT_MS` | `5000`                                     | Tempo limite de atividade no servidor ponte API                                                |
| `API_BRIDGE_SERVER_SOCKET_TIMEOUT_MS`    | `0`                                        | Tempo limite de inatividade do socket no servidor ponte API (`0` desativa-o)                   |

> **Nota:** Para pedidos de streaming, `FETCH_TIMEOUT_MS` cobre apenas a configuração da ligação/espera pela primeira resposta upstream. Assim que o fluxo estiver ativo, OmniRoute apenas abortará numa paragem real (`STREAM_IDLE_TIMEOUT_MS`) ou inatividade do corpo Undici (`FETCH_BODY_TIMEOUT_MS`).

### Compatibilidade com proxy reverso

Se executar OmniRoute atrás de Nginx, Caddy, Cloudflare ou outro proxy reverso, certifique-se de que os tempos limite do proxy também são superiores aos tempos limite OmniRoute stream/fetch.

Um proxy também corta uma ligação que permanece silenciosa durante muito tempo. O tempo que uma resposta permanece em silêncio depende do seu tipo:

- UM** caudal** não está em silêncio. OmniRoute envia uma pulsação a cada 15 s (`SSE_HEARTBEAT_INTERVAL_MS`, `0` desliga). É um Anthropic `ping`, um pedaço OpenAI sem opções (um pedaço vazio na rota Gemini ) ou um evento Responses `response.in_progress`. Para outros formatos de fluxo, a pulsação é uma linha de comentário `:` e é enviada apenas quando `OMNIROUTE_SSE_COMMENTS=on`.
- UM** sem streaming** a resposta fica em silêncio até estar pronta. OmniRoute não envia nada durante esse período, a menos que defina `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. Aplica-se a `/v1/messages`, `/v1/responses` e `/v1/chat/completions`.

Estes sinais não são adicionados quando um sidecar do Bifrost, ou um fornecedor definido em `OMNIROUTE_SELF_HOSTED_PROVIDERS`, responde `/v1/chat/completions` ou quando o Bifrost transmite `/v1/messages`. Aí, defina o limite do proxy acima do silêncio mais longo do upstream.

| Limite                                   | O que corta                                                    | O que fazer                                                                                                                                                                                                                                         |
| ---------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nginx `proxy_read_timeout` (padrão 60 s) | Uma ligação sem qualquer byte do OmniRoute durante tanto tempo | Os fluxos permanecem abertos por causa dos batimentos cardíacos. Para respostas sem streaming, defina-o acima da resposta mais lenta ou defina `OMNIROUTE_NONSTREAM_KEEPALIVE_MS`. O [guia VM](../ops/VM_DEPLOYMENT_GUIDE.md) utiliza `600s`.       |
| Cloudflare (erro 524)                    | Uma ligação sem byte do OmniRoute durante 125 segundos         | Defina `OMNIROUTE_NONSTREAM_KEEPALIVE_MS=60000`. Após este período, OmniRoute envia primeiro `200`. Um erro tardio chega como um corpo de erro JSON sob este `200`. Apenas as zonas Enterprise podem aumentar o limite, até 6.000 segundos.         |
| `requestTimeout` do servidor principal   | Um pedido que o cliente não terminou de enviar após 300 s      | Nada. É o padrão do Node e OmniRoute não o configura no servidor principal. Não corta uma solicitação concluída e aguarda uma resposta lenta. No modo de porta dividida, a porta API utiliza `API_BRIDGE_SERVER_REQUEST_TIMEOUT_MS` (tabela acima). |

`OMNIROUTE_NONSTREAM_KEEPALIVE_MS` está desativado por defeito. Ver [ENVIRONMENT.md](../reference/ENVIRONMENT.md) para o texto completo.

---

## Modo de Portas Separadas

Execute a API e o Painel em portas separadas para cenários avançados (proxy inverso, redes de contentores):

```bash
PORT=20128 DASHBOARD_PORT=20129 omniroute
# API:    http://localhost:20128/v1
# Painel: http://localhost:20129
```

---

## Modelo Linux vazio (xbps-src)

Para utilizadores do Void Linux, pode construir um pacote nativo utilizando `xbps-src`. Guarde este bloco como `srcpkgs/omniroute/template`:

```bash
# Template file for 'omniroute'
pkgname=omniroute
version=3.8.0
revision=1
hostmakedepends="nodejs python3 make"
depends="openssl"
short_desc="Universal AI gateway with smart routing for multiple LLM providers"
maintainer="zenobit <zenobit@disroot.org>"
license="MIT"
homepage="https://github.com/cheaper-inference/OmniRoute"
distfiles="https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz"
# Regenerate the checksum for each release with:
#   curl -L -o /tmp/omniroute.tar.gz "https://github.com/cheaper-inference/OmniRoute/archive/refs/tags/v${version}.tar.gz" && sha256sum /tmp/omniroute.tar.gz
checksum=PLACEHOLDER_REGENERATE_PER_RELEASE
system_accounts="_omniroute"
omniroute_homedir="/var/lib/omniroute"
export NODE_ENV=production
export npm_config_engine_strict=false
export npm_config_loglevel=error
export npm_config_fund=false
export npm_config_audit=false

do_build() {
  local _gyp_arch
  case "$XBPS_TARGET_MACHINE" in
    aarch64*) _gyp_arch=arm64 ;;
    armv7*|armv6*) _gyp_arch=arm ;;
    i686*) _gyp_arch=ia32 ;;
    *) _gyp_arch=x64 ;;
  esac

  NODE_ENV=development npm ci --ignore-scripts
  npm run build
  cp -r .next/static .next/standalone/.next/static
  [ -d public ] && cp -r public .next/standalone/public || true

  local _node_gyp=/usr/lib/node_modules/npm/node_modules/node-gyp/bin/node-gyp.js
  (cd node_modules/better-sqlite3 && node "$_node_gyp" rebuild --arch="$_gyp_arch")

  local _bs3_release=.next/standalone/node_modules/better-sqlite3/build/Release
  mkdir -p "$_bs3_release"
  cp node_modules/better-sqlite3/build/Release/better_sqlite3.node "$_bs3_release/"

  rm -rf .next/standalone/node_modules/@img

  for _mod in pino-abstract-transport split2 process-warning; do
    cp -r "node_modules/$_mod" .next/standalone/node_modules/
  done
}

do_check() {
  npm run test:unit
}

do_install() {
  vmkdir usr/lib/omniroute/.next
  vcopy .next/standalone/. usr/lib/omniroute/.next/standalone

  for _d in \
    .next/standalone/.next/server/app/dashboard \
    .next/standalone/.next/server/app/dashboard/settings \
    .next/standalone/.next/server/app/dashboard/providers; do
    touch "${DESTDIR}/usr/lib/omniroute/${_d}/.keep"
  done

  cat > "${WRKDIR}/omniroute" <<'EOF'
#!/bin/sh
export PORT="${PORT:-20128}"
export DATA_DIR="${DATA_DIR:-${XDG_DATA_HOME:-${HOME}/.local/share}/omniroute}"
export APP_LOG_TO_FILE="${APP_LOG_TO_FILE:-false}"
mkdir -p "${DATA_DIR}"
exec node /usr/lib/omniroute/.next/standalone/server.js "$@"
EOF
  vbin "${WRKDIR}/omniroute"
}

post_install() {
  vlicense LICENSE
}
```

---

## Atualizando

Estes passos atualizam um npm install global (`npm install -g omniroute`). O comando `omniroute update` executa `npm install -g`.

1. **Faça cópias de segurança dos seus dados.** A atualização apenas faz uma cópia dos ficheiros do programa CLI. Não copia o seu banco de dados.

   ```bash
   omniroute backup
   omniroute restore --list   # shows the backup ids
   ```

2. **Verifique se existe uma nova versão.**

   ```bash
   omniroute update --check
   ```

   O código de saída é `0` quando está atualizado. É `1` quando existe uma versão mais recente ou quando a versão mais recente não pode ser lida.

3. **Aplique a atualização.**

   ```bash
   omniroute update --apply
   ```

   `--apply` não pede confirmação. Adicione `--dry-run` para ver o comando de instalação sem o executar. Para atualizar manualmente, execute o mesmo comando executado pelo atualizador:

   ```bash
   npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
   ```

4. **Reinicie o servidor.** Um servidor em execução mantém a versão antiga até ser reiniciado.

   ```bash
   omniroute restart
   ```

   Se iniciou o servidor com `--port`, forneça aqui o mesmo `--port`. Se o systemd ou o pm2 executarem o servidor, reinicie-o com esta ferramenta.

Para obter a recuperação automática, adicione o sinalizador à própria atualização: `omniroute update --apply --rollback-on-failure`. Se a nova versão não iniciar, o atualizador volta a colocar a versão anterior e os seus dados. O sinalizador não repara uma atualização que já falhou sem ele. Funciona para um npm install global no Linux com um serviço daemon. Consulte [Recuperar de uma atualização com falha](./CLI-INTEGRATIONS.md#recovering-from-a-failed-update---rollback-on-failure).

Para restaurar um backup de dados, pare primeiro o servidor. `omniroute restore` recusa-se a executar enquanto o servidor está ativo.

```bash
omniroute stop
omniroute restore <backup-id>
```

---

## Desinstalação

| Comando                  | Ação                                                                                                |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| `npm run uninstall`      | Remove a aplicação do sistema, mas **mantém a base de dados e as configurações** em `~/.omniroute`. |
| `npm run uninstall:full` | Remove a aplicação E **elimina permanentemente todas as configurações, chaves e bases de dados**.   |

> Para obter instruções detalhadas de desinstalação para todos os métodos, consulte [UNINSTALL.md](./UNINSTALL.md).
