# Management Authentication (Svenska)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/MANAGEMENT-AUTH.md) · 🇪🇹 [am](../../../am/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇦 [ar](../../../ar/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇿 [az](../../../az/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇬 [bg](../../../bg/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇩 [bn](../../../bn/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇦 [bs](../../../bs/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇿 [cs](../../../cs/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇰 [da](../../../da/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇪 [de](../../../de/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇷 [el](../../../el/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇸 [es](../../../es/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇪 [et](../../../et/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇷 [fa](../../../fa/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇮 [fi](../../../fi/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇷 [fr](../../../fr/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇪 [ga](../../../ga/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [gu](../../../gu/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ha](../../../ha/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇱 [he](../../../he/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [hi](../../../hi/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇷 [hr](../../../hr/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇺 [hu](../../../hu/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇲 [hy](../../../hy/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇩 [id](../../../id/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ig](../../../ig/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇹 [it](../../../it/docs/guides/MANAGEMENT-AUTH.md) · 🇯🇵 [ja](../../../ja/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇪 [ka](../../../ka/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇭 [km](../../../km/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [kn](../../../kn/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇷 [ko](../../../ko/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇹 [lt](../../../lt/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇻 [lv](../../../lv/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ml](../../../ml/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [mr](../../../mr/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇾 [ms](../../../ms/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇹 [mt](../../../mt/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇲 [my](../../../my/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇵 [ne](../../../ne/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇱 [nl](../../../nl/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇴 [no](../../../no/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [or](../../../or/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [pa](../../../pa/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇭 [phi](../../../phi/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇱 [pl](../../../pl/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇹 [pt](../../../pt/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇴 [ro](../../../ro/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇺 [ru](../../../ru/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇰 [si](../../../si/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇰 [sk](../../../sk/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇮 [sl](../../../sl/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇸 [sr](../../../sr/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇪 [sw](../../../sw/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ta](../../../ta/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [te](../../../te/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇭 [th](../../../th/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇷 [tr](../../../tr/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇰 [ur](../../../ur/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇿 [uz](../../../uz/docs/guides/MANAGEMENT-AUTH.md) · 🇻🇳 [vi](../../../vi/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [yo](../../../yo/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/MANAGEMENT-AUTH.md)

---

OmniRoute har** fyra legitimationsfamiljer** som kan auktorisera förvaltningsvägar. De är inte utbytbara. Inferens API-nycklar (`sk-…`) gör det** inte** hantera servern såvida de inte uttryckligen beviljats `manage` eller `admin` scope.

Kanonisk implementering: `src/lib/api/requireManagementAuth.ts`.

| Inloggningsuppgifter  | Typisk form                         | Skapat var                                                  | Avsedd användning            | Ledningsförmåga                                                                                                  |
| --------------------- | ----------------------------------- | ----------------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Dashboard JWT session | `auth_token` kaka                   | Inloggning på instrumentpanelen                             | Webbläsare UI                | Fullständig hantering av instrumentpanelen, med förbehåll för CSRF, lokalitet och regler för alltid skyddad rutt |
| CLI maskin-id-token   | intern / lokal                      | CLI bootstrap (`omniroute` på samma maskin)                 | Lokal CLI                    | Endast lokal ledning                                                                                             |
| Scoped Access Token   | `oma_live_…`                        | **Inställningar → Access Tokens** eller `omniroute connect` | Remote CLI och hantering API | Måste uppfylla ruttens obligatoriska `read`, `write` eller `admin` omfattning                                    |
| Inferens API nyckel   | `sk-…` (och andra API-nyckelprefix) | **API Manager / API-nycklar**                               | `/v1/*` slutledning          | **Ingen** om inte nyckelmetadata inkluderar `manage` eller `admin`                                               |

`oma_`-uppgifter är management/CLI-uppgifter. Det är de** inte** inferens API nycklar.

Om login/API-key auth är inaktiverat för servern kan vissa hanteringsvägar acceptera oautentiserade samtal. Enbart lokala och alltid skyddade rutter tillämpar fortfarande sina egna regler. Att uppvisa en av dessa referenser är därför inte universellt obligatoriskt, och det är inte universellt tillräckligt att ha en utan den nödvändiga omfattningen och ruttplatsen.

Relaterat: [Remote Mode](./REMOTE-MODE.md) (hur `oma_live_…` präglas för en fjärr- CLI).

---

## Omfattningsmatriser

