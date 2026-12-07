import{b as pa}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as da,P as ba}from"./warna-B27sBZ23.js";import{K as la,g as _,a as ga}from"./kamera-satu-CS1ZLLOW.js";import{b as ua,p as ka,c as ma,g as ca}from"./hidup-lQ5FarBG.js";import{l as ea,R as s,p as $a,t as W}from"./bersama-CxwtnWtH.js";import{a as xa,c as fa}from"./panggung-gulir-sh7epuNo.js";import{d as ha,t as wa,p as ya}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const N={"arak-a":[300,70],"arak-b":[260,64],"arak-c":[340,76],"awan-a":[160,80],"awan-b":[130,70],"awan-c":[180,74],"awan-depan":[440,240],"awan-laut":[520,220],"awan-tepi":[40,900],"awan-tiang":[150,640],"b-bingkai":[240,270],"b-jendela":[220,250],"b-pemisah":[420,90],"balon-a":[100,150],"balon-b":[96,146],"balon-c":[104,156],"balon-d":[92,140],"balon-e":[100,152],"balon-f":[98,148],"balon-g":[102,154],"bendera-a":[380,74],"bendera-b":[200,58],"bendera-c":[170,120],"bendera-tepi":[40,900],"burung-a":[34,18],"burung-b":[30,20],"burung-c":[38,16],"h-balon":[480,1040],"h-latar":[620,1100],"kilau-a":[18,18],"kilau-b":[14,14],"kilau-c":[22,22],motif:[48,48],papan:[300,140],tanda:[20,24]},Y={"h-balon":{x:148,y:820,w:184,h:184,poli:[[100,50],[99,59.8],[96.2,69.1],[91.6,77.8],[85.4,85.4],[77.8,91.6],[69.1,96.2],[59.8,99],[50,100],[40.2,99],[30.9,96.2],[22.2,91.6],[14.6,85.4],[8.4,77.8],[3.8,69.1],[1,59.8],[0,50],[1,40.2],[3.8,30.9],[8.4,22.2],[14.6,14.6],[22.2,8.4],[30.9,3.8],[40.2,1],[50,0],[59.8,1],[69.1,3.8],[77.8,8.4],[85.4,14.6],[91.6,22.2],[96.2,30.9],[99,40.2]]},"b-bingkai":{x:38,y:68,w:164,h:164,poli:[[100,50],[99,59.8],[96.2,69.1],[91.6,77.8],[85.4,85.4],[77.8,91.6],[69.1,96.2],[59.8,99],[50,100],[40.2,99],[30.9,96.2],[22.2,91.6],[14.6,85.4],[8.4,77.8],[3.8,69.1],[1,59.8],[0,50],[1,40.2],[3.8,30.9],[8.4,22.2],[14.6,14.6],[22.2,8.4],[30.9,3.8],[40.2,1],[50,0],[59.8,1],[69.1,3.8],[77.8,8.4],[85.4,14.6],[91.6,22.2],[96.2,30.9],[99,40.2]]},"b-jendela":{x:72,y:122,w:76,h:76,poli:[[100,50],[99,59.8],[96.2,69.1],[91.6,77.8],[85.4,85.4],[77.8,91.6],[69.1,96.2],[59.8,99],[50,100],[40.2,99],[30.9,96.2],[22.2,91.6],[14.6,85.4],[8.4,77.8],[3.8,69.1],[1,59.8],[0,50],[1,40.2],[3.8,30.9],[8.4,22.2],[14.6,14.6],[22.2,8.4],[30.9,3.8],[40.2,1],[50,0],[59.8,1],[69.1,3.8],[77.8,8.4],[85.4,14.6],[91.6,22.2],[96.2,30.9],[99,40.2]]}},va="/Program%20Files/Git/",Z=a=>`tema/aset/balon/unik/${a}.svg`,v=a=>`url("${va}${Z(a)}")`,J=a=>ua(Z(a)),Q=(a,t)=>s(t*N[a][1]/N[a][0]);function Aa(a){return Object.entries(N).map(([t,[n,i]])=>`${a} .${J(t)}{background-image:${v(t)};aspect-ratio:${n}/${i}}`).join(`
`)}const g=(a,t,n,i,o={})=>({g:Z(a),x:t,y:n,w:i,masuk:"bangkit",a:0,...o}),ja=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Ba=a=>Q(ja(a),a.w),k=(a,t,n,i,o,r=0,e={})=>g(a,t,n,i,{o:"50% 0%",a:1.6,l:o,d:r,...e}),L=(a,t,n,i,o,r=0,e={})=>g(a,t,n,i,{o:"50% 100%",a:.4,l:o,d:r,...e}),O=(a,t,n,i,o,r=0)=>g(a,t,n,i,{o:"50% 50%",a:0,l:o,d:r,k:"bfs-kilau",v:`--kl:${o}s;--kd:${r}s`}),X=(a,t,n,i,o,r=0,e=!1)=>g(a,t,n,i,{o:"50% 50%",a:3,l:o,d:r,cermin:e}),c={krem:"#F6EBD9",koral:"#EE8B6A",teal:"#2E5E68",mustar:"#F3BF5A",kartu:"#FBF4E8",tealRedup:"#3F6A73"},U={tunda:la.tunda,lama:2.86,lengkung:"cubic-bezier(.36,.06,.38,1)"},La="cubic-bezier(.25,.1,.75,.9)",ra=1.1,S={x:-60,y:-572,w:480},j=ea(Y["h-balon"],N["h-balon"][0],S.x,S.y,S.w),G={x:s(j.x-1.5),y:s(j.y-1.5),w:s(j.w+3),h:s(j.h+3)},B={x:s(j.x+j.w/2),y:s(j.y+j.h/2)},q={x:-130,y:-190,w:620},na=[{nama:"latar",skala:.96,geser:-20,isi:[g("h-latar",q.x,q.y,q.w)]},{nama:"jauh",skala:.9,geser:-40,isi:[k("balon-d",26,116,30,9.4),k("balon-g",304,84,26,8.8,-2),k("balon-f",248,178,22,9,-1),L("arak-b",-86,192,200,10)]},{nama:"jauh2",skala:.8,geser:-70,isi:[k("balon-a",14,206,54,8.6,-1),k("balon-e",298,168,46,9.2,-2),L("arak-a",196,250,250,11,-3)]},{nama:"tengah",skala:.6,geser:-66,isi:[k("balon-c",-30,400,92,8,-1),k("balon-b",292,300,80,8.4,-3),L("awan-a",-54,520,150,9),L("awan-b",262,470,124,9.6,-2)]},{nama:"balon",skala:.38,geser:20,isi:[g("h-balon",S.x,S.y,S.w)]},{nama:"laut",skala:.56,geser:-30,isi:[L("awan-laut",-80,540,520,12),L("awan-c",-40,500,150,9.4,-1),L("awan-a",250,512,140,10,-3,{cermin:!0})]},{nama:"dekat",skala:.44,geser:-90,isi:[g("bendera-c",-20,50,150,{o:"0% 0%",a:.8,l:7}),g("bendera-c",0,40,150,{kanan:-20,cermin:!0,o:"100% 0%",a:.8,l:7.6,d:-2}),X("burung-a",40,168,30,5.4),X("burung-b",288,128,28,6,-1,!0),X("burung-c",300,236,26,5.8,-2,!0),O("kilau-a",30,290,16,3.2),O("kilau-c",318,300,18,3.8,-1),O("kilau-b",70,470,12,2.8,-2),O("kilau-a",286,440,14,3.4,-.6),k("balon-g",274,560,100,8.2,-1)]}],ta=a=>`translate3d(0,${a.geser}px,0) scale(${a.skala})`,K={atas:[g("bendera-a",-10,-2,380,{o:"50% 0%",a:.5,l:8}),k("balon-e",6,66,40,7.2),k("balon-b",0,58,36,7.8,-2,{kanan:8})],kiri:[g("awan-tiang",-62,150,122,{o:"0% 50%",a:.3,l:10}),k("balon-f",2,112,40,8,-1)],kanan:[g("awan-tiang",0,172,122,{kanan:-62,cermin:!0,o:"100% 50%",a:.3,l:10.6,d:-3}),k("balon-d",0,118,40,8.6,-2,{kanan:4})],bawah:[g("awan-depan",-40,548,440,{o:"50% 100%",a:.3,l:9}),k("balon-c",0,470,50,7.4,-1,{kanan:2}),k("balon-a",4,482,44,7,-2),X("burung-c",300,650,24,5.6,-1)]},I=a=>{const t=a.kanan!==void 0?360-a.kanan-a.w:a.x;return{x0:t,x1:t+a.w,y0:a.y,y1:a.y+Ba(a)}},P={atas:[0,-1],kiri:[-1,.12],kanan:[1,.12],bawah:[0,1]},D=(a,t=ra)=>({arah:a,skala:t,pangkal:[B.x,B.y]}),ia={atas:_(K.atas.map(I),D(P.atas)),kiri:_(K.kiri.map(I),D(P.kiri)),kanan:_(K.kanan.map(I),D(P.kanan)),bawah:_(K.bawah.map(I),D(P.bawah))},za=["atas","kiri","kanan","bawah"],$={x:64,w:232,y:430,h:108},V={w:220},_a={x0:180-V.w/2-16,x1:180+V.w/2+16,y0:580,y1:704},Ea={x0:$.x-34,x1:$.x+$.w+34,y0:$.y-16,y1:$.y+$.h+16},M={judul:_([Ea],{arah:[0,1],skala:1,pangkal:[B.x,B.y]}),kaki:_([_a],{arah:[0,1],skala:1,pangkal:[B.x,B.y]})},sa=(a,t)=>{const n=ca(a,t,!0);return n.setAttribute("data-fu-tetap",""),n},T={x:50,w:260,y:572,h:112};function Sa(a,t){const n=d("div",{class:`bfs-d bfs-d-${a.nama}`,"data-bfs-dunia":a.nama,"aria-hidden":a.nama==="balon"?"false":"true"});return a.nama==="balon"&&t&&n.append(d("div",{class:"bfs-rotan"},t)),n.append(sa(`bfs-g bfs-g-${a.nama}`,a.isi)),n}function Na(a){a.classList.add("bfs-hero");const t=a.querySelector(":scope > .sd-hero-foto"),n=!!t&&!t.querySelector(".tu-foto-kosong"),i=d("div",{class:"bfs-h-teks","data-bfs-teks":""});for(const e of[...a.children])if(!(e===t||e.classList.contains("sd-lk")||e.classList.contains("sd-ptk"))){if(!t&&e.querySelector(":scope > .sd-mk")){e.remove();continue}i.append(e)}const o=t&&n?d("div",{class:"bfs-foto","data-bfs-foto":""},t):d("div",{class:"bfs-foto bfs-foto--kosong","aria-hidden":"true"},d("i",{class:`bfs-foto-hias ${J("balon-a")}`}),d("i",{class:`bfs-foto-burung ${J("burung-a")}`}));t&&!n&&t.remove();const r=d("div",{class:"bfs-panggung gu-lewati"},...na.map(e=>Sa(e,o)),i);a.prepend(d("div",{class:"bfs-klip"},r),d("i",{class:"bfs-ruang","aria-hidden":"true"}))}function Ta(a,t,n){a==="sampul"&&Na(t)}function Ka(a){const t=`${a}.sd-m1`,n=ga(U),i=`${U.lama}s ${La} ${U.tunda}s both`,o=ba,r=`${B.x}px ${B.y}px`,e=c,u=(p,l)=>`content:"";position:absolute;left:-${p}px;right:-${p}px;top:-${l}px;bottom:-${l}px;z-index:-1;pointer-events:none;background:${v("papan")} 0 0/100% 100% no-repeat`,b={latar:0,jauh:1,jauh2:2,tengah:3,balon:4,laut:5,dekat:6},m={x:s(G.x),y:s(G.y)};return`
${Aa(a)}
${a}{background:${e.krem}}
${a} .sd-isi{background:${e.krem}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* sisa resep pembuka (cincin dari tombol / bingkai garis): tidak dipakai, bukaan = kamera naik */
${a} .sd-rip,${a} .sd-bk-g{display:none!important}
${a} .sd-dan{color:${c.teal}!important}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat dalam keadaan kamera di bawah + jauh) */
${a} .fu-cv{background:transparent!important}
${a} .bfs-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none;z-index:9}
${a} .bfs-l>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${r};will-change:transform}
${a} .bfs-teks{position:absolute;left:${$.x}px;width:${$.w}px;top:${$.y}px;height:${$.h}px;z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${e.teal}}
${a} .bfs-teks::before{${u(34,16)}}
${a} .bfs-teks .sd-lb{color:${e.teal};letter-spacing:.32em}
${a} .bfs-teks .sd-nm{margin-top:4px;font-size:28px;line-height:1.04;color:${e.teal};max-width:100%}
${a} .bfs-teks .sd-nm span{font-size:inherit}
${a} .bfs-teks .sd-cv-tgl{margin-top:6px;color:${e.teal}}
${a} .bfs-kaki{position:absolute;left:50%;bottom:max(24px,calc(${o} + 22px));width:${V.w}px;margin-left:-${V.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${e.teal};padding:10px 0 12px;background:${e.krem};border:2px solid ${e.teal};box-shadow:4px 4px 0 ${e.koral}}
${a} .bfs-kaki .sd-lb{color:${e.teal}}
${a} .bfs-kaki .sd-btn{margin-top:8px;background:${e.teal};border-color:${e.teal};color:${e.krem};border-radius:2px;text-shadow:none;box-shadow:3px 3px 0 ${e.mustar}}
/* kilau berkedip: skala, bukan pudar/halo (hidup sesudah terbuka; dijeda di luar layar oleh mesin hidup) */
@keyframes bfs-kelip{0%,100%{scale:1}45%{scale:.5}55%{scale:.55}}
${a}.fu-hidup .bfs-kilau{animation:bfs-kelip var(--kl,3s) ease-in-out var(--kd,0s) infinite}
/* ---------- BUKAAN: SATU kamera NAIK mengikuti balon (transform saja, tanpa pudar, tanpa tukar benda) */
${za.map(p=>`@keyframes bfs-k-${p}{to{transform:translate3d(${ia[p][0]}px,${ia[p][1]}px,0) scale(${ra})}}
${t} .bfs-l-${p}>.fu-grup{animation:bfs-k-${p} ${i}}`).join(`
`)}
@keyframes bfs-k-teks{to{transform:translate3d(${M.judul[0]}px,${M.judul[1]}px,0)}}
@keyframes bfs-k-kaki{to{transform:translate3d(${M.kaki[0]}px,${M.kaki[1]}px,0)}}
${t} .bfs-teks{animation:bfs-k-teks ${i}}
${t} .bfs-kaki{animation:bfs-k-kaki ${i}}
${t} .bfs-teks,${t} .bfs-kaki{pointer-events:none}
${na.map(p=>`@keyframes bfs-naik-${p.nama}{from{transform:${ta(p)}}}
${t} .bfs-d-${p.nama}{animation:bfs-naik-${p.nama} ${n}}
${a}:has(.tu-sampul):not(.sd-m1) .bfs-d-${p.nama}{transform:${ta(p)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .bfs-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .bfs-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${e.krem}}
${a} .bfs-hero>.bfs-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .bfs-hero>.bfs-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .bfs-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .bfs-d{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${r};will-change:transform;pointer-events:none}
${na.map(p=>`${a} .bfs-d-${p.nama}{z-index:${b[p.nama]}}`).join("")}
${a} .bfs-d-balon>.fu-grup{z-index:1}
/* FOTO DI BINGKAI ROTAN: foto = lapis sendiri DI BAWAH balon; kotak foto = kotak lubang + 1,5 px (pusat sama), potong BULAT */
${a} .bfs-rotan{pointer-events:auto;position:absolute;left:${m.x}px;top:${m.y}px;width:${G.w}px;height:${G.h}px;z-index:0;overflow:hidden;isolation:isolate;clip-path:${W(Y["h-balon"])};background:${e.krem}}
${a} .bfs-foto{position:absolute;inset:0;overflow:hidden}
${a} .bfs-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${e.krem};opacity:1!important;transform:none!important;transition:none!important}
${a} .bfs-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .bfs-foto .sd-fr>img,${a} .bfs-foto .sd-fr>svg{object-position:50% 28%}
${a} .bfs-foto--kosong{background:${e.mustar}}
${a} .bfs-foto-hias{position:absolute;left:34%;top:18%;width:32%;display:block;background-size:100% 100%}
${a} .bfs-foto-burung{position:absolute;left:62%;top:64%;width:18%;display:block;background-size:100% 100%}
${a} .bfs-tunggu{opacity:0}
${a} .bfs-h-teks{position:absolute;left:${T.x}px;width:${T.w}px;bottom:max(${720-T.y-T.h}px,calc(${o} + 28px));min-height:${T.h}px;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${e.teal}}
${a} .bfs-h-teks::before{${u(26,12)}}
${a} .bfs-h-teks .sd-lb{color:${e.teal};letter-spacing:.26em}
${a} .bfs-h-teks .sd-lebar{max-width:100%}
${a} .bfs-h-teks .sd-nm{margin-top:4px;font-size:25px;line-height:1.06;color:${e.teal};max-width:100%}
${a} .bfs-h-teks .sd-nm span{font-size:inherit}
${a} .bfs-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .bfs-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${e.teal}}
@media (prefers-reduced-motion:reduce){${a} .bfs-d,${a} .bfs-l>.fu-grup,${a} .bfs-teks,${a} .bfs-kaki,${a} .bfs-kilau{animation:none!important}${a} .bfs-tunggu{opacity:1}}`}const Ua={foto:.5,teks:.84};function H(a){return d("div",{class:`bfs-l bfs-l-${a}`,"data-lapis":a,"aria-hidden":"true"},sa(`bfs-g bfs-g-s-${a}`,K[a]))}function Fa(){return{susun:"balon-fajar-sablon-naik",sampul:a=>[H("kiri"),H("kanan"),H("atas"),H("bawah"),d("div",{class:"sd-cv-t bfs-teks"},a.label,a.nama(!1,22),a.tgl),d("div",{class:"bfs-kaki"},a.kepada,a.tombol)],bagian:Ta,css:a=>`${ma(a)}${Ka(a)}`,sesudah:(a,t)=>{!t.gerak||da()==="hemat"||($a(a,t,"[data-bfs-foto-tahan]","[data-bfs-teks]","bfs-tunggu",Ua),ka(a,t))},durasiBuka:Math.round((U.tunda+U.lama)*1e3),porsiSambung:.3}}const aa={atas:92,bawah:40},Ra="dahan-galeri";function Oa(a){const t=(n,i,o)=>({rata:i,...o?{foto:o}:{},lapis:[{d:"jauh",isi:a.tepi[n]??a.cadangan[0]}]});return{ayat:t("ayat","tengah"),mempelai:t("mempelai","tengah","bingkai"),acara:t("acara","kiri"),hitungMundur:t("hitungMundur","tengah"),cerita:t("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:t("rsvp","tengah"),amplop:t("amplop","tengah"),penutup:t("penutup","tengah")}}function Ga(a,t){const n=`${t} .tu-isi>.bd-s`,i=a.warna,o=v,r=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${o(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(${i.emas},${i.emas}) 0 50%/44px 2px no-repeat,linear-gradient(${i.emas},${i.emas}) 100% 50%/44px 2px no-repeat`,e=`background:${i.kartu};border:2px solid ${i.tinta};border-radius:2px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px ${i.tinta},5px 5px 0 ${i.aksen}`,u=a.bingkai,b=u.w/u.ukuran[0],m=s(u.ukuran[1]*b),p={x:s(u.lubang.x*b),y:s(u.lubang.y*b),w:s(u.lubang.w*b),h:s(u.lubang.h*b)},l=a.penutup,x=ea(l.lubang,l.ukuran[0],(360-l.w)/2,l.atas,l.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${t} .sd-isi{background:${i.latar}${a.motif?` ${v(a.motif)} 0 0/48px 48px`:""}}
${n}{--a:${i.emas};--a2:${i.tinta};--gr:${i.emas};--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.tinta};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${aa.atas}px;padding-bottom:${aa.bawah}px;text-shadow:none}
/* d214: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang pucat. Diwarnai krem selama akar tema terpasang. */
html:has(${t}){background:${i.latar}}
/* d214 (bug Ringin, tinggi 0 px): panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi. */
${n}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${n}::before{display:none}
${n} .sd-lk-pita{display:none!important}
${n} .sd-lb{color:${i.tinta};letter-spacing:.22em}
${n} .sd-h2,${n} .sd-nm,${n} .sd-org-n{color:${i.tinta}}
${n} .sd-bd,${n} .sd-it{color:${i.tintaLembut}}
${n} .sd-kp>svg{display:none}
${n} .sd-kp::before{${r};margin-bottom:14px}
${t} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${n} .sd-btn{background:${i.tinta};border-color:${i.tinta};color:${i.kartu};border-radius:2px;text-shadow:none;box-shadow:3px 3px 0 ${i.emas}}
${n} .sd-btn--tipis{background:${i.kartu};border:2px solid ${i.tinta};color:${i.tinta};box-shadow:3px 3px 0 ${i.aksen}}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${n}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${n}[data-bagian=ayat] .sd-ay-k>svg,${n}[data-bagian=ayat] .sd-ay-q,${n}[data-bagian=ayat] .sd-ay-k::after{display:none}
${n}[data-bagian=ayat] .sd-ay-k::before{${r};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${n}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${n}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${n}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${n}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${n}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.tinta}}
${n}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${n} [data-badan-foto=bingkai]{position:relative;display:block;width:${u.w}px;height:${m}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${n} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${o(u.g)} 0 0/100% 100% no-repeat}
${n} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${s(p.x-1.5)}px;top:${s(p.y-1.5)}px;width:${s(p.w+3)}px;height:${s(p.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${W(u.lubang)};z-index:0}
${n} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${n} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${n} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat poster berkontur teal + bayang datar koral, rata kiri */
${n}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${e};text-align:left;align-items:flex-start}
${n}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${n}[data-bagian=acara] .sd-tglb{${e};padding:14px 18px 12px}
/* hitung mundur: foto LATAR selebar layar bertepi teal tegas (penyela, tanpa pudar) + empat ubin plakat */
${n} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${n} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${n} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${n} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${e}}
${n} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${n} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.tintaLembut};letter-spacing:.14em;text-shadow:none;opacity:1}
/* cerita: garis teal di kiri, tiap babak bertitik koral */
${n}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${n}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:${i.tinta}}
${n}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${n}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 4px ${i.tinta}}
${n}[data-bagian=cerita] .sd-bbk::after,${n}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${t} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${t} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${t} .gm-berat::before,${t} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${t} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${t} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${n}[data-bagian=galeri]{padding-top:${aa.atas-74}px}
/* galeri: foto LEPAS bertepi teal + bayang datar koral, benda di kakinya (ornamen) */
${n}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${n} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 2px ${i.tinta},5px 5px 0 2px ${i.aksen};background:${i.kartu}}
${n} .sd-g[data-badan-foto=lepas]>img,${n} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${n} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${n} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${n} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${n} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${n} .sd-g[data-badan-foto=latar]>img,${n} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat poster */
${n}[data-bagian=rsvp] .sd-form{${e};padding:24px 18px 22px;margin-top:20px;text-align:left}
${n}[data-bagian=rsvp] .sd-in{background:${i.latar};border:0;border-bottom:2px solid ${i.tinta};border-radius:0;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt span{border:2px solid ${i.tinta};border-radius:2px;background:transparent;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.tinta};border-color:${i.tinta};color:${i.kartu}}
${n}[data-bagian=rsvp] .sd-step button{border:2px solid ${i.tinta};border-radius:2px;color:${i.tinta};background:transparent}
${n}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:4px solid ${i.aksen};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${n}[data-bagian=amplop] .sd-rek{${e};padding:24px 18px 20px}
${n}[data-bagian=amplop] .sd-rek::before,${n}[data-bagian=amplop] .sd-rek::after{display:none}
${n}[data-bagian=amplop] .sd-kado{${e};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${n}[data-bagian=penutup]{padding-bottom:${l.tinggi+24}px}
${n}[data-bagian=penutup]::before,${n}[data-bagian=penutup]::after{display:none!important}
${n}[data-bagian=penutup] .sd-mk{display:none}
${n}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${t} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${l.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${t} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${l.tinggi}px;margin-left:-180px}
${t} .gm-pn-g{position:absolute;display:block;left:${(360-l.w)/2}px;top:${l.atas}px;width:${l.w}px;background-size:100% 100%;background-repeat:no-repeat}
${t} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${l.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${t} .gm-pn-isi{position:absolute;left:${s(x.x-1.5)}px;top:${s(x.y-1.5)}px;width:${s(x.w+3)}px;height:${s(x.h+3)}px;clip-path:${W(l.lubang)};background:${i.kartu2}}
${n} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${s(l.tinggi-x.y-x.h-1.5)}px;width:${s(x.w+3)}px;height:${s(x.h+3)}px;max-width:none;margin:0 0 0 ${s(x.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${W(l.lubang)};background:${i.kartu}}
${n} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${t} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${n} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${n} .sd-dan{font-size:max(15px,.55em)!important}
${n}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${t} .tu-isi .tu-ics,${t} .tu-isi .tu-video-luar{font-size:14px}
${n} .sd-ig,${n} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${t} .bd-l .fu-kg{animation:none!important}}`}function Ia(a){const t={id:a.id,bagian:Oa(a),cadangan:a.cadangan.map(o=>({rata:"tengah",lapis:[{d:"jauh",isi:o}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:o=>Ga(a,o)+(a.panggung?`
${fa(o,a.panggung)}`:"")},n=a.latarCss.map(o=>Z(o));return{badan:t,latar:n,pasang:o=>{const r=ha(o,t),e={rata:"tengah",lapis:[{d:"tengah",isi:n.map(b=>({g:b,x:0,y:0,w:0}))}]},u={...t,bagian:{},cadangan:[e,...Object.values(t.bagian).filter(b=>!!b),...t.cadangan]};return{...r,bagian:(b,m,p)=>{r.bagian?.(b,m,p),Pa(a,b,m)},sesudah:(b,m)=>{wa(t,b),m.gerak&&ya(u,m),o.sesudah?.(b,m),a.panggung&&xa(b,a.panggung,m)}}}}}function Pa(a,t,n,i){if(t==="galeri"&&n.prepend(d("i",{class:"gm-berat","data-gm-berat":Ra,"aria-hidden":"true"})),t==="penutup"){const o=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),r=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${J(a.penutup.g)}`})));n.prepend(o,r)}}const C=(a,t,n,i,o=34)=>g(t,a==="kiri"?o:0,i,n,{...a==="kanan"?{kanan:o}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05}),z=(a,t,n)=>g(t,a==="kiri"?40:0,n,t.startsWith("burung")?24:14,{...a==="kanan"?{kanan:40}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Da={ayat:[C("kanan","balon-d",22,0)],mempelai:[z("kiri","kilau-a",20)],acara:[C("kiri","balon-f",22,0)],hitungMundur:[z("kanan","burung-a",30)],cerita:[C("kanan","balon-e",22,0)],galeri:[],rsvp:[z("kiri","kilau-c",24)],amplop:[z("kanan","burung-b",34)],penutup:[z("kanan","kilau-b",18),g("awan-b",0,0,60,{kanan:30,bawah:6,masuk:"bangkit"})]},Ma=[g("awan-c",0,0,52,{kanan:-6,bawah:-10,masuk:"tumbuh",o:"50% 100%"})],E=(a,t)=>Q(a,t),F=(a,t,n,i,o,r={})=>({isi:v(a),x:t,y:n,w:i,h:E(a,i),k:o,masuk:"bawah",...r}),R=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},f=(a,t,n,i,o={})=>{const r=R(t);return F(a,r.x,n,i,1,{...r.kanan!==void 0?{kanan:r.kanan,masuk:"kanan"}:{masuk:"kiri"},...o})},h=(a,t,n,i)=>{const o=R(t);return F(a,o.x,n,i,2,{...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:"jatuh",hidup:"ayun"})},A=(a,t,n,i)=>{const o=R(t),r=!a.startsWith("balon");return F(a,o.x,0,i,r?4:2,{dari:"tengah",p:n,...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:r?"tumbuh":"jatuh",hidup:r?a.startsWith("kilau")?"kelip":"kepak":"ayun"})},w=(a,t,n,i=.45)=>{const o=R(t);return F(a,o.x,-s(E(a,n)*i),n,3,{dari:"bawah",...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:"tumbuh"})},y=(a,t,n,i)=>{const o=R(t),r=o.kanan===void 0;return F(a,o.x,n,i,4,{...r?{}:{kanan:o.kanan},masuk:r?"kiri":"kanan",hidup:a.startsWith("kilau")?"kelip":"kepak"})},Ha=[{isi:v("bendera-tepi"),x:-14,y:-60,w:40,h:E("bendera-tepi",40),jarak:-130},{isi:v("awan-tepi"),x:0,kanan:-14,y:-60,w:40,h:E("awan-tepi",40),jarak:-190},{isi:v("awan-a"),x:-70,y:-30,dari:"bawah",w:116,h:E("awan-a",116),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:v("awan-c"),x:0,kanan:-60,y:-30,dari:"bawah",w:100,h:E("awan-c",100),jarak:-34,jarakX:8,hidup:"ayun"}],Wa={tembus:!0,kepala:".sd-kp",dunia:Ha,bagian:{ayat:[f("arak-b",{x:14},-40,110),h("balon-a",{kanan:30},6,40),w("awan-a",{x:12},96,.55),y("burung-a",{kanan:86},52,24)],mempelai:[A("balon-e",{x:30},30,30),A("kilau-c",{kanan:44},54,16),A("burung-c",{kanan:40},78,22),f("balon-g",{kanan:34},-30,26),h("balon-c",{x:40},4,38),w("awan-c",{kanan:12},104,.5),y("kilau-a",{x:80},46,16)],acara:[A("balon-b",{kanan:34},44,30),A("kilau-b",{kanan:46},76,12),f("arak-c",{kanan:0},-10,50),h("balon-f",{kanan:22},0,36),w("awan-b",{x:16},80),y("burung-b",{kanan:76},60,24)],hitungMundur:[f("arak-a",{x:10},-30,120,{dari:"bawah"}),h("balon-d",{kanan:40},0,34),w("awan-a",{kanan:14},100),y("kilau-a",{x:80},34,14)],cerita:[A("balon-g",{kanan:34},50,30),f("balon-d",{x:30},-30,26),h("balon-e",{kanan:12},4,36),w("awan-c",{kanan:10},100,.55),y("burung-c",{x:84},56,22)],galeri:[f("arak-b",{x:10},-50,110,{dari:"bawah"}),h("balon-b",{kanan:4},4,28),w("awan-b",{kanan:14},74,.55),y("kilau-c",{x:50},24,16)],rsvp:[A("balon-a",{kanan:34},40,30),A("kilau-b",{x:46},70,12),f("arak-c",{kanan:10},-26,110),h("balon-c",{x:50},-4,36),w("awan-a",{x:12},110,.5),y("burung-a",{kanan:80},50,24)],amplop:[f("balon-f",{x:34},-30,26),h("balon-g",{kanan:64},4,36),w("awan-c",{x:14},90),y("kilau-a",{kanan:66},40,14)],penutup:[f("arak-a",{x:10},-40,110),h("balon-e",{kanan:50},-4,32),w("awan-b",{x:14},90,0),y("burung-b",{kanan:88},40,22)]}},oa=420,Xa={id:"pastel-balon-fajar",warna:{latar:c.krem,kartu:c.kartu,kartu2:c.krem,emas:c.teal,aksen:c.koral,tinta:c.teal,tintaLembut:c.tealRedup,gelap:c.teal},tanda:{g:"tanda",w:20,h:24},tepi:Da,cadangan:[[z("kiri","kilau-a",20)],[C("kanan","balon-b",20,0)]],kakiGaleri:Ma,berat:{g:"b-pemisah",w:oa,h:Q("b-pemisah",oa),kiri:-30},bingkai:{g:"b-bingkai",ukuran:N["b-bingkai"],lubang:Y["b-bingkai"],w:240},penutup:{g:"b-jendela",ukuran:N["b-jendela"],lubang:Y["b-jendela"],w:220,tinggi:s(Q("b-jendela",220)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","bendera-tepi","awan-tepi","awan-a","awan-c"],motif:"motif",panggung:Wa},Ca=Ia(Xa),Ya="pastel-balon-fajar",Ja={id:Ya,nama:"Poster Balon Udara",rak:"pastel",keluarga:"pastel",deskripsi:"Ilustrasi poster sablon empat warna: langit fajar berpita, awan berlapis, dan balon udara bercorak. Diketuk, kamera naik bersama balon besar, foto kalian menunggu di bingkai rotan yang tergantung dari keranjangnya.",palet:{kertas:"#F6EBD9",kertas2:"#FBF4E8",tinta:"#2E5E68",aksen:"#EE8B6A",aksen2:"#F3BF5A"},huruf:"jakarta-modern",sampul:"tengah",pola:"foto-kaca",bingkai:"bulat",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"senja",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kisi",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},dn=[pa(Ja,Ca.pasang(Fa()))];export{Ya as ID_BALON_SABLON,dn as MODUL_BALON_SABLON,Ja as RESEP_BALON_SABLON};
