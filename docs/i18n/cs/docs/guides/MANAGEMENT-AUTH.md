# Management Authentication (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/MANAGEMENT-AUTH.md) · 🇪🇹 [am](../../../am/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇦 [ar](../../../ar/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇿 [az](../../../az/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇬 [bg](../../../bg/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇩 [bn](../../../bn/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇦 [bs](../../../bs/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇰 [da](../../../da/docs/guides/MANAGEMENT-AUTH.md) · 🇩🇪 [de](../../../de/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇷 [el](../../../el/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇸 [es](../../../es/docs/guides/MANAGEMENT-AUTH.md) · 🇪🇪 [et](../../../et/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇷 [fa](../../../fa/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇮 [fi](../../../fi/docs/guides/MANAGEMENT-AUTH.md) · 🇫🇷 [fr](../../../fr/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇪 [ga](../../../ga/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [gu](../../../gu/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ha](../../../ha/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇱 [he](../../../he/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [hi](../../../hi/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇷 [hr](../../../hr/docs/guides/MANAGEMENT-AUTH.md) · 🇭🇺 [hu](../../../hu/docs/guides/MANAGEMENT-AUTH.md) · 🇦🇲 [hy](../../../hy/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇩 [id](../../../id/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [ig](../../../ig/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇹 [it](../../../it/docs/guides/MANAGEMENT-AUTH.md) · 🇯🇵 [ja](../../../ja/docs/guides/MANAGEMENT-AUTH.md) · 🇬🇪 [ka](../../../ka/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇭 [km](../../../km/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [kn](../../../kn/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇷 [ko](../../../ko/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇹 [lt](../../../lt/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇻 [lv](../../../lv/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ml](../../../ml/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [mr](../../../mr/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇾 [ms](../../../ms/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇹 [mt](../../../mt/docs/guides/MANAGEMENT-AUTH.md) · 🇲🇲 [my](../../../my/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇵 [ne](../../../ne/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇱 [nl](../../../nl/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇴 [no](../../../no/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [or](../../../or/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [pa](../../../pa/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇭 [phi](../../../phi/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇱 [pl](../../../pl/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇹 [pt](../../../pt/docs/guides/MANAGEMENT-AUTH.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇴 [ro](../../../ro/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇺 [ru](../../../ru/docs/guides/MANAGEMENT-AUTH.md) · 🇱🇰 [si](../../../si/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇰 [sk](../../../sk/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇮 [sl](../../../sl/docs/guides/MANAGEMENT-AUTH.md) · 🇷🇸 [sr](../../../sr/docs/guides/MANAGEMENT-AUTH.md) · 🇸🇪 [sv](../../../sv/docs/guides/MANAGEMENT-AUTH.md) · 🇰🇪 [sw](../../../sw/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [ta](../../../ta/docs/guides/MANAGEMENT-AUTH.md) · 🇮🇳 [te](../../../te/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇭 [th](../../../th/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇷 [tr](../../../tr/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/MANAGEMENT-AUTH.md) · 🇵🇰 [ur](../../../ur/docs/guides/MANAGEMENT-AUTH.md) · 🇺🇿 [uz](../../../uz/docs/guides/MANAGEMENT-AUTH.md) · 🇻🇳 [vi](../../../vi/docs/guides/MANAGEMENT-AUTH.md) · 🇳🇬 [yo](../../../yo/docs/guides/MANAGEMENT-AUTH.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/MANAGEMENT-AUTH.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/MANAGEMENT-AUTH.md)

---

OmniRoute má **čtyři skupiny přihlašovacích údajů**, které mohou autorizovat přístup k trasám správy.
Nejsou vzájemně zaměnitelné. Klíče inferenčního API (`sk-…`) **nespravují**
server, pokud jim nebyl výslovně udělen rozsah `manage` nebo `admin`.

Kanonická implementace: `src/lib/api/requireManagementAuth.ts`.

