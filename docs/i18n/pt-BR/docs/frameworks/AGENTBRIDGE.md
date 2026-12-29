# AgentBridge (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge é o proxy MITM (Man-in-the-Middle) do OmniRoute que intercepta o tráfego HTTPS de agentes de IA de IDEs e o redireciona pelo mecanismo de roteamento unificado do OmniRoute. Ele oferece suporte a **10 agentes de IDE** — Antigravity, Kiro, GitHub Copilot, GHE Copilot, OpenAI Codex, Cursor, Zed, Claude Code, Open Code e Trae (em investigação) — tornando o OmniRoute o proxy MITM com a mais ampla cobertura para assistentes de programação com IA do mercado.

**Localização no painel:** `/dashboard/tools/agent-bridge`
**Grupo na barra lateral:** Ferramentas (após Agentes na Nuvem)
**Veja também:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — monitore todo o tráfego interceptado em tempo real; `docs/security/MITM-TPROXY-DECRYPT.md` (git; não compilado em `/docs`) — o modo de captura de descriptografia transparente TPROXY do Linux, controlado pela rota `/api/tools/agent-bridge/tproxy`.

---

## §1 Visão geral

### O que é AgentBridge?

Quando um agente IDE (por exemplo, GitHub Copilot, Cursor, Claude Code) faz uma chamada API, ele se conecta diretamente ao provedor AI upstream (OpenAI, Anthropic, etc.). AgentBridge intercepta essa conexão de forma transparente no nível TLS — sem exigir nenhuma alteração na configuração do agente — e reescreve a solicitação por meio OmniRoute.

Isso significa que você pode:

- **Redirecione qualquer agente para qualquer provedor** : Copilot conversando com OpenAI? Redirecione-o para Anthropic Claude, Gemini ou qualquer um dos 541 provedores do OmniRoute.
- **Aplicar mapeamentos de modelo** : `gemini-3-flash` → `claude-sonnet-4.7` transparentemente no nível do manipulador.
- **Observe todo o tráfego do agente** : toda solicitação interceptada é publicada no [Traffic Inspector](./TRAFFIC_INSPECTOR.md).
- **Aplicar resiliência OmniRoute** : roteamento combinado, disjuntores, substitutos e rastreamento de custos também funcionam para o tráfego do agente IDE.

### Posicionamento versus mercado

| Recurso                 | 9 roteador | anti-API | interceptador lm | **OmniRoute AgentBridge** |
| ----------------------- | :--------: | :------: | :--------------: | :-----------------------: |
| Antigravity             |     ✓      |    ✓     |        —         |             ✓             |
| GitHub Copilot          |     ✓      |    ✓     |        —         |             ✓             |
| Kiro (AWS)              |     ✓      |    ✓     |        —         |             ✓             |
| OpenAI Codex            |     —      |    ✓     |        —         |             ✓             |
| Cursor IDE              |     ✓      |    ✓     |        —         |             ✓             |
| Indústrias Zed          |     —      |    ✓     |        —         |             ✓             |
| Código Claude           |     —      |    —     |        ✓         |             ✓             |
| Código aberto           |     —      |    —     |        ✓         |             ✓             |
| Trae                    |     —      |    —     |        —         |      🔍 Investigando      |
| Painel UI               |     ✓      |    ✗     |        ✗         |             ✓             |
| Inspetor de Trânsito    |     ✗      |    ✗     |        ✓         |             ✓             |
| roteamento OmniRoute    |     ✗      |    ✗     |        ✗         |             ✓             |
| Mapeamento de modelo UI |     ✗      |    ✗     |        ✗         |             ✓             |
| Lista de ignorados      |     ✗      |    ✗     |        ✓         |             ✓             |
| Certificado CA upstream |     ✗      |    ✗     |        ✓         |             ✓             |

---

## §2 Arquitetura

### 2.1 Visão geral dos componentes

```
Agente da IDE (VS Code / Cursor / etc.)
    │  HTTPS (porta 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← redirecionamento de DNS
    │
    ▼
src/mitm/server.cjs  (porta 443, processo filho CJS)
    │  resolve o destino pelo SNI do cabeçalho Host
    │  gera um certificado TLS por SNI assinado pela CA do AgentBridge
    ├── Corresponde à lista de bypass? → passagem direta TCP (sem descriptografia)
    ├── Corresponde a um destino? → fetch → roteador OmniRoute (porta 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() no corpo/cabeçalhos da requisição
    │               ├── TrafficBuffer.push() — publica no Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── Sem correspondência? → passagem direta TCP (sem descriptografia)
```

