// Tended website: prices in Canadian or US dollars. Guesses from the visitor's time zone; the switch changes it.
(function () {
  var us = /^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Juneau|Sitka|Nome|Yakutat|Metlakatla|Adak|Boise|Detroit|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+)|Pacific\/Honolulu)$/;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-cur]'));
  var amounts = Array.prototype.slice.call(document.querySelectorAll('.amt[data-cad]'));
  function set(cur) {
    amounts.forEach(function (a) { a.textContent = cur === 'US' ? a.getAttribute('data-usd') : a.getAttribute('data-cad'); });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cur') === cur)); });
    Array.prototype.forEach.call(document.querySelectorAll('.cur-ca'), function (n) { n.hidden = cur === 'US'; });
    Array.prototype.forEach.call(document.querySelectorAll('.cur-us'), function (n) { n.hidden = cur !== 'US'; });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.getAttribute('data-cur');
      set(c);
      try { localStorage.setItem('tended.cur', c); } catch (e) {}
    });
  });
  var start = '';
  try { start = localStorage.getItem('tended.cur') || ''; } catch (e) {}
  if (!start) {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    start = us.test(tz) ? 'US' : 'CA';
  }
  set(start);
})();
