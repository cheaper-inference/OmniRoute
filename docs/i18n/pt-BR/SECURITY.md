# Security Policy (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../SECURITY.md) · 🇪🇹 [am](../am/SECURITY.md) · 🇸🇦 [ar](../ar/SECURITY.md) · 🇦🇿 [az](../az/SECURITY.md) · 🇧🇬 [bg](../bg/SECURITY.md) · 🇧🇩 [bn](../bn/SECURITY.md) · 🇧🇦 [bs](../bs/SECURITY.md) · 🇨🇿 [cs](../cs/SECURITY.md) · 🇩🇰 [da](../da/SECURITY.md) · 🇩🇪 [de](../de/SECURITY.md) · 🇬🇷 [el](../el/SECURITY.md) · 🇪🇸 [es](../es/SECURITY.md) · 🇪🇪 [et](../et/SECURITY.md) · 🇮🇷 [fa](../fa/SECURITY.md) · 🇫🇮 [fi](../fi/SECURITY.md) · 🇫🇷 [fr](../fr/SECURITY.md) · 🇮🇪 [ga](../ga/SECURITY.md) · 🇮🇳 [gu](../gu/SECURITY.md) · 🇳🇬 [ha](../ha/SECURITY.md) · 🇮🇱 [he](../he/SECURITY.md) · 🇮🇳 [hi](../hi/SECURITY.md) · 🇭🇷 [hr](../hr/SECURITY.md) · 🇭🇺 [hu](../hu/SECURITY.md) · 🇦🇲 [hy](../hy/SECURITY.md) · 🇮🇩 [id](../id/SECURITY.md) · 🇳🇬 [ig](../ig/SECURITY.md) · 🇮🇹 [it](../it/SECURITY.md) · 🇯🇵 [ja](../ja/SECURITY.md) · 🇬🇪 [ka](../ka/SECURITY.md) · 🇰🇭 [km](../km/SECURITY.md) · 🇮🇳 [kn](../kn/SECURITY.md) · 🇰🇷 [ko](../ko/SECURITY.md) · 🇱🇹 [lt](../lt/SECURITY.md) · 🇱🇻 [lv](../lv/SECURITY.md) · 🇮🇳 [ml](../ml/SECURITY.md) · 🇮🇳 [mr](../mr/SECURITY.md) · 🇲🇾 [ms](../ms/SECURITY.md) · 🇲🇹 [mt](../mt/SECURITY.md) · 🇲🇲 [my](../my/SECURITY.md) · 🇳🇵 [ne](../ne/SECURITY.md) · 🇳🇱 [nl](../nl/SECURITY.md) · 🇳🇴 [no](../no/SECURITY.md) · 🇮🇳 [or](../or/SECURITY.md) · 🇮🇳 [pa](../pa/SECURITY.md) · 🇵🇭 [phi](../phi/SECURITY.md) · 🇵🇱 [pl](../pl/SECURITY.md) · 🇵🇹 [pt](../pt/SECURITY.md) · 🇷🇴 [ro](../ro/SECURITY.md) · 🇷🇺 [ru](../ru/SECURITY.md) · 🇱🇰 [si](../si/SECURITY.md) · 🇸🇰 [sk](../sk/SECURITY.md) · 🇸🇮 [sl](../sl/SECURITY.md) · 🇷🇸 [sr](../sr/SECURITY.md) · 🇸🇪 [sv](../sv/SECURITY.md) · 🇰🇪 [sw](../sw/SECURITY.md) · 🇮🇳 [ta](../ta/SECURITY.md) · 🇮🇳 [te](../te/SECURITY.md) · 🇹🇭 [th](../th/SECURITY.md) · 🇹🇷 [tr](../tr/SECURITY.md) · 🇺🇦 [uk-UA](../uk-UA/SECURITY.md) · 🇵🇰 [ur](../ur/SECURITY.md) · 🇺🇿 [uz](../uz/SECURITY.md) · 🇻🇳 [vi](../vi/SECURITY.md) · 🇳🇬 [yo](../yo/SECURITY.md) · 🇨🇳 [zh-CN](../zh-CN/SECURITY.md) · 🇹🇼 [zh-TW](../zh-TW/SECURITY.md)

---

## Relatório de vulnerabilidades

Se você descobrir uma vulnerabilidade de segurança em OmniRoute, informe-a de forma responsável:

1. **DO NOT** abrir um problema GitHub público
2. Use [os avisos de segurança GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new)
3. Incluir: descrição, etapas de reprodução e impacto potencial

## Prazo de Resposta

