# Account-Ban / Banned-Keyword Detection (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇵🇹 [pt](../../../pt/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute verifica respostas de erro upstream em busca de sinais que indiquem um provedor** conta está permanentemente morta** (suspenso/desativado/banido por ToS) e, quando correspondido, move essa conexão para um** estado `banned` do terminal** portanto, não está mais selecionado para solicitações. Isto é o que** Configurações → Resiliência → Palavras-chave banidas** configurações do cartão de configurações ("Palavras-chave adicionais que acionam a detecção de banimento permanente da conta. Palavras-chave integradas sempre se aplicam.").

Esta página documenta a lista integrada, o fluxo de detecção, seu escopo, como adicionar palavras-chave personalizadas com segurança e como recuperar uma conexão sinalizada. O próprio estado terminal faz parte do modelo de resiliência — consulte [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Estados terminais").

**Fonte da verdade:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), mais `open-sse/services/errorClassifier.ts` para a classe de verificação não terminal (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) e para a ramificação 403 que a consome.

## Palavras-chave integradas

Estas 7 substrings sempre se aplicam (sem distinção entre maiúsculas e minúsculas), independentemente de qualquer lista personalizada:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Esta lista evolui à medida que os provedores alteram o texto da proibição. A cópia oficial é `ACCOUNT_DEACTIVATED_SIGNALS` em `open-sse/services/accountFallback.ts`; trate o bloco acima como um instantâneo.

### Não é uma proibição: avisos de verificação acionáveis pelo operador

`verify your account to continue`** costumava ser** na lista acima. Não é um sinal de banimento e agora reside em `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, que é classificado como recuperável `PROJECT_ROUTE_ERROR` em vez de terminalizar a conexão.

Google Cloud Code / Antigravity retorna como `403 VALIDATION_REQUIRED`. Isso é** transitório e dispara em contas íntegras e com cotas completas** — medido em uma implantação ativa (2026-09-25, `proxy_logs`): uma conexão Antigravity retornou 33 desses 403s em 10 minutos e permaneceu `active`, enquanto uma conexão irmã com 100% de sua cota em todas as 17 janelas foi banida permanentemente por um** solteiro** um. A única diferença era qual tentativa foi atendida.

A distinção é importante porque uma correspondência de terminal é `permanent: true` (tempo de espera de 1 ano, nunca recupera automaticamente), enquanto o operador limpa um prompt de verificação em um navegador. Manter a frase na lista de banimentos também tornou a ramificação recuperável do código de nuvem 403 no `classifyProviderError` inacessível para esse texto, porque `accountDeactivated` é avaliado primeiro —, portanto, a recuperação da rota do projeto adicionada para Gemini Code Assist em [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) e [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) nunca poderia ser executada.

Três adjacentes,** separar** tabelas de sinais _não_ fazem parte da detecção de palavras-chave banidas:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota esgotado (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** não terminal** ; uma atualização de token pode ser recuperada.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** não terminal** ; a operadora deve verificar novamente a conta upstream. Mora em `open-sse/services/errorClassifier.ts` (os outros dois moram em `accountFallback.ts`). Veja a seção acima.

Nota: frases transitórias comuns como**`rate limit`** / `429` são tratados pelo caminho rate-limit / connection-cooldown e são** não** sinais de proibição.

## Fluxo de detecção

```
upstream error response
  → body stringified + lowercased
  → isAccountDeactivated(body):
      a custom keyword anywhere in the body   [substring match]
      or a built-in keyword outside quotes, in a body that is not an HTML page
  → match?
      → connection testStatus = "banned"      (permanent — 1-year cooldown, never auto-recovers)
      → if setting `autoDisableBannedAccounts` is on and `autoDisableBannedScope`
        includes this connection (`all`, or `subscription` for OAuth/cookie/session)
        → also isActive = false. Prepaid API keys stay active when scope is
        `subscription`.
      → connection is skipped during account selection (combo QUOTA_BLOCKING statuses)
