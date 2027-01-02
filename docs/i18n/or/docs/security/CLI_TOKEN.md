# CLI Machine-ID Token (ଓଡ଼ିଆ)

🌐 **Languages:** 🇺🇸 [English](../../../../security/CLI_TOKEN.md) · 🇪🇹 [am](../../../am/docs/security/CLI_TOKEN.md) · 🇸🇦 [ar](../../../ar/docs/security/CLI_TOKEN.md) · 🇦🇿 [az](../../../az/docs/security/CLI_TOKEN.md) · 🇧🇬 [bg](../../../bg/docs/security/CLI_TOKEN.md) · 🇧🇩 [bn](../../../bn/docs/security/CLI_TOKEN.md) · 🇧🇦 [bs](../../../bs/docs/security/CLI_TOKEN.md) · 🇨🇿 [cs](../../../cs/docs/security/CLI_TOKEN.md) · 🇩🇰 [da](../../../da/docs/security/CLI_TOKEN.md) · 🇩🇪 [de](../../../de/docs/security/CLI_TOKEN.md) · 🇬🇷 [el](../../../el/docs/security/CLI_TOKEN.md) · 🇪🇸 [es](../../../es/docs/security/CLI_TOKEN.md) · 🇪🇪 [et](../../../et/docs/security/CLI_TOKEN.md) · 🇮🇷 [fa](../../../fa/docs/security/CLI_TOKEN.md) · 🇫🇮 [fi](../../../fi/docs/security/CLI_TOKEN.md) · 🇫🇷 [fr](../../../fr/docs/security/CLI_TOKEN.md) · 🇮🇪 [ga](../../../ga/docs/security/CLI_TOKEN.md) · 🇮🇳 [gu](../../../gu/docs/security/CLI_TOKEN.md) · 🇳🇬 [ha](../../../ha/docs/security/CLI_TOKEN.md) · 🇮🇱 [he](../../../he/docs/security/CLI_TOKEN.md) · 🇮🇳 [hi](../../../hi/docs/security/CLI_TOKEN.md) · 🇭🇷 [hr](../../../hr/docs/security/CLI_TOKEN.md) · 🇭🇺 [hu](../../../hu/docs/security/CLI_TOKEN.md) · 🇦🇲 [hy](../../../hy/docs/security/CLI_TOKEN.md) · 🇮🇩 [id](../../../id/docs/security/CLI_TOKEN.md) · 🇳🇬 [ig](../../../ig/docs/security/CLI_TOKEN.md) · 🇮🇹 [it](../../../it/docs/security/CLI_TOKEN.md) · 🇯🇵 [ja](../../../ja/docs/security/CLI_TOKEN.md) · 🇬🇪 [ka](../../../ka/docs/security/CLI_TOKEN.md) · 🇰🇭 [km](../../../km/docs/security/CLI_TOKEN.md) · 🇮🇳 [kn](../../../kn/docs/security/CLI_TOKEN.md) · 🇰🇷 [ko](../../../ko/docs/security/CLI_TOKEN.md) · 🇱🇹 [lt](../../../lt/docs/security/CLI_TOKEN.md) · 🇱🇻 [lv](../../../lv/docs/security/CLI_TOKEN.md) · 🇮🇳 [ml](../../../ml/docs/security/CLI_TOKEN.md) · 🇮🇳 [mr](../../../mr/docs/security/CLI_TOKEN.md) · 🇲🇾 [ms](../../../ms/docs/security/CLI_TOKEN.md) · 🇲🇹 [mt](../../../mt/docs/security/CLI_TOKEN.md) · 🇲🇲 [my](../../../my/docs/security/CLI_TOKEN.md) · 🇳🇵 [ne](../../../ne/docs/security/CLI_TOKEN.md) · 🇳🇱 [nl](../../../nl/docs/security/CLI_TOKEN.md) · 🇳🇴 [no](../../../no/docs/security/CLI_TOKEN.md) · 🇮🇳 [pa](../../../pa/docs/security/CLI_TOKEN.md) · 🇵🇭 [phi](../../../phi/docs/security/CLI_TOKEN.md) · 🇵🇱 [pl](../../../pl/docs/security/CLI_TOKEN.md) · 🇵🇹 [pt](../../../pt/docs/security/CLI_TOKEN.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/security/CLI_TOKEN.md) · 🇷🇴 [ro](../../../ro/docs/security/CLI_TOKEN.md) · 🇷🇺 [ru](../../../ru/docs/security/CLI_TOKEN.md) · 🇱🇰 [si](../../../si/docs/security/CLI_TOKEN.md) · 🇸🇰 [sk](../../../sk/docs/security/CLI_TOKEN.md) · 🇸🇮 [sl](../../../sl/docs/security/CLI_TOKEN.md) · 🇷🇸 [sr](../../../sr/docs/security/CLI_TOKEN.md) · 🇸🇪 [sv](../../../sv/docs/security/CLI_TOKEN.md) · 🇰🇪 [sw](../../../sw/docs/security/CLI_TOKEN.md) · 🇮🇳 [ta](../../../ta/docs/security/CLI_TOKEN.md) · 🇮🇳 [te](../../../te/docs/security/CLI_TOKEN.md) · 🇹🇭 [th](../../../th/docs/security/CLI_TOKEN.md) · 🇹🇷 [tr](../../../tr/docs/security/CLI_TOKEN.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/security/CLI_TOKEN.md) · 🇵🇰 [ur](../../../ur/docs/security/CLI_TOKEN.md) · 🇺🇿 [uz](../../../uz/docs/security/CLI_TOKEN.md) · 🇻🇳 [vi](../../../vi/docs/security/CLI_TOKEN.md) · 🇳🇬 [yo](../../../yo/docs/security/CLI_TOKEN.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/security/CLI_TOKEN.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/security/CLI_TOKEN.md)

