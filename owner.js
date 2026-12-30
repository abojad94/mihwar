(()=>{
const V='1.7.0-4e2597';
const $=s=>document.querySelector(s);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL=c=>typeof c==='string'&&/^#[0-9a-f]{3,8}$/i.test(c)?c:'';
const str=(v,n)=>typeof v==='string'||typeof v==='number'?String(v).slice(0,n||300):'';
const arr=v=>Array.isArray(v)?v:[];
const KEY=/^[A-Za-z0-9_-]{4,100}$/;
function clean(D){if(!D||typeof D!=='object')return null;
const cos=arr(D.cos).slice(0,20).filter(x=>x&&typeof x==='object').map(x=>({k:str(x.k,40),n:str(x.n,80),c:COL(x.c)||'#1fb58f'}));
if(!cos.length)return null;
const mine=cos.filter(x=>x.k===str(D.co,40));
const L={},Lin=D.L&&typeof D.L==='object'?D.L:{};for(const k of['done','open','late','ord','none','next','hist','hs','res','plan','who','note','rep'])L[k]=str(Lin[k],60);
const txts=(v,n)=>arr(v).slice(0,14).map(x=>str(x,n)),fin=F=>{const o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},k=o(F.k),a=o(F.a),l=o(F.L),W={};
for(const w of['kdv','op','in','out','acc','rcv','inv','all','buy','sell','wi','wo','open','dl','load','err','wait','more','now','end','endy','mon','mo','yr','sup','cb','cs','un','ihr','iop','icl','ile','iou','pays','pin','pou','pdu','docs','how','sel','ddl','dsh','rdy','clr','res','rsn','rsc','rsd'])W[w]=str(l[w],160);
const file=f=>f&&typeof f==='object'&&/^[a-f0-9]{32}$/.test(f.i)?{i:f.i,c:Math.max(0,Math.min(12,Math.floor(+f.c||0))),n:str(f.n,120).normalize('NFC').replace(/\.pdf$/i,'').replace(/[^\p{L}\p{N}_.-]+/gu,'_').replace(/^[._]+|_+$/g,'').slice(0,90)||'fatura'}:null;
const ws=v=>objs(v,20).map(w=>({z:str(w.z,200),y:str(w.y,8),f:file(w.f)})),sm=p=>({c:Math.max(0,Math.floor(+p.c||0)),a:str(p.a,120),x:str(p.x,300)});
return{W,k:{v:str(k.v,60),g:!!k.g,o:str(k.o,60),d:str(k.d,40),i:str(k.i,60),u:str(k.u,60)},a:{s:str(a.s,4),m:str(a.m,60),t:str(a.t,160)},ms:objs(F.ms,36).filter(m=>/^\d{4}-\d\d$/.test(m.k)).map(m=>({k:m.k,n:str(m.n,30),y:str(m.y,30),i:str(m.i,60),u:str(m.u,60),e:str(m.e,60)})),ys:objs(F.ys,8).filter(m=>/^\d{4}$/.test(m.k)).map(m=>({k:m.k,n:m.k,y:'',yr:1,i:str(m.i,60),u:str(m.u,60),e:str(m.e,60)})),c:objs(F.c,800).map(g=>({n:str(g.n,300),s:g.s===-1?-1:1,p:sm(o(g.p)),q:objs(g.q,48).map(m=>({k:str(m.k,7),...sm(m)})),r:objs(g.r,400).map(e=>({d:str(e.d,10),t:str(e.t,300),m:str(e.m,600),a:str(e.a,60),y:str(e.y,8),b:str(e.b,1),j:str(e.j,30),f:/^[a-f0-9]{32}$/.test(e.f)?e.f:'',w:ws(e.w)}))})),xl:txts(F.xl,60),x:objs(F.x,300).map(x=>({p:str(x.p,7),t:str(x.t,300),m:str(x.m,300),a:str(x.a,60),ok:x.s==='ok',w:!!x.w,y:str(x.y,8),x:str(x.x,200),c:Math.max(0,Math.min(100,Math.round(+x.c||0))),v:txts(x.v,1000),o:objs(x.o,30).map(e=>({d:str(e.d,40),k:str(e.k,60),n:str(e.n,60)}))})),rl:txts(F.rl,60),il:txts(F.il,60),
pl:txts(F.pl,60),p:objs(F.p,400).map(x=>({p:str(x.p,7),t:str(x.t,300),m:str(x.m,300),a:str(x.a,60),g:!!x.g,y:str(x.y,8),v:txts(x.v,1000),f:file(x.f)})),ps:objs(F.ps,48).map(m=>({k:str(m.k,7),n:Math.max(0,Math.floor(+m.n||0)),i:str(m.i,160),o:str(m.o,160)})),pd:objs(F.pd,60).map(x=>({t:str(x.t,300),m:str(x.m,200),a:str(x.a,60),x:str(x.x,120),l:!!x.l})),
dl:txts(F.dl,60),d:objs(F.d,200).map(x=>({t:str(x.t,200),k:str(x.k,80),y:str(x.y,8),x:str(x.x,120),w:!!x.w,z:!!x.z,v:txts(x.v,1000),f:file(x.f)})),
rsl:txts(F.rsl,60),rs:objs(F.rs,200).map(x=>({t:str(x.t,200),k:str(x.k,120),y:str(x.y,8),x:str(x.x,120),w:!!x.w,e:!!x.e,v:txts(x.v,1000),f:file(x.f)})),rc:objs(F.rc,40).map(x=>({n:str(x.n,80),y:str(x.y,8),x:str(x.x,60)})),
r:objs(F.r,400).map(x=>({p:str(x.p,7),t:str(x.t,300),a:str(x.a,60),m:str(x.m,300),n:!!x.n,v:txts(x.v,1000),w:ws(x.w)})),i:objs(F.i,400).map(x=>({y:str(x.y,8),j:str(x.j,30),p:str(x.p,7),t:str(x.t,300),a:str(x.a,60),m:str(x.m,200),x:str(x.x,60),u:!!x.u,g:x.g===undefined?!!x.u:!!x.g,b:str(x.b,60),v:txts(x.v,600),f:file(x.f)}))}};
const row=x=>{x=arr(x&&x.r||x);return[str(x[0],12),str(x[1],400),str(x[2],40)]};
const it=x=>({k:str(x.k,8),h:str(x.h,12),t:str(x.t,400),y:str(x.y,40),r:str(x.r,600),rl:!!x.rl,w:str(x.w,160),o:str(x.o,1000),rp:str(x.rp,200),p:str(x.p,60),l:!!x.l}),objs=(v,n)=>arr(v).filter(x=>x&&typeof x==='object'&&!Array.isArray(x)).slice(0,n);
const w=D.wx&&typeof D.wx==='object'?D.wx:{},co=(v,m)=>typeof v==='number'&&Math.abs(v)<=m;
return{wx:co(w.lat,90)&&co(w.lon,180)?{n:str(w.n,60),y:str(w.y,60),lat:w.lat,lon:w.lon}:null,fin:D.fin&&typeof D.fin==='object'&&!Array.isArray(D.fin)?fin(D.fin):null,cos:mine,co:str(D.co,40),hist:Array.isArray(D.hist)?objs(D.hist,40).map(g=>({d:str(g.d,10),n:str(g.n,80),x:objs(g.x,400).map(it)})):null,opn:Array.isArray(D.opn)?objs(D.opn,300).map(it):null,b:str(D.b,60),lg:['ar','tr','en'].includes(D.lg)?D.lg:'ar',at:str(D.at,60),L,
done:arr(D.done).slice(0,300).map(row),open:arr(D.open).slice(0,300).map(row),
ord:arr(D.ord).slice(0,300).filter(o=>o&&typeof o==='object').map(o=>({n:str(o.n,160),no:str(o.no,30),c:str(o.c,80),x:str(o.x,80),d:str(o.d,40),p:Math.max(0,Math.min(100,Math.round(+o.p||0))),s:arr(o.s).slice(0,24).map(COL)}))}}
const credit=`<p class="f">تصميم وتطوير <b>Suhaib Ahmed</b> · <a href="tel:+905308668226" dir="ltr">0530 866 8226</a> · <a href="mailto:suhaib.abojad.2628@gmail.com" dir="ltr">suhaib.abojad.2628@gmail.com</a></p>`;
const msg=(ar,tr)=>`<div class="empty"><img src="icon-192.png" alt=""><p>${ar}<br>${tr}</p></div>`+credit;
const line=(l,v)=>v?`<p>${l?esc(l)+': ':''}<i>${esc(v)}</i></p>`:'';
const when=(d,h)=>`${esc(d)}${h?` · <bdi dir="ltr">${esc(h)}</bdi>`:''}`;
const mot=(k,s)=>window.MOT?window.MOT(k,s):'';
const head=(x,p)=>`<div class="th">${mot(p||x.k,34)}<b>${esc(x.t)}</b>${x.y?`<small>${esc(x.y)}</small>`:''}</div>`;
const doneIt=(x,g,L)=>`<div class="t">${head(x)}<p class="ok">✓ ${when(g.n,x.h)}</p>${line(x.rl?L.res:'',x.r)}${line(L.who,x.w)}${line(L.note,x.o)}${line(L.plan,x.p)}</div>`;
const openIt=(x,L)=>`<div class="t${x.l?' l':''}">${head(x,x.l?'late':'')}<p>${when(x.p,x.h)}${x.l?` · <em>${esc(L.late)}</em>`:''}</p>${line(L.who,x.w)}${line(L.note,x.o)}${line(L.rep,x.rp)}</div>`;
let WX=null,WXK='';
const Z=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+Z(d.getMonth()+1)+'-'+Z(d.getDate()),hhmm=()=>{const d=new Date();return Z(d.getHours())+':'+Z(d.getMinutes())};
const CITY={ar:['مرسين','تركيا'],tr:['Mersin','Türkiye'],en:['Mersin','Türkiye']},cityOf=D=>D.wx||{n:CITY[D.lg][0],y:CITY[D.lg][1],lat:36.8121,lon:34.6415};
function wxNow(){const td=ymd(new Date()),dw=WX&&arr(WX.days).find(x=>x.d===td),cur=WX&&WX.cur&&WX.cur.d===td?WX.cur:null;return{td,dw,cur,cond:cur?cur.c:dw?dw.c:'',ph:window.SKY.phase(dw,cur,hhmm())}}
function heroHtml(D,me){const S=window.SKY,c=cityOf(D);if(!S)return`<h1>${esc(me.n)}</h1>`;const{td,dw,cur,cond,ph}=wxNow(),T=cur?cur.t:dw?dw.hi:null,n=v=>Math.round(+v||0);
return`<div class="hero" id="hero">${S.scene(cond,ph,D.lg==='ar',S.day(td,D.lg))}<div><h1>${esc(me.n)}</h1><p class="hd">${esc(new Date().toLocaleDateString({ar:'ar-u-nu-latn',tr:'tr-TR',en:'en-GB'}[D.lg],{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</p></div><div class="hc"><b id="clock">${hhmm()}</b><span>${esc(c.n)}${c.y?(D.lg==='ar'?'، ':', ')+esc(c.y):''}</span></div>${S.chips(td,D.lg)}${T!==null?`<div class="hw">${S.icon(cond,ph==='night',62)}<div><b>${n(T)}°</b><span>${esc(S.name(cond,D.lg))}</span>${dw?`<small>↑${n(dw.hi)}° ↓${n(dw.lo)}° · ☔ ${n(dw.p)}%</small>`:''}</div></div>`:''}</div>`}
const heroUp=()=>{const e=$('#hero');if(e&&CUR)e.outerHTML=heroHtml(CUR,CUR.cos.find(x=>x.k===CUR.co)||{n:''})};
async function loadWx(D){const S=window.SKY,c=cityOf(D),k=c.lat+','+c.lon;if(!S)return;let s=null;try{s=JSON.parse(localStorage.getItem('mh-owx')||'null')}catch(e){}
if(s&&s.k===k&&s.w&&s.w.cur&&Array.isArray(s.w.days)){if(WXK!==k){WX=s.w;WXK=k;heroUp()}if(Date.now()-s.ts<36e5)return}else if(WXK!==k){WX=null}
if(loadWx.t&&loadWx.k===k&&Date.now()-loadWx.t<6e5)return;loadWx.t=Date.now();loadWx.k=k;
try{const j=await(await fetch(S.url(c.lat,c.lon))).json();if(!j.current||!j.daily)return;WX=S.wx(j,ymd(new Date()));WXK=k;try{localStorage.setItem('mh-owx',JSON.stringify({k,ts:Date.now(),w:WX}))}catch(e){}heroUp()}catch(e){console.warn('weather',e)}}
let SKK='';setInterval(()=>{const c=$('#clock');if(!c||!CUR||!window.SKY)return;c.textContent=hhmm();const{td,cond,ph}=wxNow(),k=td+window.SKY.key(cond,ph,window.SKY.day(td,CUR.lg));if(SKK&&SKK!==k)heroUp();SKK=k;loadWx(CUR)},15000);
const kuHtml=(D,o)=>window.KUR?window.KUR.box(D.lg,o):'',loadKu=()=>{if(window.KUR&&CUR)window.KUR.load().then(ch=>{const e=document.querySelector('.ku');if(ch&&e&&CUR)e.outerHTML=kuHtml(CUR,e.open)})};
setInterval(loadKu,30*60*1000);addEventListener('online',loadKu);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')loadKu()});
let FLT='all',IFL='iop',MON='',MOP='',LIM={r:15,i:15,x:15,p:15,cb:15,cs:15},CUR=null;
const facts=(l,v)=>`<dl>${l.map((a,n)=>v[n]?`<dt>${esc(a)}</dt><dd dir="auto">${esc(v[n])}</dd>`:'').join('')}</dl>`;
const more=(k,n,W)=>n>LIM[k]?`<button data-more="${k}">${esc(W.more)} (${n-LIM[k]})</button>`:'';
const op=(was,k,d)=>(k in was?was[k]:d)?' open':'';
const fold=(was,k,p,t,n,b,c)=>`<details class="p fo" data-d="s:${k}"${op(was,'s:'+k,false)}><summary>${p}<span>${esc(t)}</span><small${c?` class="${c}"`:''}>${esc(n)}</small></summary>${b}</details>`;
const per=F=>F.ms.concat(F.ys).find(m=>m.k===MON);
function monBar(F,W,M){const Y=F.ys,yr=M&&M.yr,mo=M&&!M.yr,b=(m,l,s)=>`<button data-mon="${m}" aria-pressed="${M?M.k===m:!m}">${esc(l)}${s?`<small>${esc(s)}</small>`:''}</button>`,op=(k,on,l,s)=>`<button data-mop="${k}" aria-pressed="${!!on}" aria-expanded="${MOP===k}">${esc(l)}<small>${esc(s)} <i>▾</i></small></button>`;
return`<div class="mon" role="group" aria-label="${esc(W.mon)}"><div class="mn">${b('',W.all)}${Y.length>1?op('y',yr,W.yr,yr?M.k:Y[0].k):Y.length?b(Y[0].k,W.yr,Y[0].k):''}${op('m',mo,mo?M.n:W.mo,mo?M.y:W.mon)}</div>${Y.length>1?`<div class="ml"${MOP==='y'?'':' hidden'}>${Y.map(y=>b(y.k,y.k)).join('')}</div>`:''}<div class="ml"${MOP==='m'?'':' hidden'}>${F.ms.map(m=>b(m.k,m.n,m.y)).join('')}</div></div>`}
function finHtml(F,L,was){const M=per(F),on=x=>!M||x.p.startsWith(M.k),W=F.W,ALL=F.i.filter(on),I=ALL.filter(x=>FLT==='all'||(FLT==='buy')===x.g),mv=ALL.filter(x=>x.b),RL=F.r.map((x,n)=>({...x,q:'r'+(F.r.length-n)})).filter(on);
return resHtml(F,W,was)+(F.ms.length?monBar(F,W,M):'')+fold(was,'kdv',mot('kdv',44),W.kdv,F.k.v,`<div class="k3">${M?`<div>${esc(M.yr?W.endy:W.end)}<b>${esc(M.e||'—')}</b>${esc(M.y||M.n)}</div>`:`<div>${esc(W.op)}<b>${esc(F.k.o)}</b>${esc(F.k.d)}</div>`}<div>${mot('buy',36)}${esc(W.in)}<b class="up">${esc((M||F.k).i)}</b></div><div>${mot('sell',36)}${esc(W.out)}<b class="dn">${esc((M||F.k).u)}</b></div></div>
    ${mv.map(x=>`<div class="mv">${mot(x.y,34)}<span>${esc(x.t)}<small>${esc(x.m)}</small></span><span class="am"><b class="${x.u?'up':'dn'}">${esc(x.x)}</b><small>${esc(x.b)}</small></span></div>`).join('')}`,F.k.g?'dn':'up')+paysHtml(F,W,M,on,was,L)+docsHtml(F,W,was,L)+
ihrHtml(F,W,on,was,L)+fold(was,'acc',mot('acc',44),W.acc,F.a.s==='ok'?'✓':F.a.s==='on'?'●':'',`<div class="acr">${mot(F.a.s==='ok'?'accok':F.a.s==='on'?'accon':'acc',56)}<p class="ac ${F.a.s==='ok'?'up':F.a.s==='on'?'wn':''}"><b>${F.a.s==='no'?'':(F.a.s==='ok'?'✓ ':'● ')+esc(F.a.m)}</b> ${esc(F.a.t)}</p></div>`,F.a.s==='ok'?'up':'dn')+
fold(was,'rcv',mot('rcv',44),W.rcv,RL.length,`${RL.length?RL.slice(0,LIM.r).map(x=>{const k=x.q;return`<details class="t" data-d="${k}"${op(was,k,false)}><summary class="rw">${mot('rcv',38)}<span>${esc(x.t)}<small>${esc(x.m)}</small>${irsS(x.w)}</span><span class="am"><b>${esc(x.a)}</b><small class="${x.n?'up':'dn'}">${esc(x.n?W.wi:W.wo)}</small></span></summary>${facts(F.rl,x.v)}${irsB(x.w,W,'pr')}</details>`}).join('')+more('r',RL.length,W):`<p class="e">${esc(L.none)}</p>`}`)+
fold(was,'inv',mot('buy',44),W.inv,ALL.length,`<div class="fl">${['all','buy','sell'].map(f=>`<button data-flt="${f}" aria-pressed="${FLT===f}">${mot(f,30)}${esc(W[f])}</button>`).join('')}</div>${I.length?I.slice(0,LIM.i).map(x=>{const k='i'+(x.f?x.f.i:x.v[1]);return`<details class="t" data-d="${esc(k)}"${op(was,k,false)}><summary class="rw">${mot(x.y,42)}<span>${esc(x.t)}<small>${esc(x.m)}</small></span><span class="am"><b${x.j?' class="no"':''}>${esc(x.a)}</b><small class="${x.u?'up':'dn'}">${x.j?esc(x.j):'KDV '+esc(x.x)}</small></span></summary>${facts(F.il,x.v)}${pdfB(x,W,'pv')}</details>`}).join('')+more('i',I.length,W):`<p class="e">${esc(L.none)}</p>`}`)+cosHtml(F,W,was,L)}
const irsZ=z=>esc(z).replace(/ · (.+)$/,' · <bdi class="ib">$1</bdi>'),irsS=w=>w.map(i=>`<small class="up">✓ ${irsZ(i.z)}</small>`).join(''),irsB=(w,W,p)=>w.map(i=>`<div class="irs">${mot(i.y||'irs',38)}<span>${irsZ(i.z)}</span></div>${pdfB(i,W,p)}`).join('');
const pdfB=(x,W,w)=>!x.f?'':x.f.c?`<div class="fl"><button class="go" data-pdf="${x.f.i}" data-w="${w}">${mot(w==='py'?'dek':'pdf',28)}${esc(W.open)}</button><button data-dl="${x.f.i}" data-w="${w}">${mot('dl',28)}${esc(W.dl)}</button>${w==='pd'||w==='pf'?`<button data-sh1="${x.f.i}">${SHR}${esc(W.dsh)}</button>`:''}</div><div class="pdfv" id="${w}${x.f.i}" hidden></div>`:`<p>${esc(W.wait)}</p>`;
function resHtml(F,W,was){if(!W.res)return'';const O=F.rs.filter(x=>!x.e),E=F.rs.filter(x=>x.e),row=x=>{const k='f'+(x.f?x.f.i:x.t+x.v.join());return`<details class="t${x.w?' l':''}" data-d="${esc(k)}"${op(was,k,false)}><summary class="rw">${mot(x.y,46)}<span><bdi>${esc(x.t)}</bdi><small>${esc(x.k)}</small><small class="${x.e?'up':'dn'}">${esc(x.x)}</small></span></summary>${facts(F.rsl,x.v)}${pdfB(x,W,'pf')}</details>`};
return fold(was,'res',mot('res',44),W.res,O.length?'⚠ '+O.length:'✓',`${O.length?O.map(row).join(''):`<p class="up">✓ ${esc(W.rsn)}</p>`}<p class="nt" role="status" hidden></p>
   ${F.rc.length?`<h3 class="h3">${esc(W.rsc)}</h3>${F.rc.map(x=>`<div class="mv">${mot(x.y,34)}<span><bdi>${esc(x.n)}</bdi></span><span class="am"><small class="up">✓ ${esc(x.x)}</small></span></div>`).join('')}`:''}
   ${E.length?`<details class="t" data-d="fdone"${op(was,'fdone',false)}><summary class="rw">${mot('done',42)}<span>${esc(W.rsd)}</span><span class="am"><b>${E.length}</b></span></summary>${E.map(row).join('')}</details>`:''}`,O.length?'dn':'up')}
function paysHtml(F,W,M,on,was,L){if(!W.pays)return'';const P=F.p.filter(on),s=F.ps.find(m=>m.k===(M?M.k:''))||{n:0,i:'',o:''},hot=F.pd.some(x=>x.l);
return fold(was,'pays',mot('pays',44),W.pays,F.pd.length?`⏰ ${F.pd.length}`:s.n,`<div class="k3 k2">${[['cout',W.pou,s.o,'dn'],['cin',W.pin,s.i,'up']].map(([p,l,v,c])=>`<div>${mot(p,44)}${esc(l)}<b class="${c}" dir="ltr">${esc(v||'—')}</b></div>`).join('')}</div>
   ${F.pd.length?`<h3 class="h3">⏰ ${esc(W.pdu)}</h3>${F.pd.map(x=>`<div class="mv">${mot(x.l?'late':'pay',34)}<span>${esc(x.t)}<small>${esc(x.m)}</small></span><span class="am"><b>${esc(x.a)}</b><small${x.l?' class="dn"':''}>${esc(x.x)}</small></span></div>`).join('')}`:''}
   ${P.length?P.slice(0,LIM.p).map(x=>{const k='y'+(x.f?x.f.i:x.p+x.t+x.m+x.a);return`<details class="t" data-d="${esc(k)}"${op(was,k,false)}><summary class="rw">${mot(x.y,42)}<span><bdi>${esc(x.t)}</bdi><small>${esc(x.m)}</small></span><span class="am"><b class="${x.g?'up':'dn'}">${esc(x.a)}</b></span></summary>${facts(F.pl,x.v)}${pdfB(x,W,'py')}</details>`}).join('')+more('p',P.length,W):`<p class="e">${esc(L.none)}</p>`}`,hot?'dn':'')}
const SHR='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.700 10.600l6.600-4M8.700 13.400l6.600 4"/></svg>',SEL=new Set();
const selHtml=W=>SEL.size?`<b>${esc(W.sel.replace('{n}',SEL.size))}</b><div class="fl"><button class="go" data-sel="sh">${SHR}${esc(W.dsh)}</button><button data-sel="dl">${mot('dl',28)}${esc(W.ddl)}</button><button data-sel="no">${esc(W.clr)}</button></div>`:'';
function docsHtml(F,W,was,L){if(!W.docs)return'';const can=x=>x.f&&x.f.c>0;for(const id of[...SEL])if(!F.d.some(x=>can(x)&&x.f.i===id))SEL.delete(id);
return fold(was,'docs',mot('docs',44),W.docs,F.d.length,`${F.d.some(can)?`<p class="e">${esc(W.how)}</p>`:''}${F.d.length?F.d.map((x,n)=>{const k='d'+(x.f?x.f.i:n+x.t);return`<details class="t${x.w?' l':''}" data-d="${esc(k)}"${op(was,k,false)}><summary class="rw">${mot(x.y,46)}<span><bdi>${esc(x.t)}</bdi>${x.k&&x.k!==x.t&&x.y!=='d_ot'?`<small>${esc(x.k)}</small>`:''}<small class="${x.w?'dn':x.z?'up':''}">${x.z?'<b class="inf">∞</b> ':''}${esc(x.x.replace(/^∞\s*/,''))}</small></span>${can(x)?`<button type="button" class="tk" role="checkbox" aria-checked="${SEL.has(x.f.i)}" aria-label="${esc(x.t)}" data-tk="${x.f.i}">✓</button>`:''}</summary>${facts(F.dl,x.v)}${pdfB(x,W,'pd')}</details>`}).join(''):`<p class="e">${esc(L.none)}</p>`}<div class="selb" id="selb"${SEL.size?'':' hidden'}>${selHtml(W)}</div><p class="nt" id="nt" role="status" hidden></p>`,F.d.some(x=>x.w)?'dn':'')}
const note=s=>document.querySelectorAll('.nt').forEach(e=>{e.hidden=!s;e.textContent=s});
const selUp=()=>{const b=$('#selb');if(b){b.hidden=!SEL.size;b.innerHTML=selHtml(CUR.fin.W)}document.querySelectorAll('[data-tk]').forEach(e=>e.setAttribute('aria-checked',SEL.has(e.dataset.tk)))};
function mark(id){if(!SEL.delete(id)){SEL.add(id);const x=fileBy(CUR.fin,id);if(x){pdfGet(x.f).catch(()=>{});viewer().catch(()=>{})}}note('');selUp()}
async function docsOut(ids,sh){const W=CUR.fin.W,X=ids.map(id=>fileBy(CUR.fin,id)).filter(Boolean);if(!X.length)return;
try{if(!PV||X.some(x=>!PDF[x.f.i]))note(W.load);const[P,...B]=PV&&X.every(x=>PDF[x.f.i])?[PV,...X.map(x=>PDF[x.f.i])]:await Promise.all([viewer(),...X.map(x=>pdfGet(x.f))]),A=X.map((x,n)=>({b:B[n],n:x.f.n+'.pdf'}));note('');
if(!sh){P.many(A);return}const r=await P.share(A);if(r==='again')note(W.rdy);else if(r==='no')P.many(A)}
catch(e){console.warn('docs',e);note(W.err)}}
function cosHtml(F,W,was,L){if(!F.c.length)return'';const M=per(F),sum=g=>M?g.q.find(q=>q.k===M.k)||{c:0}:g.p,of=k=>F.c.filter(g=>(k==='cs')===(g.s<0)&&sum(g).c),I=new Map(F.i.filter(x=>x.f).map(x=>[x.f.i,x]));
const row=(e,k)=>{const x=e.f&&I.get(e.f),h=`${mot(e.y,38)}<span><bdi>${esc(e.t)}</bdi><small>${esc(e.m)}</small>${irsS(e.w)}</span><span class="am"><b${e.j?' class="no"':''}>${esc(e.a)}</b>${e.j?`<small class="dn">${esc(e.j)}</small>`:e.b?`<small class="dn">${esc(e.b==='u'?W.un:W.wo)}</small>`:''}</span>`;const y=k+(e.f||e.d+e.t+e.m);return x||e.w.length?`<details class="t" data-d="${esc(y)}"${op(was,y,false)}><summary class="rw">${h}</summary>${x?facts(F.il,x.v)+pdfB(x,W,'pc'):''}${irsB(e.w,W,'pc')}</details>`:`<div class="mv">${h}</div>`};
return[['cb','fac'],['cs','shop']].map(([z,pic])=>{const A=of(z);return fold(was,z,mot(pic,44),W[z],A.length,`${M?`<p class="e">${esc([M.n,M.y].filter(Boolean).join(' · '))}</p>`:''}
   ${A.length?A.slice(0,LIM[z]).map(g=>{const k='c'+g.s+g.n,p=sum(g),R=g.r.filter(e=>!M||e.d.startsWith(M.k));return`<details class="t" data-d="${esc(k)}"${op(was,k,false)}><summary class="rw">${mot(g.s<0?'shop':'fac',42)}<span>${esc(g.n)}<small>${esc(p.x)}</small></span><span class="am"><b>${esc(p.a)}</b></span></summary>${R.map(e=>row(e,k)).join('')}${p.c>R.length?`<p class="e">+${p.c-R.length}</p>`:''}</details>`}).join('')+more(z,A.length,W):`<p class="e">${esc(L.none)}</p>`}`)}).join('')}
function ihrHtml(F,W,on,was,L){if(!F.x.length)return'';const A=F.x.filter(on),n=k=>A.filter(x=>(k==='icl')===x.ok).length,X=A.filter(x=>(IFL==='icl')===x.ok);
return fold(was,'ihr',mot('exp',44),W.ihr,n('iop'),`<div class="fl">${['iop','icl'].map(k=>`<button data-ifl="${k}" aria-pressed="${IFL===k}">${mot(k==='icl'?'lock':'exp',30)}${esc(W[k])} (${n(k)})</button>`).join('')}</div>${X.length?X.slice(0,LIM.x).map(x=>{const k='x'+x.t+x.m;return`<details class="t${x.w?' l':''}" data-d="${esc(k)}"${op(was,k,false)}><summary class="rw">${mot(x.y,42)}<span><bdi>${esc(x.t)}</bdi><small>${esc(x.m)}</small></span><span class="am"><b>${esc(x.a)}</b><small>${esc(W.ile)}</small></span></summary><div class="pc"><i style="width:${x.c}%"></i></div><p class="${x.ok?'up':x.w?'dn':''}">${esc(x.x)}</p>${facts(F.xl,x.v)}${x.o.map(e=>`<div class="mv">${mot('exp',30)}<span>${esc(e.d)}<small>${esc(e.n)}</small></span><span class="am"><b>${esc(e.k)}</b></span></div>`).join('')}</details>`}).join('')+more('x',X.length,W):`<p class="e">${esc(L.none)}</p>`}`,A.some(x=>x.w)?'dn':'')}
const PDF={};let PV=null,DBP=null,LK=null;
window.MHreg=(n,v,f)=>{if(n==='pdf'&&v===V)PV=f()};
const viewer=async()=>{if(!PV)await loadJs('pdfv.js?v='+V);if(!PV)throw new Error('viewer');return PV};
async function pdfGet(f){if(PDF[f.i])return PDF[f.i];if(!LK||!DBP)throw new Error('link');const db=await DBP,L=await Promise.all([...Array(f.c)].map((_,n)=>db.collection('live').doc(LK+'-'+f.i+'-'+n).get({source:'server'})));
const P=L.map(s=>{const b=s.exists&&s.data().b;if(!b||!b.toUint8Array)throw new Error('piece');return b.toUint8Array()}),u=new Uint8Array(P.reduce((a,p)=>a+p.length,0));let o=0;for(const p of P){u.set(p,o);o+=p.length}
if(String.fromCharCode(...u.slice(0,5))!=='%PDF-')throw new Error('pdf');return PDF[f.i]=u}
const fileBy=(F,id)=>[...F.i,...F.p,...F.d,...F.rs,...F.r.flatMap(r=>r.w),...F.c.flatMap(g=>g.r.flatMap(e=>e.w))].find(x=>x.f&&x.f.i===id);
async function pdfDo(id,dl,w){const W=CUR.fin.W,x=fileBy(CUR.fin,id),b=document.getElementById(w+id);if(!x||!b)return;
if(!dl&&!b.hidden){b.hidden=true;b.textContent='';b.classList.remove('z');return}
if(b.hidden){b.hidden=false;b.textContent=W.load}
try{const[P,u]=await Promise.all([viewer(),pdfGet(x.f)]);if(dl){if(!b.querySelector('canvas')){b.hidden=true;b.textContent=''}await P.download(u,x.f.n+'.pdf')}else await P.show(u,b,{load:W.load,err:W.err,more:W.more})}
catch(e){console.warn('pdf',e);if(!b.querySelector('canvas')){b.hidden=false;b.textContent=W.err}}
if(dl)hist()}
const TR=[];let HD=0,HGO=0;
const partOf=k=>[...document.querySelectorAll('#app details[data-d]')].find(e=>e.dataset.d===k),seen=e=>!!(e&&e.getClientRects().length);
const isOn=k=>{if(k==='mop')return!!MOP;if(k[0]==='#'){const b=document.getElementById(k.slice(1));return!!b&&!b.hidden&&seen(b)}const e=partOf(k);return!!e&&e.open&&seen(e)};
const shutP=k=>{if(k==='mop'){MOP='';draw(CUR)}else if(k[0]==='#'){const b=document.getElementById(k.slice(1));b.hidden=true;b.textContent='';b.classList.remove('z')}else{const e=partOf(k);e.open=false;if(e.getBoundingClientRect().top<0)e.scrollIntoView({block:'nearest'})}};
const tidy=()=>{for(let i=TR.length-1;i>=0;i--)if(!isOn(TR[i]))TR.splice(i,1);return TR.length};
const hgo=n=>{HGO=1;setTimeout(()=>{HGO=0},800);history.go(n)};
function hist(k){if(k&&!TR.includes(k)&&isOn(k))TR.push(k);if(HGO)return;const n=tidy();
try{if(n<HD){hgo(n-HD);HD=n}else if(k!==undefined)while(HD<n)history.pushState({d:++HD},'')}catch(e){}}
addEventListener('popstate',e=>{const d=(e.state&&e.state.d)||0,own=HGO;HGO=0;if(location.hash.startsWith('#d='))return;
if(own){HD=d;return}if(d>HD){hgo(HD-d);return}
HD=d;while(tidy()>d)shutP(TR.pop())});
document.addEventListener('click',e=>{const T=e.target;if(!T.closest||!CUR)return;const b=T.closest('button'),s=T.closest('summary'),d=b&&b.dataset,k=b?d.mop?'mop':d.pdf?'#'+d.w+d.pdf:'':s&&s.parentNode.dataset.d||'';setTimeout(()=>hist(k),0)});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||!CUR||!CUR.fin)return;const d=b.dataset;
if(d.tk){e.preventDefault();mark(d.tk)}else if(d.sel==='no'){SEL.clear();note('');selUp()}else if(d.sel)docsOut([...SEL],d.sel==='sh');else if(d.sh1)docsOut([d.sh1],true);else if(d.mon!==undefined){MON=d.mon;MOP='';draw(CUR)}else if(d.mop){MOP=MOP===d.mop?'':d.mop;draw(CUR)}else if(d.ifl){IFL=d.ifl;draw(CUR)}else if(d.flt){FLT=d.flt;draw(CUR)}else if(d.more){LIM[d.more]+=40;draw(CUR)}else if(d.pdf)pdfDo(d.pdf,false,d.w);else if(d.dl)pdfDo(d.dl,true,d.w)});
function histHtml(D,L,was){const H=MON&&D.fin&&per(D.fin)?D.hist.filter(g=>g.d.startsWith(MON)):D.hist;
return H.length?H.map((g,i)=>`<details class="dg" data-d="${esc(g.d)}"${(g.d in was?was[g.d]:i<2)?' open':''}><summary>${esc(g.n)} <span>${g.x.length}</span></summary>${g.x.map(x=>doneIt(x,g,L)).join('')}</details>`).join(''):`<p class="e">${esc(L.none)}</p>`}
function show(D0){const D=clean(D0);if(!D)return false;return draw(D)}
function draw(D){const was={},pv={};CUR=D;document.querySelectorAll('#app details[data-d]').forEach(e=>{was[e.dataset.d]=e.open});document.querySelectorAll('#app .pdfv').forEach(e=>{if(!e.hidden)pv[e.id]=e});
const me=D.cos.find(x=>x.k===D.co)||{n:'',c:'#1fb58f'},L=D.L,h=document.documentElement;
h.style.setProperty('--c',me.c);h.lang=D.lg;h.dir=D.lg==='ar'?'rtl':'ltr';
$('#brand').textContent=D.b||'مِحوَر';document.title=(D.b||'مِحوَر')+(me.n?' — '+me.n:'');
const late=D.open.filter(i=>i[2]).length;
$('#app').innerHTML=
`${heroHtml(D,me)}<p class="sub" dir="auto">⟳ <bdi dir="ltr">${esc(D.at)}</bdi></p><div class="inst" id="inst" hidden></div>${kuHtml(D,was.ku)}`+
`<div class="k"><div>${mot('done',38)}<b>${D.done.length}</b><span>${esc(L.done)}</span></div><div>${mot('open',38)}<b>${D.open.length}</b><span>${esc(L.open)}</span></div><div>${mot('late',38)}<b${late?' class="r"':''}>${late}</b><span>${esc(L.late)}</span></div><div>${mot('ord',38)}<b>${D.ord.length}</b><span>${esc(L.ord)}</span></div></div>`+
(D.fin?finHtml(D.fin,L,was)+'<div class="gap"></div>':'')+
(D.hist&&D.opn?fold(was,'opn',mot('open',44),L.open,D.opn.length,D.opn.length?D.opn.map(x=>openIt(x,L)).join(''):`<p class="e">${esc(L.none)}</p>`,late?'dn':'')+
fold(was,'hist',mot('hist',44),L.hist,D.hist.reduce((a,g)=>a+g.x.length,0),(L.hs?`<p class="e">${esc(L.hs)}</p>`:'')+histHtml(D,L,was)):
`<div class="g"><div class="p"><h2>${esc(L.done)}</h2><ul>${D.done.length?D.done.map(x=>`<li><span>${esc(x[0])}</span><div>${esc(x[1])}</div></li>`).join(''):`<li class="e">${esc(L.none)}</li>`}</ul></div>`+
`<div class="p"><h2>${esc(L.open)}</h2><ul>${D.open.length?D.open.map(x=>`<li><span>${esc(x[0])}</span><div>${esc(x[1])}${x[2]?` <em>${esc(L.late)} · ${esc(x[2])}</em>`:''}</div></li>`).join(''):`<li class="e">${esc(L.none)}</li>`}</ul></div></div>`)+
fold(was,'ord',mot('ord',44),L.ord,D.ord.length,`${D.ord.length?D.ord.map(o=>`<div class="o"><h3>${esc(o.n)} ${o.no?`<small dir="ltr">#${esc(o.no)}</small>`:''}</h3><p class="m"><b>${esc(o.c)}</b>${o.x?` ${esc(L.next)} ${esc(o.x)}`:''}${o.d?` · ${esc(o.d)}`:''}</p><div class="pg"><div class="sg">${o.s.map(c=>`<i${c?` style="background:${c}"`:''}></i>`).join('')}</div><b>${o.p}%</b></div></div>`).join(''):`<p class="e">${esc(L.none)}</p>`}`)+credit;
loadWx(D);loadKu();instUp();
for(const id in pv){const e=document.getElementById(id);if(e)e.replaceWith(pv[id])}
return true}
async function inflate(h,max){const b=atob(h.replace(/-/g,'+').replace(/_/g,'/'));if(b.length>300000)throw new Error('big');
const rd=new Blob([Uint8Array.from(b,c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),parts=[];let n=0;
for(;;){const{done,value}=await rd.read();if(done)break;n+=value.length;if(n>max){rd.cancel().catch(()=>{});throw new Error('big')}parts.push(value)}
return JSON.parse(new TextDecoder().decode(await new Blob(parts).arrayBuffer()))}
const FB={apiKey:'AIzaSyBZsjtbgH7GkSHUSEaOiQrrz2nmpHgYZ04',authDomain:'mihwar-live.firebaseapp.com',projectId:'mihwar-live',appId:'1:22856660632:web:1d07cc3e486a8b8dee82ed'};
function loadJs(u){return new Promise((res,rej)=>{const e=document.createElement('script');e.src=u;e.crossOrigin='anonymous';e.onload=res;e.onerror=rej;document.head.appendChild(e)})}
const keep=D=>{try{localStorage.setItem('mh-owner',JSON.stringify(D))}catch(e){}};
const cached=()=>{try{return JSON.parse(localStorage.getItem('mh-owner')||'null')}catch(e){return null}};
const fbUp=async()=>{const b='https://www.gstatic.com/firebasejs/10.12.2/';await loadJs(b+'firebase-app-compat.js');await loadJs(b+'firebase-firestore-compat.js');if(!firebase.apps.length)firebase.initializeApp(FB);return firebase.firestore()};
async function live(k){LK=k;DBP=fbUp();const db=await DBP;
db.collection('live').doc(k).onSnapshot(s=>{
if(s.exists){const D=s.data();if(show(D)){keep(D);if(!s.metadata.fromCache)came()}}
else if(!s.metadata.fromCache){try{localStorage.removeItem('mh-owner')}catch(e){}$('#app').innerHTML=msg('لا يوجد تقرير على هذا الرابط الآن. إذا استمر ذلك اطلب الرابط الجديد.','Bu bağlantıda şu an rapor yok. Devam ederse yeni bağlantıyı isteyin.')}
else noNet()},noNet)}
function came(){if(!LK||!DBP||document.visibilityState!=='visible')return;let a=0;try{if(localStorage.getItem('mh-adm'))return;a=+localStorage.getItem('mh-owner-s')||0}catch(e){}
if(Math.abs(Date.now()-a)<6e5)return;try{localStorage.setItem('mh-owner-s',Date.now())}catch(e){}
DBP.then(db=>db.collection('seen').doc(LK).set({at:firebase.firestore.FieldValue.serverTimestamp()})).catch(()=>{})}
document.addEventListener('visibilitychange',came);
const IT={ar:['ضعه على شاشة التليفون وافتحه بضغطة وحدة','إضافة','اضغط زر المشاركة بالأسفل ثم «إضافة إلى الشاشة الرئيسية»'],tr:['Ana ekrana ekleyin, tek dokunuşla açın','Ekle','Alttaki paylaş düğmesine, sonra «Ana Ekrana Ekle»ye dokunun'],en:['Put it on the home screen and open it with one tap','Add','Tap the share button below, then «Add to Home Screen»']};
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);let INS=null;
const inApp=()=>navigator.standalone===true||matchMedia('(display-mode:standalone)').matches;
function instUp(){const e=$('#inst');if(!e||!CUR)return;let no=false;try{no=!!localStorage.getItem('mh-owner-i')}catch(x){}const on=!inApp()&&LK&&(INS||(IOS&&!no)),T=IT[CUR.lg];e.hidden=!on;
e.innerHTML=on?`${mot('addh',46)}<span>${esc(INS?T[0]:T[2])}</span>${INS?`<button class="go" data-inst="1">${esc(T[1])}</button>`:'<button data-inst="0" aria-label="✕">✕</button>'}`:''}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INS=e;instUp()});addEventListener('appinstalled',()=>{INS=null;instUp()});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-inst]');if(!b)return;if(INS){const p=INS;INS=null;p.prompt();instUp()}else{try{localStorage.setItem('mh-owner-i','1')}catch(x){}instUp()}});
if(IOS){const m=document.querySelector('link[rel=manifest]');if(m)m.remove()}
function noNet(){if(!clean(cached()))$('#app').innerHTML=msg('تعذّر الاتصال — تأكد من الإنترنت.','Bağlantı kurulamadı — interneti kontrol edin.')}
(async()=>{
const l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap';document.head.appendChild(l);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js',{scope:'./owner.html'}).catch(()=>{});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#d='))location.reload()});
try{HD=(history.state&&history.state.d)||0;if(HD)hist()}catch(e){}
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
