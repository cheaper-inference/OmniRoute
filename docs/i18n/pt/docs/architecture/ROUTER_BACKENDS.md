# Router Backends & Embedded Services — architecture contract (ADR) (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Estatuto:** Aceito ·** Conteúdo:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Contrato:** `domain/routing/routerBackends.ts` (o código — do registo introduzido chega com [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Este ADR define como `ts` (nativo), `bifrost`, `cliproxy`, `9router` e mecanismos compatíveis com VibeProxy relacionam-se entre si, para que os contribuidores deixem de confundir duas coisas que são arquitetonicamente distintas. Documenta o registo digitado introduzido pelo trabalho de registo de back-end do router como a única fonte de verdade para este modelo.

## A distinção fundamental — dois eixos ortogonais

A função de um motor é descrita por **dois eixos independentes**, codificados em conjunto na
definição `RouterBackendDefinition` do registo:

1. **Ciclo de vida** (`RouterBackendLifecycle`) — _como o motor é executado_:
   - `in-process` — é executado dentro do processo Node do OmniRoute (o pipeline TS nativo).
   - `supervised` — um processo-filho local que o OmniRoute instala/inicia/para/verifica
     através de `ServiceSupervisor` e que depois utiliza como uma ligação de fornecedor.
   - `external` — um endpoint HTTP para o qual o OmniRoute encaminha pedidos, mas que **não** gere
     (configurado através de um URL base numa variável de ambiente).
   - `disabled` — registado, mas não selecionável.
2. **Eixo de seleção** (backend de encaminhamento do relay) — _se o relay encaminha pedidos para o motor_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` em
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

O erro a evitar: tratar «serviço incorporado» e «backend de encaminhamento» como uma única
lista. Não são a mesma coisa. Um motor `supervised` (9router/cliproxy) é uma **ligação de
fornecedor utilizada pelo pipeline nativo**, não um backend alternativo de encaminhamento
do relay. O `bifrost` é o inverso — um backend de encaminhamento do relay que (historicamente)
era apenas `external`.

## O registo — uma única fonte de verdade

O contrato `domain/routing/routerBackends.ts` (o código chega com [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) declara cada motor uma vez, com o seu ciclo de vida, características, identidade de serviço, porta padrão, configuração de integridade e suporte de telemetria. Os consumidores procuram motores através de `getRouterBackend(id)`, `listRouterBackends()` e `listRouterBackendsByCapability(cap)` em vez de utilizar um revestimento especial em cada sidecar.

| Back-end    | Vida útil    | Serviço (eixo A) | Back-end do relé (eixo B)   | Saúde         | Porta padrão |
| ----------- | ------------ | ---------------- | --------------------------- | ------------- | ------------ |
| `ts`        | `in-process` | —                | `ts` (nativo)               | —             | —            |
| `bifrost`   | `external`¹  | —¹               | `bifrost` / `auto`          | `/health`     | —            |
| `cliproxy`  | `supervised` | `cliproxy`       | — (fornecedor)              | `/v1/models`  | 8317         |
| `9router`   | `supervised` | `9router`        | — (fornecedor)              | `/api/health` | 20130        |
| `vibeproxy` | `external`   | —                | — (adaptador de fornecedor) | `/v1/models`  | —            |

¹ A promoção do Bifrost para um serviço integrado `supervised` (installable/startable de `/api/services/bifrost/`) é rastreada em [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817) ; até fundir, o Bifrost é `external` -only (apenas acessível via `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) permite aos chamadores filtrar pelo que um motor pode realmente fazer, em vez de codificar ramificações por ID.

## Serviços integrados do Eixo A — (lado do processo supervisionado)

- **Registo de processos supervisionados:** `src/lib/services/bootstrap.ts` `SERVICES[]` (hoje: `9router`, `cliproxy`).
- **Proprietário do ciclo de vida:** `src/lib/services/ServiceSupervisor.ts` — `start()` gera o filho, bloqueia `waitForHealthy()`, coloca stdout/stderr num buffer de anel; `stop()` SIGTERM→SIGKILL; tudo serializado sob um cadeado.
- **União estadual** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, mais um `HealthState = healthy | unhealthy | unknown` ortogonal.
- **Porquê um processo separado (não um SDK em processo)?** O isolamento do processo é o que torna install/start/stop/health/logs controlável de forma independente por sidecar e permite que o loopback spawn-guard seja aplicado. Modelar um adaptador em processo é um trabalho futuro — o sinalizador de capacidade `native-hot-path` é onde isso seria expresso.

