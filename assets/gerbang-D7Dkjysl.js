import{e as g}from"./index-CVzbeSYj.js";import{m as sa,P as ga}from"./warna-DHYZKtv3.js";import{p as oa}from"./bersama-CGxNgKxu.js";import{c as la}from"./hidup-BR31IXeD.js";import{r as m,f as pa,R as h,D as ka,p as da,P as ua,g as ma,e as I,u as E,w as j,s as ha,t as ca,y as K,o as J,k as V,l as R,G as T,b as $a,i as ba,j as xa,c as fa,m as ya,n as wa,z as y,A as Aa,C as ja,E as za,B as Ga,a as Ka}from"./heavy-CDpBcMF6.js";import{K as Na,L as w,S as va}from"./kamera-satu-CS1ZLLOW.js";const gt={belakang:[629,1126],semak:[629,1126],"pohon-kiri":[629,1126],"pohon-kanan":[629,1126]},Ea={belakang:[720,1290],bingkai:[720,1290],tiang:[720,1290],"daun-kiri":[323,900],"daun-kanan":[326,900]},ot={belakang:[720,1290],rumput:[720,439]},Ra={x0:.15,xt:.4995,x1:.852,y0:.418,y1:.962},lt={y0:.66},Ta={langit:[720,1290],pergola:[720,1290],mancur:[720,1290],"mancur-b":[420,459],topiari:[720,1290],mawar:[720,1290],"mawar-b":[125,520],gantung:[720,1290],"gantung-b":[309,520],semak:[720,1290],"semak-b":[420,444]},pt={langit:[720,1289],jam:[720,1290],"jam-b":[230,520],rumah:[720,1290],"rumah-b":[420,315],rangkiang:[720,1290],"rangkiang-b":[336,520],sawah:[720,1290],rumput2:[720,1290],"rumput2-b":[420,395],padi:[720,1290],"padi-b":[420,509]},_a={"bk-atas":[720,1290],"bk-atas-b":[420,238],"bk-kiri":[720,1290],"bk-kiri-b":[164,364],"bk-kanan":[720,1290],"bk-kanan-b":[176,365],"bk-bawah":[720,1290]},La={"r-pakis":[220,377],"r-daun":[180,439],"r-lili":[220,362],"r-magnolia":[340,339],"r-sepatu":[260,347],"r-kupu":[120,87],"r-depan":[527,600]},Ia=".sd-rv",Ba=".tu-pas,.sd-dan";function Pa(a,t){return a.replace(/\.ek-h-teks>\*/g,`.ek-h-teks>:where(${Ia})`).replace(/\.sd-nm>\*/g,`.sd-nm>:where(${Ba})`).replace(/\.ek-px>\*/g,`.ek-px>:where(${t})`)}function kt(a){const t=new Set;for(const s of a)for(const r of s.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/g))r[2]&&t.add(r[2]);return[...t]}const Sa=400;function dt(a,t,s){if(!s.gerak||s.editor||typeof Image!="function"||typeof window>"u"||!t.length)return;const r=[...t];let k=!1,i=0,f=0;const l=window,n=$=>{if(k||typeof Image!="function")return;if(a.classList.contains("tu-membuka")){f=window.setTimeout(p,Sa);return}let d=0;for(;r.length&&(d===0||$&&$.timeRemaining()>4);){const z=new Image;z.decoding="async",z.src=r.shift(),typeof z.decode=="function"&&z.decode().catch(()=>{}),d+=1}p()};function p(){k||!r.length||(typeof l.requestIdleCallback=="function"?i=l.requestIdleCallback(n,{timeout:1500}):i=window.setTimeout(n,60))}p(),s.padaBersih(()=>{k=!0,typeof l.cancelIdleCallback=="function"&&l.cancelIdleCallback(i),window.clearTimeout(i),window.clearTimeout(f)})}const b={tunda:.75,lama:2.35,lengkung:Na.lengkung},X=(a=b.lama,t=b.tunda)=>`${a}s ${b.lengkung} ${t}s both`,N={geser:-400,lama:1.5,kertasTunda:.4,kertasLama:2.2},Ua=[30,45,60,75,90].map((a,t)=>[a,Math.round(Math.acos(1-t/4)*180/Math.PI*10)/10]),W={tunda:1.85,lama:1.85},o={...Ea,...Ta,..._a,...La},Ma=[["pakis",-48,420,110,4,1.8,7.8,"20% 100%","translate3d(-200px,120px,0) scale(1.15)",0],["daun",-58,200,90,5,1.8,6.8,"20% 100%","translate3d(-230px,10px,0) scale(1.2)",0],["lili",304,222,110,5,1.6,7.4,"80% 100%","translate3d(230px,40px,0) scale(1.2)",0],["magnolia",-70,-40,170,6,1.5,6.2,"0% 0%","translate3d(-280px,-200px,0) scale(1.3)",0],["sepatu",316,40,130,6,1.6,5.4,"100% 0%","translate3d(280px,-180px,0) scale(1.3)",0],["kupu",298,330,40,10,0,0,"50% 50%","translate3d(170px,-280px,0) scale(1.4)",0],["depan",-196,500,260,11,.5,5.2,"0% 100%","translate3d(-380px,320px,0) scale(1.8)",0],["depan2",250,-150,250,11,.5,6.1,"100% 0%","translate3d(400px,-340px,0) scale(1.8)",180]],Q={"jauh-ki":{anggota:["pakis","daun"],z:5,ke:"translate3d(-120px,10px,0) scale(1.1)"},"jauh-ka":{anggota:["lili"],z:5,ke:"translate3d(120px,10px,0) scale(1.1)"},"tengah-ki":{anggota:["magnolia"],z:6,ke:"translate3d(-230px,-60px,0) scale(1.25)"},"tengah-ka":{anggota:["sepatu","kupu"],z:6,ke:"translate3d(230px,-60px,0) scale(1.25)"},"depan-ki":{anggota:["depan"],z:11,ke:"translate3d(-380px,160px,0) scale(1.5)"},"depan-ka":{anggota:["depan2"],z:11,ke:"translate3d(380px,-160px,0) scale(1.5)"}},O=a=>`r-${a==="depan2"?"depan":a}`,Z=Ma.filter(([a])=>m(o,O(a))),_=(a,t)=>{const[s,r]=o[O(a)];return h(t*r/s)},M=m(o,"bk-atas")&&m(o,"bk-kiri")&&m(o,"bk-kanan")&&m(o,"bk-bawah"),D=[["atas",.4,7.6,"50% 0%","translate3d(0,-300px,0) scale(1.25)",.75],["kiri",.6,6.3,"0% 30%","translate3d(-260px,-40px,0) scale(1.15)",.85],["kanan",.5,5.4,"100% 30%","translate3d(260px,-60px,0) scale(1.2)",.95]],e={kertas:"#F4EFE3",kertas2:"#E9E2D0",hijau:"#2F4A33",zaitun:"#7B8446",krem:"#FBF8F0"},x=pa(o,"belakang",0),u=Ra,L={kiri:{x:h(x.x+u.x0*x.w),y:h(u.y0*x.h),w:h((u.xt-u.x0)*x.w),h:h((u.y1-u.y0)*x.h)},kanan:{x:h(x.x+u.xt*x.w),y:h(u.y0*x.h),w:h((u.x1-u.xt)*x.w),h:h((u.y1-u.y0)*x.h)}},F=36,Oa=F/720*100,Da=[[u.x0*100+.3,u.y1*100-.4],[u.x0*100+.3,61.5],[22,57.4],[30,54.6],[40,53.1],[u.xt*100,52.6],[60,53.1],[70,54.6],[78,57.4],[u.x1*100-.3,61.5],[u.x1*100-.3,u.y1*100-.4]],B=Da.map(([a,t])=>[a,Math.min(100,t+Oa)]),Fa=`polygon(evenodd,0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${B.map(([a,t])=>`${h(a)}% ${h(t)}%`).join(",")},${h(B[0][0])}% ${h(B[0][1])}%,0% 0%)`,P={x:180,y:540+F,skala:3.8},G={skala:1.3,asal:"50% 34%"},v={x:34,w:292,y:40,h:196},Ha=238,q={w:236},A={x:96,y:308,w:168,h:236},S={x:44,w:272,y:150},Ca={langit:m(o,"langit"),pergola:m(o,"langit")&&m(o,"pergola"),mancur:m(o,"langit")&&m(o,"mancur"),topiari:m(o,"langit")&&m(o,"topiari"),mawar:m(o,"mawar"),gantung:m(o,"gantung"),semak:m(o,"semak")},c=Ca,U={mawarX:134,mawarY:220},Ya=[...Object.entries(Q).map(([a,t])=>({n:`rg-${a}`,z:t.z,ke:t.ke,asal:"50% 48%"})),{n:"kupu",z:4,ke:"translate3d(0,-120px,0) scale(1.6)",asal:"50% 50%"},{n:"mawar",z:7,ke:"scale(2.6)",asal:"50% 70%",r1:"scale(1.03)",r1Asal:"50% 100%"},{n:"mawar2",z:7,ke:"scale(2.6)",asal:"50% 70%",r1:"scale(1.03)",r1Asal:"50% 100%"},{n:"gantung2",z:8,ke:"translate3d(0,-300px,0) scale(1.9)",asal:"50% 0%",r1:"translate3d(0,-14px,0)"},{n:"gantung",z:8,ke:"translate3d(0,-300px,0) scale(1.9)",asal:"50% 0%",r1:"translate3d(0,-14px,0)"},{n:"semak",z:9,ke:"translate3d(0,330px,0) scale(2.4)",asal:"50% 100%",r1:"translate3d(0,8px,0) scale(1.03)",r1Asal:"50% 100%"},{n:"kelopak",z:10,ke:"scale(1.8)",asal:"50% 40%",r1:"translate3d(0,30px,0) scale(1.2)"}],Xa=[["sinar",1.06,G.asal],["pergola",1.2,G.asal],["mancur",1.3,G.asal],["percik",1.3,G.asal],["topiari",1.45,G.asal],["kabut",1.5,G.asal]],aa=[[.167,.428],[.833,.428]],Wa=[[30,40,12,13,0,60,640],[120,-20,10,15,-4,-40,700],[210,10,13,12,-8,50,660],[300,-10,11,14,-2,-70,690],[80,100,9,16,-11,30,600],[250,60,12,13.5,-6,-30,620],[170,-30,10,15.5,-13,40,720],[340,80,9,12.5,-9.5,-50,600]],ta=(a,t=6)=>Ka(a,["#F2CFC9","#C98C8C"],Wa.slice(0,t)),qa=a=>V(a,"#9A7B54",[[440,470,20,17,-2,-1],[520,560,17,21,-9,1],[600,540,16,24,-15,-1]]);function Ja(a){const t=a.monogram();return t.classList.add("gt-mono"),t.append(g("b",{class:"gt-kilau ek-hd","aria-hidden":"true"})),[g("div",{class:"ek-l gt-depan","data-lapis":"depan"},g("div",{class:"gt-kertas","data-lapis":"kertas"},j("gerbang",M?"bk-bawah":"bingkai","gt-bingkai")),...M?D.map(([s,r,k,i])=>K("gerbang",`bk-${s}`,`gt-bk gt-bk-${s}`,"ek-ayun",`--ay:${r}deg;animation-duration:${k}s;transform-origin:${i}`)):[],g("div",{class:"gt-tiang-l","data-lapis":"tiang"},j("gerbang","tiang","gt-tiang")),g("i",{class:"gt-daun gt-daun-kiri fu-g-gerbang-daun-kiri","data-lapis":"daun-kiri","aria-hidden":"true"}),g("i",{class:"gt-daun gt-daun-kanan fu-g-gerbang-daun-kanan","data-lapis":"daun-kanan","aria-hidden":"true"}),g("div",{class:"gt-lampu","data-lapis":"lampu","aria-hidden":"true"},...aa.map(()=>g("i",{class:"ek-hd gt-halo"}))),g("div",{class:"sd-cv-t ek-teks gt-teks"},t,a.label,a.nama(!1,18),a.tgl)),R("gt-l gt-l-kupu","kupu",qa("")),...Object.entries(Q).map(([s,r])=>R(`gt-l gt-l-rg-${s}`,`rg-${s}`,...Z.filter(([k])=>r.anggota.includes(k)).map(([k,,,,,i])=>g("b",{class:`gt-rgh gt-rgh-${k}${i?` ${J(i)}`:""}`,"aria-hidden":"true"},g("i",{class:`gt-rg gt-rg-${k} ${"fu-g-gerbang-"+O(k)}`}))))),c.mawar?T("gt","gerbang","mawar","mawar","ek-ayun","--ay:.5deg;animation-duration:8s;transform-origin:50% 100%"):null,c.mawar?T("gt","gerbang","mawar2","mawar","ek-ayun","--ay:.5deg;animation-duration:9.2s;animation-delay:-2s;transform-origin:50% 100%"):null,c.gantung?T("gt","gerbang","gantung","gantung","ek-ayun","--ay:1.8deg;animation-duration:6s;transform-origin:20% 0%"):null,c.gantung?T("gt","gerbang","gantung2","gantung","ek-ayun","--ay:1.6deg;animation-duration:7.4s;animation-delay:-1.5s;transform-origin:80% 0%"):null,c.semak?R("gt-l gt-l-semak","semak",g("div",{class:"gt-semak-ki"},j("gerbang","semak","gt-g gt-g-semak gt-semak-isi")),g("div",{class:"gt-semak-ka"},j("gerbang","semak","gt-g gt-g-semak gt-semak-isi"))):null,R("gt-l gt-l-kelopak","kelopak",ta("")),$a("gt-kawanan","#9A7B54",[[170,470,14,-150,-330],[190,500,12,160,-300],[150,520,10,-120,-380],[210,450,11,130,-360]],"kupu"),g("div",{class:"ek-kaki gt-kaki"},a.kepada,a.tombol)]}function Va(a,t,s){a==="sampul"&&ma(t,"gt",(r,k)=>[g("div",{class:"gt-pergola"},g("div",{class:"gt-lubang"},k)),I("gt-px-depan",-60,...M?[...D.map(([i,f,l,n])=>K("gerbang",`bk-${i}`,`gt-h-bingkai gt-h-bk-${i}`,"ek-ayun",`--ay:${f}deg;animation-duration:${l+.7}s;transform-origin:${n}`)),K("gerbang","bk-bawah","gt-h-bingkai gt-h-bk-bawah")]:[K("gerbang","bingkai","gt-h-bingkai","ek-napas","--np:1.012;animation-duration:11s")],...c.mawar?[K("gerbang","mawar","gt-h-mawar","ek-ayun","--ay:.5deg;animation-duration:8.6s;transform-origin:50% 100%")]:[],...c.gantung?[K("gerbang","gantung","gt-h-gantung","ek-ayun","--ay:1.6deg;animation-duration:6.4s;transform-origin:20% 0%")]:[]),...["magnolia","lili","kupu"].filter(i=>m(o,`r-${i}`)).map(i=>g("div",{class:`ek-lh gt-h-rg gt-h-rg-${i}`,"aria-hidden":"true"},g("div",{class:`ek-hd ${i==="kupu"?"":J(1)}`},g("i",{class:`ek-isi fu-g-gerbang-r-${i}`})))),V("gt-h-kupu","#9A7B54",[[600,570,13,19,-6,1],[640,610,11,23,-14,-1]]),...c.semak?[K("gerbang","semak","gt-h-semak","ek-ayun","--ay:.8deg;animation-duration:9s;transform-origin:50% 100%")]:[],ta("gt-h-kelopak",4),r],[I("gt-px-jauh",150,c.langit?j("gerbang","langit","ek-h-latar gt-h-latar"):j("gerbang","belakang","ek-h-latar gt-h-latar"),E("gt","sinar",ha("",[{x:130,y:-40,w:60,h:470,r:-8,c:"rgba(255,250,232,.55)",l:10},{x:196,y:-40,w:44,h:450,r:6,c:"rgba(255,250,232,.45)",l:12.5,d:-4}])),...c.pergola?[E("gt","pergola",g("div",{class:"gt-hw"},j("gerbang","pergola","gt-hg gt-hg-pergola")))]:[]),I("gt-px-tengah",80,...c.mancur?[E("gt","mancur",g("div",{class:"gt-hw"},j("gerbang","mancur","gt-hg gt-hg-mancur")))]:[],E("gt","percik",ca("","naik","rgba(255,255,255,.9)",[[172,372,5,1.6,0,-14,-18],[182,370,4,1.7,-.5,10,-20],[176,374,4,1.5,-1,-4,-24],[186,376,5,1.8,-.9,16,-14],[168,378,4,1.6,-1.3,-18,-12],[180,368,3,1.4,-.3,2,-26]])),...c.topiari?[E("gt","topiari",g("div",{class:"gt-hw"},j("gerbang","topiari","gt-hg gt-hg-topiari")))]:[])],!0)}function Qa(a){const t=`${a} .sd-m1`,s=ga,r=x,k="1.5s cubic-bezier(.45,.05,.4,1) .1s both",i=X(),f=`box-shadow:0 0 0 1px ${e.hijau},0 0 0 4px ${e.krem},0 0 0 5px rgba(47,74,51,.5)`,l=n=>`transform:perspective(700px) rotateY(${n}deg)`;return`
${ba(a,"gerbang",o)}
${xa(a,e.kertas,!0)}
/* divisi 151: .ek-hero overflow:hidden (rangka bersama) menjadikannya wadah gulir: paralaks view() halaman 1 MATI
   (ukur-gulir-d151: laju semua lapis 1,0). Untuk Gerbang ditimpa clip; Lembah/Ranah/Kunang = usul ke induk. */
${a} .ek-hero,${a} .ek-hero>.ek-klip{overflow:clip}
/* juri d151 p1: laju gulir halaman 1 depan >= 2x latar (jauh 0,56 · tengah 0,78 · depan 1,19) = keyframe tema sendiri */
@keyframes gt-px-jauh{to{transform:translate3d(0,320px,0)}}@keyframes gt-px-tengah{to{transform:translate3d(0,160px,0)}}@keyframes gt-px-depan{to{transform:translate3d(0,-140px,0)}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline: view()){${a} .gt-hero.ek-hero:not(.sd-m1) .gt-px-jauh{animation-name:gt-px-jauh}${a} .gt-hero.ek-hero:not(.sd-m1) .gt-px-tengah{animation-name:gt-px-tengah}${a} .gt-hero.ek-hero:not(.sd-m1) .gt-px-depan{animation-name:gt-px-depan}}}
/* kaki halaman 1 menyatu ke kertas badan (tanpa garis lurus semak saat digulir) */
${a} .gt-hero::after{content:'';position:absolute;left:0;right:0;bottom:0;height:90px;z-index:6;pointer-events:none;background:linear-gradient(rgba(244,239,227,0),${e.kertas} 85%)}
${fa(a)}
${ya(a)}
${wa(a)}
${a}{background:${e.kertas}}
${a} .sd-isi{background:${e.kertas}}
${a} .gt-depan{z-index:3;transform-origin:${P.x}px ${P.y}px}
${y(`${a} .gt-kertas`,r)}
${a} .gt-kertas{background:radial-gradient(120% 80% at 50% 40%,${e.krem},${e.kertas} 60%,${e.kertas2})!important;clip-path:${Fa}}
${a} .gt-bingkai{position:absolute;inset:0;display:block}
${y(`${a} .gt-tiang`,r)}
${y(`${a} .gt-g`,r)}
${y(`${a} .gt-hg`,r)}
${a} .gt-tiang{z-index:2}
/* juri d151 p1: di layar pendek (pangkas P > 0) rombongan gerbang + kertas berlubang ikut turun 0,8 P, supaya Kepada +
   tombol (dijangkar P + 22) tetap di atas mahkota; tepi atas kertas tetap di luar layar (0,8 P < P) */
${a} .gt-tiang-l,${a} .gt-daun,${a} .gt-lampu,${a} .gt-kawanan{translate:0 calc(${F}px + ${s} * .8)}
${a} .gt-kertas{translate:0 calc(${s} * .8)}
${["kiri","kanan"].map(n=>`${a} .gt-daun-${n}{position:absolute;display:block;left:${L[n].x}px;top:${L[n].y}px;width:${L[n].w}px;height:${L[n].h}px;z-index:3;background-size:100% 100%;transform-origin:${n==="kiri"?"0%":"100%"} 50%;backface-visibility:hidden}`).join(`
`)}
/* halo lampu tiang (kode): berpendar pelan */
${a} .gt-lampu{position:absolute;left:0;top:0;width:360px;height:720px;z-index:4;pointer-events:none}
${aa.map(([n,p],$)=>`${a} .gt-halo:nth-child(${$+1}){left:${Math.round(r.x+n*r.w-22)}px;top:${Math.round(p*r.h-22)}px}`).join("")}
${a} .gt-halo{position:absolute;width:44px;height:44px;inset:auto;border-radius:50%;background:radial-gradient(circle,rgba(255,236,170,.85),rgba(255,226,150,.35) 40%,transparent 70%);animation:gt-halo 4s ease-in-out infinite alternate}
@keyframes gt-halo{from{opacity:.35}to{opacity:1}}
${a} .gt-halo:nth-child(2){animation-delay:-1.7s}
/* monogram inisial (data) dua warna bertumpuk: huruf pertama zaitun muda, kedua hijau tua, "&" disembunyikan */
${a} .gt-mono{position:relative;display:block;width:124px;height:96px;margin:0 auto 6px;overflow:hidden;font-family:'Playfair Display',Georgia,serif;font-weight:400;line-height:1;color:${e.hijau};text-shadow:none}
${a} .gt-mono>span{position:absolute;top:0;font-size:78px;line-height:1}
${a} .gt-mono>span:first-child{left:16px;color:${e.zaitun}}
${a} .gt-mono>span:last-child{left:52px;top:16px;color:${e.hijau}}
${a} .gt-mono>i{display:none}
${a} .gt-mono,${a} .gt-mono::before,${a} .gt-mono::after{border:0!important;background:none!important;box-shadow:none!important}
${a} .gt-mono::before,${a} .gt-mono::after{display:none!important}
/* kilau monogram: pita cahaya menyapu pelan (transform + opacity) */
${a} .gt-kilau{position:absolute;left:0;top:-20px;width:46px;height:160px;inset:auto;background:linear-gradient(90deg,transparent,rgba(255,252,236,.7),transparent);transform:translate3d(-80px,0,0) rotate(18deg);animation:gt-kilau 7s ease-in-out infinite}
@keyframes gt-kilau{0%,55%{transform:translate3d(-80px,0,0) rotate(18deg);opacity:0}62%{opacity:1}85%{transform:translate3d(190px,0,0) rotate(18deg);opacity:.9}100%{transform:translate3d(190px,0,0) rotate(18deg);opacity:0}}
${a} .gt-teks{position:absolute;left:${v.x}px;top:max(${v.y}px,calc(${s} + 22px));width:${v.w}px;min-height:${v.h}px;z-index:5;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;text-align:center;color:${e.hijau}}
${a} .gt-teks .sd-lb{color:${e.zaitun};letter-spacing:.26em;margin-top:4px}
${a} .gt-teks .sd-nm{margin-top:6px;font-size:24px;line-height:1.15;letter-spacing:.12em;color:${e.zaitun};max-width:100%}
${a} .gt-teks .sd-dan{color:${e.hijau}}
${a} .gt-teks .sd-cv-tgl{margin-top:8px;padding-top:8px;color:${e.hijau};letter-spacing:.14em;font-size:12px;text-transform:uppercase;background:linear-gradient(90deg,transparent,${e.zaitun},transparent) 50% 0/120px 1px no-repeat}
${a} .gt-kaki{position:absolute;left:50%;top:calc(max(${v.y}px,calc(${s} + 22px)) + ${Ha-v.y}px);width:${q.w}px;margin-left:-${q.w/2}px;z-index:12;padding:4px 12px 6px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;text-align:center;color:${e.hijau};background:radial-gradient(closest-side,rgba(251,248,240,.94),rgba(251,248,240,.78) 62%,rgba(251,248,240,0))}
${a} .gt-kaki .sd-lb{color:${e.zaitun}}
${a} .gt-kaki .sd-btn{margin-top:6px;background:${e.hijau};border-color:${e.hijau};color:${e.krem};border-radius:2px;box-shadow:none}
${a} .gt-kawanan{z-index:11}
/* lukisan baru diletakkan lewat kode (persen bingkai penuh, dibaca dari berkas induk) */
${a} .gt-g-mawar{transform:translate3d(-134px,${U.mawarY}px,0)}
${a} .gt-g-mawar2{transform:translate3d(${U.mawarX}px,${U.mawarY}px,0) scaleX(-1)}
${a} .gt-g-gantung{transform:translate3d(-20px,-30px,0) scale(.5);transform-origin:0 0}
${a} .gt-g-gantung2{transform:translate3d(20px,-30px,0) scale(-.5,.5);transform-origin:100% 0}
${a} .gt-hw{position:absolute;left:0;top:0;width:360px;height:720px}
${a} .gt-hg-mancur{transform:translate3d(0,20px,0) scale(.55);transform-origin:50% 75%}
${a} .gt-hg-topiari{transform:translate3d(0,120px,0)}
${a} .gt-g-semak{transform:translate3d(0,90px,0)}
${Aa(a,"gt",Ya.map((n,p)=>({...n,lama:b.lama,tunda:h(b.tunda+p%4*.03)})),b.lengkung)}
/* putaran aset d151: ranting botani terpisah di tepi, tiap ranting bergoyang sendiri (tempo beda) dari pangkalnya */
/* d190 rem (d187: lukis 949 vs 309 md, tata 857 vs 223 md sepanjang ritual): pembungkus goyang SEUKURAN ranting (dulu
   360 x 720 penuh tiap ranting = 8 lapis selayar yang ikut di-zoom kamera 1,3-2,8x dan diraster ulang). Pangkal goyang
   sama (relatif kotak ranting), jadi rupa tidak berubah. */
${a} .gt-rgh{position:absolute;display:block}
${a} .gt-rg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;background-size:100% 100%!important;aspect-ratio:auto!important}
${Z.map(([n,p,$,d,,z,H,na,,C])=>{const Y=_(n,d),[ea,ra]=na.split(" ").map(ia=>parseFloat(ia)/100);return`${a} .gt-rgh-${n}{left:${p}px;top:${$}px;width:${d}px;height:${Y}px;transform-origin:${h(d*ea)}px ${h(Y*ra)}px${z?`;animation-duration:${H}s;animation-timing-function:ease-in-out;animation-delay:${(-H*.37).toFixed(2)}s;animation-iteration-count:infinite;animation-direction:alternate`:""}}${C?`${a} .gt-rg-${n}{transform:rotate(${C}deg)}`:""}`}).join("")}
${a} .sd-m1 .gt-rgh,${a}[data-ek-jeda] .gt-rgh{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){${a} .gt-rgh,${a} .gt-rg-kupu,${a} .gt-h-rg-kupu .ek-isi{animation:none!important}}
${a} .sd-m1 .gt-h-bingkai,${a} .sd-m1 .gt-h-rg{will-change:auto}
${a} .sd-m1 .gt-l[data-lapis^='rg-']{will-change:auto}
@keyframes gt-kepak{from{transform:scaleX(1)}to{transform:scaleX(.3)}}
${a} .gt-rg-kupu{animation:gt-kepak .32s ease-in-out infinite alternate}
${a} .sd-m1 .gt-rg-kupu{animation-play-state:paused}
/* semak dibelah: rumpun kiri + kanan di tepi, turun 150 px (gerbang utuh di tengah) */
${a} .gt-semak-ki,${a} .gt-semak-ka{position:absolute;top:0;width:150px;height:720px;overflow:clip}
${a} .gt-semak-ki{left:0}
${a} .gt-semak-ka{left:210px}
${a} .gt-semak-ki .gt-semak-isi{transform:translate3d(-36px,150px,0)}
${a} .gt-semak-ka .gt-semak-isi{transform:translate3d(-174px,150px,0)}
/* divisi 151: potongan bingkai botani, tiap potong tersentak lalu keluar ke arahnya sendiri (laju beda dari kamera) */
${y(`${a} .gt-bk`,r)}
/* d212: tanpa sentakan 28% dan tanpa tempo sendiri: ikut kamera satu, mulai bergeser 0,05 dtk per potong (paralaks) */
${D.map(([n,,,p,$],d)=>`${a} .gt-bk-${n}{transform-origin:${p}}@keyframes gt-bk-${n}{to{transform:${$}}}${t} .gt-bk-${n}{animation:gt-bk-${n} ${b.lama}s ${b.lengkung} ${h(b.tunda-.35+d*.05)}s forwards}`).join("")}
/* BUKAAN babak 1: gerbang bergetar dua kali (kunci dibuka), halo membesar, tulisan pudar; lalu daun berayun */
/* d212: ayunan daun dulu satu segmen 30-100% berlengkung awal-pelan: lebar tampak (cos sudut) diam 0,55-0,93 dtk lalu
   ambruk 141 -> 7 px dalam 0,4 dtk (rekam: pop 0,97-1,18 dtk). Kini sudut dipilih supaya LEBAR TAMPAK menyusut rata
   (cos = 1, .75, .5, .25, 0 di 30-90%), lalu melambat sampai 104 derajat. Getar kunci 0-30% tetap. */
${["kiri","kanan"].map(n=>{const p=n==="kiri"?-1:1,$=Ua.map(([d,z])=>`${d}%{${l(p*z)};animation-timing-function:${d<90?"linear":"cubic-bezier(.2,.6,.4,1)"}}`).join("");return`@keyframes gt-buka-${n}{0%{${l(0)}}8%{${l(p*5)}}15%{${l(0)}}22%{${l(p*4)}}${$}100%{${l(p*104)}}}`}).join("")}
${t} .gt-daun-kiri{animation:gt-buka-kiri ${k}}
${t} .gt-daun-kanan{animation:gt-buka-kanan ${k}}
@keyframes gt-r1-halo{to{transform:scale(1.8);opacity:1}}
${t} .gt-halo{animation:gt-r1-halo ${ja()}}
/* d212: tulisan sampul PERGI ke atas (geser saja, lengkung kamera), bukan pudar */
@keyframes gt-r1-teks{to{transform:translate3d(0,${N.geser}px,0)}}
${t} .gt-teks{animation:gt-r1-teks ${N.lama}s ${b.lengkung} .05s both}
/* BUKAAN babak 2: kamera berjalan masuk lewat lubang gerbang */
@keyframes gt-jalan{to{transform:scale(${P.skala})}}
/* juri p1 #1: kertas krem memudar saat kamera masuk (tidak ada layar krem kosong 0,9-1,4 dtk; lorong sudah di belakang) */
/* juri d151 p2: kertas TERSIBAK ke atas (bukan pudar) sesudah daun gerbang terbuka: krem atas pergi, taman tetap utuh */
@keyframes gt-r2-kertas{to{transform:translate3d(0,-780px,0)}}
/* juri d151 p1: taman tidak boleh tembus SEBELUM gerbang terbuka; kertas lewat kamera (skala) dan baru hilang sesudah lubangnya melewati layar */
/* putaran ukur: kertas tersibak lebih awal (0,8 dtk), jadi sepertiga atas tidak krem polos di 1,2-1,4 dtk */
/* d212: 780 px dalam 0,6 dtk = pop selayar 1,06-1,18 dtk; kini 2,2 dtk lengkung kamera (laju puncak ±1/3) */
${t} .gt-kertas{animation:gt-r2-kertas ${N.kertasLama}s ${b.lengkung} ${N.kertasTunda}s both}
${t} .gt-depan{animation:gt-jalan ${i}}
/* d212: Kepada + tombol ikut tulisan (satu blok ke atas, keluar layar), bukan pudar + turun 40 px */
@keyframes gt-kaki-turun{to{transform:translate3d(0,${N.geser}px,0)}}
${t} .gt-kaki{animation:gt-kaki-turun ${N.lama}s ${b.lengkung} .05s both;pointer-events:none}
/* halaman pertama: taman (latar sampul) membesar pelan ke arah pergola; lapis kode/lukisan baru dengan laju sendiri */
${y(`${a} .gt-h-latar`,r)}
${a} .gt-h-latar{z-index:0;transform:scale(${c.langit?1.05:G.skala});transform-origin:${G.asal}}
${a}:has(.tu-sampul) .ek-hero:not(.sd-m1) .gt-h-latar{transform:none}
${a}:has(.tu-sampul) .ek-hero:not(.sd-m1) .gt-h-dunia{visibility:hidden}
@keyframes gt-datang-latar{from{transform:none}}
${t} .gt-h-latar{animation:gt-datang-latar ${i}}
${za(a,"gt",Xa,X())}
${y(`${a} .gt-h-bingkai`,r)}
${y(`${a} .gt-h-mawar`,r)}
${y(`${a} .gt-h-gantung`,r)}
${a} .gt-h-bingkai{z-index:4;transform:scale(1.2);transform-origin:50% 46%;pointer-events:none}
${a} .gt-h-mawar{z-index:5;transform:translate3d(-150px,140px,0) scale(.9)}
${a} .gt-h-gantung{z-index:5;transform:translate3d(-30px,-40px,0) scale(.45);transform-origin:0 0}
@keyframes gt-datang-bingkai{from{transform:scale(2.6)}}
@keyframes gt-datang-mawar{from{transform:translate3d(-330px,40px,0) scale(1.6)}}
@keyframes gt-datang-gantung{from{transform:translate3d(-30px,-300px,0) scale(.6)}}
${t} .gt-h-bingkai{animation:gt-datang-bingkai ${i}}
/* divisi 151: potongan bingkai halaman pertama MENDARAT satu-satu dari arahnya (atas, kiri, kanan, bawah) */
${a} .gt-h-bk-atas,${a} .gt-h-bk-kiri,${a} .gt-h-bk-kanan,${a} .gt-h-bk-bawah{transform-origin:50% 46%}
@keyframes gt-h-bk-atas{from{transform:translate3d(0,-260px,0) scale(1.3)}}
@keyframes gt-h-bk-kiri{from{transform:translate3d(-240px,0,0) scale(1.25)}}
@keyframes gt-h-bk-kanan{from{transform:translate3d(240px,0,0) scale(1.25)}}
@keyframes gt-h-bk-bawah{from{transform:translate3d(0,260px,0) scale(1.3)}}
/* d212: benda halaman 1 DATANG dengan lengkung deselerasi kamera-satu (dulu awal-cepat .22,.61,.36,1 / lengkung kamera lama) */
${["atas","kiri","kanan","bawah"].map((n,p)=>`${t} .gt-h-bk-${n}{animation:gt-h-bk-${n} 1.6s ${w} ${(1.6+p*.16).toFixed(2)}s backwards}`).join("")}
${t} .gt-h-mawar{animation:gt-datang-mawar 1.8s ${w} 1.5s both}
${t} .gt-h-gantung{animation:gt-datang-gantung 1.5s ${w} ${h(Ga.b3.mulai-.55)}s both}
${a} .gt-px-depan{z-index:4}
${y(`${a} .gt-h-semak`,r)}
${a} .gt-h-semak{z-index:5;transform:translate3d(0,70px,0)}
@keyframes gt-datang-semak{from{transform:translate3d(0,330px,0) scale(1.4)}}
${t} .gt-h-semak{animation:gt-datang-semak 1.9s ${w} 1.0s both}
${a} .gt-h-kupu,${a} .gt-h-kelopak{z-index:5}
${a} .gt-h-rg{z-index:5}
${a} .gt-h-rg>.ek-hd{animation-duration:6.6s;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}
${m(o,"r-magnolia")?`${a} .gt-h-rg-magnolia{left:-62px;top:-34px;width:150px;height:${_("magnolia",150)}px;transform-origin:0 0}`:""}
${m(o,"r-lili")?`${a} .gt-h-rg-lili{left:300px;top:332px;width:100px;height:${_("lili",100)}px;transform-origin:80% 100%}`:""}
${m(o,"r-kupu")?`${a} .gt-h-rg-kupu{left:274px;top:286px;width:34px;height:${_("kupu",34)}px}${a} .gt-h-rg-kupu .ek-isi{animation:gt-kepak .3s ease-in-out infinite alternate}`:""}
@keyframes gt-h-rg-ki{from{transform:translate3d(-220px,-120px,0) scale(1.3)}}
@keyframes gt-h-rg-ka{from{transform:translate3d(220px,80px,0) scale(1.3)}}
@keyframes gt-h-rg-kupu{from{transform:translate3d(120px,140px,0) scale(.6)}}
${t} .gt-h-rg-magnolia{animation:gt-h-rg-ki 1.6s ${w} 1.8s backwards}
${t} .gt-h-rg-lili{animation:gt-h-rg-ka 1.6s ${w} 1.95s backwards}
/* d212: kupu ranting dulu 2,4 + 1,6 = 4,0 dtk > ritual 3,9 (sisa 167-183 md diputus saat tukar kelas); kini habis 3,7 dtk */
${t} .gt-h-rg-kupu{animation:gt-h-rg-kupu 1.6s ${w} 2.1s backwards}
/* d212: kupu + kelopak halaman 1 datang dari luar layar (geser), bukan ek-susul (pudar + 60 px); habis 3,7 dtk */
@keyframes gt-h-kupu-datang{from{transform:translate3d(0,200px,0)}}
@keyframes gt-h-kelopak-datang{from{transform:translate3d(0,-260px,0)}}
${t} .gt-h-kupu{animation:gt-h-kupu-datang 1.5s ${w} 2.2s both}
${t} .gt-h-kelopak{animation:gt-h-kelopak-datang 1.5s ${w} 2.15s both}
/* d212: foto pergola NAIK dari kaki layar (transform saja), bukan ditahan opacity 0 lalu dipudarkan (pasangTahan) */
@keyframes gt-foto-naik{from{transform:translate3d(0,${720-A.y+30+va}px,0)}}
${t} .gt-pergola{animation:gt-foto-naik ${W.lama}s ${w} ${W.tunda}s both}
/* foto di bingkai LENGKUNG (pergola), garis hijau ganda + kertas */
${a} .gt-pergola{position:absolute;left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px;z-index:2;padding:7px;box-sizing:border-box;border-radius:${A.w/2}px ${A.w/2}px 4px 4px;background:${e.krem};${f},0 18px 30px -14px rgba(30,40,30,.5)}
${a} .gt-lubang{position:relative;width:100%;height:100%;overflow:hidden;border-radius:${A.w/2-7}px ${A.w/2-7}px 2px 2px;box-shadow:inset 0 0 0 1px ${e.hijau};background:${e.kertas2}}
${a} .gt-h-teks::before{content:"";position:absolute;left:-34px;right:-34px;top:-14px;bottom:-14px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(251,248,240,.96),rgba(251,248,240,.82) 58%,rgba(251,248,240,0))}
${a} .gt-h-teks{left:${S.x}px;top:max(${S.y}px,calc(${s} + 16px));width:${S.w}px;color:${e.hijau};text-shadow:0 0 6px ${e.krem},0 0 14px ${e.krem},0 0 26px ${e.krem}}
${a} .gt-h-teks .sd-lb{color:${e.zaitun};letter-spacing:.26em}
${a} .gt-h-teks .sd-nm{margin-top:4px;font-size:26px;line-height:1.12;letter-spacing:.1em;color:${e.hijau};max-width:100%}
${a} .gt-h-teks .sd-hero-tgl{color:${e.hijau}}
@media (prefers-reduced-motion:reduce){${a} .gt-kilau,${a} .gt-halo{animation:none!important}${a} .gt-kilau{display:none}}`}function Za(a,t,s=`${t} .sd-m1 `,r=!1){const k=new Set;for(const[,i,f]of a.matchAll(/([^{}\n]*)\{([^{}]*animation[^{}]*)\}/g))for(const l of i.split(",").map(n=>n.trim()))!l.startsWith(s)&&f.includes("animation")&&k.add(l);return a.replace(/([^{}\n]*)\{animation:([^{};]+)\}/g,(i,f,l)=>{const n=f.split(",").map(d=>d.trim());if(!n.every(d=>d.startsWith(s))||l.includes("play-state")||r&&!/forwards/.test(l)||n.some(d=>k.has(`${t} ${d.slice(s.length)}`)))return i;const p=n.map(d=>`${t} ${d.slice(s.length)}`).join(","),$=n.join(",");return`${p}{animation:${l};animation-play-state:paused}${$}{animation-play-state:running}`})}const at=".ek-h-latar,.ek-kode,.gt-hw,.ek-lh";function ut(){return{susun:"gerbang-taman-monogram",sampul:Ja,bagian:Va,css:a=>Pa(`${la(a)}${Za(Qa(a),a)}`,at),sesudah:(a,t)=>{t.gerak&&(da(a,t),sa()!=="hemat"&&oa(a,t,".gt-tanpa-foto-tahan","[data-gt-teks]","ek-tunggu",ua))},durasiBuka:ka,porsiSambung:.3}}export{gt as L,lt as R,pt as a,ot as b,La as c,Za as d,_a as e,Ta as f,Ea as g,ut as h,dt as p,Pa as t,kt as u};
