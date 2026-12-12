
(function(){
  var d=document, b=d.body;
  var hdr=d.querySelector('[data-header]');
  function onScroll(){ if(hdr){ hdr.classList.toggle('is-scrolled', window.scrollY>24); } }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var tog=d.querySelectorAll('[data-menu-toggle]');
  tog.forEach(function(t){ t.addEventListener('click',function(){
    var open=!b.classList.contains('menu-open'); b.classList.toggle('menu-open',open);
    tog.forEach(function(x){x.setAttribute('aria-expanded',open?'true':'false');});
  });});
  d.querySelectorAll('[data-menu] a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('menu-open');});});
  // tabs / hover-preview lists
  d.querySelectorAll('[data-tabs]').forEach(function(w){
    var btns=w.querySelectorAll('[data-tab]'), panes=w.querySelectorAll('[data-pane]');
    function act(id){ btns.forEach(function(x){x.classList.toggle('is-active',x.dataset.tab===id); x.setAttribute('aria-selected', x.dataset.tab===id);});
                      panes.forEach(function(p){p.classList.toggle('is-active',p.dataset.pane===id);}); }
    btns.forEach(function(x){ x.addEventListener('click',function(){act(x.dataset.tab);}); if(w.hasAttribute('data-hover')) x.addEventListener('mouseenter',function(){act(x.dataset.tab);}); });
  });
  // accordions
  d.querySelectorAll('[data-acc]').forEach(function(btn){ btn.addEventListener('click',function(){
    var item=btn.closest('[data-acc-item]'); var open=!item.classList.contains('is-open');
    var grp=item.parentElement; if(grp.hasAttribute('data-acc-single')) grp.querySelectorAll('[data-acc-item]').forEach(function(i){i.classList.remove('is-open'); var bb=i.querySelector('[data-acc]'); if(bb) bb.setAttribute('aria-expanded','false');});
    item.classList.toggle('is-open',open); btn.setAttribute('aria-expanded',open);
  });});
  // demo form
  d.querySelectorAll('form[data-demo]').forEach(function(f){ f.addEventListener('submit',function(e){ e.preventDefault(); var n=f.querySelector('[data-note]'); if(n){ n.hidden=false; } }); });
  // reveal (skipped for reduced motion / screenshot mode)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static/.test(location.search);
  if(!reduce && 'IntersectionObserver' in window){
    b.classList.add('anim');
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{rootMargin:'0px 0px -8% 0px'});
    d.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
  }
})();
