// Draws every page from catalog.js, so a new game needs no change here.
(function () {
  'use strict';
  var data = window.NEXA || { games: [], installer: {} };
  var LANGS = [['en', 'English'], ['uk', 'Українська'], ['pl', 'Polski'], ['ru', 'Русский']];
  var words = {
    en: {
      news: 'What’s new', next: "What to do next", after: ["Open your Downloads folder, right-click Nexa.zip and choose “Extract All”.", "Open the Nexa folder that appears and start Nexa.exe.", "The Nexa icon will appear on your desktop. Next time, open Nexa from there."], ok: "Got it", language: 'Language', get: 'Download Nexa', title: 'Every game in one place',
      lead: 'Nexa is a small library for Windows. Choose a game, install it with one button and start it from your desktop.',
      forWin: 'Windows 10 and 11, 64-bit', games: 'Games', open: 'Details', back: 'All games', install: 'Get it in Nexa', zip: 'Download ZIP',
      hint: 'Open Nexa and choose {0}. Use the ZIP if you prefer to set the game up by hand.',
      about: 'About', controls: 'Controls', needs: 'What you need', shots: 'Screenshots', version: 'Version', mb: 'MB',
      none: 'No games yet.', missing: 'There is no such game here.', close: 'Close', shot: 'Screenshot {0}',
      how: 'How to start', steps: [
        ['Download and extract', 'Save the Nexa archive and extract all of it to an ordinary folder, such as Documents.'],
        ['Open Nexa.exe', 'You will see every available game with a short description and its size.'],
        ['Press Install', 'Nexa downloads the game, checks that the file is intact and puts a shortcut on your desktop.']],
      can: 'What Nexa does', list: ['Installs and removes games with one button', 'Updates itself and asks you to update a game when a new version is out', 'Keeps your progress when you update or remove a game', 'Works in English, Ukrainian, Polish and Russian', 'Needs no account and no administrator rights'],
      faq: 'Questions', qa: [
        ['Is it free?', 'Yes. Nexa and the games on this page are free to download.'],
        ['Do I need the internet?', 'Only to see the list of games and download them. Each game’s page says whether the game itself needs it.'],
        ['Where are the games kept?', 'In the Games folder next to Nexa.exe. You can choose another folder in Nexa’s settings. If you move the Nexa folder, open Nexa once and it will repair the shortcuts.'],
        ['Why extract the archive first?', 'Nexa.exe needs the files next to it. Opened from inside the archive, it cannot find them.'],
        ['What is Nexa.exe?', 'It is the official, digitally signed Godot engine, unchanged. Nexa itself is the Nexa.pck file beside it, and games made with Godot run on the same engine.'],
        ['How do I remove everything?', 'Remove the games inside Nexa, then delete the Nexa folder.']],
      warn: 'If you set the game up by hand from its ZIP, Windows may block it because the game file has no digital signature. In Nexa the game runs on the signed Godot engine.'
    },
    uk: {
      news: 'Що нового', next: "Що робити далі", after: ["Відкрий папку «Завантаження», натисни на Nexa.zip правою кнопкою й обери «Видобути все».", "Відкрий папку Nexa, що з’явилася, і запусти Nexa.exe.", "Значок Nexa сам з’явиться на робочому столі. Наступного разу відкривай її звідти."], ok: "Зрозуміло", language: 'Мова', get: 'Скачати Nexa', title: 'Усі ігри в одному місці',
      lead: 'Nexa – це невелика бібліотека ігор для Windows. Обери гру, встанови її однією кнопкою й запускай з робочого столу.',
      forWin: 'Windows 10 і 11, 64-біт', games: 'Ігри', open: 'Детальніше', back: 'Усі ігри', install: 'Встановити через Nexa', zip: 'Скачати ZIP',
      hint: 'Відкрий Nexa й обери {0}. ZIP потрібен, якщо хочеш поставити гру вручну.',
      about: 'Про гру', controls: 'Керування', needs: 'Що потрібно', shots: 'Знімки', version: 'Версія', mb: 'МБ',
      none: 'Ігор поки немає.', missing: 'Такої гри тут немає.', close: 'Закрити', shot: 'Знімок {0}',
      how: 'Як почати', steps: [
        ['Скачай і розпакуй', 'Збережи архів Nexa й розпакуй його повністю у звичайну папку, наприклад у Документи.'],
        ['Відкрий Nexa.exe', 'Там буде список усіх ігор із коротким описом і розміром.'],
        ['Натисни «Встановити»', 'Nexa скачає гру, перевірить, чи файл цілий, і покладе ярлик на робочий стіл.']],
      can: 'Що вміє Nexa', list: ['Встановлює й видаляє ігри однією кнопкою', 'Сама оновлюється і просить оновити гру, коли виходить нова версія', 'Зберігає твій прогрес після оновлення чи видалення гри', 'Працює українською, англійською, польською та російською', 'Не потребує акаунта і прав адміністратора'],
      faq: 'Запитання', qa: [
        ['Це безкоштовно?', 'Так. Nexa та ігри на цій сторінці можна скачати безкоштовно.'],
        ['Чи потрібен інтернет?', 'Лише щоб побачити список ігор і скачати їх. Чи потрібен він самій грі, написано на її сторінці.'],
        ['Де зберігаються ігри?', 'У папці Games поруч із Nexa.exe. Іншу папку можна вибрати в налаштуваннях Nexa. Якщо перенесеш папку Nexa, відкрий програму один раз, і вона виправить ярлики.'],
        ['Навіщо спершу розпаковувати архів?', 'Nexa.exe потрібні файли поруч. Якщо відкрити її прямо з архіву, вона їх не знайде.'],
        ['Що таке Nexa.exe?', 'Це офіційний рушій Godot із цифровим підписом, без змін. Сама Nexa лежить поруч у файлі Nexa.pck, а ігри на Godot запускає той самий рушій.'],
        ['Як усе видалити?', 'Видали ігри в Nexa, а потім папку Nexa.']],
      warn: 'Якщо ставиш гру вручну із ZIP, Windows може її заблокувати, бо файл гри без цифрового підпису. Через Nexa гру запускає підписаний рушій Godot.'
    },
    pl: {
      news: 'Co nowego', next: "Co dalej", after: ["Otwórz folder Pobrane, kliknij Nexa.zip prawym przyciskiem i wybierz „Wyodrębnij wszystkie”.", "Otwórz folder Nexa, który się pojawi, i uruchom Nexa.exe.", "Ikona Nexy sama pojawi się na pulpicie. Następnym razem otwieraj Nexę stamtąd."], ok: "Rozumiem", language: 'Język', get: 'Pobierz Nexę', title: 'Wszystkie gry w jednym miejscu',
      lead: 'Nexa to mała biblioteka gier dla Windows. Wybierz grę, zainstaluj ją jednym przyciskiem i uruchamiaj z pulpitu.',
      forWin: 'Windows 10 i 11, 64-bit', games: 'Gry', open: 'Szczegóły', back: 'Wszystkie gry', install: 'Zainstaluj przez Nexę', zip: 'Pobierz ZIP',
      hint: 'Otwórz Nexę i wybierz {0}. ZIP przyda się, jeśli wolisz zainstalować grę ręcznie.',
      about: 'O grze', controls: 'Sterowanie', needs: 'Wymagania', shots: 'Zrzuty ekranu', version: 'Wersja', mb: 'MB',
      none: 'Na razie nie ma gier.', missing: 'Nie ma tu takiej gry.', close: 'Zamknij', shot: 'Zrzut ekranu {0}',
      how: 'Jak zacząć', steps: [
        ['Pobierz i rozpakuj', 'Zapisz archiwum Nexa i rozpakuj je w całości do zwykłego folderu, na przykład do Dokumentów.'],
        ['Otwórz Nexa.exe', 'Zobaczysz listę gier z krótkim opisem i rozmiarem.'],
        ['Naciśnij „Zainstaluj”', 'Nexa pobierze grę, sprawdzi, czy plik jest cały, i umieści skrót na pulpicie.']],
      can: 'Co potrafi Nexa', list: ['Instaluje i usuwa gry jednym przyciskiem', 'Sama się aktualizuje i prosi o aktualizację gry, gdy jest nowa wersja', 'Zachowuje postępy po aktualizacji lub usunięciu gry', 'Działa po polsku, angielsku, ukraińsku i rosyjsku', 'Nie wymaga konta ani uprawnień administratora'],
      faq: 'Pytania', qa: [
        ['Czy to jest darmowe?', 'Tak. Nexę i gry z tej strony można pobrać za darmo.'],
        ['Czy potrzebny jest internet?', 'Tylko do wyświetlenia listy gier i ich pobrania. Na stronie gry jest informacja, czy ona sama go potrzebuje.'],
        ['Gdzie są zapisane gry?', 'W folderze Games obok Nexa.exe. Inny folder możesz wybrać w ustawieniach Nexy. Po przeniesieniu folderu Nexa otwórz program raz, a naprawi skróty.'],
        ['Dlaczego najpierw trzeba rozpakować archiwum?', 'Nexa.exe potrzebuje plików obok siebie. Otwarta prosto z archiwum nie znajdzie ich.'],
        ['Czym jest Nexa.exe?', 'To oficjalny silnik Godot z podpisem cyfrowym, bez zmian. Sama Nexa to plik Nexa.pck obok, a gry zrobione w Godot działają na tym samym silniku.'],
        ['Jak wszystko usunąć?', 'Usuń gry w Nexie, a potem folder Nexa.']],
      warn: 'Jeśli instalujesz grę ręcznie z pliku ZIP, Windows może ją zablokować, bo plik gry nie ma podpisu cyfrowego. W Nexie grę uruchamia podpisany silnik Godot.'
    },
    ru: {
      news: 'Что нового', next: "Что делать дальше", after: ["Открой папку «Загрузки», нажми на Nexa.zip правой кнопкой и выбери «Извлечь все».", "Открой появившуюся папку Nexa и запусти Nexa.exe.", "Значок Nexa сам появится на рабочем столе. В следующий раз открывай её оттуда."], ok: "Понятно", language: 'Язык', get: 'Скачать Nexa', title: 'Все игры в одном месте',
      lead: 'Nexa – это небольшая библиотека игр для Windows. Выбери игру, установи её одной кнопкой и запускай с рабочего стола.',
      forWin: 'Windows 10 и 11, 64-бит', games: 'Игры', open: 'Подробнее', back: 'Все игры', install: 'Установить через Nexa', zip: 'Скачать ZIP',
      hint: 'Открой Nexa и выбери {0}. ZIP нужен, если хочешь поставить игру вручную.',
      about: 'Об игре', controls: 'Управление', needs: 'Что нужно', shots: 'Снимки', version: 'Версия', mb: 'МБ',
      none: 'Игр пока нет.', missing: 'Такой игры здесь нет.', close: 'Закрыть', shot: 'Снимок {0}',
      how: 'Как начать', steps: [
        ['Скачай и распакуй', 'Сохрани архив Nexa и распакуй его целиком в обычную папку, например в Документы.'],
        ['Открой Nexa.exe', 'Там будет список всех игр с коротким описанием и размером.'],
        ['Нажми «Установить»', 'Nexa скачает игру, проверит, что файл цел, и положит ярлык на рабочий стол.']],
      can: 'Что умеет Nexa', list: ['Устанавливает и удаляет игры одной кнопкой', 'Сама обновляется и просит обновить игру, когда выходит новая версия', 'Сохраняет прогресс после обновления или удаления игры', 'Работает на русском, английском, украинском и польском', 'Не требует аккаунта и прав администратора'],
      faq: 'Вопросы', qa: [
        ['Это бесплатно?', 'Да. Nexa и игры на этой странице можно скачать бесплатно.'],
        ['Нужен ли интернет?', 'Только чтобы увидеть список игр и скачать их. Нужен ли он самой игре, написано на её странице.'],
        ['Где хранятся игры?', 'В папке Games рядом с Nexa.exe. Другую папку можно выбрать в настройках Nexa. Если перенесёшь папку Nexa, открой программу один раз, и она исправит ярлыки.'],
        ['Зачем сначала распаковывать архив?', 'Nexa.exe нужны файлы рядом. Если открыть её прямо из архива, она их не найдёт.'],
        ['Что такое Nexa.exe?', 'Это официальный движок Godot с цифровой подписью, без изменений. Сама Nexa лежит рядом в файле Nexa.pck, а игры на Godot запускает тот же движок.'],
        ['Как всё удалить?', 'Удали игры в Nexa, а затем папку Nexa.']],
      warn: 'Если ставишь игру вручную из ZIP, Windows может её заблокировать, потому что у файла игры нет цифровой подписи. Через Nexa игру запускает подписанный движок Godot.'
    }
  };
  var privacy = window.NEXA_PRIVACY;
  // English unless the visitor has chosen another language here.
  var lang;
  try { lang = localStorage.getItem('nexa-language'); } catch (e) { lang = null; }
  if (!words[lang]) lang = 'en';
  var page = document.getElementById('page'), viewer = document.getElementById('viewer'), picker = document.getElementById('lang');
  LANGS.forEach(function (l) { picker.appendChild(el('option', { value: l[0], text: l[1] })); });

  function el(tag, props) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'text') n.textContent = props[k];
      else if (k === 'class') n.className = props[k];
      else n.setAttribute(k, props[k]);
    });
    for (var i = 2; i < arguments.length; i++) if (arguments[i]) n.appendChild(arguments[i]);
    return n;
  }
  function tr(k, v) { return words[lang][k].replace('{0}', v); }
  function of(field) { return field ? field[lang] || field.en || '' : ''; }
  function size(bytes) { return Math.round(bytes / 1048576) + ' ' + tr('mb'); }
  function facts(g) { return tr('version') + ' ' + g.version + ' · ' + size(g.size); }
  function bullets(items) {
    var ul = el('ul', {});
    items.forEach(function (x) { ul.appendChild(el('li', { text: x })); });
    return ul;
  }

  function card(g, wide) {
    return el('a', { class: wide ? 'card wide' : 'card', href: '#/' + g.id },
      el('img', { src: g.cover, alt: '', loading: 'lazy' }),
      el('div', { class: 'text' },
        of(g.genre) ? el('p', { class: 'genre', text: of(g.genre) }) : null,
        el('h3', { text: g.title }),
        el('p', { text: of(g.summary) }),
        el('p', { class: 'note', text: facts(g) }),
        el('span', { class: 'more', text: tr('open') })));
  }
  function home() {
    document.title = 'Nexa';
    var shelf = el('div', { class: 'shelf' }), steps = el('ol', { class: 'steps' }), faq = el('div', { class: 'faq' });
    data.games.forEach(function (g, i) { shelf.appendChild(card(g, i === 0)); });
    if (!data.games.length) shelf.appendChild(el('p', { text: tr('none') }));
    words[lang].steps.forEach(function (s) { steps.appendChild(el('li', {}, el('h3', { text: s[0] }), el('p', { text: s[1] }))); });
    words[lang].qa.forEach(function (q) { faq.appendChild(el('details', {}, el('summary', { text: q[0] }), el('p', { text: q[1] }))); });
    page.replaceChildren(
      el('section', { class: 'intro' },
        el('div', {},
          el('h1', { text: tr('title') }),
          el('p', { class: 'lead', text: tr('lead') }),
          el('a', { class: 'main', href: data.installer.file, download: '', text: tr('get') }),
          el('p', { class: 'note', text: tr('forWin') + ' · ZIP, ' + size(data.installer.size) })),
        el('img', { class: 'mark', src: 'logo.svg', alt: '' })),
      el('section', {}, el('h2', { text: tr('games') }), shelf),
      el('section', { class: 'band' }, el('h2', { text: tr('how') }), steps),
      block(tr('can'), bullets(words[lang].list)),
      block(tr('faq'), faq));
  }
  function block(title, body) { return body ? el('section', { class: 'block' }, el('h2', { text: title }), body) : null; }
  function news(g) {
    var body = el('div', { class: 'news' });
    (g.changes || []).forEach(function (c) {
      var rows = c && of(c.list);
      if (rows && rows.length) { body.appendChild(el('h3', { text: tr('version') + ' ' + c.version })); body.appendChild(bullets(rows)); }
    });
    return body.childNodes.length ? body : null;
  }
  function game(g) {
    document.title = g.title + ' · Nexa';
    var list = of(g.features), shots = null, about = el('div', {});
    of(g.description).split('\n').forEach(function (p) { about.appendChild(el('p', { text: p })); });
    if (list && list.length) about.appendChild(bullets([].concat(list)));
    if (g.shots && g.shots.length) {
      shots = el('div', { class: 'shots' });
      g.shots.forEach(function (src, i) {
        var b = el('button', { type: 'button' }, el('img', { src: src, alt: tr('shot', i + 1), loading: 'lazy' }));
        b.onclick = function () {
          var im = viewer.querySelector('img');
          im.src = src; im.alt = tr('shot', i + 1);
          viewer.showModal();
        };
        shots.appendChild(b);
      });
    }
    page.replaceChildren.apply(page, [
      el('a', { class: 'back', href: '#/', text: '← ' + tr('back') }),
      el('section', { class: 'top' },
        el('img', { src: g.cover, alt: '' }),
        el('div', {},
          of(g.genre) ? el('p', { class: 'genre', text: of(g.genre) }) : null,
          el('h1', { text: g.title }),
          el('p', { class: 'lead', text: of(g.summary) }),
          el('div', { class: 'actions' },
            el('a', { class: 'main', href: data.installer.file, download: '', text: tr('install') }),
            el('a', { class: 'second', href: g.zip.file, download: '', text: tr('zip') + ' (' + g.zip.version + ', ' + size(g.zip.size) + ')' })),
          el('p', { class: 'note', text: facts(g) }),
          el('p', { class: 'note', text: tr('hint', g.title) }))),
      block(tr('about'), about),
      block(tr('shots'), shots),
      block(tr('news'), news(g)),
      block(tr('controls'), of(g.controls) ? el('p', { text: of(g.controls) }) : null),
      block(tr('needs'), el('div', {}, el('p', { text: of(g.requirements) }), el('p', { class: 'note', text: tr('warn') })))
    ].filter(Boolean));
  }
  function policy() {
    var p = privacy[lang];
    document.title = p.title + ' · Nexa';
    page.replaceChildren.apply(page, [
      el('a', { class: 'back', href: '#/', text: '← ' + tr('back') }),
      el('section', { class: 'policy' },
        el('h1', { text: p.title }), el('p', { class: 'lead', text: p.lead }), el('p', { class: 'note', text: p.date }))
    ].concat(p.parts.map(function (x) { return block(x[0], el('p', { text: x[1] })); }), [
      el('p', { class: 'links' },
        el('a', { href: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement', rel: 'noopener', text: p.host }),
        el('a', { href: 'https://github.com/MrZhen22/nexa/issues', rel: 'noopener', text: p.ask }))]));
  }
  function draw(moved) {
    document.getElementById('policy').textContent = privacy[lang].title;
    document.documentElement.lang = lang;
    picker.value = lang;
    picker.setAttribute('aria-label', tr('language'));
    document.getElementById('close').textContent = tr('close');
    var get = document.getElementById('get');
    get.textContent = tr('get');
    get.href = data.installer.file;
    var id = location.hash.replace(/^#\/?/, '');
    var g = data.games.filter(function (x) { return x.id === id; })[0];
    if (id === 'privacy') policy();
    else if (g) game(g);
    else if (id) page.replaceChildren(el('p', { class: 'lead', text: tr('missing') }), el('a', { class: 'back', href: '#/', text: '← ' + tr('back') }));
    else home();
    if (moved) { window.scrollTo(0, 0); page.focus({ preventScroll: true }); }
  }
  picker.onchange = function () {
    lang = picker.value;
    try { localStorage.setItem('nexa-language', lang); } catch (e) { /* private mode */ }
    draw(false);
  };
  // The archive has to be extracted first, so say what to do while it downloads.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.getAttribute('href') !== data.installer.file) return;
    var next = document.getElementById('next'), list = el('ol', {}), ok = el('button', { type: 'button', class: 'main', text: tr('ok') });
    words[lang].after.forEach(function (s) { list.appendChild(el('li', { text: s })); });
    ok.onclick = function () { next.close(); };
    next.replaceChildren(el('h2', { text: tr('next') }), list, ok);
    if (!next.open) next.showModal();
  });
  viewer.onclick = function (e) { if (e.target === viewer) viewer.close(); };
  window.addEventListener('hashchange', function () { draw(true); });
  draw(false);
})();
