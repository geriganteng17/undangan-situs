import{b as C}from"./mesin-C1Ly7-Ff.js";import{d as H}from"./badan-DfWZNe2E.js";import{e as o,aQ as S}from"./index-OlkI3yIe.js";import{v as Y,m as q,w as J,P as X,p as yt,i as Ga}from"./warna-B27sBZ23.js";import{p as W,c as Q,g as b,a as V,A as Za}from"./hidup-lQ5FarBG.js";import{t as Z}from"./ritme-CFNcITNC.js";import"./galeri-ragam-BAEXwA0b.js";import"./lukis-DzJDFBtR.js";import"./pustaka-teks-CkTAgfbt.js";import"./benda-B5VwcSY2.js";const wt="elegan-kalkir",at="kalkir",tt=a=>`tema/aset/${at}/unik/${a}.svg`,sa=tt,vt=a=>`url("/Program%20Files/Git/${sa(a)}")`,g={kertas:"#F3EFE7",kertas2:"#E9E3D7",gading:"#FBF9F4",tinta:"#2A2622",tinta2:"#4A433B",taupe:"#7E6C4E"},At={sisi:36,atas:34,kaki:170,mAtas:18,mKaki:146},Sa={bawah:40,m:22},jt={angkat:{tunda:.12,lama:1.25,lengkung:"cubic-bezier(.45,0,.25,1)"},turun:{tunda:.95,lama:1.6,lengkung:"cubic-bezier(.65,0,.35,1)"}},Et=2800,pa=720,zt=[{g:sa("pita"),x:120,y:-16,w:120,o:"50% 0%",masuk:"mendarat",a:.6,l:7.2}];function Gt(a){const t=a.foto("pasangan","kk-f");return[o("div",{class:"kk-foto"},t??o("i",{class:"kk-f kk-f--polos","aria-hidden":"true"})),o("i",{class:"kk-redup","aria-hidden":"true"}),o("div",{class:"kk-lembar"},o("div",{class:"sd-cv-t kk-teks"},a.label,a.nama(!0,26),a.tgl,o("i",{class:"kk-gr","aria-hidden":"true"}),a.kepada),b("kk-engsel",zt)),o("div",{class:"kk-kaki"},a.tombol)]}const St=[{g:sa("gipsofila-b"),x:0,kanan:-44,y:-40,w:58,r:24,o:"50% 100%",masuk:"tumbuh",a:1.2,l:7.6},{g:sa("gipsofila-c"),x:0,kanan:-22,y:-18,w:42,r:44,o:"50% 100%",masuk:"tumbuh",a:1.2,l:6.8,d:-2},{g:sa("daun-kering"),x:-30,y:0,bawah:-36,w:46,r:-62,o:"50% 100%",masuk:"sibak-ki",a:.6,l:8.2}];function It(a,t,n){if(a!=="sampul")return;t.classList.add("kk-hero","gu-lewati");const e=t.querySelector(":scope > .sd-hero-foto");e&&!e.querySelector(".tu-foto-kosong")?e.append(b("kk-h-hias",St)):e||t.classList.add("kk-hero--polos")}const va=X,nt=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .55 0 0 0 0 .52 0 0 0 0 .48 0 0 0 .1 0'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>")}")`,Ia=nt;function Nt(a){const t=`${a}.sd-m1`,n=jt,e=`${n.angkat.lama}s ${n.angkat.lengkung} ${n.angkat.tunda}s both`,i=`${n.turun.lama}s ${n.turun.lengkung} ${n.turun.tunda}s both`,u=At;return`
${V(a,at)}
${a}{background:${g.kertas}}
${a} .sd-lk,${a} .sd-ptk{display:none}
${a} .sd-btn{background:${g.gading};color:${g.tinta};border:1px solid ${g.tinta};border-radius:0;font-weight:500;letter-spacing:.24em}
${a} .sd-btn--tipis{background:none;color:${g.tinta};border-color:${g.taupe}}
/* ---------- sampul: foto di bawah selembar kalkir */
${a} .fu-cv{background:transparent!important;perspective:1100px;perspective-origin:50% 0}
${a} .kk-foto{position:absolute;inset:0;z-index:1;overflow:hidden;background:${g.kertas2}}
${a} .kk-foto>.kk-f{position:absolute;inset:0;width:100%;height:100%;margin:0;border:0;border-radius:0}
${a} .kk-foto>.kk-f>img,${a} .kk-foto>.kk-f>svg{width:100%;height:100%;object-fit:cover;object-position:50% 34%}
${a} .kk-f--polos{display:block;background:linear-gradient(180deg,${g.kertas2},#DCD4C6)}
${a} .kk-redup{position:absolute;left:0;right:0;bottom:0;height:42%;z-index:2;background:linear-gradient(180deg,rgba(42,38,34,0),rgba(42,38,34,.38));pointer-events:none}
${a} .kk-lembar{position:absolute;z-index:3;left:${u.sisi}px;right:${u.sisi}px;top:max(${u.atas}px,calc(${va} + ${u.mAtas}px));bottom:max(${u.kaki}px,calc(${va} + ${u.mKaki}px));transform-origin:50% 0;
 background:linear-gradient(180deg,rgba(248,245,238,.82),rgba(248,245,238,.74) 60%,rgba(248,245,238,.8)),${nt};border:1px solid rgba(255,255,255,.6);border-radius:2px;
 box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 18px 30px -18px rgba(40,34,26,.45),0 2px 6px rgba(40,34,26,.12)}
${a} .kk-lembar::after{content:"";position:absolute;right:-1px;bottom:-1px;width:44px;height:44px;background:linear-gradient(135deg,rgba(248,245,238,0) 50%,rgba(236,231,221,.96) 50%,${g.gading} 100%);box-shadow:-6px -6px 10px -6px rgba(40,34,26,.35);clip-path:polygon(100% 0,0 100%,100% 100%)}
/* bidang tenang di belakang tulisan: lajur tengah lembar hampir pekat, tepi kiri-kanan lembar tetap tembus (foto terlihat) */
${a} .kk-lembar::before{content:"";position:absolute;left:0;right:0;top:0;bottom:0;background:linear-gradient(90deg,rgba(251,249,244,0) 0,rgba(251,249,244,.86) 14%,rgba(251,249,244,.86) 86%,rgba(251,249,244,0) 100%);pointer-events:none}
${a} .kk-engsel{overflow:visible}
${a} .kk-teks{position:absolute;left:16px;right:16px;top:50%;transform:translateY(-50%);z-index:2;width:auto;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${g.tinta}}
${a} .kk-teks .sd-lb{color:${g.taupe};letter-spacing:.3em}
${a} .kk-teks .sd-nm{margin-top:14px;color:${g.tinta}}
${a} .kk-teks .sd-nm .sd-dan{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:40px;line-height:1;color:#8C7650;margin:-4px 0 -6px}
${a} .kk-teks .sd-cv-tgl{margin-top:12px;color:${g.tinta2};letter-spacing:.24em}
${a} .kk-gr{display:block;width:44px;height:1px;margin:16px auto 14px;background:${g.taupe}}
${a} .kk-teks .sd-cv-kpd{color:${g.tinta2}}
${a} .kk-teks .sd-tamu{color:${g.tinta}}
${a} .kk-kaki{position:absolute;z-index:4;left:24px;right:24px;bottom:max(${Sa.bawah}px,calc(${va} + ${Sa.m}px));display:flex;justify-content:center}
${a} .kk-kaki .sd-btn{width:auto;min-width:0;margin:0;background:${g.gading};border-color:${g.gading};box-shadow:0 10px 20px -12px rgba(30,24,18,.6)}
/* ---------- BUKAAN: lembar berputar di engsel atas lalu terangkat; kamera turun (keyframe hanya 'to') */
@keyframes kk-angkat{45%{transform:rotateX(58deg) translate3d(0,-16px,0)}to{transform:rotateX(66deg) translate3d(0,-820px,0)}}
@keyframes kk-naik{to{transform:translate3d(0,-${pa}px,0)}}
@keyframes kk-naik-redup{to{transform:translate3d(0,-${pa+40}px,0)}}
${t} .kk-lembar{animation:kk-angkat ${e}}
${t} .kk-foto{animation:kk-naik ${i}}
${t} .kk-redup,${t} .kk-kaki{animation:kk-naik-redup ${i}}
${t} .kk-teks,${t} .kk-kaki{pointer-events:none}
/* tabir rangka (latar sampul yang dipudarkan sepanjang ritual) dikosongkan: halaman pertama datang dengan GERAK, tidak tembus-pudar */
${t} .tu-tabir{background:transparent!important}
/* halaman pertama datang dari BAWAH dengan tempo yang sama (keyframe hanya 'from') */
@keyframes kk-datang{from{transform:translate3d(0,${pa}px,0)}}
@keyframes kk-datang-jauh{from{transform:translate3d(0,${pa+60}px,0)}}
${t} .kk-hero>.sd-hero-foto,${t} .kk-hero>.sd-lb{animation:kk-datang ${i}}
${t} .kk-hero>.sd-lebar,${t} .kk-hero>.sd-hero-tgl{animation:kk-datang-jauh ${i}}
/* ---------- halaman pertama: passe-partout + pita kalkir bernama. Reveal mesin dimatikan: gerak datangnya milik bukaan. */
${a}.sd-js .kk-hero>.sd-rv{opacity:1;transform:none;transition:none}
${a} .kk-hero{position:relative;overflow:hidden;overflow:clip;justify-content:center;padding-top:56px;padding-bottom:64px;color:${g.tinta};background:radial-gradient(120% 70% at 50% 30%,${g.gading} 0,#EFEAE0 70%,${g.kertas} 100%)}
${a} .kk-hero>.sd-lb{order:-1;margin:0 0 22px;color:${g.taupe};letter-spacing:.3em}
${a} .kk-hero>.sd-hero-foto{position:relative;z-index:1;width:236px;height:318px;margin:0 auto;padding:0;border:0;border-radius:0;background:${g.gading};box-shadow:0 0 0 8px ${g.gading},0 0 0 9px rgba(120,108,92,.25),0 26px 34px -22px rgba(40,34,26,.6);overflow:visible}
${a} .kk-hero>.sd-hero-foto>.sd-fr{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;border:0}
${a} .kk-hero>.sd-hero-foto>.sd-fr>img,${a} .kk-hero>.sd-hero-foto>.sd-fr>svg{object-position:50% 28%}
${a} .kk-h-hias{overflow:visible;z-index:2}
${a} .kk-hero>.sd-lebar{position:relative;z-index:3;align-self:stretch;margin:-58px 22px 0;padding:18px 12px 16px;background:rgba(248,245,238,.92);box-shadow:0 10px 18px -12px rgba(40,34,26,.4),0 1px 0 rgba(255,255,255,.7) inset}
${a} .kk-hero .sd-nm{color:${g.tinta}}
${a} .kk-hero .sd-nm--susun{display:flex;flex-flow:row wrap;justify-content:center;align-items:baseline;column-gap:10px;row-gap:0;font-size:40px;line-height:1.1}
${a} .kk-hero .sd-nm--susun>*{margin:0}
${a} .kk-hero .sd-nm .sd-dan{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;color:#8C7650}
${a} .kk-hero>.sd-hero-tgl{margin-top:22px;color:${g.tinta2};border:0;letter-spacing:.26em}
${a} .kk-hero--polos>.sd-lebar{margin-top:0}
@media (prefers-reduced-motion:reduce){${a} .kk-lembar,${a} .kk-foto,${a} .kk-redup,${a} .kk-kaki,${a} .kk-hero>*{animation:none!important}}`}function _t(a){return`${Q(a)}${J(a)}${Nt(a)}`}const Ft={susun:"kalkir-engsel",sampul:Gt,bagian:It,css:_t,sesudah:(a,t)=>{!t.gerak||q()==="hemat"||W(a,t)},durasiBuka:Et,porsiSambung:.36,fotoHalaman(a){const t=a.data.bagian.galeri.isi.foto;return Y(a,[a.data.bagian.sampul.isi.foto,t[0],t[1]])}},ra=tt,ga={atas:96,bawah:44},Lt="lembar",I=(a,t,n,e,i={})=>({g:ra(a),x:-Math.round(n*.32),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ki",a:1.2,l:7.4,...i}),N=(a,t,n,e,i={})=>({g:ra(a),x:0,kanan:-Math.round(n*.32),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ka",a:1.2,l:7.8,...i}),Na={g:ra("lembar"),x:0,y:6,w:360,wp:100,masuk:"mendarat",a:0,k:"kk-berat"},h=(a,t,n={})=>({rata:a,lapis:[{d:"tengah",isi:t}],...n}),Tt={id:"elegan-kalkir",bagian:{ayat:h("tengah",[I("gipsofila-a",70,76,34)]),mempelai:h("tengah",[N("daun-kering",120,56,-28)],{foto:"kalkir"}),acara:{rata:"tengah",lapis:[{d:"jauh",isi:[Na]},{d:"tengah",isi:[N("gipsofila-b",160,70,-30)]}]},hitungMundur:h("tengah",[I("gipsofila-c",40,60,40)]),cerita:h("kiri",[N("gipsofila-a",90,70,-36)]),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:[Na]},{d:"tengah",isi:[I("daun-kering",150,54,30)]}],hiasFoto:[{g:ra("simpul"),x:0,kanan:-14,y:-16,w:40,r:14,o:"50% 30%",masuk:"mendarat",a:.6,l:7}]},rsvp:h("tengah",[N("gipsofila-c",60,60,-40)]),amplop:h("tengah",[I("gipsofila-b",70,66,32)]),penutup:{rata:"tengah",foto:"mat",lapis:[{d:"tengah",isi:[I("gipsofila-a",40,74,30),N("daun-kering",120,52,-32)]}],hiasFoto:[{g:ra("simpul"),x:-14,y:-18,w:44,r:-10,o:"50% 30%",masuk:"mendarat",a:.6,l:7.4}]}},cadangan:[h("tengah",[N("gipsofila-c",50,56,-36)]),h("tengah",[I("daun-kering",60,50,30)])],fotoTambahan:{penyela:"latar",penutup:"mat"},galeriLatar:{cara:"latar",minFoto:4},kelompokFoto:{kalkir:"bingkai",latar:"latar",lepas:"ornamen",mat:"bingkai","halaman-pertama":"bingkai"},css:Bt};function Bt(a){const t=`${a} .tu-isi>.bd-s`,n=`background:linear-gradient(180deg,rgba(251,249,244,.86),rgba(248,245,238,.78)),${Ia};border:1px solid rgba(255,255,255,.7);box-shadow:0 0 0 4px rgba(251,249,244,.5),0 0 0 5px rgba(126,108,78,.28),0 14px 24px -18px rgba(40,34,26,.45)`;return`
/* latar SATU dan menerus (butir 12.1) */
${a} .sd-isi,${a} .tu-isi{background:${g.kertas} ${Ia}}
${t}{background:transparent;padding-top:${ga.atas}px;padding-bottom:${ga.bawah}px;color:${g.tinta}}
${t} .sd-kp{position:relative}
/* ruang teks (uji pendopo-ruang): huruf badan >= 14 px, termasuk label kecil mesin */
${t} .sd-ig,${t} .sd-opt span,${t} .tu-ics,${t} .tu-video-luar{font-size:14px}
${t} .sd-hm-b span{font-size:14px;letter-spacing:.06em}
${t} .sd-nm .sd-dan,${t} .sd-org-n .sd-dan{font-size:max(14px,.6em)}
${t} .sd-pn-foto~* .sd-dan,${t}[data-bagian=penutup] .sd-dan{font-size:max(16px,.7em)}
/* tanda kecil di atas judul (sama terus, boleh): dua mata ayam + benang */
${t} .sd-kp::before{content:"";display:block;width:132px;height:20px;margin:0 auto 18px;background:${vt("tanda")} center/100% 100% no-repeat}
${a} .bd-rata-kiri .sd-kp::before{margin-left:0}
${t} .sd-lb{color:${g.taupe};letter-spacing:.28em}
${t} .sd-h2{color:${g.tinta}}
${t} .sd-pb{display:none}
${t} .sd-bd,${t} .sd-it{color:${g.tinta2}}
/* pemisah berat: lembar kalkir di kepala bagian; ruang atas ditambah supaya lembar tidak menimpa judul */
${t}:has(.kk-berat){padding-top:${ga.atas+70}px}
${a} .kk-berat{opacity:1}
${t}.kk-ringan{padding-top:${ga.atas}px}
${t}.kk-ringan .kk-berat{display:none}
/* UI: lembar kalkir bergaris ganda */
${a} .sd-ac,${a} .sd-acw>*,${a} .sd-form,${a} .sd-rek,${a} .sd-kado{${n};border-radius:2px;color:${g.tinta}}
${a} .sd-hm-b>div{${n};border-radius:2px;color:${g.tinta}}
${a} .sd-hm-b b{color:${g.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-weight:500}
${a} .sd-hm-b span{color:${g.taupe}}
${a} .sd-in,${a} .sd-opt,${a} textarea{background:rgba(251,249,244,.9);border-color:rgba(126,108,78,.45);color:${g.tinta}}
${a} .sd-bbk-no{color:${g.taupe}}
${a} .sd-crt{border-color:rgba(126,108,78,.35)}
/* foto: kalkir (mempelai) = foto di bawah pita kalkir bernama */
${a} [data-badan-foto="kalkir"]{border:0;background:none;box-shadow:none}
${a} [data-badan-foto="kalkir"]>.sd-frw{border-radius:0;box-shadow:0 0 0 7px ${g.gading},0 0 0 8px rgba(126,108,78,.25),0 18px 26px -18px rgba(40,34,26,.55)}
${a} .sd-amp{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:40px;line-height:1;color:${g.taupe}}
${a} [data-badan-cara="kalkir"] .sd-org-n,${a} [data-badan-cara="kalkir"] .sd-org-t{position:relative;z-index:3}
${a} [data-badan-cara="kalkir"] .sd-org-f+*{position:relative;z-index:3;margin-top:-34px;padding:12px 10px 10px;background:rgba(248,245,238,.82);box-shadow:0 8px 14px -10px rgba(40,34,26,.4)}
/* latar (penyela): foto selebar layar, tepinya melebur ke kertas (bukan potongan lurus) */
${a} [data-badan-foto="latar"]{border-radius:0;box-shadow:none;-webkit-mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%);mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%)}
/* lepas (galeri): foto lepas bertepi putih tipis + simpul pita */
${a} [data-badan-foto="lepas"]{border-radius:0;box-shadow:0 0 0 5px ${g.gading},0 16px 22px -16px rgba(40,34,26,.5)}
/* mat (penutup): passe-partout lebar */
${a} [data-badan-foto="mat"]{border-radius:0;box-shadow:0 0 0 14px ${g.gading},0 0 0 15px rgba(126,108,78,.3),0 22px 30px -20px rgba(40,34,26,.55)}`}function Kt(a){return Z(a,"kk-berat","kk-ringan",Lt)}const Pt="elegan-inisial",et="inisial",ot=a=>`tema/aset/${et}/unik/${a}.svg`,it=ot,Dt=a=>`url("/Program%20Files/Git/${it(a)}")`,d={kertas:"#F3EFE8",kertas2:"#E8E2D8",tinta:"#17140F",tinta2:"#3B3632",abu:"#5D5650",terakota:"#B5532E"},E={ukuran:380,a:{x:34,dasar:336},b:{x:170,dasar:466},timbul:6},_a={x:128,y:190},Fa={atas:36,m:18},La={bawah:36,m:20},Rt={pencar:{tunda:.1,lama:1.5,lengkung:"cubic-bezier(.5,0,.3,1)"},datang:{tunda:.18,lama:1.95,lengkung:"cubic-bezier(.3,.1,.25,1)"}},Ut=2700,aa={a:"translate3d(-430px,-40px,0) rotate(-6deg)",b:"translate3d(430px,60px,0) rotate(5deg)",dan:"translate3d(60px,-520px,0) rotate(-14deg)",atas:"translate3d(0,-180px,0)",kaki:"translate3d(0,420px,0)"},Ta=720;function Ba(a,t,n,e,i){const u=`hj-klip-${a.slice(3)}`,k=S("svg",{class:"hj-svg",width:"0",height:"0","aria-hidden":"true",focusable:"false"}),$=S("defs",{},k),m=S("clipPath",{id:u,clipPathUnits:"userSpaceOnUse"},$),la=S("text",{x:String(n),y:String(e),class:"hj-teks"},m);la.textContent=t;const za=o("div",{class:`hj-timbul ${a}-t`,"aria-hidden":"true"}),ht=S("svg",{viewBox:"0 0 360 720",width:"360",height:"720",class:"hj-garis"},za),ft=S("text",{x:String(n+E.timbul),y:String(e+E.timbul),class:"hj-teks"},ht);ft.textContent=t;const xt=o("div",{class:`hj-jendela ${a}`,"aria-hidden":"true"},i??o("i",{class:"hj-f hj-f--polos"}));return o("div",{class:`hj-huruf ${a}-w`},k,za,xt)}function Mt(a){const[t,n]=a.k.pasangan,e=Ga(t)||"&",i=Ga(n)||"&",u=a.tanggal,k=u?`${u.tgl} . ${u.bln} . ${u.tahun.slice(2)}`:"";return[o("div",{class:"hj-atas"},a.label,k?o("span",{class:"hj-pendek","aria-hidden":"true"},k):null),Ba("hj-a",e,E.a.x,E.a.dasar,a.foto("pasangan","hj-f")),Ba("hj-b",i,E.b.x,E.b.dasar,a.foto("pasangan","hj-f")),o("span",{class:"hj-dan","aria-hidden":"true"}),o("div",{class:"sd-cv-t hj-kaki"},a.nama(!1,22),a.tgl,o("div",{class:"hj-baris"},a.kepada,a.tombol))]}const Ot=[{g:it("potong"),x:0,kanan:10,y:0,bawah:-30,w:30,masuk:"riak",a:0}];function Ct(a,t,n){if(a!=="sampul")return;t.classList.add("hj-hero","gu-lewati");const e=yt(n.acaraUtama?.tanggal??"",n.bahasa);e&&t.append(o("div",{class:"hj-ubin","aria-hidden":"true"},o("b",{},e.tgl),o("span",{},e.bulan),o("span",{},e.tahun)));const i=t.querySelector(":scope > .sd-hero-foto");i&&!i.querySelector(".tu-foto-kosong")?i.append(b("hj-h-hias",Ot)):i||t.classList.add("hj-hero--polos")}const Ka=X;function Ht(a){const t=`${a}.sd-m1`,n=Rt,e=`${n.pencar.lama}s ${n.pencar.lengkung} ${n.pencar.tunda}s both`,i=`${n.datang.lama}s ${n.datang.lengkung} ${n.datang.tunda}s both`,u=`font-family:"Bebas Neue","Jost",sans-serif;font-size:${E.ukuran}px`;return`
${V(a,et)}
${a}{background:${d.kertas}}
${a} .sd-lk,${a} .sd-ptk{display:none}
${a} .sd-btn{background:${d.tinta};color:${d.kertas};border:1px solid ${d.tinta};border-radius:0;font-weight:500;letter-spacing:.24em}
${a} .sd-btn--tipis{background:none;color:${d.tinta};border-color:${d.tinta}}
/* ---------- sampul: halaman majalah, foto dilihat lewat dua huruf */
${a} .fu-cv{background:${d.kertas}!important}
${a} .hj-svg{position:absolute;width:0;height:0;overflow:hidden}
${a} .hj-teks{${u};font-weight:400}
${a} .hj-huruf{position:absolute;left:0;top:0;width:360px;height:720px;pointer-events:none}
${a} .hj-a-w{z-index:2}${a} .hj-b-w{z-index:3}
${a} .hj-jendela{position:absolute;left:0;top:0;width:360px;height:720px;overflow:hidden;background:${d.kertas2}}
${a} .hj-a{clip-path:url(#hj-klip-a)}${a} .hj-b{clip-path:url(#hj-klip-b)}
${a} .hj-jendela>.hj-f{position:absolute;inset:0;width:100%;height:100%;margin:0;border:0;border-radius:0}
${a} .hj-jendela>.hj-f>img,${a} .hj-jendela>.hj-f>svg{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
${a} .hj-f--polos{display:block;background:linear-gradient(160deg,${d.tinta2},${d.tinta})}
${a} .hj-timbul{position:absolute;left:0;top:0;width:360px;height:720px}
${a} .hj-garis{display:block;width:360px;height:720px;overflow:visible}
${a} .hj-garis .hj-teks{fill:none;stroke:rgba(23,20,15,.2);stroke-width:1}
${a} .hj-dan{position:absolute;z-index:4;left:${_a.x}px;top:${_a.y}px;font:italic 400 120px/1 "Playfair Display",Georgia,serif;color:${d.terakota};pointer-events:none;text-shadow:3px 3px 0 ${d.kertas},-3px -3px 0 ${d.kertas},3px -3px 0 ${d.kertas},-3px 3px 0 ${d.kertas}}
${a} .hj-dan::before{content:"&"}
${a} .hj-atas{position:absolute;z-index:5;left:28px;right:28px;top:max(${Fa.atas}px,calc(${Ka} + ${Fa.m}px));display:flex;justify-content:space-between;align-items:baseline;gap:12px}
${a} .hj-atas .sd-lb,${a} .hj-pendek{margin:0;white-space:nowrap;font-family:Jost,sans-serif;font-size:11px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:${d.abu}}
${a} .hj-atas .sd-lb{min-width:0;overflow:hidden;text-overflow:ellipsis}
${a} .hj-kaki{position:absolute;z-index:5;left:28px;right:28px;bottom:max(${La.bawah}px,calc(${Ka} + ${La.m}px));width:auto;margin:0;display:block;text-align:left;color:${d.tinta};padding-top:14px;background:${d.kertas};box-shadow:0 0 0 14px ${d.kertas}}
/* nama panjang (blok kaki tumbuh ke atas) tetap di bidang kertas tenang: alas kertas menutup kaki huruf, bukan tulisan di atas foto */
${a} .hj-kaki .sd-nm{margin:0;font-family:"Playfair Display",Georgia,serif;font-style:normal;font-weight:500;font-size:32px;line-height:1.05;letter-spacing:.01em;text-transform:none;color:${d.tinta}}
${a} .hj-kaki .sd-nm .sd-dan{font-size:1em;font-style:italic;font-weight:400;color:${d.terakota}}
${a} .hj-kaki .sd-cv-tgl{margin:8px 0 0;font-family:Jost,sans-serif;font-style:normal;font-size:14px;font-weight:500;letter-spacing:.2em;color:${d.tinta2}}
${a} .hj-baris{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px 12px;margin-top:16px;padding-top:14px;border-top:1px solid ${d.tinta}}
${a} .hj-baris .sd-cv-kpd{flex:1 1 150px;margin:0;text-align:left;align-items:flex-start;min-width:0}
${a} .hj-baris .sd-tamu{overflow-wrap:normal;word-break:normal}
${a} .hj-baris .sd-cv-kpd .sd-lb{color:${d.abu}}
${a} .hj-baris .sd-tamu{color:${d.tinta}}
${a} .hj-baris .sd-btn{flex:none;width:auto;min-width:0;margin:0 0 0 auto;padding:13px 14px;letter-spacing:.18em}
/* ---------- BUKAAN: pencar ke empat tepi (keyframe hanya 'to') */
@keyframes hj-p-a{to{transform:${aa.a}}}
@keyframes hj-p-b{to{transform:${aa.b}}}
@keyframes hj-p-dan{to{transform:${aa.dan}}}
@keyframes hj-p-atas{to{transform:${aa.atas}}}
@keyframes hj-p-kaki{to{transform:${aa.kaki}}}
${t} .fu-cv{background:transparent!important}
/* tabir rangka (latar sampul yang dipudarkan sepanjang ritual) dikosongkan: halaman pertama datang dengan GERAK, tidak tembus-pudar */
${t} .tu-tabir{background:transparent!important}
${t} .hj-a-w{animation:hj-p-a ${e}}
${t} .hj-b-w{animation:hj-p-b ${e}}
${t} .hj-dan{animation:hj-p-dan ${e}}
${t} .hj-atas{animation:hj-p-atas ${e}}
${t} .hj-kaki{animation:hj-p-kaki ${e};pointer-events:none}
/* halaman pertama NAIK dari bawah (keyframe hanya 'from') */
@keyframes hj-datang{from{transform:translate3d(0,${Ta}px,0)}}
@keyframes hj-datang-jauh{from{transform:translate3d(0,${Ta+80}px,0)}}
${t} .hj-hero>.sd-hero-foto,${t} .hj-hero>.sd-lb,${t} .hj-hero>.hj-ubin{animation:hj-datang ${i}}
${t} .hj-hero>.sd-lebar,${t} .hj-hero>.sd-hero-tgl{animation:hj-datang-jauh ${i}}
/* ---------- halaman pertama: tata majalah. Reveal mesin dimatikan di sini: gerak datangnya milik bukaan (tidak pudar). */
${a}.sd-js .hj-hero>.sd-rv{opacity:1;transform:none;transition:none}
${a} .hj-hero{position:relative;overflow:hidden;overflow:clip;display:grid;grid-template-columns:226px 1fr;grid-template-rows:auto auto auto auto;align-content:center;justify-items:start;padding:56px 0 56px;text-align:left;color:${d.tinta};background:${d.kertas}}
${a} .hj-hero>.sd-lb{grid-column:1/3;grid-row:1;margin:0 24px 22px;color:${d.abu};letter-spacing:.3em}
${a} .hj-hero>.sd-hero-foto{grid-column:1;grid-row:2;position:relative;width:226px;height:300px;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;overflow:visible}
${a} .hj-hero>.sd-hero-foto>.sd-fr{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;border:0}
${a} .hj-hero>.sd-hero-foto>.sd-fr>img,${a} .hj-hero>.sd-hero-foto>.sd-fr>svg{object-position:50% 30%}
${a} .hj-h-hias{overflow:visible}
${a} .hj-ubin{grid-column:2;grid-row:2;justify-self:end;align-self:start;margin-right:22px;text-align:right;display:flex;flex-direction:column;align-items:flex-end}
${a} .hj-ubin b{font:400 92px/.85 "Bebas Neue",Jost,sans-serif;color:${d.terakota}}
${a} .hj-ubin span{margin-top:6px;font:500 13px Jost,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:${d.tinta}}
${a} .hj-hero>.sd-lebar{grid-column:1/3;grid-row:3;justify-self:stretch;margin:30px 24px 0;padding-bottom:18px;border-bottom:1px solid ${d.tinta}}
${a} .hj-hero .sd-nm{color:${d.tinta};text-align:left}
${a} .hj-hero .sd-nm--susun{display:block;font-family:"Playfair Display",Georgia,serif;font-style:normal;font-weight:500;font-size:44px;line-height:1.02;text-transform:none;letter-spacing:0}
${a} .hj-hero .sd-nm--susun>*{display:inline;margin:0}
${a} .hj-hero .sd-nm--susun>:first-child{display:block}
${a} .hj-hero .sd-nm--susun>.sd-dan{font-size:1em;margin:0 .2em 0 0;font-style:italic;font-weight:400;color:${d.terakota}}
${a} .hj-hero>.sd-hero-tgl{grid-column:1/3;grid-row:4;margin:14px 24px 0;padding:0;border:0;color:${d.tinta2};letter-spacing:.2em}
${a} .hj-hero--polos{grid-template-columns:1fr}
${a} .hj-hero--polos>.hj-ubin{grid-column:1;justify-self:start;margin-left:24px}
@media (prefers-reduced-motion:reduce){${a} .hj-huruf,${a} .hj-dan,${a} .hj-atas,${a} .hj-kaki,${a} .hj-hero>*{animation:none!important}}`}function Yt(a){return`${Q(a)}${J(a)}${Ht(a)}`}const qt={susun:"huruf-jendela",sampul:Mt,bagian:Ct,css:Yt,sesudah:(a,t)=>{!t.gerak||q()==="hemat"||W(a,t)},durasiBuka:Ut,porsiSambung:.08,fotoHalaman(a){const t=a.data.bagian.galeri.isi.foto;return Y(a,[a.data.bagian.sampul.isi.foto,t[0],t[1]])}},Jt=ot,ua={atas:92,bawah:44},Xt="cakram",z=(a,t)=>({g:Jt(a),x:0,y:0,w:40,masuk:"bangkit",a:0,...t}),_=a=>z("penggaris",{x:0,y:a,w:22,masuk:"sibak-ki"}),Aa=(a,t)=>a?z("potong",{kanan:10,y:t,w:30,masuk:"riak"}):z("potong",{x:10,y:t,w:30,masuk:"riak"}),ba=(a,t,n)=>n?z("stempel",{x:a,y:t,w:64,masuk:"riak"}):z("stempel",{kanan:a,y:t,w:64,masuk:"riak"}),Pa=z("cakram",{kanan:-96,y:0,w:200,masuk:"bangkit",k:"hj-berat"}),f=(a,t,n={})=>({rata:a,lapis:[{d:"tengah",isi:t}],...n}),Wt={id:"elegan-inisial",bagian:{ayat:f("kiri",[_(40)]),mempelai:f("tengah",[Aa(!0,40),Aa(!1,40)],{foto:"huruf"}),acara:{rata:"kiri",lapis:[{d:"jauh",isi:[Pa]},{d:"tengah",isi:[_(260)]}]},hitungMundur:f("tengah",[ba(-22,30,!0)]),cerita:f("kiri",[ba(-26,30,!1)]),galeri:{rata:"kiri",foto:"lepas",lapis:[{d:"jauh",isi:[Pa]},{d:"tengah",isi:[_(300)]}],hiasFoto:[z("alas",{x:-10,y:0,bawah:-22,w:0,wp:108,masuk:"bangkit"})]},rsvp:f("tengah",[ba(-24,40,!1)]),amplop:f("kiri",[_(40)]),penutup:{rata:"tengah",foto:"potong",lapis:[{d:"tengah",isi:[_(30),ba(-20,60,!1)]}]}},cadangan:[f("kiri",[_(30)]),f("tengah",[Aa(!0,30)])],fotoTambahan:{penyela:"latar",penutup:"potong"},galeriLatar:{cara:"latar",minFoto:4},kelompokFoto:{huruf:"bingkai",latar:"latar",lepas:"ornamen",potong:"bingkai","halaman-pertama":"bingkai"},css:Vt};function Qt(a,t,n){a==="mempelai"&&t.querySelectorAll(".sd-org").forEach(e=>{const u=[...e.querySelector(".sd-org-n")?.textContent?.trim()??""].find($=>/\p{L}/u.test($)),k=e.querySelector(".sd-org-f");!u||!k||k.prepend(o("span",{class:"hj-org-huruf","aria-hidden":"true"},u.toUpperCase()))})}function Vt(a){const t=`${a} .tu-isi>.bd-s`,n=`background:#FBF9F5;border:1px solid ${d.tinta};border-radius:0;box-shadow:6px 6px 0 ${d.kertas2}`;return`
${a} .sd-isi,${a} .tu-isi{background:${d.kertas}}
${t}{background:transparent;padding-top:${ua.atas}px;padding-bottom:${ua.bawah}px;color:${d.tinta};padding-left:28px;padding-right:28px}
${t} .sd-kp::before{content:"";display:block;width:132px;height:20px;margin:0 auto 16px;background:${Dt("tanda")} center/100% 100% no-repeat}
${a} .bd-rata-kiri .sd-kp::before{margin-left:0}
${t} .sd-lb{color:${d.abu};letter-spacing:.28em}
${t} .sd-h2{color:${d.tinta};font-family:"Playfair Display",Georgia,serif;font-style:normal;font-weight:500}
${t} .sd-pb{display:none}
/* ruang teks (uji pendopo-ruang): huruf badan >= 14 px, termasuk label kecil mesin */
${t} .sd-ig,${t} .sd-opt span,${t} .tu-ics,${t} .tu-video-luar{font-size:14px}
${t} .sd-hm-b span{font-size:14px;letter-spacing:.06em}
${t} .sd-nm .sd-dan,${t} .sd-org-n .sd-dan{font-size:max(14px,.6em)}
${t} .sd-pn-foto~* .sd-dan,${t}[data-bagian=penutup] .sd-dan{font-size:max(16px,.7em)}
${t} .sd-bd,${t} .sd-it{color:${d.tinta2}}
${t}:has(.hj-berat){padding-top:${ua.atas+96}px}
${t}.hj-ringan{padding-top:${ua.atas}px}
${t}.hj-ringan .hj-berat{display:none}
${a} .sd-ac,${a} .sd-acw>*,${a} .sd-form,${a} .sd-rek,${a} .sd-kado{${n};color:${d.tinta}}
${a} .sd-acw>*,${a} .sd-form{padding:22px 18px}
${a} .sd-hm-b>div{background:none;border:0;border-top:2px solid ${d.tinta};border-radius:0;box-shadow:none;color:${d.tinta}}
${a} .sd-hm-b b{font-family:"Bebas Neue",Jost,sans-serif;font-weight:400;font-size:48px;line-height:1;color:${d.tinta}}
${a} .sd-hm-b>div:first-child b{color:${d.terakota}}
${a} .sd-hm-b span{color:${d.abu}}
${a} .sd-in,${a} .sd-opt,${a} textarea{background:#FFFFFF;border-color:${d.tinta};border-radius:0;color:${d.tinta}}
${a} .sd-bbk-no{color:${d.terakota};font-family:"Bebas Neue",Jost,sans-serif;font-size:28px}
${a} .sd-crt{border-color:${d.tinta}}
${a} .sd-amp{font-family:"Playfair Display",Georgia,serif;font-style:italic;font-size:44px;line-height:1;color:${d.terakota}}
/* huruf (mempelai): inisial raksasa bergaris terakota di belakang foto tegak */
${a} [data-badan-foto="huruf"]{position:relative;overflow:visible;border:0;background:none;box-shadow:none}
${a} [data-badan-foto="huruf"]>.sd-frw{position:relative;z-index:1;border-radius:0;box-shadow:none}
${a} .hj-org-huruf{position:absolute;z-index:0;left:50%;top:50%;transform:translate(-62%,-56%);font:400 300px/1 "Bebas Neue",Jost,sans-serif;color:transparent;-webkit-text-stroke:1.4px ${d.terakota};pointer-events:none;user-select:none}
/* latar (penyela): foto selebar layar (tepi atas-bawah lurus foto = gambar, bukan batas bagian: batasnya jeda kertas) */
${a} [data-badan-foto="latar"]{border-radius:0;box-shadow:none}
/* lepas (galeri): foto lepas berpijak di petak kertas abu */
${a} [data-badan-foto="lepas"]{border-radius:0;box-shadow:none;overflow:visible}
/* potong (penutup): tanda potong cetak di dua sudut */
${a} [data-badan-foto="potong"]{border-radius:0;box-shadow:none;outline:1px solid ${d.tinta};outline-offset:8px}`}function Zt(a){return Z(a,"hj-berat","hj-ringan",Xt)}const an={"bayang/bayang-a.webp":[440,440],"bayang/bayang-b.webp":[320,320],"bayang/bayang-lebar.webp":[720,240],"bayang/daun.svg":[30,70],"bayang/paku.svg":[24,24],"bayang/ranting-a.svg":[110,230],"bayang/ranting-b.svg":[90,170],"bayang/tanda.svg":[132,20],"selongsong/pita.svg":[360,110],"selongsong/segel.svg":[64,64],"selongsong/simpul.svg":[80,80],"selongsong/sudut.svg":[34,34],"selongsong/tanda.svg":[132,20],"selongsong/zaitun-a.svg":[70,210],"selongsong/zaitun-b.svg":[60,160],"selongsong/zaitun-c.svg":[56,130]};Object.assign(Za,an);const tn="elegan-bayang-daun",st="bayang",rt=a=>`tema/aset/${st}/unik/${a}.${a.startsWith("bayang")?"webp":"svg"}`,c=rt,nn=a=>`url("/Program%20Files/Git/${c(a)}")`,l={krem:"#F1EADB",krem2:"#E6DCC6",kartu:"#F6F0E3",balok:"#D9CFB6",tinta:"#2E2818",tinta2:"#5A513C",zaitun:"#5E6236",zaitunMuda:"#6B6A3E",cokelat:"#6B5A3E",kuningan:"#B8924A"},en={lebar:256,kaki:34,mKaki:18},on=[{g:c("bayang-a"),x:0,kanan:-140,y:-192,w:380,o:"100% 0%",masuk:"sibak-ka",a:2.6,l:7.6,k:"bdn-g1"},{g:c("bayang-a"),x:-186,y:-196,w:340,o:"100% 0%",masuk:"sibak-ki",a:2.6,l:8.2,d:-2,cermin:!0,k:"bdn-g4"},{g:c("bayang-lebar"),x:-50,y:356,w:460,o:"0% 50%",masuk:"sibak-ki",a:2.6,l:6.8,d:-5,k:"bdn-g3"},{g:c("bayang-b"),x:-110,y:450,w:300,o:"0% 100%",masuk:"sibak-ki",a:2.6,l:8.4,d:-3,k:"bdn-g2"}],sn={jatuh:{tunda:.08,lama:1.25,lengkung:"cubic-bezier(.45,0,.6,.55)"},geser:{tunda:.85,lama:1.5,lengkung:"cubic-bezier(.45,0,.35,1)"}},rn=2600,ka={foto:380,bayang:540},dn=820,ln=[{g:c("ranting-b"),x:0,kanan:-28,y:-48,w:64,r:58,o:"50% 100%",masuk:"sibak-ka",a:1.2,l:7.2},{g:c("paku"),x:122,y:-11,w:24,masuk:"mendarat",a:0}];function dt(a){const t=a.tanggal;return t?o("p",{class:"sd-cv-tgl"},`${t.tgl} . ${t.bln} . ${t.tahun}`):a.tgl}function pn(a){const t=a.foto("pasangan","bdn-f");return[o("div",{class:"bdn-geser"},o("div",{class:"bdn-foto"},t??o("i",{class:"bdn-f bdn-f--polos","aria-hidden":"true"})),o("i",{class:"bdn-hangat","aria-hidden":"true"})),o("div",{class:"bdn-bayang"},b("bdn-goyang",on)),o("div",{class:"bdn-jatuh"},o("div",{class:"sd-cv-t bdn-kartu"},a.label,a.nama(!1,24),dt(a),a.kepada,a.tombol),b("bdn-hias",ln))]}const gn=[{g:c("bayang-a"),x:0,kanan:-170,y:-150,w:360,o:"100% 0%",masuk:"sibak-ka",a:2.6,l:7.8,k:"bdn-g1"}],un=[{g:c("ranting-a"),x:-40,y:-26,w:78,r:142,o:"50% 100%",masuk:"sibak-ki",a:1.2,l:7.6},{g:c("daun"),x:40,y:0,bawah:34,w:18,r:-40,o:"50% 100%",masuk:"jatuh",a:.6,l:6.6}];function bn(a,t,n){a==="sampul"&&(t.classList.add("bdn-hero","gu-lewati"),t.querySelector(":scope > .sd-hero-foto")||t.classList.add("bdn-hero--polos"),t.prepend(b("bdn-h-hias",un)),t.append(o("div",{class:"bdn-h-bayang"},b("bdn-goyang bdn-goyang-h",gn))))}const kn=X;function mn(a){const t=`${a}.sd-m1`,n=sn,e=`${n.jatuh.lama}s ${n.jatuh.lengkung} ${n.jatuh.tunda}s both`,i=`${n.geser.lama}s ${n.geser.lengkung} ${n.geser.tunda}s both`,u=en;return`
${V(a,st)}
${a}{background:${l.krem}}
${a} .sd-lk,${a} .sd-ptk{display:none}
${a} .sd-btn{background:${l.zaitun};color:${l.kartu};border:1px solid ${l.zaitun};border-radius:0;font-weight:500;letter-spacing:.24em}
${a} .sd-btn--tipis{background:none;color:${l.zaitun};border-color:${l.zaitun}}
/* ---------- sampul: foto penuh disapu bayang dahan yang bergoyang, kartu nama dipaku */
${a} .fu-cv{background:transparent!important}
${a} .bdn-geser{position:absolute;inset:0;z-index:1}
${a} .bdn-foto{position:absolute;inset:0;overflow:hidden;background:${l.krem2}}
${a} .bdn-foto>.bdn-f{position:absolute;inset:0;width:100%;height:100%;margin:0;border:0;border-radius:0}
${a} .bdn-foto>.bdn-f>img,${a} .bdn-foto>.bdn-f>svg{width:100%;height:100%;object-fit:cover;object-position:50% 34%}
${a} .bdn-f--polos{display:block;background:linear-gradient(180deg,#CFC9A6,#8E8E62)}
${a} .bdn-hangat{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,226,170,.12),rgba(60,48,20,0) 46%,rgba(40,34,16,.4));pointer-events:none}
/* bayang: kanvas 360 x 720 yang SAMA dengan foto (letaknya terhadap wajah tetap); tiap lapis bergoyang dari pangkalnya */
${a} .bdn-bayang{position:absolute;inset:0;z-index:2;pointer-events:none}
${a} .bdn-goyang{overflow:visible}
/* goyang bayang: putar dari pangkal + geser kecil (lebih hidup dari ayun kuntum biasa), lama dan fase tiap lapis beda */
@keyframes bdn-goyang{0%,100%{rotate:-1.6deg;translate:0 0}50%{rotate:2.2deg;translate:-7px 5px}}
${a}.fu-hidup .bdn-goyang .fu-kg.fu-ayun,${a}.bdn-hemat .bdn-bayang .bdn-goyang .fu-kg{animation:bdn-goyang var(--l,7.6s) ease-in-out var(--d,0s) infinite}
${a} .bdn-kartu{position:relative;z-index:2;width:auto;margin:0;padding:24px 16px 18px;background:${l.kartu};text-align:center;color:${l.tinta};box-shadow:0 22px 30px -16px rgba(20,16,6,.6),0 0 0 1px rgba(110,96,60,.18);display:flex;flex-direction:column;align-items:center}
${a} .bdn-jatuh{position:absolute;z-index:3;left:50%;width:${u.lebar}px;margin-left:-${u.lebar/2}px;bottom:max(${u.kaki}px,calc(${kn} + ${u.mKaki}px));transform-origin:50% 0;rotate:-2.5deg;translate:-16px 0}
${a} .bdn-hias{overflow:visible;z-index:3}
${a} .bdn-kartu .sd-lb{color:${l.zaitunMuda};letter-spacing:.3em}
${a} .bdn-kartu .sd-nm{margin:8px 0 4px;color:${l.tinta};line-height:1.1}
${a} .bdn-kartu .sd-nm .sd-dan{font-size:max(16px,.7em);color:${l.cokelat}}
${a} .bdn-kartu .sd-cv-tgl{font-family:"Jost",Arial,sans-serif;font-style:normal;font-size:14px;font-weight:500;color:${l.tinta2};letter-spacing:.22em}
${a} .bdn-kartu .sd-cv-kpd{margin-top:12px;color:${l.tinta2}}
${a} .bdn-kartu .sd-tamu{color:${l.tinta}}
${a} .bdn-kartu .sd-btn{width:auto;min-width:0;margin:14px 0 0}
/* ---------- BUKAAN: kartu jatuh keluar bawah, lalu kamera menyusur ke kanan (foto + bayang ke kiri, berparalaks) */
@keyframes bdn-jatuh{to{transform:translate3d(0,${dn}px,0) rotate(-7deg)}}
@keyframes bdn-geser{to{transform:translate3d(-${ka.foto}px,0,0)}}
@keyframes bdn-geser-depan{to{transform:translate3d(-${ka.bayang}px,0,0)}}
${t} .bdn-jatuh{animation:bdn-jatuh ${e}}
${t} .bdn-geser{animation:bdn-geser ${i}}
${t} .bdn-bayang{animation:bdn-geser-depan ${i}}
${t} .bdn-kartu{pointer-events:none}
${t} .tu-tabir{background:transparent!important}
/* halaman pertama datang dari KANAN dengan tempo yang sama (keyframe hanya 'from') */
@keyframes bdn-datang{from{transform:translate3d(${ka.foto}px,0,0)}}
@keyframes bdn-datang-depan{from{transform:translate3d(${ka.bayang}px,0,0)}}
${t} .bdn-hero>.sd-hero-foto,${t} .bdn-hero>.sd-lb,${t} .bdn-hero>.sd-lebar,${t} .bdn-hero>.sd-hero-tgl,${t} .bdn-hero>.bdn-h-hias{animation:bdn-datang ${i}}
${t} .bdn-hero>.bdn-h-bayang{animation:bdn-datang-depan ${i}}
/* ---------- halaman pertama: foto lain menempel tepi kanan + balok krem, bayang dahan di atasnya, nama rata kiri */
${a}.sd-js .bdn-hero>.sd-rv{opacity:1;transform:none;transition:none}
${a} .bdn-hero{position:relative;overflow:hidden;overflow:clip;align-items:flex-start;justify-content:center;text-align:left;padding:48px 24px 60px;color:${l.tinta};background:radial-gradient(120% 70% at 70% 30%,#F6F0E2 0,${l.krem} 60%,${l.krem2} 100%)}
${a} .bdn-hero>.sd-hero-foto{position:relative;z-index:1;align-self:flex-end;width:250px;height:min(calc(var(--tu-layar,720px) * .47),340px);margin:0 -24px 0 0;padding:0;border:0;border-radius:0;background:${l.krem2};overflow:visible;box-shadow:-14px 18px 0 -6px ${l.balok}}
${a} .bdn-hero>.sd-hero-foto>.sd-fr{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;border:0}
${a} .bdn-hero>.sd-hero-foto>.sd-fr>img,${a} .bdn-hero>.sd-hero-foto>.sd-fr>svg{object-position:40% 24%}
${a} .bdn-h-hias{overflow:visible;z-index:0}
${a} .bdn-h-bayang{position:absolute;inset:0;z-index:2;pointer-events:none}
${a} .bdn-hero>.sd-lb{position:relative;z-index:3;margin:34px 0 0;color:${l.zaitunMuda};letter-spacing:.3em}
${a} .bdn-hero>.sd-lebar{position:relative;z-index:3;align-self:stretch;margin-top:10px;text-align:left}
${a} .bdn-hero .sd-nm{color:${l.tinta};text-align:left}
${a} .bdn-hero .sd-nm--susun{display:flex;flex-direction:column;align-items:flex-start;line-height:1.02}
${a} .bdn-hero .sd-nm--susun>*{margin:0}
${a} .bdn-hero .sd-nm .sd-dan{color:${l.cokelat};font-size:.8em}
${a} .bdn-hero>.sd-hero-tgl{position:relative;z-index:3;margin-top:14px;color:${l.tinta2};border:0;letter-spacing:.22em}
${a} .bdn-hero--polos>.sd-lb{margin-top:0}
@media (prefers-reduced-motion:reduce){${a} .bdn-jatuh,${a} .bdn-geser,${a} .bdn-bayang,${a} .bdn-hero>*{animation:none!important}${a} .bdn-goyang .fu-kg{animation:none!important}}`}function $n(a){return`${Q(a)}${J(a)}${mn(a)}`}const cn={susun:"bayang-dahan",sampul:pn,bagian:bn,css:$n,sesudah:(a,t)=>{if(t.gerak){if(q()==="hemat"){a.classList.add("bdn-hemat");return}W(a,t)}},durasiBuka:rn,porsiSambung:.34,fotoHalaman(a){const t=a.data.bagian.galeri.isi.foto;return Y(a,[a.data.bagian.sampul.isi.foto,t[0],t[1]])}},hn="elegan-selongsong",lt="selongsong",pt=a=>`tema/aset/${lt}/unik/${a}.svg`,A=pt,fn=a=>`url("/Program%20Files/Git/${A(a)}")`,s={linen:"#B9AA90",linenMuda:"#C9BCA4",linenTua:"#A89878",linenTerang:"#DCD2C1",krem:"#F4EEDF",susu:"#FCFAF4",tinta:"#2F281F",tinta2:"#5A4E3C",emas:"#B79E62",emasTua:"#8E7743",sage:"#9DA07A",sageMuda:"#B8BB95",sageTua:"#7C7F59",zaitun:"#6F7247"},xn={kiri:66,lebar:228,atas:66,mAtas:34,tinggi:430},yn={sisi:28,atas:300,mAtas:228,kaki:34,mKaki:18},wn={lepas:{tunda:.05,lama:.8,lengkung:"cubic-bezier(.5,0,.3,1)"},tarik:{tunda:.3,lama:.9,lengkung:"cubic-bezier(.22,.61,.36,1)"},turun:{tunda:1.05,lama:1.5,lengkung:"cubic-bezier(.65,0,.35,1)"}},vn=2800,An=780,jn=780,Da=150,En=[{g:A("zaitun-b"),x:0,y:-66,w:46,r:-24,o:"50% 100%",masuk:"sibak-ka",a:.6,l:7.4},{g:A("zaitun-c"),x:20,y:-46,w:38,r:26,o:"50% 100%",masuk:"sibak-ka",a:.6,l:6.8,d:-2},{g:A("simpul"),x:-2,y:-14,w:66,masuk:"mendarat",a:.6,l:7.8}],zn=[{g:A("segel"),x:14,y:-18,w:46,r:-12,o:"50% 50%",masuk:"mendarat",a:0}];function Gn(a){const t=a.foto("pasangan","ss-f");return[o("i",{class:"ss-linen","aria-hidden":"true"}),o("div",{class:"ss-meja"},o("div",{class:"ss-tarik ss-tarik2","aria-hidden":"true"},o("i",{class:"ss-kartu2"})),o("div",{class:"ss-tarik"},o("div",{class:"ss-kartu"},t??o("i",{class:"ss-f ss-f--polos","aria-hidden":"true"}),o("i",{class:"ss-kilap","aria-hidden":"true"}))),o("div",{class:"ss-sl"},o("i",{class:"ss-sl-kertas","aria-hidden":"true"}),o("i",{class:"ss-foil","aria-hidden":"true"}),o("div",{class:"sd-cv-t ss-teks"},a.label,a.nama(!1,24),dt(a),o("i",{class:"ss-gr","aria-hidden":"true"}),a.kepada,a.tombol),b("ss-segel",zn)),o("div",{class:"ss-lepas"},o("i",{class:"ss-pita","aria-hidden":"true"}),b("ss-ikat",En)))]}const Sn=[{g:A("zaitun-a"),x:0,kanan:-36,y:-54,w:52,r:30,o:"50% 100%",masuk:"tumbuh",a:1.2,l:7.6},{g:A("zaitun-c"),x:0,kanan:-20,y:-30,w:36,r:52,o:"50% 100%",masuk:"tumbuh",a:1.2,l:6.8,d:-2},{g:A("segel"),x:14,y:0,bawah:-24,w:50,r:-10,o:"50% 50%",masuk:"mendarat",a:0}];function In(a,t,n){if(a!=="sampul")return;t.classList.add("ss-hero","gu-lewati");const e=t.querySelector(":scope > .sd-hero-foto");e&&!e.querySelector(".tu-foto-kosong")?e.append(b("ss-h-hias",Sn)):e||t.classList.add("ss-hero--polos");const i=o("div",{class:"ss-hkartu"},o("i",{class:"ss-htepi","aria-hidden":"true"}));i.append(...[...t.children].filter(u=>!u.classList.contains("tu-gaya"))),t.append(i)}const ta=X,D="repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(90,70,40,.06) 0 1px,transparent 1px 4px)";function Nn(a){const t=`${a}.sd-m1`,n=wn,e=`${n.lepas.lama}s ${n.lepas.lengkung} ${n.lepas.tunda}s both`,i=`${n.tarik.lama}s ${n.tarik.lengkung} ${n.tarik.tunda}s both`,u=`${n.tarik.lama}s ${n.tarik.lengkung} ${n.tarik.tunda+.12}s both`,k=`${n.turun.lama}s ${n.turun.lengkung} ${n.turun.tunda}s both`,$=xn,m=yn;return`
${V(a,lt)}
${a}{background:${s.linen}}
${a} .sd-lk,${a} .sd-ptk{display:none}
${a} .sd-btn{background:${s.zaitun};color:${s.susu};border:1px solid ${s.zaitun};border-radius:0;font-weight:500;letter-spacing:.24em}
${a} .sd-btn--tipis{background:none;color:${s.zaitun};border-color:${s.zaitun}}
/* ---------- sampul: meja linen, dua kartu miring menyembul dari selongsong bertakik, pita tegak bersimpul */
${a} .fu-cv{background:transparent!important}
${a} .ss-linen{position:absolute;inset:0;z-index:0;background:${D},radial-gradient(110% 80% at 50% 40%,${s.linenMuda},${s.linenTua})}
${a} .ss-meja{position:absolute;inset:0;z-index:1}
${a} .ss-tarik{position:absolute;left:${$.kiri}px;width:${$.lebar}px;top:max(${$.atas}px,calc(${ta} + ${$.mAtas}px));height:${$.tinggi}px;z-index:2}
${a} .ss-tarik2{z-index:1}
${a} .ss-kartu,${a} .ss-kartu2{position:absolute;inset:0;display:block;border-radius:3px}
/* kartu foto: foto sampai tepi (bukan polaroid), sudut membulat tipis, miring ke kiri */
${a} .ss-kartu{overflow:hidden;transform:rotate(-6deg);transform-origin:50% 100%;background:${s.linenTua};box-shadow:0 0 0 1px rgba(255,255,255,.55),0 2px 3px rgba(60,48,30,.25),0 18px 26px -16px rgba(60,48,30,.55)}
${a} .ss-kartu>.ss-f{position:absolute;left:0;top:0;width:100%;height:384px;margin:0;border:0;border-radius:0}
${a} .ss-kartu>.ss-f>img,${a} .ss-kartu>.ss-f>svg{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
${a} .ss-f--polos{display:block;background:linear-gradient(180deg,${s.linenMuda},${s.linenTua})}
${a} .ss-kilap{position:absolute;inset:0;z-index:2;background:linear-gradient(115deg,rgba(255,255,255,.16),rgba(255,255,255,0) 40%);pointer-events:none}
/* kartu linen di belakang (kartu balasan), miring ke kanan, menyembul di kanan atas */
${a} .ss-kartu2{transform:translate3d(30px,-20px,0) rotate(7deg);transform-origin:50% 100%;background:${D},${s.krem};box-shadow:0 0 0 1px rgba(142,119,67,.25),0 14px 22px -16px rgba(60,48,30,.5)}
${a} .ss-kartu2::after{content:"";position:absolute;inset:10px;border:1px solid rgba(183,158,98,.55)}
/* selongsong: kantong krem bertakik setengah lingkaran (takik = topeng DIAM), foil ganda, tulisan di dalamnya */
${a} .ss-sl{position:absolute;z-index:3;left:${m.sisi}px;right:${m.sisi}px;top:max(${m.atas}px,calc(${ta} + ${m.mAtas}px));bottom:max(${m.kaki}px,calc(${ta} + ${m.mKaki}px))}
${a} .ss-sl-kertas{position:absolute;inset:0;background:${D},linear-gradient(180deg,${s.krem},#EFE7D5);border-radius:2px;box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 30px 40px -26px rgba(50,38,20,.6),0 3px 8px rgba(50,38,20,.18);
 -webkit-mask:radial-gradient(36px 32px at 50% 0,transparent 97%,#000 100%);mask:radial-gradient(36px 32px at 50% 0,transparent 97%,#000 100%)}
${a} .ss-foil{position:absolute;inset:10px;border:1px solid ${s.emas};pointer-events:none;-webkit-mask:radial-gradient(46px 42px at 50% -10px,transparent 97%,#000 100%);mask:radial-gradient(46px 42px at 50% -10px,transparent 97%,#000 100%)}
${a} .ss-foil::after{content:"";position:absolute;inset:3px;border:1px solid rgba(183,158,98,.45)}
${a} .ss-segel{overflow:visible;z-index:4}
/* tulisan: lajur di kiri pita (pita di kanan selongsong tidak menyentuh tulisan) */
${a} .ss-teks{position:absolute;left:20px;right:52px;top:40px;bottom:16px;z-index:2;width:auto;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${s.tinta}}
${a} .ss-teks .sd-lb{color:${s.emasTua};letter-spacing:.3em}
${a} .ss-teks .sd-nm{margin-top:10px;color:${s.tinta};line-height:1.15}
${a} .ss-teks .sd-nm .sd-dan{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:max(16px,.7em);color:${s.emasTua}}
${a} .ss-teks .sd-cv-tgl{margin-top:8px;font-family:"Jost",Arial,sans-serif;font-style:normal;font-size:14px;font-weight:500;color:${s.tinta2};letter-spacing:.24em}
${a} .ss-gr{display:block;width:96px;height:7px;margin:12px auto 10px;background:linear-gradient(${s.emas},${s.emas}) 50% 3px/100% 1px no-repeat}
${a} .ss-teks .sd-cv-kpd{color:${s.tinta2}}
${a} .ss-teks .sd-tamu{color:${s.tinta}}
${a} .ss-teks .sd-btn{width:auto;min-width:0;margin:14px 0 0;box-shadow:0 10px 18px -12px rgba(40,34,16,.6)}
/* pita sage tegak di kanan selongsong (membungkus selongsong), simpul + tangkai di sepertiga atas */
${a} .ss-lepas{position:absolute;z-index:4;right:${m.sisi+26}px;width:22px;top:max(${m.atas-8}px,calc(${ta} + ${m.mAtas-8}px));bottom:max(${m.kaki-8}px,calc(${ta} + ${m.mKaki-8}px))}
${a} .ss-pita{position:absolute;left:6px;width:11px;top:0;bottom:0;background:linear-gradient(90deg,${s.sageMuda} 0 2px,${s.sage} 2px 9px,${s.sageTua} 9px);box-shadow:1px 2px 3px rgba(50,40,20,.25)}
${a} .ss-ikat{overflow:visible;left:-22px!important;width:66px!important}
/* ---------- SAMPUL MASUK (divisi 150, Bolo 22 Nov bag. 27: "amplopnya terlalu lama, jadi tulisannya masih terlihat
   ngambang ... harusnya amplopnya yang muncul duluan baru foto"). Dulu giliran rangka memunculkan kartu foto dulu
   (0,3-1,7 dtk) lalu selongsong paling akhir (1,66-3 dtk): tulisan selongsong melayang di atas foto. Sekarang urutan
   sendiri (animasi masuk tema = dilewati giliran rangka; awalan "ssm-" = masuk sampul, bukan keyframe bukaan): selongsong + tulisannya 0,05-0,7 dtk, pita 0,35 dtk, lalu
   kartu foto NAIK keluar dari selongsong 0,5-1,4 dtk (mulai tersembunyi di dalam kantong). Selesai 1,4 dtk, dulu 3 dtk. */
@keyframes ssm-selongsong{from{opacity:0;transform:translate3d(0,40px,0)}}
@keyframes ssm-pita{from{opacity:0;transform:translate3d(0,-24px,0)}}
@keyframes ssm-kartu{from{opacity:0;transform:translate3d(0,236px,0)}18%{opacity:1}}
${a} .ss-sl{animation:ssm-selongsong .65s cubic-bezier(.22,.61,.36,1) .05s both}
${a} .ss-lepas{animation:ssm-pita .6s cubic-bezier(.22,.61,.36,1) .35s both}
${a} .ss-tarik:not(.ss-tarik2){animation:ssm-kartu .9s cubic-bezier(.22,.61,.36,1) .5s both}
${a} .ss-tarik2{animation:ssm-kartu .9s cubic-bezier(.22,.61,.36,1) .62s both}
/* ---------- BUKAAN: pita lepas ke kanan, kartu ditarik ke atas, lalu meja turun (keyframe hanya 'to') */
@keyframes ss-lepas{to{transform:translate3d(420px,60px,0) rotate(14deg)}}
@keyframes ss-tarik{to{transform:translate3d(0,-${Da}px,0)}}
@keyframes ss-tarik-b{to{transform:translate3d(0,-${Da-40}px,0)}}
@keyframes ss-turun{to{transform:translate3d(0,${An}px,0)}}
${t} .ss-lepas{animation:ss-lepas ${e}}
${t} .ss-tarik:not(.ss-tarik2){animation:ss-tarik ${i}}
${t} .ss-tarik2{animation:ss-tarik-b ${u}}
${t} .ss-meja,${t} .ss-linen{animation:ss-turun ${k}}
${t} .ss-teks{pointer-events:none}
/* tabir rangka (latar sampul yang dipudarkan sepanjang ritual) dikosongkan: halaman pertama datang dengan GERAK */
${t} .tu-tabir{background:transparent!important}
/* halaman pertama = lembar baru diletakkan dari ATAS (keyframe hanya 'from'), tempo + lengkung = meja yang turun */
@keyframes ss-datang{from{transform:translate3d(0,-${jn}px,0)}}
${t} .ss-hero>.ss-hkartu{animation:ss-datang ${k}}
/* ---------- halaman pertama: kartu putih susu bertepi foil ganda di meja linen yang sama (latar menyambung) */
${a}.sd-js .ss-hero .sd-rv{opacity:1;transform:none;transition:none}
${a} .ss-hero{position:relative;overflow:hidden;overflow:clip;justify-content:center;padding:44px 24px 52px;color:${s.tinta};background:${D},linear-gradient(180deg,${s.linenMuda} 0,${s.linenMuda} 40%,${s.linenTerang} 100%)}
${a} .ss-hkartu{position:relative;z-index:1;align-self:stretch;display:flex;flex-direction:column;align-items:center;padding:16px 16px 30px;background:${s.susu};box-shadow:0 1px 2px rgba(60,48,30,.2),0 30px 40px -28px rgba(50,38,20,.6);text-align:center}
${a} .ss-htepi{position:absolute;inset:8px;border:1px solid rgba(156,134,86,.5);pointer-events:none}
${a} .ss-htepi::after{content:"";position:absolute;inset:3px;border:1px solid rgba(156,134,86,.28)}
${a} .ss-hkartu>.sd-hero-foto{position:relative;z-index:1;width:100%;height:calc(var(--tu-layar,720px) * .44);max-height:360px;margin:0;padding:0;border:0;border-radius:0;background:${s.linenTua};overflow:visible;box-shadow:none}
${a} .ss-hkartu>.sd-hero-foto>.sd-fr{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;border:0}
${a} .ss-hkartu>.sd-hero-foto>.sd-fr>img,${a} .ss-hkartu>.sd-hero-foto>.sd-fr>svg{object-position:50% 26%}
${a} .ss-h-hias{overflow:visible;z-index:2}
${a} .ss-hkartu>.sd-lb{order:2;margin:28px 0 0;color:${s.emasTua};letter-spacing:.3em}
${a} .ss-hkartu>.sd-lebar{order:3;position:relative;z-index:1;margin-top:8px}
${a} .ss-hkartu>.sd-hero-tgl{order:4;margin-top:10px;color:${s.tinta2};border:0;letter-spacing:.24em}
${a} .ss-hero .sd-nm{color:${s.tinta}}
${a} .ss-hero .sd-nm--susun{display:flex;flex-flow:row wrap;justify-content:center;align-items:baseline;column-gap:10px;row-gap:0;line-height:1.15}
${a} .ss-hero .sd-nm--susun>*{margin:0}
${a} .ss-hero .sd-nm .sd-dan{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;color:${s.emasTua}}
${a} .ss-hero--polos .ss-hkartu{padding-top:40px}
@media (prefers-reduced-motion:reduce){${a} .ss-lepas,${a} .ss-tarik,${a} .ss-meja,${a} .ss-linen,${a} .ss-hkartu,${a} .ss-sl{animation:none!important}}`}function _n(a){return`${Q(a)}${J(a)}${Nn(a)}`}const Fn={susun:"selongsong-kartu",sampul:Gn,bagian:In,css:_n,sesudah:(a,t)=>{!t.gerak||q()==="hemat"||W(a,t)},durasiBuka:vn,porsiSambung:.38,fotoHalaman(a){const t=a.data.bagian.galeri.isi.foto;return Y(a,[a.data.bagian.sampul.isi.foto,t[0],t[1]])}},R=pt,ma={atas:92,bawah:44},Ln="pita",F=(a,t,n,e,i={})=>({g:R(a),x:-Math.round(n*.34),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ki",a:1.2,l:7.4,...i}),L=(a,t,n,e,i={})=>({g:R(a),x:0,kanan:-Math.round(n*.34),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ka",a:1.2,l:7.8,...i}),Ra={g:R("pita"),x:0,y:4,w:360,wp:100,masuk:"mendarat",a:0,k:"ss-berat"},x=(a,t,n={})=>({rata:a,lapis:[{d:"tengah",isi:t}],...n}),Tn={id:"elegan-selongsong",bagian:{ayat:x("tengah",[L("zaitun-a",60,64,-30)]),mempelai:x("tengah",[F("zaitun-b",130,56,30)],{foto:"selip"}),acara:{rata:"tengah",lapis:[{d:"jauh",isi:[Ra]},{d:"tengah",isi:[F("zaitun-c",190,54,34)]}]},hitungMundur:x("tengah",[F("zaitun-c",-24,46,30)]),cerita:x("kiri",[L("zaitun-a",100,62,-34)]),galeri:{rata:"tengah",foto:"sudut",lapis:[{d:"jauh",isi:[Ra]},{d:"tengah",isi:[L("zaitun-c",170,52,-30)]}],hiasFoto:[{g:R("sudut"),x:-5,y:-5,w:26,masuk:"mendarat",a:0},{g:R("sudut"),x:0,kanan:-5,y:0,bawah:-5,w:26,r:180,o:"50% 50%",masuk:"mendarat",a:0}]},rsvp:x("tengah",[F("zaitun-a",60,62,32)]),amplop:x("tengah",[L("zaitun-c",70,52,-32)]),penutup:{rata:"tengah",foto:"kartu",lapis:[{d:"tengah",isi:[F("zaitun-a",40,66,30),L("zaitun-b",130,52,-30)]}],hiasFoto:[{g:R("simpul"),x:0,kanan:-22,y:-24,w:52,r:18,o:"50% 40%",masuk:"mendarat",a:.6,l:7.4}]}},cadangan:[x("tengah",[F("zaitun-c",50,50,30)]),x("tengah",[L("zaitun-b",60,50,-30)])],fotoTambahan:{penyela:"latar",penutup:"kartu"},galeriLatar:{cara:"latar",minFoto:4},kelompokFoto:{selip:"bingkai",latar:"latar",sudut:"ornamen",kartu:"bingkai","halaman-pertama":"bingkai"},css:Bn};function Bn(a){const t=`${a} .tu-isi>.bd-s`,n=`background:${s.susu};border:1px solid rgba(183,158,98,.7);box-shadow:inset 0 0 0 3px ${s.susu},inset 0 0 0 4px rgba(183,158,98,.4),0 14px 22px -16px rgba(50,38,20,.45)`;return`
/* latar SATU dan menerus (butir 12.1) */
${a} .sd-isi,${a} .tu-isi{background:${D},${s.linenTerang}}
${t}{background:transparent;padding-top:${ma.atas}px;padding-bottom:${ma.bawah}px;color:${s.tinta}}
${t} .sd-kp{position:relative}
/* ruang teks (uji pendopo-ruang): huruf badan >= 14 px, termasuk label kecil mesin */
${t} .sd-ig,${t} .sd-opt span,${t} .tu-ics,${t} .tu-video-luar{font-size:14px}
${t} .sd-hm-b span{font-size:14px;letter-spacing:.02em}
${t} .sd-nm .sd-dan,${t} .sd-org-n .sd-dan{font-size:max(14px,.6em)}
${t} .sd-pn-foto~* .sd-dan,${t}[data-bagian=penutup] .sd-dan{font-size:max(16px,.7em)}
/* tanda kecil di atas judul (sama terus, boleh): berlian foil bergaris */
${t} .sd-kp::before{content:"";display:block;width:132px;height:20px;margin:0 auto 18px;background:${fn("tanda")} center/100% 100% no-repeat}
${a} .bd-rata-kiri .sd-kp::before{margin-left:0}
${t} .sd-lb{color:${s.emasTua};letter-spacing:.28em}
${t} .sd-h2{color:${s.tinta}}
${t} .sd-pb{display:none}
${t} .sd-bd,${t} .sd-it{color:${s.tinta2}}
/* pemisah berat: pita melintang di kepala bagian; ruang atas ditambah supaya pita tidak menimpa judul */
${t}:has(.ss-berat){padding-top:${ma.atas+80}px}
${a} .ss-berat{opacity:1}
${t}.ss-ringan{padding-top:${ma.atas}px}
${t}.ss-ringan .ss-berat{display:none}
/* UI: kartu putih susu bertepi foil ganda */
${a} .sd-ac,${a} .sd-acw>*,${a} .sd-form,${a} .sd-rek,${a} .sd-kado{${n};border-radius:2px;color:${s.tinta}}
/* hitung mundur: kartu kecil bertepi foil SAMAR (garis foil tegas menyentuh angka/label di layar sempit) */
${a} .sd-hm-b>div{padding-top:14px;padding-bottom:12px;background:${s.susu};border:0;box-shadow:0 0 0 1px rgba(183,158,98,.32),0 14px 22px -16px rgba(50,38,20,.45);border-radius:2px;color:${s.tinta}}
${a} .sd-hm-b b{color:${s.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-weight:500}
${a} .sd-hm-b span{color:${s.emasTua}}
${a} .sd-in,${a} .sd-opt,${a} textarea{background:${s.susu};border-color:rgba(142,119,67,.45);color:${s.tinta}}
${a} .sd-bbk-no{color:${s.emasTua}}
${a} .sd-crt{border-color:rgba(142,119,67,.35)}
${a} .sd-amp{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:40px;line-height:1;color:${s.emasTua}}
/* foto: selip (mempelai) = foto diselipkan di selongsong kecil bertakik (kantong menutup kaki foto) */
${a} [data-badan-foto="selip"]{position:relative;border:0;background:none;box-shadow:none;overflow:visible}
${a} [data-badan-foto="selip"]>.sd-frw{border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.5),0 16px 24px -16px rgba(50,38,20,.55)}
/* divisi 150 (Bolo 22 Nov bag. 27: "kertas putih kotak, itu ada buletan di tengahnya, ini mengganggu ... kegedean"):
   kantong dulu selebar foto + 20 px dan setinggi 30% foto; kini SELIPAN kecil ala amplop di kaki foto (lebar 44%,
   tinggi 15%, takik kecil), foto tetap terbaca utuh */
${a} [data-badan-foto="selip"]::after{content:"";position:absolute;left:28%;right:28%;bottom:-10px;height:15%;z-index:3;pointer-events:none;background:${D},${s.krem};box-shadow:inset 0 0 0 4px ${s.krem},inset 0 0 0 5px rgba(183,158,98,.55),0 10px 16px -12px rgba(50,38,20,.5);
 -webkit-mask:radial-gradient(11px 9px at 50% 0,transparent 97%,#000 100%);mask:radial-gradient(11px 9px at 50% 0,transparent 97%,#000 100%)}
/* latar (penyela). Divisi 150 (Bolo 22 Nov bag. 27: "jangan ada dikasih masking ya. Kalau kotak ini kotak aja nggak
   apa-apa"): topeng pudar atas-bawah dibuang, foto = kotak tegas bertepi putih tipis + bayang lembut */
${a} [data-badan-foto="latar"]{border-radius:0;-webkit-mask:none;mask:none;box-shadow:0 0 0 1px rgba(255,255,255,.6),0 18px 26px -18px rgba(50,38,20,.5)}
/* sudut (galeri): foto lepas sedikit miring, sudut tempel foil (benda di sudut = ornamen) */
${a} [data-badan-foto="sudut"]{border-radius:0;box-shadow:0 0 0 1px rgba(255,255,255,.6),0 14px 20px -14px rgba(50,38,20,.5)}
/* kartu (penutup): kartu putih susu lebar bertepi foil */
${a} [data-badan-foto="kartu"]{border-radius:0;box-shadow:0 0 0 14px ${s.susu},0 0 0 15px rgba(183,158,98,.6),0 0 0 18px ${s.susu},0 0 0 19px rgba(183,158,98,.3),0 24px 32px -20px rgba(50,38,20,.55)}`}function Kn(a){return Z(a,"ss-berat","ss-ringan",Ln)}const G=rt,$a={atas:92,bawah:44},Pn="dahan",ca=(a,t=220)=>({g:G("bayang-b"),x:-Math.round(t*.52),y:a,w:t,o:"0% 100%",masuk:"sibak-ki",a:1.2,l:8.2,k:"bdn-tepi"}),na=(a,t=220)=>({g:G("bayang-b"),x:0,kanan:-Math.round(t*.52),y:a,w:t,o:"100% 100%",masuk:"sibak-ka",a:1.2,l:7.6,cermin:!0,k:"bdn-tepi"}),T=(a,t,n,e,i={})=>({g:G(a),x:-Math.round(n*.36),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ki",a:1.2,l:7.4,...i}),B=(a,t,n,e,i={})=>({g:G(a),x:0,kanan:-Math.round(n*.36),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ka",a:1.2,l:7.8,...i}),Ua={g:G("bayang-lebar"),x:0,y:0,w:360,wp:100,masuk:"sibak-ka",a:0,k:"bdn-berat"},y=(a,t,n,e={})=>({rata:a,lapis:[{d:"jauh",isi:t},{d:"tengah",isi:n}],...e}),Dn={id:"elegan-bayang-daun",bagian:{ayat:y("tengah",[na(10)],[T("ranting-b",0,52,40)]),mempelai:y("kiri",[na(40,240)],[B("ranting-a",150,66,-30)],{foto:"balok"}),acara:{rata:"tengah",lapis:[{d:"jauh",isi:[Ua]},{d:"tengah",isi:[T("daun",210,22,30)]}]},hitungMundur:y("tengah",[ca(0)],[B("ranting-b",40,58,-34)]),cerita:y("kiri",[na(80)],[B("daun",120,22,-30)]),galeri:{rata:"tengah",foto:"paku",lapis:[{d:"jauh",isi:[Ua]},{d:"tengah",isi:[T("ranting-a",170,62,32)]}],hiasFoto:[{g:G("paku"),x:0,y:-10,w:22,masuk:"mendarat",a:0,k:"bdn-paku"}]},rsvp:y("tengah",[na(20)],[T("ranting-b",60,58,32)]),amplop:y("tengah",[ca(40)],[B("daun",70,22,-28)]),penutup:{rata:"tengah",foto:"teduh",lapis:[{d:"jauh",isi:[ca(20,260)]},{d:"tengah",isi:[T("ranting-a",40,70,30),B("ranting-b",130,54,-30)]}],hiasFoto:[{g:G("bayang-b"),x:0,kanan:-60,y:-40,w:170,o:"100% 0%",masuk:"sibak-ka",a:1.2,l:7.6,cermin:!0,k:"bdn-teduh"}]}},cadangan:[y("tengah",[na(30)],[T("daun",50,22,30)]),y("tengah",[ca(30)],[B("ranting-b",60,52,-30)])],fotoTambahan:{penyela:"latar",penutup:"teduh"},galeriLatar:{cara:"latar",minFoto:4},kelompokFoto:{balok:"bingkai",latar:"latar",paku:"ornamen",teduh:"bingkai","halaman-pertama":"bingkai"},css:Rn};function Rn(a){const t=`${a} .tu-isi>.bd-s`,n=`background:${l.kartu};border:0;box-shadow:0 0 0 1px rgba(110,96,60,.18),0 18px 26px -18px rgba(40,32,12,.5)`;return`
/* latar SATU dan menerus (butir 12.1) */
${a} .sd-isi,${a} .tu-isi{background:${l.krem}}
${t}{background:transparent;padding-top:${$a.atas}px;padding-bottom:${$a.bawah}px;color:${l.tinta}}
${t} .sd-kp{position:relative}
/* ruang teks (uji pendopo-ruang): huruf badan >= 14 px, termasuk label kecil mesin */
${t} .sd-ig,${t} .sd-opt span,${t} .tu-ics,${t} .tu-video-luar{font-size:14px}
${t} .sd-hm-b span{font-size:14px;letter-spacing:.06em}
${t} .sd-nm .sd-dan,${t} .sd-org-n .sd-dan{font-size:max(14px,.6em)}
${t} .sd-pn-foto~* .sd-dan,${t}[data-bagian=penutup] .sd-dan{font-size:max(16px,.7em)}
/* bayang tepi: lapis jauh tembus pandang, tidak pernah di bawah tulisan jalur tengah */
${a} .bdn-tepi{opacity:.75}
/* tanda kecil di atas judul (sama terus, boleh): dua helai daun bergaris */
${t} .sd-kp::before{content:"";display:block;width:132px;height:20px;margin:0 auto 18px;background:${nn("tanda")} center/100% 100% no-repeat}
${a} .bd-rata-kiri .sd-kp::before{margin-left:0}
${t} .sd-lb{color:${l.zaitunMuda};letter-spacing:.28em}
${t} .sd-h2{color:${l.tinta}}
${t} .sd-pb{display:none}
${t} .sd-bd,${t} .sd-it{color:${l.tinta2}}
/* pemisah berat: bayang dahan melintang di kepala bagian; ruang atas ditambah supaya bayang tidak menimpa judul */
${t}:has(.bdn-berat){padding-top:${$a.atas+96}px}
${a} .bdn-berat{opacity:.9}
${t}.bdn-ringan{padding-top:${$a.atas}px}
${t}.bdn-ringan .bdn-berat{display:none}
/* UI: kartu krem berpaku kuningan */
${a} .sd-ac,${a} .sd-acw>*,${a} .sd-form,${a} .sd-rek,${a} .sd-kado{${n};border-radius:0;color:${l.tinta};position:relative}
${a} .sd-ac::before,${a} .sd-form::before,${a} .sd-rek::before{content:"";position:absolute;left:50%;top:-8px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#EBD39A,${l.kuningan} 55%,#7E5F24);box-shadow:0 2px 3px rgba(0,0,0,.3)}
${a} .sd-hm-b>div{${n};border-radius:0;color:${l.tinta}}
${a} .sd-hm-b b{color:${l.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-weight:500}
${a} .sd-hm-b span{color:${l.zaitunMuda}}
${a} .sd-in,${a} .sd-opt,${a} textarea{background:#FBF7EE;border-color:rgba(94,98,54,.4);color:${l.tinta}}
${a} .sd-bbk-no{color:${l.zaitunMuda}}
${a} .sd-crt{border-color:rgba(94,98,54,.3)}
${a} .sd-amp{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:40px;line-height:1;color:${l.cokelat}}
/* foto: balok (mempelai) = balok krem tua bergeser di belakang foto (bentuk dari halaman pertama) */
${a} [data-badan-foto="balok"]{border:0;background:none;box-shadow:none}
${a} [data-badan-foto="balok"]>.sd-frw{border-radius:0;box-shadow:-12px 14px 0 -4px ${l.balok}}
${a} .bd-rata-kiri [data-badan-foto="balok"]>.sd-frw{box-shadow:12px 14px 0 -4px ${l.balok}}
/* latar (penyela): foto selebar layar, tepinya melebur ke kertas (bukan potongan lurus) */
${a} [data-badan-foto="latar"]{border-radius:0;box-shadow:none;-webkit-mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%);mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%)}
/* paku (galeri): cetak foto bertepi krem tipis, miring berselang, dipaku kuningan di tengah atas */
${a} [data-badan-foto="paku"]{border-radius:0;box-shadow:0 0 0 5px ${l.kartu},0 16px 22px -14px rgba(40,32,12,.5);transform:rotate(-1.8deg)}
${a} [data-badan-foto="paku"]:nth-child(even){transform:rotate(2deg)}
${a} .bdn-paku{left:calc(50% - 11px)!important;right:auto!important}
/* teduh (penutup): mat krem lebar, bayang dahan jatuh di sudut kanan atas foto */
${a} [data-badan-foto="teduh"]{border-radius:0;overflow:hidden;box-shadow:0 0 0 12px ${l.kartu},0 0 0 13px rgba(110,96,60,.2),0 24px 32px -20px rgba(40,32,12,.55)}
${a} .bdn-teduh{opacity:.8}`}function Un(a){return Z(a,"bdn-berat","bdn-ringan",Pn)}const Mn={id:hn,nama:"Selongsong",rak:"elegan",keluarga:"elegan",deskripsi:"Kartu foto kalian diselipkan di selongsong kertas berpita sage; diketuk, kartunya ditarik dan lembar baru diletakkan.",palet:{kertas:"#DCD2C1",kertas2:"#F4EEDF",tinta:"#2F281F",aksen:"#8E7743",aksen2:"#9DA07A"},huruf:"pinyon-cormorant",sampul:"foto-penuh",bingkai:"persegi",ornamen:"tanpa",pembatas:"garis",latar:"polos",tombol:"kotak",adegan:"studio",pembuka:"amplop",reveal:"naik",tata:{ayat:"bingkai",mempelai:"tumpuk",acara:"tanggal",hitung:"sebaris",cerita:"kartu",galeri:"kisi",rsvp:"kartu",amplop:"kartu",penutup:"bingkai"},partikel:null,bobot:50,kurasi:"tayang"},Ma=H(Fn,Tn),On={...Ma,sesudah:(a,t)=>{Ma.sesudah?.(a,t),Kn(a)}},Cn=C(Mn,On),Hn={id:tn,nama:"Bayang Daun",rak:"elegan",keluarga:"elegan",deskripsi:"Foto kalian di bawah matahari sore, bayang dahan bergoyang pelan di atasnya dan kartu nama dipaku kuningan.",palet:{kertas:"#F1EADB",kertas2:"#E6DCC6",tinta:"#2E2818",aksen:"#5E6236",aksen2:"#6B5A3E"},huruf:"cormorant-miring",sampul:"foto-penuh",bingkai:"persegi",ornamen:"tanpa",pembatas:"garis",latar:"polos",tombol:"kotak",adegan:"taman",pembuka:"tirai",reveal:"naik",tata:{ayat:"tengah",mempelai:"selang",acara:"kartu",hitung:"sebaris",cerita:"linimasa",galeri:"kolase",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:50,kurasi:"tayang"},Oa=H(cn,Dn),Yn={...Oa,sesudah:(a,t)=>{Oa.sesudah?.(a,t),Un(a)}},qn=C(Hn,Yn),Jn=[Cn,qn],Xn={"lipat/segel.svg":[70,70],"lipat/ranting-a.svg":[90,230],"lipat/ranting-b.svg":[76,190],"lipat/ranting-c.svg":[64,150],"lipat/akordeon.svg":[360,96],"lipat/tanda.svg":[132,20],"lipat/kartu.svg":[120,90],"pita/ekor.svg":[64,150],"pita/simpul.svg":[110,80],"pita/sudut.svg":[220,44],"pita/lintang.svg":[360,90],"pita/mawar-a.svg":[70,210],"pita/mawar-b.svg":[60,170],"pita/mawar-c.svg":[56,140],"pita/tanda.svg":[132,20]},Wn="elegan-trifold",gt="lipat",ut=a=>`tema/aset/${gt}/unik/${a}.svg`,M=ut,Qn=a=>`url("/Program%20Files/Git/${M(a)}")`,r={tulang:"#F6F3EC",tulang2:"#E6E2DA",meja:"#B4C2CD",mejaTerang:"#D5DDE3",mejaGelap:"#9DADBB",kabut:"#7F95A6",kabutTua:"#5F7484",perak:"#B9BEC4",perakMuda:"#D9DCE0",tinta:"#24313D",tinta2:"#3E4F5E"},Vn={sisi:36,puncak:64,mPuncak:36,atas:208,tengah:188,bawah:180,condongAtas:24,lipatBawah:-106},Ca={bawah:40,m:22},Zn={bawah:{tunda:.08,lama:2.9},atas:{tunda:.08,lama:2.9},naik:{tunda:.08,lama:2.9},datang:{tunda:1.32,lama:1.66,lengkung:"cubic-bezier(.65,0,.35,1)"}},ae=3100,ja=780,Ha=720,te=[{g:M("ranting-a"),x:-40,y:0,bawah:30,w:82,r:-64,o:"50% 100%",masuk:"sibak-ki",a:.8,l:8.4},{g:M("ranting-c"),x:0,kanan:-30,y:0,bawah:70,w:60,r:58,o:"50% 100%",masuk:"sibak-ka",a:.8,l:7.8,d:-3}],ne=[{g:M("segel"),x:0,y:0,w:58,o:"50% 50%",masuk:"mendarat",a:0,k:"lt-segel"}];function ee(a){const t=a.foto("pasangan","lt-f");return[o("i",{class:"lt-latar","aria-hidden":"true"}),o("i",{class:"lt-bayang","aria-hidden":"true"}),b("lt-meja",te),o("div",{class:"lt-kartu"},o("div",{class:"lt-pn lt-atas"},o("i",{class:"lt-garis","aria-hidden":"true"}),o("div",{class:"sd-cv-t lt-teks"},a.label,a.nama(!1,24),a.tgl,a.kepada)),o("div",{class:"lt-pn lt-tengah"},t??o("i",{class:"lt-f lt-f--polos","aria-hidden":"true"})),o("div",{class:"lt-pn lt-bawah"},o("i",{class:"lt-garis","aria-hidden":"true"}),o("div",{class:"lt-punggung"},b("lt-punggung-g",ne)))),o("div",{class:"lt-kaki"},a.tombol)]}const oe=[{g:M("ranting-b"),x:0,kanan:-34,y:-54,w:50,r:22,o:"50% 100%",masuk:"tumbuh",a:1.2,l:7.6},{g:M("ranting-c"),x:-26,y:0,bawah:-30,w:42,r:-36,o:"50% 100%",masuk:"sibak-ki",a:1.2,l:8.2,d:-2}];function ie(a,t,n){if(a!=="sampul")return;t.classList.add("lt-hero","gu-lewati");const e=t.querySelector(":scope > .sd-hero-foto");e&&!e.querySelector(".tu-foto-kosong")?e.append(b("lt-h-hias",oe)):e||t.classList.add("lt-hero--polos")}const ea=X,bt="repeating-linear-gradient(0deg,rgba(255,255,255,.07) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(60,80,100,.05) 0 1px,transparent 1px 4px)",se=bt;function re(a){const t=`${a}.sd-m1`,n=Zn,e=Vn,i=e.puncak+e.atas,u=i+e.tengah,k=la=>`${la.lama}s cubic-bezier(.45,0,.3,1) ${la.tunda}s both`,$=`${n.datang.lama}s ${n.datang.lengkung} ${n.datang.tunda}s both`,m=`border:1px solid ${r.perak};outline:1px solid ${r.perakMuda};outline-offset:-5px`;return`
${V(a,gt)}
${a}{background:${r.tulang}}
${a} .sd-lk,${a} .sd-ptk{display:none}
${a} .sd-btn{background:${r.tulang};color:${r.tinta};border:1px solid ${r.tinta};border-radius:0;font-weight:500;letter-spacing:.24em}
${a} .sd-btn--tipis{background:none;color:${r.tinta};border-color:${r.kabutTua}}
/* ---------- sampul: kartu lipat tiga setengah terbuka di atas meja linen */
${a} .fu-cv{background:transparent!important}
${a} .lt-latar{position:absolute;inset:-40px;z-index:0;background:${bt},radial-gradient(120% 80% at 50% 30%,${r.mejaTerang} 0,${r.meja} 60%,${r.mejaGelap} 100%)}
${a} .lt-bayang{position:absolute;z-index:1;left:${e.sisi+6}px;right:${e.sisi+6}px;top:max(${e.puncak+30}px,calc(${ea} + ${e.mPuncak+30}px));height:${e.atas+e.tengah}px;border-radius:30px;background:radial-gradient(closest-side,rgba(40,56,72,.34),rgba(40,56,72,0));transform:translate3d(0,26px,0)}
${a} .lt-meja{z-index:1!important}
${a} .lt-kartu{position:absolute;inset:0;z-index:2;perspective:1000px;perspective-origin:50% 42%}
${a} .lt-pn{position:absolute;z-index:1;left:${e.sisi}px;right:${e.sisi}px;background:${r.tulang};box-shadow:inset 0 0 0 1px rgba(255,255,255,.6)}
${a} .lt-garis{position:absolute;inset:10px;${m};pointer-events:none}
${a} .lt-atas{top:max(${e.puncak}px,calc(${ea} + ${e.mPuncak}px));height:${e.atas}px;transform-origin:50% 100%;transform:rotateX(${e.condongAtas}deg);background:linear-gradient(180deg,${r.tulang2},${r.tulang} 70%)}
${a} .lt-tengah{top:max(${i}px,calc(${ea} + ${e.mPuncak+e.atas}px));height:${e.tengah}px;overflow:hidden}
${a} .lt-tengah::before{content:"";position:absolute;left:0;right:0;top:0;height:8px;z-index:2;background:linear-gradient(180deg,rgba(60,70,80,.2),rgba(60,70,80,0))}
${a} .lt-tengah>.lt-f{position:absolute;inset:14px;width:auto;height:auto;margin:0;border:0;border-radius:0;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
${a} .lt-tengah>.lt-f>img,${a} .lt-tengah>.lt-f>svg{width:100%;height:100%;object-fit:cover;object-position:50% 46%}
${a} .lt-f--polos{display:block;background:linear-gradient(180deg,${r.tulang2},${r.perakMuda})}
${a} .lt-bawah{top:max(${u}px,calc(${ea} + ${e.mPuncak+e.atas+e.tengah}px));height:${e.bawah}px;transform-origin:50% 0;z-index:3;transform:rotateX(${e.lipatBawah}deg);background:linear-gradient(0deg,#F7F4EE,${r.tulang2});box-shadow:0 -10px 24px rgba(30,40,50,.22)}
${a} .lt-punggung{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;overflow:visible}
${a} .lt-teks{position:absolute;left:18px;right:18px;top:50%;transform:translateY(-50%);z-index:2;width:auto;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${r.tinta}}
${a} .lt-teks .sd-lb{color:${r.kabutTua};letter-spacing:.3em}
${a} .lt-teks .sd-nm{margin-top:6px;color:${r.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:400;line-height:1.05}
${a} .lt-teks .sd-nm .sd-dan{font-size:max(14px,1em);font-weight:300;color:${r.kabut};margin:0 .12em}
${a} .lt-teks .sd-cv-tgl{margin-top:4px;color:${r.kabutTua};letter-spacing:.06em;white-space:nowrap}
${a} .lt-teks .sd-cv-kpd{margin-top:8px;color:${r.tinta2}}
${a} .lt-teks .sd-tamu{color:${r.tinta}}
${a} .lt-kaki{position:absolute;z-index:4;left:24px;right:24px;bottom:max(${Ca.bawah}px,calc(${ea} + ${Ca.m}px));display:flex;justify-content:center}
${a} .lt-kaki .sd-btn{width:auto;min-width:0;margin:0;background:${r.tulang};border-color:${r.tulang};box-shadow:0 10px 20px -12px rgba(30,40,50,.6)}
/* ---------- BUKAAN: engsel 1 (panel bawah turun rata), engsel 2 (panel atas rata), kamera turun. Tanpa 'from'. */
@keyframes lt-engsel-bawah{38%{transform:translate3d(0,0,0) rotateX(0deg)}47%{transform:translate3d(0,0,0) rotateX(0deg)}to{transform:translate3d(0,-${ja}px,0) rotateX(0deg)}}
@keyframes lt-engsel-atas{14%{transform:translate3d(0,0,0) rotateX(${e.condongAtas}deg)}43%{transform:translate3d(0,0,0) rotateX(0deg)}47%{transform:translate3d(0,0,0) rotateX(0deg)}to{transform:translate3d(0,-${ja}px,0) rotateX(0deg)}}
@keyframes lt-naik{47%{transform:translate3d(0,0,0)}to{transform:translate3d(0,-${ja}px,0)}}
${t} .lt-bawah{animation:lt-engsel-bawah ${k(n.bawah)}}
${t} .lt-atas{animation:lt-engsel-atas ${k(n.atas)}}
${t} .lt-tengah,${t} .lt-latar,${t} .lt-bayang,${t} .lt-meja,${t} .lt-kaki{animation:lt-naik ${k(n.naik)}}
${t} .lt-teks,${t} .lt-kaki{pointer-events:none}
/* tabir rangka dikosongkan: halaman pertama datang dengan GERAK, tidak tembus-pudar */
${t} .tu-tabir{background:transparent!important}
@keyframes lt-datang{from{transform:translate3d(0,${Ha}px,0)}}
@keyframes lt-datang-jauh{from{transform:translate3d(0,${Ha+60}px,0)}}
${t} .lt-hero>.sd-lb,${t} .lt-hero>.sd-lebar,${t} .lt-hero>.sd-hero-foto{animation:lt-datang ${$}}
${t} .lt-hero>.sd-hero-tgl{animation:lt-datang-jauh ${$}}
/* ---------- halaman pertama: kartu yang sudah terbuka rata. Reveal mesin dimatikan: gerak datangnya milik bukaan. */
${a}.sd-js .lt-hero>.sd-rv{opacity:1;transform:none;transition:none}
${a} .lt-hero{position:relative;overflow:hidden;overflow:clip;justify-content:center;padding-top:60px;padding-bottom:70px;color:${r.tinta};background:${r.tulang}}
${a} .lt-hero::before{content:"";position:absolute;inset:14px;border:1px solid #C6CBD0;pointer-events:none}
${a} .lt-hero>.sd-lb{order:-2;margin:0 0 14px;color:${r.kabutTua};letter-spacing:.3em}
${a} .lt-hero>.sd-lebar{order:-1;position:relative;z-index:3;align-self:stretch;margin:0 24px 40px;padding:0;background:none}
${a} .lt-hero .sd-nm{color:${r.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:400}
${a} .lt-hero .sd-nm--susun{display:flex;flex-flow:row wrap;justify-content:center;align-items:baseline;column-gap:10px;row-gap:0;font-size:42px;line-height:1.1}
${a} .lt-hero .sd-nm--susun>*{margin:0}
${a} .lt-hero .sd-nm .sd-dan{font-weight:300;color:${r.kabut}}
/* foto di panel tengah; dua garis lipat (bayang + kilap) 20 px di atas dan di bawah bingkainya, selebar kartu */
${a} .lt-hero>.sd-hero-foto{position:relative;z-index:1;width:272px;height:236px;margin:0 auto;padding:0;border:0;border-radius:0;background:${r.tulang};box-shadow:0 0 0 1px #C6CBD0,0 0 0 7px ${r.tulang},0 0 0 8px ${r.perak};overflow:visible}
${a} .lt-hero>.sd-hero-foto::before,${a} .lt-hero>.sd-hero-foto::after{content:"";position:absolute;left:-60px;right:-60px;height:24px;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(120,135,150,0),rgba(120,135,150,.17) 48%,rgba(255,255,255,.75) 52%,rgba(255,255,255,0))}
${a} .lt-hero>.sd-hero-foto::before{top:-42px}
${a} .lt-hero>.sd-hero-foto::after{bottom:-42px}
${a} .lt-hero>.sd-hero-foto>.sd-fr{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;border:0}
${a} .lt-hero>.sd-hero-foto>.sd-fr>img,${a} .lt-hero>.sd-hero-foto>.sd-fr>svg{object-position:50% 26%}
${a} .lt-h-hias{overflow:visible;z-index:2}
${a} .lt-hero>.sd-hero-tgl{margin-top:48px;color:${r.tinta2};border:0;letter-spacing:.28em}
${a} .lt-hero--polos>.sd-lebar{margin-bottom:0}
@media (prefers-reduced-motion:reduce){${a} .lt-pn,${a} .lt-meja,${a} .lt-latar,${a} .lt-bayang,${a} .lt-kaki,${a} .lt-hero>*{animation:none!important}}`}function de(a){return`${Q(a)}${J(a)}${re(a)}`}const le={susun:"lipat-tiga",sampul:ee,bagian:ie,css:de,sesudah:(a,t)=>{!t.gerak||q()==="hemat"||W(a,t)},durasiBuka:ae,porsiSambung:.42,fotoHalaman(a){const t=a.data.bagian.galeri.isi.foto;return Y(a,[a.data.bagian.sampul.isi.foto,t[0],t[1]])}},U=ut,ha={atas:96,bawah:44},pe="akordeon",oa=(a,t,n,e,i={})=>({g:U(a),x:-Math.round(n*.32),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ki",a:1.2,l:7.4,...i}),j=(a,t,n,e,i={})=>({g:U(a),x:0,kanan:-Math.round(n*.32),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ka",a:1.2,l:7.8,...i}),Ya={g:U("akordeon"),x:0,y:8,w:360,wp:100,masuk:"mendarat",a:0,k:"lt-berat"},w=(a,t,n={})=>({rata:a,lapis:[{d:"tengah",isi:t}],...n}),ge={id:"elegan-trifold",bagian:{ayat:w("tengah",[j("ranting-a",170,64,-30,{kanan:-30})]),mempelai:w("tengah",[oa("ranting-b",110,60,28)],{foto:"panel"}),acara:{rata:"tengah",lapis:[{d:"jauh",isi:[Ya]},{d:"tengah",isi:[oa("ranting-c",170,56,32)]}]},hitungMundur:w("tengah",[j("ranting-b",40,60,-34),{g:U("kartu"),x:-30,y:0,bawah:10,w:96,r:-6,o:"50% 100%",masuk:"mendarat",a:0}]),cerita:w("kiri",[j("ranting-a",90,66,-36)]),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:[Ya]},{d:"tengah",isi:[j("ranting-c",150,54,-30)]}],hiasFoto:[{g:U("segel"),x:0,kanan:-14,y:-16,w:38,r:10,o:"50% 50%",masuk:"mendarat",a:0}]},rsvp:w("tengah",[oa("ranting-a",60,64,34)]),amplop:w("tengah",[j("ranting-c",70,56,-32)]),penutup:{rata:"tengah",foto:"lipat",lapis:[{d:"tengah",isi:[oa("ranting-b",40,64,30),j("ranting-a",120,62,-32)]}],hiasFoto:[{g:U("segel"),x:-12,y:-16,w:42,r:-8,o:"50% 50%",masuk:"mendarat",a:0}]}},cadangan:[w("tengah",[j("ranting-c",50,54,-36)]),w("tengah",[oa("ranting-b",60,56,30)])],fotoTambahan:{penyela:"latar",penutup:"lipat"},galeriLatar:{cara:"latar",minFoto:4},kelompokFoto:{panel:"bingkai",latar:"latar",lepas:"ornamen",lipat:"bingkai","halaman-pertama":"bingkai"},css:ue};function ue(a){const t=`${a} .tu-isi>.bd-s`,n=`background:${r.tulang};border:1px solid ${r.perak};outline:1px solid ${r.perakMuda};outline-offset:-6px;box-shadow:0 14px 24px -18px rgba(30,40,50,.45)`;return`
/* latar SATU dan menerus (butir 12.1): putih tulang berlinen tipis */
${a} .sd-isi,${a} .tu-isi{background:${se},#EFEDE7}
${t}{background:transparent;padding-top:${ha.atas}px;padding-bottom:${ha.bawah}px;color:${r.tinta}}
${t} .sd-kp{position:relative}
/* ruang teks (uji pendopo-ruang): huruf badan >= 14 px, termasuk label kecil mesin */
${t} .sd-ig,${t} .sd-opt span,${t} .tu-ics,${t} .tu-video-luar{font-size:14px}
${t} .sd-hm-b span{font-size:14px;letter-spacing:.06em}
${t} .sd-nm .sd-dan,${t} .sd-org-n .sd-dan{font-size:max(14px,.6em)}
${t}[data-bagian=penutup] .sd-dan{font-size:max(16px,.7em)}
/* tanda kecil di atas judul (sama terus, boleh): lipatan segitiga di antara dua garis perak */
${t} .sd-kp::before{content:"";display:block;width:132px;height:20px;margin:0 auto 18px;background:${Qn("tanda")} center/100% 100% no-repeat}
${a} .bd-rata-kiri .sd-kp::before{margin-left:0}
${t} .sd-lb{color:${r.kabutTua};letter-spacing:.28em}
${t} .sd-h2{color:${r.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:400}
${t} .sd-pb{display:none}
${t} .sd-bd,${t} .sd-it{color:${r.tinta2}}
/* pemisah berat: akordeon di kepala bagian; ruang atas ditambah supaya pita tidak menimpa judul */
${t}:has(.lt-berat){padding-top:${ha.atas+74}px}
${a} .lt-berat{opacity:1}
${t}.lt-ringan{padding-top:${ha.atas}px}
${t}.lt-ringan .lt-berat{display:none}
/* UI: panel kartu bergaris perak ganda */
${a} .sd-ac,${a} .sd-acw>*,${a} .sd-form,${a} .sd-rek,${a} .sd-kado{${n};border-radius:0;color:${r.tinta}}
${a} .sd-hm-b>div{${n};border-radius:0;color:${r.tinta}}
${a} .sd-hm-b b{color:${r.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-weight:500}
${a} .sd-hm-b span{color:${r.kabutTua}}
${a} .sd-in,${a} .sd-opt,${a} textarea{background:#FBFAF6;border-color:rgba(95,116,132,.45);color:${r.tinta}}
${a} .sd-bbk-no{color:${r.kabutTua}}
${a} .sd-crt{border-color:rgba(95,116,132,.35)}
/* foto: panel (mempelai) = foto di panel kartu bergaris perak ganda */
${a} [data-badan-foto="panel"]{border:0;background:none;box-shadow:none}
${a} [data-badan-foto="panel"]>.sd-frw{border-radius:0;box-shadow:0 0 0 7px ${r.tulang},0 0 0 8px ${r.perak},0 18px 26px -18px rgba(30,40,50,.5)}
${a} .sd-amp{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:40px;line-height:1;color:${r.kabut}}
/* latar (penyela): foto selebar layar, tepinya melebur ke kertas (bukan potongan lurus) */
${a} [data-badan-foto="latar"]{border-radius:0;box-shadow:none;-webkit-mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%);mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%)}
/* lepas (galeri): foto lepas bertepi tulang tipis + segel perak */
${a} [data-badan-foto="lepas"]{border-radius:0;box-shadow:0 0 0 5px ${r.tulang},0 16px 22px -16px rgba(30,40,50,.5)}
/* lipat (penutup): foto di kartu terlipat, garis lipat melintang di tengah fotonya */
${a} [data-badan-foto="lipat"]{position:relative;border-radius:0;box-shadow:0 0 0 12px ${r.tulang},0 0 0 13px ${r.perak},0 22px 30px -20px rgba(30,40,50,.5)}
${a} [data-badan-foto="lipat"]::after{content:"";position:absolute;left:-12px;right:-12px;top:50%;height:18px;margin-top:-9px;z-index:2;pointer-events:none;background:linear-gradient(180deg,rgba(120,135,150,0),rgba(120,135,150,.22) 48%,rgba(255,255,255,.55) 52%,rgba(255,255,255,0))}`}function be(a){return Z(a,"lt-berat","lt-ringan",pe)}const ke="elegan-pita-satin",kt="pita",mt=a=>`tema/aset/${kt}/unik/${a}.svg`,da=mt,me=a=>`url("/Program%20Files/Git/${da(a)}")`,p={krem:"#F7F1E6",krem2:"#F1E7D7",muda:"#F7EEDD",sampanye:"#E9D9BE",tua:"#B89C78",tepi:"#A8896A",susu:"#8A6A4E",susuMuda:"#A07E5E",tinta:"#4E3828",tinta2:"#6B5240"},$t=`linear-gradient(180deg,${p.tua} 0,${p.sampanye} 7%,${p.muda} 20%,#F2E5CF 50%,${p.muda} 80%,${p.sampanye} 93%,${p.tepi} 100%)`,$e={kiri:-100,lebar:560,tinggi:100,sudut:-11,bawah:250,mBawah:184},ia={kiri:4,bawah:150,mBawah:84,lebar:60},qa={atas:40,m:22},Ja={bawah:34,m:18},ce={tarik:{tunda:.1,lama:1.3,lengkung:"cubic-bezier(.55,0,.3,1)"},naik:{tunda:1,lama:1.6,lengkung:"cubic-bezier(.65,0,.35,1)"}},he=2800,fa={x:620,y:-121},xa=720,fe=[{g:da("ekor"),x:0,y:0,w:ia.lebar,o:"50% 0%",masuk:"mendarat",a:.8,l:6.8}];function xe(a){const t=a.foto("pasangan","ps-f");return[o("div",{class:"ps-foto"},t??o("i",{class:"ps-f ps-f--polos","aria-hidden":"true"})),o("i",{class:"ps-kabut","aria-hidden":"true"}),o("div",{class:"sd-cv-t ps-atas"},a.label,a.tgl),o("div",{class:"ps-ekor","aria-hidden":"true"},b("ps-ekor-g",fe)),o("div",{class:"ps-pita"},o("div",{class:"sd-cv-t ps-teks"},a.nama(!1,22))),o("div",{class:"sd-cv-t ps-kaki"},a.kepada,a.tombol)]}const ye=[{g:da("sudut"),x:0,kanan:-58,y:0,bawah:34,w:200,r:-40,o:"50% 50%",masuk:"sibak-ka",a:0,k:"ps-h-sudut"},{g:da("mawar-b"),x:-24,y:-60,w:46,r:-18,o:"50% 100%",masuk:"tumbuh",a:1.2,l:7.6}];function we(a,t,n){if(a!=="sampul")return;t.classList.add("ps-hero","gu-lewati");const e=t.querySelector(":scope > .sd-hero-foto");e&&!e.querySelector(".tu-foto-kosong")?e.append(b("ps-h-hias",ye)):e||t.classList.add("ps-hero--polos"),t.querySelector(":scope > .sd-hero-tgl")?.after(o("div",{class:"ps-h-simpul","aria-hidden":"true"},b("ps-h-simpul-g",[{g:da("simpul"),x:0,y:0,w:88,o:"50% 30%",masuk:"mendarat",a:.6,l:7}])))}const ya=X;function ve(a){const t=`${a}.sd-m1`,n=ce,e=`${n.tarik.lama}s ${n.tarik.lengkung} ${n.tarik.tunda}s both`,i=`${n.naik.lama}s ${n.naik.lengkung} ${n.naik.tunda}s both`,u=$e;return`
${V(a,kt)}
${a}{background:${p.krem}}
${a} .sd-lk,${a} .sd-ptk{display:none}
${a} .sd-btn{background:${p.tinta};color:${p.muda};border:1px solid ${p.tinta};border-radius:0;font-weight:500;letter-spacing:.24em}
${a} .sd-btn--tipis{background:none;color:${p.tinta};border-color:${p.susu}}
/* ---------- sampul: foto penuh disilang pita satin bernama */
${a} .fu-cv{background:transparent!important}
${a} .ps-foto{position:absolute;inset:0;z-index:1;overflow:hidden;background:${p.krem2}}
${a} .ps-foto>.ps-f{position:absolute;inset:0;width:100%;height:100%;margin:0;border:0;border-radius:0}
${a} .ps-foto>.ps-f>img,${a} .ps-foto>.ps-f>svg{width:100%;height:100%;object-fit:cover;object-position:50% 22%}
${a} .ps-f--polos{display:block;background:linear-gradient(180deg,${p.krem2},${p.sampanye})}
/* kabut krem: bidang tenang di atas (label) dan di kaki (kepada + tombol); wajah di tengah bersih */
${a} .ps-kabut{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(180deg,rgba(250,244,234,.88) 0,rgba(250,244,234,0) 22%,rgba(250,244,234,0) 54%,rgba(244,236,222,.93) 78%,#F3EBDD 100%)}
${a} .ps-atas{position:absolute;z-index:3;left:0;right:0;top:max(${qa.atas-18}px,calc(${ya} + ${qa.m-18}px));width:auto;margin:0;padding:18px 24px 30px;background:linear-gradient(180deg,rgba(250,244,234,.95) 0,rgba(250,244,234,.92) 62%,rgba(250,244,234,0) 100%);display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.tinta2}}
${a} .ps-atas .sd-lb{color:${p.tinta2};letter-spacing:.32em}
${a} .ps-atas .sd-cv-tgl{margin-top:6px;color:${p.tinta};font-weight:500;letter-spacing:.06em}
${a} .ps-pita{position:absolute;z-index:4;left:${u.kiri}px;width:${u.lebar}px;height:${u.tinggi}px;bottom:max(${u.bawah}px,calc(${ya} + ${u.mBawah}px));transform:rotate(${u.sudut}deg);transform-origin:50% 50%;
 background:${$t};box-shadow:0 14px 22px -12px rgba(70,50,30,.55);display:flex;align-items:center;justify-content:center}
${a} .ps-pita::before{content:"";position:absolute;left:0;right:0;top:3px;bottom:3px;border-top:1px dashed rgba(140,110,80,.45);border-bottom:1px dashed rgba(140,110,80,.45);pointer-events:none}
${a} .ps-teks{position:relative;width:290px;margin:0;display:flex;justify-content:center;text-align:center}
${a} .ps-teks .sd-nm{margin:0;color:${p.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:500;white-space:nowrap;line-height:1}
${a} .ps-teks .sd-nm .sd-dan{font-size:1em;font-weight:300;color:${p.susu};margin:0 .15em}
${a} .ps-ekor{position:absolute;z-index:3;left:${ia.kiri}px;width:${ia.lebar}px;bottom:max(${ia.bawah}px,calc(${ya} + ${ia.mBawah}px));height:150px;overflow:visible;transform:rotate(12deg);transform-origin:50% 0}
${a} .ps-kaki{position:absolute;z-index:5;left:24px;right:24px;bottom:max(${Ja.bawah}px,calc(${ya} + ${Ja.m}px));width:auto;margin:0;display:flex;flex-direction:column;align-items:center;text-align:center;color:${p.tinta}}
${a} .ps-kaki .sd-cv-kpd{color:${p.tinta2}}
${a} .ps-kaki .sd-tamu{color:${p.tinta}}
${a} .ps-kaki .sd-btn{width:auto;min-width:0;margin:14px 0 0}
/* ---------- BUKAAN: pita tegang lalu ditarik lepas ke kanan-atas (searah seratnya); foto + tulisan naik (keyframe hanya 'to') */
@keyframes ps-tarik{22%{transform:translate3d(-16px,4px,0) rotate(${u.sudut}deg)}to{transform:translate3d(${fa.x}px,${fa.y}px,0) rotate(${u.sudut}deg)}}
@keyframes ps-seret{28%{transform:translate3d(10px,-6px,0) rotate(8deg)}to{transform:translate3d(${fa.x}px,${fa.y-120}px,0) rotate(-50deg)}}
@keyframes ps-naik{to{transform:translate3d(0,-${xa}px,0)}}
@keyframes ps-naik-jauh{to{transform:translate3d(0,-${xa+40}px,0)}}
${t} .ps-pita{animation:ps-tarik ${e}}
${t} .ps-ekor{animation:ps-seret ${e}}
${t} .ps-foto,${t} .ps-kabut{animation:ps-naik ${i}}
${t} .ps-atas,${t} .ps-kaki{animation:ps-naik-jauh ${i}}
${t} .ps-teks,${t} .ps-kaki{pointer-events:none}
/* tabir rangka dikosongkan: halaman pertama datang dengan GERAK, tidak tembus-pudar */
${t} .tu-tabir{background:transparent!important}
@keyframes ps-datang{from{transform:translate3d(0,${xa}px,0)}}
@keyframes ps-datang-jauh{from{transform:translate3d(0,${xa+60}px,0)}}
${t} .ps-hero>.sd-hero-foto,${t} .ps-hero>.sd-lb{animation:ps-datang ${i}}
${t} .ps-hero>.sd-lebar,${t} .ps-hero>.sd-hero-tgl,${t} .ps-hero>.ps-h-simpul{animation:ps-datang-jauh ${i}}
/* ---------- halaman pertama: foto lain berbungkus pita di sudut. Reveal mesin dimatikan: gerak datangnya milik bukaan. */
${a}.sd-js .ps-hero>.sd-rv{opacity:1;transform:none;transition:none}
${a} .ps-hero{position:relative;overflow:hidden;overflow:clip;justify-content:center;padding-top:56px;padding-bottom:60px;color:${p.tinta};background:radial-gradient(110% 70% at 50% 35%,#FBF6EE 0,${p.krem2} 100%)}
${a} .ps-hero>.sd-lb{order:-1;margin:0 0 24px;color:${p.susu};letter-spacing:.3em}
${a} .ps-hero>.sd-hero-foto{position:relative;z-index:1;width:262px;height:326px;margin:0 auto;padding:0;border:0;border-radius:0;background:${p.krem2};box-shadow:0 22px 30px -20px rgba(70,50,30,.55);overflow:visible}
${a} .ps-hero>.sd-hero-foto>.sd-fr{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0;border:0;overflow:hidden}
${a} .ps-hero>.sd-hero-foto>.sd-fr>img,${a} .ps-hero>.sd-hero-foto>.sd-fr>svg{object-position:50% 30%}
${a} .ps-h-hias{overflow:visible;z-index:2}
${a} .ps-hero>.sd-lebar{position:relative;z-index:3;align-self:stretch;margin:28px 22px 0;padding:0;background:none}
${a} .ps-hero .sd-nm{color:${p.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:400}
${a} .ps-hero .sd-nm--susun{display:flex;flex-flow:row wrap;justify-content:center;align-items:baseline;column-gap:10px;row-gap:0;font-size:42px;line-height:1.1}
${a} .ps-hero .sd-nm--susun>*{margin:0}
${a} .ps-hero .sd-nm .sd-dan{font-weight:300;color:${p.susuMuda}}
${a} .ps-hero>.sd-hero-tgl{margin-top:16px;color:${p.tinta2};border:0;letter-spacing:.26em}
${a} .ps-h-simpul{position:relative;align-self:center;width:88px;height:64px;margin-top:18px;overflow:visible}
${a} .ps-hero--polos>.sd-lebar{margin-top:0}
@media (prefers-reduced-motion:reduce){${a} .ps-pita,${a} .ps-ekor,${a} .ps-foto,${a} .ps-kabut,${a} .ps-atas,${a} .ps-kaki,${a} .ps-hero>*{animation:none!important}}`}function Ae(a){return`${Q(a)}${J(a)}${ve(a)}`}const je={susun:"pita-diagonal",sampul:xe,bagian:we,css:Ae,sesudah:(a,t)=>{!t.gerak||q()==="hemat"||W(a,t)},durasiBuka:he,porsiSambung:.36,fotoHalaman(a){const t=a.data.bagian.galeri.isi.foto;return Y(a,[a.data.bagian.sampul.isi.foto,t[0],t[1]])}},O=mt,wa={atas:96,bawah:44},Ee="lintang",K=(a,t,n,e,i={})=>({g:O(a),x:-Math.round(n*.3),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ki",a:1.2,l:7.4,...i}),P=(a,t,n,e,i={})=>({g:O(a),x:0,kanan:-Math.round(n*.3),y:t,w:n,r:e,o:"50% 100%",masuk:"sibak-ka",a:1.2,l:7.8,...i}),Xa={g:O("lintang"),x:0,y:10,w:360,wp:100,masuk:"sibak-ki",a:0,k:"ps-berat"},ze={g:O("simpul"),x:0,kanan:6,y:0,bawah:-40,w:74,o:"50% 30%",masuk:"mendarat",a:.6,l:7,k:"ps-simpul-bawah"},v=(a,t,n={})=>({rata:a,lapis:[{d:"tengah",isi:t}],...n}),Ge={id:"elegan-pita-satin",bagian:{ayat:v("tengah",[K("mawar-a",60,64,30)]),mempelai:v("tengah",[P("mawar-b",120,54,-28)],{foto:"sudut",hiasFoto:[{g:O("sudut"),x:0,kanan:-46,y:0,bawah:22,w:150,r:-42,o:"50% 50%",masuk:"sibak-ka",a:0}]}),acara:{rata:"tengah",lapis:[{d:"jauh",isi:[Xa]},{d:"tengah",isi:[P("mawar-c",170,52,-30)]}]},hitungMundur:v("tengah",[K("mawar-c",40,52,36)]),cerita:v("kiri",[P("mawar-a",90,62,-34)]),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:[Xa]},{d:"tengah",isi:[K("mawar-b",150,52,30)]}],hiasFoto:[{g:O("simpul"),x:0,kanan:-12,y:-18,w:52,r:12,o:"50% 30%",masuk:"mendarat",a:.6,l:7}]},rsvp:v("tengah",[P("mawar-c",60,52,-36)]),amplop:v("tengah",[K("mawar-a",70,60,32)]),penutup:{rata:"tengah",foto:"ikat",lapis:[{d:"tengah",isi:[K("mawar-b",40,56,30),P("mawar-a",120,58,-32)]}],hiasFoto:[ze]}},cadangan:[v("tengah",[P("mawar-c",50,50,-36)]),v("tengah",[K("mawar-b",60,52,30)])],fotoTambahan:{penyela:"latar",penutup:"ikat"},galeriLatar:{cara:"latar",minFoto:4},kelompokFoto:{sudut:"bingkai",latar:"latar",lepas:"ornamen",ikat:"bingkai","halaman-pertama":"bingkai"},css:Se};function Se(a){const t=`${a} .tu-isi>.bd-s`;return`
/* latar SATU dan menerus (butir 12.1): kertas krem sampanye */
${a} .sd-isi,${a} .tu-isi{background:${p.krem}}
${t}{background:transparent;padding-top:${wa.atas}px;padding-bottom:${wa.bawah}px;color:${p.tinta}}
${t} .sd-kp{position:relative}
/* ruang teks (uji pendopo-ruang): huruf badan >= 14 px, termasuk label kecil mesin */
${t} .sd-ig,${t} .sd-opt span,${t} .tu-ics,${t} .tu-video-luar{font-size:14px}
${t} .sd-hm-b span{font-size:14px;letter-spacing:.06em}
${t} .sd-nm .sd-dan,${t} .sd-org-n .sd-dan{font-size:max(14px,.6em)}
${t}[data-bagian=penutup] .sd-dan{font-size:max(16px,.7em)}
/* tanda kecil di atas judul (sama terus, boleh): simpul pita mini di antara dua garis */
${t} .sd-kp::before{content:"";display:block;width:132px;height:20px;margin:0 auto 18px;background:${me("tanda")} center/100% 100% no-repeat}
${a} .bd-rata-kiri .sd-kp::before{margin-left:0}
${t} .sd-lb{color:${p.susu};letter-spacing:.28em}
${t} .sd-h2{color:${p.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:400}
${t} .sd-pb{display:none}
${t} .sd-bd,${t} .sd-it{color:${p.tinta2}}
/* pemisah berat: pita melintang di kepala bagian; ruang atas ditambah supaya pita tidak menimpa judul */
${t}:has(.ps-berat){padding-top:${wa.atas+70}px}
${a} .ps-berat{opacity:1}
${t}.ps-ringan{padding-top:${wa.atas}px}
${t}.ps-ringan .ps-berat{display:none}
/* UI: kartu krem bergaris jahit seperti tepi pita */
${a} .sd-ac,${a} .sd-acw>*,${a} .sd-form,${a} .sd-rek,${a} .sd-kado{background:#FBF7F0;border:1px solid rgba(168,137,106,.4);outline:1px dashed rgba(138,106,78,.4);outline-offset:-6px;box-shadow:0 14px 24px -18px rgba(70,50,30,.45);border-radius:2px;color:${p.tinta}}
${a} .sd-hm-b>div{background:#FBF7F0;border:1px solid rgba(168,137,106,.45);box-shadow:0 14px 24px -18px rgba(70,50,30,.45);border-radius:2px;color:${p.tinta}}
${a} .sd-hm-b b{color:${p.tinta};font-family:"Cormorant Garamond",Georgia,serif;font-weight:500}
${a} .sd-hm-b span{color:${p.susu}}
${a} .sd-in,${a} .sd-opt,${a} textarea{background:#FDFAF5;border-color:rgba(138,106,78,.45);color:${p.tinta}}
${a} .sd-bbk-no{color:${p.susu}}
${a} .sd-crt{border-color:rgba(138,106,78,.35)}
${a} .sd-amp{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:40px;line-height:1;color:${p.susuMuda}}
/* foto: sudut (mempelai) = sudut kanan bawah foto dibungkus potongan pita */
${a} [data-badan-foto="sudut"]{border:0;background:none;box-shadow:none}
${a} [data-badan-foto="sudut"]>.sd-frw{border-radius:0;box-shadow:0 18px 26px -18px rgba(70,50,30,.5)}
/* latar (penyela): foto selebar layar, tepinya melebur ke kertas (bukan potongan lurus) */
${a} [data-badan-foto="latar"]{border-radius:0;box-shadow:none;-webkit-mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%);mask:linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%)}
/* lepas (galeri): foto lepas bertepi krem tipis + simpul pita */
${a} [data-badan-foto="lepas"]{border-radius:0;box-shadow:0 0 0 5px #FBF7F0,0 16px 22px -16px rgba(70,50,30,.5)}
/* ikat (penutup): pita satin tegak mengikat foto dekat tepi kanan, simpul di kakinya */
${a} [data-badan-foto="ikat"]{position:relative;overflow:visible;border-radius:0;box-shadow:0 0 0 10px #FBF7F0,0 22px 30px -20px rgba(70,50,30,.55)}
${a} [data-badan-foto="ikat"]::after{content:"";position:absolute;right:28px;width:30px;top:-10px;bottom:-10px;z-index:2;pointer-events:none;background:${$t.replace("180deg","90deg")};box-shadow:0 0 6px rgba(70,50,30,.25)}
${a} .ps-simpul-bawah{z-index:3}`}function Ie(a){return Z(a,"ps-berat","ps-ringan",Ee)}Object.assign(Za,Xn);const Ne={id:Wn,nama:"Lipat Tiga",rak:"elegan",keluarga:"elegan",deskripsi:"Kartu lipat tiga yang setengah terbuka di atas meja; dua lipatannya membuka satu-satu, foto kalian ada di panel tengah.",palet:{kertas:"#F6F3EC",kertas2:"#E6E2DA",tinta:"#24313D",aksen:"#5F7484",aksen2:"#B9BEC4"},huruf:"cormorant-miring",sampul:"foto-penuh",bingkai:"persegi",ornamen:"tanpa",pembuka:"buku",pembatas:"garis",latar:"polos",tombol:"garis",adegan:"studio",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"kotak",cerita:"linimasa",galeri:"kisi",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:50,kurasi:"tayang"},Wa=H(le,ge),_e={...Wa,sesudah:(a,t)=>{Wa.sesudah?.(a,t),be(a)}},Fe=C(Ne,_e),Le={id:ke,nama:"Pita Satin",rak:"elegan",keluarga:"elegan",deskripsi:"Foto kalian disilang sehelai pita satin sampanye bertulis nama; pitanya ditarik lepas seperti membuka kado.",palet:{kertas:"#F7F1E6",kertas2:"#F1E7D7",tinta:"#4E3828",aksen:"#8A6A4E",aksen2:"#E9D9BE"},huruf:"cormorant-miring",sampul:"foto-penuh",bingkai:"persegi",ornamen:"tanpa",pembuka:"geser",pembatas:"garis",latar:"polos",tombol:"kotak",adegan:"taman",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"kotak",cerita:"linimasa",galeri:"polaroid",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:50,kurasi:"tayang"},Qa=H(je,Ge),Te={...Qa,sesudah:(a,t)=>{Qa.sesudah?.(a,t),Ie(a)}},Be=C(Le,Te),Ke=[Fe,Be],Pe={id:wt,nama:"Kalkir",rak:"elegan",keluarga:"elegan",deskripsi:"Foto kalian di balik selembar kertas kalkir bertulis nama; lembarnya terangkat, fotonya jadi jernih.",palet:{kertas:"#F3EFE7",kertas2:"#E9E3D7",tinta:"#2A2622",aksen:"#7E6C4E",aksen2:"#C8AE74"},huruf:"cormorant-miring",sampul:"foto-penuh",bingkai:"persegi",ornamen:"tanpa",pembatas:"garis",latar:"polos",tombol:"garis",adegan:"studio",pembuka:"angkat",reveal:"naik",tata:{ayat:"tengah",mempelai:"tumpuk",acara:"kartu",hitung:"kotak",cerita:"linimasa",galeri:"mozaik",rsvp:"kartu",amplop:"kartu",penutup:"tengah"},partikel:null,bobot:50,kurasi:"tayang"},Va=H(Ft,Tt),De={...Va,sesudah:(a,t)=>{Va.sesudah?.(a,t),Kt(a)}},Re=C(Pe,De),Ue={id:Pt,nama:"Huruf Jendela",rak:"elegan",keluarga:"elegan",deskripsi:"Inisial kalian setinggi halaman jadi jendela foto; hitam, putih, dan satu aksen terakota ala sampul majalah.",palet:{kertas:"#F3EFE8",kertas2:"#E8E2D8",tinta:"#17140F",aksen:"#B5532E",aksen2:"#8E3C1F"},huruf:"playfair-miring",sampul:"foto-penuh",bingkai:"persegi",ornamen:"tanpa",pembatas:"garis",latar:"polos",tombol:"kotak",adegan:"studio",pembuka:"geser",reveal:"naik",tata:{ayat:"kutip",mempelai:"tumpuk",acara:"garis",hitung:"sebaris",cerita:"angka",galeri:"tangga",rsvp:"garis",amplop:"garis",penutup:"tengah"},partikel:null,bobot:50,kurasi:"tayang"},Ea=H(qt,Wt),Me={...Ea,bagian:(a,t,n)=>{Ea.bagian?.(a,t,n),Qt(a,t)},sesudah:(a,t)=>{Ea.sesudah?.(a,t),Zt(a)}},Oe=C(Ue,Me),ct=[Re,Oe];ct.push(...Jn);ct.push(...Ke);export{Me as KHAS_INISIAL_PENUH,De as KHAS_KALKIR_PENUH,ct as MODUL_ELEGAN,Oe as MODUL_INISIAL,Re as MODUL_KALKIR,Ue as RESEP_INISIAL,Pe as RESEP_KALKIR};
