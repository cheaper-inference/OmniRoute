# Tunnels Guide (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Fonte da verdade:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute pode expor seu servidor local (`http://localhost:20128`) à Internet pública por meio de três backends de túnel. Isso é útil para:

- retornos de chamada OAuth de provedores de nuvem (Antigravity, Gemini, Cursor) que precisam de um redirecionamento URL acessível publicamente.
- Compartilhando sua instância local com colegas de equipe sem implantar um VM.
- Testes móveis, remotos ou entre redes.

Todos os três back-ends são gerenciados em processo — OmniRoute starts/stops o binário subjacente ou SDK do painel ou REST API. Nenhuma configuração de proxy reverso ou systemd é necessária.

## Visão geral dos backends

| Backend                     | Persistência                                                       | Custo                     | Configuração                                           |
| --------------------------- | ------------------------------------------------------------------ | ------------------------- | ------------------------------------------------------ |
| **Cloudflare Quick Tunnel** | Efêmero (a URL muda a cada reinicialização)                        | Gratuito                  | Nenhuma — instala automaticamente o `cloudflared`      |
| **ngrok**                   | Estável enquanto um plano pago ou domínio fixo estiver configurado | Plano gratuito + pago     | Requer conta do ngrok + authtoken                      |
| **Tailscale Funnel**        | Estável por nó dentro da sua tailnet                               | Gratuito para uso pessoal | Requer instalação do Tailscale + login + ACL do Funnel |

As implementações ficam em `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` e `src/lib/tailscaleTunnel.ts`. Todas as três retornam um
objeto `status` com o mesmo formato e com os campos `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` e `lastError`, permitindo que o painel as renderize de maneira uniforme.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` executa o `cloudflared` como um processo filho. Ele oferece
suporte a dois modos, selecionados conforme uma configuração de túnel nomeado seja fornecida ou não:

- **Túnel rápido (padrão).** Executa `cloudflared tunnel --url
http://localhost:<apiPort>` e extrai a URL `*.trycloudflare.com` atribuída
  da saída padrão. As URLs são efêmeras e mudam a cada reinicialização.
- **Túnel nomeado (opcional).** Quando `CLOUDFLARED_CONFIG` aponta para um
  `config.yml` do cloudflared gerenciado localmente, o OmniRoute executa `cloudflared tunnel --no-autoupdate
--config <path> run`, fornecendo um **hostname estável e nomeado**. A configuração
  fornece o UUID do túnel, o `credentials-file` e o roteamento de `ingress`; portanto, nenhum
  `--url` é passado e nenhum token do painel do Zero Trust é necessário. `run` lê
  as credenciais do caminho absoluto de `credentials-file` presente na configuração — nenhum `cert.pem`
  é necessário (ele é usado apenas para o gerenciamento do ciclo de vida do túnel).

Principais comportamentos:

- **Instalação automática.** No primeiro uso, o OmniRoute baixa o binário
  `cloudflared` mais recente das versões oficiais do GitHub (a instalação gerenciada fica em
  `DATA_DIR/cloudflared/`). O SHA256 do artefato baixado é verificado em relação ao
  manifesto da versão antes da execução.
- **Supervisão do processo.** O PID do cloudflared e a URL resolvida são persistidos em
  `quick-tunnel-state.json` para que o painel possa retomar o status após recarregamentos.

### Configuração de túnel nomeado (hostname estável)

1. Crie um túnel gerenciado localmente com a CLI do cloudflared (uma única vez):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Crie um `~/.cloudflared/config.yml` que direcione seu hostname para a porta
   local da API do OmniRoute (20128 por padrão):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. Aponte o OmniRoute para a configuração e (re)inicie o túnel:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # opcional — substitui o hostname informado pelo OmniRoute; caso contrário, ele é lido da
   # primeira regra de ingress da configuração:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Ative o túnel da mesma maneira que um túnel rápido (REST / painel / CLI
   abaixo). Um túnel nomeado não emite uma URL pública para extração; portanto, a prontidão é detectada
   pela conexão de edge registrada do cloudflared, e `publicUrl`/`apiUrl` são
   informados a partir de `CLOUDFLARED_HOSTNAME` (ou do primeiro hostname de ingress da configuração).

### Ativar / desativar via REST

O endpoint usa um corpo `{action: "enable" | "disable"}`, e não caminhos
`start`/`stop` separados. É necessária autenticação de gerenciamento (sessão de administrador ou chave de API de administrador).

