# Resilience Guide (Deutsch)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/RESILIENCE_GUIDE.md) · 🇪🇹 [am](../../../am/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇿 [az](../../../az/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/architecture/RESILIENCE_GUIDE.md) · 🇩🇰 [da](../../../da/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇷 [el](../../../el/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇸 [es](../../../es/docs/architecture/RESILIENCE_GUIDE.md) · 🇪🇪 [et](../../../et/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/architecture/RESILIENCE_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇱 [he](../../../he/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/architecture/RESILIENCE_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/architecture/RESILIENCE_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇩 [id](../../../id/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇹 [it](../../../it/docs/architecture/RESILIENCE_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/architecture/RESILIENCE_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇭 [km](../../../km/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/architecture/RESILIENCE_GUIDE.md) · 🇲🇲 [my](../../../my/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇴 [no](../../../no/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [or](../../../or/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/architecture/RESILIENCE_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/architecture/RESILIENCE_GUIDE.md) · 🇱🇰 [si](../../../si/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/architecture/RESILIENCE_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/architecture/RESILIENCE_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/architecture/RESILIENCE_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/architecture/RESILIENCE_GUIDE.md) · 🇮🇳 [te](../../../te/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇭 [th](../../../th/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/RESILIENCE_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/architecture/RESILIENCE_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/architecture/RESILIENCE_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/architecture/RESILIENCE_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/architecture/RESILIENCE_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/RESILIENCE_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/RESILIENCE_GUIDE.md)

---

OmniRoute verfügt über drei unterschiedliche, aber verwandte Resilienzmechanismen. Jeder hat einen anderen Umfang und Zweck. Halten Sie sie beim Debuggen des Routing-Verhaltens getrennt.

![3-layer resilience model](../diagrams/exported/resilience-3layers.svg)

> Quelle: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd)

<!-- -->

> **Env-vs-Dashboard-Priorität für Resilienz-Umschaltungen.** Die Opt-in-Resilienz-Schalter, die aus der Umgebung — `QUOTA_PREFLIGHT_CUTOFF_ENABLED`, `PROVIDER_COOLDOWN_ENABLED`, `STREAM_RECOVERY_ENABLED`, `STREAM_RECOVERY_MIDSTREAM_ENABLED`, `STREAM_THROUGHPUT_WATCHDOG_ENABLED` — geseed werden, stellen nur den _default_ (`DEFAULT_RESILIENCE_SETTINGS`, `src/lib/resilience/settings.ts`) bereit. Ein boolescher Wert blieb in `resilienceSettings` bestehen (Dashboard →** Einstellungen → Resilienz** / `PATCH /api/resilience`, gespeichert in `key_value`) gewinnt über den env-Wert: Normalisierung (`toBoolean`, `src/lib/resilience/settings/normalize.ts`) behält den gespeicherten booleschen Wert bei, wann immer einer existiert. Das Festlegen einer solchen Umgebungsvariable auf `true` in einer Bereitstellung, in der das Dashboard `false` bereits gespeichert hat, ändert daher nichts. — schalten den Schalter ein** Einstellungen → Resilienz** (oder löschen Sie stattdessen das gespeicherte Feld).

## 1. Leistungsschalter des Anbieters

**Umfang:** gesamter Anbieter (z. B. `glm`, `openai`, `anthropic`).

**Zweck:** Hören Sie auf, Datenverkehr an einen Anbieter zu senden, der auf upstream/service Ebene wiederholt ausfällt.

**Durchführung:**

- Kernklasse: `src/shared/utils/circuitBreaker.ts`
- Verkabelung: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Status API: `GET /api/monitoring/health`
- API zurücksetzen: `POST /api/resilience/reset`
- Umschläge: `open-sse/services/accountFallback.ts`
- DB Tabelle: `domain_circuit_breakers`

**Staaten:**

- `CLOSED` — normaler Verkehr erlaubt
- `DEGRADED` — -Verkehr ist weiterhin zulässig, es werden jedoch Ausfälle erhöhter Provider verfolgt; kehrt bei genügend Erfolgen, bei einem gültigen Verbindungstest oder nach der längsten `OPEN` Haltezeit für die letzte Fehlerart (sein `cooldownByKind` Wert, sonst `resetTimeout`, × `maxBackoffMultiplier`, mindestens eine Abklingzeit) ohne einen neuen Fehler zu `CLOSED` zurück
- `OPEN` — -Anbieter vorübergehend gesperrt; Combo-Routing überspringt es
- `HALF_OPEN` — -Reset-Timeout abgelaufen; Sondenanforderung erlaubt

**Konfigurierbare Standardeinstellungen (`open-sse/config/constants.ts`, verfügbar im Dashboard → -Einstellungen → Resilienz):**

| Klasse        | Degradiert bei | Öffnet um      | Timeout zurücksetzen |
| ------------- | -------------- | -------------- | -------------------- |
| OAuth         | 5 Fehlschläge  | 8 Fehlschläge  | 60er Jahre           |
| API-Schlüssel | 7 Fehlschläge  | 12 Fehlschläge | 30er Jahre           |

`degradationThreshold` steuert, wann ein Anbieter `DEGRADED` eingibt; `failureThreshold` steuert, wann es geöffnet und übersprungen wird. `PROVIDER_PROFILES.local` (2 Ausfälle / 15 s) ist in `open-sse/config/constants.ts` definiert, aber** noch nicht verkabelt** : `getProviderCategory()` gibt nur `oauth` oder `apikey` zurück, daher verwenden lokale Anbieter das OAuth oder API-Schlüsselprofil.

**Reisecodes:** Nur Status auf Anbieterebene `[408, 500, 502, 503, 504]`. Führen Sie NOT Auslösung für Fehler auf Kontoebene durch (die meisten 401/403/429 — Fehler gehören zur Abklingzeit oder Sperrung).

**Faule Erholung:** Wenn `OPEN` abläuft, aktualisieren `getStatus()`, `canExecute()` und `getRetryAfterMs()` den Status auf `HALF_OPEN`. Die gleichen Lesevorgänge (und der nächste Fehler) führen dazu, dass ein veraltetes `DEGRADED` wieder in `CLOSED` umgewandelt wird. Kein Hintergrund-Timer erforderlich.

---

### Opt-in-Globaler Provider Cooldown (Fenstertor)

Ein vierter,** Opt-in** Ebene (`PROVIDER_COOLDOWN_ENABLED`, Standard** aus** ) behält einen anforderungsübergreifenden Speicher von fehlgeschlagenen Anbietern in `open-sse/services/providerCooldownTracker.ts` bei und wird von der Combo-Zielauflösung konsultiert, sodass aufeinanderfolgende Combo-Anfragen nicht mehr einen gerade ausgefallenen Provider erneut durchlaufen. Einträge auf Anbieterebene berücksichtigen das `PROVIDER_PROFILES` Fenstergate:

| Profil         | Fahrten nach (`providerFailureThreshold`) | innen (`providerFailureWindowMs`) | cool für (`providerCooldownMs`) |
| -------------- | ----------------------------------------: | --------------------------------: | ------------------------------: |
| OAuth          |                                      `10` |                           `15min` |                          `5min` |
| API -Schlüssel |                                      `15` |                           `30min` |                         `10min` |

Unterhalb der Schwelle liegt der Anbieter** nicht** als Kühlung betrachtet; ein Erfolg macht das Fenster frei. Einträge auf Verbindungsebene (`provider:connectionId`) behalten stattdessen den exponentiellen `minRetryCooldownMs → maxRetryCooldownMs` Backoff bei. Überschreibungen: `OMNIROUTE_PROVIDER_BREAKER_{OAUTH,API_KEY}_{FAILURE_THRESHOLD,FAILURE_WINDOW_MS,COOLDOWN_MS}`. Regressionswächter: `tests/unit/provider-cooldown-window-gate.test.ts`.

## 2. Abklingzeit der Verbindung

**Umfang:** Einzelanbieter connection/account/key.

**Zweck:** Überspringen Sie einen fehlerhaften Schlüssel, während andere Verbindungen für denselben Anbieter weiterhin bedient werden.

**Durchführung:**

- Als nicht verfügbar markieren: `src/sse/services/auth.ts::markAccountUnavailable()`
- Auswahl: `getProviderCredentials*` in derselben Datei
- Abklingzeitberechnung: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Einstellungen: `src/lib/resilience/settings.ts`

**Felder pro Verbindung:**

- `rateLimitedUntil` — Zeitstempel bis zum Ablauf der Abklingzeit
- `testStatus: "unavailable"`
- `lastError`, `lastErrorType`, `errorCode`
- `backoffLevel` — exponentieller Backoff-Zähler

**Standardabklingzeiten:**

- OAuth Basis: 5s
- API-Schlüsselbasis: 3s
- API-Schlüssel 429: bevorzugt Upstream- `Retry-After` /reset headers/parseable-Reset-Text
- Backoff: `baseCooldownMs * 2 ** failureIndex`

**Wiederholungsverzögerung pro Anbieter.** Die Anbieterdetailseite verfügt über eine** Wiederholungsverzögerung** Wählen Sie (Auto, 15s bis 1h). Es spart `resilienceSettings.providerQuotaOverrides[<providerId>].rateLimitCooldownSeconds` (1–21600, bis `PATCH /api/resilience`). Wenn ein Ratenbegrenzungsfehler keinen Upstream-Wiederholungshinweis enthält, ersetzt dieser Wert den skalierten Backoff für den Anbieter und setzt `backoffLevel` auf 0 (`open-sse/services/rotationConfig.ts::overrideFor`) zurück. Priorität für einen ratenbegrenzten Fehler, die höchste zuerst: Upstream-Wiederholungshinweis, dann pro Verbindung `providerSpecificData.rotationOverrides.rateLimitResetSeconds`, dann die Wiederholungsverzögerung pro Anbieter, dann env `OMNIROUTE_ROTATION_RATE_LIMIT_RESET_SECONDS`, dann das skalierte Backoff. Automatisch entfernt das Feld. Es betrifft nur den Ratenbegrenzungsgrund, niemals Endzustände.

**Interne `Retry-After`-Obergrenze pro Anbieter.** Ein optionales `resilienceSettings.providerQuotaOverrides[<providerId>].retryAfterHeaderMaxSeconds` (Ganzzahl, 1–2592000, `PATCH /api/resilience`, standardmäßig leer) begrenzt eine interne NEW Wartezeit, die aus dem Upstream `Retry-After` Header kommt: die connection/model Abklingzeit in `checkFallbackError()`, die interne Wartezeit, die von den Streaming- und Nicht-Streaming-Fehlerpfaden (`internalRetryAfterMs`) gelesen wird, die Key-Health-Pause und die Codex-Rotations-Abklingzeit. Es wird in das effektive Profil als `retryAfterHeaderMaxMs` (`open-sse/services/upstreamRetryAfter.ts`) aufgelöst. Regeln:

- Nur Wartezeiten, die nach dem Speichern der Einstellung erstellt werden, sind begrenzt. Bereits gespeicherte Abklingzeiten verfallen zum ursprünglichen Zeitpunkt.
- Wenn die Obergrenze festgelegt ist, wird `Retry-After` streng gelesen: positive ganze Sekunden oder ein zukünftiges HTTP Datum. `60junk`, `-1`, `0`, `1.5` und abgelaufene Daten werden verworfen, und ein gültiges `X-RateLimit-Reset` gilt dann weiterhin mit seiner ursprünglichen Dauer (es ist nie begrenzt).
- Explizite Regelabklingzeiten, die täglichen (TPD), wöchentlichen und Sitzungskontingentpfade, Body-/`RetryInfo`-Hinweise und die synthetische Gateway-Neuformulierung behalten ihre eigenen Fristen.
- Der an Clients zurückgesendete `Retry-After` ist durch diese Einstellung nicht begrenzt, mit oder ohne Wert, sowohl bei Streaming- als auch bei Nicht-Streaming-Fehlern: Er bleibt so, wie er vom Upstream gesendet wurde, und unterliegt nur `CLIENT_RETRY_AFTER_MAX_SECONDS`.
- Ein Anbieter ohne Wert behält das bisherige Verhalten genau bei. Es gibt kein Feature-Flag.

**Anti-Donner-Herdenwächter:** verhindert, dass gleichzeitige Fehler die Abklingzeit überziehen oder `backoffLevel` verdoppeln.

**Parallelitätslimit 429s erklimmen die Backoff-Leiter nicht.** Ein `429` dessen Hauptteil ein Parallelitätslimit meldet („zu viele gleichzeitige Anfragen“, „Parallel-Request-Limit“, GLM `并发数过高`), bedeutet, dass das Konto fehlerfrei, aber ausgelastet ist. `checkFallbackError()` gibt den Grund `concurrency_limited` zurück: Failover jetzt zur nächsten Verbindung, kühlen Sie diese für einen festen `CONCURRENCY_LIMIT_COOLDOWN_MS` (1s) oder den Upstream-Wiederholungshinweis ab, lassen Sie `backoffLevel` unverändert und legen Sie `skipProviderBreaker` fest. Ein explizites Quotengremium gewinnt immer noch, sodass ein Gremium, das auch einem Quotenmuster entspricht, ein Quotenurteil bleibt. Erkennung: `looksLikeConcurrencyLimit()` in `src/shared/utils/classify429.ts`; Urteil: `open-sse/services/accountFallback/concurrencyLimit429.ts`. `classify429()` (der `FailureKind` des Unterbrechers) ist unverändert und lautet weiterhin `rate_limit` für diese Körper.

**Stream-Content-Störungen kühlen das Konto nicht ab.** Wenn der Content-Stall-Watchdog (`open-sse/utils/streamHandler.ts`) einen Stream aufgibt, der rechtzeitig keine Modellausgabe gesendet hat, zeichnet `markAccountUnavailable()` den Fehler auf der Verbindung auf, legt aber keine Abklingzeit fest: Der Stall gehört zu dieser Anfrage, meist eine lange Argumentationsrunde ohne bisherige Ausgabe. Betreiber können sich mit `resilienceSettings.streamStallCooldown.enabled` (Standard `false`) wieder anmelden.

**Opt-in-Latenzsignal für `p2c`-Kontoauswahl.** Jeder gesendete Versuch zeichnet seine Zeit bis zum ersten Byte und sein Ergebnis pro Verbindung (und pro Verbindungs + Modell) in einem rollierenden In-Memory-Fenster auf: die letzten 20 Proben innerhalb von 15 Minuten (`open-sse/services/connectionLatencyTracker.ts`, aufgezeichnet von `safeLogEvents()` in `src/sse/handlers/chatHelpers.ts`). Wenn `resilienceSettings.p2cLatency.weight` über `0` liegt (Bereich 0–20, Standard `0` = aus), summiert sich `compareP2CConnections()` in `src/sse/services/auth.ts` zu `weight`-Punkten für jeden Kandidaten des Paares. Die Hälfte davon stammt aus der Latenz als Verhältnis zum schnelleren Kandidaten (doppelt so langsam braucht die volle Hälfte) und die andere Hälfte aus der rollierenden Fehlerrate. Der Begriff gilt nur, wenn beide Kandidaten über mindestens drei Stichproben verfügen, sodass neue Konten nicht bestraft werden und die Obergrenze unter den Strafen für gesperrte und erschöpfte Quoten bleibt. Diese Regel bedeutet, dass ein langsamer Account weiterhin Unentschieden gegen einen Account gewinnt, der noch nie ausprobiert wurde, sodass der noch nicht ausprobierte Account nie seine ersten Stichproben erhält. `p2cLatency.oneSidedFloorMs` (Bereich 0-600000, Standard `0` = aus) entscheidet sich für einen einseitigen Vergleich: Wenn nur ein Kandidat 3 Stichproben hat, erhält er die Latenzstrafe, wenn sein durchschnittlicher TTFB über dem Boden liegt, gemessen am Boden (das Doppelte des Bodens nimmt die volle Hälfte), plus die Hälfte seiner Fehlerrate. Der unerprobte Kandidat wird niemals bestraft. Es fügt keinen eigenen Schaltkreis hinzu: Ausgefallene Konten werden immer noch von den Cooldown-, Lockout- und Breaker-Ebenen behandelt. Stellen Sie es mit `PATCH /api/resilience` `{ "p2cLatency": { "weight": 10 } }` oder `{ "p2cLatency": { "weight": 10, "oneSidedFloorMs": 20000 } }` ein, um den einseitigen Boden hinzuzufügen.

