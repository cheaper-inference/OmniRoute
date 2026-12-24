# Monitoring & Costs — Navigation Structure (Eesti)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇭 [phi](../../../phi/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Rakendatud rühmas B (plaan 16). Vt `src/shared/constants/sidebarVisibility.ts`.

---

## Kõrgtaseme navigeerimine

Juhtpaneeli külgribal (pärast rühma B muudatusi) on järgmised ülataseme jaotised selles järjekorras:

```
Avaleht
Teenusepakkujad
Kombod
API võtmed
Seaded
Analüütika
Kulud          ← UUS (rühm B, plaan 16)
Jälgimine      ← ÜMBER KORRALDATUD (rühm B, plaan 16)
...
```

---

## Kulude jaotis (uus, tase 1)

Tee eesliide: `/dashboard/costs/`

| Üksus                  | URL                                  | Kirjeldus                                           |
| ---------------------- | ------------------------------------ | --------------------------------------------------- |
| Ülevaade               | `/dashboard/costs`                   | Koondkulude armatuurlaud (Analyticsist teisaldatud) |
| Hinnakujundus          | `/dashboard/costs/pricing`           | Mudelipõhine hinnatabel                             |
| Eelarve                | `/dashboard/costs/budget`            | Eelarve künnised + hoiatused                        |
| Kvoodi jagamine        | `/dashboard/costs/quota-share`       | Kvoot Share pools + kasutamine                      |
| Plaani konfiguratsioon | `/dashboard/costs/quota-share/plans` | Pakkujapõhine plaan alistab                         |

**Põhjendus** : hinnakujundus, eelarve ja kvoodijagamine olid varem `Monitoring > Costs Parameters` all. Nende teisaldamine spetsiaalsesse tipptaseme jaotisesse muudab need leitavaks ilma vaatlemistööriistades navigeerimata.

---

## Jälgimise jaotis (ümber korraldatud)

Jälgimise jaotises on nüüd **Tegevused kõige ülal**, millele järgneb **3 alamrühma**:

```
Jälgimine
├── Tegevused             ← Ajajoone voog (ülataseme üksus)
├── Logide rühm
│   ├── Logid (kõik)
│   ├── Puhverserveri logid
│   └── Konsoolilogid
├── Auditi rühm
│   ├── Auditilogi
│   ├── MCP audit
│   └── A2A audit
└── Süsteemi rühm
    ├── Seisund
    └── Käituskeskkond
```

### Mis võrreldes vana struktuuriga muutus

| Enne                                                                                         | Pärast                                                |
| -------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Tegevused = logides olev vahekaart, mis kuvas auditilogi                                     | Tegevused = eraldiseisev voog (`/dashboard/activity`) |
| Kulude parameetrite rühm jälgimise all                                                       | Teisaldatud kulude jaotisse                           |
| Lame loend: logid, tegevused (logid), audit, seisund, käituskeskkond, hinnad, eelarve, kvoot | Struktureeritud 3 rühma + eraldiseisev kulude jaotis  |

---

## Tegevus vs auditi logi

Need kaks on nüüd erinevad:

| Mõõtmed                | Tegevus (`/dashboard/activity`)                                   | Auditi logi (`/dashboard/audit`)            |
| ---------------------- | ----------------------------------------------------------------- | ------------------------------------------- |
| **Eesmärk**            | Kasutajale suunatud sündmuste voog ("mis hiljuti juhtus")         | Vastavuse / turvalisuse logi                |
| **Andmeallikas**       | `GET /api/compliance/audit-log?level=high`                        | `GET /api/compliance/audit-log?level=all`   |
| **Vorming**            | Päevade kaupa rühmitatud ajaskaala, inimloetavad verbid + ikoonid | Tihe lehekülgedega tabel, 50/page           |
| **Filtrid**            | Sündmuse tüübi kategooria                                         | Tegevus, tõsidus, näitleja, kuupäevavahemik |
| **Ekspordi**           | Ei ole saadaval                                                   | JSON eksport                                |
| **Näitleja filter**    | Ei kohaldata                                                      | Filtreeritav näitleja järgi                 |
| **Näidatud sündmused** | Ainult kõrgetasemelised toimingud (lubade loend)                  | Kõik auditi sündmused                       |

### Kõrgetasemeliste toimingute lubatud loend

Määratletud keeles `src/lib/audit/highLevelActions.ts`. Juhib, millised sündmused kuvatakse tegevuste voos. Lubatud loend sisaldab:

- Pakkuja mandaadid on loodud, rakendatud, värskendatud, tühistatud, imporditud või eksporditud ja blokeeritud SSRF katsed
- API võtmed loodud, uuesti genereeritud, kustutatud, keelatud, deblokeeritud, aktiveeritud või deaktiveeritud ja ulatuse muudatused
- Mudeli sünkroonimise abil leitud kombinatsioonid, mis kaotasid pakkuja kataloogist lahkunud mudeli või kasutavad seda endiselt. Kombo loomine, redigeerimine ja kustutamine ei salvesta sündmusi
- Parooliga sisselogimine, enamik ebaõnnestunud katseid ja väljalogimine. Sündmused `auth.passkey.*`, `auth.mfa.*` ja `cli.connect.*` on ainult auditilogis
- Seadete värskendused, sealhulgas need, mis ebaõnnestusid
- Veebihaak create/update/delete
- Kvoodikogum, plaan ja poe muudatused (`quota.*` toimingud, rühm B)
- Loodud või tühistatud sünkroonimismärgid ja teenuse API võtme paljastamine

Selles loendis mitteolevad sündmused kuvatakse ainult auditilogis.

### Uue kõrgetasemelise toimingu lisamine

Redigeerige `src/lib/audit/highLevelActions.ts` ja lisage toimingustring `HIGH_LEVEL_ACTIONS`-le. Selleks on vaja PR (loend on kood, mitte DB-ga konfigureeritav). Vastava ikooni saab lisada `src/lib/audit/activityIcons.ts`.

---

## Ümbersuunamine: `/dashboard/logs/activity`

Vana tee `/dashboard/logs/activity` suunatakse faili
`src/app/(dashboard)/dashboard/logs/activity/page.tsx` funktsiooni `permanentRedirect()`
kaudu püsivalt (HTTP 308) teele `/dashboard/activity`.

Pärandkülgriba ID `logs-activity` on säilitatud muutujas `HIDEABLE_SIDEBAR_ITEM_IDS`
(kuid eemaldatud muutujast `SIDEBAR_DEFINITIONS`), et vältida vanale ID-le
viitavate kasutaja eelseadistuste rikkumist.

---

## i18n

Rühma B lisatud nimeruumid:

| Nimeruumi võti          | Hõlmab                                                                 |
| ----------------------- | ---------------------------------------------------------------------- |
| `sidebar.costsSection`  | Kulude jaotise silt                                                    |
| `sidebar.activity`      | Külgriba tegevuste üksus                                               |
| `sidebar.logsGroup`     | Logide alamrühma silt                                                  |
| `sidebar.systemGroup`   | Süsteemi alamrühma silt                                                |
| `sidebar.costsOverview` | Kulude ülevaate üksus                                                  |
| `activity.*`            | Kõik tegevuste lehe stringid (pealkiri, tegusõnad, filtrid, tühi olek) |

Lähtetõe lokaadid: `pt-BR` ja `en`. Kõik ülejäänud 40 lokaati kasutavad
`next-intl` varumehhanismi kaudu inglise keelt (seadistatud failis `src/i18n/config.ts`).
