# Monitoring & Costs — Navigation Structure (Filipino)

🌐 **Languages:** 🇺🇸 [English](../../../../architecture/MONITORING_SECTIONS.md) · 🇪🇹 [am](../../../am/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇦 [ar](../../../ar/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇿 [az](../../../az/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇬 [bg](../../../bg/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇩 [bn](../../../bn/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇦 [bs](../../../bs/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇿 [cs](../../../cs/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇰 [da](../../../da/docs/architecture/MONITORING_SECTIONS.md) · 🇩🇪 [de](../../../de/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇷 [el](../../../el/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇸 [es](../../../es/docs/architecture/MONITORING_SECTIONS.md) · 🇪🇪 [et](../../../et/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇷 [fa](../../../fa/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇮 [fi](../../../fi/docs/architecture/MONITORING_SECTIONS.md) · 🇫🇷 [fr](../../../fr/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇪 [ga](../../../ga/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [gu](../../../gu/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ha](../../../ha/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇱 [he](../../../he/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [hi](../../../hi/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇷 [hr](../../../hr/docs/architecture/MONITORING_SECTIONS.md) · 🇭🇺 [hu](../../../hu/docs/architecture/MONITORING_SECTIONS.md) · 🇦🇲 [hy](../../../hy/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇩 [id](../../../id/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [ig](../../../ig/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇹 [it](../../../it/docs/architecture/MONITORING_SECTIONS.md) · 🇯🇵 [ja](../../../ja/docs/architecture/MONITORING_SECTIONS.md) · 🇬🇪 [ka](../../../ka/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇭 [km](../../../km/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [kn](../../../kn/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇷 [ko](../../../ko/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇹 [lt](../../../lt/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇻 [lv](../../../lv/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ml](../../../ml/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [mr](../../../mr/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇾 [ms](../../../ms/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇹 [mt](../../../mt/docs/architecture/MONITORING_SECTIONS.md) · 🇲🇲 [my](../../../my/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇵 [ne](../../../ne/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇱 [nl](../../../nl/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇴 [no](../../../no/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [or](../../../or/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [pa](../../../pa/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇱 [pl](../../../pl/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇹 [pt](../../../pt/docs/architecture/MONITORING_SECTIONS.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇴 [ro](../../../ro/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇺 [ru](../../../ru/docs/architecture/MONITORING_SECTIONS.md) · 🇱🇰 [si](../../../si/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇰 [sk](../../../sk/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇮 [sl](../../../sl/docs/architecture/MONITORING_SECTIONS.md) · 🇷🇸 [sr](../../../sr/docs/architecture/MONITORING_SECTIONS.md) · 🇸🇪 [sv](../../../sv/docs/architecture/MONITORING_SECTIONS.md) · 🇰🇪 [sw](../../../sw/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [ta](../../../ta/docs/architecture/MONITORING_SECTIONS.md) · 🇮🇳 [te](../../../te/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇭 [th](../../../th/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇷 [tr](../../../tr/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/architecture/MONITORING_SECTIONS.md) · 🇵🇰 [ur](../../../ur/docs/architecture/MONITORING_SECTIONS.md) · 🇺🇿 [uz](../../../uz/docs/architecture/MONITORING_SECTIONS.md) · 🇻🇳 [vi](../../../vi/docs/architecture/MONITORING_SECTIONS.md) · 🇳🇬 [yo](../../../yo/docs/architecture/MONITORING_SECTIONS.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/architecture/MONITORING_SECTIONS.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/architecture/MONITORING_SECTIONS.md)

---

> Ipinatupad sa Group B (plan 16). Tingnan ang `src/shared/constants/sidebarVisibility.ts`.

---

## Mataas na Antas na Nabigasyon

Ang sidebar ng dashboard (pagkatapos ng Group B) ay may mga sumusunod na seksyon sa pinakamataas na antas, ayon sa pagkakasunod-sunod:

```
Home
Mga Provider
Mga Combo
Mga API Key
Mga Setting
Analytics
Mga Gastos          ← BAGO (Group B, plan 16)
Pagsubaybay          ← MULING INAYOS (Group B, plan 16)
...
```

---

## Seksyon ng mga gastos (bago, antas 1)

Path prefix: `/dashboard/costs/`

| item                 | URL                                  | Paglalarawan                                                      |
| -------------------- | ------------------------------------ | ----------------------------------------------------------------- |
| Pangkalahatang-ideya | `/dashboard/costs`                   | Pinagsama-samang dashboard ng gastos (inilipat mula sa Analytics) |
| Pagpepresyo          | `/dashboard/costs/pricing`           | Per-modelo na talahanayan ng pagpepresyo                          |
| Badyet               | `/dashboard/costs/budget`            | Mga alerto + sa mga limitasyon ng badyet                          |
| Pagbabahagi ng Quota | `/dashboard/costs/quota-share`       | Quota Share pool + paggamit                                       |
| Plan Config          | `/dashboard/costs/quota-share/plans` | Ino-override ang plano ng bawat provider                          |

**Katuwiran** : Ang Pagpepresyo, Badyet, at Pagbabahagi ng Quota ay dating nasa ilalim `Monitoring > Costs Parameters`. Ang paglipat sa kanila sa isang nakalaang top-level na seksyon ay ginagawa silang matuklasan nang hindi nagna-navigate sa pamamagitan ng observability tooling.

---

## Seksyon ng Pagsubaybay (muling inayos)

Ang seksyon ng Pagsubaybay ay mayroon na ngayong **Aktibidad sa itaas** na sinusundan ng **3 subgroup**:

```
Pagsubaybay
├── Aktibidad            ← Timeline feed (item sa pinakamataas na antas)
├── Grupo ng Mga Log
│   ├── Mga Log (lahat)
│   ├── Mga Proxy Log
│   └── Mga Console Log
├── Grupo ng Audit
│   ├── Log ng Audit
│   ├── MCP Audit
│   └── A2A Audit
└── Grupo ng System
    ├── Kalagayan
    └── Runtime
```

### Mga pagbabago mula sa lumang istruktura

| Dati                                                                                                   | Ngayon                                                |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| Aktibidad = tab sa loob ng Mga Log na nagre-render sa Log ng Audit                                     | Aktibidad = nakalaang feed (`/dashboard/activity`)    |
| Grupo ng Mga Parameter ng Gastos sa Pagsubaybay                                                        | Inilipat sa seksyon ng Mga Gastos                     |
| Patag na listahan: Mga Log, Aktibidad (mga log), Audit, Kalagayan, Runtime, Pagpepresyo, Badyet, Quota | Nakaayos na 3 grupo + nakalaang seksyon ng Mga Gastos |

---

## Aktibidad vs Audit Log

Ang dalawang ito ay naiiba na ngayon:

| Dimensyon                    | Aktibidad (`/dashboard/activity`)                                                   | Log ng Audit (`/dashboard/audit`)         |
| ---------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------- |
| **Layunin**                  | Feed ng kaganapan na nakaharap sa user ("ano ang nangyari kamakailan")              | Pagsunod / log ng seguridad               |
| **Pinagmulan ng data**       | `GET /api/compliance/audit-log?level=high`                                          | `GET /api/compliance/audit-log?level=all` |
| **Format**                   | Timeline, nakapangkat ayon sa araw, mga icon na + na nababasa ng mga pandiwa ng tao | Siksikan paginaged table, 50/page         |
| **Mga filter**               | Kategorya ng uri ng kaganapan                                                       | Aksyon, kalubhaan, aktor, hanay ng petsa  |
| **I-export**                 | Hindi available                                                                     | JSON export                               |
| **Filter ng aktor**          | Hindi naaangkop                                                                     | Nai-filter ng aktor                       |
| **Mga kaganapang ipinakita** | Mga pagkilos na may mataas na antas lamang (allowlist)                              | Lahat ng mga kaganapan sa pag-audit       |

### High-Level Actions allowlist

Tinukoy sa `src/lib/audit/highLevelActions.ts`. Kinokontrol kung aling mga kaganapan ang lalabas sa feed ng Aktibidad. Kasama sa allowlist ang:

- Mga kredensyal ng provider na ginawa, inilapat, na-update, binawi, na-import o na-export, at na-block ang mga pagtatangka SSRF
- Ang mga API key na ginawa, na-regenerate, na-delete, na-ban, na-unban, na-activate o na-deactivate, at mga pagbabago sa saklaw
- Mga combo na nawala o gumagamit pa rin ng isang modelo na umalis sa catalog ng provider, na nakita ng pag-sync ng modelo. Ang paggawa, pag-edit at pagtanggal ng combo ay hindi nagtatala ng kaganapan
- Pag-sign in ng password, karamihan sa mga nabigong pagtatangka at pag-logout. Ang `auth.passkey.*`, `auth.mfa.*` at `cli.connect.*` na kaganapan ay nasa Audit Log lamang
- Mga update sa mga setting, kabilang ang mga nabigo
- Webhook create/update/delete
- Quota pool, plano at mga pagbabago sa tindahan (`quota.*` actions, Group B)
- I-sync ang mga token na ginawa o binawi, at nagpapakita ng isang service API key

Ang mga kaganapang wala sa listahang ito ay lalabas lamang sa Audit Log.

### Pagdaragdag ng bagong high-level na pagkilos

I-edit `src/lib/audit/highLevelActions.ts` at idagdag ang action string sa `HIGH_LEVEL_ACTIONS`. Nangangailangan ito ng PR (ang listahan ay code, hindi DB-configure). Maaaring idagdag ang kaukulang icon sa `src/lib/audit/activityIcons.ts`.

---

## Redirect: `/dashboard/logs/activity`

Ang lumang path na `/dashboard/logs/activity` ay permanenteng nire-redirect (HTTP 308) sa
`/dashboard/activity` sa pamamagitan ng `permanentRedirect()` sa
`src/app/(dashboard)/dashboard/logs/activity/page.tsx`.

Ang legacy na sidebar ID na `logs-activity` ay pinananatili sa `HIDEABLE_SIDEBAR_ITEM_IDS`
(ngunit inalis sa `SIDEBAR_DEFINITIONS`) upang maiwasang masira ang mga preset ng user na
tumutukoy sa lumang ID.

---

## i18n

Mga namespace na idinagdag ng Group B:

| Namespace key           | Saklaw                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------ |
| `sidebar.costsSection`  | Label ng seksyon ng Mga Gastos                                                       |
| `sidebar.activity`      | Item ng Aktibidad sa sidebar                                                         |
| `sidebar.logsGroup`     | Label ng subgroup ng Mga Log                                                         |
| `sidebar.systemGroup`   | Label ng subgroup ng System                                                          |
| `sidebar.costsOverview` | Item ng pangkalahatang-ideya ng Mga Gastos                                           |
| `activity.*`            | Lahat ng string sa page ng Aktibidad (pamagat, mga pandiwa, mga filter, empty state) |

Mga source-of-truth na locale: `pt-BR` at `en`. Ang lahat ng iba pang 40 locale ay bumabalik sa
English sa pamamagitan ng fallback mechanism ng `next-intl` (naka-configure sa `src/i18n/config.ts`).
