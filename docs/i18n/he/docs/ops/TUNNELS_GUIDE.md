# Tunnels Guide (עברית)

🌐 **Languages:** 🇺🇸 [English](../../../../ops/TUNNELS_GUIDE.md) · 🇪🇹 [am](../../../am/docs/ops/TUNNELS_GUIDE.md) · 🇸🇦 [ar](../../../ar/docs/ops/TUNNELS_GUIDE.md) · 🇦🇿 [az](../../../az/docs/ops/TUNNELS_GUIDE.md) · 🇧🇬 [bg](../../../bg/docs/ops/TUNNELS_GUIDE.md) · 🇧🇩 [bn](../../../bn/docs/ops/TUNNELS_GUIDE.md) · 🇧🇦 [bs](../../../bs/docs/ops/TUNNELS_GUIDE.md) · 🇨🇿 [cs](../../../cs/docs/ops/TUNNELS_GUIDE.md) · 🇩🇰 [da](../../../da/docs/ops/TUNNELS_GUIDE.md) · 🇩🇪 [de](../../../de/docs/ops/TUNNELS_GUIDE.md) · 🇬🇷 [el](../../../el/docs/ops/TUNNELS_GUIDE.md) · 🇪🇸 [es](../../../es/docs/ops/TUNNELS_GUIDE.md) · 🇪🇪 [et](../../../et/docs/ops/TUNNELS_GUIDE.md) · 🇮🇷 [fa](../../../fa/docs/ops/TUNNELS_GUIDE.md) · 🇫🇮 [fi](../../../fi/docs/ops/TUNNELS_GUIDE.md) · 🇫🇷 [fr](../../../fr/docs/ops/TUNNELS_GUIDE.md) · 🇮🇪 [ga](../../../ga/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [gu](../../../gu/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ha](../../../ha/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [hi](../../../hi/docs/ops/TUNNELS_GUIDE.md) · 🇭🇷 [hr](../../../hr/docs/ops/TUNNELS_GUIDE.md) · 🇭🇺 [hu](../../../hu/docs/ops/TUNNELS_GUIDE.md) · 🇦🇲 [hy](../../../hy/docs/ops/TUNNELS_GUIDE.md) · 🇮🇩 [id](../../../id/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [ig](../../../ig/docs/ops/TUNNELS_GUIDE.md) · 🇮🇹 [it](../../../it/docs/ops/TUNNELS_GUIDE.md) · 🇯🇵 [ja](../../../ja/docs/ops/TUNNELS_GUIDE.md) · 🇬🇪 [ka](../../../ka/docs/ops/TUNNELS_GUIDE.md) · 🇰🇭 [km](../../../km/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [kn](../../../kn/docs/ops/TUNNELS_GUIDE.md) · 🇰🇷 [ko](../../../ko/docs/ops/TUNNELS_GUIDE.md) · 🇱🇹 [lt](../../../lt/docs/ops/TUNNELS_GUIDE.md) · 🇱🇻 [lv](../../../lv/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ml](../../../ml/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [mr](../../../mr/docs/ops/TUNNELS_GUIDE.md) · 🇲🇾 [ms](../../../ms/docs/ops/TUNNELS_GUIDE.md) · 🇲🇹 [mt](../../../mt/docs/ops/TUNNELS_GUIDE.md) · 🇲🇲 [my](../../../my/docs/ops/TUNNELS_GUIDE.md) · 🇳🇵 [ne](../../../ne/docs/ops/TUNNELS_GUIDE.md) · 🇳🇱 [nl](../../../nl/docs/ops/TUNNELS_GUIDE.md) · 🇳🇴 [no](../../../no/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [or](../../../or/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [pa](../../../pa/docs/ops/TUNNELS_GUIDE.md) · 🇵🇭 [phi](../../../phi/docs/ops/TUNNELS_GUIDE.md) · 🇵🇱 [pl](../../../pl/docs/ops/TUNNELS_GUIDE.md) · 🇵🇹 [pt](../../../pt/docs/ops/TUNNELS_GUIDE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/ops/TUNNELS_GUIDE.md) · 🇷🇴 [ro](../../../ro/docs/ops/TUNNELS_GUIDE.md) · 🇷🇺 [ru](../../../ru/docs/ops/TUNNELS_GUIDE.md) · 🇱🇰 [si](../../../si/docs/ops/TUNNELS_GUIDE.md) · 🇸🇰 [sk](../../../sk/docs/ops/TUNNELS_GUIDE.md) · 🇸🇮 [sl](../../../sl/docs/ops/TUNNELS_GUIDE.md) · 🇷🇸 [sr](../../../sr/docs/ops/TUNNELS_GUIDE.md) · 🇸🇪 [sv](../../../sv/docs/ops/TUNNELS_GUIDE.md) · 🇰🇪 [sw](../../../sw/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [ta](../../../ta/docs/ops/TUNNELS_GUIDE.md) · 🇮🇳 [te](../../../te/docs/ops/TUNNELS_GUIDE.md) · 🇹🇭 [th](../../../th/docs/ops/TUNNELS_GUIDE.md) · 🇹🇷 [tr](../../../tr/docs/ops/TUNNELS_GUIDE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/ops/TUNNELS_GUIDE.md) · 🇵🇰 [ur](../../../ur/docs/ops/TUNNELS_GUIDE.md) · 🇺🇿 [uz](../../../uz/docs/ops/TUNNELS_GUIDE.md) · 🇻🇳 [vi](../../../vi/docs/ops/TUNNELS_GUIDE.md) · 🇳🇬 [yo](../../../yo/docs/ops/TUNNELS_GUIDE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/ops/TUNNELS_GUIDE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/ops/TUNNELS_GUIDE.md)

---

> **מקור האמת:** `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`, `src/app/api/tunnels/`

OmniRoute יכולה לחשוף את השרת המקומי שלה (`http://localhost:20128`) לאינטרנט הציבורי באמצעות שלושה קצה אחורי של מנהרות. זה שימושי עבור:

- OAuth callbacks מספקי ענן (Antigravity, Gemini, Cursor) שזקוקים להפניה מחדש URL הנגישה לציבור.
- שיתוף המופע המקומי שלך עם חברי צוות מבלי לפרוס VM.
- בדיקות ניידות, מרחוק או חוצות רשתות.

כל שלושת הקצה האחורי מנוהלים בתהליך — OmniRoute starts/stops הבינארי הבסיסי או SDK מלוח המחוונים או REST API. אין צורך בהגדרה של פרוקסי הפוך או מערכתית.

## סקירה מהירה של מנגנוני המנהור

| מנגנון                      | התמדה                                       | עלות                 | הגדרה                                          |
| --------------------------- | ------------------------------------------- | -------------------- | ---------------------------------------------- |
| **Cloudflare Quick Tunnel** | זמני (כתובת ה-URL משתנה בכל הפעלה מחדש)     | חינם                 | ללא הגדרה — מתקין אוטומטית את `cloudflared`    |
| **ngrok**                   | יציב כאשר מוגדר מסלול בתשלום או דומיין קבוע | מסלול חינמי + בתשלום | דורש חשבון ngrok ו-authtoken                   |
| **Tailscale Funnel**        | יציב לכל צומת בתוך ה-tailnet שלכם           | חינם לשימוש אישי     | דורש התקנה והתחברות ל-Tailscale וכן Funnel ACL |

המימושים נמצאים ב-`src/lib/cloudflaredTunnel.ts`,
`src/lib/ngrokTunnel.ts` וב-`src/lib/tailscaleTunnel.ts`. שלושתם מחזירים אובייקט
`status` בעל מבנה משותף, עם השדות `phase`, `running`, `publicUrl`, `apiUrl`,
`targetUrl` ו-`lastError`, כך שלוח הבקרה יכול להציג אותם באופן אחיד.

## 1. מנהרת Cloudflare (מנהרה מהירה + מנהרה בעלת שם)

`src/lib/cloudflaredTunnel.ts` מריץ את `cloudflared` כתהליך בן. הוא תומך
בשני מצבים, שנבחרים לפי קיומה של תצורה למנהרה בעלת שם:

- **מנהרה מהירה (ברירת מחדל).** מריצה `cloudflared tunnel --url
http://localhost:<apiPort>` ומחלצת מ-stdout את כתובת ה-URL שהוקצתה מסוג
  `*.trycloudflare.com`. כתובות ה-URL זמניות ומשתנות בכל הפעלה מחדש.
- **מנהרה בעלת שם (לבחירה).** כאשר `CLOUDFLARED_CONFIG` מצביע אל
  `config.yml` של cloudflared המנוהל מקומית, OmniRoute מריץ `cloudflared tunnel --no-autoupdate
--config <path> run`, וכך מספק לכם **שם מארח יציב ובעל שם**. התצורה
  מספקת את UUID המנהרה, את `credentials-file` ואת ניתוב `ingress`, ולכן לא
  מועבר `--url` ולא נדרש אסימון מלוח הבקרה של Zero Trust. הפקודה `run` קוראת
  את פרטי האימות מהנתיב המוחלט של `credentials-file` בתצורה — אין צורך ב-`cert.pem`
  (הוא משמש רק לניהול מחזור החיים של המנהרה).

התנהגויות עיקריות:

- **התקנה אוטומטית.** בשימוש הראשון, OmniRoute מוריד את הקובץ הבינארי העדכני ביותר של
  `cloudflared` מהמהדורות הרשמיות ב-GitHub (ההתקנה המנוהלת נמצאת תחת
  `DATA_DIR/cloudflared/`). ערך ה-SHA256 של הנכס שהורד מאומת מול
  מניפסט המהדורה לפני ההרצה.
- **פיקוח על התהליך.** ה-PID של cloudflared וכתובת ה-URL שנמצאה נשמרים
  ב-`quick-tunnel-state.json`, כך שלוח הבקרה יכול לשחזר את המצב לאחר טעינות מחדש.

### הגדרת מנהרה בעלת שם (שם מארח יציב)

1. צרו מנהרה המנוהלת מקומית באמצעות ה-CLI של cloudflared (באופן חד-פעמי):

   ```bash
   cloudflared tunnel login
   cloudflared tunnel create omniroute
   cloudflared tunnel route dns omniroute ai.example.com
   ```

2. כתבו קובץ `~/.cloudflared/config.yml` שמנתב את שם המארח שלכם אל יציאת
   ה-API המקומית של OmniRoute (ברירת המחדל היא 20128):

   ```yaml
   tunnel: <UUID-from-create>
   credentials-file: /home/you/.cloudflared/<UUID>.json
   ingress:
     - hostname: ai.example.com
       service: http://127.0.0.1:20128
     - service: http_status:404
   ```

3. הפנו את OmniRoute אל התצורה והפעילו (מחדש) את המנהרה:

   ```bash
   export CLOUDFLARED_CONFIG="/home/you/.cloudflared/config.yml"
   # אופציונלי — דורס את שם המארח שעליו OmniRoute מדווח; אחרת הוא נקרא מתוך
   # כלל ה-ingress הראשון בתצורה:
   # export CLOUDFLARED_HOSTNAME="ai.example.com"
   ```

   הפעילו את המנהרה באותו אופן שבו מפעילים מנהרה מהירה (REST / לוח הבקרה / CLI
   להלן). מנהרה בעלת שם אינה פולטת כתובת URL ציבורית שניתן לחלץ, ולכן המוכנות מזוהה
   מתוך חיבור הקצה הרשום של cloudflared, ו-`publicUrl`/`apiUrl`
   מדווחים מתוך `CLOUDFLARED_HOSTNAME` (או משם המארח בכלל ה-ingress הראשון בתצורה).

### הפעלה / השבתה באמצעות REST

נקודת הקצה משתמשת בגוף `{action: "enable" | "disable"}`, ולא בנתיבים נפרדים
של `start`/`stop`. נדרש אימות לניהול (הפעלת מנהל מערכת או מפתח API של מנהל מערכת).

```bash
# הפעלה
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# מצב
curl http://localhost:20128/api/tunnels/cloudflared \
  -H "Cookie: auth_token=..."

# השבתה
curl -X POST http://localhost:20128/api/tunnels/cloudflared \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

או דרך לוח הבקרה: **הגדרות → מנהרות → Cloudflare**.

### משתני סביבה אופציונליים

| משתנה                                                | מטרה                                                                                                                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `CLOUDFLARED_BIN`                                    | דריסת נתיב הקובץ הבינארי. אם הוגדר והנתיב תקין, OmniRoute משתמש בו במקום להוריד אותו.                                                                        |
| `CLOUDFLARED_PROTOCOL` / `TUNNEL_TRANSPORT_PROTOCOL` | פרוטוקול התעבורה (ברירת המחדל היא `http2`; זמינים גם `quic`, `auto`).                                                                                        |
| `CLOUDFLARED_CONFIG`                                 | נתיב לקובץ `config.yml` של cloudflared המנוהל מקומית. כאשר מוגדר, OmniRoute מפעיל מנהרה **בעלת שם/מתמידה** (`tunnel --config <path> run`) במקום מנהרה מהירה. |
| `CLOUDFLARED_HOSTNAME`                               | דורס את שם המארח הציבורי המדווח של המנהרה בעלת השם (למשל `ai.example.com`). כאשר אינו מוגדר, הערך נקרא משם המארח הראשון של `ingress` בתצורה.                 |

## 2. ngrok

`src/lib/ngrokTunnel.ts` משתמש ב-**`@ngrok/ngrok` SDK** (בתהליך, ללא תת-תהליך CLI ). המודול המקורי מיובא בעצלתיים בהתחלה הראשונה כך שפלטפורמות ללא קבצים בינאריים מובנים מראש לא ישברו את האפליקציה בעת האתחול.

### דרישות מוקדמות

1. הירשם ב- <https://ngrok.com>.
2. העתק את האישור שלך מלוח המחוונים של ngrok.
3. ספק אותו באמצעות:
   - `.env`: `NGROK_AUTHTOKEN=<token>`, או
   - לוּחַ מַחווָנִים:** הגדרות → Tunnels → ngrok** , או
   - REST body (one-shot): `{"action":"enable","authToken":"<token>"}`, מתקבל רק מהמחשב הזה או מהרשת המקומית שלו (loopback או LAN פרטי, לעולם לא דרך פרוקסי הפוך). לוח מחוונים מרוחק מאפשר את המנהרה עם ה- `NGROK_AUTHTOKEN` של השרת.

אם אף אחד מהם אינו מוגדר, הסטטוס מחזיר `phase: "needs_auth"`.

### הפעל / השבת באמצעות REST

```bash
# Enable (uses NGROK_AUTHTOKEN from env)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable"}'

# Enable with inline token (this machine or its LAN only; a remote caller gets 403)
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"enable","authToken":"2abc..."}'

# Status
curl http://localhost:20128/api/tunnels/ngrok \
  -H "Cookie: auth_token=..."

# Disable
curl -X POST http://localhost:20128/api/tunnels/ngrok \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"action":"disable"}'
```

התגובה כוללת את ה- `publicUrl` המוקצה (למשל `https://abcd-1234.ngrok-free.app`). יש להגדיר דומיינים, אזורים וכללי מדיניות מותאמים אישית בלוח המחוונים ngrok — OmniRoute עצמו רק מעביר את היעד המקומי URL ל- SDK.

## 3. Tailscale Funnel

`src/lib/tailscaleTunnel.ts` מתזמר את המערכת `tailscale` CLI כדי לחשוף את יציאת API המקומית באמצעות** מַשׁפֵּך** (יציאה ציבורית לאינטרנט של Tailscale לשרת). הוא תומך במחזור החיים המלא: התקנה, התחברות, התחלת הדמון, הפעל, השבת.

היישום מפעיל `tailscale funnel --bg <port>` (מצב רקע). URL הציבורי יש את הצורה `https://<machine>.<tailnet>.ts.net/`.

### דרישות מוקדמות

1. התקן Tailscale (או תן ל- OmniRoute לעשות את זה — ראה נקודת קצה `install` למטה).
2. היכנס (`tailscale login` או דרך נקודת הקצה `login` של OmniRoute).
3. הפעל משפך עבור הרשת שלך במסוף הניהול Tailscale :
   <https://login.tailscale.com/admin/settings/features>.

ב- Linux ו- macOS הדמון (`tailscaled`) דורש `sudo` כדי לשלוט. נקודות הקצה של POST מקבלים שדה `sudoPassword` אופציונלי שמועבר למטמון הסיסמה MITM של OmniRoute(`getCachedPassword` / `setCachedPassword`) למשך השיחה. Windows משתמש בהתקנת שירות ברירת המחדל ב- `C:\Program Files\Tailscale\tailscale.exe`.

### מה אפשר לשנות ולעצור

OmniRoute מנהל ערך אחד ב- Tailscale: `/` ביציאה 443, מצביע על יציאת API משלו.

**לְאַפשֵׁר** פותח את הערך הזה. כאשר יציאה 443 כבר בשימוש על ידי ערך Tailscale אחר, או כאשר לא ניתן לקרוא את הערכים הנוכחיים, הוא עונה `409` עם הסיבה ולא משנה דבר.

**לְהַפְסִיק** סוגר את הערך הזה, ואז קורא את הערכים שוב כדי לאשר אותו. אם לא ניתן לאשר זאת, הוא עונה `500`, המנהרה נשארת מסומנת כמופעלת, ותוכל לבדוק את המצב עם `tailscale funnel status`. לתשובה יש שני שדות נוספים:

| שָׂדֶה      | עֵרֶך              | מַשְׁמָעוּת                                                               |
| -------- | ---------------- | -------------------------------------------------------------------- |
| `funnel` | `closed`         | המשפך סגור                                                           |
| `funnel` | `closed_port`    | המשפך סגור, ומשפך כבוי כעת עבור כל יציאה 443                         |
| `funnel` | `open_elsewhere` | הכניסה של OmniRoute סגורה, אבל עוד אחד שומר על יציאה 443 פתוחה       |
| `daemon` | `stopped`        | OmniRoute התחיל `tailscaled`, וזה נגמר                               |
| `daemon` | `not_ours`       | OmniRoute לא התחיל `tailscaled`, אז הוא ממשיך לפעול                  |
| `daemon` | `needs_password` | OmniRoute התחיל `tailscaled`, אבל צריך `sudoPassword` כדי לעצור אותו |
| `daemon` | `unverified`     | זה לא בטוח ש- OmniRoute התחיל `tailscaled`, או שזה נגמר              |
| `daemon` | `kept_in_use`    | OmniRoute התחיל `tailscaled`, אבל משהו אחר מוגש דרכו                 |

ב- Windows, Tailscale הוא שירות של כל המכונה ו- OmniRoute לעולם לא עוצר אותו.

### נקודות REST

Tailscale יש משטח עשיר יותר מהחלקים האחוריים האחרים מכיוון שהתקנה, כניסה, דמון ומנהרה הם דאגות נפרדות.

| נקודת קצה                             | שִׁיטָה   | מַטָרָה                                                     |
| ------------------------------------- | ------ | -------------------------------------------------------- |
| `/api/tunnels/tailscale`              | `GET`  | מצב מנהרה מצטבר (`phase`, `tunnelUrl`, `apiUrl`, וכו')   |
| `/api/tunnels/tailscale/check`        | `GET`  | בדיקה ברמה נמוכה יותר: מותקן? מחובר? דמון רץ?            |
| `/api/tunnels/tailscale/install`      | `POST` | התקן Tailscale (אירועי התקדמות בזרימת SSE) — Linux/macOS |
| `/api/tunnels/tailscale/start-daemon` | `POST` | התחל `tailscaled` על Linux/macOS                         |
| `/api/tunnels/tailscale/login`        | `POST` | התחל את זרימת הכניסה; מחזיר `authUrl` לפתיחה בדפדפן      |
| `/api/tunnels/tailscale/enable`       | `POST` | הפעל את המשפך עבור יציאת API                             |
| `/api/tunnels/tailscale/disable`      | `POST` | עצור את המשפך                                            |

כל נקודות הקצה Tailscale דורשות אישור ניהול (ראה `routeUtils.ts :: requireTailscaleAuth`).

הפעלה לדוגמה:

```bash
curl -X POST http://localhost:20128/api/tunnels/tailscale/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: auth_token=..." \
  -d '{"sudoPassword":"<linux-pwd>","port":20128}'
```

אם משפך אינו מופעל במסוף הניהול, התגובה כוללת `funnelNotEnabled: true` בתוספת `enableUrl` לפתיחה בדפדפן.

### אופציונלי env vars

| מִשְׁתַנֶה           | מַטָרָה                              |
| --------------- | --------------------------------- |
| `TAILSCALE_BIN` | עוקף את הנתיב הבינארי `tailscale` |

## סיכום נקודת קצה

| נקודת קצה                             | שִׁיטָה   | גוּף                                 | Auth  |
| ------------------------------------- | ------ | ----------------------------------- | ----- |
| `/api/tunnels/cloudflared`            | `GET`  | —                                   | הַנהָלָה |
| `/api/tunnels/cloudflared`            | `POST` | `{action: "enable" \| "disable"}`   | הַנהָלָה |
| `/api/tunnels/ngrok`                  | `GET`  | —                                   | הַנהָלָה |
| `/api/tunnels/ngrok`                  | `POST` | `{action, authToken?}`              | הַנהָלָה |
| `/api/tunnels/tailscale`              | `GET`  | —                                   | הַנהָלָה |
| `/api/tunnels/tailscale/check`        | `GET`  | —                                   | הַנהָלָה |
| `/api/tunnels/tailscale/install`      | `POST` | `{sudoPassword?}` (SSE)             | הַנהָלָה |
| `/api/tunnels/tailscale/start-daemon` | `POST` | `{sudoPassword?}`                   | הַנהָלָה |
| `/api/tunnels/tailscale/login`        | `POST` | `{hostname?}`                       | הַנהָלָה |
| `/api/tunnels/tailscale/enable`       | `POST` | `{sudoPassword?, hostname?, port?}` | הַנהָלָה |
| `/api/tunnels/tailscale/disable`      | `POST` | `{sudoPassword?}`                   | הַנהָלָה |

אין נקודת קצה `/api/settings/tunnels` מרכזית — כל קצה אחורי הוא עצמאי.

ה- ngrok `POST` מקבל `authToken` בגוף רק מ-loopback או ה- LAN הפרטי; מתקשר מרוחק מקבל `403` ומאפשר את המנהרה עם `NGROK_AUTHTOKEN` של השרת.

## שיקולים לגבי קריאות חוזרות של OAuth

כאשר חושפים את OmniRoute דרך מנהרה, לוח הבקרה ותהליכי OAuth חייבים
לבנות כתובות URL לקריאה חוזרת על בסיס שם המארח **הציבורי**, ולא `localhost`. אחרת,
ספק ה-OAuth מפנה את המשתמש בחזרה לכתובת URL שהשרתים שלו אינם יכולים להגיע אליה,
ותהליך לחיצת היד נכשל.

עריכות בלוח הבקרה ושמירת הגדרות אינן דורשות קיבוע של שם מארח המנהרה בתוך
`NEXT_PUBLIC_BASE_URL`. לוח הבקרה המאומת שולח בקשות לא-בטוחות מאותו מקור
באמצעות אסימון CSRF הקשור להפעלה, ולכן עדיין ניתן להשתמש בשמות מארח זמניים של Cloudflare Quick Tunnel
לצורך ניהול רגיל דרך ממשק המשתמש לאחר ההתחברות.

הגדירו:

```bash
NEXT_PUBLIC_BASE_URL=https://<your-tunnel-host>
```

והפעילו מחדש את OmniRoute לפני התחלת OAuth. במנהרות Cloudflare Quick
זמניות, כתובת ה-URL משתנה לאחר כל הפעלה מחדש, ולכן לשימוש ב-OAuth בסביבת ייצור העדיפו את ngrok עם דומיין
שמור או את Tailscale Funnel.

## תקינות וניטור

לוח הבקרה מציג את מצב המנהרה תחת **הגדרות ← מנהרות**:

- מנגנונים פעילים וה-`phase` הנוכחי (`stopped`, `starting`, `running`,
  `needs_auth`, `error`).
- כתובת ה-URL הציבורית הנוכחית וכתובת ה-URL הנגזרת של ה-API (`<publicUrl>/v1`).
- כתובת ה-URL של היעד המקומי שאליו המנהרה מעבירה תעבורה.
- הודעת השגיאה האחרונה, אם קיימת.

לניטור תכנותי, בצעו תשאול מחזורי של נקודות הקצה `GET` עבור כל מנגנון. מותר להפעיל יותר
ממנגנון אחד בו-זמנית; OmniRoute יעקוב אחר כל אחד מהם
בנפרד.

## פתרון בעיות

### "לא נמצא בינארי עם התרחבות ענן"

OmniRoute מנסה להתקין אוטומטית בשימוש ראשון. אם ההתקנה חסומה (רשת מוגבלת, אין גישה ל- GitHub ), הורד `cloudflared` ידנית מ
<https://github.com/cloudflare/cloudflared/releases> וסט
`CLOUDFLARED_BIN=/path/to/cloudflared`.

### "ngrok: אישור אישור נדרש"

`phase: "needs_auth"` אומר שלא נמצא אישור אישור. הגדר `NGROK_AUTHTOKEN` ב- `.env`, הגדר אותו דרך לוח המחוונים, או, מהמחשב הזה או מהרשת המקומית שלו, העבר `authToken` בגוף POST enable.

### "tailscale: funnel not enabled"

כאשר תגובת ההפעלה כוללת `funnelNotEnabled: true`, משפך מושבת עבור הרשת שלך. פתח את ה- `enableUrl` שהוחזר (או את דף התכונות של מסוף הניהול) והפעל את המשפך.

### "פורט 443 כבר בשימוש על ידי כניסת Tailscale אחרת"

הפעל `tailscale serve status` כדי לראות מה משתמש ביציאה 443. העבר את הערך הזה ליציאה אחרת או כבה אותו ואז הפעל את המשפך שוב.

### שינויי URL במנהרה נשברים OAuth

השתמש ngrok עם דומיין שמור או Tailscale Funnel (שניהם יציבים לכל צומת). Cloudflare Quick Tunnels הן ארעיות בעיצובן ואינן מומלצות להתקשרות חוזרת OAuth ארוכת חיים.

### הרשאה נדחתה על Linux/macOS עבור Tailscale

`tailscaled` צריך שורש. ספק `sudoPassword` לנקודת הקצה הרלוונטית POST, או הפעל את הדמון בעצמך (`sudo systemctl start tailscaled`).

## ראו גם

- [PROXY_GUIDE.md](./PROXY_GUIDE.md) — פרוקסי יוצא (1proxy, SOCKS5, HTTP) עבור
  תעבורת יציאה.
- [ENVIRONMENT.md](../reference/ENVIRONMENT.md) — רשימה מלאה של משתני סביבה, כולל
  `NEXT_PUBLIC_BASE_URL`.
- [FLY_IO_DEPLOYMENT_GUIDE.md](./FLY_IO_DEPLOYMENT_GUIDE.md),
  [DOCKER_GUIDE.md](../guides/DOCKER_GUIDE.md) — חלופות למנהור עבור
  אירוח ציבורי יציב.
- קוד מקור: `src/lib/{cloudflaredTunnel,ngrokTunnel,tailscaleTunnel}.ts`,
  `src/app/api/tunnels/`.
