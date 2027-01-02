# Resilience Guide (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute possui três mecanismos de resiliência distintos, mas relacionados. Cada um tem um escopo e propósito diferente. Mantenha-os separados ao depurar o comportamento de roteamento.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Fonte: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Precedência Env-vs-dashboard para alternâncias de resiliência.** Os alternadores de resiliência opt-in propagados do ambiente — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — fornecem apenas o _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Um booleano persistiu em `resilienceSettings` (Dashboard →** Configurações de resiliência →** / `PATCH /api/resilience`, armazenado em `key_value`) vence o valor env: a normalização (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) mantém o booleano armazenado sempre que existir. Definir tal env var para `true` em uma implantação onde o painel já salvou `false` portanto, não muda nada — ative o botão de alternância** Configurações de resiliência →** (ou limpe o campo armazenado).

## 1. Disjuntor do Provedor

**Escopo:** provedor inteiro (por exemplo, `glm`, `openai`, `anthropic`).

**Propósito:** pare de enviar tráfego para um provedor que falha repetidamente no nível upstream/service.

**Implementação:**

- Classe principal: `src/shared/utils/circuitBreaker.ts`
- Fiação: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- Redefinir API: `POST /api/resilience/reset`
- Invólucros: `open-sse/services/accountFallback.ts`
- tabela DB : `domain_circuit_breakers`

**Estados:**

- `CLOSED` — tráfego normal permitido
- o tráfego `DEGRADED` — ainda é permitido, mas falhas elevadas do provedor estão sendo rastreadas; retorna para `CLOSED` em caso de sucesso suficiente, em um teste de conexão válido ou após a retenção mais longa `OPEN` para o último tipo de falha (seu valor `cooldownByKind`, caso contrário `resetTimeout`, × `maxBackoffMultiplier`, pelo menos um resfriamento) sem uma nova falha
- Provedor `OPEN` — bloqueado temporariamente; roteamento combinado ignora
- O tempo limite de redefinição de `HALF_OPEN` — expirou; solicitação de sonda permitida

**Padrões configuráveis (`open-sse/config/constants.ts`, expostos no Dashboard → Settings → Resilience):**

| Aula      | Degradado em | Abre às   | Redefinir tempo limite |
| --------- | ------------ | --------- | ---------------------- |
| OAuth     | 5 falhas     | 8 falhas  | anos 60                |
| Chave API | 7 falhas     | 12 falhas | 30 anos                |

`degradationThreshold` controla quando um provedor insere `DEGRADED`; `failureThreshold` controla quando ele abre e é ignorado. `PROVIDER_PROFILES.local` (2 falhas/15s) é definido em `open-sse/config/constants.ts` mas** ainda não conectado** : `getProviderCategory()` retorna apenas `oauth` ou `apikey`, portanto, os provedores locais usam o perfil OAuth ou chave de API.

**Códigos de viagem:** apenas status em nível de provedor `[408, 500, 502, 503, 504]`. Faça NOT trip para erros no nível da conta (a maioria 401/403/429 — pertence a resfriamento ou bloqueio).

**Recuperação preguiçosa:** quando `OPEN` expirar, `getStatus()`, `canExecute()`, `getRetryAfterMs()` atualizam o estado para `HALF_OPEN`. As mesmas leituras (e a próxima falha) decaem um `DEGRADED` obsoleto de volta para `CLOSED`. Não é necessário nenhum temporizador de fundo.

---

### Resfriamento global do provedor de aceitação (portão de janela)

Um quarto,** aceitar** camada (`PROVIDER_COOLDOWN_ENABLED`, padrão** desligado** ) mantém uma memória de solicitação cruzada de provedores com falha em `open-sse/services/providerCooldownTracker.ts`, consultada pela resolução de destino combinada para que solicitações combinadas consecutivas parem de percorrer novamente um provedor que acabou de falhar. As entradas no nível do provedor respeitam o portão da janela `PROVIDER_PROFILES` :

| Perfil    | viagens depois (`providerFailureThreshold`) | dentro (`providerFailureWindowMs`) | esfria para (`providerCooldownMs`) |
| --------- | ------------------------------------------: | ---------------------------------: | ---------------------------------: |
| OAuth     |                                        `10` |                            `15min` |                             `5min` |
| chave API |                                        `15` |                            `30min` |                            `10min` |

Abaixo do limite o fornecedor está** não** considerado resfriamento; um sucesso limpa a janela. As entradas no nível da conexão (`provider:connectionId`) mantêm a espera exponencial `minRetryCooldownMs → maxRetryCooldownMs`. Substitui: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Guarda de regressão: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Resfriamento da conexão

**Escopo:** provedor único connection/account/key.

**Propósito:** pule uma chave incorreta enquanto outras conexões do mesmo provedor continuam servindo.

**Implementação:**

- Marcar como indisponível: `src/sse/services/auth.ts::markAccountUnavailable()`
- Seleção: `getProviderCredentials*` no mesmo arquivo
- Cálculo de resfriamento: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Configurações: `src/lib/resilience/settings.ts`

**Campos por conexão:**

- carimbo de data / hora `rateLimitedUntil` — até que o tempo de espera expire
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- contador de espera exponencial `backoffLevel` —

**Tempos de espera padrão:**

- base OAuth : 5s
- Base de chave de API: 3s
- Chave de API 429: prefere texto de redefinição upstream `Retry-After` /reset headers/parseable
- Retirada: `baseCooldownMs * 2 ** failureIndex`

**Atraso de nova tentativa por provedor.** A página de detalhes do provedor tem um** Atraso na nova tentativa** selecione (Auto, 15s até 1h). Ele salva `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, por meio de `PATCH /api/resilience`). Quando um erro de limite de taxa não traz nenhuma dica de nova tentativa upstream, esse valor substitui a espera escalonada para o provedor e redefine `backoffLevel` para 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Precedência para um erro de taxa limitada, o mais alto primeiro: dica de nova tentativa upstream, depois `providerSpecificData.rotationOverrides.rateLimitResetSeconds` por conexão, depois o atraso de nova tentativa por provedor, depois env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` e, por fim, a espera escalonada. Remove automaticamente o campo. Afeta apenas o motivo do limite de taxa, nunca os estados terminais.

**Teto `Retry-After` interno por prestador.** Um `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` opcional (inteiro, 1–2592000, `PATCH /api/resilience`, vazio por padrão) limita uma espera interna NEW que vem do cabeçalho `Retry-After` upstream: o resfriamento connection/model em `checkFallbackError()`, a espera interna lida pelos caminhos de erro de streaming e não streaming (`internalRetryAfterMs`), a pausa de integridade da chave e o resfriamento da rotação Codex. Ele é resolvido no perfil efetivo como `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Regras:

- Somente as esperas criadas após a configuração ser salva são limitadas; os tempos de espera já armazenados expiram no horário original.
- Com o teto definido, `Retry-After` é lido estritamente: segundos inteiros positivos ou uma data HTTP futura. `60junk`, `-1`, `0`, `1.5` e datas expiradas são descartadas, e um `X-RateLimit-Reset` válido ainda se aplica com sua duração original (nunca é limitado).
- Os cooldowns de regras explícitas, os caminhos de cota diária (TPD), semanal e de sessão, as dicas body/`RetryInfo` e a reformulação do gateway sintético mantêm seus próprios prazos.
- O `Retry-After` enviado de volta aos clientes não é limitado por esta configuração, com ou sem valor, tanto em erros de streaming quanto em erros de não streaming: ele permanece como enviado pelo upstream, sujeito apenas a `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Um provedor sem valor mantém exatamente o comportamento anterior. Não há sinalizador de recurso.

**Guarda anti-rebanho trovejante:** evita que falhas simultâneas prolonguem excessivamente o tempo de espera ou aumentem duas vezes `backoffLevel`.

**Os 429 com limite de simultaneidade não sobem a escada do backoff.** Um `429` cujo corpo relata um limite de simultaneidade ("muitas solicitações simultâneas", "limite de simultaneidade", "limite de solicitação paralela", GLM `并发数过高`) significa que a conta está íntegra, mas ocupada. `checkFallbackError()` retorna o motivo `concurrency_limited`: faça failover para a próxima conexão agora, esfrie esta para um `CONCURRENCY_LIMIT_COOLDOWN_MS` fixo (1s) ou a dica de nova tentativa upstream, mantenha `backoffLevel` inalterado e defina `skipProviderBreaker`. Um órgão de cotas explícito ainda vence, portanto, um órgão que também corresponda a um padrão de cotas permanece um veredicto de cotas. Detecção: `looksLikeConcurrencyLimit()` em `src/shared/utils/classify429.ts`; veredicto: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (o `FailureKind` do disjuntor) permanece inalterado e ainda lê `rate_limit` para esses corpos.

**As paralisações de conteúdo de streaming não esfriam a conta.** Quando o watchdog de content-stall (`open-sse/utils/streamHandler.ts`) desiste de um fluxo que não enviou nenhuma saída de modelo a tempo, `markAccountUnavailable()` registra o erro na conexão, mas não define nenhum resfriamento: a parada pertence a essa solicitação, na maioria das vezes uma longa volta de raciocínio sem saída ainda. Os operadores podem voltar a usar `resilienceSettings.streamStallCooldown.enabled` (padrão `false`).

**Sinal de latência de ativação para seleção de conta `p2c`.** Cada tentativa despachada registra seu tempo até o primeiro byte e resultado por conexão (e por conexão modelo + ) em uma janela contínua na memória: as últimas 20 amostras em 15 minutos (`open-sse/services/connectionLatencyTracker.ts`, registrado de `safeLogEvents()` em `src/sse/handlers/chatHelpers.ts`). Quando `resilienceSettings.p2cLatency.weight` está acima de `0` (intervalo 0-20, padrão `0` = desativado), `compareP2CConnections()` em `src/sse/services/auth.ts` soma pontos `weight` para cada candidato do par. Metade disso vem da latência como proporção do candidato mais rápido (duas vezes mais lento leva a metade inteira) e metade da taxa de erro contínuo. O termo se aplica apenas quando ambos os candidatos possuem pelo menos 3 amostras, de forma que novas contas não sejam penalizadas e seu teto fique abaixo das penalidades de bloqueio de cota e esgotamento de cota. Essa regra significa que uma conta lenta continua ganhando empates contra uma que nunca foi tentada, de modo que a que não foi testada nunca recebe as primeiras amostras. `p2cLatency.oneSidedFloorMs` (intervalo 0-600000, padrão `0` = desativado) opta por uma comparação unilateral: quando apenas um candidato tem 3 amostras, ele sofre a penalidade de latência se seu TTFB médio estiver acima do piso, medido em relação ao piso (duas vezes o piso leva a metade inteira), mais sua metade da taxa de erro. O candidato não experimentado nunca é penalizado. Ele não adiciona nenhum circuito próprio: contas com falha ainda são tratadas pelas camadas de resfriamento, bloqueio e disjuntor. Defina-o com `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ou `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` para adicionar o piso unilateral.

**Os quadros de raciocínio reiniciam o orçamento de paralisação de conteúdo.** Um modelo de raciocínio pode pensar por minutos antes de seu primeiro token visível: Claude transmite quadros `thinking_delta` cujo texto de pensamento pode estar vazio, e Responses API transmite um item de raciocínio após o outro. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) reconhece esses quadros e o watchdog reinicia seu orçamento em cada um deles, em vez de cancelar o turno. Eles ainda não são saída do modelo, portanto, um turno que termina apenas com raciocínio ainda é relatado como vazio, e um turno que interrompe o raciocínio e envia apenas batimentos cardíacos ainda aciona o watchdog.

Os quadros `reasoningContentEvent` binários de Kiro com uma assinatura não vazia preservam essa atividade de raciocínio por meio do executor como um delta `reasoning_content` vazio. A assinatura não é encaminhada. Metadados, frames incompletos e assinaturas vazias não reiniciam o orçamento de conteúdo; o tempo limite de fluxo ativo independente e o cancelamento do cliente ainda se aplicam (`open-sse/executors/kiro/reasoning.ts`).

**Estados terminais (resfriamentos NOT ):**

- `banned` — definido pela detecção de palavra-chave banida/banimento de conta (consulte [BAN_DETECTION](../security/BAN_DETECTION.md) ). Recusas upstream por solicitação (`request_rejected`, por exemplo Anthropic OAuth 403 "Solicitação não permitida") nunca o definem: elas são contadas por conexão e modelo e tiram esse modelo da rotação com um resfriamento crescente limitado a `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) ou resfriam a conexão quando nenhum modelo é conhecido — `open-sse/services/requestRejectedStreak.ts`
- `expired` (transições para o terminal após novas tentativas limitadas — `EXPIRED_RETRY_MAX = 3` com backoff exponencial — para que erros OAuth transitórios possam se auto-curar antes que a conta seja permanentemente desativada)
- `credits_exhausted`

