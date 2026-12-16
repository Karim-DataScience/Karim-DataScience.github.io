(function(){
var GC=''; /* Code GoatCounter : si ton site est karim.goatcounter.com, écris 'karim' */
var K='km-theme',r=document.documentElement,st=null,en=(r.lang||'fr')==='en';
try{st=localStorage.getItem(K)}catch(e){}
if(st)r.setAttribute('data-theme',st);
window.__dark=function(){var t=r.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
if(GC){var g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.setAttribute('data-goatcounter','https://'+GC+'.goatcounter.com/count');document.head.appendChild(g)}
r.classList.add('js');var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function clamp(x){return Math.min(1,Math.max(0,x))}
function prog(el){var b=el.getBoundingClientRect(),s=el.offsetHeight-innerHeight;return s>0?clamp(-b.top/s):0}
function nf(v,d){return v.toFixed(d).replace('.',en?'.':',')}
function parseNum(t){var m=t.match(/^([^\d]*)(\d[\d\s\u00a0\u202f.,]*)(.*)$/);if(!m)return null;
 var raw=m[2].replace(/[.,\s\u00a0\u202f]+$/,''),tail=m[3]+m[2].slice(raw.length),dec=0,dsep='.',tsep='',val,m2=raw.match(/^(\d+)([.,])(\d+)$/);
 if(m2&&(m2[3].length!==3||m2[1]==='0')){dec=m2[3].length;dsep=m2[2];val=parseFloat(m2[1]+'.'+m2[3])}
 else{if(m2)tsep=m2[2];var sp=raw.match(/[\s\u00a0\u202f]/);if(sp)tsep=sp[0];val=parseInt(raw.replace(/[^\d]/g,''),10)}
 return {pre:m[1],post:tail,dec:dec,dsep:dsep,tsep:tsep,val:val}}
function fmt(p,v){var a=v.toFixed(p.dec).split('.'),i=a[0];if(p.tsep)i=i.replace(/\B(?=(\d{3})+(?!\d))/g,p.tsep);return p.pre+i+(a[1]?p.dsep+a[1]:'')+p.post}
function countUp(el){var n=null;for(var c=el.firstChild;c;c=c.nextSibling){if(c.nodeType===3&&/\d/.test(c.nodeValue)){n=c;break}}
 if(!n)return;var p=parseNum(n.nodeValue);if(!p||!isFinite(p.val))return;n.nodeValue=fmt(p,0);
 return function(){var t0=null;(function f(t){if(t0===null)t0=t;var k=clamp((t-t0)/1300),e=1-Math.pow(1-k,3);n.nodeValue=fmt(p,p.val*e);if(k<1)requestAnimationFrame(f)})(performance.now())}}
function mkLine(el){var L=JSON.parse(el.dataset.labels),V=JSON.parse(el.dataset.values),N=el.dataset.notes?JSON.parse(el.dataset.notes):null,tpl=el.dataset.tpl||'{l} : {v}',un=el.dataset.unit||'',dec=+el.dataset.dec||0,mn=+el.dataset.min,mx=+el.dataset.max,n=V.length,W=640,H=250,pl=46,pr=14,pt=14,pb=32;
 function X(i){return pl+(W-pl-pr)*i/(n-1)}function Y(v){return pt+(H-pt-pb)*(1-(v-mn)/(mx-mn))}
 var s='',k,step=Math.ceil(n/6);
 for(k=0;k<=4;k++){var gv=mn+(mx-mn)*k/4,gy=Y(gv);s+='<line class="ax" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+gy+'" y2="'+gy+'"/><text x="'+(pl-6)+'" y="'+(gy+4)+'" text-anchor="end">'+nf(gv,dec>2?3:dec)+'</text>'}
 for(k=0;k<n;k+=step)s+='<text x="'+X(k)+'" y="'+(H-8)+'" text-anchor="middle">'+L[k]+'</text>';
 var d='',cum=[0];for(k=0;k<n;k++){d+=(k?'L':'M')+X(k)+' '+Y(V[k]);if(k)cum.push(cum[k-1]+Math.hypot(X(k)-X(k-1),Y(V[k])-Y(V[k-1])))}
 s+='<path class="ln" d="'+d+'"/><circle class="dot" r="6" cx="'+X(0)+'" cy="'+Y(V[0])+'"/>';
 el.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(el.dataset.title||'')+'">'+s+'</svg>';
 var ln=el.querySelector('.ln'),dot=el.querySelector('.dot'),sc=el.closest('.scene'),vEl=sc.querySelector('.kmval'),nEl=sc.querySelector('.kmnote'),tot=cum[n-1];
 ln.style.strokeDasharray=tot+' '+tot;
 return function(p){var f=p*(n-1),i=Math.min(n-2,Math.floor(f)),t=f-i,v=V[i]+(V[i+1]-V[i])*t,px=X(i)+(X(i+1)-X(i))*t,py=Y(V[i])+(Y(V[i+1])-Y(V[i]))*t,j=Math.round(f);
  ln.style.strokeDashoffset=tot-(cum[i]+(cum[i+1]-cum[i])*t);dot.setAttribute('cx',px);dot.setAttribute('cy',py);
  var vs=nf(v,dec)+un;if(vEl)vEl.textContent=vs;if(nEl)nEl.textContent=N?N[j]:tpl.replace('{l}',L[j]).replace('{v}',nf(V[j],dec)+un)}}
function mkBars(el){var L=JSON.parse(el.dataset.labels),V=JSON.parse(el.dataset.values),un=el.dataset.unit||'',dec=+el.dataset.dec||0,mx=+el.dataset.max,n=V.length,lo=V.indexOf(Math.min.apply(null,V)),h='';
 for(var k=0;k<n;k++)h+='<div class="kmrow'+(k===lo?' low':'')+'"><span>'+L[k]+'</span><div class="kmtrack"><div class="kmfill"></div></div><b>0</b></div>';
 el.innerHTML=h;var f=el.querySelectorAll('.kmfill'),b=el.querySelectorAll('b');
 return function(p){for(var k=0;k<n;k++){var q=clamp(p*(n+1)-k);f[k].style.width=(V[k]/mx*100*q)+'%';b[k].textContent=nf(V[k]*q,dec)}}}
document.addEventListener('DOMContentLoaded',function(){
 var nav=document.querySelector('nav'),lp=location.pathname;
 function setNav(){if(nav)r.style.setProperty('--nav-h',nav.offsetHeight+'px')}
 if(nav){var tools=document.createElement('div');tools.className='navtools';
  if(!/blog|explorateur/.test(lp)){var a=document.createElement('a');a.className='tgl';a.style.textDecoration='none';a.textContent=en?'FR':'EN';a.setAttribute('aria-label',en?'Voir en français':'View in English');a.href=en?lp.replace('/en/','/'):lp.replace(/^\/?/,'/en/');tools.appendChild(a)}
  var b=document.createElement('button');b.type='button';b.className='tgl';
  var lab=function(){b.textContent=__dark()?(en?'Light':'Clair'):(en?'Dark':'Sombre');b.setAttribute('aria-label',en?'Switch light/dark mode':'Basculer clair/sombre')};
  b.onclick=function(){var n=__dark()?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem(K,n)}catch(e){}lab();dispatchEvent(new Event('themechange'))};
  lab();tools.appendChild(b);nav.appendChild(tools);setNav();addEventListener('resize',setNav);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(setNav)}
 var mn=document.querySelector('main');if(mn){mn.id='main';var sk=document.createElement('a');sk.className='skip';sk.href='#main';sk.textContent=en?'Skip to content':'Aller au contenu';document.body.insertBefore(sk,document.body.firstChild)}
 var ft0=document.querySelector('footer .wrap');if(ft0&&!ft0.querySelector('.flinks')){var sb=document.querySelector('script[src*="site.js"]'),bs=sb?sb.getAttribute('src').replace(/site\.js.*$/,''):'',px=en?bs+'en/':bs,fl=document.createElement('p');fl.className='flinks';fl.innerHTML='<a href="'+px+'mentions-legales.html">'+(en?'Legal notice':'Mentions légales')+'</a><a href="'+px+'credits.html">'+(en?'Credits':'Crédits')+'</a>';ft0.appendChild(fl)}
 var bar=document.createElement('div');bar.id='kmbar';document.body.appendChild(bar);
 var tw=document.querySelector('.top .wrap');if(tw&&document.querySelector('.scene')){var cu=document.createElement('p');cu.className='cue';cu.textContent=en?'Scroll to explore':'Faites défiler pour explorer';tw.appendChild(cu)}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target._cu){e.target._cu();e.target._cu=null}io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
 if(!reduce){var sel='.proj,.card,.row,.mini>div,.two>div,.facts>div,.sec>h2,.sec>p,.sec>ul,.sec>.tw,.sec>.links,.sec>.when,.grid>*';
  document.querySelectorAll(sel).forEach(function(el){if(el.closest('.stick,.stage'))return;el.classList.add('rv');var sib=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.setProperty('--d',Math.min(sib,5)*.08+'s');io.observe(el)});
  document.querySelectorAll('.facts b,.proj .big,.two b').forEach(function(el){var c=countUp(el);if(c){el._cu=c;io.observe(el)}})}
 var scenes=Array.prototype.slice.call(document.querySelectorAll('.scene,.story')),charts=[];
 document.querySelectorAll('.kmchart').forEach(function(el){var u=el.dataset.type==='bars'?mkBars(el):mkLine(el);charts.push({sc:el.closest('.scene'),u:u})});
 document.querySelectorAll('a[href$="cv-karim-merkache.pdf"]').forEach(function(a){if(location.protocol.indexOf('http')===0)fetch(a.href,{method:'HEAD'}).then(function(x){if(!x.ok)a.style.display='none'}).catch(function(){})});
 var dl=[];function mkDot(h,before){var w=document.createElement('div');w.className='wrap';var c=document.createElement('canvas');c.className='dotline';c.setAttribute('aria-hidden','true');w.appendChild(c);h.parentNode.insertBefore(w,before?h:h.nextSibling);dl.push(c)}
 var hd=document.querySelector('header.top'),ft=document.querySelector('footer');if(hd)mkDot(hd,false);if(ft&&document.querySelector('.sec,.grid,.rows'))mkDot(ft,true);
 function drawDot(c){var b=c.getBoundingClientRect();if(b.bottom<-50||b.top>innerHeight+50)return;var d=window.devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}var x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);var dis=reduce?0:clamp((b.top-innerHeight*.3)/(innerHeight*.6)),n=Math.max(12,Math.floor(w/22)),cs=getComputedStyle(r),cob=cs.getPropertyValue('--cobalt').trim()||'#2B3BFF',gr=cs.getPropertyValue('--mute').trim()||'#55616B';
  for(var i=0;i<n;i++){var s1=Math.sin(i*12.9898)*43758.5453,rx=s1-Math.floor(s1),s2=Math.sin(i*78.233)*12543.17,ry=s2-Math.floor(s2),px=(i+.5)*w/n+(rx-.5)*30*dis,py=h/2+(ry-.5)*(h-8)*dis;x.fillStyle=i%7===3?'#FFB000':(dis>.5?gr:cob);x.fillRect(px-3,py-3,6,6)}}
 var gi=document.querySelectorAll('.gal img');if(gi.length&&window.HTMLDialogElement){var dlg=document.createElement('dialog');dlg.id='lb';dlg.innerHTML='<img alt=""><div><button type="button">'+(en?'Close':'Fermer')+'</button></div>';document.body.appendChild(dlg);var di=dlg.querySelector('img');dlg.querySelector('button').onclick=function(){dlg.close()};dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});gi.forEach(function(im){im.tabIndex=0;var o=function(){di.src=im.currentSrc||im.src;di.alt=im.alt;dlg.showModal()};im.addEventListener('click',o);im.addEventListener('keydown',function(e){if(e.key==='Enter')o()})})}

 /*EGG*/
 var root=(document.querySelector('script[src*="site.js"]').getAttribute('src')||'').replace(/site\.js.*$/,''),back=root+(en?'en/':'')+'coulisses.html',L=en?1:0;
 var M={found:['Valeur retrouvée','Missing value found'],door:['Une porte s’est ouverte : <a href="'+back+'">En coulisses</a>','A door has opened: <a href="'+back+'">Backstage</a>'],
  senku:['Dix milliards de pour cent.','Ten billion percent.'],maomao:['Maomao goûte avant de conclure. Moi, je vérifie avant de croire.','Maomao tastes before concluding. I check before I believe.'],
  boys:['Les Boys ne croient pas la version officielle. Moi non plus : j’ai contrôlé un dataset « authentique » contre six sources.','The Boys do not trust the official story. Neither do I: I checked an “authentic” dataset against six sources.'],
  jane:['Patrick Jane remarquerait le petit point orange. Et toi ?','Patrick Jane would notice the little orange dot. Would you?'],dexter:['Dexter classe tout avec méthode. Ici : un schéma, des contraintes, un journal de versions.','Dexter files everything methodically. Here: a schema, constraints, a changelog.'],
  n42:['42 : la réponse. Reste à bien poser la question.','42: the answer. The question is still to be asked properly.'],nan:['NaN n’est égal à rien, pas même à lui-même (NaN != NaN).','NaN equals nothing, not even itself (NaN != NaN).'],
  sudo:['karim n’est pas dans le fichier sudoers. Cet incident sera signalé.','karim is not in the sudoers file. This incident will be reported.'],sel:['SELECT * FROM karim WHERE type IN (’alternance’, ’stage’) → 1 ligne : disponible.','SELECT * FROM karim WHERE type IN (’work_study’, ’internship’) → 1 row: available.'],
  mujam:['مُعْجَم : « dictionnaire ». Le projet qui lit les livres de prénoms.','مُعْجَم: “dictionary”. The project that reads first-name books.'],emm:['Les IA s’en mêlent. Ou s’emmêlent.','AIs butt in. Or get tangled.'],
  matrix:['Il n’y a pas de cuillère. Il n’y a que des valeurs manquantes.','There is no spoon. Only missing values.'],hint:['Indice : un prénom de personnage, un nombre, un mot de SQL… ou ↑↑↓↓←→←→BA.','Hint: a character name, a number, an SQL word… or ↑↑↓↓←→←→BA.'],
  lab:['Mode laboratoire. Senku approuverait.','Lab mode. Senku would approve.']};
 var tt=null;function toast(h,ms){var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=h;document.body.appendChild(d);clearTimeout(tt);tt=setTimeout(function(){d.remove()},ms||5200)}
 function prog3(){try{return JSON.parse(localStorage.getItem('km-nan')||'[]')}catch(e){return[]}}
 function save3(a){try{localStorage.setItem('km-nan',JSON.stringify(a))}catch(e){}}
 var pid=((lp.split('/').pop()||'index.html').replace('.html','')||'index'),NS={index:'#competences .wrap',parcours:'main .sec:last-of-type',publications:'main.wrap'};
 if(NS[pid]){var hs=document.querySelector(NS[pid]);if(hs){hs.style.position='relative';var nb=document.createElement('button');nb.type='button';nb.className='nan';nb.setAttribute('aria-label',en?'Missing value (click)':'Valeur manquante (cliquer)');if(prog3().indexOf(pid)>-1)nb.classList.add('got');
  nb.onclick=function(){var a=prog3();if(a.indexOf(pid)<0){a.push(pid);save3(a)}nb.classList.add('got');toast(M.found[L]+' ('+Math.min(a.length,3)+'/3).'+(a.length>=3?'<br>'+M.door[L]:''),a.length>=3?9000:4200)};hs.appendChild(nb)}}
 var KON=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'],ki=0,buf='',lastK=0;
 function rain(){var c=document.createElement('canvas');c.id='rain';document.body.appendChild(c);var x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;var cols=Math.floor(innerWidth/18),ys=[];for(var i=0;i<cols;i++)ys[i]=Math.random()*-40;var t0=performance.now();(function f(t){if(t-t0>3600){c.remove();return}x.fillStyle='rgba(15,22,29,.14)';x.fillRect(0,0,c.width,c.height);for(var i=0;i<cols;i++){x.fillStyle=i%5===0?'#FFB000':'#7C89FF';x.fillRect(i*18,ys[i]*18,8,8);ys[i]+=1;if(ys[i]*18>c.height&&Math.random()>.96)ys[i]=0}requestAnimationFrame(f)})(t0)}
 var QZ=en?[['What is NaN == NaN in Python?',['True','False','An error'],1],['How many World Cups did Brazil play (1930–2026)?',['21','23','19'],1],['In my project, which model beat Random Forest on market value?',['A linear regression','A neural network','XGBoost'],0]]:[['Que vaut NaN == NaN en Python ?',['True','False','Une erreur'],1],['Combien d’éditions de Coupe du Monde le Brésil a-t-il disputées (1930-2026) ?',['21','23','19'],1],['Dans mon projet, quel modèle a battu Random Forest sur la valeur marchande ?',['Une régression linéaire','Un réseau de neurones','XGBoost'],0]],qn=0;
 function quiz(){var d=document.getElementById('qz');if(!d){d=document.createElement('dialog');d.id='qz';document.body.appendChild(d);d.addEventListener('click',function(e){if(e.target===d)d.close()})}
  var q=QZ[qn%QZ.length];d.innerHTML='<h3></h3><div></div><p class="fb"></p>';d.querySelector('h3').textContent=q[0];var bx=d.querySelector('div'),fb=d.querySelector('.fb');
  q[1].forEach(function(a,i){var b=document.createElement('button');b.type='button';b.textContent=a;b.onclick=function(){fb.textContent=i===q[2]?(en?'Correct. Next question…':'Bonne réponse. Question suivante…'):(en?'Not quite: '+q[1][q[2]]:'Pas tout à fait : '+q[1][q[2]]);bx.querySelectorAll('button').forEach(function(x){x.disabled=true});setTimeout(function(){qn++;if(qn%QZ.length===0){d.close()}else quiz()},1500)};bx.appendChild(b)});if(!d.open)d.showModal()}
 function senku(){var t0=performance.now();toast('<span id="sk"></span>',4200);var s=document.getElementById('sk');(function f(t){var k=Math.min(1,(t-t0)/1400),v=Math.round(1e10*k).toString().replace(/\B(?=(\d{3})+(?!\d))/g,en?',':'\u202f');if(s)s.textContent=v+' %'+(k>=1?' — '+M.senku[L]:'');if(k<1)requestAnimationFrame(f)})(t0)}
 var W={senku:senku,maomao:function(){toast(M.maomao[L])},homelander:function(){toast(M.boys[L])},theboys:function(){toast(M.boys[L])},mentalist:function(){toast(M.jane[L]+' ('+Math.min(prog3().length,3)+'/3)')},dexter:function(){toast(M.dexter[L])},'42':function(){toast(M.n42[L])},nan:function(){toast(M.nan[L])},sudo:function(){toast(M.sudo[L])},select:function(){toast(M.sel[L],6500)},mujam:function(){toast(M.mujam[L],6000)},emmele:function(){toast(M.emm[L])},matrix:function(){if(!reduce)rain();toast(M.matrix[L])},quizz:quiz,quiz:quiz,indice:function(){toast(M.hint[L],6500)},hint:function(){toast(M.hint[L],6500)},konami:function(){toast(M.hint[L],6500)}};
 function konamiOk(){toast((en?'Konami code! ':'Code Konami ! ')+M.door[L],9000)}
 addEventListener('keydown',function(e){var tg=e.target,tn=tg&&tg.tagName;if(tn==='INPUT'||tn==='TEXTAREA'||(tg&&tg.isContentEditable)||e.ctrlKey||e.metaKey||e.altKey)return;
  var k=e.key.length===1?e.key.toLowerCase():e.key;ki=(k===KON[ki])?ki+1:(k===KON[0]?1:0);if(ki===KON.length){ki=0;konamiOk()}
  var n=Date.now();if(n-lastK>1600)buf='';lastK=n;if(e.key.length===1)buf=(buf+e.key.toLowerCase()).slice(-14);
  for(var w in W){if(buf.slice(-w.length)===w){buf='';W[w]();break}}});
 var av=document.querySelector('.avatar'),ac=0,at=0;if(av)av.addEventListener('click',function(){var n=Date.now();ac=(n-at<2500)?ac+1:1;at=n;if(ac>=5){ac=0;r.classList.toggle('lab');toast(M.lab[L])}});
 var chs=document.querySelectorAll('.chain');if(chs.length){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}})},{threshold:.4});chs.forEach(function(c){c.querySelectorAll('span').forEach(function(s,i){s.style.setProperty('--i',i)});io2.observe(c)})}
 if(window.console&&console.log)console.log('%c'+(en?'You read the code. Let’s talk: karim.merkache@outlook.fr':'Tu lis le code ? Parlons-en : karim.merkache@outlook.fr'),'font:700 14px sans-serif;color:#2B3BFF');
 var tk=false;function frame(){tk=false;var h=document.documentElement,mx=h.scrollHeight-innerHeight;bar.style.transform='scaleX('+(mx>0?clamp(scrollY/mx):0)+')';
  scenes.forEach(function(s){var b=s.getBoundingClientRect();if(b.bottom<-200||b.top>innerHeight+200)return;s.style.setProperty('--p',prog(s).toFixed(3))});
  charts.forEach(function(c){c.u(prog(c.sc))});dl.forEach(drawDot)}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);frame()})})();