**Argumentationsrahmen starten das Content-Stall-Budget neu.** Ein Argumentationsmodell kann Minuten lang nachdenken, bevor es sein erstes sichtbares Token erhält: Claude streamt `thinking_delta` Frames, deren Denktext möglicherweise leer ist, und Responses API streamt ein Argumentationselement nach dem anderen. `isReasoningProgressFrame()` (`open-sse/utils/streamReadiness.ts`) erkennt diese Frames und der Watchdog startet sein Budget bei jedem einzelnen Frame neu, anstatt die Runde abzubrechen. Sie sind immer noch keine Modellausgabe, daher wird ein Zug, der nur mit Argumentation endet, immer noch als leer gemeldet, und ein Zug, der mit dem Denken aufhört und nur Herzschläge sendet, löst immer noch den Watchdog aus.

Die binären `reasoningContentEvent` Frames von Kiro mit einer nicht leeren Signatur bewahren diese Argumentationsaktivität durch den Executor als leeres `reasoning_content` Delta. Die Signatur wird nicht weitergeleitet. Metadaten, unvollständige Frames und leere Signaturen belasten das Content-Budget nicht neu; Das unabhängige Active-Stream-Timeout und die Client-Stornierung gelten weiterhin (`open-sse/executors/kiro/reasoning.ts`).

**Endzustände (NOT-Abklingzeiten):**

- `banned` — wird durch die Erkennung von Banned-Keywords/Kontosperren festgelegt (siehe [BAN_DETECTION](../security/BAN_DETECTION.md) ). Upstream-Abweisungen pro Anfrage (`request_rejected`, z. B. Anthropic OAuth 403 „Anfrage nicht erlaubt“) setzen es nie: Sie werden pro Verbindung und Modell gezählt und nehmen das Modell mit einer wachsenden Abklingzeit, die auf `REQUEST_REJECTED_MAX_COOLDOWN_MS` (1 Stunde) begrenzt ist, aus der Rotation oder kühlen die Verbindung ab, wenn kein Modell bekannt ist — `open-sse/services/requestRejectedStreak.ts`
- `expired` (Übergänge zum Terminal nach begrenzten Wiederholungsversuchen — `EXPIRED_RETRY_MAX = 3` mit exponentiellem Backoff — sodass vorübergehende OAuth Fehler sich selbst beheben können, bevor das Konto dauerhaft deaktiviert wird)
- `credits_exhausted`

Diese bleiben bestehen, bis sich die Anmeldeinformationen ändern oder ein Bediener sie zurücksetzt. Überschreiben Sie keine Endzustände mit einem vorübergehenden Abklingzustand.

**Faule Erholung:** Wenn `rateLimitedUntil` abgelaufen ist, ist die Verbindung wieder möglich. Bei erfolgreicher Verwendung löscht `clearAccountError()` alle Fehlerfelder.

### Kühlungs-Opt-out pro Verbindung (`disableCooling`, #2997)

`providerSpecificData.disableCooling === true` sorgt dafür, dass die Verbindung auch bei jedem vorübergehenden Ausfall weiterleitbar bleibt. Der Fehler wird weiterhin aufgezeichnet (`lastError`, `errorCode`), aber:

- anhaltende Abkühlung bleibt nie hängen: `buildMergedConnectionUpdate()` in `src/lib/db/providers.ts` lässt einen zukünftigen `rateLimitedUntil`, einen vorübergehenden `testStatus` (`unavailable` / `rate_limited`) und `backoffLevel` durch `stripTransientCoolingForOptOut()` (`src/lib/db/providers/coolingOptOut.ts`) fallen, je nachdem, welcher Autor sie erstellt hat; `setConnectionRateLimitUntil()` ist ein No-Op;
- Durch Aktivieren des Flags wird gelöscht, was bereits gespeichert war, und `clearCoolingForOptedOutConnections()` durchsucht solche Zeilen beim Start.
- Modellsperren (`lockModel`, `lockExactModel`, `recordModelLockoutFailure`, `isModelLocked`), Abklingzeiten Codex Kind (codex/spark), der verbindungsbezogene Leistungsschalter, der Combo-Abklingzeit-Tracker pro Verbindung, der Konto-Semaphorblock und die Upstream-Pausen des Rate-Limit-Managers lesen alle `isConnectionCoolingDisabled()` (`src/lib/db/providers/rateLimit.ts`, 2s-Cache).

Terminalzustände (`banned`, `expired`, `credits_exhausted`, `deactivated`) unterbrechen weiterhin die Verbindung, ebenso wie der Claude „Zusätzliche Nutzung blockieren“ (`lastErrorSource: "extra_usage"`), bei dem es sich eher um eine Betreiberrichtlinie als um eine Kühlung handelt. Anbieterweite Mechanismen (Anbieterschutzschalter, Anbieter-Cooldown-Fenster) bleiben davon unberührt.

### Claude OAuth Nutzungsmauer: +-Sitzungslimit der Lane mit niedrigerer Priorität zurückgesetzt

**Umfang:** eine Claude-Abonnementverbindung (OAuth). Beide Funktionen sind** Opt-in pro Verbindung** (Verbindung → Claude Abschnitt → `lowPriorityMode` / `autoLimitReset` in `providerSpecificData` bearbeiten, beide standardmäßig deaktiviert) und `/low-priority` und `/limit-reset`-Befehle von Claude Code spiegeln (Drahtvertrag aus Claude Code 2.1.263 erfasst).

**Durchführung:**

- Zustandsmaschine +-Antwortklassifizierung: `open-sse/services/claudeLowPriority.ts`
- status/claim Client zurücksetzen: `open-sse/services/claudeLimitReset.ts`
- Executor-Hook (Header-Injektion + Wiederholung bei gleichem Konto): `open-sse/executors/base.ts::execute()`
- Opt-in-Persistenz: `src/lib/providers/requestDefaults.ts::normalizeProviderSpecificData()`

**Auslösen:** die 5-Stunden-Nutzungsmauer — ein `429`, dessen Header `anthropic-ratelimit-unified-status: rejected` und, wenn das Konto berechtigt ist, `anthropic-ratelimit-unified-slow-offer: treatment`. Nichts wird vor die erste Wand 429 geschickt; Ein Burst 429 ohne einheitliche Header durchläuft den normalen Abklingpfad.

**Fahrspur mit niedrigerer Priorität** (`lowPriorityMode`):

- An der Wand 429 nimmt der Testamentsvollstrecker das Angebot an und versucht es sofort erneut** Dasselbe** Konto bei `anthropic-usage-limit: slow`; Die Lane bleibt bis zum angekündigten `anthropic-ratelimit-unified-reset` (+ 60s Grace) aktiv und jede Anfrage in diesem Fenster trägt den Header. Der abgefangene 429 erreicht nie `handleChatCore`, daher besteht die Verbindung** nicht** Abklingzeit eingelegt und nicht wegrotiert.
- `anthropic-ratelimit-unified-slow-status` zu späteren Antworten: `active` / `not_needed` Spur halten; `slot_busy` (429) oder ein `529` wartet auf den `anthropic-ratelimit-unified-slow-retry-after` des Servers (Standard 20 s, Klemme 5–600 —, ± 30 % Jitter) und versucht es erneut, begrenzt durch `anthropic-ratelimit-unified-slow-max-wait` (Standard 20 Min., Klemme 1 Min.–6 Stunden). Die Wartezeit wird zusätzlich durch den Rest des Upstream-Start-Timeouts der Anfrage (`resolveFetchStartTimeout`, standardmäßig 10 Minuten) begrenzt, abzüglich einer Marge von 5 Sekunden: Ohne diese Obergrenze würde die standardmäßige maximale Wartezeit von 20 Minuten die Anfrage überleben und der Ruhezustand würde mitten in der Wartezeit abgebrochen werden, wodurch ein `TimeoutError` statt der eleganten `max_wait` end- +-Abkühlung auftaucht.
- `weekly_limit` / `budget_exhausted` / `off` / `ineligible`, ein 5-Stunden-Fenster-Rollover oder `ineligible` + `anthropic-ratelimit-unified-overage-in-use: true` (was bei jedem Status als `extra_usage` endet, da die bezahlte Überschreitung jetzt die Wand abdeckt) beenden die Spur; Die Reaktion fließt dann in den normalen Abklingpfad über. `budget_exhausted` bleibt bis zum angekündigten Budget-Reset (≤ 8 Tage) gespeichert.
- Die Wandprüfung wird nach den 400 vom Ausführenden selbst gesteuerten Wiederholungsversuchen innerhalb eines Versuchs ausgeführt (Kontextbearbeitung, thinking/effort-Klemmen, automatisches Param-Lernen), sodass eine Wand 429, die nur bei einem dieser Wiederholungsversuche auftaucht, immer noch abgefangen wird, anstatt den Abklingpfad zu erreichen.
- Der Status ist pro Verbindung im Speicher (ein Neustart kostet eine zusätzliche Wand 429 für die erneute Annahme).

**Zurücksetzen des Sitzungslimits** (`autoLimitReset`, vor der Spur versucht, wenn beide eingeschaltet sind):

- `GET https://api.anthropic.com/api/oauth/usage?at_wall=1&skip_spend=1` → `juniper_tide` Block; wenn `arm: "reset"` und `available: true`, `POST https://api.anthropic.com/api/organizations/{orgUUID}/reset_rate_limits` mit `{ "program": "juniper_tide" }` (Organisation UUID von `providerSpecificData.organizationUUID`, Bootstrap-Fallback).
- `result: reset|not_limited` → Die Anfrage wird mit voller Geschwindigkeit wiederholt (kein langsamer Header). `already_used` / `not_offered` memoise `next_available_at` (Standard eine Woche); Jeder Fehler verzögert sich um 15 Minuten. Die Zurücksetzung erfolgt einmal pro Woche und wird weiterhin auf das wöchentliche Limit angerechnet.

Regressionswächter: `tests/unit/claude-low-priority-mode.test.ts`, `tests/unit/claude-limit-reset.test.ts`, `tests/unit/claude-low-priority-executor.test.ts`.

### Bank-Resets automatisch anwenden

**Umfang:** Codex und Claude-Abonnementverbindungen (OAuth).** Opt-in** : Die `bankedResetAutoApply` Einstellung ist deaktiviert und befindet sich standardmäßig im `dry-run` Modus (Einstellungen → AI → Bank-Resets automatisch anwenden).

**Zweck:** Sie können Guthabenrücksetzungen selbst durchführen, wenn ein Konto an eine Nutzungsgrenze stößt, anstatt darauf zu warten, dass ein Betreiber auf der Seite „Anbieterlimits“ auf „Einlösen“ klickt.

| Kreditart (`creditTypes`) | Was wird eingelöst                                          | Wo es läuft                                                             |
| ------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| `codexCredits`            | Codex Credits zurücksetzen                                  | Hintergrundjob, alle 60 s                                               |
| `claudeCredits`           | Claude-Bankzuschüsse (`GRANT`-Credits)                      | Hintergrundjob, alle 60 s                                               |
| `claudeSessionReset`      | Claude wöchentliches Zurücksetzen des Sitzungslimits (oben) | Anforderungspfad über dieselbe Richtlinie wie die Umschaltung pro Konto |

**Durchführung:**

- Reine Entscheidung (ein Regelsatz für beide Pfade): `src/lib/usage/bankedResetPolicy.ts::decideBankedReset()`
- Hintergrundjob: `src/lib/services/bankedResetAutoApply.ts` (gestartet in `src/instrumentation-node.ts`)
- Claude-Anforderungspfad-Gate: `src/lib/usage/claudeSessionResetPolicy.ts`, registriert über `setClaudeLimitResetPolicy()` in `open-sse/services/claudeLimitReset.ts`
- Geschichte, Obergrenzen und Webhook: `src/lib/usage/bankedResetAudit.ts`
- Verlauf API: `GET /api/settings/banked-reset-auto/history?limit=50` (Verwaltungsauthentifizierung)

**Entscheidungsreihenfolge** (Die erste fehlerhafte Regel ist der aufgezeichnete Grund):

1. Funktion deaktiviert, Kreditart deaktiviert oder Konto außerhalb des Gültigkeitsbereichs (`accountScope` `all` / `selected` plus die `connections`-Karte pro Konto).
2. Außerhalb des optionalen UTC Zeitplans (`startHourUtc` > `endHourUtc` überschreitet Mitternacht).
3. Obergrenzen in den letzten 24 Stunden: `maxPerAccountPerDay` (1), `maxPerDay` (3) und `minSpacingMinutes` (30) zwischen zwei beliebigen Einlösungen.
4. Auslöser: ein ummauertes `session` oder `weekly` Fenster (aus `getQuotaWindowStatus().reachedThreshold` gelesen, nicht `isAccountQuotaExhausted()`, das nur ein Konto mit jedem ausgegebenen Fenster meldet) oder ein Guthaben, das innerhalb von `expiringCreditHours` (24) auf einem Konto abläuft, das mindestens `expiringCreditMinUsedPercent` (50) verwendet hat.
5. Schutz vor natürlichem Zurücksetzen: Überspringen, wenn das ummauerte 5-Stunden-Fenster innerhalb von `sessionResetGuardMinutes` (90) oder das ummauerte wöchentliche Fenster innerhalb von `weeklyResetGuardHours` (12) zurückgesetzt wird.
6. Wöchentlicher Mindestwert: Überspringen Sie ein 5-Stunden-Reset, wenn die wöchentlich verbleibende Restmenge unter `weeklyFloorPercent` (10) liegt.
7. `last-resort` Modus: Überspringen, während ein anderes im Geltungsbereich befindliches Konto desselben Anbieters in beiden Fenstern mindestens `poolHeadroomPercent` (10) übrig hat. Auslöser für ablaufendes Guthaben umgehen dies.
8. `dry-run` zeichnet eine Reihe auf und löst nichts ein; `last-resort` und `eager` einlösen.

Fehlende Kontingentdaten entsperren nie eine Einlösung: eine unbekannte Rücksetzzeit oder wöchentliche Nutzungsausfälle.

**Zurücksetzen Claude-Sitzung:** Wenn die Funktion deaktiviert ist oder `claudeSessionReset` deaktiviert ist, entscheidet der `autoLimitReset` Schalter pro Konto genau wie zuvor. Wenn beide aktiviert sind, ersetzt die Funktion das Umschalten pro Konto: Ein in den Geltungsbereich fallendes Konto kann nur dann Anspruch erheben, wenn die Richtlinie dies zulässt, und im `dry-run` Modus wird kein Anspruch geltend gemacht.

