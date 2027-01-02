# 🐳 Docker Guide — OmniRoute (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../guides/DOCKER_GUIDE.md) · 🇪🇹 [am](../../../am/docs/guides/DOCKER_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/guides/DOCKER_GUIDE.md) · 🇦🇿 [az](../../../az/docs/guides/DOCKER_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/guides/DOCKER_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/guides/DOCKER_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/guides/DOCKER_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/guides/DOCKER_GUIDE.md) · 🇩🇰 [da](../../../da/docs/guides/DOCKER_GUIDE.md) · 🇩🇪 [de](../../../de/docs/guides/DOCKER_GUIDE.md) · 🇬🇷 [el](../../../el/docs/guides/DOCKER_GUIDE.md) · 🇪🇸 [es](../../../es/docs/guides/DOCKER_GUIDE.md) · 🇪🇪 [et](../../../et/docs/guides/DOCKER_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/guides/DOCKER_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/guides/DOCKER_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/guides/DOCKER_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/guides/DOCKER_GUIDE.md) · 🇮🇱 [he](../../../he/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/guides/DOCKER_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/guides/DOCKER_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/guides/DOCKER_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/guides/DOCKER_GUIDE.md) · 🇮🇩 [id](../../../id/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/guides/DOCKER_GUIDE.md) · 🇮🇹 [it](../../../it/docs/guides/DOCKER_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/guides/DOCKER_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/guides/DOCKER_GUIDE.md) · 🇰🇭 [km](../../../km/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/guides/DOCKER_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/guides/DOCKER_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/guides/DOCKER_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/guides/DOCKER_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/guides/DOCKER_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/guides/DOCKER_GUIDE.md) · 🇲🇲 [my](../../../my/docs/guides/DOCKER_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/guides/DOCKER_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/guides/DOCKER_GUIDE.md) · 🇳🇴 [no](../../../no/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [or](../../../or/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/guides/DOCKER_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/guides/DOCKER_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/guides/DOCKER_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/DOCKER_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/guides/DOCKER_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/guides/DOCKER_GUIDE.md) · 🇱🇰 [si](../../../si/docs/guides/DOCKER_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/guides/DOCKER_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/guides/DOCKER_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/guides/DOCKER_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/guides/DOCKER_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/guides/DOCKER_GUIDE.md) · 🇮🇳 [te](../../../te/docs/guides/DOCKER_GUIDE.md) · 🇹🇭 [th](../../../th/docs/guides/DOCKER_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/guides/DOCKER_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/DOCKER_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/guides/DOCKER_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/guides/DOCKER_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/guides/DOCKER_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/guides/DOCKER_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/DOCKER_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/DOCKER_GUIDE.md)

---