```bash
# Ativar
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Status
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Desativar
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Ou pelo painel: **Configurações → Túneis → Cloudflare**.

### Variáveis de ambiente opcionais

| Variável                                             | Finalidade                                                                                                                                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Substitui o caminho do binário. Se estiver definida e for válida, o OmniRoute a utiliza em vez de fazer o download.                                                                                |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Protocolo de transporte (padrão: `http2`; também aceita `quic` e `auto`).                                                                                                                          |
| `CLOUDFLARED_CONFIG`                                 | Caminho para um `config.yml` do cloudflared gerenciado localmente. Quando definida, o OmniRoute executa um túnel **nomeado/persistente** (`tunnel --config <path> run`) em vez de um túnel rápido. |
| `CLOUDFLARED_HOSTNAME`                               | Substitui o hostname público informado pelo túnel nomeado (por exemplo, `ai.example.com`). Quando não definida, ele é obtido do primeiro hostname de `ingress` da configuração.                    |

## 2. ngrok

`src/lib/ngrokTunnel.ts` usa o**`@ngrok/ngrok` SDK** (em processo, sem subprocesso CLI ). O módulo nativo é importado lentamente na primeira inicialização, para que plataformas sem binários pré-construídos não interrompam o aplicativo na inicialização.

### Pré-requisitos

1. Inscreva-se em <https://ngrok.com>.
2. Copie seu token de autorização do painel ngrok.
3. Forneça-o através de:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ou
   - Painel:** Configurações → Túneis → ngrok** , ou
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, aceito apenas nesta máquina ou em sua rede local (loopback ou LAN privado, nunca por meio de um proxy reverso). Um painel remoto permite o túnel com o `NGROK_AUTHTOKEN` do servidor.

Se nenhum deles estiver configurado, status retornará `phase: "needs_auth"`.

### Ativar/desativar via REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

A resposta inclui o `publicUrl` atribuído (por exemplo, `https://abcd-1234.ngrok-free.app`). Domínios, regiões e regras de política customizados devem ser configurados no painel ngrok — OmniRoute encaminha apenas o destino local URL para o SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orquestra o sistema `tailscale` CLI para expor a porta API local via** Funil** (saída de internet pública do Tailscale para servir). Ele suporta o ciclo de vida completo: instalação, login, início do daemon, ativação, desativação.

A implementação invoca `tailscale funnel --bg <port>` (modo de segundo plano). O URL público tem a forma `https://<machine>.<tailnet>.ts.net/`.

### Pré-requisitos

1. Instale Tailscale (ou deixe OmniRoute fazer isso — veja o endpoint `install` abaixo).
2. Faça login (`tailscale login` ou por meio do endpoint `login` de OmniRoute).
3. Habilite o funil para sua tailnet no console de administração Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

No Linux e macOS o daemon (`tailscaled`) requer `sudo` para controlar. Os terminais POST aceitam um campo `sudoPassword` opcional que é encaminhado para o cache de senha MITM do OmniRoute(`getCachedPassword` / `setCachedPassword`) durante a chamada. Windows usa a instalação de serviço padrão em `C:\Program Files\Tailscale\tailscale.exe`.

### O que ativar e interromper a mudança

OmniRoute gerencia uma entrada em Tailscale: `/` na porta 443, apontando para sua própria porta API.

**Habilitar** abre essa entrada. Quando a porta 443 já está em uso por outra entrada Tailscale, ou quando as entradas atuais não podem ser lidas, ela responde `409` com o motivo e não altera nada.

**Parar** fecha essa entrada e lê as entradas novamente para confirmá-la. Se isso não puder ser confirmado, ele responde `500`, o túnel permanece marcado como ativado e você pode verificar o estado com `tailscale funnel status`. A resposta tem mais dois campos:

| Campo    | Valor            | Significado                                                                   |
| -------- | ---------------- | ----------------------------------------------------------------------------- |
| `funnel` | `closed`         | O funil está fechado                                                          |
| `funnel` | `closed_port`    | O funil está fechado e o funil está desativado para toda a porta 443          |
| `funnel` | `open_elsewhere` | A entrada de OmniRoute está fechada, mas outra mantém a porta 443 aberta      |
| `daemon` | `stopped`        | OmniRoute começou `tailscaled` e terminou                                     |
| `daemon` | `not_ours`       | OmniRoute não iniciou `tailscaled`, então ele continua rodando                |
| `daemon` | `needs_password` | OmniRoute iniciou `tailscaled`, mas precisa `sudoPassword` para interrompê-lo |
| `daemon` | `unverified`     | Não é certo que OmniRoute tenha iniciado `tailscaled` ou que tenha terminado  |
| `daemon` | `kept_in_use`    | OmniRoute iniciou `tailscaled`, mas algo mais é servido por meio dele         |

Em Windows, Tailscale é um serviço de toda a máquina e OmniRoute nunca o interrompe.

### Pontos de extremidade REST

Tailscale tem uma superfície mais rica do que os outros backends porque instalação, login, daemon e túnel são preocupações distintas.

