# Resilience Guide (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇪 [de](../../../de/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute possui três mecanismos de resiliência distintos, mas relacionados. Cada um tem um âmbito e propósito diferente. Mantenha-os separados ao depurar o comportamento de encaminhamento.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Fonte: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Precedência Env-vs-dashboard para alternâncias de resiliência.** Os alternadores de resiliência opt-in propagados do ambiente — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — apenas fornecem o _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`). Um booleano persistiu em `resilienceSettings` (Dashboard →** Configurações de resiliência →** / `PATCH /api/resilience`, armazenado em `key_value`) vence o valor env: a normalização (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) mantém o booleano armazenado sempre que este existe. Definir tal env var para `true` numa implantação onde o painel já guardou `false` portanto, não muda nada — ativar o botão de alternância** Configurações de resiliência →** (ou limpar o campo armazenado).

## 1. Disjuntor do Provedor

**Âmbito:** fornecedor inteiro (por exemplo, `glm`, `openai`, `anthropic`).

**Finalidade:** pare de enviar tráfego para um fornecedor que falha repetidamente ao nível upstream/service.

**Implementação:**

- Classe principal: `src/shared/utils/circuitBreaker.ts`
- Cablagem: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Estado API: `GET /api/monitoring/health`
- Repor API: `POST /api/resilience/reset`
- Invólucros: `open-sse/services/accountFallback.ts`
- tabela DB : `domain_circuit_breakers`

**Estados:**

- `CLOSED` — tráfego normal permitido
- o tráfego `DEGRADED` — ainda é permitido, mas as falhas elevadas do fornecedor estão a ser rastreadas; retorna ao `CLOSED` em caso de sucesso suficiente, num teste de ligação válido ou após a retenção mais longa `OPEN` para o último tipo de falha (o seu valor `cooldownByKind`, caso contrário `resetTimeout`, × `maxBackoffMultiplier`, pelo menos um arrefecimento) sem uma nova falha
- Fornecedor `OPEN` — bloqueado temporariamente; O encaminhamento combinado ignora
- O tempo limite de reposição de `HALF_OPEN` — expirou; pedido de sonda permitido

**Padrões configuráveis (`open-sse/config/constants.ts`, expostos no Dashboard → Settings → Resilience):**

| Classe    | Degradado em | Abre às   | Repor tempo limite |
| --------- | ------------ | --------- | ------------------ |
| OAuth     | 5 falhas     | 8 falhas  | anos 60            |
| Chave API | 7 falhas     | 12 falhas | 30 anos            |

`degradationThreshold` controla quando um fornecedor introduz `DEGRADED`; `failureThreshold` controla quando abre e é ignorado. `PROVIDER_PROFILES.local` (2 falhas/15s) está definido em `open-sse/config/constants.ts` mas** ainda não ligado** : `getProviderCategory()` apenas retorna `oauth` ou `apikey`, pelo que os fornecedores locais utilizam o perfil OAuth ou a chave API.

**Códigos de viagem:** apenas estado ao nível de provedor `[408, 500, 502, 503, 504]`. Faça NOT disparo para erros ao nível da conta (a maioria 401/403/429 — pertence a arrefecimento ou bloqueio).

**Recuperação preguiçosa:** quando `OPEN` expirar, `getStatus()`, `canExecute()`, `getRetryAfterMs()` actualizam o estado para `HALF_OPEN`. As mesmas leituras (e a falha seguinte) decaem um `DEGRADED` obsoleto de volta para `CLOSED`. Não é necessário nenhum temporizador de fundo.

---

### Arrefecimento global do fornecedor de aceitação (portão de janela)

Um quarto,** aceitar** camada (`PROVIDER_COOLDOWN_ENABLED`, padrão** desligado** ) mantém uma memória de pedido cruzado de fornecedores com falha em `open-sse/services/providerCooldownTracker.ts`, consultada pela resolução de destino combinada para que os pedidos combinados consecutivos deixem de percorrer novamente um fornecedor que acabou de falhar. As entradas ao nível do fornecedor respeitam o portão da janela `PROVIDER_PROFILES` :

| Perfil    | viagens depois (`providerFailureThreshold`) | dentro (`providerFailureWindowMs`) | arrefece para (`providerCooldownMs`) |
| --------- | ------------------------------------------: | ---------------------------------: | -----------------------------------: |
| OAuth     |                                        `10` |                            `15min` |                               `5min` |
| chave API |                                        `15` |                            `30min` |                              `10min` |

Abaixo do limite o fornecedor está** não** considerado arrefecimento; um sucesso limpa a janela. As entradas ao nível da ligação (`provider:connectionId`) mantêm a espera exponencial `minRetryCooldownMs → maxRetryCooldownMs`. Substitui: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Guarda de regressão: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Arrefecimento da conexão

**Âmbito:** fornecedor único connection/account/key.

**Finalidade:** saltar uma chave incorreta enquanto outras ligações do mesmo fornecedor continuam a servir.

**Implementação:**

- Marcar como indisponível: `src/sse/services/auth.ts::markAccountUnavailable()`
- Seleção: `getProviderCredentials*` no mesmo ficheiro
- Cálculo de arrefecimento: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Configurações: `src/lib/resilience/settings.ts`

**Campos por ligação:**

- `rateLimitedUntil` — timestamp até que o tempo de espera expire
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- contador de espera exponencial `backoffLevel` —

**Tempos de espera padrão:**

- base OAuth : 5s
- Base de chaves API: 3s
- Chave API 429: prefere texto de reset upstream `Retry-After` /reset headers/parseable
- Retirada: `baseCooldownMs * 2 ** failureIndex`

**Atraso de nova tentativa por parte do fornecedor.** A página de detalhes do fornecedor tem um** Atraso na nova tentativa** selecione (Auto, 15s até 1h). Ele salva `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, por meio de `PATCH /api/resilience`). Quando um erro de limite de taxa não traz nenhuma dica de nova tentativa upstream, este valor substitui a espera escalonada para o fornecedor e reinicia `backoffLevel` para 0 (`open-sse/services/rotationConfig.ts::overrideFor`). Precedência para um erro de taxa limitada, o mais elevado primeiro: dica de nova tentativa a montante, depois `providerSpecificData.rotationOverrides.rateLimitResetSeconds` por ligação, depois o atraso de nova tentativa por fornecedor, depois env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS` e, por fim, a espera escalonada. Remove automaticamente o campo. Afeta apenas o motivo do limite de taxa, nunca os estados terminais.

**Teto interno `Retry-After` por prestador.** Um `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` opcional (inteiro, 1–2592000, `PATCH /api/resilience`, vazio por defeito) limita uma espera interna NEW que vem do cabeçalho `Retry-After` upstream: o arrefecimento connection/model em `checkFallbackError()`, a espera interna lida pelos caminhos de erro de streaming e não streaming (`internalRetryAfterMs`), a pausa de integridade da chave e o arrefecimento da rotação Codex. É resolvido no perfil efectivo como `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`). Regras:

- Apenas as esperas criadas após a configuração ser guardada são limitadas; os tempos de espera já armazenados expiram no horário original.
- Com o teto definido, `Retry-After` é lido estritamente: segundos inteiros positivos ou uma data HTTP futura. `60junk`, `-1`, `0`, `1.5` e datas expiradas são descartadas, e um `X-RateLimit-Reset` válido ainda se aplica com a sua duração original (nunca é limitado).
- Os cooldowns de regras explícitas, os caminhos de quota diária (TPD), semanal e de sessão, as dicas body/`RetryInfo` e a reformulação do gateway sintético mantêm os seus próprios prazos.
- O `Retry-After` enviado de volta para os clientes não é limitado por esta configuração, com ou sem valor, tanto em erros de streaming como em erros de não streaming: permanece como enviado pelo upstream, sujeito apenas a `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Um fornecedor sem valor mantém exatamente o comportamento anterior. Não há sinalizador de recurso.

**Guarda anti-rebanho trovejante:** evita que as falhas simultâneas prolonguem excessivamente o tempo de espera ou aumentem duas vezes `backoffLevel`.

**Os 429 com limite de simultaneidade não sobem a escada do backoff.** Um `429` cujo corpo reporta um limite de simultaneidade ("muitos pedidos simultâneos", "limite de simultaneidade", "limite de pedidos paralelos", GLM `并发数过高`) significa que a conta está íntegra, mas ocupada. `checkFallbackError()` retorna o motivo `concurrency_limited`: faça failover para a próxima ligação agora, arrefeça esta para um `CONCURRENCY_LIMIT_COOLDOWN_MS` fixo (1s) ou a dica de nova tentativa upstream, mantenha `backoffLevel` inalterado e defina `skipProviderBreaker`. Um órgão de quotas explícito ainda ganha, pelo que um órgão que também corresponda a um padrão de quotas continua a ser um veredicto de quotas. Detecção: `looksLikeConcurrencyLimit()` em `src/shared/utils/classify429.ts`; veredicto: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (o `FailureKind` do disjuntor) permanece inalterado e ainda lê `rate_limit` para estes corpos.

**As paragens de conteúdo de streaming não arrefecem a conta.** Quando o watchdog de content-stall (`open-sse/utils/streamHandler.ts`) desiste de um fluxo que não enviou qualquer saída de modelo a tempo, `markAccountUnavailable()` regista o erro na ligação, mas não define qualquer arrefecimento: a paragem pertence a este pedido, na maioria das vezes uma longa volta de raciocínio sem saída ainda. Os operadores podem voltar a utilizar `resilienceSettings.streamStallCooldown.enabled` ( `false` por defeito ).

**Sinal de latência de ativação para seleção de conta `p2c`.** Cada tentativa despachada regista o seu tempo até ao primeiro byte e resultado por ligação (e por ligação modelo + ) numa janela contínua na memória: as últimas 20 amostras em 15 minutos (`open-sse/services/connectionLatencyTracker.ts`, registado de `safeLogEvents()` em `src/sse/handlers/chatHelpers.ts`). Quando `resilienceSettings.p2cLatency.weight` está acima de `0` (intervalo 0-20, padrão `0` = desativado), `compareP2CConnections()` em `src/sse/services/auth.ts` soma pontos `weight` para cada candidato do par. Metade disto vem da latência como proporção do candidato mais rápido (duas vezes mais lento leva a metade inteira) e metade da taxa de erro contínuo. O termo aplica-se apenas quando ambos os candidatos têm pelo menos 3 amostras, de forma a que as novas contas não sejam penalizadas e o seu teto fique abaixo das penalizações de bloqueio de quota e esgotamento de quota. Esta regra significa que uma conta lenta continua a ganhar empates contra uma que nunca foi tentada, pelo que a que não foi testada nunca recebe as primeiras amostras. `p2cLatency.oneSidedFloorMs` (intervalo 0-600000, `0` = standard desativado) opta por uma comparação unilateral: quando apenas um candidato tem 3 amostras, sofre a penalização de latência se o seu TTFB médio estiver acima do piso, medido em relação ao piso (duas vezes o piso leva a metade inteira), mais a sua metade da taxa de erro. O candidato não experimentado nunca é penalizado. Não acrescenta nenhum circuito próprio: as contas com falhas ainda são tratadas pelas camadas de arrefecimento, bloqueio e disjuntor. Defina-o com `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` ou `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` para adicionar o piso unilateral.

**Os quadros de raciocínio reiniciam o orçamento de paragem de conteúdos.** Um modelo de raciocínio pode pensar durante minutos antes do seu primeiro token visível: Claude transmite frames `thinking_delta` cujo texto de pensamento pode estar vazio, e Responses API transmite um item de raciocínio após o outro. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) reconhece estes quadros e o watchdog reinicia o seu orçamento em cada um deles, em vez de cancelar o turno. Ainda não são saída do modelo, pelo que um turno que termina apenas com raciocínio é ainda reportado como vazio, e um turno que interrompe o raciocínio e envia apenas batimentos cardíacos ainda aciona o watchdog.

Os quadros `reasoningContentEvent` binários de Kiro com uma assinatura não vazia preservam esta atividade de raciocínio através do executor como um delta `reasoning_content` vazio. A assinatura não é reencaminhada. Metadados, frames incompletos e assinaturas vazias não reiniciam o orçamento de conteúdos; o tempo limite de fluxo ativo independente e o cancelamento do cliente ainda se aplicam (`open-sse/executors/kiro/reasoning.ts`).

**Estados terminais (arrefecimentos NOT ):**

- `banned` — definido pela deteção de palavra-chave banida/banimento de conta (consulte [BAN_DETECTION](../security/BAN_DETECTION.md) ). As recusas upstream por pedido (`request_rejected`, por exemplo Anthropic OAuth 403 "Pedido não permitido") nunca o definem: são contadas por ligação e modelo e retiram este modelo da rotação com um arrefecimento crescente limitado a `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 h) ou arrefecem a ligação quando não se conhece nenhum modelo — `open-sse/services/requestRejectedStreak.ts`
- `expired` (transições para o terminal após novas tentativas limitadas — `EXPIRED_RETRY_MAX = 3` com backoff exponencial — para que os erros OAuth transitórios possam auto-curar antes que a conta seja permanentemente desativada)
- `credits_exhausted`

