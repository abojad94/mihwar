MHreg('adm','1.6.0-933879',A=>{
const{$,t,tx,esc,ic,num,money,sec,isOpen,OPEN,uid,toast,coName,coPills,cosList,cfg,save,brand,leftDays,fmtD,dayStr,dayStart,render,askConfirm,copyTxt,isAdmin,ownerData,waTo,phoneIntl,
FILES,IDB,B32,LIC_EPOCH,TRIAL_DAYS,PLAN,APP_URL,normName,hexU,codeFmt,codeKey,codeVerify,licFp,addMonthsUTC,isOldCode,SEEN,seenT,mot}=A;
const DAY=864e5;
const custs=()=>cfg().customers||(cfg().customers=[]);
let KEY=null,KEYP=null,csCo='',csUp=null,csDel=null,csLife=null,csMv=null,aLast=null,booted=false;
const coKeys=()=>cosList().map(x=>x.k),noCo=c=>!coKeys().includes(c.co);
const coNow=()=>A.CUR||(coKeys().includes(csCo)?csCo:coKeys()[0]);
const keyLoad=()=>KEYP||(KEYP=IDB.get('adminKey').then(k=>{KEY=k||null;if(A.view==='set'||A.view==='cust')render();return KEY},()=>null));
const b64u=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function b32enc(u){let s='',bits=0,val=0;for(const b of u){val=(val<<8)|b;bits+=8;while(bits>=5){bits-=5;s+=B32[(val>>bits)&31]}val&=(1<<bits)-1}if(bits>0)s+=B32[(val<<(5-bits))&31];return s}
async function signCode(n,ty,startMs,dur){const k=await keyLoad();if(!k)throw new Error('nokey');
const day=Math.max(0,Math.floor((startMs-LIC_EPOCH)/DAY)),p=new Uint8Array([16|ty,(day>>8)&255,day&255,dur&255]);
const sig=new Uint8Array(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},k,new TextEncoder().encode('MHL1|'+normName(n)+'|'+hexU(p))));
const all=new Uint8Array(68);all.set(p);all.set(sig,4);const code=codeFmt('M'+'HHTS'[ty]+b32enc(all));
if(!(await codeVerify(n,code)))throw new Error('verify');return code}
const locDay=ms=>{const d=new Date(ms);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())};
const rdDay=ms=>LIC_EPOCH+Math.round((ms-LIC_EPOCH)/DAY)*DAY;
const actUrl=(n,code)=>APP_URL+'/#act='+b64u(new TextEncoder().encode(n))+'.'+codeKey(code);
const kindOf=c=>c.life&&c.lCode?'life':c.sCode?'sub':'trial';
const codeOf=(c,k)=>k==='trial'?c.tCode:k==='life'?c.lCode:c.sCode;
const trialEnd=c=>c.tEnd||(c.tIss?dayStart(c.tIss)+TRIAL_DAYS*DAY:0);
function custStatus(c){const now=Date.now();
if(c.life)return{k:'full',l:t('cLife')};
if(c.subEnd){const l=c.subEnd-now;if(l>0)return l<5*DAY?{k:'soon',l:t('cSoon')+' '+leftDays(l)+' '+t('days')}:{k:'full',l:t('cSub')+' · '+leftDays(l)+' '+t('days')};return{k:'exp',l:t('cSubOver')}}
const te=trialEnd(c);if(te){const l=te-now;if(l>0)return{k:'trial',l:t('cTrial')+' · '+Math.max(1,Math.ceil(l/DAY))+' '+t('days')};return{k:'exp',l:t('cTrialOver')}}
return{k:'exp',l:'—'}}
function custMsg(c,k){const nm=tx(brand().n),code=codeOf(c,k),link=actUrl(c.n,code);
let s=`${t('mHi')} ${c.n} 👋\n`+(k==='trial'?`${t('mTrial1')} ${nm} ${t('mTrial2')}\n${link}`:`${t('mThanks')} ${nm} ✅\n\n${t('mAct')}\n${link}`);
s+=`\n\n${t('mOr')}\n${APP_URL}\n${t('gName')}: ${c.n}\n${t('mCode')}: ${code}`;
if(k==='sub')s+=`\n${t('mValid')}: ${fmtD(c.subEnd)}`;if(k==='trial')s+=`\n\n${t('priceTxt')}`;return s}
async function issue(c,k,m,paid,cur){const now=Date.now();
if(k==='trial'){const st=locDay(now);c.tIss=dayStr(0);c.tCode=await signCode(c.n,2,st,TRIAL_DAYS);c.tEnd=st+TRIAL_DAYS*DAY;c.fp=await licFp(c.tCode)}
else if(k==='life'){c.lCode=await signCode(c.n,0,now,0);c.life=true;c.fp=await licFp(c.lCode);if(paid>0)(c.pays=c.pays||[]).push({amt:paid,cur:cur||'USD',at:now,m:0})}
else{const st=(c.subEnd||0)>now?rdDay(c.subEnd):locDay(now);c.sCode=await signCode(c.n,3,st,m);c.subM=m;c.subStart=st;c.subEnd=addMonthsUTC(st,m);c.fp=await licFp(c.sCode);(c.pays=c.pays||[]).push({amt:paid>0?paid:PLAN[m],cur:paid>0?(cur||'USD'):'USD',at:now,m})}}
const needsRe=c=>!c.life&&((c.sCode&&isOldCode(c.sCode)&&c.subEnd>Date.now())||(!c.sCode&&c.tCode&&isOldCode(c.tCode)&&trialEnd(c)>Date.now()));
async function reissue(c){
if(c.sCode&&isOldCode(c.sCode)){const m=c.subM||1,st=c.subStart?rdDay(c.subStart):locDay(Date.now());c.sCode=await signCode(c.n,3,st,m);c.subStart=st;c.subEnd=addMonthsUTC(st,m);c.fp=await licFp(c.sCode)}
else if(c.tCode&&isOldCode(c.tCode)){const st=locDay(dayStart(c.tIss));c.tCode=await signCode(c.n,2,st,TRIAL_DAYS);c.tEnd=st+TRIAL_DAYS*DAY;c.fp=await licFp(c.tCode)}}
async function fpFill(){let ch=false;for(const c of custs()){const code=codeOf(c,kindOf(c));if(code&&!c.fp){c.fp=await licFp(code);ch=true}}if(ch){save();if(A.view==='cust')render()}}
function lastMsg(c,k,lbl){const code=codeOf(c,k);aLast={c,lbl:lbl+' · '+c.n,code,wa:waTo(c.ph,custMsg(c,k)),msg:custMsg(c,k)}}
function custRow(c){const s=custStatus(c),col={full:'var(--green)',soon:'var(--amber)',trial:'var(--on)',exp:'var(--red)'}[s.k],k=kindOf(c),code=codeOf(c,k),old=code&&isOldCode(code),id=esc(c.id),to=coKeys().filter(x=>x!==c.co);
return`<details class="orow" data-k="cu${id}" style="--cc:${col}"${isOpen('cu'+c.id,false)?' open':''}><summary><span class="tt">${esc(c.n)}<small dir="ltr">${c.ph?'+'+esc(c.ph):'—'}</small></span>${old?`<span class="badge" style="--bc:var(--amber)">${t('cOld')}</span>`:''}<span class="badge" style="--bc:${col}">${esc(s.l)}</span><i class="chev"></i></summary>
    <div class="tb"><div class="facts">${[[t('cAdded'),fmtD(c.added)],[t('cTrialEnd'),trialEnd(c)?fmtD(trialEnd(c)):'—'],[t('cSubFrom'),c.subStart?fmtD(c.subStart):'—'],[t('cSubTo'),c.subEnd?fmtD(c.subEnd):'—'],[t('cPaid'),(c.pays||[]).map(p=>money(p.amt,p.cur)).join(' + ')||'—'],[t('mCode'),code&&c.fp?'#'+c.fp:'—']].map(([a,b])=>`<div><small>${esc(a)}</small><b dir="auto">${esc(b)}</b></div>`).join('')}</div>
    <div class="acts">${code&&!old?`<a class="btn wa" href="${esc(waTo(c.ph,custMsg(c,k)))}" target="_blank" rel="noopener">${ic('wa',16)} ${k==='trial'?t('cSendT'):k==='life'?t('cSendL'):t('cSendS')}</a>`:''}${needsRe(c)?`<button class="pri" data-csre="${id}">${t('cReissue')}</button>`:''}
     ${c.life?'':`<button data-csup="${id}" class="pri">${c.subEnd?t('renew'):t('cPaidSub')}</button>`}${!c.sCode&&!c.life?`<button data-cstr="${id}">${t('cNewTrial')}</button>`:''}${c.life?'':`<button data-cslife="${id}">${csLife===c.id?t('sure'):t('cLife')}</button>`}${to.length&&!noCo(c)?`<button data-csmv="${id}">${t('cMove')}</button>`:''}<button class="del" data-csdel="${id}">${csDel===c.id?t('sure'):t('del')}</button></div>
    ${noCo(c)||csMv===c.id?`<div class="acts">${to.map(x=>`<button data-csto="${x}" data-csid="${id}" style="color:var(--${x});border-color:var(--${x})">${esc(coName(x))}</button>`).join('')}</div>`:''}
    ${csUp===c.id?`<div class="acts"><select id="csPlan" style="width:auto"><option value="1">${t('plan1')} · 12.90$</option><option value="3">${t('plan3')} · 29.90$</option></select><input id="csPaid" inputmode="decimal" placeholder="${esc(t('cAmt'))}" style="width:140px"><select id="csCur" style="width:auto"><option>USD</option><option>TRY</option><option>EUR</option></select><button class="pri" data-csok="${id}">${t('save')}</button></div>`:''}</div></details>`}
