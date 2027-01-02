# ACP registry and registered CLI launchers (Português (Brasil))

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

O OmniRoute separa a **descoberta de CLIs**, o **Agent Client Protocol nativo** e os
**adaptadores stdio legados**. Encontrar um binário instalado não comprova sua
autenticação, compatibilidade de modelo ou prontidão para processar um prompt.

O painel usa `GET /api/acp/agents` e `POST /api/acp/agents` para inventário
e registro de agentes personalizados. Essas são rotas de gerenciamento apenas
locais, não uma API pública para iniciar processos ou enviar prompts. O
`AcpManager` interno não se torna automaticamente um fallback de provedor HTTP.

## Contratos registrados

`config/cli-tools-manifest.json` é a fonte da verdade para binários de inicialização, argumentos e modos de back-end integrados. O registro deriva suas definições desse manifesto. A detecção é armazenada em cache por 60 segundos.

- `acp`: o contrato Gemini lança `gemini --acp`. A entrada separada Antigravity CLI (`agy`) investiga `agy --version` e inicia `agy acp`. Ambos usam ACP JSON-RPC delimitado por nova linha por meio do TypeScript SDK oficial.
- `stdio-adapter`: outros contratos registrados mantêm o adaptador legado de entrada de nova linha e saída padrão. Um período ocioso de saída de dois segundos encerra sua resposta. Este adaptador faz** não** certificar o suporte nativo ACP para aqueles CLIs.

Consulte a documentação oficial de lançamento do [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) e [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). O cliente usa o [ACP SDK oficial](https://github.com/agentclientprotocol/typescript-sdk) para inicialização, criação de sessão, solicitações de prompt, notificações e cancelamento.

As definições de agente personalizado permanecem contratos de lançamento controlados pelo administrador. Registrar um binário e argumentos concede privilégios de execução local ao usuário do servidor; o registro não é uma sandbox. As investigações de versão aceitam apenas o executável registrado e um sinalizador de versão reconhecido.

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

`spawn(agentId, options)` resolve o executável e os argumentos da definição registrada e aceita `cwd` e `env` como opções de inicialização. O código do aplicativo confiável pode passar um terceiro argumento separado com `httpMcpServers` e um retorno de chamada de atualização de ferramenta para uma sessão nativa. A concessão padrão está vazia. O agente deve anunciar o suporte HTTP MCP antes de receber qualquer descritor de servidor em `session/new`. O gerenciador captura a concessão na inicialização e usa os mesmos valores para criação da sessão. O lançamento do Antigravity usa `--process-per-session` para tal concessão.

O filho herda o mesmo sistema operacional, terminal, localidade e lista de permissões de certificados que os inicializadores CLI. Os segredos Server/provider não são copiados do ambiente pai. As credenciais necessárias para o CLI escolhido devem ser passadas explicitamente ou fornecidas por meio da própria autenticação local do CLI. A criança ainda possui as permissões do sistema de arquivos do usuário local e pode ler sua própria configuração.

## Ciclo de vida nativo e limites

1. Gere o binário registrado, inicialize ACP e crie uma sessão com raiz no diretório de trabalho selecionado. A inicialização tem um limite de dez segundos.
2. Envie um prompt e colete notificações de texto somente para essa sessão. `sendPromptResult` retorna o texto capturado e o motivo relatado na resposta nativa do prompt RPC. `sendPrompt` retorna texto para qualquer back-end.
3. Use um prazo imediato, incluindo qualquer inicialização inacabada; o padrão é 120 segundos. Solicitações simultâneas no mesmo processo são rejeitadas.
4. No tempo limite nativo, tente `session/cancel` e encerre o processo. Uma janela limitada de 100 ms permite que a notificação seja liberada antes do encerramento.
5. Feche o estado de transporte e remova a sessão quando a inicialização falhar, a conexão for fechada, o processo for encerrado ou o chamador o encerrar.

Solicitações de permissão de ferramenta são negadas. Nenhum sistema de arquivos ou recursos de cliente de terminal são anunciados. Essas restrições não colocam em sandbox o próprio binário filho nem substituem as próprias configurações de autorização de CLI.

Tanto o texto nativo quanto stdout/stderr legado retêm no máximo 1 MiB de caracteres, mantendo a saída mais recente com um aviso de truncamento. Um wire frame nativo individual é limitado a 2 MiB de bytes antes da análise SDK. Os buffers são redefinidos por prompt.

`kill(sessionId)` envia SIGTERM e SIGKILL após cinco segundos se o processo não tiver sido encerrado. Os tempos limite de prompt legados liberam ouvintes e temporizadores, mas deixam a sessão disponível para outro prompt; os chamadores permanecem responsáveis por `kill()` ou `killAll()` quando terminar.

## Eventos e inspeção

O gerenciador emite `stdout`, `stderr` e `exit`, cada um com `sessionId`. `sessionError` relata um erro de transporte higienizado. O evento `error` de compatibilidade é emitido somente quando há um assinante, portanto, um binário ausente não pode causar um erro EventEmitter não tratado.

O retorno de chamada de atualização da ferramenta opcional observa notificações `tool_call` e `tool_call_update` para o turno atual da sessão de origem. Cada atualização carrega a chamada de ferramenta ID e pode incluir dados de resultado ou erro. O trabalhador realiza a chamada da ferramenta e recebe seu resultado diretamente. Trate todas as cargas observadas como dados não confiáveis.

- `getSession(sessionId)` retorna uma sessão gerenciada ou `undefined`.
- `getActiveSessions()` exclui sessões interrompidas ou interrompidas.
- `sendInput(sessionId, input)` está disponível apenas para um adaptador legado ativo; ACP nativo rejeita entrada bruta para proteger seu fluxo JSON-RPC.
- `killAll()` encerra todas as sessões gerenciadas por essa instância.

## Limites de validação

Fixtures determinísticas abrangem o handshake nativo, saída de texto, permissões
negadas, cancelamento, prompts simultâneos, falha de inicialização, encerramento
de processo, limites de saída e isolamento de segredos. As regressões existentes
de buffers/listeners legados continuam abrangidas. Esses testes não demonstram
um login ativo no Gemini nem uma inferência bem-sucedida do provedor; isso exige
um teste de fumaça autorizado separadamente no ambiente de destino.

## Documentação relacionada

- [Protocolos de agentes](./AGENT_PROTOCOLS_GUIDE.md)
- [Contratos de inicialização de CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Ferramentas de CLI](../reference/CLI-TOOLS.md)
- [Servidor A2A](./A2A-SERVER.md)
- [Agentes de nuvem](./CLOUD_AGENT.md)
