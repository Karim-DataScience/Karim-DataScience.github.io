(function(){
var GC=''; /* Code GoatCounter : si ton site est karim.goatcounter.com, écris 'karim' */
var K='km-theme',r=document.documentElement,st=null;try{st=localStorage.getItem(K)}catch(e){}
if(st)r.setAttribute('data-theme',st);
window.__dark=function(){var t=r.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
if(GC){var g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.setAttribute('data-goatcounter','https://'+GC+'.goatcounter.com/count');document.head.appendChild(g)}
document.addEventListener('DOMContentLoaded',function(){var nav=document.querySelector('nav');if(!nav)return;
var lp=location.pathname,en=/\/en\//.test(lp);
if(!/blog|explorateur/.test(lp)){var a=document.createElement('a');a.className='tgl';a.style.textDecoration='none';a.textContent=en?'FR':'EN';a.setAttribute('aria-label',en?'Voir en français':'View in English');a.href=en?lp.replace('/en/','/'):lp.replace(/^\/?/,'/en/');nav.appendChild(a)}
var b=document.createElement('button');b.type='button';b.className='tgl';
function lab(){b.textContent=__dark()?(en?'Light mode':'Mode clair'):(en?'Dark mode':'Mode sombre')}
b.onclick=function(){var n=__dark()?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem(K,n)}catch(e){}lab();dispatchEvent(new Event('themechange'))};
lab();nav.appendChild(b)})})();