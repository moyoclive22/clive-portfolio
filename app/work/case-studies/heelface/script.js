  // progressive enhancement only — content is fully visible without JS
  document.documentElement.classList.add('js');
  (function(){
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var reveals = [].slice.call(document.querySelectorAll('.reveal'));
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(function(el){ el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }});
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
      reveals.forEach(function(el){ io.observe(el); });
    }
    // scrollspy for the table of contents
    var links = [].slice.call(document.querySelectorAll('#toc a'));
    var map = {};
    links.forEach(function(a){ var id=a.getAttribute('href').slice(1); map[id]=a; });
    var secs = [].slice.call(document.querySelectorAll('main section'));
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(e.isIntersecting){
            links.forEach(function(a){ a.classList.remove('active'); });
            if(map[e.target.id]) map[e.target.id].classList.add('active');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      secs.forEach(function(s){ spy.observe(s); });
    }
  })();