---

## ସାରାଂଶ

OmniRoute CLI କମାଣ୍ଡଗୁଡ଼ିକ ଅନୁରୋଧ ହେଡର୍
`x-omniroute-cli-token` ମାଧ୍ୟମରେ ପଠାଯାଇଥିବା ଏକ `HMAC-SHA256(machine-id, salt)`
ଟୋକେନ୍ ବ୍ୟବହାର କରି ସ୍ଥାନୀୟ ପରିଚାଳନା API ସହ ପ୍ରାମାଣୀକରଣ କରନ୍ତି।

ଏହା CLI ସବ୍କମାଣ୍ଡଗୁଡ଼ିକୁ (`omniroute status`, `omniroute providers`, ଇତ୍ୟାଦି)
ପ୍ରତ୍ୟେକ ଆହ୍ୱାନରେ ବ୍ୟବହାରକାରୀଙ୍କୁ JWT କିମ୍ବା ପାସୱାର୍ଡ ଯୋଗାଇବାର ଆବଶ୍ୟକତା ବିନା
ପରିଚାଳନା ଏଣ୍ଡପଏଣ୍ଟଗୁଡ଼ିକୁ କଲ୍ କରିବାକୁ ଅନୁମତି ଦିଏ।

## ଏହା କିପରି କାମ କରେ।

