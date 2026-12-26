# Remote Mode (Bosanski)

🌐 **Languages:** 🇺🇸 [English](../../../../guides/REMOTE-MODE.md) · 🇪🇹 [am](../../../am/docs/guides/REMOTE-MODE.md) · 🇸🇦 [ar](../../../ar/docs/guides/REMOTE-MODE.md) · 🇦🇿 [az](../../../az/docs/guides/REMOTE-MODE.md) · 🇧🇬 [bg](../../../bg/docs/guides/REMOTE-MODE.md) · 🇧🇩 [bn](../../../bn/docs/guides/REMOTE-MODE.md) · 🇨🇿 [cs](../../../cs/docs/guides/REMOTE-MODE.md) · 🇩🇰 [da](../../../da/docs/guides/REMOTE-MODE.md) · 🇩🇪 [de](../../../de/docs/guides/REMOTE-MODE.md) · 🇬🇷 [el](../../../el/docs/guides/REMOTE-MODE.md) · 🇪🇸 [es](../../../es/docs/guides/REMOTE-MODE.md) · 🇪🇪 [et](../../../et/docs/guides/REMOTE-MODE.md) · 🇮🇷 [fa](../../../fa/docs/guides/REMOTE-MODE.md) · 🇫🇮 [fi](../../../fi/docs/guides/REMOTE-MODE.md) · 🇫🇷 [fr](../../../fr/docs/guides/REMOTE-MODE.md) · 🇮🇪 [ga](../../../ga/docs/guides/REMOTE-MODE.md) · 🇮🇳 [gu](../../../gu/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ha](../../../ha/docs/guides/REMOTE-MODE.md) · 🇮🇱 [he](../../../he/docs/guides/REMOTE-MODE.md) · 🇮🇳 [hi](../../../hi/docs/guides/REMOTE-MODE.md) · 🇭🇷 [hr](../../../hr/docs/guides/REMOTE-MODE.md) · 🇭🇺 [hu](../../../hu/docs/guides/REMOTE-MODE.md) · 🇦🇲 [hy](../../../hy/docs/guides/REMOTE-MODE.md) · 🇮🇩 [id](../../../id/docs/guides/REMOTE-MODE.md) · 🇳🇬 [ig](../../../ig/docs/guides/REMOTE-MODE.md) · 🇮🇹 [it](../../../it/docs/guides/REMOTE-MODE.md) · 🇯🇵 [ja](../../../ja/docs/guides/REMOTE-MODE.md) · 🇬🇪 [ka](../../../ka/docs/guides/REMOTE-MODE.md) · 🇰🇭 [km](../../../km/docs/guides/REMOTE-MODE.md) · 🇮🇳 [kn](../../../kn/docs/guides/REMOTE-MODE.md) · 🇰🇷 [ko](../../../ko/docs/guides/REMOTE-MODE.md) · 🇱🇹 [lt](../../../lt/docs/guides/REMOTE-MODE.md) · 🇱🇻 [lv](../../../lv/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ml](../../../ml/docs/guides/REMOTE-MODE.md) · 🇮🇳 [mr](../../../mr/docs/guides/REMOTE-MODE.md) · 🇲🇾 [ms](../../../ms/docs/guides/REMOTE-MODE.md) · 🇲🇹 [mt](../../../mt/docs/guides/REMOTE-MODE.md) · 🇲🇲 [my](../../../my/docs/guides/REMOTE-MODE.md) · 🇳🇵 [ne](../../../ne/docs/guides/REMOTE-MODE.md) · 🇳🇱 [nl](../../../nl/docs/guides/REMOTE-MODE.md) · 🇳🇴 [no](../../../no/docs/guides/REMOTE-MODE.md) · 🇮🇳 [or](../../../or/docs/guides/REMOTE-MODE.md) · 🇮🇳 [pa](../../../pa/docs/guides/REMOTE-MODE.md) · 🇵🇭 [phi](../../../phi/docs/guides/REMOTE-MODE.md) · 🇵🇱 [pl](../../../pl/docs/guides/REMOTE-MODE.md) · 🇵🇹 [pt](../../../pt/docs/guides/REMOTE-MODE.md) · 🇧🇷 [pt-BR](../../../pt-BR/docs/guides/REMOTE-MODE.md) · 🇷🇴 [ro](../../../ro/docs/guides/REMOTE-MODE.md) · 🇷🇺 [ru](../../../ru/docs/guides/REMOTE-MODE.md) · 🇱🇰 [si](../../../si/docs/guides/REMOTE-MODE.md) · 🇸🇰 [sk](../../../sk/docs/guides/REMOTE-MODE.md) · 🇸🇮 [sl](../../../sl/docs/guides/REMOTE-MODE.md) · 🇷🇸 [sr](../../../sr/docs/guides/REMOTE-MODE.md) · 🇸🇪 [sv](../../../sv/docs/guides/REMOTE-MODE.md) · 🇰🇪 [sw](../../../sw/docs/guides/REMOTE-MODE.md) · 🇮🇳 [ta](../../../ta/docs/guides/REMOTE-MODE.md) · 🇮🇳 [te](../../../te/docs/guides/REMOTE-MODE.md) · 🇹🇭 [th](../../../th/docs/guides/REMOTE-MODE.md) · 🇹🇷 [tr](../../../tr/docs/guides/REMOTE-MODE.md) · 🇺🇦 [uk-UA](../../../uk-UA/docs/guides/REMOTE-MODE.md) · 🇵🇰 [ur](../../../ur/docs/guides/REMOTE-MODE.md) · 🇺🇿 [uz](../../../uz/docs/guides/REMOTE-MODE.md) · 🇻🇳 [vi](../../../vi/docs/guides/REMOTE-MODE.md) · 🇳🇬 [yo](../../../yo/docs/guides/REMOTE-MODE.md) · 🇨🇳 [zh-CN](../../../zh-CN/docs/guides/REMOTE-MODE.md) · 🇹🇼 [zh-TW](../../../zh-TW/docs/guides/REMOTE-MODE.md)

