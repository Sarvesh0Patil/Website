/* travels.js: scroll-driven trail map for travels.html
   ─────────────────────────────────────────────────────────
   To add photos to a place, list their paths in its photos array, e.g.
     photos: ['assets/travel/Germany/berlin1.jpg', 'assets/travel/Germany/berlin2.jpg']
   Keep photos about 1600 px on the long edge so the page stays light.
   To add a place, add one entry: name, country, lon, lat, mark, line, photos. */
(function () {
  var PLACES = [
    { name: 'Zürich', country: 'Switzerland', lon: 8.54, lat: 47.37, mark: 'matterhorn',
      line: 'Trams, cobblestone lanes, and mountains on the horizon. On weekends I escaped into the Alps.', photos: [] },
    { name: 'Venice & Burano', country: 'Italy', lon: 12.33, lat: 45.44, mark: 'rialto',
      line: 'I got lost in the Venetian alleyways, and it was the best kind of lost.',
      photos: ['assets/travel/Italy/sarvesh-patil-venice.jpg', 'assets/travel/Italy/sarvesh-patil-burano.jpg'] },
    { name: 'Pisa', country: 'Italy', lon: 10.40, lat: 43.72, mark: 'pisa',
      line: 'The Leaning Tower, in person.', photos: ['assets/travel/Italy/sarvesh-patil-pisa.jpg'] },
    { name: 'Rome', country: 'Italy', lon: 12.50, lat: 41.90, mark: 'colosseum',
      line: "The Colosseum is staggering in person. Photographs don't capture the scale.",
      photos: ['assets/travel/Italy/sarvesh-patil-rome-colosseum.jpg'] },
    { name: 'Évora', country: 'Portugal', lon: -7.91, lat: 38.57, mark: 'parachute',
      line: 'Skydive Portugal: jumping out of a plane at 14,000 feet is something I will never forget.',
      photos: ['assets/travel/Portugal/sarvesh-patil-skydive-portugal-2.jpg', 'assets/travel/Portugal/sarvesh-patil-skydive-portugal-1.jpg'] },
    { name: 'Lisbon', country: 'Portugal', lon: -9.14, lat: 38.72, mark: 'belem',
      line: "Portugal felt like Europe's best-kept secret.", photos: ['assets/travel/Portugal/sarvesh-patil-lisbon.jpg'] },
    { name: 'Madrid', country: 'Spain', lon: -3.70, lat: 40.42, mark: 'crown',
      line: 'Rowing boats on the lake in Retiro Park, and royal treasures.',
      photos: ['assets/travel/Spain/sarvesh-patil-madrid-retiro-park.jpg', 'assets/travel/Spain/sarvesh-patil-madrid.jpg'] },
    { name: 'Spanish coast', country: 'Spain', lon: -0.45, lat: 39.1, mark: 'coast',
      line: 'Spanish culture runs on a different clock: dinner at 10 pm, tapas until midnight.',
      photos: ['assets/travel/Spain/sarvesh-patil-spanish-coast.jpg', 'assets/travel/Spain/sarvesh-patil-spain-beach.jpg'] },
    { name: 'Barcelona', country: 'Spain', lon: 2.17, lat: 41.39, mark: 'sagrada',
      line: 'Standing inside the Sagrada Família was one of the most disorienting and beautiful experiences of my life.', photos: [] },
    { name: 'Paris', country: 'France', lon: 2.35, lat: 48.86, mark: 'eiffel',
      line: 'Every cliché about Paris is true, and none of it prepares you for the actual thing.',
      photos: ['assets/travel/France/sarvesh-patil-paris-3.jpg', 'assets/travel/France/sarvesh-patil-paris-2.jpg', 'assets/travel/France/sarvesh-patil-paris-1.jpg'] },
    { name: 'Munich', country: 'Germany', lon: 11.58, lat: 48.14, mark: 'domes',
      line: 'The English Garden is vast and somehow feels like a secret.', photos: [] },
    { name: 'Berlin', country: 'Germany', lon: 13.40, lat: 52.52, mark: 'gate',
      line: 'History here is physical and present.', photos: [] }
  ];
  var HOME = { name: 'Mumbai', country: 'India', line: 'India is twenty countries in one.', photos: [] };

  /* Landmark drawings: flat SVG layers that read as 3D once they stand up */
  var MARKS = {
    matterhorn: '<path class="d" d="M6 78 30 8l26 70Z"/><path class="s" d="M30 8 56 78H38Z"/><path class="w" d="M30 8 24 26l6-4 5 5 3-5Z"/>',
    rialto: '<path class="s" d="M4 70h56v8H4Z"/><path class="d" d="M4 70Q32 34 60 70"/><path class="s" d="M18 56h28v-8H18Z"/><path class="l" d="M10 64q22-24 44 0"/><path class="l" d="M2 80q10-4 20 0t20 0 20 0"/>',
    pisa: '<g transform="rotate(8 32 78)"><path class="d" d="M20 78h24V18H20Z"/><path class="s" d="M38 78h6V18h-6Z"/><path class="s" d="M22 18h20v-8H22Z"/><path class="l" d="M20 30h24M20 42h24M20 54h24M20 66h24"/></g>',
    colosseum: '<path class="d" d="M2 78V34q30-14 60 0v44Z"/><path class="s" d="M46 30q10 2 16 4v44H46Z"/><path class="l" d="M8 46h48M8 60h48M14 78v-8a4 4 0 0 1 8 0v8M28 78v-8a4 4 0 0 1 8 0v8M42 78v-8a4 4 0 0 1 8 0v8M14 56v-5a3 3 0 0 1 6 0v5M28 56v-5a3 3 0 0 1 6 0v5M42 56v-5a3 3 0 0 1 6 0v5"/>',
    parachute: '<path class="s" d="M6 30Q32-4 58 30Z"/><path class="d" d="M6 30q8-8 13 0 6-8 13 0 6-8 13 0 6-8 13 0"/><path class="l" d="M6 30l24 30M58 30 34 60M19 30l11 30M45 30 34 60"/><path class="w" d="M28 58h8v12h-8Z"/>',
    belem: '<path class="d" d="M18 78h28V30H18Z"/><path class="s" d="M40 78h6V30h-6Z"/><path class="s" d="M14 30h36v-6H14Z"/><path class="d" d="M24 24h16V12H24Z"/><path class="l" d="M32 12V4M22 46h20M22 60h20"/>',
    crown: '<path class="d" d="M8 70 4 26l16 18 12-28 12 28 16-18-4 44Z"/><path class="s" d="M8 70h48v8H8Z"/><circle class="w" cx="32" cy="14" r="3"/><circle class="w" cx="4" cy="24" r="2.5"/><circle class="w" cx="60" cy="24" r="2.5"/>',
    coast: '<circle class="s" cx="40" cy="24" r="10"/><path class="l" d="M20 78V40M20 40q-14-4-16 4M20 40q14-6 18 2M20 40q-8-12-16-10M20 40q8-12 16-8"/><path class="d" d="M0 72q8-6 16 0t16 0 16 0 16 0v8H0Z"/>',
    sagrada: '<path class="d" d="M6 78V36l6-26 6 26v42ZM20 78V28l6-24 6 24v50ZM34 78V28l6-24 6 24v50ZM48 78V36l6-26 6 26v42Z"/><path class="l" d="M12 40v30M26 34v36M40 34v36M54 40v30"/>',
    eiffel: '<path class="d" d="M32 2 26 34h12Z"/><path class="d" d="M24 34h16l10 44h-9q-9-20-18 0h-9Z"/><path class="s" d="M38 34h2l10 44h-6Z"/><path class="l" d="M22 44h20M18 60h28"/>',
    domes: '<path class="d" d="M8 78V30h16v48ZM40 78V30h16v48Z"/><path class="s" d="M8 30q8-22 16 0ZM40 30q8-22 16 0Z"/><path class="s" d="M24 78V50h16v28Z"/><path class="l" d="M16 12V6M48 12V6"/>',
    gate: '<path class="s" d="M2 30h60v-8H2Z"/><path class="d" d="M6 78V30h7v48ZM20 78V30h7v48ZM37 78V30h7v48ZM51 78V30h7v48Z"/><path class="s" d="M24 22h16l-4-10H28Z"/>',
    gateway: '<path class="d" d="M6 78V24h52v54H40V48a8 8 0 0 0-16 0v30Z"/><path class="s" d="M6 24h52v-8H6Z"/><path class="w" d="M14 16v-6h4v6ZM46 16v-6h4v6Z"/>'
  };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canAnimate = !reduce && 'IntersectionObserver' in window;
  var $ = function (id) { return document.getElementById(id); };
  var y = $('year'); if (y) y.textContent = new Date().getFullYear();
  $('placeCount').textContent = PLACES.length + 1;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Map projection: Mercator, lon -15..25, lat 35.6..55, on a 1000 x 700 sheet (matches travels-map.js) */
  var LON0 = -15, S = 1000 / (40 * Math.PI / 180);
  function mercY(lat) { return Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)); }
  var YT = mercY(55);
  function xy(lon, lat) { return [(lon - LON0) * Math.PI / 180 * S, (YT - mercY(lat)) * S]; }

  /* Draw the sheet */
  var g = '<defs><radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".65"/></radialGradient>' +
    '<linearGradient id="fx" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".06" stop-color="#fff"/><stop offset=".94" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
    '<linearGradient id="fy" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".07" stop-color="#fff"/><stop offset=".93" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
    '<mask id="edgeY"><rect width="1000" height="700" fill="url(#fy)"/></mask><mask id="edge"><rect width="1000" height="700" fill="url(#fx)" mask="url(#edgeY)"/></mask></defs>';
  for (var sy = 20; sy < 700; sy += 22) g += '<path class="tv-sea-lines" d="M0 ' + sy + ' q 25 -4 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0"/>';
  for (var lo = -10; lo <= 20; lo += 5) { var gx = xy(lo, 0)[0]; g += '<path class="tv-grid" d="M' + gx + ' 0V700"/>'; }
  for (var la = 40; la <= 52; la += 4) { var gy = xy(0, la)[1]; g += '<path class="tv-grid" d="M0 ' + gy + 'H1000"/>'; }
  var M = window.TV_MAP || { land: '', lakes: '', borders: '' };
  g += '<g mask="url(#edge)"><path class="tv-land-glow" d="' + M.land + '"/><path class="tv-land" d="' + M.land + '"/><path class="tv-lake" d="' + M.lakes + '"/><path class="tv-border" d="' + M.borders + '"/></g>';
  g += '<text class="tv-label" x="34" y="380">ATLANTIC</text><text class="tv-label" x="440" y="615">MEDITERRANEAN</text>';
  g += '<text class="tv-cart" x="392" y="44">Sarvesh\'s Europe</text><text class="tv-cart-s" x="392" y="66">FEB – JUN 2026 · ETH ZURICH EXCHANGE</text>';
  g += '<g transform="translate(62 636)" opacity=".5"><circle r="30" fill="none" stroke="#C9974A"/><path d="M0-40 6 0 0 40-6 0Z" fill="#C9974A"/><path d="M-40 0 0 5 40 0 0-5Z" fill="#C9974A" opacity=".5"/><text y="-46" text-anchor="middle" class="tv-cart-s">N</text></g>';

  /* Trail: from home (off the sheet, bottom right) through every place, in loose curves */
  var pts = [[1040, 760]].concat(PLACES.map(function (p) { return xy(p.lon, p.lat); }));
  var d = 'M' + pts[0];
  for (var i = 1; i < pts.length; i++) {
    var a = pts[i - 1], b = pts[i], cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
    var bend = (i % 2 ? 0.22 : -0.22);
    d += ' Q' + (cx - dy * bend).toFixed(1) + ',' + (cy + dx * bend).toFixed(1) + ' ' + b[0].toFixed(1) + ',' + b[1].toFixed(1);
  }
  g += '<path class="tv-route" id="route" d="' + d + '"/><g id="steps"></g>';
  g += '<g id="walker" class="tv-walker"><circle r="13" fill="rgba(201,151,74,.18)"/><circle cy="-9" r="3.2" fill="#F0EDE8"/><path d="M0-5v8l-4 7M0 3l4 7M-5-2l5 1 5-1" stroke="#F0EDE8" stroke-width="2" fill="none" stroke-linecap="round"/></g>';
  g += '<rect width="1000" height="700" fill="url(#vig)" pointer-events="none"/>';
  var svg = $('mapSvg'); svg.innerHTML = g;

  var route = $('route'), L = route.getTotalLength();
  /* Where along the trail each place sits */
  var at = pts.map(function (p) {
    var best = 0, bd = 1e12;
    for (var s = 0; s <= L; s += 3) { var q = route.getPointAtLength(s), e = (q.x - p[0]) * (q.x - p[0]) + (q.y - p[1]) * (q.y - p[1]); if (e < bd) { bd = e; best = s; } }
    return best;
  });

  /* Footsteps from Zürich on; the flight from home is a dashed line */
  var stepsHtml = '', steps = [], gap = 15, k = 0;
  for (var s = at[1] + gap; s < L; s += gap, k++) {
    var p = route.getPointAtLength(s), q = route.getPointAtLength(Math.min(L, s + 1));
    var ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + 90, off = k % 2 ? 4 : -4;
    stepsHtml += '<g class="tv-step" opacity="0" transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + ang.toFixed(0) + ') translate(' + off + ' 0)"><ellipse rx="2" ry="3.4"/><circle cy="-5.2" r="1.3"/></g>';
    steps.push(s);
  }
  $('steps').innerHTML = stepsHtml;
  var stepEls = [].slice.call(document.querySelectorAll('.tv-step'));
  var flight = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  var fp = route.getPointAtLength(at[1]);
  flight.setAttribute('class', 'tv-flight'); flight.setAttribute('d', 'M' + pts[0] + ' Q 980,420 ' + fp.x + ',' + fp.y);
  svg.insertBefore(flight, route);

  /* Landmarks on the map */
  function lm(mark) { return '<span class="tv-lm"><svg viewBox="0 0 64 80">' + MARKS[mark] + '</svg></span><span class="tv-base"></span>'; }
  $('marks').innerHTML = PLACES.map(function (p, i) {
    var q = xy(p.lon, p.lat);
    return '<button class="tv-mark" type="button" data-i="' + i + '" style="left:' + (q[0] / 10) + '%;top:' + (q[1] / 7) + '%" aria-label="' + esc(p.name) + ', ' + esc(p.country) + (p.photos.length ? ': show photos' : '') + '">' + lm(p.mark) + '<span class="tv-name">' + esc(p.name) + '</span></button>';
  }).join('');
  var markEls = [].slice.call(document.querySelectorAll('.tv-mark'));

  /* Keep landmarks pinned to their spot on the map sheet at any screen size */
  var mapBox = $('map'), view = { k: 1, ox: 0, oy: 0, w: 1000, h: 700 };
  function layout() {
    var w = mapBox.clientWidth, h = mapBox.clientHeight, k = Math.min(w / 1000, h / 700);
    view = { k: k, ox: (w - 1000 * k) / 2, oy: (h - 700 * k) / 2, w: w, h: h };
    markEls.forEach(function (m, i) {
      var q = xy(PLACES[i].lon, PLACES[i].lat);
      m.style.left = (view.ox + q[0] * k) + 'px';
      m.style.top = (view.oy + q[1] * k) + 'px';
    });
  }
  function toPx(i) { var q = xy(PLACES[i].lon, PLACES[i].lat); return [view.ox + q[0] * view.k, view.oy + q[1] * view.k]; }
  layout();
  window.addEventListener('resize', function () { layout(); if (popEl) placePop(popEl, popFor, true); });

  /* Photos rise out of a city when the walker reaches it, into open space on the map */
  var popEl = null, popFor = -1, popTimer = 0;
  function placePop(el, i, now) {
    var c = toPx(i), w = view.w, h = view.h, portrait = w < h * 0.95;
    var pw = Math.min(portrait ? w * 0.62 : w * 0.42, 440), ph = pw * 0.78 + 34;
    var tx, ty;
    if (portrait) {
      tx = w / 2;
      ty = c[1] > h / 2 ? Math.max(ph / 2 + 10, view.oy / 2) : Math.min(h - ph / 2 - 10, h - view.oy / 2);
      if (Math.abs(ty - c[1]) < ph / 2 + 30) ty = c[1] > h / 2 ? ph / 2 + 10 : h - ph / 2 - 10;
    } else {
      tx = c[0] > w / 2 ? Math.max(pw / 2 + 16, c[0] - pw / 2 - 90) : Math.min(w - pw / 2 - 16, c[0] + pw / 2 + 90);
      ty = Math.max(ph / 2 + 16, Math.min(h - ph / 2 - 16, c[1]));
    }
    el.style.width = pw + 'px';
    el.style.left = tx + 'px'; el.style.top = ty + 'px';
    el.style.setProperty('--dx', (c[0] - tx) + 'px');
    el.style.setProperty('--dy', (c[1] - ty) + 'px');
    if (now) el.classList.add('in');
  }
  function hidePop() {
    clearTimeout(popTimer);
    if (!popEl) return;
    var el = popEl; popEl = null; popFor = -1;
    el.classList.remove('in');
    setTimeout(function () { el.remove(); }, 600);
  }
  function showPop(i) {
    hidePop();
    var p = PLACES[i];
    if (!p || !p.photos.length) return;
    popTimer = setTimeout(function () {
      var el = document.createElement('button');
      el.type = 'button'; el.className = 'tv-pop';
      el.setAttribute('aria-label', 'Open the photos from ' + p.name);
      el.innerHTML = '<span class="tv-pop-stack">' + p.photos.slice(0, 3).map(function (src, j) {
        return '<img src="' + esc(src) + '" alt="Sarvesh Patil in ' + esc(p.name) + '" decoding="async" class="p' + j + '">';
      }).reverse().join('') + '</span><span class="tv-pop-cap"><b>' + esc(p.name) + '</b>' +
        (p.photos.length > 1 ? '<i>' + p.photos.length + ' photos · tap to open</i>' : '<i>tap to open</i>') + '</span>';
      el.addEventListener('click', function () { openFan(i); });
      mapBox.appendChild(el);
      placePop(el, i, false);
      popEl = el; popFor = i;
      el.getBoundingClientRect();
      requestAnimationFrame(function () { el.classList.add('in'); });
    }, 280);
  }
  $('home').insertAdjacentHTML('afterbegin', '<span class="tv-lm" style="width:34px;float:left;margin-right:8px;transform:none;opacity:1"><svg viewBox="0 0 64 80">' + MARKS.gateway + '</svg></span>');

  /* Side card and list */
  function thumbs(p, i) {
    return p.photos.length ? '<div class="tv-thumbs">' + p.photos.map(function (src, j) {
      return '<button type="button" data-i="' + i + '" aria-label="Open photo ' + (j + 1) + ' from ' + esc(p.name) + '"><img src="' + esc(src) + '" alt="Sarvesh Patil in ' + esc(p.name) + '" loading="lazy" decoding="async"></button>';
    }).join('') + '</div>' : '<p class="none">Photos from here are coming soon.</p>';
  }
  function cardHtml(p, i) {
    return '<div class="tv-card-in"><span class="k">' + esc(p.country) + (i >= 0 ? ' · stop ' + (i + 1) + ' of ' + PLACES.length : ' · home') + '</span>' +
      '<h2>' + esc(p.name) + '</h2><q>' + esc(p.line) + '</q>' + thumbs(p, i) + '</div>';
  }
  $('placeList').innerHTML = [HOME].concat(PLACES).map(function (p, n) {
    var i = n - 1;
    return '<article class="tv-place"><span class="k">' + esc(p.country) + (i < 0 ? ' · home' : '') + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.line) + '</p>' + thumbs(p, i) + '</article>';
  }).join('');

  /* Photo fan */
  var fan = $('fan'), fanPhotos = $('fanPhotos'), lastFocus = null;
  function openFan(i) {
    var p = PLACES[i];
    if (!p || !p.photos.length) return;
    lastFocus = document.activeElement;
    $('fanTitle').textContent = p.name + ', ' + p.country;
    fanPhotos.innerHTML = p.photos.map(function (src) { return '<figure><img src="' + esc(src) + '" alt="Sarvesh Patil in ' + esc(p.name) + ', ' + esc(p.country) + '"></figure>'; }).join('');
    fan.hidden = false;
    var figs = fanPhotos.querySelectorAll('figure'), n = figs.length;
    requestAnimationFrame(function () {
      fan.classList.add('open');
      [].forEach.call(figs, function (f, j) {
        var t = n === 1 ? 0 : (j / (n - 1) - 0.5) * 2;
        f.style.transform = 'translate(calc(-50% + ' + (t * 38) + '%), -50%) rotate(' + (t * 12) + 'deg) scale(1)';
        f.style.zIndex = j === Math.floor(n / 2) ? 5 : 1;
      });
    });
    $('fanClose').focus();
  }
  function closeFan() { fan.classList.remove('open'); fan.hidden = true; fanPhotos.innerHTML = ''; if (lastFocus) lastFocus.focus(); }
  $('fanClose').addEventListener('click', closeFan);
  fan.addEventListener('click', function (e) { if (e.target === fan) closeFan(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !fan.hidden) closeFan(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.tv-mark, .tv-thumbs button');
    if (b && b.dataset.i != null) openFan(+b.dataset.i);
  });

  /* Scroll: walk the trail */
  var card = $('card'), bar = $('bar'), walker = $('walker'), current = -2;
  function show(i) {
    if (i === current) return;
    current = i;
    card.innerHTML = i < 0 ? cardHtml(HOME, -1) : cardHtml(PLACES[i], i);
    markEls.forEach(function (m, j) { m.classList.toggle('now', j === i); });
    if (canAnimate) showPop(i);
  }
  function setProgress(t) {
    var len = L * t;
    var hp = route.getPointAtLength(len);
    walker.setAttribute('transform', 'translate(' + hp.x.toFixed(1) + ' ' + hp.y.toFixed(1) + ')');
    walker.style.opacity = t > 0.002 && t < 0.999 ? 1 : 0;
    flight.style.strokeOpacity = len > 4 ? 1 : 0.25;
    /* newer footsteps bright gold, older ones fade into the map */
    for (var j = 0; j < stepEls.length; j++) {
      var s = steps[j], o = s > len ? 0 : Math.max(0.12, 1 - (len - s) / 520);
      stepEls[j].setAttribute('opacity', o.toFixed(2));
    }
    var idx = -1;
    for (var m = 0; m < PLACES.length; m++) {
      var reached = len >= at[m + 1] - 2;
      markEls[m].classList.toggle('up', reached);
      if (reached) idx = m;
    }
    show(idx);
    bar.style.width = (t * 100) + '%';
  }

  var trip = $('trip');
  if (!canAnimate) {
    document.body.classList.add('tv-static');
    setProgress(1);
    walker.style.opacity = 0;
    card.innerHTML = '<div class="tv-card-in"><span class="k">' + (PLACES.length + 1) + ' places · 7 countries</span><h2>Tap a landmark</h2><q>Each one opens the photos from that place.</q></div>';
    markEls.forEach(function (m) { m.classList.remove('now'); });
    return;
  }
  var ticking = false, active = false;
  function frame() {
    ticking = false;
    var r = trip.getBoundingClientRect(), span = r.height - window.innerHeight;
    var t = Math.max(0, Math.min(1, -r.top / (span > 0 ? span : 1)));
    setProgress(t);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  new IntersectionObserver(function (es) {
    var on = es[0].isIntersecting;
    if (on && !active) { window.addEventListener('scroll', onScroll, { passive: true }); active = true; }
    if (!on && active) { window.removeEventListener('scroll', onScroll); active = false; }
    frame();
  }).observe(trip);
  window.addEventListener('resize', onScroll);
  frame();
})();