Eles persistem até que as credenciais sejam alteradas ou um operador as redefina. Não substitua os estados terminais pelo estado de resfriamento transitório.

**Recuperação preguiçosa:** quando `rateLimitedUntil` passa, a conexão se torna elegível novamente. Após uso bem-sucedido, `clearAccountError()` limpa todos os campos de erro.

### Desativação de resfriamento por conexão (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` mantém uma conexão roteável através de cada falha transitória. O erro ainda está registrado (`lastError`, `errorCode`), mas:

- o resfriamento persistente nunca dura: `buildMergedConnectionUpdate()` em `src/lib/db/providers.ts` descarta um futuro `rateLimitedUntil`, um transitório `testStatus` (`unavailable` / `rate_limited`) e `backoffLevel` através de `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), qualquer que seja o escritor que os produziu; `setConnectionRateLimitUntil()` é autônomo;
- ativar o sinalizador limpa o que já foi persistido e `clearCoolingForOptedOutConnections()` varre essas linhas na inicialização;
- bloqueios de modelo (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), cooldowns Codex child (codex/spark), o disjuntor com escopo de conexão, o rastreador de resfriamento combinado por conexão, o bloco de semáforo de conta e as pausas upstream do gerenciador de limite de taxa todas as leituras `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Os estados do terminal (`banned`, `expired`, `credits_exhausted`, `deactivated`) ainda interrompem a conexão, assim como o Claude "bloquear uso extra" de proteção de gastos (`lastErrorSource: "extra_usage"`), que é uma política da operadora em vez de resfriamento. Os mecanismos de todo o provedor (disjuntor do provedor, janela de resfriamento do provedor) não são afetados.

### parede de uso Claude OAuth : redefinição do limite de sessão + da faixa de prioridade mais baixa

**Escopo:** uma conexão de assinatura Claude (OAuth). Ambos os recursos são** opt-in por conexão** (Editar conexão → Claude seção → `lowPriorityMode` / `autoLimitReset` em `providerSpecificData`, ambos desativados por padrão) e espelhar os comandos Claude Code e `/low-priority` de `/limit-reset` (contrato de transferência capturado do Claude Code 2.1.263).

**Implementação:**

- Classificação de resposta da máquina de estado + : `open-sse/services/claudeLowPriority.ts`
- Redefinir cliente status/claim : `open-sse/services/claudeLimitReset.ts`
- Gancho do executor (injeção de cabeçalho + nova tentativa na mesma conta): `open-sse/executors/base.ts::execute()`
- Persistência de aceitação: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Acionar:** a parede de uso de 5 horas — a `429` cujos cabeçalhos carregam `anthropic-ratelimit-unified-status: rejected` e, quando a conta for elegível, `anthropic-ratelimit-unified-slow-offer: treatment`. Nada é enviado antes daquela primeira parede 429; uma rajada 429 sem cabeçalhos unificados passa pelo caminho de resfriamento normal.

**Faixa de menor prioridade** (`lowPriorityMode`):

- Na parede 429 o executor aceita a oferta e imediatamente tenta novamente a** mesmo** conta com `anthropic-usage-limit: slow`; a pista permanece ativa até o `anthropic-ratelimit-unified-reset` anunciado (+ 60s grace) e cada solicitação nessa janela carrega o cabeçalho. O 429 interceptado nunca chega a `handleChatCore`, então a conexão é** não** colocado em cooldown e não é girado.
- `anthropic-ratelimit-unified-slow-status` nas respostas posteriores: `active` / `not_needed` mantenha a pista; `slot_busy` (429) ou um `529` espere o `anthropic-ratelimit-unified-slow-retry-after` do servidor (padrão 20s, limite 5–600s, ± 30% de jitter) e tente novamente, limitado por `anthropic-ratelimit-unified-slow-max-wait` (padrão 20 min, limite 1 min–6 h) — depois que a pista termina e um resfriamento de 10 minutos bloqueia a reaceitação. A espera é adicionalmente limitada pelo que resta do tempo limite de início do upstream da solicitação (`resolveFetchStartTimeout`, 10 min por padrão) menos uma margem de 5 s: sem esse limite, a espera máxima padrão de 20 minutos sobreviveria à solicitação e o sono seria abortado no meio da espera, trazendo à tona um `TimeoutError` em vez do elegante `max_wait` end + cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, um rollover de janela de 5h ou `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (que termina como `extra_usage` em qualquer status, já que o excedente pago agora cobre a parede) termina a pista; a resposta então flui para o caminho de resfriamento normal. `budget_exhausted` é lembrado até a redefinição orçamentária anunciada (≤ 8 dias).
- A verificação de parede é executada após as próprias tentativas intra-tentativas 400 do executor (edição de contexto, grampos thinking/effort, aprendizagem automática de parâmetros), de modo que uma parede 429 que apenas surge em uma dessas tentativas ainda é interceptada em vez de atingir o caminho de resfriamento.
- O estado está na memória por conexão (uma reinicialização custa uma parede extra 429 para ser aceita novamente).

**Redefinição do limite de sessão** (`autoLimitReset`, tentado antes da pista quando ambos estão ligados):

- bloco `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; quando `arm: "reset"` e `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` com `{ "program": "juniper_tide" }` (organização UUID de `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → a solicitação é repetida em velocidade total (sem cabeçalho lento). `already_used` / `not_offered` memoise `next_available_at` (padrão uma semana); qualquer falha recua 15 minutos. A redefinição é uma vez por semana e ainda conta para o limite semanal.

Guardas de regressão: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Aplicar redefinições bancárias automaticamente

**Escopo:** Conexões de assinatura Codex e Claude (OAuth).** Ativar** : a configuração `bankedResetAutoApply` está desativada e no modo `dry-run` por padrão (Configurações → AI → Aplicar redefinições bancárias automaticamente).

**Propósito:** gaste redefinições bancárias por conta própria quando uma conta atinge um limite de uso, em vez de esperar que um operador pressione "Resgatar" na página Limites do Provedor.

| Tipo de crédito (`creditTypes`) | O que é resgatado                                      | Onde corre                                                                  |
| ------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------- |
| `codexCredits`                  | Codex redefinir créditos                               | trabalho em segundo plano, a cada 60 s                                      |
| `claudeCredits`                 | subsídios bancários Claude (créditos `GRANT` )         | trabalho em segundo plano, a cada 60 s                                      |
| `claudeSessionReset`            | redefinição do limite de sessão semanal Claude (acima) | caminho da solicitação, por meio da mesma política da alternância por conta |

**Implementação:**

- Decisão pura (um conjunto de regras para ambos os caminhos): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Trabalho em segundo plano: `src/lib/services/bankedResetAutoApply.ts` (iniciado em `src/instrumentation-node.ts`)
- porta do caminho de solicitação Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, registrado por meio de `setClaudeLimitResetPolicy()` em `open-sse/services/claudeLimitReset.ts`
- História, limites e webhook: `src/lib/usage/bankedResetAudit.ts`
- Histórico API: `GET /api/settings/banked-reset-auto/history?limit=50` (autenticação de gerenciamento)

**Ordem de decisão** (a primeira regra com falha é o motivo registrado):

1. Recurso desativado, tipo de crédito desativado ou conta fora do escopo (`accountScope` `all` / `selected` mais o mapa `connections` por conta).
2. Fora do horário opcional UTC (`startHourUtc` > `endHourUtc` cruza a meia-noite).
3. Limites nas últimas 24 horas: `maxPerAccountPerDay` (1), `maxPerDay` (3) e `minSpacingMinutes` (30) entre quaisquer dois resgates.
4. Gatilho: uma janela `session` ou `weekly` murada (lida de `getQuotaWindowStatus().reachedThreshold`, não `isAccountQuotaExhausted()`, que apenas relata uma conta com cada janela gasta) ou um crédito expirando dentro de `expiringCreditHours` (24) em uma conta que usou pelo menos `expiringCreditMinUsedPercent` (50).
5. Proteção de reinicialização natural: pule quando a janela murada de 5 horas for reiniciada dentro de `sessionResetGuardMinutes` (90) ou a janela murada semanal dentro `weeklyResetGuardHours` (12).
6. Piso semanal: pule uma redefinição de 5 horas quando o restante semanal estiver abaixo de `weeklyFloorPercent` (10).
7. Modo `last-resort` : pule enquanto outra conta no escopo do mesmo provedor tiver pelo menos `poolHeadroomPercent` (10) restante em ambas as janelas. Os gatilhos de crédito expirado contornam isso.
8. `dry-run` registra uma linha e não resgata nada; `last-resort` e `eager` resgatam.

A falta de dados de cota nunca desbloqueia um resgate: um tempo de redefinição desconhecido ou saltos de uso semanal.

**Redefinição da sessão Claude :** com o recurso desativado ou `claudeSessionReset` desativado, a alternância `autoLimitReset` por conta decide exatamente como antes. Com ambos ativados, o recurso substitui as alternâncias por conta: uma conta no escopo pode reivindicar apenas quando a política permitir, e no modo `dry-run` nenhuma reivindicação é feita.

**Segurança:** o trabalho resgata no máximo um crédito por tick, decide antes de listar os créditos (uma conta ignorada nunca é listada), usa chaves de idempotência `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` e recua uma conta por 1 h após uma listagem ou resgate com falha. Cada decisão de resgate, falha e simulação é gravada em `audit_log` (`action: "bankedReset.redeem"`, sem tokens ou IDs de crédito); os limites são contados a partir dessas linhas, para que sobrevivam às reinicializações. Resgates bem-sucedidos também acionam o webhook `provider.reset_redeemed`.

Guardas de regressão: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinidade de sessão (#7274)

**Escopo:** uma sessão de cliente (cabeçalho `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) fixada em uma conexão, por** qualquer** provedor.

**Propósito:** manter um agente multiturno (Claude Code, auxiliar, agentes personalizados) na mesma conta em todas as solicitações, reduzindo a perda de contexto entre contas e repetidos 429s de inicialização a frio em provedores com estado de sessão por conta.

