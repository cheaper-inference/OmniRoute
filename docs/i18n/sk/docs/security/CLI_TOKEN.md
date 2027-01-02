# CLI Machine-ID Token (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [or](../../../or/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## Prehľad

Príkazy OmniRoute CLI sa autentifikujú voči lokálnemu API na správu pomocou tokenu
`HMAC-SHA256(machine-id, salt)` odoslaného v hlavičke požiadavky
`x-omniroute-cli-token`.

To umožňuje podpríkazom CLI (`omniroute status`, `omniroute providers` atď.)
volať koncové body správy bez toho, aby používateľ musel pri každom spustení
zadávať JWT alebo heslo.

## Ako to funguje

1. `getMachineTokenSync()` načíta hardvérový stroj ID cez `node-machine-id` (pri zlyhaní sa vráti späť na prázdny reťazec, čím sa vypne overenie CLI ).
2. Vypočíta `HMAC-SHA256(machine_id, salt)` a vráti celý 64-znakový hex digest —, deterministický, nevratný token viazaný na tento stroj.
3. CLI odošle token ako `x-omniroute-cli-token` iba na server tohto počítača: slučku URL (`localhost`, `127.0.0.0/8` alebo loopback IPv6) na porte tohto servera. Sú to porty v `PORT` (20128, keď nie je nastavený), `DASHBOARD_PORT` a `API_PORT` a tie, ktoré spustený server zapísal v `<DATA_DIR>/server/.ports/`. Iný program môže odpovedať na akomkoľvek inom porte, takže tam použite kľúč API alebo kontext. Token, ktorý nastavíte v `OMNIROUTE_CLI_TOKEN` prejde do ľubovoľnej slučky URL. Požiadavky nesúce token používajú `redirect: error`, takže miestne presmerovanie ich nemôže poslať do iného zdroja. Vzdialené kontexty namiesto toho používajú tokeny prístupu s rozsahom. Ak odvodenie nie je k dispozícii, CLI vynechá hlavičku a `omniroute doctor` ohlási zlyhanie namiesto toho, aby považoval prázdny token za platný.
4. Server (`src/server/authz/policies/management.ts`) prepočíta očakávaný token s rovnakou soľou a porovná ho pomocou `timingSafeEqual`, aby sa zabránilo extrakcii založenej na načasovaní.

## Bezpečnostné vlastnosti

| Nehnuteľnosť                       | Detail                                                                                                                                                                                             |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Iba spätná slučka**              | Prijíma sa iba vtedy, keď je na serveri dôveryhodná peer-lokalita (odvodená zo skutočnej adresy TCP peer) spätnou slučkou. Klientom riadená hlavička `Host` nie je pre lokalitu nikdy dôveryhodná. |
| **Porovnanie v konštantnom čase**  | `crypto.timingSafeEqual` zabraňuje útokom načasovania.                                                                                                                                             |
| **Nevratné**                       | výstup HMAC nemôže obnoviť ID počítača.                                                                                                                                                            |
| **Na trasách `always` -protected** | Akceptované, ako na iných cestách správy: token je skontrolovaný pred `isAlwaysProtectedPath()`, čo ponecháva tieto cesty uzamknuté iba vtedy, keď je prihlásenie zakázané.                        |
| **Neexportovateľné**               | Token sa nikdy nezapisuje na disk ani sa nezaprotokoluje.                                                                                                                                          |

## Predvolená soľ (náhodná pre každú inštaláciu)

Keď `OMNIROUTE_CLI_SALT` nie je nastavená, soľou je náhodný hexadecimálny reťazec s 64 znakmi, ktorý sa vygeneruje raz a uloží do `<DATA_DIR>/cli-token-salt.json` (režim `0600`) — nejde o literál `omniroute-cli-auth-v1` uložený v repozitári. Funkcia `getActiveSalt()` v súbore `src/lib/machineToken.ts` aj jej ekvivalent v `bin/cli/utils/cliToken.mjs` čítajú ten istý súbor, takže server a každé spustenie CLI v tejto inštalácii používajú rovnakú hodnotu. Literál uložený v repozitári sa používa iba ako núdzová záložná hodnota, keď ešte nemožno získať uloženú soľ ani soľ z prostredia (napríklad pri čerstvej inštalácii obsahujúcej iba CLI pred prvým spustením servera). Tým sa odstraňuje slabina predchádzajúcej predvolenej hodnoty v podobe pevného literálu: `/etc/machine-id` je bežne čitateľný pre všetkých používateľov, takže ktorýkoľvek lokálny používateľ by inak mohol odvodiť rovnaký token pre každú inštaláciu, v ktorej nikdy nebola nastavená premenná `OMNIROUTE_CLI_SALT`.

