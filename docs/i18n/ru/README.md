# README (Русский)

🌐 **Languages:** 🇺🇸 [English](../../../README.md) · 🇪🇹 [am](../am/README.md) · 🇸🇦 [ar](../ar/README.md) · 🇦🇿 [az](../az/README.md) · 🇧🇬 [bg](../bg/README.md) · 🇧🇩 [bn](../bn/README.md) · 🇧🇦 [bs](../bs/README.md) · 🇨🇿 [cs](../cs/README.md) · 🇩🇰 [da](../da/README.md) · 🇩🇪 [de](../de/README.md) · 🇬🇷 [el](../el/README.md) · 🇪🇸 [es](../es/README.md) · 🇪🇪 [et](../et/README.md) · 🇮🇷 [fa](../fa/README.md) · 🇫🇮 [fi](../fi/README.md) · 🇫🇷 [fr](../fr/README.md) · 🇮🇪 [ga](../ga/README.md) · 🇮🇳 [gu](../gu/README.md) · 🇳🇬 [ha](../ha/README.md) · 🇮🇱 [he](../he/README.md) · 🇮🇳 [hi](../hi/README.md) · 🇭🇷 [hr](../hr/README.md) · 🇭🇺 [hu](../hu/README.md) · 🇦🇲 [hy](../hy/README.md) · 🇮🇩 [id](../id/README.md) · 🇳🇬 [ig](../ig/README.md) · 🇮🇹 [it](../it/README.md) · 🇯🇵 [ja](../ja/README.md) · 🇬🇪 [ka](../ka/README.md) · 🇰🇭 [km](../km/README.md) · 🇮🇳 [kn](../kn/README.md) · 🇰🇷 [ko](../ko/README.md) · 🇱🇹 [lt](../lt/README.md) · 🇱🇻 [lv](../lv/README.md) · 🇮🇳 [ml](../ml/README.md) · 🇮🇳 [mr](../mr/README.md) · 🇲🇾 [ms](../ms/README.md) · 🇲🇹 [mt](../mt/README.md) · 🇲🇲 [my](../my/README.md) · 🇳🇵 [ne](../ne/README.md) · 🇳🇱 [nl](../nl/README.md) · 🇳🇴 [no](../no/README.md) · 🇮🇳 [or](../or/README.md) · 🇮🇳 [pa](../pa/README.md) · 🇵🇭 [phi](../phi/README.md) · 🇵🇱 [pl](../pl/README.md) · 🇵🇹 [pt](../pt/README.md) · 🇧🇷 [pt-BR](../pt-BR/README.md) · 🇷🇴 [ro](../ro/README.md) · 🇱🇰 [si](../si/README.md) · 🇸🇰 [sk](../sk/README.md) · 🇸🇮 [sl](../sl/README.md) · 🇷🇸 [sr](../sr/README.md) · 🇸🇪 [sv](../sv/README.md) · 🇰🇪 [sw](../sw/README.md) · 🇮🇳 [ta](../ta/README.md) · 🇮🇳 [te](../te/README.md) · 🇹🇭 [th](../th/README.md) · 🇹🇷 [tr](../tr/README.md) · 🇺🇦 [uk-UA](../uk-UA/README.md) · 🇵🇰 [ur](../ur/README.md) · 🇺🇿 [uz](../uz/README.md) · 🇻🇳 [vi](../vi/README.md) · 🇳🇬 [yo](../yo/README.md) · 🇨🇳 [zh-CN](../zh-CN/README.md) · 🇹🇼 [zh-TW](../zh-TW/README.md)

---

<div align="center">

<a id="omniroute--the-free-ai-gateway"></a>

# OmniRoute — бесплатный шлюз ИИ

