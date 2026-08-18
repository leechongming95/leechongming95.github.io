(function () {
  var tabLinks = document.querySelectorAll('[data-tab-link]');
  var panels = document.querySelectorAll('[data-tab-panel]');
  var tabsNav = document.getElementById('tabs');
  var navToggle = document.getElementById('navToggle');

  function activate(id, opts) {
    opts = opts || {};
    var found = false;
    panels.forEach(function (panel) {
      var isMatch = panel.id === id;
      if (isMatch) found = true;
      panel.classList.toggle('is-active', isMatch);
    });
    if (!found) return;

    tabLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-tab-link') === id);
    });

    if (opts.pushHash !== false) {
      history.replaceState(null, '', '#' + id);
    }
    if (opts.scroll !== false) {
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'auto' : 'auto' });
    }
    tabsNav.classList.remove('is-open');
  }

  tabLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      activate(link.getAttribute('data-tab-link'));
    });
  });

  navToggle.addEventListener('click', function () {
    tabsNav.classList.toggle('is-open');
  });

  window.addEventListener('hashchange', function () {
    var id = location.hash.replace('#', '');
    if (id) activate(id, { pushHash: false });
  });

  var initial = location.hash.replace('#', '') || 'about';
  activate(initial, { scroll: false });
})();