1. `getMachineTokenSync()` ହାର୍ଡୱେର୍ ମେସିନ୍ ID `node-machine-id` ମାଧ୍ୟମରେ ପ read ଼ିଥାଏ ( CLI auth କୁ ଅକ୍ଷମ କରି ବିଫଳତା ଉପରେ ଏକ ଖାଲି ଷ୍ଟ୍ରିଙ୍ଗକୁ ଫେରିଯାଏ)।
2. ଏହା `HMAC-SHA256(machine_id, salt)` ଗଣନା କରେ ଏବଂ ଏହି ମେସିନ୍ ସହିତ ବନ୍ଧା ହୋଇଥିବା ଏକ ସ୍ଥିରକାରୀ, ଅଣ-ରିଭର୍ସିବଲ୍ ଟୋକେନ୍ ପୂର୍ଣ୍ଣ 64-ଚାର୍ ହେକ୍ସ ଡିଜିଜ୍ — କୁ ଫେରସ୍ତ କରେ।
3. CLI କେବଳ ଏହି ଯନ୍ତ୍ରର ସର୍ଭରକୁ `x-omniroute-cli-token` ଭାବରେ ଟୋକେନ୍ ପଠାଏ: ସେହି ସର୍ଭରର ଏକ ପୋର୍ଟରେ ଏକ ଲୁପବ୍ୟାକ୍ URL (`localhost`, `127.0.0.0/8`, କିମ୍ବା ଲୁପବ୍ୟାକ୍ IPv6)। ସେଗୁଡ଼ିକ ହେଉଛି `PORT` (20128 ଯେତେବେଳେ ଏହା ସେଟ୍ ହୋଇନଥାଏ), `DASHBOARD_PORT` ଏବଂ `API_PORT`, ଏବଂ ଚାଲୁଥିବା ସର୍ଭର `<DATA_DIR>/server/.ports/` ରେ ଲେଖିଥିବା ପୋର୍ଟଗୁଡିକ। ଅନ୍ୟ ଏକ ପ୍ରୋଗ୍ରାମ୍ ଅନ୍ୟ କ port ଣସି ପୋର୍ଟରେ ଉତ୍ତର ଦେଇପାରେ, ତେଣୁ ସେଠାରେ ଏକ API କି କିମ୍ବା ଏକ ପ୍ରସଙ୍ଗ ବ୍ୟବହାର କରନ୍ତୁ। ଆପଣ `OMNIROUTE_CLI_TOKEN` ରେ ସେଟ୍ କରିଥିବା ଏକ ଟୋକନ୍ ଯେକ any ଣସି ଲୁପ୍ ବ୍ୟାକ୍ URL କୁ ଯାଏ। ଟୋକେନ୍ ବହନ କରୁଥିବା ଅନୁରୋଧ `redirect: error` ବ୍ୟବହାର କରେ, ତେଣୁ ଏକ ସ୍ଥାନୀୟ ପୁନ ir ନିର୍ଦ୍ଦେଶ ଏହାକୁ ଅନ୍ୟ ମୂଳକୁ ପଠାଇ ପାରିବ ନାହିଁ। ସୁଦୂର ପ୍ରସଙ୍ଗଗୁଡ଼ିକ ପରିବର୍ତ୍ତେ ସ୍କୋପିଡ୍ ଆକ୍ସେସ୍ ଟୋକେନ୍ ବ୍ୟବହାର କରେ। ଯଦି ଡେରିଭେସନ୍ ଉପଲବ୍ଧ ନାହିଁ, CLI ହେଡର୍ କୁ ଛାଡିଦିଏ ଏବଂ `omniroute doctor` ଏକ ଖାଲି ଟୋକେନ୍ କୁ ବ valid ଧ ଭାବରେ ବ୍ୟବହାର କରିବା ପରିବର୍ତ୍ତେ ବିଫଳତା ରିପୋର୍ଟ କରେ।
4. ସର୍ଭର (`src/server/authz/policies/management.ts`) ସମାନ ଲୁଣ ସହିତ ଆଶା କରାଯାଉଥିବା ଟୋକେନ୍କୁ ପୁନ omp ଗଣନା କରେ ଏବଂ ସମୟ ଭିତ୍ତିକ ନିର୍ବାହକୁ ରୋକିବା ପାଇଁ `timingSafeEqual` ମାଧ୍ୟମରେ ତୁଳନା କରେ।

## ସୁରକ୍ଷା ଗୁଣ

