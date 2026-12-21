const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const theme = $('.theme');
function setTheme(dark) {
  root.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
  $('meta[name="theme-color"]').content = dark ? '#101621' : '#f4f7fc';
}
try { setTheme(localStorage.getItem('cg-theme') === 'dark'); } catch {}
theme.onclick = () => {
  setTheme(!root.classList.contains('dark'));
  try { localStorage.setItem('cg-theme',root.classList.contains('dark')?'dark':'light'); } catch {}
};
function menu(open) {
  $('.menu').setAttribute('aria-expanded', String(open));
  $('.menu').textContent = open ? 'Close' : 'Menu';
  $('nav').classList.toggle('open',open);
}
$('.menu').onclick = () => menu(!$('nav').classList.contains('open'));
document.addEventListener('click', e => { if(!e.target.closest('.menu')) menu(false); });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('nav').classList.contains('open')) {menu(false);$('.menu').focus();}
});
const papers=all('#reading article');
const buttons=all('.choices button');
function choose(i) {
  papers.forEach((paper,j)=>{
    paper.hidden=i!==j;
    buttons[j].setAttribute('aria-pressed',String(i===j));
  });
}
buttons.forEach((button,i)=>button.onclick=()=>choose(i));
choose(0);
$('#filter').onchange = e=>{
  const kind=e.target.value;
  all('.row').forEach(row=>row.hidden=!!kind && row.dataset.kind!==kind);
};
const sections=all('main section,footer');
const links=all('nav a');
function highlight(){
  const active=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.29).pop();
  links.forEach(a=>{
    if (a.hash==='#'+(scrollY+innerHeight>=document.documentElement.scrollHeight-3?'contact':active?.id)) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll',highlight,{passive:true});
highlight();
root.classList.add('js');
