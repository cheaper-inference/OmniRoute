# OmniRoute Mobile

Cliente Expo/React Native para Android e iOS. A aplicação liga-se a uma instância OmniRoute que já esteja a correr; não tenta executar o gateway dentro do processo mobile.

## Funcionalidades

A primeira versão permite configurar o URL do gateway, guardar a chave OmniRoute no armazenamento seguro do dispositivo, testar a ligação através de `GET /v1/models`, escolher um modelo e conversar através de `POST /v1/chat/completions` com streaming SSE. O URL e a chave não são gravados no repositório.

## Requisitos

- Node.js compatível com o repositório OmniRoute.
- Expo Go no dispositivo, ou Android Studio/Xcode para builds nativas.
- Um OmniRoute acessível pelo telefone, com uma chave criada em **Dashboard → API Keys**.

## Desenvolvimento

```bash
cd mobile
npm install
npx expo start
```

Digitalize o QR code com o Expo Go. Para abrir no Android Emulator ou no iOS Simulator, use `npm run android` ou `npm run ios` depois de instalar as ferramentas nativas.

## Endereços do servidor

Para um OmniRoute no mesmo computador, `localhost` só funciona no simulador. Num telefone físico use o IP LAN do computador, por exemplo `http://192.168.1.20:20128`, e permita a porta 20128 na firewall. Para um servidor remoto, prefira HTTPS. A app aceita HTTP para desenvolvimento e redes locais.

Também é possível iniciar OmniRoute no Android através do Termux e apontar a app para `http://localhost:20128`; nesse caso o cliente nativo e o gateway estão no mesmo telefone. Para simplesmente usar o dashboard, o PWA existente continua a ser uma alternativa mais completa.

## Limitações atuais

A app é um cliente de inferência focado em chat. Ainda não replica todas as páginas administrativas do dashboard web, gestão de providers, analytics, imagens, áudio ou configurações avançadas. Essas capacidades podem ser adicionadas reutilizando as APIs de gestão já existentes no OmniRoute.