### Contrato de percurso do ciclo de vida (`/api/services/<tool>/…`)

Os códigos de estado são**state/verb/path-specific por design** — este é o contrato, não a incoerência:

| Chamada                        | Estado                            | Estatuto                             |
| ------------------------------ | --------------------------------- | ------------------------------------ |
| `POST .../start`               | serviço `not_installed`           | **409** (condição prévia)            |
| `POST .../stop`                | já parou                          | **200** (idempotente sem operação)   |
| `GET .../status`               | OK                                | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`               | falha de geração                  | **503** (transitório)                |
| `GET .../status`, `.../stop`   | erro não detectado                | **500**                              |
| `GET /api/services/<x>/logs`   | ferramenta desconhecida `<x>`     | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`    | faltando `X-Reveal-Confirm: yes`  | **403** (9 router apenas)            |
| **qualquer** `/api/services/*` | chamador não loopback/private-LAN | **403 LOCAL_ONLY**                   |

Todos os corpos de erro são moldados por `createErrorResponse()` → `{ error: { message, type }, requestId }`, onde `type` é derivado do status (`500→server_error`, `404→not_found`, `409→conflict`, senão `invalid_request`) e é o discriminador acionável pela máquina. As mensagens são pré-higienizadas (`sanitizeErrorMessage()`, Hard Rule #12).

**O protetor de loopback** é a fonte mais comum de um `403`: `/api/services/` está em `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) e `src/server/authz/policies/management.ts` rejeita qualquer chamador de LAN não-loopback/não-privada** antes da autenticação** , porque estas rotas geram processos filhos (Regras rígidas 15 e 17). Alcançar eles através de um túnel público é `403` por design.

## Back-end de encaminhamento de retransmissão do eixo B — (lado de despacho)

O caminho do proxy de retransmissão `/api/v1/relay/chat/completions` seleciona um back-end de despacho. `/v1/chat/completions` e `/v1/messages` leem a mesma configuração através `src/shared/services/bifrost/bifrostRouting.ts` e mantêm alguns pedidos no pipeline nativo: consulte [os endpoints Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Seleção** (`resolveRelayRoutingBackend`): uma única alternância de ambiente global — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Se não estiver definido, `auto` quando o Bifrost estiver configurado + activado, caso contrário `ts`.
- **Comportamento:**
  - `bifrost` (forçado): falha no Bifrost → hard `502`, sem fallback. Um pedido que permanece nativo (uma opção de escrita está ativada ou o agente de proteção recusaria o cliente) é atendido pelo pipeline nativo.
  - `auto`: experimente o Bifrost, no failure/cooldown passe silenciosamente para o nativo.
  - `ts` /post-fallback: o pipeline `open-sse` translator/executor nativo.
- **Esfriar:** per-`baseUrl` arrefecimento de falha em `bifrostCooldown.ts`.

A seleção é** tudo ou nada ao nível de estafeta hoje** — não há troca de mecanismo por fornecedor ou por pedido em `release/v3.8.43`. A porta por pedido está a ser adicionada pelo trabalho sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), que permite `auto` encaminhar apenas os fornecedores elegíveis para manifesto através do Bifrost.

## Integração no dashboard

O dashboard de serviços consulta `GET /api/services/<tool>/status` a cada 5s através de
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
devolvendo `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Não existe um fornecedor partilhado de contexto de disponibilidade —
cada componente chama o hook para cada ferramenta. Quando `!res.ok`, atualmente o hook apresenta apenas
`HTTP <status>`; mapear o campo `error.type` para uma explicação compreensível é uma
melhoria de UX registada, não uma alteração ao contrato.

## Consequências

- Os novos motores são registados uma única vez em `ROUTER_BACKENDS`; os consumidores passam a dispor deles através de consultas
  de capacidades, sem novas ramificações específicas por id.
- "Isto é um serviço ou um backend de encaminhamento?" é determinado pelo campo `lifecycle`, não
  pela lista em que um id aparece.
- A supervisão do Bifrost (#5817) e a migração do caminho crítico nativo (#5670) baseiam-se neste
  contrato partilhado, em vez de tratarem cada sidecar como um caso especial.
