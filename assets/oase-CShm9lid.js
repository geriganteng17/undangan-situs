import{b as ea}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as oa,P as ra}from"./warna-B27sBZ23.js";import{g as sa}from"./kamera-satu-CS1ZLLOW.js";import{b as pa,p as da,c as ga,g as ua}from"./hidup-lQ5FarBG.js";import{l as Q,R as s,p as la,t as B}from"./bersama-CxwtnWtH.js";import{a as ba,c as ma}from"./panggung-gulir-sh7epuNo.js";import{d as ka,t as ca,p as $a}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const v={"b-bingkai":[240,300],"b-jendela":[220,260],"b-pemisah":[420,90],"bintang-a":[20,20],"bintang-b":[20,20],"bintang-c":[22,16],"burung-a":[40,18],"burung-b":[36,22],"burung-c":[34,16],"daun-a":[90,120],"daun-b":[80,110],"daun-c":[100,90],"h-latar":[520,1100],"h-paviliun":[470,540],"h-sumur":[160,210],"kendi-a":[34,46],"kendi-b":[38,40],"kendi-c":[34,52],"kurma-a":[150,300],"kurma-b":[130,240],"kurma-c":[170,330],"lentera-a":[30,70],"lentera-b":[30,62],"lentera-c":[30,78],motif:[48,48],papan:[260,110],"pita-bukit":[834,230],"pita-jauh":[520,120],rubah:[60,64],"s-tiang":[180,760],"s-tirai":[400,120],"s-unta":[220,176],"semak-a":[50,34],"semak-b":[60,40],"semak-c":[40,30],"tamar-a":[30,54],"tamar-b":[26,46],"tamar-c":[34,60],tanda:[20,24],"tenda-a":[120,50],"tenda-b":[160,52],"tenda-c":[80,44],"tepi-ka":[40,900],"tepi-ki":[40,900],"unta-a":[100,82],"unta-b":[100,82],"unta-c":[100,82]},N={"h-paviliun":{x:140,y:190,w:190,h:250,poli:[[0,100],[0,57.4],[.3,52.2],[1.1,47],[2.6,41.9],[4.5,36.9],[7.1,32.1],[10.1,27.4],[13.6,23],[17.7,18.8],[22.1,14.8],[27,11.2],[32.3,7.8],[37.9,4.8],[43.8,2.2],[50,0],[56.2,2.2],[62.1,4.8],[67.7,7.8],[73,11.2],[77.9,14.8],[82.3,18.8],[86.4,23],[89.9,27.4],[92.9,32.1],[95.5,36.9],[97.4,41.9],[98.9,47],[99.7,52.2],[100,57.4],[100,100]]},"b-bingkai":{x:50,y:64,w:140,h:206,poli:[[0,100],[0,51.3],[.3,46.7],[1.1,42],[2.6,37.5],[4.5,33],[7.1,28.7],[10.1,24.5],[13.6,20.5],[17.7,16.8],[22.1,13.2],[27,10],[32.3,7],[37.9,4.3],[43.8,2],[50,0],[56.2,2],[62.1,4.3],[67.7,7],[73,10],[77.9,13.2],[82.3,16.8],[86.4,20.5],[89.9,24.5],[92.9,28.7],[95.5,33],[97.4,37.5],[98.9,42],[99.7,46.7],[100,51.3],[100,100]]},"b-jendela":{x:72,y:74,w:76,h:156,poli:[[0,100],[7.9,29.5],[50,0],[92.1,29.5],[100,100]]}},ha="/Program%20Files/Git/",M=a=>`tema/aset/oase/unik/${a}.svg`,k=a=>`url("${ha}${M(a)}")`,P=a=>pa(M(a)),K=(a,n)=>s(n*v[a][1]/v[a][0]);function xa(a){return Object.entries(v).map(([n,[t,i]])=>`${a} .${P(n)}{background-image:${k(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const u=(a,n,t,i,e={})=>({g:M(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),fa=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",wa=a=>K(fa(a),a.w),A=(a,n,t,i,e,o=0,l={})=>u(a,n,t,i,{o:"50% 100%",a:.7,l:e,d:o,...l}),j=(a,n,t,i,e,o=0,l={})=>u(a,n,t,i,{o:"50% 0%",a:1.4,l:e,d:o,...l}),z=(a,n,t,i,e,o=0,l=!1)=>u(a,n,t,i,{o:"50% 50%",a:3,l:e,d:o,cermin:l}),w={kertas:"#EFE2C8",tinta:"#2A2238",tembaga:"#B0602F",kartu:"#F7EEDB",tintaRedup:"#4D4160"},C={tunda:.2,lama:2.9,lengkung:"cubic-bezier(.36,.06,.64,.96)"},Z=360,E={x:-60,y:110,w:480},R=Q(N["h-paviliun"],v["h-paviliun"][0],E.x,E.y,E.w),T={x:s(R.x-1.5),y:s(R.y-1.5),w:s(R.w+3),h:s(R.h+3)},H={x:-80,y:-190,w:520},D=[{nama:"latar",geser:40,isi:[u("h-latar",H.x,H.y,H.w)]},{nama:"jauh",geser:70,isi:[u("tenda-c",6,386,56),u("tenda-a",282,390,72),A("kurma-b",58,318,40,9),A("kurma-a",314,300,44,9.6,-2),z("burung-a",40,226,24,5.4),z("burung-c",84,252,18,6,-1)]},{nama:"jauh2",geser:100,isi:[u("pita-jauh",-130,380,520)]},{nama:"tengah",geser:135,isi:[A("kurma-c",-50,196,120,10),A("kurma-a",278,226,104,9.2,-3),u("h-sumur",-6,402,106),u("tenda-b",262,452,110),j("tamar-a",300,300,18,6.6,-1)]},{nama:"paviliun",geser:170,isi:[u("h-paviliun",E.x,E.y,E.w)]},{nama:"depan",geser:230,isi:[u("kendi-a",4,506,28),u("kendi-c",30,516,22),u("kendi-b",308,512,30),u("rubah",266,504,40),A("semak-b",322,530,40,7.4),A("semak-c",-8,534,36,8,-2)]},{nama:"dekat",geser:290,isi:[j("daun-b",0,-6,84,7.4,0,{kanan:-10}),j("lentera-b",0,-4,20,5.6,-1,{kanan:62}),j("tamar-c",0,40,20,6.4,-2,{kanan:36}),j("daun-c",-10,-8,90,8.2,-1),j("lentera-a",92,-4,18,6,-2),z("bintang-a",150,44,12,4.4),z("bintang-b",234,70,12,5,-2),z("burung-b",300,196,22,5.2,-1,!0)]}],V=a=>`translate3d(${a.geser}px,0,0)`,q=(()=>{const a=s(Z*1.25),n=a+12,t=v["pita-bukit"][0];return{geser:a,sampul:n,lebar:t,y:500,h:v["pita-bukit"][1]}})(),aa={tiang:[u("s-tiang",-26,-20,172,{o:"0% 50%",a:.4,l:11})],tirai:[u("s-tirai",-20,-20,400,{o:"50% 0%",a:.2,l:12}),j("lentera-c",330,60,22,6.2,-1),z("bintang-c",316,214,18,4.6)],unta:[u("s-unta",-40,552,196,{o:"30% 100%",a:.3,l:9}),A("semak-a",120,676,50,7,-1),z("burung-c",22,470,20,5.4,-2,!0)]},F=["tiang","tirai","unta"],ya=a=>{const n=a.kanan!==void 0?360-a.kanan-a.w:a.x;return{x0:n,x1:n+a.w,y0:a.y,y1:a.y+wa(a)}},va=a=>aa[a].map(ya),Aa={tiang:1.34,tirai:1.4,unta:1.62},ta=Object.fromEntries(F.map(a=>[a,Math.max(s(Z*Aa[a]),-sa(va(a),{arah:[-1,0],skala:1,pangkal:[180,360]})[0])])),U={x:50,w:260,y:92,h:100},X={w:220},J={judul:ta.tirai,kaki:q.geser},na=(a,n)=>{const t=ua(a,n,!0);return t.setAttribute("data-fu-tetap",""),t},G={x:50,w:260,y:576,h:108},ia=a=>d("i",{class:`oag-pita oag-pita-${a}`,"aria-hidden":"true"});function ja(a,n){const t=d("div",{class:`oag-d oag-d-${a.nama}`,"data-oag-dunia":a.nama,"aria-hidden":a.nama==="paviliun"?"false":"true"});return a.nama==="paviliun"&&n&&t.append(d("div",{class:"oag-bingkai"},n)),t.append(na(`oag-g oag-g-${a.nama}`,a.isi)),t}function za(a){a.classList.add("oag-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=d("div",{class:"oag-h-teks","data-oag-teks":""});for(const p of[...a.children])if(!(p===n||p.classList.contains("sd-lk")||p.classList.contains("sd-ptk"))){if(!n&&p.querySelector(":scope > .sd-mk")){p.remove();continue}i.append(p)}const e=n&&t?d("div",{class:"oag-foto","data-oag-foto":""},n):d("div",{class:"oag-foto oag-foto--kosong","aria-hidden":"true"},d("i",{class:`oag-foto-hias ${P("kurma-b")}`}),d("i",{class:`oag-foto-lentera ${P("lentera-a")}`}));n&&!t&&n.remove();const o=D.map(p=>ja(p,e));o.splice(D.findIndex(p=>p.nama==="dekat"),0,ia("h"));const l=d("div",{class:"oag-panggung gu-lewati"},...o,i);a.prepend(d("div",{class:"oag-klip"},l),d("i",{class:"oag-ruang","aria-hidden":"true"}))}function Oa(a,n,t){a==="sampul"&&za(n)}function Sa(a){const n=`${a}.sd-m1`,t=C,i=`${t.lama}s ${t.lengkung} ${t.tunda}s both`,e=ra,o=w,l=(r,m)=>`content:"";position:absolute;left:-${r}px;right:-${r}px;top:-${m}px;bottom:-${m}px;z-index:-1;pointer-events:none;background:${k("papan")} 0 0/100% 100% no-repeat`,p={latar:0,jauh:1,jauh2:2,tengah:3,paviliun:4,depan:5,dekat:7},b={tiang:8,tirai:9,unta:11},g=q;return`
${xa(a)}
${a}{background:${o.kertas}}
${a} .sd-isi{background:${o.kertas}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* sisa resep pembuka (cincin dari tombol / bingkai garis): tidak dipakai, bukaan = kamera menyusuri kafilah */
${a} .sd-rip,${a} .sd-bk-g{display:none!important}
${a} .sd-dan{color:${o.tinta}!important}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat bergeser ke kanan) */
${a} .fu-cv{background:transparent!important}
${a} .oag-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${a} .oag-l>.oag-isi{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform}
${a} .oag-l>.oag-isi>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px}
${F.map(r=>`${a} .oag-l-${r}{z-index:${b[r]}}`).join("")}
${a} .oag-l-pita{z-index:10}
${a} .oag-teks{position:absolute;left:${U.x}px;width:${U.w}px;top:${U.y}px;height:${U.h}px;z-index:12;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.tinta}}
${a} .oag-teks::before{${l(20,16)}}
${a} .oag-teks .sd-lb{color:${o.tinta};letter-spacing:.3em}
${a} .oag-teks .sd-nm{margin-top:2px;font-size:36px;line-height:1.04;color:${o.tinta};max-width:100%}
${a} .oag-teks .sd-nm span{font-size:inherit}
${a} .oag-teks .sd-cv-tgl{margin-top:4px;color:${o.tinta}}
/* kaki Kepada: plakat tembaga (gambar), bukan kartu putih */
${a} .oag-kaki{position:absolute;left:50%;bottom:max(24px,calc(${e} + 22px));width:${X.w}px;margin-left:-${X.w/2}px;z-index:13;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.tinta};padding:14px 0 14px}
${a} .oag-kaki::before{${l(14,0)}}
${a} .oag-kaki .sd-lb{color:${o.tinta}}
${a} .oag-kaki .sd-btn{margin-top:8px;background:${o.tinta};border-color:${o.tinta};color:${o.kertas};border-radius:2px;text-shadow:none;box-shadow:3px 3px 0 ${o.tembaga}}
/* ---------- BUKAAN: SATU kamera geser ke kanan (keyframe transform saja, tanpa skala, tanpa pudar) */
${F.map(r=>`@keyframes oag-k-${r}{to{transform:translate3d(-${ta[r]}px,0,0)}}
${n} .oag-l-${r}>.oag-isi{animation:oag-k-${r} ${i}}`).join(`
`)}
@keyframes oag-k-teks{to{transform:translate3d(-${J.judul}px,0,0)}}
@keyframes oag-k-kaki{to{transform:translate3d(-${J.kaki}px,0,0)}}
${n} .oag-teks{animation:oag-k-teks ${i}}
${n} .oag-kaki{animation:oag-k-kaki ${i}}
${n} .oag-teks,${n} .oag-kaki{pointer-events:none}
${D.map(r=>`@keyframes oag-masuk-${r.nama}{from{transform:${V(r)}}}
${n} .oag-d-${r.nama}{animation:oag-masuk-${r.nama} ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .oag-d-${r.nama}{transform:${V(r)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .oag-h-teks{visibility:hidden}
/* PITA BUKIT: potongan sampul (bg 0) + lanjutan halaman 1 (bg -${g.sampul}px), geser SAMA, lengkung SAMA = satu pita */
${a} .oag-pita{position:absolute;display:block;pointer-events:none;background-image:${k("pita-bukit")};background-repeat:no-repeat;background-size:${g.lebar}px ${g.h}px}
${a} .oag-pita-s{left:-12px;top:${g.y}px;width:${g.sampul}px;height:${g.h}px;background-position:0 0}
${a} .oag-pita-h{left:0;top:${g.y}px;width:${g.lebar-g.sampul}px;height:${g.h}px;background-position:-${g.sampul}px 0;z-index:6}
@keyframes oag-k-pita{to{transform:translate3d(-${g.geser}px,0,0)}}
@keyframes oag-datang-pita{from{transform:translate3d(${g.geser}px,0,0)}}
${n} .oag-l-pita>.oag-isi{animation:oag-k-pita ${i}}
${n} .oag-pita-h{animation:oag-datang-pita ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .oag-pita-h{visibility:hidden}
/* ---------- halaman pertama */
${a} .oag-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.kertas}}
${a} .oag-hero>.oag-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .oag-hero>.oag-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .oag-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .oag-d{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform;pointer-events:none}
${D.map(r=>`${a} .oag-d-${r.nama}{z-index:${p[r.nama]}}`).join("")}
${a} .oag-d-paviliun>.fu-grup{z-index:1}
/* FOTO DI LENGKUNG RUNCING: foto = lapis sendiri DI BAWAH paviliun; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .oag-bingkai{pointer-events:auto;position:absolute;left:${T.x}px;top:${T.y}px;width:${T.w}px;height:${T.h}px;z-index:0;overflow:hidden;isolation:isolate;clip-path:${B(N["h-paviliun"])};background:${o.kertas}}
${a} .oag-foto{position:absolute;inset:0;overflow:hidden}
${a} .oag-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.kertas};opacity:1!important;transform:none!important;transition:none!important}
${a} .oag-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .oag-foto .sd-fr>img,${a} .oag-foto .sd-fr>svg{object-position:50% 30%}
${a} .oag-foto--kosong{background:${o.kertas}}
${a} .oag-foto-hias{position:absolute;left:18%;top:18%;width:64%;display:block;background-size:100% 100%}
${a} .oag-foto-lentera{position:absolute;left:44%;top:0;width:12%;display:block;background-size:100% 100%}
${a} .oag-tunggu{opacity:0}
${a} .oag-h-teks{position:absolute;left:${G.x}px;width:${G.w}px;bottom:max(${720-G.y-G.h}px,calc(${e} + 28px));min-height:${G.h}px;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.tinta}}
${a} .oag-h-teks::before{${l(22,10)}}
${a} .oag-h-teks .sd-lb{color:${o.tinta};letter-spacing:.26em}
${a} .oag-h-teks .sd-lebar{max-width:100%}
${a} .oag-h-teks .sd-nm{margin-top:2px;font-size:32px;line-height:1.04;color:${o.tinta};max-width:100%}
${a} .oag-h-teks .sd-nm span{font-size:inherit}
${a} .oag-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .oag-h-teks .sd-hero-tgl{margin-top:4px;padding:0;border:0;color:${o.tinta}}
@media (prefers-reduced-motion:reduce){${a} .oag-d,${a} .oag-l>.oag-isi,${a} .oag-teks,${a} .oag-kaki,${a} .oag-pita-h{animation:none!important}${a} .oag-tunggu{opacity:1}}`}const Ea={foto:.5,teks:.84};function Ga(a){return d("div",{class:`oag-l oag-l-${a}`,"data-lapis":a,"aria-hidden":"true"},d("div",{class:"oag-isi"},na(`oag-g oag-g-s-${a}`,aa[a])))}function _a(){return{susun:"oase-gravir-kafilah",sampul:a=>[...F.map(n=>Ga(n)),d("div",{class:"oag-l oag-l-pita","data-lapis":"pita","aria-hidden":"true"},d("div",{class:"oag-isi"},ia("s"))),d("div",{class:"sd-cv-t oag-teks"},a.label,a.nama(!1,22),a.tgl),d("div",{class:"oag-kaki"},a.kepada,a.tombol)],bagian:Oa,css:a=>`${ga(a)}${Sa(a)}`,sesudah:(a,n)=>{!n.gerak||oa()==="hemat"||(la(a,n,"[data-oag-foto-tahan]","[data-oag-teks]","oag-tunggu",Ea),da(a,n))},durasiBuka:Math.round((C.tunda+C.lama)*1e3),porsiSambung:.3}}const W={atas:92,bawah:40},La="dahan-galeri";function Ra(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","tengah"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","tengah"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Ta(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=k,o=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(${i.emas},${i.emas}) 0 50%/44px 2px no-repeat,linear-gradient(${i.emas},${i.emas}) 100% 50%/44px 2px no-repeat`,l=`background:${i.kartu};border:2px solid ${i.tinta};border-radius:2px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px ${i.tinta},5px 5px 0 ${i.aksen}`,p=a.bingkai,b=p.w/p.ukuran[0],g=s(p.ukuran[1]*b),r={x:s(p.lubang.x*b),y:s(p.lubang.y*b),w:s(p.lubang.w*b),h:s(p.lubang.h*b)},m=a.penutup,c=Q(m.lubang,m.ukuran[0],(360-m.w)/2,m.atas,m.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${k(a.motif)} 0 0/48px 48px`:""}}
${t}{--a:${i.emas};--a2:${i.tinta};--gr:${i.emas};--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.tinta};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${W.atas}px;padding-bottom:${W.bawah}px;text-shadow:none}
/* d214: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang pucat. Diwarnai kertas pasir selama akar tema terpasang. */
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
${t} .sd-btn{background:${i.tinta};border-color:${i.tinta};color:${i.kartu};border-radius:2px;text-shadow:none;box-shadow:3px 3px 0 ${i.emas}}
${t} .sd-btn--tipis{background:${i.kartu};border:2px solid ${i.tinta};color:${i.tinta};box-shadow:3px 3px 0 ${i.aksen}}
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
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${p.w}px;height:${g}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(p.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${s(r.x-1.5)}px;top:${s(r.y-1.5)}px;width:${s(r.w+3)}px;height:${s(r.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${B(p.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat poster berkontur tinta + bayang datar tembaga, rata tengah */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${l};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${l};padding:14px 18px 12px}
/* hitung mundur: foto LATAR selebar layar bertepi tinta tegas (penyela, tanpa pudar) + empat ubin plakat */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${l}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.tintaLembut};letter-spacing:.14em;text-shadow:none;opacity:1}
/* cerita: garis tinta di kiri, tiap babak bertitik tembaga */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:${i.tinta}}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 4px ${i.tinta}}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${n} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${n} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${n} .gm-berat::before,${n} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${n} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${n} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${t}[data-bagian=galeri]{padding-top:${W.atas-74}px}
/* galeri: foto LEPAS bertepi tinta + bayang datar tembaga, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 2px ${i.tinta},5px 5px 0 2px ${i.aksen};background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat poster */
${t}[data-bagian=rsvp] .sd-form{${l};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:${i.latar};border:0;border-bottom:2px solid ${i.tinta};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:2px solid ${i.tinta};border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.tinta};border-color:${i.tinta};color:${i.kartu}}
${t}[data-bagian=rsvp] .sd-step button{border:2px solid ${i.tinta};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:4px solid ${i.aksen};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${l};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${l};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai). Set foto tunggal
   (tanpa slot penutup) = lubang diisi pohon kurma, bukan jendela kosong; foto (z 1) menutupinya bila ada. */
