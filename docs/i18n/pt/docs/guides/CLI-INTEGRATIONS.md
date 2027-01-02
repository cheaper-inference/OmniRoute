# CLI Integrations (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/CLI-INTEGRATIONS.md) · 🇪🇹 [am](../../../am/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇦 [ar](../../../ar/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇿 [az](../../../az/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇬 [bg](../../../bg/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇩 [bn](../../../bn/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇦 [bs](../../../bs/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇿 [cs](../../../cs/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇰 [da](../../../da/docs/guides/CLI-INTEGRATIONS.md) · 🇩🇪 [de](../../../de/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇷 [el](../../../el/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇸 [es](../../../es/docs/guides/CLI-INTEGRATIONS.md) · 🇪🇪 [et](../../../et/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇷 [fa](../../../fa/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇮 [fi](../../../fi/docs/guides/CLI-INTEGRATIONS.md) · 🇫🇷 [fr](../../../fr/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇪 [ga](../../../ga/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [gu](../../../gu/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ha](../../../ha/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇱 [he](../../../he/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [hi](../../../hi/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇷 [hr](../../../hr/docs/guides/CLI-INTEGRATIONS.md) · 🇭🇺 [hu](../../../hu/docs/guides/CLI-INTEGRATIONS.md) · 🇦🇲 [hy](../../../hy/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇩 [id](../../../id/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [ig](../../../ig/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇹 [it](../../../it/docs/guides/CLI-INTEGRATIONS.md) · 🇯🇵 [ja](../../../ja/docs/guides/CLI-INTEGRATIONS.md) · 🇬🇪 [ka](../../../ka/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇭 [km](../../../km/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [kn](../../../kn/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇷 [ko](../../../ko/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇹 [lt](../../../lt/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇻 [lv](../../../lv/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ml](../../../ml/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [mr](../../../mr/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇾 [ms](../../../ms/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇹 [mt](../../../mt/docs/guides/CLI-INTEGRATIONS.md) · 🇲🇲 [my](../../../my/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇵 [ne](../../../ne/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇱 [nl](../../../nl/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇴 [no](../../../no/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [or](../../../or/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [pa](../../../pa/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇭 [phi](../../../phi/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇱 [pl](../../../pl/docs/guides/CLI-INTEGRATIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇴 [ro](../../../ro/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇺 [ru](../../../ru/docs/guides/CLI-INTEGRATIONS.md) · 🇱🇰 [si](../../../si/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇰 [sk](../../../sk/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇮 [sl](../../../sl/docs/guides/CLI-INTEGRATIONS.md) · 🇷🇸 [sr](../../../sr/docs/guides/CLI-INTEGRATIONS.md) · 🇸🇪 [sv](../../../sv/docs/guides/CLI-INTEGRATIONS.md) · 🇰🇪 [sw](../../../sw/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [ta](../../../ta/docs/guides/CLI-INTEGRATIONS.md) · 🇮🇳 [te](../../../te/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇭 [th](../../../th/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇷 [tr](../../../tr/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/CLI-INTEGRATIONS.md) · 🇵🇰 [ur](../../../ur/docs/guides/CLI-INTEGRATIONS.md) · 🇺🇿 [uz](../../../uz/docs/guides/CLI-INTEGRATIONS.md) · 🇻🇳 [vi](../../../vi/docs/guides/CLI-INTEGRATIONS.md) · 🇳🇬 [yo](../../../yo/docs/guides/CLI-INTEGRATIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/CLI-INTEGRATIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/CLI-INTEGRATIONS.md)

---

Para o manifesto executável partilhado, ambientes filho restritos e configuração persistente Gemini, consulte [contratos de lançamento CLI](./CLI-LAUNCH-CONTRACTS.md).

OmniRoute fornece uma família de comandos `setup-*` que configuram uma codificação CLI (Codex, Claude Code, OpenCode, Cline,…) para utilizar OmniRoute como o seu backend — para que a ferramenta comunique com** um** endpoint e OmniRoute rotas para o fornecedor certo com fallback automático. Os comandos de configuração utilizam o seu contexto OmniRoute local ou remoto ativo e configuram a ferramenta em** teu** máquina. As receitas baseadas em catálogo procuram modelos do servidor; receitas de modelo único aceitam `--model` ou solicitam um modelo ID. A chave API é referenciada por uma variável de ambiente onde quer que a ferramenta a suporte. Os comandos que persistem num ficheiro de ambiente local da ferramenta são indicados abaixo.

O catálogo e os comandos de automatização abrangem diferentes conjuntos de ferramentas:

| Superfície                     | Contagem | O que significa                                                                        |
| ------------------------------ | -------- | -------------------------------------------------------------------------------------- |
| Catálogo de ferramentas        | 39       | Ferramentas e agentes de codificação documentados, incluindo integrações manuais e IDE |
| `omniroute run <target>`       | 8        | Iniciar adaptadores que fornecem o endpoint, as credenciais e o modelo do destino      |
| `omniroute configure <target>` | 12       | Receitas de configuração interativas apoiadas por comandos `setup-*`                   |
| comandos `setup-*`             | 16       | Comandos de configuração registados, incluindo a configuração do editor guided/manual  |

As contagens refletem o [manifesto da ferramenta](../../config/cli-tools-manifest.json) e [o registo de comando](../../bin/cli/commands/registry.mjs) em 17/11/2026. Uma entrada de catálogo não implica um adaptador de arranque. Consulte o [catálogo de ferramentas CLI](../reference/CLI-TOOLS.md) para o inventário completo.

Existe também um iniciador genérico — `omniroute run <target>` — que gera `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini`, `whycodes` ou `omp` com o env correcto injectado, sem escrever qualquer configuração. Os alvos e os seus aliases provêm do manifesto canónico `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`, `oh-my-pi|ohmypi`) e `omniroute completion` oferece as mesmas palavras-alvo derivadas do manifesto. `omniroute launch <tool>` inicia uma ferramenta de codificação suportada com um token de sessão por inicialização e uma lista de modelos criada a partir dos fornecedores que ligou e inicia automaticamente um gateway local quando nenhum é executado (consulte [LAUNCH.md](./LAUNCH.md) ). Os inicializadores herdados por ferramenta — `omniroute launch` sem nome de ferramenta (Claude Code) e `omniroute launch-codex` (Codex) — continuam disponíveis.

