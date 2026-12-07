# Radar Free-Model Catalog (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/RADAR.md) · 🇪🇹 [am](../../../am/docs/frameworks/RADAR.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/RADAR.md) · 🇦🇿 [az](../../../az/docs/frameworks/RADAR.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/RADAR.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/RADAR.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/RADAR.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/RADAR.md) · 🇩🇰 [da](../../../da/docs/frameworks/RADAR.md) · 🇩🇪 [de](../../../de/docs/frameworks/RADAR.md) · 🇬🇷 [el](../../../el/docs/frameworks/RADAR.md) · 🇪🇸 [es](../../../es/docs/frameworks/RADAR.md) · 🇪🇪 [et](../../../et/docs/frameworks/RADAR.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/RADAR.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/RADAR.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/RADAR.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/RADAR.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/RADAR.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/RADAR.md) · 🇮🇱 [he](../../../he/docs/frameworks/RADAR.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/RADAR.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/RADAR.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/RADAR.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/RADAR.md) · 🇮🇩 [id](../../../id/docs/frameworks/RADAR.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/RADAR.md) · 🇮🇹 [it](../../../it/docs/frameworks/RADAR.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/RADAR.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/RADAR.md) · 🇰🇭 [km](../../../km/docs/frameworks/RADAR.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/RADAR.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/RADAR.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/RADAR.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/RADAR.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/RADAR.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/RADAR.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/RADAR.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/RADAR.md) · 🇲🇲 [my](../../../my/docs/frameworks/RADAR.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/RADAR.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/RADAR.md) · 🇳🇴 [no](../../../no/docs/frameworks/RADAR.md) · 🇮🇳 [or](../../../or/docs/frameworks/RADAR.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/RADAR.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/RADAR.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/RADAR.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/RADAR.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/RADAR.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/RADAR.md) · 🇱🇰 [si](../../../si/docs/frameworks/RADAR.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/RADAR.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/RADAR.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/RADAR.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/RADAR.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/RADAR.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/RADAR.md) · 🇮🇳 [te](../../../te/docs/frameworks/RADAR.md) · 🇹🇭 [th](../../../th/docs/frameworks/RADAR.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/RADAR.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/RADAR.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/RADAR.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/RADAR.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/RADAR.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/RADAR.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/RADAR.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/RADAR.md)

---

> **Fonte de verdade:** `src/lib/radar/`, `src/lib/db/radar.ts`, `src/app/api/radar/`
> **Limite das evidências do serviço alojado:** as regras do lado do servidor aqui descritas foram verificadas em
> 2026-09-01 contra o servidor Radar deliberadamente privado, na revisão exata
> `main@dce70f004364912f3f144cdb69f4cbcde16093ed`. Essa implementação não é distribuída neste
> repositório OSS; a disponibilidade do serviço alojado continua a ser um estado operacional separado.

O Radar é um **complemento opcional** que sobrepõe um catálogo assinado e recentemente selecionado de
modelos gratuitos ao baseline da versão (`FREE_MODEL_BUDGETS` em
`open-sse/config/freeModelCatalog.data.ts`). Existe porque o panorama do nível gratuito muda
mais rapidamente do que a cadência de lançamentos — os fornecedores adicionam, reduzem ou descontinuam quotas
gratuitas entre lançamentos, e o catálogo de base só pode ser atualizado quando é lançada uma nova versão.

