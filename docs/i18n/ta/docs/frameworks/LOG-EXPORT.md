# Log export (தமிழ்)

🌐 **Languages:** 🇺🇸 [English](../../../../frameworks/LOG-EXPORT.md) · 🇪🇹 [am](../../../am/docs/frameworks/LOG-EXPORT.md) · 🇸🇦 [ar](../../../ar/docs/frameworks/LOG-EXPORT.md) · 🇦🇿 [az](../../../az/docs/frameworks/LOG-EXPORT.md) · 🇧🇬 [bg](../../../bg/docs/frameworks/LOG-EXPORT.md) · 🇧🇩 [bn](../../../bn/docs/frameworks/LOG-EXPORT.md) · 🇧🇦 [bs](../../../bs/docs/frameworks/LOG-EXPORT.md) · 🇨🇿 [cs](../../../cs/docs/frameworks/LOG-EXPORT.md) · 🇩🇰 [da](../../../da/docs/frameworks/LOG-EXPORT.md) · 🇩🇪 [de](../../../de/docs/frameworks/LOG-EXPORT.md) · 🇬🇷 [el](../../../el/docs/frameworks/LOG-EXPORT.md) · 🇪🇸 [es](../../../es/docs/frameworks/LOG-EXPORT.md) · 🇪🇪 [et](../../../et/docs/frameworks/LOG-EXPORT.md) · 🇮🇷 [fa](../../../fa/docs/frameworks/LOG-EXPORT.md) · 🇫🇮 [fi](../../../fi/docs/frameworks/LOG-EXPORT.md) · 🇫🇷 [fr](../../../fr/docs/frameworks/LOG-EXPORT.md) · 🇮🇪 [ga](../../../ga/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [gu](../../../gu/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [ha](../../../ha/docs/frameworks/LOG-EXPORT.md) · 🇮🇱 [he](../../../he/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [hi](../../../hi/docs/frameworks/LOG-EXPORT.md) · 🇭🇷 [hr](../../../hr/docs/frameworks/LOG-EXPORT.md) · 🇭🇺 [hu](../../../hu/docs/frameworks/LOG-EXPORT.md) · 🇦🇲 [hy](../../../hy/docs/frameworks/LOG-EXPORT.md) · 🇮🇩 [id](../../../id/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [ig](../../../ig/docs/frameworks/LOG-EXPORT.md) · 🇮🇹 [it](../../../it/docs/frameworks/LOG-EXPORT.md) · 🇯🇵 [ja](../../../ja/docs/frameworks/LOG-EXPORT.md) · 🇬🇪 [ka](../../../ka/docs/frameworks/LOG-EXPORT.md) · 🇰🇭 [km](../../../km/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [kn](../../../kn/docs/frameworks/LOG-EXPORT.md) · 🇰🇷 [ko](../../../ko/docs/frameworks/LOG-EXPORT.md) · 🇱🇹 [lt](../../../lt/docs/frameworks/LOG-EXPORT.md) · 🇱🇻 [lv](../../../lv/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [ml](../../../ml/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [mr](../../../mr/docs/frameworks/LOG-EXPORT.md) · 🇲🇾 [ms](../../../ms/docs/frameworks/LOG-EXPORT.md) · 🇲🇹 [mt](../../../mt/docs/frameworks/LOG-EXPORT.md) · 🇲🇲 [my](../../../my/docs/frameworks/LOG-EXPORT.md) · 🇳🇵 [ne](../../../ne/docs/frameworks/LOG-EXPORT.md) · 🇳🇱 [nl](../../../nl/docs/frameworks/LOG-EXPORT.md) · 🇳🇴 [no](../../../no/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [or](../../../or/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [pa](../../../pa/docs/frameworks/LOG-EXPORT.md) · 🇵🇭 [phi](../../../phi/docs/frameworks/LOG-EXPORT.md) · 🇵🇱 [pl](../../../pl/docs/frameworks/LOG-EXPORT.md) · 🇵🇹 [pt](../../../pt/docs/frameworks/LOG-EXPORT.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/frameworks/LOG-EXPORT.md) · 🇷🇴 [ro](../../../ro/docs/frameworks/LOG-EXPORT.md) · 🇷🇺 [ru](../../../ru/docs/frameworks/LOG-EXPORT.md) · 🇱🇰 [si](../../../si/docs/frameworks/LOG-EXPORT.md) · 🇸🇰 [sk](../../../sk/docs/frameworks/LOG-EXPORT.md) · 🇸🇮 [sl](../../../sl/docs/frameworks/LOG-EXPORT.md) · 🇷🇸 [sr](../../../sr/docs/frameworks/LOG-EXPORT.md) · 🇸🇪 [sv](../../../sv/docs/frameworks/LOG-EXPORT.md) · 🇰🇪 [sw](../../../sw/docs/frameworks/LOG-EXPORT.md) · 🇮🇳 [te](../../../te/docs/frameworks/LOG-EXPORT.md) · 🇹🇭 [th](../../../th/docs/frameworks/LOG-EXPORT.md) · 🇹🇷 [tr](../../../tr/docs/frameworks/LOG-EXPORT.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/frameworks/LOG-EXPORT.md) · 🇵🇰 [ur](../../../ur/docs/frameworks/LOG-EXPORT.md) · 🇺🇿 [uz](../../../uz/docs/frameworks/LOG-EXPORT.md) · 🇻🇳 [vi](../../../vi/docs/frameworks/LOG-EXPORT.md) · 🇳🇬 [yo](../../../yo/docs/frameworks/LOG-EXPORT.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/frameworks/LOG-EXPORT.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/frameworks/LOG-EXPORT.md)

---

OmniRoute அழைப்புப் பதிவுகளை வெளிப்புறப் பகுப்பாய்வுத் தரவகத்திற்குத் தொடர்ச்சியாகவும் படிப்படியாகவும் ஏற்றுமதி செய்தல்.

Logs டாஷ்போர்டு தாவல் கோரிக்கை வரலாற்றை SQLite (`call_logs`)-இல் வைத்திருக்கிறது; அதன் அளவு
சுழற்சி மற்றும் தக்கவைப்புக் கொள்கைகளால் வரையறுக்கப்படுகிறது. பதிவு ஏற்றுமதி அதே பதிவுத் தொகுப்பை அட்டவணைப்படி வெளியே அனுப்புகிறது; இதனால் அது
உள்ளூர் தரவுத்தளத்தைவிட நீண்ட காலம் நிலைத்திருந்து, பிற தரவுகளுடன் இணைக்கப்படலாம். BigQuery முதலாவது இலக்கு;
இந்தச் செயலாக்கத் தொடர் ஒரு பதிவகமாக இருப்பதால், கூடுதல் இலக்குகளைச் சேர்ப்பது விரிவாக்கமாக அமைகிறது.

---

## 1. இது எப்படி வேலை செய்கிறது

```
server (decrypt + validate config, reconcile cursor)
  → start IPC → isolated exportChild OS process
    → read-only storage.sqlite → shared call-log query/mapping
      → async artifact hydration → destination prepare()/send()
        → batch IPC → server persists cursor → ack IPC
          → next batch; done IPC → server records success
```

- **அட்டவணை** — one `JobRegistry` cron job, `log_export`, defaulting to `0 * * * *` (hourly, UTC). `src/lib/initCloudSync.ts` இல் பதிவு செய்யப்பட்டது; `OMNIROUTE_LOG_EXPORT_CRON` உடன் மீறக்கூடியது. ஒவ்வொரு டிக் ஒவ்வொரு வடிகால்** செயல்படுத்தப்பட்டது** இலக்கு, வரிசையாக.
- **Cursor** — SQLite இன் மறைமுகமான `call_logs.rowid`, `log_export_destinations.cursor_row_id` இல் ஒவ்வொரு இலக்கும் நிலைத்திருக்கிறது. `timestamp` என்பது வேண்டுமென்றே கர்சர் அல்ல: அழைப்பாளர்கள் தங்கள் சொந்த மதிப்பை வழங்கலாம், எனவே ஒரு மெதுவான கோரிக்கை பின்னர் தொடங்கப்பட்ட வேகமான ஒன்றிற்குப் பிறகு எழுதப்படலாம், மேலும் நேர முத்திரை கர்சர் அதைத் தவிர்க்கும்.
- **பேச்சிங்** ஒரு கோரிக்கைக்கு — `batch_size` வரிசைகள் (இயல்புநிலை 500), ஒரு ஓட்டத்திற்கு `max_rows_per_run` வரிசைகள் (இயல்புநிலை 10000) எனவே ஒரு பெரிய பின்னிணைப்பு ஒன்றைத் தடுப்பதற்குப் பதிலாக பல உண்ணிகளைக் கடந்து செல்கிறது.
- **டெலிவரி** — `send()` தீர்க்கப்பட்ட பிறகுதான் கர்சர் முன்னேறும். தோல்வியுற்ற தொகுதி கர்சரை அது இருந்த இடத்திலேயே விட்டுச் செல்கிறது, எனவே அதே வரிசைகள் அடுத்த ஓட்டத்தில் மீண்டும் முயற்சிக்கப்படும். உத்தரவாதமானது-குறைந்த பட்சம்-ஒருமுறை பிளஸ் டெஸ்டினேஷன்-சைட் டி-டூப்ளிகேஷன், ஒருமுறை சரியாக இல்லை: BigQuery ஒவ்வொரு வரிசையையும் கால்-லாக் ஐடி மூலம் விசைகள் செய்கிறது, இது அதன் சொந்த டெடப் விண்டோவில் சிறந்த முயற்சியின் அடிப்படையில் கௌரவிக்கப்படுகிறது.
- **ஒன்றுடன் ஒன்று பாதுகாப்பு** — கிரான் டிக் மற்றும் `POST .../run` ஒன்றாக சுட முடியும். ஏற்கனவே வடிகட்டப்பட்ட ஒரு இலக்கு இரண்டு முறை வடிகட்டப்படுவதற்குப் பதிலாக தவிர்க்கப்படுகிறது (ரன் முடிவில்`skipped: true` ), எனவே ஒரே நேரத்தில் ரன் ஒரு தொகுப்பை மீண்டும் அனுப்பவோ அல்லது கர்சரை பின்னோக்கி எழுதவோ முடியாது.
- **சுத்தப்படுத்துதல் மீட்பு** — `cursor_row_id` `MAX(rowid)` மேல் முடிவடைந்தால் (முழு அட்டவணையும் சுத்திகரிக்கப்பட்டது மற்றும் rowids மறுதொடக்கம் செய்யப்பட்டது), ரன்னர் நிரந்தரமாக குருடாவதற்குப் பதிலாக 0 க்கு ரீவைண்ட் செய்கிறார்.

### தனிமைப்படுத்தப்பட்ட ரன்னர் மற்றும் வரம்புகள்

Node இல் இயங்கும் ஒவ்வொரு இலக்கும் ஒரு தனி, குறுகிய கால OS குழந்தை செயல்முறையைத் தொடங்குகிறது (`child_process` உடன் IPC, `worker_threads` அல்ல). பாடி ரீட்கள், பேலோட் JSON parsing/serialization, இலக்கு `prepare()` மற்றும் இலக்கு நெட்வொர்க் I/O அனைத்தும் அங்கு இயங்குகின்றன, சர்வரின் நிகழ்வு லூப்பில் அல்ல. உள்ளமைவு மற்றும் சிறிய முன்னேற்றச் செய்திகள் மட்டுமே IPC கடக்கும்; ஏற்றுமதி செய்யப்பட்ட பதிவுகள் சேவையகத்திற்கு திரும்பாது. கிரான் ஜாப் மற்றும் ரன் நவ் ரூட் ஆகியவை ஒரே பொது முடிவைப் பாதுகாக்கின்றன.

`node:sqlite` பயன்படுத்தி, `busy_timeout=5000` மற்றும் `query_only=ON` ஐப் பயன்படுத்தி, சர்வரின் தீர்க்கப்பட்ட `DATA_DIR/storage.sqlite` குழந்தை திறக்கிறது. இது DB சிங்கிள்டனை இறக்குமதி செய்யாது மற்றும் இடம்பெயர்வுகள், காப்புப்பிரதிகள் அல்லது SQLite புதுப்பிப்புகள் ஆகியவற்றைச் செய்யாது. Missing/corrupt கலைப்பொருள் புத்தக பராமரிப்பு (ஊழல்-கலைப்பொருள் UPDATE உட்பட) டாஷ்போர்டு விவரப் பாதையில் மட்டுமே உள்ளது. இரண்டு பாதைகளும் ஒரு தூய விவரம் தீர்வைப் பகிர்ந்து கொள்கின்றன; ஏற்றுமதி ஒத்திசைவற்ற கோப்பு முறைமை ரீட்கள் மற்றும் அதே ஆர்ட்டிஃபாக்ட் → லெகசி இன்லைன் → லெகசி டிஸ்க் → இல்லை ரெசல்யூஷன் ஆர்டரைப் பயன்படுத்துகிறது. குழந்தை அதன் ரீடரைத் திறக்கும் போது ஒரு ரன் ஸ்னாப்ஷாட்கள் அதிகபட்ச செருகும் வரிசையை எடுக்கும்; பின்னர் செருகல்கள் அடுத்த ஓட்டத்திற்காக காத்திருக்கவும். இது ஒரு செருகும் எல்லை, நீண்ட கால SQLite பரிவர்த்தனை அல்ல: நெட்வொர்க் காத்திருப்பின் போது WAL எழுத்தாளர்கள் மற்றும் சோதனைச் சாவடிகள் இலவசமாக இருக்கும். ஏற்கனவே உள்ள வரிசைகளின் Updates/deletions இந்த எல்லையால் முடக்கப்படவில்லை.

ஏற்றுக்கொள்ளப்பட்ட ஒவ்வொரு தொகுதிக்குப் பிறகும், குழந்தை ஒப்புதலுக்காகக் காத்திருக்கிறது. சேவையகம் முதலில் கர்சரை `advanceLogExportCursor` உடன் தொடர்கிறது, பின்னர் `ack` அனுப்புகிறது; அதற்கு முன் அடுத்த தொகுதி தொடங்கவில்லை. அனுப்புவதில் தோல்வி, செயலிழப்பு அல்லது காலாவதியானது அந்தத் தொகுப்பை மேம்படுத்தாமல் தோல்வியைப் பதிவு செய்கிறது. முன்னர் அங்கீகரிக்கப்பட்ட தொகுதிகள் உறுதியுடன் இருக்கும்; அதிகபட்சம் ஒரு அங்கீகரிக்கப்படாத தொகுதியை மீண்டும் அனுப்ப முடியும். `done` மற்றும் சுத்தமான குழந்தை வெளியேறிய பிறகுதான் வெற்றி பதிவு செய்யப்படுகிறது. தோல்விகள் குழந்தையை SIGTERM உடன் நிறுத்துகின்றன, 500 msக்குப் பிறகு SIGKILL ஆக அதிகரிக்கும், மேலும் ரன்னர் செயல்முறை மூடுதலுக்காக காத்திருக்கிறார்.

| சுற்றுச்சூழல் மாறி                               | இயல்புநிலை | நோக்கம்                          |
| --------------------------------------------- | --------- | ------------------------------ |
| `OMNIROUTE_LOG_EXPORT_RUN_TIMEOUT_MS`         | 900000    | ஒவ்வொரு இலக்கு சுவர்-கடிகார வரம்பு |
| `OMNIROUTE_LOG_EXPORT_CHILD_MAX_OLD_SPACE_MB` | 1024      | MB இல் குழந்தை V8 பழைய இட வரம்பு  |

Invalid/non-positive/non-integer மதிப்புகள் இயல்புநிலைகளைப் பயன்படுத்துகின்றன. குவியல் அமைப்பானது மொத்த RSS வரம்பு அல்ல; மிகப் பெரிய தொகுதிகள் இன்னும் குழந்தையின் நினைவகத்தை தீர்ந்துவிடும் மற்றும் பாதுகாப்பாக ஓட்டத்தில் தோல்வியடையும். 1024 MB இயல்புநிலையானது இயல்புநிலை 500-வரிசைத் தொகுதியான 512 KiB கலைப்பொருட்கள் இயக்கப்பட்ட BigQuery இன் பைட்-சங்க்ட் JSON வரிசைப்படுத்தல் உட்பட, ஹெட்ரூமை விட்டுச் செல்கிறது. இது 10000-வரிசை பாடிகளை பாதுகாப்பானதாக மாற்றாது. V8 குவியல் சோர்வு செயலிழப்பைப் பதிவு செய்கிறது: குறைந்த தொகுதி அளவு அல்லது `OMNIROUTE_LOG_EXPORT_CHILD_MAX_OLD_SPACE_MB` அதிகரிப்பு ; கர்சர் கடைசியாக அங்கீகரிக்கப்பட்ட தொகுப்பில் இருக்கும். வரலாற்று inline/disk உடல்கள் நவீன கலைப்பொருள் தொப்பியால் மூடப்படவில்லை. ஆபரேட்டர்கள் RSS தனித்தனியாக பட்ஜெட் செய்ய வேண்டும், குறிப்பாக நினைவகம் வரையறுக்கப்பட்ட கொள்கலன்களுக்குள்.

குழந்தை தீர்க்கப்பட்ட `DATA_DIR`, `NODE_ENV`, வெளிப்படையான `TZ` (மரபு கோப்பு பெயர் உள்ளூர் நேரத் தீர்மானம்), `ELECTRON_RUN_AS_NODE` இருக்கும் போது மற்றும் பின்வரும் வெளிச்செல்லும் உள்ளீடுகளை மட்டுமே பெறுகிறது: `HTTP_PROXY`, `HTTPS_PROXY`, `ALL_PROXY`, `NO_PROXY` (மற்றும் அவற்றின் சிறிய வடிவங்கள்), `OMNIROUTE_LOCAL_PROVIDER_NODE_HOSTS`, `NODE_EXTRA_CA_CERTS`. `SSL_CERT_FILE` `SSL_CERT_DIR` உலகளாவிய Undici அனுப்பியவர் சர்வரின் தூய்மையான சூழல்-ப்ராக்ஸி தீர்மானம் மற்றும் `NO_PROXY` உட்பட உள்ளூர்-ஹோஸ்ட் பைபாஸ் விதிகளைப் பகிர்ந்து கொள்கிறார்; அது `proxyFetch.ts` அல்லது அதன் DB/feature கொடிகளை இறக்குமதி செய்யாது. ப்ராக்ஸி நற்சான்றிதழ்கள் முன்னனுப்பப்பட்ட வெளியீடு மற்றும் பதிவுசெய்யப்பட்ட பிழைகளில் இருந்து மாற்றியமைக்கப்படுகின்றன. இலக்கு சான்றுகள் ஒரு தொடக்க IPC செய்தியில் மட்டுமே பயணிக்கும், argv அல்லது சூழலில் இல்லை; output/error பகிர்தல் முன்னொட்டு மற்றும் சுத்தப்படுத்தப்பட்டது. ஒவ்வொரு க்ரான் ரன்க்கும் நோட்டின் SQLite எச்சரிப்பதைத் தவிர்க்க, சைல்டு எக்சிக் ஆர்குயூட்டுகளில் `ExperimentalWarning` மட்டும் முடக்கப்பட்டுள்ளது; மற்ற எச்சரிக்கை வகைகள் தெரியும்.

இலக்கு தொகுதிகள் Next.js/server-only சார்புகள் இல்லாமல் இறக்குமதி செய்யக்கூடியதாக இருக்க வேண்டும். தற்போதுள்ள BigQuery செயல்படுத்தல் ஏற்கனவே அந்த ஒப்பந்தத்தை பூர்த்தி செய்கிறது. அணுகல்-டோக்கன் தற்காலிக சேமிப்புகள் குழந்தை இயக்கத்திற்கு மட்டுமே நீடிக்கும், ரன் முழுவதும் அல்ல. முனை என்பது ஆதரிக்கப்படும் இயக்க நேரம் (`package.json` என்ஜின்கள்). ஒரு சிறந்த முயற்சி, ஆதரிக்கப்படாத Bun இணக்கத்தன்மை பாதை உள்ளது (`bun:sqlite` இல் `src/lib/db/core.ts` / அடாப்டர்கள் மற்றும் `Dockerfile.bun`), எனவே ஏற்றுமதிகள் அதன் கீழ் உடைக்கப்படக்கூடாது. Bun இன் கீழ், ஏற்றுமதிகள் முந்தைய செயல்பாட்டில் உள்ள பாதையைத் தக்கவைத்து, ஒரு முறை எச்சரிக்கையை வெளியிடுகின்றன: குழந்தை heap/timeout தனிமைப்படுத்தல் கிடைக்கவில்லை. நிகழ்வு-லூப் மற்றும் OOM தனிமைப்படுத்தலுக்கு முனையைப் பயன்படுத்தவும்.

`includeBodies` இயக்கப்பட்டால், ஒரு மணிநேர பேலோட் பேக்லாக்கைக் குவிப்பதை விட, `OMNIROUTE_LOG_EXPORT_CRON="*/5 * * * *"` போன்ற நிமிட அளவிலான கேடன்ஸை விரும்புங்கள். தொகுதி மற்றும் வரிசை வரம்புகள் இன்னும் ஒவ்வொரு ரன்னையும் கட்டுப்படுத்துகின்றன. செயல்முறை தொடக்கமானது ஒரு ஓட்டத்திற்கு இலக்குக்கு செலுத்தப்படுகிறது; இது சேவையக நிகழ்வு-லூப் தனிமைப்படுத்தலுக்கான சிறிய தொடக்க செலவை வர்த்தகம் செய்கிறது, மொத்த CPU பயன்பாடு குறைக்கப்படவில்லை.

### பேலோடுகள் (உரையாடல்கள் மற்றும் நிறைவுகள்)

முன்னிருப்பாக, ஏற்றுமதியானது பதிவுகளின் சுருக்கப் புலங்களை மட்டுமே கொண்டுள்ளது** பட்டியல்** காட்டுகிறது. இயக்கப்படுகிறது** தூண்டுதல்கள் மற்றும் பதில்களை ஏற்றுமதி செய்யவும்** (`includeBodies`) மேலும் பதிவுகளை அனுப்புகிறது** விவரம்** ஒவ்வொரு அழைப்பிற்கும் பலகை காட்டுகிறது:

| களம்                              | அது என்ன வைத்திருக்கிறது                               |
| -------------------------------- | --------------------------------------------------- |
| `request_body` / `response_body` | டேஷ்போர்டு அவற்றை வழங்கும்போது அழைப்பு பேலோட்கள்            |
| `pipeline_route_decision`        | திசைவி எந்த இலக்கு மற்றும் மாதிரியைத் தேர்ந்தெடுத்தது       |
| `pipeline_client_request`        | வாடிக்கையாளர் அனுப்பியதைப் போலவே மூலக் கோரிக்கையும்        |
| `pipeline_openai_request`        | உள் OpenAI வடிவத்தில் மொழிபெயர்த்த பிறகு                 |
| `pipeline_provider_request`      | வழங்குநர் பேச்சுவழக்கில், உண்மையில் அப்ஸ்ட்ரீம் அனுப்பப்பட்டது     |
| `pipeline_provider_response`     | ரா அப்ஸ்ட்ரீம் பதில்                                      |
| `pipeline_client_response`       | அழைத்தவரிடம் திரும்ப ஒப்படைக்கப்பட்டது                     |
| `pipeline_error`                 | தோல்வியுற்ற அழைப்பிற்கான பைப்லைன் நிலை பிழை விவரம்         |
| `bodies_truncated`               | மேலே உள்ள எந்த புலமும் `maxBodyBytes` தாக்கும் போது உண்மை |

இது உடனடி உள்ளடக்கம், எனவே அது** முன்னிருப்பாக ஆஃப்** மற்றும் வேண்டுமென்றே ஒரு இலக்கு தேர்வு. ஏற்றுமதி மற்றும் `getCallLogById` விவரத் தெளிவுத்திறனைப் பகிர்ந்துகொள்வதால், டாஷ்போர்டு என்ன கப்பல்களைக் காட்டுகிறது. அழைப்பு உள்நுழைந்திருக்கும் போது, அது ஏற்றுமதி செய்யப்படும் போது அல்ல:

- **சான்றுகள்:** `api_key`, `authorization` மற்றும் `password` போன்ற புலங்கள் `[REDACTED]` ஆக சேமிக்கப்படுகின்றன. வரியில் ஒட்டப்பட்ட விசை உரை, புலம் அல்ல, எனவே அது தட்டச்சு செய்தபடி சேமிக்கப்படும்.
- **தனிப்பட்ட தரவு:** முன்னிருப்பாக பெறப்பட்டபடி சேமிக்கப்படும். `PII_RESPONSE_SANITIZATION` இயக்கத்தில், `redact` (இயல்புநிலை பயன்முறை) அல்லது `block` பயன்முறையில், தேர்ந்தெடுக்கப்பட்ட வகைகள்** டாஷ்போர்டு → அமைப்புகள் → பாதுகாப்பு → PII மறைத்தல்** கோரிக்கைகள் மற்றும் பதில்களில் மறைக்கப்படுகின்றன. `PII_REDACTION_ENABLED` மட்டும் போதாது: இது வழங்குநருக்கு அனுப்பப்பட்ட கோரிக்கையை மறைக்கிறது, அதே நேரத்தில் கிளையன்ட் அனுப்பிய கோரிக்கை மற்றும் பதில்கள் பெறப்பட்டபடி சேமிக்கப்படும். கொடியை இயக்குவது ஏற்கனவே உள்நுழைந்த அழைப்புகளை மாற்றாது.
- **பதிவு இல்லாத விசைகள்:** `noLog` API விசையுடன் செய்யப்படும் அழைப்பு எந்த பேலோடையும் சேமிக்காது, எனவே ஏற்றுமதி செய்ய எதுவும் இல்லை.

கோப்பு முறைமை கலைப்பொருளிலிருந்து ஒரு வரிசைக்கு பேலோடுகள் படிக்கப்படுகின்றன, எனவே நீரேற்றம் அதைக் கேட்கும் இடங்களுக்கு மட்டுமே இயங்கும். காணாமல் போன அல்லது சிதைந்த கலைப்பொருள் அதன் சுருக்கத்தை பூஜ்ய பேலோடுகளுடன் ஏற்றுமதி செய்கிறது, மாறாக தொகுதி தோல்வியடைந்து கர்சரை ஸ்ட்ராண்டிங் செய்கிறது.

`maxBodyBytes` (இயல்புநிலை 262144) ஒவ்வொரு புலத்தையும் உள்ளடக்கியது. நீண்ட பேலோடுகள் உள்ளன** கைவிடப்பட்டதை விட துண்டிக்கப்பட்டது** — ஒரு கிளிப் செய்யப்பட்ட ப்ராம்ட் இன்னும் "என்ன கேட்கப்பட்டது" என்று பதிலளிக்கிறது — மற்றும் வரிசை `bodies_truncated` உடன் கொடியிடப்பட்டுள்ளது. ஸ்ட்ரீம் செய்யப்பட்ட சங்க்-பை-சங்க் டெல்டாக்கள் ஏற்றுமதி செய்யப்படவில்லை; கூடியிருந்த பதில் ஏற்கனவே `pipeline_provider_response` மற்றும் `pipeline_client_response` இல் உள்ளது.

---

## 2. கோப்புகள்

| கூறு                     | இருப்பிடம்                                     |
| ------------------------ | -------------------------------------------- |
| இலக்கு ஒப்பந்தம்             | `src/lib/logExport/types.ts`                 |
| பதிவகம்                   | `src/lib/logExport/registry.ts`              |
| ரகசியங்களைக் கையாளுதல்      | `src/lib/logExport/secrets.ts`               |
| இயக்கி (பெற்றோர் IPC)       | `src/lib/logExport/runner.ts`                |
| செயல்முறை வாழ்க்கைச் சுழற்சி  | `src/lib/logExport/childRunner.ts`           |
| சேய் நுழைவுப்புள்ளி         | `src/lib/logExport/exportChild.ts`           |
| படிக்க மட்டும் திறப்பான்      | `src/lib/db/logExportReadOnly.ts`            |
| பகிரப்பட்ட வினவல்/பொருத்துதல் | `src/lib/usage/callLogExportQueries.ts`      |
| விவரத் தீர்வி               | `src/lib/usage/callLogDetailResolver.ts`     |
| API தரவு வடிவாக்கம்        | `src/lib/logExport/presenter.ts`             |
| BigQuery இலக்கு           | `src/lib/logExport/destinations/bigquery.ts` |
| Google SA அங்கீகாரம்        | `src/lib/logExport/googleServiceAccount.ts`  |
| அழைப்புப் பதிவு மூலம்       | `src/lib/usage/callLogExportSource.ts`       |
| நிலையான சேமிப்பு          | `src/lib/db/logExportDestinations.ts`        |
| Cron பணி                 | `src/lib/jobs/logExportJob.ts`               |
| REST அடுக்கு              | `src/app/api/log-export/`                    |
| கட்டுப்பாட்டுப் பலகைப் பக்கம்   | `src/app/(dashboard)/dashboard/log-export/`  |

தரவுத்தளக் கட்டமைப்பு: `src/lib/db/migrations/170_log_export_destinations.sql`.

---

## 3. REST API

அனைத்து வழித்தடங்களுக்கும் மேலாண்மை அங்கீகாரம் தேவை (`requireManagementAuth`). ரகசியங்கள் ஒருபோதும் திருப்பி அனுப்பப்படுவதில்லை:
சேமிக்கப்பட்ட ரகசியம் `__stored__` என்ற நேரடி மதிப்பாகத் திருப்பி அனுப்பப்படும்; புதுப்பிக்கும்போது அந்த மதிப்பைத் திருப்பி அனுப்பினால்
சேமிக்கப்பட்ட நற்சான்று தக்கவைக்கப்படும்.

ரகசியத்தை அறிவிக்கும் வகையைச் சேர்ந்த இலக்கை உருவாக்க அல்லது புதுப்பிக்க **`STORAGE_ENCRYPTION_KEY`
தேவை**. அது இல்லாமல் `encrypt()` எந்த மாற்றமும் செய்யாமல் உள்ளீட்டை அப்படியே அனுப்பிவிடும்; எனவே நற்சான்றை
SQLite-இல் சாதாரண உரையாகச் சேமிப்பதற்குப் பதிலாக, எழுதும் செயல் 400 பிழையுடன்
நிராகரிக்கப்படும் (Telegram webhook பயன்படுத்தும் அதே பாதுகாப்பு).

| முறை     | பாதை                                     | நோக்கம்                                                                 |
| -------- | ---------------------------------------- | --------------------------------------------------------------------- |
| `GET`    | `/api/log-export/types`                  | இலக்கு வகைகள் + அவற்றின் உள்ளமைவுப் புலப் பட்டியல்                             |
| `GET`    | `/api/log-export/destinations`           | இலக்குகளைப் பட்டியலிடுதல் (ரகசியங்கள் மறைக்கப்பட்டிருக்கும்)                     |
| `POST`   | `/api/log-export/destinations`           | இலக்கை உருவாக்குதல்                                                      |
| `GET`    | `/api/log-export/destinations/{id}`      | ஓர் இலக்கைப் படித்தல்                                                      |
| `PUT`    | `/api/log-export/destinations/{id}`      | பெயர் / இயக்கப்பட்ட நிலை / உள்ளமைவு / தொகுப்பாக்கத்தைப் புதுப்பித்தல்             |
| `DELETE` | `/api/log-export/destinations/{id}`      | நீக்குதல்                                                                |
| `POST`   | `/api/log-export/destinations/{id}/test` | நற்சான்றுகளைச் சோதித்தல், எதையும் எழுதாமல் இருத்தல்                            |
| `POST`   | `/api/log-export/destinations/{id}/run`  | நிலுவையிலுள்ளவற்றை இப்போதே வெளியேற்றுதல், திட்டமிடப்பட்ட இயக்கத்தின் அதே பாதையில் |
| `GET`    | `/api/log-export/status`                 | Cron நிலை, சமீபத்திய இயக்கங்கள், ஒவ்வொரு இலக்கிற்குமான நிலுவை                 |

`GET /api/log-export/types` தான் UI-ஐப் பொதுவானதாக ஆக்குகிறது: திருப்பி அனுப்பப்படும்
புல விவரிப்புகளிலிருந்து கட்டுப்பாட்டுப் பலகைப் படிவம் உருவாக்கப்படுகிறது; எனவே புதிய இலக்கிற்கு UI மாற்றம் தேவையில்லை.

---

## 4. BigQuery இலக்கு

கட்டமைப்பு விசைகள் (`type: "bigquery"`):

| விசை                 | குறிப்புகள்                                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `projectId`          | தரவுத்தொகுப்பைக் கொண்டிருக்கும் GCP திட்டம்                                                                                |
| `datasetId`          | `[A-Za-z0-9_]+`                                                                                                    |
| `tableId`            | `[A-Za-z0-9_]+`                                                                                                    |
| `location`           | தரவுத்தொகுப்பு உருவாக்கப்பட வேண்டியபோது மட்டுமே பயன்படுத்தப்படும் (இயல்புநிலை `EU`)                                           |
| `serviceAccountJson` | சேவை-கணக்கு விசை. ரகசியம்: சேமிப்பில் குறியாக்கம் செய்யப்படும், ஒருபோதும் திருப்பி வழங்கப்படாது                                 |
| `autoCreate`         | இல்லாத தரவுத்தொகுப்பு/அட்டவணையை உருவாக்குதல்; nullable usage-evidence நெடுவரிசைகளை நிபந்தனைப்படி சேர்த்தல் (இயல்புநிலை `true`) |

சேவை கணக்கிற்கு இலக்கு அட்டவணையில் `bigquery.tables.updateData` அனுமதி தேவை. மேலும்,
`autoCreate` இயக்கப்பட்டிருக்கும்போது `bigquery.datasets.create` / `bigquery.tables.create`
அனுமதிகளும் தேவை. ஏற்கனவே உள்ள அட்டவணையில் இரண்டு nullable usage-evidence புலங்களைச்
சேர்க்க `bigquery.tables.update` அனுமதியும் தேவை. தேவையான அனுமதி இல்லாவிட்டால், அதன்
கர்சரை முன்னேற்றாமல் ஏற்றுமதி தோல்வியடையும்.

கட்டமைக்கப்பட்ட ஒரு batch என்பது HTTP அலகு அல்ல, **கர்சர்** அலகாகும்: `send()` அதை அதிகபட்சம்
500 வரிகளைக் கொண்ட insertAll அழைப்புகளாகப் பிரிக்கிறது. எனவே பெரிய `batch_size` BigQuery-யின்
10 MB கோரிக்கை வரம்பை மீறச் செய்யாது. தற்காலிக நிலைகள் (408/429/500/502/503/504)
exponential backoff உடன் அதிகபட்சம் மூன்று முறை மீண்டும் முயற்சிக்கப்படும்; அதே insertIds
மீண்டும் பயன்படுத்தப்படும். அங்கீகாரம் மற்றும் schema தோல்விகள் முதல் முயற்சியிலேயே
விதிவிலக்கை ஏற்படுத்தும்; அவற்றுக்காக run வீணாகாது.

சில கணங்களுக்கு முன்பு உருவாக்கப்பட்ட அட்டவணை streaming endpoint-க்கு உடனடியாகத் தெரியாது;
அது சில விநாடிகளுக்கு 404 பதிலை வழங்கும். அந்த 404 மீண்டும் முயற்சிக்கப்படும், ஆனால் **இந்த
run அட்டவணையை உருவாக்கியிருந்தால் மட்டுமே** — உண்மையில் இல்லாத அட்டவணை உடனடியாகத்
தோல்வியடையும். சமீபத்தில் நீக்கப்பட்ட அட்டவணையின் பெயரில் மீண்டும் அட்டவணையை உருவாக்கினால்,
பல நிமிடங்களுக்கு streaming inserts-ஐ BigQuery மறுக்கும். இது delete-then-recreate செயலின்
பண்பாகும்; ஆகவே ஒன்றை நீக்கி மீண்டும் சேர்ப்பதைவிட புதிய அட்டவணைப் பெயரைப் பயன்படுத்துவது
சிறந்தது.

**ஒரு பகுதி தோல்வி, காலியாக இல்லாத `insertErrors[]` உடன் HTTP 200 ஆக வருகிறது.** இது
தோல்வியாகக் கருதப்பட்டு விதிவிலக்கு ஏற்படுத்தும். இதுவே BigQuery ஏற்காத வரிகளைக் கடந்து
கர்சர் முன்னேறுவதைத் தடுக்கிறது; `tests/unit/log-export-bigquery.test.ts` இந்த நடத்தையை
உறுதிப்படுத்துகிறது.

போக்குவரத்து plain REST ஆகும் — self-signed RS256 assertion, `https://oauth2.googleapis.com/token`
இல் access token-க்கு மாற்றப்பட்டு, பின்னர் வரிகள் `tabledata.insertAll` க்கு அனுப்பப்படும்.
Google SDK எதுவும் சேர்க்கப்படாது. Access token-கள் செயல்முறைக்குள், ஒவ்வொரு (service account,
scope) இணைப்புக்கும் cache செய்யப்படும்.

உருவாக்கப்படும் அட்டவணையில் Logs-tab புலம் ஒவ்வொன்றுக்கும் ஒரு நெடுவரிசையும், `exported_at`
என்ற நெடுவரிசையும் இருக்கும். மேலும் call logs உண்மையில் எவ்வாறு வினவப்படுகின்றன என்பதற்கேற்ப
அது அமைக்கப்படும்:

- **`timestamp` அடிப்படையில் நாள்-பகிர்வுகளாகப் பிரிக்கப்படும்**, எனவே தேதியால் வரையறுக்கப்பட்ட
  வினவல் அந்த நாட்களை மட்டுமே scan செய்யும்.
- **`api_key_name`, `provider`, `model`, `status` ஆகியவற்றின் அடிப்படையில் cluster செய்யப்படும்**
  (இந்த வரிசையில்), எனவே அதை யார் இயக்கினர், அது எங்கு சென்றது, அல்லது அது தோல்வியடைந்ததா
  என்பதைக் கொண்டு வடிகட்டுவது ஒவ்வொரு பகிர்வுக்குள்ளும் உள்ள blocks-ஐ prune செய்யும். BigQuery
  அதிகபட்சம் நான்கு clustering நெடுவரிசைகளை அனுமதிக்கிறது; வரிசை முக்கியமானது:
  `api_key_name` மட்டும் கொண்ட filter prune செய்யும், `status` மட்டும் கொண்ட filter செய்யாது.
- `partitionExpirationDays` வழியாக **விருப்பத் தேர்வு partition retention**
  (0 என்றால் அனைத்தையும் வைத்திருக்கும்); அட்டவணை உருவாக்கப்படும்போது பயன்படுத்தப்படும்.

இரண்டு அமைப்புகளும் உருவாக்க நேரத்தில் மட்டுமே பயன்படுத்தப்படும். ஏற்கனவே உள்ள அட்டவணை தன்னிடம்
ஏற்கனவே உள்ள layout-ஐத் தொடரும்; எனவே இவற்றைப் பயன்படுத்த விரும்பினால் destination-ஐ புதிய
அட்டவணை id-க்கு சுட்டிக்காட்டவும்.

`tests/unit/log-export-bigquery.test.ts`, mapper மற்றும் அட்டவணை schema ஆகியவை
ஒத்திசைவில் இருப்பதை உறுதிப்படுத்துகிறது. எனவே புதிய call-log நெடுவரிசை வெளியே செல்லும்
வழியில் அமைதியாக விடுபடாது.

Batches **வரிகளின் எண்ணிக்கை மற்றும் serialised bytes ஆகிய இரண்டின் அடிப்படையிலும்**
பிரிக்கப்படும். Payload-கள் export செய்யப்படும்போது வரிகளின் எண்ணிக்கை மட்டும் போதாது:
prompts கொண்ட 500 வரிகள் பல பத்து megabytes ஆக இருக்கலாம், மேலும் 10 MB-ஐ மீறும் கோரிக்கையை
insertAll நிராகரிக்கும். எது முதலில் நிகழ்கிறதோ அதன்படி 500 வரிகளிலோ அல்லது 9 MB-லோ chunks
முடிவடையும்.

---

## 5. OTLP/HTTP traces இலக்கு

`type: "otlp-http"` என்பதை config பயன்படுத்துகிறது. இது சேமிக்கப்பட்ட call logs-ஐ திட்டமிட்ட நேரத்தில்,
cursor-ஆதரவுடன் export செய்வதாகும்; இது
`open-sse/services/routing/otel.ts`-இல் உள்ள சிறந்த முயற்சி அடிப்படையிலான நேரடி routing-event sink அல்ல.
இது அந்த sink-இன் environment variables, timers அல்லது buffers-ஐ படிக்கவோ மாற்றவோாது. இரண்டையும்
செயல்படுத்தினால், சுயாதீனமான இரண்டு வகையான spans உருவாகலாம்;
இந்த call-log spans-ஐ வேறுபடுத்த `omniroute.log-export` instrumentation scope-ஐப்
பயன்படுத்தவும்.

| Key                      | Default / purpose                                                                       |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `endpoint`               | முழுமையான HTTP(S) traces URL அவசியம்; `/v1/traces` suffix சேர்க்கப்படாது                    |
| `headers`                | விருப்பத்திற்குரிய `Name: value` வரிகள் அல்லது strings கொண்ட JSON object; குறியாக்கம் செய்யப்படும் |
| `requestHeaderAllowlist` | Empty (off); span attributes ஆகப் பதிவு செய்ய வேண்டிய client header names/prefixes         |
| `serviceName`            | `omniroute`; resource `service.name`                                                    |
| `langfuseMapping`        | `false`; Langfuse generation/session/user attributes-ஐச் சேர்க்கிறது                       |
| `identity`               | `pseudonymous`, `keyName`, அல்லது `none`                                                 |
| `paths`                  | `/v1/chat/completions`, `/v1/responses`, `/v1/messages`                                 |
| `timeoutMs`              | ஒவ்வொரு HTTP முயற்சிக்கும் `30000`                                                          |
| `environment`            | அமைக்கப்படவில்லை; விருப்பத்திற்குரிய `langfuse.environment`                                   |

பொதுவான dashboard இந்த fields-ஐக் காட்டுகிறது. `paths` ஒரு API array-ஐ அல்லது
newline/commas மூலம் பிரிக்கப்பட்ட exact paths கொண்ட textarea-ஐ ஏற்கிறது. Explicitly allow செய்யப்படாவிட்டால்
Embeddings, rerank மற்றும் பிற paths skip செய்யப்படும். Skip செய்யப்பட்ட rows கூட cursor-ஐ நகர்த்தும்;
ஏற்கனவே உள்ள runner-இன் `exported`/`exportedTotal` counters, ஏற்றுக்கொள்ளப்பட்ட spans-ஐயன்றி,
filtered rows உட்பட process செய்யப்பட்ட source rows-ஐ எண்ணும். Filtering child-இல் செய்யப்படுகிறது;
அதன் IPC/cursor contract மாற்றப்படாது.

URL validation, `src/shared/network/outboundUrlGuard.ts`-இலிருந்து DB இல்லாமல் செயல்படும்
`parseAndValidateNonMetadataUrl` helper-ஐப் பயன்படுத்துகிறது: `block-metadata` policy.
private URLs opt in செய்யப்பட்ட நிலையில், webhook validator-இன் அதே
unconditional metadata/protocol/embedded-credential checks இதில் உள்ளன; ஆனால் global
feature-flag override இல்லாமலேயே localhost/LAN targets-ஐ திட்டமிட்டு அனுமதிக்கிறது.
இதனால் private HTTP endpoints உட்பட self-hosted Langfuse, Phoenix, Tempo மற்றும் Collector
endpoints-ஐப் பயன்படுத்த முடியும். Cloud-metadata hosts எப்போதும் block செய்யப்படும்.
Redirects follow செய்யப்படாது; ஆகவே ஒரு collector credentials-ஐ வேறு host-க்கு redirect செய்ய முடியாது.
ஏற்கனவே உள்ள lexical URL guard போலவே, இது DNS resolution-ஐ pin செய்யாது; operator கட்டுப்பாட்டில் உள்ள
hosts-ஐ மட்டுமே configure செய்யவும். Endpoint trusted network-ல் இல்லாதபோது HTTPS-ஐ விரும்பவும்.

### Payload and delivery

OTLP/HTTP JSON (`ExportTraceServiceRequest`, `Content-Type: application/json`) ஒரு
allowed row-க்கு ஒரு CLIENT span-ஐக் கொண்டுசெல்லும்; அது அந்த exact request path-ஆல் பெயரிடப்படும்.
Path naming, span name-ல் model அல்லது identity data-ஐ உட்பொதிக்காமல்,
Chat Completions, Responses மற்றும் Messages ஆகியவற்றை வேறுபடுத்துகிறது. Resource attributes-ல்
`service.name` மற்றும் package-இன் `service.version` ஆகியவை அடங்கும்.

வழக்கமான chat attempt logger (`open-sse/handlers/chatCore/attemptLogging.ts`), completion நேரத்தில்
`duration = Date.now() - startTime`-ஐ எழுதுகிறது; timestamp-ஐ வழங்காது;
`src/lib/usage/callLogs.ts`-இல் உள்ள `saveCallLogOperation`, timestamp-ஐ write
(completion) நேரத்திற்கு default செய்கிறது. எனவே export, end-ஐ row timestamp ஆகவும் start-ஐ end − duration
ஆகவும் அமைக்கிறது (milliseconds decimal nanoseconds-ஆக மாற்றப்படும்). Caller வழங்கிய historical
timestamps-ம் end time ஆகப் பாதுகாக்கப்படும்; ஒவ்வொரு row-க்கும் start/completion discriminator இல்லை.
Null duration zero ஆகும். Invalid/missing timestamps batch-ஐ fail செய்யும்; deterministic அல்லாத spans உருவாக்கப்படாது.
`ttftMs` nullable ஆகும்; இது `omniroute.ttft_ms`-க்கு map செய்யப்படும்.

Attributes-ல் `gen_ai.operation.name="chat"`, provider, requested/response model,
input/output tokens, optional cache-read/cache-creation/reasoning tokens, HTTP status,
combo, cache source, session tag மற்றும் correlation id ஆகியவை அடங்கும். Integer OTLP values மற்றும் timestamps
decimal strings ஆகும்; strings, booleans மற்றும் fractional numbers தங்களுடைய native OTLP value
variants-ஐப் பயன்படுத்தும். Error spans ERROR status மற்றும் sanitized status message-ஐக் கொண்டிருக்கும்.
Canonical record-ல் upstream host URL இல்லாததால், collector-ஐ model server என்று தவறாக
அடையாளப்படுத்தாமல் `server.address` விடுபடும். Cost export செய்யப்படாது.

`includeBodies=true` இருந்தால் மட்டுமே content hydrate செய்யப்படும். `langfuseMapping=false` உடன்,
`gen_ai.input.messages` / `gen_ai.output.messages`, OmniRoute சேமித்த sanitized request/response
body JSON-ஐக் கொண்டிருக்கும் (parse செய்யக்கூடியதாக இருந்தால் canonicalized); re-shaped semconv
messages array ஆக இருக்காது. Clipped/non-JSON bodies raw text ஆகவே இருக்கும்.
`langfuseMapping=true` உடன், bodies `langfuse.observation.input` / `langfuse.observation.output`
ஆக மட்டுமே வெளியிடப்படும்; ஒவ்வொரு body-யும் ஒருமுறை மட்டுமே அனுப்பப்படுவதற்காக
`gen_ai.*.messages` attributes விடுபடும். இரண்டு modes-ம் ஏற்கனவே உள்ள hydration path-இலிருந்து
`maxBodyBytes`-ஐப் பெறும்;
clipping-ஐ `omniroute.bodies_truncated=true` குறிக்கும்.
இந்த destination கூடுதல் pipeline snapshots அல்லது unsanitized artifact reads எதையும் சேர்க்காது;
விருப்பத்திற்குரிய request-header capture, கீழே விவரிக்கப்பட்டுள்ள ஏற்கனவே hydrated client snapshot-ஐப் பயன்படுத்துகிறது.
Bodies-ஐ export செய்யும்போது hourly backlog சேர்ப்பதற்குப் பதிலாக,
`OMNIROUTE_LOG_EXPORT_CRON="*/5 * * * *"` போன்ற minute-level cadence-ஐப் பயன்படுத்தவும்.

### Optional client request headers

Header capture **இயல்பாக முடக்கப்பட்டுள்ளது**. Destination config-ல் `requestHeaderAllowlist`-ஐ அமைத்து,
**Export prompts and responses**-ஐ இயக்கவும் (`destination`-ல் `includeBodies: true`).
Allowlist, API array-ஐ அல்லது newline/comma-separated names கொண்ட textarea-ஐ ஏற்கிறது:

```json
{
  "requestHeaderAllowlist": ["User-Agent", "X-Project", "X-OmniRoute-Meta-*"]
}
```

பெயர்கள் case-insensitively மற்றும் துல்லியமாகப் பொருந்தும்; ஆனால் இறுதியில் வரும் ஒற்றை `*` nonempty header-name prefix-ஐத் தேர்ந்தெடுத்தால் மட்டும் விதிவிலக்கு. வெறும் `*`, உட்பொதிக்கப்பட்ட wildcards மற்றும் செல்லாத HTTP header பெயர்கள் நிராகரிக்கப்படும். அதிகபட்சம் 64 selectors மட்டுமே இருக்கலாம்; ஒவ்வொன்றின் பெயர்/prefix அதிகபட்சம் 256 ASCII bytes ஆகும். இந்த அமைப்பு `headers` இலிருந்து தனித்தது; `headers` exporter-ஐ collector-க்கு authenticate செய்கிறது.

Capture, சேமிக்கப்பட்ட detailed pipeline-இன் `clientRawRequest` (அல்லது legacy `clientRequest`) மூலம் நிரப்பப்படும் `pipeline_client_request`-ஐ மட்டுமே வாசிக்கும். இது provider request headers-க்கு ஒருபோதும் fallback ஆகாது. Request பதிவு செய்யப்பட்டபோது detailed pipeline logging enable செய்யப்பட்டிருக்க வேண்டும். `includeBodies` முடக்கப்பட்டிருந்தாலோ, client-snapshot JSON இல்லாமலிருந்தாலோ, corrupt அல்லது clipped ஆக இருந்தாலோ, header attributes வெளியிடப்படாது. `maxBodyBytes`-ஐ அதிகரிப்பது export-time snapshot clipping-ஐத் தவிர்க்கலாம்; சேமிக்கப்படாத detail-ஐ மீட்டெடுக்க முடியாது. 1 MiB-ஐ மீறும் அல்லது 256-க்கும் அதிகமான header entries கொண்ட snapshot புறக்கணிக்கப்படும். ஏற்கனவே உள்ள prompt/response export header capture-உடன் இணைந்து தொடரும்; allowlist, headers-only hydration mode-ஐ வழங்காது.

தேர்ந்தெடுக்கப்பட்ட values, ஒரு string மட்டுமே இருந்தாலும், `http.request.header.<full lowercase header name>` OTLP string arrays ஆக மாறும். எடுத்துக்காட்டாக, `X-OmniRoute-Meta-Team: example-team` என்பது `http.request.header.x-omniroute-meta-team` ஆகவும், `{"arrayValue":{"values":[{"stringValue":"example-team"}]}}` ஆகவும் மாறும். முழு prefix பாதுகாக்கப்படும்: இவை சாதாரண headers; business-field parsing அல்லது `omniroute.metadata.*` / Langfuse metadata conversion எதுவும் செய்யப்படாது. `langfuseMapping` header semantics-ஐ மாற்றாது. தேர்ந்தெடுக்கப்பட்ட single-valued `User-Agent`, standard scalar `user_agent.original`-ஐயும் அமைக்கும். ஒரே value-க்குள் உள்ள commas பிரிக்கப்படாது. Case variants, சேமிக்கப்பட்ட entry order-இல் merge செய்யப்படும்; ஏதேனும் invalid variant இருந்தால் அந்த முழு header-மும் விடப்படும். Attributes lowercase பெயரின்படி வரிசைப்படுத்தப்படும்.

Authorization, Proxy-Authorization, Cookie, Set-Cookie, API-key headers, auth/token/secret/password/credential markers கொண்ட பெயர்கள் மற்றும் internal gateway credentials ஆகியவை தேர்ந்தெடுக்கப்பட்டிருந்தாலும் அல்லது storage-ல் பகுதியளவு mask செய்யப்பட்டிருந்தாலும் எப்போதும் விலக்கப்படும். Known credential patterns, shared credential detector-ஐ மீண்டும் பயன்படுத்தும்; redaction markers பாதுகாப்பான values ஆக export செய்யப்படாமல் விடப்படும். Strings மற்றும் nonempty string arrays மட்டுமே ஏற்கப்படும்; numbers அல்லது objects coerce செய்யப்படாது. Invalid names, prototype keys, control characters (horizontal tab தவிர) மற்றும் malformed Unicode ஆகியவை batch தோல்வியடையாமல் அல்லது அவற்றின் content errors-ல் பிரதிபலிக்காமல் புறக்கணிக்கப்படும்.

ஒவ்வொரு span-மும் அதிகபட்சம் 32 headers, ஒவ்வொரு header-க்கும் 16 values, ஒவ்வொரு value-க்கும் 4096 UTF-8 bytes, மேலும் captured header names மற்றும் values அனைத்திற்கும் மொத்தம் 16384 UTF-8 bytes வரை மட்டுமே capture செய்யும். அளவை மீறும்/invalid headers முழுமையாக விடப்படும்; clipped ஆகாது. Selection என்பது operator privacy முடிவு: பாதுகாப்பாகத் தோன்றும் பெயர்களில்கூட personal data இருக்கலாம்; மேலும் இந்த வரம்புகளும் detectors-உம் பொதுவான PII scrubber அல்ல.

### Delivery limits

Requests, envelope உட்பட, 500 spans மற்றும் 4 MiB UTF-8 JSON வரை வரையறுக்கப்படும். Cursor batch-இன் முதல் request-க்கு முன்பே ஒவ்வொரு allowed span-ன் அளவும் சரிபார்க்கப்படும். வரம்பை மீறும் தனிப்பட்ட span, அந்த batch-இன் எந்தப் பகுதியையும் அனுப்பாமல், `maxBodyBytes`-ஐக் குறைக்குமாறு வழிகாட்டலுடன் தோல்வியடையும்; அது அமைதியாக drop செய்யப்படாது. Preflight, record references மற்றும் byte counts-ஐ மட்டும் வைத்திருந்து, ஒவ்வொரு temporary span/JSON-ஐயும் நீக்கிவிடும்; batch-இன் இரண்டாவது serialized copy-ஐ வைத்திருக்காமல், bounded chunks-க்காக spans மீண்டும் உருவாக்கப்படும். HTTP 408/429/5xx, network failures மற்றும் timeouts அதிகபட்சம்
மூன்று attempts பெறும்; 250/500 ms exponential backoff பயன்படுத்தப்படும். `Retry-After` seconds அல்லது HTTP dates, delay-ஐ 5 seconds வரை நீட்டிக்கலாம். பிற statuses உடனடியாக தோல்வியடையும். OTLP 2xx partial rejection-உம் lost span-ஐ acknowledge செய்வதற்குப் பதிலாக throw செய்யும்; empty அல்லது valid JSON acknowledgements ஏற்கப்படும், response-read cap 64 KiB ஆகும்.

Errors, exporter-க்கு சொந்தமான facts மட்டுமே கொண்டிருக்கும்: HTTP status, retry class, attempts மற்றும் sent span counts, அல்லது fixed acknowledgement/network failure wording. Collector response bodies, partial-success counts மற்றும் response headers ஆகியவை errors, logs அல்லது dashboard-ல் ஒருபோதும் copy செய்யப்படாது. தோல்வியடைந்த அல்லது பகுதியளவு ஏற்கப்பட்ட batch acknowledge செய்யப்படாது: destination அந்த status-உடன் Failing எனக் காட்டும், cursor கடைசியாக acknowledged செய்யப்பட்ட batch-இல் நிலைத்திருக்கும், அடுத்த run அதே rows-ஐ மீண்டும் அனுப்பும். Permanent statuses, collector அல்லது configuration சரிசெய்யப்படும் வரை தொடர்ந்து தோல்வியடையும். Response details-க்கு collector-ன் சொந்த logs-ஐப் பயன்படுத்தவும். Call-log error summaries அவற்றுக்கான தனி redaction-ஐத் தக்கவைத்திருக்கும்.
`prepare()` எதையும் provision செய்யாது; Test சரியாக `{"resourceSpans":[]}`-ஐ post செய்து, call-log spans எதையும் எழுதாமல் HTTP status-ஐ report செய்யும்.

Trace ids மற்றும் span ids, `"omniroute.trace\\0" + callLogId` மற்றும் `"omniroute.span\\0" + callLogId` மீது SHA-256-ன் முதல் 32/16 hex digits ஆகும். Re-sends ஒரே ids-ஐத் தாங்கும். இது deduplication guarantee அல்ல: Langfuse v4 ingestion உட்பட சில backends, ஒரே id கொண்ட spans-ஐ deduplicate செய்யாது. Crash அல்லது partial chunk failure ஏற்பட்டால், acknowledge செய்யப்படாத ஒரே cursor batch அதிகபட்சமாக மீண்டும் அனுப்பப்படலாம்; கடைசி HTTP chunk மட்டும் அல்ல, அந்த முழு batch-மும் duplicate ஆகலாம். இந்த tradeoff-ஐ கருத்தில் கொண்டு cursor batch size-ஐத் தேர்ந்தெடுக்கவும்.

### Langfuse example

Self-hosted Langfuse instance-க்கு இந்த fields-ஐ configure செய்யவும்:

```json
{
  "endpoint": "https://langfuse.example.com/api/public/otel/v1/traces",
  "headers": "Authorization: Basic <base64-of-public-key:secret-key>",
  "serviceName": "omniroute",
  "langfuseMapping": true,
  "identity": "pseudonymous",
  "environment": "production"
}
```

Authorization value-ஐ locally, literal `public-key:secret-key` string-ன் Base64 ஆக உருவாக்கவும் (எடுத்துக்காட்டாக `Buffer.from(publicKey + ":" + secretKey).toString("base64")` மூலம்).
உண்மையான credentials-ஐ logs, screenshots அல்லது issues-ல் paste செய்ய வேண்டாம். Mapping தானாகவே `x-langfuse-ingestion-version: 4`-ஐ அமைக்கும்; Authorization இன்னும் `headers`-ல் வழங்கப்பட வேண்டும்.
Headers மற்றும் உருவாக்கப்பட்ட identity salt இரண்டும் ஏற்கனவே உள்ள encrypted secret-field mechanism மற்றும் API placeholders-ஐப் பயன்படுத்தும்; `STORAGE_ENCRYPTION_KEY` தேவைப்படுகிறது.

மேப்பிங் generation type/model, JSON பயன்பாட்டு விவரங்கள் (input/output/total மற்றும் கிடைக்கக்கூடிய
cache keys), JSON input/output snapshots, ERROR/DEFAULT level, சுத்திகரிக்கப்பட்ட status message,
trace name, session id, விருப்பமான environment மற்றும் provider, requested model, path, combo, cache
source மற்றும் status ஆகியவற்றுக்கான filter செய்யக்கூடிய
`langfuse.observation.metadata.<key>` ஆகியவற்றைச் சேர்க்கிறது. `langfuse.observation.completion_start_time` என்பது
தொடக்க நேரத்தில் ISO 8601 வடிவில் இருக்கும்; TTFT அறியப்பட்டு duration-க்குள் இருந்தால் மட்டுமே

- TTFT சேர்க்கப்படும். Cost attributes எதுவும் அனுப்பப்படாது.

Identity modes, `langfuse.user.id` என்பதற்குப் பொருந்தும்:

- `pseudonymous` (இயல்புநிலை): API key-ன் உள்நிலை id-ஐ random ஆன
  per-destination 32-byte salt கொண்டு HMAC-SHA256 செய்வது. Salt இல்லையெனில் creation-இன் போது உருவாக்கப்பட்டு,
  `identitySalt` ஆக encrypted செய்யப்படும், ஒருபோதும் திருப்பி வழங்கப்படாது, மேலும் edits-இன் போது
  தக்கவைக்கப்படும். Raw key ids, span attributes-ல் ஒருபோதும் சேர்க்கப்படாது. Destination-ன் salt-ஐ
  மீண்டும் உருவாக்குவது/சுழற்றுவது identities-ஐ மாற்றும்.
- `keyName`: கட்டமைக்கப்பட்ட API key name; அந்த operator label வெளிப்படையாகத் தெரிவிக்கப்படும்.
- `none`: user id இல்லை. Session tags இருந்தால் அவை தொடர்ந்து export செய்யப்படும்; இந்த modes
  தன்னிச்சையான prompt content அல்லது operator வழங்கிய session/correlation labels-ஐ anonymize செய்யாது.

### Backfill இல்லாமல் தொடங்குதல்

Creation-இன் போது மட்டும், **Start from current position (skip existing logs)** என்பதை enable செய்யவும் அல்லது
create API payload-ன் top level-ல் `startFromCurrentPosition: true` என்பதை அனுப்பவும். இது migration இல்லாமல்,
ஏற்கனவே உள்ள cursor helpers-ஐப் பயன்படுத்தி `cursor_row_id`-ஐ தற்போது retained ஆக இருக்கும் call-log rowid-ன்
அதிகபட்ச மதிப்பாக initialize செய்கிறது. இயல்புநிலை false (cursor 0 மற்றும் retained-history backfill).
இது update-time cursor reset setting அல்ல.

பகிரப்பட்ட `ttftMs` addition, BigQuery mapper மற்றும் new-table schema-க்கு nullable `ttft_ms` column-ஐயும்
சேர்க்கிறது: ஒவ்வொரு canonical record field-க்கும் ஒரு column இருக்க வேண்டும் என அதன் schema test கோருகிறது.
ஏற்கனவே உள்ள tables, தொடர்ந்து மாற்றமின்றி export செய்யப்படும்: `prepare()` table schema-ஐப் படித்து,
அந்த column இல்லாதபோது மட்டும் `ttft_ms`-ஐத் தவிர்க்கிறது. அடுத்த run-ல் TTFT பெற nullable INT64 column-ஐச்
சேர்க்கவும் அல்லது புதிய table-ஐப் பயன்படுத்தவும். விருப்பமான TTFT column schema update-ஐத் தூண்டாது. Usage-evidence columns,
கீழே குறிப்பிடப்பட்டுள்ள conditional, opt-in compatibility flow-ஐப் பின்பற்றும்; பிற row fields strict schema
checking-ஐத் தக்கவைத்துக்கொள்ளும்.

## 6. ஒரு இலக்கைச் சேர்த்தல்

1. `LogExportDestinationType` ஒன்றை ஏற்றுமதி செய்யும் `src/lib/logExport/destinations/<name>.ts` கோப்பை உருவாக்கவும்:
   ஒரு Zod `configSchema`, UI-க்கான `fields` விவரிப்பான் வரிசை, `secretFields`, மற்றும்
   `test()` / `prepare()` / `send(records)` ஆகியவற்றைத் திருப்பியளிக்கும் `createClient(config)`.
2. அதை `src/lib/logExport/registry.ts` கோப்பிலுள்ள `DESTINATIONS` வரிசையில் சேர்க்கவும்.
3. `tests/unit/` என்பதன் கீழ் சோதனைகளை எழுதவும்.

மாற்றம் அவ்வளவுதான்: நிலையான சேமிப்பு, cron பணி, REST அடுக்கு, ரகசியத் தகவல் குறியாக்கம் மற்றும்
கட்டுப்பாட்டுப் பலகைப் படிவம் ஆகிய அனைத்தும் பதிவகத்தைப் படிக்கின்றன.

புதிய இலக்கிற்கான இரண்டு விதிகள்:

- பகுதியளவு தோல்வி ஏற்பட்டால் `send()` **கட்டாயம் விதிவிலக்கை எழுப்ப வேண்டும்**. வெற்றிகரமாக நிறைவடைவது என்பது "இலக்கில் இந்த வரிசைகள் உள்ளன"
  என்பதைக் குறிக்கும்; சுட்டி அவற்றைக் கடந்து நிரந்தரமாக முன்னேறும்.
- பயனர் வழங்கும் URL-ஐ ஏற்கும் இலக்கு, அதிலிருந்து தரவைப் பெறுவதற்கு முன்,
  webhook-கள் செய்வதைப் போலவே `parseAndValidateWebhookUrl` (`src/shared/network/outboundUrlGuardPolicy.ts`) மூலம் அதைச் சரிபார்க்க வேண்டும்.
  BigQuery-க்கு இது தேவையில்லை: அதன் ஹோஸ்ட்கள் மாறிலிகள்.

---

## 7. இதை இயக்குதல்

- **டாஷ்போர்டு**: Integrations → Log export. ஒரு இலக்கைச் சேர்த்து, சான்றுகளைச் சரிபார்க்க **சோதனை**யை இயக்கவும்;
  வரிசைகள் எழுதப்படாது. பின்னர் அதை இயக்கவும்.
- **நிலுவை**: ஒவ்வொரு இலக்கு அட்டையும் நிலுவையில் உள்ள வரிசைகளையும் கர்சரையும் காட்டும்; `GET
/api/log-export/status` அதே விவரங்களுடன், சமீபத்திய 20 பணி இயக்கங்களையும் வழங்கும்.
- **தோல்வியடையும் ஒரு இலக்கு, மற்ற இலக்குகளைத் தோல்வியடையச் செய்யாது** — இயக்கச் சுருக்கம் ஒவ்வொரு இலக்கிற்குமான
  நிலையை `last_status` / `last_error` இல் பதிவுசெய்யும்; பணி இயக்க வரலாறு மொத்த நிலையையும் வைத்திருக்கும்.
- **ஒரு இலக்கை நீக்குவது அதன் கர்சரை நீக்கும்.** அதை மீண்டும் சேர்ப்பது, தக்கவைக்கப்பட்டுள்ள மிகப் பழைய
  அழைப்புப் பதிவிலிருந்து தொடங்கும்; இதனால் இலக்கு ஏற்கனவே வைத்திருக்கக்கூடிய வரிசைகள் மீண்டும் அனுப்பப்படும். BigQuery-யில்,
  ஒவ்வொரு வரிசைக்குமான `insertId`, BigQuery-யின் சொந்த நகல்-நீக்கல் காலவரம்பிற்குள் மட்டுமே இதைச் சமாளிக்கும்;
  எனவே இலக்கை நீக்குவதற்குப் பதிலாக முடக்குவது விரும்பத்தக்கது.

### பயன்பாட்டுச் சான்று ஸ்கீமா இணக்கத்தன்மை

புதிய BigQuery அட்டவணைகளில் nullable `usage_evidence` (JSON-ஐக் கொண்ட STRING) மற்றும்
`usage_estimated` (BOOL) ஆகியவை அடங்கும். `autoCreate` இயக்கப்பட்டிருந்தால், ஏற்கனவே உள்ள அட்டவணைக்கு
இந்த விடுபட்ட nullable நெடுவரிசைகளை மட்டும் சேர்க்க முடியும். ஏற்றுமதியாளர், புல மெட்டாடேட்டா உட்பட,
ஏற்கனவே உள்ள முழு ஸ்கீமாவையும் பாதுகாத்து, திரும்பப் பெறப்பட்ட etag-ஐப் பயன்படுத்தி நிபந்தனை PATCH-ஐ
சமர்ப்பிக்கும். ஒரே நேரத்தில் நடைபெறும் ஸ்கீமா மாற்றம், அதை மேலெழுதுவதற்குப் பதிலாக ஏற்றுமதியைத் தோல்வியடையச் செய்யும்;
அடுத்த இயக்கம் அட்டவணையை மீண்டும் வாசிக்கும்.

`autoCreate` முடக்கப்பட்டிருந்தால், பயன்பாட்டுச் சான்றுகளுடன் பதிவுகளை ஏற்றுமதி செய்வதற்கு முன் இந்த
நெடுவரிசைகளை நீங்களே சேர்க்கவும். விடுபட்ட ஸ்கீமா/etag மெட்டாடேட்டா அல்லது தோல்வியடைந்த புதுப்பிப்பு,
சான்றுகளைக் கொண்ட insert செயல்பாடுகளையும் தடுக்கிறது. அந்தத் தோல்வியில் ஏற்றுமதி கர்சர் முன்னேறாது;
சான்றுகள் ஒருபோதும் அமைதியாகக் கைவிடப்படாது. ஏற்றுமதி தடுக்கப்பட்டிருந்தாலும் உள்ளூர் பதிவுத் தக்கவைப்பு
தொடர்ந்து பொருந்தும்; எனவே தக்கவைக்கப்பட்ட மூல வரிசைகள் காலாவதியாகும் முன் தோல்வியைத் தீர்க்கவும்.
