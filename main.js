/* =============================================================
   main.js — Floreria · ЛР №6 JavaScript
   Автор: Бородавка Анна
   Теми: DOM, події, alert/confirm, цикли, умовні оператори
   ============================================================= */

/* ─── 1. РІК У ФУТЕРІ (DOM) ─── */
(function () {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
})();


/* ─── 2. ВІТАННЯ (alert + if/else if) ─── */
(function () {
  if (sessionStorage.getItem('fl-greeted')) return;

  const hour = new Date().getHours();
  let greet;

  // Умовний оператор: час доби
  if (hour >= 5 && hour < 12) {
    greet = '🌅 Доброго ранку!';
  } else if (hour >= 12 && hour < 17) {
    greet = '☀️ Доброго дня!';
  } else if (hour >= 17 && hour < 22) {
    greet = '🌆 Доброго вечора!';
  } else {
    greet = '🌙 Добраніч!';
  }

  alert(`${greet}\n\nВітаємо у Floreria — квітковій майстерні!\nСвіжі квіти щодня · Доставка по Києву за 2 години. 🌹`);
  sessionStorage.setItem('fl-greeted', '1');
})();


/* ─── 3. БУРГЕР-МЕНЮ (DOM + події) ─── */
(function () {
  const header = document.querySelector('.header');
  const nav    = document.querySelector('.nav');
  if (!header || !nav) return;

  const btn = document.createElement('button');
  btn.className = 'burger';
  btn.setAttribute('aria-label', 'Відкрити меню');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span></span><span></span><span></span>';
  header.appendChild(btn);

  btn.addEventListener('click', function () {
    const open = nav.classList.toggle('nav--open');
    btn.classList.toggle('burger--active', open);
    btn.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('nav--open');
      btn.classList.remove('burger--active');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
})();


/* ─── 4. АКТИВНЕ ПОСИЛАННЯ МЕНЮ (scroll + for...of) ─── */
(function () {
  const sections = document.querySelectorAll('main section[id]');
  const links    = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;

    for (const section of sections) {          // for...of
      const top = section.offsetTop - 130;
      const bot = top + section.offsetHeight;
      const id  = section.getAttribute('id');

      if (scrollY >= top && scrollY < bot) {
        links.forEach(function (l) {
          l.classList.remove('nav__link--active');
          if (l.getAttribute('href') === '#' + id) {
            l.classList.add('nav__link--active');
          }
        });
        break;
      }
    }
  }, { passive: true });
})();


/* ─── 5. REVEAL-АНІМАЦІЯ (IntersectionObserver + for) ─── */
(function () {
  const els = document.querySelectorAll('.reveal, .flower-card, .why-card');

  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  for (let i = 0; i < els.length; i++) {   // for
    els[i].classList.add('reveal');
    els[i].style.transitionDelay = (i * 0.07) + 's';
    io.observe(els[i]);
  }
})();


/* ─── 6. ФІЛЬТР КАТАЛОГУ (масив + Set + for...of) ─── */
(function () {
  const filterBar = document.getElementById('catalog-filter');
  const cards     = document.querySelectorAll('.flower-card');
  if (!filterBar || !cards.length) return;

  // Збираємо унікальні категорії через Set
  const cats = new Set(['Всі']);
  cards.forEach(function (c) {
    const cat = c.getAttribute('data-cat');
    if (cat) cats.add(cat);
  });

  // Будуємо кнопки фільтру — for...of
  for (const cat of cats) {
    const btn = document.createElement('button');
    btn.className   = 'filter-btn' + (cat === 'Всі' ? ' filter-btn--active' : '');
    btn.textContent = cat;

    btn.addEventListener('click', function () {
      filterBar.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('filter-btn--active');
      });
      btn.classList.add('filter-btn--active');

      // Фільтруємо картки — for...of + умовний оператор
      for (const card of cards) {
        if (cat === 'Всі' || card.getAttribute('data-cat') === cat) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      }
    });

    filterBar.appendChild(btn);
  }
})();