### 2.2 Servidor MITM (`src/mitm/server.cjs`)

O servidor MITM principal é executado como um processo filho CJS do Node.js (para evitar reescrever a base de código CJS existente). Ele:

- Escuta na porta 443 (requer privilégio ou `authbind`/`setcap`)
- Recebe túneis CONNECT do sistema operacional (por meio do redirecionamento de DNS em `/etc/hosts`)
- Gera certificados TLS por SNI assinados pela CA do AgentBridge (`DATA_DIR/mitm/ca.crt`)
- Resolve o agente de destino pelo cabeçalho Host por meio do registro `targets/index.ts`
- Encaminha para a camada de handlers TypeScript via HTTP em `http://127.0.0.1:20128`

`TARGET_HOSTS` é carregado de `DATA_DIR/mitm/targets.json` (gravado por `targets/index.ts` durante a inicialização), permitindo atualizações dinâmicas sem reiniciar o servidor CJS.

> **Modelo de CA raiz (#6684).** A descrição acima, de certificados por SNI assinados por uma CA,
> corresponde ao modelo persistente de CA raiz adicionado em #6684 (`src/mitm/cert/rootCa.ts` +
> `src/mitm/_internal/rootCaShim.cjs`, reutilizando a criptografia de CA/certificado subordinado já
> comprovada para TPROXY em `src/mitm/tproxy/dynamicCert.ts`) — ele substitui o
> certificado subordinado autoassinado estático anterior (`src/mitm/cert/generate.ts`, ainda
> limitado apenas aos hosts do antigravity) indicado pela presença de um par simples
> `server.crt`/`server.key` no disco. **Comportamento da migração**: uma instalação nova (sem
> `server.crt` anterior) recebe automaticamente o modelo de CA raiz; uma instalação que já
> confiava no certificado subordinado estático antigo continua usando-o até que o operador defina
> `MITM_ROOT_CA_ENABLED=true` e reinicie a ponte (`src/mitm/cert/migration.ts`
> é a função de decisão pura — uma CA MITM confiável capaz de assinar um certificado subordinado para
> **qualquer** host é substancialmente mais poderosa do que o certificado subordinado antigo com SANs fixos, portanto a
> mudança nunca ocorre silenciosamente em uma instalação que já confia nele). O certificado da CA é instalado
> no mesmo local `omniroute-mitm.crt` do repositório de confiança usado pelo certificado subordinado antigo
> (`cert/install.ts::installCaCert`) — não é necessária nenhuma limpeza de confiança dupla.

### 2.3 Base dos handlers (`src/mitm/handlers/base.ts`)

