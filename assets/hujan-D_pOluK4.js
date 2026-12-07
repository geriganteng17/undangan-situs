import{b as sa}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as pa,P as ra}from"./warna-B27sBZ23.js";import{g as da}from"./kamera-satu-CS1ZLLOW.js";import{b as ba,p as ua,c as ga,g as la}from"./hidup-lQ5FarBG.js";import{l as q,R as p,p as ha,t as G}from"./bersama-CxwtnWtH.js";import{a as ma,c as ca}from"./panggung-gulir-sh7epuNo.js";import{d as ka,t as $a,p as xa}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const y={"b-bingkai":[240,300],"b-jendela":[240,280],"b-pita-a":[420,70],"b-pita-b":[420,90],"b-pita-c":[420,86],"daun-a":[60,130],"daun-b":[50,140],"daun-c":[64,110],"h-latar":[520,1100],"h-masjid":[170,150],"h-payung":[480,470],"hujan-a":[96,384],"hujan-b":[96,384],"hujan-c":[96,384],katak:[40,32],"lampu-a":[20,140],"lampu-b":[40,150],"lampu-c":[20,60],motif:[48,48],papan:[300,130],"payung-a":[38,96],"payung-b":[38,96],"payung-c":[38,96],"pita-lantai":[840,180],"pita-pagar":[520,120],"pohon-a":[110,190],"pohon-b":[100,210],"pohon-c":[100,150],"pot-a":[40,56],"pot-b":[44,50],"pot-c":[36,62],"rumpun-a":[50,34],"rumpun-b":[60,40],"rumpun-c":[40,30],"s-atap":[410,120],"s-serambi":[270,210],"s-tiang":[100,760],tanda:[20,24],"tepi-ka":[40,900],"tepi-ki":[40,900],"tetes-a":[12,20],"tetes-b":[22,22],"tetes-c":[14,30]},K={"h-payung":{x:132,y:176,w:216,h:264,poli:[[0,100],[0,8.3],[6.3,6.7],[12.5,5.1],[18.8,3.7],[25,2.4],[31.3,1.4],[37.5,.6],[43.8,.2],[50,0],[56.3,.2],[62.5,.6],[68.8,1.4],[75,2.4],[81.3,3.7],[87.5,5.1],[93.8,6.7],[100,8.3],[100,100]]},"b-bingkai":{x:46,y:76,w:148,h:178,poli:[[0,100],[0,25.8],[1,20.7],[3.8,15.9],[8.4,11.5],[14.6,7.5],[22.2,4.3],[30.9,2],[40.2,.5],[50,0],[59.8,.5],[69.1,2],[77.8,4.3],[85.4,7.5],[91.6,11.5],[96.2,15.9],[99,20.7],[100,25.8],[100,100]]},"b-jendela":{x:84,y:96,w:72,h:128,poli:[[0,100],[0,15.6],[1.7,11.6],[6.7,7.8],[14.6,4.6],[25,2.1],[37.1,.5],[50,0],[62.9,.5],[75,2.1],[85.4,4.6],[93.3,7.8],[98.3,11.6],[100,15.6],[100,100]]}},fa="/Program%20Files/Git/",J=a=>`tema/aset/hujan/unik/${a}.svg`,c=a=>`url("${fa}${J(a)}")`,F=a=>ba(J(a)),H=(a,n)=>p(n*y[a][1]/y[a][0]);function ja(a){return Object.entries(y).map(([n,[t,i]])=>`${a} .${F(n)}{background-image:${c(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const u=(a,n,t,i,e={})=>({g:J(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),wa=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",ya=a=>H(wa(a),a.w),_=(a,n,t,i,e,o=0,g={})=>u(a,n,t,i,{o:"50% 100%",a:.6,l:e,d:o,...g}),B=(a,n,t,i,e,o=0,g={})=>u(a,n,t,i,{o:"50% 0%",a:1.6,l:e,d:o,...g}),N=(a,n,t,i,e,o=0)=>u(a,n,t,i,{o:"50% 0%",a:2.4,l:e,d:o}),j={kertas:"#E8E4D8",tinta:"#1F2C40",hujan:"#7E98AE",kunyit:"#E2A83A",kartu:"#F3F0E7",tintaRedup:"#3D4A60"},W={tunda:.2,lama:2.9,lengkung:"cubic-bezier(.36,.06,.64,.96)"},aa=360,S={x:-60,y:110,w:480},I=q(K["h-payung"],y["h-payung"][0],S.x,S.y,S.w),P={x:p(I.x-1.5),y:p(I.y-1.5),w:p(I.w+3),h:p(I.h+3)},Y={x:-80,y:-190,w:520},A=548,M=[{nama:"latar",geser:40,isi:[u("h-latar",Y.x,Y.y,Y.w)]},{nama:"jauh",geser:70,isi:[u("h-masjid",-34,300,150),_("pohon-b",300,250,60,9.6,-2),_("pohon-a",248,318,56,10)]},{nama:"jauh2",geser:100,isi:[u("pita-pagar",-80,420,520)]},{nama:"tengah",geser:135,isi:[_("pohon-a",-40,330,100,10.4,-1),_("pohon-c",278,370,96,9,-3),u("lampu-a",52,404,20),u("lampu-b",296,400,38),u("lampu-c",8,488,18)]},{nama:"payung",geser:170,isi:[u("h-payung",S.x,S.y,S.w)]},{nama:"depan",geser:230,isi:[u("pot-a",2,A-56,40),u("payung-a",36,A-92,36),u("pot-c",320,A-62,36),u("payung-b",294,A-92,36),u("katak",262,A-22,28),_("rumpun-b",330,A-30,44,7.4)]},{nama:"dekat",geser:290,isi:[B("daun-a",-10,-10,54,7.4,0),B("daun-c",40,-14,44,8.2,-1),B("daun-b",0,-8,40,6.8,-2,{kanan:-4}),B("daun-a",0,-20,40,7.8,-1,{kanan:40}),N("tetes-a",120,30,10,3.2),N("tetes-b",250,56,16,3.8,-1),N("tetes-c",196,20,10,3.4,-2),N("tetes-a",90,120,8,4,-1)]}],Q=a=>`translate3d(${a.geser}px,0,0)`,ta=(()=>{const a=p(aa*1.25),n=a+12,t=y["pita-lantai"][0];return{geser:a,sampul:n,lebar:t,y:A,h:y["pita-lantai"][1]}})(),X=[{g:"hujan-a",lama:1.4,z:1},{g:"hujan-b",lama:1,z:5},{g:"hujan-c",lama:.75,z:6}],va={w:96,h:384},na={atap:[u("s-atap",-20,-16,410,{o:"50% 0%",a:.2,l:12})],tiang:[u("s-tiang",-26,-24,100,{o:"0% 50%",a:.3,l:11}),N("tetes-b",96,210,14,3.6,-1)],serambi:[u("s-serambi",-30,520,270,{o:"30% 100%",a:.2,l:9}),B("daun-c",300,-10,50,7.2,-1)]},O=["atap","tiang","serambi"],Aa=a=>{const n=a.kanan!==void 0?360-a.kanan-a.w:a.x;return{x0:n,x1:n+a.w,y0:a.y,y1:a.y+ya(a)}},za=a=>na[a].map(Aa),Ua={atap:1.34,tiang:1.42,serambi:1.62},ia=Object.fromEntries(O.map(a=>[a,Math.max(p(aa*Ua[a]),-da(za(a),{arah:[-1,0],skala:1,pangkal:[180,360]})[0])])),R={x:50,w:260,y:92,h:100},V={w:220},Z={judul:ia.atap,kaki:ta.geser},ea=(a,n)=>{const t=la(a,n,!0);return t.setAttribute("data-fu-tetap",""),t},E={x:50,w:260,y:576,h:108},oa=a=>d("i",{class:`hjb-pita hjb-pita-${a}`,"aria-hidden":"true"}),Ha=a=>d("i",{class:`hjb-hujan hjb-hujan-${a}`,"data-hjb-hujan":String(a),"aria-hidden":"true"});function Sa(a,n){const t=d("div",{class:`hjb-d hjb-d-${a.nama}`,"data-hjb-dunia":a.nama,"aria-hidden":a.nama==="payung"?"false":"true"});return a.nama==="payung"&&n&&t.append(d("div",{class:"hjb-bingkai"},n)),t.append(ea(`hjb-g hjb-g-${a.nama}`,a.isi)),t}function _a(a){a.classList.add("hjb-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=d("div",{class:"hjb-h-teks","data-hjb-teks":""});for(const r of[...a.children])if(!(r===n||r.classList.contains("sd-lk")||r.classList.contains("sd-ptk"))){if(!n&&r.querySelector(":scope > .sd-mk")){r.remove();continue}i.append(r)}const e=n&&t?d("div",{class:"hjb-foto","data-hjb-foto":""},n):d("div",{class:"hjb-foto hjb-foto--kosong","aria-hidden":"true"},d("i",{class:`hjb-foto-hias ${F("payung-a")}`}),d("i",{class:`hjb-foto-hias2 ${F("payung-c")}`}));n&&!t&&n.remove();const o=M.map(r=>Sa(r,e));o.splice(M.findIndex(r=>r.nama==="depan"),0,oa("h")),o.push(...X.map((r,l)=>Ha(l)));const g=d("div",{class:"hjb-panggung gu-lewati"},...o,i);a.prepend(d("div",{class:"hjb-klip"},g),d("i",{class:"hjb-ruang","aria-hidden":"true"}))}function Ea(a,n,t){a==="sampul"&&_a(n)}function Ba(a){const n=`${a}.sd-m1`,t=W,i=`${t.lama}s ${t.lengkung} ${t.tunda}s both`,e=ra,o=j,g=(s,h)=>`content:"";position:absolute;left:-${s}px;right:-${s}px;top:-${h}px;bottom:-${h}px;z-index:-1;pointer-events:none;background:${c("papan")} 0 0/100% 100% no-repeat`,r={latar:0,jauh:2,jauh2:3,tengah:4,payung:7,depan:9,dekat:10},l={atap:9,tiang:10,serambi:11},b=ta,m=va;return`
${ja(a)}
${a}{background:${o.kertas}}
${a} .sd-isi{background:${o.kertas}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* sisa resep pembuka (cincin dari tombol / bingkai garis): tidak dipakai, bukaan = kamera melangkah ke halaman */
${a} .sd-rip,${a} .sd-bk-g{display:none!important}
${a} .sd-dan{color:${o.tinta}!important}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat bergeser ke kanan) */
${a} .fu-cv{background:transparent!important}
${a} .hjb-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${a} .hjb-l>.hjb-isi{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform}
${a} .hjb-l>.hjb-isi>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px}
${O.map(s=>`${a} .hjb-l-${s}{z-index:${l[s]}}`).join("")}
${a} .hjb-l-pita{z-index:8}
${a} .hjb-teks{position:absolute;left:${R.x}px;width:${R.w}px;top:${R.y}px;height:${R.h}px;z-index:12;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.tinta}}
${a} .hjb-teks::before{${g(20,16)}}
${a} .hjb-teks .sd-lb{color:${o.tinta};letter-spacing:.3em}
${a} .hjb-teks .sd-nm{margin-top:2px;font-size:34px;line-height:1.04;color:${o.tinta};max-width:100%}
${a} .hjb-teks .sd-nm span{font-size:inherit}
${a} .hjb-teks .sd-cv-tgl{margin-top:4px;color:${o.tinta}}
/* kaki Kepada: papan kayu kertas (gambar), bukan kartu putih */
${a} .hjb-kaki{position:absolute;left:50%;bottom:max(24px,calc(${e} + 22px));width:${V.w}px;margin-left:-${V.w/2}px;z-index:13;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.tinta};padding:14px 0 14px}
${a} .hjb-kaki::before{${g(14,0)}}
${a} .hjb-kaki .sd-lb{color:${o.tinta}}
${a} .hjb-kaki .sd-btn{margin-top:8px;background:${o.tinta};border-color:${o.tinta};color:${o.kertas};border-radius:20px;text-shadow:none;box-shadow:0 3px 0 ${o.kunyit}}
/* ---------- BUKAAN: SATU kamera geser ke kanan (keyframe transform saja, tanpa skala, tanpa pudar) */
${O.map(s=>`@keyframes hjb-k-${s}{to{transform:translate3d(-${ia[s]}px,0,0)}}
${n} .hjb-l-${s}>.hjb-isi{animation:hjb-k-${s} ${i}}`).join(`
`)}
@keyframes hjb-k-teks{to{transform:translate3d(-${Z.judul}px,0,0)}}
@keyframes hjb-k-kaki{to{transform:translate3d(-${Z.kaki}px,0,0)}}
${n} .hjb-teks{animation:hjb-k-teks ${i}}
${n} .hjb-kaki{animation:hjb-k-kaki ${i}}
${n} .hjb-teks,${n} .hjb-kaki{pointer-events:none}
${M.map(s=>`@keyframes hjb-masuk-${s.nama}{from{transform:${Q(s)}}}
${n} .hjb-d-${s.nama}{animation:hjb-masuk-${s.nama} ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .hjb-d-${s.nama}{transform:${Q(s)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .hjb-h-teks{visibility:hidden}
/* PITA LANTAI: potongan sampul (bg 0) + lanjutan halaman 1 (bg -${b.sampul}px), geser SAMA, lengkung SAMA = satu pita */
${a} .hjb-pita{position:absolute;display:block;pointer-events:none;background-image:${c("pita-lantai")};background-repeat:no-repeat;background-size:${b.lebar}px ${b.h}px}
${a} .hjb-pita-s{left:-12px;top:${b.y}px;width:${b.sampul}px;height:${b.h}px;background-position:0 0}
${a} .hjb-pita-h{left:0;top:${b.y}px;width:${b.lebar-b.sampul}px;height:${b.h}px;background-position:-${b.sampul}px 0;z-index:8}
@keyframes hjb-k-pita{to{transform:translate3d(-${b.geser}px,0,0)}}
@keyframes hjb-datang-pita{from{transform:translate3d(${b.geser}px,0,0)}}
${n} .hjb-l-pita>.hjb-isi{animation:hjb-k-pita ${i}}
${n} .hjb-pita-h{animation:hjb-datang-pita ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .hjb-pita-h{visibility:hidden}
/* HUJAN: ubin garis miring bergeser satu ubin per putaran (transform saja, tanpa jahitan, tanpa pudar) */
${a} .hjb-hujan{position:absolute;left:0;top:-${m.h}px;width:${360+m.w*2}px;height:${720+m.h*2}px;pointer-events:none;background-repeat:repeat;background-size:${m.w}px ${m.h}px;will-change:transform}
${X.map((s,h)=>`${a} .hjb-hujan-${h}{background-image:${c(s.g)};z-index:${s.z}}`).join(`
`)}
@keyframes hjb-hujan{to{transform:translate3d(-${m.w}px,${m.h}px,0)}}
${X.map((s,h)=>`${a} .hjb-hujan-${h}{animation:hjb-hujan ${s.lama}s linear infinite}`).join(`
`)}
/* ---------- halaman pertama */
${a} .hjb-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.kertas}}
${a} .hjb-hero>.hjb-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .hjb-hero>.hjb-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .hjb-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%;overflow:hidden}
${a} .hjb-d{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform;pointer-events:none}
${M.map(s=>`${a} .hjb-d-${s.nama}{z-index:${r[s.nama]}}`).join("")}
${a} .hjb-d-payung>.fu-grup{z-index:1}
/* FOTO DI BAWAH PAYUNG: foto = lapis sendiri DI BAWAH gambar payung; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .hjb-bingkai{pointer-events:auto;position:absolute;left:${P.x}px;top:${P.y}px;width:${P.w}px;height:${P.h}px;z-index:0;overflow:hidden;isolation:isolate;clip-path:${G(K["h-payung"])};background:${o.kertas}}
${a} .hjb-foto{position:absolute;inset:0;overflow:hidden}
${a} .hjb-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.kertas};opacity:1!important;transform:none!important;transition:none!important}
${a} .hjb-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .hjb-foto .sd-fr>img,${a} .hjb-foto .sd-fr>svg{object-position:50% 30%}
${a} .hjb-foto--kosong{background:${o.kertas}}
${a} .hjb-foto-hias{position:absolute;left:24%;top:30%;width:22%;display:block;background-size:100% 100%}
${a} .hjb-foto-hias2{position:absolute;left:54%;top:34%;width:20%;display:block;background-size:100% 100%}
${a} .hjb-tunggu{opacity:0}
${a} .hjb-h-teks{position:absolute;left:${E.x}px;width:${E.w}px;bottom:max(${720-E.y-E.h}px,calc(${e} + 28px));min-height:${E.h}px;z-index:12;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.tinta}}
${a} .hjb-h-teks::before{${g(22,10)}}
${a} .hjb-h-teks .sd-lb{color:${o.tinta};letter-spacing:.26em}
${a} .hjb-h-teks .sd-lebar{max-width:100%}
${a} .hjb-h-teks .sd-nm{margin-top:2px;font-size:30px;line-height:1.04;color:${o.tinta};max-width:100%}
${a} .hjb-h-teks .sd-nm span{font-size:inherit}
${a} .hjb-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .hjb-h-teks .sd-hero-tgl{margin-top:4px;padding:0;border:0;color:${o.tinta}}
@media (prefers-reduced-motion:reduce){${a} .hjb-d,${a} .hjb-l>.hjb-isi,${a} .hjb-teks,${a} .hjb-kaki,${a} .hjb-pita-h,${a} .hjb-hujan{animation:none!important}${a} .hjb-tunggu{opacity:1}}`}const Na={foto:.5,teks:.84};function La(a){return d("div",{class:`hjb-l hjb-l-${a}`,"data-lapis":a,"aria-hidden":"true"},d("div",{class:"hjb-isi"},ea(`hjb-g hjb-g-s-${a}`,na[a])))}function Ta(){return{susun:"hujan-berdua-serambi",sampul:a=>[...O.map(n=>La(n)),d("div",{class:"hjb-l hjb-l-pita","data-lapis":"pita","aria-hidden":"true"},d("div",{class:"hjb-isi"},oa("s"))),d("div",{class:"sd-cv-t hjb-teks"},a.label,a.nama(!1,22),a.tgl),d("div",{class:"hjb-kaki"},a.kepada,a.tombol)],bagian:Ea,css:a=>`${ga(a)}${Ba(a)}`,sesudah:(a,n)=>{!n.gerak||pa()==="hemat"||(ha(a,n,"[data-hjb-foto-tahan]","[data-hjb-teks]","hjb-tunggu",Na),ua(a,n))},durasiBuka:Math.round((W.tunda+W.lama)*1e3),porsiSambung:.3}}const C={atas:92,bawah:40};function Ia(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","tengah"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","tengah"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Pa(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=c,o=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(${i.emas},${i.emas}) 0 50%/44px 2px no-repeat,linear-gradient(${i.emas},${i.emas}) 100% 50%/44px 2px no-repeat`,g=`background:${i.kartu};border:2px solid ${i.tinta};border-radius:14px;box-shadow:5px 5px 0 ${i.aksen}`,r=a.bingkai,l=r.w/r.ukuran[0],b=p(r.ukuran[1]*l),m={x:p(r.lubang.x*l),y:p(r.lubang.y*l),w:p(r.lubang.w*l),h:p(r.lubang.h*l)},s=a.penutup,h=q(s.lubang,s.ukuran[0],(360-s.w)/2,s.atas,s.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${c(a.motif)} 0 0/48px 48px`:""}}
${t}{--a:${i.emas};--a2:${i.tinta};--gr:${i.emas};--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.tinta};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${C.atas}px;padding-bottom:${C.bawah}px;text-shadow:none}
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
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${r.w}px;height:${b}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(r.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${p(m.x-1.5)}px;top:${p(m.y-1.5)}px;width:${p(m.w+3)}px;height:${p(m.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${G(r.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat poster berkontur tinta + bayang datar biru hujan, rata tengah */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${g};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${g};padding:14px 18px 12px}
/* hitung mundur: foto LATAR selebar layar bertepi tinta tegas (penyela, tanpa pudar) + empat ubin plakat */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${g}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.tintaLembut};letter-spacing:.14em;text-shadow:none;opacity:1}
/* cerita: garis tinta di kiri, tiap babak bertitik tembaga */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:${i.tinta}}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 4px ${i.tinta}}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* PITA HIAS: benda selebar layar di kepala 3 bagian saja, di aliran (tulisan tidak menimpanya); batas lain = jeda tenang */
${n} .gm-berat{position:relative;display:block;margin:0 0 26px;max-width:none;pointer-events:none;z-index:1;background:0 0/100% 100% no-repeat}
${a.pita.map(v=>`${t}[data-bagian=${v.bagian}]>.gm-berat{width:${v.w}px;height:${v.h}px;margin-left:${v.kiri}px;background-image:${e(v.g)}}${t}[data-bagian=${v.bagian}]{padding-top:${C.atas-v.h+8}px}`).join(`
`)}
/* galeri: foto LEPAS bertepi tinta + bayang datar biru hujan, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:10px;box-shadow:0 0 0 2px ${i.tinta},5px 5px 0 2px ${i.aksen};background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat poster */
${t}[data-bagian=rsvp] .sd-form{${g};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:${i.latar};border:0;border-bottom:2px solid ${i.tinta};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:2px solid ${i.tinta};border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.tinta};border-color:${i.tinta};color:${i.kartu}}
${t}[data-bagian=rsvp] .sd-step button{border:2px solid ${i.tinta};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:4px solid ${i.aksen};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${g};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${g};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai). Set foto tunggal
   (tanpa slot penutup) = pintu diisi dua payung bersandar, bukan jendela kosong; foto (z 1) menutupinya bila ada. */