| Ponto final                           | Método | Propósito                                                                   |
| ------------------------------------- | ------ | --------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Status agregado do túnel (`phase`, `tunnelUrl`, `apiUrl`, etc.)             |
| `/api/tunnels/tailscale/check`        | `GET`  | Verificação de nível inferior: instalada? logado? daemon em execução?       |
| `/api/tunnels/tailscale/install`      | `POST` | Instale Tailscale (eventos de progresso transmitidos por SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Inicie `tailscaled` no Linux/macOS                                          |
| `/api/tunnels/tailscale/login`        | `POST` | Inicie o fluxo de login; retorna `authUrl` para abrir em um navegador       |
| `/api/tunnels/tailscale/enable`       | `POST` | Inicie o funil para a porta API                                             |
| `/api/tunnels/tailscale/disable`      | `POST` | Pare o funil                                                                |

Todos os endpoints Tailscale requerem autenticação de gerenciamento (consulte `routeUtils.ts :: requireTailscaleAuth`).

Exemplo de ativação:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Se o funil não estiver habilitado no console administrativo, a resposta incluirá `funnelNotEnabled: true` mais um `enableUrl` para abrir em um navegador.

### Variáveis de ambiente opcionais

| Variável        | Propósito                               |
| --------------- | --------------------------------------- |
| `TAILSCALE_BIN` | Substitua o caminho binário `tailscale` |

## Resumo do endpoint

| Ponto final                           | Método | Corpo                               | Autenticação  |
| ------------------------------------- | ------ | ----------------------------------- | ------------- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | gerenciamento |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | gerenciamento |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | gerenciamento |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | gerenciamento |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | gerenciamento |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | gerenciamento |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | gerenciamento |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | gerenciamento |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | gerenciamento |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | gerenciamento |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | gerenciamento |

Não há endpoint central `/api/settings/tunnels` — cada back-end é independente.

O ngrok `POST` aceita um `authToken` no corpo apenas do loopback ou do LAN privado; um chamador remoto obtém `403` e ativa o túnel com o `NGROK_AUTHTOKEN` do servidor.

## Considerações sobre o callback do OAuth

Quando você expõe o OmniRoute por meio de um túnel, o painel e os fluxos do OAuth devem
criar URLs de callback usando o nome de host **público**, e não `localhost`. Caso contrário,
o provedor OAuth redirecionará o usuário de volta para uma URL que os servidores dele não conseguem acessar,
e o handshake falhará.

As edições no painel e o salvamento das configurações não exigem fixar o nome de host do túnel em
`NEXT_PUBLIC_BASE_URL`. O painel autenticado envia solicitações não seguras para a mesma origem
com um token CSRF vinculado à sessão, portanto, hosts efêmeros do Cloudflare Quick Tunnel
ainda podem ser usados para o gerenciamento normal da interface após o login.

Defina:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

e reinicie o OmniRoute antes de iniciar o OAuth. Nos Cloudflare Quick
Tunnels efêmeros, a URL muda após cada reinicialização; portanto, para uso do OAuth em produção,
prefira o ngrok com um domínio reservado ou o Tailscale Funnel.

## Integridade e monitoramento

O painel exibe o estado dos túneis em **Configurações → Túneis**:

- Backend(s) ativo(s) e a `phase` atual (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- A URL pública atual e a URL da API derivada (`<publicUrl>/v1`).
- A URL de destino local para a qual o túnel está encaminhando.
- A última mensagem de erro, se houver.

Para monitoramento programático, consulte periodicamente os endpoints `GET` de cada backend. É permitido executar
mais de um backend simultaneamente; o OmniRoute acompanhará cada um
de forma independente.

## Solução de problemas

### "binário cloudflared não encontrado"

OmniRoute tenta instalar automaticamente no primeiro uso. Se a instalação estiver bloqueada (rede restrita, sem acesso GitHub ), baixe `cloudflared` manualmente em
<https://github.com/cloudflare/cloudflared/releases> e conjunto
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: token de autorização necessário"

`phase: "needs_auth"` significa que nenhum token de autorização foi encontrado. Defina `NGROK_AUTHTOKEN` em `.env`, configure-o por meio do painel ou, nesta máquina ou em sua rede local, passe `authToken` no corpo enable POST.

### "tailscale: funil não ativado"

Quando a resposta enable inclui `funnelNotEnabled: true`, o funil é desabilitado para sua tailnet. Abra o `enableUrl` retornado (ou a página de recursos do console de administração) e ative Funil.

### "A porta 443 já está em uso por outra entrada Tailscale "

Execute `tailscale serve status` para ver o que usa a porta 443. Mova essa entrada para outra porta ou desative-a e ative o funil novamente.

### Mudanças no túnel URL quebram OAuth

Use ngrok com um domínio reservado ou Tailscale Funnel (ambos estáveis por nó). Os túneis rápidos Cloudflare são efêmeros por design e não são recomendados para retornos de chamada OAuth de longa duração.

### Permissão negada no Linux/macOS para Tailscale

`tailscaled` precisa de root. Forneça `sudoPassword` ao endpoint POST relevante ou execute você mesmo o daemon (`sudo systemctl start tailscaled`).

## Veja também

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proxy de saída (1proxy, SOCKS5, HTTP) para
  tráfego de saída.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — lista completa de variáveis de ambiente, incluindo
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternativas ao tunelamento para hospedagem
  pública estável.
- Código-fonte: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