Persistem até que as credenciais sejam alteradas ou um operador as redefina. Não substitua os estados terminais pelo estado de arrefecimento transitório.

**Recuperação preguiçosa:** quando `rateLimitedUntil` passa, a ligação volta a ser elegível. Após uma utilização bem-sucedida, `clearAccountError()` limpa todos os campos de erro.

### Desativação do arrefecimento por ligação (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` mantém uma ligação encamável através de cada falha transitória. O erro ainda está registado (`lastError`, `errorCode`), mas:

- o arrefecimento persistente nunca dura: `buildMergedConnectionUpdate()` em `src/lib/db/providers.ts` descarta um futuro `rateLimitedUntil`, um transitório `testStatus` (`unavailable` / `rate_limited`) e `backoffLevel` através de `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`), qualquer que seja o escritor que os produziu; `setConnectionRateLimitUntil()` é autónomo;
- ativar o sinalizador limpa o que já foi persistido e `clearCoolingForOptedOutConnections()` varre essas linhas no arranque;
- bloqueios de modelo (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), cooldowns Codex child (codex/spark), o disjuntor com escopo de ligação, o rastreador de arrefecimento combinado por ligação, o bloco de semáforo de conta e as pausas upstream do gestor de limite de taxa todas as leituras `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s cache).

Os estados do terminal (`banned`, `expired`, `credits_exhausted`, `deactivated`) ainda interrompem a ligação, assim como o Claude "bloquear utilização extra" de proteção de gastos (`lastErrorSource: "extra_usage"`), que é uma política da operadora em vez de arrefecimento. Os mecanismos de todo o fornecedor (disjuntor do fornecedor, janela de arrefecimento do fornecedor) não são afetados.

### parede de utilização Claude OAuth : reposição do limite de sessão + da gama de prioridade mais baixa

**Âmbito:** uma ligação de assinatura Claude (OAuth). Ambos os recursos são** opt-in por ligação** (Editar ligação → Claude secção → `lowPriorityMode` / `autoLimitReset` em `providerSpecificData`, ambos desativados por defeito) e espelhar os comandos Claude Code e `/low-priority` de `/limit-reset` (contrato de transferência capturado do Claude Code 2.1.263).

**Implementação:**

- Classificação de resposta da máquina de estados + : `open-sse/services/claudeLowPriority.ts`
- Repor cliente status/claim : `open-sse/services/claudeLimitReset.ts`
- Gancho do executor (injeção de cabeçalho + nova tentativa na mesma conta): `open-sse/executors/base.ts::execute()`
- Persistência de aceitação: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Gatilho:** a parede de utilização de 5 horas — a `429` cujos cabeçalhos transportam `anthropic-ratelimit-unified-status: rejected` e, quando a conta for elegível, `anthropic-ratelimit-unified-slow-offer: treatment`. Nada é enviado antes dessa primeira parede 429; uma rajada 429 sem cabeçalhos unificados passa pelo caminho de arrefecimento normal.

**Faixa de menor prioridade** (`lowPriorityMode`):

- Na parede 429 o executor aceita a oferta e tenta imediatamente novamente a** mesmo** conta com `anthropic-usage-limit: slow`; a pista permanece activa até ao `anthropic-ratelimit-unified-reset` anunciado (+ 60s grace) e cada pedido nessa janela carrega o cabeçalho. O 429 interceptado nunca chega a `handleChatCore`, pelo que a ligação é** não** colocado em cooldown e não é rodado.
- `anthropic-ratelimit-unified-slow-status` nas respostas posteriores: `active` / `not_needed` manter a pista; `slot_busy` (429) ou um `529` aguarde o `anthropic-ratelimit-unified-slow-retry-after` do servidor (padrão 20s, limite 5–600s, ± 30% de jitter) e tente novamente, limitado por `anthropic-ratelimit-unified-slow-max-wait` (padrão 20 min, limite 1 min–6 h) — depois de a pista terminar e um arrefecimento de 10 minutos bloqueia a reaceitação. A espera é adicionalmente limitada pelo que resta do tempo limite de início do upstream do pedido (`resolveFetchStartTimeout`, 10 min por defeito) menos uma margem de 5 s: sem este limite, a espera máxima padrão de 20 minutos sobreviveria ao pedido e o sono seria abortado a meio da espera, trazendo à tona um `TimeoutError` em vez do elegante `max_wait` end + cool-off.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, um rollover de janela de 5h ou `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (que termina como `extra_usage` em qualquer estado, uma vez que o excedente pago cobre agora a parede) termina a pista; a resposta flui então para o caminho de arrefecimento normal. `budget_exhausted` é recordado até à redefinição orçamental anunciada (≤ 8 dias).
- A verificação de parede é executada após as próprias tentativas intra-tentativas 400 do executor (edição de contexto, thinking/effort brackets , aprendizagem automática de parâmetros), de modo que uma parede 429 que apenas surge numa dessas tentativas é ainda intercetada em vez de atingir o caminho de arrefecimento.
- O estado está na memória por ligação (uma reinicialização custa uma parede extra 429 para ser aceite novamente).

**Reposição do limite de sessão** (`autoLimitReset`, tentado antes da pista quando ambos estão ligados):

- bloco `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` ; quando `arm: "reset"` e `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` com `{ "program": "juniper_tide" }` (organização UUID de `providerSpecificData.organizationUUID`, bootstrap fallback).
- `result: reset|not_limited` → o pedido é repetido à velocidade total (sem cabeçalho lento). `already_used` / `not_offered` memoise `next_available_at` (padrão uma semana); qualquer falha recua 15 minutos. A reposição é uma vez por semana e ainda conta para o limite semanal.

Guardas de regressão: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Aplicar redefinições bancárias automaticamente

**Âmbito:** Ligações de assinatura Codex e Claude (OAuth).** Ativar** : a configuração `bankedResetAutoApply` está desativada e no modo `dry-run` por predefinição (Definições → AI → Aplicar redefinições bancárias automaticamente).

**Finalidade:** gaste redefinições bancárias por conta própria quando uma conta atinge um limite de utilização, em vez de esperar que um operador prima "Resgatar" na página Limites do fornecedor.

| Tipo de crédito (`creditTypes`) | O que é resgatado                                      | Onde corre                                                            |
| ------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------- |
| `codexCredits`                  | Codex repor créditos                                   | trabalho em segundo plano, a cada 60 s                                |
| `claudeCredits`                 | subsídios bancários Claude (créditos `GRANT` )         | trabalho em segundo plano, a cada 60 s                                |
| `claudeSessionReset`            | redefinição do limite de sessão semanal Claude (acima) | caminho do pedido, através da mesma política da alternância por conta |

**Implementação:**

- Decisão pura (um conjunto de regras para ambos os caminhos): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Trabalho em segundo plano: `src/lib/services/bankedResetAutoApply.ts` (iniciado em `src/instrumentation-node.ts`)
- porta do caminho de pedido Claude : `src/lib/usage/claudeSessionResetPolicy.ts`, registado através de `setClaudeLimitResetPolicy()` em `open-sse/services/claudeLimitReset.ts`
- História, limites e webhook: `src/lib/usage/bankedResetAudit.ts`
- Histórico API: `GET /api/settings/banked-reset-auto/history?limit=50` (autenticação de gestão)

**Ordem de decisão** (a primeira regra com falha é o motivo registado):

1. Recurso desativado, tipo de crédito desativado ou conta fora do âmbito (`accountScope` `all` / `selected` mais o mapa `connections` por conta).
2. Fora do horário opcional UTC (`startHourUtc` > `endHourUtc` cruza a meia-noite).
3. Limites nas últimas 24 horas: `maxPerAccountPerDay` (1), `maxPerDay` (3) e `minSpacingMinutes` (30) entre dois resgates quaisquer.
4. Disparo: uma janela `session` ou `weekly` murada (lida de `getQuotaWindowStatus().reachedThreshold`, e não `isAccountQuotaExhausted()`, que apenas reporta uma conta com cada janela gasta) ou um crédito que expira dentro de `expiringCreditHours` (24) numa conta que utilizou pelo menos `expiringCreditMinUsedPercent` (50).
5. Proteção de reinicialização natural: saltar quando a janela murada de 5 horas for reiniciada dentro de `sessionResetGuardMinutes` (90) ou a janela murada semanal dentro `weeklyResetGuardHours` (12).
6. Piso semanal: ignore uma reposição de 5 horas quando o resto semanal estiver abaixo de `weeklyFloorPercent` (10).
7. Modo `last-resort` : saltar enquanto outra conta no âmbito do mesmo fornecedor tiver pelo menos `poolHeadroomPercent` (10) restante em ambas as janelas. Os gatilhos de crédito expirado contornam isso.
8. `dry-run` regista uma linha e não resgata nada; `last-resort` e `eager` resgatam.

A falta de dados de quota nunca desbloqueia um resgate: um tempo de reposição desconhecido ou saltos de utilização semanal.

**Reposição da sessão Claude :** com o recurso desativado ou `claudeSessionReset` desativado, a comutação `autoLimitReset` por conta decide exatamente como antes. Com ambos ativados, a funcionalidade substitui as alternâncias por conta: uma conta no âmbito pode reivindicar apenas quando a política o permite, e no modo `dry-run` não é feita nenhuma reivindicação.

**Segurança:** o trabalho resgata no máximo um crédito por tick, decide antes de listar os créditos (uma conta ignorada nunca é listada), utiliza chaves de idempotência `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` e recua uma conta durante 1 h após uma listagem ou resgate com falha. Cada decisão de resgate, falha e simulação é gravada em `audit_log` (`action: "bankedReset.redeem"`, sem tokens ou IDs de crédito); os limites são contados a partir destas linhas, para que sobrevivam às reinicializações. Os resgates bem-sucedidos também acionam o webhook `provider.reset_redeemed`.

