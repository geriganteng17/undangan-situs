import{b as ba}from"./mesin-Zdxs3-2w.js";import{e as d,aU as ka}from"./index-CBs_ZQOc.js";import{m as Z,P as ha,E as ca,F as xa}from"./warna-D9pcXUEU.js";import{K as $a,b as fa,s as ja,a as wa,u as ya,k as va,d as Aa}from"./kamera-satu-BffufsTY.js";import{p as za,c as La}from"./intro-lapis-a4hkok4f.js";import{b as Sa,p as Oa,c as Ea,g as V}from"./hidup-ABQHki1U.js";import{l as ra,R as l,p as Ga,t as N}from"./bersama-CXutVqKC.js";import{a as _a,c as Ra,G as Ua}from"./panggung-gulir-BJ2nCYoB.js";import{p as Ta}from"./muat-malas-fxtUI0P1.js";import{d as Ba,t as Ka,p as Ma}from"./badan-Cu7gIF5m.js";import"./galeri-ragam-D2HFg1s0.js";import"./lukis-EcZF4QUF.js";import"./benda-DTz2zRMM.js";import"./pustaka-teks-CkTAgfbt.js";const O={"awan-a":[140,42],"awan-b":[110,36],"awan-c":[86,28],"b-bingkai":[220,300],"b-jendela":[176,214],"b-pemisah":[420,88],"gapura-ka":[251,420],"gapura-ki":[251,420],gebyok:[120,220],gentong:[56,58],"h-lantai":[360,260],"h-latar":[480,820],"h-oval":[184,238],"h-pendopo":[480,470],"janur-a":[104,430],"janur-b":[22,38],"janur-c":[28,24],"janur-d":[16,52],"kembang-a":[126,112],"kembang-b":[92,84],"kembar-a":[80,196],"kembar-b":[62,150],"kembar-c":[48,112],kendi:[38,52],"kuntul-a":[44,30],"kuntul-b":[44,30],"kuntul-c":[44,30],"kupu-a":[24,20],"kupu-b":[24,20],"kupu-c":[24,20],"lampu-a":[28,52],"lampu-b":[26,58],"lampu-c":[20,42],motif:[48,48],"padi-a":[84,72],"padi-b":[62,60],"padi-c":[104,62],pagar:[230,128],"pisang-a":[156,250],"pisang-b":[124,196],"pohon-a":[96,210],"pohon-b":[150,160],"pohon-c":[92,180],robyong:[66,122],soko:[34,900],sudut:[66,66],tanda:[20,20]},D={"h-oval":{x:24,y:42,w:136,h:172,poli:[[100,50],[98.3,62.9],[93.3,75],[85.4,85.4],[75,93.3],[62.9,98.3],[50,100],[37.1,98.3],[25,93.3],[14.6,85.4],[6.7,75],[1.7,62.9],[0,50],[1.7,37.1],[6.7,25],[14.6,14.6],[25,6.7],[37.1,1.7],[50,0],[62.9,1.7],[75,6.7],[85.4,14.6],[93.3,25],[98.3,37.1]]},"b-bingkai":{x:36,y:50,w:148,h:208,poli:[[0,35.6],[1.7,26.4],[6.7,17.8],[14.6,10.4],[25,4.8],[37.1,1.2],[50,0],[62.9,1.2],[75,4.8],[85.4,10.4],[93.3,17.8],[98.3,26.4],[100,35.6],[100,100],[0,100]]},"b-jendela":{x:30,y:44,w:116,h:142,poli:[[0,40.8],[1.7,30.3],[6.7,20.4],[14.6,12],[25,5.5],[37.1,1.4],[50,0],[62.9,1.4],[75,5.5],[85.4,12],[93.3,20.4],[98.3,30.3],[100,40.8],[100,100],[0,100]]}},Pa="/",B=a=>`tema/aset/joglo/unik/${a}.svg`,A=a=>`url("${Pa}${B(a)}")`,w=a=>Sa(B(a)),E=(a,n)=>l(n*O[a][1]/O[a][0]);function Ia(a){return Object.entries(O).map(([n,[t,i]])=>`${a} .${w(n)}{background-image:${A(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const r=(a,n,t,i,e={})=>({g:B(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),Ja=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Na=a=>E(Ja(a),a.w),p={tua:"#1E3B2F",hijau:"#3F6B55",krem:"#EFE7CF",kremRedup:"#CFC8B0",emas:"#C9A24A",emasTerang:"#E2C27A",gelap:"#0F2219"},z={x:180,y:535},T={tunda:$a.tunda,lama:2.7,lengkung:"cubic-bezier(.36,.06,.64,.96)"},Fa="cubic-bezier(.25,.1,.75,.9)",v={x:-70,y:236,w:251},P={dunia:.6,latar:.88},L=[{nama:"udara",s:1.4,dy:-.7},{nama:"pohon",s:1.6,dy:.05},{nama:"gapura",s:1.9,dy:.05},{nama:"janur",s:2.05,dy:-.3},{nama:"kembar",s:2.2,dy:.15},{nama:"padi",s:2.35,dy:.6},{nama:"depan",s:2.5,dy:.4}],S=(a,n,t,i,e,o={})=>r(a,n,t,i,{masuk:"mendarat",o:"50% 0%",a:1.4,l:6.2,k:"jh-tali",v:`--t:${e}px`,...o}),sa={udara:[r("awan-a",6,226,120,{masuk:"sibak-ki"}),r("awan-b",244,206,104,{masuk:"sibak-ka",cermin:!0}),r("awan-c",4,112,40,{masuk:"sibak-ki"}),r("kuntul-a",252,252,36,{masuk:"sibak-ka",o:"50% 50%",a:1,l:4.6}),r("kuntul-b",64,270,30,{masuk:"sibak-ki",o:"50% 50%",a:1,l:5.2,d:-1,cermin:!0}),r("kuntul-c",318,118,30,{masuk:"sibak-ka",o:"50% 50%",a:1,l:5,d:-2})],pohon:[r("pohon-a",2,296,90,{masuk:"bangkit",o:"50% 100%",a:.4,l:7.4}),r("pohon-b",232,354,128,{masuk:"bangkit",a:.3,l:8})],gapura:[r("gapura-ki",v.x,v.y,v.w),r("gapura-ka",v.x+v.w-2,v.y,v.w)],janur:[r("janur-a",-6,190,104,{masuk:"tumbuh",o:"10% 100%",a:.5,l:7}),r("janur-a",262,190,104,{masuk:"tumbuh",o:"90% 100%",a:.5,l:7.6,d:-2,cermin:!0}),S("janur-d",82,262,12,8),S("janur-b",262,262,16,8,{d:-1.4}),S("janur-c",40,238,22,12,{d:-2.2}),S("janur-c",298,238,22,12,{d:-.8,cermin:!0})],kembar:[r("kembar-a",2,448,76,{a:.4,l:7.2}),r("kembar-a",282,448,76,{a:.4,l:7.8,d:-2,cermin:!0})],padi:[r("padi-c",-4,652,100,{a:.8,l:5.6}),r("padi-a",284,650,74,{a:.8,l:6.2,d:-1.6})],depan:[r("pisang-a",0,520,124,{masuk:"sibak-ki",o:"0% 100%",a:.5,l:8}),r("pisang-b",246,538,114,{masuk:"sibak-ka",o:"100% 100%",a:.5,l:8.6,d:-3,cermin:!0}),r("kupu-a",34,430,22,{masuk:"mekar",o:"50% 50%",a:2,l:3.2}),r("kupu-c",312,400,20,{masuk:"mekar",o:"50% 50%",a:2,l:3.6,d:-1})]},Da=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+Na(a)}),pa=a=>a.x+a.w/2<z.x?"ki":"ka",Q=["kupu-a","janur-c","kupu-b","kupu-c"];function da(a,n,t){const i=[];let e=n;const o=()=>(e=(e*9301+49297)%233280,e/233280);for(let u=0;u<a;u++)i.push({g:Q[u%Q.length],x:Math.round(t.x0+o()*(t.x1-t.x0)),y:Math.round(t.y0+o()*(t.y1-t.y0)),w:Math.round(9+o()*5),l:Math.round((6+o()*4)*10)/10,t:-Math.round(o()*60)/10});return i}const ua=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+E(a.g,a.w)}),q=da(12,29,{x0:14,x1:334,y0:204,y1:456}),la={ki:q.filter(a=>a.x+a.w/2<z.x),ka:q.filter(a=>a.x+a.w/2>=z.x)},Ha=.9,Ca=a=>Math.round(800*(1-1/a)),aa=(a,n,t,i,e,o)=>{const u={z:0,maju:Ca(e),arah:[n==="ki"?-1:1,o]};return{lapis:a,sisi:n,isi:t,kotak:i,kamera:u,s:ja(0,u.maju),geser:fa(i,u,[z.x,z.y])}},Wa=[...L.flatMap(a=>["ki","ka"].map(n=>{const t=sa[a.nama].filter(i=>pa(i)===n);return aa(a.nama,n,t,t.map(Da),a.s,a.dy)})),...["ki","ka"].map(a=>aa("serpih",a,[],la[a].map(ua),1.7,-.2))],Va=a=>va(`jh-k-${a.lapis}-${a.sisi}`,{...a.kamera,geser:a.geser},{pudarMulai:Ha,terbaca:Aa}),X={dunia:.04,udara:.1,pohon:.2,gapura:.3,janur:.42,kembar:.54,serpih:.6,padi:.68,depan:.78},C={x:44,w:272,y:46},ta={w:236},G={judul:[0,-226],kaki:[0,200],skala:1.12},Ya={lis:9,sudut:58};function I(a){const n=d("div",{class:`jh-l jh-l-${a.nama}`,"data-lapis":a.nama,"aria-hidden":"true"});for(const t of["ki","ka"]){const i=sa[a.nama].filter(o=>pa(o)===t);if(!i.length)continue;const e=V(`jh-g jh-g-${a.nama}-${t}`,i,!0);e.setAttribute("data-fu-tetap",""),e.setAttribute("data-z",String(X[a.nama])),n.append(e)}return n}function ga(a,n){return d("div",{class:`jh-serpih ${n}`,"aria-hidden":"true"},...a.map(t=>d("i",{class:w(t.g),style:`left:${t.x}px;top:${t.y}px;width:${t.w}px;--l:${t.l}s;--d:${t.t}s`})))}function Xa(){return d("div",{class:"jh-l jh-l-serpih","data-lapis":"serpih","data-z":String(X.serpih),"aria-hidden":"true"},...["ki","ka"].map(a=>d("div",{class:`jh-g jh-g-serpih-${a}`},ga(la[a],"jh-serpih-s"))))}function ma(){return d("div",{class:"jh-pigura gu-lewati","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>d("i",{class:`jh-sudut jh-sudut-${a} ${w("sudut")}`})))}const na={x:-70,y:-100,w:500},Za={x:-60,y:40,w:480},F={x:88,y:214,w:184},J=ra(D["h-oval"],O["h-oval"][0],F.x,F.y,F.w),_={x:l(J.x-1.5),y:l(J.y-1.5),w:l(J.w+3),h:l(J.h+3)},ia={y:490,w:360},R={x:46,w:268,y:562,h:124},Qa=[S("robyong",38,320,44,22,{a:.8,l:7}),S("robyong",278,320,44,22,{a:.8,l:7.6,d:-2.6}),r("kupu-b",262,236,20,{masuk:"mekar",o:"50% 50%",a:2,l:3.4})],qa=[r("kembar-b",-2,342,60,{a:.4,l:7.4}),r("kembar-b",300,342,60,{a:.4,l:8,d:-2,cermin:!0}),r("kendi",12,498,30),r("gentong",314,492,40),r("padi-b",54,470,44,{a:.8,l:5.8}),r("padi-b",262,470,44,{a:.8,l:6.4,d:-2,cermin:!0})],at=da(18,47,{x0:14,x1:334,y0:40,y1:520}).filter(a=>{const n=ua(a),t=_;return n.y1<R.y-12&&(n.x1<t.x-12||n.x0>t.x+t.w+12||n.y1<t.y-12||n.y0>t.y+t.h+12)}).slice(0,10);function tt(a){a.classList.add("jh-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=d("div",{class:"jh-h-teks","data-jh-teks":""});for(const u of[...a.children])if(!(u===n||u.classList.contains("sd-lk")||u.classList.contains("sd-ptk"))){if(!n&&u.querySelector(":scope > .sd-mk")){u.remove();continue}i.append(u)}const e=n&&t?d("div",{class:"jh-foto","data-jh-foto":""},n):d("div",{class:"jh-foto jh-foto--kosong","aria-hidden":"true"},d("i",{class:`jh-foto-hias ${w("kembang-b")}`}));n&&!t&&n.remove();const o=d("div",{class:"jh-panggung gu-lewati"},d("i",{class:`jh-h-latar ${w("h-latar")}`,"aria-hidden":"true"}),d("div",{class:"jh-h-dunia","data-jh-dunia":"","data-z":String(X.dunia)},d("i",{class:`jh-pendopo ${w("h-pendopo")}`,"aria-hidden":"true"}),V("jh-h-gantung",Qa,!0),d("div",{class:"jh-oval"},d("div",{class:"jh-lubang"},e),d("i",{class:`jh-oval-g jh-tali ${w("h-oval")}`,"aria-hidden":"true"})),d("i",{class:`jh-lantai ${w("h-lantai")}`,"aria-hidden":"true"}),V("jh-h-lantai",qa,!0),ga(at,"jh-serpih-h")),i,ma());a.prepend(d("div",{class:"jh-klip"},o),d("i",{class:"jh-ruang","aria-hidden":"true"}))}function nt(a,n,t){a==="sampul"&&tt(n)}function it(a){const n=`${a}.sd-m1`,t=wa(T),i=`${T.lama}s ${Fa} ${T.tunda}s both`,e=ha,o=`${z.x}px ${z.y}px`,u="text-shadow:0 1px 2px rgba(15,34,25,.95),0 0 14px rgba(15,34,25,.85)",g=Ya,m=`left:0;right:0;top:max(0px,${e});bottom:max(0px,${e})`,b=s=>`left:${s.x}px;top:${s.y}px;width:${s.w}px`,h={udara:2,pohon:3,gapura:4,janur:5,kembar:6,padi:8,depan:9};return`
${Ia(a)}
${a}{background:${p.tua}}
${a} .sd-isi{background:${p.tua}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (latar + pendopo = milik halaman pertama) */
${a} .fu-cv{background:transparent!important}
${a} .jh-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${L.map(s=>`${a} .jh-l-${s.nama}{z-index:${h[s.nama]}}`).join("")}
${a} .jh-g{transform-origin:${o};will-change:transform}
${a} .jh-l-serpih{z-index:7}
${a} .jh-g-serpih-ki,${a} .jh-g-serpih-ka{position:absolute;left:0;top:0;width:360px;height:720px}
/* serpih (kupu + anyaman janur mungil): melayang naik-turun + berputar pelan (transform saja), jeda di luar layar */
${a} .jh-serpih{position:absolute;left:0;top:0;width:360px;height:720px;pointer-events:none}
${a} .jh-serpih i{position:absolute;display:block;background-size:100% 100%;background-repeat:no-repeat;animation:jh-melayang var(--l,8s) ease-in-out var(--d,0s) infinite}
@keyframes jh-melayang{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}30%{transform:translate3d(5px,8px,0) rotate(16deg)}60%{transform:translate3d(-4px,15px,0) rotate(-9deg)}}
${a} .jh-diam i{animation-play-state:paused}
${a} .jh-h-dunia>.jh-serpih-h{z-index:6}
${a} .jh-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:${p.emas}}
${a} .jh-teks{position:absolute;left:${C.x}px;width:${C.w}px;top:max(${C.y}px,calc(${e} + 34px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.tua};transform-origin:50% 0}
${a} .jh-teks .sd-lb{color:${p.hijau};letter-spacing:.3em}
${a} .jh-teks .sd-nm{margin-top:8px;font-size:36px;line-height:1.04;color:${p.tua};max-width:100%}
${a} .jh-teks .sd-nm span{font-size:inherit}
${a} .jh-teks .sd-cv-tgl{margin-top:10px;color:${p.hijau}}
${a} .jh-teks::after{content:"";display:block;width:120px;height:9px;margin-top:12px;background:linear-gradient(${p.emas},${p.emas}) 0 50%/44px 1px no-repeat,linear-gradient(${p.emas},${p.emas}) 100% 50%/44px 1px no-repeat,${A("tanda")} 50% 50%/9px 9px no-repeat}
${a} .jh-kaki{position:absolute;left:50%;bottom:max(30px,calc(${e} + 26px));width:${ta.w}px;margin-left:-${ta.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.krem};${u}}
${a} .jh-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-8px;bottom:-14px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(15,34,25,.85),rgba(15,34,25,.55) 60%,rgba(15,34,25,0))}
${a} .jh-kaki .sd-lb{color:${p.emasTerang}}
${a} .jh-kaki .sd-btn{margin-top:8px;background:${p.emas};border-color:${p.emas};color:${p.gelap};text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.25),0 6px 18px rgba(0,0,0,.45)}
/* pigura lis ukir hijau, diam (milik kamera) */
${a} .jh-pigura{position:absolute;${m};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${g.lis}px ${p.tua},inset 0 0 0 ${g.lis+1.5}px ${p.emas},inset 0 0 0 ${g.lis+3}px ${p.tua}}
${a} .jh-sudut{position:absolute;display:block;width:${g.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .jh-sudut-ki-at{left:0;top:0}
${a} .jh-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .jh-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .jh-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera melangkah masuk lewat pintu gapura (transform saja, tanpa pudar, tanpa tukar benda) */
/* ronde 2: kelompok sampul MAJU KE KAMERA 3D (mesin kamera-satu, lintasan terbaca): membesar dari titik pintu selagi masih
   di layar, di KELUAR_SAMPUL tempo semua kotak di luar layar dengan opacity 1, pudar hanya sesudah itu (tidak terlihat). */
${Wa.filter(s=>s.kotak.length).map(s=>`${Va(s)}
${a} .jh-g-${s.lapis}-${s.sisi}{transform:${ya(0)}}
${n} .jh-g-${s.lapis}-${s.sisi}{animation:jh-k-${s.lapis}-${s.sisi} ${i}}`).join(`
`)}
@keyframes jh-k-teks{to{transform:translate3d(${G.judul[0]}px,${G.judul[1]}px,0) scale(${G.skala})}}
@keyframes jh-k-kaki{to{transform:translate3d(${G.kaki[0]}px,${G.kaki[1]}px,0)}}
${n} .jh-teks{animation:jh-k-teks ${t}}
${n} .jh-kaki{animation:jh-k-kaki ${t}}
${n} .jh-teks,${n} .jh-kaki{pointer-events:none}
@keyframes jh-datang-latar{from{transform:scale(${P.latar})}}
@keyframes jh-datang-dunia{from{transform:scale(${P.dunia})}}
${n} .jh-h-latar{animation:jh-datang-latar ${t}}
${n} .jh-h-dunia{animation:jh-datang-dunia ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .jh-h-latar{transform:scale(${P.latar})}
${a}:has(.tu-sampul):not(.sd-m1) .jh-h-dunia{transform:scale(${P.dunia})}
${a}:has(.tu-sampul):not(.sd-m1) .jh-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .jh-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${p.tua}}
${a} .jh-hero>.jh-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .jh-hero>.jh-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .jh-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .jh-h-latar{position:absolute;display:block;${b(na)};top:${na.y}px;background-size:100% 100%;z-index:0;transform-origin:${o}}
${a} .jh-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:1;transform-origin:${o}}
${a} .jh-h-latar,${a} .jh-h-dunia{will-change:transform}
${a} .jh-pendopo{position:absolute;display:block;${b(Za)};background-size:100% 100%;z-index:1}
${a} .jh-h-dunia>.jh-h-gantung{z-index:2}
${a} .jh-oval{position:absolute;left:0;top:0;width:360px;height:720px;z-index:3}
${a} .jh-oval-g{position:absolute;display:block;${b(F)};background-size:100% 100%;z-index:2;--t:40px}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH bingkai oval; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .jh-lubang{position:absolute;left:${_.x}px;top:${_.y}px;width:${_.w}px;height:${_.h}px;z-index:1;overflow:hidden;isolation:isolate;clip-path:${N(D["h-oval"])};background:${p.hijau}}
${a} .jh-foto{position:absolute;inset:0;overflow:hidden}
${a} .jh-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${p.hijau};opacity:1!important;transform:none!important;transition:none!important}
${a} .jh-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .jh-foto .sd-fr>img,${a} .jh-foto .sd-fr>svg{object-position:50% 26%}
${a} .jh-foto-hias{position:absolute;left:18%;top:30%;width:64%;display:block;background-size:100% 100%}
${a} .jh-lantai{position:absolute;display:block;left:0;top:${ia.y}px;width:${ia.w}px;background-size:100% 100%;z-index:4}
${a} .jh-h-dunia>.jh-h-lantai{z-index:5}
${a} .jh-tunggu{opacity:0}
${a} .jh-h-teks{position:absolute;left:${R.x}px;width:${R.w}px;bottom:max(${720-R.y-R.h}px,calc(${e} + 28px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${p.krem};${u}}
${a} .jh-h-teks::before{content:"";position:absolute;left:-34px;right:-34px;top:-16px;bottom:-12px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(15,34,25,.86),rgba(15,34,25,.55) 62%,rgba(15,34,25,0))}
${a} .jh-h-teks .sd-lb{color:${p.emasTerang};letter-spacing:.26em}
${a} .jh-h-teks .sd-lebar{max-width:100%}
${a} .jh-h-teks .sd-nm{margin-top:4px;font-size:29px;line-height:1.06;color:${p.krem};max-width:100%}
${a} .jh-h-teks .sd-nm span{font-size:inherit}
${a} .jh-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .jh-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${p.kremRedup}}
${La(a)}
@media (prefers-reduced-motion:reduce){${a} .jh-g,${a} .jh-teks,${a} .jh-kaki,${a} .jh-h-latar,${a} .jh-h-dunia,${a} .jh-serpih i{animation:none!important}${a} .jh-tunggu{opacity:1}}`}const et={foto:.5,teks:.66};function ot(a,n){if(typeof IntersectionObserver!="function")return;const t=new IntersectionObserver(i=>{for(const e of i)e.target.classList.toggle("jh-diam",!e.isIntersecting)});for(const i of a.querySelectorAll(".jh-serpih-h"))t.observe(i);n.padaBersih(()=>t.disconnect())}function rt(){return{susun:"joglo-gapura-paduraksa",sampul:a=>[...L.slice(0,2).map(I),I(L[2]),d("div",{class:"sd-cv-t jh-teks"},a.label,a.nama(!1,22),a.tgl),...L.slice(3,5).map(I),Xa(),...L.slice(5).map(I),d("div",{class:"jh-kaki"},a.kepada,a.tombol),ma()],bagian:nt,css:a=>`${Ea(a)}${it(a)}`,sesudah:(a,n)=>{n.gerak&&(a.querySelector(".tu-sampul")&&za(a,n,{hemat:Z()==="hemat"}),ot(a,n),Z()!=="hemat"&&(Ga(a,n,"[data-jh-foto-tahan]","[data-jh-teks]","jh-tunggu",et),Oa(a,n)))},durasiBuka:Math.round((T.tunda+T.lama)*1e3),porsiSambung:.3}}const W={atas:92,bawah:40},st="dahan-galeri";function pt(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","kiri"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function dt(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=A,o=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,u=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(201,162,74,.55),0 18px 30px -18px #000`,g=a.bingkai,m=g.w/g.ukuran[0],b=l(g.ukuran[1]*m),h={x:l(g.lubang.x*m),y:l(g.lubang.y*m),w:l(g.lubang.w*m),h:l(g.lubang.h*m)},s=a.penutup,c=ra(s.lubang,s.ukuran[0],(360-s.w)/2,s.atas,s.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${A(a.motif)} 0 0/48px 48px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${n}){background:${i.latar}}
${t}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(201,162,74,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${W.atas}px;padding-bottom:${W.bawah}px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
${t}::before{display:none}
/* d214 p2: panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi (benda bawah/tengah naik ke kepala). */
${t}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${t} .sd-lk-pita{display:none!important}
${t} .sd-lb{color:${i.aksen}}
${t} .sd-h2,${t} .sd-nm,${t} .sd-org-n{color:${i.tinta}}
${t} .sd-bd,${t} .sd-it{color:${i.tintaLembut}}
${t} .sd-kp>svg{display:none}
${t} .sd-kp::before{${o};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.gelap};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.18),0 8px 16px -8px #000}
${t} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(201,162,74,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${o};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.emas}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${g.w}px;height:${b}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(g.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${l(h.x-1.5)}px;top:${l(h.y-1.5)}px;width:${l(h.w+3)}px;height:${l(h.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${N(g.lubang)};z-index:0}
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
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(201,162,74,.2))}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle,#FFF2C8 0,${i.aksen} 45%,rgba(227,182,90,0) 72%)}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${n} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${n} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${n} .gm-berat::before,${n} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${n} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${n} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${t}[data-bagian=galeri]{padding-top:${W.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(201,162,74,.4),0 16px 24px -16px #000;background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${t}[data-bagian=rsvp] .sd-form{${u};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:rgba(0,0,0,.22);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(201,162,74,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.gelap}}
${t}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${u};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${u};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${t}[data-bagian=penutup]{padding-bottom:${s.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${s.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${s.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-s.w)/2}px;top:${s.atas}px;width:${s.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${s.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${l(c.x-1.5)}px;top:${l(c.y-1.5)}px;width:${l(c.w+3)}px;height:${l(c.h+3)}px;clip-path:${N(s.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${l(s.tinggi-c.y-c.h-1.5)}px;width:${l(c.w+3)}px;height:${l(c.h+3)}px;max-width:none;margin:0 0 0 ${l(c.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${N(s.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function ut(a){const n={id:a.id,bagian:pt(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>dt(a,e)+(a.panggung?`
${Ra(e,a.panggung)}`:"")},t=a.latarCss.map(e=>B(e));return{badan:n,latar:t,pasang:e=>{const o=Ba(e,n),u={rata:"tengah",lapis:[{d:"tengah",isi:t.map(m=>({g:m,x:0,y:0,w:0}))}]},g={...n,bagian:{},cadangan:[u,...Object.values(n.bagian).filter(m=>!!m),...n.cadangan]};return{...o,bagian:(m,b,h)=>{o.bagian?.(m,b,h),lt(a,m,b)},sesudah:(m,b)=>{Ka(n,m),b.gerak&&Ma(g,b),e.sesudah?.(m,b),a.panggung&&_a(m,a.panggung,b);const h=m.querySelector(".tu-isi");h&&Ta(h,{gerak:b.gerak,padaBersih:b.padaBersih,akarGulir:ka(b.opsi).akarPengamat})}}}}}function lt(a,n,t,i){if(n==="galeri"&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":st,"aria-hidden":"true"})),n==="penutup"){const e=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),o=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${w(a.penutup.g)}`})));t.prepend(e,o)}}const U=(a,n,t,i,e=18)=>r(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.4,l:6.4,d:-i*.05,k:"jh-tali",v:`--t:${i+4}px`}),ea=(a,n,t,i)=>r(n,0,i,t,{kanan:22,masuk:"mendarat",o:"50% 0%",a:1.8,l:5.4,k:"jh-tali",v:`--t:${i+4}px`}),Y=(a,n,t)=>r(n,a==="kiri"?20:0,t,22,{...a==="kanan"?{kanan:20}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),gt={ayat:[ea("kanan","janur-d",14,16)],mempelai:[U("kiri","lampu-b",22,8)],acara:[U("kiri","lampu-a",20,10)],hitungMundur:[Y("kanan","kupu-a",30)],cerita:[ea("kanan","janur-b",16,20)],galeri:[],rsvp:[U("kiri","lampu-a",20,12)],amplop:[Y("kanan","kupu-c",34)],penutup:[U("kanan","lampu-b",22,10),r("kembar-c",10,0,44,{bawah:-6,masuk:"bangkit",a:.4,l:7}),r("kendi",0,0,30,{kanan:18,bawah:-4,masuk:"bangkit"})]},mt=[r("padi-b",0,0,40,{kanan:-6,bawah:-12,masuk:"bangkit",a:.8,l:6})],H=(a,n)=>E(a,n),K=(a,n,t,i,e,o={})=>({isi:A(a),x:n,y:t,w:i,h:H(a,i),k:e,masuk:"bawah",...o}),M=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},x=(a,n,t,i,e={})=>{const o=M(n);return K(a,o.x,t,i,1,{...o.kanan!==void 0?{kanan:o.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.72",...e})},$=(a,n,t,i)=>{const e=M(n);return K(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},y=(a,n,t,i)=>{const e=M(n),o=a.startsWith("kupu");return K(a,e.x,0,i,o?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:o?"tumbuh":"jatuh",hidup:o?"kepak":"ayun"})},f=(a,n,t)=>{const i=M(n);return K(a,i.x,-l(H(a,t)*.45),t,3,{dari:"bawah",...i.kanan!==void 0?{kanan:i.kanan}:{},masuk:"tumbuh"})},j=(a,n,t,i)=>{const e=M(n),o=e.kanan===void 0;return K(a,e.x,t,i,4,{...o?{}:{kanan:e.kanan},masuk:o?"kiri":"kanan",cermin:a.startsWith("kuntul")&&o,hidup:"kepak"})},bt={...Ua,tembus:!0,kepala:".sd-kp",dunia:[{isi:A("soko"),x:-8,y:-40,w:34,h:H("soko",34),jarak:-110},{isi:A("soko"),x:0,kanan:-8,y:-40,w:34,h:H("soko",34),jarak:-110}],bagian:{ayat:[x("pohon-c",{x:2},-6,64),$("robyong",{kanan:54},-2,30),f("kembar-c",{x:12},34),j("kupu-b",{kanan:96},52,20)],mempelai:[y("lampu-c",{x:8},30,16),y("kupu-c",{kanan:34},52,18),y("janur-d",{kanan:36},78,12),x("gebyok",{kanan:6},-30,70),$("janur-c",{x:60},12,22),f("gentong",{kanan:14},42),j("kuntul-a",{x:58},46,32)],acara:[y("janur-b",{kanan:2},44,14),y("kupu-b",{kanan:4},74,18),x("pohon-b",{kanan:0},6,50),$("janur-b",{kanan:40},8,16),f("padi-b",{x:10},48),j("kupu-a",{kanan:70},60,22)],hitungMundur:[x("pohon-c",{x:0},-60,28,{dari:"bawah"}),$("robyong",{kanan:44},-2,32),f("kendi",{kanan:18},32),j("kuntul-b",{x:82},34,34)],cerita:[y("lampu-c",{kanan:30},50,16),x("gebyok",{x:4},-28,52),$("lampu-a",{kanan:60},4,20),f("kembar-c",{kanan:12},34),j("kupu-c",{x:84},56,20)],galeri:[x("pisang-a",{x:0},-76,50,{dari:"bawah"}),$("janur-d",{kanan:120},10,14),f("padi-c",{kanan:6},70),j("kuntul-a",{x:8},24,34)],rsvp:[y("janur-d",{kanan:6},40,12),y("kupu-c",{x:6},70,18),x("pohon-c",{kanan:2},-16,64),$("robyong",{x:50},-4,30),f("gentong",{x:14},40),j("kupu-a",{kanan:80},50,22)],amplop:[x("gebyok",{x:4},-30,68),$("janur-c",{kanan:60},6,22),f("kendi",{x:12},32),j("kuntul-b",{kanan:70},40,34)],penutup:[x("pohon-a",{x:0},-30,50),$("robyong",{kanan:50},-4,32),f("padi-b",{x:56},40),j("kuntul-a",{kanan:90},40,32)]}},oa=420,kt={id:"adat-joglo-hijau",warna:{latar:p.tua,kartu:"#24463A",kartu2:"#1A3428",emas:p.emas,aksen:p.emasTerang,tinta:p.krem,tintaLembut:p.kremRedup,gelap:p.gelap},tanda:{g:"tanda",w:18,h:18},tepi:gt,cadangan:[[Y("kiri","kupu-b",20)],[U("kanan","lampu-a",18,14)]],kakiGaleri:mt,berat:{g:"b-pemisah",w:oa,h:E("b-pemisah",oa),kiri:-30},bingkai:{g:"b-bingkai",ukuran:O["b-bingkai"],lubang:D["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:O["b-jendela"],lubang:D["b-jendela"],w:170,tinggi:l(E("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","soko","gebyok"],motif:"motif",panggung:bt},ht=ut(kt),k=(a,n,t,i,e,o,u,g={})=>({gbr:B(a),...n,atas:t,lebar:i,tinggi:E(a,i),lapis:e,asal:o,pangkal:u,...g}),ct=(()=>{const a={nama:"jh-janur-kupu",benda:[k("janur-d",{kiri:20},-54,16,"belakang","atas","50% 0%"),k("kupu-a",{kanan:150},-18,14,"depan","kiri","50% 50%"),k("janur-c",{kiri:190},-14,14,"depan","atas","50% 50%",{putar:14}),k("kembang-b",{kanan:-6},-46,56,"depan","kanan","100% 100%")]},n={nama:"jh-lampu-padi",benda:[k("lampu-a",{kiri:10},-56,26,"belakang","atas","50% 0%"),k("kupu-b",{kiri:150},-16,14,"depan","atas","50% 50%",{putar:-12}),k("janur-b",{kanan:130},-22,12,"depan","bawah","50% 0%"),k("padi-b",{kanan:4},-40,52,"depan","bawah","50% 100%",{tepi:!0})]},t={nama:"jh-kendi-kembang",benda:[k("kendi",{kiri:8},-44,30,"belakang","bawah","50% 100%"),k("kupu-c",{kanan:26},-34,20,"depan","kanan","50% 50%"),k("janur-c",{kiri:120},-14,12,"depan","atas","50% 50%"),k("kembang-a",{kanan:-10},-48,60,"depan","bawah","50% 100%")]};return[a,n,t,ca(a)]})();xa("adat-joglo-hijau",ct);const xt="adat-joglo-hijau",$t={id:xt,nama:"Joglo Hijau",rak:"adat",keluarga:"adat",deskripsi:"Cetak ukir hijau-emas: gapura berjanur dan sepasang kembar mayang di pagi hari. Diketuk, kita melangkah masuk ke pendopo joglo; foto kalian di bingkai oval yang digantung.",palet:{kertas:"#1E3B2F",kertas2:"#24463A",tinta:"#EFE7CF",aksen:"#C9A24A",aksen2:"#9DB59C"},huruf:"pinyon-cormorant",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},Ut=[ba($t,ht.pasang(rt()))];export{xt as ID_JOGLO,Ut as MODUL_JOGLO,$t as RESEP_JOGLO};