| Přihlašovací údaj           | Typická podoba                      | Kde se vytváří                                             | Zamýšlené použití               | Oprávnění ke správě                                                                                      |
| --------------------------- | ----------------------------------- | ---------------------------------------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Relace JWT řídicího panelu  | Soubor cookie `auth_token`          | Přihlášení k řídicímu panelu                               | Uživatelské rozhraní prohlížeče | Úplná správa prostřednictvím řídicího panelu s ohledem na pravidla CSRF, lokality a vždy chráněných tras |
| Token machine-id pro CLI    | interní / místní                    | Inicializace CLI (`omniroute` na stejném počítači)         | Místní CLI                      | Pouze místní správa                                                                                      |
| Přístupový token s rozsahem | `oma_live_…`                        | **Nastavení → Přístupové tokeny** nebo `omniroute connect` | Vzdálené CLI a API pro správu   | Musí splňovat požadavek trasy na rozsah `read`, `write` nebo `admin`                                     |
| Klíč inferenčního API       | `sk-…` (a další předpony klíčů API) | **Správce API / Klíče API**                                | Inferenční rozhraní `/v1/*`     | **Žádné**, pokud metadata klíče neobsahují `manage` nebo `admin`                                         |

Přihlašovací údaje `oma_` jsou určeny pro správu/CLI. **Nejsou** to klíče inferenčního API.

Pokud je pro server zakázáno ověřování pomocí přihlášení/klíče API, mohou některé trasy správy
přijímat neověřené požadavky. Trasy určené pouze pro místní přístup a vždy chráněné trasy se stále
řídí vlastními pravidly. Předložení některého z těchto přihlašovacích údajů proto není všeobecně
povinné a jeho držení není bez požadovaného rozsahu a lokality trasy vždy dostačující.

Související informace: [Vzdálený režim](./REMOTE-MODE.md) (jak se vytváří `oma_live_…` pro vzdálené CLI).

---

## Rozsahové matice