Guardas de regressão: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Afinidade de sessão (#7274)

**Âmbito:** uma sessão de cliente (cabeçalho `X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` ) fixada numa ligação, por** qualquer** provedor.

**Finalidade:** manter um agente multiturno (Claude Code, auxiliar, agentes personalizados) na mesma conta em todos os pedidos, reduzindo a perda de contexto entre contas e repetidos 429s de arranque a frio em fornecedores com estado de sessão por conta.

**Implementação:**

- resolução TTL : `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Novos pins: `fill-first`, `priority` e `cost-optimized` fixam uma nova sessão na primeira conta elegível por ordem de prioridade (ignorando as contas no seu limite de concorrência), para que as prioridades mais baixas permaneçam apenas para failover. `expiry-first` com `expiryFirstOrder: "deadline"` fixa-o na conta cuja quota é reposta em primeiro lugar. As outras estratégias de conta, e `expiry-first` na sua ordem `rate` padrão, fixam-na na conta utilizada menos recentemente (`startsNewSessionsOnLru()`).
- Extração de cabeçalho (genérico, qualquer fornecedor): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Tabela de pinos persistentes: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Configuração: `sessionAffinityTtlMs` ( TTL global em ms, `0` desativa) — `src/lib/db/settings.ts`. Renomeado do `codexSessionAffinityTtlMs` apenas do Codex pela migração `124_generic_session_affinity_ttl.sql`, que transporta qualquer Codex TTL previamente configurado como o novo padrão.

Antes do #7274, `resolveSessionAffinityTtlMs()` foi hard-bailed para `0` para todos os fornecedores, exceto `codex`, pelo que a configuração TTL (e os cabeçalhos de sessão) não teve qualquer efeito em mais lado nenhum, mesmo que o mecanismo de fixação e a extração de cabeçalhos já fossem independentes do fornecedor. A correção removeu esse retorno antecipado; o TTL aplica-se agora uniformemente a todos os fornecedores, uma vez definidos globalmente acima de `0`.

Os três cabeçalhos de afinidade de sessão nunca são encaminhados para montante. Os executores — constroem os seus próprios cabeçalhos upstream a partir do zero, em vez de passar os cabeçalhos do cliente, pelo que este permanece apenas um ID de correlação interna.

### Failover após uma credencial revogada (`revokedCredentialFailover`)

**Âmbito:** uma solicitação de cliente (cada alvo de uma solicitação combinada partilha-a). Aceitar; em falta ou `any-account` mantém o failover padrão.

**Finalidade:** quando uma conta responde com uma classe de revogação 401 (`token_invalidated`, `token_revoked`, um token de atualização rejeitado, uma conta desativada), o router predefinido reproduz o pedido na conta seguinte. Para licenças OAuth que partilham um espaço de trabalho upstream (por exemplo, várias licenças ChatGPT Business/Team ), isto reproduz uma conversa iniciada no assento revogado numa licença irmã do mesmo espaço de trabalho. Os operadores que preferem apresentar o 401 podem limitar ou desativar este failover.

- Configuração: `revokedCredentialFailover: { mode, providers }` — `mode` é `any-account` (padrão), `other-workspace` (ignorar contas com o mesmo `providerSpecificData.workspaceId`, o valor Codex envia como `chatgpt-account-id`) ou `none` (nenhuma outra conta do fornecedor; o cliente recebe o 401). `providers` substitui `mode` por ID do fornecedor. Esquema: `src/shared/validation/settingsSchemas.ts`; resolução: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Aplicação: `src/sse/handlers/chat/revokedCredentialFailover.ts` (classificador e proteção com âmbito de pedido), ligado ao `handleSingleModelChat` em `src/sse/handlers/chat.ts`. Um alvo combinado que o guarda bloqueia é respondido localmente com `revoked_credential_failover_blocked`, um código com âmbito de pedido, para que a conta que nunca marcou não seja arrefecida.
- Apenas o failover na solicitação é alterado. A conta revogada ainda é marcada por `markAccountUnavailable` e pelo caminho de atualização como antes, e um pedido posterior é encaminhado normalmente. As contas sem ID de espaço de trabalho nunca são tratadas como partilhando um; utilize `none` quando isso for demasiado permissivo.

Guarda de regressão: `tests/unit/revoked-credential-failover.test.ts`.

### Locações exclusivas de ligação de sessão gerida

**Âmbito:** um HTTP client/session gerido ativo tem uma ligação OmniRoute elegível.

**Finalidade:** fornece propriedade de ligação única e durável para clientes que necessitam de uma barreira de encaminhamento rígida entre pedidos. Isto difere da afinidade de sessão, que é uma preferência de continuidade suave: uma concessão exclusiva persiste no estado do ciclo de vida em SQLite, impõe a exclusividade global do proprietário ativo e da ligação ativa e rejeita uma geração obsoleta antes do envio do fornecedor.

O recurso é opcional por chave API. Uma chave gerida deve ter o âmbito `lease:exclusive` e uma lista `allowedConnections` explícita e não vazia. Qualquer cliente HTTP pode utilizar o terminal do ciclo de vida; não é necessário nenhum nome de cliente, agente de utilizador, fornecedor, método OAuth ou modelo. O leasing tem uma ligação, não um modelo, pelo que uma alteração de modelo mantém a ligação enquanto a ligação permanece normalmente elegível. As regras normais de modelo, quota, integridade, arrefecimento e lista de permissões continuam válidas e podem fazer a transição da mesma geração para outra ligação gratuita qualificada.

O ciclo de vida é `POST /api/v1/session-leases` com ações JSON `acquire`, `renew` e `release`. Os pedidos de inferência gerida apresentam o valor `X-OmniRoute-Lease-Owner` opaco e `X-OmniRoute-Lease-Generation` exato. O proprietário utiliza `vlo_` seguido de 43 caracteres base64url; apenas o seu hash SHA-256 é armazenado. Cada barreira de despacho final também liga a chave API autenticada ID e a ligação ativa ID. Os cabeçalhos de controlo de arrendamento são removidos dos registos, dos instantâneos de pedidos retidos e dos cabeçalhos do executor upstream.

Se o encaminhamento comum tiver candidatos geridos elegíveis, mas cada candidato livre estiver ocupado por um arrendamento ativo estrangeiro, OmniRoute devolverá HTTP `429`, código de capacidade de arrendamento indisponível, um estado de espera por capacidade e um `Retry-After` limitado derivado do primeiro vencimento relevante. A elegibilidade vazia comum não é contenção de arrendamento e mantém a sua semântica de erro de encaminhamento existente.

Os mecanismos relacionados permanecem separados:

- A ocupação da sessão OAuth é uma distribuição local suave do processo para as contas OAuth.
- Os semáforos de conta concedem permissões de simultaneidade de pedidos e terminam quando um pedido é concluído.
- Os alugueres exclusivos de sessões geridas são propriedade de ciclo de vida durável com limite de geração.

---

## 3. Bloqueio de modelo

**Âmbito:** fornecedor + ligação + modelo triplo.

**Âmbito principal por estado:** o estado de falha decide em que chave um bloqueio escreve (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — uma cota ou sinal de autorização — bloqueia o** família de quota** : para codex todo o âmbito `codex` / `spark` (cada modelo `gpt-5*` da ligação), para outros fornecedores `getQuotaScopedModelForProvider()`.
- `404` bloqueia o modelo simples (`getModelLockKey()` estreita `not_found`).
- Qualquer outro estado — `5xx` transport/server falhas e OmniRoute sintetizado pelo próprio `502` da validação de qualidade — bloqueia o** exato** apenas tupla provider/connection/model. Um mau fluxo num modelo não é evidência da quota da conta; antes desta regra, uma resposta vazia em `codex/gpt-5.6-luna` removia todos os modelos `gpt-5*` dessa ligação do encaminhamento durante 2 a 30 minutos (escalando) enquanto a sua quota se mantinha intacta.
- A opção explícita `scope` do chamador ganha sempre (Antigravity passa `"exact"`).

**Finalidade:** evite desativar uma ligação inteira quando apenas um modelo está indisponível ou com quota limitada.

**Exemplos:**

- Fornecedores de quotas por modelo que retornam 429
- Fornecedores locais que retornam 404 para um modelo em falta
- Falhas de permissão mode/model específicas do fornecedor (por exemplo, modos Grok )

**Implementação:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Painel de arrefecimento do modelo (v3.8.0)

UI: Definições de arrefecimento do modelo → (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Lista bloqueios ativos com: fornecedor, ligação, modelo, motivo, expiresAt. Os operadores podem reativar manualmente um modelo do cartão.

**REST API:**

- `GET /api/resilience/model-cooldowns` — lista bloqueios ativos
- `DELETE /api/resilience/model-cooldowns` — reativação manual. Corpo: `{provider, connection, model}`. Autorização: gestão.

### Gestor de resfriamento

UI: Monitorização do gestor de refrigeração → (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Uma página para cada ligação que está fora do encaminhamento por um motivo transitório, em vez de abrir cada página do fornecedor. Lista os tempos de espera de ligação, os bloqueios de modelo e os estados de terminal, limpa-os por ligação, para uma seleção ou para todas as ligações de um fornecedor e edita as regras de tempo de espera mais ajustadas: `streamStallCooldown.enabled` e o OAuth base de arrefecimento/chave API `connectionCooldown` e passos máximos de espera (guardados através `PATCH /api/resilience`). Os estados terminais (`banned`, `expired`, `credits_exhausted`) são listados, mas nunca aqui apagados.

O** Regras de arrefecimento de erros** card na mesma página edita as regras de erro do operador (`settings.providerErrorRules`) e os padrões genéricos por fornecedor (`settings.providerErrorDefaults`) através de `PATCH /api/settings` — consulte "Regras declaradas pelo operador" no §7 para saber como correspondem. As durações são standard (sem arrefecimento explícito), 30 minutos, 1 hora, 5 horas, 24 horas ou um personalizado de 1 a 43.200 minutos (30 dias).

**REST API** (`src/lib/resilience/cooldownManager.ts`, autenticação: gestão):

- ligações `GET /api/resilience/cooldowns[?provider=]` — com estado, tempo de espera restante, nível de espera, último tipo de erro e bloqueios de modelo (sem credenciais)
- `POST /api/resilience/cooldowns` — corpo `{connectionIds: string[]}` ou `{all: true, provider?}`; retorna `{cleared, unchanged, skippedTerminal, lockoutsCleared}`

### Definições de bloqueio UI + recuperação de queda de sucesso (v3.8.23)

O bloqueio do modelo passou de um comportamento codificado sempre ativo para uma funcionalidade opcional totalmente configurável com o seu próprio cartão de definições e um caminho de recuperação de autocorreção.

**Cartão de definições:** Definições → Bloqueio do modelo (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Isso é** distinto** do `ModelCooldownsCard` de leitura apenas acima (que _lista_ apenas os bloqueios ativos) — a nova placa _configura os parâmetros_. Os padrões estão em `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Definição               | Predefinição                     | Significado                                                                    |
| ----------------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| `enabled`               | `false`                          | O bloqueio do modelo — de alternância principal é** desativado por defeito** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Estados upstream que contam como uma falha no âmbito do modelo.                |
| `baseCooldownMs`        | `120_000` (120 s)                | Duração do bloqueio inicial para a primeira falha.                             |
| `maxCooldownMs`         | `1_800_000` (30 min)             | Limite o tempo de espera escalonado.                                           |
| `maxBackoffSteps`       | `10`                             | Etapas máximas de escalonamento de retirada exponencial.                       |
| `useExponentialBackoff` | `true`                           | Se as falhas repetidas aumentam exponencialmente o tempo de espera.            |

As definições persistem no armazenamento das definições normais e são validadas através do esquema de definições de resiliência; a placa fixa `baseCooldownMs`/`maxCooldownMs` (com `maxCooldownMs ≥ baseCooldownMs`) e `maxBackoffSteps`.

**Recuperação de decadência de sucesso:** A recuperação é** não** expiração puramente do temporizador. Uma resposta saudável faz com que a contagem de falhas do modelo volte para baixo, de modo que um modelo que recuperou a meio da janela pare de escalar (e limpe) antes que o seu temporizador o fizesse. Num alvo de combinação bem sucedido, `open-sse/services/combo.ts` chama `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`), que** metades** o `failureCount` armazenado (`Math.floor(failureCount / 2)`); quando atinge `0` a entrada de bloqueio é totalmente excluída. A contraparte `recordModelLockoutFailure()` incrementa a contagem (e aumenta o tempo de espera) nas falhas dentro da janela de escalonamento. Esta queda de sucesso é um acréscimo à expiração simples do temporizador — qualquer caminho pode reativar um modelo.

