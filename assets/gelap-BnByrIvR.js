import{b as nn}from"./mesin-D1Gqp18b.js";import{l as tn}from"./warna-Dg9UFVux.js";import{e as p}from"./index-BRUbSCLy.js";import{m as Ga,P as Pa}from"./warna-CroU2peW.js";import{p as Ta,c as Ua,g as y}from"./hidup-CngdmePF.js";import{p as Ka,c as Da,t as C,a as na,k as P,R as s,u as H,l as ka,j as en,b as v}from"./bersama-CvBys76t.js";import{a as rn,c as on}from"./panggung-gulir-DhvgRp6T.js";import{d as sn,t as pn,p as dn}from"./badan-P6ao_lyY.js";import"./galeri-ragam-DFLVACGe.js";import"./lukis-BZW81wDo.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-DEow7boj.js";const Ca={"s-latar":[720,1361],"s-batang":[620,1175],"s-tajuk":[920,496],"s-dahan":[1100,519],"s-pohon":[460,449],"s-karpet":[300,173],"pasangan-umum":[287,300],"pasangan-hijab":[232,300],"h-heks":[440,836],"b-bingkai":[500,605],"lentera-1":[107,240],"lentera-2":[123,240],"lentera-3":[108,240],"lentera-4":[98,211],"lentera-5":[83,211],"lentera-6":[88,209],"lentera-7":[74,179],"lentera-8":[90,179],"lentera-9":[74,180],"sedap-a":[260,406],"sedap-b":[260,433],"melati-a":[280,280],"melati-b":[280,268],burung:[260,151],kunang:[240,230],kelopak:[220,232],kendi:[200,218],bangku:[300,221]},Z={"h-heks":{x:43,y:293,w:352,h:342,poli:[[0,49.1],[2.3,44.4],[24.7,.6],[54.8,0],[75,.3],[79.3,8.2],[83.8,17.3],[88.9,27.5],[99.4,48.5],[99.7,50.9],[77.8,93.6],[74.7,99.4],[25,99.7],[23.6,97.7],[7.1,64.9],[1.7,54.1],[0,50.6]],luas:90492},"b-bingkai":{x:91,y:97,w:314,h:415,poli:[[0,54.9],[.3,3.4],[.6,.5],[87.9,0],[99.4,0],[99.7,18.8],[99.7,81.2],[99.4,99.5],[80.9,99.8],[.6,99.5],[0,76.9]],luas:129228}},Ha={"s-latar":[720,1290],"s-kapal":[760,462],"pasangan-umum":[232,300],"pasangan-hijab":[230,300],"ombak-jauh":[900,51],"ombak-tengah":[1e3,100],"ombak-depan":[1140,244],"tiang-a":[173,639],"tiang-b":[182,561],tambang:[640,426],"lentera-a":[84,301],"lentera-b":[77,260],"camar-diri":[160,142],"camar-naik":[170,181],"camar-turun":[170,151],ikan:[170,147],perahu:[140,144],pelampung:[170,172],"bintang-a":[90,95],"bintang-b":[70,81],awan:[420,149],"h-buritan":[680,954],"peti-a":[260,270],karung:[260,232],"lentera-lantai":[113,221],"bingkai-a":[340,363],"peti-b":[260,227],"gulung-tali":[240,172],"bingkai-b":[320,325],papan:[280,254],sudut:[220,217],"h-lantai":[720,389]},q={"h-buritan":{x:154,y:467,w:371,h:238,poli:[[0,2.1],[1.1,.4],[15.6,0],[85.2,0],[98.9,.4],[99.7,1.7],[99.7,55.9],[99.5,97.1],[98.1,99.2],[59.8,99.6],[41.8,99.6],[2.2,99.2],[.5,97.9],[0,26.9]]},"bingkai-a":{x:84,y:85,w:173,h:194,poli:[[0,7.7],[.6,1],[31.8,0],[56.1,0],[97.7,.5],[98.8,7.2],[99.4,32.5],[99.4,67.5],[98.3,98.5],[71.7,99.5],[28.9,99.5],[.6,99],[0,77.8]],luas:33086},"bingkai-b":{x:79,y:78,w:163,h:173,poli:[[0,12.1],[.6,.6],[95.1,0],[98.2,.6],[98.8,9.8],[99.4,35.8],[99.4,67.1],[98.8,95.4],[98.2,99.4],[.6,99.4]],luas:28028}},g=na("ringin"),aa=Ca,ln=a=>H("ringin",a),u={malam:"#2A0910",anggur:"#4A1420",hitam:"#1A0408",emas:"#C9A24A",amber:"#E3B65A",gading:"#EFE6D2",gadingRedup:"#D8CBB4"},ma=720,gn={tunda:.1,lama:2.1,lengkung:"cubic-bezier(.45,.05,.55,.95)"},N=(a,t)=>({nama:a,laju:t,naik:s(ma*t)}),ra=[N("pohon",.86),N("pasangan",.95),N("batang",1),N("tajuk",1.25),N("lentera",1.32),N("depan",1.42)],wa=s(ma*.2),ya={x:-58,y:-160,w:476,h:s(476*aa["s-latar"][1]/aa["s-latar"][0])},$=(a,t,n,i,e,m={})=>g(`lentera-${a}`,t,n,i,{masuk:"mendarat",o:"50% 0%",a:1.4,l:5.6+a*.7%2.2,d:-(a*1.3%4),k:"rk-tali",v:`--t:${e}px`,...m});function un(a){return{pohon:[g("s-pohon",132,352,252,{masuk:"bangkit",o:"50% 100%",a:.6,l:9}),g("burung",256,410,58,{masuk:"sibak-ka",o:"20% 80%",a:.8,l:6.4})],pasangan:[g("s-karpet",206,540,126,{k:"rk-karpet",masuk:"bangkit"}),g(`pasangan-${a}`,a==="umum"?234:240,512,a==="umum"?72:58,{k:"rk-pasangan",masuk:"bangkit",o:"50% 100%"})],batang:[g("s-batang",-122,-30,330,{masuk:"bangkit"})],tajuk:[g("s-tajuk",0,-92,270,{kanan:-70,cermin:!0,masuk:"tumbuh",o:"100% 30%",a:.4,l:10,d:-3}),g("s-tajuk",-60,-76,500,{masuk:"tumbuh",o:"0% 40%",a:.5,l:9.4})],lentera:[$(1,10,198,34,34),$(4,58,188,22,18),$(7,100,172,16,8),$(2,132,162,22,10),$(5,174,154,15,10),$(8,206,140,15,12),$(3,238,128,22,14),$(6,284,108,20,50),$(9,322,78,18,96),$(4,296,82,15,24,{d:-2.4})],depan:[g("sedap-a",-26,566,84,{masuk:"tumbuh",a:.8,l:7.2}),g("melati-a",6,650,66,{masuk:"tumbuh",a:.6,l:8}),g("sedap-b",0,560,82,{kanan:-24,masuk:"tumbuh",a:.8,l:7.8,d:-2,cermin:!0}),g("melati-b",0,646,78,{kanan:26,masuk:"tumbuh",a:.6,l:8.6,d:-3}),g("kelopak",168,540,40,{masuk:"jatuh",o:"50% 50%"}),g("kunang",18,378,64,{masuk:"mekar",o:"50% 50%",k:"rk-kunang"}),g("kunang",0,448,54,{kanan:14,masuk:"mekar",o:"50% 50%",k:"rk-kunang",cermin:!0})]}}const kn={x:40,w:280,y:214,h:150},Aa={w:236},va={pohon:120,pasangan:260,tajuk:160,lentera:420,depan:300};function z(a,t){const n=y(`rk-l rk-l-${a}`,t,a==="batang");return n.setAttribute("data-lapis",a),va[a]&&n.setAttribute("data-fu-tunda",String(va[a])),n}const w={x:80,y:-34,w:200},O=ka(Z["h-heks"],aa["h-heks"][0],w.x,w.y,w.w),Ia={x:s(O.x-1.5),y:s(O.y-1.5),w:s(O.w+3),h:s(O.h+3)},F={x:50,w:260,y:548,h:134},mn=[g("s-batang",0,-40,300,{kanan:-150,cermin:!0,masuk:"bangkit"}),g("lentera-3",16,40,26,{masuk:"mendarat",o:"50% 0%",a:1.4,l:6.2,k:"rk-tali",v:"--t:60px"}),g("lentera-5",50,96,18,{masuk:"mendarat",o:"50% 0%",a:1.4,l:5.4,d:-1,k:"rk-tali",v:"--t:110px"}),g("lentera-8",0,70,18,{kanan:64,masuk:"mendarat",o:"50% 0%",a:1.4,l:6,d:-2,k:"rk-tali",v:"--t:80px"}),g("lentera-6",0,196,22,{kanan:24,masuk:"mendarat",o:"50% 0%",a:1.4,l:5.8,d:-3,k:"rk-tali",v:"--t:200px"})],bn=[g("s-tajuk",-96,-92,330,{masuk:"tumbuh",o:"0% 30%",a:.4,l:9}),g("s-tajuk",0,-112,430,{kanan:-54,cermin:!0,masuk:"tumbuh",o:"100% 30%",a:.4,l:9.6,d:-3})],cn=[g("bangku",-10,446,124,{masuk:"bangkit"}),g("kendi",118,500,44,{masuk:"bangkit"}),g("kelopak",166,522,46,{masuk:"jatuh",o:"50% 50%"}),g("sedap-b",-30,560,80,{masuk:"tumbuh",a:.8,l:7.4}),g("melati-a",0,584,92,{kanan:-22,masuk:"tumbuh",a:.6,l:8.2,d:-2}),g("kunang",0,300,70,{kanan:4,masuk:"mekar",o:"50% 50%",k:"rk-kunang"})];function hn(a){a.classList.add("rk-hero");const t=a.querySelector(":scope > .sd-hero-foto"),n=!!t&&!t.querySelector(".tu-foto-kosong"),i=p("div",{class:"rk-h-teks","data-rk-teks":""});for(const d of[...a.children])if(!(d===t||d.classList.contains("sd-lk")||d.classList.contains("sd-ptk"))){if(!t&&d.querySelector(":scope > .sd-mk")){d.remove();continue}i.append(d)}const e=t&&n?p("div",{class:"rk-foto","data-rk-foto":""},t):p("div",{class:"rk-foto rk-foto--kosong","aria-hidden":"true"},p("i",{class:`rk-foto-bunga ${P("ringin","melati-b")}`}));t&&!n&&t.remove();const m=p("div",{class:"rk-panggung"},p("i",{class:"rk-h-latar","aria-hidden":"true"}),p("div",{class:"rk-h-dunia","data-rk-dunia":""},y("rk-h-bel",mn),p("div",{class:"rk-gantung"},p("div",{class:"rk-lubang"},e),p("i",{class:`rk-heks ${P("ringin","h-heks")}`,"aria-hidden":"true"})),y("rk-h-tajuk",bn),y("rk-h-lantai",cn),i));a.prepend(p("div",{class:"rk-klip"},m),p("i",{class:"rk-ruang","aria-hidden":"true"}))}function $n(a,t,n){a==="sampul"&&hn(t)}function xn(a){const t=`${a}.sd-m1`,n=gn,i=`${n.lama}s ${n.lengkung} ${n.tunda}s both`,e=r=>`left:${r.x}px;top:${r.y}px;width:${r.w}px${r.h!==void 0?`;height:${r.h}px`:""}`,m={pohon:2,pasangan:4,batang:5,tajuk:6,lentera:7,depan:9},d=Pa,b="text-shadow:0 1px 2px rgba(26,4,8,.95),0 0 14px rgba(26,4,8,.9),0 0 30px rgba(42,9,16,.8)";return`
${Da(a,"ringin",aa)}
${a}{background:${u.malam}}
${a} .sd-isi{background:${u.malam}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (latar = milik halaman pertama) */
${a} .fu-cv{background:transparent!important}
${a} .rk-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${ra.map(r=>`${a} .rk-l-${r.nama}{z-index:${m[r.nama]}}`).join("")}
${a} .rk-karpet{transform:perspective(300px) rotateX(64deg);transform-origin:50% 100%}
/* tali lentera: garis kuningan tipis dari dahan ke kait (diam; lentera berayun dari kaitnya) */
${a} .rk-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:linear-gradient(rgba(201,162,74,.15),${u.emas})}
${a} .rk-kunang .fu-kg{filter:drop-shadow(0 0 3px rgba(227,182,90,.8))}
${a} .rk-teks{position:absolute;${e(kn)};z-index:8;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${u.gading};${b}}
${a} .rk-teks::before{content:"";position:absolute;left:-30px;right:-30px;top:-14px;bottom:-14px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(26,4,8,.7),rgba(26,4,8,.4) 60%,rgba(26,4,8,0))}
${a} .rk-teks .sd-lb{color:${u.amber};letter-spacing:.3em}
${a} .rk-teks .sd-nm{margin-top:8px;font-size:36px;line-height:1.04;color:${u.gading};max-width:100%}
${a} .rk-teks .sd-nm span{font-size:inherit}
${a} .rk-teks .sd-cv-tgl{margin-top:10px;color:${u.gadingRedup}}
${a} .rk-kaki{position:absolute;left:50%;bottom:max(14px,calc(${d} + 10px));width:${Aa.w}px;margin-left:-${Aa.w/2}px;z-index:10;display:flex;flex-direction:column;align-items:center;text-align:center;color:${u.gading};${b}}
${a} .rk-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:0;bottom:-16px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(26,4,8,.78),rgba(26,4,8,.45) 58%,rgba(26,4,8,0))}
${a} .rk-kaki .sd-lb{color:${u.amber}}
${a} .rk-kaki .sd-btn{margin-top:8px;background:${u.emas};border-color:${u.emas};color:${u.hitam};text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.22),0 6px 18px rgba(0,0,0,.55)}
/* ---------- BUKAAN: geser ke ATAS berparalaks (keyframe hanya 'to', tanpa skala, tanpa pudar) */
${ra.map(r=>`@keyframes rk-naik-${r.nama}{to{transform:translate3d(0,-${r.naik}px,0)}}`).join(`
`)}
${ra.map(r=>`${t} .rk-l-${r.nama}{animation:rk-naik-${r.nama} ${i}}`).join(`
`)}
${t} .rk-teks{animation:rk-naik-tajuk ${i}}
${t} .rk-kaki{animation:rk-naik-depan ${i}}
${t} .rk-teks,${t} .rk-kaki{pointer-events:none}
/* halaman pertama naik dari BAWAH (keyframe hanya 'from'), tempo sama */
@keyframes rk-datang-latar{from{transform:translate3d(0,${wa}px,0)}}
@keyframes rk-datang-dunia{from{transform:translate3d(0,${ma}px,0)}}
${t} .rk-h-latar{animation:rk-datang-latar ${i}}
${t} .rk-h-dunia{animation:rk-datang-dunia ${i}}
/* ---------- halaman pertama */
${a} .rk-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${u.malam};${b}}
${a} .rk-hero>.rk-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .rk-hero>.rk-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .rk-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .rk-h-latar{position:absolute;display:block;${e(ya)};height:${ya.h}px;background:${u.malam} ${ln("s-latar")} 0 0/100% 100% no-repeat;z-index:0}
${a} .rk-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:1}
${a}:has(.tu-sampul):not(.sd-m1) .rk-h-latar{transform:translate3d(0,${wa}px,0)}
${a}:has(.tu-sampul):not(.sd-m1) .rk-h-dunia{visibility:hidden}
${a} .rk-h-dunia>.rk-h-bel{z-index:1}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH lentera heksagon; topeng DIAM = poligon lubang (lentera bersisi enam) */
${a} .rk-lubang{pointer-events:auto;position:absolute;${e(Ia)};height:${Ia.h}px;z-index:2;overflow:hidden;isolation:isolate;clip-path:${C(Z["h-heks"])};background:radial-gradient(circle at 50% 55%,${u.amber},#B9802E 55%,${u.anggur})}
${a} .rk-foto{position:absolute;inset:0;overflow:hidden}
${a} .rk-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${u.anggur};opacity:1!important;transform:none!important;transition:none!important}
${a} .rk-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .rk-foto .sd-fr>img,${a} .rk-foto .sd-fr>svg{object-position:50% 28%}
${a} .rk-foto-bunga{position:absolute;left:18%;top:22%;width:64%;display:block;background-size:100% 100%;opacity:.9}
${a} .rk-heks{position:absolute;display:block;left:${w.x}px;top:${w.y}px;width:${w.w}px;background-size:100% 100%;background-repeat:no-repeat;z-index:3;pointer-events:none;transform-origin:50% 0}
${a} .rk-h-dunia>.rk-h-tajuk{z-index:4}
${a} .rk-h-dunia>.rk-h-lantai{z-index:5}
${a} .rk-tunggu{opacity:0}
${a} .rk-h-teks{position:absolute;left:${F.x}px;width:${F.w}px;bottom:max(${720-F.y-F.h}px,calc(${d} + 12px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${u.gading}}
${a} .rk-h-teks::before{content:"";position:absolute;left:-36px;right:-36px;top:-16px;bottom:-12px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(26,4,8,.72),rgba(26,4,8,.4) 60%,rgba(26,4,8,0))}
${a} .rk-h-teks .sd-lb{color:${u.amber};letter-spacing:.26em}
${a} .rk-h-teks .sd-lebar{max-width:100%}
${a} .rk-h-teks .sd-nm{margin-top:4px;font-size:29px;line-height:1.06;color:${u.gading};max-width:100%}
${a} .rk-h-teks .sd-nm span{font-size:inherit}
${a} .rk-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .rk-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${u.gadingRedup}}
/* hidup: lentera besar berayun pelan dari kaitnya (satu benda); lain = ayun kuntum bawaan */
@keyframes rk-ayun-heks{0%,100%{rotate:-.8deg}50%{rotate:.8deg}}
${a} .rk-gantung{position:absolute;left:0;top:0;width:360px;height:720px;z-index:2;transform-origin:${w.x+w.w/2}px ${w.y+6}px;pointer-events:none}
${a}.fu-hidup .rk-gantung{animation:rk-ayun-heks 7.4s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){${a} .rk-l,${a} .rk-teks,${a} .rk-kaki,${a} .rk-h-latar,${a} .rk-h-dunia,${a} .rk-gantung{animation:none!important}${a} .rk-tunggu{opacity:1}}`}const fn={foto:.46,teks:.62};function Ma(a){const t=un(a);return{susun:a==="umum"?"ringin-kembar":"ringin-kembar-hijab",sampul:n=>[z("pohon",t.pohon),z("pasangan",t.pasangan),z("batang",t.batang),z("tajuk",t.tajuk),z("lentera",t.lentera),p("div",{class:"sd-cv-t rk-teks"},n.label,n.nama(!1,22),n.tgl),z("depan",t.depan),p("div",{class:"rk-kaki"},n.kepada,n.tombol)],bagian:$n,css:n=>`${Ua(n)}${xn(n)}`,sesudah:(n,i)=>{!i.gerak||Ga()==="hemat"||(Ka(n,i,"[data-rk-foto]","[data-rk-teks]","rk-tunggu",fn),Ta(n,i))},durasiBuka:2600,porsiSambung:.3}}const oa={atas:92,bawah:40},wn="dahan-galeri";function yn(a){const t=(n,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[n]??a.cadangan[0]}]});return{ayat:t("ayat","tengah"),mempelai:t("mempelai","tengah","bingkai"),acara:t("acara","kiri"),hitungMundur:t("hitungMundur","tengah"),cerita:t("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:t("rsvp","tengah"),amplop:t("amplop","tengah"),penutup:t("penutup","tengah")}}function An(a,t){const n=`${t} .tu-isi>.bd-s`,i=a.warna,e=an=>H(a.dunia,an),m=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,d=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(201,162,74,.55),0 18px 30px -18px #000`,b=a.bingkai,r=b.w/b.ukuran[0],h=s(b.ukuran[1]*r),o={x:s(b.lubang.x*r),y:s(b.lubang.y*r),w:s(b.lubang.w*r),h:s(b.lubang.h*r)},c=a.penutup,x=ka(c.lubang,c.ukuran[0],(360-c.w)/2,c.atas,c.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${t} .sd-isi{background:${i.latar}}
${n}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(201,162,74,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${oa.atas}px;padding-bottom:${oa.bawah}px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
${n}::before{display:none}
${n} .sd-lk-pita{display:none!important}
${n} .sd-lb{color:${i.aksen}}
${n} .sd-h2,${n} .sd-nm,${n} .sd-org-n{color:${i.tinta}}
${n} .sd-bd,${n} .sd-it{color:${i.tintaLembut}}
${n} .sd-kp>svg{display:none}
${n} .sd-kp::before{${m};margin-bottom:14px}
${t} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${n} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.gelap};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.18),0 8px 16px -8px #000}
${n} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(201,162,74,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${n}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${n}[data-bagian=ayat] .sd-ay-k>svg,${n}[data-bagian=ayat] .sd-ay-q,${n}[data-bagian=ayat] .sd-ay-k::after{display:none}
${n}[data-bagian=ayat] .sd-ay-k::before{${m};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${n}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${n}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${n}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${n}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${n}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.emas}}
${n}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${n} [data-badan-foto=bingkai]{position:relative;display:block;width:${b.w}px;height:${h}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${n} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(b.g)} 0 0/100% 100% no-repeat}
${n} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${s(o.x-1.5)}px;top:${s(o.y-1.5)}px;width:${s(o.w+3)}px;height:${s(o.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${C(b.lubang)};z-index:0}
${n} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${n} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${n} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${n}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${d};text-align:left;align-items:flex-start}
${n}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${n}[data-bagian=acara] .sd-tglb{${d};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${n} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${n} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${n} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${n} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${d}}
${n} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${n} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${n}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${n}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(201,162,74,.2))}
${n}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${n}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle,#FFF2C8 0,${i.aksen} 45%,rgba(227,182,90,0) 72%)}
${n}[data-bagian=cerita] .sd-bbk::after,${n}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${t} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${t} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${t} .gm-berat::before,${t} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${t} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${t} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${n}[data-bagian=galeri]{padding-top:${oa.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${n}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${n} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(201,162,74,.4),0 16px 24px -16px #000;background:${i.kartu}}
${n} .sd-g[data-badan-foto=lepas]>img,${n} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${n} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${n} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${n} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${n} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${n} .sd-g[data-badan-foto=latar]>img,${n} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${n}[data-bagian=rsvp] .sd-form{${d};padding:24px 18px 22px;margin-top:20px;text-align:left}
${n}[data-bagian=rsvp] .sd-in{background:rgba(0,0,0,.22);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(201,162,74,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.gelap}}
${n}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${n}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${n}[data-bagian=amplop] .sd-rek{${d};padding:24px 18px 20px}
${n}[data-bagian=amplop] .sd-rek::before,${n}[data-bagian=amplop] .sd-rek::after{display:none}
${n}[data-bagian=amplop] .sd-kado{${d};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${n}[data-bagian=penutup]{padding-bottom:${c.tinggi+24}px}
${n}[data-bagian=penutup]::before,${n}[data-bagian=penutup]::after{display:none!important}
${n}[data-bagian=penutup] .sd-mk{display:none}
${n}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${t} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${c.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${t} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${c.tinggi}px;margin-left:-180px}
${t} .gm-pn-g{position:absolute;display:block;left:${(360-c.w)/2}px;top:${c.atas}px;width:${c.w}px;background-size:100% 100%;background-repeat:no-repeat}
${t} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${c.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${t} .gm-pn-isi{position:absolute;left:${s(x.x-1.5)}px;top:${s(x.y-1.5)}px;width:${s(x.w+3)}px;height:${s(x.h+3)}px;clip-path:${C(c.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${n} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${s(c.tinggi-x.y-x.h-1.5)}px;width:${s(x.w+3)}px;height:${s(x.h+3)}px;max-width:none;margin:0 0 0 ${s(x.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${C(c.lubang)};background:${i.kartu}}
${n} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${t} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${n} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${n} .sd-dan{font-size:max(15px,.55em)!important}
${n}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${t} .tu-isi .tu-ics,${t} .tu-isi .tu-video-luar{font-size:14px}
${n} .sd-ig,${n} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${t} .bd-l .fu-kg{animation:none!important}}`}function Oa(a){const t={id:a.id,bagian:yn(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>An(a,e)+(a.panggung?`
${on(e,a.panggung)}`:"")},n=a.latarCss.map(e=>en(a.dunia,e));return{badan:t,latar:n,pasang:e=>{const m=sn(e,t),d={rata:"tengah",lapis:[{d:"tengah",isi:n.map(r=>({g:r,x:0,y:0,w:0}))}]},b={...t,bagian:{},cadangan:[d,...Object.values(t.bagian).filter(r=>!!r),...t.cadangan]};return{...m,bagian:(r,h,o)=>{m.bagian?.(r,h,o),vn(a,r,h)},sesudah:(r,h)=>{pn(t,r),h.gerak&&dn(b,h),e.sesudah?.(r,h),a.panggung&&rn(r,a.panggung,h)}}}}}function vn(a,t,n,i){if(t==="galeri"&&n.prepend(p("i",{class:"gm-berat","data-gm-berat":wn,"aria-hidden":"true"})),t==="penutup"){const e=p("div",{class:"gm-pn-bawah","aria-hidden":"true"},p("div",{class:"gm-pn-d"},p("i",{class:"gm-pn-isi"}))),m=p("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},p("div",{class:"gm-pn-d"},p("i",{class:`gm-pn-g ${P(a.dunia,a.penutup.g)}`})));n.prepend(e,m)}}const ta=na("ringin"),S=Ca,I=(a,t,n,i,e=18)=>ta(`lentera-${t}`,a==="kiri"?e:0,i,n,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.4,l:6+t%3*.6,d:-t*.7,k:"rk-tali",v:`--t:${i+4}px`}),T=(a,t,n)=>ta(t,a==="kiri"?-22:0,0,n,{...a==="kanan"?{kanan:-22,cermin:t.startsWith("sedap")}:{},bawah:-6,masuk:"tumbuh",a:.6,l:7.6}),In={ayat:[I("kanan",2,24,0)],mempelai:[I("kiri",1,26,10),T("kanan","melati-b",70)],acara:[I("kanan",5,18,26)],hitungMundur:[T("kiri","sedap-a",64)],cerita:[I("kanan",8,18,30)],galeri:[],rsvp:[I("kiri",6,20,14)],amplop:[T("kanan","melati-a",66)],penutup:[T("kiri","sedap-b",76),T("kanan","melati-b",82),ta("kunang",0,40,60,{kanan:20,masuk:"mekar",o:"50% 50%"})]},jn=[ta("kelopak",0,0,34,{kanan:-10,bawah:-14,masuk:"jatuh",o:"50% 50%"})],Fa=a=>H("ringin",a),ba=(a,t)=>v(S,a,t),ia=(a,t,n,i,e,m={})=>({isi:Fa(a),x:t,y:n,w:i,h:ba(a,i),k:e,masuk:"bawah",gaya:"filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))",...m}),A=(a,t,n,i,e={})=>ia("burung",a,t,n,4,{masuk:i?"kiri":"kanan",cermin:!i,hidup:"kepak",...e}),E=(a,t,n,i={})=>ia("kunang",a,t,n,2,{masuk:"tumbuh",hidup:"kelip",gaya:"",...i}),Nn=(a,t=118)=>ia("s-pohon",0,-s(ba("s-pohon",t)*.55),t,1,{dari:"bawah",kanan:6,gaya:"opacity:.8;filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))"}),W=(a,t,n)=>ia(a,t?18:0,-s(ba(a,n)*.45),n,3,{dari:"bawah",...t?{}:{kanan:18}}),zn={tembus:!0,kepala:".sd-kp",dunia:[{isi:Fa("s-tajuk"),x:-40,y:-96,w:440,h:v(S,"s-tajuk",440),jarak:-70,gaya:"opacity:.16"}],bagian:{ayat:[A(30,40,52,!0),E(0,10,54,{kanan:70})],mempelai:[A(0,28,46,!1,{kanan:24}),W("kendi",!0,40)],acara:[E(0,20,50,{kanan:30}),A(0,-20,40,!1,{kanan:110})],hitungMundur:[A(0,34,50,!1,{kanan:60}),W("bangku",!1,86)],cerita:[E(0,16,56,{kanan:40}),Nn(!1,110),A(0,52,42,!0,{kanan:120})],galeri:[A(0,24,48,!1,{kanan:70}),E(30,40,46)],rsvp:[A(40,30,46,!0),W("kendi",!1,42)],amplop:[E(0,-24,52,{kanan:50}),W("kendi",!0,34)],penutup:[A(0,-40,50,!1,{kanan:50}),E(36,-30,50)]}},En={id:"gelap-ringin",dunia:"ringin",warna:{latar:u.malam,kartu:"#3A0E18",kartu2:"#2E0A12",emas:u.emas,aksen:u.amber,tinta:u.gading,tintaLembut:u.gadingRedup,gelap:u.hitam},tanda:{g:"lentera-7",w:12,h:26},tepi:In,cadangan:[[I("kiri",9,16,20)],[I("kanan",4,18,18)]],kakiGaleri:jn,berat:{g:"s-dahan",w:320,h:v(S,"s-dahan",320),kiri:"tengah"},bingkai:{g:"b-bingkai",ukuran:S["b-bingkai"],lubang:Z["b-bingkai"],w:210},penutup:{g:"h-heks",ukuran:S["h-heks"],lubang:Z["h-heks"],w:150,tinggi:s(v(S,"h-heks",150)+4),atas:0},latarCss:["lentera-7","s-tajuk","s-dahan","b-bingkai","h-heks"],panggung:zn},Wa=Oa(En),k=na("pinisi"),j=Ha,J=a=>H("pinisi",a),l={malam:"#16132E",nila:"#2A2450",gading:"#EDE3CC",gadingRedup:"#CFC6B4",jati:"#2A1A12",emas:"#C9A24A",amber:"#E3B65A",hitam:"#0D0B1E"},ca=360,_n={tunda:.1,lama:2.1,lengkung:"cubic-bezier(.45,.05,.55,.95)"},_=(a,t)=>({nama:a,laju:t,geser:s(ca*t)}),V=[_("udara",1.08),_("ombak-jauh",1.1),_("kapal",1.3),_("ombak-tengah",1.24),_("ombak-depan",1.5),_("depan",1.75)],ja=s(ca*.2),Na={x:-100,y:-110,w:480,h:s(480*j["s-latar"][1]/j["s-latar"][0])},B={x:-64,y:196,w:476},ga=(a,t,n,i,e,m={})=>k(a,t,n,i,{masuk:"mendarat",o:"50% 0%",a:1.4,l:6.2,k:"pn-tali",v:`--t:${e}px`,...m});function Rn(a){return{udara:[k("awan",-30,168,150,{masuk:"sibak-ki",a:0}),k("awan",0,132,128,{kanan:-20,masuk:"sibak-ka",cermin:!0,a:0}),k("bintang-a",18,104,16,{masuk:"mekar",o:"50% 50%"}),k("bintang-b",0,196,12,{kanan:26,masuk:"mekar",o:"50% 50%"}),k("camar-naik",262,232,34,{masuk:"sibak-ka",o:"50% 50%",a:1,l:4.6}),k("camar-turun",300,276,28,{masuk:"sibak-ka",o:"50% 50%",a:1,l:5.2,d:-1}),k("camar-naik",40,252,24,{masuk:"sibak-ki",o:"50% 50%",a:1,l:5,d:-2,cermin:!0}),k("perahu",6,400,30,{masuk:"bangkit"})],"ombak-jauh":[],kapal:[k("s-kapal",B.x,B.y,B.w,{masuk:"bangkit",k:"pn-kapal"}),k(`pasangan-${a}`,a==="umum"?112:114,382,48,{masuk:"bangkit",k:"pn-pasangan",o:"50% 100%"})],"ombak-tengah":[k("ikan",226,430,40,{masuk:"sibak-ka",o:"50% 50%",a:1.2,l:4.8})],"ombak-depan":[k("pelampung",236,560,34,{masuk:"bangkit",o:"50% 50%",a:1.4,l:5.4})],depan:[k("tiang-a",-30,486,62,{masuk:"bangkit"}),k("camar-diri",-10,452,44,{masuk:"mendarat",a:.6,l:6}),k("tiang-b",0,520,58,{kanan:-26,masuk:"bangkit"}),k("tambang",6,498,150,{masuk:"tumbuh",o:"0% 0%",a:.4,l:7.4}),ga("lentera-a",314,20,24,30)]}}const ua=["ombak-jauh","ombak-tengah","ombak-depan"].map((a,t)=>{const n=V.find(e=>e.nama===a).geser,i=s(n+12+372);return{n:a,y:[430,452,532][t],geser:n,sampul:s(n+12),lebar:i,h:v(j,a,i),pudar:Math.min(70,Math.floor(n-360))}}),Ja=(a,t)=>p("i",{class:`pn-om pn-om-${t}-${a}`,"aria-hidden":"true"}),sa={x:44,w:272,y:46},za={w:236},Sn={tepi:0,lis:11,sudut:66},Ea={udara:260,kapal:120,"ombak-tengah":60,"ombak-depan":0,depan:200};function R(a,t){if(a==="kapal")return p("div",{class:"pn-l pn-l-kapal","data-lapis":a,"aria-hidden":"true"},y("pn-kapal-ayun",t,!0));const n=y(`pn-l pn-l-${a}`,t,a.startsWith("ombak"));return a.startsWith("ombak")&&n.prepend(Ja(a,"s")),n.setAttribute("data-lapis",a),Ea[a]&&n.setAttribute("data-fu-tunda",String(Ea[a])),n}function Xa(){return p("div",{class:"pn-bingkai","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>p("i",{class:`pn-sudut pn-sudut-${a} ${P("pinisi","sudut")}`})))}const L={x:15,y:48,w:330},X=ka(q["h-buritan"],j["h-buritan"][0],L.x,L.y,L.w),_a={x:s(X.x-1.5),y:s(X.y-1.5),w:s(X.w+3),h:s(X.h+3)},pa={x:-30,y:478,w:430},Ra={y:520,h:s(360*j["h-lantai"][1]/j["h-lantai"][0])},Y={x:50,w:260,y:556,h:128},Bn=[ga("lentera-b",22,24,22,40,{d:-1}),ga("lentera-a",0,30,26,46,{kanan:22,d:-2.4}),k("camar-diri",0,70,34,{kanan:64,masuk:"mendarat",a:.6,l:6}),k("bintang-a",300,160,14,{masuk:"mekar",o:"50% 50%"})],Ln=[k("karung",-16,470,82,{masuk:"bangkit"}),k("peti-a",0,448,78,{kanan:-12,masuk:"bangkit"}),k("lentera-lantai",70,498,22,{masuk:"bangkit"}),k("lentera-lantai",0,498,22,{kanan:74,masuk:"bangkit"}),k("gulung-tali",-28,650,92,{masuk:"bangkit"}),k("tiang-b",0,610,44,{kanan:-10,masuk:"bangkit"})];function Gn(a){a.classList.add("pn-hero");const t=a.querySelector(":scope > .sd-hero-foto"),n=!!t&&!t.querySelector(".tu-foto-kosong"),i=p("div",{class:"pn-h-teks","data-pn-teks":""});for(const d of[...a.children])if(!(d===t||d.classList.contains("sd-lk")||d.classList.contains("sd-ptk"))){if(!t&&d.querySelector(":scope > .sd-mk")){d.remove();continue}i.append(d)}const e=t&&n?p("div",{class:"pn-foto","data-pn-foto":""},t):p("div",{class:"pn-foto pn-foto--kosong","aria-hidden":"true"},p("i",{class:`pn-foto-lentera ${P("pinisi","lentera-lantai")}`}));t&&!n&&t.remove();const m=p("div",{class:"pn-panggung gu-lewati"},p("i",{class:"pn-h-latar","aria-hidden":"true"}),...ua.map(d=>Ja(d.n,"h")),p("div",{class:"pn-h-dunia","data-pn-dunia":""},y("pn-h-bel",Bn),p("div",{class:"pn-lubang"},e),p("i",{class:`pn-buritan ${P("pinisi","h-buritan")}`,"aria-hidden":"true"}),y("pn-h-air",[k("ombak-tengah",pa.x,pa.y,pa.w,{masuk:"bangkit"})],!0),p("i",{class:"pn-lantai","aria-hidden":"true"}),y("pn-h-lantai",Ln),i),Xa());a.prepend(p("div",{class:"pn-klip"},m),p("i",{class:"pn-ruang","aria-hidden":"true"}))}function Pn(a,t,n){a==="sampul"&&Gn(t)}function Tn(a){const t=`${a}.sd-m1`,n=_n,i=`${n.lama}s ${n.lengkung} ${n.tunda}s both`,e=o=>`left:${o.x}px;top:${o.y}px;width:${o.w}px${o.h!==void 0?`;height:${o.h}px`:""}`,m={udara:2,"ombak-jauh":3,kapal:4,"ombak-tengah":5,"ombak-depan":7,depan:9},d=Pa,b="text-shadow:0 1px 2px rgba(13,11,30,.95),0 0 14px rgba(13,11,30,.9),0 0 30px rgba(22,19,46,.8)",r=Sn,h=`left:${r.tepi}px;right:${r.tepi}px;top:max(${r.tepi}px,calc(${d} + ${r.tepi}px));bottom:max(${r.tepi}px,calc(${d} + ${r.tepi}px))`;return`
${Da(a,"pinisi",j)}
${a}{background:${l.malam}}
${a} .sd-isi{background:${l.malam}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (latar = milik halaman pertama) */
${a} .fu-cv{background:transparent!important}
${a} .pn-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${V.map(o=>`${a} .pn-l-${o.nama}{z-index:${m[o.nama]}}`).join("")}
${a} .pn-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:linear-gradient(rgba(201,162,74,.15),${l.emas})}
/* bingkai emas berukir: garis ganda + 4 sudut (sudut dicermin lewat skala diam) */
${a} .pn-bingkai{position:absolute;${h};z-index:12;pointer-events:none;border:${r.lis}px solid transparent;border-image:linear-gradient(135deg,#4A3016,#C9A24A 14%,#6B4A22 30%,#E3C27A 48%,#5A3A1A 62%,#B8903F 80%,#3A2410) 1;box-shadow:inset 0 0 0 1px #2A1A12,inset 0 0 0 2.5px rgba(227,194,122,.55),inset 0 0 18px 4px rgba(8,6,20,.7)}
${a} .pn-bingkai::before{content:"";position:absolute;inset:-${r.lis}px;border:1px solid rgba(13,11,30,.8);pointer-events:none}
${a} .pn-sudut{position:absolute;display:block;width:${r.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .pn-sudut-ki-at{left:-${r.lis}px;top:-${r.lis}px}
${a} .pn-sudut-ka-at{right:-${r.lis}px;top:-${r.lis}px;transform:scaleX(-1)}
${a} .pn-sudut-ki-bw{left:-${r.lis}px;bottom:-${r.lis}px;transform:scaleY(-1)}
${a} .pn-sudut-ka-bw{right:-${r.lis}px;bottom:-${r.lis}px;transform:scale(-1,-1)}
${a} .pn-teks{position:absolute;left:${sa.x}px;width:${sa.w}px;top:max(${sa.y}px,calc(${d} + 34px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${l.gading};${b}}
${a} .pn-teks .sd-lb{color:${l.amber};letter-spacing:.3em}
${a} .pn-teks .sd-nm{margin-top:8px;font-size:36px;line-height:1.04;color:${l.gading};max-width:100%}
${a} .pn-teks .sd-nm span{font-size:inherit}
${a} .pn-teks .sd-cv-tgl{margin-top:10px;color:${l.gadingRedup}}
${a} .pn-kaki{position:absolute;left:50%;bottom:max(30px,calc(${d} + 26px));width:${za.w}px;margin-left:-${za.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${l.gading};${b}}
${a} .pn-kaki::before{content:"";position:absolute;left:-42px;right:-42px;top:-4px;bottom:-14px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(13,11,30,.82),rgba(13,11,30,.5) 58%,rgba(13,11,30,0))}
${a} .pn-kaki .sd-lb{color:${l.amber}}
${a} .pn-kaki .sd-btn{margin-top:8px;background:${l.emas};border-color:${l.emas};color:${l.hitam};text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.22),0 6px 18px rgba(0,0,0,.55)}
/* ---------- BUKAAN: geser ke KIRI berparalaks (keyframe hanya 'to', tanpa skala, tanpa pudar); bingkai DIAM */
${V.map(o=>`@keyframes pn-pergi-${o.nama}{to{transform:translate3d(-${o.geser}px,0,0)}}`).join(`
`)}
${V.map(o=>`${t} .pn-l-${o.nama}{animation:pn-pergi-${o.nama} ${i}}`).join(`
`)}
${t} .pn-teks{animation:pn-pergi-ombak-tengah ${i}}
${t} .pn-kaki{animation:pn-pergi-ombak-depan ${i}}
${t} .pn-teks,${t} .pn-kaki{pointer-events:none}
@keyframes pn-datang-latar{from{transform:translate3d(${ja}px,0,0)}}
@keyframes pn-datang-dunia{from{transform:translate3d(${ca}px,0,0)}}
${t} .pn-h-latar{animation:pn-datang-latar ${i}}
${t} .pn-h-dunia{animation:pn-datang-dunia ${i}}
/* pita ombak: potongan sampul (di lapisnya) + lanjutan di halaman pertama, satu pita yang sama */
${a} .pn-om{position:absolute;display:block;pointer-events:none;background-repeat:no-repeat}
/* juri d131 p2 #1: tepi kanan potongan sampul = batas dengan dermaga yang datang; dibuat gradasi <= 70 px (masker DIAM,
   ikut bergeser bersama pitanya; di sampul diam tepi ini masih di luar layar karena potongan > 360 + 70 px) */
${ua.map(o=>`${a} .pn-om-s-${o.n}{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - ${o.pudar}px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - ${o.pudar}px),transparent)}`).join(`
`)}
/* divisi 133 (juri p3 #2): pita air PEKAT (dulu pudar ke bawah = kemudi + papan tembus); pudar hanya di tepi kiri-kanan */
${a} .pn-h-air{-webkit-mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent);mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent)}
${ua.map(o=>`${a} .pn-om-s-${o.n}{left:-12px;top:${o.y}px;width:${o.sampul}px;height:${o.h}px;background-image:${J(o.n)};background-size:${o.lebar}px ${o.h}px;background-position:0 0}
${a} .pn-om-h-${o.n}{left:0;top:${o.y}px;width:372px;height:${o.h}px;z-index:1;background-image:${J(o.n)};background-size:${o.lebar}px ${o.h}px;background-position:-${o.sampul}px 0}
@keyframes pn-datang-${o.n}{from{transform:translate3d(${o.geser}px,0,0)}}
${t} .pn-om-h-${o.n}{animation:pn-datang-${o.n} ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .pn-om-h-${o.n}{visibility:hidden}`).join(`
`)}
${a} .pn-panggung>.pn-h-dunia{z-index:2}
/* ---------- halaman pertama */
${a} .pn-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${l.malam};${b}}
${a} .pn-hero>.pn-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .pn-hero>.pn-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .pn-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .pn-h-latar{position:absolute;display:block;${e(Na)};height:${Na.h}px;background:${l.malam} ${J("s-latar")} 0 0/100% 100% no-repeat;z-index:0}
${a} .pn-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:1}
${a}:has(.tu-sampul):not(.sd-m1) .pn-h-latar{transform:translate3d(${ja}px,0,0)}
${a}:has(.tu-sampul):not(.sd-m1) .pn-h-dunia{visibility:hidden}
${a} .pn-h-dunia>.pn-h-bel{z-index:1}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH buritan berukir; kotak foto = kotak jendela + 1,5 px (pusat sama) */
${a} .pn-lubang{position:absolute;${e(_a)};height:${_a.h}px;z-index:2;overflow:hidden;isolation:isolate;clip-path:${C(q["h-buritan"])};background:radial-gradient(circle at 50% 60%,${l.amber},#8A5A22 60%,${l.jati})}
${a} .pn-foto{position:absolute;inset:0;overflow:hidden}
${a} .pn-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${l.nila};opacity:1!important;transform:none!important;transition:none!important}
${a} .pn-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .pn-foto .sd-fr>img,${a} .pn-foto .sd-fr>svg{object-position:50% 26%}
${a} .pn-foto-lentera{position:absolute;left:44%;top:12%;width:12%;display:block;background-size:100% 100%}
${a} .pn-buritan{position:absolute;display:block;left:${L.x}px;top:${L.y}px;width:${L.w}px;background-size:100% 100%;background-repeat:no-repeat;z-index:3;pointer-events:none}
${a} .pn-lantai{position:absolute;display:block;left:0;top:${Ra.y}px;width:360px;height:${Ra.h+20}px;background:${J("h-lantai")} 50% 0/100% auto no-repeat,${l.jati};-webkit-mask-image:linear-gradient(180deg,transparent,#000 22px);mask-image:linear-gradient(180deg,transparent,#000 22px);z-index:4}
${a} .pn-h-dunia>.pn-h-air{z-index:3}
${a} .pn-h-dunia>.pn-h-lantai{z-index:5}
${a} .pn-tunggu{opacity:0}
${a} .pn-h-teks{position:absolute;left:${Y.x}px;width:${Y.w}px;bottom:max(${720-Y.y-Y.h}px,calc(${d} + 28px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${l.gading}}
${a} .pn-h-teks::before{content:"";position:absolute;left:-36px;right:-36px;top:-16px;bottom:-12px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(13,11,30,.75),rgba(13,11,30,.42) 60%,rgba(13,11,30,0))}
${a} .pn-h-teks .sd-lb{color:${l.amber};letter-spacing:.26em}
${a} .pn-h-teks .sd-lebar{max-width:100%}
${a} .pn-h-teks .sd-nm{margin-top:4px;font-size:29px;line-height:1.06;color:${l.gading};max-width:100%}
${a} .pn-h-teks .sd-nm span{font-size:inherit}
${a} .pn-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .pn-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${l.gadingRedup}}
/* hidup: kapal mengayun pelan di ombak (satu benda); lain = ayun kuntum bawaan */
@keyframes pn-ayun-kapal{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 3px;rotate:-.6deg}}
${a} .pn-kapal-ayun{transform-origin:${B.x+B.w*.45}px ${B.y+260}px}
${a}.fu-hidup .pn-kapal-ayun{animation:pn-ayun-kapal 6.8s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){${a} .pn-l,${a} .pn-teks,${a} .pn-kaki,${a} .pn-h-latar,${a} .pn-h-dunia,${a} .pn-kapal-ayun,${a} .pn-om{animation:none!important}${a} .pn-tunggu{opacity:1}}`}const Un={foto:.46,teks:.62};function Ya(a){const t=Rn(a);return{susun:a==="umum"?"pinisi-berbingkai":"pinisi-berbingkai-hijab",sampul:n=>[R("udara",t.udara),R("ombak-jauh",t["ombak-jauh"]),R("kapal",t.kapal),R("ombak-tengah",t["ombak-tengah"]),p("div",{class:"sd-cv-t pn-teks"},n.label,n.nama(!1,22),n.tgl),R("ombak-depan",t["ombak-depan"]),R("depan",t.depan),p("div",{class:"pn-kaki"},n.kepada,n.tombol),Xa()],bagian:Pn,css:n=>`${Ua(n)}${Tn(n)}`,sesudah:(n,i)=>{!i.gerak||Ga()==="hemat"||(Ka(n,i,"[data-pn-foto]","[data-pn-teks]","pn-tunggu",Un),Ta(n,i))},durasiBuka:2600,porsiSambung:.3}}const G=na("pinisi"),K=Ha,D=(a,t,n,i,e=18)=>G(t,a==="kiri"?e:0,i,n,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.4,l:6.4,d:-i*.05,k:"pn-tali",v:`--t:${i+4}px`}),Q=(a,t,n,i)=>G(t,a==="kiri"?14:0,i,n,{...a==="kanan"?{kanan:14}:{cermin:!0},masuk:a==="kiri"?"sibak-ki":"sibak-ka",o:"50% 50%",a:1,l:4.8}),Kn={ayat:[Q("kanan","camar-naik",32,26)],mempelai:[D("kiri","lentera-a",20,8)],acara:[D("kanan","lentera-b",18,20)],hitungMundur:[Q("kiri","camar-turun",28,30)],cerita:[G("bintang-a",0,30,16,{kanan:26,masuk:"mekar",o:"50% 50%"})],galeri:[],rsvp:[D("kiri","lentera-b",18,16)],amplop:[Q("kanan","camar-turun",28,34)],penutup:[D("kanan","lentera-a",22,10),G("gulung-tali",-26,0,84,{bawah:-8,masuk:"bangkit"}),G("peti-b",0,0,80,{kanan:-16,bawah:-6,masuk:"bangkit"})]},Dn=[G("pelampung",0,0,30,{kanan:-8,bawah:-12,masuk:"bangkit",o:"50% 50%"})],Cn=a=>H("pinisi",a),Va=(a,t)=>v(K,a,t),M=(a,t,n,i,e,m={})=>({isi:Cn(a),x:t,y:n,w:i,h:Va(a,i),k:e,masuk:"bawah",gaya:"filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))",...m}),f=(a,t,n,i,e={})=>M(i?"camar-naik":"camar-turun",a,t,n,4,{masuk:i?"kiri":"kanan",cermin:i,hidup:"kepak",...e}),da=(a,t,n,i={})=>M("perahu",a,t,n,1,{masuk:"kiri",hidup:"apung",gaya:"opacity:.85",...i}),U=(a,t,n,i={})=>M("bintang-a",a,t,n,2,{masuk:"tumbuh",hidup:"kelip",gaya:"filter:drop-shadow(0 0 6px rgba(255,210,120,.6))",...i}),Sa=(a,t,n,i={})=>M("ikan",a,t,n,3,{masuk:"bawah",r:-14,...i}),la=(a,t,n)=>M(a,t?16:0,-s(Va(a,n)*.45),n,3,{dari:"bawah",...t?{}:{kanan:16}}),Hn={tembus:!0,kepala:".sd-kp",bagian:{ayat:[U(0,4,14,{kanan:120}),f(0,-10,40,!1,{kanan:50})],mempelai:[U(0,8,16,{kanan:40}),f(36,30,36,!0),la("gulung-tali",!1,64)],acara:[da(0,34,46,{kanan:40}),Sa(30,-30,46)],hitungMundur:[U(150,6,14),f(0,26,42,!1,{kanan:60}),la("peti-a",!0,62)],cerita:[da(30,-24,50),f(0,0,34,!0,{kanan:30})],galeri:[U(0,10,16,{kanan:120}),f(40,24,40,!0),Sa(0,30,44,{kanan:40,cermin:!0})],rsvp:[da(0,-6,48,{kanan:30}),f(30,-20,34,!0)],amplop:[U(120,4,14),f(0,0,40,!1,{kanan:30}),la("pelampung",!0,40)],penutup:[f(0,-40,38,!0,{kanan:60}),f(40,-30,30,!1)]}},Ba=420,Mn={id:"gelap-pinisi",dunia:"pinisi",warna:{latar:l.malam,kartu:"#221D44",kartu2:"#1A1638",emas:l.emas,aksen:l.amber,tinta:l.gading,tintaLembut:l.gadingRedup,gelap:l.hitam},tanda:{g:"bintang-a",w:18,h:19},tepi:Kn,cadangan:[[Q("kiri","camar-naik",28,20)],[D("kanan","lentera-b",16,14)]],kakiGaleri:Dn,berat:{g:"ombak-tengah",w:Ba,h:v(K,"ombak-tengah",Ba),kiri:-60},bingkai:{g:"bingkai-b",ukuran:K["bingkai-b"],lubang:q["bingkai-b"],w:220},penutup:{g:"bingkai-a",ukuran:K["bingkai-a"],lubang:q["bingkai-a"],w:170,tinggi:s(v(K,"bingkai-a",170)+6),atas:0},latarCss:["bintang-a","ombak-tengah","bingkai-b","bingkai-a"],panggung:Hn},Qa=Oa(Mn),ha="gelap-ringin",Za="gelap-ringin-hijab",$a={id:ha,nama:"Ringin Kembar",rak:"gelap-emas",keluarga:"gelap-emas",deskripsi:"Dua beringin tua di taman malam merah anggur, lentera kuningan bergantung di dahannya; foto kalian di dalam lentera.",palet:{kertas:"#2A0910",kertas2:"#3A0E18",tinta:"#EFE6D2",aksen:"#C9A24A",aksen2:"#E3B65A"},huruf:"pinyon-cormorant",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"taman",pembuka:"angkat",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang",paket:"eksklusif"},On={...$a,id:Za},xa="gelap-pinisi",qa="gelap-pinisi-hijab",fa={id:xa,nama:"Layar Pinisi",rak:"gelap-emas",keluarga:"gelap-emas",deskripsi:"Lukisan laut malam berbingkai emas: kapal pinisi berlayar membawa kalian, lalu berlabuh di dermaga; foto di jendela buritan.",palet:{kertas:"#16132E",kertas2:"#221D44",tinta:"#EDE3CC",aksen:"#C9A24A",aksen2:"#E3B65A"},huruf:"playfair-miring",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"bintang",latar:"polos",tombol:"pil",adegan:"senja",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"tangga",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang",paket:"eksklusif"},Fn={...fa,id:qa},ea=(a,t)=>nn(a,t),Wn=ea($a,Wa.pasang(Ma("umum"))),Jn=ea(On,Wa.pasang(Ma("hijab"))),Xn=ea(fa,Qa.pasang(Ya("umum"))),Yn=ea(Fn,Qa.pasang(Ya("hijab"))),Vn=[{nama:$a.nama,namaVarian:{judul:"Busana",butir:"Busana"},warna:[{id:"umum",nama:"Gaun & jas",cuplikan:"#EFE6D2",modul:Wn},{id:"hijab",nama:"Hijab & peci",cuplikan:"#C9A24A",modul:Jn}]},{nama:fa.nama,namaVarian:{judul:"Busana",butir:"Busana"},warna:[{id:"umum",nama:"Kebaya & jas",cuplikan:"#EDE3CC",modul:Xn},{id:"hijab",nama:"Hijab & songkok",cuplikan:"#C9A24A",modul:Yn}]}],La=Vn.map(tn),dt=[...La.map(a=>a[0]),...La.flatMap(a=>a.slice(1))],lt=[ha,xa],gt=[ha,xa,Za,qa];export{lt as ID_GELAP_ILUSTRASI,gt as ID_GELAP_SEMUA,xa as ID_PINISI,qa as ID_PINISI_HIJAB,ha as ID_RINGIN,Za as ID_RINGIN_HIJAB,Vn as KELOMPOK_BUSANA_GELAP,dt as MODUL_GELAP,fa as RESEP_PINISI,$a as RESEP_RINGIN};
