MHreg('pdf','1.6.0-933879',()=>{
const B='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/',H={'pdf.worker.min.js':'sha512-BbrZ76UNZq5BhH7LL7pn9A4TKQpQeNCHOo65/akfelcIBbcVvYWOFQKPXIrykE3qZxYjmDX573oa4Ywsc7rpTw==','pdf.min.js':'sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ=='};
const lib=f=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=B+f;s.integrity=H[f];s.crossOrigin='anonymous';s.onload=res;s.onerror=()=>{s.remove();rej(new Error('net'))};document.head.appendChild(s)});
let P=null;
function load(){if(!P){P=lib('pdf.worker.min.js').then(()=>lib('pdf.min.js')).then(()=>window.pdfjsLib);P.catch(()=>{P=null})}return P}
const isPdf=b=>b&&b.length>8&&String.fromCharCode(b[0],b[1],b[2],b[3],b[4])==='%PDF-';
const STEP=5;
async function show(bytes,box,L){box.hidden=false;box.dir='ltr';box.textContent=L.load;
try{const lb=await load(),doc=await lb.getDocument({data:bytes.slice(),isEvalSupported:false,verbosity:0}).promise;if(!box.isConnected)return;
box.textContent='';let n=0;
const next=async()=>{const to=Math.min(doc.numPages,n+STEP);
while(n<to){n++;const pg=await doc.getPage(n),v0=pg.getViewport({scale:1}),w=Math.max(280,box.clientWidth-20)*Math.max(1.5,Math.min(2,devicePixelRatio||1))*1.5,v=pg.getViewport({scale:w/v0.width}),c=document.createElement('canvas');
c.dir='ltr';c.width=Math.round(v.width);c.height=Math.round(v.height);c.onclick=()=>box.classList.toggle('z');box.appendChild(c);await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise}
if(n<doc.numPages){const b=document.createElement('button');b.type='button';b.textContent=L.more+' ('+(doc.numPages-n)+')';b.onclick=()=>{b.remove();next().catch(()=>{})};box.appendChild(b)}};
await next()}
catch(e){console.warn('pdf',e);if(box.isConnected)box.textContent=L.err}}
async function download(bytes,name){const b=new Blob([bytes],{type:'application/pdf'});
if(navigator.standalone&&navigator.canShare){const f=new File([b],name,{type:'application/pdf'});if(navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}return}}
const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
const asF=L=>L.map(q=>new File([q.b],q.n,{type:'application/pdf'}));
async function share(L){let F;try{F=asF(L);if(!navigator.canShare||!navigator.canShare({files:F}))return'no'}catch(e){return'no'}
try{await navigator.share({files:F});return'ok'}catch(e){return e&&e.name==='NotAllowedError'?'again':'ok'}}
async function many(L){if(L.length>1&&navigator.standalone&&await share(L)!=='no')return;for(const[i,q]of L.entries()){if(i)await new Promise(r=>setTimeout(r,500));await download(q.b,q.n)}}
return{show,download,share,many,isPdf,lib:load};
});