### Cooldown do modelo Cross-Key (opcional, desativado por defeito)

**Âmbito:** modelo + do fornecedor, em cada connection/key desse fornecedor.

**Finalidade:** impedir que uma única interrupção a montante transitória seja multiplicada pelo tamanho do pool de chaves. Quando várias chaves distintas de um fornecedor respondem ao mesmo modelo com um erro transitório do servidor, a rotação pelas chaves restantes apenas queima todas as tentativas na mesma falha. Uma vez que o guarda é acionado, arrefece o modelo nas teclas ALL por um curto período, de modo a que o encaminhamento avance para um modelo irmão ou alvo imediatamente; outros modelos do mesmo prestador continuam elegíveis.

**Implementação:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), registado a partir de `markAccountUnavailable()` em `src/sse/services/auth.ts`, consultado por `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` em `open-sse/services/accountFallback.ts`, e limpo por `clearModelLock()`, `decayModelFailureCount()` (resposta saudável) e `clearAllModelLockouts()`. `scanTransientModelLock()` e o auxiliar de arrefecimento combinado classificam o motivo `cross_key_model_cooldown` como transitório para esperas curtas de novas tentativas combinadas.

**Invariantes:**

- Desligado, a menos que `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (padrão `false`).
- Viagens só após >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (padrão `2`)** distinto** `connectionId` s falham no mesmo `(provider, model)` com um estado de qualificação dentro de `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (padrão `120000`).
- Uma chave que falha repetidamente nunca a desarma; a janela de falha é reposta quando o arrefecimento é acionado.
- `429` nunca é contabilizado, mesmo que esteja listado; apenas os códigos transitórios 5xx são aceites (padrão `502,503,504`).
- A duração do arrefecimento é `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (padrão `45000`); a expiração é lenta e failures/entries obsoleto é removido na leitura e escrita, com um mapa limitado para que o estado não possa vazar memória.
- Filtro de fornecedor opcional: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (IDs canónicos separados por vírgula, desmarque = todos os fornecedores).

Guarda de regressão: `tests/unit/cross-key-model-cooldown.test.ts`.

**Estado:** Os bloqueios são mantidos** na memória** ( `Map` s por processo de `ModelLockoutEntry` codificados por `provider:connectionId:model`, bloqueios de âmbito exacto por `provider:connectionId:exact:model`), não persistidos no DB — são perdidos no reinício. As _configurações_ são persistidas; o _estado_ de bloqueio ativo é efémero.

---

## 4. Controlo de simultaneidade de quota-partilha (v3.8.36)

As contas de subscrição (GLM, MiniMax, etc.) geralmente só aceitam ~ 1–3 pedidos simultâneos; exceder isso aciona 429s e cooldowns. Isto é agudo sob** quota-partilha** (`qtSd/…`) combos, em que várias chaves API partilham uma conta upstream. Três camadas evitam que uma conta partilhada seja inundada.

### Limite de simultaneidade por ligação (`max_concurrent`)

Cada ligação de fornecedor pode declarar um tecto `max_concurrent` (`provider_connections.max_concurrent`, definido na ligação modal / API / DB). Deixe-o vazio sem limite. Este é o botão único que aciona a camada de serialização abaixo de — e a configura para a simultaneidade real da conta (por exemplo, GLM ~ 1, MiniMax ~ 2).

Numa combinação com uma estratégia ordenada, um alvo cujas ligações estão todas no seu limite é ignorado enquanto outro alvo pode satisfazer o pedido. Quando um passo não nomeia nenhuma ligação, a estratégia de conta do fornecedor escolhe entre as ligações que ainda têm slot. Quando ninguém o consegue, ou quando o combo tem um único alvo, um passo que não nomeia nenhuma ligação aguarda um slot. Um passo que nomeia a sua ligação, ou que a estratégia se expande para um alvo por ligação, não espera a menos que o seu fornecedor tenha a sua própria fila de contas: quando cada passo é ignorado desta forma, a resposta é `429 concurrency_limited`. Com `queueDepth` acima de `0` no combo, ambos os tipos de passo aguardam `queueTimeoutMs` por um slot antes do combo avançar.

### Limites de simultaneidade por modelo (`modelConcurrency`)

Uma ligação pode também declarar limites exatos de simultaneidade por modelo dentro do seu mapa `rateLimitOverrides` :

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Defina-o no modal de ligação (** O limite de taxa substitui os limites de simultaneidade → por modelo** , um `model=cap` por linha) ou através de `PATCH /api/providers/[id]` com o mesmo formato JSON. Semântica chave:

- **Em toda a ligação versus específico do modelo:** `maxConcurrent` continua a ser o teto partilhado para toda a ligação. Quando ambos se aplicam, ambas as portas são adquiridas atomicamente na mesma porta composta (`global → provider → account → model`); o comportamento efetivo é o limite aplicável mais rigoroso.
- **Correspondência exata da chave do modelo:** a chave é a string do modelo passada ao executor após a resolução de encaminhamento — normalmente o ID do modelo upstream simples (`glm-5`), e não um alias `provider/model` do lado do cliente (`zai/glm-5` não corresponde `glm-5`). Os valores são limites máximos de pedidos simultâneos de número inteiro positivo.
- **Enfileiramento local, sem descoberta:** os pedidos em excesso são enfileirados localmente com a semântica queue/timeout existente (erros de admissão `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` digitados). OmniRoute não descobre nem infere a política upstream. — impõe os limites exatos que o operador configurou. Um modelo saturado nunca desativa o fornecedor e nunca cria um bloqueio permanente do modelo; o comportamento a montante 429/cooldown/fallback continua a ser o backstop de erro.
- **Âmbito por ligação e por processo:** caps são por ligação à base de dados e mantidos em memória, pelo que duas ligações que reutilizam a mesma chave API upstream não são coordenadas entre si.
- **Não configurado significa inalterado:** omitir o mapa (ou deixar o campo do painel em branco) não acrescenta nenhuma porta de modelo. Exemplo de configuração sem declarar qualquer limite de fornecedor universal:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Limite de pedido diário por ligação (`rpd`)

`rateLimitOverrides.rpd` limita quantas solicitações de chat uma ligação envia por dia. Defina-o no modal de ligação (** O limite de taxa substitui → RPD** ) ou através do API; `0` ou um campo em branco significa sem limite:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Reiniciar:** `rolling` (padrão) conta as últimas 24 horas; `fixed` inicia um novo dia em `rpdResetTime` (UTC, `00:00` padrão ).
- **Janela:** `rpdWindowHours` (1–24, norma 24) encurta o período que o limite abrange. O Rolar conta há tantas horas. Corrigida a contagem de janelas deste comprimento a partir de `rpdResetTime` e a iniciar aí todos os dias: `5` a partir de `00:00` zera às 05, 10, 15, 20 e 00 h.
- **O que conta:** todas as tentativas de chat entregues ao fornecedor, incluídas as que falharam e os testes do modelo do painel. Um pedido recusado pela fila local devolve o seu slot.
- **Na tampa:** a ligação obtém `rate_limited_until` = a sua próxima reposição e o pedido vai para outra conta ou destino de combinação. Sem sobrar nada, o cliente recebe um erro de limite de taxa. É uma recusa local: sem falha de disjuntor, sem bloqueio de modelo.
- **Mudando a tampa** levanta a pausa que o antigo escreveu e mantém a contagem. Um tempo de espera mais longo definido pelo fornecedor nunca é reduzido ou aumentado.
- **Reiniciar:** as contagens são mantidas em `key_value` (namespace `rpdCounters`), gravadas em 15 segundos e no encerramento.

### Serialização de pedido de quota partilhada

Quando um despacho de quota partilhada tem como alvo uma ligação que declara um `max_concurrent` positivo, os pedidos simultâneos para esse** conta** são serializados através de um semáforo por ligação (chave `qsconn:<connectionId>`): excesso de pedidos** espere na fila** em vez de inundar a conta. Isso é** falha aberta** — uma fila saturada ou tempo limite prossegue sem um slot, em vez de rejeitar um pedido despachável. Ativar** Configurações → Resiliência → Simultaneidade de quota partilhada por ligação** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, padrão activado). Sem um limiar `max_concurrent` o comportamento permanece inalterado.

> A porta de encaminhamento de quota-partilha (`selectQuotaShareTarget`, DRR + P2C) é aberta em caso de falha e apenas _desprioriza_ uma ligação at-cap — com um pool de ligação única que não pode ser limitado, pelo que este semáforo é o que realmente contém a inundação.

### Nova tentativa com reconhecimento de arrefecimento combinado

Para cada estratégia de combinação, exceto round-robin, fusão e pipeline (quando ativado), um pedido que cristalizaria um 429 para um arrefecimento transitório SHORT espera e reenvia em vez de devolver o 429 — isto cobre janelas TPM/RPM da classe Gemini (~ 60s retry-after) em combos de vários modelos, por exemplo, ambos os alvos de um combo de 2 modelos atingindo um limite de taxa por modelo. Delimitado por `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) em** Configurações → Resiliência** ; `COMBO_COOLDOWN_WAIT_*` env vars define os padrões até que um valor seja aí guardado. Nunca espera por motivos `quota_exhausted` (bloqueado até à meia-noite) ou auth/not-found. Com `comboTimeoutMs` definido, uma espera que não pode terminar antes desse prazo não começa (#18998): o combo responde imediatamente com a sua resposta do terminal em vez de um `COMBO_TIMEOUT` 504.

Um alvo cujo bloqueio expirou enquanto um alvo mais lento ainda recusava já está livre, pelo que o combo inicia uma ronda extra de uma só vez em vez de esperar pela mais lenta. A ronda extra não conta para `maxAttempts`, mas as suas chamadas contam para `maxGlobalAttempts`. Se falhar, a próxima espera será para os destinos que ainda estavam bloqueados quando foi iniciado, e essa espera conta. Não há ronda extra quando não é permitida qualquer espera ou quando `comboTimeoutMs` sai menos tempo do que a última ronda.

O round-robin ainda usa esta espera por uma vez do Codex nativo fixada numa ligação.

Um combo pode ser desativado com `config.comboCooldownWaitEnabled: false`. Apenas `false` literal desativa estas esperas combinadas partilhadas (arrefecimento pós-despacho e esperas circuit-open/model-lock pré-despacho) e a sua extensão de tempo limite de orçamento de espera. Missing ou `true` preserva a política global; `true` não pode ativar a espera desativada globalmente. Um `targetTimeoutMs` explícito ainda ganha. Esta desativação não altera a espera de pré-despacho separada do código nativo do Codex.

A mesma porta cobre o caso de pré-despacho (#16319): quando cada alvo de um combo é ignorado antes de qualquer tentativa ser feita porque o seu modelo fica num bloqueio transitório curto, o caminho de tentativa zero aguarda o bloqueio sob os mesmos limites e reenvia, em vez de responder a um `503 ALL_TARGETS_SKIPPED` sem dicas. Quando não é permitida qualquer espera (teto, tentativa ou orçamento esgotados, ou recurso desativado), a resposta do terminal é atualizada para `429 rate_limit_error` transportando `retry_after` / `reset_at` a partir da primeira expiração transitória do bloqueio; Os bloqueios de quota, autenticação e não encontrado mantêm o 503 sem dicas.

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

## 5. Controlo de Admissão da Fila de Pedidos (v3.8.49 · issue #6593)

**Âmbito**: a fila local de rate limit por fornecedor+ligação (`open-sse/services/rateLimitManager.ts`,
suportada pelo Bottleneck), uma camada abaixo dos três mecanismos acima.

**`maxWaitMs` limita a espera em fila; `executionMaxWaitMs` limita a execução.**
Os dois são deliberadamente separados, e nenhum alimenta o outro.

`resilienceSettings.requestQueue.maxWaitMs` é o **orçamento de espera em fila**: cobre
a espera por um slot do fornecedor e depois a permanência em QUEUED, e o seu
temporizador é limpo no momento em que a tarefa sai de QUEUED e começa a executar
(`rateLimitManager.ts`, `wrappedFn`). Um pedido que o exceda nunca chega
ao upstream. Predefinição de 30000ms, fornecida por `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS`
em `src/lib/resilience/settings.ts` e fixada por
`tests/unit/ratelimit-admission-control-6593.test.ts`, pelo que uma alteração a esse valor
torna esse teste vermelho em vez de deixar este parágrafo silenciosamente desatualizado.

`resilienceSettings.requestQueue.executionMaxWaitMs` é o que o Bottleneck
recebe como `expiration` da tarefa, cujo temporizador só arranca após o despacho. É
uma salvaguarda para executores sem um timeout de upstream próprio, e é
elevado ao timeout de início de fetch do próprio executor quando este é mais longo, para
não poder cortar uma resposta saudável em curso. Predefinição de 600000ms (10 min).

Alimentar o orçamento da fila no `expiration` era o que costumava matar gateways não incrementais
a meio do voo — estes funcionam legitimamente durante minutos antes dos primeiros bytes —
e é por isso que uma expiração é exposta como `code:
"RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504), enquanto o orçamento da fila transporta o
código de timeout da fila. Substitua qualquer um deles através de `RATE_LIMIT_MAX_WAIT_MS` /
`RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (env) ou do dashboard
(**Definições → Resiliência**). Ambos são limitados ao intervalo 1ms–24h quando normalizados.

**Precedência, para ambos:** a variável de ambiente apenas fornece a _predefinição_. Um valor
persistido em `resilienceSettings.requestQueue` (dashboard / patch de API, guardado
em `key_value`) prevalece sobre ela, e um
`rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` por ligação prevalece sobre esse. Definir
a variável de ambiente numa implementação que já tem um valor persistido, portanto,
não muda nada — limpe ou atualize antes a definição persistida.

A permanência em fila é limitada por `maxWaitMs`; o `maxQueueDepth` abaixo limita quantos
chamadores podem estar em fila em simultâneo.

**Retries declarados no corpo: pacing vs bloqueio.** Um corpo 429 pode indicar a sua própria espera
(Gemini `RetryInfo.retryDelay`, texto "retry after Ns"), que o
`updateFromResponseBody` lê. Uma espera que cabe no `maxWaitMs`
da ligação é pacing: o limiter esvazia o seu reservatório durante esse tempo e as chamadas em fila
são despachadas quando este volta a encher. Uma espera mais longa do que `maxWaitMs` não é algo que a
fila possa aguardar — o Gemini responde a uma quota diária esgotada com
`retryDelay: "86399s"`. O `Retry-After` retransmitido no 429 reconstruído (#16528)
já faz com que o motor de fallback bloqueie o modelo durante essa janela, mas pausar
também o limiter por causa disso continuaria a bloquear qualquer chamada que chegue à chave mais cedo
(após um reset de resiliência, por exemplo) durante todo o `maxWaitMs`. Quando essa espera provém de um detalhe `RetryInfo`
tipado da Google (a proveniência `google_rpc_retry_info`) e o limiter da chave
já tem âmbito no modelo (ver `getLimiterKey`), o 429 passa a ser um
bloqueio do modelo nessa ligação (`lockModelForLongBodyRetry` em
`open-sse/services/rateLimitManager/bodyRetryPause.ts`, com teto de 24h), e o
limiter não é pausado. A seleção de conta salta esse bloqueio através de
`isModelLocked()`, tal como o gate de pré-despacho do combo para alvos fixados
à ligação. No antigravity, cujo limiter é por família de quota, o bloqueio é
no modelo exato, tal como os seus outros bloqueios de quota. O nome que o cliente pediu
também é bloqueado quando um alias o resolveu para esse modelo, porque essas verificações usam
o nome solicitado; é bloqueado exatamente (`lockExactModel`), pelo que um alias que
atrasse uma família de quota do antigravity ou um âmbito codex nunca bloqueia o seu próprio. Uma
dica em texto livre, um `retryDelay` não tipado, ou um
limiter partilhado por toda a ligação mantém a pausa. Quando o limiter que
o caminho do 429 acabou de reconstruir entra efetivamente em pausa, um chamador cujo tempo restante em fila termina
antes do fim da pausa é rejeitado de imediato com o código de timeout da fila
(`checkLimiterPause`), em vez de esperar que esse tempo se esgote; o fim registado é
ancorado antes de o limiter ser construído, onde o Bottleneck inicia o seu relógio de
renovação, e qualquer alteração posterior ao reservatório esquece-o. Coberto por
`tests/unit/rate-limit-long-body-retry-lockout.test.ts` e
`tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — limite de admissão opt-in (novo).** `resilienceSettings.requestQueue.maxQueueDepth`
limita quantos pedidos podem estar em fila (ainda não despachados) para um
fornecedor+ligação em simultâneo. Quando a fila já contém `maxQueueDepth`
pedidos, um novo pedido é rejeitado de imediato com um erro tipado
`code: "RATE_LIMIT_QUEUE_FULL"` **antes** de chegar sequer a `limiter.schedule()`
— pelo que a rejeição é barata e acontece antes de qualquer trabalho a jusante
de compressão de prompts / tradução para esse pedido. Predefinição `0` =
desativado, preservando o comportamento existente de fila ilimitada; limitado a 0–100000.
Substituição via `RATE_LIMIT_MAX_QUEUE_DEPTH` (env) ou
`resilienceSettings.requestQueue.maxQueueDepth` (dashboard/patch de API).

A própria verificação de admissão é uma função pura
(`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), pelo que
é testável unitariamente sem um limiter Bottleneck real.

> O RFC que abriu #6593 também propôs uma flag
> `bypassCompressionOnRateLimit`. O pipeline
> `open-sse/services/compression/` deste repositório é compressão de
> prompt/contexto no pedido LLM de saída (`chatCore.ts`, em torno do bloco
> `resolveCompressionSettings`/`selectCompressionStrategy`), e não compressão
> de resposta HTTP em corpos 429 sintetizados — não existe um caminho de código
> correspondente para uma flag literal de bypass. Esse passo de compressão de
> prompt também corre atualmente _antes_ de `withRateLimit()` no pipeline de
> pedidos, pelo que reordenar para o ignorar numa rejeição por fila cheia é
> uma alteração separada e maior do que o âmbito deste issue; foi
> intencionalmente **não** implementada aqui e fica como follow-up, caso o
> ganho de poupança de CPU justifique o risco de reordenação.

### Rede de Segurança de Ativação Automática de Limite de Taxa e Proteção de Ligações (`rateLimitProtection`)

**Rede de segurança de ativação automática** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, predefinição `true`):
Por predefinição, o OmniRoute ativa automaticamente a proteção por fila de limite de taxa para todas as ligações ativas de fornecedores com chave API (`getProviderCategory(provider) === "apikey"`). Isto garante que os pedidos recebidos destinados a chaves API upstream sensíveis a limites de taxa são enfileirados e limitados através do Bottleneck, em vez de explodirem em erros 429 no upstream. A rede de segurança pode ser sobreposta através da variável de ambiente `RATE_LIMIT_AUTO_ENABLE` (`false`/`0`/`off` desativa, `true`/`1`/`on` força a ativação), que tem precedência sobre a definição persistida no dashboard (**Definições → Resiliência** / `PATCH /api/resilience`).

**Semântica de `rateLimitProtection` por ligação:**
A proteção de limite de taxa por ligação é controlada através do campo booleano `rateLimitProtection` nas ligações de fornecedores (persistido como `rate_limit_protection` no SQLite):

- **Explicitamente ativada (`rateLimitProtection === true`)**: A proteção de limite de taxa está explicitamente ativada para esta ligação, independentemente da categoria do fornecedor ou de a rede de segurança de ativação automática estar ligada.
- **Explicitamente desativada (`rateLimitProtection === false`)**: Desativa a proteção explícita, mas **não** exclui uma ligação ativa de chave API da rede de segurança global de ativação automática. Em `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`), `false` e `undefined` são equivalentes: apenas `rateLimitProtection === true` é tratado como uma sobreposição explícita. Se `rateLimitProtection` for `false` (ou não estiver definido), uma ligação ativa de chave API continua a corresponder à condição de ativação automática e permanece protegida por limite de taxa.
- **Sem exclusão por ligação**: Um operador não pode atualmente expressar "esta única ligação ativa de chave API deve correr sem proteção por fila de limite de taxa" mantendo a ativação automática ativa para as restantes. Para correr ligações de chave API totalmente sem filas de limite de taxa, a rede de segurança tem de ser desativada globalmente (`RATE_LIMIT_AUTO_ENABLE=false` ou `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Caminhos de escrita suportados:**

- **`POST /api/rate-limits`**: O caminho de escrita de gestão suportado para alternar `rateLimitProtection` numa ligação (`{ connectionId: string, enabled: boolean }`). Chamar este endpoint com `enabled: true` ativa a proteção explícita; chamar com `enabled: false` remove a proteção explícita (embora as ligações ativas de chave API permaneçam cobertas pela rede de segurança global, se a ativação automática estiver ligada).
- **`PUT /api/providers/[id]`**: Deliberadamente **não** aceita nem altera `rateLimitProtection` (#11278). Atualizar os metadados da ligação de fornecedor via `PUT /api/providers/[id]` nunca mudará o estado persistido da proteção de limite de taxa.

---

## 6. Watchdog do débito de streams lentos (#9709)

O mecanismo opcional `resilienceSettings.streamRecovery.throughputWatchdog` deteta um upstream que continua a enviar blocos, mas produz conteúdo do assistente abaixo da taxa de saída útil configurada. É deliberadamente distinto do tempo limite de inatividade: os heartbeats e os metadados não reiniciam nenhum dos temporizadores nem contam como progresso. Também é distinto do prazo limite rígido da tentativa (#9153), que continua a ser um limite de segurança absoluto, independentemente da qualidade da saída.

O watchdog requer um período de aquecimento seguido de uma janela móvel completa antes de poder abortar. Conta os deltas de texto provenientes do Chat Completions e dos eventos de saída da Responses API (uma aproximação conservadora baseada em bytes UTF-8), ignora eventos apenas de utilização e eventos vazios, e suspende a avaliação enquanto estiverem em curso eventos de chamadas de ferramentas ou de raciocínio. Está desativado por predefinição e pode ser ativado com `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` (esse valor de ambiente apenas inicializa a predefinição — um booleano guardado em `resilienceSettings.streamRecovery.throughputWatchdog.enabled` prevalece; consulte a nota sobre a precedência entre ambiente e dashboard no início deste guia); a janela, o aquecimento, a taxa mínima e a saída mínima mensurável são limitados pela camada normal de normalização das definições de resiliência.

Quando ativado, um aborto pelo watchdog é aplicado apenas à tentativa upstream ativa. Antes de quaisquer bytes visíveis para o cliente, o caminho existente de recuperação antecipada para a mesma conta pode reabrir a tentativa. Após a confirmação, o stream nunca é reproduzido cegamente; apenas o contrato existente de continuação segura a meio do stream pode concatenar um sufixo. A finalização continua a ocorrer uma única vez, pelo que a contabilização da utilização e a libertação do semáforo não são duplicadas.

---

## 7. Reafirmação do estado upstream (erros de quota incorretos)

**Âmbito:** um gateway upstream que reporta o esgotamento temporário da quota com o estado HTTP errado.

**Finalidade:** corrigir uma classificação BEFORE de estado enganadora, para que os consumidores a jusante (mecanismo de fallback, agregação combinada, resposta orientada para o cliente) vejam a verdadeira natureza repetível da falha.

Alguns gateways sinalizam o esgotamento da quota TEMPORARY com um estado HTTP não repetível. `agentrouter.org` devolve `403` (por vezes `400`) com um corpo chinês (`用户额度不足` / `额度不足`) em vez do padrão `429`. Clientes como Claude Code tratam `403` como permanente e abortam a sessão e, sem correção, o mecanismo de substituição classificá-lo-ia como `AUTH_ERROR` em vez de um evento de quota.

**Implementação:**

- Correspondente + do registo: `open-sse/config/upstreamStatusRestatement.ts` — uma lista de regras por fornecedor (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), correspondida através de `applyStatusRestatement()`.
- Site de chamada: o bloco `providerFailure:` em `open-sse/handlers/chatCore.ts` (em torno da linha 3654), logo após `parseUpstreamError()` analisar uma resposta upstream com um erro HTTP status (`!providerResponse.ok`) e antes de qualquer classificação ser executada, para que cada consumidor downstream veja o estado corrigido. Os erros incorporados dentro de um fluxo `200` SSE seguem um caminho separado e posterior de análise de fluxo e são** não** coberto por este gancho hoje — uma limitação conhecida, ainda não necessária para o estado incorreto do router do agente (que surge como um erro HTTP status).
- Elegibilidade para novas tentativas: `429` está em `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), pelo que um erro reformulado carrega uma janela de nova tentativa real em vez de aparecer como um `403` morto.
- O `defaultRetryAfterMs` `60s` sintético (`upstreamStatusRestatement.ts`) é apenas o que a resposta reformulada diz ao** cliente** ; não é em si a duração cooldown/lockout interna — da ligação que é governada separadamente por qualquer mecanismo que realmente lide com o erro reformulado (retirada escalonada do Connection Cooldown, §2, `3s` base para fornecedores de chaves API; ou bloqueio de modelo, §3, para fornecedores de quota por modelo, como o agentrouter). O router pode tornar-se elegível para novas tentativas internamente antes da janela dos anos 60 que anuncia ao cliente — espaço intencional, e não um bug.

