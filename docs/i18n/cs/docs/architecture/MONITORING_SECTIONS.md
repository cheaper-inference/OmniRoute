# Monitoring & Costs — Navigation Structure (Čeština)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Implementováno ve skupině B (plán 16). Viz `src/shared/constants/sidebarVisibility.ts`.

---

## Navigace na nejvyšší úrovni

Postranní panel řídicího panelu (po skupině B) obsahuje následující sekce nejvyšší úrovně v tomto pořadí:

```
Domů
Poskytovatelé
Kombinace
Klíče API
Nastavení
Analytika
Náklady       ← NOVÉ (skupina B, plán 16)
Monitorování  ← REORGANIZOVÁNO (skupina B, plán 16)
...
```

---

## Sekce nákladů (nová, úroveň 1)

Předpona cesty: `/dashboard/costs/`

| Položka           | URL                                  | Popis                                             |
| ----------------- | ------------------------------------ | ------------------------------------------------- |
| Přehled           | `/dashboard/costs`                   | Panel agregovaných nákladů (přesunut z Analytics) |
| Ceny              | `/dashboard/costs/pricing`           | Tabulka cen za model                              |
| Rozpočet          | `/dashboard/costs/budget`            | Upozornění na prahové hodnoty rozpočtu +          |
| Sdílení kvót      | `/dashboard/costs/quota-share`       | Kvóta sdílení bazénů + využití                    |
| Konfigurace plánu | `/dashboard/costs/quota-share/plans` | Přepsání plánu podle poskytovatele                |

**Odůvodnění** : Ceny, rozpočet a sdílení kvót byly dříve pod `Monitoring > Costs Parameters`. Přesunete-li je do vyhrazené sekce nejvyšší úrovně, budou zjistitelné, aniž byste museli procházet nástroji pozorovatelnosti.

---

## Sekce Monitorování (reorganizována)

Sekce Monitorování nyní obsahuje **Aktivitu nahoře** následovanou **3 podskupinami**:

```
Monitorování
├── Aktivita             ← Kanál časové osy (položka nejvyšší úrovně)
├── Skupina Protokoly
│   ├── Protokoly (všechny)
│   ├── Protokoly proxy
│   └── Protokoly konzole
├── Skupina Audit
│   ├── Protokol auditu
│   ├── Audit MCP
│   └── Audit A2A
└── Skupina Systém
    ├── Stav
    └── Běhové prostředí
```

### Co se změnilo oproti staré struktuře

| Předtím                                                                                              | Nyní                                                |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Aktivita = karta uvnitř Protokolů, která zobrazovala Protokol auditu                                 | Aktivita = samostatný kanál (`/dashboard/activity`) |
| Skupina Parametry nákladů v Monitorování                                                             | Přesunuto do sekce Náklady                          |
| Plochý seznam: Protokoly, Aktivita (protokoly), Audit, Stav, Běhové prostředí, Ceny, Rozpočet, Kvóta | Struktura se 3 skupinami + samostatná sekce Náklady |

---

## Aktivita vs protokol auditu

Tyto dva jsou nyní odlišné:

| Dimenze                | Aktivita (`/dashboard/activity`)                                  | Protokol auditu (`/dashboard/audit`)      |
| ---------------------- | ----------------------------------------------------------------- | ----------------------------------------- |
| **Účel**               | Zdroj událostí pro uživatele („co se nedávno stalo“)              | Protokol shody / zabezpečení              |
| **Zdroj dat**          | `GET /api/compliance/audit-log?level=high`                        | `GET /api/compliance/audit-log?level=all` |
| **Formát**             | Časová osa, seskupená podle dne, člověkem čitelná slovesa + ikony | Hustý stránkovaný stůl, 50/page           |
| **Filtry**             | Kategorie typu události                                           | Akce, závažnost, herec, časové období     |
| **Vývozní**            | Není k dispozici                                                  | JSON export                               |
| **Filtr herců**        | Nelze použít                                                      | Filtrovatelné podle herce                 |
| **Zobrazené události** | Pouze akce na vysoké úrovni (seznam povolených)                   | Všechny auditní události                  |

### Seznam povolených akcí na vysoké úrovni

Definováno v `src/lib/audit/highLevelActions.ts`. Určuje, které události se zobrazí ve zdroji aktivity. Seznam povolených obsahuje:

- Vytvořené, použité, aktualizované, odvolané, importované nebo exportované přihlašovací údaje poskytovatele a blokované pokusy SSRF
- API klíče vytvořené, regenerované, odstraněné, zakázané, odbanované, aktivované nebo deaktivované a změny rozsahu
- Kombinace, která ztratila nebo stále používají model, který opustil katalog poskytovatele, nalezený synchronizací modelu. Vytváření, úpravy a mazání komba nezaznamenává žádnou událost
- Přihlášení pomocí hesla, většina neúspěšných pokusů a odhlášení. Události `auth.passkey.*`, `auth.mfa.*` a `cli.connect.*` jsou pouze v protokolu auditu
- Aktualizace nastavení, včetně těch, které se nezdařily
- Webhook create/update/delete
- Fond kvót, změny plánu a ukládání (akce `quota.*`, skupina B)
- Vytvořené nebo zrušené synchronizační tokeny a odhalení klíče API služby

Události, které nejsou v tomto seznamu, se zobrazují pouze v protokolu auditu.

### Přidání nové akce na vysoké úrovni

Upravte `src/lib/audit/highLevelActions.ts` a přidejte řetězec akce do `HIGH_LEVEL_ACTIONS`. To vyžaduje PR (seznam je kód, nelze konfigurovat DB). Odpovídající ikonu lze přidat do `src/lib/audit/activityIcons.ts`.

---

## Přesměrování: `/dashboard/logs/activity`

Stará cesta `/dashboard/logs/activity` je trvale přesměrována (HTTP 308) na
`/dashboard/activity` prostřednictvím `permanentRedirect()` v souboru
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

Starší ID postranního panelu `logs-activity` je zachováno v `HIDEABLE_SIDEBAR_ITEM_IDS`
(ale odstraněno ze `SIDEBAR_DEFINITIONS`), aby nedošlo k narušení uživatelských předvoleb,
které odkazují na staré ID.

---

## i18n

Jmenné prostory přidané skupinou B:

| Klíč jmenného prostoru  | Pokrývá                                                                 |
| ----------------------- | ----------------------------------------------------------------------- |
| `sidebar.costsSection`  | Popisek sekce Náklady                                                   |
| `sidebar.activity`      | Položku Aktivita v postranním panelu                                    |
| `sidebar.logsGroup`     | Popisek podskupiny Protokoly                                            |
| `sidebar.systemGroup`   | Popisek podskupiny Systém                                               |
| `sidebar.costsOverview` | Položku přehledu nákladů                                                |
| `activity.*`            | Všechny řetězce stránky Aktivita (název, slovesa, filtry, prázdný stav) |

Zdrojovými lokalizacemi jsou `pt-BR` a `en`. Všech dalších 40 lokalizací používá
angličtinu jako záložní jazyk prostřednictvím mechanismu fallback knihovny `next-intl`
(nakonfigurovaného v `src/i18n/config.ts`).