Todos os handlers de agentes estendem `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Auxiliares protegidos: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Cada handler chama `hookBufferStart()` antes de fazer o proxy e `hookBufferUpdate()` após a conclusão. Essas chamadas inserem entradas `InterceptedRequest` em `globalTrafficBuffer` (consulte [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registro de destinos (`src/mitm/targets/`)

Cada agente possui um arquivo de destino declarativo:

```ts
// src/mitm/targets/copilot.ts
export const COPILOT_TARGET: MitmTarget = {
  id: "copilot",
  name: "GitHub Copilot",
  hosts: ["api.githubcopilot.com", "copilot-proxy.githubusercontent.com"],
  port: 443,
  endpointPatterns: ["/chat/completions", "/v1/chat/completions"],
  defaultModels: [{ id: "gpt-4o", name: "GPT-4o", alias: "gpt-4o" }],
  handler: () => import("../handlers/copilot"),
  riskNoticeKey: "providers.riskNotice.oauth",
};
```

O registro (`targets/index.ts`) exporta `ALL_TARGETS` e gera `DATA_DIR/mitm/targets.json` durante a inicialização.

### 2.5 Passagem direta e lista de bypass (`src/mitm/passthrough.ts`)

**Lista de bypass** (verificada primeiro, com precedência sobre a correspondência de destino):

- Padrões padrão: hosts bancários, `.gov.`, provedores OAuth/SSO (Okta, Auth0) etc.
- Padrões do usuário: armazenados na tabela `agent_bridge_bypass` do banco de dados
- Hosts ignorados recebem um túnel TCP transparente — o TLS **nunca é descriptografado**

**Passagem direta padrão** (sem correspondência de destino e fora da lista de bypass):

- Também recebe um túnel TCP — as conexões nunca são interrompidas
- Evita que o AgentBridge prejudique o tráfego HTTPS geral do sistema

Precedência de roteamento:

```
lista de bypass → correspondência de destino → passagem direta
```

### 2.6 Certificado de CA upstream (`src/mitm/upstreamTrust.ts`)

Para ambientes de rede corporativa com uma CA personalizada:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Quando definido, configura o dispatcher global do `undici` com o certificado de CA adicional, permitindo que o AgentBridge alcance provedores upstream por meio de proxies corporativos de terminação TLS.

### 2.7 Mascaramento de segredos (`src/mitm/maskSecrets.ts`)

O scanner independente, desenvolvido em ambiente isolado, é aplicado aos corpos das requisições e aos cabeçalhos de credenciais
**antes** que eles entrem no buffer do Traffic Inspector ou em qualquer log. Ele realiza uma única passagem linear:

- Tokens prefixados com `sk-` / `ak-` / `pk-` (no estilo OpenAI/Anthropic)
- Credenciais RFC 6750 `Authorization: Bearer <token>`, com precedência para o token completo
- Tokens opacos longos genéricos (≥40 caracteres), incluindo formatos com pontos e preenchimento

`sanitizeHeaders()` converte os nomes retidos para letras minúsculas, une valores de arrays de forma determinística, remove a
lista de bloqueio compartilhada de cabeçalhos hop-by-hop/enquadramento (incluindo autenticação de proxy), oculta completamente `cookie` e
`set-cookie` e delega os valores das credenciais ao scanner.

---

## §3 Configuração

### 3.1 Start/stop o servidor MITM

Use a placa do servidor AgentBridge em `/dashboard/tools/agent-bridge`:

| Ação                     | Descrição                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Iniciar servidor         | Gera `src/mitm/server.cjs` na porta 443. No modelo root-CA, ele cria `ca.crt` na primeira inicialização e confia no certificado ativo quando uma senha sudo está disponível                                                                                                                                                                                                                |
| Parar servidor           | Encerra normalmente o processo filho                                                                                                                                                                                                                                                                                                                                                       |
| Reinicie o servidor      | Pare + start (capta alterações de destino e um certificado regenerado)                                                                                                                                                                                                                                                                                                                     |
| Certificado de confiança | Instala o certificado ativo no armazenamento confiável OS : `DATA_DIR/mitm/ca.crt` no modelo root-CA, `DATA_DIR/mitm/server.crt` em uma instalação legado-leaf                                                                                                                                                                                                                             |
| Baixar certificado       | Baixa o certificado ativo para instalação manual (`omniroute-mitm-ca.crt` = `ca.crt` ou `omniroute-mitm.crt` = `server.crt` em uma instalação de folha herdada)                                                                                                                                                                                                                            |
| Regenerar certificado    | Nunca altera o modelo de certificado. Instalação Legacy-leaf: cria um novo `server.crt`/`server.key` (reinicie o servidor para servi-lo). Modelo Root-CA: gira `ca.crt`/`ca.key`, recusado enquanto o servidor é executado; um CA antigo confiável não é confiável primeiro (precisa da senha sudo) ou a rotação é abortada. Os clientes devem confiar novamente no novo CA posteriormente |

### 3.2 Confie no certificado

O certificado AgentBridge CA deve ser confiável para o OS antes que IDEs aceite a conexão MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (chaveiro):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Ou use o botão "Trust Cert" no painel (executa o comando apropriado para o seu OS, com prompt sudo, se necessário).

#### IDEs baseado em elétrons ignora o armazenamento confiável OS (`NODE_EXTRA_CA_CERTS`)

Alguns IDEs — notavelmente**Antigravity IDE** e outros aplicativos derivados do código Electron / VS — agrupam seu próprio tempo de execução Node.js que** não consulta a loja confiável OS** para saída `fetch`/HTTPS. Confiar no CA no nível OS/NSS é suficiente para o nativo do IDE** back-end** (por exemplo, um servidor de linguagem Go que usa o pacote OS CA. Foi relatado que aquele no Antigravity 2.25.0 no macOS rejeita um CA confiável do sistema operacional, consulte Limitações conhecidas em §5), mas o** interface Electron** ainda falhará TLS — ele aparece quando o aplicativo está sendo _desconectado_ ou mostrando um _"erro de conexão"_ mesmo que o log MITM mostre as chamadas de bootstrap do back-end retornando `200`. Duas etapas são necessárias e ambas são importantes:

1. Aponte o tempo de execução para o CA explicitamente:
   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```
2. **Inicie o IDE a partir desse shell.** Iniciá-lo a partir do ícone da área de trabalho / Dock / menu Iniciar faz** não** herda as exportações do shell e `~/.config/environment.d/*.conf` só se aplica após um novo login gráfico. Saia totalmente do IDE primeiro O bloqueio singleton do — Electron significa que uma segunda inicialização apenas concentra o processo existente e o novo ambiente é ignorado.