| ସମ୍ପତ୍ତି                           | ସବିଶେଷ।                                                                                                                                                                |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **କେବଳ ଲୁପବ୍ୟାକ୍।**                | ଯେତେବେଳେ ସର୍ଭରର ବିଶ୍ୱସ୍ତ ସାଥୀ-ଲୋକାଲ ଷ୍ଟାମ୍ପ (ପ୍ରକୃତ TCP ସାଥି ଠିକଣାରୁ ଉତ୍ପନ୍ନ) ଲୁପବ୍ୟାକ୍ କହିଥାଏ ସେତେବେଳେ ଗ୍ରହଣ କରାଯାଇଥିଲା। କ୍ଲାଏଣ୍ଟ-ନିୟନ୍ତ୍ରିତ `Host` ହେଡର୍ ସ୍ଥାନୀୟତା ପାଇଁ କେବେବି ବିଶ୍ୱାସ କରାଯାଏ ନାହିଁ। |
| **କ୍ରମାଗତ ସମୟ ତୁଳନା କରନ୍ତୁ।**       | `crypto.timingSafeEqual` ସମୟ ଆକ୍ରମଣକୁ ପ୍ରତିରୋଧ କରେ।                                                                                                                       |
| **ଅଣ-ଓଲଟା।**                    | HMAC ଆଉଟପୁଟ୍ ମେସିନ୍- id ପୁନରୁଦ୍ଧାର କରିପାରିବ ନାହିଁ।                                                                                                                               |
| **`always` -protected ମାର୍ଗରେ।** | ଅନ୍ୟାନ୍ୟ ପରିଚାଳନା ମାର୍ଗ ପରି ଗ୍ରହଣ କରାଯାଇଛି: ଟୋକେନ୍ `isAlwaysProtectedPath()` ପୂର୍ବରୁ ଯାଞ୍ଚ କରାଯାଇଥାଏ, ଯାହାକି ଲଗଇନ୍ ଅକ୍ଷମ ହେଲେ କେବଳ ଏହି ମାର୍ଗଗୁଡ଼ିକୁ ଲକ୍ ରଖେ।                                |
| **ରପ୍ତାନିଯୋଗ୍ୟ ନୁହେଁ।**              | ଟୋକେନ୍ କଦାପି ଡିସ୍କରେ ଲେଖାଯାଏ ନାହିଁ କିମ୍ବା ଲଗ୍ ହୁଏ ନାହିଁ।                                                                                                                          |

## ଡିଫଲ୍ଟ ସଲ୍ଟ (ପ୍ରତ୍ୟେକ ଇନଷ୍ଟଲ୍ ପାଇଁ ଯାଦୃଚ୍ଛିକ)

