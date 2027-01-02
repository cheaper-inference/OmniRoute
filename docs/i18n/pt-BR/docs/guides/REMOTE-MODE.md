# Remote Mode (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Execute o `omniroute` CLI em seu laptop enquanto o próprio OmniRoute é executado em outro lugar (um VPS, um servidor doméstico, outra máquina em sua Tailnet). Você efetua login uma vez com `omniroute connect` e, a partir de então, os comandos CLI direcionam os mesmos comandos — do servidor remoto, a mesma saída, apenas executados no controle remoto. Alguns só podem agir na máquina em que são executados: consulte [Comandos que ficam na sua máquina](#commands-that-stay-on-your-machine).

Não há uma segunda ferramenta para instalar: o modo remoto é o `omniroute` CLI plus com escopo regular** fichas de acesso** .

```bash
# the normal CLI
npm install -g --ignore-scripts --include=optional omniroute

omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Como funciona

```
seu laptop                               OmniRoute remoto (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (senha → token)             │
│  contexto: vps     │ ───────────────►  │ emite um token de acesso       │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ todas as rotas de gerenciamento│
│ grava configurações│ ◄───────────────  │ verificadas conforme o escopo  │
│ LOCALMENTE         │                   └───────────────────────────────┘
└────────────────────┘
```

- **Contextos** armazenam um servidor cada (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` alterna o servidor ativo; `default` é local.
- **Tokens de acesso** (`oma_live_…`) autorizam comandos de gerenciamento. Eles são
  diferentes das chaves da API de inferência (`sk-…`, usadas para `/v1/chat/completions`).
- Somente o hash SHA-256 de um token é armazenado no servidor. O texto simples é exibido
  **uma única vez**, na criação.

---

## Conectando

### Com a senha de gerenciamento (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

O fluxo de senha cria um** administrador** token por padrão (você mantém a senha, então já tem controle total). Downscope com `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opções: `--port <p>` (quando o host não possui nenhum), `--name <ctx>` (nome do contexto), `--scope read|write|admin`. Um URL completo é respeitado como está: `omniroute connect https://omni.example.com`.

Quando o servidor tem a autenticação de dois fatores do painel habilitada (Configurações → Security), apenas a senha é recusada: o CLI então solicita o código do aplicativo autenticador (ou um código de recuperação). Passe antecipadamente com `--totp <code>` para uso não interativo.

O fluxo de senha segue a política de login do painel. Quando OIDC é o único caminho de login ou o login somente com chave de acesso está ativado, `omniroute connect` é recusado com `403` da mesma forma que um login com senha do painel; no modo somente chave de acesso, ele ainda funciona no próprio host. Use um token pré-gerado (próxima seção).

### Com um token pré-gerado

Gere um token com escopo definido no painel (ou com `omniroute tokens create`) e cole-o — sem necessidade de senha:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

O CLI o valida via `GET /api/cli/whoami` e o salva como contexto ativo.

---

## Escopos

Três níveis, hierárquicos (`admin ⊃ write ⊃ read`):

| Escopo  | Pode fazer                                                                               |
| ------- | ---------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`                |
| `write` | ler**+** configure/apply — `setup-codex`, `config set`, combos                           |
| `admin` | escrever**+** gerenciar — `tokens` CRUD, adicionar provedores, serviços, política, oauth |

O servidor infere o escopo que cada rota requer do método HTTP (`GET` → read, mutações → write) além de uma lista de permissões de administrador para superfícies sensíveis (`/api/cli/tokens`, `/api/providers` e `/api/provider-nodes` mutações, `/api/oauth`, `/api/services`,…). Consulte [Autenticação de gerenciamento](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Um token com escopo insuficiente recebe `403` com uma mensagem clara.

> Rotas que geram processos (`/api/services/*`, `/api/mcp/*`,…) permanecem** somente loopback** — um token remoto nunca pode alcançá-los, independentemente do escopo.

---

## Comandos que ficam na sua máquina

Esses comandos funcionam no banco de dados, nos arquivos ou nos processos da máquina em que são executados:

| Comando                                                                                                                                                            | Para o servidor remoto, use                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` alcança um nó compatível) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                               |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                  |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                 |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                      |
| `status`                                                                                                                                                           | `health`                                                         |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | o mesmo comando, naquela máquina                                 |

Quando você nomeia um servidor remoto com `--context` ou `--base-url`, eles param, não alteram nada e imprimem o comando a ser usado. Quando vem apenas do contexto ativo ou do ambiente, `keys add`, `keys list`, `keys remove` e `providers rotate` param também; os outros agem na sua máquina e dizem isso.

`keys add`, `keys list`, `keys remove`, `providers rotate` e os comandos `combo` acessam o banco de dados da sua máquina somente quando o destino é o próprio servidor da sua máquina e esse servidor está desligado. Os três comandos `keys` também fazem isso quando o servidor não possui a rota necessária. O próprio servidor da sua máquina significa um endereço de loopback em `PORT` (padrão `20128`), `DASHBOARD_PORT` ou `API_PORT`. Qualquer outra porta de loopback pode ser um túnel para um servidor remoto, portanto conta como um. Um túnel em uma das portas da sua máquina não pode ser diferenciado: feche-o antes de executar estes comandos.

Se você alterar `PORT` depois de salvar um contexto, o contexto `default` manterá a porta antiga e também contará como um servidor remoto. Salve um contexto com a nova porta e mude para ela:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Conectando o Antigravity em uma instalação remota

O Antigravity usa a tela de consentimento firstparty/nativeapp do Google. O Google só
libera o código de autorização quando o **redirecionamento de loopback**
(`http://127.0.0.1:<port>/callback`) está **acessível pelo navegador que
aprova o login**. Em uma instalação em um VPS remoto, esse loopback existe no
servidor, não na sua máquina, portanto a tela de consentimento **fica travada para sempre e nunca
emite um código** — o fallback normal de "colar a URL de callback" não tem nada para
colar. (Essa é uma restrição do Google: o mesmo travamento ocorre em qualquer proxy
que usa o cliente desktop Antigravity incluído, não apenas no OmniRoute.)

O painel detecta isso antes que você fique travado: abrir **Providers → Antigravity →
Connect** a partir de um endereço que não seja localhost substitui o aviso genérico "copie a URL de callback"
pelas duas soluções abaixo, cada uma já preenchida com seu host e sua porta.
(Um endereço de LAN também conta — `192.168.x.x` não é localhost no que diz respeito a esse callback.)

Há duas maneiras compatíveis de conectar o Antigravity a um OmniRoute remoto.

### Opção A — auxiliar de login local (recomendado)

Execute o OAuth no **seu próprio computador**, onde `127.0.0.1` está acessível. O auxiliar
se comunica diretamente com o Google, portanto o consentimento é concluído onde isso
não seria possível pela versão do painel.

**Se você já estiver conectado** (`omniroute connect <host>`), não há nada para
copiar — o auxiliar entrega a credencial a essa instalação para você:

```bash
# Na sua máquina LOCAL (requer Node.js + um navegador):
omniroute connect 192.168.0.15        # uma vez — gera um token de contexto com escopo de administrador
npx omniroute login antigravity
#   ↳ abre o consentimento do Google, captura o callback em uma porta de loopback local,
#     realiza a troca e envia a credencial via POST para o contexto ativo:
#
#   Antigravity conectado em http://192.168.0.15:20128 (conexão abc123).
#   Não há nada para colar — você pode fechar este terminal.
```

O envio acontece automaticamente sempre que o contexto ativo aponta para outra
máquina. Force qualquer uma das opções com `--push` / `--no-push` ou direcione para um
contexto específico com `--context <name>`.

**Se sua máquina não conseguir acessar o VPS** (bloqueado por firewall, sem SSH, estação isolada),
o auxiliar ainda funcionará — ele só _precisa_ do Google. Use `--no-push` ou simplesmente deixe o
envio falhar: como fallback, ele exibe o blob em vez de descartar uma
autorização que você já concluiu.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Depois, no painel **remoto**: **Providers → Antigravity → Connect**, cole
o blob `omniroute-cred-v1.…` no campo da **Etapa 2** (ele aceita uma
URL de callback ou um blob de credencial). O OmniRoute o decodifica, executa a integração
do Cloud Code no servidor e mantém a conexão.

> O blob contém um token de atualização — trate-o como uma senha. No fluxo de envio, ele
> é enviado uma vez pela conexão autenticada do seu contexto; no fluxo de colagem, pela
> conexão do painel. De qualquer forma, ele é armazenado criptografado em repouso, e um
> envio bem-sucedido nunca o exibe no seu terminal.

Opções: `--no-browser` (exibe a URL em vez de abri-la automaticamente), `--port <n>`
(fixa a porta de loopback), `--timeout <ms>`, `--push` / `--no-push` (substitui a
entrega automática), `--context <name>` (direciona para um contexto específico).

### Opção B — túnel de encaminhamento local via SSH

Se você tiver acesso SSH ao VPS, encaminhe a porta do painel para que o
callback de loopback seja resolvido de volta para o servidor por meio do túnel:

```bash
# Na sua máquina LOCAL:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# depois, abra http://localhost:20128 no seu navegador LOCAL e conecte o Antigravity
# normalmente — o redirecionamento para 127.0.0.1:20128/callback agora chega ao VPS via SSH.
```

Como você acessa o painel por `localhost:20128`, o consentimento do Google
é concluído e o callback é entregue ao servidor pelo mesmo túnel —
nenhum blob é necessário. Mantenha o túnel aberto até que a conexão seja exibida como ativa.

Diferentemente dos provedores com loopback fixo abaixo, **um encaminhamento é suficiente** aqui: o
callback do Antigravity usa a própria porta do painel, portanto não há uma segunda
porta específica do provedor para encaminhar.

> Uma alternativa totalmente headless (sem auxiliar e sem túnel) é configurar suas **próprias**
> credenciais da Web do Google OAuth + uma URL base pública; consulte as variáveis de ambiente
> OAuth do provedor. As duas opções acima não exigem nenhuma configuração adicional do Google.

---

## Conectando Codex / Grok em uma instalação remota (provedores de loopback fixo)

Codex, xAI (`xai-oauth`) e Grok CLI (`grok-cli`) registram um** fixo** loopback `redirect_uri` com seu aplicativo OAuth upstream. OmniRoute não pode alterá-lo — o provedor sempre envia o navegador de volta para o mesmo endereço codificado:

| Provedor    | Retorno de chamada corrigido para o qual o provedor redireciona |
| ----------- | --------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                           |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                               |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                               |

`localhost` significa** a máquina executando o navegador** , enquanto o servidor de retorno de chamada PKCE do OmniRoute escuta no** do servidor** loopback. Abra o painel em um endereço LAN como `http://192.168.0.15:20128` e os dois nunca se encontrarão: o código de autorização é entregue ao `localhost:1455` do seu próprio laptop, onde nada está escutando, e o provedor falha no login sem revelar um erro.

O painel detecta isso antes de abrir o pop-up e mostra o comando do túnel em vez de permitir que o login falhe silenciosamente (#8046).

### Corrigir — para frente** ambos** portos

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Dois encaminhamentos são necessários, e o encaminhamento de apenas um ainda falha:

- **`20128`** (a porta do painel) torna a origem true-localhost, que é o que faz OmniRoute iniciar o servidor de retorno de chamada PKCE — uma origem LAN nunca atinge essa ramificação.
- **`1455`** (a porta fixa de retorno de chamada do provedor) é para onde o navegador é enviado de volta; ele precisa fazer um túnel até o loopback do servidor.

Troque `1455` por `56121`/`56122` ao conectar xAI ou Grok CLI e `20128` pela porta real do painel. Mantenha o túnel aberto até que a conexão apareça como ativa.

> **Sem acesso SSH ?** Codex e Grok CLI também aceitam um token colado — o** Colar chave API** /** Importar auth.json** guia na caixa de diálogo de conexão. Esse caminho não tem retorno de chamada de loopback, portanto funciona em qualquer origem. Codex também aceita um token de acesso simples ou um blob de sessão `~/.codex/auth.json`. Um token de acesso pessoal Codex opaco (`at-...`) vai para o** Token de acesso** guia. A conta é verificada antes de o token ser salvo. O token tem vida útil finita e deve ser rotacionado, mesmo quando o emissor não oferece vencimento. A exclusão da conexão local não revoga o token upstream. Revogue-o em <https://chatgpt.com/admin/access-tokens>. Isto é compatibilidade com uma credencial oficial para uma implantação privada confiável, não um endosso. A página dedicada do token de acesso descreve atualmente os espaços de trabalho Business e Enterprise; os documentos genéricos de autenticação Codex ainda descrevem o Enterprise.

---

## Gerenciando tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ exibe o segredo UMA ÚNICA vez: copie agora
omniroute tokens list                 # mascarados: id, nome, escopo, prefixo, status, expiração
omniroute tokens revoke <id|prefix>   # revoga imediatamente
omniroute tokens scopes               # explica os três escopos
```

Os comandos de `tokens` exigem uma credencial de **admin**. Você também pode gerenciar tokens no painel, em **Configurações → Tokens de acesso** (criar, revogar, copiar uma única vez).

Um token nunca pode ser criado com mais privilégios do que os de quem o criou. Um token `admin` só pode ser criado pelo operador: a sessão do painel, a CLI local no próprio servidor ou `omniroute connect` com a senha. Credenciais de máquina (um token de acesso `admin`, ou uma chave de API com escopo `manage`/`admin`) só podem criar tokens `write` e `read`; pedir `--scope admin` retorna `403`. Desabilitar o login não libera a criação: um token de acesso de qualquer escopo é uma credencial que as rotas sempre autenticadas aceitam, então uma chamada anônima recebe `401` em qualquer escopo.

---

## Configurando uma codificação CLI do catálogo remoto

`omniroute configure` lê o** servidor ativo** catálogo de modelos ao vivo e grava uma configuração em** seu** máquina.

```bash
omniroute configure codex
#   Providers: glm, kmc, ollamacloud, opencode-go, …
#   Provider: glm
#   Model id: glm/glm-5.2
#   ✔ Wrote ~/.codex/glm52.config.toml
#   Use it:  codex --profile glm52

# non-interactive
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# keep a frequently used model at the top of the interactive picker
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

O seletor mantém apenas o modelo IDs (nunca URLs ou credenciais) no arquivo `model-preferences.json` local, com escopo definido por contexto e destino CLI. Os favoritos são mostrados antes das seleções recentes; use `--unfavorite` para remover um modelo selecionado dessa lista context/target.

O perfil escrito faz referência à chave de inferência por env var (`OMNIROUTE_API_KEY`) — o segredo nunca é gravado no disco. Para a configuração Codex base única (o bloco `[model_providers.omniroute]` ), consulte [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Lançando um CLI no controle remoto (nenhuma configuração escrita)

`omniroute run <target>` também respeita o contexto ativo: a base remota URL e a credencial de contexto são injetadas apenas no processo gerado.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Alvos: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (fonte única: `bin/cli/cli-manifest.mjs`). Qwen e Gemini são executados com uma casa isolada temporária que é removida na saída, para que a inicialização nunca toque em — ou vaze para — a configuração de sua ferramenta pessoal.

### Comandos de configuração por CLI

Cada CLI compatível possui um comando de configuração com reconhecimento remoto (todos respeitam o contexto ativo ou `--remote <url> --api-key <key>`). Uma ferramenta precisa de uma chave API, porque um token de acesso não é para modelos. Os comandos que salvam uma chave nas configurações da ferramenta levam o primeiro que existe: `--api-key`, a chave API salva no contexto, `OMNIROUTE_API_KEY`.

| CLI             | Comando                    | O que escreve                                                                                                                                                                                |
| --------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex           | `omniroute setup-codex`    | Perfis `~/.codex/<name>.config.toml` (por modelo)                                                                                                                                            |
| Claude Code     | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (por modelo)                                                                                                                                       |
| OpenCode        | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — o provedor compatível com `omniroute` openai com todos os modelos de catálogo (execute `opencode -m omniroute/<model>`)                                 |
| Cline           | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (modo CLI ) + imprime as configurações de extensão do código VS para colar (compatível com OpenAI, Base URL** sem** `/v1`)                        |
| Código do quilo | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Código `kilocode.*` configurações — Compatível com OpenAI, Base URL** com** `/v1`                                                                 |
| Continuar       | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** com** `/v1`, chave via `${{ secrets.OMNIROUTE_API_KEY }}`                                         |
| Cursor          | `omniroute setup-cursor`   | imprime as etapas do aplicativo (Configurações → Modelos → Substituir OpenAI Base URL** com** modelo `/v1` + chave + ). A configuração Cursor é opaca apenas no painel de bate-papo SQLite — |
| Código Roo      | `omniroute setup-roo`      | escreve um Roo import JSON (`~/.omniroute/roo-settings.json`) + define `roo-cline.autoImportSettingsPath` + imprime etapas UI (compatível com OpenAI, Base URL** com** `/v1`)                |
| Crush           | `omniroute setup-crush`    | `~/.config/crush/crush.json` — provedor `openai-compat`, `base_url`** com** `/v1`, chave via `$OMNIROUTE_API_KEY`                                                                            |
| Zed             | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** com** `/v1`, chave lida por Zed de `$OMNIROUTE_API_KEY` (nunca escrita)                           |
| Ganso           | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** sem** `/v1` + `GOOSE_MODEL`) receita + env                                                                          |
| Ajudante        | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** sem** `/v1` + `model: openai/<id>`) receita + env (`aider --message --yes`)                                                                         |
| Código Qwen     | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 entrada `modelProviders.openai` + `OMNIROUTE_API_KEY` em `~/.qwen/.env`                                                                                           |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode também tem um estilo mais rico** plug-in** integração: `omniroute setup opencode` (agora com reconhecimento remoto via `--remote`) instala `@omniroute/opencode-plugin`. `setup-opencode` é a alternativa leve compatível com openai. A chave API é referenciada via `{env:OMNIROUTE_API_KEY}` — nunca gravada no disco.
>
> No OpenCode v2, use `@omniroute/opencode-plugin-v2` : mesmo catálogo, contrato de carregador diferente. Ele lê a chave do próprio armazenamento de credenciais do OpenCode quando a integração está conectada, portanto, um gateway remoto não precisa de nenhuma chave no `opencode.json`.

---

## Gerenciando contextos (alternar entre servidores)

UM** contexto** é um servidor salvo (escopo + baseUrl +. `omniroute connect` cria um e o torna ativo; a partir de então os comandos direcionam-no. Gerencie e alterne entre eles com `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Trocar servidores** Os comandos — seguem o contexto ativo, exceto [aqueles que ficam na sua máquina](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Escolha o servidor de um comando** sem mudar. `--context` nomeia um servidor salvo, `--base-url` aceita qualquer endereço e `--api-key` é a chave para enviar. Eles funcionam antes e depois do comando:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- A ordem é: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, o contexto ativo. `launch`, `launch-codex`, `fcc-claude` e os comandos `setup-*` não leem `OMNIROUTE_BASE_URL`. Em um comando que também possui `--port`, `--base-url` e `--context` vencem.
- A credencial de um contexto vai apenas para o servidor desse contexto.
- Um valor vazio e um contexto que não é salvo são erros e nenhuma solicitação é enviada.
- Um comando que envia uma alteração para outro servidor, ou pede para você confirmar uma, primeiro imprime o endereço em stderr: `Server: https://staging.example.com:20128`. `--quiet` esconde isso.
- Alguns comandos usam um desses nomes para outra coisa. Depois de `nodes add`, `--base-url` é o endereço do nó; depois de `cost`, `--api-key` mostra apenas a chave com esse nome ou id. Antes do comando, ambos ainda escolhem o servidor e a chave.

**Adicione um contexto manualmente** (em vez de `connect`), inspecione ou renomeie:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Remover um contexto** — solicita confirmação; passe `--yes` para ignorá-lo (obrigatório para scripts/shells não interativos, que de outra forma seriam recusados com segurança):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) não pode ser removido. A remoção do contexto ativo volta para `default`. Dica: remover um contexto apenas elimina o** local** a credencial salva — revoga o token no servidor com `omniroute tokens revoke <id>` para realmente eliminar o acesso.

**Exportar/importar** contextos (por exemplo, para movê-los entre máquinas). As exportações omitem credenciais por padrão, incluindo credenciais armazenadas pelo arquivo substituto. Use `--include-secrets` explicitamente quando um backup portátil com credenciais for necessário:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` resolve referências de chaves antes de exportar e falha se alguma credencial referenciada não puder ser lida. `--no-secrets` sempre tem precedência. Os arquivos de exportação são gravados atomicamente com o modo `0600`. Trate uma exportação explícita com segredo como material secreto. Em sistemas headless sem um chaveiro OS utilizável, o CLI volta para `config.json` com o modo `0600` e imprime um aviso único; uma exportação padrão permanece editada neste modo.

---

## Verificação rápida de ponta a ponta

Um ciclo de vida que pode ser copiado e colado para verificar uma configuração remota do zero — conectar, emitir um
token com escopo, direcionar um comando, retornar ao contexto anterior e desmontar a configuração. Substitua
`192.168.0.15` pelo host/IP do seu servidor (Tailscale, LAN ou uma URL pública
`https://…`).

```bash
# 1. Conecte-se (senha → token de administrador, salvo como um contexto que se torna ativo)
omniroute connect 192.168.0.15                 # ou: --key oma_live_xxxx  (sem senha)
omniroute contexts current                     # mostra o servidor remoto + escopo

# 2. Use-o — agora os comandos de gerenciamento são executados no servidor remoto
omniroute tokens create --name laptop --scope read   # emite um token com escopo mais restrito
omniroute tokens list                                 # lista mascarada, obtida do servidor remoto

# 3. Alterne entre os contextos
omniroute contexts use default                 # → local
omniroute contexts use 192-168-0-15            # → remoto novamente (nome obtido em `contexts list`)

# 4. Desmonte a configuração. OBSERVAÇÃO: `contexts remove` exclui apenas a credencial LOCAL —
#    ele NÃO revoga o token no servidor. Primeiro, revogue-o no servidor se você
#    realmente quiser eliminar o acesso.
omniroute tokens revoke <id|prefix>            # elimina o acesso no servidor
omniroute contexts remove 192-168-0-15 --yes   # remove o contexto local (mesmo se estiver ativo → retorna para default), sem confirmação
```

> `--yes` torna `contexts remove` não interativo (obrigatório em scripts/CI; sem
> essa opção, um shell não interativo recusa a operação com segurança em vez de ficar travado). Ao remover o
> contexto **ativo**, o sistema retorna automaticamente para `default`.

---

## Notas de segurança

- O texto simples do token é exibido uma única vez; somente o hash SHA-256 é armazenado (assim como ocorre com as chaves de API).
- `omniroute connect` reutiliza o bloqueio contra tentativas de login por força bruta + o registro de auditoria.
- Prefira HTTPS ou uma Tailnet para o transporte; um host sem protocolo usa `http://`
  por padrão para conveniência em LAN/Tailscale — forneça uma URL `https://…` completa para usar TLS.
- O arquivo de contexto local preferencial é `~/.omniroute/config.json` (`chmod 600`),
  contendo apenas uma `credentialRef`; o token em si é armazenado no chaveiro do
  sistema operacional (`keytar`) e nunca é exibido nos logs. Instalações sem interface
  gráfica que não tenham um chaveiro nativo funcional usam o mesmo arquivo com permissão
  `0600` como fallback explícito e emitem um aviso uma única vez. Use
  `omniroute contexts migrate --yes` após instalar um backend de chaveiro.

---

## Endpoints da API (referência)

| Método | Rota                  | Autenticação          | Escopo                           |
| ------ | --------------------- | --------------------- | -------------------------------- |
| POST   | `/api/cli/connect`    | senha; 2FA se ativada | — (público, protegido por senha) |
| GET    | `/api/cli/whoami`     | token de acesso       | leitura                          |
| GET    | `/api/cli/tokens`     | token de acesso       | administrador                    |
| POST   | `/api/cli/tokens`     | token de acesso       | administrador                    |
| DELETE | `/api/cli/tokens/:id` | token de acesso       | administrador                    |

Consulte [openapi.yaml](../openapi.yaml) para ver os esquemas completos.
