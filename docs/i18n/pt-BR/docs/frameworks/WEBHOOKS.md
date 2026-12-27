# Webhooks (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Fonte da verdade:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute pode disparar webhooks HTTP em eventos de plataforma. Use-os para integração com Slack, PagerDuty, Datadog, serviços de alerta interno ou qualquer receptor HTTP.

O despachante assina cada entrega com HMAC-SHA256, tenta novamente em caso de falhas transitórias, rastreia a integridade da entrega por webhook e desativa automaticamente os endpoints que continuam falhando.

## Eventos Suportados

O tipo `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) define os eventos suportados:

| Evento                    | Incendeia quando                                                                                                              |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Uma solicitação com proxy foi concluída com sucesso                                                                           |
| `request.failed`          | Uma solicitação com proxy falha depois de tudo retries/fallback                                                               |
| `quota.exceeded`          | Uma chave API ultrapassa um limite budget/quota                                                                               |
| `proxy.set_aside`         | Um membro do proxy pool é anulado após repetidas recusas (somente transição)                                                  |
| `proxy.pool.exhausted`    | Cada membro de um escopo de pool de proxy é reservado                                                                         |
| `provider.reset_redeemed` | A aplicação automática de redefinições bancárias resgatou um crédito de redefinição ou a redefinição da sessão semanal Claude |
| `provider.exhausted`      | Cada conta de um provedor está esfriando (no máximo uma vez por provedor a cada 10 minutos)                                   |
| `connection.auth_failed`  | Uma conta falhou na autenticação ou precisa de nova autenticação (requer assinatura explícita)                                |
| `token.refresh_failed`    | Uma atualização de token OAuth falha para uma conexão de provedor (requer assinatura explícita)                               |
| `test.ping`               | Evento sintético usado pelo endpoint de teste                                                                                 |

As assinaturas aceitam `"*"` para eventos padrão. Adicione `"token.refresh_failed"` explicitamente para receber alertas de atualização OAuth, inclusive ao se inscrever no `"*"`. Os alertas de atualização carregam o provedor, a conexão ID e a classificação `refresh_failed` fixa. Credenciais e detalhes de erro upstream são excluídos.

> Observação: o despachante API está conectado, mas os locais de chamada de produção para alguns dos eventos não `test.ping` ainda estão chegando. Verifique `grep dispatchEvent` para ver quais caminhos atualmente invocam o despachante em sua versão.

### `connection.auth_failed`

Nomeia a única conta (conexão) de um pool de provedores que falhou na autenticação, para que um operador saiba sobre um login revogado enquanto o roteador continua atendendo clientes de outras contas. Duas fontes enviam:

- `stage: "request"`: uma solicitação ao vivo obteve um veredicto de autenticação 401/403 para esta conta e o roteador seguiu em frente. No máximo uma vez por conta a cada 10 minutos. Uma solicitação cujo token foi atualizado a tempo e cuja nova tentativa foi bem-sucedida não envia nada.
- `needsReauth: true`: o status da conta mudou para `expired` (um token de atualização rejeitado, um token de atualização ausente, um login revogado). Enviado uma vez por episódio, nunca desduplicado; `stage` é `"request"` quando uma solicitação ativa estacionou a conta e `"refresh"` para atualizações em segundo plano e verificações de integridade. Um provedor aposentado não é relatado.

```json
{
  "provider": "codex",
  "connectionId": "conn-a",
  "account": "ali*******@*******com",
  "stage": "refresh",
  "status": null,
  "code": "refresh_token_reused",
  "needsReauth": true
}
```

`account` é o nome de exibição da conexão ou seu e-mail mascarado. `code` é um código de máquina curto (um código de erro upstream ou classe de erro de OmniRoute); o texto livre é eliminado. A carga nunca carrega tokens, tokens de atualização ou corpos de resposta upstream.

Assim como `token.refresh_failed`, este evento não é coberto por uma assinatura `*` : um webhook o recebe somente quando sua lista de eventos nomeia `connection.auth_failed`.

## Arquitetura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

O trabalhador inicia com o servidor Node.js e retoma as entregas pendentes após a reinicialização. Cada entrega na fila carrega o mesmo `X-Webhook-Id` em todas as tentativas. Uma reinicialização após o receptor aceitar a solicitação e antes de SQLite registrar o resultado pode causar uma duplicata. Os receptores podem usar o ID para desduplicar.

## Assinatura HMAC

Quando um webhook tem um `secret`, o OmniRoute assina o corpo JSON e envia:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <evento>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<HMAC-SHA256(secret, corpo) em hexadecimal>
```

> Os nomes dos cabeçalhos usam o prefixo `X-Webhook-*` (não `X-OmniRoute-*`). O valor da assinatura
> é `sha256=<hex>` — verifique o prefixo completo.

Se `createWebhook` for chamado sem um secret, o módulo do banco de dados gerará um
(`whsec_<48 hex>`) para que todos os webhooks sejam assinados por padrão.

### Verificação no receptor

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Sempre faça a verificação em relação ao corpo **bruto** da solicitação, antes de qualquer processamento de JSON.

## Política de novas tentativas e falhas

As entregas em fila usam a seguinte política:

- Tempo limite de 10 segundos por tentativa (`AbortController`).
- HTTP 2xx conta como sucesso.
- HTTP 4xx e destinos bloqueados falham sem tentar novamente. Os redirecionamentos são verificados pelo guarda URL de saída em cada salto.
- HTTP 5xx e erros de rede são repetidos com espera exponencial: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Após quatro tentativas, a entrega é registrada como falhada.
- Cada entrega atualiza `last_triggered_at`, `last_status` e redefine ou incrementa `failure_count`.
- Um webhook com `failure_count >= 10` é automaticamente desativado.

