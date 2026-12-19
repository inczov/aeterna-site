(() => {
  'use strict';

  

  const OPENING = new Date('2027-01-01T20:00:00+03:00');
  const IP = 'aeterna.fun';
  const ORDER_URL = 'https://t.me/aeternaserver';

  const titles = [
    {
      id: 'tg',
      name: 'тгк @aeternaserver',
      price: 99,
      accent: '#85f2ff',
      desc: 'Титул для тех, кто всегда на связи. Мягкое голубое свечение и @aeternaserver в конце ника.',
      colors: [
        '#5af0ff', '#68f1ff', '#77f1ff', '#85f2ff', '#94f3ff', '#a2f3ff', '#b0f4ff', '#bff4ff',
        '#cdf5ff', '#bff4ff', '#b0f4ff', '#a2f3ff', '#94f3ff', '#85f2ff', '#77f1ff', '#68f1ff', '#5af0ff'
      ]
    },
    {
      id: 'otbros',
      name: 'отброс',
      price: 199,
      accent: '#f4ff2c',
      desc: 'Кислотно-жёлтая подпись с характером. Для тех, кто не боится звучать ярко и немного дерзко.',
      colors: ['#f4ff2c', '#f5ff6e', '#f6ffb1', '#f6ffb1', '#f5ff6e', '#f4ff2c']
    },
    {
      id: 'izgoy',
      name: 'изгой',
      price: 249,
      accent: '#67fd3a',
      desc: 'Зелёный градиент от изумруда к тёплому свету. Титул для одиночек, которые всё равно оказываются в центре событий.',
      colors: ['#34ff1b', '#67fd3a', '#9afc59', '#ccfa78', '#fff897']
    },
    {
      id: 'ww',
      name: 'ww',
      price: 299,
      accent: '#ff3b3b',
      desc: 'Красная строка без лишних слов. Коротко, громко и заметно в любом чате.',
      colors: ['#ff0000', '#ff0000']
    },
    {
      id: 'psih',
      name: 'психопат',
      price: 449,
      accent: '#8988ff',
      desc: 'Глубокий сине-фиолетовый градиент. Для тех, чьи идеи всегда немного опережают время.',
      colors: ['#5557ff', '#6f6fff', '#8988ff', '#a3a0ff', '#a3a0ff', '#8988ff', '#6f6fff', '#5557ff']
    },
    {
      id: 'odin',
      name: 'один такой',
      price: 599,
      accent: '#e5aef5',
      desc: 'Нежный сиренево-розовый переход. Титул для тех, кто единственный в своём роде.',
      colors: ['#ffb4fa', '#f2b1f8', '#e5aef5', '#d8abf3', '#cba8f0', '#bda5ee', '#b0a2eb', '#a39fe9', '#969ce6']
    },
    {
      id: 'king',
      name: 'король',
      price: 599,
      accent: '#ffca3d',
      desc: 'Золото от янтарного к солнечному. Подпись для тех, кто привык, что его замечают.',
      colors: ['#ff8a00', '#ffab1f', '#ffca3d', '#ffe45b', '#fff37a', '#fff8a6']
    },
    {
      id: 'princess',
      name: 'принцесса',
      price: 599,
      accent: '#ff9bd1',
      desc: 'Розовый градиент от ягодного к почти белому. Мягко, ярко и без лишних объяснений.',
      colors: ['#ff70c2', '#ff85c9', '#ff9bd1', '#ffb1d9', '#ffc7e1', '#ffdaea', '#ffebf2', '#fff5f8', '#fffafd']
    },
    {
      id: 'custom',
      name: 'кастомный титул',
      priceLabel: 'по договорённости',
      accent: '#666492',
      desc: 'Индивидуальный титул, сделанный специально для тебя. Стоимость обсуждается отдельно.',
      colors: ['#666492', '#72709f', '#7f7cac', '#8c89b9', '#9a97c6', '#8c89b9', '#7f7cac', '#72709f', '#666492', '#72709f', '#7f7cac', '#8c89b9', '#9a97c6', '#666492']
    }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const pad2 = (value) => String(value).padStart(2, '0');

  function plural(number, forms) {
    const n10 = number % 10;
    const n100 = number % 100;
    if (n10 === 1 && n100 !== 11) return forms[0];
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
    return forms[2];
  }

  const priceText = (title) => title.priceLabel || `${title.price} ₽`;

  

  const progressBar = $('#progress');

  function updateProgress() {
    if (!progressBar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const value = Math.min(1, Math.max(0, window.scrollY / max));
    progressBar.style.width = `${value * 100}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  

  const menuButton = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');

  function setMenu(open) {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      const willOpen = mobileMenu.hidden;
      setMenu(willOpen);
      if (willOpen) {
        const firstItem = $('a, button', mobileMenu);
        if (firstItem) firstItem.focus();
      }
    });

    $$('a, button', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('click', (event) => {
      if (mobileMenu.hidden) return;
      if (!mobileMenu.contains(event.target) && !menuButton.contains(event.target)) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMenu(false);
        menuButton.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 920 && !mobileMenu.hidden) setMenu(false);
    });
  }

  

  const toast = $('#toast');
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        
      }
    }

    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.left = '0';
      area.style.opacity = '0';
      area.style.pointerEvents = 'none';
      document.body.appendChild(area);
      area.focus();
      area.select();
      area.setSelectionRange(0, area.value.length);
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  $$('[data-copy-ip]').forEach((button) => {
    button.addEventListener('click', async () => {
      const copied = await copyText(IP);
      showToast(copied ? `IP скопирован: ${IP}` : `Не удалось скопировать. IP: ${IP}`);
    });
  });

  

  const heroCountdown = $('#hero-countdown');
  const heroCaption = $('#hero-countdown-caption');
  const heroCells = heroCountdown
    ? {
        days: $('[data-days]', heroCountdown),
        hours: $('[data-hours]', heroCountdown),
        minutes: $('[data-minutes]', heroCountdown),
        seconds: $('[data-seconds]', heroCountdown),
        daysUnit: $('[data-unit="days"]', heroCountdown),
        hoursUnit: $('[data-unit="hours"]', heroCountdown),
        minutesUnit: $('[data-unit="minutes"]', heroCountdown),
        secondsUnit: $('[data-unit="seconds"]', heroCountdown)
      }
    : null;

  const phaseNodes = $$('.phase[data-phase-date]').map((node) => ({
    node,
    time: Date.parse(node.dataset.phaseDate),
    output: $('[data-countdown]', node)
  }));

  function setHeroCountdown(msLeft) {
    if (!heroCells) return;

    if (msLeft > 0) {
      const total = Math.ceil(msLeft / 1000);
      const days = Math.floor(total / 86400);
      const hours = Math.floor((total % 86400) / 3600);
      const minutes = Math.floor((total % 3600) / 60);
      const seconds = total % 60;

      heroCells.days.textContent = pad2(days);
      heroCells.hours.textContent = pad2(hours);
      heroCells.minutes.textContent = pad2(minutes);
      heroCells.seconds.textContent = pad2(seconds);

      heroCells.daysUnit.textContent = plural(days, ['день', 'дня', 'дней']);
      heroCells.hoursUnit.textContent = plural(hours, ['час', 'часа', 'часов']);
      heroCells.minutesUnit.textContent = plural(minutes, ['минута', 'минуты', 'минут']);
      heroCells.secondsUnit.textContent = plural(seconds, ['секунда', 'секунды', 'секунд']);

      if (heroCaption) heroCaption.textContent = 'до открытия';
    } else {
      heroCells.days.textContent = '00';
      heroCells.hours.textContent = '00';
      heroCells.minutes.textContent = '00';
      heroCells.seconds.textContent = '00';
      heroCells.daysUnit.textContent = 'дней';
      heroCells.hoursUnit.textContent = 'часов';
      heroCells.minutesUnit.textContent = 'минут';
      heroCells.secondsUnit.textContent = 'секунд';
      if (heroCaption) heroCaption.textContent = 'сервер открыт · заходи в игру';
    }
  }

  function updateCountdowns() {
    const now = Date.now();
    setHeroCountdown(OPENING.getTime() - now);

    phaseNodes.forEach(({ node, time, output }) => {
      if (!output) return;

      const left = time - now;
      if (left > 0) {
        const days = Math.floor(left / 86400000);
        node.classList.remove('is-open');
        output.removeAttribute('data-open');

        if (days >= 1) {
          output.textContent = `через ${days} дн.`;
        } else if (left >= 3600000) {
          output.textContent = `через ${Math.ceil(left / 3600000)} ч.`;
        } else {
          output.textContent = `через ${Math.max(1, Math.ceil(left / 60000))} мин.`;
        }
      } else {
        node.classList.add('is-open');
        output.setAttribute('data-open', 'true');
        output.textContent = 'открыто';
      }
    });
  }

  updateCountdowns();
  window.setInterval(updateCountdowns, 1000);

  

  const chatTitle = $('#chat-title');
  const nickInput = $('#nick-input');
  const chatNick = $('#chat-nick');
  const selectedName = $('#selected-name');
  const selectedPrice = $('#selected-price');
  const selectedDesc = $('#selected-desc');
  const orderLink = $('#order-link');
  const tryStatus = $('#try-status');
  const pillsHost = $('#title-pills');

  function paintGradient(element, text, colors) {
    if (!element) return;
    element.textContent = '';
    const fragment = document.createDocumentFragment();
    let colorIndex = 0;

    Array.from(text).forEach((char) => {
      if (char === ' ') {
        fragment.appendChild(document.createTextNode(' '));
        return;
      }
      const span = document.createElement('span');
      span.className = 'grad-char';
      span.textContent = char;
      span.style.color = colors[Math.min(colorIndex, colors.length - 1)];
      colorIndex += 1;
      fragment.appendChild(span);
    });

    element.appendChild(fragment);
  }

  const pills = [];

  if (pillsHost) {
    titles.forEach((title) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'title-pill';
      pill.dataset.title = title.id;
      pill.setAttribute('aria-pressed', 'false');
      pill.style.setProperty('--dot', title.accent);

      const name = document.createElement('span');
      name.className = 'pill-name';

      const dot = document.createElement('span');
      dot.className = 'pill-dot';
      dot.setAttribute('aria-hidden', 'true');

      name.appendChild(dot);
      name.appendChild(document.createTextNode(title.name));

      const price = document.createElement('span');
      price.className = 'pill-price';
      price.textContent = priceText(title);

      pill.appendChild(name);
      pill.appendChild(price);
      pill.addEventListener('click', () => selectTitle(title.id));
      pillsHost.appendChild(pill);
      pills.push(pill);
    });
  }

  function selectTitle(id) {
    const title = titles.find((item) => item.id === id);
    if (!title) return;

    pills.forEach((pill) => {
      const active = pill.dataset.title === id;
      pill.classList.toggle('is-selected', active);
      pill.setAttribute('aria-pressed', String(active));
    });

    paintGradient(chatTitle, title.name, title.colors);

    if (selectedName) selectedName.textContent = title.name;
    if (selectedPrice) selectedPrice.textContent = priceText(title);
    if (selectedDesc) selectedDesc.textContent = title.desc;

    if (orderLink) {
      orderLink.href = ORDER_URL;
      orderLink.setAttribute('aria-label', `Заказать титул ${title.name} в Telegram`);
    }

    const priceNote = title.priceLabel ? '' : `, ${title.price} ${plural(title.price, ['рубль', 'рубля', 'рублей'])}`;
    if (tryStatus) tryStatus.textContent = `Выбран титул ${title.name}${priceNote}.`;
  }

  if (nickInput && chatNick) {
    const cleanNick = (value) => value.replace(/[^A-Za-z0-9_]/g, '').slice(0, 16);

    nickInput.addEventListener('input', () => {
      const clean = cleanNick(nickInput.value);
      if (clean !== nickInput.value) nickInput.value = clean;
      chatNick.textContent = clean || 'Steve';
    });

    nickInput.addEventListener('blur', () => {
      const clean = cleanNick(nickInput.value);
      nickInput.value = clean;
      chatNick.textContent = clean || 'Steve';
    });
  }

  

  const infoDialog = $('#info-dialog');
  const infoTitle = $('#info-title');
  const infoBody = $('#info-body');
  const infoTemplates = {
    launcher: $('#tpl-launcher'),
    rules: $('#tpl-rules'),
    mods: $('#tpl-mods')
  };
  const infoTitles = {
    launcher: 'Aeterna Launcher',
    rules: 'Правила проекта',
    mods: 'Разрешённые клиенты и моды'
  };

  function openInfo(key) {
    const template = infoTemplates[key];
    if (!infoDialog || !template) return;
    if (infoTitle) infoTitle.textContent = infoTitles[key] || '';
    if (infoBody) {
      infoBody.replaceChildren();
      infoBody.appendChild(template.content.cloneNode(true));
      infoBody.scrollTop = 0;
    }
    infoDialog.showModal();
  }

  $$('[data-info]').forEach((button) => {
    button.addEventListener('click', () => {
      setMenu(false);
      openInfo(button.dataset.info);
    });
  });

  $('[data-close-info]')?.addEventListener('click', () => infoDialog.close());

  infoDialog?.addEventListener('click', (event) => {
    if (event.target === infoDialog) infoDialog.close();
  });

  selectTitle('tg');
})();
