const n=document.getElementById('nav'),m=document.querySelector('.menu');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));
n.onclick=()=>{n.classList.remove('open');m.setAttribute('aria-expanded',false)};
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.m).showModal());
const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'Europe/Berlin'}).format());
document.querySelector(`[data-d="${d}"]`)?.classList.add('today');
