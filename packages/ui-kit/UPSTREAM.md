# Upstream snapshot — @keak/cheaper-inference-ui-kit

- repo: https://github.com/keak-ai/cheaper-inference-ui-kit
- commit: 502ef536d9483cb354b21ec079205af799aedeca
- version: 0.50.0
- upstream-date: 2026-12-22
- synced: 2026-12-24
- license-authorization: Diego Souza (Keak, dono do repositório), 2026-10-19, por escrito na sessão de planejamento: "a licença está ok e da nossa empresa e livre para esse uso" — kit da própria empresa, autorizado para redistribuição neste repositório MIT.

O sync prepara `src/` do commit acima para consumo direto. Remove o sufixo `.js` dos imports
relativos (`./button.js` → `./button`) e omite os arquivos e as faces Switzer. Os tokens do
snapshot público apontam para Inter.
Para atualizar: `scripts/dev/sync-ui-kit.sh <commit>` (precisa do clone em `_references/`).
Patches locais são proibidos; quando inevitáveis, documentar em PATCHES.md (seção `## <commit>`) e enviar upstream.