ଯେତେବେଳେ `OMNIROUTE_CLI_SALT` ସେଟ୍ କରାଯାଇ ନଥାଏ, ସଲ୍ଟଟି ହେଉଛି ଏକ ଯାଦୃଚ୍ଛିକ 64-ଅକ୍ଷର ବିଶିଷ୍ଟ ହେକ୍ସ ଷ୍ଟ୍ରିଙ୍ଗ, ଯାହା ଥରେ ଉତ୍ପନ୍ନ କରାଯାଇ `<DATA_DIR>/cli-token-salt.json`ରେ (ମୋଡ୍ `0600`) ସ୍ଥାୟୀ ଭାବରେ ସଂରକ୍ଷିତ ହୁଏ — ରିପୋଜିଟୋରିରେ ଚେକ୍-ଇନ୍ ହୋଇଥିବା ଲିଟେରାଲ୍ `omniroute-cli-auth-v1` ନୁହେଁ। `src/lib/machineToken.ts`ରେ ଥିବା `getActiveSalt()` ଏବଂ `bin/cli/utils/cliToken.mjs`ରେ ଥିବା ଏହାର ପ୍ରତିରୂପ, ଉଭୟ ସମାନ ଫାଇଲ୍କୁ ପଢ଼ନ୍ତି; ତେଣୁ ଏହି ଇନଷ୍ଟଲ୍ରେ ସର୍ଭର୍ ଏବଂ ପ୍ରତ୍ୟେକ CLI ଆହ୍ୱାନ ସମାନ ମୂଲ୍ୟ ବ୍ୟବହାର କରେ। କୌଣସି ସ୍ଥାୟୀ ଭାବରେ ସଂରକ୍ଷିତ କିମ୍ବା ପରିବେଶ-ପ୍ରଦତ୍ତ ସଲ୍ଟ ଏପର୍ଯ୍ୟନ୍ତ ସ୍ଥାପନ କରାଯାଇପାରି ନଥିଲେ ମାତ୍ର ଚେକ୍-ଇନ୍ ହୋଇଥିବା ଲିଟେରାଲ୍କୁ ଶେଷ ଉପାୟର ଫଲ୍ବ୍ୟାକ୍ ଭାବରେ ବ୍ୟବହାର କରାଯାଏ (ଉଦାହରଣ ସ୍ୱରୂପ, ସର୍ଭର୍ କେବେ ଚାଲିବା ପୂର୍ବରୁ ଏକ ନୂଆ କେବଳ-CLI ଇନଷ୍ଟଲ୍)। ଏହା ପୁରୁଣା ସ୍ଥିର ଲିଟେରାଲ୍ ଡିଫଲ୍ଟର ଏକ ଦୁର୍ବଳତାକୁ ଦୂର କରେ: `/etc/machine-id` ସାଧାରଣତଃ ସମସ୍ତଙ୍କ ପାଇଁ ପଠନୀୟ ହୋଇଥାଏ, ତେଣୁ ଅନ୍ୟଥା ଯେକୌଣସି ସ୍ଥାନୀୟ ବ୍ୟବହାରକାରୀ `OMNIROUTE_CLI_SALT` ସେଟ୍ କରାଯାଇ ନଥିବା ପ୍ରତ୍ୟେକ ଇନଷ୍ଟଲ୍ ପାଇଁ ସମାନ ଟୋକନ୍ ବ୍ୟୁତ୍ପନ୍ନ କରିପାରିଥାନ୍ତେ।

ଯଦି ସଲ୍ଟକୁ ପଢ଼ିବା କିମ୍ବା ସୃଷ୍ଟି କରିବା ସମ୍ଭବ ନୁହେଁ, ତେବେ ସେହି ସୁସଙ୍ଗତତା ଫଲ୍ବ୍ୟାକ୍ ବ୍ୟବହାର କରିବା ପୂର୍ବରୁ ସର୍ଭର୍ ଏବଂ CLI—ଉଭୟ ପ୍ରତ୍ୟେକ ପ୍ରକ୍ରିୟା ପାଇଁ ଗୋଟିଏ ଚେତାବନୀ ଦିଅନ୍ତି। ଚେତାବନୀରେ କୌଣସି ସଲ୍ଟ, ଟୋକନ୍, ଫାଇଲ୍ସିଷ୍ଟମ୍ ପଥ କିମ୍ବା ଅପରିବର୍ତ୍ତିତ ତ୍ରୁଟି ନଥାଏ। `DATA_DIR`କୁ ପ୍ରବେଶାଧିକାର ପୁନଃସ୍ଥାପନ କରନ୍ତୁ କିମ୍ବା `OMNIROUTE_CLI_SALT` ସେଟ୍ କରନ୍ତୁ, ତା’ପରେ ପ୍ରଭାବିତ ପ୍ରକ୍ରିୟାକୁ ପୁନଃଚାଲୁ କରନ୍ତୁ। ଚେତାବନୀଟି ବିଫଳତାକୁ ଦୃଶ୍ୟମାନ କରେ; ଏହା ସାର୍ବଜନୀନ ଫଲ୍ବ୍ୟାକ୍ ସଲ୍ଟକୁ ବ୍ୟକ୍ତିଗତ କରେ ନାହିଁ କିମ୍ବା CLI ପ୍ରାମାଣିକରଣକୁ ଅକ୍ଷମ କରେ ନାହିଁ। ପୂର୍ବରୁ ଥିବା ବୈଧ ସ୍ଥାୟୀ ସଲ୍ଟ ଏବଂ ସ୍ପଷ୍ଟ ପରିବେଶ ଓଭର୍ରାଇଡ୍ଗୁଡ଼ିକ ସେମାନଙ୍କର ପୂର୍ବବର୍ତ୍ତୀ ଟୋକନ୍ ମୂଲ୍ୟକୁ ବଜାୟ ରଖେ।