**Sicherheit:** Der Job löst höchstens ein Guthaben pro Tick ein, entscheidet vor der Auflistung von Guthaben (ein übersprungenes Konto wird nie aufgeführt), verwendet Idempotenzschlüssel `auto-reset:<connectionId>:<yyyy-mm-dd>:<n>` und sperrt ein Konto für 1 Stunde nach einer fehlgeschlagenen Auflistung oder Einlösung. Jede Einlösung, jeder Fehler und jede Trockenlaufentscheidung wird in `audit_log` geschrieben (`action: "bankedReset.redeem"`, keine Token oder Kredit-IDs); Die Obergrenzen werden ab diesen Reihen gezählt, sodass sie Neustarts überstehen. Erfolgreiche Einlösungen lösen auch den `provider.reset_redeemed` Webhook aus.

Regressionswächter: `tests/unit/banked-reset-policy.test.ts`, `tests/unit/banked-reset-auto-apply.test.ts`, `tests/unit/claude-limit-reset-policy-gate.test.ts`, `tests/unit/banked-reset-history-route.test.ts`.

### Sitzungsaffinität (#7274)

**Umfang:** Eine Client-Sitzung (`X-Session-Id` / `x-codex-session-id` / `x-omniroute-session` Header) ist an eine Verbindung angeheftet, z** beliebig** Anbieter.

**Zweck:** Halten Sie einen Multi-Turn-Agenten (Claude Code, Aider, benutzerdefinierte Agenten) bei allen Anfragen auf demselben Konto, wodurch kontenübergreifender Kontextverlust und wiederholte Kaltstart-429-Fehler bei Anbietern mit Sitzungsstatus pro Konto reduziert werden.

**Durchführung:**

- TTL-Auflösung: `src/sse/services/sessionAffinityPin.ts::resolveSessionAffinityTtlMs()`
- Pin selection/creation: `src/sse/services/sessionAffinityPin.ts::selectSessionAffinityConnection()`
- Neue Pins: `fill-first`, `priority` und `cost-optimized` heften eine neue Sitzung an das erste berechtigte Konto in der Reihenfolge ihrer Priorität (wobei Konten mit ihrer Parallelitätsobergrenze übersprungen werden), sodass niedrigere Prioritäten nur für Failover gelten. `expiry-first` mit `expiryFirstOrder: "deadline"` pinnt es an das Konto, dessen Kontingent zuerst zurückgesetzt wird. Die anderen Kontostrategien und `expiry-first` in der standardmäßigen `rate` Reihenfolge heften es an das zuletzt verwendete Konto (`startsNewSessionsOnLru()`).
- Header-Extraktion (generisch, jeder Anbieter): `src/sse/services/auth.ts::extractSessionAffinityKey()`
- Persistierte Pin-Tabelle: `sessionAccountAffinity` (`src/lib/db/sessionAccountAffinity.ts`)
- Einstellung: `sessionAffinityTtlMs` (globales TTL in ms, `0` deaktiviert) — `src/lib/db/settings.ts`. Durch Migration vom reinen Codex `codexSessionAffinityTtlMs` in `124_generic_session_affinity_ttl.sql` umbenannt, das alle zuvor konfigurierten Codex TTL als neuen Standard übernimmt.

Vor #7274 `resolveSessionAffinityTtlMs()` für jeden Anbieter außer `codex` eine feste Verbindung zu `0` hergestellt, sodass die TTL Einstellung (und die Sitzungsheader) nirgendwo sonst Auswirkungen hatten, obwohl der Pinning-Mechanismus und die Header-Extraktion bereits anbieterunabhängig waren. Der Fix entfernte diese vorzeitige Rückkehr; Das TTL gilt nun einheitlich für jeden Anbieter, sobald es global über `0` festgelegt wurde.

Die drei Sitzungsaffinitäts-Header werden niemals an Upstream- — Ausführer weitergeleitet, die ihre eigenen Upstream-Header von Grund auf erstellen, anstatt Client-Header weiterzuleiten, daher bleibt dies nur eine interne Korrelations-ID.

### Failover nach widerrufenen Anmeldeinformationen (`revokedCredentialFailover`)

**Umfang:** eine Client-Anfrage (jedes Ziel einer Combo-Anfrage teilt sie). Opt-in; fehlt oder `any-account` behält das Standard-Failover bei.

**Zweck:** Wenn ein Konto mit der Sperrklasse 401 antwortet (`token_invalidated`, `token_revoked`, ein abgelehntes Aktualisierungstoken, ein deaktiviertes Konto), gibt der Standardrouter die Anfrage auf dem nächsten Konto wieder. Bei OAuth Sitzen, die einen Upstream-Arbeitsbereich gemeinsam nutzen (z. B. mehrere ChatGPT Business/Team-Sitze), wird eine Konversation wiedergegeben, die auf dem widerrufenen Sitz auf einem Geschwisterplatz desselben Arbeitsbereichs begonnen hat. Betreiber, die lieber den 401-Fehler melden möchten, können dieses Failover einschränken oder deaktivieren.

- Einstellung: `revokedCredentialFailover: { mode, providers }` — `mode` ist `any-account` (Standard), `other-workspace` (Konten mit demselben `providerSpecificData.workspaceId` überspringen, der Wert, Codex als `chatgpt-account-id` sendet) oder `none` (kein anderes Konto des Anbieters; der Client erhält den 401). `providers` überschreibt `mode` pro Anbieter-ID. Schema: `src/shared/validation/settingsSchemas.ts`; Auflösung: `src/shared/constants/revokedCredentialFailover.ts::resolveRevokedCredentialFailoverMode()`.
- Durchsetzung: `src/sse/handlers/chat/revokedCredentialFailover.ts` (Klassifikator und anforderungsbezogener Schutz), in `handleSingleModelChat` mit `src/sse/handlers/chat.ts` verbunden. Auf ein vom Wächter blockiertes Kombinationsziel wird lokal mit `revoked_credential_failover_blocked` geantwortet, einem anforderungsspezifischen Code, sodass das Konto, das nie angerufen wurde, nicht abgekühlt wird.
- Nur das In-Request-Failover ändert sich. Das widerrufene Konto wird weiterhin wie zuvor durch `markAccountUnavailable` und den Aktualisierungspfad gekennzeichnet, und eine spätere Anfrage wird normal weitergeleitet. Konten ohne Workspace-ID werden niemals so behandelt, als würden sie eine teilen. Verwenden Sie `none`, wenn das zu freizügig ist.

Regressionswächter: `tests/unit/revoked-credential-failover.test.ts`.

### Exklusive Mietverträge für verwaltete Sitzungsverbindungen

**Umfang:** Ein aktiv verwalteter HTTP client/session besitzt eine berechtigte OmniRoute Verbindung.

**Zweck:** Bieten Sie Clients, die einen harten Routing-Zaun über alle Anfragen hinweg benötigen, eine dauerhafte, exklusive Verbindungseigentümerschaft. Dies unterscheidet sich von der Sitzungsaffinität, bei der es sich um eine weiche Kontinuitätspräferenz handelt: Eine exklusive Lease behält den Lebenszyklusstatus in SQLite bei, erzwingt die Einzigartigkeit globaler aktiver Eigentümer und aktiver Verbindungen und lehnt eine veraltete Generation vor dem Anbieterversand ab.

Die Funktion kann per API-Schlüssel aktiviert werden. Ein verwalteter Schlüssel muss den `lease:exclusive`-Bereich und eine explizite, nicht leere `allowedConnections`-Liste haben. Jeder HTTP Client kann den Lebenszyklusendpunkt verwenden. Es ist kein Clientname, Benutzeragent, Anbieter, OAuth-Methode oder Modell erforderlich. Der Lease besitzt eine Verbindung, kein Modell, sodass bei einer Modelländerung die Bindung erhalten bleibt, während die Verbindung normal berechtigt bleibt. Normale Modell-, Kontingent-, Gesundheits-, Cooldown- und Zulassungslistenregeln bleiben maßgebend und können dieselbe Generation auf eine andere kostenlose berechtigte Verbindung übertragen.

Der Lebenszyklus ist `POST /api/v1/session-leases` mit JSON-Aktionen `acquire`, `renew` und `release`. Verwaltete Inferenzanfragen stellen den undurchsichtigen `X-OmniRoute-Lease-Owner` Wert und den genauen `X-OmniRoute-Lease-Generation` dar. Der Besitzer verwendet `vlo_` gefolgt von 43 base64url-Zeichen; Es wird nur der SHA-256-Hash gespeichert. Jeder endgültige Dispatch-Fence bindet auch den authentifizierten API-Schlüssel ID und die aktive Verbindung ID. Lease-Control-Header werden aus Protokollen, aufbewahrten Anforderungs-Snapshots und Upstream-Executor-Headern entfernt.

Wenn das normale Routing berechtigte verwaltete Kandidaten hat, aber jeder freie Kandidat durch eine ausländische aktive Lease belegt ist, gibt OmniRoute HTTP `429`, Lease-Capacity-Unavailable-Code, einen Status „Waiting-for-Capacity“ und einen begrenzten `Retry-After` zurück, der vom frühesten relevanten Ablauf abgeleitet ist. Eine gewöhnliche leere Berechtigung ist kein Lease-Konflikt und behält seine bestehende Routing-Fehlersemantik bei.

Verwandte Mechanismen bleiben getrennt:

- OAuth-Sitzungsbelegung ist eine prozesslokale Softverteilung für OAuth-Konten.
- Kontosemaphoren gewähren Genehmigungen für die Parallelität von Anfragen und enden, wenn eine Anfrage abgeschlossen ist.
- Exklusive Managed-Session-Leases sind dauerhafte Eigentumsrechte über den gesamten Lebenszyklus mit einem Generationszaun.

---

## 3. Modellsperre

**Umfang:** Anbieter + Verbindung + Modell Triple.

**Schlüsselbereich nach Status:** Der Fehlerstatus entscheidet darüber, auf welchen Schlüssel eine Sperre schreibt (`resolveLockoutScope()` in `open-sse/services/accountFallback/exactModelLock.ts`):

- `429` / `403` / `402` — ein Kontingent- oder Berechtigungssignal — sperren das** Quotenfamilie** : für Codex der gesamte `codex` / `spark` -Bereich (jedes `gpt-5*` Modell der Verbindung), für andere Anbieter `getQuotaScopedModelForProvider()`.
- `404` sperrt das nackte Modell (`getModelLockKey()` schränkt `not_found`).
- Jeder andere Status — `5xx` transport/server Fehler und OmniRoute eigener synthetisierter `502` aus der Qualitätsvalidierung — sperrt den** genau** Nur provider/connection/model Tupel. Ein fehlerhafter Stream auf einem Modell ist kein Beweis für die Quote des Kontos; Vor dieser Regel entfernte eine leere Antwort auf `codex/gpt-5.6-luna` jedes `gpt-5*` Modell dieser Verbindung für 2–30 Minuten aus dem Routing (eskalierend), während sein Kontingent unberührt blieb.
- Die explizite `scope` Option eines Anrufers gewinnt immer (Antigravity übergibt `"exact"`).

**Zweck:** Vermeiden Sie es, eine gesamte Verbindung zu deaktivieren, wenn nur ein Modell nicht verfügbar oder das Kontingent begrenzt ist.

**Beispiele:**

- Kontingentanbieter pro Modell geben 429 zurück
- Lokale Anbieter geben 404 für ein fehlendes Modell zurück
- Anbieterspezifische mode/model -Berechtigungsfehler (z. B. Grok Modi)

**Durchführung:** `open-sse/services/accountFallback.ts` — `lockModel()`, `clearModelLock()`, `getAllModelLockouts()`.

### Modell-Abklingzeit-Dashboard (v3.8.0)

UI: Einstellungen → Modell-Abklingzeiten (`src/app/(dashboard)/dashboard/settings/components/ModelCooldownsCard.tsx`)

Listet aktive Sperren auf mit: Anbieter, Verbindung, Modell, Grund, expiresAt. Bediener können ein Modell manuell über die Karte wieder aktivieren.

**REST API:**

- `GET /api/resilience/model-cooldowns` — listet aktive Sperren auf
- `DELETE /api/resilience/model-cooldowns` — manuell wieder aktivieren. Text: `{provider, connection, model}`. Auth: Management.

### Cooldown-Manager

UI: Überwachung → Cooldown Managers (`src/app/(dashboard)/dashboard/resilience/cooldowns/`).

Eine Seite für jede Verbindung, die aus einem vorübergehenden Grund nicht geroutet wird, anstatt jede Anbieterseite zu öffnen. Es listet Verbindungsabklingzeiten, Modellsperrungen und Terminalzustände auf, löscht sie pro Verbindung, für eine Auswahl oder für alle Verbindungen eines Anbieters und bearbeitet die am besten abgestimmten Abklingregeln: `streamStallCooldown.enabled` und die OAuth /API-Schlüssel- `connectionCooldown` Basisabklingzeit und maximale Backoff-Schritte (gespeichert durch `PATCH /api/resilience`). Terminalzustände (`banned`, `expired`, `credits_exhausted`) werden hier aufgelistet, aber nie gelöscht.

Der** Regeln für die Fehlerabklingzeit** Die Karte auf derselben Seite bearbeitet die Operator-Fehlerregeln (`settings.providerErrorRules`) und die Catch-All-Standardwerte pro Anbieter (`settings.providerErrorDefaults`) über `PATCH /api/settings` — Informationen zu ihrer Übereinstimmung finden Sie unter „Vom Operator deklarierte Regeln“ unter §7. Die Dauer beträgt standardmäßig (keine explizite Abklingzeit), 30 Minuten, 1 Stunde, 5 Stunden, 24 Stunden oder eine benutzerdefinierte Dauer von 1 bis 43.200 Minuten (30 Tage).

**REST API** (`src/lib/resilience/cooldownManager.ts`, auth: Management):

- `GET /api/resilience/cooldowns[?provider=]` — -Verbindungen mit Status, verbleibender Abklingzeit, Backoff-Level, letztem Fehlertyp und Modellsperren (keine Anmeldeinformationen)
- `POST /api/resilience/cooldowns` — Körper `{connectionIds: string[]}` oder `{all: true, provider?}`; gibt `{cleared, unchanged, skippedTerminal, lockoutsCleared}` zurück

### Sperreinstellungen UI + Success-Decay Recovery (v3.8.23)

Die Modellsperre wurde vom ständig aktiven, fest codierten Verhalten zu einer vollständig konfigurierbaren Opt-in-Funktion mit eigener Einstellungskarte und einem selbstheilenden Wiederherstellungspfad.

**Einstellungskarte:** Einstellungen → Modellsperre (`src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard.tsx`). Das ist** unterscheidbar** Aus dem schreibgeschützten `ModelCooldownsCard` oben (der nur aktive Sperren _auflistet_) — _konfiguriert die neue Karte die Parameter_. Standardeinstellungen leben in `DEFAULT_MODEL_LOCKOUT_SETTINGS` (`src/lib/resilience/modelLockoutSettings.ts`):

| Einstellung             | Standard                         | Bedeutung                                                         |
| ----------------------- | -------------------------------- | ----------------------------------------------------------------- |
| `enabled`               | `false`                          | Master Toggle — -Modellsperre ist** standardmäßig deaktiviert** . |
| `errorCodes`            | `[403, 404, 429, 502, 503, 504]` | Upstream-Status, die als modellbezogener Fehler gelten.           |
| `baseCooldownMs`        | `120_000` (120 s)                | Anfängliche Sperrdauer für den ersten Fehler.                     |
| `maxCooldownMs`         | `1_800_000` (30 Min.)            | Begrenzen Sie die erhöhte Abklingzeit.                            |
| `maxBackoffSteps`       | `10`                             | Maximale exponentielle Backoff-Eskalationsschritte.               |
| `useExponentialBackoff` | `true`                           | Ob wiederholte Fehler die Abklingzeit exponentiell steigern.      |

