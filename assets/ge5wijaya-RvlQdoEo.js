import{b as ua}from"./mesin-Zdxs3-2w.js";import{l as ca}from"./warna-Dg9UFVux.js";import{R as $a}from"./galeri-ragam-D2HFg1s0.js";import{m as xa,P as wa,E as fa,F as ga,R as ja,G as ya,H as Aa,I as va}from"./warna-D9pcXUEU.js";import{e as g,aU as za}from"./index-CBs_ZQOc.js";import{p as Ma,c as Ta,g as H,b as Ea}from"./hidup-ABQHki1U.js";import{p as _a,R as r,t as O,l as la}from"./bersama-CXutVqKC.js";import{a as Ia,c as Ba,G as Ra}from"./panggung-gulir-BJ2nCYoB.js";import{p as Na}from"./muat-malas-fxtUI0P1.js";import{d as La,t as Sa,p as Ga}from"./badan-Cu7gIF5m.js";import"./lukis-EcZF4QUF.js";import"./benda-DTz2zRMM.js";import"./pustaka-teks-CkTAgfbt.js";const N={"s-latar":[860,1529],"h-latar":[820,1458],"s-rumpun":[560,1053],"kelopak-1":[80,242],"kelopak-2":[80,235],"kelopak-3":[80,235],"kelopak-4":[80,244],"bunga-1":[380,386],"bunga-2":[380,393],"bunga-3":[300,304],"bunga-4":[240,241],"bunga-5":[240,230],"bunga-6":[220,232],"bunga-7":[220,185],"bunga-8":[340,207],"bunga-9":[160,157],"hidup-1":[170,182],"hidup-2":[170,186],"hidup-3":[130,75],"hidup-4":[130,75],"hidup-5":[90,82],"hidup-6":[340,334],"hidup-7":[260,133],"hidup-8":[170,175],"rumah-1":[360,317],"rumah-2":[180,204],"rumah-3":[200,204],"rumah-4":[240,251],"rumah-5":[240,302],"rumah-6":[300,288],"rumah-7":[160,155],"rumah-8":[200,166],"rumah-9":[180,173],"batik-1":[180,191],"batik-2":[180,106],"batik-3":[130,159],"batik-4":[140,112],"batik-5":[200,163],"batik-7":[160,130],"batik-8":[160,126],"batik-9":[150,122],"bingkai-1":[740,684],"bingkai-2":[460,487],"pasangan-umum":[220,307],"pasangan-hijab":[220,310],"badan-1":[541,232],"badan-2":[529,159],"badan-3":[360,358],"badan-4":[200,183],"badan-5":[300,288],"badan-6":[506,143],"badan-7":[300,301],"badan-9":[260,153],motif:[192,192],lantai:[820,444]},F={"bingkai-1":{x:204,y:215,w:333,h:254,poli:[[0,0],[100,0],[100,100],[0,100]],luas:84393},"bingkai-2":{x:90,y:158,w:230,h:240,poli:[[0,0],[100,0],[100,100],[0,100]],luas:50271}},Y=N,Ua="/",U=a=>`tema/aset/wijaya/unik/${a}.webp`,f=a=>`url("${Ua}${U(a)}")`,G=a=>Ea(U(a)),x=(a,t)=>r(t*Y[a][1]/Y[a][0]),s=(a,t,n,i,o={})=>({g:U(a),x:t,y:n,w:i,masuk:"bangkit",a:0,...o}),m={soga:"#2B150C",sogaTua:"#1A0C06",krem:"#EADBC0",kremRedup:"#CDBE9F",prada:"#C9A24A",pradaTerang:"#E3C27A",putih:"#F5EEDC"},M={x:180,y:400},Wa={dunia:{tunda:.5,lama:1.6},lengkung:"cubic-bezier(.5,.04,.36,1)"},Ka=2700,C=[{nama:"rumah",dx:-330,dy:40,s:1.14,tunda:.52,lama:1.15},{nama:"rumpun",dx:350,dy:-170,s:1.22,tunda:.5,lama:1.2},{nama:"kolam",dx:310,dy:230,s:1.18,tunda:.46,lama:1},{nama:"pasangan",dx:0,dy:560,s:1.28,tunda:.22,lama:.66},{nama:"hidup",dx:-90,dy:-720,s:1.1,tunda:.3,lama:.95}],w={x:-50,y:-50,w:460,h:x("s-latar",460)},h={jari:760,langkah:40,lengkung:22,ombak:14,mulai:.5,lama:1.3},q=a=>a*Math.PI/180;function ia(a){const t=[];for(let n=0;n<=h.langkah;n++){const i=h.jari*n/h.langkah,o=Math.cos(q(a))>=0?1:-1,p=q(a+o*(h.lengkung*Math.sin(Math.PI*i/h.jari)**.7+h.ombak*Math.sin(Math.PI*i/190)));t.push([r(M.x+i*Math.cos(p)-w.x),r(M.y+i*Math.sin(p)-w.y)])}return t}const _=(a,t,n,i,o,p)=>{const d=q((t+n)/2);return{k:a,t0:t,t1:n,dx:r(i*Math.cos(d)),dy:r(i*Math.sin(d)),r:o,s:1.12,tunda:p}},S=[_(0,-157.5,-22.5,760,0,h.mulai+.06),_(1,-22.5,22.5,600,8,h.mulai),_(2,22.5,67.5,620,-8,h.mulai+.04),_(3,67.5,112.5,560,0,h.mulai),_(4,112.5,157.5,620,8,h.mulai+.04),_(5,157.5,202.5,600,-8,h.mulai)];function Pa(a){const{t0:t,t1:n}=S[a],i=[],o=Math.max(4,Math.round((n-t)/8));for(let d=1;d<o;d++){const l=q(t+(n-t)*d/o);i.push([r(M.x+h.jari*Math.cos(l)-w.x),r(M.y+h.jari*Math.sin(l)-w.y)])}return`polygon(${[...ia(t),...i,...ia(n).reverse()].map(([d,l])=>`${d}px ${l}px`).join(",")})`}const X={x:126,y:196,w:238},Q={x:100,y:556,w:158};function Da(a){return{rumah:[s("rumah-4",-8,358,106,{masuk:"mendarat",o:"50% 0%"}),s("rumah-2",2,512,64,{masuk:"bangkit"}),s("rumah-3",52,520,72,{masuk:"tumbuh",a:.5,l:7.6})],rumpun:[s("s-rumpun",X.x,X.y,X.w,{masuk:"tumbuh",o:"50% 100%",a:.4,l:9}),s("bunga-5",318,316,42,{masuk:"mendarat",o:"50% 0%",a:1.2,l:6.4,d:-2}),s("hidup-1",262,214,46,{masuk:"mendarat",o:"50% 100%",a:.4,l:8})],kolam:[s("rumah-6",250,586,132,{masuk:"bangkit"}),s("hidup-5",300,548,20,{masuk:"mekar",o:"50% 50%",a:1.6,l:4.6,k:"wj-kunang"})],pasangan:[s("rumah-1",Q.x,Q.y,Q.w,{masuk:"bangkit",k:"wj-bale"}),s(`pasangan-${a}`,133,492,96,{masuk:"bangkit",o:"50% 100%",k:"wj-pasangan"})],hidup:[s("hidup-2",30,246,50,{masuk:"sibak-ki",o:"50% 50%",a:1.2,l:5}),s("hidup-3",290,238,32,{masuk:"mekar",o:"50% 50%",a:1.8,l:3.8}),s("hidup-5",92,462,22,{masuk:"mekar",o:"50% 50%",a:1.6,l:4.2,k:"wj-kunang"}),s("hidup-5",236,470,16,{masuk:"mekar",o:"50% 50%",a:1.6,l:5.2,d:-2,k:"wj-kunang"})]}}const T=[{i:1,x:182,y:407,w:104,kuntup:{g:"bunga-3",w:100,ox:.5,oy:.35},putar:-50,dx:0,dy:-720,akhir:2.6},{i:2,x:270,y:300,w:64,kuntup:{g:"bunga-4",w:40,ox:.74,oy:.3},putar:40,dx:340,dy:-260,akhir:2.4},{i:3,x:102,y:448,w:58,kuntup:{g:"bunga-4",w:36,ox:.26,oy:.3},putar:-36,dx:-340,dy:120,akhir:2.4}],L={w:24,jauh:720},na=[20,78,136,194,252,310],I={bunga:1.4,puncak:.42,kelopak:{tunda:.22,lama:1.05}},Oa=a=>{const t=x(a.kuntup.g,a.kuntup.w);return s(a.kuntup.g,r(a.x-a.kuntup.ox*a.kuntup.w),r(a.y-a.kuntup.oy*t),a.kuntup.w,{masuk:"mekar",o:"50% 50%",a:.8,l:7.2,cermin:a.kuntup.cermin,k:`wj-kuntup wj-kuntup-${a.i}`})},Ca=a=>{const t=x("bunga-1",a.w);return s("bunga-1",r(a.x-a.w/2),r(a.y-t/2),a.w,{masuk:"mekar",a:0,k:`wj-bm wj-bm-${a.i}`})},Ja=()=>T.flatMap(a=>[Oa(a),Ca(a)]),Z={x:50,w:260,y:64},ea={w:236},oa={rumah:120,rumpun:60,kolam:200,pasangan:260,hidup:420};function Ha(a,t){const n=H(`wj-l wj-l-${a}`,t);return n.setAttribute("data-lapis",a),oa[a]&&n.setAttribute("data-fu-tunda",String(oa[a])),n}function Fa(){const a=H("wj-l wj-l-bunga",Ja());return a.setAttribute("data-lapis","bunga"),a.setAttribute("data-fu-tunda","160"),a}function Ya(){const a=T[0];return g("div",{class:"wj-l wj-l-kelopak","aria-hidden":"true"},...na.map((t,n)=>g("i",{class:`wj-kk wj-kk-${n+1} ${G(`kelopak-${n%4+1}`)}`,style:`left:${r(a.x-L.w/2)}px;top:${r(a.y-x(`kelopak-${n%4+1}`,L.w))}px;width:${L.w}px;height:${x(`kelopak-${n%4+1}`,L.w)}px`})))}function qa(){return g("div",{class:"wj-latar","aria-hidden":"true"},g("i",{class:"wj-iris wj-latar-dasar"}),...S.map(a=>g("i",{class:`wj-iris wj-iris-${a.k}`})))}const ra={x:-50,y:-170,w:460,h:x("h-latar",460)},E={x:0,y:184,w:360},P=la(F["bingkai-1"],Y["bingkai-1"][0],E.x,E.y,E.w),sa={x:r(P.x-1.5),y:r(P.y-1.5),w:r(P.w+3),h:r(P.h+3)},pa={y:644},D={x:50,w:260,y:586,h:104},Va=[s("bunga-7",-26,96,96,{r:28,masuk:"tumbuh",o:"0% 50%",a:.4,l:9}),s("bunga-6",0,70,96,{kanan:-24,r:-20,cermin:!0,masuk:"tumbuh",o:"100% 50%",a:.4,l:9.4,d:-3}),s("bunga-1",-30,4,150,{masuk:"mekar",o:"30% 40%",a:.4,l:8.6}),s("bunga-2",0,-6,144,{kanan:-28,cermin:!0,masuk:"mekar",o:"70% 40%",a:.4,l:9.2,d:-2}),s("bunga-4",94,118,44,{r:14,masuk:"mendarat",o:"20% 0%",a:1,l:6.8}),s("bunga-5",0,142,40,{kanan:98,masuk:"mendarat",o:"50% 0%",a:1,l:7.4,d:-2}),s("hidup-4",160,168,34,{masuk:"mekar",o:"50% 50%",a:1.8,l:4}),s("hidup-5",30,206,18,{masuk:"mekar",o:"50% 50%",a:1.6,l:4.4,k:"wj-kunang"})],Xa=[s("rumah-9",22,516,74,{masuk:"bangkit"}),s("batik-1",112,532,52,{masuk:"bangkit"}),s("batik-2",108,516,60,{masuk:"bangkit"}),s("batik-3",172,548,34,{masuk:"bangkit"}),s("rumah-8",204,534,70,{masuk:"bangkit"}),s("rumah-7",276,506,72,{masuk:"bangkit"})];function Qa(a){a.classList.add("wj-hero");const t=a.querySelector(":scope > .sd-hero-foto"),n=!!t&&!t.querySelector(".tu-foto-kosong"),i=g("div",{class:"wj-h-teks","data-wj-teks":""});for(const d of[...a.children])if(!(d===t||d.classList.contains("sd-lk")||d.classList.contains("sd-ptk"))){if(!t&&d.querySelector(":scope > .sd-mk")){d.remove();continue}i.append(d)}const o=t&&n?g("div",{class:"wj-foto","data-wj-foto":""},t):g("div",{class:"wj-foto wj-foto--kosong","aria-hidden":"true"},g("i",{class:`wj-foto-bunga ${G("bunga-1")}`}));t&&!n&&t.remove();const p=g("div",{class:"wj-panggung gu-lewati"},g("i",{class:"wj-h-latar","aria-hidden":"true"}),g("i",{class:"wj-h-lantai","aria-hidden":"true"}),g("div",{class:"wj-h-dunia","data-wj-dunia":""},H("wj-h-bel",Va),g("div",{class:"wj-lubang"},o),g("i",{class:`wj-gawangan ${G("bingkai-1")}`,"aria-hidden":"true"}),H("wj-h-depan",Xa),i));a.prepend(g("div",{class:"wj-klip"},p),g("i",{class:"wj-ruang","aria-hidden":"true"}))}function Za(a,t,n){a==="sampul"&&Qa(t)}function an(a){return Object.entries(Y).map(([t,[n,i]])=>`${a} .${G(t)}{background-image:${f(t)};aspect-ratio:${n}/${i}}`).join(`
`)}function nn(a){const t=`${a}.sd-m1`,n=Wa,i=wa,o=`${M.x}px ${M.y}px`,p=e=>`left:${e.x}px;top:${e.y}px;width:${e.w}px${e.h!==void 0?`;height:${e.h}px`:""}`,d={rumah:3,rumpun:4,kolam:5,pasangan:6,hidup:7},l="text-shadow:0 1px 2px rgba(26,12,6,.95),0 0 14px rgba(26,12,6,.9),0 0 30px rgba(26,12,6,.8)",u=(e,k)=>`${k}s ${n.lengkung} ${e}s both`;return`
${an(a)}
${a}{background:${m.sogaTua}}
${a} .sd-isi{background:${m.soga}}
${a} .sd-lk,${a} .sd-ptk{display:none}
/* ---------- sampul: pelat dibelah 6 irisan bertepi ombak + 5 lapis taman + 8 kelopak putih; halaman pertama menunggu di bawahnya */
${a} .fu-cv{background:transparent!important}
${a} .wj-l{position:absolute!important;left:0;top:0;width:100%;height:100%;margin:0!important;pointer-events:none;transform-origin:${o}}
${C.map(e=>`${a} .wj-l-${e.nama}{z-index:${d[e.nama]}}`).join("")}
${a} .wj-l-bunga{z-index:7}
${a} .wj-l-kelopak{z-index:9}
${a} .wj-bm{transform:scale(.16) rotate(${T[0].putar}deg);transform-origin:50% 50%}
${T.map(e=>`${a} .wj-bm-${e.i}{transform:scale(.16) rotate(${e.putar}deg)}${a} .wj-kuntup-${e.i}{transform-origin:${r(e.kuntup.ox*100)}% ${r(e.kuntup.oy*100)}%}`).join("")}
${a} .wj-kk{position:absolute;display:block;background-size:100% 100%;transform-origin:50% 100%;transform:scale(0)}
${a} .wj-latar{position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;pointer-events:none}
${a} .wj-iris{position:absolute;display:block;left:${w.x}px;top:${w.y}px;width:${w.w}px;height:${w.h}px;background:${f("s-latar")} 0 0/100% 100% no-repeat;transform-origin:${M.x-w.x}px ${M.y-w.y}px}
${S.map(e=>`${a} .wj-iris-${e.k}{clip-path:${Pa(e.k)}}`).join(`
`)}
${a} .wj-bale{z-index:0}
${a} .wj-pasangan{z-index:1}
${a} .wj-kunang .fu-kg{filter:drop-shadow(0 0 4px rgba(227,194,122,.85))}
${a} .wj-teks{position:absolute;left:${Z.x}px;width:${Z.w}px;top:max(${Z.y}px,calc(${i} + 48px));z-index:8;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${m.krem};${l}}
${a} .wj-teks::before{content:"";position:absolute;left:-26px;right:-26px;top:-12px;bottom:-14px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(22,18,40,.62),rgba(22,18,40,.3) 62%,rgba(22,18,40,0))}
${a} .wj-teks .sd-lb{color:${m.pradaTerang};letter-spacing:.3em}
${a} .wj-teks .sd-nm{margin-top:8px;font-size:38px;line-height:1.06;color:${m.putih};max-width:100%}
${a} .wj-teks .sd-nm span{font-size:inherit}
${a} .wj-teks .sd-cv-tgl{margin-top:10px;color:${m.kremRedup}}
${a} .wj-kaki{position:absolute;left:50%;bottom:max(26px,calc(${i} + 22px));width:${ea.w}px;margin-left:-${ea.w/2}px;z-index:12;display:flex;flex-direction:column;align-items:center;text-align:center;color:${m.krem};${l}}
${a} .wj-kaki::before{content:"";position:absolute;left:-46px;right:-46px;top:-6px;bottom:-16px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(26,12,6,.86),rgba(26,12,6,.55) 58%,rgba(26,12,6,0))}
${a} .wj-kaki .sd-lb{color:${m.pradaTerang}}
${a} .wj-kaki .sd-btn{margin-top:8px;background:${m.prada};border-color:${m.prada};color:${m.sogaTua};text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.22),0 6px 18px rgba(0,0,0,.55)}
/* ---------- BUKAAN: MEKAR RADIAL (keyframe hanya 'to'; tanpa pudar: semua keluar layar lewat gerak) */
/* 1) bunga rumpun mekar di tempatnya (0 - 0,6 dtk), lalu terbang keluar bersama taman */
${T.map(e=>`@keyframes wj-bunga-${e.i}{${r(I.puncak*100)}%{transform:scale(1.6) rotate(0deg)}100%{transform:translate3d(${e.dx}px,${e.dy}px,0) scale(${e.akhir}) rotate(${e.putar<0?18:-18}deg)}}`).join(`
`)}
${T.map(e=>`@keyframes wj-kuntup-${e.i}{${r(I.puncak*80)}%{transform:scale(1.25) rotate(${e.putar<0?10:-10}deg)}100%{transform:translate3d(${e.dx}px,${e.dy}px,0) scale(${e.akhir})}}`).join(`
`)}
${T.map(e=>`${t} .wj-bm-${e.i}{animation:wj-bunga-${e.i} ${u(0,I.bunga)}}${t} .wj-kuntup-${e.i}{animation:wj-kuntup-${e.i} ${u(0,I.bunga)}}`).join(`
`)}
/* 2) kelopak putih kecil lepas radial dari pusat bunga utama */
${na.map((e,k)=>{const b=e*Math.PI/180,c=L.jauh;return`@keyframes wj-kk-${k+1}{18%{transform:rotate(${e}deg) scale(.5)}100%{transform:translate3d(${r(Math.sin(b)*c)}px,${r(-Math.cos(b)*c)}px,0) rotate(${e+50}deg) scale(1.3)}}`}).join(`
`)}
${na.map((e,k)=>`${a} .wj-kk-${k+1}{transform:rotate(${e}deg) scale(0)}${t} .wj-kk-${k+1}{animation:wj-kk-${k+1} ${u(I.kelopak.tunda+k*.03,I.kelopak.lama)}}`).join(`
`)}
/* 3) pelat + taman membuka sesudah bunga mekar */
${C.map(e=>`@keyframes wj-mekar-${e.nama}{to{transform:translate3d(${e.dx}px,${e.dy}px,0) scale(${e.s})}}`).join(`
`)}
${C.map(e=>`${t} .wj-l-${e.nama}{animation:wj-mekar-${e.nama} ${u(e.tunda,e.lama)}}`).join(`
`)}
${S.map(e=>`@keyframes wj-iris-${e.k}{to{transform:translate3d(${e.dx}px,${e.dy}px,0) rotate(${e.r}deg) scale(${e.s})}}`).join(`
`)}
${S.map(e=>`${t} .wj-iris-${e.k}{animation:wj-iris-${e.k} ${u(e.tunda,h.lama)}}`).join(`
`)}
/* salinan utuh disingkirkan tepat saat irisan mulai bergerak (satu langkah, di balik irisan yang masih rapat) */
@keyframes wj-dasar-pergi{to{transform:translate3d(0,-2000px,0)}}
${t} .wj-latar-dasar{animation:wj-dasar-pergi .01s steps(1,jump-start) ${h.mulai}s both}
@keyframes wj-teks-pergi{to{transform:translate3d(0,-320px,0) scale(1.1)}}
@keyframes wj-kaki-pergi{to{transform:translate3d(0,300px,0) scale(1.1)}}
${t} .wj-teks{animation:wj-teks-pergi ${u(.08,.9)}}
${t} .wj-kaki{animation:wj-kaki-pergi ${u(0,.8)}}
${t} .wj-teks,${t} .wj-kaki{pointer-events:none}
/* halaman pertama datang dari PUSAT kuntum (keyframe hanya 'from') */
@keyframes wj-datang-latar{from{transform:scale(1.16)}}
@keyframes wj-datang-dunia{from{transform:translate3d(0,20px,0) scale(.9)}}
${t} .wj-h-latar{animation:wj-datang-latar ${u(n.dunia.tunda,n.dunia.lama)}}
${t} .wj-h-dunia{animation:wj-datang-dunia ${u(n.dunia.tunda,n.dunia.lama)}}
/* ---------- halaman pertama */
${a} .wj-hero{position:relative;display:block;overflow:hidden;min-height:0;height:var(--tu-layar,720px);padding:0!important;background:linear-gradient(180deg,rgba(26,12,6,.2),rgba(26,12,6,.5)),${f("lantai")} 50% 100%/460px auto repeat;${l}}
${a} .wj-hero>.wj-ruang{display:block;position:static!important;height:var(--tu-layar,720px);margin:0!important}
${a} .wj-hero>.wj-klip{position:absolute!important;inset:0;overflow:hidden;z-index:1}
${a} .wj-panggung{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));transform-origin:50% 50%}
${a} .wj-h-latar{position:absolute;display:block;${p(ra)};height:${ra.h}px;background:${m.sogaTua} ${f("h-latar")} 0 0/100% 100% no-repeat;z-index:0;transform-origin:${o}}
${a} .wj-h-dunia{position:absolute;left:0;top:0;width:360px;height:720px;z-index:1;transform-origin:${o}}
${a}:has(.tu-sampul):not(.sd-m1) .wj-h-dunia{visibility:hidden}
/* lantai: lanjutan lantai batik di bawah pelat (ubin motif kode) + gradasi soga = bidang tenang tulisan */
${a} .wj-h-lantai{position:absolute;display:block;left:-40px;right:-40px;top:${pa.y}px;height:240px;z-index:0;transform-origin:${o};background:radial-gradient(ellipse 80% 60% at 50% 30%,rgba(214,150,70,.28),transparent 75%),linear-gradient(180deg,rgba(26,12,6,.12),rgba(26,12,6,.5)),${f("lantai")} -10px ${r(648-pa.y-x("lantai",460)/2)}px/460px auto repeat}
${a} .wj-h-lantai::before{content:"";position:absolute;left:0;right:0;top:-80px;height:80px;background:linear-gradient(180deg,rgba(26,12,6,0),rgba(26,12,6,.3))}
${a} .wj-h-dunia>.wj-h-bel{z-index:1}
/* FOTO DI LUBANG: foto = lapis sendiri DI BAWAH gawangan; kotak foto = lubang kain + 1,5 px (pusat sama) */
${a} .wj-lubang{position:absolute;${p(sa)};height:${sa.h}px;z-index:2;overflow:hidden;isolation:isolate;clip-path:${O(F["bingkai-1"])};background:radial-gradient(ellipse 62% 70% at 50% 58%,#F6D58A 0%,#E2A44E 22%,#A9612A 48%,#5A2E14 78%,#3A1C0C 100%)}
/* juri-1 butir 4: sebelum foto, lubang = cahaya lampu minyak hangat di balik kain (bukan kotak cokelat polos) */
${a} .wj-lubang::before{content:"";position:absolute;inset:0;z-index:0;background:repeating-linear-gradient(90deg,rgba(90,46,20,.18) 0 2px,transparent 2px 9px),radial-gradient(circle at 50% 62%,rgba(255,236,180,.55),transparent 34%)}
${a} .wj-foto{z-index:1}
${a} .wj-foto{position:absolute;inset:0;overflow:hidden}
${a} .wj-foto .sd-frw{display:block;width:100%;height:100%;max-width:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:${m.soga};opacity:1!important;transform:none!important;transition:none!important}
${a} .wj-foto .sd-fr{width:100%!important;height:100%!important;border-radius:0!important;aspect-ratio:auto!important;box-shadow:none!important}
${a} .wj-foto .sd-fr>img,${a} .wj-foto .sd-fr>svg{object-position:50% 30%}
${a} .wj-foto-bunga{position:absolute;left:28%;top:6%;width:44%;display:block;background-size:100% 100%}
${a} .wj-gawangan{position:absolute;display:block;left:${E.x}px;top:${E.y}px;width:${E.w}px;background-size:100% 100%;background-repeat:no-repeat;z-index:3;pointer-events:none;filter:drop-shadow(0 10px 14px rgba(0,0,0,.55))}
${a} .wj-h-dunia>.wj-h-depan{z-index:4}
${a} .wj-tunggu{opacity:0}
${a} .wj-h-teks{position:absolute;left:${D.x}px;width:${D.w}px;bottom:max(${720-D.y-D.h}px,calc(${i} + 24px));z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;text-align:center;color:${m.krem}}
${a} .wj-h-teks::before{content:"";position:absolute;left:-36px;right:-36px;top:-14px;bottom:-12px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(26,12,6,.8),rgba(26,12,6,.45) 60%,rgba(26,12,6,0))}
${a} .wj-h-teks .sd-lb{color:${m.pradaTerang};letter-spacing:.26em}
${a} .wj-h-teks .sd-lebar{max-width:100%}
${a} .wj-h-teks .sd-nm{margin-top:4px;font-size:30px;line-height:1.06;color:${m.putih};max-width:100%}
${a} .wj-h-teks .sd-nm span{font-size:inherit}
${a} .wj-h-teks .sd-nm--susun{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:.26em}
${a} .wj-h-teks .sd-hero-tgl{margin-top:6px;padding:0;border:0;color:${m.kremRedup}}
/* hidup: kain gawangan bergoyang tipis tertiup angin malam (satu benda dengan fotonya) */
@keyframes wj-angin{0%,100%{rotate:0deg}50%{rotate:.5deg}}
${a}.fu-hidup .wj-lubang,${a}.fu-hidup .wj-gawangan{transform-origin:180px ${E.y}px}
@media (prefers-reduced-motion:reduce){${a} .wj-bm,${a} .wj-kuntup,${a} .wj-kk,${a} .wj-l,${a} .wj-iris,${a} .wj-teks,${a} .wj-kaki,${a} .wj-h-latar,${a} .wj-h-dunia{animation:none!important}${a} .wj-tunggu{opacity:1}}`}const tn={foto:.5,teks:.64};function ma(a){const t=Da(a);return{susun:a==="umum"?"wijaya-kuntum-mekar":"wijaya-kuntum-mekar-hijab",sampul:n=>[qa(),...C.map(i=>Ha(i.nama,t[i.nama])),Fa(),g("div",{class:"sd-cv-t wj-teks"},n.label,n.nama(!1,22),n.tgl),Ya(),g("div",{class:"wj-kaki"},n.kepada,n.tombol)],bagian:Za,css:n=>`${Ta(n)}${nn(n)}`,sesudah:(n,i)=>{!i.gerak||xa()==="hemat"||(_a(n,i,"[data-wj-foto]","[data-wj-teks]","wj-tunggu",tn),Ma(n,i))},durasiBuka:Ka,porsiSambung:.3}}const aa={atas:92,bawah:40},en="dahan-galeri";function on(a){const t=(n,i,o)=>({rata:i,...o?{foto:o}:{},lapis:[{d:"jauh",isi:a.tepi[n]??a.cadangan[0]}]});return{ayat:t("ayat","tengah"),mempelai:t("mempelai","tengah","bingkai"),acara:t("acara","kiri"),hitungMundur:t("hitungMundur","tengah"),cerita:t("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:a.tepi.galeri??a.cadangan[1]}],hiasFoto:a.kakiGaleri},rsvp:t("rsvp","tengah"),amplop:t("amplop","tengah"),penutup:t("penutup","tengah")}}function rn(a,t){const n=`${t} .tu-isi>.bd-s`,i=a.warna,o=f,p=`content:"";display:block;width:132px;height:${a.tanda.h}px;background:${o(a.tanda.g)} 50% 50%/${a.tanda.w}px ${a.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${i.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${i.emas},transparent) 100% 50%/44px 1px no-repeat`,d=`background:linear-gradient(180deg,${i.kartu},${i.kartu2});border:1px solid ${i.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${i.kartu},inset 0 0 0 5px rgba(201,162,74,.55),0 18px 30px -20px #000`,l=a.bingkai,u=l.w/l.ukuran[0],e=r(l.ukuran[1]*u),k={x:r(l.lubang.x*u),y:r(l.lubang.y*u),w:r(l.lubang.w*u),h:r(l.lubang.h*u)},b=a.penutup,c=la(b.lubang,b.ukuran[0],(360-b.w)/2,b.atas,b.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${t} .sd-isi{background:${i.latar}${a.motif?` ${f(a.motif)} 0 0/192px 192px`:""}}
/* d214 poles: ruang kosong mesin sesudah penutup memperlihatkan latar html bawaan yang lebih pucat; diwarnai kertas tema
   hanya selama akar tema ini terpasang (pola Taman Air Mancur). */
html:has(${t}){background:${i.latar}}
${n}{--a:${i.emas};--a2:${i.aksen};--gr:rgba(201,162,74,.35);--t:${i.tinta};--ts:${i.tintaLembut};--lb:${i.aksen};--k:${i.kartu};--k2:${i.kartu2};color:${i.tinta};background:transparent!important;padding-top:${aa.atas}px;padding-bottom:${aa.bawah}px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
${n}::before{display:none}
/* d214 p2: panggung gulir menutup SELURUH bagian. Aturan rangka .tu-isi>.bd-s>:not(.fu-grup):not(.tu-gaya){position:relative}
   lebih spesifik dari cssPanggung sehingga wadah benda jadi setinggi 0 di pojok isi (benda bawah/tengah naik ke kepala). */
${n}>.pg.gu-lewati{position:absolute;inset:0;z-index:0}
${n} .sd-lk-pita{display:none!important}
${n} .sd-lb{color:${i.aksen}}
${n} .sd-h2,${n} .sd-nm,${n} .sd-org-n{color:${i.tinta}}
${n} .sd-bd,${n} .sd-it{color:${i.tintaLembut}}
${n} .sd-kp>svg{display:none}
${n} .sd-kp::before{${p};margin-bottom:14px}
${t} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${n} .sd-btn{background:${i.emas};border-color:${i.emas};color:${i.latar};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.18),0 8px 16px -10px #000}
${n} .sd-btn--tipis{background:transparent;border:1px solid ${i.emas};color:${i.tinta};box-shadow:inset 0 0 0 3px ${i.latar},inset 0 0 0 4px rgba(201,162,74,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${n}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${n}[data-bagian=ayat] .sd-ay-k>svg,${n}[data-bagian=ayat] .sd-ay-q,${n}[data-bagian=ayat] .sd-ay-k::after{display:none}
${n}[data-bagian=ayat] .sd-ay-k::before{${p};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${n}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${n}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${n}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${n}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${n}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${i.emas}}
${n}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${n} [data-badan-foto=bingkai]{position:relative;display:block;width:${l.w}px;height:${e}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${n} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${o(l.g)} 0 0/100% 100% no-repeat}
${n} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${r(k.x-1.5)}px;top:${r(k.y-1.5)}px;width:${r(k.w+3)}px;height:${r(k.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${i.kartu};box-shadow:none;clip-path:${O(l.lubang)};z-index:0}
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
/* d214 p2: label hitung mundur tidak dipudarkan (kontras >= 4,5:1 di atas plakat) */
${n} .sd-hm-b span{opacity:1}
${n} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${d}}
${n} .sd-hm-b b{font-size:22px!important;line-height:1;color:${i.tinta};text-shadow:none}
${n} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${i.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${n}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${n}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${i.emas},rgba(201,162,74,.2))}
${n}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${n}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:${i.aksen};box-shadow:0 0 0 2px ${i.latar},0 0 0 3px ${i.emas}}
${n}[data-bagian=cerita] .sd-bbk::after,${n}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${t} .gm-berat{position:relative;display:block;width:${a.berat.w}px;height:${a.berat.h}px;margin:${a.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${a.berat.kiri}px`};max-width:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${a.berat.kembar?`${t} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${t} .gm-berat::before,${t} .gm-berat::after{content:'';position:absolute;top:0;width:${a.berat.w}px;height:100%;background:${o(a.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${t} .gm-berat::before{left:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px}
${t} .gm-berat::after{right:${typeof a.berat.kiri=="number"?a.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${n}[data-bagian=galeri]{padding-top:${aa.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${n}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${n} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${i.emas},0 0 0 4px ${i.latar},0 0 0 5px rgba(201,162,74,.4),0 16px 24px -18px #000;background:${i.kartu}}
${n} .sd-g[data-badan-foto=lepas]>img,${n} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${n} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${n} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${n} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${n} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${n} .sd-g[data-badan-foto=latar]>img,${n} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${n}[data-bagian=rsvp] .sd-form{${d};padding:24px 18px 22px;margin-top:20px;text-align:left}
${n}[data-bagian=rsvp] .sd-in{background:rgba(0,0,0,.24);border:0;border-bottom:1px solid ${i.emas};border-radius:0;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(201,162,74,.6);border-radius:2px;background:transparent;color:${i.tinta}}
${n}[data-bagian=rsvp] .sd-opt input:checked+span{background:${i.emas};border-color:${i.emas};color:${i.latar}}
${n}[data-bagian=rsvp] .sd-step button{border:1px solid ${i.emas};border-radius:2px;color:${i.tinta};background:transparent}
${n}[data-bagian=rsvp] .sd-wish{background:${i.kartu};border:0;border-left:2px solid ${i.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${i.tinta}}
${n}[data-bagian=amplop] .sd-rek{${d};padding:24px 18px 20px}
${n}[data-bagian=amplop] .sd-rek::before,${n}[data-bagian=amplop] .sd-rek::after{display:none}
${n}[data-bagian=amplop] .sd-kado{${d};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${n}[data-bagian=penutup]{padding-bottom:${b.tinggi+24}px}
${n}[data-bagian=penutup]::before,${n}[data-bagian=penutup]::after{display:none!important}
${n}[data-bagian=penutup] .sd-mk{display:none}
${n}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${t} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${b.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${t} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${b.tinggi}px;margin-left:-180px}
${t} .gm-pn-g{position:absolute;display:block;left:${(360-b.w)/2}px;top:${b.atas}px;width:${b.w}px;background-size:100% 100%;background-repeat:no-repeat}
${t} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${b.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${t} .gm-pn-isi{position:absolute;left:${r(c.x-1.5)}px;top:${r(c.y-1.5)}px;width:${r(c.w+3)}px;height:${r(c.h+3)}px;clip-path:${O(b.lubang)};background:radial-gradient(circle at 50% 55%,${i.aksen},${i.kartu2} 70%)}
${n} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${r(b.tinggi-c.y-c.h-1.5)}px;width:${r(c.w+3)}px;height:${r(c.h+3)}px;max-width:none;margin:0 0 0 ${r(c.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${O(b.lubang)};background:${i.kartu}}
${n} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${t} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${n} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${n} .sd-dan{font-size:max(15px,.55em)!important}
${n}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${t} .tu-isi .tu-ics,${t} .tu-isi .tu-video-luar{font-size:14px}
${n} .sd-ig,${n} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${t} .bd-l .fu-kg{animation:none!important}}`}function sn(a){const t={id:a.id,bagian:on(a),cadangan:a.cadangan.map(o=>({rata:"tengah",lapis:[{d:"jauh",isi:o}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:o=>rn(a,o)+(a.panggung?`
${Ba(o,a.panggung)}`:"")},n=a.latarCss.map(o=>U(o));return{badan:t,latar:n,pasang:o=>{const p=La(o,t),d={rata:"tengah",lapis:[{d:"tengah",isi:n.map(u=>({g:u,x:0,y:0,w:0}))}]},l={...t,bagian:{},cadangan:[d,...Object.values(t.bagian).filter(u=>!!u),...t.cadangan]};return{...p,bagian:(u,e,k)=>{p.bagian?.(u,e,k),pn(a,u,e)},sesudah:(u,e)=>{Sa(t,u),e.gerak&&Ga(l,e),o.sesudah?.(u,e),a.panggung&&Ia(u,a.panggung,e);const k=u.querySelector(".tu-isi");k&&Na(k,{gerak:e.gerak,padaBersih:e.padaBersih,akarGulir:za(e.opsi).akarPengamat})}}}}}function pn(a,t,n,i){if(t==="galeri"&&n.prepend(g("i",{class:"gm-berat","data-gm-berat":en,"aria-hidden":"true"})),t==="penutup"){const o=g("div",{class:"gm-pn-bawah","aria-hidden":"true"},g("div",{class:"gm-pn-d"},g("i",{class:"gm-pn-isi"}))),p=g("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},g("div",{class:"gm-pn-d"},g("i",{class:`gm-pn-g ${G(a.penutup.g)}`})));n.prepend(o,p)}}const R="ge5-wijaya",B=(a,t,n,i,o=16)=>s(t,a==="kiri"?o:0,i,n,{...a==="kanan"?{kanan:o}:{},masuk:"mendarat",o:"50% 0%",a:1.6,l:6.4,d:-i*.05}),J=(a,t,n,i=26)=>s(t,a==="kiri"?18:0,n,i,{...a==="kanan"?{kanan:18}:{},masuk:"mekar",o:"50% 50%",a:2,l:3.6,...t==="hidup-5"?{k:"wj-kunang"}:{}}),dn={ayat:[B("kanan","bunga-5",22,12)],mempelai:[B("kiri","bunga-4",24,8)],acara:[J("kanan","hidup-4",26)],hitungMundur:[J("kiri","hidup-5",30,18)],cerita:[B("kanan","bunga-5",20,10)],galeri:[],rsvp:[B("kiri","bunga-4",22,12)],amplop:[J("kanan","hidup-3",34)],penutup:[B("kanan","bunga-4",24,10),s("rumah-3",10,0,50,{bawah:-6,masuk:"bangkit",a:.4,l:7}),s("rumah-2",0,0,40,{kanan:14,bawah:-4,masuk:"bangkit"})]},un=[s("hidup-6",0,0,40,{kanan:-6,bawah:-10,masuk:"jatuh",o:"50% 50%"})],V=(a,t)=>x(a,t),W=(a,t,n,i,o,p={})=>({isi:f(a),x:t,y:n,w:i,h:V(a,i),k:o,masuk:"bawah",...p}),K=a=>"x"in a?{x:a.x}:{x:0,kanan:a.kanan},j=(a,t,n,i,o={})=>{const p=K(t);return W(a,p.x,n,i,1,{...p.kanan!==void 0?{kanan:p.kanan,masuk:"kanan"}:{masuk:"kiri"},gaya:"opacity:.62",...o})},y=(a,t,n,i)=>{const o=K(t);return W(a,o.x,n,i,2,{...o.kanan!==void 0?{kanan:o.kanan,cermin:!0}:{},masuk:"jatuh",hidup:"ayun"})},z=(a,t,n,i)=>{const o=K(t),p=a.startsWith("hidup");return W(a,o.x,0,i,p?4:2,{dari:"tengah",p:n,...o.kanan!==void 0?{kanan:o.kanan}:{},masuk:p?"tumbuh":"jatuh",hidup:p?a==="hidup-5"?"kelip":"kepak":"ayun"})},A=(a,t,n)=>{const i=K(t);return W(a,i.x,-r(V(a,n)*.45),n,3,{dari:"bawah",...i.kanan!==void 0?{kanan:i.kanan}:{},masuk:"tumbuh"})},v=(a,t,n,i)=>{const o=K(t),p=o.kanan===void 0;return W(a,o.x,n,i,4,{...p?{}:{kanan:o.kanan},masuk:p?"kiri":"kanan",cermin:(a==="hidup-1"||a==="hidup-2")&&!p,hidup:"kepak"})},gn={...Ra,tembus:!0,kepala:".sd-kp",dunia:[{isi:f("badan-3"),x:-14,y:-12,w:92,h:V("badan-3",92),jarak:-90,gaya:"opacity:.9;scale:-1 1"},{isi:f("badan-3"),x:0,kanan:-14,y:-12,w:92,h:V("badan-3",92),jarak:-90,gaya:"opacity:.9"}],bagian:{ayat:[j("rumah-2",{x:4},10,54),y("bunga-5",{kanan:40},-2,40),A("batik-8",{x:14},46),v("hidup-4",{kanan:96},52,30)],mempelai:[z("bunga-4",{x:26},30,28),z("hidup-3",{kanan:30},54,26),z("hidup-5",{kanan:34},78,18),j("rumah-5",{kanan:4},-24,62),y("badan-5",{x:30},6,56),A("rumah-3",{kanan:12},58),v("hidup-1",{x:54},46,44)],acara:[z("bunga-5",{kanan:6},44,24),z("hidup-4",{kanan:4},74,26),j("rumah-4",{kanan:0},6,62),y("bunga-4",{kanan:44},6,34),A("batik-1",{x:12},44),v("hidup-3",{kanan:70},60,28)],hitungMundur:[j("batik-5",{x:0},-60,56,{dari:"bawah"}),y("bunga-3",{kanan:34},-2,52),A("batik-7",{kanan:16},50),v("hidup-2",{x:76},34,46)],cerita:[z("bunga-4",{kanan:28},50,26),j("rumah-2",{x:4},-24,52),y("bunga-5",{kanan:58},4,34),A("rumah-9",{kanan:10},58),v("hidup-4",{x:84},56,28)],galeri:[j("badan-7",{x:0},-80,90,{dari:"bawah",gaya:"opacity:.32"}),y("bunga-4",{kanan:118},8,30),A("rumah-6",{kanan:4},76),v("hidup-1",{x:8},24,44)],rsvp:[z("bunga-5",{kanan:6},40,24),z("hidup-5",{x:8},70,18),j("rumah-4",{kanan:2},-16,58),y("badan-5",{x:40},-4,50),A("batik-9",{x:12},46),v("hidup-3",{kanan:80},50,28)],amplop:[j("rumah-5",{x:4},-30,56),y("bunga-3",{kanan:56},6,44),A("rumah-7",{x:12},46),v("hidup-2",{kanan:66},40,46)],penutup:[j("batik-5",{x:0},-30,64),y("bunga-5",{kanan:50},-4,30),A("rumah-8",{x:46},60),v("hidup-1",{kanan:88},40,42)]}},da=420,ln={id:R,warna:{latar:m.soga,kartu:"#3A2014",kartu2:"#2F190F",emas:m.prada,aksen:m.pradaTerang,tinta:m.krem,tintaLembut:m.kremRedup,gelap:m.sogaTua},tanda:{g:"badan-4",w:24,h:r(24*N["badan-4"][1]/N["badan-4"][0])},tepi:dn,cadangan:[[J("kiri","hidup-4",20)],[B("kanan","bunga-5",20,14)]],kakiGaleri:un,berat:{g:"badan-1",w:da,h:x("badan-1",da),kiri:-30},bingkai:{g:"bingkai-2",ukuran:N["bingkai-2"],lubang:F["bingkai-2"],w:220},penutup:{g:"bingkai-1",ukuran:N["bingkai-1"],lubang:F["bingkai-1"],w:250,tinggi:r(x("bingkai-1",250)+6),atas:0},latarCss:["badan-4","badan-1","bingkai-2","bingkai-1","motif","badan-3"],motif:"motif",panggung:gn},ka=sn(ln),$=(a,t,n,i,o,p,d,l={})=>({gbr:U(a),...t,atas:n,lebar:i,tinggi:x(a,i),lapis:o,asal:p,pangkal:d,...l}),ba=(()=>{const a={nama:"wj-kuntum-ngengat",benda:[$("bunga-5",{kiri:12},-58,28,"belakang","atas","50% 0%"),$("hidup-3",{kanan:150},-16,16,"depan","kiri","50% 50%"),$("hidup-6",{kiri:186},-14,16,"depan","atas","50% 50%",{putar:14}),$("rumah-3",{kanan:-4},-50,48,"depan","kanan","100% 100%")]},t={nama:"wj-anglo-canting",benda:[$("bunga-4",{kiri:8},-56,30,"belakang","atas","50% 0%"),$("hidup-5",{kiri:150},-16,14,"depan","atas","50% 50%"),$("batik-4",{kanan:130},-20,16,"depan","bawah","50% 50%",{putar:-10}),$("batik-1",{kanan:8},-46,38,"depan","bawah","50% 100%",{tepi:!0})]},n={nama:"wj-tenggok-jalak",benda:[$("batik-7",{kiri:8},-40,42,"belakang","bawah","50% 100%"),$("hidup-4",{kanan:26},-34,26,"depan","kanan","50% 50%"),$("bunga-8",{kiri:120},-12,16,"depan","atas","50% 50%"),$("hidup-1",{kanan:-4},-44,42,"depan","bawah","50% 100%",{cermin:!0})]};return[a,t,n,fa(a)]})();ga(R,ba);ga(`${R}-hijab`,ba);const ha=`${R}-hijab`,ta={id:R,nama:"Wijayakusuma",rak:"gelap-emas",keluarga:"gelap-emas",deskripsi:"Batik tulis malam di halaman rumah Jawa: wijayakusuma mekar di para-para, kalian duduk di bale-bale. Diketuk, kelopaknya membuka, dan foto kalian terbentang di gawangan kain batik.",palet:{kertas:"#2B150C",kertas2:"#3A2014",tinta:"#EADBC0",aksen:"#C9A24A",aksen2:"#E3C27A"},huruf:"pinyon-playfair",sampul:"tengah",pola:"foto-kaca",bingkai:"persegi",ornamen:"tanpa",pembatas:"titik",latar:"polos",tombol:"pil",adegan:"taman",pembuka:"tirai",reveal:"kembang",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kisi",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:70,kurasi:"tayang",paket:"eksklusif"},mn={...ta,id:ha},kn=ua(ta,ka.pasang(ma("umum"))),bn=ua(mn,ka.pasang(ma("hijab"))),hn={nama:ta.nama,namaVarian:{judul:"Busana",butir:"Busana"},warna:[{id:"umum",nama:"Kebaya & beskap",cuplikan:"#EADBC0",modul:kn},{id:"hijab",nama:"Hijab & beskap",cuplikan:"#C9A24A",modul:bn}]},_n=ca(hn);for(const a of[R,ha])$a[a]="kisi",ja[a]="mekar",ya(a),Aa.add(a),va[a]="juntai";export{R as ID_WIJAYA,ha as ID_WIJAYA_HIJAB,hn as KELOMPOK_BUSANA_WIJAYA,_n as MODUL_WIJAYA,ta as RESEP_WIJAYA};
