# Account-Ban / Banned-Keyword Detection (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../security/BAN_DETECTION.md) · 🇪🇹 [am](../../../am/docs/security/BAN_DETECTION.md) · 🇸🇦 [ar](../../../ar/docs/security/BAN_DETECTION.md) · 🇦🇿 [az](../../../az/docs/security/BAN_DETECTION.md) · 🇧🇬 [bg](../../../bg/docs/security/BAN_DETECTION.md) · 🇧🇩 [bn](../../../bn/docs/security/BAN_DETECTION.md) · 🇧🇦 [bs](../../../bs/docs/security/BAN_DETECTION.md) · 🇨🇿 [cs](../../../cs/docs/security/BAN_DETECTION.md) · 🇩🇰 [da](../../../da/docs/security/BAN_DETECTION.md) · 🇩🇪 [de](../../../de/docs/security/BAN_DETECTION.md) · 🇬🇷 [el](../../../el/docs/security/BAN_DETECTION.md) · 🇪🇸 [es](../../../es/docs/security/BAN_DETECTION.md) · 🇪🇪 [et](../../../et/docs/security/BAN_DETECTION.md) · 🇮🇷 [fa](../../../fa/docs/security/BAN_DETECTION.md) · 🇫🇮 [fi](../../../fi/docs/security/BAN_DETECTION.md) · 🇫🇷 [fr](../../../fr/docs/security/BAN_DETECTION.md) · 🇮🇪 [ga](../../../ga/docs/security/BAN_DETECTION.md) · 🇮🇳 [gu](../../../gu/docs/security/BAN_DETECTION.md) · 🇳🇬 [ha](../../../ha/docs/security/BAN_DETECTION.md) · 🇮🇱 [he](../../../he/docs/security/BAN_DETECTION.md) · 🇮🇳 [hi](../../../hi/docs/security/BAN_DETECTION.md) · 🇭🇷 [hr](../../../hr/docs/security/BAN_DETECTION.md) · 🇭🇺 [hu](../../../hu/docs/security/BAN_DETECTION.md) · 🇦🇲 [hy](../../../hy/docs/security/BAN_DETECTION.md) · 🇮🇩 [id](../../../id/docs/security/BAN_DETECTION.md) · 🇳🇬 [ig](../../../ig/docs/security/BAN_DETECTION.md) · 🇮🇹 [it](../../../it/docs/security/BAN_DETECTION.md) · 🇯🇵 [ja](../../../ja/docs/security/BAN_DETECTION.md) · 🇬🇪 [ka](../../../ka/docs/security/BAN_DETECTION.md) · 🇰🇭 [km](../../../km/docs/security/BAN_DETECTION.md) · 🇮🇳 [kn](../../../kn/docs/security/BAN_DETECTION.md) · 🇰🇷 [ko](../../../ko/docs/security/BAN_DETECTION.md) · 🇱🇹 [lt](../../../lt/docs/security/BAN_DETECTION.md) · 🇱🇻 [lv](../../../lv/docs/security/BAN_DETECTION.md) · 🇮🇳 [ml](../../../ml/docs/security/BAN_DETECTION.md) · 🇮🇳 [mr](../../../mr/docs/security/BAN_DETECTION.md) · 🇲🇾 [ms](../../../ms/docs/security/BAN_DETECTION.md) · 🇲🇹 [mt](../../../mt/docs/security/BAN_DETECTION.md) · 🇲🇲 [my](../../../my/docs/security/BAN_DETECTION.md) · 🇳🇵 [ne](../../../ne/docs/security/BAN_DETECTION.md) · 🇳🇱 [nl](../../../nl/docs/security/BAN_DETECTION.md) · 🇳🇴 [no](../../../no/docs/security/BAN_DETECTION.md) · 🇮🇳 [or](../../../or/docs/security/BAN_DETECTION.md) · 🇮🇳 [pa](../../../pa/docs/security/BAN_DETECTION.md) · 🇵🇭 [phi](../../../phi/docs/security/BAN_DETECTION.md) · 🇵🇱 [pl](../../../pl/docs/security/BAN_DETECTION.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/BAN_DETECTION.md) · 🇷🇴 [ro](../../../ro/docs/security/BAN_DETECTION.md) · 🇷🇺 [ru](../../../ru/docs/security/BAN_DETECTION.md) · 🇱🇰 [si](../../../si/docs/security/BAN_DETECTION.md) · 🇸🇰 [sk](../../../sk/docs/security/BAN_DETECTION.md) · 🇸🇮 [sl](../../../sl/docs/security/BAN_DETECTION.md) · 🇷🇸 [sr](../../../sr/docs/security/BAN_DETECTION.md) · 🇸🇪 [sv](../../../sv/docs/security/BAN_DETECTION.md) · 🇰🇪 [sw](../../../sw/docs/security/BAN_DETECTION.md) · 🇮🇳 [ta](../../../ta/docs/security/BAN_DETECTION.md) · 🇮🇳 [te](../../../te/docs/security/BAN_DETECTION.md) · 🇹🇭 [th](../../../th/docs/security/BAN_DETECTION.md) · 🇹🇷 [tr](../../../tr/docs/security/BAN_DETECTION.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/BAN_DETECTION.md) · 🇵🇰 [ur](../../../ur/docs/security/BAN_DETECTION.md) · 🇺🇿 [uz](../../../uz/docs/security/BAN_DETECTION.md) · 🇻🇳 [vi](../../../vi/docs/security/BAN_DETECTION.md) · 🇳🇬 [yo](../../../yo/docs/security/BAN_DETECTION.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/BAN_DETECTION.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/BAN_DETECTION.md)