Einstellungen bleiben über den normalen Einstellungsspeicher erhalten und werden über das Resilienz-Einstellungsschema validiert. die Kartenklemmen `baseCooldownMs`/`maxCooldownMs` (mit `maxCooldownMs ≥ baseCooldownMs`) und `maxBackoffSteps`.

**Wiederherstellung nach Erfolg und Verfall:** Erholung ist** nicht** reiner Timer-Ablauf. Bei einer fehlerfreien Reaktion wird der Fehlerzähler des Modells wieder heruntergefahren, sodass ein Modell, das sich in der Mitte des Fensters erholt hat, nicht mehr eskaliert (und gelöscht wird), bevor sein Timer dies tun würde. Bei einem erfolgreichen Combo-Ziel ruft `open-sse/services/combo.ts` `decayModelFailureCount()` (`open-sse/services/accountFallback.ts`) auf, was** Hälften** der gespeicherte `failureCount` (`Math.floor(failureCount / 2)`); Bei Erreichen von `0` wird der Sperreintrag vollständig gelöscht. Das Gegenstück `recordModelLockoutFailure()` erhöht die Anzahl (und eskaliert die Abklingzeit) bei Fehlern innerhalb des Eskalationsfensters. Dieser Erfolgsverfall tritt zusätzlich zum reinen Timer-Ablauf ein — jeder Pfad ein Modell wieder aktivieren kann.

### Abklingzeit des Cross-Key-Modells (aktiviert, standardmäßig deaktiviert)

**Umfang:** Anbieter- + -Modell, über alle connection/key dieses Anbieters hinweg.

**Zweck:** Verhindern Sie, dass sich ein einzelner vorübergehender Upstream-Ausfall mit der Größe des Schlüsselpools vervielfacht. Wenn mehrere unterschiedliche Schlüssel eines Anbieters auf dasselbe Modell mit einem vorübergehenden Serverfehler reagieren, wird durch das Durchlaufen der verbleibenden Schlüssel jeder Versuch bei demselben Fehler einfach zunichte gemacht. Sobald der Schutz ausgelöst wird, kühlt er das Modell auf ALL -Tasten für kurze Zeit ab, sodass die Weiterleitung sofort zu einem Geschwistermodell oder Ziel erfolgt. Andere Modelle desselben Anbieters bleiben berechtigt.

**Durchführung:** `open-sse/services/accountFallback/crossKeyModelCooldown.ts` (state/pruning/config), aufgezeichnet von `markAccountUnavailable()` in `src/sse/services/auth.ts`, konsultiert von `isModelLocked()` / `getModelLockoutInfo()` / `scanTransientModelLock()` in `open-sse/services/accountFallback.ts` und gelöscht von `clearModelLock()`, `decayModelFailureCount()` (gesunde Reaktion) und `clearAllModelLockouts()`. `scanTransientModelLock()` und der Combo-Cooldown-Helfer klassifizieren den Grund `cross_key_model_cooldown` als vorübergehend für kurze Wartezeiten bei Combo-Wiederholungen.

**Invarianten:**

- Aus, außer `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED=true` (Standard `false`).
- Fahrten nur nach >= `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_THRESHOLD` (Standard `2`)** unterscheidbar** `connectionId` s scheitern am gleichen `(provider, model)` mit einem qualifizierenden Status innerhalb von `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_WINDOW_MS` (Standard `120000`).
- Ein wiederholtes Versagen eines Schlüssels löst nie aus; Das Fehlerfenster wird zurückgesetzt, wenn die Abklingzeit ausgelöst wird.
- `429` wird nie gezählt, auch wenn es aufgeführt ist; Es werden nur vorübergehende 5xx-Codes akzeptiert (Standard `502,503,504`).
- Die Abklingzeit beträgt `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_MS` (Standard `45000`); Der Ablauf ist verzögert und veraltete failures/entries werden beim Lesen und Schreiben bereinigt, mit einer begrenzten Karte, sodass der Status keinen Speicher verlieren kann.
- Optionaler Anbieterfilter: `OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_PROVIDERS` (durch Kommas getrennte kanonische IDs, = alle Anbieter deaktiviert).

Regressionswächter: `tests/unit/cross-key-model-cooldown.test.ts`.

**Zustand:** es finden Aussperrungen statt** im Speicher** (Pro-Prozess- `Map` von `ModelLockoutEntry`, verschlüsselt durch `provider:connectionId:model`, Sperren für den exakten Bereich durch `provider:connectionId:exact:model`), werden nicht im DB — beibehalten und gehen beim Neustart verloren. Die _Einstellungen_ werden beibehalten; Der aktive Sperrzustand ist kurzlebig.

---

## 4. Quota-Share-Parallelitätskontrolle (v3.8.36)

Abonnementkonten (GLM, MiniMax usw.) akzeptieren häufig nur 1–3 gleichzeitige ~ Anfragen; Wird dieser Wert überschritten, werden 429 Sekunden und Abklingzeiten ausgelöst. Das ist akut unter** Quotenanteil** (`qtSd/…`)-Kombinationen, bei denen sich mehrere API Schlüssel ein Upstream-Konto teilen. Drei Schichten verhindern, dass ein gemeinsames Konto überflutet wird.

### Parallelitätsobergrenze pro Verbindung (`max_concurrent`)

Jede Anbieterverbindung kann eine `max_concurrent` Obergrenze deklarieren (`provider_connections.max_concurrent`, festgelegt im Verbindungsmodal / API / DB). Lassen Sie es leer, damit es keine Begrenzung gibt. Dies ist der einzelne Knopf, der die darunter liegende Serialisierungsschicht steuert. — stellt ihn auf die tatsächliche Parallelität des Kontos ein (z. B. GLM ~ 1, MiniMax ~ 2).

Bei einer Kombination mit einer geordneten Strategie wird ein Ziel, dessen Verbindungen alle ihre Kapazitätsgrenze erreicht haben, übergangen, während ein anderes Ziel die Anfrage bedienen kann. Wenn ein Schritt keine Verbindung nennt, wählt die Kontostrategie des Anbieters unter den Verbindungen aus, die noch über einen Slot verfügen. Wenn keine Verbindung möglich ist oder wenn die Combo ein einzelnes Ziel hat, wartet ein Schritt, der keine Verbindung angibt, auf einen Slot. Ein Schritt, der seine Verbindung benennt oder die Strategie auf ein Ziel pro Verbindung erweitert, wartet nicht, es sei denn, sein Anbieter verfügt über eine eigene Kontowarteschlange: Wenn jeder Schritt auf diese Weise übersprungen wird, lautet die Antwort `429 concurrency_limited`. Wenn `queueDepth` über `0` in der Combo steht, warten beide Arten von Schritten bis `queueTimeoutMs` auf einen Slot, bevor die Combo weitergeht.

### Parallelitätsobergrenzen pro Modell (`modelConcurrency`)

Eine Verbindung kann zusätzlich in ihrer `rateLimitOverrides`-Karte genaue Obergrenzen für die Parallelität pro Modell deklarieren:

```json
{
  "rateLimitOverrides": {
    "maxConcurrent": 4,
    "modelConcurrency": { "glm-5": 1, "glm-4.7": 3 }
  }
}
```

Stellen Sie es im Verbindungsmodal ein (** Die Ratenbegrenzung setzt →-Parallelitätsobergrenzen pro Modell außer Kraft** , ein `model=cap` pro Zeile) oder über `PATCH /api/providers/[id]` mit der gleichen JSON Form. Schlüsselsemantik:

- **Verbindungsweit vs. modellspezifisch:** `maxConcurrent` bleibt die gemeinsame verbindungsweite Obergrenze. Wenn beides zutrifft, werden beide Gates atomar im selben zusammengesetzten Gate (`global → provider → account → model`) erfasst; das effektive Verhalten ist der strengere anwendbare Grenzwert.
- **Exakte Modell-Schlüssel-Übereinstimmung:** Der Schlüssel ist die Modellzeichenfolge, die nach der Routing-Auflösung an den Executor übergeben wird — ist normalerweise die nackte Upstream-Modell-ID (`glm-5`), kein clientseitiger `provider/model` Alias (`zai/glm-5` stimmt nicht mit `glm-5` überein). Bei den Werten handelt es sich um positive, ganzzahlige Obergrenzen für gleichzeitige Anforderungen.
- **Lokale Warteschlange, keine Erkennung:** Überschüssige Anfragen werden lokal mit der vorhandenen queue/timeout Semantik in die Warteschlange gestellt (typisierte `SEMAPHORE_TIMEOUT` / `SEMAPHORE_QUEUE_FULL` Zulassungsfehler). OmniRoute erkennt oder leitet keine Upstream-Richtlinie ab, — erzwingt die genauen Obergrenzen, die der Betreiber konfiguriert hat. Ein gesättigtes Modelltor deaktiviert niemals den Anbieter und führt niemals zu einer dauerhaften Modellsperre. Das Upstream- 429/cooldown/fallback Verhalten bleibt der Fehler-Backstop.
- **Umfang pro Verbindung, pro Prozess:** Die Obergrenzen gelten pro Datenbankverbindung und werden im Speicher gehalten, sodass zwei Verbindungen, die denselben Upstream- API Schlüssel wiederverwenden, nicht miteinander koordiniert werden.
- **Unkonfiguriert bedeutet unverändert:** Wenn Sie die Karte weglassen (oder das Dashboard-Feld leer lassen), wird kein Modell-Gate hinzugefügt. Beispielkonfiguration ohne Durchsetzung eines Universal-Provider-Limits:

```text
glm-5=1
glm-4.7=3
```

<a id="per-connection-daily-request-cap-rpd"></a>

### Tägliche Anforderungsobergrenze pro Verbindung (`rpd`)

`rateLimitOverrides.rpd` begrenzt, wie viele Chatanfragen eine Verbindung pro Tag sendet. Stellen Sie es im Verbindungsmodal ein (** Ratenbegrenzung überschreibt → RPD** ) oder über API; `0` oder ein leeres Feld bedeutet keine Obergrenze:

```json
{ "rateLimitOverrides": { "rpd": 200, "rpdResetMode": "fixed", "rpdResetTime": "08:30" } }
```

- **Zurücksetzen:** `rolling` (Standard) zählt die letzten 24 Stunden; `fixed` beginnt einen neuen Tag um `rpdResetTime` (UTC, Standard `00:00`).
- **Fenster:** `rpdWindowHours` (1–24, Standard 24) verkürzt den Zeitraum, den die Obergrenze abdeckt. Das Rollen zählt so viele Stunden zurück. Zählt fest Fenster dieser Länge ab `rpdResetTime` und beginnt jeden Tag von dort neu: `5` von `00:00` wird um 05, 10, 15, 20 und 00 Uhr zurückgesetzt.
- **Was zählt:** Jeder an den Anbieter übergebene Chat-Versuch, fehlgeschlagene und Dashboard-Modelltests inklusive. Eine Anfrage, die die lokale Warteschlange ablehnt, gibt ihren Platz zurück.
- **An der Kappe:** Die Verbindung erhält `rate_limited_until` = beim nächsten Zurücksetzen und die Anfrage geht an ein anderes Konto oder Kombinationsziel. Wenn keine übrig bleibt, erhält der Client einen Ratenbegrenzungsfehler. Es handelt sich um eine lokale Weigerung: kein Leistungsschalterausfall, keine Modellsperre.
- **Kappe wechseln** hebt die Pause auf, die der alte geschrieben hat, und behält die Zählung bei. Eine vom Anbieter festgelegte längere Abklingzeit wird niemals verkürzt oder aufgehoben.
- **Neustart:** Zählungen werden in `key_value` (Namespace `rpdCounters`) gespeichert und innerhalb von 15 Sekunden und beim Herunterfahren geschrieben.

### Serialisierung von Kontingentanteil-Anfragen

Wenn ein Quota-Share-Dispatch auf eine Verbindung abzielt, die ein positives `max_concurrent` deklariert, werden gleichzeitige Anfragen an diese gesendet** Konto** werden über ein verbindungsspezifisches Semaphor (Schlüssel `qsconn:<connectionId>`) serialisiert: überschüssige Anfragen** in der Warteschlange warten** anstatt das Konto zu überschwemmen. Es ist** Fail-Open** Bei einer gesättigten Warteschlange oder einer Zeitüberschreitung wird — ohne einen Slot fortgesetzt, anstatt jemals eine zuteilbare Anfrage abzulehnen. Einschalten** Einstellungen → Resilience → Kontingentanteil pro Verbindung Parallelität** (`resilienceSettings.quotaShareConcurrencyLimit.enabled`, standardmäßig aktiviert). Ohne eine `max_concurrent` Obergrenze bleibt das Verhalten unverändert.

> Das Quota-Share-Routing-Gate (`selectQuotaShareTarget`, DRR + P2C) ist selbst ausfallsicher und _depriorisiert_ nur eine At-Cap-Verbindung — mit einem Single-Connection-Pool, den es nicht hart begrenzen kann, daher ist dieses Semaphor das, was tatsächlich die Flut enthält.

### Kombinierter, abklingzeitabhängiger Wiederholungsversuch

