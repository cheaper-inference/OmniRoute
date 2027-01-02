# Router Backends & Embedded Services — architecture contract (ADR) (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/ROUTER_BACKENDS.md) · 🇪🇹 [am](../../../am/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇿 [az](../../../az/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/ROUTER_BACKENDS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇰 [da](../../../da/docs/architecture/ROUTER_BACKENDS.md) · 🇩🇪 [de](../../../de/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇷 [el](../../../el/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇸 [es](../../../es/docs/architecture/ROUTER_BACKENDS.md) · 🇪🇪 [et](../../../et/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/ROUTER_BACKENDS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇱 [he](../../../he/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/ROUTER_BACKENDS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/ROUTER_BACKENDS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇩 [id](../../../id/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇹 [it](../../../it/docs/architecture/ROUTER_BACKENDS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/ROUTER_BACKENDS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇭 [km](../../../km/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/ROUTER_BACKENDS.md) · 🇲🇲 [my](../../../my/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇴 [no](../../../no/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [or](../../../or/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/ROUTER_BACKENDS.md) · 🇱🇰 [si](../../../si/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/ROUTER_BACKENDS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/ROUTER_BACKENDS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/ROUTER_BACKENDS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/ROUTER_BACKENDS.md) · 🇮🇳 [te](../../../te/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇭 [th](../../../th/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/ROUTER_BACKENDS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/ROUTER_BACKENDS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/ROUTER_BACKENDS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/ROUTER_BACKENDS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/ROUTER_BACKENDS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/ROUTER_BACKENDS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/ROUTER_BACKENDS.md)

---

