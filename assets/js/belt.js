// The belt under the menu: the black part fills with a thin progress line,
// and the four white stripes on the red rank bar appear one by one
// (at 25%, 50%, 75% and 100% of the page), like earning stripes.
(function () {
  var progress = document.querySelector('.belt-progress');
  var stripes = document.querySelectorAll('.belt .stripe');
  if (!progress || !stripes.length) return;

  // Respect people who ask for less motion: show all stripes, no animation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stripes.forEach(function (s) { s.classList.add('earned'); });
    return;
  }

  function update() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 1;
    progress.style.transform = 'scaleX(' + ratio + ')';
    stripes.forEach(function (stripe, i) {
      stripe.classList.toggle('earned', ratio >= (i + 1) / stripes.length - 0.001);
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