A integração do fornecedor está disponível no mesmo contexto local/remote. Os comandos API-first abaixo mantêm a autenticação de gestão separada das credenciais do fornecedor e nunca imprimem uma credencial na saída estruturada:

```bash
omniroute providers add glm --credential-env GLM_API_KEY --name work
omniroute providers import ./providers.json --dry-run --json
omniroute providers auth openai
omniroute providers edit <connection-id> --default-model glm/glm-5.2
omniroute providers remove <connection-id> --yes
```

Para scripts, prefira `--credential-stdin` ou `--credential-env`; `--credential` é retido para uso local controlado. `providers remove` requer `--yes` num terminal não interativo e todos os cinco comandos respeitam o contexto ativo ou as opções globais `--base-url`/`--api-key`.

Os seletores de fornecedores rejeitam prefixos, nomes ou nomes de fornecedores ID ambíguos; utilize uma ligação completa ID quando várias ligações corresponderem. Os comandos de criação e edição leem a ligação guardada de volta e a remoção verifica se já não está legível. Uma importação ignora um par provider/name existente. As entradas importadas não podem substituir o terminal de gestão, o contexto ou as credenciais de gestão fornecidas ao CLI.

Para obter a configuração básica única e escrita à mão das duas integrações mais avançadas, consulte os detalhes por ferramenta:

- [configuração Claude Code](./CLAUDE-CODE-CONFIGURATION.md)
- [configuração Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Modo remoto](./REMOTE-MODE.md) — conduza um OmniRoute remoto (VPS / Tailnet) do seu portátil
- [Código VS Copilot Chat](./VSCODE-COPILOT.md) — a extensão OmniCopilot ; também pode executar estes comandos `setup-*` para si a partir de dentro do editor

---

## Mesa mestre

Cada comando honra o** contexto ativo** (definido com `omniroute connect`, ver [Modo Remoto](./REMOTE-MODE.md) ) ou sinalizadores `--remote <url> --api-key <key>` explícitos. "Local vs remote" abaixo significa: sem flags, tem como alvo `http://localhost:20128`; com `--remote` (ou um contexto remoto ativo) configura esse servidor como back-end e escreve a configuração localmente. As receitas baseadas em catálogos também procuram modelos desse servidor.

| Comando                    | Ferramenta                                 | O que escreve                                                                                                                                                               | Sinalizadores principais                                                                                                                   | Local x remoto |
| -------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                           | `~/.codex/<name>.config.toml` — um perfil por modelo de texto compatível (`codex --profile <name>`)                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Ambos          |
| `omniroute setup-claude`   | Claude Code                                | `~/.claude/profiles/<name>/settings.json` — um perfil por modelo correspondente (`CLAUDE_CONFIG_DIR`)                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Ambos          |
| `omniroute setup-opencode` | OpenCode (compatível com openai)           | fornecedor `~/.config/opencode/opencode.json` — `omniroute` com cada modelo de catálogo (`opencode -m omniroute/<model>`)                                                   | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Ambos          |
| `omniroute setup-cline`    | Cline                                      | `~/.cline/data/{globalState,secrets}.json` (CLI mode ) + imprime as definições de extensão do código VS                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Ambos          |
| `omniroute setup-kilo`     | Código do quilo                            | `~/.local/share/kilo/auth.json` (CLI) + mescla `kilocode.*` em VS Código `settings.json` se presente                                                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Ambos          |
| `omniroute setup-continue` | Continuar / `cn` CLI                       | modelos `~/.continue/config.yaml` — `provider: openai`, chave via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Ambos          |
| `omniroute setup-cursor`   | Cursor                                     | Nada — imprime os passos da aplicação (Cursor config é opaco SQLite)                                                                                                        | `--remote` `--api-key` `--only` `--port`                                                                                                   | Ambos          |
| `omniroute setup-roo`      | Código Roo                                 | `~/.omniroute/roo-settings.json` (importar documento) + define `roo-cline.autoImportSettingsPath` se existir um código VS `settings.json`                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Ambos          |
| `omniroute setup-crush`    | Crush                                      | `~/.config/crush/crush.json` — `openai-compat`, chave via `$OMNIROUTE_API_KEY`                                                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Ambos          |
| `omniroute setup-zed`      | Zed                                        | fornecedor `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modelos compatíveis com as ferramentas ≤ 25), chave via `$OMNIROUTE_API_KEY`                      | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Ambos          |
| `omniroute setup-goose`    | Ganso                                      | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + imprime env receita                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos          |
| `omniroute setup-aider`    | Ajudante                                   | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + imprime env receita                                                                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos          |
| `omniroute setup-qwen`     | Código Qwen                                | `~/.qwen/settings.json` — V4 matriz `modelProviders.openai` + `OMNIROUTE_API_KEY` em `~/.qwen/.env`                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Ambos          |
| `omniroute setup-gemini`   | Gemini CLI (nativo Gemini API)             | seleção e modelo de autenticação `~/.gemini/settings.json` — ; Chave `~/.gemini/.env` —, raiz do servidor e ambiente Gemini                                                 | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Ambos          |
| `omniroute setup-5dive`    | 5dive (frota de agente)                    | Nada em `$HOME` — grava um 5dive** perfil de autenticação** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; apenas root, é executado no host da frota  | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Ambos          |
| `omniroute setup-whycodes` | WhyCodes                                   | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); o caminho é `$WHYCODES_HOME/config.toml` ou `~/.whycodes/config.toml`                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos          |
| `omniroute setup-omp`      | Oh meu Pi (`omp`)                          | `~/.omp/agent/models.yml` (`providers.omniroute`, chave via env-var NAME) + opcional `modelRoles` merge em `~/.omp/agent/config.yml`                                        | `--remote` `--api-key` `--model` `--role` `--roles-all` `--yes` `--dry-run` `--port` `--config-path` `--settings-path` `--backup`          | Ambos          |
| `omniroute run <target>`   | Lançamento em tempo de execução (genérico) | Nada — gera `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` com o ambiente e argumentos corretos; Qwen e Gemini utilizam uma casa isolada temporária | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Ambos          |
| `omniroute launch`         | Claude Code                                | Nada — gera `claude` com `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injectado                                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Ambos          |
| `omniroute launch <tool>`  | Qualquer ferramenta iniciável              | Nada na sua própria configuração: configuração por arranque num diretório temporário privado, um token de sessão                                                            | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Ambos          |
| `omniroute launch-codex`   | OpenAI Codex CLI                           | Nada — gera `codex` com o fornecedor `omniroute` injetado através de sinalizadores `-c`                                                                                     | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Ambos          |