/* ─── 7. КОНСТРУКТОР БУКЕТУ (DOM + масиви + цикли + умови) ─── */
(function () {
  // Дані квітів для палітри — масив об'єктів
  const FLOWERS = [
    { name: 'Червона троянда',       emoji: '🌹', price: 85  },
    { name: 'Рожева троянда',         emoji: '🥀', price: 75  },
    { name: 'Піон Sara Bernhardt',    emoji: '🌸', price: 120 },
    { name: 'Тюльпан Holland Beauty', emoji: '🌷', price: 45  },
    { name: 'Лілія Oriental',         emoji: '💐', price: 95  },
    { name: 'Хризантема кущова',      emoji: '🌼', price: 55  },
    { name: 'Евкаліпт',              emoji: '🌿', price: 30  },
    { name: 'Орхідея Phalaenopsis',   emoji: '🪷', price: 150 },
  ];

  const paletteEl    = document.getElementById('palette-grid');
  const itemsEl      = document.getElementById('bouquet-items');
  const emptyEl      = document.getElementById('bouquet-empty');
  const totalEl      = document.getElementById('bouquet-total-price');
  const clearBtn     = document.getElementById('bouquet-clear');
  const orderBtn     = document.getElementById('bouquet-order');
  if (!paletteEl || !itemsEl) return;

  let bouquet = [];   // масив квітів у букеті

  /* ── Будуємо палітру — цикл for ── */
  for (let i = 0; i < FLOWERS.length; i++) {
    const f    = FLOWERS[i];
    const item = document.createElement('button');
    item.className = 'palette-item';
    item.innerHTML =
      `<span class="palette-item__emoji">${f.emoji}</span>
       <span class="palette-item__name">${f.name}</span>
       <span class="palette-item__price">${f.price} грн</span>`;

    item.addEventListener('click', function () {
      addFlower(f);
    });
    paletteEl.appendChild(item);
  }

  /* ── Кнопки «+ До букету» з каталогу ── */
  document.querySelectorAll('.add-to-builder').forEach(function (btn) {
    btn.addEventListener('click', function () {
      addFlower({
        name:  btn.getAttribute('data-name'),
        emoji: btn.getAttribute('data-emoji'),
        price: Number(btn.getAttribute('data-price')),
      });
      // Прокручуємо до конструктора
      document.getElementById('builder').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ── Додати квітку ── */
  function addFlower(f) {
    bouquet.push({ ...f, id: Date.now() + Math.random() });
    render();
  }

  /* ── Видалити за id ── */
  function removeFlower(id) {
    bouquet = bouquet.filter(function (fl) { return fl.id !== id; });
    render();
  }

  /* ── Відмалювати букет ── */
  function render() {
    itemsEl.innerHTML = '';

    // Умовний оператор: показуємо заглушку або список
    if (bouquet.length === 0) {
      emptyEl.style.display = '';
      totalEl.textContent = '0 грн';
      return;
    }
    emptyEl.style.display = 'none';

    let total = 0;

    // Цикл for — рендеримо кожен елемент
    for (let i = 0; i < bouquet.length; i++) {
      const fl  = bouquet[i];
      total    += fl.price;

      const row = document.createElement('div');
      row.className = 'bouquet-item';
      row.innerHTML =
        `<span class="bouquet-item__emoji">${fl.emoji}</span>
         <span class="bouquet-item__name">${fl.name}</span>
         <span class="bouquet-item__price">${fl.price} грн</span>
         <button class="bouquet-item__remove" aria-label="Видалити">✕</button>`;

      row.querySelector('.bouquet-item__remove').addEventListener('click', function () {
        removeFlower(fl.id);
      });

      itemsEl.appendChild(row);
    }

    totalEl.textContent = total + ' грн';
  }

  /* ── Очистити букет ── */
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      // Умовний оператор: якщо букет порожній — нічого не робимо
      if (bouquet.length === 0) {
        alert('Букет вже порожній 😊');
        return;
      }
      bouquet = [];
      render();
    });
  }

  /* ── Замовити букет (confirm + alert) ── */
  if (orderBtn) {
    orderBtn.addEventListener('click', function () {
      if (bouquet.length === 0) {
        alert('Спочатку додайте квіти до букету! 🌸');
        return;
      }

      // Формуємо текст складу — цикл for
      let summary = '';
      for (let i = 0; i < bouquet.length; i++) {
        summary += `${bouquet[i].emoji} ${bouquet[i].name} — ${bouquet[i].price} грн\n`;
      }

      const total = bouquet.reduce(function (s, fl) { return s + fl.price; }, 0);

      // confirm() — підтвердження замовлення
      const ok = confirm(
        `🌹 Ваш букет (${bouquet.length} шт):\n\n${summary}\nРазом: ${total} грн\n\nПередати замовлення флористу?`
      );

      if (!ok) return;

      // alert() — підтвердження успіху
      alert(`✅ Замовлення прийнято!\n\nФлорист зв'яжеться з вами протягом 15 хвилин.\nДякуємо, що обрали Floreria! 🌷`);
      bouquet = [];
      render();

      // Прокрутка до форми замовлення
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });
  }
})();


/* ─── 8. ФОРМА ЗАМОВЛЕННЯ (createElement + validate + confirm + alert) ─── */
(function () {
  const mount = document.getElementById('order-form-mount');
  if (!mount) return;

  const form = document.createElement('form');
  form.className  = 'order-form';
  form.noValidate = true;

  // Опис полів — масив об'єктів, ітерація циклом for
  const fields = [
    { name: 'name',    type: 'text',     label: "Ваше ім'я",      placeholder: "Анна Бородавка",          full: false },
    { name: 'phone',   type: 'tel',      label: 'Телефон',         placeholder: '+380 XX XXX XX XX',        full: false },
    { name: 'email',   type: 'email',    label: 'Email',           placeholder: 'anna@example.com',         full: false },
    { name: 'address', type: 'text',     label: 'Адреса доставки', placeholder: 'вул. Хрещатик, 1, кв. 5', full: false },
    { name: 'date',    type: 'date',     label: 'Дата доставки',   placeholder: '',                         full: false },
    { name: 'time',    type: 'time',     label: 'Час доставки',    placeholder: '',                         full: false },
    { name: 'comment', type: 'textarea', label: 'Коментар / склад букету', placeholder: 'Напишіть побажання або склад букету, якщо не користувалися конструктором...', full: true },
  ];

  for (let i = 0; i < fields.length; i++) {
    const f     = fields[i];
    const group = document.createElement('div');
    group.className = 'form-group' + (f.full ? ' form-group--full' : '');

    const label       = document.createElement('label');
    label.htmlFor     = 'of-' + f.name;
    label.textContent = f.label;

    let input;
    if (f.type === 'textarea') {
      input = document.createElement('textarea');
      input.rows = 3;
    } else {
      input = document.createElement('input');
      input.type = f.type;
    }
    input.id          = 'of-' + f.name;
    input.name        = f.name;
    input.className   = 'form-input';
    if (f.placeholder) input.placeholder = f.placeholder;

    const errEl = document.createElement('span');
    errEl.className = 'form-error';
    errEl.setAttribute('aria-live', 'polite');

    group.appendChild(label);
    group.appendChild(input);
    group.appendChild(errEl);
    form.appendChild(group);
  }

  const submitBtn = document.createElement('button');
  submitBtn.type        = 'submit';
  submitBtn.className   = 'btn btn--rose form-submit';
  submitBtn.textContent = '🌹 Оформити замовлення';
  form.appendChild(submitBtn);

  mount.appendChild(form);

  /* Валідація — цикл for + умовні оператори */
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const inputs = form.querySelectorAll('.form-input');
    const errors = form.querySelectorAll('.form-error');
    let   valid  = true;

    // Скидаємо попередні помилки — for
    for (let i = 0; i < errors.length; i++) {
      errors[i].textContent = '';
      inputs[i].classList.remove('form-input--error');
    }

    // Перевірка кожного поля — for + умови
    for (let i = 0; i < inputs.length; i++) {
      const inp  = inputs[i];
      const val  = inp.value.trim();
      const name = inp.name;
      let   msg  = '';

      if (name === 'comment') continue;  // коментар необов'язковий

      if (val === '') {
        msg = "Обов'язкове поле";
      } else if (name === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msg = 'Некоректний email';
        }
      } else if (name === 'phone') {
        if (!/^\+?[\d\s\-()]{9,15}$/.test(val)) {
          msg = 'Некоректний номер телефону';
        }
      } else if (name === 'date') {
        // Умовний оператор: перевірка що дата не в минулому
        const chosen = new Date(val);
        const today  = new Date();
        today.setHours(0, 0, 0, 0);
        if (chosen < today) {
          msg = 'Дата не може бути в минулому';
        }
      }

      if (msg) {
        errors[i].textContent = msg;
        inp.classList.add('form-input--error');
        valid = false;
      }
    }

    if (!valid) return;

    const nameVal  = form.querySelector('#of-name').value.trim();
    const phoneVal = form.querySelector('#of-phone').value.trim();
    const dateVal  = form.querySelector('#of-date').value;
    const timeVal  = form.querySelector('#of-time').value;

    // confirm() — підтвердження замовлення
    const ok = confirm(
      `Підтвердіть замовлення:\n\nІм'я: ${nameVal}\nТелефон: ${phoneVal}\nДата: ${dateVal} о ${timeVal}\n\nОформити?`
    );
    if (!ok) return;

    // alert() — успіх
    alert(`🌷 Замовлення оформлено!\n\nДякуємо, ${nameVal}!\nНаш флорист зателефонує на ${phoneVal} протягом 15 хвилин для підтвердження.`);
    form.reset();
  });
})();


/* ─── 9. КНОПКА «ВГОРУ» (DOM + scroll + умова) ─── */
(function () {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      btn.classList.add('scroll-top--visible');
    } else {
      btn.classList.remove('scroll-top--visible');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