A etapa + NSS de confiança do sistema operacional acima permanece necessária (a pilha de rede do Chromium usada por alguns fluxos de autenticação lê o armazenamento NSS por usuário e tem seus próprios pinos estáticos para `*.googleapis.com` que um CA confiável localmente substitui). `NODE_EXTRA_CA_CERTS` cobre o caminho do nó `fetch` acima dele.

### 3.3 roteamento DNS

Para cada agente que você deseja interceptar, seus hosts API devem ser resolvidos para `127.0.0.1`. AgentBridge gerencia entradas `/etc/hosts` automaticamente quando você alterna DNS para um agente no Assistente de configuração.

Exemplos de entradas `/etc/hosts` para GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

### 3.4 Mapeamento do modelo

Use a Tabela de Mapeamento de Modelo em cada cartão de agente para definir mapeamentos de destino → de origem:

| Modelo de origem (agente nativo) | Modelo de destino (OmniRoute) |
| -------------------------------- | ----------------------------- |
| `gpt-4o`                         | `claude-sonnet-4.7`           |
| `*` (curinga)                    | `claude-haiku-4.7`            |

O curinga `*` mapeia qualquer modelo não reconhecido para o destino especificado. Persiste na tabela `agent_bridge_mappings`.

> **Dica — descubra o modelo real do agente IDs.** Um IDE pode enviar nomes de modelos diferentes de seus rótulos UI e que mudam entre as versões principais. Por exemplo**Antigravity 2** envia `gemini-3.1-pro-low`, `gemini-pro-agent` e `gemini-3.1-flash-lite` pelo fio — e não pelo `gemini-2.5-pro` mostrado em documentos mais antigos. Envie um bate-papo sem mapeamento correspondente: o MITM registra o `model:` exato de entrada e passa a solicitação. Mapeie esse valor literal e a próxima solicitação será interceptada e roteada para seu destino.

### 3.5 Aviso de risco

AgentBridge intercepta credenciais (tokens OAuth, chaves API ) que o IDE usa para autenticar com provedores upstream. Estes são** mascarado antes de fazer login** (veja §2.7), mas são visíveis para a camada MITM de OmniRoute. A primeira ativação de cada agente mostra um modal de aviso de risco dispensável.

### 3.6 Manutenção e Diagnóstico