## ସଲ୍ଟ ରୋଟେସନ୍

କୋଡ୍ ପରିବର୍ତ୍ତନ ବିନା ଡିରାଇଭ୍ ହୋଇଥିବା ଟୋକନ୍କୁ ରୋଟେଟ୍ କରିବା ପାଇଁ `OMNIROUTE_CLI_SALT` ସେଟ୍ କରନ୍ତୁ — ଏହା
ସର୍ବଦା ସଂରକ୍ଷିତ ପ୍ରତି-ଇନ୍ଷ୍ଟଲ୍ ସଲ୍ଟ ଅପେକ୍ଷା ପ୍ରାଥମିକତା ପାଏ। ରୋଟେସନ୍ ପରେ, ଏହି ମେସିନ୍ରେ ଥିବା ସମସ୍ତ CLI
ପ୍ରୋସେସ୍ ସ୍ୱୟଂଚାଳିତ ଭାବେ ନୂଆ ଟୋକନ୍ ବ୍ୟବହାର କରିବ। ପୂର୍ବବର୍ତ୍ତୀ ଡିରାଇଭ୍ ହୋଇଥିବା ମୂଲ୍ୟକୁ ପ୍ରକାଶ କରିଥାଇପାରେ ଏପରି
ପ୍ରୋସେସ୍-ତାଲିକା ଲିକ୍ ପରେ ଏହା ଉପଯୋଗୀ।

```bash
# ସ୍ଥାୟୀ ରୋଟେସନ୍ (ଶେଲ୍ ପ୍ରୋଫାଇଲ୍ରେ ଯୋଡ଼ନ୍ତୁ)
export OMNIROUTE_CLI_SALT="my-secret-salt-2026"

# ନୂଆ ଟୋକନ୍ ବ୍ୟବହୃତ ହେଉଛି ବୋଲି ଯାଞ୍ଚ କରନ୍ତୁ
omniroute status
```

## ପୁରୁଣା ଫର୍ମାଟ୍ (SHA-256, 32-ଅକ୍ଷର) — ଏବେ ମଧ୍ୟ ଗ୍ରହଣୀୟ

ଉପରୋକ୍ତ HMAC ଫର୍ମାଟ୍ ପୂର୍ବରୁ, CLI ଏହାର ଟୋକନ୍କୁ
`SHA-256(machineId + salt).hex[0..32]` (ଏକ 32-ଅକ୍ଷର ପ୍ରିଫିକ୍ସ) ଭାବେ
`bin/cli/utils/cliToken.mjs`ରେ (`src/lib/machineToken.ts`ରେ `getLegacyCliTokenSync`) ଡିରାଇଭ୍ କରୁଥିଲା।

ପଛୁଆ ସୁସଙ୍ଗତତା ପାଇଁ ସର୍ଭର୍ **ଉଭୟ** ଫର୍ମାଟ୍ ଗ୍ରହଣ କରେ: ଭେରିଫାୟର୍
`expectedTokens = [getMachineTokenSync(), getLegacyCliTokenSync()]` ନିର୍ମାଣ କରେ ଏବଂ ଆସୁଥିବା
ହେଡର୍କୁ ପ୍ରତ୍ୟେକ ସହିତ `timingSafeEqual` ବ୍ୟବହାର କରି ତୁଳନା କରେ
(`src/server/authz/policies/management.ts` ଏବଂ `src/lib/middleware/cliTokenAuth.ts`)।
ତେଣୁ କୌଣସି ଟୋକନ୍ **ଯେକୌଣସି ଗୋଟିଏ** 64-ଅକ୍ଷର HMAC ଡାଇଜେଷ୍ଟ କିମ୍ବା 32-ଅକ୍ଷର
ପୁରୁଣା SHA-256 ପ୍ରିଫିକ୍ସ ସହିତ ମେଳ ଖାଇଲେ ବୈଧ ଅଟେ।

