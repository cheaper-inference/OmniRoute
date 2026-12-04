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

Existe também um iniciador genérico — `omniroute run <target>` — que gera `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` ou `whycodes` com o env correcto injectado, sem escrever qualquer configuração. Os alvos e os seus aliases provêm do manifesto canónico `bin/cli/cli-manifest.mjs` (`claude-code|cc|anthropic`, `codex-cli|openai-codex|openai`, `goose-cli`, `open-code`, `qwen-code`, `gemini-cli`, `why-codes|why`) e `omniroute completion` oferece as mesmas palavras-alvo derivadas do manifesto. `omniroute launch <tool>` inicia uma ferramenta de codificação suportada com um token de sessão por inicialização e uma lista de modelos criada a partir dos fornecedores que ligou e inicia automaticamente um gateway local quando nenhum é executado (consulte [LAUNCH.md](./LAUNCH.md) ). Os inicializadores herdados por ferramenta — `omniroute launch` sem nome de ferramenta (Claude Code) e `omniroute launch-codex` (Codex) — permanecem disponíveis.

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

- [Configuração do código Claude](./CLAUDE-CODE-CONFIGURATION.md)
- [configuração Codex CLI](./CODEX-CLI-CONFIGURATION.md)
- [Modo remoto](./REMOTE-MODE.md) — conduzir um OmniRoute remoto (VPS / Tailnet) do seu portátil
- [Código VS Copilot Chat](./VSCODE-COPILOT.md) — a extensão OmniCopilot ; também pode executar estes comandos `setup-*` para si a partir de dentro do editor

---

## Mesa mestre

Cada comando honra o** contexto ativo** (definido com `omniroute connect`, ver [Modo Remoto](./REMOTE-MODE.md) ) ou sinalizadores `--remote <url> --api-key <key>` explícitos. "Local vs remote" abaixo significa: sem flags, tem como alvo `http://localhost:20128`; com `--remote` (ou um contexto remoto ativo) configura esse servidor como back-end e escreve a configuração localmente. As receitas baseadas em catálogos também procuram modelos desse servidor.

