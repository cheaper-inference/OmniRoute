# Developer environment notes (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇸 [es](../../es/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Esta página explica o comportamento local do `.env` do projeto e como gerir ficheiros de ambiente e segredos ao desenvolver o OmniRoute.

## Configuração de check-out

Execute estes comandos num checkout com a sua própria árvore de dependências.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

O script de configuração prepara o perfil `root-dev`, verifica as dependências instaladas, sincroniza `.env` do `.env.example` e instala o Husky. Execute novamente `npm run env:sync` após obter alterações no modelo. Os valores existentes são preservados.

CI é instalado com `npm ci --ignore-scripts` e utiliza [a política revista](../config/quality/npm-install-scripts.json) para trabalhos que necessitem Bun ou OpenCode. Executa as verificações de tempo de execução nativo e sincroniza `.env` para novas instalações e caches de dependência restauradas. Para ver qual o gancho que um perfil seleciona, execute `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Pontos principais:

- O `.gitignore` do repositório já ignora os ficheiros `.env*` (ver entrada `.gitignore` ). Não remova ou altere esta regra, a menos que pretenda submeter deliberadamente um ficheiro de exemplo específico e tenha um processo documentado para o mesmo.
- Se um segredo real for acidentalmente confirmado no repositório, rotate/revoke a credencial imediatamente e remova-a do histórico do repositório (por exemplo, utilizando o `git filter-repo` ou um fluxo de trabalho de correção equivalente). Contacte o proprietário security/contact se precisar de ajuda.
- Para CI e produção, utilize os segredos CI ou um gestor de segredos (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, etc.) em vez de confirmar segredos em ficheiros.

## Fluxo de trabalho local recomendado

- Mantenha o `.env` apenas no seu espaço de trabalho local. Utilize o `.env.example` (já monitorizado) para documentar as variáveis necessárias e os valores de exemplo aceitáveis.
- Ao executar localmente testes que exijam valores semelhantes a segredos, dê preferência a marcadores de posição sintéticos ou a chaves efémeras geradas em tempo de execução, em vez de credenciais reais.
- Adicione um comentário breve nos testes que utilizem marcadores de posição, para que os revisores compreendam que os dados de teste são sintéticos.

## Notas sobre analisadores

- Alguns recursos compilados ou binários (por exemplo, blobs WASM em base64 incorporados) podem conter substrings ASCII semelhantes a credenciais e acionar analisadores de segredos baseados em texto. Se estes recursos forem legítimos, adicione-os à lista de permissões do analisador ou exclua os diretórios na configuração do analisador.

## Se encontrar uma fuga

1. Rode/revogue imediatamente a chave.
2. Remova o segredo do histórico e efetue um envio forçado de um ramo limpo, se necessário.
3. Notifique os responsáveis pela manutenção e siga a lista de verificação de resposta a incidentes da sua organização.