${t}[data-bagian=penutup]{padding-bottom:${s.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${s.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${s.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-s.w)/2}px;top:${s.atas}px;width:${s.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${s.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${p(h.x-1.5)}px;top:${p(h.y-1.5)}px;width:${p(h.w+3)}px;height:${p(h.h+3)}px;clip-path:${G(s.lubang)};background:${c("payung-a")} 30% 100%/auto 70% no-repeat,${c("payung-c")} 72% 100%/auto 64% no-repeat,${i.kartu2}}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${p(s.tinggi-h.y-h.h-1.5)}px;width:${p(h.w+3)}px;height:${p(h.h+3)}px;max-width:none;margin:0 0 0 ${p(h.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${G(s.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Ra(a){const n={id:a.id,bagian:Ia(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>Pa(a,e)+(a.panggung?`
${ca(e,a.panggung)}`:"")},t=a.latarCss.map(e=>J(e));return{badan:n,latar:t,pasang:e=>{const o=ka(e,n),g={rata:"tengah",lapis:[{d:"tengah",isi:t.map(l=>({g:l,x:0,y:0,w:0}))}]},r={...n,bagian:{},cadangan:[g,...Object.values(n.bagian).filter(l=>!!l),...n.cadangan]};return{...o,bagian:(l,b,m)=>{o.bagian?.(l,b,m),Ga(a,l,b)},sesudah:(l,b)=>{$a(n,l),b.gerak&&xa(r,b),e.sesudah?.(l,b),a.panggung&&ma(l,a.panggung,b)}}}}}function Ga(a,n,t,i){if(a.pita.find(o=>o.bagian===n)&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":`pita-${n}`,"aria-hidden":"true"})),n==="penutup"){const o=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),g=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${F(a.penutup.g)}`})));t.prepend(o,g)}}const D=(a,n,t,i,e=6)=>u(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05}),z=(a,n,t)=>u(n,a==="kiri"?8:0,t,n==="tetes-b"?16:10,{...a==="kanan"?{kanan:8}:{},masuk:"mekar",o:"50% 0%",a:2,l:3.4}),Da={ayat:[D("kanan","daun-b",20,0)],mempelai:[z("kiri","tetes-a",20)],acara:[D("kiri","daun-c",22,0)],hitungMundur:[z("kanan","tetes-b",30)],cerita:[D("kanan","daun-a",20,0)],galeri:[],rsvp:[z("kiri","tetes-c",24)],amplop:[z("kanan","tetes-a",34)],penutup:[z("kanan","tetes-b",18),u("rumpun-c",0,0,50,{kanan:30,bawah:6,masuk:"bangkit"})]},Ka=[u("pot-b",0,0,30,{kanan:4,bawah:-6,masuk:"tumbuh",o:"50% 100%"})],U=(a,n)=>H(a,n),L=(a,n,t,i,e,o={})=>({isi:c(a),x:n,y:t,w:i,h:U(a,i),k:e,masuk:"bawah",...o}),T=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},k=(a,n,t,i,e={})=>{const o=T(n);return L(a,o.x,t,i,1,{...o.kanan!==void 0?{kanan:o.kanan,masuk:"kanan"}:{masuk:"kiri"},...e})},$=(a,n,t,i)=>{const e=T(n);return L(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},w=(a,n,t,i)=>{const e=T(n),o=a.startsWith("tetes");return L(a,e.x,0,i,o?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},x=(a,n,t,i=.45)=>{const e=T(n);return L(a,e.x,-p(U(a,t)*i),t,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},f=(a,n,t,i)=>{const e=T(n),o=e.kanan===void 0;return L(a,e.x,t,i,4,{...o?{}:{kanan:e.kanan},masuk:"jatuh",hidup:"ayun"})},Fa=[{isi:c("tepi-ki"),x:-14,y:-60,w:40,h:U("tepi-ki",40),jarak:-130},{isi:c("tepi-ka"),x:0,kanan:-14,y:-60,w:40,h:U("tepi-ka",40),jarak:-190},{isi:c("rumpun-b"),x:-48,y:-18,dari:"bawah",w:84,h:U("rumpun-b",84),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:c("rumpun-a"),x:0,kanan:-40,y:-18,dari:"bawah",w:76,h:U("rumpun-a",76),jarak:-34,jarakX:8,hidup:"ayun"}],Ma={tembus:!0,kepala:".sd-kp",dunia:Fa,bagian:{ayat:[k("lampu-a",{x:8},-60,12),$("daun-a",{kanan:4},6,26),x("rumpun-a",{x:12},70,.55),f("tetes-a",{kanan:10},52,10)],mempelai:[w("daun-c",{x:2},30,20),w("tetes-c",{kanan:10},54,12),w("tetes-a",{kanan:12},78,10),k("pot-c",{kanan:6},-30,22),$("daun-b",{x:6},4,22),x("rumpun-c",{kanan:12},70,.5),f("tetes-b",{x:8},46,16)],acara:[w("daun-b",{kanan:4},44,24),w("tetes-a",{kanan:14},76,10),k("payung-a",{kanan:4},-10,16),$("daun-a",{x:6},0,24),x("rumpun-b",{x:16},70),f("tetes-c",{x:10},60,12)],hitungMundur:[k("pot-a",{x:6},-60,24,{dari:"bawah"}),$("daun-c",{kanan:6},0,24),x("rumpun-a",{kanan:14},70),f("tetes-a",{x:12},34,10)],cerita:[w("tetes-b",{kanan:8},50,16),k("lampu-c",{x:8},-30,14),$("daun-b",{x:4},4,22),x("rumpun-c",{kanan:10},70,.55),f("tetes-c",{kanan:8},56,12)],galeri:[k("payung-b",{x:4},-90,16,{dari:"bawah"}),$("daun-c",{kanan:6},4,24),x("rumpun-b",{kanan:14},64,.55),f("tetes-a",{x:10},24,10)],rsvp:[w("daun-a",{kanan:6},40,24),w("tetes-b",{x:12},70,16),k("pot-b",{kanan:6},-26,24),$("daun-b",{x:4},-4,22),x("rumpun-a",{x:12},76,.5),f("tetes-c",{kanan:10},50,12)],amplop:[k("payung-c",{x:4},-30,16),$("daun-a",{kanan:6},4,24),x("rumpun-c",{x:14},64),f("tetes-b",{kanan:12},40,16)],penutup:[k("lampu-a",{x:8},-40,12),$("daun-c",{kanan:6},-4,24),x("rumpun-b",{x:14},64,0),f("tetes-a",{kanan:10},40,10)]}},Oa=[{bagian:"mempelai",g:"b-pita-a",w:420,h:p(H("b-pita-a",420)),kiri:-30},{bagian:"galeri",g:"b-pita-b",w:420,h:p(H("b-pita-b",420)),kiri:-30},{bagian:"rsvp",g:"b-pita-c",w:420,h:p(H("b-pita-c",420)),kiri:-30}],Ja={id:"islami-hujan-berdua",warna:{latar:j.kertas,kartu:j.kartu,kartu2:j.kertas,emas:j.tinta,aksen:j.hujan,tinta:j.tinta,tintaLembut:j.tintaRedup,gelap:j.tinta},tanda:{g:"tanda",w:20,h:24},tepi:Da,cadangan:[[z("kiri","tetes-a",20)],[D("kanan","daun-b",20,0)]],kakiGaleri:Ka,pita:Oa,bingkai:{g:"b-bingkai",ukuran:y["b-bingkai"],lubang:K["b-bingkai"],w:240},penutup:{g:"b-jendela",ukuran:y["b-jendela"],lubang:K["b-jendela"],w:240,tinggi:p(H("b-jendela",240)+6),atas:0},latarCss:["tanda","b-pita-a","b-pita-b","b-pita-c","b-bingkai","b-jendela","payung-a","payung-c","motif","tepi-ki","tepi-ka","rumpun-a","rumpun-b"],motif:"motif",panggung:Ma},Ya=Ra(Ja),Ca="islami-hujan-berdua",Wa={id:Ca,nama:"Hujan Berdua",rak:"islami",keluarga:"islami",deskripsi:"Ilustrasi guas datar: halaman masjid basah saat hujan, payung kuning, genangan yang memantulkan lampu, dan kucing tidur di serambi. Foto kalian di bawah payung besar; diketuk, kamera melangkah dari serambi ke halaman.",palet:{kertas:"#E8E4D8",kertas2:"#F3F0E7",tinta:"#1F2C40",aksen:"#E2A83A",aksen2:"#7E98AE"},huruf:"playfair-miring",sampul:"tengah",pola:"foto-kaca",bingkai:"lengkung",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"senja",pembuka:"angkat",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"mozaik",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},pt=[sa(Wa,Ya.pasang(Ta()))];export{Ca as ID_HUJAN_BERDUA,pt as MODUL_HUJAN_BERDUA,Wa as RESEP_HUJAN_BERDUA};