---

OmniRoute verifica as respostas de erro a montante em busca de sinais que indiquem um fornecedor** conta está permanentemente morta** (suspenso/desativado/banido por ToS) e, quando correspondido, move essa ligação para um** estado `banned` do terminal** portanto, já não está selecionado para pedidos. Isto é o que** Configurações → Resiliência → Palavras-chave banidas** definições do cartão de definições ("Palavras-chave adicionais que acionam a deteção de banimento permanente da conta. As palavras-chave integradas aplicam-se sempre.").

Esta página documenta a lista integrada, o fluxo de deteção, o seu âmbito, como adicionar palavras-chave personalizadas em segurança e como recuperar uma ligação sinalizada. O próprio estado terminal faz parte do modelo de resiliência — ver [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md) ("Estados terminais").

**Fonte da verdade:** `open-sse/services/accountFallback.ts` (`ACCOUNT_DEACTIVATED_SIGNALS`, `getMergedBannedSignals()`, `isAccountDeactivated()`), mais `open-sse/services/errorClassifier.ts` para a classe de verificação não terminal (`ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` / `isAccountVerificationRequired()`) e para a ramificação 403 que a consome.

## Palavras-chave integradas

Estas 7 substrings aplicam-se sempre (sem distinção entre maiúsculas e minúsculas), independentemente de qualquer lista personalizada:

```
account_deactivated
account has been deactivated
account has been disabled
your account has been suspended
this account is deactivated
this service has been disabled in this account for violation    (Antigravity)
this service has been disabled in this account                  (Antigravity)
```

> Esta lista evolui à medida que os fornecedores alteram o texto da proibição. A cópia oficial é `ACCOUNT_DEACTIVATED_SIGNALS` em `open-sse/services/accountFallback.ts`; trate o bloco acima como um instantâneo.

### Não é uma proibição: avisos de verificação acionáveis pelo operador

`verify your account to continue`** costumava ser** na lista acima. Não é um sinal de banimento e reside agora em `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS`, que é classificado como `PROJECT_ROUTE_ERROR` recuperável em vez de terminalizar a ligação.

Google Cloud Code / Antigravity retorna como `403 VALIDATION_REQUIRED`. Isso é** transitório e dispara em contas íntegras e com quotas completas** — medido numa implantação ativa (2026-09-25, `proxy_logs`): uma ligação Antigravity devolveu 33 destes 403s em 10 minutos e permaneceu `active`, enquanto uma ligação irmã com 100% da sua quota em todas as 17 janelas foi banida permanentemente por um** solteiro** um. A única diferença foi qual a tentativa que foi atendida.