```

- A partida é um** substring que não diferencia maiúsculas de minúsculas** pesquise na resposta** corpo** (`isAccountDeactivated`, `accountFallback.ts`).
- UM** embutido** a palavra-chave conta apenas com as próprias palavras do provedor. Uma página HTML vem de um proxy ou CDN na frente do provedor, portanto não é um veredicto. Uma palavra-chave que o erro apenas repete entre aspas (`Unknown value: '...'`) também não é uma.** Personalizado** palavras-chave não têm exceção.
- A terminalização `banned` permanente é acionada em um corpo de sinal banido em qualquer status HTTP** exceto 408, 429 e 5xx** (um status transitório que apenas cita uma frase de banimento não é um banimento), via `markAccountUnavailable` → `checkFallbackError`. Quanto mais estreito**`deactivated`** o rótulo é escrito pelo caminho `chatCore.ts` embutido em**HTTP 401/403** (classificado via `classifyProviderError` → `ACCOUNT_DEACTIVATED`) quando a conexão não possui chaves API sobressalentes e a configuração acima a desliga. Com a ativação desativada ou fora de seu escopo, esse caminho escreve `banned` e deixa `isActive` como está. Observe que o caminho `markAccountUnavailable()` grava um status de terminal _diferente_ —**`expired`** — para o mesmo sinal `ACCOUNT_DEACTIVATED` (via `resolveTerminalConnectionStatus`), portanto, o mesmo banimento pode surgir como `deactivated` ou `expired` dependendo de qual caminho administrou a resposta. (O comentário do código mais antigo diz "quando um corpo 401 contém essas strings" — que subestima o comportamento atual.)
- Uma conexão `banned` é excluída da seleção em todos os lugares em que os status do terminal são filtrados (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Escopo — quais provedores são verificados

**Todos os provedores.** A verificação é executada no pipeline genérico de tratamento de erros de que cada solicitação upstream com falha flui através —.** não** fechado para raspadores OAuth/subscription. O estado terminal resultante é por** conexão** , não por provedor.

Dito isso, as _strings_ integradas são orientadas para provedores subscription/OAuth com risco real de banimento (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Um provedor de chave de API só desarmará o detector se o corpo do erro contiver literalmente uma das substrings.

`autoDisableBannedScope` (`all` | `subscription`, padrão `all`) controla se uma correspondência também inverte `isActive=false`. `subscription` significa assentos estilo login (assinaturas pagas e contas gratuitas, incluindo sessões de cookies da web). Ele ainda registra `testStatus=banned` para chaves API pré-pagas, mas as deixa no pool de roteamento. O design durável é uma substituição por provedor e por conta; o enum global é o primeiro corte.

Com `autoDisableBannedAccounts` desativado (o padrão) ou fora do escopo, uma conta recusada mantém `isActive=true`. Ele ainda não recebe tráfego, porque o status `banned` por si só o exclui da seleção, e o teste periódico de integridade da credencial o ignora: um teste de credencial aprovado não prova que o upstream suspendeu a recusa. Os trabalhos em segundo plano que chamam o upstream por conta própria (sincronização de modelo, verificação de integridade do modelo, pings e ativações de cota, redefinição de créditos, check-in diário) também ignoram uma conta `banned`. Uma atualização de token, um teste de conexão com falha ou um novo resfriamento não substitui o status `banned` de uma conta que foi deixada ativada.

## Palavras-chave banidas personalizadas

Adicione ou remova palavras-chave em** Configurações → Resiliência → Palavras-chave banidas** (persistiu como a configuração global `customBannedSignals` via `PATCH /api/settings`). Eles são** adicionado a** a lista interna — nunca substitui — e recarrega a quente ao salvar (e na inicialização) via `setCustomBannedSignals()`. Cada palavra-chave tem um limite de 200 caracteres; não há limite de comprimento da matriz.

**⚠ Risco falso-positivo — escolha frases específicas.** A detecção é uma correspondência de substring bruta em todo o corpo da resposta, e uma correspondência é** permanente** (tempo de espera de 1 ano, recuperação manual). Uma palavra-chave ampla pode proibir uma conexão perfeitamente saudável:

- **Ruim:** `quota`, `limit`, `error`, `denied` — aparecem em muitos erros transitórios.
- **Bom:** sentenças completas de proibição, por exemplo, `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Prefira a frase mais longa e inequívoca que o provedor retorna em um banimento real. Em caso de dúvida, observe primeiro o `lastError` da conexão e, em seguida, adicione o texto exato.

## Recuperando uma conexão sinalizada

Estados do terminal `banned` / `deactivated`** nunca se recupera automaticamente** (eles são excluídos do tick de recuperação proativa — apenas os cooldowns `unavailable` se recuperam por conta própria). Um operador deve limpá-los explicitamente:

