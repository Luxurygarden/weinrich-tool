/* Edenova LABS — wzór "sunburst": spirala złotego kąta, kropki rosną od środka.
   Użycie: <div class="eden-hero__ring" data-sunburst></div> + <script src="sunburst.js"></script> */
(function () {
  var GOLDEN = Math.PI * (3 - Math.sqrt(5)); // ok. 137,5°
  function draw(ring) {
    var size = ring.clientWidth, R = size / 2, n = +(ring.dataset.dots || 240);
    ring.querySelectorAll('.eden-hero__dot').forEach(function (d) { d.remove(); });
    for (var i = 1; i <= n; i++) {
      var t = i / n, rad = Math.sqrt(t) * R * 0.86, a = i * GOLDEN;
      var r = (0.8 + 1.8 * t) * (size / 360); // promień kropki rośnie ku krawędzi
      var d = document.createElement('span');
      d.className = 'eden-hero__dot';
      d.style.cssText = 'left:' + (R + rad * Math.cos(a) - r) + 'px;top:' + (R + rad * Math.sin(a) - r) +
        'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;opacity:' + (0.45 + 0.55 * t).toFixed(2);
      ring.appendChild(d);
    }
  }
  function all() { document.querySelectorAll('[data-sunburst]').forEach(draw); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
  window.addEventListener('resize', all);
})();
