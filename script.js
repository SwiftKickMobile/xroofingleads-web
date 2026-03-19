document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Rain scroll parallax. The streak angle is defined by the vector (625, 373).
  // Both axes computed in px so the angle is exact at every viewport size.
  var aboutWrap = document.querySelector('.about-top-wrap');
  var rain = document.querySelector('.about-top-rain');

  if (aboutWrap && rain) {
    var STREAK_RATIO = 625 / 373;

    function updateRainParallax() {
      var rect = aboutWrap.getBoundingClientRect();
      var vh = window.innerHeight;

      var totalTravel = vh + rect.height;
      var progress = (vh - rect.top) / totalTravel;
      progress = Math.max(0, Math.min(1, progress));

      var yPx = progress * 0.75 * vh;
      var xPx = yPx * STREAK_RATIO;
      rain.style.transform = 'translate(' + xPx + 'px, ' + yPx + 'px)';
    }

    window.addEventListener('scroll', updateRainParallax, { passive: true });
    updateRainParallax();
  }
});
