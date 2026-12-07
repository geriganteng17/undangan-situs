import{b as ea}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as ra,P as oa}from"./warna-B27sBZ23.js";import{S as O,a as sa}from"./kamera-satu-CS1ZLLOW.js";import{b as pa,p as da,c as ga,g as X}from"./hidup-lQ5FarBG.js";import{l as na,R as g,p as la,t as T}from"./bersama-CxwtnWtH.js";import{a as ua,c as ma}from"./panggung-gulir-sh7epuNo.js";import{d as ba,t as ka,p as ca}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const v={"awan-a":[150,30],"awan-b":[124,22],"awan-c":[92,26],"b-bingkai":[220,304],"b-jendela":[180,220],"b-pemisah":[420,84],"capung-a":[32,24],"capung-b":[32,24],"capung-c":[32,24],carano:[46,54],"h-latar":[520,820],"h-pelaminan":[204,300],"h-rumah":[500,450],jamba:[64,48],"jumbai-a":[14,36],"jumbai-b":[14,36],"jumbai-c":[14,36],juntai:[40,230],"kerbau-a":[78,46],"kerbau-b":[78,46],"kerbau-c":[78,40],kincir:[84,92],langik:[380,64],"layang-a":[50,120],"layang-b":[64,104],"layang-c":[30,70],"marawa-a":[46,330],"marawa-b":[44,290],"marawa-c":[40,230],motif:[48,48],"padi-a":[100,116],"padi-b":[84,100],"padi-c":[62,74],"pita-dekat":[886,214],"pita-jauh":[802,110],"pohon-a":[46,176],"pohon-b":[72,196],"pohon-c":[96,108],"rangkiang-a":[76,129],"rangkiang-b":[108,160],"rangkiang-c":[56,83],"rangkiang-d":[84,133],sudut:[60,60],tabir:[78,720],tanda:[20,20],tirai:[34,900],"walet-a":[36,20],"walet-b":[36,20],"walet-c":[36,20]},M={"h-pelaminan":{x:36,y:76,w:132,h:188,poli:[[0,35.1],[1.7,26],[6.7,17.6],[14.6,10.3],[25,4.7],[37.1,1.2],[50,0],[62.9,1.2],[75,4.7],[85.4,10.3],[93.3,17.6],[98.3,26],[100,35.1],[100,100],[0,100]]},"b-bingkai":{x:40,y:82,w:140,h:192,poli:[[0,36.5],[1.7,27],[6.7,18.2],[14.6,10.7],[25,4.9],[37.1,1.2],[50,0],[62.9,1.2],[75,4.9],[85.4,10.7],[93.3,18.2],[98.3,27],[100,36.5],[100,100],[0,100]]},"b-jendela":{x:42,y:40,w:96,h:150,poli:[[0,32],[1.7,23.7],[6.7,16],[14.6,9.4],[25,4.3],[37.1,1.1],[50,0],[62.9,1.1],[75,4.3],[85.4,9.4],[93.3,16],[98.3,23.7],[100,32],[100,100],[0,100]]}},ha="/Program%20Files/Git/",F=a=>`tema/aset/rangkiang/unik/${a}.svg`,z=a=>`url("${ha}${F(a)}")`,c=a=>pa(F(a)),P=(a,t)=>g(t*v[a][1]/v[a][0]);function $a(a){return Object.entries(v).map(([t,[n,i]])=>`${a} .${c(t)}{background-image:${z(t)};aspect-ratio:${n}/${i}}`).join(`
`)}const o=(a,t,n,i,e={})=>({g:F(a),x:t,y:n,w:i,masuk:"bangkit",a:0,...e}),xa=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",fa=a=>P(xa(a),a.w),p={gelap:"#3A1218",marun:"#8E2B2C",emas:"#D9A23F",emasTerang:"#EBC274",krem:"#F4E6C8",kremRedup:"#E2CFA8",hitam:"#22090D"},wa=380,Y={tunda:.34,lama:2.86,lengkung:"cubic-bezier(.3,.1,.62,.95)"},N=[{nama:"udara",laju:1.05},{nama:"jauh",laju:1.1},{nama:"rangkiang",laju:1.2},{nama:"dekat",laju:1.32},{nama:"depan",laju:1.5}],j=a=>Math.round(wa*a),R={latar:.2,rumah:1,dunia:1.2},G=(a,t,n,i,e,s={})=>o(a,t,n,i,{masuk:"mendarat",o:"50% 0%",a:1.6,l:5.8,k:"rs-tali",v:`--t:${e}px`,...s}),ya={udara:[o("awan-a",-14,298,150,{masuk:"sibak-ki"}),o("awan-b",220,284,124,{masuk:"sibak-ka"}),o("awan-c",118,322,92,{masuk:"sibak-ki"}),o("layang-a",262,224,40,{masuk:"mekar",o:"50% 0%",a:3,l:4.8}),o("layang-b",66,230,46,{masuk:"mekar",o:"50% 0%",a:2.6,l:5.6,d:-1.4}),o("layang-c",196,238,20,{masuk:"mekar",o:"50% 0%",a:3,l:4.2,d:-2}),o("walet-a",140,256,30,{masuk:"sibak-ka",o:"50% 50%",a:1.2,l:4.4}),o("walet-b",300,342,26,{masuk:"sibak-ka",o:"50% 50%",a:1.2,l:5,d:-1}),o("walet-c",34,336,28,{masuk:"sibak-ki",o:"50% 50%",a:1.2,l:4.8,d:-2,cermin:!0})],jauh:[],rangkiang:[o("pohon-b",248,340,52,{o:"50% 100%",a:.5,l:7.6}),o("pohon-a",164,356,40,{o:"50% 100%",a:.6,l:7}),o("rangkiang-d",14,382,84),o("rangkiang-a",96,388,70),o("rangkiang-b",186,368,100),o("rangkiang-c",284,440,50)],dekat:[o("kerbau-a",190,552,70,{masuk:"sibak-ki"}),o("kerbau-b",96,528,44,{masuk:"sibak-ki",cermin:!0})],depan:[o("marawa-a",30,282,40,{masuk:"tumbuh",o:"30% 100%",a:.8,l:6.4}),o("marawa-b",294,296,38,{masuk:"tumbuh",o:"30% 100%",a:.8,l:7,d:-2}),o("padi-a",-10,600,100,{o:"50% 100%",a:1,l:5.4}),o("padi-b",276,612,84,{o:"50% 100%",a:1,l:6,d:-1.8,cermin:!0}),o("capung-a",118,468,24,{masuk:"mekar",o:"50% 50%",a:3,l:3.2}),o("capung-b",228,452,22,{masuk:"mekar",o:"50% 50%",a:3,l:3.6,d:-1})]},U={ki:[o("tabir",-4,0,78,{masuk:"sibak-ki"})],ka:[o("tabir",286,0,78,{masuk:"sibak-ka",cermin:!0})],at:[o("langik",-10,-6,380,{masuk:"mendarat"}),G("jumbai-a",66,44,12,6),G("jumbai-b",122,44,12,6,{d:-1.2}),G("jumbai-c",174,46,12,4,{d:-2}),G("jumbai-b",226,44,12,6,{d:-.6}),G("jumbai-a",282,44,12,6,{d:-1.8})]},C=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+fa(a)}),Q={ki:[-Math.ceil(Math.max(...U.ki.map(a=>C(a).x1))+O),0],ka:[Math.ceil(360-Math.min(...U.ka.map(a=>C(a).x0))+O),0],at:[0,-Math.ceil(Math.max(...U.at.map(a=>C(a).y1+(a.k==="rs-tali",0)))+O)]},ta=["jauh","dekat"].map((a,t)=>{const n=j(N.find(l=>l.nama===a).laju),i=`pita-${a}`,[e,s]=v[i];return{n:a,berkas:i,y:[396,506][t],geser:n,sampul:n+12,lebar:e,h:s}}),H={x:50,w:260,y:84},V={w:236},S={judul:[0,-256],kaki:[0,200]},ja={lis:8,sudut:52},Z={udara:320,rangkiang:120,depan:420,kain:0};function q(a){const t=ya[a.nama],n=X(`rs-l rs-l-${a.nama}`,t,a.nama==="rangkiang"),i=ta.find(e=>e.n===a.nama);return i&&n.prepend(d("i",{class:`rs-pita rs-pita-s-${i.n} ${c(i.berkas)}`,"aria-hidden":"true"})),n.setAttribute("data-lapis",a.nama),Z[a.nama]&&n.setAttribute("data-fu-tunda",String(Z[a.nama])),n}function Aa(){return d("div",{class:"rs-l rs-l-kain","data-lapis":"kain","aria-hidden":"true"},...["ki","ka","at"].map(a=>X(`rs-kain rs-kain-${a}`,U[a],!0)))}function ia(){return d("div",{class:"rs-pigura","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>d("i",{class:`rs-sudut rs-sudut-${a} ${c("sudut")}`})))}const va={x:-100,y:-50,w:520},za={x:-70,y:16,w:500},B={x:78,y:210,w:204},E=na(M["h-pelaminan"],v["h-pelaminan"][0],B.x,B.y,B.w),L={x:g(E.x-1.5),y:g(E.y-1.5),w:g(E.w+3),h:g(E.h+3)},_={x:46,w:268,y:562,h:124},Ra=[o("juntai",34,226,36,{masuk:"mendarat",o:"50% 0%",a:.8,l:7}),o("juntai",290,226,36,{masuk:"mendarat",o:"50% 0%",a:.8,l:7.6,d:-2.4,cermin:!0}),o("carano",34,456,44),o("jamba",280,466,60),o("capung-c",300,404,22,{masuk:"mekar",o:"50% 50%",a:3,l:3.4})];function Na(a){a.classList.add("rs-hero");const t=a.querySelector(":scope > .sd-hero-foto"),n=!!t&&!t.querySelector(".tu-foto-kosong"),i=d("div",{class:"rs-h-teks","data-rs-teks":""});for(const l of[...a.children])if(!(l===t||l.classList.contains("sd-lk")||l.classList.contains("sd-ptk"))){if(!t&&l.querySelector(":scope > .sd-mk")){l.remove();continue}i.append(l)}const e=t&&n?d("div",{class:"rs-foto","data-rs-foto":""},t):d("div",{class:"rs-foto rs-foto--kosong","aria-hidden":"true"},d("i",{class:`rs-foto-hias ${c("carano")}`}));t&&!n&&t.remove();const s=d("div",{class:"rs-panggung gu-lewati"},d("i",{class:`rs-h-latar ${c("h-latar")}`,"aria-hidden":"true"}),d("i",{class:`rs-h-rumah ${c("h-rumah")}`,"aria-hidden":"true"}),d("i",{class:`rs-pita rs-pita-h-jauh ${c("pita-jauh")}`,"aria-hidden":"true"}),d("div",{class:"rs-h-dunia","data-rs-dunia":""},d("div",{class:"rs-lubang"},e),d("i",{class:`rs-pelaminan ${c("h-pelaminan")}`,"aria-hidden":"true"}),X("rs-h-benda",Ra,!0)),d("i",{class:`rs-pita rs-pita-h-dekat ${c("pita-dekat")}`,"aria-hidden":"true"}),i,ia());a.prepend(d("div",{class:"rs-klip"},s),d("i",{class:"rs-ruang","aria-hidden":"true"}))}function Ga(a,t,n){a==="sampul"&&Na(t)}function Ia(a){const t=`${a}.sd-m1`,n=sa(Y),i=oa,e="text-shadow:0 1px 2px rgba(34,9,13,.95),0 0 14px rgba(34,9,13,.85)",s=ja,l=`left:0;right:0;top:max(0px,${i});bottom:max(0px,${i})`,b=r=>`left:${r.x}px;top:${r.y}px;width:${r.w}px`,u={udara:2,jauh:3,rangkiang:4,dekat:5,depan:8,kain:9},k=r=>j(N.find(m=>m.nama===r).laju);return`
${$a(a)}
${a}{background:${p.gelap}}
${a} .sd-isi{background:${p.gelap}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (latar + rumah = milik halaman pertama) */
${a} .fu-cv{background:transparent!important}
${a} .rs-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none;will-change:transform}
${[...N.map(r=>r.nama),"kain"].map(r=>`${a} .rs-l-${r}{z-index:${u[r]}}`).join("")}
${a} .rs-kain{position:absolute;left:0;top:0;width:100%;height:100%;will-change:transform}
${a} .rs-kain-at{z-index:2}
${a} .rs-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,8px);margin-left:-.5px;background:${p.emas}}
${a} .rs-teks{position:absolute;left:${H.x}px;width:${H.w}px;top:max(${H.y}px,calc(${i} + 64px));z-index:7;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.gelap};transform-origin:50% 0}
${a} .rs-teks .sd-lb{color:${p.marun};letter-spacing:.3em}
${a} .rs-teks .sd-nm{margin-top:8px;font-size:34px;line-height:1.06;color:${p.gelap};max-width:100%}
${a} .rs-teks .sd-nm span{font-size:inherit}
${a} .rs-teks .sd-cv-tgl{margin-top:10px;color:${p.marun}}
${a} .rs-teks::after{content:"";display:block;width:120px;height:9px;margin-top:12px;background:linear-gradient(${p.marun},${p.marun}) 0 50%/44px 1px no-repeat,linear-gradient(${p.marun},${p.marun}) 100% 50%/44px 1px no-repeat,${z("tanda")} 50% 50%/10px 10px no-repeat}
${a} .rs-kaki{position:absolute;left:50%;bottom:max(30px,calc(${i} + 26px));width:${V.w}px;margin-left:-${V.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.krem};${e}}
${a} .rs-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-8px;bottom:-14px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(34,9,13,.86),rgba(34,9,13,.56) 60%,rgba(34,9,13,0))}
${a} .rs-kaki .sd-lb{color:${p.emasTerang}}
${a} .rs-kaki .sd-btn{margin-top:8px;background:${p.emas};border-color:${p.emas};color:${p.hitam};text-shadow:none;box-shadow:0 0 0 3px rgba(217,162,63,.25),0 6px 18px rgba(0,0,0,.45)}
/* pigura lis songket, diam (milik kamera) */
${a} .rs-pigura{position:absolute;${l};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${s.lis}px ${p.gelap},inset 0 0 0 ${s.lis+1.5}px ${p.emas},inset 0 0 0 ${s.lis+3}px ${p.marun}}
${a} .rs-sudut{position:absolute;display:block;width:${s.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .rs-sudut-ki-at{left:0;top:0}
${a} .rs-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .rs-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .rs-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera berjalan ke kanan (lapis bergeser ke kiri berparalaks) + kain tersibak; transform saja */
${N.map(r=>`@keyframes rs-k-${r.nama}{to{transform:translate3d(-${k(r.nama)}px,0,0)}}
${t} .rs-l-${r.nama}{animation:rs-k-${r.nama} ${n}}`).join(`
`)}
${["ki","ka","at"].map(r=>`@keyframes rs-k-kain-${r}{to{transform:translate3d(${Q[r][0]}px,${Q[r][1]}px,0)}}
${t} .rs-kain-${r}{animation:rs-k-kain-${r} ${n}}`).join(`
`)}
@keyframes rs-k-teks{to{transform:translate3d(${S.judul[0]}px,${S.judul[1]}px,0)}}
@keyframes rs-k-kaki{to{transform:translate3d(${S.kaki[0]}px,${S.kaki[1]}px,0)}}
${t} .rs-teks{animation:rs-k-teks ${n}}
${t} .rs-kaki{animation:rs-k-kaki ${n}}
${t} .rs-teks,${t} .rs-kaki{pointer-events:none}
@keyframes rs-datang-latar{from{transform:translate3d(${j(R.latar)}px,0,0)}}
@keyframes rs-datang-rumah{from{transform:translate3d(${j(R.rumah)}px,0,0)}}
@keyframes rs-datang-dunia{from{transform:translate3d(${j(R.dunia)}px,0,0)}}
${t} .rs-h-latar{animation:rs-datang-latar ${n}}
${t} .rs-h-rumah{animation:rs-datang-rumah ${n}}
${t} .rs-h-dunia{animation:rs-datang-dunia ${n}}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-latar{transform:translate3d(${j(R.latar)}px,0,0)}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-rumah{transform:translate3d(${j(R.rumah)}px,0,0)}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-dunia{transform:translate3d(${j(R.dunia)}px,0,0)}
${a}:has(.tu-sampul):not(.sd-m1) .rs-h-teks{visibility:hidden}
/* pita sawah: potongan sampul (di lapisnya) + lanjutan di halaman pertama = satu berkas, bergerak bersama */
${a} .rs-pita{position:absolute;display:block;pointer-events:none;background-repeat:no-repeat}
${ta.map(r=>`${a} .rs-pita-s-${r.n}{left:-12px;top:${r.y}px;width:${r.sampul}px;height:${r.h}px;background-size:${r.lebar}px ${r.h}px;background-position:0 0;aspect-ratio:auto}
${a} .rs-pita-h-${r.n}{left:0;top:${r.y}px;width:372px;height:${r.h}px;background-size:${r.lebar}px ${r.h}px;background-position:-${r.sampul}px 0;aspect-ratio:auto;will-change:transform}
@keyframes rs-datang-${r.n}{from{transform:translate3d(${r.geser}px,0,0)}}
${t} .rs-pita-h-${r.n}{animation:rs-datang-${r.n} ${n}}
${a}:has(.tu-sampul):not(.sd-m1) .rs-pita-h-${r.n}{transform:translate3d(${r.geser}px,0,0)}`).join(`
`)}
/* ---------- halaman pertama */
${a} .rs-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${p.gelap}}
${a} .rs-hero>.rs-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .rs-hero>.rs-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .rs-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .rs-h-latar{position:absolute;display:block;${b(va)};background-size:100% 100%;z-index:0}
${a} .rs-h-rumah{position:absolute;display:block;${b(za)};background-size:100% 100%;z-index:1}
${a} .rs-pita-h-jauh{z-index:2}
${a} .rs-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:3}
${a} .rs-pita-h-dekat{z-index:4}
${a} .rs-h-latar,${a} .rs-h-rumah,${a} .rs-h-dunia{will-change:transform}
${a} .rs-pelaminan{position:absolute;display:block;${b(B)};background-size:100% 100%;z-index:2}
${a} .rs-h-dunia>.rs-h-benda{z-index:3}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH bingkai pelaminan; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .rs-lubang{position:absolute;left:${L.x}px;top:${L.y}px;width:${L.w}px;height:${L.h}px;z-index:1;overflow:hidden;isolation:isolate;clip-path:${T(M["h-pelaminan"])};background:${p.marun}}
${a} .rs-foto{position:absolute;inset:0;overflow:hidden}
${a} .rs-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${p.marun};opacity:1!important;transform:none!important;transition:none!important}
${a} .rs-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .rs-foto .sd-fr>img,${a} .rs-foto .sd-fr>svg{object-position:50% 24%}
${a} .rs-foto-hias{position:absolute;left:24%;top:36%;width:52%;display:block;background-size:100% 100%}
${a} .rs-tunggu{opacity:0}
${a} .rs-h-teks{position:absolute;left:${_.x}px;width:${_.w}px;bottom:max(${720-_.y-_.h}px,calc(${i} + 28px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${p.krem};${e}}
${a} .rs-h-teks::before{content:"";position:absolute;left:-34px;right:-34px;top:-16px;bottom:-12px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(34,9,13,.86),rgba(34,9,13,.56) 62%,rgba(34,9,13,0))}
${a} .rs-h-teks .sd-lb{color:${p.emasTerang};letter-spacing:.26em}
${a} .rs-h-teks .sd-lebar{max-width:100%}
${a} .rs-h-teks .sd-nm{margin-top:4px;font-size:28px;line-height:1.08;color:${p.krem};max-width:100%}
${a} .rs-h-teks .sd-nm span{font-size:inherit}
${a} .rs-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .rs-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${p.kremRedup}}
@media (prefers-reduced-motion:reduce){${a} .rs-l,${a} .rs-kain,${a} .rs-teks,${a} .rs-kaki,${a} .rs-h-latar,${a} .rs-h-rumah,${a} .rs-h-dunia,${a} .rs-pita{animation:none!important}${a} .rs-tunggu{opacity:1}}`}const Ka={foto:.5,teks:.84};function Sa(){return{susun:"rangkiang-tabir-tersibak",sampul:a=>[...N.slice(0,3).map(q),d("div",{class:"sd-cv-t rs-teks"},a.label,a.nama(!1,22),a.tgl),...N.slice(3).map(q),Aa(),d("div",{class:"rs-kaki"},a.kepada,a.tombol),ia()],bagian:Ga,css:a=>`${ga(a)}${Ia(a)}`,sesudah:(a,t)=>{!t.gerak||ra()==="hemat"||(la(a,t,"[data-rs-foto-tahan]","[data-rs-teks]","rs-tunggu",Ka),da(a,t))},durasiBuka:Math.round((Y.tunda+Y.lama)*1e3),porsiSambung:.3}}const W={atas:92,bawah:40},Ea="dahan-galeri";function La(a){const t=(n,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[n]??a.cadangan[0]}]});return{ayat:t("ayat","tengah"),mempelai:t("mempelai","tengah","bingkai"),acara:t("acara","kiri"),hitungMundur:t("hitungMundur","tengah"),cerita:t("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:t("rsvp","tengah"),amplop:t("amplop","tengah"),penutup:t("penutup","tengah")}}function _a(a,t){const n=`${t} .tu-isi>.bd-s`,i=a.warna,e=z,s=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,l=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(217,162,63,.55),0 18px 30px -18px #000`,b=a.bingkai,u=b.w/b.ukuran[0],k=g(b.ukuran[1]*u),r={x:g(b.lubang.x*u),y:g(b.lubang.y*u),w:g(b.lubang.w*u),h:g(b.lubang.h*u)},m=a.penutup,h=na(m.lubang,m.ukuran[0],(360-m.w)/2,m.atas,m.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${t} .sd-isi{background:${i.latar}${a.motif?` ${z(a.motif)} 0 0/48px 48px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${t}){background:${i.latar}}
${n}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(217,162,63,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${W.atas}px;padding-bottom:${W.bawah}px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
${n}::before{display:none}
/* d214 p2: panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi (benda bawah/tengah naik ke kepala). */
${n}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${n} .sd-lk-pita{display:none!important}
${n} .sd-lb{color:${i.aksen}}
${n} .sd-h2,${n} .sd-nm,${n} .sd-org-n{color:${i.tinta}}
${n} .sd-bd,${n} .sd-it{color:${i.tintaLembut}}
${n} .sd-kp>svg{display:none}
${n} .sd-kp::before{${s};margin-bottom:14px}
${t} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${n} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.gelap};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(217,162,63,.18),0 8px 16px -8px #000}
${n} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(217,162,63,.5)}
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
${n} [data-badan-foto=bingkai]{position:relative;display:block;width:${b.w}px;height:${k}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${n} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(b.g)} 0 0/100% 100% no-repeat}
${n} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${g(r.x-1.5)}px;top:${g(r.y-1.5)}px;width:${g(r.w+3)}px;height:${g(r.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${T(b.lubang)};z-index:0}
${n} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${n} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${n} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${n}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${l};text-align:left;align-items:flex-start}
${n}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${n}[data-bagian=acara] .sd-tglb{${l};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${n} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${n} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${n} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${n} .sd-hm-b span{opacity:1}
${n} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${l}}
${n} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${n} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${n}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${n}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(217,162,63,.2))}
${n}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${n}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle,#FFF2C8 0,${i.aksen} 45%,rgba(235,194,116,0) 72%)}
${n}[data-bagian=cerita] .sd-bbk::after,${n}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${t} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${t} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${t} .gm-berat::before,${t} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${t} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${t} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${n}[data-bagian=galeri]{padding-top:${W.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${n}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${n} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(217,162,63,.4),0 16px 24px -16px #000;background:${i.kartu}}
${n} .sd-g[data-badan-foto=lepas]>img,${n} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${n} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${n} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${n} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${n} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${n} .sd-g[data-badan-foto=latar]>img,${n} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${n}[data-bagian=rsvp] .sd-form{${l};padding:24px 18px 22px;margin-top:20px;text-align:left}
${n}[data-bagian=rsvp] .sd-in{background:rgba(0,0,0,.22);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(217,162,63,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.gelap}}
${n}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${n}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${n}[data-bagian=amplop] .sd-rek{${l};padding:24px 18px 20px}
${n}[data-bagian=amplop] .sd-rek::before,${n}[data-bagian=amplop] .sd-rek::after{display:none}
${n}[data-bagian=amplop] .sd-kado{${l};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${n}[data-bagian=penutup]{padding-bottom:${m.tinggi+24}px}
${n}[data-bagian=penutup]::before,${n}[data-bagian=penutup]::after{display:none!important}
${n}[data-bagian=penutup] .sd-mk{display:none}
${n}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${t} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${m.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${t} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${m.tinggi}px;margin-left:-180px}
${t} .gm-pn-g{position:absolute;display:block;left:${(360-m.w)/2}px;top:${m.atas}px;width:${m.w}px;background-size:100% 100%;background-repeat:no-repeat}
${t} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${m.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${t} .gm-pn-isi{position:absolute;left:${g(h.x-1.5)}px;top:${g(h.y-1.5)}px;width:${g(h.w+3)}px;height:${g(h.h+3)}px;clip-path:${T(m.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${n} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${g(m.tinggi-h.y-h.h-1.5)}px;width:${g(h.w+3)}px;height:${g(h.h+3)}px;max-width:none;margin:0 0 0 ${g(h.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${T(m.lubang)};background:${i.kartu}}
${n} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${t} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${n} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${n} .sd-dan{font-size:max(15px,.55em)!important}
${n}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${t} .tu-isi .tu-ics,${t} .tu-isi .tu-video-luar{font-size:14px}
${n} .sd-ig,${n} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${t} .bd-l .fu-kg{animation:none!important}}`}function Ta(a){const t={id:a.id,bagian:La(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>_a(a,e)+(a.panggung?`
${ma(e,a.panggung)}`:"")},n=a.latarCss.map(e=>F(e));return{badan:t,latar:n,pasang:e=>{const s=ba(e,t),l={rata:"tengah",lapis:[{d:"tengah",isi:n.map(u=>({g:u,x:0,y:0,w:0}))}]},b={...t,bagian:{},cadangan:[l,...Object.values(t.bagian).filter(u=>!!u),...t.cadangan]};return{...s,bagian:(u,k,r)=>{s.bagian?.(u,k,r),Ua(a,u,k)},sesudah:(u,k)=>{ka(t,u),k.gerak&&ca(b,k),e.sesudah?.(u,k),a.panggung&&ua(u,a.panggung,k)}}}}}function Ua(a,t,n,i){if(t==="galeri"&&n.prepend(d("i",{class:"gm-berat","data-gm-berat":Ea,"aria-hidden":"true"})),t==="penutup"){const e=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),s=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${c(a.penutup.g)}`})));n.prepend(e,s)}}const A=(a,t,n,i=22)=>o(t,a==="kiri"?i:0,n,14,{...a==="kanan"?{kanan:i}:{},masuk:"mendarat",o:"50% 0%",a:1.8,l:5.4,k:"rs-tali",v:`--t:${n+4}px`}),J=(a,t,n)=>o(t,a==="kiri"?20:0,n,24,{...a==="kanan"?{kanan:20}:{},masuk:"mekar",o:"50% 50%",a:3,l:3.4}),Ba={ayat:[A("kanan","jumbai-b",14)],mempelai:[A("kiri","jumbai-a",8)],acara:[A("kiri","jumbai-c",10)],hitungMundur:[J("kanan","capung-a",30)],cerita:[A("kanan","jumbai-b",18)],galeri:[],rsvp:[A("kiri","jumbai-a",12)],amplop:[J("kanan","capung-c",34)],penutup:[A("kanan","jumbai-c",10),o("padi-c",10,0,48,{bawah:-6,masuk:"bangkit",a:1,l:6}),o("carano",0,0,34,{kanan:18,bawah:-4,masuk:"bangkit"})]},Ma=[o("padi-b",0,0,44,{kanan:-6,bawah:-12,masuk:"bangkit",a:1,l:6})],D=(a,t)=>P(a,t),I=(a,t,n,i,e,s={})=>({isi:z(a),x:t,y:n,w:i,h:D(a,i),k:e,masuk:"bawah",...s}),K=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},$=(a,t,n,i,e={})=>{const s=K(t);return I(a,s.x,n,i,1,{...s.kanan!==void 0?{kanan:s.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.72",...e})},x=(a,t,n,i)=>{const e=K(t);return I(a,e.x,n,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},y=(a,t,n,i)=>{const e=K(t),s=a.startsWith("capung");return I(a,e.x,0,i,s?4:2,{dari:"tengah",p:n,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:s?"tumbuh":"jatuh",hidup:s?"kepak":"ayun"})},f=(a,t,n)=>{const i=K(t);return I(a,i.x,-g(D(a,n)*.45),n,3,{dari:"bawah",...i.kanan!==void 0?{kanan:i.kanan}:{},masuk:"tumbuh"})},w=(a,t,n,i)=>{const e=K(t),s=e.kanan===void 0;return I(a,e.x,n,i,4,{...s?{}:{kanan:e.kanan},masuk:s?"kiri":"kanan",cermin:a.startsWith("walet")&&s,hidup:"kepak"})},Pa={tembus:!0,kepala:".sd-kp",dunia:[{isi:z("tirai"),x:-6,y:-40,w:34,h:D("tirai",34),jarak:-110},{isi:z("tirai"),x:0,kanan:-6,y:-40,w:34,h:D("tirai",34),jarak:-110,gaya:"scale:-1 1"}],bagian:{ayat:[$("rangkiang-c",{x:30},-10,46),x("jumbai-b",{kanan:54},-2,14),f("padi-c",{x:30},44),w("capung-b",{kanan:96},52,22)],mempelai:[y("jumbai-a",{x:22},30,12),y("capung-c",{kanan:30},52,22),y("jumbai-c",{kanan:36},78,12),$("pohon-a",{kanan:30},-40,34),x("juntai",{x:36},8,26),f("jamba",{kanan:34},50),w("walet-a",{x:58},46,30)],acara:[y("jumbai-b",{kanan:30},44,12),y("capung-a",{kanan:30},74,22),$("rangkiang-a",{kanan:30},50,52),x("jumbai-c",{kanan:34},8,14),f("padi-b",{x:30},52),w("capung-b",{kanan:70},60,22)],hitungMundur:[$("kincir",{x:30},-24,54,{dari:"bawah"}),x("jumbai-a",{kanan:44},-2,14),f("carano",{kanan:34},36),w("walet-b",{x:82},34,30)],cerita:[y("jumbai-c",{kanan:30},50,12),$("rangkiang-d",{x:30},-20,28),x("juntai",{kanan:40},4,24),f("kerbau-c",{kanan:32},64),w("capung-c",{x:84},56,22)],galeri:[$("marawa-c",{x:30},-60,30,{dari:"bawah"}),x("jumbai-b",{kanan:120},10,14),f("padi-a",{kanan:30},72),w("layang-c",{x:40},24,24)],rsvp:[y("jumbai-a",{kanan:24},40,12),y("capung-c",{x:24},70,22),$("pohon-c",{kanan:30},-16,64),x("jumbai-c",{x:50},-4,14),f("jamba",{x:34},50),w("capung-a",{kanan:80},50,22)],amplop:[$("rangkiang-c",{x:30},-16,48),x("juntai",{kanan:40},6,22),f("carano",{x:34},36),w("walet-b",{kanan:70},40,30)],penutup:[$("pohon-a",{x:30},-40,34),x("jumbai-b",{kanan:50},-4,14),f("padi-b",{x:56},46),w("walet-a",{kanan:90},40,30)]}},aa=420,Da={id:"adat-rangkiang-senja",warna:{latar:p.gelap,kartu:"#4A1A20",kartu2:"#2E0D12",emas:p.emas,aksen:p.emasTerang,tinta:p.krem,tintaLembut:p.kremRedup,gelap:p.hitam},tanda:{g:"tanda",w:18,h:18},tepi:Ba,cadangan:[[J("kiri","capung-b",20)],[A("kanan","jumbai-a",14)]],kakiGaleri:Ma,berat:{g:"b-pemisah",w:aa,h:P("b-pemisah",aa),kiri:-30},bingkai:{g:"b-bingkai",ukuran:v["b-bingkai"],lubang:M["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:v["b-jendela"],lubang:M["b-jendela"],w:170,tinggi:g(P("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","tirai"],motif:"motif",panggung:Pa},Fa=Ta(Da),Oa="adat-rangkiang-senja",Ca={id:Oa,nama:"Rangkiang Senja",rak:"adat",keluarga:"adat",deskripsi:"Guas berpola songket marun-emas: senja di halaman rumah gadang, deret rangkiang, layang-layang dan marawa. Diketuk, tabir tersibak dan kita berjalan sampai ke pelaminan bergonjong tempat foto kalian dipajang.",palet:{kertas:"#3A1218",kertas2:"#4A1A20",tinta:"#F4E6C8",aksen:"#D9A23F",aksen2:"#B8665D"},huruf:"cormorant-kapital",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"kotak",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},en=[ea(Ca,Fa.pasang(Sa()))];export{Oa as ID_RANGKIANG,en as MODUL_RANGKIANG,Ca as RESEP_RANGKIANG};
