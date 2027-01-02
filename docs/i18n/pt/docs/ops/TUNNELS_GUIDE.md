# Tunnels Guide (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇱 [he](../../../he/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **Fonte de verdade:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

O OmniRoute pode expor o seu servidor local (`http://localhost:20128`) à
Internet pública através de três backends de túnel. Isto é útil para:

- Callbacks OAuth de fornecedores de serviços na nuvem (Antigravity, Gemini, Cursor) que necessitam de um URL de redirecionamento acessível publicamente.
- Partilhar a sua instância local com colegas de equipa sem implementar uma VM.
- Testes em dispositivos móveis, remotos ou entre redes.

Os três backends são geridos no processo — o OmniRoute inicia e para o binário ou SDK subjacente a partir do dashboard ou da API REST. Não é necessária qualquer configuração de proxy inverso ou systemd.

## Resumo dos backends

| Backend                     | Persistência                                                  | Custo                     | Configuração                                                      |
| --------------------------- | ------------------------------------------------------------- | ------------------------- | ----------------------------------------------------------------- |
| **Cloudflare Quick Tunnel** | Efémero (o URL muda a cada reinício)                          | Gratuito                  | Nenhuma — instala automaticamente o `cloudflared`                 |
| **ngrok**                   | Estável quando está configurado um plano pago ou domínio fixo | Nível gratuito + pago     | Requer conta ngrok + authtoken                                    |
| **Tailscale Funnel**        | Estável por nó dentro da sua tailnet                          | Gratuito para uso pessoal | Requer instalação do Tailscale + início de sessão + ACL do Funnel |

As implementações encontram-se em `src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` e `src/lib/tailscaleTunnel.ts`. As três devolvem um
objeto `status` com uma estrutura comum e os campos `phase`, `running`, `publicUrl`,
`apiUrl`, `targetUrl` e `lastError`, para que o painel as possa apresentar de forma uniforme.

## 1. Cloudflare Tunnel (Quick Tunnel + Named Tunnel)

`src/lib/cloudflaredTunnel.ts` executa o `cloudflared` como um processo subordinado. Suporta
dois modos, selecionados consoante seja ou não fornecida uma configuração de túnel nomeado:

- **Túnel rápido (predefinição).** Executa `cloudflared tunnel --url
http://localhost:<apiPort>` e extrai do stdout o URL `*.trycloudflare.com`
  atribuído. Os URLs são efémeros e mudam a cada reinício.
- **Túnel nomeado (opcional).** Quando `CLOUDFLARED_CONFIG` aponta para um
  `config.yml` do cloudflared gerido localmente, o OmniRoute executa `cloudflared tunnel --no-autoupdate
--config <path> run`, fornecendo-lhe um **nome de anfitrião estável e nomeado**. A configuração
  fornece o UUID do túnel, `credentials-file` e o encaminhamento `ingress`, pelo que não é
  passado nenhum `--url` nem é necessário qualquer token do painel Zero Trust. `run` lê
  as credenciais a partir do caminho absoluto de `credentials-file` na configuração — não é necessário
  nenhum `cert.pem` (este apenas é utilizado para a gestão do ciclo de vida do túnel).

Comportamentos principais:

- **Instalação automática.** Na primeira utilização, o OmniRoute transfere o binário `cloudflared`
  mais recente a partir das versões oficiais do GitHub (a instalação gerida fica em
  `DATA_DIR/cloudflared/`). O SHA256 do recurso transferido é verificado em relação ao
  manifesto da versão antes da execução.
- **Supervisão do processo.** O PID do cloudflared e o URL resolvido são guardados em
  `quick-tunnel-state.json`, para que o painel possa retomar o estado após recarregamentos.

### Configuração de um túnel nomeado (nome de anfitrião estável)

1. Crie um túnel gerido localmente com a CLI do cloudflared (uma única vez):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. Crie um `~/.cloudflared/config.yml` que encaminhe o seu nome de anfitrião para a porta
   local da API do OmniRoute (predefinição: 20128):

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
   # opcional — substitui o nome de anfitrião comunicado pelo OmniRoute; caso contrário, é lido a partir da
   # primeira regra de ingress da configuração:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   Ative o túnel da mesma forma que um túnel rápido (REST / painel / CLI
   abaixo). Um túnel nomeado não emite nenhum URL público para extrair, pelo que a disponibilidade é detetada
   através da ligação edge registada do cloudflared, e `publicUrl`/`apiUrl` são
   comunicados a partir de `CLOUDFLARED_HOSTNAME` (ou do primeiro nome de anfitrião de ingress da configuração).

### Ativar/desativar através de REST

O endpoint utiliza um corpo `{action: "enable" | "disable"}`, e não caminhos
`start`/`stop` separados. É necessária autenticação de gestão (sessão de administrador ou chave de API de administrador).

