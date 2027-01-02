# AgentBridge (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/AGENTBRIDGE.md) · 🇪🇹 [am](../../../am/docs/frameworks/AGENTBRIDGE.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/AGENTBRIDGE.md) · 🇦🇿 [az](../../../az/docs/frameworks/AGENTBRIDGE.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/AGENTBRIDGE.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/AGENTBRIDGE.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/AGENTBRIDGE.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/AGENTBRIDGE.md) · 🇩🇰 [da](../../../da/docs/frameworks/AGENTBRIDGE.md) · 🇩🇪 [de](../../../de/docs/frameworks/AGENTBRIDGE.md) · 🇬🇷 [el](../../../el/docs/frameworks/AGENTBRIDGE.md) · 🇪🇸 [es](../../../es/docs/frameworks/AGENTBRIDGE.md) · 🇪🇪 [et](../../../et/docs/frameworks/AGENTBRIDGE.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/AGENTBRIDGE.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/AGENTBRIDGE.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/AGENTBRIDGE.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/AGENTBRIDGE.md) · 🇮🇱 [he](../../../he/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/AGENTBRIDGE.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/AGENTBRIDGE.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/AGENTBRIDGE.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/AGENTBRIDGE.md) · 🇮🇩 [id](../../../id/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/AGENTBRIDGE.md) · 🇮🇹 [it](../../../it/docs/frameworks/AGENTBRIDGE.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/AGENTBRIDGE.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/AGENTBRIDGE.md) · 🇰🇭 [km](../../../km/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/AGENTBRIDGE.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/AGENTBRIDGE.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/AGENTBRIDGE.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/AGENTBRIDGE.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/AGENTBRIDGE.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/AGENTBRIDGE.md) · 🇲🇲 [my](../../../my/docs/frameworks/AGENTBRIDGE.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/AGENTBRIDGE.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/AGENTBRIDGE.md) · 🇳🇴 [no](../../../no/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [or](../../../or/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/AGENTBRIDGE.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/AGENTBRIDGE.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/AGENTBRIDGE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/AGENTBRIDGE.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/AGENTBRIDGE.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/AGENTBRIDGE.md) · 🇱🇰 [si](../../../si/docs/frameworks/AGENTBRIDGE.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/AGENTBRIDGE.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/AGENTBRIDGE.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/AGENTBRIDGE.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/AGENTBRIDGE.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/AGENTBRIDGE.md) · 🇮🇳 [te](../../../te/docs/frameworks/AGENTBRIDGE.md) · 🇹🇭 [th](../../../th/docs/frameworks/AGENTBRIDGE.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/AGENTBRIDGE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/AGENTBRIDGE.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/AGENTBRIDGE.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/AGENTBRIDGE.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/AGENTBRIDGE.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/AGENTBRIDGE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/AGENTBRIDGE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/AGENTBRIDGE.md)

---

AgentBridge é o proxy OmniRoute(Man-in-the-Middle) do MITM. Interceta o tráfego HTTPS dos agentes IDE AI, regista-o no Traffic Inspector e envia os pedidos que possuem um mapeamento de modelo através do mecanismo de encaminhamento do OmniRoute. O mapeamento de modelos funciona para Antigravity, GitHub Copilot, GHE Copilot, OpenAI Codex, Claude Code e open source. Para Kiro, AgentBridge apenas intercepta `api.anthropic.com`, e não os hosts que Kiro publica. Cursor e Zed são apenas de captura e Trae ainda está sob investigação. O §4 contém os detalhes de cada agente.

**Localização do painel:** `/dashboard/tools/agent-bridge`** Grupo da barra lateral:** Ferramentas (depois dos Cloud Agents)** Veja também:** [`TRAFFIC_INSPECTOR.md`](./TRAFFIC_INSPECTOR.md) — monitoriza todo o tráfego intercetado em tempo real; `docs/security/MITM-TPROXY-DECRYPT.md` (git; não compilado em `/docs`) — o modo de captura de desencriptação transparente Linux TPROXY conduzido pela rota `/api/tools/agent-bridge/tproxy`.

---

## §1 Visão geral

### O que é AgentBridge?

Quando um agente IDE (por exemplo, GitHub Copilot, Cursor, Claude Code) faz uma chamada API, liga-se diretamente ao fornecedor AI a montante (OpenAI, Anthropic, etc.). AgentBridge interceta esta ligação de forma transparente ao nível TLS — sem exigir qualquer alteração na configuração do agente. Um pedido cujo modelo tem um mapeamento guardado vai para OmniRoute; qualquer outro pedido permanece inalterado ao fornecedor original.

Isto significa que pode:

- **Redirecionar um agente para outro fornecedor** (para os agentes que suportam o mapeamento, ver §4): Copilot solicita um modelo OpenAI ? Envie-o para Anthropic Claude, Gemini ou qualquer um dos 590 fornecedores do OmniRoute.
- **Aplicar mapeamentos de modelos** : `gemini-3-flash` → `claude-sonnet-4.7`, sem alterar o agente.
- **Observe todo o tráfego do agente** : toda a solicitação intercetada é publicada no [Traffic Inspector](./TRAFFIC_INSPECTOR.md).
- **Aplicar resiliência OmniRoute** : o encaminhamento combinado, os disjuntores, os substitutos e o seguimento de custos também funcionam para os pedidos mapeados.

### Posicionamento versus mercado

