# Monitoring & Costs — Navigation Structure (Slovenčina)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Implementované v skupine B (plán 16). Pozrite si `src/shared/constants/sidebarVisibility.ts`.

---

## Navigácia na vysokej úrovni

Bočný panel ovládacieho panela (po skupine B) obsahuje tieto sekcie najvyššej úrovne v uvedenom poradí:

```
Domov
Poskytovatelia
Kombinácie
Kľúče API
Nastavenia
Analytika
Náklady          ← NOVÉ (skupina B, plán 16)
Monitorovanie     ← REORGANIZOVANÉ (skupina B, plán 16)
...
```

---

## Sekcia nákladov (nová, úroveň 1)

Predpona cesty: `/dashboard/costs/`

| Položka            | URL                                  | Popis                                                                  |
| ------------------ | ------------------------------------ | ---------------------------------------------------------------------- |
| Prehľad            | `/dashboard/costs`                   | Informačný panel agregovaných nákladov (presunutý zo služby Analytics) |
| Stanovenie cien    | `/dashboard/costs/pricing`           | Tabuľka cien podľa modelu                                              |
| Rozpočet           | `/dashboard/costs/budget`            | Upozornenia na rozpočtové limity +                                     |
| Zdieľanie kvót     | `/dashboard/costs/quota-share`       | Kvóta Share pools + využitie                                           |
| Konfigurácia plánu | `/dashboard/costs/quota-share/plans` | Prepíše plán podľa poskytovateľa                                       |

**Odôvodnenie** : Ceny, rozpočet a zdieľanie kvót boli predtým pod `Monitoring > Costs Parameters`. Ak ich presuniete do vyhradenej sekcie najvyššej úrovne, budú viditeľné bez toho, aby ste museli prechádzať nástrojmi pozorovateľnosti.

---

## Sekcia Monitorovanie (reorganizovaná)

Sekcia Monitorovanie má teraz **Aktivitu navrchu**, za ktorou nasledujú **3 podskupiny**:

```
Monitorovanie
├── Aktivita             ← Časová os udalostí (položka najvyššej úrovne)
├── Skupina Protokoly
│   ├── Protokoly (všetky)
│   ├── Protokoly proxy
│   └── Konzolové protokoly
├── Skupina Audit
│   ├── Protokol auditu
│   ├── Audit MCP
│   └── Audit A2A
└── Skupina Systém
    ├── Stav
    └── Beh systému
```

### Čo sa zmenilo oproti starej štruktúre

| Predtým                                                                                         | Teraz                                                 |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Aktivita = karta v Protokoloch, ktorá zobrazovala Protokol auditu                               | Aktivita = samostatný prehľad (`/dashboard/activity`) |
| Skupina Parametre nákladov v Monitorovaní                                                       | Presunutá do sekcie Náklady                           |
| Plochý zoznam: Protokoly, Aktivita (protokoly), Audit, Stav, Beh systému, Ceny, Rozpočet, Kvóta | Štruktúra s 3 skupinami + samostatná sekcia Náklady   |

---

## Aktivita vs denník auditu

Tieto dva sú teraz odlišné:

| Rozmer                 | Aktivita (`/dashboard/activity`)                                  | Protokol auditu (`/dashboard/audit`)      |
| ---------------------- | ----------------------------------------------------------------- | ----------------------------------------- |
| **Účel**               | Informačný kanál udalostí pre používateľa („čo sa stalo nedávno“) | Protokol dodržiavania / zabezpečenia      |
| **Zdroj údajov**       | `GET /api/compliance/audit-log?level=high`                        | `GET /api/compliance/audit-log?level=all` |
| **Formátovať**         | Časová os, zoskupená podľa dňa, ľudsky čitateľné slovesá + ikony  | Hustý stránkovaný stôl, 50/page           |
| **Filtre**             | Kategória typu udalosti                                           | Akcia, závažnosť, herec, rozsah dátumov   |
| **Exportovať**         | Nie je k dispozícii                                               | JSON export                               |
| **Filter hercov**      | Neuplatňuje sa                                                    | Filtrovateľné podľa herca                 |
| **Zobrazené udalosti** | Iba akcie na vysokej úrovni (zoznam povolených)                   | Všetky udalosti auditu                    |

### Zoznam povolených akcií na vysokej úrovni

Definované v `src/lib/audit/highLevelActions.ts`. Ovláda, ktoré udalosti sa zobrazia v informačnom kanáli aktivity. Zoznam povolených obsahuje:

- Vytvorené, použité, aktualizované, odvolané, importované alebo exportované poverenia poskytovateľa a blokované pokusy SSRF
- API kľúče vytvorené, regenerované, odstránené, zakázané, zrušené, aktivované alebo deaktivované a zmeny rozsahu
- Kombinácie, ktoré stratili alebo stále používajú model, ktorý opustil katalóg poskytovateľa, nájdený pri synchronizácii modelu. Vytváranie, upravovanie a odstraňovanie komba nezaznamenáva žiadnu udalosť
- Prihlásenie pomocou hesla, väčšina neúspešných pokusov a odhlásenie. Udalosti `auth.passkey.*`, `auth.mfa.*` a `cli.connect.*` sú iba v protokole auditu
- Aktualizácie nastavení vrátane tých, ktoré zlyhali
- Webhook create/update/delete
- Kvóta, plánovanie a ukladanie zmien (akcie `quota.*`, skupina B)
- Vytvorené alebo zrušené synchronizačné tokeny a odhalenie kľúča API služby

Udalosti, ktoré nie sú v tomto zozname, sa zobrazia iba v protokole auditu.

### Pridáva sa nová akcia na vysokej úrovni

Upravte `src/lib/audit/highLevelActions.ts` a pridajte reťazec akcie do `HIGH_LEVEL_ACTIONS`. Vyžaduje si to PR (zoznam je kód, nie konfigurovateľný DB). Príslušnú ikonu možno pridať do `src/lib/audit/activityIcons.ts`.

---

## Presmerovanie: `/dashboard/logs/activity`

Stará cesta `/dashboard/logs/activity` je natrvalo presmerovaná (HTTP 308) na
`/dashboard/activity` prostredníctvom `permanentRedirect()` v
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

Pôvodné ID bočného panela `logs-activity` je zachované v `HIDEABLE_SIDEBAR_ITEM_IDS`
(ale odstránené zo `SIDEBAR_DEFINITIONS`), aby sa predišlo narušeniu používateľských predvolieb,
ktoré odkazujú na staré ID.

---

## i18n

Menné priestory pridané skupinou B:

| Kľúč menného priestoru  | Zahŕňa                                                                 |
| ----------------------- | ---------------------------------------------------------------------- |
| `sidebar.costsSection`  | Označenie sekcie Náklady                                               |
| `sidebar.activity`      | Položku Aktivita na bočnom paneli                                      |
| `sidebar.logsGroup`     | Označenie podskupiny Protokoly                                         |
| `sidebar.systemGroup`   | Označenie podskupiny Systém                                            |
| `sidebar.costsOverview` | Položku prehľadu nákladov                                              |
| `activity.*`            | Všetky reťazce stránky Aktivita (názov, slovesá, filtre, prázdny stav) |

Zdrojové lokality: `pt-BR` a `en`. Všetkých ostatných 40 lokalít používa ako náhradný jazyk
angličtinu prostredníctvom mechanizmu náhradného jazyka `next-intl` (nakonfigurovaného v `src/i18n/config.ts`).
