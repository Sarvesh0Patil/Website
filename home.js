/* home.js: typing headline, door reveals and count-up for index.html */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  document.body.classList.add('hm-js');

  /* Footer year */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* Typing headline: each line types out in turn */
  var lines = Array.prototype.slice.call(document.querySelectorAll('.hm-type'));
  function show(el) { el.textContent = el.dataset.text; el.classList.add('on', 'done'); }
  if (reduce) {
    lines.forEach(show);
  } else {
    lines.forEach(function (el) { el.textContent = ''; });
    var i = 0;
    (function next() {
      var el = lines[i++];
      if (!el) return;
      var text = el.dataset.text, n = 0;
      el.classList.add('on');
      (function tick() {
        el.textContent = text.slice(0, ++n);
        if (n < text.length) setTimeout(tick, 38);
        else { el.classList.add('done'); setTimeout(next, 250); }
      })();
    })();
  }

  /* Count-up number on the Resume door */
  function countUp(el) {
    var to = +el.dataset.to, suf = el.dataset.suffix || '', start = null;
    function step(t) {
      if (start === null) start = t;
      var k = Math.min(1, (t - start) / 1300), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(to * e).toLocaleString('en-IN') + suf;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* Reveal doors as they scroll in; start their small animations */
  var doors = document.querySelectorAll('.hm-in');
  if (hasIO && !reduce) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('shown');
        var c = e.target.querySelector('.hm-count');
        if (c) countUp(c);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.3 });
    Array.prototype.forEach.call(doors, function (d) {
      var c = d.querySelector('.hm-count');
      if (c) c.textContent = '0' + (c.dataset.suffix || '');
      obs.observe(d);
    });
  } else {
    Array.prototype.forEach.call(doors, function (d) { d.classList.add('shown'); });
  }
})();