function vCust(){const co=coNow(),pill=coPills([co]),cnt=k=>custs().filter(c=>c.co===k).length,L=custs().filter(c=>c.co===co),N=custs().filter(noCo),st=L.map(custStatus),tot={};L.forEach(c=>(c.pays||[]).forEach(p=>tot[p.cur]=(tot[p.cur]||0)+num(p.amt)));
return`<div class="top"><div><h1>${t('cust')}</h1><p class="sub">${t('custSub')}</p></div></div>
  ${KEY?'':`<div class="tbar"><span>🔑 ${t('keyOff')}</span><button id="keyImp">${t('keyImp')}</button></div>`}
  ${A.CUR||coKeys().length<2?'':`<div class="seg2" style="margin:0 0 12px">${coKeys().map(k=>`<button class="chip" data-csco="${k}" aria-pressed="${k===co}" style="min-height:42px;${k===co?`background:var(--${k});border-color:var(--${k});color:#fff;--cc:#fff`:`--cc:var(--${k})`}"><i></i>${esc(coName(k))}${cnt(k)?` (${cnt(k)})`:''}</button>`).join('')}</div>`}
  <div class="kpis" style="margin-bottom:12px">${[[t('cust'),L.length],[t('cSubs'),st.filter(s=>s.k==='full'||s.k==='soon').length],[t('cTrials'),st.filter(s=>s.k==='trial').length],[t('cPaid'),Object.entries(tot).map(([k,v])=>money(v,k)).join(' + ')||'0']].map(([l,v])=>`<div class="kpi"><div><b>${esc(v)}</b><span>${esc(l)}</span></div></div>`).join('')}</div>
  ${sec('cnew',t('cNew')+' '+pill,null,`<form id="custf" class="grid"><label>${t('gName')}<input name="n" required></label><label>${t('fPhone')}<input name="ph" dir="ltr" inputmode="tel" placeholder="05xx xxx xx xx"></label><label>${t('cAmt')}<input name="paid" inputmode="decimal"></label><label>${t('cur')}<select name="cur"><option>USD</option><option>TRY</option><option>EUR</option></select></label>
   <div class="acts full"><button type="button" data-agen="trial">${t('cGenT')}</button><button type="button" data-agen="1" class="pri">${t('plan1')} · 12.90$</button><button type="button" data-agen="3" class="pri">${t('plan3')} · 29.90$</button><button type="button" data-agen="life">${t('cLife')}</button></div></form>
   ${aLast&&aLast.c.co===co?`<div class="al" style="--ac:var(--green);margin-top:10px"><span>${esc(aLast.lbl)} <b dir="ltr">${esc(aLast.code.slice(0,14))}…</b></span><a class="btn wa" href="${esc(aLast.wa)}" target="_blank" rel="noopener">${ic('wa',16)} ${t('whatsapp')}</a><button data-acopy>${t('copyText')}</button></div>`:''}`,true)}
  ${N.length?sec('cnoco',t('noCo'),N.length,N.map(custRow).join(''),true,'red'):''}
  ${sec('clist',t('cust')+' '+pill,L.length,L.length?L.map(custRow).join(''):`<div class="empty">${t('cNone')}</div>`,true)}`}
function keyPanel(){return`<div class="panel"><h3>🔑 ${t('keyT')}</h3>${KEY?`<p class="sub" style="margin:0">${t('keyOn')}</p>`:`<p class="sub" style="margin:0 0 8px">${t('keyOff')}</p><button id="keyImp" class="pri">${t('keyImp')}</button>`}</div>`}
const FB={apiKey:'AIzaSyBZsjtbgH7GkSHUSEaOiQrrz2nmpHgYZ04',authDomain:'mihwar-live.firebaseapp.com',projectId:'mihwar-live',appId:'1:22856660632:web:1d07cc3e486a8b8dee82ed'};
const FBV='10.12.2';let LV={st:'off',user:null,db:null,last:{},tm:null,loading:null,sent:0,err:false};
const LT={seenOff:['ينتظر موافقتك على إعداد في Firebase','Firebase’de bir ayar için onayınızı bekliyor','Waiting for your approval of a setting in Firebase'],liveT:['البث المباشر للمعلمين','Sahiplere canlı yayın','Live view for owners'],liveHint:['كل ما تعمله يظهر فوراً عند صاحب كل شركة: اسم المهمة، التاريخ والوقت، ماذا حدث، مع من، والملاحظات. كل واحد يرى شركته فقط، وأرقام الهواتف لا تظهر.','Yaptığınız her şey anında şirket sahibine görünür: görev adı, tarih ve saat, ne olduğu, kiminle ve notlar. Herkes yalnızca kendi şirketini görür; telefon numaraları görünmez.','Everything you do appears instantly for each owner: task name, date and time, what happened, with whom, and notes. Each sees only their company; phone numbers are not shown.'],
liveOn:['متصل ويبث الآن','Bağlı, yayında','Connected and live'],liveErr:['متصل، لكن آخر تقرير لم يُرسل','Bağlı, ama son rapor gönderilemedi','Connected, but the last report was not sent'],liveSent:['آخر إرسال','Son gönderim','Last sent'],liveOff:['غير متصل','Bağlı değil','Not connected'],liveGo:['تسجيل الدخول بـ Google','Google ile giriş','Sign in with Google'],liveOut:['قطع الاتصال','Bağlantıyı kes','Disconnect'],
liveSend:['أرسل التطبيق','Uygulamayı gönder','Send app'],liveCopy:['نسخ الرابط','Bağlantıyı kopyala','Copy link'],liveCopied:['تم النسخ','Kopyalandı','Copied'],liveWrong:['هذا الحساب غير مسموح','Bu hesaba izin yok','This account is not allowed'],
livePdf:['ملفات PDF قيد الإرسال:','Gönderilen PDF dosyaları:','PDF files on their way:'],livePdfE:['تعذّر إرسال ملفات PDF، وسيحاول البرنامج مجدداً:','PDF dosyaları gönderilemedi, program tekrar deneyecek:','PDF files could not be sent, the app will try again:'],
liveMsg:['تطبيق متابعة شركتكم المباشر، افتحه وأضفه إلى الشاشة الرئيسية:','Şirketinizin canlı takip uygulaması, açıp ana ekrana ekleyin:','Your company live follow-up app — open it and add it to your home screen:']};
const lt=k=>{const v=LT[k];return v?v[{ar:0,tr:1,en:2}[A.LG]||0]:k};
const rnd=()=>hexU(crypto.getRandomValues(new Uint8Array(16)));
function liveKeys(){const c=cfg();c.live=c.live||{};let ch=false;cosList().forEach(x=>{if(!c.live[x.k]){c.live[x.k]=x.k+'-'+rnd();ch=true}});if(ch)save();return c.live}
const liveUrl=co=>APP_URL+'/owner.html?k='+encodeURIComponent(liveKeys()[co]);
function loadJs(u){return new Promise((res,rej)=>{const e=document.createElement('script');e.src=u;e.crossOrigin='anonymous';e.onload=res;e.onerror=rej;document.head.appendChild(e)})}
async function liveInit(){if(LV.loading)return LV.loading;LV.loading=(async()=>{const b=`https://www.gstatic.com/firebasejs/${FBV}/`;
await loadJs(b+'firebase-app-compat.js');await loadJs(b+'firebase-auth-compat.js');await loadJs(b+'firebase-firestore-compat.js');
if(!firebase.apps.length)firebase.initializeApp(FB);LV.db=firebase.firestore();
try{await firebase.auth().getRedirectResult()}catch(e){}
firebase.auth().onAuthStateChanged(u=>{LV.user=u;LV.st=u?'on':'off';LV.last={};if(u){livePush(true);seenOn()}else seenStop();if(A.view==='set')render()})})();
LV.loading.catch(()=>{LV.loading=null});return LV.loading}
let SW={},SNO=false;
const seenStop=()=>{for(const k in SW)SW[k].off();SW={}};
function seenOn(){if(!isAdmin()||!LV.user||!LV.db)return;const keys=liveKeys(),want=cosList().map(x=>x.k);
for(const c in SW)if(!want.includes(c)||SW[c].key!==keys[c]){SW[c].off();delete SW[c]}
for(const c of want)if(!SW[c]){const w=SW[c]={key:keys[c],off(){}};w.off=LV.db.collection('seen').doc(keys[c]).onSnapshot(s=>{SNO=false;const a=s.exists&&s.data().at,ms=a&&a.toMillis?a.toMillis():0;if(!ms||SEEN[c]===ms)return;SEEN[c]=ms;
try{localStorage.setItem('mh-seen',JSON.stringify(SEEN))}catch(e){}if(!A.form&&['pick','today','set'].includes(A.view)&&!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||''))render()},
e=>{if(e&&e.code==='permission-denied')SNO=true;delete SW[c]})}}
async function liveLogin(){try{await liveInit();const pr=new firebase.auth.GoogleAuthProvider();try{await firebase.auth().signInWithPopup(pr)}catch(e){if(e&&/popup/.test(e.code||''))await firebase.auth().signInWithRedirect(pr);else throw e}}catch(e){toast(lt('liveWrong'))}}
async function liveLogout(){try{await liveInit();await firebase.auth().signOut()}catch(e){}render()}
const PIECE=900000,pieces=n=>Math.max(1,Math.ceil(n/PIECE));
let UPL=null,FRUN=false,FLEFT=0,FERR=false;
const uplLoad=async()=>{if(!UPL){let u=null;try{u=await IDB.get('upl')}catch(e){}if(!UPL)UPL=u&&typeof u==='object'?u:{}}return UPL};
const soon=(p,ms)=>new Promise((res,rej)=>{const h=setTimeout(()=>rej(new Error('slow')),ms);p.then(v=>{clearTimeout(h);res(v)},e=>{clearTimeout(h);rej(e)})});
const pieceDoc=(k,id,n)=>LV.db.collection('live').doc(k+'-'+id+'-'+n);
const fileDrop=async(u,id)=>{for(let n=0;n<u.n;n++)await soon(pieceDoc(u.k,id,n).delete(),60000)};
const fileReady=key=>f=>{const u=UPL&&UPL[f.id];return u&&u.k===key?u.n:0};
const showSt=()=>{const el=$('#liveSt');if(el)el.innerHTML=liveSt()};
const sent=()=>A.filed().filter(i=>i.how!=='acc');
async function fileSync(){if(FRUN||!isAdmin()||!LV.user||!LV.db)return;FRUN=true;let ch=false;
try{await uplLoad();const keys=liveKeys(),want={};sent().forEach(i=>{if(keys[i.co])want[i.file.id]=keys[i.co]});
const todo=Object.keys(want).filter(id=>!UPL[id]||UPL[id].k!==want[id]);FLEFT=todo.length;FERR=false;if(FLEFT)showSt();
for(const id of todo){const r=await FILES.get(id);FLEFT--;if(!r||!r.b)continue;const n=pieces(r.b.length),old=UPL[id];
for(let p=0;p<n;p++)await soon(pieceDoc(want[id],id,p).set({i:p,n,b:firebase.firestore.Blob.fromUint8Array(r.b.slice(p*PIECE,(p+1)*PIECE))}),180000);
UPL[id]={k:want[id],n};ch=true;await IDB.set('upl',UPL);if(old)await fileDrop(old,id)}
for(const id of Object.keys(UPL))if(!sent().some(i=>i.file.id===id)){await fileDrop(UPL[id],id);delete UPL[id];await IDB.set('upl',UPL)}}
catch(e){console.warn('files',e);FERR=true;FLEFT=sent().filter(i=>!UPL[i.file.id]).length}
finally{FRUN=false}
showSt();if(ch)livePush(true)}
const pack=d=>({...d,done:d.done.map(r=>({r})),open:d.open.map(r=>({r}))});
const liveSt=()=>{const on=LV.st==='on',bad=!on||LV.err;return`<span class="badge" style="--bc:${bad?'var(--red)':'var(--on)'}">${!on?lt('liveOff'):LV.err?'⚠ '+lt('liveErr'):'● '+lt('liveOn')}</span>${on&&LV.sent?` <small>${lt('liveSent')} <bdi dir="ltr">${new Date(LV.sent).toTimeString().slice(0,5)}</bdi></small>`:''}${on&&FLEFT>0?` <small>📄 ${FERR?lt('livePdfE'):lt('livePdf')} ${FLEFT}</small>`:''}${on&&LV.user?` <small dir="ltr">${esc(LV.user.email||'')}</small>`:''}`};
function livePush(now){if(!isAdmin()||!LV.user||!LV.db)return;clearTimeout(LV.tm);LV.tm=setTimeout(async()=>{await uplLoad();const keys=liveKeys();let bad=false;
const size=s=>new Blob([s]).size;
for(const x of cosList()){try{let n=400,d,j;do{d=ownerData(x.k,30,fileReady(keys[x.k]),n);j=JSON.stringify({...d,at:''});n=Math.floor(n/2)}while(n>=10&&size(j)>9e5);if(LV.last[x.k]===j)continue;
await LV.db.collection('live').doc(keys[x.k]).set(JSON.parse(JSON.stringify(pack(d))));LV.last[x.k]=j;LV.sent=Date.now()}catch(e){console.warn('live',e);bad=true;if(e&&e.code==='permission-denied'){toast(lt('liveWrong'));break}}}
LV.err=bad;showSt();fileSync()},now?50:1500)}
async function liveRotate(k){if(!(await askConfirm(t('lRot'),t('lRotAsk'),t('lRot'))))return;const c=cfg();c.live=c.live||{};const old=c.live[k];c.live[k]=k+'-'+rnd();save();
if(old&&LV.db&&LV.user){try{await LV.db.collection('live').doc(old).delete()}catch(e){}}LV.last={};livePush(true);seenOn();render();toast(t('lRotDone'))}
function livePanel(){const on=LV.st==='on';
return`<div class="panel"><h3>📡 ${lt('liveT')}</h3><p class="sub" style="margin:0 0 8px">${lt('liveHint')}</p>
  <p id="liveSt" style="margin:0 0 10px">${liveSt()}</p>
  ${on?cosList().map(x=>`<div class="acts" style="margin:0 0 8px;align-items:center"><b style="flex:1;color:${esc(x.c)}">${esc(coName(x.k))}<small class="seen" style="margin:2px 0 0;font-weight:400">${mot('seen',22)}<span>${seenT(x.k)?t('seenS')+': '+esc(seenT(x.k)):SNO?t('seenS')+': '+lt('seenOff'):t('seenN')}</span></small></b><button type="button" data-lsend="${esc(x.k)}" class="pri">${ic('wa',16)} ${lt('liveSend')}</button><button type="button" data-lcopy="${esc(x.k)}">${lt('liveCopy')}</button><button type="button" data-lrot="${esc(x.k)}">${t('lRot')}</button></div>`).join('')+`<button type="button" id="liveOut">${lt('liveOut')}</button>`
:`<button type="button" id="liveGo" class="pri">${lt('liveGo')}</button>`}</div>`}
function click(T){
if(T.closest('#liveGo')){liveLogin();return true}if(T.closest('#liveOut')){liveLogout();return true}
const lsd=T.closest('[data-lsend]');if(lsd){const k=lsd.dataset.lsend,ph=(cosList().find(x=>x.k===k)||{}).ph;window.open(waTo(phoneIntl(ph),lt('liveMsg')+'\n'+liveUrl(k)),'_blank','noopener');return true}
const lcp=T.closest('[data-lcopy]');if(lcp){const u=liveUrl(lcp.dataset.lcopy);(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast(lt('liveCopied'))).catch(()=>toast(u));return true}
const lro=T.closest('[data-lrot]');if(lro){liveRotate(lro.dataset.lrot);return true}
if(T.closest('#keyImp')){$('#bkFile').click();return true}
const sc=T.closest('[data-csco]');if(sc){csCo=sc.dataset.csco;csUp=csDel=csLife=csMv=null;render();return true}
const ag=T.closest('[data-agen]');if(ag){const co=coNow(),f=$('#custf'),n=f.n.value.trim();if(!n){toast(t('cNeedName'));return true}const ph=phoneIntl(f.ph.value),k0=ag.dataset.agen,paid=num(f.paid.value),cur=f.cur.value;ag.disabled=true;
(async()=>{try{if(!(await keyLoad())){toast(t('keyOff'));return}
const same=custs().filter(x=>normName(x.n)===normName(n));let c=same.find(x=>x.co===co)||same.find(noCo);if(!c){c={id:uid(),n,added:Date.now()};custs().unshift(c)}c.co=co;if(ph)c.ph=ph;
if(k0==='trial'){await issue(c,'trial');lastMsg(c,'trial',t('cGenT'))}else if(k0==='life'){await issue(c,'life',0,paid,cur);lastMsg(c,'life',t('cLife'))}else{await issue(c,'sub',+k0,paid,cur);lastMsg(c,'sub',k0==='3'?t('plan3'):t('plan1'))}
save();render()}catch(e){console.warn(e);toast(t('keyBad'))}finally{ag.disabled=false}})();return true}
if(T.closest('[data-acopy]')&&aLast){copyTxt(aLast.msg);return true}
const cu=T.closest('[data-csup],[data-csok],[data-cstr],[data-csdel],[data-csre],[data-cslife],[data-csmv],[data-csto]');if(cu){const d=cu.dataset,id=d.csup||d.csok||d.cstr||d.csdel||d.csre||d.cslife||d.csmv||d.csid,c=custs().find(x=>x.id===id);if(!c)return true;
const run=(f,k,lbl)=>{cu.disabled=true;(async()=>{try{if(!(await keyLoad())){toast(t('keyOff'));return}await f();if(k)lastMsg(c,k,lbl);save();render();toast(t('saved'))}catch(e){console.warn(e);toast(t('keyBad'))}finally{cu.disabled=false}})()};
if(d.csup){csUp=id;OPEN['cu'+id]=true;render()}
else if(d.csmv){csMv=csMv===id?null:id;OPEN['cu'+id]=true;render()}
else if(d.csto){c.co=d.csto;csMv=null;save();render();toast(t('cMoved')+' '+coName(c.co)+' ✓')}
else if(d.csok){const m=+$('#csPlan').value,p=num($('#csPaid').value),cr=$('#csCur').value;run(async()=>{await issue(c,'sub',m,p,cr);csUp=null},'sub',m===3?t('plan3'):t('plan1'))}
else if(d.cstr)run(()=>issue(c,'trial'),'trial',t('cGenT'));
else if(d.cslife){if(csLife!==id){csLife=id;render()}else{csLife=null;run(()=>issue(c,'life',0,0,''),'life',t('cLife'))}}
else if(d.csre)run(()=>reissue(c),kindOf(c),t('cReissue'));
else if(csDel===id){cfg().customers=custs().filter(x=>x!==c);csDel=null;save();render()}else{csDel=id;render()}
return true}
return false}
function boot(){fpFill().catch(()=>{});if(booted)return;booted=true;keyLoad();if(location.protocol.startsWith('http'))setTimeout(()=>{if(isAdmin())liveInit().catch(()=>{})},1500);setInterval(()=>{livePush();seenOn()},300000)}
keyLoad();
return{view:vCust,panel:()=>keyPanel()+livePanel(),click,push:livePush,boot,keyReset(){KEYP=null;KEY=null;keyLoad()}};
});
