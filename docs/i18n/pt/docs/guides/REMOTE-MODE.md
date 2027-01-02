# Remote Mode (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇧🇦 [bs](../../../bs/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Execute o `omniroute` CLI no seu portátil enquanto o próprio OmniRoute é executado noutro local (um VPS, um servidor doméstico, outra máquina na sua Tailnet). Efetua o login uma vez com `omniroute connect` e, a partir daí, os comandos CLI direcionam os mesmos comandos — do servidor remoto, a mesma saída, apenas executados no controlo remoto. Alguns só podem actuar na máquina em que são executados: consulte [Comandos que ficam na sua máquina](#commands-that-stay-on-your-machine).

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
o seu portátil                            OmniRoute remoto (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ CLI omniroute      │  POST /api/cli/connect  (palavra-passe → token)    │
│  contexto: vps     │ ───────────────►  │ emite um token de acesso com   │
│  baseUrl, token    │  Authorization: Bearer oma_live_…                  │
│                    │ ───────────────►  │ todas as rotas de gestão, com  │
│ cria configurações │ ◄───────────────  │ verificação do âmbito do token │
│ LOCALMENTE         │                   └───────────────────────────────┘
└────────────────────┘
```

- Os **contextos** armazenam um servidor cada (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` muda o servidor ativo; `default` é local.
- Os **tokens de acesso** (`oma_live_…`) autorizam comandos de gestão. São
  distintos das chaves da API de inferência (`sk-…`, utilizadas para `/v1/chat/completions`).
- Apenas o hash SHA-256 de um token é armazenado no servidor. O texto simples é apresentado
  **uma única vez**, no momento da criação.

---

## Conectando

### Com a password de gestão (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

O fluxo de palavras-passe cria um** administrador** token por defeito (mantém a password, por isso já tem controlo total). Downscope com `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opções: `--port <p>` (quando o host não possui nenhum), `--name <ctx>` (nome do contexto), `--scope read|write|admin`. Um URL completo é respeitado tal como está: `omniroute connect https://omni.example.com`.

Quando o servidor tem a autenticação de dois fatores do painel ativada ( → Security Settings), apenas a palavra-passe é recusada: o CLI solicita então o código da aplicação autenticadora (ou um código de recuperação). Passe antecipadamente com `--totp <code>` para uso não interativo.

O fluxo de palavras-passe segue a política de login do painel. Quando OIDC é o único caminho de início de sessão ou o início de sessão apenas com chave de acesso está ativado, `omniroute connect` é recusado com `403` da mesma forma que um início de sessão com palavra-passe do painel; no modo de chave de acesso apenas, ainda funciona no próprio host. Utilize um token pré-gerado (secção seguinte).

### Com um token pré-gerado

Gere um token com âmbito definido no painel (ou com `omniroute tokens create`) e cole-o — sem necessidade de password:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

O CLI valida-o via `GET /api/cli/whoami` e guarda-o como contexto ativo.

---

## Escopos

Três níveis, hierárquicos (`admin ⊃ write ⊃ read`):

| Âmbito  | Pode fazer                                                                             |
| ------- | -------------------------------------------------------------------------------------- |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`              |
| `write` | ler**+** configure/apply — `setup-codex`, `config set`, combos                         |
| `admin` | escrever**+** gerir — `tokens` CRUD, adicionar fornecedores, serviços, política, oauth |

O servidor infere o âmbito que cada rota requer do método HTTP (`GET` → read,→ write mutations) para além de uma lista de permissões de administrador para superfícies sensíveis (`/api/cli/tokens`, `/api/providers` e `/api/provider-nodes` mutations, `/api/oauth`, `/api/services`,…). Consulte [Autenticação de gestão](./MANAGEMENT-AUTH.md#access-token-scopes-oma_live_). Um token com âmbito insuficiente recebe `403` com uma mensagem clara.

> As rotas que geram processos (`/api/services/*`, `/api/mcp/*`,…) permanecem** somente loopback** — um token remoto nunca pode alcançá-los, independentemente do âmbito.

---

## Comandos que ficam na sua máquina

Estes comandos funcionam na base de dados, nos ficheiros ou nos processos da máquina em que são executados:

| Comando                                                                                                                                                            | Para o servidor remoto, utilize                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                                | `providers add <provider>` (`keys add` alcança um nó compatível) |
| `keys list`, `providers list`                                                                                                                                      | `providers status`                                               |
| `keys remove`                                                                                                                                                      | `providers remove <connection>`                                  |
| `providers rotate`                                                                                                                                                 | `providers edit <connection> --credential-stdin`                 |
| `providers test`, `providers test-all`                                                                                                                             | `test <connection>`, `test --all-providers`                      |
| `status`                                                                                                                                                           | `health`                                                         |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `doctor`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | o mesmo comando, nessa máquina                                   |

Quando nomeia um servidor remoto com `--context` ou `--base-url`, estes param, não alteram nada e imprimem o comando a utilizar. Quando provém apenas do contexto ativo ou do ambiente, `keys add`, `keys list`, `keys remove` e `providers rotate` param também; os outros agem na sua máquina e dizem isso.

`keys add`, `keys list`, `keys remove`, `providers rotate` e os comandos `combo` acedem à base de dados da sua máquina apenas quando o destino é o próprio servidor da sua máquina e esse servidor está desligado. Os três comandos `keys` também o fazem quando o servidor não tem a rota necessária. O próprio servidor da sua máquina significa um endereço de loopback em `PORT` (padrão `20128`), `DASHBOARD_PORT` ou `API_PORT`. Qualquer outra porta de loopback pode ser um túnel para um servidor remoto, pelo que conta como um. Um túnel numa das portas da sua máquina não pode ser diferenciado: feche-o antes de executar estes comandos.

Se alterar `PORT` depois de guardar um contexto, o contexto `default` manterá a porta antiga e também contará como um servidor remoto. Guarde um contexto com a nova porta e mude para ela:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Ligar o Antigravity numa instalação remota

O Antigravity utiliza o ecrã de consentimento firstparty/nativeapp da Google. A Google apenas
fornece o código de autorização quando o **redirecionamento de loopback**
(`http://127.0.0.1:<port>/callback`) está **acessível a partir do browser que
aprova o início de sessão**. Numa instalação num VPS remoto, esse loopback existe no
servidor, não na sua máquina, pelo que o ecrã de consentimento **fica bloqueado indefinidamente e nunca
emite um código** — a alternativa normal de «colar o URL de callback» não tem nada para
colar. (Esta é uma restrição do lado da Google: o mesmo bloqueio ocorre em qualquer proxy
que utilize o cliente Antigravity para desktop incluído, e não apenas no OmniRoute.)

O painel deteta esta situação antes de ficar bloqueado: ao abrir **Fornecedores → Antigravity →
Ligar** a partir de um endereço que não seja localhost, o aviso genérico «copiar o URL de callback»
é substituído pelas duas soluções abaixo, cada uma já preenchida com o seu anfitrião e porta.
(Um endereço de LAN também conta — `192.168.x.x` não é localhost no que diz respeito a este
callback.)

Existem duas formas suportadas de ligar o Antigravity a um OmniRoute remoto.

### Opção A — auxiliar de início de sessão local (recomendado)

Execute o OAuth no **seu próprio computador**, onde `127.0.0.1` está acessível. O auxiliar
comunica diretamente com a Google, pelo que o consentimento é concluído onde a versão do painel
não o consegue fazer.

**Se já estiver ligado** (`omniroute connect <host>`), não há nada para
copiar — o auxiliar entrega a credencial nessa instalação por si:

```bash
# Na sua máquina LOCAL (requer Node.js + um browser):
omniroute connect 192.168.0.15        # uma vez — gera um token de contexto com âmbito de administrador
npx omniroute login antigravity
#   ↳ abre o consentimento da Google, captura o callback numa porta de loopback local,
#     efetua a troca e envia a credencial por POST para o contexto ativo:
#
#   Antigravity ligado em http://192.168.0.15:20128 (ligação abc123).
#   Nada para colar — pode fechar este terminal.
```

O envio ocorre automaticamente sempre que o contexto ativo aponta para outra
máquina. Force-o em qualquer dos sentidos com `--push` / `--no-push`, ou direcione-o para um
contexto específico com `--context <name>`.

**Se a sua máquina não conseguir aceder ao VPS** (protegido por firewall, sem SSH, posto de trabalho isolado), o
auxiliar continua a funcionar — apenas _necessita_ da Google. Utilize `--no-push` ou simplesmente deixe o
envio falhar: em vez de descartar uma autorização já concluída, passa a imprimir o blob.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Depois, no painel **remoto**: **Fornecedores → Antigravity → Ligar**, cole
o blob `omniroute-cred-v1.…` no campo do **Passo 2** (aceita um
URL de callback ou um blob de credencial). O OmniRoute descodifica-o, executa a configuração
inicial do Cloud Code no lado do servidor e guarda a ligação.

> O blob contém um token de atualização — trate-o como uma palavra-passe. No método de envio, este
> é enviado uma vez através da ligação autenticada do seu contexto; no método de colagem, através
> da ligação ao painel. Em ambos os casos, é armazenado de forma encriptada em repouso, e um
> envio bem-sucedido nunca o imprime no terminal.

Opções: `--no-browser` (imprime o URL em vez de o abrir automaticamente), `--port <n>`
(fixa a porta de loopback), `--timeout <ms>`, `--push` / `--no-push` (substitui a
entrega automática), `--context <name>` (seleciona um contexto específico).

### Opção B — túnel de encaminhamento local SSH

Se tiver acesso SSH ao VPS, encaminhe a porta do painel para que o
callback de loopback seja direcionado de volta para o servidor através do túnel:

```bash
# Na sua máquina LOCAL:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# depois, abra http://localhost:20128 no seu browser LOCAL e ligue o Antigravity
# normalmente — o redirecionamento para 127.0.0.1:20128/callback chega agora ao VPS através de SSH.
```

Como acede ao painel através de `localhost:20128`, o consentimento da Google
é concluído e o callback é entregue ao servidor através do mesmo túnel —
sem necessidade de um blob. Mantenha o túnel aberto até a ligação ser apresentada como ativa.

Ao contrário dos fornecedores com loopback fixo abaixo, **um único encaminhamento é suficiente** neste caso: o
callback do Antigravity utiliza a própria porta do painel, pelo que não existe uma segunda
porta específica do fornecedor que seja necessário encaminhar.

> Uma alternativa totalmente sem interface gráfica (sem auxiliar nem túnel) consiste em configurar as suas **próprias**
> credenciais Web do Google OAuth + um URL base público; consulte as variáveis de ambiente
> OAuth do fornecedor. As duas opções acima não requerem qualquer configuração adicional da Google.

---

## Ligar Codex / Grok numa instalação remota (fornecedores de loopback fixo)

Codex, xAI (`xai-oauth`) e Grok CLI (`grok-cli`) registam um** fixado** loopback `redirect_uri` com a sua aplicação OAuth upstream. OmniRoute não pode alterá-lo — o fornecedor envia sempre o browser de volta para o mesmo endereço codificado:

| Provedor    | Retorno de chamada corrigido para o qual o fornecedor redireciona |
| ----------- | ----------------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                             |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                                 |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                                 |

`localhost` significa** a máquina que executa o navegador** , enquanto o servidor de callback PKCE do OmniRoute escuta no** do servidor** loopback. Abra o painel num endereço LAN como `http://192.168.0.15:20128` e os dois nunca se encontrarão: o código de autorização é entregue ao `localhost:1455` do seu próprio portátil, onde nada está a escutar, e o fornecedor falha o login sem revelar um erro.

O painel deteta isto antes de abrir o pop-up e mostra o comando do túnel em vez de permitir que o login falhe silenciosamente (#8046).

### Corrigir — para a frente** ambos** portos

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

São necessários dois encaminhamentos, e o encaminhamento de apenas um ainda falha:

- **`20128`** (a porta do painel) torna a origem true-localhost, que é o que faz com OmniRoute inicie o servidor de callback PKCE — uma origem LAN nunca atinge essa ramificação.
- **`1455`** (a porta fixa de callback do fornecedor) é para onde o browser é enviado de volta; precisa de fazer um túnel até ao loopback do servidor.

Troque `1455` por `56121`/`56122` ao ligar xAI ou Grok CLI e `20128` pela porta real do painel. Mantenha o túnel aberto até que a ligação apareça como ativa.

> **Sem acesso SSH ?** Codex e Grok CLI também aceitam um token colado — o** Colar chave API** /** Importar auth.json** separador na caixa de diálogo de ligação. Este caminho não tem um callback de loopback, pelo que funciona em qualquer origem. Codex também aceita um token de acesso simples ou um blob de sessão `~/.codex/auth.json`. Um token de acesso pessoal Codex opaco (`at-...`) vai para o** Token de acesso** guia. A conta é verificada antes de o token ser guardado. O token tem uma vida útil finita e deve ser rotacionado, mesmo quando o emissor não oferece maturidade. A eliminação da ligação local não revoga o token upstream. Revogue-o em <https://chatgpt.com/admin/access-tokens>. Isto é compatibilidade com uma credencial oficial para uma implementação privada fiável, não um endosso. A página dedicada do token de acesso descreve atualmente os espaços de trabalho Business e Enterprise; os documentos genéricos de autenticação Codex ainda descrevem o Enterprise.

---

## Gerir tokens

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ apresenta o segredo UMA ÚNICA vez: copie-o agora
omniroute tokens list                 # mascarados: id, nome, âmbito, prefixo, estado, validade
omniroute tokens revoke <id|prefix>   # revoga de imediato
omniroute tokens scopes               # explica os três âmbitos
```

Os comandos de `tokens` exigem uma credencial de **admin**. Também pode gerir os tokens no painel, em **Definições → Tokens de acesso** (criar, revogar, copiar uma única vez).

Um token nunca pode ser criado com mais privilégios do que os que o seu criador tem. Um token `admin` só pode ser criado pelo operador: a sessão do painel, a CLI local no próprio servidor, ou `omniroute connect` com a palavra-passe. As credenciais de máquina (um token de acesso `admin`, ou uma chave de API com âmbito `manage`/`admin`) só podem criar tokens `write` e `read`; pedir `--scope admin` devolve `403`. Desativar o início de sessão não abre a criação: um token de acesso de qualquer âmbito é uma credencial que as rotas sempre autenticadas aceitam, pelo que uma chamada anónima recebe `401` em qualquer âmbito.

---

## Configurar uma codificação CLI do catálogo remoto

`omniroute configure` lê o** servidor ativo** catálogo de modelos ao vivo e grava uma configuração em** teu** máquina.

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

O selector apenas mantém o modelo IDs (nunca URLs ou credenciais) no ficheiro `model-preferences.json` local, com o âmbito definido pelo contexto e o destino CLI. Os favoritos são mostrados antes das seleções recentes; utilize `--unfavorite` para remover um modelo seleccionado dessa lista context/target.

O perfil escrito faz referência à chave de inferência por env var (`OMNIROUTE_API_KEY`) — o segredo nunca é gravado no disco. Para a configuração Codex base única (o bloco `[model_providers.omniroute]` ), consulte [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Lançar um CLI no comando (sem configuração escrita)

`omniroute run <target>` também respeita o contexto ativo: a base remota URL e a credencial de contexto são injetadas apenas no processo gerado.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → remote
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Preview exactly what would be spawned (env KEY NAMES only, never values):
omniroute run codex --dry-run --json
```

Alvos: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (fonte única: `bin/cli/cli-manifest.mjs`). Qwen e Gemini são executados com uma casa isolada temporária que é removida na saída, para que o arranque nunca toque em — ou vaze para — a configuração da sua ferramenta pessoal.

### Comandos de configuração por CLI

Cada CLI compatível possui um comando de configuração com reconhecimento remoto (todos respeitam o contexto ativo ou `--remote <url> --api-key <key>`). Uma ferramenta precisa de uma chave API, porque um token de acesso não é para modelos. Os comandos que guardam uma chave nas definições da ferramenta levam o primeiro que existe: `--api-key`, a chave API guarda no contexto, `OMNIROUTE_API_KEY`.

| CLI             | Comando                    | O que escreve                                                                                                                                                                          |
| --------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex           | `omniroute setup-codex`    | Perfis `~/.codex/<name>.config.toml` (por modelo)                                                                                                                                      |
| Claude Code     | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (por modelo)                                                                                                                                 |
| OpenCode        | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — o fornecedor compatível com `omniroute` openai com todos os modelos de catálogo (execute `opencode -m omniroute/<model>`)                         |
| Cline           | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI mode ) + imprime as definições de extensão do código VS para colar (compatível com OpenAI, Base URL** sem** `/v1`)                     |
| Código do quilo | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + VS Código `kilocode.*` definições — Compatível com OpenAI, Base URL** com** `/v1`                                                              |
| Continuar       | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + `cn` CLI) — `provider: openai`, `apiBase`** com** `/v1`, chave via `${{ secrets.OMNIROUTE_API_KEY }}`                                   |
| Cursor          | `omniroute setup-cursor`   | imprime os passos da aplicação (Configurações → Modelos → Substituir OpenAI Base URL** com** modelo `/v1` + chave + ). A configuração Cursor é opaca apenas no painel de chat SQLite — |
| Código Roo      | `omniroute setup-roo`      | escreve um Roo import JSON (`~/.omniroute/roo-settings.json`) + define `roo-cline.autoImportSettingsPath` + imprime passos UI (compatível com OpenAI, Base URL** com** `/v1`)          |
| Crush           | `omniroute setup-crush`    | `~/.config/crush/crush.json` — fornecedor `openai-compat`, `base_url`** com** `/v1`, chave via `$OMNIROUTE_API_KEY`                                                                    |
| Zed             | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url`** com** `/v1`, chave lida por Zed de `$OMNIROUTE_API_KEY` (nunca escrita)                     |
| Ganso           | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST`** sem** `/v1` + `GOOSE_MODEL`) receita + env                                                                    |
| Ajudante        | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base`** sem** `/v1` + `model: openai/<id>`) receita + env (`aider --message --yes`)                                                                   |
| Código Qwen     | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 entrada `modelProviders.openai` + `OMNIROUTE_API_KEY` em `~/.qwen/.env`                                                                                     |

```bash
# OpenCode (openai-compatible provider, all catalog models, remote VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute setup-opencode --only glm,kimi        # keep only matching models
opencode -m omniroute/glm/glm-5.2 "..."          # export OMNIROUTE_API_KEY first
```

> OpenCode também tem um estilo mais rico** plug-in** integração: `omniroute setup opencode` (agora com reconhecimento remoto via `--remote`) instala `@omniroute/opencode-plugin`. `setup-opencode` é a alternativa leve compatível com openai. A chave API é referenciada através de `{env:OMNIROUTE_API_KEY}` — nunca gravada no disco.
>
> No OpenCode v2, utilize `@omniroute/opencode-plugin-v2` : mesmo catálogo, contrato de carregador diferente. Lê a chave do próprio armazenamento de credenciais do OpenCode quando a integração está ligada, pelo que um gateway remoto não necessita de qualquer chave no `opencode.json`.

---

## Gerir contextos (alternar entre servidores)

UM** conteúdo** é um servidor guardado (escopo + baseUrl +. `omniroute connect` cria um e torna-o ativo; a partir daí os comandos direcionam-no. Gerir e alternar entre eles com `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Trocar servidores** Os comandos — seguem o contexto activo, excepto [os que ficam na sua máquina](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Escolha o servidor de um comando** sem mudar. `--context` nomeia um servidor guardado, `--base-url` aceita qualquer endereço e `--api-key` é a chave para enviar. Funcionam antes e depois do comando:

```bash
omniroute providers status --context staging
omniroute --base-url https://staging.example.com:20128 --api-key oma_live_xxxx health
```

- A ordem é: `--base-url`, `--context`, `OMNIROUTE_BASE_URL`, `OMNIROUTE_CONTEXT`, o contexto activo. `launch`, `launch-codex`, `fcc-claude` e os comandos `setup-*` não lêem `OMNIROUTE_BASE_URL`. Num comando que também possua `--port`, `--base-url` e `--context` vencem.
- A credencial de um contexto vai apenas para o servidor desse contexto.
- Um valor vazio e um contexto que não é guardado são erros e não é enviado qualquer pedido.
- Um comando que envia uma alteração para outro servidor, ou que lhe pede para confirmar uma, imprime primeiro o endereço em stderr: `Server: https://staging.example.com:20128`. `--quiet` esconde isso.
- Alguns comandos usam um destes nomes para outra coisa. Depois de `nodes add`, `--base-url` é o endereço do nó; depois de `cost`, `--api-key` mostra apenas a chave com esse nome ou id. Antes do comando, ambos escolhem ainda o servidor e a chave.

**Adicione um contexto manualmente** (em vez de `connect`), inspecione ou renomeie:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Remover um contexto** — solicita confirmação; passe `--yes` para o ignorar (obrigatório para scripts/shells não interativos, que de outra forma seriam recusados em segurança):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) não pode ser removido. A remoção do contexto ativo volta para `default`. Dica: remover um contexto apenas elimina o** local** a credencial guarda — revoga o token no servidor com `omniroute tokens revoke <id>` para eliminar realmente o acesso.

**Exportar/importar** contextos (por exemplo, para os mover entre máquinas). As exportações omitem as credenciais por defeito, incluindo as credenciais armazenadas pelo ficheiro substituto. Utilize `--include-secrets` explicitamente quando for necessário um backup portátil com credenciais:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` resolve as referências de chaves antes de exportar e falha se alguma credencial referenciada não puder ser lida. `--no-secrets` tem sempre precedência. Os ficheiros de exportação são gravados atomicamente com o modo `0600`. Trate uma exportação explícita com segredo como material secreto. Em sistemas headless sem um porta-chaves OS utilizável, o CLI volta a `config.json` com o modo `0600` e imprime um aviso único; uma exportação padrão permanece editada neste modo.

---

## Verificação rápida de ponta a ponta

Um ciclo de vida que pode copiar e colar para verificar uma configuração remota de raiz — estabelecer ligação, emitir um
token com âmbito, encaminhar um comando, regressar ao contexto anterior e eliminar a configuração. Substitua
`192.168.0.15` pelo anfitrião/IP do seu servidor (Tailscale, LAN ou um URL público
`https://…`).

```bash
# 1. Estabelecer ligação (palavra-passe → token de administrador, guardado como um contexto que se torna ativo)
omniroute connect 192.168.0.15                 # ou: --key oma_live_xxxx  (sem palavra-passe)
omniroute contexts current                     # mostra o servidor remoto + âmbito

# 2. Utilizá-lo — os comandos de gestão são agora executados no servidor remoto
omniroute tokens create --name laptop --scope read   # emitir um token com um âmbito mais restrito
omniroute tokens list                                 # lista mascarada, obtida do servidor remoto

# 3. Alternar entre contextos
omniroute contexts use default                 # → local
omniroute contexts use 192-168-0-15            # → novamente remoto (nome de `contexts list`)

# 4. Eliminar a configuração. NOTA: `contexts remove` elimina apenas a credencial LOCAL —
#    NÃO revoga o token no servidor. Primeiro, revogue-o no servidor se pretender
#    efetivamente eliminar o acesso.
omniroute tokens revoke <id|prefix>            # elimina o acesso no servidor
omniroute contexts remove 192-168-0-15 --yes   # elimina o contexto local (mesmo se estiver ativo → é utilizado default), sem confirmação
```

> `--yes` faz com que `contexts remove` seja não interativo (obrigatório em scripts/CI; sem
> esta opção, uma shell não interativa recusa a operação em segurança, em vez de ficar bloqueada). Ao remover o contexto
> **ativo**, é utilizado automaticamente o contexto `default`.

---

## Notas de segurança

- O token em texto simples é apresentado uma única vez; apenas o hash SHA-256 é guardado (tal como acontece com as chaves de API).
- `omniroute connect` reutiliza o bloqueio contra tentativas de início de sessão por força bruta e o registo de auditoria.
- Prefira HTTPS ou uma Tailnet para o transporte; por predefinição, um anfitrião sem protocolo utiliza `http://`
  para maior conveniência em LAN/Tailscale — forneça um URL `https://…` completo para utilizar TLS.
- O ficheiro de contexto local recomendado é `~/.omniroute/config.json` (`chmod 600`),
  contendo apenas uma `credentialRef`; o próprio token é armazenado no porta-chaves do
  sistema operativo (`keytar`) e nunca é apresentado nos registos. As instalações sem interface
  e sem um porta-chaves nativo funcional utilizam o mesmo ficheiro com permissões `0600`
  como alternativa explícita e emitem um aviso uma única vez. Utilize
  `omniroute contexts migrate --yes` depois de instalar um backend de porta-chaves.

---

## Endpoints da API (referência)

| Método | Rota                  | Autenticação                  | Âmbito                                   |
| ------ | --------------------- | ----------------------------- | ---------------------------------------- |
| POST   | `/api/cli/connect`    | palavra-passe; 2FA se ativada | — (público, protegido por palavra-passe) |
| GET    | `/api/cli/whoami`     | token de acesso               | read                                     |
| GET    | `/api/cli/tokens`     | token de acesso               | admin                                    |
| POST   | `/api/cli/tokens`     | token de acesso               | admin                                    |
| DELETE | `/api/cli/tokens/:id` | token de acesso               | admin                                    |

Consulte [openapi.yaml](../openapi.yaml) para obter os esquemas completos.
