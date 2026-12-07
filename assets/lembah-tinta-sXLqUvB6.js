import{b as ga}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as ba,P as ma}from"./warna-B27sBZ23.js";import{K as ka,g as z,a as ca}from"./kamera-satu-CS1ZLLOW.js";import{b as ha,p as xa,c as $a,g as fa}from"./hidup-lQ5FarBG.js";import{l as sa,R as p,p as va,t as Q}from"./bersama-CxwtnWtH.js";import{a as wa,c as ya}from"./panggung-gulir-sh7epuNo.js";import{d as Aa,t as ja,p as La}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const K={"awan-a":[76,34],"awan-b":[64,30],"b-bingkai":[220,300],"b-jendela":[176,214],"b-pemisah":[420,80],"batu-a":[46,26],"batu-b":[34,22],"bunga-a":[60,200],"bunga-b":[56,186],"bunga-c":[44,170],"burung-a":[34,30],"burung-b":[34,30],"burung-c":[34,30],"cemara-a":[62,210],"cemara-b":[50,168],"cemara-c":[78,250],"dahan-a":[176,86],"dahan-b":[186,84],"dahan-c":[150,260],"dusun-a":[70,56],"dusun-b":[64,52],gembor:[50,34],"h-gunung":[600,260],"h-latar":[620,1e3],"h-lembah":[600,220],"h-lereng":[640,440],"h-rumah":[480,360],"kelopak-a":[14,10],"kelopak-b":[12,12],"kelopak-c":[16,9],"kerucut-a":[14,24],"kerucut-b":[12,20],"kerucut-c":[16,28],"kuntum-a":[28,44],"kuntum-b":[30,42],"kuntum-c":[30,40],"kupu-a":[24,24],"kupu-b":[24,24],"lereng-ka":[64,900],"lereng-ki":[64,900],motif:[48,48],"pagar-a":[200,70],"pagar-b":[190,66],"pakis-a":[130,150],"pakis-b":[120,140],"pakis-c":[110,130],"rumpun-a":[120,90],"rumpun-b":[110,84],sudut:[62,62],tanda:[20,20]},aa={"h-rumah":{x:160,y:100,w:160,h:190},"b-bingkai":{x:28,y:52,w:164,h:222,poli:[[0,0],[100,0],[100,100],[0,100]]},"b-jendela":{x:25,y:49,w:126,h:142,poli:[[0,0],[100,0],[100,100],[0,100]]}},Ea="/Program%20Files/Git/",Y=a=>`tema/aset/lembahtinta/unik/${a}.svg`,A=a=>`url("${Ea}${Y(a)}")`,V=a=>ha(Y(a)),J=(a,n)=>p(n*K[a][1]/K[a][0]);function Ta(a){return Object.entries(K).map(([n,[t,i]])=>`${a} .${V(n)}{background-image:${A(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const o=(a,n,t,i,e={})=>({g:Y(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),za=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",_a=a=>J(za(a),a.w),x=(a,n,t,i,e,s=0,r={})=>o(a,n,t,i,{o:"50% 100%",a:1.2,l:e,d:s,...r}),E={gading:"#F4EDDA",hijau:"#1E4636",terakota:"#C8603E",terakotaTua:"#8E3B22"},k={x:180,y:390},B={tunda:ka.tunda,lama:2.86,lengkung:"cubic-bezier(.36,.06,.38,1)"},Ba="cubic-bezier(.25,.1,.75,.9)",pa=1.1,Z={x:-130,y:-140,w:620},$={x:-60,y:196,w:480},R=sa(aa["h-rumah"],K["h-rumah"][0],$.x,$.y,$.w),D={x:p(R.x-1.5),y:p(R.y-1.5),w:p(R.w+3),h:p(R.h+3)},M={mulai:2,selang:.18,lama:1.1,dari:.2},U=(a,n,t,i,e,s=!1)=>o(a,n,t,i,{k:"lv-tumbuh",o:"50% 100%",v:`--tt:${p(B.tunda+M.mulai+e*M.selang)}s`,cermin:s}),ta=[{nama:"latar",skala:.92,isi:[o("h-latar",Z.x,Z.y,Z.w),o("awan-b",-30,98,64),o("awan-a",330,122,76),o("awan-a",8,206,70),o("awan-b",290,212,58)]},{nama:"gunung",skala:.86,isi:[o("h-gunung",-120,190,600)]},{nama:"lembah",skala:.8,isi:[o("h-lembah",-120,300,600)]},{nama:"hutan",skala:.76,isi:[x("cemara-a",-16,250,62,8.4),x("cemara-b",36,292,50,7.6,-2),x("cemara-a",312,236,62,8.8,-3,{cermin:!0}),x("cemara-b",280,300,50,7.2,-1)]},{nama:"rumah",skala:.72,isi:[o("h-rumah",$.x,$.y,$.w),o("burung-c",300,268,30)]},{nama:"lereng",skala:.67,isi:[o("h-lereng",-140,470,640)]},{nama:"kebun",skala:.63,isi:[o("rumpun-b",252,500,110),x("bunga-a",-14,372,60,6.6),x("bunga-c",18,410,44,5.8,-2),x("bunga-b",318,388,56,7,-1),o("pagar-a",-44,540,150),o("pagar-b",254,544,150),U("kuntum-a",118,530,28,0),U("kuntum-b",214,528,30,1),U("kuntum-c",90,546,30,2),U("kuntum-a",240,546,28,3,!0),U("kuntum-b",136,556,30,4),o("gembor",304,572,46)]},{nama:"depan",skala:.59,isi:[x("cemara-c",-52,330,78,9.4,-2),x("pakis-a",-56,590,130,7.4),x("pakis-b",298,600,120,8,-3),o("batu-a",300,676,46),o("batu-b",14,690,34)]},{nama:"dekat",skala:.55,isi:[o("burung-a",58,236,34,{o:"50% 50%",a:2,l:4.4}),o("burung-b",280,262,32,{o:"50% 50%",a:2,l:4.8,d:-1,cermin:!0}),o("kupu-a",34,486,22,{o:"50% 50%",a:2,l:3.2}),o("kupu-b",318,470,20,{o:"50% 50%",a:2,l:3.6,d:-1}),o("kelopak-a",296,200,14,{o:"50% 50%",a:3,l:5}),o("kelopak-b",76,214,12,{o:"50% 50%",a:3,l:5.4,d:-2}),o("kelopak-c",226,610,16,{o:"50% 50%",a:3,l:5.8,d:-1})]}],ea=a=>`scale(${a.skala})`,I=a=>({k:"lv-tali",v:`--t:${a}px`,o:"50% 0%",a:1.6,l:5.6}),S={atas:[o("dahan-b",120,-44,150,{o:"50% 0%",a:.6,l:8.6,d:-3}),o("dahan-a",-64,-48,230,{o:"0% 30%",a:.8,l:7.4}),o("dahan-b",196,-42,230,{o:"100% 30%",a:.8,l:8,d:-2,cermin:!0}),o("kerucut-a",22,46,14,I(16)),o("kerucut-c",38,34,16,{...I(10),d:-2}),o("kerucut-b",318,44,12,{...I(18),d:-1}),o("kerucut-c",334,30,16,{...I(8),d:-3})],kiri:[o("dahan-c",-86,192,214,{o:"0% 20%",a:.8,l:7}),o("cemara-c",-58,214,90,{o:"50% 100%",a:.6,l:9}),o("pakis-c",-44,380,124,{o:"30% 100%",a:1,l:6.4}),o("burung-c",22,342,30,{o:"50% 100%",a:1,l:5})],kanan:[o("dahan-c",232,194,214,{o:"100% 20%",a:.8,l:7.6,d:-2,cermin:!0}),o("cemara-a",312,220,76,{o:"50% 100%",a:.6,l:8.4,d:-1,cermin:!0}),o("pakis-a",270,392,124,{o:"70% 100%",a:1,l:6.8,d:-2}),o("burung-b",290,236,30,{o:"50% 50%",a:2,l:4.6,cermin:!0})],bawah:[o("bunga-a",-8,452,64,{o:"50% 100%",a:1,l:6.2}),o("bunga-b",300,456,60,{o:"50% 100%",a:1,l:6.6,d:-1}),o("rumpun-a",-56,584,200,{o:"50% 100%",a:.6,l:7.2}),o("pakis-b",226,566,176,{o:"50% 100%",a:1,l:6.8,d:-2}),o("rumpun-b",120,640,120,{o:"50% 100%",a:.6,l:7.8,d:-3}),o("kuntum-c",92,664,30,{o:"50% 100%",a:1,l:5.4}),o("kelopak-a",214,690,14,{o:"50% 50%",a:3,l:4.8})]},F=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+_a(a)}),P={atas:[0,-1],kiri:[-1,-.12],kanan:[1,-.12],bawah:[0,1]},O=(a,n=pa)=>({arah:a,skala:n,pangkal:[k.x,k.y]}),oa={atas:z(S.atas.map(F),O(P.atas)),kiri:z(S.kiri.map(F),O(P.kiri)),kanan:z(S.kanan.map(F),O(P.kanan)),bawah:z(S.bawah.map(F),O(P.bawah))},Ka=["atas","kiri","kanan","bawah"],h={x:50,w:260,y:66,h:124},N={w:236},Ua={x0:180-N.w/2-40,x1:180+N.w/2+40,y0:548,y1:704},Sa={x0:h.x-26,x1:h.x+h.w+26,y0:h.y-12,y1:h.y+h.h+12},C={judul:z([Sa],{arah:[0,-1],skala:1,pangkal:[k.x,k.y]}),kaki:z([Ua],{arah:[0,1],skala:1,pangkal:[k.x,k.y]})},Ma={lis:6,sudut:54},da=(a,n)=>{const t=fa(a,n,!0);return t.setAttribute("data-fu-tetap",""),t};function ua(){return d("div",{class:"lv-bingkai","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>d("i",{class:`lv-sudut lv-sudut-${a} ${V("sudut")}`})))}const W={x:46,w:268,y:588,h:104};function Na(a,n){const t=d("div",{class:`lv-d lv-d-${a.nama}`,"data-lv-dunia":a.nama,"aria-hidden":a.nama==="rumah"?"false":"true"});return a.nama==="rumah"&&n&&t.append(d("div",{class:"lv-jendela"},n)),t.append(da(`lv-g lv-g-${a.nama}`,a.isi)),t}function Ga(a){a.classList.add("lv-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=d("div",{class:"lv-h-teks","data-lv-teks":""});for(const r of[...a.children])if(!(r===n||r.classList.contains("sd-lk")||r.classList.contains("sd-ptk"))){if(!n&&r.querySelector(":scope > .sd-mk")){r.remove();continue}i.append(r)}const e=n&&t?d("div",{class:"lv-foto","data-lv-foto":""},n):d("div",{class:"lv-foto lv-foto--kosong","aria-hidden":"true"},d("i",{class:`lv-foto-hias ${V("sudut")}`}));n&&!t&&n.remove();const s=d("div",{class:"lv-panggung gu-lewati"},...ta.map(r=>Na(r,e)),i,ua());a.prepend(d("div",{class:"lv-klip"},s),d("i",{class:"lv-ruang","aria-hidden":"true"}))}function Ha(a,n,t){a==="sampul"&&Ga(n)}function Ra(a){const n=`${a}.sd-m1`,t=ca(B),i=`${B.lama}s ${Ba} ${B.tunda}s both`,e=ma,s=`${k.x}px ${k.y}px`,r=E,b="text-shadow:0 0 2px rgba(244,237,218,.95),0 0 10px rgba(244,237,218,.9)",u=l=>`background:radial-gradient(closest-side,rgba(244,237,218,${l}),rgba(244,237,218,${(l*.94).toFixed(2)}) 66%,rgba(244,237,218,0))`,m=Ma,j=`left:0;right:0;top:max(0px,${e});bottom:max(0px,${e})`,g={latar:0,gunung:1,lembah:2,hutan:3,rumah:4,lereng:5,kebun:6,depan:7,dekat:8},c=`${k.x-h.x}px ${k.y-h.y}px`,la=`${k.x-(180-N.w/2)}px ${k.y-640}px`,ia={x:p(D.x-$.x),y:p(D.y-$.y)};return`
${Ta(a)}
${a}{background:${r.gading}}
${a} .sd-isi{background:${r.gading}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat dalam keadaan kamera jauh) */
${a} .fu-cv{background:transparent!important}
${a} .lv-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${a} .lv-l{z-index:9}
${a} .lv-l>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${s};will-change:transform}
${a} .lv-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:${r.hijau}}
${a} .lv-teks{position:absolute;left:${h.x}px;width:${h.w}px;top:max(${h.y}px,calc(${e} + 34px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${r.hijau};transform-origin:${c};${b}}
${a} .lv-teks::before{content:"";position:absolute;left:-26px;right:-26px;top:-12px;bottom:-12px;z-index:-1;pointer-events:none;${u(.9)}}
${a} .lv-teks .sd-lb{color:${r.terakotaTua};letter-spacing:.3em}
${a} .lv-teks .sd-nm{margin-top:8px;font-size:31px;line-height:1.08;color:${r.hijau};max-width:100%}
${a} .lv-teks .sd-nm span{font-size:inherit}
${a} .lv-teks .sd-cv-tgl{margin-top:10px;color:${r.hijau}}
${a} .lv-teks::after{content:"";display:block;width:120px;height:14px;margin-top:12px;background:linear-gradient(${r.hijau},${r.hijau}) 0 50%/44px 1.5px no-repeat,linear-gradient(${r.hijau},${r.hijau}) 100% 50%/44px 1.5px no-repeat,${A("tanda")} 50% 50%/14px 14px no-repeat}
${a} .lv-kaki{position:absolute;left:50%;bottom:max(30px,calc(${e} + 26px));width:${N.w}px;margin-left:-${N.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${r.hijau};transform-origin:${la};${b}}
${a} .lv-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-12px;bottom:-14px;z-index:-1;pointer-events:none;${u(.97)}}
${a} .lv-kaki .sd-lb{color:${r.terakotaTua}}
${a} .lv-kaki .sd-btn{margin-top:8px;background:${r.hijau};border-color:${r.hijau};color:${r.gading};border-radius:2px;text-shadow:none;box-shadow:3px 3px 0 ${r.terakota}}
/* bingkai tinta: satu garis hijau + sudut ranting cemara (diam, milik kamera) */
${a} .lv-bingkai{position:absolute;${j};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${m.lis-3}px ${r.gading},inset 0 0 0 ${m.lis}px ${r.hijau}}
${a} .lv-sudut{position:absolute;display:block;width:${m.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .lv-sudut-ki-at{left:0;top:0}
${a} .lv-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .lv-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .lv-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera MASUK LEMBAH (transform saja, tanpa pudar, tanpa tukar benda) */
${Ka.map(l=>`@keyframes lv-k-${l}{to{transform:translate3d(${oa[l][0]}px,${oa[l][1]}px,0) scale(${pa})}}
${n} .lv-l-${l}>.fu-grup{animation:lv-k-${l} ${i}}`).join(`
`)}
@keyframes lv-k-teks{to{transform:translate3d(${C.judul[0]}px,${C.judul[1]}px,0)}}
@keyframes lv-k-kaki{to{transform:translate3d(${C.kaki[0]}px,${C.kaki[1]}px,0)}}
${n} .lv-teks{animation:lv-k-teks ${i}}
${n} .lv-kaki{animation:lv-k-kaki ${i}}
${n} .lv-teks,${n} .lv-kaki{pointer-events:none}
${ta.map(l=>`@keyframes lv-masuk-${l.nama}{from{transform:${ea(l)}}}
${n} .lv-d-${l.nama}{animation:lv-masuk-${l.nama} ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .lv-d-${l.nama}{transform:${ea(l)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .lv-h-teks{visibility:hidden}
/* kuntum di kaki rumah TUMBUH satu-satu sesudah kamera hampir tiba (kecil saat sampul, transform saja) */
@keyframes lv-tumbuh{from{transform:scale(${M.dari})}}
${n} .lv-tumbuh>.fu-kg{animation:lv-tumbuh ${M.lama}s cubic-bezier(.22,.61,.36,1) var(--tt,2s) both}
${a}:has(.tu-sampul):not(.sd-m1) .lv-tumbuh>.fu-kg{transform:scale(${M.dari})}
/* ---------- halaman pertama */
${a} .lv-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${r.gading}}
${a} .lv-hero>.lv-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .lv-hero>.lv-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .lv-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .lv-d{position:absolute;left:0;top:0;width:360px;height:720px;transform-origin:${s};will-change:transform;pointer-events:none}
${ta.map(l=>`${a} .lv-d-${l.nama}{z-index:${g[l.nama]}}`).join("")}
${a} .lv-d-rumah>.fu-grup{z-index:1}
/* FOTO DI JENDELA: foto = lapis sendiri DI BAWAH rumah; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .lv-jendela{position:absolute;left:${p($.x+ia.x)}px;top:${p($.y+ia.y)}px;width:${D.w}px;height:${D.h}px;z-index:0;overflow:hidden;isolation:isolate;background:${r.gading}}
${a} .lv-foto{position:absolute;inset:0;overflow:hidden}
${a} .lv-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${r.gading};opacity:1!important;transform:none!important;transition:none!important}
${a} .lv-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .lv-foto .sd-fr>img,${a} .lv-foto .sd-fr>svg{object-position:50% 30%}
${a} .lv-foto-hias{position:absolute;left:24%;top:38%;width:52%;display:block;background-size:100% 100%}
${a} .lv-tunggu{opacity:0}
${a} .lv-h-teks{position:absolute;left:${W.x}px;width:${W.w}px;bottom:max(${720-W.y-W.h}px,calc(${e} + 28px));z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${r.hijau};${b}}
${a} .lv-h-teks::before{content:"";position:absolute;left:-40px;right:-40px;top:-22px;bottom:-18px;z-index:-1;pointer-events:none;${u(.96)}}
${a} .lv-h-teks .sd-lb{color:${r.terakotaTua};letter-spacing:.26em}
${a} .lv-h-teks .sd-lebar{max-width:100%}
${a} .lv-h-teks .sd-nm{margin-top:4px;font-size:26px;line-height:1.06;color:${r.hijau};max-width:100%}
${a} .lv-h-teks .sd-nm span{font-size:inherit}
${a} .lv-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .lv-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${r.hijau}}
@media (prefers-reduced-motion:reduce){${a} .lv-d,${a} .lv-l>.fu-grup,${a} .lv-teks,${a} .lv-kaki,${a} .lv-tumbuh>.fu-kg{animation:none!important}${a} .lv-tunggu{opacity:1}}`}const Da={foto:.5,teks:.84};function X(a){return d("div",{class:`lv-l lv-l-${a}`,"data-lapis":a,"aria-hidden":"true"},da(`lv-g lv-g-s-${a}`,S[a]))}function Ia(){return{susun:"lembah-tinta-masuk",sampul:a=>[X("kiri"),X("kanan"),X("atas"),d("div",{class:"sd-cv-t lv-teks"},a.label,a.nama(!1,22),a.tgl),X("bawah"),d("div",{class:"lv-kaki"},a.kepada,a.tombol),ua()],bagian:Ha,css:a=>`${$a(a)}${Ra(a)}`,sesudah:(a,n)=>{!n.gerak||ba()==="hemat"||(va(a,n,"[data-lv-foto-tahan]","[data-lv-teks]","lv-tunggu",Da),xa(a,n))},durasiBuka:Math.round((B.tunda+B.lama)*1e3),porsiSambung:.3}}const q={atas:92,bawah:40},Fa="dahan-galeri";function Pa(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","kiri"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Oa(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=A,s=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,r=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(30,70,54,.55),4px 4px 0 rgba(200,96,62,.95)`,b=a.bingkai,u=b.w/b.ukuran[0],m=p(b.ukuran[1]*u),j={x:p(b.lubang.x*u),y:p(b.lubang.y*u),w:p(b.lubang.w*u),h:p(b.lubang.h*u)},g=a.penutup,c=sa(g.lubang,g.ukuran[0],(360-g.w)/2,g.atas,g.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${A(a.motif)} 0 0/48px 48px`:""}}
${t}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(30,70,54,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${q.atas}px;padding-bottom:${q.bawah}px;text-shadow:none}
${t}::before{display:none}
/* d214 #6: ruang kosong mesin sesudah penutup (±50-86 px, juga ada di Ladang) memperlihatkan latar html bawaan yang lebih pucat.
   Diwarnai kertas tema hanya selama akar tema ini terpasang. */
html:has(${n}){background:${i.latar}}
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
${t} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.latar};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(30,70,54,.18),3px 3px 0 rgba(200,96,62,.95)}
${t} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(30,70,54,.5)}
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
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${b.w}px;height:${m}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(b.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${p(j.x-1.5)}px;top:${p(j.y-1.5)}px;width:${p(j.w+3)}px;height:${p(j.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${Q(b.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${r};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${r};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${t} .sd-hm-b span{opacity:1}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${r}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(30,70,54,.2))}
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
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(30,70,54,.4),5px 5px 0 rgba(200,96,62,.95);background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${t}[data-bagian=rsvp] .sd-form{${r};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:rgba(244,237,218,.7);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(30,70,54,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.latar}}
${t}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${r};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${r};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${t}[data-bagian=penutup]{padding-bottom:${g.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${g.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${g.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-g.w)/2}px;top:${g.atas}px;width:${g.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${g.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${p(c.x-1.5)}px;top:${p(c.y-1.5)}px;width:${p(c.w+3)}px;height:${p(c.h+3)}px;clip-path:${Q(g.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${p(g.tinggi-c.y-c.h-1.5)}px;width:${p(c.w+3)}px;height:${p(c.h+3)}px;max-width:none;margin:0 0 0 ${p(c.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${Q(g.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Ca(a){const n={id:a.id,bagian:Pa(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>Oa(a,e)+(a.panggung?`
${ya(e,a.panggung)}`:"")},t=a.latarCss.map(e=>Y(e));return{badan:n,latar:t,pasang:e=>{const s=Aa(e,n),r={rata:"tengah",lapis:[{d:"tengah",isi:t.map(u=>({g:u,x:0,y:0,w:0}))}]},b={...n,bagian:{},cadangan:[r,...Object.values(n.bagian).filter(u=>!!u),...n.cadangan]};return{...s,bagian:(u,m,j)=>{s.bagian?.(u,m,j),Wa(a,u,m)},sesudah:(u,m)=>{ja(n,u),m.gerak&&La(b,m),e.sesudah?.(u,m),a.panggung&&wa(u,a.panggung,m)}}}}}function Wa(a,n,t,i){if(n==="galeri"&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":Fa,"aria-hidden":"true"})),n==="penutup"){const e=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),s=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${V(a.penutup.g)}`})));t.prepend(e,s)}}const T=(a,n,t,i,e=50)=>o(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05,k:"lv-tali",v:`--t:${i+4}px`}),na=(a,n,t)=>o(n,a==="kiri"?50:0,t,n.startsWith("burung")?30:22,{...a==="kanan"?{kanan:50}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Xa={ayat:[T("kanan","kerucut-b",12,14)],mempelai:[T("kiri","kerucut-a",14,8)],acara:[T("kiri","kerucut-c",16,10)],hitungMundur:[na("kanan","burung-a",30)],cerita:[T("kanan","kerucut-a",13,12)],galeri:[],rsvp:[T("kiri","kerucut-b",12,12)],amplop:[na("kanan","kupu-b",34)],penutup:[T("kanan","kerucut-c",15,10),o("gembor",0,0,40,{kanan:50,bawah:6,masuk:"bangkit"})]},Ja=[o("kelopak-a",0,0,16,{kanan:-2,bawah:-10,masuk:"jatuh",o:"50% 50%"})],_=(a,n)=>J(a,n),G=(a,n,t,i,e,s={})=>({isi:A(a),x:n,y:t,w:i,h:_(a,i),k:e,masuk:"bawah",...s}),H=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},f=(a,n,t,i,e={})=>{const s=H(n);return G(a,s.x,t,i,1,{...s.kanan!==void 0?{kanan:s.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.74",...e})},v=(a,n,t,i)=>{const e=H(n);return G(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},L=(a,n,t,i)=>{const e=H(n),s=!a.startsWith("kerucut");return G(a,e.x,0,i,s?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:s?"tumbuh":"jatuh",hidup:s?"kepak":"ayun"})},w=(a,n,t,i=.45)=>{const e=H(n);return G(a,e.x,-p(_(a,t)*i),t,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},y=(a,n,t,i)=>{const e=H(n),s=e.kanan===void 0;return G(a,e.x,t,i,4,{...s?{}:{kanan:e.kanan},masuk:s?"kiri":"kanan",cermin:a.startsWith("burung")&&!s,hidup:"kepak"})},Ya=[{isi:A("lereng-ki"),x:-38,y:-60,w:64,h:_("lereng-ki",64),jarak:-130},{isi:A("lereng-ka"),x:0,kanan:-38,y:-60,w:64,h:_("lereng-ka",64),jarak:-190},{isi:A("pakis-a"),x:-66,y:-34,dari:"bawah",w:92,h:_("pakis-a",92),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:A("pakis-c"),x:0,kanan:-48,y:-30,dari:"bawah",w:84,h:_("pakis-c",84),jarak:-34,jarakX:8,hidup:"ayun"}],Va={tembus:!0,kepala:".sd-kp",dunia:Ya,bagian:{ayat:[f("dusun-a",{x:46},-14,70),v("kerucut-c",{kanan:56},-2,16),w("bunga-b",{x:36},50,.55),y("burung-b",{kanan:92},52,30)],mempelai:[L("kerucut-b",{x:18},30,13),L("kupu-b",{kanan:30},54,20),L("kelopak-b",{kanan:52},78,12),f("cemara-b",{kanan:44},-24,40),v("kerucut-a",{x:70},12,15),w("bunga-a",{kanan:34},30,.55),y("burung-a",{x:86},46,32)],acara:[L("kerucut-a",{kanan:46},44,13),L("burung-b",{kanan:46},76,28),f("awan-a",{kanan:30},0,38),v("kerucut-b",{kanan:40},6,13),w("batu-a",{x:40},54),y("kupu-a",{kanan:76},60,22)],hitungMundur:[f("dusun-b",{x:44},-40,64,{dari:"bawah"}),v("kerucut-c",{kanan:60},-2,15),w("gembor",{kanan:44},50),y("burung-a",{x:80},34,32)],cerita:[L("kerucut-c",{kanan:48},50,15),f("cemara-a",{x:28},-18,28),v("kerucut-a",{kanan:70},4,14),w("bunga-c",{kanan:40},42,.55),y("kupu-b",{x:84},56,20)],galeri:[f("awan-b",{x:0},-80,40,{dari:"bawah"}),v("kerucut-b",{kanan:30},8,13),w("bunga-a",{kanan:40},52,.55),y("burung-b",{x:20},24,30)],rsvp:[L("kerucut-a",{kanan:48},40,14),L("kelopak-c",{x:26},70,14),f("dusun-a",{kanan:42},-16,66),v("kerucut-c",{x:62},-4,16),w("bunga-b",{x:40},50,.55),y("kupu-a",{kanan:80},50,22)],amplop:[f("cemara-b",{x:44},-20,38),v("kerucut-b",{kanan:70},6,13),w("pagar-a",{x:40},130),y("burung-a",{kanan:66},40,30)],penutup:[f("dusun-b",{x:44},-30,66),v("kerucut-a",{kanan:60},-4,14),w("batu-a",{x:40},54,0),y("kupu-a",{kanan:88},40,22)]}},ra=420,Qa={id:"rustic-lembah-tinta",warna:{latar:E.gading,kartu:"#FAF5E8",kartu2:"#EFE5CC",emas:E.hijau,aksen:E.terakotaTua,tinta:E.hijau,tintaLembut:E.hijau,gelap:E.hijau},tanda:{g:"tanda",w:18,h:18},tepi:Xa,cadangan:[[na("kiri","kupu-b",20)],[T("kanan","kerucut-b",12,14)]],kakiGaleri:Ja,berat:{g:"b-pemisah",w:ra,h:J("b-pemisah",ra),kiri:-30},bingkai:{g:"b-bingkai",ukuran:K["b-bingkai"],lubang:aa["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:K["b-jendela"],lubang:aa["b-jendela"],w:170,tinggi:p(J("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","lereng-ki","lereng-ka","pakis-a","pakis-c"],motif:"motif",panggung:Va},Za=Ca(Qa),qa="rustic-lembah-tinta",at={id:qa,nama:"Lembah Tinta",rak:"rustic",keluarga:"rustic",deskripsi:"Garis tinta hijau dan terakota di kertas gading: lembah pegunungan, cemara, dan rumah kayu di lereng. Diketuk, tajuk cemara tersibak dan kamera melangkah masuk, foto kalian menunggu di jendela rumah.",palet:{kertas:"#F4EDDA",kertas2:"#FAF5E8",tinta:"#1E4636",aksen:"#8E3B22",aksen2:"#C8603E"},huruf:"playfair-kapital",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"taman",pembuka:"buku",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"polaroid",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},bt=[ga(at,Za.pasang(Ia()))];export{qa as ID_LEMBAH_TINTA,bt as MODUL_LEMBAH_TINTA,at as RESEP_LEMBAH_TINTA};
