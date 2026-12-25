// Аккаунты, заказы, спецпредложения и админ-панель Nol Project (Firebase).
const CONFIG = {
  firebase: { apiKey: 'AIzaSyBt7lwaKtkw-ANFl2gW0bJer1UgtHdO2v4', authDomain: 'nol-project-9a63a.firebaseapp.com', projectId: 'nol-project-9a63a', storageBucket: 'nol-project-9a63a.firebasestorage.app', messagingSenderId: '666900637164', appId: '1:666900637164:web:fb4034f8768fbd83544cc9' },
  telegram: 'Nol_project'
};
const ADMIN = 'mr_nolinsk';
const NICK_DOMAIN = '@nolproject.app';              // как на прошлом сайте: вход по нику
const ADMIN_EMAIL = ADMIN + NICK_DOMAIN;            // то же значение есть в firestore.rules
const PAGES = { index: 'Главная', sayty: 'Сайты', telegram: 'Telegram-боты', discord: 'Discord-боты', backend: 'Backend и API', bazy: 'Базы данных', programmy: 'Программы' };
const KINDS = ['Лендинг', 'Сайт или магазин', 'Telegram-бот', 'Discord-бот', 'Backend / API', 'Программа или скрипт', 'База данных', 'Mini App', 'Другое'];
const OLD_KINDS = { mod: 'Мод или плагин для Minecraft', app: 'Программа или приложение', util: 'Утилита, бот или скрипт', fix: 'Доработка проекта' };
const STATUS = { new: 'Новый', work: 'В работе', done: 'Готов', rej: 'Отклонён' };

