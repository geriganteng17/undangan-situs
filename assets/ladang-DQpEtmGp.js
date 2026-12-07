import{b as la}from"./mesin-C1Ly7-Ff.js";import{e as g}from"./index-OlkI3yIe.js";import{m as ga,P as ua}from"./warna-B27sBZ23.js";import{K as ba,S as P,a as ca}from"./kamera-satu-CS1ZLLOW.js";import{b as ka,p as ma,c as xa,g as $a}from"./hidup-lQ5FarBG.js";import{l as ra,R as p,p as ha,t as Q}from"./bersama-CxwtnWtH.js";import{a as fa,c as wa}from"./panggung-gulir-sh7epuNo.js";import{d as ya,t as Aa,p as va}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const _={"b-bingkai":[220,300],"b-jendela":[176,214],"b-pemisah":[420,64],"bunga-a":[96,340],"bunga-b":[86,320],"bunga-c":[74,250],"daun-a":[120,90],"daun-b":[110,96],"daun-c":[90,120],"h-bukit":[540,160],"h-ladang":[560,150],"h-latar":[620,1e3],"h-pigura":[196,268],"h-truk":[470,232],"ikat-a":[44,70],"ikat-b":[36,60],"ikat-c":[52,78],"jerami-a":[118,92],"jerami-b":[84,64],"jerami-c":[128,96],kaleng:[34,46],"kelopak-a":[14,10],"kelopak-b":[12,12],"kelopak-c":[16,9],"kepala-a":[150,150],"kepala-b":[136,136],"kepala-c":[160,160],keranjang:[64,64],kincir:[44,118],"kupu-a":[24,24],"kupu-b":[24,24],"lebah-a":[22,18],"lebah-b":[20,16],motif:[48,48],orang:[50,96],"pagar-a":[210,76],"pagar-b":[190,70],"pipit-a":[34,30],"pipit-b":[34,30],"pipit-c":[34,30],"pohon-a":[40,56],"pohon-b":[54,70],"rumpun-a":[120,150],"rumpun-b":[110,140],sudut:[62,62],sulur:[40,900],tanda:[20,20]},aa={"h-pigura":{x:26,y:34,w:144,h:208},"b-bingkai":{x:30,y:52,w:160,h:218,poli:[[0,0],[100,0],[100,100],[0,100]]},"b-jendela":{x:26,y:48,w:124,h:140,poli:[[0,0],[100,0],[100,100],[0,100]]}},ja="/Program%20Files/Git/",J=a=>`tema/aset/ladang/unik/${a}.svg`,G=a=>`url("${ja}${J(a)}")`,R=a=>ka(J(a)),M=(a,n)=>p(n*_[a][1]/_[a][0]);function La(a){return Object.entries(_).map(([n,[t,i]])=>`${a} .${R(n)}{background-image:${G(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const r=(a,n,t,i,e={})=>({g:J(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),za=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Ga=a=>M(za(a),a.w),S=(a,n,t,i,e,s=0)=>r(a,n,t,i,{o:"50% 100%",a:1.4,l:e,d:s}),L={krem:"#F2E5C4",umber:"#3A2615",kuning:"#E2A62A",zaitunTua:"#4A5022"},y={x:180,y:900},Ta=10,K={tunda:ba.tunda,lama:2.86,lengkung:"cubic-bezier(.36,.06,.38,1)"},Ea="cubic-bezier(.25,.1,.75,.9)",V={x:-130,y:-140,w:620},Z={x:-110,y:358,w:470},A={x:92,y:214,w:196},B=ra(aa["h-pigura"],_["h-pigura"][0],A.x,A.y,A.w),F={x:p(B.x-1.5),y:p(B.y-1.5),w:p(B.w+3),h:p(B.h+3)},ta=[{nama:"latar",laju:.3,isi:[r("h-latar",V.x,V.y,V.w)]},{nama:"jauh",laju:.45,isi:[r("h-bukit",-90,262,540),r("kincir",22,204,44),r("pohon-a",228,250,40),r("pohon-b",290,238,54)]},{nama:"ladang",laju:.62,isi:[r("h-ladang",-100,318,560),r("orang",302,290,50,{o:"50% 100%",a:.8,l:7.6})]},{nama:"truk",laju:1,isi:[r("h-truk",Z.x,Z.y,Z.w)]},{nama:"jerami",laju:1.15,isi:[r("jerami-a",-34,500,118),r("jerami-c",262,500,128),r("pipit-a",296,476,30)]},{nama:"tinggi",laju:1.3,isi:[S("bunga-a",-36,250,96,6.4),S("bunga-b",304,278,86,7,-2),S("bunga-c",14,380,74,5.8,-1)]},{nama:"pagar",laju:1.45,isi:[r("pagar-a",-30,560,210),r("pagar-b",206,566,190),r("pipit-b",150,548,30)]},{nama:"depan",laju:1.65,isi:[S("rumpun-a",-44,584,120,7.4),S("rumpun-b",290,592,110,8,-3),r("keranjang",312,664,56),r("kaleng",6,676,32)]},{nama:"dekat",laju:1.9,isi:[r("lebah-a",64,232,20,{o:"50% 50%",a:3,l:2.6}),r("lebah-b",300,200,18,{o:"50% 50%",a:3,l:2.9,d:-1}),r("kupu-a",38,448,22,{o:"50% 50%",a:2,l:3.2}),r("kupu-b",322,420,20,{o:"50% 50%",a:2,l:3.6,d:-1}),r("pipit-c",292,168,32,{o:"50% 50%",a:1,l:4.6}),r("kelopak-b",304,136,12,{o:"50% 50%",a:3,l:5}),r("kelopak-c",212,530,16,{o:"50% 50%",a:3,l:5.4,d:-2})]}],_a=a=>p(Ta*a.laju),ia=a=>`rotate(${_a(a)}deg)`;function O(a,n,t,i=y,e=0,s=0){const o=t*Math.PI/180,[d,l]=[Math.cos(o),Math.sin(o)],[k,m]=[a-i.x,n-i.y];return[i.x+k*d-m*l+e,i.y+k*l+m*d+s]}function Sa(a,n,t=0,i=0,e=y){const s=[O(a.x0,a.y0,n,e,t,i),O(a.x1,a.y0,n,e,t,i),O(a.x0,a.y1,n,e,t,i),O(a.x1,a.y1,n,e,t,i)];return{x0:Math.min(...s.map(o=>o[0])),x1:Math.max(...s.map(o=>o[0])),y0:Math.min(...s.map(o=>o[1])),y1:Math.max(...s.map(o=>o[1]))}}const Ua=a=>a.x1<-P||a.x0>360+P||a.y1<-P||a.y0>720+P;function E(a,n,t,i=y){const e=Math.hypot(n[0],n[1])||1,[s,o]=[n[0]/e,n[1]/e];for(let d=0;d<2e3;d+=2)if(a.every(l=>Ua(Sa(l,t,s*d,o*d,i))))return[Math.round(s*d),Math.round(o*d)];return[Math.round(s*2e3),Math.round(o*2e3)]}const U={atas:[r("daun-a",-40,-30,92,{o:"0% 90%",a:1,l:6}),r("lebah-a",326,30,20,{o:"50% 50%",a:3,l:2.4}),r("kelopak-b",30,24,12,{o:"50% 50%",a:3,l:5})],kiri:[r("kepala-a",-92,192,160,{o:"20% 50%",a:1.2,l:6.8}),r("daun-c",-26,300,80,{o:"10% 100%",a:1,l:7})],kanan:[r("kepala-b",262,222,150,{o:"80% 50%",a:1.2,l:7.4,d:-2}),r("lebah-b",300,196,18,{o:"50% 50%",a:3,l:2.8})],bawah:[r("kepala-c",-66,586,150,{o:"20% 90%",a:.8,l:7.2}),r("daun-b",266,618,108,{o:"90% 90%",a:1,l:6.6}),r("daun-a",290,540,76,{o:"10% 100%",a:1,l:7}),r("kelopak-a",112,690,14,{o:"50% 50%",a:3,l:4.8})]},C=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+Ga(a)}),j=-6,H={atas:[-.35,-1],kiri:[-1,-.15],kanan:[1,.35],bawah:[-.2,1]},ea={atas:E(U.atas.map(C),H.atas,j),kiri:E(U.kiri.map(C),H.kiri,j),kanan:E(U.kanan.map(C),H.kanan,j),bawah:E(U.bawah.map(C),H.bawah,j)},Ka=["atas","kiri","kanan","bawah"],$={x:50,w:260,y:66,h:124},N={w:236},Na={x0:180-N.w/2-40,x1:180+N.w/2+40,y0:548,y1:704},Ma={x0:$.x-26,x1:$.x+$.w+26,y0:$.y-12,y1:$.y+$.h+12},T={sudut:j,judul:E([Ma],[-.3,-1],j),kaki:E([Na],[-.15,1],j)},Ra={lis:7,sudut:54},sa=(a,n)=>{const t=$a(a,n,!0);return t.setAttribute("data-fu-tetap",""),t};function pa(){return g("div",{class:"lc-bingkai","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>g("i",{class:`lc-sudut lc-sudut-${a} ${R("sudut")}`})))}const W={x:46,w:268,y:588,h:104};function Da(a,n){const t=g("div",{class:`lc-d lc-d-${a.nama}`,"data-lc-dunia":a.nama,"aria-hidden":a.nama==="truk"?"false":"true"});return a.nama==="truk"&&n&&t.append(g("div",{class:"lc-pigura"},g("div",{class:"lc-lubang"},n),g("i",{class:`lc-pigura-g ${R("h-pigura")}`,"aria-hidden":"true"}))),t.append(sa(`lc-g lc-g-${a.nama}`,a.isi)),t}function Ia(a){a.classList.add("lc-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=g("div",{class:"lc-h-teks","data-lc-teks":""});for(const o of[...a.children])if(!(o===n||o.classList.contains("sd-lk")||o.classList.contains("sd-ptk"))){if(!n&&o.querySelector(":scope > .sd-mk")){o.remove();continue}i.append(o)}const e=n&&t?g("div",{class:"lc-foto","data-lc-foto":""},n):g("div",{class:"lc-foto lc-foto--kosong","aria-hidden":"true"},g("i",{class:`lc-foto-hias ${R("keranjang")}`}));n&&!t&&n.remove();const s=g("div",{class:"lc-panggung gu-lewati"},...ta.map(o=>Da(o,e)),i,pa());a.prepend(g("div",{class:"lc-klip"},s),g("i",{class:"lc-ruang","aria-hidden":"true"}))}function Pa(a,n,t){a==="sampul"&&Ia(n)}function Ba(a){const n=`${a}.sd-m1`,t=ca(K),i=`${K.lama}s ${Ea} ${K.tunda}s both`,e=ua,s=`${y.x}px ${y.y}px`,o=L,d="text-shadow:0 0 2px rgba(242,229,196,.95),0 0 10px rgba(242,229,196,.9)",l=b=>`background:radial-gradient(closest-side,rgba(242,229,196,${b}),rgba(242,229,196,${(b*.94).toFixed(2)}) 66%,rgba(242,229,196,0))`,k=Ra,m=`left:0;right:0;top:max(0px,${e});bottom:max(0px,${e})`,c={latar:0,jauh:1,ladang:2,truk:3,jerami:4,tinggi:5,pagar:6,depan:7,dekat:8},x=`${y.x-$.x}px ${y.y-$.y}px`,da=`${y.x-(180-N.w/2)}px ${y.y-640}px`;return`
${La(a)}
${a}{background:${o.krem}}
${a} .sd-isi{background:${o.krem}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat dalam keadaan kamera miring) */
${a} .fu-cv{background:transparent!important}
${a} .lc-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${a} .lc-l{z-index:9}
${a} .lc-l>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${s};will-change:transform}
${a} .lc-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:${o.umber}}
${a} .lc-teks{position:absolute;left:${$.x}px;width:${$.w}px;top:max(${$.y}px,calc(${e} + 34px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.umber};transform-origin:${x};${d}}
${a} .lc-teks::before{content:"";position:absolute;left:-26px;right:-26px;top:-12px;bottom:-12px;z-index:-1;pointer-events:none;${l(.9)}}
${a} .lc-teks .sd-lb{color:${o.zaitunTua};letter-spacing:.3em}
${a} .lc-teks .sd-nm{margin-top:8px;font-size:31px;line-height:1.08;color:${o.umber};max-width:100%}
${a} .lc-teks .sd-nm span{font-size:inherit}
${a} .lc-teks .sd-cv-tgl{margin-top:10px;color:${o.umber}}
${a} .lc-teks::after{content:"";display:block;width:120px;height:14px;margin-top:12px;background:linear-gradient(${o.umber},${o.umber}) 0 50%/44px 2px no-repeat,linear-gradient(${o.umber},${o.umber}) 100% 50%/44px 2px no-repeat,${G("tanda")} 50% 50%/14px 14px no-repeat}
${a} .lc-kaki{position:absolute;left:50%;bottom:max(30px,calc(${e} + 26px));width:${N.w}px;margin-left:-${N.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.umber};transform-origin:${da};${d}}
${a} .lc-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-12px;bottom:-14px;z-index:-1;pointer-events:none;${l(.97)}}
${a} .lc-kaki .sd-lb{color:${o.zaitunTua}}
${a} .lc-kaki .sd-btn{margin-top:8px;background:${o.umber};border-color:${o.umber};color:${o.krem};border-radius:2px;text-shadow:none;box-shadow:3px -2px 0 ${o.kuning}}
/* bingkai cetak: satu goresan umber tebal + sudut bunga matahari (diam, milik kamera) */
${a} .lc-bingkai{position:absolute;${m};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${k.lis-3}px ${o.krem},inset 0 0 0 ${k.lis}px ${o.umber}}
${a} .lc-sudut{position:absolute;display:block;width:${k.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .lc-sudut-ki-at{left:0;top:0}
${a} .lc-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .lc-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .lc-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera BERGULING TEGAK (transform saja, tanpa pudar, tanpa tukar benda) */
${Ka.map(b=>`@keyframes lc-k-${b}{to{transform:translate3d(${ea[b][0]}px,${ea[b][1]}px,0) rotate(${j}deg)}}
${n} .lc-l-${b}>.fu-grup{animation:lc-k-${b} ${i}}`).join(`
`)}
@keyframes lc-k-teks{to{transform:translate3d(${T.judul[0]}px,${T.judul[1]}px,0) rotate(${T.sudut}deg)}}
@keyframes lc-k-kaki{to{transform:translate3d(${T.kaki[0]}px,${T.kaki[1]}px,0) rotate(${T.sudut}deg)}}
${n} .lc-teks{animation:lc-k-teks ${i}}
${n} .lc-kaki{animation:lc-k-kaki ${i}}
${n} .lc-teks,${n} .lc-kaki{pointer-events:none}
${ta.map(b=>`@keyframes lc-guling-${b.nama}{from{transform:${ia(b)}}}
${n} .lc-d-${b.nama}{animation:lc-guling-${b.nama} ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .lc-d-${b.nama}{transform:${ia(b)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .lc-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .lc-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.krem}}
${a} .lc-hero>.lc-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .lc-hero>.lc-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .lc-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .lc-d{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${s};will-change:transform;pointer-events:none}
${ta.map(b=>`${a} .lc-d-${b.nama}{z-index:${c[b.nama]}}`).join("")}
${a} .lc-pigura{position:absolute;left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${M("h-pigura",A.w)}px;z-index:0}
${a} .lc-d-truk>.fu-grup{z-index:1}
${a} .lc-pigura-g{position:absolute;inset:0;display:block;background-size:100% 100%;z-index:2}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH bingkai pigura; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .lc-lubang{position:absolute;left:${p(F.x-A.x)}px;top:${p(F.y-A.y)}px;width:${F.w}px;height:${F.h}px;z-index:1;overflow:hidden;isolation:isolate;background:${o.krem}}
${a} .lc-foto{position:absolute;inset:0;overflow:hidden}
${a} .lc-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.krem};opacity:1!important;transform:none!important;transition:none!important}
${a} .lc-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .lc-foto .sd-fr>img,${a} .lc-foto .sd-fr>svg{object-position:50% 26%}
${a} .lc-foto-hias{position:absolute;left:22%;top:30%;width:56%;display:block;background-size:100% 100%}
${a} .lc-tunggu{opacity:0}
${a} .lc-h-teks{position:absolute;left:${W.x}px;width:${W.w}px;bottom:max(${720-W.y-W.h}px,calc(${e} + 28px));z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${o.umber};${d}}
${a} .lc-h-teks::before{content:"";position:absolute;left:-40px;right:-40px;top:-22px;bottom:-18px;z-index:-1;pointer-events:none;${l(.96)}}
${a} .lc-h-teks .sd-lb{color:${o.zaitunTua};letter-spacing:.26em}
${a} .lc-h-teks .sd-lebar{max-width:100%}
${a} .lc-h-teks .sd-nm{margin-top:4px;font-size:26px;line-height:1.06;color:${o.umber};max-width:100%}
${a} .lc-h-teks .sd-nm span{font-size:inherit}
${a} .lc-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .lc-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${o.umber}}
@media (prefers-reduced-motion:reduce){${a} .lc-d,${a} .lc-l>.fu-grup,${a} .lc-teks,${a} .lc-kaki{animation:none!important}${a} .lc-tunggu{opacity:1}}`}const Fa={foto:.5,teks:.84};function Y(a){return g("div",{class:`lc-l lc-l-${a}`,"data-lapis":a,"aria-hidden":"true"},sa(`lc-g lc-g-s-${a}`,U[a]))}function Oa(){return{susun:"ladang-cetak-guling",sampul:a=>[Y("kanan"),Y("kiri"),Y("atas"),g("div",{class:"sd-cv-t lc-teks"},a.label,a.nama(!1,22),a.tgl),Y("bawah"),g("div",{class:"lc-kaki"},a.kepada,a.tombol),pa()],bagian:Pa,css:a=>`${xa(a)}${Ba(a)}`,sesudah:(a,n)=>{!n.gerak||ga()==="hemat"||(ha(a,n,"[data-lc-foto-tahan]","[data-lc-teks]","lc-tunggu",Fa),ma(a,n))},durasiBuka:Math.round((K.tunda+K.lama)*1e3),porsiSambung:.3}}const q={atas:92,bawah:40},Ca="dahan-galeri";function Ha(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","kiri"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Wa(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=G,s=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,o=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(58,38,21,.55),4px 4px 0 rgba(226,166,42,.95)`,d=a.bingkai,l=d.w/d.ukuran[0],k=p(d.ukuran[1]*l),m={x:p(d.lubang.x*l),y:p(d.lubang.y*l),w:p(d.lubang.w*l),h:p(d.lubang.h*l)},c=a.penutup,x=ra(c.lubang,c.ukuran[0],(360-c.w)/2,c.atas,c.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${G(a.motif)} 0 0/48px 48px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${n}){background:${i.latar}}
${t}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(58,38,21,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${q.atas}px;padding-bottom:${q.bawah}px;text-shadow:none}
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
${t} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.latar};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(58,38,21,.18),3px 3px 0 rgba(226,166,42,.95)}
${t} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(58,38,21,.5)}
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
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${d.w}px;height:${k}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(d.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${p(m.x-1.5)}px;top:${p(m.y-1.5)}px;width:${p(m.w+3)}px;height:${p(m.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${Q(d.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${o};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${o};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${t} .sd-hm-b span{opacity:1}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${o}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(58,38,21,.2))}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 3px ${i.emas}}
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
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(58,38,21,.4),5px 5px 0 rgba(226,166,42,.95);background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${t}[data-bagian=rsvp] .sd-form{${o};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:rgba(242,229,196,.7);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(58,38,21,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.latar}}
${t}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${o};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${o};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${t}[data-bagian=penutup]{padding-bottom:${c.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${c.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${c.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-c.w)/2}px;top:${c.atas}px;width:${c.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${c.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${p(x.x-1.5)}px;top:${p(x.y-1.5)}px;width:${p(x.w+3)}px;height:${p(x.h+3)}px;clip-path:${Q(c.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${p(c.tinggi-x.y-x.h-1.5)}px;width:${p(x.w+3)}px;height:${p(x.h+3)}px;max-width:none;margin:0 0 0 ${p(x.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${Q(c.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Ya(a){const n={id:a.id,bagian:Ha(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>Wa(a,e)+(a.panggung?`
${wa(e,a.panggung)}`:"")},t=a.latarCss.map(e=>J(e));return{badan:n,latar:t,pasang:e=>{const s=ya(e,n),o={rata:"tengah",lapis:[{d:"tengah",isi:t.map(l=>({g:l,x:0,y:0,w:0}))}]},d={...n,bagian:{},cadangan:[o,...Object.values(n.bagian).filter(l=>!!l),...n.cadangan]};return{...s,bagian:(l,k,m)=>{s.bagian?.(l,k,m),Xa(a,l,k)},sesudah:(l,k)=>{Aa(n,l),k.gerak&&va(d,k),e.sesudah?.(l,k),a.panggung&&fa(l,a.panggung,k)}}}}}function Xa(a,n,t,i){if(n==="galeri"&&t.prepend(g("i",{class:"gm-berat","data-gm-berat":Ca,"aria-hidden":"true"})),n==="penutup"){const e=g("div",{class:"gm-pn-bawah","aria-hidden":"true"},g("div",{class:"gm-pn-d"},g("i",{class:"gm-pn-isi"}))),s=g("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},g("div",{class:"gm-pn-d"},g("i",{class:`gm-pn-g ${R(a.penutup.g)}`})));t.prepend(e,s)}}const z=(a,n,t,i,e=18)=>r(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05,k:"lc-tali",v:`--t:${i+4}px`}),na=(a,n,t)=>r(n,a==="kiri"?20:0,t,22,{...a==="kanan"?{kanan:20}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Ja={ayat:[z("kanan","ikat-b",22,14)],mempelai:[z("kiri","ikat-a",24,8)],acara:[z("kiri","ikat-c",26,10)],hitungMundur:[na("kanan","lebah-a",30)],cerita:[z("kanan","ikat-a",22,12)],galeri:[],rsvp:[z("kiri","ikat-b",22,12)],amplop:[na("kanan","kupu-b",34)],penutup:[z("kanan","ikat-c",24,10),r("rumpun-b",4,0,60,{bawah:-8,masuk:"bangkit",a:.6,l:7,o:"50% 100%"}),r("keranjang",0,0,44,{kanan:18,bawah:-4,masuk:"bangkit"})]},Qa=[r("kelopak-a",0,0,16,{kanan:-2,bawah:-10,masuk:"jatuh",o:"50% 50%"})],X=(a,n)=>M(a,n),D=(a,n,t,i,e,s={})=>({isi:G(a),x:n,y:t,w:i,h:X(a,i),k:e,masuk:"bawah",...s}),I=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},h=(a,n,t,i,e={})=>{const s=I(n);return D(a,s.x,t,i,1,{...s.kanan!==void 0?{kanan:s.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.72",...e})},f=(a,n,t,i)=>{const e=I(n);return D(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},v=(a,n,t,i)=>{const e=I(n),s=!a.startsWith("ikat");return D(a,e.x,0,i,s?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:s?"tumbuh":"jatuh",hidup:s?"kepak":"ayun"})},u=(a,n,t)=>{const i=I(n);return D(a,i.x,-p(X(a,t)*.45),t,3,{dari:"bawah",...i.kanan!==void 0?{kanan:i.kanan}:{},masuk:"tumbuh"})},w=(a,n,t,i)=>{const e=I(n),s=e.kanan===void 0;return D(a,e.x,t,i,4,{...s?{}:{kanan:e.kanan},masuk:s?"kiri":"kanan",cermin:a.startsWith("pipit")&&!s,hidup:"kepak"})},Va={tembus:!0,kepala:".sd-kp",dunia:[{isi:G("sulur"),x:-12,y:-40,w:38,h:X("sulur",38),jarak:-110},{isi:G("sulur"),x:0,kanan:-12,y:-40,w:38,h:X("sulur",38),jarak:-110}],bagian:{ayat:[h("kincir",{x:4},-10,58),f("ikat-c",{kanan:40},-2,34),u("rumpun-b",{x:12},93),w("lebah-b",{kanan:96},52,18),u("pagar-b",{kanan:0},120),u("bunga-c",{kanan:34},34)],mempelai:[v("ikat-b",{x:30},28,22),v("kupu-b",{kanan:34},52,18),v("kelopak-b",{kanan:34},76,12),h("pohon-b",{kanan:6},-20,90),f("ikat-a",{x:52},12,30),u("jerami-a",{kanan:12},114),w("pipit-a",{x:86},46,30)],acara:[v("ikat-a",{kanan:4},44,22),v("lebah-a",{kanan:4},74,18),h("orang",{kanan:2},0,60),f("ikat-b",{kanan:28},6,26),u("kaleng",{x:14},51),w("kupu-a",{kanan:70},60,22),u("pagar-a",{kanan:0},116),u("bunga-a",{kanan:46},32),u("bunga-b",{kanan:20},28)],hitungMundur:[h("pohon-a",{x:0},-60,26,{dari:"bawah"}),f("ikat-c",{kanan:40},-2,30),u("keranjang",{kanan:18},84),w("pipit-b",{x:80},34,32)],cerita:[v("ikat-c",{kanan:30},50,26),h("jerami-b",{x:4},-18,54),f("ikat-a",{kanan:28},4,26),u("rumpun-a",{kanan:8},105),w("kupu-b",{x:84},56,20),u("pagar-b",{x:0},108),u("bunga-b",{x:30},30)],galeri:[h("kincir",{x:2},-80,34,{dari:"bawah"}),f("ikat-b",{kanan:14},8,24),u("jerami-c",{kanan:6},138),w("pipit-c",{x:8},24,32)],rsvp:[v("ikat-a",{kanan:6},40,24),v("kelopak-c",{x:6},70,14),h("pohon-b",{kanan:2},-16,87),f("ikat-c",{x:48},-4,30),u("kaleng",{x:14},48),w("lebah-a",{kanan:80},50,20),u("pagar-a",{kanan:0},116),u("bunga-c",{kanan:40},34),u("bunga-a",{kanan:14},28)],amplop:[h("orang",{x:4},-20,75),f("ikat-b",{kanan:60},6,24),u("rumpun-b",{x:10},87),w("pipit-a",{kanan:66},40,30)],penutup:[h("pohon-a",{x:0},-30,78),f("ikat-a",{kanan:50},-4,26),u("jerami-a",{x:50},108),w("kupu-a",{kanan:88},40,22)]}},oa=420,Za={id:"rustic-ladang-cetak",warna:{latar:L.krem,kartu:"#F8EFD6",kartu2:"#EEDDB4",emas:L.umber,aksen:L.zaitunTua,tinta:L.umber,tintaLembut:L.umber,gelap:L.umber},tanda:{g:"tanda",w:18,h:18},tepi:Ja,cadangan:[[na("kiri","kupu-b",20)],[z("kanan","ikat-b",22,14)]],kakiGaleri:Qa,berat:{g:"b-pemisah",w:oa,h:M("b-pemisah",oa),kiri:-30},bingkai:{g:"b-bingkai",ukuran:_["b-bingkai"],lubang:aa["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:_["b-jendela"],lubang:aa["b-jendela"],w:170,tinggi:p(M("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","sulur"],motif:"motif",panggung:Va},qa=Ya(Za),at="rustic-ladang-cetak",tt={id:at,nama:"Ladang Matahari Cetak",rak:"rustic",keluarga:"rustic",deskripsi:"Cetak cukil tiga warna di kertas krem: ladang bunga matahari sore, truk tua, dan gulungan jerami. Diketuk, kamera yang miring berguling tegak, dan foto kalian sudah menunggu di pigura kayu di bak truk.",palet:{kertas:"#F2E5C4",kertas2:"#F8EFD6",tinta:"#3A2615",aksen:"#4A5022",aksen2:"#E2A62A"},huruf:"playfair-kapital",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},ct=[la(tt,qa.pasang(Oa()))];export{at as ID_LADANG_CETAK,ct as MODUL_LADANG_CETAK,tt as RESEP_LADANG_CETAK};
