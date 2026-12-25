/* Oyun Salonu — ana menü ve oyun ekranı
   Menü: oyun rayı (kartlar), seçili oyunun ayrıntısı, Oyna / Oyun bilgisi.
   Kartlardaki rozetler ve "son oynama" bilgisi oyuncunun geçmişinden üretilir:
   · YENİ  oyun, oyuncunun son oynamasından sonra güncellendiyse (catalog: updated, news)
   · SON   en son oynanan oyun
   Oyunlar iframe'de açılır; menüye dönünce duraklatılır, tekrar girince sürer. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const games = window.SALON_GAMES;
  const frames = new Map();

  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem('salon.' + key)) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem('salon.' + key, JSON.stringify(value)); } catch {} };

  let selected = Math.max(0, games.findIndex(g => g.id === read('selected', 'pota')));
  let active = null, noticeTimer;
  const played = read('played', {});              // { oyunId: son oynama zamanı (ms) }

  const targetOrigin = location.origin === 'null' ? '*' : location.origin;
  const send = (frame, type) => frame?.contentWindow?.postMessage({ type }, targetOrigin);
  const isModal = () => [...document.querySelectorAll('dialog')].some(d => d.open);

  /* ── Geçmişten türeyen bilgiler ─────────────────────────────────────── */
  const isNew = g => !!g.updated && (!played[g.id] || played[g.id] < Date.parse(g.updated));
  const lastPlayedId = () => Object.entries(played).sort((a, b) => b[1] - a[1])[0]?.[0];
  function best(g) {
    try { return Math.max(0, ...(g.best || []).map(k => Number(localStorage.getItem(k)) || 0)); }
    catch { return 0; }
  }
  function since(ts) {
    if (!ts) return 'Hiç oynamadın';
    const day = 864e5, start = new Date(); start.setHours(0, 0, 0, 0);
    if (ts >= start.getTime()) return 'Bugün';
    const days = Math.ceil((start.getTime() - ts) / day);
    if (days <= 1) return 'Dün';
    if (days < 7) return days + ' gün önce';
    if (days < 30) return Math.floor(days / 7) + ' hafta önce';
    return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long' }).format(new Date(ts));
  }

  /* ── Oyun rayı ──────────────────────────────────────────────────────── */
  const cards = games.map((g, i) => {
    const b = document.createElement('button');
    b.className = 'game-card';
    b.style.setProperty('--tile-top', g.top);
    b.style.setProperty('--tile-bottom', g.bottom);
    b.style.setProperty('--card-accent', g.accent);
    b.setAttribute('aria-pressed', 'false');
    const image = document.createElement('img');
    image.src = 'assets/' + g.art + '.svg';
    image.alt = '';
    const shade = document.createElement('div');
    shade.className = 'tile-shade';
    const label = document.createElement('span');
    label.className = 'tile-label';
    const title = document.createElement('strong');
    title.textContent = g.title;
    const sub = document.createElement('small');
    sub.textContent = g.subtitle;
    label.append(title, sub);
    const badge = document.createElement('span');
    badge.className = 'card-badge';
    badge.hidden = true;
    b.append(image, shade, label, badge);
    b.addEventListener('click', () => (i === selected ? launch() : select(i)));   // seçili karta ikinci dokunuş oynatır
    $('game-rail').append(b);
    return b;
  });

  function renderBadges() {
    const last = lastPlayedId();
    cards.forEach((b, i) => {
      const g = games[i], badge = b.querySelector('.card-badge');
      const fresh = isNew(g), recent = !fresh && g.id === last;
      badge.hidden = !(fresh || recent);
      badge.textContent = fresh ? 'YENİ' : 'SON';
      badge.classList.toggle('fresh', fresh);
      const extra = fresh ? ', yeni içerik' : recent ? ', son oynadığın' : '';
      b.setAttribute('aria-label', g.title + ' — ' + g.subtitle + extra);
    });
  }

  function select(index, focus = false) {
    selected = (index + games.length) % games.length;
    const g = games[selected];
    save('selected', g.id);
    document.body.dataset.game = g.id;
    document.documentElement.style.setProperty('--accent', g.accent);
    document.documentElement.style.setProperty('--ambient', g.rgb);
    $('hero-art').src = 'assets/' + g.art + '.svg';
    $('game-title').textContent = g.title;
    $('game-subtitle').textContent = g.subtitle;
    $('game-category').textContent = g.category.toLocaleUpperCase('tr-TR');
    $('game-description').textContent = g.description;
    $('game-control').textContent = g.control;
    const score = best(g);
    $('game-best').textContent = score ? score.toLocaleString('tr-TR') + ' ' + (g.unit || 'puan') : 'Henüz yok';
    $('game-last').textContent = since(played[g.id]);
    $('game-news').hidden = !isNew(g);
    $('game-news-text').textContent = g.news || 'Oyun güncellendi.';
    $('launch').querySelector('span').textContent = frames.has(g.id) ? 'Oyuna dön' : 'Oyna';
    cards.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)));
    renderBadges();
    if (focus) cards[selected].focus();
    cards[selected].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
  }

  /* ── Pencereler ─────────────────────────────────────────────────────── */
  function openDialog(id) {
    if (active) send(frames.get(active), 'hub:pause');
    $(id).showModal();
  }
  function info() {
    const g = games.find(x => x.id === active) || games[selected];
    $('info-category').textContent = g.category;
    $('info-title').textContent = g.title;
    $('info-description').textContent = g.description;
    for (const [id, items] of [['info-controls', g.controls], ['info-features', g.features]]) {
      $(id).replaceChildren();
      items.forEach(t => { const li = document.createElement('li'); li.textContent = t; $(id).append(li); });
    }
    $('info-launch').hidden = !!active;
    openDialog('info-dialog');
  }

  /* ── Oyun ekranı ────────────────────────────────────────────────────── */
  function launch() {
    const g = games[selected];
    if (active) send(frames.get(active), 'hub:pause');
    active = g.id;
    played[g.id] = Date.now();
    save('played', played);
    $('home').hidden = true;
    $('player').hidden = false;
    document.body.classList.add('player-open');
    $('player-title').textContent = g.title;
    frames.forEach(f => { f.classList.remove('active'); f.hidden = true; });
    let f = frames.get(g.id);
    if (!f) {
      f = document.createElement('iframe');
      f.className = 'game-frame';
      f.title = g.title + ' oyunu';
      f.allow = 'fullscreen; autoplay; gyroscope; accelerometer';
      f.setAttribute('allowfullscreen', '');
      frames.set(g.id, f);
      $('frames').append(f);
      loadFrame(f, g);
    } else {
      send(f, 'hub:resume');
      $('loading').hidden = true;
    }
    f.hidden = false;
    f.classList.add('active');
    f.focus();
  }
  function loadFrame(f, g) {
    $('loading').hidden = false;
    f.onload = () => {
      if (active === g.id) { $('loading').hidden = true; send(f, 'hub:resume'); f.focus(); }
    };
    f.src = g.path || ('games/' + g.id + '/index.html' + (g.id === 'pota' ? '?theme=salon-1' : ''));
  }
  function menu() {
    if (!active) return;
    send(frames.get(active), 'hub:pause');
    active = null;
    $('player').hidden = true;
    $('home').hidden = false;
    document.body.classList.remove('player-open');
    setWide(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    select(selected, true);
  }
  function notice(text) {
    clearTimeout(noticeTimer);
    $('player-notice').textContent = text;
    $('player-notice').hidden = false;
    noticeTimer = setTimeout(() => ($('player-notice').hidden = true), 3500);
  }

  /* ── Tam ekran ──────────────────────────────────────────────────────────
     iPhone tarayıcıları (hepsi WebKit) sayfaya tam ekran izni vermez; yalnızca
     videoda çalışır. Orada üst çubuğu gizleyip oyunu sayfanın tamamına yayarız.
     Tarayıcının kendi çubukları ancak salon Ana Ekran'dan açılınca kalkar. */
  const canFullscreen = !!$('player').requestFullscreen && document.fullscreenEnabled !== false;
  const iPhone = /iPhone|iPod/.test(navigator.userAgent);
  const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  let wide = false;
  function setWide(on) {
    if (wide === on) return;
    wide = on;
    $('player').classList.toggle('wide', on);
    $('exit-wide').hidden = !on;
    frames.forEach(f => send(f, on ? 'hub:wide-on' : 'hub:wide-off'));
  }
  function toggleWide() {
    setWide(!wide);
    if (!wide || installed) return;
    if (!iPhone) notice('Bu tarayıcı tam ekranı desteklemiyor. Üst çubuk gizlendi.');
    else if (!read('installSeen', false)) { save('installSeen', true); openDialog('install-dialog'); }
  }
  $('exit-wide').onclick = () => setWide(false);
  $('install-setting').hidden = !iPhone || installed;
  $('install-open').onclick = () => { $('settings-dialog').close(); openDialog('install-dialog'); };

  $('launch').onclick = launch;
  $('info-button').onclick = info;
  $('game-help').onclick = info;
  $('settings-button').onclick = () => openDialog('settings-dialog');
  document.querySelectorAll('[data-close]').forEach(b => (b.onclick = () => $(b.dataset.close).close()));
  document.querySelectorAll('dialog').forEach(d => {
    d.addEventListener('close', () => { if (active) send(frames.get(active), 'hub:resume'); });
    d.addEventListener('click', e => {                 // pencerenin dışına dokunmak kapatır
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
  });
  $('info-launch').onclick = () => { $('info-dialog').close(); launch(); };
  $('back-menu').onclick = menu;
  $('restart-game').onclick = () => { if (active) loadFrame(frames.get(active), games.find(g => g.id === active)); };
  $('fullscreen-game').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (canFullscreen) await $('player').requestFullscreen();
      else toggleWide();
    } catch { notice('Tam ekran açılamadı.'); }
  };

  /* ── Görünüm ayarları ───────────────────────────────────────────────── */
  $('motion-setting').checked = read('motion', !matchMedia('(prefers-reduced-motion: reduce)').matches);
  $('contrast-setting').checked = read('contrast', false);
  function appearance() {
    document.body.classList.toggle('no-motion', !$('motion-setting').checked);
    document.body.classList.toggle('high-contrast', $('contrast-setting').checked);
    save('motion', $('motion-setting').checked);
    save('contrast', $('contrast-setting').checked);
  }
  $('motion-setting').onchange = appearance;
  $('contrast-setting').onchange = appearance;
  appearance();

  /* ── Klavye ─────────────────────────────────────────────────────────── */
  document.addEventListener('keydown', e => {
    if (isModal() || e.repeat) return;
    if (active) { if (e.key === 'Escape') { e.preventDefault(); menu(); } return; }
    if (e.target.matches('input,textarea,select')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      select(selected + (e.key === 'ArrowRight' ? 1 : -1), true);
    } else if (e.key === 'Enter' && (e.target === document.body || e.target.classList.contains('game-card'))) {
      e.preventDefault();
      launch();
    } else if (e.key === 'i' || e.key === 'I') {
      e.preventDefault();
      info();
    }
  });

  window.addEventListener('message', e => {
    const entry = [...frames].find(([, f]) => f.contentWindow === e.source);
    if (!entry || e.origin !== location.origin) return;
    if (entry[0] !== active) return;
    if (e.data?.type === 'hub:menu') menu();
    // Oyun içindeki tam ekran düğmesi, tarayıcı desteklemiyorsa salondan ister.
    // auto: oyun başlarken kendiliğinden istenir; pencere açıp oyunu bölmez.
    if (e.data?.type === 'hub:fullscreen' && !canFullscreen) { if (e.data.auto) setWide(true); else toggleWide(); }
  });
  window.addEventListener('storage', () => select(selected));   // başka sekmede rekor değişirse
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !active) select(selected); });

  select(selected);
})();