| Comando                    | Ferramenta                                 | O que escreve                                                                                                                                                               | Sinalizadores principais                                                                                                                   | Local x remoto |
| -------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------- |
| `omniroute setup-codex`    | OpenAI Codex CLI                           | `~/.codex/<name>.config.toml` — um perfil por modelo de texto compatível (`codex --profile <name>`)                                                                         | `--remote` `--api-key` `--only` `--dry-run` `--port` `--codex-home`                                                                        | Ambos          |
| `omniroute setup-claude`   | Código Claude                              | `~/.claude/profiles/<name>/settings.json` — um perfil por modelo correspondente (`CLAUDE_CONFIG_DIR`)                                                                       | `--remote` `--api-key` `--only` `--dry-run` `--port` `--claude-home`                                                                       | Ambos          |
| `omniroute setup-opencode` | OpenCode (compatível com openai)           | fornecedor `~/.config/opencode/opencode.json` — `omniroute` com cada modelo de catálogo (`opencode -m omniroute/<model>`)                                                   | `--remote` `--api-key` `--only` `--model` `--dry-run` `--port`                                                                             | Ambos          |
| `omniroute setup-cline`    | Cline                                      | `~/.cline/data/{globalState,secrets}.json` (CLI mode ) + imprime as definições de extensão do código VS                                                                     | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--cline-dir`                                                                | Ambos          |
| `omniroute setup-kilo`     | Código do quilo                            | `~/.local/share/kilo/auth.json` (CLI) + mescla `kilocode.*` em VS Código `settings.json` se presente                                                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--auth-path` `--vscode-settings`                                            | Ambos          |
| `omniroute setup-continue` | Continuar / `cn` CLI                       | modelos `~/.continue/config.yaml` — `provider: openai`, chave via `${{ secrets.OMNIROUTE_API_KEY }}`                                                                        | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Ambos          |
| `omniroute setup-cursor`   | Cursor                                     | Nada — imprime os passos da aplicação (Cursor config é opaco SQLite)                                                                                                        | `--remote` `--api-key` `--only` `--port`                                                                                                   | Ambos          |
| `omniroute setup-roo`      | Código Roo                                 | `~/.omniroute/roo-settings.json` (importar documento) + define `roo-cline.autoImportSettingsPath` se existir um código VS `settings.json`                                   | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--import-path` `--vscode-settings`                                          | Ambos          |
| `omniroute setup-crush`    | Esmagamento                                | `~/.config/crush/crush.json` — `openai-compat`, chave via `$OMNIROUTE_API_KEY`                                                                                              | `--remote` `--api-key` `--only` `--dry-run` `--port` `--config-path`                                                                       | Ambos          |
| `omniroute setup-zed`      | Zed                                        | fornecedor `~/.config/zed/settings.json` — `openai_compatible.omniroute` (modelos compatíveis com as ferramentas ≤ 25), chave via `$OMNIROUTE_API_KEY`                      | `--remote` `--api-key` `--only` `--reset` `--dry-run` `--port` `--config-path`                                                             | Ambos          |
| `omniroute setup-goose`    | Ganso                                      | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER`/`OPENAI_HOST`/`GOOSE_MODEL`) + imprime env receita                                                                          | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos          |
| `omniroute setup-aider`    | Ajudante                                   | `~/.aider.conf.yml` (`openai-api-base` + `model: openai/<id>`) + imprime env receita                                                                                        | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos          |
| `omniroute setup-qwen`     | Código Qwen                                | `~/.qwen/settings.json` — V4 matriz `modelProviders.openai` + `OMNIROUTE_API_KEY` em `~/.qwen/.env`                                                                         | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path` `--env-path`                                                 | Ambos          |
| `omniroute setup-gemini`   | Gemini CLI (nativo Gemini API)             | seleção e modelo de autenticação `~/.gemini/settings.json` — ; Chave `~/.gemini/.env` —, raiz do servidor e ambiente Gemini                                                 | `--remote` `--context` `--api-key` `--model` `--yes` `--dry-run` `--port` `--gemini-home` `--settings-path` `--env-path`                   | Ambos          |
| `omniroute setup-5dive`    | 5dive (frota de agente)                    | Nada em `$HOME` — grava um 5dive** perfil de autenticação** (`/var/lib/5dive/auth-profiles/<name>/`) via `5dive agent auth set`; apenas root, é executado no host da frota  | `--remote` `--api-key` `--model` `--auth-profile` `--agent` `--byo-provider` `--fivedive-bin` `--no-sudo` `--yes` `--dry-run` `--port`     | Ambos          |
| `omniroute setup-whycodes` | WhyCodes                                   | WhyCodes `config.toml` (`[providers.omniroute]` + `[default_model]`); o caminho é `$WHYCODES_HOME/config.toml` ou `~/.whycodes/config.toml`                                 | `--remote` `--api-key` `--model` `--yes` `--dry-run` `--port` `--config-path`                                                              | Ambos          |
| `omniroute run <target>`   | Lançamento em tempo de execução (genérico) | Nada — gera `claude`/`codex`/`aider`/`goose`/`opencode`/`qwen`/`gemini`/`whycodes` com o ambiente e argumentos corretos; Qwen e Gemini utilizam uma casa isolada temporária | `--remote` `--base-url` `--context` `--provider` `--model` `--api-key` `--api-key-env` `--dry-run` `--json` `--port` `--profile` `--token` | Ambos          |
| `omniroute launch`         | Código Claude                              | Nada — gera `claude` com `ANTHROPIC_BASE_URL`/`ANTHROPIC_AUTH_TOKEN` injectado                                                                                              | `--remote` `--api-key` `--token` `--profile` `--port`                                                                                      | Ambos          |
| `omniroute launch <tool>`  | Qualquer ferramenta iniciável              | Nada na sua própria configuração: configuração por arranque num diretório temporário privado, um token de sessão                                                            | `--model` `--all-models` `--list` `--remote` `--port` `--api-key` `--profile` `--dry-run` `--json`                                         | Ambos          |
| `omniroute launch-codex`   | OpenAI Codex CLI                           | Nada — gera `codex` com o fornecedor `omniroute` injetado através de sinalizadores `-c`                                                                                     | `--remote` `--api-key` `--profile` (`-p`) `--port`                                                                                         | Ambos          |

Notas sobre os sinalizadores (verificados na fonte do comando):

- `--remote <url>` — utiliza um OmniRoute remoto (substitui `--port` e o contexto activo). `--api-key <key>` fornece a credencial para esse servidor (o predefinido é `OMNIROUTE_API_KEY` env var ou o token do contexto ativo).
- substrings `--only <patterns>` — separadas por vírgula; mantenha apenas o modelo IDs correspondente (por exemplo, `--only glm,kimi`). Disponível em `setup-codex`, `setup-claude`, `setup-opencode`, `setup-continue`, `setup-cursor`, `setup-crush`, `setup-zed`.
- `--dry-run` — imprime exatamente o que seria escrito sem tocar no sistema de ficheiros. Disponível em todos os comandos `setup-*`** exceto** `setup-cursor` (que nunca grava um ficheiro).
- `--model <id>` — obrigatório (ou escolhido interactivamente) para as ferramentas que não possuem descoberta automática de modelos: Cline, Kilo, Roo, Goose, Qwen, Gemini, Aider, 5dive, WhyCodes. Estas ferramentas também aceitam `--yes` para execuções não interactivas (que requerem `--model`). `setup-opencode` utiliza `--model` para definir o modelo de nível superior padrão.
- `--model <id>` on `omniroute run` segue a cablagem por destino do manifesto (`bin/cli/cli-manifest.mjs`):** ajudante** recebe `--model openai/<id>` e** código aberto** `--model omniroute/<id>` (o prefixo é adicionado apenas quando o id ainda não o contém);** qwen** e** Gémeos** receber o id literalmente;** Cláudio** obtém via `ANTHROPIC_MODEL`,** ganso** via `GOOSE_MODEL`,** porquêcódigos** via `-P omniroute -m <id>` e** códice** através de argumentos `-c model_providers.omniroute.*`.**Qwen é o único alvo de execução que requer `--model`** — `omniroute run qwen` sem ele sai `2` com um erro explícito.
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
```