> **Status:** Aceito ·** Contexto:** [#5670](https://github.com/cheaper-inference/OmniRoute/issues/5670), [#5603](https://github.com/cheaper-inference/OmniRoute/issues/5603) ·** Contrato:** `domain/routing/routerBackends.ts` (o código — do registro digitado chega com [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) )

Este ADR define como `ts` (nativo), `bifrost`, `cliproxy`, `9router` e mecanismos compatíveis com VibeProxy se relacionam entre si, para que os contribuidores parem de confundir duas coisas que são arquitetonicamente distintas. Ele documenta o registro digitado introduzido pelo trabalho de registro de back-end do roteador como a única fonte de verdade para esse modelo.

## A distinção principal — dois eixos ortogonais

A função de um mecanismo é descrita por **dois eixos independentes**, codificados em conjunto no
`RouterBackendDefinition` do registro:

1. **Ciclo de vida** (`RouterBackendLifecycle`) — _como o mecanismo é executado_:
   - `in-process` — é executado dentro do processo Node do OmniRoute (o pipeline TS nativo).
   - `supervised` — um processo filho local que o OmniRoute instala/inicia/interrompe/verifica
     por meio do `ServiceSupervisor` e depois consome como uma conexão de provedor.
   - `external` — um endpoint HTTP para o qual o OmniRoute encaminha solicitações, mas que **não** gerencia
     (configurado por uma URL-base em uma variável de ambiente).
   - `disabled` — registrado, mas não selecionável.
2. **Eixo de seleção** (backend de roteamento do relay) — _se o relay encaminha solicitações para ele_:
   `RelayRoutingBackend = "ts" | "bifrost" | "auto"` em
   `src/app/api/v1/relay/chat/completions/routingBackend.ts`.

O erro a evitar: tratar "serviço incorporado" e "backend de roteamento" como uma única
lista. Eles não são a mesma coisa. Um mecanismo `supervised` (9router/cliproxy) é uma **conexão de
provedor consumida pelo pipeline nativo**, e não um backend alternativo de encaminhamento
do relay. O `bifrost` é o inverso — um backend de encaminhamento do relay que (historicamente)
era apenas `external`.

## O registro — uma única fonte de verdade

O contrato `domain/routing/routerBackends.ts` (o código chega com [#5868](https://github.com/cheaper-inference/OmniRoute/pull/5868) ) declara cada mecanismo uma vez, com seu ciclo de vida, recursos, identidade de serviço, porta padrão, configuração de integridade e suporte de telemetria. Consumers look engines up via `getRouterBackend(id)`, `listRouterBackends()`, and `listRouterBackendsByCapability(cap)` instead of special-casing each sidecar.

| Back-end    | Vida útil    | Serviço (eixo A) | Back-end do relé (eixo B) | Saúde         | Porta padrão |
| ----------- | ------------ | ---------------- | ------------------------- | ------------- | ------------ |
| `ts`        | `in-process` | —                | `ts` (nativo)             | —             | —            |
| `bifrost`   | `external`¹  | —¹               | `bifrost` / `auto`        | `/health`     | —            |
| `cliproxy`  | `supervised` | `cliproxy`       | — (provedor)              | `/v1/models`  | 8317         |
| `9router`   | `supervised` | `9router`        | — (provedor)              | `/api/health` | 20130        |
| `vibeproxy` | `external`   | —                | — (adaptador de provedor) | `/v1/models`  | —            |

¹ Bifrost's promotion to a `supervised` embedded service (installable/startable from `/api/services/bifrost/`) is tracked in [#5817](https://github.com/cheaper-inference/OmniRoute/pull/5817); until it merges, Bifrost is `external`-only (reachable solely via `BIFROST_BASE_URL`).

`capabilities` (`chat`, `responses`, `streaming`, `tools`, `vision`, `oauth-backed`, `dashboard-embed`, `model-sync`, `native-hot-path`) permite que os chamadores filtrem pelo que um mecanismo pode realmente fazer, em vez de codificar ramificações por ID.

## Serviços integrados do Eixo A — (lado do processo supervisionado)

- **Registry of supervised processes:** `src/lib/services/bootstrap.ts` `SERVICES[]` (today: `9router`, `cliproxy`).
- **Proprietário do ciclo de vida:** `src/lib/services/ServiceSupervisor.ts` — `start()` gera o filho, bloqueia `waitForHealthy()`, coloca stdout/stderr em um buffer de anel; `stop()` SIGTERM→SIGKILL; all serialized under a lock.
- **União estadual** (`src/lib/services/types.ts`): `not_installed | stopped | starting | running | stopping | error`, plus an orthogonal `HealthState = healthy | unhealthy | unknown`.
- **Why a separate process (not an in-proc SDK)?** O isolamento do processo é o que torna install/start/stop/health/logs controlável de forma independente por sidecar e permite que o loopback spawn-guard seja aplicado. Modelar um adaptador em processo é um trabalho futuro — o sinalizador de capacidade `native-hot-path` é onde isso seria expresso.

### Lifecycle route contract (`/api/services/<tool>/…`)

Os códigos de status são**state/verb/path-specific por design** — this is the contract, not inconsistency:

| Chamar                         | Doença                            | Status                               |
| ------------------------------ | --------------------------------- | ------------------------------------ |
| `POST .../start`               | serviço `not_installed`           | **409** (condição prévia)            |
| `POST .../stop`                | já parou                          | **200** (idempotente sem operação)   |
| `GET .../status`               | OK                                | **200** (`live ?? row ?? "unknown"`) |
| `POST .../start`               | falha de geração                  | **503** (transitório)                |
| `GET .../status`, `.../stop`   | erro não detectado                | **500**                              |
| `GET /api/services/<x>/logs`   | ferramenta desconhecida `<x>`     | **404** `Service '<x>' not found`    |
| `GET .../status?reveal=key`    | faltando `X-Reveal-Confirm: yes`  | **403** (9 roteador apenas)          |
| **qualquer** `/api/services/*` | chamador não loopback/private-LAN | **403 LOCAL_ONLY**                   |

Todos os corpos de erro são moldados por `createErrorResponse()` → `{ error: { message, type }, requestId }`, onde `type` é derivado do status (`500→server_error`, `404→not_found`, `409→conflict`, senão `invalid_request`) e é o discriminador acionável pela máquina. As mensagens são pré-higienizadas (`sanitizeErrorMessage()`, Hard Rule #12).

**O protetor de loopback** é a fonte mais comum de um `403`: `/api/services/` está em `LOCAL_ONLY_API_PREFIXES` (`src/server/authz/routeGuard.ts`) e `src/server/authz/policies/management.ts` rejeita qualquer chamador de LAN não-loopback/não-privada** antes da autenticação** , porque essas rotas geram processos filhos (Regras rígidas 15 e 17). Alcançar eles através de um túnel público é `403` por design.

## Back-end de roteamento de retransmissão do eixo B — (lado de despacho)

O caminho do proxy de retransmissão `/api/v1/relay/chat/completions` seleciona um back-end de despacho. `/v1/chat/completions` e `/v1/messages` leem a mesma configuração por meio `src/shared/services/bifrost/bifrostRouting.ts` e mantêm algumas solicitações no pipeline nativo: consulte [endpoints Bifrost](../frameworks/EMBEDDED-SERVICES.md#44-bifrost-endpoints-8-routes).

- **Seleção** (`resolveRelayRoutingBackend`): uma única alternância de ambiente global — `OMNIROUTE_RELAY_BACKEND` / `RELAY_ROUTING_BACKEND` ∈ {`ts`, `bifrost`, `auto`}. Se não definido, `auto` quando o Bifrost estiver configurado + habilitado, caso contrário `ts`.
- **Comportamento:**
  - `bifrost` (forçado): falha no Bifrost → hard `502`, sem fallback. Uma solicitação que permanece nativa (uma opção de redação está ativada ou o agente de proteção recusaria o cliente) é atendida pelo pipeline nativo.
  - `auto`: experimente o Bifrost, no failure/cooldown passe silenciosamente para o nativo.
  - `ts` / pós-fallback: o pipeline `open-sse` translator/executor nativo.
- **Esfriar:** per-`baseUrl` resfriamento de falha em `bifrostCooldown.ts`.

A seleção é** tudo ou nada no nível de revezamento hoje** — não há troca de mecanismo por provedor ou por solicitação em `release/v3.8.43`. A porta por solicitação está sendo adicionada pelo trabalho sidecar-manifest ( [#5869](https://github.com/cheaper-inference/OmniRoute/pull/5869) manifest + [#5870](https://github.com/cheaper-inference/OmniRoute/pull/5870) `shouldTryBifrostForRequest`), que permite `auto` rotear apenas provedores elegíveis para manifesto por meio do Bifrost.

## Integração com o dashboard

O dashboard de serviços consulta `GET /api/services/<tool>/status` a cada 5s por meio de
`src/app/(dashboard)/dashboard/providers/services/hooks/useServiceStatus.ts`,
retornando `{ tool, state, pid, port, health, installedVersion, latestVersion,
updateAvailable, autoStart, … }`. Não há um provedor compartilhado de contexto de disponibilidade —
cada componente chama o hook para cada ferramenta. Quando `!res.ok`, atualmente o hook apresenta
apenas `HTTP <status>`; mapear o campo `error.type` para uma explicação compreensível
é uma melhoria de UX já registrada, não uma alteração de contrato.

## Consequências

- Novos mecanismos são registrados uma única vez em `ROUTER_BACKENDS`; os consumidores passam a acessá-los por meio de consultas
  de recursos, sem novas ramificações específicas por id.
- "Isto é um serviço ou um backend de roteamento?" é respondido pelo campo `lifecycle`, e não
  pela lista em que um id aparece.
- A supervisão do Bifrost (#5817) e a migração do caminho crítico nativo (#5670) utilizam este
  contrato compartilhado em vez de tratar cada sidecar como um caso especial.