Os erros permanentes ( `无权访问模型` — do agente router sem acesso a este modelo) são NEVER reafirmados: `excludeMarkers` veta a regra mesmo quando `textMarkers` atinge, então o erro mantém o seu estado original e nada tenta novamente para sempre. A regra de classificação do fornecedor correspondente (`agentrouter-model-access-denied` em `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, um cooldown base declarado `6h` ) é consultada por `checkFallbackError` (`open-sse/services/accountFallback.ts`) _antes_ do retorno antecipado `FORBIDDEN` da categoria apikey genérica, fechado em `honorsRuleLockScope(provider)` (#10334 — atualmente exclusivo do agentrouter através da lista de permissões `HONORS_RULE_LOCK_SCOPE_PROVIDERS` em `providerErrorRules.ts`). O arrefecimento de 6h declarado da regra flui como `fallbackResult.baseCooldownMs`, mas ainda alimenta o caminho de bloqueio de cota por modelo pré-existente (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, inalterado por #10334 exceto para a fonte de arrefecimento): ele é limitado ao `mlSettings.maxCooldownMs` do operador (padrão `1_800_000ms` /30min), como qualquer outro bloqueio de modelo, e o _motivo de bloqueio persistente_ permanece o pré-existente codificado `"forbidden"`, não o regra `"auth_error"` — apenas a duração do arrefecimento é respeitada de ponta a ponta, e não a string de motivo. A própria ligação permanece ativa; modelos irmãos na mesma ligação não são afetados.

Os erros de quota reformulados (`额度不足`) atingem uma regra do fornecedor na produção (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, nenhum arrefecimento declarado do seu próprio — o padrão de espera escalonado da camada de persistência se aplica). Uma vez que #10334, `scope` em `ProviderErrorRuleMatch` IS consumido de ponta a ponta, mas** apenas** para fornecedores na lista de permissões `HONORS_RULE_LOCK_SCOPE_PROVIDERS` (`providerErrorRules.ts` — hoje apenas `"agentrouter"`, fechado via `honorsRuleLockScope()`). Para todos os outros fornecedores, `scope` continua a ser informativo, exatamente como antes #10334. `checkFallbackError` mostra o âmbito da regra correspondente como `fallbackResult.ruleScope`; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) é a guarda partilhada que confirma que um `ruleScope` é genuinamente seguro para ser honrado como um sinal de auto-recuperação em toda a ligação (escopo `"connection"`, razão `quota_exhausted`, nunca `permanent`, nunca `creditsExhausted` — uma defesa contra uma regra futura emparelhando escopo `"connection"` com um estado de conta permanente). Dois consumidores chamam-lhe:

- **Persistência** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): em vez de cair no fornecedor de passagem** por modelo** branch de bloqueio (agentrouter é `passthroughModels: true` → `hasPerModelQuota()` retorna `true`), aplica um** arrefecimento temporário da ligação** — `testStatus: "unavailable"` + `rateLimitedUntil`, nunca um estado de terminal (`credits_exhausted`/`banned`/`expired`) — para que a ligação recupere automaticamente assim que o tempo de espera terminar, em vez de exigir uma reposição manual da credencial. Ignorado para ligações com `disableCooling: true` (#2997): esta desativação também ignora o bloqueio por modelo, para que a ligação permaneça roteável (consulte "Desativação do arrefecimento por ligação" abaixo).
- **Encaminhamento combinado de mesma solicitação** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): o mesmo guarda marca a ligação ao conjunto `exhaustedConnections` na memória, digitado `${provider}:${connectionId}`. Isto apenas ignora um alvo SAME-REQUEST restante que _ele próprio já carrega aquele `connectionId`_ exato no seu próprio objeto de destino (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` antes da pesquisa `exhaustedConnections` ) — uma combinação simples de lista de modelos, onde os alvos irmãos não carregam nenhum `connectionId` fixado próprio e um só é resolvido por despacho a partir do cabeçalho `X-OmniRoute-Selected-Connection-Id` da resposta, nunca atinge aquela correspondência de chave. Para este caso comum, a protecção real contra uma perna restante reutilizando a conta recém-esgotada é NOT este Set — é a camada de persistência acima (o `rateLimitedUntil` da ligação está agora no futuro) combinada com esta mesma protecção suprimindo `transientRateLimitedProviders` para a falha (ver "Design de dois estágios" e o comentário do código na ramificação `isAgentrouterConnectionQuotaScope` em `targetExhaustion.ts`): com este Set deixado sem marcação, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) NOT entra em ação para as restantes pernas do fornecedor, então o filtro `rateLimitedUntil` da seleção de credenciais (`src/sse/services/auth.ts:1238`) é respeitado normalmente e uma perna restante escolhe uma ligação de router de agente diferente e ainda elegível ou falha sem credenciais disponíveis — não força o seu caminho de volta para a ligação que esta ramificação acabou de arrefecer.

