/* الدخول والانتقالات والأفاتار */
(function () {
  var C = window.NAWAH_CONFIG;
  var M = window.NAWAH_MOTION = {};
  var EASE = 'cubic-bezier(.22,1,.36,1)';
  var SPRING = 'cubic-bezier(.34,1.56,.64,1)';
  M.EASE = EASE;

  /* ---------- الألوان ---------- */
  function hex(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function toHex(a) { return '#' + a.map(function (v) { return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0'); }).join(''); }
  M.tint = function (h, a) { return toHex(hex(h).map(function (v) { return v + (255 - v) * a; })); };
  M.shade = function (h, a) { return toHex(hex(h).map(function (v) { return v * (1 - a); })); };
  function lum(h) { return hex(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
  M.contrast = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  /* درجة غامقة للنص على الأبيض بتباين 4.5 على الأقل */
  M.inkFor = function (h) { var a = 0; var c = h; while (M.contrast(c, '#ffffff') < 4.6 && a < 0.9) { a += 0.05; c = M.shade(h, a); } return c; };
  /* لون الكتابة فوق لون المتحدث */
  M.onColor = function (h) { return M.contrast('#ffffff', h) >= 3 ? '#ffffff' : '#111111'; };
  M.applySpeakerVars = function (el, key) {
    var s = C.speakers[key], c = s.color;
    el.style.setProperty('--c', c);
    el.style.setProperty('--c-light', M.tint(c, 0.9));
    el.style.setProperty('--c-soft', M.tint(c, 0.78));
    el.style.setProperty('--c-ink', M.inkFor(c));
    el.style.setProperty('--c-on', M.onColor(c));
  };

  /* ---------- الحالة العامة ---------- */
  M.lite = false;
  M.muted = false;
  M.dur = function (ms) { return M.lite ? Math.round(ms * 0.75) : ms; };

  M.finishAll = function (root) {
    (root || document).getAnimations({ subtree: true }).forEach(function (a) {
      if (a.effect && a.effect.getTiming().iterations === Infinity) return;
      try { a.finish(); } catch (e) { }
    });
  };
  M.running = function (root) {
    return (root || document).getAnimations({ subtree: true }).some(function (a) {
      return a.playState === 'running' && a.effect && a.effect.getTiming().iterations !== Infinity;
    });
  };

  /* ---------- الصوت (Web Audio بس، من غير ملفات) ---------- */
  var ctx = null;
  M.unlockAudio = function () {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { ctx = null; }
  };
  M.sting = function (key) {
    if (M.muted || !ctx) return;
    try {
      var t = ctx.currentTime, base = C.speakers[key].tone;
      var out = ctx.createGain(); out.gain.value = 0.22; out.connect(ctx.destination);
      /* هوا خفيف */
      var len = ctx.sampleRate * 0.5, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      var n = ctx.createBufferSource(); n.buffer = buf;
      var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.8;
      bp.frequency.setValueAtTime(400, t); bp.frequency.exponentialRampToValueAtTime(3200, t + 0.35);
      var ng = ctx.createGain(); ng.gain.setValueAtTime(0.0001, t); ng.gain.exponentialRampToValueAtTime(0.35, t + 0.08); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      n.connect(bp); bp.connect(ng); ng.connect(out); n.start(t); n.stop(t + 0.55);
      /* نغمتين قصيرين */
      [0, 1].forEach(function (k) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = k ? 'sine' : 'triangle';
        o.frequency.value = base * (k ? 1.5 : 1);
        var st = t + 0.18 + k * 0.12;
        g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(0.5, st + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, st + 0.7);
        o.connect(g); g.connect(out); o.start(st); o.stop(st + 0.75);
      });
    } catch (e) { }
  };

  /* ---------- عدّاد الأرقام: يقف على نفس الشكل المكتوب ---------- */
  M.countUp = function (el, ms) {
    var final = el.getAttribute('data-count');
    var m = final.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
    if (!m) { el.textContent = final; return; }
    var pre = m[1], num = m[2], suf = m[3];
    var dec = (num.split('.')[1] || '').length, comma = num.indexOf(',') > -1;
    var target = parseFloat(num.replace(/,/g, ''));
    var t0 = performance.now(), D = M.dur(ms || 1100);
    function fmt(v) {
      var s = v.toFixed(dec);
      if (comma) { var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.'); }
      return pre + s + suf;
    }
    el.textContent = fmt(0);
    el._count = { stop: false };
    var token = el._count;
    function step(now) {
      if (token.stop) return;
      var k = Math.min(1, (now - t0) / D); k = 1 - Math.pow(1 - k, 3);
      el.textContent = k >= 1 ? final : fmt(target * k);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  };
  M.finishCounts = function (root) {
    root.querySelectorAll('[data-count]').forEach(function (el) { if (el._count) el._count.stop = true; el.textContent = el.getAttribute('data-count'); });
  };

  /* ---------- ظهور المحتوى بالترتيب: عنوان ← كروت ← أرقام ---------- */
  M.reveal = function (root, instant) {
    var groups = [
      root.querySelectorAll('[data-r="head"]'),
      root.querySelectorAll('[data-r="item"]'),
      root.querySelectorAll('[data-r="num"]')
    ];
    if (instant) { M.finishCounts(root); return; }
    var delay = 120;
    groups.forEach(function (list, gi) {
      Array.prototype.forEach.call(list, function (el, i) {
        var kind = el.getAttribute('data-fx') || 'up';
        var from = { up: 'translateY(40px)', side: 'translateX(-60px)', down: 'translateY(-60px) scaleX(.85)', scale: 'scale(.9)',
          gather0: 'translate(160px,-110px) rotate(4deg)', gather1: 'translate(-160px,-110px) rotate(-4deg)',
          gather2: 'translate(160px,110px) rotate(-4deg)', gather3: 'translate(-160px,110px) rotate(4deg)' }[kind] || 'translateY(40px)';
        el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }],
          { duration: M.dur(620), delay: M.dur(delay + i * 90), easing: EASE, fill: 'backwards' });
        if (gi === 2 && el.hasAttribute('data-count')) setTimeout(function () { M.countUp(el); }, M.dur(delay + i * 90));
      });
      delay += list.length ? (gi === 0 ? 260 : 220 + list.length * 60) : 0;
    });
    /* شريط الميزانية يتملّي */
    root.querySelectorAll('.seg').forEach(function (sg, i) {
      sg.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: M.dur(900), delay: M.dur(500 + i * 350), easing: EASE, fill: 'backwards' });
    });
    /* أي رقم جوه الكروت */
    root.querySelectorAll('[data-count]').forEach(function (el) { if (el.getAttribute('data-r') !== 'num') setTimeout(function () { M.countUp(el); }, M.dur(500)); });
  };

  /* ---------- الأفاتار: FLIP لنفس العنصر ---------- */
  M.avatar = {
    el: null, img: null, rings: null, key: null,
    init: function (el) { this.el = el; this.img = el.querySelector('img'); this.rings = el.querySelector('.rings'); },
    set: function (key) {
      if (this.key === key) return;
      this.key = key; this.img.src = C.speakers[key].avatar;
      M.applySpeakerVars(this.el, key);
    },
    /* box: {x,y,size} على مساحة 1920×1080 */
    place: function (box, animate, ms) {
      var el = this.el;
      var before = el._box;
      el.style.left = box.x + 'px'; el.style.top = box.y + 'px';
      el.style.width = box.size + 'px'; el.style.height = box.size + 'px';
      el._box = box;
      el.classList.toggle('disc', box.size < 300);
      if (el._flip) { try { el._flip.cancel(); } catch (e) { } }
      if (!animate || !before || el.style.visibility === 'hidden') return;
      var s = before.size / box.size;
      var dx = (before.x + before.size / 2) - (box.x + box.size / 2);
      var dy = (before.y + before.size / 2) - (box.y + box.size / 2);
      el._flip = el.animate([
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' },
        { transform: 'none' }
      ], { duration: M.dur(ms || 900), easing: EASE });
    },
    show: function (v) { this.el.style.visibility = v ? 'visible' : 'hidden'; },
    setRings: function (on) { this.el.classList.toggle('talking', !!on); },
    setBreath: function (on) { this.el.classList.toggle('breath', !!on); }
  };

  /* ---------- رموز الدخول (SVG أصلية بسيطة) ---------- */
  var SYM = {
    seeds: [
      '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="36" rx="14" ry="18" fill="currentColor"/><path d="M32 18c0-8 6-13 14-13-1 8-6 13-14 13z" fill="currentColor"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M10 54C10 26 30 10 56 8 54 34 38 54 10 54z" fill="currentColor"/><path d="M14 50L44 20" stroke="#fff" stroke-width="3" opacity=".6"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M32 60V30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M32 34c-14 0-20-10-20-20 12 0 20 8 20 20zM32 30c0-12 8-20 20-20 0 10-6 20-20 20z" fill="currentColor"/></svg>'
    ],
    map: [
      '<svg viewBox="0 0 64 64"><path d="M32 4c-11 0-20 9-20 20 0 15 20 36 20 36s20-21 20-36C52 13 43 4 32 4z" fill="currentColor"/><circle cx="32" cy="24" r="8" fill="#fff"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M4 14l18-8 20 8 18-8v44l-18 8-20-8-18 8z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M22 6v44M42 14v44" stroke="currentColor" stroke-width="4"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M8 26h48l-5-16H13z" fill="currentColor"/><rect x="12" y="26" width="40" height="30" rx="3" fill="none" stroke="currentColor" stroke-width="5"/><rect x="26" y="38" width="12" height="18" fill="currentColor"/></svg>'
    ],
    funnel: [
      '<svg viewBox="0 0 64 64"><circle cx="32" cy="18" r="10" fill="currentColor"/><path d="M12 58c0-12 9-20 20-20s20 8 20 20z" fill="currentColor"/></svg>',
      '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="32" cy="32" r="15" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="32" cy="32" r="5" fill="currentColor"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M6 8h52L38 34v20l-12 6V34z" fill="currentColor"/></svg>'
    ],
    design: [
      '<svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="5"/><path d="M6 22h52" stroke="currentColor" stroke-width="5"/></svg>',
      '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="currentColor"/><path d="M26 20l18 12-18 12z" fill="#fff"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M32 4l6 20 20 8-20 8-6 20-6-20-20-8 20-8z" fill="currentColor"/></svg>'
    ],
    likes: [
      '<svg viewBox="0 0 64 64"><path d="M32 56S6 40 6 22C6 13 13 6 21 6c5 0 9 3 11 7 2-4 6-7 11-7 8 0 15 7 15 16 0 18-26 34-26 34z" fill="currentColor"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M8 10h48v32H26L14 54V42H8z" fill="currentColor"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M6 56V8M6 56h52" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="14" y="34" width="9" height="18" fill="currentColor"/><rect x="28" y="22" width="9" height="30" fill="currentColor"/><rect x="42" y="12" width="9" height="40" fill="currentColor"/></svg>'
    ],
    ads: [
      '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="32" cy="32" r="12" fill="currentColor"/></svg>',
      '<svg viewBox="0 0 64 64"><path d="M14 6l36 28-16 2 9 18-8 4-9-18-12 10z" fill="currentColor"/></svg>',
      '<svg viewBox="0 0 64 64"><rect x="4" y="10" width="56" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="13" cy="19" r="3" fill="currentColor"/><circle cx="22" cy="19" r="3" fill="currentColor"/><rect x="12" y="30" width="40" height="16" rx="3" fill="currentColor"/></svg>'
    ]
  };

  /* ---------- مشهد الدخول ---------- */
  /* opts: {key, short, partLabel, extraFrames:[src]} */
  M.buildEntry = function (opts) {
    var s = C.speakers[opts.key];
    var el = document.createElement('section');
    el.className = 'scene entry' + (opts.short ? ' short' : '');
    M.applySpeakerVars(el, opts.key);
    var rows = '';
    for (var r = 0; r < 4; r++) {
      var txt = ''; for (var i = 0; i < 8; i++) txt += '<span>' + s.name + '</span>';
      rows += '<div class="marq r' + r + '"><div class="track">' + txt + txt + '</div></div>';
    }
    var shapes = '';
    var count = M.lite ? 10 : 22;
    for (var j = 0; j < count; j++) {
      var kind = ['dot', 'ring', 'bar', 'sym'][j % 4];
      shapes += '<i class="shp ' + kind + '" data-k="' + kind + '"></i>';
    }
    var syms = SYM[s.symbols] || [];
    el.innerHTML =
      '<div class="flood"></div>' +
      '<div class="marqs">' + rows + '</div>' +
      '<div class="burst">' + shapes + '</div>' +
      '<div class="frames"></div>' +
      '<div class="nameblock">' +
        '<div class="bigname">' + s.name + '</div>' +
        '<div class="part">' + (opts.partLabel || s.part) + '</div>' +
      '</div>';
    /* توزيع الأشكال والرموز */
    var burst = el.querySelector('.burst');
    Array.prototype.forEach.call(burst.children, function (sh, i) {
      var ang = (i / count) * Math.PI * 2 + (i % 3) * 0.2;
      var rad = 330 + (i % 5) * 70;
      var cx = 560, cy = 560;
      sh.style.left = (cx + Math.cos(ang) * rad) + 'px';
      sh.style.top = (cy + Math.sin(ang) * rad * 0.82) + 'px';
      sh._ang = ang; sh._rad = rad;
      var size = 24 + (i * 37 % 60);
      if (sh.dataset.k === 'sym') { sh.innerHTML = syms[i % syms.length] || ''; size = 70 + (i * 13 % 50); }
      if (sh.dataset.k === 'bar') { sh.style.transform = 'rotate(' + (ang * 57.3) + 'deg)'; }
      sh.style.width = size + 'px'; sh.style.height = (sh.dataset.k === 'bar' ? 14 : size) + 'px';
    });
    /* فريمات من الشغل في رجوع محمود */
    if (opts.extraFrames && opts.extraFrames.length) {
      var fr = el.querySelector('.frames');
      opts.extraFrames.slice(0, M.lite ? 2 : 4).forEach(function (src, i) {
        var f = document.createElement('div'); f.className = 'wf f' + i;
        f.innerHTML = '<img src="' + src + '" alt="">';
        fr.appendChild(f);
      });
    }
    return el;
  };

  /* أنيميشن الدخول. avatarBox: مكان الأفاتار الكبير */
  M.playEntry = function (el, opts, instant) {
    var A = M.avatar;
    var big = { x: 150, y: 175, size: 730 };
    A.set(opts.key);
    A.setRings(false); A.setBreath(false);
    A.place(big, false); A.show(true);
    el.classList.add('live');
    if (instant) { el.classList.add('settled'); A.setBreath(true); return; }
    var short = !!opts.short;
    var k = short ? 0.6 : 1;
    if (!opts.silent) M.sting(opts.key);
    el.querySelector('.flood').animate([
      { clipPath: 'circle(0px at 26% 52%)' }, { clipPath: 'circle(2400px at 26% 52%)' }
    ], { duration: M.dur(560 * k), easing: 'cubic-bezier(.6,0,.3,1)', fill: 'backwards' });
    A.el.animate([
      { transform: 'translateY(120px) scale(.55)', opacity: 0 },
      { transform: 'translateY(-14px) scale(1.04)', opacity: 1, offset: .7 },
      { transform: 'none', opacity: 1 }
    ], { duration: M.dur(800 * k), delay: M.dur(380 * k), easing: 'cubic-bezier(.3,0,.2,1)', fill: 'backwards' });
    Array.prototype.forEach.call(el.querySelectorAll('.shp'), function (sh, i) {
      var dx = -Math.cos(sh._ang) * sh._rad * 0.85, dy = -Math.sin(sh._ang) * sh._rad * 0.7;
      var rot = sh.dataset.k === 'bar' ? ' rotate(' + (sh._ang * 57.3) + 'deg)' : '';
      sh.animate([
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(0)' + rot, opacity: 0 },
        { transform: 'translate(0,0) scale(1)' + rot, opacity: 1 }
      ], { duration: M.dur(900 * k), delay: M.dur((420 + (i % 6) * 40) * k), easing: EASE, fill: 'backwards' });
    });
    Array.prototype.forEach.call(el.querySelectorAll('.wf'), function (f, i) {
      f.animate([{ transform: 'translateY(160px) rotate(' + (i % 2 ? 8 : -8) + 'deg) scale(.6)', opacity: 0 }, { opacity: 1 }],
        { duration: M.dur(700), delay: M.dur(300 + i * 90), easing: EASE, fill: 'backwards' });
    });
    el.querySelector('.marqs').animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.dur(700 * k), delay: M.dur(900 * k), fill: 'backwards' });
    el.querySelector('.bigname').animate([
      { transform: 'translateX(-120px)', opacity: 0, clipPath: 'inset(0 0 0 100%)' },
      { transform: 'none', opacity: 1, clipPath: 'inset(0 0 0 0)' }
    ], { duration: M.dur(760 * k), delay: M.dur(900 * k), easing: EASE, fill: 'backwards' });
    var part = el.querySelector('.part');
    part.animate([{ transform: 'translateY(30px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
      { duration: M.dur(600 * k), delay: M.dur(1200 * k), easing: EASE, fill: 'backwards' });
    setTimeout(function () { if (el.isConnected) { el.classList.add('settled'); A.setBreath(true); } }, M.dur(1800 * k));
  };

  /* خروج الدخول مع أول سلايد (الأفاتار يصغر في نفس الحركة) */
  M.leaveEntry = function (el, instant) {
    if (instant) { el.remove(); return; }
    var a = el.animate([{ clipPath: 'circle(2400px at 12% 14%)' }, { clipPath: 'circle(0px at 12% 14%)' }],
      { duration: M.dur(850), easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' });
    a.onfinish = function () { el.remove(); };
  };

  /* ---------- الانتقالات بين سلايدز كل متحدث ---------- */
  M.transitions = {
    /* أسماء: حركة أفقية كأننا بنتنقل على خريطة */
    asmaa: function (oldEl, newEl, dir) {
      var d = dir >= 0 ? 1 : -1;
      var D = M.dur(900);
      if (oldEl) oldEl.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(' + (-640 * d) + 'px)', opacity: 0 }],
        { duration: D, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
      newEl.animate([{ transform: 'translateX(' + (900 * d) + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: D, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'backwards' });
      var grid = document.querySelector('#bg-grid');
      if (grid) grid.animate([{ backgroundPosition: '0 0' }, { backgroundPosition: (-320 * d) + 'px 0' }], { duration: D, easing: 'cubic-bezier(.7,0,.2,1)' });
    },
    /* محمود: دايرة بتكبر من نواة وتفتح السلايد */
    mahmoud: function (oldEl, newEl) {
      var D = M.dur(950);
      newEl.animate([{ clipPath: 'circle(0px at 50% 50%)' }, { clipPath: 'circle(1300px at 50% 50%)' }],
        { duration: D, easing: 'cubic-bezier(.6,0,.25,1)', fill: 'backwards' });
      if (oldEl) setTimeout(function () { oldEl.remove(); }, D);
    },
    /* مازن: كروت بتتجمع وتنزل زي الـ Funnel */
    mazen: function (oldEl, newEl, dir) {
      var D = M.dur(900);
      if (oldEl) oldEl.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(260px) scale(.7)', opacity: 0 }],
        { duration: M.dur(600), easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
      newEl.animate([{ transform: 'translateY(-300px) scaleX(.6)', opacity: 0 }, { transform: 'translateY(16px) scaleX(1.02)', opacity: 1, offset: .75 }, { transform: 'none', opacity: 1 }],
        { duration: D, easing: EASE, fill: 'backwards' });
    },
    /* حمدي: كروت بتتقلب كأن الستايل بيتغير */
    hamdy: function (oldEl, newEl) {
      var D = M.dur(900);
      if (oldEl) oldEl.animate([{ transform: 'perspective(2200px) rotateY(0)', opacity: 1 }, { transform: 'perspective(2200px) rotateY(-80deg)', opacity: 0 }],
        { duration: M.dur(450), easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
      newEl.animate([{ transform: 'perspective(2200px) rotateY(80deg)', opacity: 0 }, { transform: 'perspective(2200px) rotateY(80deg)', opacity: 0, offset: .45 }, { transform: 'none', opacity: 1 }],
        { duration: D, easing: EASE, fill: 'backwards' });
    },
    /* ياسمين: حركة رأسية زي تقليب Feed */
    yasmin: function (oldEl, newEl, dir) {
      var d = dir >= 0 ? 1 : -1, D = M.dur(850);
      if (oldEl) oldEl.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(' + (-520 * d) + 'px)', opacity: 0 }],
        { duration: D, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
      newEl.animate([{ transform: 'translateY(' + (760 * d) + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: D, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'backwards' });
    },
    /* آية: زرار إعلان بيكبر ويتحول للسلايد الجاية */
    aya: function (oldEl, newEl) {
      var D = M.dur(1000);
      var btn = document.createElement('div'); btn.className = 'adbtn'; btn.textContent = 'اعرف أكتر';
      newEl.parentNode.appendChild(btn);
      btn.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .3 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .45 }, { transform: 'translate(-50%,-50%) scale(14)', opacity: 0 }],
        { duration: D, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'forwards' }).onfinish = function () { btn.remove(); };
      newEl.animate([{ clipPath: 'inset(46% 44% 46% 44% round 60px)', opacity: 0 }, { clipPath: 'inset(46% 44% 46% 44% round 60px)', opacity: 1, offset: .4 }, { clipPath: 'inset(0 0 0 0 round 0px)', opacity: 1 }],
        { duration: D, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'backwards' });
      if (oldEl) setTimeout(function () { oldEl.remove(); }, D * 0.5);
    },
    fade: function (oldEl, newEl) {
      newEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.dur(700), easing: EASE, fill: 'backwards' });
      if (oldEl) oldEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.dur(500), fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
    }
  };
})();
