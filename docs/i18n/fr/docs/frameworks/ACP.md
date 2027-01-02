# ACP registry and registered CLI launchers (Français)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/ACP.md) · 🇪🇹 [am](../../../am/docs/frameworks/ACP.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/ACP.md) · 🇦🇿 [az](../../../az/docs/frameworks/ACP.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/ACP.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/ACP.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/ACP.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/ACP.md) · 🇩🇰 [da](../../../da/docs/frameworks/ACP.md) · 🇩🇪 [de](../../../de/docs/frameworks/ACP.md) · 🇬🇷 [el](../../../el/docs/frameworks/ACP.md) · 🇪🇸 [es](../../../es/docs/frameworks/ACP.md) · 🇪🇪 [et](../../../et/docs/frameworks/ACP.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/ACP.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/ACP.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/ACP.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/ACP.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/ACP.md) · 🇮🇱 [he](../../../he/docs/frameworks/ACP.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/ACP.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/ACP.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/ACP.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/ACP.md) · 🇮🇩 [id](../../../id/docs/frameworks/ACP.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/ACP.md) · 🇮🇹 [it](../../../it/docs/frameworks/ACP.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/ACP.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/ACP.md) · 🇰🇭 [km](../../../km/docs/frameworks/ACP.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/ACP.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/ACP.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/ACP.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/ACP.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/ACP.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/ACP.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/ACP.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/ACP.md) · 🇲🇲 [my](../../../my/docs/frameworks/ACP.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/ACP.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/ACP.md) · 🇳🇴 [no](../../../no/docs/frameworks/ACP.md) · 🇮🇳 [or](../../../or/docs/frameworks/ACP.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/ACP.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/ACP.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/ACP.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/ACP.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/ACP.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/ACP.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/ACP.md) · 🇱🇰 [si](../../../si/docs/frameworks/ACP.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/ACP.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/ACP.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/ACP.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/ACP.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/ACP.md) · 🇮🇳 [ta](../../../ta/docs/frameworks/ACP.md) · 🇮🇳 [te](../../../te/docs/frameworks/ACP.md) · 🇹🇭 [th](../../../th/docs/frameworks/ACP.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/ACP.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/ACP.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/ACP.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/ACP.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/ACP.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/ACP.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/ACP.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/ACP.md)

---

OmniRoute distingue la **détection des CLI**, le **protocole natif Agent Client Protocol** et
les **adaptateurs stdio hérités**. La détection d’un binaire installé ne garantit ni son
authentification, ni la compatibilité de ses modèles, ni sa capacité à traiter une requête.

Le tableau de bord utilise `GET /api/acp/agents` et `POST /api/acp/agents` pour l’inventaire
et l’enregistrement d’agents personnalisés. Il s’agit de routes de gestion exclusivement
locales, et non d’une API publique permettant de lancer des processus ou de soumettre des
requêtes. Le composant interne `AcpManager` ne devient pas automatiquement une solution de
repli de fournisseur HTTP.

## Contrats enregistrés

`config/cli-tools-manifest.json` est la source de vérité pour les binaires de lancement, les arguments et les modes backend intégrés. Le registre tire ses définitions de ce manifeste. La détection est mise en cache pendant 60 secondes.

- `acp`: le contrat Gemini lance `gemini --acp`. L'entrée Antigravity CLI distincte (`agy`) sonde `agy --version` et lance `agy acp`. Les deux utilisent ACP JSON-RPC délimité par des nouvelles lignes via le TypeScript SDK officiel.
- `stdio-adapter`: les autres contrats enregistrés conservent l'ancien adaptateur newline-input et stdout-output. Une période d'inactivité de sortie de deux secondes termine sa réponse. Cet adaptateur fait** pas** certifier le support natif ACP pour ces CLIs.