### Projeto em duas fases: reformulação do estado e, em seguida, classificação

A reformulação do estado (`upstreamStatusRestatement.ts`) e as regras de classificação do fornecedor (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) são registos separados que codificam o ID do fornecedor e os marcadores de texto, mas são executados em locais diferentes e servem propósitos diferentes: a reformulação reescreve o estado HTTP no início do `chatCore.ts`; as regras de classificação escolhem o substituto `reason` e bloqueiam `scope` (`model` / `provider` / `connection`) dentro de `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

As regras de classificação apenas vêem o erro completo** texto** (necessário para corresponder a marcadores corporais como `额度不足`) para os fornecedores listados na lista de permissões `FULL_TEXT_RULE_PROVIDERS` em `providerErrorRules.ts` — atualmente apenas `"agentrouter"`. Para todos os outros** catálogo integrado** fornecedor, `checkFallbackError` entrega `getProviderErrorRuleMatch` apenas o erro estruturado (`{code, type}`), que é suficiente para as regras header/status/code-based mas cego para os marcadores de corpo de texto. O auxiliar `resolveRuleMatchBody()` realiza esta seleção: texto de erro completo para os fornecedores autorizados, caso contrário, o erro estruturado. Adicionando um** embutido** O fornecedor para `FULL_TEXT_RULE_PROVIDERS` é uma opção explícita por fornecedor. — existe para que o caminho padrão para cada fornecedor que não esteja na lista permaneça inalterado byte a byte.

O `scope` de uma regra (`model` / `provider` / `connection`) é uma opção separada do `FULL_TEXT_RULE_PROVIDERS`: `checkFallbackError` apenas o apresenta como `fallbackResult.ruleScope`, e os consumidores a jusante apenas o honram como algo diferente de um rótulo informativo, para os fornecedores na lista de permissões `HONORS_RULE_LOCK_SCOPE_PROVIDERS` no mesmo ficheiro (bloqueado via `honorsRuleLockScope()` — hoje apenas `"agentrouter"`). Consulte "Erros de quota reformulados" acima para saber o que uma correspondência `scope: "connection"` faz realmente quando um fornecedor está nessa lista de permissões.

**As regras declaradas pelo operador #11104 — ignoram ambas as listas de permissões.** Um operador pode declarar uma regra por fornecedor em tempo de execução através de `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) sem editar este ficheiro. Bloquear uma regra de operador atrás das listas de permissões `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — destinadas a proteger o** predefinição** o comportamento das regras de catálogo integradas — tornaria o mecanismo de configurações inerte para todos os fornecedores, exceto aqueles já listados lá, uma vez que a declaração da regra já é a aceitação explícita do operador. `resolveRuleMatchBody()` e `honorsRuleLockScope()` verificam primeiro `hasOperatorRuleForProvider()` : um fornecedor com uma regra de operador obtém o texto bruto do erro e tem o seu `scope` declarado honrado, independentemente de também aparecer em qualquer uma das listas de permissões.

**Regras declaradas pelo operador** (`OperatorProviderErrorRule`): cada regra tem um `status` opcional e um `match` opcional (uma substring simples e sem distinção entre maiúsculas e minúsculas do texto do erro, nunca um RegExp, pelo que não pode causar ReDoS) e deve definir pelo menos um dos dois. Quando ambos estão definidos, são editados com AND; um campo omitido corresponde a qualquer coisa, então `{match: "insufficient_quota"}` corresponde a qualquer estado que contenha esse código. A primeira regra correspondente vence. `cooldownMs` aceita até 30 dias; máximo 50 regras no total.

**Padrões abrangentes** (`settings.providerErrorDefaults`, opt-in, definido através de `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` com `cooldownMs` de 1 minuto a 30 dias. Um padrão aplica-se apenas quando nenhuma regra de operador e nenhuma regra de catálogo integrada corresponde e apenas aos erros 402, 403, 408, 429 e 5xx. Os erros de formato de pedido (400, 404, 409, 413, 422) e 401 simples mantêm o seu próprio tratamento. Sem `reason` explícito, o motivo vem do status, da mesma forma que `classifyError` faz. Declarar um padrão conta como regra de operador para `hasOperatorRuleForProvider()`, pelo que o seu `scope` (padrão `"connection"`) é respeitado. O arrefecimento eficaz de um padrão é o mais longo do seu `cooldownMs` e da própria dica de nova tentativa do fornecedor (`Retry-After`, `x-ratelimit-reset` ou uma dica de reset no corpo, a mesma dica que o motor honra quando a configuração de arrefecimento da ligação "usar dicas de nova tentativa upstream" está ativada), pelo que um padrão pode esticar uma dica upstream curta, mas nunca interromper um reset real. Uma regra de operador explícita mantém o seu `cooldownMs` exato. Nem uma regra nem um padrão ignoram os protetores de arrefecimento de ligação em `markAccountUnavailable`: um arrefecimento ativo e mais longo nunca é reduzido e um estado de terminal nunca é substituído. Os detetores de texto integrados executados anteriormente no `checkFallbackError` (créditos esgotados, quota diária, conta desativada) ainda têm precedência para as suas próprias frases.

**A lacuna conhecida — `providerRuleRegistry` nunca é consultada para HTTP 400.** A ramificação `BAD_REQUEST` de `checkFallbackError` classifica o estado 400 inteiramente através das suas próprias matrizes de padrão (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS`, etc. em `accountFallback.ts`) e retorna antes que a ramificação `configuredRule`/`getProviderErrorRuleMatch` acima dela seja alcançada. Uma regra de catálogo integrada (ou uma regra de operador) com `status: 400` é sintaticamente válida, mas nunca será despoletada. Nenhuma regra existente tem como alvo 400 hoje, pelo que nada na produção é afetado —, mas uma regra 400 futura precisa que esta ramificação seja tocada primeiro, o que é uma mudança maior do que adicionar uma regra (reclassifica 400 para cada fornecedor que já depende do comportamento da matriz padrão) e está fora do âmbito para uma adição de regra de fornecedor único.