`configure` delega atualmente nas receitas testadas para `codex`, `claude`, `opencode`, `qwen`, `gemini`, `aider`, `goose`, `cline`, `continue`, `kilo`, `5dive` e `whycodes`. As entradas de catálogo apenas IDE, MITM e apenas guia permanecem fluxos `setup-*`/manual explícitos e não são apresentadas como destinos de inicialização.

> `setup-opencode` é o** leve compatível com openai** integração OpenCode. Existe também uma integração de plugin mais rica — `omniroute setup opencode` — que instala `@omniroute/opencode-plugin`. São comandos diferentes; a tabela acima documenta `setup-opencode`.
>
> O plugin vem em dois pacotes, um por OpenCode principal, porque os dois carregadores esperam pontos de entrada diferentes: `@omniroute/opencode-plugin` para OpenCode v1 e `@omniroute/opencode-plugin-v2` para OpenCode v2. O pacote v2 é novo (`0.1.0`) e segue um contrato de host que ainda está em curso, pelo que lê a forma OpenCode sementes no rascunho do catálogo em vez de assumir um. Instale-o adicionando uma entrada `plugins` a `opencode.json`; `omniroute setup opencode` ainda instala o pacote v1. As opções e a ordem de pesquisa de credenciais estão no pacote README.

---

## Utilização local

Com o OmniRoute em execução em `localhost:20128`, basta executar o comando de configuração para a sua
ferramenta. O catálogo é obtido a partir do servidor local.

```bash
# Codex: escrever um perfil por cada modelo correspondente em ~/.codex/
omniroute setup-codex
codex --profile glm52            # utilizar um perfil gerado

# Claude Code: escrever perfis por modelo e, em seguida, iniciar um
omniroute setup-claude
omniroute launch --profile glm52

# OpenCode: escrever o fornecedor compatível com OpenAI com todos os modelos do catálogo
omniroute setup-opencode
export OMNIROUTE_API_KEY=sk-...  # referenciada através de {env:OMNIROUTE_API_KEY}, nunca guardada em disco
opencode -m omniroute/glm/glm-5.2 "..."

# As ferramentas sem deteção automática requerem um modelo explícito:
omniroute setup-aider --model glm/glm-5.2
omniroute setup-qwen --model qwen/qwen3.8-max-preview

# Pré-visualizar sem escrever nada:
omniroute setup-continue --dry-run
```

