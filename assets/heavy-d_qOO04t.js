import{e as r,bj as F}from"./index-BDsZxEUd.js";import{b as H}from"./hidup-Bh_vLkGw.js";const O="/",w=t=>Math.round(t*100)/100,M=(t,a)=>`tema/aset/${t}/unik/${a}.webp`,_=(t,a)=>`url("${O}${M(t,a)}")`,j=(t,a)=>H(M(t,a)),A={w:360,h:720};function at(t,a,e=0){const[i,s]=t[a],n=A.h+e*2,o=Math.max(w(n*i/s),A.w+e*2);return{x:w((A.w-o)/2),y:-e,w:o,h:w(Math.max(n,o*s/i))}}function et(t,a,e){return Object.entries(e).map(([i,[s,n]])=>`${t} .${j(a,i)}{background-image:${_(a,i)};background-size:100% 100%;background-repeat:no-repeat;aspect-ratio:${s}/${n}}`).join(`
`)}const C=(t,a,e)=>r("i",{class:`ek-penuh ${e} ${j(t,a)}`,"aria-hidden":"true"});function nt(t,a){return`${t}{position:absolute;display:block;left:${a.x}px;top:${a.y}px;width:${a.w}px;height:${a.h}px;aspect-ratio:auto!important;background-size:100% 100%!important}`}function it(t,a,e,i,s=!1){t.classList.add(`${a}-hero`,"ek-hero"),s&&t.setAttribute("data-tu-ritual","");const n=t.querySelector(":scope > .sd-hero-foto"),o=!!n&&!n.querySelector(".tu-foto-kosong"),k=r("div",{class:`${a}-h-teks ek-h-teks`,[`data-${a}-teks`]:""});for(const l of[...t.children])if(!(l===n||l.classList.contains("sd-lk")||l.classList.contains("sd-ptk"))){if(!n&&l.querySelector(":scope > .sd-mk")){l.remove();continue}k.append(l)}const d=n&&o?r("div",{class:`${a}-foto ek-foto`,[`data-${a}-foto`]:""},n):r("div",{class:`${a}-foto ek-foto ek-foto--kosong`,"aria-hidden":"true"});n&&!o&&n.remove();const m=r("div",{class:"ek-panggung"},...i,r("div",{class:`${a}-h-dunia ek-h-dunia`,[`data-${a}-dunia`]:""},...e(k,d)));t.prepend(r("div",{class:"ek-klip"},m),r("i",{class:"ek-ruang","aria-hidden":"true"}))}function st(t,a,e=!1){return`
${t} .ek-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${a}}
${t} .ek-hero>.ek-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${t} .ek-hero>.ek-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${t} .ek-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${t} .ek-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:2}
${t} .ek-foto{position:absolute;inset:0;overflow:hidden}
${t} .ek-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;opacity:1!important;transform:none!important;transition:none!important}
${t} .ek-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${t} .ek-foto .sd-fr>img,${t} .ek-foto .sd-fr>svg{object-position:50% 30%}
${t} .ek-tunggu{opacity:0}
${t} .ek-h-teks{position:absolute;z-index:6;display:flex;flex-direction:column;align-items:center;text-align:center}
${t} .ek-h-teks .sd-lebar{max-width:100%}
${t} .ek-h-teks .sd-nm span{font-size:inherit}
${t} .ek-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${t} .ek-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0}
${t} .sd-lk,${t} .sd-ptk{display:none}
${t} .fu-cv{background:transparent!important}
${t} .ek-l{position:absolute!important;left:0;top:0;width:360px;height:720px;margin:0!important;pointer-events:none}
${t} .ek-l,${t} .ek-h-latar,${t} .ek-h-dunia>*{will-change:auto}
${e?`${t} .sd-m1 .ek-l,${t} .sd-m1 .ek-h-latar`:`${t}.sd-m1 .ek-l,${t}.sd-m1 .ek-h-latar`}{will-change:transform}
@media (prefers-reduced-motion:reduce){${t} .ek-l,${t} .ek-teks,${t} .ek-kaki,${t} .ek-h-latar,${t} .ek-h-dunia,${t} .ek-h-dunia *{animation:none!important}${t} .ek-tunggu{opacity:1}}`}const I={lengkung:"cubic-bezier(.42,.02,.36,1)"},g={b1:{lama:.9},b2:{mulai:.85,lama:2.05},b3:{mulai:2.75}},ot=3900,rt={foto:.62,teks:.7},G="cubic-bezier(.3,.05,.25,1)",D=(t=g.b1.lama,a=0)=>`${t}s ${G} ${a}s both`,E=(t=g.b2.lama,a=g.b2.mulai)=>`${t}s ${I.lengkung} ${a}s both`,kt=(t,a)=>Object.prototype.hasOwnProperty.call(t,a),h=t=>Object.entries(t).map(([a,e])=>`${a}:${typeof e=="number"&&!a.startsWith("--")&&a!=="opacity"&&a!=="z-index"?`${e}px`:e}`).join(";");function R(t,a,...e){return r("div",{class:`ek-l ${t}`,"data-lapis":a},r("div",{class:"ek-r"},r("div",{class:"ek-hd"},...e)))}function lt(t,a){return r("div",{class:`ek-kode ek-kabut ${t}`,"aria-hidden":"true"},...a.map(e=>r("i",{class:"ek-hd ek-geser",style:h({left:e.x,top:e.y,width:e.w,height:e.h,background:`radial-gradient(closest-side,${e.c},transparent)`,"animation-duration":`${e.l}s`,"animation-delay":`${e.d??0}s`,...e.gx<0?{"animation-direction":"alternate-reverse"}:{}})})))}function dt(t,a){return r("div",{class:`ek-kode ek-sinar ${t}`,"aria-hidden":"true"},...a.map(e=>r("i",{class:"ek-hd ek-denyut",style:h({left:e.x,top:e.y,width:e.w,height:e.h,background:`linear-gradient(90deg,transparent,${e.c} 45%,${e.c} 55%,transparent)`,transform:`rotate(${e.r}deg)`,"transform-origin":"50% 0","animation-duration":`${e.l}s`,"animation-delay":`${e.d??0}s`})})))}const N=3,L=(t,a=N)=>{const e=[];for(let i=0;i<t.length;i+=a)e.push(t.slice(i,i+a));return e};function pt(t,a,e,i,s=N){return r("div",{class:`ek-kode ek-titik ek-titik-${a} ${t}`,"aria-hidden":"true"},...L(i,s).map(n=>{const[o,k,d,m,l,u,f]=n[0],p=n.slice(1).map(([c,b,y])=>`${c-o}px ${b-k}px ${x(y/2)}px ${x((y-d)/2)}px ${e}`);return r("i",{class:`ek-hd ek-${a} ${J(a,u,f)}`,style:h({left:o,top:k,width:d,height:d,background:`radial-gradient(circle,${e} 0,${e} 30%,transparent 70%)`,...p.length?{"box-shadow":p.join(",")}:{},"animation-duration":`${m}s`,"animation-delay":`${l}s`})})}))}function mt(t,a,e){return r("div",{class:`ek-kode ek-kelopak ${t}`,"aria-hidden":"true"},...L(e,2).map((i,s)=>{const[n,o,k,d,m,l,u]=i[0],f=i.slice(1).map(([p,c])=>`${p-n}px ${c-o}px 0 0 ${a[1]}`);return r("i",{class:`ek-hd ek-jatuh ek-jt-${u>300?"b":"k"}-${l<0?"ki":"ka"}-${s%2?"p":"n"}`,style:h({left:n,top:o,width:k,height:Math.round(k*.62),background:`radial-gradient(ellipse at 35% 40%,${a[0]},${a[1]} 70%)`,...f.length?{"box-shadow":f.join(",")}:{},"animation-duration":`${d}s`,"animation-delay":`${m}s`})})}))}const S="M0 6 Q5 0 10 6 Q15 0 20 6 Q15 3 10 8 Q5 3 0 6Z",P="M10 5 C6 -1 0 0 1 5 C0 9 6 10 10 6 C14 10 20 9 19 5 C20 0 14 -1 10 5Z";function z(t,a,e){const i=[];for(const s of[1,-1]){const n=t.filter(p=>p[5]===s);if(!n.length)continue;const[,,,o,k]=n[0],d=Math.min(...n.map(([p,c])=>Math.min(p,c))),m=Math.max(...n.map(p=>p[2])),l=document.createElementNS("http://www.w3.org/2000/svg","svg"),u=m+(n.length-1)*16,f=Math.max(...n.map(([p,c,b])=>Math.min(p,c)-d+b/2))+2;l.setAttribute("viewBox",`0 0 ${u} ${f}`),l.setAttribute("class",`ek-hd ${e==="kupu"?"ek-kepak-kupu":"ek-kepak"}`),l.setAttribute("style",`width:${u}px;height:${f}px;animation-duration:${e==="kupu"?".26":(.38+m/120).toFixed(2)}s`),n.forEach(([p,c,b],y)=>{const v=document.createElementNS("http://www.w3.org/2000/svg","path");v.setAttribute("d",e==="kupu"?P:S),v.setAttribute("fill",a),v.setAttribute("transform",`translate(${(s===1?n.length-1-y:y)*16} ${Math.min(p,c)-d}) scale(${x(b/20)})`),l.append(v)}),i.push(r("i",{class:`ek-hd ek-lintas ek-lintas-${s===1?"ka":"ki"}`,style:h({left:0,top:d,"animation-duration":`${o}s`,"animation-delay":`${k}s`})},r("b",{class:`ek-hd ek-ombak${e==="kupu"?" ek-ombak-kupu":""}`,style:`animation-duration:${(o/(e==="kupu"?4:3)).toFixed(1)}s`},l)))}return i}function ut(t,a,e){return r("div",{class:`ek-kode ek-burung ${t}`,"aria-hidden":"true"},...z(e,a,"burung"))}function ct(t,a,e){return r("div",{class:`ek-kode ek-kupu ${t}`,"aria-hidden":"true"},...z(e,a,"kupu"))}function $t(t,a){return r("div",{class:`ek-kode ek-marawa ${t}`,"aria-hidden":"true"},...a.map(([e,i,s,n],o)=>r("i",{class:"ek-tiang",style:h({left:e,top:i,height:s})},...[0,1,2].map(k=>r("b",{class:"ek-hd ek-kibar",style:h({left:3+k*Math.round(n*.3),top:4,width:Math.round(n*.27),height:Math.round(n*(4-k*.35)),background:["#1F1612","#B3261E","#E2A72E"][k],"clip-path":"polygon(0 0,100% 0,100% 88%,50% 100%,0 88%)","animation-delay":`${-(o*.7+k*.12).toFixed(2)}s`})})))))}function ht(t,a,e,i="burung"){return r("div",{class:`ek-kode ek-kawanan ${t}`,"aria-hidden":"true"},...e.map(([s,n,o,k,d],m)=>{const l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("viewBox","0 0 20 10"),l.setAttribute("class",`ek-hd ${i==="kupu"?"ek-kepak-kupu":"ek-kepak"}`),l.setAttribute("style",`width:${o}px;height:${o/2}px;animation-delay:${(-m*.13).toFixed(2)}s`);const u=document.createElementNS("http://www.w3.org/2000/svg","path");return u.setAttribute("d",i==="kupu"?P:S),u.setAttribute("fill",a),l.append(u),r("i",{class:`ek-kw ek-kw-${k<0?"ki":"ka"}`,style:h({left:s,top:n,"animation-delay":`${(m*.06).toFixed(2)}s`})},l)}))}const x=t=>Math.round(t*10)/10,K=[.4,.5,.6,.7,.8,.9,1,1.2,1.3,1.4,1.5,1.6,1.8,6,9,12],B=[1.012,1.015,1.02],$=t=>String(t).replace(".","_"),U=(t,a)=>t.reduce((e,i)=>Math.abs(i-a)<Math.abs(e-a)?i:e),T=t=>`ek-ay-${$(U(K,t))}`,X=t=>`ek-np-${$(U(B,t))}`,Q={"k-ki":[-12,-22],"k-ka":[12,-22],"s-ki":[-14,-70],"s-ka":[14,-70],"b-ki":[-28,-160],"b-ka":[28,-160]},V={ki:[-12,-24],ka:[14,-28]};function J(t,a,e){return t==="naik"?`ek-v-${Math.abs(e)<40?"k":Math.abs(e)<100?"s":"b"}-${a<0?"ki":"ka"}`:t==="layang"?`ek-v-${a<0?"ki":"ka"}`:""}function Y(t,a){const e=t?[t]:[],i=a.replace(/--ay:\s*([\d.]+)deg;?/,(s,n)=>(e.push(T(Number(n))),"")).replace(/--np:\s*([\d.]+);?/,(s,n)=>(e.push(X(Number(n))),""));return{kelas:e.join(" "),gaya:i}}function ft(t){const a=`${t} .sd-m1`;return`
${t} .ek-kode{position:absolute;left:0;top:0;width:360px;height:720px;pointer-events:none}
/* wadah lapis = batas hitung tata letak + gaya (divisi 139 putaran 3, rem bingkai patah); lapis halaman pertama yang
   diskala kamera dikunci rasternya HANYA selama bukaan (tanpa raster ulang di tengah skala) */
${a} .ek-h-latar,${a} .ek-px>*,${a} .ek-lh{will-change:transform}
${t} .ek-kode,${t} .ek-l,${t} .ek-px,${t} .ek-lh,${t} .tu-isi>.bd-s>.ek-tepi{contain:layout style}
${t} .ek-kode>i,${t} .ek-kode>i>svg{position:absolute;display:block}
${t} .ek-r,${t} .ek-hd{position:absolute;inset:0;transform-origin:inherit}
${t} .ek-kode .ek-hd,${t} .ek-kode>i{inset:auto}
${t} .ek-geser{border-radius:50%;animation:ek-geser 24s ease-in-out infinite alternate}
${t} .ek-denyut{animation:ek-denyut 9s ease-in-out infinite alternate;opacity:.5}
${t} .ek-naik{border-radius:50%;opacity:0;animation:ek-naik-b-ka 14s linear infinite}
${t} .ek-layang{border-radius:50%;opacity:.6;animation:ek-layang-ka 9s ease-in-out infinite alternate}
${t} .ek-kelip{border-radius:50%;opacity:.5;animation:ek-kelip 4s ease-in-out infinite alternate}
${t} .ek-jatuh{border-radius:50%;opacity:0;animation:ek-jt-b-ka-p 12s linear infinite}
${t} .ek-lintas{animation:ek-lintas-ka 15s linear infinite;transform:translate3d(-60px,0,0)}
${t} .ek-kepak{transform-origin:50% 60%;animation:ek-kepak .5s ease-in-out infinite}
${t} .ek-kepak-kupu{transform-origin:50% 50%;animation:ek-kepak-kupu .26s ease-in-out infinite}
${t} .ek-ayun{animation:ek-ay-1 7s ease-in-out infinite alternate}
${t} .ek-napas{animation:ek-np-1_015 10s ease-in-out infinite alternate}
${t} .ek-tiang{position:absolute;display:block;width:2px;background:#3B2618}
${t} .ek-tiang>b{position:absolute;display:block;transform-origin:50% 0;animation:ek-kibar 2.4s ease-in-out infinite}
${t} .ek-tiang::before{content:"";position:absolute;left:0;top:2px;width:calc(100% + 26px);height:2px;background:#3B2618}
${t} .ek-kw{position:absolute;display:block;opacity:0}
${t} .ek-kw>svg{position:absolute;display:block}
/* SEMUA keyframe bernilai TETAP (tanpa var()): keyframe ber-variabel membuat peramban menghitung gaya tiap bingkai di
   utas utama (ukur CPU 4x divisi 139 putaran 1: gaya 1,5 dtk, 17 bingkai patah). Variasi = kelas varian. */
@keyframes ek-geser{from{transform:translate3d(-9%,0,0)}to{transform:translate3d(9%,0,0)}}
@keyframes ek-denyut{from{opacity:.25}to{opacity:.85}}
${Object.entries(Q).map(([e,[i,s]])=>`@keyframes ek-naik-${e}{0%{transform:translate3d(0,0,0);opacity:0}15%{opacity:.95}80%{opacity:.8}100%{transform:translate3d(${i}px,${s}px,0);opacity:0}}${t} .ek-naik.ek-v-${e}{animation-name:ek-naik-${e}}`).join(`
`)}
${Object.entries(V).map(([e,[i,s]])=>`@keyframes ek-layang-${e}{0%{transform:translate3d(0,0,0);opacity:.2}30%{opacity:1}55%{transform:translate3d(${x(-i*.6)}px,${x(s*.5)}px,0);opacity:.45}100%{transform:translate3d(${i}px,${s}px,0);opacity:.95}}${t} .ek-layang.ek-v-${e}{animation-name:ek-layang-${e}}`).join(`
`)}
@keyframes ek-kelip{0%{opacity:.15;transform:scale(.7)}100%{opacity:.95;transform:scale(1.1)}}
${["b","k"].flatMap(e=>["ki","ka"].flatMap(i=>["p","n"].map(s=>`@keyframes ek-jt-${e}-${i}-${s}{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}8%{opacity:.95}88%{opacity:.85}100%{transform:translate3d(${i==="ki"?-40:40}px,${e==="b"?660:135}px,0) rotate(${s==="p"?300:-260}deg);opacity:0}}${t} .ek-jt-${e}-${i}-${s}{animation-name:ek-jt-${e}-${i}-${s}}`))).join(`
`)}
@keyframes ek-lintas-ka{from{transform:translate3d(-40px,0,0)}to{transform:translate3d(400px,0,0)}}
@keyframes ek-lintas-ki{from{transform:translate3d(400px,0,0)}to{transform:translate3d(-40px,0,0)}}
${t} .ek-lintas-ki{animation-name:ek-lintas-ki}
@keyframes ek-ombak{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-18px,0)}}
@keyframes ek-ombak-kupu{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-46px,0)}}
${t} .ek-kode .ek-ombak{position:absolute;display:block;left:0;top:0;animation:ek-ombak 5s ease-in-out infinite alternate}
${t} .ek-kode .ek-ombak-kupu{animation-name:ek-ombak-kupu}
@keyframes ek-kepak{50%{transform:scaleY(.3)}}
@keyframes ek-kepak-kupu{50%{transform:scaleX(.25)}}
${K.map(e=>`@keyframes ek-ay-${$(e)}{from{transform:rotate(-${e}deg)}to{transform:rotate(${e}deg)}}${t} .ek-ay-${$(e)}{animation-name:ek-ay-${$(e)}}`).join(`
`)}
${B.map(e=>`@keyframes ek-np-${$(e)}{from{transform:scale(1)}to{transform:scale(${e})}}${t} .ek-np-${$(e)}{animation-name:ek-np-${$(e)}}`).join(`
`)}
@keyframes ek-kibar{0%{transform:skewX(0) scaleY(1)}35%{transform:skewX(9deg) scaleY(.96)}70%{transform:skewX(-6deg) scaleY(.99)}100%{transform:skewX(0) scaleY(1)}}
@keyframes ek-susul{from{opacity:0;transform:translate3d(0,-60px,0)}}
${["ki","ka"].map(e=>`@keyframes ek-lepas-${e}{0%{opacity:0;transform:translate3d(0,0,0) scale(.6)}15%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translate3d(${e==="ki"?-200:200}px,-290px,0) scale(1.3)}}`).join(`
`)}
${a} .ek-kw{animation-name:ek-lepas-ka;animation-duration:1.5s;animation-timing-function:cubic-bezier(.3,.1,.5,1);animation-fill-mode:both}
${a} .ek-kw-ki{animation-name:ek-lepas-ki}
/* hemat: gerak hidup halaman pertama DIAM selama sampul tertutup (tak terlihat) dan gerak hidup badan diam sampai
   bagiannya pernah terlihat; ukur CPU 4x divisi 139: 95 animasi berjalan di tengah bukaan = gaya + lukis tiap bingkai */
${t} .tu-isi>.bd-s:not(.ek-masuk) .ek-hd,${t} .tu-isi>.bd-s:not(.ek-masuk) .ek-tiang>b{animation-play-state:paused!important}
/* SELAMA BUKAAN (3,9 dtk) gerak hidup DIJEDA, kamera + babak yang bergerak; sesudahnya hidup lagi. Ukur CPU 4x divisi
   139 berselang lama-lawan-baru (3 pasang): tanpa jeda, gaya 1,2-1,4 dtk + lukis 1,0-1,7 dtk per bukaan (lama 0,25 + 0,3),
   bingkai patah 3-10; mematikan gerak hidup saja memangkas separuhnya. Kawanan yang terbang lepas tetap mengepak. */
${a} .ek-hd,${a} .ek-tiang>b{animation-play-state:paused!important}${a} .ek-kawanan .ek-hd{animation-play-state:running!important}
/* jeda: tab tersembunyi / bagian di luar layar (hemat baterai HP) */
${t}[data-ek-jeda] .ek-hd,${t} .ek-luar .ek-hd,${t}[data-ek-jeda] .ek-tiang>b,${t} .ek-luar .ek-tiang>b{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){${t} .ek-hd,${t} .ek-tiang>b,${t} .ek-kw{animation:none!important}${t} .ek-lintas,${t} .ek-kw{display:none}${t} .ek-naik,${t} .ek-jatuh{opacity:.6}}`}function gt(t){return`
${t} .ek-px{position:absolute;left:0;top:0;width:360px;height:720px;pointer-events:none}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline: view()){
${t} .ek-hero:not(.sd-m1) .ek-px{animation:ek-pxv-80 linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
${Z.map(a=>`@keyframes ek-pxv-${a<0?`m${-a}`:a}{to{transform:translate3d(0,${a}px,0)}}${t} .ek-hero:not(.sd-m1) .ek-pxv-${a<0?`m${-a}`:a}{animation-name:ek-pxv-${a<0?`m${-a}`:a}}`).join(`
`)}
}}
@media (prefers-reduced-motion:reduce){${t} .ek-px{animation:none!important}}`}const bt=(t,a,...e)=>r("div",{class:`ek-px ek-pxv-${a<0?`m${-a}`:a} ${t}`},...e),Z=[150,80,-60,-70];function yt(t,a){const e=()=>{document.hidden?t.setAttribute("data-ek-jeda",""):t.removeAttribute("data-ek-jeda")};document.addEventListener("visibilitychange",e);let i=null;if(typeof IntersectionObserver=="function"){i=new IntersectionObserver(n=>{for(const o of n)o.target.classList.toggle("ek-luar",!o.isIntersecting),o.isIntersecting&&o.target.classList.add("ek-masuk")},{root:F(a.opsi).akarPengamat,rootMargin:"120px 0px"}),t.setAttribute("data-ek-gerak","");for(const n of t.querySelectorAll(".ek-hero, .tu-isi>[data-bagian]"))i.observe(n)}const s=n=>{if(!/-(?:buka|datang|jalan|r1)-?/.test(n.animationName))return;const o=n.target;o?.style&&(o.style.willChange="auto")};t.addEventListener("animationend",s),a.padaBersih(()=>{t.removeEventListener("animationend",s),document.removeEventListener("visibilitychange",e),i?.disconnect(),t.removeAttribute("data-ek-gerak")})}function xt(t,a,e,i="",s=""){const n=Y(i,s);return r("div",{class:`ek-lh ${e}`,"aria-hidden":"true"},r("div",{class:`ek-hd ${n.kelas}`,style:n.gaya},r("i",{class:`ek-isi ${j(t,a)}`})))}function vt(t,a,e,i,s="",n=""){const o=R(`${t}-l ${t}-l-${e}`,e,C(a,i,`${t}-g ${t}-g-${e}`)),k=o.querySelector(".ek-hd");if(k&&s){const d=Y(s,n);k.classList.add(...d.kelas.split(" ")),d.gaya&&k.setAttribute("style",d.gaya)}return o}function wt(t,a,e,i){const s=`${t} .sd-m1`;return e.map(n=>{const o=n.r1?`@keyframes ${a}-r1-${n.n}{to{transform:${n.r1}}}${s} .${a}-l-${n.n}>.ek-r{animation:${a}-r1-${n.n} ${D()};transform-origin:${n.r1Asal??n.asal}}`:"",k=i?`${n.lama??g.b2.lama}s ${i} ${n.tunda??g.b2.mulai}s both`:E(n.lama,n.tunda);return`${t} .${a}-l-${n.n}{z-index:${n.z};transform-origin:${n.asal}}@keyframes ${a}-buka-${n.n}{to{transform:${n.ke}}}${s} .${a}-l-${n.n}{animation:${a}-buka-${n.n} ${k}}${o}`}).join(`
`)}function At(t,a,e,i=E()){const s=`${t} .sd-m1`;return e.map(([n,o,k])=>`${t} .${a}-hl-${n}{transform:${typeof o=="number"?`scale(${o})`:o};transform-origin:${k}}${t}:has(.tu-sampul) .ek-hero:not(.sd-m1) .${a}-hl-${n}{transform:none}@keyframes ${a}-datang-${n}{from{transform:none}}${s} .${a}-hl-${n}{animation:${a}-datang-${n} ${i}}`).join(`
`)}const W={lama:.62,lamaNama:.6,selang:.06,tundaNama:.05};function jt(t){const a=`${t} .sd-m1`,e=g.b3.mulai,i=W;return`
@keyframes ek-kata{from{opacity:0;transform:translate3d(0,24px,0)}30%{opacity:1}}
${a} .ek-h-teks>*{animation:ek-kata ${i.lama}s cubic-bezier(.22,.61,.36,1) ${e}s both}
${[1,2,3,4,5].map(s=>`${a} .ek-h-teks>*:nth-child(${s}){animation-delay:${(e+(s-1)*i.selang).toFixed(2)}s}`).join("")}
${a} .ek-h-teks .sd-nm>*{animation:ek-kata ${i.lamaNama}s cubic-bezier(.22,.61,.36,1) both}
${[1,2,3,4,5].map(s=>`${a} .ek-h-teks .sd-nm>*:nth-child(${s}){animation-delay:${(e+i.tundaNama+(s-1)*i.selang).toFixed(2)}s}`).join("")}
${t} .ek-lh{position:absolute;pointer-events:none}
${t} .ek-lh>.ek-hd{position:absolute;inset:0}
${t} .ek-isi{position:absolute;inset:0;display:block;width:100%;height:100%;aspect-ratio:auto!important;background-size:100% 100%!important}
@media (prefers-reduced-motion:reduce){${t} .ek-h-teks>*,${t} .ek-h-teks .sd-nm>*{animation:none!important}}`}function Mt(t,a,e){return e.classList.add(`${t}-hl-${a}`),e.setAttribute("data-lapis",a),e}export{wt as A,g as B,D as C,ot as D,At as E,_ as F,vt as G,rt as P,w as R,mt as a,ht as b,ft as c,Y as d,bt as e,at as f,it as g,ut as h,et as i,st as j,ct as k,R as l,gt as m,jt as n,T as o,yt as p,j as q,kt as r,dt as s,pt as t,Mt as u,lt as v,C as w,$t as x,xt as y,nt as z};
