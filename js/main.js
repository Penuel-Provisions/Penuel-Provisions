document.documentElement.classList.add("js");
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
document.getElementById('yr').textContent=new Date().getFullYear();
// Contact form: sends through Formspree and shows a message on the page.
const f=document.getElementById('contact-form'),s=f.querySelector('.status');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  const b=f.querySelector('button[type=submit]');
  b.disabled=true;s.textContent='Sending...';
  try{
    const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}});
    if(!r.ok)throw 0;
    f.reset();s.textContent='Thank you. We received your request and will reply soon.';
  }catch{
    s.textContent='Sorry, something went wrong. Please try again, or call (682) 593-1444.';
  }
  b.disabled=false;
});

// Flow: scroll reveals and progress line
(function(){
  var q=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var add=function(els,dir,step){els.forEach(function(el,i){el.classList.add('reveal');if(dir)el.classList.add(dir);if(step)el.style.transitionDelay=(i*step)+'ms'})};
  add(q('.hero-main, .hero-grid .cta-row'),'',0);
  add(q('.hero .pillars details'),'rr',120);
  add(q('#services h2, #services .feature'),'rl',100);
  add(q('#services .acc details'),'rr',90);
  add(q('.section .two > div:first-child'),'rl',0);
  add(q('#vendors .vlist details, #approach .acc details, #pricing .acc details'),'rr',90);
  add(q('#contact .two > div:last-child'),'rr',0);
  add(q('.mission'),'',0);
  var els=q('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(e){io.observe(e)});
  }
  var bar=document.querySelector('.progress'),tick=false;
  function upd(){tick=false;var h=document.documentElement.scrollHeight-window.innerHeight;if(bar&&h>0)bar.style.transform='scaleX('+Math.min(1,window.scrollY/h)+')'}
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  upd();
})();
