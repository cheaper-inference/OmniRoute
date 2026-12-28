# Webhooks (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/WEBHOOKS.md) · 🇪🇹 [am](../../../am/docs/frameworks/WEBHOOKS.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/WEBHOOKS.md) · 🇦🇿 [az](../../../az/docs/frameworks/WEBHOOKS.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/WEBHOOKS.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/WEBHOOKS.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/WEBHOOKS.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/WEBHOOKS.md) · 🇩🇰 [da](../../../da/docs/frameworks/WEBHOOKS.md) · 🇩🇪 [de](../../../de/docs/frameworks/WEBHOOKS.md) · 🇬🇷 [el](../../../el/docs/frameworks/WEBHOOKS.md) · 🇪🇸 [es](../../../es/docs/frameworks/WEBHOOKS.md) · 🇪🇪 [et](../../../et/docs/frameworks/WEBHOOKS.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/WEBHOOKS.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/WEBHOOKS.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/WEBHOOKS.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/WEBHOOKS.md) · 🇮🇱 [he](../../../he/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/WEBHOOKS.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/WEBHOOKS.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/WEBHOOKS.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/WEBHOOKS.md) · 🇮🇩 [id](../../../id/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/WEBHOOKS.md) · 🇮🇹 [it](../../../it/docs/frameworks/WEBHOOKS.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/WEBHOOKS.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/WEBHOOKS.md) · 🇰🇭 [km](../../../km/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/WEBHOOKS.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/WEBHOOKS.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/WEBHOOKS.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/WEBHOOKS.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/WEBHOOKS.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/WEBHOOKS.md) · 🇲🇲 [my](../../../my/docs/frameworks/WEBHOOKS.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/WEBHOOKS.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/WEBHOOKS.md) · 🇳🇴 [no](../../../no/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [or](../../../or/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/WEBHOOKS.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/WEBHOOKS.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/WEBHOOKS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/WEBHOOKS.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/WEBHOOKS.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/WEBHOOKS.md) · 🇱🇰 [si](../../../si/docs/frameworks/WEBHOOKS.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/WEBHOOKS.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/WEBHOOKS.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/WEBHOOKS.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/WEBHOOKS.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/WEBHOOKS.md) · 🇮🇳 [te](../../../te/docs/frameworks/WEBHOOKS.md) · 🇹🇭 [th](../../../th/docs/frameworks/WEBHOOKS.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/WEBHOOKS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/WEBHOOKS.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/WEBHOOKS.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/WEBHOOKS.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/WEBHOOKS.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/WEBHOOKS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/WEBHOOKS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/WEBHOOKS.md)

---

> **Fonte da verdade:** `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`, `src/app/api/webhooks/`

OmniRoute pode disparar webhooks HTTP em eventos de plataforma. Utilize-os para integração com Slack, PagerDuty, Datadog, serviços de alerta interno ou qualquer receptor HTTP.

O transitário assina cada entrega com HMAC-SHA256, tenta novamente em caso de falhas transitórias, acompanha a integridade da entrega por webhook e desativa automaticamente os endpoints que continuam a falhar.

## Eventos Suportados

O tipo `WebhookEvent` (`src/lib/webhooks/eventDescriptions.ts`) define os eventos suportados:

| Evento                    | Incendeia quando                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `request.completed`       | Uma solicitação com proxy foi concluída com sucesso                                                                       |
| `request.failed`          | Um pedido com proxy falha depois de tudo retries/fallback                                                                 |
| `quota.exceeded`          | Uma chave API ultrapassa um limite budget/quota                                                                           |
| `proxy.set_aside`         | Um membro do proxy pool é anulado após recusas repetidas (apenas transição)                                               |
| `proxy.pool.exhausted`    | Cada membro de um âmbito de pool de proxy é reservado                                                                     |
| `provider.reset_redeemed` | A aplicação automática de redefinições bancárias resgatou um crédito de reposição ou a reposição da sessão semanal Claude |
| `provider.exhausted`      | Cada conta de um prestador está a arrefecer (no máximo uma vez por prestador a cada 10 minutos)                           |
| `connection.auth_failed`  | Uma conta falhou a autenticação ou necessita de nova autenticação (requer assinatura explícita)                           |
| `token.refresh_failed`    | Uma atualização de token OAuth falha para uma ligação de fornecedor (requer assinatura explícita)                         |
| `test.ping`               | Evento sintético utilizado pelo endpoint de teste                                                                         |

As assinaturas aceitam `"*"` para eventos padrão. Adicione `"token.refresh_failed"` explicitamente para receber alertas de atualização OAuth, incluindo ao subscrever o `"*"`. Os alertas de atualização transportam o fornecedor, a ligação ID e a classificação `refresh_failed` fixa. As credenciais e os detalhes de erro upstream são excluídos.