API-nyckelhanteringsomfång och åtkomsttokenomfång är olika vokabulärer. MCP-verktygsomfång är en tredje vokabulär, kontrollerad med `scopeMatches` snarare än någon av funktionerna i tabellerna nedan. Sida vid sida: [Tre omfångsnamnområden](../frameworks/MCP-SERVER.md#three-scope-namespaces).

### Access Token scopes (`oma_live_…`)

| Omfattning | Typiska operationer                                               |
| ---------- | ----------------------------------------------------------------- |
| `read`     | List/status GETs som token tillåts se                             |
| `write`    | Mutationer (create/update/delete) under admin                     |
| `admin`    | Full remote CLI / connect token (lösenord bootstrap standard här) |

En token med `read` kan inte anropa en `write` rutt. Runtime meddelande form: `Access token scope '<have>' is insufficient; '<need>' required.`

Dessa ändringar behöver `admin` (`src/server/authz/accessScopes.ts` har hela listan):

- leverantörsanslutningar (`/api/providers`) och anpassade leverantörsnoder (`/api/provider-nodes`);
- API nycklar (`/api/keys`);
- CLI-konfiguration skriven på servervärden (`/api/cli-tools/apply`, `guide-settings`, `hermes-agent-settings` och `backups`);
- en ny adress för en proxy eller en loggexportdestination som behåller sina sparade autentiseringsuppgifter. Med `write` skickar du autentiseringsuppgifterna igen i samma begäran. Ett relä behåller alltid sin token, så en ny adress för den behöver `admin`.

### API-nyckelhanteringsomfång

| Omfattning | Menande                                                                   |
| ---------- | ------------------------------------------------------------------------- |
| (ingen)    | Endast slutledning. Förvaltningsrutter tillbaka 403.                      |
| `manage`   | Management API (samma gate som `requireManagementAuth` API-nyckelgren)    |
| `admin`    | Tillfredsställer även `hasManageScope` (behandlas som management-kapabel) |

Aktivera `manage` på nyckeln i API Keys/ API Manager UI. Återanvänd inte en chattklientnyckel för automatisering om du inte medvetet har beviljat den omfattningen.

---

## Så skapar och återkallar du

### JWT-session för kontrollpanelen

1. Öppna `/login` och logga in med hanteringslösenordet (`INITIAL_PASSWORD` vid första starten).
2. Cookien `auth_token` är HttpOnly. Webbläsarens kontrollpanel använder den automatiskt.
3. Logga ut via `/api/auth/logout`. Det finns ingen långlivad hemlighet att kopiera.

### Maskin-ID-token för CLI

1. Kör `omniroute` på **samma värd** som servern (loopback).
2. CLI:t initierar en maskin-ID-token under `~/.omniroute/` (chmod 600).
3. Detta fungerar **inte** från en annan maskin. Använd en åtkomsttoken för fjärr-CLI.

### Omfångsbegränsad åtkomsttoken (`oma_live_…`)

1. Kontrollpanelen: **Inställningar → Åtkomsttoken** → skapa (namn + omfång). **Hemligheten visas en gång.**
2. Eller CLI: `omniroute connect <host>` (lösenord → token). Se [Fjärrläge](./REMOTE-MODE.md).
3. Rubrik: `Authorization: Bearer oma_live_…`
4. Återkalla från samma sida för åtkomsttoken (eller radera CLI-kontexten).
5. Servern lagrar endast en hash. Behandla klartexten som ett lösenord.

### API-nyckel med omfånget manage

1. Kontrollpanelen: **API-hanteraren/API-nycklar** → skapa eller redigera en nyckel → aktivera `manage` (eller `admin`).
2. Rubrik: `Authorization: Bearer sk-…` (nyckelns faktiska prefix).
3. Återkalla eller ta bort `manage` i samma gränssnitt.
4. Minsta möjliga behörighet för automatisering som inte är CLI:t: föredra en `read`-åtkomsttoken för jobb som endast använder GET; använd `manage` på en API-nyckel endast när anroparen även måste kommunicera med `/v1` och hanterings-API:t.

---

## Format för headers

```http
Authorization: Bearer oma_live_<secret>
Authorization: Bearer sk-<secret>
Cookie: auth_token=<dashboard-jwt>
```

Placera inte autentiseringsuppgifter för administration i URL-sökvägen eller frågesträngen. Autentisering för administration får endast anges via headers/cookies.

---

## Exempel att kopiera och klistra in

Skrivskyddad (lista leverantörer). Använd en `read`-åtkomsttoken:

```bash
curl -sS "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<read-token>"
```

Ändring (skapa en leverantörsanslutning). Använd en `write`/`admin`-åtkomsttoken eller en API-nyckel med `manage`-behörighet:

```bash
curl -sS -X POST "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<write-or-admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","apiKey":"<upstream-key>"}'
```

Inferens (inte administration). Vanlig API-nyckel, inget `manage` krävs:

```bash
curl -sS "$OMNIROUTE_URL/v1/models" \
  -H "Authorization: Bearer sk-<inference-key>"
```

---

## Aktuella körtidsfel (återge inte hemligheter)

| Situation                                      | Typisk status | Meddelande (sanerat)                                                 |
| :--------------------------------------------- | :------------ | :------------------------------------------------------------------- |
| Inga autentiseringsuppgifter                   | 401           | `Authentication required`                                            |
| Ogiltig/utgången `oma_live_…`                  | 401           | `Invalid or expired access token`                                    |
| Giltig API-nyckel utan `manage`/`admin`        | 403           | `API key lacks 'manage' scope. Enable it in the API Keys dashboard.` |
| Ogiltig vanlig API-nyckel på en hanteringsrutt | 403           | `Invalid management token`                                           |
| Åtkomsttoken-omfång för lågt                   | 403           | `Access token scope '<have>' is insufficient; '<need>' required.`    |

"Invalid management token" betyder att bäraren **inte** accepterades som en hanteringsautentiseringsuppgift. Det talar **inte** om vilken familj som ska skapas. Använd tabellen ovan: inferensnycklar behöver `manage`-omfång; fjärr-CLI behöver `oma_live_…`; instrumentpanelen använder sessionscookien.

---

## Rekommenderat val med minst privilegier

| Anropare                                                   | Användning                                                    |
| :--------------------------------------------------------- | :------------------------------------------------------------ |
| Webbläsare                                                 | Dashboard-session                                             |
| CLI på servervärden                                        | Maskintoken                                                   |
| CLI på en bärbar dator som kommunicerar med en fjärrserver | `oma_live_…` från `omniroute connect`                         |
| CI / skript (endast hantering)                             | `oma_live_…` med minsta möjliga omfång som fungerar           |
| CI som måste anropa både `/v1` och `/api`                  | API-nyckel med `manage` **eller** två autentiseringsuppgifter |
