(() => {
 const progress=document.querySelector('.scroll-progress'); const topButton=document.querySelector('.back-to-top');
 const links=[...document.querySelectorAll('.nav nav a')]; const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max>0?scrollY/max*100:0}%`;topButton.classList.toggle('visible',scrollY>550)};
 addEventListener('scroll',update,{passive:true});update();topButton.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
 if('IntersectionObserver'in window){const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.timeline-card,.skill-card,.cert-card,.professional-card,.path-card,.principles').forEach(el=>{el.classList.add('reveal');reveal.observe(el)});
 const nav=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${e.target.id}`))}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>nav.observe(s));}
 if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.querySelectorAll('.cert-card,.professional-card,.skill-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${-y*2.5}deg) rotateY(${x*2.5}deg) translateY(-3px)`});card.addEventListener('pointerleave',()=>card.style.transform='')});
})();