> Nota: o despachante API está ligado, mas os locais de chamada de produção para alguns dos eventos não `test.ping` ainda estão a chegar. Verifique `grep dispatchEvent` para ver quais os caminhos que invocam atualmente o despachante na sua versão.

### `connection.auth_failed`

Nomeia a única conta (ligação) de um conjunto de fornecedores que falhou a autenticação, para que um operador saiba de um login revogado enquanto o router continua a servir clientes de outras contas. Duas fontes enviam:

- `stage: "request"`: um pedido ao vivo obteve um veredicto de autenticação 401/403 para esta conta e o router avançou. No máximo uma vez por conta a cada 10 minutos. Um pedido cujo token foi atualizado a tempo e cuja nova tentativa foi bem-sucedida não envia nada.
- `needsReauth: true`: o estado da conta mudou para `expired` (um token de atualização rejeitado, um token de atualização em falta, um login revogado). Enviado uma vez por episódio, nunca desduplicado; `stage` é `"request"` quando um pedido ativo estacionou a conta e `"refresh"` para atualizações em segundo plano e verificações de integridade. Um prestador aposentado não é comunicado.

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

`account` é o nome de apresentação da ligação ou o seu e-mail mascarado. `code` é um código de máquina curto (um código de erro upstream ou classe de erro de OmniRoute); o texto livre é eliminado. A carga nunca carrega tokens, tokens de atualização ou corpos de resposta upstream.

Tal como `token.refresh_failed`, este evento não é coberto por uma subscrição `*` : um webhook recebe-o apenas quando a sua lista de eventos nomeia `connection.auth_failed`.

## Arquitetura

```
Caller (handler, service, monitor)
  notifyWebhookEvent(event, data)       [src/lib/webhookDispatcher.ts]
    -> enqueue matching enabled subscriptions in SQLite
    -> worker claims due deliveries     [src/lib/webhooks/webhookQueue.ts]
    -> POST with 10s timeout, signing custom payloads as configured
    -> schedule retry or record final result and update failure count
```

O trabalhador inicia com o servidor Node.js e retoma as entregas pendentes após o reinício. Cada entrega na fila transporta o mesmo `X-Webhook-Id` em todas as tentativas. Uma reinicialização após o recetor aceitar o pedido e antes de SQLite registar o resultado pode causar uma duplicata. Os receptores podem usar o ID para desduplicar.

## Assinatura HMAC

Quando um webhook tem um `secret`, o OmniRoute assina o corpo JSON e envia:

```
Content-Type: application/json
User-Agent: OmniRoute-Webhook/1.0
X-Webhook-Event: <evento>
X-Webhook-Timestamp: <ISO-8601>
X-Webhook-Signature: sha256=<HMAC-SHA256(secret, corpo) em hexadecimal>
```

> Os nomes dos cabeçalhos utilizam o prefixo `X-Webhook-*` (e não `X-OmniRoute-*`). O valor da assinatura
> é `sha256=<hex>` — verifique o prefixo completo.

Se `createWebhook` for chamado sem um segredo, o módulo da BD gera um
(`whsec_<48 hex>`) para que todos os webhooks sejam assinados por predefinição.

### Verificação no recetor

```typescript
import { createHmac, timingSafeEqual } from "node:crypto";

function verify(rawBody: string, signature: string, secret: string) {
  const expected = "sha256=" + createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
```

Verifique sempre utilizando o corpo **em bruto** do pedido, antes de qualquer análise do JSON.

## Política de novas tentativas e falhas

As entregas em fila utilizam a seguinte política:

- Tempo limite de 10 segundos por tentativa (`AbortController`).
- HTTP 2xx conta como sucesso.
- HTTP 4xx e os destinos bloqueados falham sem tentar novamente. Os redireccionamentos são verificados pelo guarda URL de saída em cada salto.
- Os erros HTTP 5xx e de rede são repetidos com espera exponencial: `2^attempt * 1000 ms` (1s, 2s, 4s).
- Após quatro tentativas, a entrega é registada como falhada.
- Cada entrega atualiza `last_triggered_at`, `last_status` e reinicia ou incrementa `failure_count`.
- Um webhook com `failure_count >= 10` é automaticamente desativado.

## Banco de dados

Tabela `webhooks` (migração `011_webhooks.sql`):

