# ACP registry and registered CLI launchers (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

O OmniRoute separa a **deteção de CLIs**, o **Agent Client Protocol nativo** e os
**adaptadores stdio legados**. Encontrar um binário instalado não comprova a sua
autenticação, compatibilidade com o modelo ou capacidade para processar um prompt.

O painel utiliza `GET /api/acp/agents` e `POST /api/acp/agents` para o inventário
e o registo de agentes personalizados. Estas são rotas de gestão exclusivamente
locais, não uma API pública para iniciar processos ou submeter prompts. O
`AcpManager` interno não se torna automaticamente num fallback de fornecedor HTTP.

## Contratos registados

`config/cli-tools-manifest.json` é a fonte da verdade para os binários de arranque, argumentos e modos de back-end integrados. O registo deriva as suas definições desse manifesto. A deteção é armazenada em cache durante 60 segundos.

- `acp`: o contrato Gemini lança `gemini --acp`. A entrada separada Antigravity CLI (`agy`) investiga `agy --version` e inicia `agy acp`. Ambos utilizam ACP JSON-RPC delimitado por nova linha através do TypeScript SDK oficial.
- `stdio-adapter`: outros contratos registados mantêm o adaptador legado de entrada de nova linha e saída padrão. Um período de paragem de saída de dois segundos termina a sua resposta. Este adaptador faz** não** certificar o suporte nativo ACP para aqueles CLIs.

Consulte a documentação oficial de lançamento do [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) e [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). O cliente utiliza o [ACP SDK oficial](https://github.com/agentclientprotocol/typescript-sdk) para arranque, criação de sessão, pedidos de prompt, notificações e cancelamento.

As definições de agente personalizado permanecem contratos de lançamento controlados pelo administrador. O registo de um binário e argumentos concede privilégios de execução local ao utilizador do servidor; o registo não é uma sandbox. As investigações de versão apenas aceitam o executável registado e um sinalizador de versão reconhecido.

## Lançamento interno API

```typescript
import { acpManager } from "@/lib/acp";

const session = acpManager.spawn("gemini", {
  cwd: process.cwd(),
  // Pass only the provider variables deliberately assigned to this agent.
  env: {
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  },
});

try {
  const response = await acpManager.sendPrompt(session.id, "Explain this project", 120_000);
  // Consume response in the calling application.
} finally {
  acpManager.kill(session.id);
}
```

`spawn(agentId, options)` resolve o executável e os argumentos da definição registada e aceita `cwd` e `env` como opções de inicialização. O código da aplicação fidedigna pode passar um terceiro argumento separado com `httpMcpServers` e um callback de atualização da ferramenta para uma sessão nativa. A concessão padrão está vazia. O agente deve anunciar o suporte HTTP MCP antes de receber qualquer descritor de servidor em `session/new`. O gestor captura a concessão no arranque e utiliza os mesmos valores para a criação da sessão. O lançamento do Antigravity utiliza `--process-per-session` para tal concessão.

O filho herda o mesmo sistema operativo, terminal, localidade e lista de permissões de certificados que os inicializadores CLI. Os segredos Server/provider não são copiados do ambiente pai. As credenciais necessárias para o CLI escolhido devem ser passadas explicitamente ou fornecidas através da autenticação local do próprio CLI. A criança ainda possui as permissões do sistema de ficheiros do utilizador local e pode ler a sua própria configuração.

## Ciclo de vida nativo e limites

1. Gere o binário registado, inicie ACP e crie uma sessão com raiz no diretório de trabalho selecionado. A inicialização tem um limite de dez segundos.
2. Envie um aviso e recolha notificações de texto apenas para essa sessão. `sendPromptResult` devolve o texto capturado e o motivo reportado na resposta nativa do prompt RPC. `sendPrompt` devolve texto para qualquer back-end.
3. Utilize um prazo imediato, incluindo qualquer arranque inacabado; o predefinido é 120 segundos. Os pedidos simultâneos no mesmo processo são rejeitados.
4. No tempo limite nativo, tente `session/cancel` e termine o processo. Uma janela limitada de 100 ms permite que a notificação seja libertada antes do fecho.
5. Feche o estado de transporte e remova a sessão quando a inicialização falhar, a ligação for fechada, o processo for terminado ou o chamador o terminar.

Os pedidos de permissão de ferramenta são negados. Nenhum sistema de ficheiros ou recursos de cliente de terminal são anunciados. Estas restrições não colocam em sandbox o próprio binário filho nem substituem as próprias definições de autorização de CLI.

Tanto o texto nativo como stdout/stderr legado retêm um máximo de 1 MiB de caracteres, mantendo a saída mais recente com um aviso de truncamento. Um wire frame nativo individual está limitado a 2 MiB de bytes antes da análise SDK. Os buffers são repostos por prompt.

`kill(sessionId)` envia SIGTERM e SIGKILL após cinco segundos, se o processo não tiver sido terminado. Os tempos limite de prompt legados libertam os ouvintes e os temporizadores, mas deixam a sessão disponível para outro prompt; os chamadores continuam responsáveis pelo `kill()` ou `killAll()` quando terminar.

## Eventos e inspeção

O gestor emite `stdout`, `stderr` e `exit`, cada um com `sessionId`. `sessionError` reporta um erro de transporte higienizado. O evento `error` de compatibilidade é emitido apenas quando existe um subscritor, pelo que um binário em falta não pode causar um erro EventEmitter não tratado.

O retorno de chamada de atualização da ferramenta opcional observa as notificações `tool_call` e `tool_call_update` para o turno atual da sessão de origem. Cada atualização carrega a chamada de ferramenta ID e pode incluir dados de resultado ou erro. O trabalhador realiza a chamada da ferramenta e recebe o seu resultado diretamente. Trate todas as cargas observadas como dados não fiáveis.

- `getSession(sessionId)` devolve uma sessão gerida ou `undefined`.
- `getActiveSessions()` exclui sessões interrompidas ou interrompidas.
- `sendInput(sessionId, input)` está apenas disponível para um adaptador legado ativo; ACP nativo rejeita a entrada em bruto para proteger o seu fluxo JSON-RPC.
- `killAll()` termina todas as sessões geridas por essa instância.

## Limites de validação

Fixtures determinísticas abrangem o handshake nativo, a saída de texto, as
permissões recusadas, o cancelamento, os prompts simultâneos, a falha de
inicialização, a saída do processo, os limites de saída e o isolamento de
segredos. As regressões existentes relativas a buffers/listeners legados
continuam abrangidas. Estes testes não demonstram um início de sessão real no
Gemini nem uma inferência bem-sucedida do fornecedor; para tal, é necessário um
teste de fumo com autorização separada no ambiente de destino.

## Documentação relacionada

- [Protocolos de agentes](./AGENT_PROTOCOLS_GUIDE.md)
- [Contratos de arranque de CLIs](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Ferramentas de CLI](../reference/CLI-TOOLS.md)
- [Servidor A2A](./A2A-SERVER.md)
- [Agentes na cloud](./CLOUD_AGENT.md)
