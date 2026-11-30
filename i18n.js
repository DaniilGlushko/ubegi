// Языки игры (30.11.2026, владелец: «игра — делай также перевод на языки»).
// Язык — из адреса ?lang=xx (его ставит бот @ArkaPassBot — тот же, что у человека в боте), иначе по языку браузера:
// ru/uk/be/kk → русский, есть перевод → он, другой → английский. Русский — как было, ничего не меняется.
// Перевод — по русскому тексту: T('Белый список') → строка из словаря языка (нет строки — остаётся русская).
// Словари ниже собирает скрипт из репозитория бота (docs/i18n/game-<код>.json) — руками их не правим.
(function () {
  var DICT = /*DICT*/{"en": {"Белый список": "Whitelist", "только Госуслуги и маркетплейсы": "only government apps and marketplaces", "Шлагбаум": "Barrier", "Капча": "Captcha", "Только Wi-Fi": "Wi-Fi only", "Сеть ловит, интернета нет": "Full signal, no internet", "0 КБ/с": "0 KB/s", "Недоступно в вашем регионе": "Not available in your region", "Сообщение не отправлено": "Message not sent", "Капча: выберите светофоры": "Captcha: select traffic lights", "Звонок прервался": "Call dropped", "Отключите защиту": "Turn off protection", "чтобы продолжить": "to continue", "Нет сети": "No network", "Мобильный интернет отключён": "Mobile internet is off", "Видео грузится…": "Video loading…", "Глушилка": "Jammer", "Замедление": "Slowdown", "Я проверил. Беги": "Checked it. Run", "⚡ Тихо. Починил": "⚡ Quietly fixed", "Я проверил. Спи": "Checked it. Sleep", "⚡ Авто заряжен": "⚡ Auto charged", "Замедление… 2 секунды как в 2G": "Slowdown… 2 seconds like on 2G", "Кексик зашёл 🌈": "Cupcake kicked in 🌈", "Время чая: 4 секунды под защитой": "Tea time: 4 seconds protected", "⚡ ↑ прыжок": "⚡ ↑ jump", "⚡ ↓ вниз": "⚡ ↓ down", "⚡ ← полоса": "⚡ ← lane", "полоса → ⚡": "lane → ⚡", "⚡ Авто": "⚡ Auto", "Россия": "Russia", "Белые списки": "Whitelists", "Пропуск есть? Только по белому списку!": "Got a pass? Whitelist only!", "Сеть ловит — интернета нет": "Full signal — no internet", "Открываются только Госуслуги и маркетплейсы": "Only government apps and marketplaces open", "Не нужно обходить белые списки, если интернета нет вообще": "No point bypassing whitelists when there's no internet at all", "Нидерланды": "Netherlands", "Каналы и велосипеды": "Canals and bikes", "Забежим на кексик?": "Grab a cupcake?", "Велосипедов больше, чем людей": "More bikes than people", "Даже велосипед бы не помог": "Even a bike wouldn't have helped", "Албания": "Albania", "Бункеры и старые седаны": "Bunkers and old sedans", "Здесь вас встретят как брата": "They'll welcome you like a brother here", "Бункеров тут больше, чем пробок": "More bunkers than traffic jams", "О, братья албанцы!": "Oh, Albanian brothers!", "О, братья албанцы! В следующий раз подвезём": "Oh, Albanian brothers! We'll give you a ride next time", "США": "USA", "Всё по-крупному": "Everything's bigger", "Всё по-крупному: арки ×2": "Everything's bigger: arches ×2", "Порция арок — двойная": "Double portion of arches", "Даже большой бургер не спас": "Even a big burger didn't save you", "Македония": "Macedonia", "Колонны и озеро": "Columns and a lake", "Даже Македонский бы не догнал": "Even Alexander the Great couldn't catch you", "Статуй больше, чем светофоров": "More statues than traffic lights", "Колонну не перепрыгнули — бывает": "Didn't jump the column — happens", "Великобритания": "UK", "Дождь и чай": "Rain and tea", "Внимание: левостороннее движение!": "Attention: traffic drives on the left!", "Дождь — это просто погода": "Rain is just weather", "Время чая: ловите чашку": "Tea time: catch the cup", "Автобус приехал по расписанию": "The bus arrived on schedule", "Убеги от блокировки · Arka": "Escape the Block · Arka", "мин без сбоев": "min without a block", "Убеги от блокировки": "Escape the Block", "Дорогу перекрывают — прыгайте, проскальзывайте, меняйте полосу. <b class=\"sun\">⚡&nbsp;Авто</b> подскажет, а если не успеете — вытащит вас сам.": "The road gets blocked — jump, slide, switch lanes. <b class=\"sun\">⚡&nbsp;Auto</b> gives you hints, and if you're too slow, it pulls you out by itself.", "Собирайте арки: каждые пять заряжают ⚡&nbsp;Авто. По пути — шесть стран.": "Collect arches: every five charge ⚡&nbsp;Auto. Six countries along the way.", "<b>↑</b>прыжок": "<b>↑</b>jump", "<b>↓</b>проскользнуть": "<b>↓</b>slide", "<b>← →</b>полоса": "<b>← →</b>lane", "на телефоне — смахните в нужную сторону": "on a phone — swipe in the direction you need", "Начать": "Start", "Упёрлись в блокировку": "Hit a block", "минут без сбоев": "minutes without a block", "🏆 Записать в таблицу": "🏆 Save to leaderboard", "В Arka свободную дорогу выбирает ⚡&nbsp;Авто — нажимать ничего не нужно.": "In Arka, ⚡&nbsp;Auto picks the open road — you don't need to tap anything.", "Ещё раз": "Play again", "Поделиться с другом": "Share with a friend", "Опять всё<br><span class=\"sun\">перекрыли?</span>": "Blocked<br><span class=\"sun\">again?</span>", "Побейте рекорд<br><span class=\"sun\">Арчи</span>": "Beat the record<br><span class=\"sun\">of Archie</span>", "Играть — <span class=\"sun\">@ArkaPassBot</span>": "Play — <span class=\"sun\">@ArkaPassBot</span>", "Закроют дорогу — откроем другую.": "Close one road — we'll open another.", "Звук": "Sound", "прыгайте": "jump!", "· Кексик ": "· Cupcake ", "· Чай ": "· Tea ", "· арки ×2": "· arches ×2", "Вы: {place}-е место, рекорд {best}": "You: #{place}, record {best}", "Чтобы попасть в таблицу рекордов, откройте игру кнопкой «🎮 Играть» под полем ввода в боте.": "To get into the leaderboard, open the game with the “🎮 Play” button under the message box in the bot.", "Таблица рекордов — в <a href=\"https://t.me/ArkaPassBot?start=src_igra\" target=\"_blank\" rel=\"noopener\">@ArkaPassBot</a>: играйте оттуда.": "The leaderboard is in <a href=\"https://t.me/ArkaPassBot?start=src_igra\" target=\"_blank\" rel=\"noopener\">@ArkaPassBot</a>: play from there.", "Продержался {n} в «Убеги от блокировки». Побьёте?": "I lasted {n} in “Escape the Block”. Can you beat it?", "__minutes": ["minute without a block", "minutes without a block"]}}/*END*/;
  var RTL = { ar: 1 };
  // формы «N минут без сбоев» по числу: индекс формы для языка (у арабского — 4 формы)
  var PLURAL = {
    ru: function (n) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? 1 : 2; },
    en: function (n) { return n === 1 ? 0 : 1; },
    hi: function (n) { return n === 1 ? 0 : 1; },
    ar: function (n) { var b = n % 100; return n === 1 ? 0 : n === 2 ? 1 : b >= 3 && b <= 10 ? 2 : 3; },
  };
  function pick() {
    var q = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1];
    var l = q || ((navigator.languages && navigator.languages[0]) || navigator.language || 'ru').toLowerCase().split('-')[0];
    if (/^(ru|uk|be|kk)$/.test(l)) return 'ru';
    return DICT[l] ? l : (DICT.en ? 'en' : 'ru');
  }
  var L = pick(), D = DICT[L] || {};
  function T(s) { return (L !== 'ru' && Object.prototype.hasOwnProperty.call(D, s) && D[s]) || s; }
  // «N минут без сбоев» на языке игры
  T.minutes = function (n) {
    var forms = L === 'ru' ? ['минута без сбоев', 'минуты без сбоев', 'минут без сбоев'] : D.__minutes;
    if (!forms || !forms.length) return T('минут без сбоев');
    var f = PLURAL[L] || function () { return 0; };
    return forms[Math.min(f(n), forms.length - 1)];
  };
  T.lang = L;
  window.T = T;
  window.ARKA_LANG = L;
  if (L === 'ru') return;
  // тексты препятствий, реплики, подсказки, страны — по месту, до начала игры
  function deep(o) {
    if (typeof o === 'string') return T(o);
    if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) o[i] = deep(o[i]); return o; }
    if (o && typeof o === 'object') {
      for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && k !== 'id' && k !== 'flag' && k !== 'kind'
        && k !== 'icon' && k !== 'model' && k !== 'only' && k !== 'bonus' && k !== 'car' && k !== 'low' && k !== 'wall'
        && k !== 'particles' && k !== 'decor' && typeof o[k] !== 'function') o[k] = deep(o[k]);
      return o;
    }
    return o;
  }
  if (window.ARKA_CONTENT) deep(window.ARKA_CONTENT);
  if (window.ARKA_WORLD && window.ARKA_WORLD.countries) window.ARKA_WORLD.countries.forEach(function (c) {
    ['name', 'sub', 'enter', 'save', 'crash', 'near'].forEach(function (k) { if (typeof c[k] === 'string') c[k] = T(c[k]); });
    if (c.toasts) c.toasts = c.toasts.map(T);
  });
  // разметка страницы: элементы с data-t (весь innerHTML — одна фраза), aria-label с data-t-aria, заголовок вкладки
  document.documentElement.lang = L;
  if (RTL[L]) document.documentElement.dir = 'rtl';
  document.title = T(document.title);
  var els = document.querySelectorAll('[data-t]');
  for (var i = 0; i < els.length; i++) { var h = els[i].innerHTML.trim(); var t = T(h); if (t !== h) els[i].innerHTML = t; }
  var ar = document.querySelectorAll('[data-t-aria]');
  for (var j = 0; j < ar.length; j++) ar[j].setAttribute('aria-label', T(ar[j].getAttribute('aria-label')));
})();