| Característica          | 9 router | anti-API | interceptador lm | **OmniRoute AgentBridge** |
| ----------------------- | :------: | :------: | :--------------: | :-----------------------: |
| Antigravity             |    ✓     |    ✓     |        —         |             ✓             |
| GitHub Copilot          |    ✓     |    ✓     |        —         |             ✓             |
| Kiro (AWS)              |    ✓     |    ✓     |        —         |     Limitado (ver §4)     |
| OpenAI Codex            |    —     |    ✓     |        —         |             ✓             |
| Cursor IDE              |    ✓     |    ✓     |        —         |      Somente captura      |
| Indústrias Zed          |    —     |    ✓     |        —         |      Somente captura      |
| Claude Code             |    —     |    —     |        ✓         |             ✓             |
| Código aberto           |    —     |    —     |        ✓         |             ✓             |
| Trae                    |    —     |    —     |        —         |      🔍 Investigando      |
| Painel UI               |    ✓     |    ✗     |        ✗         |             ✓             |
| Inspetor de Trânsito    |    ✗     |    ✗     |        ✓         |             ✓             |
| roteamento OmniRoute    |    ✗     |    ✗     |        ✗         |             ✓             |
| Mapeamento do modelo UI |    ✗     |    ✗     |        ✗         |             ✓             |
| Lista de ignorados      |    ✗     |    ✗     |        ✓         |             ✓             |
| Certificado CA upstream |    ✗     |    ✗     |        ✓         |             ✓             |

---

## §2 Arquitetura

### 2.1 Visão geral dos componentes

```
IDE Agent (VS Code / Cursor / etc.)
    │  HTTPS (port 443)
    ▼
/etc/hosts — 127.0.0.1 api.githubcopilot.com   ← DNS redirect
    │
    ▼
src/mitm/server.cjs  (port 443, CJS child process)
    │  resolves target by Host header SNI
    │  generates per-SNI TLS cert signed by AgentBridge CA
    ├── Bypass list match? → TCP passthrough (no decrypt)
    ├── Target match, no saved mapping? → original provider, unchanged
    ├── Target match and saved mapping? → fetch → OmniRoute router (port 20128)
    │       └── handler.intercept() — TypeScript
    │               ├── maskSecrets() on request body/headers
    │               ├── TrafficBuffer.push() — publishes to Traffic Inspector
    │               └── fetchRouter() → /v1/chat/completions
    └── No match? → TCP passthrough (no decrypt)
```

### 2.2 servidor MITM (`src/mitm/server.cjs`)

O servidor MITM principal é executado como um processo filho Node.js CJS (para evitar reescrever a base de código CJS existente). Isto:

- Escuta na porta 443 (requer privilégio ou `authbind`/`setcap`)
- Recebe túneis CONNECT do OS (via redireccionamento `/etc/hosts` DNS )
- Gera certificados TLS per-SNI assinados pelo AgentBridge CA (`DATA_DIR/mitm/ca.crt`)
- Resolve o agente alvo pelo cabeçalho Host através do registo `targets/index.ts`
- Despacha para a camada manipuladora TypeScript via HTTP para `http://127.0.0.1:20128`

`TARGET_HOSTS` é carregado a partir do `DATA_DIR/mitm/targets.json` (escrito pelo `targets/index.ts` no arranque), permitindo atualizações dinâmicas sem reiniciar o servidor CJS.