Inicie sem escrever qualquer configuração (apenas injeção de variáveis de ambiente):

```bash
omniroute launch                 # Claude Code → OmniRoute local
omniroute launch-codex           # Codex CLI → OmniRoute local
omniroute launch-codex --profile glm52
omniroute run claude --model openai/gpt-5.4
omniroute run codex --model openai/gpt-5.4 --dry-run --json
omniroute run aider --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini --model glm/glm-5.2 -- --skip-trust -p "reply OK"

# Caminho explícito do comando: transmitir tudo o que vier depois de --
omniroute run claude -- --print-system-prompt "review this diff"
```

---

## Utilização remota

Aponte qualquer comando de configuração para um OmniRoute remoto com `--remote` + `--api-key`. O
catálogo é obtido a partir do servidor remoto; a configuração é escrita na sua máquina local.

```bash
# OpenCode contra um VPS remoto, mantendo apenas os modelos glm/kimi
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx \
  --only glm,kimi
opencode -m omniroute/glm/glm-5.2 "..."   # exportar primeiro OMNIROUTE_API_KEY

# Perfis do Codex a partir de um catálogo remoto
omniroute setup-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx

# Iniciar uma CLI diretamente contra o servidor remoto
omniroute launch       --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute launch-codex --remote http://192.168.0.15:20128 --api-key oma_live_xxx
```

Em vez de passar `--remote`/`--api-key` de cada vez, inicie sessão uma vez e permita que o
**contexto ativo** os forneça automaticamente:

```bash
omniroute connect 192.168.0.15        # emite um token com âmbito limitado e guarda o contexto
omniroute setup-codex                 # ← utiliza agora o catálogo remoto
omniroute setup-opencode              # ← igual
omniroute launch                      # ← Claude Code contra o servidor remoto
```

Consulte [Modo remoto](./REMOTE-MODE.md) para obter informações sobre contextos, âmbitos e gestão de tokens.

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

## Convenções básicas URL (que ferramentas pretendem `/v1`)

OmniRoute expõe a superfície OpenAI em `/v1`, a superfície Anthropic na raiz e uma superfície Gemini nativa em `/v1beta`. Cada integração está ligada à forma que a sua ferramenta espera (verificada na fonte do comando):

| Integração                                                                 | Base URL escrita | `/v1`?                                     |
| -------------------------------------------------------------------------- | ---------------- | ------------------------------------------ |
| `setup-cline` (`openAiBaseUrl`)                                            | raiz             | Não - Cline anexa `/v1/chat/completions`   |
| `setup-goose` (`OPENAI_HOST`)                                              | raiz             | Não - Goose anexa o caminho                |
| `setup-aider` (`OPENAI_API_BASE`)                                          | raiz             | Não - LiteLLM anexa `/v1/chat/completions` |
| `setup-kilo`, `setup-roo`, `setup-continue`, `setup-crush`, `setup-cursor` | com `/v1`        | Sim                                        |
| `setup-zed` (`language_models.openai_compatible.omniroute.api_url`)        | com `/v1`        | Sim                                        |
| `setup-claude` (`ANTHROPIC_BASE_URL`), `launch`                            | raiz             | Não - o código Claude anexa `/v1/messages` |
| `setup-codex`, `launch-codex` (`model_providers.omniroute.base_url`)       | com `/v1`        | Sim                                        |
| `setup-qwen` (`modelProviders.openai[].baseUrl`)                           | com `/v1`        | Sim                                        |
| `run gemini` (`GOOGLE_GEMINI_BASE_URL`)                                    | raiz             | Não — o SDK anexa `/v1beta/models/…`       |
| `setup-5dive` (`ANTHROPIC_BASE_URL` no perfil de autenticação)             | raiz             | Não - o código Claude anexa `/v1/messages` |
| `setup-whycodes` (`[providers.omniroute].base_url`)                        | com `/v1`        | Sim - WhyCodes posta `/chat/completions`   |

---

## Mantendo as dependências nativas atualizadas: `--include=optional`

Quando atualiza com `omniroute update` (após confirmação ou com `--apply`), OmniRoute executa a instalação com `--include=optional` integrado:

```bash
npm install -g omniroute@latest --include=optional
```

