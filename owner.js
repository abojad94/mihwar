(()=>{
const V='1.2.3-fed19f';
const $=s=>document.querySelector(s);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL=c=>typeof c==='string'&&/^#[0-9a-f]{3,8}$/i.test(c)?c:'';
const str=(v,n)=>typeof v==='string'||typeof v==='number'?String(v).slice(0,n||300):'';
const arr=v=>Array.isArray(v)?v:[];
const KEY=/^[A-Za-z0-9_-]{4,100}$/;
function clean(D){if(!D||typeof D!=='object')return null;
const cos=arr(D.cos).slice(0,20).filter(x=>x&&typeof x==='object').map(x=>({k:str(x.k,40),n:str(x.n,80),c:COL(x.c)||'#1fb58f'}));
if(!cos.length)return null;
const L={},Lin=D.L&&typeof D.L==='object'?D.L:{};for(const k of['done','open','late','ord','none','next'])L[k]=str(Lin[k],60);
const row=x=>{x=arr(x&&x.r||x);return[str(x[0],12),str(x[1],400),str(x[2],40)]};
return{cos,co:str(D.co,40),b:str(D.b,60),lg:['ar','tr','en'].includes(D.lg)?D.lg:'ar',at:str(D.at,60),L,
done:arr(D.done).slice(0,300).map(row),open:arr(D.open).slice(0,300).map(row),
ord:arr(D.ord).slice(0,300).filter(o=>o&&typeof o==='object').map(o=>({n:str(o.n,160),no:str(o.no,30),c:str(o.c,80),x:str(o.x,80),d:str(o.d,40),p:Math.max(0,Math.min(100,Math.round(+o.p||0))),s:arr(o.s).slice(0,24).map(COL)}))}}
const credit=`<p class="f">تصميم وتطوير <b>Suhaib Ahmed</b> · <a href="tel:+905308668226" dir="ltr">0530 866 8226</a> · <a href="mailto:suhaib.abojad.2628@gmail.com" dir="ltr">suhaib.abojad.2628@gmail.com</a></p>`;
const msg=(ar,tr)=>`<div class="empty"><img src="icon-192.png" alt=""><p>${ar}<br>${tr}</p></div>`+credit;
function show(D0){const D=clean(D0);if(!D)return false;
const me=D.cos.find(x=>x.k===D.co)||{n:'',c:'#1fb58f'},L=D.L,h=document.documentElement;
h.style.setProperty('--c',me.c);h.lang=D.lg;h.dir=D.lg==='ar'?'rtl':'ltr';
$('#brand').textContent=D.b||'مِحوَر';document.title=(D.b||'مِحوَر')+(me.n?' — '+me.n:'');
const late=D.open.filter(i=>i[2]).length;
$('#app').innerHTML=
`<div class="tabs">${D.cos.map(x=>x.k===D.co?`<span class="tab on">${esc(x.n)}</span>`:`<span class="tab">🔒 ${esc(x.n)}</span>`).join('')}</div>`+
`<h1>${esc(me.n)}</h1><p class="sub" dir="auto">${esc(D.at)}</p>`+
`<div class="k"><div><b>${D.done.length}</b><span>${esc(L.done)}</span></div><div><b>${D.open.length}</b><span>${esc(L.open)}</span></div><div><b${late?' class="r"':''}>${late}</b><span>${esc(L.late)}</span></div><div><b>${D.ord.length}</b><span>${esc(L.ord)}</span></div></div>`+
`<div class="g"><div class="p"><h2>${esc(L.done)}</h2><ul>${D.done.length?D.done.map(x=>`<li><span>${esc(x[0])}</span><div>${esc(x[1])}</div></li>`).join(''):`<li class="e">${esc(L.none)}</li>`}</ul></div>`+
`<div class="p"><h2>${esc(L.open)}</h2><ul>${D.open.length?D.open.map(x=>`<li><span>${esc(x[0])}</span><div>${esc(x[1])}${x[2]?` <em>${esc(L.late)} · ${esc(x[2])}</em>`:''}</div></li>`).join(''):`<li class="e">${esc(L.none)}</li>`}</ul></div></div>`+
`<div class="p"><h2>${esc(L.ord)}</h2>${D.ord.length?D.ord.map(o=>`<div class="o"><h3>${esc(o.n)} ${o.no?`<small dir="ltr">#${esc(o.no)}</small>`:''}</h3><p class="m"><b>${esc(o.c)}</b>${o.x?` ${esc(L.next)} ${esc(o.x)}`:''}${o.d?` · ${esc(o.d)}`:''}</p><div class="pg"><div class="sg">${o.s.map(c=>`<i${c?` style="background:${c}"`:''}></i>`).join('')}</div><b>${o.p}%</b></div></div>`).join(''):`<p class="e">${esc(L.none)}</p>`}</div>`+credit;
return true}
async function inflate(h,max){const b=atob(h.replace(/-/g,'+').replace(/_/g,'/'));if(b.length>300000)throw new Error('big');
const rd=new Blob([Uint8Array.from(b,c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),parts=[];let n=0;
for(;;){const{done,value}=await rd.read();if(done)break;n+=value.length;if(n>max){rd.cancel().catch(()=>{});throw new Error('big')}parts.push(value)}
return JSON.parse(new TextDecoder().decode(await new Blob(parts).arrayBuffer()))}
const FB={apiKey:'AIzaSyBZsjtbgH7GkSHUSEaOiQrrz2nmpHgYZ04',authDomain:'mihwar-live.firebaseapp.com',projectId:'mihwar-live',appId:'1:22856660632:web:1d07cc3e486a8b8dee82ed'};
function loadJs(u){return new Promise((res,rej)=>{const e=document.createElement('script');e.src=u;e.crossOrigin='anonymous';e.onload=res;e.onerror=rej;document.head.appendChild(e)})}
const keep=D=>{try{localStorage.setItem('mh-owner',JSON.stringify(D))}catch(e){}};
const cached=()=>{try{return JSON.parse(localStorage.getItem('mh-owner')||'null')}catch(e){return null}};
async function live(k){const b='https://www.gstatic.com/firebasejs/10.12.2/';await loadJs(b+'firebase-app-compat.js');await loadJs(b+'firebase-firestore-compat.js');
if(!firebase.apps.length)firebase.initializeApp(FB);
firebase.firestore().collection('live').doc(k).onSnapshot(s=>{
if(s.exists){const D=s.data();if(show(D))keep(D)}
else if(!s.metadata.fromCache){try{localStorage.removeItem('mh-owner')}catch(e){}$('#app').innerHTML=msg('لا يوجد تقرير على هذا الرابط الآن. إذا استمر ذلك اطلب الرابط الجديد.','Bu bağlantıda şu an rapor yok. Devam ederse yeni bağlantıyı isteyin.')}
else noNet()},noNet)}
function noNet(){if(!clean(cached()))$('#app').innerHTML=msg('تعذّر الاتصال — تأكد من الإنترنت.','Bağlantı kurulamadı — interneti kontrol edin.')}
(async()=>{
const l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap';document.head.appendChild(l);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js',{scope:'./owner.html'}).catch(()=>{});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#d='))location.reload()});
let D=null,k=new URLSearchParams(location.search).get('k');const h=location.hash;if(k&&!KEY.test(k))k=null;
if(k){try{localStorage.setItem('mh-owner-k',k)}catch(e){}}
else if(h.startsWith('#d=')){try{D=await inflate(h.slice(3),2e6);if(clean(D))keep(D);else D=null}catch(e){D=null}history.replaceState(null,'',location.pathname)}
if(!k&&!D){try{k=localStorage.getItem('mh-owner-k')}catch(e){}if(k&&!KEY.test(k))k=null}
if(k){if(!show(cached()))$('#app').innerHTML=msg('…','…');live(k).catch(noNet);return}
if(!D)D=cached();
if(!show(D))$('#app').innerHTML=msg('افتح آخر رابط وصلك على واتساب لعرض تقرير شركتك.','Son WhatsApp bağlantısını açın.');
document.documentElement.dataset.v=V;
})();
})();
