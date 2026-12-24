/* An Event With Us - Christmas & New Year welcome animation
   Add right after the opening <body> tag of index.html (home page only):
   <script src="/assets/christmas-splash.js"></script>
   It stops by itself after END_DATE, so it can stay on the site.
   Also shows a small Santa that follows the mouse on the home page all season.
   Test any time by adding ?xmas=preview to the page address. */
(function () {
  'use strict';

  /* ---------- Easy settings ---------- */
  var CONFIG = {
    START_DATE: '2026-12-20T00:00:00+05:30',
    END_DATE: '2027-01-01T23:59:59+05:30',
    DURATION_MS: 8000,
    EYEBROW: 'An Event With Us wishes you',
    TITLE: 'Merry Christmas',
    SUBTITLE: '& a Happy New Year 2027',
    WISH: 'May your season sparkle with warm lights, loved ones close by, and celebrations worth remembering.',
    SIGNOFF: 'Plan · Create · Celebrate',
    SKIP: 'Enter website'
  };

  /* ---------- When to show ---------- */
  var KEY = 'aewu_xmas_seen_2026';
  var forced = window.AEWU_XMAS_PREVIEW === true || /[?&]xmas=preview\b/.test(location.search);
  var isHome = /^\/(index\.html?)?$/i.test(location.pathname);
  var now = Date.now();
  var inSeason = forced || (isHome && now >= Date.parse(CONFIG.START_DATE) && now <= Date.parse(CONFIG.END_DATE));
  if (!inSeason) return;
  santaCursor();
  if (!forced) {
    try {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, '1');
    } catch (e) { /* storage blocked: still show */ }
  }

  function santaCursor() {
    if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var doc = document.documentElement;
    var st = document.createElement('style');
    st.textContent = '#aewu-santa-cursor{position:fixed;left:0;top:0;z-index:2147483600;pointer-events:none;font-size:30px;line-height:1;opacity:0;transition:opacity .3s;will-change:transform;font-family:"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}' +
      '.aewu-drop{position:fixed;left:0;top:0;z-index:2147483599;pointer-events:none;color:#8fb8ff;text-shadow:0 0 2px #fff,0 0 3px rgba(64,20,97,.45);font-family:"Segoe UI Symbol","DejaVu Sans",sans-serif;animation:aewuDropFall 1.4s ease-in forwards}' +
      '@keyframes aewuDropFall{from{opacity:.95;transform:translate(var(--x),var(--y)) rotate(0)}to{opacity:0;transform:translate(calc(var(--x) + var(--dx)),calc(var(--y) + 70px)) rotate(160deg)}}';
    document.head.appendChild(st);
    var c = document.createElement('div');
    c.id = 'aewu-santa-cursor';
    c.setAttribute('aria-hidden', 'true');
    c.textContent = '\uD83C\uDF85';
    doc.appendChild(c);
    var tx = 0, ty = 0, x = 0, y = 0, on = false, run = false, lastDrop = 0;
    function loop() {
      var dx = tx - x;
      x += dx * 0.2; y += (ty - y) * 0.2;
      var tilt = Math.max(-18, Math.min(18, dx * 0.5));
      c.style.transform = 'translate(' + (x + 14).toFixed(1) + 'px,' + (y + 10).toFixed(1) + 'px) rotate(' + tilt.toFixed(1) + 'deg)';
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) requestAnimationFrame(loop); else run = false;
    }
    function drop(now) {
      if (now - lastDrop < 140) return;
      lastDrop = now;
      var d = document.createElement('span');
      d.className = 'aewu-drop';
      d.setAttribute('aria-hidden', 'true');
      d.textContent = ['\u2744\uFE0E', '\u2745\uFE0E', '\u2746\uFE0E'][Math.floor(Math.random() * 3)];
      d.style.fontSize = (9 + Math.random() * 7).toFixed(0) + 'px';
      d.style.setProperty('--x', (x + 26).toFixed(0) + 'px');
      d.style.setProperty('--y', (y + 38).toFixed(0) + 'px');
      d.style.setProperty('--dx', ((Math.random() - 0.5) * 30).toFixed(0) + 'px');
      doc.appendChild(d);
      setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 1500);
    }
    document.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; c.style.opacity = '1'; if (!x && !y) { x = tx; y = ty; } }
      if (!run) { run = true; requestAnimationFrame(loop); }
      drop(e.timeStamp);
    }, { passive: true });
    doc.addEventListener('mouseleave', function () { on = false; c.style.opacity = '0'; });
  }

  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- Fonts ---------- */
  var font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500;1,600&display=swap';
  document.head.appendChild(font);

  /* ---------- Styles ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '#aewu-x{position:fixed;inset:0;z-index:2147483000;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#fff8ea;text-align:center;cursor:pointer;background:radial-gradient(ellipse at 50% 40%,#5a1f80 0%,#401461 40%,#170526 100%);transition:opacity .9s ease,visibility .9s;font-family:Georgia,"Times New Roman",serif}',
    '#aewu-x.out{opacity:0;visibility:hidden}',
    '#aewu-x canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
    '#aewu-x .lights{position:absolute;top:0;left:0;pointer-events:none;animation:axDrop 1.1s cubic-bezier(.2,.9,.3,1.15) both}',
    '#aewu-x .bulb{animation:axTwinkle 1.6s ease-in-out infinite alternate}',
    '#aewu-x .ground{position:absolute;left:-5%;width:110%;bottom:-1px;height:min(16vh,120px);pointer-events:none;animation:axRiseIn 1.4s .2s both}',
    '#aewu-x .box{position:relative;z-index:2;width:min(88vw,780px);padding:40px 0 20px}',
    '#aewu-x .tree{display:block;width:clamp(120px,22vw,176px);height:auto;margin:0 auto 4px;overflow:visible}',
    '#aewu-x .tinsel{stroke-dashoffset:1;animation:axDraw .9s ease-out forwards}',
    '#aewu-x .tinsel[stroke-dasharray]{stroke-dashoffset:0;opacity:0;animation:axFade .5s ease-out forwards}',
    '#aewu-x .lit{opacity:0;animation:axFade .3s both,axTwinkle 1.2s ease-in-out infinite alternate}',
    '#aewu-x .gift{transform-box:fill-box;transform-origin:50% 100%;animation:axPop .5s cubic-bezier(.2,.9,.3,1.6) both}',
    '#aewu-x .moon{position:absolute;top:clamp(54px,9vh,90px);right:8%;width:clamp(90px,13vw,150px);height:auto;pointer-events:none;animation:axFade 1.5s both}',
    '#aewu-x .santa{position:absolute;top:clamp(70px,13vh,120px);left:0;z-index:1;width:clamp(200px,30vw,340px);pointer-events:none;will-change:transform;animation:axFly 7s .3s cubic-bezier(.4,.1,.5,1) both}',
    '#aewu-x .santa svg{display:block;width:100%;height:auto;overflow:visible;animation:axBob 1.1s ease-in-out infinite alternate}',
    '#aewu-x .legf,#aewu-x .legb{transform-box:fill-box;animation:axLeg .55s ease-in-out infinite alternate}',
    '#aewu-x .legf{transform-origin:0 0}#aewu-x .legb{transform-origin:100% 0;animation-direction:alternate-reverse}',
    '#aewu-x .deer{animation:axBob .55s ease-in-out infinite alternate}',
    '#aewu-x .tier{transform-box:fill-box;transform-origin:50% 100%;animation:axGrow .7s cubic-bezier(.2,.9,.3,1.2) both}',
    '#aewu-x .orn{transform-box:fill-box;transform-origin:center;animation:axPop .45s cubic-bezier(.2,.9,.3,1.6) both}',
    '#aewu-x .tstar{transform-box:fill-box;transform-origin:center;animation:axStar .9s 2.1s cubic-bezier(.2,.9,.3,1.4) both}',
    '#aewu-x .halo{animation:axHalo 1.6s 2.4s ease-in-out infinite alternate both}',
    '#aewu-x .eb{font:600 clamp(11px,2.6vw,13px)/1.5 Arial,Helvetica,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#f4cf7a}',
    '#aewu-x h2{margin:8px 0 0;font:italic 600 clamp(44px,11vw,84px)/1.1 "Playfair Display",Georgia,serif;letter-spacing:-.01em;color:#ffd777;background:linear-gradient(100deg,#e3a531 20%,#fff5d2 50%,#e3a531 80%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}',
    '#aewu-x .sub{margin:4px 0 0;font:italic 500 clamp(18px,4.6vw,26px)/1.3 "Playfair Display",Georgia,serif;color:#fff8ea}',
    '#aewu-x .wish{margin:14px auto 0;max-width:min(30em,100%);font-size:clamp(15px,3.7vw,18px);line-height:1.6;color:#f1e4f7}',
    '#aewu-x .sign{margin-top:18px;font:600 clamp(10px,2.4vw,12px)/1.5 Arial,Helvetica,sans-serif;letter-spacing:.26em;text-transform:uppercase;color:#f4cf7a}',
    '#aewu-x .eb,#aewu-x h2,#aewu-x .sub,#aewu-x .wish,#aewu-x .sign{animation:axRise .9s both}',
    '#aewu-x .eb{animation-delay:2.2s}#aewu-x h2{animation:axRise .9s 2.5s both,axShine 3.4s 3.3s linear infinite}#aewu-x .sub{animation-delay:2.9s}#aewu-x .wish{animation-delay:3.2s}#aewu-x .sign{animation-delay:3.5s}',
    '#aewu-x button{position:absolute;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:3;min-height:44px;padding:0 18px;border:1px solid rgba(244,207,122,.7);border-radius:999px;background:rgba(23,5,38,.6);color:#fff8ea;font:600 13px Arial,Helvetica,sans-serif;letter-spacing:.03em;cursor:pointer}',
    '#aewu-x button:hover{background:#f4cf7a;color:#2a0d42}',
    '#aewu-x button:focus-visible{outline:2px solid #fff;outline-offset:3px}',
    '@keyframes axDraw{to{stroke-dashoffset:0}}',
    '@keyframes axFade{from{opacity:0}to{opacity:1}}',
    '@keyframes axFly{0%{transform:translate(-110%,60px) rotate(-4deg)}50%{transform:translate(calc(50vw - 50%),0) rotate(-6deg)}100%{transform:translate(100vw,-70px) rotate(-9deg)}}',
    '@keyframes axBob{from{transform:translateY(-2px)}to{transform:translateY(2px)}}',
    '@keyframes axLeg{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}',
    '@keyframes axRise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
    '@keyframes axRiseIn{from{transform:translateY(100%)}to{transform:none}}',
    '@keyframes axDrop{from{transform:translateY(-100%)}to{transform:none}}',
    '@keyframes axGrow{from{opacity:0;transform:scale(.2,0)}to{opacity:1;transform:none}}',
    '@keyframes axPop{from{opacity:0;transform:scale(0)}to{opacity:1;transform:none}}',
    '@keyframes axStar{from{opacity:0;transform:scale(0) rotate(-180deg)}to{opacity:1;transform:none}}',
    '@keyframes axSpin{0%,80%{transform:none}100%{transform:rotate(72deg)}}',
    '@keyframes axHalo{from{opacity:.35}to{opacity:.95}}',
    '@keyframes axTwinkle{from{opacity:1}to{opacity:.45}}',
    '@keyframes axShine{to{background-position:-220% 0}}',
    '@media (max-height:600px){#aewu-x .box{padding-top:14px}#aewu-x .tree{width:84px}#aewu-x .moon{width:70px;top:12px}#aewu-x .santa{width:170px;top:20px}#aewu-x h2{font-size:42px}#aewu-x .wish{margin-top:8px}#aewu-x .sign{margin-top:8px}}',
    '@media (max-height:600px) and (orientation:landscape){#aewu-x .lights{display:none}}',
    '@media (prefers-reduced-motion:reduce){#aewu-x *{animation:none!important}#aewu-x .santa{transform:translate(calc(92vw - 100% - 13vw),-30px) rotate(-6deg)}#aewu-x .tinsel{stroke-dashoffset:0}#aewu-x .tinsel[stroke-dasharray],#aewu-x .lit{opacity:1}}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- Pictures ---------- */
  function rng(seed) { return function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }; }

  function tree() {
    var R = rng(7), cx = 80;
    var tiers = [[10, 60, 30], [30, 90, 42], [52, 122, 54], [76, 156, 66], [100, 188, 78]];
    var s = '<svg class="tree" viewBox="0 0 160 214" aria-hidden="true"><defs>' +
      '<linearGradient id="axLeaf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3aa86a"/><stop offset=".45" stop-color="#1f7f4b"/><stop offset="1" stop-color="#0b4428"/></linearGradient>' +
      '<radialGradient id="axStarGlow"><stop offset="0" stop-color="#fff1b8" stop-opacity=".95"/><stop offset="1" stop-color="#fff1b8" stop-opacity="0"/></radialGradient>';
    var lc = ['#ffe9a8', '#ff6b5e', '#ffd45e', '#8fd0ff'];
    lc.forEach(function (c, i) { s += '<radialGradient id="axL' + i + '"><stop offset="0" stop-color="' + c + '" stop-opacity=".95"/><stop offset=".35" stop-color="' + c + '" stop-opacity=".45"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; });
    s += '</defs><rect x="72" y="182" width="16" height="16" rx="2" fill="#6b3a1e"/>';

    function tierPath(ty, by, hw) {
      var n = Math.max(4, Math.round(hw / 9)), w = (2 * hw) / n, h = by - ty;
      var d = 'M' + cx + ' ' + ty + 'Q' + (cx + hw * 0.42) + ' ' + (ty + h * 0.62) + ' ' + (cx + hw) + ' ' + (by - 3);
      for (var j = 0; j < n; j++) {
        var x1 = cx + hw - (j + 1) * w, mx = x1 + w / 2;
        d += 'Q' + mx.toFixed(1) + ' ' + (by + 5 + (j % 2) * 2) + ' ' + x1.toFixed(1) + ' ' + (by - 3);
      }
      return d + 'Q' + (cx - hw * 0.42) + ' ' + (ty + h * 0.62) + ' ' + cx + ' ' + ty + 'Z';
    }
    for (var i = tiers.length - 1; i >= 0; i--) {
      var t = tiers[i], d = tierPath(t[0], t[1], t[2]);
      s += '<g class="tier" style="animation-delay:' + (0.2 + (tiers.length - 1 - i) * 0.18).toFixed(2) + 's">' +
        '<path d="' + d + '" transform="translate(0 5)" fill="#062a17" opacity=".6"/>' +
        '<path d="' + d + '" fill="url(#axLeaf)"/>';
      var n = Math.max(4, Math.round(t[2] / 9)), w = (2 * t[2]) / n;
      for (var j = 0; j < n; j++) {
        var mx = cx + t[2] - (j + .5) * w, lean = mx < cx ? 2.5 : -2.5;
        s += '<path d="M' + mx.toFixed(1) + ' ' + (t[1] + 3) + 'l' + lean + ' -9M' + (mx - 3).toFixed(1) + ' ' + (t[1] + 1) + 'l' + lean + ' -7" stroke="' + (mx < cx ? '#5cc98c' : '#2c8a57') + '" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>';
      }
      s += '</g>';
    }
    /* tinsel garlands */
    [[1, 0.55], [2, 0.5], [3, 0.5], [4, 0.45]].forEach(function (g, i) {
      var t = tiers[g[0]], y = t[0] + (t[1] - t[0]) * g[1], hw = t[2] * g[1] * 0.95;
      var d = 'M' + (cx - hw) + ' ' + (y - 3) + 'Q' + cx + ' ' + (y + 14) + ' ' + (cx + hw) + ' ' + (y + 2);
      var dl = (1.25 + i * 0.15).toFixed(2) + 's';
      s += '<path class="tinsel" pathLength="1" style="animation-delay:' + dl + '" d="' + d + '" fill="none" stroke="#e7b53c" stroke-width="1.6"/>' +
        '<path class="tinsel" pathLength="1" style="animation-delay:' + dl + '" d="' + d + '" fill="none" stroke="#fff0b3" stroke-width="3" stroke-dasharray=".001 .035" stroke-linecap="round"/>';
    });
    function spot(t, f) {
      var y = t[0] + (t[1] - t[0]) * (0.3 + R() * 0.62);
      var half = t[2] * ((y - t[0]) / (t[1] - t[0])) * 0.8;
      return [cx + (R() * 2 - 1) * half, y];
    }
    /* baubles */
    var bc = ['#d7263d', '#f2c14e', '#e8e4f0', '#d7263d', '#7b3fa6'];
    for (var b = 0; b < 13; b++) {
      var t = tiers[1 + (b % 4)], p = spot(t), c = bc[b % bc.length];
      s += '<g class="orn" style="animation-delay:' + (1.5 + b * 0.05).toFixed(2) + 's"><rect x="' + (p[0] - 1.2).toFixed(1) + '" y="' + (p[1] - 5.6).toFixed(1) + '" width="2.4" height="1.8" fill="#c9a44a"/>' +
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4" fill="' + c + '"/>' +
        '<circle cx="' + (p[0] - 1.3).toFixed(1) + '" cy="' + (p[1] - 1.3).toFixed(1) + '" r="1.1" fill="#fff" opacity=".85"/></g>';
    }
    /* fairy lights */
    for (var l = 0; l < 30; l++) {
      var t = tiers[l % 5], p = spot(t), k = l % 4;
      s += '<g class="lit" style="animation-delay:' + (1.9 + l * 0.03).toFixed(2) + 's,' + (R() * 1.5).toFixed(2) + 's"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5" fill="url(#axL' + k + ')"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="1.3" fill="#fff"/></g>';
    }
    /* star */
    s += '<circle class="halo" cx="80" cy="10" r="22" fill="url(#axStarGlow)"/>' +
      '<g class="tstar"><path d="M80 -2l3.8 8 8.8 1-6.5 6 1.8 8.7L80 17.3l-7.9 4.4 1.8-8.7-6.5-6 8.8-1z" fill="#ffd45e" stroke="#fff3c4" stroke-width=".8"/></g>';
    /* gifts */
    function gift(x, y, w, h, c, r, dl) {
      return '<g class="gift" style="animation-delay:' + dl + 's"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + c + '"/>' +
        '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="4" fill="#000" opacity=".12"/>' +
        '<rect x="' + (x + w / 2 - 2) + '" y="' + y + '" width="4" height="' + h + '" fill="' + r + '"/>' +
        '<rect x="' + x + '" y="' + (y + h / 2 - 2) + '" width="' + w + '" height="4" fill="' + r + '"/>' +
        '<path d="M' + (x + w / 2) + ' ' + y + 'q-8 -8 -9 -1q1 4 9 1q8 -8 9 -1q-1 4 -9 1" fill="' + r + '"/></g>';
    }
    s += gift(30, 184, 30, 24, '#c8323a', '#f4cf7a', 2.3) + gift(98, 188, 28, 20, '#e7b53c', '#c8323a', 2.4) + gift(62, 194, 26, 16, '#efe8f7', '#7b3fa6', 2.5);
    return s + '</svg>';
  }

  function santa() {
    var C = '#1a0a2a';
    function deer(x, y, i) {
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="deer" style="animation-delay:-' + (i * 0.12).toFixed(2) + 's">' +
        '<g class="legf" style="animation-delay:-' + (i * 0.12).toFixed(2) + 's"><path d="M27 19l8 4 3-1M25 20l5 7" stroke="' + C + '" stroke-width="2.2" stroke-linecap="round" fill="none"/></g>' +
        '<g class="legb" style="animation-delay:-' + (i * 0.12).toFixed(2) + 's"><path d="M11 19l-9 3-3-1M13 20l-6 7" stroke="' + C + '" stroke-width="2.2" stroke-linecap="round" fill="none"/></g>' +
        '<ellipse cx="18" cy="16" rx="12.5" ry="5.6" fill="' + C + '"/><path d="M25 13l6-8 4 1-5 11z" fill="' + C + '"/>' +
        '<path d="M31 4q4-2 8 1l1 2.5q-4 1-8-.5z" fill="' + C + '"/><path d="M6 14l-4-2 1 3z" fill="' + C + '"/>' +
        '<path d="M32 4l-2-7M31 0l-3-2M33.5 4l2-7M35 0l3-2" stroke="' + C + '" stroke-width="1.3" stroke-linecap="round" fill="none"/>' +
        (i === 3 ? '<circle cx="40.3" cy="6.3" r="1.8" fill="#ff3b30"/><circle cx="40.3" cy="6.3" r="4" fill="#ff3b30" opacity=".35"/>' : '') +
        '</g></g>';
    }
    var pos = [[112, 30], [160, 24], [208, 18], [256, 12]];
    var s = '<div class="santa" aria-hidden="true"><svg viewBox="-4 -6 310 82" overflow="visible" style="filter:drop-shadow(0 0 1.2px #ffd45e) drop-shadow(0 0 6px rgba(255,212,94,.55))">';
    var reins = 'M54 34';
    pos.forEach(function (p) { reins += 'L' + (p[0] + 12) + ' ' + (p[1] + 14); });
    s += '<path d="' + reins + '" stroke="#f4cf7a" stroke-width="1" fill="none" opacity=".85"/>';
    pos.forEach(function (p, i) { s += deer(p[0], p[1], i); });
    s += '<g class="sleigh">' +
      '<circle cx="26" cy="30" r="11" fill="' + C + '"/><path d="M22 20l4-5 4 5z" fill="' + C + '"/>' +
      '<circle cx="45" cy="34" r="10.5" fill="' + C + '"/><circle cx="48" cy="20" r="5.6" fill="' + C + '"/>' +
      '<path d="M43 18q5-15 18-6l4 3-3 2-13-1z" fill="' + C + '"/><circle cx="65" cy="17" r="2.8" fill="#fff"/>' +
      '<path d="M52 30l6 3" stroke="' + C + '" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="M14 58q-9-22 3-27h11q8 15 30 15h22q6-2 8-15l6 1q3 17-6 26z" fill="' + C + '" stroke="#f4cf7a" stroke-width=".9"/>' +
      '<path d="M28 58v8M70 58v8" stroke="' + C + '" stroke-width="2.4"/>' +
      '<path d="M6 66h86q10 0 10-9" fill="none" stroke="#f4cf7a" stroke-width="2.4" stroke-linecap="round"/>' +
      '</g></svg></div>';
    return s;
  }

  function moon() {
    return '<svg class="moon" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="axMoonGlow"><stop offset=".45" stop-color="#fff1c9" stop-opacity=".5"/><stop offset="1" stop-color="#fff1c9" stop-opacity="0"/></radialGradient></defs>' +
      '<circle cx="50" cy="50" r="50" fill="url(#axMoonGlow)"/><circle cx="50" cy="50" r="27" fill="#fff4d6"/>' +
      '<circle cx="42" cy="44" r="5" fill="#eadcb5" opacity=".7"/><circle cx="58" cy="58" r="3.5" fill="#eadcb5" opacity=".7"/><circle cx="57" cy="40" r="2.5" fill="#eadcb5" opacity=".6"/></svg>';
  }

  function lights() {
    var w = window.innerWidth;
    var swags = w < 640 ? 2 : 4;
    var swagW = w / swags;
    var dip = Math.min(46, swagW * 0.16);
    var colors = ['#ff5a4e', '#ffd45e', '#5fd38d', '#7cc4ff', '#ff9ad0'];
    var gap = w < 640 ? 34 : 44;
    var s = '<svg class="lights" width="' + w + '" height="' + (dip + 40) + '" aria-hidden="true">';
    for (var k = 0; k < swags; k++) {
      var x0 = k * swagW, x1 = x0 + swagW;
      s += '<path d="M' + x0 + ' 2Q' + (x0 + swagW / 2) + ' ' + (2 + dip * 2) + ' ' + x1 + ' 2" fill="none" stroke="#1d0a2c" stroke-width="2"/>';
      var n = Math.max(3, Math.round(swagW / gap));
      for (var i = 1; i < n; i++) {
        var t = i / n;
        var x = x0 + t * swagW;
        var y = 2 + 4 * dip * t * (1 - t);
        var c = colors[(k * n + i) % colors.length];
        var d = ((k * n + i) % 7 * 0.23).toFixed(2);
        s += '<g class="bulb" style="animation-delay:' + d + 's"><circle cx="' + x.toFixed(1) + '" cy="' + (y + 11).toFixed(1) + '" r="11" fill="' + c + '" opacity=".22"/>' +
          '<rect x="' + (x - 2.5).toFixed(1) + '" y="' + (y + 1).toFixed(1) + '" width="5" height="4" fill="#3b2a12"/>' +
          '<ellipse cx="' + x.toFixed(1) + '" cy="' + (y + 10).toFixed(1) + '" rx="4.6" ry="6.4" fill="' + c + '"/></g>';
      }
    }
    return s + '</svg>';
  }

  function ground() {
    return '<svg class="ground" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 70Q140 30 300 62T620 56T1000 50V120H0Z" fill="#e9e0f2" opacity=".35"/>' +
      '<path d="M0 92Q180 58 380 86T760 80T1000 76V120H0Z" fill="#fbf8ff"/></svg>';
  }

  var el = document.createElement('div');
  el.id = 'aewu-x';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', CONFIG.TITLE + ' from An Event With Us');
  el.innerHTML = moon() + '<canvas aria-hidden="true"></canvas>' + santa() + lights() + ground() +
    '<div class="box">' + tree() +
    '<div class="eb">' + CONFIG.EYEBROW + '</div>' +
    '<h2>' + CONFIG.TITLE + '</h2>' +
    '<p class="sub">' + CONFIG.SUBTITLE + '</p>' +
    '<p class="wish">' + CONFIG.WISH + '</p>' +
    '<div class="sign">' + CONFIG.SIGNOFF + '</div></div>' +
    '<button type="button">' + CONFIG.SKIP + ' &rarr;</button>';

  var prevOverflow = root.style.overflow;
  root.style.overflow = 'hidden';
  root.appendChild(el);

  /* ---------- Snowfall ---------- */
  var canvas = el.querySelector('canvas');
  var ctx = canvas.getContext('2d');
  var raf = 0;
  var running = !!ctx;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0;
  function size() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener('resize', size);

  var flakes = [];
  var GLYPHS = ['\u2744\uFE0E', '\u2745\uFE0E', '\u2746\uFE0E'];
  var count = W < 640 ? 45 : 85;
  for (var i = 0; i < count; i++) {
    var depth = Math.random();
    flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 0.8 + depth * 2.6, size: 8 + depth * 16, g: GLYPHS[i % 3], rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.02, vy: 0.3 + depth * 1, sway: Math.random() * 6.3, a: 0.35 + depth * 0.55 });
  }
  var sparkles = [], trail = [];
  var sleigh = el.querySelector('.sleigh');
  function frame(t) {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(160,190,255,.7)';
    ctx.shadowBlur = 4;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy;
      f.x += Math.sin(t / 1400 + f.sway) * 0.35 * f.r * 0.5;
      f.rot += f.vr;
      if (f.y > H + 20) { f.y = -20; f.x = Math.random() * W; }
      ctx.globalAlpha = f.a;
      ctx.save();
      ctx.translate(f.x, f.y); ctx.rotate(f.rot);
      ctx.font = f.size.toFixed(0) + 'px "Segoe UI Symbol","Apple Symbols","DejaVu Sans",sans-serif';
      ctx.fillText(f.g, 0, 0);
      ctx.restore();
    }
    ctx.shadowBlur = 0;
    if (Math.random() < 0.12) sparkles.push({ x: Math.random() * W, y: Math.random() * H * 0.8, life: 1 });
    if (sleigh) {
      var b = sleigh.getBoundingClientRect();
      if (b.right > 0 && b.left < W) for (var q = 0; q < 3; q++) trail.push({ x: b.left + b.width * 0.04 + Math.random() * 6, y: b.top + b.height * 0.78 + Math.random() * 6, vx: -0.4 - Math.random() * 0.6, vy: 0.2 + Math.random() * 0.5, life: 1 });
    }
    for (var m = trail.length - 1; m >= 0; m--) {
      var p = trail[m];
      p.x += p.vx; p.y += p.vy; p.life -= 0.018;
      if (p.life <= 0) { trail.splice(m, 1); continue; }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = m % 3 ? '#ffd45e' : '#fff6d6';
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 * p.life + 0.4, 0, 6.3); ctx.fill();
    }
    for (var k = sparkles.length - 1; k >= 0; k--) {
      var s = sparkles[k];
      s.life -= 0.025;
      if (s.life <= 0) { sparkles.splice(k, 1); continue; }
      var len = 5 * Math.sin(s.life * Math.PI);
      ctx.globalAlpha = s.life;
      ctx.strokeStyle = '#ffe9a8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(s.x - len, s.y); ctx.lineTo(s.x + len, s.y);
      ctx.moveTo(s.x, s.y - len); ctx.lineTo(s.x, s.y + len);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  if (running && !reduced) raf = requestAnimationFrame(frame);
  else if (running) { frame(0); running = false; }

  /* ---------- Closing ---------- */
  var closed = false;
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    el.classList.add('out');
    root.style.overflow = prevOverflow;
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', size);
    setTimeout(function () {
      running = false;
      cancelAnimationFrame(raf);
      if (el.parentNode) el.parentNode.removeChild(el);
      if (css.parentNode) css.parentNode.removeChild(css);
    }, 950);
  }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter') close(); }
  var timer = setTimeout(close, CONFIG.DURATION_MS);
  el.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
})();
