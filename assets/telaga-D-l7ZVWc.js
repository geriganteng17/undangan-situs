import{b as pa}from"./mesin-C1Ly7-Ff.js";import{e as l}from"./index-OlkI3yIe.js";import{m as sa,P as la}from"./warna-B27sBZ23.js";import{g as ga}from"./kamera-satu-CS1ZLLOW.js";import{b as da,p as ba,c as ua,g as ma}from"./hidup-lQ5FarBG.js";import{l as aa,R as r,p as ca,t as M}from"./bersama-CxwtnWtH.js";import{a as ka,c as ha}from"./panggung-gulir-sh7epuNo.js";import{d as $a,t as xa,p as fa}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const T={"b-bingkai":[240,300],"b-jendela":[240,280],"b-pita-a":[420,74],"b-pita-b":[420,64],"b-pita-c":[420,82],"bambu-a":[70,130],"bambu-b":[60,140],"bambu-c":[74,120],bangau:[36,64],"bintang-a":[16,16],"bintang-b":[22,22],"bintang-c":[14,14],"h-latar":[520,1100],"h-masjid":[170,150],"h-perahu":[480,470],motif:[48,48],papan:[300,130],"pelita-a":[40,34],"pelita-b":[36,34],"pelita-c":[34,36],"perahu-a":[70,40],"perahu-b":[64,44],"perahu-c":[60,46],"pita-lantai":[840,180],"pita-tepi":[520,120],"pohon-a":[110,200],"pohon-b":[100,210],"pohon-c":[110,150],"rumpun-a":[50,40],"rumpun-b":[64,56],"rumpun-c":[40,34],"s-dermaga":[270,210],"s-palang":[410,124],"s-tiang":[100,760],tanda:[20,24],"tepi-ka":[40,900],"tepi-ki":[40,900]},O={"h-perahu":{x:142,y:134,w:196,h:234,poli:[[0,100],[0,6.8],[6.3,5.5],[12.5,4.2],[18.8,3],[25,2],[31.3,1.2],[37.5,.5],[43.8,.1],[50,0],[56.3,.1],[62.5,.5],[68.8,1.2],[75,2],[81.3,3],[87.5,4.2],[93.8,5.5],[100,6.8],[100,100]]},"b-bingkai":{x:50,y:70,w:140,h:184,poli:[[100,50],[99,59.8],[96.2,69.1],[91.6,77.8],[85.4,85.4],[77.8,91.6],[69.1,96.2],[59.8,99],[50,100],[40.2,99],[30.9,96.2],[22.2,91.6],[14.6,85.4],[8.4,77.8],[3.8,69.1],[1,59.8],[0,50],[1,40.2],[3.8,30.9],[8.4,22.2],[14.6,14.6],[22.2,8.4],[30.9,3.8],[40.2,1],[50,0],[59.8,1],[69.1,3.8],[77.8,8.4],[85.4,14.6],[91.6,22.2],[96.2,30.9],[99,40.2]]},"b-jendela":{x:78,y:70,w:84,h:112,poli:[[0,100],[0,8.9],[8.3,6.6],[16.7,4.5],[25,2.6],[33.3,1.2],[41.7,.3],[50,0],[58.3,.3],[66.7,1.2],[75,2.6],[83.3,4.5],[91.7,6.6],[100,8.9],[100,100]]}},wa="/Program%20Files/Git/",J=a=>`tema/aset/telaga/unik/${a}.svg`,c=a=>`url("${wa}${J(a)}")`,H=a=>da(J(a)),R=(a,n)=>r(n*T[a][1]/T[a][0]);function ya(a){return Object.entries(T).map(([n,[t,i]])=>`${a} .${H(n)}{background-image:${c(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const m=(a,n,t,i,e={})=>({g:J(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),va=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Aa=a=>R(va(a),a.w),z=(a,n,t,i,e,o=0,d={})=>m(a,n,t,i,{o:"50% 100%",a:.6,l:e,d:o,...d}),N=(a,n,t,i,e,o=0,d={})=>m(a,n,t,i,{o:"30% 0%",a:1.4,l:e,d:o,...d}),A=(a,n,t,i,e,o=0)=>m(a,n,t,i,{o:"50% 90%",a:2.2,l:e,d:o}),E=(a,n,t,i,e,o=0)=>m(a,n,t,i,{o:"50% 50%",a:8,l:e,d:o}),y={malam:"#221A35",telaga:"#3F3C6B",kertas:"#F3EAD6",lentera:"#E8873A",kartu:"#2E2547",kertasRedup:"#D9CEB8"},Q={tunda:.2,lama:2.9,lengkung:"cubic-bezier(.36,.06,.64,.96)"},ta=360,U={x:-60,y:110,w:480},B=aa(O["h-perahu"],T["h-perahu"][0],U.x,U.y,U.w),D={x:r(B.x-1.5),y:r(B.y-1.5),w:r(B.w+3),h:r(B.h+3)},Y={x:-80,y:-260,w:520},h=430,j=548,C=[{nama:"latar",geser:40,isi:[m("h-latar",Y.x,Y.y,Y.w)]},{nama:"jauh",geser:70,isi:[m("h-masjid",250,h-85,120),z("pohon-b",-30,h-150,72,9.6,-2),z("pohon-a",16,h-116,64,10)]},{nama:"jauh2",geser:100,isi:[m("pita-tepi",-80,h-94,520)]},{nama:"tengah",geser:135,isi:[z("pohon-c",300,h-76,76,9,-3),z("pohon-a",336,h-100,54,9.8,-1),A("perahu-b",-6,h+2,46,6.4),A("perahu-a",310,h+6,52,7,-2),A("perahu-c",200,h-2,30,5.8,-1)]},{nama:"perahu",geser:170,isi:[m("h-perahu",U.x,U.y,U.w,{o:"50% 90%",a:.5,l:7.2})]},{nama:"depan",geser:230,isi:[A("pelita-a",4,j-14,36,5.2),A("pelita-b",62,j+4,26,4.6,-1),A("pelita-c",322,j-14,30,5.6,-2),m("bangau",296,j-58,30),A("pelita-a",270,j+2,24,4.8,-2),z("rumpun-b",330,j-44,44,7.4),z("rumpun-a",-14,j-30,40,8,-2)]},{nama:"dekat",geser:290,isi:[N("bambu-a",-10,-10,54,7.4,0),N("bambu-c",36,-14,46,8.2,-1),N("bambu-b",0,-8,40,6.8,-2,{kanan:-4,cermin:!0}),N("bambu-a",0,-20,36,7.8,-1,{kanan:36,cermin:!0}),E("bintang-a",120,34,14,4.2),E("bintang-b",244,60,18,5,-1),E("bintang-c",196,22,12,3.8,-2),E("bintang-a",92,118,10,4.6,-1),E("bintang-c",300,128,12,4.2,-2),E("bintang-b",30,170,14,5.2,-3)]}],V=a=>`translate3d(${a.geser}px,0,0)`,na=(()=>{const a=r(ta*1.25),n=a+12,t=T["pita-lantai"][0];return{geser:a,sampul:n,lebar:t,y:j,h:T["pita-lantai"][1]}})(),ia={palang:[m("s-palang",-20,-16,410,{o:"50% 0%",a:.2,l:12})],tiang:[m("s-tiang",-26,-24,100,{o:"0% 50%",a:.3,l:11}),E("bintang-b",96,230,16,4.4,-1)],dermaga:[m("s-dermaga",-30,478,270,{o:"30% 100%",a:.2,l:9}),N("bambu-c",300,-10,50,7.2,-1),A("pelita-c",8,560,26,5,-1),z("rumpun-c",222,512,40,8.4,-2)]},W=["palang","tiang","dermaga"],ja=a=>{const n=a.kanan!==void 0?360-a.kanan-a.w:a.x;return{x0:n,x1:n+a.w,y0:a.y,y1:a.y+Aa(a)}},Ta=a=>ia[a].map(ja),La={palang:1.34,tiang:1.42,dermaga:1.62},ea=Object.fromEntries(W.map(a=>[a,Math.max(r(ta*La[a]),-ga(Ta(a),{arah:[-1,0],skala:1,pangkal:[180,360]})[0])])),K={x:50,w:260,y:92,h:100},Z={w:220},q={judul:ea.palang,kaki:na.geser},oa=(a,n)=>{const t=ma(a,n,!0);return t.setAttribute("data-fu-tetap",""),t},G={x:50,w:260,y:576,h:108},ra=a=>l("i",{class:`tlg-pita tlg-pita-${a}`,"aria-hidden":"true"});function za(a,n){const t=l("div",{class:`tlg-d tlg-d-${a.nama}`,"data-tlg-dunia":a.nama,"aria-hidden":a.nama==="perahu"?"false":"true"});return a.nama==="perahu"&&n&&t.append(l("div",{class:"tlg-bingkai"},n)),t.append(oa(`tlg-g tlg-g-${a.nama}`,a.isi)),t}function Ea(a){a.classList.add("tlg-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=l("div",{class:"tlg-h-teks","data-tlg-teks":""});for(const s of[...a.children])if(!(s===n||s.classList.contains("sd-lk")||s.classList.contains("sd-ptk"))){if(!n&&s.querySelector(":scope > .sd-mk")){s.remove();continue}i.append(s)}const e=n&&t?l("div",{class:"tlg-foto","data-tlg-foto":""},n):l("div",{class:"tlg-foto tlg-foto--kosong","aria-hidden":"true"},l("i",{class:`tlg-foto-hias ${H("pelita-a")}`}),l("i",{class:`tlg-foto-hias2 ${H("pelita-c")}`}));n&&!t&&n.remove();const o=C.map(s=>za(s,e));o.splice(C.findIndex(s=>s.nama==="depan"),0,ra("h"));const d=l("div",{class:"tlg-panggung gu-lewati"},...o,i);a.prepend(l("div",{class:"tlg-klip"},d),l("i",{class:"tlg-ruang","aria-hidden":"true"}))}function Sa(a,n,t){a==="sampul"&&Ea(n)}function _a(a){const n=`${a}.sd-m1`,t=Q,i=`${t.lama}s ${t.lengkung} ${t.tunda}s both`,e=la,o=y,d=(p,u)=>`content:"";position:absolute;left:-${p}px;right:-${p}px;top:-${u}px;bottom:-${u}px;z-index:-1;pointer-events:none;background:${c("papan")} 0 0/100% 100% no-repeat`,s={latar:0,jauh:2,jauh2:3,tengah:4,perahu:7,depan:9,dekat:10},b={palang:9,tiang:10,dermaga:11},g=na;return`
${ya(a)}
${a}{background:${o.malam}}
${a} .sd-isi{background:${o.malam}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* sisa resep pembuka (cincin dari tombol / bingkai garis): tidak dipakai, bukaan = kamera menyusuri telaga */
${a} .sd-rip,${a} .sd-bk-g{display:none!important}
${a} .sd-dan{color:${o.kertas}!important}
${a} .tlg-teks .sd-dan,${a} .tlg-h-teks .sd-dan,${a} .tlg-kaki .sd-dan{color:${o.malam}!important}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat bergeser ke kanan) */
${a} .fu-cv{background:transparent!important}
${a} .tlg-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${a} .tlg-l>.tlg-isi{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform}
${a} .tlg-l>.tlg-isi>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px}
${W.map(p=>`${a} .tlg-l-${p}{z-index:${b[p]}}`).join("")}
${a} .tlg-l-pita{z-index:8}
${a} .tlg-teks{position:absolute;left:${K.x}px;width:${K.w}px;top:${K.y}px;height:${K.h}px;z-index:12;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.malam}}
${a} .tlg-teks::before{${d(20,16)}}
${a} .tlg-teks .sd-lb{color:${o.malam};letter-spacing:.3em}
${a} .tlg-teks .sd-nm{margin-top:2px;font-size:34px;line-height:1.04;color:${o.malam};max-width:100%}
${a} .tlg-teks .sd-nm span{font-size:inherit}
${a} .tlg-teks .sd-cv-tgl{margin-top:4px;color:${o.malam}}
/* kaki Kepada: label kertas bergunting (gambar), bukan kartu putih */
${a} .tlg-kaki{position:absolute;left:50%;bottom:max(24px,calc(${e} + 22px));width:${Z.w}px;margin-left:-${Z.w/2}px;z-index:13;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.malam};padding:14px 0 14px}
${a} .tlg-kaki::before{${d(14,0)}}
${a} .tlg-kaki .sd-lb{color:${o.malam}}
${a} .tlg-kaki .sd-btn{margin-top:8px;background:${o.malam};border-color:${o.malam};color:${o.kertas};border-radius:20px;text-shadow:none;box-shadow:0 3px 0 ${o.lentera}}
/* ---------- BUKAAN: SATU kamera geser ke kanan (keyframe transform saja, tanpa skala, tanpa pudar) */
${W.map(p=>`@keyframes tlg-k-${p}{to{transform:translate3d(-${ea[p]}px,0,0)}}
${n} .tlg-l-${p}>.tlg-isi{animation:tlg-k-${p} ${i}}`).join(`
`)}
@keyframes tlg-k-teks{to{transform:translate3d(-${q.judul}px,0,0)}}
@keyframes tlg-k-kaki{to{transform:translate3d(-${q.kaki}px,0,0)}}
${n} .tlg-teks{animation:tlg-k-teks ${i}}
${n} .tlg-kaki{animation:tlg-k-kaki ${i}}
${n} .tlg-teks,${n} .tlg-kaki{pointer-events:none}
${C.map(p=>`@keyframes tlg-masuk-${p.nama}{from{transform:${V(p)}}}
${n} .tlg-d-${p.nama}{animation:tlg-masuk-${p.nama} ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .tlg-d-${p.nama}{transform:${V(p)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .tlg-h-teks{visibility:hidden}
/* PITA AIR: potongan sampul (bg 0) + lanjutan halaman 1 (bg -${g.sampul}px), geser SAMA, lengkung SAMA = satu pita */
${a} .tlg-pita{position:absolute;display:block;pointer-events:none;background-image:${c("pita-lantai")};background-repeat:no-repeat;background-size:${g.lebar}px ${g.h}px}
${a} .tlg-pita-s{left:-12px;top:${g.y}px;width:${g.sampul}px;height:${g.h}px;background-position:0 0}
${a} .tlg-pita-h{left:0;top:${g.y}px;width:${g.lebar-g.sampul}px;height:${g.h}px;background-position:-${g.sampul}px 0;z-index:8}
@keyframes tlg-k-pita{to{transform:translate3d(-${g.geser}px,0,0)}}
@keyframes tlg-datang-pita{from{transform:translate3d(${g.geser}px,0,0)}}
${n} .tlg-l-pita>.tlg-isi{animation:tlg-k-pita ${i}}
${n} .tlg-pita-h{animation:tlg-datang-pita ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .tlg-pita-h{visibility:hidden}
/* ---------- halaman pertama */
${a} .tlg-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.malam}}
${a} .tlg-hero>.tlg-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .tlg-hero>.tlg-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .tlg-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%;overflow:hidden}
${a} .tlg-d{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform;pointer-events:none}
${C.map(p=>`${a} .tlg-d-${p.nama}{z-index:${s[p.nama]}}`).join("")}
${a} .tlg-d-perahu>.fu-grup{z-index:1}
/* FOTO DI JENDELA RUMAH PERAHU: foto = lapis sendiri DI BAWAH gambar perahu; kotak foto = kotak lubang + 1,5 px */
${a} .tlg-bingkai{pointer-events:auto;position:absolute;left:${D.x}px;top:${D.y}px;width:${D.w}px;height:${D.h}px;z-index:0;overflow:hidden;isolation:isolate;clip-path:${M(O["h-perahu"])};background:${o.telaga}}
${a} .tlg-foto{position:absolute;inset:0;overflow:hidden}
${a} .tlg-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.telaga};opacity:1!important;transform:none!important;transition:none!important}
${a} .tlg-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .tlg-foto .sd-fr>img,${a} .tlg-foto .sd-fr>svg{object-position:50% 30%}
${a} .tlg-foto--kosong{background:${o.telaga}}
${a} .tlg-foto-hias{position:absolute;left:22%;top:56%;width:26%;display:block;background-size:100% 100%}
${a} .tlg-foto-hias2{position:absolute;left:56%;top:58%;width:22%;display:block;background-size:100% 100%}
${a} .tlg-tunggu{opacity:0}
${a} .tlg-h-teks{position:absolute;left:${G.x}px;width:${G.w}px;bottom:max(${720-G.y-G.h}px,calc(${e} + 28px));min-height:${G.h}px;z-index:12;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.malam}}
${a} .tlg-h-teks::before{${d(22,10)}}
${a} .tlg-h-teks .sd-lb{color:${o.malam};letter-spacing:.26em}
${a} .tlg-h-teks .sd-lebar{max-width:100%}
${a} .tlg-h-teks .sd-nm{margin-top:2px;font-size:30px;line-height:1.04;color:${o.malam};max-width:100%}
${a} .tlg-h-teks .sd-nm span{font-size:inherit}
${a} .tlg-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .tlg-h-teks .sd-hero-tgl{margin-top:4px;padding:0;border:0;color:${o.malam}}
@media (prefers-reduced-motion:reduce){${a} .tlg-d,${a} .tlg-l>.tlg-isi,${a} .tlg-teks,${a} .tlg-kaki,${a} .tlg-pita-h{animation:none!important}${a} .tlg-tunggu{opacity:1}}`}const Ra={foto:.5,teks:.84};function Ua(a){return l("div",{class:`tlg-l tlg-l-${a}`,"data-lapis":a,"aria-hidden":"true"},l("div",{class:"tlg-isi"},oa(`tlg-g tlg-g-s-${a}`,ia[a])))}function Ga(){return{susun:"telaga-lentera-dermaga",sampul:a=>[...W.map(n=>Ua(n)),l("div",{class:"tlg-l tlg-l-pita","data-lapis":"pita","aria-hidden":"true"},l("div",{class:"tlg-isi"},ra("s"))),l("div",{class:"sd-cv-t tlg-teks"},a.label,a.nama(!1,22),a.tgl),l("div",{class:"tlg-kaki"},a.kepada,a.tombol)],bagian:Sa,css:a=>`${ua(a)}${_a(a)}`,sesudah:(a,n)=>{!n.gerak||sa()==="hemat"||(ca(a,n,"[data-tlg-foto-tahan]","[data-tlg-teks]","tlg-tunggu",Ra),ba(a,n))},durasiBuka:Math.round((Q.tunda+Q.lama)*1e3),porsiSambung:.3}}const X={atas:92,bawah:40};function Na(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","tengah"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","tengah"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Pa(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=c,o=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(${i.emas},${i.emas}) 0 50%/44px 2px no-repeat,linear-gradient(${i.emas},${i.emas}) 100% 50%/44px 2px no-repeat`,d=`background:${i.kartu};border:2px solid ${i.tinta};border-radius:14px;box-shadow:5px 5px 0 ${i.aksen}`,s=a.bingkai,b=s.w/s.ukuran[0],g=r(s.ukuran[1]*b),p={x:r(s.lubang.x*b),y:r(s.lubang.y*b),w:r(s.lubang.w*b),h:r(s.lubang.h*b)},u=a.penutup,k=aa(u.lubang,u.ukuran[0],(360-u.w)/2,u.atas,u.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${c(a.motif)} 0 0/48px 48px`:""}}
${t}{--a:${i.emas};--a2:${i.tinta};--gr:${i.emas};--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.tinta};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${X.atas}px;padding-bottom:${X.bawah}px;text-shadow:none}
/* d214: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang pucat. Diwarnai malam selama akar tema terpasang. */
html:has(${n}){background:${i.latar}}
/* d214 (bug Ringin, tinggi 0 px): panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi. */
${t}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${t}::before{display:none}
${t} .sd-lk-pita{display:none!important}
${t} .sd-lb{color:${i.tinta};letter-spacing:.22em}
${t} .sd-h2,${t} .sd-nm,${t} .sd-org-n{color:${i.tinta}}
${t} .sd-bd,${t} .sd-it{color:${i.tintaLembut}}
${t} .sd-kp>svg{display:none}
${t} .sd-kp::before{${o};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${i.tinta};border-color:${i.tinta};color:${i.kartu};border-radius:20px;text-shadow:none;box-shadow:0 3px 0 ${i.aksen}}
${t} .sd-btn--tipis{background:${i.kartu};border:2px solid ${i.tinta};border-radius:20px;color:${i.tinta};box-shadow:0 3px 0 ${i.aksen}}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${o};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.tinta}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${s.w}px;height:${g}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(s.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${r(p.x-1.5)}px;top:${r(p.y-1.5)}px;width:${r(p.w+3)}px;height:${r(p.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${M(s.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat lembar bertepi krem + bayang lembar nila, rata tengah */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${d};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${d};padding:14px 18px 12px}
/* hitung mundur: foto LATAR selebar layar bertepi tinta tegas (penyela, tanpa pudar) + empat ubin plakat */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${d}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.tintaLembut};letter-spacing:.14em;text-shadow:none;opacity:1}
/* cerita: garis tinta di kiri, tiap babak bertitik nila */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:${i.tinta}}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 4px ${i.tinta}}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* PITA HIAS: benda selebar layar di kepala 3 bagian saja, di aliran (tulisan tidak menimpanya); batas lain = jeda tenang */
${n} .gm-berat{position:relative;display:block;margin:0 0 26px;max-width:none;pointer-events:none;z-index:1;background:0 0/100% 100% no-repeat}
${a.pita.map(L=>`${t}[data-bagian=${L.bagian}]>.gm-berat{width:${L.w}px;height:${L.h}px;margin-left:${L.kiri}px;background-image:${e(L.g)}}${t}[data-bagian=${L.bagian}]{padding-top:${X.atas-L.h+8}px}`).join(`
`)}
/* galeri: foto LEPAS bertepi krem + bayang lembar nila, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:10px;box-shadow:0 0 0 2px ${i.tinta},5px 5px 0 2px ${i.aksen};background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat poster */
${t}[data-bagian=rsvp] .sd-form{${d};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:${i.latar};border:0;border-bottom:2px solid ${i.tinta};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:2px solid ${i.tinta};border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.tinta};border-color:${i.tinta};color:${i.kartu}}
${t}[data-bagian=rsvp] .sd-step button{border:2px solid ${i.tinta};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:4px solid ${i.aksen};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${d};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${d};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai). Set foto tunggal
   (tanpa slot penutup) = jendela diisi dua pelita apung, bukan jendela kosong; foto (z 1) menutupinya bila ada. */