```bash
# Ativar
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Estado
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# Desativar
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

Ou através do painel: **Definições → Túneis → Cloudflare**.

### Variáveis de ambiente opcionais

| Variável                                             | Finalidade                                                                                                                                                                                          |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARED_BIN`                                    | Substitui o caminho do binário. Se estiver definido e for válido, o OmniRoute utiliza-o em vez de efetuar a transferência.                                                                          |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | Protocolo de transporte (predefinição: `http2`; também `quic`, `auto`).                                                                                                                             |
| `CLOUDFLARED_CONFIG`                                 | Caminho para um `config.yml` do cloudflared gerido localmente. Quando definido, o OmniRoute executa um túnel **com nome/persistente** (`tunnel --config <path> run`) em vez de um túnel rápido.     |
| `CLOUDFLARED_HOSTNAME`                               | Substitui o nome de anfitrião público comunicado pelo túnel com nome (por exemplo, `ai.example.com`). Quando não definido, é lido a partir do primeiro nome de anfitrião `ingress` da configuração. |

## 2. ngrok

`src/lib/ngrokTunnel.ts` usa o**`@ngrok/ngrok` SDK** (em processo, sem subprocesso CLI ). O módulo nativo é importado lentamente no primeiro arranque, para que as plataformas sem binários pré-construídos não interrompam a aplicação no arranque.

### Pré-requisitos

1. Inscreva-se em <https://ngrok.com>.
2. Copie o seu token de autorização do painel ngrok.
3. Forneça-o através de:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, ou
   - Painel:** Configurações → Túneis → ngrok** , ou
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, apenas aceite nesta máquina ou na sua rede local (loopback ou LAN privado, nunca através de um proxy reverso). Um painel remoto permite o túnel com o `NGROK_AUTHTOKEN` do servidor.

Se nenhum deles estiver configurado, o status irá retornar `phase: "needs_auth"`.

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

A resposta inclui o `publicUrl` atribuído (por exemplo, `https://abcd-1234.ngrok-free.app`). Os domínios, regiões e regras de política personalizadas devem ser configurados no painel ngrok — OmniRoute apenas encaminha o destino local URL para o SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` orquestra o sistema `tailscale` CLI para expor a porta API local através** Funil** (saída de internet pública do Tailscale para servir). Suporta o ciclo de vida completo: instalação, login, início do daemon, ativação, desativação.

A implementação invoca `tailscale funnel --bg <port>` (modo de fundo). O URL público tem a forma `https://<machine>.<tailnet>.ts.net/`.

### Pré-requisitos

1. Instale Tailscale (ou deixe OmniRoute fazer isto — ver endpoint `install` abaixo).
2. Faça login (`tailscale login` ou através do endpoint `login` de OmniRoute).
3. Active o funil para a sua tailnet na consola de administração Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

No Linux e macOS o daemon (`tailscaled`) requer `sudo` para controlar. Os terminais POST aceitam um campo `sudoPassword` opcional que é encaminhado para a cache de palavras-passe MITM do OmniRoute(`getCachedPassword` / `setCachedPassword`) durante a chamada. Windows utiliza a instalação de serviço padrão em `C:\Program Files\Tailscale\tailscale.exe`.

### O que ativar e interromper a mudança

OmniRoute gere uma entrada em Tailscale: `/` na porta 443, apontando para a sua própria porta API.

**Ativar** abre essa entrada. Quando a porta 443 já está a ser utilizada por outra entrada Tailscale, ou quando as entradas atuais não podem ser lidas, responde `409` com o motivo e não altera nada.

**Parar** fecha essa entrada e lê novamente as entradas para a confirmar. Se isto não puder ser confirmado, responde `500`, o túnel permanece marcado como ativado e pode verificar o estado com `tailscale funnel status`. A resposta tem mais dois campos:

| Campo    | Valor            | Significado                                                                     |
| -------- | ---------------- | ------------------------------------------------------------------------------- |
| `funnel` | `closed`         | O funil está fechado                                                            |
| `funnel` | `closed_port`    | O funil está fechado e o funil está desativado para toda a porta 443            |
| `funnel` | `open_elsewhere` | A entrada de OmniRoute está fechada, mas outra mantém a porta 443 aberta        |
| `daemon` | `stopped`        | OmniRoute iniciou `tailscaled` e terminou                                       |
| `daemon` | `not_ours`       | OmniRoute não iniciou `tailscaled`, então continua a correr                     |
| `daemon` | `needs_password` | OmniRoute iniciou `tailscaled`, mas necessita `sudoPassword` para o interromper |
| `daemon` | `unverified`     | Não é certo que OmniRoute tenha iniciado `tailscaled` ou que tenha terminado    |
| `daemon` | `kept_in_use`    | OmniRoute iniciou `tailscaled`, mas algo mais é servido através dele            |

Em Windows, Tailscale é um serviço de toda a máquina e OmniRoute nunca o interrompe.

### Pontos de extremidade REST

Tailscale tem uma superfície mais rica que os outros backends porque a instalação, login, daemon e túnel são preocupações distintas.

