import{b as ba}from"./mesin-Zdxs3-2w.js";import{e as s,aU as ca}from"./index-CBs_ZQOc.js";import{m as aa,P as ha,E as xa,F as $a}from"./warna-D9pcXUEU.js";import{K as fa,b as wa,s as ya,a as Aa,u as va,k as Ea,d as za}from"./kamera-satu-BffufsTY.js";import{p as La,c as Sa}from"./intro-lapis-a4hkok4f.js";import{b as Ia,p as ja,c as Da,g as Z}from"./hidup-ABQHki1U.js";import{l as sa,R as l,p as Ma,t as F}from"./bersama-CXutVqKC.js";import{a as _a,c as Ra,G as Ka}from"./panggung-gulir-BJ2nCYoB.js";import{p as Ta}from"./muat-malas-fxtUI0P1.js";import{d as Ua,t as Ba,p as Ga}from"./badan-Cu7gIF5m.js";import"./galeri-ragam-D2HFg1s0.js";import"./lukis-EcZF4QUF.js";import"./benda-DTz2zRMM.js";import"./pustaka-teks-CkTAgfbt.js";const j={"b-bingkai":[220,300],"b-jendela":[176,214],"b-pemisah":[420,96],"balok-ka":[251,56],"balok-ki":[251,56],ceruk:[70,110],"dahan-a":[60,190],"dahan-b":[50,130],"dahan-c":[44,96],"delima-1":[44,70],"delima-2":[58,66],"delima-3":[64,80],"delima-4":[50,76],"delima-5":[50,70],"delima-6":[40,104],"delima-7":[36,62],"delima-8":[40,98],"delima-9":[70,72],"depan-a":[150,190],"depan-b":[130,170],"h-bingkai":[190,256],"h-kanopi":[960,286],"h-lantai":[820,560],"h-latar":[500,900],kelopak:[48,40],"kendi-a":[44,50],"kendi-b":[40,56],"kendi-c":[40,64],"kupu-a":[24,20],"kupu-b":[24,20],"kupu-c":[24,20],motif:[48,48],pancur:[84,96],"pergola-ka":[228,540],"pergola-ki":[228,540],"pohon-a":[96,150],"pohon-b":[132,120],"pohon-c":[84,150],"semak-a":[80,110],"semak-b":[96,76],sudut:[62,62],tanda:[20,22],"tekukur-a":[50,30],"tekukur-b":[46,34],"tekukur-c":[50,30],tiang:[34,900]},H={"h-bingkai":{x:30,y:40,w:130,h:190,poli:[[0,34.2],[1.7,25.4],[6.7,17.1],[14.6,10],[25,4.6],[37.1,1.2],[50,0],[62.9,1.2],[75,4.6],[85.4,10],[93.3,17.1],[98.3,25.4],[100,34.2],[100,100],[0,100]]},"b-bingkai":{x:36,y:52,w:148,h:214,poli:[[0,34.6],[1.7,25.6],[6.7,17.3],[14.6,10.1],[25,4.6],[37.1,1.2],[50,0],[62.9,1.2],[75,4.6],[85.4,10.1],[93.3,17.3],[98.3,25.6],[100,34.6],[100,100],[0,100]]},"b-jendela":{x:30,y:44,w:116,h:140,poli:[[0,41.4],[1.7,30.7],[6.7,20.7],[14.6,12.1],[25,5.6],[37.1,1.4],[50,0],[62.9,1.4],[75,5.6],[85.4,12.1],[93.3,20.7],[98.3,30.7],[100,41.4],[100,100],[0,100]]}},Na="/",B=a=>`tema/aset/delima/unik/${a}.svg`,I=a=>`url("${Na}${B(a)}")`,A=a=>Ia(B(a)),D=(a,n)=>l(n*j[a][1]/j[a][0]);function Pa(a){return Object.entries(j).map(([n,[t,i]])=>`${a} .${A(n)}{background-image:${I(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const d=(a,n,t,i,e={})=>({g:B(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),Oa=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Fa=a=>D(Oa(a),a.w),z={plester:"#EFE4CE",plesterRedup:"#D8C6A4",kartu:"#F6EEDD",verdaccio:"#3B4733",gelap:"#262C1F",delima:"#A8323A",delimaTua:"#8A2A30",sinopia:"#8A4E33",sinopiaTerang:"#BC8059"},v={x:180,y:470},T={tunda:fa.tunda,lama:2.7,lengkung:"cubic-bezier(.36,.06,.64,.96)"},P={dunia:.55,latar:.86},Ha="cubic-bezier(.25,.1,.75,.9)",U=[{nama:"udara",s:1.5,dy:-1,dx:.4},{nama:"pohon",s:1.6,dy:.05},{nama:"pergola",s:1.8,dy:.08},{nama:"balok",s:1.95,dy:-1,dx:.5,pangkal:[180,40]},{nama:"delima",s:2.1,dy:-.45},{nama:"semak",s:2.3,dy:.5},{nama:"depan",s:2.5,dy:.35}],h=(a,n,t,i,e,r={})=>d(a,n,t,i,{masuk:"mendarat",o:"50% 0%",a:1.6,l:5.8+n*.07%2,d:-(n*.05%4),k:"kd-tali",v:`--t:${e}px`,...r}),M={x:-14,y:190,w:194},da={udara:[d("tekukur-a",10,236,40,{masuk:"sibak-ki",o:"50% 50%",a:1,l:4.8}),d("tekukur-c",304,262,42,{masuk:"sibak-ka",o:"50% 50%",a:1,l:5.4,d:-1,cermin:!0}),d("kelopak",126,318,36,{masuk:"jatuh",o:"50% 50%"})],pohon:[d("pohon-a",2,330,92,{masuk:"bangkit",o:"50% 100%",a:.4,l:7.4}),d("pohon-c",66,388,62,{masuk:"bangkit",o:"50% 100%",a:.3,l:8.4,d:-2}),d("pohon-b",236,356,122,{masuk:"bangkit",o:"50% 100%",a:.3,l:8})],pergola:[d("pergola-ki",M.x,M.y,M.w),d("pergola-ka",180,M.y,M.w)],balok:[d("balok-ki",-70,0,251),d("balok-ka",179,0,251),h("dahan-a",0,30,42,4,{a:.8,l:7.6}),h("dahan-b",318,30,42,4,{a:.8,l:8.2,d:-2})],delima:[h("delima-6",4,176,30,10),h("delima-8",324,160,30,8),h("delima-2",72,262,46,34),h("delima-5",128,240,34,24),h("delima-7",200,234,26,22),h("delima-3",238,258,50,32)],semak:[d("tekukur-b",26,270,40,{masuk:"mekar",o:"50% 100%",a:.6,l:6}),d("kendi-a",30,604,44),d("semak-a",280,560,70,{a:.5,l:7.4})],depan:[d("depan-a",-10,600,112,{masuk:"sibak-ki",o:"0% 100%",a:.5,l:8}),d("depan-b",266,604,104,{masuk:"sibak-ka",o:"100% 100%",a:.5,l:8.6,d:-3}),d("kupu-a",36,470,22,{masuk:"mekar",o:"50% 50%",a:2,l:3.2}),d("kupu-c",304,452,20,{masuk:"mekar",o:"50% 50%",a:2,l:3.6,d:-1})]},Ca=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+Fa(a)}),pa=a=>a.x+a.w/2<v.x?"ki":"ka",ta=["kelopak","kupu-a","kelopak","kupu-c","kelopak","kupu-b"];function la(a,n,t){const i=[];let e=n;const r=()=>(e=(e*9301+49297)%233280,e/233280);for(let o=0;o<a;o++)i.push({g:ta[o%ta.length],x:Math.round(t.x0+r()*(t.x1-t.x0)),y:Math.round(t.y0+r()*(t.y1-t.y0)),w:Math.round(9+r()*5),l:Math.round((6+r()*4)*10)/10,t:-Math.round(r()*60)/10});return i}const ka=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+D(a.g,a.w)}),na=la(12,37,{x0:14,x1:334,y0:206,y1:456}),ua={ki:na.filter(a=>a.x+a.w/2<v.x),ka:na.filter(a=>a.x+a.w/2>=v.x)},W=60,Wa=.9,Ya=a=>Math.round(800*(1-1/a)),ia=(a,n,t,i,e,r,o=1,g=[v.x,v.y])=>{const p=n==="ki"?-1:1,u={z:0,maju:Ya(e),arah:[p*o,r]},b=wa(i,u,g),m=Math.abs(b[0])>=W*o?b:[Math.round(p*o*W),Math.round(r*W)];return{lapis:a,sisi:n,isi:t,kotak:i,kamera:u,s:ya(0,u.maju),geser:m,pangkal:g}},Ja=[...U.flatMap(a=>["ki","ka"].map(n=>{const t=da[a.nama].filter(i=>pa(i)===n);return ia(a.nama,n,t,t.map(Ca),a.s,a.dy,a.dx,a.pangkal)})),...["ki","ka"].map(a=>ia("serpih",a,[],ua[a].map(ka),1.7,-.2))],Xa=a=>Ea(`kd-k-${a.lapis}-${a.sisi}`,{...a.kamera,geser:a.geser},{pudarMulai:Wa,terbaca:za}),q={dunia:.04,udara:.1,pohon:.2,pergola:.3,balok:.4,delima:.5,serpih:.58,semak:.66,depan:.78},Y={x:44,w:272,y:60},ea={w:236},_={judul:[0,-226],kaki:[0,200],skala:1.12},Va={lis:7,sudut:56};function J(a){const n=s("div",{class:`kd-l kd-l-${a.nama}`,"data-lapis":a.nama,"aria-hidden":"true"});for(const t of["ki","ka"]){const i=da[a.nama].filter(r=>pa(r)===t);if(!i.length)continue;const e=Z(`kd-g kd-g-${a.nama}-${t}`,i,!0);e.setAttribute("data-fu-tetap",""),e.setAttribute("data-z",String(q[a.nama])),n.append(e)}return n}function ga(a,n){return s("div",{class:`kd-serpih ${n}`,"aria-hidden":"true"},...a.map(t=>s("i",{class:A(t.g),style:`left:${t.x}px;top:${t.y}px;width:${t.w}px;--l:${t.l}s;--d:${t.t}s`})))}function Za(){return s("div",{class:"kd-l kd-l-serpih","data-lapis":"serpih","data-z":String(q.serpih),"aria-hidden":"true"},...["ki","ka"].map(a=>s("div",{class:`kd-g kd-g-serpih-${a}`},ga(ua[a],"kd-serpih-s"))))}function ma(){return s("div",{class:"kd-pigura gu-lewati","aria-hidden":"true"},...["ki-at","ka-at","ki-bw","ka-bw"].map(a=>s("i",{class:`kd-sudut kd-sudut-${a} ${A("sudut")}`})))}const oa={x:-70,y:-100,w:500},Qa={x:-300,y:-56,w:960},S={x:85,y:196,w:190},O=sa(H["h-bingkai"],j["h-bingkai"][0],S.x,S.y,S.w),R={x:l(O.x-1.5),y:l(O.y-1.5),w:l(O.w+3),h:l(O.h+3)},X={x:-230,y:490,w:820},K={x:46,w:268,y:556,h:128},qa=[h("delima-1",14,232,36,44),h("delima-4",56,222,28,34,{d:-1.6}),h("delima-9",290,228,56,40,{d:-2.4}),h("delima-7",284,318,24,128,{d:-.8}),d("tekukur-b",34,136,38,{masuk:"mekar",o:"50% 100%",a:.6,l:6.4})],at=[d("pancur",-4,404,80),d("kendi-c",52,446,28),d("kendi-b",306,450,40),d("kelopak",230,470,36,{masuk:"jatuh",o:"50% 50%"})],tt=la(18,53,{x0:14,x1:334,y0:40,y1:520}).filter(a=>{const n=ka(a),t=R;return n.y1<K.y-12&&(n.x1<t.x-12||n.x0>t.x+t.w+12||n.y1<t.y-12||n.y0>t.y+t.h+12)}).slice(0,10);function nt(a){a.classList.add("kd-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=s("div",{class:"kd-h-teks","data-kd-teks":""});for(const o of[...a.children])if(!(o===n||o.classList.contains("sd-lk")||o.classList.contains("sd-ptk"))){if(!n&&o.querySelector(":scope > .sd-mk")){o.remove();continue}i.append(o)}const e=n&&t?s("div",{class:"kd-foto","data-kd-foto":""},n):s("div",{class:"kd-foto kd-foto--kosong","aria-hidden":"true"},s("i",{class:`kd-foto-hias ${A("delima-3")}`}));n&&!t&&n.remove();const r=s("div",{class:"kd-panggung gu-lewati"},s("i",{class:`kd-h-latar ${A("h-latar")}`,"aria-hidden":"true"}),s("div",{class:"kd-h-dunia","data-kd-dunia":"","data-z":String(q.dunia)},s("i",{class:`kd-kanopi ${A("h-kanopi")}`,"aria-hidden":"true"}),Z("kd-h-gantung",qa,!0),s("div",{class:"kd-bingkai"},s("div",{class:"kd-lubang"},e),s("i",{class:`kd-bingkai-g kd-tali ${A("h-bingkai")}`,"aria-hidden":"true"})),s("i",{class:`kd-lantai ${A("h-lantai")}`,"aria-hidden":"true"}),Z("kd-h-lantai",at,!0),ga(tt,"kd-serpih-h")),i,ma());a.prepend(s("div",{class:"kd-klip"},r),s("i",{class:"kd-ruang","aria-hidden":"true"}))}function it(a,n,t){a==="sampul"&&nt(n)}function et(a){const n=`${a}.sd-m1`,t=Aa(T),i=`${T.lama}s ${Ha} ${T.tunda}s both`,e=ha,r=`${v.x}px ${v.y}px`,o=z,g="text-shadow:0 0 2px rgba(239,228,206,.95),0 0 12px rgba(239,228,206,.9)",p=k=>`background:radial-gradient(closest-side,rgba(239,228,206,${k}),rgba(239,228,206,${(k*.94).toFixed(2)}) 66%,rgba(239,228,206,0))`,u=Va,b=`left:0;right:0;top:max(0px,${e});bottom:max(0px,${e})`,m=k=>`left:${k.x}px;top:${k.y}px;width:${k.w}px`,x={udara:2,pohon:3,pergola:4,balok:5,delima:6,semak:8,depan:9};return`
${Pa(a)}
${a}{background:${o.plester}}
${a} .sd-isi{background:${o.plester}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: tembus pandang (latar + kebun = milik halaman pertama) */
${a} .fu-cv{background:transparent!important}
${a} .kd-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${U.map(k=>`${a} .kd-l-${k.nama}{z-index:${x[k.nama]}}`).join("")}
${a} .kd-g{transform-origin:${r};will-change:transform}
${a} .kd-l-serpih{z-index:7}
${a} .kd-g-serpih-ki,${a} .kd-g-serpih-ka{position:absolute;left:0;top:0;width:360px;height:720px}
/* serpih (kelopak delima + kupu): melayang turun-naik + berputar pelan (transform saja), jeda di luar layar */
${a} .kd-serpih{position:absolute;left:0;top:0;width:360px;height:720px;pointer-events:none}
${a} .kd-serpih i{position:absolute;display:block;background-size:100% 100%;background-repeat:no-repeat;animation:kd-melayang var(--l,8s) ease-in-out var(--d,0s) infinite}
@keyframes kd-melayang{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}30%{transform:translate3d(5px,9px,0) rotate(18deg)}60%{transform:translate3d(-4px,16px,0) rotate(-10deg)}}
${a} .kd-diam i{animation-play-state:paused}
${a} .kd-h-dunia>.kd-serpih-h{z-index:6}
${a} .kd-tali::before{content:"";position:absolute;left:50%;bottom:calc(100% - 2px);width:1px;height:var(--t,12px);margin-left:-.5px;background:${o.sinopia}}
${a} .kd-teks{position:absolute;left:${Y.x}px;width:${Y.w}px;top:max(${Y.y}px,calc(${e} + 34px));z-index:10;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.gelap};transform-origin:50% 0;${g}}
${a} .kd-teks::before{content:"";position:absolute;left:-26px;right:-26px;top:-10px;bottom:-12px;z-index:-1;pointer-events:none;${p(.85)}}
${a} .kd-teks .sd-lb{color:${o.delimaTua};letter-spacing:.3em}
${a} .kd-teks .sd-nm{margin-top:8px;font-size:36px;line-height:1.04;color:${o.gelap};max-width:100%}
${a} .kd-teks .sd-nm span{font-size:inherit}
${a} .kd-teks .sd-cv-tgl{margin-top:10px;color:${o.verdaccio}}
${a} .kd-teks::after{content:"";display:block;width:120px;height:11px;margin-top:12px;background:linear-gradient(${o.sinopia},${o.sinopia}) 0 50%/44px 1px no-repeat,linear-gradient(${o.sinopia},${o.sinopia}) 100% 50%/44px 1px no-repeat,${I("tanda")} 50% 50%/10px 11px no-repeat}
${a} .kd-kaki{position:absolute;left:50%;bottom:max(30px,calc(${e} + 26px));width:${ea.w}px;margin-left:-${ea.w/2}px;z-index:11;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.gelap};${g}}
${a} .kd-kaki::before{content:"";position:absolute;left:-40px;right:-40px;top:-10px;bottom:-14px;z-index:-1;pointer-events:none;${p(.94)}}
${a} .kd-kaki .sd-lb{color:${o.delimaTua}}
${a} .kd-kaki .sd-btn{margin-top:8px;background:${o.delima};border-color:${o.delima};color:${o.plester};text-shadow:none;box-shadow:0 0 0 3px rgba(168,50,58,.2),0 6px 16px rgba(60,30,20,.35)}
/* pigura lis fresko (pita sinopia + garis plester), diam (milik kamera) */
${a} .kd-pigura{position:absolute;${b};z-index:12;pointer-events:none;box-shadow:inset 0 0 0 ${u.lis}px ${o.sinopiaTerang},inset 0 0 0 ${u.lis+1}px ${o.sinopia},inset 0 0 0 ${u.lis+3}px ${o.plester},inset 0 0 0 ${u.lis+4}px ${o.sinopia}}
${a} .kd-sudut{position:absolute;display:block;width:${u.sudut}px;background-size:100% 100%;background-repeat:no-repeat}
${a} .kd-sudut-ki-at{left:0;top:0}
${a} .kd-sudut-ka-at{right:0;top:0;transform:scaleX(-1)}
${a} .kd-sudut-ki-bw{left:0;bottom:0;transform:scaleY(-1)}
${a} .kd-sudut-ka-bw{right:0;bottom:0;transform:scale(-1,-1)}
/* ---------- BUKAAN: SATU kamera, pergola + sulur TERSIBAK ke dua sisi sambil MAJU KE KAMERA 3D (ronde 2, mesin
   kamera-satu, lintasan terbaca): membesar dari titik tuju selagi masih di layar, di KELUAR_SAMPUL tempo semua kotak di luar
   layar dengan opacity 1, pudar hanya sesudah itu (tidak terlihat). */
