import{b as ra}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as sa,P as pa}from"./warna-B27sBZ23.js";import{K as da,g as M,a as ma}from"./kamera-satu-CS1ZLLOW.js";import{b as ua,p as ga,c as la,g as ba}from"./hidup-lQ5FarBG.js";import{l as ta,R as p,p as ca,t as P}from"./bersama-CxwtnWtH.js";import{a as ka,c as xa}from"./panggung-gulir-sh7epuNo.js";import{d as $a,t as ha,p as fa}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const S={"b-bingkai":[240,300],"b-jendela":[220,260],"b-pemisah":[420,90],"burung-a":[34,16],"burung-b":[30,18],"burung-c":[36,14],"capung-a":[30,24],"capung-b":[26,22],"capung-c":[32,26],"cemara-a":[32,112],"cemara-b":[34,124],"cemara-c":[34,116],"guci-a":[44,112],"guci-b":[44,112],"guci-c":[44,112],"h-latar":[620,1100],"h-mancur":[480,720],"helai-a":[16,10],"helai-b":[14,12],"helai-c":[16,12],"juntai-a":[50,70],"juntai-b":[46,66],"juntai-c":[54,74],kolam:[520,200],motif:[48,48],"pagar-a":[90,40],"pagar-b":[120,44],"pagar-c":[70,36],papan:[300,140],"s-gerbang":[400,210],"s-pohon":[150,600],"s-tirai":[400,44],"semak-a":[120,80],"semak-b":[150,90],"semak-c":[100,70],tanda:[20,24],"tepi-ka":[40,900],"tepi-ki":[40,900],"teratai-a":[40,26],"teratai-b":[34,22],"teratai-c":[44,28],"tetes-a":[10,14],"tetes-b":[8,12],"tetes-c":[12,14]},C={"h-mancur":{x:156,y:144,w:168,h:212,poli:[[50,0],[59.8,1],[69.1,3.8],[77.8,8.4],[85.4,14.6],[91.6,22.2],[96.2,30.9],[99,40.2],[100,50],[99,59.8],[96.2,69.1],[91.6,77.8],[85.4,85.4],[77.8,91.6],[69.1,96.2],[59.8,99],[50,100],[40.2,99],[30.9,96.2],[22.2,91.6],[14.6,85.4],[8.4,77.8],[3.8,69.1],[1,59.8],[0,50],[1,40.2],[3.8,30.9],[8.4,22.2],[14.6,14.6],[22.2,8.4],[30.9,3.8],[40.2,1]]},"b-bingkai":{x:46,y:46,w:148,h:196,poli:[[50,0],[59.8,1],[69.1,3.8],[77.8,8.4],[85.4,14.6],[91.6,22.2],[96.2,30.9],[99,40.2],[100,50],[99,59.8],[96.2,69.1],[91.6,77.8],[85.4,85.4],[77.8,91.6],[69.1,96.2],[59.8,99],[50,100],[40.2,99],[30.9,96.2],[22.2,91.6],[14.6,85.4],[8.4,77.8],[3.8,69.1],[1,59.8],[0,50],[1,40.2],[3.8,30.9],[8.4,22.2],[14.6,14.6],[22.2,8.4],[30.9,3.8],[40.2,1]]},"b-jendela":{x:66,y:34,w:88,h:110,poli:[[50,0],[59.8,1],[69.1,3.8],[77.8,8.4],[85.4,14.6],[91.6,22.2],[96.2,30.9],[99,40.2],[100,50],[99,59.8],[96.2,69.1],[91.6,77.8],[85.4,85.4],[77.8,91.6],[69.1,96.2],[59.8,99],[50,100],[40.2,99],[30.9,96.2],[22.2,91.6],[14.6,85.4],[8.4,77.8],[3.8,69.1],[1,59.8],[0,50],[1,40.2],[3.8,30.9],[8.4,22.2],[14.6,14.6],[22.2,8.4],[30.9,3.8],[40.2,1]]}},wa="/Program%20Files/Git/",J=a=>`tema/aset/mancur/unik/${a}.svg`,k=a=>`url("${wa}${J(a)}")`,H=a=>ua(J(a)),W=(a,n)=>p(n*S[a][1]/S[a][0]);function ya(a){return Object.entries(S).map(([n,[t,i]])=>`${a} .${H(n)}{background-image:${k(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const m=(a,n,t,i,e={})=>({g:J(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),va=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Aa=a=>W(va(a),a.w),A=(a,n,t,i,e,r=0,o={})=>m(a,n,t,i,{o:"50% 100%",a:.8,l:e,d:r,...o}),b=(a,n,t,i,e,r=0,o=!1)=>m(a,n,t,i,{o:"50% 50%",a:3,l:e,d:r,cermin:o}),v={krem:"#F2EEE1",biru:"#34505F",mint:"#A3D2BC",kartu:"#F9F7EE",biruRedup:"#476472"},U={tunda:da.tunda,lama:2.86,lengkung:"cubic-bezier(.36,.06,.38,1)"},ja="cubic-bezier(.25,.1,.75,.9)",na=1.2,R={x:-60,y:0,w:480},T=ta(C["h-mancur"],S["h-mancur"][0],R.x,R.y,R.w),G={x:p(T.x-1.5),y:p(T.y-1.5),w:p(T.w+3),h:p(T.h+3)},z={x:p(T.x+T.w/2),y:p(T.y+T.h/2)},Y={x:-130,y:-190,w:620},V=[{nama:"latar",skala:.97,geser:60,isi:[m("h-latar",Y.x,Y.y,Y.w)]},{nama:"jauh",skala:.96,geser:90,isi:[A("cemara-a",18,318,30,9),A("cemara-c",54,342,24,10,-1),A("cemara-b",306,306,34,9.6,-2),b("burung-a",266,120,26,5.4),b("burung-b",300,158,20,6,-1,!0),b("burung-c",40,92,26,5.8,-2)]},{nama:"jauh2",skala:.95,geser:120,isi:[m("pagar-a",-8,412,96),m("pagar-b",262,410,106),A("guci-a",6,352,36,8.4),A("guci-c",318,350,36,8.8,-2)]},{nama:"tengah",skala:.94,geser:150,isi:[A("semak-a",-28,462,120,8),A("semak-b",262,456,140,8.6,-3),A("cemara-b",-6,360,40,9.2,-1)]},{nama:"mancur",skala:.92,geser:190,isi:[m("h-mancur",R.x,R.y,R.w)]},{nama:"kolam",skala:.9,geser:250,isi:[m("kolam",-80,562,520)]},{nama:"dekat",skala:.88,geser:290,isi:[m("juntai-a",-6,-4,70,{o:"50% 0%",a:.8,l:7}),m("juntai-c",0,-4,74,{kanan:-6,cermin:!0,o:"50% 0%",a:.8,l:7.6,d:-2}),b("capung-a",30,500,24,4.6),b("capung-c",306,462,24,5.2,-1,!0),b("tetes-a",96,470,9,3.6,-1),b("tetes-c",262,478,10,4,-2),b("helai-a",286,150,16,6.4,-1),m("teratai-a",6,616,40,{o:"50% 50%",a:.6,l:6}),m("teratai-c",0,622,44,{kanan:6,o:"50% 50%",a:.6,l:6.8,d:-2})]}],Z=a=>`translate3d(0,${a.geser}px,0) scale(${a.skala})`,ia={atas:[m("s-tirai",-20,-22,400,{o:"50% 0%",a:.4,l:10})],kiri:[m("s-pohon",-40,140,150,{o:"0% 100%",a:.3,l:11}),b("capung-b",14,150,20,4.4)],kanan:[m("s-pohon",0,140,150,{kanan:-40,cermin:!0,o:"100% 100%",a:.3,l:11.6,d:-2}),{...b("burung-a",0,160,24,5,-1,!0),kanan:16}],bawah:[m("s-gerbang",-20,512,400,{o:"50% 100%",a:.2,l:9}),b("helai-b",40,506,14,6),b("helai-c",310,500,14,6.6,-2)]},Ta=a=>{const n=a.kanan!==void 0?360-a.kanan-a.w:a.x;return{x0:n,x1:n+a.w,y0:a.y,y1:a.y+Aa(a)}},I=a=>ia[a].map(Ta),B={atas:[0,-1],kiri:[-1,-.3],kanan:[1,-.3],bawah:[0,1]},F=(a,n=na)=>({arah:a,skala:n,pangkal:[z.x,z.y]}),q={atas:M(I("atas"),F(B.atas)),kiri:M(I("kiri"),F(B.kiri)),kanan:M(I("kanan"),F(B.kanan)),bawah:M(I("bawah"),F(B.bawah))},ea=["atas","kiri","kanan","bawah"],c={x:50,w:260,y:36,h:104},X={w:220},za={x0:180-X.w/2-16,x1:180+X.w/2+16,y0:580,y1:704},_a={x0:c.x-20,x1:c.x+c.w+20,y0:c.y-16,y1:c.y+c.h+16},O={judul:M([_a],{arah:[0,-1],skala:1,pangkal:[z.x,z.y]}),kaki:M([za],{arah:[0,1],skala:1,pangkal:[z.x,z.y]})},oa=(a,n)=>{const t=ba(a,n,!0);return t.setAttribute("data-fu-tetap",""),t},L={x:50,w:260,y:572,h:112};function Ma(a,n){const t=d("div",{class:`tam-d tam-d-${a.nama}`,"data-tam-dunia":a.nama,"aria-hidden":a.nama==="mancur"?"false":"true"});return a.nama==="mancur"&&n&&t.append(d("div",{class:"tam-bingkai"},n)),t.append(oa(`tam-g tam-g-${a.nama}`,a.isi)),t}function Ea(a){a.classList.add("tam-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=d("div",{class:"tam-h-teks","data-tam-teks":""});for(const o of[...a.children])if(!(o===n||o.classList.contains("sd-lk")||o.classList.contains("sd-ptk"))){if(!n&&o.querySelector(":scope > .sd-mk")){o.remove();continue}i.append(o)}const e=n&&t?d("div",{class:"tam-foto","data-tam-foto":""},n):d("div",{class:"tam-foto tam-foto--kosong","aria-hidden":"true"},d("i",{class:`tam-foto-hias ${H("semak-b")}`}),d("i",{class:`tam-foto-capung ${H("capung-a")}`}));n&&!t&&n.remove();const r=d("div",{class:"tam-panggung gu-lewati"},...V.map(o=>Ma(o,e)),i);a.prepend(d("div",{class:"tam-klip"},r),d("i",{class:"tam-ruang","aria-hidden":"true"}))}function Ra(a,n,t){a==="sampul"&&Ea(n)}function Sa(a){const n=`${a}.sd-m1`,t=ma(U),i=`${U.lama}s ${ja} ${U.tunda}s both`,e=pa,r=`${z.x}px ${z.y}px`,o=v,g=(s,x)=>`content:"";position:absolute;left:-${s}px;right:-${s}px;top:-${x}px;bottom:-${x}px;z-index:-1;pointer-events:none;background:${k("papan")} 0 0/100% 100% no-repeat`,u={latar:0,jauh:1,jauh2:2,tengah:3,mancur:4,kolam:5,dekat:6};return`
${ya(a)}
${a}{background:${o.krem}}
${a} .sd-isi{background:${o.krem}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* sisa resep pembuka (cincin dari tombol / bingkai garis): tidak dipakai, bukaan = kamera menunduk ke kolam */
${a} .sd-rip,${a} .sd-bk-g{display:none!important}
${a} .sd-dan{color:${o.biru}!important}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat lebih rendah karena kamera menengadah) */
${a} .fu-cv{background:transparent!important}
${a} .tam-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none;z-index:9}
${a} .tam-l>.tam-isi{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${r};will-change:transform}
${a} .tam-l>.tam-isi>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px}
${a} .tam-l-kiri,${a} .tam-l-kanan{z-index:8}
${a} .tam-l-atas{z-index:9}
${a} .tam-l-bawah{z-index:10}
${a} .tam-teks{position:absolute;left:${c.x}px;width:${c.w}px;top:${c.y}px;height:${c.h}px;z-index:11;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.biru}}
${a} .tam-teks::before{${g(20,16)}}
${a} .tam-teks .sd-lb{color:${o.biru};letter-spacing:.3em}
${a} .tam-teks .sd-nm{margin-top:2px;font-size:36px;line-height:1.04;color:${o.biru};max-width:100%}
${a} .tam-teks .sd-nm span{font-size:inherit}
${a} .tam-teks .sd-cv-tgl{margin-top:4px;color:${o.biru}}
/* kaki Kepada: plakat KREM (bukan kartu putih) berbingkai abu biru ganda + bayang datar mint */
${a} .tam-kaki{position:absolute;left:50%;bottom:max(24px,calc(${e} + 22px));width:${X.w}px;margin-left:-${X.w/2}px;z-index:12;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.biru};padding:10px 0 12px;background:${o.krem};border:2px solid ${o.biru};border-radius:46px 46px 4px 4px;box-shadow:inset 0 0 0 3px ${o.krem},inset 0 0 0 4px ${o.biru},4px 4px 0 ${o.mint}}
${a} .tam-kaki .sd-lb{color:${o.biru}}
${a} .tam-kaki .sd-btn{margin-top:8px;background:${o.biru};border-color:${o.biru};color:${o.krem};border-radius:999px;text-shadow:none;box-shadow:3px 3px 0 ${o.mint}}
/* ---------- BUKAAN: SATU kamera menunduk ke kolam (transform saja, tanpa pudar, tanpa tukar benda) */
${ea.map(s=>`@keyframes tam-k-${s}{to{transform:translate3d(${q[s][0]}px,${q[s][1]}px,0) scale(${na})}}
${n} .tam-l-${s}>.tam-isi{animation:tam-k-${s} ${i}}`).join(`
`)}
@keyframes tam-k-teks{to{transform:translate3d(${O.judul[0]}px,${O.judul[1]}px,0)}}
@keyframes tam-k-kaki{to{transform:translate3d(${O.kaki[0]}px,${O.kaki[1]}px,0)}}
${n} .tam-teks{animation:tam-k-teks ${i}}
${n} .tam-kaki{animation:tam-k-kaki ${i}}
${n} .tam-teks,${n} .tam-kaki{pointer-events:none}
${V.map(s=>`@keyframes tam-masuk-${s.nama}{from{transform:${Z(s)}}}
${n} .tam-d-${s.nama}{animation:tam-masuk-${s.nama} ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .tam-d-${s.nama}{transform:${Z(s)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .tam-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .tam-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.krem}}
${a} .tam-hero>.tam-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .tam-hero>.tam-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .tam-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .tam-d{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${r};will-change:transform;pointer-events:none}
${V.map(s=>`${a} .tam-d-${s.nama}{z-index:${u[s.nama]}}`).join("")}
${a} .tam-d-mancur>.fu-grup{z-index:1}
/* FOTO DI MEDALI LONJONG: foto = lapis sendiri DI BAWAH air mancur; kotak foto = kotak lubang + 1,5 px (pusat sama), potong LONJONG */
${a} .tam-bingkai{pointer-events:auto;position:absolute;left:${G.x}px;top:${G.y}px;width:${G.w}px;height:${G.h}px;z-index:0;overflow:hidden;isolation:isolate;clip-path:${P(C["h-mancur"])};background:${o.krem}}
${a} .tam-foto{position:absolute;inset:0;overflow:hidden}
${a} .tam-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.krem};opacity:1!important;transform:none!important;transition:none!important}
${a} .tam-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .tam-foto .sd-fr>img,${a} .tam-foto .sd-fr>svg{object-position:50% 30%}
${a} .tam-foto--kosong{background:${o.krem}}
${a} .tam-foto-hias{position:absolute;left:10%;top:52%;width:80%;display:block;background-size:100% 100%}
${a} .tam-foto-capung{position:absolute;left:56%;top:22%;width:20%;display:block;background-size:100% 100%}
${a} .tam-tunggu{opacity:0}
${a} .tam-h-teks{position:absolute;left:${L.x}px;width:${L.w}px;bottom:max(${720-L.y-L.h}px,calc(${e} + 28px));min-height:${L.h}px;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.biru}}
${a} .tam-h-teks::before{${g(22,12)}}
${a} .tam-h-teks .sd-lb{color:${o.biru};letter-spacing:.26em}
${a} .tam-h-teks .sd-lebar{max-width:100%}
${a} .tam-h-teks .sd-nm{margin-top:2px;font-size:34px;line-height:1.04;color:${o.biru};max-width:100%}
${a} .tam-h-teks .sd-nm span{font-size:inherit}
${a} .tam-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .tam-h-teks .sd-hero-tgl{margin-top:4px;padding:0;border:0;color:${o.biru}}
@media (prefers-reduced-motion:reduce){${a} .tam-d,${a} .tam-l>.tam-isi,${a} .tam-teks,${a} .tam-kaki{animation:none!important}${a} .tam-tunggu{opacity:1}}`}const La={foto:.5,teks:.84};function Ua(a){return d("div",{class:`tam-l tam-l-${a}`,"data-lapis":a,"aria-hidden":"true"},d("div",{class:"tam-isi"},oa(`tam-g tam-g-s-${a}`,ia[a])))}function Na(){return{susun:"taman-air-mancur-menunduk",sampul:a=>[...ea.map(n=>Ua(n)),d("div",{class:"sd-cv-t tam-teks"},a.label,a.nama(!1,22),a.tgl),d("div",{class:"tam-kaki"},a.kepada,a.tombol)],bagian:Ra,css:a=>`${la(a)}${Sa(a)}`,sesudah:(a,n)=>{!n.gerak||sa()==="hemat"||(ca(a,n,"[data-tam-foto-tahan]","[data-tam-teks]","tam-tunggu",La),ga(a,n))},durasiBuka:Math.round((U.tunda+U.lama)*1e3),porsiSambung:.3}}const Q={atas:92,bawah:40},Ka="dahan-galeri";function Ga(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","tengah"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","tengah"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Ia(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=k,r=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(${i.emas},${i.emas}) 0 50%/44px 2px no-repeat,linear-gradient(${i.emas},${i.emas}) 100% 50%/44px 2px no-repeat`,o=`background:${i.kartu};border:2px solid ${i.tinta};border-radius:2px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px ${i.tinta},5px 5px 0 ${i.aksen}`,g=a.bingkai,u=g.w/g.ukuran[0],s=p(g.ukuran[1]*u),x={x:p(g.lubang.x*u),y:p(g.lubang.y*u),w:p(g.lubang.w*u),h:p(g.lubang.h*u)},l=a.penutup,$=ta(l.lubang,l.ukuran[0],(360-l.w)/2,l.atas,l.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${k(a.motif)} 0 0/48px 48px`:""}}
${t}{--a:${i.emas};--a2:${i.tinta};--gr:${i.emas};--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.tinta};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${Q.atas}px;padding-bottom:${Q.bawah}px;text-shadow:none}
/* d214: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang pucat. Diwarnai krem selama akar tema terpasang. */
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
${t} .sd-kp::before{${r};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${i.tinta};border-color:${i.tinta};color:${i.kartu};border-radius:2px;text-shadow:none;box-shadow:3px 3px 0 ${i.emas}}
${t} .sd-btn--tipis{background:${i.kartu};border:2px solid ${i.tinta};color:${i.tinta};box-shadow:3px 3px 0 ${i.aksen}}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${r};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.tinta}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${g.w}px;height:${s}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(g.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${p(x.x-1.5)}px;top:${p(x.y-1.5)}px;width:${p(x.w+3)}px;height:${p(x.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${P(g.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat poster berkontur teal + bayang datar koral, rata kiri */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${o};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${o};padding:14px 18px 12px}
/* hitung mundur: foto LATAR selebar layar bertepi teal tegas (penyela, tanpa pudar) + empat ubin plakat */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${o}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.tintaLembut};letter-spacing:.14em;text-shadow:none;opacity:1}
/* cerita: garis teal di kiri, tiap babak bertitik koral */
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
${t}[data-bagian=galeri]{padding-top:${Q.atas-74}px}
/* galeri: foto LEPAS bertepi teal + bayang datar koral, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 2px ${i.tinta},5px 5px 0 2px ${i.aksen};background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat poster */
${t}[data-bagian=rsvp] .sd-form{${o};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:${i.latar};border:0;border-bottom:2px solid ${i.tinta};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:2px solid ${i.tinta};border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.tinta};border-color:${i.tinta};color:${i.kartu}}
${t}[data-bagian=rsvp] .sd-step button{border:2px solid ${i.tinta};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:4px solid ${i.aksen};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${o};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${o};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai). Set foto tunggal
   (tanpa slot penutup) = lubang diisi tandan wisteria, bukan jendela kosong; foto (z 1) menutupinya bila ada. */
${t}[data-bagian=penutup]{padding-bottom:${l.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${l.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${l.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-l.w)/2}px;top:${l.atas}px;width:${l.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${l.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${p($.x-1.5)}px;top:${p($.y-1.5)}px;width:${p($.w+3)}px;height:${p($.h+3)}px;clip-path:${P(l.lubang)};background:${i.kartu2} ${k("juntai-c")} 50% 0/auto 92% no-repeat}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${p(l.tinggi-$.y-$.h-1.5)}px;width:${p($.w+3)}px;height:${p($.h+3)}px;max-width:none;margin:0 0 0 ${p($.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${P(l.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Ba(a){const n={id:a.id,bagian:Ga(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>Ia(a,e)+(a.panggung?`
${xa(e,a.panggung)}`:"")},t=a.latarCss.map(e=>J(e));return{badan:n,latar:t,pasang:e=>{const r=$a(e,n),o={rata:"tengah",lapis:[{d:"tengah",isi:t.map(u=>({g:u,x:0,y:0,w:0}))}]},g={...n,bagian:{},cadangan:[o,...Object.values(n.bagian).filter(u=>!!u),...n.cadangan]};return{...r,bagian:(u,s,x)=>{r.bagian?.(u,s,x),Fa(a,u,s)},sesudah:(u,s)=>{ha(n,u),s.gerak&&fa(g,s),e.sesudah?.(u,s),a.panggung&&ka(u,a.panggung,s)}}}}}function Fa(a,n,t,i){if(n==="galeri"&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":Ka,"aria-hidden":"true"})),n==="penutup"){const e=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),r=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${H(a.penutup.g)}`})));t.prepend(e,r)}}const D=(a,n,t,i,e=6)=>m(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05}),_=(a,n,t)=>m(n,a==="kiri"?8:0,t,n.startsWith("helai")||n.startsWith("tetes")?12:22,{...a==="kanan"?{kanan:8}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Oa={ayat:[D("kanan","juntai-a",26,0)],mempelai:[_("kiri","capung-a",20)],acara:[D("kiri","juntai-b",24,0)],hitungMundur:[_("kanan","capung-c",30)],cerita:[D("kanan","juntai-c",26,0)],galeri:[],rsvp:[_("kiri","helai-b",24)],amplop:[_("kanan","capung-b",34)],penutup:[_("kanan","helai-a",18),m("semak-c",0,0,60,{kanan:30,bawah:6,masuk:"bangkit"})]},Pa=[m("semak-a",0,0,56,{kanan:-6,bawah:-10,masuk:"tumbuh",o:"50% 100%"})],E=(a,n)=>W(a,n),N=(a,n,t,i,e,r={})=>({isi:k(a),x:n,y:t,w:i,h:E(a,i),k:e,masuk:"bawah",...r}),K=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},h=(a,n,t,i,e={})=>{const r=K(n);return N(a,r.x,t,i,1,{...r.kanan!==void 0?{kanan:r.kanan,masuk:"kanan"}:{masuk:"kiri"},...e})},f=(a,n,t,i)=>{const e=K(n);return N(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},j=(a,n,t,i)=>{const e=K(n),r=!a.startsWith("juntai");return N(a,e.x,0,i,r?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:r?"tumbuh":"jatuh",hidup:r?"kepak":"ayun"})},w=(a,n,t,i=.45)=>{const e=K(n);return N(a,e.x,-p(E(a,t)*i),t,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},y=(a,n,t,i)=>{const e=K(n),r=e.kanan===void 0;return N(a,e.x,t,i,4,{...r?{}:{kanan:e.kanan},masuk:r?"kiri":"kanan",hidup:"kepak"})},Da=[{isi:k("tepi-ki"),x:-14,y:-60,w:40,h:E("tepi-ki",40),jarak:-130},{isi:k("tepi-ka"),x:0,kanan:-14,y:-60,w:40,h:E("tepi-ka",40),jarak:-190},{isi:k("semak-b"),x:-90,y:-30,dari:"bawah",w:116,h:E("semak-b",116),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:k("semak-a"),x:0,kanan:-74,y:-30,dari:"bawah",w:100,h:E("semak-a",100),jarak:-34,jarakX:8,hidup:"ayun"}],Ca={tembus:!0,kepala:".sd-kp",dunia:Da,bagian:{ayat:[h("cemara-a",{x:6},-40,22),f("juntai-a",{kanan:4},6,24),w("semak-a",{x:12},96,.55),y("capung-a",{kanan:8},52,22)],mempelai:[j("juntai-c",{x:4},30,24),j("helai-c",{kanan:10},54,12),j("capung-b",{kanan:8},78,20),h("guci-b",{kanan:6},-30,24),f("juntai-b",{x:4},4,24),w("semak-c",{kanan:12},104,.5),y("burung-a",{x:6},46,24)],acara:[j("juntai-a",{kanan:4},44,24),j("tetes-b",{kanan:14},76,8),h("cemara-a",{kanan:8},-10,22),f("juntai-c",{x:4},0,24),w("semak-b",{x:16},80),y("capung-c",{x:8},60,22)],hitungMundur:[h("guci-c",{x:6},-60,24,{dari:"bawah"}),f("juntai-b",{kanan:4},0,24),w("semak-a",{kanan:14},100),y("helai-a",{x:10},34,14)],cerita:[j("juntai-b",{kanan:4},50,24),h("cemara-c",{x:8},-30,22),f("juntai-a",{x:4},4,24),w("semak-c",{kanan:10},100,.55),y("burung-c",{kanan:6},56,24)],galeri:[h("cemara-b",{x:8},-90,22,{dari:"bawah"}),f("juntai-c",{kanan:4},4,24),w("semak-b",{kanan:14},74,.55),y("capung-a",{x:8},24,20)],rsvp:[j("juntai-a",{kanan:4},40,24),j("tetes-a",{x:14},70,9),h("guci-a",{kanan:6},-26,24),f("juntai-b",{x:4},-4,24),w("semak-a",{x:12},110,.5),y("capung-b",{kanan:10},50,20)],amplop:[h("cemara-b",{x:8},-30,22),f("juntai-c",{kanan:4},4,24),w("semak-c",{x:14},90),y("helai-c",{kanan:12},40,14)],penutup:[h("guci-c",{x:6},-40,24),f("juntai-a",{kanan:4},-4,24),w("semak-b",{x:14},90,0),y("burung-b",{kanan:8},40,22)]}},aa=420,Ha={id:"pastel-taman-air-mancur",warna:{latar:v.krem,kartu:v.kartu,kartu2:v.krem,emas:v.biru,aksen:v.mint,tinta:v.biru,tintaLembut:v.biruRedup,gelap:v.biru},tanda:{g:"tanda",w:20,h:24},tepi:Oa,cadangan:[[_("kiri","capung-a",20)],[D("kanan","juntai-b",24,0)]],kakiGaleri:Pa,berat:{g:"b-pemisah",w:aa,h:W("b-pemisah",aa),kiri:-30},bingkai:{g:"b-bingkai",ukuran:S["b-bingkai"],lubang:C["b-bingkai"],w:240},penutup:{g:"b-jendela",ukuran:S["b-jendela"],lubang:C["b-jendela"],w:220,tinggi:p(W("b-jendela",220)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","juntai-c","semak-b","motif","tepi-ki","tepi-ka","semak-a"],motif:"motif",panggung:Ca},Wa=Ba(Ha),Xa="pastel-taman-air-mancur",Ja={id:Xa,nama:"Taman Air Mancur",rak:"pastel",keluarga:"pastel",deskripsi:"Ilustrasi litografi dua tinta, mint dan abu biru: taman batu dengan air mancur bertingkat berhias wisteria. Foto kalian terpasang di medali puncak air mancur; diketuk, kamera menunduk pelan dari langit taman ke kolam.",palet:{kertas:"#F2EEE1",kertas2:"#F9F7EE",tinta:"#34505F",aksen:"#A3D2BC",aksen2:"#476472"},huruf:"cormorant-miring",sampul:"tengah",pola:"foto-kaca",bingkai:"lengkung",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"taman",pembuka:"amplop",reveal:"sapu",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"tangga",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},st=[ra(Ja,Wa.pasang(Na()))];export{Xa as ID_TAMAN_AIR_MANCUR,st as MODUL_TAMAN_AIR_MANCUR,Ja as RESEP_TAMAN_AIR_MANCUR};