A distinção é importante porque uma correspondência de terminal é `permanent: true` (tempo de espera de 1 ano, nunca recupera automaticamente), enquanto o operador limpa um aviso de verificação num browser. Manter a frase na lista de banimentos também tornou a ramificação recuperável do código de nuvem 403 no `classifyProviderError` inacessível para esse texto, porque `accountDeactivated` é avaliado primeiro —, portanto, a recuperação da rota do projeto adicionada para Gemini Code Assist em [#868](https://github.com/cheaper-inference/OmniRoute/pull/868) e [#6452](https://github.com/cheaper-inference/OmniRoute/pull/6452) nunca poderia ser executada.

Três adjacentes,** separado** tabelas de sinais _não_ fazem parte da detecção de palavras-chave banidas:

- `CREDITS_EXHAUSTED_SIGNALS` — billing/quota esgotado (`insufficient_quota`, `credit_balance_too_low`, `payment required`, …) → terminal `credits_exhausted`.
- `OAUTH_INVALID_TOKEN_SIGNALS` —** não terminal** ; uma atualização de token pode ser recuperada.
- `ACCOUNT_VERIFICATION_REQUIRED_SIGNALS` —** não terminal** ; a operadora deve verificar novamente a conta upstream. Vive em `open-sse/services/errorClassifier.ts` (os outros dois vivem em `accountFallback.ts`). Veja a secção acima.

Nota: frases transitórias comuns como**`rate limit`** / `429` são tratados pelo caminho rate-limit / connection-cooldown e são** não** sinais de proibição.

## Fluxo de deteção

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

- A partida é um** substring que não distingue maiúsculas de minúsculas** pesquise na resposta** corpo** (`isAccountDeactivated`, `accountFallback.ts`).
- UM** embutido** a palavra-chave conta apenas com as próprias palavras do fornecedor. Uma página HTML vem de um proxy ou CDN à frente do fornecedor, pelo que não é um veredicto. Uma palavra-chave que o erro apenas repete entre aspas (`Unknown value: '...'`) também não é uma.** Personalizado** palavras-chave não têm exceção.
- A terminalização `banned` permanente é acionada num corpo de sinal banido em qualquer estado HTTP** exceto 408, 429 e 5xx** (um estado transitório que apenas cita uma frase de banimento não é um banimento), via `markAccountUnavailable` → `checkFallbackError`. Quanto mais estreito**`deactivated`** o rótulo é escrito pelo caminho `chatCore.ts` incorporado no**HTTP 401/403** (classificado através de `classifyProviderError` → `ACCOUNT_DEACTIVATED`) quando a ligação não tem interruptores API de reserva e a configuração acima a desliga. Com a ativação desativada ou fora do seu âmbito, este caminho escreve `banned` e deixa `isActive` como está. Note-se que o caminho `markAccountUnavailable()` escreve um estado de terminal _diferente_ —**`expired`** — para o mesmo sinal `ACCOUNT_DEACTIVATED` (através de `resolveTerminalConnectionStatus`), pelo que o mesmo ban pode surgir como `deactivated` ou `expired` dependendo de qual o caminho que administrou a resposta. (O comentário do código mais antigo diz "quando um corpo 401 contém estas strings" — que subestima o comportamento actual.)
- Uma ligação `banned` é excluída da selecção em todos os locais em que os estados do terminal são filtrados (`isTerminalConnectionStatus`, combo `QUOTA_BLOCKING_CONNECTION_STATUSES`).

## Âmbito — quais os fornecedores que são verificados

**Todos os fornecedores.** A verificação é executada no pipeline genérico de tratamento de erros de que cada pedido upstream com falha flui através —.** não** fechado para raspadores OAuth/subscription. O estado terminal resultante é por** conexão** , e não por prestador.

Posto isto, as _strings_ integradas estão orientadas para os fornecedores subscription/OAuth com risco real de ban (ChatGPT Web Codex, Claude Web, Codex, Muse Spark, Antigravity). Um fornecedor de chaves API só desarmará o detetor se o corpo do erro contiver literalmente uma das substrings.

`autoDisableBannedScope` (`all` | `subscription`, `all` default ) controla se uma correspondência também inverte `isActive=false`. `subscription` significa assentos estilo login (subscrições pagas e contas gratuitas, incluindo sessões de cookies da web). Ainda regista `testStatus=banned` para chaves API pré-pagas, mas deixa-as no pool de encaminhamento. O design durável é uma substituição por fornecedor e por conta; o enum global é o primeiro corte.

Com `autoDisableBannedAccounts` desativado (o predefinido) ou fora do âmbito, uma conta recusada mantém `isActive=true`. Continua a não receber tráfego, porque o estado `banned` por si só o exclui da seleção, e o teste periódico de integridade da credencial ignora-o: um teste de credencial aprovado não prova que o upstream suspendeu a recusa. Os trabalhos em segundo plano que chamam o upstream por conta própria (sincronização do modelo, verificação da integridade do modelo, pings e ativações de quota, reposição de créditos, check-in diário) também ignoram uma conta `banned`. Uma atualização de token, um teste de ligação com falha ou um novo arrefecimento não substitui o estado `banned` de uma conta que foi deixada ativada.

## Palavras-chave banidas personalizadas

Adicione ou remova palavras-chave em** Configurações → Resiliência → Palavras-chave banidas** (persistiu como a configuração global `customBannedSignals` via `PATCH /api/settings`). Eles são** adicionado a** a lista interna — nunca substitui — e recarrega a quente ao guardar (e no arranque) através do `setCustomBannedSignals()`. Cada palavra-chave tem um limite de 200 caracteres; não existe limite de comprimento da matriz.

**⚠ Risco falso-positivo — escolha frases específicas.** A deteção é uma correspondência de substring bruta em todo o corpo da resposta, e uma correspondência é** permanente** (tempo de espera de 1 ano, recuperação manual). Uma palavra-chave ampla pode proibir uma ligação perfeitamente saudável:

- **Mau:** `quota`, `limit`, `error`, `denied` — aparecem em muitos erros transitórios.
- **Bom:** frases completas de proibição, por exemplo, `your account has been suspended for`, `account permanently banned`, `violation of our terms`.

Prefira a frase mais longa e inequívoca que o fornecedor devolve num banimento real. Em caso de dúvida, observe primeiro o `lastError` da ligação e, em seguida, adicione o texto exato.

## Recuperar uma ligação sinalizada

Estados do terminal `banned` / `deactivated`** nunca recupera automaticamente** (são excluídos do — proactive recovery tick apenas os cooldowns `unavailable` recuperam por si). Um operador deve limpá-los explicitamente:

1. **Teste novamente a ligação** — o painel** Teste** ação (`POST /api/providers/{id}/test`); uma investigação bem-sucedida redefine `testStatus` para `active` e limpa os campos de erro.
2. **Reautenticar/editar credenciais** — para fornecedores OAuth, inicie sessão novamente; para fornecedores de chaves API, guarde uma nova chave. Conjunto de rotas create/import do fornecedor `isActive = true`. Uma atualização de token por si só não limpa uma conta que foi deixada ativa.
3. **Reative a ligação** — se desativar automaticamente o set `isActive = false` (escopo `all` ou `subscription` para uma ligação OAuth/cookie/session ), volte a ativá-lo após corrigir a conta. Se a conta foi deixada ativada, desative-a e volte a ativá-la. De qualquer forma, o próximo teste periódico de credenciais pode limpar o estado, excepto nas contas Kimi Coding, cujas recusas nenhum teste de ligação limpa.

Não existe um botão separado para "limpar sinalizador de banimento" — recuperação é testado novamente, reautenticado ou reativado, correspondendo à regra geral de estado do terminal em [RESILIENCE_GUIDE](../architecture/RESILIENCE_GUIDE.md).

## Isolamento de sondagens (testar todos os modelos)

Uma **falha com origem numa sondagem** (ações de testar todos os modelos/verificação de integridade executadas dentro de `runAsProbe`) nunca remove uma ligação do conjunto (#9817): é **registada para fins de visibilidade** (`last_error`, `last_error_type`, `error_code`,
`last_error_at`), mas ignora **todas** as alterações ao encaminhamento — períodos de suspensão, estado terminal (`banned` / `deactivated` / `credits_exhausted`), bloqueios por modelo, disjuntor do fornecedor, cache de quotas de 5 minutos, atualização do token OAuth e desativação automática. Apenas uma falha no caminho de pedidos provoca a desativação. O erro registado é o que torna uma conta sinalizada visível no painel, enquanto esta continua a servir tráfego.

O único ponto de decisão é `shouldIsolateProbeFailures()`
(`src/shared/utils/probeOrigin.ts`), consultado por **todos** os locais que possam alterar o estado do encaminhamento devido a uma falha com origem numa sondagem:

- `markAccountUnavailable` (`auth.ts`) — apenas registo (`lastError` com o texto bruto,
  `lastErrorType`, `errorCode`, `lastErrorAt`; deliberadamente **sem**
  `backoffLevel`, que acionaria a redução automática no momento da seleção e eliminaria
  o registo)
- `maybeAutoDisableBannedAccount` — sem desativação automática
- `chatCore` — FORBIDDEN, ACCOUNT_DEACTIVATED, QUOTA_EXHAUSTED (apenas registo,
  sem o estado terminal `credits_exhausted`), GEO_BLOCKED (sem exclusão durante 24 h),
  MODEL_NOT_FOUND (sem `lockModel`), o failover de rotação de contas do Codex em caso de 429
  (sem `markCodexScopeRateLimited`, sem `rate_limited_until` persistido, sem
  limpeza da afinidade de sessão), `persistCodexQuotaState` (sem escrita do estado
  da quota, sem invalidação da cache), `recordKeyHealthStatus` (rotador do estado
  das chaves inalterado)
- Atualização OAuth — tanto a atualização proativa na base do executor
  (`base.ts` `execute()`, sem consumir a rotação do token de atualização) como o
  caminho reativo 401/403 em `chatCore` (sem desativação `expired`)
- `chat.ts` — o disjuntor do fornecedor e a cache de quotas de 5 minutos
  (`markAccountExhaustedFrom429`) nunca são degradados

O erro registado é o que torna uma conta sinalizada visível no painel, enquanto esta continua a servir tráfego. Nota: o registo da sondagem armazena o texto do erro **bruto** (não cortado), ao contrário do truncamento `slice(0,100)` aplicado no caminho real.

Os operadores que utilizem a funcionalidade de testar tudo como ferramenta de manutenção podem repor o comportamento histórico (a sondagem conta como uma geração real) através de uma das seguintes opções:

- a definição `probeCanDisable` (`POST /api/settings` com
  `{"probeCanDisable": true}`, ou uma edição direta de `key_value` na base de dados), ou
- a flag de funcionalidade **`PROBE_CAN_DISABLE=true`** (variável de ambiente ou substituição na base de dados; tem precedência sobre a definição).

Mecanismo de segurança: se a consulta da flag ou das definições gerar uma exceção, o isolamento permanece ATIVADO.

## Ficheiros de origem

| Área                                                               | Ficheiro                                                                                                      |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Tabelas de sinais + correspondência                                | `open-sse/services/accountFallback.ts`                                                                        |
| Finalização / persistência                                         | `src/sse/services/auth.ts` (`markAccountUnavailable`, `resolveTerminalConnectionStatus`, `clearAccountError`) |
| Âmbito da desativação automática                                   | `src/shared/utils/autoDisableBanned.ts`, `src/sse/services/autoDisableBannedAccount.ts`                       |
| Classificação inline                                               | `open-sse/handlers/chatCore.ts`, `open-sse/services/errorClassifier.ts`                                       |
| Exclusão da recuperação do estado terminal                         | `src/lib/quota/connectionRecovery.ts`                                                                         |
| Carregamento em tempo de execução de palavras-chave personalizadas | `src/lib/config/runtimeSettings.ts` (`setCustomBannedSignals`)                                                |
| Interface de definições                                            | `src/app/(dashboard)/dashboard/settings/components/SecurityTab.tsx`                                           |
