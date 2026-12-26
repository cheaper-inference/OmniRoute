# OmniRoute Plugin SDK (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/PLUGIN_SDK.md) · 🇪🇹 [am](../../../am/docs/frameworks/PLUGIN_SDK.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/PLUGIN_SDK.md) · 🇦🇿 [az](../../../az/docs/frameworks/PLUGIN_SDK.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/PLUGIN_SDK.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/PLUGIN_SDK.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/PLUGIN_SDK.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/PLUGIN_SDK.md) · 🇩🇰 [da](../../../da/docs/frameworks/PLUGIN_SDK.md) · 🇩🇪 [de](../../../de/docs/frameworks/PLUGIN_SDK.md) · 🇬🇷 [el](../../../el/docs/frameworks/PLUGIN_SDK.md) · 🇪🇸 [es](../../../es/docs/frameworks/PLUGIN_SDK.md) · 🇪🇪 [et](../../../et/docs/frameworks/PLUGIN_SDK.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/PLUGIN_SDK.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/PLUGIN_SDK.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/PLUGIN_SDK.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/PLUGIN_SDK.md) · 🇮🇱 [he](../../../he/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/PLUGIN_SDK.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/PLUGIN_SDK.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/PLUGIN_SDK.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/PLUGIN_SDK.md) · 🇮🇩 [id](../../../id/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/PLUGIN_SDK.md) · 🇮🇹 [it](../../../it/docs/frameworks/PLUGIN_SDK.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/PLUGIN_SDK.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/PLUGIN_SDK.md) · 🇰🇭 [km](../../../km/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/PLUGIN_SDK.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/PLUGIN_SDK.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/PLUGIN_SDK.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/PLUGIN_SDK.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/PLUGIN_SDK.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/PLUGIN_SDK.md) · 🇲🇲 [my](../../../my/docs/frameworks/PLUGIN_SDK.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/PLUGIN_SDK.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/PLUGIN_SDK.md) · 🇳🇴 [no](../../../no/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [or](../../../or/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/PLUGIN_SDK.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/PLUGIN_SDK.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/PLUGIN_SDK.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/PLUGIN_SDK.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/PLUGIN_SDK.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/PLUGIN_SDK.md) · 🇱🇰 [si](../../../si/docs/frameworks/PLUGIN_SDK.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/PLUGIN_SDK.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/PLUGIN_SDK.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/PLUGIN_SDK.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/PLUGIN_SDK.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/PLUGIN_SDK.md) · 🇮🇳 [te](../../../te/docs/frameworks/PLUGIN_SDK.md) · 🇹🇭 [th](../../../th/docs/frameworks/PLUGIN_SDK.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/PLUGIN_SDK.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/PLUGIN_SDK.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/PLUGIN_SDK.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/PLUGIN_SDK.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/PLUGIN_SDK.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/PLUGIN_SDK.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/PLUGIN_SDK.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/PLUGIN_SDK.md)

---

