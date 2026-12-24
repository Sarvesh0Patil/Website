/* projects.js: flip cards and case studies for projects.html, built from projects.json.
   To add a project, add one entry to projects.json:
   title, when, featured, problem, what_i_did, result, tech (list), repo (link or ""), image (path or "") */
(function () {
  var grid = document.getElementById('projectGrid');
  var stories = document.getElementById('projectStories');
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function slug(t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function tags(p) { return (p.tech || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join(''); }
  function repo(p) { return p.repo ? '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener">See the code ↗</a>' : ''; }

  function card(p, i) {
    var id = slug(p.title), n = String(i + 1).padStart(2, '0');
    return '<article class="pj-card">' +
      '<div class="pj-inner">' +
        '<div class="pj-face pj-front">' +
          (p.image ? '<img src="' + esc(p.image) + '" alt="" loading="lazy" decoding="async">' : '') +
          '<span class="pj-num">' + n + '</span>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p class="pj-when">' + esc(p.when) + '</p>' +
          '<p class="pj-tags">' + tags(p) + '</p>' +
          '<span class="pj-hint">Hover or tap for the story</span>' +
        '</div>' +
        '<div class="pj-face pj-back">' +
          '<dl><dt>Problem</dt><dd>' + esc(p.problem) + '</dd>' +
          '<dt>What I did</dt><dd>' + esc(p.what_i_did) + '</dd>' +
          '<dt>Result</dt><dd class="pj-res">' + esc(p.result) + '</dd></dl>' +
          '<div class="pj-links"><a href="#' + id + '">Read the full story ↓</a>' + repo(p) + '</div>' +
        '</div>' +
      '</div>' +
      '<button class="pj-flip" type="button" aria-label="Show the story behind ' + esc(p.title) + '"></button>' +
    '</article>';
  }

  function story(p) {
    return '<article class="pj-story" id="' + slug(p.title) + '">' +
      '<div>' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async">' : '') +
        '<h3>' + esc(p.title) + '</h3><p class="pj-when">' + esc(p.when) + '</p><p class="pj-tags">' + tags(p) + '</p></div>' +
      '<div><div class="pj-steps">' +
        '<div class="pj-step"><b>Problem</b><p>' + esc(p.problem) + '</p></div>' +
        '<div class="pj-step"><b>What I did</b><p>' + esc(p.what_i_did) + '</p></div>' +
        '<div class="pj-step pj-win"><b>Result</b><p>' + esc(p.result) + '</p></div>' +
      '</div>' + (p.repo ? '<div class="pj-links">' + repo(p) + '</div>' : '') + '</div>' +
    '</article>';
  }

  fetch('projects.json')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (items) {
      grid.innerHTML = items.map(card).join('');
      stories.innerHTML = items.map(story).join('');
      grid.addEventListener('click', function (e) {
        var b = e.target.closest('.pj-flip');
        if (!b) return;
        var c = b.closest('.pj-card'), on = c.classList.toggle('flip');
        b.setAttribute('aria-label', (on ? 'Hide' : 'Show') + ' the story behind ' + c.querySelector('h3').textContent);
      });
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    })
    .catch(function () {
      grid.innerHTML = '<p class="pj-muted">Projects could not load. Please refresh the page.</p>';
    });
})();
