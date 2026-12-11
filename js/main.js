document.documentElement.classList.add("js");
const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
document.getElementById('yr').textContent=new Date().getFullYear();
// Contact form: sends through Formspree and shows a message on the page.
const f=document.getElementById('contact-form'),s=f&&f.querySelector('.status');
if(f)f.addEventListener('submit',async e=>{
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
  var bar=document.querySelector('.progress'),santa=document.querySelector('.santa'),snow=document.querySelector('.snow'),tick=false,lastMove=0,head=0,W=260,desk=window.matchMedia('(min-width:1000px)'),calm=window.matchMedia('(prefers-reduced-motion:reduce)');
  function upd(){
    tick=false;var h=document.documentElement.scrollHeight-window.innerHeight,p=h>0?Math.min(1,window.scrollY/h):0;
    W=santa?santa.offsetWidth||260:260;var vw=window.innerWidth;
    head=W+p*(vw-W);
    if(bar)bar.style.width=head+'px';
    if(santa)santa.style.transform='translateX('+(head-W)+'px)';
  }
  window.addEventListener('scroll',function(){lastMove=Date.now();if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  window.addEventListener('resize',upd);
  upd();
  // Snow sprinkling from the sleigh
  var n=0,beat=0;
  function flake(){
    if(!snow||n>70)return;
    var f=document.createElement('div'),s=3+Math.random()*4,H=santa.offsetHeight||78,
        x=head-W+W*(0.2+Math.random()*0.2),y0=3+H*0.5,rise=6+Math.random()*12,
        dx1=-(8+Math.random()*14),dx2=-(30+Math.random()*60),dur=1500+Math.random()*1300;
    f.className='flake';f.style.cssText='width:'+s+'px;height:'+s+'px;left:'+x+'px;bottom:'+y0+'px';
    snow.appendChild(f);n++;
    var a=f.animate([
      {transform:'translate(0,0)',opacity:0},
      {transform:'translate('+dx1+'px,'+(-rise)+'px)',opacity:1,offset:.2},
      {transform:'translate('+dx2+'px,'+(y0-3)+'px)',opacity:1,offset:.85},
      {transform:'translate('+(dx2-6)+'px,'+(y0-3)+'px)',opacity:0}
    ],{duration:dur,easing:'ease-in'});
    a.onfinish=function(){f.remove();n--};
  }
  setInterval(function(){
    if(!desk.matches||calm.matches||document.hidden||!santa||document.documentElement.classList.contains('calm'))return;
    beat++;var moving=Date.now()-lastMove<700;
    if(moving){flake();flake()}else if(beat%3===0){flake()}
  },90);
})();

// Pause motion control
(function(){
  var btn=document.querySelector('.motion-toggle'),root=document.documentElement;
  function set(on){root.classList.toggle('calm',on);if(btn){btn.setAttribute('aria-pressed',on?'true':'false');btn.textContent=on?'Play motion':'Pause motion'}}
  var saved=false;try{saved=localStorage.getItem('calm')==='1'}catch(e){}
  set(saved);
  if(btn)btn.addEventListener('click',function(){var on=!root.classList.contains('calm');set(on);try{localStorage.setItem('calm',on?'1':'0')}catch(e){}});
})();