### Adicionar um novo gateway com declaração de quota incorreta

1. Registe uma matriz de regras em `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Mantenha `textMarkers` específico do fornecedor; nunca reutilize frases genéricas em inglês que colidam com `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`).
2. Opcionalmente, registe as regras de classificação em `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`) para escolher o âmbito de bloqueio correto (`connection` para quota em toda a conta, `model` para erros por modelo). Este passo só entra em vigor na produção para fornecedores cujas regras necessitem do texto de erro completo (marcadores de corpo): adicione o ID do fornecedor ao `FULL_TEXT_RULE_PROVIDERS` no mesmo ficheiro — caso contrário, `checkFallbackError` apenas entregará à regra o erro `{code, type}` estruturado e uma regra de texto de corpo nunca corresponderá ao tráfego ao vivo. As regras que correspondem puramente ao `status`/`headers` (como o Opencode ou o Minimax) não necessitam desta opção. Separadamente, se a regra declarar `scope: "connection"` e a intenção for um arrefecimento real em toda a ligação mais o salto combinado do mesmo pedido (não apenas um rótulo informativo), adicione o ID do fornecedor a `HONORS_RULE_LOCK_SCOPE_PROVIDERS` no mesmo ficheiro — é isto que bloqueia o consumo `isAgentrouterConnectionQuotaScope()` -style em `markAccountUnavailable()` (`src/sse/services/auth.ts`) e `applyComboTargetExhaustion()` (`open-sse/services/combo/targetExhaustion.ts`); sem ele, `scope` ainda flui através de `fallbackResult.ruleScope`, mas nada actua sobre ele.
3. Adicione testes unitários espelhando `tests/unit/upstream-status-restatement.test.ts` e `tests/unit/agentrouter-error-rules.test.ts` (incluindo os protetores not-permanent/not-creditsExhausted e — se o fornecedor necessitar da lista de permissões — um teste afirmando `resolveRuleMatchBody()` devolve o texto completo apenas para esse fornecedor).

Não é necessária qualquer alteração em `chatCore.ts`, `classifyError` ou combo.

#### Bloqueio com bucket de saída (#10880)

Os fornecedores em `EGRESS_BUCKETED_LOCK_PROVIDERS` (família opencode) são tratados como upstream com intervalo de IP (o nível gratuito de código aberto é com intervalo de IP, não com intervalo de conta — ver #9611): um status-429 classificado como `quota_exhausted`** ou** `rate_limit_exceeded` arrefece todas as ligações da família permitidas cuja última saída conhecida IP corresponde à ligação com falha, antes que a rotação possa testá-las — evitando N-1 chamadas upstream com falha garantida (mesmo formato de #10460/#10525). `rate_limit_exceeded` é incluído deliberadamente: no caminho `markAccountUnavailable` as regras específicas do opencode nunca correspondem (nenhum headers/body entregue a `checkFallbackError`, opencode não em `FULL_TEXT_RULE_PROVIDERS`), então um 429 cujo corpo carrega o texto da cota de assinatura ("limite de uso mensal atingido") é classificado `quota_exhausted` pelo fallback de texto de cota (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1h de arrefecimento) antes que a regra `status_429` seja alcançada — enquanto um 429 livre de texto de quota (limitação de taxa simples) classifica através da regra `status_429` como `rate_limit_exceeded` e ainda arrefece a família IP. Para um fornecedor na lista de permissões, um limite de taxa com intervalo de IP é o mesmo sinal que uma quota esgotada. Limites honestos:

- **Melhor esforço** : o bloqueio resolve o último `egress_ip` conhecido da ligação do `proxy_logs` (janela de 24h, síncrono, sem cache). Cache frio (saída IP nunca investigada) ou nenhuma linha → a ligação com falha ainda é arrefecida pela ramificação (gravada como hoje), apenas nenhum irmão está bloqueado.
- **Nunca terminal** : o cooldown é uma janela de renovação de quota (`testStatus: "unavailable"`); um estado permanente nunca é derivado de um sinal de nível IP. As ligações `disableCooling` ignoram totalmente a ramificação.
- **Bloquear alterações de granularidade para a família na lista de permissões** : esta é uma alteração de âmbito, não apenas uma otimização irmã. opencode é um fornecedor `passthroughModels`, pelo que, antes desta ramificação, um 429 produzia um bloqueio por MODELO; produz agora um arrefecimento de ligação — inclusive para um operador que executa uma única ligação sem qualquer irmão. Esta é a granularidade que a tabela de regras opencode já declara correcta (`scope: "connection"`, `providerErrorRules.ts`), nunca honrada até agora porque o opencode não está em `HONORS_RULE_LOCK_SCOPE_PROVIDERS`. A ramificação grava o próprio arrefecimento da ligação com falha + `backoffLevel`, espelhando a ramificação do agente router com âmbito de ligação e retorna — o bloco por modelo e o caminho genérico abaixo nunca são alcançados.
- **Combo incluído** : como a ramificação agentrouter, o escopo ignora deliberadamente o downgrade `persistUnavailableState`/`isCombo` que um chamador de combo aplica a um 429. Um bloqueio por modelo não é uma forma mais fraca deste escopo, é a unidade errada: não diz nada sobre o esgotado IP, então a rotação do combo continuaria a queimar uma chamada com falha garantida por irmão.
- **Segurança dos irmãos** : um irmão que já está terminal (banned/credits_exhausted) ou que já está num tempo de espera mais longo nunca é sobrescrito.
- **Lista de permissões exclusiva** : ampliar `EGRESS_BUCKETED_LOCK_PROVIDERS` é uma decisão explícita do proprietário; sem cablagem genérica (padrão #10334/#10419). A consulta irmã liga a mesma lista de permissões em vez de a repetir como um literal SQL, pelo que a sua ampliação continua a ser uma alteração de uma linha.
- **Rotação IP de saída, ambos os sentidos** : a janela de pesquisa (24h) é muito mais ampla do que o TTL da cache IP de saída (5 min), pelo que "último IP conhecido" é o histórico, não o estado atual. Se o proxy de uma ligação for rodado dentro da janela, o bloqueio poderá** faltar** um IP genuinamente partilhado (o IP registado é o novo e inesgotável) — e simetricamente pode** porreiro um irmão que já se afastou** do exausto IP. O segundo caso custa ao irmão uma janela de espera; ambos são limites de melhor esforço aceites de uma pesquisa baseada no histórico.
- **Custo** : duas varreduras limitadas de `proxy_logs` (filtradas em janela através de `idx_pl_timestamp`), apenas na frequência 429. Sem novo índice (migração 134 YAGNI). Medido numa cópia DB tráfego real de tamanho moderado; uma instância de alto rendimento contém proporcionalmente mais linhas na mesma janela.

---

## Outros recursos de resiliência

- **22 estratégias de encaminhamento** (prioridade, ponderado, round-robin, retransmissão de contexto, preenchimento primeiro, p2c, aleatório, menos utilizado, otimizado para custos, com reconhecimento de redefinição, janela de redefinição, expiração primeiro, headroom, ponderado por quota, estrito-aleatório, automático, lkgp, otimizado para contexto, otimizado para cache, fusão, pipeline, jev) — consulte [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Encaminhamento com reconhecimento de redefinição** (v3.8.0) — prioriza as ligações por tempo de redefinição de cota.
- **Degradação do modo de fundo** — um pedido Responses API que passa pelas conclusões do chat perde `background: true` e é concluído de forma síncrona, com um aviso no log. Os fornecedores que utilizam o Responses API diretamente ainda não o suportam: consulte [Resolução de problemas](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Detecção dinâmica de limite de ferramenta** — afasta os fornecedores quando os limites de contagem de ferramentas são atingidos.
- **Reserva de emergência** — controlado por `OMNIROUTE_EMERGENCY_FALLBACK`; os operadores podem substituí-lo na página Feature Flags sem reiniciar. Os alvos combinados e as sondagens automatizadas (o teste da conta do painel, o teste combinado ao vivo, avaliações) nunca são realizados, pelo que um teste reporta o erro da própria conta testada.

---

## Quando o próprio OmniRoute está inacessível

O disjuntor do fornecedor, o arrefecimento da ligação e o bloqueio do modelo são executados dentro do gateway. Se o cliente não conseguir aceder ao gateway, ocorrerá um erro de ligação. OmniRoute não pode interceptar esta falha. O cliente decide se quer tentar novamente e qual a mensagem a mostrar.

OmniRoute falha rapidamente e não fornece substituto automático do lado do cliente. Enviar pedidos diretamente para um fornecedor enquanto o gateway está inativo ignoraria orçamentos, políticas principais, proteções e registos de pedidos, além de cobrar a conta do próprio fornecedor do utilizador sem aviso prévio. Para utilizar um cliente sem OmniRoute, alterne-o explicitamente:

- `omniroute config disconnect claude` (ou `codex`) aponta o cliente de volta para o seu próprio fornecedor. Funciona com o gateway parado: edita apenas o ficheiro de configuração do cliente e reutiliza os backups em `<DATA_DIR>/backups/<tool>/`.
- `omniroute config reconnect claude` (ou `codex`) aponta o cliente de volta para OmniRoute com as definições guardadas enquanto estava ligado.

- `GET /api/health` verifica a atividade sem autenticação.
- `GET /api/health/ping` verifica a prontidão, incluindo se a base de dados responde.
- `GET /api/monitoring/health` oferece aos chamadores autenticados uma visão geral mais detalhada da saúde.
- `omniroute launch <tool>` investiga `/api/monitoring/health` antes de iniciar o cliente. Pode iniciar um gateway local automaticamente. Com `--no-start`, um gateway inacessível resulta em `GatewayUnreachable` e no código de saída `69`.

Para desligar um cliente do OmniRoute, siga [Reverter configuração do cliente](../guides/UNINSTALL.md#revert-client-configuration).

---

## Depuração

- O combo ponderado responde `503 all_targets_cooling_down` (`Retry-After` definido, `diagnostics.excluded` lista todos os alvos com `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → o pool está configurado e ligado, todos os alvos estão apenas excluídos por um temporizador de resiliência; o aviso `[COMBO] Weighted selection: every target excluded before dispatch — …` indica os motivos e os segundos restantes. Um `404 no_executable_targets` do mesmo combo significa que não esteve envolvido nenhum temporizador de resiliência (nada para executar, ou todas as contas falharam a sonda de disponibilidade). Construído em `open-sse/services/combo/pinRecovery.ts` a partir das exclusões recolhidas em `targetResolution.ts`.
- Todas as chaves de um fornecedor ignoradas → verifique tanto o estado do circuit breaker como o `rateLimitedUntil`/`testStatus` de cada ligação.
- Fornecedor permanentemente excluído após a janela de reposição → código a ler o `state` em bruto em vez de `getStatus()`/`canExecute()`.
- Uma chave falha, as outras deveriam funcionar → prefira o cooldown de ligação ao circuit breaker.
- Apenas um modelo falha → prefira o bloqueio de modelo ao cooldown de ligação.
- O estado deveria recuperar-se automaticamente mas não o faz → verifique se existe um timestamp no futuro + um caminho de leitura que atualize o estado expirado. Os estados permanentes requerem alterações manuais.

