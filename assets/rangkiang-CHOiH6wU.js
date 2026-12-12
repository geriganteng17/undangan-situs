import{b as fa}from"./mesin-Zdxs3-2w.js";import{e as d,aU as wa}from"./index-CBs_ZQOc.js";import{m as ra,P as ya,E as ja,F as Aa}from"./warna-D9pcXUEU.js";import{b as va,a as za,u as Ra,k as Na,d as Ga}from"./kamera-satu-BffufsTY.js";import{p as Ia,c as _a}from"./intro-lapis-a4hkok4f.js";import{b as Ka,p as Ea,c as Sa,g as ua}from"./hidup-ABQHki1U.js";import{l as ga,R as g,p as Ta,t as F}from"./bersama-CXutVqKC.js";import{a as La,c as Ba,G as Da}from"./panggung-gulir-BJ2nCYoB.js";import{p as Ua}from"./muat-malas-fxtUI0P1.js";import{d as Ma,t as Pa,p as Oa}from"./badan-Cu7gIF5m.js";import"./galeri-ragam-D2HFg1s0.js";import"./lukis-EcZF4QUF.js";import"./benda-DTz2zRMM.js";import"./pustaka-teks-CkTAgfbt.js";const R={"awan-a":[150,30],"awan-b":[124,22],"awan-c":[92,26],"b-bingkai":[220,304],"b-jendela":[180,220],"b-pemisah":[420,84],"capung-a":[32,24],"capung-b":[32,24],"capung-c":[32,24],carano:[46,54],"h-latar":[520,820],"h-pelaminan":[204,300],"h-rumah":[500,450],jamba:[64,48],"jumbai-a":[14,36],"jumbai-b":[14,36],"jumbai-c":[14,36],juntai:[40,230],"kerbau-a":[78,46],"kerbau-b":[78,46],"kerbau-c":[78,40],kincir:[84,92],langik:[380,64],"layang-a":[50,120],"layang-b":[64,104],"layang-c":[30,70],"marawa-a":[46,330],"marawa-b":[44,290],"marawa-c":[40,230],motif:[48,48],"padi-a":[100,116],"padi-b":[84,100],"padi-c":[62,74],"pita-dekat":[886,214],"pita-jauh":[802,110],"pohon-a":[46,176],"pohon-b":[72,196],"pohon-c":[96,108],"rangkiang-a":[76,129],"rangkiang-b":[108,160],"rangkiang-c":[56,83],"rangkiang-d":[84,133],sudut:[60,60],tabir:[78,720],tanda:[20,20],tirai:[34,900],"walet-a":[36,20],"walet-b":[36,20],"walet-c":[36,20]},H={"h-pelaminan":{x:36,y:76,w:132,h:188,poli:[[0,35.1],[1.7,26],[6.7,17.6],[14.6,10.3],[25,4.7],[37.1,1.2],[50,0],[62.9,1.2],[75,4.7],[85.4,10.3],[93.3,17.6],[98.3,26],[100,35.1],[100,100],[0,100]]},"b-bingkai":{x:40,y:82,w:140,h:192,poli:[[0,36.5],[1.7,27],[6.7,18.2],[14.6,10.7],[25,4.9],[37.1,1.2],[50,0],[62.9,1.2],[75,4.9],[85.4,10.7],[93.3,18.2],[98.3,27],[100,36.5],[100,100],[0,100]]},"b-jendela":{x:42,y:40,w:96,h:150,poli:[[0,32],[1.7,23.7],[6.7,16],[14.6,9.4],[25,4.3],[37.1,1.1],[50,0],[62.9,1.1],[75,4.3],[85.4,9.4],[93.3,16],[98.3,23.7],[100,32],[100,100],[0,100]]}},Fa="/",B=a=>`tema/aset/rangkiang/unik/${a}.svg`,N=a=>`url("${Fa}${B(a)}")`,$=a=>Ka(B(a)),S=(a,n)=>g(n*R[a][1]/R[a][0]);function Ca(a){return Object.entries(R).map(([n,[t,i]])=>`${a} .${$(n)}{background-image:${N(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const o=(a,n,t,i,e={})=>({g:B(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),Ha=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Wa=a=>S(Ha(a),a.w),p={gelap:"#3A1218",marun:"#8E2B2C",emas:"#D9A23F",emasTerang:"#EBC274",krem:"#F4E6C8",kremRedup:"#E2CFA8",hitam:"#22090D"},Ya=380,E={tunda:.34,lama:2.86,lengkung:"cubic-bezier(.3,.1,.62,.95)"},I=[{nama:"jauh",laju:1.1},{nama:"rangkiang",laju:1.2},{nama:"dekat",laju:1.32}],v=a=>Math.round(Ya*a),G={latar:.2,rumah:1,dunia:1.2},_=(a,n,t,i,e,s={})=>o(a,n,t,i,{masuk:"mendarat",o:"50% 0%",a:1.6,l:5.8,k:"rs-tali",v:`--t:${e}px`,...s}),K={udara:[o("awan-a",-14,298,150,{masuk:"sibak-ki"}),o("awan-b",220,284,124,{masuk:"sibak-ka"}),o("awan-c",118,322,92,{masuk:"sibak-ki"}),o("layang-a",262,224,40,{masuk:"mekar",o:"50% 0%",a:3,l:4.8}),o("layang-b",66,230,46,{masuk:"mekar",o:"50% 0%",a:2.6,l:5.6,d:-1.4}),o("layang-c",196,238,20,{masuk:"mekar",o:"50% 0%",a:3,l:4.2,d:-2}),o("walet-a",140,256,30,{masuk:"sibak-ka",o:"50% 50%",a:1.2,l:4.4}),o("walet-b",300,342,26,{masuk:"sibak-ka",o:"50% 50%",a:1.2,l:5,d:-1}),o("walet-c",34,336,28,{masuk:"sibak-ki",o:"50% 50%",a:1.2,l:4.8,d:-2,cermin:!0})],jauh:[],rangkiang:[o("pohon-b",248,340,52,{o:"50% 100%",a:.5,l:7.6}),o("pohon-a",164,356,40,{o:"50% 100%",a:.6,l:7}),o("rangkiang-d",14,382,84),o("rangkiang-a",96,388,70),o("rangkiang-b",186,368,100),o("rangkiang-c",284,440,50)],dekat:[o("kerbau-a",190,552,70,{masuk:"sibak-ki"}),o("kerbau-b",96,528,44,{masuk:"sibak-ki",cermin:!0})],"depan-ki":[o("marawa-a",30,282,40,{masuk:"tumbuh",o:"30% 100%",a:.8,l:6.4}),o("padi-a",-10,600,100,{o:"50% 100%",a:1,l:5.4}),o("capung-a",118,468,24,{masuk:"mekar",o:"50% 50%",a:3,l:3.2})],"depan-ka":[o("marawa-b",294,296,38,{masuk:"tumbuh",o:"30% 100%",a:.8,l:7,d:-2}),o("padi-b",276,612,84,{o:"50% 100%",a:1,l:6,d:-1.8,cermin:!0}),o("capung-b",228,452,22,{masuk:"mekar",o:"50% 50%",a:3,l:3.6,d:-1})]},X={ki:[o("tabir",-4,0,78,{masuk:"sibak-ki"})],ka:[o("tabir",286,0,78,{masuk:"sibak-ka",cermin:!0})],at:[o("langik",-10,-6,380,{masuk:"mendarat"}),_("jumbai-a",66,44,12,6),_("jumbai-b",122,44,12,6,{d:-1.2}),_("jumbai-c",174,46,12,4,{d:-2}),_("jumbai-b",226,44,12,6,{d:-.6}),_("jumbai-a",282,44,12,6,{d:-1.8})]},Q=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+Wa(a)});function la(a,n,t){const i=[];let e=n;const s=()=>(e=(e*9301+49297)%233280,e/233280);for(let u=0;u<a;u++)i.push({x:Math.round(t.x0+s()*(t.x1-t.x0)),y:Math.round(t.y0+s()*(t.y1-t.y0)),w:Math.round(7+s()*7),l:Math.round((5+s()*4)*10)/10,t:-Math.round(s()*50)/10});return i}const ea=la(12,71,{x0:18,x1:330,y0:236,y1:540}),aa=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+a.w}),T={x:230,y:430},W=a=>(a.x0+a.x1)/2<T.x,L=["udara-ki","udara-ka","butir-ki","butir-ka","depan-ki","depan-ka","kain-ki","kain-ka","kain-at"],ma={"butir-ki":ea.filter(a=>W(aa(a))),"butir-ka":ea.filter(a=>!W(aa(a)))},ba={"udara-ki":K.udara.filter(a=>W(Q(a))),"udara-ka":K.udara.filter(a=>!W(Q(a))),"butir-ki":[],"butir-ka":[],"depan-ki":K["depan-ki"],"depan-ka":K["depan-ka"],"kain-ki":X.ki,"kain-ka":X.ka,"kain-at":X.at},ka=a=>a==="butir-ki"||a==="butir-ka",Ja=a=>ka(a)?ma[a].map(aa):ba[a].map(Q),ia={"udara-ki":{z:-60,maju:240,arah:[-1,-.3]},"udara-ka":{z:-60,maju:240,arah:[1,-.3]},"butir-ki":{z:20,maju:260,arah:[-1,-.2]},"butir-ka":{z:20,maju:260,arah:[1,-.2]},"depan-ki":{z:40,maju:300,arah:[-1,.3]},"depan-ka":{z:40,maju:300,arah:[1,.3]},"kain-ki":{z:80,maju:300,arah:[-1,0]},"kain-ka":{z:80,maju:300,arah:[1,0]},"kain-at":{z:60,maju:280,arah:[0,-1]}},Xa=.86,ta=Object.fromEntries(L.map(a=>[a,a==="kain-at"?[180,150]:[T.x,T.y]])),Va=Object.fromEntries(L.map(a=>[a,va(Ja(a),ia[a],ta[a])])),Za=a=>Na(`rs-k-${a}`,{...ia[a],geser:Va[a]},{pudarMulai:Xa,terbaca:Ga}),qa="cubic-bezier(.25,.1,.75,.9)",Y={latar:0,rumah:.1,"udara-ki":.16,"udara-ka":.16,jauh:.22,rangkiang:.3,dekat:.38,"butir-ki":.5,"butir-ka":.5,"depan-ki":.65,"depan-ka":.65,"kain-at":.78,"kain-ki":.85,"kain-ka":.85},sa=1,ca=["jauh","dekat"].map((a,n)=>{const t=v(I.find(u=>u.nama===a).laju),i=`pita-${a}`,[e,s]=R[i];return{n:a,berkas:i,y:[396,506][n],geser:t,sampul:t+12,lebar:e,h:s}}),V={x:50,w:260,y:84},oa={w:236},M={judul:[0,-256],kaki:[0,200]},Qa={lis:8,sudut:52},ha=(a,n)=>{const t=ua(a,n,!0);return t.setAttribute("data-fu-tetap",""),t};function pa(a){const n=ha(`rs-l rs-l-${a.nama}`,K[a.nama]),t=ca.find(i=>i.n===a.nama);return t&&n.prepend(d("i",{class:`rs-pita rs-pita-s-${t.n} ${$(t.berkas)}`,"aria-hidden":"true"})),n.setAttribute("data-lapis",a.nama),n.setAttribute("data-z",String(Y[a.nama])),n}const $a=(a,n)=>d("div",{class:`rs-butir ${n}`,"aria-hidden":"true"},...a.map(t=>d("i",{style:`left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.w}px;--l:${t.l}s;--d:${t.t}s`})));function Z(a){const n=d("div",{class:"rs-isi"},ka(a)?$a(ma[a],"rs-butir-s"):ha(`rs-g rs-g-${a}`,ba[a]));return d("div",{class:`rs-l rs-l-${a}`,"data-lapis":a,"data-z":String(Y[a]),"aria-hidden":"true"},n)}function at(a,n){if(typeof IntersectionObserver!="function")return;const t=new IntersectionObserver(i=>{for(const e of i)e.target.classList.toggle("rs-diam",!e.isIntersecting)});for(const i of a.querySelectorAll(".rs-butir-h"))t.observe(i);n.padaBersih(()=>t.disconnect())}function xa(){return d("div",{class:"rs-pigura gu-lewati","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>d("i",{class:`rs-sudut rs-sudut-${a} ${$("sudut")}`})))}const tt={x:-100,y:-50,w:520},nt={x:-70,y:16,w:500},C={x:78,y:210,w:204},P=ga(H["h-pelaminan"],R["h-pelaminan"][0],C.x,C.y,C.w),x={x:g(P.x-1.5),y:g(P.y-1.5),w:g(P.w+3),h:g(P.h+3)},O={x:46,w:268,y:562,h:124},it=la(16,29,{x0:12,x1:336,y0:60,y1:540}).filter(a=>a.x+a.w<x.x-12||a.x>x.x+x.w+12||a.y+a.w<x.y-12||a.y>x.y+x.h+12).slice(0,9),rt=[o("juntai",34,226,36,{masuk:"mendarat",o:"50% 0%",a:.8,l:7}),o("juntai",290,226,36,{masuk:"mendarat",o:"50% 0%",a:.8,l:7.6,d:-2.4,cermin:!0}),o("carano",34,456,44),o("jamba",280,466,60),o("capung-c",300,404,22,{masuk:"mekar",o:"50% 50%",a:3,l:3.4})];function et(a){a.classList.add("rs-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=d("div",{class:"rs-h-teks","data-rs-teks":""});for(const u of[...a.children])if(!(u===n||u.classList.contains("sd-lk")||u.classList.contains("sd-ptk"))){if(!n&&u.querySelector(":scope > .sd-mk")){u.remove();continue}i.append(u)}const e=n&&t?d("div",{class:"rs-foto","data-rs-foto":""},n):d("div",{class:"rs-foto rs-foto--kosong","aria-hidden":"true"},d("i",{class:`rs-foto-hias ${$("carano")}`}));n&&!t&&n.remove();const s=d("div",{class:"rs-panggung gu-lewati"},d("i",{class:`rs-h-latar ${$("h-latar")}`,"data-z":String(Y.latar),"aria-hidden":"true"}),d("i",{class:`rs-h-rumah ${$("h-rumah")}`,"data-z":String(Y.rumah),"aria-hidden":"true"}),d("i",{class:`rs-pita rs-pita-h-jauh ${$("pita-jauh")}`,"aria-hidden":"true"}),d("div",{class:"rs-h-dunia","data-rs-dunia":""},d("div",{class:"rs-lubang"},e),d("i",{class:`rs-pelaminan ${$("h-pelaminan")}`,"aria-hidden":"true"}),ua("rs-h-benda",rt,!0),$a(it,"rs-butir-h")),d("i",{class:`rs-pita rs-pita-h-dekat ${$("pita-dekat")}`,"aria-hidden":"true"}),i,xa());a.prepend(d("div",{class:"rs-klip"},s),d("i",{class:"rs-ruang","aria-hidden":"true"}))}function st(a,n,t){a==="sampul"&&et(n)}function ot(a){const n=`${a}.sd-m1`,t=za(E),i=ya,e="text-shadow:0 1px 2px rgba(34,9,13,.95),0 0 14px rgba(34,9,13,.85)",s=Qa,u=`left:0;right:0;top:max(0px,${i});bottom:max(0px,${i})`,m=r=>`left:${r.x}px;top:${r.y}px;width:${r.w}px`,l=`${E.lama}s ${qa} ${E.tunda}s both`,b={"udara-ki":2,"udara-ka":2,jauh:3,rangkiang:4,dekat:5,"butir-ki":6,"butir-ka":6,"depan-ki":8,"depan-ka":8,"kain-ki":9,"kain-ka":9,"kain-at":10},c=r=>v(I.find(h=>h.nama===r).laju);return`
${Ca(a)}
${a}{background:${p.gelap}}
${a} .sd-isi{background:${p.gelap}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (latar + rumah = milik halaman pertama) */
${a} .fu-cv{background:transparent!important}
${a} .rs-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none;will-change:transform}
${[...I.map(r=>r.nama),...L].map(r=>`${a} .rs-l-${r}{z-index:${b[r]}}`).join("")}
${a} .rs-isi{position:absolute;left:0;top:0;width:100%;height:100%;transform-origin:${T.x}px ${T.y}px;will-change:transform}
/* butir emas senja: titik cahaya bulat (gradasi CSS, bukan berkas), melayang pelan; transform saja */
${a} .rs-butir{position:absolute;left:0;top:0;width:360px;height:720px;pointer-events:none}
${a} .rs-butir i{position:absolute;display:block;border-radius:50%;background:radial-gradient(circle,${p.emasTerang} 0 22%,rgba(235,194,116,.55) 38%,rgba(217,162,63,0) 70%);animation:rs-melayang var(--l,7s) ease-in-out var(--d,0s) infinite}
@keyframes rs-melayang{0%,100%{transform:translate3d(0,0,0)}35%{transform:translate3d(4px,-9px,0)}70%{transform:translate3d(-3px,-16px,0)}}
${a} .rs-diam i{animation-play-state:paused}
${a} .rs-h-dunia>.rs-butir-h{z-index:4}
${a} .rs-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,8px);margin-left:-.5px;background:${p.emas}}
${a} .rs-teks{position:absolute;left:${V.x}px;width:${V.w}px;top:max(${V.y}px,calc(${i} + 64px));z-index:7;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.gelap};transform-origin:50% 0}
${a} .rs-teks .sd-lb{color:${p.marun};letter-spacing:.3em}
${a} .rs-teks .sd-nm{margin-top:8px;font-size:34px;line-height:1.06;color:${p.gelap};max-width:100%}
${a} .rs-teks .sd-nm span{font-size:inherit}
${a} .rs-teks .sd-cv-tgl{margin-top:10px;color:${p.marun}}
${a} .rs-teks::after{content:"";display:block;width:120px;height:9px;margin-top:12px;background:linear-gradient(${p.marun},${p.marun}) 0 50%/44px 1px no-repeat,linear-gradient(${p.marun},${p.marun}) 100% 50%/44px 1px no-repeat,${N("tanda")} 50% 50%/10px 10px no-repeat}
${a} .rs-kaki{position:absolute;left:50%;bottom:max(30px,calc(${i} + 26px));width:${oa.w}px;margin-left:-${oa.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.krem};${e}}
${a} .rs-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-8px;bottom:-14px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(34,9,13,.86),rgba(34,9,13,.56) 60%,rgba(34,9,13,0))}
${a} .rs-kaki .sd-lb{color:${p.emasTerang}}
${a} .rs-kaki .sd-btn{margin-top:8px;background:${p.emas};border-color:${p.emas};color:${p.hitam};text-shadow:none;box-shadow:0 0 0 3px rgba(217,162,63,.25),0 6px 18px rgba(0,0,0,.45)}
/* pigura lis songket, diam (milik kamera) */
${a} .rs-pigura{position:absolute;${u};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${s.lis}px ${p.gelap},inset 0 0 0 ${s.lis+1.5}px ${p.emas},inset 0 0 0 ${s.lis+3}px ${p.marun}}
${a} .rs-sudut{position:absolute;display:block;width:${s.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .rs-sudut-ki-at{left:0;top:0}
${a} .rs-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .rs-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .rs-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera berjalan ke kanan (lapis bergeser ke kiri berparalaks) + kain tersibak; transform saja */
${I.map(r=>`@keyframes rs-k-${r.nama}{to{transform:translate3d(-${c(r.nama)}px,0,0)}}
${n} .rs-l-${r.nama}{animation:rs-k-${r.nama} ${t}}`).join(`
`)}
/* ronde 2: lapis DEKAT maju 3D melewati kamera (mesin kamera-satu, lintasan terbaca): membesar dari TITIK selagi masih di
   layar, di KELUAR_3D tempo semua kotak di luar layar dengan opacity 1, pudar hanya sesudah itu (tidak terlihat). */
${L.map(r=>`${Za(r)}
${a} .rs-l-${r}>.rs-isi{transform:${Ra(ia[r].z)};transform-origin:${ta[r][0]}px ${ta[r][1]}px}
${n} .rs-l-${r}>.rs-isi{animation:rs-k-${r} ${l}}`).join(`
`)}
@keyframes rs-k-teks{to{transform:translate3d(${M.judul[0]}px,${M.judul[1]}px,0)}}
@keyframes rs-k-kaki{to{transform:translate3d(${M.kaki[0]}px,${M.kaki[1]}px,0)}}
${n} .rs-teks{animation:rs-k-teks ${t}}
${n} .rs-kaki{animation:rs-k-kaki ${t}}
${n} .rs-teks,${n} .rs-kaki{pointer-events:none}
@keyframes rs-datang-latar{from{transform:translate3d(${v(G.latar)}px,0,0)}}
@keyframes rs-datang-rumah{from{transform:translate3d(${v(G.rumah)}px,0,0)}}
@keyframes rs-datang-dunia{from{transform:translate3d(${v(G.dunia)}px,0,0) scale(${sa})}}
${n} .rs-h-latar{animation:rs-datang-latar ${t}}
${n} .rs-h-rumah{animation:rs-datang-rumah ${t}}
${n} .rs-h-dunia{animation:rs-datang-dunia ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-latar{transform:translate3d(${v(G.latar)}px,0,0)}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-rumah{transform:translate3d(${v(G.rumah)}px,0,0)}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-dunia{transform:translate3d(${v(G.dunia)}px,0,0) scale(${sa})}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-teks{visibility:hidden}
/* pita sawah: potongan sampul (di lapisnya) + lanjutan di halaman pertama = satu berkas, bergerak bersama */
${a} .rs-pita{position:absolute;display:block;pointer-events:none;background-repeat:no-repeat}
${ca.map(r=>`${a} .rs-pita-s-${r.n}{left:-12px;top:${r.y}px;width:${r.sampul}px;height:${r.h}px;background-size:${r.lebar}px ${r.h}px;background-position:0 0;aspect-ratio:auto}
${a} .rs-pita-h-${r.n}{left:0;top:${r.y}px;width:372px;height:${r.h}px;background-size:${r.lebar}px ${r.h}px;background-position:-${r.sampul}px 0;aspect-ratio:auto;will-change:transform}
@keyframes rs-datang-${r.n}{from{transform:translate3d(${r.geser}px,0,0)}}
${n} .rs-pita-h-${r.n}{animation:rs-datang-${r.n} ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .rs-pita-h-${r.n}{transform:translate3d(${r.geser}px,0,0)}`).join(`
`)}
/* ---------- halaman pertama */
${a} .rs-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${p.gelap}}
${a} .rs-hero>.rs-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .rs-hero>.rs-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .rs-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .rs-h-latar{position:absolute;display:block;${m(tt)};background-size:100% 100%;z-index:0}
${a} .rs-h-rumah{position:absolute;display:block;${m(nt)};background-size:100% 100%;z-index:1}
${a} .rs-pita-h-jauh{z-index:2}
${a} .rs-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:3;transform-origin:50% 62%}
${a} .rs-pita-h-dekat{z-index:4}
${a} .rs-h-latar,${a} .rs-h-rumah,${a} .rs-h-dunia{will-change:transform}
${a} .rs-pelaminan{position:absolute;display:block;${m(C)};background-size:100% 100%;z-index:2}
${a} .rs-h-dunia>.rs-h-benda{z-index:3}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH bingkai pelaminan; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .rs-lubang{position:absolute;left:${x.x}px;top:${x.y}px;width:${x.w}px;height:${x.h}px;z-index:1;overflow:hidden;isolation:isolate;clip-path:${F(H["h-pelaminan"])};background:${p.marun}}
${a} .rs-foto{position:absolute;inset:0;overflow:hidden}
${a} .rs-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${p.marun};opacity:1!important;transform:none!important;transition:none!important}
${a} .rs-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .rs-foto .sd-fr>img,${a} .rs-foto .sd-fr>svg{object-position:50% 24%}
${a} .rs-foto-hias{position:absolute;left:24%;top:36%;width:52%;display:block;background-size:100% 100%}
${a} .rs-tunggu{opacity:0}
${a} .rs-h-teks{position:absolute;left:${O.x}px;width:${O.w}px;bottom:max(${720-O.y-O.h}px,calc(${i} + 28px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${p.krem};${e}}
${a} .rs-h-teks::before{content:"";position:absolute;left:-34px;right:-34px;top:-16px;bottom:-12px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(34,9,13,.86),rgba(34,9,13,.56) 62%,rgba(34,9,13,0))}
${a} .rs-h-teks .sd-lb{color:${p.emasTerang};letter-spacing:.26em}
${a} .rs-h-teks .sd-lebar{max-width:100%}
${a} .rs-h-teks .sd-nm{margin-top:4px;font-size:28px;line-height:1.08;color:${p.krem};max-width:100%}
${a} .rs-h-teks .sd-nm span{font-size:inherit}
${a} .rs-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .rs-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${p.kremRedup}}
${_a(a)}
@media (prefers-reduced-motion:reduce){${a} .rs-l,${a} .rs-l>.rs-isi,${a} .rs-butir i,${a} .rs-teks,${a} .rs-kaki,${a} .rs-h-latar,${a} .rs-h-rumah,${a} .rs-h-dunia,${a} .rs-pita{animation:none!important}${a} .rs-tunggu{opacity:1}}`}const pt={foto:.5,teks:.84};function dt(){return{susun:"rangkiang-tabir-tersibak",sampul:a=>[Z("udara-ki"),Z("udara-ka"),...I.slice(0,2).map(pa),d("div",{class:"sd-cv-t rs-teks"},a.label,a.nama(!1,22),a.tgl),...I.slice(2).map(pa),...L.slice(2).map(Z),d("div",{class:"rs-kaki"},a.kepada,a.tombol),xa()],bagian:st,css:a=>`${Sa(a)}${ot(a)}`,sesudah:(a,n)=>{n.gerak&&(a.querySelector(".tu-sampul")&&Ia(a,n,{hemat:ra()==="hemat"}),at(a,n),ra()!=="hemat"&&(Ta(a,n,"[data-rs-foto-tahan]","[data-rs-teks]","rs-tunggu",pt),Ea(a,n)))},durasiBuka:Math.round((E.tunda+E.lama)*1e3),porsiSambung:.3}}const q={atas:92,bawah:40},ut="dahan-galeri";function gt(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","kiri"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function lt(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=N,s=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,u=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(217,162,63,.55),0 18px 30px -18px #000`,m=a.bingkai,l=m.w/m.ukuran[0],b=g(m.ukuran[1]*l),c={x:g(m.lubang.x*l),y:g(m.lubang.y*l),w:g(m.lubang.w*l),h:g(m.lubang.h*l)},r=a.penutup,h=ga(r.lubang,r.ukuran[0],(360-r.w)/2,r.atas,r.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${N(a.motif)} 0 0/48px 48px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${n}){background:${i.latar}}
${t}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(217,162,63,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${q.atas}px;padding-bottom:${q.bawah}px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
${t}::before{display:none}
/* d214 p2: panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi (benda bawah/tengah naik ke kepala). */
${t}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${t} .sd-lk-pita{display:none!important}
${t} .sd-lb{color:${i.aksen}}
${t} .sd-h2,${t} .sd-nm,${t} .sd-org-n{color:${i.tinta}}
${t} .sd-bd,${t} .sd-it{color:${i.tintaLembut}}
${t} .sd-kp>svg{display:none}
${t} .sd-kp::before{${s};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.gelap};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(217,162,63,.18),0 8px 16px -8px #000}
${t} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(217,162,63,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${s};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.emas}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${m.w}px;height:${b}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(m.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${g(c.x-1.5)}px;top:${g(c.y-1.5)}px;width:${g(c.w+3)}px;height:${g(c.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${F(m.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${u};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${u};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${t} .sd-hm-b span{opacity:1}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${u}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(217,162,63,.2))}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle,#FFF2C8 0,${i.aksen} 45%,rgba(235,194,116,0) 72%)}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${n} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${n} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${n} .gm-berat::before,${n} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${n} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${n} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${t}[data-bagian=galeri]{padding-top:${q.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(217,162,63,.4),0 16px 24px -16px #000;background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${t}[data-bagian=rsvp] .sd-form{${u};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:rgba(0,0,0,.22);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(217,162,63,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.gelap}}
${t}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${u};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${u};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${t}[data-bagian=penutup]{padding-bottom:${r.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${r.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${r.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-r.w)/2}px;top:${r.atas}px;width:${r.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${r.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${g(h.x-1.5)}px;top:${g(h.y-1.5)}px;width:${g(h.w+3)}px;height:${g(h.h+3)}px;clip-path:${F(r.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${g(r.tinggi-h.y-h.h-1.5)}px;width:${g(h.w+3)}px;height:${g(h.h+3)}px;max-width:none;margin:0 0 0 ${g(h.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${F(r.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function mt(a){const n={id:a.id,bagian:gt(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>lt(a,e)+(a.panggung?`
${Ba(e,a.panggung)}`:"")},t=a.latarCss.map(e=>B(e));return{badan:n,latar:t,pasang:e=>{const s=Ma(e,n),u={rata:"tengah",lapis:[{d:"tengah",isi:t.map(l=>({g:l,x:0,y:0,w:0}))}]},m={...n,bagian:{},cadangan:[u,...Object.values(n.bagian).filter(l=>!!l),...n.cadangan]};return{...s,bagian:(l,b,c)=>{s.bagian?.(l,b,c),bt(a,l,b)},sesudah:(l,b)=>{Pa(n,l),b.gerak&&Oa(m,b),e.sesudah?.(l,b),a.panggung&&La(l,a.panggung,b);const c=l.querySelector(".tu-isi");c&&Ua(c,{gerak:b.gerak,padaBersih:b.padaBersih,akarGulir:wa(b.opsi).akarPengamat})}}}}}function bt(a,n,t,i){if(n==="galeri"&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":ut,"aria-hidden":"true"})),n==="penutup"){const e=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),s=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${$(a.penutup.g)}`})));t.prepend(e,s)}}const z=(a,n,t,i=22)=>o(n,a==="kiri"?i:0,t,14,{...a==="kanan"?{kanan:i}:{},masuk:"mendarat",o:"50% 0%",a:1.8,l:5.4,k:"rs-tali",v:`--t:${t+4}px`}),na=(a,n,t)=>o(n,a==="kiri"?20:0,t,24,{...a==="kanan"?{kanan:20}:{},masuk:"mekar",o:"50% 50%",a:3,l:3.4}),kt={ayat:[z("kanan","jumbai-b",14)],mempelai:[z("kiri","jumbai-a",8)],acara:[z("kiri","jumbai-c",10)],hitungMundur:[na("kanan","capung-a",30)],cerita:[z("kanan","jumbai-b",18)],galeri:[],rsvp:[z("kiri","jumbai-a",12)],amplop:[na("kanan","capung-c",34)],penutup:[z("kanan","jumbai-c",10),o("padi-c",10,0,48,{bawah:-6,masuk:"bangkit",a:1,l:6}),o("carano",0,0,34,{kanan:18,bawah:-4,masuk:"bangkit"})]},ct=[o("padi-b",0,0,44,{kanan:-6,bawah:-12,masuk:"bangkit",a:1,l:6})],J=(a,n)=>S(a,n),D=(a,n,t,i,e,s={})=>({isi:N(a),x:n,y:t,w:i,h:J(a,i),k:e,masuk:"bawah",...s}),U=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},f=(a,n,t,i,e={})=>{const s=U(n);return D(a,s.x,t,i,1,{...s.kanan!==void 0?{kanan:s.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.72",...e})},w=(a,n,t,i)=>{const e=U(n);return D(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},A=(a,n,t,i)=>{const e=U(n),s=a.startsWith("capung");return D(a,e.x,0,i,s?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:s?"tumbuh":"jatuh",hidup:s?"kepak":"ayun"})},y=(a,n,t)=>{const i=U(n);return D(a,i.x,-g(J(a,t)*.45),t,3,{dari:"bawah",...i.kanan!==void 0?{kanan:i.kanan}:{},masuk:"tumbuh"})},j=(a,n,t,i)=>{const e=U(n),s=e.kanan===void 0;return D(a,e.x,t,i,4,{...s?{}:{kanan:e.kanan},masuk:s?"kiri":"kanan",cermin:a.startsWith("walet")&&s,hidup:"kepak"})},ht={...Da,tembus:!0,kepala:".sd-kp",dunia:[{isi:N("tirai"),x:-6,y:-40,w:34,h:J("tirai",34),jarak:-110},{isi:N("tirai"),x:0,kanan:-6,y:-40,w:34,h:J("tirai",34),jarak:-110,gaya:"scale:-1 1"}],bagian:{ayat:[f("rangkiang-c",{x:30},-10,46),w("jumbai-b",{kanan:54},-2,14),y("padi-c",{x:30},44),j("capung-b",{kanan:96},52,22)],mempelai:[A("jumbai-a",{x:22},30,12),A("capung-c",{kanan:30},52,22),A("jumbai-c",{kanan:36},78,12),f("pohon-a",{kanan:30},-40,34),w("juntai",{x:36},8,26),y("jamba",{kanan:34},50),j("walet-a",{x:58},46,30)],acara:[A("jumbai-b",{kanan:30},44,12),A("capung-a",{kanan:30},74,22),f("rangkiang-a",{kanan:30},50,52),w("jumbai-c",{kanan:34},8,14),y("padi-b",{x:30},52),j("capung-b",{kanan:70},60,22)],hitungMundur:[f("kincir",{x:30},-24,54,{dari:"bawah"}),w("jumbai-a",{kanan:44},-2,14),y("carano",{kanan:34},36),j("walet-b",{x:82},34,30)],cerita:[A("jumbai-c",{kanan:30},50,12),f("rangkiang-d",{x:30},-20,28),w("juntai",{kanan:40},4,24),y("kerbau-c",{kanan:32},64),j("capung-c",{x:84},56,22)],galeri:[f("marawa-c",{x:30},-60,30,{dari:"bawah"}),w("jumbai-b",{kanan:120},10,14),y("padi-a",{kanan:30},72),j("layang-c",{x:40},24,24)],rsvp:[A("jumbai-a",{kanan:24},40,12),A("capung-c",{x:24},70,22),f("pohon-c",{kanan:30},-16,64),w("jumbai-c",{x:50},-4,14),y("jamba",{x:34},50),j("capung-a",{kanan:80},50,22)],amplop:[f("rangkiang-c",{x:30},-16,48),w("juntai",{kanan:40},6,22),y("carano",{x:34},36),j("walet-b",{kanan:70},40,30)],penutup:[f("pohon-a",{x:30},-40,34),w("jumbai-b",{kanan:50},-4,14),y("padi-b",{x:56},46),j("walet-a",{kanan:90},40,30)]}},da=420,$t={id:"adat-rangkiang-senja",warna:{latar:p.gelap,kartu:"#4A1A20",kartu2:"#2E0D12",emas:p.emas,aksen:p.emasTerang,tinta:p.krem,tintaLembut:p.kremRedup,gelap:p.hitam},tanda:{g:"tanda",w:18,h:18},tepi:kt,cadangan:[[na("kiri","capung-b",20)],[z("kanan","jumbai-a",14)]],kakiGaleri:ct,berat:{g:"b-pemisah",w:da,h:S("b-pemisah",da),kiri:-30},bingkai:{g:"b-bingkai",ukuran:R["b-bingkai"],lubang:H["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:R["b-jendela"],lubang:H["b-jendela"],w:170,tinggi:g(S("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","tirai"],motif:"motif",panggung:ht},xt=mt($t),k=(a,n,t,i,e,s,u,m={})=>({gbr:B(a),...n,atas:t,lebar:i,tinggi:S(a,i),lapis:e,asal:s,pangkal:u,...m}),ft=(()=>{const a={nama:"rs-jumbai-capung",benda:[k("jumbai-a",{kiri:14},-40,14,"belakang","atas","50% 0%"),k("capung-a",{kiri:150},-16,16,"depan","kiri","50% 50%"),k("walet-b",{kanan:136},-12,16,"depan","kanan","50% 50%"),k("padi-c",{kanan:-4},-50,48,"depan","bawah","50% 100%",{tepi:!0})]},n={nama:"rs-carano-marawa",benda:[k("carano",{kiri:6},-44,40,"depan","bawah","50% 100%"),k("walet-a",{kanan:22},-36,34,"belakang","kanan","50% 50%"),k("jumbai-b",{kiri:186},-14,12,"depan","atas","50% 0%"),k("marawa-c",{kanan:2},-90,26,"belakang","bawah","30% 100%",{tepi:!0})]},t={nama:"rs-padi-layang",benda:[k("padi-b",{kiri:-6},-42,50,"depan","bawah","50% 100%",{tepi:!0}),k("layang-c",{kanan:28},-60,22,"belakang","atas","50% 0%"),k("capung-c",{kiri:118},-14,14,"depan","kanan","50% 50%",{putar:-8}),k("jamba",{kanan:2},-38,44,"depan","bawah","50% 100%")]};return[a,n,t,ja(a)]})();Aa("adat-rangkiang-senja",ft);const wt="adat-rangkiang-senja",yt={id:wt,nama:"Rangkiang Senja",rak:"adat",keluarga:"adat",deskripsi:"Guas berpola songket marun-emas: senja di halaman rumah gadang, deret rangkiang, layang-layang dan marawa. Diketuk, tabir tersibak dan kita berjalan sampai ke pelaminan bergonjong tempat foto kalian dipajang.",palet:{kertas:"#3A1218",kertas2:"#4A1A20",tinta:"#F4E6C8",aksen:"#D9A23F",aksen2:"#B8665D"},huruf:"cormorant-kapital",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},Bt=[fa(yt,xt.pasang(dt()))];export{wt as ID_RANGKIANG,Bt as MODUL_RANGKIANG,yt as RESEP_RANGKIANG};