**Implementação:**

- resolução TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Novos pinos: `fill-first`, `priority` e `cost-optimized` fixam uma nova sessão na primeira conta elegível em ordem de prioridade (ignorando contas em seu limite de simultaneidade), para que as prioridades mais baixas permaneçam somente para failover. `expiry-first` com `expiryFirstOrder: "deadline"` fixa-o na conta cuja cota é redefinida primeiro. As outras estratégias de conta, e `expiry-first` em sua ordem `rate` padrão, fixam-na na conta usada menos recentemente (`startsNewSessionsOnLru()`).
- Extração de cabeçalho (genérico, qualquer provedor): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tabela de pinos persistentes: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Configuração: `sessionAffinityTtlMs` ( TTL global em ms, `0` desabilita) — `src/lib/db/settings.ts`. Renomeado do `codexSessionAffinityTtlMs` somente do Codex pela migração `124_generic_session_affinity_ttl.sql`, que transporta qualquer Codex TTL configurado anteriormente como o novo padrão.

Antes de #7274, `resolveSessionAffinityTtlMs()` foi hard-bailed para `0` para todos os provedores, exceto `codex`, portanto, a configuração TTL (e os cabeçalhos de sessão) não teve efeito em nenhum outro lugar, mesmo que o mecanismo de fixação e a extração de cabeçalho já fossem independentes do provedor. A correção removeu esse retorno antecipado; o TTL agora se aplica uniformemente a todos os provedores, uma vez definidos globalmente acima de `0`.

Os três cabeçalhos de afinidade de sessão nunca são encaminhados upstream. Os executores — constroem seus próprios cabeçalhos upstream do zero, em vez de passar os cabeçalhos do cliente, portanto, isso permanece apenas um ID de correlação interna.

### Failover após uma credencial revogada (`revokedCredentialFailover`)

**Escopo:** uma solicitação de cliente (cada alvo de uma solicitação combinada a compartilha). Aceitar; ausente ou `any-account` mantém o failover padrão.

**Propósito:** quando uma conta responde com uma classe de revogação 401 (`token_invalidated`, `token_revoked`, um token de atualização rejeitado, uma conta desativada), o roteador padrão reproduz a solicitação na próxima conta. Para licenças OAuth que compartilham um espaço de trabalho upstream (por exemplo, várias licenças ChatGPT Business/Team ), isso reproduz uma conversa iniciada no assento revogado em uma licença irmã do mesmo espaço de trabalho. Os operadores que preferem apresentar o 401 podem limitar ou desativar esse failover.

- Configuração: `revokedCredentialFailover: { mode, providers }` — `mode` é `any-account` (padrão), `other-workspace` (ignorar contas com o mesmo `providerSpecificData.workspaceId`, o valor Codex envia como `chatgpt-account-id`) ou `none` (nenhuma outra conta do provedor; o cliente recebe o 401). `providers` substitui `mode` por ID do provedor. Esquema: `src/shared/validation/settingsSchemas.ts`; resolução: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Aplicação: `src/sse/handlers/chat/revokedCredentialFailover.ts` (classificador e proteção com escopo de solicitação), conectado ao `handleSingleModelChat` em `src/sse/handlers/chat.ts`. Um alvo combinado que o guarda bloqueia é respondido localmente com `revoked_credential_failover_blocked`, um código com escopo de solicitação, para que a conta que ele nunca discou não seja resfriada.
- Somente o failover na solicitação é alterado. A conta revogada ainda é marcada por `markAccountUnavailable` e pelo caminho de atualização como antes, e uma solicitação posterior é roteada normalmente. Contas sem ID de espaço de trabalho nunca são tratadas como compartilhando um; use `none` quando isso for muito permissivo.

Guarda de regressão: `tests/unit/revoked-credential-failover.test.ts`.

### Locações exclusivas de conexão de sessão gerenciada

**Escopo:** um HTTP client/session gerenciado ativo possui uma conexão OmniRoute elegível.

**Propósito:** fornece propriedade de conexão exclusiva e durável para clientes que precisam de uma barreira de roteamento rígido entre solicitações. Isso difere da afinidade de sessão, que é uma preferência de continuidade suave: uma concessão exclusiva persiste no estado do ciclo de vida em SQLite, impõe a exclusividade global do proprietário ativo e da conexão ativa e rejeita uma geração obsoleta antes do envio do provedor.

O recurso é opcional por chave API. Uma chave gerenciada deve ter o escopo `lease:exclusive` e uma lista `allowedConnections` explícita e não vazia. Qualquer cliente HTTP pode usar o terminal do ciclo de vida; nenhum nome de cliente, agente de usuário, provedor, método OAuth ou modelo é necessário. O arrendamento possui uma conexão, não um modelo, portanto, uma alteração de modelo mantém a ligação enquanto a conexão permanece normalmente elegível. As regras normais de modelo, cota, integridade, resfriamento e lista de permissões permanecem válidas e podem fazer a transição da mesma geração para outra conexão gratuita qualificada.

O ciclo de vida é `POST /api/v1/session-leases` com ações JSON `acquire`, `renew` e `release`. As solicitações de inferência gerenciada apresentam o valor `X-OmniRoute-Lease-Owner` opaco e `X-OmniRoute-Lease-Generation` exato. O proprietário usa `vlo_` seguido por 43 caracteres base64url; apenas seu hash SHA-256 é armazenado. Cada barreira de despacho final também vincula a chave API autenticada ID e a conexão ativa ID. Os cabeçalhos de controle de arrendamento são removidos dos logs, dos instantâneos de solicitação retidos e dos cabeçalhos do executor upstream.

Se o roteamento comum tiver candidatos gerenciados elegíveis, mas cada candidato livre estiver ocupado por um arrendamento ativo estrangeiro, OmniRoute retornará HTTP `429`, código de capacidade de arrendamento indisponível, um estado de espera por capacidade e um `Retry-After` limitado derivado do primeiro vencimento relevante. A elegibilidade vazia comum não é contenção de arrendamento e mantém sua semântica de erro de roteamento existente.

Os mecanismos relacionados permanecem separados:

- A ocupação da sessão OAuth é uma distribuição suave local do processo para contas OAuth.
- Os semáforos de conta concedem permissões de simultaneidade de solicitação e terminam quando uma solicitação é concluída.
- Locações de sessões gerenciadas exclusivas são propriedade de ciclo de vida durável com limite de geração.

---

## 3. Bloqueio de modelo

**Escopo:** provedor + conexão + modelo triplo.

