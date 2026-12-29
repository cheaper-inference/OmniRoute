# Monitoring & Costs — Navigation Structure (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

# Nadzor i troškovi — Struktura navigacije

> Implementirano u Grupi B (plan 16). Pogledajte `src/shared/constants/sidebarVisibility.ts`.

---

## Navigacija visokog nivoa

Bočna traka kontrolne ploče (nakon Grupe B) ima sljedeće sekcije najvišeg nivoa po redu:

```
Home
Providers
Combos
API Keys
Settings
Analytics
Costs          ← NOVO (Grupa B, plan 16)
Monitoring     ← REORGANIZOVANO (Grupa B, plan 16)
...
```

---

## Odjeljak za troškove (novo, nivo 1)

Prefiks putanje: `/dashboard/costs/`

| Stavka        | URL                                  | Opis                                                            |
| ------------- | ------------------------------------ | --------------------------------------------------------------- |
| Pregled       | `/dashboard/costs`                   | Kontrolna tabla agregiranih troškova (premješteno iz Analitike) |
| Pricing       | `/dashboard/costs/pricing`           | Tabela cijena po modelu                                         |
| Budžet        | `/dashboard/costs/budget`            | Budžetski pragovi + upozorenja                                  |
| Quota Sharing | `/dashboard/costs/quota-share`       | Quota Share objedinjuje korištenje +                            |
| Plan Config   | `/dashboard/costs/quota-share/plans` | Plan po provajderu nadjačava                                    |

**Obrazloženje** : Cijene, budžet i podjela kvota su ranije bili pod `Monitoring > Costs Parameters`. Njihovo premještanje u namjenski odjeljak najvišeg nivoa čini ih vidljivim bez navigacije kroz alate za promatranje.

---

## Sekcija Monitoring (reorganizovana)

Sekcija Monitoring sada ima **Aktivnost na vrhu** praćenu sa **3 podgrupe**:

```
Monitoring
├── Activity             ← Feed vremenske linije (stavka najvišeg nivoa)
├── Grupa Logovi
│   ├── Logovi (svi)
│   ├── Proxy logovi
│   └── Konzolni logovi
├── Grupa Revizija
│   ├── Revizijski log
│   ├── MCP revizija
│   └── A2A revizija
└── Grupa Sistem
    ├── Zdravlje
    └── Runtime
```

### Šta se promijenilo u odnosu na staru strukturu

| Prije                                                                                       | Poslije                                            |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Aktivnost = kartica unutar Logova koja je prikazivala Revizijski log                        | Aktivnost = namjenski feed (`/dashboard/activity`) |
| Grupa Parametri troškova u Monitoringu                                                      | Premješteno u sekciju Troškovi                     |
| Ravna lista: Logovi, Aktivnost (logovi), Revizija, Zdravlje, Runtime, Cijene, Budžet, Kvota | Strukturirane 3 grupe + namjenska sekcija Troškovi |

---

## Aktivnost u odnosu na dnevnik revizije

Ovo dvoje se sada razlikuje:

| Dimenzija              | Aktivnost (`/dashboard/activity`)                                   | Dnevnik revizije (`/dashboard/audit`)     |
| ---------------------- | ------------------------------------------------------------------- | ----------------------------------------- |
| **Svrha**              | Feed događaja okrenut korisniku ("šta se nedavno dogodilo")         | Usklađenost / sigurnosni dnevnik          |
| **Izvor podataka**     | `GET /api/compliance/audit-log?level=high`                          | `GET /api/compliance/audit-log?level=all` |
| **Format**             | Vremenska linija, grupirana po danu, ikone glagola + čitljive osobe | Gusta tabela sa stranicama, 50/page       |
| **Filteri**            | Kategorija tipa događaja                                            | Radnja, ozbiljnost, glumac, raspon datuma |
| **Izvoz**              | Nije dostupno                                                       | JSON export                               |
| **Filter glumaca**     | Nije primjenjivo                                                    | Filtriranje po glumcu                     |
| **Prikazani događaji** | Samo radnje visokog nivoa (dozvoljena lista)                        | Svi događaji revizije                     |

### Lista dozvoljenih radnji visokog nivoa

Definirano u `src/lib/audit/highLevelActions.ts`. Kontrolira koji se događaji pojavljuju u sažetku aktivnosti. Lista dozvoljenih uključuje:

- Akreditivi provajdera kreirani, primijenjeni, ažurirani, opozvani, uvezeni ili izvezeni i blokirani pokušaji SSRF
- API ključevi kreirani, regenerirani, izbrisani, zabranjeni, uklonjeni, aktivirani ili deaktivirani i promjene opsega
- Kombinacije koje su izgubile ili još uvijek koriste model koji je napustio katalog dobavljača, pronađene sinhronizacijom modela. Kreiranje, uređivanje i brisanje kombinovanog zapisa ne beleži nijedan događaj
- Prijava lozinkom, većina neuspjelih pokušaja i odjava. Događaji `auth.passkey.*`, `auth.mfa.*` i `cli.connect.*` nalaze se samo u Dnevniku revizije
- Ažuriranja postavki, uključujući i ona koja nisu uspjela
- Webhook create/update/delete
- Skup kvota, planiranje i pohranjivanje promjena (`quota.*` akcije, Grupa B)
- Kreirani ili opozvani sinkronizirani tokeni i otkrivaju API ključ usluge

Događaji koji nisu na ovoj listi pojavljuju se samo u Dnevniku revizije.

### Dodavanje nove akcije visokog nivoa

Uredite `src/lib/audit/highLevelActions.ts` i dodajte niz akcije u `HIGH_LEVEL_ACTIONS`. Ovo zahtijeva PR (lista je kod, a ne može se konfigurirati DB). Odgovarajuća ikona se može dodati u `src/lib/audit/activityIcons.ts`.

---

## Preusmjeravanje: `/dashboard/logs/activity`

Stara putanja `/dashboard/logs/activity` je trajno preusmjerena (HTTP 308) na `/dashboard/activity` putem `permanentRedirect()` u `src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

Naslijeđeni ID bočne trake `logs-activity` je sačuvan u `HIDEABLE_SIDEBAR_ITEM_IDS` (ali uklonjen iz `SIDEBAR_DEFINITIONS`) kako bi se izbjeglo narušavanje korisničkih postavki koje referenciraju stari ID.

---

## i18n

Imenski prostori dodati od strane Grupe B:

| Ključ imenskog prostora | Pokriva                                                                     |
| ----------------------- | --------------------------------------------------------------------------- |
| `sidebar.costsSection`  | Oznaka sekcije troškova                                                     |
| `sidebar.activity`      | Stavka bočne trake aktivnosti                                               |
| `sidebar.logsGroup`     | Oznaka podgrupe logova                                                      |
| `sidebar.systemGroup`   | Oznaka podgrupe sistema                                                     |
| `sidebar.costsOverview` | Stavka pregleda troškova                                                    |
| `activity.*`            | Svi stringovi stranice Aktivnosti (naslov, glagoli, filteri, prazno stanje) |

Izvorni lokaliteti (source-of-truth): `pt-BR` i `en`. Svi ostali 40 lokaliteta koriste engleski kao rezervni putem `next-intl` mehanizma (konfigurisanog u `src/i18n/config.ts`).
