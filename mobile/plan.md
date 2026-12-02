# OmniRoute Mobile — plano de implementação

## Objetivo

Criar um cliente mobile multiplataforma (Android e iOS) em Expo/React Native para usar um gateway OmniRoute já em execução. A app não executa o gateway no telefone: liga-se ao URL configurado e usa a API OpenAI-compatível existente.

## Escopo da primeira versão

- Configuração persistente do URL do servidor e teste de ligação.
- Armazenamento seguro da chave OmniRoute com `expo-secure-store`.
- Descoberta de modelos via `GET /v1/models`.
- Conversa via `POST /v1/chat/completions` com streaming SSE.
- Seleção do modelo, mensagens de erro legíveis, cancelamento e limpeza da conversa.
- Compatibilidade com servidores locais HTTP na rede e servidores HTTPS remotos.

## Arquitetura

- `App.tsx`: navegação de ecrã único entre ligação/configuração e chat.
- `src/api.ts`: cliente HTTP tipado para `/v1/models` e `/v1/chat/completions`, incluindo parser SSE.
- `src/storage.ts`: persistência do URL e armazenamento seguro da chave.
- `src/types.ts`: contratos de modelos e mensagens.
- `README.md`: instalação, execução e notas de conectividade Android/iOS.

## Design

### Opções consideradas

- **Terminal luminoso** (0.06): painel de operador com acentos neon e alta densidade informativa.
- **Minimalismo clínico** (0.03): superfície branca, tipografia neutra e poucos controles.
- **Noite orbital** (0.08): camadas escuras, azul elétrico e navegação expressiva.

### Escolha: Terminal luminoso

- **Movimento:** consola de operações AI, funcional e técnica sem parecer uma ferramenta de administração pesada.
- **Princípios:** contraste forte, hierarquia compacta, estados de ligação sempre visíveis e ações primárias fáceis de alcançar com uma mão.
- **Cores:** fundo quase preto azulado; ciano para conectividade e ações; âmbar para atenção; vermelho apenas para falhas.
- **Layout:** cabeçalho fixo com estado, cartões empilhados e composer ancorado ao fundo do ecrã de chat.
- **Assinaturas:** ponto de estado pulsante, etiquetas monoespaçadas e superfícies com borda ciano discreta.
- **Interação/animação:** transições curtas; botão de envio transforma-se em cancelar durante streaming; feedback imediato no teste de ligação.
- **Tipografia:** sistema nativo para leitura e `monospace` apenas em URLs, nomes de modelos e estados técnicos.
- **Marca:** OmniRoute como cockpit móvel para rotear modelos sem esconder o endpoint utilizado.
- **Voz:** direta e operacional. Exemplos: “Ligar ao gateway” e “Escolha um modelo para começar.”
- **Logótipo:** wordmark simples com um pequeno nó circular ligado a duas linhas de rota.
- **Cor de assinatura:** ciano `#65E6D4`.
