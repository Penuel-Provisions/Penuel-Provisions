const btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
document.getElementById('yr').textContent=new Date().getFullYear();
// Contact form: works on Netlify (data-netlify). Locally it shows a notice instead.
const f=document.getElementById('contact-form'),s=f.querySelector('.status');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  try{
    const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});
    if(!r.ok)throw 0;
    f.reset();s.textContent='Thank you. We received your request and will reply soon.';
  }catch{s.textContent='The form only sends once the site is live on Netlify. Until then, email us directly.'}
});
