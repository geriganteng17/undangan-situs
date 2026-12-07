import{b as ea}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as ia,P as oa}from"./warna-B27sBZ23.js";import{K as ra,g as R,a as sa}from"./kamera-satu-CS1ZLLOW.js";import{b as pa,p as da,c as la,g as ua}from"./hidup-lQ5FarBG.js";import{l as aa,R as p,p as ka,t as O}from"./bersama-CxwtnWtH.js";import{a as ga,c as ba}from"./panggung-gulir-sh7epuNo.js";import{d as ma,t as ca,p as xa}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const E={"b-bingkai":[220,300],"b-jendela":[176,214],"b-pemisah":[420,64],"bendera-a":[380,70],"bendera-b":[300,60],"bendera-c":[220,50],"bunga-a":[100,110],"bunga-b":[96,100],"bunga-c":[70,80],cangkir:[34,26],"daun-a":[18,26],"daun-b":[22,22],"daun-c":[26,18],"h-batang":[110,460],"h-easel":[180,350],"h-ek":[500,250],"h-jauh":[420,130],"h-latar":[500,900],"h-meja":[344,112],kain:[300,400],keranjang:[72,58],kue:[60,78],"kupu-a":[24,24],"kupu-b":[24,24],"kupu-c":[24,24],"kursi-a":[56,98],"kursi-b":[54,100],"kursi-c":[90,50],lilin:[24,52],motif:[48,48],"pipit-a":[34,30],"pipit-b":[34,30],"pipit-c":[34,30],"pohon-a":[60,90],"pohon-b":[84,110],"pohon-c":[50,76],"rumput-a":[60,40],"rumput-b":[46,34],"rumput-c":[70,30],"semak-a":[70,50],"semak-b":[60,44],sudut:[62,62],sulur:[34,900],tanda:[20,22],teko:[52,40],"toples-a":[30,50],"toples-b":[34,44],"toples-c":[26,56],"toples-d":[36,40],"toples-e":[30,52],"vas-a":[40,64],"vas-b":[34,70],"vas-c":[38,54]},J={"h-easel":{x:26,y:52,w:128,h:194},"b-bingkai":{x:36,y:70,w:148,h:200,poli:[[0,0],[100,0],[100,100],[0,100]]},"b-jendela":{x:38,y:38,w:100,h:114,poli:[[0,0],[100,0],[100,100],[0,100]]}},$a="/Program%20Files/Git/",F=a=>`tema/aset/tinta/unik/${a}.svg`,j=a=>`url("${$a}${F(a)}")`,L=a=>pa(F(a)),_=(a,n)=>p(n*E[a][1]/E[a][0]);function ha(a){return Object.entries(E).map(([n,[t,e]])=>`${a} .${L(n)}{background-image:${j(n)};aspect-ratio:${t}/${e}}`).join(`
`)}const r=(a,n,t,e,o={})=>({g:F(a),x:n,y:t,w:e,masuk:"bangkit",a:0,...o}),fa=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",wa=a=>_(fa(a),a.w),T=(a,n,t,e,o,i={})=>r(a,n,t,e,{masuk:"mendarat",o:"50% 0%",a:1.6,l:5.6+n*.07%2,d:-(n*.05%4),k:"kt-tali",v:`--t:${o}px`,...i}),v={kraft:"#D6B98E",muda:"#EAD7B1",umber:"#2E2015",terakota:"#B5552F",terakotaTua:"#7A3018"},m={x:180,y:440},ya="cubic-bezier(.25,.1,.75,.9)",S={tunda:ra.tunda,lama:2.86,lengkung:"cubic-bezier(.36,.06,.38,1)"},H={x:-70,y:-100,w:500},f={x:90,y:196,w:180},K=aa(J["h-easel"],E["h-easel"][0],f.x,f.y,f.w),U={x:p(K.x-1.5),y:p(K.y-1.5),w:p(K.w+3),h:p(K.h+3)},Q=[{nama:"latar",s:1.18,dx:0,dy:0,isi:[r("h-latar",H.x,H.y,H.w)]},{nama:"jauh",s:1.4,dx:0,dy:0,isi:[r("h-jauh",-30,296,420),r("pohon-c",318,346,40)]},{nama:"meja",s:2,dx:0,dy:0,isi:[r("kursi-a",0,398,52),r("kursi-b",308,396,50),r("h-meja",8,404,344),r("vas-a",30,358,40,{a:.4,l:6.8}),r("teko",76,382,50),r("kue",130,344,60),r("cangkir",196,398,30),r("lilin",236,370,22),r("vas-b",262,352,34,{a:.4,l:7.4,d:-2}),r("vas-c",304,368,36,{a:.4,l:6.2,d:-1}),r("pipit-a",214,396,28)]},{nama:"ek",s:2.3,dx:0,dy:0,isi:[r("h-batang",-18,96,110),r("h-ek",-90,-64,500)]},{nama:"bendera",s:2.15,dx:0,dy:0,isi:[r("bendera-a",-10,146,380,{o:"50% 0%",a:.6,l:7.2}),r("bendera-b",56,200,300,{o:"50% 0%",a:.6,l:8,d:-3})]},{nama:"toples",s:2.45,dx:0,dy:0,isi:[T("toples-a",12,214,30,52),T("toples-c",58,176,24,34),T("toples-b",222,146,32,24),T("toples-d",284,188,32,44),T("toples-e",326,230,28,76)]},{nama:"easel",s:1.5,dx:0,dy:140,isi:[]},{nama:"depan",s:2,dx:0,dy:120,isi:[r("bunga-a",-18,446,100,{a:.5,l:7.4}),r("bunga-b",272,452,96,{a:.5,l:8,d:-2}),r("keranjang",18,508,58),r("rumput-a",296,520,60),r("rumput-b",66,534,40)]},{nama:"dekat",s:2.7,dx:0,dy:0,isi:[r("kupu-a",66,318,22,{o:"50% 50%",a:2,l:3.2}),r("kupu-b",292,296,20,{o:"50% 50%",a:2,l:3.6,d:-1}),r("pipit-c",300,252,32,{o:"50% 50%",a:1,l:4.6}),r("daun-b",150,168,16,{o:"50% 50%",a:2,l:5}),r("daun-a",34,300,14,{o:"50% 50%",a:2,l:5.4,d:-2})]}],Z=a=>`translate3d(${a.dx}px,${a.dy}px,0) scale(${a.s})`,D={atas:[r("bendera-c",-70,-6,220,{o:"50% 0%",a:.6,l:7}),T("toples-d",4,60,38,60),T("toples-a",316,48,36,48),r("daun-c",300,12,18,{o:"50% 50%",a:2,l:5.6})],bawah:[r("bunga-c",-10,628,80,{a:.5,l:7}),r("rumput-c",292,682,74),r("kupu-c",310,608,22,{o:"50% 50%",a:2,l:3.4})],kain:[r("kain",30,206,300)]},W=a=>({x0:a.x,x1:a.x+a.w,y0:a.y-(a.k==="kt-tali"?Number(/--t:(\d+)/.exec(a.v??"")?.[1]??0):0),y1:a.y+wa(a)}),z={atas:R(D.atas.map(W),{arah:[0,-1],skala:1,pangkal:[m.x,m.y]}),bawah:R(D.bawah.map(W),{arah:[0,1],skala:1,pangkal:[m.x,m.y]}),kain:R(D.kain.map(W),{arah:[0,1],skala:1,pangkal:[m.x,m.y]})},C={x:44,w:272,y:66},P={w:236},va={x0:180-P.w/2-40,x1:180+P.w/2+40,y0:548,y1:704},N={judul:[0,-236],kaki:R([va],{arah:[0,1],skala:1,pangkal:[m.x,m.y]}),skala:.86},Aa={lis:6,sudut:54},ta=(a,n)=>{const t=ua(a,n,!0);return t.setAttribute("data-fu-tetap",""),t};function na(){return d("div",{class:"kt-pigura","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>d("i",{class:`kt-sudut kt-sudut-${a} ${L("sudut")}`})))}const G={x:46,w:268,y:562,h:124};function Ta(a,n){const t=d("div",{class:`kt-d kt-d-${a.nama}`,"data-kt-dunia":a.nama,"aria-hidden":a.nama==="easel"?"false":"true"});return a.nama==="easel"&&n?t.append(d("div",{class:"kt-easel"},d("div",{class:"kt-lubang"},n),d("i",{class:`kt-easel-g ${L("h-easel")}`,"aria-hidden":"true"}))):t.append(ta(`kt-g kt-g-${a.nama}`,a.isi)),t}function ja(a){a.classList.add("kt-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),e=d("div",{class:"kt-h-teks","data-kt-teks":""});for(const u of[...a.children])if(!(u===n||u.classList.contains("sd-lk")||u.classList.contains("sd-ptk"))){if(!n&&u.querySelector(":scope > .sd-mk")){u.remove();continue}e.append(u)}const o=n&&t?d("div",{class:"kt-foto","data-kt-foto":""},n):d("div",{class:"kt-foto kt-foto--kosong","aria-hidden":"true"},d("i",{class:`kt-foto-hias ${L("vas-a")}`}));n&&!t&&n.remove();const i=d("div",{class:"kt-panggung gu-lewati"},...Q.map(u=>Ta(u,o)),e,na());a.prepend(d("div",{class:"kt-klip"},i),d("i",{class:"kt-ruang","aria-hidden":"true"}))}function za(a,n,t){a==="sampul"&&ja(n)}function Ea(a){const n=`${a}.sd-m1`,t=sa(S),e=oa,o=`${m.x}px ${m.y}px`,i=v,u="text-shadow:0 0 2px rgba(214,185,142,.95),0 0 10px rgba(214,185,142,.9)",k=(s,g="214,185,142")=>`background:radial-gradient(closest-side,rgba(${g},${s}),rgba(${g},${(s*.94).toFixed(2)}) 66%,rgba(${g},0))`,l=Aa,b=`left:0;right:0;top:max(0px,${e});bottom:max(0px,${e})`,w={latar:0,jauh:1,meja:2,ek:3,bendera:4,toples:5,easel:6,depan:7,dekat:8};return`
${ha(a)}
${a}{background:${i.kraft}}
${a} .sd-isi{background:${i.kraft}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat dalam keadaan kamera dekat) */
${a} .fu-cv{background:transparent!important}
${a} .kt-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${a} .kt-l-atas{z-index:9}
${a} .kt-l-bawah{z-index:9}
${a} .kt-l-kain{z-index:8}
${a} .kt-l>.fu-grup{will-change:transform}
${a} .kt-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:${i.umber}}
${a} .kt-teks{position:absolute;left:${C.x}px;width:${C.w}px;top:max(${C.y}px,calc(${e} + 34px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${i.umber};transform-origin:50% 0;${u}}
${a} .kt-teks::before{content:"";position:absolute;left:-26px;right:-26px;top:-12px;bottom:-12px;z-index:-1;pointer-events:none;${k(.88)}}
${a} .kt-teks .sd-lb{color:${i.terakotaTua};letter-spacing:.3em}
${a} .kt-teks .sd-nm{margin-top:8px;font-size:36px;line-height:1.04;color:${i.umber};max-width:100%}
${a} .kt-teks .sd-nm span{font-size:inherit}
${a} .kt-teks .sd-cv-tgl{margin-top:10px;color:${i.umber}}
${a} .kt-teks::after{content:"";display:block;width:120px;height:12px;margin-top:12px;background:linear-gradient(${i.umber},${i.umber}) 0 50%/44px 1px no-repeat,linear-gradient(${i.umber},${i.umber}) 100% 50%/44px 1px no-repeat,${j("tanda")} 50% 50%/11px 12px no-repeat}
${a} .kt-kaki{position:absolute;left:50%;bottom:max(30px,calc(${e} + 26px));width:${P.w}px;margin-left:-${P.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${i.umber};${u}}
${a} .kt-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-12px;bottom:-14px;z-index:-1;pointer-events:none;${k(.96,"234,215,177")}}
${a} .kt-kaki .sd-lb{color:${i.terakotaTua}}
${a} .kt-kaki .sd-btn{margin-top:8px;background:${i.umber};border-color:${i.umber};color:${i.muda};border-radius:2px;text-shadow:none;box-shadow:3px 3px 0 ${i.terakota}}
/* pigura cetak: dua garis tinta umber (diam, milik kamera) */
${a} .kt-pigura{position:absolute;${b};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${l.lis-2}px ${i.kraft},inset 0 0 0 ${l.lis-1}px ${i.umber},inset 0 0 0 ${l.lis+3}px rgba(214,185,142,0),inset 0 0 0 ${l.lis+4}px ${i.umber}}
${a} .kt-sudut{position:absolute;display:block;width:${l.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .kt-sudut-ki-at{left:0;top:0}
${a} .kt-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .kt-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .kt-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera MUNDUR (transform saja, tanpa pudar, tanpa tukar benda) */
@keyframes kt-k-atas{to{transform:translate3d(${z.atas[0]}px,${z.atas[1]}px,0)}}
@keyframes kt-k-bawah{to{transform:translate3d(${z.bawah[0]}px,${z.bawah[1]}px,0)}}
${n} .kt-l-atas>.fu-grup{animation:kt-k-atas ${t}}
${n} .kt-l-bawah>.fu-grup{animation:kt-k-bawah ${t}}
@keyframes kt-k-kain{to{transform:translate3d(${z.kain[0]}px,${z.kain[1]}px,0)}}
${n} .kt-l-kain>.fu-grup{animation:kt-k-kain ${S.lama}s ${ya} ${S.tunda}s both}
@keyframes kt-k-teks{to{transform:translate3d(${N.judul[0]}px,${N.judul[1]}px,0) scale(${N.skala})}}
@keyframes kt-k-kaki{to{transform:translate3d(${N.kaki[0]}px,${N.kaki[1]}px,0)}}
${n} .kt-teks{animation:kt-k-teks ${t}}
${n} .kt-kaki{animation:kt-k-kaki ${t}}
${n} .kt-teks,${n} .kt-kaki{pointer-events:none}
${Q.map(s=>`@keyframes kt-mundur-${s.nama}{from{transform:${Z(s)}}}
${n} .kt-d-${s.nama}{animation:kt-mundur-${s.nama} ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .kt-d-${s.nama}{transform:${Z(s)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .kt-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .kt-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${i.kraft}}
${a} .kt-hero>.kt-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .kt-hero>.kt-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .kt-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .kt-d{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${o};will-change:transform;pointer-events:none}
${Q.map(s=>`${a} .kt-d-${s.nama}{z-index:${w[s.nama]}}`).join("")}
${a} .kt-easel{position:absolute;left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${_("h-easel",f.w)}px}
${a} .kt-easel-g{position:absolute;inset:0;display:block;background-size:100% 100%;z-index:2}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH papan easel; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .kt-lubang{position:absolute;left:${p(U.x-f.x)}px;top:${p(U.y-f.y)}px;width:${U.w}px;height:${U.h}px;z-index:1;overflow:hidden;isolation:isolate;background:${i.muda}}
${a} .kt-foto{position:absolute;inset:0;overflow:hidden}
${a} .kt-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${i.muda};opacity:1!important;transform:none!important;transition:none!important}
${a} .kt-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .kt-foto .sd-fr>img,${a} .kt-foto .sd-fr>svg{object-position:50% 26%}
${a} .kt-foto-hias{position:absolute;left:24%;top:22%;width:52%;display:block;background-size:100% 100%}
${a} .kt-tunggu{opacity:0}
${a} .kt-h-teks{position:absolute;left:${G.x}px;width:${G.w}px;bottom:max(${720-G.y-G.h}px,calc(${e} + 28px));z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${i.umber};${u}}
${a} .kt-h-teks::before{content:"";position:absolute;left:-40px;right:-40px;top:-22px;bottom:-18px;z-index:-1;pointer-events:none;${k(.95,"234,215,177")}}
${a} .kt-h-teks .sd-lb{color:${i.terakotaTua};letter-spacing:.26em}
${a} .kt-h-teks .sd-lebar{max-width:100%}
${a} .kt-h-teks .sd-nm{margin-top:4px;font-size:29px;line-height:1.06;color:${i.umber};max-width:100%}
${a} .kt-h-teks .sd-nm span{font-size:inherit}
${a} .kt-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .kt-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${i.umber}}
@media (prefers-reduced-motion:reduce){${a} .kt-d,${a} .kt-l>.fu-grup,${a} .kt-teks,${a} .kt-kaki{animation:none!important}${a} .kt-tunggu{opacity:1}}`}const Na={foto:.5,teks:.84};function Y(a){return d("div",{class:`kt-l kt-l-${a}`,"data-lapis":a,"aria-hidden":"true"},ta(`kt-g kt-g-s-${a}`,D[a]))}function Sa(){return{susun:"tinta-pesta-kebun-mundur",sampul:a=>[Y("kain"),Y("atas"),d("div",{class:"sd-cv-t kt-teks"},a.label,a.nama(!1,22),a.tgl),Y("bawah"),d("div",{class:"kt-kaki"},a.kepada,a.tombol),na()],bagian:za,css:a=>`${la(a)}${Ea(a)}`,sesudah:(a,n)=>{!n.gerak||ia()==="hemat"||(ka(a,n,"[data-kt-foto-tahan]","[data-kt-teks]","kt-tunggu",Na),da(a,n))},durasiBuka:Math.round((S.tunda+S.lama)*1e3),porsiSambung:.3}}const X={atas:92,bawah:40},_a="dahan-galeri";function La(a){const n=(t,e,o)=>({rata:e,...o?{foto:o}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","kiri"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Ia(a,n){const t=`${n} .tu-isi>.bd-s`,e=a.warna,o=j,i=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${o(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${e.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${e.emas},transparent) 100% 50%/44px 1px no-repeat`,u=`background:linear-gradient(180deg,${e.kartu},${e.kartu2});border:1px solid ${e.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${e.kartu},inset 0 0 0 5px rgba(46,32,21,.55),4px 4px 0 rgba(181,85,47,.9)`,k=a.bingkai,l=k.w/k.ukuran[0],b=p(k.ukuran[1]*l),w={x:p(k.lubang.x*l),y:p(k.lubang.y*l),w:p(k.lubang.w*l),h:p(k.lubang.h*l)},s=a.penutup,g=aa(s.lubang,s.ukuran[0],(360-s.w)/2,s.atas,s.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${e.latar}${a.motif?` ${j(a.motif)} 0 0/48px 48px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${n}){background:${e.latar}}
${t}{--a:${e.emas};--a2:${e.aksen};--gr:rgba(46,32,21,.35);--t:${e.tinta};--ts:${e.tintaLembut};--lb:${e.aksen};--k:${e.kartu};--k2:${e.kartu2};color:${e.tinta};background:transparent!important;padding-top:${X.atas}px;padding-bottom:${X.bawah}px;text-shadow:none}
${t}::before{display:none}
/* d214 p2: panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi (benda bawah/tengah naik ke kepala). */
${t}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${t} .sd-lk-pita{display:none!important}
${t} .sd-lb{color:${e.aksen}}
${t} .sd-h2,${t} .sd-nm,${t} .sd-org-n{color:${e.tinta}}
${t} .sd-bd,${t} .sd-it{color:${e.tintaLembut}}
${t} .sd-kp>svg{display:none}
${t} .sd-kp::before{${i};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${e.emas};border-color:${e.emas};color:${e.latar};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(46,32,21,.18),3px 3px 0 rgba(181,85,47,.9)}
${t} .sd-btn--tipis{background:transparent;border:1px solid ${e.emas};color:${e.tinta};box-shadow:inset 0 0 0 3px ${e.latar},inset 0 0 0 4px rgba(46,32,21,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${i};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${e.emas}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${k.w}px;height:${b}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${o(k.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${p(w.x-1.5)}px;top:${p(w.y-1.5)}px;width:${p(w.w+3)}px;height:${p(w.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${e.kartu};box-shadow:none;clip-path:${O(k.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${u};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${e.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${u};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${t} .sd-hm-b span{opacity:1}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${u}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${e.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${e.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${e.emas},rgba(46,32,21,.2))}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${e.aksen};box-shadow:0 0 0 2px ${e.latar},0 0 0 3px ${e.emas}}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${n} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${n} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${n} .gm-berat::before,${n} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${n} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${n} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${t}[data-bagian=galeri]{padding-top:${X.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${e.emas},0 0 0 4px ${e.latar},0 0 0 5px rgba(46,32,21,.4),5px 5px 0 rgba(181,85,47,.9);background:${e.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${t}[data-bagian=rsvp] .sd-form{${u};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:rgba(234,215,177,.7);border:0;border-bottom:1px solid ${e.emas};border-radius:0;color:${e.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(46,32,21,.6);border-radius:2px;background:transparent;color:${e.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${e.emas};border-color:${e.emas};color:${e.latar}}
${t}[data-bagian=rsvp] .sd-step button{border:1px solid ${e.emas};border-radius:2px;color:${e.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${e.kartu};border:0;border-left:2px solid ${e.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${e.tinta}}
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
${n} .gm-pn-isi{position:absolute;left:${p(g.x-1.5)}px;top:${p(g.y-1.5)}px;width:${p(g.w+3)}px;height:${p(g.h+3)}px;clip-path:${O(s.lubang)};background:radial-gradient(circle at 50% 55%,${e.aksen},${e.kartu2} 70%)}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${p(s.tinggi-g.y-g.h-1.5)}px;width:${p(g.w+3)}px;height:${p(g.h+3)}px;max-width:none;margin:0 0 0 ${p(g.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${O(s.lubang)};background:${e.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Ba(a){const n={id:a.id,bagian:La(a),cadangan:a.cadangan.map(o=>({rata:"tengah",lapis:[{d:"jauh",isi:o}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:o=>Ia(a,o)+(a.panggung?`
${ba(o,a.panggung)}`:"")},t=a.latarCss.map(o=>F(o));return{badan:n,latar:t,pasang:o=>{const i=ma(o,n),u={rata:"tengah",lapis:[{d:"tengah",isi:t.map(l=>({g:l,x:0,y:0,w:0}))}]},k={...n,bagian:{},cadangan:[u,...Object.values(n.bagian).filter(l=>!!l),...n.cadangan]};return{...i,bagian:(l,b,w)=>{i.bagian?.(l,b,w),Ka(a,l,b)},sesudah:(l,b)=>{ca(n,l),b.gerak&&xa(k,b),o.sesudah?.(l,b),a.panggung&&ga(l,a.panggung,b)}}}}}function Ka(a,n,t,e){if(n==="galeri"&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":_a,"aria-hidden":"true"})),n==="penutup"){const o=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),i=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${L(a.penutup.g)}`})));t.prepend(o,i)}}const A=(a,n,t,e,o=18)=>r(n,a==="kiri"?o:0,e,t,{...a==="kanan"?{kanan:o}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-e*.05,k:"kt-tali",v:`--t:${e+4}px`}),V=(a,n,t)=>r(n,a==="kiri"?20:0,t,22,{...a==="kanan"?{kanan:20}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Ua={ayat:[A("kanan","toples-c",18,14)],mempelai:[A("kiri","toples-a",20,8)],acara:[A("kiri","toples-d",22,10)],hitungMundur:[V("kanan","kupu-a",30)],cerita:[A("kanan","toples-e",18,12)],galeri:[],rsvp:[A("kiri","toples-b",22,12)],amplop:[V("kanan","kupu-b",34)],penutup:[A("kanan","toples-a",22,10),r("bunga-c",8,0,48,{bawah:-6,masuk:"bangkit",a:.4,l:7}),r("keranjang",0,0,40,{kanan:18,bawah:-4,masuk:"bangkit"})]},Ga=[r("daun-b",0,0,18,{kanan:-2,bawah:-10,masuk:"jatuh",o:"50% 50%"})],M=(a,n)=>_(a,n),I=(a,n,t,e,o,i={})=>({isi:j(a),x:n,y:t,w:e,h:M(a,e),k:o,masuk:"bawah",...i}),B=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},c=(a,n,t,e,o={})=>{const i=B(n);return I(a,i.x,t,e,1,{...i.kanan!==void 0?{kanan:i.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.72",...o})},x=(a,n,t,e)=>{const o=B(n);return I(a,o.x,t,e,2,{...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:"jatuh",hidup:"ayun"})},y=(a,n,t,e)=>{const o=B(n),i=a.startsWith("kupu")||a.startsWith("daun");return I(a,o.x,0,e,i?4:2,{dari:"tengah",p:t,...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:i?"tumbuh":"jatuh",hidup:i?"kepak":"ayun"})},$=(a,n,t)=>{const e=B(n);return I(a,e.x,-p(M(a,t)*.45),t,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},h=(a,n,t,e)=>{const o=B(n),i=o.kanan===void 0;return I(a,o.x,t,e,4,{...i?{}:{kanan:o.kanan},masuk:i?"kiri":"kanan",cermin:a.startsWith("pipit")&&!i,hidup:"kepak"})},Ra={tembus:!0,kepala:".sd-kp",dunia:[{isi:j("sulur"),x:-8,y:-40,w:34,h:M("sulur",34),jarak:-110},{isi:j("sulur"),x:0,kanan:-8,y:-40,w:34,h:M("sulur",34),jarak:-110}],bagian:{ayat:[c("pohon-c",{x:2},-6,65),x("toples-b",{kanan:40},-2,30),$("vas-b",{x:14},38),h("kupu-b",{kanan:96},52,20)],mempelai:[y("toples-c",{x:30},28,18),y("kupu-c",{kanan:34},52,18),y("daun-a",{kanan:34},76,14),c("semak-a",{kanan:6},-20,78),x("toples-e",{x:52},12,26),$("bunga-c",{kanan:12},68),h("pipit-a",{x:86},46,30)],acara:[y("toples-a",{kanan:4},44,18),y("kupu-a",{kanan:4},74,18),c("pohon-b",{kanan:0},6,52),x("toples-d",{kanan:28},6,26),$("vas-c",{x:12},38),h("kupu-c",{kanan:70},60,22)],hitungMundur:[c("pohon-a",{x:0},-60,26,{dari:"bawah"}),x("toples-c",{kanan:40},-2,24),$("keranjang",{kanan:18},55),h("pipit-b",{x:80},34,32)],cerita:[y("toples-b",{kanan:30},50,22),c("semak-b",{x:4},-18,50),x("toples-a",{kanan:28},4,22),$("rumput-a",{kanan:10},70),h("kupu-b",{x:8},56,20)],galeri:[c("pohon-c",{x:0},-80,44,{dari:"bawah"}),x("toples-e",{kanan:14},8,22),$("kursi-c",{kanan:6},88),h("pipit-c",{x:8},24,32)],rsvp:[y("toples-d",{kanan:6},40,22),y("daun-c",{x:6},70,16),c("pohon-a",{kanan:2},-16,65),x("toples-b",{x:48},-4,26),$("vas-a",{x:14},42),h("kupu-a",{kanan:80},50,22)],amplop:[c("semak-a",{x:4},-20,75),x("toples-c",{kanan:60},6,20),$("vas-b",{x:12},35),h("pipit-a",{kanan:66},40,30)],penutup:[c("pohon-b",{x:0},-30,83),x("toples-d",{kanan:50},-4,24),$("bunga-c",{x:50},68),h("kupu-c",{kanan:88},40,22)]}},q=420,Da={id:"rustic-pesta-kebun-tinta",warna:{latar:v.kraft,kartu:v.muda,kartu2:"#E2CBA0",emas:v.umber,aksen:v.terakotaTua,tinta:v.umber,tintaLembut:v.umber,gelap:v.umber},tanda:{g:"tanda",w:18,h:20},tepi:Ua,cadangan:[[V("kiri","kupu-b",20)],[A("kanan","toples-c",18,14)]],kakiGaleri:Ga,berat:{g:"b-pemisah",w:q,h:_("b-pemisah",q),kiri:-30},bingkai:{g:"b-bingkai",ukuran:E["b-bingkai"],lubang:J["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:E["b-jendela"],lubang:J["b-jendela"],w:170,tinggi:p(_("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","sulur"],motif:"motif",panggung:Ra},Pa=Ba(Da),Ma="rustic-pesta-kebun-tinta",Fa={id:Ma,nama:"Pesta Kebun Tinta",rak:"rustic",keluarga:"rustic",deskripsi:"Cetak tinta di kertas kraft: meja panjang pesta kebun di bawah pohon ek, toples lentera dan untai bendera. Diketuk, kita mundur pelan sampai seluruh kebun terlihat, dan foto kalian terpajang di easel kayu.",palet:{kertas:"#D6B98E",kertas2:"#EAD7B1",tinta:"#2E2015",aksen:"#7A3018",aksen2:"#5F6E4A"},huruf:"playfair-miring",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},tt=[ea(Fa,Pa.pasang(Sa()))];export{Ma as ID_TINTA,tt as MODUL_TINTA,Fa as RESEP_TINTA};
