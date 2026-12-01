/* التنقل وحالة العرض */
(function () {
  var C = window.NAWAH_CONFIG, T = window.NAWAH_CONTENT, A = window.NAWAH_ASSETS, M = window.NAWAH_MOTION;
  var stage = document.getElementById('stage');
  var layer = document.getElementById('scenes');
  var prep = document.getElementById('prep');
  M.avatar.init(document.getElementById('speaker'));

  /* ---------- تسلسل المشاهد (كل سهم = ضغطة) ---------- */
  function E(key, extra) { var o = { type: 'entry', key: key }; for (var k in extra) o[k] = extra[k]; return o; }
  function S(n, key, pos) { return { type: 'slide', n: n, key: key, pos: pos }; }
  var SEQ = [
    { type: 'team' },
    E('mahmoud'), S(1, 'mahmoud', 'BL'), S(2, 'mahmoud', 'TL'),
    E('asmaa'), S(3, 'asmaa', 'TL'), S(4, 'asmaa', 'BL'),
    E('mazen'), S(5, 'mazen', 'TL'), S(6, 'mazen', 'BC'), S(7, 'mazen', 'BL'),
    E('hamdy'), S(8, 'hamdy', 'TL'), S(9, 'hamdy', 'BC'),
    E('yasmin', { partLabel: 'السوشيال' }), S(10, 'yasmin', 'TL'),
    E('aya'), S(11, 'aya', 'BL'), S(12, 'aya', 'TL'),
    E('yasmin', { short: true, partLabel: 'النتايج والميزانية' }), S(13, 'yasmin', 'TL'), S(14, 'yasmin', 'BC'),
    E('mahmoud', { short: true, partLabel: 'الخلاصة وشغل العملاء', frames: true }),
    S(15, 'mahmoud', 'TL'), S(16, 'mahmoud', 'BL'), S(17, 'mahmoud', 'TL'), S(18, 'mahmoud', 'BC'),
    { type: 'wall', key: 'mahmoud', pos: 'BR' }
  ];
  /* مشاهد العملاء من 19 لـ 33: الأفاتار بيلف على TL وBL وBC وML */
  for (var cn = 19; cn <= 33; cn++) SEQ.push(S(cn, 'mahmoud', ['TL', 'BL', 'BC', 'ML'][(cn - 19) % 4]));
  SEQ.push(S(34, 'mahmoud', 'BC'));

  var cur = -1, curEl = null;

  /* ---------- مساعدات ---------- */
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var AR = /[؀-ۿ]/;
  /* رقم بيعدّ. الأرقام والإنجليزي جوه العربي بترتيبها الصح */
  function num(n, cls, r, nocount) {
    var dir = AR.test(n) ? 'rtl' : 'ltr';
    return '<bdi dir="' + dir + '" class="' + (cls || '') + '"' + (nocount ? '' : ' data-count="' + esc(n) + '"') + (r ? ' data-r="' + r + '"' : '') + '>' + esc(n) + '</bdi>';
  }
  function footer(n) { return T.footerSlides.indexOf(n) > -1 ? '<div class="foot"><span>' + T.footer + '</span><bdi class="pg">' + n + '</bdi></div>' : ''; }
  function head(d, extra) { return '<header><span class="pill" data-r="head">' + esc(d.pill) + '</span><h1 data-r="head">' + esc(d.title) + '</h1>' + (extra || '') + '</header>'; }
  function spot(pos) { var s = C.spots[pos]; return { x: s.x, y: s.y, size: C.avatarSize }; }
  function slideEl(cls, sc, html) {
    var el = h('section', 'scene slide ' + cls + ' pos-' + sc.pos);
    el.innerHTML = html + footer(sc.n);
    return el;
  }

  /* ---------- رسم السلايدز ---------- */
  var R = {};

  R.cover = function (d, sc) {
    return slideEl('s-cover', sc,
      '<div class="cv-mark" data-r="head" data-fx="scale"><img src="' + A.brand.logo + '" alt=""></div>' +
      '<div class="cv-text">' +
        '<span class="pill" data-r="head"><bdi dir="ltr">' + esc(d.kicker) + '</bdi></span>' +
        '<div class="cv-brand" data-r="head">' + esc(d.brand) + '</div>' +
        '<div class="cv-tag" data-r="head">' + esc(d.tagline) + '</div>' +
        '<div class="cv-line" data-r="head">' + esc(d.line) + '</div>' +
      '</div>' +
      '<div class="cv-cards">' + d.cards.map(function (c, i) {
        return '<div class="card cv-card' + (i ? '' : ' hero') + '" data-r="item"><span class="lbl"><bdi>' + esc(c.label) + '</bdi></span><strong>' + esc(c.big) + '</strong><p>' + esc(c.text) + '</p></div>';
      }).join('') + '</div>');
  };

  R.team = function (d, sc) {
    return slideEl('s-team', sc, head(d) +
      '<div class="tgrid">' + d.members.map(function (m) {
        var s = C.speakers[m.key];
        return '<div class="card tcard" data-r="item" style="--mc:' + s.color + ';--mcl:' + M.tint(s.color, 0.88) + '"><img src="' + s.avatar + '" alt=""><div><strong>' + esc(s.name) + '</strong><p>' + esc(m.role) + '</p></div></div>';
      }).join('') + '</div>');
  };

  R.market = function (d, sc) {
    return slideEl('s-market', sc, head(d) +
      '<div class="stats3">' + d.stats.map(function (s, i) {
        return '<div class="card stat ' + (i === 0 ? 'hero' : '') + '" data-r="item">' + num(s.n, 'big') + '<p>' + esc(s.t) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="band" data-r="item" data-fx="side"><span class="pinmark"></span><p>' + esc(d.band) + '</p></div>' +
      '<div class="source">' + esc(d.source) + '</div>');
  };

  R.competitors = function (d, sc) {
    return slideEl('s-comp', sc, head(d, '<p class="sub" data-r="head">' + esc(d.sub) + '</p>') +
      '<div class="comp-wrap">' +
        '<div class="table">' +
          '<div class="tr th">' + d.head.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
          d.rows.map(function (r) { return '<div class="tr" data-r="item" data-fx="side"><span class="nm"><bdi>' + esc(r[0]) + '</bdi></span><span class="pl">' + esc(r[1]) + '</span><span class="in">' + esc(r[2]) + '</span></div>'; }).join('') +
        '</div>' +
        '<div class="card adv" data-r="num" data-fx="scale"><span class="lbl">' + esc(d.card.label) + '</span><strong>' + esc(d.card.big) + '</strong><p>' + esc(d.card.text) + '</p></div>' +
      '</div>');
  };

  R.audience = function (d, sc) {
    return slideEl('s-aud', sc, head(d) +
      '<div class="aud-wrap">' +
        '<div class="personas">' + d.personas.map(function (p, i) {
          return '<div class="card persona" data-r="item"><span class="pface p' + i + '"></span><div><span class="lbl">' + esc(p.label) + '</span><p>' + esc(p.text) + '</p></div></div>';
        }).join('') + '</div>' +
        '<div class="card survey" data-r="num" data-fx="scale"><span class="lbl">' + esc(d.survey.label) + '</span>' +
          '<strong class="big">' + esc(d.survey.big) + '</strong><div class="sline">' + esc(d.survey.line) + '</div><p>' + esc(d.survey.text) + '</p></div>' +
      '</div>');
  };

  R.swot = function (d, sc) {
    return slideEl('s-swot', sc, head(d) +
      '<div class="swot">' + d.items.map(function (it, i) {
        return '<div class="card sw sw' + i + '" data-r="item" data-fx="gather' + i + '"><span class="k">' + it.k + '</span><div><span class="lbl">' + esc(it.label) + '</span><p>' + esc(it.text) + '</p></div></div>';
      }).join('') + '</div>');
  };

  R.funnel = function (d, sc) {
    return slideEl('s-funnel', sc, head(d) +
      '<div class="fhead">' + d.head.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<div class="funnel">' + d.rows.map(function (r, i) {
        return '<div class="frow fr' + i + '" data-r="item" data-fx="down"><span class="st"><bdi dir="ltr">' + esc(r[0]) + '</bdi></span><span class="ct">' + esc(r[1]) + '</span><span class="ch">' + esc(r[2]) + '</span></div>';
      }).join('') + '</div>');
  };

  R.content = function (d, sc) {
    return slideEl('s-content', sc, head(d) +
      '<div class="ct-wrap">' +
        '<div class="card hero ct-big" data-r="item"><span class="lbl">' + esc(d.big.label) + '</span>' + num(d.big.n, 'big') + '<strong>' + esc(d.big.t) + '</strong><p>' + esc(d.big.split) + '</p></div>' +
        '<div class="ct-side">' +
          '<div class="pillars" data-r="item"><span class="lbl">' + esc(d.pillarsLabel) + '</span><div class="chips">' + d.pillars.map(function (p) { return '<span class="chip">' + esc(p) + '</span>'; }).join('') + '</div></div>' +
          '<div class="card toprl" data-r="item"><span class="lbl">' + esc(d.top.label) + '</span><strong>' + esc(d.top.text) + '</strong></div>' +
          '<div class="shape" data-r="num"><span class="lbl">' + esc(d.shape.label) + '</span><div class="steps">' + d.shape.steps.map(function (s, i) { return (i ? '<i class="arr">←</i>' : '') + '<span class="stp">' + esc(s) + '</span>'; }).join('') + '</div></div>' +
        '</div>' +
      '</div>');
  };

  R.identity = function (d, sc) {
    var posts = (A.slides.nawahPosts || []).slice(0, 6);
    return slideEl('s-id', sc, head(d) +
      '<div class="id-vis" data-r="item" data-fx="scale">' +
        '<div class="ba"><figure><img src="' + A.brand.logoBefore + '" alt=""><figcaption>قبل</figcaption></figure><i class="arr">←</i><figure class="after"><img src="' + A.brand.logoAfter + '" alt=""><figcaption>بعد</figcaption></figure></div>' +
        '<div class="pgrid">' + posts.map(function (p, i) { return '<figure class="pp pp' + i + '"><img src="' + esc(p) + '" alt=""></figure>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="id-text">' +
        '<div class="card prob" data-r="item"><span class="lbl">' + esc(d.problem.label) + '</span><strong>' + esc(d.problem.text) + '</strong></div>' +
        '<div class="card hero sol" data-r="item"><span class="lbl">' + esc(d.solution.label) + '</span><p>' + esc(d.solution.text) + '</p></div>' +
        '<div class="tools" data-r="num"><span class="lbl">' + esc(d.toolsLabel) + '</span>' + d.tools.map(function (t) { return '<div class="tool"><bdi dir="ltr" class="tn">' + esc(t[0]) + '</bdi><span>' + esc(t[1]) + '</span></div>'; }).join('') + '</div>' +
      '</div>');
  };

  R.social = function (d, sc) {
    return slideEl('s-social', sc, head(d) +
      '<div class="stats4">' + d.stats.map(function (s, i) {
        return '<div class="card stat' + (i === 0 ? ' hero' : '') + '" data-r="item">' + num(s.n, 'big') + '<strong>' + esc(s.t) + '</strong><p>' + esc(s.s) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="cycle" data-r="num"><span class="lbl">' + esc(d.cycleLabel) + '</span><div class="cyc">' + d.cycle.map(function (c, i) {
        return '<span class="cs"><b>' + (i + 1) + '</b>' + esc(c) + '</span>';
      }).join('') + '</div></div>');
  };

  R.ads = function (d, sc) {
    return slideEl('s-ads', sc, head(d) +
      '<div class="ads-wrap">' +
        '<div class="camps">' + d.campaigns.map(function (c, i) {
          return '<div class="card camp' + (i ? '' : ' hero') + '" data-r="item"><span class="lbl">' + esc(c.label) + '</span><strong>' + esc(c.big) + '</strong><p>' + esc(c.text) + '</p></div>';
        }).join('') + '</div>' +
        '<div class="astats">' + d.stats.map(function (s) {
          return '<div class="card ast" data-r="num">' + num(s.n, 'big') + '<p>' + esc(s.t) + '</p></div>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="source"><bdi dir="ltr">' + esc(d.source) + '</bdi></div>');
  };

  R.website = function (d, sc) {
    var shot = A.slides.website;
    return slideEl('s-web' + (shot ? '' : ' noshot'), sc, head(d) +
      '<div class="web-wrap">' +
        (shot ? '<div class="browser" data-r="item" data-fx="scale"><div class="bar"><i></i><i></i><i></i></div><img src="' + esc(shot) + '" alt=""></div>' : '') +
        '<div class="web-cards">' +
          '<div class="card hero wmain" data-r="item"><span class="lbl"><bdi>' + esc(d.main.label) + '</bdi></span><strong>' + esc(d.main.big) + '</strong><p>' + esc(d.main.text) + '</p><bdi dir="ltr" class="url">' + esc(d.main.url) + '</bdi></div>' +
          '<div class="card wsite" data-r="item"><span class="lbl"><bdi dir="ltr">' + esc(d.sites.label) + '</bdi></span><strong>' + esc(d.sites.big) + '</strong><bdi dir="ltr" class="url">' + esc(d.sites.url) + '</bdi></div>' +
        '</div>' +
      '</div>' +
      '<div class="wstats">' + d.stats.map(function (s) {
        return '<div class="card wst" data-r="num">' + num(s.n, 'mid', null, s.nocount) + '<p>' + esc(s.t) + '</p></div>';
      }).join('') + '</div>');
  };

  R.results = function (d, sc) {
    return slideEl('s-res', sc, head(d) +
      '<div class="res-wrap">' +
        '<div class="card hero res-big" data-r="item"><span class="lbl">' + esc(d.big.label) + '</span>' + num(d.big.n, 'big') + '<p>' + esc(d.big.t) + '</p></div>' +
        '<div class="res-rows">' + d.rows.map(function (r) {
          return '<div class="rr" data-r="item" data-fx="side"><strong>' + esc(r[0]) + '</strong><p>' + esc(r[1]) + '</p></div>';
        }).join('') + '</div>' +
      '</div>');
  };

  R.budget = function (d, sc) {
    var tot = d.split.reduce(function (s, x) { return s + x.v; }, 0);
    return slideEl('s-bud', sc, head(d) +
      '<div class="spent" data-r="head">' + esc(d.spent) + '</div>' +
      '<div class="bar2" data-r="item">' + d.split.map(function (x, i) {
        return '<div class="seg sg' + i + '" style="flex:' + x.v + '"><span>' + esc(x.label) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="pkgs">' + d.packages.map(function (p) {
        return '<div class="card pkg' + (p.star ? ' hero' : '') + '" data-r="num" data-fx="up"><bdi dir="ltr" class="pn">' + esc(p.name) + '</bdi>' + num(p.price, 'mid') + '<p>' + esc(p.text) + '</p></div>';
      }).join('') + '</div>');
  };

  R.summary = function (d, sc) {
    function col(c, cls) { return '<div class="card ' + cls + '" data-r="item"><span class="lbl">' + esc(c.label) + '</span><ul>' + c.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }
    return slideEl('s-sum', sc, head(d) + '<div class="sum-wrap">' + col(d.learned, 'learn') + col(d.next, 'hero nxt') + '</div>');
  };

  R.totals = function (d, sc) {
    return slideEl('s-tot', sc, head(d) +
      '<div class="tot-wrap">' +
        '<div class="card hero tbig" data-r="item" data-fx="scale">' + num(d.big.n, 'giant') + '<strong>' + esc(d.big.t) + '</strong><p>' + esc(d.big.s) + '</p></div>' +
        '<div class="tstats">' + d.stats.map(function (s, i) {
          return '<div class="card tst' + (i ? '' : ' soft') + '" data-r="num">' + num(s.n, 'mid') + '<p>' + esc(s.t) + '</p></div>';
        }).join('') + '</div>' +
      '</div>');
  };

  R.table = function (d, sc) {
    return slideEl('s-tbl', sc, head(d) +
      '<div class="vt">' +
        '<div class="vr vh">' + d.head.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
        d.rows.map(function (r) {
          return '<div class="vr' + (r[0] === d.highlight ? ' hl' : '') + '" data-r="item" data-fx="side"><span class="nm"><bdi>' + esc(r[0]) + '</bdi></span>' +
            r.slice(1).map(function (v, i) { return '<bdi dir="ltr" class="v' + i + '">' + esc(v) + '</bdi>'; }).join('') + '</div>';
        }).join('') +
      '</div>' +
      '<div class="source">' + esc(d.source) + '</div>');
  };

  R.clients = function (d, sc) {
    return slideEl('s-cli', sc, head(d) +
      '<div class="cli-wrap">' +
        '<div class="cstats">' + d.stats.map(function (s, i) {
          return '<div class="card cst' + (i ? '' : ' hero') + '" data-r="num">' + num(s.n, 'big') + '<p>' + esc(s.t) + '</p></div>';
        }).join('') + '</div>' +
        '<div class="card lgrid" data-r="item"><div class="lg">' + d.logos.map(function (l) {
          var a = A.clients[l[0]] || {};
          return '<div class="lc' + (d.colored.indexOf(l[0]) > -1 ? ' lcol' : '') + '"><img src="' + esc(a.logo || '') + '" alt=""><span><bdi>' + esc(l[1]) + '</bdi></span></div>';
        }).join('') + '</div><p class="cap">' + esc(d.caption) + '</p></div>' +
      '</div>');
  };

  /* ---------- مشهد العميل: الشغل هو البطل ---------- */
  function src(d) { return d && (d.src || d); }
  function figHTML(d, cls) {
    var r = d.w && d.h ? (d.w / d.h) : 1;
    return '<figure class="fg ' + (cls || '') + '" style="--r:' + r.toFixed(3) + '"><img src="' + esc(src(d)) + '" alt=""></figure>';
  }
  function phoneHTML(v, cls) {
    if (!v) return '';
    var land = v.w > v.h;
    return '<div class="ph ' + (land ? 'land ' : '') + (cls || '') + '"><video muted loop playsinline preload="auto" poster="' + esc(v.poster) + '" src="' + esc(v.src) + '"></video></div>';
  }
  /* مجموعة صور بتتبدل في نفس المكان */
  function rotHTML(list, cls) {
    if (!list.length) return '';
    return '<div class="rot ' + (cls || '') + '">' + list.map(function (d, i) { return figHTML(d, i === 0 ? 'on' : ''); }).join('') + '</div>';
  }

  var LAYOUT = {
    'phone-stack': function (a) {
      return phoneHTML(a.vids[0], 'main') + rotHTML(a.pics, 'stack') + phoneHTML(a.vids[1], 'mini');
    },
    'brand-phone': function (a) {
      return rotHTML(a.idn.concat(a.des), 'brandcard') + phoneHTML(a.vids[0], 'main');
    },
    'phone-duo': function (a) {
      return phoneHTML(a.vids[0], 'duoA') + phoneHTML(a.vids[1], 'duoB') + rotHTML(a.pics, 'duocard');
    },
    'landscape': function (a) {
      var p = a.pics, third = Math.ceil(p.length / 3);
      return phoneHTML(a.vids[0], 'wide') + '<div class="trio">' +
        [0, 1, 2].map(function (i) { return rotHTML(p.filter(function (_, k) { return k % 3 === i; }), 'tslot'); }).join('') + '</div>';
    },
    'identity': function (a) {
      return rotHTML(a.idn, 'idcard') + rotHTML(a.des, 'cover') + phoneHTML(a.vids[0], 'main');
    },
    'single': function (a) {
      return '<div class="solo-logo"><img src="' + esc(a.logo) + '" alt=""></div>' + phoneHTML(a.vids[0], 'main solo');
    },
    'grid': function (a) {
      var p = a.pics;
      return '<div class="quad">' + [0, 1, 2, 3].map(function (i) { return rotHTML(p.filter(function (_, k) { return k % 4 === i; }), 'qslot'); }).join('') + '</div>';
    },
    'collage': function (a) {
      return '<div class="col">' + a.pics.slice(0, 5).map(function (d, i) { return figHTML(d, 'c' + i); }).join('') + '</div>';
    },
    'split': function (a, b) {
      function half(x, cls) { return '<div class="half ' + cls + '">' + rotHTML(x.des, 'hcover') + rotHTML(x.idn, 'hlogo') + '</div>'; }
      return half(a, 'h1') + half(b, 'h2');
    },
    'logo': function (a) {
      return '<div class="biglogo"><span class="bl-ring r1"></span><span class="bl-ring r2"></span><img src="' + esc(a.logo) + '" alt=""></div>';
    }
  };
  function media(code) {
    var c = A.clients[code] || {};
    var des = c.designs || [], idn = c.identity || [], vids = c.videos || [];
    return { logo: c.logo, des: des, idn: idn, vids: vids, pics: des.concat(idn) };
  }

  R.client = function (d, sc) {
    var a = media(d.code), b = d.code2 ? media(d.code2) : null;
    var el = h('section', 'scene slide s-client pos-' + sc.pos + ' layout-' + (d.layout || 'phone-stack'));
    el.style.setProperty('--acc', d.accent);
    el.style.setProperty('--acc-light', M.tint(d.accent, 0.9));
    el.style.setProperty('--acc-ink', M.inkFor(d.accent));
    var st = d.stats;
    var logos = '<img class="clogo" src="' + esc(a.logo || '') + '" alt="">' + (b ? '<img class="clogo" src="' + esc(b.logo || '') + '" alt="">' : '');
    el.innerHTML =
      '<div class="work" data-r="item" data-fx="scale">' + (LAYOUT[d.layout] || LAYOUT['phone-stack'])(a, b) + '</div>' +
      '<aside class="info' + (st.length < 3 ? ' few' : '') + '">' +
        '<div class="who" data-r="head"><span class="pill acc">العملاء · <bdi>' + d.idx + '</bdi> من <bdi>' + d.total + '</bdi></span>' +
          '<div class="idrow"><div class="logos">' + logos + '</div><div><h1><bdi>' + esc(d.name) + '</bdi></h1><p class="desc">' + esc(d.desc) + '</p></div></div></div>' +
        '<div class="heroStat" data-r="item">' + num(st[0].n, 'big') + '<p>' + esc(st[0].t) + '</p></div>' +
        (st.length > 1 ? '<div class="miniStats">' + st.slice(1).map(function (s) { return '<div class="ms" data-r="num">' + num(s.n, 'mid') + '<p>' + esc(s.t) + '</p></div>'; }).join('') + '</div>' : '') +
        '<div class="did" data-r="item"><span class="lbl">اشتغلنا على إيه</span><ul>' + d.work.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul></div>' +
      '</aside>' +
      '<div class="source">' + esc(d.source) + '</div>';
    return el;
  };

  /* ---------- حيطة الشغل ---------- */
  function wallItems() {
    var items = [], order = ['zaytoun', 'atfawy', 'mstore', 'minatex', 'zein', 'abayty', 'lovely-baby', 'verdi', '4you', 'balasy', 'vintage', 'ruknova', 'jooo', 'akwam', 'sakhr', 'algo'];
    order.forEach(function (k) {
      var c = A.clients[k] || {};
      (c.designs || []).forEach(function (d) { items.push({ k: k, src: d.src, r: d.w / d.h }); });
      (c.identity || []).forEach(function (d) { items.push({ k: k, src: d.src, r: d.w / d.h }); });
      (c.videos || []).forEach(function (v) { items.push({ k: k, src: v.poster, video: v.src, r: v.w / v.h }); });
      if (!(c.designs || []).length && !(c.videos || []).length && c.logo) items.push({ k: k, src: c.logo, r: 1, logo: true });
    });
    return items;
  }
  R.wall = function (d, sc) {
    var el = h('section', 'scene wall pos-' + sc.pos);
    var items = wallItems();
    var rows = [[], [], [], []];
    /* توزيع بحيث نفس العميل ما يبانش جنب نفسه */
    items.forEach(function (it, i) { rows[i % 4].push(it); });
    var H = [250, 230, 250, 230], played = 0;
    var html = '<div class="wall-cam">';
    rows.forEach(function (row, ri) {
      var seq = row.concat(row.length < 9 ? row : []);
      var tiles = seq.map(function (it) {
        var w = Math.round(H[ri] * Math.max(0.5, Math.min(it.r, 1.9)));
        var vid = '';
        if (it.video && played < 3 && ri % 2 === 0) { vid = '<video muted loop playsinline autoplay preload="auto" src="' + esc(it.video) + '"></video>'; played++; it.video = null; }
        return '<div class="wt' + (it.logo ? ' lg' : '') + '" data-k="' + it.k + '" style="width:' + w + 'px;height:' + H[ri] + 'px"><img src="' + esc(it.src) + '" alt="">' + vid + '</div>';
      }).join('');
      html += '<div class="wrow wr' + ri + '"><div class="wtrack">' + tiles + tiles + '</div></div>';
    });
    el.innerHTML = html + '</div>';
    return el;
  };
  function playWall(el, instant) {
    if (instant) return;
    el.querySelectorAll('.wrow').forEach(function (r, i) {
      var from = ['translateX(-1400px)', 'translateX(1400px)', 'translateY(-700px)', 'translateY(700px)'][i];
      r.animate([{ transform: from, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: M.dur(1100), delay: M.dur(i * 90), easing: M.EASE, fill: 'backwards' });
    });
  }
  /* الكاميرا تقرّب على شغل العميل وبعدين يدخل مشهده */
  function zoomWallTo(wallEl, code, then) {
    var tiles = Array.prototype.slice.call(wallEl.querySelectorAll('.wt[data-k="' + code + '"]'));
    var sr = stage.getBoundingClientRect(), k = sr.width / C.stage.w, best = null, bd = 1e9;
    tiles.forEach(function (t) {
      var r = t.getBoundingClientRect(); var cx = (r.left + r.width / 2 - sr.left) / k, cy = (r.top + r.height / 2 - sr.top) / k;
      var dd = Math.abs(cx - 960) + Math.abs(cy - 540); if (cx > 0 && cx < 1920 && dd < bd) { bd = dd; best = { x: cx, y: cy }; }
    });
    if (!best) best = { x: 960, y: 540 };
    wallEl.querySelectorAll('.wtrack').forEach(function (t) { t.style.animationPlayState = 'paused'; });
    var cam = wallEl.querySelector('.wall-cam');
    cam.style.transformOrigin = best.x + 'px ' + best.y + 'px';
    var a = cam.animate([{ transform: 'none' }, { transform: 'translate(' + (960 - best.x) + 'px,' + (540 - best.y) + 'px) scale(3.2)' }],
      { duration: M.dur(950), easing: 'cubic-bezier(.6,0,.25,1)', fill: 'forwards' });
    wallEl.animate([{ opacity: 1 }, { opacity: 1, offset: .65 }, { opacity: 0 }], { duration: M.dur(950), fill: 'forwards' });
    setTimeout(then, M.dur(520));
    a.onfinish = function () { wallEl.remove(); };
  }

  /* ---------- الختام والأسئلة ---------- */
  R.end = function (d, sc) {
    var el = h('section', 'scene slide s-end');
    var html = '<div class="end-center"><div class="thanks" data-r="head" data-fx="scale">' + esc(d.title) + '</div><div class="eline" data-r="head">' + esc(d.line) + '</div>' +
      '<div class="eask" data-r="item">' + esc(d.ask) + '</div><div class="econtact" data-r="item"><bdi>' + esc(d.contact) + '</bdi></div></div><div class="ring6">';
    C.speakerOrder.forEach(function (k, i) {
      var s = C.speakers[k];
      html += '<button class="qa q' + i + '" data-k="' + k + '" data-i="' + (i + 1) + '" style="--c:' + s.color + ';--c-light:' + M.tint(s.color, 0.88) + '">' +
        '<span class="qrings"><i></i><i></i><i></i></span><img src="' + s.avatar + '" alt=""><span class="qn">' + s.name + '</span></button>';
    });
    el.innerHTML = html + '</div>';
    el.querySelectorAll('.qa').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); pickAnswer(+b.dataset.i); }); });
    return el;
  };
  var answering = 0;
  function pickAnswer(i) {
    if (!curEl || !curEl.classList.contains('s-end')) return;
    var btns = curEl.querySelectorAll('.qa');
    answering = i;
    curEl.classList.toggle('asking', i > 0);
    btns.forEach(function (b) { b.classList.toggle('sel', +b.dataset.i === i); });
  }

  /* الصور تاخد مقاسها من نسبتها الأصلية، من غير مط ولا قص */
  function fitFigs(el) {
    el.querySelectorAll('.fg').forEach(function (f) {
      var r = parseFloat(f.style.getPropertyValue('--r')) || 1, W, H;
      if (f.parentNode.classList.contains('col')) { W = 400; H = 520; }
      else { W = f.parentNode.offsetWidth; H = f.parentNode.offsetHeight; }
      var w = Math.min(W, H * r), hh = w / r;
      f.style.width = Math.round(w) + 'px'; f.style.height = Math.round(hh) + 'px';
    });
  }

  /* ---------- فيديوهات وتصاميم المشهد الحالي بس ---------- */
  var cycleTimers = [];
  function startMedia(el) {
    stopMedia();
    if (!M.lite || el.classList.contains('s-client')) {
      el.querySelectorAll('video').forEach(function (v) { if (M.lite && v.closest('.wall')) return; var p = v.play(); if (p && p.catch) p.catch(function () { }); });
    }
    /* 3 لـ 5 قطع بتتبدل في حوالي 16 ثانية */
    el.querySelectorAll('.rot').forEach(function (r, ri) {
      var figs = r.querySelectorAll('figure');
      if (figs.length < 2) return;
      var i = 0;
      setTimeout(function () {
        var t = setInterval(function () { figs[i].classList.remove('on'); i = (i + 1) % figs.length; figs[i].classList.add('on'); }, 4000);
        cycleTimers.push(t);
      }, ri * 900);
    });
  }
  function stopMedia() {
    cycleTimers.forEach(clearInterval); cycleTimers = [];
    layer.querySelectorAll('video').forEach(function (v) { v.pause(); });
  }

  /* ---------- شاشة الفريق ---------- */
  function buildTeam() {
    var el = h('section', 'scene team');
    var html = '<div class="team-center"><img class="team-logo" src="' + A.brand.logo + '" alt="نواة"><div class="team-name">نواة</div><div class="team-tag">' + T.tagline + '</div></div><div class="orbit">';
    C.speakerOrder.forEach(function (k, i) {
      var s = C.speakers[k];
      html += '<div class="tm t' + i + '" style="--c:' + s.color + '"><img src="' + s.avatar + '" alt=""><span>' + s.name + '</span></div>';
    });
    el.innerHTML = html + '</div>';
    return el;
  }

  /* ---------- الانتقال بين المشاهد ---------- */
  function speakerTransition(key) { return M.transitions[key] || M.transitions.fade; }
  /* بين العملاء: الكاميرا بتتنقل على الحيطة للعميل اللي بعده */
  function galleryTransition(oldEl, newEl, dir) {
    var d = dir >= 0 ? 1 : -1, D = M.dur(1000);
    if (oldEl) oldEl.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.42)', opacity: 1, offset: .4 }, { transform: 'translateX(' + (1500 * d) + 'px) scale(.42)', opacity: 0 }],
      { duration: D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
    newEl.animate([{ transform: 'translateX(' + (-1500 * d) + 'px) scale(.42)', opacity: 0 }, { transform: 'scale(.42)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }],
      { duration: D, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' });
    var grid = document.querySelector('#bg-grid');
    if (grid) grid.animate([{ backgroundPosition: '0 0' }, { backgroundPosition: (-480 * d) + 'px 0' }], { duration: D, easing: 'cubic-bezier(.65,0,.35,1)' });
  }

  function show(to, dir, instant) {
    if (to < 0 || to >= SEQ.length) return;
    var from = cur, prev = SEQ[from], sc = SEQ[to];
    cur = to; if (started) save();
    stopMedia();
    answering = 0;
    var A1 = M.avatar;
    var oldEl = curEl;

    if (sc.type === 'team') {
      layer.innerHTML = ''; A1.show(false); A1.setRings(false);
      curEl = buildTeam(); layer.appendChild(curEl);
      if (!instant) curEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.dur(600), fill: 'backwards' });
      return;
    }

    if (sc.type === 'entry') {
      var frames = sc.frames ? (function () { var f = []; Object.keys(A.clients).forEach(function (k) { (A.clients[k].designs || []).forEach(function (d) { f.push(src(d)); }); }); return f; })() : null;
      var en = M.buildEntry({ key: sc.key, short: sc.short, partLabel: sc.partLabel, extraFrames: frames });
      var opts = { key: sc.key, short: sc.short, silent: instant || dir < 0 };
      /* خروج المتحدث اللي قبله */
      if (!instant && prev && prev.type !== 'team' && prev.key !== sc.key && dir > 0) {
        A1.setRings(false);
        A1.el.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.2)', opacity: 0 }], { duration: M.dur(420), easing: 'cubic-bezier(.6,0,.8,.3)' });
        if (oldEl) oldEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.dur(420), fill: 'forwards' });
        setTimeout(function () { layer.innerHTML = ''; layer.appendChild(en); curEl = en; M.playEntry(en, opts, false); }, M.dur(430));
        curEl = en;
        return;
      }
      layer.innerHTML = ''; layer.appendChild(en); curEl = en;
      M.playEntry(en, opts, instant || dir < 0);
      return;
    }

    var d = sc.type === 'wall' ? {} : (T.slides[sc.n] || {});
    var el = sc.type === 'wall' ? R.wall(d, sc) : (R[d.type] || R.market)(d, sc);
    el.style.visibility = 'hidden'; layer.appendChild(el); fitFigs(el); el.remove(); el.style.visibility = '';
    el.classList.add('spk-' + sc.key);
    M.applySpeakerVars(el, sc.key);
    A1.set(sc.key);

    /* الختام: أفاتار محمود يرجع لمكانه بين الفريق */
    if (d.type === 'end') {
      layer.appendChild(el); curEl = el;
      A1.setRings(false); A1.setBreath(false);
      var slot = el.querySelector('.qa[data-k="' + sc.key + '"]');
      if (instant || dir < 0 || !oldEl) {
        if (oldEl) oldEl.remove();
        layer.innerHTML = ''; layer.appendChild(el); A1.show(false); M.reveal(el, true); return;
      }
      if (oldEl) oldEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.dur(600), fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
      var box = { x: slot.offsetLeft + slot.offsetParent.offsetLeft + 15, y: slot.offsetTop + slot.offsetParent.offsetTop, size: 170 };
      slot.classList.add('waiting');
      A1.place(box, true, 1000);
      M.reveal(el, false);
      setTimeout(function () { slot.classList.remove('waiting'); A1.show(false); }, M.dur(1000));
      return;
    }

    A1.show(true); A1.setBreath(true);
    var box2 = spot(sc.pos);

    if (instant || dir < 0) {
      layer.innerHTML = ''; layer.appendChild(el); curEl = el;
      A1.place(box2, false); A1.setRings(true);
      M.reveal(el, true); startMedia(el);
      return;
    }
    if (prev && prev.type === 'wall' && sc.type === 'slide') {
      /* الكاميرا تقرّب على شغل العميل */
      var wallEl = oldEl;
      zoomWallTo(wallEl, d.code, function () {
        layer.appendChild(el); curEl = el;
        el.animate([{ opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], { duration: M.dur(600), easing: M.EASE, fill: 'backwards' });
        M.reveal(el, false); startMedia(el);
      });
      curEl = el;
      A1.place(box2, true, 900); A1.setRings(true);
      return;
    }
    layer.appendChild(el); curEl = el;
    if (sc.type === 'wall') {
      if (oldEl) oldEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: M.dur(500), fill: 'forwards' }).onfinish = function () { oldEl.remove(); };
      playWall(el, false);
      A1.place(box2, true, 900); A1.setRings(true);
      startMedia(el);
      return;
    }
    if (prev && prev.type === 'entry') {
      /* نفس الضغطة: الأفاتار يصغر والسلايد تدخل */
      M.leaveEntry(oldEl);
      A1.place(box2, true, 950);
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: M.dur(500), delay: M.dur(250), fill: 'backwards' });
      setTimeout(function () { A1.setRings(true); }, M.dur(950));
    } else if (d.type === 'client' && prev && T.slides[prev.n] && T.slides[prev.n].type === 'client') {
      galleryTransition(oldEl, el, dir);
      A1.place(box2, true, 900);
      A1.setRings(true);
    } else {
      speakerTransition(sc.key)(oldEl, el, dir);
      A1.place(box2, true, 900);
      A1.setRings(true);
    }
    M.reveal(el, false);
    startMedia(el);
  }

  /* ---------- التحكم ---------- */
  function step(dir) {
    if (!started) return;
    if (videoOn) { closeSoundVideo(); return; }
    if (M.running(stage)) { M.finishAll(stage); if (curEl) M.finishCounts(curEl); return; }
    var to = cur + dir;
    if (to < 0 || to >= SEQ.length) return;
    show(to, dir, false);
  }

  var started = false;
  document.addEventListener('keydown', function (e) {
    if (!started) return;
    var k = e.key;
    if (['ArrowRight', ' ', 'PageDown', 'ArrowLeft', 'PageUp'].indexOf(k) > -1) {
      e.preventDefault();
      if (e.repeat) return;
      step((k === 'ArrowLeft' || k === 'PageUp') ? -1 : 1);
    } else if (k === 'f' || k === 'F') { toggleFS(); }
    else if (k === 'm' || k === 'M') { M.muted = !M.muted; flash(M.muted ? 'المؤثرات مكتومة' : 'المؤثرات شغالة'); }
    else if (k === 'l' || k === 'L') { setLite(!M.lite); flash(M.lite ? 'الوضع الخفيف' : 'الوضع العادي'); }
    else if (k === 'v' || k === 'V') { toggleSoundVideo(); }
    else if (k === 'Escape') { if (videoOn) closeSoundVideo(); else if (answering) pickAnswer(0); }
    else if (/^[1-6]$/.test(k)) { pickAnswer(+k); }
  });
  stage.addEventListener('click', function (e) {
    if (!started) return;
    if (e.target.closest('button, a, #speaker, .tm, .qa')) return;
    step(1);
  });

  function toggleFS() {
    try { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () { }); else document.exitFullscreen(); } catch (e) { }
  }
  function setLite(v) { M.lite = v; document.body.classList.toggle('lite', v); if (curEl) { if (v) stopMedia(); else startMedia(curEl); } }
  var flashT;
  function flash(t) {
    var f = document.getElementById('flash'); f.textContent = t; f.classList.add('on');
    clearTimeout(flashT); flashT = setTimeout(function () { f.classList.remove('on'); }, 1200);
  }

  /* ---------- فيديو بالصوت (V) ---------- */
  var videoOn = false, vbox = null;
  function toggleSoundVideo() { if (videoOn) { closeSoundVideo(); return; } openSoundVideo(); }
  function openSoundVideo() {
    var sc = SEQ[cur]; if (!sc || !sc.n) return;
    var item = (C.soundVideos || []).filter(function (v) { return v.scene === sc.n; })[0];
    if (!item) return;
    stopMedia();
    M.avatar.setRings(false);
    vbox = h('div', 'soundvid', '<video playsinline src="' + esc(item.src) + '"></video>');
    stage.appendChild(vbox);
    var v = vbox.querySelector('video'); v.currentTime = 0; v.muted = false;
    var p = v.play(); if (p && p.catch) p.catch(function () { });
    v.onended = closeSoundVideo;
    vbox.animate([{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: M.dur(500), easing: M.EASE });
    videoOn = true;
  }
  function closeSoundVideo() {
    if (!vbox) return;
    var b = vbox; vbox = null; videoOn = false;
    b.querySelector('video').pause();
    b.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.9)' }], { duration: M.dur(350), fill: 'forwards' }).onfinish = function () { b.remove(); };
    M.avatar.setRings(true);
    if (curEl) startMedia(curEl);
  }

  /* ---------- الحفظ ---------- */
  function save() { try { localStorage.setItem('nawah-show-scene', String(cur)); } catch (e) { } history.replaceState(null, '', '#s' + cur); }
  function saved() {
    var m = location.hash.match(/^#s(\d+)$/); if (m) return +m[1];
    try { var v = localStorage.getItem('nawah-show-scene'); if (v != null) return +v; } catch (e) { }
    return 0;
  }

  /* ---------- الماوس ---------- */
  var mouseT;
  document.addEventListener('mousemove', function () {
    document.body.classList.remove('nocursor'); clearTimeout(mouseT);
    mouseT = setTimeout(function () { if (started) document.body.classList.add('nocursor'); }, 2000);
  });

  /* ---------- مقاس المساحة ---------- */
  function fit() {
    var s = Math.min(window.innerWidth / C.stage.w, window.innerHeight / C.stage.h);
    stage.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }
  window.addEventListener('resize', fit); fit();

  /* ---------- التحميل وشاشة التجهيز ---------- */
  var list = A.preload(), done = 0, failed = [];
  var bar = document.getElementById('prep-pct'), msg = document.getElementById('prep-msg'), errs = document.getElementById('prep-errs');
  function load(item) {
    return fetch(encodeURI(item.src)).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.blob();
    }).then(function (b) {
      if (item.kind === 'img') return new Promise(function (res) { var im = new Image(); im.onload = im.onerror = res; im.src = item.src; });
    }).catch(function () { failed.push(item); }).then(function () {
      done++; bar.textContent = Math.round(done / list.length * 100) + '%';
    });
  }
  var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
  function runLoad(items) {
    return Promise.all(items.map(load)).then(function () { return fontsReady; }).then(ready);
  }
  function ready() {
    errs.innerHTML = '';
    var essential = failed.filter(function (f) { return f.essential; });
    if (failed.length) {
      failed.forEach(function (f) { errs.appendChild(h('li', '', esc(f.src) + (f.essential ? ' · أساسي' : ''))); });
      var bt = h('div', 'prep-btns');
      var retry = h('button', 'btn ghost', 'جرّب تاني');
      retry.onclick = function () { var again = failed; failed = []; done = list.length - again.length; runLoad(again); };
      bt.appendChild(retry);
      if (!essential.length) { var skip = h('button', 'btn ghost', 'كمّل من غيره'); skip.onclick = function () { failed = []; ready(); }; bt.appendChild(skip); }
      errs.appendChild(bt);
      if (essential.length) { msg.textContent = 'فيه ملف أساسي ناقص'; return; }
      msg.textContent = 'فيه ملفات ما اتحمّلتش'; return;
    }
    msg.textContent = 'جاهز للعرض';
    A.missing().forEach(function (m) { errs.appendChild(h('li', 'miss', 'ناقص: ' + esc(m))); });
    var btns = document.getElementById('prep-actions'); btns.innerHTML = '';
    var last = resumeAt;
    if (last > 0 && last < SEQ.length) {
      var cont = h('button', 'btn', 'كمّل العرض'); cont.onclick = function () { begin(last); };
      var fresh = h('button', 'btn ghost', 'ابدأ من الأول'); fresh.onclick = function () { begin(0, true); };
      btns.appendChild(cont); btns.appendChild(fresh);
    } else {
      var b = h('button', 'btn', 'ابدأ العرض'); b.onclick = function () { begin(0, true); };
      btns.appendChild(b);
    }
  }
  function begin(at, fromStart) {
    M.unlockAudio();
    started = true;
    prep.classList.add('gone');
    setTimeout(function () { prep.remove(); }, 600);
    if (fromStart) { show(0, 1, true); setTimeout(function () { show(1, 1, false); }, 50); }
    else show(at, -1, true);
  }

  /* شاشة الفريق تظهر وقت التحميل، من غير ما نمسح المشهد المحفوظ */
  var resumeAt = saved();
  show(0, 1, true);
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) setLite(true);
  runLoad(list);

  /* للاختبار الآلي */
  window.__show = { go: function (i) { show(i, 1, false); }, jump: function (i) { show(i, -1, true); }, cur: function () { return cur; }, seq: function () { return SEQ; }, step: step, start: function () { begin(0, true); } };
})();