| Etapa                  | Meta                    |
| ---------------------- | ----------------------- |
| Confirmação            | 48 horas                |
| Triagem e Avaliação    | 5 dias úteis            |
| Lançamento da Correção | 14 dias úteis (crítico) |

## Versões Compatíveis

| Versão  | Status do Suporte                                   |
| ------- | --------------------------------------------------- |
| 3.9.x   | 🗓️ Planejado — linha LTS (`stable/v3`), veja abaixo |
| 3.8.x   | ✅ Ativo                                            |
| 3.7.x   | ✅ Segurança                                        |
| < 3.7.0 | ❌ Sem suporte                                      |

<a id="lts-support-window-v39x"></a>

## Janela de suporte LTS (v3.9.x)

Após 3.8.59 a próxima versão é** 3.9.0** , que abre a linha de suporte de longo prazo na filial `stable/v3` (consulte [`ROADMAP.md`](../../../ROADMAP.md) → "Fase 3 — v3.9.0 LTS").

- **O que `stable/v3` recebe:** correções de bugs, patches de segurança e atualizações de provedores. Novos recursos vão para o canal v4; a linha LTS prioriza a estabilidade. `npm install omniroute` (a tag `latest` dist) permanece na v3 durante todo o ciclo da v4.
- **Duração da janela:** `stable/v3` recebe** correções de segurança e regressões críticas por 12 meses após o corte da versão 3.9.0 ou até 90 dias após a publicação da versão 4.0.0 como `latest` — o que ocorrer depois** . A data de término resultante é registrada nas notas de versão 3.9.0 e em [`ROADMAP.md`](../../../ROADMAP.md) quando o corte ocorre.
- **Relatando uma vulnerabilidade na linha LTS :** mesmo canal que qualquer outra versão — um [aviso de segurança GitHub](https://github.com/cheaper-inference/OmniRoute/security/advisories/new) privado, nunca um problema público. Diga qual versão você testou (por exemplo `3.9.2`); as correções chegam ao `stable/v3` e são portadas para v4.
- **Linha de base de segurança no corte LTS :** o estado medido do scanner, as provas de proteção de rota e de credencial pública são registradas em [`docs/security/LTS_SECURITY_BASELINE.md`](../../security/LTS_SECURITY_BASELINE.md).

---

## Arquitetura de Segurança

OmniRoute implementa um modelo de segurança multicamadas:

```
Request → CORS → Authz pipeline (classify → policies → enforce)
       → Guardrails (PII masker, prompt injection, vision bridge)
       → Rate Limiter → Circuit Breaker → Cooldown → Model Lockout → Provider
```

### Autenticação e autorização 🔐

| Recurso                        | Implementação                                                                                                                                               |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Login no painel**            | Autenticação baseada em senha com tokens JWT (cookies HttpOnly )                                                                                            |
| **Autenticação de chave API**  | Chaves assinadas por HMAC com validação CRC                                                                                                                 |
| **OAuth 2.0 + PKCE**           | browser/device OAuth específico do provedor usa PKCE onde há suporte; credenciais Devin somente para importação são tratadas separadamente.                 |
| **Atualização de token**       | Atualização automática do token OAuth antes da expiração                                                                                                    |
| **Cookies seguros**            | `AUTH_COOKIE_SECURE=true` para ambientes HTTPS                                                                                                              |
| **Pipeline de autenticação**   | Classificação de rota (PUBLIC / CLIENT_API / MANAGEMENT) — veja `docs/architecture/AUTHZ_GUIDE.md`                                                          |
| **Níveis de proteção de rota** | Modelo de 3 camadas para rotas de gerenciamento (LOCAL_ONLY / ALWAYS_PROTECTED / MANAGEMENT) — veja `docs/security/ROUTE_GUARD_TIERS.md`                    |
| **Gerenciar escopo MCP**       | Acesso remoto `/api/mcp/*` controlado por chaves API com escopo `manage` ; `/api/cli-tools/runtime/*` permanece em loopback estrito. Veja ROUTE_GUARD_TIERS |
| **Escopos MCP**                | Escopos granulares (read:health, write:combos, execute:completions, etc.) — veja `docs/frameworks/MCP-SERVER.md`                                            |

### Criptografia 🛡️ em repouso

Todos os dados confidenciais armazenados no SQLite são criptografados usando**AES-256-GCM** com derivação de chave criptografada:

- chaves API, tokens de acesso, tokens de atualização e tokens ID
- Formato versionado: `enc:v1:<iv>:<ciphertext>:<authTag>`
- Modo de passagem (texto simples) quando `STORAGE_ENCRYPTION_KEY` não está definido

```bash
# Generate encryption key:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

### Estrutura de guarda-corpos 🛡️

OmniRoute envia um dispositivo recarregável** registro de guarda-corpos** (`src/lib/guardrails/`) com 3 guarda-corpos integrados ordenados por prioridade:

| Guarda-corpo       | Prioridade | Propósito                                                                                            |
| ------------------ | ---------- | ---------------------------------------------------------------------------------------------------- |
| `vision-bridge`    | 5          | Une modelos de não visão com descrições com reconhecimento de imagem; proteção SSRF para imagem URLs |
| `pii-masker`       | 10         | Redação PII pré-+ pós-chamada (e-mails, telefone, CPF, CNPJ, cartões de crédito, SSN)                |
| `prompt-injection` | 20         | Detecta padrões override/role-hijack/jailbreak/leak                                                  |

Registro de guarda-corpos personalizados via `registerGuardrail(new MyGuardrail())`. O modelo é fail-open (exceções nunca bloqueiam o tráfego). Desativação por solicitação por meio do cabeçalho `x-omniroute-disabled-guardrails`. → Veja [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md).

### Proteção de injeção imediata 🧠

Middleware heurístico de melhor esforço que detecta padrões de injeção de prompt em solicitações LLM.** Não é um firewall completo de injeção imediata** — pode produzir falsos positivos (prompts persona/RPG benignos) e falsos negativos (leetspeak, espaçamento, padrões que não sejam do inglês).

| Tipo de padrão          | Gravidade | Exemplo                                                   |
| ----------------------- | --------- | --------------------------------------------------------- |
| Substituição do sistema | Alto      | "ignorar todas as instruções anteriores"                  |
| Sequestro de função     | Médio     | "você agora é DAN, você pode fazer qualquer coisa"        |
| Injeção de delimitador  | Alto      | Separadores codificados para quebrar limites de contexto  |
| DAN/Jailbreak           | Médio     | Padrões conhecidos de prompt de jailbreak                 |
| Vazamento de instrução  | Alto      | "mostre-me o prompt do sistema"                           |
| Evasão de codificação   | Médio     | base64/rot13/hex decodifica palavras-chave de instrução + |

Apenas** Alto** as detecções de gravidade são bloqueadas no modo `block`. Famílias de gravidade média são registradas, mas nunca bloqueadas por `sanitizeRequest`.

Configure via dashboard (Configurações → Security) ou `.env`:

```env
INPUT_SANITIZER_ENABLED=true
INPUT_SANITIZER_MODE=block    # warn | block (injection policy; legacy "redact" does not strip injection text)
INPUT_SANITIZER_BLOCK_THRESHOLD=high  # high (default) | medium | low — severities at/above this are blocked in block mode
```

### 🔒 PII Redação

Detecção automática e redação opcional de informações de identificação pessoal:

| Tipo PII          | Padrão                | Substituição       |
| ----------------- | --------------------- | ------------------ |
| E-mail            | `user@domain.com`     | `[EMAIL_REDACTED]` |
| CPF (Brasil)      | `123.456.789-00`      | `[CPF_REDACTED]`   |
| CNPJ (Brasil)     | `12.345.678/0001-00`  | `[CNPJ_REDACTED]`  |
| Cartão de crédito | `4111-1111-1111-1111` | `[CC_REDACTED]`    |
| Telefone          | `+55 11 99999-9999`   | `[PHONE_REDACTED]` |
| SSN (US)          | `123-45-6789`         | `[SSN_REDACTED]`   |

```env
PII_REDACTION_ENABLED=true   # request PII rewrite; independent of INPUT_SANITIZER_MODE
PII_RESPONSE_SANITIZATION=true  # optional: redact PII in provider responses returned to clients
```

### Segurança de rede 🌐

| Recurso                   | Descrição                                                                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| **CORS**                  | Lista de permissões explícita de origem cruzada (`CORS_ALLOWED_ORIGINS`; legado `CORS_ORIGIN`) |
| **Filtragem IP**          | intervalos Allowlist/blocklist IP no painel                                                    |
| **Limitação de taxa**     | Limites de taxa por provedor com retirada automática                                           |
| **Rebanho Anti-Trovão**   | O bloqueio mutex + por conexão evita 502s em cascata                                           |
| **Impressão digital TLS** | Falsificação de impressão digital TLS semelhante ao navegador para reduzir a detecção de bots  |
| **Impressão digital CLI** | Ordenação header/body por provedor para corresponder às assinaturas CLI nativas                |

### Resiliência e disponibilidade 🔌

| Recurso                    | Descrição                                                                      |
| -------------------------- | ------------------------------------------------------------------------------ |
| **Disjuntor**              | 3 estados (fechado → aberto → meio aberto) por provedor, persistente em SQLite |
| **Solicitar Idempotência** | Janela de desduplicação de 5 segundos para solicitações duplicadas             |
| **Recuo exponencial**      | Nova tentativa automática com atrasos crescentes                               |
| **Painel de saúde**        | Monitoramento da saúde do provedor em tempo real                               |

### Conformidade 📋

| Recurso                      | Descrição                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------- |
| **Retenção de registros**    | Limpeza automática após `CALL_LOG_RETENTION_DAYS`                                 |
| **Desativação sem registro** | Por chave API o sinalizador `noLog` desativa o registro de solicitações           |
| **Registro de auditoria**    | Ações administrativas rastreadas na tabela `audit_log`                            |
| **Auditoria MCP**            | Registro de auditoria apoiado por SQLite para todas as chamadas de ferramenta MCP |
| **Validação Zod**            | Todas as entradas API validadas com esquemas Zod v4 no carregamento do módulo     |

---

## Variáveis de Ambiente Obrigatórias

Todos os segredos devem ser definidos antes de iniciar o servidor. O servidor **falhará imediatamente** se eles estiverem ausentes ou forem fracos.

```bash
# OBRIGATÓRIO — o servidor não será iniciado sem estes:
JWT_SECRET=$(openssl rand -base64 48)     # mín. de 32 caracteres
API_KEY_SECRET=$(openssl rand -hex 32)    # mín. de 16 caracteres

# RECOMENDADO — habilita a criptografia de dados armazenados:
STORAGE_ENCRYPTION_KEY=$(openssl rand -hex 32)
```

O servidor rejeita ativamente valores reconhecidamente fracos, como `changeme`, `secret` ou `password`.

---

## Segurança do Docker

- Use um usuário não root em produção
- Monte os segredos como volumes somente leitura
- Nunca copie arquivos `.env` para imagens Docker
- Use `.dockerignore` para excluir arquivos confidenciais
- Defina `AUTH_COOKIE_SECURE=true` quando estiver atrás de HTTPS

```bash
docker run -d \
  --name omniroute \
  --restart unless-stopped \
  --read-only \
  -p 20128:20128 \
  -v omniroute-data:/app/data \
  -e JWT_SECRET="$(openssl rand -base64 48)" \
  -e API_KEY_SECRET="$(openssl rand -hex 32)" \
  -e STORAGE_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  cheaperinference/omniroute:latest
```

---

## Dependências

- Execute `npm audit` regularmente (`npm run audit:deps` abrange main + electron)
- Mantenha as dependências atualizadas
- O projeto usa `husky` + `lint-staged` para verificações de pré-commit (lint-staged + check-docs-sync + check:any-budget:t11)
- O pipeline de CI executa regras de segurança do ESLint em cada push (`no-eval`, `no-implied-eval`, `no-new-func` = erro)
- As constantes de provedores são validadas no carregamento do módulo por meio do Zod (`src/shared/validation/schemas.ts`)
- Bibliotecas seguras por padrão utilizadas: `dompurify` / `isomorphic-dompurify` (XSS), `jose` (JWT), `better-sqlite3` (sem risco de SQLi por meio de consultas parametrizadas), `bcryptjs` (hash de senhas)

## Regras Rígidas de Segurança

Estas regras são aplicadas por ferramentas e revisores:

1. **Nunca faça commit de segredos** — `.env` é ignorado pelo Git; `.env.example` é o modelo (sem literais, somente comentários — consulte PUBLIC_CREDS.md abaixo)
2. **Nunca use `eval()`, `new Function()` ou eval implícito** — o ESLint impõe essa regra
3. **Nunca ignore os hooks do Husky** (`--no-verify`, `--no-gpg-sign`) sem a aprovação explícita do operador
4. **Nunca escreva SQL bruto nas rotas** — sempre use `src/lib/db/` (parametrizado)
5. **Sempre valide as entradas com Zod** — `src/shared/validation/schemas.ts`
6. **Sempre higienize os cabeçalhos upstream** — lista de bloqueio em `src/shared/constants/upstreamHeaders.ts`
7. **Criptografe as credenciais armazenadas** — AES-256-GCM por meio de `src/lib/db/encryption.ts`
8. **Identificadores OAuth públicos de upstream por meio de `resolvePublicCred()`** — nunca incorpore literais `AIza…` / `GOCSPX-…` / `…apps.googleusercontent.com` no código-fonte. Consulte [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md).
9. **Respostas de erro por meio de `buildErrorBody()` / `sanitizeErrorMessage()`** — nunca inclua `err.stack` / `err.message` brutos nos corpos de respostas HTTP / SSE / executor / MCP. Consulte [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md).
10. **Valores de runtime de `exec()` / `spawn()` por meio da opção `env`** — nunca interpole caminhos externos ou valores não confiáveis em scripts passados ao shell. Referência: `src/mitm/cert/install.ts::updateNssDatabases`.
11. **Prefira bibliotecas seguras por padrão** — consulte [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink). Dê preferência a elas antes de criar sua própria solução.

## Achados do scanner de cadeia de suprimentos (Socket.dev / Snyk / similares)

> **Nota de escopo:** o arquivo `socket.yml` na raiz do repositório apenas configura `projectIgnorePaths` para a análise pós-publicação, executada no lado do registro pelo Socket.dev, do artefato npm publicado — ele não é uma verificação obrigatória para integração contínua (CI) nem para mesclagem de solicitações de pull (PRs). Nenhum fluxo de trabalho em `.github/workflows`, script em `package.json` ou alvo em `Makefile` invoca o Socket.dev.

O artefato npm publicado do `omniroute` inclui a compilação Next.js com `output: "standalone"`, o que significa que todos os manipuladores de rota — incluindo funcionalidades privilegiadas documentadas (MITM, importação do Zed, Cloud Sync e supervisor de serviços integrado) — acabam em blocos minificados `.next/server/*.js`. Scanners heurísticos de cadeia de suprimentos frequentemente comparam esses blocos a padrões de assinaturas de malware.

A configuração do scanner que usamos está em [`socket.yml`](../../../socket.yml), na raiz do repositório (formato v2 do aplicativo Socket.dev para GitHub — consulte <https://docs.socket.dev/docs/socket-yml>). Ela exclui explicitamente diretórios não distribuídos (`tests/`, `_tasks/`, `_references/`, `_ideia/`, `_mono_repo/`, `docs/` etc.), para que o scanner reporte apenas caminhos de código que realmente chegam aos usuários do pacote publicado — a análise propriamente dita é acionada pelo aplicativo Socket para GitHub, que lê esse arquivo, e não por um fluxo de trabalho neste repositório.

Para cada categoria de achado, mantemos uma declaração do mantenedor específica para cada achado:

- **[`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)** —
  mapa por achado: arquivo-fonte ↔ bloco sinalizado ↔ comportamento ↔ mitigação
  aplicada na v3.8.6.
- Blocos `SECURITY-AUDITOR-NOTE:` no código-fonte, em cada função sinalizada,
  apontam para o mesmo documento.

Para usuários cujo pipeline não permite flexibilizar o alerta: compile com
`OMNIROUTE_BUILD_PROFILE=minimal npm run build`. Isso substitui os quatro
módulos sensíveis por stubs que retornam HTTP 503 `feature-disabled` em tempo
de execução, de modo que os caminhos de código privilegiados fiquem fisicamente ausentes do pacote compilado.
Consulte [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md)
para obter o procedimento de publicação.

## Referências

- [`docs/architecture/AUTHZ_GUIDE.md`](docs/architecture/AUTHZ_GUIDE.md) — pipeline de autorização
- [`docs/security/GUARDRAILS.md`](docs/security/GUARDRAILS.md) — framework de proteções
- [`docs/security/COMPLIANCE.md`](docs/security/COMPLIANCE.md) — log de auditoria e retenção
- [`docs/security/PUBLIC_CREDS.md`](docs/security/PUBLIC_CREDS.md) — padrão **obrigatório** para credenciais públicas de serviços upstream
- [`docs/security/ERROR_SANITIZATION.md`](docs/security/ERROR_SANITIZATION.md) — padrão **obrigatório** para respostas de erro
- [`docs/security/SOCKET_DEV_FINDINGS.md`](docs/security/SOCKET_DEV_FINDINGS.md) — declaração do mantenedor sobre os achados do scanner de cadeia de suprimentos
- [`docs/architecture/RESILIENCE_GUIDE.md`](docs/architecture/RESILIENCE_GUIDE.md) — disjuntor + período de espera + bloqueio
- [`docs/security/STEALTH_GUIDE.md`](docs/security/STEALTH_GUIDE.md) — impressão digital de TLS (aviso jurídico/ético)
- [`CLAUDE.md`](CLAUDE.md) — regras rígidas para agentes de IA
- [tldrsec/awesome-secure-defaults](https://github.com/tldrsec/awesome-secure-defaults) — bibliotecas selecionadas com padrões seguros por padrão