> **Modelo CA raiz (#6684).** A descrição por certificado SNI assinado por uma CA acima é o modelo de CA raiz persistente adicionado em #6684 (`src/mitm/cert/rootCa.ts` + `src/mitm/_internal/rootCaShim.cjs`, reutilizando a encriptação CA/leaf já comprovada para TPROXY em `src/mitm/tproxy/dynamicCert.ts`) — ele substitui a folha autoassinada estática única mais antiga (`src/mitm/cert/generate.ts`, ainda com escopo definido apenas para os hosts antigravitacionais) que um par `server.crt`/`server.key` vazio no disco indica.** Comportamento de migração** : uma nova instalação (sem `server.crt` anterior) obtém o modelo root-CA automaticamente; uma instalação que já confiava na folha estática antiga continua a utilizá-la até que o operador defina `MITM_ROOT_CA_ENABLED=true` e reinicie a ponte (`src/mitm/cert/migration.ts` é a função de decisão pura — um MITM CA fiável que pode assinar uma folha para** qualquer** host é materialmente mais poderoso do que a antiga folha SAN fixa, pelo que o switch nunca é silencioso para uma instalação já fiável). O certificado CA é instalado no mesmo slot de armazenamento fiável `omniroute-mitm.crt` que a folha antiga utilizava (`cert/install.ts::installCaCert`) — sem necessidade de limpeza de confiança dupla.

### 2.3 Base do manipulador (`src/mitm/handlers/base.ts`)

Todos os manipuladores de agentes estendem `MitmHandlerBase`:

```ts
export abstract class MitmHandlerBase {
  abstract readonly agentId: AgentId;

  abstract intercept(
    req: IncomingMessage,
    res: ServerResponse,
    body: Buffer,
    mappedModel: string
  ): Promise<void>;

  // Protected helpers: fetchRouter, pipeSSE, hookBufferStart, hookBufferUpdate
}
```

Cada manipulador chama `hookBufferStart()` antes do proxy e `hookBufferUpdate()` quando está concluído. Enviam entradas `InterceptedRequest` para `globalTrafficBuffer` (consulte [Traffic Inspector](./TRAFFIC_INSPECTOR.md) §4).

### 2.4 Registo de alvos (`src/mitm/targets/`)

Cada agente possui um ficheiro de destino declarativo:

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

O registo (`targets/index.ts`) exporta `ALL_TARGETS` e emite `DATA_DIR/mitm/targets.json` no arranque.

### 2.5 Lista de passagem e bypass (`src/mitm/passthrough.ts`)

**Lista de ignorados** (marcado em primeiro lugar, com precedência sobre a correspondência de destino):

- Padrões padrão: hosts bancários, `.gov.`, fornecedores OAuth/SSO (Okta, Auth0), etc.
- Padrões de utilizador: armazenados na tabela DB `agent_bridge_bypass`
- Os hosts ignorados recebem um túnel TCP transparente — TLS é** nunca desencriptado**

**Padrão de passagem** (sem correspondência de destino e sem bypass):

- Também recebe um túnel TCP as ligações — nunca são quebradas
- Impede que o AgentBridge interrompa o tráfego HTTPS global do sistema

Precedência de encaminhamento:

```
bypass list → target match → passthrough
```

### 2.6 Certificado CA upstream (`src/mitm/upstreamTrust.ts`)

Para ambientes de rede empresarial com CA personalizado:

```bash
AGENTBRIDGE_UPSTREAM_CA_CERT=/path/to/corporate-ca.pem
```

Quando definido, configura o despachante global do `undici` com o certificado CA extra, permitindo que AgentBridge alcance os fornecedores upstream através de proxies de terminação TLS empresariais.

### 2.7 Mascaramento secreto (`src/mitm/maskSecrets.ts`)

O scanner independente de sala limpa é aplicado para solicitar corpos e cabeçalhos de credenciais** antes** entram no buffer do Traffic Inspector ou em qualquer registo. Executa uma única passagem linear:

- Tokens prefixados `sk-` / `ak-` / `pk-` (OpenAI/Anthropic-style)
- Credenciais RFC 6750 `Authorization: Bearer <token>`, com precedência de token inteiro
- Tokens genéricos longos e opacos (≥ 40 caracteres), incluindo formas pontilhadas e preenchidas

`sanitizeHeaders()` os nomes retidos em letras minúsculas, une os valores do array de forma determinística, elimina a lista de bloqueios hop-by-hop/framing partilhada (incluindo a autenticação por proxy), escreve totalmente `cookie` e `set-cookie` e delega os valores das credenciais ao scanner.

---

## §3 Configuração

### 3.1 Start/stop o servidor MITM

Utilize a placa do servidor AgentBridge em `/dashboard/tools/agent-bridge`:

| Ação                     | Descrição                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iniciar servidor         | Gera `src/mitm/server.cjs` na porta 443. No modelo root-CA, cria `ca.crt` no primeiro arranque e confia no certificado ativo quando uma palavra-passe sudo está disponível                                                                                                                                                                                                                    |
| Parar servidor           | Encerra normalmente o processo filho                                                                                                                                                                                                                                                                                                                                                          |
| Reinicie o servidor      | Stop + start (capta as alterações de destino e um certificado regenerado)                                                                                                                                                                                                                                                                                                                     |
| Certificado de confiança | Instala o certificado ativo no armazenamento fidedigno OS : `DATA_DIR/mitm/ca.crt` no modelo root-CA, `DATA_DIR/mitm/server.crt` numa instalação legacy-leaf                                                                                                                                                                                                                                  |
| Baixar certificado       | Descarrega o certificado ativo para instalação manual (`omniroute-mitm-ca.crt` = `ca.crt` ou `omniroute-mitm.crt` = `server.crt` numa instalação de folha herdada)                                                                                                                                                                                                                            |
| Regenerar certificado    | Nunca altera o modelo de certificado. Instalação Legacy-leaf: cria um novo `server.crt`/`server.key` (reinicie o servidor para o servir). Modelo Root-CA: roda `ca.crt`/`ca.key`, recusado enquanto o servidor é executado; um CA antigo fidedigno não é fidedigno primeiro (precisa da password sudo) ou a rotação é abortada. Os clientes devem confiar novamente no novo CA posteriormente |

### 3.2 Confie no certificado

O certificado AgentBridge CA deve ser fidedigno para o OS antes de IDEs aceitar a ligação MITM.

**Linux (NSS — Chrome/Firefox):**

```bash
certutil -A -d sql:$HOME/.pki/nssdb -n "OmniRoute AgentBridge" -t CT,, -i ~/.omniroute/mitm/ca.crt
```

**macOS (porta-chaves):**

```bash
sudo security add-trusted-cert -d -r trustRoot \
  -k /Library/Keychains/System.keychain ~/.omniroute/mitm/ca.crt
```

**Windows (certmgr):**

```powershell
certutil -addstore -f Root $env:USERPROFILE\.omniroute\mitm\ca.crt
```

Ou utilize o botão "Trust Cert" no painel (executa o comando apropriado para o seu OS, com o sudo prompt, se necessário).

#### IDEs baseado em electrões ignora o armazenamento fiável OS (`NODE_EXTRA_CA_CERTS`)

Alguns IDEs — notavelmente**Antigravity IDE** e outras aplicações derivadas do código Electron / VS — agrupam o seu próprio tempo de execução Node.js que** não consulta a loja de confiança OS** para a saída `fetch` /HTTPS. Confiar no CA ao nível OS/NSS é suficiente para o nativo do IDE** back-end** (por exemplo, um servidor de linguagem Go que utiliza o pacote OS CA. Foi relatado que aquele no Antigravity 2.25.0 no macOS rejeita um CA fiável do sistema operativo, ver Limitações conhecidas em §5), mas o** interface Electron** ainda falhará TLS — aparece quando a aplicação está a ser _desligada_ ou a mostrar um _"erro de ligação"_ mesmo que o registo MITM mostre as chamadas de bootstrap do back-end retornando `200`. São necessárias duas etapas e ambas são importantes:

1. Aponte o tempo de execução para o CA explicitamente:

   ```bash
   export NODE_EXTRA_CA_CERTS=/path/to/omniroute-agentbridge-ca.crt
   ```

2. **Inicie o IDE a partir desse shell.** Iniciá-lo a partir do ícone do ambiente de trabalho/Dock/menu Iniciar faz** não** herda as exportações da shell e `~/.config/environment.d/*.conf` só se aplica após um novo login gráfico. Saia totalmente do IDE primeiro O bloqueio singleton do — Electron significa que uma segunda inicialização apenas concentra o processo existente e o novo ambiente é ignorado.

A etapa + NSS de confiança do sistema operativo acima continua a ser necessária (a pilha de rede do Chromium utilizada por alguns fluxos de autenticação lê o armazenamento NSS por utilizador e tem os seus próprios pinos estáticos para `*.googleapis.com` que um CA fiável localmente substitui). `NODE_EXTRA_CA_CERTS` cobre o caminho do nó `fetch` acima deste.

### 3.3 encaminhamento DNS

Para cada agente que pretende intercetar, os seus hosts API devem ser resolvidos para `127.0.0.1`. AgentBridge gere automaticamente as entradas `/etc/hosts` quando alterna DNS para um agente no Assistente de configuração.

Exemplos de entradas `/etc/hosts` para GitHub Copilot:

```
127.0.0.1 api.githubcopilot.com
127.0.0.1 copilot-proxy.githubusercontent.com
```

<a id="34-model-mapping"></a>

### 3.4 Mapeamento do modelo

Utilize a Tabela de Mapeamento de Modelo em cada cartão de agente para definir os mapeamentos de destino → de origem:

| Modelo de origem (agente nativo) | Modelo de destino (OmniRoute) |
| -------------------------------- | ----------------------------- |
| `gpt-4o`                         | `claude-sonnet-4.7`           |
| `*` (joker)                      | `claude-haiku-4.7`            |

O curinga `*` mapeia qualquer modelo não reconhecido para o destino especificado. Persiste na tabela `agent_bridge_mappings`.

O proxy aplica mapeamentos apenas aos caminhos listados em `src/mitm/_internal/standaloneRouting.cjs` (`AGENT_ROUTE_CONFIG`), comparados como caminhos inteiros. Antigravity é a exceção: qualquer caminho que contenha correspondências `:generateContent` ou `:streamGenerateContent`. Qualquer outra solicitação vai para o próprio fornecedor do agente inalterada. Agentes marcados** Somente captura** no §4 não têm este caminho: os seus pedidos aparecem no Traffic Inspector, mas um mapeamento não tem qualquer efeito sobre eles.

Para Antigravity, um mapeamento guardado aqui tem precedência sobre aquele que a página de código CLI ou a sincronização do modelo armazena para o mesmo modelo, e um `*` guardado aqui sobre qualquer um deles. O esforço de raciocínio definido na página de código CLI ainda se aplica, até que os mapeamentos do cartão Antigravity sejam novamente guardados.

> **Dica — descubra o modelo real do agente IDs.** Um IDE pode enviar nomes de modelos diferentes dos seus rótulos UI e que mudam entre as versões principais. Por exemplo**Antigravity 2** envia `gemini-3.1-pro-low`, `gemini-pro-agent` e `gemini-3.1-flash-lite` pelo fio — e não pelo `gemini-2.5-pro` mostrado nos documentos mais antigos. Enviar um chat sem mapeamento correspondente: o MITM regista o `model:` exato de entrada e passa o pedido. Mapeie este valor literal e a próxima solicitação será intercetada e encaminhada para o seu destino.

### 3.5 Aviso de risco

AgentBridge interceta credenciais (OAuth tokens , API keys ) que o IDE utiliza para autenticar com os fornecedores upstream. Estes são** mascarado antes de fazer login** (ver §2.7), mas são visíveis para a camada MITM de OmniRoute. A primeira ativação de cada agente mostra um modal de aviso de risco dispensável.

### 3.6 Manutenção e Diagnóstico

O painel expõe um** Manutenção e Diagnóstico** cartão (`AgentBridgeMaintenanceCard`, em `src/app/(dashboard)/dashboard/tools/agent-bridge/components/`) que revela rotas MITM operacionais que anteriormente não tinham UI. O seu subtítulo: _"Teste automaticamente o pipeline de captura, desfaça o estado restante do sistema e mova a sua configuração entre máquinas."_ Os ajudantes do cliente do cartão residem em `src/lib/inspector/agentBridgeMaintenanceApi.ts`.

| Botão                     | Rota                                   | O que faz                                                                                                                                                                                               |
| ------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Diagnosticar**          | `GET /api/tools/agent-bridge/diagnose` | Executa o autoteste do pipeline de captura e mostra um relatório por verificação (✓/✗ + remediation hint ).                                                                                             |
| **Reparar**               | `POST /api/tools/agent-bridge/repair`  | Anula o estado órfão do sistema MITM (entradas falsas DNS, root CA, proxy do sistema) deixado para trás por uma falha ou SIGKILL. — idempotente reporta "Nada para reparar" quando o estado está limpo. |
| **Remover CA**            | `DELETE /api/tools/agent-bridge/cert`  | Desconfia e remove a raiz MITM CA do armazenamento fiável OS (explícito, idempotente). Mostrado apenas quando o CA é atualmente fiável; requer um "Remover CA?" confirmação.                            |
| **Exportar configuração** | `GET /api/tools/agent-bridge/config`   | Transfere a configuração portátil JSON (ver §3.7).                                                                                                                                                      |
| **Importar configuração** | `POST /api/tools/agent-bridge/config`  | Carrega uma configuração JSON exportada anteriormente (ver §3.7).                                                                                                                                       |

Cada cartão de agente tem também o seu próprio** Restaurar padrão** button (`POST /api/tools/agent-bridge/agents/{id}/reset`) — um desfazer com um clique por agente que desfaz apenas os hosts desse agente, limpa os seus mapeamentos de modelo guardados e redefine o seu estado `dns_enabled`/`setup_completed`, para que o IDE fale com o upstream real novamente depois de totalmente reiniciado. Isso acontece** não** toque no servidor MITM partilhado ou CA raiz (outros agentes ainda podem depender deles) — aqueles permanecem acessíveis através da placa do servidor e do** Remover CA** ação acima. No Windows também executa o melhor esforço `ipconfig /flushdns`, uma vez que o cliente Windows DNS armazena em cache as entradas do ficheiro hosts e, caso contrário, não irá descartar uma paródia recém-removida.

**Verificações de diagnóstico** (`summarizeDiagnostics()` em `src/mitm/inspector/diagnostics.ts`). A rota executa a investigação eficaz para cada um e alimenta os booleanos no resumidor puro; é devolvido um único veredicto `healthy` mais uma dica por falha:

| Verifique o nome   | O que verifica                                               | Dica de fracasso                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `server-running`   | O processo do servidor MITM está ativo                       | "O servidor MITM não está em execução. Inicie-o no separador AgentBridge."                                                                                       |
| `server-reachable` | O servidor MITM aceita ligações na sua porta (TCP probe)     | "O servidor MITM não está a aceitar ligações na sua porta. Verifique se a porta está livre e se tem privilégios para a ligar."                                   |
| `cert-exists`      | O certificado MITM foi gerado no disco                       | "Ainda não foi gerado nenhum certificado MITM. Gere um no separador AgentBridge."                                                                                |
| `cert-trusted`     | A raiz MITM CA está no armazenamento fiável OS               | "O MITM root CA não é fiável para o armazenamento OS, pelo que a interceção TLS falhará. Confie no certificado do separador AgentBridge."                        |
| `dns-configured`   | Os nomes de host de destino são falsificados no `/etc/hosts` | "Os nomes de host de destino não são falsificados em /etc/hosts, pelo que o tráfego nunca chega ao proxy. Active DNS para o(s) agente(s) que pretende capturar." |

**Bandeira de estado órfão:** quando a página deteta o estado deixado para trás por uma falha (DNS spoof / CA / proxy do sistema), o cartão mostra um banner âmbar — _"Uma sessão anterior deixou o estado do sistema para trás (DNS spoof, CA ou proxy do sistema). Execute a reparação para o limpar."_ — e destaca o** Reparar** botão. `Repair` é o análogo da camada de aplicação do sinalizador `--cleanup` de ProxyBridge(delega para `repairMitm()` em `src/mitm/manager.ts`).

> A raiz MITM CA é mantida instalada no stop/start para evitar prompts sudo repetidos (o mesmo comportamento que mitmproxy/Charles), pelo que removê-lo é uma tarefa explícita** Remover CA** ação em vez de algo que acontece automaticamente quando é parado.

### 3.7 Configuração portátil import/export

AgentBridge pode serializar o** ajustável pelo operador** state num blob JSON versionado para que uma configuração possa ser replicada entre máquinas. O serializador é `src/lib/inspector/configPortability.ts` (`exportConfig()` / `importConfig()`), validado pelo `AgentBridgeConfigSchema`.

A exportação inclui exatamente três peças (os padrões integrados são intencionalmente**NOT** exportados, pelo que a importação nunca os duplica ou combate):

| Campo            | Fonte                                                                | Notas                                                                         |
| ---------------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `bypassPatterns` | padrões de desvio definidos pelo utilizador (`agent_bridge_bypass`)  | os padrões bank/gov/okta padrão são excluídos                                 |
| `customHosts`    | Hosts personalizados do Traffic Inspector (`inspector_custom_hosts`) | cada: `{ host, kind: "llm"\|"app"\|"custom", label? }`                        |
| `agentMappings`  | mapeamentos de modelos por agente (`agent_bridge_mappings`)          | `{ [agentId]: [{ source, target }] }` para cada agente que possui mapeamentos |

```jsonc
// GET /api/tools/agent-bridge/config
{
  "version": 1,
  "bypassPatterns": ["*.internal.example.com"],
  "customHosts": [{ "host": "api.example.com", "kind": "llm", "label": null }],
  "agentMappings": { "copilot": [{ "source": "gpt-4o", "target": "claude-sonnet-4.7" }] },
}
```

**Comportamento de importação** (`POST /api/tools/agent-bridge/config`): padrões de bypass e mapeamentos por agente** substituir atacado** ; Os hosts personalizados são adicionados** idempotentemente** (`INSERT OR IGNORE`). Um ficheiro que mapeia o mesmo modelo mais do que uma vez para um agente é recusado com `400` e nada é armazenado. A resposta informa quantos de cada foram aplicados:

```jsonc
{ "ok": true, "bypassPatterns": 1, "customHosts": 1, "agents": 1 }
```

O que é**NOT** na configuração: estado de execução do servidor, caminhos de certificado, estado DNS por agente, caminho CA upstream e configurações TPROXY — são estados host/runtime, não preferências portáteis.

---

## §4 Referência por agente

| #   | Agente             | Estatuto            | Hosts intercetados                                                 | O mapeamento do modelo aplica-se a                                          | Tipo de autenticação |
| --- | ------------------ | ------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------- | -------------------- |
| 1   | **Antigravity**    | Compatível com ✅   | `daily-cloudcode-pa.googleapis.com`, `cloudcode-pa.googleapis.com` | `:generateContent`, `:streamGenerateContent`                                | Firebase OAuth       |
| 2   | **Kiro (AWS)**     | Limitado (1)        | `api.anthropic.com`                                                | `/v1/messages`                                                              | AWS SigV4            |
| 3   | **GitHub Copilot** | Compatível com ✅   | `api.githubcopilot.com`, `copilot-proxy.githubusercontent.com`     | `/chat/completions`, `/responses`, `/v1/messages`                           | GitHub OAuth         |
| 4   | **OpenAI Codex**   | ✅ compatível (2)   | `chatgpt.com`                                                      | `/backend-api/codex/responses`, `/backend-api/codex/chat/completions`       | chave OpenAI         |
| 5   | **Cursor IDE**     | Capturar apenas (3) | `api2.cursor.sh`                                                   | —                                                                           | Cursor OAuth         |
| 6   | **Indústrias Zed** | Capturar apenas (4) | `api.zed.dev`                                                      | —                                                                           | Zed OAuth            |
| 7   | **Claude Code**    | ✅ compatível (1)   | `api.anthropic.com` (aceitar)                                      | `/v1/messages`                                                              | chave Anthropic      |
| 8   | **Código aberto**  | Compatível com ✅   | `opencode.ai`                                                      | `/chat/completions`, `/responses`, `/messages` sob `/zen/v1` e `/zen/go/v1` | chave API            |
| 9   | **Trae**           | 🔍 Investigando     | TBD — ver §8                                                       | —                                                                           | TBD                  |
| 10  | **GHE Copilot**    | ✅ compatível (5)   | os hosts da sua ligação GHE Copilot                                | mesmos caminhos que GitHub Copilot                                          | GitHub OAuth         |

A coluna de mapeamento foi verificada enviando cada caminho através do proxy com servidores falsos, e não com as próprias aplicações dos agentes.

1. Kiro e Claude Code partilham `api.anthropic.com`. Um pedido cujo `User-Agent` começa por `claude-cli/` ou `claude-code/` pertence a Claude Code; qualquer outro pedido para esse host pertence a Kiro. Embora o cartão Claude Code não tenha mapeamento com um destino, Claude Code utiliza os mapeamentos do cartão Kiro, pelo que a sua interrupção para Claude Code requer a limpeza de ambos os cartões. A própria [documentação da firewall](https://kiro.dev/docs/privacy-and-security/firewalls/) do Kiro não lista `api.anthropic.com`; lista `runtime.<region>.kiro.dev` e `q.<region>.amazonaws.com`, que AgentBridge não intercepta.
2. apenas solicitações HTTP. Codex tenta primeiro um WebSocket ; o proxy recusa `426` e Codex usa então HTTP para a sessão (ler na fonte do Codex 0.180.0). Um corpo zstd que se expande para além de 16 MiB não é mapeado.
3. O Cursor IDE conversa com `api2.cursor.sh` através do Connect/gRPC protobuf, que o proxy não lê.
4. O próprio fornecedor Zed do OmniRoute chama `cloud.zed.dev`, que AgentBridge não intercepta.
5. **Iniciar DNS** não adiciona estes hosts ao `/etc/hosts`, porque o agente não tem host fixo. Adicione você mesmo as entradas.

### Passos do assistente de configuração (por agente)

Cada cartão de agente possui um assistente de configuração de três passos:

1. **Verifique os pré-requisitos** Servidor — em execução? Certificado fidedigno? IDE instalado (detetado automaticamente)?
2. **Ativar DNS** — Adiciona entradas `/etc/hosts` (requer sudo). Mostra exatamente quais as linhas que serão adicionadas.
3. **Modelos de mapas** — Tabela de mapeamento de modelos opcional. Curingas aceites.

### Detecção de agente

Para os agentes 1 a 8, AgentBridge tenta detectar automaticamente a instalação IDE :

```ts
export async function detectAgent(agentId: AgentId): Promise<DetectionResult>;
// Returns: { installed: boolean, version?: string, path?: string }
```

A deteção utiliza caminhos específicos do sistema operativo e verificações binárias (por exemplo, `code --list-extensions | grep github.copilot` para Copilot, `~/.config/antigravity/` para Antigravity).

---

## §5 Segurança

### Regras rígidas aplicadas

| Regra                                 | Aplicação                                                                                         |
| ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **#12** `sanitizeErrorMessage`        | Todos os erros do manipulador são limpos antes da resposta ou entrada do buffer                   |
| **#13** Passagem de ambiente de shell | as edições `/etc/hosts` usam a opção `env` — sem interpolação de string de caminhos               |
| **#15 + #17** `isLocalOnlyPath()`     | `/api/tools/agent-bridge/` é LOCAL_ONLY + SPAWN_CAPABLE — loopback aplicado antes da autenticação |

### Lista de ignorados para hosts confidenciais

A lista de bypass garante que as instituições financeiras, os fornecedores OAuth/SSO e outros hosts confidenciais são** nunca desencriptado** . O seu tráfego TLS passa como um túnel TCP transparente. — OmniRoute nunca vê o texto simples.

Os padrões de desvio padrão incluem:

- `*.bank.*`, `*.gov.*` (financial/government)
- `*.okta.com`, `*.auth0.com`, `*.microsoft.com` (SSO/identity)
- `*.apple.com`, `*.icloud.com` (serviços do sistema Apple)

Os padrões de desvio adicionados pelo utilizador são armazenados na tabela `agent_bridge_bypass` e têm precedência sobre tudo.

### Mascaramento secreto

`maskSecrets()` de `src/mitm/maskSecrets.ts` é aplicado:

- Em cada corpo do pedido antes `TrafficBuffer.push()`
- Em cada cabeçalho antes de registar ou transmitir

Padrões: tokens de prefixo `sk-`/`ak-`/`pk-`, tokens `Bearer` e tokens genéricos ≥ 40 caracteres.

### Certificado CA upstream

Quando `AGENTBRIDGE_UPSTREAM_CA_CERT` está definido, o ficheiro é lido no arranque. Se o caminho existir, mas o ficheiro estiver ilegível, AgentBridge regista um erro claro e recusa-se a iniciar (evita falhas silenciosas TLS em ambientes empresariais).

### Limitações conhecidas

- **A porta 443 requer privilégio** : Em Linux, AgentBridge necessita `setcap 'cap_net_bind_service=+ep'` no binário do Node ou executado via `authbind`. O Assistente de configuração apresenta instruções específicas do sistema operativo.
- **reinicialização IDE necessária** : após o redireccionamento DNS, o IDE deve ser reiniciado para que a nova resolução do host entre em vigor.
- **Tokens OAuth codificados** : alguns agentes (Kiro, Antigravity) armazenam localmente tokens de atualização OAuth. São transparentes para AgentBridge — este vê o token do portador em cada pedido, que é mascarado antes do registo.
- **Os front-ends Electron precisam `NODE_EXTRA_CA_CERTS`** : IDEs cujo frontend é executado num tempo de execução Node/Electron empacotado ignora o armazenamento fiável OS/NSS e deve ser iniciado a partir de um shell com `NODE_EXTRA_CA_CERTS` definido (ver §3.2). Sintoma quando ausente: o backend IDE autentica (MITM mostra `200` s), mas o UI permanece desligado.
- **Antigravity 2.25.0 no macOS: o servidor de idioma não aceita a ponte CA** : num relatório sobre Antigravity 2.25.0 (#18016), o Go `language_server` falha com `x509: certificate signed by unknown authority` enquanto `security verify-cert` e `curl` aceitam o certificado de ponte na mesma máquina. O binário carrega uma lista de raízes Google incorporada e não tem um sinalizador para raízes personalizadas. As suas strings nomeiam um campo `ca_cert_path`, mas não foi encontrado nada que o defina. Nenhuma forma suportada de fazer com que esta construção aceite a ponte CA é conhecida, pelo que AgentBridge não pode intercetá-la. Outras versões Antigravity e de outras plataformas não foram verificadas.
- **Um mapeamento não pode ter como alvo um fornecedor que OmniRoute alcança no próprio host do agente** : por exemplo Codex mapeado para um modelo `codex/` (`chatgpt.com`), quando OmniRoute é executado na máquina cujo DNS é redireccionado. O próprio pedido de OmniRoute retorna ao proxy. Falha no certificado. Se OmniRoute foi iniciado com `NODE_EXTRA_CA_CERTS` a apontar para a ponte CA, o pedido passa ou repete-se sem fim quando o modelo solicitado por OmniRoute é também mapeado. Mapeie para um fornecedor noutro host.
- **Várias instalações do mesmo IDE são independentes** : uma instalação do sistema (por exemplo, `/usr/share/antigravity/antigravity`) e uma instalação "completa" local do utilizador (por exemplo, `~/AntigravityIDE_Full/antigravity-ide`) são processos separados com os seus próprios tempos de execução — cada um deve ser reiniciado com o CA injetado. Identifique qual deles está a ser executado pelo caminho binário antes de reiniciar.
- **A identidade é definida pelo prompt do sistema do agente, e não pelo modelo encaminhado** : quando remapeia o modelo de um agente para um fornecedor diferente, a resposta ainda reivindica a identidade nativa do agente (por exemplo, Antigravity responde "Sou alimentado por Gemini") porque o IDE injecta isso no prompt do sistema. Confirme o backend real em `call_logs` / `proxy_logs` (`provider`, `model`, `target_format`), não perguntando ao modelo quem é.

---

## §6 Resolução de problemas

### Conflito à porta 443

Se outro processo já estiver a escutar na porta 443 (servidor web, VPN, etc.):

```bash
lsof -i :443          # find the process
sudo fuser -k 443/tcp  # force-kill (use with care)
```

Ou mova o outro serviço para uma porta diferente. O próprio AgentBridge não se pode mover: o redireccionamento DNS envia os hosts do agente para `127.0.0.1`, mas mantém a porta de destino, pelo que o proxy precisa de escutar em 443. OmniRoute inicia sempre aí, e `MITM_LOCAL_PORT` não altera isso.

### Certificado não fidedigno

Se o IDE apresentar erros TLS após iniciar AgentBridge:

1. Verifique se o certificado foi instalado: `security find-certificate -c "OmniRoute AgentBridge"` (macOS) ou `certutil -L -d sql:$HOME/.pki/nssdb` (Linux/NSS)
2. Algumas aplicações mantêm o seu próprio armazenamento fiável (Firefox, Chrome no Linux). Execute novamente "Trust Cert" e verifique o armazenamento de certificados NSS/Firefox-specific.
3. Reinicie o IDE depois de confiar nas sessões TLS em curso — que utilizam o antigo estado de confiança.

### IDE desligado/"erro de ligação" apesar de um CA fiável

Sintoma: após redirecionar DNS e confiar no CA, um IDE baseado em Electron (por exemplo, Antigravity) é aberto** desconectado** ou mostra um erro authentication/connection, mas o log MITM mostra as chamadas bootstrap (`loadCodeAssist`, `fetchAvailableModels`,…) a devolver `200`.

Causa: o IDE** O tempo de execução Node/Electron incluído ignora o armazenamento fiável OS** . O back-end nativo (um servidor de linguagem Go) confia no OS CA e autentica, mas o front-end Electron não — pelo que o UI acredita que está offline.

Se o registo do servidor de idioma (`~/Library/Logs/Antigravity/language_server.log` on macOS) mostrar `x509: certificate signed by unknown authority`, o próprio back-end rejeitará o CA e a correção abaixo não se aplicará. Consulte Limitações conhecidas no §5.

Correção (ambos os passos): exportar `NODE_EXTRA_CA_CERTS=<ca.crt>`** e reinicie o IDE desse shell** , e não no ícone do ambiente de trabalho. Saia totalmente do IDE primeiro O bloqueio singleton do — Electron significa que uma segunda inicialização apenas concentra o processo existente e o novo ambiente é ignorado. Ver §3.2. Isto reflete um relatório upstream aberto em que um agente autónomo trabalha através de um MITM, mas a variante IDE falha na mesma configuração.

### DNS não propagado

Verifique se o `/etc/hosts` foi atualizado:

```bash
grep "omniroute\|127.0.0.1.*github\|127.0.0.1.*cursor" /etc/hosts
```

Limpe a cache DNS :

```bash
# macOS
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
# Linux (systemd-resolved)
sudo systemctl restart systemd-resolved
# Windows
ipconfig /flushdns
```

### IDE não detectado

A deteção automática utiliza caminhos de instalação comuns. Se a deteção falhar, mas o IDE estiver instalado:

- Verifique se o binário IDE está num local não padrão
- O assistente de configuração ainda funciona. Falha na deteção — apenas significa que o emblema não mostrará o caminho de instalação

### Erros do manipulador (falha na pesquisa upstream)

Se AgentBridge intercetar, mas todas as solicitações falharem:

1. Verifique se pelo menos um fornecedor está ligado em `/dashboard/providers`
2. Verifique os logs do servidor OmniRoute : `APP_LOG_LEVEL=debug` em `.env`
3. Verifique `OMNIROUTE_BASE_URL` aponta para o endpoint correto do router (padrão: `http://127.0.0.1:20128`)

---

## §7 referência API

Todas as rotas são `LOCAL_ONLY` (apenas loopback, aplicadas antes da autenticação) e `SPAWN_CAPABLE`. Ver `src/server/authz/routeGuard.ts`.

Caminho base: `/api/tools/agent-bridge/`

| Método              | Percurso                                       | Descrição                                                                                                                          |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| GET                 | `/api/tools/agent-bridge/state`                | Estado global do servidor + por agente detection/status                                                                            |
| GET                 | `/api/tools/agent-bridge/agents`               | Listar agentes registados (id, nome, hosts, viabilidade, estado)                                                                   |
| GET                 | `/api/tools/agent-bridge/agents/{id}`          | Estado de um agente (configuração de destino + deteção + estado armazenado)                                                        |
| PATCH               | `/api/tools/agent-bridge/agents/{id}`          | Atualizar `setup_completed` para agente                                                                                            |
| GET                 | `/api/tools/agent-bridge/agents/{id}/detect`   | Execute a investigação de deteção para o agente (`installed`, `version?`, `path?`)                                                 |
| POST                | `/api/tools/agent-bridge/agents/{id}/dns`      | Enable/disable DNS para agente (`{enabled: boolean}`)                                                                              |
| GET                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Mapeamentos de modelo para agente                                                                                                  |
| PUT                 | `/api/tools/agent-bridge/agents/{id}/mappings` | Substituir os mapeamentos de modelo                                                                                                |
| POST                | `/api/tools/agent-bridge/agents/{id}/reset`    | Restaurar padrão: desfalsificar DNS deste agente, limpar os seus mapeamentos, repor o seu estado (ver §3.6)                        |
| POST                | `/api/tools/agent-bridge/server`               | servidor Start/stop/restart (`action: "start"\|"stop"\|"restart"\|"trust-cert"\|"regenerate-cert"`)                                |
| GET                 | `/api/tools/agent-bridge/cert`                 | Estado do certificado (`exists`, `trusted`, `path`)                                                                                |
| POST                | `/api/tools/agent-bridge/cert`                 | Confie (instale) o MITM root CA                                                                                                    |
| DELETE              | `/api/tools/agent-bridge/cert`                 | Não confie (remova) a raiz MITM CA — idempotente (ver §3.6)                                                                        |
| POST                | `/api/tools/agent-bridge/cert/regenerate`      | Gere novamente o certificado ativo sem alterar o modelo do certificado (folha herdada ou rotação da CA raiz — ver §3.1)            |
| GET                 | `/api/tools/agent-bridge/cert/download`        | Transmitir o certificado PEM ativo para download (`ca.crt` no modelo root-CA, `server.crt` numa instalação legacy-leaf)            |
| GET                 | `/api/tools/agent-bridge/bypass`               | Listar padrões de desvio (`default` + `user`)                                                                                      |
| PUT / POST          | `/api/tools/agent-bridge/bypass`               | Substituir padrões de desvio definidos pelo utilizador no comércio grossista; o servidor lê-os quando inicia                       |
| DELETE              | `/api/tools/agent-bridge/bypass?pattern=...`   | Remover um único padrão de desvio definido pelo utilizador                                                                         |
| GET                 | `/api/tools/agent-bridge/diagnose`             | Autoteste do pipeline de captura (ver §3.6)                                                                                        |
| POST                | `/api/tools/agent-bridge/repair`               | Anular o estado órfão do sistema MITM (ver §3.6)                                                                                   |
| GET                 | `/api/tools/agent-bridge/config`               | Exportar configuração portátil JSON (ver §3.7)                                                                                     |
| POST                | `/api/tools/agent-bridge/config`               | Importar configuração portátil JSON (ver §3.7)                                                                                     |
| GET                 | `/api/tools/agent-bridge/upstream-ca`          | Obter o caminho CA upstream configurado                                                                                            |
| POST                | `/api/tools/agent-bridge/upstream-ca`          | Validar + persistir caminho CA upstream                                                                                            |
| POST                | `/api/tools/agent-bridge/upstream-ca/test`     | Apenas a validação (simulação) de um caminho CA upstream — não persiste                                                            |
| GET / POST / DELETE | `/api/tools/agent-bridge/tproxy`               | TPROXY modo de captura de desencriptação transparente — ver `docs/security/MITM-TPROXY-DECRYPT.md` (git; não compilado em `/docs`) |

Esquemas completos OpenAPI : `docs/openapi.yaml` → tag `AgentBridge`.

---

## §8 Roteiro

### Investigação de Trae

O Trae é um assistente de codificação AI relativamente novo. Antes de implementar um manipulador:

1. Identifique o binary/extension nos mercados VS Code/ JetBrains ou como uma aplicação independente
2. Capte tráfego com mitmproxy para descobrir hosts API e formatos de endpoint
3. Determinar mecanismo de autenticação
4. Avalie go/no-go com base na capacidade de descoberta TOS e API

Até que a investigação esteja concluída, o cartão Trae no painel mostra um emblema "Investigating" com um link "Relatar viabilidade". O stub do manipulador em `src/mitm/handlers/trae.ts` gera um erro `Not yet implemented` estruturado.

### Agentes de backlog (MITM requer — sem suporte URL de base personalizada)

As ferramentas seguintes não suportam URLs base personalizado nas suas versões atuais, tornando MITM o único caminho de interceção. A avaliação de viabilidade está pendente:

- **Windsurf** (Codeium/Cognition)
- **Amplificador** (Fonte gráfica)
- **Amazon Q / Kiro CLI** (AWS Bedrock — separado de Kiro IDE)
- **Cowork** (Anthropic desktop )

Nota: GitHub Copilot CLI ≥ v1.0.19 suporta `COPILOT_PROVIDER_BASE_URL` —, utilize a configuração direta em vez de MITM para esta ferramenta.