| Coluna              | Tipo    | Notas                                                     |
| ------------------- | ------- | --------------------------------------------------------- |
| `id`                | TEXT PK | UUID                                                      |
| `url`               | TEXT    | Destino URL                                               |
| `events`            | TEXT    | matriz JSON ; `["*"]` padrão                              |
| `secret`            | TEXT    | HMAC secret (gerado automaticamente se não for fornecido) |
| `enabled`           | INT     | 0/1; o padrão é 1                                         |
| `description`       | TEXT    | Etiqueta humana opcional                                  |
| `created_at`        | TEXT    | `datetime('now')`                                         |
| `last_triggered_at` | TEXT    | Atualizado em cada tentativa de entrega                   |
| `last_status`       | INT     | estado HTTP da última tentativa (rede 0 = )               |
| `failure_count`     | INT     | Repõe a 0 em caso de sucesso, + 1 em caso de falha        |

O histórico de entregas é persistido na tabela `webhook_deliveries` dedicada (migração `069_webhook_deliveries.sql`) quando uma entrega atinge um resultado final, para além dos contadores agregados na linha `webhooks`. A tabela `webhook_delivery_queue` armazena as cargas pendentes, as contagens de tentativas e os agendamentos de novas tentativas até à conclusão. Os metadados de tipo (Slack / Discord / Telegram / transformadores de carga útil personalizados) foram adicionados por `070_webhooks_kind_metadata.sql`.

## API REST

Todos os endpoints exigem autenticação de gestão (`requireManagementAuth`).

| Endpoint                        | Método | Descrição                                      |
| ------------------------------- | ------ | ---------------------------------------------- |
| `/api/webhooks`                 | GET    | Listar webhooks (segredos ocultados)           |
| `/api/webhooks`                 | POST   | Criar webhook                                  |
| `/api/webhooks/[id]`            | GET    | Detalhes do webhook (segredo completo)         |
| `/api/webhooks/[id]`            | PUT    | Atualizar campos                               |
| `/api/webhooks/[id]`            | DELETE | Remover                                        |
| `/api/webhooks/[id]/test`       | POST   | Acionar um `test.ping` (sem repetições)        |
| `/api/webhooks/[id]/deliveries` | GET    | Tentativas de entrega recentes de um webhook   |
| `/api/webhooks/validate-url`    | POST   | Validação prévia do URL (proteção contra SSRF) |

`GET /api/webhooks` oculta o segredo no formato `<first 10 chars>...` para evitar a sua exposição
nas páginas de listagem. Utilize o GET de `[id]` quando precisar efetivamente do segredo.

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

Se `secret` for omitido, o servidor gera um segredo `whsec_<hex>` e devolve-o
na resposta.

### Testar webhook

```bash
curl -X POST http://localhost:20128/api/webhooks/<id>/test \
  -H "Cookie: auth_token=..."
```

Devolve `{ delivered, status, error }`. Não são efetuadas novas tentativas — útil para
validar rapidamente se o recetor aceita o payload e a assinatura.

## Painel

A página do painel em `/dashboard/webhooks` (consulte
`src/app/(dashboard)/dashboard/webhooks/page.tsx`) disponibiliza:

- Criação/edição de webhooks com um seletor de eventos
- Indicador de estado (ativo / inativo / com erro) baseado em `enabled`,
  `failure_count` e `last_status`
- Envio de teste com um clique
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

Os formatos de campo para eventos não-`test.ping` são definidos pelos locais de chamada que os emitem; tratar o objeto `data` como compatível com versões futuras (adicionar campos, não depender de ausência).

## Boas práticas

- **Verifique a assinatura em cada envio** relativamente ao corpo bruto — isto impede
  pedidos POST falsificados por alguém que adivinhe o URL do seu webhook.
- **Responda com 2xx dentro de ~5 segundos** — o dispatcher excede o tempo limite aos 10 s. Os
  recetores lentos consumirão novas tentativas e aumentarão `failure_count`.
- **Torne os handlers idempotentes** — as novas tentativas e a semântica de entrega
  pelo menos uma vez significam que podem ocorrer duplicados.
- **Subscreva apenas o necessário** — liste apenas os eventos que realmente consome; `"*"`
  aumentará os custos nos recetores que não controla.
- **Monitorize `failure_count`** — os endpoints são desativados automaticamente após 10
  falhas consecutivas; reponha o estado ao chamar `PUT /api/webhooks/[id]` com `enabled: true`
  depois de corrigir o recetor.
- **Altere os segredos periodicamente** — envie um pedido `PUT` com um novo `secret`, implemente o novo valor
  no recetor e confirme através do endpoint de teste.

## Consulte também

- [API_REFERENCE.md](../reference/API_REFERENCE.md) — superfície completa da API de gestão
- [RESILIENCE_GUIDE.md](../architecture/RESILIENCE_GUIDE.md) — semântica de circuit breaker / cooldown
  subjacente às falhas de fornecedores apresentadas através de `request.failed`
- Código-fonte: `src/lib/webhookDispatcher.ts`, `src/lib/db/webhooks.ts`