Rozsahy správy klíčů API a rozsahy přístupových tokenů jsou různé slovníky. Rozsahy nástrojů MCP jsou třetím slovníkem, který se kontroluje pomocí `scopeMatches` spíše než pomocí kterékoli funkce v tabulkách níže. Vedle sebe: [Tři obory názvů](../frameworks/MCP-SERVER.md#three-scope-namespaces).

### Rozsahy přístupových tokenů (`oma_live_…`)

| Rozsah  | Typické operace                                                    |
| ------- | ------------------------------------------------------------------ |
| `read`  | List/status GETs, které má token povoleno vidět                    |
| `write` | Mutace (create/update/delete) pod admin                            |
| `admin` | Úplný vzdálený token CLI / připojení (zde výchozí bootstrap hesla) |

Token se `read` nemůže volat trasu `write`. Tvar zprávy za běhu: `Access token scope '<have>' is insufficient; '<need>' required.`

Tyto změny vyžadují `admin` (`src/server/authz/accessScopes.ts` má úplný seznam):

- připojení poskytovatelů (`/api/providers`) a vlastní uzly poskytovatelů (`/api/provider-nodes`);
- klávesy API (`/api/keys`);
- konfigurace CLI zapsaná na hostitelském serveru (`/api/cli-tools/apply`, `guide-settings`, `hermes-agent-settings` a `backups`);
- novou adresu pro proxy nebo cíl exportu protokolu, který si uchovává své uložené přihlašovací údaje. Pomocí `write` odešlete pověření znovu ve stejné žádosti. Relé si vždy ponechává svůj token, takže jeho nová adresa potřebuje `admin`.

### Rozsahy správy klíčů API

| Rozsah   | Význam                                                                      |
| -------- | --------------------------------------------------------------------------- |
| (žádný)  | Pouze usuzovat. Trasy řízení se vracejí 403.                                |
| `manage` | Management API (stejná brána jako větev klíče API `requireManagementAuth` ) |
| `admin`  | Splňuje také `hasManageScope` (zacházeno jako schopné správy)               |

Povolte `manage` na klíči v API Keys/ API Manager UI. Nepoužívejte znovu klíč klienta chatu pro automatizaci, pokud jste tento rozsah záměrně neudělili.

---

## Jak vytvořit a odvolat přístup

### Relace JWT řídicího panelu

1. Otevřete `/login` a přihlaste se pomocí hesla pro správu (`INITIAL_PASSWORD` při prvním spuštění).
2. Cookie `auth_token` používá atribut HttpOnly. Řídicí panel v prohlížeči ji používá automaticky.
3. Odhlaste se prostřednictvím `/api/auth/logout`. Neexistuje žádný dlouhodobý tajný údaj, který by bylo možné zkopírovat.

### Token ID zařízení pro CLI

1. Spusťte `omniroute` na **stejném hostiteli** jako server (přes místní smyčku).
2. CLI vytvoří token ID zařízení v adresáři `~/.omniroute/` (chmod 600).
3. Z jiného počítače to **nefunguje**. Pro vzdálené CLI použijte přístupový token.

### Přístupový token s rozsahem (`oma_live_…`)

1. Řídicí panel: **Nastavení → Přístupové tokeny** → vytvořit (název + rozsah). **Tajný údaj se zobrazí pouze jednou.**
2. Nebo CLI: `omniroute connect <host>` (heslo → token). Viz [Vzdálený režim](./REMOTE-MODE.md).
3. Hlavička: `Authorization: Bearer oma_live_…`
4. Odvolejte jej na stejné stránce Přístupové tokeny (nebo odstraňte kontext CLI).
5. Server ukládá pouze hodnotu hash. S nezakódovanou hodnotou zacházejte jako s heslem.

### Klíč API s rozsahem pro správu

1. Řídicí panel: **Správce API / Klíče API** → vytvořte nebo upravte klíč → povolte `manage` (nebo `admin`).
2. Hlavička: `Authorization: Bearer sk-…` (skutečná předpona klíče).
3. Odvolejte klíč nebo odeberte rozsah `manage` ve stejném uživatelském rozhraní.
4. Pro automatizaci, která nepoužívá CLI, dodržujte princip nejnižších oprávnění: pro úlohy používající pouze požadavky GET upřednostněte přístupový token s rozsahem `read`; rozsah `manage` u klíče API použijte pouze tehdy, když volající musí komunikovat jak s `/v1`, tak s rozhraním pro správu.

---

## Formát hlavičky

```http
Authorization: Bearer oma_live_<secret>
Authorization: Bearer sk-<secret>
Cookie: auth_token=<dashboard-jwt>
```

Nevkládejte přihlašovací údaje pro správu do cesty URL ani do řetězce dotazu. Ověřování pro správu
probíhá pouze prostřednictvím hlavičky nebo souboru cookie.

---

## Příklady ke zkopírování

Pouze pro čtení (výpis poskytovatelů). Použijte přístupový token s oprávněním `read`:

```bash
curl -sS "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<read-token>"
```

Provádění změn (vytvoření připojení k poskytovateli). Použijte přístupový token s oprávněním `write`/`admin` nebo
klíč API s rozsahem `manage`:

```bash
curl -sS -X POST "$OMNIROUTE_URL/api/providers" \
  -H "Authorization: Bearer oma_live_<write-or-admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"provider":"openai","apiKey":"<upstream-key>"}'
```

Inference (nikoli správa). Běžný klíč API, oprávnění `manage` není vyžadováno:

```bash
curl -sS "$OMNIROUTE_URL/v1/models" \
  -H "Authorization: Bearer sk-<inference-key>"
```

---

## Aktuální chyby běhového prostředí (neozývat tajné informace)

| Situace                                    | Typický stav | Zpráva (vyčištěná)                                                   |
| ------------------------------------------ | ------------ | -------------------------------------------------------------------- |
| Žádné pověření                             | 401          | `Authentication required`                                            |
| Invalid/expired `oma_live_…`               | 401          | `Invalid or expired access token`                                    |
| Platný klíč API bez `manage`/`admin`       | 403          | `API key lacks 'manage' scope. Enable it in the API Keys dashboard.` |
| Neplatný běžný klíč API na trase správy    | 403          | `Invalid management token`                                           |
| Rozsah přístupového tokenu je příliš nízký | 403          | `Access token scope '<have>' is insufficient; '<need>' required.`    |

"Neplatný token správy" znamená, že nositel byl** ne** přijat jako pověření vedení. To ano** ne** řekni, kterou rodinu razit. Použijte výše uvedenou tabulku: inferenční klíče potřebují rozsah `manage` ; vzdálené CLI potřebuje `oma_live_…`; řídicí panel používá soubor cookie relace.

---

## Doporučená volba s nejnižšími oprávněními

| Volající                                            | Použití                                                        |
| --------------------------------------------------- | -------------------------------------------------------------- |
| Prohlížeč                                           | Relace řídicího panelu                                         |
| CLI na hostiteli serveru                            | Token počítače                                                 |
| CLI na notebooku komunikující se vzdáleným serverem | `oma_live_…` z `omniroute connect`                             |
| CI / skripty (pouze správa)                         | `oma_live_…` s nejmenším funkčním rozsahem oprávnění           |
| CI, které musí volat jak `/v1`, tak `/api`          | Klíč API s oprávněním `manage` **nebo** dva přihlašovací údaje |
