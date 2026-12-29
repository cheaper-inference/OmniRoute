# Monitoring & Costs — Navigation Structure (Dansk)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Implementeret i Gruppe B (plan 16). Se `src/shared/constants/sidebarVisibility.ts`.

---

## Navigation på højt niveau

Dashboardets sidebjælke (efter Gruppe B) har følgende sektioner på øverste niveau i denne rækkefølge:

```
Hjem
Udbydere
Kombinationer
API-nøgler
Indstillinger
Analyse
Omkostninger    ← NY (Gruppe B, plan 16)
Overvågning      ← OMORGANISERET (Gruppe B, plan 16)
...
```

---

## Omkostningsafsnit (nyt, niveau 1)

Stipræfiks: `/dashboard/costs/`

| Punkt       | URL                                  | Beskrivelse                                                    |
| ----------- | ------------------------------------ | -------------------------------------------------------------- |
| Oversigt    | `/dashboard/costs`                   | Dashboard for aggregerede omkostninger (flyttet fra Analytics) |
| Prissætning | `/dashboard/costs/pricing`           | Pristabel pr. model                                            |
| Budget      | `/dashboard/costs/budget`            | Budgettærskler + advarsler                                     |
| Kvotedeling | `/dashboard/costs/quota-share`       | Quota Share puljer + brug                                      |
| Plan Config | `/dashboard/costs/quota-share/plans` | Per-udbyder plan tilsidesætter                                 |

**Begrundelse** : Prissætning, budget og kvotedeling var tidligere under `Monitoring > Costs Parameters`. Flytning af dem til en dedikeret sektion på øverste niveau gør dem synlige uden at navigere gennem observerbarhedsværktøjer.

---

## Sektionen Overvågning (omorganiseret)

Sektionen Overvågning har nu **Aktivitet øverst** efterfulgt af **3 undergrupper**:

```
Overvågning
├── Aktivitet             ← Tidslinjefeed (element på øverste niveau)
├── Loggruppe
│   ├── Logfiler (alle)
│   ├── Proxylogfiler
│   └── Konsollogfiler
├── Revisionsgruppe
│   ├── Revisionslog
│   ├── MCP-revision
│   └── A2A-revision
└── Systemgruppe
    ├── Helbred
    └── Kørselstid
```

### Hvad der er ændret fra den gamle struktur

| Før                                                                                              | Efter                                                         |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| Aktivitet = fane i Logfiler, der viste Revisionsloggen                                           | Aktivitet = dedikeret feed (`/dashboard/activity`)            |
| Gruppen Omkostningsparametre under Overvågning                                                   | Flyttet til sektionen Omkostninger                            |
| Flad liste: Logfiler, Aktivitet (logfiler), Revision, Helbred, Kørselstid, Priser, Budget, Kvote | Struktureret i 3 grupper + dedikeret sektion til Omkostninger |

---

## Aktivitet vs revisionslog

Disse to er nu forskellige:

| Dimension              | Aktivitet (`/dashboard/activity`)                                | Revisionslog (`/dashboard/audit`)                 |
| ---------------------- | ---------------------------------------------------------------- | ------------------------------------------------- |
| **Formål**             | Brugervendt hændelsesfeed ("hvad skete der for nylig")           | Overholdelses-/sikkerhedslog                      |
| **Datakilde**          | `GET /api/compliance/audit-log?level=high`                       | `GET /api/compliance/audit-log?level=all`         |
| **Format**             | Tidslinje, grupperet efter dag, menneskelæselige verber + ikoner | Tæt pagineret bord, 50/page                       |
| **Filtre**             | Begivenhedstypekategori                                          | Handling, sværhedsgrad, skuespiller, datointerval |
| **Eksportere**         | Ikke tilgængelig                                                 | JSON eksport                                      |
| **Skuespiller filter** | Ikke relevant                                                    | Filtreret efter skuespiller                       |
| **Begivenheder vist**  | Kun handlinger på højt niveau (tilladelsesliste)                 | Alle revisionsbegivenheder                        |

### Tilladelsesliste for handlinger på højt niveau

Defineret i `src/lib/audit/highLevelActions.ts`. Styrer, hvilke begivenheder der vises i aktivitetsfeedet. Tilladelseslisten inkluderer:

- Udbyderlegitimationsoplysninger oprettet, anvendt, opdateret, tilbagekaldt, importeret eller eksporteret og blokeret SSRF forsøg
- API -nøgler oprettet, gendannet, slettet, forbudt, ophævet, aktiveret eller deaktiveret, og omfangsændringer
- Kombinationer, der mistede eller stadig bruger en model, der forlod udbyderens katalog, fundet af modelsynkroniseringen. Oprettelse, redigering og sletning af en kombination registrerer ingen begivenhed
- Adgangskodelogon, de fleste mislykkede forsøg og logout. Hændelserne `auth.passkey.*`, `auth.mfa.*` og `cli.connect.*` er kun i revisionsloggen
- Opdateringer af indstillinger, inklusive dem, der mislykkedes
- Webhook create/update/delete
- Kvotepulje, planlæg og gem ændringer (`quota.*` -handlinger, gruppe B)
- Synkroniseringstokens oprettet eller tilbagekaldt og afslører en service API nøgle

Hændelser, der ikke er på denne liste, vises kun i revisionsloggen.

### Tilføjelse af en ny handling på højt niveau

Rediger `src/lib/audit/highLevelActions.ts` og tilføj handlingsstrengen til `HIGH_LEVEL_ACTIONS`. Dette kræver en PR (listen er kode, ikke DB-konfigurerbar). Det tilsvarende ikon kan føjes til `src/lib/audit/activityIcons.ts`.

---

## Omdirigering: `/dashboard/logs/activity`

Den gamle sti `/dashboard/logs/activity` omdirigeres permanent (HTTP 308) til
`/dashboard/activity` via `permanentRedirect()` i
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

Det ældre sidebjælke-ID `logs-activity` er bevaret i `HIDEABLE_SIDEBAR_ITEM_IDS`
(men fjernet fra `SIDEBAR_DEFINITIONS`) for at undgå at ødelægge brugerforudindstillinger,
der henviser til det gamle ID.

---

## i18n

Namespaces tilføjet af Gruppe B:

| Namespace-nøgle         | Omfatter                                                              |
| ----------------------- | --------------------------------------------------------------------- |
| `sidebar.costsSection`  | Etiket for sektionen Omkostninger                                     |
| `sidebar.activity`      | Elementet Aktivitet i sidebjælken                                     |
| `sidebar.logsGroup`     | Etiket for undergruppen Logfiler                                      |
| `sidebar.systemGroup`   | Etiket for undergruppen System                                        |
| `sidebar.costsOverview` | Elementet Omkostningsoversigt                                         |
| `activity.*`            | Alle strenge på Aktivitetssiden (titel, verber, filtre, tom tilstand) |

De autoritative landestandarder er `pt-BR` og `en`. Alle øvrige 40 landestandarder
falder tilbage til engelsk via fallback-mekanismen i `next-intl` (konfigureret i
`src/i18n/config.ts`).
