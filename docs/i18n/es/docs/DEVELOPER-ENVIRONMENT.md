# Developer environment notes (Español)

🌐 **Languages:** 🇺🇸 [English](../../../DEVELOPER-ENVIRONMENT.md) · 🇪🇹 [am](../../am/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇦 [ar](../../ar/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇿 [az](../../az/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇬 [bg](../../bg/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇩 [bn](../../bn/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇦 [bs](../../bs/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇿 [cs](../../cs/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇰 [da](../../da/docs/DEVELOPER-ENVIRONMENT.md) · 🇩🇪 [de](../../de/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇷 [el](../../el/docs/DEVELOPER-ENVIRONMENT.md) · 🇪🇪 [et](../../et/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇷 [fa](../../fa/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇮 [fi](../../fi/docs/DEVELOPER-ENVIRONMENT.md) · 🇫🇷 [fr](../../fr/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇪 [ga](../../ga/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [gu](../../gu/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ha](../../ha/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇱 [he](../../he/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [hi](../../hi/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇷 [hr](../../hr/docs/DEVELOPER-ENVIRONMENT.md) · 🇭🇺 [hu](../../hu/docs/DEVELOPER-ENVIRONMENT.md) · 🇦🇲 [hy](../../hy/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇩 [id](../../id/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [ig](../../ig/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇹 [it](../../it/docs/DEVELOPER-ENVIRONMENT.md) · 🇯🇵 [ja](../../ja/docs/DEVELOPER-ENVIRONMENT.md) · 🇬🇪 [ka](../../ka/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇭 [km](../../km/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [kn](../../kn/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇷 [ko](../../ko/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇹 [lt](../../lt/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇻 [lv](../../lv/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ml](../../ml/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [mr](../../mr/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇾 [ms](../../ms/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇹 [mt](../../mt/docs/DEVELOPER-ENVIRONMENT.md) · 🇲🇲 [my](../../my/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇵 [ne](../../ne/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇱 [nl](../../nl/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇴 [no](../../no/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [or](../../or/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [pa](../../pa/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇭 [phi](../../phi/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇱 [pl](../../pl/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇹 [pt](../../pt/docs/DEVELOPER-ENVIRONMENT.md) · 🇧🇷 [pt-BR](../../pt-BR/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇴 [ro](../../ro/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇺 [ru](../../ru/docs/DEVELOPER-ENVIRONMENT.md) · 🇱🇰 [si](../../si/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇰 [sk](../../sk/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇮 [sl](../../sl/docs/DEVELOPER-ENVIRONMENT.md) · 🇷🇸 [sr](../../sr/docs/DEVELOPER-ENVIRONMENT.md) · 🇸🇪 [sv](../../sv/docs/DEVELOPER-ENVIRONMENT.md) · 🇰🇪 [sw](../../sw/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [ta](../../ta/docs/DEVELOPER-ENVIRONMENT.md) · 🇮🇳 [te](../../te/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇭 [th](../../th/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇷 [tr](../../tr/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇦 [uk-UA](../../uk-UA/docs/DEVELOPER-ENVIRONMENT.md) · 🇵🇰 [ur](../../ur/docs/DEVELOPER-ENVIRONMENT.md) · 🇺🇿 [uz](../../uz/docs/DEVELOPER-ENVIRONMENT.md) · 🇻🇳 [vi](../../vi/docs/DEVELOPER-ENVIRONMENT.md) · 🇳🇬 [yo](../../yo/docs/DEVELOPER-ENVIRONMENT.md) · 🇨🇳 [zh-CN](../../zh-CN/docs/DEVELOPER-ENVIRONMENT.md) · 🇹🇼 [zh-TW](../../zh-TW/docs/DEVELOPER-ENVIRONMENT.md)

---

Esta página explica el comportamiento local de `.env` del proyecto y cómo gestionar los archivos de entorno y los secretos al desarrollar OmniRoute.

## Configuración de pago

Ejecute estos comandos en una caja con su propio árbol de dependencia.

```bash
npm ci --ignore-scripts
npm run setup:dev
```

El script de instalación prepara el perfil `root-dev`, verifica las dependencias instaladas, sincroniza `.env` desde `.env.example` e instala Husky. Ejecute `npm run env:sync` nuevamente después de realizar cambios en la plantilla. Se preservan los valores existentes.

CI se instala con `npm ci --ignore-scripts` y utiliza [la política revisada](../config/quality/npm-install-scripts.json) para trabajos que necesitan Bun o OpenCode. Ejecuta las comprobaciones del tiempo de ejecución nativo y sincroniza `.env` tanto para instalaciones nuevas como para cachés de dependencia restauradas. Para ver qué gancho selecciona un perfil, ejecute `node scripts/ci/prepare-install-scripts.mjs --profile ci-bun-gates --dry-run`.

Puntos clave:

- El `.gitignore` del repositorio ya ignora los archivos `.env*` (consulte la entrada `.gitignore` ). No elimine ni modifique esa regla a menos que tenga la intención de enviar deliberadamente un archivo de ejemplo específico y tenga un proceso documentado para ello.
- Si se confirma accidentalmente un secreto real en el repositorio, rotate/revoke la credencial inmediatamente y elimínela del historial del repositorio (por ejemplo, usando `git filter-repo` o un flujo de trabajo de corrección equivalente). Póngase en contacto con el propietario security/contact si necesita ayuda.
- Para CI y producción, utilice los secretos CI o un administrador de secretos (GitHub Actions Secrets, Azure Key Vault, HashiCorp Vault, etc.) en lugar de confirmar secretos en archivos.

## Flujo de trabajo local recomendado

- Mantén `.env` únicamente en tu espacio de trabajo local. Utiliza `.env.example` (que ya está bajo seguimiento) para documentar las variables necesarias y los valores de ejemplo aceptables.
- Al ejecutar pruebas locales que requieran valores similares a secretos, utiliza preferentemente marcadores sintéticos o claves efímeras generadas en tiempo de ejecución en lugar de credenciales reales.
- Añade un comentario breve en las pruebas que utilicen marcadores para que los revisores entiendan que los datos de prueba son sintéticos.

## Notas sobre los escáneres

- Algunos recursos compilados o binarios (por ejemplo, blobs WASM incrustados en base64) pueden contener subcadenas ASCII que parecen credenciales y pueden activar escáneres de secretos basados en texto. Si estos recursos son legítimos, inclúyelos en la lista de elementos permitidos del escáner o excluye los directorios en la configuración del escáner.

## Si encuentras una filtración

1. Rota o revoca la clave de inmediato.
2. Elimina el secreto del historial y fuerza el envío de una rama depurada si es necesario.
3. Notifica a los mantenedores y sigue la lista de comprobación de respuesta ante incidentes de tu organización.