O painel expõe um** Manutenção e Diagnóstico** cartão (`AgentBridgeMaintenanceCard`, em `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) que revela rotas MITM operacionais que anteriormente não tinham UI. Seu subtítulo: _"Teste automaticamente o pipeline de captura, desfaça o estado restante do sistema e mova sua configuração entre máquinas."_ Os ajudantes do cliente do cartão residem em `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Botão                     | Rota                                   | O que isso faz                                                                                                                                                                                          |
| ------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnosticar**          | `GET /api/tools/agent-bridge/diagnose` | Executa o autoteste do pipeline de captura e mostra um relatório por verificação ( dica de remediação ✓/✗ + ).                                                                                          |
| **Reparar**               | `POST /api/tools/agent-bridge/repair`  | Desfaz o estado órfão do sistema MITM (entradas falsas DNS, root CA, proxy do sistema) deixado para trás por uma falha ou SIGKILL. — idempotente relata "Nada para reparar" quando o estado está limpo. |
| **Remover CA**            | `DELETE /api/tools/agent-bridge/cert`  | Desconfia e remove a raiz MITM CA do armazenamento confiável OS (explícito, idempotente). Mostrado apenas quando o CA é atualmente confiável; requer um "Remover CA?" confirmação.                      |
| **Exportar configuração** | `GET /api/tools/agent-bridge/config`   | Baixa a configuração portátil JSON (veja §3.7).                                                                                                                                                         |
| **Importar configuração** | `POST /api/tools/agent-bridge/config`  | Carrega uma configuração JSON exportada anteriormente (ver §3.7).                                                                                                                                       |

Cada cartão de agente também tem seu próprio** Restaurar padrão** button (`POST /api/tools/agent-bridge/agents/{id}/reset`) — um desfazer com um clique por agente que desfaz apenas os hosts daquele agente, limpa seus mapeamentos de modelo salvos e redefine seu estado `dns_enabled`/`setup_completed`, para que o IDE fale com o upstream real novamente depois de totalmente reiniciado. Isso acontece** não** toque no servidor MITM compartilhado ou CA raiz (outros agentes ainda podem depender deles) — aqueles permanecem acessíveis através da placa do servidor e do** Remover CA** ação acima. No Windows ele também executa o melhor esforço `ipconfig /flushdns`, já que o cliente Windows DNS armazena em cache as entradas do arquivo hosts e, caso contrário, não descartará uma paródia recém-removida.

**Verificações de diagnóstico** (`summarizeDiagnostics()` em `src/mitm/inspector/diagnostics.ts`). A rota executa a investigação eficaz para cada um e alimenta os booleanos no resumidor puro; um único veredicto `healthy` mais uma dica por falha é retornado:

| Verifique o nome   | O que verifica                                               | Dica de fracasso                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | O processo do servidor MITM está ativo                       | "O servidor MITM não está em execução. Inicie-o na guia AgentBridge."                                                                                                 |
| `server-reachable` | O servidor MITM aceita conexões em sua porta (TCP probe)     | "O servidor MITM não está aceitando conexões em sua porta. Verifique se a porta está livre e se você tem privilégios para vinculá-la."                                |
| `cert-exists`      | O certificado MITM foi gerado no disco                       | "Nenhum certificado MITM foi gerado ainda. Gere um na guia AgentBridge."                                                                                              |
| `cert-trusted`     | A raiz MITM CA está no armazenamento confiável OS            | "O MITM root CA não é confiável para o armazenamento OS, portanto, a interceptação TLS falhará. Confie no certificado da guia AgentBridge."                           |
| `dns-configured`   | Os nomes de host de destino são falsificados no `/etc/hosts` | "Os nomes de host de destino não são falsificados em /etc/hosts, portanto o tráfego nunca chega ao proxy. Habilite DNS para o(s) agente(s) que você deseja capturar." |

**Bandeira de estado órfão:** quando a página detecta o estado deixado para trás por uma falha (DNS spoof / CA / proxy do sistema), o cartão mostra um banner âmbar — _"Uma sessão anterior deixou o estado do sistema para trás (DNS spoof, CA ou proxy do sistema). Execute o reparo para limpá-lo."_ — e destaca o** Reparar** botão. `Repair` é o análogo da camada de aplicação do sinalizador `--cleanup` de ProxyBridge(ele delega para `repairMitm()` em `src/mitm/manager.ts`).

> A raiz MITM CA é mantida instalada no stop/start para evitar prompts sudo repetidos (o mesmo comportamento que mitmproxy/Charles), portanto, removê-lo é uma tarefa explícita** Remover CA** ação em vez de algo que acontece automaticamente quando parado.

### 3.7 Configuração portátil import/export

AgentBridge pode serializar o** ajustável pelo operador** state em um blob JSON versionado para que uma configuração possa ser replicada entre máquinas. O serializador é `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), validado por `AgentBridgeConfigSchema`.

A exportação inclui exatamente três peças (os padrões integrados são intencionalmente**NOT** exportados, portanto a importação nunca os duplica ou combate):

| Campo            | Fonte                                                                | Notas                                                                         |
| ---------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `bypassPatterns` | padrões de desvio definidos pelo usuário (`agent_bridge_bypass`)     | padrões bank/gov/okta padrão são excluídos                                    |
| `customHosts`    | Hosts personalizados do Traffic Inspector (`inspector_custom_hosts`) | cada: `{ host, kind: "llm"\|"app"\|"custom", label? }`                        |
| `agentMappings`  | mapeamentos de modelo por agente (`agent_bridge_mappings`)           | `{ [agentId]: [{ source, target }] }` para cada agente que possui mapeamentos |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Comportamento de importação** (`POST /api/tools/agent-bridge/config`): padrões de bypass e mapeamentos por agente** substituir atacado** ; hosts personalizados são adicionados** idempotentemente** (`INSERT OR IGNORE`). A resposta informa quantos de cada foram aplicados:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

O que é**NOT** na configuração: estado de execução do servidor, caminhos de certificado, estado DNS por agente, caminho CA upstream e configurações TPROXY — são estados host/runtime, não preferências portáteis.

---

## §4 Referência por agente

| #   | Agente             | Status             | Hosts interceptados                                                | Tipo de autenticação |
| --- | ------------------ | ------------------ | ------------------------------------------------------------------ | -------------------- |
| 1   | **Antigravity**    | ✅ Compatível      | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | Firebase OAuth       |
| 2   | **Kiro (AWS)**     | ✅ Compatível      | `prod.kiro.aws`, `dev.kiro.aws`                                    | AWS SigV4            |
| 3   | **GitHub Copilot** | ✅ Compatível      | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | GitHub OAuth         |
| 4   | **OpenAI Codex**   | ✅ Compatível      | `api.openai.com` (caminhos do Codex), `chatgpt.com`                | Chave da OpenAI      |
| 5   | **Cursor IDE**     | ✅ Compatível      | `api2.cursor.sh`, `api.cursor.sh`                                  | Cursor OAuth         |
| 6   | **Zed Industries** | ✅ Compatível      | `api.zed.dev`, `llm.zed.dev`                                       | Zed OAuth            |
| 7   | **Claude Code**    | ✅ Compatível      | `api.anthropic.com` (adesão opcional)                              | Chave da Anthropic   |
| 8   | **Open Code**      | ✅ Compatível      | `openrouter.ai`, `api.openai.com` (caminhos zen)                   | Chave de API         |
| 9   | **Trae**           | 🔍 Em investigação | A definir — consulte §8                                            | A definir            |

### Etapas do assistente de configuração (por agente)

Cada cartão de agente tem um assistente de configuração de 3 etapas:

1. **Verificar pré-requisitos** — O servidor está em execução? O certificado é confiável? A IDE está instalada (detecção automática)?
2. **Habilitar DNS** — Adiciona entradas a `/etc/hosts` (requer sudo). Mostra exatamente quais linhas serão adicionadas.
3. **Mapear modelos** — Tabela opcional de mapeamento de modelos. Caracteres curinga são aceitos.

### Detecção de agentes

Para os agentes 1–8, o AgentBridge tenta detectar automaticamente a instalação da IDE:

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Retorna: { installed: boolean, version?: string, path?: string }
```

A detecção usa caminhos específicos do sistema operacional e verificações de binários (por exemplo, `code --list-extensions | grep github.copilot` para o Copilot, `~/.config/antigravity/` para o Antigravity).

---

## §5 Segurança

### Regras rígidas aplicadas

| Regra                                 | Aplicativo                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`        | Todos os erros do manipulador são limpos antes da resposta ou entrada do buffer                   |
| **#13** Passagem de ambiente de shell | edições `/etc/hosts` usam a opção `env` — sem interpolação de string de caminhos                  |
| **#15 + #17** `isLocalOnlyPath()`     | `/api/tools/agent-bridge/` é LOCAL_ONLY + SPAWN_CAPABLE — loopback aplicado antes da autenticação |

### Lista de ignorados para hosts confidenciais

A lista de bypass garante que instituições financeiras, provedores OAuth/SSO e outros hosts confidenciais sejam** nunca descriptografado** . Seu tráfego TLS passa como um túnel TCP transparente. — OmniRoute nunca vê o texto simples.

Os padrões de desvio padrão incluem:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (serviços do sistema Apple)

Os padrões de desvio adicionados pelo usuário são armazenados na tabela `agent_bridge_bypass` e têm precedência sobre tudo.

### Mascaramento secreto

`maskSecrets()` de `src/mitm/maskSecrets.ts` é aplicado:

- Em cada corpo da solicitação antes `TrafficBuffer.push()`
- Em cada cabeçalho antes de registrar ou transmitir

Padrões: tokens de prefixo `sk-`/`ak-`/`pk-`, tokens `Bearer` e tokens genéricos ≥ 40 caracteres.

### Certificado CA upstream

Quando `AGENTBRIDGE_UPSTREAM_CA_CERT` está definido, o arquivo é lido na inicialização. Se o caminho existir, mas o arquivo estiver ilegível, AgentBridge registrará um erro claro e se recusará a iniciar (evita falhas silenciosas TLS em ambientes corporativos).

### Limitações conhecidas

- **A porta 443 requer privilégio** : Em Linux, AgentBridge precisa `setcap 'cap_net_bind_service=+ep'` no binário do Node ou executado via `authbind`. O Assistente de configuração exibe instruções específicas do sistema operacional.
- **reinicialização IDE necessária** : após o redirecionamento DNS, o IDE deve ser reiniciado para que a nova resolução do host entre em vigor.
- **Tokens OAuth codificados** : alguns agentes (Kiro, Antigravity) armazenam tokens de atualização OAuth localmente. Eles são transparentes para AgentBridge — ele vê o token do portador em cada solicitação, que é mascarado antes do log.
- **Front-ends Electron precisam `NODE_EXTRA_CA_CERTS`** : IDEs cujo frontend é executado em um tempo de execução Node/Electron empacotado ignora o armazenamento confiável OS/NSS e deve ser iniciado a partir de um shell com `NODE_EXTRA_CA_CERTS` definido (consulte §3.2). Sintoma quando ausente: o backend IDE autentica (MITM mostra `200` s), mas o UI permanece desconectado.
- **Antigravity 2.25.0 no macOS: o servidor de idioma não aceita a ponte CA** : em um relatório sobre Antigravity 2.25.0 (#18016), o Go `language_server` falha com `x509: certificate signed by unknown authority` enquanto `security verify-cert` e `curl` aceitam o certificado de ponte na mesma máquina. O binário carrega uma lista de raízes Google incorporada e não possui sinalizador para raízes personalizadas. Suas strings nomeiam um campo `ca_cert_path`, mas não foi encontrado nada que o defina. Nenhuma maneira suportada de fazer essa construção aceitar a ponte CA é conhecida, então AgentBridge não pode interceptá-la. Outras versões Antigravity e outras plataformas não foram verificadas.
- **Várias instalações do mesmo IDE são independentes** : uma instalação do sistema (por exemplo, `/usr/share/antigravity/antigravity`) e uma instalação "completa" local do usuário (por exemplo, `~/AntigravityIDE_Full/antigravity-ide`) são processos separados com seus próprios tempos de execução — cada um deve ser reiniciado com o CA injetado. Identifique qual deles está sendo executado pelo caminho binário antes de reiniciar.
- **A identidade é definida pelo prompt do sistema do agente, não pelo modelo roteado** : quando você remapeia o modelo de um agente para um provedor diferente, a resposta ainda reivindica a identidade nativa do agente (por exemplo, Antigravity responde "Eu sou alimentado por Gemini") porque o IDE injeta isso no prompt do sistema. Confirme o backend real em `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), não perguntando ao modelo quem é.

