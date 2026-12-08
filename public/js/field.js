/* Hero coverage field: raw WebGL, no library.
   A terrain of sample points (like a coverage prediction grid) with radio wavefronts
   leaving four sites, backhaul arcs between masts, and a slow camera dolly. */
(function () {
  'use strict';
  var cvs = document.getElementById('field');
  if (!cvs) return;
  var gl = null;
  try { gl = cvs.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false, depth: false }); } catch (e) {}
  if (!gl) { document.documentElement.classList.add('no-gl'); return; }

  var small = Math.min(window.innerWidth, window.innerHeight) < 700 || window.innerWidth < 760;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var VS = [
    'attribute vec3 P; attribute vec2 K;',
    'uniform mat4 M; uniform float T; uniform float PX; uniform vec3 S[4]; uniform float F; uniform float Q; uniform float LS;',
    'varying vec3 C; varying float A;',
    'void main(){',
    '  vec4 c = M * vec4(P,1.0);',
    '  c.y -= LS * c.w;',
    '  gl_Position = c;',
    '  float w = max(c.w, .3);',
    '  float dist = length(P.xz - vec2(0.0,-6.0));',
    '  vec3 base = vec3(.09,.15,.26); vec3 cyan = vec3(.27,.79,.85); vec3 cu = vec3(.93,.63,.38); vec3 gold = vec3(1.,.83,.63);',
    '  float sz = 1.0; float a = 0.0; vec3 col = base;',
    '  if (K.x < .5) {',
    '    float cov = 0.0; float crest = 0.0;',
    '    for (int i = 0; i < 4; i++) {',
    '      float d = length(P.xz - S[i].xz);',
    '      cov = max(cov, exp(-d * .21));',
    '      float ph = d * 1.25 - T * 1.7 + S[i].y * 2.0;',
    '      crest += pow(.5 + .5 * cos(ph), 26.0) * exp(-d * .13);',
    '    }',
    '    crest = min(crest, 1.2);',
    '    col = mix(base, cyan, cov * .75) + cu * crest * 1.1;',
    '    a = .30 + cov * .5 + crest * .75;',
    '    sz = 1.0 + crest * 1.5 + cov * .6;',
    '  } else if (K.x < 1.5) {',
    '    float p = fract(K.y - T * .16);',
    '    float pulse = smoothstep(.07, 0.0, p) + smoothstep(.93, 1.0, p) * .0;',
    '    col = mix(cu, gold, pulse); a = .5 + pulse * .5; sz = 1.25 + pulse * 2.0;',
    '  } else if (K.x < 2.5) {',
    '    col = mix(cyan, vec3(.85,.95,1.), K.y); a = .55 + K.y * .35; sz = 1.5;',
    '  } else {',
    '    float bl = step(.5, fract(T * .55 + K.y));',
    '    col = vec3(1.,.28,.2); a = .3 + bl * .7; sz = 3.0;',
    '  }',
    '  a *= smoothstep(34.0, 14.0, dist) * F;',
    '  float sx = c.x / max(c.w, .001);',
    '  a *= mix(1.0, smoothstep(-.55, .4, sx) * .92 + .08, Q);',
    '  A = a; C = col;',
    '  gl_PointSize = clamp(sz * PX * 24.0 / w, 1.0, 9.0 * PX);',
    '}'
  ].join('\n');
  var FS = [
    'precision mediump float; varying vec3 C; varying float A;',
    'void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); float s = smoothstep(.5, .08, d); gl_FragColor = vec4(C, A * s); }'
  ].join('\n');

  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { throw new Error(gl.getShaderInfoLog(s)); } return s; }
  var prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  } catch (e) { document.documentElement.classList.add('no-gl'); return; }
  gl.useProgram(prog);

  /* ---- geometry (CPU, once) ---- */
  function hgt(x, z) {
    var far = Math.min(1, Math.max(0, (-z - 4) / 18));
    var h = .55 * Math.sin(x * .33 + 1.3) * Math.cos(z * .21) + .32 * Math.sin(x * .74 + z * .45) + .14 * Math.sin(x * 1.6 - z * 1.05);
    return -0.9 + h * (.22 + far * .8) + far * far * .55;
  }
  var sites = [[2.6, -6.8, .1], [7.4, -9.6, .55], [1.2, -14.5, .3], [10.8, -15.5, .8]];
  var S = [];
  sites.forEach(function (s) { S.push(s[0], s[2], s[1]); });
  var pts = [], kk = [];
  var NX = small ? 120 : 210, NZ = small ? 72 : 120;
  for (var j = 0; j < NZ; j++) {
    for (var i = 0; i < NX; i++) {
      var u = i / (NX - 1), v = j / (NZ - 1);
      var x = (u - .5) * (20 + v * 26) + (Math.sin(j * 12.9898 + i * 78.233) * .5) * .06;
      var z = -1.2 - Math.pow(v, 1.25) * 30;
      pts.push(x, hgt(x, z), z); kk.push(0, 0);
    }
  }
  var MAST = 2.4;
  sites.forEach(function (s, si) {
    var y0 = hgt(s[0], s[1]);
    for (var k = 0; k <= 70; k++) { var f = k / 70; pts.push(s[0], y0 + f * MAST, s[1]); kk.push(2, f); }
    pts.push(s[0], y0 + MAST + .12, s[1]); kk.push(3, si * .27);
  });
  var links = [[0, 1], [1, 2], [1, 3], [3, 2], [0, 3]];
  links.forEach(function (l, li) {
    var a = sites[l[0]], b = sites[l[1]];
    var ya = hgt(a[0], a[1]) + MAST, yb = hgt(b[0], b[1]) + MAST;
    var n = 220;
    for (var k = 0; k <= n; k++) {
      var t = k / n;
      var x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
      var y = ya + (yb - ya) * t + Math.sin(Math.PI * t) * 1.6;
      pts.push(x, y, z); kk.push(1, t + li * .37);
    }
  });
  var COUNT = pts.length / 3;
  function buf(data, loc, size) {
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  }
  buf(pts, gl.getAttribLocation(prog, 'P'), 3);
  buf(kk, gl.getAttribLocation(prog, 'K'), 2);
  var uLS = gl.getUniformLocation(prog, 'LS'), uQ = gl.getUniformLocation(prog, 'Q'), uM = gl.getUniformLocation(prog, 'M'), uT = gl.getUniformLocation(prog, 'T'), uPX = gl.getUniformLocation(prog, 'PX'), uS = gl.getUniformLocation(prog, 'S'), uF = gl.getUniformLocation(prog, 'F');
  gl.uniform3fv(uS, new Float32Array(S));
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
  gl.clearColor(0, 0, 0, 0);

  /* ---- matrices ---- */
  function persp(fov, ar, n, f) { var t = 1 / Math.tan(fov / 2), nf = 1 / (n - f); return [t / ar, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) * nf, -1, 0, 0, 2 * f * n * nf, 0]; }
  function look(e, c, up) {
    var zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
    var xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx; l = Math.hypot(xx, xy, xz); xx /= l; xy /= l; xz /= l;
    var yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return [xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0, -(xx * e[0] + xy * e[1] + xz * e[2]), -(yx * e[0] + yy * e[1] + yz * e[2]), -(zx * e[0] + zy * e[1] + zz * e[2]), 1];
  }
  function mul(a, b) { var o = new Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) { o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; } return o; }

  /* ---- state ---- */
  var W = 0, H = 0, DPR = 1;
  var mx = 0, my = 0, tmx = 0, tmy = 0, scrollP = 0, t0 = performance.now(), running = false, visible = true, raf = 0;
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
    W = cvs.clientWidth; H = cvs.clientHeight;
    cvs.width = Math.max(1, Math.round(W * DPR)); cvs.height = Math.max(1, Math.round(H * DPR));
    gl.viewport(0, 0, cvs.width, cvs.height);
    if (!running) frame(performance.now());
  }
  function ease(x) { return 1 - Math.pow(1 - x, 3); }
  function frame(now) {
    var T = reduce ? 9.0 : (now - t0) / 1000;
    mx += (tmx - mx) * .045; my += (tmy - my) * .045;
    var intro = reduce ? 1 : ease(Math.min(1, T / 3.2));
    var ar = W / Math.max(1, H);
    var narrow = ar < .9;
    var ex = Math.sin(T * .05) * .9 + mx * 1.4 + (narrow ? 4.2 : 0);
    var ey = 1.75 + (1 - intro) * 2.6 + my * .5 + scrollP * 2.2;
    var ez = 3.2 + (1 - intro) * 5.5 - scrollP * 3;
    var cx = (narrow ? 4.2 : 3.4) + mx * .8, cy = -.45 + my * .3, cz = -12;
    var Mx = mul(persp(narrow ? 1.05 : .78, ar, .1, 80), look([ex, ey, ez], [cx, cy, cz], [0, 1, 0]));
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix4fv(uM, false, new Float32Array(Mx));
    gl.uniform1f(uT, T);
    gl.uniform1f(uPX, DPR * Math.max(.75, Math.min(1.25, H / 820)));
    gl.uniform1f(uF, intro * (1 - scrollP * .85));
    gl.uniform1f(uQ, ar > 1.1 ? 1 : .55);
    gl.uniform1f(uLS, ar > 1.1 ? .46 : .22);
    gl.drawArrays(gl.POINTS, 0, COUNT);
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() { if (running || reduce || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  if ('IntersectionObserver' in window) {
    var heroObs = new IntersectionObserver(function (es) { visible = es[0].isIntersecting && cvs.isConnected; if (visible) start(); else stop(); });
    heroObs.observe(cvs);
  }
  // the canvas is moved into the home hero on each visit: replay the camera dolly
  window.FIELD = { kick: function () { t0 = performance.now(); scrollP = 0; resize(); visible = true; start(); }, stop: function () { visible = false; stop(); } };
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    tmx = (e.clientX / window.innerWidth - .5) * 2; tmy = (e.clientY / window.innerHeight - .5) * 2;
  }, { passive: true });
  window.addEventListener('scroll', function () {
    var h = cvs.clientHeight || 1;
    scrollP = Math.max(0, Math.min(1, window.scrollY / h));
    if (reduce) frame(performance.now());
  }, { passive: true });
  var ro = new ResizeObserver(resize); ro.observe(cvs);
  resize();
  start();
})();