**ଅପ୍ଟ-ଆଉଟ୍:** CLI ଟୋକନ୍ ପ୍ରଣାଳୀକୁ ସମ୍ପୂର୍ଣ୍ଣ ଭାବେ ଅକ୍ଷମ କରିବା ପାଇଁ `OMNIROUTE_DISABLE_CLI_TOKEN=true` (`env` କିମ୍ବା `.env`) ସେଟ୍ କରନ୍ତୁ;
ତା'ପରେ ସମସ୍ତ ଆକ୍ସେସ୍ ପାଇଁ ଏକ ସ୍ପଷ୍ଟ API କୀ ଆବଶ୍ୟକ ହେବ। ବହୁ-ବ୍ୟବହାରକାରୀ
ହୋଷ୍ଟଗୁଡ଼ିକରେ ଏହା ସୁପାରିଶ କରାଯାଏ, କାରଣ `machine-id` ପ୍ରତି-ଡିଭାଇସ୍ ପାଇଁ ହୋଇଥାଏ (ପ୍ରତି-ବ୍ୟବହାରକାରୀ ପାଇଁ ନୁହେଁ) ଏବଂ ସେହି
ହୋଷ୍ଟର ଅନ୍ୟ ଜଣେ ବ୍ୟବହାରକାରୀ ସମାନ ଟୋକନ୍ ଗଣନା କରିପାରିବେ।

## ଫାଇଲଗୁଡିକ

| ଫାଇଲ୍।                                     | ଉଦ୍ଦେଶ୍ୟ                                |
| ----------------------------------------- | ------------------------------------- |
| `src/lib/machineToken.ts`                 | ଟୋକେନ୍ ଡେରିଭେସନ୍ (`getMachineTokenSync`) |
| `bin/cli/utils/cliToken.mjs`              | ସମାନ ଡେରିଭେସନ୍ ର CLI ପାର୍ଶ୍ୱ ଦର୍ପଣ।        |
| `<DATA_DIR>/cli-token-salt.json`          | ପ୍ରତି ଇନଷ୍ଟଲ୍ ଲୁଣ ସ୍ଥାୟୀ।                   |
| `<DATA_DIR>/server/.ports/`               | ଚାଲୁଥିବା ସର୍ଭରଗୁଡ଼ିକର ପିଡ୍ ଏବଂ ପୋର୍ଟଗୁଡିକ।       |
| `src/lib/runtime/serverPortsFile.ts`      | ଫାଇଲଗୁଡ଼ିକୁ `server/.ports/` ରେ ଲେଖେ।     |
| `src/server/authz/headers.ts`             | `CLI_TOKEN_HEADER` ସ୍ଥିର।               |
| `src/server/authz/policies/management.ts` | ସର୍ଭର ପାର୍ଶ୍ୱ ଯାଞ୍ଚ।                      |
| `src/server/authz/routeGuard.ts`          | ଲୁପବ୍ୟାକ୍ ହୋଷ୍ଟ ଯାଞ୍ଚ (`isLoopbackHost`)   |

## ଏହା ମଧ୍ୟ ଦେଖନ୍ତୁ

- `docs/security/ROUTE_GUARD_TIERS.md` — ରୁଟ୍ ସୁରକ୍ଷା ସ୍ତରଗୁଡ଼ିକ
- `docs/architecture/AUTHZ_GUIDE.md` — ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରାଧିକରଣ ପାଇପ୍ଲାଇନ୍