Ak soľ nemožno načítať ani vytvoriť, server aj CLI pred použitím tejto záložnej hodnoty na zabezpečenie kompatibility vydajú jedno upozornenie na proces. Upozornenie neobsahuje soľ, token, cestu v súborovom systéme ani pôvodnú chybu. Obnovte prístup k `DATA_DIR` alebo nastavte `OMNIROUTE_CLI_SALT` a potom reštartujte dotknutý proces. Upozornenie zviditeľňuje zlyhanie; nezabezpečuje však súkromie verejnej záložnej soli ani nevypína autentifikáciu CLI. Existujúce platné uložené soli a explicitné prepísania prostredníctvom premenných prostredia si zachovajú svoje predchádzajúce hodnoty tokenov.

## Rotácia soli

Nastavte `OMNIROUTE_CLI_SALT`, aby ste zmenili odvodený token bez zmien kódu — táto hodnota má vždy prednosť pred uloženou soľou pre konkrétnu inštaláciu. Po rotácii budú všetky procesy CLI na tomto počítači automaticky používať nový token. Je to užitočné po úniku zoznamu procesov, ktorý mohol odhaliť predchádzajúcu odvodenú hodnotu.

```bash
# Trvalá rotácia (pridajte do profilu shellu)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# Overenie, že sa používa nový token
omniroute status
```

## Starší formát (SHA-256, 32 znakov) — stále akceptovaný

Pred vyššie uvedeným formátom HMAC odvodzovalo CLI svoj token ako
`SHA-256(machineId + salt).hex[0..32]` (32-znakový prefix) v
`bin/cli/utils/cliToken.mjs` (`getLegacyCliTokenSync` v `src/lib/machineToken.ts`).

Pre spätnú kompatibilitu server akceptuje **oba** formáty: overovací mechanizmus zostaví
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` a porovná
prichádzajúcu hlavičku s každou hodnotou pomocou `timingSafeEqual`
(`src/server/authz/policies/management.ts` a `src/lib/middleware/cliTokenAuth.ts`).
Token je teda platný, ak sa zhoduje **buď** so 64-znakovým digestom HMAC, alebo s 32-znakovým
starším prefixom SHA-256.

**Vypnutie:** nastavte `OMNIROUTE_DISABLE_CLI_TOKEN=true` (v prostredí alebo súbore `.env`), aby ste mechanizmus tokenu CLI úplne vypli; každý prístup potom vyžaduje explicitný kľúč API. Na hostiteľoch s viacerými používateľmi sa to odporúča, pretože `machine-id` je špecifické pre zariadenie (nie pre používateľa) a iný používateľ na rovnakom hostiteľovi by mohol vypočítať rovnaký token.

## Súbory

| Súbor                                     | Účel                                         |
| ----------------------------------------- | -------------------------------------------- |
| `src/lib/machineToken.ts`                 | odvodenie tokenu (`getMachineTokenSync`)     |
| `bin/cli/utils/cliToken.mjs`              | Zrkadlo na strane CLI rovnakej derivácie     |
| `<DATA_DIR>/cli-token-salt.json`          | Pretrvávajúca náhodná soľ na inštaláciu      |
| `<DATA_DIR>/server/.ports/`               | Pid a porty spustených serverov              |
| `src/lib/runtime/serverPortsFile.ts`      | Zapíše súbory v `server/.ports/`             |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` konštanta                 |
| `src/server/authz/policies/management.ts` | Overenie na strane servera                   |
| `src/server/authz/routeGuard.ts`          | Kontrola hostiteľa slučky (`isLoopbackHost`) |

## Pozrite tiež

- `docs/security/ROUTE_GUARD_TIERS.md` — úrovne ochrany trás
- `docs/architecture/AUTHZ_GUIDE.md` — kompletný proces autorizácie
