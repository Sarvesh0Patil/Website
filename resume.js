/* resume.js: count-up numbers, launching rocket, section bar and project cards for resume.html */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  document.body.classList.add('rv-js');

  /* ── Project cards from projects.json ──
     To add a project, add one entry to projects.json with:
     title, when, featured (true shows it on the Resume page too), problem, what_i_did, result,
     tech (list), repo (link or ""), image (path or "") */
  var list = document.getElementById('projectList');
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function card(p) {
    var tech = (p.tech || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
    return '<article class="rv-proj rv-in">' +
      (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async">' : '') +
      '<div class="rv-proj-body"><h3>' + esc(p.title) + '</h3><dl>' +
      '<dt>Problem</dt><dd>' + esc(p.problem) + '</dd>' +
      '<dt>What I did</dt><dd>' + esc(p.what_i_did) + '</dd>' +
      '<dt>Result</dt><dd class="rv-res">' + esc(p.result) + '</dd></dl>' +
      (tech ? '<p class="rv-tags">' + tech + '</p>' : '') +
      (p.repo ? '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener">See the code ↗</a>' : '') +
      '</div></article>';
  }
  if (list) {
    fetch('projects.json')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (items) { var f = items.filter(function (p) { return p.featured; }); list.innerHTML = (f.length ? f : items).map(card).join(''); watch(list.querySelectorAll('.rv-in')); })
      .catch(function () { list.innerHTML = '<p class="rv-muted">Projects could not load. See the <a href="projects.html">Projects page</a>.</p>'; });
  }

  /* ── Reveal on scroll ── */
  var revealObs = hasIO && !reduce ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('shown'); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.15 }) : null;
  function watch(els) {
    Array.prototype.forEach.call(els, function (el) {
      if (revealObs) revealObs.observe(el); else el.classList.add('shown');
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.rv-stat, .rv-step, .rv-cap-list li, .rv-launch'), function (el) { el.classList.add('rv-in'); });
  watch(document.querySelectorAll('.rv-in'));

  /* ── Count-up numbers ── */
  function fmt(n) { return n.toLocaleString('en-IN'); }
  function countUp(el) {
    var to = +el.dataset.to, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    var start = null, dur = 1400;
    function step(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + fmt(Math.round(to * e)) + suf;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var nums = document.querySelectorAll('.rv-num[data-to]');
  if (hasIO && !reduce) {
    var numObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); numObs.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    Array.prototype.forEach.call(nums, function (el) {
      el.textContent = (el.dataset.prefix || '') + '0' + (el.dataset.suffix || '');
      numObs.observe(el);
    });
  }

  /* ── Rocket lifts off as the Spaceport card scrolls past ── */
  var launch = document.getElementById('launch');
  var rocket = document.getElementById('rocket');
  var pad = launch && launch.querySelector('.rv-pad');
  if (launch && rocket && pad && !reduce) {
    var ticking = false, active = false;
    function draw() {
      ticking = false;
      var r = launch.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))); /* 0 entering, 1 leaving */
      var burn = Math.max(0, Math.min(1, (p - 0.3) / 0.12));
      var fly = Math.max(0, (p - 0.4) / 0.6);
      var lift = Math.pow(fly, 1.8) * (pad.clientHeight + 160);
      pad.style.setProperty('--burn', burn.toFixed(3));
      rocket.style.setProperty('--lift', lift.toFixed(1));
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }
    if (hasIO) {
      new IntersectionObserver(function (entries) {
        var on = entries[0].isIntersecting;
        if (on && !active) { window.addEventListener('scroll', onScroll, { passive: true }); active = true; draw(); }
        if (!on && active) { window.removeEventListener('scroll', onScroll); active = false; draw(); }
      }).observe(launch);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    draw();
  }

  /* ── Highlight the current section in the bar ── */
  var links = document.querySelectorAll('.rv-bar a[href^="#"]');
  if (hasIO && links.length) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Array.prototype.forEach.call(links, function (a) {
          a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Array.prototype.forEach.call(links, function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) secObs.observe(s);
    });
  }
})();