${t}[data-bagian=penutup]{padding-bottom:${m.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${m.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${m.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-m.w)/2}px;top:${m.atas}px;width:${m.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${m.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${s(c.x-1.5)}px;top:${s(c.y-1.5)}px;width:${s(c.w+3)}px;height:${s(c.h+3)}px;clip-path:${B(m.lubang)};background:${i.kartu2} ${k("kurma-b")} 50% 100%/auto 92% no-repeat}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${s(m.tinggi-c.y-c.h-1.5)}px;width:${s(c.w+3)}px;height:${s(c.h+3)}px;max-width:none;margin:0 0 0 ${s(c.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${B(m.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Ua(a){const n={id:a.id,bagian:Ra(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>Ta(a,e)+(a.panggung?`
${ma(e,a.panggung)}`:"")},t=a.latarCss.map(e=>M(e));return{badan:n,latar:t,pasang:e=>{const o=ka(e,n),l={rata:"tengah",lapis:[{d:"tengah",isi:t.map(b=>({g:b,x:0,y:0,w:0}))}]},p={...n,bagian:{},cadangan:[l,...Object.values(n.bagian).filter(b=>!!b),...n.cadangan]};return{...o,bagian:(b,g,r)=>{o.bagian?.(b,g,r),Ba(a,b,g)},sesudah:(b,g)=>{ca(n,b),g.gerak&&$a(p,g),e.sesudah?.(b,g),a.panggung&&ba(b,a.panggung,g)}}}}}function Ba(a,n,t,i){if(n==="galeri"&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":La,"aria-hidden":"true"})),n==="penutup"){const e=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),o=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${P(a.penutup.g)}`})));t.prepend(e,o)}}const I=(a,n,t,i,e=6)=>u(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05}),O=(a,n,t)=>u(n,a==="kiri"?8:0,t,n.startsWith("bintang")?12:22,{...a==="kanan"?{kanan:8}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Ia={ayat:[I("kanan","lentera-a",16,0)],mempelai:[O("kiri","burung-a",20)],acara:[I("kiri","tamar-b",18,0)],hitungMundur:[O("kanan","bintang-a",30)],cerita:[I("kanan","lentera-c",16,0)],galeri:[],rsvp:[O("kiri","bintang-c",24)],amplop:[O("kanan","burung-c",34)],penutup:[O("kanan","bintang-b",18),u("semak-c",0,0,50,{kanan:30,bawah:6,masuk:"bangkit"})]},Na=[u("kendi-b",0,0,30,{kanan:4,bawah:-6,masuk:"tumbuh",o:"50% 100%"})],S=(a,n)=>K(a,n),_=(a,n,t,i,e,o={})=>({isi:k(a),x:n,y:t,w:i,h:S(a,i),k:e,masuk:"bawah",...o}),L=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},$=(a,n,t,i,e={})=>{const o=L(n);return _(a,o.x,t,i,1,{...o.kanan!==void 0?{kanan:o.kanan,masuk:"kanan"}:{masuk:"kiri"},...e})},h=(a,n,t,i)=>{const e=L(n);return _(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},y=(a,n,t,i)=>{const e=L(n),o=a.startsWith("burung")||a.startsWith("bintang");return _(a,e.x,0,i,o?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:o?"tumbuh":"jatuh",hidup:o?"kepak":"ayun"})},x=(a,n,t,i=.45)=>{const e=L(n);return _(a,e.x,-s(S(a,t)*i),t,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},f=(a,n,t,i)=>{const e=L(n),o=e.kanan===void 0;return _(a,e.x,t,i,4,{...o?{}:{kanan:e.kanan},masuk:o?"kiri":"kanan",hidup:"kepak"})},Pa=[{isi:k("tepi-ki"),x:-14,y:-60,w:40,h:S("tepi-ki",40),jarak:-130},{isi:k("tepi-ka"),x:0,kanan:-14,y:-60,w:40,h:S("tepi-ka",40),jarak:-190},{isi:k("semak-b"),x:-48,y:-18,dari:"bawah",w:84,h:S("semak-b",84),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:k("semak-a"),x:0,kanan:-40,y:-18,dari:"bawah",w:76,h:S("semak-a",76),jarak:-34,jarakX:8,hidup:"ayun"}],Ka={tembus:!0,kepala:".sd-kp",dunia:Pa,bagian:{ayat:[$("kurma-a",{x:6},-40,24),h("daun-a",{kanan:4},6,26),x("semak-a",{x:12},70,.55),f("burung-a",{kanan:8},52,22)],mempelai:[y("lentera-c",{x:8},30,16),y("bintang-c",{kanan:10},54,14),y("burung-b",{kanan:8},78,20),$("kendi-c",{kanan:6},-30,22),h("tamar-a",{x:6},4,18),x("semak-c",{kanan:12},70,.5),f("burung-c",{x:6},46,22)],acara:[y("daun-b",{kanan:4},44,26),y("bintang-a",{kanan:14},76,10),$("kurma-b",{kanan:6},-10,24),h("lentera-a",{x:8},0,16),x("semak-b",{x:16},70),f("burung-a",{x:8},60,22)],hitungMundur:[$("kendi-a",{x:6},-60,22,{dari:"bawah"}),h("tamar-c",{kanan:6},0,18),x("semak-a",{kanan:14},70),f("bintang-b",{x:10},34,14)],cerita:[y("lentera-b",{kanan:8},50,16),$("kurma-c",{x:6},-30,24),h("daun-c",{x:4},4,26),x("semak-c",{kanan:10},70,.55),f("burung-b",{kanan:6},56,22)],galeri:[$("kurma-a",{x:6},-90,24,{dari:"bawah"}),h("lentera-c",{kanan:8},4,16),x("semak-b",{kanan:14},64,.55),f("bintang-a",{x:8},24,12)],rsvp:[y("tamar-b",{kanan:8},40,18),y("bintang-c",{x:14},70,14),$("kendi-b",{kanan:6},-26,22),h("daun-a",{x:4},-4,26),x("semak-a",{x:12},76,.5),f("burung-c",{kanan:10},50,20)],amplop:[$("kurma-b",{x:6},-30,24),h("lentera-a",{kanan:8},4,16),x("semak-c",{x:14},64),f("bintang-b",{kanan:12},40,14)],penutup:[$("kendi-c",{x:6},-40,22),h("tamar-a",{kanan:8},-4,18),x("semak-b",{x:14},64,0),f("burung-a",{kanan:8},40,22)]}},Y=420,Da={id:"islami-oase-gravir",warna:{latar:w.kertas,kartu:w.kartu,kartu2:w.kertas,emas:w.tinta,aksen:w.tembaga,tinta:w.tinta,tintaLembut:w.tintaRedup,gelap:w.tinta},tanda:{g:"tanda",w:20,h:24},tepi:Ia,cadangan:[[O("kiri","burung-a",20)],[I("kanan","lentera-b",16,0)]],kakiGaleri:Na,berat:{g:"b-pemisah",w:Y,h:K("b-pemisah",Y),kiri:-30},bingkai:{g:"b-bingkai",ukuran:v["b-bingkai"],lubang:N["b-bingkai"],w:240},penutup:{g:"b-jendela",ukuran:v["b-jendela"],lubang:N["b-jendela"],w:220,tinggi:s(K("b-jendela",220)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","kurma-b","semak-b","motif","tepi-ki","tepi-ka","semak-a"],motif:"motif",panggung:Ka},Fa=Ua(Da),Ma="islami-oase-gravir",Ha={id:Ma,nama:"Oase Gravir",rak:"islami",keluarga:"islami",deskripsi:"Ilustrasi gravir tembaga dan cukil kayu: oase gurun saat senja, kafilah unta, pohon kurma, dan paviliun berkubah. Foto kalian di lengkung paviliun; diketuk, kamera menyusuri kafilah dari dalam tenda.",palet:{kertas:"#EFE2C8",kertas2:"#F7EEDB",tinta:"#2A2238",aksen:"#B0602F",aksen2:"#2F6B66"},huruf:"pinyon-playfair",sampul:"tengah",pola:"foto-kaca",bingkai:"lengkung",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"senja",pembuka:"buku",reveal:"kembang",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"polaroid",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},it=[ea(Ha,Fa.pasang(_a()))];export{Ma as ID_OASE_GRAVIR,it as MODUL_OASE_GRAVIR,Ha as RESEP_OASE_GRAVIR};