---

## §6 Solução de problemas

### Conflito na porta 443

Se outro processo já estiver escutando na porta 443 (servidor web, VPN, etc.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Como alternativa, configure uma porta não privilegiada nas configurações AgentBridge e configure regras de redirecionamento `iptables` / `pf`.

### Certificado não confiável

Se o IDE mostrar erros TLS após iniciar AgentBridge:

1. Verifique se o certificado foi instalado: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) ou `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Alguns aplicativos mantêm seu próprio armazenamento confiável (Firefox, Chrome no Linux). Execute "Trust Cert" novamente e verifique o armazenamento de certificados NSS/Firefox-specific.
3. Reinicie o IDE depois de confiar nas sessões TLS em andamento — que usam o antigo estado de confiança.

### IDE desconectado/"erro de conexão" apesar de um CA confiável

Sintoma: após redirecionar DNS e confiar no CA, um IDE baseado em Electron (por exemplo, Antigravity) é aberto** desconectado** ou mostra um erro authentication/connection, mas o log MITM mostra as chamadas de bootstrap (`loadCodeAssist`, `fetchAvailableModels`,…) retornando `200`.

Causa: o IDE** O tempo de execução Node/Electron incluído ignora o armazenamento confiável OS** . O back-end nativo (um servidor de linguagem Go) confia no OS CA e autentica, mas o front-end Electron não — então o UI acredita que está offline.

Se o log do servidor de idioma (`~/Library/Logs/Antigravity/language_server.log` on macOS) mostrar `x509: certificate signed by unknown authority`, o próprio back-end rejeitará o CA e a correção abaixo não se aplicará. Consulte Limitações conhecidas em §5.

Correção (ambas as etapas): exportar `NODE_EXTRA_CA_CERTS=<ca.crt>`** e reinicie o IDE desse shell** , não no ícone da área de trabalho. Saia totalmente do IDE primeiro O bloqueio singleton do — Electron significa que uma segunda inicialização apenas concentra o processo existente e o novo ambiente é ignorado. Ver §3.2. Isso reflete um relatório upstream aberto onde um agente autônomo trabalha por meio de um MITM, mas a variante IDE falha na mesma configuração.

### DNS não propagado

Verifique se o `/etc/hosts` foi atualizado:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Limpe o cache DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE não detectado

A detecção automática usa caminhos de instalação comuns. Se a detecção falhar, mas o IDE estiver instalado:

- Verifique se o binário IDE está em um local não padrão
- O assistente de configuração ainda funciona. Falha na detecção — apenas significa que o emblema não mostrará o caminho de instalação

### Erros do manipulador (falha na busca upstream)

Se AgentBridge interceptar, mas todas as solicitações falharem:

1. Verifique se pelo menos um provedor está conectado em `/dashboard/providers`
2. Verifique os logs do servidor OmniRoute : `APP_LOG_LEVEL=debug` em `.env`
3. Verifique `OMNIROUTE_BASE_URL` aponta para o endpoint correto do roteador (padrão: `http://127.0.0.1:20128`)