Isto é** não** um sinalizador que passa para `omniroute update` — é sempre aplicado pelo atualizador. Garante que o `optionalDependencies` (`better-sqlite3`, `keytar`, `tls-client`, a pilha LLMLingua SLM ) sobrevive à actualização, mesmo que a sua configuração npm tenha `omit=optional` definido, o que, de outra forma, eliminaria silenciosamente o controlador SQLite nativo e a ligação do porta-chaves do sistema operativo. Para visualizar o comando exato sem aplicar:

```bash
omniroute update --dry-run
# [DRY RUN] Would run: npm install -g omniroute@latest --include=optional
```

Outros sinalizadores `omniroute update` (verificados na fonte): `--check` (saída 1 se estiver desatualizado), `--apply` (instalar sem avisar), `--changelog`, `--no-backup`, `--yes`, `--rollback-on-failure` (ver abaixo).

### A recuperar de uma atualização com falha: `--rollback-on-failure`

`omniroute update --rollback-on-failure` (desativado por defeito) instala a nova versão exata e, se não for possível comprovar que está íntegra, volta a colocar a versão anterior e os seus dados. O botão de atualização do painel faz o mesmo quando o sinalizador de recurso `MANAGED_UPDATE_ROLLBACK_ENABLED` está ativado (consulte [`FEATURE_FLAGS.md`](../reference/FEATURE_FLAGS.md) ). Com a opção ou o sinalizador desativado, `omniroute update` e o painel comportam-se exatamente como antes.

**Suportado:** uma instalação npm global em Linux, a correr como o serviço gerido por CLI (`omniroute serve --daemon`, o ficheiro pid em `DATA_DIR/server/`).** Não compatível** (a actualização mantém o fluxo de hoje, com uma mensagem a dizer porquê): Docker, Electron, Windows, instalações da fonte, o supervisor de primeiro plano (`omniroute serve` sem `--daemon`) e serviços executados por systemd ou pm2. Um host compatível é recusado antes que alguma coisa seja alterada quando outra actualização gerida está em execução ou quando o disco não consegue conter o instantâneo.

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

## Verificação real rápida (opcional)

As execuções determinísticas de regressão do plano de inicialização são realizadas em CI (`tests/unit/cli/run-command.test.ts`,
`tests/unit/cli/run-execution.test.ts`). Para validar os binários REAIS num servidor
OmniRoute REAL, existe uma infraestrutura opcional em
`tests/integration/upstream-cli-smoke.int.test.ts`. Nunca é executada automaticamente
(cada subteste é ignorado, a menos que `RUN_CLI_SMOKE=1`), transmite a credencial através do NOME
de uma variável de ambiente (nunca através do valor), oculta cadeias com formato de chave em qualquer resultado registado, ignora
alvos cujo binário não esteja instalado e classifica as falhas como
autenticação / upstream / configuração, em vez de usar um simples valor booleano:

```bash
RUN_CLI_SMOKE=1 \
OMNIROUTE_SMOKE_BASE_URL="http://localhost:20128" \
OMNIROUTE_SMOKE_MODEL="<provider/model>" \
OMNIROUTE_SMOKE_API_KEY_ENV="OMNIROUTE_API_KEY" \
node --import tsx/esm --test tests/integration/upstream-cli-smoke.int.test.ts
```

Opcional: `OMNIROUTE_SMOKE_TARGETS="codex,opencode,qwen"` restringe a verificação;
`OMNIROUTE_SMOKE_TIMEOUT_MS` substitui o tempo limite de 120 s por alvo.

---

## Consulte também

- [Configuração do Claude Code](./CLAUDE-CODE-CONFIGURATION.md) — o guia mais aprofundado do Claude Code
- [Configuração do Codex CLI](./CODEX-CLI-CONFIGURATION.md) — a configuração base única de `[model_providers.omniroute]`
- [Modo remoto](./REMOTE-MODE.md) — contextos, tokens de acesso com âmbito definido e controlo de um servidor remoto
- [Referência das ferramentas CLI](../reference/CLI-TOOLS.md) — o catálogo completo de ferramentas suportadas + páginas do painel
- [Guia de configuração](./SETUP_GUIDE.md) — métodos de instalação e integração na primeira execução
