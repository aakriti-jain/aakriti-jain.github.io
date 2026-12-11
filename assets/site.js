(function(){
  var path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var links = document.querySelectorAll('.nav a');
  for(var i=0;i<links.length;i++){
    var href = (links[i].getAttribute('href') || '').toLowerCase();
    if(href.endsWith(path)) links[i].classList.add('active');
  }
})();

(function(){
  // Open external links and PDF files in a new tab.
  var anchors = document.querySelectorAll('a[href]');
  for(var i=0;i<anchors.length;i++){
    var a = anchors[i];
    var href = a.getAttribute('href');
    if(!href) continue;

    var isExternal = /^https?:\/\//i.test(href) || /^\/\//.test(href);
    var isPdf = /\.pdf($|\?)/i.test(href);

    if(isExternal || isPdf){
      a.setAttribute('target','_blank');
      a.setAttribute('rel','noopener noreferrer');
    }
  }
})();

(function(){
  // Content below is always fully visible. As a card scrolls up past the top of the window it fades gently.
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('.paper-card, .award-feature');
  if(!els.length) return;
  var ticking = false;
  function update(){
    ticking = false;
    for(var i=0;i<els.length;i++){
      var r = els[i].getBoundingClientRect();
      var past = -r.top + 40;                       // how far the card has moved above the top edge
      var o = past <= 0 ? 1 : Math.max(0.18, 1 - past / (r.height * 0.95));
      els[i].style.opacity = o.toFixed(3);
      els[i].style.transform = o < 1 ? 'translateY(' + ((1 - o) * -10).toFixed(1) + 'px) scale(' + (1 - (1 - o) * 0.02).toFixed(4) + ')' : '';
    }
  }
  function onScroll(){ if(!ticking){ ticking = true; window.requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();

(function(){
  // Short silent loops on a few research figures: play on hover (desktop), or while in view (touch screens).
  var figs = document.querySelectorAll('.has-anim');
  if(!figs.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  function play(f){ var v=f.querySelector('video'); if(!v) return; var p=v.play(); f.classList.add('playing'); if(p && p.catch) p.catch(function(){ f.classList.remove('playing'); }); }
  function stop(f){ var v=f.querySelector('video'); if(!v) return; v.pause(); try{ v.currentTime=0; }catch(e){} f.classList.remove('playing'); }
  for(var i=0;i<figs.length;i++){
    (function(f){
      var card = f.closest('.paper-card') || f;
      if(canHover){
        card.addEventListener('mouseenter', function(){ play(f); });
        card.addEventListener('mouseleave', function(){ stop(f); });
      } else if(!reduce && 'IntersectionObserver' in window){
        new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.intersectionRatio > 0.6) play(f); else stop(f); }); }, { threshold: [0, 0.6, 1] }).observe(f);
      } else {
        f.addEventListener('click', function(){ f.classList.contains('playing') ? stop(f) : play(f); });
      }
    })(figs[i]);
  }
})();