**Создано [Diego Souza](https://github.com/diegosouzapw)**

<img src="../../diagrams/readme-hero.svg" width="100%" alt="OmniRoute — Никогда не прекращайте программировать. Каждый инструмент ИИ → 541 провайдер — 140+ с бесплатным предложением — через одну конечную точку. Claude Code, Codex, Cursor, Cline, Copilot и Antigravity в БЕСПЛАТНЫЕ Claude / GPT / Gemini с автоматическим переключением. Комбинированное сжатие RTK + Caveman экономит 15–95% токенов (в среднем ~89%) — лимиты больше не станут проблемой. 541 провайдер ИИ · 140+ с бесплатным предложением · 22 стратегии маршрутизации · $0 для начала. ~11.8B бесплатных токенов в месяц по всем строкам каталога, включая завершённые предложения"/>

<br/>

**~11.8B\* бесплатных токенов в месяц. 541 провайдер, 78 с бесплатным доступом. 311 уникальных бесплатных моделей.**

OmniRoute объединяет бесплатные тарифы десятков провайдеров ИИ за единой API `/v1`, а также ваши платные ключи и любые пользовательские OpenAI-совместимые или Anthropic конечные точки. Для каждого запроса выбирается маршрут, а при достижении лимита одним провайдером выполняется переход к следующему. Система отслеживает каждую квоту, чтобы вы знали, сколько осталось, а сжатие промптов позволяет дольше использовать каждую квоту. Всё это бесплатно и имеет открытый исходный код.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../screenshots/MainOmniRoute-dark.png">
  <img src="../../screenshots/MainOmniRoute.png" alt="Панель управления OmniRoute" width="820"/>
</picture>

<a href="https://youtu.be/rBZS48ftpuY" target="_blank">
  <img src="../../../public/images/omniroute-video.jpg" alt="Посмотреть видео OmniRoute" width="820"/>
</a>

[![версия npm](https://img.shields.io/npm/v/omniroute?logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![загрузки npm в месяц](https://img.shields.io/npm/dm/omniroute?label=npm%2Fmonth&logo=npm&color=e5ac82&labelColor=20211c)](https://www.npmjs.com/package/omniroute)
[![Docker Hub](https://img.shields.io/docker/v/cheaperinference/omniroute?label=Docker%20Hub&logo=docker&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![загрузки Docker](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c)](https://hub.docker.com/r/cheaperinference/omniroute)
[![последний выпуск](https://img.shields.io/github/v/release/cheaper-inference/OmniRoute?label=latest%20release&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases/latest)
[![загрузки ресурсов выпуска](https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?style=flat&label=release%20asset%20downloads&logo=github&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute/releases)
[![Звёзды](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
[![Лицензия: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square&color=e5ac82&labelColor=20211c)](../../../LICENSE)

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="../../assets/badges/npm.svg" height="48" alt="Установить OmniRoute с помощью npm"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="../../assets/badges/docker.svg" height="48" alt="Запустить OmniRoute с помощью Docker"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/macos.svg" height="48" alt="Скачать OmniRoute для macOS"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/windows.svg" height="48" alt="Скачать OmniRoute для Windows"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases/latest"><img src="../../assets/badges/linux.svg" height="48" alt="Скачать OmniRoute для Linux"/></a>
</p>

<br/>

</div>

<a id="free-tokens"></a>
<div align="center">

## ~11.8B\* бесплатных токенов в месяц в бесплатных тарифах сторонних провайдеров

<img src="../../diagrams/free-tier-budget.svg" width="100%" alt="Карточка бюджета бесплатных тарифов OmniRoute. ~11.8B бесплатных токенов в месяц по всем строкам каталога, включая завершённые предложения; ~135M в месяц при подсчёте каждой общей квоты только один раз. До ~266M в первый месяц с учётом разовых бонусов за регистрацию. 34 пула с опубликованной квотой и 369 строк каталога со свободным доступом через одну конечную точку, каталог проверен 2026-12-16. На шкале показано происхождение реальной цифры: по одному сегменту на пул. Бонусы за регистрацию и бесплатные провайдеры без ограничения числа токенов указаны отдельно и никогда не включаются в эту сумму. Актуальные использованные и оставшиеся токены отображаются на /dashboard/free-tiers."/>

</div>

> **Всё здесь бесплатно. Для доступа к актуальному каталогу требуется поставить одну звезду GitHub. Другие каталоги взимают от US$ 19 в год до US$ 49 за пожизненный доступ к актуальным данным.**
> <br/>
> <br/> **Используйте собственные аккаунты провайдеров.** Это бесплатные тарифы сторонних провайдеров, а не выдаваемые OmniRoute токены. Зарегистрируйтесь, получите учётные данные там, где провайдер их запрашивает, и подключите доступные вам варианты. Каждый провайдер самостоятельно устанавливает лимиты, доступность и условия использования.
> Анимированный обзор актуальной страницы `/dashboard/free-tiers`. Как считается каждая цифра: **[docs/reference/FREE_TIERS.md#how-we-count](docs/reference/FREE_TIERS.md#how-we-count)**.
> <br/> <sub>Последняя проверка каталога выполнена 2026-12-16. Показатели меняются в обе стороны. Провайдер прекращает действие бесплатного тарифа — реальное число уменьшается. Появляется новый — оно растёт. Мы публикуем результаты расчёта каталога, а не округлённый в большую сторону оптимистичный сценарий.</sub>

<br/>

<a id="languages"></a>

<div align="center">
  <b>🌐 На 67 языках</b>
  <br/><br/>
  <a href="../../../README.md"><img src="../../assets/flags/us.svg" width="30" alt="Английский (en)" title="Английский (en)"></a>
  <a href="../pt-BR/README.md"><img src="../../assets/flags/br.svg" width="30" alt="Португальский — Бразилия (pt-BR)" title="Португальский — Бразилия (pt-BR)"></a>
  <a href="../pt/README.md"><img src="../../assets/flags/pt.svg" width="30" alt="Португальский (pt)" title="Португальский (pt)"></a>
  <a href="../es/README.md"><img src="../../assets/flags/es.svg" width="30" alt="Испанский (es)" title="Испанский (es)"></a>
  <a href="../fr/README.md"><img src="../../assets/flags/fr.svg" width="30" alt="Французский (fr)" title="Французский (fr)"></a>
  <a href="../it/README.md"><img src="../../assets/flags/it.svg" width="30" alt="Итальянский (it)" title="Итальянский (it)"></a>
  <a href="../de/README.md"><img src="../../assets/flags/de.svg" width="30" alt="Немецкий (de)" title="Немецкий (de)"></a>
  <a href="../nl/README.md"><img src="../../assets/flags/nl.svg" width="30" alt="Нидерландский (nl)" title="Нидерландский (nl)"></a>
  <a href="README.md"><img src="../../assets/flags/ru.svg" width="30" alt="Русский (ru)" title="Русский (ru)"></a>
  <a href="../uk-UA/README.md"><img src="../../assets/flags/ua.svg" width="30" alt="Украинский (uk-UA)" title="Украинский (uk-UA)"></a>
  <a href="../pl/README.md"><img src="../../assets/flags/pl.svg" width="30" alt="Польский (pl)" title="Польский (pl)"></a>
  <a href="../cs/README.md"><img src="../../assets/flags/cz.svg" width="30" alt="Чешский (cs)" title="Чешский (cs)"></a>
  <a href="../sk/README.md"><img src="../../assets/flags/sk.svg" width="30" alt="Словацкий (sk)" title="Словацкий (sk)"></a>
  <a href="../ro/README.md"><img src="../../assets/flags/ro.svg" width="30" alt="Румынский (ro)" title="Румынский (ro)"></a>
  <a href="../hu/README.md"><img src="../../assets/flags/hu.svg" width="30" alt="Венгерский (hu)" title="Венгерский (hu)"></a>
  <a href="../bg/README.md"><img src="../../assets/flags/bg.svg" width="30" alt="Болгарский (bg)" title="Болгарский (bg)"></a>
  <a href="../da/README.md"><img src="../../assets/flags/dk.svg" width="30" alt="Датский (da)" title="Датский (da)"></a>
  <a href="../fi/README.md"><img src="../../assets/flags/fi.svg" width="30" alt="Финский (fi)" title="Финский (fi)"></a>
  <a href="../no/README.md"><img src="../../assets/flags/no.svg" width="30" alt="Норвежский (no)" title="Норвежский (no)"></a>
  <a href="../sv/README.md"><img src="../../assets/flags/se.svg" width="30" alt="Шведский (sv)" title="Шведский (sv)"></a>
  <a href="../zh-CN/README.md"><img src="../../assets/flags/cn.svg" width="30" alt="Китайский — упрощённый (zh-CN)" title="Китайский — упрощённый (zh-CN)"></a>
  <a href="../zh-TW/README.md"><img src="../../assets/flags/tw.svg" width="30" alt="Китайский — традиционный (zh-TW)" title="Китайский — традиционный (zh-TW)"></a>
  <a href="../ja/README.md"><img src="../../assets/flags/jp.svg" width="30" alt="Японский (ja)" title="Японский (ja)"></a>
  <a href="../ko/README.md"><img src="../../assets/flags/kr.svg" width="30" alt="Корейский (ko)" title="Корейский (ko)"></a>
  <a href="../th/README.md"><img src="../../assets/flags/th.svg" width="30" alt="Тайский (th)" title="Тайский (th)"></a>
  <a href="../vi/README.md"><img src="../../assets/flags/vn.svg" width="30" alt="Вьетнамский (vi)" title="Вьетнамский (vi)"></a>
  <a href="../id/README.md"><img src="../../assets/flags/id.svg" width="30" alt="Индонезийский (id)" title="Индонезийский (id)"></a>
  <a href="../ms/README.md"><img src="../../assets/flags/my.svg" width="30" alt="Малайский (ms)" title="Малайский (ms)"></a>
  <a href="../phi/README.md"><img src="../../assets/flags/ph.svg" width="30" alt="Филиппинский (phi)" title="Филиппинский (phi)"></a>
  <a href="../hi/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Хинди (hi)" title="Хинди (hi)"></a>
  <a href="../gu/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Гуджарати (gu)" title="Гуджарати (gu)"></a>
  <a href="../mr/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Маратхи (mr)" title="Маратхи (mr)"></a>
  <a href="../ta/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Тамильский (ta)" title="Тамильский (ta)"></a>
  <a href="../te/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Телугу (te)" title="Телугу (te)"></a>
  <a href="../bn/README.md"><img src="../../assets/flags/bd.svg" width="30" alt="Бенгальский (bn)" title="Бенгальский (bn)"></a>
  <a href="../ur/README.md"><img src="../../assets/flags/pk.svg" width="30" alt="Урду (ur)" title="Урду (ur)"></a>
  <a href="../fa/README.md"><img src="../../assets/flags/ir.svg" width="30" alt="Персидский (fa)" title="Персидский (fa)"></a>
  <a href="../ar/README.md"><img src="../../assets/flags/sa.svg" width="30" alt="Арабский (ar)" title="Арабский (ar)"></a>
  <a href="../he/README.md"><img src="../../assets/flags/il.svg" width="30" alt="Иврит (he)" title="Иврит (he)"></a>
  <a href="../tr/README.md"><img src="../../assets/flags/tr.svg" width="30" alt="Турецкий (tr)" title="Турецкий (tr)"></a>
  <a href="../az/README.md"><img src="../../assets/flags/az.svg" width="30" alt="Азербайджанский (az)" title="Азербайджанский (az)"></a>
  <a href="../sw/README.md"><img src="../../assets/flags/tz.svg" width="30" alt="Суахили (sw)" title="Суахили (sw)"></a>
  <a href="../el/README.md"><img src="../../assets/flags/gr.svg" width="30" alt="Греческий (el)" title="Греческий (el)"></a>
  <a href="../hr/README.md"><img src="../../assets/flags/hr.svg" width="30" alt="Хорватский (hr)" title="Хорватский (hr)"></a>
  <a href="../sr/README.md"><img src="../../assets/flags/rs.svg" width="30" alt="Сербский (sr)" title="Сербский (sr)"></a>
  <a href="../lt/README.md"><img src="../../assets/flags/lt.svg" width="30" alt="Литовский (lt)" title="Литовский (lt)"></a>
  <a href="../et/README.md"><img src="../../assets/flags/ee.svg" width="30" alt="Эстонский (et)" title="Эстонский (et)"></a>
  <a href="../lv/README.md"><img src="../../assets/flags/lv.svg" width="30" alt="Латышский (lv)" title="Латышский (lv)"></a>
  <a href="../sl/README.md"><img src="../../assets/flags/si.svg" width="30" alt="Словенский (sl)" title="Словенский (sl)"></a>
  <a href="../mt/README.md"><img src="../../assets/flags/mt.svg" width="30" alt="Мальтийский (mt)" title="Мальтийский (mt)"></a>
  <a href="../ga/README.md"><img src="../../assets/flags/ie.svg" width="30" alt="Ирландский (ga)" title="Ирландский (ga)"></a>
  <a href="../kn/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Каннада (kn)" title="Каннада (kn)"></a>
  <a href="../ml/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Малаялам (ml)" title="Малаялам (ml)"></a>
  <a href="../or/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Одия (or)" title="Одия (or)"></a>
  <a href="../pa/README.md"><img src="../../assets/flags/in.svg" width="30" alt="Панджаби (pa)" title="Панджаби (pa)"></a>
  <a href="../ne/README.md"><img src="../../assets/flags/np.svg" width="30" alt="Непальский (ne)" title="Непальский (ne)"></a>
  <a href="../si/README.md"><img src="../../assets/flags/lk.svg" width="30" alt="Сингальский (si)" title="Сингальский (si)"></a>
  <a href="../my/README.md"><img src="../../assets/flags/mm.svg" width="30" alt="Бирманский (my)" title="Бирманский (my)"></a>
  <a href="../km/README.md"><img src="../../assets/flags/kh.svg" width="30" alt="Кхмерский (km)" title="Кхмерский (km)"></a>
  <a href="../ha/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Хауса (ha)" title="Хауса (ha)"></a>
  <a href="../yo/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Йоруба (yo)" title="Йоруба (yo)"></a>
  <a href="../ig/README.md"><img src="../../assets/flags/ng.svg" width="30" alt="Игбо (ig)" title="Игбо (ig)"></a>
  <a href="../am/README.md"><img src="../../assets/flags/et.svg" width="30" alt="Амхарский (am)" title="Амхарский (am)"></a>
  <a href="../uz/README.md"><img src="../../assets/flags/uz.svg" width="30" alt="Узбекский (uz)" title="Узбекский (uz)"></a>
  <a href="../ka/README.md"><img src="../../assets/flags/ge.svg" width="30" alt="Грузинский (ka)" title="Грузинский (ka)"></a>
  <a href="../hy/README.md"><img src="../../assets/flags/am.svg" width="30" alt="Армянский (hy)" title="Армянский (hy)"></a>
  <a href="../bs/README.md"><img src="../../assets/flags/ba.svg" width="30" alt="Боснийский (bs)" title="Боснийский (bs)"></a>
</div>

<br/>

<div align="center">

<a id="join-the-community"></a>

### Присоединяйтесь к сообществу

**👋 Подпишитесь на обновления от сопровождающего проекта — узнавайте о новых провайдерах, релизах и советах первыми:**

[![Подписаться на Diego в LinkedIn](https://img.shields.io/badge/Follow_Diego_on-LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.linkedin.com/in/diegosouzapw/)
[![Подписаться на @diegosouzapw в GitHub](https://img.shields.io/github/followers/diegosouzapw?style=for-the-badge&logo=github&logoColor=white&label=Follow%20on%20GitHub&color=e5ac82&labelColor=20211c)](https://github.com/diegosouzapw)

[![Discord](https://img.shields.io/badge/Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white&color=e5ac82&labelColor=20211c)](https://discord.gg/U47eFqAXCn)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&color=e5ac82&labelColor=20211c)](https://t.me/omnirouteOficial)
[![WhatsApp Global](https://img.shields.io/badge/WhatsApp_Global-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)
[![WhatsApp Brasil](https://img.shields.io/badge/WhatsApp_Brasil-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&color=e5ac82&labelColor=20211c)](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)
[![Сайт](https://img.shields.io/badge/Website-omniroute.online-blue?logo=google-chrome&logoColor=white&color=e5ac82&labelColor=20211c)](https://omniroute.online)

**Вопросы, советы по провайдерам, дорожная карта и поддержка → [Discord](https://discord.gg/U47eFqAXCn) · [Telegram](https://t.me/omnirouteOficial) · WhatsApp [🌍 Global](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4) / [🇧🇷 Brasil](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4) / [📢 Официальный канал](https://whatsapp.com/channel/0029VbDwC7A3wtb5PN6a5t2R) / [Портал](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)**

[![Звёзды](https://img.shields.io/github/stars/cheaper-inference/OmniRoute?style=flat&logo=github&logoColor=white&label=Stars&color=e5ac82&labelColor=20211c)](https://github.com/cheaper-inference/OmniRoute)
<a href="https://trendshift.io/repositories/23589" target="_blank"><img src="https://trendshift.io/api/badge/repositories/23589" alt="cheaper-inference%2FOmniRoute | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
[![Рейтинг истории звёзд](https://api.star-history.com/badge?repo=cheaper-inference/OmniRoute&theme=dark)](https://www.star-history.com/cheaper-inference/omniroute)
[![olud.ai](https://olud.ai/badge.php?tool=diegosouzapw-omniroute)](https://olud.ai/project/diegosouzapw-omniroute.html)
[![Рейтинг GitHub](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.globalRank&label=GitHub%20rank&logo=github&logoColor=white&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)
[![Шлюзы LLM с открытым исходным кодом](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fwww.omniroute.online%2Fdata%2Franking-badges.json&query=%24.values.nichePosition&label=Open-source%20LLM%20gateways&color=e5ac82&labelColor=20211c)](https://www.omniroute.online/community/#ranking)

<a href="https://www.omniroute.online/community/#ranking"><img src="https://www.omniroute.online/data/ranking-card.svg" width="100%" alt="Рейтинг OmniRoute по звёздам: пять ведущих шлюзов LLM с открытым исходным кодом по количеству звёзд на GitHub, среди которых назван только OmniRoute. Ежедневно обновляется через GitHub API."/></a>

</div>

<br/>

<a id="the-gateway-keeps-growing"></a>

## Шлюз продолжает расти

<img src="../../diagrams/readme-lts-rail.svg" width="100%" alt="График выпуска OmniRoute. Окно подготовки: v3.8.50–v3.8.53 (реестр, декомпозиция, безголовый режим) и v3.8.54 (инфраструктура выпуска, последний подготовительный релиз). Окно валидации, сначала исправления, при этом улучшения продолжают выходить: v3.8.55 — характеризационные тесты и граничные случаи, v3.8.56 — канареечный запуск и базовый уровень производительности, v3.8.57 — проверка безопасности и соответствия требованиям, v3.8.58 — репетиция выпуска 3.9.0, v3.8.59 — окончательная заморозка и решение GO/NO-GO. Затем v3.9.0 LTS: ветка stable/v3, а v4 открывается в develop. Версии v3.8.60 не существует."/>

<p align="center"><b><a href="../../../ROADMAP.md">Дорожная карта</a></b> · <a href="../../ops/RELEASE_STRATEGY.md">Стратегия выпуска</a> · <a href="../../ops/LTS_GO_NO_GO.md">Контрольный список LTS GO/NO-GO</a> · <a href="SECURITY.md#lts-support-window-v39x">Период поддержки LTS</a></p>

<br/>

<a id="first-run"></a>

<a id="install-connect-a-provider-then-route-through-one-endpoint"></a>

## Установите, подключите провайдера, затем маршрутизируйте через одну конечную точку

<img src="../../diagrams/works-zero-config.svg" width="100%" alt="Четыре шага для использования OmniRoute. Установите с помощью npm install -g omniroute, запустите omniroute, подключите провайдера и создайте API-ключ в панели управления, затем вызывайте http://localhost:20128/v1 с моделью auto."/>

```bash
# После подключения провайдера создайте ключ OmniRoute в разделе «Панель управления → Ключи API»:
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

<sub>`auto` требует подходящего маршрута. В новой установке может не быть подходящих целей без ключа, а провайдер без ключа может отклонять сторонние клиенты. Провайдеры, помеченные как `tos: avoid`, включая Kiro, по умолчанию исключаются из автоматической маршрутизации; подключение аккаунта не меняет эту настройку. Ознакомьтесь с [руководством по бесплатным тарифам](docs/getting-started/FREE-TIERS-GUIDE.md), прежде чем выбирать провайдера.</sub>

<sub>Скрипты быстрого старта, готовые для копирования и вставки, для **Python, Node.js, PHP и cURL**: [`examples/quickstart/`](../../../examples/quickstart/). Пошаговая версия: [Быстрый старт](#quick-start).</sub>

<br/>

<br/>

<a id="the-promise"></a>

# Обещание

<img src="../../diagrams/promise-pillars.svg" width="100%" alt="Обещание — одна конечная точка и 541 провайдер. Автоматический откат сохраняет маршрутизацию, пока доступна другая работоспособная цель. Шесть основ: отказоустойчивый откат для 541 провайдера · до 95% экономии токенов для подходящих рабочих нагрузок · от $0 для начала: 140+ провайдеров с бесплатным предложением и 59 провайдеров с регулярным/безключевым бесплатным доступом навсегда · 39 интеграций CLI/агентов через одну конфигурацию · совместимость с OpenAI, Claude, Gemini и Responses API по адресу /v1 · производственные средства управления, включая автоматические выключатели, скрытие TLS-отпечатка, MCP со 129 инструментами, A2A, память, защитные ограничения, оценки и более 65 000 статических объявлений тестов в более чем 9 500 отслеживаемых файлах тестов."/>

<br/>
<br/>

<a id="why-omniroute"></a>

# Почему OmniRoute?

<img src="../../diagrams/why-pain-fix.svg" width="100%" alt="Почему OmniRoute — перестаньте переключаться между 10 панелями управления, неработающими API-ключами и неожиданными счетами. Десять ежедневных проблем и решения: истекающая неиспользованная квота → максимальное использование подписок; ограничение частоты посреди написания кода → 4-уровневый автоматический откат (Подписка → API → Дешёвый → Бесплатный); инструменты расходуют токены на вывод → сжатие RTK + Caveman (15–95%); дорогие API → маршрутизация с оптимизацией стоимости, сначала проверяющая более низкие цены входных токенов; для каждого инструмента нужна отдельная настройка → одна конечная точка, одна панель управления; ИИ заблокирован → прокси на 3 уровня и скрытие TLS; неработающие ключи → 3-уровневая устойчивость (автоматические выключатели, охлаждение ключей, блокировка модели); команда использует одну подписку совместно → пулы ключей с квотами справедливого распределения; промпты проходят через чужое облако → локальный приоритет с ключами, зашифрованными с помощью AES-256-GCM; нет видимости расходов → оперативная аналитика (использование, квота, экономия, задержка p95)."/>

<div align="center">

<img src="../../diagrams/tier-cascade.svg" width="100%" alt="Поток запросов OmniRoute: ваша IDE или CLI (Claude Code, Cursor, Cline…) вызывает одну локальную конечную точку (http://localhost:20128/v1); интеллектуальный маршрутизатор OmniRoute (сжатие RTK + Caveman, 22 стратегии маршрутизации, автоматические выключатели, скрытие TLS, MCP, A2A, защитные механизмы) может выполнять откат между 4 уровнями провайдеров, пока остаётся доступная подходящая работоспособная цель — уровень 1: Подписка, уровень 2: API-ключ, уровень 3: Дешёвый и уровень 4: Бесплатный."/>

</div>

<br/>

## Доступно

Каждый раздел этого README сгруппирован по задачам, которые вы хотите выполнить.

| Цель                          | Разделы                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Начало**                    | [Установить, подключиться к провайдеру, затем маршрутизировать через одну конечную точку](#install-connect-a-provider-then-route-through-one-endpoint) · [Быстрый старт](#quick-start) · [Другие способы установки](#more-install-methods--docker-source-pnpm-arch) · [Бюджет бесплатных токенов](#free-tokens) · [Языки](#languages)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Понять**                    | [Обещание](#the-promise) · [Почему OmniRoute?](#why-omniroute) · [Что отличает OmniRoute](#what-sets-omniroute-apart) · [Шлюз продолжает развиваться](#the-gateway-keeps-growing) · [Что нового](#whats-new)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Маршрутизация**             | [Комбинации](#combos-the-flagship) · [`auto` без настройки](#zero-config-just-use-auto) · [22 стратегии маршрутизации](#routing-strategies) · [Встроенная отказоустойчивость](#resilience-is-built-in-3-independent-layers) · [OmniRoute Radar](#omniroute-radar)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Провайдеры и инструменты**  | [Провайдеры ИИ](#ai-providers) · [Все основные лаборатории](#every-major-lab--through-one-endpoint) · [Бесплатно каждый день или месяц](#free-every-day-or-month) · [Пробные периоды и бонусы за регистрацию](#trial-and-signup-credits) · [Совместимые CLI и агенты для программирования](#compatible-clis--coding-agents)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Запустить**                 | [Где работает OmniRoute](#where-omniroute-runs) · [OmniCopilot для VS Code](#omnicopilot-omniroute-inside-vs-codes-native-copilot-chat) · [OmniRouteTray для macOS](#omniroutetray-omniroute-in-the-macos-menu-bar) · [Приватность и локальная работа](#private--local-first)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **CLI и протоколы**           | [Полный CLI, MCP и A2A](#full-cli-mcp-and-a2a) · [CLI](#a-real-cli-not-just-start) · [Удалённый режим](#remote-mode-the-cli-on-your-laptop-omniroute-on-a-server) · [Подключение агента](#connect-an-agent)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Экономия токенов**          | [Обзор сжатия](#save-1595-tokens--automatically) · [Как это работает](#how-it-works--pipeline-architecture--savings-math) · [Стек из 13 движков](#engine-stack) · [Стили вывода и управление для каждого запроса](#beyond-the-engines--output-styles-the-adaptive-dial--per-request-control)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Посмотреть**                | [OmniRoute в действии](#omniroute-in-action) · [Видеоинструкции](#video-guides)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Справочные материалы**      | [Технологический стек](#tech-stack) · [Документация](#documentation) · [Новые пользователи](#if-you-are-new-to-omniroute) · [Операторы](#if-you-are-deploying-or-operating-a-server) · [Документация по маршрутизации](#if-you-want-to-control-how-requests-are-routed) · [Расходы и квоты](#if-you-want-to-track-spend-and-quota) · [Руководства по провайдерам](#if-you-are-connecting-a-specific-provider) · [Токены и контекст](#if-you-want-to-save-tokens-or-add-context) · [Инструменты для программирования и CLI](#if-you-use-a-coding-tool-or-the-omniroute-cli) · [API](#if-you-are-building-against-the-api) · [Расширения и трафик](#if-you-want-to-extend-omniroute-or-watch-its-traffic) · [Прокси вышестоящего уровня](#if-you-route-upstream-traffic-through-proxies) · [Проверка безопасности](#if-you-are-reviewing-security) · [Код](#if-you-want-to-understand-the-code) · [Участие в разработке](#if-you-want-to-contribute) · [Примечания к ресурсам](#if-you-are-looking-for-asset-notes) |
| **Сообщество**                | [Сообщество и помощь](#community--help) · [Присоединиться к сообществу](#join-the-community) · [Основные участники](#top-contributors) · [По объединённым pull request](#external-contributors-by-merged-pull-requests) · [По коммитам, атрибутированным GitHub](#github-attributed-commits) · [Все участники](#1200-contributors) · [Как внести вклад](#how-to-contribute) · [Выпуск новой версии](#releasing-a-new-version) · [Звёзды](#stars) · [StarMapper](#starmapper)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Поддержка и благодарности** | [Поддержать OmniRoute](#support-omniroute) · [Спонсоры](#sponsors) · [Друзья открытого исходного кода](#supported-by-our-open-source-friends) · [Лицензия](#license)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Благодарности**             | [Обзор](#acknowledgments) · [Происхождение и шлюз](#lineage--gateway) · [Механизмы сжатия](#context--token-compression--engines) · [Компактные форматы и инструменты с учётом кода](#compact-formats-token-research--code-aware-tooling) · [Память и RAG](#memory--rag) · [Проверка трафика и MITM](#traffic-inspection-mitm--transparent-proxy) · [Данные о моделях, наблюдаемость и пользовательский интерфейс](#model-data-observability--ui) · [Безопасность](#security) · [Дополнительные инструменты](#complementary-tools)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

<br/>

<a id="combos-the-flagship"></a>

## Комбо: флагман

1. **Начните с `auto`.** Укажите модель в своём OpenAI-совместимом клиенте. OmniRoute создаёт виртуальное комбо из подключённых провайдеров и оценивает кандидатов в реальном времени.
2. **Сохраните комбо для большего контроля.** Выберите имя, список целевых моделей и стратегию, затем используйте это имя в качестве модели. Стратегия определяет, какая целевая модель будет использоваться первой и как будут перебираться остальные.

Комбо автоматически распределяет запросы между моделями. При исчерпании квоты, сбое провайдера или блокировке модели оно пытается использовать следующую подходящую и работоспособную целевую модель.

<a id="zero-config-just-use-auto"></a>

### Нулевая настройка: просто используйте `auto`

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer <your-omniroute-key>" \
  -H "Content-Type: application/json" \
  -d '{"model": "auto", "messages": [{"role": "user", "content": "Hello"}]}'
```

Варианты позволяют настроить веса. Маршрутизация по последнему успешному варианту продолжает использовать последнего успешно ответившего провайдера, пока он не выйдет из строя, после чего выполняется повторная оценка. `auto/fast` и `auto/cheap` выражают предпочтения, но не гарантируют использование самой быстрой или самой дешёвой модели.

| Model ID            | Поведение                                                                                                                                                                                                                                                                                                                                                   |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auto`              | Сбалансированные веса по умолчанию.                                                                                                                                                                                                                                                                                                                         |
| `auto/fast`         | Отдаёт предпочтение низкой задержке и работоспособности провайдера.                                                                                                                                                                                                                                                                                         |
| `auto/cheap`        | Отдаёт предпочтение более низким ценам в каталоге.                                                                                                                                                                                                                                                                                                          |
| `auto/coding`       | Веса с приоритетом качества для генерации кода.                                                                                                                                                                                                                                                                                                             |
| `auto/smart`        | Веса с приоритетом качества и 10% исследования (по умолчанию 5%).                                                                                                                                                                                                                                                                                           |
| `auto/lkgp`         | Явная маршрутизация по последнему успешному варианту с теми же весами, что и у `auto`.                                                                                                                                                                                                                                                                      |
| `auto/subscription` | Использует только доступную квоту тарифного плана, подтверждённую в реальном времени. Возвращает HTTP 503, если доступной квоты нет, и не допускает платный запасной вариант.                                                                                                                                                                               |
| `auto/thrifty`      | Тарифный план → без ключа → бесплатные → дешёвые → премиальные модели. Может обращаться к платным моделям и возвращаться к тарифному плану, когда квота и период ожидания это позволяют.                                                                                                                                                                    |
| `auto/offline`      | Отдаёт предпочтение доступному запасу квоты и лимита запросов. Запросы по-прежнему отправляются вашим провайдерам.                                                                                                                                                                                                                                          |
| `auto/chaos`        | По одной модели от каждого провайдера параллельно: до пяти по умолчанию или до десяти при соответствующей настройке. По одному исходящему вызову на модель. Возвращает ответ модели с наивысшим рейтингом или последний успешный ответ из панели, если лучшая модель завершилась ошибкой. Используйте `fusion`, чтобы синтезировать ответы с помощью судьи. |

Примеры категорий и дополнительных уровней включают `auto/coding:fast`, `auto/coding:free`, `auto/reasoning:pro` и `auto/vision`. Если ни один подключённый кандидат не подходит, запрос возвращает HTTP 503, а пул остаётся узким. [Руководство по Auto-Combo](./docs/routing/AUTO-COMBO.md) · [Маршрутизация с приоритетом подписки](./docs/routing/SUBSCRIPTION_LADDER.md)

<a id="routing-strategies"></a>

### Или создайте собственное: 22 стратегии маршрутизации

```bash
omniroute combo create my-pool --strategy fill-first \
  --models "provider-a/model-1,provider-b/model-2"
```

CLI поддерживает 15 из 22 стратегий. Панель управления и API комбо поддерживают все 22.

| Стратегия           | Поведение                                                                                                                                                                                                                                                           |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `auto`              | В реальном времени ранжировать кандидатов с помощью оценщика Auto-Combo по 16 факторам.                                                                                                                                                                             |
| `cache-optimized`   | Предпочитать аккаунт, который, вероятнее всего, содержит префикс запроса в кэше.                                                                                                                                                                                    |
| `context-optimized` | Сначала пробовать самое большое известное контекстное окно.                                                                                                                                                                                                         |
| `context-relay`     | Сохранять ваш порядок и передавать краткое содержание разговора при переключении аккаунтов.                                                                                                                                                                         |
| `cost-optimized`    | Сортировать по цене входных токенов в каталоге, помещая неизвестные значения в конец. Итоговая стоимость запроса может отличаться.                                                                                                                                  |
| `expiry-first`      | Расходовать квоту, которая, вероятно, скоро истечёт: сначала выбирать наибольший остаток в расчёте на час до сброса.                                                                                                                                                |
| `fill-first`        | Оставаться на первой доступной цели, пока её ресурсы не закончатся или она не даст сбой, затем переходить к следующей.                                                                                                                                              |
| `fusion`            | Параллельно отправлять запросы группе целей и поручать судье синтезировать единый ответ.                                                                                                                                                                            |
| `headroom`          | Выбирать наибольшую доступную ёмкость в рамках пятичасовых и недельных окон.                                                                                                                                                                                        |
| `jev`               | TypeSafe Jev выбирает, какие элементы из вашего ранжированного списка будут запущены. Включите `COMBO_JEV_STRATEGY_ENABLED`, чтобы отправлять выдержку с каждым запросом и использовать платные вызовы TypeSafe. Если стратегия выключена, применяется ваш порядок. |
| `least-used`        | Выбирать цель с наименьшим числом зарегистрированных запросов в этой комбинации.                                                                                                                                                                                    |
| `lkgp`              | Сначала пробовать последнего успешно использованного провайдера, в противном случае сохранять ваш порядок.                                                                                                                                                          |
| `p2c`               | Выбирать две цели и отдавать предпочтение одной из них по показателям успешности и задержки.                                                                                                                                                                        |
| `pipeline`          | Передавать результат каждого шага следующей цели по очереди и возвращать только итоговый ответ.                                                                                                                                                                     |
| `priority`          | Пробовать цели в заданном вами порядке. Привязка сессии сохраняет этот порядок.                                                                                                                                                                                     |
| `quota-weighted`    | Пропускать аккаунты с исчерпанной квотой и выбирать цели с учётом оставшейся квоты и нагрузки выполняющихся запросов.                                                                                                                                               |
| `random`            | Перемешивать порядок для каждого запроса. Первая цель может повторяться.                                                                                                                                                                                            |
| `reset-aware`       | Оценивать оставшуюся квоту и время до сброса в рамках сессии и недельных окон.                                                                                                                                                                                      |
| `reset-window`      | Пробовать аккаунт, окно квоты которого сбросится раньше всего.                                                                                                                                                                                                      |
| `round-robin`       | Перебирать цели по очереди, по умолчанию выполняя три успешных запроса для каждой цели.                                                                                                                                                                             |
| `strict-random`     | Выбирать цели из перемешанной колоды так, чтобы каждая цель побыла первой один раз до повторения.                                                                                                                                                                   |
| `weighted`          | Выбирать первую цель с учётом весов, а остальные оставлять в качестве запасных. Распределение является статистическим. Для строгого чередования используйте `round-robin`.                                                                                          |

Стратегии квот используют актуальные данные, если провайдеры их предоставляют, включая пятичасовые и недельные окна подписки. `fusion` и `pipeline` выполняют несколько вызовов вышестоящих сервисов для каждого запроса.

Оценщик по 16 факторам использует квоту, состояние, стоимость, задержку, соответствие задаче, стабильность, приоритет уровня, соответствие уровню, соответствие специфике, соответствие контексту, соответствие кэшу, доступность сессии, соответствие окну сброса, плотность соединений, качество и надёжность. Веса зависят от профиля. Соответствие кэшу, соответствие окну сброса и надёжность по умолчанию имеют нулевой вес. [Факторы оценки](./docs/routing/AUTO-COMBO.md#how-it-works-persisted-auto-combos)

<img src="../../diagrams/strategies-grid.svg" width="100%" alt="Анимированная сетка, показывающая, как все 22 общедоступные стратегии маршрутизации комбинаций OmniRoute выбирают, упорядочивают или объединяют цели."/>

В сохранённом комбо с `strategy: "auto"` параметр `config.routerStrategy` выбирает `rules`, `score`, `cost` (`eco`), `latency` (`fast`), `sla-aware` (`sla`), `lkgp`, `nadir` или `decision`. [Стратегии автоматической маршрутизации](./docs/routing/AUTO-COMBO.md#auto-router-strategies)

<img src="../../diagrams/auto-router-strategies.svg" width="100%" alt="Восемь стратегий автоматической маршрутизации с примерами выбора и сгруппированными псевдонимами. Стратегии nadir и decision переключаются на rules, если их механизмы принятия решений недоступны."/>

<a id="resilience-is-built-in-3-independent-layers"></a>

### Отказоустойчивость встроена: 3 независимых уровня

Сбои обрабатываются на трёх уровнях, поэтому одна неисправная модель не выводит из строя её аккаунт, а один неисправный аккаунт — её провайдера.

<img src="../../diagrams/resilience-layers.svg" width="100%" alt="Отказоустойчивость OmniRoute: 3 независимых самовосстанавливающихся уровня, каждый для своего типа сбоя. Уровень 1 — автоматический выключатель провайдера (весь провайдер): срабатывает только при кодах 408/500/502/503/504, размыкается после 8 сбоев для OAuth-провайдеров или 12 для провайдеров с API-ключом, через 60 или 30 секунд переходит в состояние HALF-OPEN для пробного запроса, восстановление выполняется лениво; пока состояние OPEN, комбо перенаправляет запросы к следующему провайдеру. Уровень 2 — период ожидания для подключения (один ключ или аккаунт): базовое значение — 5 секунд для OAuth или 3 секунды для API-ключа, экспоненциальная задержка с защитой от лавины запросов, успешный запрос очищает состояние ошибки; одно подключение в периоде ожидания пропускается, пока соседние ключи продолжают обслуживать запросы. Уровень 3 — блокировка модели (одна модель): коды 429, 404 или отказы в доступе для конкретной модели блокируют только эту модель, но никогда не всё подключение. Терминальные состояния (заблокировано, истёк срок действия, кредиты исчерпаны) требуют вмешательства оператора; они не являются периодами ожидания."/>

#### Если весь провайдер недоступен

**Автоматический выключатель провайдера** размыкается после 8 сбоев (OAuth) или 12 сбоев (API-ключ) с кодом 408, 500, 502, 503 или 504. Комбо пропускает этого провайдера, пока его выключатель разомкнут. Через 60 или 30 секунд один пробный запрос определяет, можно ли замкнуть выключатель.

#### Если для одного ключа или аккаунта превышен лимит запросов

**Период ожидания для подключения** приостанавливает только это подключение, используя экспоненциальную задержку, начиная с 5 секунд (OAuth) или 3 секунд (API-ключ). Другие ключи того же провайдера продолжают обслуживать запросы.

#### Если одна модель отклонена

**Блокировка модели** блокирует только эту модель в данном подключении после кода 429, 404 или отказа в доступе для этой модели. Другие модели в том же подключении продолжают обслуживать запросы.

Заблокированные подключения, подключения с истёкшим сроком действия и подключения с исчерпанными кредитами находятся в терминальных состояниях, а не в периоде ожидания: необходимо исправить проблему вручную.

<sub>[Механизм Auto-Combo](docs/routing/AUTO-COMBO.md) · [Руководство по отказоустойчивости](docs/architecture/RESILIENCE_GUIDE.md)</sub>

<br/>

<a id="what-sets-omniroute-apart"></a>

## Чем OmniRoute отличается

<img src="../../diagrams/comparison-table.svg" width="100%" alt="Что отличает OmniRoute — актуальный срез возможностей по сравнению с 9router, OpenRouter, CLIProxyAPI и LiteLLM по 13 возможностям. OmniRoute: 541 провайдер, 140+ провайдеров с бесплатным предложением, 22 стратегии маршрутизации, сжатие токенов на 13 движках, встроенный MCP-сервер со 129 инструментами, протокол агентов A2A, постоянная память, защитные ограничения, облачные агенты, скрытие TLS-отпечатка, Desktop/Termux/PWA и 67 локалей интерфейса i18n. OmniRoute распространяется по лицензии MIT и может размещаться самостоятельно. Возможности и количество функций конкурентов могут измениться; см. связанную методологию."/>

<sub>📊 Полная методология и подробности по каждой функции в сравнении с 9router, OpenRouter, CLIProxyAPI и LiteLLM → [`docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)</sub>

<br/>

<div align="center">

<a id="supported-by-our-open-source-friends"></a>

## Поддержано нашими друзьями Open Source

</div>

<p align="center">
  <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
    <img src="../../../public/sponsors/kimi-k3-banner.png" width="100%" alt="Kimi K3 — открытый передовой интеллект · 2,8 трлн параметров · контекст на 1 млн токенов"/>
  </a>
</p>

> **Хотите присоединиться в качестве друга Open Source?** Это компании, которые поддерживают открытый исходный код и помогают OmniRoute развиваться — а мы публично рассказываем, на что расходуется каждый предоставленный ими токен. Свяжитесь с нами: [diegosouza.pw@outlook.com](mailto:diegosouza.pw@outlook.com)

<table>
  <tr>
    <td align="center" width="150">
      <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="../../../public/providers/kimi-logomark-dark.svg">
          <img src="../../../public/providers/kimi-logomark-light.svg" width="64" alt="Kimi (Moonshot AI)"/>
        </picture>
      </a>
      <br/><b>Kimi</b><br/><sub>Moonshot AI</sub><br/><br/>
      <img src="https://img.shields.io/badge/Founding_Friend-1783FF?style=flat-square" alt="Основополагающий друг Open Source"/>
    </td>
    <td>
      Благодарим <b>Kimi (Moonshot AI)</b>, нашего основополагающего друга Open Source, за поддержку этого проекта! Kimi — это лаборатория искусственного интеллекта, стоящая за семействами моделей K2 и K3 с открытыми весами. <b>Kimi K3</b> предоставляет контекстное окно на 1 млн токенов, нативное компьютерное зрение и программирование уровня передовых моделей по цене, составляющей лишь малую долю стоимости закрытых моделей, а также из коробки работает с Claude Code, Codex и всеми инструментами программирования, которые поддерживает OmniRoute.
      <br/><br/>
      <b>На что направлена поддержка Kimi:</b> Кредиты API Kimi обеспечивают конвейер релизов OmniRoute с проверкой ИИ — этап <i>проверки слияния на базе Kimi K3</i>, на котором проверяется каждый pull request перед выпуском, — а также повседневную разработку функций. Полноценная поддержка Kimi доступна в обоих вариантах: через прямой <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute">API Kimi</a> (<code>kimi-k3</code>) и через <a href="https://www.kimi.ai/code?aff=omniroute">тарифный план Kimi Code для программирования</a> (OAuth и API-ключ). OmniRoute также является первым бразильским проектом с открытым исходным кодом в программе поддержки Kimi. <a href="https://platform.kimi.ai?track_id=track-8197581fdd7d4139a0f562e4a03c3798&aff=omniroute"><b>Получите API-ключ Kimi с дополнительными 15% кредитов →</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="150">
      <a href="https://cheaperinference.com/?utm_source=omniroute">
        <img src="../../../public/providers/cli-generic.svg" width="64" alt="Cheaper Inference"/>
      </a>
      <br/><b>Cheaper Inference</b><br/><sub>cheaperinference.com</sub><br/><br/>
      <img src="https://img.shields.io/badge/Open_Source_Friend-31f889?style=flat-square&labelColor=04170d" alt="Друг Open Source"/>
    </td>
    <td>
      Благодарим <b>Cheaper Inference</b>, друга Open Source OmniRoute, за поддержку этого проекта! Cheaper Inference — это шлюз с ранжированием по стоимости, который перепродаёт доступ к 42 передовым моделям — Claude, GPT-5.x, Gemini, Kimi K3, GLM, DeepSeek, Grok и MiniMax — через одну совместимую с OpenAI конечную точку, направляя каждый запрос к самому дешёвому подходящему провайдеру и никогда не взимая плату выше указанной разработчиком модели цены.
      <br/><br/>
      <b>Полноценная поддержка в OmniRoute:</b> Chat Completions, нативная конечная точка <code>/v1/responses</code>, компьютерное зрение, вызов инструментов и 3 модели для генерации изображений (<code>grok-imagine</code>, <code>nano-banana-pro</code>, <code>nano-banana-2</code>, доступные как <code>cheaperinference/&lt;model&gt;</code>). <a href="https://cheaperinference.com/?utm_source=omniroute"><b>Получить API-ключ →</b></a>
    </td>
  </tr>
</table>

<sub>Ссылки с меткой <code>aff=omniroute</code> являются партнёрскими ссылками. Они финансируют проект без каких-либо дополнительных расходов для вас.</sub>

<br/>

<details open>
<summary><sub><b>🎟️ Партнёрские промокоды</b> — бесплатные купоны для регистрации от провайдеров, которые нас не спонсируют (нажмите, чтобы развернуть)</sub></summary>

<sub><i>Этот раздел предназначен только для реферальных и купонных кодов. Спонсорские партнёрства перечислены выше, в разделе <b>🤝 Поддержано нашими друзьями Open Source</b>. У OmniRoute нет спонсорских или партнёрских отношений с перечисленными здесь провайдерами — это общедоступные купоны, которыми может воспользоваться любой желающий.</i></sub>

<table>
  <tr>
    <td align="center" width="120">
      <a href="https://agentrouter.org/register?aff=70LM">
        <img src="../../../public/providers/cli-generic.svg" width="32" alt="AgentRouter"/>
      </a>
      <br/><sub><b>AgentRouter</b></sub><br/><sub>agentrouter.org</sub>
    </td>
    <td>
      <sub><b><a href="https://agentrouter.org/register?aff=70LM">AgentRouter</a></b> — реферальная ссылка (официальный сайт: <a href="https://agentrouter.org">agentrouter.org</a>) · <b>ежедневный кредит в размере $25 за вход</b>, а зарегистрировавшиеся по коду приглашения получают ещё $50 (проверено 2026-11-28; бесплатный сервер, ожидайте более высокой задержки — лучше всего подходит для тестирования, а не для промышленной эксплуатации). Полноценная поддержка в OmniRoute доступна начиная с <b>v3.8.50</b>: Chat Completions, совместимый с Anthropic формат обмена данными и совместимый с OpenAI путь. В его общедоступном списке моделей сейчас указаны <code>gpt-6.1-sol</code> и <code>gpt-5.6-sol</code>. <b><a href="https://agentrouter.org/register?aff=70LM">Зарегистрироваться →</a></b></sub>
      <br/><br/>
      <sub>⚠️ <i>Партнёрская ссылка — у OmniRoute нет спонсорских или партнёрских отношений с этим провайдером.</i></sub>
    </td>
  </tr>
</table>

<sub>Знаете другого провайдера с щедрым бесплатным купоном за регистрацию, который будет полезен пользователям OmniRoute? Создайте issue, и мы добавим его сюда.</sub>

</details>

<br/>

<a id="-support-omniroute"></a>
<a id="support"></a>

<a id="support-omniroute"></a>

## Поддержать OmniRoute

OmniRoute распространяется по лицензии MIT и развивается открыто. Если он экономит ваше время или деньги, вот способы помочь сохранить его независимость. Спонсорство никогда не влияет на маршрутизацию: оно обеспечивает видимость, а не более высокий рейтинг.

<table>
  <tr><th align="left">Способ</th><th align="left">Лучше всего подходит для</th><th align="left">Ссылка</th></tr>
  <tr><td nowrap><b>Поставить звезду репозиторию</b></td><td>Бесплатно и помогает повысить видимость</td><td><a href="https://github.com/cheaper-inference/OmniRoute">Поставить звезду OmniRoute</a></td></tr>
  <tr><td nowrap><b>GitHub Sponsors</b></td><td>Разовый или ежемесячный взнос. Для спонсорства с личных аккаунтов комиссия платформы не взимается</td><td><a href="https://github.com/sponsors/diegosouzapw">github.com/sponsors/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Ko-fi</b></td><td>Быстрый разовый взнос, донору не требуется регистрация</td><td><a href="https://ko-fi.com/diegosouzapw">ko-fi.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Buy Me a Coffee</b></td><td>Небольшой неформальный жест поддержки</td><td><a href="https://www.buymeacoffee.com/diegosouzapw">buymeacoffee.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Liberapay</b></td><td>Регулярные взносы через некоммерческую организацию</td><td><a href="https://liberapay.com/diegosouzapw">liberapay.com/diegosouzapw</a></td></tr>
  <tr><td nowrap><b>Open Collective</b><br/><sub>компании, счета</sub></td><td>Скоро будет открыт: коллектив ожидает одобрения фискального хоста и пока не принимает взносы</td><td><a href="https://opencollective.com/omniroute">opencollective.com/omniroute</a></td></tr>
  <tr><td nowrap><b>PIX</b> (Бразилия)</td><td>Мгновенно и без комиссии</td><td>Ключ и QR-код ниже</td></tr>
  <tr><td nowrap><b>Криптовалюта</b></td><td>BTC, ETH, USDT-TRC20, USDC-Solana (Monero скоро появится)</td><td>Адреса ниже</td></tr>
</table>

### Спонсорство от имени компании

Компании уже сегодня могут спонсировать проект через аккаунт организации GitHub с помощью GitHub Sponsors, который предлагает организациям оплату по счету. [Страница Open Collective](https://opencollective.com/omniroute) предназначена для компаний, которым нужны счета и публичная отчетность, но она откроется только после одобрения фискальным хостом. Налоговый режим будет зависеть от этого хоста и вашей страны. OmniRoute не обещает, что взнос подлежит вычету из налогооблагаемой базы.

### PIX (Бразилия)

<img src="../../assets/pix-qr.png" width="140" align="right" alt="QR-код OmniRoute для PIX"/>

Ключ (случайный): `5d865059-bc44-483a-962d-43ceb80126eb`

Pix: скопировать и вставить:

```
00020101021126580014br.gov.bcb.pix01365d865059-bc44-483a-962d-43ceb80126eb5204000053039865802BR5922OMNIROUTE CONTRIBUICAO6006BRASIL62070503***630475DD
```

<br clear="right"/>

### Криптовалюта

<table>
  <tr><th align="left">Монета</th><th align="left">Сеть</th><th align="left"><img width="2000" height="0" alt=""> Адрес</th></tr>
  <tr><td nowrap><b>BTC</b></td><td nowrap>Bitcoin (SegWit)</td><td><code>bc1qh00smz004sy85wyl28v77tenkt3ckl6eaep7fd</code></td></tr>
  <tr><td nowrap><b>ETH</b></td><td nowrap>Ethereum (ERC20)</td><td><code>0x64Cf6B68A6Ff34288e89172950a2d00102337a84</code></td></tr>
  <tr><td nowrap><b>USDT</b></td><td nowrap>Tron (TRC20)</td><td><code>TKAF41JpuQrHbKTnsQa9svJE2T192Hvsc2</code></td></tr>
  <tr><td nowrap><b>USDC</b></td><td nowrap>Solana</td><td><code>2emNNZzVVWQc3FQ2wk9M6qXUQmW8AKdjjL174fXR28Tu</code></td></tr>
  <tr><td nowrap><b>XMR</b></td><td nowrap>Monero</td><td>Адрес скоро появится</td></tr>
</table>

> [!IMPORTANT]
> Отправляйте каждую монету только по указанной сети. Перевод через неправильную сеть может привести к потере средств.

Нашли ошибку или хотите оставить отзыв? Откройте [обсуждение](https://github.com/cheaper-inference/OmniRoute/discussions).

<br/>

<p><strong>Примечания для разработчиков:</strong> Проект может создавать локальный файл <code>.env</code> во время npm install/postinstall для удобства разработчиков. Этот файл намеренно игнорируется через <code>.gitignore</code> и никогда не должен добавляться в репозиторий. Если он случайно был добавлен, замените все раскрытые секреты и удалите файл из истории. См. <a href="docs/DEVELOPER-ENVIRONMENT.md">docs/DEVELOPER-ENVIRONMENT.md</a> для получения рекомендаций по управлению локальными файлами окружения и секретами.</p>

## OmniRoute Radar

Radar поддерживает актуальность подписанного каталога бесплатных тарифов между выпусками. Живой каталог Radar и клуб предложений бесплатны. Взамен мы просим поставить звезду на GitHub. Синхронизация выполняется по желанию. После включения OmniRoute загружает подписанные каналы данных, а сервис каналов видит ваш IP-адрес. OmniRoute один раз отправляет ваш токен GitHub для проверки звезды, а затем при каждой синхронизации — пропуск с вашим идентификатором пользователя GitHub и логином. Голосование за продвижение отправляет случайный идентификатор установки. Radar никогда не получает промпты, ответы, трафик моделей, учетные данные провайдеров или конфигурацию провайдеров ([что получает Radar](docs/frameworks/RADAR.md#data-sync-is-a-separate-opt-in--the-privacy-promise)).

Приведённые выше цифры взяты из каталога, поставляемого с этим выпуском. В период между выпусками Radar может показывать более свежие данные. Новые бесплатные предложения и акции добавляются каждую неделю. Следите, как реальное число растёт в Radar.

**[Открыть страницу Radar →](https://radar.omniroute.online/)** · **[Как работает Radar →](docs/frameworks/RADAR.md)**

<br/>

<a id="whats-new"></a>

## Что нового

<a id="v3856"></a>

### v3.8.56 (2026-12-24)

Последний выпуск. [Примечания к выпуску](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.56).

- **Правила бюджета.** Устанавливайте лимиты расходов для каждого пользователя в группах API-ключей, используя общие пулы и персональные переопределения. Ничего не изменится, пока вы не создадите правило. [Правила бюджета](../../guides/BUDGET_RULES.md) · [PR #22334](https://github.com/cheaper-inference/OmniRoute/pull/22334)
- **Модели Claude 5.6.** Claude Opus 5.6 и Claude Sonnet 5.6 доступны в Anthropic, Claude Code, Amazon Bedrock и Vertex AI. Модели по умолчанию остаются прежними. [PR #23794](https://github.com/cheaper-inference/OmniRoute/pull/23794)
- **Постоянное рассуждение.** Включите режим Persistent для `/v1/responses` в app-server Codex и подключений по ключу API OpenAI, чтобы один запрос мог продолжать рассуждение до 24 часов. В этой версии используйте потоковую передачу. [PR #23118](https://github.com/cheaper-inference/OmniRoute/pull/23118)
- **Oh My Pi.** Настройте и запустите `omp` из CLI, а также выбирайте модель для каждой его роли на панели управления. [Интеграции CLI](docs/guides/CLI-INTEGRATIONS.md) · [PR #12816](https://github.com/cheaper-inference/OmniRoute/pull/12816)
- **Поиск и OCR.** Используйте API DeepSeek Search и Fetch либо отправляйте документы в OCR.space, LlamaParse, Datalab, Unstructured и Nutrient. [Студия инструментов поиска](docs/frameworks/SEARCH_TOOLS_STUDIO.md#deepseek-search-and-fetch) · [PR #22790](https://github.com/cheaper-inference/OmniRoute/pull/22790)
- **Речь и локальные модели.** Синтез речи добавляет Azure AI Speech, Vercel AI Gateway и локальный Ollama. Jan, KoboldCpp, GPT4All, SGLang и TabbyAPI добавляются в качестве локальных сред выполнения чата. [PR #18786](https://github.com/cheaper-inference/OmniRoute/pull/18786) · [PR #22465](https://github.com/cheaper-inference/OmniRoute/pull/22465)
- **Эксплуатация.** Вебхук указывает учетную запись, для которой произошла ошибка аутентификации. Когда серверу не хватает ресурсов, фоновые запросы отклоняются раньше интерактивных. [Вебхуки](docs/frameworks/WEBHOOKS.md#connectionauth_failed) · [PR #22647](https://github.com/cheaper-inference/OmniRoute/pull/22647)

<a id="v3855"></a>

### v3.8.55 (2026-12-06)

`omniroute launch` для инструментов разработки, ограничения стоимости и количества токенов для каждого API-ключа, необязательный вход с помощью ключа доступа, страница квот по выбору для владельцев ключей, расписания комбинированных конфигураций по времени и Radar, которому больше не нужен ключ сторонника. [Примечания к выпуску](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.55).

<a id="v3854"></a>

### v3.8.54 (2026-11-17)

Настройки учетной записи для автоматических комбинированных конфигураций, стратегии `expiry-first` и `jev`, комбинированные конфигурации по конечным точкам, повторно используемые политики API-ключей и вход через ChatGPT или Microsoft 365 Copilot. [Примечания к выпуску](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.54).

<a id="v3853"></a>

### v3.8.53 (2026-11-06)

Обновлённая панель управления, центры затрат команд, Entra ID для доступа к API, двухфакторный вход в панель управления и манифесты Kubernetes. [Примечания к выпуску](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.53).

<a id="v3852"></a>

### v3.8.52 (2026-10-19)

Безголовый режим, фильтры обнаружения моделей, закрепление моделей для отдельных ключей, маршрутизатор Nadir и сайдкар сжатия LLMLingua. [Примечания к выпуску](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.52).

<a id="v3851"></a>

### v3.8.51 (2026-09-30)

Маршрутизация с приоритетом подписки, стратегия `quota-weighted`, панель оркестрации, расширенная языковая поддержка и плагин OpenCode v2. [Примечания к выпуску](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.51).

<a id="v3850"></a>

### v3.8.50 (2026-08-26)

Modality Bridge, каталог Radar с добровольным подключением, делегирование флота OmniConductor и поддержка подключения настольного приложения к работающему серверу. [Примечания к выпуску](https://github.com/cheaper-inference/OmniRoute/releases/tag/v3.8.50).

Все изменения см. в [CHANGELOG.md](CHANGELOG.md), а запланированные работы — в [ROADMAP.md](../../../ROADMAP.md).

<br/>

<a id="compatible-clis--coding-agents"></a>

## Совместимые CLI и агенты для программирования

В каталоге дашборда перечислены **39 интеграций** (28 инструментов для программирования и 11 агентов). Манифест CLI также добавляет Gemini CLI, который запускается с помощью `omniroute run`, и четыре инструмента, которые он может только обнаружить. Из всех них **8** запускаются с помощью `omniroute run`, **12** можно настроить с помощью `omniroute configure`, а для **16** есть отдельная команда `setup-*`. Выберите подходящий вариант.

### Если вы хотите запускать инструмент одной командой

`omniroute run` запускает инструмент с URL и ключом OmniRoute в его окружении. Никакие данные не записываются на диск.

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/anthropics/claude-code"><img src="../../../public/providers/claude.svg" width="40" height="40" alt="Claude Code"/><br/><sub><b>Claude Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/openai/codex"><img src="../../../public/providers/codex.svg" width="40" height="40" alt="Codex CLI"/><br/><sub><b>Codex CLI</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/gemini.svg" width="40" height="40" alt="Gemini CLI"/><br/><sub><b>Gemini CLI</b></sub></td>
    <td align="center" width="96"><a href="https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qwen-color.svg" width="40" height="40" alt="Qwen Code"/><br/><sub><b>Qwen Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/anomalyco/opencode"><img src="../../assets/cli-icons/opencode-tile.svg" width="40" height="40" alt="OpenCode"/><br/><sub><b>OpenCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://aider.chat/docs/config/options.html"><img src="../../assets/cli-icons/aider-tile.svg" width="40" height="40" alt="Aider"/><br/><sub><b>Aider</b></sub></a></td>
    <td align="center" width="96"><a href="https://block.github.io/goose/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/goose.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/goose.svg" width="40" height="40" alt="Goose"/></picture><br/><sub><b>Goose</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/whycorporation/whycodes"><img src="../../assets/cli-icons/whycodes-tile.svg" width="40" height="40" alt="WhyCodes"/><br/><sub><b>WhyCodes</b></sub></a></td>
  </tr>
</table>

```bash
omniroute run claude   --model openai/gpt-5.4          # Claude Code
omniroute run codex    --model glm/glm-5.2             # Codex CLI
omniroute run aider    --model glm/glm-5.2 -- --message "reply OK"
omniroute run goose    --model glm/glm-5.2
omniroute run opencode --model glm/glm-5.2 -- run "reply OK"
omniroute run qwen     --model glm/glm-5.2 -- -p "reply OK"
omniroute run gemini   --model glm/glm-5.2 -- --skip-trust -p "reply OK"
omniroute run omp      --model gemini/gemini-3.7-flash -- -p "reply OK"
omniroute setup-whycodes && omniroute run whycodes --model glm/glm-5.2

# Или выберите провайдера и модель в интерактивном режиме и запишите собственную конфигурацию инструмента:
omniroute configure codex   # also: claude opencode qwen aider goose gemini whycodes cline continue kilo 5dive omp
```

Каждая команда учитывает активный удаленный контекст (`omniroute connect <host>`). `--dry-run` выводит точные переменные окружения и аргументы, не запуская ничего, а `--api-key-env NAME` не позволяет ключу попасть в историю оболочки. Qwen Code, Gemini CLI и Oh My Pi запускаются во временном домашнем каталоге, который удаляется при выходе. WhyCodes считывает поставщика только из `config.toml`, поэтому один раз выполните `setup-whycodes` перед `run whycodes`. → [Интеграции CLI](docs/guides/CLI-INTEGRATIONS.md)

### Если вы хотите, чтобы OmniRoute записал конфигурацию инструмента

`omniroute configure <tool>` позволяет выбрать провайдера и модель, а затем записывает собственный файл конфигурации инструмента. Все восемь целевых инструментов запуска поддерживают этот вариант, а также четыре инструмента ниже. Ещё для четырёх инструментов вместо этого предусмотрена отдельная команда `setup-*`.

<table>
  <tr>
    <td align="center" width="96"><a href="https://docs.cline.bot/"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/cline.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cline.svg" width="40" height="40" alt="Cline"/></picture><br/><sub><b>Cline</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.continue.dev/"><img src="../../../public/providers/continue.svg" width="40" height="40" alt="Continue"/><br/><sub><b>Continue</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Kilo-Org/kilocode"><img src="../../assets/cli-icons/kilo-tile.svg" width="40" height="40" alt="Kilo Code"/><br/><sub><b>Kilo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://5dive.ai"><img src="../../assets/cli-icons/5dive-tile.svg" width="40" height="40" alt="5dive"/><br/><sub><b>5dive</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.cursor.com/settings/models"><img src="../../../public/providers/cursor.svg" width="40" height="40" alt="Cursor"/><br/><sub><b>Cursor</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.roocode.com/"><img src="../../assets/cli-icons/roocode-themed.svg" width="40" height="40" alt="Roo Code"/><br/><sub><b>Roo Code</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/charmbracelet/crush"><img src="../../assets/cli-icons/crush-tile.svg" width="40" height="40" alt="Crush"/><br/><sub><b>Crush</b></sub></a></td>
    <td align="center" width="96"><a href="https://zed.dev/docs/ai/llm-providers#openai-api-compatible"><img src="../../../public/providers/zed-hosted.svg" width="40" height="40" alt="Zed"/><br/><sub><b>Zed</b></sub></a></td>
  </tr>
</table>

| <img width="2000" height="0" alt=""> Инструмент                                              | Команда                        | Что записывает                                 |
| -------------------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------------------- |
| [Claude Code](https://github.com/anthropics/claude-code)                                     | `omniroute configure claude`   | ~/.claude/settings.json                        |
| [Codex CLI](https://github.com/openai/codex)                                                 | `omniroute configure codex`    | ~/.codex/config.toml                           |
| Gemini CLI                                                                                   | `omniroute configure gemini`   | ~/.gemini/settings.json                        |
| [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/) | `omniroute configure qwen`     | ~/.qwen/settings.json                          |
| [OpenCode](https://github.com/anomalyco/opencode)                                            | `omniroute configure opencode` | ~/.config/opencode/opencode.json               |
| [Aider](https://aider.chat/docs/config/options.html)                                         | `omniroute configure aider`    | ~/.aider.conf.yml                              |
| [Goose](https://block.github.io/goose/)                                                      | `omniroute configure goose`    | ~/.config/goose/config.yaml                    |
| [WhyCodes](https://github.com/whycorporation/whycodes)                                       | `omniroute configure whycodes` | ~/.whycodes/config.toml                        |
| [Cline](https://docs.cline.bot/)                                                             | `omniroute configure cline`    | ~/.cline/data/globalState.json                 |
| [Continue](https://docs.continue.dev/)                                                       | `omniroute configure continue` | ~/.continue/config.yaml                        |
| [Kilo Code](https://github.com/Kilo-Org/kilocode)                                            | `omniroute configure kilo`     | ~/.local/share/kilo/auth.json                  |
| [5dive](https://5dive.ai)                                                                    | `omniroute configure 5dive`    | профиль аутентификации 5dive                   |
| [Cursor](https://docs.cursor.com/settings/models)                                            | `omniroute setup-cursor`       | Ничего; выводит инструкции по настройке Cursor |
| [Roo Code](https://docs.roocode.com/)                                                        | `omniroute setup-roo`          | JSON для импорта в Roo и указатель autoImport  |
| [Crush](https://github.com/charmbracelet/crush)                                              | `omniroute setup-crush`        | ~/.config/crush/crush.json                     |
| [Zed](https://zed.dev/docs/ai/llm-providers#openai-api-compatible)                           | `omniroute setup-zed`          | settings.json Zed                              |

### Если ваш инструмент принимает только базовый URL

Для этих записей каталога в панели управления есть руководство для каждого инструмента. Укажите совместимый с OpenAI или Anthropic базовый URL инструмента: `http://localhost:20128/v1`, и используйте ключ API OmniRoute. Три из них (Factory Droid, Cursor Agent CLI и Warp AI) поддерживают пользовательский базовый URL лишь частично.

<table>
  <tr>
    <td align="center" width="96"><a href="https://github.com/Hmbown/CodeWhale"><img src="../../assets/cli-icons/codewhale-tile.svg" width="40" height="40" alt="CodeWhale"/><br/><sub><b>CodeWhale</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/hunterbown/deepseek-tui"><img src="../../../public/providers/deepseek.svg" width="40" height="40" alt="DeepSeek TUI"/><br/><sub><b>DeepSeek TUI</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/factory.svg" width="40" height="40" alt="Factory Droid"/><br/><sub><b>Factory Droid</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/antinomyhq/forge"><img src="../../assets/cli-icons/forge-tile.svg" width="40" height="40" alt="ForgeCode"/><br/><sub><b>ForgeCode</b></sub></a></td>
    <td align="center" width="96"><a href="https://x.ai/cli"><img src="../../../public/providers/grok.svg" width="40" height="40" alt="Grok Build"/><br/><sub><b>Grok Build</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes Agent"/></picture><br/><sub><b>Hermes Agent</b></sub></td>
    <td align="center" width="96"><a href="https://github.com/1jehuang/jcode"><img src="../../assets/cli-icons/jcode-tile.svg" width="40" height="40" alt="jcode"/><br/><sub><b>jcode</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.letta.com"><img src="../../assets/cli-icons/letta-tile.svg" width="40" height="40" alt="Letta CLI"/><br/><sub><b>Letta CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/can1357/oh-my-pi"><img src="../../assets/cli-icons/omp-tile.svg" width="40" height="40" alt="Oh My Pi"/><br/><sub><b>Oh My Pi</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/openclaw.svg" width="40" height="40" alt="OpenClaw"/><br/><sub><b>OpenClaw</b></sub></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://github.com/badlogic/pi"><img src="../../assets/cli-icons/pi-tile.svg" width="40" height="40" alt="Pi"/><br/><sub><b>Pi</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/PrimeIntellect-ai/prime-agent"><img src="../../assets/cli-icons/prime-agent-tile.svg" width="40" height="40" alt="Prime Agent"/><br/><sub><b>Prime Agent</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/leonardcser/smelt"><img src="../../assets/cli-icons/smelt-tile.svg" width="40" height="40" alt="Smelt"/><br/><sub><b>Smelt</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/asheshgoplani/agent-deck"><img src="../../assets/cli-icons/agent-deck-tile.svg" width="40" height="40" alt="Agent Deck"/><br/><sub><b>Agent Deck</b></sub></a></td>
    <td align="center" width="96"><a href="https://code.visualstudio.com/docs/copilot/overview"><img src="../../../public/providers/copilot.svg" width="40" height="40" alt="GitHub Copilot"/><br/><sub><b>GitHub Copilot</b></sub></a></td>
  </tr>
  <tr>
    <td align="center" width="96"><a href="https://docs.cursor.com/advanced/api"><img src="../../../public/providers/cursor.svg" width="40" height="40" alt="Cursor Agent CLI"/><br/><sub><b>Cursor Agent CLI</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.openinterpreter.com/"><img src="../../assets/cli-icons/interpreter-tile.svg" width="40" height="40" alt="Open Interpreter"/><br/><sub><b>Open Interpreter</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Gitlawb/openclaude"><img src="../../assets/cli-icons/openclaude-tile.svg" width="40" height="40" alt="OpenClaude"/><br/><sub><b>OpenClaude</b></sub></a></td>
    <td align="center" width="96"><a href="https://docs.warp.dev/"><img src="../../assets/cli-icons/warp-tile.svg" width="40" height="40" alt="Warp AI"/><br/><sub><b>Warp AI</b></sub></a></td>
    <td align="center" width="96"><img src="../../../public/providers/cli-generic.svg" width="40" height="40" alt="Custom CLI"/><br/><sub><b>Custom CLI</b></sub></td>
  </tr>
</table>

```bash
export OPENAI_BASE_URL=http://localhost:20128/v1
export OPENAI_API_KEY=<your OmniRoute API key>
```

### Если в вашем инструменте нет настройки базового URL или он только обнаруживается

Эти инструменты не принимают пользовательский базовый URL. ZCode подключается через локальный сервер приложения, Antigravity и Kiro — через MITM-цели OmniRoute, а для Hermes есть только справочная запись (для настройки базового URL используйте Hermes Agent). Amp, Devin CLI, Qoder CLI и Windsurf обнаруживаются на вашем компьютере, но отсутствуют в каталоге.

<table>
  <tr>
    <td align="center" width="96"><a href="https://zcode.z.ai"><img src="../../../public/providers/zhipu.svg" width="40" height="40" alt="ZCode"/><br/><sub><b>ZCode</b></sub></a></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/nousresearch.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nousresearch.svg" width="40" height="40" alt="Hermes"/></picture><br/><sub><b>Hermes</b></sub></td>
    <td align="center" width="96"><img src="../../assets/cli-icons/antigravity-tile.svg" width="40" height="40" alt="Antigravity"/><br/><sub><b>Antigravity</b></sub></td>
    <td align="center" width="96"><img src="../../../public/providers/kiro.svg" width="40" height="40" alt="Kiro"/><br/><sub><b>Kiro</b></sub></td>
    <td align="center" width="96"><img src="../../assets/cli-icons/amp-tile.svg" width="40" height="40" alt="Amp"/><br/><sub><b>Amp</b></sub></td>
    <td align="center" width="96"><img src="../../assets/cli-icons/devin-tile.svg" width="40" height="40" alt="Devin CLI"/><br/><sub><b>Devin CLI</b></sub></td>
    <td align="center" width="96"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="40" height="40" alt="Qoder CLI"/></picture><br/><sub><b>Qoder CLI</b></sub></td>
    <td align="center" width="96"><img src="../../../public/providers/windsurf.svg" width="40" height="40" alt="Windsurf"/><br/><sub><b>Windsurf</b></sub></td>
  </tr>
</table>

### Также сообщалось о работоспособности

deyin.ai и Zoo Code отсутствуют в каталоге и манифесте CLI. Настройте их как универсальные клиенты, совместимые с OpenAI.

<table>
  <tr>
    <td align="center" width="96"><a href="https://deyin.ai"><img src="../../../public/deyin.svg" width="40" height="40" alt="deyin.ai"/><br/><sub><b>deyin.ai</b></sub></a></td>
    <td align="center" width="96"><a href="https://github.com/Zoo-Code-Org/Zoo-Code"><img src="../../assets/cli-icons/zoo-code-tile.svg" width="40" height="40" alt="Zoo Code"/><br/><sub><b>Zoo Code</b></sub></a></td>
  </tr>
</table>

<sub>Плитки с серым текстом обозначают инструменты, значки которых не хранятся в этом репозитории; это заполнители, а не логотипы проектов. Инструкции по настройке каждого инструмента → [`docs/reference/CLI-TOOLS.md`](docs/reference/CLI-TOOLS.md) · Пакеты OpenCode: [`@omniroute/opencode-plugin`](https://www.npmjs.com/package/@omniroute/opencode-plugin) (OpenCode v1, устанавливается с помощью `omniroute setup opencode`) и [`@omniroute/opencode-plugin-v2`](https://www.npmjs.com/package/@omniroute/opencode-plugin-v2) (OpenCode v2). Устаревший `@omniroute/opencode-provider` больше не поддерживается.</sub>

<a id="ai-providers"></a>

## 541 провайдера ИИ, 78 с бесплатным доступом

Каждое число относится к отдельному показателю. Ни одно из них не прибавляется к другому.

<img src="../../diagrams/provider-numbers.svg" width="100%" alt="Что считает каждое число. 541 зарегистрированный поставщик. Более 140 отмечены как предлагающие бесплатный доступ. 78 предоставляют бесплатный доступ: 75 с API-ключом, 1 без ключа, 2 через учетную запись инструмента и 0 через веб-чат. 369 строк каталога с бесплатным доступом, 311 различных бесплатных моделей, 40 регулярно работающих поставщиков или поставщиков без ключа и 34 пула с опубликованной квотой. Около 11,8 млрд бесплатных токенов в месяц с учетом каждой строки каталога, включая завершившиеся предложения; около 135 млн в месяц при подсчете каждой общей квоты один раз."/>

<sub>Каталог чатов: статические списки моделей от 255 провайдеров, 3 335 пар провайдер/модель, 1 614 уникальных исходных идентификаторов моделей.</sub>

<a id="every-major-lab--through-one-endpoint"></a>

### Все основные лаборатории — через одну конечную точку

<div align="center">

<table>
  <tr>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/openai.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/openai.svg" width="40" alt="OpenAI"/></picture><br/><sub>OpenAI</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/claude-color.svg" width="40" alt="Anthropic"/><br/><sub>Anthropic</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/gemini-color.svg" width="40" alt="Gemini"/><br/><sub>Gemini</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/grok.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/grok.svg" width="40" alt="xAI Grok"/></picture><br/><sub>xAI Grok</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/deepseek-color.svg" width="40" alt="DeepSeek"/><br/><sub>DeepSeek</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/mistral-color.svg" width="40" alt="Mistral"/><br/><sub>Mistral</sub><br/><sub>                           </sub></td>
  </tr>
  <tr>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qwen-color.svg" width="40" alt="Qwen"/><br/><sub>Qwen</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/meta-color.svg" width="40" alt="Meta Llama"/><br/><sub>Meta Llama</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/groq.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/groq.svg" width="40" alt="Groq"/></picture><br/><sub>Groq</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/nvidia-color.svg" width="40" alt="NVIDIA"/><br/><sub>NVIDIA</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/minimax-color.svg" width="40" alt="MiniMax"/><br/><sub>MiniMax</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cohere-color.svg" width="40" alt="Cohere"/><br/><sub>Cohere</sub><br/><sub>                           </sub></td>
  </tr>
  <tr>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/perplexity-color.svg" width="40" alt="Perplexity"/><br/><sub>Perplexity</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/huggingface-color.svg" width="40" alt="Hugging Face"/><br/><sub>HuggingFace</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/together-color.svg" width="40" alt="Together"/><br/><sub>Together</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/fireworks-color.svg" width="40" alt="Fireworks"/><br/><sub>Fireworks</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/cloudflare-color.svg" width="40" alt="Cloudflare"/><br/><sub>Cloudflare</sub><br/><sub>                           </sub></td>
    <td align="center" width="80"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/baidu-color.svg" width="40" alt="Baidu"/><br/><sub>Baidu</sub><br/><sub>                           </sub></td>
  </tr>
</table>

<sub>Показаны 18 из 541 зарегистрированных провайдеров. См. полный список в [справочнике провайдеров](docs/reference/PROVIDER_REFERENCE.md).</sub>

</div>

<a id="free-every-day-or-month"></a>

### Бесплатно каждый день или месяц

Эти провайдеры предлагают регулярный или безключевой бесплатный доступ.

<table>
  <tr>
    <td align="center" width="150"><img src="../../assets/provider-icons/kilo-gateway-tile.svg" width="42" alt="Kilo Gateway"/><br/><b>Kilo Gateway</b><br/><sub>Периодически<br/>Kilo Auto Free, Tencent Hy3<br/>12 бесплатных моделей, опубликованного ограничения на количество токенов нет</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/requesty.svg" width="42" alt="Requesty"/><br/><b>Requesty</b><br/><sub>Периодически<br/>GPT-OSS 120B, Nemotron 3 Nano 30B<br/>Около 200 запросов в день</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/zhipu.svg" width="42" alt="Z.AI GLM"/><br/><b>Z.AI GLM</b><br/><sub>Периодически<br/>GLM-4.7-Flash, GLM-4.5-Flash<br/>Опубликованного ограничения на количество токенов нет</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/baidu.svg" width="42" alt="Baidu ERNIE"/><br/><b>Baidu ERNIE</b><br/><sub>Периодически<br/>ERNIE 4.0 8K<br/>Опубликованного ограничения на количество токенов нет</sub></td>
    <td align="center" width="150"><img src="../../assets/provider-icons/pollinations-themed.svg" width="42" alt="Pollinations"/><br/><b>Pollinations</b><br/><sub>Без ключа<br/>24 модели, ключ не требуется<br/>Анонимный доступ предоставляется по возможности</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cloudflare.svg" width="42" alt="Cloudflare Workers AI"/><br/><b>Cloudflare Workers AI</b><br/><sub>Ежедневно<br/>9 моделей<br/>10 тыс. Neurons в день</sub></td>
  </tr>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/nvidia.svg" width="42" alt="NVIDIA NIM"/><br/><b>NVIDIA NIM</b><br/><sub>Периодически<br/>Gemma 4 31B, Nemotron 3.5 Super<br/>Около 40 RPM</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/openrouter.svg" width="42" alt="OpenRouter"/><br/><b>OpenRouter</b><br/><sub>Ежедневно<br/>модели <code>:free</code><br/>Одноразовое пополнение на $10 увеличивает лимит до 1 000 запросов в день</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/gemini.svg" width="42" alt="Gemini"/><br/><b>Gemini</b><br/><sub>Периодически<br/>Gemini 2.5 Flash, Gemini 3 Flash Preview<br/>Ограничение частоты запросов, опубликованного ограничения на количество токенов нет</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/groq.svg" width="42" alt="Groq"/><br/><b>Groq</b><br/><sub>Ежедневно<br/>GPT-OSS 120B, GPT-OSS 20B<br/>Ежедневный лимит для каждой модели</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/cohere.svg" width="42" alt="Cohere"/><br/><b>Cohere</b><br/><sub>Ежемесячно<br/>Семейство Command A<br/>Около 800 тыс. токенов в месяц</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/morph.svg" width="42" alt="Morph"/><br/><b>Morph</b><br/><sub>Ежемесячно<br/>morph-v3-large, morph-v3-fast<br/>200 запросов в месяц</sub></td>
  </tr>
</table>

<a id="trial-and-signup-credits"></a>

### Пробный период и бонусы за регистрацию

Эти пробные периоды и бонусы за регистрацию предоставляются однократно и заканчиваются или истекают.

<table>
  <tr>
    <td align="center" width="150"><img src="../../../public/providers/cerebras.svg" width="42" alt="Cerebras"/><br/><b>Cerebras</b><br/><sub>GLM 4.7, GPT-OSS 120B<br/>Одноразовый кредит $5, действительный в течение 30 дней. Требуется карта.</sub></td>
    <td align="center" width="150"><picture><source media="(prefers-color-scheme:dark)" srcset="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-png@1.91.0/dark/qoder-color.png"/><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/qoder-color.svg" width="42" alt="Qoder"/></picture><br/><b>Qoder</b><br/><sub>Qwen3.8-Max-Preview, Kimi-K3<br/>Бонусы за регистрацию для 9 моделей</sub></td>
    <td align="center" width="150"><img src="https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.91.0/icons/siliconcloud-color.svg" width="42" alt="SiliconFlow"/><br/><b>SiliconFlow</b><br/><sub>Модели за $0, представленные SiliconFlow<br/>Кредит $1, а также модели за $0 после подтверждения личности</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/deepseek.svg" width="42" alt="DeepSeek"/><br/><b>DeepSeek</b><br/><sub>DeepSeek V4 Pro, V4 Flash<br/>5 млн токенов при регистрации, карта не требуется</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/fireworks.svg" width="42" alt="Fireworks"/><br/><b>Fireworks</b><br/><sub>DeepSeek V4, GLM 5.1<br/>Стартовый кредит $1</sub></td>
    <td align="center" width="150"><img src="../../../public/providers/hyperbolic.svg" width="42" alt="Hyperbolic"/><br/><b>Hyperbolic</b><br/><sub>QwQ 32B, DeepSeek R1<br/>Пробный кредит $1–5</sub></td>
  </tr>
</table>

Лимиты и условия доступа у провайдеров меняются; проверьте информацию у провайдера, прежде чем полагаться на квоту. Полный каталог → [Справочник провайдеров](docs/reference/PROVIDER_REFERENCE.md) · Лимиты, пулы и расчёт бюджета → [Бесплатные тарифы](docs/reference/FREE_TIERS.md) · Текущее использование → <code>/dashboard/free-tiers</code>

<a id="where-omniroute-runs"></a>

## Где работает OmniRoute

> Один сервер — множество вариантов: глобальная установка npm, контейнер, настольное приложение, строка меню macOS или телефон Android. Затем клиенты подключаются к нему из браузера, VS Code или OpenCode.

<p align="center">
  <a href="https://www.npmjs.com/package/omniroute"><img src="https://img.shields.io/npm/dm/omniroute?logo=npm&label=npm%20downloads&color=e5ac82&labelColor=20211c" alt="количество загрузок npm в месяц"/></a>
  <a href="https://hub.docker.com/r/cheaperinference/omniroute"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fcheaper-inference%2FOmniRoute%2FHEAD%2Fdocs%2Fbadges%2Fdocker-pulls.json&color=e5ac82&labelColor=20211c" alt="общее количество загрузок Docker для diegosouzapw/omniroute и cheaperinference/omniroute"/></a>
  <a href="https://github.com/cheaper-inference/OmniRoute/releases"><img src="https://img.shields.io/github/downloads/cheaper-inference/OmniRoute/total?logo=github&label=release%20asset%20downloads&color=e5ac82&labelColor=20211c" alt="загрузки файлов релизов GitHub"/></a>
  <a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot"><img src="https://img.shields.io/open-vsx/v/diegosouzapw/omnicopilot?label=OmniCopilot%20on%20Open%20VSX&color=e5ac82&labelColor=20211c" alt="версия OmniCopilot в Open VSX"/></a>
  <a href="https://github.com/zoispag/omniroute-tray/releases"><img src="https://img.shields.io/github/downloads/zoispag/omniroute-tray/total?logo=apple&label=OmniRouteTray%20downloads&color=e5ac82&labelColor=20211c" alt="загрузки DMG OmniRouteTray"/></a>
</p>

### Запуск сервера

<table>
  <tr><th align="left">Платформа</th><th align="left">Установка</th><th align="left">Примечания</th></tr>
  <tr><td align="left" nowrap><b>npm (Node.js)</b></td><td align="left" nowrap><code>npm install -g --ignore-scripts --include=optional omniroute</code> → <code>omniroute</code></td><td align="left">Windows, macOS и Linux. Node.js <code>&gt;=22.22.2 &lt;23</code> или <code>&gt;=24 &lt;27</code></td></tr>
  <tr><td align="left" nowrap><b>Docker</b></td><td align="left"><code>docker run -d -p 20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest</code></td><td align="left"><code>linux/amd64</code> и <code>linux/arm64</code>. Предыдущие образы и канал <code>next</code> остаются в <code>diegosouzapw/omniroute</code></td></tr>
  <tr><td align="left" nowrap><b>Podman</b></td><td align="left" nowrap><code>podman compose</code> или Quadlet</td><td align="left">Готовые модули находятся в <a href="../../../contrib/podman/README.md"><code>contrib/podman</code></a></td></tr>
  <tr><td align="left" nowrap><b>Безголовый сервер / VPS</b></td><td align="left" nowrap><code>omniroute serve --headless</code></td><td align="left">Только API, панель отключена. Усиленный пакет Compose находится в <a href="../../../contrib/vps/README.md"><code>contrib/vps</code></a></td></tr>
  <tr><td align="left" nowrap><b>Настольное приложение (Electron)</b></td><td align="left" nowrap><a href="https://github.com/cheaper-inference/OmniRoute/releases/latest">Скачать из раздела Releases</a></td><td align="left">Windows <code>.exe</code>, macOS <code>.dmg</code> (Intel и Apple Silicon), Linux <code>.AppImage</code> и <code>.deb</code> (x64 и arm64)</td></tr>
  <tr><td align="left" nowrap><b>Системный трей из CLI</b></td><td align="left" nowrap><code>omniroute serve --tray</code></td><td align="left">macOS, Windows и графический Linux. Меню трея открывает панель и журналы, переключает автозапуск и останавливает сервер</td></tr>
  <tr><td align="left" nowrap><b>Строка меню macOS (OmniRouteTray)</b></td><td align="left" nowrap><code>brew install --cask zoispag/tap/omniroute-tray</code></td><td align="left">Приложение сообщества. Контролирует сервер и автоматически обновляет его. Apple Silicon, macOS 13+. <a href="#omniroutetray">Подробнее ниже</a></td></tr>
  <tr><td align="left" nowrap><b>Трей Linux (omniroute-tray-linux)</b></td><td align="left" nowrap><a href="https://github.com/Susanthakuri92/omniroute-tray-linux">Установить из его репозитория</a></td><td align="left">Приложение сообщества. Виджет для KDE Plasma 6, а также трей на Qt для GNOME, XFCE и тайлинговых оконных менеджеров. Контролирует работу сервера и показывает квоты и журналы. Протестировано автором в KDE Plasma 6</td></tr>
  <tr><td align="left" nowrap><b>Android (Termux)</b></td><td align="left" nowrap><code>pkg install nodejs python build-essential git</code><br/><code>npx -y omniroute@latest</code></td><td align="left">Права root не требуются. Нужны Node 22.x или 24.x+ и инструменты сборки для нативных модулей. Отключите оптимизацию батареи, чтобы приложение продолжало работать</td></tr>
  <tr><td align="left" nowrap><b>Из исходного кода</b></td><td align="left" nowrap><code>npm ci &amp;&amp; npm run setup:dev &amp;&amp; npm run dev</code></td><td align="left">Дорабатывайте проект и участвуйте в разработке</td></tr>
</table>

> [!NOTE]
> **Node.js — поддерживаемая среда выполнения.** Режим совместимости с поддержкой по возможности позволяет запустить `bun install -g omniroute` с `bun:sqlite`, но без такой же гарантии поддержки.

### Подключение к работающему серверу

<table>
  <tr><th align="left">Клиент</th><th align="left">Как подключиться</th><th align="left">Примечания</th></tr>
  <tr><td align="left" nowrap><b>Браузер / PWA</b></td><td align="left" nowrap>Откройте панель → «Add to Home Screen» / «Install app»</td><td align="left">Android, iOS и Chrome/Edge для настольных компьютеров. Работает в полноэкранном режиме и кэширует статические ресурсы; сервер должен оставаться доступным для маршрутизации</td></tr>
  <tr><td align="left" nowrap><b>VS Code Copilot Chat</b></td><td align="left" nowrap>Установите расширение <b>OmniCopilot</b></td><td align="left">Модели OmniRoute доступны в стандартном средстве выбора Copilot Chat. <a href="#omnicopilot">Подробнее ниже</a></td></tr>
  <tr><td align="left" nowrap><b>OpenCode</b></td><td align="left" nowrap><code>omniroute config opencode</code> или <code>@omniroute/opencode-provider</code></td><td align="left">Записывает конфигурацию провайдера OpenCode для вашего шлюза</td></tr>
</table>

### Сводка по распространению

Собрано 2026-12-23.

| Показатель                               | Количество | Охват                                                                                                         |
| ---------------------------------------- | ---------: | ------------------------------------------------------------------------------------------------------------- |
| загрузки npm за последние 30 дней        |   249,000+ | `omniroute`, за 30 дней до даты сбора                                                                         |
| загрузки Docker, оба образа              | 2,688,000+ | `diegosouzapw/omniroute` и `cheaperinference/omniroute`, начиная с февраля 2026 года                          |
| загрузки всех ресурсов выпусков GitHub   |   775,000+ | Установщики, манифесты обновлений, архивы исходного кода, SBOM и необязательные пакеты                        |
| участники Discord                        |      2,578 | Участники Discord-сервера проекта                                                                             |
| участники Telegram                       |      2,414 | Участники группы проекта в Telegram                                                                           |
| подписчики WhatsApp                      |        379 | Подписчики канала проекта в WhatsApp                                                                          |
| загрузки npm с момента первой публикации | 1 450 000+ | `omniroute`, 14 февраля – 15 ноября 2026 года                                                                 |
| загрузки Docker, исторический образ      |  2 167 893 | `diegosouzapw/omniroute`, февраль – 29 ноября 2026 года                                                       |
| загрузки Docker, образ организации       |      7 906 | `cheaperinference/omniroute`, официальный образ, 16 – 29 ноября 2026 года                                     |
| загрузки настольного установщика         |   201 000+ | ресурсы релизов, оканчивающиеся на `.exe`, `.dmg`, `.AppImage` или `.deb`, 283 релиза, на 16 ноября 2026 года |
| OmniCopilot, VS Code Marketplace         |    54 400+ | статистика `install` в Marketplace, на 2 декабря 2026 года                                                    |
| OmniCopilot, Open VSX                    |    23 800+ | `downloadCount` в Open VSX, на 2 декабря 2026 года                                                            |
| загрузки DMG OmniRouteTray               |     1 600+ | все релизы `zoispag/omniroute-tray`, на 16 ноября 2026 года                                                   |

<sub>Сборщик ежедневно обновляет первые шесть строк, а каждая из остальных строк представляет собой ручной опрос с датой в ячейке «Область применения». Загрузки, установки и извлечения образов не соответствуют числу уникальных пользователей; участники и подписчики подсчитываются отдельно для каждого канала. Каждая строка имеет собственную область применения, поэтому строки нельзя складывать. Источники: API загрузок npm, API Docker Hub, API выпусков GitHub, количество участников Discord, Telegram и WhatsApp, API галереи Visual Studio Marketplace, API Open VSX. Приведенные выше значки обновляются в реальном времени.</sub>

<sub>Руководства: [Docker](docs/guides/DOCKER_GUIDE.md) · [Безголовый режим](../../guides/HEADLESS.md) · [Настольное приложение](docs/guides/ELECTRON_GUIDE.md) · [Termux](docs/guides/TERMUX_GUIDE.md) · [PWA](docs/guides/PWA_GUIDE.md) · [OpenCode](docs/frameworks/OPENCODE.md) · [Трей в строке меню](https://github.com/zoispag/omniroute-tray)</sub>

<br/>

<a id="omnicopilot"></a>

<a id="omnicopilot-omniroute-inside-vs-codes-native-copilot-chat"></a>

### OmniCopilot: OmniRoute внутри нативного Copilot Chat в VS Code

> Никакой новой боковой панели и никакого нового интерфейса чата. Каждая чат-модель, которую предоставляет OmniRoute, появляется в **уже используемом вами окне выбора моделей Copilot Chat**, а режим агента Copilot, вызов инструментов, серверы MCP и пользовательские инструкции продолжают работать с выбранной вами моделью.

Установите **OmniCopilot**, запустите сервер OmniRoute (по умолчанию расширение использует `http://localhost:20128`), затем откройте Copilot Chat → окно выбора моделей → **Управление моделями…** → **OmniRoute** и отметьте нужные модели. В редакторе также можно открыть представление **Расширения**, выполнить поиск **«OmniRoute»** и нажать **Установить**.

<table>
  <tr><th align="left">Магазин</th><th align="left">Установка</th><th align="left">Редакторы</th><th align="right">Снимок на 2 декабря 2026 года</th></tr>
  <tr><td align="left" nowrap><b>VS Code Marketplace</b></td><td align="left"><a href="https://marketplace.visualstudio.com/items?itemName=diegosouzapw.omnicopilot">diegosouzapw.omnicopilot</a></td><td align="left">стабильная версия VS Code и Insiders</td><td align="right">54 400+ установок</td></tr>
  <tr><td align="left" nowrap><b>Open VSX Registry</b></td><td align="left"><a href="https://open-vsx.org/extension/diegosouzapw/omnicopilot">diegosouzapw/omnicopilot</a></td><td align="left">Cursor, Windsurf, VSCodium, Theia, code-server, Gitpod, Antigravity, Kiro</td><td align="right">23 800+ загрузок</td></tr>
</table>

<sub>Текущий выпуск в обоих магазинах: <b>1.5.5</b> (опубликован 13 декабря 2026 года). Количество установок из Marketplace и загрузок из Open VSX — разные показатели, их нельзя складывать. Для отображения моделей форк должен реализовать API поставщиков чата VS Code.</sub>

<table>
  <tr><th align="left">Возможность</th><th align="left">Что вы получаете</th></tr>
  <tr><td align="left" nowrap><b>Режим агента и вызов инструментов</b></td><td align="left">Работает через нативный API поставщика языковых моделей VS Code, поэтому режим агента Copilot, инструменты, MCP-серверы и инструкции работают без изменений. Имена инструментов MCP длиной более 64 символов сокращаются при передаче и восстанавливаются</td></tr>
  <tr><td align="left" nowrap><b>Поддержка изображений</b></td><td align="left">Модели, отмеченные в каталоге OmniRoute как поддерживающие изображения, принимают вложения изображений в чате</td></tr>
  <tr><td align="left" nowrap><b>Потоковая передача рассуждений</b></td><td align="left">Модели с рассуждениями показывают их над ответом по мере потоковой передачи. В VS Code 1.120+ меню <b>Thinking effort</b> отправляет <code>reasoning_effort</code></td></tr>
  <tr><td align="left" nowrap><b>Цены и комбинации в списке выбора</b></td><td align="left">Для каждой модели отображаются её цена и размер контекстного окна. Комбинации OmniRoute отображаются как модели вместе со своей стратегией и шагами</td></tr>
  <tr><td align="left" nowrap><b>Подключение и использование</b></td><td align="left">Точка в строке состояния, процент дневного лимита и панель Activity Bar с расходами по вашему ключу и квотами поставщиков (требуется сервер OmniRoute версии 3.8.50 или новее)</td></tr>
  <tr><td align="left" nowrap><b>Безопасное хранение ключей</b></td><td align="left">Ключ API хранится в SecretStorage VS Code (системном хранилище ключей) и привязан к серверу, для которого он был сохранён. Необязательный ключ для каждой рабочей области</td></tr>
  <tr><td align="left" nowrap><b>CLI для программирования</b></td><td align="left"><code>OmniRoute: Configure Coding CLI</code> записывает профили OmniRoute для Codex CLI, Claude Code, Cline, Continue, Cursor, Aider, OpenCode и других инструментов</td></tr>
  <tr><td align="left" nowrap><b>Панель мониторинга на вкладке</b></td><td align="left">Открывает панель мониторинга OmniRoute на вкладке редактора, если сервер был собран с <code>DASHBOARD_ALLOW_EMBED=vscode</code>; в противном случае открывает её в браузере</td></tr>
  <tr><td align="left" nowrap><b>42 языка</b></td><td align="left">Интерфейс расширения использует язык отображения VS Code</td></tr>
</table>

> [!NOTE]
> **Требования.** Для OmniCopilot требуется **VS Code 1.104+**. Начиная с **VS Code 1.122**, модели поставщиков работают без входа в GitHub и плана Copilot; в более старых версиях также требуется авторизованный план Copilot. Автодополнение в строке и функции на основе эмбеддингов не входят в API поставщика и по-прежнему требуют GitHub Copilot. В Copilot Business/Enterprise администраторы могут отключить сторонних поставщиков моделей. Использование upstream регулируется собственными ценами и квотами каждого поставщика.

<sub>Исходный код, вопросы и выпуски: [cheaper-inference/OmniCopilot](https://github.com/cheaper-inference/OmniCopilot) (MIT). Настройка, количество моделей в списке выбора, вкладка панели мониторинга и устранение неполадок: [руководство VS Code Copilot Chat](docs/guides/VSCODE-COPILOT.md).</sub>

<br/>

<a id="omniroutetray"></a>

<a id="omniroutetray-omniroute-in-the-macos-menu-bar"></a>

### OmniRouteTray: OmniRoute в строке меню macOS

> **[OmniRouteTray](https://github.com/zoispag/omniroute-tray)** поддерживает работу `omniroute serve` из строки меню: запускает сервер, сохраняет его работу после перезагрузки и обновляет его без остановки, не оставляя открытым терминал. Приложение создано с использованием [Tauri v2](https://v2.tauri.app/), содержит собственную подписанную среду выполнения Node 24 и принадлежащую приложению установку OmniRoute, а также использует существующие конфигурацию и базу данных из `~/.omniroute/`.

<table>
  <tr><th align="left">Функция</th><th align="left">Что она делает</th></tr>
  <tr><td align="left" nowrap><b>Контроль сервера</b></td><td align="left">Запускает <code>omniroute serve</code> или принимает уже работающий экземпляр; перезапуск одним нажатием</td></tr>
  <tr><td align="left" nowrap><b>Состояние шлюза</b></td><td align="left">Активные поставщики, задержка p95, коэффициент попаданий в кэш запросов и разомкнутые автоматические выключатели в одной строке состояния</td></tr>
  <tr><td align="left" nowrap><b>Квоты</b></td><td align="left">Индикаторы квот поставщиков и сеансовые/недельные ограничения Claude с обратным отсчётом до сброса, отображаемые как оставшийся или использованный процент; ненужные аккаунты можно скрыть</td></tr>
  <tr><td align="left" nowrap><b>Стоимость и динамика</b></td><td align="left">Расходы за сегодня, вчера, 1D, 7D или 30D в долларах или токенах, а также мини-график использования за 30 дней</td></tr>
  <tr><td align="left" nowrap><b>Автоматическое обновление</b></td><td align="left">Устанавливает новые выпуски OmniRoute без остановки: поэтапная установка, атомарная замена, откат при сбое. Также сообщает о более новом выпуске приложения в строке меню</td></tr>
  <tr><td align="left" nowrap><b>Диагностика, логи, панель мониторинга</b></td><td align="left">Диагностика одним нажатием, логи сервера и панель мониторинга по ссылке с портом</td></tr>
  <tr><td align="left" nowrap><b>Только в строке меню, запуск при входе</b></td><td align="left">Без значка в Dock; следует за активным рабочим пространством, включая полноэкранные приложения; необязательный запуск при входе в систему</td></tr>
</table>

```sh
brew install --cask zoispag/tap/omniroute-tray
```

<sub>Apple Silicon, macOS 13 Ventura или новее. Последний выпуск <b>v0.1.22</b>; <b>более 1 600 загрузок DMG</b> среди всех выпусков по состоянию на 16 ноября 2026 года. Предпочитаете загрузку? Получите файл <code>.dmg</code> со страницы <a href="https://github.com/zoispag/omniroute-tray/releases">Releases</a>; сборка подписана ad-hoc, поэтому один раз выполните <code>xattr -dr com.apple.quarantine /Applications/OmniRouteTray.app</code> (Homebrew делает это за вас).<br/>Проект сообщества от <a href="https://github.com/zoispag">@zoispag</a> (MIT), неофициальный выпуск OmniRoute.</sub>

<br/>

<a id="private--local-first"></a>

## Приватность и локальная работа прежде всего

<img src="../../diagrams/privacy-local.svg" width="100%" alt="Приватность и локальная работа прежде всего — шлюз и плоскость управления OmniRoute работают на вашей машине. Промпты отправляются выбранному для каждого запроса внешнему провайдеру; OmniRoute не добавляет размещённый на хостинге промежуточный узел обработки промптов, а телеметрия по умолчанию отключена; проверки обновлений и каталога по умолчанию доступны только для чтения. Учетные данные шифруются при хранении с помощью AES-256-GCM, если задан STORAGE_ENCRYPTION_KEY (CLI, скрипты запуска, образ Docker и настольное приложение создают его при первом запуске); без этого ключа они хранятся в открытом виде; средства управления включают ограничение области действия API-ключей, фильтрацию IP-адресов, ограничение частоты запросов, защиту от prompt-инъекций, очистку заголовков внешних запросов, опциональное редактирование PII, санитизированные сообщения об ошибках и локальный журнал аудита SQLite. OmniRoute распространяется по лицензии MIT и может размещаться на собственных серверах."/>

<sub>📖 [Авторизация](docs/architecture/AUTHZ_GUIDE.md) · [Ограничители](docs/security/GUARDRAILS.md) · [Соответствие требованиям](docs/security/COMPLIANCE.md)</sub>

<br/>

<a id="-full-cli--a2a--mcp"></a>
<a id="cli-protocols"></a>

<a id="full-cli-mcp-and-a2a"></a>

## Полноценный CLI, MCP и A2A

> OmniRoute поставляется с клиентом командной строки, включающим **91 команду верхнего уровня и группу команд** (754 команды с учётом подкоманд), **сервером MCP со 129 инструментами и 34 областями действия**, а также **агентом A2A с 6 навыками**. Скрипты, терминалы и ИИ-агенты могут работать с одним и тем же шлюзом.

<a id="a-real-cli-not-just-start"></a>

### Настоящий CLI, а не только `start`

```bash
omniroute                 # запускает шлюз и панель управления (порт 20128)
omniroute setup           # пошаговый мастер первоначальной настройки
omniroute repl            # интерактивный чат в терминале (/model /combo /skill /memory)
omniroute chat "hello"    # разовый промпт; также читает данные из --file или --stdin
omniroute doctor          # проверяет конфигурацию, базу данных, порты, среду выполнения Node и нативные зависимости
```

Глобальный флаг `--output table|json|jsonl|csv` позволяет использовать те же команды в скриптах и CI.

<a id="remote-mode-the-cli-on-your-laptop-omniroute-on-a-server"></a>

### Удалённый режим: CLI на вашем ноутбуке, OmniRoute на сервере

Выполните вход на удалённый сервер один раз. CLI сохранит его как **контекст**, после чего последующие команды будут выполняться на этом сервере, пока вы не переключитесь обратно.

```bash
omniroute connect omniroute.example.com          # запрашивает пароль и сохраняет токен с ограниченной областью действия как контекст
omniroute models                                 # выполняется на удалённом сервере
omniroute configure codex                        # выбирает удалённую модель и записывает локальный профиль Codex
omniroute tokens create --name ci --scope read   # создаёт более узкий токен для другого компьютера
omniroute contexts use default                   # переключается обратно на локальный сервер
```

| Область действия токена | <img width="2000" height="0" alt=""> Что она позволяет делать                  |
| ----------------------- | ------------------------------------------------------------------------------ |
| `read`                  | Просматривать и проверять: модели, состояние, журналы, использование           |
| `write`                 | `read` плюс настраивать и применять: конфигурацию клиента, ключи, конфигурацию |
| `admin`                 | `write` плюс управлять: токенами, провайдерами, сервисами, политикой           |

Для узла без дополнительных параметров используются `http://` и порт 20128; если сервер работает за TLS, укажите полный URL `https://`. Маршруты, способные запускать процессы, остаются доступными только через loopback независимо от токена.
<sub>[Руководство по удалённому режиму](docs/guides/REMOTE-MODE.md)</sub>

<div align="left">

<img src="../../diagrams/cli-terminal.svg" width="50%" alt="Анимированная демонстрация терминала с работающим CLI OmniRoute, выполняющим omniroute providers list, omniroute combo list и omniroute health с примерными данными, на фоне бегущей строки из 91 команды и группы верхнего уровня: providers, oauth, keys, combo, nodes, models, cache, compression, cost, usage, quota, health, resilience, telemetry, logs, audit, mcp, a2a, cloud, memory, skills, eval, doctor, repl, tunnel, backup, sync, webhooks, policy, pricing, translator, simulate и других."/>

</div>

<a id="connect-an-agent"></a>

### Подключение агента

Агент или ваш собственный код может управлять маршрутизацией, провайдерами, комбинациями, кэшем, сжатием и памятью через любой из этих интерфейсов. Пути HTTP обслуживаются шлюзом, по умолчанию доступным по адресу `http://localhost:20128`.

| Интерфейс                 | Конечная точка или команда | Назначение                                                                                              |
| ------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------- |
| MCP через stdio           | `omniroute --mcp`          | Claude Desktop, Cursor и другие локальные клиенты MCP                                                   |
| MCP через Streamable HTTP | `/api/mcp/stream`          | Удалённые клиенты MCP: 129 инструментов, 34 области действия, каждый вызов записывается в журнал аудита |
| MCP через SSE             | `/api/mcp/sse`             | Клиенты, которые всё ещё используют транспорт SSE                                                       |
| Обнаружение A2A           | `/.well-known/agent.json`  | Карточка агента: сообщает другим агентам, что умеет OmniRoute                                           |
| Выполнение A2A            | `POST /a2a`                | Задачи JSON-RPC 2.0, синхронные или передаваемые через SSE, для 6 навыков                               |
| REST API                  | `/v1/*`                    | Совместимые с OpenAI чат, Responses, эмбеддинги, изображения, аудио и OCR                               |
| Вебхуки                   | `/api/webhooks`            | События для Slack, Discord, Telegram или любого URL с подписью HMAC                                     |
| Удалённый CLI             | `omniroute connect <host>` | Управление удалённым экземпляром с помощью токенов с ограниченной областью действия                     |

Шесть навыков A2A: `smart-routing`, `quota-management`, `provider-discovery`, `cost-analysis`, `health-report` и `list-capabilities`.

**Перед подключением:**

- **MCP через HTTP запускается отключённым.** Включите его с помощью `omniroute mcp enable --transport streamable-http` или на странице Endpoints панели управления. Одновременно активен только один HTTP-транспорт: `streamable-http` обслуживает `/api/mcp/stream`, а `sse` — `/api/mcp/sse`.
- **A2A запускается отключённым.** Включите его на странице Endpoints панели управления. После этого `POST /a2a` использует те же правила API-ключей, что и `/v1`.
- **Для удалённого MCP требуется подходящий ключ.** `/api/mcp/*` по умолчанию отвечает только через loopback. С другого хоста передайте ключ с `manage` или `admin` (все инструменты) либо с `mcp:connect` и областями действия необходимых инструментов. Для ключей без `manage`/`admin` области действия инструментов всегда проверяются.

```bash
# Предоставьте Claude Code набор инструментов OmniRoute через MCP:
omniroute mcp enable --transport streamable-http
claude mcp add --transport http omniroute http://localhost:20128/api/mcp/stream \
  --header "Authorization: Bearer <api-key-with-manage-scope>"
```

<sub>[MCP-сервер](docs/frameworks/MCP-SERVER.md) · [A2A-сервер](docs/frameworks/A2A-SERVER.md) · [Протоколы агентов](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) · [Вебхуки](docs/frameworks/WEBHOOKS.md) · [Уровни защиты маршрутов](docs/security/ROUTE_GUARD_TIERS.md)</sub>

<br/>

<a id="save-1595-tokens--automatically"></a>

## Экономия 15–95% токенов — автоматически

<a id="how-it-works--pipeline-architecture--savings-math"></a>

### Как это работает — конвейер, архитектура и расчёт экономии

<img src="../../diagrams/compression-pipeline.svg" width="100%" alt="Конвейер сжатия OmniRoute: иллюстративный запрос клиента на 10 000 токенов проходит через 13 компонуемых движков — Session-Dedup, CCR, Lite, RTK, Responses Tool Output, Headroom, Relevance, Caveman, Aggressive, LLMLingua-2, Ultra и OmniGlyph — и может достичь провайдера примерно с 1 080 токенами в описанном примере последовательного применения. Структурированное содержимое защищено механизмами сохранения и проверками точности на каждом шаге; явные режимы с потерями или экспериментальные режимы могут преобразовывать подходящее содержимое."/>

По умолчанию используется комбинация `RTK → Caveman`. Когда оба движка работают с одними и теми же данными инструментов или контекста, экономия суммируется:

```txt
combined = 1 − (1 − RTK) × (1 − Caveman_input)
average  = 1 − (1 − 0.80) × (1 − 0.46) = 89.2%
range    = 78.4 – 94.6%
```

Блоки кода, URL, JSON и структурированные данные **всегда защищены** механизмом сохранения.

> **Зачем использовать много токенов, если достаточно малого их количества?** Каждый запрос **прозрачно** проходит через конвейер сжатия OmniRoute — без изменений на стороне клиента. Теперь это **набор из 13 компонуемых движков**, которые выполняются по порядку и комбинируются для каждого варианта маршрутизации, развивая идеи [RTK](https://github.com/rtk-ai/rtk), [Caveman](https://github.com/JuliusBrussee/caveman) (⭐ более 90 тыс.), [LLMLingua-2](https://github.com/microsoft/LLMLingua) и [Troglodita](https://github.com/leninejunior/troglodita) (PT-BR).

<a id="engine-stack"></a>

### Набор из 13 движков

Движки выполняются в порядке конвейера; каждый из них можно независимо включать, отключать и настраивать для каждой комбинации:

<table>
  <tr><th align="center">#</th><th align="left">Движок</th><th align="left">Назначение</th></tr>
  <tr><td align="center" nowrap>1</td><td align="left" nowrap><b>Session-Dedup</b></td><td align="left">Удаляет содержимое, повторяющееся между ходами (адресация по содержимому, между ходами)</td></tr>
  <tr><td align="center" nowrap>2</td><td align="left" nowrap><b>CCR</b></td><td align="left">Архивирует большие блоки за маркерами извлечения, загружая их по требованию</td></tr>
  <tr><td align="center" nowrap>3</td><td align="left" nowrap><b>Lite</b></td><td align="left">Удаляет лишние пробелы и сокращает URL изображений (базовый режим с низкой задержкой)</td></tr>
  <tr><td align="center" nowrap>4</td><td align="left" nowrap><b>RTK</b></td><td align="left">Интеллектуальная фильтрация результатов инструментов, удаление дубликатов и усечение (с учётом команд)</td></tr>
  <tr><td align="center" nowrap>5</td><td align="left" nowrap><b>Responses Tool Output</b></td><td align="left">Сначала выполняет сжатие JSON без потерь, а также ограниченное диагностическое сжатие результатов shell-команд, исправлений, поиска и сборки (Responses API)</td></tr>
  <tr><td align="center" nowrap>6</td><td align="left" nowrap><b>Headroom</b></td><td align="left">Сжимает табличные массивы JSON без потерь (примерно на 30%) с помощью встроенного кодека <b>GCF</b></td></tr>
  <tr><td align="center" nowrap>7</td><td align="left" nowrap><b>Relevance</b></td><td align="left">Оценивает предложения по их содержательности относительно последнего запроса пользователя</td></tr>
  <tr><td align="center" nowrap>8</td><td align="left" nowrap><b>Caveman</b></td><td align="left">Сжимает прозу на основе правил (примерно на 65–75% для вывода)</td></tr>
  <tr><td align="center" nowrap>9</td><td align="left" nowrap><b>Aggressive</b></td><td align="left">Суммирует содержимое и постепенно сокращает старые ходы</td></tr>
  <tr><td align="center" nowrap>10</td><td align="left" nowrap><b>LLMLingua-2</b></td><td align="left">Выполняет семантическое прореживание с помощью ML и MobileBERT ONNX — безопасно для кода, асинхронно</td></tr>
  <tr><td align="center" nowrap>11</td><td align="left" nowrap><b>Ultra</b></td><td align="left">Удаляет токены по эвристике с дополнительным уровнем небольшой модели (SLM)</td></tr>
  <tr><td align="center" nowrap>12</td><td align="left" nowrap><b>OmniGlyph</b></td><td align="left">Экспериментальное кодирование контекста в виде изображения для измеренного Claude Fable 5 при прямой передаче по протоколу Anthropic; преобразования GPT 5.6 остаются отключёнными при сбое до получения подтверждений провайдера. Четыре профиля сжатия (по умолчанию — агрессивный, сбалансированный, безопасный для кода, passthrough) (самый агрессивный; включается отдельно)</td></tr>
</table>

Блоки кода, URL и структурированные данные **всегда сохраняются побайтно**. **Готовые пресеты в один клик** объединяют движки:

<table>
  <tr><th align="left">Режим</th><th align="left">Экономия</th><th align="left"><img width="2000" height="0" alt=""> Лучше всего подходит для</th></tr>
  <tr><td align="left" nowrap>🪶 <b>Lite</b></td><td align="left" nowrap>~15%</td><td align="left">Безопасного режима по умолчанию, постоянно включённого</td></tr>
  <tr><td align="left" nowrap>🪨 <b>Standard (Caveman)</b></td><td align="left" nowrap>~30%</td><td align="left">Ежедневной разработки</td></tr>
  <tr><td align="left" nowrap>⚡ <b>Aggressive</b></td><td align="left" nowrap>~50%</td><td align="left">Длительных сессий с большим количеством инструментов</td></tr>
  <tr><td align="left" nowrap>🔥 <b>Ultra</b></td><td align="left" nowrap>~75%</td><td align="left">Максимальной экономии</td></tr>
  <tr><td align="left" nowrap>🧰 <b>RTK</b></td><td align="left" nowrap>60–90%</td><td align="left">Вывода shell-команд, тестов, сборки и git</td></tr>
  <tr><td align="left" nowrap>🔗 <b>Stacked (RTK → Caveman)</b></td><td align="left" nowrap><b>78–95%</b></td><td align="left">Смешанных запросов и журналов инструментов</td></tr>
</table>

**Реальный пример — режим Standard:**

> **До (69 токенов):** _"Причина повторного рендеринга вашего React-компонента, вероятно, в том, что вы создаёте новую ссылку на объект при каждом цикле рендеринга. Когда вы передаёте встроенный объект в качестве prop, поверхностное сравнение React каждый раз видит другой объект, что запускает повторный рендеринг. Рекомендую использовать useMemo для мемоизации объекта."_
>
> **После (19 токенов):** _"Новая ссылка на объект при каждом рендеринге. Встроенный объект в prop = новая ссылка = повторный рендеринг. Оберните в useMemo."_
>
> **Тот же ответ. На 72% меньше токенов. Нулевая потеря точности.** ✅

**Пример PT-BR — режим [Troglodita](https://github.com/leninejunior/troglodita):**

> **До (42 токена):** _"Проблема в том, что компонент повторно отображается, поскольку на каждом цикле рендеринга создаётся новая ссылка на объект. Я бы рекомендовал использовать useMemo."_
>
> **После (12 токенов):** _"Повторный рендеринг: новая ссылка в каждом цикле (встроенный объект создаётся заново). Использовать `useMemo`."_
>
> **Тот же ответ. Примерно на 70% меньше токенов. Техническая точность сохранена.** ✅

<br/>

<a id="beyond-the-engines--output-styles-the-adaptive-dial--per-request-control"></a>

### За пределами движков — стили вывода, адаптивный регулятор и управление для каждого запроса

Формируйте ответ, ориентируйтесь на контекстное окно модели или выбирайте план сжатия для каждого запроса.

#### Стили вывода

| Стиль                                 | <img width="2000" height="0" alt=""> Что он делает                                              |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Сжатая проза                          | Убирает лишние слова и оговорки, сохраняя технические детали.                                   |
| Меньше кода                           | Запрашивает минимально необходимое рабочее изменение и повторно использует существующий код.    |
| Хвостик (ленивый старший разработчик) | Проверяет, что можно повторно использовать или удалить, и запрашивает исправление первопричины. |
| У меня СДВГ (сначала действия)        | Начинает с действия, нумерует шаги и завершается одним конкретным следующим шагом.              |
| Сжатый CJK (文言)                     | Использует лаконичный классический китайский язык. Доступно для `zh`.                           |

Для каждого стиля доступны уровни интенсивности `lite`, `full` и `ultra`. Добавьте стиль, включив его в реестр стилей вывода.

#### Адаптивный бюджет контекста

| Параметр | Варианты                                                                                                                                                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Политика | `reserve-output` (по умолчанию) резервирует место для ответа и запас безопасности. `percentage` использует долю контекстного окна. `absolute` задаёт фиксированную целевую длину в токенах.                        |
| Режим    | `floor` может повысить выбранный план, чтобы он соответствовал контекстному окну. `replace-autotrigger` использует бюджет для автоматического повышения. `off` сохраняет автоматический триггер по порогу токенов. |

#### Где принимается решение о сжатии

| Порядок | <img width="2000" height="0" alt=""> Источник                            |
| ------- | ------------------------------------------------------------------------ |
| 1       | Распознанный заголовок запроса `x-omniroute-compression`                 |
| 2       | Переопределение комбинации маршрутизации                                 |
| 3       | Активный именованный профиль                                             |
| 4       | Адаптивный бюджет контекста или автоматический триггер по порогу токенов |
| 5       | Значение по умолчанию панели сжатия                                      |
| 6       | Отключено, если ни один план не применяется                              |

Глобальный переключатель сжатия имеет приоритет над этой таблицей. Заголовок ответа `X-OmniRoute-Compression` сообщает о значении `<mode>; source=<source>`.

[Руководство по сжатию](docs/compression/COMPRESSION_GUIDE.md) · [Сжатие RTK](docs/compression/RTK_COMPRESSION.md) · [Движки сжатия](docs/compression/COMPRESSION_ENGINES.md)

Опционально запускаемый стенд оценки (`npm run eval:compression`) сравнивает точность ответов и экономию токенов на фиксированном наборе данных.

<br/>

<a id="quick-start"></a>

# Быстрый старт

<img src="../../diagrams/quick-start-steps.svg" width="100%" alt="Быстрый старт OmniRoute за шесть шагов. Проверьте с помощью node --version наличие Node.js 22.22.2 или более поздней версии в ветке 22.x либо версии 24.x, 25.x или 26.x. Выполните npm install -g omniroute, затем omniroute. Откройте панель управления по адресу http://localhost:20128, задайте пароль и подключите провайдера. В разделе API Keys создайте ключ OmniRoute и сохраните его после отображения. Отправьте POST-запрос на /v1/chat/completions с моделью auto. GET /v1/models выводит список ресурсов, доступных вашему ключу. Выполните omniroute configure codex или omniroute run claude --model auto, чтобы подключить инструмент разработки.">

<sub>Диапазон версий Node.js указан в <code>engines.node</code> в файле <a href="../../../package.json">package.json</a>. Без пароля панели управления вы не сможете добавить провайдеров во время настройки. Настройка инструментов вручную: <a href="docs/guides/CLI-INTEGRATIONS.md">Интеграции CLI</a>.</sub>

**Первый запрос**

```bash
curl http://localhost:20128/v1/chat/completions \
  -H "Authorization: Bearer YOUR_OMNIROUTE_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"auto","messages":[{"role":"user","content":"Hello!"}]}'
```

**Проверьте, к каким моделям может получить доступ ваш ключ**

```bash
curl http://localhost:20128/v1/models -H "Authorization: Bearer YOUR_OMNIROUTE_KEY"
```

**Настройки инструмента вручную**

```txt
Base URL: http://localhost:20128/v1
API Key:  [the key from Dashboard → API Keys]
Model:    auto            (routes among eligible connections — or choose provider/model)
```

> [!IMPORTANT]
> **Выбор провайдера.** Выберите провайдера, текущие условия и квота которого подходят для вашего сценария использования. Для бесплатных тарифов может потребоваться регистрация, одобрение или платёжный способ. Ознакомьтесь с [руководством по бесплатным тарифам](docs/getting-started/FREE-TIERS-GUIDE.md); доступность без ключа не гарантируется, а провайдеры с пометкой `tos: avoid` по умолчанию исключаются из `auto`.

> [!TIP]
> **Предупреждения при установке.** `npm warn ERESOLVE` и предупреждения о peer-зависимостях [безвредны](docs/guides/TROUBLESHOOTING.md#npm-install-warnings-eresolve--peer--deprecated).
>
> **Установка с заблокированными хуками жизненного цикла.**
>
> ```bash
> npm install -g --ignore-scripts --include=optional omniroute
> omniroute
> ```
>
> Дерево зависимостей npm предоставляет предварительно собранный SQLite, привязку wreq для конкретной платформы
> и необязательную среду выполнения ONNX CPU. Если вы уже храните учетные данные CLI в
> системном хранилище ключей, выполните `omniroute runtime repair --keytar`, чтобы явно подготовить эту привязку. См. [устранение проблем с установкой npm](docs/guides/TROUBLESHOOTING.md#npm-install-scripts-blocked-warning-global-install).
>
> **Gemini Web и другие провайдеры веб-cookie.** Пакет npm включает Playwright, но не его двоичный файл Chromium. Перед выполнением первого запроса к веб-провайдеру ознакомьтесь с примечанием о [настройке Chromium для Playwright](docs/guides/TROUBLESHOOTING.md#gemini-web-and-playwright-chromium).

<table>
  <tr>
    <td valign="top" width="50%">
      <b>Другие способы установки</b><br/>
      Docker, исходный код, pnpm, Arch Linux и настольное приложение.<br/>
      <sub><a href="docs/guides/SETUP_GUIDE.md#install-methods">Руководство по настройке → Способы установки</a> · <a href="docs/guides/DOCKER_GUIDE.md">Руководство по Docker</a></sub>
    </td>
    <td valign="top" width="50%">
      <b>Что-то не работает?</b><br/>
      <code>omniroute doctor</code> проверяет базу данных и конечную точку проверки работоспособности сервера.<br/>
      <sub><a href="docs/guides/TROUBLESHOOTING.md">Устранение неполадок</a></sub>
    </td>
  </tr>
</table>

**Клиенты, не поддерживающие отправку пользовательских заголовков**

OmniRoute также предоставляет совместимые псевдонимы с токенами:

```txt
OpenAI catalog:   http://localhost:20128/vscode/YOUR_KEY/
OpenAI models:    http://localhost:20128/vscode/YOUR_KEY/models
OpenAI chat:      http://localhost:20128/vscode/YOUR_KEY/chat/completions
OpenAI responses: http://localhost:20128/vscode/YOUR_KEY/responses
Ollama chat:      http://localhost:20128/vscode/YOUR_KEY/api/chat
Ollama tags:      http://localhost:20128/vscode/YOUR_KEY/api/tags
```

Используйте их только для клиентов, которые не могут добавить `Authorization: Bearer ...`. Авторизация через заголовок остается предпочтительным режимом.

<br/>

<br/>

<a id="more-install-methods--docker-source-pnpm-arch"></a>

## Дополнительные способы установки — Docker, исходный код, pnpm, Arch

**🐳 Docker**

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

`:latest` следует за наибольшей **опубликованной** стабильной версией SemVer. Этот тег не отслеживает git `main`. Для GitOps закрепляйте `:X.Y.Z`. См. [Каналы релизов Docker](docs/guides/DOCKER_GUIDE.md#release-channels).Образ фиксирует значение **`OMNIROUTE_MEMORY_MB=1024`**. Этого достаточно для панели управления и лёгкого чата. **Агентам для программирования** (`POST /v1/responses` из Claude Code, Codex, Grok и др.) требуется значительно большая куча V8, иначе процесс завершается с ошибкой `FATAL ERROR` примерно при ~12 ГиБ в условиях двух перекрывающихся длинных контекстов. Размер контейнера должен превышать размер кучи (нативные буферы находятся за пределами V8):

| <img width="2000" height="0" alt=""> Рабочая нагрузка | Куча (`-e OMNIROUTE_MEMORY_MB`)         | Контейнер (`--memory`) |
| ----------------------------------------------------- | --------------------------------------- | ---------------------- |
| Панель управления / лёгкий чат                        | `1024` (значение по умолчанию в образе) | ≥2 г                   |
| Один агент для программирования                       | `8192`                                  | ≥10 г                  |
| Два одновременных длинных `/v1/responses`             | `10240`–`12288`                         | ≥12–16 г               |

```bash
docker run -d --name omniroute --restart unless-stopped --stop-timeout 40 \
  -e OMNIROUTE_MEMORY_MB=8192 --memory=10g \
  -p 127.0.0.1:20128:20128 -v omniroute-data:/app/data cheaperinference/omniroute:latest
```

Полная таблица: [Руководство по Docker — оперативная память во время выполнения](docs/guides/DOCKER_GUIDE.md#runtime-ram-for-coding-agents).

> **Канал предварительных выпусков Docker:** `diegosouzapw/omniroute:next` и
> `diegosouzapw/omniroute:next-web` отслеживают текущую ветку по умолчанию `release/v*`.
> Эти изменяемые теги предназначены только для тестирования невыпущенных исправлений и
> **не поддерживаются в продуктивной среде**. См.
> [Каналы релизов Docker](docs/guides/DOCKER_GUIDE.md#release-channels).

**🥟 Bun**

Поддерживаются стандартная установка `bun install` и глобальная установка (`bun install -g omniroute`) благодаря обнаружению среды выполнения Bun:

- **Встроенный `bun:sqlite`**: OmniRoute использует встроенный драйвер Bun `bun:sqlite` при работе под Bun, переключаясь на `better-sqlite3` в Node.js или `sql.js`.
- **Автоматический выбор сборщика Webpack в режиме разработки**: в режиме разработки (`bun run dev`) автоматически определяется Bun, а Turbopack отключается в пользу Webpack, чтобы предотвратить несовместимость нативных привязок V8. Производственные сборки (`bun run build`) в точности следуют `OMNIROUTE_USE_TURBOPACK`, как и в Node: по умолчанию используется Turbopack, а `OMNIROUTE_USE_TURBOPACK=0` используется для сборки с Webpack (`Dockerfile.bun` предоставляет этот параметр как `--build-arg`).
- **Специализированный Dockerfile для Bun**: многоэтапный `Dockerfile.bun` для производственных развёртываний с нативным Bun (`docker build -f Dockerfile.bun -t omniroute:bun .`).

```bash
# Установить и запустить с Bun
bun install
bun run dev
```

**🛠️ Из исходного кода**

```bash
cp .env.example .env && npm install
PORT=20128 npm run dev
```

**📦 pnpm**

```bash
pnpm add -g omniroute@latest --allow-build=better-sqlite3 --allow-build=@swc/core && omniroute
```

**🐧 Arch Linux (AUR)**

```bash
yay -S omniroute-bin && systemctl --user enable --now omniroute.service
```

**🔧 Nix (Flake)**

```bash
# Использование Nix flakes
nix develop
npm run dev

# Или использование devbox
devbox run npm run dev
```

📖 [Руководство по Docker](docs/guides/DOCKER_GUIDE.md) — профили Compose, HTTPS через Caddy, туннели Cloudflare.

**🦭 Podman**

```bash
# 1. Подготовьте каталог данных, монтируемый в контейнер
mkdir -p data

# 2. Только Linux + локальный rootless Podman (никогда не удалённый клиент Podman Machine):
podman unshare chown 1000:1000 ./data

# 3. Установите подсказку среды выполнения, соберите локальный образ Compose и запустите
echo "CONTAINER_HOST=podman" >> .env
podman compose --profile base up -d --build
```

В macOS или Windows Podman использует удалённую Podman Machine: пропустите
`podman unshare` и следуйте [рекомендациям по каталогу данных для конкретной топологии](../../../contrib/podman/README.md#data-directory-permissions-by-topology).

📖 [Руководство по Podman](../../../contrib/podman/README.md) — сборки Compose, Podman Machine и
настройка Linux/systemd Quadlet.

**Локальная разработка**

Выполните `npm ci`, а затем `npm run setup:dev` в рабочей копии исходного кода. Команда настройки
подготавливает проверенные инструменты разработки, проверяет нативные зависимости, создаёт или обновляет
`.env` и устанавливает хуки Husky. Запустите приложение с помощью `npm run dev`.

Для работы без панели управления используйте профиль Docker `base` (см. выше) или
[руководство по Termux](docs/guides/TERMUX_GUIDE.md). CLI и веб-панель управления обслуживаются одним и тем же
процессом на одном порту, поэтому отдельного пакета только для CLI на данный момент нет.

<br/>

<a id="omniroute-in-action"></a>

# OmniRoute в действии

<a id="video-guides"></a>

## Видеоинструкции

Создатели из сообщества опубликовали тысячи видео об OmniRoute. Используйте список, соответствующий вашим потребностям.

### Если вы хотите посмотреть, как кто-то выполняет настройку

Недавние пошаговые руководства. Каждая ссылка была проверена через конечную точку oEmbed YouTube 2026-11-16.

<table>
  <tr>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=1GWGCjrgppI"><img src="https://i.ytimg.com/vi/1GWGCjrgppI/hqdefault.jpg" alt="YouTube — Remigiusz Zalewski" width="100%"/></a><br/><sub>Remigiusz Zalewski · 2026-11-04</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=Ib-boTvKCIY"><img src="https://i.ytimg.com/vi/Ib-boTvKCIY/hqdefault.jpg" alt="YouTube — Abi" width="100%"/></a><br/><sub>Abi · 2026-10-23</sub></td>
    <td valign="top" width="33%"><a href="https://www.youtube.com/watch?v=z5VAMUixQBc"><img src="https://i.ytimg.com/vi/z5VAMUixQBc/hqdefault.jpg" alt="YouTube — Mostafa-JoOo" width="100%"/></a><br/><sub>Mostafa-JoOo · 2026-11-05</sub></td>
  </tr>
</table>

| Создатель                                                         | Что рассматривается                                                   | Опубликовано | Просмотры на момент снимка |
| ----------------------------------------------------------------- | --------------------------------------------------------------------- | ------------ | -------------------------: |
| [Remigiusz Zalewski](https://www.youtube.com/watch?v=1GWGCjrgppI) | Установка и настройка OmniRoute с бесплатными API LLM для Claude Code | 2026-11-04   |                     55,951 |
| [Abi](https://www.youtube.com/watch?v=Ib-boTvKCIY)                | Подключение Claude, GPT и Gemini к OmniRoute                          | 2026-10-23   |                      1,873 |
| [Mostafa-JoOo](https://www.youtube.com/watch?v=z5VAMUixQBc)       | Запуск Hermes Agent через OmniRoute (на арабском языке)               | 2026-11-05   |                     12,711 |

### Если вы хотите посмотреть самые популярные видео

<table>
  <tr>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Da8ZthUPK98/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nick_saraev&font=montserrat&bold=true" alt="Instagram — nick_saraev" width="160"/></a><br/><sub>#1 · nick_saraev</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/Dbp7wv_CIO0/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+nnapier7&font=montserrat&bold=true" alt="Instagram — nnapier7" width="160"/></a><br/><sub>#2 · nnapier7</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=NJ0TQ-pyMDY"><img src="https://i.ytimg.com/vi/NJ0TQ-pyMDY/hqdefault.jpg" alt="YouTube — Amidia AI & Tech" width="160"/></a><br/><sub>#3 · Amidia AI & Tech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=l3WLKr56gQQ"><img src="https://i.ytimg.com/vi/l3WLKr56gQQ/hqdefault.jpg" alt="YouTube — Umair Alam Chaudhry" width="160"/></a><br/><sub>#4 · Umair Alam Chaudhry</sub></td>
    <td align="center" width="20%"><a href="https://www.instagram.com/reel/DaSs65mMrHk/"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=Instagram+Reel+%7C+theopenstack&font=montserrat&bold=true" alt="Instagram — theopenstack" width="160"/></a><br/><sub>#5 · theopenstack</sub></td>
  </tr>
  <tr>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@migue.baena/video/7670919268216622358"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+migue.baena&font=montserrat&bold=true" alt="TikTok — migue.baena" width="160"/></a><br/><sub>#6 · migue.baena</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@milesreevesai/video/7667980059189366019"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+milesreevesai&font=montserrat&bold=true" alt="TikTok — milesreevesai" width="160"/></a><br/><sub>#7 · milesreevesai</sub></td>
    <td align="center" width="20%"><a href="https://www.tiktok.com/@nikothetech/video/7671890769665477918"><img src="https://placehold.co/320x180/191a16/f2f0e8?text=TikTok+%7C+nikothetech&font=montserrat&bold=true" alt="TikTok — nikothetech" width="160"/></a><br/><sub>#8 · nikothetech</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/watch?v=QucgvbO5gsM"><img src="https://i.ytimg.com/vi/QucgvbO5gsM/hqdefault.jpg" alt="YouTube — Vaibhav Sisinty" width="160"/></a><br/><sub>#9 · Vaibhav Sisinty</sub></td>
    <td align="center" width="20%"><a href="https://www.youtube.com/shorts/fZIBK_4fKq8"><img src="https://i.ytimg.com/vi/fZIBK_4fKq8/hqdefault.jpg" alt="YouTube Shorts — Nick Automates" width="160"/></a><br/><sub>#10 · Nick Automates</sub></td>
  </tr>
</table>

|   # | <img width="2000" height="0" alt=""> Автор                                       | Платформа      | Опубликовано | Известные просмотры |
| --: | -------------------------------------------------------------------------------- | -------------- | ------------ | ------------------: |
|   1 | [nick_saraev](https://www.instagram.com/reel/Da8ZthUPK98/)                       | Instagram      | 2026-07-18   |           3,042,474 |
|   2 | [nnapier7](https://www.instagram.com/reel/Dbp7wv_CIO0/)                          | Instagram      | 2026-08-05   |           1,454,535 |
|   3 | [Amidia AI & Tech](https://www.youtube.com/watch?v=NJ0TQ-pyMDY)                  | YouTube        | 2026-08-21   |           1,073,166 |
|   4 | [Umair Alam Chaudhry](https://www.youtube.com/watch?v=l3WLKr56gQQ)               | YouTube        | 2026-07-26   |             785,126 |
|   5 | [theopenstack](https://www.instagram.com/reel/DaSs65mMrHk/)                      | Instagram      | 2026-07-02   |             692,419 |
|   6 | [migue.baena](https://www.tiktok.com/@migue.baena/video/7670919268216622358)     | TikTok         | 2026-08-06   |             685,788 |
|   7 | [milesreevesai](https://www.tiktok.com/@milesreevesai/video/7667980059189366019) | TikTok         | 2026-07-29   |             620,400 |
|   8 | [nikothetech](https://www.tiktok.com/@nikothetech/video/7671890769665477918)     | TikTok         | 2026-08-09   |             610,803 |
|   9 | [Vaibhav Sisinty](https://www.youtube.com/watch?v=QucgvbO5gsM)                   | YouTube        | 2026-07-22   |             547,609 |
|  10 | [Nick Automates](https://www.youtube.com/shorts/fZIBK_4fKq8)                     | YouTube Shorts | 2026-07-18   |             426,596 |

Названия и подписи авторов принадлежат им. Некоторые обещают больше, чем гарантирует OmniRoute; фактический результат зависит от квот и условий поставщиков.

### Если вам нужны цифры

| <img width="2000" height="0" alt=""> Платформа |     Видео | Известные просмотры |
| ---------------------------------------------- | --------: | ------------------: |
| YouTube                                        |     2,547 |          17,527,377 |
| Instagram                                      |       680 |          18,210,203 |
| TikTok                                         |       838 |          13,668,846 |
| **Итого**                                      | **4,065** |      **49,406,426** |

Снимок данных на 2026-12-23: **4,065 уникальное видео** (YouTube 2,547 · TikTok 838 · Instagram 680), **49,406,426 известных просмотров**, **2,505 каналов и профилей**. Дубликаты объединяются по каноническому URL с сохранением наибольшего количества просмотров; видео, для которых количество просмотров ещё не указано, не учитываются. Время сбора данных различается в зависимости от платформы.

### Если вы сняли видео

**Сняли видео об OmniRoute?** Создайте [issue](https://github.com/cheaper-inference/OmniRoute/issues/new) или [обсуждение](https://github.com/cheaper-inference/OmniRoute/discussions) со ссылкой, и мы добавим его сюда.

<br/>

<br/>

<div align="center">

<a id="community--help"></a>

# Сообщество и помощь

> Всё в одном месте — следите за обновлениями от сопровождающего проекта, общайтесь с сообществом или создайте issue.

| Канал                                               | Где / как                                                                                                                    |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 💼 **LinkedIn** — следить за сопровождающим проекта | [linkedin.com/in/diegosouzapw](https://www.linkedin.com/in/diegosouzapw/)                                                    |
| 🐙 **GitHub** — следить за релизами и советами      | [@diegosouzapw](https://github.com/diegosouzapw)                                                                             |
| 💬 **Discord**                                      | [discord.gg/U47eFqAXCn](https://discord.gg/U47eFqAXCn)                                                                       |
| ✈️ **Telegram**                                     | [t.me/omnirouteOficial](https://t.me/omnirouteOficial)                                                                       |
| 🟢 **WhatsApp — 🌍 Глобальная группа**              | [вступить в группу](https://chat.whatsapp.com/FvuCbrpZmQ6I85n2vW5QIC?s=cl&p=a&mlu=4)                                         |
| 🟢 **WhatsApp — 🇧🇷 Бразилия**                       | [вступить в группу](https://chat.whatsapp.com/KWgatljAjmbELQory59Oti?s=cl&p=a&mlu=4)                                         |
| 🌍 **Веб-сайт**                                     | [omniroute.online](https://omniroute.online)                                                                                 |
| 🌍 **🌍StHub — сообщество OmniRoute (бесплатно)**   | [портал sthub](https://portal.sthub.com.br/communities/groups/st-hub/channels/Omniroute-World-8kRjmK)                        |
| 📦 **Исходный код**                                 | [github.com/cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute)                                     |
| 🐛 **Сообщить об ошибке**                           | [создать issue](https://github.com/cheaper-inference/OmniRoute/issues) — приложите вывод `npm run system-info`               |
| 🤝 **Внести вклад**                                 | [CONTRIBUTING.md](CONTRIBUTING.md) · [Модель ветвления и выпуска](docs/ops/BRANCHING_MODEL.md) · выберите `good first issue` |
| 💚 **Поддержать проект**                            | [Способы поддержки ↑](#-support-omniroute) · [GitHub Sponsors](https://github.com/sponsors/diegosouzapw)                     |

</div>

---

<br/>
<br/>

<a id="tech-stack"></a>

## Технологический стек

На чём построен OmniRoute, согласно [`package.json`](../../../package.json) в `release/v3.8.56`.

<table>
  <tr><th align="left">Слой</th><th align="left">Технология</th></tr>
  <tr><td nowrap><b>Среда выполнения</b></td><td>Node.js <code>&gt;=22.22.2 &lt;23 || &gt;=24.0.0 &lt;27</code> (22.x начиная с 22.22.2 и 24.x–26.x). Bun 1.4.5 закреплён только для запуска нескольких скриптов сборки и резервного пути совместимости; это неподдерживаемая среда выполнения</td></tr>
  <tr><td nowrap><b>Язык</b></td><td>TypeScript 6 для приложения и потокового движка (<code>src/</code> и <code>open-sse/</code>); CLI <code>omniroute</code> в <code>bin/</code> — JavaScript в формате ES-модулей</td></tr>
  <tr><td nowrap><b>Фреймворк</b></td><td>Next.js 16 + React 19 + Tailwind CSS 4 с вендорной версией Keak CI UI Kit (<code>packages/ui-kit</code>)</td></tr>
  <tr><td nowrap><b>База данных</b></td><td>SQLite с журналированием WAL через better-sqlite3, с цепочкой резервных драйверов — 213 модулей в <code>src/lib/db/</code>, 281 миграция</td></tr>
  <tr><td nowrap><b>Память</b></td><td>Полнотекстовый поиск SQLite FTS5 + векторные эмбеддинги с квантованием int8 и типизированным затуханием; опционально Qdrant</td></tr>
  <tr><td nowrap><b>Схемы</b></td><td>Zod 4 — контракты API и валидация входных и выходных данных инструментов MCP</td></tr>
  <tr><td nowrap><b>Протоколы</b></td><td>MCP (stdio / SSE / Streamable HTTP, 129 инструментов) + A2A v0.3 (JSON-RPC 2.0 + SSE) с совместимостью клиента с A2A v1.0</td></tr>
  <tr><td nowrap><b>Потоковая передача</b></td><td>Server-Sent Events (SSE) + мост WebSocket (<code>/v1/ws</code>)</td></tr>
  <tr><td nowrap><b>Сжатие</b></td><td>15 встроенных движков, включая RTK, Caveman, LLMLingua-2 (ONNX, по умолчанию TinyBERT), headroom и OmniGlyph</td></tr>
  <tr><td nowrap><b>Аутентификация &amp; безопасность</b></td><td>OAuth 2.0 (PKCE) + JWT + ключи API + ограниченная областью действия аутентификация MCP · опциональные входы через Entra ID, OIDC и TOTP · AES-256-GCM при хранении · DOMPurify</td></tr>
  <tr><td nowrap><b>Скрытность</b></td><td>wreq-js — имитация TLS-отпечатков JA3 / JA4, 3-уровневый прокси</td></tr>
  <tr><td nowrap><b>Отказоустойчивость</b></td><td>Автоматический выключатель провайдера, охлаждение соединений, блокировка моделей, экспоненциальная задержка, адаптивный допуск</td></tr>
  <tr><td nowrap><b>Журналирование</b></td><td>pino — структурированные журналы JSON с контекстом запроса</td></tr>
  <tr><td nowrap><b>Тестирование</b></td><td>Средство запуска тестов Node.js + Vitest + Playwright — более 9 500 тестовых файлов в <code>tests/</code> (модульные, интеграционные, E2E, тесты безопасности и экосистемы)</td></tr>
  <tr><td nowrap><b>Платформы</b></td><td>npm (Windows / macOS / Linux) · Docker (linux/amd64, linux/arm64) · Kubernetes (Kustomize + Helm) · настольные системы (Electron) · Android (Termux) · PWA</td></tr>
  <tr><td nowrap><b>CI/CD</b></td><td>GitHub Actions — публикация в npm через Trusted Publishing (OIDC) и публикация образов в Docker Hub при выпуске релиза</td></tr>
  <tr><td nowrap><b>Ссылки</b></td><td><a href="https://omniroute.online">Веб-сайт</a> · <a href="https://www.npmjs.com/package/omniroute">npm</a> · <a href="https://hub.docker.com/r/cheaperinference/omniroute">Docker Hub</a></td></tr>
</table>

<br/>

<a id="documentation"></a>

## Документация

Каждый Markdown-файл в [`docs/`](docs/) за пределами переводов указан ниже, а также документы, находящиеся в других местах репозитория (руководство для участников, журнал изменений, README пакетов и файл OpenAPI). Поисковый индекс находится в [`docs/README.md`](../../README.md). Переводы на 66 языков находятся в [`docs/i18n/`](../README.md).

| Если вы…                                                    | <img width="2000" height="0" alt=""> Сначала прочитайте        | Затем просмотрите                  |
| ----------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------- |
| впервые знакомитесь с OmniRoute                             | [Индекс документации](../../README.md)                         | [13 документов](#docs-start)       |
| разворачиваете сервер или управляете им                     | [Руководство по Docker](docs/guides/DOCKER_GUIDE.md)           | [24 документа](#docs-deploy)       |
| хотите управлять маршрутизацией запросов                    | [Механизм Auto-Combo](docs/routing/AUTO-COMBO.md)              | [20 документов](#docs-routing)     |
| хотите отслеживать расходы и квоты                          | [Отслеживание затрат и расходов](docs/guides/COST_TRACKING.md) | [10 документов](#docs-usage)       |
| подключаете определённого провайдера                        | [Справочник провайдеров](docs/reference/PROVIDER_REFERENCE.md) | [33 документа](#docs-providers)    |
| хотите экономить токены или добавлять контекст              | [Руководство по сжатию](docs/compression/COMPRESSION_GUIDE.md) | [11 документов](#docs-compression) |
| используете инструмент для написания кода или CLI omniroute | [Интеграции CLI](docs/guides/CLI-INTEGRATIONS.md)              | [17 документов](#docs-cli)         |
| разрабатываете приложение на основе API                     | [Справочник API](docs/reference/API_REFERENCE.md)              | [17 документов](#docs-api)         |
| хотите расширить OmniRoute или отслеживать его трафик       | [Маркетплейс плагинов](docs/frameworks/PLUGIN_MARKETPLACE.md)  | [16 документов](#docs-extend)      |
| направляете исходящий трафик через прокси                   | [Руководство по прокси](docs/ops/PROXY_GUIDE.md)               | [6 документов](#docs-network)      |
| проверяете безопасность                                     | [Политика безопасности](SECURITY.md)                           | [17 документов](#docs-security)    |
| хотите понять код                                           | [Архитектура](docs/architecture/ARCHITECTURE.md)               | [10 документов](#docs-internals)   |
| хотите внести свой вклад                                    | [Участие в разработке](CONTRIBUTING.md)                        | [25 документов](#docs-project)     |
| ищете примечания об ассетах                                 | [Значки флагов](../../assets/flags/README.md)                  | [1 документ](#docs-records)        |

<a id="docs-start"></a>

<a id="if-you-are-new-to-omniroute"></a>

### Если вы впервые знакомитесь с OmniRoute

Установите систему, подключите первого провайдера и изучите панель управления. Тема: **Начало работы**.

| Документ                                                                               | <img width="2000" height="0" alt=""> На какой вопрос он отвечает                                 | Файл                                       |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| [Индекс документации](../../README.md)                                                 | Навигационный индекс всего набора документации, сгруппированный по задачам                       | `docs/README.md`                           |
| [Краткое руководство](docs/getting-started/QUICK-START.md)                             | Установить систему, подключить подходящего провайдера и направить IDE на OmniRoute               | `docs/getting-started/QUICK-START.md`      |
| [Руководство по провайдерам](docs/getting-started/PROVIDERS-GUIDE.md)                  | Что такое провайдер и как подключать модели ИИ к OmniRoute                                       | `docs/getting-started/PROVIDERS-GUIDE.md`  |
| [Руководство по бесплатным тарифам](docs/getting-started/FREE-TIERS-GUIDE.md)          | Как работает бесплатный доступ провайдеров и как ответственно комбинировать его                  | `docs/getting-started/FREE-TIERS-GUIDE.md` |
| [Руководство по Auto-Combo](docs/getting-started/AUTO-COMBO-GUIDE.md)                  | Введение для начинающих в выбор OmniRoute модели для каждого запроса                             | `docs/getting-started/AUTO-COMBO-GUIDE.md` |
| [Провайдеры веб-cookie](docs/getting-started/WEB-COOKIE-GUIDE.md)                      | Использовать сервис ИИ через существующую сессию браузера вместо ключа API                       | `docs/getting-started/WEB-COOKIE-GUIDE.md` |
| [Руководство по самостоятельному размещению](../../getting-started/SELF_HOST_GUIDE.md) | Развёртывание на собственном сервере за пять минут с помощью Docker Compose                      | `docs/getting-started/SELF_HOST_GUIDE.md`  |
| [Руководство пользователя](docs/guides/USER_GUIDE.md)                                  | Провайдеры, комбинации, интеграция с CLI и развёртывание                                         | `docs/guides/USER_GUIDE.md`                |
| [Руководство по настройке](docs/guides/SETUP_GUIDE.md)                                 | Все способы установки, настройка инструментов CLI, конфигурация MCP/A2A и регулировка тайм-аутов | `docs/guides/SETUP_GUIDE.md`               |
| [Галерея функций](docs/guides/FEATURES.md)                                             | Наглядный обзор каждого раздела панели управления                                                | `docs/guides/FEATURES.md`                  |
| [Тарифы](docs/guides/TIERS.md)                                                         | Как провайдеры группируются в три экономические категории для маршрутизации                      | `docs/guides/TIERS.md`                     |
| [Устранение неполадок](docs/guides/TROUBLESHOOTING.md)                                 | Распространённые проблемы и способы их устранения, включая предупреждения при установке          | `docs/guides/TROUBLESHOOTING.md`           |
| [Руководство по удалению](docs/guides/UNINSTALL.md)                                    | Полное удаление для каждого способа установки                                                    | `docs/guides/UNINSTALL.md`                 |

<a id="docs-deploy"></a>

<a id="if-you-are-deploying-or-operating-a-server"></a>

### Если вы разворачиваете сервер или управляете им

Запускайте OmniRoute на ноутбуке, VPS, контейнерной платформе или телефоне и настройте его. Тема: **Установка, развёртывание и настройка**.

| <img width="2000" height="0" alt=""> Документ                                  | На какой вопрос отвечает                                                                        | Файл                                      |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Руководство по Docker](docs/guides/DOCKER_GUIDE.md)                           | Запуск Docker, профили Compose, HTTPS через Caddy, туннели и теги образов                       | `docs/guides/DOCKER_GUIDE.md`             |
| [Руководство по Podman](../../../contrib/podman/README.md)                     | Compose в Podman и интеграция Quadlet с systemd, примечания по SELinux                          | `contrib/podman/README.md`                |
| [Пакет для headless Linux VPS](../../../contrib/vps/README.md)                 | Запуск опубликованного образа сервера на Linux VPS без рабочего стола                           | `contrib/vps/README.md`                   |
| [Вспомогательные средства для Windows](../../../contrib/windows/README.md)     | Скрипты для запуска OmniRoute двойным щелчком из исходного дерева Windows                       | `contrib/windows/README.md`               |
| [Развёртывание на виртуальной машине](docs/ops/VM_DEPLOYMENT_GUIDE.md)         | Развёртывание виртуальной машины с nginx и Cloudflare от начала до конца                        | `docs/ops/VM_DEPLOYMENT_GUIDE.md`         |
| [Развёртывание в Fly.io](docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md)                  | Развёртывание в Fly.io с постоянным хранилищем                                                  | `docs/ops/FLY_IO_DEPLOYMENT_GUIDE.md`     |
| [Развёртывание в Kubernetes](../../ops/KUBERNETES_DEPLOYMENT_GUIDE.md)         | Оверлеи Kustomize для k3s и k8s, а также чарт Helm                                              | `docs/ops/KUBERNETES_DEPLOYMENT_GUIDE.md` |
| [Headless-режим](../../guides/HEADLESS.md)                                     | Запуск только прокси `/v1/*` без панели управления                                              | `docs/guides/HEADLESS.md`                 |
| [Руководство по Electron для настольных систем](docs/guides/ELECTRON_GUIDE.md) | Настольное приложение для Windows, macOS и Linux                                                | `docs/guides/ELECTRON_GUIDE.md`           |
| [Исходный код приложения Electron](../../../electron/README.md)                | Как создаётся и упаковывается оболочка настольного приложения                                   | `electron/README.md`                      |
| [Руководство по Termux](docs/guides/TERMUX_GUIDE.md)                           | Запуск OmniRoute в качестве headless-сервера на Android                                         | `docs/guides/TERMUX_GUIDE.md`             |
| [Руководство по PWA](docs/guides/PWA_GUIDE.md)                                 | Установка панели управления как прогрессивного веб-приложения                                   | `docs/guides/PWA_GUIDE.md`                |
| [Локальный Ollama + Docker](../../guides/LOCAL_OLLAMA_DOCKER.md)               | OmniRoute в Docker с Ollama, запущенным на хосте                                                | `docs/guides/LOCAL_OLLAMA_DOCKER.md`      |
| [Docker Model Runner](../../guides/DOCKER_MODEL_RUNNER.md)                     | Использование Docker Model Runner в качестве локального провайдера                              | `docs/guides/DOCKER_MODEL_RUNNER.md`      |
| [Контейнер для входа через браузер](../../../docker/vnc-browser/README.md)     | Изолированный браузер для провайдеров, которым требуется интерактивный вход через веб-интерфейс | `docker/vnc-browser/README.md`            |
| [Удалённый режим](docs/guides/REMOTE-MODE.md)                                  | Управление удалённым OmniRoute из CLI ноутбука с токенами с ограниченной областью действия      | `docs/guides/REMOTE-MODE.md`              |
| [Руководство по туннелям](docs/ops/TUNNELS_GUIDE.md)                           | Публичный доступ к локальному серверу через туннели                                             | `docs/ops/TUNNELS_GUIDE.md`               |
| [Конфигурация Redis для production](docs/ops/REDIS_PRODUCTION_CONFIG.md)       | Необязательный Redis для кэшей, привязки и многокомпонентных конфигураций                       | `docs/ops/REDIS_PRODUCTION_CONFIG.md`     |
| [Руководство по базе данных](docs/ops/DATABASE_GUIDE.md)                       | Схема, миграции и операции с базой данных                                                       | `docs/ops/DATABASE_GUIDE.md`              |
| [SQLite Runtime](docs/ops/SQLITE_RUNTIME.md)                                   | Как драйвер SQLite определяется при запуске                                                     | `docs/ops/SQLITE_RUNTIME.md`              |
| [Переменные окружения](docs/reference/ENVIRONMENT.md)                          | Все переменные `.env` и их значения по умолчанию                                                | `docs/reference/ENVIRONMENT.md`           |
| [Флаги функций](docs/reference/FEATURE_FLAGS.md)                               | Переключатели во время выполнения и способы их изменения                                        | `docs/reference/FEATURE_FLAGS.md`         |
| [Аутентификация управления](docs/guides/MANAGEMENT-AUTH.md)                    | Четыре семейства учётных данных, которые могут авторизовать маршруты управления                 | `docs/guides/MANAGEMENT-AUTH.md`          |
| [Руководство по i18n](docs/guides/I18N.md)                                     | Поддержка 67 языков, процесс перевода и RTL                                                     | `docs/guides/I18N.md`                     |

<a id="docs-routing"></a>

<a id="if-you-want-to-control-how-requests-are-routed"></a>

### Если вы хотите управлять маршрутизацией запросов

Комбинации, стратегии, резервные варианты и три механизма отказоустойчивости. Тема: **Маршрутизация, комбинации и отказоустойчивость**.

| <img width="2000" height="0" alt=""> Документ                                              | На какой вопрос отвечает                                                                      | Файл                                            |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Движок Auto-Combo](docs/routing/AUTO-COMBO.md)                                            | Факторы оценки, стратегии, наборы режимов и самовосстановление                                | `docs/routing/AUTO-COMBO.md`                    |
| [Маршрутизация с приоритетом подписки](docs/routing/SUBSCRIPTION_LADDER.md)                | Предпочтение подключений, включённых в план, перед платными                                   | `docs/routing/SUBSCRIPTION_LADDER.md`           |
| [STRICT_ZERO_COST](docs/routing/STRICT_ZERO_COST.md)                                       | Отклонение любой цели, которая не является подтверждённо бесплатной                           | `docs/routing/STRICT_ZERO_COST.md`              |
| [Движок совместного использования квоты](docs/routing/QUOTA_SHARE.md)                      | Распределение квоты общей учётной записи по времени между ключами                             | `docs/routing/QUOTA_SHARE.md`                   |
| [Предпочтение подключения по API-ключу](../../routing/API_KEY_CONNECTION_PREFERENCE.md)    | Направление каждого проекта к собственной основной учётной записи с резервным вариантом       | `docs/routing/API_KEY_CONNECTION_PREFERENCE.md` |
| [Список разрешённых и запрещённых моделей](docs/routing/MODEL_EXPOSURE_LIST.md)            | Управление моделями, которые рекламирует `/v1/models`                                         | `docs/routing/MODEL_EXPOSURE_LIST.md`           |
| [Интеллект моделей](../../routing/MODEL_INTELLIGENCE.md)                                   | Коллективный сигнал качества ELO, используемый маршрутизацией                                 | `docs/routing/MODEL_INTELLIGENCE.md`            |
| [Маршрутизация рассуждений](docs/routing/REASONING_ROUTING.md)                             | Правила маршрутизации с учётом требований к рассуждениям                                      | `docs/routing/REASONING_ROUTING.md`             |
| [Повтор рассуждений](docs/routing/REASONING_REPLAY.md)                                     | Повторная передача содержимого рассуждений провайдерам, которым оно нужно в последующих ходах | `docs/routing/REASONING_REPLAY.md`              |
| [Детерминированная маршрутизация](../../routing/DETERMINISTIC_ROUTING.md)                  | Детерминированные стратегии для самостоятельной точки входа                                   | `docs/routing/DETERMINISTIC_ROUTING.md`         |
| [Самостоятельно размещаемая точка входа OpenAI](../../routing/SELF_HOSTED_OPENAI_ENTRY.md) | Направление `/v1/chat/completions` на собственные OpenAI-совместимые серверы                  | `docs/routing/SELF_HOSTED_OPENAI_ENTRY.md`      |
| [Допустимые пустые ходы](../../routing/EMPTY_TURNS.md)                                     | Сохранение ходов ассистента без видимого текста                                               | `docs/routing/EMPTY_TURNS.md`                   |
| [Режим хаоса](docs/guides/CHAOS-MODE.md)                                                   | Отправка одной задачи нескольким провайдерам одновременно                                     | `docs/guides/CHAOS-MODE.md`                     |
| [Бюджет рассуждений](docs/guides/THINKING_BUDGET.md)                                       | Перезапись параметров обдумывания и рассуждений клиента при передаче провайдерам              | `docs/guides/THINKING_BUDGET.md`                |
| [Руководство по отказоустойчивости](docs/architecture/RESILIENCE_GUIDE.md)                 | Предохранитель, охлаждение подключения и блокировка модели                                    | `docs/architecture/RESILIENCE_GUIDE.md`         |
| [Адаптивная маршрутизация](docs/architecture/ADAPTIVE_ROUTING.md)                          | События маршрутизации, обратная связь о качестве и объяснимость                               | `docs/architecture/ADAPTIVE_ROUTING.md`         |
| [Линии допуска](docs/architecture/admission-lanes.md)                                      | Две системы линий, условия допуска для каждой и места отправки отчётов                        | `docs/architecture/admission-lanes.md`          |
| [Политика маршрутизации](docs/OMNIROUTE_ROUTING_POLICY.md)                                 | Порядок применения правил распределения, состояния, квоты и задержки                          | `docs/OMNIROUTE_ROUTING_POLICY.md`              |
| [Аварийное переключение провайдера](docs/OMNIROUTE_PROVIDER_FAILOVER.md)                   | Классификация сбоев перед принятием решений о повторной попытке                               | `docs/OMNIROUTE_PROVIDER_FAILOVER.md`           |
| [Передача распределения](docs/OMNIROUTE_ALLOCATION_HANDOFF.md)                             | Распределение и квота провайдера                                                              | `docs/OMNIROUTE_ALLOCATION_HANDOFF.md`          |

<a id="docs-usage"></a>

<a id="if-you-want-to-track-spend-and-quota"></a>

### Если вы хотите отслеживать расходы и квоту

Оценка стоимости, отслеживание квоты, бюджеты команд и данные о бесплатном уровне. Тема: **Использование, квота и стоимость**.

| <img width="2000" height="0" alt=""> Документ                                    | На какой вопрос отвечает                                                    | Файл                                       |
| -------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------ |
| [Отслеживание затрат и расходов](docs/guides/COST_TRACKING.md)                   | Как оценивается, записывается и отображается стоимость запросов             | `docs/guides/COST_TRACKING.md`             |
| [Использование, квоты и расходы](docs/guides/USAGE_QUOTA_GUIDE.md)               | Аналитика использования, карточки квот и ограничения для отдельных ключей   | `docs/guides/USAGE_QUOTA_GUIDE.md`         |
| [Центры затрат команды](../../guides/TEAM_COST_CENTERS.md)                       | Объединение ключей под одним владельцем биллинга с общими бюджетами         | `docs/guides/TEAM_COST_CENTERS.md`         |
| [Шаблоны ключей](../../guides/KEY-TEMPLATES.md)                                  | Повторно используемые снимки настроек API-ключей без секретов               | `docs/guides/KEY-TEMPLATES.md`             |
| [Отчётность по кэшированным входным данным](../../ops/CACHED_INPUT_REPORTING.md) | Как токены чтения из кэша отображаются в аналитике                          | `docs/ops/CACHED_INPUT_REPORTING.md`       |
| [Телеметрия квот](docs/OMNIROUTE_QUOTA_TELEMETRY.md)                             | Телеметрия квот провайдера и учёт                                           | `docs/OMNIROUTE_QUOTA_TELEMETRY.md`        |
| [Бесплатные уровни и бюджет бесплатных токенов](docs/reference/FREE_TIERS.md)    | 34 пулов с опубликованной квотой и 369 строк каталога со свободным доступом | `docs/reference/FREE_TIERS.md`             |
| [Рейтинги бесплатных провайдеров](docs/guides/FREE_PROVIDER_RANKINGS.md)         | Рейтинги Arena ELO и надёжность бесплатных провайдеров при реальном трафике | `docs/guides/FREE_PROVIDER_RANKINGS.md`    |
| [Мониторинг и наблюдаемость](docs/ops/MONITORING_GUIDE.md)                       | Эндпоинты состояния, метрики и журналы                                      | `docs/ops/MONITORING_GUIDE.md`             |
| [Навигация по мониторингу и затратам](docs/architecture/MONITORING_SECTIONS.md)  | Структура страниц мониторинга и затрат                                      | `docs/architecture/MONITORING_SECTIONS.md` |

<a id="docs-providers"></a>

<a id="if-you-are-connecting-a-specific-provider"></a>

### Если вы подключаете конкретного провайдера

Каталог провайдеров и руководства для провайдеров со специальными требованиями к настройке. Тема: **Провайдеры**.

| <img width="2000" height="0" alt=""> Документ                                        | На какой вопрос отвечает                                                            | Файл                                               |
| ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------- |
| [Справочник провайдеров](docs/reference/PROVIDER_REFERENCE.md)                       | Сгенерированный каталог всех зарегистрированных провайдеров                         | `docs/reference/PROVIDER_REFERENCE.md`             |
| [Удалённые провайдеры](docs/reference/REMOVED_PROVIDERS.md)                          | Провайдеры, удалённые по запросу их операторов                                      | `docs/reference/REMOVED_PROVIDERS.md`              |
| [Манифест плагина провайдера](docs/reference/PROVIDER_PLUGIN_MANIFEST.md)            | Манифест возможностей провайдера в формате, безопасном для JSON                     | `docs/reference/PROVIDER_PLUGIN_MANIFEST.md`       |
| [Claude Code (OAuth)](../../providers/CLAUDE_CODE.md)                                | Использование моделей Claude через аккаунт Claude Code                              | `docs/providers/CLAUDE_CODE.md`                    |
| [Токен настройки Claude Code](../../providers/CLAUDE_CODE_SETUP_TOKEN.md)            | Подключение с помощью токена `claude setup-token`                                   | `docs/providers/CLAUDE_CODE_SETUP_TOKEN.md`        |
| [Claude Web](docs/providers/CLAUDE_WEB.md)                                           | Запросы в формате OpenAI через аутентифицированную сессию claude.ai                 | `docs/providers/CLAUDE_WEB.md`                     |
| [ChatGPT Web (Codex)](docs/providers/CHATGPT_WEB.md)                                 | Передача ходов Codex Responses через ChatGPT Web                                    | `docs/providers/CHATGPT_WEB.md`                    |
| [Постоянный профиль CDP для ChatGPT Web](../../guides/CHATGPT-WEB-PERSISTENT-CDP.md) | Повторное использование постоянного профиля Chrome DevTools                         | `docs/guides/CHATGPT-WEB-PERSISTENT-CDP.md`        |
| [Провайдер Codex App-Server](docs/guides/CODEX-APP-SERVER-PROVIDER.md)               | Два способа использования OpenAI Codex через OmniRoute                              | `docs/guides/CODEX-APP-SERVER-PROVIDER.md`         |
| [GitHub Copilot](../../providers/GITHUB-COPILOT.md)                                  | Экспериментальный провайдер Copilot и связанные с его политикой ограничения         | `docs/providers/GITHUB-COPILOT.md`                 |
| [Microsoft 365 Copilot](docs/providers/COPILOT-M365.md)                              | Запросы в формате OpenAI через Microsoft 365 Copilot                                | `docs/providers/COPILOT-M365.md`                   |
| [API-ключ и CLI Cursor](docs/providers/CURSOR-API-KEY-AND-CLI.md)                    | Использование Cursor через OmniRoute без сессии IDE                                 | `docs/providers/CURSOR-API-KEY-AND-CLI.md`         |
| [Cursor в Docker](docs/providers/CURSOR-DOCKER.md)                                   | Настройка провайдера Cursor при работе OmniRoute в контейнере                       | `docs/providers/CURSOR-DOCKER.md`                  |
| [Генерация изображений в Cursor](docs/providers/CURSOR_IMAGE.md)                     | Изображения по тарифу Cursor через `/v1/images/generations`                         | `docs/providers/CURSOR_IMAGE.md`                   |
| [Zed в Docker](docs/providers/ZED-DOCKER.md)                                         | Импорт аккаунта Zed при работе OmniRoute в контейнере                               | `docs/providers/ZED-DOCKER.md`                     |
| [Подключение Antigravity](docs/guides/ANTIGRAVITY-ONBOARDING.md)                     | Подключение аккаунтов Google One AI (Antigravity)                                   | `docs/guides/ANTIGRAVITY-ONBOARDING.md`            |
| [Настройка Kiro](docs/guides/KIRO_SETUP.md)                                          | Добавление аккаунтов Kiro (помощник разработчика на базе AWS)                       | `docs/guides/KIRO_SETUP.md`                        |
| [AgentRouter](docs/providers/AGENTROUTER.md)                                         | Настройка совместимого с Anthropic ретранслятора AgentRouter                        | `docs/providers/AGENTROUTER.md`                    |
| [Семейства Alibaba и Qwen](docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md)         | Принцип разделения семейств провайдеров Alibaba и Qwen                              | `docs/providers/ALIBABA-QWEN-PROVIDER-FAMILIES.md` |
| [ChatPlayground](../../providers/CHATPLAYGROUND.md)                                  | Маршрутизация через конечные точки Azure, LMSYS и Perplexity сервиса ChatPlayground | `docs/providers/CHATPLAYGROUND.md`                 |
| [Demon Route](../../providers/DEMON_ROUTE.md)                                        | Размещённый внешним оператором шлюз, совместимый с OpenAI                           | `docs/providers/DEMON_ROUTE.md`                    |
| [MiniMax Code](../../providers/MINIMAX_CODE.md)                                      | Маршрутизация чата через управляемый шлюз подписки MiniMax                          | `docs/providers/MINIMAX_CODE.md`                   |
| [Replicate и Cerebrium](../../providers/REPLICATE-CEREBRIUM.md)                      | Провайдеры чата, добавленные из каталога Free-LLM                                   | `docs/providers/REPLICATE-CEREBRIUM.md`            |
| [Медиа Grok Build через OAuth](../../providers/grok-cli-media.md)                    | Изображения, видео и речь через подключение Grok Build                              | `docs/providers/grok-cli-media.md`                 |
| [Генерация изображений Grok](../../guides/GROK_IMAGES.md)                            | Изображения Grok через `/v1/images/generations`                                     | `docs/guides/GROK_IMAGES.md`                       |
| [Ввод изображений в ZCode](../../ops/ZCODE_IMAGES.md)                                | Нативные блоки изображений для исполнителя ZCode                                    | `docs/ops/ZCODE_IMAGES.md`                         |
| [Devin Claude Bridge](docs/DEVIN_CLAUDE_BRIDGE.md)                                   | Запуск реальной среды выполнения Claude Code через эндпоинт Anthropic OmniRoute     | `docs/DEVIN_CLAUDE_BRIDGE.md`                      |
| [нативные API fal](../../integrations/FAL_NATIVE.md)                                 | Мультимодальные API моделей fal с возможностью выбора                               | `docs/integrations/FAL_NATIVE.md`                  |
| [Пользовательские узлы JSON API](docs/guides/CUSTOM_JSON_API.md)                     | Подключение JSON-эндпоинтов, не использующих формат OpenAI                          | `docs/guides/CUSTOM_JSON_API.md`                   |
| [Импорт провайдеров из CSV или JSON](docs/providers/CSV-IMPORT.md)                   | Создание множества подключений по API-ключу из одного файла                         | `docs/providers/CSV-IMPORT.md`                     |
| [Расширение Browser Session Sync](../../guides/SESSION-SYNC-EXTENSION.md)            | Синхронизация сеансов веб-провайдеров                                               | `docs/guides/SESSION-SYNC-EXTENSION.md`            |
| [Исходный код расширения Session Sync](../../../contrib/session-sync/README.md)      | Расширение Chrome и loopback-мост для синхронизации файлов cookie сеансов           | `contrib/session-sync/README.md`                   |
| [Проверка пользовательской модели](../../guides/MODEL-VALIDATION.md)                 | `omniroute models test-add` перед добавлением модели                                | `docs/guides/MODEL-VALIDATION.md`                  |

<a id="docs-compression"></a>

<a id="if-you-want-to-save-tokens-or-add-context"></a>

### Если вы хотите экономить токены или добавлять контекст

Механизмы сжатия промптов, источники контекста и постоянная память. Тема: **Сжатие, контекст и память**.

| <img width="2000" height="0" alt=""> Документ                                  | На какой вопрос отвечает                                                                     | Файл                                             |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| [Руководство по сжатию](docs/compression/COMPRESSION_GUIDE.md)                 | Режимы, триггеры и конвейер проактивного сжатия                                              | `docs/compression/COMPRESSION_GUIDE.md`          |
| [Механизмы сжатия](docs/compression/COMPRESSION_ENGINES.md)                    | Контракты механизмов, многослойные конвейеры и интерфейсы dashboard/API/MCP                  | `docs/compression/COMPRESSION_ENGINES.md`        |
| [Сжатие RTK](docs/compression/RTK_COMPRESSION.md)                              | Сжатие вывода команд, фильтры и восстановление необработанного вывода                        | `docs/compression/RTK_COMPRESSION.md`            |
| [Формат правил сжатия](docs/compression/COMPRESSION_RULES_FORMAT.md)           | Схемы JSON-пакетов правил для Caveman и RTK                                                  | `docs/compression/COMPRESSION_RULES_FORMAT.md`   |
| [Языковые пакеты сжатия](docs/compression/COMPRESSION_LANGUAGE_PACKS.md)       | Определение языка и создание пакетов правил Caveman                                          | `docs/compression/COMPRESSION_LANGUAGE_PACKS.md` |
| [Расширение сжатия](docs/compression/EXTENDING_COMPRESSION.md)                 | Добавление собственного механизма или шага в конвейер                                        | `docs/compression/EXTENDING_COMPRESSION.md`      |
| [Делегированное редактирование контекста](docs/compression/CONTEXT_EDITING.md) | Управление контекстом только Claude, делегированное Anthropic                                | `docs/compression/CONTEXT_EDITING.md`            |
| [Память](docs/frameworks/MEMORY.md)                                            | Постоянная память диалогов с использованием FTS5 и векторов                                  | `docs/frameworks/MEMORY.md`                      |
| [Контекст из локального корпуса](docs/frameworks/LOCAL_CORPUS_CONTEXT.md)      | Предоставление содержимого одного одобренного каталога текстовых файлов в качестве контекста | `docs/frameworks/LOCAL_CORPUS_CONTEXT.md`        |
| [Контекст Notion](docs/frameworks/NOTION_CONTEXT.md)                           | Использование рабочего пространства Notion в качестве источника контекста                    | `docs/frameworks/NOTION_CONTEXT.md`              |
| [Контекст Obsidian](docs/frameworks/OBSIDIAN_CONTEXT.md)                       | Использование хранилища Obsidian в качестве источника контекста                              | `docs/frameworks/OBSIDIAN_CONTEXT.md`            |

<a id="docs-cli"></a>

<a id="if-you-use-a-coding-tool-or-the-omniroute-cli"></a>

### Если вы используете инструмент для программирования или CLI omniroute

Настройка CLI для программирования и редакторов, а также использование команды `omniroute`. Тема: **Инструменты CLI и агенты программирования**.

| <img width="2000" height="0" alt=""> Документ                                 | На какие вопросы отвечает                                              | Файл                                          |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------- |
| [Интеграции CLI](docs/guides/CLI-INTEGRATIONS.md)                             | `setup-*`, `configure` и `run` для каждого поддерживаемого инструмента | `docs/guides/CLI-INTEGRATIONS.md`             |
| [Справочник инструментов CLI](docs/reference/CLI-TOOLS.md)                    | Примечания по настройке для CLI и редакторов разработки                | `docs/reference/CLI-TOOLS.md`                 |
| [Конфигурация Claude Code](docs/guides/CLAUDE-CODE-CONFIGURATION.md)          | Подключение Claude Code к локальному или удалённому OmniRoute          | `docs/guides/CLAUDE-CODE-CONFIGURATION.md`    |
| [Конфигурация Codex CLI](docs/guides/CODEX-CLI-CONFIGURATION.md)              | Использование Codex CLI с OmniRoute в качестве серверной части         | `docs/guides/CODEX-CLI-CONFIGURATION.md`      |
| [Интеграция OpenCode](docs/frameworks/OPENCODE.md)                            | Как OpenCode читает каталог OmniRoute                                  | `docs/frameworks/OPENCODE.md`                 |
| [Плагин OpenCode v2](docs/guides/OPENCODE-V2-PLUGIN.md)                       | Установка и настройка `@omniroute/opencode-plugin-v2`                  | `docs/guides/OPENCODE-V2-PLUGIN.md`           |
| [пакет opencode-plugin-v2](../../../@omniroute/opencode-plugin-v2/README.md)  | README пакета для плагина OpenCode v2                                  | `@omniroute/opencode-plugin-v2/README.md`     |
| [пакет opencode-plugin](../../../@omniroute/opencode-plugin/README.md)        | README пакета для плагина OpenCode v1                                  | `@omniroute/opencode-plugin/README.md`        |
| [пакет opencode-provider](../../../@omniroute/opencode-provider/README.md)    | Устаревший генератор конфигурации для OpenCode                         | `@omniroute/opencode-provider/README.md`      |
| [Идентификатор сессии OpenCode](../../reference/OPENCODE-SESSION-IDENTITY.md) | Как идентификаторы бесед OpenCode сохраняются между ходами             | `docs/reference/OPENCODE-SESSION-IDENTITY.md` |
| [VS Code Copilot Chat (OmniCopilot)](docs/guides/VSCODE-COPILOT.md)           | Модели OmniRoute в стандартном средстве выбора Copilot Chat в VS Code  | `docs/guides/VSCODE-COPILOT.md`               |
| [CLI Companion](../../guides/CLI-COMPANION.md)                                | Компаньон панели мониторинга CLI только для копирования                | `docs/guides/CLI-COMPANION.md`                |
| [Каталог моделей CLI](../../guides/CLI-MANUAL-MODELS.md)                      | Чтение каталога и управление метаданными моделей вручную из CLI        | `docs/guides/CLI-MANUAL-MODELS.md`            |
| [Контракты запуска CLI](docs/guides/CLI-LAUNCH-CONTRACTS.md)                  | Общий манифест для идентификаторов CLI, запуска и конфигурации         | `docs/guides/CLI-LAUNCH-CONTRACTS.md`         |
| [Дымовые тесты CLI](../../guides/CLI-SMOKE-TESTS.md)                          | Изолированный тестовый стенд для установленных CLI разработки          | `docs/guides/CLI-SMOKE-TESTS.md`              |
| [Предпросмотр конфигурации CLI](../../security/CLI-CONFIGURATION.md)          | Как авторизуются предпросмотр и запись конфигурации                    | `docs/security/CLI-CONFIGURATION.md`          |
| [Токен идентификатора компьютера CLI](docs/security/CLI_TOKEN.md)             | Как команды CLI проходят аутентификацию в локальном API управления     | `docs/security/CLI_TOKEN.md`                  |

<a id="docs-api"></a>

<a id="if-you-are-building-against-the-api"></a>

### Если вы создаёте приложение для работы с API

HTTP API, OpenAPI, MCP, A2A, ACP и облачные агенты. Тема: **API и протоколы агентов**.

| <img width="2000" height="0" alt=""> Документ                                 | На какой вопрос отвечает                                                            | Файл                                       |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------ |
| [Справочник API](docs/reference/API_REFERENCE.md)                             | Публичная поверхность `/v1` и наиболее часто используемые конечные точки управления | `docs/reference/API_REFERENCE.md`          |
| [Спецификация OpenAPI](../../openapi.yaml)                                    | Машиночитаемая спецификация OpenAPI 3.1                                             | `docs/openapi.yaml`                        |
| [Совместимость с OpenAI](../../reference/OPENAI_COMPATIBILITY.md)             | Клиентский API в формате OpenAI по адресу `/v1`                                     | `docs/reference/OPENAI_COMPATIBILITY.md`   |
| [Руководство по эксплуатации Embeddings](docs/reference/EMBEDDINGS.md)        | Заметки для оператора по `POST /v1/embeddings`                                      | `docs/reference/EMBEDDINGS.md`             |
| [Примеры кода для быстрого старта](../../../examples/quickstart/README.md)    | Скрипты на Python, Node.js, PHP и cURL для копирования и вставки                    | `examples/quickstart/README.md`            |
| [Стратегия серверной части Relay](docs/reference/RELAY_BACKEND_STRATEGY.md)   | Три режима Relay для `/api/v1/relay/chat/completions`                               | `docs/reference/RELAY_BACKEND_STRATEGY.md` |
| [Устранение неполадок Relay](docs/reference/RELAY_TROUBLESHOOTING.md)         | Проблемы Relay в Vercel, Deno и Cloudflare                                          | `docs/reference/RELAY_TROUBLESHOOTING.md`  |
| [Руководство по MCP Server](docs/frameworks/MCP-SERVER.md)                    | Установка, транспорты и справочник по 129 инструментам                              | `docs/frameworks/MCP-SERVER.md`            |
| [README сервера MCP](../../../open-sse/mcp-server/README.md)                  | Инструменты MCP, конфигурации IDE, клиенты Python/TS/Go                             | `open-sse/mcp-server/README.md`            |
| [MarkItDown MCP](../../integrations/MARKITDOWN_MCP.md)                        | Интеграция MCP-сервера преобразования документов в Markdown                         | `docs/integrations/MARKITDOWN_MCP.md`      |
| [Индекс интеграций](../../integrations/README.md)                             | Внешние сервисы и инструменты, интегрируемые с OmniRoute                            | `docs/integrations/README.md`              |
| [Руководство по A2A Server](docs/frameworks/A2A-SERVER.md)                    | Карточка агента, задачи, навыки и потоковая передача                                | `docs/frameworks/A2A-SERVER.md`            |
| [README A2A Server](../../../src/lib/a2a/README.md)                           | Протокол JSON-RPC 2.0, навыки и управление задачами                                 | `src/lib/a2a/README.md`                    |
| [Руководство по протоколам агентов](docs/frameworks/AGENT_PROTOCOLS_GUIDE.md) | Когда использовать A2A, ACP или облачных агентов                                    | `docs/frameworks/AGENT_PROTOCOLS_GUIDE.md` |
| [ACP](docs/frameworks/ACP.md)                                                 | Реестр протокола Agent Client и средства запуска CLI                                | `docs/frameworks/ACP.md`                   |
| [Облачные агенты](docs/frameworks/CLOUD_AGENT.md)                             | Координация Codex Cloud, Cursor, Devin и Jules                                      | `docs/frameworks/CLOUD_AGENT.md`           |
| [AgentBridge](docs/frameworks/AGENTBRIDGE.md)                                 | Перенаправление HTTPS-трафика агентов IDE через OmniRoute                           | `docs/frameworks/AGENTBRIDGE.md`           |

<a id="docs-extend"></a>

<a id="if-you-want-to-extend-omniroute-or-watch-its-traffic"></a>

### Если вы хотите расширить OmniRoute или отслеживать его трафик

Плагины, навыки, встроенные сервисы, вебхуки, экспорты и студии. Тема: **Расширение и наблюдение**.

| <img width="2000" height="0" alt=""> Документ                           | На какой вопрос отвечает                                                          | Файл                                     |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------- |
| [Маркетплейс плагинов](docs/frameworks/PLUGIN_MARKETPLACE.md)           | Автономные серверные плагины и способы их установки                               | `docs/frameworks/PLUGIN_MARKETPLACE.md`  |
| [Система плагинов CLI](docs/frameworks/PLUGINS.md)                      | Расширение CLI `omniroute` с помощью плагинов `omniroute-cmd-*`                   | `docs/frameworks/PLUGINS.md`             |
| [SDK плагинов](docs/frameworks/PLUGIN_SDK.md)                           | Справочник API плагинов                                                           | `docs/frameworks/PLUGIN_SDK.md`          |
| [Пример плагина Langfuse](../../../examples/plugins/langfuse/README.md) | Создание трассировок Langfuse для каждого маршрутизируемого запроса на выполнение | `examples/plugins/langfuse/README.md`    |
| [Фреймворк навыков](docs/frameworks/SKILLS.md)                          | Повторно используемые возможности для моделей и операторов                        | `docs/frameworks/SKILLS.md`              |
| [Каталог навыков агентов](docs/frameworks/AGENT-SKILLS.md)              | Файлы SKILL.md, обучающие агентов использовать OmniRoute                          | `docs/frameworks/AGENT-SKILLS.md`        |
| [Встроенные сервисы](docs/frameworks/EMBEDDED-SERVICES.md)              | Вспомогательные инструменты, которые OmniRoute устанавливает и контролирует       | `docs/frameworks/EMBEDDED-SERVICES.md`   |
| [Бэкенды маршрутизатора](docs/architecture/ROUTER_BACKENDS.md)          | Контракт для нативных бэкендов, Bifrost, CLIProxy и других бэкендов               | `docs/architecture/ROUTER_BACKENDS.md`   |
| [Вебхуки](docs/frameworks/WEBHOOKS.md)                                  | HTTP-вебхуки для событий платформы                                                | `docs/frameworks/WEBHOOKS.md`            |
| [Экспорт журналов](docs/frameworks/LOG-EXPORT.md)                       | Непрерывный экспорт журналов вызовов в хранилища аналитики                        | `docs/frameworks/LOG-EXPORT.md`          |
| [Оценки](docs/frameworks/EVALS.md)                                      | Сравнительное тестирование маршрутизации и качества моделей                       | `docs/frameworks/EVALS.md`               |
| [Инспектор трафика](docs/frameworks/TRAFFIC_INSPECTOR.md)               | Отладчик HTTPS-трафика с поддержкой LLM                                           | `docs/frameworks/TRAFFIC_INSPECTOR.md`   |
| [Студия Playground](docs/frameworks/PLAYGROUND_STUDIO.md)               | Площадка в панели управления                                                      | `docs/frameworks/PLAYGROUND_STUDIO.md`   |
| [Студия инструментов поиска](docs/frameworks/SEARCH_TOOLS_STUDIO.md)    | Провайдеры веб-поиска и получения данных в одной студии                           | `docs/frameworks/SEARCH_TOOLS_STUDIO.md` |
| [Radar](docs/frameworks/RADAR.md)                                       | Накладываемый каталог бесплатных моделей с подписыванием, подключаемый по желанию | `docs/frameworks/RADAR.md`               |
| [Геймификация](docs/frameworks/GAMIFICATION.md)                         | Локальные XP, серии дней и таблицы лидеров                                        | `docs/frameworks/GAMIFICATION.md`        |

<a id="docs-network"></a>

<a id="if-you-route-upstream-traffic-through-proxies"></a>

### Если вы маршрутизируете исходящий трафик через прокси

Исходящие прокси, пулы прокси и средства управления выходным трафиком. Тема: **Прокси и сеть**.

| <img width="2000" height="0" alt=""> Документ                                  | На какой вопрос отвечает                                          | Файл                                 |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------- | ------------------------------------ |
| [Руководство по прокси](docs/ops/PROXY_GUIDE.md)                               | Прокси HTTP, HTTPS и SOCKS5 для исходящего трафика                | `docs/ops/PROXY_GUIDE.md`            |
| [Массовый импорт именованных прокси](../../ops/PROXY_BULK_IMPORT.md)           | Одновременная вставка множества именованных прокси                | `docs/ops/PROXY_BULK_IMPORT.md`      |
| [Трафик данных через прокси](../../ops/PROXY_PAYLOAD_TRAFFIC.md)               | Счетчики входящего и исходящего трафика данных для каждого прокси | `docs/ops/PROXY_PAYLOAD_TRAFFIC.md`  |
| [Настройка локального proxy-core](../../routing/PROXY_CORE_CONFIG.md)          | Создание конфигурации локального ядра из подписки                 | `docs/routing/PROXY_CORE_CONFIG.md`  |
| [API бесплатных прокси](docs/reference/FREE_PROXIES_API.md)                    | Подобранный пул бесплатных прокси и его API                       | `docs/reference/FREE_PROXIES_API.md` |
| [Политика семейства IP для исходящего трафика](docs/security/EGRESS_POLICY.md) | Принудительный выбор IPv4 или IPv6 для каждого прокси             | `docs/security/EGRESS_POLICY.md`     |

<a id="docs-security"></a>

<a id="if-you-are-reviewing-security"></a>

### Если вы проверяете безопасность

Аутентификация, защитные механизмы, усиление безопасности и цепочка поставок. Тема: **Безопасность и соответствие требованиям**.

| <img width="2000" height="0" alt=""> Документ                               | На какой вопрос отвечает                                                      | Файл                                      |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------- |
| [Политика безопасности](SECURITY.md)                                        | Сообщение об уязвимостях и поддерживаемые версии                              | `SECURITY.md`                             |
| [Ограничения безопасности](docs/security/GUARDRAILS.md)                     | PII, защита от prompt injection и ограничения модальностей                    | `docs/security/GUARDRAILS.md`             |
| [Модель авторизации Inference](../../security/INFERENCE_AUTH_POSTURE.md)    | Как ограничивается доступ к `/v1/models` и конечным точкам inference          | `docs/security/INFERENCE_AUTH_POSTURE.md` |
| [Руководство по авторизации](docs/architecture/AUTHZ_GUIDE.md)              | Учитывающий маршруты отказоустойчивый конвейер авторизации                    | `docs/architecture/AUTHZ_GUIDE.md`        |
| [Уровни защиты маршрутов](docs/security/ROUTE_GUARD_TIERS.md)               | Три уровня защиты маршрутов управления                                        | `docs/security/ROUTE_GUARD_TIERS.md`      |
| [Entra ID SSO](../../security/ENTRA_SSO.md)                                 | Токены Microsoft Entra ID для API клиента                                     | `docs/security/ENTRA_SSO.md`              |
| [CORS](docs/security/CORS.md)                                               | Какие источники браузера могут читать ответы                                  | `docs/security/CORS.md`                   |
| [Соответствие требованиям и аудит](docs/security/COMPLIANCE.md)             | Аудиторские записи для административных действий и действий провайдеров       | `docs/security/COMPLIANCE.md`             |
| [Руководство по скрытности](docs/security/STEALTH_GUIDE.md)                 | Обработка отпечатков TLS и заголовков                                         | `docs/security/STEALTH_GUIDE.md`          |
| [Расшифровка MITM TPROXY](docs/security/MITM-TPROXY-DECRYPT.md)             | Прозрачный перехват для CLI, игнорирующих настройки прокси                    | `docs/security/MITM-TPROXY-DECRYPT.md`    |
| [Обнаружение блокировок](docs/security/BAN_DETECTION.md)                    | Обнаружение блокировок аккаунтов по ошибкам вышестоящего сервера              | `docs/security/BAN_DETECTION.md`          |
| [AgentRouter WAF](docs/security/AGENTROUTER_WAF.md)                         | Фильтр содержимого на основе ключевых слов на вышестоящем сервере agentrouter | `docs/security/AGENTROUTER_WAF.md`        |
| [Санитизация ошибок](docs/security/ERROR_SANITIZATION.md)                   | Исключение трассировок стека из ответов                                       | `docs/security/ERROR_SANITIZATION.md`     |
| [Публичные учётные данные](docs/security/PUBLIC_CREDS.md)                   | Как встраиваются публичные значения OAuth                                     | `docs/security/PUBLIC_CREDS.md`           |
| [Цепочка поставок](docs/security/SUPPLY_CHAIN.md)                           | Проверки происхождения и целостности для npm и Docker                         | `docs/security/SUPPLY_CHAIN.md`           |
| [Результаты проверки Socket.dev](docs/security/SOCKET_DEV_FINDINGS.md)      | Аттестация сопровождающего по результатам проверки цепочки поставок           | `docs/security/SOCKET_DEV_FINDINGS.md`    |
| [Базовый уровень безопасности LTS](../../security/LTS_SECURITY_BASELINE.md) | Подготовка к обеспечению безопасности для ветки LTS v3.9.x                    | `docs/security/LTS_SECURITY_BASELINE.md`  |

<a id="docs-internals"></a>

<a id="if-you-want-to-understand-the-code"></a>

### Если вы хотите разобраться в коде

Как устроена система и как её изменять. Тема: **Архитектура и внутреннее устройство**.

| <img width="2000" height="0" alt=""> Документ                                         | На какой вопрос отвечает                                               | Файл                                                |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------- |
| [Архитектура](docs/architecture/ARCHITECTURE.md)                                      | Архитектура системы, поток данных и внутреннее устройство              | `docs/architecture/ARCHITECTURE.md`                 |
| [Документация по кодовой базе](docs/architecture/CODEBASE_DOCUMENTATION.md)           | Обзор существующего в репозитории                                      | `docs/architecture/CODEBASE_DOCUMENTATION.md`       |
| [Карта репозитория](docs/architecture/REPOSITORY_MAP.md)                              | Где находится каждая часть кода                                        | `docs/architecture/REPOSITORY_MAP.md`               |
| [Архитектура open-sse](docs/frameworks/OPEN_SSE_ARCHITECTURE.md)                      | Рабочая область механизма потоковой передачи                           | `docs/frameworks/OPEN_SSE_ARCHITECTURE.md`          |
| [Сценарии модификации](../../architecture/MODIFICATION_SCENARIOS.md)                  | Пошаговые инструкции для распространённых изменений                    | `docs/architecture/MODIFICATION_SCENARIOS.md`       |
| [Система дизайна](docs/architecture/DESIGN_SYSTEM.md)                                 | Визуальная идентичность и поставляемый UI-kit                          | `docs/architecture/DESIGN_SYSTEM.md`                |
| [ADR границы постоянного хранения](docs/architecture/persistence-backend-boundary.md) | Подключаемое постоянное хранение за `src/lib/db/`                      | `docs/architecture/persistence-backend-boundary.md` |
| [Решения по кластерам](docs/architecture/cluster-decisions.md)                        | Предложение по необязательным профилям sidecar                         | `docs/architecture/cluster-decisions.md`            |
| [OmniRoute и альтернативы](docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md)              | Сравнение функций с другими маршрутизаторами с открытым исходным кодом | `docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md`      |
| [Диаграммы](../../diagrams/README.md)                                                 | Исходные файлы Mermaid и экспортированные SVG                          | `docs/diagrams/README.md`                           |

<a id="docs-project"></a>

<a id="if-you-want-to-contribute"></a>

### Если вы хотите внести вклад

Как изменения попадают в проект и как создаются релизы. Тема: **Участие в разработке, качество и релизы**.

| <img width="2000" height="0" alt=""> Документ                                           | На какой вопрос отвечает                                            | Файл                                             |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------ |
| [Участие в разработке](CONTRIBUTING.md)                                                 | Настройка среды разработки и рекомендации                           | `CONTRIBUTING.md`                                |
| [Кодекс поведения](CODE_OF_CONDUCT.md)                                                  | Соглашение для участников                                           | `CODE_OF_CONDUCT.md`                             |
| [Журнал изменений](CHANGELOG.md)                                                        | История выпусков по версиям                                         | `CHANGELOG.md`                                   |
| [Дорожная карта](../../../ROADMAP.md)                                                   | Запланированные этапы до v3.9.0 LTS и далее                         | `ROADMAP.md`                                     |
| [Среда разработчика](docs/DEVELOPER-ENVIRONMENT.md)                                     | Поведение локального `.env` и секретов при разработке               | `docs/DEVELOPER-ENVIRONMENT.md`                  |
| [Оптимальный путь участия](docs/ops/CONTRIBUTION_GOLDEN_PATH.md)                        | Минимальный надежный цикл разработки для PR                         | `docs/ops/CONTRIBUTION_GOLDEN_PATH.md`           |
| [Модель ветвления и выпусков](docs/ops/BRANCHING_MODEL.md)                              | Куда направлять PR и что означают `main` и теги                     | `docs/ops/BRANCHING_MODEL.md`                    |
| [Изоляция рабочих деревьев](../../ops/WORKTREE_ISOLATION.md)                            | Одно рабочее дерево и одна ветка на задачу                          | `docs/ops/WORKTREE_ISOLATION.md`                 |
| [Жесткие правила](../../ops/HARD_RULES_DETAIL.md)                                       | Полный текст и обоснование жестких правил проекта                   | `docs/ops/HARD_RULES_DETAIL.md`                  |
| [Защита ветки main](docs/ops/BRANCH_PROTECTION_MAIN.md)                                 | Обязательные параметры защиты                                       | `docs/ops/BRANCH_PROTECTION_MAIN.md`             |
| [Omni Queue](../../ops/OMNI_QUEUE.md)                                                   | Собственная очередь слияния проекта                                 | `docs/ops/OMNI_QUEUE.md`                         |
| [Руководство по merge train](docs/ops/MERGE_TRAIN.md)                                   | Очередь слияния и процедура ручного merge train                     | `docs/ops/MERGE_TRAIN.md`                        |
| [Очередь интеграции Relay](../../ops/RELAY_INTEGRATION_QUEUE.md)                        | Правило очереди с добровольным включением для готовых интеграций    | `docs/ops/RELAY_INTEGRATION_QUEUE.md`            |
| [Контрольные точки качества](docs/architecture/QUALITY_GATES.md)                        | Каждая контрольная точка качества CI                                | `docs/architecture/QUALITY_GATES.md`             |
| [Руководство по контрольным точкам качества](docs/ops/QUALITY_GATE_PLAYBOOK.md)         | Руководство по оценке и воспроизведению системы контрольных точек   | `docs/ops/QUALITY_GATE_PLAYBOOK.md`              |
| [Соглашение о свидетельствах качества](../../architecture/QUALITY_EVIDENCE_CONTRACT.md) | Версионируемый формат отчета о приемке выпуска                      | `docs/architecture/QUALITY_EVIDENCE_CONTRACT.md` |
| [План покрытия](docs/ops/COVERAGE_PLAN.md)                                              | Стратегия покрытия тестами                                          | `docs/ops/COVERAGE_PLAN.md`                      |
| [Предупреждения сборки](../../ops/BUILD_WARNINGS.md)                                    | Ожидаемые предупреждения сборки и устранение проблем с Bun          | `docs/ops/BUILD_WARNINGS.md`                     |
| [Контрольный список выпуска](docs/ops/RELEASE_CHECKLIST.md)                             | Шаги проверки перед выпуском                                        | `docs/ops/RELEASE_CHECKLIST.md`                  |
| [Release-Green](docs/ops/RELEASE_GREEN.md)                                              | Поддержание очереди и ветки выпуска в рабочем состоянии             | `docs/ops/RELEASE_GREEN.md`                      |
| [Стратегия выпуска](../../ops/RELEASE_STRATEGY.md)                                      | Ветка LTS, каналы и метки                                           | `docs/ops/RELEASE_STRATEGY.md`                   |
| [3.9.0 LTS GO/NO-GO](../../ops/LTS_GO_NO_GO.md)                                         | Контрольный список решения сопровождающего в конце v3.8.59          | `docs/ops/LTS_GO_NO_GO.md`                       |
| [Базовый показатель производительности](../../ops/PERF_BASELINE.md)                     | Воспроизводимый базовый показатель производительности для ветки LTS | `docs/ops/PERF_BASELINE.md`                      |
| [Набор проверок соответствия](docs/ops/HOMOLOGATION.md)                                 | E2E-проверка в реальной среде                                       | `docs/ops/HOMOLOGATION.md`                       |
| [Работа с боксом runner](docs/ops/RUNNER_BOX.md)                                        | Работа с self-hosted runner CI                                      | `docs/ops/RUNNER_BOX.md`                         |

<a id="docs-records"></a>

<a id="if-you-are-looking-for-asset-notes"></a>

### Если вы ищете примечания к ресурсам

Примечания об изображениях, хранящихся в `docs/`. Тема: **Рабочие записи**.

| Документ                                      | <img width="2000" height="0" alt=""> На какой вопрос отвечает | Файл                          |
| --------------------------------------------- | ------------------------------------------------------------- | ----------------------------- |
| [Значки флагов](../../assets/flags/README.md) | Флаги стран, используемые селектором языка                    | `docs/assets/flags/README.md` |

<br/>

<br/>

<div align="center">

<a id="top-contributors"></a>

# Основные участники

> OmniRoute создается благодаря увлеченному сообществу открытого исходного кода. Эти люди внесли исключительный вклад, непосредственно повлиявший на качество, стабильность и охват проекта. **Спасибо.**

<a id="external-contributors-by-merged-pull-requests"></a>

### Внешние участники по объединённым pull request

<table>
  <tr><th align="center">Место</th><th align="left">Участник</th><th align="center">Объединённые PR</th><th align="right">~Изменённые строки</th></tr>
  <tr><td align="center">1</td><td align="left"><a href="https://github.com/maxmad64bis"><b>maxmad64bis</b></a></td><td align="center">429</td><td align="right">25,379,104</td></tr>
  <tr><td align="center">2</td><td align="left"><a href="https://github.com/HouMinXi"><b>HouMinXi</b></a></td><td align="center">345</td><td align="right">13,590,900</td></tr>
  <tr><td align="center">3</td><td align="left"><a href="https://github.com/pacocartones"><b>pacocartones</b></a></td><td align="center">222</td><td align="right">81,551</td></tr>
  <tr><td align="center">4</td><td align="left"><a href="https://github.com/backryun"><b>backryun</b></a></td><td align="center">210</td><td align="right">270,562</td></tr>
  <tr><td align="center">5</td><td align="left"><a href="https://github.com/JxnLexn"><b>JxnLexn</b></a></td><td align="center">201</td><td align="right">3,583,349</td></tr>
  <tr><td align="center">6</td><td align="left"><a href="https://github.com/oyi77"><b>oyi77</b></a></td><td align="center">191</td><td align="right">412,053</td></tr>
  <tr><td align="center">7</td><td align="left"><a href="https://github.com/KooshaPari"><b>KooshaPari</b></a></td><td align="center">151</td><td align="right">5,972,314</td></tr>
  <tr><td align="center">8</td><td align="left"><a href="https://github.com/rdself"><b>rdself</b></a></td><td align="center">145</td><td align="right">80,663</td></tr>
  <tr><td align="center">9</td><td align="left"><a href="https://github.com/RaviTharuma"><b>RaviTharuma</b></a></td><td align="center">125</td><td align="right">500,381</td></tr>
  <tr><td align="center">10</td><td align="left"><a href="https://github.com/herjarsa"><b>herjarsa</b></a></td><td align="center">89</td><td align="right">231,099</td></tr>
  <tr><td align="center">11</td><td align="left"><a href="https://github.com/hartmark"><b>hartmark</b></a></td><td align="center">87</td><td align="right">2,850,688</td></tr>
  <tr><td align="center">12</td><td align="left"><a href="https://github.com/xiaoyaner0201"><b>xiaoyaner0201</b></a></td><td align="center">75</td><td align="right">153,717</td></tr>
  <tr><td align="center">13</td><td align="left"><a href="https://github.com/serenity-X"><b>serenity-X</b></a></td><td align="center">69</td><td align="right">27,510</td></tr>
  <tr><td align="center">14</td><td align="left"><a href="https://github.com/jonlwheat2-gif"><b>jonlwheat2-gif</b></a></td><td align="center">68</td><td align="right">69,097</td></tr>
  <tr><td align="center">15</td><td align="left"><a href="https://github.com/artickc"><b>artickc</b></a></td><td align="center">62</td><td align="right">43,502</td></tr>
  <tr><td align="center">16</td><td align="left"><a href="https://github.com/chirag127"><b>chirag127</b></a></td><td align="center">52</td><td align="right">6,661</td></tr>
  <tr><td align="center">17</td><td align="left"><a href="https://github.com/xz-dev"><b>xz-dev</b></a></td><td align="center">50</td><td align="right">245,976</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/Bl0ck154"><b>Bl0ck154</b></a></td><td align="center">49</td><td align="right">11,872</td></tr>
  <tr><td align="center">18</td><td align="left"><a href="https://github.com/woodsonl"><b>woodsonl</b></a></td><td align="center">49</td><td align="right">812,132</td></tr>
  <tr><td align="center">20</td><td align="left"><a href="https://github.com/rqzbeh"><b>rqzbeh</b></a></td><td align="center">47</td><td align="right">152,462</td></tr>
</table>

<sub>Перепись проведена 2026-11-16 в 15:55:12 UTC для <code>release/v3.8.54</code> и повторно проверена на предмет последующих слияний 2026-11-17 в 00:12 UTC. Постраничная перепись GitHub GraphQL содержит 10,685 объединённых PR: 4,399 от владельца репозитория, 249 от Dependabot, 6 от других ботов/приложений и <b>6,031 внешних PR от 922 отдельных участников</b>. «Изменённые строки» — это сумма добавлений и удалений в GitHub, считанная 2026-11-17 для каждого PR, учтённого в этой таблице; сюда входят сгенерированные файлы, lock-файлы, каталоги, переводы и документация; это объём изменений, а не количество строк, написанных автором. Для 46 из 2,716 PR в этой таблице GitHub сообщает о различиях размером более 500,000 строк (например, #13399, один PR с добавлением провайдера, содержит 2,347 изменённых файлов), что увеличивает некоторые приведённые выше итоги. При одинаковых результатах участники занимают одно место.</sub>

<a id="github-attributed-commits"></a>

### Коммиты, атрибутированные GitHub

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/maxmad64bis">
        <img src="https://github.com/maxmad64bis.png" width="40" style="border-radius:50%" alt="Dizzle"/><br/>
        <b>Dizzle</b>
      </a><br/>
      <sub>🥇 429 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/HouMinXi">
        <img src="https://github.com/HouMinXi.png" width="40" style="border-radius:50%" alt="Minxi Hou"/><br/>
        <b>Minxi Hou</b>
      </a><br/>
      <sub>🥈 345 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/oyi77">
        <img src="https://github.com/oyi77.png" width="40" style="border-radius:50%" alt="Paijo"/><br/>
        <b>Paijo</b>
      </a><br/>
      <sub>🥉 230 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png" width="40" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>🏅 222 коммита, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/backryun">
        <img src="https://github.com/backryun.png" width="40" style="border-radius:50%" alt="backryun"/><br/>
        <b>backryun</b>
      </a><br/>
      <sub>🏅 202 коммита, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/JxnLexn">
        <img src="https://github.com/JxnLexn.png" width="40" style="border-radius:50%" alt="Jan Leon"/><br/>
        <b>Jan Leon</b>
      </a><br/>
      <sub>🏅 137 коммитов, связанных с GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/RaviTharuma">
        <img src="https://github.com/RaviTharuma.png" width="40" style="border-radius:50%" alt="Ravi Tharuma"/><br/>
        <b>Ravi Tharuma</b>
      </a><br/>
      <sub>🏅 128 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/hartmark">
        <img src="https://github.com/hartmark.png" width="40" style="border-radius:50%" alt="Markus Hartung"/><br/>
        <b>Markus Hartung</b>
      </a><br/>
      <sub>🏅 117 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rdself">
        <img src="https://github.com/rdself.png" width="40" style="border-radius:50%" alt="Randi"/><br/>
        <b>Randi</b>
      </a><br/>
      <sub>🏅 108 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png" width="40" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>🏅 75 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/christopher-s">
        <img src="https://github.com/christopher-s.png" width="40" style="border-radius:50%" alt="Chris"/><br/>
        <b>Chris</b>
      </a><br/>
      <sub>🏅 70 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/serenity-X">
        <img src="https://github.com/serenity-X.png" width="40" style="border-radius:50%" alt="serenity"/><br/>
        <b>serenity</b>
      </a><br/>
      <sub>🏅 69 коммитов, связанных с GitHub</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/jonlwheat2-gif">
        <img src="https://github.com/jonlwheat2-gif.png" width="40" style="border-radius:50%" alt="WebPerson"/><br/>
        <b>WebPerson</b>
      </a><br/>
      <sub>🏅 68 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/KooshaPari">
        <img src="https://github.com/KooshaPari.png" width="40" style="border-radius:50%" alt="Koosha Paridehpour"/><br/>
        <b>Koosha Paridehpour</b>
      </a><br/>
      <sub>🏅 68 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/zen0bit">
        <img src="https://github.com/zen0bit.png" width="40" style="border-radius:50%" alt="zenobit"/><br/>
        <b>zenobit</b>
      </a><br/>
      <sub>🏅 62 коммита, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xz-dev">
        <img src="https://github.com/xz-dev.png" width="40" style="border-radius:50%" alt="Xiangzhe"/><br/>
        <b>Xiangzhe</b>
      </a><br/>
      <sub>🏅 51 коммит, связанный с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/woodsonl">
        <img src="https://github.com/woodsonl.png" width="40" style="border-radius:50%" alt="Lance Woodson"/><br/>
        <b>Lance Woodson</b>
      </a><br/>
      <sub>🏅 49 коммитов, связанных с GitHub</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Bl0ck154">
        <img src="https://github.com/Bl0ck154.png" width="40" style="border-radius:50%" alt="Bl0ck"/><br/>
        <b>Bl0ck</b>
      </a><br/>
      <sub>🏅 49 коммитов, связанных с GitHub</sub>
    </td>
  </tr>
</table>

<sub>Повторная проверка выполнена 2026-11-17 00:12:50 UTC: коммиты, связанные с GitHub, указанные API Contributors репозитория для ветки по умолчанию <code>release/v3.8.54</code>. API вернул 944 идентификатора (430 пользователей, 2 бота, 512 анонимных); в этой таблице исключены сопровождающий проекта, боты и анонимные идентификаторы, а совпадения в соревновании сохранены. Эта таблица отличается как от приведённого выше рейтинга объединённых PR, так и от расположенного ниже обследования метаданных Git.</sub>

> 🙏 Функции, исправления ошибок и улучшения инфраструктуры, внесённые этими участниками, — **важнейшая часть** того, что делает OmniRoute надёжным и многофункциональным. Важны каждый запрос на слияние, каждый тестовый пример и каждый файл перевода i18n. Открытое программное обеспечение создаётся такими людьми.

</div>

---

<br/>

<a id="sponsors"></a>

## Спонсоры

<div align="center">

От всей души благодарим людей, которые поддерживают OmniRoute из собственного кармана — каждый взнос помогает проекту оставаться бесплатным, независимым и развиваться.

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/psylligent">
        <img src="https://github.com/psylligent.png?size=140" width="72" style="border-radius:50%" alt="Vlad I"/><br/>
        <b>Vlad I</b>
      </a><br/>
      <sub>💛 Активный ежемесячный спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/xiaoyaner0201">
        <img src="https://github.com/xiaoyaner0201.png?size=140" width="72" style="border-radius:50%" alt="小妍儿"/><br/>
        <b>小妍儿</b>
      </a><br/>
      <sub>💛 Активный ежемесячный спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/lak-is-law">
        <img src="https://github.com/lak-is-law.png?size=140" width="72" style="border-radius:50%" alt="Lakshya Agarwal"/><br/>
        <b>Lakshya Agarwal</b>
      </a><br/>
      <sub>💛 Активный разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/rafacpti23">
        <img src="https://github.com/rafacpti23.png?size=140" width="72" style="border-radius:50%" alt="Rafa Martins"/><br/>
        <b>Rafa Martins</b>
      </a><br/>
      <sub>💛 Активный разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/drewbitt">
        <img src="https://github.com/drewbitt.png?size=140" width="72" style="border-radius:50%" alt="Andrew"/><br/>
        <b>Andrew</b>
      </a><br/>
      <sub>💛 Бывший ежемесячный спонсор</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/Guilsc">
        <img src="https://github.com/Guilsc.png?size=140" width="72" style="border-radius:50%" alt="Guilherme Costa"/><br/>
        <b>Guilherme Costa</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/TheVingance">
        <img src="https://github.com/TheVingance.png?size=140" width="72" style="border-radius:50%" alt="Henrique Triches Iurkiv"/><br/>
        <b>Henrique Iurkiv</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/somesh-ghaturle">
        <img src="https://github.com/somesh-ghaturle.png?size=140" width="72" style="border-radius:50%" alt="Somesh Ghaturle"/><br/>
        <b>Somesh Ghaturle</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/Kolonie-AI">
        <img src="https://github.com/Kolonie-AI.png?size=140" width="72" style="border-radius:50%" alt="Kolonie AI"/><br/>
        <b>Kolonie AI</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/igormorais123">
        <img src="https://github.com/igormorais123.png?size=140" width="72" style="border-radius:50%" alt="Professor Igor Morais Vasconcelos"/><br/>
        <b>Prof. Igor Morais</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/PixmaNts">
        <img src="https://github.com/PixmaNts.png?size=140" width="72" style="border-radius:50%" alt="Pixma"/><br/>
        <b>Pixma</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/pacocartones">
        <img src="https://github.com/pacocartones.png?size=140" width="72" style="border-radius:50%" alt="Paco Cartones"/><br/>
        <b>Paco Cartones</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
    <td align="center" width="160">
      <a href="https://github.com/longtao77">
        <img src="https://github.com/longtao77.png?size=140" width="72" style="border-radius:50%" alt="longtao"/><br/>
        <b>longtao</b>
      </a><br/>
      <sub>💛 Бывший разовый спонсор</sub>
    </td>
  </tr>
</table>

<sub>… и другие, предпочитающие оставаться неизвестными 💛</sub>

<sub>Публичные спонсорства GitHub Sponsors повторно проверены 17.11.2026 с помощью GraphQL API GitHub Sponsors: 13 публичных спонсорств (4 активных, 9 завершённых) из 17 всего. Статус <code>isActive</code> в GitHub определяет приведённые выше активные метки; бывшие публичные разовые спонсоры по-прежнему указаны с благодарностью, а частные спонсоры остаются анонимными. Пожертвования через Ko-fi, Buy Me a Coffee, Liberapay, PIX и криптовалюты не указаны, поскольку для них нет публичной записи о спонсоре.</sub>

<b><a href="https://github.com/sponsors/diegosouzapw">💖 Стать спонсором →</a></b> — каждый доллар помогает OmniRoute оставаться бесплатным и независимым.

</div>

<br/>

<div align="center">

<a id="1200-contributors"></a>

## 1,200+ участников

</div>

[![Участники](https://contrib.rocks/image?repo=cheaper-inference/OmniRoute&max=1317&columns=20&anon=1)](https://github.com/cheaper-inference/OmniRoute/graphs/contributors)

<sub>Проверено 2026-11-17 на коммите <code>release/v3.8.54</code> <code>a9539085bd</code> (13 520 коммитов, полная история): <b>1 317 нормализованных человеческих идентификаторов Git</b> — 943 указаны как авторы коммитов (включая сопровождающего) и 374 встречаются только в явных трейлерах <code>Co-authored-by</code>. При подсчёте учитывается <code>.mailmap</code>, адреса электронной почты сравниваются без учёта регистра, числовые и обычные GitHub-адреса noreply объединяются только в тех случаях, когда они кодируют один и тот же идентификатор, исключаются 138 идентификаторов ботов/агентов/служб/заполнителей и значения трейлеров, не являющиеся адресами электронной почты, а обычные адреса электронной почты не объединяются только потому, что их отображаемые имена совпадают. Предыдущее значение (1 074 на <code>1c7135e0fb</code>) было рассчитано по истории, содержащей только 7 972 из 12 041 коммитов этого коммита; повторный запуск этого метода для полной истории <code>1c7135e0fb</code> даёт 1 235, поэтому увеличение с тех пор связано с новыми участниками, а не с менее строгим методом. Изображение выше создано на основе API участников GitHub (944 идентификатора) и показывает меньше лиц, чем перепись Git.</sub>

<a id="how-to-contribute"></a>

### Как внести вклад

1. Создайте форк репозитория
2. Создайте ветку от **актуальной** вершины `release/vX.Y.Z` (не от `main`) — см. [Модель ветвления и выпуска](docs/ops/BRANCHING_MODEL.md)
3. Создайте ветку для своей функции (`git checkout -b feat/amazing-feature`)
4. Зафиксируйте изменения (`git commit -m 'feat: add amazing feature'`)
5. Отправьте изменения в ветку (`git push origin feat/amazing-feature`)
6. Откройте запрос на включение изменений с **base = этой веткой `release/vX.Y.Z`**

Подробные рекомендации приведены в файле [CONTRIBUTING.md](CONTRIBUTING.md).

<a id="releasing-a-new-version"></a>

### Выпуск новой версии

```bash
# Создайте выпуск — публикация npm выполняется автоматически
VERSION=x.y.z
gh release create "v${VERSION}" --title "v${VERSION}" --generate-notes
```

<br/>

<div align="center">

<a id="stars"></a>

## Звёзды

<a href="https://www.star-history.com/?repos=cheaper-inference%2FOmniRoute&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
   <img alt="График истории звёзд" src="https://api.star-history.com/chart?repos=cheaper-inference/OmniRoute&type=date&legend=top-left" />
 </picture>
</a>

</div>

<br/>

<div align="center">

## StarMapper

<a href="https://starmapper.bruniaux.com/diegosouzapw/omniroute">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://starmapper.bruniaux.com/api/map-image/diegosouzapw/omniroute?theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://starmapper.bruniaux.com/api/map-image/diegosouzapw/omniroute?theme=light" />
    <img alt="StarMapper" src="https://starmapper.bruniaux.com/api/map-image/diegosouzapw/omniroute" />
  </picture>
</a>
</div>

<br/>

<a id="acknowledgments"></a>

## Благодарности

OmniRoute стоит на плечах гигантов. Проект начался как форк **[9router](https://github.com/decolua/9router)** и порт проекта на Go **[CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI)** на TypeScript — а затем каждая представленная ниже подсистема была вдохновлена проектом с открытым исходным кодом, который первым реализовал соответствующий подход. Каждый из них сформировал конкретную часть OmniRoute. Это наша благодарность всем им. 🙏

> ⭐ количество звёзд проверено через REST API GitHub 16 ноября 2026 года — поставьте этим проектам звезду. Количество является точным снимком на указанную дату и естественным образом изменится. В этот день GrokBridge вернул HTTP 404; информация о нём сохранена.

<a id="lineage--gateway"></a>

### Происхождение и шлюз

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/decolua/9router">9router</a></b></td><td align="center">32,509</td><td>Исходный проект, на основе которого создан этот форк, дополненный здесь мультимодальными API и полной переработкой на TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/router-for-me/CLIProxyAPI">CLIProxyAPI</a></b></td><td align="center">58,717</td><td>Реализация на Go, вдохновившая этот порт на JavaScript / TypeScript.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/BerriAI/litellm">LiteLLM</a></b></td><td align="center">63,346</td><td>Шлюз ИИ, чей общедоступный набор данных о ценах используется для синхронизации отслеживания стоимости, а модель нормализации провайдеров повлияла на нашу маршрутизацию.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuuyy/codex-chatgpt-web">codex-chatgpt-web</a></b></td><td align="center">15,747</td><td>Исходный код под лицензией MIT адаптирован для встроенного моста ChatGPT Web → Codex Responses, включая адаптеры браузерной сессии, фрейминга ответов, использования и веб-поиска.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Alishahryar1/free-claude-code">free-claude-code</a></b></td><td align="center">70,769</td><td>Подходы перенесены в восстановление потоков, псевдонимы no-thinking, резервный веб-поиск, ограничения на основе скользящего окна, редактирование журналов и усиленные сценарии запуска.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/standardagents/composer-api">composer-api</a></b></td><td align="center">350</td><td>Подходы Cursor Composer к выбору инструментов, ограничению вывода и фиксации инструментов адаптированы для собственного исполнителя Cursor.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ndycode/codex-multi-auth">codex-multi-auth</a></b></td><td align="center">565</td><td>Подходы к выполнению нового входа и ротации токенов обновления перенесены в повторную аутентификацию Codex OAuth.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ex-machina-co/opencode-anthropic-auth">opencode-anthropic-auth</a></b></td><td align="center">563</td><td>Совместимые с Claude Code значения преобразований по умолчанию и поведение заголовков биллинга обобщены в мосту OmniRoute, управляемом конфигурацией.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/520mmxx/grok2api-merged">grok2api-merged</a></b></td><td align="center">2</td><td>Его сопоставления моделей Grok, генератор Statsig с фиктивным TypeError, значения запросов и устройств по умолчанию, а также обработчик ответов NDJSON были существенно адаптированы для исполнителя Grok Web в OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/TQZHR/grok2api">TQZHR/grok2api</a></b></td><td align="center">703</td><td>Основной транзитивный источник кода для grok2api-merged; его реализации моделей, заголовков, полезных нагрузок, Statsig и обработчика сохранены в цепочке происхождения Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/chenyme/grok2api">chenyme/grok2api</a></b></td><td align="center">7,902</td><td>Базовый исходный код под лицензией MIT для полезных нагрузок и значений устройств Grok по умолчанию, генератора Statsig и обработчика <code>result.response</code>, перенесённого через TQZHR и grok2api-merged.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/miuzhaii/grok2api-pro">grok2api-pro</a></b></td><td align="center">27</td><td>Транзитивный источник, указанный grok2api-merged для его уровня пула прокси; OmniRoute сохраняет это упоминание о происхождении, но не заявляет о переносе пула прокси в своём ограниченном исполнителе Grok Web.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/CNFlyCat/GrokProxy">GrokProxy</a></b></td><td align="center">53</td><td>Его прокси Grok с аутентификацией через cookie и потоковый подход с <code>result.response.token</code> повлияли на транспорт Grok Web в OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lianying1716/GrokBridge">GrokBridge</a></b></td><td align="center">—</td><td>При разработке была изучена исходная реализация Grok Web и её архитектура взаимодействия с HTTP/браузерным upstream; её прямой HTTP-путь основан на GrokProxy, поэтому отдельный перенос кода не заявляется.</td></tr>
</table>

<a id="context--token-compression--engines"></a>

### Контекст и сжатие токенов — движки

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/JuliusBrussee/caveman">Caveman</a></b></td><td align="center">120,680</td><td>Вирусный проект «зачем использовать много токенов, если можно использовать мало и добиться того же» — его философия речи пещерного человека лежит в основе нашего стандартного режима сжатия и более чем 30 правил удаления заполнителей и конденсации.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/rtk-ai/rtk">RTK – Rust Token Killer</a></b></td><td align="center">86,744</td><td>Высокопроизводительное сжатие вывода команд — вдохновило наш движок RTK, DSL фильтрации JSON, восстановление исходного вывода и составной конвейер RTK → Caveman.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/headroomlabs-ai/headroom">headroom</a></b></td><td align="center">79,813</td><td>Обратимое сжатие контекста (SmartCrusher) — вдохновило наш движок <code>headroom</code> и шаблон маркеров извлечения <code>ccr</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/microsoft/LLMLingua">LLMLingua</a></b></td><td align="center">6,823</td><td>Исследования сжатия промптов (LLMLingua / LLMLingua-2) — вдохновили наш асинхронный, безопасный для кода движок <code>llmlingua</code> с открытым режимом отказа.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atjsh/llmlingua-2-js">llmlingua-2-js</a></b></td><td align="center">33</td><td>Порт на JS/ONNX (MobileBERT / XLM-RoBERTa), используемый в качестве серверной части рабочего потока для нашего движка LLMLingua.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/leninejunior/troglodita">Troglodita</a></b></td><td align="center">51</td><td>Сжатие токенов PT-BR — лежит в основе нашего языкового пакета pt-BR: сокращение плеоназмов и удаление заполнителей, адаптированные к грамматике бразильского португальского.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/DietrichGebert/ponytail">ponytail</a></b></td><td align="center">191,931</td><td>Вирусный навык YAGNI-кодера «ленивого старшего разработчика» — вдохновил наш стиль вывода <b>less-code</b>: управление в пользу минимального работающего изменения, сокращающего _сгенерированный_ код (аналог краткой прозы Caveman по оси вывода).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ayghri/i-have-adhd">i-have-adhd</a></b></td><td align="center">61,370</td><td>Его ориентированный на действия и удобный для людей с СДВГ стиль ответов был адаптирован в лаконичный стиль вывода OmniRoute для пяти языков.</td></tr>
</table>

<a id="compact-formats-token-research--code-aware-tooling"></a>

### Компактные форматы, исследования токенов и инструменты с учётом кода

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/toon-format/toon">TOON</a></b></td><td align="center">25,634</td><td>Token-Oriented Object Notation — его табличная модель с заголовком и строками сформировала наш этап табличной компактификации.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf">GCF – Graph Compact Format</a></b></td><td align="center">62</td><td>Его компактный формат графов и дизайн с универсальными профилями повлияли на табличную компактификацию OmniRoute и формат кодека Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/blackwell-systems/gcf-typescript">gcf-typescript</a></b></td><td align="center">5</td><td>Реализация на MIT TypeScript, напрямую включённая в проект и расширенная в качестве кодека универсальных профилей Headroom.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ooples/token-optimizer-mcp">token-optimizer-mcp</a></b></td><td align="center">585</td><td>Кэш Brotli/SQLite + дельта контекста для каждого сеанса — вдохновили наш движок <code>session-dedup</code>.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Mibayy/token-savior">token-savior</a></b></td><td align="center">1,222</td><td>Компактификация вывода Bash + профили MCP — вдохновили нашу дисциплину отказа от сжатия и сокращение манифеста инструментов MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/ppgranger/token-saver">token-saver</a></b></td><td align="center">166</td><td>Сжатие вывода с учётом содержимого для каждого типа файла с отказом при сбоях — подтвердило правильность нашей диспетчеризации по типам и пропуска при недостаточном выигрыше.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/alexgreensh/token-optimizer">token-optimizer</a></b></td><td align="center">2,998</td><td>«Найдите призрачные токены» — его шаблон выгрузки и восстанавливаемого дескриптора повлиял на наши идеи выгрузки CCR.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/Shweta-Mishra-ai/tokenmizer">TokenMizer</a></b></td><td align="center">35</td><td>Проектирование графа сеанса + дедупликация строк между ходами, повлиявшие на дизайн нашего session-dedup.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jessefreitas/OmniCompress">OmniCompress</a></b></td><td align="center">3</td><td>Колончатый JSON на Rust + извлечение по содержимому + дедупликация между сообщениями — подтвердили правильность дизайна наших движков <code>headroom</code>/<code>ccr</code>/<code>session-dedup</code> и инварианта стабильной работы кэша «сжатая форма не зависит от позиции».</td></tr>
  <tr><td nowrap><b><a href="https://github.com/atlassian-labs/mcp-compressor">mcp-compressor</a></b></td><td align="center">143</td><td>Сжатие схем и описаний инструментов MCP — повлияло на сокращение количества инструментов в манифесте MCP.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/pdavis68/RepoMapper">RepoMapper</a></b></td><td align="center">219</td><td>Ранжирование карты репозитория в стиле Aider — повлияло на наше исследование карты репозитория и ранжирования извлечения.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/mrsimpson/quiet-shell-mcp">quiet-shell-mcp</a></b></td><td align="center">4</td><td>Декларативное сокращение вывода shell через MCP — подтвердило правильность нашей декларативной компактификации вывода Bash.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/dsherret/ts-morph">ts-morph</a></b></td><td align="center">6,229</td><td>Набор инструментов TypeScript Compiler API — вдохновил наше основанное на синтаксическом анализе удаление комментариев с сохранением строковых, шаблонных и регулярных литералов.</td></tr>
</table>

<a id="memory--rag"></a>

### Память и RAG

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/mem0ai/mem0">Mem0</a></b></td><td align="center">69,065</td><td>Универсальный слой памяти — его модель прокси как границы записи/чтения сформировала нашу архитектуру памяти.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/letta-ai/letta">Letta (MemGPT)</a></b></td><td align="center">25,463</td><td>Агенты с сохранением состояния и многоуровневой памятью — вдохновили нашу многоуровневую модель Context Control & Recovery (CCR).</td></tr>
  <tr><td nowrap><b><a href="https://github.com/onestardao/WFGY">WFGY</a></b></td><td align="center">1,805</td><td>Таксономия ProblemMap из 16 повторяющихся режимов отказа RAG/LLM — общий словарь в нашем руководстве по устранению неполадок.</td></tr>
</table>

<a id="traffic-inspection-mitm--transparent-proxy"></a>

### Анализ трафика, MITM и прозрачный прокси

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/chouzz/llm-interceptor">llm-interceptor</a></b></td><td align="center">83</td><td>Перехват и анализ MITM-трафика между помощниками программиста и LLM легли в основу ранних требований к Traffic Inspector. Четыре ранее производных модуля — объединение SSE, нормализация диалогов, маскирование секретов и санитизация заголовков — были заменены независимыми реализациями, созданными в чистой комнате на основе общедоступных стандартов протоколов. Две поверхности пропуска хостов (<code>passthrough.ts</code> и <code>_internal/bypass.cjs</code>) остаются внутренними реализациями OmniRoute и классифицируются независимо; они не переписывались в рамках этой замены.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/InterceptSuite/ProxyBridge">ProxyBridge</a></b></td><td align="center">7,138</td><td>Прозрачная маршрутизация прокси для каждого процесса — вдохновила безопасное при сбоях завершение MITM, тайм-ауты бездействия сокетов, атрибуцию процессов через <code>/proc</code> и перехват TPROXY.</td></tr>
</table>

<a id="model-data-observability--ui"></a>

### Данные о моделях, наблюдаемость и UI

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/anomalyco/models.dev">models.dev</a></b></td><td align="center">7,657</td><td>Открытая база спецификаций, цен и возможностей моделей ИИ — нативно синхронизируется с нашим каталогом моделей.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/xyflow/xyflow">React Flow / xyflow</a></b></td><td align="center">39,037</td><td>Библиотека графов на основе узлов, обеспечивающая работу наших студий Compression Studio и Combo/Routing Studio в реальном времени.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langchain-ai/langgraph">LangGraph</a></b></td><td align="center">45,027</td><td>Визуализация рабочего графа в реальном времени в LangGraph Studio вдохновила представление каскада в наших студиях.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/langfuse/langfuse">Langfuse</a></b></td><td align="center">37,494</td><td>Его модель наблюдаемости «трассировка → спан → генерация» сформировала представление водопада в Compression Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/kiali/kiali">Kiali</a></b></td><td align="center">3,649</td><td>Наблюдаемость сервисной сетки Istio — вдохновила значки автоматического размыкателя и визуализацию рёбер ошибок в Routing/Combo Studio.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lobehub/lobe-icons">lobe-icons</a></b></td><td align="center">2,705</td><td>Логотипы брендов ИИ/LLM, отображающие значки провайдеров на всей панели управления.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lipis/flag-icons">flag-icons</a></b></td><td align="center">12,532</td><td>Предоставляет флаги SVG под лицензией MIT, используемые переключателем языков README.</td></tr>
</table>

<a id="security"></a>

### Безопасность

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/tldrsec/awesome-secure-defaults">awesome-secure-defaults</a></b></td><td align="center">724</td><td>Кураторский список библиотек с безопасными настройками по умолчанию, определяющий наш выбор средств безопасности (Helmet.js, DOMPurify, ssrf-req-filter, safe-regex, Google Tink).</td></tr>
</table>

<a id="complementary-tools"></a>

### Дополнительные инструменты

<table>
  <tr><th align="left">Проект</th><th align="center">⭐</th><th align="left">Как он вдохновил OmniRoute</th></tr>
  <tr><td nowrap><b><a href="https://github.com/BlockRunAI/ClawRouter">ClawRouter</a></b></td><td align="center">6,666</td><td>Вдохновил дедупликацию запросов, экстренный бесплатный резервный вариант, подключаемые стратегии Auto-Combo и многоязычную классификацию намерений.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/lbjlaq/Antigravity-Manager">Antigravity-Manager</a></b></td><td align="center">33,173</td><td>Его перемаппинг моделей с учётом учётных записей, проверка путей к исполняемым файлам и поведение меток тарифных планов повлияли на среду выполнения Antigravity в OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/jlcodes99/vscode-antigravity-cockpit">vscode-antigravity-cockpit</a></b></td><td align="center">4,852</td><td>Его компактный формат обратного отсчёта до сброса квоты вдохновил соответствующее отображение лимитов провайдера в OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/iOfficeAI/AionUi">AionUi</a></b></td><td align="center">34,320</td><td>Его интеграции ACP вдохновили автоматическое обнаружение установленных CLI-агентов в OmniRoute.</td></tr>
  <tr><td nowrap><b><a href="https://github.com/steipete/CodexBar">CodexBar</a></b></td><td align="center">23,182</td><td>Выявил поверхность квот Grok Build; затем OmniRoute независимо проверил и скорректировал фактический формат обмена данными.</td></tr>
</table>

<a id="license"></a>

## Лицензия

Лицензия MIT — подробности см. в файле [LICENSE](../../../LICENSE).

---

<div align="center">

**[⬆ Вернуться к началу](#omniroute--the-free-ai-gateway)** · Создано ❤️ для сообщества разработчиков ИИ с открытым исходным кодом.

<sub>Создано <a href="https://github.com/diegosouzapw">Diego Souza</a> · OmniRoute v3.8.57 · Node ≥22.22.2 · Лицензия MIT · <a href="https://omniroute.online">omniroute.online</a></sub>

</div>
<!-- Обсуждения GitHub включены для вопросов и ответов сообщества -->