---

Pokrenite `omniroute` CLI na svom laptopu dok sam OmniRoute radi negdje drugdje ( VPS, kućni server, druga mašina na vašem Tailnetu). Jednom se prijavite sa `omniroute connect`, i od tada CLI komande ciljaju na taj udaljeni server — iste komande, isti izlaz, samo izvršene na daljinskom. Nekoliko njih može djelovati samo na mašini na kojoj rade: pogledajte [Komande koje ostaju na vašoj mašini](#commands-that-stay-on-your-machine).

Ne postoji drugi alat za instalaciju: daljinski način rada je uobičajeni `omniroute` CLI plus opseg** pristupni tokeni** .

```bash
npm install -g omniroute                 # the normal CLI
omniroute connect 192.168.0.15           # log in (password → scoped token)
omniroute models list                    # ← now lists the REMOTE server's models
omniroute configure codex                # ← writes a local Codex profile from the remote catalog
```

---

## Kako to radi

```
vaš laptop                               udaljeni OmniRoute (VPS)
┌────────────────────┐                   ┌───────────────────────────────┐
│ omniroute CLI      │  POST /api/cli/connect  (lozinka → token)         │
│  kontekst: vps     │ ───────────────►  │ kreira pristupni token sa     │
│  baseUrl, token    │  Authorization: Bearer oma_live_…  opsegom        │
│                    │ ───────────────►  │ svaka upravljačka ruta,       │
│ zapisuje konfig.   │ ◄───────────────  │ provjerava se prema opsegu    │
│ LOKALNO            │                   │ tokena                        │
└────────────────────┘                   └───────────────────────────────┘
```

- **Konteksti** pohranjuju po jedan server (`~/.omniroute/config.json`, `chmod 600`).
  `omniroute contexts use <name>` prebacuje aktivni server; `default` je lokalni.
- **Pristupni tokeni** (`oma_live_…`) autorizuju upravljačke komande. Oni su
  različiti od API ključeva za zaključivanje (`sk-…`, koji se koriste za `/v1/chat/completions`).
- Samo se SHA-256 heš tokena pohranjuje na strani servera. Običan tekst se prikazuje
  **jednom**, prilikom kreiranja.

---

## Povezivanje

### Sa upravljačkom lozinkom (bootstrap)

```bash
omniroute connect 192.168.0.15
# Management password for http://192.168.0.15:20128: ********
# ✔ Connected to http://192.168.0.15:20128 — context '192.168.0.15' (scope: admin)
```

Protok lozinke iskazuje an** admin** token prema zadanim postavkama (zadržite lozinku, tako da već imate potpunu kontrolu). Downscope sa `--scope`:

```bash
omniroute connect 192.168.0.15 --scope write
```

Opcije: `--port <p>` (kada ga host nema), `--name <ctx>` (ime konteksta), `--scope read|write|admin`. Potpuni URL se poštuje kakav jeste: `omniroute connect https://omni.example.com`.

Kada server ima omogućenu dvofaktorsku autentifikaciju na kontrolnoj tabli (Postavke → Security), sama lozinka se odbija: CLI tada traži kod od aplikacije za autentifikaciju (ili kod za oporavak). Prenesite ga naprijed sa `--totp <code>` za neinteraktivnu upotrebu.

Tok lozinke prati politiku prijave na kontrolnoj tabli. Kada je OIDC jedina putanja za prijavu ili je uključena prijava samo sa šifrom, `omniroute connect` se odbija sa `403` na isti način kao i prijava lozinkom na kontrolnoj tabli; u načinu rada samo s pristupnim ključem i dalje radi sa samog hosta. Umjesto toga koristite unaprijed generirani token (sljedeći odjeljak).

### Sa unaprijed generiranim tokenom

Generirajte token s opsegom na kontrolnoj tabli (ili sa `omniroute tokens create`) i zalijepite ga — bez lozinke:

```bash
omniroute connect 192.168.0.15 --key oma_live_xxxxxxxx
```

CLI ga potvrđuje preko `GET /api/cli/whoami` i sprema ga kao aktivni kontekst.

---

## Opsegovi

Tri nivoa, hijerarhijski (`admin ⊃ write ⊃ read`):

| Obim    | Mogu                                                                                 |
| ------- | ------------------------------------------------------------------------------------ |
| `read`  | list/inspect — `models list`, `providers status`, `logs`, `usage`, `cost`            |
| `write` | čitaj**+** configure/apply — `setup-codex`, `config set`, kombinacije                |
| `admin` | pisati**+** upravljajte — `tokens` CRUD, dodajte provajdere, usluge, politiku, oauth |

Server zaključuje opseg koji svaka ruta zahtijeva iz HTTP metode (`GET` → čitanje, mutacije → pisanje) plus administratorska lista dozvoljenih za osjetljive površine (`/api/cli/tokens`, `/api/providers` mutacije, `/api/oauth`, `/api/services`,…). Token sa nedovoljnim opsegom dobija `403` sa jasnom porukom.

> Rute koje pokreću procese (`/api/services/*`, `/api/mcp/*`, …) ostaju** samo povratna petlja** — udaljeni token nikada ne može doći do njih, bez obzira na opseg.

---

## Komande koje ostaju na vašoj mašini

Ove komande rade na bazi podataka, datotekama ili procesima mašine na kojoj rade:

| Command                                                                                                                                                  | Za udaljeni server koristite                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `keys add`, `setup`                                                                                                                                      | `providers add <provider>` (`keys add` ga dosegne za kompatibilni čvor) |
| `keys list`, `providers list`                                                                                                                            | `providers status`                                                      |
| `keys remove`                                                                                                                                            | `providers remove <connection>`                                         |
| `providers rotate`                                                                                                                                       | `providers edit <connection> --credential-stdin`                        |
| `providers test`, `providers test-all`                                                                                                                   | `test <connection>`, `test --all-providers`                             |
| `serve`, `stop`, `restart`, `update`, `uninstall`, `backup`, `restore`, `providers validate`, `auth export`, `reset-password`, `reset-encrypted-columns` | ista komanda, na toj mašini                                             |

Kada date ime udaljenom serveru sa `--context` ili `--base-url`, oni se zaustavljaju, ne mijenjaju ništa i ispisuju naredbu koju će koristiti umjesto toga. Kada dolazi samo iz aktivnog konteksta ili iz okruženja, `keys add`, `keys list`, `keys remove` i `providers rotate` se također zaustavljaju; ostali deluju na vašu mašinu i tako kažu.

`keys add`, `keys list`, `keys remove`, `providers rotate` i `combo` komande se okreću bazi podataka vašeg stroja samo kada je cilj vlastiti server vašeg stroja i taj server je isključen. Tri `keys` komande to rade i kada taj server nema rutu koja im je potrebna. Vlastiti server vašeg uređaja znači povratnu adresu na `PORT` (podrazumevano `20128`), `DASHBOARD_PORT` ili `API_PORT`. Bilo koji drugi port za povratnu petlju može biti tunel do udaljenog servera, tako da se računa kao jedan. Tunel na jednom od vlastitih portova vaše mašine ne može se razlikovati: zatvorite ga prije nego što pokrenete ove komande.

Ako promijenite `PORT` nakon spremanja konteksta, `default` kontekst zadržava stari port i također se računa kao udaljeni server. Sačuvajte kontekst s novim portom i prebacite se na njega:

```bash
omniroute contexts add local --url http://localhost:3000
omniroute contexts use local
```

---

## Povezivanje Antigravity na udaljenoj instalaciji

Antigravity koristi Googleov `firstparty/nativeapp` ekran za saglasnost. Google izdaje autorizacioni kod samo kada je **loopback preusmjeravanje** (`http://127.0.0.1:<port>/callback`) **dostupno iz pretraživača koji odobrava prijavu**. Na udaljenoj VPS instalaciji, ta povratna petlja (loopback) se nalazi na serveru, a ne na vašem računaru, tako da se ekran za saglasnost **zaledi zauvijek i nikada ne izda kod** — uobičajena rezervna opcija "zalijepi URL povratnog poziva" (paste the callback URL) nema šta da zalijepi. (Ovo je ograničenje na strani Googlea: isto zaleđivanje se dešava u bilo kojem proksiju koji koristi ugrađeni Antigravity desktop klijent, ne samo u OmniRoute-u.)

Kontrolna tabla ovo detektuje prije nego što se zaglavite: otvaranje **Providers → Antigravity → Connect** sa adrese koja nije localhost zamjenjuje generičko obavještenje "kopiraj URL povratnog poziva" sa dva rješenja ispod, od kojih svako već ima popunjen vaš host i port. (LAN adresa se računa — `192.168.x.x` nije localhost što se tiče ovog povratnog poziva.)

Postoje dva podržana načina za povezivanje Antigravity-ja na udaljeni OmniRoute.

### Opcija A — lokalni pomoćnik za prijavu (preporučeno)

Pokrenite OAuth na **svom računaru**, gdje je `127.0.0.1` dostupan. Pomoćnik direktno komunicira sa Googleom, tako da se saglasnost završava tamo gdje verzija na kontrolnoj tabli ne može.

**Ako ste već povezani** (`omniroute connect <host>`), nema šta da se kopira — pomoćnik isporučuje akreditive toj instalaciji umjesto vas:

```bash
# Na vašem LOKALNOM računaru (potreban Node.js + pretraživač):
omniroute connect 192.168.0.15        # jednom — kreira kontekst token sa administratorskim ovlaštenjima
npx omniroute login antigravity
#   ↳ otvara Google saglasnost, hvata povratni poziv na lokalnom loopback portu,
#     razmjenjuje ga i POST-uje akreditive aktivnom kontekstu:
#
#   Antigravity povezan na http://192.168.0.15:20128 (konekcija abc123).
#   Ništa za lijepljenje — možete zatvoriti ovaj terminal.
```

Push (slanje) se dešava automatski kad god aktivni kontekst pokazuje na drugu mašinu. Forsirajte ga na bilo koji način sa `--push` / `--no-push`, ili ciljajte određeni kontekst sa `--context <name>`.

Ako vaš računar ne može pristupiti VPS-u (firewall, nema SSH, izolovan radni sto), pomoćnik i dalje radi — njemu je samo _potreban_ Google. Koristite `--no-push`, ili jednostavno pustite da push ne uspije: on se vraća na ispisivanje blob-a umjesto da odbaci autorizaciju koju ste već završili.

```bash
npx omniroute login antigravity --no-push
#   omniroute-cred-v1.eyJ2IjoxLCJ...
```

Zatim, na **udaljenoj** kontrolnoj tabli: **Providers → Antigravity → Connect**, i zalijepite `omniroute-cred-v1.…` blob u polje **Step 2** (prihvata ili URL povratnog poziva ili blob akreditiva). OmniRoute ga dekodira, pokreće Cloud Code onboarding na strani servera i trajno čuva konekciju.

> Blob sadrži refresh token — tretirajte ga kao lozinku. Na putanji push-a, on se šalje jednom preko autentifikovane konekcije vašeg konteksta; na putanji lijepljenja, preko konekcije vaše kontrolne table. U svakom slučaju, on se čuva šifrovano u stanju mirovanja (at rest), a uspješan push ga nikada ne ispisuje u vašem terminalu.

Flagovi: `--no-browser` (ispisuje URL umjesto automatskog otvaranja), `--port <n>` (fiksira loopback port), `--timeout <ms>`, `--push` / `--no-push` (nadjačava automatsku isporuku), `--context <name>` (cilja određeni kontekst).

### Opcija B — SSH local-forward tunel

Ako imate SSH pristup VPS-u, proslijedite port kontrolne table tako da se loopback povratni poziv razriješi nazad na server kroz tunel:

```bash
# Na vašem LOKALNOM računaru:
ssh -L 20128:127.0.0.1:20128 user@your-vps
# zatim otvorite http://localhost:20128 u vašem LOKALNOM pretraživaču i povežite Antigravity
# normalno — 127.0.0.1:20128/callback preusmjeravanje sada stiže do VPS-a putem SSH-a.
```

Budući da pristupate kontrolnoj tabli kao `localhost:20128`, Google saglasnost se završava i povratni poziv se isporučuje serveru kroz isti tunel — blob nije potreban. Držite tunel otvorenim dok se konekcija ne prikaže kao aktivna.

Za razliku od provajdera sa fiksnom povratnom petljom (fixed-loopback) ispod, **jedno prosljeđivanje je ovdje dovoljno**: Antigravity povratni poziv ide preko samog porta kontrolne table, tako da ne postoji drugi port specifičan za provajdera koji treba tunelirati.

> Potpuno headless alternativa (bez pomoćnika, bez tunela) je konfigurisanje **vlastitih** Google OAuth web akreditiva + javnog baznog URL-a; pogledajte environment varijable OAuth-a provajdera. Dvije opcije iznad ne zahtijevaju dodatno Google podešavanje.

---

## Povezivanje Codex / Grok na udaljenoj instalaciji (provajderi s fiksnom petljom)

Codex, xAI (`xai-oauth`) i Grok CLI (`grok-cli`) registruju a** fiksno** loopback `redirect_uri` sa njihovom uzvodnom OAuth aplikacijom. OmniRoute to ne može promijeniti — provajder uvijek šalje pretraživač nazad na istu tvrdo kodiranu adresu:

| Provajder   | Popravljen povratni poziv na koji provajder preusmjerava |
| ----------- | -------------------------------------------------------- |
| `codex`     | `http://localhost:1455/auth/callback`                    |
| `xai-oauth` | `http://127.0.0.1:56121/callback`                        |
| `grok-cli`  | `http://127.0.0.1:56122/callback`                        |

`localhost` tamo znači** mašina koja pokreće pretraživač** , dok OmniRoute-ov PKCE server za povratni poziv sluša** servera** loopback. Otvorite kontrolnu tablu na LAN adresi kao što je `http://192.168.0.15:20128` i ova dva se nikada ne sretnu: autorizacijski kod se isporučuje na `localhost:1455` vašeg laptopa, gdje ništa ne sluša, a provajder ne uspijeva prijaviti se bez pojave greške.

Kontrolna tabla detektuje ovo prije otvaranja iskačućeg prozora i prikazuje naredbu tunela umjesto da dopusti da prijava ne uspije tiho (#8046).

### Popravi — naprijed** oboje** luke

```bash
# On the machine running the BROWSER:
ssh -L 20128:127.0.0.1:20128 -L 1455:127.0.0.1:1455 <user>@192.168.0.15
# then browse to http://localhost:20128 and connect Codex from there
```

Potrebna su dva prosljeđivanja, a prosljeđivanje samo jednog i dalje ne uspijeva:

- **`20128`** (port na kontrolnoj tabli) čini origin true-localhost, što čini da OmniRoute uopšte pokreće PKCE callback server — LAN origin nikada ne doseže tu granu.
- **`1455`** (provajderov fiksni port za povratni poziv) je mesto na koje se pretraživač šalje nazad; mora proći tunelom do serverske petlje.

Zamijenite `1455` za `56121`/`56122` kada povezujete xAI ili Grok CLI i `20128` za vaš stvarni port na kontrolnoj tabli. Držite tunel otvoren dok se veza ne pokaže kao aktivna.

> **Nemate SSH pristup?** Codex i Grok CLI također prihvaćaju zalijepljeni token — the** Zalijepi API ključ** /** Uvoz auth.json** karticu u dijalogu za povezivanje. Ta staza nema povratni poziv, tako da radi iz bilo kojeg izvora. Codex dodatno prihvaća token golog pristupa ili `~/.codex/auth.json` blob sesije. Neproziran Codex lični token za pristup (`at-...`) ide u** Pristupni token** tab. Račun se provjerava prije nego što se token sačuva. Token ima ograničen vijek trajanja i treba ga rotirati, čak i kada izdavalac ne nudi istek. Brisanje lokalne veze ne opoziva uzvodni token. Opozovite ga na https://chatgpt.com/admin/access-tokens. Ovo je kompatibilnost sa službenim vjerodajnicama za pouzdanu privatnu implementaciju, a ne odobrenje. Stranica posvećena tokenu za pristup trenutno opisuje poslovne i poslovne radne prostore; generički Codex dokumenti za autentifikaciju i dalje opisuju Enterprise.

---

## Upravljanje tokenima

```bash
omniroute tokens create --name "laptop" --scope write [--expires 30]
#   ↳ ispisuje tajnu SAMO JEDNOM — odmah je kopirajte
omniroute tokens list                 # maskirano: id, naziv, opseg, prefiks, status, istek
omniroute tokens revoke <id|prefix>   # trenutni opoziv
omniroute tokens scopes               # objašnjava tri opsega
```

Naredbe `tokens` zahtijevaju vjerodajnicu **admin**. Tokenima možete upravljati i na kontrolnoj tabli pod **Settings → Access Tokens** (kreiranje, opoziv, kopiranje jednom). Token se nikada ne može izdati s većim privilegijama od onih koje ima njegov kreator. Token `admin` može izdati samo operater — sesija kontrolne table, lokalni CLI na samom serveru ili `omniroute connect` s lozinkom. Mašinske vjerodajnice (pristupni token `admin` ili API ključ s opsegom `manage`/`admin`) mogu izdavati samo tokene `write` i `read`; traženje `--scope admin` od njih vraća `403`. Isključivanje prijave ne otvara izdavanje: pristupni token bilo kojeg opsega je vjerodajnica koju prihvataju rute koje uvijek zahtijevaju autentifikaciju, pa anonimni poziv dobija `401` pri bilo kojem opsegu.

---

## Konfigurisanje CLI-ja za kodiranje iz udaljenog kataloga

`omniroute configure` čita živi katalog modela **aktivnog servera** i zapisuje konfiguraciju na **vaš** računar.

```bash
omniroute configure codex
#   Provajderi: glm, kmc, ollamacloud, opencode-go, …
#   Provajder: glm
#   ID modela: glm/glm-5.2
#   ✔ Zapisano ~/.codex/glm52.config.toml
#   Upotreba:  codex --profile glm52

# neinteraktivno
omniroute configure codex --provider glm --model glm/glm-5.2 --name glm52

# zadržite često korišteni model na vrhu interaktivnog izbornika
omniroute configure codex --provider glm --model glm/glm-5.2 --favorite --yes
```

Birač u lokalnoj datoteci `model-preferences.json` pohranjuje samo ID-jeve modela (nikada URL-ove ili vjerodajnice), unutar konteksta i cilja CLI-ja. Favoriti se prikazuju prije nedavnih izbora; pomoću `--unfavorite` uklonite odabrani model s liste tog konteksta/cilja.

Zapisani profil se na ključ za inferenciju poziva preko okolinske varijable (`OMNIROUTE_API_KEY`) — tajna se nikada ne zapisuje na disk. Za jednokratno osnovno podešavanje Codexa (blok `[model_providers.omniroute]`) pogledajte [CODEX-CLI-CONFIGURATION.md](./CODEX-CLI-CONFIGURATION.md).

### Pokretanje CLI-ja protiv udaljenog servera (bez zapisivanja konfiguracije)

`omniroute run <target>` također poštuje aktivni kontekst: udaljeni bazni URL i vjerodajnica konteksta ubacuju se samo u pokrenuti proces.

```bash
omniroute connect 192.168.0.15
omniroute run claude   --model openai/gpt-5.4          # Claude Code → udaljeno
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "hello"
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"

# Pregled tačno onoga što će se pokrenuti (samo NAZIVI env varijabli, nikada vrijednosti):
omniroute run codex --dry-run --json
```

Ciljevi: `claude`, `codex`, `aider`, `goose`, `opencode`, `qwen`, `gemini` (jedinstveni izvor: `bin/cli/cli-manifest.mjs`). Qwen i Gemini rade u privremenom izolovanom kućnom direktoriju koji se uklanja pri izlasku, pa pokretanje nikada ne dira niti curi u vašu ličnu konfiguraciju alata.

### Naredbe za podešavanje pojedinog CLI-ja

Svaki podržani CLI ima naredbu za podešavanje koja je svjesna udaljenog servera (sve poštuju aktivni kontekst ili `--remote <url> --api-key <key>`):

| CLI         | Naredba                    | Šta zapisuje                                                                                                                                                                          |
| ----------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex       | `omniroute setup-codex`    | profili `~/.codex/<name>.config.toml` (po modelu)                                                                                                                                     |
| Claude Code | `omniroute setup-claude`   | `~/.claude/profiles/<name>/settings.json` (po modelu)                                                                                                                                 |
| OpenCode    | `omniroute setup-opencode` | `~/.config/opencode/opencode.json` — provajder `omniroute` kompatibilan s openai sa svim modelima iz kataloga (pokrenite `opencode -m omniroute/<model>`)                             |
| Cline       | `omniroute setup-cline`    | `~/.cline/data/{globalState,secrets}.json` (CLI način) + ispisuje postavke proširenja VS Code za lijepljenje (kompatibilno s OpenAI, Base URL **bez** `/v1`)                          |
| Kilo Code   | `omniroute setup-kilo`     | `~/.local/share/kilo/auth.json` (CLI) + postavke VS Code `kilocode.*` — kompatibilno s OpenAI, Base URL **sa** `/v1`                                                                  |
| Continue    | `omniroute setup-continue` | `~/.continue/config.yaml` (VS Code/JetBrains + CLI `cn`) — `provider: openai`, `apiBase` **sa** `/v1`, ključ preko `${{ secrets.OMNIROUTE_API_KEY }}`                                 |
| Cursor      | `omniroute setup-cursor`   | ispisuje korake u aplikaciji (Settings → Models → Override OpenAI Base URL **sa** `/v1` + ključ + model). Konfiguracija Cursora je neprozirna SQLite — samo panel za chat             |
| Roo Code    | `omniroute setup-roo`      | zapisuje uvozni JSON za Roo (`~/.omniroute/roo-settings.json`), postavlja `roo-cline.autoImportSettingsPath` i ispisuje korake u UI-ju (kompatibilno s OpenAI, Base URL **sa** `/v1`) |
| Crush       | `omniroute setup-crush`    | `~/.config/crush/crush.json` — provajder `openai-compat`, `base_url` **sa** `/v1`, ključ preko `$OMNIROUTE_API_KEY`                                                                   |
| Zed         | `omniroute setup-zed`      | `~/.config/zed/settings.json` — `language_models.openai_compatible.omniroute`, `api_url` **sa** `/v1`, ključ Zed čita iz `$OMNIROUTE_API_KEY` (nikada se ne zapisuje)                 |
| Goose       | `omniroute setup-goose`    | `~/.config/goose/config.yaml` (`GOOSE_PROVIDER=openai` + `OPENAI_HOST` **bez** `/v1` + `GOOSE_MODEL`) + env recept                                                                    |
| Aider       | `omniroute setup-aider`    | `~/.aider.conf.yml` (`openai-api-base` **bez** `/v1` + `model: openai/<id>`) + env recept (`aider --message --yes`)                                                                   |
| Qwen Code   | `omniroute setup-qwen`     | `~/.qwen/settings.json` V4 unos `modelProviders.openai` + `OMNIROUTE_API_KEY` u `~/.qwen/.env`                                                                                        |

```bash
# OpenCode (provajder kompatibilan s openai, svi modeli iz kataloga, udaljeni VPS)
omniroute setup-opencode --remote http://192.168.0.15:20128 --api-key oma_live_xxx
omniroute setup-opencode --only glm,kimi        # zadrži samo odgovarajuće modele
opencode -m omniroute/glm/glm-5.2 "..."          # prvo izvezite OMNIROUTE_API_KEY
```

> OpenCode ima i bogatiju integraciju u obliku **dodatka**: `omniroute setup opencode` (sada svjestan udaljenog servera putem `--remote`) instalira `@omniroute/opencode-plugin`.
> `setup-opencode` je lakša alternativa kompatibilna s openai. Ključ API se referencira putem `{env:OMNIROUTE_API_KEY}` — nikada se ne zapisuje na disk.
>
> Na OpenCode v2 umjesto toga koristite `@omniroute/opencode-plugin-v2`: isti katalog, drugačiji ugovor učitavača. Kada je integracija povezana, čita ključ iz vlastitog skladišta vjerodajnica OpenCodea, pa udaljenom pristupniku ključ u `opencode.json` uopće nije potreban.

---

## Upravljanje kontekstima (prebacivanje između servera)

A** kontekstu** je sačuvani server (baseUrl + akreditiv + opseg). `omniroute connect` kreira jedan i čini ga aktivnim; od tada naredbe ciljaju na njega. Upravljajte i prelazite između njih pomoću `omniroute contexts`:

```bash
omniroute contexts list            # all contexts; the active one is marked ●
omniroute contexts current         # the active server, auth status, scope
```

```text
  | Name    | Base URL                  | Auth  | Scope | Description
● | vps     | http://100.67.86.91:20128 | token | admin | Remote OmniRoute (…)
  | default | http://localhost:20128    | ✗     |       |
```

**Promijenite servere** — naredbe prate aktivni kontekst, osim [onih koje ostaju na vašem računalu](#commands-that-stay-on-your-machine) :

```bash
omniroute contexts use vps         # → commands now go to the remote VPS
omniroute tokens list              #   (runs against the VPS)

omniroute contexts use default     # → back to localhost
omniroute tokens list              #   (runs against the local server)
```

**Dodajte kontekst ručno** (umjesto `connect`), pregledajte ili preimenujte:

```bash
omniroute contexts add staging --url https://staging.example.com:20128 \
  --access-token oma_live_xxxx --scope write --description "staging box"
omniroute contexts show staging    # full details for one context
omniroute contexts rename staging stg
```

**Uklonite kontekst** — traži potvrdu; proslijedite `--yes` da biste ga preskočili (potrebno za skripte/neinteraktivne ljuske, koje inače sigurno odbijaju):

```bash
omniroute contexts remove stg --yes
```

> `default` (localhost) se ne može ukloniti. Uklanjanje aktivnog konteksta vraća se na `default`. Savjet: uklanjanje konteksta samo ispušta** lokalni** sačuvana vjerodajnica — opoziva token na serveru pomoću `omniroute tokens revoke <id>` da zapravo ukine pristup.

**Izvoz / uvoz** kontekste (npr. da ih pomerate između mašina). Izvozi izostavljaju vjerodajnice prema zadanim postavkama, uključujući vjerodajnice pohranjene rezervnom datotekom. Eksplicitno koristite `--include-secrets` kada je potrebna prijenosna sigurnosna kopija s vjerodajnicama:

```bash
omniroute contexts export --out contexts.json     # redacted; default destination: stdout
omniroute contexts export --include-secrets --out private-contexts.json
omniroute contexts import contexts.json            # overwrite; --merge to keep existing
omniroute contexts migrate --yes                  # move legacy plaintext tokens to keychain
```

`--include-secrets` rješava reference privjesaka ključeva prije izvoza i ne uspijeva ako se ne može pročitati bilo koja referentna vjerodajnica. `--no-secrets` uvijek ima prednost. Datoteke za izvoz se pišu atomski u načinu `0600`. Tretirajte eksplicitni izvoz koji nosi tajnu kao tajni materijal. Na bezglavim sistemima bez upotrebljivog OS privjeska za ključeve, CLI se vraća na `config.json` sa modom `0600` i ispisuje jednokratno upozorenje; podrazumevani izvoz ostaje redigovan u ovom režimu.

---

## Brza provjera od kraja do kraja

Ciklus kopiraj-zalijepi za provjeru udaljenog podešavanja od nule — povežite se,
kreirajte token sa opsegom, usmjerite komandu, vratite se nazad i uklonite sve.
Zamijenite `192.168.0.15` sa hostom/IP adresom vašeg servera (Tailscale, LAN ili
javni `https://…` URL).

```bash
# 1. Povezivanje (lozinka → admin token, sačuvan kao kontekst koji postaje aktivan)
omniroute connect 192.168.0.15                 # ili: --key oma_live_xxxx  (bez lozinke)
omniroute contexts current                     # prikazuje udaljeni server + opseg

# 2. Korištenje — komande za upravljanje sada se izvršavaju na udaljenom serveru
omniroute tokens create --name laptop --scope read   # kreiraj uži token
omniroute tokens list                                 # maskirana lista, sa udaljenog servera

# 3. Prebacivanje nazad i naprijed
omniroute contexts use default                 # → lokalno
omniroute contexts use 192-168-0-15            # → ponovo udaljeno (naziv iz `contexts list`)

# 4. Uklanjanje. NAPOMENA: `contexts remove` samo briše LOKALNE akreditive —
#    NE opoziva token na serveru. Prvo opozovite na strani servera ako
#    želite zaista prekinuti pristup.
omniroute tokens revoke <id|prefix>            # prekida pristup na serveru
omniroute contexts remove 192-168-0-15 --yes   # ukloni lokalni kontekst (čak i ako je aktivan → vraća se na default), bez upita
```

> `--yes` čini `contexts remove` neinteraktivnim (potrebno u skriptama/CI; bez toga,
> neinteraktivna ljuska sigurno odbija umjesto da se zamrzne). Uklanjanje **aktivnog**
> konteksta automatski vraća na `default`.

---

## Sigurnosne napomene

- Token u čistom tekstu se prikazuje samo jednom; samo se SHA-256 hash trajno pohranjuje (isto kao i kod API ključeva).
- `omniroute connect` ponovo koristi mehanizam zaključavanja pri pokušaju brute-force napada na prijavu + revizijsko evidentiranje.
- Preferirajte HTTPS ili Tailnet za transport; goli host se po zadanom postavlja na `http://`
  radi praktičnosti LAN/Tailscale mreže — proslijedite puni `https://…` URL za TLS.
- Preferirana lokalna datoteka konteksta je `~/.omniroute/config.json` (`chmod 600`)
  koja sadrži samo `credentialRef`; sam token se pohranjuje u privjesak ključeva
  operativnog sistema (`keytar`) i nikada se ne ispisuje u zapisnicima. Headless
  instalacije bez funkcionalnog izvornog privjeska ključeva koriste istu `0600`
  datoteku kao eksplicitnu rezervnu opciju i jednom emituju upozorenje. Koristite
  `omniroute contexts migrate --yes` nakon instalacije pozadinskog sistema za
  privjesak ključeva.

---

## Krajnje tačke API-ja (referenca)

| Metoda | Ruta                  | Autentikacija                 | Opseg                         |
| ------ | --------------------- | ----------------------------- | ----------------------------- |
| POST   | `/api/cli/connect`    | lozinka; 2FA ako je uključena | — (javno, zaštićeno lozinkom) |
| GET    | `/api/cli/whoami`     | pristupni token               | read                          |
| GET    | `/api/cli/tokens`     | pristupni token               | admin                         |
| POST   | `/api/cli/tokens`     | pristupni token               | admin                         |
| DELETE | `/api/cli/tokens/:id` | pristupni token               | admin                         |

Pogledajte [openapi.yaml](../openapi.yaml) za potpune šeme.