| Ponto final                           | Método | Finalidade                                                                  |
| ------------------------------------- | ------ | --------------------------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | Estado agregado do túnel (`phase`, `tunnelUrl`, `apiUrl`, etc.)             |
| `/api/tunnels/tailscale/check`        | `GET`  | Verificação de nível inferior: instalada? logado? daemon em execução?       |
| `/api/tunnels/tailscale/install`      | `POST` | Instale Tailscale (eventos de progresso transmitidos por SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | Inicie `tailscaled` no Linux/macOS                                          |
| `/api/tunnels/tailscale/login`        | `POST` | Inicie o fluxo de login; retorna `authUrl` para abrir num browser           |
| `/api/tunnels/tailscale/enable`       | `POST` | Inicie o funil para a porta API                                             |
| `/api/tunnels/tailscale/disable`      | `POST` | Pare o funil                                                                |

Todos os endpoints Tailscale requerem autenticação de gestão (consulte `routeUtils.ts :: requireTailscaleAuth`).

Exemplo de ativação:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

Se o funil não estiver ativado na consola administrativa, a resposta incluirá `funnelNotEnabled: true` mais um `enableUrl` para abrir num browser.

### Variáveis de ambiente opcionais

| Variável        | Finalidade                              |
| --------------- | --------------------------------------- |
| `TAILSCALE_BIN` | Substitua o caminho binário `tailscale` |

## Resumo do endpoint

| Ponto final                           | Método | Corpo                               | Autenticação |
| ------------------------------------- | ------ | ----------------------------------- | ------------ |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | gestão       |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | gestão       |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | gestão       |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | gestão       |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | gestão       |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | gestão       |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | gestão       |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | gestão       |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | gestão       |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | gestão       |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | gestão       |

Não existe endpoint central `/api/settings/tunnels` — cada back-end é independente.

O ngrok `POST` aceita um `authToken` no corpo apenas do loopback ou do LAN privado; um chamador remoto obtém `403` e activa o túnel com o `NGROK_AUTHTOKEN` do servidor.

## Considerações sobre callbacks OAuth

Quando expõe o OmniRoute através de um túnel, o painel e os fluxos OAuth têm de
criar URLs de callback com base no nome de anfitrião **público**, e não em
`localhost`. Caso contrário, o fornecedor OAuth redireciona o utilizador para um
URL ao qual os respetivos servidores não conseguem aceder, e o processo de
autenticação falha.

As edições no painel e as gravações de definições não exigem que o nome de
anfitrião do túnel seja fixado em `NEXT_PUBLIC_BASE_URL`. O painel autenticado
envia pedidos não seguros para a mesma origem com um token CSRF associado à
sessão, pelo que os anfitriões efémeros do Cloudflare Quick Tunnel podem
continuar a ser utilizados para a gestão normal da interface após o início de
sessão.

Defina:

```bash
NEXT_PUBLIC_BASE_URL=https://<seu-anfitriao-do-tunel>
```

e reinicie o OmniRoute antes de iniciar o OAuth. Nos Cloudflare Quick Tunnels
efémeros, o URL muda após cada reinício; por isso, para utilizar OAuth em
produção, dê preferência ao ngrok com um domínio reservado ou ao Tailscale
Funnel.

## Estado e monitorização

O painel apresenta o estado do túnel em **Definições → Túneis**:

- Backend(s) ativos e a `phase` atual (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- O URL público atual e o URL da API derivado (`<publicUrl>/v1`).
- O URL de destino local para o qual o túnel está a reencaminhar.
- A última mensagem de erro, se existir.

Para monitorização programática, consulte periodicamente os endpoints `GET` de
cada backend. É permitido executar mais do que um backend em simultâneo; o
OmniRoute acompanhará cada um de forma independente.

## Solução de problemas

### "binário cloudflared não encontrado"

OmniRoute tenta instalar automaticamente na primeira utilização. Se a instalação estiver bloqueada (rede restrita, sem acesso GitHub ), descarregue `cloudflared` manualmente em
<https://github.com/cloudflare/cloudflared/releases> e conjunto
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: token de autorização necessário"

`phase: "needs_auth"` significa que não foi encontrado nenhum token de autorização. Defina `NGROK_AUTHTOKEN` em `.env`, configure-o através do painel ou, nesta máquina ou na sua rede local, passe `authToken` no corpo enable POST.

### "tailscale: funil não ativado"

Quando a resposta enable inclui `funnelNotEnabled: true`, o funil é desativado para a sua tailnet. Abra o `enableUrl` devolvido (ou a página de recursos da consola de administração) e ative Funil.

### "A porta 443 já está em utilização por outra entrada Tailscale "

Execute `tailscale serve status` para ver o que utiliza a porta 443. Mova essa entrada para outra porta ou desative-a e volte a ativar o funil.

### Alterações no túnel URL quebram OAuth

Utilize ngrok com um domínio reservado ou Tailscale Funnel (ambos estáveis por nó). Os túneis rápidos Cloudflare são efémeros por design e não são recomendados para chamadas de retorno OAuth de longa duração.

### Permissão negada no Linux/macOS para Tailscale

`tailscaled` precisa de root. Forneça `sudoPassword` ao endpoint POST relevante ou execute você mesmo o daemon (`sudo systemctl start tailscaled`).

## Consulte também

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — proxy de saída (1proxy, SOCKS5, HTTP) para
  tráfego de saída.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — lista completa de variáveis de ambiente, incluindo
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — alternativas ao tunneling para alojamento
  público estável.
- Código-fonte: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