${t}[data-bagian=penutup]{padding-bottom:${u.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${u.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${u.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-u.w)/2}px;top:${u.atas}px;width:${u.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${u.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${r(k.x-1.5)}px;top:${r(k.y-1.5)}px;width:${r(k.w+3)}px;height:${r(k.h+3)}px;clip-path:${M(u.lubang)};background:${c("pelita-a")} 30% 100%/auto 70% no-repeat,${c("pelita-c")} 72% 100%/auto 64% no-repeat,${i.kartu2}}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${r(u.tinggi-k.y-k.h-1.5)}px;width:${r(k.w+3)}px;height:${r(k.h+3)}px;max-width:none;margin:0 0 0 ${r(k.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${M(u.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Ia(a){const n={id:a.id,bagian:Na(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>Pa(a,e)+(a.panggung?`
${ha(e,a.panggung)}`:"")},t=a.latarCss.map(e=>J(e));return{badan:n,latar:t,pasang:e=>{const o=$a(e,n),d={rata:"tengah",lapis:[{d:"tengah",isi:t.map(b=>({g:b,x:0,y:0,w:0}))}]},s={...n,bagian:{},cadangan:[d,...Object.values(n.bagian).filter(b=>!!b),...n.cadangan]};return{...o,bagian:(b,g,p)=>{o.bagian?.(b,g,p),Ba(a,b,g)},sesudah:(b,g)=>{xa(n,b),g.gerak&&fa(s,g),e.sesudah?.(b,g),a.panggung&&ka(b,a.panggung,g)}}}}}function Ba(a,n,t,i){if(a.pita.find(o=>o.bagian===n)&&t.prepend(l("i",{class:"gm-berat","data-gm-berat":`pita-${n}`,"aria-hidden":"true"})),n==="penutup"){const o=l("div",{class:"gm-pn-bawah","aria-hidden":"true"},l("div",{class:"gm-pn-d"},l("i",{class:"gm-pn-isi"}))),d=l("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},l("div",{class:"gm-pn-d"},l("i",{class:`gm-pn-g ${H(a.penutup.g)}`})));t.prepend(o,d)}}const F=(a,n,t,i,e=6)=>m(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05}),S=(a,n,t)=>m(n,a==="kiri"?8:0,t,n==="bintang-b"?16:12,{...a==="kanan"?{kanan:8}:{},masuk:"mekar",o:"50% 0%",a:2,l:3.4}),Da={ayat:[F("kanan","bambu-b",20,0)],mempelai:[S("kiri","bintang-a",20)],acara:[F("kiri","bambu-c",22,0)],hitungMundur:[S("kanan","bintang-b",30)],cerita:[F("kanan","bambu-a",20,0)],galeri:[],rsvp:[S("kiri","bintang-c",24)],amplop:[S("kanan","bintang-a",34)],penutup:[S("kanan","bintang-b",18),m("rumpun-c",0,0,50,{kanan:30,bawah:6,masuk:"bangkit"})]},Ka=[m("pelita-b",0,0,30,{kanan:4,bawah:-6,masuk:"tumbuh",o:"50% 100%"})],_=(a,n)=>R(a,n),P=(a,n,t,i,e,o={})=>({isi:c(a),x:n,y:t,w:i,h:_(a,i),k:e,masuk:"bawah",...o}),I=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},$=(a,n,t,i,e={})=>{const o=I(n);return P(a,o.x,t,i,1,{...o.kanan!==void 0?{kanan:o.kanan,masuk:"kanan"}:{masuk:"kiri"},...e})},x=(a,n,t,i)=>{const e=I(n);return P(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},v=(a,n,t,i)=>{const e=I(n),o=a.startsWith("bintang");return P(a,e.x,0,i,o?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},f=(a,n,t,i=.45)=>{const e=I(n);return P(a,e.x,-r(_(a,t)*i),t,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},w=(a,n,t,i)=>{const e=I(n),o=e.kanan===void 0;return P(a,e.x,t,i,4,{...o?{}:{kanan:e.kanan},masuk:"jatuh",hidup:"ayun"})},Ma=[{isi:c("tepi-ki"),x:-14,y:-60,w:40,h:_("tepi-ki",40),jarak:-130},{isi:c("tepi-ka"),x:0,kanan:-14,y:-60,w:40,h:_("tepi-ka",40),jarak:-190},{isi:c("rumpun-b"),x:-48,y:-18,dari:"bawah",w:84,h:_("rumpun-b",84),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:c("rumpun-a"),x:0,kanan:-40,y:-18,dari:"bawah",w:76,h:_("rumpun-a",76),jarak:-34,jarakX:8,hidup:"ayun"}],Fa={tembus:!0,kepala:".sd-kp",dunia:Ma,bagian:{ayat:[$("perahu-a",{x:6},-60,26),x("bambu-a",{kanan:4},6,26),f("rumpun-a",{x:12},70,.55),w("bintang-a",{kanan:10},52,10)],mempelai:[v("bambu-c",{x:2},30,20),v("bintang-c",{kanan:10},54,12),v("bintang-a",{kanan:12},78,10),$("perahu-c",{kanan:6},-30,22),x("bambu-b",{x:6},4,22),f("rumpun-c",{kanan:12},70,.5),w("bintang-b",{x:8},46,16)],acara:[v("bambu-b",{kanan:4},44,24),v("bintang-a",{kanan:14},76,10),$("bangau",{kanan:6},-10,20),x("bambu-a",{x:6},0,24),f("rumpun-b",{x:16},70),w("bintang-c",{x:10},60,12)],hitungMundur:[$("pelita-a",{x:6},-60,24,{dari:"bawah"}),x("bambu-c",{kanan:6},0,24),f("rumpun-a",{kanan:14},70),w("bintang-a",{x:12},34,10)],cerita:[v("bintang-b",{kanan:8},50,16),$("pelita-b",{x:6},-30,22),x("bambu-b",{x:4},4,22),f("rumpun-c",{kanan:10},70,.55),w("bintang-c",{kanan:8},56,12)],galeri:[$("perahu-b",{x:4},-90,26,{dari:"bawah"}),x("bambu-c",{kanan:6},4,24),f("rumpun-b",{kanan:14},64,.55),w("bintang-a",{x:10},24,10)],rsvp:[v("bambu-a",{kanan:6},40,24),v("bintang-b",{x:12},70,16),$("pelita-b",{kanan:6},-26,24),x("bambu-b",{x:4},-4,22),f("rumpun-a",{x:12},76,.5),w("bintang-c",{kanan:10},50,12)],amplop:[$("pelita-c",{x:4},-30,24),x("bambu-a",{kanan:6},4,24),f("rumpun-c",{x:14},64),w("bintang-b",{kanan:12},40,16)],penutup:[$("perahu-a",{x:6},-40,26),x("bambu-c",{kanan:6},-4,24),f("rumpun-b",{x:14},64,0),w("bintang-a",{kanan:10},40,10)]}},Oa=[{bagian:"mempelai",g:"b-pita-a",w:420,h:r(R("b-pita-a",420)),kiri:-30},{bagian:"galeri",g:"b-pita-b",w:420,h:r(R("b-pita-b",420)),kiri:-30},{bagian:"rsvp",g:"b-pita-c",w:420,h:r(R("b-pita-c",420)),kiri:-30}],Ha={id:"islami-telaga-lentera",warna:{latar:y.malam,kartu:y.kartu,kartu2:y.telaga,emas:y.lentera,aksen:y.telaga,tinta:y.kertas,tintaLembut:y.kertasRedup,gelap:y.malam},tanda:{g:"tanda",w:20,h:24},tepi:Da,cadangan:[[S("kiri","bintang-a",20)],[F("kanan","bambu-b",20,0)]],kakiGaleri:Ka,pita:Oa,bingkai:{g:"b-bingkai",ukuran:T["b-bingkai"],lubang:O["b-bingkai"],w:240},penutup:{g:"b-jendela",ukuran:T["b-jendela"],lubang:O["b-jendela"],w:240,tinggi:r(R("b-jendela",240)+6),atas:0},latarCss:["tanda","b-pita-a","b-pita-b","b-pita-c","b-bingkai","b-jendela","bangau","pelita-c","motif","tepi-ki","tepi-ka","rumpun-a","rumpun-b"],motif:"motif",panggung:Fa},Ca=Ia(Ha),Wa="islami-telaga-lentera",Ja={id:Wa,nama:"Telaga Lentera",rak:"islami",keluarga:"islami",deskripsi:"Ilustrasi kertas potong berlapis: telaga malam, dermaga bambu, pelita apung, dan perahu kajang berlentera. Foto kalian di jendela rumah perahu; diketuk, kamera menyusuri telaga dari dermaga.",palet:{kertas:"#221A35",kertas2:"#2E2547",tinta:"#F3EAD6",aksen:"#E8873A",aksen2:"#7D76AA"},huruf:"cormorant-miring",sampul:"tengah",pola:"foto-kaca",bingkai:"lengkung",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"senja",pembuka:"lingkar",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"zigzag",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},rt=[pa(Ja,Ca.pasang(Ga()))];export{Wa as ID_TELAGA_LENTERA,rt as MODUL_TELAGA_LENTERA,Ja as RESEP_TELAGA_LENTERA};
