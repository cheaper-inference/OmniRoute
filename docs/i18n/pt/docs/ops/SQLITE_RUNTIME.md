# SQLite Runtime Resolution (Português (Portugal))

🌐 **Languages:** 🇺🇸 [English](../../../../ops/SQLITE_RUNTIME.md) · 🇪🇹 [am](../../../am/docs/ops/SQLITE_RUNTIME.md) · 🇸🇦 [ar](../../../ar/docs/ops/SQLITE_RUNTIME.md) · 🇦🇿 [az](../../../az/docs/ops/SQLITE_RUNTIME.md) · 🇧🇬 [bg](../../../bg/docs/ops/SQLITE_RUNTIME.md) · 🇧🇩 [bn](../../../bn/docs/ops/SQLITE_RUNTIME.md) · 🇧🇦 [bs](../../../bs/docs/ops/SQLITE_RUNTIME.md) · 🇨🇿 [cs](../../../cs/docs/ops/SQLITE_RUNTIME.md) · 🇩🇰 [da](../../../da/docs/ops/SQLITE_RUNTIME.md) · 🇩🇪 [de](../../../de/docs/ops/SQLITE_RUNTIME.md) · 🇬🇷 [el](../../../el/docs/ops/SQLITE_RUNTIME.md) · 🇪🇸 [es](../../../es/docs/ops/SQLITE_RUNTIME.md) · 🇪🇪 [et](../../../et/docs/ops/SQLITE_RUNTIME.md) · 🇮🇷 [fa](../../../fa/docs/ops/SQLITE_RUNTIME.md) · 🇫🇮 [fi](../../../fi/docs/ops/SQLITE_RUNTIME.md) · 🇫🇷 [fr](../../../fr/docs/ops/SQLITE_RUNTIME.md) · 🇮🇪 [ga](../../../ga/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [gu](../../../gu/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ha](../../../ha/docs/ops/SQLITE_RUNTIME.md) · 🇮🇱 [he](../../../he/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [hi](../../../hi/docs/ops/SQLITE_RUNTIME.md) · 🇭🇷 [hr](../../../hr/docs/ops/SQLITE_RUNTIME.md) · 🇭🇺 [hu](../../../hu/docs/ops/SQLITE_RUNTIME.md) · 🇦🇲 [hy](../../../hy/docs/ops/SQLITE_RUNTIME.md) · 🇮🇩 [id](../../../id/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [ig](../../../ig/docs/ops/SQLITE_RUNTIME.md) · 🇮🇹 [it](../../../it/docs/ops/SQLITE_RUNTIME.md) · 🇯🇵 [ja](../../../ja/docs/ops/SQLITE_RUNTIME.md) · 🇬🇪 [ka](../../../ka/docs/ops/SQLITE_RUNTIME.md) · 🇰🇭 [km](../../../km/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [kn](../../../kn/docs/ops/SQLITE_RUNTIME.md) · 🇰🇷 [ko](../../../ko/docs/ops/SQLITE_RUNTIME.md) · 🇱🇹 [lt](../../../lt/docs/ops/SQLITE_RUNTIME.md) · 🇱🇻 [lv](../../../lv/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ml](../../../ml/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [mr](../../../mr/docs/ops/SQLITE_RUNTIME.md) · 🇲🇾 [ms](../../../ms/docs/ops/SQLITE_RUNTIME.md) · 🇲🇹 [mt](../../../mt/docs/ops/SQLITE_RUNTIME.md) · 🇲🇲 [my](../../../my/docs/ops/SQLITE_RUNTIME.md) · 🇳🇵 [ne](../../../ne/docs/ops/SQLITE_RUNTIME.md) · 🇳🇱 [nl](../../../nl/docs/ops/SQLITE_RUNTIME.md) · 🇳🇴 [no](../../../no/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [or](../../../or/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [pa](../../../pa/docs/ops/SQLITE_RUNTIME.md) · 🇵🇭 [phi](../../../phi/docs/ops/SQLITE_RUNTIME.md) · 🇵🇱 [pl](../../../pl/docs/ops/SQLITE_RUNTIME.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/SQLITE_RUNTIME.md) · 🇷🇴 [ro](../../../ro/docs/ops/SQLITE_RUNTIME.md) · 🇷🇺 [ru](../../../ru/docs/ops/SQLITE_RUNTIME.md) · 🇱🇰 [si](../../../si/docs/ops/SQLITE_RUNTIME.md) · 🇸🇰 [sk](../../../sk/docs/ops/SQLITE_RUNTIME.md) · 🇸🇮 [sl](../../../sl/docs/ops/SQLITE_RUNTIME.md) · 🇷🇸 [sr](../../../sr/docs/ops/SQLITE_RUNTIME.md) · 🇸🇪 [sv](../../../sv/docs/ops/SQLITE_RUNTIME.md) · 🇰🇪 [sw](../../../sw/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [ta](../../../ta/docs/ops/SQLITE_RUNTIME.md) · 🇮🇳 [te](../../../te/docs/ops/SQLITE_RUNTIME.md) · 🇹🇭 [th](../../../th/docs/ops/SQLITE_RUNTIME.md) · 🇹🇷 [tr](../../../tr/docs/ops/SQLITE_RUNTIME.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/SQLITE_RUNTIME.md) · 🇵🇰 [ur](../../../ur/docs/ops/SQLITE_RUNTIME.md) · 🇺🇿 [uz](../../../uz/docs/ops/SQLITE_RUNTIME.md) · 🇻🇳 [vi](../../../vi/docs/ops/SQLITE_RUNTIME.md) · 🇳🇬 [yo](../../../yo/docs/ops/SQLITE_RUNTIME.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/SQLITE_RUNTIME.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/SQLITE_RUNTIME.md)

---

O OmniRoute resolve o respetivo controlador SQLite no arranque através de uma cadeia de recurso com 5 passos:

1. **`better-sqlite3` incluído** (através de `dependencies` em `package.json`)
   — mais rápido, binário nativo, instalado por `npm install` quando estão presentes ferramentas de compilação.

2. **`better-sqlite3` instalado em tempo de execução** (em `~/.omniroute/runtime/`)
   — instalado de forma diferida na primeira execução **OU** por `scripts/build/postinstall.mjs → scripts/postinstall.mjs`.
   Valida os bytes mágicos do ficheiro `.node` nativo (ELF / Mach-O / PE) antes do carregamento,
   para proteger contra binários corrompidos ou destinados à plataforma errada.

3. **`node:sqlite`** (biblioteca padrão do Node ≥22.5) — não necessita de compilação nativa; utilizado quando
   ambos os caminhos de better-sqlite3 falham. Conjunto de funcionalidades limitado.

4. **`sql.js`** (WASM) — último recurso. Funciona em qualquer ambiente, mas é mais lento
   e grava os dados periodicamente, em vez de o fazer de forma síncrona.

## Porquê esta complexidade?

- **EBUSY no Windows**: `npm install -g omniroute@latest` pode falhar se o
  `better_sqlite3.node` da versão anterior estiver bloqueado por um processo em execução. A instalação
  em tempo de execução em `~/.omniroute/runtime/` contorna a cache npm global.
- **Ausência de ferramentas de compilação**: Alguns ambientes (Windows empresarial sem VS Build
  Tools, imagens Docker mínimas) não conseguem compilar o `better-sqlite3`. O instalador em tempo
  de execução obtém um binário pré-compilado do registo npm; os controladores
  alternativos garantem que o OmniRoute continua a arrancar mesmo que esse processo falhe.
- **Sistemas isolados da rede**: Se o registo npm estiver inacessível, o `node:sqlite`
  ou o `sql.js` garantem a funcionalidade básica.

## Validação de bytes mágicos

Antes de carregar um ficheiro `.node` instalado em tempo de execução, o OmniRoute lê os primeiros 8
bytes e compara-os com os bytes mágicos conhecidos das plataformas:

| Plataforma            | Bytes (hex)   | Etiqueta    |
| --------------------- | ------------- | ----------- |
| Linux                 | `7F 45 4C 46` | `elf`       |
| macOS de 64 bits BE   | `FE ED FA CF` | `macho`     |
| macOS de 64 bits LE   | `CF FA ED FE` | `macho-le`  |
| macOS fat (universal) | `CA FE BA BE` | `macho-fat` |
| Windows               | `4D 5A` (MZ)  | `pe`        |

Bytes mágicos incompatíveis → o ficheiro é ignorado e o processo de recurso prossegue para o passo seguinte.

## Verificação do driver ativo

```typescript
import { getDriverInfo } from "@/lib/db/core";

const info = getDriverInfo();
// { source: "bundled" | "runtime" | "runtime-installed-now" | "node-sqlite" | "sql-js",
//   kind: "better-sqlite3" | "node-sqlite" | "sql-js" }
```

## Controlo manual

```bash
# Ignorar a preparação pós-instalação (para instalações rápidas em CI)
OMNIROUTE_SKIP_POSTINSTALL=1 npm install -g omniroute

# Forçar a reinstalação do better-sqlite3 em tempo de execução
rm -rf ~/.omniroute/runtime
omniroute  # será reinstalado no próximo arranque

# Verificar qual é o controlador ativo
omniroute config db-info  # (se o comando CLI existir)
```

## Diagnosticar bloqueios síncronos

Com o `better-sqlite3`, defina `OMNIROUTE_SQLITE_SLOW_MS=200` antes do arranque para ativar
a medição de tempos do adaptador síncrono. Por predefinição, está desativada. Uma operação concluída que demore
pelo menos esse número de milissegundos emite um aviso `[SQLITE-SLOW]`, no máximo uma vez
a cada dez segundos por adaptador. O aviso contém apenas o controlador, a classe da operação
(`prepare`, `get`, `all`, `run`, `exec`, `pragma`, transação ou manutenção) e
os milissegundos decorridos: não inclui SQL, parâmetros associados, linhas, caminhos ou texto de exceções.

Este é um auxiliar de diagnóstico, não um limite de tempo nem uma otimização de consultas. Não consegue comunicar
uma operação que nunca devolva o controlo, distinguir processamento da CPU de esperas pelo disco, identificar
o SQL exato ou observar operações efetuadas através do identificador bruto do controlador.
A duração das cópias de segurança assíncronas é deliberadamente excluída; os outros controladores SQLite não são
instrumentados por esta funcionalidade opcional. Desativar a variável repõe o adaptador original
sem os wrappers de medição de tempo. Não existem alterações ao esquema da base de dados nem à configuração armazenada.

O aviso de atraso de `/healthz` comunica o pico do ciclo de eventos desde a amostra anterior,
não a média de todo o período de execução. Correlacione os respetivos carimbos de data/hora com os avisos de operações lentas
e com as métricas do sistema anfitrião/armazenamento antes de atribuir um bloqueio ao SQLite ou a uma falha do disco.

## Referência

Implementação:

- `bin/cli/runtime/magicBytes.mjs` — auxiliares de validação dos bytes mágicos de binários
- `bin/cli/runtime/sqliteRuntime.mjs` — resolvedor em tempo de execução com 5 passos + instalador diferido
- `bin/cli/runtime/index.mjs` — orquestrador de arranque (`warmUpRuntimes()`)
- `scripts/postinstall.mjs` — hook pós-instalação do npm (preparação não fatal)
- `src/lib/db/core.ts` — exportações de `ensureDbInitialized()` / `getDriverInfo()`

## Topologia de gravador único (HA sem suporte)

A cadeia de fallback do driver acima ainda funciona** um processo** . O padrão SQLite OmniRoute é um** escritor solteiro** :

- Não anexe duas réplicas OmniRoute ao mesmo ficheiro `storage.sqlite`.
- Numa nova instalação e após uma atualização, o primeiro processo que abre a base de dados cria-a ou migra-a. Qualquer outro processo OmniRoute na mesma máquina que o abra, por exemplo, um editor que execute `omniroute --mcp`, regista que está à espera e continua quando o primeiro termina. Se o primeiro processo morrer, o seguinte assumirá o controlo imediatamente. Se estiver ativo, mas não terminar em 10 minutos, o processo de espera será interrompido com um erro. A espera utiliza um ficheiro vazio junto ao banco de dados, `storage.sqlite.migration-lock`. Deixe esse ficheiro no lugar.
- Uma reinicialização de contentor, implantação de recriação, OOM kill ou reinicialização HEALTHCHECK descarta todas as sessões SSE em curso. Não há drenagem de sessão no percurso do stock.
- A vivacidade do orquestrador que trata um `/healthz` lento como morto matará a única réplica. Prefira TCP vivacidade + HTTP `/healthz` prontidão. Consulte [o Guia Docker de disponibilidade —](../guides/DOCKER_GUIDE.md#availability-default-sqlite-is-single-replica) e [as recomendações do probe Kubernetes](./MONITORING_GUIDE.md#kubernetes-probe-recommendations).