---

## §7 Referência da API

Todas as rotas são `LOCAL_ONLY` (somente loopback, aplicado antes da autenticação) e `SPAWN_CAPABLE`. Consulte `src/server/authz/routeGuard.ts`.

Caminho base: `/api/tools/agent-bridge/`

| Método              | Caminho                                        | Descrição                                                                                                                                 |
| ------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Estado global do servidor + detecção/status por agente                                                                                    |
| GET                 | `/api/tools/agent-bridge/agents`               | Lista os agentes registrados (id, nome, hosts, viabilidade, estado)                                                                       |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Estado de um agente (configuração de destino + detecção + estado armazenado)                                                              |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Atualiza `setup_completed` para o agente                                                                                                  |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Executa a sondagem de detecção para o agente (`installed`, `version?`, `path?`)                                                           |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Ativa/desativa o DNS para o agente (`{enabled: boolean}`)                                                                                 |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Mapeamentos de modelos para o agente                                                                                                      |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Substitui os mapeamentos de modelos                                                                                                       |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Restaura o padrão: desfaz o spoofing de DNS deste agente, limpa seus mapeamentos e redefine seu estado (consulte §3.6)                    |
| POST                | `/api/tools/agent-bridge/server`               | Inicia/interrompe/reinicia o servidor (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                             |
| GET                 | `/api/tools/agent-bridge/cert`                 | Status do certificado (`exists`, `trusted`, `path`)                                                                                       |
| POST                | `/api/tools/agent-bridge/cert`                 | Confia (instala) na CA raiz de MITM                                                                                                       |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Remove a confiança (remove) da CA raiz de MITM — idempotente (consulte §3.6)                                                              |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Gera novamente o certificado ativo sem alterar o modelo de certificado (folha legada ou rotação da CA raiz — consulte §3.1)               |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Transmite o certificado PEM ativo para download (`ca.crt` no modelo de CA raiz, `server.crt` em uma instalação de folha legada)           |
| GET                 | `/api/tools/agent-bridge/bypass`               | Lista os padrões de bypass (`default` + `user`)                                                                                           |
| POST                | `/api/tools/agent-bridge/bypass`               | Substitui integralmente os padrões de bypass definidos pelo usuário                                                                       |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Remove um único padrão de bypass definido pelo usuário                                                                                    |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autoteste do pipeline de captura (consulte §3.6)                                                                                          |
| POST                | `/api/tools/agent-bridge/repair`               | Desfaz o estado de sistema MITM órfão (consulte §3.6)                                                                                     |
| GET                 | `/api/tools/agent-bridge/config`               | Exporta a configuração JSON portátil (consulte §3.7)                                                                                      |
| POST                | `/api/tools/agent-bridge/config`               | Importa a configuração JSON portátil (consulte §3.7)                                                                                      |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Obtém o caminho configurado da CA upstream                                                                                                |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Valida + persiste o caminho da CA upstream                                                                                                |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Apenas valida (simulação) um caminho de CA upstream — não persiste                                                                        |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | Modo de captura com descriptografia transparente TPROXY — consulte `docs/security/MITM-TPROXY-DECRYPT.md` (git; não compilado em `/docs`) |

Esquemas OpenAPI completos: `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Roteiro

### Investigação de Trae

Trae é um assistente de codificação AI relativamente novo. Antes de implementar um manipulador:

1. Identifique o binary/extension nos mercados VS Code / JetBrains ou como um aplicativo independente
2. Capture tráfego com mitmproxy para descobrir hosts API e formatos de endpoint
3. Determinar mecanismo de autenticação
4. Avalie go/no-go com base na capacidade de descoberta TOS e API

Até que a investigação seja concluída, o cartão Trae no painel mostra um emblema "Investigando" com um link "Relatar viabilidade". O stub do manipulador em `src/mitm/handlers/trae.ts` gera um erro `Not yet implemented` estruturado.

### Agentes de backlog (MITM requer — sem suporte URL de base personalizada)

As ferramentas a seguir não oferecem suporte URLs base personalizado em suas versões atuais, tornando MITM o único caminho de interceptação. A avaliação de viabilidade está pendente:

- **Windsurf** (Codeium/Cognition)
- **Amplificador** (Fonte gráfica)
- **Amazon Q / Kiro CLI** (AWS Bedrock — separado de Kiro IDE)
- **Cowork** (área de trabalho Anthropic )

Nota: GitHub Copilot CLI ≥ v1.0.19 suporta `COPILOT_PROVIDER_BASE_URL` —, use configuração direta em vez de MITM para essa ferramenta.
