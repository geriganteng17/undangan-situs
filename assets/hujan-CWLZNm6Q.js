import{b as ya}from"./mesin-Zdxs3-2w.js";import{e as u,aU as wa}from"./index-CBs_ZQOc.js";import{m as sa,P as Aa,E as va,F as za}from"./warna-D9pcXUEU.js";import{b as Sa,u as _a,k as Ea,d as Ua}from"./kamera-satu-BffufsTY.js";import{p as Ha,c as Na}from"./intro-lapis-a4hkok4f.js";import{b as Ta,p as La,c as Ia,g as Ba}from"./hidup-ABQHki1U.js";import{l as ha,R as d,p as Da,t as Y}from"./bersama-CXutVqKC.js";import{a as Ra,c as Ka,G as Ga}from"./panggung-gulir-BJ2nCYoB.js";import{p as Ma}from"./muat-malas-fxtUI0P1.js";import{d as Pa,t as Oa,p as Ja}from"./badan-Cu7gIF5m.js";import"./galeri-ragam-D2HFg1s0.js";import"./lukis-EcZF4QUF.js";import"./benda-DTz2zRMM.js";import"./pustaka-teks-CkTAgfbt.js";const U={"b-bingkai":[240,300],"b-jendela":[240,280],"b-pita-a":[420,70],"b-pita-b":[420,90],"b-pita-c":[420,86],"daun-a":[60,130],"daun-b":[50,140],"daun-c":[64,110],"h-latar":[520,1100],"h-masjid":[170,150],"h-payung":[480,470],"hujan-a":[96,384],"hujan-b":[96,384],"hujan-c":[96,384],katak:[40,32],"lampu-a":[20,140],"lampu-b":[40,150],"lampu-c":[20,60],motif:[48,48],papan:[300,130],"payung-a":[38,96],"payung-b":[38,96],"payung-c":[38,96],"pita-lantai":[840,180],"pita-pagar":[520,120],"pohon-a":[110,190],"pohon-b":[100,210],"pohon-c":[100,150],"pot-a":[40,56],"pot-b":[44,50],"pot-c":[36,62],"rumpun-a":[50,34],"rumpun-b":[60,40],"rumpun-c":[40,30],"s-atap":[410,120],"s-serambi":[270,210],"s-tiang":[100,760],tanda:[20,24],"tepi-ka":[40,900],"tepi-ki":[40,900],"tetes-a":[12,20],"tetes-b":[22,22],"tetes-c":[14,30]},X={"h-payung":{x:132,y:176,w:216,h:264,poli:[[0,100],[0,8.3],[6.3,6.7],[12.5,5.1],[18.8,3.7],[25,2.4],[31.3,1.4],[37.5,.6],[43.8,.2],[50,0],[56.3,.2],[62.5,.6],[68.8,1.4],[75,2.4],[81.3,3.7],[87.5,5.1],[93.8,6.7],[100,8.3],[100,100]]},"b-bingkai":{x:46,y:76,w:148,h:178,poli:[[0,100],[0,25.8],[1,20.7],[3.8,15.9],[8.4,11.5],[14.6,7.5],[22.2,4.3],[30.9,2],[40.2,.5],[50,0],[59.8,.5],[69.1,2],[77.8,4.3],[85.4,7.5],[91.6,11.5],[96.2,15.9],[99,20.7],[100,25.8],[100,100]]},"b-jendela":{x:84,y:96,w:72,h:128,poli:[[0,100],[0,15.6],[1.7,11.6],[6.7,7.8],[14.6,4.6],[25,2.1],[37.1,.5],[50,0],[62.9,.5],[75,2.1],[85.4,4.6],[93.3,7.8],[98.3,11.6],[100,15.6],[100,100]]}},Fa="/",O=a=>`tema/aset/hujan/unik/${a}.svg`,k=a=>`url("${Fa}${O(a)}")`,P=a=>Ta(O(a)),E=(a,n)=>d(n*U[a][1]/U[a][0]);function Ca(a){return Object.entries(U).map(([n,[t,i]])=>`${a} .${P(n)}{background-image:${k(n)};aspect-ratio:${t}/${i}}`).join(`
`)}const l=(a,n,t,i,e={})=>({g:O(a),x:n,y:t,w:i,masuk:"bangkit",a:0,...e}),Ya=a=>/([a-z0-9-]+)\.svg$/.exec(a.g)?.[1]??"",Wa=a=>E(Ya(a),a.w),B=(a,n,t,i,e,s=0,o={})=>l(a,n,t,i,{o:"50% 100%",a:.6,l:e,d:s,...o}),K=(a,n,t,i,e,s=0,o={})=>l(a,n,t,i,{o:"50% 0%",a:1.6,l:e,d:s,...o}),G=(a,n,t,i,e,s=0)=>l(a,n,t,i,{o:"50% 0%",a:2.4,l:e,d:s}),A={kertas:"#E8E4D8",tinta:"#1F2C40",hujan:"#7E98AE",kunyit:"#E2A83A",kartu:"#F3F0E7",tintaRedup:"#3D4A60"},ta={tunda:.2,lama:2.9,lengkung:"cubic-bezier(.36,.06,.64,.96)"},Xa=360,L={x:-60,y:110,w:480},C=ha(X["h-payung"],U["h-payung"][0],L.x,L.y,L.w),v={x:d(C.x-1.5),y:d(C.y-1.5),w:d(C.w+3),h:d(C.h+3)},q={x:-80,y:-190,w:520},S=548,I=[{nama:"latar",geser:30,isi:[l("h-latar",q.x,q.y,q.w)]},{nama:"jauh",geser:60,isi:[l("h-masjid",-34,300,150),B("pohon-b",300,250,60,9.6,-2),B("pohon-a",248,318,56,10)]},{nama:"jauh2",geser:86,isi:[l("pita-pagar",-80,420,520)]},{nama:"tengah",geser:116,isi:[B("pohon-a",-40,330,100,10.4,-1),B("pohon-c",278,370,96,9,-3),l("lampu-a",52,404,20),l("lampu-b",296,400,38),l("lampu-c",8,488,18)]},{nama:"payung",geser:150,isi:[l("h-payung",L.x,L.y,L.w)]},{nama:"depan",geser:172,isi:[l("pot-a",2,S-56,40),l("payung-a",36,S-92,36),l("pot-c",320,S-62,36),l("payung-b",294,S-92,36),l("katak",262,S-22,28),B("rumpun-b",330,S-30,44,7.4)]},{nama:"dekat",geser:250,isi:[K("daun-a",-10,-10,54,7.4,0),K("daun-c",40,-14,44,8.2,-1),K("daun-b",0,-8,40,6.8,-2,{kanan:-4}),K("daun-a",0,-20,40,7.8,-1,{kanan:40}),G("tetes-a",120,30,10,3.2),G("tetes-b",250,56,16,3.8,-1),G("tetes-c",196,20,10,3.4,-2),G("tetes-a",90,120,8,4,-1)]}],ra=a=>`translate3d(0,-${a.geser}px,0)`,Va=(()=>{const a=d(Xa*1.25)+12,n=U["pita-lantai"][0];return{naik:I.find(t=>t.nama==="payung").geser,turun:720-S+28,sampul:a,lebar:n,y:S,h:U["pita-lantai"][1]}})(),na=[{g:"hujan-a",lama:1.4,z:1},{g:"hujan-b",lama:1,z:5},{g:"hujan-c",lama:.75,z:6}],Za={w:96,h:384},ma={atap:[l("s-atap",-20,-16,410,{o:"50% 0%",a:.2,l:12}),K("daun-c",300,-10,50,7.2,-1)],tiang:[l("s-tiang",-26,-24,100,{o:"0% 50%",a:.3,l:11}),G("tetes-b",96,210,14,3.6,-1)],serambi:[l("s-serambi",-30,520,270,{o:"30% 100%",a:.2,l:9})]},qa=a=>{const n=a.kanan!==void 0?360-a.kanan-a.w:a.x;return{x0:n,x1:n+a.w,y0:a.y,y1:a.y+Wa(a)}},Qa=a=>ma[a].map(qa),pa=["tetes-a","tetes-c","tetes-b","tetes-a","tetes-c"];function ca(a,n,t){const i=[];let e=n;const s=()=>(e=(e*9301+49297)%233280,e/233280);for(let o=0;o<a;o++)i.push({g:pa[o%pa.length],x:Math.round(t.x0+s()*(t.x1-t.x0)),y:Math.round(t.y0+s()*(t.y1-t.y0)),w:Math.round(7+s()*6),l:Math.round((2.6+s()*1.8)*10)/10,t:-Math.round(s()*30)/10});return i}const ea=a=>({x0:a.x,x1:a.x+a.w,y0:a.y,y1:a.y+E(a.g,a.w)}),x={x:50,w:260,y:448,h:100},da={w:220},M={x0:x.x-20,x1:x.x+x.w+20,y0:x.y-16,y1:x.y+x.h+16},ua=Math.round((720-M.y0)*1.5),at=1.6,D={judul:[0,ua],kaki:[0,Math.round(ua*at)],skala:1.12},_={x:180,y:300},Q=(()=>{const a=I.find(n=>n.nama==="payung").geser;return{x:v.x,y:v.y-a,w:v.w,h:v.h+a}})(),tt=(a,n)=>a.x1>M.x0-n&&a.x0<M.x1+n&&a.y1>M.y0-n&&a.y0<M.y1+n,ba=ca(600,29,{x0:6,x1:346,y0:112,y1:540}).filter(a=>{const n=ea(a);return(n.x1<Q.x-8||n.x0>Q.x+Q.w+8)&&!tt(n,6)}),ga=[...ba.filter(a=>a.x+a.w/2<_.x).slice(0,6),...ba.filter(a=>a.x+a.w/2>=_.x).slice(0,6)],ka={ki:ga.filter(a=>a.x+a.w/2<_.x),ka:ga.filter(a=>a.x+a.w/2>=_.x)},V=["atap","tiang","tetes-ki","tetes-ka","serambi"],$a=a=>a==="tetes-ki"||a==="tetes-ka",nt=a=>$a(a)?ka[a==="tetes-ki"?"ki":"ka"].map(ea):Qa(a),R=a=>Math.round(800*(1-1/a)),oa={atap:{z:0,maju:R(1.6),arah:[0,-1]},tiang:{z:0,maju:R(1.8),arah:[-.55,1]},"tetes-ki":{z:0,maju:R(1.7),arah:[-.22,1]},"tetes-ka":{z:0,maju:R(1.7),arah:[.22,1]},serambi:{z:0,maju:R(2),arah:[-.3,1]}},ia={atap:[300,30],tiang:[40,380],"tetes-ki":[_.x,_.y],"tetes-ka":[_.x,_.y],serambi:[110,620]},la=1.5,it=Object.fromEntries(V.map(a=>{const n=Sa(nt(a),oa[a],ia[a]);return[a,a==="serambi"?[Math.round(n[0]*la),Math.round(n[1]*la)]:n]})),et=.88,ot=a=>Ea(`hjb-k-${a}`,{...oa[a],geser:it[a]},{pudarMulai:et,terbaca:Ua}),st="cubic-bezier(.25,.1,.75,.9)",Z={latar:0,jauh:.05,jauh2:.1,tengah:.16,payung:.22,"pita-h":.26,depan:.3,dekat:.36,pita:.42,atap:.5,tiang:.58,"tetes-ki":.66,"tetes-ka":.66,serambi:.76},xa=(a,n)=>{const t=Ba(a,n,!0);return t.setAttribute("data-fu-tetap",""),t},H={x:50,w:260,y:576,h:108},fa=a=>{const n=u("i",{class:`hjb-pita hjb-pita-${a}`,"aria-hidden":"true"});return a==="h"&&n.setAttribute("data-z",String(Z["pita-h"])),n},rt=a=>u("i",{class:`hjb-hujan hjb-hujan-${a}`,"data-hjb-hujan":String(a),"aria-hidden":"true"}),pt=ca(30,41,{x0:12,x1:336,y0:30,y1:540}).filter(a=>{const n=ea(a),t=v;return n.y1<H.y-12&&(n.x1<t.x-12||n.x0>t.x+t.w+12||n.y1<t.y-12||n.y0>t.y+t.h+12)}).slice(0,10);function ja(a,n){return u("div",{class:`hjb-serpih ${n}`,"aria-hidden":"true"},...a.map(t=>u("i",{class:P(t.g),style:`left:${t.x}px;top:${t.y}px;width:${t.w}px;--l:${t.l}s;--d:${t.t}s`})))}function dt(a,n){const t=u("div",{class:`hjb-d hjb-d-${a.nama}`,"data-hjb-dunia":a.nama,"data-z":String(Z[a.nama]),"aria-hidden":a.nama==="payung"?"false":"true"});return a.nama==="payung"&&n&&t.append(u("div",{class:"hjb-bingkai"},n)),t.append(xa(`hjb-g hjb-g-${a.nama}`,a.isi)),a.nama==="dekat"&&t.append(ja(pt,"hjb-serpih-h")),t}function ut(a){a.classList.add("hjb-hero");const n=a.querySelector(":scope > .sd-hero-foto"),t=!!n&&!n.querySelector(".tu-foto-kosong"),i=u("div",{class:"hjb-h-teks","data-hjb-teks":""});for(const p of[...a.children])if(!(p===n||p.classList.contains("sd-lk")||p.classList.contains("sd-ptk"))){if(!n&&p.querySelector(":scope > .sd-mk")){p.remove();continue}i.append(p)}const e=n&&t?u("div",{class:"hjb-foto","data-hjb-foto":""},n):u("div",{class:"hjb-foto hjb-foto--kosong","aria-hidden":"true"},u("i",{class:`hjb-foto-hias ${P("payung-a")}`}),u("i",{class:`hjb-foto-hias2 ${P("payung-c")}`}));n&&!t&&n.remove();const s=I.map(p=>dt(p,e));s.splice(I.findIndex(p=>p.nama==="depan"),0,fa("h")),s.push(...na.map((p,h)=>rt(h)));const o=u("div",{class:"hjb-panggung gu-lewati"},...s,i);a.prepend(u("div",{class:"hjb-klip"},o),u("i",{class:"hjb-ruang","aria-hidden":"true"}))}function bt(a,n,t){a==="sampul"&&ut(n)}function gt(a){const n=`${a}.sd-m1`,t=ta,i=`${t.lama}s ${t.lengkung} ${t.tunda}s both`,e=`${t.lama}s ${st} ${t.tunda}s both`,s=Aa,o=A,p=(r,c)=>`content:"";position:absolute;left:-${r}px;right:-${r}px;top:-${c}px;bottom:-${c}px;z-index:-1;pointer-events:none;background:${k("papan")} 0 0/100% 100% no-repeat`,h={latar:0,jauh:2,jauh2:3,tengah:4,payung:7,depan:9,dekat:10},m={atap:9,tiang:10,"tetes-ki":10,"tetes-ka":10,serambi:11},b=Va,g=Za;return`
${Ca(a)}
${a}{background:${o.kertas}}
${a} .sd-isi{background:${o.kertas}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* sisa resep pembuka (cincin dari tombol / bingkai garis): tidak dipakai, bukaan = kamera melangkah ke halaman */
${a} .sd-rip,${a} .sd-bk-g{display:none!important}
${a} .sd-dan{color:${o.tinta}!important}
/* ---------- sampul: tembus pandang (dunia = milik halaman pertama, terlihat lebih tinggi dari tempatnya) */
${a} .fu-cv{background:transparent!important}
${a} .hjb-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none}
${a} .hjb-l>.hjb-isi{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform}
${a} .hjb-l>.hjb-isi>.fu-grup{position:absolute;left:0;top:0;width:360px;height:720px}
${V.map(r=>`${a} .hjb-l-${r}{z-index:${m[r]}}`).join("")}
/* tetes serpih: berayun turun-naik pelan (transform saja), jeda di luar layar */
${a} .hjb-serpih{position:absolute;left:0;top:0;width:360px;height:720px;pointer-events:none}
${a} .hjb-serpih i{position:absolute;display:block;background-size:100% 100%;background-repeat:no-repeat;animation:hjb-percik var(--l,3s) ease-in-out var(--d,0s) infinite}
@keyframes hjb-percik{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(1px,9px,0)}}
${a} .hjb-diam i{animation-play-state:paused}
${a} .hjb-l-pita{z-index:8}
${a} .hjb-teks{position:absolute;left:${x.x}px;width:${x.w}px;top:auto;bottom:max(${720-x.y-x.h}px,calc(${s} + 170px));height:${x.h}px;z-index:12;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.tinta}}
${a} .hjb-teks::before{${p(20,16)}}
${a} .hjb-teks .sd-lb{color:${o.tinta};letter-spacing:.3em}
${a} .hjb-teks .sd-nm{margin-top:2px;font-size:34px;line-height:1.04;color:${o.tinta};max-width:100%}
${a} .hjb-teks .sd-nm span{font-size:inherit}
${a} .hjb-teks .sd-cv-tgl{margin-top:4px;color:${o.tinta}}
/* kaki Kepada: papan kayu kertas (gambar), bukan kartu putih */
${a} .hjb-kaki{position:absolute;left:50%;bottom:max(24px,calc(${s} + 22px));width:${da.w}px;margin-left:-${da.w/2}px;z-index:13;display:flex;flex-direction:column;align-items:center;text-align:center;color:${o.tinta};padding:14px 0 14px}
${a} .hjb-kaki::before{${p(14,0)}}
${a} .hjb-kaki .sd-lb{color:${o.tinta}}
${a} .hjb-kaki .sd-btn{margin-top:8px;background:${o.tinta};border-color:${o.tinta};color:${o.kertas};border-radius:20px;text-shadow:none;box-shadow:0 3px 0 ${o.kunyit}}
/* ---------- BUKAAN: SATU kamera NAIK (semua lapis + tulisan JATUH searah hujan). Dunia + pita = turun 2D datar; lapis serambi DEKAT + tetes maju 3D
   melewati kamera (ronde 2, mesin kamera-satu, lintasan terbaca): membesar di pangkalnya selagi masih di layar, di KELUAR_3D
   tempo semua kotak di luar layar dengan opacity 1, pudar hanya sesudah itu (tidak terlihat). */
${V.map(r=>`${ot(r)}
${a} .hjb-l-${r}>.hjb-isi{transform:${_a(oa[r].z)};transform-origin:${ia[r][0]}px ${ia[r][1]}px}
${n} .hjb-l-${r}>.hjb-isi{animation:hjb-k-${r} ${e}}`).join(`
`)}
@keyframes hjb-k-teks{to{transform:translate3d(${D.judul[0]}px,${D.judul[1]}px,0) scale(${D.skala})}}
@keyframes hjb-k-kaki{to{transform:translate3d(${D.kaki[0]}px,${D.kaki[1]}px,0)}}
${n} .hjb-teks{animation:hjb-k-teks ${i}}
${n} .hjb-kaki{animation:hjb-k-kaki ${i}}
${n} .hjb-teks,${n} .hjb-kaki{pointer-events:none}
${I.map(r=>`@keyframes hjb-masuk-${r.nama}{from{transform:${ra(r)}}}
${n} .hjb-d-${r.nama}{animation:hjb-masuk-${r.nama} ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .hjb-d-${r.nama}{transform:${ra(r)}}`).join(`
`)}
${a}:has(.tu-sampul):not(.sd-m1) .hjb-h-teks{visibility:hidden}
/* PITA LANTAI: potongan sampul (bg 0, lantai serambi) turun keluar bawah; lanjutan halaman 1 (bg -${b.sampul}px, lantai
   halaman) sudah terlihat ${b.naik}px di atas tempatnya dan turun bersama payung. Lengkung SAMA. */
${a} .hjb-pita{position:absolute;display:block;pointer-events:none;background-image:${k("pita-lantai")};background-repeat:no-repeat;background-size:${b.lebar}px ${b.h}px}
${a} .hjb-pita-s{left:-12px;top:${b.y}px;width:${b.sampul}px;height:${b.h}px;background-position:0 0}
${a} .hjb-pita-h{left:0;top:${b.y}px;width:${b.lebar-b.sampul}px;height:${b.h}px;background-position:-${b.sampul}px 0;z-index:8}
@keyframes hjb-k-pita{to{transform:translate3d(0,${b.turun}px,0)}}
@keyframes hjb-datang-pita{from{transform:translate3d(0,-${b.naik}px,0)}}
${n} .hjb-l-pita>.hjb-isi{animation:hjb-k-pita ${i}}
${n} .hjb-pita-h{animation:hjb-datang-pita ${i}}
${a}:has(.tu-sampul):not(.sd-m1) .hjb-pita-h{transform:translate3d(0,-${b.naik}px,0)}
/* HUJAN: ubin garis miring bergeser satu ubin per putaran (transform saja, tanpa jahitan, tanpa pudar) */
${a} .hjb-hujan{position:absolute;left:0;top:-${g.h}px;width:${360+g.w*2}px;height:${720+g.h*2}px;pointer-events:none;background-repeat:repeat;background-size:${g.w}px ${g.h}px;will-change:transform}
${na.map((r,c)=>`${a} .hjb-hujan-${c}{background-image:${k(r.g)};z-index:${r.z}}`).join(`
`)}
@keyframes hjb-hujan{to{transform:translate3d(-${g.w}px,${g.h}px,0)}}
${na.map((r,c)=>`${a} .hjb-hujan-${c}{animation:hjb-hujan ${r.lama}s linear infinite}`).join(`
`)}
/* ---------- halaman pertama */
${a} .hjb-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:${o.kertas}}
${a} .hjb-hero>.hjb-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .hjb-hero>.hjb-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .hjb-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%;overflow:hidden}
${a} .hjb-d{position:absolute;left:0;top:0;width:360px;height:720px;will-change:transform;pointer-events:none}
${I.map(r=>`${a} .hjb-d-${r.nama}{z-index:${h[r.nama]}}`).join("")}
${a} .hjb-d-payung>.fu-grup{z-index:1}
/* FOTO DI BAWAH PAYUNG: foto = lapis sendiri DI BAWAH gambar payung; kotak foto = kotak lubang + 1,5 px (pusat sama) */
${a} .hjb-bingkai{pointer-events:auto;position:absolute;left:${v.x}px;top:${v.y}px;width:${v.w}px;height:${v.h}px;z-index:0;overflow:hidden;isolation:isolate;clip-path:${Y(X["h-payung"])};background:${o.kertas}}
${a} .hjb-foto{position:absolute;inset:0;overflow:hidden}
${a} .hjb-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${o.kertas};opacity:1!important;transform:none!important;transition:none!important}
${a} .hjb-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .hjb-foto .sd-fr>img,${a} .hjb-foto .sd-fr>svg{object-position:50% 30%}
${a} .hjb-foto--kosong{background:${o.kertas}}
${a} .hjb-foto-hias{position:absolute;left:24%;top:30%;width:22%;display:block;background-size:100% 100%}
${a} .hjb-foto-hias2{position:absolute;left:54%;top:34%;width:20%;display:block;background-size:100% 100%}
${a} .hjb-tunggu{opacity:0}
${a} .hjb-h-teks{position:absolute;left:${H.x}px;width:${H.w}px;bottom:max(${720-H.y-H.h}px,calc(${s} + 28px));min-height:${H.h}px;z-index:12;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${o.tinta}}
${a} .hjb-h-teks::before{${p(22,10)}}
${a} .hjb-h-teks .sd-lb{color:${o.tinta};letter-spacing:.26em}
${a} .hjb-h-teks .sd-lebar{max-width:100%}
${a} .hjb-h-teks .sd-nm{margin-top:2px;font-size:30px;line-height:1.04;color:${o.tinta};max-width:100%}
${a} .hjb-h-teks .sd-nm span{font-size:inherit}
${a} .hjb-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .hjb-h-teks .sd-hero-tgl{margin-top:4px;padding:0;border:0;color:${o.tinta}}
${Na(a)}
@media (prefers-reduced-motion:reduce){${a} .hjb-d,${a} .hjb-l>.hjb-isi,${a} .hjb-teks,${a} .hjb-kaki,${a} .hjb-pita-h,${a} .hjb-hujan,${a} .hjb-serpih i{animation:none!important}${a} .hjb-tunggu{opacity:1}}`}const lt={foto:.5,teks:.84};function ht(a){const n=$a(a)?ja(ka[a==="tetes-ki"?"ki":"ka"],"hjb-serpih-s"):xa(`hjb-g hjb-g-s-${a}`,ma[a]);return u("div",{class:`hjb-l hjb-l-${a}`,"data-lapis":a,"data-z":String(Z[a]),"aria-hidden":"true"},u("div",{class:"hjb-isi"},n))}function mt(a,n){if(typeof IntersectionObserver!="function")return;const t=new IntersectionObserver(i=>{for(const e of i)e.target.classList.toggle("hjb-diam",!e.isIntersecting)});for(const i of a.querySelectorAll(".hjb-serpih-h"))t.observe(i);n.padaBersih(()=>t.disconnect())}function ct(){return{susun:"hujan-berdua-serambi",sampul:a=>[...V.map(ht),u("div",{class:"hjb-l hjb-l-pita","data-lapis":"pita","data-z":String(Z.pita),"aria-hidden":"true"},u("div",{class:"hjb-isi"},fa("s"))),u("div",{class:"sd-cv-t hjb-teks"},a.label,a.nama(!1,22),a.tgl),u("div",{class:"hjb-kaki"},a.kepada,a.tombol)],bagian:bt,css:a=>`${Ia(a)}${gt(a)}`,sesudah:(a,n)=>{n.gerak&&(a.querySelector(".tu-sampul")&&Ha(a,n,{hemat:sa()==="hemat"}),mt(a,n),sa()!=="hemat"&&(Da(a,n,"[data-hjb-foto-tahan]","[data-hjb-teks]","hjb-tunggu",lt),La(a,n)))},durasiBuka:Math.round((ta.tunda+ta.lama)*1e3),porsiSambung:.3}}const aa={atas:92,bawah:40};function kt(a){const n=(t,i,e)=>({rata:i,...e?{foto:e}:{},lapis:[{d:"jauh",isi:a.tepi[t]??a.cadangan[0]}]});return{ayat:n("ayat","tengah"),mempelai:n("mempelai","tengah","bingkai"),acara:n("acara","tengah"),hitungMundur:n("hitungMundur","tengah"),cerita:n("cerita","tengah"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:n("rsvp","tengah"),amplop:n("amplop","tengah"),penutup:n("penutup","tengah")}}function $t(a,n){const t=`${n} .tu-isi>.bd-s`,i=a.warna,e=k,s=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${e(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(${i.emas},${i.emas}) 0 50%/44px 2px no-repeat,linear-gradient(${i.emas},${i.emas}) 100% 50%/44px 2px no-repeat`,o=`background:${i.kartu};border:2px solid ${i.tinta};border-radius:14px;box-shadow:5px 5px 0 ${i.aksen}`,p=a.bingkai,h=p.w/p.ukuran[0],m=d(p.ukuran[1]*h),b={x:d(p.lubang.x*h),y:d(p.lubang.y*h),w:d(p.lubang.w*h),h:d(p.lubang.h*h)},g=a.penutup,r=ha(g.lubang,g.ukuran[0],(360-g.w)/2,g.atas,g.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${n} .sd-isi{background:${i.latar}${a.motif?` ${k(a.motif)} 0 0/48px 48px`:""}}
${t}{--a:${i.emas};--a2:${i.tinta};--gr:${i.emas};--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.tinta};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${aa.atas}px;padding-bottom:${aa.bawah}px;text-shadow:none}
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
${t} .sd-kp::before{${s};margin-bottom:14px}
${n} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${t} .sd-btn{background:${i.tinta};border-color:${i.tinta};color:${i.kartu};border-radius:20px;text-shadow:none;box-shadow:0 3px 0 ${i.aksen}}
${t} .sd-btn--tipis{background:${i.kartu};border:2px solid ${i.tinta};border-radius:20px;color:${i.tinta};box-shadow:0 3px 0 ${i.aksen}}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${t}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${t}[data-bagian=ayat] .sd-ay-k>svg,${t}[data-bagian=ayat] .sd-ay-q,${t}[data-bagian=ayat] .sd-ay-k::after{display:none}
${t}[data-bagian=ayat] .sd-ay-k::before{${s};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${t}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${t}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${t}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${t}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${t}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.tinta}}
${t}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${t} [data-badan-foto=bingkai]{position:relative;display:block;width:${p.w}px;height:${m}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${t} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(p.g)} 0 0/100% 100% no-repeat}
${t} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${d(b.x-1.5)}px;top:${d(b.y-1.5)}px;width:${d(b.w+3)}px;height:${d(b.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${Y(p.lubang)};z-index:0}
${t} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${t} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${t} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat poster berkontur tinta + bayang datar biru hujan, rata tengah */
${t}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${o};text-align:left;align-items:flex-start}
${t}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${i.tinta}!important}
${t}[data-bagian=acara] .sd-tglb{${o};padding:14px 18px 12px}
/* hitung mundur: foto LATAR selebar layar bertepi tinta tegas (penyela, tanpa pudar) + empat ubin plakat */
${t} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;border-top:3px solid ${i.tinta};border-bottom:3px solid ${i.tinta}}
${t} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${t} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${t} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${o}}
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
${a.pita.map(c=>`${t}[data-bagian=${c.bagian}]>.gm-berat{width:${c.w}px;height:${c.h}px;margin-left:${c.kiri}px;background-image:${e(c.g)}}${t}[data-bagian=${c.bagian}]{padding-top:${aa.atas-c.h+8}px}`).join(`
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
   (tanpa slot penutup) = pintu diisi dua payung bersandar, bukan jendela kosong; foto (z 1) menutupinya bila ada. */
${t}[data-bagian=penutup]{padding-bottom:${g.tinggi+24}px}
${t}[data-bagian=penutup]::before,${t}[data-bagian=penutup]::after{display:none!important}
${t}[data-bagian=penutup] .sd-mk{display:none}
${t}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${n} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${g.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${n} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${g.tinggi}px;margin-left:-180px}
${n} .gm-pn-g{position:absolute;display:block;left:${(360-g.w)/2}px;top:${g.atas}px;width:${g.w}px;background-size:100% 100%;background-repeat:no-repeat}
${n} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${g.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${n} .gm-pn-isi{position:absolute;left:${d(r.x-1.5)}px;top:${d(r.y-1.5)}px;width:${d(r.w+3)}px;height:${d(r.h+3)}px;clip-path:${Y(g.lubang)};background:${k("payung-a")} 30% 100%/auto 70% no-repeat,${k("payung-c")} 72% 100%/auto 64% no-repeat,${i.kartu2}}
${t} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${d(g.tinggi-r.y-r.h-1.5)}px;width:${d(r.w+3)}px;height:${d(r.h+3)}px;max-width:none;margin:0 0 0 ${d(r.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${Y(g.lubang)};background:${i.kartu}}
${t} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${n} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${t} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${t} .sd-dan{font-size:max(15px,.55em)!important}
${t}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${n} .tu-isi .tu-ics,${n} .tu-isi .tu-video-luar{font-size:14px}
${t} .sd-ig,${t} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${n} .bd-l .fu-kg{animation:none!important}}`}function xt(a){const n={id:a.id,bagian:kt(a),cadangan:a.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>$t(a,e)+(a.panggung?`
${Ka(e,a.panggung)}`:"")},t=a.latarCss.map(e=>O(e));return{badan:n,latar:t,pasang:e=>{const s=Pa(e,n),o={rata:"tengah",lapis:[{d:"tengah",isi:t.map(h=>({g:h,x:0,y:0,w:0}))}]},p={...n,bagian:{},cadangan:[o,...Object.values(n.bagian).filter(h=>!!h),...n.cadangan]};return{...s,bagian:(h,m,b)=>{s.bagian?.(h,m,b),ft(a,h,m)},sesudah:(h,m)=>{Oa(n,h),m.gerak&&Ja(p,m),e.sesudah?.(h,m),a.panggung&&Ra(h,a.panggung,m);const b=h.querySelector(".tu-isi");b&&Ma(b,{gerak:m.gerak,padaBersih:m.padaBersih,akarGulir:wa(m.opsi).akarPengamat})}}}}}function ft(a,n,t,i){if(a.pita.find(s=>s.bagian===n)&&t.prepend(u("i",{class:"gm-berat","data-gm-berat":`pita-${n}`,"aria-hidden":"true"})),n==="penutup"){const s=u("div",{class:"gm-pn-bawah","aria-hidden":"true"},u("div",{class:"gm-pn-d"},u("i",{class:"gm-pn-isi"}))),o=u("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},u("div",{class:"gm-pn-d"},u("i",{class:`gm-pn-g ${P(a.penutup.g)}`})));t.prepend(s,o)}}const W=(a,n,t,i,e=6)=>l(n,a==="kiri"?e:0,i,t,{...a==="kanan"?{kanan:e}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.2,d:-i*.05}),N=(a,n,t)=>l(n,a==="kiri"?8:0,t,n==="tetes-b"?16:10,{...a==="kanan"?{kanan:8}:{},masuk:"mekar",o:"50% 0%",a:2,l:3.4}),jt={ayat:[W("kanan","daun-b",20,0)],mempelai:[N("kiri","tetes-a",20)],acara:[W("kiri","daun-c",22,0)],hitungMundur:[N("kanan","tetes-b",30)],cerita:[W("kanan","daun-a",20,0)],galeri:[],rsvp:[N("kiri","tetes-c",24)],amplop:[N("kanan","tetes-a",34)],penutup:[N("kanan","tetes-b",18),l("rumpun-c",0,0,50,{kanan:30,bawah:6,masuk:"bangkit"})]},yt=[l("pot-b",0,0,30,{kanan:4,bawah:-6,masuk:"tumbuh",o:"50% 100%"})],T=(a,n)=>E(a,n),J=(a,n,t,i,e,s={})=>({isi:k(a),x:n,y:t,w:i,h:T(a,i),k:e,masuk:"bawah",...s}),F=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},f=(a,n,t,i,e={})=>{const s=F(n);return J(a,s.x,t,i,1,{...s.kanan!==void 0?{kanan:s.kanan,masuk:"kanan"}:{masuk:"kiri"},...e})},j=(a,n,t,i)=>{const e=F(n);return J(a,e.x,t,i,2,{...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},z=(a,n,t,i)=>{const e=F(n),s=a.startsWith("tetes");return J(a,e.x,0,i,s?4:2,{dari:"tengah",p:t,...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"jatuh",hidup:"ayun"})},y=(a,n,t,i=.45)=>{const e=F(n);return J(a,e.x,-d(T(a,t)*i),t,3,{dari:"bawah",...e.kanan!==void 0?{kanan:e.kanan}:{},masuk:"tumbuh"})},w=(a,n,t,i)=>{const e=F(n),s=e.kanan===void 0;return J(a,e.x,t,i,4,{...s?{}:{kanan:e.kanan},masuk:"jatuh",hidup:"ayun"})},wt=[{isi:k("tepi-ki"),x:-14,y:-60,w:40,h:T("tepi-ki",40),jarak:-130},{isi:k("tepi-ka"),x:0,kanan:-14,y:-60,w:40,h:T("tepi-ka",40),jarak:-190},{isi:k("rumpun-b"),x:-58,y:-18,dari:"bawah",w:84,h:T("rumpun-b",84),jarak:-26,jarakX:-8,hidup:"ayun"},{isi:k("rumpun-a"),x:0,kanan:-48,y:-18,dari:"bawah",w:76,h:T("rumpun-a",76),jarak:-34,jarakX:8,hidup:"ayun"}],At={...Ga,tembus:!0,kepala:".sd-kp",dunia:wt,bagian:{ayat:[f("lampu-a",{x:8},-60,12),j("daun-a",{kanan:4},6,26),y("rumpun-a",{x:12},70,.55),w("tetes-a",{kanan:10},52,10)],mempelai:[z("daun-c",{x:2},30,20),z("tetes-c",{kanan:10},54,12),z("tetes-a",{kanan:12},78,10),f("pot-c",{kanan:6},-30,22),j("daun-b",{x:6},4,22),y("rumpun-c",{kanan:12},70,.5),w("tetes-b",{x:8},46,16)],acara:[z("daun-b",{kanan:4},44,24),z("tetes-a",{kanan:14},76,10),f("payung-a",{kanan:4},-10,16),j("daun-a",{x:6},0,24),y("rumpun-b",{x:16},70),w("tetes-c",{x:10},60,12)],hitungMundur:[f("pot-a",{x:6},-60,24,{dari:"bawah"}),j("daun-c",{kanan:6},0,24),y("rumpun-a",{kanan:14},70),w("tetes-a",{x:12},34,10)],cerita:[z("tetes-b",{kanan:8},50,16),f("lampu-c",{x:8},-30,14),j("daun-b",{x:4},4,22),y("rumpun-c",{kanan:10},70,.55),w("tetes-c",{kanan:8},56,12)],galeri:[f("payung-b",{x:4},-90,16,{dari:"bawah"}),j("daun-c",{kanan:6},4,24),y("rumpun-b",{kanan:14},64,.55),w("tetes-a",{x:10},24,10)],rsvp:[z("daun-a",{kanan:6},40,24),z("tetes-b",{x:12},70,16),f("pot-b",{kanan:6},-26,24),j("daun-b",{x:4},-4,22),y("rumpun-a",{x:12},76,.5),w("tetes-c",{kanan:10},50,12)],amplop:[f("payung-c",{x:4},-30,16),j("daun-a",{kanan:6},4,24),y("rumpun-c",{x:14},64),w("tetes-b",{kanan:12},40,16)],penutup:[f("lampu-a",{x:8},-40,12),j("daun-c",{kanan:6},-4,24),y("rumpun-b",{x:14},64,0),w("tetes-a",{kanan:10},40,10)]}},vt=[{bagian:"mempelai",g:"b-pita-a",w:420,h:d(E("b-pita-a",420)),kiri:-30},{bagian:"galeri",g:"b-pita-b",w:420,h:d(E("b-pita-b",420)),kiri:-30},{bagian:"rsvp",g:"b-pita-c",w:420,h:d(E("b-pita-c",420)),kiri:-30}],zt={id:"islami-hujan-berdua",warna:{latar:A.kertas,kartu:A.kartu,kartu2:A.kertas,emas:A.tinta,aksen:A.hujan,tinta:A.tinta,tintaLembut:A.tintaRedup,gelap:A.tinta},tanda:{g:"tanda",w:20,h:24},tepi:jt,cadangan:[[N("kiri","tetes-a",20)],[W("kanan","daun-b",20,0)]],kakiGaleri:yt,pita:vt,bingkai:{g:"b-bingkai",ukuran:U["b-bingkai"],lubang:X["b-bingkai"],w:240},penutup:{g:"b-jendela",ukuran:U["b-jendela"],lubang:X["b-jendela"],w:240,tinggi:d(E("b-jendela",240)+6),atas:0},latarCss:["tanda","b-pita-a","b-pita-b","b-pita-c","b-bingkai","b-jendela","payung-a","payung-c","motif","tepi-ki","tepi-ka","rumpun-a","rumpun-b"],motif:"motif",panggung:At},St=xt(zt),$=(a,n,t,i,e,s,o,p={})=>({gbr:O(a),...n,atas:t,lebar:i,tinggi:E(a,i),lapis:e,asal:s,pangkal:o,...p}),_t=(()=>{const a={nama:"hjb-daun-tetes",benda:[$("daun-a",{kiri:6},-58,30,"belakang","atas","50% 0%"),$("tetes-a",{kiri:150},-20,8,"depan","atas","50% 0%"),$("tetes-c",{kanan:140},-26,9,"depan","atas","50% 0%"),$("payung-b",{kanan:4},-70,22,"depan","kanan","50% 100%")]},n={nama:"hjb-pot-katak",benda:[$("pot-a",{kiri:8},-40,30,"belakang","bawah","50% 100%"),$("tetes-b",{kiri:160},-16,12,"depan","atas","50% 50%"),$("katak",{kanan:10},-24,30,"depan","kanan","50% 100%",{tepi:!0}),$("daun-c",{kanan:2},-64,26,"belakang","atas","50% 0%")]},t={nama:"hjb-lampu-payung",benda:[$("lampu-a",{kiri:10},-52,16,"belakang","bawah","50% 100%"),$("tetes-c",{kiri:130},-22,9,"depan","atas","50% 0%"),$("payung-c",{kanan:6},-72,22,"depan","bawah","50% 100%"),$("daun-b",{kiri:30},-40,24,"depan","kiri","50% 0%")]};return[a,n,t,va(a)]})();za("islami-hujan-berdua",_t);const Et="islami-hujan-berdua",Ut={id:Et,nama:"Hujan Berdua",rak:"islami",keluarga:"islami",deskripsi:"Ilustrasi guas datar: halaman masjid basah saat hujan, payung kuning, genangan yang memantulkan lampu, dan kucing tidur di serambi. Foto kalian di bawah payung besar; diketuk, kamera melangkah dari serambi ke halaman.",palet:{kertas:"#E8E4D8",kertas2:"#F3F0E7",tinta:"#1F2C40",aksen:"#E2A83A",aksen2:"#7E98AE"},huruf:"playfair-miring",sampul:"tengah",pola:"foto-kaca",bingkai:"lengkung",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"senja",pembuka:"angkat",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"mozaik",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang"},Ft=[ya(Ut,St.pasang(ct()))];export{Et as ID_HUJAN_BERDUA,Ft as MODUL_HUJAN_BERDUA,Ut as RESEP_HUJAN_BERDUA};