Notas sobre os sinalizadores (verificados na fonte do comando):

- `--remote <url>` — utiliza um OmniRoute remoto (substitui `--port` e o contexto activo). `--api-key <key>` fornece a credencial para esse servidor (o predefinido é `OMNIROUTE_API_KEY` env var ou o token do contexto ativo).
- substrings `--only <patterns>` — separadas por vírgula; mantenha apenas o modelo IDs correspondente (por exemplo, `--only glm,kimi`). Disponível em `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — imprime exatamente o que seria escrito sem tocar no sistema de ficheiros. Disponível em todos os comandos `setup-*`** exceto** `setup-cursor` (que nunca grava um ficheiro).
- `--model <id>` — obrigatório (ou escolhido interactivamente) para as ferramentas que não possuem descoberta automática de modelos: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Estas ferramentas também aceitam `--yes` para execuções não interactivas (que requerem `--model`). `setup-opencode` utiliza `--model` para definir o modelo de nível superior padrão. `setup-omp` possui descoberta automática de modelo, pelo que não é necessário qualquer sinalizador: `--model` fixa a função `default` e `--role <name>=<id[:thinking]>` (repetível ou `--roles-all`) funde pinos por função em `modelRoles`; Os valores `@alias` são citados no YAML escrito.
- `--model <id>` on `omniroute run` segue a cablagem por destino do manifesto (`bin/cli/cli-manifest.mjs`):** ajudante** recebe `--model openai/<id>` e** código aberto** e** op** receber `--model omniroute/<id>` (o prefixo é adicionado apenas quando o id ainda não o carrega);** qwen** e** Gémeos** receber o id literalmente;** Cláudio** obtém via `ANTHROPIC_MODEL`,** ganso** via `GOOSE_MODEL`,** porquêcódigos** via `-P omniroute -m <id>` e** códice** através de argumentos `-c model_providers.omniroute.*`.**Qwen é o único alvo de execução que requer `--model`** — `omniroute run qwen` sem ele sai `2` com um erro explícito.
- `--port <port>` — porta OmniRoute local (padrão `20128`, ignorado quando `--remote` é definido). Presente em todos `setup-*` e em ambos os lançadores.
- códigos de saída `omniroute run` : o próprio código de saída do filho CLI é propagado literalmente; argumentos inválidos `2` = (alvo não suportado, `--model` obrigatório em falta, proteção de contentor); `127` = o binário de destino não está em `PATH`; `130`/`143`/`129` quando o lançamento é terminado por `SIGINT`/`SIGTERM`/`SIGHUP`; `1` = outra falha na inicialização do tempo de execução.
- Os dois inicializadores (`launch`, `launch-codex`) aceitam `--profile <name>` para selecionar um perfil escrito por `setup-claude` / `setup-codex`, além de argumentos de passagem para o binário `claude` / `codex` subjacente.

O seletor interativo é também partilhado pelas receitas de configuração:

```bash
# Pick from the active local or remote model catalog and configure the target.
omniroute configure claude
omniroute configure opencode --provider glm
omniroute configure qwen --model qwen/qwen3.8-max-preview --yes
omniroute configure gemini
omniroute configure whycodes
omniroute configure omp          # per-role model picker, then delegates to setup-omp
```

`configure` delega atualmente nas receitas testadas para `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive`, `whycodes` e `omp`. As entradas de catálogo apenas IDE, MITM e apenas guia permanecem fluxos `setup-*` /manual explícitos e não são apresentadas como destinos de inicialização.

> `setup-opencode` é o** leve compatível com openai** integração OpenCode. Existe também uma integração de plugin mais rica — `omniroute setup opencode` — que instala `@omniroute/opencode-plugin`. São comandos diferentes; a tabela acima documenta `setup-opencode`.
>
> O plugin vem em dois pacotes, um por OpenCode principal, porque os dois carregadores esperam pontos de entrada diferentes: `@omniroute/opencode-plugin` para OpenCode v1 e `@omniroute/opencode-plugin-v2` para OpenCode v2. O pacote v2 é novo (`0.1.0`) e segue um contrato de host que ainda está em curso, pelo que lê a forma OpenCode sementes no rascunho do catálogo em vez de assumir um. Instale-o adicionando uma entrada `plugins` a `opencode.json`; `omniroute setup opencode` ainda instala o pacote v1. As opções e a ordem de pesquisa de credenciais estão no pacote README.

---

## OpenCode 2. x: definições de compatibilidade do modelo

OpenCode 2. x (verificado em 2.4.5) lê um bloco `compatibility` opcional em cada modelo. Ele fala OpenCode sobre as peculiaridades do API por detrás deste modelo. `setup-opencode` não escreve nenhum. O bloco existe apenas no mapa `providers` 2. x. A entrada `provider` que `setup-opencode` escreve não tem um campo `compatibility` nos seus modelos, por isso adicione um segundo fornecedor com um novo ID, como `omniroute-compat`.

| Definição                             | Defina para                                                                                        | O que faz a OmniRoute com isso                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `reasoningField: "reasoning_content"` | Modelos de pensamento que precisam que o seu raciocínio seja enviado de volta, como DeepSeek, Kimi | OpenCode envia o campo de raciocínio em todas as mensagens anteriores do assistente. Isto também ativa o `requireReasoning`, que OpenCode já ativa para os IDs do modelo DeepSeek. OmniRoute mantém `reasoning_content` nas primeiras chamadas de ferramentas para os fornecedores que dele necessitam.                                                                          |
| `supportsPromptCacheKey: true`        | Modelos cujo upstream aceita `prompt_cache_key`                                                    | OpenCode envia então um `prompt_cache_key` estável. OmniRoute mantém uma chave que o cliente enviou em vez de criar a sua própria, usa-a como chave de afinidade quando um combo ordena alvos para acessos à cache e mantém-na no corpo do formato OpenAI. Ele descarta a chave para NVIDIA NIM. Deixe-o sem definição quando o upstream rejeitar campos de corpo desconhecidos. |

`cacheFormat` não tem qualquer efeito para os modelos Claude servidos por OmniRoute no modo padrão. OmniRoute coloca os seus próprios pontos de interrupção de cache nos pedidos Claude e descarta os marcadores `cache_control` que OpenCode adiciona, porque nos alvos no formato Claude mantém marcadores de cliente apenas para Claude Code (e para marcadores explícitos nos alvos DigitalOcean ). Os destinos que aceitam marcadores no formato OpenAI, como os modelos Bedrock e OpenRouter `anthropic/*`, mantêm os marcadores de cada cliente.

```json
{
  "providers": {
    "omniroute-compat": {
      "name": "OmniRoute",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": {
        "<deepseek or kimi model id>": {
          "compatibility": { "reasoningField": "reasoning_content" }
        },
        "<model id whose upstream accepts prompt_cache_key>": {
          "compatibility": { "supportsPromptCacheKey": true }
        }
      }
    }
  }
}
```

Utilize os IDs de modelo de `/v1/models`. Selecione um com `opencode -m omniroute-compat/<model id>`. Consulte [Reasoning Replay Cache](../routing/REASONING_REPLAY.md) para saber como OmniRoute restaura o raciocínio que um cliente descarta.

---

## OpenCode 2. x: modelos Gemini e o fornecedor `google`

OmniRoute serve o Gemini gerar API sob `/v1beta/models/<model>:generateContent` e `:streamGenerateContent`. Não tem rota `/v1beta/interactions` : um pedido responde `404` com o código `unknown_route`.

No OpenCode 2. x, o fornecedor `google` pode utilizar qualquer um destes dois APIs. OpenCode escolhe um do seu catálogo de modelos, e um `baseURL` definido não altera essa escolha. Para um modelo que o catálogo marca para Interações API, um fornecedor `google` com `settings.baseURL` definido como OmniRoute chama a rota em falta e falha com `404`.

Para utilizar este modelo, não configure o `baseURL` do fornecedor `google`. Adicione um fornecedor compatível com OpenAI, no mesmo formato que `omniroute-compat` na secção acima: package `@opencode/ai/providers/openai-compatible` e `baseURL` `http://localhost:20128/v1`. Utilize um ID de modelo de `/v1/models` e seleccione-o com `opencode -m omniroute-compat/<model id>`. `omniroute setup-opencode` já escreve um provider compatível com OpenAI, pelo que não tem este problema.

---

## Uso local

Com OmniRoute a correr em `localhost:20128`, basta executar o comando setup da sua ferramenta. O catálogo é obtido a partir do servidor local.

```bash
# Codex: write a profile per matched model into ~/.codex/
omniroute setup-codex
codex --profile glm52            # use a generated profile

# Claude Code: write per-model profiles, then launch one
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: write the openai-compatible provider with all catalog models
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenced via {env:OMNIROUTE_API_KEY}, never on disk
opencode -m omniroute/glm/glm-5.2 "..."

# Oh My Pi: write providers.omniroute into ~/.omp/agent/models.yml (+ optional role pins)
omniroute setup-omp --model glm/glm-5.2
omp -p "..."                   # key read from $OMNIROUTE_API_KEY, never on disk
# omp's /model picker mirrors /v1/models one-to-one (combos, image and free-tier
# catalogs included) — narrow with `omp models find <pattern>` or pin roles.

# Tools without auto-discovery need an explicit model:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Preview without writing anything:
omniroute setup-continue --dry-run
```

Inicie sem escrever qualquer configuração (apenas injeção de ambiente):

```bash
omniroute launch                 # Claude Code → local OmniRoute
omniroute launch-codex           # Codex CLI → local OmniRoute
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute run omp --model glm/glm-5.2 -- -p "reply OK"

# Explicit command path: pass through whatever comes after --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Uso remoto

Aponte qualquer comando de configuração para um OmniRoute remoto com `--remote` + `--api-key`. O catálogo é obtido remotamente; a configuração está escrita na sua máquina local.

```bash
# OpenCode against a remote VPS, keep only glm/kimi models
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key sk-xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # export OMNIROUTE_API_KEY first

# Codex profiles from a remote catalog
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key sk-xxx

# Launch a CLI straight against the remote
omniroute launch       --remote http://192.168.0.15:20128 --api-key sk-xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key sk-xxx
```

Em vez de passar `--remote`/`--api-key` sempre, inicie sessão uma vez e deixe o** contexto ativo** fornecê-los automaticamente:

```bash
omniroute connect 192.168.0.15        # mints a scoped token, stores the context
omniroute setup-codex                 # ← now uses the remote catalog
omniroute setup-opencode              # ← same
omniroute launch                      # ← Claude Code against the remote
```

Consulte [Modo Remoto](./REMOTE-MODE.md) para contextos, escopos e gestão de tokens.

---

## Frotas de agentes 5dive

[O 5dive](https://5dive.ai) executa uma frota de agentes de codificação de longa duração, cada um deles uma unidade systemd sob o seu próprio utilizador Unix. Não é uma codificação CLI em si, logo não há nada para `omniroute run` iniciar — `5dive` é um** somente configuração** objetivo.

```bash
omniroute configure 5dive --model failover-demo --yes
omniroute setup-5dive --model failover-demo --auth-profile omniroute --agent worker1
```

Ambas as formas escrevem um 5dive** perfil de autenticação** , e cada assento `claude` ligado a esse perfil comunica com OmniRoute. Três coisas são específicas para este alvo:

- **É executado no host da frota, como root.** Os verbos do 5dive atuam sobre unidades locais do sistema e sobre um diretório de estado de propriedade da raiz; não existe modo remoto. A receita é novamente executada através do `sudo` quando ainda não é root (`--no-sudo` desativa isto e imprime o comando).
- **O terminal deve ser `https://` a não ser que seja loopback.** A chave API do agente utiliza este URL em cada pedido, e o 5dive recusa um endpoint off-box de texto simples. Um endereço LAN privado não é uma exceção.
- **O pino do modelo de cada assento supera o perfil.** O perfil carrega `ANTHROPIC_DEFAULT_{OPUS,SONNET,HAIKU}_MODEL`, mas um assento ainda fixado num ID de modelo padrão falha no primeiro turno com _"Há um problema com o modelo selecionado"_. Passe `--agent <name>` (repetível) para fixar também os assentos; a receita imprime o comando quando não o faz.

A chave API é entregue ao 5dive em** stdin** (`--api-key=-`), pelo que nunca aparece na saída `ps`.

Apontando o perfil para um OmniRoute** combinação** em vez de um único modelo, é o que causa o failover do fornecedor de frota: quando o endpoint primário fica inativo a meio da execução registada em [#11578](https://github.com/cheaper-inference/OmniRoute/issues/11578), o agente completa os restantes passos no fallback e nunca revela a interrupção.

---

## Qoder CLI como fornecedor personalizado (manualmente)

Qoder CLI (`qodercli`) pode enviar os seus pedidos para um endpoint compatível com OpenAI que declara como um fornecedor personalizado. Não há comando `setup-*` nem cartão de painel para ele, por isso edita você mesmo o ficheiro de definições. Esta secção é sobre Qoder CLI como cliente de OmniRoute. O fornecedor Qoder que OmniRoute chama está descrito no [Guia de fornecedores](../getting-started/PROVIDERS-GUIDE.md).

Adicione o fornecedor ao `~/.qoder/settings.json` e mantenha as chaves que já lá estão:

```json
{
  "providers": {
    "omniroute": {
      "protocol": "openai",
      "authType": "bearer",
      "baseUrl": "http://localhost:20128/v1",
      "apiKey": "$OMNIROUTE_API_KEY",
      "model": "<OmniRoute model id>",
      "models": [{ "model": "<OmniRoute model id>", "contextWindow": 200000 }]
    }
  }
}
```

De seguida, exporte a chave e escolha o modelo com `-m <provider id>/<model id>`. Adicione `-p` para uma execução única:

```bash
export OMNIROUTE_API_KEY=<your OmniRoute key>
qodercli -m omniroute/<OmniRoute model id> -p "Reply with exactly OK"
```

- **Base URL.** Utilize o formulário OpenAI com `/v1`, como acima. Qoder adiciona `/chat/completions` ao caminho de `baseUrl`. O valor deve ser um HTTP(S) URL sem credenciais, consulta ou fragmento.
- **Chave.** `apiKey` é necessário e o cliente recomenda uma referência de ambiente como `$OMNIROUTE_API_KEY` para que a chave fique fora do ficheiro. Envie-o como um token ao portador (`authType: "bearer"`, o padrão).
- **ID do fornecedor e chave do modelo.** O id (`omniroute` acima) começa com uma letra ou dígito e contém apenas letras, dígitos, ponto final, sublinhado e traço. `qoder` e `qwen-subscription` são reservados. Qoder divide o valor `-m` no primeiro `/`: a parte esquerda escolhe o fornecedor e a parte direita é o ID do modelo, pelo que `-m omniroute/glm/glm-5.2` selecciona o modelo `glm/glm-5.2`.
- **Janela de contexto.** Um modelo sem entrada `models` obtém os padrões conservadores do cliente. Liste cada modelo que utiliza e defina `contextWindow` como `context_length` de `GET /v1/models`.
- **Requisito de conta.** Qoder permite que um modelo de fornecedor personalizado seja executado apenas para uma conta ligada que tenha a opção de recurso `allow_byok` no nível 2 ou superior. Outras contas e contas de serviço são recusadas antes de qualquer pedido chegar OmniRoute. Os fornecedores personalizados também estão desativados nas execuções `--bare`. Este é lido na fonte do cliente e não é testado com uma conta ativa.

---

## Convenções básicas URL (que ferramentas pretendem `/v1`)

OmniRoute expõe a superfície OpenAI em `/v1`, a superfície Anthropic na raiz e uma superfície Gemini nativa em `/v1beta`. Cada integração está ligada à forma que a sua ferramenta espera (verificada na fonte do comando):

| Integração                                                                 | Base URL escrita | `/v1`?                                      |
| -------------------------------------------------------------------------- | ---------------- | ------------------------------------------- |
| `setup-cline` (`openAiBaseUrl`)                                            | raiz             | Não — Cline anexa `/v1/chat/completions`    |
| `setup-goose` (`OPENAI_HOST`)                                              | raiz             | Nenhum — Goose anexa o caminho              |
| `setup-aider` (`OPENAI_API_BASE`)                                          | raiz             | Não — LiteLLM anexa `/v1/chat/completions`  |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | com `/v1`        | Sim                                         |
| Crush, `anthropic` provider feito à mão (`base_url`)                       | raiz             | Sem — Crush anexa `/v1/messages`            |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | com `/v1`        | Sim                                         |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | raiz             | Nenhum código — Claude anexa `/v1/messages` |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | com `/v1`        | Sim                                         |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | com `/v1`        | Sim                                         |
| `setup-omp` (`providers.omniroute.baseUrl` em `~/.omp/agent/models.yml`)   | com `/v1`        | Sim                                         |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | raiz             | Não — o SDK anexa `/v1beta/models/…`        |
| `setup-5dive` (`ANTHROPIC_BASE_URL` no perfil de autenticação)             | raiz             | Nenhum código — Claude anexa `/v1/messages` |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | com `/v1`        | Sim — WhyCodes posta `/chat/completions`    |

Nota do Crush: um fornecedor Crush do tipo `anthropic` (ou `messages`) não remove `/v1` do seu `base_url`, pelo que um URL base que termina em `/v1` faz com que o Crush publique `/v1/v1/messages`. OmniRoute também serve este caminho duplo (é reescrito para `/v1/messages`), mas a raiz URL é a forma limpa. O fornecedor `openai-compat` que `setup-crush` escreve é de um tipo diferente e mantém `/v1`.

---

## Formato de mensagens Anthropic para fornecedores personalizados

Cline, jcode e OpenCode também podem comunicar com OmniRoute no formato Anthropic Messages. Nenhum comando `setup-*` escreve este formulário, pelo que o define manualmente. Duas regras cobrem todos eles:

- **A base URL deve terminar em `/v1`.** Estes clientes acrescentam `/messages` à base URL e OmniRoute apenas serve `/v1/messages`. Não tem qualquer rota ou reescrita `/messages`, pelo que `http://localhost:20128` sem `/v1` não funciona.
- **Envie a chave OmniRoute como `x-api-key`** juntamente com o cabeçalho `anthropic-version`. Todos os três clientes enviam ambos. `Authorization: Bearer` também é aceite.

| Cliente          | Onde configurá-lo                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------- |
| Cline CLI 3.0.76 | `settings/providers.json`: `baseUrl` do fornecedor `anthropic` (ver abaixo)                 |
| jcode            | `ANTHROPIC_BASE_URL=http://localhost:20128/v1`, modo de chave API (um login OAuth ignora-o) |
| OpenCode 2.4.5   | `options.baseURL` de um fornecedor que utiliza `@ai-sdk/anthropic` (ver abaixo)             |

**Cline.** `cline auth` rejeita `--baseurl` para o fornecedor `anthropic`, depois escreve o URL base no ficheiro `settings/providers.json` no directório de dados Cline. Mantenha quaisquer outros fornecedores já no arquivo:

```json
{
  "version": 1,
  "providers": {
    "anthropic": {
      "settings": {
        "provider": "anthropic",
        "apiKey": "<your OmniRoute key>",
        "baseUrl": "http://localhost:20128/v1",
        "model": "<OmniRoute model id or combo>"
      },
      "updatedAt": "2026-01-01T00:00:00.000Z",
      "tokenSource": "manual"
    }
  }
}
```

Para Cline o caminho compatível com OpenAI escrito por `setup-cline` continua a ser o padrão. Utilize o formulário acima apenas quando pretender o formato Mensagens.

**código j.** No modo de chave API, o jcode posta em `$ANTHROPIC_BASE_URL/messages` com `x-api-key` e `anthropic-version`. Defina a chave da forma que o jcode espera para uma chave Anthropic API (a variável `ANTHROPIC_API_KEY` ) e coloque aí a chave OmniRoute. Se `ANTHROPIC_AUTH_TOKEN` estiver definido, o jcode utilizará esse valor e enviá-lo-á como `Authorization: Bearer`.

**OpenCode.** Adicione um segundo fornecedor próximo daquele que o `setup-opencode` grava. Mantenha a referência `{env:OMNIROUTE_API_KEY}` para que a chave fique fora do ficheiro:

```json
{
  "provider": {
    "omniroute-anthropic": {
      "npm": "@ai-sdk/anthropic",
      "name": "OmniRoute (Anthropic format)",
      "options": {
        "baseURL": "http://localhost:20128/v1",
        "apiKey": "{env:OMNIROUTE_API_KEY}"
      },
      "models": { "<OmniRoute model id or combo>": { "name": "<OmniRoute model id or combo>" } }
    }
  }
}
```

OpenCode remove um `/` final da base URL e anexa `/messages`. Não adiciona `/v1`, por isso escreva você mesmo. Selecione o modelo com `opencode -m omniroute-anthropic/<model>`.

---

## Mantendo as dependências nativas atualizadas: `--include=optional`

Quando atualiza com `omniroute update` (após confirmação ou com `--apply`), OmniRoute executa a instalação com `--include=optional` integrado:

```bash
npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Isto é** não** um sinalizador que passa para `omniroute update` — é sempre aplicado pelo atualizador. Garante que o `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, a pilha LLMLingua SLM ) sobrevive à actualização, mesmo que a sua configuração npm tenha `omit=optional` definido, o que, de outra forma, eliminaria silenciosamente o controlador SQLite nativo e a ligação do porta-chaves do sistema operativo. Para visualizar o comando exato sem aplicar:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional --legacy-peer-deps --ignore-scripts
```

Outros sinalizadores `omniroute update` (verificados na fonte): `--check` (saída 1 se estiver desatualizado), `--apply` (instalar sem avisar), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (ver abaixo).

### A recuperar de uma atualização com falha: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (desativado por defeito) instala exatamente a nova versão e, se não for possível comprovar que está íntegra, volta a colocar a versão anterior e os seus dados. O botão de atualização do painel faz o mesmo quando o sinalizador de recurso `MANAGED_UPDATE_ROLLBACK_ENABLED` está ativado (consulte [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Com a opção ou o sinalizador desativado, `omniroute update` e o painel comportam-se exatamente como antes.

**Suportado:** um npm install global em Linux, executado como o serviço gerido por CLI (`omniroute serve --daemon`, o ficheiro pid em `DATA_DIR/server/`).** Não compatível** (a actualização mantém o fluxo de hoje, com uma mensagem a dizer porquê): Docker, Electron, Windows, instalações a partir da fonte, o supervisor de primeiro plano (`omniroute serve` sem `--daemon`) e serviços executados por systemd ou pm2. Um host compatível é recusado antes que alguma coisa seja alterada quando outra actualização gerida está em execução ou quando o disco não consegue conter o instantâneo.

O que faz, por ordem:

1. Pré-voo: verifica o corte acima, a versão instalada, o ambiente de serviço (diretório de dados, porta, sem TLS) e o espaço livre em disco.
2. Inicia um coordenador desanexado que é executado a partir de uma cópia fora da árvore de pacotes, porque `npm install -g` substitui essa árvore. É necessário um bloqueio exclusivo e regista o seu estado em `DATA_DIR/managed-update/<operation id>/state.json`.
3. Interrompe o serviço e copia `DATA_DIR` (sem `managed-update/`) e o pacote instalado para esse directório de operação.
4. Executa `npm install -g omniroute@<exact version> --include=optional --legacy-peer-deps`, inicia novamente o serviço e aguarda até 3 minutos pela prontidão.
5. Prontidão significa um processo que não é um dos interrompidos, a versão de destino no disco e `/api/health/ping` respondendo 200 (verifica SQLite). Os 200 de um processo antigo nunca contam.
6. Se isto falhar, interrompe o candidato, move os dados do candidato e a árvore de pacotes com falha (`candidate-data/` e `<package>.failed-<id>`; são mantidos para diagnóstico, nunca eliminados), restaura o instantâneo uma vez, inicia a versão anterior e prova que está pronto da mesma forma.

O resultado é `updated`, `rolled-back` (saída 1, a versão anterior está novamente a ser executada), `manual-recovery` (saída 1) ou `unsupported`. Após `manual-recovery` o instantâneo é preservado e o comando imprime os passos; resumindo: execute `omniroute stop`, mova o conteúdo actual `DATA_DIR` de lado (não os apague), copie `DATA_DIR/managed-update/<operation id>/data-snapshot/` de volta, reinstale a versão anterior se necessário (`npm install -g omniroute@<previous>`) e depois `omniroute serve --daemon`. Uma cópia do pacote anterior está próxima do instantâneo de dados (`previous-package/`). Em caso de sucesso e numa reversão limpa, as cópias do instantâneo são removidas; o ficheiro de estado, os registos e os artefactos de falha mantidos permanecem.

Limites a conhecer: o serviço fica inativo enquanto o pacote é trocado e o candidato responde ao tráfego real durante a sua janela de prontidão. Uma sessão do painel apresenta uma breve interrupção; a página mantém a última fase conhecida e lê o resultado final por id (`GET /api/system/version?operationId=<id>`, autenticação de gestão) assim que o servidor estiver de volta.

---

## Google Gemini CLI através de `omniroute run gemini`

Contrato verificado com o `@google/gemini-cli` 0.50.0: a CLI respeita
`GOOGLE_GEMINI_BASE_URL` e envia `POST /v1beta/models/<model>:generateContent`
(e `:streamGenerateContent?alt=sse`) para esse URL — exatamente a interface Gemini
nativa do OmniRoute (`/v1beta`). O `omniroute run gemini` configura isto
automaticamente:

- `GOOGLE_GEMINI_BASE_URL` → o URL base ativo do OmniRoute (raiz, sem `/v1`);
- `GEMINI_API_KEY` → a credencial do OmniRoute determinada (opção/ambiente/contexto);
- um **`GEMINI_CLI_HOME` temporário e isolado**, cujo `.gemini/settings.json`
  seleciona a autenticação `gemini-api-key`, para que uma sessão OAuth da Google
  armazenada (Code Assist) nunca substitua o arranque direcionado para o OmniRoute —
  removido após a saída;
- **higiene do ambiente**: o ambiente do processo filho é limpo de `GOOGLE_API_KEY`,
  `GOOGLE_GENAI_USE_VERTEXAI` e `GOOGLE_GENAI_USE_GCA` (que redirecionariam a
  autenticação para o Vertex/Code Assist), e
  `GEMINI_DEFAULT_AUTH_TYPE=gemini-api-key` é definido como salvaguarda adicional —
  os outros destinos de `run` recebem o mesmo tratamento para as respetivas variáveis
  em conflito;
- injeção de `--model <id>` a partir de `--provider`/`--model`.

```bash
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "hello"
```

A proteção de confiança no espaço de trabalho do Gemini continua a aplicar-se no modo
sem interface — passe `--skip-trust` (ou marque o diretório como fidedigno
interativamente); o iniciador não a contorna deliberadamente. Este iniciador é
distinto do **registo ACP** (`src/lib/acp/registry.ts`, `gemini --acp`), que continua
a ser a integração do protocolo de agentes para `/dashboard/acp-agents`.

---

## Atualizar um Antigravity CLI instalado

Na máquina onde executa Antigravity CLI, utilize:

```bash
omniroute runtime update-agy
agy --version
```

O comando encontra `agy` no PATH do seu terminal (`agy.exe` no Windows) e executa [o actualizador nativo](https://antigravity.google/docs/cli/reference#command-line-subcommands) do Google. O atualizador seleciona a versão mais recente e reporta o resultado no seu terminal. Necessita de acesso de rede ao Google e permissão de escrita para a instalação. Defina `HTTPS_PROXY` no seu terminal antes de executar o comando se a sua rede exigir um proxy. Reinicie qualquer sessão Antigravity em execução após a conclusão de uma atualização.

---

## Arnês DeepSeek (`dsh`) à mão

`omniroute launch deepseek` configura DeepSeek Harness para uma sessão sem tocar nos seus ficheiros (consulte [LAUNCH.md](./LAUNCH.md) ). Para utilizar uma configuração persistente, aponte você mesmo o chicote para OmniRoute. Não há comando `setup-*` nem cartão de painel para ele.

DeepSeek Harness comunica com DeepSeek Messages API (o formato Anthropic Messages) e publica em `<base>/v1/messages`. OmniRoute serve essa rota.

```bash
export DEEPSEEK_BASE_URL=http://127.0.0.1:20128   # the OmniRoute root
export DEEPSEEK_API_KEY=<your OmniRoute key>
dsh web
```

- **Base URL.** Utilize a raiz OmniRoute sem `/v1`, como acima. O chicote acrescenta `/v1/messages`. Reutiliza um segmento `/v1` final exacto, pelo que `http://127.0.0.1:20128/v1` fornece o mesmo URL. Qualquer outro prefixo de caminho permanece à frente de `/v1/messages`: `http://host/api` posta em `/api/v1/messages`. O valor deve ser um HTTP(S) URL sem credenciais, consulta ou fragmento.
- **Onde é lido.** O chicote lê esta variável do ambiente que inicia `dsh` ou de `$DSH_HOME/.env`. Um `.env` num diretório de projeto é propositadamente ignorado.
- **Chave.** `DEEPSEEK_API_KEY` é enviado como `x-api-key` juntamente com `anthropic-version`. OmniRoute aceita este par como chave API, por isso coloca aí uma chave OmniRoute.
- **Lista de modelos.** O arnês pede `/models` apenas na origem oficial DeepSeek. Através do OmniRoute não lista modelos, por isso declare os que pretende na entrada `llm-deepseek` do `$DSH_HOME/profiles/<profile>/cordis.patch.yml` e reafirme os campos que mantém:

  ```yaml
  - id: llm-deepseek
    name: "@deepseek-ai/dsh-llm-deepseek-api-key"
    config:
      baseURL: http://127.0.0.1:20128
      apiKeyEnv: DEEPSEEK_API_KEY
      models:
        - id: <OmniRoute model id>
          name: <label>
          contextWindow: <tokens>
  ```

  Substituir `models` substitui a lista inteira. O ID do modelo vai para OmniRoute inalterado.

- **ID da sessão.** O chicote envia o seu ID de sessão em `x-deepseek-harness-session-id`. OmniRoute não lê este cabeçalho, pelo que a fixação da conta por sessão volta à primeira mensagem da conversa.

---

## Varrimento de fumo real (opt-in)

A regressão determinística do plano de lançamento é realizada em CI (`tests/unit/cli/run-command.test.ts`, `tests/unit/cli/run-execution.test.ts`). Para validar os binários REAL num servidor REAL OmniRoute, existe um equipamento opcional em `tests/integration/upstream-cli-smoke.int.test.ts`. Nunca é executado automaticamente (cada subteste é ignorado, a menos que `RUN_CLI_SMOKE=1`), passa a credencial por env-var NAME (nunca por valor), redige strings em forma de chave de qualquer saída registada, ignora alvos cujo binário não está instalado e classifica falhas como auth/upstream/config em vez de um booleano simples:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opcional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen,omp"` restringe a varredura; `OMNIROUTE_SMOKE_TIMEOUT_MS` substitui o tempo limite de 120 segundos por destino.

---

## Desligar, voltar a ligar ou desinstalar

`omniroute config disconnect <tool>` retira OmniRoute do código Claude (`claude`) ou Codex (`codex`). Quando existe um backup anterior OmniRoute, este devolve os valores que essas configurações lá tinham. O Codex `OPENAI_API_KEY` em `~/.codex/auth.json` é a exceção: só é removido, nunca restaurado, por isso volte a colocar a sua própria chave, se tiver uma. `omniroute config reconnect <tool>` copia as definições OmniRoute do backup mais recente feito enquanto a ferramenta estava ligada. Ambos funcionam com OmniRoute parado: editam os próprios ficheiros da ferramenta e reutilizam os backups no `<DATA_DIR>/backups/<tool>/`. Consulte [Quando o próprio OmniRoute está inacessível](../architecture/RESILIENCE_GUIDE.md#when-omniroute-itself-is-unreachable).

O código Claude conta como ligado ao OmniRoute quando o seu `env.ANTHROPIC_BASE_URL` é um endereço localhost na porta do OmniRoute ou um URL OmniRoute escreveu lá: o painel Apply e `omniroute config set claude` registam cada URL que escrevem em `<DATA_DIR>/cli-tools/claude-gateway-urls.json`. Qualquer outro URL é o seu próprio fornecedor, que `disconnect` restaura e `reconnect` substitui. O cartão do painel utiliza o mesmo teste. Um URL remoto ou de túnel que introduziu `settings.json` manualmente conta quando o aplica em OmniRoute.

`omniroute uninstall` remove o pacote npm global e mantém o diretório de dados. `omniroute uninstall --full` também apaga o directório de dados, após copiar dele os backups de configuração do cliente. Consulte o [Guia de desinstalação](./UNINSTALL.md).

## Veja também

- [Configuração do código Claude](./CLAUDE-CODE-CONFIGURATION.md) — o guia mais profundo do código Claude
- [configuração Codex CLI](./CODEX-CLI-CONFIGURATION.md) — a configuração base única `[model_providers.omniroute]`
- Contextos — [de modo remoto](./REMOTE-MODE.md), tokens de acesso com âmbito, direcionando um servidor remoto
- [Referência de ferramentas CLI](../reference/CLI-TOOLS.md) — o catálogo completo de ferramentas suportadas páginas do painel +
- [Guia de configuração,](./SETUP_GUIDE.md) métodos de instalação — e integração na primeira execução
- [Afinidade de sessão](./CODEX-CLI-CONFIGURATION.md#1-session-affinity--pin-one-conversation-to-one-account) — `sessionAffinityTtlMs` mantém uma conta por sessão para qualquer fornecedor, incluindo Qoder; o `0` padrão deixa desativado
- [Guia de desinstalação](./UNINSTALL.md) — reverter configuração do cliente e remover OmniRoute
