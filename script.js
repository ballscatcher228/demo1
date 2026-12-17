const menu = document.querySelector('.menu');
const nav = document.querySelector('#navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню')}
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Закрыть меню':'Открыть меню')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const filters = document.querySelectorAll('.filter');
const courses = document.querySelectorAll('.course');
filters.forEach(button=>button.addEventListener('click',()=>{const group=button.dataset.filter;filters.forEach(x=>{const active=x===button;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});courses.forEach(card=>{card.hidden=group!=='all'&&card.dataset.category!==group})}));
const dialog=document.getElementById('booking');
const direction=document.getElementById('direction');
const goal=document.getElementById('goal');
document.querySelectorAll('[data-book]').forEach(button=>button.addEventListener('click',()=>{direction.value=button.dataset.book;goal.value='';dialog.showModal()}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
document.getElementById('booking-form').addEventListener('submit',event=>{
 event.preventDefault();
 const content=['Здравствуйте! Хотелось бы узнать об обучении в Lingualand Astana.','Направление: '+direction.value,goal.value.trim()].filter(Boolean).join('\n');
 const url='https://wa.me/77017044061?text='+encodeURIComponent(content);
 window.open(url,'_blank','noopener,noreferrer');
 dialog.close();
});
