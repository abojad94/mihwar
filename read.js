MHreg('rd','1.7.0-4e2597',A=>{
const{cKey,need,okDate,r2,kg3,invSide,invRet,newF,cosList}=A;
const nrm=s=>String(s||'').normalize('NFC').replace(/[\u00a0\u2000-\u200f\u202f\u2060\ufeff]/g,' ').replace(/\s+/g,' ').trim();
const Z=n=>String(n).padStart(2,'0');
function nm(s){s=String(s).replace(/[^\d.,]/g,'').replace(/^[.,]+|[.,]+$/g,'');const c=s.lastIndexOf(','),p=s.lastIndexOf('.');
if(/^\d{1,3}([.,]\d{3})+[.,]\d{2}$/.test(s))s=s.slice(0,-3).replace(/[.,]/g,'')+'.'+s.slice(-2);
else if(c>=0&&p>=0){const d=c>p?',':'.';s=s.split(d==='.'?',':'.').join('').replace(d,'.')}
else if(/^\d{1,3}([.,]\d{3})+$/.test(s))s=s.replace(/[.,]/g,'');else s=s.replace(',','.');
const n=parseFloat(s);return isFinite(n)?n:0}
const dec=s=>parseFloat(String(s).replace(',','.'))||0;
const NUM=/\d[\d.,]*\d|\d/g,MON=['ocak','subat','mart','nisan','mayis','haziran','temmuz','agustos','eylul','ekim','kasim','aralik'];
function dateOf(s){const f=cKey(s);let m=/(\d{4}) ?- ?(\d{2}) ?- ?(\d{2})/.exec(f),d='';if(m)d=m[1]+'-'+m[2]+'-'+m[3];
else if(m=/(\d{1,2}) ?[-./ ] ?(\d{1,2}) ?[-./ ] ?(\d{4})/.exec(f))d=m[3]+'-'+Z(m[2])+'-'+Z(m[1]);
else if((m=/(\d{1,2}) ([a-z]+) (\d{4})/.exec(f))&&MON.includes(m[2]))d=m[3]+'-'+Z(MON.indexOf(m[2])+1)+'-'+Z(m[1]);
return okDate(d)}
async function lines(doc){const out=[];
for(let n=1;n<=Math.min(doc.numPages,8);n++){const pg=await doc.getPage(n),vp=pg.getViewport({scale:1}),T=[];
for(const i of(await pg.getTextContent()).items){if(!i.str||!i.str.trim())continue;const[x,y]=vp.convertToViewportPoint(i.transform[4],i.transform[5]);T.push({x,y,w:i.width||0,h:Math.abs(i.height)||Math.hypot(i.transform[2],i.transform[3])||8,s:i.str})}
out.push(...rows(T,n,vp.height))}
return out}
function rows(T,n,H){const out=[];
T.sort((a,b)=>a.y-b.y||a.x-b.x);let L=null;const all=[];for(const i of T){if(!L||i.y-L.y>Math.max(2.5,i.h*.45)){L={y:i.y,p:n,t:[]};all.push(L)}L.t.push(i)}
for(const l of all){
if(l.t.some(i=>/^\d{1,2}[/.]\d{1,2}[/.]\d{2,4},? \d{1,2}:\d{2}( ?[ap]m)?$/i.test(nrm(i.str)))&&(l.y<45||l.y>H-45)||l.t.some(i=>/^(https?|file):\/\//i.test(nrm(i.str)))&&(l.y<45||l.y>H-45))continue;
l.t.sort((a,b)=>a.x-b.x);const g=[];let q=null;for(const i of l.t){const gap=q?i.x-q.x2:0;if(!q||gap>Math.max(7,i.h*1.1)){q={x:i.x,x2:0,s:''};g.push(q)}else if(gap>i.h*.12)q.s+=' ';q.s+=i.str||i.s;q.x2=i.x+i.w}
l.g=g.map(q=>({x:q.x,x2:q.x2,s:nrm(q.s)})).filter(q=>q.s).map(q=>({...q,f:cKey(q.s)}));l.s=l.g.map(q=>q.s).join(' ');l.f=l.g.map(q=>q.f).join(' ');delete l.t;if(l.g.length)out.push(l)}
return out}
function after(L,re,ok,not){for(let n=0;n<L.length;n++)for(let k=0;k<L[n].g.length;k++){const q=L[n].g[k],m=re.exec(q.f);if(!m||(not&&not.test(q.f)))continue;
const C=[q.s.slice(m.index+m[0].length),(L[n].g[k+1]||{}).s];const u=L[n+1]&&L[n+1].p===L[n].p&&L[n+1].g.find(e=>e.x<q.x2&&e.x2>q.x);if(u)C.push(u.s);
for(const c of C){const v=nrm(c).replace(/^[\s:;.\-]+/,''),r=v&&ok(v);if(r)return r}}return''}
const PCT=/\(?\s*%\s*\d[\d.,]*\s*\)?|\(\s*\d[\d.,]*\s*%?\s*\)|\d[\d.,]*\s*%/g;
function amts(L,re,no){const R=[];for(let n=0;n<L.length;n++)L[n].g.forEach((q,k)=>{const m=re.exec(q.f);if(!m||(no&&no.test(q.f)))return;
const pick=s=>{const v=s.replace(PCT,' ').match(NUM);return v?v[v.length-1]:''};const tail=[q.f.slice(m.index+m[0].length)].concat(L[n].g.slice(k+1).map(e=>e.f));let raw='',v='';
for(const s of tail)if(pick(s)){raw=s;v=pick(s);break}
if(!v&&L[n+1]&&L[n+1].p===L[n].p){const e=L[n+1].g.find(e=>e.x>=q.x-5&&/^[\d.,]+ ?(tl|try|₺|usd|eur|\$|€)?$/.test(e.f));if(e){raw=e.f;v=pick(e.f)}}
const PC=/%\s*(\d[\d.,]*)|\(\s*(\d[\d.,]*)\s*%?\s*\)|(\d[\d.,]*)\s*%/;if(!v)return;const nx=L[n+1]&&L[n+1].p===L[n].p&&L[n+1].g.find(e=>Math.abs(e.x-q.x)<4&&/^vergisi\b/.test(e.f)),pc=PC.exec(q.f+' '+tail.slice(1).join(' '))||(nx&&PC.exec(nx.f));
R.push({v:nm(v),r:pc?Math.round(dec(pc[1]||pc[2]||pc[3])):null,tl:/\(\s*(tl|try)\s*\)/.test(q.f),c:/usd|\$/.test(raw)?'USD':/eur|€/.test(raw)?'EUR':/gbp|£/.test(raw)?'GBP':/tl|try|₺/.test(raw)?'TRY':''})});return R}
const HEAD=/^(e ?-? ?(fatura|arsiv)|fatura|irsaliye|sayfa|ettn|tel|fax|faks|web|e ?-? ?(posta|mail)|vergi|vkn|tckn|mersis|ticaret s|sayin|adres|musteri|alici|satici)\b/;
const FIRM=/\b(ltd|limited|sti|sirketi|a\.? ?s\.?|anonim|san|sanayi|tic|ticaret|ith|ihr|paz)\b/;
function name(P){for(let n=0;n<P.length;n++){const q=P[n];if(HEAD.test(q.f)||(q.f.match(/[a-z]/g)||[]).length<3)continue;let s=q.s;const b=P[n+1];
if(b&&!HEAD.test(b.f)&&!/\d/.test(b.f)&&!/\b(mah|cad|sok|sk|bulv|osb|blok|no)\b|\/|:/.test(b.f)&&FIRM.test(b.f)&&!/\b(sti|sirketi|a\.? ?s\.?)$/.test(q.f))s+=' '+b.s;
return s.replace(/[\s,;:-]+$/,'').slice(0,200)}return''}
const SAY=/^sayin\b/,ALC=/^(alici|musteri)( (bilgileri|unvani?|firma|adi))?\b/,CONT=/^(e ?-? ?(posta|mail)|tel|gsm|fax|faks|web|internet|mersis|ticaret ?sicil|vergi|vkn|tckn|v\.? ?d\b|iban)/;
function above(P1,n,x){const R=[];let y=P1[n].y,ad=false;for(let i=n-1;i>=0;i--){const c=P1[i].g.find(e=>Math.abs(e.x-x)<30);if(!c)continue;if(y-P1[i].y>45||SAY.test(c.f)||ALC.test(c.f))break;if(CONT.test(c.f)){if(ad)break}else{ad=true;R.unshift(c)}y=P1[i].y}return R}
function parties(L){const P1=L.filter(l=>l.p===1),lab=re=>P1.findIndex(l=>l.g.some(q=>re.test(q.f))),k0=lab(SAY),KW=k0>=0?SAY:ALC,k=k0>=0?k0:lab(ALC),R={seller:{n:'',v:''},buyer:{n:'',v:''},side:true},V=[];
P1.forEach((l,n)=>l.g.forEach((q,j)=>{const m=/\b(vkn|tckn|vkn ?\/ ?tckn|v\.? ?k\.? ?n\.?|vergi (kimlik )?(no|numarasi)|t\.?c\.? ?kimlik no)\b[^\d]{0,8}(\d[\d ]{8,13}\d)?/.exec(q.f);if(!m)return;const d=(m[4]||((l.g[j+1]||{}).f||'').match(/^[: ]*(\d[\d ]{8,13}\d)/)||[])||'',v=String(Array.isArray(d)?d[1]||'':d).replace(/\D/g,'');if(v.length===10||v.length===11)V.push({v,n,x:q.x,y:l.y})}));
if(k>=0){const g=P1[k].g,q=g.find(q=>KW.test(q.f)),near=e=>Math.abs(e.x-q.x)<45,rest=nrm(q.s.slice(KW.exec(q.f)[0].length).replace(/^[\s:,]+/,'')),up=[],dn=rest?[{s:rest,f:cKey(rest)}]:[];
P1.slice(0,k).forEach(l=>l.g.filter(near).forEach(e=>up.push(e)));P1.slice(k+1,k+9).forEach(l=>l.g.filter(near).forEach(e=>dn.push(e)));R.seller.n=name(up);R.buyer.n=name(dn);
const a=V.filter(e=>e.n<k),b=V.filter(e=>e.n>=k);if(a.length&&b.length){R.seller.v=a[0].v;R.buyer.v=b[0].v}else if(V.length>1){R.seller.v=V[0].v;R.buyer.v=V[1].v}else if(a.length)R.seller.v=a[0].v;else if(b.length)R.buyer.v=b[0].v}
else if(V.length>1){const[a,b]=V;R.seller={n:name(above(P1,a.n,a.x)),v:a.v};R.buyer={n:name(above(P1,b.n,b.x)),v:b.v};R.side=b.y-a.y>20}
return R}
const TOT=/mal ?\/? ?hizmet toplam|toplam iskonto|^ara toplam|vergiler dahil|odenecek/;
const ITEM=/^(mal ?\/? ?(ve )?hizmet( (adi|cinsi|aciklamasi))?|(mal|urun|malzeme|hizmet)( ?\/ ?hizmet)? (adi|cinsi|aciklamasi)|aciklama|urun|cinsi)$/;
function names(H,T){let h=null,hl=null;for(const l of H){h=l.g.find(q=>ITEM.test(q.f));if(h){hl=l;break}}if(!h)return[];
const lo=Math.max(0,...hl.g.filter(q=>q.x2<h.x).map(q=>q.x2)),mid=q=>(q.x+q.x2)/2,mine=q=>(Math.min(q.x2,h.x2)-Math.max(q.x,h.x)>2)||hl.g.reduce((b,e)=>Math.abs(mid(e)-mid(q))<Math.abs(mid(b)-mid(q))?e:b,h)===h;
const W=T.filter(l=>(l.f.match(NUM)||[]).length>2),N=W.map(()=>[]);if(!W.length)return[];
T.forEach(l=>l.g.forEach(q=>{if((q.s.match(/\p{L}/gu)||[]).length<3||!mine(q))return;let b=0;W.forEach((w,i)=>{if(w.p===l.p&&Math.abs(w.y-l.y)<Math.abs(W[b].y-l.y))b=i});if(W[b].p!==l.p||Math.abs(W[b].y-l.y)>40)return;
N[b].push(q.x<lo?q.s.replace(/^\d{1,3}\s+/,'').replace(/^[\d.\-]{3,}\s+(?=\p{L})/u,''):q.s)}));return N.map(n=>n.join(' ').slice(0,80)).filter(Boolean)}
function goods(L){let a=L.findIndex(l=>/\bmiktar/.test(l.f)&&!TOT.test(l.f));const it=[];let kg=0,sure=true;if(a<0)return{kg:0,item:'',sure:false,f:''};let b=L.findIndex((l,n)=>n>a&&TOT.test(l.f));if(b<0)b=L.length;
const T=L.slice(a+1,b),U=/(\d[\d.,]*) ?(kgm|kgs|kg|kilogram|kilo|tne|ton)\b/;
T.forEach((l,n)=>{const m=U.exec(l.f);if(!m)return;const N=(l.f.slice(0,m.index)+' '+l.f.slice(m.index+m[0].length)).replace(PCT,' ').match(NUM)||[],V=N.flatMap(s=>[nm(s),dec(s)]).filter(v=>v>0);
const C=[...new Set([nm(m[1]),/^\d+[.,]\d+$/.test(m[1])?dec(m[1]):0].filter(Boolean))],fit=C.find(q=>V.some(p=>V.some(t=>t>0&&p!==t&&Math.abs(q*p-t)<=Math.max(.03,t*.003))));if(C.length>1&&!fit)sure=false;
kg+=(fit||C[0]||0)*(/^t/.test(m[2])?1000:1);let s=l.s.slice(0,m.index).replace(/^\s*\d{1,3}\s+(?=\S*[^\d.,\s])/,'').trim();if((s.match(/\p{L}/gu)||[]).length<2){const p=T[n-1];s=p&&!U.test(p.f)&&/[a-z]{2}/.test(p.f)?p.s.replace(/^\s*\d{1,3}\s+/,''):''}if(s)it.push(s.slice(0,80))});
if(!it.length)T.forEach(l=>{const m=/^(\d{1,3}) (.*?[a-z]{2}.*)/.exec(l.f);if(m){const s=l.g.find(q=>/[a-z]{2}/.test(q.f));if(s)it.push(s.s.replace(/^\d{1,3}\s+/,'').slice(0,80))}});
if(!kg){const m=L.map(l=>/\bnet (agirlik|kg|kilo)\D{0,14}(\d[\d.,]*)/.exec(l.f)).find(Boolean);if(m){kg=nm(m[2]);sure=/^\d{1,3}(\.\d{3})*(,\d+)?$|^\d+$/.test(m[2])}}
const nw=names([L[a],L[a-1],L[a+1]].filter(Boolean),T);if(nw.length)it.splice(0,it.length,...nw);
return{kg:kg3(kg),sure,item:[...new Set(it)].join(', ').slice(0,160),f:T.map(l=>l.f).join(' ')}}
async function draw(doc,n,w){const pg=await doc.getPage(n),v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:Math.min(6,w/v0.width)}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:v}).promise;return c}
async function qr(doc,im){if(!('BarcodeDetector'in window))return null;try{const D=new window.BarcodeDetector({formats:['qr_code']});
for(let n=im?0:1;n<=Math.min(2,doc.numPages);n++){
for(const q of await D.detect(n?await draw(doc,n,1800):im)){const s=q.rawValue||'';if(!/vkntckn/i.test(s))continue;const o={};for(const m of s.matchAll(/"([^"]{1,40})"\s*:\s*"?([^",}]*)/g))o[m[1].toLowerCase().replace(/\s/g,'')]=m[2].trim();return o}}}catch(e){console.warn('qr',e)}return null}
async function read(bytes,photo,slow){const lb=await(await need('pdf')).lib(),doc=await lb.getDocument({data:bytes.slice(),isEvalSupported:false,verbosity:0}).promise;let im=null;
try{let L=await lines(doc);if(photo)try{im=await createImageBitmap(photo,{imageOrientation:'from-image'})}catch(e){}
const Q=await qr(doc,im);if(L.reduce((s,l)=>s+l.s.length,0)>=60)return parse(L,Q);
if(slow)slow();const O=await need('oc');L=[];for(let n=1;n<=(im?1:Math.min(3,doc.numPages));n++)L.push(...rows(fixed(await O.words(im||await draw(doc,n,2480))),n,1e9));
const R=parse(L,Q);R.pho=true;for(const p of[R.seller,R.buyer].concat(R.dek?[R.dek.g,R.dek.a]:[]))p.v=taxNo(p.v);return R}
finally{if(im)im.close();try{doc.destroy()}catch(e){}}}
const DG={O:'0',o:'0',Q:'0',D:'0',I:'1',l:'1','|':'1',i:'1',İ:'1',Z:'2',S:'5',s:'5',B:'8',G:'6'},dg=s=>s.replace(/[OoQDIl|iİZSsBG]/g,c=>DG[c]);
function fixed(T){for(const i of T){let s=i.str;const e=s.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu,'');if(e.length===16&&/^20\d{11}$/.test(dg(e.slice(3))))s=e.slice(0,3).toUpperCase().replace(/İ/g,'I')+dg(e.slice(3));
else if(/\d/.test(s)&&/^[%₺$€(]*[\dOoIl|SB][\dOoIl|SB.,]*[)%]*$/.test(s)&&(s.match(/\d/g)||[]).length*2>=s.length-1)s=s.replace(/[OoIl|SB]/g,c=>DG[c]);i.str=i.s=s}return T}
const okVkn=v=>{if(!/^\d{10}$/.test(v))return false;let s=0;for(let i=0;i<9;i++){const a=(+v[i]+9-i)%10,b=a*2**(9-i)%9;s+=a&&!b?9:b}return(10-s%10)%10===+v[9]};
const okTc=v=>{if(!/^[1-9]\d{10}$/.test(v))return false;const d=[...v].map(Number),o=d[0]+d[2]+d[4]+d[6]+d[8],e=d[1]+d[3]+d[5]+d[7];return((o*7-e)%10+10)%10===d[9]&&(o+e+d[9])%10===d[10]};
function taxNo(v){if(!v)return'';const K=[...new Set(cosList().map(vk).concat(A.S.inv.map(i=>i.pv)).filter(Boolean))];if(K.includes(v)||okVkn(v)||okTc(v))return v;const N=K.filter(k=>k.length===v.length&&[...k].filter((c,i)=>c!==v[i]).length<3);return N.length===1?N[0]:''}
const BANK={'0010':'Ziraat Bankası','0012':'Halkbank','0015':'VakıfBank','0032':'TEB','0046':'Akbank','0059':'Şekerbank','0062':'Garanti BBVA','0064':'İş Bankası','0067':'Yapı Kredi','0099':'ING','0103':'Fibabanka','0111':'QNB','0123':'HSBC','0124':'Alternatif Bank','0125':'Burgan Bank','0134':'DenizBank','0135':'Anadolubank','0146':'Odeabank','0203':'Albaraka Türk','0205':'Kuveyt Türk','0206':'Türkiye Finans','0209':'Ziraat Katılım','0210':'Vakıf Katılım','0211':'Emlak Katılım'};
const okIb=s=>{s=String(s).toUpperCase().replace(/İ/g,'I').replace(/\s/g,'');if(!/^TR\d{24}$/.test(s))return'';let r=0;for(const c of s.slice(4)+'2927'+s.slice(2,4))r=(r*10+ +c)%97;return r===1?s:''},bankOf=ib=>BANK[String(ib).slice(5,9)]||'';
const GON=/\b(gonderen|gonderici|borclu|odeyen|odemeyi yapan|amir)\b/,ALA=/\b(alici|alan|alacakli|lehdar|lehtar)\b/,IBR=/\btr ?\d{2}(?: ?\d{4}){5} ?\d{2}\b/g;
const LAB=/^(?:(?:gonderen|gonderici|borclu|odeyen|odemeyi yapan|amir|alici|alan|alacakli|lehdar|lehtar|musteri|hesap|sahibi(?:nin)?|kisi|firma|taraf|adi?|soyadi?|unvani?|isim|ismi|bilgi(?:si|leri)?|ve)\b|[\s\/:.\-()])+/;
const NOTN=/iban|banka|sube|hesap ?(no|numara)|\bno\b|numara|tutar|miktar|tarih|aciklama|bakiye|adres|telefon|kodu|doviz|para birimi|vkn|tckn|vergi|kimlik|masraf|ucret|valor|saat|islem|referans|sorgu/;
const NO=v=>{const m=/^[A-Za-z0-9][A-Za-z0-9\-\/]{2,24}/.exec(v);return m&&/\d/.test(m[0])&&!/^\d{1,2}[-./]\d{1,2}[-./]\d{4}/.test(v)?m[0]:''};
function every(L,re,ok,no){const R=[];L.forEach((l,n)=>l.g.forEach((q,k)=>{const m=re.exec(q.f);if(!m||(no&&no.test(q.f.slice(0,m.index+m[0].length+1))))return;const u=L[n+1]&&L[n+1].p===l.p&&L[n+1].g.find(e=>e.x<q.x2&&e.x2>q.x);
for(const c of[q.s.slice(m.index+m[0].length),(l.g[k+1]||{}).s,u&&u.s]){const v=nrm(c).replace(/^[\s:;.]+/,''),r=v&&ok(v);if(r){R.push(r);break}}}));return R}
function dekont(L,txt){const D={g:{n:'',ib:'',v:''},a:{n:'',ib:'',v:''},amt:0,cur:'TRY',d:'',tm:'',no:'',desc:'',gel:/\bgelen\b|alacak dekont|hesabiniza (gelen|yatan|yatirilan)/.test(txt),git:/\bgiden\b|\bgonderilen\b|borc dekont|hesabinizdan/.test(txt),sure:false},U=[];
const side=f=>{const g=GON.test(f),a=ALA.test(f);return g!==a?g?'g':'a':''},good=v=>{v=nrm(v).replace(/^[\s:;.,\-]+/,'');const f=cKey(v),m=/\b(iban|tr ?\d{2} ?\d{4}|vkn|tckn|vergi|hesap no|musteri no|sube)\b/.exec(f);if(m)v=v.slice(0,m.index);v=v.replace(/[\s,;:\-(\/]+$/,'');return(v.match(/\p{L}/gu)||[]).length>=3?v.slice(0,200):''};
let C=[];const under=(q,l)=>{const H=C.filter(h=>h.p===l.p&&h.x<=q.x+12&&l.y-h.y<130);return H.length?H.reduce((a,b)=>b.x>a.x?b:a):null};
L.forEach(l=>{let last='';l.g.forEach((q,k)=>{const c=q.f.indexOf(':'),bare=c<0&&LAB.exec(q.f),head=(c>=0?q.f.slice(0,c):bare?bare[0]:q.f).trim(),own=head.length<60?side(head):'',h=under(q,l);
const rest=c>=0?q.s.slice(c+1):bare?q.s.slice(bare[0].length):'',nx=l.g[k+1],val=nrm(rest)||(nx&&!side(nx.f.split(':')[0])&&(nx.f.indexOf(':')<1)?nx.s:'');
const lab=c>=0||!!bare,left=head.replace(LAB,'').trim(),s=own||(h&&h.s)||'';if(own)last=own;
if(h&&!own&&lab&&/tutar|miktar|aciklama|islem|tarih|masraf|toplam/.test(head)&&Math.abs(h.x-q.x)<12){C=C.filter(e=>e!==h);return}
const ibs=[...q.f.matchAll(IBR)].map(m=>okIb(m[0])).filter(Boolean);
if(ibs.length){const w=own||last||s;if(w&&!D[w].ib)D[w].ib=ibs[0];else U.push(ibs[0]);if(!own&&!lab)return}
const tx=/\b(vkn|tckn|vergi|kimlik)\b\D{0,30}(\d{10,11})\b/.exec(q.f+' '+(c===q.f.length-1&&nx?nx.f:''));if(tx&&(own||last||s)){const w=own||last||s;if(!D[w].v)D[w].v=tx[2]}
if(own&&lab&&!left){const v=good(val);if(v){if(!D[own].n)D[own].n=v}else if(!nrm(val))C=C.filter(e=>Math.abs(e.x-q.x)>12).concat({s:own,x:q.x,y:l.y,p:l.p});return}
if(own||!s||D[s].n)return;
if(lab&&!left&&!NOTN.test(head)){const v=good(val);if(v)D[s].n=v}
else if(!lab&&!NOTN.test(q.f)&&!/^[\d.,\s]+/.test(q.f)&&h&&Math.abs(h.x-q.x)<30){const v=good(q.s);if(v)D[s].n=v}
})});
const me=after(L,/^sayin\b/,good)||after(L,/^(musteri|hesap sahibi)( (adi?|ismi|unvani?))?( ?\/ ?unvani?)?\b(?! ?n)/,v=>/^[\d\s]+$/.test(v)?'':good(v));
for(const[p,o]of[['a','g'],['g','a']])if((D[o].n||D[o].ib)&&!D[p].n&&!D[p].ib){D[p].n=me;if(U.length)D[p].ib=U.find(v=>v!==D[o].ib)||''}
const MO=v=>{const m=/^[-+(\s]*(?:(tl|try|usd|eur|gbp|₺|\$|€|£)\s*)?[-+]?\s*(\d[\d.,]*)\s*(tl|try|usd|eur|gbp|₺|\$|€|£)?/i.exec(v);return m&&nm(m[2])>0&&(/[.,]\d{2}$/.test(m[2])||m[1]||m[3])?{v:nm(m[2]),c:(m[1]||m[3]||'').toUpperCase()}:null},FEE=/masraf|komisyon|bsmv|ucret|vergi|kdv|bakiye|limit|kesinti|toplam/;
for(const re of[/\b(islem|havale|eft|fast|transfer|gonderilen|giden|gelen|odeme|odenen|yatan|cekilen)\b[a-z\/ ]{0,24}?\b(tutari?|miktari?|bedeli|meblagi?)\b/,/^(tutari?|miktari?|meblagi?)\b/,/\b(tutari?|miktari?)\b/]){const M=every(L,re,MO,FEE);if(!M.length)continue;const V=[...new Set(M.map(m=>m.v))];D.amt=M[0].v;D.sure=V.length===1;
const c=(M.find(m=>m.c)||{c:''}).c||cKey(after(L,/\b(para birimi|doviz (cinsi|kodu|turu))\b/,v=>/^[\p{L}₺$€]/u.test(v)?v:'')).toUpperCase();D.cur=/USD|\$|DOLAR/.test(c)?'USD':/EUR|€|AVRO/.test(c)?'EUR':/GBP|£/.test(c)?'':'TRY';if(!D.cur)D.sure=false;break}
D.d=after(L,/\b(islem|gerceklesme|transfer|gonderim|odeme)( tarihi?)(( ?[\/-] ?| ve )saati?)?\b/,dateOf)||after(L,/\bvalor( tarihi)?\b/,dateOf)||after(L,/\b(dekont|duzenle\w*|kayit) tarihi?\b/,dateOf)||after(L,/\btarihi?\b/,dateOf);
const tm=/\b([01]\d|2[0-3])[:.]([0-5]\d)(?:[:.][0-5]\d)?\b(?!\d)/.exec((txt.match(/^.*\bsaati?\b.*$/m)||txt.match(/^.*\d{1,2}[-./]\d{1,2}[-./]\d{4} \d{2}:\d{2}.*$/m)||[''])[0].replace(/\d{1,2}[-./]\d{1,2}[-./]\d{4}/g,' '));if(tm)D.tm=tm[1]+':'+tm[2];
D.no=after(L,/\b(dekont|fis|makbuz) ?(no|numarasi|seri ?no)\b/,NO)||after(L,/\breferans( ?(no|numarasi|kodu))?\b/,NO)||after(L,/\b(sorgu|islem|sira|hareket) ?(no|numarasi|kodu|id)\b/,NO);
D.desc=after(L,/\baciklama(si|lar)?\b/,v=>/\p{L}{2}|\d{3}/u.test(v)?v.slice(0,160):'');return D}
const FORM=new Set('san sanayi sanayii tic ticaret ltd limited sti sirketi sirket as a s anonim ve'.split(' ')),core=s=>cKey(s).replace(/[^a-z0-9]+/g,' ').split(' ').filter(w=>w&&!FORM.has(w)).join('');
function own(p,cur){const L=cosList().slice().sort((a,b)=>(b.k===cur)-(a.k===cur)),n=flat(p.n),m=core(p.n);
for(const is of[c=>p.ib&&(c.ib||[]).includes(p.ib),c=>vk(c)&&p.v===vk(c),c=>!(vk(c)&&p.v)&&([c.off,c.la].map(flat).some(k=>k.length>4&&(n.includes(k)||(n.length>11&&k.startsWith(n))))||[c.off,c.la].map(core).some(k=>k.length>4&&(m.startsWith(k)||(m.length>9&&k.startsWith(m)))))]){const c=L.find(is);if(c)return c.k}return''}
function parse(L,Q){const txt=L.map(l=>l.f).join('\n'),R={no:'',d:'',...parties(L),amt:0,tax:0,rate:20,cur:'TRY',kur:0,kg:0,item:'',desc:'',ihr:false,tip:'',ok:false,scan:!L.length&&!Q,text:txt};
if(!Q&&!/\bettn\b|\bfatura tipi\b|\bsenaryo\b|hesaplanan (kdv|katma)/.test(txt)){R.dek=dekont(L,txt);R.isDek=/\bdekont/.test(txt)||(/\b(eft|havale|fast|swift|virman|para transferi)\b/.test(txt)&&!!(R.dek.g.ib||R.dek.a.ib))}
const FNO=/\bfatura (no|numarasi|nosu|seri ?\/? ?no)\b\.?/,EF=/^[A-Z0-9]{3}20\d{11}$/i;R.ref=after(L,/\biade\b.{0,24}\bfatura (no|numarasi|nosu)\b\.?/,NO);
R.no=after(L,FNO,v=>EF.test(NO(v))?NO(v):'',/\biade\b/)||after(L,FNO,NO,/\biade\b/)||((txt.toUpperCase().match(/\b[A-Z0-9]{3}20\d{11}\b/g)||[]).filter((v,i,a)=>a.indexOf(v)===i).length===1?txt.toUpperCase().match(/\b[A-Z0-9]{3}20\d{11}\b/)[0]:'');
R.d=after(L,/\bfatura tarihi\b/,dateOf,/\biade\b/)||after(L,/\bduzenlen?me tarihi\b/,dateOf)||after(L,/^tarih\b/,dateOf);
R.tip=after(L,/\bfatura tipi\b/,v=>cKey(v).replace(/[^a-z]/g,''));const sen=after(L,/\bsenaryo\b/,v=>cKey(v).replace(/[^a-z]/g,''));
const h0=L.findIndex(l=>/\bmiktar/.test(l.f)&&!TOT.test(l.f)),h1=L.findIndex((l,n)=>n>h0&&TOT.test(l.f)),noTab=h0<0||h1<0?L:L.filter((l,n)=>n<h0-1||n>=h1);
const K0=amts(L,/hesaplanan (gercek usulde )?(k\.? ?d\.? ?v\.?|katma deger)/,/tevkif/),K1=K0.length?K0:amts(noTab,/^(toplam )?kdv (tutari|toplami)|^toplam kdv|^kdv(?= ?\(? ?%)/,/tevkif|matrah|oran/),
I=amts(L,/vergiler dahil toplam( tutar)?|vergi dahil toplam|^genel toplam/),O=amts(L,/odenecek( toplam)?( tutar)?/),G=amts(L,/mal ?\/? ?hizmet toplam( tutari?)?|^ara toplam|vergiler haric/),D=amts(L,/toplam iskonto/),M=amts(L,/kdv matrahi/),X=amts(L,/ozel iletisim vergisi|hesaplanan (o\.?i\.?v|otv|o\.t\.v)|konaklama vergisi/);
const all=[...I,...O,...G];R.cur=(all.find(a=>a.c&&a.c!=='TRY'&&!a.tl)||{}).c||'TRY';
const base=A0=>{const a=A0.filter(x=>!x.tl&&(R.cur==='TRY'||x.c!=='TRY'));return a.length?a:A0},one=A0=>(base(A0)[0]||{v:0}).v,sum=A0=>r2(base(A0).reduce((s,x)=>s+x.v,0));
let tax=sum(K1),net=[],inc=one(I),pay=one(O),oth=sum(X),rates=[...new Set(base(K1).map(x=>x.r).filter(v=>v!==null))].map(v=>[v,base(K1).filter(x=>x.r===v).reduce((s,x)=>s+x.v,0)]);
if(one(G)){net.push(r2(one(G)-one(D)),one(G))}if(M.length)net.push(sum(M));
if(Q){const n=k=>dec(Q[k]||0),S1=p=>Object.keys(Q).filter(k=>k.startsWith(p)).map(k=>[Math.round(dec((/\(([\d.,]+)\)/.exec(k)||[])[1]||0)),dec(Q[k])]);
if(Q.no)R.no=Q.no.slice(0,60);if(Q.tarih)R.d=dateOf(Q.tarih)||R.d;if(Q.tip)R.tip=cKey(Q.tip).replace(/[^a-z]/g,'');if(/^\d{10,11}$/.test(Q.vkntckn||''))R.seller.v=Q.vkntckn;if(/^\d{10,11}$/.test(Q.avkntckn||''))R.buyer.v=Q.avkntckn;
const q=S1('hesaplanankdv');if(q.length){rates=q;tax=r2(q.reduce((s,e)=>s+e[1],0))}if(n('vergidahil'))inc=n('vergidahil');if(n('odenecek'))pay=n('odenecek');if(n('malhizmettoplam'))net.unshift(n('malhizmettoplam'));const c=cKey(Q.parabirimi||'');if(c)R.cur=/usd/.test(c)?'USD':/eur/.test(c)?'EUR':/gbp/.test(c)?'GBP':'TRY'}
if(!tax&&!Q&&!K1.length){const n=net.find(v=>v>0),e=n&&inc>n?[20,10,1].find(p=>Math.abs(inc-n-n*p/100)<=Math.max(.06,n*.0002)):0;if(e){tax=r2(inc-n);rates=[[e,tax]]}}
if(tax&&!rates.length){const n=tax/((inc||pay)-tax)*100,e=[20,10,1].find(p=>Math.abs(p-n)<.2);if(e)rates=[[e,tax]]}
R.ihr=/ihrackayit/.test(R.tip)||/ihrac\w* ?kayit(li|la)/.test(txt)||/\b11 ?\/ ?1 ?-? ?c\b/.test(txt);
R.tev=/tevkifat/.test(R.tip)||amts(L,/tevkifat|tevkif edilen/).some(x=>x.v>0);R.iade=/iade|^[a-z]{0,2}ade$/.test(R.tip);
const tot=inc||pay,near=(a,b)=>Math.abs(a-b)<=Math.max(.06,b*.0002);net=net.filter(v=>v>0);
const hit=net.find(v=>near(v+tax+oth,tot)||(R.ihr&&(near(v,pay)||near(v,tot))));
rates.sort((a,b)=>b[1]-a[1]);let rate=rates.length?rates[0][0]:tax?20:0;if(rates.length&&!rates.some(e=>e[1]>0))rate=0;if(!K1.length&&!Q&&!tax&&!/ihracat|istisna|ihrac/.test(R.tip+sen)&&!R.ihr&&!/%\s*0\b/.test(txt))rate=20;
if(R.ihr){R.amt=hit||net[0]||pay||tot;R.tax=0;R.rate=0;R.ok=!!hit}
else{R.tax=tax;R.rate=[20,10,1,0].includes(rate)?rate:20;R.amt=tot?r2(tot-tax):net[0]||0;R.ok=!!hit||(tot>0&&tax>0&&near(r2((tot-tax-oth)*rate/100),tax)&&rates.length===1);if(!K1.length&&!Q&&!tax&&rate===20)R.ok=false}
if(R.cur!=='TRY'){R.fa=R.amt;R.kur=dec(after(L,/\b(doviz|hesaplama|usd|eur) ?kuru\b|\bkur\b/,v=>{const m=/\d{1,3}[.,]\d{2,8}/.exec(v);return m?m[0]:''}))||dec((/\b1 ?(?:usd|eur|gbp|\$|€|£) ?= ?(\d{1,3}[.,]\d{2,8})/.exec(txt)||[])[1]);
const TL=A0=>(A0.find(x=>x.tl)||{v:0}).v,gt=TL(G);if(!(R.kur>1&&R.kur<1000))R.kur=gt&&R.amt?Math.round(gt/R.amt*1e4)/1e4:0;if(!(R.kur>1&&R.kur<1000))R.kur=0;
if(R.kur){R.desc=R.cur+' '+R.amt.toLocaleString('en-US')+' × '+R.kur;const ex=(v,w)=>w&&Math.abs(w-v)<=v*.005?w:r2(v);R.amt=ex(R.amt*R.kur,gt);R.tax=R.tax?ex(R.tax*R.kur,r2(K1.filter(x=>x.tl).reduce((s,x)=>s+x.v,0))):0}}
const g=goods(L);R.kg=g.kg;R.kgOk=g.sure;R.item=g.item;R.gf=g.f;R.any=!!(R.no||R.amt);return R}
const flat=s=>cKey(s).replace(/[^a-z0-9]/g,''),vk=c=>String(c.vkn||'').replace(/\D/g,'');
function place(R,cur){const L=cosList().slice().sort((a,b)=>(b.k===cur)-(a.k===cur));
for(const is of[(p,c)=>!!vk(c)&&p.v===vk(c),(p,c)=>!(vk(c)&&p.v)&&[c.off,c.la].map(flat).some(k=>k.length>4&&flat(p.n).includes(k))])for(const c of L){const s=is(R.seller,c),b=is(R.buyer,c);if(s!==b)return{co:c.k,s:s?-1:1}}return null}
const EXP=/\b(elektrik|dogal ?gaz|su bedeli|atik ?su|telefon|gsm|internet|kargo|kurye|nakliye|navlun|tasima|lojistik|akaryakit|motorin|benzin|dizel|yemek|restoran|lokanta|market|kira|musavir\w*|danisman\w*|sigorta|kirtasiye|temizlik|bakim|onarim|tamir|otopark|hgs|otel|konaklama|yazilim|hosting|reklam|noter|gumruk|arac kiralama)/,RAW=/\b(bopp|opp|cpp|bopet|petmet|pet|ldpe|lldpe|hdpe|pe|pp|film|granul|hammadde|masterbatch|murekkep|solvent|tutkal|folyo|bobin)\b/;
function kind(R,co,s){if(R.iade)return{ty:s<0?'sis':'ais',sure:true};const k=cKey((s>0?R.seller:R.buyer).n),H=A.S.inv.filter(i=>i.co===co&&invSide(i)===s&&!invRet(i)).sort(newF),P=H.filter(i=>k&&cKey(i.party)===k);
if(P.length)return{ty:P[0].ty,sure:P.every(i=>i.ty===P[0].ty)};
if(s<0)return{ty:H.length?H[0].ty:'ms',sure:H.length>2&&H.every(i=>i.ty===H[0].ty)};
const e=EXP.test(R.gf)||EXP.test(k),r=RAW.test(R.gf);return e&&!r&&!R.ihr?{ty:'masraf',sure:true}:{ty:r||R.ihr?'hym':'tma',sure:false}}
return{read,parse,place,kind,nm,own,bankOf,okIb};
});
