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

/* Texas badge easter egg: bluebonnets bloom and a "Howdy" bubble pops up */
(function(){
  var b=document.querySelector('.tx-btn');if(!b)return;
  var foot=document.querySelector('footer');var busy=false;
  var say=document.createElement('span');say.className='howdy';say.setAttribute('aria-hidden','true');say.textContent="Howdy, y'all!";
  b.parentNode.appendChild(say);
  var live=document.createElement('span');live.className='howdy-live';live.setAttribute('role','status');b.parentNode.appendChild(live);
  function still(){return (window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||document.documentElement.classList.contains('calm');}
  var flower='<svg viewBox="0 0 20 60" aria-hidden="true"><path d="M10 60C10 45 11 30 10 14" fill="none" stroke="#3E8E41" stroke-width="2"/><path d="M10 50C5 46 3 42 2 38C7 40 9 44 10 50Z" fill="#3E8E41"/><path d="M10 44C15 41 17 37 18 33C13 35 11 39 10 44Z" fill="#3E8E41"/><circle cx="10" cy="22" r="3.6" fill="#3F5FBF"/><circle cx="6.6" cy="18" r="3.4" fill="#5B7FD6"/><circle cx="13.4" cy="18" r="3.4" fill="#5B7FD6"/><circle cx="10" cy="14" r="3.2" fill="#3F5FBF"/><circle cx="7" cy="10" r="3" fill="#5B7FD6"/><circle cx="13" cy="10" r="3" fill="#5B7FD6"/><circle cx="10" cy="6.5" r="2.7" fill="#fff"/><circle cx="10" cy="3" r="2" fill="#fff"/></svg>';
  function bloom(){
    var w=foot.clientWidth,n=Math.max(10,Math.min(30,Math.floor(w/45)));
    var bb=document.createElement('div');bb.className='bb';bb.setAttribute('aria-hidden','true');
    for(var i=0;i<n;i++){
      var f=document.createElement('i');var h=34+Math.random()*30;
      f.style.left=(i/n*100+Math.random()*(100/n))+'%';f.style.height=h+'px';f.style.width=(h/3)+'px';
      f.style.animationDelay=(Math.random()*0.9)+'s,'+(1+Math.random())+'s';f.innerHTML=flower;bb.appendChild(f);
    }
    foot.appendChild(bb);setTimeout(function(){if(bb.parentNode)bb.parentNode.removeChild(bb);},5200);
  }
  b.addEventListener('click',function(){
    if(busy)return;busy=true;live.textContent='';
    setTimeout(function(){live.textContent="Howdy, y'all!";},60);
    say.classList.add('on');if(!still())bloom();
    setTimeout(function(){say.classList.remove('on');busy=false;},3800);
  });
})();
