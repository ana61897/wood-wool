// Header turns solid once you scroll past the hero
(function () {
  var h = document.querySelector('.site-header');
  if (!h || h.classList.contains('solid')) return;
  var onScroll = function () { h.classList.toggle('scrolled', window.scrollY > 120); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();

// Fade sections in as they scroll into view
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

// Email signup (placeholder until connected to Klaviyo)
(function () {
  var f = document.getElementById('join');
  if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    f.innerHTML = '<p class="thanks">Thank you. We’ll be in touch from the workshop.</p>';
  });
})();

// Checkout placeholder. To go live, set each button's data-checkout-url (e.g. a Stripe Payment Link).
document.querySelectorAll('[data-checkout]').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    var url = btn.getAttribute('data-checkout-url');
    if (url) { window.location.href = url; return; }
    e.preventDefault();
    var msg = btn.parentNode.querySelector('.checkout-msg');
    if (msg) msg.style.display = 'block';
  });
});
