const $=id=>document.getElementById(id);
if($('yr'))$('yr').textContent=new Date().getFullYear();

// contact form (Formspree, no page reload)
document.querySelectorAll('#cf,.rv-form').forEach(fm=>fm.addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target,n=f.querySelector('.note');n.textContent='Sending…';
 try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
  if(r.ok){f.reset();n.textContent=f.classList.contains('rv-form')?'Thank you. Your review has been received and will be published after approval.':'Thank you. I’ll get back to you soon.'}else throw 0}
 catch(_){n.innerHTML='Something went wrong. Please email <a href="mailto:reshmaabdul014@gmail.com" style="text-decoration:underline">reshmaabdul014@gmail.com</a>.'}
}));

// close mobile menu after tapping a link
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>$('menu').classList.remove('open'));

// fade-in on scroll
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));

// Google Analytics 4: paste your Measurement ID (looks like G-XXXXXXXXXX) between the quotes
const GA_ID='';
if(GA_ID){const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(g);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID)}
