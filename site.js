(function(){var K='km-theme',r=document.documentElement,st=null;try{st=localStorage.getItem(K)}catch(e){}
if(st)r.setAttribute('data-theme',st);
window.__dark=function(){var t=r.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
document.addEventListener('DOMContentLoaded',function(){var nav=document.querySelector('nav');if(!nav)return;
var b=document.createElement('button');b.type='button';b.className='tgl';
function lab(){b.textContent=__dark()?'Mode clair':'Mode sombre'}
b.onclick=function(){var n=__dark()?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem(K,n)}catch(e){}lab();dispatchEvent(new Event('themechange'))};
lab();nav.appendChild(b)})})();