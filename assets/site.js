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
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  for(var i=0;i<els.length;i++){ els[i].classList.add('reveal'); io.observe(els[i]); }
})();
