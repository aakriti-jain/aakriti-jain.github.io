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
  // Fade cards in as they scroll into view (skipped for reduced-motion users and old browsers).
  if(!('IntersectionObserver' in window)) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('.paper-card, .future, .award-feature');
  if(!els.length) return;
  document.documentElement.classList.add('js-motion');
  // Anything that starts on screen (or just below it) is shown at once, so the page never looks empty;
  // only content further down fades in, and it starts doing so before it scrolls into view.
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px 25% 0px', threshold: 0 });
  var fold = window.innerHeight * 1.25;
  for(var i=0;i<els.length;i++){
    var r = els[i].getBoundingClientRect();
    if(r.top < fold){ continue; }
    els[i].classList.add('reveal'); io.observe(els[i]);
  }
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
