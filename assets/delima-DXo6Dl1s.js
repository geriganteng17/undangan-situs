import{b as oa}from"./mesin-C1Ly7-Ff.js";import{e as d}from"./index-OlkI3yIe.js";import{m as ra,P as sa}from"./warna-B27sBZ23.js";import{K as da,g as pa,a as la}from"./kamera-satu-CS1ZLLOW.js";import{b as ka,p as ga,c as ua,g as W}from"./hidup-lQ5FarBG.js";import{l as ta,R as p,p as ma,t as G}from"./bersama-CxwtnWtH.js";import{a as ba,c as ca}from"./panggung-gulir-sh7epuNo.js";import{d as xa,t as $a,p as ha}from"./badan-DfWZNe2E.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const L={"b-bingkai":[220,300],"b-jendela":[176,214],"b-pemisah":[420,96],"balok-ka":[251,56],"balok-ki":[251,56],ceruk:[70,110],"dahan-a":[60,190],"dahan-b":[50,130],"dahan-c":[44,96],"delima-1":[44,70],"delima-2":[58,66],"delima-3":[64,80],"delima-4":[50,76],"delima-5":[50,70],"delima-6":[40,104],"delima-7":[36,62],"delima-8":[40,98],"delima-9":[70,72],"depan-a":[150,190],"depan-b":[130,170],"h-bingkai":[190,256],"h-kanopi":[480,270],"h-lantai":[360,230],"h-latar":[500,900],kelopak:[48,40],"kendi-a":[44,50],"kendi-b":[40,56],"kendi-c":[40,64],"kupu-a":[24,20],"kupu-b":[24,20],"kupu-c":[24,20],motif:[48,48],pancur:[84,96],"pergola-ka":[228,540],"pergola-ki":[228,540],"pohon-a":[96,150],"pohon-b":[132,120],"pohon-c":[84,150],"semak-a":[80,110],"semak-b":[96,76],sudut:[62,62],tanda:[20,22],"tekukur-a":[50,30],"tekukur-b":[46,34],"tekukur-c":[50,30],tiang:[34,900]},N={"h-bingkai":{x:30,y:40,w:130,h:190,poli:[[0,34.2],[1.7,25.4],[6.7,17.1],[14.6,10],[25,4.6],[37.1,1.2],[50,0],[62.9,1.2],[75,4.6],[85.4,10],[93.3,17.1],[98.3,25.4],[100,34.2],[100,100],[0,100]]},"b-bingkai":{x:36,y:52,w:148,h:214,poli:[[0,34.6],[1.7,25.6],[6.7,17.3],[14.6,10.1],[25,4.6],[37.1,1.2],[50,0],[62.9,1.2],[75,4.6],[85.4,10.1],[93.3,17.3],[98.3,25.6],[100,34.6],[100,100],[0,100]]},"b-jendela":{x:30,y:44,w:116,h:140,poli:[[0,41.4],[1.7,30.7],[6.7,20.7],[14.6,12.1],[25,5.6],[37.1,1.4],[50,0],[62.9,1.4],[75,5.6],[85.4,12.1],[93.3,20.7],[98.3,30.7],[100,41.4],[100,100],[0,100]]}},fa="/Program%20Files/Git/",O=a=>`tema/aset/delima/unik/${a}.svg`,E=a=>`url("${fa}${O(a)}")`,v=a=>ka(O(a)),R=(a,n)=>p(n*L[a][1]/L[a][0]);function wa(a){return Object.entries(L).map(([n,[t,i]])=>`${a} .${v(n)}{background-image:${E(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const s=(a,n,t,i,o={})=>({g:O(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...o}),ya=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",va=a=>R(ya(a),a.w),y={plester:"#EFE4CE",plesterRedup:"#D8C6A4",kartu:"#F6EEDD",verdaccio:"#3B4733",gelap:"#262C1F",delima:"#A8323A",delimaTua:"#8A2A30",sinopia:"#8A4E33",sinopiaTerang:"#BC8059"},I={x:180,y:470},Y={tunda:da.tunda,lama:2.7,lengkung:"cubic-bezier(.36,.06,.64,.96)"},S={dunia:.55,latar:.86},U=[{nama:"udara",s:1.2,dy:-.6},{nama:"pohon",s:1.4,dy:.05},{nama:"pergola",s:1.7,dy:.08},{nama:"balok",s:1.95,dy:-.8},{nama:"delima",s:2.2,dy:-.45},{nama:"semak",s:2.5,dy:.5},{nama:"depan",s:2.9,dy:.35}],m=(a,n,t,i,o,e={})=>s(a,n,t,i,{masuk:"mendarat",o:"50% 0%",a:1.6,l:5.8+n*.07%2,d:-(n*.05%4),k:"kd-tali",v:`--t:${o}px`,...e}),j={x:-14,y:190,w:194},na={udara:[s("tekukur-a",10,236,40,{masuk:"sibak-ki",o:"50% 50%",a:1,l:4.8}),s("tekukur-c",304,262,42,{masuk:"sibak-ka",o:"50% 50%",a:1,l:5.4,d:-1,cermin:!0}),s("kelopak",126,318,36,{masuk:"jatuh",o:"50% 50%"})],pohon:[s("pohon-a",2,330,92,{masuk:"bangkit",o:"50% 100%",a:.4,l:7.4}),s("pohon-c",66,388,62,{masuk:"bangkit",o:"50% 100%",a:.3,l:8.4,d:-2}),s("pohon-b",236,356,122,{masuk:"bangkit",o:"50% 100%",a:.3,l:8})],pergola:[s("pergola-ki",j.x,j.y,j.w),s("pergola-ka",180,j.y,j.w)],balok:[s("balok-ki",-70,0,251),s("balok-ka",179,0,251),m("dahan-a",0,30,42,4,{a:.8,l:7.6}),m("dahan-b",318,30,42,4,{a:.8,l:8.2,d:-2})],delima:[m("delima-6",4,176,30,10),m("delima-8",324,160,30,8),m("delima-2",72,262,46,34),m("delima-5",128,240,34,24),m("delima-7",200,234,26,22),m("delima-3",238,258,50,32)],semak:[s("tekukur-b",26,270,40,{masuk:"mekar",o:"50% 100%",a:.6,l:6}),s("kendi-a",30,604,44),s("semak-a",280,560,70,{a:.5,l:7.4})],depan:[s("depan-a",-10,600,112,{masuk:"sibak-ki",o:"0% 100%",a:.5,l:8}),s("depan-b",266,604,104,{masuk:"sibak-ka",o:"100% 100%",a:.5,l:8.6,d:-3}),s("kupu-a",36,470,22,{masuk:"mekar",o:"50% 50%",a:2,l:3.2}),s("kupu-c",304,452,20,{masuk:"mekar",o:"50% 50%",a:2,l:3.6,d:-1})]},Aa=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+va(a)}),ia=a=>a.x+a.w/2<I.x?"ki":"ka",F=60,za=U.flatMap(a=>["ki","ka"].map(n=>{const t=na[a.nama].filter(k=>ia(k)===n),i=n==="ki"?-1:1,o=pa(t.map(Aa),{arah:[i,a.dy],skala:a.s,pangkal:[I.x,I.y]}),e=Math.abs(o[0])>=F?o:[i*F,Math.round(a.dy*F)];return{lapis:a.nama,sisi:n,isi:t,s:a.s,geser:e}})),C={x:44,w:272,y:60},J={w:236},D={judul:[0,-226],kaki:[0,200],skala:1.12},Ea={lis:7,sudut:56},Q={udara:320,pohon:120,pergola:0,balok:60,delima:240,semak:380,depan:460};function V(a){const n=d("div",{class:`kd-l kd-l-${a.nama}`,"data-lapis":a.nama,"aria-hidden":"true"});for(const t of["ki","ka"]){const i=na[a.nama].filter(e=>ia(e)===t);if(!i.length)continue;const o=W(`kd-g kd-g-${a.nama}-${t}`,i,a.nama==="pergola"||a.nama==="balok");Q[a.nama]&&o.setAttribute("data-fu-tunda",String(Q[a.nama])),n.append(o)}return n}function ea(){return d("div",{class:"kd-pigura","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>d("i",{class:`kd-sudut kd-sudut-${a} ${v("sudut")}`})))}const Z={x:-70,y:-100,w:500},La={x:-60,y:-40,w:480},z={x:85,y:196,w:190},K=ta(N["h-bingkai"],L["h-bingkai"][0],z.x,z.y,z.w),M={x:p(K.x-1.5),y:p(K.y-1.5),w:p(K.w+3),h:p(K.h+3)},q={y:490,w:360},B={x:46,w:268,y:556,h:128},ja=[m("delima-1",14,232,36,44),m("delima-4",56,222,28,34,{d:-1.6}),m("delima-9",290,228,56,40,{d:-2.4}),m("delima-7",284,318,24,128,{d:-.8}),s("tekukur-b",34,136,38,{masuk:"mekar",o:"50% 100%",a:.6,l:6.4})],Da=[s("pancur",-4,404,80),s("kendi-c",52,446,28),s("kendi-b",306,450,40),s("kelopak",230,470,36,{masuk:"jatuh",o:"50% 50%"})];function Ia(a){a.classList.add("kd-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=d("div",{class:"kd-h-teks","data-kd-teks":""});for(const k of[...a.children])if(!(k===n||k.classList.contains("sd-lk")||k.classList.contains("sd-ptk"))){if(!n&&k.querySelector(":scope > .sd-mk")){k.remove();continue}i.append(k)}const o=n&&t?d("div",{class:"kd-foto","data-kd-foto":""},n):d("div",{class:"kd-foto kd-foto--kosong","aria-hidden":"true"},d("i",{class:`kd-foto-hias ${v("delima-3")}`}));n&&!t&&n.remove();const e=d("div",{class:"kd-panggung gu-lewati"},d("i",{class:`kd-h-latar ${v("h-latar")}`,"aria-hidden":"true"}),d("div",{class:"kd-h-dunia","data-kd-dunia":""},d("i",{class:`kd-kanopi ${v("h-kanopi")}`,"aria-hidden":"true"}),W("kd-h-gantung",ja,!0),d("div",{class:"kd-bingkai"},d("div",{class:"kd-lubang"},o),d("i",{class:`kd-bingkai-g kd-tali ${v("h-bingkai")}`,"aria-hidden":"true"})),d("i",{class:`kd-lantai ${v("h-lantai")}`,"aria-hidden":"true"}),W("kd-h-lantai",Da,!0)),i,ea());a.prepend(d("div",{class:"kd-klip"},e),d("i",{class:"kd-ruang","aria-hidden":"true"}))}function Ta(a,n,t){a==="sampul"&&Ia(n)}function _a(a){const n=`${a}.sd-m1`,t=la(Y),i=sa,o=`${I.x}px ${I.y}px`,e=y,k="text-shadow:0 0 2px rgba(239,228,206,.95),0 0 12px rgba(239,228,206,.9)",u=r=>`background:radial-gradient(closest-side,rgba(239,228,206,${r}),rgba(239,228,206,${(r*.94).toFixed(2)}) 66%,rgba(239,228,206,0))`,l=Ea,b=`left:0;right:0;top:max(0px,${i});bottom:max(0px,${i})`,c=r=>`left:${r.x}px;top:${r.y}px;width:${r.w}px`,g={udara:2,pohon:3,pergola:4,balok:5,delima:6,semak:8,depan:9};return`
${wa(a)}
${a}{background:${e.plester}}
${a} .sd-isi{background:${e.plester}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (latar + kebun = milik halaman pertama) */
${a} .fu-cv{background:transparent!important}
${a} .kd-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${U.map(r=>`${a} .kd-l-${r.nama}{z-index:${g[r.nama]}}`).join("")}
${a} .kd-g{transform-origin:${o};will-change:transform}
${a} .kd-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:${e.sinopia}}
${a} .kd-teks{position:absolute;left:${C.x}px;width:${C.w}px;top:max(${C.y}px,calc(${i} + 34px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${e.gelap};transform-origin:50% 0;${k}}
${a} .kd-teks::before{content:"";position:absolute;left:-26px;right:-26px;top:-10px;bottom:-12px;z-index:-1;pointer-events:none;${u(.85)}}
${a} .kd-teks .sd-lb{color:${e.delimaTua};letter-spacing:.3em}
${a} .kd-teks .sd-nm{margin-top:8px;font-size:36px;line-height:1.04;color:${e.gelap};max-width:100%}
${a} .kd-teks .sd-nm span{font-size:inherit}
${a} .kd-teks .sd-cv-tgl{margin-top:10px;color:${e.verdaccio}}
${a} .kd-teks::after{content:"";display:block;width:120px;height:11px;margin-top:12px;background:linear-gradient(${e.sinopia},${e.sinopia}) 0 50%/44px 1px no-repeat,linear-gradient(${e.sinopia},${e.sinopia}) 100% 50%/44px 1px no-repeat,${E("tanda")} 50% 50%/10px 11px no-repeat}
${a} .kd-kaki{position:absolute;left:50%;bottom:max(30px,calc(${i} + 26px));width:${J.w}px;margin-left:-${J.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${e.gelap};${k}}
${a} .kd-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-10px;bottom:-14px;z-index:-1;pointer-events:none;${u(.94)}}
${a} .kd-kaki .sd-lb{color:${e.delimaTua}}
${a} .kd-kaki .sd-btn{margin-top:8px;background:${e.delima};border-color:${e.delima};color:${e.plester};text-shadow:none;box-shadow:0 0 0 3px rgba(168,50,58,.2),0 6px 16px rgba(60,30,20,.35)}
/* pigura lis fresko (pita sinopia + garis plester), diam (milik kamera) */
${a} .kd-pigura{position:absolute;${b};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${l.lis}px ${e.sinopiaTerang},inset 0 0 0 ${l.lis+1}px ${e.sinopia},inset 0 0 0 ${l.lis+3}px ${e.plester},inset 0 0 0 ${l.lis+4}px ${e.sinopia}}
${a} .kd-sudut{position:absolute;display:block;width:${l.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .kd-sudut-ki-at{left:0;top:0}
${a} .kd-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .kd-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .kd-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera, pergola + sulur TERSIBAK ke dua sisi (transform saja, tanpa pudar, tanpa tukar benda) */
${za.filter(r=>r.isi.length).map(r=>`@keyframes kd-k-${r.lapis}-${r.sisi}{to{transform:translate3d(${r.geser[0]}px,${r.geser[1]}px,0) scale(${r.s})}}
${n} .kd-g-${r.lapis}-${r.sisi}{animation:kd-k-${r.lapis}-${r.sisi} ${t}}`).join(`
`)}
@keyframes kd-k-teks{to{transform:translate3d(${D.judul[0]}px,${D.judul[1]}px,0) scale(${D.skala})}}
@keyframes kd-k-kaki{to{transform:translate3d(${D.kaki[0]}px,${D.kaki[1]}px,0)}}
${n} .kd-teks{animation:kd-k-teks ${t}}
${n} .kd-kaki{animation:kd-k-kaki ${t}}
${n} .kd-teks,${n} .kd-kaki{pointer-events:none}
@keyframes kd-datang-latar{from{transform:scale(${S.latar})}}
@keyframes kd-datang-dunia{from{transform:scale(${S.dunia})}}
${n} .kd-h-latar{animation:kd-datang-latar ${t}}
${n} .kd-h-dunia{animation:kd-datang-dunia ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .kd-h-latar{transform:scale(${S.latar})}
${a}:has(.tu-sampul):not(.sd-m1) .kd-h-dunia{transform:scale(${S.dunia})}
${a}:has(.tu-sampul):not(.sd-m1) .kd-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .kd-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${e.plester}}
${a} .kd-hero>.kd-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .kd-hero>.kd-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .kd-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .kd-h-latar{position:absolute;display:block;${c(Z)};top:${Z.y}px;background-size:100% 100%;z-index:0;transform-origin:${o}}
${a} .kd-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:1;transform-origin:${o}}
${a} .kd-h-latar,${a} .kd-h-dunia{will-change:transform}
${a} .kd-kanopi{position:absolute;display:block;${c(La)};background-size:100% 100%;z-index:3}
${a} .kd-h-dunia>.kd-h-gantung{z-index:2}
${a} .kd-bingkai{position:absolute;left:0;top:0;width:360px;height:720px;z-index:2}
${a} .kd-bingkai-g{position:absolute;display:block;${c(z)};background-size:100% 100%;z-index:2;--t:12px}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH bingkai lengkung; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .kd-lubang{position:absolute;left:${M.x}px;top:${M.y}px;width:${M.w}px;height:${M.h}px;z-index:1;overflow:hidden;isolation:isolate;clip-path:${G(N["h-bingkai"])};background:${e.plesterRedup}}
${a} .kd-foto{position:absolute;inset:0;overflow:hidden}
${a} .kd-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${e.plesterRedup};opacity:1!important;transform:none!important;transition:none!important}
${a} .kd-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .kd-foto .sd-fr>img,${a} .kd-foto .sd-fr>svg{object-position:50% 26%}
${a} .kd-foto-hias{position:absolute;left:20%;top:28%;width:60%;display:block;background-size:100% 100%}
${a} .kd-lantai{position:absolute;display:block;left:0;top:${q.y}px;width:${q.w}px;background-size:100% 100%;z-index:4}
${a} .kd-h-dunia>.kd-h-lantai{z-index:5}
${a} .kd-tunggu{opacity:0}
${a} .kd-h-teks{position:absolute;left:${B.x}px;width:${B.w}px;bottom:max(${720-B.y-B.h}px,calc(${i} + 28px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${e.gelap};${k}}
${a} .kd-h-teks::before{content:"";position:absolute;left:-40px;right:-40px;top:-24px;bottom:-18px;z-index:-1;pointer-events:none;${u(.96)}}
${a} .kd-h-teks .sd-lb{color:${e.delimaTua};letter-spacing:.26em}
${a} .kd-h-teks .sd-lebar{max-width:100%}
${a} .kd-h-teks .sd-nm{margin-top:4px;font-size:29px;line-height:1.06;color:${e.gelap};max-width:100%}
${a} .kd-h-teks .sd-nm span{font-size:inherit}
${a} .kd-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .kd-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${e.verdaccio}}
/* hidup: bingkai lengkung berayun pelan dari kaitnya (satu benda bersama fotonya) */
@keyframes kd-ayun-bingkai{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}
${a} .kd-bingkai{transform-origin:${z.x+z.w/2}px ${z.y}px}
${a}.fu-hidup .kd-bingkai{animation:kd-ayun-bingkai 7.6s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){${a} .kd-g,${a} .kd-teks,${a} .kd-kaki,${a} .kd-h-latar,${a} .kd-h-dunia,${a} .kd-bingkai{animation:none!important}${a} .kd-tunggu{opacity:1}}`}const Sa={foto:.5,teks:.66};function Ka(){return{susun:"delima-pergola-tersibak",sampul:a=>[...U.slice(0,3).map(V),d("div",{class:"sd-cv-t kd-teks"},a.label,a.nama(!1,22),a.tgl),...U.slice(3).map(V),d("div",{class:"kd-kaki"},a.kepada,a.tombol),ea()],bagian:Ta,css:a=>`${ua(a)}${_a(a)}`,sesudah:(a,n)=>{!n.gerak||ra()==="hemat"||(ma(a,n,"[data-kd-foto-tahan]","[data-kd-teks]","kd-tunggu",Sa),ga(a,n))},durasiBuka:Math.round((Y.tunda+Y.lama)*1e3),porsiSambung:.3}}const H={atas:92,bawah:40},Ma="dahan-galeri";function Ba(a){const n=(t,i,o)=>({rata:i,...o?{foto:o}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","kiri"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function Ga(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,o=E,e=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${o(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,k=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(138,78,51,.55),0 18px 30px -20px rgba(60,40,20,.45)`,u=a.bingkai,l=u.w/u.ukuran[0],b=p(u.ukuran[1]*l),c={x:p(u.lubang.x*l),y:p(u.lubang.y*l),w:p(u.lubang.w*l),h:p(u.lubang.h*l)},g=a.penutup,r=ta(g.lubang,g.ukuran[0],(360-g.w)/2,g.atas,g.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${E(a.motif)} 0 0/48px 48px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${n}){background:${i.latar}}
${t}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(138,78,51,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${H.atas}px;padding-bottom:${H.bawah}px;text-shadow:none}
${t}::before{display:none}
/* d214 p2: panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi (benda bawah/tengah naik ke kepala). */
${t}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${t} .sd-lk-pita{display:none!important}
${t} .sd-lb{color:${i.aksen}}
${t} .sd-h2,${t} .sd-nm,${t} .sd-org-n{color:${i.tinta}}
${t} .sd-bd,${t} .sd-it{color:${i.tintaLembut}}
${t} .sd-kp>svg{display:none}
${t} .sd-kp::before{${e};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.latar};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(138,78,51,.18),0 8px 16px -10px rgba(60,40,20,.45)}
${t} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(138,78,51,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${e};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.emas}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${u.w}px;height:${b}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${o(u.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${p(c.x-1.5)}px;top:${p(c.y-1.5)}px;width:${p(c.w+3)}px;height:${p(c.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${G(u.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${k};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${k};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${t} .sd-hm-b span{opacity:1}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${k}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(138,78,51,.2))}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 3px ${i.emas}}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${n} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${n} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${n} .gm-berat::before,${n} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${n} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${n} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${t}[data-bagian=galeri]{padding-top:${H.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${t}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${t} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(138,78,51,.4),0 16px 24px -18px rgba(60,40,20,.45);background:${i.kartu}}
${t} .sd-g[data-badan-foto=lepas]>img,${t} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${t} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${t} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${t} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${t} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${t} .sd-g[data-badan-foto=latar]>img,${t} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${t}[data-bagian=rsvp] .sd-form{${k};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:rgba(255,255,255,.5);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(138,78,51,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.latar}}
${t}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${k};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${k};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${t}[data-bagian=penutup]{padding-bottom:${g.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${g.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${g.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-g.w)/2}px;top:${g.atas}px;width:${g.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${g.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${p(r.x-1.5)}px;top:${p(r.y-1.5)}px;width:${p(r.w+3)}px;height:${p(r.h+3)}px;clip-path:${G(g.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${p(g.tinggi-r.y-r.h-1.5)}px;width:${p(r.w+3)}px;height:${p(r.h+3)}px;max-width:none;margin:0 0 0 ${p(r.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${G(g.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function Na(a){const n={id:a.id,bagian:Ba(a),cadangan:a.cadangan.map(o=>({rata:"tengah",lapis:[{d:"jauh",isi:o}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:o=>Ga(a,o)+(a.panggung?`
${ca(o,a.panggung)}`:"")},t=a.latarCss.map(o=>O(o));return{badan:n,latar:t,pasang:o=>{const e=xa(o,n),k={rata:"tengah",lapis:[{d:"tengah",isi:t.map(l=>({g:l,x:0,y:0,w:0}))}]},u={...n,bagian:{},cadangan:[k,...Object.values(n.bagian).filter(l=>!!l),...n.cadangan]};return{...e,bagian:(l,b,c)=>{e.bagian?.(l,b,c),Ra(a,l,b)},sesudah:(l,b)=>{$a(n,l),b.gerak&&ha(u,b),o.sesudah?.(l,b),a.panggung&&ba(l,a.panggung,b)}}}}}function Ra(a,n,t,i){if(n==="galeri"&&t.prepend(d("i",{class:"gm-berat","data-gm-berat":Ma,"aria-hidden":"true"})),n==="penutup"){const o=d("div",{class:"gm-pn-bawah","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:"gm-pn-isi"}))),e=d("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},d("div",{class:"gm-pn-d"},d("i",{class:`gm-pn-g ${v(a.penutup.g)}`})));t.prepend(o,e)}}const A=(a,n,t,i,o=18)=>s(n,a==="kiri"?o:0,i,t,{...a==="kanan"?{kanan:o}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05,k:"kd-tali",v:`--t:${i+4}px`}),X=(a,n,t)=>s(n,a==="kiri"?20:0,t,22,{...a==="kanan"?{kanan:20}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),Ua={ayat:[A("kanan","delima-7",18,14)],mempelai:[A("kiri","delima-1",20,8)],acara:[A("kiri","delima-4",18,10)],hitungMundur:[X("kanan","kupu-a",30)],cerita:[A("kanan","dahan-c",16,12)],galeri:[],rsvp:[A("kiri","delima-5",18,12)],amplop:[X("kanan","kupu-b",34)],penutup:[A("kanan","delima-2",24,10),s("semak-a",10,0,44,{bawah:-6,masuk:"bangkit",a:.4,l:7}),s("kendi-a",0,0,30,{kanan:18,bawah:-4,masuk:"bangkit"})]},Pa=[s("kelopak",0,0,34,{kanan:-4,bawah:-10,masuk:"jatuh",o:"50% 50%"})],P=(a,n)=>R(a,n),T=(a,n,t,i,o,e={})=>({isi:E(a),x:n,y:t,w:i,h:P(a,i),k:o,masuk:"bawah",...e}),_=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},x=(a,n,t,i,o={})=>{const e=_(n);return T(a,e.x,t,i,1,{...e.kanan!==void 0?{kanan:e.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.72",...o})},$=(a,n,t,i)=>{const o=_(n);return T(a,o.x,t,i,2,{...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:"jatuh",hidup:"ayun"})},w=(a,n,t,i)=>{const o=_(n),e=a.startsWith("kupu");return T(a,o.x,0,i,e?4:2,{dari:"tengah",p:t,...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:e?"tumbuh":"jatuh",hidup:e?"kepak":"ayun"})},h=(a,n,t)=>{const i=_(n);return T(a,i.x,-p(P(a,t)*.45),t,3,{dari:"bawah",...i.kanan!==void 0?{kanan:i.kanan}:{},masuk:"tumbuh"})},f=(a,n,t,i)=>{const o=_(n),e=o.kanan===void 0;return T(a,o.x,t,i,4,{...e?{}:{kanan:o.kanan},masuk:e?"kiri":"kanan",cermin:a.startsWith("tekukur")&&!e,hidup:"kepak"})},Oa={tembus:!0,kepala:".sd-kp",dunia:[{isi:E("tiang"),x:-8,y:-40,w:34,h:P("tiang",34),jarak:-110},{isi:E("tiang"),x:0,kanan:-8,y:-40,w:34,h:P("tiang",34),jarak:-110}],bagian:{ayat:[x("pohon-c",{x:2},-6,60),$("delima-9",{kanan:40},-2,44),h("kendi-b",{x:12},34),f("kupu-b",{kanan:96},52,20)],mempelai:[w("delima-6",{x:32},28,20),w("kupu-c",{kanan:34},52,18),w("delima-8",{kanan:34},76,20),x("ceruk",{kanan:6},-30,60),$("delima-3",{x:52},12,40),h("semak-a",{kanan:12},52),f("tekukur-a",{x:54},46,38)],acara:[w("delima-7",{kanan:4},44,18),w("kupu-a",{kanan:4},74,18),x("pohon-b",{kanan:0},6,50),$("dahan-c",{kanan:40},6,22),h("kendi-c",{x:12},30),f("kupu-c",{kanan:70},60,22)],hitungMundur:[x("pohon-a",{x:0},-60,26,{dari:"bawah"}),$("delima-2",{kanan:40},-2,40),h("kendi-a",{kanan:18},36),f("tekukur-c",{x:80},34,40)],cerita:[w("delima-1",{kanan:30},50,20),x("ceruk",{x:4},-28,50),$("delima-4",{kanan:58},4,26),h("semak-b",{kanan:10},60),f("kupu-b",{x:84},56,20)],galeri:[x("pohon-c",{x:0},-80,46,{dari:"bawah"}),$("dahan-b",{kanan:118},8,22),h("pancur",{kanan:6},60),f("tekukur-a",{x:8},24,38)],rsvp:[w("delima-7",{kanan:6},40,18),w("kupu-c",{x:6},70,18),x("pohon-a",{kanan:2},-16,56),$("delima-5",{x:48},-4,30),h("kendi-b",{x:14},34),f("kupu-a",{kanan:80},50,22)],amplop:[x("ceruk",{x:4},-30,58),$("delima-8",{kanan:60},6,24),h("kendi-c",{x:12},30),f("tekukur-c",{kanan:66},40,40)],penutup:[x("pohon-b",{x:0},-30,70),$("delima-6",{kanan:50},-4,22),h("semak-b",{x:50},56),f("tekukur-a",{kanan:88},40,36)]}},aa=420,Fa={id:"islami-kebun-delima",warna:{latar:y.plester,kartu:y.kartu,kartu2:"#EADDC4",emas:y.sinopia,aksen:y.delima,tinta:y.gelap,tintaLembut:y.verdaccio,gelap:y.gelap},tanda:{g:"tanda",w:18,h:20},tepi:Ua,cadangan:[[X("kiri","kupu-b",20)],[A("kanan","delima-7",18,14)]],kakiGaleri:Pa,berat:{g:"b-pemisah",w:aa,h:R("b-pemisah",aa),kiri:-30},bingkai:{g:"b-bingkai",ukuran:L["b-bingkai"],lubang:N["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:L["b-jendela"],lubang:N["b-jendela"],w:170,tinggi:p(R("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","tiang","ceruk"],motif:"motif",panggung:Oa},Ca=Na(Fa),Ha="islami-kebun-delima",Wa={id:Ha,nama:"Kebun Delima",rak:"islami",keluarga:"islami",deskripsi:"Lukisan fresko di atas plester: pergola kayu bersulur, tandan delima bergantung, tekukur di lengkungnya. Diketuk, sulur tersibak dan kita masuk ke kebun; foto kalian di bingkai lengkung yang digantung.",palet:{kertas:"#EFE4CE",kertas2:"#F6EEDD",tinta:"#262C1F",aksen:"#A8323A",aksen2:"#8A4E33"},huruf:"pinyon-cormorant",sampul:"tengah",pola:"foto-kaca",bingkai:"lengkung",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},ot=[oa(Wa,Ca.pasang(Ka()))];export{Ha as ID_DELIMA,ot as MODUL_DELIMA,Wa as RESEP_DELIMA};