1. **Teste novamente a conexão** — o painel** Teste** ação (`POST /api/providers/{id}/test`); uma investigação bem-sucedida redefine `testStatus` para `active` e limpa os campos de erro.
2. **Reautenticar/editar credenciais** — para provedores OAuth, faça login novamente; para provedores de chaves de API, salve uma nova chave. Conjunto de rotas create/import do provedor `isActive = true`. Uma atualização de token por si só não limpa uma conta que foi deixada ativa.
3. **Reative a conexão** — se desativar automaticamente set `isActive = false` (escopo `all` ou `subscription` para uma conexão OAuth/cookie/session ), ative-o novamente após corrigir a conta. Se a conta foi deixada ativada, desative-a e ative-a novamente. De qualquer forma, o próximo teste periódico de credenciais pode limpar o status, exceto nas contas Kimi Coding, cujas recusas nenhum teste de conexão limpa.

Não há um botão separado para "limpar sinalizador de banimento" — recuperação é testado novamente, reautenticado ou reativado, correspondendo à regra geral de estado do terminal em [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolamento de sondagem (test-all de modelos)

Uma **falha originada por sondagem** (despachos de test-all de modelos / verificação de integridade executados
dentro de `runAsProbe`) nunca remove uma conexão do pool (#9817): ela é
**registrada para visibilidade** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), mas ignora **todas** as mutações de roteamento — cooldowns, estado
terminal (`banned` / `deactivated` / `credits_exhausted`), bloqueios por modelo,
o circuit breaker do provedor, o cache de cota de 5 minutos, a atualização do token OAuth
e a desativação automática. Somente uma falha no caminho de uma solicitação real causa desativação. O erro
registrado é o que torna uma conta sinalizada visível no dashboard enquanto ela continua
atendendo ao tráfego.

O ponto único de decisão é `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), consultado por **todos** os locais que poderiam
alterar o estado de roteamento em decorrência de uma falha originada por sondagem:

- `markAccountUnavailable` (`auth.ts`) — somente registro (`lastError` com o texto bruto,
  `lastErrorType`, `errorCode`, `lastErrorAt`; deliberadamente **sem**
  `backoffLevel`, que acionaria a redução automática no momento da seleção e apagaria
  o registro)
- `maybeAutoDisableBannedAccount` — sem desativação automática
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (somente registro,
  sem `credits_exhausted` terminal), GEO_BLOCKED (sem exclusão por 24h),
  MODEL_NOT_FOUND (sem `lockModel`), o failover de rotação de contas do codex por 429
  (sem `markCodexScopeRateLimited`, sem `rate_limited_until` persistido, sem
  limpeza da afinidade de sessão), `persistCodexQuotaState` (sem gravação do estado da cota,
  sem invalidação do cache), `recordKeyHealthStatus` (rotacionador de integridade da chave
  inalterado)
- Atualização OAuth — tanto a atualização proativa na base do executor
  (`base.ts` `execute()`, sem consumir a rotação do token de atualização) quanto o
  caminho reativo de 401/403 em `chatCore` (sem desativação por `expired`)
- `chat.ts` — o circuit breaker do provedor e o cache de cota de 5 minutos
  (`markAccountExhaustedFrom429`) nunca são degradados

O erro registrado é o que torna uma conta sinalizada visível no dashboard
enquanto ela continua atendendo ao tráfego. Observação: o registro da sondagem armazena o texto de erro
**bruto** (não recortado), diferentemente do truncamento com `slice(0,100)` usado no caminho real.

Os operadores que usam test-all como uma ferramenta de manutenção podem restaurar o comportamento
histórico (a sondagem conta como uma geração real) por meio de uma destas opções:

- a configuração `probeCanDisable` (`POST /api/settings` com
  `{"probeCanDisable": true}`, ou uma edição direta de `key_value` no banco de dados), ou
- a feature flag **`PROBE_CAN_DISABLE=true`** (substituição por variável de ambiente ou banco de dados; tem precedência sobre a
  configuração).

Mecanismo de segurança: se a consulta da flag ou das configurações lançar uma exceção, o isolamento permanecerá ATIVADO.

## Arquivos-fonte

| Aspecto                                                            | Arquivo                                                                                                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Tabelas de sinais + correspondência                                | `open-sse/services/accountFallback.ts`                                                                        |
| Finalização / persistência                                         | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Escopo da desativação automática                                   | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Classificação inline                                               | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Exclusão da recuperação de estado terminal                         | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Carregamento em tempo de execução de palavras-chave personalizadas | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Interface de configurações                                         | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