Für jede Combo-Strategie mit Ausnahme von Round-Robin, Fusion und Pipeline (sofern aktiviert) wartet eine Anfrage, die einen 429 für eine vorübergehende SHORT Abklingzeit kristallisieren würde, ab und sendet sie erneut, anstatt den 429 — zurückzugeben. Dies deckt TPM/RPM Fenster der Gemini-Klasse (~ 60 Sekunden Wiederholung nach) bei Multi-Modell-Combos ab, z. B. wenn beide Ziele einer 2-Modell-Combo ein Ratenlimit pro Modell erreichen. Begrenzt durch `comboCooldownWait` (`enabled`, `maxWaitMs`, `maxAttempts`, `budgetMs`) in** Einstellungen → Resilienz** ; `COMBO_COOLDOWN_WAIT_*` env vars legen die Standardeinstellungen fest, bis dort ein Wert gespeichert wird. Es wird nie auf `quota_exhausted` (bis Mitternacht gesperrt) oder auth/not-found Gründe gewartet. Wenn `comboTimeoutMs` festgelegt ist, beginnt eine Wartezeit, die nicht vor Ablauf dieser Frist beendet werden kann, nicht (#18998): Die Combo antwortet sofort mit ihrer Terminalantwort anstelle eines `COMBO_TIMEOUT` 504.

Ein Ziel, dessen Ziel erschöpft ist, während ein langsameres Ziel sich noch weigerte, ist bereits frei, sodass die Combo sofort eine zusätzliche Runde startet, anstatt auf das langsamere zu warten. Die zusätzliche Runde zählt nicht für `maxAttempts`, aber ihre Aufrufe zählen für `maxGlobalAttempts`. Wenn dies fehlschlägt, wird als nächstes auf die Ziele gewartet, die beim Start noch gesperrt waren, und diese Wartezeit zählt. Es gibt keine zusätzliche Runde, wenn keine Wartezeit zulässig ist oder wenn `comboTimeoutMs` weniger Zeit übrig lässt, als die letzte Runde benötigt hat.

Round-Robin verwendet diese Wartezeit immer noch für einen nativen Codex-Turn, der an eine Verbindung angeheftet ist.

Eine Kombination kann mit `config.comboCooldownWaitEnabled: false` deaktiviert werden. Nur das wörtliche `false` deaktiviert diese gemeinsamen Combo-Wartezeiten (Abklingzeit nach dem Versand und circuit-open/model-lock-Wartezeiten vor dem Versand) und ihre Verlängerung des Wartebudget-Timeouts. Fehlt oder `true` bleibt die globale Richtlinie erhalten; `true` kann das global deaktivierte Warten nicht aktivieren. Ein explizites `targetTimeoutMs` gewinnt immer noch. Durch diese Abmeldung ändert sich nichts an der separaten Wartezeit vor dem Versand des Native-Codex-Turn-Pins.

Das gleiche Gate deckt den Pre-Dispatch-Fall ab (#16319): Wenn jedes Ziel einer Combo übersprungen wird, bevor irgendein Versuch unternommen wird, weil sich das Modell in einer kurzen vorübergehenden Sperre befindet, wartet der Null-Versuchs-Pfad die Sperre unter denselben Obergrenzen ab und sendet erneut, anstatt auf ein `503 ALL_TARGETS_SKIPPED` ohne Hinweis zu antworten. Wenn keine Wartezeit zulässig ist (Obergrenze, Versuch oder Budget ausgeschöpft oder die Funktion deaktiviert), wird die Terminalantwort auf `429 rate_limit_error` aktualisiert und trägt `retry_after` / `reset_at` ab dem frühesten Ablauf der vorübergehenden Sperre; Kontingent-, Authentifizierungs- und nicht gefundene Sperren behalten den Hinweis-losen 503 bei.

```text
#16319 · comboCooldownWait · pre-dispatch (attempts = 0)
all targets skipped + transient model lockout:
  enabled ∧ 0 < waitMs ≤ maxWaitMs ∧ attempt < maxAttempts ∧ budgetLeftMs ≥ waitMs
    → wait → re-dispatch
  wait = false → HTTP 429 rate_limit_error
  retry_after / reset_at ← earliest transient lock expiry
quota_exhausted / auth_error / not_found / not_found_local:
  no transient hint → HTTP 503 ALL_TARGETS_SKIPPED
```

---

## 5. Zulassungssteuerung der Request-Warteschlange (v3.8.49 · Issue #6593)

**Geltungsbereich**: die lokale Rate-Limit-Warteschlange pro Provider+Verbindung (`open-sse/services/rateLimitManager.ts`, auf Basis von Bottleneck), eine Ebene unterhalb der drei oben beschriebenen Mechanismen.

**`maxWaitMs` begrenzt das Warten in der Warteschlange; `executionMaxWaitMs` begrenzt die Ausführung.**
Die beiden sind bewusst voneinander getrennt, und keiner der Werte speist den anderen.

`resilienceSettings.requestQueue.maxWaitMs` ist das **Budget für die Warteschlangen-Wartezeit**: Es deckt das Warten auf einen Provider-Slot und das anschließende Verweilen im Status QUEUED ab, und sein Timer wird in dem Moment gelöscht, in dem der Job den Status QUEUED verlässt und mit der Ausführung beginnt (`rateLimitManager.ts`, `wrappedFn`). Ein Request, der das Budget überschreitet, erreicht das Upstream-System nie. Standardwert 30000 ms, bereitgestellt von `DEFAULT_REQUEST_QUEUE_MAX_WAIT_MS` in `src/lib/resilience/settings.ts` und abgesichert durch `tests/unit/ratelimit-admission-control-6593.test.ts`, sodass eine Änderung daran diesen Test rot werden lässt, statt diesen Absatz still veralten zu lassen.

`resilienceSettings.requestQueue.executionMaxWaitMs` ist der Wert, den Bottleneck als `expiration` des Jobs erhält und dessen Timer erst nach dem Dispatch startet. Er ist eine letzte Absicherung für Executoren ohne eigenes Upstream-Timeout und wird auf das eigene Fetch-Start-Timeout des Executors angehoben, wenn dieses länger ist, sodass er eine gesunde, bereits laufende Antwort nicht abschneiden kann. Standardwert 600000 ms (10 Min.).

Das Einspeisen des Warteschlangen-Budgets in `expiration` war es, das nicht-inkrementelle Gateways früher mitten im Flug abbrach – sie laufen legitim minutenlang, bevor die ersten Bytes ankommen –, und es ist der Grund, warum ein Ablauf der `expiration` als `code: "RATE_LIMIT_EXECUTION_TIMEOUT"` (HTTP 504) gemeldet wird, während das Warteschlangen-Budget den Queue-Timeout-Code trägt. Beide Werte lassen sich über `RATE_LIMIT_MAX_WAIT_MS` / `RATE_LIMIT_EXECUTION_MAX_WAIT_MS` (Env) oder das Dashboard (**Einstellungen → Resilienz**) überschreiben. Beide werden bei der Normalisierung auf 1 ms–24 h begrenzt.

**Vorrang, für beide:** Die Env-Variable liefert nur den _Standardwert_. Ein in `resilienceSettings.requestQueue` persistierter Wert (Dashboard / API-Patch, gespeichert in `key_value`) hat Vorrang vor ihr, und ein verbindungsspezifischer `rateLimitOverrides.maxWaitMs` / `.executionMaxWaitMs` hat wiederum Vorrang davor. Das Setzen der Env-Variable bei einer Bereitstellung, die bereits einen persistierten Wert hat, ändert daher nichts – löschen oder aktualisieren Sie stattdessen die persistierte Einstellung.

Die Verweildauer in der Warteschlange wird durch `maxWaitMs` begrenzt; `maxQueueDepth` weiter unten begrenzt, wie viele Aufrufer gleichzeitig eingereiht sein dürfen.

**Im Body genannte Wiederholungen: Pacing vs. Sperrung.** Ein 429-Body kann eine eigene Wartezeit nennen (Gemini `RetryInfo.retryDelay`, Text „retry after Ns"), die `updateFromResponseBody` ausliest. Eine Wartezeit, die in das `maxWaitMs` der Verbindung passt, ist Pacing: Der Limiter leert sein Reservoir für diese Dauer, und eingereihte Aufrufe werden abgesendet, sobald es sich wieder auffüllt. Eine Wartezeit länger als `maxWaitMs` kann die Warteschlange nicht aussitzen – Gemini beantwortet ein erschöpftes Tageskontingent mit `retryDelay: "86399s"`. Der weitergereichte `Retry-After` auf dem neu aufgebauten 429 (#16528) lässt die Fallback-Engine das Modell bereits für dieses Zeitfenster sperren, aber den Limiter ebenfalls dafür zu pausieren, würde jeden Aufruf, der den Key vorzeitig erreicht (etwa nach einem Resilienz-Reset), trotzdem für das gesamte `maxWaitMs` blockieren. Stammt eine solche Wartezeit aus einem typisierten Google-`RetryInfo`-Detail (der Herkunft `google_rpc_retry_info`) und ist der Limiter des Keys bereits auf das Modell begrenzt (siehe `getLimiterKey`), wird aus dem 429 stattdessen eine Modellsperrung auf dieser Verbindung (`lockModelForLongBodyRetry` in `open-sse/services/rateLimitManager/bodyRetryPause.ts`, begrenzt auf 24 h), und der Limiter bleibt unpausiert. Die Kontoauswahl überspringt aufgrund dieser Sperre via `isModelLocked()`, und ebenso das Pre-Dispatch-Gate der Combo für Ziele, die an die Verbindung gepinnt sind. Bei antigravity, dessen Limiter pro Kontingentfamilie arbeitet, gilt die Sperre für das exakte Modell, wie auch seine anderen Kontingentsperren. Der vom Client angefragte Name wird ebenfalls gesperrt, wenn ein Alias ihn auf dieses Modell aufgelöst hat, weil diese Prüfungen den angefragten Namen verwenden; er wird exakt gesperrt (`lockExactModel`), sodass ein Alias, der eine antigravity-Kontingentfamilie oder einen codex-Geltungsbereich überschreitet, niemals das Eigene sperrt. Ein Freitext-Hinweis, ein untypisiertes `retryDelay` oder ein von der gesamten Verbindung geteilter Limiter behält die Pause bei. Wenn der Limiter, den der 429-Pfad gerade neu aufgebaut hat, tatsächlich pausiert, wird ein Aufrufer, dessen verbleibende Wartezeit in der Warteschlange vor der Pause endet, sofort mit dem Queue-Timeout-Code abgewiesen (`checkLimiterPause`), statt diese Zeit abzuwarten; das aufgezeichnete Ende wird verankert, bevor der Limiter gebaut wird, dort, wo Bottleneck seine Refresh-Uhr startet, und jede spätere Änderung am Reservoir vergisst es. Abgedeckt durch `tests/unit/rate-limit-long-body-retry-lockout.test.ts` und `tests/unit/rate-limit-body-retry-pause.test.ts`.

**`maxQueueDepth` — Opt-in-Zulassungsobergrenze (neu).** `resilienceSettings.requestQueue.maxQueueDepth` begrenzt, wie viele Requests gleichzeitig für eine Provider+Verbindung eingereiht (noch nicht abgesendet) sein dürfen. Wenn die Warteschlange bereits `maxQueueDepth` Requests enthält, wird ein neuer Request mit einem typisierten Fehler `code: "RATE_LIMIT_QUEUE_FULL"` schnell abgelehnt, **bevor** er überhaupt `limiter.schedule()` erreicht — die Ablehnung ist also günstig und erfolgt vor jeglicher nachgelagerter Prompt-Komprimierungs- / Übersetzungsarbeit für diesen Request. Standard `0` = deaktiviert, wodurch das bisherige Verhalten mit unbegrenzter Warteschlange erhalten bleibt; begrenzt auf 0–100000. Überschreiben via `RATE_LIMIT_MAX_QUEUE_DEPTH` (Env) oder `resilienceSettings.requestQueue.maxQueueDepth` (Dashboard/API-Patch).

Die Zulassungsprüfung selbst ist eine reine Funktion (`open-sse/services/rateLimitManager/admission.ts::checkQueueAdmission`), sodass sie ohne echten Bottleneck-Limiter unit-testbar ist.

> Das RFC, mit dem #6593 eröffnet wurde, schlug außerdem ein
> `bypassCompressionOnRateLimit`-Flag vor. Die
> `open-sse/services/compression/`-Pipeline dieses Repos ist eine
> Prompt-/Kontext-Komprimierung auf der ausgehenden LLM-Anfrage (`chatCore.ts`,
> rund um den `resolveCompressionSettings`/`selectCompressionStrategy`-Block),
> keine HTTP-Antwortkomprimierung auf synthetisierten 429-Bodies — es gibt
> keinen passenden Codepfad für ein wörtliches Bypass-Flag. Dieser
> Prompt-Komprimierungsschritt läuft zudem aktuell _vor_ `withRateLimit()` in
> der Request-Pipeline, sodass eine Umstellung, um ihn bei einer
> Queue-voll-Ablehnung zu überspringen, eine separate, größere Änderung ist als
> der Umfang dieses Issues; sie wurde hier bewusst **nicht** implementiert und
> bleibt als Follow-up offen, falls der CPU-Einsparungsgewinn das
> Umstellungsrisiko wert ist.

### Rate-Limit-Auto-Aktivierungs-Schutznetz & Verbindungsschutz (`rateLimitProtection`)

**Auto-Aktivierungs-Schutznetz** (`resilienceSettings.requestQueue.autoEnableApiKeyProviders`, Standard `true`):
Standardmäßig aktiviert OmniRoute automatisch den Rate-Limit-Warteschlangenschutz für alle aktiven API-Key-Provider-Verbindungen (`getProviderCategory(provider) === "apikey"`). Dadurch wird sichergestellt, dass eingehende Anfragen an ratenempfindliche Upstream-API-Keys über Bottleneck in eine Warteschlange gestellt und gedrosselt werden, statt in Upstream-429-Fehler auszuarten. Das Schutznetz kann über die Umgebungsvariable `RATE_LIMIT_AUTO_ENABLE` überschrieben werden (`false`/`0`/`off` deaktiviert, `true`/`1`/`on` erzwingt die Aktivierung), wobei diese Vorrang vor der persistierten Dashboard-Einstellung hat (**Einstellungen → Resilience** / `PATCH /api/resilience`).

**Semantik des verbindungsbezogenen `rateLimitProtection`:**
Der verbindungsbezogene Rate-Limit-Schutz wird über das boolesche Feld `rateLimitProtection` auf Provider-Verbindungen verfolgt (persistiert als `rate_limit_protection` in SQLite):

- **Explizit an (`rateLimitProtection === true`)**: Der Rate-Limit-Schutz ist für diese Verbindung explizit aktiviert, unabhängig von der Provider-Kategorie oder davon, ob das Auto-Aktivierungs-Schutznetz eingeschaltet ist.
- **Explizit aus (`rateLimitProtection === false`)**: Deaktiviert den expliziten Schutz, nimmt eine aktive API-Key-Verbindung jedoch **nicht** aus dem globalen Auto-Aktivierungs-Schutznetz heraus. In `reconcileEnabledConnections` (`open-sse/services/rateLimitManager.ts`) sind `false` und `undefined` äquivalent: Nur `rateLimitProtection === true` wird als explizites Override behandelt. Wenn `rateLimitProtection` `false` (oder nicht gesetzt) ist, erfüllt eine aktive API-Key-Verbindung weiterhin die Auto-Aktivierungs-Bedingung und bleibt Rate-Limit-geschützt.
- **Kein verbindungsbezogenes Opt-out**: Ein Operator kann aktuell nicht ausdrücken, dass „diese einzelne aktive API-Key-Verbindung ohne Rate-Limit-Warteschlangenschutz laufen muss“, während die Auto-Aktivierung für andere aktiv bleibt. Um API-Key-Verbindungen vollständig ohne Rate-Limit-Warteschlangen zu betreiben, muss das Schutznetz global deaktiviert werden (`RATE_LIMIT_AUTO_ENABLE=false` oder `resilienceSettings.requestQueue.autoEnableApiKeyProviders = false`).

**Unterstützte Schreibpfade:**

- **`POST /api/rate-limits`**: Der unterstützte Verwaltungs-Schreibpfad, um `rateLimitProtection` für eine Verbindung umzuschalten (`{ connectionId: string, enabled: boolean }`). Ein Aufruf mit `enabled: true` aktiviert den expliziten Schutz; ein Aufruf mit `enabled: false` entfernt den expliziten Schutz (aktive API-Key-Verbindungen bleiben jedoch durch das globale Schutznetz abgedeckt, wenn die Auto-Aktivierung eingeschaltet ist).
- **`PUT /api/providers/[id]`**: Akzeptiert bzw. ändert `rateLimitProtection` bewusst **nicht** (#11278). Das Aktualisieren von Provider-Verbindungsmetadaten über `PUT /api/providers/[id]` ändert niemals den persistierten Rate-Limit-Schutzstatus.

---

## 6. Watchdog für langsamen Stream-Durchsatz (#9709)

Der optionale `resilienceSettings.streamRecovery.throughputWatchdog` Guard erkennt einen Upstream, der immer noch Chunks sendet, aber eine Assistentenausgabe erzeugt, die unter der konfigurierten Nutzausgaberate liegt. Es unterscheidet sich bewusst vom Leerlauf-Timeout: Heartbeats und Metadaten setzen keinen Timer zurück und zählen nicht als Fortschritt. Es unterscheidet sich auch von der harten Versuchsfrist (#9153), die unabhängig von der Ausgabequalität eine absolute Sicherheitsobergrenze bleibt.

Der Watchdog benötigt eine Aufwärmphase, gefolgt von einem vollständigen Rollfenster, bevor er abbrechen kann. Es zählt Textdeltas aus Chat-Abschlüssen und -Antworten API Ausgabeereignissen (ein konservativer UTF-8 Byte-Proxy), ignoriert Nur-Nutzungs- und leere Ereignisse und setzt die Beurteilung aus, während Tool-Call- oder Reasoning-Ereignisse aktiv sind. Es ist standardmäßig deaktiviert und kann mit `STREAM_THROUGHPUT_WATCHDOG_ENABLED=true` aktiviert werden (dieser env-Wert setzt nur den Standard — ein gespeicherter boolescher `resilienceSettings.streamRecovery.throughputWatchdog.enabled` -Wert gewinnt; siehe den Hinweis zur Priorität „env-vs-dashboard“ oben in diesem Handbuch); Das Fenster, die Aufwärmphase, die Mindestrate und die minimale messbare Leistung werden durch die normale Normalisierungsschicht der Belastbarkeitseinstellungen begrenzt.

Wenn diese Option aktiviert ist, wird ein Watchdog-Abbruch nur auf den aktiven Upstream-Versuch angewendet. Vor allen für den Client sichtbaren Bytes kann der vorhandene frühe Wiederherstellungspfad für dasselbe Konto den Versuch erneut öffnen. Nach dem Commit wird der Stream nie blind wiedergegeben; Nur der bestehende sichere Mid-Stream-Fortsetzungsvertrag kann ein Suffix hinzufügen. Die Finalisierung erfolgt weiterhin einmalig, sodass die Nutzungsabrechnung und die Semaphorfreigabe nicht dupliziert werden.

---

## 7. Upstream-Status-Restatement (falsch angegebene Quotenfehler)

**Umfang:** ein Upstream-Gateway, das eine vorübergehende Kontingenterschöpfung mit dem falschen HTTP Status meldet.

**Zweck:** Korrigieren Sie eine irreführende Status- BEFORE Klassifizierung, damit nachgeschaltete Verbraucher (Fallback-Engine, Combo-Aggregation, die clientseitige Antwort) die tatsächliche Wiederholbarkeit des Fehlers erkennen.

Einige Gateways signalisieren die Erschöpfung TEMPORARY Kontingents mit einem nicht wiederholbaren HTTP Status. `agentrouter.org` gibt `403` (manchmal `400`) mit einem chinesischen Textkörper (`用户额度不足` / `额度不足`) anstelle des Standard `429` zurück. Clients wie Claude Code behandeln `403` als permanent und brechen die Sitzung ab. Ohne Korrektur würde die Fallback-Engine es als `AUTH_ERROR` und nicht als Quotenereignis klassifizieren.

**Durchführung:**

- Registrierungs- + -Matcher: `open-sse/config/upstreamStatusRestatement.ts` — eine Liste von Regeln pro Anbieter (`{id, fromStatuses, toStatus, textMarkers, excludeMarkers, defaultRetryAfterMs}`), die über `applyStatusRestatement()` abgeglichen werden.
- Aufrufseite: der `providerFailure:` Block in `open-sse/handlers/chatCore.ts` (etwa Zeile 3654), direkt nachdem `parseUpstreamError()` eine Upstream-Antwort mit einem Fehler HTTP Status (`!providerResponse.ok`) analysiert hat und bevor eine Klassifizierung ausgeführt wird, sodass jeder Downstream-Konsumenten den korrigierten Status sieht. Fehler, die in einen `200` SSE -Stream eingebettet sind, folgen einem separaten, späteren Stream-Parsing-Pfad und sind** nicht** Dieser Haken deckt heute — eine bekannte Einschränkung ab, die für den Fehlstatus des Agentrouters (der als Fehler HTTP Status angezeigt wird) noch nicht erforderlich ist.
- Wiederholungsberechtigung: `429` befindet sich in `RETRY_AFTER_ELIGIBLE_STATUSES` (`open-sse/services/combo/unavailableRetryGate.ts`), sodass ein erneuter Fehler ein echtes Wiederholungsfenster mit sich bringt, anstatt als toter `403` aufzutauchen.
- Das synthetische `60s` `defaultRetryAfterMs` (`upstreamStatusRestatement.ts`) ist nur das, was die angepasste Antwort sagt** Kunde** ; Es ist nicht selbst die interne cooldown/lockout Dauer — der Verbindung, die separat von dem Mechanismus gesteuert wird, der den angepassten Fehler tatsächlich behandelt (eskalierender Backoff der Verbindungsabklingzeit, §2, Basis `3s` für API-Schlüsselanbieter; oder Modellsperre, §3, für Anbieter von Kontingenten pro Modell wie agentrouter). Der Router kann früher als nach Ablauf des 60-s-Fensters, in dem er dem Client — absichtlichen Headroom ankündigt, für einen erneuten Versuch in Frage kommen, kein Fehler.

Permanente Fehler ( `无权访问模型` — des Agentrouters haben keinen Zugriff auf dieses Modell) werden NEVER neu formuliert: `excludeMarkers` legt ein Veto gegen die Regel ein, selbst wenn `textMarkers` zutrifft, sodass der Fehler seinen ursprünglichen Status behält und nichts ihn für immer wiederholt. Die übereinstimmende Anbieterklassifizierungsregel (`agentrouter-model-access-denied` in `open-sse/config/providerErrorRules.ts`: `reason: "auth_error"`, `scope: "model"`, eine `6h` deklarierte Basisabklingzeit) wird von `checkFallbackError` (`open-sse/services/accountFallback.ts`) _vor_ der generischen APIkey-Kategorie `FORBIDDEN` Early-Return, Gated auf `honorsRuleLockScope(provider)` (#10334 — derzeit agentrouter-exklusiv über die `HONORS_RULE_LOCK_SCOPE_PROVIDERS` Zulassungsliste in `providerErrorRules.ts`) konsultiert. Die deklarierte 6-Stunden-Abklingzeit der Regel fließt als `fallbackResult.baseCooldownMs` durch, speist aber weiterhin den bereits vorhandenen Sperrpfad pro Modellkontingent (`lockModelIfPerModelQuota()` / `recordModelLockoutFailure()`, von #10334 bis auf die Abklingzeitquelle unverändert): Sie wird wie jede andere Modellsperre auf das `mlSettings.maxCooldownMs` des Bedieners (Standard `1_800_000ms` / 30 Min.) beschränkt, und der _dauernde Sperrgrund_ bleibt der bereits vorhandene fest codierte `"forbidden"`, nicht der `"auth_error"` — der Regel, nur die Abklingzeit wird durchgängig berücksichtigt, nicht die Begründungszeichenfolge. Die Verbindung selbst bleibt aktiv; Geschwistermodelle auf derselben Verbindung sind davon nicht betroffen.

Neu formulierte Kontingentfehler (`额度不足`) erreichen eine Anbieterregel in der Produktion (`agentrouter-user-quota-exhausted`: `reason: "quota_exhausted"`, `scope: "connection"`, keine deklarierte Abklingzeit des eigenen — es gilt der skalierte Backoff-Standard der Persistenzschicht). Da #10334, `scope` und `ProviderErrorRuleMatch` IS Ende-zu-Ende verbrauchten, aber** nur** für Anbieter in der `HONORS_RULE_LOCK_SCOPE_PROVIDERS` -Zulassungsliste (`providerErrorRules.ts` — heute nur `"agentrouter"`, Gated via `honorsRuleLockScope()`). Für alle anderen Anbieter bleibt `scope` informativ, genau wie zuvor #10334. `checkFallbackError` zeigt den Geltungsbereich der übereinstimmenden Regel als `fallbackResult.ruleScope` an; `isAgentrouterConnectionQuotaScope()` (`src/sse/services/auth.ts`) ist der gemeinsame Schutz, der bestätigt, dass ein `ruleScope` wirklich sicher als verbindungsweites, sich selbst wiederherstellendes Signal anerkannt werden kann (Bereich `"connection"`, Grund `quota_exhausted`, niemals `permanent`, niemals `creditsExhausted` — eine Verteidigung gegen eine zukünftige Regel, die den Bereich `"connection"` mit einem permanenten Kontostatus koppelt). Zwei Verbraucher nennen es:

- **Beharrlichkeit** (`markAccountUnavailable()`, `src/sse/services/auth.ts`): Anstatt in den Passthrough-Anbieter zu fallen** pro Modell** Sperrzweig (Agentrouter ist `passthroughModels: true` → `hasPerModelQuota()` gibt `true` zurück), es gilt a** vorübergehende Verbindungsabklingzeit** — `testStatus: "unavailable"` + `rateLimitedUntil`, niemals ein Terminalstatus (`credits_exhausted`/`banned`/`expired`) —, sodass sich die Verbindung nach Ablauf der Abklingzeit selbst wiederherstellt, anstatt dass ein manuelles Zurücksetzen der Anmeldeinformationen erforderlich ist. Wird für Verbindungen mit `disableCooling: true` (#2997) übersprungen: Diese Opt-out-Funktion überspringt auch die Sperrung pro Modell, sodass die Verbindung weiterleitbar bleibt (siehe „Pro-Verbindung-Kühlungs-Opt-out“ weiter unten).
- **Combo-Routing bei gleicher Anforderung** (`applyComboTargetExhaustion()`, `open-sse/services/combo/targetExhaustion.ts`): Derselbe Wächter markiert die Verbindung zum speicherinternen `exhaustedConnections` Satz mit dem Schlüssel `${provider}:${connectionId}`. Dadurch wird nur ein verbleibendes SAME-REQUEST-Ziel übersprungen, das selbst bereits genau dieses `connectionId`_ auf seinem eigenen Zielobjekt trägt (`getExhaustedTargetSkipReason()`, `open-sse/services/combo/comboPredicates.ts`, `if (provider && connectionId)` vor der `exhaustedConnections` Suche). — eine einfache Modell-Listen-Kombination, bei der Geschwisterziele kein eigenes angeheftetes `connectionId` tragen und eines nur pro Versand aus dem `X-OmniRoute-Selected-Connection-Id` Header der Antwort aufgelöst wird und diese Schlüsselübereinstimmung nie trifft. Für diesen häufigen Fall besteht der eigentliche Schutz davor, dass ein verbleibender Zweig das gerade erschöpfte Konto wiederverwendet, aus NOT this Set — der darüber liegenden Persistenzschicht (das `rateLimitedUntil` der Verbindung liegt jetzt in der Zukunft), kombiniert mit demselben Schutz, `transientRateLimitedProviders` für den Fehler unterdrückt (siehe „Zweistufiges Design“ und den Codekommentar zum `isAgentrouterConnectionQuotaScope` Zweig in `targetExhaustion.ts`): Wenn dieses Set unmarkiert bleibt, `combo.ts`'s `allowRateLimitedConnection` force-allow (`open-sse/services/combo.ts:1005-1013`, `:2734-2738`) tritt NOT für die verbleibenden Zweige des Anbieters in Kraft, sodass der `rateLimitedUntil` Filter (`src/sse/services/auth.ts:1238`) der Anmeldeinformationsauswahl normal berücksichtigt wird und ein verbleibender Zweig entweder eine andere, noch geeignete Agentrouter-Verbindung auswählt oder fehlschlägt, da keine Anmeldeinformationen verfügbar sind — erzwingt nicht den Weg zurück zu der Verbindung, die dieser Zweig gerade abgekühlt hat.

### Zweistufiges Design: Statusanpassung, dann Klassifizierung

Status-Restatement (`upstreamStatusRestatement.ts`) und Anbieterklassifizierungsregeln (`open-sse/config/providerErrorRules.ts`, `providerRuleRegistry`) sind separate Register, die beide die Anbieter-ID und Textmarkierungen eingeben, aber an unterschiedlichen Orten ausgeführt werden und unterschiedlichen Zwecken dienen: Restatement schreibt den HTTP Status früh in `chatCore.ts` um; Klassifizierungsregeln wählen den Fallback `reason` aus und sperren `scope` (`model` / `provider` / `connection`) innerhalb von `checkFallbackError()` (`open-sse/services/accountFallback.ts`).

Klassifizierungsregeln sehen nur den vollständigen Fehler** Text** (erforderlich, um Body-Marker wie `额度不足` abzugleichen) für Anbieter, die in der `FULL_TEXT_RULE_PROVIDERS` Zulassungsliste in `providerErrorRules.ts` — aufgeführt sind, derzeit nur `"agentrouter"`. Für jeden anderen** Integrierter Katalog** Anbieter, `checkFallbackError` übergibt `getProviderErrorRuleMatch` nur den strukturierten Fehler (`{code, type}`), der für header/status/code-based -Regeln ausreicht, aber für Fließtextmarkierungen blind ist. Der Helfer `resolveRuleMatchBody()` führt diese Auswahl durch: vollständiger Fehlertext für Anbieter auf der Zulassungsliste, andernfalls der strukturierte Fehler. Hinzufügen eines** eingebaut** Anbieter für `FULL_TEXT_RULE_PROVIDERS` ist eine explizite Opt-In-Option pro Anbieter — ist vorhanden, sodass der Standardpfad für jeden Anbieter, der nicht auf der Liste steht, Byte für Byte unverändert bleibt.

Das `scope` einer Regel (`model` / `provider` / `connection`) ist ein von `FULL_TEXT_RULE_PROVIDERS` getrenntes Opt-in: `checkFallbackError` zeigt es nur als `fallbackResult.ruleScope` an, und nachgeschaltete Verbraucher erkennen es nur als etwas anderes als eine Informationsbezeichnung an, für Anbieter in der `HONORS_RULE_LOCK_SCOPE_PROVIDERS` Zulassungsliste in derselben Datei (gated über `honorsRuleLockScope()` — heute nur `"agentrouter"`). Unter „Angepasste Kontingentfehler“ oben erfahren Sie, was ein `scope: "connection"` Match tatsächlich bewirkt, wenn ein Anbieter auf dieser Zulassungsliste steht.

**Vom Bediener deklarierte #11104 — -Regeln umgehen beide Zulassungslisten.** Ein Operator kann zur Laufzeit über `settings.providerErrorRules` (`open-sse/config/providerErrorRules.ts::setOperatorProviderErrorRules`) eine Pro-Provider-Regel deklarieren, ohne diese Datei zu bearbeiten. Das Gating einer Operatorregel hinter `FULL_TEXT_RULE_PROVIDERS`/`HONORS_RULE_LOCK_SCOPE_PROVIDERS` — Zulassungslisten soll das schützen** Standard** Das Verhalten der integrierten Katalogregeln — würde den Einstellungsmechanismus für alle Anbieter außer den dort bereits aufgeführten inaktiv machen, da die Deklaration der Regel bereits das explizite Opt-in des Betreibers darstellt. `resolveRuleMatchBody()` und `honorsRuleLockScope()` prüfen beide zuerst `hasOperatorRuleForProvider()` : Ein Anbieter mit einer Operatorregel erhält den rohen Fehlertext und sein deklariertes `scope` wird berücksichtigt, unabhängig davon, ob es auch in einer der Zulassungslisten erscheint.

**Vom Betreiber deklarierte Regeln** (`OperatorProviderErrorRule`): Jede Regel verfügt über ein optionales `status` und ein optionales `match` (ein einfacher Teilstring des Fehlertexts ohne Berücksichtigung der Groß-/Kleinschreibung, niemals ein RegExp, daher kann es ReDoS verursachen) und muss mindestens eines der beiden festlegen. Wenn beide festgelegt sind, werden sie UND-verknüpft; Ein ausgelassenes Feld stimmt mit allem überein, also stimmt `{match: "insufficient_quota"}` mit jedem Status überein, der diesen Code trägt. Die erste übereinstimmende Regel gewinnt. `cooldownMs` akzeptiert bis zu 30 Tage; insgesamt höchstens 50 Regeln.

**Catch-All-Standardwerte** (`settings.providerErrorDefaults`, Opt-in, eingestellt über `setOperatorProviderErrorDefaults`): `{[provider]: {cooldownMs, scope?, reason?}}` mit `cooldownMs` von 1 Minute bis 30 Tage. Ein Standard gilt nur, wenn keine Operatorregel und keine integrierte Katalogregel übereinstimmt, und nur für die Fehler 402, 403, 408, 429 und 5xx. Request-Shape-Fehler (400, 404, 409, 413, 422) und reine 401-Fehler behalten ihre eigene Behandlung. Ohne explizites `reason` ergibt sich der Grund aus dem Status, genau wie `classifyError` es tut. Das Deklarieren eines Standardwerts gilt als Operatorregel für `hasOperatorRuleForProvider()`, daher wird sein `scope` (Standard `"connection"`) berücksichtigt. Die effektive Abklingzeit eines Standardwerts ist die längere Zeit von `cooldownMs` und dem Wiederholungshinweis des Anbieters (`Retry-After`, `x-ratelimit-reset` oder ein Reset-Hinweis im Textkörper, derselbe Hinweis, den die Engine berücksichtigt, wenn die Einstellung für die Verbindungsabklingzeit „Upstream-Wiederholungshinweise verwenden“ aktiviert ist). Ein Standardwert kann also einen kurzen Upstream-Hinweis verlängern, aber niemals einen echten Reset-Hinweis verkürzen. Eine explizite Operatorregel behält ihren genauen `cooldownMs` bei. Weder eine Regel noch eine Standardeinstellung umgeht die Verbindungsabklingzeitwächter in `markAccountUnavailable`: Eine aktive, längere Abklingzeit wird niemals verkürzt und ein Terminalstatus wird niemals überschrieben. Die integrierten Textdetektoren, die früher in `checkFallbackError` ausgeführt wurden (Credits erschöpft, Tageskontingent, Konto deaktiviert), haben weiterhin Vorrang für ihre eigenen Phrasen.

**Bekannte Lücke — `providerRuleRegistry` wird nie für HTTP 400 konsultiert.** Der `BAD_REQUEST` -Zweig von `checkFallbackError` klassifiziert den Status 400 vollständig über seine eigenen Musterarrays (`MODEL_ACCESS_DENIED_PATTERNS`, `CONTEXT_OVERFLOW_PATTERNS` usw. in `accountFallback.ts`) und kehrt zurück, bevor der darüber liegende `configuredRule`/`getProviderErrorRuleMatch` Zweig erreicht wird. Eine integrierte Katalogregel (oder eine Operatorregel) mit `status: 400` ist syntaktisch gültig, wird jedoch niemals ausgelöst. Keine vorhandene Regel zielt heute auf 400 ab, daher ist nichts in der Produktion betroffen —, aber eine zukünftige 400-Regel muss diesen Zweig zuerst berühren, was eine größere Änderung als das Hinzufügen einer Regel darstellt (sie klassifiziert 400 für jeden Anbieter neu, der bereits auf dem Muster-Array-Verhalten basiert) und außerhalb des Geltungsbereichs für das Hinzufügen einer Regel für einen einzelnen Anbieter liegt.

### Hinzufügen eines neuen Gateways mit fehlerhafter Kontingentangabe

1. Registrieren Sie ein Regelarray in `statusRestatementRegistry` (`open-sse/config/upstreamStatusRestatement.ts`). Halten Sie `textMarkers` anbieterspezifisch; Verwenden Sie niemals generische englische Ausdrücke wieder, die mit `CREDITS_EXHAUSTED_SIGNALS` (`open-sse/services/accountFallback.ts`) kollidieren.
2. Registrieren Sie optional Klassifizierungsregeln in `open-sse/config/providerErrorRules.ts` (`providerRuleRegistry`), um den richtigen Sperrbereich auszuwählen (`connection` für kontoweites Kontingent, `model` für Fehler pro Modell). Dieser Schritt wird in der Produktion nur für Anbieter wirksam, deren Regeln den vollständigen Fehlertext (Body-Marker) benötigen: Fügen Sie die Anbieter-ID zu `FULL_TEXT_RULE_PROVIDERS` in derselben Datei — hinzu, andernfalls übergibt `checkFallbackError` der Regel immer nur den strukturierten `{code, type}` -Fehler und eine Body-Text-Regel wird niemals mit Live-Verkehr übereinstimmen. Regeln, die nur auf `status`/`headers` passen (wie die von Opencode oder Minimax), benötigen dieses Opt-in nicht. Wenn die Regel `scope: "connection"` deklariert und die Absicht eine tatsächliche verbindungsweite Abklingzeit plus Combo -style Skip `isAgentrouterConnectionQuotaScope()` gleicher Anforderung `src/sse/services/auth.ts` nicht nur eine Informationsbezeichnung) ist, fügen Sie `open-sse/services/combo/targetExhaustion.ts` Anbieter-ID separat zu `HONORS_RULE_LOCK_SCOPE_PROVIDERS` in derselben `applyComboTargetExhaustion()` — `markAccountUnavailable()`. Ohne sie fließt `scope` immer noch durch `fallbackResult.ruleScope`, aber es wirkt sich nichts darauf aus.
3. Fügen Sie Unit-Tests hinzu, `tests/unit/upstream-status-restatement.test.ts` und `tests/unit/agentrouter-error-rules.test.ts` widerspiegeln (einschließlich der nicht-permanenten/not-creditsExhausted-Guards und — wenn der Anbieter die Zulassungsliste — benötigt, einen Test, der bestätigt, dass `resolveRuleMatchBody()` den vollständigen Text nur für diesen Anbieter zurückgibt).

Es sind keine Änderungen an `chatCore.ts`, `classifyError` oder Combo erforderlich.

#### Egress-Bucket-Sperre (#10880)

Anbieter in `EGRESS_BUCKETED_LOCK_PROVIDERS` (Opencode-Familie) werden als IP-Bucket-Upstream behandelt (die Opencode-Free-Stufe ist IP-Bucket, nicht Account-Bucket — siehe #9611): ein status-429 -klassifiziertes `quota_exhausted`** oder** `rate_limit_exceeded` kühlt jede auf der Zulassungsliste stehende Verbindung ab, deren letzter bekannter Ausgang IP mit dem der fehlgeschlagenen Verbindung übereinstimmt, bevor die Rotation sie ausprobieren kann, — und vermeidet N-1 garantiert fehlgeschlagene Upstream-Aufrufe (gleiche Form wie #10460/#10525). `rate_limit_exceeded` ist absichtlich eingebunden: Auf dem `markAccountUnavailable` Pfad stimmen die Opencode-spezifischen Regeln nie überein (kein headers/body wird an `checkFallbackError` übergeben, Opencode nicht in `FULL_TEXT_RULE_PROVIDERS`), sodass ein 429, dessen Körper den Abonnement-Kontingenttext („monatliches Nutzungslimit erreicht“) trägt, durch den Quotentext-Fallback (`buildSubscriptionQuotaFallback`, `accountFallback.ts`; 1 Stunde Abklingzeit) `quota_exhausted` klassifiziert wird, bevor die `status_429` Regel jemals erreicht wird — während ein quotentextfreier 429 (einfache Ratenbegrenzung) klassifiziert über die `status_429` Regel als `rate_limit_exceeded` und kühlt die IP Familie dennoch ab. Für einen Anbieter auf der Zulassungsliste ist ein IP-Bucket-Ratenlimit das gleiche Signal wie ein erschöpftes Kontingent. Ehrliche Grenzen:

- **Beste Leistung** : Die Sperre löst den letzten bekannten `egress_ip` der Verbindung von `proxy_logs` auf (24-Stunden-Fenster, synchron, kein Cache). Kalter Cache (Ausgang IP nie geprüft) oder keine Zeile → Die fehlerhafte Verbindung wird immer noch vom Zweig gekühlt (wie heute aufgezeichnet), nur ist kein Geschwister gesperrt.
- **Niemals terminal** : Die Abklingzeit ist ein erneuerndes Quotenfenster (`testStatus: "unavailable"`); Ein dauerhafter Zustand wird niemals aus einem Signal auf IP-Ebene abgeleitet. `disableCooling` -Verbindungen überspringen den Zweig vollständig.
- **Sperren Sie Granularitätsänderungen für die Familie auf der Zulassungsliste** : Dies ist eine Bereichsänderung, nicht nur eine Geschwisteroptimierung. Opencode ist ein `passthroughModels` -Anbieter, daher führte ein 429 vor diesem Zweig zu einer Sperrung pro Modell. Es erzeugt jetzt eine Verbindungsabklingzeit — auch für einen Operator, der eine einzelne Verbindung ohne Geschwister betreibt. Das ist die Granularität, die die Opencode-Regeltabelle bereits für korrekt erklärt (`scope: "connection"`, `providerErrorRules.ts`), die bisher jedoch nie berücksichtigt wurde, da Opencode nicht in `HONORS_RULE_LOCK_SCOPE_PROVIDERS` enthalten ist. Der Zweig schreibt die Abklingzeit der fehlgeschlagenen Verbindung + `backoffLevel` selbst, spiegelt den verbindungsbezogenen Agentrouter-Zweig wider und gibt — zurück, dass der pro-Modell-Block und der generische Pfad unten nie erreicht werden.
- **Combo inklusive** : Wie der Agentrouter-Zweig ignoriert der Bereich absichtlich die `persistUnavailableState`/`isCombo` -Herabstufung, die ein Combo-Aufrufer auf einen 429 anwendet. Eine Sperrung pro Modell ist keine schwächere Form dieses Bereichs, es ist die falsche Einheit: Sie sagt nichts über den erschöpften IP aus, sodass die Combo-Rotation weiterhin einen garantiert fehlgeschlagenen Anruf pro Geschwister verbrennen würde.
- **Sicherheit für Geschwister** : Ein Geschwister, das bereits im Endstadium ist (banned/credits_exhausted) oder sich bereits in einer längeren Abklingzeit befindet, wird niemals überschrieben.
- **Exklusive Zulassungsliste** : Die Erweiterung `EGRESS_BUCKETED_LOCK_PROVIDERS` ist eine ausdrückliche Entscheidung des Eigentümers. keine generische Verkabelung (Muster #10334/#10419). Die Geschwisterabfrage bindet dieselbe Zulassungsliste, anstatt sie als SQL Literal zu wiederholen, sodass die Erweiterung eine einzeilige Änderung bleibt.
- **Ausgangs- IP -Rotation, beide Richtungen** : Das Suchfenster (24 Stunden) ist viel breiter als der Egress-IP-Cache TTL (5 Minuten), daher ist „letzte bekannte IP“ der Verlauf und nicht der aktuelle Status. Wenn sich der Proxy einer Verbindung innerhalb des Fensters dreht, kann die Sperre auftreten** vermissen** ein wirklich geteiltes IP (das aufgezeichnete IP ist das neue, unerschöpfte) — und symmetrisch kann es sein** Kühlen Sie ein Geschwisterkind ab, das inzwischen weggedreht ist** aus dem erschöpften IP. Der zweite Fall kostet das Geschwister ein Abklingzeitfenster; Beides sind akzeptierte Best-Effort-Grenzwerte einer historienbasierten Suche.
- **Kosten** : zwei begrenzte Scans von `proxy_logs` (fenstergefiltert über `idx_pl_timestamp`), nur mit einer Frequenz von 429. Kein neuer Index (Migration 134 YAGNI). Gemessen an einer realen DB -Kopie mittlerer Größe; Eine Instanz mit hohem Durchsatz enthält proportional mehr Zeilen im selben Fenster.

---

## Weitere Resilienzfunktionen

- **22 Routing-Strategien** (Priorität, gewichtet, Round-Robin, Kontext-Relay, Fill-First, P2C, zufällig, am wenigsten verwendet, kostenoptimiert, Reset-fähig, Reset-Fenster, Ablauf-zuerst, Headroom, Quotengewichtet, strikt-zufällig, automatisch, lkgp, kontextoptimiert, Cache-optimiert, Fusion, Pipeline, Jev) — siehe [AUTO-COMBO.md](../routing/AUTO-COMBO.md).
- **Reset-fähiges Routing** (v3.8.0) — priorisiert Verbindungen nach der Zeit zum Zurücksetzen des Kontingents.
- **Verschlechterung des Hintergrundmodus** — Eine Responses API Anfrage, die Chat-Abschlüsse durchläuft, verliert `background: true` und wird synchron mit einer Warnung im Protokoll abgeschlossen. Anbieter, die den Responses API direkt nutzen, unterstützen ihn noch nicht: siehe [Fehlerbehebung](../guides/TROUBLESHOOTING.md#responses-api-background-true-fails-or-is-ignored).
- **Dynamische Erkennung der Werkzeuggrenzen** — zieht sich von Anbietern zurück, wenn Grenzwerte für die Werkzeuganzahl erreicht werden.
- **Notfall-Fallback** — wird von `OMNIROUTE_EMERGENCY_FALLBACK` gesteuert; Operatoren können es auf der Seite „Feature Flags“ ohne Neustart überschreiben. Combo-Ziele und automatisierte Tests (Dashboard-Kontotest, Combo-Live-Test, Bewertungen) nehmen es nie an, daher meldet ein Test den eigenen Fehler des getesteten Kontos.

---

## Wenn OmniRoute selbst nicht erreichbar ist

Der Leistungsschalter des Anbieters, die Verbindungsabklingzeit und die Modellsperre laufen alle im Gateway. Wenn der Client das Gateway nicht erreichen kann, erhält er einen Verbindungsfehler. OmniRoute kann diesen Fehler nicht abfangen. Der Client entscheidet, ob er es erneut versucht und welche Meldung angezeigt wird.

OmniRoute schlägt schnell fehl und liefert kein automatisches clientseitiges Fallback. Durch das direkte Senden von Anfragen an einen Anbieter bei Ausfall des Gateways würden Budgets, wichtige Richtlinien, Leitplanken und Anforderungsprotokolle übersprungen und das eigene Anbieterkonto des Benutzers ohne Vorankündigung belastet. Um einen Client ohne OmniRoute zu verwenden, schalten Sie ihn explizit um:

- `omniroute config disconnect claude` (oder `codex`) verweist den Client zurück auf seinen eigenen Anbieter. Es funktioniert, wenn das Gateway gestoppt ist: Es bearbeitet nur die Konfigurationsdatei des Clients und verwendet die Sicherungen in `<DATA_DIR>/backups/<tool>/` wieder.
- `omniroute config reconnect claude` (oder `codex`) verweist den Client mit den während der Verbindung gespeicherten Einstellungen zurück auf OmniRoute.

- `GET /api/health` prüft die Lebendigkeit ohne Authentifizierung.
- `GET /api/health/ping` prüft die Bereitschaft, einschließlich der Frage, ob die Datenbank antwortet.
- `GET /api/monitoring/health` bietet authentifizierten Anrufern einen tieferen Gesundheitsüberblick.
- `omniroute launch <tool>` prüft `/api/monitoring/health` bevor der Client gestartet wird. Es kann ein lokales Gateway automatisch starten. Bei `--no-start` führt ein nicht erreichbares Gateway zu `GatewayUnreachable` und dem Exit-Code `69`.

Um einen Client von OmniRoute zu trennen, folgen Sie [Clientkonfiguration wiederherstellen](../guides/UNINSTALL.md#revert-client-configuration).

---

## Debugging

- Eine Weighted-Combo antwortet mit `503 all_targets_cooling_down` (`Retry-After` gesetzt, `diagnostics.excluded` listet jedes Ziel mit `model_lockout` / `circuit_open` / `provider_cooldown` / `unavailable`) → der Pool ist konfiguriert und verbunden, jedes Ziel ist lediglich durch einen Resilienz-Timer ausgeschlossen; die Warnung `[COMBO] Weighted selection: every target excluded before dispatch — …` nennt die Gründe und die verbleibenden Sekunden. Ein `404 no_executable_targets` derselben Combo bedeutet, dass kein Resilienz-Timer beteiligt war (nichts auszuführen, oder jedes Konto hat die Verfügbarkeitsprüfung nicht bestanden). Implementiert in `open-sse/services/combo/pinRecovery.ts` aus den in `targetResolution.ts` gesammelten Ausschlüssen.
- Alle Schlüssel eines Providers übersprungen → sowohl den Circuit-Breaker-Status ALS AUCH `rateLimitedUntil`/`testStatus` jeder Verbindung prüfen.
- Provider nach dem Reset-Fenster dauerhaft ausgeschlossen → Code liest das rohe `state` statt `getStatus()`/`canExecute()`.
- Ein Schlüssel schlägt fehl, andere sollten funktionieren → Connection-Cooldown dem Circuit Breaker vorziehen.
- Nur ein Modell schlägt fehl → Model-Lockout dem Connection-Cooldown vorziehen.
- Status sollte sich von selbst erholen, tut es aber nicht → auf einen zukünftigen Zeitstempel prüfen + auf einen Lesepfad, der abgelaufenen Status aktualisiert. Permanente Status erfordern manuelle Änderungen.

---

## Bestätigte Nichtverfügbarkeit des Modells

`MODEL_AVAILABILITY_EVIDENCE_ENABLED` ist standardmäßig deaktiviert und kann ohne Neustart aktiviert werden. Es gilt für persistente Single-Key- OpenAI -Verbindungen und kompatible Verbindungen mit einem überprüfbaren Upstream-Chat-Abschluss- oder Antwort-Endpunkt. Ein expliziter HTTP 404 muss das genaue Modell identifizieren, das an den Upstream gesendet wird. Zwei unabhängige Anfragen innerhalb von 24 Stunden bestätigen die Abwesenheit dieser Verbindung, Revision, dieses Endpunkts und Modells. Die Bestätigung erlischt 30 Tage nach der zweiten Beobachtung. Eine erfolgreiche Antwort, die für denselben Bereich akzeptiert wird, löscht ihn, und Änderungen an Anmeldeinformationen oder Endpunkten verleihen der aktualisierten Verbindung eine neue Revision. Sonden können das Modell weiterhin überprüfen und ihre Fehler tragen nicht zur Bestätigung bei.

Das Routing überspringt bestätigte Ziele und kann dennoch eine andere Verbindung oder ein anderes Kombinationsziel auswählen. Wenn aufgrund der bestätigten Abwesenheit kein Ziel mehr berechtigt ist, gibt der Direktchat `404 model_not_found` zurück. Der Ablauf liefert niemals einen clientseitigen `Retry-After`. Katalogsichtbarkeit und normale Abklingzeiten werden separat verwaltet.

<a id="runtime-state--agent-quick-reference"></a>

## Kurzreferenz zum Laufzeitstatus — Agenten

> Wörtlich aus `AGENTS.md` → „Resilience Runtime State“ (PR #12743) verschoben, damit der Agentenleitfaden unter dem Kontextbudget von 40.000 bleibt. Es handelt sich um die komprimierte, dem Agenten zugewandte Ansicht der obigen Abschnitte; Die nummerierten Abschnitte bleiben die vollständige Referenz.

OmniRoute verfügt über drei verwandte, aber unterschiedliche Mechanismen für vorübergehende Ausfälle. Halten Sie ihren Bereich beim Debuggen des Routing-Verhaltens getrennt. Eine Übersichtskarte finden Sie im [3-Ebenen-Resilienzdiagramm](../diagrams/exported/resilience-3layers.svg) (Quelle: [diagrams/resilience-3layers.mmd](../diagrams/resilience-3layers.mmd) ).

### Leistungsschalter des Anbieters

**Umfang** : gesamter Anbieter, z. B. `glm`, `openai`, `anthropic`.

**Zweck** : Stoppen Sie das Senden von Datenverkehr an einen Anbieter, der auf upstream/service Ebene wiederholt ausfällt, damit ein fehlerhafter Anbieter nicht jede Anfrage verlangsamt.

**Durchführung** :

- Kernklasse: `src/shared/utils/circuitBreaker.ts`
- Chat- gate/execution -Verkabelung: `src/sse/handlers/chatHelpers.ts`, `src/sse/handlers/chat.ts`
- Laufzeitstatus API: `src/app/api/monitoring/health/route.ts`
- Geteilte Wrapper: `open-sse/services/accountFallback.ts`
- Persistierte Statustabelle: `domain_circuit_breakers`

**Staaten** (4 — `src/shared/utils/circuitBreaker.ts`):

- `CLOSED`: Normaler Verkehr ist erlaubt.
- `DEGRADED`: Frühwarnband- — Ausfälle haben die Verschlechterungsschwelle, aber noch nicht die Unterbrecherschwelle überschritten; Der Verkehr fließt immer noch, Dashboards zeigen die Warnung an. Ein gültiger Verbindungstest oder ein stilles Fenster ohne neuen Fehler gibt es an `CLOSED` zurück (`docs/architecture/RESILIENCE_GUIDE.md` hat das Fenster).
- `OPEN`: Anbieter ist vorübergehend gesperrt; Anrufer erhalten eine Provider-Circuit-Open-Antwort oder ein Combo-Routing springt zu einem anderen Ziel.
- `HALF_OPEN`: Reset-Timeout ist abgelaufen; Erlauben Sie eine Sondenanfrage. Erfolg schließt den Leistungsschalter, Misserfolg öffnet ihn wieder.

**Standardeinstellungen** (`open-sse/config/constants.ts` → `PROVIDER_PROFILES`, verbraucht über `DEFAULT_RESILIENCE_SETTINGS.providerBreaker` in `src/lib/resilience/settings.ts` → `getCircuitBreaker(provider, …)` in `src/sse/handlers/chatHelpers.ts`). Der Whole-Provider-Breaker läuft auf `circuitBreakerThreshold` / `circuitBreakerReset`:

| Profil         | verschlechtert sich bei | öffnet um (`circuitBreakerThreshold`) | zurücksetzen (`circuitBreakerReset`) |
| -------------- | ----------------------: | ------------------------------------: | -----------------------------------: |
| OAuth          |                     `5` |                                   `8` |                                `60s` |
| API -Schlüssel |                     `7` |                                  `12` |                                `30s` |

Ein `local` Profil (`2` failed / `15s`) existiert auch in `PROVIDER_PROFILES`, ist jedoch nicht mit dem Breaker verbunden: `buildProviderProfile()` (`open-sse/services/accountFallback.ts`) akzeptiert nur `oauth` oder `apikey` und `getProviderCategory()` (`open-sse/config/providerRegistry.ts`) gibt eines dieser beiden zurück (nicht registrierte Anbieter erhalten `apikey`).

`PROVIDER_PROFILES` definiert auch `providerFailureThreshold` (10/15/2), `providerFailureWindowMs` (15/30/5 min) und `providerCooldownMs` (5/10/1 min) — OAuth/API key/local, wobei die lokalen Werte aus dem gleichen Grund wie oben inert sind: Diese bestimmen die** Fenstertor des globalen Opt-in-Anbieter-Cooldowns** (`PROVIDER_COOLDOWN_ENABLED`, Standardeinstellung aus) — Ein Eintrag auf Anbieterebene in `open-sse/services/providerCooldownTracker.ts` zählt nur als Kühlung, nachdem `providerFailureThreshold` innerhalb `providerFailureWindowMs` ausfällt, und kühlt dann für `providerCooldownMs` ab. Sie sind NOT die Schwellenwerte des aktiven Leistungsschalters — passen sie nicht an, um das Verhalten des Leistungsschalters zu erwarten. Jeder Standardwert kann durch die Umgebungsvariablen `OMNIROUTE_PROVIDER_BREAKER_*` und `OMNIROUTE_CIRCUIT_BREAKER_*` überschrieben werden. Die laufzeitgenaue Referenztabelle befindet sich in `docs/architecture/RESILIENCE_GUIDE.md`.

Nur Fehlerstatus auf Anbieterebene sollten den Anbieterschalter auslösen:

```ts
(408, 500, 502, 503, 504);
```

Lösen Sie bei normalen account/key/model Fehlern wie den meisten `401`, `403` oder `429` Fällen nicht den Leistungsschalter für den gesamten Anbieter aus. Diese gehören normalerweise zur Verbindungsabklingzeit oder zur Modellsperre. Ein generischer API-Schlüsselanbieter `403` sollte wiederherstellbar sein, es sei denn, er wird als Terminal- provider/account Fehler eingestuft.

Der Breaker verwendet Lazy Recovery und keinen Hintergrund-Timer. Wenn `OPEN` abläuft, aktualisieren Lesevorgänge wie `getStatus()`, `canExecute()` und `getRetryAfterMs()` den Status auf `HALF_OPEN`, sodass Dashboards und Combo-Kandidaten-Builder einen abgelaufenen Anbieter nicht für immer ausschließen.

### Abklingzeit der Verbindung

**Umfang** : ein Anbieter connection/account/key.

**Zweck** : Überspringen Sie vorübergehend eine fehlerhafte key/account während Sie anderen Verbindungen für denselben Anbieter erlauben, weiterhin Anfragen zu bearbeiten.

**Durchführung** :

- Write/update Pfad: `src/sse/services/auth.ts::markAccountUnavailable()`
- Konto selection/filtering: `src/sse/services/auth.ts::getProviderCredentials...`
- Abklingzeitberechnung: `open-sse/services/accountFallback.ts::checkFallbackError()`
- Einstellungen: `src/lib/resilience/settings.ts`

Wichtige Felder bei Provider-Anbindungen:

```ts
rateLimitedUntil;
testStatus: "unavailable";
lastError;
lastErrorType;
errorCode;
backoffLevel;
```

Während der Kontoauswahl wird eine Verbindung übersprungen, während:

```ts
new Date(rateLimitedUntil).getTime() > Date.now();
```

Abklingzeiten sind ebenfalls faul: Wenn `rateLimitedUntil` in der Vergangenheit liegt, wird die Verbindung wieder aktiv. Bei erfolgreicher Verwendung löscht `clearAccountError()` `testStatus`, `rateLimitedUntil`, Fehlerfelder und `backoffLevel`.

Standardverhalten der Verbindungsabklingzeit:

- OAuth Basis-Abklingzeit: `5s`.
- Abklingzeit der API-Schlüsselbasis: `3s`.
- Der API-Schlüssel `429` sollte Upstream-Wiederholungshinweise (`Retry-After`, Reset-Header oder analysierbarer Reset-Text) bevorzugen, sofern verfügbar.
- Wiederholte behebbare Fehler nutzen einen exponentiellen Backoff:

```ts
baseCooldownMs * 2 ** failureIndex;
```

Der Anti-Thundering-Herd Guard verhindert, dass gleichzeitige Fehler auf derselben Verbindung die Abklingzeit wiederholt verlängern oder `backoffLevel` doppelt erhöhen.

Endzustände sind keine Abklingzeiten. `banned`, `expired` (das erst nach N begrenzten Wiederholungsversuchen über `EXPIRED_RETRY_MAX` zum Terminal wird) und `credits_exhausted` sollen nicht verfügbar bleiben, bis sich credentials/settings ändert oder ein Operator sie zurücksetzt. Überschreiben Sie keine Endzustände mit einem vorübergehenden Abklingzustand.

### Modellsperre

**Umfang** : Anbieter + -Verbindung + -Modell.

**Zweck** : Vermeiden Sie die Deaktivierung einer gesamten Verbindung, wenn nur ein Modell nicht verfügbar oder das Kontingent für diese Verbindung begrenzt ist.

Beispiele:

- Modellkontingentanbieter, `429` zurückgeben.
- Lokale Anbieter geben `404` für ein fehlendes Modell zurück.
- Anbieterspezifische mode/model -Berechtigungsfehler, z. B. ausgewählte Grok Modi.

Die Modellsperre befindet sich in `open-sse/services/accountFallback.ts` und ermöglicht, dass dieselbe Verbindung weiterhin andere Modelle bedient.

### Debugging-Anleitung

- Wenn alle Schlüssel für einen Anbieter übersprungen werden, überprüfen Sie den Breaker-Status des Anbieters und `rateLimitedUntil`/`testStatus` jeder Verbindung.
- Wenn ein Anbieter nach dem Zurücksetzen-Fenster dauerhaft ausgeschlossen erscheint, prüfen Sie, ob der Code rohes `state` liest, anstatt `getStatus()`/`canExecute()` zu verwenden.
- Wenn ein Anbieterschlüssel ausfällt, andere aber funktionieren sollten, bevorzugen Sie die Verbindungsabklingzeit gegenüber dem Anbieterunterbrecher.
- Wenn nur ein Modell ausfällt, bevorzugen Sie die Modellsperre gegenüber der Verbindungsabklingzeit.
- Wenn sich ein Status selbst wiederherstellen soll, sollte er über ein zukünftiges timestamp/reset Timeout und einen Lesepfad verfügen, der den abgelaufenen Status aktualisiert. Permanente Status erfordern manuelle Anmeldeinformationen oder Konfigurationsänderungen.

---

## TLS-Fingerprinting & Stealth

Providerspezifische Stealth-Funktionen (JA3/JA4, CCH, Obfuskation) sind separat dokumentiert — siehe `docs/security/STEALTH_GUIDE.md` (Git; nicht in `/docs` kompiliert).

---

## Resilienztests (Phase 8 · Block C)

Über Unit-Tests für die Resilienzlogik hinaus prüfen drei Tests die Laufzeit unter
realen Stress-/Fehlerbedingungen (alle Integration/Nightly — keiner blockiert PRs):

| Test          | Was                                                                                                                                                                                         | Ausführen                                |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Chaos         | Ein Fake-Upstream-Node injiziert echte Latenz/Reset/Timeout/503; validiert, dass der Circuit Breaker öffnet/sich erholt und `checkFallbackError` 503 als behebbaren Fallback klassifiziert. | `RUN_CHAOS_INT=1 npm run test:chaos`     |
| Heap-Wachstum | ~500 Streams pro `createSSEStream` unter `--expose-gc`; schlägt fehl, wenn der Heap über die Obergrenze wächst (OOM-Schutz #3069).                                                          | `npm run test:heap`                      |
| k6-Soak       | Dauerlast gegen `/api/monitoring/health`; p95-/Fehler-Schwellenwerte.                                                                                                                       | `k6 run tests/load/k6-soak.js` (nightly) |

Orchestriert durch `.github/workflows/nightly-resilience.yml` (Cron + Dispatch). Im
standardmäßigen `test:integration` überspringen sich Chaos und Heap selbst (ohne `RUN_CHAOS_INT`/`--expose-gc`).

---

## Siehe auch

- [Architekturleitfaden](./ARCHITECTURE.md) — Systemarchitektur und Interna
- [Benutzerhandbuch](../guides/USER_GUIDE.md) — Provider, Kombos, CLI-Integration
- [Auto-Combo-Engine](../routing/AUTO-COMBO.md) — 16-Faktor-Bewertung, Moduspakete