/* ---------- помощники ---------- */
const h = (tag, props, ...kids) => {
  const e = document.createElement(tag);
  for (const k in props || {}) {
    const v = props[k];
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...kids.flat(9).filter(c => c != null && c !== false));
  return e;
};
const svg = d => { const s = h('span', { class: 'na-ic', 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 24 24">${d}</svg>`; return s; }; // только свои константы
const ICON = {
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 8 8-5.5V7l-8 5.5L4 7v.5Z"/>',
  lock: '<path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm2 0h6V7a3 3 0 0 0-6 0Z"/>',
  user: '<path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5 0-9 2.5-9 6v2h18v-2c0-3.500-4-6-9-6Z"/>',
  eye: '<path d="M12 5c5 0 9 4.500 10 7-1 2.500-5 7-10 7S3 14.500 2 12c1-2.500 5-7 10-7Zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/>',
  google: '<path fill="#4285f4" d="M22 12.2c0-.7-.1-1.400-.2-2H12v3.900h5.6a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.800 3.1-4.500 3.1-7.600Z"/><path fill="#34a853" d="M12 22c2.800 0 5.200-.9 6.900-2.500l-3.4-2.600c-.9.600-2.1 1-3.500 1-2.700 0-5-1.800-5.800-4.300H2.700v2.700A10 10 0 0 0 12 22Z"/><path fill="#fbbc05" d="M6.200 13.600a6 6 0 0 1 0-3.800V7.100H2.7a10 10 0 0 0 0 9.200Z" transform="translate(0 .300)"/><path fill="#ea4335" d="M12 5.900c1.500 0 2.900.500 4 1.500l3-3A10 10 0 0 0 2.700 7.400l3.500 2.700C7 7.700 9.300 5.900 12 5.900Z"/>',
  discord: '<path d="M19.3 5.3A17 17 0 0 0 15 4l-.5 1a16 16 0 0 0-5 0L9 4a17 17 0 0 0-4.3 1.300C2 9.400 1.3 13.400 1.6 17.300A17 17 0 0 0 6.900 20l1.100-1.800-1.700-.8.4-.3a12 12 0 0 0 10.600 0l.4.300-1.700.8 1.1 1.800a17 17 0 0 0 5.300-2.700c.4-4.500-.7-8.400-3.1-12ZM8.500 14.900c-1 0-1.900-1-1.900-2.100s.8-2.100 1.900-2.100 1.900 1 1.900 2.100-.8 2.100-1.900 2.100Zm7 0c-1 0-1.900-1-1.900-2.100s.8-2.100 1.9-2.100 1.9 1 1.9 2.100-.8 2.100-1.900 2.100Z"/>',
  github: '<path d="M12 2a10 10 0 0 0-3.200 19.500c.5.100.7-.2.7-.5v-1.900c-2.800.6-3.400-1.200-3.4-1.200-.5-1.100-1.1-1.400-1.1-1.400-.9-.6.100-.6.1-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.300 1.100 2.900.800.1-.6.4-1.100.6-1.300-2.200-.3-4.600-1.100-4.6-5a4 4 0 0 1 1-2.700c-.1-.3-.4-1.300.1-2.700 0 0 .9-.3 2.800 1a9.500 9.500 0 0 1 5 0c1.900-1.300 2.700-1 2.7-1 .6 1.400.2 2.400.1 2.700a4 4 0 0 1 1 2.700c0 3.800-2.300 4.700-4.600 4.900.4.300.7.900.7 1.800V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/>'
};
const millis = t => t?.toMillis ? t.toMillis() : 0;
const date = t => millis(t) ? new Date(millis(t)).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' }) : '—';
const day = (back = 0) => new Date(Date.now() - back * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Europe/Moscow' });
const pageKey = () => { const f = location.pathname.split('/').pop().replace('.html', '') || 'index'; return Object.keys(PAGES).find(k => f === k || f.startsWith(k + '-')) || 'index'; };
const errRu = e => {
  const c = String(e?.code || e?.message || e);
  if (/bad-nick/.test(c)) return 'Ник: 3–20 латинских букв, цифр или _ (не начинается с g_).';
  if (/nick-taken|email-already-in-use/.test(c)) return 'Такой ник или почта уже заняты.';
  if (/invalid-credential|user-not-found|wrong-password/.test(c)) return 'Неверная почта, ник или пароль.';
  if (/invalid-email/.test(c)) return 'Проверьте адрес почты.';
  if (/weak-password/.test(c)) return 'Пароль должен быть не короче 6 символов.';
  if (/too-many-requests/.test(c)) return 'Слишком много попыток. Подождите немного.';
  if (/popup-closed|cancelled-popup|user-cancelled/.test(c)) return 'Окно входа закрыто.';
  if (/popup-blocked/.test(c)) return 'Браузер заблокировал окно входа. Разрешите всплывающие окна.';
  if (/unauthorized-domain/.test(c)) return 'Этот домен не добавлен в Firebase (Authentication → Settings → Authorized domains).';
  if (/operation-not-allowed/.test(c)) return 'Этот способ входа пока не подключён.';
  if (/account-exists/.test(c)) return 'Эта почта уже привязана к другому способу входа.';
  if (/permission-denied/.test(c)) return 'Нет доступа. Проверьте, что опубликованы новые правила базы.';
  if (/network|unavailable/.test(c)) return 'Нет связи с сервером. Проверьте интернет.';
  return 'Что-то пошло не так. Попробуйте ещё раз.';
};

/* ---------- состояние ---------- */
let A, F, auth, db, user = null, view = 'login', draft = null, busyAuth = false, registering = false, lastFocus = null;
const isAdmin = () => user?.email === ADMIN_EMAIL;

/* ---------- каркас ---------- */
const headBtn = h('button', { type: 'button', class: 'na-head', onclick: () => open(user ? (isAdmin() ? 'all' : 'orders') : 'login') }, 'Войти');
document.querySelector('#th').before(headBtn);
const body = h('div', { class: 'na-body' });
const closeBtn = h('button', { type: 'button', class: 'na-x', 'aria-label': 'Закрыть', onclick: () => close() }, '✕');
const box = h('div', { class: 'na-box', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Аккаунт', tabindex: '-1' }, closeBtn, body);
const root = h('div', { class: 'na', hidden: true, onmousedown: e => { if (e.target === root) close(); } }, box);
const toastEl = h('div', { class: 'na-toast', role: 'status' });
document.body.append(root, toastEl);
let toastT;
const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 4000); };

function open(v) {
  if (root.hidden) lastFocus = document.activeElement;
  view = v; root.hidden = false; document.documentElement.style.overflow = 'hidden';
  render(); box.focus();
}
function close() { root.hidden = true; document.documentElement.style.overflow = ''; lastFocus?.focus?.(); }
addEventListener('keydown', e => {
  if (root.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'Tab') { // фокус не уходит из окна
    const f = [...box.querySelectorAll('button,input,select,textarea,a[href]')].filter(x => x.offsetParent && !x.disabled);
    if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === box)) { e.preventDefault(); f.at(-1)?.focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0]?.focus(); }
  }
});

function render() {
  if (!user && view !== 'register') view = 'login';
  if (user && (view === 'login' || view === 'register')) view = 'orders';
  box.classList.toggle('na-auth', !user);
  body.replaceChildren(user ? cabinet() : authScreen());
  body.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

/* ---------- вход и регистрация ---------- */
function field(icon, attrs) {
  const input = h('input', attrs);
  const eye = attrs.type === 'password' && h('button', { type: 'button', class: 'na-eye', 'aria-label': 'Показать пароль', onclick: () => { input.type = input.type === 'password' ? 'text' : 'password'; eye.classList.toggle('on'); } }, svg(ICON.eye));
  return h('label', { class: 'na-field' }, svg(ICON[icon]), h('span', { class: 'sr' }, attrs.placeholder), input, eye);
}
function authScreen() {
  const reg = view === 'register';
  const msg = h('p', { class: 'na-msg', role: 'alert' });
  const say = (t, ok) => { msg.textContent = t; msg.classList.toggle('ok', !!ok); };
  const nick = reg && field('user', { name: 'nick', placeholder: 'Ник (латиница, 3–20 знаков)', autocomplete: 'username', autocapitalize: 'none', maxlength: 20, required: true });
  const login = field('mail', reg ? { name: 'login', type: 'email', placeholder: 'Электронная почта', autocomplete: 'email', required: true }
    : { name: 'login', placeholder: 'Электронная почта или ник', autocomplete: 'username', autocapitalize: 'none', required: true });
  const pass = field('lock', { name: 'pass', type: 'password', placeholder: 'Пароль', autocomplete: reg ? 'new-password' : 'current-password', minlength: 6, required: true });
  const remember = h('input', { type: 'checkbox', name: 'remember', checked: true });
  const submit = h('button', { class: 'na-main' }, reg ? 'Зарегистрироваться →' : 'Войти →');

  const run = async fn => {
    if (!auth) return say('Сервер входа ещё загружается или недоступен. Повторите через пару секунд.');
    submit.disabled = busyAuth = true; say('');
    try { await fn(); } catch (e) { console.warn(e); say(errRu(e)); }
    submit.disabled = busyAuth = false;
    if (user && !root.hidden) finishLogin();
  };
  const persist = () => A.setPersistence(auth, remember.checked ? A.browserLocalPersistence : A.browserSessionPersistence);

  const form = h('form', { onsubmit: e => {
    e.preventDefault();
    const d = new FormData(e.target), id = d.get('login').trim().toLowerCase(), p = d.get('pass');
    run(async () => {
      await persist();
      if (reg) { registering = true; try { await register(d.get('nick').trim().toLowerCase(), id, p); } finally { registering = false; } }
      else await A.signInWithEmailAndPassword(auth, id.includes('@') ? id : id + NICK_DOMAIN, p);
    });
  } }, nick, login, pass,
    h('div', { class: 'na-row' }, h('label', { class: 'na-check' }, remember, 'Запомнить меня'),
      !reg && h('button', { type: 'button', class: 'na-link', onclick: async () => {
        const m = form.elements.login.value.trim();
        if (!m.includes('@') || m.endsWith(NICK_DOMAIN)) return say(`Впишите почту аккаунта. Если регистрировались по нику, напишите в Telegram @${CONFIG.telegram}.`);
        run(async () => { await A.sendPasswordResetEmail(auth, m); say('Если такой аккаунт есть, письмо для сброса пароля отправлено.', true); });
      } }, 'Забыли пароль?')),
    msg, submit);

  // signInWithPopup вызывается сразу по клику, иначе браузер блокирует окно
  const social = Provider => run(async () => { await A.signInWithPopup(auth, new A[Provider]()); });
  const soc = (icon, label, fn) => h('button', { type: 'button', 'aria-label': label, title: label, onclick: fn }, svg(ICON[icon]));

  return h('div', { class: 'na-split' },
    h('div', { class: 'na-hello' },
      h('span', { class: 'na-pill' }, 'Добро пожаловать'),
      h('h2', null, reg ? 'Создайте свой ' : 'Войдите в свой ', h('em', null, 'аккаунт')),
      h('p', null, 'Заказы, их статус и спецпредложения Nol Project в одном месте.'),
      h('img', { src: 'img/auth-laptop.webp', width: 478, height: 247, alt: '' })),
    h('div', { class: 'na-form' },
      h('h3', null, reg ? 'Регистрация' : 'Вход в аккаунт'),
      h('p', { class: 'mut' }, reg ? 'Заполните три поля' : 'Введите свои данные для входа'),
      form,
      h('div', { class: 'na-or' }, 'или'),
      h('div', { class: 'na-social' },
        soc('google', 'Войти через Google', () => social('GoogleAuthProvider')),
        soc('discord', 'Войти через Discord', () => say('Вход через Discord пока не подключён.')),
        soc('github', 'Войти через GitHub', () => social('GithubAuthProvider'))),
      h('p', { class: 'na-switch' }, reg ? 'Уже есть аккаунт? ' : 'Нет аккаунта? ',
        h('button', { type: 'button', class: 'na-link', onclick: () => open(reg ? 'login' : 'register') }, reg ? 'Войдите' : 'Зарегистрируйтесь'))));
}

async function register(nick, email, pass) {
  const bad = m => { throw Object.assign(new Error(m), { code: m }); };
  if (!/^[a-z0-9_]{3,20}$/.test(nick) || nick.startsWith('g_')) bad('bad-nick');
  if (nick === ADMIN || email.endsWith(NICK_DOMAIN)) bad('nick-taken');
  if ((await F.getDoc(F.doc(db, 'nicks', nick))).exists()) bad('nick-taken');
  const { user: u } = await A.createUserWithEmailAndPassword(auth, email, pass);
  try { await F.setDoc(F.doc(db, 'nicks', nick), { uid: u.uid }); }
  catch (e) { await A.deleteUser(u).catch(() => {}); throw e; }
  await A.updateProfile(u, { displayName: nick });
  await F.setDoc(F.doc(db, 'users', u.uid), { nick, email, createdAt: F.serverTimestamp(), lastSeen: F.serverTimestamp() });
  user = { uid: u.uid, email, nick };
  headBtn.textContent = nick;
}

async function loadUser(u) {
  const email = (u.email || '').toLowerCase(), local = email.split('@')[0];
  const ref = F.doc(db, 'users', u.uid);
  let data = null;
  try { data = (await F.getDoc(ref)).data(); } catch (e) { console.warn(e); }
  const nick = data?.nick || (email.endsWith(NICK_DOMAIN) ? local : u.displayName && u.providerData[0]?.providerId === 'password' ? u.displayName : 'g_' + (local || u.uid.slice(0, 6)));
  const patch = { lastSeen: F.serverTimestamp() };
  if (email) patch.email = email;
  if (!data) Object.assign(patch, { nick, createdAt: F.serverTimestamp() });
  F.setDoc(ref, patch, { merge: true }).catch(e => console.warn(e));
  return { uid: u.uid, email, nick };
}

function finishLogin() {
  if (draft) view = 'new';
  else if (view === 'login' || view === 'register') view = isAdmin() ? 'all' : 'orders';
  render();
}

/* ---------- кабинет ---------- */
const TABS = [['orders', 'Мои заказы'], ['new', 'Новый заказ'], ['offers', 'Спецпредложения']];
const ADMIN_TABS = [['all', 'Все заказы'], ['users', 'Пользователи'], ['views', 'Просмотры'], ['manage', 'Управление акциями']];

function cabinet() {
  const tabs = isAdmin() ? TABS.concat(ADMIN_TABS) : TABS;
  if (!tabs.some(t => t[0] === view)) view = 'orders';
  const page = h('div', { class: 'na-page', 'aria-live': 'polite' }, h('p', { class: 'mut' }, 'Загрузка…'));
  const current = view;
  Promise.resolve(VIEWS[current]()).then(nodes => page.replaceChildren(h('h3', null, tabs.find(t => t[0] === current)[1]), ...[nodes].flat()))
    .catch(e => { console.warn(e); page.replaceChildren(h('p', { class: 'na-msg' }, errRu(e)), h('button', { type: 'button', class: 'na-btn', onclick: render }, 'Повторить')); });
  return h('div', { class: 'na-cab' },
    h('aside', null,
      h('div', { class: 'na-who' }, h('b', null, user.nick[0].toUpperCase()), h('div', null, h('strong', null, user.nick), h('small', null, isAdmin() ? 'Администратор' : user.email))),
      h('nav', { 'aria-label': 'Разделы кабинета' }, tabs.map(([k, t]) => h('button', { type: 'button', 'aria-current': k === view ? 'page' : null, onclick: () => open(k) }, t))),
      h('button', { type: 'button', class: 'na-out', onclick: async () => { await A.signOut(auth); draft = null; close(); toast('Вы вышли из аккаунта'); } }, 'Выйти')),
    page);
}

const rows = s => s.docs.map(d => ({ id: d.id, ...d.data() }));
const empty = (text, label, to) => h('div', { class: 'na-card' }, h('p', { class: 'mut' }, text), label && h('button', { type: 'button', class: 'na-btn y', onclick: () => open(to) }, label));
// действие с сообщением об ошибке и защитой от двойного клика
const act = async (btn, fn, done) => { btn.disabled = true; try { await fn(); if (done) toast(done); } catch (e) { console.warn(e); toast(errRu(e)); } btn.disabled = false; };

function orderCard(o, admin) {
  const status = STATUS[o.status] ? o.status : 'new';
  const steps = status === 'rej' ? ['rej'] : ['new', 'work', 'done'];
  const extra = [['Название', o.title], ['Оценка', o.est], ['Срок', o.deadline], ['Бюджет', o.budget], ['Платформа', [].concat(o.platform || []).join(', ')], ['Версия', o.version], ['Сторона', o.side], ['Функции', o.features], ['Ссылки', o.links], ['Дополнительно', o.extras], ['Количество', o.qty], ['Скидка', o.discount && o.discount + '%']].filter(x => x[1]);
  const card = h('article', { class: 'na-card' },
    h('div', { class: 'na-row' }, h('strong', null, OLD_KINDS[o.kind] || o.kind || 'Заказ'), h('span', { class: 'na-st ' + status }, STATUS[status])),
    h('small', { class: 'mut' }, date(o.createdAt) + (admin ? ` · ${o.nick || 'гость'}${o.name ? ' · ' + o.name : ''}` : '')),
    h('div', { class: 'na-track', 'aria-hidden': 'true' }, steps.map((s, i) => h('span', { class: i <= steps.indexOf(status) ? 'on ' + status : '' }, STATUS[s]))),
    (o.task || o.desc) && h('p', { class: 'na-pre' }, o.task || o.desc),
    extra.map(([k, v]) => h('p', { class: 'na-pre' }, h('span', { class: 'mut' }, k + ': '), String(v))),
    o.contact && h('p', null, h('span', { class: 'mut' }, 'Контакт: '), o.contact),
    (o.images || []).filter(s => /^data:image\//.test(s)).map(s => h('img', { class: 'na-thumb', src: s, alt: 'Приложение к заказу' })),
    !admin && o.adminNote && h('p', { class: 'na-note' }, 'Ответ: ' + o.adminNote));
  if (admin) {
    const select = h('select', { 'aria-label': 'Статус' }, Object.entries(STATUS).map(([k, v]) => h('option', { value: k, selected: k === status }, v)));
    const note = h('textarea', { 'aria-label': 'Ответ клиенту', placeholder: 'Ответ клиенту (он увидит его в заказе)', maxlength: 1000, rows: 2 });
    note.value = o.adminNote || '';
    card.append(select, note, h('div', { class: 'na-row' },
      h('button', { type: 'button', class: 'na-btn y', onclick: e => act(e.target, () => F.updateDoc(F.doc(db, 'requests', o.id), { status: select.value, adminNote: note.value.trim() }), 'Сохранено') }, 'Сохранить'),
      h('button', { type: 'button', class: 'na-btn', onclick: e => { if (confirm('Удалить заказ без возможности восстановления?')) act(e.target, async () => { await F.deleteDoc(F.doc(db, 'requests', o.id)); card.remove(); }, 'Заказ удалён'); } }, 'Удалить')));
  }
  return card;
}

const getOffers = async () => rows(await F.getDocs(F.collection(db, 'offers'))).sort((a, b) => millis(b.createdAt) - millis(a.createdAt));
const offerCard = (o, extra) => h('article', { class: 'na-card na-offer' }, h('strong', null, o.title), h('p', { class: 'na-pre' }, o.text), o.until && h('small', null, 'Действует до ' + o.until.split('-').reverse().join('.')), extra);

const VIEWS = {
  async orders() {
    const list = rows(await F.getDocs(F.query(F.collection(db, 'requests'), F.where('uid', '==', user.uid)))).sort((a, b) => millis(b.createdAt) - millis(a.createdAt));
    return list.length ? list.map(o => orderCard(o)) : empty('Заказов пока нет.', 'Оформить первый заказ', 'new');
  },
  new() {
    const d = draft || {};
    const kind = h('select', { name: 'kind' }, KINDS.map(k => h('option', { selected: k === d.kind }, k)));
    const task = h('textarea', { name: 'task', rows: 6, maxlength: 4000, required: true, placeholder: 'Что должна делать программа?' });
    task.value = d.task || '';
    return h('form', { class: 'na-card', onsubmit: e => {
      e.preventDefault();
      const f = new FormData(e.target), btn = e.submitter;
      act(btn, async () => {
        const data = { name: user.nick.slice(0, 80), contact: f.get('contact').trim(), kind: f.get('kind'), task: f.get('task').trim(), uid: user.uid, nick: user.nick, status: 'new', createdAt: F.serverTimestamp() };
        if (!data.task || !data.contact) throw new Error('empty');
        if (d.est) data.est = d.est;
        await F.addDoc(F.collection(db, 'requests'), data);
        draft = null; open('orders');
      }, 'Заказ отправлен');
    } },
      h('label', null, 'Тип проекта', kind),
      h('label', null, 'Описание задачи', task),
      h('label', null, 'Как с вами связаться', h('input', { name: 'contact', maxlength: 120, required: true, placeholder: '@ваш_telegram', value: d.contact || '' })),
      d.est && h('p', { class: 'mut' }, 'Оценка калькулятора: ' + d.est),
      h('button', { class: 'na-btn y' }, 'Отправить заказ'));
  },
  async offers() {
    const today = day();
    const list = (await getOffers()).filter(o => !o.until || o.until >= today);
    return list.length ? list.map(o => offerCard(o, h('button', { type: 'button', class: 'na-btn y', onclick: () => { draft = { task: `По предложению «${o.title}»:\n` }; open('new'); } }, 'Воспользоваться'))) : empty('Сейчас активных предложений нет. Загляните позже.');
  },
  async all() {
    const list = rows(await F.getDocs(F.query(F.collection(db, 'requests'), F.orderBy('createdAt', 'desc'), F.limit(300))));
    const holder = h('div', { class: 'na-list' });
    const filter = h('select', { 'aria-label': 'Фильтр по статусу', onchange: () => draw() }, h('option', { value: '' }, `Все (${list.length})`), Object.entries(STATUS).map(([k, v]) => h('option', { value: k }, `${v} (${list.filter(o => o.status === k).length})`)));
    const draw = () => { const l = list.filter(o => !filter.value || o.status === filter.value); holder.replaceChildren(...(l.length ? l.map(o => orderCard(o, true)) : [empty('Заказов нет.')])); };
    draw();
    return [filter, holder];
  },
  async users() {
    const list = rows(await F.getDocs(F.collection(db, 'users'))).sort((a, b) => millis(b.createdAt) - millis(a.createdAt));
    // резервируем ники аккаунтов с прошлого сайта, чтобы их не заняли повторно
    list.forEach(u => { if (/^[a-z0-9_]{3,20}$/.test(u.nick || '') && !u.nick.startsWith('g_')) F.setDoc(F.doc(db, 'nicks', u.nick), { uid: u.id }).catch(() => {}); });
    const holder = h('div', { class: 'na-list' });
    const q = h('input', { type: 'search', placeholder: 'Поиск по нику или почте', 'aria-label': 'Поиск пользователей', oninput: () => draw() });
    const draw = () => holder.replaceChildren(...list.filter(u => `${u.nick} ${u.email || ''}`.toLowerCase().includes(q.value.toLowerCase())).map(u =>
      h('article', { class: 'na-card' }, h('strong', null, u.nick || '—'), h('span', null, u.email && !u.email.endsWith(NICK_DOMAIN) ? u.email : 'вход по нику'), h('small', { class: 'mut' }, `Регистрация: ${date(u.createdAt)} · Был: ${date(u.lastSeen)}`))));
    draw();
    return [h('p', { class: 'mut' }, 'Всего пользователей: ' + list.length), q, holder];
  },
  async views() {
    const list = rows(await F.getDocs(F.collection(db, 'views')));
    const by = Object.fromEntries(list.map(x => [x.id, x]));
    const sum = (a, k = 'total') => a.reduce((s, x) => s + (x?.[k] || 0), 0);
    const last = Array.from({ length: 14 }, (_, i) => day(13 - i));
    const max = Math.max(1, ...last.map(d => by[d]?.total || 0));
    return [
      h('div', { class: 'na-stats' }, [['Сегодня', by[day()]?.total || 0], ['За 7 дней', sum(last.slice(-7).map(d => by[d]))], ['За всё время', sum(list)]].map(([k, v]) => h('div', { class: 'na-card' }, h('b', null, v), h('small', { class: 'mut' }, k)))),
      h('div', { class: 'na-card' }, h('strong', null, 'Последние 14 дней'), last.map(d => h('div', { class: 'na-bar' }, h('span', null, d.slice(8) + '.' + d.slice(5, 7)), h('i', null, h('u', { style: `width:${(by[d]?.total || 0) / max * 100}%` })), h('em', null, by[d]?.total || 0)))),
      h('div', { class: 'na-card' }, h('strong', null, 'По страницам за всё время'), Object.entries(PAGES).map(([k, t]) => h('div', { class: 'na-row' }, h('span', null, t), h('b', null, sum(list, k))))),
      h('p', { class: 'mut' }, 'Считается один просмотр страницы за визит. Ваши просмотры не учитываются, когда вы вошли как администратор.')
    ];
  },
  async manage() {
    const list = await getOffers();
    return [
      h('form', { class: 'na-card', onsubmit: e => {
        e.preventDefault();
        const f = new FormData(e.target);
        act(e.submitter, async () => {
          await F.addDoc(F.collection(db, 'offers'), { title: f.get('title').trim(), text: f.get('text').trim(), until: f.get('until'), createdAt: F.serverTimestamp() });
          open('manage');
        }, 'Предложение опубликовано');
      } },
        h('label', null, 'Заголовок', h('input', { name: 'title', maxlength: 80, required: true })),
        h('label', null, 'Описание', h('textarea', { name: 'text', rows: 3, maxlength: 600, required: true })),
        h('label', null, 'Действует до (можно не указывать)', h('input', { name: 'until', type: 'date' })),
        h('button', { class: 'na-btn y' }, 'Опубликовать')),
      ...list.map(o => offerCard(o, h('button', { type: 'button', class: 'na-btn', onclick: e => { if (confirm('Удалить предложение?')) act(e.target, async () => { await F.deleteDoc(F.doc(db, 'offers', o.id)); open('manage'); }, 'Удалено'); } }, 'Удалить')))
    ];
  }
};

/* ---------- заказ из калькулятора ---------- */
window.nolOrder = d => { draft = d; open(user ? 'new' : 'register'); if (!user) toast('Войдите или зарегистрируйтесь, чтобы отправить заказ'); };

/* ---------- запуск ---------- */
async function countView() {
  if (isAdmin()) return;
  const k = pageKey(), mark = 'nv_' + day() + k;
  try { if (sessionStorage.getItem(mark)) return; sessionStorage.setItem(mark, '1'); } catch (_) {}
  await F.setDoc(F.doc(db, 'views', day()), { total: F.increment(1), [k]: F.increment(1) }, { merge: true }).catch(e => console.warn(e));
}

(async () => {
  try {
    const base = 'https://www.gstatic.com/firebasejs/10.14.1/';
    const [App, Au, Fs] = await Promise.all(['app', 'auth', 'firestore'].map(n => import(`${base}firebase-${n}.js`)));
    const app = App.initializeApp(CONFIG.firebase);
    A = Au; F = Fs; db = F.getFirestore(app); auth = A.getAuth(app);
    let counted = false;
    A.onAuthStateChanged(auth, async u => {
      if (u && registering) return; // профиль создаст register()
      user = u ? await loadUser(u) : null;
      headBtn.textContent = user ? user.nick : 'Войти';
      if (!counted) { counted = true; countView(); }
      // во время отправки формы окно перерисует сам обработчик
      if (!root.hidden && !busyAuth) user ? finishLogin() : render();
    });
  } catch (e) {
    console.warn('Firebase не загрузился:', e);
  }
})();