> Referência completa para a implementação com Docker. Para um início rápido, consulte a [secção sobre Docker no README](../README.md#-docker).

## Índice

- [Execução rápida](#quick-run)
- [Com ficheiro de ambiente](#with-environment-file)
- [Docker Compor](#docker-compose)
- [Perfis disponíveis](#available-profiles)
- [Endurecimento de contentores](#container-hardening)
- [Configurar ferramentas do host CLI quando OmniRoute é executado no Docker](#configuring-host-cli-tools-when-omniroute-runs-in-docker)
- [Sidecar Redis](#redis-sidecar)
- [Sidecar Qdrant](#qdrant-sidecar)
- [Composição de produção](#production-compose)
- [Estágios do Dockerfile](#dockerfile-stages)
- [Variáveis Críticas de Ambiente](#critical-environment-variables)
- [Docker Compor com Caddy (HTTPS)](#docker-compose-with-caddy-https-auto-tls)
- [Túnel Rápido Cloudflare](#cloudflare-quick-tunnel)
- [Tags de imagem](#image-tags)
- [Atualizações do painel no Docker](#dashboard-updates-in-docker)
- [Disponibilidade: SQLite padrão é uma réplica única](#availability-default-sqlite-is-single-replica)
- [erros regionais Gemini dentro Docker](#gemini-regional-errors-inside-docker)
- [Notas importantes](#important-notes)

---

## Execução rápida

> **Auto-host num comando?** Consulte o [Guia de auto-hospedagem](../getting-started/SELF_HOST_GUIDE.md) — `docker compose -f docker-compose.selfhost.yml up -d` (imagem publicada + Redis, apenas loopback, sem escolha de perfil). O Quick Run abaixo é o caminho de contentor único para utilizadores que já executam Redis noutro local.

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Com ficheiro de ambiente

```bash
# Copy and edit .env first
cp .env.example .env

docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --stop-timeout 40 \
  --env-file .env \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  cheaperinference/omniroute:latest
```

## Docker Compose

```bash
# Perfil base (sem ferramentas CLI)
docker compose --profile base up -d

# Perfil CLI (Claude Code, Codex e OpenClaw integrados)
docker compose --profile cli up -d

# Perfil do anfitrião (concebido principalmente para Linux; monta os binários CLI do anfitrião em modo só de leitura)
docker compose --profile host up -d

# Perfil Web (Chromium/Playwright para fornecedores baseados em sessões Web)
docker compose --profile web up -d

# Combinar CLI + contentor auxiliar CLIProxyAPI
docker compose --profile cli --profile cliproxyapi up -d
```

## Perfis disponíveis

O OmniRoute inclui perfis do Compose para as principais configurações de implementação. Escolha aquele que corresponde ao seu ambiente.

| Perfil               | Serviço          | Quando utilizar                                                                                                                                                      | Comando                                      |
| -------------------- | ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `base` (predefinido) | `omniroute-base` | Servidor sem interface gráfica / ambiente de execução mínimo, sem CLIs de fornecedores incluídas                                                                     | `docker compose --profile base up -d`        |
| `cli`                | `omniroute-cli`  | Fluxos de trabalho com agentes que executam `omniroute providers/setup/doctor` e CLIs incluídas (Codex, Claude Code, Droid, OpenClaw)                                | `docker compose --profile cli up -d`         |
| `host`               | `omniroute-host` | Anfitriões Linux que pretendem acesso semelhante a `network_mode` às CLIs do anfitrião, montando `~/.local/bin`, `~/.codex`, `~/.claude`, etc. em modo só de leitura | `docker compose --profile host up -d`        |
| `cliproxyapi`        | `cliproxyapi`    | Executar o contentor auxiliar [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI) na porta `8317` para encaminhamento proxy para CLIs a montante             | `docker compose --profile cliproxyapi up -d` |
| `web`                | `omniroute-web`  | Fornecedores baseados em sessões Web que necessitam de um navegador: `gemini-web`, `claude-web`, `claude-turnstile` (compila `runner-web`, com Chromium incluído)    | `docker compose --profile web up -d`         |

> É possível combinar vários perfis: `docker compose --profile cli --profile cliproxyapi up -d`.

## Endurecimento de contentores

Os serviços de aplicação `base`, `web`, `cli` e `host` no `docker-compose.yml` utilizam `cap_drop: [ALL]` e a opção de segurança `no-new-privileges:true`. A imagem é executada como o utilizador não root `node` e escuta em portas altas, pelo que não necessita de recursos Linux. A opção de segurança evita que os processos obtenham privilégios através de binários setuid.

Apenas o perfil `cli` monta o socket Docker para o atualizador automático. Consulte [Escotilha de escape: configure o próprio CLIs do contentor](#escape-hatch-configure-the-containers-own-clis-use-sparingly) para obter as implicações de segurança.

O sistema de ficheiros raiz permanece gravável por defeito. O perfil `cli` escreve a configuração CLI e as caches no diretório inicial do contentor, o perfil `web` armazena o estado da sessão do Chromium e o tempo de execução Next.js pode escrever caches fora de `/app/data`.

Para testar um sistema de ficheiros raiz de leitura apenas com o perfil `base`, guarde-o como `docker-compose.override.yml` junto a `docker-compose.yml`. O Compose lê a substituição automaticamente.

```yaml
services:
  omniroute-base:
    read_only: true
    tmpfs:
      - /tmp
```

```bash
docker compose --profile base up -d
```

A montagem `/app/data` existente permanece gravável. Teste a sua carga de trabalho antes de utilizar esta substituição na produção, pois pode ser necessário escrever noutros caminhos.

## Configurar ferramentas do host CLI quando OmniRoute é executado no Docker

`omniroute setup-codex`, `setup-claude`, `config set <tool>` e o painel** Guardar configuração** botão todos escrevem ficheiros como `~/.codex/*.config.toml`. Estes caminhos significam apenas algo na máquina onde o CLI é realmente executado. Execute-os dentro do contentor e a escrita chegará à própria casa do contentor (`/home/node` — a imagem é executada `USER node`), onde nenhum host CLI a lerá alguma vez e onde será descartada no momento em que o contentor for recriado.

OmniRoute detecta isto e recusa a escrita com instruções em vez de reportar um sucesso que não pode utilizar: o CLI sai `2` e o API responde `422` com `containerEphemeralTarget: true`.

### Recomendado: executar o CLI no host, OmniRoute no Docker

O contentor atende o API; o CLI configura as suas ferramentas de host.

```bash
docker compose --profile base up -d

npm install -g --ignore-scripts --include=optional omniroute
omniroute connect http://localhost:20128   # point the CLI at the container
omniroute setup-codex                      # writes the real ~/.codex on your host
```

Esta é a escolha certa quando Codex, Claude Code, Cursor ou similar é executado no seu portátil — que é a configuração habitual.

### Alternativa: monte os diretórios de configuração do host (perfil `host` )

Se pretender que o próprio contentor grave a sua configuração de host, monte os diretórios e aponte `CLI_CONFIG_HOME` na raiz de montagem. O perfil `host` já faz isso:

```yaml
environment:
  - CLI_CONFIG_HOME=/host-home
  - CLI_ALLOW_CONFIG_WRITES=true
volumes:
  - ~/.codex:/host-home/.codex:rw
  - ~/.claude:/host-home/.claude:rw
```

Uma montagem ligada é o que torna o caminho fiável: OmniRoute lê `/proc/self/mountinfo` e permite gravações em caminhos montados (e em diretórios cujos filhos são montagens, que é exatamente o formato `/host-home` acima), enquanto ainda recusa os desmontados.

### Escotilha de escape: configure o próprio CLIs do contentor (utilize com moderação)

Quando o CLIs reside realmente dentro do contentor (o perfil `cli` ), a escrita é intencional. Passe `--allow-container-write` para qualquer comando `setup-*` ou defina `OMNIROUTE_ALLOW_CONTAINER_CONFIG_WRITE=true` para o servidor. A gravação prossegue com um aviso de que não sobreviverá ao contentor.

> **Aviso de segurança — `cli` perfil + `docker.sock` mount.** O perfil `cli` monta `/var/run/docker.sock` para que o atualizador automático no contentor possa recriar a pilha do daemon do host (`src/lib/system/autoUpdate.ts` investiga este socket e ignora o caminho Docker quando este está em falta). Essa tomada é** um limite de confiança host-raiz** : qualquer coisa que o possa alcançar aciona o daemon Docker do host como root — pode criar, inspecionar, parar e remover qualquer contentor no host. Implicações:
>
> 1. **Nunca exponha a porta do perfil `cli` à rede.** Publique-o no `127.0.0.1` (`ports: "127.0.0.1:${DASHBOARD_PORT:-20128}:..."`) — um perfil `cli` acessível por LAN transforma qualquer RCE ao nível do painel em compromisso total do host. 2.** Não ligue nenhum diretório de host extra ao perfil `cli`.** O socket Docker mais qualquer montagem adicional fornece ao contentor read/write completo para o seu sistema de ficheiros e configuração do host. Se precisar de uma ferramenta para ver um projeto, execute-o localmente com o binário CLI — não o monte no contentor `cli`.
>
> Se não precisar de atualização automática no contentor, deixe o perfil `cli` desativado (`COMPOSE_PROFILES=core,redis` ou mais curto). Os outros perfis não montam o Docker socket .
>
> Consulte `docs/security/MITM-TPROXY-DECRYPT.md` (git; não compilado em `/docs`) para o modelo de ameaça relacionado em torno de MITM e `docs/security/SUPPLY_CHAIN.md` para a cadeia de origem binária `codex`/`claude-code`/`droid`/`openclaw`.

## Sidecar Redis

O OmniRoute depende do Redis para suportar o limitador de taxa distribuído e a cache partilhada. O serviço `redis` está **sempre definido** em `docker-compose.yml` (não está condicionado por nenhum perfil) e é iniciado juntamente com qualquer outro perfil.

| Detalhe                              | Valor                                         |
| ------------------------------------ | --------------------------------------------- |
| Imagem                               | `redis:7-alpine`                              |
| Nome do contentor                    | `omniroute-redis`                             |
| Porta interna                        | `6379`                                        |
| Porta do anfitrião (substituição)    | `REDIS_PORT` (predefinição: `6379`)           |
| Endereço do anfitrião (substituição) | `REDIS_BIND_HOST` (predefinição: `127.0.0.1`) |
| Volume                               | `omniroute-redis-data` → `/data`              |
| Verificação de estado                | `redis-cli ping` (intervalo de 10 s)          |

Variáveis de ambiente relacionadas:

- `REDIS_URL` — cadeia de ligação injetada na aplicação (`redis://redis:6379` por predefinição).
- `REDIS_PORT` — mapeamento da porta do anfitrião para o contentor Redis.
- `REDIS_BIND_HOST` — interface do anfitrião na qual a porta é publicada. A predefinição é `127.0.0.1`.

> **Porquê a interface de loopback por predefinição:** o sidecar é executado sem `requirepass`, e os contentores
> da aplicação acedem-lhe através da rede do Compose (`redis:6379`) — a porta publicada existe
> apenas para ferramentas executadas no anfitrião (`redis-cli`, um `npm run dev` local). A publicação em
> `0.0.0.0` exporia um Redis sem autenticação a todos os anfitriões na sua LAN. Se definir
> `REDIS_BIND_HOST=0.0.0.0`, adicione também `--requirepass` ao `command:` do serviço.

**Não é recomendado desativar o Redis** (o limitador de taxa passará a utilizar o mecanismo alternativo em memória). Se for necessário, remova/comente o bloco do serviço `redis:` em `docker-compose.yml` ou reduza a sua escala para zero:

```bash
docker compose up -d --scale redis=0
```

## Sidecar Qdrant

O perfil `memory` executa Qdrant como um armazenamento de vetores opcional. Consulte [Sistema de memória](../frameworks/MEMORY.md) para saber quando o utilizar.

Uma nova instalação não necessita de nenhum passo extra: `docker compose --profile memory up -d` cria um volume vazio.

### Atualizar um volume Qdrant existente

Qdrant não suporta ignorar versões secundárias num único nó: cada arranque migra o armazenamento do secundário anterior. Iniciar a imagem atual num volume mais antigo pode parar no arranque com `Failed to read segment state`. Passe o volume `omniroute-qdrant-data` pelo patch mais recente de cada menor antes de iniciar o novo ficheiro de composição.

1. Pare o sidecar e guarde uma cópia do volume no directório actual:

   ```bash
   docker compose --profile memory rm --stop --force qdrant
   docker run --rm --entrypoint tar \
     -v omniroute-qdrant-data:/qdrant/storage:ro -v "$PWD:/backup" \
     docker.io/qdrant/qdrant:v1.17.1 czf /backup/qdrant-storage.tgz -C /qdrant/storage .
   ```

2. Inicie cada versão uma vez, por ordem. O loop pára na primeira versão que não arranca ou não fica pronta:

   ```bash
   for version in v1.17.1 v1.18.3 v1.19.2 v1.20.4; do
     if ! docker run -d --name qdrant-upgrade -p 127.0.0.1:6333:6333 \
       -v omniroute-qdrant-data:/qdrant/storage "docker.io/qdrant/qdrant:$version"; then
       echo "Qdrant $version did not start. Free port 6333 and remove any leftover qdrant-upgrade container."
       break
     fi
     if ! timeout 300 bash -c 'until curl -fs -o /dev/null http://127.0.0.1:6333/readyz; do sleep 2; done'; then
       docker logs --tail 50 qdrant-upgrade
       echo "Qdrant $version did not become ready"
       break
     fi
     docker stop qdrant-upgrade && docker rm qdrant-upgrade
   done
   ```

3. Inicie novamente o sidecar: `docker compose --profile memory up -d`.

Ignore as versões em que o seu volume já foi executado. OmniRoute v3.8.55 e anteriores enviados Qdrant v1.12.4 e v3.8.56 enviados v1.17.1; o loop começa na v1.17.1 porque abre o armazenamento escrito pela v1.12.4.

Se um passo falhar, remova o contentor `qdrant-upgrade` e restaure `qdrant-storage.tgz` no volume antes de tentar novamente. Entretanto, OmniRoute continua a funcionar: a recuperação regressa ao armazenamento local quando Qdrant está inacessível.

## Composição de produção

Para um snapshot de produção isolado em execução juntamente com dev, utilize `docker-compose.prod.yml`.

| Detalhe                | Valor                                                                               |
| ---------------------- | ----------------------------------------------------------------------------------- |
| Ficheiro               | `docker-compose.prod.yml`                                                           |
| Porta padrão do painel | `PROD_DASHBOARD_PORT=20130` (mapeado para `${DASHBOARD_PORT:-20128}` interno)       |
| Porta API standard     | `PROD_API_PORT=20131`                                                               |
| Imagem                 | `omniroute:prod` (construído a partir do destino `runner-cli` )                     |
| contentor Redis        | `omniroute-redis-prod` (`redis:8.8.6`, volume `redis-prod-data` dedicado)           |
| Volume de dados        | `omniroute-prod-data` (nomeado, persistido nas reconstruções)                       |
| Verificações de saúde  | `node healthcheck.mjs` + `redis-cli ping`, com `depends_on` restrito à Redis health |

Como usar:

```bash
# Build & start the production stack
docker compose -f docker-compose.prod.yml up -d --build

# Stream logs
docker compose -f docker-compose.prod.yml logs -f

# Tear down (keep volumes)
docker compose -f docker-compose.prod.yml down
```

A pilha prod é executada em paralelo com o dev compose (diferentes nomes de contentores, portas e volumes), para que possa continuar a iterar localmente enquanto a produção permanece ativa.

## Estágios do Dockerfile

O repositório envia um Dockerfile de várias fases (`Dockerfile`). Estão expostas quatro etapas; escolha o `target` certo para o seu caso de utilização.

| Fase          | Imagem base           | Finalidade                                                                                                                                                                                                                                                                                     |
| ------------- | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder`     | `node:26-trixie-slim` | Instala deps (`npm ci --legacy-peer-deps`) e executa `npm run build` (Turbopack por defeito — ver características em tempo de construção abaixo)                                                                                                                                               |
| `runner-base` | `node:26-trixie-slim` | Tempo de execução de produção com saída autónoma Next.js.** Nenhum fornecedor CLIs incluído.**                                                                                                                                                                                                 |
| `runner-cli`  | `runner-base`         | Adiciona `git`, `docker.io`, `docker-compose` e CLIs global : `@openai/codex`, `@anthropic-ai/claude-code`, `droid`, `openclaw`.** Escolha isto para fluxos de trabalho de agentes.**                                                                                                          |
| `runner-web`  | `runner-base`         | Adiciona Playwright + um navegador Chromium (`--with-deps`) para fornecedores de sessões web: `gemini-web`, `claude-web`, `claude-turnstile`.** Escolha isto ao utilizar estes fornecedores** — a imagem simples falha no momento do pedido sem ela (ver nota `-web` em Canais de lançamento). |

Crie um alvo específico manualmente:

```bash
docker build --target runner-base -t omniroute:base .
docker build --target runner-cli  -t omniroute:cli  .
docker build --target runner-web  -t omniroute:web  .
```

### Variante endurecida (DHI)

`Dockerfile.hardened` é uma imagem opcional para implementações apenas proxy. Copia a aplicação OmniRoute de uma imagem `runner-base` num tempo de execução do nó Docker Hardened Images (DHI) fixado por resumo e é executado como UID/GID `1000:1000`. A variante ainda não tem etiqueta publicada. Construa-o localmente após iniciar sessão em `dhi.io`.

```bash
docker login dhi.io
docker build -f Dockerfile.hardened \
  --build-arg OMNIROUTE_IMAGE=ghcr.io/cheaper-inference/omniroute:next \
  -t omniroute:hardened .
```

O tempo de execução é fornecido sem shell, npm, libsecret ou fornecedor empacotado CLIs. As características que iniciam estes CLIs, instalam serviços incorporados através de npm, leem as chaves Linux através de libsecret ou executam comandos através `sh` não estão disponíveis. Reconstrua e reimplante a partir do host para atualizar a imagem. O painel não pode atualizá-lo no local. A imagem ignora `check-permissions.sh`, pelo que não avisa sobre um volume de dados não gravável nem aplica alterações no caminho base do tempo de execução.

### Recursos em tempo de construção

Três argumentos de construção controlam quanto custa o estágio `builder`. São apenas em tempo de construção — `OMNIROUTE_MEMORY_MB` (abaixo) é um botão de tempo de execução separado.

| Construir argumento         | Predefinição | Efeito                                                                                           |
| --------------------------- | ------------ | ------------------------------------------------------------------------------------------------ |
| `OMNIROUTE_USE_TURBOPACK`   | `0`          | `0` compila com webpack: menor pico de memória, mais lento. `1` opta por Turbopack.              |
| `OMNIROUTE_BUILD_MEMORY_MB` | `6144`       | Teto de heap V8 (`--max-old-space-size`) para o `next build` gerado.                             |
| `OMNIROUTE_BUILD_WORKERS`   | `2`          | Alimenta `CIRCLE_NODE_TOTAL`; A seguir deriva `workers = N - 1` para recolha de dados de página. |

`OMNIROUTE_BUILD_WORKERS` é quem deve aumentar num grande construtor e quem deve suspeitar quando uma construção restrita morre** depois** `✓ Compiled successfully`. Cada trabalhador de dados de página é o seu próprio processo, tal como o próprio `next build` pai; uma reprodução VPS ao vivo (edição #7518) mediu o pico RSS de cada processo em ~ 4,5 GB independente do sinalizador de heap `NODE_OPTIONS` (Turbopack compila na memória native/Rust fora do heap V8). O padrão de `2` (→ 1 trabalhador, 2 processos no total) é dimensionado para os 16 GB /4 vCPU executores alojados no GitHub que o pipeline de publicação utiliza. No `8` (→ 7 workers) este executor ficou sem memória e o buildkit falhou o passo com `ResourceExhausted: ... cannot allocate memory`; `3` (→ 2 trabalhadores) ainda não cabia quando o RSS por processo era medido directamente em vez de inferido. `tests/unit/docker-build-memory-budget.test.ts` faz a aritmética em relação ao valor medido e falha se um dos botões ultrapassar o tamanho do corredor.

Turbopack compila na memória Rust nativa que existe** exterior** o heap V8, então `OMNIROUTE_BUILD_MEMORY_MB` não o liga. Num host com limite de memória, a compilação é então SIGKILLed pelo OOM killer sem qualquer texto de erro — simplesmente pára a meio do `Creating an optimized production build`, o que parece um crash em vez de falta de memória. É por isso que o `Dockerfile` utiliza o webpack como padrão (`OMNIROUTE_USE_TURBOPACK=0`), ao contrário do `npm run dev` / `npm run build`, onde Turbopack é o código padrão: um `docker build .` simples sem argumentos de construção (o que o Railway e outros hosts de um clique executam) não deve morrer silenciosamente num construtor com limite de memória. As imagens publicadas já passam `OMNIROUTE_USE_TURBOPACK=0` explicitamente em `docker-publish.yml`. Num construtor com bastante RAM, opte pelo Turbopack para uma construção mais rápida:

```bash
docker build --target runner-base \
  --build-arg OMNIROUTE_USE_TURBOPACK=1 \
  -t omniroute:base .
```

`webpackBuildWorker` está activado, então `next build` executa um pai** e** um processo de trabalho e cada um honra `OMNIROUTE_BUILD_MEMORY_MB` separadamente. Dimensione o teto do contentor acima de aproximadamente o dobro deste valor, e não uma vez.

Medido nesta árvore (`--target runner-base`, `OMNIROUTE_BUILD_MEMORY_MB=6144`):

| Empacotador | Teto do contentor | Resultado                                |
| ----------- | ----------------- | ---------------------------------------- |
| Turbopack   | 8 GiB / 16 GiB    | OOM morto em ambos, silenciosamente      |
| webpack     | 8 GiB             | construir trabalhador SIGKILLed          |
| webpack     | 12 GiB            | teve sucesso, atingiu o pico de 11,1 GiB |

### Padrões de tempo de execução

Padrões exportados por `runner-base`: `PORT=20128`, `HOSTNAME=0.0.0.0`, `OMNIROUTE_MEMORY_MB=1024`, `NODE_OPTIONS=--max-old-space-size=1024`, `DATA_DIR=/app/data`, `OMNIROUTE_MIGRATIONS_DIR=/app/migrations`.

Comportamento da memória em Docker:

- A imagem define `OMNIROUTE_MEMORY_MB=1024` e deriva `NODE_OPTIONS=--max-old-space-size=1024` do mesmo.
- O processo real do servidor é iniciado pelo inicializador independente, que lê `OMNIROUTE_MEMORY_MB` e anexa `--max-old-space-size=<OMNIROUTE_MEMORY_MB>`.
- O nó utiliza o último valor `--max-old-space-size` repetido, pelo que a definição `OMNIROUTE_MEMORY_MB` controla o limite efetivo de heap Docker.
- Como a imagem sempre o define, o substituto calibrado pela RAM do próprio inicializador nunca se aplica em Docker. Aumente-o explicitamente para a carga de trabalho (tabela abaixo). `2048` é ainda demasiado pequeno para o agente de codificação `/v1/responses`.

<a id="runtime-ram-for-coding-agents"></a>

### Tempo de execução RAM para agentes de codificação

O padrão de 1 GiB Docker é um piso dashboard/light-chat, não um tamanho de produção. Corpos `POST /v1/responses` longos (centenas de mensagens, dezenas de ferramentas) retêm vários gráficos na memória durante a compressão. Dois pedidos sobrepostos de token ~ 3 MiB / ~ 750k abortaram a V8 num** 12 GiB** old-space (`FATAL ERROR: Reached heap limit`) e também atingiu 16 GiB cgroup OOM. Veja [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849).

Tamanho** cgroup `--memory` acima do heap** Os buffers nativos —, SQLite e intermédios de compressão ficam fora da V8.

| Carga de trabalho                            | `OMNIROUTE_MEMORY_MB`  | Contentor/cgroup      | Notas                                                                                 |
| -------------------------------------------- | ---------------------- | --------------------- | ------------------------------------------------------------------------------------- |
| Dashboard, um chat leve                      | `1024` (imagem padrão) | ≥2 GiB                |                                                                                       |
| Um agente de codificação (Claude/Codex/Grok) | `8192`                 | ≥10 GiB               | `/v1/responses` típico de sessão única                                                |
| Dois `/v1/responses` longos simultâneos      | `10240`–`12288`        | ≥12–16 GiB            | Medição da interrupção do V8 no heap ~ 12 GiB                                         |
| Três contextos longos simultâneos +          | não num processo       | serializar / mais RAM | A admissão padrão para peso pesado é 1 em voo; aumentá-lo sem RAM reintroduz o aborto |

`omniroute serve` em bare metal calibra ~ 35% de RAM ( `[512, 4096]` fixado) quando `OMNIROUTE_MEMORY_MB` é** desarmar** . Docker define sempre `1024`, para que a calibração nunca seja executada na imagem oficial.

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

## Variáveis de Ambiente Críticas

Além das predefinições documentadas em [ENVIRONMENT.md](../reference/ENVIRONMENT.md), as seguintes variáveis são as mais importantes ao executar em Docker:

| Variável                      | Finalidade                                                                                                                                                                                                                                                                 | Predefinição                        |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `OMNIROUTE_WS_BRIDGE_SECRET`  | Segredo partilhado para a ponte WebSocket. **Obrigatório em produção** — defina-o como uma cadeia aleatória forte.                                                                                                                                                         | não definido (tem de ser fornecido) |
| `REDIS_URL`                   | Cadeia de ligação para o limitador de frequência/backend de cache                                                                                                                                                                                                          | `redis://redis:6379`                |
| `REDIS_PORT`                  | Porta do anfitrião para o contentor Redis incluído                                                                                                                                                                                                                         | `6379`                              |
| `REDIS_BIND_HOST`             | Interface do anfitrião na qual é publicada a porta do Redis incluído (loopback, exceto se adicionar AUTH)                                                                                                                                                                  | `127.0.0.1`                         |
| `AUTO_UPDATE_HOST_REPO_DIR`   | Caminho no anfitrião montado no perfil `cli` em `/workspace/omniroute` para fluxos de trabalho de atualização automática                                                                                                                                                   | `.` (diretório atual)               |
| `OMNIROUTE_MEMORY_MB`         | Limite máximo da heap do Node em tempo de execução para o servidor autónomo em Docker; substitui a predefinição da imagem indicada acima. Agentes de programação: `8192`+ (consulte [RAM em tempo de execução](#runtime-ram-for-coding-agents)).                           | `1024`                              |
| `DASHBOARD_PORT` / `API_PORT` | Substitui as portas expostas do painel (20128) e da API (20129)                                                                                                                                                                                                            | `20128` / `20129`                   |
| `APP_BIND_HOST`               | Interface do anfitrião na qual o docker-compose publica as portas do painel/API/WS em direto. Com `REQUIRE_API_KEY=false` (a predefinição), `0.0.0.0` expõe o proxy `/v1` anónimo à LAN — apenas alargue o acesso com `REQUIRE_API_KEY=true` ou um proxy inverso à frente. | `127.0.0.1`                         |
| `CLIPROXY_BIND_HOST`          | Interface do anfitrião na qual o docker-compose publica o sidecar `cliproxyapi` — o respetivo volume de dados contém as credenciais dos fornecedores.                                                                                                                      | `127.0.0.1`                         |
| `OMNIROUTE_PLUGINS_DIR`       | Diretório que o analisador de plugins em tempo de execução lê e onde instala os plugins. Defina-o quando os plugins forem montados por bind: a predefinição segue `HOME`, que uma imagem não tem de exportar.                                                              | `~/.omniroute/plugins`              |
| `OMNIROUTE_BASE_PATH`         | Subcaminho do URL quando a aplicação é publicada através de um proxy inverso (por exemplo, `/omniroute`)                                                                                                                                                                   | _(vazio = raiz)_                    |
| `NEXT_PUBLIC_BASE_URL`        | Origem pública do browser, incluindo o subcaminho (por exemplo, `https://host/omniroute`)                                                                                                                                                                                  | não definido                        |
| `PROD_DASHBOARD_PORT`         | Porta do painel no anfitrião para `docker-compose.prod.yml`                                                                                                                                                                                                                | `20130`                             |
| `CLIPROXYAPI_PORT`            | Porta do anfitrião para o sidecar `cliproxyapi`                                                                                                                                                                                                                            | `8317`                              |

## Proxy reverso num subcaminho (Traefik/nginx)

Next.js `basePath` é compilado no pacote independente. OmniRoute regista o valor preparado num ficheiro sentinela na raiz da aplicação (escrito durante `npm run build`; lido por `scripts/docker/ensure-docker-base-path.mjs`) e compara-o com `OMNIROUTE_BASE_PATH` quando o contentor é iniciado. Quando diferem e a imagem foi construída para a raiz do domínio, o ponto de entrada reescreve os manifestos independentes, os literais `basePath`/`assetPrefix` incorporados (os próximos 16 renderizam o ativo SSR URLs apenas do `assetPrefix` — o patcher espelha o subcaminho nele), o ativo `/_next/static` URLs preparado (manifestos de referência do cliente, importações de media, páginas de erro pré-renderizadas) e o cliente `process.env` shim antes da execução `node dev/run-standalone.mjs`.

### Compilação do Compose (recomendado)

Defina ambas as variáveis em `.env` e reconstrua de modo a que a imagem e o tempo de execução estejam de acordo:

```bash
# .env
OMNIROUTE_BASE_PATH=/omniroute
NEXT_PUBLIC_BASE_URL=https://myhostname.example.com/omniroute
```

```bash
docker compose --profile base up -d --build
```

`docker-compose.yml` encaminha `OMNIROUTE_BASE_PATH` como um argumento de construção Docker e como uma variável de ambiente de tempo de execução.

### Subcaminho de tempo de execução + da imagem raiz pré-construída

As imagens `cheaperinference/omniroute:*` publicadas são criadas para a raiz do domínio. Pode ainda definir `OMNIROUTE_BASE_PATH` em tempo de execução; o contentor corrige o pacote uma vez no arranque. Faça a correspondência com a origem pública correspondente:

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    environment:
      OMNIROUTE_BASE_PATH: /omniroute
      NEXT_PUBLIC_BASE_URL: https://myhostname.example.com/omniroute
```

Configure o proxy reverso para encaminhar o** cheio** caminho externo (não retirar o prefixo). Traefik deve encaminhar `PathPrefix(`/omniroute `)` para o contentor sem `StripPrefix`, para que Next.js receba `/omniroute/...` e sirva ativos de `/omniroute/_next/...`.

O Docker healthcheck investiga o endpoint leve do ciclo de vida `/healthz` prefixado com o `OMNIROUTE_BASE_PATH` ativo. `/api/monitoring/health` continua disponível para diagnósticos human/dashboard ; para apontar o contentor HEALTHCHECK de volta para ele (por exemplo, para aplicação profunda de integridade), defina `OMNIROUTE_HEALTHCHECK_PATH=/api/monitoring/health`. Esse caminho é um** profundo** check ( resumo de monitorização DB + ) — apropriado para `HEALTHCHECK` pouco frequente de Docker se optar por voltar, mas** não** para intervalos `livenessProbe` do Kubernetes.

Para orquestradores (Kubernetes, Nomad, etc.):

| Sondar                 | Preferir                                                                | Evitar                                                                   |
| ---------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Vivacidade             | HTTP `GET /livez` ou TCP na porta principal (`PORT`, `20128` standard ) | `/api/monitoring/health` como vivacidade                                 |
| Prontidão              | HTTP `GET /healthz`                                                     | Tempos limites apertados que tratam o loop de eventos ocupado como morto |
| Profundo / caixa negra | `/api/monitoring/health`                                                | —                                                                        |

`/healthz` reporta o ciclo de vida do processo (`ok` / `starting` / `stopping`). `/livez` está ativo apenas no processo (200 sempre que o manipulador pode ser executado; não espera pela prontidão). Ambos ainda são executados no mesmo loop de eventos do Node como manipulação de pedidos, pelo que o catálogo ligado à CPU ou o trabalho de compressão podem atrasá-los — ocupado ≠ morto. Prefira a vivacidade TCP se o tempo limite das sondas HTTP expirar. Orientação completa do probe: [Guia de monitorização recomendações do probe — Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations).

## Docker Compor com Caddy (HTTPS Auto-TLS)

OmniRoute pode ser exposto em segurança utilizando o provisionamento automático SSL do Caddy. Certifique-se de que o registo DNS A do seu domínio aponta para IP do seu servidor.

```yaml
services:
  omniroute:
    image: cheaperinference/omniroute:latest
    container_name: omniroute
    restart: unless-stopped
    volumes:
      - omniroute-data:/app/data
    environment:
      - PORT=20128
      # Browser-facing origin for OAuth callbacks, dashboard links, and generated public URLs.
      - NEXT_PUBLIC_BASE_URL=https://your-domain.com
      # Internal server-to-server URL for scheduled jobs / self-fetches.
      - BASE_URL=http://omniroute:20128
      - AUTH_COOKIE_SECURE=true

  caddy:
    image: caddy:latest
    container_name: caddy
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    command: caddy reverse-proxy --from https://your-domain.com --to http://omniroute:20128

volumes:
  omniroute-data:
```

O Caddy define os cabeçalhos de encaminhamento padrão para o contentor upstream. OmniRoute utiliza `NEXT_PUBLIC_BASE_URL` como origem pública canónica para os retornos de chamada OAuth e links públicos gerados; as gravações de painel autenticadas utilizam pedidos da mesma origem, além da proteção CSRF ligada à sessão. Ative `OMNIROUTE_TRUST_PROXY` apenas para implementações avançadas nas quais pretende intencionalmente que OmniRoute derive a origem pública de cabeçalhos encaminhados fiáveis em vez de configuração explícita.

## Túnel Rápido do Cloudflare

O suporte do painel para implementações Docker inclui um **Túnel Rápido do Cloudflare** ativável com um clique em `Dashboard → Endpoints`. Na primeira ativação, o `cloudflared` é transferido apenas quando necessário, é iniciado um túnel temporário para o seu endpoint `/v1` atual e o URL `https://*.trycloudflare.com/v1` gerado é apresentado diretamente abaixo do seu URL público normal.

Os painéis de túneis de endpoints (Cloudflare, Tailscale, ngrok) podem ser apresentados ou ocultados em `Settings → Appearance` sem alterar o estado do túnel ativo.

### Notas sobre Túneis

- Os URLs dos Túneis Rápidos são temporários e mudam após cada reinício.
- Os Túneis Rápidos não são restaurados automaticamente após o reinício do OmniRoute ou do contentor. Volte a ativá-los no painel quando necessário.
- Atualmente, a instalação gerida suporta Linux, macOS e Windows em `x64` / `arm64`.
- Por predefinição, os Túneis Rápidos geridos utilizam o transporte HTTP/2 para evitar avisos ruidosos relativos à memória intermédia UDP do QUIC em ambientes de contentores com recursos limitados. Defina `CLOUDFLARED_PROTOCOL=quic` ou `auto` se pretender um transporte diferente.
- As imagens Docker incluem raízes de AC do sistema e transmitem-nas ao `cloudflared` gerido, o que evita falhas de confiança TLS quando o túnel é inicializado dentro do contentor.
- Defina `CLOUDFLARED_BIN=/absolute/path/to/cloudflared` se pretender que o OmniRoute utilize um binário existente em vez de transferir um.

## Tags de imagem

| Imagem                       | Etiqueta | Tamanho             | Descrição                                               |
| ---------------------------- | -------- | ------------------- | ------------------------------------------------------- |
| `cheaperinference/omniroute` | `latest` | ~ 530 MB comprimido | Mais alto** publicado** SemVer estável (não git `main`) |
| `cheaperinference/omniroute` | `3.8.54` | ~ 530 MB comprimido | Fixe esta classe de tag para GitOps                     |

As mesmas imagens são publicadas em três repositórios, com os mesmos resumos por arquitetura: `cheaperinference/omniroute` (Docker Hub, a organização Cheaper Inference, a partir de 3.8.53), `ghcr.io/cheaper-inference/omniroute` e o legado `diegosouzapw/omniroute`, que mantém o seu histórico de pull e ainda recebe todos os lançamentos. As implementações `diegosouzapw/omniroute` existentes continuam a ser atualizadas; alterar o nome da imagem é opcional. O canal de pré-lançamento `:next` / `:next-web` abaixo é publicado apenas para `diegosouzapw/omniroute` e GHCR.

Manifesto multiplataforma: `linux/amd64` + `linux/arm64` nativo (Apple Silicon, AWS Graviton, Raspberry Pi). Docker seleciona a arquitetura correspondente automaticamente; passe `--platform linux/amd64` se precisar de forçar a emulação AMD64 em hosts ARM.

<a id="release-channels"></a>

### Canais de lançamento

OmniRoute publica canais Docker separados para versões estáveis, testes ativos de ramificação de lançamento e compilações de desenvolvimento.

| Canal                           | Fonte                                  | Mutabilidade                        | Uso recomendado                                                                                                                           |
| ------------------------------- | -------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `:<version>` / `:<version>-web` | lançamento Signed/versioned            | Imutável                            | Implantações de produção que fixam uma versão exata                                                                                       |
| `:latest` / `:latest-web`       | Mais alto** publicado** SemVer estável | Ponteiro estável mutável            | Segue versões estáveis** depois** um trabalho de publicação SemVer que — faz** não** rastrear commits `main` ou `release/v*` não lançados |
| `:next` / `:next-web`           | Ramo `release/v*` padrão atual         | Ponteiro de pré-lançamento mutável  | Testando correções que chegaram ao branch de lançamento ativo, mas ainda não estão numa versão estável                                    |
| `:main` / `:main-web`           | filial `main`                          | Ponteiro de desenvolvimento mutável | Apenas testes de desenvolvimento e integração                                                                                             |

#### Fornecedores de sessões Web: as imagens `-web`

Cada canal acima funciona como uma tag `-web` (`:latest-web`, `:<version>-web`, `:next-web`, `:main-web`), construída a partir do estágio `runner-web` — a mesma imagem mais Playwright e um browser Chromium. A imagem simples é enviada** sem** Cromo; `gemini-web`, `claude-web` e `claude-turnstile` precisam disso.

A falha é adiada, não no momento do arranque: estes fornecedores listam os seus modelos e mostram como ligados no painel, e apenas o primeiro pedido falha com

```
[500]: Failed to load external module playwright: Error: Cannot find module
'/app/node_modules/playwright/node_modules/playwright-core/browsers.json'
```

Se utilizar estes fornecedores, puxe a tag `-web` do canal em que já está — nada mais muda. Numa instalação npm/CLI (sem imagem Docker ), a peça equivalente em falta é o binário do browser: execute `npx playwright install chromium` no host.

#### Utilizando o canal de pré-lançamento

O canal `next` é reconstruído a cada envio para a ramificação `release/v*` padrão atual e é publicado para AMD64 e ARM64. As ramificações de manutenção mais antigas não o podem substituir. O canal fornece uma imagem pullable para correções que foram fundidas no branch de lançamento ativo antes de a próxima etiqueta estável ser cortada.

```bash
docker pull diegosouzapw/omniroute:next
docker pull diegosouzapw/omniroute:next-web
```

Para Docker Compose, substitua a etiqueta de imagem utilizada pelo perfil selecionado e, em seguida, extraia e volte a criar o serviço:

```yaml
services:
  omniroute:
    image: diegosouzapw/omniroute:next
```

```bash
docker compose pull
docker compose up -d
```

#### Segurança e reversão

`next` é um canal flutuante de pré-lançamento. Pode mudar em qualquer push para o branch de lançamento ativo e é** não suportado para utilização em produção** . Fixe o resumo da imagem ao avaliar uma compilação específica:

```bash
docker pull diegosouzapw/omniroute:next
docker image inspect diegosouzapw/omniroute:next --format '{{index .RepoDigests 0}}'
```

Antes de testar, faça uma cópia de segurança do volume de dados OmniRoute ou do diretório de dados montado em ligação. Para reverter, restaure a versão estável ou o resumo utilizado anteriormente e volte a criar o contentor:

```bash
docker pull cheaperinference/omniroute:<stable-version>
docker compose up -d
```

Uma compilação de branch de lançamento nunca pode mover `latest`; apenas uma versão semântica estável elegível pode promover o ponteiro estável. As imagens `next` mantêm a inspeção da imagem de lançamento e bloqueiam a porta de vulnerabilidade CRÍTICA.

**`latest` não é uma garantia monetária para o git.** As correções fundidas no `main` ou na ramificação ativa `release/v*` são** não** em `:latest` até que uma imagem SemVer estável seja publicada e o trabalho de publicação promova `:latest` (mesmo resumo que SemVer). Se `latest` parecer congelado enquanto GitHub já mostra a correção, puxe `:next` para testar o branch de lançamento ou aguarde pela tag SemVer.

| O utilizador quer                                                      | Uso                                  |
| ---------------------------------------------------------------------- | ------------------------------------ |
| GitOps / produção que não deve desviar                                 | Pin `:X.Y.Z` (ou o resumo da imagem) |
| Siga os estábulos publicados e aceite uma recriação em cada lançamento | `:latest`                            |
| Testar commits `release/v*` não lançados                               | `:next` (não produção)               |
| Teste `main`                                                           | `:main` (não produção)               |

## Atualizações do dashboard no Docker

Um contentor criado a partir de uma imagem publicada não consegue substituir-se a si próprio. Quando o OmniRoute deteta que está a ser executado dentro de um
contentor (sem checkout de `.git`, não sendo uma instalação npm), o banner de atualização do dashboard inicial apresenta o
comando a executar no anfitrião em vez das instruções de npm/git, com um botão para copiar:

```bash
docker compose pull omniroute && docker compose up -d --force-recreate omniroute
```

O nome do serviço provém de `AUTO_UPDATE_SERVICE` (por predefinição, `omniroute`, o serviço em
`docker-compose.selfhost.yml`). `pull` apenas atualiza uma etiqueta variável (`latest`, `next`); com uma etiqueta
`:X.Y.Z` fixa, edite primeiro a etiqueta.

### Atualizações com um clique através de um ficheiro acionador no anfitrião

Para manter **Atualizar agora** a funcionar sem montar `/var/run/docker.sock` (o que atribui ao contentor
acesso root no anfitrião — consulte o aviso do perfil `cli` acima), defina `DOCKER_UPDATE_TRIGGER_FILE` no
serviço OmniRoute e execute um monitor no anfitrião:

```yaml
services:
  omniroute:
    environment:
      DOCKER_UPDATE_TRIGGER_FILE: /app/data/update/docker-update.request
    volumes:
      - ./data:/app/data
```

O caminho tem de estar dentro de `DATA_DIR` (os valores relativos são resolvidos em relação ao mesmo); qualquer outro caminho é
rejeitado. Em seguida, **Atualizar agora** escreve `{ "requestedAt": "...", "targetVersion": "X.Y.Z" }` nesse
ficheiro, responde com `202`, e o dashboard consulta periodicamente `/api/system/version` até a nova versão estar ativa
e recarrega. Neste modo, o OmniRoute nunca executa uma shell nem um comando Docker. Tal como em todas as ações de
atualização, o pedido só é aceite de clientes de loopback/LAN.

Um diretório de dados montado por bind fornece ao anfitrião um caminho estável para monitorizar. Exemplos de unidades `systemd`
(ajuste `/srv/omniroute` para o diretório que contém o seu ficheiro compose e `data/`):

```ini
# /etc/systemd/system/omniroute-update.path
[Unit]
Description=Monitorizar pedidos de atualização do dashboard do OmniRoute

[Path]
PathExists=/srv/omniroute/data/update/docker-update.request

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/omniroute-update.service
[Unit]
Description=Obter e recriar o contentor OmniRoute

[Service]
Type=oneshot
WorkingDirectory=/srv/omniroute
ExecStartPre=/usr/bin/rm -f /srv/omniroute/data/update/docker-update.request
ExecStart=/bin/sh -c 'docker compose pull omniroute || (sleep 15 && docker compose pull omniroute)'
ExecStart=/usr/bin/docker compose up -d --force-recreate omniroute
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now omniroute-update.path
```

O serviço remove o pedido antes de obter a imagem, para que uma execução falhada não entre num ciclo. Sem
`DOCKER_UPDATE_TRIGGER_FILE`, o dashboard mantém o fluxo de comandos manual.

## Disponibilidade: SQLite padrão é uma réplica única

Stock Docker / Kubernetes OmniRoute é** um processo de nó + um gravador SQLite** . A alta disponibilidade é** não suportado** nesta topologia.

| Restrição                            | Consequência                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Réplica única                        | Fazer** não** dimensionar as implementações de stock apontando réplicas para um ficheiro SQLite. SQLite serializa gravações, mas os limites e caches locais do processo de OmniRoute não são coordenados, e a restauração de uma base de dados pode deixar outro processo a escrever no ficheiro antigo. Em volumes de rede como NFS ou CIFS, o ficheiro pode ainda estar corrompido. |
| Recriar/reiniciar                    | **Interrupção total** de SSE em curso, sessões de painel e estado na memória. Todo o cliente conectado cai. Novos pedidos durante a janela do terminal vazio obtêm um proxy reverso**`502 Bad Gateway: Unknown error`** , not OmniRoute JSON — os clientes não conseguem distinguir isto de uma falha do fornecedor (#11015).                                                         |
| Mesmo loop de eventos que `/healthz` | Um catálogo ocupado ou um tique de compressão podem atrasar as análises. No Kubernetes, um curto tempo limite de atividade pode fazer com que o kubelet reinicie o** apenas** réplica.                                                                                                                                                                                                |

**Matriz de sonda** (ver também [recomendações do probe Kubernetes](../ops/MONITORING_GUIDE.md#kubernetes-probe-recommendations) ):

| Sondar             | Objetivo                                               | Não use                                                                  |
| ------------------ | ------------------------------------------------------ | ------------------------------------------------------------------------ |
| Vivacidade         | TCP em `PORT` (padrão `20128`) ou soft HTTP `/healthz` | `/api/monitoring/health`                                                 |
| Prontidão          | HTTP `GET /healthz`                                    | Tempos limites apertados que tratam o loop de eventos ocupado como morto |
| Profundo / humanos | `/api/monitoring/health`                               | Atividade automatizada do kubelet                                        |

**Atualizações:** esperar que cada sessão caia. Drene os clientes, se puder; não há atualização contínua no SQLite padrão. As políticas de reinicialização Docker reiniciam um contentor que sai. Um relatório `HEALTHCHECK` `unhealthy` não reinicia sozinho um contentor em execução.

Manifestos prontos e um gráfico Helm ao vivo em `deploy/kubernetes/` e `deploy/helm/omniroute/` — consulte o [guia de implementação do Kubernetes](../ops/KUBERNETES_DEPLOYMENT_GUIDE.md).

Snippet do Kubernetes para um** réplica única** (É necessário recriar; não aumentar `replicas` num ficheiro SQLite ):

```yaml
spec:
  replicas: 1
  strategy:
    type: Recreate
  template:
    spec:
      terminationGracePeriodSeconds: 90
      containers:
        - name: omniroute
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sleep", "15"]
          readinessProbe:
            httpGet:
              path: /healthz
              port: 20128
            periodSeconds: 5
          livenessProbe:
            tcpSocket:
              port: 20128
            periodSeconds: 20
```

`preStop` sleep permite ao kube descartar os endpoints do serviço antes SIGTERM pelo que** novo** o tráfego deixa de atingir o processo de morte. `/v1/responses` SSE em voo é drenado até `SHUTDOWN_TIMEOUT_MS` (padrão 30s) através de concessões de admissão pesada (#11015). Os novos pedidos que ainda chegam ao processo recebem `503` + `Retry-After: 5`. A lacuna Recriar ponto final vazio até que a substituição esteja pronta permanece uma interrupção grave — que é a topologia SQLite, e não uma configuração incorreta do probe.

Postgres externo/multi-gravador HA é** não** um caminho de stock documentado. Se precisar de HA, mantenha uma única réplica ou execute uma topologia que o projeto testou e documentou separadamente. O trabalho Postgres/MySQL reside em [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075). Até que seja enviado, a única forma suportada de multiplicar** grande** A capacidade `/v1/responses` é N processos independentes (secção seguinte), e não `replicas > 1` num volume.

## Escalabilidade: N processos independentes

### propriedade de rotação do token Codex

As cópias de uma conta Codex não devem consumir independentemente o seu token de atualização de utilização única. Nas instâncias que consomem apenas credenciais sincronizadas, defina `OMNIROUTE_TOKEN_REFRESH_PASSIVE_PROVIDERS=codex` (alias `cx`). Deixe-o não definido no proprietário da rotação única. Cada processo necessita ainda do seu próprio `DATA_DIR`; esta opção não partilha SQLite nem fornece sincronização de token ou bloqueio distribuído.

A instância passiva relê a ligação quando é necessária uma atualização e adota apenas um token de acesso diferente e não expirado. Caso contrário, a atualização será desativada sem expirar ou desativar a ligação ou contar uma falha no disjuntor de atualização. As falhas reais de autenticação upstream ainda utilizam a contabilização de falhas normal, arrefecimento exponencial e erro normal do cliente; a desativação da conta mantém-se permanente. Sincronize os tokens rotacionados do proprietário antes de os tokens de acesso expirarem (o tempo de atualização proativa predefinido é de cinco minutos) ou importe novamente o ficheiro de autenticação Codex. As importações passivas armazenam os tokens fornecidos sem os validar no ponto final do token. A atualização manual dashboard/API retorna `409 refresh_disabled`; novos logins OAuth permanecem inalterados. Consulte [referência de ambiente](../reference/ENVIRONMENT.md#passive-codex-token-refresh).

Um processo de nó é** uma pilha V8** . Dois agentes de codificação ~ 3 MiB / ~ 750k tokens sobrepostos `POST /v1/responses` (RTK + Caveman ) abortam aquele heap em ~ 12 Gi (`FATAL ERROR: Reached heap limit`) e podem OOM um cgroup de 16 Gi. Veja [#7849](https://github.com/cheaper-inference/OmniRoute/issues/7849). Esta medição é uma** orçamento de memória** aviso, não é um produto hard-max de dois `/v1/responses` simultâneos longos. A admissão de chat pesado é controlada por um orçamento de bytes de ingestão derivado automaticamente (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES`, `src/shared/middleware/admissionBudget.ts`) dimensionado a partir do mesmo V8/cgroup teto — substituindo-o para cima (ou definindo o limite de contagem de pedidos `OMNIROUTE_CHAT_MAX_HEAVY_IN_FLIGHT` herdado) num processo já dimensionado reintroduz a interrupção. Os pequenos chats, `/healthz`, `/v1/models` e MCP são** não** naquele boné.

### Processo único: mais de dois `/v1/responses` longos

UM** saudável** processo (pilha abaixo de `OMNIROUTE_CHAT_ADMISSION_HEAP_SHED_RATIO`, padrão `0.75`)** maio** executar mais de dois `POST /v1/responses` longos simultâneos quando o orçamento de bytes em curso de todo o processo (`OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` / #10110) ainda tiver espaço. Os corpos iguais ou superiores a `OMNIROUTE_CHAT_LARGE_BODY_BYTES` (padrão 256 KiB) aceitam o mesmo leasing pesado que as solicitações de estrutura pesada e utilizam o mesmo escape [#10437](https://github.com/cheaper-inference/OmniRoute/pull/10437) `tryAcquireHealthyHeadroom` (`OMNIROUTE_CHAT_ADMISSION_HEALTHY_HEADROOM`). Dezenas de clientes SSE longos simultâneos (as operadoras precisam geralmente de 40 a 50) é um** orçamento de memória** pergunta — tamanho heap + primary/headroom slots + `OMNIROUTE_CHAT_MAX_INFLIGHT_BYTES` — não é um limite de produto “máximo de 2” rígido. Um heap pressionado é ainda eliminado com `503` reutilizável, pelo que #7849 não retorna.

Para** multiplicar montes** (espaços antigos V8 independentes)** hoje** :

| Fazer                                                                                                                                   | Não                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Correr** N containers/pods** , cada um com o seu** próprio** `DATA_DIR` /volume                                                         | Definir `replicas > 1` num ficheiro SQLite                                  |
| Tamanho pesado em voo + espaço saudável de heap/byte budget em voo; 1–2 é o padrão #7849 conservador, e não um máximo de produto rígido | Dê a um processo 8 × RAM e um limite de contagem ilimitado                  |
| Opcional: `QUOTA_STORE_DRIVER=redis` + `QUOTA_STORE_REDIS_URL` para** contadores de quotas partilhadas**                                | Trate Redis como SQLite — partilhado, não é                                 |
| Duplicar segredos do fornecedor em cada instância (ou aceitar painéis particionados)                                                    | Aguarde um painel/um registo de chamadas entre instâncias                   |
| Frontal com qualquer balanceador de carga; sticky pela chave ou sessão API é suficiente                                                 | Exigir um middleware com reconhecimento de tamanho específico do fornecedor |

A afinidade sessão-conta também pode ser partilhada através de Redis: defina `OMNIROUTE_SESSION_AFFINITY_STORE=redis` e `REDIS_URL` em cada processo, com o mesmo `REDIS_KEY_PREFIX` e uma configuração `sessionAffinityTtlMs` positiva. Os pins resolvem identidades de contas de utilização com hash para a ligação local qualificada de cada processo, pelo que as contas OAuth com metadados de identidade correspondentes não necessitam de ter ligação correspondente IDs. As identidades de contas conhecidas têm precedência sobre IDs locais contraditórios na resolução de pin e no despejo protegido; registos sem identidade (ou requerentes de despejo sem identidade) retêm a guarda ID herdada. As contas sem uma identidade de utilização estável ainda exigem IDs correspondente. Os erros Redis ou chamadas que excedem 100 ms retornam ao SQLite local. Cada armazenamento de afinidade Redis limita as operações pendentes em 8, ignora Redis imediatamente quando cheio e liberta slots apenas quando o trabalho subjacente é liquidado, e não no prazo do chamador. Durante uma interrupção Redis não existe uma verdade partilhada: cada instância regressa à sua própria afinidade local, as sessões podem ser fixadas novamente uma vez por instância e as instâncias podem divergir. A aderência reconverge através Redis quando este recupera. O tempo limite limita a espera, não um EVAL enviado, que pode chegar após o fallback. As gravações de encaminhamento comparam o valor exato observado pela decisão de encaminhamento, e não uma nova leitura do tempo de mutação; uma falha observada ou uma observação de fallback SQLite é comparada como uma chave Redis em falta. Os pinos obsoletos são substituídos num CAS, pelo que um comando tardio não pode substituir ou eliminar um pino diferente e mais recente. As leituras Redis devolvem atomicamente o valor e o restante servidor TTL; PTTL positivo (ou sem expiração) determina a vivacidade, não o JSON timestamp do escritor ou o relógio do leitor. Os instantâneos locais mapeiam o TTL restante para um prazo local; as chaves JSON existentes permanecem legíveis e os seus bytes brutos são retidos para CAS. Redis é a única fonte da verdade enquanto responde. Os upserts, toques e exclusões partilhados confirmados removem a entrada local, nunca a instalam ou atualizam. SQLite no caminho Redis contém apenas as próprias decisões de fallback desta instância de erros Redis, timeouts ou saturação de admissão, limitados por TTL como anteriormente. Um PIN local em falta numa interrupção posterior custa uma nova escolha (uma falha na cache de prompt), e não uma conta errada ou despejada. Os upserts rejeitados devolvem o vencedor partilhado e o seu TTL restante atomicamente: a seleção comum verifica novamente o prazo local mapeado e utiliza um vencedor elegível ainda ativo, afetando a utilização e o registo dessa conta sem outra escrita partilhada. Se não estiver disponível, a seleção mantém o candidato local, deixa o pin partilhado inalterado e emite uma mensagem de depuração. CAS rejeitado não grava SQLite; Os erros Redis, tempos limite ou saturação de admissão aplicam a operação local existente. Se a resposta de uma mutação enviada chegar após o tempo limite (aceite, rejeitado ou erro), uma comparação e eliminação de valor serializado exato síncrono remove apenas a linha de fallback de tempo limite idêntico ao byte. Não há espera entre esta comparação e exclusão; uma gravação de interrupção mais recente é preservada. O dump protegido remove o PIN local da própria conta com falha, mesmo com Redis desativado, e limpa-o novamente após o dump partilhado confirmado. As respostas partilhadas anteriores pendentes não podem restaurar um pin local removido porque os sucessos partilhados nunca gravam SQLite. Um substituto de interrupção posterior pode restaurar uma conta; uma gravação partilhada aceite posteriormente existe apenas em Redis. As falhas Redis não consultam o estado de fallback local. Com o driver desligado, os pinos recém-selecionados mantêm o formato herdado SQLite JSON de quatro campos; apenas o encaminhamento Redis adiciona a identidade da conta com hash. Os pinos pré-buscados são novamente verificados no seu limite de expiração. A seleção de não arrendamento Redis relê a loja, mas o planeamento de arrendamento síncrono ainda pode utilizar um pino despejado entre a pré-busca e o planeamento (uma janela de melhor esforço aceita). Um commit de leasing não pode trocar de conta após uma reclamação durável: no upsert rejeitado, mantém o candidato reivindicado apenas para esse pedido e deixa o vencedor partilhado intocado, pelo que o acordo entre instâncias é limitado nesse caminho. O resto da tabela ainda se aplica: isto não partilha a aderência da sessão combinada, pinos de rotação Codex nativos, semáforos de conta, bloqueios, limites de gastos, configuração ou registos de chamadas.

Hardware: longo `/v1/responses` simultâneo por instância é um** orçamento de memória** pergunta (heap + inflight-byte / #10110). `N` independente `DATA_DIR` s ainda multiplica heaps: o host RAM deve cobrir `N × cgroup`, e não “um pod de 16 Gi com N = 8”. Nunca `replicas > 1` num ficheiro SQLite.

Componha o esboço (dois heaps, dois volumes — não `deploy.replicas: 2`):

```yaml
services:
  omniroute-a:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-a-data:/app/data]
    ports: ["20128:20128"]
  omniroute-b:
    image: diegosouzapw/omniroute:3.8.49
    environment:
      DATA_DIR: /app/data
      OMNIROUTE_MEMORY_MB: "12288"
      QUOTA_STORE_DRIVER: redis
      QUOTA_STORE_REDIS_URL: redis://redis:6379
    volumes: [omniroute-b-data:/app/data]
    ports: ["20138:20128"]
volumes:
  omniroute-a-data:
  omniroute-b-data:
```

A densidade em processo (compressão do isolado HTTP ) é [#11023](https://github.com/cheaper-inference/OmniRoute/issues/11023). Um cluster lógico em estado durável partilhado é [#8075](https://github.com/cheaper-inference/OmniRoute/issues/8075).

## erros regionais Gemini dentro Docker

Google AI Studio / Gemini API pode retornar HTTP 400 com FAILED_PRECONDITION e `User location is not supported for the API use.` Um pedido bem-sucedido no host não prova que o contentor utiliza a mesma rota de saída. A ordenação DNS, a conectividade IPv4/IPv6, o encaminhamento VPN e os proxies configurados podem ser diferentes. Verifique [as regiões suportadas pelo Google,](https://ai.google.dev/gemini-api/docs/available-regions) bem como a rota de ligação real; este erro por si só não identifica uma chave API incorreta.

### Prefira um proxy específico de ligação

Utilize [a configuração de proxy por ligação](../ops/PROXY_GUIDE.md#4-level-proxy-system) de OmniRoute para a ligação Gemini afetada e repita** Conexão de teste** e uma pequena encomenda com o mesmo modelo. Isto mantém a mudança de encaminhamento com escopo para essa ligação. Verifique se o proxy pode ser acedido a partir do contentor e se a ligação o seleciona realmente. A alteração da rota não garante a elegibilidade regional a montante.

### Compare redes de host e contentor

Mantenha a chave, o modelo e o pedido idênticos ao comparar resultados autenticados; nunca cole credenciais, palavras-passe de proxy ou cabeçalhos de autorização completos num problema. Primeiro inspecione quais as famílias de endereços que o resolvedor OS oferece, utilizando o mesmo comando no host e dentro do contentor:

```bash
node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
docker compose exec omniroute node -e 'require("node:dns").lookup("generativelanguage.googleapis.com", {all: true}, (error, addresses) => { if (error) { console.error(error.code); process.exitCode = 1; return; } console.log(addresses.map(({family}) => family)); })'
```

Substitua `omniroute` pelo serviço que executa (por exemplo, `omniroute-web`). Estes comandos imprimem famílias de endereços sem credenciais ou endereços IP. Um `6` devolvido mostra apenas um resultado IPv6 DNS : mostra** não** provar uma rota IPv6 utilizável ou acesso API. Onde `curl` estiver instalado, compare `curl -4 -I https://generativelanguage.googleapis.com` com `curl -6 -I https://generativelanguage.googleapis.com` em ambos os ambientes. Uma resposta HTTP prova a conectividade deste teste, mesmo que seja um erro não autenticado; apenas o pedido do modelo autenticado testa a elegibilidade Gemini.

### Alternativa ao nível do host: trabalhar IPv6 e política de resolução

O repórter do [#12762](https://github.com/cheaper-inference/OmniRoute/issues/12762) restaurou o acesso no seu ambiente ao ativar o contentor IPv6 e alterar a seleção de endereço glibc. Trate-o como uma alternativa específica do ambiente. Confirme as regras do host IPv6, do contentor egress/routing e da firewall antes de ajustar as preferências do resolvedor. Um endereço ULA privado por si só não estabelece a conectividade IPv6 pública.

Para serviços já ligados à rede padrão do Compose, este fragmento permite IPv6 nessa rede; retenha o resto do seu serviço, portas, volumes e configuração:

```yaml
networks:
  default:
    enable_ipv6: true
```

Para uma rede nomeada, ative-a na rede à qual o serviço se liga realmente. Docker pode alocar uma sub-rede ULA ; selecione uma sub-rede explícita e não sobreposta apenas quando a sua rede o exigir. Consulte as opções de [rede Docker IPv6](https://docs.docker.com/engine/daemon/ipv6/) e [de rede Compose](https://docs.docker.com/reference/compose-file/networks/#enable_ipv6).

Em um** imagem baseada em glibc** , `/etc/gai.conf` pode alterar a seleção de endereço. O repositório atual Dockerfile utiliza o Debian; imagens personalizadas baseadas em musl não partilham este mecanismo. O ajuste reportado altera o rótulo ULA de `label fc00::/7 6` para `label fc00::/7 1`. Comece pela tabela de políticas completa da imagem e preserve as suas outras entradas: adicionar uma entrada `label` ou `precedence` substitui a tabela predefinida, pelo que um ficheiro que contenha apenas a linha alterada é insuficiente. A [referência de configuração da glibc](https://github.com/bminor/glibc/blob/master/posix/gai.conf) documenta esta semântica. Monte o ficheiro revisto como de leitura apenas em `/etc/gai.conf` e recrie o serviço para o aplicar.

Isto altera a seleção de endereço OS para** todo o tráfego de saída nesse contentor** . Isto não obriga todas as aplicações a escolher IPv6: a ordem DNS do nó e a seleção da ligação também são importantes. Em particular, `--dns-result-order=ipv4first` prefere IPv4 e não é solução para uma falha IPv4-only. Consulte [Ordenação do nó DNS](https://nodejs.org/api/dns.html#dnssetdefaultresultorderorder).

Teste novamente Gemini e os seus outros fornecedores após qualquer alteração ao nível do host. Para reverter, remova a montagem `gai.conf` personalizada, restaure a configuração de rede anterior e volte a criar o service/network afetado durante uma janela de manutenção. A recriação de uma rede pode interromper outros contentores a ela anexados; não apague o volume de dados persistente.

## Notas importantes

- **Modo WAL do SQLite:** deve permitir que `docker stop` termine, para que o OmniRoute possa consolidar as alterações mais recentes em `storage.sqlite`. Os ficheiros Compose incluídos já definem um período de tolerância de 40s para a paragem. Se executar a imagem diretamente, mantenha `--stop-timeout 40`.
- **`DISABLE_SQLITE_AUTO_BACKUP`:** defina como `true` se as cópias de segurança periódicas/antes de escritas forem geridas externamente. As migrações de bases de dados existentes continuam a exigir a sua própria captura de segurança duradoura e proteção contra migrações em massa.
- **Persistência de dados:** monte sempre um volume em `/app/data` para manter a base de dados, as chaves e as configurações entre reinícios do contentor.
- **Configuração da porta:** substitua a variável de ambiente `PORT` para alterar a porta predefinida `20128`.

## Consulte também

- [Guia de implementação numa VM](../ops/VM_DEPLOYMENT_GUIDE.md) — Configuração de VM + nginx + Cloudflare
- [Guia de implementação no Fly.io](../ops/FLY_IO_DEPLOYMENT_GUIDE.md) — Implementar no Fly.io
- [Configuração do ambiente](../reference/ENVIRONMENT.md) — Referência completa do `.env`
