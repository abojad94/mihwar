MHreg('oc','1.6.0-933879',()=>{
const B='https://cdn.jsdelivr.net/npm/',F={
lib:['tesseract.js@5.1.1/dist/tesseract.min.js','mpQLT7yiRJ06RkhNTYhVnvvr3c71il3h+wEI16ICc+fnFHxrBRoJrMmDJ8iBY04+U/FgTj7xah5Vbltq5pg+aQ=='],
wk:['tesseract.js@5.1.1/dist/worker.min.js','PU0HrYf1cdKM6X1Zt/8ndaJoHspVvjf4SagKGGOwWCLDO6+qsdmDNnjPswYrnKRE6lnwtsT5d6AGKaKgPLcJsg=='],
simd:['tesseract.js-core@5.1.1/tesseract-core-simd-lstm.wasm.js','Z5RgE/AvX1FcSXsvYXPUWwuSB55rn7XB/R/bCYCUTIM6dXYFwjvvCUFqYv42p0MNxO1cGiVwtaHiS46mQ6Xn7Q=='],
core:['tesseract.js-core@5.1.1/tesseract-core-lstm.wasm.js','CYjuqu1N2eYpuEI3vrYQoO8Rupt6NRpT/RuRO7B+pC7L4SQc5JEzmJICrm7Ce8uXo1tplhwGSo3yMd1CqM3h8A=='],
tur:['@tesseract.js-data/tur@1.0.0/4.0.0_best_int/tur.traineddata.gz','6r+2XxOAH9KptJ2Wh5QoFlAgSUMCbTNKdhQxUhoHl1uKUggWxhTEvuvEUV5luYOwBxLJjf+nFSvyrtBBg33AGQ==']};
const get=async k=>{let r;try{r=await fetch(B+F[k][0],{integrity:'sha512-'+F[k][1],credentials:'omit',referrerPolicy:'no-referrer'})}catch(e){throw new Error('net')}if(!r.ok)throw new Error('net');return r};
const lib=()=>window.Tesseract?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src=B+F.lib[0];s.integrity='sha512-'+F.lib[1];s.crossOrigin='anonymous';s.onload=res;s.onerror=()=>{s.remove();rej(new Error('net'))};document.head.appendChild(s)});
const SIMD=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}catch(e){return false}};
let W=null,off=0;
const FX=tu=>'(()=>{const f=self.fetch.bind(self);self.fetch=(u,o)=>{u=String(u&&u.url||u);if(u.startsWith("data:")){const b=atob(u.slice(u.indexOf(",")+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return Promise.resolve(new Response(a,{headers:{"Content-Type":"application/wasm"}}))}if(u.includes(".traineddata"))return f('+JSON.stringify(tu)+');return Promise.reject(new Error("net"))}})();\n';
function open(){if(!W){W=(async()=>{const[,c,w,l]=await Promise.all([lib(),get(SIMD()?'simd':'core').then(r=>r.text()),get('wk').then(r=>r.text()),get('tur').then(r=>r.arrayBuffer())]);
const tu=URL.createObjectURL(new Blob([l])),u=URL.createObjectURL(new Blob([FX(tu),c,'\n;self.TesseractCore=self.TesseractCore||TesseractCore;\n',w],{type:'text/javascript'}));
try{const k=await window.Tesseract.createWorker('tur',1,{workerPath:u,workerBlobURL:false,corePath:'x.js',cacheMethod:'none',errorHandler:e=>console.warn('ocr',e)});
await k.setParameters({tessedit_pageseg_mode:'11',user_defined_dpi:'300'});return k}finally{URL.revokeObjectURL(u);URL.revokeObjectURL(tu)}})();W.catch(()=>{W=null})}return W}
function idle(){clearTimeout(off);off=setTimeout(()=>{const w=W;W=null;if(w)w.then(k=>k.terminate()).catch(()=>{})},60000)}
function clean(im,turn){const w0=im.width,h0=im.height,m=Math.max(w0,h0),k=m>3400?3400/m:m<2200?Math.min(2,2600/m):1,w=Math.round(w0*k),h=Math.round(h0*k),q=turn%2,c=document.createElement('canvas');c.width=q?h:w;c.height=q?w:h;
const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.translate(c.width/2,c.height/2);g.rotate(turn*Math.PI/2);g.drawImage(im,-w/2,-h/2,w,h);g.setTransform(1,0,0,1,0,0);
const W0=c.width,H0=c.height,d=g.getImageData(0,0,W0,H0),p=d.data,S=32,bw=Math.ceil(W0/S),bh=Math.ceil(H0/S),bg=new Float32Array(bw*bh),Y=new Uint8Array(W0*H0);
for(let i=0,j=0;i<Y.length;i++,j+=4)Y[i]=(p[j]*77+p[j+1]*150+p[j+2]*29)>>8;
const hs=new Uint16Array(256);for(let by=0;by<bh;by++)for(let bx=0;bx<bw;bx++){hs.fill(0);let n=0;for(let y=by*S;y<Math.min(H0,by*S+S);y+=2)for(let x=bx*S;x<Math.min(W0,bx*S+S);x+=2){hs[Y[y*W0+x]]++;n++}let a=0,v=255;for(;v>0;v--){a+=hs[v];if(a>=n*.15)break}bg[by*bw+bx]=v}
const sm=new Float32Array(bw*bh);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let s=0,n=0,mx=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const yy=y+a,xx=x+b;if(yy<0||xx<0||yy>=bh||xx>=bw)continue;const v=bg[yy*bw+xx];s+=v;n++;if(v>mx)mx=v}sm[y*bw+x]=Math.max(24,(s/n+mx)/2)}
for(let y=0;y<H0;y++){const fy=Math.min(bh-1,Math.max(0,y/S-.5)),y0=Math.floor(fy),y1=Math.min(bh-1,y0+1),ty=fy-y0;for(let x=0;x<W0;x++){const fx=Math.min(bw-1,Math.max(0,x/S-.5)),x0=Math.floor(fx),x1=Math.min(bw-1,x0+1),tx=fx-x0,
b=(sm[y0*bw+x0]*(1-tx)+sm[y0*bw+x1]*tx)*(1-ty)+(sm[y1*bw+x0]*(1-tx)+sm[y1*bw+x1]*tx)*ty,i=y*W0+x,v=Math.max(0,Math.min(255,(Y[i]/b-.25)*340));p[i*4]=p[i*4+1]=p[i*4+2]=v}}
g.putImageData(d,0,0);return c}
const KEY=/fatura|toplam|tutar|kdv|vergi|vkn|tarih|sayin|miktar|odenecek/g,low=s=>s.normalize('NFD').replace(/\p{M}/gu,'').replace(/[ıI]/g,'i').toLowerCase();
async function once(k,im,turn){const c=clean(im,turn),r=(await k.recognize(c,{rotateAuto:true},{text:true,blocks:true})).data,w=c.width;c.width=c.height=0;return{r,w,n:new Set(low(r.text||'').match(KEY)||[]).size}}
function items(o){const A=[];let sl=[];for(const l of o.r.lines||[]){const b=l.baseline,x0=b&&b.x1>b.x0?b.x0:l.bbox.x0,x1=b&&b.x1>b.x0?b.x1:l.bbox.x1,y0=b?b.y0:l.bbox.y1,y1=b?b.y1:l.bbox.y1,s=x1>x0?(y1-y0)/(x1-x0):0;if(Math.abs(s)<.2&&x1-x0>o.w*.08)sl.push(s);
for(const w of l.words||[]){const t=(w.text||'').trim();if(!t||(w.confidence<18&&!/^.{0,2}ade$/i.test(t))||!/[\p{L}\d%₺$€]/u.test(t))continue;A.push({s:t,x:w.bbox.x0,x2:w.bbox.x1,h:w.bbox.y1-w.bbox.y0,y:y0+s*((w.bbox.x0+w.bbox.x1)/2-x0)})}}
if(!A.length)return[];const md=L=>L.slice().sort((a,b)=>a-b)[L.length>>1],a=sl.length?md(sl):0,hh=md(A.map(i=>i.h)),X=A.map(i=>i.x).sort((a,b)=>a-b),X2=A.map(i=>i.x2).sort((a,b)=>a-b),ext=X2[Math.floor(X2.length*.99)]-X[Math.floor(X.length*.01)],k1=6/hh,k2=535/ext,k=k2/k1>.6&&k2/k1<1.6?k2:k1,mx=X[0];
return A.map(i=>({str:i.s,s:i.s,x:(i.x-mx)*k+30,y:(i.y-a*(i.x+i.x2)/2)*k,w:(i.x2-i.x)*k,h:hh*k*1.3}))}
async function words(im){clearTimeout(off);const k=await open();try{let b=await once(k,im,0);if(b.n<3)for(const t of[1,3,2]){const o=await once(k,im,t);if(o.n>b.n)b=o;if(b.n>=3)break}return items(b)}finally{idle()}}
return{words};
});
