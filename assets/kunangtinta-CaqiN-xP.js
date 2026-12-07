import{b as sa}from"./mesin-C1Ly7-Ff.js";import{e as u}from"./index-OlkI3yIe.js";import{m as pa,P as ga}from"./warna-B27sBZ23.js";import{K as da,g as _,a as ua}from"./kamera-satu-CS1ZLLOW.js";import{b as ka,p as la,c as ma,g as ba}from"./hidup-lQ5FarBG.js";import{l as ea,R as g,p as ca,t as H}from"./bersama-CxwtnWtH.js";import{a as ha,c as xa}from"./panggung-gulir-sh7epuNo.js";import{d as $a,t as fa,p as wa}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const S={"akar-tepi":[40,900],"b-bingkai":[220,300],"b-jendela":[200,230],"b-pemisah":[420,84],batang:[180,820],"batu-a":[46,26],"batu-b":[34,22],"batu-c":[58,30],"daun-a":[18,12],"daun-b":[16,14],"daun-c":[18,10],"h-joglo":[480,420],"h-latar":[620,1100],"hantu-a":[44,62],"hantu-b":[38,54],"hantu-c":[34,50],"jamur-a":[30,32],"jamur-b":[40,34],"jamur-c":[44,30],"jauh-a":[70,330],"jauh-b":[64,360],"jauh-c":[84,300],"kunang-a":[18,18],"kunang-b":[18,18],"kunang-c":[22,18],motif:[48,48],"ngengat-a":[28,22],"ngengat-b":[24,20],"ngengat-c":[30,22],"pakis-a":[130,120],"pakis-b":[110,130],"pakis-c":[150,100],"pohon-a":[150,470],"pohon-b":[130,500],"pohon-c":[170,440],"semak-a":[140,80],"semak-b":[110,70],"semak-c":[160,64],"sulur-a":[30,170],"sulur-b":[26,130],"sulur-c":[34,200],"sulur-tepi":[40,900],"tajuk-atas":[460,150],tanda:[20,20]},X={"h-joglo":{x:162,y:194,w:156,h:174,poli:[[0,0],[100,0],[100,100],[0,100]]},"b-bingkai":{x:30,y:34,w:160,h:224,poli:[[0,0],[100,0],[100,100],[0,100]]},"b-jendela":{x:58,y:110,w:84,h:92,poli:[[0,0],[100,0],[100,100],[0,100]]}},ya="/Program%20Files/Git/",V=a=>`tema/aset/kunangtinta/unik/${a}.svg`,v=a=>`url("${ya}${V(a)}")`,J=a=>ka(V(a)),Y=(a,t)=>g(t*S[a][1]/S[a][0]);function ja(a){return Object.entries(S).map(([t,[n,i]])=>`${a} .${J(t)}{background-image:${v(t)};aspect-ratio:${n}/${i}}`).join(`
`)}const p=(a,t,n,i,e={})=>({g:V(a),x:t,y:n,w:i,masuk:"bangkit",a:0,...e}),va=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Aa=a=>Y(va(a),a.w),l=(a,t,n,i,e,s=0,o={})=>p(a,t,n,i,{o:"50% 100%",a:1.2,l:e,d:s,...o}),b=(a,t,n,i,e,s=0)=>p(a,t,n,i,{o:"50% 50%",a:2.4,l:e+2,d:s,k:"kmg-kunang",v:`--kl:${e}s;--kd:${s}s`}),U=(a,t,n,i,e,s=0,o=!1)=>p(a,t,n,i,{o:"50% 50%",a:2.2,l:e,d:s,cermin:o}),y={arang:"#100F0C",gading:"#EEE5CC",emas:"#E3B04B",kartu:"#1B1914",kartu2:"#16140F",gadingRedup:"#C9BFA4"},G={tunda:da.tunda,lama:2.86,lengkung:"cubic-bezier(.36,.06,.38,1)"},Ta="cubic-bezier(.25,.1,.75,.9)",oa=1.1,N={x:-60,y:150,w:480},T=ea(X["h-joglo"],S["h-joglo"][0],N.x,N.y,N.w),I={x:g(T.x-1.5),y:g(T.y-1.5),w:g(T.w+3),h:g(T.h+3)},K={x:g(T.x+T.w/2),y:g(T.y+T.h/2)},Z={x:-130,y:-190,w:620},aa=[{nama:"latar",skala:.95,turun:8,isi:[p("h-latar",Z.x,Z.y,Z.w)]},{nama:"jauh",skala:.88,turun:18,isi:[l("jauh-a",-12,250,60,9.4),l("jauh-b",34,262,52,8.8,-2),l("jauh-c",262,268,70,9,-1),l("jauh-a",316,246,58,9.8,-3,{cermin:!0})]},{nama:"jauh2",skala:.8,turun:30,isi:[l("jauh-c",-46,240,92,8.6,-1),l("jauh-b",300,236,74,9.2,-2,{cermin:!0}),p("hantu-b",318,300,26,{o:"50% 100%",a:1,l:6})]},{nama:"joglo",skala:.5,turun:34,isi:[p("h-joglo",N.x,N.y,N.w),l("semak-b",-24,520,110,7.6),l("semak-a",266,516,120,8,-2,{cermin:!0})]},{nama:"tengah",skala:.44,turun:50,isi:[l("pohon-a",-120,-20,190,10,-2),l("pohon-c",290,-10,200,10.6,-4,{cermin:!0}),p("hantu-a",302,236,34,{o:"50% 100%",a:1,l:6.4,d:-2}),l("sulur-a",52,120,24,6.4,-1,{o:"50% 0%"}),l("sulur-b",280,150,22,7,-3,{o:"50% 0%"})]},{nama:"semak",skala:.4,turun:62,isi:[l("pakis-a",-40,588,150,7.2),l("pakis-c",220,600,170,7.8,-2),p("jamur-b",28,668,40),p("jamur-c",290,676,44),p("batu-a",140,690,46),p("batu-b",236,704,34),l("semak-c",86,646,150,8.4,-1)]},{nama:"dekat",skala:.36,turun:74,isi:[b("kunang-a",40,120,16,2.6),b("kunang-b",312,96,18,3.2,-1),b("kunang-c",70,300,20,2.8,-2),b("kunang-a",300,330,14,3.6,-.6),b("kunang-b",24,470,16,2.4,-1.4),b("kunang-a",330,500,16,3,-2.2),b("kunang-c",150,60,18,3.4,-.4),b("kunang-b",210,40,14,2.9,-1.8),U("ngengat-a",96,210,24,4.4),U("ngengat-c",260,560,24,4.8,-1,!0),U("daun-a",300,190,14,5.2,-2),U("daun-b",34,560,12,5.6,-1)]}],na=a=>`translate3d(0,${a.turun}px,0) scale(${a.skala})`,L={atas:[p("tajuk-atas",-50,-30,460,{o:"50% 0%",a:.5,l:9}),p("sulur-a",8,62,28,{o:"50% 0%",a:1.4,l:6.2}),p("sulur-c",324,48,30,{o:"50% 0%",a:1.4,l:7,d:-2}),b("kunang-b",150,104,16,3)],kiri:[p("batang",-94,-24,150,{o:"50% 100%",a:.3,l:11}),p("hantu-a",8,300,40,{o:"50% 100%",a:1,l:6}),p("pakis-b",-24,404,110,{o:"30% 100%",a:1,l:6.4}),p("sulur-b",30,150,22,{o:"50% 0%",a:1.4,l:6.6})],kanan:[p("batang",0,-40,150,{kanan:-94,cermin:!0,o:"50% 100%",a:.3,l:11.4,d:-3}),p("pakis-b",0,420,110,{kanan:-28,cermin:!0,o:"70% 100%",a:1,l:6.8,d:-2}),p("sulur-c",0,120,26,{kanan:30,o:"50% 0%",a:1.4,l:7.2,d:-1}),U("ngengat-b",316,330,22,4.2,-1)],bawah:[p("pakis-a",-44,572,170,{o:"50% 100%",a:1,l:6.2}),p("pakis-c",196,584,200,{o:"50% 100%",a:1,l:6.6,d:-1}),p("semak-c",70,650,220,{o:"50% 100%",a:.6,l:7.6,d:-2}),p("jamur-a",30,684,26),p("jamur-b",300,680,34),b("kunang-a",64,540,16,2.7,-1),b("kunang-c",290,552,18,3.3,-2)]},P=a=>{const t=a.kanan!==void 0?360-a.kanan-a.w:a.x;return{x0:t,x1:t+a.w,y0:a.y,y1:a.y+Aa(a)}},O={atas:[0,-1],kiri:[-1,-.08],kanan:[1,-.08],bawah:[0,1]},D=(a,t=oa)=>({arah:a,skala:t,pangkal:[K.x,K.y]}),ta={atas:_(L.atas.map(P),D(O.atas)),kiri:_(L.kiri.map(P),D(O.kiri)),kanan:_(L.kanan.map(P),D(O.kanan)),bawah:_(L.bawah.map(P),D(O.bawah))},Ka=["atas","kiri","kanan","bawah"],j={x:58,w:244,y:128,h:134},Q={w:236},za={x0:180-Q.w/2-40,x1:180+Q.w/2+40,y0:548,y1:704},_a={x0:j.x-26,x1:j.x+j.w+26,y0:j.y-12,y1:j.y+j.h+12},M={judul:_([_a],{arah:[0,-1],skala:1,pangkal:[K.x,K.y]}),kaki:_([za],{arah:[0,1],skala:1,pangkal:[K.x,K.y]})},ra=(a,t)=>{const n=ba(a,t,!0);return n.setAttribute("data-fu-tetap",""),n},F={x:46,w:268,y:588,h:104};function Ea(a,t){const n=u("div",{class:`kmg-d kmg-d-${a.nama}`,"data-kmg-dunia":a.nama,"aria-hidden":a.nama==="joglo"?"false":"true"});return a.nama==="joglo"&&t&&n.append(u("div",{class:"kmg-pendopo"},t)),n.append(ra(`kmg-g kmg-g-${a.nama}`,a.isi)),n}function Na(a){a.classList.add("kmg-hero");const t=a.querySelector(":scope > .sd-hero-foto"),n=!!t&&!t.querySelector(".tu-foto-kosong"),i=u("div",{class:"kmg-h-teks","data-kmg-teks":""});for(const o of[...a.children])if(!(o===t||o.classList.contains("sd-lk")||o.classList.contains("sd-ptk"))){if(!t&&o.querySelector(":scope > .sd-mk")){o.remove();continue}i.append(o)}const e=t&&n?u("div",{class:"kmg-foto","data-kmg-foto":""},t):u("div",{class:"kmg-foto kmg-foto--kosong","aria-hidden":"true"},u("i",{class:`kmg-foto-hias ${J("hantu-a")}`}),u("i",{class:`kmg-foto-kunang ${J("kunang-b")}`}));t&&!n&&t.remove();const s=u("div",{class:"kmg-panggung gu-lewati"},...aa.map(o=>Ea(o,e)),i);a.prepend(u("div",{class:"kmg-klip"},s),u("i",{class:"kmg-ruang","aria-hidden":"true"}))}function Sa(a,t,n){a==="sampul"&&Na(t)}function Ua(a){const t=`${a}.sd-m1`,n=ua(G),i=`${G.lama}s ${Ta} ${G.tunda}s both`,e=ga,s=`${K.x}px ${K.y}px`,o=y,k="text-shadow:0 1px 2px rgba(16,15,12,.95),0 0 12px rgba(16,15,12,.9)",d=r=>`background:radial-gradient(closest-side,rgba(16,15,12,${r}),rgba(16,15,12,${(r*.9).toFixed(2)}) 64%,rgba(16,15,12,0))`,m={latar:0,jauh:1,jauh2:2,joglo:3,tengah:4,semak:5,dekat:6},c={x:g(I.x),y:g(I.y)};return`
${ja(a)}
${a}{background:${o.arang}}
${a} .sd-isi{background:${o.arang}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* sisa resep pembuka 'lingkar' (cincin emas membesar dari tombol): tidak dipakai, bukaan = kamera masuk hutan */
${a} .sd-rip{display:none!important}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat dalam keadaan kamera jauh) */
${a} .fu-cv{background:transparent!important}
${a} .kmg-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none;z-index:9}
${a} .kmg-l>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${s};will-change:transform}
${a} .kmg-teks{position:absolute;left:${j.x}px;width:${j.w}px;top:max(${j.y}px,calc(${e} + 40px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.gading};${k}}
${a} .kmg-teks::before{content:"";position:absolute;left:-26px;right:-26px;top:-12px;bottom:-12px;z-index:-1;pointer-events:none;${d(.82)}}
${a} .kmg-teks .sd-lb{color:${o.emas};letter-spacing:.32em}
${a} .kmg-teks .sd-nm{margin-top:8px;font-size:32px;line-height:1.06;color:${o.gading};max-width:100%}
${a} .kmg-teks .sd-nm span{font-size:inherit}
${a} .kmg-teks .sd-cv-tgl{margin-top:10px;color:${o.gading}}
${a} .kmg-teks::after{content:"";display:block;width:120px;height:14px;margin-top:12px;background:linear-gradient(${o.gading},${o.gading}) 0 50%/44px 1px no-repeat,linear-gradient(${o.gading},${o.gading}) 100% 50%/44px 1px no-repeat,${v("tanda")} 50% 50%/14px 14px no-repeat}
${a} .kmg-kaki{position:absolute;left:50%;bottom:max(30px,calc(${e} + 26px));width:${Q.w}px;margin-left:-${Q.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.gading};${k}}
${a} .kmg-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-12px;bottom:-14px;z-index:-1;pointer-events:none;${d(.92)}}
${a} .kmg-kaki .sd-lb{color:${o.emas}}
${a} .kmg-kaki .sd-btn{margin-top:8px;background:${o.gading};border-color:${o.gading};color:${o.arang};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px ${o.arang},0 0 0 4px ${o.emas}}
/* kunang berkedip TAJAM: skala, bukan pudar/halo (hidup sesudah terbuka; dijeda di luar layar oleh mesin hidup) */
@keyframes kmg-kelip{0%,100%{scale:1}45%{scale:.45}55%{scale:.5}}
${a}.fu-hidup .kmg-kunang{animation:kmg-kelip var(--kl,3s) ease-in-out var(--kd,0s) infinite}
/* ---------- BUKAAN: SATU kamera MASUK HUTAN (transform saja, tanpa pudar, tanpa tukar benda) */
${Ka.map(r=>`@keyframes kmg-k-${r}{to{transform:translate3d(${ta[r][0]}px,${ta[r][1]}px,0) scale(${oa})}}
${t} .kmg-l-${r}>.fu-grup{animation:kmg-k-${r} ${i}}`).join(`
`)}
@keyframes kmg-k-teks{to{transform:translate3d(${M.judul[0]}px,${M.judul[1]}px,0)}}
@keyframes kmg-k-kaki{to{transform:translate3d(${M.kaki[0]}px,${M.kaki[1]}px,0)}}
${t} .kmg-teks{animation:kmg-k-teks ${i}}
${t} .kmg-kaki{animation:kmg-k-kaki ${i}}
${t} .kmg-teks,${t} .kmg-kaki{pointer-events:none}
${aa.map(r=>`@keyframes kmg-masuk-${r.nama}{from{transform:${na(r)}}}
${t} .kmg-d-${r.nama}{animation:kmg-masuk-${r.nama} ${n}}
${a}:has(.tu-sampul):not(.sd-m1) .kmg-d-${r.nama}{transform:${na(r)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .kmg-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .kmg-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.arang}}
${a} .kmg-hero>.kmg-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .kmg-hero>.kmg-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .kmg-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .kmg-d{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${s};will-change:transform;pointer-events:none}
${aa.map(r=>`${a} .kmg-d-${r.nama}{z-index:${m[r.nama]}}`).join("")}
${a} .kmg-d-joglo>.fu-grup{z-index:1}
/* FOTO DI PENDOPO: foto = lapis sendiri DI BAWAH joglo; kotak foto = kotak lubang + 1,5 px (pusat sama), potong PERSEGI */
${a} .kmg-pendopo{pointer-events:auto;position:absolute;left:${c.x}px;top:${c.y}px;width:${I.w}px;height:${I.h}px;z-index:0;overflow:hidden;isolation:isolate;clip-path:${H(X["h-joglo"])};background:${o.kartu}}
${a} .kmg-foto{position:absolute;inset:0;overflow:hidden}
${a} .kmg-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.kartu};opacity:1!important;transform:none!important;transition:none!important}
${a} .kmg-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .kmg-foto .sd-fr>img,${a} .kmg-foto .sd-fr>svg{object-position:50% 28%}
${a} .kmg-foto-hias{position:absolute;left:34%;top:34%;width:32%;display:block;background-size:100% 100%}
${a} .kmg-foto-kunang{position:absolute;left:66%;top:22%;width:12%;display:block;background-size:100% 100%}
${a} .kmg-tunggu{opacity:0}
${a} .kmg-h-teks{position:absolute;left:${F.x}px;width:${F.w}px;bottom:max(${720-F.y-F.h}px,calc(${e} + 28px));z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${o.gading};${k}}
${a} .kmg-h-teks::before{content:"";position:absolute;left:-40px;right:-40px;top:-22px;bottom:-18px;z-index:-1;pointer-events:none;${d(.88)}}
${a} .kmg-h-teks .sd-lb{color:${o.emas};letter-spacing:.26em}
${a} .kmg-h-teks .sd-lebar{max-width:100%}
${a} .kmg-h-teks .sd-nm{margin-top:4px;font-size:27px;line-height:1.06;color:${o.gading};max-width:100%}
${a} .kmg-h-teks .sd-nm span{font-size:inherit}
${a} .kmg-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .kmg-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${o.gading}}
@media (prefers-reduced-motion:reduce){${a} .kmg-d,${a} .kmg-l>.fu-grup,${a} .kmg-teks,${a} .kmg-kaki,${a} .kmg-kunang{animation:none!important}${a} .kmg-tunggu{opacity:1}}`}const La={foto:.5,teks:.84};function C(a){return u("div",{class:`kmg-l kmg-l-${a}`,"data-lapis":a,"aria-hidden":"true"},ra(`kmg-g kmg-g-s-${a}`,L[a]))}function Ga(){return{susun:"hutan-kunang-tinta-masuk",sampul:a=>[C("kiri"),C("kanan"),C("atas"),u("div",{class:"sd-cv-t kmg-teks"},a.label,a.nama(!1,22),a.tgl),C("bawah"),u("div",{class:"kmg-kaki"},a.kepada,a.tombol)],bagian:Sa,css:a=>`${ma(a)}${Ua(a)}`,sesudah:(a,t)=>{!t.gerak||pa()==="hemat"||(ca(a,t,"[data-kmg-foto-tahan]","[data-kmg-teks]","kmg-tunggu",La),la(a,t))},durasiBuka:Math.round((G.tunda+G.lama)*1e3),porsiSambung:.3}}const q={atas:92,bawah:40},Ra="dahan-galeri";function Ba(a){const t=(n,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[n]??a.cadangan[0]}]});return{ayat:t("ayat","tengah"),mempelai:t("mempelai","tengah","bingkai"),acara:t("acara","kiri"),hitungMundur:t("hitungMundur","tengah"),cerita:t("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:t("rsvp","tengah"),amplop:t("amplop","tengah"),penutup:t("penutup","tengah")}}function Ia(a,t){const n=`${t} .tu-isi>.bd-s`,i=a.warna,e=v,s=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,o=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(238,229,204,.55),0 18px 30px -18px #000`,k=a.bingkai,d=k.w/k.ukuran[0],m=g(k.ukuran[1]*d),c={x:g(k.lubang.x*d),y:g(k.lubang.y*d),w:g(k.lubang.w*d),h:g(k.lubang.h*d)},r=a.penutup,h=ea(r.lubang,r.ukuran[0],(360-r.w)/2,r.atas,r.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${t} .sd-isi{background:${i.latar}${a.motif?` ${v(a.motif)} 0 0/48px 48px`:""}}
${n}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(238,229,204,.3);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${q.atas}px;padding-bottom:${q.bawah}px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
/* d214: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang pucat. Diwarnai arang selama akar tema terpasang. */
html:has(${t}){background:${i.latar}}
/* d214 (bug Ringin, tinggi 0 px): panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi. */
${n}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${n}::before{display:none}
${n} .sd-lk-pita{display:none!important}
${n} .sd-lb{color:${i.aksen}}
${n} .sd-h2,${n} .sd-nm,${n} .sd-org-n{color:${i.tinta}}
${n} .sd-bd,${n} .sd-it{color:${i.tintaLembut}}
${n} .sd-kp>svg{display:none}
${n} .sd-kp::before{${s};margin-bottom:14px}
${t} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${n} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.gelap};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(238,229,204,.18),0 8px 16px -8px #000}
${n} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(238,229,204,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${n}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${n}[data-bagian=ayat] .sd-ay-k>svg,${n}[data-bagian=ayat] .sd-ay-q,${n}[data-bagian=ayat] .sd-ay-k::after{display:none}
${n}[data-bagian=ayat] .sd-ay-k::before{${s};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${n}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${n}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${n}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${n}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${n}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.emas}}
${n}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${n} [data-badan-foto=bingkai]{position:relative;display:block;width:${k.w}px;height:${m}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${n} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(k.g)} 0 0/100% 100% no-repeat}
${n} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${g(c.x-1.5)}px;top:${g(c.y-1.5)}px;width:${g(c.w+3)}px;height:${g(c.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${H(k.lubang)};z-index:0}
${n} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${n} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${n} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${n}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${o};text-align:left;align-items:flex-start}
${n}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${n}[data-bagian=acara] .sd-tglb{${o};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${n} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${n} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${n} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${n} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${o}}
${n} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${n} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none;opacity:1}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${n}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${n}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(238,229,204,.2))}
${n}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${n}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 3px ${i.tinta}}
${n}[data-bagian=cerita] .sd-bbk::after,${n}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${t} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${t} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${t} .gm-berat::before,${t} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${t} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${t} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${n}[data-bagian=galeri]{padding-top:${q.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${n}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${n} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(238,229,204,.4),0 16px 24px -16px #000;background:${i.kartu}}
${n} .sd-g[data-badan-foto=lepas]>img,${n} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${n} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${n} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${n} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${n} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${n} .sd-g[data-badan-foto=latar]>img,${n} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${n}[data-bagian=rsvp] .sd-form{${o};padding:24px 18px 22px;margin-top:20px;text-align:left}
${n}[data-bagian=rsvp] .sd-in{background:rgba(0,0,0,.22);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(238,229,204,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.gelap}}
${n}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${n}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${n}[data-bagian=amplop] .sd-rek{${o};padding:24px 18px 20px}
${n}[data-bagian=amplop] .sd-rek::before,${n}[data-bagian=amplop] .sd-rek::after{display:none}
${n}[data-bagian=amplop] .sd-kado{${o};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${n}[data-bagian=penutup]{padding-bottom:${r.tinggi+24}px}
${n}[data-bagian=penutup]::before,${n}[data-bagian=penutup]::after{display:none!important}
${n}[data-bagian=penutup] .sd-mk{display:none}
${n}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${t} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${r.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${t} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${r.tinggi}px;margin-left:-180px}
${t} .gm-pn-g{position:absolute;display:block;left:${(360-r.w)/2}px;top:${r.atas}px;width:${r.w}px;background-size:100% 100%;background-repeat:no-repeat}
${t} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${r.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${t} .gm-pn-isi{position:absolute;left:${g(h.x-1.5)}px;top:${g(h.y-1.5)}px;width:${g(h.w+3)}px;height:${g(h.h+3)}px;clip-path:${H(r.lubang)};background:${i.kartu2}}
${n} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${g(r.tinggi-h.y-h.h-1.5)}px;width:${g(h.w+3)}px;height:${g(h.h+3)}px;max-width:none;margin:0 0 0 ${g(h.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${H(r.lubang)};background:${i.kartu}}
${n} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${t} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${n} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${n} .sd-dan{font-size:max(15px,.55em)!important}
${n}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${t} .tu-isi .tu-ics,${t} .tu-isi .tu-video-luar{font-size:14px}
${n} .sd-ig,${n} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${t} .bd-l .fu-kg{animation:none!important}}`}function Pa(a){const t={id:a.id,bagian:Ba(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>Ia(a,e)+(a.panggung?`
${xa(e,a.panggung)}`:"")},n=a.latarCss.map(e=>V(e));return{badan:t,latar:n,pasang:e=>{const s=$a(e,t),o={rata:"tengah",lapis:[{d:"tengah",isi:n.map(d=>({g:d,x:0,y:0,w:0}))}]},k={...t,bagian:{},cadangan:[o,...Object.values(t.bagian).filter(d=>!!d),...t.cadangan]};return{...s,bagian:(d,m,c)=>{s.bagian?.(d,m,c),Oa(a,d,m)},sesudah:(d,m)=>{fa(t,d),m.gerak&&wa(k,m),e.sesudah?.(d,m),a.panggung&&ha(d,a.panggung,m)}}}}}function Oa(a,t,n,i){if(t==="galeri"&&n.prepend(u("i",{class:"gm-berat","data-gm-berat":Ra,"aria-hidden":"true"})),t==="penutup"){const e=u("div",{class:"gm-pn-bawah","aria-hidden":"true"},u("div",{class:"gm-pn-d"},u("i",{class:"gm-pn-isi"}))),s=u("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},u("div",{class:"gm-pn-d"},u("i",{class:`gm-pn-g ${J(a.penutup.g)}`})));n.prepend(e,s)}}const W=(a,t,n,i,e=34)=>p(t,a==="kiri"?e:0,i,n,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05}),z=(a,t,n)=>p(t,a==="kiri"?40:0,n,t.startsWith("ngengat")?22:16,{...a==="kanan"?{kanan:40}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Da={ayat:[W("kanan","sulur-b",18,0)],mempelai:[z("kiri","kunang-b",20)],acara:[W("kiri","sulur-a",18,0)],hitungMundur:[z("kanan","ngengat-a",30)],cerita:[W("kanan","sulur-c",18,0)],galeri:[],rsvp:[z("kiri","kunang-a",24)],amplop:[z("kanan","ngengat-b",34)],penutup:[z("kanan","kunang-b",18),p("jamur-c",0,0,40,{kanan:40,bawah:6,masuk:"bangkit"})]},Ma=[p("jamur-a",0,0,22,{kanan:-4,bawah:-10,masuk:"tumbuh",o:"50% 100%"})],E=(a,t)=>Y(a,t),R=(a,t,n,i,e,s={})=>({isi:v(a),x:t,y:n,w:i,h:E(a,i),k:e,masuk:"bawah",...s}),B=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},x=(a,t,n,i,e={})=>{const s=B(t);return R(a,s.x,n,i,1,{...s.kanan!==void 0?{kanan:s.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.78",...e})},$=(a,t,n,i)=>{const e=B(t);return R(a,e.x,n,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},A=(a,t,n,i)=>{const e=B(t),s=!a.startsWith("sulur");return R(a,e.x,0,i,s?4:2,{dari:"tengah",p:n,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:s?"tumbuh":"jatuh",hidup:s?a.startsWith("kunang")?"kelip":"kepak":"ayun"})},f=(a,t,n,i=.45)=>{const e=B(t);return R(a,e.x,-g(E(a,n)*i),n,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},w=(a,t,n,i)=>{const e=B(t),s=e.kanan===void 0;return R(a,e.x,n,i,4,{...s?{}:{kanan:e.kanan},masuk:s?"kiri":"kanan",hidup:a.startsWith("kunang")?"kelip":"kepak"})},Fa=[{isi:v("sulur-tepi"),x:-14,y:-60,w:40,h:E("sulur-tepi",40),jarak:-130},{isi:v("akar-tepi"),x:0,kanan:-14,y:-60,w:40,h:E("akar-tepi",40),jarak:-190},{isi:v("pakis-a"),x:-70,y:-30,dari:"bawah",w:96,h:E("pakis-a",96),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:v("pakis-b"),x:0,kanan:-34,y:-30,dari:"bawah",w:70,h:E("pakis-b",70),jarak:-34,jarakX:8,hidup:"ayun"}],Ca={tembus:!0,kepala:".sd-kp",dunia:Fa,bagian:{ayat:[x("jauh-a",{x:0},-40,26),$("hantu-b",{kanan:40},6,30),f("semak-b",{x:30},90,.55),w("kunang-b",{kanan:90},52,16)],mempelai:[A("sulur-a",{x:20},30,16),A("kunang-c",{kanan:44},54,18),A("daun-a",{kanan:30},78,12),x("jauh-b",{kanan:0},-30,26),$("sulur-c",{x:66},4,18),f("pakis-c",{kanan:30},100,.5),w("ngengat-a",{x:80},46,22)],acara:[A("sulur-b",{kanan:40},44,16),A("kunang-a",{kanan:46},76,14),x("jauh-c",{kanan:0},-10,26),$("hantu-a",{kanan:22},0,30),f("jamur-c",{x:40},44),w("kunang-b",{kanan:76},60,16)],hitungMundur:[x("jauh-a",{x:0},-60,26,{dari:"bawah"}),$("sulur-b",{kanan:54},0,16),f("semak-a",{kanan:34},100),w("kunang-a",{x:80},34,14)],cerita:[A("sulur-c",{kanan:42},50,16),x("jauh-b",{x:0},-30,26),$("sulur-a",{kanan:30},4,16),f("pakis-a",{kanan:30},100,.55),w("ngengat-b",{x:8},56,20)],galeri:[x("jauh-c",{x:0},-90,26,{dari:"bawah"}),$("hantu-b",{kanan:6},4,28),f("batu-c",{kanan:40},56,.55),w("kunang-c",{x:20},24,18)],rsvp:[A("sulur-b",{kanan:42},40,16),A("kunang-b",{x:24},70,16),x("jauh-a",{kanan:0},-26,26),$("sulur-c",{x:58},-4,18),f("semak-c",{x:30},120,.5),w("ngengat-c",{kanan:80},50,22)],amplop:[x("jauh-b",{x:0},-30,26),$("hantu-c",{kanan:70},4,28),f("jamur-b",{x:40},46),w("kunang-a",{kanan:66},40,14)],penutup:[x("jauh-c",{x:0},-40,26),$("sulur-a",{kanan:56},-4,16),f("pakis-b",{x:34},80,0),w("kunang-b",{kanan:88},40,16)]}},ia=420,Ha={id:"gelap-hutan-kunang-tinta",warna:{latar:y.arang,kartu:y.kartu,kartu2:y.kartu2,emas:y.gading,aksen:y.emas,tinta:y.gading,tintaLembut:y.gadingRedup,gelap:y.arang},tanda:{g:"tanda",w:18,h:18},tepi:Da,cadangan:[[z("kiri","kunang-a",20)],[W("kanan","sulur-b",16,0)]],kakiGaleri:Ma,berat:{g:"b-pemisah",w:ia,h:Y("b-pemisah",ia),kiri:-30},bingkai:{g:"b-bingkai",ukuran:S["b-bingkai"],lubang:X["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:S["b-jendela"],lubang:X["b-jendela"],w:200,tinggi:g(Y("b-jendela",200)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","sulur-tepi","akar-tepi","pakis-a","pakis-b"],motif:"motif",panggung:Ca},Wa=Pa(Ha),Xa="gelap-hutan-kunang-tinta",Ja={id:Xa,nama:"Kunang Malam",rak:"gelap-emas",keluarga:"gelap-emas",deskripsi:"Ilustrasi papan gores hitam bergaris gading: hutan malam berlapis, burung hantu, dan kunang emas. Diketuk, kamera melangkah masuk di antara batang raksasa sampai ke joglo kecil, foto kalian menunggu di pendoponya.",palet:{kertas:"#100F0C",kertas2:"#1B1914",tinta:"#EEE5CC",aksen:"#E3B04B",aksen2:"#7D7666"},huruf:"cormorant-kapital",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"taman",pembuka:"lingkar",reveal:"huruf",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"zigzag",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},pn=[sa(Ja,Wa.pasang(Ga()))];export{Xa as ID_KUNANG_TINTA,pn as MODUL_KUNANG_TINTA,Ja as RESEP_KUNANG_TINTA};