---

## Indisponibilidade confirmada do modelo

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` está desativado por defeito e pode ser ativado sem reiniciar. Aplica-se a ligações OpenAI persistentes de chave única e ligações compatíveis com conclusões de chat upstream verificáveis ou endpoint de respostas. Um HTTP 404 explícito deve identificar o modelo exato enviado para o upstream. Dois pedidos independentes dentro de 24 horas confirmam a ausência desta ligação, revisão, endpoint e modelo. A confirmação expira 30 dias após a segunda observação. Uma resposta bem-sucedida aceite para o mesmo âmbito limpa-o, e as alterações de credencial ou de endpoint fornecem à ligação atualizada uma nova revisão. As sondas ainda podem verificar o modelo e as suas falhas não contribuem para a confirmação.

O encaminhamento ignora alvos confirmados e pode ainda selecionar outra ligação ou destino combinado. Se nenhum alvo permanecer elegível devido à ausência confirmada, o chat direto irá retornar `404 model_not_found`. A expiração nunca fornece um `Retry-After` orientado para o cliente. A visibilidade do catálogo e os arrefecimentos comuns são geridos separadamente.

<a id="runtime-state--agent-quick-reference"></a>

## Referência rápida do agente — do estado de tempo de execução

> Movido literalmente de `AGENTS.md` → "Resilience Runtime State" (PR #12743) para que o guia do agente permaneça abaixo do orçamento de contexto de 40k. É a visão condensada orientada para o agente das secções acima; as secções numeradas permanecem como referência completa.

OmniRoute tem três mecanismos de falha temporária relacionados, mas distintos. Mantenha o seu âmbito separado ao depurar o comportamento de encaminhamento. Consulte o [diagrama de resiliência de 3 camadas](../diagrams/exported/resilience-3layers.svg) (fonte: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ) para obter um mapa resumido.

### Disjuntor do fornecedor

**Âmbito** : fornecedor inteiro, por exemplo, `glm`, `openai`, `anthropic`.

**Finalidade** : pare de enviar tráfego para um fornecedor que falha repetidamente ao nível upstream/service, para que um fornecedor não íntegro não reduza a velocidade de todos os pedidos.

**Implementação** :

- Classe principal: `src/shared/utils/circuitBreaker.ts`
- Cablagem gate/execution do chat: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Estado do tempo de execução API: `src/app/api/monitoring/health/route.ts`
- Wrappers partilhados: `open-sse/services/accountFallback.ts`
- Tabela de estado persistente: `domain_circuit_breakers`

**Estados** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: é permitido o tráfego normal.
- `DEGRADED`: as falhas na banda de alerta antecipado — ultrapassaram o limite de degradação, mas ainda não ultrapassaram o limite do disjuntor; o tráfego ainda flui, os painéis mostram o aviso. Um teste de ligação válido ou uma janela silenciosa sem qualquer nova falha devolve-a ao `CLOSED` (`docs/architecture/RESILIENCE_GUIDE.md` possui a janela).
- `OPEN`: fornecedor está temporariamente bloqueado; os chamadores obtêm uma resposta de circuito do fornecedor aberto ou o encaminhamento combinado salta para outro destino.
- `HALF_OPEN`: o tempo limite de reposição expirou; permitir um pedido de investigação. O sucesso fecha o disjuntor, o fracasso volta a abri-lo.

**Padrões** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, consumido via `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). O disjuntor de todo o fornecedor é executado em `circuitBreakerThreshold` / `circuitBreakerReset`:

| Perfil    | degrada-se em | abre em (`circuitBreakerThreshold`) | reset (`circuitBreakerReset`) |
| --------- | ------------: | ----------------------------------: | ----------------------------: |
| OAuth     |           `5` |                                 `8` |                         `60s` |
| chave API |           `7` |                                `12` |                         `30s` |

Um perfil `local` (`2` failed / `15s`) também existe em `PROVIDER_PROFILES`, mas não está ligado ao disjuntor: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) apenas aceita `oauth` ou `apikey`, e `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) devolve um destes dois (os fornecedores não registados recebem `apikey`).

`PROVIDER_PROFILES` define também `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) e `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, em que os valores locais são inertes pela mesma razão acima: estes alimentam o** portão da janela do arrefecimento global do fornecedor opcional** (`PROVIDER_COOLDOWN_ENABLED`, padrão desativado) — uma entrada ao nível do fornecedor em `open-sse/services/providerCooldownTracker.ts` conta apenas como arrefecimento após falhas `providerFailureThreshold` dentro `providerFailureWindowMs` e depois arrefece para `providerCooldownMs`. São NOT os limites do disjuntor activo — não os ajuste esperando o comportamento do disjuntor. Cada padrão pode ser substituído através dos vars `OMNIROUTE_PROVIDER_BREAKER_*` e `OMNIROUTE_CIRCUIT_BREAKER_*` env; a tabela de referência com precisão de tempo de execução reside em `docs/architecture/RESILIENCE_GUIDE.md`.

Apenas os estados de falha ao nível do fornecedor devem desarmar o disjuntor do fornecedor:

```ts
(408, 500, 502, 503, 504);
```

Não dispare o disjuntor de todo o fornecedor para erros account/key/model normais, como a maioria dos casos `401`, `403` ou `429`. Geralmente pertencem ao arrefecimento da ligação ou ao bloqueio do modelo. Um fornecedor genérico de chaves API `403` deve ser recuperável, a menos que seja classificado como um erro de terminal provider/account.

O disjuntor utiliza uma recuperação lenta, não um temporizador em segundo plano. Quando `OPEN` expira, leituras como `getStatus()`, `canExecute()` e `getRetryAfterMs()` atualizam o estado para `HALF_OPEN`, para que os painéis e os construtores de candidatos combinados não excluam para sempre um fornecedor expirado.

### Arrefecimento da conexão

**Âmbito** : um fornecedor connection/account/key.

**Finalidade** : ignora temporariamente um key/account inválido enquanto permite que outras ligações do mesmo fornecedor continuem a satisfazer os pedidos.

**Implementação** :

- caminho Write/update : `src/sse/services/auth.ts::markAccountUnavailable()`
- Conta selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Cálculo do tempo de espera: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Configurações: `src/lib/resilience/settings.ts`

Campos importantes nas ligações do fornecedor:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Durante a seleção da conta, uma ligação é ignorada enquanto:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Os cooldowns também são preguiçosos: quando `rateLimitedUntil` está no passado, a ligação volta a ser elegível. Após uma utilização bem-sucedida, `clearAccountError()` limpa os campos `testStatus`, `rateLimitedUntil`, erro e `backoffLevel`.

Comportamento de arrefecimento de ligação padrão:

- Tempo de espera básico OAuth : `5s`.
- Arrefecimento base da chave API: `3s`.
- A chave API `429` deve preferir dicas de nova tentativa a montante (`Retry-After`, repor cabeçalhos ou texto de reposição analisável) quando disponíveis.
- As falhas recuperáveis repetidas usam espera exponencial:

```ts
baseCooldownMs * 2 ** failureIndex;
```

A proteção anti-rebanho de trovões evita que falhas simultâneas na mesma ligação prolonguem repetidamente o tempo de espera ou aumentem duas vezes `backoffLevel`.

Os estados terminais não são arrefecimentos. `banned`, `expired` (que se torna terminal apenas após N tentativas limitadas através de `EXPIRED_RETRY_MAX`) e `credits_exhausted` devem permanecer indisponíveis até que credentials/settings seja alterado ou um operador os reponha. Não substitua os estados terminais pelo estado de arrefecimento transitório.

### Bloqueio de modelo

**Âmbito** : fornecedor + ligação modelo +.

**Finalidade** : evite desativar uma ligação inteira quando apenas um modelo está indisponível ou com uma quota limitada para essa ligação.

Exemplos:

- Fornecedores de quotas por modelo que retornam `429`.
- Fornecedores locais que retornam `404` para um modelo em falta.
- Falhas de permissão mode/model específicas do fornecedor, como os modos Grok selecionados.

O bloqueio do modelo permanece em `open-sse/services/accountFallback.ts` e permite que a mesma ligação continue a servir outros modelos.

### Orientação de depuração

- Se todas as chaves de um fornecedor forem ignoradas, inspecione o estado do disjuntor do fornecedor e `rateLimitedUntil`/`testStatus` de cada ligação.
- Se um fornecedor aparecer permanentemente eliminado após a janela de reposição, verifique se o código está a ler `state` em bruto em vez de utilizar `getStatus()`/`canExecute()`.
- Se uma chave do fornecedor falhar, mas outras funcionarem, prefira o arrefecimento da ligação ao disjuntor do fornecedor.
- Se apenas um modelo falhar, prefira o bloqueio do modelo ao tempo de espera da ligação.
- Se um estado recuperar automaticamente, deverá ter um tempo limite futuro timestamp/reset e um caminho de leitura que atualize o estado expirado. Os estados permanentes exigem alterações manuais de credenciais ou definições.

---

## Fingerprinting TLS e Furtividade

A furtividade específica de cada fornecedor (JA3/JA4, CCH, ofuscação) está documentada separadamente — consulte `docs/security/STEALTH_GUIDE.md` (git; não compilado em `/docs`).

---

## Testes de resiliência (Fase 8 · Bloco C)

Para além dos testes unitários da lógica de resiliência, três testes exercitam o runtime sob
condições reais de stress/falha (todos de integração/noturnos — nenhum bloqueia PRs):

| Teste       | O que faz                                                                                                                                                                    | Execução                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos       | Um nó fake-upstream injeta latência/reset/timeout/503 reais; valida que o circuit breaker abre/recupera e que `checkFallbackError` classifica 503 como fallback recuperável. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-growth | ~500 streams por `createSSEStream` sob `--expose-gc`; falha se o heap crescer além do limite (proteção OOM #3069).                                                           | `npm run test:heap`                      |
| k6 soak     | Carga sustentada contra `/api/monitoring/health`; limites de p95/erros.                                                                                                      | `k6 run tests/load/k6-soak.js` (noturno) |

Orquestrados por `.github/workflows/nightly-resilience.yml` (cron + dispatch). No
`test:integration` predefinido, chaos e heap ignoram-se automaticamente (sem `RUN_CHAOS_INT`/`--expose-gc`).

---

## Consulte também

- [Guia de Arquitetura](./ARCHITECTURE.md) — Arquitetura do sistema e funcionamento interno
- [Guia do Utilizador](../guides/USER_GUIDE.md) — Fornecedores, combos, integração com a CLI
- [Motor Auto-Combo](../routing/AUTO-COMBO.md) — Pontuação de 16 fatores, pacotes de modos
