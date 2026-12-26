(()=>{
const V='1.5.0-eb51c4';
const G='#16a34a',O='#ea580c',B='#2563eb',R='#e5383b',Y='#f5b301',N='#64748b';
const lines=(x,y)=>`<path d="M${x} ${y}h14M${x} ${y+5}h9" stroke="#94a3b8" stroke-width="2.4"/>`;
const sheet=(in1,extra)=>`<g class="${in1}"><rect x="19" y="8" width="26" height="33" rx="3" fill="#fff" stroke="${N}" stroke-width="2"/>${extra||lines(25,16)}</g>`;
const THING={
coin:`<circle cx="32" cy="21" r="8" fill="${Y}" stroke="#a16207" stroke-width="2"/><path d="M31 25.500v-9M28.500 21l6-2.500M35.500 21.500c0 2.500-2 4-4.500 4" stroke="#713f12" stroke-width="1.800" fill="none"/>`,
box:`<path d="M24 17l8-4 8 4v9l-8 4-8-4z" fill="#d9a066" stroke="#7c4a1e" stroke-width="2"/><path d="M24 17l8 4 8-4M32 21v9" stroke="#7c4a1e" stroke-width="2" fill="none"/>`,
roll:`<path d="M25 15h11v13H25z" fill="#7dd3fc" stroke="#0369a1" stroke-width="2"/><ellipse cx="36" cy="21.500" rx="3.500" ry="6.500" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><circle cx="36" cy="21.500" r="1.300" fill="#0369a1"/>`,
back:`<path d="M27 19h7a5 5 0 0 1 0 10h-6" stroke="${R}" stroke-width="3.500" fill="none"/><path d="M31 13.500L25.500 19l5.500 5.500" stroke="${R}" stroke-width="3.500" fill="none"/>`,
bag:`<path d="M26 13h12l-1.500 3 2.500 13H25l2.500-13z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/><path d="M32 19l1.200 2.500 2.800.3-2 1.900.5 2.700-2.500-1.300-2.500 1.300.5-2.700-2-1.900 2.800-.3z" fill="#6d28d9"/>`};
const money1=(x,c,s)=>`<circle cx="${x}" cy="0" r="11" fill="${c}" stroke="rgba(0,0,0,.35)" stroke-width="2"/><text x="${x}" y="5.500" text-anchor="middle" font-size="16" font-weight="700" font-family="Arial" fill="#fff">${s}</text>`;
const tray=(c,up)=>`<path d="M7 38h14l4 7h14l4-7h14v16a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z" fill="${c}"/><path d="${up?'M32 57V48m-4.500 4L32 47.500l4.500 4.500':'M32 47.500v9m-4.500-4.500L32 56.500l4.500-4.500'}" stroke="#fff" stroke-width="2.800" fill="none"/>`;
const inv=(up,th)=>`<svg width="64" height="54" viewBox="0 0 64 54">${sheet(up?'m-out':'m-in',THING[th])}</svg>`+tray(up?O:G,up);
const env=`<rect x="12" y="19" width="40" height="28" rx="4" fill="#fff" stroke="${B}" stroke-width="3"/><path d="M13 22l19 14 19-14" fill="none" stroke="${B}" stroke-width="3"/>`;
const cal=(c,in1)=>`<rect x="10" y="14" width="44" height="40" rx="6" fill="#fff" stroke="${c}" stroke-width="3"/><path d="M10 20a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v6H10z" fill="${c}"/><path d="M21 9v9M43 9v9" stroke="${N}" stroke-width="4"/>${in1}`;
const tick=(c,d)=>`<path class="m-draw" pathLength="100" d="${d}" fill="none" stroke="${c}" stroke-width="6"/>`;
const clock=c=>`<circle cx="32" cy="33" r="21" fill="#fff" stroke="${c}" stroke-width="4"/><path class="m-spin" d="M32 33V19" stroke="${N}" stroke-width="4"/><path d="M32 33l8 5" stroke="${N}" stroke-width="4"/><circle cx="32" cy="33" r="3" fill="${c}"/>`;
const bell=`<g class="m-ring"><path d="M32 9a15 15 0 0 1 15 15c0 14 6 18 6 18H11s6-4 6-18A15 15 0 0 1 32 9z" fill="${Y}" stroke="#a16207" stroke-width="3"/><path d="M26 47a6 6 0 0 0 12 0" fill="#a16207"/></g>`;
const P={
buy:()=>inv(0,''),sell:()=>inv(1,''),masraf:()=>inv(0,'coin'),tma:()=>inv(0,'box'),hym:()=>inv(0,'roll'),tms:()=>inv(1,'box'),ms:()=>inv(1,'bag'),
sis:()=>inv(0,'back'),ais:()=>inv(1,'back'),
rej:()=>`<rect x="12" y="6" width="34" height="46" rx="4" fill="#fff" stroke="${N}" stroke-width="2.500"/>${lines(19,16)}${lines(19,28)}<g class="m-shake"><circle cx="43" cy="43" r="14" fill="${R}" stroke="#fff" stroke-width="2.500"/><path d="M37.500 37.500l11 11M48.500 37.500l-11 11" stroke="#fff" stroke-width="4.500"/></g>`,
read:()=>`<rect x="13" y="5" width="38" height="54" rx="4" fill="#fff" stroke="${N}" stroke-width="3"/><path d="M20 15h14M20 24h24M20 32h24M20 40h16" stroke="#94a3b8" stroke-width="3"/><path d="M37 49h7" stroke="${G}" stroke-width="4"/><g class="m-scan"><rect x="6" y="8" width="52" height="11" fill="${G}" fill-opacity=".22"/><path d="M6 19h52" stroke="${G}" stroke-width="3.500"/></g>`,
rcv:()=>`<path d="M4 55h56" stroke="${N}" stroke-width="3"/><g class="m-truck"><rect x="4" y="18" width="30" height="27" rx="3" fill="${B}"/><path d="M34 26h9l7 9v10H34z" fill="#60a5fa"/><path d="M38 30h4l4 5h-8z" fill="#e0f2fe"/><circle cx="14" cy="47" r="6" fill="#1e293b"/><circle cx="14" cy="47" r="2.300" fill="#cbd5e1"/><circle cx="41" cy="47" r="6" fill="#1e293b"/><circle cx="41" cy="47" r="2.300" fill="#cbd5e1"/></g><g class="m-drop"><path d="M45 41h15v13H45z" fill="#d9a066" stroke="#7c4a1e" stroke-width="2"/><path d="M52.500 41v5" stroke="#7c4a1e" stroke-width="2.500"/></g>`,
kur:()=>`<g transform="translate(0 20)"><g class="m-flip">${money1(20,G,'$')}</g></g><g transform="translate(0 20)"><g class="m-flip">${money1(45,B,'€')}</g></g><g transform="translate(0 44)">${money1(32,R,'₺')}</g>`,
kdv:()=>`<rect x="13" y="10" width="26" height="46" rx="4" fill="#fff"/><rect class="m-level" x="14" y="13" width="24" height="42" rx="2" fill="${Y}"/><rect x="13" y="10" width="26" height="46" rx="4" fill="none" stroke="${N}" stroke-width="3"/><path d="M21 38l10-12" stroke="#1e293b" stroke-width="2.600"/><circle cx="21.500" cy="27.500" r="2.300" fill="#1e293b"/><circle cx="30.500" cy="36.500" r="2.300" fill="#1e293b"/><g class="m-plus"><circle cx="51" cy="20" r="8" fill="${G}"/><path d="M51 16v8M47 20h8" stroke="#fff" stroke-width="2.800"/></g><g class="m-minus"><circle cx="51" cy="46" r="8" fill="${O}"/><path d="M47 46h8" stroke="#fff" stroke-width="2.800"/></g>`,
acc:()=>`<path d="M4 24h7M2 33h9M4 42h7" stroke="${N}" stroke-width="3" class="m-blink"/><g class="m-send">${env}</g>`,
accon:()=>bell+`<circle class="m-pulse" cx="49" cy="15" r="7" fill="${R}"/>`,
accok:()=>env+`<circle cx="49" cy="46" r="12" fill="${G}"/><path class="m-draw" pathLength="100" d="M43 46l4.500 4.500 8-9" fill="none" stroke="#fff" stroke-width="4"/>`,
done:()=>`<circle cx="32" cy="32" r="24" fill="${G}"/>`+tick('#fff','M20 33l9 9 16-18'),
open:()=>clock(B),late:()=>`<g class="m-shake">${clock(R)}<path d="M12 16l8-7M52 16l-8-7" stroke="${R}" stroke-width="5"/></g>`,
ord:()=>`<path class="m-film" d="M15 20H49" stroke="#38bdf8" stroke-width="5" stroke-dasharray="7 5"/><path class="m-film" d="M49 48H15" stroke="#0ea5e9" stroke-width="5" stroke-dasharray="7 5"/><g class="m-roll"><circle cx="15" cy="34" r="13" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><path d="M15 24v20M5 34h20" stroke="#0369a1" stroke-width="2.500"/></g><g class="m-roll"><circle cx="49" cy="34" r="13" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><path d="M49 24v20M39 34h20" stroke="#0369a1" stroke-width="2.500"/></g>`,
fac:()=>`<path d="M2 55h60" stroke="${N}" stroke-width="3"/><g class="m-go"><path d="M34 39h15v15H34z" fill="#d9a066" stroke="#7c4a1e" stroke-width="2"/><path d="M41.500 39v5" stroke="#7c4a1e" stroke-width="2.500"/></g><circle class="m-pulse" cx="14" cy="7" r="4" fill="#94a3b8"/><path d="M8 12h9v16H8z" fill="${N}"/><path d="M4 54V32l11-8v8l11-8v8l11-8v30z" fill="${B}"/><path d="M10 40h6v6h-6zM21 40h6v6h-6z" fill="#e0f2fe"/>`,
shop:()=>`<path d="M2 55h60" stroke="${N}" stroke-width="3"/><path d="M26 24h34v30H26z" fill="#fff" stroke="${N}" stroke-width="2.500"/><path d="M31 32h12v22H31z" fill="#cbd5e1"/><path d="M47 32h9v10h-9z" fill="#60a5fa"/><path d="M27 10h32l4 14H23z" fill="${O}"/><path d="M33 10h6.500l-1 14h-8zM46.500 10H53l2.500 14h-8z" fill="#fff"/><g class="m-come"><path d="M29 40h14v14H29z" fill="#d9a066" stroke="#7c4a1e" stroke-width="2"/><path d="M36 40v5" stroke="#7c4a1e" stroke-width="2.500"/></g>`,
irs:()=>`<rect x="9" y="7" width="46" height="52" rx="4" fill="#fff" stroke="${N}" stroke-width="3"/><rect x="23" y="3" width="18" height="9" rx="3" fill="${N}"/><svg x="11" y="14" width="42" height="26" viewBox="0 0 42 26"><g class="m-truck"><rect x="5" y="4" width="18" height="14" rx="2" fill="${B}"/><path d="M23 9h7l5 5v4H23z" fill="#60a5fa"/><circle cx="12" cy="20" r="3.500" fill="#1e293b"/><circle cx="29" cy="20" r="3.500" fill="#1e293b"/></g></svg><path d="M15 40h34" stroke="#cbd5e1" stroke-width="2.500"/><path class="m-draw" d="M22 50l6 5 13-11" stroke="${G}" stroke-width="4.500" fill="none"/>`,
exp:()=>`<g class="m-sail"><path d="M16 27h11v11H16z" fill="${O}"/><path d="M28 27h11v11H28z" fill="${G}"/><path d="M22 15h11v11H22z" fill="${Y}"/><path d="M42 20h9v18h-9z" fill="#fff" stroke="${N}" stroke-width="2"/><path d="M8 38h50l-6 14H16z" fill="${B}"/></g><path class="m-wave" d="M-12 56q4-5 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0" stroke="#38bdf8" stroke-width="4" fill="none"/>`,
lock:()=>`<path class="m-shut" d="M21 32V21a11 11 0 0 1 22 0v11" stroke="${N}" stroke-width="6" fill="none"/><rect x="13" y="30" width="38" height="27" rx="6" fill="${G}"/><path d="M24 43l6 6 11-12" stroke="#fff" stroke-width="5" fill="none"/>`,
hour:()=>`<g class="m-over"><path d="M18 11h28c0 12-10 14-10 21s10 9 10 21H18c0-12 10-14 10-21s-10-9-10-21z" fill="#fff" stroke="${R}" stroke-width="3.500"/><path d="M23 47c2-5 6-7 9-7s7 2 9 7v4H23zM26 20h12c-1 4-4 5-6 8-2-3-5-4-6-8z" fill="${Y}"/><path d="M14 10h36M14 54h36" stroke="${N}" stroke-width="5"/></g>`,
hist:()=>cal(G,tick(G,'M22 40l7 7 13-14')),
mon:()=>cal(B,`<path d="M18 34h6M29 34h6M40 34h6M18 44h6M29 44h6" stroke="#94a3b8" stroke-width="5"/><rect class="m-hop" x="17" y="30.500" width="8" height="7" rx="2" fill="${R}"/>`),
pdf:()=>`<rect x="12" y="7" width="34" height="46" rx="4" fill="#fff" stroke="${N}" stroke-width="3"/><path d="M12 11a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v7H12z" fill="${R}"/><path d="M19 27h20M19 34h20M19 41h12" stroke="#94a3b8" stroke-width="3"/><g class="m-look"><circle cx="40" cy="38" r="10" fill="#e0f2fe" fill-opacity=".75" stroke="${B}" stroke-width="4"/><path d="M47.500 45.500l9 10" stroke="${B}" stroke-width="6"/></g>`,
dl:()=>`<path class="m-fall" d="M32 6v28M20 24l12 13 12-13" fill="none" stroke="${B}" stroke-width="7"/><path d="M9 44v9a4 4 0 0 0 4 4h38a4 4 0 0 0 4-4v-9" fill="none" stroke="${N}" stroke-width="6"/>`,
call:()=>`<g class="m-shake"><path d="M17 9h10l5 13-6 4c3 6 6 9 12 12l4-6 13 5v10c0 4-3 6-6 6C28 53 11 36 11 15c0-3 2-6 6-6z" fill="${B}"/></g><path class="m-blink" d="M41 10c7 2 11 6 13 13M39 18c4 1 6 3 7 7" fill="none" stroke="${B}" stroke-width="4"/>`,
mail:()=>`<g class="m-send">${env}</g>`,
order:()=>`<g class="m-bounce"><path d="M10 22l22-11 22 11v23L32 56 10 45z" fill="#d9a066" stroke="#7c4a1e" stroke-width="3"/><path d="M10 22l22 11 22-11M32 33v23" fill="none" stroke="#7c4a1e" stroke-width="3"/></g>`,
paper:()=>`<rect x="13" y="17" width="38" height="41" rx="4" fill="#fff" stroke="${N}" stroke-width="3"/><path d="M20 27h24M20 35h16" stroke="#94a3b8" stroke-width="3"/><circle cx="38" cy="47" r="6" fill="none" stroke="${R}" stroke-width="2.500"/><g class="m-stamp"><path d="M33 20h10l2 14H31z" fill="#7c4a1e"/><circle cx="38" cy="14" r="7" fill="#a16207"/><rect x="28" y="33" width="20" height="6" rx="2" fill="${R}"/></g>`,
pay:()=>`<g class="m-flip"><circle cx="32" cy="32" r="23" fill="${Y}" stroke="#a16207" stroke-width="4"/><path d="M28 47V16M21 31l17-7M21 38l17-7M43 34c0 8-6 13-15 13" fill="none" stroke="#713f12" stroke-width="4"/></g>`,
fix:()=>`<g class="m-turn"><path d="M41 9a14 14 0 0 0-17 18L8 43a7 7 0 0 0 10 10l16-16a14 14 0 0 0 18-17l-8 8-8-2-2-8z" fill="${O}"/></g>`,
other:()=>`<g class="m-bounce"><path d="M32 8l7 15 16 2-12 11 3 17-14-8-14 8 3-17L9 25l16-2z" fill="${Y}" stroke="#a16207" stroke-width="3"/></g>`};
const css=`.mo{display:inline-block;flex:none;vertical-align:middle;overflow:hidden;stroke-linecap:round;stroke-linejoin:round}.mo [class^=m-]{transform-box:fill-box;transform-origin:center}
.mo .m-in{animation:mIn 2.800s cubic-bezier(.4,0,.3,1) infinite}@keyframes mIn{0%{transform:translateY(-34px);opacity:0}15%{opacity:1}55%,78%{transform:translateY(16px);opacity:1}100%{transform:translateY(38px);opacity:0}}
.mo .m-out{animation:mOut 2.800s cubic-bezier(.4,0,.3,1) infinite}@keyframes mOut{0%{transform:translateY(38px);opacity:0}18%,28%{transform:translateY(12px);opacity:1}78%{transform:translateY(-10px);opacity:1}100%{transform:translateY(-36px);opacity:0}}
.mo .m-truck{animation:mTruck 4s ease-out infinite}@keyframes mTruck{0%{transform:translateX(-58px)}28%,88%{transform:none}100%{transform:translateX(-58px)}}
.mo .m-drop{animation:mDrop 4s ease-in infinite}@keyframes mDrop{0%,32%{transform:translateY(-34px);opacity:0}38%{opacity:1}50%{transform:none}55%{transform:translateY(-4px)}60%,90%{transform:none;opacity:1}100%{opacity:0}}
.mo .m-level{transform-origin:bottom!important;transform:scaleY(.6);animation:mLevel 5s ease-in-out infinite}@keyframes mLevel{0%,100%{transform:scaleY(.35)}45%,55%{transform:scaleY(.92)}}
.mo .m-plus{animation:mPlus 5s infinite}@keyframes mPlus{0%,45%{opacity:1;transform:scale(1)}22%{transform:scale(1.200)}52%,96%{opacity:.18;transform:scale(.85)}}
.mo .m-minus{animation:mPlus 5s -2.500s infinite}
.mo .m-send{animation:mSend 3s ease-in-out infinite}@keyframes mSend{0%{transform:translateX(-46px);opacity:0}25%,65%{transform:none;opacity:1}72%{transform:translateX(-4px)}100%{transform:translateX(56px);opacity:0}}
.mo .m-ring{transform-origin:50% 0!important;animation:mRing 2s ease-in-out infinite}@keyframes mRing{0%,50%,100%{transform:none}6%,22%,38%{transform:rotate(16deg)}14%,30%,46%{transform:rotate(-16deg)}}
.mo .m-pulse{animation:mPulse 1s ease-in-out infinite}@keyframes mPulse{50%{transform:scale(.55);opacity:.6}}
.mo .m-draw{stroke-dasharray:100 200;animation:mDraw 3s ease-out infinite}@keyframes mDraw{0%{stroke-dashoffset:101}28%,92%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
.mo .m-spin{transform-origin:50% 100%!important;animation:mSpin 4s linear infinite}@keyframes mSpin{to{transform:rotate(360deg)}}
.mo .m-roll{animation:mSpin 3s linear infinite}.mo .m-film{animation:mFilm 1s linear infinite}@keyframes mFilm{to{stroke-dashoffset:-12}}
.mo .m-shake{animation:mShake 1.800s ease-in-out infinite}@keyframes mShake{0%,45%,100%{transform:none}5%,15%,25%,35%{transform:rotate(-9deg)}10%,20%,30%,40%{transform:rotate(9deg)}}
.mo .m-blink{animation:mBlink 1.200s ease-in-out infinite}@keyframes mBlink{50%{opacity:.15}}
.mo .m-hop{animation:mHop 4s steps(1) infinite}@keyframes mHop{0%{transform:none}20%{transform:translateX(11px)}40%{transform:translateX(22px)}60%{transform:translateY(10px)}80%{transform:translate(11px,10px)}}
.mo .m-look{animation:mLook 3s ease-in-out infinite}@keyframes mLook{0%,100%{transform:translate(-12px,-10px)}50%{transform:none}}
.mo .m-fall{animation:mFall 1.600s ease-in infinite}@keyframes mFall{0%{transform:translateY(-16px);opacity:0}35%{opacity:1}75%,85%{transform:translateY(8px);opacity:1}100%{transform:translateY(12px);opacity:0}}
.mo .m-bounce{animation:mBounce 2s ease-in-out infinite}@keyframes mBounce{0%,60%,100%{transform:none}20%{transform:translateY(-6px)}40%{transform:none}50%{transform:translateY(-3px)}}
.mo .m-stamp{animation:mStamp 2.400s ease-in infinite}@keyframes mStamp{0%,20%,85%,100%{transform:translateY(-12px)}40%,60%{transform:translateY(5px)}}
.mo .m-flip{animation:mFlip 3s ease-in-out infinite}@keyframes mFlip{0%,40%{transform:none}70%{transform:scaleX(.08)}100%{transform:none}}
.mo .m-turn{animation:mTurn 2s ease-in-out infinite}@keyframes mTurn{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(24deg)}}
.mo .m-sail{animation:mSail 5s ease-in-out infinite}@keyframes mSail{0%{transform:translateX(-60px)}30%,62%{transform:none}46%{transform:translateY(-2px) rotate(-2deg)}100%{transform:translateX(64px)}}
.mo .m-wave{animation:mWave 1.600s linear infinite}@keyframes mWave{to{transform:translateX(16px)}}
.mo .m-go{animation:mGo 3.500s ease-in-out infinite}@keyframes mGo{0%{transform:translateX(-18px)}40%,70%{transform:translateX(9px)}100%{transform:translateX(34px)}}
.mo .m-come{animation:mCome 3.500s ease-in-out infinite}@keyframes mCome{0%{transform:translateX(-46px);opacity:1}35%,50%{transform:translateX(-20px);opacity:1}80%{transform:none;opacity:1}100%{transform:none;opacity:0}}
.mo .m-scan{animation:mScan 2.600s ease-in-out infinite}@keyframes mScan{0%,100%{transform:none}50%{transform:translateY(36px)}}
.mo .m-shut{animation:mShut 3s ease-in-out infinite}@keyframes mShut{0%,12%{transform:translateY(-9px)}35%,100%{transform:none}}
.mo .m-over{animation:mOver 3s ease-in-out infinite}@keyframes mOver{0%,55%{transform:none}80%,100%{transform:rotate(180deg)}}
@media(prefers-reduced-motion:reduce){.mo *{animation:none!important}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
window.MOT=(k,s)=>Object.prototype.hasOwnProperty.call(P,k)?`<svg class="mo" viewBox="0 0 64 64" width="${+s||40}" height="${+s||40}" fill="none" aria-hidden="true">${P[k]()}</svg>`:'';
window.MOT.v=V;
})();