Consultez la documentation de lancement officielle de [Gemini CLI](https://geminicli.com/docs/cli/cli-reference/) et [Antigravity CLI](https://antigravity.google/docs/ide/extensions/acp/). Le client utilise le [ACP SDK officiel](https://github.com/agentclientprotocol/typescript-sdk) pour l'initialisation, la création de session, les demandes rapides, les notifications et l'annulation.

Les définitions d'agent personnalisé restent des contrats de lancement contrôlés par l'administrateur. Enregistrer un binaire et des arguments qui traitent les privilèges d'exécution locaux de l'utilisateur du serveur ; l'enregistrement n'est pas un bac à sable. Les sondes de version acceptent uniquement l'exécutable enregistré et un indicateur de version reconnu.

## Lancement interne API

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

`spawn(agentId, options)` résout l'exécutable et les arguments de la définition enregistrée et accepte `cwd` et `env` comme options de lancement. Le code d'application approuvé peut transmettre un troisième argument distinct avec `httpMcpServers` et un rappel de mise à jour d'outil pour une session native. La subvention par défaut est vide. L'agent doit annoncer la prise en charge HTTP MCP avant de recevoir des descripteurs de serveur dans `session/new`. Le gestionnaire capture l'attribution au lancement et utilise les mêmes valeurs pour la création de session. Le lancement de Antigravity utilise `--process-per-session` pour une telle subvention.

L'enfant hérite du même système d'exploitation, du même terminal, des mêmes paramètres régionaux et de la même liste d'autorisation de certificat que les lanceurs CLI. Les secrets Server/provider ne sont pas copiés depuis l'environnement parent. Les informations d'identification nécessaires au CLI choisi doivent être transmises explicitement ou fournies via la propre authentification locale de ce CLI. L'enfant dispose toujours des autorisations du système de fichiers de l'utilisateur local et peut lire sa propre configuration.

## Cycle de vie natif et limites

1. Générez le binaire enregistré, initialisez ACP et créez une session enracinée dans le répertoire de travail sélectionné. L'initialisation a une limite de dix secondes.
2. Soumettez une invite et collectez des notifications textuelles pour cette session uniquement. `sendPromptResult` renvoie le texte capturé et la raison signalée dans la réponse native de l'invite RPC. `sendPrompt` renvoie du texte pour l'un ou l'autre backend.
3. Utilisez une date limite rapide, y compris toute initialisation inachevée ; la valeur par défaut est de 120 secondes. Les invites simultanées dans le même processus sont rejetées.
4. En cas d'expiration du délai natif, essayez `session/cancel` et terminez le processus. Une fenêtre limitée de 100 ms permet à la notification de se vider avant la fin.
5. Fermez l'état de transport et supprimez la session lorsque l'initialisation échoue, que la connexion se ferme, que le processus se termine ou que l'appelant le tue.

Les demandes d'autorisation d'outil sont refusées. Aucune fonctionnalité de système de fichiers ou de client de terminal n'est annoncée. Ces restrictions ne mettent pas en sandbox le binaire enfant lui-même et ne remplacent pas les propres paramètres d'autorisation d'un CLI.

Le texte natif et l'ancien stdout/stderr conservent au maximum 1 MiB de caractères, conservant ainsi la sortie la plus récente avec un avis de troncature. Un wireframe natif individuel est limité à 2 MiB d'octets avant l'analyse SDK. Les tampons sont réinitialisés par invite.

`kill(sessionId)` envoie SIGTERM, puis SIGKILL après cinq secondes si le processus ne s'est pas terminé. Les anciens délais d'expiration des invites libèrent les écouteurs et les minuteurs, mais laissent la session disponible pour une autre invite ; les appelants restent responsables de `kill()` ou `killAll()` une fois terminé.

## Événements et inspection

Le gestionnaire émet `stdout`, `stderr` et `exit`, chacun avec `sessionId`. `sessionError` signale une erreur de transport nettoyée. L'événement `error` de compatibilité est émis uniquement lorsqu'il a un abonné, donc un binaire manquant ne peut pas provoquer une erreur EventEmitter non gérée.

Le rappel de mise à jour de l'outil facultatif observe les notifications `tool_call` et `tool_call_update` pour le tour en cours de la session d'origine. Chaque mise à jour porte l'appel d'outil ID et peut inclure des données de résultat ou d'erreur. Le travailleur effectue l'appel de l'outil et reçoit directement son résultat. Traitez toutes les charges utiles observées comme des données non fiables.

- `getSession(sessionId)` renvoie une session gérée ou `undefined`.
- `getActiveSessions()` exclut les sessions arrêtées ou arrêtées.
- `sendInput(sessionId, input)` est disponible uniquement pour un adaptateur existant en direct ; ACP natif rejette les entrées brutes pour protéger son flux JSON-RPC.
- `killAll()` met fin à chaque session gérée par cette instance.

## Limites de validation

Des jeux de données déterministes couvrent la négociation native, la sortie textuelle, les
autorisations refusées, l’annulation, les prompts simultanés, l’échec de l’initialisation,
la fin du processus, les limites de sortie et l’isolation des secrets. Les régressions
existantes relatives aux tampons et aux écouteurs hérités restent couvertes. Ces tests ne
démontrent ni une connexion Gemini active ni la réussite d’une inférence auprès du
fournisseur ; celles-ci nécessitent un test rapide autorisé séparément dans l’environnement
cible.

## Documentation connexe

- [Protocoles d’agents](./AGENT_PROTOCOLS_GUIDE.md)
- [Contrats de lancement des CLI](../guides/CLI-LAUNCH-CONTRACTS.md)
- [Outils CLI](../reference/CLI-TOOLS.md)
- [Serveur A2A](./A2A-SERVER.md)
- [Agents cloud](./CLOUD_AGENT.md)
