/* Interactive visuals. Each module is (re)bound after every render; global listeners are added once. */
(function () {
  'use strict';
  var V = window.VIZ = {};
  var NS = 'http://www.w3.org/2000/svg';
  var DEG = Math.PI / 180;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function seeded(s) { return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function onView(el, ctx, cb, opts) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    var o = new IntersectionObserver(function (es) { cb(es[0].isIntersecting); }, opts || {});
    o.observe(el); ctx.obs.push(o);
  }
  function sized(el, ctx, draw) {
    var ro = new ResizeObserver(function () { draw(el.clientWidth, el.clientHeight); });
    ro.observe(el); ctx.obs.push(ro);
  }
  function tw(s, px) { return String(s).length * (px || 7.6); }

  /* ================= About: beam-steering radiation pattern ================= */
  var beam = { tgt: -32 * DEG, ang: -32 * DEG, N: 8, svg: null, vis: false, last: 99, auto: true, lastTouch: 0 };
  V.beam = function (c) {
    var svg = $('#apSvg'), fig = $('#apFig'); if (!svg) return;
    beam.svg = svg; beam.fig = fig; beam.c = c; beam.last = 99;
    var R0 = 140, R1 = 284, cx = 300, cy = 300, h = '';
    h += '<defs><radialGradient id="lobeG" cx="300" cy="300" r="290" gradientUnits="userSpaceOnUse"><stop offset=".45" stop-color="#e07b2e" stop-opacity=".05"/><stop offset="1" stop-color="#c26a24" stop-opacity=".32"/></radialGradient></defs>';
    [0, -10, -20, -30].forEach(function (db, i) {
      var r = R0 + (R1 - R0) * (1 + db / 30);
      h += '<circle cx="300" cy="300" r="' + r + '" fill="none" stroke="rgba(12,21,36,' + (i === 0 ? .34 : .16) + ')" ' + (i === 1 || i === 2 ? 'stroke-dasharray="2 5"' : '') + '/>';
      h += '<text x="' + (cx + 6) + '" y="' + (cy - r - 5) + '" fill="#7b818c" font-family="IBM Plex Mono, monospace" font-size="14">' + (db === 0 ? '0 dB' : '−' + Math.abs(db)) + '</text>';
    });
    for (var a = 0; a < 360; a += 30) {
      var x1 = cx + Math.cos(a * DEG) * R0, y1 = cy + Math.sin(a * DEG) * R0, x2 = cx + Math.cos(a * DEG) * (R1 + 8), y2 = cy + Math.sin(a * DEG) * (R1 + 8);
      h += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="rgba(12,21,36,.1)"/>';
    }
    h += '<path id="lobe2" fill="none" stroke="rgba(21,146,163,.35)" stroke-width="1" stroke-dasharray="2 4"/>';
    h += '<path id="lobe" fill="url(#lobeG)" stroke="#c26a24" stroke-width="1.6" stroke-linejoin="round"/>';
    h += '<line id="bore" stroke="#1592a3" stroke-width="1.2" stroke-dasharray="3 4"/>';
    h += '<circle id="boreDot" r="5" fill="#1592a3"/>';
    h += '<g id="elems"></g>';
    svg.innerHTML = h;
    setN(beam.N);
    $$('.seg [data-n]').forEach(function (b) {
      b.addEventListener('click', function () { setN(+b.dataset.n); $$('.seg [data-n]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); });
    });
    fig.addEventListener('pointerdown', function (e) { steerTo(e.clientX, e.clientY); beam.lastTouch = performance.now(); });
    onView(fig, c, function (v) { beam.vis = v; if (v) loopBeam(); });
    drawBeam(true);
  };
  var SECT = [-90 * DEG, 30 * DEG, 150 * DEG];
  function wrap(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
  function setN(n) {
    beam.N = n; beam.last = 99;
    var g = $('#elems', beam.svg); if (!g) return;
    var s = '';
    SECT.forEach(function (az, si) {
      var px = 300 + Math.cos(az) * 134, py = 300 + Math.sin(az) * 134, len = 86, tx = -Math.sin(az), ty = Math.cos(az);
      s += '<g class="panel" data-s="' + si + '"><line x1="' + (px - tx * len / 2).toFixed(1) + '" y1="' + (py - ty * len / 2).toFixed(1) + '" x2="' + (px + tx * len / 2).toFixed(1) + '" y2="' + (py + ty * len / 2).toFixed(1) + '" stroke="#2a3445" stroke-width="7" stroke-linecap="round" opacity=".22"/>';
      for (var i = 0; i < n; i++) { var f = (i + .5) / n - .5; s += '<circle class="el" cx="' + (px + tx * len * f).toFixed(1) + '" cy="' + (py + ty * len * f).toFixed(1) + '" r="' + (n > 8 ? 2.2 : 3) + '" fill="#1592a3"/>'; }
      s += '</g>';
    });
    g.innerHTML = s;
    drawBeam(true);
  }
  function steerTo(x, y) {
    if (!beam.fig) return;
    var r = beam.fig.getBoundingClientRect();
    beam.tgt = Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2));
  }
  function pattern(az, th, N) {
    var R0 = 140, R1 = 284, d = '', pts = 300;
    for (var k = 0; k <= pts; k++) {
      var ph = k / pts * 2 * Math.PI, u = wrap(ph - az);
      var psi = Math.PI * (Math.sin(u) - Math.sin(th));
      var af = Math.abs(Math.sin(psi / 2)) < 1e-6 ? 1 : Math.abs(Math.sin(N * psi / 2) / (N * Math.sin(psi / 2)));
      // 3GPP TR 38.901 sector element: -min(12(u/65°)², 30) dB
      var el = -Math.min(12 * Math.pow(u / (65 * DEG), 2), 30);
      var db = Math.max(-30, 20 * Math.log10(af + 1e-9) + el);
      var r = R0 + (R1 - R0) * (1 + db / 30);
      d += (k ? 'L' : 'M') + (300 + Math.cos(ph) * r).toFixed(1) + ' ' + (300 + Math.sin(ph) * r).toFixed(1);
    }
    return d + 'Z';
  }
  function drawBeam(force) {
    var svg = beam.svg; if (!svg || !svg.isConnected) return;
    var a0 = beam.ang, N = beam.N;
    if (!force && Math.abs(a0 - beam.last) < .002) return;
    beam.last = a0;
    var best = 0, bd = 9;
    SECT.forEach(function (az, i) { var dd = Math.abs(wrap(a0 - az)); if (dd < bd) { bd = dd; best = i; } });
    var az = SECT[best], th = Math.max(-60 * DEG, Math.min(60 * DEG, wrap(a0 - az)));
    $('#lobe', svg).setAttribute('d', pattern(az, th, N));
    var others = '';
    SECT.forEach(function (z, i) { if (i !== best) others += pattern(z, 0, N); });
    $('#lobe2', svg).setAttribute('d', others);
    var dir = az + th, R1 = 284;
    var bx = 300 + Math.cos(dir) * (R1 + 2), by = 300 + Math.sin(dir) * (R1 + 2);
    var b = $('#bore', svg); b.setAttribute('x1', (300 + Math.cos(dir) * 140).toFixed(1)); b.setAttribute('y1', (300 + Math.sin(dir) * 140).toFixed(1)); b.setAttribute('x2', bx.toFixed(1)); b.setAttribute('y2', by.toFixed(1));
    var bdt = $('#boreDot', svg); bdt.setAttribute('cx', bx.toFixed(1)); bdt.setAttribute('cy', by.toFixed(1));
    $$('.panel', svg).forEach(function (p, si) {
      var on = si === best; p.style.opacity = on ? 1 : .4;
      $$('.el', p).forEach(function (el, i) { var beta = -i * Math.PI * Math.sin(on ? th : 0); el.setAttribute('fill-opacity', (.3 + .7 * (1 + Math.cos(beta)) / 2).toFixed(2)); });
    });
    var deg = Math.round(-th / DEG);
    var rd = $('#apRead');
    if (rd) rd.textContent = (beam.c && beam.c.lang === 'en' ? 'Sector ' : 'Secteur ') + (best + 1) + ' · θ = ' + (deg > 0 ? '+' : deg < 0 ? '−' : '') + Math.abs(deg) + '° · N = ' + N;
  }
  var beamRaf = 0;
  function loopBeam() {
    cancelAnimationFrame(beamRaf);
    (function step(now) {
      if (!beam.vis || !beam.svg || !beam.svg.isConnected) return;
      var c = beam.c;
      if (!c.FINE && now - beam.lastTouch > 3500 && c.MO) beam.tgt += .0045;
      var dlt = Math.atan2(Math.sin(beam.tgt - beam.ang), Math.cos(beam.tgt - beam.ang));
      beam.ang += c.MO ? dlt * .09 : dlt;
      drawBeam(false);
      beamRaf = requestAnimationFrame(step);
    })(performance.now());
  }
  window.addEventListener('pointermove', function (e) { if (beam.vis && e.pointerType === 'mouse') steerTo(e.clientX, e.clientY); }, { passive: true });

  /* ================= Experience: GSM-R corridor story ================= */
  var corState = { s: 1, el: null };
  V.corridor = function (c) {
    var box = $('#cor'), svg = $('#corSvg'); if (!box) return;
    var o = c.D.oncf, U = c.U;
    corState.c = c; corState.svg = svg;
    var geo = null;
    function draw(W, H) {
      if (!W || !H) return;
      var small = W < 520;
      var pad = Math.max(26, W * .06), sp = (W - 2 * pad) / 6, xs = [];
      for (var i = 0; i < 6; i++) xs.push(pad + sp * (i + .5));
      var bY = H * .1, mTop = H * .23, trY = H * .47, base = H - (small ? 20 : 28), aTop = trY + (small ? 30 : 40), aH = base - aTop;
      var h = '';
      // coverage cells
      xs.forEach(function (x) { h += '<ellipse cx="' + x.toFixed(1) + '" cy="' + (trY - 10).toFixed(1) + '" rx="' + (sp * .64).toFixed(1) + '" ry="' + ((trY - mTop) * .78).toFixed(1) + '" fill="rgba(69,201,217,.05)" stroke="rgba(69,201,217,.22)"/>'; });
      // track
      h += '<line x1="4" x2="' + (W - 4) + '" y1="' + (trY - 2) + '" y2="' + (trY - 2) + '" stroke="rgba(232,222,246,.55)"/><line x1="4" x2="' + (W - 4) + '" y1="' + (trY + 2) + '" y2="' + (trY + 2) + '" stroke="rgba(232,222,246,.55)"/>';
      for (var sx = 8; sx < W - 4; sx += 9) h += '<line x1="' + sx + '" x2="' + sx + '" y1="' + (trY - 5) + '" y2="' + (trY + 5) + '" stroke="rgba(232,222,246,.18)"/>';
      // masts
      xs.forEach(function (x, i) {
        var w = small ? 5 : 7;
        h += '<g class="mast" data-i="' + i + '"><path d="M' + (x - w) + ' ' + (trY - 5) + ' L' + x + ' ' + mTop + ' L' + (x + w) + ' ' + (trY - 5) + ' M' + (x - w * .6) + ' ' + (trY - (trY - mTop) * .35) + ' H' + (x + w * .6) + ' M' + (x - w * .3) + ' ' + (trY - (trY - mTop) * .7) + ' H' + (x + w * .3) + '" fill="none" stroke="#d8d0e2" stroke-width="1.2"/>' +
          '<rect x="' + (x - 4) + '" y="' + (mTop - 2) + '" width="8" height="6" fill="#45c9d9"/></g>';
        h += '<text x="' + x.toFixed(1) + '" y="' + (trY + 20) + '" text-anchor="middle">S' + (i + 1) + '</text>';
      });
      h += '<text x="4" y="' + (trY - 12) + '" style="fill:#ffd3a1">' + (c.lang === 'fr' ? 'Tanger' : 'Tangier') + '</text>';
      h += '<text x="' + (W - 4) + '" y="' + (trY - 12) + '" text-anchor="end" style="fill:#ffd3a1">Kénitra</text>';
      // brackets
      function brk(id, a, b, col, label) {
        var cxm = (a + b) / 2, lw = tw(label, small ? 6.8 : 7.6), lx = clamp(cxm, lw / 2 + 4, W - lw / 2 - 4);
        return '<g class="brk" id="' + id + '" style="opacity:0"><path d="M' + a + ' ' + (bY + 10) + ' V' + bY + ' H' + b + ' V' + (bY + 10) + '" fill="none" stroke="' + col + '" stroke-width="1.6"/>' +
          '<text x="' + lx.toFixed(1) + '" y="' + (bY - 7) + '" text-anchor="middle" style="fill:' + col + '">' + c.esc(label) + '</text></g>';
      }
      var hoMin = o.hoBySite[2].min, hoMax = o.hoBySite[2].max;
      h += brk('b56r', xs[4], xs[5], '#eea062', c.T(U.reported) + ' · 5–6');
      h += brk('b56c', xs[4], xs[5], '#45c9d9', c.T(U.compliant));
      h += brk('b23', xs[1], xs[2], '#ff6b47', c.T(U.found) + ' · ' + c.num('9.4–15.5%') + (small ? '' : ' HO'));
      // HO failure bars (act 4)
      var bars = '<g id="hob" class="bars" style="opacity:0"><line x1="4" x2="' + (W - 4) + '" y1="' + base + '" y2="' + base + '" stroke="rgba(232,222,246,.2)"/>';
      o.hoBySite.forEach(function (s, i) {
        var hot = s.max > 5.5 && s.site !== 1, yv = function (v) { return base - v / 16 * aH; };
        var x = xs[i], bw = small ? 7 : 10;
        bars += '<rect x="' + (x - bw / 2) + '" y="' + aTop + '" width="' + bw + '" height="' + aH + '" fill="rgba(232,222,246,.05)"/>';
        bars += '<rect x="' + (x - bw / 2) + '" y="' + yv(s.max).toFixed(1) + '" width="' + bw + '" height="' + Math.max(3, yv(s.min) - yv(s.max)).toFixed(1) + '" fill="' + (hot ? '#ff6b47' : '#45c9d9') + '"/>';
        var lab = s.max === 0 ? '0' : (s.min === 0 ? '0' : c.fmt(s.min, s.max < 1 ? 2 : 1)) + '–' + c.fmt(s.max, s.max < 1 ? 2 : 1);
        bars += '<text x="' + (x + bw / 2 + 4) + '" y="' + (yv(s.max) + 4).toFixed(1) + '" style="font-size:' + (small ? 10.5 : 12) + 'px;fill:' + (hot ? '#ff9a80' : '#bdb4c8') + '">' + lab + '</text>';
      });
      bars += '<text x="' + (W - 4) + '" y="' + (aTop - 6) + '" text-anchor="end" style="font-size:12px;fill:#9a90a6">' + (c.lang === 'fr' ? 'échec de HO, % (0–16)' : 'HO failure, % (0–16)') + '</text></g>';
      h += bars;
      var mid56 = (xs[4] + xs[5]) / 2, big = small ? 26 : 40;
      h += '<g id="ann1" class="lbl" style="opacity:0"><line x1="' + mid56 + '" x2="' + mid56 + '" y1="' + (trY + 30) + '" y2="' + (base - 8) + '" stroke="#eea062" stroke-dasharray="3 4"/>' +
        '<text x="' + (mid56 - 10) + '" y="' + (aTop + aH * .45) + '" text-anchor="end" style="fill:#eea062;font-size:' + (small ? 11 : 13) + 'px">' + c.esc(c.lang === 'fr' ? 'coupures signalées' : 'reported disconnections') + '</text>' +
        '<text x="' + (mid56 - 10) + '" y="' + (aTop + aH * .45 + 18) + '" text-anchor="end" style="font-size:' + (small ? 11 : 12) + 'px">' + c.esc(c.lang === 'fr' ? 'juin – juillet 2026' : 'June – July 2026') + '</text></g>';
      h += '<g id="ann2" class="lbl" style="opacity:0"><text x="' + (mid56 - 10) + '" y="' + (aTop + aH * .5) + '" text-anchor="end" style="font-family:Archivo,sans-serif;font-weight:800;font-stretch:125%;font-size:' + big + 'px;fill:#f3eef6">' + c.num('2,767') + '</text>' +
        '<text x="' + (mid56 - 10) + '" y="' + (aTop + aH * .5 + 22) + '" text-anchor="end" style="fill:#45c9d9">' + c.esc((c.lang === 'fr' ? 'handovers · 1 échec · ' : 'handovers · 1 failure · ') + c.num('0.036%')) + '</text></g>';
      // DDL2 dot histogram (act 3)
      var gap = small ? 4.4 : 6.4, r = small ? 1.6 : 2.4, rows = Math.max(4, Math.floor(aH / gap));
      var dots = [];
      function stack(n, xStart, dir) { var cols = Math.ceil(n / rows), out = []; for (var k = 0; k < n; k++) { var col = Math.floor(k / rows), row = k % rows; out.push([xStart + dir * col * gap, base - 4 - row * gap]); } return { pts: out, cols: cols }; }
      var A = stack(o.ddl2[0].n, xs[1] - 4, -1), B = stack(o.ddl2[1].n, xs[1] + 4, 1);
      var rnd = seeded(209), bins = {}, disp = [];
      for (var k = 0; k < o.ddl2[2].n; k++) {
        var x;
        do { x = pad * .5 + rnd() * (W - pad); } while (Math.abs(x - xs[1]) < Math.max(A.cols, B.cols) * gap + 10);
        var bi = Math.round(x / gap); bins[bi] = (bins[bi] || 0) + 1;
        disp.push([bi * gap, base - 4 - (bins[bi] - 1) * gap]);
      }
      dots = A.pts.concat(B.pts, disp);
      var g = '<g id="ddl">';
      var sx0 = (xs[4] + xs[5]) / 2;
      dots.forEach(function (p, k) {
        var hot = k < A.pts.length + B.pts.length;
        g += '<circle class="dot" r="' + r + '" cx="0" cy="0" fill="' + (hot ? '#ff6b47' : '#bdb4c8') + '" data-x="' + p[0].toFixed(1) + '" data-y="' + p[1].toFixed(1) + '" style="transform:translate(' + sx0.toFixed(1) + 'px,' + trY + 'px);opacity:0;transition-delay:' + (k * 4) + 'ms"/>';
      });
      var aLab = (small ? 'A' : c.T(U.groupA)) + ' · ' + o.ddl2[0].n, bLab = (small ? 'B' : c.T(U.groupB)) + ' · ' + o.ddl2[1].n, topA = base - 4 - Math.min(rows, o.ddl2[0].n) * gap;
      g += '<g id="ddlL" class="lbl" style="opacity:0">' +
        '<text x="' + (xs[1] - A.cols * gap - 8).toFixed(1) + '" y="' + (topA + 8).toFixed(1) + '" text-anchor="end" style="fill:#ff9a80">' + c.esc(aLab) + '</text>' +
        '<text x="' + (xs[1] + B.cols * gap + 8).toFixed(1) + '" y="' + (topA + 8).toFixed(1) + '" style="fill:#ff9a80">' + c.esc(bLab) + '</text>' +
        '<text x="' + (W - 4) + '" y="' + (aTop + 2) + '" text-anchor="end">' + o.ddl2[2].n + ' ' + c.esc(c.T(U.dispersed)) + '</text></g>';
      g += '</g>';
      h += g;
      svg.innerHTML = h;
      geo = { trY: trY, sx0: sx0 };
      apply(corState.s, true);
    }
    function apply(s, instant) {
      corState.s = s;
      svg.setAttribute('data-s', s);
      var show = function (id, v) { var el = $('#' + id, svg); if (el) el.style.opacity = v; };
      show('b56r', s === 1 ? 1 : 0);
      show('b56c', s >= 2 ? (s === 4 ? .55 : 1) : 0);
      show('b23', s === 4 ? 1 : 0);
      show('hob', s === 4 ? 1 : 0);
      show('ddlL', s === 3 ? 1 : 0);
      show('ann1', s === 1 ? 1 : 0);
      show('ann2', s === 2 ? 1 : 0);
      $$('.mast', svg).forEach(function (m) { var i = +m.dataset.i; m.style.opacity = (s === 4 && (i === 1 || i === 2)) || (s <= 2 && (i === 4 || i === 5)) ? 1 : s === 3 ? .7 : .55; });
      $$('#ddl .dot', svg).forEach(function (d) {
        if (instant) d.style.transitionDuration = '0s';
        if (s >= 3) { d.style.transform = 'translate(' + d.dataset.x + 'px,' + d.dataset.y + 'px)'; d.style.opacity = s === 3 ? 1 : .05; }
        else if (geo) { d.style.transform = 'translate(' + geo.sx0.toFixed(1) + 'px,' + geo.trY + 'px)'; d.style.opacity = 0; }
        if (instant) { d.getBoundingClientRect(); d.style.transitionDuration = ''; }
      });
      var ft = $('#corFt'); if (ft) ft.textContent = c.T([U.s1, U.s2, U.s3, U.s4][s - 1]) + (s >= 3 ? ' ' + c.T(U.schematic) : '');
      $$('.stage .steps i').forEach(function (x, i) { x.classList.toggle('on', i < s); });
    }
    corState.apply = apply;
    sized(box, c, draw);
    // acts
    var acts = $$('.act');
    var seen3 = false;
    if ('IntersectionObserver' in window) {
      var mobile = window.innerWidth < 920;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var n = +e.target.dataset.act;
          acts.forEach(function (a) { a.classList.toggle('on', a === e.target); });
          e.target.classList.add('seen');
          apply(n, false);
          if (n === 3 && !seen3) { seen3 = true; var b = $('.flip .b'); if (b && window.EMK && c.MO) window.EMK.countTo(b); }
        });
      }, { rootMargin: mobile ? '-58% 0px -36% 0px' : '-48% 0px -48% 0px' });
      acts.forEach(function (a) { io.observe(a); });
      c.obs.push(io);
    }
  };

  /* ================= LTE comparator ================= */
  V.lte = function (c) {
    var vis = $('#lteVis'); if (!vis) return;
    var tabs = $$('[role=tab]', vis), cur = 0;
    function sel(i, focus) {
      if (i === cur) return; cur = i;
      var tb = c.LTE_TABS[i];
      tabs.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      if (focus) tabs[i].focus();
      $('#ltePanel').setAttribute('aria-labelledby', 'lt-' + tb.id);
      $$('figure', vis).forEach(function (f) {
        var z = f.dataset.z, d = tb[z], map = $('.map', f);
        var old = $$('img', map);
        var img = document.createElement('img');
        img.src = d.src; img.alt = c.T(tb.label) + ' · ' + c.T(z === 'a' ? c.U.zoneA : c.U.zoneB); img.className = 'new' + (c.MO ? ' enter' : ''); img.decoding = 'async';
        old.forEach(function (o) { o.classList.remove('new'); o.classList.add('old'); });
        map.insertBefore(img, $('.scan', map));
        var go = function () {
          requestAnimationFrame(function () { img.classList.remove('enter'); });
          var sc = $('.scan', map); sc.classList.remove('go'); void sc.offsetWidth; if (c.MO) sc.classList.add('go');
          setTimeout(function () { old.forEach(function (o) { o.remove(); }); }, c.MO ? 1050 : 0);
        };
        if (img.complete) go(); else { img.onload = go; img.onerror = go; }
        var cap = $('figcaption', f);
        cap.innerHTML = (d.stat ? '<b data-count="' + c.esc(d.stat) + '">' + c.esc(c.num(d.stat)) + '</b>' : '') + '<span>' + c.t(d.note) + '</span>';
        var b = $('b', cap); if (b && window.EMK && c.MO) window.EMK.countTo(b);
        if (c.MO && cap.animate) cap.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.2,.75,.15,1)' });
      });
      var v = $('#lteVerdict'); v.textContent = c.T(tb.verdict);
      if (c.MO && v.animate) v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    }
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { sel(i); });
      b.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); sel((cur + 1) % tabs.length, true); } if (e.key === 'ArrowLeft') { e.preventDefault(); sel((cur + tabs.length - 1) % tabs.length, true); } });
    });
  };

  /* decorative hex site grid behind the LTE case (the zone B hexagonal grid) */
  V.hexes = function (c) {
    var svg = $('#hexes'); if (!svg) return;
    sized(svg, c, function (W, H) {
      var R = 34, h = '', w = Math.sqrt(3) * R, n = 0;
      for (var y = -R; y < H + R; y += 1.5 * R) {
        var row = Math.round((y + R) / (1.5 * R));
        for (var x = (row % 2 ? w / 2 : 0); x < W + w; x += w) {
          var d = '';
          for (var k = 0; k < 6; k++) { var a = (60 * k - 30) * DEG; d += (k ? 'L' : 'M') + (x + R * Math.cos(a)).toFixed(1) + ' ' + (y + R * Math.sin(a)).toFixed(1); }
          var fade = clamp((x / W) * 1.4 - .2, 0, 1);
          h += '<path d="' + d + 'Z" fill="none" stroke="rgba(21,146,163,' + (.05 + .16 * fade).toFixed(3) + ')" stroke-width="1"/>';
          if ((n++ % 3) === 0 && fade > .4) h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2" fill="rgba(21,146,163,' + (.5 * fade).toFixed(2) + ')"/>';
        }
      }
      svg.innerHTML = h;
    });
  };

  /* ================= Simulink-style oscilloscope ================= */
  var sc = { mod: 'AM', m: .5, snr: 10, vis: false, raf: 0, err: 0, tot: 0, lastBit: -1, t0: performance.now() };
  function hash(k) { k = (k ^ 61) ^ (k >>> 16); k = k + (k << 3); k = k ^ (k >>> 4); k = Math.imul(k, 0x27d4eb2d); k = k ^ (k >>> 15); return k >>> 0; }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  V.scope = function (c) {
    var cv = $('#scopeCv'); if (!cv) return;
    sc.c = c; sc.cv = cv; sc.ctx = cv.getContext('2d');
    function resetBer() { sc.err = 0; sc.tot = 0; sc.lastBit = -1; }
    $$('#scMod button').forEach(function (b) { b.addEventListener('click', function () { sc.mod = b.dataset.m; $$('#scMod button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); $('#scMwrap').style.display = sc.mod === 'AM' ? '' : 'none'; resetBer(); paint(); }); });
    $$('#scIdx button').forEach(function (b) { b.addEventListener('click', function () { sc.m = +b.dataset.v; $$('#scIdx button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); paint(); }); });
    var snr = $('#scSnr');
    function snrUi() { sc.snr = +snr.value; $('#scSnrO').textContent = c.num(String(sc.snr)) + ' dB'; snr.style.setProperty('--p', ((sc.snr + 20) / 50 * 100) + '%'); }
    snr.min = -20; snr.max = 30; snr.value = sc.snr;
    snr.addEventListener('input', function () { snrUi(); resetBer(); paint(); });
    snrUi();
    $('#scMwrap').style.display = sc.mod === 'AM' ? '' : 'none';
    $$('#scMod button').forEach(function (x) { x.setAttribute('aria-selected', String(x.dataset.m === sc.mod)); });
    $$('#scIdx button').forEach(function (x) { x.setAttribute('aria-selected', String(+x.dataset.v === sc.m)); });
    sized(cv.parentElement, c, function () { paint(); });
    onView(cv, c, function (v) { sc.vis = v; if (v && c.MO) loopScope(); });
  };
  function loopScope() {
    cancelAnimationFrame(sc.raf);
    var last = 0;
    (function step(now) {
      if (!sc.vis || !sc.cv || !sc.cv.isConnected) return;
      if (now - last > 33) { last = now; paint(now); }
      sc.raf = requestAnimationFrame(step);
    })(performance.now());
  }
  function paint(now) {
    var c = sc.c, cv = sc.cv; if (!cv || !cv.isConnected) return;
    var W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var g = sc.ctx; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var T = ((now || performance.now()) - sc.t0) / 1000;
    var bands = 4, bh = H / bands, cols = ['#ffd3a1', '#45c9d9', '#9a90a6', '#8ea6ff'];
    // graticule
    g.strokeStyle = 'rgba(69,201,217,.08)'; g.lineWidth = 1;
    for (var i = 1; i < 10; i++) { g.beginPath(); g.moveTo(Math.round(W * i / 10) + .5, 0); g.lineTo(Math.round(W * i / 10) + .5, H); g.stroke(); }
    for (var b = 0; b < bands; b++) {
      g.strokeStyle = 'rgba(232,222,246,.14)'; g.beginPath(); g.moveTo(0, Math.round(b * bh) + .5); g.lineTo(W, Math.round(b * bh) + .5); g.stroke();
      g.strokeStyle = 'rgba(69,201,217,.07)'; g.beginPath(); g.moveTo(0, Math.round(b * bh + bh / 2) + .5); g.lineTo(W, Math.round(b * bh + bh / 2) + .5); g.stroke();
    }
    var tr = [], noiseScale;
    var sig = sc.snr;
    if (sc.mod === 'AM') {
      var fs = 200000, fm = 1000, fc = 10000, win = .003, pre = .001, n = Math.round(win * fs), np = Math.round(pre * fs), m = sc.m;
      var off = c.MO ? T * .0008 : 0;
      var Ps = (1 + m * m / 2) / 2, sd = Math.sqrt(Ps / Math.pow(10, sig / 10));
      var w0 = 2 * Math.PI * 3000 / fs, al = Math.sin(w0) / (2 * Math.SQRT1_2), cw = Math.cos(w0);
      var b0 = (1 - cw) / 2, b1 = 1 - cw, b2 = b0, a0 = 1 + al, a1 = -2 * cw, a2 = 1 - al;
      b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
      var x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      var msg = [], s = [], r = [], dm = [];
      for (var k = -np; k < n; k++) {
        var t = off + k / fs;
        var mm = Math.cos(2 * Math.PI * fm * t), ss = (1 + m * mm) * Math.cos(2 * Math.PI * fc * t), rr = ss + sd * gauss();
        var x = Math.abs(rr), y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y;
        if (k >= 0) { msg.push(mm); s.push(ss); r.push(rr); dm.push(y); }
      }
      var mean = 2 / Math.PI;
      tr = [{ d: msg, sc: .8 }, { d: s, sc: 1 / (1 + m) * .85 }, { d: r, sc: 1 / (1 + m + 2.2 * sd) * .85 }, { d: dm.map(function (v) { return (v - mean) / (mean * Math.max(m, .25)); }), sc: .8, ref: msg }];
      var ber = $('#scBer'); if (ber) ber.textContent = 'fm = 1 kHz · fc = 10 kHz · m = ' + c.num(String(m)) + ' · LPF 3 kHz';
    } else {
      var fsd = 200000, Rb = 2000, spb = fsd / Rb, nb = 12, fc2 = 10000, f0 = 6000, f1 = 12000;
      var startBit = c.MO ? T * 1.6 : 0, kb0 = Math.floor(startBit), frac = startBit - kb0;
      var sd2 = Math.sqrt(.5 / Math.pow(10, sig / 10));
      var bitsA = [], s2 = [], r2 = [], dec = [], errs = [];
      for (var kb = kb0; kb <= kb0 + nb; kb++) {
        var bit = hash(kb + 7) & 1, z = 0, z0 = 0, z1 = 0;
        var ss2 = [], rr2 = [];
        for (var q = 0; q < spb; q++) {
          var t2 = (kb * spb + q) / fsd, cc = Math.cos(2 * Math.PI * fc2 * t2), v;
          if (sc.mod === 'OOK') v = bit * Math.SQRT2 * cc; else if (sc.mod === 'BPSK') v = (2 * bit - 1) * cc; else v = Math.cos(2 * Math.PI * (bit ? f1 : f0) * t2);
          var rv = v + sd2 * gauss();
          ss2.push(v); rr2.push(rv);
          z += rv * cc; z0 += rv * Math.cos(2 * Math.PI * f0 * t2); z1 += rv * Math.cos(2 * Math.PI * f1 * t2);
        }
        var bh2 = sc.mod === 'OOK' ? (z > Math.SQRT2 * spb / 4 ? 1 : 0) : sc.mod === 'BPSK' ? (z > 0 ? 1 : 0) : (z1 > z0 ? 1 : 0);
        for (var q2 = 0; q2 < spb; q2++) { bitsA.push(bit * 2 - 1); s2.push(ss2[q2]); r2.push(rr2[q2]); dec.push(bh2 * 2 - 1); }
        errs.push(bit !== bh2);
        if (kb > sc.lastBit) { sc.lastBit = kb; sc.tot++; if (bit !== bh2) sc.err++; }
      }
      var cut = Math.round(frac * spb), len = nb * spb;
      tr = [{ d: bitsA.slice(cut, cut + len), sc: .7 }, { d: s2.slice(cut, cut + len), sc: .62 }, { d: r2.slice(cut, cut + len), sc: 1 / (1.5 + 2.6 * sd2) * .85 }, { d: dec.slice(cut, cut + len), sc: .7, errs: errs, cut: cut, spb: spb }];
      var ber2 = $('#scBer'); if (ber2) ber2.textContent = c.T(c.U.errors) + ' : ' + sc.err + ' / ' + c.num(sc.tot.toLocaleString('en-US')) + ' ' + c.T(c.U.bits) + (sc.tot ? ' · ≈ ' + c.num((sc.err / sc.tot * 100).toFixed(sc.err / sc.tot < .01 ? 2 : 1)) + ' %' : '');
      if (c.lang === 'en' && ber2) ber2.textContent = ber2.textContent.replace(' : ', ': ').replace(' %', '%');
    }
    // error shading for digital
    var t4 = tr[3];
    if (t4.errs) {
      g.fillStyle = 'rgba(255,107,71,.22)';
      t4.errs.forEach(function (e, k) { if (!e) return; var xa = (k * t4.spb - t4.cut) / t4.d.length * W, xb = ((k + 1) * t4.spb - t4.cut) / t4.d.length * W; g.fillRect(Math.max(0, xa), 3 * bh + 2, Math.min(W, xb) - Math.max(0, xa), bh - 4); });
    }
    tr.forEach(function (tt, bi) {
      var mid = bi * bh + bh / 2, amp = bh / 2 * tt.sc, d = tt.d, N = d.length;
      if (tt.ref) { g.strokeStyle = 'rgba(255,211,161,.28)'; g.setLineDash([3, 4]); g.beginPath(); for (var k = 0; k < N; k += 2) { var xx = k / (N - 1) * W, yy = mid - tt.ref[k] * amp; if (k) g.lineTo(xx, yy); else g.moveTo(xx, yy); } g.stroke(); g.setLineDash([]); }
      g.strokeStyle = cols[bi]; g.lineWidth = bi === 2 ? 1 : 1.5; g.globalAlpha = bi === 2 ? .85 : 1;
      g.beginPath();
      var step = Math.max(1, Math.floor(N / (W * 2)));
      for (var k2 = 0; k2 < N; k2 += step) { var x3 = k2 / (N - 1) * W, y3 = mid - clamp(d[k2], -1.25 / tt.sc, 1.25 / tt.sc) * amp; if (k2) g.lineTo(x3, y3); else g.moveTo(x3, y3); }
      g.stroke(); g.globalAlpha = 1;
      g.font = '12px "IBM Plex Mono", monospace'; g.fillStyle = 'rgba(20,16,23,.85)';
      var lab = c.T(c.U.traces[bi]); g.fillRect(6, bi * bh + 6, g.measureText(lab).width + 10, 18);
      g.fillStyle = cols[bi]; g.fillText(lab, 11, bi * bh + 19);
    });
  }

  /* ================= Massive MIMO array ================= */
  V.mimo = function (c) {
    var vis = $('#mimoVis'), svg = $('#mimoSvg'); if (!vis) return;
    var cfg = [[2, 4], [8, 8], [8, 16], [16, 16]];
    var users = [-38, -27, -16, -5, 6, 17, 28, 39];
    function draw(i) {
      var nx = cfg[i][0], ny = cfg[i][1];
      var px = 40, py = 40, pw = 110, ph = 300, h = '', fs = Math.min(20, 13 * Math.max(1, 440 / (svg.clientWidth || 520))).toFixed(1);
      h += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" fill="#2a2131" stroke="rgba(232,222,246,.3)"/>';
      var gx = pw / nx, gy = ph / ny, r = Math.max(1.6, Math.min(gx, gy) * .3), k = 0;
      for (var a = 0; a < nx; a++) for (var b = 0; b < ny; b++) {
        h += '<rect x="' + (px + gx * (a + .5) - r).toFixed(1) + '" y="' + (py + gy * (b + .5) - r).toFixed(1) + '" width="' + (2 * r).toFixed(1) + '" height="' + (2 * r).toFixed(1) + '" fill="#f6c47c" class="el" style="transform-box:fill-box;transform-origin:center;' + (c.MO ? 'animation:elIn .5s cubic-bezier(.2,.75,.15,1) both;animation-delay:' + (k * (1.6 / (nx * ny))).toFixed(3) + 's' : '') + '"/>';
        k++;
      }
      var ox = px + pw + 6, oy = py + ph / 2, R = 268, hw = 51 / nx;
      users.forEach(function (u, j) {
        var a1 = (u - hw) * DEG, a2 = (u + hw) * DEG, um = u * DEG;
        var ux = ox + Math.cos(um) * R * .98, uy = oy + Math.sin(um) * R * .98;
        h += '<path d="M' + ox + ' ' + oy + ' L' + (ox + Math.cos(a1) * R).toFixed(1) + ' ' + (oy + Math.sin(a1) * R).toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + (ox + Math.cos(a2) * R).toFixed(1) + ' ' + (oy + Math.sin(a2) * R).toFixed(1) + 'Z" fill="rgba(246,196,124,.11)" stroke="rgba(246,196,124,.3)" style="' + (c.MO ? 'animation:fadeIn .8s ease both;animation-delay:' + (.6 + j * .05) + 's;opacity:0' : '') + '"/>';
        h += '<circle cx="' + ux.toFixed(1) + '" cy="' + uy.toFixed(1) + '" r="6" fill="#1f1824" stroke="#45c9d9" stroke-width="1.6"/>';
      });
      h += '<text x="' + (px + pw / 2) + '" y="' + (py + ph + 26) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="' + fs + '" fill="#bdb4c8">' + (i === 0 ? '8×8 · N = 8' : 'N = ' + nx * ny) + '</text>';
      h += '<text x="512" y="' + fs + '" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="' + fs + '" fill="#45c9d9">' + c.esc(c.T(c.U.users)) + '</text>';
      svg.innerHTML = '<style>@keyframes elIn{from{transform:scale(0)}to{transform:none}}@keyframes fadeIn{to{opacity:1}}</style>' + h;
    }
    var tabs = $$('#mimoTabs button');
    function sel(i) {
      tabs.forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); });
      $$('.se .row', vis).forEach(function (r, k) { r.classList.toggle('on', k === i); });
      draw(i);
    }
    tabs.forEach(function (b, i) { b.addEventListener('click', function () { sel(i); }); });
    var started = false;
    onView(vis, c, function (v) { if (v && !started) { started = true; sel(1); } }, { threshold: .25 });
    draw(1);
  };

  /* ================= Weather station data flow ================= */
  var WX = {
    dht: [['DHT22', 'DHT22'], ['Température et humidité. Branché sur une entrée numérique de l’ESP32.', 'Temperature and humidity. Wired to a digital input of the ESP32.'], ['numérique', 'digital']],
    bmp: [['BMP180', 'BMP180'], ['Pression atmosphérique. Sur le bus I2C (SDA/SCL), partagé avec l’écran LCD.', 'Air pressure. On the I2C bus (SDA/SCL), shared with the LCD screen.'], ['I2C', 'I2C']],
    ane: [['Anémomètre', 'Anemometer'], ['Vitesse du vent. Entrée dédiée avec résistance de tirage et compteur d’interruption ; facteur de conversion à étalonner.', 'Wind speed. Dedicated input with pull-up resistor and interrupt counter; conversion factor to calibrate.'], ['interruption', 'interrupt']],
    van: [['Girouette', 'Wind vane'], ['Direction du vent. Sortie en pont diviseur, caractérisée position par position sur 8 directions.', 'Wind direction. Voltage-divider output, characterised position by position over 8 directions.'], ['pont diviseur', 'divider']],
    rain: [['Pluviomètre', 'Rain gauge'], ['Pluviométrie. Entrée dédiée et compteur d’interruption ; volume par basculement à étalonner.', 'Rainfall. Dedicated input and interrupt counter; volume per tip to calibrate.'], ['interruption', 'interrupt']],
    esp: [['ESP32', 'ESP32'], ['Microcontrôleur avec Wi-Fi : lit les cinq capteurs, traite les mesures et les transmet. Programme écrit avec les bibliothèques des capteurs, validé sous Proteus.', 'Microcontroller with Wi-Fi: reads the five sensors, processes the measurements and sends them. Program written with the sensor libraries, validated in Proteus.']],
    lcd: [['Écran LCD I2C', 'I2C LCD screen'], ['Affichage local, sur le même bus I2C que le BMP180.', 'Local display, on the same I2C bus as the BMP180.']],
    plat: [['Plateforme de visualisation', 'Visualisation platform'], ['Les mesures partent en Wi-Fi avec MQTT vers une plateforme de visualisation ou un serveur cloud.', 'Measurements leave over Wi-Fi with MQTT for a visualisation platform or a cloud server.']]
  };
  V.weather = function (c) {
    var fig = $('#wxFig'), svg = $('#wxSvg'); if (!fig) return;
    var L = c.lang === 'fr' ? 0 : 1;
    function lab(k, i) { return WX[k][i][L]; }
    var info = $('#wxInfo'), sel = null;
    function show(k) {
      sel = k;
      $$('.node', svg).forEach(function (n) { n.classList.toggle('on', n.dataset.k === k); });
      info.innerHTML = '<b>' + c.esc(lab(k, 0)) + '</b><p>' + c.esc(lab(k, 1)) + '</p>';
      if (c.MO && info.animate) info.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 350 });
    }
    function nodeText(n, txt, big) {
      var fs = big ? 15 : 13, cx = (n.x + n.w / 2).toFixed(1), cy = n.y + n.h / 2;
      var st = ' text-anchor="middle" style="font-size:' + fs + 'px;font-family:' + (big ? 'Archivo, sans-serif;font-weight:700' : 'IBM Plex Mono, monospace') + '"';
      if (big || txt.length * fs * .6 <= n.w - 14 || txt.indexOf(' ') < 0) return '<text x="' + cx + '" y="' + (cy + 4.5).toFixed(1) + '"' + st + '>' + c.esc(txt) + '</text>';
      var mid = txt.length / 2, cut = -1;
      for (var i = 0; i < txt.length; i++) if (txt[i] === ' ' && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i;
      return '<text x="' + cx + '" y="' + (cy - 3).toFixed(1) + '"' + st + '><tspan x="' + cx + '">' + c.esc(txt.slice(0, cut)) + '</tspan><tspan x="' + cx + '" dy="16">' + c.esc(txt.slice(cut + 1)) + '</tspan></text>';
    }
    function draw(W, H) {
      if (!W || !H) return;
      var vert = W < 560, nodes = {}, h = '', edges = [];
      var sens = ['dht', 'bmp', 'ane', 'van', 'rain'];
      if (!vert) {
        var sw = Math.min(170, W * .22), sh = 40, gap = (H - 40 - sh * 5) / 4;
        sens.forEach(function (k, i) { nodes[k] = { x: 20, y: 20 + i * (sh + gap), w: sw, h: sh }; });
        nodes.esp = { x: W * .47 - 70, y: H / 2 - 52, w: 140, h: 64 };
        nodes.lcd = { x: W * .47 - 70, y: H / 2 + 46, w: 140, h: 40 };
        nodes.plat = { x: W - 20 - Math.min(190, W * .24), y: H / 2 - 52, w: Math.min(190, W * .24), h: 64 };
        sens.forEach(function (k) { var a = nodes[k], b = nodes.esp; edges.push({ k: k, d: 'M' + (a.x + a.w) + ' ' + (a.y + a.h / 2) + ' C' + (a.x + a.w + 90) + ' ' + (a.y + a.h / 2) + ' ' + (b.x - 90) + ' ' + (b.y + b.h / 2) + ' ' + b.x + ' ' + (b.y + b.h / 2), lx: a.x + a.w + 8, ly: a.y + a.h / 2 - 7 }); });
        edges.push({ k: 'lcd', d: 'M' + (nodes.esp.x + 70) + ' ' + (nodes.esp.y + 64) + ' V' + nodes.lcd.y, lx: nodes.esp.x + 78, ly: nodes.esp.y + 84, l: 'I2C' });
        edges.push({ k: 'plat', d: 'M' + (nodes.esp.x + 140) + ' ' + (nodes.esp.y + 32) + ' H' + nodes.plat.x, lx: (nodes.esp.x + 140 + nodes.plat.x) / 2, ly: nodes.esp.y + 22, l: 'Wi-Fi · MQTT', mid: true });
      } else {
        var cw = (W - 50) / 2, sh2 = 36;
        sens.forEach(function (k, i) { nodes[k] = { x: 16 + (i % 2) * (cw + 18), y: 14 + Math.floor(i / 2) * (sh2 + 12), w: cw, h: sh2 }; });
        var ey = 14 + 3 * (sh2 + 12) + 40;
        nodes.esp = { x: W / 2 - 70, y: ey, w: 140, h: 56 };
        nodes.lcd = { x: 16, y: ey + 110, w: cw, h: 52 };
        nodes.plat = { x: W - 16 - cw, y: ey + 110, w: cw, h: 52 };
        sens.forEach(function (k) { var a = nodes[k], b = nodes.esp; edges.push({ k: k, d: 'M' + (a.x + a.w / 2) + ' ' + (a.y + a.h) + ' C' + (a.x + a.w / 2) + ' ' + (b.y - 20) + ' ' + (b.x + b.w / 2) + ' ' + (b.y - 30) + ' ' + (b.x + b.w / 2) + ' ' + b.y }); });
        edges.push({ k: 'lcd', d: 'M' + (W / 2 - 30) + ' ' + (ey + 56) + ' C' + (W / 2 - 30) + ' ' + (ey + 90) + ' ' + (nodes.lcd.x + cw / 2) + ' ' + (ey + 80) + ' ' + (nodes.lcd.x + cw / 2) + ' ' + nodes.lcd.y });
        edges.push({ k: 'plat', d: 'M' + (W / 2 + 30) + ' ' + (ey + 56) + ' C' + (W / 2 + 30) + ' ' + (ey + 90) + ' ' + (nodes.plat.x + cw / 2) + ' ' + (ey + 80) + ' ' + (nodes.plat.x + cw / 2) + ' ' + nodes.plat.y, lx: W / 2, ly: ey + 96, l: 'Wi-Fi · MQTT', mid: true });
      }
      edges.forEach(function (e, i) {
        h += '<path id="wxe' + i + '" d="' + e.d + '" fill="none" stroke="rgba(232,222,246,.28)" stroke-width="1.2"/>';
        if (c.MO) h += '<circle r="3.2" fill="var(--acc)"><animateMotion dur="' + (e.k === 'plat' ? 1.6 : 2.4) + 's" repeatCount="indefinite" begin="' + (i * .35).toFixed(2) + 's"><mpath href="#wxe' + i + '"/></animateMotion></circle>';
      });
      edges.forEach(function (e) {
        var l = e.l || (WX[e.k] && WX[e.k][2] ? lab(e.k, 2) : '');
        if (l && e.lx != null) h += '<text x="' + e.lx.toFixed(1) + '" y="' + e.ly.toFixed(1) + '"' + (e.mid ? ' text-anchor="middle"' : '') + ' style="fill:#ffd3a1;font-size:12px">' + c.esc(l) + '</text>';
      });
      Object.keys(nodes).forEach(function (k) {
        var n = nodes[k], big = k === 'esp';
        h += '<g class="node" data-k="' + k + '" tabindex="0" role="button" aria-label="' + c.esc(lab(k, 0)) + '"><rect x="' + n.x.toFixed(1) + '" y="' + n.y.toFixed(1) + '" width="' + n.w.toFixed(1) + '" height="' + n.h + '" fill="' + (big ? 'rgba(238,160,98,.14)' : '#1f1824') + '" stroke="' + (big ? '#eea062' : 'rgba(232,222,246,.35)') + '"/>' +
          nodeText(n, lab(k, 0), big) + '</g>';
      });
      svg.innerHTML = h;
      $$('.node', svg).forEach(function (n) {
        n.addEventListener('click', function () { show(n.dataset.k); });
        n.addEventListener('pointerenter', function () { if (c.FINE) show(n.dataset.k); });
        n.addEventListener('focus', function () { show(n.dataset.k); });
        n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(n.dataset.k); } });
      });
      if (sel) $$('.node', svg).forEach(function (n) { n.classList.toggle('on', n.dataset.k === sel); });
    }
    sized(fig, c, function (W, H) {
      var need = W < 560 ? 14 + 3 * 48 + 40 + 110 + 64 : 0;
      if (need && Math.abs(fig.clientHeight - need) > 2) { fig.style.minHeight = need + 'px'; }
      draw(fig.clientWidth, fig.clientHeight);
    });
    show('esp');
  };

  /* ================= Optical chain ================= */
  V.fibre = function (c) {
    var vis = $('#fibVis'), fig = $('#fibFig'), svg = $('#fibSvg'); if (!vis) return;
    var cur = 0;
    function draw(W, H) {
      if (!W || !H) return;
      var small = W < 560, bw = small ? 64 : 120, x0 = 16 + bw + 10, x1 = W - 16 - bw - 10, my = H / 2 + 4, cl = small ? 44 : 54, co = small ? 22 : 30, h = '';
      var fr = c.lang === 'fr';
      h += '<defs><linearGradient id="fgl" x1="0" x2="1"><stop offset="0" stop-color="#ffd3a1"/><stop offset="1" stop-color="#45c9d9"/></linearGradient></defs>';
      h += '<g data-g="4"><rect x="' + x0 + '" y="' + (my - cl) + '" width="' + (x1 - x0) + '" height="' + 2 * cl + '" rx="' + cl + '" fill="rgba(232,222,246,.05)" stroke="rgba(232,222,246,.25)"/>' +
        '<rect x="' + x0 + '" y="' + (my - co) + '" width="' + (x1 - x0) + '" height="' + 2 * co + '" fill="rgba(255,211,161,.08)" stroke="rgba(255,211,161,.35)"/></g>';
      // rays: zig-zag between core boundaries (total internal reflection)
      [[small ? 90 : 150, 0], [small ? 60 : 104, .33], [small ? 44 : 76, .66]].forEach(function (rr, i) {
        var seg = rr[0], d = 'M' + x0 + ' ' + my, up = true, x = x0 + seg / 2 * (1 + rr[1]);
        d += ' L' + x.toFixed(1) + ' ' + (my - co + 1);
        while (x < x1) { x += seg; up = !up; d += ' L' + Math.min(x, x1).toFixed(1) + ' ' + (up ? my - co + 1 : my + co - 1); }
        h += '<path d="' + d + '" fill="none" stroke="url(#fgl)" stroke-width="1.3" opacity=".9" pathLength="1000" style="stroke-dasharray:' + (c.MO ? '70 930' : 'none') + ';' + (c.MO ? 'animation:ray ' + (2.4 + i * .5) + 's linear infinite;animation-delay:' + (-i * .7) + 's' : '') + '"/>';
        h += '<path d="' + d + '" fill="none" stroke="rgba(255,211,161,.16)" stroke-width="1"/>';
      });
      // emitter + detector
      h += '<g data-g="2"><rect x="16" y="' + (my - 34) + '" width="' + bw + '" height="68" fill="#1f1824" stroke="rgba(232,222,246,.4)"/><text x="' + (16 + bw / 2) + '" y="' + (my - 4) + '" text-anchor="middle" style="font-size:15px;font-family:Archivo,sans-serif;font-weight:700;fill:#f3eef6">E/O</text><text x="' + (16 + bw / 2) + '" y="' + (my + 16) + '" text-anchor="middle" style="font-size:12px">' + (small ? 'LED' : 'LED · laser') + '</text></g>';
      h += '<g data-g="3"><rect x="' + (W - 16 - bw) + '" y="' + (my - 34) + '" width="' + bw + '" height="68" fill="#1f1824" stroke="rgba(232,222,246,.4)"/><text x="' + (W - 16 - bw / 2) + '" y="' + (my - 4) + '" text-anchor="middle" style="font-size:15px;font-family:Archivo,sans-serif;font-weight:700;fill:#f3eef6">O/E</text><text x="' + (W - 16 - bw / 2) + '" y="' + (my + 16) + '" text-anchor="middle" style="font-size:12px">' + (small ? 'PIN' : 'PIN · APD') + '</text></g>';
      h += '<text x="' + ((x0 + x1) / 2) + '" y="' + (my - cl - 12) + '" text-anchor="middle" style="font-size:12.5px">' + (fr ? 'gaine' : 'cladding') + ' · ' + (fr ? 'cœur' : 'core') + '</text>';
      h += '<g data-g="0"><text x="' + ((x0 + x1) / 2) + '" y="' + (my + cl + 24) + '" text-anchor="middle" style="font-size:12.5px;fill:#ffd3a1">' + (fr ? 'photon ↔ semi-conducteur' : 'photon ↔ semiconductor') + '</text></g>';
      svg.innerHTML = '<style>@keyframes ray{from{stroke-dashoffset:1000}to{stroke-dashoffset:0}}#fibSvg text{font-family:"IBM Plex Mono",monospace;fill:#bdb4c8}#fibSvg g{transition:opacity .5s}</style>' + h;
      hl(cur);
    }
    function hl(i) {
      var map = { 0: [0, 2, 3, 4], 1: [0, 2, 3, 4], 2: [2], 3: [3], 4: [4] };
      $$('g[data-g]', svg).forEach(function (g) { var k = +g.dataset.g; g.style.opacity = map[i].indexOf(k) > -1 ? 1 : .32; });
      var lab = $('g[data-g="0"]', svg); if (lab) lab.style.opacity = i <= 1 ? 1 : 0;
    }
    var btns = $$('.chaps button', vis);
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        cur = i; btns.forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        var d = $('#fibDesc'); d.textContent = b.dataset.d; if (c.MO && d.animate) d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
        hl(i);
      });
    });
    sized(fig, c, draw);
  };

  /* ================= Education timeline + curriculum ================= */
  var edu = { tl: null, mo: true };
  V.edu = function (c) {
    var tl = $('#tl'); if (!tl) return;
    edu.tl = tl; edu.mo = c.MO;
    var cur = c.D.curriculum, pane = $('#currPane');
    function sel(i) {
      var x = cur[i];
      $$('.curr [role=tab]').forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); });
      var stt = x.state || 'now', n = x.courses.length;
      var mark = { done: '✓', now: '●', next: '→' }[stt];
      var cnt = n ? n + ' modules' + (stt === 'done' ? c.T(c.F(' · tous validés', ' · all validated')) : stt === 'now' ? c.T(c.F(' · ce semestre', ' · this semester')) : '') : '';
      pane.innerHTML = '<div class="cp-hd"><span class="cp-y">' + c.esc(x.id) + ' · ' + c.esc(x.year) + '</span>' + (cnt ? '<span class="cp-n">' + c.esc(cnt) + '</span>' : '') + '</div>' +
        '<p class="cp-badge ' + stt + '"><i aria-hidden="true">' + mark + '</i>' + (x.status ? c.t(x.status) : c.t(c.D.ui.education.inProgress)) + '</p>' +
        (n ? '<ol class="cp-mods">' + x.courses.map(function (m, k) { return '<li style="--i:' + k + '"><em>' + (k < 9 ? '0' : '') + (k + 1) + '</em><span>' + c.t(m) + '</span><i class="ck ' + stt + '" aria-hidden="true">' + mark + '</i></li>'; }).join('') + '</ol>' : '') +
        (x.note ? '<div class="cp-pfe"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V4.5h6V7M3 12.5h18"/></svg><p>' + c.t(x.note) + '</p><a href="#contact">' + c.T(c.F('Me contacter', 'Get in touch')) + ' <span aria-hidden="true">→</span></a></div>' : '');
    }
    $$('.curr [role=tab]').forEach(function (b, i) { b.addEventListener('click', function () { sel(i); }); });
    var def = 0; cur.forEach(function (x, i) { if (x.courses.length) def = i; });
    sel(def);
    eduScroll();
  };
  function eduScroll() {
    var tl = edu.tl; if (!tl || !tl.isConnected) return;
    var r = tl.getBoundingClientRect(), vh = window.innerHeight;
    var p = edu.mo ? clamp((vh * .72 - r.top) / r.height, 0, 1) : 1;
    tl.querySelector('.prog').style.setProperty('--p', p.toFixed(3));
    $$('li', tl).forEach(function (li) { li.classList.toggle('lit', (li.offsetTop + 10) / r.height <= p + .001); });
  }
  window.addEventListener('scroll', function () { requestAnimationFrame(eduScroll); }, { passive: true });

  /* ================= Skills: capability map =================
     Left: the seven domains, each with one dot per skill (filled = practised, ring = studied, dashed = learning).
     Right: where each skill was used. Lines carry packets from the selected domain to its evidence.
     Plays through the domains by itself until the visitor points at one. */
  V.skills = function (c) {
    var D = c.D, U = c.U, panel = $('#skPanel'); if (!panel) return;
    var LV = ['practice', 'academic', 'learning'];
    var lvlRank = { practice: 3, academic: 2, learning: 1 };
    var COL = { practice: '#eea062', academic: '#45c9d9', learning: '#a99fb5' };
    var evs = [], evIdx = {};
    function evKey(it) { if (it.where) return c.T(it.where); if (it.level === 'academic') return c.T(U.courses); if (it.level === 'learning') return c.T(U.learning); return null; }
    D.skillGroups.forEach(function (g) { g.items.forEach(function (it) { var k = evKey(it); if (k && !(k in evIdx)) { evIdx[k] = evs.length; evs.push(k); } }); });
    var order = [c.T(U.courses), c.T(U.learning)];
    evs.sort(function (a, b) { return (order.indexOf(a) > -1 ? 1 : 0) - (order.indexOf(b) > -1 ? 1 : 0); });
    evs.forEach(function (k, i) { evIdx[k] = i; });
    var evCount = evs.map(function () { return 0; });
    var edges = {};
    D.skillGroups.forEach(function (g, gi) { g.items.forEach(function (it) { var k = evKey(it); if (!k) return; evCount[evIdx[k]]++; var id = gi + ':' + evIdx[k]; if (!edges[id]) edges[id] = { g: gi, e: evIdx[k], n: 0, lv: it.level, lvs: {} }; edges[id].n++; edges[id].lvs[it.level] = 1; if (lvlRank[it.level] > lvlRank[edges[id].lv]) edges[id].lv = it.level; }); });
    function sorted(items) { return items.slice().sort(function (a, b) { return lvlRank[b.level] - lvlRank[a.level]; }); }

    /* the one-line summary a recruiter reads first */
    var sumEl = $('#skSum');
    if (sumEl) {
      var tot = { practice: 0, academic: 0, learning: 0 }, all = 0;
      D.skillGroups.forEach(function (g) { g.items.forEach(function (it) { tot[it.level]++; all++; }); });
      var SUM = c.lang === 'fr' ? { practice: 'pratiquées en stage ou en projet', academic: 'étudiées en cours', learning: 'en apprentissage' } : { practice: 'practised in an internship or project', academic: 'studied in courses', learning: 'being learned' };
      sumEl.innerHTML = '<span class="sk-all"><b>' + all + '</b>' + c.esc(c.lang === 'fr' ? 'compétences' : 'skills') + '</span>' +
        LV.map(function (k) { return '<span class="sk-n"><i class="lv ' + k + '"></i><b>' + tot[k] + '</b>' + c.esc(SUM[k]) + '</span>'; }).join('') +
        '<span class="sk-hint">' + c.esc(c.lang === 'fr' ? 'Survolez un domaine ou un projet pour voir le lien.' : 'Point at a domain or a project to see the link.') + '</span>';
    }

    var netEl = $('#skNet'), state = { mode: 'hub', id: 0, filter: 'all', auto: c.MO && !!(netEl && netEl.offsetParent), vis: false };
    function render() {
      var f = state.filter, items = [], title = '', kicker = '';
      if (state.mode === 'hub') {
        var g = D.skillGroups[state.id]; title = c.T(g.title); kicker = c.T(U.domains);
        items = sorted(g.items).map(function (it) { return { it: it, sub: it.where ? c.T(it.where) : '' }; });
      } else {
        title = evs[state.id]; kicker = c.T(U.sources);
        D.skillGroups.forEach(function (g) { g.items.forEach(function (it) { if (evIdx[evKey(it)] === state.id) items.push({ it: it, sub: c.T(g.title) }); }); });
        items.sort(function (a, b) { return lvlRank[b.it.level] - lvlRank[a.it.level]; });
      }
      var html = '<p class="anno sk-k">' + c.esc(kicker) + (state.auto ? '<span class="sk-auto">' + c.esc(c.lang === 'fr' ? 'lecture auto' : 'auto play') + '</span>' : '') + '</p><h3>' + c.esc(title) + '</h3>';
      LV.forEach(function (k) {
        var grp = items.filter(function (x) { return x.it.level === k; }); if (!grp.length) return;
        var off = f !== 'all' && f !== k;
        html += '<div class="sk-grp' + (off ? ' off' : '') + '"><p class="sk-gh"><i class="lv ' + k + '"></i>' + c.t(D.levelLabel[k]) + '<b>' + grp.length + '</b></p><ul>' +
          grp.map(function (x) { return '<li><span>' + c.esc(c.T(x.it.name)) + '</span>' + (x.sub ? '<small>' + c.esc(x.sub) + '</small>' : '') + '</li>'; }).join('') + '</ul></div>';
      });
      panel.innerHTML = html;
      if (c.MO && panel.animate) $$('li, .sk-gh', panel).forEach(function (li, i) { li.animate([{ opacity: 0, transform: 'translateX(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: i * 30, easing: 'cubic-bezier(.2,.75,.15,1)', fill: 'backwards' }); });
      paintSel();
      $$('#skChips button').forEach(function (b) { b.setAttribute('aria-pressed', String(state.mode === 'hub' && D.skillGroups[state.id].id === b.dataset.g)); });
    }
    var svg = $('#skSvg');
    function paintSel() {
      if (!svg) return;
      var f = state.filter;
      $$('.edge', svg).forEach(function (p) {
        var g = +p.dataset.g, e = +p.dataset.e, on = state.mode === 'hub' ? g === state.id : e === state.id;
        var lvOk = f === 'all' || p.dataset.lvs.indexOf(f) > -1;
        p.style.opacity = !lvOk ? .05 : on ? 1 : .12;
      });
      $$('.pk', svg).forEach(function (p) { var g = +p.dataset.g, e = +p.dataset.e, on = state.mode === 'hub' ? g === state.id : e === state.id; p.style.opacity = on ? 1 : 0; });
      $$('.hub', svg).forEach(function (h) {
        var i = +h.dataset.i, lit = state.mode === 'hub' ? i === state.id : !!edges[i + ':' + state.id];
        h.classList.toggle('on', lit); h.classList.toggle('sel', state.mode === 'hub' && i === state.id);
        $$('.sd', h).forEach(function (d) { var ok = f === 'all' || d.dataset.l === f; d.style.opacity = ok ? 1 : .2; });
      });
      $$('.ev', svg).forEach(function (h) {
        var i = +h.dataset.i, lit = state.mode === 'ev' ? i === state.id : !!edges[state.id + ':' + i];
        h.classList.toggle('on', lit); h.classList.toggle('sel', state.mode === 'ev' && i === state.id);
      });
    }
    function stopAuto() { if (state.auto) { state.auto = false; var k = $('.sk-auto', panel); if (k) k.remove(); } }
    function drawNet(W, H) {
      if (!svg || !W || !H) return;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var gx = Math.round(W * .43), ex = Math.round(W * .62), hh = '', n1 = D.skillGroups.length, n2 = evs.length;
      var top = 52, bot = H - 34;
      var gy = function (i) { return top + i * (bot - top) / (n1 - 1); }, ey = function (i) { return top + i * (bot - top) / (n2 - 1); };
      hh += '<text class="colh" x="' + (gx - 18) + '" y="22" text-anchor="end">' + c.esc(c.lang === 'fr' ? 'DOMAINES' : 'DOMAINS') + '</text>';
      hh += '<text class="colh" x="' + (ex + 18) + '" y="22">' + c.esc(c.lang === 'fr' ? 'OÙ JE LES AI UTILISÉES' : 'WHERE I USED THEM') + '</text>';
      Object.keys(edges).forEach(function (k, j) {
        var e = edges[k], y1 = gy(e.g), y2 = ey(e.e), mx = (gx + ex) / 2;
        var d = 'M' + (gx + 9) + ' ' + y1.toFixed(1) + ' C' + mx + ' ' + y1.toFixed(1) + ' ' + mx + ' ' + y2.toFixed(1) + ' ' + (ex - 8) + ' ' + y2.toFixed(1);
        hh += '<path class="edge" id="ske' + j + '" data-g="' + e.g + '" data-e="' + e.e + '" data-lvs="' + Object.keys(e.lvs).join(' ') + '" d="' + d + '" fill="none" stroke="' + COL[e.lv] + '" stroke-width="' + (1.2 + e.n * .9).toFixed(1) + '"' + (e.lv === 'learning' ? ' stroke-dasharray="4 5"' : '') + ' stroke-linecap="round"/>';
        if (c.MO) for (var q = 0; q < Math.min(3, e.n); q++) hh += '<circle class="pk" data-g="' + e.g + '" data-e="' + e.e + '" r="2.8" fill="' + COL[e.lv] + '" style="opacity:0;transition:opacity .3s"><animateMotion dur="' + (2.2 + (j % 3) * .35) + 's" begin="' + (q * .7).toFixed(1) + 's" repeatCount="indefinite"><mpath href="#ske' + j + '"/></animateMotion></circle>';
      });
      D.skillGroups.forEach(function (g, i) {
        var y = gy(i), dots = '', its = sorted(g.items), dx = 12, x0 = gx - 18 - (its.length - 1) * dx;
        its.forEach(function (it, k) {
          var cx = x0 + k * dx, cy = y + 13;
          var shape = it.level === 'practice' ? 'fill="' + COL.practice + '"' : it.level === 'academic' ? 'fill="none" stroke="' + COL.academic + '" stroke-width="1.6"' : 'fill="none" stroke="' + COL.learning + '" stroke-width="1.4" stroke-dasharray="2 2"';
          dots += '<circle class="sd" data-l="' + it.level + '" cx="' + cx + '" cy="' + cy.toFixed(1) + '" r="4" ' + shape + (c.MO ? ' style="animation:sdIn .5s cubic-bezier(.2,.75,.15,1) both;animation-delay:' + (.2 + i * .08 + k * .04).toFixed(2) + 's"' : '') + '/>';
        });
        hh += '<g class="hub" data-i="' + i + '" tabindex="0" role="button" aria-label="' + c.t(g.title) + ' · ' + its.length + '">' +
          '<rect class="hit" x="0" y="' + (y - 24) + '" width="' + (gx + 16) + '" height="50" rx="2"/>' +
          '<text class="hn" x="' + (gx - 18) + '" y="' + (y - 1) + '" text-anchor="end">' + c.t(g.title) + '</text>' + dots +
          '<circle class="hc" cx="' + gx + '" cy="' + y.toFixed(1) + '" r="8"/><text class="hk" x="' + gx + '" y="' + (y + 4).toFixed(1) + '" text-anchor="middle">' + its.length + '</text></g>';
      });
      evs.forEach(function (k, i) {
        var y = ey(i);
        hh += '<g class="ev" data-i="' + i + '" tabindex="0" role="button" aria-label="' + c.esc(k) + ' · ' + evCount[i] + '">' +
          '<rect class="hit" x="' + (ex - 14) + '" y="' + (y - 20) + '" width="' + (W - ex + 14) + '" height="40" rx="2"/>' +
          '<rect class="dm" x="' + (ex - 6) + '" y="' + (y - 6) + '" width="12" height="12" transform="rotate(45 ' + ex + ' ' + y.toFixed(1) + ')"/>' +
          '<text class="en" x="' + (ex + 18) + '" y="' + (y + 5).toFixed(1) + '">' + c.esc(k) + '<tspan class="ek" dx="8">×' + evCount[i] + '</tspan></text></g>';
      });
      svg.innerHTML = hh;
      function bind(sel, mode) {
        $$(sel, svg).forEach(function (h) {
          var pick = function (user) { if (user) stopAuto(); state.mode = mode; state.id = +h.dataset.i; render(); };
          h.addEventListener('click', function () { pick(true); });
          h.addEventListener('focus', function () { pick(true); });
          h.addEventListener('pointerenter', function () { if (c.FINE) pick(true); });
          h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(true); } });
        });
      }
      bind('.hub', 'hub'); bind('.ev', 'ev');
      paintSel();
    }
    var net = $('#skNet');
    if (net) sized(net, c, drawNet);
    $$('#skF button').forEach(function (b) { b.addEventListener('click', function () { stopAuto(); state.filter = b.dataset.l; $$('#skF button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); render(); }); });
    $$('#skChips button').forEach(function (b, i) { b.addEventListener('click', function () { stopAuto(); state.mode = 'hub'; state.id = i; render(); }); });
    var host = $('#sk');
    if (host) { host.addEventListener('pointerdown', stopAuto); onView(host, c, function (v) { state.vis = v; }, { threshold: .35 }); }
    var timer = c.MO ? setInterval(function () {
      if (!state.auto || !state.vis || document.hidden || !panel.isConnected) return;
      state.mode = 'hub'; state.id = (state.id + 1) % D.skillGroups.length; render();
    }, 3800) : 0;
    c.obs.push({ disconnect: function () { clearInterval(timer); } });
    render();
  };

  /* ================= Contact: the receiver locks on ================= */
  var rx = { vis: false, raf: 0 };
  V.rx = function (c) {
    var sec = $('#rxBand'), p1 = $('#rxPath'), p2 = $('#rxPath2'); if (!sec || !p1) return;
    rx.sec = sec; rx.p1 = p1; rx.p2 = p2; rx.mo = c.MO;
    var rnd = seeded(77), noise = []; for (var i = 0; i <= 240; i++) noise.push(rnd() * 2 - 1);
    rx.noise = noise;
    onView(sec, c, function (v) { rx.vis = v; if (v) rxLoop(); });
    rxDraw(0);
  };
  function rxDraw(T) {
    if (!rx.p1 || !rx.p1.isConnected) return;
    var r = rx.sec.getBoundingClientRect(), vh = window.innerHeight;
    var p = rx.mo ? clamp((vh - r.top) / (vh * .75), 0, 1) : 1;
    var d1 = '', d2 = '';
    for (var i = 0; i <= 240; i++) {
      var x = i / 240 * 1200, u = i / 240;
      var clean = Math.sin(u * 52 + T * 2) * (14 + 18 * (1 + Math.sin(u * 6.28 * 1.5 - T * .6)) / 2);
      var n = rx.noise[(i + Math.floor(Math.max(0, T) * 30)) % 241] * 46 * (1 - p);
      d1 += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (60 + clean * (.35 + .65 * p) + n).toFixed(1);
      d2 += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (60 - 22 * p * (1 + Math.sin(u * 6.28 * 1.5 - T * .6)) / 2 + 11 * p).toFixed(1);
    }
    rx.p1.setAttribute('d', d1); rx.p2.setAttribute('d', d2); rx.p2.style.opacity = (.15 + .55 * p).toFixed(2);
  }
  function rxLoop() {
    cancelAnimationFrame(rx.raf);
    var t0 = performance.now();
    (function step(now) { if (!rx.vis || !rx.p1 || !rx.p1.isConnected) return; rxDraw(rx.mo ? Math.max(0, (now - t0) / 1000) : 0); if (rx.mo) rx.raf = requestAnimationFrame(step); })(t0);
  }
})();