${Ja.filter(k=>k.kotak.length).map(k=>`${Xa(k)}
${a} .kd-g-${k.lapis}-${k.sisi}{transform:${va(0)}${k.pangkal[0]!==v.x||k.pangkal[1]!==v.y?`;transform-origin:${k.pangkal[0]}px ${k.pangkal[1]}px`:""}}
${n} .kd-g-${k.lapis}-${k.sisi}{animation:kd-k-${k.lapis}-${k.sisi} ${i}}`).join(`
`)}
@keyframes kd-k-teks{to{transform:translate3d(${_.judul[0]}px,${_.judul[1]}px,0) scale(${_.skala})}}
@keyframes kd-k-kaki{to{transform:translate3d(${_.kaki[0]}px,${_.kaki[1]}px,0)}}
${n} .kd-teks{animation:kd-k-teks ${t}}
${n} .kd-kaki{animation:kd-k-kaki ${t}}
${n} .kd-teks,${n} .kd-kaki{pointer-events:none}
@keyframes kd-datang-latar{from{transform:scale(${P.latar})}}
@keyframes kd-datang-dunia{from{transform:scale(${P.dunia})}}
${n} .kd-h-latar{animation:kd-datang-latar ${t}}
${n} .kd-h-dunia{animation:kd-datang-dunia ${t}}
${a}:has(.tu-sampul):not(.sd-m1) .kd-h-latar{transform:scale(${P.latar})}
${a}:has(.tu-sampul):not(.sd-m1) .kd-h-dunia{transform:scale(${P.dunia})}
${a}:has(.tu-sampul):not(.sd-m1) .kd-h-teks{visibility:hidden}
/* ---------- halaman pertama */
${a} .kd-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.plester}}
${a} .kd-hero>.kd-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .kd-hero>.kd-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .kd-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .kd-h-latar{position:absolute;display:block;${m(oa)};top:${oa.y}px;background-size:100% 100%;z-index:0;transform-origin:${r}}
${a} .kd-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:1;transform-origin:${r}}
${a} .kd-h-latar,${a} .kd-h-dunia{will-change:transform}
${a} .kd-kanopi{position:absolute;display:block;${m(Qa)};background-size:100% 100%;z-index:3}
${a} .kd-h-dunia>.kd-h-gantung{z-index:2}
${a} .kd-bingkai{position:absolute;left:0;top:0;width:360px;height:720px;z-index:2}
${a} .kd-bingkai-g{position:absolute;display:block;${m(S)};background-size:100% 100%;z-index:2;--t:12px}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH bingkai lengkung; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .kd-lubang{position:absolute;left:${R.x}px;top:${R.y}px;width:${R.w}px;height:${R.h}px;z-index:1;overflow:hidden;isolation:isolate;clip-path:${F(H["h-bingkai"])};background:${o.plesterRedup}}
${a} .kd-foto{position:absolute;inset:0;overflow:hidden}
${a} .kd-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.plesterRedup};opacity:1!important;transform:none!important;transition:none!important}
${a} .kd-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .kd-foto .sd-fr>img,${a} .kd-foto .sd-fr>svg{object-position:50% 26%}
${a} .kd-foto-hias{position:absolute;left:20%;top:28%;width:60%;display:block;background-size:100% 100%}
${a} .kd-lantai{position:absolute;display:block;left:${X.x}px;top:${X.y}px;width:${X.w}px;background-size:100% 100%;z-index:4}
${a} .kd-h-dunia>.kd-h-lantai{z-index:5}
${a} .kd-tunggu{opacity:0}
${a} .kd-h-teks{position:absolute;left:${K.x}px;width:${K.w}px;bottom:max(${720-K.y-K.h}px,calc(${e} + 28px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${o.gelap};${g}}
${a} .kd-h-teks::before{content:"";position:absolute;left:-40px;right:-40px;top:-24px;bottom:-18px;z-index:-1;pointer-events:none;${p(.96)}}
${a} .kd-h-teks .sd-lb{color:${o.delimaTua};letter-spacing:.26em}
${a} .kd-h-teks .sd-lebar{max-width:100%}
${a} .kd-h-teks .sd-nm{margin-top:4px;font-size:29px;line-height:1.06;color:${o.gelap};max-width:100%}
${a} .kd-h-teks .sd-nm span{font-size:inherit}
${a} .kd-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .kd-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${o.verdaccio}}
/* hidup: bingkai lengkung berayun pelan dari kaitnya (satu benda bersama fotonya) */
@keyframes kd-ayun-bingkai{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}
${a} .kd-bingkai{transform-origin:${S.x+S.w/2}px ${S.y}px}
${a}.fu-hidup .kd-bingkai{animation:kd-ayun-bingkai 7.6s ease-in-out infinite}
${Sa(a)}
@media (prefers-reduced-motion:reduce){${a} .kd-g,${a} .kd-teks,${a} .kd-kaki,${a} .kd-h-latar,${a} .kd-h-dunia,${a} .kd-bingkai,${a} .kd-serpih i{animation:none!important}${a} .kd-tunggu{opacity:1}}`}const ot={foto:.5,teks:.66};function rt(a,n){if(typeof IntersectionObserver!="function")return;const t=new IntersectionObserver(i=>{for(const e of i)e.target.classList.toggle("kd-diam",!e.isIntersecting)});for(const i of a.querySelectorAll(".kd-serpih-h"))t.observe(i);n.padaBersih(()=>t.disconnect())}function st(){return{susun:"delima-pergola-tersibak",sampul:a=>[...U.slice(0,3).map(J),s("div",{class:"sd-cv-t kd-teks"},a.label,a.nama(!1,22),a.tgl),...U.slice(3,5).map(J),Za(),...U.slice(5).map(J),s("div",{class:"kd-kaki"},a.kepada,a.tombol),ma()],bagian:it,css:a=>`${Da(a)}${et(a)}`,sesudah:(a,n)=>{n.gerak&&(a.querySelector(".tu-sampul")&&La(a,n,{hemat:aa()==="hemat"}),rt(a,n),aa()!=="hemat"&&(Ma(a,n,"[data-kd-foto-tahan]","[data-kd-teks]","kd-tunggu",ot),ja(a,n)))},durasiBuka:Math.round((T.tunda+T.lama)*1e3),porsiSambung:.3}}const V={atas:92,bawah:40},dt="dahan-galeri";function pt(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","kiri"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function lt(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=I,r=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,o=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(138,78,51,.55),0 18px 30px -20px rgba(60,40,20,.45)`,g=a.bingkai,p=g.w/g.ukuran[0],u=l(g.ukuran[1]*p),b={x:l(g.lubang.x*p),y:l(g.lubang.y*p),w:l(g.lubang.w*p),h:l(g.lubang.h*p)},m=a.penutup,x=sa(m.lubang,m.ukuran[0],(360-m.w)/2,m.atas,m.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${I(a.motif)} 0 0/48px 48px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${n}){background:${i.latar}}
${t}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(138,78,51,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${V.atas}px;padding-bottom:${V.bawah}px;text-shadow:none}
${t}::before{display:none}
/* d214 p2: panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi (benda bawah/tengah naik ke kepala). */
${t}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${t} .sd-lk-pita{display:none!important}
${t} .sd-lb{color:${i.aksen}}
${t} .sd-h2,${t} .sd-nm,${t} .sd-org-n{color:${i.tinta}}
${t} .sd-bd,${t} .sd-it{color:${i.tintaLembut}}
${t} .sd-kp>svg{display:none}
${t} .sd-kp::before{${r};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.latar};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(138,78,51,.18),0 8px 16px -10px rgba(60,40,20,.45)}
${t} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(138,78,51,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${r};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.emas}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${g.w}px;height:${u}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(g.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${l(b.x-1.5)}px;top:${l(b.y-1.5)}px;width:${l(b.w+3)}px;height:${l(b.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${F(g.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${o};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${o};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${t} .sd-hm-b span{opacity:1}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${o}}
${t} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${t} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${t}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${t}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(138,78,51,.2))}
${t}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${t}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 3px ${i.emas}}
${t}[data-bagian=cerita] .sd-bbk::after,${t}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${n} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${n} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${n} .gm-berat::before,${n} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${e(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${n} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${n} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${t}[data-bagian=galeri]{padding-top:${V.atas-74}px}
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
${t}[data-bagian=rsvp] .sd-form{${o};padding:24px 18px 22px;margin-top:20px;text-align:left}
${t}[data-bagian=rsvp] .sd-in{background:rgba(255,255,255,.5);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(138,78,51,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${t}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.latar}}
${t}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${t}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${t}[data-bagian=amplop] .sd-rek{${o};padding:24px 18px 20px}
${t}[data-bagian=amplop] .sd-rek::before,${t}[data-bagian=amplop] .sd-rek::after{display:none}
${t}[data-bagian=amplop] .sd-kado{${o};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${t}[data-bagian=penutup]{padding-bottom:${m.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${m.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${m.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-m.w)/2}px;top:${m.atas}px;width:${m.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${m.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${l(x.x-1.5)}px;top:${l(x.y-1.5)}px;width:${l(x.w+3)}px;height:${l(x.h+3)}px;clip-path:${F(m.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${l(m.tinggi-x.y-x.h-1.5)}px;width:${l(x.w+3)}px;height:${l(x.h+3)}px;max-width:none;margin:0 0 0 ${l(x.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${F(m.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function kt(a){const n={id:a.id,bagian:pt(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>lt(a,e)+(a.panggung?`
${Ra(e,a.panggung)}`:"")},t=a.latarCss.map(e=>B(e));return{badan:n,latar:t,pasang:e=>{const r=Ua(e,n),o={rata:"tengah",lapis:[{d:"tengah",isi:t.map(p=>({g:p,x:0,y:0,w:0}))}]},g={...n,bagian:{},cadangan:[o,...Object.values(n.bagian).filter(p=>!!p),...n.cadangan]};return{...r,bagian:(p,u,b)=>{r.bagian?.(p,u,b),ut(a,p,u)},sesudah:(p,u)=>{Ba(n,p),u.gerak&&Ga(g,u),e.sesudah?.(p,u),a.panggung&&_a(p,a.panggung,u);const b=p.querySelector(".tu-isi");b&&Ta(b,{gerak:u.gerak,padaBersih:u.padaBersih,akarGulir:ca(u.opsi).akarPengamat})}}}}}function ut(a,n,t,i){if(n==="galeri"&&t.prepend(s("i",{class:"gm-berat","data-gm-berat":dt,"aria-hidden":"true"})),n==="penutup"){const e=s("div",{class:"gm-pn-bawah","aria-hidden":"true"},s("div",{class:"gm-pn-d"},s("i",{class:"gm-pn-isi"}))),r=s("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},s("div",{class:"gm-pn-d"},s("i",{class:`gm-pn-g ${A(a.penutup.g)}`})));t.prepend(e,r)}}const L=(a,n,t,i,e=18)=>d(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05,k:"kd-tali",v:`--t:${i+4}px`}),Q=(a,n,t)=>d(n,a==="kiri"?20:0,t,22,{...a==="kanan"?{kanan:20}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.4}),gt={ayat:[L("kanan","delima-7",18,14)],mempelai:[L("kiri","delima-1",20,8)],acara:[L("kiri","delima-4",18,10)],hitungMundur:[Q("kanan","kupu-a",30)],cerita:[L("kanan","dahan-c",16,12)],galeri:[],rsvp:[L("kiri","delima-5",18,12)],amplop:[Q("kanan","kupu-b",34)],penutup:[L("kanan","delima-2",24,10),d("semak-a",10,0,44,{bawah:-6,masuk:"bangkit",a:.4,l:7}),d("kendi-a",0,0,30,{kanan:18,bawah:-4,masuk:"bangkit"})]},mt=[d("kelopak",0,0,34,{kanan:-4,bawah:-10,masuk:"jatuh",o:"50% 50%"})],C=(a,n)=>D(a,n),G=(a,n,t,i,e,r={})=>({isi:I(a),x:n,y:t,w:i,h:C(a,i),k:e,masuk:"bawah",...r}),N=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},$=(a,n,t,i,e={})=>{const r=N(n);return G(a,r.x,t,i,1,{...r.kanan!==void 0?{kanan:r.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.72",...e})},f=(a,n,t,i)=>{const e=N(n);return G(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},E=(a,n,t,i)=>{const e=N(n),r=a.startsWith("kupu");return G(a,e.x,0,i,r?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:r?"tumbuh":"jatuh",hidup:r?"kepak":"ayun"})},w=(a,n,t)=>{const i=N(n);return G(a,i.x,-l(C(a,t)*.45),t,3,{dari:"bawah",...i.kanan!==void 0?{kanan:i.kanan}:{},masuk:"tumbuh"})},y=(a,n,t,i)=>{const e=N(n),r=e.kanan===void 0;return G(a,e.x,t,i,4,{...r?{}:{kanan:e.kanan},masuk:r?"kiri":"kanan",cermin:a.startsWith("tekukur")&&!r,hidup:"kepak"})},bt={...Ka,tembus:!0,kepala:".sd-kp",dunia:[{isi:I("tiang"),x:-8,y:-40,w:34,h:C("tiang",34),jarak:-110},{isi:I("tiang"),x:0,kanan:-8,y:-40,w:34,h:C("tiang",34),jarak:-110}],bagian:{ayat:[$("pohon-c",{x:2},-6,60),f("delima-9",{kanan:40},-2,44),w("kendi-b",{x:12},34),y("kupu-b",{kanan:96},52,20)],mempelai:[E("delima-6",{x:32},28,20),E("kupu-c",{kanan:34},52,18),E("delima-8",{kanan:34},76,20),$("ceruk",{kanan:6},-30,60),f("delima-3",{x:52},12,40),w("semak-a",{kanan:12},52),y("tekukur-a",{x:54},46,38)],acara:[E("delima-7",{kanan:4},44,18),E("kupu-a",{kanan:4},74,18),$("pohon-b",{kanan:0},6,50),f("dahan-c",{kanan:40},6,22),w("kendi-c",{x:12},30),y("kupu-c",{kanan:70},60,22)],hitungMundur:[$("pohon-a",{x:0},-60,26,{dari:"bawah"}),f("delima-2",{kanan:40},-2,40),w("kendi-a",{kanan:18},36),y("tekukur-c",{x:80},34,40)],cerita:[E("delima-1",{kanan:30},50,20),$("ceruk",{x:4},-28,50),f("delima-4",{kanan:58},4,26),w("semak-b",{kanan:10},60),y("kupu-b",{x:84},56,20)],galeri:[$("pohon-c",{x:0},-80,46,{dari:"bawah"}),f("dahan-b",{kanan:118},8,22),w("pancur",{kanan:6},60),y("tekukur-a",{x:8},24,38)],rsvp:[E("delima-7",{kanan:6},40,18),E("kupu-c",{x:6},70,18),$("pohon-a",{kanan:2},-16,56),f("delima-5",{x:48},-4,30),w("kendi-b",{x:14},34),y("kupu-a",{kanan:80},50,22)],amplop:[$("ceruk",{x:4},-30,58),f("delima-8",{kanan:60},6,24),w("kendi-c",{x:12},30),y("tekukur-c",{kanan:66},40,40)],penutup:[$("pohon-b",{x:0},-30,70),f("delima-6",{kanan:50},-4,22),w("semak-b",{x:50},56),y("tekukur-a",{kanan:88},40,36)]}},ra=420,ct={id:"islami-kebun-delima",warna:{latar:z.plester,kartu:z.kartu,kartu2:"#EADDC4",emas:z.sinopia,aksen:z.delima,tinta:z.gelap,tintaLembut:z.verdaccio,gelap:z.gelap},tanda:{g:"tanda",w:18,h:20},tepi:gt,cadangan:[[Q("kiri","kupu-b",20)],[L("kanan","delima-7",18,14)]],kakiGaleri:mt,berat:{g:"b-pemisah",w:ra,h:D("b-pemisah",ra),kiri:-30},bingkai:{g:"b-bingkai",ukuran:j["b-bingkai"],lubang:H["b-bingkai"],w:220},penutup:{g:"b-jendela",ukuran:j["b-jendela"],lubang:H["b-jendela"],w:170,tinggi:l(D("b-jendela",170)+6),atas:0},latarCss:["tanda","b-pemisah","b-bingkai","b-jendela","motif","tiang","ceruk"],motif:"motif",panggung:bt},ht=kt(ct),c=(a,n,t,i,e,r,o,g={})=>({gbr:B(a),...n,atas:t,lebar:i,tinggi:D(a,i),lapis:e,asal:r,pangkal:o,...g}),xt=(()=>{const a={nama:"kd-tandan-kupu",benda:[c("delima-6",{kiri:14},-60,22,"belakang","atas","50% 0%"),c("kupu-a",{kanan:150},-18,14,"depan","kiri","50% 50%"),c("kelopak",{kiri:186},-14,14,"depan","atas","50% 50%",{putar:14}),c("semak-a",{kanan:-6},-50,50,"depan","kanan","100% 100%")]},n={nama:"kd-dahan-kendi",benda:[c("dahan-c",{kiri:8},-58,24,"belakang","atas","50% 0%"),c("kupu-b",{kiri:150},-16,14,"depan","atas","50% 50%",{putar:-12}),c("delima-7",{kanan:130},-22,12,"depan","bawah","50% 0%"),c("kendi-b",{kanan:8},-46,36,"depan","bawah","50% 100%",{tepi:!0})]},t={nama:"kd-kendi-tekukur",benda:[c("kendi-a",{kiri:8},-44,34,"belakang","bawah","50% 100%"),c("kupu-c",{kanan:26},-34,20,"depan","kanan","50% 50%"),c("kelopak",{kiri:120},-14,12,"depan","atas","50% 50%"),c("tekukur-a",{kanan:-6},-40,50,"depan","bawah","50% 100%")]};return[a,n,t,xa(a)]})();$a("islami-kebun-delima",xt);const $t="islami-kebun-delima",ft={id:$t,nama:"Kebun Delima",rak:"islami",keluarga:"islami",deskripsi:"Lukisan fresko di atas plester: pergola kayu bersulur, tandan delima bergantung, tekukur di lengkungnya. Diketuk, sulur tersibak dan kita masuk ke kebun; foto kalian di bingkai lengkung yang digantung.",palet:{kertas:"#EFE4CE",kertas2:"#F6EEDD",tinta:"#262C1F",aksen:"#A8323A",aksen2:"#8A4E33"},huruf:"pinyon-cormorant",sampul:"tengah",pola:"foto-kaca",bingkai:"lengkung",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},Kt=[ba(ft,ht.pasang(st()))];export{$t as ID_DELIMA,Kt as MODUL_DELIMA,ft as RESEP_DELIMA};
