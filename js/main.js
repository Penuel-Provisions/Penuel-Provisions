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
    f.reset();s.textContent='Thank you. We received your request and will reply within one business day to set up your free call.';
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

/* Texas badge easter egg: Lone Star fireworks */
(function(){
  var b=document.querySelector('.tx-btn');if(!b)return;
  var busy=false;
  var live=document.createElement('span');live.className='howdy-live';live.setAttribute('role','status');b.parentNode.appendChild(live);
  function still(){return (window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||document.documentElement.classList.contains('calm');}
  var COLORS=['#ED1C24','#ffffff','#7FA2FF','#ff7b80'];
  function star(ctx,x,y,r){ctx.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*0.45:r;ctx.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad);}ctx.closePath();ctx.fill();}
  function show(){
    var dpr=Math.min(window.devicePixelRatio||1,2),W=window.innerWidth,H=window.innerHeight;
    var cv=document.createElement('canvas');cv.className='fw';cv.setAttribute('aria-hidden','true');
    cv.width=W*dpr;cv.height=H*dpr;document.body.appendChild(cv);
    var ctx=cv.getContext('2d');ctx.scale(dpr,dpr);
    var r=b.getBoundingClientRect(),sx=r.left+r.width/2,sy=r.top+r.height/2;
    var calm=still(),rockets=[],parts=[];
    var n=calm?1:3;
    for(var k=0;k<n;k++){
      var tx=Math.max(40,Math.min(W-40,sx+(Math.random()-0.5)*Math.min(W*0.7,520))),ty=Math.max(60,sy-120-Math.random()*Math.min(H*0.45,260));
      rockets.push({x:sx,y:sy,tx:tx,ty:ty,t0:k*380,t:0,dur:650,done:false});
    }
    function burst(x,y){
      var c=COLORS[Math.floor(Math.random()*COLORS.length)],c2=COLORS[Math.floor(Math.random()*COLORS.length)];
      for(var i=0;i<30;i++){var a=i/30*Math.PI*2+Math.random()*0.2,s=1.4+Math.random()*2.6;
        parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,size:4+Math.random()*4,c:i%3?c:c2});}
    }
    if(calm){var x=Math.min(W-60,Math.max(60,sx-60)),y=Math.max(70,sy-120);
      for(var i=0;i<12;i++){var a=i/12*Math.PI*2;ctx.fillStyle=i%2?'#ED1C24':'#fff';star(ctx,x+Math.cos(a)*46,y+Math.sin(a)*46,7);}
      setTimeout(function(){if(cv.parentNode)cv.parentNode.removeChild(cv);},1800);return;}
    var start=performance.now(),last=start;
    function frame(now){
      var el=now-start,dt=Math.min(now-last,40)/16.7;last=now;
      ctx.clearRect(0,0,W,H);
      rockets.forEach(function(ro){
        if(ro.done)return;var t=(el-ro.t0)/ro.dur;if(t<0)return;
        if(t>=1){ro.done=true;burst(ro.tx,ro.ty);return;}
        var e=1-Math.pow(1-t,2),x=ro.x+(ro.tx-ro.x)*e,y=ro.y+(ro.ty-ro.y)*e;
        ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,2.2,0,7);ctx.fill();
      });
      parts.forEach(function(p){
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=0.045*dt;p.vx*=0.985;p.life-=0.011*dt;
        if(p.life>0){ctx.globalAlpha=Math.max(p.life,0);ctx.fillStyle=p.c;star(ctx,p.x,p.y,p.size*(0.6+p.life*0.4));}
      });
      ctx.globalAlpha=1;
      if(el<4200&&(parts.length===0||parts.some(function(p){return p.life>0;})||rockets.some(function(q){return !q.done;})))requestAnimationFrame(frame);
      else if(cv.parentNode)cv.parentNode.removeChild(cv);
    }
    requestAnimationFrame(frame);
  }
  b.addEventListener('click',function(){
    if(busy)return;busy=true;live.textContent='';
    setTimeout(function(){live.textContent='Lone Star fireworks!';},60);
    show();setTimeout(function(){busy=false;},4300);
  });
})();
