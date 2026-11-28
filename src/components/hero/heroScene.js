/* Waridi hero scene engine — pure canvas 2D, no dependencies.
   createHeroScene(heroEl, canvasEl, { roseSrc }) -> { setWind(n), setPaused(bool), destroy() } */
export function createHeroScene(hero, cv, opts = {}) {
  let x = cv.getContext('2d'); const mainCtx = x;
  const ROSE = new Image(); ROSE.src = opts.roseSrc || '/images/waridi-rose.png';
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches, SP = rm ? 0.4 : 1;
  let W, H, D, narrow, hz, shore, gw, gh, cx, base, bg, cloths = [], run = true, vis = true,
    wind = 1, mx = 0, my = 0, raf = 0, tt = 0, last = performance.now(), headX = 0, headY = 0, rs = 0, sand = [], layer, lx, lw0, lh0, ox0, oy0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = v => v < 0 ? 0 : v > 1 ? 1 : v * v * (3 - 2 * v), rnd = Math.random;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const rc = mk(2, 2), rx = rc.getContext('2d');

  // ---------- wood textures (grain + knots), pre-rendered once ----------
  function mkWood(horiz) {
    const c = mk(64, 512), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 64, 0);
    gr.addColorStop(0, '#8d5c36'); gr.addColorStop(.5, '#76492b'); gr.addColorStop(1, '#5b361d');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
    for (let i = 0; i < 80; i++) {
      let px = rnd() * 64; g.strokeStyle = `rgba(${rnd() < .5 ? '35,18,8' : '200,150,100'},${.05 + rnd() * .16})`;
      g.lineWidth = .5 + rnd() * 1.6; g.beginPath(); g.moveTo(px, 0);
      for (let y = 0; y <= 512; y += 32) { px += (rnd() - .5) * 2.4; g.lineTo(px, y); } g.stroke();
    }
    for (let k = 0; k < 3; k++) { const kx = 14 + rnd() * 36, ky = rnd() * 512; g.strokeStyle = 'rgba(30,14,6,.35)';
      for (let r = 2; r < 10; r += 2) { g.beginPath(); g.ellipse(kx, ky, r * .7, r * 2.4, 0, 0, 7); g.stroke(); } }
    if (!horiz) return c;
    const o = mk(512, 64), q = o.getContext('2d'); q.translate(0, 64); q.rotate(-Math.PI / 2); q.drawImage(c, 0, 0); return o;
  }
  const woodV = mkWood(false), woodH = mkWood(true);
  function wood(a, b, w, h, horiz) {
    x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip(); x.drawImage(horiz ? woodH : woodV, a, b, w, h);
    const g = horiz ? x.createLinearGradient(0, b, 0, b + h) : x.createLinearGradient(a, 0, a + w, 0);
    g.addColorStop(0, 'rgba(255,225,185,.3)'); g.addColorStop(.35, 'rgba(255,225,185,0)'); g.addColorStop(1, 'rgba(20,8,0,.5)');
    x.fillStyle = g; x.fillRect(a, b, w, h); x.strokeStyle = 'rgba(30,14,6,.55)'; x.lineWidth = 1; x.strokeRect(a + .5, b + .5, w - 1, h - 1); x.restore();
  }

  // ---------- cloth ----------
  function mkCloth(x0, dir, topW, botW, y0, hh, al) {
    const rows = narrow ? 16 : 22, cols = narrow ? 12 : 16, P = [];
    for (let r = 0; r <= rows; r++) { const f = r / rows, w = (topW + (botW - topW) * f * f) * gw, row = [];
      for (let c = 0; c <= cols; c++) { const px = x0 + dir * c / cols * w, py = y0 + hh * f; row.push({ x: px, y: py, ox: px, oy: py, rx: px, ry: py, lx: 0, ly: 0 }); } P.push(row); }
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) { const p = P[r][c], q = P[r][c + 1], d = P[r + 1] && P[r + 1][c];
      p.lx = q ? Math.hypot(q.x - p.x, q.y - p.y) : 0; p.ly = d ? Math.hypot(d.x - p.x, d.y - p.y) : 0; }
    return { P, rows, cols, al };
  }
  function con(p, q, L, pin) { const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, k = (d - L) / d * (pin ? 1 : .5);
    if (!pin) { p.x += dx * k; p.y += dy * k; } q.x -= dx * k; q.y -= dy * k; }
  function step(cl, t) {
    const P = cl.P, R = cl.rows, C = cl.cols;
    for (let r = 1; r <= R; r++) { const f = r / R; for (let c = 0; c <= C; c++) { const p = P[r][c];
      const w = (Math.sin(t * 1.4 + r * .3 + c * .2) * .5 + Math.sin(t * .8 + c * .25 - r * .1) * .5 + .45) * wind * SP * f * gw * .0022 * (1 + 1.2 * Math.pow(Math.max(0, Math.sin(t * .35)), 6) * (wind > 1.5 ? 1 : 0));
      const vx = (p.x - p.ox) * .965, vy = (p.y - p.oy) * .965; p.ox = p.x; p.oy = p.y;
      p.x += vx + w + (p.rx - p.x) * .03; p.y += vy - Math.abs(w) * .18 + (p.ry - p.y) * .03; } }
    for (let k = 0; k < 3; k++) for (let r = 0; r <= R; r++) for (let c = 0; c <= C; c++) { const p = P[r][c];
      if (c < C) con(p, P[r][c + 1], p.lx, r === 0); if (r < R) con(p, P[r + 1][c], p.ly, r === 0); }
  }
  function cloth(cl, t) {
    const P = cl.P, X = x; x = lx; x.clearRect(ox0, oy0, lw0, lh0);
    for (let r = 0; r < cl.rows; r++) for (let c = 0; c < cl.cols; c++) {
      const a = P[r][c], b = P[r][c + 1], d = P[r + 1][c + 1], e = P[r + 1][c];
      const w = Math.hypot(b.x - a.x, b.y - a.y) / (a.lx || 1);
      const L = clamp(.9 + .1 * Math.sin(c * 2.3 + r * .07 + Math.sin(t * .6 + r * .3) * .4) + (w - 1) * .4, .72, 1), v = Math.round(L * 255);
      const col = `rgb(${v},${v},${Math.min(255, v + 6)})`;
      x.fillStyle = col; x.strokeStyle = col; x.lineWidth = .6;
      x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.lineTo(d.x, d.y); x.lineTo(e.x, e.y); x.closePath(); x.fill(); x.stroke();
    }
    x = X; x.globalAlpha = cl.al; x.drawImage(layer, ox0, oy0, lw0, lh0); x.globalAlpha = 1;
    x.fillStyle = 'rgba(255,252,244,.95)'; for (let c = 0; c <= cl.cols; c += 2) x.fillRect(P[0][c].x - 2.5, P[0][c].y - 7, 5, 16);
  }

  // ---------- layout + static background ----------
  function build() {
    D = Math.min(devicePixelRatio || 1, narrow ? 1.5 : 2); W = hero.clientWidth; H = hero.clientHeight; if (!W || !H) return;
    narrow = W < 760 || W / H < 1.05; D = Math.min(devicePixelRatio || 1, narrow ? 1.5 : 2);
    cv.width = W * D; cv.height = H * D;
    hz = H * (narrow ? .46 : .5); shore = H * (narrow ? .7 : .72);
    gh = narrow ? Math.min(H * .34, W * .8 / 1.15) : Math.min(H * .56, W * .42 / 1.15); gw = gh * 1.15;
    cx = narrow ? W * .5 : Math.min(W * .7, W - gw * .62); base = H * (narrow ? .86 : .9);
    const top = base - gh;
    lw0 = Math.ceil(gw * 1.3); lh0 = Math.ceil(gh * 1.1); ox0 = cx - gw * .65; oy0 = top - gh * .1; layer = mk(lw0 * D, lh0 * D); lx = layer.getContext('2d'); lx.setTransform(D, 0, 0, D, -ox0 * D, -oy0 * D);
    cloths = [mkCloth(cx - gw * .38, 1, .2, .14, top + gh * .045, gh * .79, .4), mkCloth(cx + gw * .38, -1, .2, .14, top + gh * .045, gh * .79, .4),
      mkCloth(cx - gw / 2, 1, .4, .17, top + gh * .02, gh * .93, .66), mkCloth(cx + gw / 2, -1, .4, .17, top + gh * .02, gh * .93, .66)];
    sand = Array.from({ length: 9 }, (_, i) => ({ x: cx - gw * .6 + gw * 1.2 * i / 8 + (rnd() - .5) * 10, r: gw * (.018 + rnd() * .02) }));
    bg = mk(W * D, H * D); const b = bg.getContext('2d'); b.scale(D, D);
    let g = b.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#78aedb'); g.addColorStop(.6, '#c9e0f1'); g.addColorStop(1, '#fde8d2'); b.fillStyle = g; b.fillRect(0, 0, W, hz + 2);
    for (let i = 0; i < 9; i++) { const X = W * ((i * .37 + .08) % 1), Y = hz * (.15 + ((i * .53) % .7)), R = W * (.12 + (i % 3) * .05), q = b.createRadialGradient(X, Y, 0, X, Y, R);
      q.addColorStop(0, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); b.save(); b.translate(X, Y); b.scale(1, .22); b.translate(-X, -Y); b.fillStyle = q; b.fillRect(X - R, Y - R, R * 2, R * 2); b.restore(); }
    g = b.createLinearGradient(0, hz, 0, H); g.addColorStop(0, '#b9a584'); g.addColorStop((shore - hz) / (H - hz), '#bba98a'); g.addColorStop(Math.min(1, (shore + H * .07 - hz) / (H - hz)), '#e6d6b8'); g.addColorStop(1, '#f7eedb');
    b.fillStyle = g; b.fillRect(0, hz, W, H - hz);
    for (let i = 0; i < 2600; i++) { b.fillStyle = `rgba(${i % 2 ? '255,255,255' : '120,95,60'},${rnd() * .16})`; b.fillRect(rnd() * W, shore + rnd() * (H - shore), 1.2, 1.2); }
  }

  // ---------- petals ----------
  function petal(px, py, rot, flip, s, a) {
    x.save(); x.globalAlpha = a; x.translate(px, py); x.rotate(rot); x.scale(1, flip);
    const g = x.createLinearGradient(0, -s, 0, s); g.addColorStop(0, '#f8cbad'); g.addColorStop(1, '#e48c75');
    x.fillStyle = g; x.strokeStyle = 'rgba(205,155,75,.85)'; x.lineWidth = .8;
    x.beginPath(); x.moveTo(0, -s); x.bezierCurveTo(s * .9, -s * .6, s * .8, s * .7, 0, s); x.bezierCurveTo(-s * .8, s * .7, -s * .9, -s * .6, 0, -s); x.fill(); x.stroke(); x.restore();
  }
  const amb = Array.from({ length: 12 }, () => ({ a: rnd(), y: rnd(), s: 7 + rnd() * 8, v: .07 + rnd() * .1, ph: rnd() * 9, r: rnd() * 6 }));
  const fly = Array.from({ length: 18 }, () => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, ph: rnd() * 9, s: 7 + rnd() * 8, wait: rnd() * 5, age: 0 }));
  function spawn(p) { p.x = headX + (rnd() - .5) * rs * .6; p.y = headY + (rnd() - .5) * rs * .5; p.vx = 30 + rnd() * 50; p.vy = -(20 + rnd() * 60);
    p.r = rnd() * 6; p.vr = (rnd() - .5) * 5; p.age = 0; p.wait = rnd() * 1.6; p.s = (7 + rnd() * 8) * clamp(gh / 520, .6, 1.2); }

  // ---------- rose in pot ----------
  const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
  function leaf(px, py, ang, len) {
    x.save(); x.translate(px, py); x.rotate(ang); const g = x.createLinearGradient(0, 0, len, 0); g.addColorStop(0, '#3f6b36'); g.addColorStop(1, '#7fae62');
    x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(len * .5, -len * .3, len, 0); x.quadraticCurveTo(len * .5, len * .24, 0, 0); x.fill();
    x.strokeStyle = 'rgba(30,60,25,.5)'; x.lineWidth = .8; x.beginPath(); x.moveTo(0, 0); x.lineTo(len * .9, 0); x.stroke(); x.restore();
  }
  function potRose(t, by, bl) {
    const soilY = by - gh * .04, ph = gh * .1, tw = gh * .12, bw = gh * .085, topY = soilY - ph;
    x.fillStyle = 'rgba(30,10,15,.35)'; x.beginPath(); x.ellipse(cx, soilY - 1, tw * .62, gh * .012, 0, 0, 7); x.fill();
    // pot body
    let g = x.createLinearGradient(cx - tw / 2, 0, cx + tw / 2, 0); g.addColorStop(0, '#f6ede0'); g.addColorStop(.55, '#e7d8c1'); g.addColorStop(1, '#b9a384');
    x.fillStyle = g; x.beginPath(); x.moveTo(cx - tw / 2, topY); x.lineTo(cx + tw / 2, topY); x.lineTo(cx + bw / 2, soilY); x.lineTo(cx - bw / 2, soilY); x.closePath(); x.fill();
    x.fillStyle = '#c9a24a'; x.fillRect(cx - tw * .48, topY + ph * .32, tw * .96, ph * .06);
    g = x.createLinearGradient(cx - tw / 2, 0, cx + tw / 2, 0); g.addColorStop(0, '#fff6ea'); g.addColorStop(1, '#cdb897'); x.fillStyle = g;
    x.beginPath(); x.roundRect ? x.roundRect(cx - tw * .56, topY - ph * .12, tw * 1.12, ph * .2, 3) : x.rect(cx - tw * .56, topY - ph * .12, tw * 1.12, ph * .2); x.fill();
    x.fillStyle = '#3b2616'; x.beginPath(); x.ellipse(cx, topY - ph * .03, tw * .5, ph * .05, 0, 0, 7); x.fill();
    // stem + leaves
    rs = gh * .27; const sl = gh * .17, sway = (Math.sin(t * .9) * .5 + Math.sin(t * 2.1) * .2) * SP * (.5 + wind * .5);
    const ox = sway * gh * .018 + wind * SP * gh * .006; headX = cx + ox; headY = topY - sl - rs * .3 + Math.sin(t * .8) * gh * .004;
    const x0 = cx, y0 = topY - ph * .03, x1 = headX, y1 = headY + rs * .3, cxa = cx - gh * .012, cya = y0 - sl * .35, cxb = cx + ox * .5 + gh * .012, cyb = y0 - sl * .75;
    x.strokeStyle = '#46763c'; x.lineWidth = gh * .015; x.lineCap = 'round'; x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo(cxa, cya, cxb, cyb, x1, y1); x.stroke();
    x.strokeStyle = 'rgba(160,205,120,.5)'; x.lineWidth = gh * .004; x.stroke();
    const l1 = .38, l2 = .62, lw = Math.sin(t * 1.3) * .08 * wind * SP;
    leaf(bez(x0, cxa, cxb, x1, l1), bez(y0, cya, cyb, y1, l1), -2.5 + lw, gh * .1); leaf(bez(x0, cxa, cxb, x1, l2), bez(y0, cya, cyb, y1, l2), -.65 - lw, gh * .11);
    // rose head (logo)
    if (ROSE.complete && ROSE.naturalWidth) {
      const rw = rs * (.55 + .45 * bl), rh = rw * ROSE.naturalHeight / ROSE.naturalWidth, gp = 1 + .08 * Math.sin(t * .4);
      const gl = x.createRadialGradient(headX, headY, 0, headX, headY, rs * 1.05); gl.addColorStop(0, `rgba(255,196,150,${.45 * bl * gp})`); gl.addColorStop(1, 'rgba(255,196,150,0)'); x.fillStyle = gl; x.fillRect(headX - rs * 1.1, headY - rs * 1.1, rs * 2.2, rs * 2.2);
      if (rc.width !== ROSE.naturalWidth) { rc.width = ROSE.naturalWidth; rc.height = ROSE.naturalHeight; }
      rx.globalCompositeOperation = 'source-over'; rx.clearRect(0, 0, rc.width, rc.height); rx.drawImage(ROSE, 0, 0); rx.globalCompositeOperation = 'source-atop';
      const sp = ((t % 7) / 7) * 2.6 - .8, sg = rx.createLinearGradient(rc.width * (sp - .25), 0, rc.width * (sp + .25), rc.height * .5);
      sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.5)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); rx.fillStyle = sg; rx.fillRect(0, 0, rc.width, rc.height);
      x.save(); x.translate(headX, headY); x.rotate(sway * .09 + (1 - bl) * -.5); const sc = 1 + .015 * Math.sin(t * .9); x.scale(sc, sc); x.globalAlpha = bl;
      x.shadowColor = 'rgba(255,170,120,.5)'; x.shadowBlur = rs * .1; x.drawImage(rc, -rw / 2, -rh / 2, rw, rh); x.restore();
    }
  }

  // ---------- frame ----------
  function frame(now) {
    raf = requestAnimationFrame(frame); const dt = Math.min(now - last, 50) / 1000; last = now;
    if (!run || !vis || !bg) return; tt += dt; const t = tt;
    x.setTransform(D, 0, 0, D, 0, 0); x.drawImage(bg, 0, 0, W, H);
    // sea
    x.save(); x.translate(mx * -6, 0);
    let g = x.createLinearGradient(0, hz, 0, shore); g.addColorStop(0, '#2c6aa8'); g.addColorStop(.45, '#2f8bb3'); g.addColorStop(1, '#5fc2c0'); x.fillStyle = g;
    const sh = i => shore + Math.sin(i * .012 + t * .7) * 5 + Math.sin(i * .03 - t * 1.1) * 3 + Math.sin(t * .45) * 5;
    x.beginPath(); x.moveTo(-20, hz); x.lineTo(W + 20, hz); for (let i = W + 20; i >= -20; i -= 16) x.lineTo(i, sh(i)); x.closePath(); x.fill();
    for (let i = 0; i < 46; i++) { const f = i / 46, y0 = hz + (shore - hz) * Math.pow(f, 1.7), am = .5 + 3.2 * f;
      x.strokeStyle = `rgba(255,255,255,${.04 + .12 * f})`; x.lineWidth = .6 + f * 1.6; x.beginPath();
      for (let X = -20; X <= W + 20; X += 22) { const y = y0 + Math.sin(X * (.02 - f * .012) + t * (.5 + f) + i * 1.7) * am; X < 0 ? x.moveTo(X, y) : x.lineTo(X, y); } x.stroke(); }
    for (let i = 0; i < 70; i++) { const X = (i * 173.3) % W, f = ((i * 37) % 100) / 100, y = hz + (shore - hz) * f * f + 2, a = Math.max(0, Math.sin(t * 2 + i * 3.1)) * (.25 + .5 * f);
      x.fillStyle = `rgba(255,250,230,${a})`; x.fillRect(X, y, 6 + f * 26, 1.4); }
    for (let k = 0; k < 3; k++) { x.strokeStyle = `rgba(255,255,255,${.55 - k * .17})`; x.lineWidth = 7 - k * 2.3; x.beginPath();
      for (let i = -20; i <= W + 20; i += 14) { const y = sh(i) + k * 5 + Math.sin(i * .05 + t * 1.3 + k) * 2.5; i < -19 ? x.moveTo(i, y) : x.lineTo(i, y); } x.stroke(); }
    x.restore();
    // gazebo
    x.save(); x.translate(mx * -14, my * -5);
    const top = base - gh, pw = gw * .036, bw = gw * .38, bt = top + gh * .07, bb = base - gh * .12, by = base - gh * .1;
    let sg = x.createRadialGradient(cx, base + 6, 4, cx, base + 6, gw * .75); sg.addColorStop(0, 'rgba(60,42,25,.45)'); sg.addColorStop(1, 'rgba(60,42,25,0)');
    x.save(); x.translate(0, base + 6); x.scale(1, .13); x.translate(0, -base - 6); x.fillStyle = sg; x.fillRect(cx - gw, base - gw, gw * 2, gw * 2); x.restore();
    // deck (planked, grounded in the sand)
    const d0 = cx - gw * .58, d1 = cx + gw * .58, yB = base - gh * .15, ins = gw * .06;
    g = x.createLinearGradient(0, yB, 0, base); g.addColorStop(0, '#9c7650'); g.addColorStop(1, '#b8926a'); x.fillStyle = g;
    x.beginPath(); x.moveTo(d0, base); x.lineTo(d1, base); x.lineTo(d1 - ins, yB); x.lineTo(d0 + ins, yB); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(55,32,14,.4)'; x.lineWidth = 1; for (let i = 1; i < 12; i++) { const f = i / 12; x.beginPath(); x.moveTo(d0 + (d1 - d0) * f, base); x.lineTo(d0 + ins + (d1 - d0 - 2 * ins) * f, yB); x.stroke(); }
    wood(d0, base, d1 - d0, gh * .035, true);
    sand.forEach(s => { x.save(); x.translate(s.x, base + gh * .04); x.scale(1, .3); const q = x.createRadialGradient(0, 0, 0, 0, 0, s.r * 4); q.addColorStop(0, 'rgba(236,222,196,.9)'); q.addColorStop(1, 'rgba(236,222,196,0)'); x.fillStyle = q; x.beginPath(); x.arc(0, 0, s.r * 4, 0, 7); x.fill(); x.restore(); });
    // back frame + back curtains
    wood(cx - bw - pw / 2, bt - gh * .02, pw, bb - bt + gh * .02); wood(cx + bw - pw / 2, bt - gh * .02, pw, bb - bt + gh * .02);
    wood(cx - bw - pw, bt - gh * .035, bw * 2 + pw * 2, pw * .9, true);
    x.strokeStyle = '#5a3620'; x.lineWidth = pw * .8; x.beginPath(); x.moveTo(cx - gw / 2, top); x.lineTo(cx - bw, bt - gh * .02); x.moveTo(cx + gw / 2, top); x.lineTo(cx + bw, bt - gh * .02); x.stroke();
    cloths.slice(0, 2).forEach(c => { step(c, t); cloth(c, t); });
    // massage bed (padded table, towel drape, rolled + folded towels, face cradle)
    const tl = cx - gw * .34, tr = cx + gw * .34, tw = tr - tl, tY = base - gh * .22, th = gh * .05, td = gh * .034;
    const rr = (a, b, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); };
    x.fillStyle = 'rgba(40,25,12,.32)'; x.beginPath(); x.ellipse(cx, base - gh * .04, tw * .53, gh * .02, 0, 0, 7); x.fill();
    [cx - tw * .4, cx + tw * .4].forEach(lx => wood(lx - gw * .016, tY + th, gw * .032, base - gh * .03 - (tY + th)));
    wood(cx - tw * .4, base - gh * .1, tw * .8, gh * .016, true);
    g = x.createLinearGradient(0, tY, 0, tY + th); g.addColorStop(0, '#eadfc6'); g.addColorStop(1, '#b09b78'); x.fillStyle = g; rr(tl, tY, tw, th, th * .4); x.fill();
    x.fillStyle = '#efe3cb'; x.beginPath(); x.moveTo(tl + th * .3, tY); x.lineTo(tl + gw * .035, tY - td); x.lineTo(tr - gw * .035, tY - td); x.lineTo(tr - th * .3, tY); x.closePath(); x.fill();
    // face cradle (left end)
    g = x.createLinearGradient(0, tY, 0, tY + th); g.addColorStop(0, '#efe4d0'); g.addColorStop(1, '#c9b998'); x.fillStyle = g; rr(tl - gw * .05, tY + th * .15, gw * .055, th * .8, th * .3); x.fill();
    x.strokeStyle = '#5a3620'; x.lineWidth = gw * .006; x.beginPath(); x.moveTo(tl - gw * .022, tY + th * .95); x.lineTo(tl - gw * .022, tY + th * 2.2); x.stroke();
    // towel drape with wind-swayed hem
    const t0 = cx - tw * .28, t1 = cx + tw * .26, hem = tY + gh * .085;
    g = x.createLinearGradient(0, tY, 0, hem); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e6dccb'); x.fillStyle = g;
    x.beginPath(); x.moveTo(t0 + gw * .02, tY - td * .92); x.lineTo(t1 - gw * .02, tY - td * .92); x.lineTo(t1, tY);
    for (let u = 1; u >= 0; u -= .05) x.lineTo(t0 + (t1 - t0) * u, hem + Math.sin(u * 14 + t * 1.3) * gh * .004 * wind * SP + Math.sin(u * 5) * gh * .004);
    x.lineTo(t0, tY); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(170,155,130,.28)'; x.lineWidth = 1; for (let u = 1; u < 12; u++) { const X = t0 + (t1 - t0) * u / 12; x.beginPath(); x.moveTo(X, tY); x.lineTo(X + Math.sin(u + t) * 1.5, hem - gh * .006); x.stroke(); }
    // rolled towel bolster
    const rx0 = tl + gw * .045, rw = gw * .1, rh2 = gh * .045; g = x.createLinearGradient(0, tY - td - rh2, 0, tY - td + 2); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#d8ccb4'); x.fillStyle = g; rr(rx0, tY - td * .8 - rh2, rw, rh2, rh2 * .5); x.fill();
    x.strokeStyle = 'rgba(160,140,110,.55)'; x.lineWidth = 1; x.beginPath(); x.ellipse(rx0 + rh2 * .5, tY - td * .8 - rh2 * .5, rh2 * .22, rh2 * .38, 0, 0, 7); x.stroke();
    // folded towel stack (right end) with gold tie
    const sx = tr - gw * .155; [0, 1, 2].forEach(k => { x.fillStyle = k % 2 ? '#f2e8d6' : '#ffffff'; rr(sx, tY - td * .8 - gh * .017 * (k + 1), gw * .12, gh * .017, 3); x.fill(); x.strokeStyle = 'rgba(160,140,110,.4)'; x.stroke(); });
    x.fillStyle = '#c9a24a'; x.fillRect(sx + gw * .055, tY - td * .8 - gh * .052, gw * .008, gh * .052);
    potRose(t, tY + gh * .024, ease(t / 3));
    // front frame + front curtains
    wood(cx - gw / 2 - pw / 2, top - pw * .3, pw, base - top + pw * .3); wood(cx + gw / 2 - pw / 2, top - pw * .3, pw, base - top + pw * .3);
    wood(cx - gw / 2 - pw * 1.3, top - pw * .9, gw + pw * 2.6, pw * 1.3, true);
    cloths.slice(2).forEach(c => { step(c, t); cloth(c, t); });
    // petals circling the gazebo
    amb.forEach(p => { p.y += p.v * dt * SP; if (p.y > 1) { p.y = 0; p.a = rnd(); }
      petal(cx + (p.a - .5) * gw * .95 + Math.sin(t * .9 + p.ph) * gw * .05 + p.y * wind * gw * .14, top + gh * .12 + p.y * (base - top - gh * .2), p.r + t * .7, Math.cos(t * 1.1 + p.ph), p.s * clamp(gh / 520, .6, 1.2), 1); });
    x.restore();
    // petals blown away by the wind (full-screen, no parallax)
    const spd = clamp(W / 1200, .55, 1.5);
    fly.forEach(p => { if (p.age === 0 && p.x === 0) { spawn(p); p.wait += rnd() * 6; }
      if (p.wait > 0) { p.wait -= dt; return; } p.age += dt;
      const gust = (1 + Math.sin(t * .8 + p.ph) * .3) * wind * SP * spd;
      p.vx += (190 * gust - p.vx) * .9 * dt; p.vy += (28 + Math.sin(t * 3 + p.ph) * 95) * dt - p.vy * .5 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      if (p.x > W + 30 || p.y > H + 30 || p.y < -40) { spawn(p); return; }
      petal(p.x, p.y, p.r, Math.cos(t * 4 + p.ph), p.s, Math.min(1, p.age * 3)); });
  }

  // ---------- wiring ----------
  const onMove = e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
  const ro = new ResizeObserver(build), io = new IntersectionObserver(e => { vis = e[0].isIntersecting; });
  ro.observe(hero); io.observe(hero); addEventListener('pointermove', onMove, { passive: true });
  build(); raf = requestAnimationFrame(frame);
  return {
    setWind(v) { wind = v; }, setPaused(p) { run = !p; },
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); }
  };
}
