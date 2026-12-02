# OmniRoute Mobile — entregas

- [x] A app Expo/React Native está configurada para Android e iOS, com orientação vertical e tema escuro.
- [x] O utilizador consegue guardar o URL do gateway e testar a ligação através de `GET /v1/models`.
- [x] A chave OmniRoute é guardada em armazenamento seguro e nunca é escrita em ficheiros de configuração versionados.
- [x] A app lista os modelos devolvidos pelo OmniRoute e permite selecionar um modelo.
- [x] O utilizador consegue enviar uma mensagem para `/v1/chat/completions` e receber a resposta progressivamente via SSE.
- [x] O utilizador consegue cancelar um pedido em curso, limpar a conversa e regressar à configuração.
- [x] Erros de rede, autenticação e respostas inválidas aparecem no contexto da ação que falhou.
- [x] A documentação explica como ligar a um OmniRoute local na rede, a um servidor remoto HTTPS e ao Termux/PWA existente.

> Validação local concluída com `npm run typecheck` e `npx expo-doctor` (18/18 verificações). O teste num dispositivo físico ou emulador continua a ser o passo operacional para quem vai distribuir a app.