## Início rápido

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "my-plugin",
  priority: 50,
  onRequest: async (ctx) => {
    console.log(`Request ${ctx.requestId} for ${ctx.model}`);
  },
  onResponse: async (ctx, response) => {
    console.log(`Response for ${ctx.requestId}`);
    return response;
  },
  onError: async (ctx, error) => {
    console.error(`Error: ${error.message}`);
  },
});
```

## Referência API

### `definePlugin(def: PluginDefinition): Plugin`

Função de fábrica que cria um objeto Plugin com padrões.

**Parâmetros:**

- `name` (string, obrigatório) — Nome do plug-in no kebab-case
- `priority` (número, opcional, padrão: 100) — Lower é executado primeiro
- `enabled` (booleano, opcional, padrão: verdadeiro) — Iniciar ativado?
- `onRequest` (função, opcional) — É executado antes do manipulador de chat
- `onResponse` (função, opcional) — É executado após o manipulador de bate-papo
- `onError` (função, opcional) — É executado em caso de erro do manipulador

### `blockRequest(response?): BlockingHookResult`

Bloqueie a solicitação e, opcionalmente, retorne uma resposta personalizada.

```ts
onRequest: (ctx) => {
  if (!ctx.headers?.["x-client-team"]) {
    return blockRequest({ error: "Missing x-client-team header", status: 400 });
  }
};
```

### `modifyBody(body): PluginResult`

Modifique o corpo da solicitação antes que ela chegue ao provedor.

```ts
onRequest: (ctx) => {
  return modifyBody({ ...ctx.body, temperature: 0.7 });
};
```

Um resultado de gancho é um patch com escopo fixo. `stream` sempre mantém o valor com o qual a solicitação foi admitida, portanto, um gancho não pode alternar uma chamada entre streaming e não streaming. Um gancho que altera `model` é verificado novamente em relação às regras do modelo da chave API : um modelo que a chave pode usar é aplicado e um modelo que a chave não pode usar bloqueia a solicitação com o rotulado 403 `plugin_block` (a linha de log `plugin_body_patch_denied` o registra). Uma solicitação sem chave API ou uma chave sem regra de modelo não é restrita. Mensagens e campos de amostragem ainda podem ser alterados.

### `addMetadata(metadata): PluginResult`

Anexe metadados ao contexto da solicitação.

```ts
onRequest: (ctx) => {
  return addMetadata({ source: "my-plugin", version: "1.0.0" });
};
```

## Contexto do plug-in (`PluginContext`)

| Campo        | Tipo                      | Descrição                              |
| ------------ | ------------------------- | -------------------------------------- |
| `requestId`  | `string`                  | Identificador de solicitação exclusivo |
| `model`      | `string`                  | Nome do modelo solicitado              |
| `provider`   | `string`                  | Provedor de destino ID                 |
| `body`       | `Record<string, unknown>` | Solicitar corpo                        |
| `headers`    | `Record<string, string>`  | Solicitar cabeçalhos (ver nota)        |
| `metadata`   | `Record<string, unknown>` | Metadados mutáveis                     |
| `timestamp`  | `number`                  | Solicitar carimbo de data/hora         |
| `apiKeyInfo` | `object` (opcional)       | Metadados da chave API (ver nota)      |

O contexto nunca carrega as credenciais do cliente: os cabeçalhos `authorization`, `x-api-key`, `proxy-authorization` e `cookie` são removidos (qualquer caixa) e `apiKeyInfo` mantém os metadados da chave (como `id`, `name` e `scopes`), mas não o valor da chave ou sua impressão digital (`redactPluginContext()` em `src/lib/plugins/hooks.ts`). Isso se aplica a `onRequest`, `onResponse` e `onError`.

## Manifesto (`plugin.json`)

```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "description": "A sample plugin",
  "author": "your-name",
  "main": "index.js",
  "hooks": {
    "onRequest": { "enabled": true, "priority": 50 },
    "onResponse": true,
    "onError": false
  },
  "requires": {
    "permissions": ["network", "file-read"]
  },
  "enabledByDefault": false,
  "configSchema": {
    "apiKey": {
      "type": "string",
      "description": "API key for external service"
    },
    "maxRetries": { "type": "number", "min": 1, "max": 10, "default": 3 },
    "debug": { "type": "boolean", "default": false },
    "mode": { "type": "string", "enum": ["fast", "slow"], "default": "fast" }
  }
}
```

### Prioridade dos hooks

Os hooks podem ser configurados com prioridade (menor = executado primeiro):

```json
{
  "hooks": {
    "onRequest": { "enabled": true, "priority": 10 },
    "onResponse": { "enabled": true, "priority": 100 }
  }
}
```

Ou como valores booleanos simples (prioridade padrão 100):

```json
{
  "hooks": {
    "onRequest": true,
    "onResponse": true
  }
}
```

## Sistema de permissão

Por padrão, os plug-ins são** não em sandbox** . Cada plug-in ativo é executado como um processo filho Node.js comum e separado (`loadPlugin()` em `src/lib/plugins/loader.ts`) sob o mesmo usuário do sistema operacional que OmniRoute, sem contexto VM e sem sinalizadores de permissão Node.js. O código do plug-in pode usar `node:fs`, `node:child_process`, `fetch` e todos os outros Node.js API: ele pode ler e gravar qualquer arquivo que o usuário OmniRoute puder (incluindo o diretório de dados), executar programas e acessar a rede.

O `requires.permissions` do manifesto aceita `network`, `file-read`, `file-write`, `env` e `exec`. Com as configurações padrão, apenas `env` tem efeito em tempo de execução.

### Modelo de permissão de aceitação (`PLUGIN_PERMISSION_MODEL_ENABLED`)

O sinalizador de recurso `PLUGIN_PERMISSION_MODEL_ENABLED` (categoria `security`,** desativado por padrão** ) inicia cada processo de plugin com o [modelo de permissão Node.js](https://nodejs.org/api/permissions.html) (`--permission`, aceito por todas as linhas Node.js suportadas: 22.22 +, 24 e 26). Os sinalizadores são construídos a partir do manifesto por `buildPermissionModelArgs()` em `src/lib/plugins/permissionModel.ts`. A flag é lida quando um plugin é ativado, portanto se aplica a plugins ativados após a alteração; desative e ative um plugin em execução para aplicá-lo.

O diretório de dados do plugin é `plugin-data/<plugin-name>` próximo à raiz do plugin (`~/.omniroute/plugin-data/<plugin-name>` por padrão, `getPluginDataDir()`). Com a flag ativada, seu caminho é passado para o plugin como `PLUGIN_DATA_DIR`.

| Permissão    | Sinalizador desativado (padrão)                                                                                                                                                                                                | Bandeira ativada                                                                                                                                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| (nenhum)     | Privilégios totais do usuário OmniRoute.                                                                                                                                                                                       | O arquivo é lido apenas dentro do diretório do plugin. Nenhuma gravação de arquivo, nenhum processo filho, nenhum thread de trabalho, nenhum complemento nativo, nenhum WASI.                                                                                                                 |
| `env`        | O processo do plugin também recebe `PORT`, `HOSTNAME`, `TZ` e `TMPDIR`. Sem ele, recebe apenas `PATH`, `HOME`, `USER`, `LANG`, `LC_ALL`, `NODE_ENV`, `PLUGIN_ENTRY` e `PLUGIN_NAME` (mais `SystemRoot` e `windir` em Windows). | O mesmo que com a bandeira desligada.                                                                                                                                                                                                                                                         |
| `file-read`  | Nenhum (apenas declaração).                                                                                                                                                                                                    | O diretório de dados do plugin também se torna legível (é criado se estiver faltando).                                                                                                                                                                                                        |
| `file-write` | Nenhum (apenas declaração).                                                                                                                                                                                                    | O diretório de dados do plugin torna-se legível e gravável (`--allow-fs-write`). Nada mais é gravável.                                                                                                                                                                                        |
| `exec`       | Nenhum (apenas declaração).                                                                                                                                                                                                    | Processos filhos são permitidos (`--allow-child-process`). Node.js passa os sinalizadores de permissão para processos filhos Node.js por meio de `NODE_OPTIONS`, mas qualquer outro programa é executado sem restrições, então `exec` efetivamente aumenta os limites do sistema de arquivos. |
| `network`    | Nenhum (apenas declaração).                                                                                                                                                                                                    | Nenhum. O modelo de permissão Node.js não restringe o acesso de saída à rede, portanto `network` permanece uma declaração e nunca é aplicado.                                                                                                                                                 |

Ativar o sinalizador interrompe plug-ins que leem arquivos fora de seu próprio diretório (por exemplo, um módulo resolvido a partir de um pai `node_modules`), escrevem em qualquer lugar, exceto seu diretório de dados, ou geram processos sem declarar `exec`. Mesmo com a flag no plugin mantém o acesso à rede e roda como usuário OmniRoute, portanto instale apenas plugins cuja fonte você confia.

## Esquema de configuração

Defina configurações configuráveis em `configSchema`:

```json
{
  "configSchema": {
    "apiKey": { "type": "string", "description": "External API key" },
    "maxRetries": { "type": "number", "min": 1, "max": 10, "default": 3 },
    "debug": { "type": "boolean", "default": false },
    "mode": { "type": "string", "enum": ["fast", "slow"], "default": "fast" }
  }
}
```

Tipos de campo: `string`, `number`, `boolean`, `select`

Opções de campo: `default`, `min`, `max`, `enum`, `description`

Os valores de configuração são mantidos no banco de dados e acessíveis por meio da página de configuração do painel.

Um plugin instalado em disco recebe sua própria configuração como `ctx.config` em cada gancho: os padrões `configSchema` substituídos pelos valores salvos, lidos no momento da chamada. `onResponse` é chamado de `(ctx, response)` e `onError` de `(ctx, error)`, com `error` reduzido a `{ name, message }`; ambos os valores também estão disponíveis como `ctx.response` e `ctx.error`.

O que `onRequest` grava em `ctx.metadata`, retornado ou não, é visível para `onResponse` e `onError` da mesma solicitação do cliente, incluindo uma tentativa de failover que ignora `onRequest`. O evento de conclusão de fluxo não carrega metadados: correlacione-os por `requestId`.

## Eventos Integrados

| Evento            | Quando                                               | Payload                       |
| ----------------- | ---------------------------------------------------- | ----------------------------- |
| `onRequest`       | Antes do manipulador de chat                         | Contexto da requisição        |
| `onResponse`      | Após o manipulador de chat                           | Dados da resposta             |
| `onError`         | Em caso de erro no manipulador                       | Objeto de erro                |
| `onModelSelect`   | Modelo selecionado para roteamento                   | Informações do modelo         |
| `onComboResolve`  | Roteamento combinado resolvido                       | Destinos da combinação        |
| `onRateLimit`     | Limite de taxa atingido                              | Informações do limite         |
| `onQuotaExhaust`  | Cota esgotada                                        | Informações da cota           |
| `onProviderError` | Provedor retornou um erro                            | Detalhes do erro              |
| `onStreamStart`   | Fluxo SSE iniciado                                   | Informações do fluxo          |
| `onStreamEnd`     | Fluxo SSE encerrado                                  | Estatísticas do fluxo         |
| `onInstall`       | Plugin instalado                                     | `{ name, version, manifest }` |
| `onActivate`      | Plugin ativado                                       | `{ name, version, manifest }` |
| `onDeactivate`    | Plugin desativado                                    | `{ name, version, manifest }` |
| `onUninstall`     | Plugin desinstalado (antes da exclusão dos arquivos) | `{ name, version, manifest }` |

## Exemplos

### Registrador de solicitações

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "request-logger",
  onRequest: async (ctx) => {
    console.log(`[${new Date().toISOString()}] ${ctx.method} ${ctx.model} -> ${ctx.provider}`);
  },
});
```

### Limitador de taxa

```ts
import { definePlugin, blockRequest } from "omniroute/plugins/sdk";

const requests = new Map<string, number[]>();

export default definePlugin({
  name: "rate-limiter",
  priority: 10,
  onRequest: async (ctx) => {
    const key = ctx.apiKeyInfo?.id || "anonymous";
    const now = Date.now();
    const window = 60000; // 1 minute
    const maxRequests = 100;

    const timestamps = (requests.get(key) || []).filter((t) => t > now - window);
    timestamps.push(now);
    requests.set(key, timestamps);

    if (timestamps.length > maxRequests) {
      return blockRequest({ error: "Rate limit exceeded", status: 429 });
    }
  },
});
```

### Transformador de resposta

```ts
import { definePlugin } from "omniroute/plugins/sdk";

export default definePlugin({
  name: "response-transformer",
  onResponse: async (ctx, response) => {
    if (response.choices) {
      response.choices = response.choices.map((c: any) => ({
        ...c,
        message: { ...c.message, content: c.message.content.trim() },
      }));
    }
    return response;
  },
});
```
