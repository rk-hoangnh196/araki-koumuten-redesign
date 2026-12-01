/* 荒木工務店 redesign concept — interactions (vanilla JS, no build step) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- smooth scrolling (Lenis); native scrolling when motion is reduced ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), wheelMultiplier: 1, touchMultiplier: 1.4 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  // in-page links glide through Lenis and land below the fixed header
  const goTo = (target) => {
    const top = target.id === 'top';
    if (lenis) lenis.scrollTo(top ? 0 : target, { offset: top ? 0 : -76, duration: 1.4 });
    else window.scrollTo({ top: top ? 0 : target.getBoundingClientRect().top + scrollY - 76, behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-modal') || e.defaultPrevented) return;
    const id = a.getAttribute('href');
    const target = id.length > 1 && document.getElementById(id.slice(1));
    if (!target) return;
    e.preventDefault();
    // let a closing panel release the scroll lock first
    requestAnimationFrame(() => goTo(target));
  });

  /* ---------- hero entrance ---------- */
  const heroImgs = $$('.hero__img img');
  Promise.all(heroImgs.map(i => (i.decode ? i.decode().catch(() => {}) : null)))
    .then(() => requestAnimationFrame(() => document.body.classList.add('loaded')));
  setTimeout(() => document.body.classList.add('loaded'), 2500);

  /* ---------- header ---------- */
  const hdr = $('#hdr');
  const mcta = $('#mcta');
  const hero = $('.hero');
  const contact = $('#contact');
  const totop = $('#totop');
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-stuck', y > 40);
    totop.classList.toggle('show', y > innerHeight * 1.2);
    const pastHero = y > hero.offsetHeight * .7;
    const nearForm = contact.getBoundingClientRect().top < innerHeight * .9;
    mcta.classList.toggle('show', pastHero && !nearForm);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- overlays (side panel + modals) ---------- */
  let lastFocus = null;
  const openLayer = (el) => {
    lastFocus = document.activeElement;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    if (lenis) lenis.stop();
    const f = $('button, a', el.querySelector('[role="dialog"]'));
    setTimeout(() => f && f.focus(), 60);
  };
  const closeLayer = (el) => {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!$('.panel.open, .modal.open')) { document.body.classList.remove('lock'); if (lenis) lenis.start(); }
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  const panel = $('#panel');
  const menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', () => { openLayer(panel); menuBtn.setAttribute('aria-expanded', 'true'); });
  $$('[data-close]', panel).forEach(b => b.addEventListener('click', () => { closeLayer(panel); menuBtn.setAttribute('aria-expanded', 'false'); }));
  $$('.panel__nav a', panel).forEach(a => a.addEventListener('click', () => { lastFocus = null; closeLayer(panel); menuBtn.setAttribute('aria-expanded', 'false'); }));
  $$('.modal').forEach(m => $$('[data-close]', m).forEach(b => b.addEventListener('click', () => closeLayer(m))));
  $$('[data-modal]').forEach(b => b.addEventListener('click', (e) => { e.preventDefault(); openLayer($('#' + b.dataset.modal)); }));
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = $('.modal.open') || $('.panel.open');
    if (open) { closeLayer(open); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  /* ---------- reveal on scroll ---------- */
  $$('.script[aria-hidden="true"]').forEach(s => { if (!s.closest('.hero') && !s.closest('.panel')) s.classList.add('wr'); });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      // stagger siblings that enter together
      const sibs = el.parentElement ? $$(':scope > .rv', el.parentElement) : [];
      const idx = sibs.indexOf(el);
      if (idx > 0 && !reduce) el.style.transitionDelay = Math.min(idx, 6) * 0.09 + 's';
      el.classList.add('in');
      io.unobserve(el);
      if (el.dataset.count || $('[data-count]', el)) countUp($('[data-count]', el) || el);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  $$('.rv, .steps li').forEach(el => io.observe(el));

  // Handwritten words start fully clipped, and a fully clipped element never reports an
  // intersection, so watch each one's parent box and write the word in from there.
  const wrIo = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      $$(':scope > .wr', en.target).forEach(s => s.classList.add('in'));
      wrIo.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });
  new Set($$('.wr').map(s => s.parentElement)).forEach(p => wrIo.observe(p));

  /* ---------- counters ---------- */
  function countUp(el) {
    const end = +el.dataset.count;
    if (reduce || !end) return;
    const start = end > 1000 ? end - 80 : 0;
    const t0 = performance.now();
    const dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- parallax (uses `translate` so it composes with reveal transforms) ---------- */
  const parEls = $$('[data-par]').map(el => ({ el, f: +el.dataset.par, img: false }))
    .concat($$('[data-par-img]').map(el => ({ el, f: +el.dataset.parImg, img: true })));
  let ticking = false;
  const parallax = () => {
    ticking = false;
    const vh = innerHeight;
    parEls.forEach(({ el, f, img }) => {
      const box = (img ? el.parentElement : el).getBoundingClientRect();
      if (box.bottom < -200 || box.top > vh + 200) return;
      const d = (box.top + box.height / 2 - vh / 2) * f;
      el.style.translate = `0 ${d.toFixed(1)}px`;
    });
  };
  if (!reduce) {
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
    addEventListener('resize', parallax);
    parallax();
  }

  /* ---------- works: data, filter, floating preview, modal ---------- */
  const WORKS = [
    { cat: 'NEW HOUSE — 注文住宅', ttl: 'Modern Hiraya', ja: '在来モダンの平屋', spec: '木造平屋 45坪', txt: ['「光と風、森林浴を自然により近く」を追求した住空間です。', 'バリアフリー、高気密・高断熱、蓄熱床暖房、遮熱シートなど、省エネルギー化につながる建材を多数ご提案し、採用いただきました。'] },
    { cat: 'NEW BUILD — 新築', ttl: 'Seismic Laboratory', ja: '耐震を重視した研究所', spec: 'S造3階 88.72坪', txt: ['重量鉄骨造ならではの、耐震性を重視した建物です。', '精密なコンピューター計測器が多いため、微粉・微振動・電気系統などについて細心のお打ち合わせと施工を行いました。'] },
    { cat: 'NEW BUILD — 新築', ttl: 'Bento Factory', ja: '大空間のお弁当工場', spec: 'S造2階 280坪', txt: ['130帖の大空間と広い開口を何室も必要とした建物です。', '水・湯・蒸気・油を大量に使うため、床の水勾配や排水溝、お弁当づくりの動線、保健衛生法・消防法に関するお打ち合わせが大切なポイントになりました。'] },
    { cat: 'RENOVATION — リフォーム', ttl: 'Apartment Kitchen', ja: 'マンションのキッチン', spec: '水廻りリフォーム / DK 6帖', txt: ['公団・マンションのDK6帖で、システムキッチンを交換したリフォーム工事です。', '「調理スペースを維持したい」「収納を多く取りたい」「すっきり明るく、掃除しやすく」というご要望に、ロング吊り戸棚仕様のスライドタイプで応えました。'] },
    { cat: 'RENOVATION — リフォーム', ttl: 'Care Handrails', ja: '介護のための手すり', spec: '介護住宅改修（各市町村 助成金1割負担型）', txt: ['千葉県・茨城県で数多く施工させていただいている工事です。', 'ご利用になる方ごとに条件が微妙に違うため、ケアマネージャーやご家族も交えて、何度もお打ち合わせを重ねました。'] },
    { cat: 'RENOVATION — リフォーム', ttl: 'Fresh Facade', ja: '築28年の外装塗り替え', spec: 'PC造2階 / 外壁・屋上', txt: ['PC造の建物は、コンクリート表面の防水保護膜を約10年ごとに塗り替えることをおすすめしています。屋根シート防水の張り替えは20年、シーリングの打ち替えは30年が目安です。', 'もともと耐久性のある建物だからこそ、定期的な外部メンテナンスで性能を保ちましょう。'] },
    { cat: 'RENOVATION — リフォーム', ttl: 'House Revival', ja: '築35年の家を再生', spec: '在来木造2階 / 改修工事', txt: ['老朽化した建物でしたが、お客様の想いがこもった家。住める状態での再生リフォームが可能かどうか、構造耐震診断調査で判断することにしました。'] },
    { cat: 'RENOVATION — リフォーム', ttl: 'Thirty Years On', ja: '30年目の大規模改修', spec: 'PC造2階 / 大規模改修＋木造2階建増築', txt: ['決め手は、水廻りの住宅設備の寿命、体力の変化に合わせたバリアフリー、そして趣味を楽しめる多目的な空間が欲しいというご要望でした。', '多彩な趣味と、将来の暮らしの変化にも対応できる住まいになりました。'] },
    { cat: 'RENOVATION — リフォーム', ttl: 'Family Room', ja: '家族が集まる増築', spec: '在来木造平屋 4坪', txt: ['ご家族が増えることになり、お部屋の増築をご依頼いただきました。', '既存のDK（6帖）と洋間をつなげて14帖の広い一室に。家族全員が集まれる、にぎやかで素敵な空間になりました。'] },
    { cat: 'RENOVATION — リフォーム', ttl: 'New Roof Cover', ja: '屋根のカバー工法', spec: '屋根 / 増し葺き', txt: ['化粧スレート屋根の破損・劣化に対し、コストを抑えたカバー工法（増し葺き）で対応した施工例です。', '鋼板系の中でも断熱性に優れた屋根材を採用しています。'] },
    { cat: 'EXTERIOR — エクステリア', ttl: 'Hillside Carport', ja: '傾斜地のカーポート', spec: 'カーポート', txt: ['スマートな形状のカーポートの施工例です。', '建物前面の道路が傾斜しているため、有効高さを確保できるよう1本ロング柱仕様で対応しました。'] },
  ];
  const list = $('#worksList');
  const items = $$('li', list);
  const worksSec = $('#works');
  const toggle = $('#worksToggle');
  toggle.addEventListener('click', () => {
    const all = worksSec.classList.toggle('is-all');
    toggle.setAttribute('aria-expanded', String(all));
    $('span', toggle).textContent = all ? 'SHOW LESS' : 'VIEW ALL WORKS';
    if (all) $$('.works__more', list).forEach(li => li.classList.add('in'));
    else if (lenis) lenis.scrollTo(list, { offset: -120, duration: 1 });
    else list.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  });

  // tilted photo card: the hovered (or focused) title turns dark and swaps the photo
  const cardImgs = $$('#worksCard img');
  const cap = $('#worksCap');
  let wOn = -1;
  const setWork = (i) => {
    if (i === wOn) return;
    wOn = i;
    items.forEach((li, k) => li.classList.toggle('is-on', k === i));
    cardImgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    cap.innerHTML = `<span>${WORKS[i].ja}</span><i>${WORKS[i].cat.split(' — ')[1]}</i>`;
  };
  $$('button', list).forEach((b, k) => {
    b.addEventListener('pointerenter', () => { if (finePointer.matches) setWork(k); });
    b.addEventListener('focus', () => setWork(k));
  });
  setWork(0);

  // modal
  const wm = $('#workModal');
  let cur = 0;
  const visibleIdx = () => WORKS.map((_, i) => i);
  const showWork = (i) => {
    cur = i;
    const w = WORKS[i];
    $('#workImg').src = `assets/img/work-${String(i + 1).padStart(2, '0')}.webp`;
    $('#workImg').alt = w.ja;
    $('#workCat').textContent = w.cat;
    $('#workTtl').textContent = w.ttl;
    $('#workSpec').textContent = `${w.ja} ／ ${w.spec}`;
    $('#workTxt').innerHTML = w.txt.map(t => `<p>${t}</p>`).join('');
    const v = visibleIdx();
    $('#workCount').textContent = `${String(v.indexOf(i) + 1).padStart(2, '0')} / ${String(v.length).padStart(2, '0')}`;
  };
  $$('button', list).forEach(b => b.addEventListener('click', () => {
    showWork(+b.dataset.work);
    openLayer(wm);
  }));
  const step = (d) => { const v = visibleIdx(); showWork(v[(v.indexOf(cur) + d + v.length) % v.length]); };
  $('#workPrev').addEventListener('click', () => step(-1));
  $('#workNext').addEventListener('click', () => step(1));
  wm.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });

  /* ---------- reform by place ---------- */
  const PLACES = [
    ['玄関・ホール・階段', '住まいの顔である玄関は、住まいの印象を決める大事なポイントです。気持ちよく家族やお客様を迎えたい方のためのリフォームを考えましょう。'],
    ['キッチン', '機能的ですっきり片付き、料理も楽しくなるシステムキッチン。キッチンの取り替えを含めた、キッチン空間全体のリフォームをご提案します。'],
    ['浴室', 'いまのリフォームの主流は「システムバス」。パーツの種類やデザインも豊富です。入浴スタイルに合わせて、お気に入りの一台を選びましょう。'],
    ['トイレ', '家の中でもっとも清潔に、くつろげる空間にしておきたい場所。きれいで快適な空間にするための便器・便座選びをお手伝いします。'],
    ['洗面所', '洗顔やメイク、脱衣、洗濯など、家族みんなが毎日使う場所。限られたスペースを活かすには、洗面化粧台選びが大切なポイントです。'],
    ['主寝室', '一日の疲れをほぐす寝室には、ゆったりとリラックスできる空間づくりが求められます。心地よく眠るための、静かで健やかな空間を。'],
    ['リビング', '家族が集まるリビングは、みんながくつろげる雰囲気づくりが大切です。家族構成やライフスタイルに合わせた、わが家らしいリビングを。'],
    ['子供室', '健康に配慮した機能的な空間づくりがポイント。子どもの成長に合わせて、レイアウトや収納を変えられる工夫をご提案します。'],
    ['和室', '一時は敬遠されがちだった和室も、そのくつろぎ感が見直されています。和室の使い方に合わせたリフォームプランをご提案します。'],
    ['窓リフォーム', '窓を選ぶときは、断熱などの性能面はもちろん、外観や室内のインテリアとのバランスも考えてプランニングしましょう。'],
    ['エクステリア', '住み心地や外観の印象を左右する重要なポイント。庭まわりを活用する、ガーデンエクステリアのリフォームをご提案します。'],
    ['外装リフォーム', '外装材にはさまざまな種類があります。それぞれの性能や特徴を知って、家族のためにも、わが家に合うものを選びましょう。'],
    ['外構リフォーム', '住まいの「顔」となる門まわり。外観とのバランスとともに、住む人の個性やライフスタイルに合わせたデザインを考えていきます。'],
  ];
  const pList = $('#placeList');
  const pWrap = $('.place');
  pList.innerHTML = PLACES.map((p, i) => `<li><button role="tab" aria-selected="${i === 0}" data-i="${i}"><i>${String(i + 1).padStart(2, '0')}</i>${p[0]}</button></li>`).join('');
  PLACES.forEach((_, i) => { const im = new Image(); im.src = `assets/img/place-${String(i + 1).padStart(2, '0')}.webp`; });
  let pCur = 0, pTimer = 0;
  const setPlace = (i) => {
    if (i === pCur) return;
    pCur = i;
    $$('button', pList).forEach(b => b.setAttribute('aria-selected', String(+b.dataset.i === i)));
    pWrap.classList.add('swap');
    clearTimeout(pTimer);
    pTimer = setTimeout(() => {
      const n = String(i + 1).padStart(2, '0');
      $('#placeImg').src = `assets/img/place-${n}.webp`;
      $('#placeImg').alt = `${PLACES[i][0]}のリフォーム例`;
      $('#placeNo').textContent = n;
      $('#placeTtl').textContent = PLACES[i][0];
      $('#placeTxt').textContent = PLACES[i][1];
      pWrap.classList.remove('swap');
    }, reduce ? 0 : 260);
  };
  pList.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    setPlace(+b.dataset.i);
    if (innerWidth < 768) b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  });
  pList.addEventListener('pointerover', (e) => {
    const b = e.target.closest('button');
    if (b && finePointer.matches && innerWidth >= 1025) setPlace(+b.dataset.i);
  });

  /* ---------- feedback slider ---------- */
  const vItems = $$('.voice__item');
  const vDots = $$('#voiceDots button');
  const vPics = $$('.voice__stack img');
  let vCur = 0, vTimer = 0;
  const vShow = (i) => {
    i = (i + vItems.length) % vItems.length;
    if (i === vCur) return;
    const prev = vItems[vCur];
    prev.classList.remove('is-on');
    prev.classList.add('is-out');
    setTimeout(() => prev.classList.remove('is-out'), 900);
    vCur = i;
    vItems[i].classList.add('is-on');
    vPics.forEach((im, k) => im.classList.toggle('is-on', k === i));
    vDots.forEach((d, k) => d.setAttribute('aria-selected', String(k === i)));
  };
  const vPlay = () => { clearInterval(vTimer); if (!reduce) vTimer = setInterval(() => vShow(vCur + 1), 6500); };
  vDots.forEach((d, k) => d.addEventListener('click', () => { vShow(k); vPlay(); }));
  const vBody = $('.voice__body');
  vBody.addEventListener('pointerenter', () => clearInterval(vTimer));
  vBody.addEventListener('pointerleave', vPlay);
  let vx = null;
  vBody.addEventListener('touchstart', (e) => { vx = e.touches[0].clientX; }, { passive: true });
  vBody.addEventListener('touchend', (e) => {
    if (vx === null) return;
    const dx = e.changedTouches[0].clientX - vx;
    if (Math.abs(dx) > 40) { vShow(vCur + (dx < 0 ? 1 : -1)); vPlay(); }
    vx = null;
  });
  vPlay();

  /* ---------- GET IN TOUCH (letters, cursor, sketch) ---------- */
  const touch = $('#contact');
  const word = $('.touch__word');
  word.innerHTML = [...word.textContent].map((c, i) => c === ' ' ? '<span class="sp"> </span>' : `<span class="ch" style="--i:${i}">${c}</span>`).join('');
  new IntersectionObserver((en, obs) => {
    if (en[0].isIntersecting) { touch.classList.add('in'); obs.disconnect(); }
  }, { threshold: .25 }).observe(touch);
  const tc = $('#touchCursor');
  const big = $('.touch__big');
  const sketch = $('.touch__sketch img');
  big.addEventListener('pointerenter', () => { if (finePointer.matches) tc.classList.add('on'); });
  big.addEventListener('pointerleave', () => tc.classList.remove('on'));
  touch.addEventListener('pointermove', (e) => {
    if (!finePointer.matches) return;
    tc.style.translate = `${e.clientX}px ${e.clientY}px`;
    if (reduce) return;
    const r = touch.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
    sketch.style.translate = `${(-dx * 26).toFixed(1)}px ${(-dy * 18).toFixed(1)}px`;
  });

  /* ---------- contact form (concept: never sends) ---------- */
  const form = $('#form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value));
      inp.closest('.fld').classList.toggle('err', bad);
      if (bad && ok) { inp.focus(); ok = false; }
    });
    const done = $('#formDone');
    done.hidden = !ok;
    if (ok) form.reset();
  });
  $$('[required]', form).forEach(inp => inp.addEventListener('input', () => inp.closest('.fld').classList.remove('err')));
})();
