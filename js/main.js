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
    s.textContent='Sorry, something went wrong. Please try again, or message us on LinkedIn using the link in the footer.';
  }
  b.disabled=false;
});