O catálogo da versão está disponível sem uma estrela no GitHub. O Radar atualiza os limites e
o estado no momento da leitura e pode adicionar modelos recém-descobertos entre lançamentos. Os operadores
podem ocultar e restaurar modelos localmente. Consulte [Regras de fusão da sobreposição no momento da leitura](#read-time-overlay-merge-rules).

---

## Estado da entrega

| Área                   | Comportamento do cliente                                                                                                                                                                     |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Catálogo assinado      | `RADAR_ENABLED` expõe o Radar. A ativação inicia transferências do lado do servidor com verificação Ed25519, colocação em cache local e substituições do modelo no momento da leitura.       |
| Ligações de referência | Um feed assinado separadamente fornece ligações fixas e campanhas no seu próprio calendário de atualização.                                                                                  |
| Promoções              | Um feed assinado fornece a página de Promoções. Os cartões apresentam o valor, as condições, as datas e o estado de verificação.                                                             |
| Intel                  | Um feed assinado separado fornece classificações, atualização do catálogo e movimentações no catálogo. A página do Radar inclui uma ligação para o Intel quando existe uma cache disponível. |
| CLI                    | Os comandos `omniroute radar status` e `omniroute radar sync` utilizam a API local.                                                                                                          |

---

## Leitor de anúncios públicos

O leitor genérico de anúncios é independente do sinalizador de funcionalidade Radar. A página inicial do dashboard e o visualizador do Changelog obtêm o `news.json` público do repositório através de um `GET` simples para `NEWS_JSON_URL` (`src/shared/utils/releaseNotes.ts`). Não enviam nenhuma definição do Radar, pedido, configuração do fornecedor, registo de utilização ou estado de dispensa local.

O `news.json` utiliza o esquema v2 fechado implementado por `parseNewsPayload()`:

- `schemaVersion: 2` e uma coleção `items[]` limitada;
- valores `id` de anúncio estáveis e únicos;
- campos `active` e `publishedAt` ISO explícitos;
- texto em inglês obrigatório com texto localizado opcional;
- ligações HTTPS opcionais sem credenciais e um ícone incluído na lista de permissões;
- seleção do anúncio ativo mais recente em primeiro lugar, fallback do idioma para inglês e dispensa local por ID.

O analisador aceita temporariamente o antigo formato singular `{ active, title, message, ... }` para que as versões derivadas mais antigas possam migrar sem uma vista do Changelog danificada. Os feeds inválidos não produzem efeitos. A entrada de lançamento do Radar é fornecida com `active: false`; alterá-la para `true` é uma ação de lançamento separada, posterior à integração e à implementação, e não altera `RADAR_ENABLED` nem a opção independente de sincronização do feed.

### Gravidade e expiração (v3, opcional)

Com o sinalizador de funcionalidade `ANNOUNCEMENT_SEVERITY_ENABLED` ativado (desativado por predefinição), o leitor também compreende uma representação v3 do mesmo canal, publicada em `public/announcements/v3.json` (`NEWS_V3_JSON_URL` em `src/shared/utils/releaseNotes.ts`). Com o sinalizador desativado, o dashboard lê apenas `news.json`, exatamente como acima, e nunca solicita o ficheiro v3.

`parseSeverityNewsPayload()` valida o esquema v3 fechado:

- `schemaVersion: 3`, os mesmos campos de item que no v2, além de uma `severity` obrigatória com o valor `info`, `warning` ou `critical` e um `expiresAt` opcional (data e hora ISO posteriores a `publishedAt`);
- uma entrada `critical` tem de incluir `expiresAt`; não existe nenhum modal bloqueador, uma entrada crítica é um banner destacado que pode ser dispensado;
- os mesmos limites que no v2: IDs únicos, ligações HTTPS sem credenciais, um ícone incluído na lista de permissões e texto em inglês obrigatório.

Regras de leitura (`fetchNewsPayload()`, `listVisibleNews()`, `selectVisibleNews()`):

- o pedido v3 é um `GET` sem credenciais, com um limite de tamanho de 64 KiB e um limite de tempo de 5 s;
- um feed v3 válido é autoritativo, incluindo um feed vazio, pelo que uma retração publicada no v3 não faz reaparecer uma entrada do v2; um ficheiro v3 indisponível, demasiado grande ou inválido recorre ao `news.json`;
- o v2 e o antigo formato singular mantêm o seu comportamento e são lidos como `info`;
- uma entrada está visível enquanto `publishedAt <= now < expiresAt`; o dashboard reavalia no instante seguinte de publicação ou expiração (`nextNewsTransitionMs()`), pelo que um anúncio com duração limitada abandona uma página aberta sem recarregamento nem um novo pedido;
- a página inicial mostra um anúncio, ordenado pela gravidade e depois pela data, ignorando os IDs dispensados (a dispensa mantém-se por ID); o separador de notícias do Changelog mantém a ordem cronológica e indica a gravidade de cada entrada.

O ficheiro v3 tem de manter os mesmos IDs e o mesmo estado de ativação que `news.json` (as entradas do Radar permanecem com `active: false`); `tests/unit/news-feed-contract.test.ts` garante isso.

---

<a id="flag-radar_enabled-default-off"></a>

## Sinalizador: `RADAR_ENABLED` (ecrãs ativos por predefinição; sincronização opcional)

O sinalizador de funcionalidade `RADAR_ENABLED` mostra os ecrãs do Radar por predefinição
(`src/shared/constants/featureFlags/RADAR_ENABLED.ts`, categoria `policies`,
`defaultValue: "true"`). As transferências de feeds requerem consentimento separado.

**Quando o sinalizador está explicitamente desativado:**

- As leituras e escritas da API do Radar devolvem `404` antes da autenticação, incluindo
  os endpoints locais do estado do modelo.
- As páginas do catálogo, combinações, ofertas e Intel do Radar apresentam `notFound()`.
  A configuração orientada mostra uma mensagem de sinalizador desativado quando tenta
  carregar um fornecedor.
- `getRadarCatalog()` (`src/lib/radar/index.ts`) devolve a linha de base inalterada —
  o mesmo número de entradas, os mesmos valores, e cada entrada etiquetada com
  `origin: "baseline"` — e nunca lê a cache do feed.
- Cada módulo de sincronização devolve `{ status: "disabled" }` antes de contactar o serviço do feed.

---

## A sincronização de dados é uma adesão SEPARADA — a promessa de privacidade

A adesão à sincronização é armazenada em `radar_settings.opt_in` (`src/lib/db/radar.ts`,
migração `136_radar_cache_settings.sql`). `syncRadar()` verifica o sinalizador e o consentimento antes de contactar o serviço de feeds:

```
Flag off      → { status: "disabled" }   — no network call
Opt-in false  → { status: "opt_out" }    — no network call
```

Antes da adesão, o agendador permanece inativo, o catálogo disponibiliza a base da versão publicada e os leitores dos feeds não disponibilizam dados e metadados em cache.

Quando o sinalizador e a adesão estão ativos, a sincronização do lado do servidor descarrega os feeds publicados do Radar através de HTTPS. O pedido do catálogo utiliza `x-omniroute-radar-schema: 2`. Os operadores de instâncias próprias podem publicar um artefacto v1 assinado separadamente para clientes que omitam o cabeçalho de esquema.

O serviço de feeds vê o endereço IP de origem. Se autorizar o [desbloqueio por estrela](#star-unlock), o OmniRoute envia o token do GitHub para o Radar apenas para verificar a estrela. Envia o passe armazenado, que contém o seu ID de utilizador e nome de início de sessão do GitHub, com cada sincronização do catálogo, das promoções, das ofertas ou do Intel. Os pedidos de estado e de referências não transportam qualquer passe.

A sincronização do Radar nunca envia pedidos, respostas, conversas, credenciais de fornecedores, tráfego de modelos, tempo de atividade, latência ou configuração de fornecedores locais. O OmniRoute verifica cada resposta de feed antes de colocar o respetivo conteúdo em cache. Consulte o [modelo de segurança](#security-model).

O agendador verifica o catálogo, as ofertas legadas e o Intel aproximadamente uma vez por dia. Para estes feeds, uma versão correspondente pode renovar `fetchedAt` sem substituir o conteúdo em cache. As referências e as promoções têm janelas de atualização de seis horas. As referências também podem ser atualizadas durante a leitura. Desativar a sincronização limpa as caches dos feeds assinados, o passe da estrela e o token do GitHub. As substituições locais de modelos são preservadas.

---

## Regras de acesso e segurança apresentadas antes da adesão

O painel inativo apresenta as regras de acesso à sincronização e de privacidade antes do
botão de adesão. Consulte [Desbloqueio por estrela](#star-unlock) para obter as regras de acesso do servidor do feed.
As promoções com uma data de fim expiram no momento indicado no feed.

---

## Ativação de ponta a ponta e configuração guiada

1. Abra `/dashboard/radar` e selecione **Manter o catálogo atualizado**, ou aceite
   as atualizações em tempo real em `/dashboard/free-tiers`. Ambas as ações guardam o consentimento com
   `POST /api/radar/settings` e `{ optIn: true }`.
2. Deixe a página sincronizar o catálogo ou selecione **Sincronizar agora** e, em seguida, confirme
   a versão apresentada e a hora da obtenção. Um `GET /api/radar/status` autenticado apresenta a adesão
   e o estado da cache de cada feed. `POST /api/radar/sync-all` pode atualizar todos os feeds.
3. Abra `/dashboard/radar/setup?provider=<provider>` e siga o guia de configuração do fornecedor. Guarde a sua ligação através do painel de fornecedores, volte ao
   Radar e selecione **Testar ligação**.
4. Abra `/dashboard/radar/combos` quando existirem ligações de fornecedores compatíveis ativas.
   Reveja a família sugerida e crie uma combinação.
5. Volte a carregar o Radar e a página de configuração para confirmar que a adesão, o catálogo em cache e a ligação ao fornecedor persistem.

## Ligação privada do painel de administração

`RADAR_ADMIN_URL` adiciona opcionalmente **Administração do Radar ↗** imediatamente após o item Radar visível ao utilizador na secção da barra lateral Custos. Não tem deliberadamente nenhum valor predefinido: quando a variável não está definida ou é inválida, a barra lateral estática, a paleta de comandos e o ecrã de personalização da barra lateral não contêm nenhum item de administração nem nenhum URL privado.

O valor é resolvido no servidor e transmitido através da resposta autenticada pela gestão de
`GET /api/settings` apenas para uma sessão autenticada do dashboard, ou para o proprietário de
loopback fidedigno durante um arranque local sem início de sessão. A autenticação da CLI, de
serviços internos e de chaves de API com âmbito de gestão não o recebe. O browser valida novamente
a resposta antes de materializar a ligação externa, que é aberta com `noopener noreferrer`.

Utilize um URL de túnel HTTPS ou de tailnet sem credenciais. O HTTP simples só é aceite para um
encaminhamento SSH de loopback, como `http://127.0.0.1:9351`; outros esquemas, credenciais
incorporadas, URLs malformados e destinos HTTP remotos falham de forma segura e deixam a navegação
inativa.

---

## Modelo de segurança

### Assinatura Ed25519 em bytes exatos

A carga útil do feed está assinada com Ed25519. `verifyFeedBytes()` (`src/lib/radar/verify.ts`) verifica a assinatura no** bytes de resposta exatos** recebida pela ligação — a carga útil nunca é novamente serializada antes da verificação, pelo que uma recodificação byte a byte não pode invalidar ou ignorar silenciosamente a verificação de assinatura. A falha de verificação (`invalid_signature`) anula a sincronização antes de a carga útil ser analisada ou armazenada em cache.

### Rotação + de chave pública fixada

As chaves públicas de verificação são fixadas em `src/lib/radar/pinnedKeys.ts` (`PINNED_FEED_PUBLIC_KEYS`). A chave que assina hoje vem primeiro, e uma chave suplente offline já está fixada depois dela, pelo que uma rotação não espera pela libertação do cliente. Um feed verifica quando qualquer chave fixada aceita a sua subscrição. Na rotação, a nova chave de assinatura move-se para a frente e a antiga permanece até que todos os feeds armazenados em cache sejam novamente subscritos. `RADAR_FEED_PUBKEY` substitui todo o array, pelo que um fork não herda a chave de reserva.

### Substituições de ambiente compatíveis com fork

Dois env vars permitem que os forks e os auto-hospedadores apontem o cliente para o seu próprio feed em vez do serviço OmniRoute padrão — consulte [Como auto-hospedar um feed](#how-to-self-host-a-feed) abaixo:

| Var                 | Finalidade                                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `RADAR_FEED_URL`    | Substitui a base de alimentação URL (padrão `https://radar.omniroute.online`).                                   |
| `RADAR_FEED_PUBKEY` | Substitui a chave pública fixada (base64-DER SPKI ou PEM), substituindo a matriz integrada por esta chave única. |

### Piso da versão

`syncRadar()` compara o `version` assinado de um catálogo descarregado com a versão em cache. `compareVersions()` lê `YYYY.MM.DD.n` um componente numérico de cada vez. Uma versão superior substitui a cache. Uma versão mais antiga ou igual retorna `{ status: "stale" }` e a carga em cache permanece. Isto evita que um endpoint de feed comprometido ou mal configurado reverta um cliente para uma carga mais antiga. Uma versão igual servida com o mesmo nível ainda renova `fetchedAt`.

Dois casos de compatibilidade substituem o cache no piso ou abaixo deste:

- Um catálogo servido como `community` substitui um catálogo `live` em cache, mesmo quando a sua versão é mais antiga.
- Um catálogo de esquemas v2 substitui um catálogo de esquemas v1 em cache pela mesma versão e camada servida.

### Duas datas e porque ambas são mantidas

Um feed em cache carrega duas datas distintas, e confundi-las é o objetivo de manter ambas:

| Campo         | Vem de                    | Respostas                                                |
| ------------- | ------------------------- | -------------------------------------------------------- |
| `generatedAt` | o corpo do feed subscrito | quantos anos tem** dados** é                             |
| `fetchedAt`   | relógio desta instalação  | quando esta instalação confirmou a cache pela última vez |

Um feed obtido há minutos pode conter números de há semanas, pelo que `fetchedAt` por si só não pode dizer ao operador se a sobreposição é mais recente do que a linha de base em que se encontra. Ambos são persistentes em `radar_feed_cache`, devolvidos por `getRadarCatalog().meta` e reportados separadamente por `GET /api/radar/status`. Uma linha armazenada em cache antes da existência da coluna `generated_at` (migração 163) é lida novamente, uma vez que `null` — desconhecido permanece desconhecido em vez de pedir emprestado o tempo de pesquisa. `radar_referrals_cache` manteve o seu próprio `generated_at` desde a migração 142.

A versão acima compara `version`, e não qualquer data.

O painel mostra `Last fetched`. As ofertas e as caches Intel apenas armazenam `fetchedAt`, pelo que as suas entradas em `GET /api/radar/status` omitem `generatedAt`.

### Validação de esquema

Os bytes descarregados são analisados e validados em `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`, um esquema Zod )** depois** verificação de assinatura. Uma incompatibilidade de esquema retorna `{ status: "invalid_schema" }` e a cache permanece intacta. A carga útil em cache é revalidada defensivamente novamente em cada leitura (`getRadarCatalog()`) — uma linha de cache corrompida ou editada manualmente volta à linha de base em vez de ser servida.

### Limite do tamanho da resposta (10 MB)

`syncRadar()` impõe um** Tampa rígida de 10 MB** no corpo da resposta do feed — o feed assinado é um documento JSON à escala de KB, pelo que qualquer coisa para além disso aponta para um `RADAR_FEED_URL` mal configurado ou hostil (ou um lixo de serviço upstream), e não um catálogo legítimo. A aplicação tem duas camadas:

1. Uma verificação de comprovação `Content-Length` ignora totalmente a leitura do corpo quando o cabeçalho já declara um valor acima do limite.
2. Uma verificação total em execução durante a leitura do corpo impõe o limite mesmo quando `Content-Length` está ausente ou subestima o tamanho real — o cabeçalho nunca é fiável por si só. A concatenação dos pedaços acumulados preserva os bytes exatos necessários para a verificação posterior da assinatura Ed25519.

Exceder o limite retorna `{ status: "too_large" }` e deixa a cache intacta, seguindo o mesmo padrão não destrutivo de qualquer outra falha de sincronização (`invalid_signature`, `invalid_schema`, `stale`).

---

## Contrato de alojamento e feed

O host oficial do Radar é um site estático. Publica ficheiros JSON assinados e não toma nenhuma decisão por solicitação sobre o seu conteúdo. OmniRoute verifica a assinatura Ed25519 nos bytes de resposta exatos antes de analisar ou armazenar em cache um feed. Consulte [Modelo de segurança](#security-model).

Um host de feed responde a estes pedidos. Apenas o catálogo é necessário.

| Pedido                      | O que OmniRoute lê                                                         |
| --------------------------- | -------------------------------------------------------------------------- |
| `GET /v1/catalog/latest`    | O catálogo de modelos livres assinado.                                     |
| `GET /v1/referrals/latest`  | O feed de links de referência assinados.                                   |
| `GET /v1/promotions/latest` | O feed de promoções subscritas.                                            |
| `GET /v1/offers/latest`     | O legado assinado oferece feed.                                            |
| `GET /v1/intel/latest`      | O feed Intel subscrito.                                                    |
| `GET /health`               | O estado do portal estelar em `starGate`. Esta resposta não está assinada. |

O contrato utiliza três cabeçalhos.

| Cabeçalho                    | Direção            | Contrato                                                                                 |
| ---------------------------- | ------------------ | ---------------------------------------------------------------------------------------- |
| `x-omniroute-feed-signature` | Resposta           | Assinatura Base64 Ed25519 dos bytes exatos do corpo, em cada feed assinado.              |
| `x-omniroute-feed-tier`      | Resposta           | Etiqueta de compatibilidade. Consulte [Níveis](#tiers-community-and-live).               |
| `x-omniroute-radar-schema`   | Pedido de catálogo | OmniRoute envia `2`. O host oficial serve o mesmo ficheiro de esquema v2 com ou sem ele. |

### Versões e cadência de publicação

O editor oficial deriva o catálogo `version` do minuto UTC de publicação. O formato é `YYYY.MM.DD.n`, em que `n` é 100 mais os minutos decorridos desde a meia-noite UTC. Um minuto posterior fornece uma versão superior, de modo a que cada publicação ultrapasse o [limite da versão](#version-floor) mesmo quando os dados do catálogo não foram alterados. O anfitrião oficial publica pelo menos uma vez por dia.

Após a adesão, OmniRoute verifica a idade das suas caches de hora em hora. Descarrega o catálogo, as ofertas legadas e a Intel novamente após 24 horas. As referências e promoções têm uma janela de seis horas.

### Campos de catálogo aditivos

`totals.rowSum`, `totals.socialGatedTokensPerMonth` e `priceReference` são adições opcionais ao catálogo. Se um deles falhar a validação, o cliente trata-o como ausente e ainda aceita o feed. `priceReference` é um objeto com dois números positivos, `yearlyUsd` e `lifetimeUsd`, e uma data `checkedAt` no formato `YYYY-MM-DD`.

### Fileiras com portões

O editor oficial disponibiliza uma linha de catálogo que lista `gates` a `budget.kind` de `rate_only`, que não traz alocação mensal. Quando a cota fechada é conhecida, a linha transporta-a separadamente em `gatedTokensPerMonth`, com um `gatedPoolId` opcional. OmniRoute utiliza este valor apenas quando a linha tem uma porta diferente de `new-accounts-only`.

---

## Camadas: `community` e `live`

O host estático publica um ficheiro assinado por feed. Cada cliente que consegue pesquisar um feed recebe o mesmo conteúdo. A camada é um rótulo de compatibilidade. O host envia `community` com o catálogo e referências, e `live` com promoções, ofertas legadas e Intel. O esquema do catálogo ainda aceita ambos os valores.

Com a aplicação de estrela ativa, um pedido para um feed com estrela necessita de uma passagem válida. Se o serviço rejeitar o pedido por falta de um passe válido, a sincronização poderá devolver `star_required` e manter a cache existente.

### Como OmniRoute lê o nível servido

A camada servida provém do cabeçalho de resposta `x-omniroute-feed-tier`. No host oficial, o corpo do catálogo assinado indica `live` e o cabeçalho indica `community`. OmniRoute confia no cabeçalho.

Para o catálogo e referências, `parseServedTierHeader()` aceita `community` ou `live`. Se o cabeçalho estiver em falta ou for inválido, o leitor de catálogo utilizará o campo `tier` do corpo assinado e o leitor de referências utilizará `community`. OmniRoute armazena em cache o valor resolvido e mostra-o no painel.

As promoções requerem `live` no cabeçalho e devolvem `wrong_tier` para qualquer outro valor. As ofertas legadas e a Intel não leem o cabeçalho. Armazenam `live` assim que aceitam o feed subscrito.

---

## Desbloqueio com estrela

O feed de `GET /health` comunica `starGate` com `mode` (`off` ou `enforce`) e
`enforceAfter` (um carimbo de data/hora ou `null`). O portão está atualmente
`off`. O acesso só muda quando o servidor do feed define `mode` como `enforce` e
qualquer carimbo de data/hora de `enforceAfter` já tiver sido atingido. Com
`enforceAfter` definido como `null`, a aplicação começa imediatamente.

Quando a aplicação começa, as atualizações do catálogo em tempo real, as
promoções, as ofertas e o Intel exigem uma estrela no
[repositório GitHub do OmniRoute](https://github.com/cheaper-inference/OmniRoute).
As páginas públicas, os totais e a metodologia do catálogo, as referências e o
estado do feed estão disponíveis sem uma estrela. O catálogo de lançamento
também continua disponível. O encaminhamento, `/v1/models` e `auto` utilizam o
catálogo de lançamento.

### Autorizar e verificar

1. Selecione **Desbloquear com GitHub** no painel Radar ou Free Tiers quando o
   cartão de desbloqueio aparecer. Num terminal, execute `omniroute radar star`.
2. Introduza o código apresentado em
   [github.com/login/device](https://github.com/login/device) e autorize o
   dispositivo. O fluxo de dispositivo do GitHub não solicita âmbitos OAuth.
3. O OmniRoute envia o token para o servidor do feed do Radar. O Radar verifica a
   sua estrela e devolve um passe assinado. O painel tenta novamente sincronizar
   quando a verificação é bem-sucedida e a sincronização está ativada. Se o Radar
   não encontrar a estrela, atribua uma estrela ao repositório e selecione
   **Verificar novamente** ou utilize `--recheck` para reutilizar o token
   armazenado.

O OmniRoute chama `POST https://github.com/login/device/code` para solicitar o
código e `POST https://github.com/login/oauth/access_token` para consultar o
token. O Radar processa a verificação da estrela do repositório no seu servidor
do feed. Durante a sincronização, o OmniRoute tenta renovar um passe quando este
está próximo de expirar ou depois de o feed comunicar que expirou.

### Armazenamento e remoção

O OmniRoute armazena o passe, o token do GitHub, o início de sessão e a validade
do passe na tabela SQLite local `radar_settings`. Encripta o passe e o token em
repouso quando `STORAGE_ENCRYPTION_KEY` está configurada. Sem essa chave,
armazena-os como texto simples. O servidor do feed não persiste o token nem o
passe.

Para remover a autorização, execute `omniroute radar star --forget` ou envie um
`DELETE /api/radar/star` autenticado para o painel. Ambos limpam o passe e o
token armazenados, juntamente com o início de sessão e a validade do passe.
Desativar a sincronização do Radar também os limpa.

### Opções da CLI

| Opção       | Comportamento                                                               |
| ----------- | --------------------------------------------------------------------------- |
| `--status`  | Mostrar o estado atual do desbloqueio.                                      |
| `--forget`  | Limpar a autorização local.                                                 |
| `--recheck` | Verificar novamente a estrela com o token armazenado.                       |
| `--json`    | Escrever o resultado como JSON. Enviar o pedido do dispositivo para stderr. |

Utilize uma de `--status`, `--forget` ou `--recheck` por invocação. `--json` pode
ser combinado com qualquer uma delas.

### Rotas locais do painel

Estas rotas exigem autenticação e uma flag `RADAR_ENABLED` ativada.

| Método   | Rota                      | Comportamento                                                           |
| -------- | ------------------------- | ----------------------------------------------------------------------- |
| `POST`   | `/api/radar/star/start`   | Iniciar a autorização do dispositivo e devolver o código do utilizador. |
| `POST`   | `/api/radar/star/poll`    | Consultar a autorização e verificar a estrela.                          |
| `POST`   | `/api/radar/star/recheck` | Verificar a estrela utilizando o token guardado.                        |
| `DELETE` | `/api/radar/star`         | Limpar a autorização guardada.                                          |

---

## Regras de intercalação do feed no momento da leitura

`applyFeed()` (`src/lib/radar/applyFeed.ts`) intercala o feed em cache **sobre** a
linha de base estática **no momento da leitura**, dentro de `getRadarCatalog()`. O
array de linha de base (`FREE_MODEL_BUDGETS`) nunca é alterado — um `MergedEntry[]` é
calculado de novo em cada chamada.

Quatro regras, por ordem de precedência:

1. **O feed nunca substitui uma substituição local.** Por campo: se o operador tiver
   personalizado um campo numa entrada (mapa `localOverrides`, indexado por
   `provider:modelId`), o valor do feed para esse campo específico é ignorado — vence
   o valor do operador.
2. **`enabled: false` desativa a entrada, com proveniência.** Uma entrada do feed que
   desative uma entrada define `enabled: false` e `disabledBy: "radar"` no resultado
   intercalado, para que a IU possa explicar _por que motivo_ uma entrada passou de
   disponível a desativada.
3. **Uma entrada adicionada pelo utilizador que não esteja presente no feed permanece
   intacta.** As entradas que só existam na linha de base (ou que tenham sido
   adicionadas localmente) e não tenham uma entrada correspondente são mantidas sem
   alterações.
4. **Uma entrada com tombstone nunca é ressuscitada.** Se o operador tiver eliminado
   explicitamente uma entrada (conjunto `tombstones`), o feed voltar a adicionar esse
   `provider:modelId` numa versão posterior não a repõe.

Os campos editáveis e os tombstones são persistidos em
`radar_local_model_state` (migração `153_radar_local_model_state.sql`). O adaptador
público da BD (`src/lib/db/radar.ts`) converte essas linhas no mapa `localOverrides` e
no conjunto `tombstones` utilizados por `applyFeed()`; em produção,
`getRadarCatalog()` carrega esse estado depois de passarem as validações da flag, da
cache e do esquema. Apenas `displayName` e `enabled` podem ser editados pelo
operador. A identidade do fornecedor/modelo, a proveniência do feed, a quota, as
capacidades, os Termos de Serviço e os dados de configuração não podem ser escritos
através desta superfície.

O dashboard disponibiliza quatro ações locais:

- **Editar** altera o nome de apresentação local e o estado de ativação.
- **Repor alterações locais** limpa ambos os campos editáveis sem alterar um tombstone.
- **Ocultar** cria um tombstone, pelo que as atualizações posteriores do feed não
  podem recriar a linha.
- **Restaurar** remove o tombstone; qualquer substituição guardada separadamente
  continua em vigor.

Um feed `enabled: false` continua a ser a exceção de segurança: prevalece sobre um
`enabled: true` local obsoleto, mantém a entrada intercalada desativada e regista
`disabledBy: "radar"`.

As publicações do catálogo utilizam `schemaVersion: 2`. `contextWindow` e cada um de
`tools`, `vision` e `thinking` são, de forma independente, `number | null` /
`boolean | null`: `null` significa desconhecido, enquanto `false` significa que uma
origem oficial do fornecedor, confirmada por D16, afirma explicitamente que a
capacidade está ausente. As flags internas de registo/especificação de modelos do
OmniRoute nunca são promovidas diretamente a factos do feed. O cliente continua a
aceitar instantâneos v1; como o construtor antigo utilizava `false` como marcador de
ausência, `false` em v1 é normalizado para desconhecido, enquanto `true` em v1
continua a ser factual. Versões de esquema desconhecidas falham de forma segura e a
última cache válida continua disponível. Cada modelo v2 com um contexto/capacidade
não nulo tem de incluir um `metadataEvidenceUrls[]` HTTPS sem credenciais; caso
contrário, a validação do esquema falha e a cache não é substituída. A tabela do
catálogo apresenta os três estados como `✓`, `✕` e `?`.

### Combinações guiadas e acesso MCP

Os valores `familyId` confirmados sobrevivem à intercalação no momento da leitura e
orientam o módulo puro `buildRadarComboSuggestions()`
(`src/lib/radar/comboSuggestions.ts`). Uma família só é sugerida quando pelo menos
dois fornecedores distintos têm ligações ativas e expõem o ID de modelo curado
exato. Modelos desativados, fornecedores inativos, IDs de modelo em falta, famílias
unitárias e correspondências ambíguas de alias/prefixo falham de forma segura. As
sugestões utilizam a estratégia `priority` existente, ordenando primeiro o maior
orçamento mensal recorrente; a IU cria-as apenas através de `POST /api/combos`.

A IU guiada está disponível em `/dashboard/radar/combos`. Lê apenas os endpoints
locais `GET /api/radar/catalog` e `GET /api/combos/builder/options`. Nunca desencadeia
uma sincronização do Radar, lê credenciais de fornecedores nem escreve diretamente na
base de dados de combinações.

Os clientes MCP podem ler a mesma projeção local com `omniroute_radar_catalog`
(`read:radar`). Os filtros opcionais `provider`, `familyId` e `enabledOnly` são
avaliados depois de uma única leitura local de `GET /api/radar/catalog`. O resultado
fechado inclui metadados do catálogo, além do fornecedor/modelo, nome de apresentação,
`familyId`, quota, capacidades, estado de ativação, origem e `disabledBy`; URLs de
configuração, passos, ligações, endereços de e-mail, chaves e dados de referência
nunca são devolvidos. Esta ferramenta é apenas de leitura e nunca invoca
`/api/radar/sync`.
Quando o feed em cache é anterior ao catálogo instalado, `meta.olderThanRelease` é
`true` e a ferramenta devolve os modelos do catálogo instalado com as substituições
locais e os tombstones aplicados.

### Marcadores de proveniência

Cada entrada intercalada inclui um campo `origin` que a IU apresenta como um selo:

- `"baseline"` — inalterada desde o catálogo de versões estático.
- `"radar"` — um ou mais campos foram atualizados pelo feed.
- `"local"` — o operador tem pelo menos uma substituição local nesta entrada (as
  substituições locais prevalecem sempre sobre o feed de acordo com a regra 1,
  independentemente do que o feed indicar).

## Superfícies locais — nunca um proxy de feeds

As famílias de rotas locais do Radar abaixo suportam a IU em `src/app/api/radar/`:

| Rota                                  | Método | Objetivo                                                                                                                                    |
| ------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `/api/radar/catalog`                  | GET    | Devolve o catálogo combinado (`getRadarCatalog()`) a partir da cache local.                                                                 |
| `/api/radar/sync`                     | POST   | Aciona `syncRadar()` no lado do servidor; devolve o estado resultante.                                                                      |
| `/api/radar/settings`                 | GET    | Devolve `{ optIn }`.                                                                                                                        |
| `/api/radar/settings`                 | POST   | Define a aceitação a partir de `{ optIn: boolean }`.                                                                                        |
| `/api/radar/referrals`                | GET    | Devolve `{ fixed, campaigns, tier }` a partir da cache local — consulte [Ligações de referência](#referral-links-free-credits) abaixo.      |
| `/api/radar/promotions`               | GET    | Devolve `{ promotions, meta }` a partir da cache local de promoções.                                                                        |
| `/api/radar/promotions/sync`          | POST   | Executa `syncRadarPromotions()` no lado do servidor quando existe aceitação.                                                                |
| `/api/radar/promotions/{id}/feedback` | POST   | Envia um voto anónimo `works` ou `ended` quando existe aceitação da sincronização do Radar.                                                 |
| `/api/radar/offers`                   | GET    | Devolve as entradas ativas da cache de ofertas legada.                                                                                      |
| `/api/radar/offers/sync`              | POST   | Executa `syncRadarOffers()` no lado do servidor quando existe aceitação.                                                                    |
| `/api/radar/intel`                    | GET    | Devolve o Intel local verificado e os respetivos metadados da cache.                                                                        |
| `/api/radar/intel/sync`               | POST   | Aciona `syncRadarIntel()` no lado do servidor quando existe aceitação.                                                                      |
| `/api/radar/status`                   | GET    | Devolve o estado local, só de leitura, das definições/cache do catálogo, referências, ofertas e Intel, sem segredos.                        |
| `/api/radar/sync-all`                 | POST   | Executa a sincronização no lado do servidor do catálogo, referências, ofertas legadas, promoções e Intel. Devolve um estado para cada feed. |
| `/api/radar/local-model-state`        | GET    | Lista substituições persistidas e marcadores de eliminação para os controlos de edição/restauro.                                            |
| `/api/radar/local-model-state`        | PATCH  | Define ou limpa os campos de substituição validados `displayName`/`enabled`.                                                                |
| `/api/radar/local-model-state`        | PUT    | Cria ou remove um marcador de eliminação com `{ provider, modelId, tombstoned }`.                                                           |
| `/api/radar/local-model-state`        | DELETE | Limpa os campos de substituição editáveis, preservando qualquer marcador de eliminação.                                                     |

O navegador comunica com o servidor OmniRoute local. As transferências dos feeds são executadas no lado do servidor em
`src/lib/radar/sync.ts`, `referralsSync.ts`, `offersSync.ts`, `promotionsSync.ts` e
`intelSync.ts`.

Todos os endpoints do Radar devolvem `404` quando `RADAR_ENABLED` está desativado (consulte
[Indicador](#flag-radar_enabled-default-off) acima) e encaminham as respostas de erro através de
`buildErrorBody()`/`sanitizeErrorMessage()`, de acordo com a regra de sanitização de erros aplicável a todo o repositório
(`docs/security/ERROR_SANITIZATION.md`).

### Autenticação

Todos os endpoints do Radar requerem autenticação através de `isAuthenticated()`
(`src/shared/utils/apiAuth.ts`) — um cookie de sessão do dashboard ou uma chave de API com âmbito de gestão, o mesmo mecanismo que protege o resto de `/api/settings/*`. A verificação de `404` quando o indicador está desativado é sempre executada **antes** da verificação de autenticação, pelo que uma instalação com `RADAR_ENABLED`
desativado permanece byte a byte idêntica (sem pedido de autenticação apenas para saber que a superfície não existe);
quando o indicador está ativado, um pedido não autenticado recebe `401` antes de qualquer leitura ou escrita na base de dados.

`GET /api/free-tier/summary` disponibiliza o catálogo do nível gratuito utilizado pelo dashboard.
Uma sobreposição atual do Radar está disponível para todos os chamadores. O catálogo da versão serve de alternativa
quando não está disponível uma sobreposição atual.
Os totais existentes e `perModel` respeitam `?excludeTosAvoid=1`. A utilização da instância
e os tokens restantes só estão disponíveis com autenticação.

- `source` fornece o `kind` (`release` ou `radar`) do catálogo, `version`,
  `generatedAt` e `servedAt` em UTC. Para uma versão, `version` é `null` e
  `generatedAt` é a data de curadoria do catálogo da versão.
- `realTokens` contabiliza os tokens recorrentes elegíveis, contando cada quota partilhada uma vez,
  excluindo as entradas `avoid` dos Termos de Serviço. `socialGatedTokens` indica o total separado
  protegido por barreiras sociais. Ambos utilizam o catálogo servido e aplicam as regras públicas
  dos números principais, independentemente do filtro da consulta.
- `rowSum` contém o método `row-sum-v1`, `liveTokens`, `retiredTokens`,
  `totalTokens` e `retiredShare`. Soma as quotas recorrentes linha a linha, incluindo ofertas
  elegíveis terminadas. `rowSumSource` identifica o feed ou o cálculo da versão.
  Um método de feed em falta ou não suportado utiliza o cálculo da versão. Os clientes
  só devem apresentar a soma das linhas juntamente com `realTokens` quando `rowSumSource`
  corresponder a `source.kind`.
- `priceReference` é `{ yearlyUsd, lifetimeUsd, checkedAt }` quando o feed Radar servido
  inclui uma referência válida. Caso contrário, é `null`. `checkedAt` utiliza
  `YYYY-MM-DD`.
- Cada linha `perModel` inclui `inRelease` para indicar a pertença ao catálogo de modelos gratuitos
  distribuído e `routable` para indicar a pertença do fornecedor ao registo local.
- `activePromotions` apresenta `{ tokens, count, nextExpiry, asOf }` a partir da cache local
  de promoções. É `null` quando o Radar está desativado ou a cache não está disponível.
  As regras de elegibilidade estão listadas em [Promoções](#promotions).

### Como enviar uma indicação de promoção

Utilize o [formulário de indicações de promoções do Radar no GitHub](https://github.com/cheaper-inference/OmniRoute/issues/new?template=promotion_lead.yml)
para nos informar sobre uma oferta de um fornecedor. Introduza o nome do fornecedor, a ligação para a oferta
no próprio site e o que a oferta inclui. Se o fornecedor não tiver uma página da oferta, indique a página inicial
e explique, nos detalhes, onde viu a oferta.

Adicione a data de fim, se a souber, o local onde viu a oferta e uma ligação para uma fonte separada, caso
tenha uma. Preencha ambas as confirmações. A caixa de verificação da recompensa é opcional.
Os campos da ligação de referência e dos termos do programa de referência são ambos opcionais e públicos.

Uma pessoa verifica cada indicação antes de qualquer oferta ser publicada.

### Política do clube de ofertas

1. Uma publicação é uma indicação, não uma prova. Verificamos todas as ofertas antes de as adicionar à lista. Se a encontrarmos no próprio site do fornecedor, recebe um distintivo "Verificada" e a data em que a verificámos. Se não a conseguirmos encontrar aí, ainda pode ser adicionada à lista, assinalada como não verificada.
2. O que é incluído: créditos de adesão, créditos recorrentes, promoções com duração limitada, modelos gratuitos durante um período limitado, bónus do programa oficial de referências de um fornecedor e ofertas que negociámos nós próprios.
3. O que nunca é incluído: códigos de terceiros, chaves partilhadas, ligações encurtadas, ligações fora do domínio do fornecedor, truques para utilizar várias contas, lacunas na faturação, ofertas para "ligar a sua carteira" e tudo o que necessite de software de terceiros. Apenas ofertas reais. Sem truques.
4. Algumas ligações são ligações de referência. A maioria é nossa. Se sugerir uma oferta que aprovemos e enviar a sua própria ligação de referência com ela, apresentaremos a sua ligação nessa oferta durante 7 dias, desde que os termos do programa permitam a publicação pública. Depois disso, a oferta volta à nossa ligação ou à página oficial. Todas as ligações de referência apresentam "Ligação de referência" junto ao botão, com a ligação oficial ao lado. Só listamos programas de referência cujos termos permitam a publicação pública.
5. As promoções não alteram os nossos números de tokens gratuitos. Enquanto uma promoção estiver ativa, aparece como um extra identificado acima do número oficial e desaparece quando a promoção termina. Só as promoções que o fornecedor indique em tokens contam para esse extra. Os créditos em dólares permanecem em dólares.
6. Os bots apenas encontram ofertas. Uma pessoa aprova cada uma, uma de cada vez. Um bot só remove uma oferta quando esta expira ou quando a página que verificámos está indisponível duas vezes consecutivas.
7. Por predefinição, não guardamos o nome, identificador ou texto da pessoa que enviou uma indicação. Quer uma recompensa? Assinale a caixa no formulário de indicações, adicione a sua ligação de referência ou faça ambas as coisas. A primeira pessoa a enviar uma oferta que se revele válida recebe uma recompensa assim que a oferta for publicada. Uma ligação de referência que enviar permanece na oferta durante 7 dias (consulte o ponto 4), e o que quer que o programa pague pelas adesões realizadas através dela reverte para si. Ambos os campos de referência são públicos, tal como o resto da issue.
8. Qualquer pessoa pode marcar uma oferta como "Funciona" ou "Terminada". As contagens aparecem no cartão e recomeçam de cada vez que voltamos a verificar a oferta. Três ou mais votos "Terminada", em número superior aos votos "Funciona", fazem com que a oferta passe para o início das nossas verificações e acrescentam uma nota "Estamos a verificar". Os votos nunca removem uma oferta. Não guardamos a identidade de quem votou. Cada voto guarda apenas um ID baralhado, e o limite antiabuso mantém uma forma baralhada do seu endereço IP durante 10 minutos.

## Promoções

Abra **Promoções** no Radar para ver ofertas do feed assinado
`GET /v1/promotions/latest`. A página do dashboard é `/dashboard/radar/offers`. Oculta
as entradas quando estas atingem a hora de fim e mostra as datas de início e de fim
quando o feed as fornece.

Cada cartão apresenta as condições, incluindo requisitos como um cartão ou número de
telefone obrigatório. As ofertas disponíveis apenas dentro da ferramenta de um
fornecedor apresentam o distintivo **Apenas dentro da ferramenta**. Os cartões mostram
**Verificado na página do fornecedor** ou **Não verificado**, com base em `verified`.
A data da verificação aparece separadamente depois de **Verificado na página do
fornecedor em** ou **Verificado manualmente em**, consoante o método de verificação.
Os créditos indicados em dólares são apresentados em dólares.
Quando um cartão tem um link de referência, **Link de referência** aparece junto de
**Inscrever-se**. O link **Página oficial (sem referência)** aparece junto a estes.

O navegador lê `GET /api/radar/promotions` para carregar a cache local. Pode solicitar
uma atualização através de `POST /api/radar/promotions/sync`. `syncRadarPromotions()`
transfere o feed após a adesão e verifica a assinatura antes de analisar e colocar em
cache o payload. O agendador horário atualiza a cache de promoções quando esta tem,
pelo menos, seis horas. Uma versão igual do feed atualiza a hora da obtenção. Uma
atualização falhada mantém a cache disponível.

`GET /api/free-tier/summary` contabiliza as promoções ativas separadamente em
`activePromotions`. Uma oferta é elegível se já tiver começado, tiver uma data de fim
futura, fornecer tokens de API e não tiver requisitos. A soma aceita quantidades de
tokens diárias, mensais e únicas. As quantidades diárias usam 30 dias. Para cada
fornecedor, a soma considera a maior quantidade elegível. Ambos os estados de
verificação podem ser elegíveis. O valor recorrente, `rowSum` e
`socialGatedTokens` são calculados a partir do catálogo de escalão gratuito.

## Intel do Radar, distintivo de apoiante e CLI

Intel é um artefacto assinado em `GET /v1/intel/latest`. O `RadarIntelFeedSchema` fechado aceita
apenas classificações ELO pertencentes ao Radar, derivadas pelo curador privado a partir de comparações confirmadas, e
diferenças factuais de idade/contagem do catálogo, derivadas de instantâneos assinados do catálogo. A metodologia é fixa,
com uma classificação inicial de 1000 e K=32. Uma classificação vazia é válida quando nenhuma comparação foi confirmada;
o cliente nunca cria uma.

`syncRadarIntel()` transfere o feed público após a adesão e verifica os bytes exatos da
resposta com Ed25519 antes da validação do esquema. Uma versão mais recente substitui o
instantâneo local e uma versão igual atualiza apenas a respetiva hora de obtenção. Um
`404` upstream devolve `{ status: "unpublished" }` e limpa a cache do Intel. Outros erros HTTP
preservam a cache. A página principal do Radar apresenta a ligação para o Intel quando o estado local
indica a existência de uma cache disponível. Abrir `/dashboard/radar/intel` diretamente apresenta o
estado vazio quando não existe nenhum instantâneo disponível.

O distintivo `radar-supporter` reconhece os primeiros apoiantes do Radar. Os prémios existentes
continuam registados. A sincronização do Radar deixou de atribuir o distintivo.

A CLI disponibiliza `omniroute radar status` e `omniroute radar sync`. Ambos comunicam com a API local do OmniRoute. `status` lê `GET /api/radar/status`. `sync` envia um único `POST /api/radar/sync-all` e apresenta o resultado de cada feed.

---

## Ligações de referência (créditos gratuitos)

O Radar sincroniza ligações de referência a partir do feed autónomo `GET /v1/referrals/latest`, segundo o seu próprio agendamento. O feed está aberto sem uma estrela no GitHub.

```ts
// Corpo da resposta de GET /v1/referrals/latest (assinado com Ed25519, a mesma
// chave fixada que o feed de catálogo):
{
  feed: "omniroute-radar-referrals",
  schemaVersion: 1,
  generatedAt: string,           // ISO — determinístico: max(updatedAt) em todas as
                                  // ligações de referência, pelo que dois pedidos
                                  // idênticos produzem exatamente os mesmos bytes
                                  // assinados/a mesma assinatura
  referrals: {
    fixed: RadarReferralWithDisclosure[],
    campaigns: RadarReferralWithDisclosure[],
  },
}
// RadarReferralWithDisclosure estende RadarReferral com campos de divulgação opcionais.
```

O corpo não contém nenhum campo `tier`. O cabeçalho de resposta `x-omniroute-feed-tier` é
a origem do nível servido
(`referralsSync.ts::syncRadarReferrals`); a ausência de um cabeçalho não reconhecido degrada para
`"community"`, a suposição com menos privilégios. `RadarReferralsFeedSchema`
(`src/lib/radar/referralsFeedSchema.ts`) valida todo o corpo. Ambas as listas usam
`RadarReferralWithDisclosureSchema`, que estende `RadarReferralSchema` com os campos opcionais
`officialUrl`, `userBenefit`, `projectBenefit` e `termsUrl`. O analisador ignora um
campo opcional malformado e mantém o restante da entrada. Cada URL de referência tem de usar HTTPS.

O campo `referrals` ANTIGO, incorporado no catálogo, em `RadarFeedSchema` (`feedSchema.ts`)
é mantido para compatibilidade retroativa com feeds de catálogo já colocados em cache, mas
`getRadarReferrals()` já não o lê — consulte [Accessor](#accessor) abaixo.

### Sincronização

`syncRadarReferrals()` (`src/lib/radar/referralsSync.ts`) é o ÚNICO módulo que
acede à rede para obter referências, replicando exatamente o contrato de `syncRadar()`: opção
desativada → `disabled`; não participação falsa → `opt_out`; descarrega
`${RADAR_FEED_URL}/v1/referrals/latest`
(as mesmas substituições de `RADAR_FEED_URL`/`RADAR_FEED_PUBKEY` para forks que no catálogo),
verifica a assinatura Ed25519 sobre os bytes exatos da resposta (`verifyFeedBytes`), valida contra
`RadarReferralsFeedSchema` e coloca em cache na tabela
`radar_referrals_cache` (migração `142_radar_referrals_cache.sql`) — uma tabela totalmente
separada da `radar_feed_cache` do catálogo. Um limite de resposta de 10 MB e um limite inferior
de `generatedAt` rejeitam um feed recebido que seja mais antigo do que o que está em cache,
protegendo contra a repetição de um artefacto assinado mais antigo. Um carimbo de data/hora igual
é aceite: o servidor atribui intencionalmente o mesmo `generatedAt` determinístico às variantes
de referências da comunidade e em tempo real, pelo que o payload assinado e o nível servido
podem mudar sem que o conjunto de ligações subjacente mude. Nunca lança exceções — devolve
sempre um objeto de estado; os erros nunca incluem um rastreio de pilha
em `reason`.

Dois acionadores mantêm a cache de referências atualizada, ambos independentes da cadência
de 24 h do próprio catálogo:

- **Sincronização na leitura** — após a participação, `GET /api/radar/referrals` chama `syncRadarReferrals()`
  inline sempre que a cache esteja em falta ou tenha pelo menos `REFERRALS_STALE_MS` de idade (6 h,
  `shouldSyncReferralsOnRead()`), antes de servir a resposta. É isto que mantém as ligações fixas
  "sempre atualizadas" para o carregamento seguinte do dashboard, sem esperar por qualquer
  temporizador em segundo plano.
- **Sincronização lateral pelo agendador** — `radarSchedulerTick()` (`scheduler.ts`) avalia
  independentemente a desatualização das referências no mesmo ciclo horário usado para o catálogo,
  chamando `syncRadarReferrals()` quando devido. Isto é executado independentemente de o próprio
  catálogo estar devido nesse ciclo e nunca afeta a forma de `RadarTickResult` (apenas um efeito
  secundário de melhor esforço, ignorado em caso de erro).

### Acessor

`src/lib/radar/index.ts` exporta dois acessores só de leitura. Devolvem resultados vazios
quando a opção está desativada, a sincronização não tem consentimento ou a cache está em falta
ou é inválida.

- `getRadarReferrals()` lê ligações fixas e campanhas de `radar_referrals_cache`
  e valida-as com `RadarReferralsFeedSchema`. `filterLiveCampaigns()` mantém as campanhas
  sem data de fim e aquelas cujo `validUntil` esteja no futuro. Uma campanha desaparece da
  resposta no momento do seu fim.
- `getDefaultReferralFor(provider)` → a referência `fixed` com `isDefault: true` para
  esse fornecedor, ou `null`. Apenas procura em `fixed` — uma campanha nunca é usada como
  ligação "predefinida" de um fornecedor.

A regra efetiva sobre "qual é a referência predefinida de um fornecedor" reside em
`findDefaultReferral()` (`src/lib/radar/referrals.ts`), uma pequena função pura **sem
importação de DB** — é seguro importá-la para um componente `"use client"`. `getRadarReferrals`/
`getDefaultReferralFor` (em `index.ts`) importam `@/lib/db/radar` e, por isso, permanecem
apenas no servidor; o dashboard de fornecedores importa diretamente `referrals.ts` em vez de
`index.ts` (ver abaixo) para evitar incluir `better-sqlite3` no navegador.

### `GET /api/radar/referrals`

Segue exatamente a mesma ordem de validação que todas as outras rotas do Radar: `RADAR_ENABLED` desativado →
`404` (verificado primeiro, inércia byte a byte idêntica); não autenticado → `401`; caso contrário,
aciona uma sincronização na leitura (ver acima) quando estiver desatualizada e devolve `200` com
`{ fixed, campaigns, tier }` — `tier` vem diretamente da linha da cache (possivelmente acabada
de atualizar) e é meramente informativo. Nunca faz proxy direto do servidor do feed — o próprio
código-fonte da rota não contém uma chamada `fetch(`; a rede só é utilizada dentro de
`syncRadarReferrals()`, segundo o mesmo princípio de cache local apenas que `/api/radar/catalog`.

### Interface do dashboard — separador "Créditos gratuitos" em `/dashboard/radar`

Reutiliza a página Radar existente (`src/app/(dashboard)/dashboard/radar/page.tsx`) como um
segundo separador, em vez de uma nova rota — uma superfície menor de routing/i18n para uma
funcionalidade que é uma variação dos dados que a página já obtém. Depois de participar, a barra de separadores disponibiliza
**Catálogo** (tabela existente) e **Créditos gratuitos**:

- Os cartões cujo `requiredAction` começa por `Referral link · Prefer no referral?` apresentam
  **Referral link** junto a **Sign up**, com **Official page (no referral)** ao lado.
  A ligação oficial é a ação principal quando `userBenefit` está ausente ou é `null`. Os termos
  do programa têm a sua própria ligação, quando disponível.
- Os cartões cuja ação começa por `No referral ·` apresentam apenas a ligação oficial. Os cartões
  legados apresentam as instruções existentes e uma ligação **Claim credits**.
- As campanhas apresentam a data de fim, quando disponível. As ligações abrem num novo separador
  com `noopener noreferrer`.

### Cabeçalho do fornecedor

O nome do fornecedor liga para o site oficial. Quando existe uma referência,
`ReferralDisclosure` apresenta **Referral link** junto a **Sign up**. A página oficial é
a ação principal. Os termos do programa têm a sua própria ligação, quando disponível.

`ProviderDetailPageClient` lê a lista fixa de `GET /api/radar/referrals`.
Uma entrada do Radar fornece as ligações do cabeçalho quando o seu tipo é `fixo`,
`isDefault` é `true`, `referralDisclosureOf(requiredAction)` devolve `"referral"` e
`officialUrl` está presente. O respetivo URL oficial e a referência têm precedência sobre
as ligações do catálogo.

Se nenhuma entrada do Radar for elegível, `resolveProviderHeaderLinks()` utiliza o
`website` do catálogo e a `referral` opcional. Isto abrange um Radar desativado, uma
sincronização sem consentimento, uma cache vazia e um fornecedor sem referência predefinida.
As ligações de patrocinadores legados utilizam o URL do catálogo.

`ProviderSchema` valida o campo opcional `referral` nas constantes dos fornecedores:

- `url` é o URL HTTPS da referência.
- `userBenefitKey` é uma chave nas mensagens da interface de utilizador em inglês ou `null`.
- `termsUrl` é o URL HTTPS obrigatório dos termos do programa.

## Como auto-hospedar um feed

Um fork ou auto-hoster que pretenda controlo total sobre o catálogo pode publicar o seu próprio feed sem mexer no código do cliente. Qualquer host estático que defina cabeçalhos de resposta por caminho pode atendê-lo.

1. Construa um catálogo JSON que satisfaça `RadarFeedSchema` (`src/lib/radar/feedSchema.ts`) com `schemaVersion: 2`. Dê a cada novo instantâneo um `version` maior que o anterior. Consulte [Versão floor](#version-floor).
2. Assine os bytes exatos do ficheiro com um par de chaves Ed25519. Sirva o ficheiro em `GET /v1/catalog/latest` com a assinatura base64 no cabeçalho de resposta `x-omniroute-feed-signature`. Publique o ficheiro e a sua assinatura em conjunto, porque OmniRoute rejeita um corpo que não corresponda à sua assinatura. Defina `x-omniroute-feed-tier` como `community` também. Sem este cabeçalho, OmniRoute utiliza o campo `tier` do corpo assinado. OmniRoute envia `x-omniroute-radar-schema: 2` com o pedido de catálogo e um host estático pode ignorá-lo.
3. Defina `RADAR_FEED_URL` para a nova base URL e `RADAR_FEED_PUBKEY` para a chave pública correspondente (base64-DER SPKI ou PEM) — consulte a [referência env var](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting).
4. Com os ecrãs de radar ativados, faça login via `POST /api/radar/settings` (`{ optIn: true }`).

Não é necessária qualquer outra alteração de código — `verifyFeedBytes()` seleciona a substituição automaticamente (`getFeedPublicKeys()` em `src/lib/radar/pinnedKeys.ts`) e a comparação de versões, a validação de esquema e as regras de fusão aplicam-se de forma idêntica a um feed auto-hospedado.

Os links de referência (ver [Links de referência (créditos gratuitos)](#referral-links-free-credits) acima) são um artefacto separado e opcional: um fork que serve apenas `/v1/catalog/latest` ainda funciona totalmente — `syncRadarReferrals()` degrada para `{ status: "error" }` num `404` de `/v1/referrals/latest` e a cache simplesmente permanece vazia, pelo que `GET /api/radar/referrals` continua a devolver `{ fixed: [], campaigns: [], tier: null }` em vez de falhar no resto da página. Para também oferecer ligações de referência, sirva `GET /v1/referrals/latest` satisfazendo `RadarReferralsFeedSchema` (`src/lib/radar/referralsFeedSchema.ts`) e subscreva-o com o mesmo par de chaves Ed25519 do feed do catálogo.

As promoções utilizam o artefacto `GET /v1/promotions/latest` opcional. Sirva a forma aceite por `parseRadarPromotionsFeed()` em `src/lib/radar/promotionsSchema.ts`. Defina o cabeçalho de resposta `x-omniroute-feed-tier` como `live` e assine os bytes exatos com a mesma chave.

A Intel é opcional da mesma forma. Um hoster próprio pode servir `GET /v1/intel/latest` utilizando `RadarIntelFeedSchema` (`src/lib/radar/intelFeedSchema.ts`) e assinar os bytes exactos com a chave Ed25519 partilhada. Um `404` deste endpoint limpa a cache local da Intel.

---

## Documentação relacionada

- [`docs/security/ERROR_SANITIZATION.md`](../security/ERROR_SANITIZATION.md) — o padrão de resposta a erros seguido pelas rotas `/api/radar/*`.
- [`docs/reference/ENVIRONMENT.md`](../reference/ENVIRONMENT.md#27-radar-feed-self-hosting) — referência de `RADAR_FEED_URL` / `RADAR_FEED_PUBKEY`.
