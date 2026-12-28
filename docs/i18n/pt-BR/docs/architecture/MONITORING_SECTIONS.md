# Monitoring & Costs — Navigation Structure (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Implementado no Grupo B (plano 16). Consulte `src/shared/constants/sidebarVisibility.ts`.

---

## Navegação de alto nível

A barra lateral do dashboard (após o Grupo B) possui estas seções de nível superior, nesta ordem:

```
Início
Provedores
Combos
Chaves de API
Configurações
Análises
Custos         ← NOVO (Grupo B, plano 16)
Monitoramento  ← REORGANIZADO (Grupo B, plano 16)
...
```

---

## Seção de custos (nova, nível 1)

Prefixo do caminho: `/dashboard/costs/`

| Item                     | URL                                  | Descrição                                        |
| ------------------------ | ------------------------------------ | ------------------------------------------------ |
| Visão geral              | `/dashboard/costs`                   | Painel de custos agregados (movido do Analytics) |
| Preços                   | `/dashboard/costs/pricing`           | Tabela de preços por modelo                      |
| Orçamento                | `/dashboard/costs/budget`            | Alertas + de limites de orçamento                |
| Compartilhamento de cota | `/dashboard/costs/quota-share`       | Quota Share pools uso +                          |
| Configuração do plano    | `/dashboard/costs/quota-share/plans` | Substituições de plano por provedor              |

**Justificativa** : Preço, orçamento e divisão de cotas estavam anteriormente sob `Monitoring > Costs Parameters`. Movê-los para uma seção dedicada de nível superior torna-os detectáveis sem navegar pelas ferramentas de observabilidade.

---

## Seção Monitoramento (reorganizada)

A seção Monitoramento agora tem **Atividade no topo**, seguida por **3 subgrupos**:

```
Monitoramento
├── Atividade            ← Feed da linha do tempo (item de nível superior)
├── Grupo Logs
│   ├── Logs (todos)
│   ├── Logs de proxy
│   └── Logs do console
├── Grupo Auditoria
│   ├── Log de auditoria
│   ├── Auditoria MCP
│   └── Auditoria A2A
└── Grupo Sistema
    ├── Integridade
    └── Runtime
```

### O que mudou em relação à estrutura antiga

| Antes                                                                                           | Depois                                            |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Atividade = aba dentro de Logs que renderizava o Log de auditoria                               | Atividade = feed dedicado (`/dashboard/activity`) |
| Grupo Parâmetros de custos em Monitoramento                                                     | Movido para a seção Custos                        |
| Lista simples: Logs, Atividade (logs), Auditoria, Integridade, Runtime, Preços, Orçamento, Cota | Estrutura com 3 grupos + seção Custos dedicada    |

---

## Atividade versus registro de auditoria

Esses dois agora são distintos:

| Dimensão              | Atividade (`/dashboard/activity`)                                       | Registro de auditoria (`/dashboard/audit`) |
| --------------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| **Propósito**         | Feed de eventos voltado para o usuário ("o que aconteceu recentemente") | Registro de conformidade/segurança         |
| **Fonte de dados**    | `GET /api/compliance/audit-log?level=high`                              | `GET /api/compliance/audit-log?level=all`  |
| **Formatar**          | Linha do tempo, agrupada por dia, verbos legíveis por humanos ícones +  | Tabela paginada densa, 50/page             |
| **Filtros**           | Categoria de tipo de evento                                             | Ação, gravidade, ator, período             |
| **Exportar**          | Não disponível                                                          | exportação JSON                            |
| **Filtro de ator**    | Não aplicável                                                           | Filtrável por ator                         |
| **Eventos mostrados** | Somente ações de alto nível (lista de permissões)                       | Todos os eventos de auditoria              |

### Lista de permissões de ações de alto nível

Definido em `src/lib/audit/highLevelActions.ts`. Controla quais eventos aparecem no feed de atividades. A lista de permissões inclui:

- Credenciais do provedor criadas, aplicadas, atualizadas, revogadas, importadas ou exportadas e tentativas SSRF bloqueadas
- chaves API criadas, regeneradas, excluídas, banidas, canceladas, ativadas ou desativadas e alterações de escopo
- Combos que perderam ou ainda utilizam modelo que saiu do catálogo do fornecedor, encontrado pelo model sync. Criando, editando e excluindo um combo registra nenhum evento
- Logins com senha, tentativas mais malsucedidas e logout. Os eventos `auth.passkey.*`, `auth.mfa.*` e `cli.connect.*` estão apenas no log de auditoria
- Atualizações de configurações, incluindo aquelas que falharam
- Webhook create/update/delete
- Pool de cotas, planejar e armazenar alterações (ações `quota.*`, Grupo B)
- Tokens de sincronização criados ou revogados e revelações de uma chave API de serviço

Os eventos que não estão nesta lista aparecem apenas no log de auditoria.

### Adicionando uma nova ação de alto nível

Edite `src/lib/audit/highLevelActions.ts` e adicione a string de ação a `HIGH_LEVEL_ACTIONS`. Isso requer um PR (a lista é um código, não configurável pelo banco de dados). O ícone correspondente pode ser adicionado ao `src/lib/audit/activityIcons.ts`.

---

## Redirecionamento: `/dashboard/logs/activity`

O caminho antigo `/dashboard/logs/activity` é redirecionado permanentemente (HTTP 308) para
`/dashboard/activity` por meio de `permanentRedirect()` em
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

O ID legado da barra lateral `logs-activity` é preservado em `HIDEABLE_SIDEBAR_ITEM_IDS`
(mas removido de `SIDEBAR_DEFINITIONS`) para evitar interromper predefinições de usuários que
fazem referência ao ID antigo.

---

## i18n

Namespaces adicionados pelo Grupo B:

| Chave do namespace      | Abrange                                                                      |
| ----------------------- | ---------------------------------------------------------------------------- |
| `sidebar.costsSection`  | Rótulo da seção Custos                                                       |
| `sidebar.activity`      | Item Atividade da barra lateral                                              |
| `sidebar.logsGroup`     | Rótulo do subgrupo Logs                                                      |
| `sidebar.systemGroup`   | Rótulo do subgrupo Sistema                                                   |
| `sidebar.costsOverview` | Item de visão geral de custos                                                |
| `activity.*`            | Todas as strings da página Atividade (título, verbos, filtros, estado vazio) |

As localidades que servem como fonte da verdade são `pt-BR` e `en`. Todas as outras 40 localidades usam
o inglês como fallback por meio do mecanismo de fallback do `next-intl` (configurado em `src/i18n/config.ts`).