## Banco de dados

Tabela `webhooks` (migração `011_webhooks.sql`):

| Coluna              | Tipo    | Notas                                                      |
| ------------------- | ------- | ---------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                       |
| `url`               | TEXT    | Destino URL                                                |
| `events`            | TEXT    | matriz JSON ; `["*"]` padrão                               |
| `secret`            | TEXT    | segredo HMAC (gerado automaticamente se não for fornecido) |
| `enabled`           | INT     | 0/1; o padrão é 1                                          |
| `description`       | TEXT    | Etiqueta humana opcional                                   |
| `created_at`        | TEXT    | `datetime('now')`                                          |
| `last_triggered_at` | TEXT    | Atualizado em cada tentativa de entrega                    |
| `last_status`       | INT     | status HTTP da última tentativa (rede 0 = )                |
| `failure_count`     | INT     | Redefine para 0 em caso de sucesso, + 1 em caso de falha   |

O histórico de entrega é persistido na tabela `webhook_deliveries` dedicada (migração `069_webhook_deliveries.sql`) quando uma entrega atinge um resultado final, além dos contadores agregados na linha `webhooks`. A tabela `webhook_delivery_queue` armazena cargas pendentes, contagens de tentativas e agendamentos de novas tentativas até a conclusão. Metadados de tipo (Slack / Discord / Telegram / transformadores de carga útil personalizados) foram adicionados por `070_webhooks_kind_metadata.sql`.

## REST API

Todos os endpoints requerem autenticação de gerenciamento (`requireManagementAuth`).

| Ponto final                     | Método | Descrição                                     |
| ------------------------------- | ------ | --------------------------------------------- |
| `/api/webhooks`                 | GET    | Listar webhooks (segredos mascarados)         |
| `/api/webhooks`                 | POST   | Criar webhook                                 |
| `/api/webhooks/[id]`            | GET    | Detalhe do webhook (segredo completo)         |
| `/api/webhooks/[id]`            | PUT    | Atualizar campos                              |
| `/api/webhooks/[id]`            | DELETE | Remover                                       |
| `/api/webhooks/[id]/test`       | POST   | Dispare um `test.ping` (sem novas tentativas) |
| `/api/webhooks/[id]/deliveries` | GET    | Tentativas recentes de entrega de um webhook  |
| `/api/webhooks/validate-url`    | POST   | Validação URL pré-voo (SSRF guard)            |

`GET /api/webhooks` mascara o segredo do `<first 10 chars>...` para evitar vazamento nas páginas de listagem. Use o `[id]` GET quando realmente precisar do segredo.

### Criar webhook

```bash
curl -X POST http://localhost:20128/api/webhooks \
  -H "Cookie: auth_token=..." \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://hooks.slack.com/services/...",
    "secret": "whsec_my_shared_secret",
    "events": ["quota.exceeded", "request.failed"],
    "description": "Slack alerts"
  }'
```

Se `secret` for omitido, o servidor gera um segredo `whsec_<hex>` e o retorna na resposta.

### Testar webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Retorna `{ delivered, status, error }`. Nenhuma nova tentativa é feita, — é útil para validar rapidamente se o receptor aceita a carga útil e a assinatura.

## Painel

A página do painel em `/dashboard/webhooks` (consulte
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) oferece:

- Criação/edição de webhooks com um seletor de eventos
- Indicador de status (ativo / inativo / com erro) baseado em `enabled`,
  `failure_count` e `last_status`
- Entrega de teste com um clique
- Alternância manual entre ativado/desativado

## Exemplos de carga útil

### solicitação.concluída

```json
{
  "event": "request.completed",
  "timestamp": "2026-05-13T20:30:00.123Z",
  "data": {
    "trace_id": "...",
    "api_key_id": "...",
    "provider": "openai",
    "model": "gpt-5",
    "status": 200,
    "tokens_in": 142,
    "tokens_out": 350,
    "cost_usd": 0.0042
  }
}
```

### teste.ping

```json
{
  "event": "test.ping",
  "timestamp": "2026-05-13T20:32:00.000Z",
  "data": {
    "message": "Test webhook delivery from OmniRoute",
    "webhookId": "<uuid>"
  }
}
```

Os formatos de campo para eventos não-`test.ping` são definidos pelos locais de chamada que os emitem; trate o objeto `data` como compatível com versões futuras (adicione campos, não dependa de ausência).

## Práticas recomendadas

- **Verifique a assinatura em cada entrega** usando o corpo bruto — isso impede
  POSTs falsificados por qualquer pessoa que descubra a URL do seu webhook.
- **Responda com 2xx em até ~5 segundos** — o dispatcher atinge o tempo limite após 10 s. Receptores
  lentos consumirão novas tentativas e aumentarão `failure_count`.
- **Torne os manipuladores idempotentes** — novas tentativas e a semântica de entrega pelo menos uma vez
  significam que duplicatas são possíveis.
- **Assine apenas o necessário** — liste somente os eventos que você realmente consome; `"*"` adicionará
  custos a receptores que você não controla.
- **Monitore `failure_count`** — os endpoints são desativados automaticamente após 10 falhas
  consecutivas; redefina-o chamando `PUT /api/webhooks/[id]` com `enabled: true`
  após corrigir o receptor.
- **Alterne os segredos periodicamente** — envie um novo `secret` via `PUT`, implante o novo valor
  no receptor e confirme por meio do endpoint de teste.

## Consulte também

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — superfície completa da API de gerenciamento
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semântica de circuit breaker / cooldown
  por trás das falhas de provedores expostas por meio de `request.failed`
- Código-fonte: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