**Escopo principal por status:** o status de falha decide em qual chave um bloqueio grava (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — uma cota ou sinal de autorização — bloqueia o** família de cota** : para codex todo o escopo `codex` / `spark` (cada modelo `gpt-5*` da conexão), para outros provedores `getQuotaScopedModelForProvider()`.
- `404` bloqueia o modelo simples (`getModelLockKey()` estreita `not_found`).
- Qualquer outro status — `5xx` transport/server falhas e OmniRoute sintetizado pelo próprio `502` da validação de qualidade — bloqueia o** exato** somente tupla provider/connection/model. Um fluxo ruim em um modelo não é evidência da cota da conta; antes desta regra, uma resposta vazia em `codex/gpt-5.6-luna` removia todos os modelos `gpt-5*` daquela conexão do roteamento por 2 a 30 minutos (escalando) enquanto sua cota permanecia intacta.
- A opção `scope` explícita do chamador sempre vence (Antigravity passa `"exact"`).

**Propósito:** evite desabilitar uma conexão inteira quando apenas um modelo estiver indisponível ou com cota limitada.

**Exemplos:**

- Provedores de cotas por modelo retornando 429
- Provedores locais retornando 404 para um modelo ausente
- Falhas de permissão mode/model específicas do provedor (por exemplo, modos Grok )

**Implementação:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Painel de resfriamento do modelo (v3.8.0)

UI: Configurações de resfriamento do modelo → (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Lista bloqueios ativos com: provedor, conexão, modelo, motivo, expiresAt. Os operadores podem reativar manualmente um modelo do cartão.

**REST API:**

- `GET /api/resilience/model-cooldowns` — lista bloqueios ativos
- `DELETE /api/resilience/model-cooldowns` — reativação manual. Corpo: `{provider, connection, model}`. Autorização: gerenciamento.

### Gerenciador de resfriamento

UI: Monitorando o gerenciador de resfriamento → (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Uma página para cada conexão que está fora do roteamento por um motivo transitório, em vez de abrir cada página do provedor. Ele lista os tempos de espera de conexão, bloqueios de modelo e estados de terminal, limpa-os por conexão, para uma seleção ou para todas as conexões de um provedor e edita as regras de tempo de espera mais ajustadas: `streamStallCooldown.enabled` e o resfriamento base OAuth / chave API `connectionCooldown` e etapas máximas de espera (salvas por meio `PATCH /api/resilience`). Os estados terminais (`banned`, `expired`, `credits_exhausted`) são listados, mas nunca apagados aqui.

O** Regras de resfriamento de erros** card na mesma página edita as regras de erro do operador (`settings.providerErrorRules`) e os padrões genéricos por provedor (`settings.providerErrorDefaults`) por meio de `PATCH /api/settings` — consulte "Regras declaradas pelo operador" em §7 para saber como elas correspondem. As durações são padrão (sem resfriamento explícito), 30 minutos, 1 hora, 5 horas, 24 horas ou um personalizado de 1 a 43.200 minutos (30 dias).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autenticação: gerenciamento):

- conexões `GET /api/resilience/cooldowns[?provider=]` — com status, tempo de espera restante, nível de espera, último tipo de erro e bloqueios de modelo (sem credenciais)
- `POST /api/resilience/cooldowns` — corpo `{connectionIds: string[]}` ou `{all: true, provider?}`; retorna `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Configurações de bloqueio UI + recuperação de queda de sucesso (v3.8.23)

O bloqueio do modelo passou de um comportamento codificado sempre ativo para um recurso opcional totalmente configurável com seu próprio cartão de configurações e um caminho de recuperação de autocorreção.

**Cartão de configurações:** Configurações → Bloqueio de modelo (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Isso é** distinto** do `ModelCooldownsCard` somente leitura acima (que _lista_ apenas os bloqueios ativos) — a nova placa _configura os parâmetros_. Os padrões estão em `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Contexto                | Padrão                           | Significado                                                                   |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------------------- |
| `enabled`               | `false`                          | O bloqueio do modelo — de alternância principal é** desativado por padrão** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Status upstream que contam como uma falha no escopo do modelo.                |
| `baseCooldownMs`        | `120_000` (120 s)                | Duração do bloqueio inicial para a primeira falha.                            |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Limite o tempo de espera escalonado.                                          |
| `maxBackoffSteps`       | `10`                             | Etapas máximas de escalonamento de retirada exponencial.                      |
| `useExponentialBackoff` | `true`                           | Se as falhas repetidas aumentam exponencialmente o tempo de espera.           |

As configurações persistem no armazenamento de configurações normais e são validadas por meio do esquema de configurações de resiliência; a placa prende `baseCooldownMs`/`maxCooldownMs` (com `maxCooldownMs ≥ baseCooldownMs`) e `maxBackoffSteps`.

**Recuperação de decadência de sucesso:** recuperação é** não** expiração puramente do temporizador. Uma resposta saudável faz com que a contagem de falhas do modelo volte para baixo, de modo que um modelo que se recuperou no meio da janela pare de escalar (e limpe) antes que seu cronômetro o fizesse. Em um alvo de combinação bem-sucedido, `open-sse/services/combo.ts` chama `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), que** metades** o `failureCount` armazenado (`Math.floor(failureCount / 2)`); quando atinge `0` a entrada de bloqueio é totalmente excluída. A contraparte `recordModelLockoutFailure()` incrementa a contagem (e aumenta o tempo de espera) em falhas dentro da janela de escalonamento. Essa queda de sucesso é um acréscimo à expiração simples do temporizador — qualquer caminho pode reativar um modelo.

### Cooldown do modelo Cross-Key (opcional, desativado por padrão)

**Escopo:** modelo + do provedor, em cada connection/key desse provedor.

**Propósito:** impedir que uma única interrupção upstream transitória seja multiplicada pelo tamanho do pool de chaves. Quando várias chaves distintas de um provedor respondem ao mesmo modelo com um erro transitório do servidor, a rotação pelas chaves restantes apenas queima todas as tentativas na mesma falha. Uma vez que o guarda é acionado, ele esfria o modelo nas teclas ALL por um curto período, de modo que o roteamento avança para um modelo irmão ou alvo imediatamente; outros modelos do mesmo provedor permanecem elegíveis.

**Implementação:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), registrado de `markAccountUnavailable()` em `src/sse/services/auth.ts`, consultado por `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` em `open-sse/services/accountFallback.ts`, e limpo por `clearModelLock()`, `decayModelFailureCount()` (resposta saudável) e `clearAllModelLockouts()`. `scanTransientModelLock()` e o auxiliar de resfriamento combinado classificam o motivo `cross_key_model_cooldown` como transitório para esperas curtas de novas tentativas combinadas.

**Invariantes:**

- Desligado, a menos que `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (padrão `false`).
- Viagens somente após >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (padrão `2`)** distinto** `connectionId` s falham no mesmo `(provider, model)` com um status de qualificação dentro de `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (padrão `120000`).
- Uma chave que falha repetidamente nunca a desarma; a janela de falha é redefinida quando o resfriamento é acionado.
- `429` nunca é contado, mesmo que esteja listado; apenas códigos 5xx transitórios são aceitos (padrão `502,503,504`).
- A duração do resfriamento é `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (padrão `45000`); a expiração é lenta e failures/entries obsoleto é removido na leitura e gravação, com um mapa limitado para que o estado não possa vazar memória.
- Filtro de provedor opcional: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (IDs canônicos separados por vírgula, desmarque = todos os provedores).

Guarda de regressão: `tests/unit/cross-key-model-cooldown.test.ts`.

**Estado:** bloqueios são mantidos** na memória** ( `Map` s por processo de `ModelLockoutEntry` codificados por `provider:connectionId:model`, bloqueios de escopo exato por `provider:connectionId:exact:model`), não persistidos no DB — eles são perdidos na reinicialização. As _configurações_ são persistidas; o _estado_ de bloqueio ativo é efêmero.

---

## 4. Controle de simultaneidade de cota-compartilhamento (v3.8.36)

As contas de assinatura (GLM, MiniMax, etc.) geralmente aceitam apenas ~ 1–3 solicitações simultâneas; exceder isso aciona 429s e cooldowns. Isto é agudo sob** quota-partilha** (`qtSd/…`) combos, onde várias chaves API compartilham uma conta upstream. Três camadas evitam que uma conta compartilhada seja inundada.

### Limite de simultaneidade por conexão (`max_concurrent`)

Cada conexão de provedor pode declarar um teto `max_concurrent` (`provider_connections.max_concurrent`, definido na conexão modal / API / DB). Deixe-o vazio sem limite. Este é o botão único que aciona a camada de serialização abaixo de — e configure-a para a simultaneidade real da conta (por exemplo, GLM ~ 1, MiniMax ~ 2).

Em uma combinação com uma estratégia ordenada, um alvo cujas conexões estão todas no seu limite é ignorado enquanto outro alvo pode atender a solicitação. Quando uma etapa não nomeia nenhuma conexão, a estratégia de conta do provedor escolhe entre as conexões que ainda possuem slot. Quando ninguém consegue, ou quando o combo tem um único alvo, uma etapa que não nomeia nenhuma conexão aguarda um slot. Uma etapa que nomeia sua conexão, ou que a estratégia se expande para um alvo por conexão, não espera a menos que seu provedor tenha sua própria fila de contas: quando cada etapa é ignorada dessa forma, a resposta é `429 concurrency_limited`. Com `queueDepth` acima de `0` no combo, ambos os tipos de passo aguardam `queueTimeoutMs` por um slot antes que o combo prossiga.

### Limites de simultaneidade por modelo (`modelConcurrency`)

Uma conexão também pode declarar limites exatos de simultaneidade por modelo dentro de seu mapa `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Defina-o no modal de conexão (** O limite de taxa substitui os limites de simultaneidade → por modelo** , um `model=cap` por linha) ou via `PATCH /api/providers/[id]` com o mesmo formato JSON. Semântica chave:

- **Em toda a conexão versus específico do modelo:** `maxConcurrent` continua sendo o teto compartilhado para toda a conexão. Quando ambos se aplicam, ambas as portas são adquiridas atomicamente na mesma porta composta (`global → provider → account → model`); o comportamento efetivo é o limite aplicável mais estrito.
- **Correspondência exata da chave do modelo:** a chave é a string do modelo passada ao executor após a resolução de roteamento — normalmente o ID do modelo upstream simples (`glm-5`), não um alias `provider/model` do lado do cliente (`zai/glm-5` não corresponde `glm-5`). Os valores são limites máximos de solicitações simultâneas de número inteiro positivo.
- **Enfileiramento local, sem descoberta:** solicitações em excesso são enfileiradas localmente com a semântica queue/timeout existente (erros de admissão `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` digitados). OmniRoute não descobre nem infere a política upstream. — ele impõe os limites exatos que o operador configurou. Um modelo saturado nunca desativa o provedor e nunca cria um bloqueio permanente do modelo; o comportamento upstream 429/cooldown/fallback continua sendo o backstop de erro.
- **Escopo por conexão e por processo:** caps são por conexão de banco de dados e mantidos na memória, portanto, duas conexões que reutilizam a mesma chave API upstream não são coordenadas entre si.
- **Não configurado significa inalterado:** omitir o mapa (ou deixar o campo do painel em branco) não adiciona nenhuma porta de modelo. Exemplo de configuração sem declarar qualquer limite de provedor universal:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Limite de solicitação diária por conexão (`rpd`)

`rateLimitOverrides.rpd` limita quantas solicitações de bate-papo uma conexão envia por dia. Defina-o no modal de conexão (** O limite de taxa substitui → RPD** ) ou através do API; `0` ou um campo em branco significa sem limite:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Reiniciar:** `rolling` (padrão) conta as últimas 24 horas; `fixed` começa um novo dia em `rpdResetTime` (UTC, padrão `00:00`).
- **Janela:** `rpdWindowHours` (1–24, padrão 24) encurta o período que o limite cobre. Rolar conta tantas horas atrás. Corrigida a contagem de janelas desse comprimento a partir de `rpdResetTime` e iniciando ali todos os dias: `5` a partir de `00:00` zera às 05, 10, 15, 20 e 00 h.
- **O que conta:** todas as tentativas de bate-papo entregues ao provedor, incluídas as que falharam e os testes do modelo do painel. Uma solicitação recusada pela fila local devolve seu slot.
- **Na tampa:** a conexão obtém `rate_limited_until` = sua próxima redefinição e a solicitação vai para outra conta ou destino de combinação. Sem sobrar nada, o cliente recebe um erro de limite de taxa. É uma recusa local: sem falha de disjuntor, sem bloqueio de modelo.
- **Mudando a tampa** levanta a pausa que o antigo escreveu e mantém a contagem. Um tempo de espera mais longo definido pelo provedor nunca é reduzido ou aumentado.
- **Reiniciar:** as contagens são mantidas em `key_value` (namespace `rpdCounters`), gravadas em 15 segundos e no desligamento.

### Serialização de solicitação de cota compartilhada

Quando um despacho de cota compartilhada tem como alvo uma conexão que declara um `max_concurrent` positivo, solicitações simultâneas para esse** conta** são serializados através de um semáforo por conexão (chave `qsconn:<connectionId>`): solicitações em excesso** espere na fila** em vez de inundar a conta. Isso é** falha aberta** — uma fila saturada ou tempo limite prossegue sem um slot, em vez de rejeitar uma solicitação despachável. Ativar** Configurações → Resiliência → Simultaneidade de cota compartilhada por conexão** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, padrão ativado). Sem um limite `max_concurrent` o comportamento permanece inalterado.

> A porta de roteamento de cota-compartilhamento (`selectQuotaShareTarget`, DRR + P2C) é aberta em caso de falha e apenas _desprioriza_ uma conexão at-cap — com um pool de conexão única que não pode ser limitado, então esse semáforo é o que realmente contém a inundação.

### Nova tentativa com reconhecimento de resfriamento combinado

Para cada estratégia de combinação, exceto round-robin, fusão e pipeline (quando habilitado), uma solicitação que cristalizaria um 429 para um resfriamento transitório SHORT espera e reenvia em vez de retornar o 429 — isso cobre janelas TPM/RPM da classe Gemini (~ 60s retry-after) em combos de vários modelos, por exemplo, ambos os alvos de um combo de 2 modelos atingindo um limite de taxa por modelo. Delimitado por `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) em** Configurações → Resiliência** ; `COMBO_COOLDOWN_WAIT_*` env vars define os padrões até que um valor seja salvo lá. Ele nunca espera por motivos `quota_exhausted` (bloqueado até meia-noite) ou auth/not-found. Com `comboTimeoutMs` definido, uma espera que não pode terminar antes desse prazo não começa (#18998): o combo responde imediatamente com sua resposta do terminal em vez de um `COMBO_TIMEOUT` 504.

Um alvo cujo bloqueio expirou enquanto um alvo mais lento ainda recusava já está livre, então o combo inicia uma rodada extra de uma vez em vez de esperar pela mais lenta. A rodada extra não conta para `maxAttempts`, mas suas chamadas contam para `maxGlobalAttempts`. Se falhar, a próxima espera será para os destinos que ainda estavam bloqueados quando foi iniciado, e essa espera conta. Não há rodada extra quando nenhuma espera é permitida ou quando `comboTimeoutMs` sai menos tempo do que a última rodada.

O round-robin ainda usa essa espera por uma vez do Codex nativo fixada em uma conexão.

Um combo pode ser desativado com `config.comboCooldownWaitEnabled: false`. Apenas `false` literal desativa essas esperas combinadas compartilhadas (resfriamento pós-despacho e esperas circuit-open/model-lock pré-despacho) e sua extensão de tempo limite de orçamento de espera. Missing ou `true` preserva a política global; `true` não pode ativar a espera desabilitada globalmente. Um `targetTimeoutMs` explícito ainda vence. Essa desativação não altera a espera de pré-despacho separada do código nativo do Codex.

A mesma porta cobre o caso de pré-despacho (#16319): quando cada alvo de um combo é ignorado antes de qualquer tentativa ser feita porque seu modelo fica em um bloqueio transitório curto, o caminho de tentativa zero aguarda o bloqueio sob os mesmos limites e reenvia, em vez de responder a um `503 ALL_TARGETS_SKIPPED` sem dicas. Quando nenhuma espera é permitida (teto, tentativa ou orçamento esgotados, ou recurso desativado), a resposta do terminal é atualizada para `429 rate_limit_error` transportando `retry_after` / `reset_at` a partir da primeira expiração transitória do bloqueio; Os bloqueios de cota, autenticação e não encontrado mantêm o 503 sem dicas.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Controle de Admissão da Fila de Requisições (v3.8.49 · issue #6593)

**Escopo**: a fila local de rate limit por provedor+conexão (`open-sse/services/rateLimitManager.ts`,
respaldada pelo Bottleneck), uma camada abaixo dos três mecanismos acima.

**`maxWaitMs` limita a espera na fila; `executionMaxWaitMs` limita a execução.**
Os dois são deliberadamente separados, e nenhum alimenta o outro.

`resilienceSettings.requestQueue.maxWaitMs` é o **orçamento de espera na fila**: ele
cobre a espera por um slot do provedor e depois a permanência em QUEUED, e seu
temporizador é limpo no momento em que o job sai de QUEUED e começa a executar
(`rateLimitManager.ts`, `wrappedFn`). Uma requisição que o excede nunca chega
ao upstream. Padrão 30000ms, fornecido por `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
em `src/lib/resilience/settings.ts` e fixado por
`tests/unit/ratelimit-admission-control-6593.test.ts`, de modo que uma alteração nele
deixa esse teste vermelho em vez de deixar este parágrafo silenciosamente desatualizado.

`resilienceSettings.requestQueue.executionMaxWaitMs` é o que o Bottleneck
recebe como o `expiration` do job, cujo temporizador só inicia após o despacho. É
uma salvaguarda para executores sem um timeout de upstream próprio, e é
elevado ao timeout de início de fetch do próprio executor quando este é mais longo,
de modo que não pode cortar uma resposta saudável em andamento. Padrão 600000ms (10 min).

Alimentar o orçamento da fila no `expiration` era o que costumava matar gateways não incrementais
no meio do voo — eles rodam legitimamente por minutos antes dos primeiros bytes —
e é por isso que uma expiração é exposta como `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) enquanto o orçamento da fila carrega o
código de timeout da fila. Sobrescreva qualquer um deles via `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ou pelo dashboard
(**Settings → Resilience**). Ambos são restringidos ao intervalo de 1ms–24h quando normalizados.

**Precedência, para ambos:** a variável de ambiente só fornece o _padrão_. Um valor
persistido em `resilienceSettings.requestQueue` (dashboard / patch de API, armazenado
em `key_value`) prevalece sobre ela, e um
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` por conexão prevalece sobre esse. Definir
a variável de ambiente em uma implantação que já possui um valor persistido, portanto,
não muda nada — limpe ou atualize a configuração persistida em vez disso.

A permanência na fila é limitada pelo `maxWaitMs`; o `maxQueueDepth` abaixo limita quantos
chamadores podem estar enfileirados ao mesmo tempo.

**Retries declarados no corpo: ritmo vs bloqueio.** Um corpo 429 pode indicar sua própria espera
(`RetryInfo.retryDelay` do Gemini, texto "retry after Ns"), que o
`updateFromResponseBody` lê. Uma espera que cabe no `maxWaitMs`
da conexão é ritmo: o limitador esvazia seu reservatório por esse tempo e as chamadas
enfileiradas são despachadas quando ele se reabastece. Uma espera mais longa que o
`maxWaitMs` não é algo que a fila possa aguardar até o fim — o Gemini responde a uma
cota diária esgotada com `retryDelay: "86399s"`. O `Retry-After` retransmitido
no 429 reconstruído (#16528) já faz com que o motor de fallback bloqueie o modelo durante
essa janela, mas pausar o limitador por causa dela também ainda travaria qualquer
chamada que chegasse à chave mais cedo (após um reset de resiliência, por exemplo) por
todo o `maxWaitMs`. Quando tal espera vem de um detalhe `RetryInfo`
tipado do Google (a proveniência `google_rpc_retry_info`) e o limitador da chave
já tem escopo no modelo (veja `getLimiterKey`), o 429 passa a ser um
bloqueio de modelo naquela conexão (`lockModelForLongBodyRetry` em
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, limitado a 24h), e o
limitador permanece sem pausa. A seleção de conta pula com base nesse bloqueio via
`isModelLocked()`, e o mesmo acontece com o gate de pré-despacho do combo para alvos fixados
na conexão. No antigravity, cujo limitador é por família de cota, o bloqueio é
no modelo exato, como seus outros bloqueios de cota. O nome que o cliente solicitou
também é bloqueado quando um alias o resolveu para aquele modelo, porque essas
verificações usam o nome solicitado; ele é bloqueado de forma exata (`lockExactModel`),
de modo que um alias que cruza uma família de cota do antigravity ou um escopo do codex
nunca bloqueia o seu próprio. Uma dica em prosa, um `retryDelay` não tipado ou um
limitador compartilhado pela conexão inteira mantém a pausa. Quando o limitador que o
caminho do 429 acabou de reconstruir realmente pausa, um chamador cujo tempo restante
na fila termina antes do fim da pausa é rejeitado imediatamente com o código de
timeout da fila (`checkLimiterPause`), em vez de aguardar esse tempo se esgotar;
o fim registrado é ancorado antes de o limitador ser construído, onde o Bottleneck
inicia seu relógio de reabastecimento, e qualquer alteração posterior no reservatório
o esquece. Coberto por `tests/unit/rate-limit-long-body-retry-lockout.test.ts` e
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — limite de admissão opcional (novo).** `resilienceSettings.requestQueue.maxQueueDepth`
limita quantas requisições podem ficar enfileiradas (ainda não despachadas) para um
provedor+conexão ao mesmo tempo. Quando a fila já contém `maxQueueDepth`
requisições, uma nova requisição é rejeitada de forma rápida com um erro tipado
`code: "RATE_LIMIT_QUEUE_FULL"` **antes** de chegar a `limiter.schedule()`
— então a rejeição é barata e acontece antes de qualquer trabalho posterior de
compressão de prompt / tradução para essa requisição. Padrão `0` =
desabilitado, preservando o comportamento existente de fila ilimitada; limitado a 0–100000.
Sobrescreva via `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ou
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/patch de API).

A verificação de admissão em si é uma função pura
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), portanto
pode ser testada unitariamente sem um limitador Bottleneck real.

> O RFC que abriu #6593 também propôs uma flag
> `bypassCompressionOnRateLimit`. O pipeline
> `open-sse/services/compression/` deste repositório é de compressão de
> prompt/contexto na requisição de saída para o LLM (`chatCore.ts`, em
> torno do bloco `resolveCompressionSettings`/`selectCompressionStrategy`),
> e não compressão de resposta HTTP em corpos 429 sintetizados — não existe
> um caminho de código correspondente para uma flag de bypass literal. Essa
> etapa de compressão de prompt também é executada atualmente _antes_ de
> `withRateLimit()` no pipeline de requisição, portanto reordená-la para
> ignorá-la em uma rejeição de fila cheia é uma mudança separada e maior do
> que o escopo desta issue; ela foi intencionalmente **não** implementada
> aqui e fica como trabalho futuro, caso a economia de CPU valha o risco da
> reordenação.

### Rede de Segurança de Ativação Automática de Rate-Limit e Proteção de Conexão (`rateLimitProtection`)

**Rede de segurança de ativação automática** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, padrão `true`):
Por padrão, o OmniRoute ativa automaticamente a proteção de fila de rate-limit para todas as conexões ativas de provedores de chave de API (`getProviderCategory(provider) === "apikey"`). Isso garante que as requisições recebidas destinadas a chaves de API upstream sensíveis a limite de taxa sejam enfileiradas e limitadas pelo Bottleneck, em vez de estourarem em erros 429 no upstream. A rede de segurança pode ser sobrescrita pela variável de ambiente `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` desativa, `true`/`1`/`on` força a ativação), que tem precedência sobre a configuração persistida do painel (**Configurações → Resiliência** / `PATCH /api/resilience`).

**Semântica do `rateLimitProtection` por conexão:**
A proteção de rate-limit por conexão é controlada pelo campo booleano `rateLimitProtection` nas conexões de provedor (persistido como `rate_limit_protection` no SQLite):

- **Ativado explicitamente (`rateLimitProtection === true`)**: a proteção de rate-limit está explicitamente ativada para esta conexão, independentemente da categoria do provedor ou de a rede de segurança de ativação automática estar ligada.
- **Desativado explicitamente (`rateLimitProtection === false`)**: desativa a proteção explícita, mas **não** exclui uma conexão ativa de chave de API da rede de segurança global de ativação automática. Em `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` e `undefined` são equivalentes: apenas `rateLimitProtection === true` é tratado como uma sobrescrita explícita. Se `rateLimitProtection` for `false` (ou não estiver definido), uma conexão ativa de chave de API ainda corresponde à condição de ativação automática e permanece protegida contra rate-limit.
- **Sem opt-out por conexão**: atualmente, um operador não pode expressar "esta única conexão ativa de chave de API deve rodar sem proteção de fila de rate-limit" mantendo a ativação automática ativa para as demais. Para rodar conexões de chave de API completamente sem filas de rate-limit, a rede de segurança deve ser desativada globalmente (`RATE_LIMIT_AUTO_ENABLE=false` ou `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Caminhos de escrita suportados:**

- **`POST /api/rate-limits`**: o caminho de escrita de gerenciamento suportado para alternar o `rateLimitProtection` de uma conexão (`{ connectionId: string, enabled: boolean }`). Chamá-lo com `enabled: true` ativa a proteção explícita; chamá-lo com `enabled: false` remove a proteção explícita (embora conexões ativas de chave de API permaneçam cobertas pela rede de segurança global, caso a ativação automática esteja ligada).
- **`PUT /api/providers/[id]`**: deliberadamente **não** aceita nem altera `rateLimitProtection` (#11278). Atualizar os metadados da conexão de provedor via `PUT /api/providers/[id]` nunca mudará o estado persistido da proteção de rate-limit.

---

## 6. Watchdog de taxa de transferência de fluxo lento (#9709)

O `resilienceSettings.streamRecovery.throughputWatchdog` guard opcional detecta um upstream que ainda está enviando pedaços, mas produzindo saída do assistente abaixo da taxa de saída útil configurada. É deliberadamente diferente do tempo limite de inatividade: pulsações e metadados não redefinem o cronômetro e não contam como progresso. Também é diferente do prazo de tentativa difícil (#9153), que permanece um limite de segurança absoluto, independentemente da qualidade da saída.

O watchdog requer um período de aquecimento seguido por uma janela contínua completa antes de poder abortar. Ele conta deltas de texto de eventos de saída API de conclusões e respostas de bate-papo (um proxy de byte UTF-8 conservador), ignora eventos somente de uso e vazios e suspende o julgamento enquanto eventos de chamada de ferramenta ou de raciocínio estão em andamento. Ele está desabilitado por padrão e pode ser habilitado com `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (esse valor env apenas propaga o — padrão e um booleano `resilienceSettings.streamRecovery.throughputWatchdog.enabled` salvo vence; consulte a nota de precedência env-vs-dashboard no início deste guia); a janela, o aquecimento, a taxa mínima e a saída mensurável mínima são limitados pela camada normal de normalização das configurações de resiliência.

Quando ativado, uma interrupção do watchdog é aplicada somente à tentativa upstream ativa. Antes de qualquer byte visível para o cliente, o caminho de recuperação antecipada da mesma conta existente pode reabrir a tentativa. Após a confirmação, o fluxo nunca é reproduzido cegamente; apenas o contrato de continuação seguro existente no meio do fluxo pode costurar um sufixo. A finalização permanece única, portanto, a contabilização do uso e a liberação do semáforo não são duplicadas.

---

## 7. Reafirmação de status upstream (erros de cota incorretos)

**Escopo:** um gateway upstream que relata o esgotamento temporário da cota com o status HTTP errado.

**Propósito:** corrija uma classificação BEFORE de status enganosa, para que os consumidores downstream (mecanismo de fallback, agregação combinada, resposta voltada ao cliente) vejam a verdadeira natureza repetível da falha.

Alguns gateways sinalizam o esgotamento da cota TEMPORARY com um status HTTP não repetível. `agentrouter.org` retorna `403` (às vezes `400`) com um corpo chinês (`用户额度不足` / `额度不足`) em vez do padrão `429`. Clientes como Claude Code tratam `403` como permanente e abortam a sessão e, sem correção, o mecanismo substituto o classificaria como `AUTH_ERROR` em vez de um evento de cota.

**Implementação:**

- Correspondente + do registro: `open-sse/config/upstreamStatusRestatement.ts` — uma lista de regras por provedor (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), correspondida via `applyStatusRestatement()`.
- Site de chamada: o bloco `providerFailure:` em `open-sse/handlers/chatCore.ts` (em torno da linha 3654), logo após `parseUpstreamError()` analisar uma resposta upstream com um erro HTTP status (`!providerResponse.ok`) e antes de qualquer classificação ser executada, para que cada consumidor downstream veja o status corrigido. Erros incorporados dentro de um fluxo `200` SSE seguem um caminho separado e posterior de análise de fluxo e são** não** coberto por este gancho hoje — uma limitação conhecida, ainda não necessária para o status incorreto do roteador do agente (que surge como um erro HTTP status).
- Elegibilidade para novas tentativas: `429` está em `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), portanto, um erro reformulado carrega uma janela de nova tentativa real em vez de aparecer como um `403` morto.
- O `defaultRetryAfterMs` `60s` sintético (`upstreamStatusRestatement.ts`) é apenas o que a resposta reformulada diz ao** cliente** ; não é em si a duração cooldown/lockout interna — da conexão que é governada separadamente por qualquer mecanismo que realmente lide com o erro reformulado (retirada escalonada do Connection Cooldown, §2, `3s` base para provedores de chave de API; ou bloqueio de modelo, §3, para provedores de cota por modelo, como agentrouter). O roteador pode se tornar elegível para novas tentativas internamente antes da janela dos anos 60 que anuncia ao cliente — espaço intencional, não um bug.

Erros permanentes ( `无权访问模型` — do agente router sem acesso a este modelo) são NEVER reafirmados: `excludeMarkers` veta a regra mesmo quando `textMarkers` atinge, então o erro mantém seu status original e nada tenta novamente para sempre. A regra de classificação do provedor correspondente (`agentrouter-model-access-denied` em `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, um cooldown base declarado `6h` ) é consultada por `checkFallbackError` (`open-sse/services/accountFallback.ts`) _antes_ do retorno antecipado `FORBIDDEN` da categoria apikey genérica, fechado em `honorsRuleLockScope(provider)` (#10334 — atualmente exclusivo do agentrouter por meio da lista de permissões `HONORS_RULE_LOCK_SCOPE_PROVIDERS` em `providerErrorRules.ts`). O resfriamento de 6h declarado da regra flui como `fallbackResult.baseCooldownMs`, mas ainda alimenta o caminho de bloqueio de cota por modelo pré-existente (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, inalterado por #10334 exceto para a fonte de resfriamento): ele é limitado ao `mlSettings.maxCooldownMs` do operador (padrão `1_800_000ms` / 30min), como qualquer outro bloqueio de modelo, e o _motivo de bloqueio persistente_ permanece o pré-existente codificado `"forbidden"`, não o regra `"auth_error"` — apenas a duração do resfriamento é respeitada de ponta a ponta, não a string de motivo. A própria conexão permanece ativa; modelos irmãos na mesma conexão não são afetados.

Erros de cota reformulados (`额度不足`) atingem uma regra do provedor na produção (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, nenhum resfriamento declarado de seu próprio — o padrão de espera escalonado da camada de persistência se aplica). Desde #10334, `scope` em `ProviderErrorRuleMatch` IS consumido de ponta a ponta, mas** apenas** para provedores na lista de permissões `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — hoje apenas `"agentrouter"`, fechado via `honorsRuleLockScope()`). Para todos os outros provedores, `scope` permanece informativo, exatamente como antes #10334. `checkFallbackError` mostra o escopo da regra correspondente como `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) é a guarda compartilhada que confirma que um `ruleScope` é genuinamente seguro para ser honrado como um sinal de auto-recuperação em toda a conexão (escopo `"connection"`, razão `quota_exhausted`, nunca `permanent`, nunca `creditsExhausted` — uma defesa contra uma regra futura emparelhando escopo `"connection"` com um estado de conta permanente). Dois consumidores chamam isso de:

- **Persistência** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): em vez de cair no provedor de passagem** por modelo** ramificação de bloqueio (agentrouter é `passthroughModels: true` → `hasPerModelQuota()` retorna `true`), ele aplica um** resfriamento temporário da conexão** — `testStatus: "unavailable"` + `rateLimitedUntil`, nunca um status de terminal (`credits_exhausted`/`banned`/`expired`) — para que a conexão se recupere automaticamente assim que o tempo de espera terminar, em vez de exigir uma redefinição manual da credencial. Ignorado para conexões com `disableCooling: true` (#2997): essa desativação também ignora o bloqueio por modelo, para que a conexão permaneça roteável (consulte "Desativação de resfriamento por conexão" abaixo).
- **Roteamento combinado de mesma solicitação** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): o mesmo guarda marca a conexão com o conjunto `exhaustedConnections` na memória, digitado `${provider}:${connectionId}`. Isso apenas ignora um alvo SAME-REQUEST restante que _ele próprio já carrega aquele `connectionId`_ exato em seu próprio objeto de destino (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` antes da pesquisa `exhaustedConnections` ) — uma combinação simples de lista de modelos, onde os alvos irmãos não carregam nenhum `connectionId` fixado próprio e um só é resolvido por despacho a partir do cabeçalho `X-OmniRoute-Selected-Connection-Id` da resposta, nunca atinge aquela correspondência de chave. Para esse caso comum, a proteção real contra uma perna restante reutilizando a conta recém-esgotada é NOT este Set — é a camada de persistência acima (o `rateLimitedUntil` da conexão está agora no futuro) combinada com esta mesma proteção suprimindo `transientRateLimitedProviders` para a falha (veja "Design de dois estágios" e o comentário do código na ramificação `isAgentrouterConnectionQuotaScope` em `targetExhaustion.ts`): com esse Set deixado sem marcação, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT entra em ação para as pernas restantes do provedor, então o filtro `rateLimitedUntil` da seleção de credenciais (`src/sse/services/auth.ts:1238`) é respeitado normalmente e uma perna restante escolhe uma conexão de roteador de agente diferente e ainda elegível ou falha sem credenciais disponíveis — ele não força seu caminho de volta para a conexão que esta ramificação acabou de esfriar.

### Projeto em dois estágios: reformulação do status e, em seguida, classificação

A reformulação de status (`upstreamStatusRestatement.ts`) e as regras de classificação de provedor (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) são registros separados que codificam o ID do provedor e os marcadores de texto, mas são executados em locais diferentes e servem a propósitos diferentes: a reformulação reescreve o status HTTP no início de `chatCore.ts`; as regras de classificação escolhem o substituto `reason` e bloqueiam `scope` (`model` / `provider` / `connection`) dentro de `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

As regras de classificação veem apenas o erro completo** texto** (necessário para corresponder a marcadores corporais como `额度不足`) para provedores listados na lista de permissões `FULL_TEXT_RULE_PROVIDERS` em `providerErrorRules.ts` — atualmente apenas `"agentrouter"`. Para todos os outros** catálogo integrado** provedor, `checkFallbackError` entrega `getProviderErrorRuleMatch` apenas o erro estruturado (`{code, type}`), que é suficiente para regras header/status/code-based mas cego para marcadores de corpo de texto. O auxiliar `resolveRuleMatchBody()` realiza esta seleção: texto de erro completo para provedores autorizados, caso contrário, o erro estruturado. Adicionando um** embutido** O provedor para `FULL_TEXT_RULE_PROVIDERS` é uma opção explícita por provedor. — existe para que o caminho padrão para cada provedor que não esteja na lista permaneça inalterado byte por byte.

O `scope` de uma regra (`model` / `provider` / `connection`) é uma opção separada de `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` apenas o apresenta como `fallbackResult.ruleScope`, e os consumidores downstream apenas o honram como algo diferente de um rótulo informativo, para provedores na lista de permissões `HONORS_RULE_LOCK_SCOPE_PROVIDERS` no mesmo arquivo (bloqueado via `honorsRuleLockScope()` — hoje apenas `"agentrouter"`). Consulte "Erros de cota reformulados" acima para saber o que uma correspondência `scope: "connection"` realmente faz quando um provedor está nessa lista de permissões.

**As regras declaradas pelo operador #11104 — ignoram ambas as listas de permissões.** Um operador pode declarar uma regra por provedor em tempo de execução via `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) sem editar este arquivo. Bloquear uma regra de operador por trás das listas de permissões `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — destinadas a proteger o** padrão** o comportamento das regras de catálogo integradas — tornaria o mecanismo de configurações inerte para todos os provedores, exceto aqueles já listados lá, uma vez que a declaração da regra já é a aceitação explícita do operador. `resolveRuleMatchBody()` e `honorsRuleLockScope()` verificam `hasOperatorRuleForProvider()` primeiro: um provedor com uma regra de operador obtém o texto bruto do erro e tem seu `scope` declarado honrado, independentemente de ele também aparecer em qualquer uma das listas de permissões.

**Regras declaradas pelo operador** (`OperatorProviderErrorRule`): cada regra tem um `status` opcional e um `match` opcional (uma substring simples e sem distinção entre maiúsculas e minúsculas do texto do erro, nunca um RegExp, portanto não pode causar ReDoS) e deve definir pelo menos um dos dois. Quando ambos estão definidos, eles são editados com AND; um campo omitido corresponde a qualquer coisa, então `{match: "insufficient_quota"}` corresponde a qualquer status que contenha esse código. A primeira regra correspondente vence. `cooldownMs` aceita até 30 dias; no máximo 50 regras no total.

**Padrões abrangentes** (`settings.providerErrorDefaults`, opt-in, definido por meio de `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` com `cooldownMs` de 1 minuto a 30 dias. Um padrão se aplica somente quando nenhuma regra de operador e nenhuma regra de catálogo integrada corresponde e somente aos erros 402, 403, 408, 429 e 5xx. Erros de formato de solicitação (400, 404, 409, 413, 422) e 401 simples mantêm seu próprio tratamento. Sem `reason` explícito, o motivo vem do status, da mesma forma que `classifyError` faz. Declarar um padrão conta como uma regra de operador para `hasOperatorRuleForProvider()`, portanto seu `scope` (padrão `"connection"`) é respeitado. O resfriamento efetivo de um padrão é o mais longo de seu `cooldownMs` e da própria dica de nova tentativa do provedor (`Retry-After`, `x-ratelimit-reset` ou uma dica de redefinição no corpo, a mesma dica que o mecanismo honra quando a configuração de resfriamento de conexão "usar dicas de nova tentativa upstream" está ativada), portanto, um padrão pode esticar uma dica upstream curta, mas nunca interromper uma redefinição real. Uma regra de operador explícita mantém seu `cooldownMs` exato. Nem uma regra nem um padrão ignoram os protetores de resfriamento de conexão em `markAccountUnavailable`: um resfriamento ativo e mais longo nunca é reduzido e um status de terminal nunca é substituído. Os detectores de texto integrados executados anteriormente no `checkFallbackError` (créditos esgotados, cota diária, conta desativada) ainda têm precedência para suas próprias frases.

**A lacuna conhecida — `providerRuleRegistry` nunca é consultada para HTTP 400.** A ramificação `BAD_REQUEST` de `checkFallbackError` classifica o status 400 inteiramente por meio de suas próprias matrizes de padrão (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, etc. em `accountFallback.ts`) e retorna antes que a ramificação `configuredRule`/`getProviderErrorRuleMatch` acima dela seja alcançada. Uma regra de catálogo integrada (ou uma regra de operador) com `status: 400` é sintaticamente válida, mas nunca será acionada. Nenhuma regra existente tem como alvo 400 hoje, então nada na produção é afetado —, mas uma regra 400 futura precisa que essa ramificação seja tocada primeiro, o que é uma mudança maior do que adicionar uma regra (ela reclassifica 400 para cada provedor que já depende do comportamento da matriz padrão) e está fora do escopo para uma adição de regra de provedor único.

### Adicionando um novo gateway com declaração incorreta de cota

1. Registre uma matriz de regras em `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Mantenha `textMarkers` específico do provedor; nunca reutilize frases genéricas em inglês que colidam com `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Opcionalmente, registre regras de classificação em `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) para escolher o escopo de bloqueio correto (`connection` para cota em toda a conta, `model` para erros por modelo). Esta etapa só entra em vigor na produção para provedores cujas regras precisam do texto de erro completo (marcadores de corpo): adicione o ID do provedor ao `FULL_TEXT_RULE_PROVIDERS` no mesmo arquivo — caso contrário, `checkFallbackError` apenas entregará à regra o erro `{code, type}` estruturado e uma regra de texto de corpo nunca corresponderá ao tráfego ao vivo. Regras que correspondem puramente ao `status`/`headers` (como Opencode ou Minimax) não precisam dessa opção. Separadamente, se a regra declarar `scope: "connection"` e a intenção for um resfriamento real em toda a conexão mais o salto combinado da mesma solicitação (não apenas um rótulo informativo), adicione o ID do provedor a `HONORS_RULE_LOCK_SCOPE_PROVIDERS` no mesmo arquivo — é isso que bloqueia o consumo `isAgentrouterConnectionQuotaScope()` -style em `markAccountUnavailable()` (`src/sse/services/auth.ts`) e `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); sem ele, `scope` ainda flui através de `fallbackResult.ruleScope`, mas nada atua sobre ele.
3. Adicione testes de unidade espelhando `tests/unit/upstream-status-restatement.test.ts` e `tests/unit/agentrouter-error-rules.test.ts` (incluindo os protetores not-permanent/not-creditsExhausted e — se o provedor precisar da lista de permissões — um teste afirmando `resolveRuleMatchBody()` retorna o texto completo apenas para esse provedor).

Nenhuma alteração em `chatCore.ts`, `classifyError` ou combo é necessária.

#### Bloqueio com bucket de saída (#10880)

Provedores em `EGRESS_BUCKETED_LOCK_PROVIDERS` (família opencode) são tratados como upstream com intervalo de IP (o nível gratuito de código aberto é com intervalo de IP, não com intervalo de conta — consulte #9611): um status-429 classificado como `quota_exhausted`** ou** `rate_limit_exceeded` esfria todas as conexões da família permitidas cuja última saída conhecida IP corresponde à conexão com falha, antes que a rotação possa testá-las — evitando N-1 chamadas upstream com falha garantida (mesmo formato de #10460/#10525). `rate_limit_exceeded` é incluído deliberadamente: no caminho `markAccountUnavailable` as regras específicas do opencode nunca correspondem (nenhum headers/body entregue a `checkFallbackError`, opencode não em `FULL_TEXT_RULE_PROVIDERS`), então um 429 cujo corpo carrega o texto da cota de assinatura ("limite de uso mensal atingido") é classificado `quota_exhausted` pelo fallback de texto de cota (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h de resfriamento) antes que a regra `status_429` seja alcançada — enquanto um 429 livre de texto de cota (limitação de taxa simples) classifica por meio da regra `status_429` como `rate_limit_exceeded` e ainda esfria a família IP. Para um provedor na lista de permissões, um limite de taxa com intervalo de IP é o mesmo sinal que uma cota esgotada. Limites honestos:

- **Melhor esforço** : o bloqueio resolve o último `egress_ip` conhecido da conexão do `proxy_logs` (janela de 24h, síncrono, sem cache). Cache frio (saída IP nunca investigada) ou nenhuma linha → a conexão com falha ainda é resfriada pela ramificação (gravada como hoje), apenas nenhum irmão está bloqueado.
- **Nunca terminal** : o cooldown é uma janela de renovação de cota (`testStatus: "unavailable"`); um estado permanente nunca é derivado de um sinal de nível IP. As conexões `disableCooling` ignoram totalmente a ramificação.
- **Bloquear alterações de granularidade para a família na lista de permissões** : esta é uma mudança de escopo, não apenas uma otimização irmã. opencode é um provedor `passthroughModels`, portanto, antes desta ramificação, um 429 produzia um bloqueio por MODELO; agora produz um resfriamento de conexão — inclusive para um operador executando uma única conexão sem nenhum irmão. Essa é a granularidade que a tabela de regras opencode já declara correta (`scope: "connection"`, `providerErrorRules.ts`), nunca honrada até agora porque opencode não está em `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. A ramificação grava o próprio resfriamento da conexão com falha + `backoffLevel`, espelhando a ramificação do agente roteador com escopo de conexão e retorna — o bloco por modelo e o caminho genérico abaixo nunca são alcançados.
- **Combo incluído** : como a ramificação agentrouter, o escopo ignora deliberadamente o downgrade `persistUnavailableState`/`isCombo` que um chamador de combo aplica a um 429. Um bloqueio por modelo não é uma forma mais fraca desse escopo, é a unidade errada: não diz nada sobre o esgotado IP, então a rotação do combo continuaria queimando uma chamada com falha garantida por irmão.
- **Segurança dos irmãos** : um irmão que já está terminal (banned/credits_exhausted) ou que já está em um tempo de espera mais longo nunca é sobrescrito.
- **Lista de permissões exclusiva** : ampliar `EGRESS_BUCKETED_LOCK_PROVIDERS` é uma decisão explícita do proprietário; nenhuma fiação genérica (padrão #10334/#10419). A consulta irmã vincula a mesma lista de permissões em vez de repeti-la como um literal SQL, portanto, ampliá-la permanece uma alteração de uma linha.
- **Rotação IP de saída, ambas as direções** : a janela de pesquisa (24h) é muito mais ampla do que o TTL do cache IP de saída (5 min), então "último IP conhecido" é o histórico, não o estado atual. Se o proxy de uma conexão for girado dentro da janela, o bloqueio poderá** perder** um IP genuinamente compartilhado (o IP registrado é o novo e inesgotável) — e simetricamente pode** legal um irmão que já se afastou** do exausto IP. O segundo caso custa ao irmão uma janela de espera; ambos são limites de melhor esforço aceitos de uma pesquisa baseada em histórico.
- **Custo** : duas varreduras limitadas de `proxy_logs` (filtradas em janela via `idx_pl_timestamp`), apenas na frequência 429. Nenhum novo índice (migração 134 YAGNI). Medido em uma cópia DB tráfego real de tamanho moderado; uma instância de alto rendimento contém proporcionalmente mais linhas na mesma janela.

---

## Outros recursos de resiliência

- **22 estratégias de roteamento** (prioridade, ponderado, round-robin, retransmissão de contexto, preenchimento primeiro, p2c, aleatório, menos usado, otimizado para custos, com reconhecimento de redefinição, janela de redefinição, expiração primeiro, headroom, ponderado por cota, estrito-aleatório, automático, lkgp, otimizado para contexto, otimizado para cache, fusão, pipeline, jev) — consulte [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Roteamento com reconhecimento de redefinição** (v3.8.0) — prioriza conexões por tempo de redefinição de cota.
- **Degradação do modo de fundo** — uma solicitação Responses API que passa pelas conclusões do bate-papo perde `background: true` e é concluída de forma síncrona, com um aviso no log. Os provedores que usam o Responses API diretamente ainda não oferecem suporte a ele: consulte [Solução de problemas](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Detecção dinâmica de limite de ferramenta** — afasta fornecedores quando os limites de contagem de ferramentas são atingidos.
- **Reserva de emergência** — controlado por `OMNIROUTE_EMERGENCY_FALLBACK`; os operadores podem substituí-lo na página Feature Flags sem reiniciar. Os alvos combinados e as sondagens automatizadas (o teste da conta do painel, o teste combinado ao vivo, avaliações) nunca são realizados, portanto, um teste relata o erro da própria conta testada.

---

## Quando o próprio OmniRoute está inacessível

O disjuntor do provedor, o resfriamento da conexão e o bloqueio do modelo são executados dentro do gateway. Se o cliente não conseguir acessar o gateway, ocorrerá um erro de conexão. OmniRoute não pode interceptar essa falha. O cliente decide se deseja tentar novamente e qual mensagem mostrar.

OmniRoute falha rapidamente e não fornece substituto automático do lado do cliente. Enviar solicitações diretamente para um provedor enquanto o gateway está inativo ignoraria orçamentos, políticas principais, proteções e registros de solicitações, além de cobrar a conta do próprio provedor do usuário sem aviso prévio. Para usar um cliente sem OmniRoute, alterne-o explicitamente:

- `omniroute config disconnect claude` (ou `codex`) aponta o cliente de volta para seu próprio provedor. Funciona com o gateway parado: edita apenas o arquivo de configuração do cliente e reutiliza os backups em `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ou `codex`) aponta o cliente de volta para OmniRoute com as configurações salvas enquanto ele estava conectado.

- `GET /api/health` verifica a atividade sem autenticação.
- `GET /api/health/ping` verifica a prontidão, inclusive se o banco de dados responde.
- `GET /api/monitoring/health` oferece aos chamadores autenticados uma visão geral mais detalhada da saúde.
- `omniroute launch <tool>` investiga `/api/monitoring/health` antes de iniciar o cliente. Ele pode iniciar um gateway local automaticamente. Com `--no-start`, um gateway inacessível resulta em `GatewayUnreachable` e no código de saída `69`.

Para desconectar um cliente do OmniRoute, siga [Reverter configuração do cliente](../guides/UNINSTALL.md#revert-client-configuration).

---

## Depuração

- O combo weighted responde `503 all_targets_cooling_down` (`Retry-After` definido, `diagnostics.excluded` lista todos os alvos com `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → o pool está configurado e conectado, todos os alvos estão apenas excluídos por um timer de resiliência; o aviso `[COMBO] Weighted selection: every target excluded before dispatch — …` indica os motivos e os segundos restantes. Um `404 no_executable_targets` do mesmo combo significa que nenhum timer de resiliência esteve envolvido (nada para executar, ou todas as contas falharam na sonda de disponibilidade). Construído em `open-sse/services/combo/pinRecovery.ts` a partir das exclusões coletadas em `targetResolution.ts`.
- Todas as chaves de um provedor ignoradas → verifique tanto o estado do circuit breaker QUANTO o `rateLimitedUntil`/`testStatus` de cada conexão.
- Provedor excluído permanentemente após a janela de reset → código lendo `state` bruto em vez de `getStatus()`/`canExecute()`.
- Uma chave falha, as outras deveriam funcionar → prefira o cooldown de conexão em vez do circuit breaker.
- Apenas um modelo falha → prefira o lockout de modelo em vez do cooldown de conexão.
- O estado deveria se autorrecuperar, mas não o faz → verifique se há timestamp no futuro + caminho de leitura que atualiza o estado expirado. Status permanentes exigem alterações manuais.

---

## Indisponibilidade confirmada do modelo

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` está desativado por padrão e pode ser ativado sem reinicialização. Aplica-se a conexões OpenAI persistentes de chave única e conexões compatíveis com conclusões de bate-papo upstream verificáveis ou endpoint de respostas. Um HTTP 404 explícito deve identificar o modelo exato enviado ao upstream. Duas solicitações independentes dentro de 24 horas confirmam a ausência dessa conexão, revisão, endpoint e modelo. A confirmação expira 30 dias após a segunda observação. Uma resposta bem-sucedida aceita para o mesmo escopo o limpa, e as alterações de credencial ou de endpoint fornecem à conexão atualizada uma nova revisão. As sondas ainda podem verificar o modelo e suas falhas não contribuem para a confirmação.

O roteamento ignora alvos confirmados e ainda pode selecionar outra conexão ou destino combinado. Se nenhum alvo permanecer elegível devido à ausência confirmada, o chat direto retornará `404 model_not_found`. A expiração nunca fornece um `Retry-After` voltado para o cliente. A visibilidade do catálogo e os resfriamentos comuns são gerenciados separadamente.

<a id="runtime-state--agent-quick-reference"></a>

## Referência rápida do agente — do estado de tempo de execução

> Movido literalmente de `AGENTS.md` → "Resilience Runtime State" (PR #12743) para que o guia do agente permaneça abaixo do orçamento de contexto de 40k. É a visão condensada voltada para o agente das seções acima; as seções numeradas permanecem como referência completa.

OmniRoute tem três mecanismos de falha temporária relacionados, mas distintos. Mantenha seu escopo separado ao depurar o comportamento de roteamento. Consulte o [diagrama de resiliência de 3 camadas](../diagrams/exported/resilience-3layers.svg) (fonte: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) para obter um mapa resumido.

### Disjuntor do provedor

**Escopo** : provedor inteiro, por exemplo, `glm`, `openai`, `anthropic`.

**Propósito** : pare de enviar tráfego para um provedor que falha repetidamente no nível upstream/service, para que um provedor não íntegro não reduza a velocidade de todas as solicitações.

**Implementação** :

- Classe principal: `src/shared/utils/circuitBreaker.ts`
- Fiação gate/execution do bate-papo: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status do tempo de execução API: `src/app/api/monitoring/health/route.ts`
- Wrappers compartilhados: `open-sse/services/accountFallback.ts`
- Tabela de estado persistente: `domain_circuit_breakers`

**Estados** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: tráfego normal é permitido.
- `DEGRADED`: falhas na banda de alerta antecipado — ultrapassaram o limite de degradação, mas ainda não ultrapassaram o limite do disjuntor; o tráfego ainda flui, os painéis mostram o aviso. Um teste de conexão válido ou uma janela silenciosa sem nenhuma nova falha a retorna para `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` possui a janela).
- `OPEN`: provedor está temporariamente bloqueado; os chamadores obtêm uma resposta de circuito do provedor aberto ou o roteamento combinado salta para outro destino.
- `HALF_OPEN`: o tempo limite de redefinição expirou; permitir uma solicitação de investigação. O sucesso fecha o disjuntor, o fracasso o abre novamente.

**Padrões** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumido via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). O disjuntor de todo o provedor é executado em `circuitBreakerThreshold` / `circuitBreakerReset`:

| Perfil    | degrada em | abre em (`circuitBreakerThreshold`) | redefinir (`circuitBreakerReset`) |
| --------- | ---------: | ----------------------------------: | --------------------------------: |
| OAuth     |        `5` |                                 `8` |                             `60s` |
| chave API |        `7` |                                `12` |                             `30s` |

Um perfil `local` (`2` failed / `15s`) também existe em `PROVIDER_PROFILES`, mas não está conectado ao disjuntor: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) aceita apenas `oauth` ou `apikey`, e `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) retorna um desses dois (provedores não registrados recebem `apikey`).

`PROVIDER_PROFILES` também define `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) e `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, onde os valores locais são inertes pelo mesmo motivo acima: estes alimentam o** portão da janela do resfriamento global do provedor opcional** (`PROVIDER_COOLDOWN_ENABLED`, padrão desativado) — uma entrada em nível de provedor em `open-sse/services/providerCooldownTracker.ts` conta apenas como resfriamento após falhas `providerFailureThreshold` dentro `providerFailureWindowMs` e, em seguida, esfria para `providerCooldownMs`. Eles são NOT os limites do disjuntor ativo — não os ajuste esperando o comportamento do disjuntor. Cada padrão pode ser substituído por meio dos vars `OMNIROUTE_PROVIDER_BREAKER_*` e `OMNIROUTE_CIRCUIT_BREAKER_*` env; a tabela de referência com precisão de tempo de execução reside em `docs/architecture/RESILIENCE_GUIDE.md`.

Somente status de falha no nível do provedor devem desarmar o disjuntor do provedor:

```ts
(408, 500, 502, 503, 504);
```

Não desarme o disjuntor de todo o provedor para erros account/key/model normais, como a maioria dos casos `401`, `403` ou `429`. Geralmente pertencem ao resfriamento da conexão ou ao bloqueio do modelo. Um provedor genérico de chave de API `403` deve ser recuperável, a menos que seja classificado como um erro de terminal provider/account.

O disjuntor usa recuperação lenta, não um temporizador em segundo plano. Quando `OPEN` expira, leituras como `getStatus()`, `canExecute()` e `getRetryAfterMs()` atualizam o estado para `HALF_OPEN`, para que os painéis e os construtores de candidatos combinados não excluam para sempre um provedor expirado.

### Resfriamento da conexão

**Escopo** : um provedor connection/account/key.

**Propósito** : ignora temporariamente um key/account inválido enquanto permite que outras conexões do mesmo provedor continuem atendendo às solicitações.

**Implementação** :

- caminho Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Conta selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Cálculo do tempo de espera: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Configurações: `src/lib/resilience/settings.ts`

Campos importantes nas conexões do provedor:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Durante a seleção da conta, uma conexão é ignorada enquanto:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Os cooldowns também são preguiçosos: quando `rateLimitedUntil` está no passado, a conexão se torna elegível novamente. Após uso bem-sucedido, `clearAccountError()` limpa `testStatus`, `rateLimitedUntil`, campos de erro e `backoffLevel`.

Comportamento de resfriamento de conexão padrão:

- Tempo de espera básico OAuth : `5s`.
- Resfriamento base da chave de API: `3s`.
- A chave de API `429` deve preferir dicas de nova tentativa upstream (`Retry-After`, redefinir cabeçalhos ou texto de redefinição analisável) quando disponíveis.
- Falhas recuperáveis repetidas usam espera exponencial:

```ts
baseCooldownMs * 2 ** failureIndex;
```

A proteção anti-rebanho de trovões evita que falhas simultâneas na mesma conexão estendam repetidamente o tempo de espera ou aumentem duas vezes `backoffLevel`.

Os estados terminais não são resfriamentos. `banned`, `expired` (que se torna terminal somente após N tentativas limitadas via `EXPIRED_RETRY_MAX`) e `credits_exhausted` devem permanecer indisponíveis até que credentials/settings seja alterado ou um operador os redefina. Não substitua os estados terminais pelo estado de resfriamento transitório.

### Bloqueio de modelo

**Escopo** : provedor + conexão modelo +.

**Propósito** : evite desabilitar uma conexão inteira quando apenas um modelo estiver indisponível ou com cota limitada para essa conexão.

Exemplos:

- Provedores de cotas por modelo que retornam `429`.
- Provedores locais retornando `404` para um modelo ausente.
- Falhas de permissão mode/model específicas do provedor, como modos Grok selecionados.

O bloqueio do modelo permanece em `open-sse/services/accountFallback.ts` e permite que a mesma conexão continue atendendo a outros modelos.

### Orientação de depuração

- Se todas as chaves de um provedor forem ignoradas, inspecione o estado do disjuntor do provedor e `rateLimitedUntil`/`testStatus` de cada conexão.
- Se um provedor aparecer permanentemente excluído após a janela de redefinição, verifique se o código está lendo `state` bruto em vez de usar `getStatus()`/`canExecute()`.
- Se uma chave do provedor falhar, mas outras funcionarem, prefira o resfriamento da conexão ao disjuntor do provedor.
- Se apenas um modelo falhar, prefira o bloqueio do modelo ao tempo de espera da conexão.
- Se um estado se recuperar automaticamente, ele deverá ter um tempo limite timestamp/reset futuro e um caminho de leitura que atualize o estado expirado. Os status permanentes exigem alterações manuais de credenciais ou configurações.

---

## TLS Fingerprinting e Stealth

O stealth específico de cada provider (JA3/JA4, CCH, ofuscação) está documentado separadamente — consulte `docs/security/STEALTH_GUIDE.md` (git; não compilado em `/docs`).

---

## Testes de resiliência (Fase 8 · Bloco C)

Além dos testes unitários para a lógica de resiliência, três testes exercitam o runtime sob
condições reais de estresse/falha (todos de integração/nightly — nenhum bloqueia PRs):

| Teste       | O que faz                                                                                                                                                                      | Execução                                 |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------- |
| Chaos       | O nó de fake-upstream injeta latência/reset/timeout/503 reais; valida que o circuit breaker abre/recupera e que `checkFallbackError` classifica 503 como fallback recuperável. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 streams por `createSSEStream` sob `--expose-gc`; falha se o heap crescer além do teto (proteção contra OOM #3069).                                                        | `npm run test:heap`                      |
| k6 soak     | Carga sustentada contra `/api/monitoring/health`; limites de p95/erro.                                                                                                         | `k6 run tests/load/k6-soak.js` (nightly) |

Orquestrado por `.github/workflows/nightly-resilience.yml` (cron + dispatch). No
`test:integration` padrão, chaos e heap se auto-ignoram (sem `RUN_CHAOS_INT`/`--expose-gc`).

---

## Veja também

- [Architecture Guide](./ARCHITECTURE.md) — Arquitetura do sistema e internos
- [User Guide](../guides/USER_GUIDE.md) — Providers, combos, integração com CLI
- [Auto-Combo Engine](../routing/AUTO-COMBO.md) — Pontuação de 16 fatores, mode packs
