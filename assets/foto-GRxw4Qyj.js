import{k as fa,g as ya,a as ke}from"./mesin-P0DEufjW.js";import{e as i,aS as R0,aT as U0}from"./index-OlkI3yIe.js";import{a as wa,P as va,w as Z0,v as O0,K as V0,o as Q0,e as Y0,p as X0}from"./warna-B27sBZ23.js";import{H as d}from"./umum-BGIIRynJ.js";import{d as pa,i as za,b as La,c as Aa,a as Fa,k as he}from"./bersama-wv45Cjkb.js";import{u as W0}from"./umum-CFk38gl2.js";import{p as J0,P as q0,S as lr}from"./panggung-BBtcy6f4.js";import{t as Ya}from"./ritme-CFNcITNC.js";import{u as Q,p as Oe,h as Ao,a as Ve,l as ka,c as Qe,d as en,g as ji,s as Ip,i as Ma,t as Sp,j as Oa,b as kt,k as Da,f as dt,m as _a,n as jo,o as nn,q as Mo,r as zo,v as ad,w as Rp,A as td,x as Fo,y as ed,z as id,B as k,e as At,C as Up,D as ge}from"./berlapis-CDzlNbLg.js";import{a as Ot,c as Lt}from"./panggung-gulir-sh7epuNo.js";import{d as nd}from"./gerbang-DdhSzE-o.js";import{c as Zp,p as rd}from"./latar-pijak-BtUQpaww.js";import"./kamera-satu-CS1ZLLOW.js";import"./galeri-ragam-BAEXwA0b.js";import"./pustaka-teks-CkTAgfbt.js";import"./gerak-depan-CfotMAwH.js";import"./benda-B5VwcSY2.js";import"./bersama-CxwtnWtH.js";import"./hidup-lQ5FarBG.js";import"./heavy-C6_ytmkL.js";const Jo="elegan-galeri",od="#eleganGaleri",Ye=va,O={dinding:"#F6F5F1",putih:"#FFFFFF",batu:"#DAD6CE",abu:"#8A857C",tinta:"#161616",redup:"#5E5A53"},sd={id:Jo,nama:"Galeri Putih",keluarga:"elegan",deskripsi:"Lima foto kalian dipajang seperti dinding galeri putih: satu besar, empat kecil, tanggal jadi ubin hitam. Diketuk, tiap foto meluncur ke tepinya.",palet:{kertas:O.dinding,kertas2:O.putih,tinta:O.tinta,aksen:O.tinta,aksen2:O.redup,lain:{batu:O.batu}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"petak-pencar",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Dinding galeri"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Jo}.jpg`},Op={no:{id:"No. 01",en:"No. 01"}},pd=["sampul","wanita","galeri","galeri","pria"],ld=["a","b","c","d","e"];function dd(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"eg-tamu"})??(p?i("p",{class:"eg-tamu"},p):null),{sel:u,satu:h}=pa(a,pd,void 0,!0),g=ld.filter((c,y)=>!h||y<u.length).map((c,y)=>i("div",{class:`eg-petak eg-${c}`},u[y]?La(a,u[y],"eg-foto"):i("div",{class:"eg-foto eg-kosong"})));return i("div",{class:`eg-sampul${h?" fs-satu":""}`},i("p",{class:"eg-kepala"},i("span",{},e.judul),i("span",{},t.l(Op.no))),i("div",{class:"eg-kisi"},...g,i("div",{class:"eg-petak eg-t"},o?i("p",{class:"eg-tgl"},i("b",{},o.tgl),i("span",{},`${o.bulan.slice(0,3)} ${o.tahun}`)):i("p",{class:"eg-tgl"},i("b",{},"&"))),i("div",{class:"eg-petak eg-n"},a.paskan(i("p",{class:"eg-nama"},n),22),a.paskan(i("p",{class:"eg-nama eg-nama2"},`& ${r}`),22))),i("div",{class:"eg-kepada"},i("p",{class:"eg-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"eg-buka"},e.teksTombol)))}function ud(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto eg-gantung ${e}`},a):i("div",{class:`kh-foto eg-pigura-kecil ${e}`},a)}function kd(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,[],void 0,!0),s=o?za(a,o,"eg-hero-foto",!0):null;return i("section",{class:"kh-hero eg-hero"},i("div",{class:"eg-sorot","aria-hidden":"true"}),i("figure",{class:"eg-pigura"},i("div",{class:"eg-mat"},s??i("div",{class:"eg-hero-foto eg-kosong"}))),i("div",{class:"eg-label"},i("p",{class:"eg-label-no"},t.l(Op.no)),a.paskan(i("p",{class:"eg-label-nama",...a.ketuk("nama")},`${e} & ${n}`),20),i("p",{class:"eg-label-tgl",...a.ketuk("tanggal")},r?r.panjang:a.acaraUtama?.tanggal??""),i("p",{class:"eg-label-ket"},a.data.bagian.sampul.isi.judul)))}function hd(){const a=od,t={a:"translate3d(-270px,-140px,0)",b:"translate3d(210px,-280px,0)",t:"translate3d(220px,0,0)",n:"translate3d(-300px,0,0)",c:"translate3d(230px,40px,0)",d:"translate3d(-210px,300px,0)",e:"translate3d(140px,380px,0)"},e={a:.16,b:.04,t:.1,n:.22,c:.13,d:.28,e:.2},n=Object.entries(t).map(([r,o])=>`@keyframes eg-pergi-${r}{to{transform:${o}}}
${a}.kh-membuka .eg-${r}{animation:eg-pergi-${r} 1.05s cubic-bezier(.55,.02,.78,.32) ${.08+e[r]}s both}`).join(`
`);return Aa(a)+Fa(a)+`
${a} .eg-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${O.dinding};font-family:${d.jost};color:${O.tinta}}
${a} .eg-kepala{position:absolute;left:26px;right:26px;top:max(18px,calc(${Ye} + 14px));display:flex;justify-content:space-between;align-items:baseline;font-size:10.5px;font-weight:500;letter-spacing:.28em;text-transform:uppercase;color:${O.redup}}
/* kisi editorial: baris memendek di layar pendek (P = kanvas terbuang per sisi), kepala + kaki ikut tepi layar */
${a} .eg-kisi{position:absolute;left:24px;right:24px;top:calc(${Ye} + 44px);bottom:calc(${Ye} + 160px);display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1.12fr 1fr 1.04fr .94fr;grid-template-areas:"a a b" "a a t" "n n c" "d e e";gap:7px}
${a} .eg-petak{position:relative;overflow:hidden;min-height:0;background:${O.batu};box-shadow:0 1px 0 rgba(0,0,0,.04),0 12px 18px -14px rgba(0,0,0,.45)}
${a} .eg-a{grid-area:a}
${a} .eg-b{grid-area:b}
${a} .eg-c{grid-area:c}
${a} .eg-d{grid-area:d}
${a} .eg-e{grid-area:e}
/* pembeli berfoto 1-2 (divisi 120): satu petak besar, baris bawah = nama + ubin tanggal */
${a} .fs-satu .eg-kisi{grid-template-rows:1fr 1fr 1fr .94fr;grid-template-areas:"a a a" "a a a" "a a a" "n n t"}
${a} .eg-t{grid-area:t;display:flex;align-items:center;justify-content:center;background:${O.tinta};color:${O.putih}}
${a} .eg-n{grid-area:n;display:flex;flex-direction:column;justify-content:center;padding:0 16px;background:${O.putih};box-shadow:inset 0 0 0 1px ${O.batu}}
${a} .eg-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .eg-kosong{background:linear-gradient(160deg,${O.batu},#C9C4BA)}
${a} .eg-tgl{text-align:center;line-height:1}
${a} .eg-tgl b{display:block;font-family:${d.cormorant};font-size:44px;font-weight:500}
${a} .eg-tgl span{display:block;margin-top:6px;font-size:10.5px;font-weight:500;letter-spacing:.24em;text-transform:uppercase}
/* nama mengecil di layar pendek (petak nama ikut memendek): 36 px di 720, ±23 px di P 96 */
${a} .eg-nama{font-family:${d.cormorant};font-size:calc(36px - ${Ye} * .14);font-style:italic;font-weight:500;line-height:1.02;white-space:nowrap}
${a} .eg-nama2{padding-left:22px}
${a} .eg-kepada{position:absolute;left:26px;right:26px;bottom:max(84px,calc(${Ye} + 76px));padding-left:12px;border-left:2px solid ${O.tinta}}
${a} .eg-kecil{font-size:10.5px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:${O.redup}}
${a} .eg-tamu{margin-top:3px;font-family:${d.cormorant};font-size:20px;font-weight:600;line-height:1.2}
${a} .eg-buka{position:absolute;left:26px;right:26px;bottom:max(22px,calc(${Ye} + 16px));min-height:48px;border:0;background:${O.tinta};color:${O.putih};font-family:${d.jost};font-size:12px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;cursor:pointer}
/* BUKAAN pencar: tiap petak ke tepi terdekat (hanya transform), kepala naik, kaki turun */
${n}
@keyframes eg-naik{to{transform:translate3d(0,-260%,0)}}
@keyframes eg-turun{to{transform:translate3d(0,320%,0)}}
${a}.kh-membuka .eg-kepala{animation:eg-naik .9s cubic-bezier(.55,.02,.78,.32) .05s both}
${a}.kh-membuka .eg-kepada{animation:eg-turun 1s cubic-bezier(.55,.02,.78,.32) .12s both}
${a}.kh-membuka .eg-buka{animation:eg-turun 1s cubic-bezier(.55,.02,.78,.32) .02s both}
${a}.kh-membuka .eg-sampul{background:transparent}
/* HALAMAN PERTAMA: dinding yang sama, satu foto berpigura + label karya */
${a} .eg-hero{background:${O.dinding};color:${O.tinta}}
${a} .eg-sorot{position:absolute;left:50%;top:-8%;width:520px;height:72%;margin-left:-260px;background:radial-gradient(50% 50% at 50% 40%,rgba(255,252,240,.95),rgba(255,252,240,0) 70%)}
${a} .eg-pigura{position:absolute;left:50%;top:max(48px,calc(50% - 226px));width:min(250px,64%);margin:0;transform:translateX(-50%);padding:5px;background:${O.tinta};box-shadow:0 26px 36px -26px rgba(0,0,0,.6)}
${a} .eg-mat{position:relative;padding:20px;background:${O.putih}}
${a} .eg-hero-foto{position:relative;display:block;width:100%;aspect-ratio:3/4;height:auto;object-fit:cover;overflow:hidden}
${a} .eg-label{position:absolute;right:max(20px,calc(50% - 160px));top:calc(max(48px,calc(50% - 226px)) + 282px);width:196px;padding:14px 16px 13px;background:${O.putih};text-align:left;box-shadow:0 1px 0 ${O.batu},0 14px 22px -18px rgba(0,0,0,.5)}
${a} .eg-label-no{font-family:${d.jost};font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${O.abu}}
${a} .eg-label-nama{margin-top:6px;font-family:${d.cormorant};font-size:28px;font-style:italic;font-weight:500;line-height:1.05;white-space:nowrap}
${a} .eg-label-tgl{margin-top:6px;font-family:${d.jost};font-size:14px;line-height:1.35}
${a} .eg-label-ket{margin-top:8px;padding-top:8px;border-top:1px solid ${O.batu};font-family:${d.jost};font-size:10.5px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:${O.redup}}
@keyframes eg-gantung{from{transform:translate3d(-50%,70px,0);opacity:0}30%{opacity:1}to{transform:translate3d(-50%,0,0);opacity:1}}
@keyframes eg-label-masuk{from{transform:translate3d(60%,0,0);opacity:0}30%{opacity:1}to{transform:none;opacity:1}}
${a}.kh-membuka .eg-pigura{animation:eg-gantung 1.15s cubic-bezier(.22,.61,.36,1) 1.05s both}
${a}.kh-membuka .eg-label{animation:eg-label-masuk 1.05s cubic-bezier(.22,.61,.36,1) 1.3s both}
${a}.kh-membuka .eg-sorot{animation:eg-sorot 1.4s cubic-bezier(.22,.61,.36,1) .7s both}
@keyframes eg-sorot{from{transform:translate3d(0,-40%,0)}to{transform:none}}
/* BADAN: ruang pamer bernomor, latar dinding menerus, jeda tenang, tanda kecil persegi hitam */
${a} .kh-isi{background:${O.dinding};counter-reset:eg}
${a} .kh-sek{text-align:left;padding:76px 28px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kepala{counter-increment:eg;position:relative;padding-left:0}
${a} .kh-kepala::before{content:counter(eg,decimal-leading-zero);display:block;margin-bottom:10px;font-family:${d.cormorant};font-size:15px;font-style:italic;color:${O.abu}}
${a} .kh-kecil{color:${O.redup};font-weight:500}
${a} .kh-kecil::before{content:'';display:inline-block;width:7px;height:7px;margin-right:10px;vertical-align:1px;background:${O.tinta}}
${a} .kh-hero .kh-kecil::before{content:none}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;line-height:1.08;color:${O.tinta}}
${a} .kh-ayat blockquote{margin-top:22px;font-family:${d.cormorant};font-size:23px;line-height:1.5;font-style:italic}
${a} .kh-ayat>.kh-sek-isi>.kh-kecil:first-child::before{content:'';display:inline-block}
${a} .kh-p{font-size:17px}
${a} .kh-pigura-kecil,${a} .eg-pigura-kecil{width:min(230px,70%);aspect-ratio:3/4;height:auto!important;padding:14px;background:${O.putih};box-shadow:0 0 0 4px ${O.tinta},0 22px 30px -24px rgba(0,0,0,.6);overflow:visible}
${a} .eg-pigura-kecil>.kh-foto-isi,${a} .eg-pigura-kecil>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-orang{margin-top:40px}
${a} .kh-orang .kh-bfoto{margin:0 0 22px}
${a} .kh-orang:nth-of-type(2n) .kh-bfoto{margin-left:auto}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:34px;font-style:italic;color:${O.abu}}
${a} .kh-ortu b{color:${O.redup}}
${a} .kh-ig{font-size:14px}
${a} .kh-acara-kartu{margin-top:22px;padding:22px 20px;border:0;background:${O.putih};box-shadow:0 1px 0 ${O.batu},0 16px 24px -22px rgba(0,0,0,.55)}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic}
${a} .kh-acara-tgl{font-size:11px;color:${O.redup}}
${a} .kh-btn{border-radius:0;border-color:${O.tinta};color:${O.tinta};font-weight:500}
${a} .kh-btn-isi{background:${O.tinta};border-color:${O.tinta};color:${O.putih}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:${O.putih};box-shadow:0 1px 0 ${O.batu},0 12px 18px -16px rgba(0,0,0,.5)}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:32px}
${a} .kh-hitung span{font-size:10.5px;color:${O.redup}}
/* penyela = foto selebar layar sebagai LATAR (cara tampil kedua), tanpa bingkai */
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
/* galeri = gantungan salon: ukuran berselang, bingkai hitam tipis + mat */
${a} .kh-galeri{display:grid;grid-template-columns:1fr 1fr;gap:16px 14px;align-items:start}
${a} .kh-galeri>.kh-bfoto{width:100%;padding:8px;background:${O.putih};box-shadow:0 0 0 2px ${O.tinta},0 16px 22px -18px rgba(0,0,0,.6);aspect-ratio:3/4;height:auto!important;transform:none!important;border-radius:0!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-galeri>.kh-bfoto:nth-child(3n+1){grid-column:1 / -1;aspect-ratio:4/3}
${a} .kh-galeri>.kh-bfoto:nth-child(3n+3){margin-top:34px}
${a} .tu-fb.tu-fb-penutup{width:120px;height:150px;border-radius:0;box-shadow:0 0 0 8px ${O.putih},0 0 0 10px ${O.tinta},0 16px 26px -18px rgba(0,0,0,.6)}
${a} .kh-rek{border:0;background:${O.putih};box-shadow:0 1px 0 ${O.batu},0 16px 24px -22px rgba(0,0,0,.55)}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${O.tinta};border-radius:0;background:${O.putih}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${O.tinta}}
${a} .kh-uc{border-top:1px solid ${O.batu}}
${a} .kh-uc b{font-size:14px}
${a} .kh-uc span{font-size:14px}
${a} .kh-s-penutup{text-align:center}
${a} .kh-s-penutup .kh-kecil::before{content:none}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px}
/* tautan kecil bersama (kalender lain, YouTube) ikut batas huruf badan >= 14 px */
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px}
@media (prefers-reduced-motion:reduce){${a} .eg-petak,${a} .eg-pigura,${a} .eg-label{animation:none!important}}
`}const gd={tema:sd,idAkar:"eleganGaleri",aw:"eg",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:ud,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:hd,sampul:dd,hero:kd},qo="minimalis-cekrek",cd="#minimalisCekrek",Xe=va,aa={putih:"#F8F7F4",kertas:"#FFFFFF",hitam:"#151515",mesin:"#1D1D1D",merah:"#D7301F",abu:"#E7E4DE",redup:"#5F5B55"},Mi="'Bebas Neue','Jost',Arial,sans-serif",md="'Special Elite','Courier New',monospace",bd={id:qo,nama:"Cekrek",keluarga:"kekinian",deskripsi:"Dua strip photobooth bersilang berisi delapan jepretan kalian, stiker tanggal merah di tengahnya. Diketuk: hitung 3-2-1, kilat, strip baru keluar dari mesin.",palet:{kertas:aa.putih,kertas2:aa.kertas,tinta:aa.hitam,aksen:aa.merah,aksen2:aa.hitam,lain:{abu:aa.abu}},font:{script:d.serif,serif:d.serif,sans:d.jost,urlStylesheet:null},pembuka:"jepret-strip",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Strip photobooth"),kurasi:"tayang",pratinjau:`tema/pratinjau/${qo}.jpg`},Vp=["sampul","galeri","wanita","galeri","pria","galeri","sampul","wanita"],$d=`<svg viewBox="0 0 100 24" aria-hidden="true"><path d="M50 18c-6-4-9-7-9-10a4 4 0 0 1 9-1 4 4 0 0 1 9 1c0 3-3 6-9 10z" fill="${aa.merah}"/><circle cx="24" cy="12" r="1.6" fill="${aa.hitam}"/><circle cx="76" cy="12" r="1.6" fill="${aa.hitam}"/></svg>`;function as(a,t,e,n,r=4){return i("div",{class:`ck-strip ${n}`},...[0,1,2,3].slice(0,r).map(o=>i("div",{class:"ck-jepret"},e[o]?La(a,e[o],"ck-foto"):i("div",{class:"ck-foto ck-kosong"}))),i("div",{class:"ck-ujung"},t.svg($d)))}function Qp(a){return i("div",{class:"ck-mesin"},a?i("p",{class:"ck-judul"},a):null,i("i",{class:"ck-lampu"}),i("i",{class:"ck-celah"}))}function xd(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"ck-tamu"})??(p?i("p",{class:"ck-tamu"},p):null),{sel:u,satu:h}=pa(a,Vp,void 0,!0);return i("div",{class:`ck-sampul${h?" fs-satu":""}`},i("div",{class:"ck-dinding","aria-hidden":"true"}),i("div",{class:"ck-wadah"},i("div",{class:"ck-tumpuk"},as(a,t,u.slice(0,4),"ck-s1",h?u.length:4),h?null:as(a,t,u.slice(4,8),"ck-s2"),i("div",{class:"ck-stiker"},o?i("p",{class:"ck-tgl"},i("b",{},o.tgl),i("span",{},`${o.bulan.slice(0,3)} ${o.tahun}`)):i("p",{class:"ck-tgl"},i("b",{},"♥"))))),a.paskan(i("p",{class:"ck-nama"},`${n} & ${r}`),26),i("div",{class:"ck-kepada"},i("p",{class:"ck-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"ck-buka"},i("i",{class:"ck-rana","aria-hidden":"true"}),i("span",{},e.teksTombol))),Qp(e.judul),i("div",{class:"ck-hitung","aria-hidden":"true"},i("span",{class:"ck-h3"},"3"),i("span",{class:"ck-h2"},"2"),i("span",{class:"ck-h1"},"1")),i("div",{class:"ck-kilat","aria-hidden":"true"}))}function fd(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto ck-g ${e}`},a):i("div",{class:`kh-foto ck-cetak ${e}`},a)}function yd(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Vp,void 0,!0),s=p=>i("div",{class:"ck-hero-jepret"},o?za(a,o,"ck-foto",!0,p):i("div",{class:"ck-foto ck-kosong"}));return i("section",{class:"kh-hero ck-hero"},i("div",{class:"ck-hero-strip"},s(0),s(1),i("div",{class:"ck-hero-cetak"},a.paskan(i("p",{class:"ck-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"ck-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl}.${r.bln}.${r.tahun}`:a.acaraUtama?.tanggal??""))),Qp(null))}function wd(){const a=cd;return Aa(a)+Fa(a)+`
${a} .ck-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${aa.putih};font-family:${d.jost};color:${aa.hitam}}
${a} .ck-dinding{position:absolute;inset:0;background:${aa.putih}}
${a} .ck-mesin{position:absolute;left:0;right:0;top:0;height:calc(${Xe} + 66px);z-index:5;background:linear-gradient(${aa.mesin},#111 80%,#0B0B0B);box-shadow:0 6px 14px -8px rgba(0,0,0,.6)}
${a} .ck-judul{position:absolute;left:24px;right:60px;bottom:30px;font-size:10.5px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:#EDEBE6}
${a} .ck-lampu{position:absolute;right:26px;bottom:31px;width:10px;height:10px;border-radius:50%;background:${aa.merah};box-shadow:0 0 0 3px rgba(215,48,31,.25),0 0 12px rgba(215,48,31,.8)}
${a} .ck-celah{position:absolute;left:40px;right:40px;bottom:10px;height:8px;border-radius:4px;background:#000;box-shadow:inset 0 2px 3px rgba(0,0,0,.9),0 1px 0 rgba(255,255,255,.18)}
/* tumpukan strip: menyusut di layar pendek (P = kanvas terbuang per sisi; --tu-pangkas = padanan angkanya) */
${a} .ck-wadah{position:absolute;left:0;right:0;top:calc(${Xe} + 84px);bottom:calc(${Xe} + 240px)}
${a} .ck-tumpuk{position:absolute;left:0;top:0;width:360px;height:414px;transform-origin:50% 0;scale:calc(.955 - var(--tu-pangkas,0) / 207)}
${a} .ck-strip{position:absolute;top:0;width:128px;height:400px;padding:8px 8px 0;background:${aa.kertas};box-shadow:0 1px 1px rgba(0,0,0,.08),0 18px 26px -18px rgba(0,0,0,.55)}
${a} .ck-s1{left:62px;top:4px;transform:rotate(-7deg)}
${a} .ck-s2{left:170px;top:12px;transform:rotate(8deg)}
/* pembeli berfoto 1-2 (divisi 120): satu cetak jepretan besar di tengah, stiker tanggal di sudut kanan atasnya */
${a} .fs-satu .ck-s1{left:80px;top:10px;width:200px;height:auto;transform:rotate(-4deg)}
${a} .fs-satu .ck-jepret{height:250px}
${a} .fs-satu .ck-stiker{left:222px;top:-14px}
${a} .ck-jepret{position:relative;height:84px;margin-bottom:6px;overflow:hidden;background:${aa.abu}}
${a} .ck-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block;filter:none}
${a} .ck-kosong{background:repeating-linear-gradient(135deg,${aa.abu} 0 10px,#DCD8D0 10px 20px)}
${a} .ck-ujung{height:38px;display:flex;align-items:center;justify-content:center}
${a} .ck-ujung svg{width:84px;height:20px}
${a} .ck-stiker{position:absolute;left:137px;top:-8px;width:86px;height:86px;border-radius:50%;background:${aa.merah};color:#fff;display:flex;align-items:center;justify-content:center;transform:rotate(-10deg);box-shadow:0 2px 0 rgba(0,0,0,.08),0 10px 16px -10px rgba(0,0,0,.6)}
${a} .ck-tgl{text-align:center;line-height:1}
${a} .ck-tgl b{display:block;font-family:${Mi};font-size:38px;font-weight:400}
${a} .ck-tgl span{display:block;margin-top:2px;font-size:10.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase}
${a} .ck-nama{position:absolute;left:24px;right:24px;bottom:max(160px,calc(${Xe} + 150px));font-family:${d.serif};font-size:40px;font-style:italic;font-weight:500;line-height:1.1;text-align:center;white-space:nowrap}
${a} .ck-kepada{position:absolute;left:24px;right:24px;bottom:max(90px,calc(${Xe} + 80px));text-align:center}
${a} .ck-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${aa.redup}}
${a} .ck-tamu{margin-top:2px;font-family:${d.serif};font-size:19px;font-weight:500;line-height:1.25}
${a} .ck-buka{position:absolute;left:50%;bottom:max(24px,calc(${Xe} + 16px));transform:translateX(-50%);display:flex;align-items:center;gap:12px;min-height:48px;padding:0 28px 0 16px;border:0;border-radius:999px;background:${aa.hitam};color:#fff;font-family:${d.jost};font-size:12px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 18px -10px rgba(0,0,0,.7)}
${a} .ck-rana{width:18px;height:18px;border-radius:50%;background:${aa.merah};box-shadow:0 0 0 3px #fff}
${a} .ck-hitung{position:absolute;left:50%;top:50%;width:132px;height:132px;margin:-66px 0 0 -66px;z-index:8;border-radius:50%;background:rgba(21,21,21,.92);transform:scale(0);pointer-events:none}
${a} .ck-hitung span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:${Mi};font-size:86px;line-height:1;color:#fff;opacity:0}
${a} .ck-kilat{position:absolute;inset:0;z-index:9;background:#fff;opacity:0;pointer-events:none}
/* BUKAAN jepret: 3-2-1, kilat, strip lama jatuh, dinding dilepas di puncak kilat, strip baru keluar dari celah */
@keyframes ck-lingkar{0%{transform:scale(0)}12%{transform:scale(1)}88%{transform:scale(1)}100%{transform:scale(0)}}
@keyframes ck-angka{0%{opacity:0;transform:scale(.6)}10%{opacity:1;transform:scale(1)}85%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.15)}}
@keyframes ck-kilat{0%{opacity:0}18%{opacity:1}40%{opacity:1}100%{opacity:0}}
@keyframes ck-jatuh{to{transform:translate3d(0,780px,0) rotate(6deg)}}
@keyframes ck-turun{to{transform:translate3d(0,420px,0)}}
@keyframes ck-dinding{0%,99%{visibility:visible}100%{visibility:hidden}}
${a}.kh-membuka .ck-sampul{background:transparent}
${a}.kh-membuka .ck-hitung{animation:ck-lingkar 1.1s cubic-bezier(.22,.61,.36,1) .02s both}
${a}.kh-membuka .ck-h3{animation:ck-angka .36s linear .06s both}
${a}.kh-membuka .ck-h2{animation:ck-angka .36s linear .42s both}
${a}.kh-membuka .ck-h1{animation:ck-angka .36s linear .78s both}
${a}.kh-membuka .ck-kilat{animation:ck-kilat .55s ease-out 1.1s both}
${a}.kh-membuka .ck-dinding{animation:ck-dinding 1.25s linear both}
${a}.kh-membuka .ck-tumpuk{animation:ck-jatuh .9s cubic-bezier(.55,.02,.78,.32) 1.1s both}
${a}.kh-membuka .ck-nama,${a}.kh-membuka .ck-kepada{animation:ck-turun .8s cubic-bezier(.55,.02,.78,.32) 1.12s both}
${a}.kh-membuka .ck-buka{animation:ck-turun .8s cubic-bezier(.55,.02,.78,.32) 1.1s both}
/* divisi 148 (pemilik 22 Nov: "tulisan tamu undangan di atasnya itu tiba-tiba hilang ... pas pergeseran transisi udah
   fade out aja"): judul di bilah mesin memudar SELAMA strip lama jatuh (mesin halaman pertama tanpa judul), bukan lenyap
   saat sampul dibuang */
@keyframes ck-judul-pudar{to{opacity:0}}
${a}.kh-membuka .ck-judul{animation:ck-judul-pudar .9s cubic-bezier(.45,0,.55,1) 1.15s both}
/* HALAMAN PERTAMA: mesin yang sama (ukuran mengikuti skala sampul), strip baru tergantung dari celah */
${a} .ck-hero{background:${aa.putih};color:${aa.hitam}}
${a} .ck-hero .ck-mesin{height:calc(66px * var(--tu-skala,1));left:0;right:0}
${a} .ck-hero .ck-lampu{right:calc(50% - 154px * var(--tu-skala,1));bottom:calc(31px * var(--tu-skala,1))}
${a} .ck-hero .ck-celah{left:calc(50% - 140px * var(--tu-skala,1));right:calc(50% - 140px * var(--tu-skala,1));bottom:calc(10px * var(--tu-skala,1))}
${a} .ck-hero-strip{position:absolute;left:50%;top:calc(52px * var(--tu-skala,1));width:212px;margin-left:-106px;padding:12px 12px 0;background:${aa.kertas};box-shadow:0 1px 1px rgba(0,0,0,.08),0 22px 30px -20px rgba(0,0,0,.55)}
${a} .ck-hero-jepret{position:relative;height:min(188px,calc((var(--tu-layar,720px) - 300px) / 2));margin-bottom:8px;overflow:hidden;background:${aa.abu}}
${a} .ck-hero-cetak{padding:8px 4px 16px;text-align:center}
${a} .ck-hero-nama{font-family:${d.serif};font-size:30px;font-style:italic;font-weight:500;line-height:1.1;white-space:nowrap}
${a} .ck-hero-tgl{margin-top:6px;font-family:${md};font-size:15px;letter-spacing:.12em;color:${aa.merah}}
@keyframes ck-keluar{from{transform:translate3d(0,-104%,0)}to{transform:none}}
${a}.kh-membuka .ck-hero-strip{animation:ck-keluar 1.25s cubic-bezier(.25,.1,.25,1) 1.3s both}
/* BADAN: kertas foto putih menerus, titik merah "rekam" di atas judul */
${a} .kh-isi{background:${aa.putih}}
${a} .kh-sek{padding:72px 26px 62px}
${a} .kh-kecil{color:${aa.hitam};font-weight:600}
${a} .kh-kepala .kh-kecil::before{content:'';display:inline-block;width:8px;height:8px;margin-right:9px;border-radius:50%;vertical-align:1px;background:${aa.merah}}
${a} .kh-judul{font-family:${d.serif};font-size:40px;font-style:italic;font-weight:500;color:${aa.hitam}}
${a} .kh-ayat blockquote{margin-top:18px;font-family:${d.serif};font-size:21px;line-height:1.55;font-style:italic}
${a} .kh-p{font-size:17px}
${a} .ck-cetak{width:min(220px,66%);aspect-ratio:4/5;height:auto!important;border:10px solid #fff;border-bottom-width:30px;box-shadow:0 1px 1px rgba(0,0,0,.08),0 18px 26px -18px rgba(0,0,0,.55);overflow:visible!important}
${a} .ck-cetak>.kh-foto-isi,${a} .ck-cetak>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .ck-cetak::before{content:'';position:absolute;z-index:3;left:50%;top:-18px;width:70px;height:22px;margin-left:-35px;background:rgba(215,48,31,.82);transform:rotate(-4deg)}
${a} .kh-orang:nth-of-type(2n) .ck-cetak{transform:rotate(2.5deg)}
${a} .kh-orang .ck-cetak{transform:rotate(-2deg)}
${a} .kh-nama{font-family:${d.serif};font-size:36px;font-style:italic;font-weight:500}
${a} .kh-nama.kh-panjang{font-size:28px}
${a} .kh-dan{font-family:${Mi};font-size:44px;color:${aa.merah}}
${a} .kh-ig{font-size:14px}
${a} .kh-acara-kartu{margin-top:22px;padding:22px 20px;border:1.5px solid ${aa.hitam};border-radius:0;background:${aa.kertas};box-shadow:6px 6px 0 ${aa.hitam}}
${a} .kh-acara-nama{font-family:${Mi};font-size:34px;letter-spacing:.04em}
${a} .kh-acara-tgl{color:${aa.merah};font-weight:600}
${a} .kh-btn{border-radius:999px;border-color:${aa.hitam};color:${aa.hitam};font-weight:600}
${a} .kh-btn-isi{background:${aa.hitam};border-color:${aa.hitam};color:#fff}
${a} .kh-hitung>div{border:0;background:${aa.hitam};color:#fff}
${a} .kh-hitung b{font-family:${Mi};font-size:42px;font-weight:400}
${a} .kh-hitung span{font-size:10.5px;color:#EDEBE6}
/* penyela = foto selebar layar sebagai LATAR (cara tampil kedua) */
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
/* galeri = lembar kontak (cara tampil ketiga): tata 'kisi' mesin (RAGAM_KHAS, divisi 120), jepretan bertepi putih rapat
   tanpa geser; tema hanya memberi tepi + jarak, letak petak milik tata mesin */
${a} .kh-galeri{gap:6px 10px;align-items:start;padding:10px 0}
${a} .kh-galeri>.kh-bfoto{width:100%;aspect-ratio:5/4;height:auto!important;transform:none!important;border-radius:0!important;border:8px solid #fff;border-bottom-width:0;box-shadow:0 1px 1px rgba(0,0,0,.06)}
${a} .tu-fb.tu-fb-penutup{width:132px;height:132px;border-radius:50%;box-shadow:0 0 0 6px #fff,0 0 0 9px ${aa.merah},0 16px 26px -18px rgba(0,0,0,.6)}
${a} .kh-rek{border:1.5px solid ${aa.hitam};background:${aa.kertas};box-shadow:6px 6px 0 ${aa.hitam}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1.5px solid ${aa.hitam};border-radius:0;background:${aa.kertas}}
${a} .kh-pilih label,${a} .kh-step button{border:1.5px solid ${aa.hitam};border-radius:0}
${a} .kh-uc{border-top:1px solid ${aa.abu}}
${a} .kh-uc b{font-size:14px}
${a} .kh-uc span{font-size:14px}
${a} .kh-tutup-nama{font-family:${d.serif};font-style:italic;font-size:44px}
/* tautan kecil bersama (kalender lain, YouTube) ikut batas huruf badan >= 14 px */
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px}
@media (prefers-reduced-motion:reduce){${a} .ck-tumpuk,${a} .ck-hero-strip,${a} .ck-hitung,${a} .ck-kilat{animation:none!important}}
`}const vd={tema:bd,idAkar:"minimalisCekrek",aw:"ck",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:fd,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:wd,sampul:xd,hero:yd},ts="gelap-galeri",Ad="#gelapGaleri",We=va,B={dinding:"#1C2B24",dindingTua:"#14201A",dindingMuda:"#22342B",emas:"#C9A45C",emasMuda:"#E8CF8E",emasTua:"#8A6A2E",gading:"#F1E9D6",redup:"#B9AE93",mat:"#EFE7D4"},jd={id:ts,nama:"Galeri Pigura",keluarga:"gelap-emas",deskripsi:"Foto kalian dipajang di dinding museum hijau tua: tiga pigura emas tergantung tali, disorot lampu kuningan. Diketuk, kamera menyusuri dinding ke pigura berikutnya.",palet:{kertas:B.dinding,kertas2:B.dindingMuda,tinta:B.gading,aksen:B.emas,aksen2:B.emasMuda,lain:{mat:B.mat}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"susur-dinding",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Dinding museum"),kurasi:"tayang",pratinjau:`tema/pratinjau/${ts}.jpg`},Yp={no:{id:"Koleksi No. 1",en:"Collection No. 1"},no2:{id:"Koleksi No. 2",en:"Collection No. 2"}},Xp=["sampul","wanita","pria"],Md=["besar","kiri","kanan"],zd=`<svg viewBox="0 0 360 470" aria-hidden="true"><g fill="none" stroke="${B.emasTua}" stroke-width="1.4" stroke-opacity=".9">
<path d="M180 8 L98 72 M180 8 L262 72"/><path d="M14 8 L-34 150 M14 8 L62 150"/><path d="M342 8 L298 168 M342 8 L386 168"/></g>
<g fill="${B.emas}"><rect x="174" y="2" width="12" height="9" rx="2"/><rect x="8" y="2" width="12" height="9" rx="2"/><rect x="336" y="2" width="12" height="9" rx="2"/></g></svg>`,Fd=`<svg viewBox="0 0 360 470" aria-hidden="true"><g fill="none" stroke="${B.emasTua}" stroke-width="1.4" stroke-opacity=".9"><path d="M180 8 L98 72 M180 8 L262 72"/></g>
<g fill="${B.emas}"><rect x="174" y="2" width="12" height="9" rx="2"/></g></svg>`,Wp=`<svg viewBox="0 0 120 34" aria-hidden="true"><defs><linearGradient id="ggL" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${B.emasMuda}"/><stop offset="1" stop-color="${B.emasTua}"/></linearGradient></defs>
<path d="M60 34 L60 20 Q60 12 52 10" fill="none" stroke="url(#ggL)" stroke-width="3"/><rect x="6" y="2" width="108" height="11" rx="5.5" fill="url(#ggL)"/><rect x="10" y="10" width="100" height="3" rx="1.5" fill="#FFF3C8" opacity=".85"/></svg>`;function Ed(a,t){return i("div",{class:`gg-pigura ${t}`},i("div",{class:"gg-lis"},i("div",{class:"gg-dalam"},a)))}function Bd(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"gg-tamu"})??(p?i("p",{class:"gg-tamu"},p):null),{sel:u,satu:h}=pa(a,Xp,void 0,!0),g=Md.filter((c,y)=>!h||y<u.length).map((c,y)=>Ed(u[y]?La(a,u[y],"gg-foto"):i("div",{class:"gg-foto gg-kosong"}),`gg-${c}`));return i("div",{class:`gg-sampul${h?" fs-satu":""}`},i("div",{class:"gg-dinding","aria-hidden":"true"}),i("p",{class:"gg-kepala"},e.judul),i("i",{class:"gg-rel","aria-hidden":"true"}),i("div",{class:"gg-panggung"},i("div",{class:"gg-cahaya","aria-hidden":"true"}),i("div",{class:"gg-tali","aria-hidden":"true"},t.svg(h?Fd:zd)),...g,i("i",{class:"gg-lampu","aria-hidden":"true"},t.svg(Wp)),i("div",{class:"gg-plakat"},i("p",{class:"gg-plakat-no"},t.l(Yp.no)),i("p",{class:"gg-plakat-tgl"},o?`${o.tgl} · ${o.bln} · ${o.tahun}`:"&"))),i("div",{class:"gg-namawadah"},a.paskan(i("p",{class:"gg-nama"},`${n} & ${r}`),24)),i("div",{class:"gg-kepada"},i("p",{class:"gg-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"gg-buka"},e.teksTombol)))}function Td(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto gg-salon ${e}`},a):i("div",{class:`kh-foto gg-pigura-badan ${e}`},a)}function Ld(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Xp,void 0,!0),s=o?za(a,o,"gg-hero-foto",!0):null;return i("section",{class:"kh-hero gg-hero"},i("div",{class:"gg-hero-dinding","aria-hidden":"true"}),i("i",{class:"gg-rel gg-hero-rel","aria-hidden":"true"}),i("div",{class:"gg-hero-dinding-isi"},i("div",{class:"gg-hero-cahaya","aria-hidden":"true"}),i("i",{class:"gg-hero-tali","aria-hidden":"true"}),i("div",{class:"gg-pigura gg-hero-pigura"},i("div",{class:"gg-lis"},i("div",{class:"gg-mat"},i("div",{class:"gg-hero-bidang"},s??i("div",{class:"gg-hero-foto gg-kosong"}))))),i("i",{class:"gg-lampu gg-hero-lampu","aria-hidden":"true"},t.svg(Wp)),i("div",{class:"gg-hero-label"},i("p",{class:"gg-hero-no"},t.l(Yp.no2)),a.paskan(i("p",{class:"gg-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),20),i("p",{class:"gg-hero-tgl",...a.ketuk("tanggal")},r?r.panjang:a.acaraUtama?.tanggal??""))))}function dr(a){return`repeating-linear-gradient(90deg,transparent 0 89px,rgba(0,0,0,.22) 89px 90px,rgba(255,255,255,.035) 90px 91px,transparent 91px 180px),${a}`}function Cd(){const a=Ad,t=`linear-gradient(135deg,${B.emasMuda},${B.emas} 30%,${B.emasTua} 55%,${B.emas} 75%,${B.emasMuda})`;return Aa(a)+Fa(a)+`
${a} .gg-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${B.dinding};font-family:${d.jost};color:${B.gading}}
${a} .gg-dinding{position:absolute;inset:0;background:${dr(`radial-gradient(90% 60% at 50% 30%,${B.dindingMuda},${B.dinding} 60%,${B.dindingTua})`)}}
${a} .gg-kepala{position:absolute;left:24px;right:24px;top:max(16px,calc(${We} + 14px));text-align:center;font-size:10.5px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:${B.redup}}
${a} .gg-rel{position:absolute;left:0;right:0;top:calc(${We} + 44px);height:5px;background:linear-gradient(${B.emasMuda},${B.emasTua});box-shadow:0 3px 6px rgba(0,0,0,.55)}
/* panggung 360x470 di bawah rel, menyusut di layar pendek (P = kanvas terbuang per sisi; --tu-pangkas = padanan angkanya) */
${a} .gg-panggung{position:absolute;left:0;top:calc(${We} + 46px);width:360px;height:470px;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / 170)}
${a} .gg-tali{position:absolute;inset:0;pointer-events:none}
${a} .gg-tali svg{width:100%;height:100%;overflow:visible}
${a} .gg-cahaya{position:absolute;left:50%;top:30px;width:340px;height:380px;margin-left:-170px;background:radial-gradient(closest-side,rgba(255,236,180,.26),rgba(255,236,180,.09) 60%,rgba(255,236,180,0));pointer-events:none}
/* pigura emas: lis berlapis (emas tebal, alur gelap, emas tipis), foto di dalam */
${a} .gg-pigura{position:absolute;padding:11px;background:${t};box-shadow:0 0 0 1px ${B.emasTua},0 26px 30px -16px rgba(0,0,0,.85)}
${a} .gg-lis{position:relative;width:100%;height:100%;padding:4px;background:linear-gradient(135deg,${B.emasTua},#4A3816);box-shadow:inset 0 0 0 1px ${B.emasMuda}}
${a} .gg-dalam{position:relative;width:100%;height:100%;overflow:hidden;background:#33302A}
${a} .gg-besar{left:84px;top:72px;width:192px;height:250px}
${a} .gg-kiri{left:-50px;top:150px;width:118px;height:156px;border-radius:50%}
${a} .gg-kiri .gg-lis,${a} .gg-kiri .gg-dalam{border-radius:50%}
${a} .gg-kanan{left:296px;top:168px;width:108px;height:140px}
${a} .gg-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .gg-kosong{background:linear-gradient(160deg,#4A453B,#2C2924)}
${a} .gg-lampu{position:absolute;left:120px;top:42px;width:120px;height:34px;z-index:3}
${a} .gg-lampu svg{display:block;width:100%;height:100%}
${a} .gg-plakat{position:absolute;left:105px;top:346px;width:150px;padding:9px 8px 8px;text-align:center;background:linear-gradient(135deg,${B.emasMuda},${B.emas} 45%,${B.emasTua});color:#2A2010;box-shadow:0 10px 14px -10px rgba(0,0,0,.8)}
${a} .gg-plakat-no{font-size:10.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase}
${a} .gg-plakat-tgl{margin-top:3px;font-family:${d.cormorant};font-size:20px;font-weight:600;letter-spacing:.06em}
${a} .gg-namawadah{position:absolute;left:20px;right:20px;bottom:max(164px,calc(${We} + 152px));text-align:center}
${a} .gg-nama{font-family:${d.cormorant};font-size:42px;font-style:italic;font-weight:500;line-height:1.05;white-space:nowrap;color:${B.gading}}
${a} .gg-kepada{position:absolute;left:24px;right:24px;bottom:max(92px,calc(${We} + 82px));text-align:center}
${a} .gg-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${B.redup}}
${a} .gg-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${B.gading}}
${a} .gg-buka{position:absolute;left:50%;bottom:max(26px,calc(${We} + 18px));transform:translateX(-50%);min-height:48px;padding:0 30px;border:1px solid ${B.emas};border-radius:0;background:rgba(20,32,26,.6);color:${B.emasMuda};font-family:${d.jost};font-size:12px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:inset 0 0 0 3px rgba(20,32,26,.9),inset 0 0 0 4px rgba(201,164,92,.45)}
/* BUKAAN susur dinding ke kiri: isi dinding bergeser ke KANAN berparalaks (rel lambat, pigura sedang, tulisan cepat).
   Jarak pigura 560 px (koordinat panggung, yang menyusut di layar pendek): pigura oval kiri (x -50) harus keluar penuh. */
@keyframes gg-susur-lambat{to{transform:translate3d(260px,0,0)}}
@keyframes gg-susur{to{transform:translate3d(560px,0,0)}}
@keyframes gg-susur-cepat{to{transform:translate3d(620px,0,0)}}
@keyframes gg-dinding-lepas{0%,99%{visibility:visible}100%{visibility:hidden}}
${a}.kh-membuka .gg-sampul{background:transparent}
${a}.kh-membuka .gg-dinding{animation:gg-dinding-lepas .2s linear both}
${a}.kh-membuka .gg-rel{animation:gg-susur-lambat 1.5s cubic-bezier(.6,.02,.4,1) .05s both}
${a}.kh-membuka .gg-panggung>.gg-cahaya,${a}.kh-membuka .gg-panggung>.gg-tali,${a}.kh-membuka .gg-panggung>.gg-pigura,${a}.kh-membuka .gg-panggung>.gg-lampu,${a}.kh-membuka .gg-panggung>.gg-plakat{animation:gg-susur 1.5s cubic-bezier(.6,.02,.4,1) .05s both}
${a}.kh-membuka .gg-kepala,${a}.kh-membuka .gg-namawadah,${a}.kh-membuka .gg-kepada,${a}.kh-membuka .gg-buka{animation:gg-susur-cepat 1.4s cubic-bezier(.6,.02,.4,1) .05s both}
${a}.kh-membuka .gg-buka{animation-name:gg-susur-cepat-buka}
@keyframes gg-susur-cepat-buka{from{transform:translateX(-50%)}to{transform:translate3d(calc(-50% + 620px),0,0)}}
/* HALAMAN PERTAMA: dinding yang sama, pigura berikutnya (mat gading lebar) masuk dari KIRI bersama dindingnya */
${a} .gg-hero{background:${B.dinding};color:${B.gading};overflow:hidden}
${a} .gg-hero-dinding{position:absolute;inset:0;background:${dr(`radial-gradient(90% 60% at 50% 34%,${B.dindingMuda},${B.dinding} 60%,${B.dindingTua})`)}}
${a} .gg-hero-rel{top:calc(var(--tu-layar,720px) * .07)}
${a} .gg-hero-dinding-isi{position:absolute;inset:0}
${a} .gg-hero-cahaya{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .1);width:400px;height:64%;margin-left:-200px;background:radial-gradient(closest-side,rgba(255,236,180,.26),rgba(255,236,180,.08) 60%,rgba(255,236,180,0))}
${a} .gg-hero-tali{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .07 + 4px);width:150px;height:calc(var(--tu-layar,720px) * .1);margin-left:-75px;background:linear-gradient(to bottom right,transparent calc(50% - 1px),${B.emasTua} 50%,transparent calc(50% + 1px)) left/50% 100% no-repeat,linear-gradient(to bottom left,transparent calc(50% - 1px),${B.emasTua} 50%,transparent calc(50% + 1px)) right/50% 100% no-repeat}
${a} .gg-hero-pigura{left:50%;top:calc(var(--tu-layar,720px) * .17);width:min(248px,calc(var(--tu-layar,720px) * .38));margin-left:calc(min(248px,calc(var(--tu-layar,720px) * .38)) / -2);padding:12px}
${a} .gg-mat{position:relative;padding:18px;background:${B.mat};box-shadow:inset 0 0 0 1px rgba(0,0,0,.25),inset 0 3px 8px rgba(0,0,0,.25)}
${a} .gg-hero-bidang{position:relative;aspect-ratio:3/4;overflow:hidden;background:#33302A;box-shadow:inset 0 0 0 1px rgba(0,0,0,.4)}
${a} .gg-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .gg-hero-lampu{left:50%;top:calc(var(--tu-layar,720px) * .17 - 30px);margin-left:-60px}
${a} .gg-hero-label{position:absolute;left:50%;bottom:calc(var(--tu-layar,720px) * .07);width:min(290px,80%);transform:translateX(-50%);padding:16px 18px 15px;background:${B.gading};color:#1F2A23;text-align:center;box-shadow:0 18px 22px -16px rgba(0,0,0,.85)}
${a} .gg-hero-no{font-size:10.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${B.emasTua}}
${a} .gg-hero-nama{margin-top:6px;font-family:${d.cormorant};font-size:32px;font-style:italic;font-weight:600;line-height:1.08;white-space:nowrap}
${a} .gg-hero-tgl{margin-top:6px;padding-top:7px;border-top:1px solid rgba(138,106,46,.4);font-size:14px;letter-spacing:.04em}
@keyframes gg-masuk-kiri{from{transform:translate3d(-400px,0,0)}to{transform:none}}
@keyframes gg-masuk-kiri-tengah{from{transform:translate3d(calc(-50% - 520px),0,0)}to{transform:translate3d(-50%,0,0)}}
@keyframes gg-masuk-rel{from{transform:translate3d(-260px,0,0)}to{transform:none}}
${a}.kh-membuka .gg-hero-dinding-isi{animation:gg-masuk-kiri 1.5s cubic-bezier(.6,.02,.4,1) .05s both}
${a}.kh-membuka .gg-hero-rel{animation:gg-masuk-rel 1.5s cubic-bezier(.6,.02,.4,1) .05s both}
${a}.kh-membuka .gg-hero-label{animation:gg-masuk-kiri-tengah 1.4s cubic-bezier(.22,.61,.36,1) .55s both}
/* lampu menyala sesudah kamera berhenti (ayun cahaya pelan, hanya opacity) */
@keyframes gg-nyala{0%{opacity:0}100%{opacity:1}}
${a}.kh-membuka .gg-hero-cahaya{animation:gg-nyala 1.1s cubic-bezier(.22,.61,.36,1) 1.45s both}
/* BADAN: dinding hijau botol menerus (bergeser pelan ke lebih gelap), paku kuningan kecil sebagai tanda */
${a} .kh-isi{background:${dr(`linear-gradient(180deg,${B.dinding},${B.dindingTua} 35%,${B.dinding} 60%,${B.dindingTua} 85%,${B.dinding})`)};color:${B.gading}}
${a} .kh-sek{padding:80px 26px 66px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${B.emas};font-weight:500}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:9px;height:9px;margin:0 auto 14px;border-radius:50%;background:radial-gradient(circle at 38% 35%,${B.emasMuda},${B.emasTua});box-shadow:0 2px 3px rgba(0,0,0,.6)}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;font-style:italic;line-height:1.08;color:${B.gading}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${B.gading}}
${a} .kh-p{font-size:17px;color:${B.gading}}
/* mempelai: pigura emas bermat gading (cara tampil pertama) */
${a} .gg-pigura-badan{width:min(220px,66%);aspect-ratio:3/4;height:auto!important;padding:24px;background:${B.mat};box-shadow:0 0 0 8px ${B.emas},0 0 0 9px ${B.emasTua},0 0 0 11px ${B.emasMuda},0 26px 30px -18px rgba(0,0,0,.9);overflow:visible!important;margin:12px auto 26px}
${a} .gg-pigura-badan>.kh-foto-isi,${a} .gg-pigura-badan>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic;color:${B.gading}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${B.emas}}
${a} .kh-ortu,${a} .kh-ortu b{color:${B.gading}}
${a} .kh-ig{font-size:14px;color:${B.emas}}
${a} .kh-acara-kartu{margin-top:24px;padding:24px 20px 22px;border:1px solid ${B.emas};border-radius:0;background:rgba(14,22,18,.55);box-shadow:inset 0 0 0 4px rgba(14,22,18,.9),inset 0 0 0 5px rgba(201,164,92,.4)}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;color:${B.gading}}
${a} .kh-acara-tgl{font-size:11px;color:${B.emas}}
${a} .kh-btn{border-radius:0;border-color:${B.emas};color:${B.emasMuda};font-weight:500}
${a} .kh-btn-isi{background:${B.emas};border-color:${B.emas};color:#1A2520}
${a} .kh-hitung>div{border:1px solid rgba(201,164,92,.55);padding:16px 0 14px;background:rgba(14,22,18,.5)}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${B.gading}}
${a} .kh-hitung span{font-size:10.5px;color:${B.emas}}
/* penyela = foto selebar layar sebagai LATAR (cara tampil kedua), tanpa bingkai */
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
/* galeri = gantungan salon: pigura emas tipis saling tumpang dan miring (cara tampil ketiga). Letak + miring = tata
   'kolase' mesin (RAGAM_KHAS, divisi 120); tema hanya mengganti tepi kertas kolase dengan pigura emas */
${a} .kh-galeri>.kh-bfoto{padding:5px;border:0;background:linear-gradient(135deg,${B.emasMuda},${B.emas} 40%,${B.emasTua});box-shadow:0 18px 22px -16px rgba(0,0,0,.9);height:auto!important;transform:none!important;border-radius:0!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .tu-fb.tu-fb-penutup{width:120px;height:150px;border-radius:50%;box-shadow:0 0 0 7px ${B.emas},0 0 0 8px ${B.emasTua},0 18px 26px -16px rgba(0,0,0,.9)}
${a} .kh-rek{border:1px solid ${B.emas};background:rgba(14,22,18,.55)}
${a} .kh-f label{color:${B.emas}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${B.emas};border-radius:0;background:rgba(241,233,214,.06);color:${B.gading}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${B.emas};color:${B.gading}}
${a} .kh-uc{border-top:1px solid rgba(201,164,92,.3)}
${a} .kh-uc b{font-size:14px;color:${B.gading}}
${a} .kh-uc span{font-size:14px;color:${B.gading}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${B.gading}}
/* tautan kecil bersama (kalender lain, YouTube) ikut batas huruf badan >= 14 px */
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${B.emas}}
@media (prefers-reduced-motion:reduce){${a} .gg-panggung>*,${a} .gg-rel,${a} .gg-hero-dinding-isi,${a} .gg-hero-label,${a} .gg-hero-cahaya{animation:none!important}}
`}const Dd={tema:jd,idAkar:"gelapGaleri",aw:"gg",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:Td,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Cd,sampul:Bd,hero:Ld},es="rustic-jepit-tali",_d="#rusticJepitTali",zi=va,R={kayu:"#7A5638",kayuTua:"#4E3624",rami:"#C9A979",ramiTerang:"#E8D3A6",lumut:"#5E6B3A",krem:"#F4EBDA",kertas:"#FBF7EE",kraft:"#C79E6A",tinta:"#3A2A1C"},ur="'Special Elite','Courier New',monospace",on="cubic-bezier(.3,1.35,.5,1)",Nd={id:es,nama:"Jepit Tali",keluarga:"rustic",deskripsi:"Empat foto kalian dijepit jepitan kayu di dua tali rami, tergantung di papan kayu. Diketuk, talinya lepas dan foto berayun jatuh satu-satu.",palet:{kertas:R.kayu,kertas2:R.kertas,tinta:R.krem,aksen:R.rami,aksen2:R.lumut,lain:{kraft:R.kraft}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"tali-lepas",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Papan kayu"),kurasi:"tayang",paket:"eksklusif",pratinjau:`tema/pratinjau/${es}.jpg`},Jp=["sampul","wanita","pria"],Pd=["c2","c3","c4"],Be={x:86,y:66,l:128,miring:8},Je={c1:-2,c2:-7,c3:6,c4:-9},Fi={atas:46,susut:190},Gd=[.04,.14,.34,.42,.6,.84,.95],Kd=[[-8,34,180,132,368,50],[-8,262,180,338,368,248]],Hd=[[12,62,3,9,0],[28,40,2,11,-4],[46,74,3,8,-2],[63,52,2,12,-7],[78,68,3,10,-5],[88,36,2,9,-1],[36,86,2,13,-9]],Id="rustic-jepit-tali",Sn={jepit:[63,260],label:[192,432],"kartu-nama":[560,566],paku:[96,97],ranting:[520,268],papan:[720,1290],"papan-ubin":[384,269],"tali-atas":[776,130],"tali-bawah":[776,121]},ee=a=>`url("${W0(Id,a)}")`,sn=a=>`${Sn[a][0]}/${Sn[a][1]}`,be={"tali-atas":[-14,28,388,65],"tali-bawah":[-14,242,388,60.5]},Sd=`<svg viewBox="0 0 150 58" aria-hidden="true"><path d="M8 56 L75 2 L142 56" fill="none" stroke="${R.rami}" stroke-width="3.2" stroke-linejoin="round"/><path d="M8 56 L75 2 L142 56" fill="none" stroke="${R.tinta}" stroke-opacity=".3" stroke-width="3.2" stroke-dasharray="2 5"/></svg>`;function Rd(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"jt-tamu"})??(p?i("p",{class:"jt-tamu"},p):null),{sel:u,satu:h}=pa(a,Jp,void 0,!0),c=(h?["c1"]:Pd).filter((W,la)=>!h||la<u.length).map((W,la)=>i("div",{class:`jt-cetak jt-${W}`},i("div",{class:"jt-masuk"},i("div",{class:"jt-kertas"},i("div",{class:"jt-bidang"},u[la]?La(a,u[la],"jt-foto"):i("div",{class:"jt-foto jt-kosong"}))),i("i",{class:"jt-jepit","aria-hidden":"true"})))),y=i("i",{class:"jt-kelip gk-loop"});(h?[0]:[0,1]).forEach(W=>{const[la,ia,P,Y,Ca,ea]=Kd[W];for(const ma of Gd){const Ga=1-ma,Na=i("i",{class:"jt-bohlam"});Na.setAttribute("style",`left:${(Ga*Ga*la+2*Ga*ma*P+ma*ma*Ca).toFixed(1)}px;top:${(Ga*Ga*ia+2*Ga*ma*Y+ma*ma*ea+3).toFixed(1)}px`),y.append(Na)}});const T=i("div",{class:"jt-label"},i("div",{class:"jt-label-kertas"},o?i("p",{class:"jt-tgl"},i("b",{},o.tgl),i("span",{},o.bulan.slice(0,3)),i("span",{},o.tahun)):i("p",{class:"jt-tgl"},i("b",{},"&")))),H=c.filter(W=>W.classList.contains("jt-c1")||W.classList.contains("jt-c2")),V=c.filter(W=>!H.includes(W)),X=i("div",{class:"jt-baris jt-baris1 gk-loop"},i("div",{class:"jt-tali","aria-hidden":"true"}),i("i",{class:"jt-ranting jt-rk","aria-hidden":"true"},i("i",{class:"jt-daun"})),...H,T),na=h?null:i("div",{class:"jt-baris jt-baris2 gk-loop"},i("div",{class:"jt-tali","aria-hidden":"true"}),i("i",{class:"jt-ranting jt-rn","aria-hidden":"true"},i("i",{class:"jt-daun"})),...V);return i("div",{class:`jt-sampul${h?" fs-satu":""}`},i("i",{class:"jt-dasar gu-lewati","aria-hidden":"true"}),i("p",{class:"jt-kepala"},e.judul),i("div",{class:"jt-panggung gu-lewati"},X,na,i("i",{class:"jt-paku jt-p1","aria-hidden":"true"}),i("i",{class:"jt-paku jt-p2","aria-hidden":"true"}),i("i",{class:"jt-paku jt-p3","aria-hidden":"true"}),i("i",{class:"jt-paku jt-p4","aria-hidden":"true"}),i("i",{class:"jt-lampu","aria-hidden":"true"},y)),i("div",{class:"jt-namawadah"},a.paskan(i("p",{class:"jt-nama"},`${n} & ${r}`),24)),i("div",{class:"jt-kepada"},i("p",{class:"jt-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"jt-buka"},e.teksTombol)))}function Ud(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto jt-selotip ${e}`},a):i("div",{class:`kh-foto jt-gantung ${e}`},a,i("i",{class:"jt-jepit jt-jepit-badan","aria-hidden":"true"}))}function Zd(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o,satu:s}=pa(a,Jp,void 0,!0),p=o?za(a,o,"jt-hero-foto",!0):null,l=i("i",{class:"jt-debu gk-loop gu-lewati","aria-hidden":"true"});for(const[u,h,g,c,y]of Hd){const T=i("i",{class:"jt-butir"});T.setAttribute("style",`left:${u}%;top:${h}%;width:${g}px;height:${g}px;animation-duration:${c}s;animation-delay:${y}s`),l.append(T)}return i("section",{class:`kh-hero jt-hero${s?" jt-hero-satu":""}`},i("div",{class:"jt-hero-papan gu-lewati","aria-hidden":"true"}),i("i",{class:"jt-sorot gk-loop gu-lewati","aria-hidden":"true"}),l,i("div",{class:"jt-hero-gantung gu-lewati"},i("i",{class:"jt-hero-tali","aria-hidden":"true"},t.svg(Sd)),i("i",{class:"jt-paku jt-hero-paku","aria-hidden":"true"}),i("div",{class:"jt-hero-cetak"},i("div",{class:"jt-hero-masuk"},i("div",{class:"jt-hero-ayun gk-loop"},i("div",{class:"jt-hero-kertas"},i("div",{class:"jt-hero-bidang"},p??i("div",{class:"jt-hero-foto jt-kosong"}))),i("i",{class:"jt-jepit jt-hero-jepit","aria-hidden":"true"}))))),i("div",{class:"jt-hero-label gu-lewati"},a.paskan(i("p",{class:"jt-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"jt-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")),i("i",{class:"jt-ranting jt-hero-ranting gu-lewati","aria-hidden":"true"},i("i",{class:"jt-daun"})))}const is={l:320,t:Math.round(320*Sn["papan-ubin"][1]/Sn["papan-ubin"][0]*100)/100};function Od(){return`linear-gradient(180deg,rgba(38,24,14,.22),rgba(38,24,14,.34) 50%,rgba(38,24,14,.24)),${ee("papan-ubin")} 0 0/${is.l}px ${is.t}px repeat ${R.kayuTua}`}function Vd(){const a=_d,t=`${a}:not(.kh-terbuka)`,e=`${a}.kh-membuka`,n=".jt-hero:not(.jt-hero-satu)",o=Object.entries({c2:[24,0],c1:[-22,.14],c4:[26,.3],c3:[-20,.44]}).map(([u,[h,g]])=>`@keyframes jt-jatuh-${u}{0%{transform:rotate(${Je[u]}deg)}28%{transform:rotate(${Je[u]}deg) rotate(${h}deg)}100%{transform:translate3d(0,820px,0) rotate(${h*2.4}deg)}}
${a}.kh-membuka .jt-${u}{animation:jt-jatuh-${u} 1.15s cubic-bezier(.45,.05,.7,.4) ${.18+g}s both}`).join(`
`),s={c1:.45,c2:.7,c3:.95,c4:1.2},p=(u,h)=>`animation:jt-${u} ${h}s ease-in-out ${(-h/2).toFixed(2)}s infinite alternate`,l=Object.entries(s).map(([u,h])=>`${a} .jt-${u} .jt-masuk{animation:jt-jepret .95s ${on} ${h}s both}`).join(`
`);return Aa(a)+Fa(a)+`
/* angka bersama: susut panggung sampul di layar pendek, lebar + atas cetak halaman pertama (tanpa satuan, lihat panggung.ts) */
/* --jt-px (putaran 2, juri p1: cetak utama terpotong tepi kiri di 393x852): px kanvas yang terbuang di tiap sisi MENDATAR
   pada layar jangkung; cetak tepi digeser ke dalam sejauh itu supaya bingkai putihnya utuh */
${a}{--jt-px:${q0};--jt-kp:calc(1 - var(--tu-pangkas,0) / ${Fi.susut});--jt-w:min(236,(var(--pg-h,720) * .56 - 40) * .8);--jt-t:calc(var(--pg-h,720) * .08 + 62)}
/* SAMPUL tembus pandang (divisi 159): papan kayu = papan halaman pertama di baliknya; di sini hanya benda yang pergi */
${a} .jt-sampul{position:relative;width:360px;height:720px;overflow:hidden;font-family:${d.jost};color:${R.krem}}
${a} .jt-dasar{position:absolute;left:0;top:0;width:0;height:0;display:block}
${a} .jt-kepala{position:absolute;left:50%;top:max(18px,calc(${zi} + 16px));transform:translateX(-50%) rotate(-1.5deg);padding:5px 16px 4px;background:rgba(244,235,218,.88);color:${R.tinta};font-family:${ur};font-size:12px;letter-spacing:.2em;text-transform:uppercase;white-space:nowrap;box-shadow:0 6px 10px -8px rgba(0,0,0,.7)}
/* panggung 360x470 menyusut di layar pendek (P = kanvas terbuang per sisi; --tu-pangkas = padanan angkanya) */
${a} .jt-panggung{position:absolute;left:0;top:calc(${zi} + ${Fi.atas}px);width:360px;height:470px;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / ${Fi.susut})}
/* baris tali = satu kelompok gerak hidup (porosnya di tengah antara dua pakunya: ujung tali nyaris diam di paku) */
${a} .jt-baris{position:absolute;inset:0;z-index:2}
${a} .jt-baris1{transform-origin:50% 9%}
${a} .jt-baris2{transform-origin:50% 54%}
${a} .jt-tali{position:absolute;inset:0;transform-origin:0 50%;background-repeat:no-repeat}
${a} .jt-baris1 .jt-tali{background-image:${ee("tali-atas")};background-position:${be["tali-atas"][0]}px ${be["tali-atas"][1]}px;background-size:${be["tali-atas"][2]}px ${be["tali-atas"][3]}px}
${a} .jt-baris2 .jt-tali{background-image:${ee("tali-bawah")};background-position:${be["tali-bawah"][0]}px ${be["tali-bawah"][1]}px;background-size:${be["tali-bawah"][2]}px ${be["tali-bawah"][3]}px}
/* paku besi tempa: dikecilkan jauh (catatan mata induk), duduk di ujung tali tepat di dalam tepi layar */
${a} .jt-paku{position:absolute;width:12px;height:12px;z-index:3;background:${ee("paku")} center/contain no-repeat}
${a} .jt-p1{left:1px;top:30px}
${a} .jt-p2{right:1px;top:45px}
${a} .jt-p3{left:1px;top:258px}
${a} .jt-p4{right:1px;top:243px}
${a} .jt-ranting{position:absolute;width:124px;aspect-ratio:${sn("ranting")};z-index:4;pointer-events:none}
${a} .jt-daun{display:block;width:100%;height:100%;transform-origin:6% 20%;background:${ee("ranting")} center/contain no-repeat}
${a} .jt-rk{left:-8px;top:14px}
${a} .jt-rn{right:-10px;top:226px;transform:scaleX(-1) rotate(-6deg)}
/* cetak foto: bingkai kertas putih, bawah lebih tebal; posisi + miring mengikuti lengkung tali.
   Dua lapis gerak: .jt-cetak = pose + ritual jatuh, .jt-masuk = dijepit (animasi awal) */
${a} .jt-cetak{position:absolute;z-index:2;width:128px;transform:var(--jt-diam);transform-origin:50% 0}
${a} .jt-masuk{position:relative;transform-origin:50% 0}
${a} .jt-kertas{padding:8px 8px 26px;background:${R.kertas};box-shadow:0 1px 1px rgba(0,0,0,.2),0 16px 20px -12px rgba(15,8,2,.75)}
${a} .jt-c1{left:22px;top:66px;--jt-diam:rotate(8deg)}
${a} .jt-c2{left:calc(200px - var(--jt-px) * 1px);top:70px;--jt-diam:rotate(${Je.c2}deg)}
${a} .jt-c3{left:calc(30px + var(--jt-px) * 1px);top:286px;--jt-diam:rotate(${Je.c3}deg)}
${a} .jt-c4{left:calc(206px - var(--jt-px) * 1px);top:282px;--jt-diam:rotate(${Je.c4}deg)}
${a} .jt-c3,${a} .jt-c4{width:124px}
${a} .jt-bidang{position:relative;height:138px;overflow:hidden;background:#D8CDBA}
${a} .jt-c3 .jt-bidang,${a} .jt-c4 .jt-bidang{height:120px}
/* pembeli berfoto 1-2 (divisi 120): satu cetak besar di titik terendah tali atas, label tanggal bergeser ke kanan;
   tali bawah + paku + ranting kanan tidak tampil (papan tidak menyisakan tali kosong) */
${a} .fs-satu .jt-c1{left:104px;top:80px;width:152px;--jt-diam:rotate(${Je.c1}deg)}
${a} .fs-satu .jt-c1 .jt-bidang{height:196px}
${a} .fs-satu .jt-label{left:276px;top:70px}
${a} .fs-satu .jt-p3,${a} .fs-satu .jt-p4,${a} .fs-satu .jt-rn{display:none}
${a} .jt-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .jt-kosong{background:repeating-linear-gradient(135deg,#E3D8C4 0 10px,#D6C9B2 10px 20px)}
${a} .jt-jepit{position:absolute;left:50%;top:-27px;width:13px;aspect-ratio:${sn("jepit")};margin-left:-6.5px;z-index:3;background:${ee("jepit")} center/contain no-repeat}
/* lampu hias melilit tali: bohlam hangat + pendar; satu lapis berkelip (hanya opacity) */
${a} .jt-lampu{position:absolute;inset:0;z-index:3;display:block;pointer-events:none;transform-origin:0 10%}
${a} .jt-kelip{position:absolute;inset:0;display:block}
${a} .jt-bohlam{position:absolute;width:7px;height:9px;margin:-1px 0 0 -3.5px;border-radius:50% 50% 50% 50%/42% 42% 58% 58%;background:radial-gradient(circle at 50% 62%,#FFF8E0,#F8CE72 58%,#C98A2B)}
${a} .jt-bohlam::after{content:'';position:absolute;left:-9px;top:-7px;width:25px;height:25px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,214,120,.6),rgba(255,214,120,0))}
/* label kraft bertanggal tergantung di tengah tali atas */
${a} .jt-label{position:absolute;left:154px;top:80px;z-index:2;width:52px;transform:rotate(-3deg);transform-origin:50% 0;color:${R.tinta};text-align:center}
${a} .jt-label-kertas{position:relative;width:52px;aspect-ratio:${sn("label")};padding-top:46px;background:${ee("label")} center/contain no-repeat}
${a} .jt-tgl{line-height:1}
${a} .jt-tgl b{display:block;font-family:${d.cormorant};font-size:30px;font-weight:600}
${a} .jt-tgl span{display:block;margin-top:2px;font-family:${ur};font-size:11px;letter-spacing:.12em;text-transform:uppercase}
${a} .jt-namawadah{position:absolute;left:20px;right:20px;bottom:max(166px,calc(${zi} + 154px));text-align:center}
${a} .jt-nama{font-family:${d.cormorant};font-size:42px;font-style:italic;font-weight:500;line-height:1.05;white-space:nowrap;color:${R.krem};text-shadow:0 2px 12px rgba(20,10,4,.75)}
${a} .jt-kepada{position:absolute;left:24px;right:24px;bottom:max(92px,calc(${zi} + 82px));text-align:center}
${a} .jt-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${R.rami}}
${a} .jt-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${R.krem}}
${a} .jt-buka{position:absolute;left:50%;bottom:max(26px,calc(${zi} + 18px));transform:translateX(-50%);min-height:48px;padding:0 30px;border:0;border-radius:4px;background:${R.kraft};color:${R.tinta};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:inset 0 0 0 2px rgba(58,42,28,.35),0 10px 18px -10px rgba(0,0,0,.8)}
/* ANIMASI AWAL (sekali, saat sampul tampil): tali dibentang, cetak dijepit satu-satu lalu berayun reda, label jatuh
   tergantung, ranting tumbuh, lampu menyala. Semua 'both' dari keadaan tersembunyi: tanpa animasi (reduced-motion,
   uji) benda langsung di tempatnya. */
@keyframes jt-bentang{from{transform:scale(0,1)}to{transform:none}}
@keyframes jt-jepret{0%{opacity:0;transform:translate3d(0,-46px,0) rotate(-17deg)}22%{opacity:1}48%{transform:rotate(8deg)}70%{transform:rotate(-4deg)}86%{transform:rotate(1.5deg)}100%{opacity:1;transform:none}}
@keyframes jt-tumbuh{from{opacity:0;transform:scale(.2) rotate(-24deg)}to{opacity:1;transform:none}}
@keyframes jt-nyala{from{opacity:0}to{opacity:1}}
${a} .jt-tali{animation:jt-bentang .7s cubic-bezier(.3,.7,.2,1) .1s both}
${a} .jt-ranting .jt-daun{animation:jt-tumbuh .8s ${on} .35s both}
${a} .jt-rn .jt-daun{animation-delay:.6s}
${a} .jt-label .jt-label-kertas{animation:jt-nyala .3s linear 1.3s both}
${a} .jt-lampu{animation:jt-nyala .6s ease-out 1.5s both}
/* GERAK HIDUP sampul = TIGA elemen (anggaran 4 termasuk tombol Buka): dua baris tali bergoyang beda tempo, lampu berkelip.
   Halaman pertama: cetak utama berayun (jt-ayun-e). */
@keyframes jt-goyang-a{from{transform:rotate(-.6deg)}to{transform:rotate(.6deg)}}
@keyframes jt-goyang-b{from{transform:rotate(.75deg)}to{transform:rotate(-.75deg)}}
@keyframes jt-ayun-e{from{transform:rotate(-1.2deg)}to{transform:rotate(1.2deg)}}
@keyframes jt-kelip{from{opacity:1}to{opacity:.4}}
${l}
${a} .jt-baris1{${p("goyang-a",2.6)}}
${a} .jt-baris2{${p("goyang-b",3.2)}}
${a} .jt-kelip{animation:jt-kelip 1.5s ease-in-out infinite alternate}
/* BUKAAN tali lepas: label + ranting + lampu ikut jatuh, cetak berayun lalu jatuh satu-satu, tali melorot, tulisan turun */
${o}
/* putaran 2 (juri p1: label + pita + tali melintas wajah cetak utama): kepala NAIK keluar, label terbang ke kanan-bawah
   (menjauh dari jalur cetak utama) dan tali lepas lebih dini (habis 1,25 dtk; cetak utama baru di tengah 1,3-1,75) */
@keyframes jt-tali-lepas{0%{transform:none}35%{transform:rotate(9deg)}100%{transform:translate3d(0,700px,0) rotate(24deg)}}
@keyframes jt-turun{to{transform:translate3d(0,460px,0)}}
@keyframes jt-label-jatuh{0%{transform:rotate(-3deg)}30%{transform:rotate(22deg)}97%{opacity:1}100%{transform:translate3d(340px,420px,0) rotate(70deg);opacity:0}}
${a}.kh-membuka .jt-tali,${a}.kh-membuka .jt-paku,${a}.kh-membuka .jt-ranting,${a}.kh-membuka .jt-lampu{transform-origin:0 10%;animation:jt-tali-lepas 1.05s cubic-bezier(.45,.05,.7,.45) .2s both}
/* divisi 159: label jatuh lebih landai di ujung (dulu 1,1 dtk berlengkung curam: tulisan tanggal melesat 37 px per bingkai) */
${a}.kh-membuka .jt-label{animation:jt-label-jatuh .9s cubic-bezier(.4,.05,.75,.6) .06s both}
@keyframes jt-kepala-naik{from{transform:translateX(-50%) rotate(-1.5deg)}to{transform:translate3d(-50%,-170px,0) rotate(-4deg)}}
${a}.kh-membuka .jt-kepala{animation:jt-kepala-naik .7s cubic-bezier(.5,.02,.75,.5) .08s both}
${a}.kh-membuka .jt-namawadah,${a}.kh-membuka .jt-kepada{animation:jt-turun 1s cubic-bezier(.5,.02,.75,.5) .04s both}
@keyframes jt-buka-turun{from{transform:translateX(-50%)}to{transform:translate3d(-50%,460px,0)}}
${a}.kh-membuka .jt-buka{animation:jt-buka-turun 1s cubic-bezier(.5,.02,.75,.5) .04s both}
/* HALAMAN PERTAMA: papan (satu-satunya, juga latar sampul), satu cetak BESAR tergantung dari paku + label kraft bernama */
${a} .jt-hero{background:${R.kayu};color:${R.krem};overflow:hidden}
${a} .jt-hero-papan{position:absolute;inset:0;background:${ee("papan")} center/cover no-repeat ${R.kayu}}
${a} .jt-hero-papan::after{content:'';position:absolute;inset:0;background:radial-gradient(120% 70% at 50% 42%,transparent 55%,rgba(20,10,4,.5))}
/* sorot cahaya melintas papan + debu cahaya naik (gerak hidup halaman pertama, juga terlihat di balik sampul) */
${a} .jt-sorot{position:absolute;left:-70%;top:-10%;width:70%;height:120%;display:block;background:linear-gradient(100deg,rgba(255,236,196,0),rgba(255,236,196,.11) 45%,rgba(255,236,196,.04) 62%,rgba(255,236,196,0));opacity:0;pointer-events:none}
@keyframes jt-sorot{0%{opacity:0;transform:translate3d(0,0,0) skewX(-12deg)}18%{opacity:1}72%{opacity:1}100%{opacity:0;transform:translate3d(350%,0,0) skewX(-12deg)}}
${a} .jt-sorot{animation:jt-sorot 11s linear 2s infinite}
${a} .jt-debu{position:absolute;inset:0;display:block;pointer-events:none}
${a} .jt-butir{position:absolute;display:block;border-radius:50%;background:#FFE9BE;opacity:0;animation:jt-debu 10s linear infinite}
@keyframes jt-debu{0%{opacity:0;transform:translate3d(0,0,0)}22%{opacity:.75}78%{opacity:.5}100%{opacity:0;transform:translate3d(16px,-150px,0)}}
${a} .jt-hero-gantung{position:absolute;left:50%;top:0;width:260px;margin-left:-130px;height:calc(var(--pg-h,720) * .66px);transform-origin:50% 0}
${a} .jt-hero-paku{left:50%;top:calc(var(--pg-h,720) * .08px + 3px);margin-left:-6px}
${a} .jt-hero-tali{position:absolute;left:50%;top:calc(var(--pg-h,720) * .08px + 8px);width:150px;height:58px;margin-left:-75px;transform-origin:50% 100%}
${a} .jt-hero-tali svg{display:block;width:100%;height:100%}
${a} .jt-hero-cetak{position:absolute;left:50%;top:calc(var(--jt-t) * 1px);width:calc(var(--jt-w) * 1px);margin-left:calc(var(--jt-w) * -.5px);transform:rotate(-2deg);transform-origin:50% 0}
${a} .jt-hero-masuk,${a} .jt-hero-ayun{position:relative;transform-origin:50% 0}
${a} .jt-hero-kertas{padding:5.1% 5.1% 17%;background:${R.kertas};box-shadow:0 1px 1px rgba(0,0,0,.2),0 24px 28px -16px rgba(15,8,2,.8)}
${a} .jt-hero-bidang{position:relative;aspect-ratio:4/5;overflow:hidden;background:#D8CDBA}
${a} .jt-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
/* jepit cetak utama: hanya ada selama cetak masih di tali sampul (ukuran relatif lebar cetak, ikut skala) */
${a} .jt-hero-jepit{left:50%;top:0;width:11%;margin:-22% 0 0 -5.5%;opacity:0}
${a} .jt-hero-label{position:absolute;left:50%;bottom:calc(var(--tu-layar,720px) * .045);width:min(214px,62%);aspect-ratio:${sn("kartu-nama")};box-sizing:border-box;padding:36% 16px 0;transform:translateX(-50%) rotate(1.5deg);background:${ee("kartu-nama")} center/contain no-repeat;color:${R.tinta};text-align:center}
${a} .jt-hero-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600;line-height:1.1;white-space:nowrap}
${a} .jt-hero-tgl{margin-top:6px;font-family:${ur};font-size:15px;letter-spacing:.14em}
${a} .jt-hero-ranting{left:-12px;bottom:calc(var(--tu-layar,720px) * .28);transform:rotate(-12deg)}
${a} .jt-hero-ayun{${p("ayun-e",2.7)}}
/* RUPA SAMPUL benda halaman pertama (sebelum terbuka). Cetak utama di tali kiri-atas: titik jepit (pusat-atas) kanvas
   (${Be.x}, ${Fi.atas} + ${Be.y} x susut) -> px layar lewat skala kanvas; lebar ${Be.l} px kanvas. Paku + tali V belum ada. */
${t} ${n} .jt-hero-cetak{transform:translate3d(calc((${Be.x-180} + var(--jt-px)) * var(--jt-kp) * ${lr} * 1px),calc((${Fi.atas} + ${Be.y} * var(--jt-kp)) * ${lr} * 1px - var(--jt-t) * 1px),0) rotate(${Be.miring}deg) scale(calc(${Be.l} * var(--jt-kp) * ${lr} / var(--jt-w)))}
${t} ${n} .jt-hero-jepit{opacity:1}
${t} ${n} .jt-hero-tali{opacity:0;transform:scale(1,0)}
${t} ${n} .jt-hero-paku{opacity:0;transform:scale(0)}
${t} .jt-hero-satu .jt-hero-gantung{transform:translate3d(0,-115%,0) rotate(-6deg)}
${t} .jt-hero-label{transform:translate3d(-50%,320px,0) rotate(-8deg)}
${t} .jt-hero-ranting{transform:translate3d(-170px,0,0) rotate(-12deg)}
${t} ${n} .jt-hero-masuk{animation:jt-jepret .95s ${on} ${s.c1}s both}
/* RITUAL halaman pertama. MATCH CUT: cetak utama lepas dari jepit, melayang ke tengah sambil membesar (satu gerak,
   awal = rupa sampul di atas, akhir = dasar), berliuk seperti bandul; lalu paku ditancap, tali V tumbuh, label naik. */
@keyframes jt-asal{to{transform:rotate(-2deg)}}
@keyframes jt-liuk{0%,100%{transform:none}32%{transform:rotate(-8deg)}70%{transform:rotate(3.5deg)}}
@keyframes jt-jepit-lepas{to{opacity:0;transform:translate3d(60%,-420%,0) rotate(64deg)}}
@keyframes jt-ada{to{opacity:1;transform:none}}
${e} ${n} .jt-hero-cetak{animation:jt-asal 1.45s cubic-bezier(.5,0,.2,1) .3s both}
${e} ${n} .jt-hero-masuk{animation:jt-liuk 1.45s ease-in-out .3s both}
${e} ${n} .jt-hero-jepit{animation:jt-jepit-lepas .5s cubic-bezier(.4,0,.8,.45) .06s both}
${e} ${n} .jt-hero-paku{animation:jt-ada .36s ${on} 1.62s both}
${e} ${n} .jt-hero-tali{animation:jt-ada .5s cubic-bezier(.22,.61,.36,1) 1.74s both}
@keyframes jt-hero-turun{from{transform:translate3d(0,-115%,0) rotate(-6deg)}62%{transform:translate3d(0,3%,0) rotate(2.5deg)}to{transform:none}}
${e} .jt-hero-satu .jt-hero-gantung{animation:jt-hero-turun 1.2s cubic-bezier(.22,.61,.36,1) .92s both}
@keyframes jt-label-masuk{to{transform:translate3d(-50%,0,0) rotate(1.5deg)}}
@keyframes jt-ranting-masuk{to{transform:rotate(-12deg)}}
${e} .jt-hero-label{animation:jt-label-masuk 1.05s cubic-bezier(.22,.61,.36,1) 1.3s both}
${e} .jt-hero-ranting{animation:jt-ranting-masuk 1s cubic-bezier(.22,.61,.36,1) 1.42s both}
/* BADAN: papan kayu menerus (warna bergeser pelan), paku kecil sebagai tanda di atas judul */
${a} .kh-isi{background:${Od()};color:${R.krem}}
${a} .kh-sek{padding:78px 26px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${R.ramiTerang};font-weight:500}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:12px;height:12px;margin:0 auto 12px;border-radius:50%;background:radial-gradient(circle at 40% 38%,#9A8E84 0 2.5px,#2A221B 3px)}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;font-style:italic;line-height:1.08;color:${R.krem}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${R.krem}}
${a} .kh-p{font-size:17px;color:${R.krem}}
/* mempelai: cetak tergantung dijepit (cara tampil pertama) */
${a} .jt-gantung{width:min(220px,66%);aspect-ratio:4/5;height:auto!important;border:10px solid ${R.kertas};border-bottom-width:32px;box-shadow:0 1px 1px rgba(0,0,0,.2),0 20px 26px -16px rgba(15,8,2,.8);overflow:visible!important;margin-top:26px}
${a} .jt-gantung>.kh-foto-isi,${a} .jt-gantung>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .jt-jepit-badan{top:-38px;width:15px;margin-left:-7.5px}
${a} .kh-orang .jt-gantung{transform:rotate(-2.5deg)}
${a} .kh-orang:nth-of-type(2n) .jt-gantung{transform:rotate(2.5deg)}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic;color:${R.krem}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${R.ramiTerang}}
${a} .kh-ortu,${a} .kh-ortu b{color:${R.krem}}
${a} .kh-ig{font-size:14px;color:${R.ramiTerang}}
/* kartu = kertas krem disemat paku (kartu rapi di atas latar menerus) */
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:26px 20px 22px;border:0;border-radius:2px;background:${R.kertas};color:${R.tinta};box-shadow:0 20px 26px -18px rgba(10,5,0,.85)}
${a} .kh-acara-kartu::before{content:'';position:absolute;left:50%;top:8px;width:11px;height:11px;margin-left:-5.5px;border-radius:50%;background:radial-gradient(circle at 40% 38%,#9A8E84 0 2.5px,#2A221B 3px)}
${a} .kh-acara-kartu *{color:${R.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${R.kayu}!important}
${a} .kh-btn{border-radius:4px;border-color:${R.kraft};color:${R.krem};font-weight:600}
${a} .kh-acara-kartu .kh-btn{border-color:${R.kayu};color:${R.tinta}}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${R.kraft};border-color:${R.kraft};color:${R.tinta}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:${R.kertas};color:${R.tinta};box-shadow:0 14px 18px -14px rgba(10,5,0,.85)}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${R.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${R.kayu}}
/* penyela = foto selebar layar sebagai LATAR (cara tampil kedua), tanpa bingkai */
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0;box-shadow:0 22px 30px -24px rgba(0,0,0,.9)}
/* galeri = cetak berselotip kertas di papan (cara tampil ketiga), miring berselang. Letak + miring = tata 'polaroid'
   mesin (RAGAM_KHAS, divisi 120); tema memberi kertas cetak + selotip, jarak baris lega untuk selotipnya */
${a} .kh-galeri{gap:24px 14px;padding:14px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;transform:none!important;border-radius:0!important;border:7px solid ${R.kertas};border-bottom-width:20px;box-shadow:0 16px 20px -14px rgba(10,5,0,.85);overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-galeri>.kh-bfoto::before{content:'';position:absolute;z-index:3;left:50%;top:-14px;width:58px;height:20px;margin-left:-29px;background:rgba(232,220,190,.82);transform:rotate(-5deg)}
${a} .tu-fb.tu-fb-penutup{width:128px;height:156px;border-radius:0;border:8px solid ${R.kertas};border-bottom-width:24px;box-shadow:0 16px 22px -14px rgba(10,5,0,.85);transform:rotate(-3deg)}
${a} .kh-rek{border:0;background:${R.kertas};color:${R.tinta};box-shadow:0 18px 24px -18px rgba(10,5,0,.85)}
${a} .kh-rek *{color:${R.tinta}}
${a} .kh-f label{color:${R.ramiTerang}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-radius:2px;background:${R.kertas};color:${R.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:4px;border-color:${R.kraft};color:${R.krem}}
${a} .kh-uc{border-top:1px solid rgba(201,169,121,.35)}
${a} .kh-uc b{font-size:14px;color:${R.krem}}
${a} .kh-uc span{font-size:14px;color:${R.krem}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${R.krem}}
/* bingkai video bersama: palet kertas2 (krem) + tinta (krem) tidak kontras; pakai kayu tua di bawah tulisan krem */
${a} .kh-isi .tu-video-bingkai{background:${R.kayuTua};color:${R.krem}}
${a} .kh-isi .tu-video-sampul{background:radial-gradient(120% 95% at 50% 18%,${R.kayu},${R.kayuTua} 70%);color:${R.krem}}
/* tautan kecil bersama (kalender lain, YouTube) ikut batas huruf badan >= 14 px */
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${R.ramiTerang}}
@media (prefers-reduced-motion:reduce){${a} .jt-cetak,${a} .jt-masuk,${a} .jt-baris,${a} .jt-hero-gantung,${a} .jt-hero-cetak,${a} .jt-hero-masuk,${a} .jt-hero-ayun,${a} .jt-hero-jepit,${a} .jt-hero-paku,${a} .jt-hero-tali,${a} .jt-hero-label,${a} .jt-hero-ranting,${a} .jt-tali,${a} .jt-label,${a} .jt-label-kertas,${a} .jt-daun,${a} .jt-lampu,${a} .jt-kelip,${a} .jt-sorot,${a} .jt-butir{animation:none!important}}
`}const Qd={tema:Nd,idAkar:"rusticJepitTali",aw:"jt",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:Ud,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Vd,sampul:Rd,hero:Zd,sesudah:(a,t)=>J0(a,t)},ns="adat-ulos",Yd="#adatUlos",qe=va,j={arang:"#170F0D",arang2:"#241815",merah:"#8E1B1B",merah2:"#B0282A",gading:"#EFE4CF",emas:"#C9A35A",redup:"#BFAE95"},Xd={id:ns,nama:"Bingkai Ulos",keluarga:"adat",deskripsi:"Dua foto kalian tergantung di bawah atap segitiga, diapit pita tenun merah-hitam berumbai. Diketuk, selembar kain tenun membentang ke kiri dan menyibak halaman pertama.",palet:{kertas:j.arang,kertas2:j.arang2,tinta:j.gading,aksen:j.merah2,aksen2:j.emas,lain:{merah:j.merah}},font:{script:d.serif,serif:d.serif,sans:d.jost,urlStylesheet:null},pembuka:"kain-tarik-kiri",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kain tenun"),kurasi:"tayang",pratinjau:`tema/pratinjau/${ns}.jpg`},rs=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='14'%3E%3Cpath d='M5 1 9 7 5 13 1 7Z' fill='none' stroke='%23EFE4CF' stroke-width='1.2'/%3E%3Ccircle cx='5' cy='7' r='1' fill='%23C9A35A'/%3E%3C/svg%3E")`,Wd=`linear-gradient(90deg,#0E0807 0 3px,${j.merah} 3px 7px,${j.gading} 7px 8px,${j.merah2} 8px 18px,${j.gading} 18px 19px,${j.merah} 19px 23px,#0E0807 23px 26px)`,ai=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='10'%3E%3Cpath d='M1 5 7 1 13 5 7 9Z' fill='none' stroke='%23EFE4CF' stroke-width='1.2'/%3E%3C/svg%3E")`,os=`repeating-linear-gradient(180deg,#0E0807 0 14px,${j.merah} 14px 40px,${j.gading} 40px 42px,${j.merah2} 42px 96px,${j.gading} 96px 98px,${j.merah} 98px 124px,#0E0807 124px 138px,${j.gading} 138px 140px,#0E0807 140px 170px)`,ss=`<svg viewBox="0 0 300 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<path d="M4 86 150 6 296 86Z" fill="${j.merah}"/>
<path d="M30 82 150 18 270 82Z" fill="none" stroke="${j.gading}" stroke-width="3"/>
<path d="M54 80 150 30 246 80Z" fill="#0E0807"/>
<path d="M80 78 150 42 220 78Z" fill="none" stroke="${j.merah2}" stroke-width="2.5"/>
<g fill="none" stroke="${j.gading}" stroke-width="2.4" stroke-linecap="round">
<path d="M118 70c0-9 8-15 15-11 6 3 4 11-1 11-4 0-5-5-2-6"/>
<path d="M182 70c0-9-8-15-15-11-6 3-4 11 1 11 4 0 5-5 2-6"/>
</g>
<circle cx="150" cy="58" r="3.4" fill="${j.emas}"/>
<path d="M4 86h292v6H4z" fill="#0E0807"/>
<path d="M10 86l8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8" fill="${j.gading}"/>
</svg>`,qp=`<svg viewBox="0 0 46 12" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M1 11 8 2l7 9 8-9 8 9 7-9 7 9" fill="none" stroke="${j.emas}" stroke-width="1.6"/></svg>`,Jd=["sampul","galeri"];function qd(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"ul-tamu"})??(p?i("p",{class:"ul-tamu"},p):null),{sel:u,satu:h}=pa(a,Jd,void 0,!0),g=c=>i("div",{class:`ul-panel ul-p${c+1}`},u[c]?La(a,u[c],"ul-foto"):i("div",{class:"ul-foto ul-kosong","aria-hidden":"true"},t.svg(ss,{class:"ul-kosong-hias"})));return i("div",{class:`ul-sampul${h?" fs-satu":""}`},i("div",{class:"ul-kain","aria-hidden":"true"}),i("div",{class:"ul-seret"},i("div",{class:"ul-mahkota"},t.svg(ss)),i("div",{class:"ul-gantung"},g(0),h?null:g(1),i("div",{class:"ul-pita","aria-hidden":"true"})),i("div",{class:"ul-nama-blok"},i("p",{class:"ul-judul"},e.judul),a.paskan(i("p",{class:"ul-nama"},`${n} & ${r}`),18),o?i("p",{class:"ul-tgl"},`${o.tgl} · ${o.bulan} · ${o.tahun}`):null),i("div",{class:"ul-kepada"},i("p",{class:"ul-kecil"},s),l?a.paskan(l,14):null)),a.tombolBuka(i("button",{type:"button",class:"ul-buka"},e.teksTombol)))}function au(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto ul-gal ${e}`},a):i("div",{class:`kh-foto ul-berpita ${e}`},a)}function tu(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,[],void 0,!0),s=o?za(a,o,"ul-hero-foto",!0):null;return i("section",{class:"kh-hero ul-hero"},i("div",{class:"ul-hero-bingkai"},s??i("div",{class:"ul-hero-foto ul-kosong"})),i("div",{class:"ul-selempang","aria-hidden":"true"}),i("div",{class:"ul-hero-teks"},i("div",{class:"ul-gigi","aria-hidden":"true"},t.svg(qp)),a.paskan(i("p",{class:"ul-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),24),i("p",{class:"ul-hero-tgl",...a.ketuk("tanggal")},r?r.panjang:a.acaraUtama?.tanggal??"")))}function eu(a,t,e){return a==="acara"?i("div",{class:e.rv("ul-sash ul-sash-kiri"),"aria-hidden":"true"}):a==="galeri"?i("div",{class:e.rv("ul-sash ul-sash-kanan"),"aria-hidden":"true"}):null}function iu(){const a=Yd,t="cubic-bezier(.22,.61,.36,1)";return Aa(a)+Fa(a)+`
${a} .ul-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${j.arang} repeating-linear-gradient(90deg,rgba(255,255,255,.018) 0 1px,transparent 1px 5px);font-family:${d.jost};color:${j.gading}}
/* latar arang ikut lapis yang terseret: bingkai pertama sesudah ketukan masih sampul utuh (butir 4) */
${a} .ul-seret{position:absolute;inset:0;background:${j.arang} repeating-linear-gradient(90deg,rgba(255,255,255,.018) 0 1px,transparent 1px 5px)}
${a} .ul-mahkota{position:absolute;left:30px;right:30px;top:calc(${qe} + 18px);height:92px}
${a} .ul-mahkota svg{display:block;width:100%;height:100%}
/* dua panel bertingkat tergantung di bawah mahkota; tinggi ikut layar (P = kanvas terbuang per sisi) */
${a} .ul-gantung{position:absolute;left:30px;right:30px;top:calc(${qe} + 116px);bottom:calc(${qe} + 278px)}
${a} .ul-panel{position:absolute;z-index:0;overflow:hidden;background:${j.arang2};box-shadow:0 0 0 2px ${j.emas},0 0 0 6px ${j.arang},0 0 0 7px rgba(201,163,90,.5),0 24px 30px -18px rgba(0,0,0,.9)}
${a} .ul-p1{left:0;width:calc(50% - 18px);top:0;bottom:30px}
/* divisi 150 (Bolo 22 Nov bag. 39: "fotonya agak ke bawah sedikit ... yang foto kedua ini samain aja"): panel kanan
   SEJAJAR panel kiri (dulu turun 34 px) */
${a} .ul-p2{right:0;width:calc(50% - 18px);top:0;bottom:30px}
/* pembeli berfoto 1-2 (divisi 120): satu panel lebar di tengah, pita tenun menjuntai di tepi kirinya */
${a} .fs-satu .ul-p1{left:36px;right:36px;width:auto;top:0;bottom:8px}
${a} .fs-satu .ul-pita{left:36px}
${a} .ul-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
/* TANPA FOTO: bingkai diisi kain tenun (bukan bidang kosong) */
${a} .ul-kosong{background:${ai} 0 66px/14px 10px repeat-x,${ai} 0 160px/14px 10px repeat-x,${os}}
${a} .ul-kosong-hias{display:none}
/* pita tenun menjuntai di antara panel, berumbai di ujung bawah */
${a} .ul-pita{position:absolute;left:50%;width:26px;margin-left:-13px;top:-14px;bottom:-4px;z-index:1;background:${rs} 50% 0/10px 14px repeat-y,${Wd};box-shadow:0 10px 18px -8px rgba(0,0,0,.8)}
${a} .ul-pita::after{content:'';position:absolute;left:0;right:0;top:100%;height:16px;background:repeating-linear-gradient(90deg,${j.gading} 0 1.5px,transparent 1.5px 3.6px)}
${a} .ul-nama-blok{position:absolute;left:24px;right:24px;bottom:max(166px,calc(${qe} + 160px));text-align:center}
/* nama tidak boleh tertimpa rumbai pita (nama panjang tetap satu baris, paskan min 18 px); blok Kepada boleh 3 baris
   tanpa menyentuh tanggal (jelek: nama tamu bergelar panjang) */
${a} .ul-judul{font-size:11px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:${j.redup}}
${a} .ul-nama{margin-top:6px;font-family:${d.serif};font-size:34px;font-weight:500;line-height:1.1;white-space:nowrap;color:${j.gading}}
${a} .ul-tgl{margin-top:8px;font-size:12px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:${j.emas}}
${a} .ul-kepada{position:absolute;left:40px;right:40px;bottom:max(82px,calc(${qe} + 76px));text-align:center}
${a} .ul-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${j.redup}}
${a} .ul-tamu{margin-top:3px;font-family:${d.serif};font-size:19px;font-weight:600;line-height:1.2;color:${j.gading}}
${a} .ul-buka{position:absolute;left:50%;bottom:max(22px,calc(${qe} + 16px));width:220px;margin-left:-110px;min-height:48px;border:0;background:${j.merah};color:${j.gading};box-shadow:inset 0 0 0 1px ${j.emas},0 10px 20px -10px rgba(0,0,0,.9);font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;cursor:pointer}
/* KAIN TENUN LEBAR (bukaan): menunggu di luar tepi kanan, berumbai di tepi depan (kiri) */
${a} .ul-kain{position:absolute;top:-20px;bottom:-20px;left:100%;width:460px;z-index:3;background:${ai} 0 66px/14px 10px repeat-x,${ai} 0 160px/14px 10px repeat-x,${os};box-shadow:-18px 0 30px rgba(0,0,0,.55);transform:translate3d(30px,0,0)}
${a} .ul-kain::before{content:'';position:absolute;right:100%;top:0;bottom:0;width:22px;background:repeating-linear-gradient(180deg,${j.gading} 0 1.5px,transparent 1.5px 3.8px)}
/* BUKAAN: kain menyapu ke kiri; benda sampul terseret ke kiri sedikit di belakangnya; tombol turun */
@keyframes ul-sapu{from{transform:translate3d(30px,0,0)}to{transform:translate3d(-900px,0,0)}}
@keyframes ul-terseret{from{transform:none}to{transform:translate3d(-430px,0,0)}}
@keyframes ul-turun{to{transform:translate3d(0,260%,0)}}
${a}.kh-membuka .ul-kain{animation:ul-sapu 1.9s cubic-bezier(.6,.04,.4,1) .05s both}
/* benda sampul terseret SELAMA kain menutupinya, sudah keluar layar sebelum tepi belakang kain lewat (1,15 dtk) */
${a}.kh-membuka .ul-seret{animation:ul-terseret .8s cubic-bezier(.55,.02,.78,.32) .45s both}
${a}.kh-membuka .ul-buka{animation:ul-turun .8s cubic-bezier(.55,.02,.78,.32) 0s both}
${a}.kh-membuka .ul-sampul{background:transparent}
/* HALAMAN PERTAMA: foto lebar di atas, selempang kain miring menutup tepi bawahnya, nama di bidang arang */
${a} .ul-hero{background:${j.arang};color:${j.gading}}
${a} .ul-hero-bingkai{position:absolute;left:0;right:0;top:0;height:62%;overflow:hidden;background:${j.arang2}}
${a} .ul-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .ul-selempang{position:absolute;left:-40px;right:-40px;top:calc(62% - 30px);height:46px;transform:rotate(-7deg);background:${ai} 0 18px/14px 10px repeat-x,linear-gradient(180deg,#0E0807 0 5px,${j.merah} 5px 12px,${j.gading} 12px 13px,${j.merah2} 13px 33px,${j.gading} 33px 34px,${j.merah} 34px 41px,#0E0807 41px 46px);box-shadow:0 14px 24px -10px rgba(0,0,0,.85)}
/* divisi 150 (Bolo 22 Nov bag. 39: "pada saat masuk ke body tiba-tiba [ulos]nya itu jadi di belakang foto. Harusnya ini
   [ulos]nya di atas foto aja terus"): selempang dulu tanpa z-index; sesudah ritual foto halaman pertama mendapat lapis
   paralaks (z-index dari rangka) dan melompat ke DEPAN selempang. Urutan lapis dikunci: foto 1, selempang 3. */
${a} .ul-hero-bingkai{z-index:1}
${a} .ul-selempang{z-index:3}
${a} .ul-selempang::after{content:'';position:absolute;left:0;right:0;top:100%;height:12px;background:repeating-linear-gradient(90deg,${j.gading} 0 1.5px,transparent 1.5px 3.6px)}
${a} .ul-hero-teks{position:absolute;left:24px;right:24px;top:calc(62% + 56px);text-align:center}
${a} .ul-gigi svg{display:block;width:46px;height:12px;margin:0 auto}
${a} .ul-hero-nama{margin-top:14px;font-family:${d.serif};font-size:38px;font-weight:500;line-height:1.1;white-space:nowrap}
${a} .ul-hero-tgl{margin-top:10px;font-size:15px;letter-spacing:.06em;color:${j.emas}}
@keyframes ul-foto-masuk{from{transform:translate3d(70px,0,0) scale(1.06)}to{transform:none}}
@keyframes ul-selempang-masuk{from{transform:translate3d(-110%,0,0) rotate(-7deg)}to{transform:rotate(-7deg)}}
@keyframes ul-naik{from{transform:translate3d(0,40px,0);opacity:0}35%{opacity:1}to{transform:none;opacity:1}}
${a}.kh-membuka .ul-hero-foto{animation:ul-foto-masuk 1.6s ${t} .5s both}
${a}.kh-membuka .ul-selempang{animation:ul-selempang-masuk 1.1s ${t} 1.15s both}
${a}.kh-membuka .ul-gigi{animation:ul-naik 1s ${t} 1.45s both}
${a}.kh-membuka .ul-hero-nama{animation:ul-naik 1.05s ${t} 1.56s both}
${a}.kh-membuka .ul-hero-tgl{animation:ul-naik 1.05s ${t} 1.68s both}
/* BADAN: latar arang menerus, jeda tenang, tanda gigi kecil di atas judul; 2 selempang dari tepi = pemisah berat */
${a} .kh-isi{background:${j.arang};color:${j.gading}}
${a} .kh-sek{padding:84px 26px 70px}
${a} .kh-sek-isi{max-width:420px}
${a} .kh-kecil{color:${j.emas};font-weight:500}
${a} .kh-kecil::before{content:'';display:block;width:46px;height:12px;margin:0 auto 12px;background:url("data:image/svg+xml,${encodeURIComponent(qp)}") center/contain no-repeat}
${a} .kh-hero .kh-kecil::before{content:none}
${a} .kh-judul{font-family:${d.serif};font-size:36px;font-weight:500;line-height:1.15;color:${j.gading}}
${a} .kh-ayat blockquote{margin-top:22px;font-family:${d.serif};font-size:21px;line-height:1.55;font-style:italic;color:${j.gading}}
${a} .kh-p{font-size:17px;color:${j.gading}}
${a} .ul-berpita{position:relative;width:min(230px,66%);aspect-ratio:3/4;height:auto!important;margin:0 auto;padding:0 0 0 26px;background:${rs} 0 0/26px 14px repeat-y,linear-gradient(90deg,#0E0807 0 3px,${j.merah} 3px 7px,${j.gading} 7px 8px,${j.merah2} 8px 18px,${j.gading} 18px 19px,${j.merah} 19px 23px,#0E0807 23px 26px) 0 0/26px 100% no-repeat;box-shadow:0 0 0 2px ${j.emas},0 22px 30px -20px rgba(0,0,0,.9);overflow:visible}
${a} .ul-berpita>.kh-foto-isi,${a} .ul-berpita>img{position:relative;width:100%;height:100%;overflow:hidden;object-fit:cover}
${a} .kh-orang:nth-of-type(2n) .ul-berpita{padding:0 26px 0 0;background-position:100% 0,100% 0}
${a} .kh-orang{margin-top:44px}
${a} .kh-orang .kh-bfoto{margin:0 auto 22px}
${a} .kh-nama{font-family:${d.serif};font-size:32px;font-weight:500;color:${j.gading}}
${a} .kh-nama.kh-panjang{font-size:26px}
${a} .kh-dan{font-family:${d.serif};font-size:32px;font-style:italic;color:${j.emas}}
${a} .kh-ortu,${a} .kh-ortu b{color:${j.redup}}
${a} .kh-ig{font-size:14px;color:${j.emas}}
${a} .kh-acara-kartu{margin-top:24px;padding:24px 20px;border:0;background:${j.arang2};box-shadow:inset 0 0 0 1px rgba(201,163,90,.55),inset 0 4px 0 ${j.merah}}
${a} .kh-acara-nama{font-family:${d.serif};font-size:28px;color:${j.gading}}
${a} .kh-acara-tgl{font-size:11px;color:${j.emas}}
${a} .kh-acara-jam,${a} .kh-tempat,${a} .kh-alamat{color:${j.gading}}
${a} .kh-btn{border-radius:0;border-color:${j.emas};color:${j.gading};font-weight:500}
${a} .kh-btn-isi{background:${j.merah};border-color:${j.merah};color:${j.gading}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:${j.arang2};box-shadow:inset 0 0 0 1px rgba(201,163,90,.45)}
${a} .kh-hitung b{font-family:${d.serif};font-size:30px;color:${j.gading}}
${a} .kh-hitung span{font-size:10.5px;color:${j.emas}}
/* penyela = foto selebar layar sebagai LATAR (cara tampil kedua), tanpa bingkai */
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
/* galeri = panel tegak bergaris emas, berselang tinggi seperti lajur kain (cara tampil ketiga). Letak = tata 'tangga'
   mesin (RAGAM_KHAS, divisi 120); tema memberi garis emas + jarak */
${a} .kh-galeri{gap:14px}
${a} .kh-galeri>.kh-bfoto{width:100%;height:auto!important;transform:none!important;border-radius:0!important;box-shadow:0 0 0 2px ${j.emas},0 0 0 5px ${j.arang},0 0 0 6px rgba(201,163,90,.45)}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden;object-fit:cover}
${a} .tu-fb.tu-fb-penutup{width:120px;height:150px;border-radius:0;box-shadow:0 0 0 2px ${j.emas},0 0 0 6px ${j.arang},0 0 0 7px rgba(201,163,90,.5)}
${a} .kh-rek{border:0;background:${j.arang2};box-shadow:inset 0 0 0 1px rgba(201,163,90,.5);color:${j.gading}}
${a} .kh-f label{color:${j.emas}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${j.emas};border-radius:0;background:${j.arang2};color:${j.gading}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${j.emas};color:${j.gading}}
/* pilihan hadir bertumpuk: huruf serif lebar membuat "Not attending" patah dua baris di 320-360 (uji ruang jelek-en) */
${a} .kh-pilih{flex-direction:column}
${a} .kh-pilih label{background:${j.arang2}}
${a} .kh-uc{border-top:1px solid rgba(201,163,90,.35)}
${a} .kh-uc b{font-size:14px;color:${j.gading}}
${a} .kh-uc span{font-size:14px;color:${j.redup}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-s-penutup .kh-kecil{margin-top:30px}
${a} .kh-tutup-nama{font-family:${d.serif};font-size:40px;color:${j.gading}}
/* selempang pemisah: masuk dari tepi layar, miring, berumbai di ujung dalam (bukan garis lurus selebar layar) */
${a} .ul-sash{position:relative;height:40px;width:72%;margin:-30px 0 34px;background:${ai} 0 15px/14px 10px repeat-x,linear-gradient(180deg,#0E0807 0 4px,${j.merah} 4px 10px,${j.gading} 10px 11px,${j.merah2} 11px 29px,${j.gading} 29px 30px,${j.merah} 30px 36px,#0E0807 36px 40px);box-shadow:0 14px 20px -12px rgba(0,0,0,.9)}
${a} .ul-sash::after{content:'';position:absolute;top:0;bottom:0;width:16px;background:repeating-linear-gradient(180deg,${j.gading} 0 1.5px,transparent 1.5px 3.6px)}
${a} .ul-sash-kiri{margin-left:-26px;transform:rotate(-4deg);transform-origin:0 50%}
${a} .ul-sash-kiri::after{left:100%}
${a} .ul-sash-kanan{margin-left:auto;margin-right:-26px;transform:rotate(4deg);transform-origin:100% 50%}
${a} .ul-sash-kanan::after{right:100%}
/* tautan kecil bersama (kalender lain, YouTube) ikut batas huruf badan >= 14 px */
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px}
@media (prefers-reduced-motion:reduce){${a} .ul-kain,${a} .ul-seret,${a} .ul-hero-foto,${a} .ul-selempang,${a} .ul-gigi,${a} .ul-hero-nama,${a} .ul-hero-tgl{animation:none!important}}
`}const nu={tema:Xd,idAkar:"adatUlos",aw:"ul",durasiBuka:2700,kamus:fa(),adegan:"taman",bingkai:au,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:iu,sampul:qd,hero:tu,tirai:eu},ps="islami-mashrabiya",ru="#islamiMashrabiya",kr=va,L={kayu:"#5A3A24",kayuTua:"#3E2716",kayuMuda:"#7A5236",gading:"#F4EDE0",gading2:"#E9DECB",pirus:"#3E9C93",pirusMuda:"#9FD1C7",tinta:"#3A2516"},ou={id:ps,nama:"Kisi Kayu",keluarga:"islami",deskripsi:"Foto kalian terlihat lewat jendela kisi kayu berbubut, cahaya menembus celahnya. Diketuk, kisi disorong naik seperti jendela rumah lama. Bisa juga tanpa foto.",palet:{kertas:L.gading,kertas2:L.gading2,tinta:L.tinta,aksen:L.pirus,aksen2:L.kayu,lain:{kayu:L.kayuTua}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"kisi-sorong",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kisi kayu"),kurasi:"tayang",pratinjau:`tema/pratinjau/${ps}.jpg`},ls="M136 84H314V384H136Z",ds="M42 214H106V326H42Z",us=(a,t,e,n)=>`<rect x="${a-6}" y="${t-6}" width="${e+12}" height="${n+12}" fill="none" stroke="${L.kayuTua}" stroke-width="12"/><rect x="${a-15}" y="${t-15}" width="${e+30}" height="${n+30}" fill="none" stroke="${L.kayuMuda}" stroke-width="4"/><rect x="${a+4}" y="${t+4}" width="${e-8}" height="${n-8}" fill="none" stroke="${L.pirus}" stroke-width="1.6"/>`+[[a-15,t-15],[a+e+15,t-15],[a-15,t+n+15],[a+e+15,t+n+15]].map(([r,o])=>`<rect x="${r-6}" y="${o-6}" width="12" height="12" transform="rotate(45 ${r} ${o})" fill="${L.pirus}" stroke="${L.kayuTua}" stroke-width="2"/>`).join(""),al=a=>`<svg viewBox="0 0 360 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<pattern id="kmJeruji" width="20" height="20" patternUnits="userSpaceOnUse">
<path d="M0 0h20v20H0Z M5.5 5.5h9v9h-9Z" fill-rule="evenodd" fill="${L.kayu}"/>
<path d="M0 9h20v2H0Z M9 0h2v20H9Z" fill="${L.kayuTua}" opacity=".35"/>
<circle cx="0" cy="0" r="4.2" fill="${L.kayuMuda}"/><circle cx="20" cy="0" r="4.2" fill="${L.kayuMuda}"/>
<circle cx="0" cy="20" r="4.2" fill="${L.kayuMuda}"/><circle cx="20" cy="20" r="4.2" fill="${L.kayuMuda}"/>
<circle cx="10" cy="0" r="2.4" fill="${L.kayuTua}"/><circle cx="0" cy="10" r="2.4" fill="${L.kayuTua}"/>
<circle cx="20" cy="10" r="2.4" fill="${L.kayuTua}"/><circle cx="10" cy="20" r="2.4" fill="${L.kayuTua}"/>
</pattern>
<linearGradient id="kmBayang" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient>
</defs>
<path d="M0 0H360V720H0Z ${ls} ${a?ds:""}" fill-rule="evenodd" fill="url(#kmJeruji)"/>
<path d="M0 0H360V720H0Z ${ls} ${a?ds:""}" fill-rule="evenodd" fill="url(#kmBayang)"/>
<rect width="360" height="720" fill="none" stroke="${L.kayuTua}" stroke-width="16"/>
${us(136,84,178,300)}
${a?us(42,214,64,112):""}
</svg>`,su=al(!0),pu=al(!1),lu=`<svg viewBox="0 0 58 12" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M2 6h54" stroke="${L.kayu}" stroke-width="2"/><circle cx="9" cy="6" r="3.4" fill="${L.kayu}"/><circle cx="29" cy="6" r="4.4" fill="${L.pirus}"/><circle cx="49" cy="6" r="3.4" fill="${L.kayu}"/></svg>`,ks=`url("data:image/svg+xml,${encodeURIComponent(lu)}")`,du="repeating-linear-gradient(90deg,rgba(40,24,12,.30) 0 7px,transparent 7px 20px),repeating-linear-gradient(0deg,rgba(40,24,12,.30) 0 7px,transparent 7px 20px)",pn=`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M0 0h16v16H0Z M4.5 4.5h7v7h-7Z" fill-rule="evenodd" fill="${L.kayu}"/><circle cx="0" cy="0" r="3.4" fill="${L.kayuMuda}"/><circle cx="16" cy="0" r="3.4" fill="${L.kayuMuda}"/><circle cx="0" cy="16" r="3.4" fill="${L.kayuMuda}"/><circle cx="16" cy="16" r="3.4" fill="${L.kayuMuda}"/></svg>`)}")`;function uu(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"km-tamu"})??(p?i("p",{class:"km-tamu"},p):null),{sel:u,satu:h}=pa(a,["sampul","wanita"],void 0,!0);return i("div",{class:`km-sampul${u[0]?"":" km-tanpa-foto"}`},i("div",{class:"km-cahaya","aria-hidden":"true"}),u[0]?i("div",{class:"km-foto-lubang km-lubang-besar"},La(a,u[0],"km-foto")):null,u[1]?i("div",{class:"km-foto-lubang km-lubang-kecil"},La(a,u[1],"km-foto")):null,i("div",{class:"km-sinar","aria-hidden":"true"}),i("div",{class:"km-daun"},t.svg(h?pu:su,{class:"km-kisi"})),i("div",{class:"km-ambang"},i("p",{class:"km-judul"},e.judul),a.paskan(i("p",{class:"km-nama"},`${n} & ${r}`),18),o?i("p",{class:"km-tgl"},i("span",{},o.tgl),i("i",{"aria-hidden":"true"}),i("span",{},o.bulan),i("i",{"aria-hidden":"true"}),i("span",{},o.tahun)):null,i("div",{class:"km-kepada"},i("p",{class:"km-kecil"},s),l?a.paskan(l,14):null)),a.tombolBuka(i("button",{type:"button",class:"km-buka"},e.teksTombol)))}function ku(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto km-gal ${e}`},a):i("div",{class:`kh-foto km-kusen ${e}`},a)}function hu(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,[],void 0,!0),s=o?za(a,o,"km-hero-foto",!0):null;return i("section",{class:`kh-hero km-hero${s?"":" km-tanpa-foto"}`},i("div",{class:"km-hero-sinar","aria-hidden":"true"}),i("div",{class:"km-hero-bayang","aria-hidden":"true"}),s?i("div",{class:"km-hero-bingkai"},s):i("div",{class:"km-hero-kisi","aria-hidden":"true"}),i("div",{class:"km-hero-teks"},i("div",{class:"km-manik","aria-hidden":"true"}),a.paskan(i("p",{class:"km-hero-nama",...a.ketuk("nama")},e),22),i("p",{class:"km-hero-dan"},"&"),a.paskan(i("p",{class:"km-hero-nama",...a.ketuk("nama")},n),22),i("p",{class:"km-hero-tgl",...a.ketuk("tanggal")},r?r.panjang:a.acaraUtama?.tanggal??"")))}function gu(a,t,e){return a==="mempelai"?i("div",{class:e.rv("km-pita km-pita-kanan"),"aria-hidden":"true"}):a==="galeri"?i("div",{class:e.rv("km-pita km-pita-kiri"),"aria-hidden":"true"}):null}function cu(){const a=ru,t="cubic-bezier(.22,.61,.36,1)",e="cubic-bezier(.62,.02,.36,1)";return Aa(a)+Fa(a)+`
${a} .km-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${L.kayuTua};font-family:${d.jost};color:${L.gading}}
/* di balik kisi: cahaya pagi (juga = rupa sampul TANPA FOTO) */
${a} .km-cahaya{position:absolute;inset:0;background:radial-gradient(60% 42% at 50% 36%,#FFF9EC 0%,#F6E7C8 38%,${L.pirusMuda} 78%,#6FB3A8 100%)}
/* foto di LUBANG: kotak foto berpusat di pusat lubangnya, 6 px lebih lebar tiap sisi (tertutup bingkai kayu) */
${a} .km-foto-lubang{position:absolute;z-index:0;overflow:hidden;background:${L.gading2}}
${a} .km-lubang-besar{left:130px;width:190px;top:78px;height:312px}
${a} .km-lubang-kecil{left:36px;width:76px;top:208px;height:124px}
${a} .km-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .km-sinar{position:absolute;z-index:1;left:-60px;right:-60px;top:-40px;height:620px;opacity:0;background:repeating-linear-gradient(115deg,rgba(255,250,232,.0) 0 26px,rgba(255,250,232,.55) 26px 40px,rgba(255,250,232,0) 40px 66px);transform:translate3d(-40px,0,0)}
${a} .km-daun{position:absolute;inset:0;z-index:2}
${a} .km-kisi{position:absolute;inset:0;width:100%;height:100%;display:block}
/* AMBANG kayu bawah: nama + kepada; tingginya ikut tepi layar (P) */
${a} .km-ambang{position:absolute;z-index:3;left:0;right:0;bottom:0;height:calc(${kr} + 268px);padding:30px 26px 0;text-align:center;background:linear-gradient(180deg,${L.kayuMuda} 0 6px,${L.kayuTua} 6px 10px,${L.kayu} 10px),${L.kayu};box-shadow:0 -14px 26px -6px rgba(0,0,0,.5)}
${a} .km-ambang::before{content:'';position:absolute;left:0;right:0;top:10px;height:10px;background:${pn} 0 0/16px 16px repeat-x;opacity:.55}
${a} .km-judul{margin-top:12px;font-size:11px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:${L.pirusMuda}}
${a} .km-nama{margin-top:4px;font-family:${d.cormorant};font-size:40px;font-weight:600;font-style:italic;line-height:1.05;white-space:nowrap;color:${L.gading}}
${a} .km-tgl{margin-top:8px;display:flex;justify-content:center;align-items:center;gap:10px;font-size:12px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${L.gading2}}
${a} .km-tgl i{display:block;width:6px;height:6px;background:${L.pirus};transform:rotate(45deg)}
${a} .km-kepada{position:absolute;left:30px;right:30px;bottom:max(84px,calc(${kr} + 78px))}
${a} .km-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${L.pirusMuda}}
${a} .km-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${L.gading}}
${a} .km-buka{position:absolute;z-index:4;left:50%;bottom:max(22px,calc(${kr} + 16px));width:220px;margin-left:-110px;min-height:48px;border:0;border-radius:24px;background:${L.pirus};color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),0 10px 20px -10px rgba(0,0,0,.7);font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;cursor:pointer}
/* BUKAAN jendela sorong: daun kisi naik, foto ikut naik lebih pelan (paralaks), ambang turun, berkas cahaya lewat */
@keyframes km-naik-daun{to{transform:translate3d(0,-104%,0)}}
@keyframes km-naik-foto{to{transform:translate3d(0,-560px,0)}}
@keyframes km-turun{to{transform:translate3d(0,104%,0)}}
@keyframes km-sinar{0%{opacity:0;transform:translate3d(-40px,0,0)}35%{opacity:1}100%{opacity:0;transform:translate3d(60px,-120px,0)}}
${a}.kh-membuka .km-daun{animation:km-naik-daun 1.45s ${e} .2s both}
${a}.kh-membuka .km-foto-lubang{animation:km-naik-foto 1.5s ${e} .42s both}
/* cahaya ikut daun kisi (selalu tertutup kisi, tidak pernah jadi bidang kosong di atas halaman pertama) */
${a}.kh-membuka .km-cahaya{animation:km-naik-daun 1.45s ${e} .2s both}
${a}.kh-membuka .km-ambang{animation:km-turun 1.15s cubic-bezier(.55,.02,.78,.32) .1s both}
/* d157 (pemilik 22 Nov: "masih ada ketinggalan layering buka undangan ... halusin lagi"): tombol dulu hanya turun 104% tingginya
   sendiri (50 px) padahal jaraknya ke tepi layar 22 px + 48 px, jadi 20 px lapis toska tertinggal di kaki layar sampai sampul
   dibuang. Kini tombol PUDAR tepat saat diketuk (0,26 dtk) sambil turun sedikit; bukaan lain tidak diubah. */
@keyframes km-buka-pudar{to{opacity:0;transform:translate3d(0,16px,0)}}
${a}.kh-membuka .km-buka{pointer-events:none;animation:km-buka-pudar .26s ease-out 0s both}
${a}.kh-membuka .km-sinar{animation:km-sinar 1.6s ${t} .25s both}
${a}.kh-membuka .km-sampul{background:transparent}
/* HALAMAN PERTAMA: lantai gading, foto tegak kiri + bayangan kisi di sudutnya, nama kanan bawah */
${a} .km-hero{background:${L.gading};color:${L.tinta}}
${a} .km-hero-sinar{position:absolute;inset:0;background:linear-gradient(160deg,rgba(255,252,240,.9),rgba(255,252,240,0) 55%),radial-gradient(70% 50% at 90% 10%,rgba(159,209,199,.45),transparent 70%)}
${a} .km-hero-bingkai{position:absolute;z-index:1;left:0;width:72%;top:0;height:66%;overflow:hidden;border-bottom-right-radius:120px 90px;background:${L.gading2};box-shadow:10px 18px 30px -18px rgba(58,37,22,.7)}
${a} .km-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
/* bayangan kisi jatuh di DINDING kanan foto (bukan di wajah) */
${a} .km-hero-bayang{position:absolute;right:-30px;top:4%;width:44%;height:52%;background:${du};transform:skewY(-12deg);transform-origin:100% 0;opacity:.75}
${a} .km-hero-kisi{position:absolute;left:-40px;top:-40px;width:78%;height:70%;background:${pn} 0 0/22px 22px;opacity:.6;border-bottom-right-radius:140px 110px}
${a} .km-hero-teks{position:absolute;right:24px;left:30%;bottom:max(56px,9%);text-align:right}
${a} .km-manik{width:58px;height:12px;margin-left:auto;background:${ks} center/contain no-repeat}
${a} .km-hero-nama{margin-top:8px;font-family:${d.cormorant};font-size:42px;font-weight:600;font-style:italic;line-height:1;white-space:nowrap;color:${L.tinta}}
${a} .km-hero-dan{font-family:${d.cormorant};font-size:26px;font-style:italic;line-height:1.1;color:${L.pirus}}
${a} .km-hero-tgl{margin-top:12px;font-size:15px;color:${L.kayu}}
@keyframes km-foto-masuk{from{transform:translate3d(0,90px,0)}to{transform:none}}
@keyframes km-bayang-masuk{from{transform:translate3d(70%,0,0) skewY(-12deg)}to{transform:skewY(-12deg)}}
@keyframes km-teks-masuk{from{transform:translate3d(40px,0,0);opacity:0}35%{opacity:1}to{transform:none;opacity:1}}
${a}.kh-membuka .km-hero-bingkai{animation:km-foto-masuk 1.5s ${t} .55s both}
${a}.kh-membuka .km-hero-bayang{animation:km-bayang-masuk 1.3s ${t} 1.05s both}
${a}.kh-membuka .km-manik{animation:km-teks-masuk 1s ${t} 1.3s both}
${a}.kh-membuka .km-hero-nama{animation:km-teks-masuk 1.05s ${t} 1.42s both}
${a}.kh-membuka .km-hero-dan,${a}.kh-membuka .km-hero-tgl{animation:km-teks-masuk 1.05s ${t} 1.56s both}
/* BADAN: lantai gading menerus, jeda tenang, manik kecil di atas judul; 2 pita kisi dari tepi = pemisah berat */
${a} .kh-isi{background:${L.gading};color:${L.tinta}}
${a} .kh-sek{padding:84px 26px 70px}
${a} .kh-sek-isi{max-width:420px}
${a} .kh-kecil{color:${L.pirus};font-weight:500}
${a} .kh-kecil::before{content:'';display:block;width:58px;height:12px;margin:0 auto 12px;background:${ks} center/contain no-repeat}
${a} .kh-hero .kh-kecil::before{content:none}
${a} .kh-judul{font-family:${d.cormorant};font-size:38px;font-weight:600;line-height:1.12;color:${L.tinta}}
${a} .kh-ayat blockquote{margin-top:22px;font-family:${d.cormorant};font-size:22px;line-height:1.55;font-style:italic;color:${L.tinta}}
${a} .kh-p{font-size:17px}
/* mempelai: kusen kayu berpuncak bulat (cara tampil pertama: bingkai berornamen kayu) */
${a} .km-kusen{position:relative;width:min(220px,64%);aspect-ratio:3/4;height:auto!important;margin:0 auto;padding:10px;border-radius:110px 110px 6px 6px;background:${L.kayu};box-shadow:inset 0 0 0 3px ${L.kayuMuda},0 0 0 1px ${L.kayuTua},0 20px 30px -20px rgba(58,37,22,.8);overflow:visible}
${a} .km-kusen>.kh-foto-isi,${a} .km-kusen>img{position:relative;width:100%;height:100%;overflow:hidden;object-fit:cover;border-radius:100px 100px 2px 2px}
${a} .km-kusen::after{content:'';position:absolute;left:50%;top:-9px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:${L.pirus};box-shadow:0 0 0 3px ${L.kayu}}
${a} .kh-orang{margin-top:44px}
${a} .kh-orang .kh-bfoto{margin:0 auto 22px}
${a} .kh-nama{font-family:${d.cormorant};font-size:34px;font-weight:600;font-style:italic;color:${L.tinta}}
${a} .kh-nama.kh-panjang{font-size:28px}
${a} .kh-dan{font-family:${d.cormorant};font-size:32px;font-style:italic;color:${L.pirus}}
${a} .kh-ortu b{color:${L.kayu}}
${a} .kh-ig{font-size:14px;color:${L.pirus}}
${a} .kh-acara-kartu{margin-top:24px;padding:24px 20px;border:0;border-radius:4px;background:#FBF7EF;box-shadow:inset 0 0 0 1px ${L.gading2},inset 0 5px 0 ${L.kayu},0 16px 24px -22px rgba(58,37,22,.6)}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-weight:600;font-style:italic}
${a} .kh-acara-tgl{font-size:11px;color:${L.pirus}}
${a} .kh-btn{border-radius:22px;border-color:${L.kayu};color:${L.kayu};font-weight:500}
${a} .kh-btn-isi{background:${L.pirus};border-color:${L.pirus};color:#fff}
${a} .kh-hitung>div{border:0;border-radius:4px;padding:16px 0 14px;background:${L.kayu};color:${L.gading}}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:32px;color:${L.gading}}
${a} .kh-hitung span{font-size:10.5px;color:${L.pirusMuda}}
/* penyela = foto selebar layar sebagai LATAR (cara tampil kedua), tanpa bingkai */
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
/* galeri = foto berpinggir jeruji kayu (cara tampil ketiga), kisi teratur seperti lubang jeruji. Letak = tata 'kisi'
   mesin (RAGAM_KHAS, divisi 120); tema memberi pinggir jeruji + jarak */
${a} .kh-galeri{gap:12px;align-items:start}
${a} .kh-galeri>.kh-bfoto{width:100%;aspect-ratio:3/4;height:auto!important;padding:8px;transform:none!important;border-radius:2px!important;background:${pn} 0 0/16px 16px,${L.kayuTua}}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden;object-fit:cover}
${a} .tu-fb.tu-fb-penutup{width:120px;height:150px;border-radius:60px 60px 4px 4px;box-shadow:0 0 0 8px ${L.kayu},0 16px 26px -18px rgba(58,37,22,.7)}
${a} .kh-rek{border:0;border-radius:4px;background:#FBF7EF;box-shadow:inset 0 0 0 1px ${L.gading2},0 16px 24px -22px rgba(58,37,22,.6)}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${L.kayu};border-radius:0;background:#FBF7EF}
${a} .kh-pilih label,${a} .kh-step button{border-radius:22px;border-color:${L.kayu}}
${a} .kh-uc{border-top:1px solid ${L.gading2}}
${a} .kh-uc b{font-size:14px}
${a} .kh-uc span{font-size:14px}
${a} .kh-s-penutup{text-align:center}
${a} .kh-s-penutup .kh-kecil{margin-top:30px}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-size:42px;font-weight:600;font-style:italic}
/* pita kisi pemisah: masuk dari tepi layar, ujung dalam bermanik pirus (bukan garis selebar layar) */
${a} .km-pita{position:relative;height:30px;width:70%;margin:-30px 0 36px;background:${pn} 0 0/16px 16px repeat-x,${L.kayuTua};background-size:16px 16px,auto;box-shadow:inset 0 3px 0 ${L.kayuMuda},inset 0 -3px 0 ${L.kayuMuda},0 14px 20px -14px rgba(58,37,22,.8)}
${a} .km-pita::after{content:'';position:absolute;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:50%;background:${L.pirus};box-shadow:0 0 0 4px ${L.kayu}}
${a} .km-pita-kiri{margin-left:-26px;border-radius:0 15px 15px 0}
${a} .km-pita-kiri::after{right:-6px}
${a} .km-pita-kanan{margin-left:auto;margin-right:-26px;border-radius:15px 0 0 15px}
${a} .km-pita-kanan::after{left:-6px}
/* tautan kecil bersama (kalender lain, YouTube) ikut batas huruf badan >= 14 px */
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px}
@media (prefers-reduced-motion:reduce){${a} .km-daun,${a} .km-foto-lubang,${a} .km-cahaya,${a} .km-ambang,${a} .km-sinar,${a} .km-hero-bingkai,${a} .km-hero-bayang,${a} .km-manik,${a} .km-hero-nama,${a} .km-hero-dan,${a} .km-hero-tgl{animation:none!important}}
`}const mu={tema:ou,idAkar:"islamiMashrabiya",aw:"km",durasiBuka:2700,kamus:fa(),adegan:"taman",bingkai:ku,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:cu,sampul:uu,hero:hu,tirai:gu},hs="gelap-deco",bu="#gelapDeco",$u=bu,Ei=va,b={hitam:"#0D0C0A",arang:"#1A1814",emas:"#CDA65A",emasMuda:"#EBD18F",emasTua:"#8C6B2C",gading:"#F2EBDB",redup:"#B4A98F"},Te="'Bebas Neue','Jost',Arial,sans-serif",xu={id:hs,nama:"Kipas Deco",keluarga:"gelap-emas",deskripsi:"Foto hitam-putih kalian di bingkai bersudut tangga, kipas emas Art Deco mekar di belakangnya. Diketuk, kipas menutup bilah demi bilah lalu sampul turun.",palet:{kertas:b.hitam,kertas2:b.arang,tinta:b.gading,aksen:b.emas,aksen2:b.emasMuda,lain:{}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"kipas-tutup",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Art Deco"),kurasi:"tayang",pratinjau:`tema/pratinjau/${hs}.jpg`},tl=["sampul"],Rn=Array.from({length:13},(a,t)=>-84+t*14),eo=Array.from({length:7},(a,t)=>-72+t*24),fu={tutup:{tunda:.06,jenjang:.07,lama:.55,lengkung:"cubic-bezier(.55,.02,.4,1)"},turun:{tunda:1.05,lama:1.1,lengkung:"cubic-bezier(.6,.02,.4,1)"}},yu=110,wu=520,vu=["acara","galeri","rsvp"],Au="kipas";function ju(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"dc-tamu"})??(p?i("p",{class:"dc-tamu"},p):null),{sel:u}=pa(a,tl);return i("div",{class:"dc-sampul"},i("div",{class:"dc-latar","aria-hidden":"true"}),i("p",{class:"dc-kepala"},e.judul),i("div",{class:"dc-panggung"},i("div",{class:"dc-kipas","aria-hidden":"true"},...Rn.map((h,g)=>i("i",{class:`dc-bilah dc-b${g}`}))),i("div",{class:"dc-bingkai"},i("i",{class:"dc-sudut dc-s1"}),i("i",{class:"dc-sudut dc-s2"}),i("i",{class:"dc-sudut dc-s3"}),i("i",{class:"dc-sudut dc-s4"}),i("div",{class:"dc-bidang"},u[0]?La(a,u[0],"dc-foto"):i("div",{class:"dc-foto dc-kosong"}),i("i",{class:"dc-butir","aria-hidden":"true"})))),i("div",{class:"dc-namawadah"},a.paskan(i("p",{class:"dc-nama"},`${n} & ${r}`),24),i("p",{class:"dc-tgl"},o?`${o.tgl} · ${o.bln} · ${o.tahun}`:"")),i("div",{class:"dc-kepada"},i("p",{class:"dc-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"dc-buka"},e.teksTombol)))}function el(a){return i("div",{class:`dc-kk ${a}`,"aria-hidden":"true"},...eo.map((t,e)=>i("i",{class:`dc-kb dc-kb${e}`})))}function Mu(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto dc-lengkung ${e}`,"data-dc-foto":"lengkung"},a,el("dc-kk-kaki")):i("div",{class:`kh-foto dc-tangga ${e}`,"data-dc-foto":"tangga"},a,i("i",{class:"dc-tg dc-tg1","aria-hidden":"true"}),i("i",{class:"dc-tg dc-tg2","aria-hidden":"true"}))}function zu(a){const{masuk:t}=pa(a,tl);if(!t)return null;if(t.info.jenis==="contoh"||a.editor)return La(a,t,"dc-hero-foto",!0);const e=O0(a,[a.data.bagian.sampul.isi.foto]);if(!e)return null;const n=La(a,{info:e.info,peran:e.sasaran==="galeri"?"galeri":"sampul",sasaran:e.sasaran,...e.indeks===void 0?{}:{indeks:e.indeks},ulang:0},"dc-hero-foto",!0);return e.potong&&n.classList.add(V0),n}function Fu(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=zu(a);return i("section",{class:"kh-hero dc-hero"},i("i",{class:"dc-hero-tepi","aria-hidden":"true"}),i("div",{class:"dc-hero-turun"},i("div",{class:"dc-hero-bidang"},o??i("div",{class:"dc-hero-foto dc-kosong"}),i("i",{class:"dc-butir","aria-hidden":"true"})),el("dc-kk-hero")),i("i",{class:"dc-hero-garis dc-hg1","aria-hidden":"true"}),i("i",{class:"dc-hero-garis dc-hg2","aria-hidden":"true"}),i("div",{class:"dc-hero-teks"},a.paskan(i("p",{class:"dc-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"dc-hero-tgl",...a.ketuk("tanggal")},r?r.panjang:a.acaraUtama?.tanggal??"")))}function Eu(a){return vu.includes(a)?i("div",{class:"dc-berat","aria-hidden":"true"},i("div",{class:"dc-berat-kipas"},...Rn.map((t,e)=>i("i",{class:`dc-bb dc-bb${e}`}))),i("i",{class:"dc-berat-tangga"})):null}function Bu(a){return Ya(a,"dc-berat","dc-ringan",Au)}const Tu=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")`,hr=`linear-gradient(135deg,transparent 3px,${b.emas} 3px 4.5px,transparent 4.5px) 0 0/8px 8px repeat-x`,gr="repeating-linear-gradient(90deg,transparent 0 22px,rgba(205,166,90,.06) 22px 23px)";function Lu(){const a=$u,t=fu,e=Rn.map((p,l)=>`${a} .dc-b${l},${a} .dc-bb${l}{--r:${p}deg}`).join(`
`),n=eo.map((p,l)=>`${a} .dc-kb${l}{--r:${p}deg}`).join(`
`),r=Rn.map((p,l)=>{const u=Math.abs(l-6);return`${a}.kh-membuka .dc-b${l}{animation:dc-tutup ${t.tutup.lama}s ${t.tutup.lengkung} ${(t.tutup.tunda+(6-u)*t.tutup.jenjang).toFixed(2)}s both}`}).join(`
`),o=eo.map((p,l)=>`${a}.kh-membuka .dc-kk-hero .dc-kb${l}{animation:dc-mekar .7s cubic-bezier(.22,.61,.36,1) ${(1.55+Math.abs(l-3)*.08).toFixed(2)}s both}`).join(`
`),s=`${t.turun.lama}s ${t.turun.lengkung} ${t.turun.tunda}s both`;return Aa(a)+Z0(a)+`
${a} .dc-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${b.hitam};font-family:${d.jost};color:${b.gading}}
${a} .dc-latar{position:absolute;inset:0;background:${gr},radial-gradient(80% 50% at 50% 34%,#24201A,${b.hitam} 70%)}
${a} .dc-kepala{position:absolute;left:24px;right:24px;top:max(18px,calc(${Ei} + 16px));text-align:center;font-size:10.5px;font-weight:500;letter-spacing:.42em;text-transform:uppercase;color:${b.emas}}
${a} .dc-panggung{position:absolute;left:0;top:calc(${Ei} + 40px);width:360px;height:470px;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / 170)}
/* kipas: 13 bilah emas dari satu poros (benda satu-satu), mekar di belakang bingkai */
${a} .dc-kipas{position:absolute;left:180px;top:236px;width:0;height:0}
/* divisi 150 (Bolo 22 Nov bag. 45 foto 1: "Ikhlasnya [kipasnya] masih ke crop"): bilah 200 px dari poros x 180 menjangkau
   +-199 px = keluar kanvas 360 di kiri-kanan. Kini 150 px: di 390x844 (kanvas diskala 1,17) ujung terluar masih >= 8 px dari tepi layar; lebar ikut mengecil */
${a} .dc-bilah{position:absolute;left:-11px;bottom:0;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-top:150px solid ${b.emas};transform-origin:50% 100%;transform:rotate(var(--r,0deg))}
${a} .dc-bilah:nth-child(even){border-top-color:${b.emasTua}}
${a} .dc-bilah::after{content:'';position:absolute;left:-1px;top:-150px;width:2px;height:112px;background:linear-gradient(${b.emasMuda},rgba(235,209,143,0))}
${a} .dc-kipas::after{content:'';position:absolute;left:-22px;top:-22px;width:44px;height:44px;border-radius:50%;background:${b.hitam};box-shadow:0 0 0 2px ${b.emas},0 0 0 6px ${b.hitam},0 0 0 7px ${b.emasTua}}
${e}
${n}
/* bingkai bersudut tangga: garis emas ganda + empat sudut berundak */
${a} .dc-bingkai{position:absolute;left:84px;top:150px;width:192px;height:262px;padding:12px;background:${b.hitam};box-shadow:0 0 0 1.5px ${b.emas},0 0 0 7px ${b.hitam},0 0 0 8px ${b.emasTua},0 28px 30px -14px rgba(0,0,0,.9)}
${a} .dc-sudut{position:absolute;width:18px;height:18px;border:1.5px solid ${b.emas};background:${b.hitam}}
${a} .dc-s1{left:-10px;top:-10px;border-right:0;border-bottom:0;box-shadow:5px 5px 0 -3.5px ${b.emas}}
${a} .dc-s2{right:-10px;top:-10px;border-left:0;border-bottom:0;box-shadow:-5px 5px 0 -3.5px ${b.emas}}
${a} .dc-s3{left:-10px;bottom:-10px;border-right:0;border-top:0;box-shadow:5px -5px 0 -3.5px ${b.emas}}
${a} .dc-s4{right:-10px;bottom:-10px;border-left:0;border-top:0;box-shadow:-5px -5px 0 -3.5px ${b.emas}}
${a} .dc-bidang{position:relative;width:100%;height:100%;overflow:hidden;background:#2A2722;box-shadow:inset 0 0 0 1px rgba(205,166,90,.6)}
${a} .dc-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(1) contrast(1.12) brightness(.96)}
${a} .dc-butir{position:absolute;inset:0;background:${Tu};opacity:.16;mix-blend-mode:overlay;pointer-events:none}
${a} .dc-kosong{background:linear-gradient(160deg,#4A453B,#22201C)}
${a} .dc-namawadah{position:absolute;left:20px;right:20px;bottom:max(162px,calc(${Ei} + 150px));text-align:center}
${a} .dc-nama{font-family:${Te};font-size:44px;letter-spacing:.12em;line-height:1;white-space:nowrap;color:${b.emasMuda}}
${a} .dc-tgl{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:8px;font-size:14px;font-weight:500;letter-spacing:.3em;color:${b.gading}}
${a} .dc-tgl::before,${a} .dc-tgl::after{content:'';width:46px;height:8px;background:${hr}}
${a} .dc-kepada{position:absolute;left:24px;right:24px;bottom:max(92px,calc(${Ei} + 82px));text-align:center}
${a} .dc-kecil{font-size:10.5px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:${b.redup}}
${a} .dc-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${b.gading}}
${a} .dc-buka{position:absolute;left:50%;bottom:max(26px,calc(${Ei} + 18px));transform:translateX(-50%);min-height:48px;padding:0 32px;border:1.5px solid ${b.emas};border-radius:0;background:${b.hitam};color:${b.emasMuda};font-family:${d.jost};font-size:12px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:inset 0 0 0 4px ${b.hitam},inset 0 0 0 5px rgba(205,166,90,.5)}
/* BUKAAN: bilah tepi menutup ke tengah satu-satu, lalu seluruh sampul turun ke BAWAH (keyframe sampul hanya 'to') */
@keyframes dc-tutup{to{transform:rotate(0deg) scaleY(.98)}}
${r}
@keyframes dc-turun{to{transform:translate3d(0,${yu}%,0)}}
${a}.kh-membuka .dc-sampul{animation:dc-turun ${s}}
/* HALAMAN PERTAMA: bingkai foto turun dari ATAS dengan tempo sampul (kamera naik; keyframe hanya 'from') */
${a} .dc-hero{background:${b.hitam} ${gr};color:${b.gading};overflow:hidden}
${a} .dc-hero-tepi{position:absolute;top:0;bottom:0;left:10px;right:10px;border-left:1px solid rgba(205,166,90,.35);border-right:1px solid rgba(205,166,90,.35);pointer-events:none}
${a} .dc-hero-turun{position:absolute;left:22px;right:22px;top:calc(var(--tu-layar,720px) * .09);height:calc(var(--tu-layar,720px) * .58)}
${a} .dc-hero-bidang{position:absolute;inset:0;overflow:hidden;box-shadow:0 0 0 1.5px ${b.emas},0 0 0 7px ${b.hitam},0 0 0 8px ${b.emasTua}}
${a} .dc-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block;filter:grayscale(1) contrast(1.12) brightness(.96)}
${a} .dc-hero-garis{position:absolute;left:0;right:0;height:8px;background:${hr}}
${a} .dc-hg1{top:calc(var(--tu-layar,720px) * .70)}
${a} .dc-hg2{bottom:calc(var(--tu-layar,720px) * .05)}
${a} .dc-hero-teks{position:absolute;left:20px;right:20px;top:calc(var(--tu-layar,720px) * .74);text-align:center}
${a} .dc-hero-nama{font-family:${Te};font-size:40px;letter-spacing:.12em;color:${b.emasMuda};white-space:nowrap}
${a} .dc-hero-tgl{margin-top:8px;font-size:15px;letter-spacing:.14em}
/* kipas kecil: 7 bilah dari satu poros */
${a} .dc-kk{position:absolute;width:0;height:0}
${a} .dc-kb{position:absolute;left:-7px;bottom:0;width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-top:44px solid ${b.emas};transform-origin:50% 100%;transform:rotate(var(--r,0deg))}
${a} .dc-kb:nth-child(even){border-top-color:${b.emasTua}}
${a} .dc-kk-hero{left:50%;top:-10px}
${a} .dc-kk-hero::after{content:'';position:absolute;left:-10px;top:-10px;width:20px;height:20px;border-radius:50%;background:${b.hitam};box-shadow:0 0 0 1.5px ${b.emas}}
@keyframes dc-mekar{from{transform:rotate(0deg) scaleY(.4)}}
@keyframes dc-datang{from{transform:translate3d(0,-${wu}px,0)}}
@keyframes dc-garis-kiri{from{transform:translate3d(-100%,0,0)}}
@keyframes dc-garis-kanan{from{transform:translate3d(100%,0,0)}}
${a}.kh-membuka .dc-hero-turun,${a}.kh-membuka .dc-hero-teks{animation:dc-datang ${s}}
${a}.kh-membuka .dc-hg1{animation:dc-garis-kiri 1s cubic-bezier(.22,.61,.36,1) 1.5s both}
${a}.kh-membuka .dc-hg2{animation:dc-garis-kanan 1s cubic-bezier(.22,.61,.36,1) 1.6s both}
${o}
/* BADAN: malam hitam menerus bergaris tegak samar, dua garis emas tegak di tepi layar (menerus, tidak putus di batas) */
${a} .kh-isi{background:${b.hitam} ${gr};color:${b.gading}}
${a} .kh-isi::before{content:'';position:absolute;top:0;bottom:0;left:10px;right:10px;border-left:1px solid rgba(205,166,90,.35);border-right:1px solid rgba(205,166,90,.35);pointer-events:none;z-index:1}
${a} .kh-sek{padding:84px 30px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${b.emas};font-weight:500}
/* tanda kecil di atas judul (sama terus): kipas mini emas */
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:40px;height:20px;margin:0 auto 14px;border-radius:20px 20px 0 0;background:repeating-conic-gradient(from -90deg at 50% 100%,${b.emas} 0 8deg,transparent 8deg 15deg) top/100% 200% no-repeat}
${a} .kh-judul{font-family:${Te};font-size:40px;font-weight:400;letter-spacing:.1em;line-height:1.05;color:${b.emasMuda}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${b.gading}}
${a} .kh-p{font-size:17px;color:${b.gading}}
/* pemisah berat: kipas matahari terbit selebar layar di kepala bagian; bagian ringan = jeda tenang (kipas disembunyikan) */
${a} .dc-berat{position:relative;height:120px;margin:-40px -30px 30px;overflow:hidden;pointer-events:none}
${a} .dc-berat-kipas{position:absolute;left:50%;bottom:10px;width:0;height:0}
/* divisi 150 (Bolo 22 Nov bag. 45: "Kipasnya masih ke crop"): bilah 150 px di kotak setinggi 120 px terpotong di atas
   dan di tepi layar; kini 96 px (jangkau +-96 px dari poros, puncak 96 + 10 < 120) = setengah lingkaran UTUH */
${a} .dc-bb{position:absolute;left:-8px;bottom:0;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:96px solid rgba(205,166,90,.55);transform-origin:50% 100%;transform:rotate(var(--r,0deg))}
${a} .dc-bb:nth-child(even){border-top-color:rgba(140,107,44,.55)}
${a} .dc-berat-tangga{position:absolute;left:0;right:0;bottom:0;height:10px;background:linear-gradient(${b.hitam},${b.hitam}) 50% 0/64px 10px no-repeat,linear-gradient(${b.emas},${b.emas}) 0 0/100% 1.5px no-repeat,${hr};background-position:50% 0,0 0,0 2px}
${a} .dc-ringan .dc-berat{display:none}
/* mempelai: bingkai bersudut tangga (cara tampil 1 = bingkai) */
${a} .dc-tangga{width:min(220px,66%);aspect-ratio:3/4;height:auto!important;margin:14px auto 28px;padding:10px;background:${b.hitam};box-shadow:0 0 0 1.5px ${b.emas},0 0 0 7px ${b.hitam},0 0 0 8px ${b.emasTua},0 26px 30px -18px rgba(0,0,0,.9);overflow:visible!important;position:relative}
${a} .dc-tangga>.kh-foto-isi,${a} .dc-tangga>img{position:relative;width:100%;height:100%;overflow:hidden;filter:grayscale(1) contrast(1.1)}
${a} .dc-tg{position:absolute;width:16px;height:16px;border:1.5px solid ${b.emas};background:${b.hitam}}
${a} .dc-tg1{left:-9px;top:-9px;border-right:0;border-bottom:0;box-shadow:5px 5px 0 -3.5px ${b.emas}}
${a} .dc-tg2{right:-9px;bottom:-9px;border-left:0;border-top:0;box-shadow:-5px -5px 0 -3.5px ${b.emas}}
${a} .kh-nama{font-family:${Te};font-size:36px;font-weight:400;letter-spacing:.1em;color:${b.emasMuda}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${b.emas}}
${a} .kh-ortu,${a} .kh-ortu b{color:${b.gading}}
${a} .kh-ig{font-size:14px;color:${b.emas}}
${a} .kh-acara-kartu{margin-top:24px;padding:26px 20px 22px;border:1px solid ${b.emas};border-radius:0;background:${b.arang};box-shadow:inset 0 0 0 4px ${b.arang},inset 0 0 0 5px rgba(205,166,90,.4)}
${a} .kh-acara-nama{font-family:${Te};font-size:30px;letter-spacing:.1em;color:${b.emasMuda}}
${a} .kh-acara-tgl{font-size:14px;color:${b.emas}}
${a} .kh-btn{border-radius:0;border-color:${b.emas};color:${b.emasMuda};font-weight:500}
${a} .kh-btn-isi{background:${b.emas};border-color:${b.emas};color:${b.hitam}}
${a} .kh-hitung>div{border:1px solid rgba(205,166,90,.55);padding:16px 0 14px;background:${b.arang}}
${a} .kh-hitung b{font-family:${Te};font-size:36px;font-weight:400;color:${b.emasMuda}}
${a} .kh-hitung span{font-size:10.5px;color:${b.emas}}
/* penyela = foto LATAR hitam-putih. Divisi 150 (Bolo 22 Nov bag. 45: "di foto ketiga itu fotonya ke masking guys"):
   topeng pudar atas-bawah dibuang; foto di dalam margin dengan BINGKAI Art Deco buatan kode: garis emas 1,5 px, cincin
   hitam, garis emas tua, lalu di dalam foto siku bertangga emas di empat sudut (dua siku bersusun) */
${a} .tu-fb.tu-fb-penyela{position:relative;width:auto;max-width:none;margin-left:0;margin-right:0;aspect-ratio:4/3;border-radius:0;filter:none;-webkit-mask:none;mask:none;box-shadow:0 0 0 1.5px ${b.emas},0 0 0 6px ${b.hitam},0 0 0 7px ${b.emasTua}}
/* hitam-putih hanya di FOTO (filter di pembungkus ikut memucatkan bingkai emas jadi abu) */
${a} .tu-fb.tu-fb-penyela>*{filter:grayscale(1) contrast(1.08)}
${a} .tu-fb.tu-fb-penyela::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(${b.emasMuda},${b.emasMuda}) 8px 8px/18px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) 8px 8px/1px 18px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) 12px 12px/8px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) 12px 12px/1px 8px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 8px) 8px/18px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 8px) 8px/1px 18px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 12px) 12px/8px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 12px) 12px/1px 8px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) 8px calc(100% - 8px)/18px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) 8px calc(100% - 8px)/1px 18px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) 12px calc(100% - 12px)/8px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) 12px calc(100% - 12px)/1px 8px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 8px) calc(100% - 8px)/18px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 8px) calc(100% - 8px)/1px 18px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 12px) calc(100% - 12px)/8px 1px no-repeat,linear-gradient(${b.emasMuda},${b.emasMuda}) calc(100% - 12px) calc(100% - 12px)/1px 8px no-repeat}
/* galeri = lengkung Deco (puncak setengah lingkaran) bergaris emas, kipas kecil di kakinya (cara tampil 3 = ornamen) */
${a} .kh-galeri{display:grid;grid-template-columns:1fr 1fr;gap:34px 16px;align-items:start}
${a} .kh-galeri>.dc-lengkung{position:relative;width:100%;aspect-ratio:3/4;height:auto!important;border-radius:999px 999px 0 0!important;transform:none!important;box-shadow:0 0 0 1.5px ${b.emas},0 0 0 6px ${b.hitam},0 0 0 7px ${b.emasTua};overflow:visible!important;margin-bottom:22px}
${a} .kh-galeri>.dc-lengkung>.kh-foto-isi,${a} .kh-galeri>.dc-lengkung>img{position:relative;width:100%;height:100%;overflow:hidden;border-radius:999px 999px 0 0;filter:grayscale(1) contrast(1.1)}
${a} .kh-galeri>.dc-lengkung:nth-child(3n+1){grid-column:1 / -1;width:72%;justify-self:center}
${a} .kh-galeri>.dc-lengkung:nth-child(3n+3){margin-top:36px}
${a} .dc-kk-kaki{left:50%;bottom:-12px;transform:rotate(180deg) scale(.6)}
/* penutup = medali bundar bercincin (cara tampil 4 = bingkai) */
${a} .tu-fb.tu-fb-penutup{width:130px;height:130px;border-radius:50%;filter:grayscale(1) contrast(1.1);box-shadow:0 0 0 2px ${b.emas},0 0 0 8px ${b.hitam},0 0 0 9px ${b.emasTua},0 0 0 18px ${b.hitam},0 0 0 19px rgba(205,166,90,.35)}
${a} .kh-rek{border:1px solid ${b.emas};background:${b.arang}}
${a} .kh-f label{color:${b.emas}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${b.emas};border-radius:0;background:rgba(242,235,219,.06);color:${b.gading}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${b.emas};color:${b.gading}}
${a} .kh-uc{border-top:1px solid rgba(205,166,90,.3)}
${a} .kh-uc b{font-size:14px;color:${b.gading}}
${a} .kh-uc span{font-size:14px;color:${b.gading}}
${a} .kh-tutup-nama{font-family:${Te};font-size:42px;letter-spacing:.1em;color:${b.emasMuda}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${b.emas}}
@media (prefers-reduced-motion:reduce){${a} .dc-bilah,${a} .dc-sampul,${a} .dc-hero-garis,${a} .dc-hero-turun,${a} .dc-hero-teks,${a} .dc-kb{animation:none!important}}
`}const il={tema:xu,idAkar:"gelapDeco",aw:"dc",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:Mu,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Lu,sampul:ju,hero:Fu,tirai:a=>Eu(a),sesudah:a=>{Bu(a)}},gs="ilustrasi-coret",Cu="#ilustrasiCoret",nl=Cu,Bi=va,v={kertas:"#FBF8F0",kertas2:"#F3EEE1",garis:"rgba(86,132,190,.20)",margin:"rgba(214,86,72,.42)",tinta:"#1F3560",tintaMuda:"#3E5A8C",stabilo:"#F7D64A",merah:"#D9473A",putih:"#FFFFFF",selotip:"rgba(247,214,74,.78)",selotip2:"rgba(132,186,228,.8)"},ot="'Fredoka','Plus Jakarta Sans','Helvetica Neue',Arial,sans-serif",Du={id:gs,nama:"Coret Foto",keluarga:"ilustrasi",deskripsi:"Foto kalian sobek lalu diselotip di buku kotak-kotak, penuh coretan spidol. Diketuk, selotipnya lepas dan sobekannya terbuka.",palet:{kertas:v.kertas,kertas2:v.putih,tinta:v.tinta,aksen:v.tintaMuda,aksen2:v.merah,lain:{stabilo:v.stabilo}},font:{script:d.sans,serif:d.sans,sans:d.sans,urlStylesheet:null},pembuka:"sobek-selotip",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Buku coretan"),kurasi:"tayang",pratinjau:`tema/pratinjau/${gs}.jpg`},rl=["sampul"],pe={l:296,t:392},It=-9,ti={x:pe.l/2,y:pe.t/2},cs=Math.floor(pe.l/Math.cos(It*Math.PI/180))-2;function _u(a){const t=[];let e=0,n=0;for(;e<=320;){const o=[2.4,7.2,1.2,5.6,3.4,8.1,.8,4.6,6.8,2][n%10];t.push(`${e.toFixed(1)},${(a?o:9-o).toFixed(1)}`),e+=[4.5,7,3,8.5,5,3.5,6][n%7],n+=1}const r=a?"320,9 0,9":"320,0 0,0";return`<svg viewBox="0 0 320 9" preserveAspectRatio="none" aria-hidden="true"><polygon points="${t.join(" ")} ${r}" fill="${v.putih}"/><polyline points="${t.join(" ")}" fill="none" stroke="rgba(31,53,96,.18)" stroke-width=".6"/></svg>`}const Nu=`<svg viewBox="0 0 276 372" aria-hidden="true"><g fill="none" stroke="${v.putih}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<path class="cf-gores" pathLength="1" d="M30 30 l4 14 l14 4 l-14 4 l-4 14 l-4 -14 l-14 -4 l14 -4 z"/>
<path class="cf-gores" pathLength="1" d="M246 50 l3 10 l10 3 l-10 3 l-3 10 l-3 -10 l-10 -3 l10 -3 z"/>
<path class="cf-gores" pathLength="1" d="M226 24 q6 -8 12 0 q6 -8 12 0 q0 10 -12 18 q-12 -8 -12 -18 z"/>
<path class="cf-gores" pathLength="1" d="M18 330 q8 -11 16 0 q8 -11 16 0 q0 13 -16 24 q-16 -11 -16 -24 z"/>
<path class="cf-gores" pathLength="1" d="M214 352 c14 -6 26 -2 40 -12 M226 336 c10 2 18 -2 26 -10"/>
</g></svg>`,Pu=`<svg viewBox="0 0 360 440" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path class="cf-gores cf-g1" pathLength="1" d="M258 -6 c-30 -4 -66 6 -76 30 c-8 20 18 34 34 18 c14 -14 -6 -30 -24 -18" stroke="${v.tinta}" stroke-width="2.4"/>
<path class="cf-gores cf-g2" pathLength="1" d="M10 214 q6 -9 12 0 q6 -9 12 0 q0 10 -12 18 q-12 -8 -12 -18 z" stroke="${v.merah}" stroke-width="2.6"/>
<path class="cf-gores cf-g3" pathLength="1" d="M8 262 q4 -6 8 0 q4 -6 8 0 q0 7 -8 12 q-8 -5 -8 -12 z" stroke="${v.merah}" stroke-width="2.2"/>
<path class="cf-gores cf-g4" pathLength="1" d="M338 300 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3 z" stroke="${v.tinta}" stroke-width="2.4"/>
<path class="cf-gores cf-g5" pathLength="1" d="M18 404 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" stroke="${v.tinta}" stroke-width="2.2"/>
<path class="cf-gores cf-g6" pathLength="1" d="M344 120 c6 10 6 22 -2 32 M352 128 c2 6 2 12 -2 18" stroke="${v.tinta}" stroke-width="2.2"/>
</g></svg>`,Gu=`<svg viewBox="0 0 120 80" aria-hidden="true"><path class="cf-gores cf-g0" pathLength="1" d="M70 6 C30 0 4 18 8 42 C12 68 66 80 98 62 C122 48 116 16 82 8 C66 4 50 6 40 10" fill="none" stroke="${v.merah}" stroke-width="3" stroke-linecap="round"/></svg>`,ol=`<svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path class="cf-gores cf-sb" pathLength="1" d="M8 24 C80 14 200 30 292 18" fill="none" stroke="${v.stabilo}" stroke-width="22" stroke-linecap="round" opacity=".85"/></svg>`,ms='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 l2.6 7.4 l7.4 2.6 l-7.4 2.6 l-2.6 7.4 l-2.6 -7.4 l-7.4 -2.6 l7.4 -2.6 z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',Ku=`<svg viewBox="0 0 90 70" aria-hidden="true"><g fill="none" stroke="${v.tinta}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path class="cf-gores" pathLength="1" d="M84 64 C70 30 44 14 10 12"/><path class="cf-gores" pathLength="1" d="M22 2 L8 12 L22 22"/></g></svg>`;function bs(a,t){return i("div",{class:`cf-belah cf-belah-${a}`},i("div",{class:"cf-cetak-isi"},i("div",{class:"cf-bidang"},t??i("div",{class:"cf-foto cf-kosong"})),i("i",{class:"cf-coret-foto","aria-hidden":"true"})),i("i",{class:`cf-gerigi cf-gerigi-${a}`,"aria-hidden":"true"}))}function Hu(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"cf-tamu"})??(p?i("p",{class:"cf-tamu"},p):null),{sel:u}=pa(a,rl,void 0,!0),h=bs("atas",u[0]?La(a,u[0],"cf-foto"):null),g=bs("bawah",u[0]?La(a,u[0],"cf-foto"):null);for(const c of[h,g])c.querySelector(".cf-coret-foto").append(t.svg(Nu)),c.querySelector(".cf-gerigi").append(t.svg(_u(c===h)));return i("div",{class:"cf-sampul"},i("div",{class:"cf-kertas","aria-hidden":"true"}),i("p",{class:"cf-kepala"},e.judul),i("div",{class:"cf-panggung"},i("div",{class:"cf-cetak"},h,g,i("i",{class:"cf-selotip cf-st1","aria-hidden":"true"}),i("i",{class:"cf-selotip cf-st2","aria-hidden":"true"})),i("i",{class:"cf-coret-kertas","aria-hidden":"true"},t.svg(Pu)),i("div",{class:"cf-tglwadah"},i("i",{class:"cf-lingkar","aria-hidden":"true"},t.svg(Gu)),o?i("p",{class:"cf-tgl"},i("b",{},o.tgl),i("span",{},`${o.bln} . ${o.tahun}`)):i("p",{class:"cf-tgl"},i("b",{},"&")))),i("div",{class:"cf-namawadah"},i("i",{class:"cf-stabilo","aria-hidden":"true"},t.svg(ol)),a.paskan(i("p",{class:"cf-nama"},`${n} & ${r}`),24)),i("div",{class:"cf-kepada"},i("p",{class:"cf-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"cf-buka"},e.teksTombol)))}function Iu(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto cf-spidol ${e}`,"data-cf-foto":"spidol"},a):i("div",{class:`kh-foto cf-tempel ${e}`,"data-cf-foto":"tempel"},a,i("i",{class:"cf-st cf-st-a","aria-hidden":"true"}),i("i",{class:"cf-st cf-st-b","aria-hidden":"true"}))}function Su(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,rl,void 0,!0),s=o?za(a,o,"cf-hero-foto",!0):null;return i("section",{class:"kh-hero cf-hero"},i("div",{class:"cf-hero-kertas","aria-hidden":"true"}),i("div",{class:"cf-hero-tempel"},i("div",{class:"cf-hero-bidang"},s??i("div",{class:"cf-hero-foto cf-kosong"})),i("i",{class:"cf-selotip cf-hst1","aria-hidden":"true"}),i("i",{class:"cf-selotip cf-hst2","aria-hidden":"true"})),i("i",{class:"cf-hero-panah","aria-hidden":"true"},t.svg(Ku)),i("i",{class:"cf-hero-bintang cf-hb1","aria-hidden":"true"},t.svg(ms)),i("i",{class:"cf-hero-bintang cf-hb2","aria-hidden":"true"},t.svg(ms)),i("div",{class:"cf-hero-teks"},i("i",{class:"cf-stabilo cf-hero-stabilo","aria-hidden":"true"},t.svg(ol)),a.paskan(i("p",{class:"cf-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"cf-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function cr(a,t=!1){const e=t?"rgba(86,132,190,.11)":v.garis;return`linear-gradient(90deg,transparent 0 30px,${v.margin} 30px 31.5px,transparent 31.5px),repeating-linear-gradient(0deg,${e} 0 1px,transparent 1px 22px),repeating-linear-gradient(90deg,${e} 0 1px,transparent 1px 22px),${a}`}function Ru(a){const n=ti.x-500;return`${a} .cf-belah{position:absolute;left:${n}px;width:1000px;height:600px;overflow:hidden;pointer-events:none}
${a} .cf-belah-atas{top:${ti.y-600}px;transform-origin:${1e3/2}px 600px;transform:rotate(${It}deg)}
${a} .cf-belah-bawah{top:${ti.y}px;transform-origin:${1e3/2}px 0;transform:rotate(${It}deg)}
${a} .cf-cetak-isi{position:absolute;left:${-n}px;width:${pe.l}px;height:${pe.t}px;padding:10px;background:${v.putih};box-shadow:0 2px 2px rgba(31,53,96,.18),0 22px 26px -18px rgba(31,53,96,.55);transform-origin:${ti.x}px ${ti.y}px;transform:rotate(${-It}deg)}
${a} .cf-belah-atas .cf-cetak-isi{top:${600-ti.y}px}
${a} .cf-belah-bawah .cf-cetak-isi{top:-196px}
${a} .cf-gerigi{position:absolute;left:${1e3/2-cs/2}px;width:${cs}px;height:9px}
${a} .cf-gerigi svg{display:block;width:100%;height:100%}
${a} .cf-gerigi-atas{top:593px}
${a} .cf-gerigi-bawah{top:-2px}`}const Uu=[0,1,2,3,4,5,6].map(a=>`${nl} .cf-g${a}{animation:cf-gores .7s cubic-bezier(.22,.61,.36,1) ${(.35+a*.16).toFixed(2)}s both}`).join(`
`);function Zu(){const a=nl;return Aa(a)+Fa(a)+Ru(a)+`
${a} .cf-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${v.kertas};font-family:${d.sans};color:${v.tinta}}
${a} .cf-kertas{position:absolute;inset:0;background:${cr(`linear-gradient(180deg,${v.kertas},${v.kertas2})`)}}
${a} .cf-kepala{position:absolute;left:50%;top:max(18px,calc(${Bi} + 16px));transform:translateX(-50%) rotate(-2deg);padding:5px 16px 4px;background:${v.selotip};color:${v.tinta};font-family:${ot};font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap}
/* panggung 360x440 menyusut di layar pendek (P = kanvas terbuang per sisi; --tu-pangkas = padanan angkanya) */
${a} .cf-panggung{position:absolute;left:0;top:calc(${Bi} + 56px);width:360px;height:440px;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / 240)}
${a} .cf-cetak{position:absolute;left:32px;top:16px;width:${pe.l}px;height:${pe.t}px;transform:rotate(-2.2deg)}
${a} .cf-bidang{position:relative;width:100%;height:100%;overflow:hidden;background:#C9D3C4}
${a} .cf-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .cf-kosong{background:repeating-linear-gradient(135deg,#E6E1D4 0 10px,#DAD3C3 10px 20px)}
${a} .cf-coret-foto{position:absolute;left:10px;top:10px;width:${pe.l-20}px;height:${pe.t-20}px;z-index:2;filter:drop-shadow(0 1px 1.5px rgba(10,20,40,.55))}
${a} .cf-coret-foto svg,${a} .cf-coret-kertas svg,${a} .cf-lingkar svg,${a} .cf-stabilo svg,${a} .cf-hero-panah svg,${a} .cf-hero-bintang svg{display:block;width:100%;height:100%;overflow:visible}
/* selotip menyatukan sobekan (dua potong, ujung bergerigi) */
${a} .cf-selotip{position:absolute;z-index:4;width:70px;height:24px;background:${v.selotip};box-shadow:0 1px 2px rgba(31,53,96,.18)}
${a} .cf-selotip::before,${a} .cf-selotip::after{content:'';position:absolute;top:0;width:4px;height:100%;background:linear-gradient(135deg,transparent 2px,${v.selotip} 2px) 0 0/4px 4px}
${a} .cf-selotip::before{left:-4px}
${a} .cf-selotip::after{right:-4px;transform:scaleX(-1)}
${a} .cf-st1{left:44px;top:196px;transform:rotate(-96deg)}
${a} .cf-st2{left:196px;top:172px;transform:rotate(-82deg);background:${v.selotip2}}
${a} .cf-st2::before,${a} .cf-st2::after{background:linear-gradient(135deg,transparent 2px,${v.selotip2} 2px) 0 0/4px 4px}
${a} .cf-coret-kertas{position:absolute;inset:0;z-index:5;pointer-events:none}
${a} .cf-tglwadah{position:absolute;right:-4px;top:-18px;z-index:6;width:112px;height:76px;transform:rotate(7deg)}
${a} .cf-tglwadah::before{content:'';position:absolute;left:10px;top:8px;right:10px;bottom:8px;border-radius:50%;background:${v.kertas};box-shadow:0 3px 6px -2px rgba(31,53,96,.35)}
${a} .cf-lingkar{position:absolute;inset:0}
${a} .cf-tgl{position:absolute;left:0;right:0;top:15px;text-align:center;line-height:1;color:${v.merah}}
${a} .cf-tgl b{display:block;font-family:${ot};font-size:26px;font-weight:600}
${a} .cf-tgl span{display:block;margin-top:2px;font-family:${ot};font-size:11px;font-weight:600;letter-spacing:.08em;white-space:nowrap;text-transform:uppercase}
${a} .cf-namawadah{position:absolute;left:18px;right:18px;bottom:max(170px,calc(${Bi} + 156px));text-align:center}
${a} .cf-stabilo{position:absolute;left:8%;right:8%;bottom:-4px;height:28px}
${a} .cf-nama{position:relative;font-family:${ot};font-size:40px;font-weight:600;line-height:1.05;white-space:nowrap;color:${v.tinta}}
${a} .cf-kepada{position:absolute;left:24px;right:24px;bottom:max(96px,calc(${Bi} + 84px));text-align:center}
${a} .cf-kecil{font-size:10.5px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:${v.tintaMuda}}
${a} .cf-tamu{margin-top:3px;font-family:${ot};font-size:21px;font-weight:500;line-height:1.2;color:${v.tinta}}
${a} .cf-buka{position:absolute;left:50%;bottom:max(28px,calc(${Bi} + 18px));transform:translateX(-50%);min-height:48px;padding:0 30px;border:0;border-radius:999px;background:${v.tinta};color:${v.putih};font-family:${ot};font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 3px 0 ${v.stabilo},0 12px 18px -10px rgba(31,53,96,.7)}
/* HALAMAN PERTAMA: kertas yang sama, stiker foto LAIN berselotip, panah + bintang coretan, nama di atas stabilo */
${a} .cf-hero{background:${v.kertas};color:${v.tinta};overflow:hidden}
${a} .cf-hero-kertas{position:absolute;inset:0;background:${cr(`linear-gradient(180deg,${v.kertas},${v.kertas2})`)}}
${a} .cf-hero-tempel{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .09);width:min(250px,calc((var(--tu-layar,720px) * .54) * .78));transform:translateX(-50%) rotate(3deg);padding:11px 11px 34px;background:${v.putih};box-shadow:0 2px 2px rgba(31,53,96,.16),0 26px 30px -18px rgba(31,53,96,.6)}
${a} .cf-hero-bidang{position:relative;aspect-ratio:4/5;overflow:hidden;background:#C9D3C4}
${a} .cf-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .cf-hst1{left:-24px;top:10px;transform:rotate(-38deg)}
${a} .cf-hst2{right:-24px;bottom:22px;transform:rotate(-34deg);background:${v.selotip2}}
${a} .cf-hst2::before,${a} .cf-hst2::after{background:linear-gradient(135deg,transparent 2px,${v.selotip2} 2px) 0 0/4px 4px}
${a} .cf-hero-panah{position:absolute;right:14px;top:calc(var(--tu-layar,720px) * .5);width:76px;height:60px;transform:rotate(-8deg)}
${a} .cf-hero-bintang{position:absolute;width:26px;height:26px;color:${v.tinta}}
${a} .cf-hb1{left:22px;top:calc(var(--tu-layar,720px) * .07)}
${a} .cf-hb2{left:40px;top:calc(var(--tu-layar,720px) * .5);width:18px;height:18px;color:${v.merah}}
${a} .cf-hero-teks{position:absolute;left:20px;right:20px;bottom:calc(var(--tu-layar,720px) * .08);text-align:center}
${a} .cf-hero-stabilo{bottom:34px}
${a} .cf-hero-nama{position:relative;font-family:${ot};font-size:36px;font-weight:600;line-height:1.1;white-space:nowrap;color:${v.tinta}}
${a} .cf-hero-tgl{margin-top:10px;font-family:${ot};font-size:17px;font-weight:600;letter-spacing:.14em;color:${v.merah}}
/* garis spidol digambar satu-satu saat sampul tampil (stroke-dashoffset, sekali) */
${a} .cf-gores{stroke-dasharray:1;stroke-dashoffset:0}
@keyframes cf-gores{from{stroke-dashoffset:1}}
${a} .cf-coret-foto .cf-gores{animation:cf-gores .9s cubic-bezier(.22,.61,.36,1) .5s both}
${Uu}
${a} .cf-namawadah .cf-sb{animation:cf-gores .8s cubic-bezier(.22,.61,.36,1) 1.1s both}
/* ayun pelan: bintang + hati di kertas berdenyut kecil (transform, 7 dtk) */
@keyframes cf-ayun{0%,100%{transform:none}50%{transform:translate3d(0,-3px,0) rotate(1.2deg)}}
${a} .cf-coret-kertas svg{animation:cf-ayun 7s ease-in-out 2s infinite}
/* BUKAAN sobekan dibuka: selotip terpental, belahan atas terbang kiri-atas, belahan bawah jatuh kanan-bawah */
@keyframes cf-st1-lepas{from{transform:rotate(-96deg)}to{transform:translate3d(-90px,-620px,0) rotate(-170deg)}}
@keyframes cf-st2-lepas{from{transform:rotate(-82deg)}to{transform:translate3d(110px,-640px,0) rotate(-10deg)}}
${a}.kh-membuka .cf-st1{animation:cf-st1-lepas .75s cubic-bezier(.4,.1,.7,.5) .04s both}
${a}.kh-membuka .cf-st2{animation:cf-st2-lepas .75s cubic-bezier(.4,.1,.7,.5) .12s both}
@keyframes cf-belah-atas{0%{transform:rotate(${It}deg)}22%{transform:translate3d(-8px,-12px,0) rotate(${It-4}deg)}100%{transform:translate3d(-300px,-700px,0) rotate(${It-28}deg)}}
@keyframes cf-belah-bawah{0%{transform:rotate(${It}deg)}22%{transform:translate3d(8px,12px,0) rotate(${It+3}deg)}100%{transform:translate3d(260px,820px,0) rotate(${It+22}deg)}}
${a}.kh-membuka .cf-belah-atas{animation:cf-belah-atas 1.2s cubic-bezier(.45,.05,.7,.4) .3s both}
${a}.kh-membuka .cf-belah-bawah{animation:cf-belah-bawah 1.2s cubic-bezier(.45,.05,.7,.4) .38s both}
@keyframes cf-turun{to{transform:translate3d(0,820px,0)}}
@keyframes cf-tgl-turun{from{transform:rotate(7deg)}to{transform:translate3d(60px,860px,0) rotate(30deg)}}
${a}.kh-membuka .cf-coret-kertas{animation:cf-turun .95s cubic-bezier(.55,.02,.78,.32) .2s both}
${a}.kh-membuka .cf-tglwadah{animation:cf-tgl-turun 1s cubic-bezier(.55,.02,.78,.32) .1s both}
${a}.kh-membuka .cf-namawadah,${a}.kh-membuka .cf-kepada{animation:cf-turun .85s cubic-bezier(.55,.02,.78,.32) .04s both}
@keyframes cf-kepala-naik{from{transform:translateX(-50%) rotate(-2deg)}to{transform:translate3d(-50%,-200px,0) rotate(-14deg)}}
${a}.kh-membuka .cf-kepala{animation:cf-kepala-naik .8s cubic-bezier(.55,.02,.78,.32) .1s both}
@keyframes cf-buka-turun{from{transform:translateX(-50%)}to{transform:translate3d(-50%,460px,0)}}
${a}.kh-membuka .cf-buka{animation:cf-buka-turun .85s cubic-bezier(.55,.02,.78,.32) .04s both}
/* kertas sampul = kertas halaman pertama (sama persis), ditukar diam-diam sesudah belahan pergi */
@keyframes cf-tukar{0%,99%{visibility:visible}100%{visibility:hidden}}
${a}.kh-membuka .cf-sampul{background:transparent}
${a}.kh-membuka .cf-kertas{animation:cf-tukar 1s linear both}
/* HALAMAN PERTAMA masuk satu-satu: stiker foto dari kanan-atas, selotip ditekan, panah + bintang, nama naik */
@keyframes cf-tempel-masuk{from{transform:translateX(-50%) translate3d(360px,-260px,0) rotate(24deg)}to{transform:translateX(-50%) rotate(3deg)}}
${a}.kh-membuka .cf-hero-tempel{animation:cf-tempel-masuk 1.15s cubic-bezier(.22,.61,.36,1) .95s both}
@keyframes cf-tekan{from{opacity:0;transform:var(--cf-d) scale(1.35)}to{opacity:1;transform:var(--cf-d)}}
${a} .cf-hst1{--cf-d:rotate(-38deg)}
${a} .cf-hst2{--cf-d:rotate(-34deg)}
${a}.kh-membuka .cf-hst1{animation:cf-tekan .45s cubic-bezier(.22,.61,.36,1) 1.9s both}
${a}.kh-membuka .cf-hst2{animation:cf-tekan .45s cubic-bezier(.22,.61,.36,1) 2s both}
@keyframes cf-teks-naik{from{transform:translate3d(0,260px,0)}}
${a}.kh-membuka .cf-hero-teks{animation:cf-teks-naik 1.05s cubic-bezier(.22,.61,.36,1) 1.1s both}
@keyframes cf-pop{from{opacity:0;transform:scale(.4) rotate(-20deg)}}
${a}.kh-membuka .cf-hero-panah{animation:cf-pop .6s cubic-bezier(.3,1.3,.5,1) 1.7s both}
${a}.kh-membuka .cf-hb1{animation:cf-pop .55s cubic-bezier(.3,1.3,.5,1) 1.6s both}
${a}.kh-membuka .cf-hb2{animation:cf-pop .55s cubic-bezier(.3,1.3,.5,1) 1.8s both}
/* BADAN: kertas kotak-kotak menerus, bintang coretan sebagai tanda kecil, judul distabilo */
${a} .kh-isi{background:${cr(`linear-gradient(180deg,${v.kertas},${v.kertas2} 35%,${v.kertas} 60%,#F6F0E2 85%,${v.kertas})`,!0)};background-attachment:local;color:${v.tinta}}
${a} .kh-sek{padding:76px 26px 62px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${v.tintaMuda};font-weight:600}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:12px;height:12px;margin:0 auto 16px;border:2.4px solid ${v.merah};border-radius:2px 5px 2px 5px;transform:rotate(45deg)}
${a} .kh-judul{display:inline-block;padding:0 8px;font-family:${ot};font-size:36px;font-weight:600;line-height:1.15;color:${v.tinta};background:linear-gradient(176deg,transparent 52%,rgba(247,214,74,.8) 52% 86%,transparent 86%)}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.sans};font-size:18px;line-height:1.65;font-style:italic;color:${v.tinta}}
${a} .kh-p{font-size:17px;color:${v.tinta}}
/* mempelai: cetak berselotip miring (cara tampil pertama) */
${a} .cf-tempel{width:min(220px,66%);aspect-ratio:4/5;height:auto!important;margin-left:auto;margin-right:auto;border:10px solid ${v.putih};border-bottom-width:28px;box-shadow:0 2px 2px rgba(31,53,96,.16),0 20px 26px -16px rgba(31,53,96,.55);overflow:visible!important;margin-top:28px}
${a} .cf-tempel>.kh-foto-isi,${a} .cf-tempel>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .cf-st{position:absolute;z-index:3;width:62px;height:20px;background:${v.selotip}}
${a} .cf-st-a{left:-26px;top:-4px;transform:rotate(-40deg)}
${a} .cf-st-b{right:-26px;bottom:-2px;transform:rotate(-40deg);background:${v.selotip2}}
${a} .kh-orang .cf-tempel{transform:rotate(-2.5deg)}
${a} .kh-orang:nth-of-type(2n) .cf-tempel{transform:rotate(2.5deg)}
${a} .kh-nama{font-family:${ot};font-size:34px;font-weight:600;color:${v.tinta}}
${a} .kh-nama.kh-panjang{font-size:28px}
${a} .kh-dan{font-family:${ot};font-size:34px;font-weight:600;color:${v.merah}}
${a} .kh-ortu,${a} .kh-ortu b{color:${v.tinta}}
${a} .kh-ig{font-size:14px;color:${v.tintaMuda}}
/* kartu = kertas putih bergaris tepi tangan + bayang stabilo (kartu rapi di atas latar menerus) */
${a} .kh-acara-kartu,${a} .kh-rek{border:2.5px solid ${v.tinta};border-radius:255px 14px 225px 14px/14px 225px 14px 255px;background:${v.putih};color:${v.tinta};box-shadow:5px 6px 0 ${v.stabilo}}
${a} .kh-acara-kartu *,${a} .kh-rek *{color:${v.tinta}}
${a} .kh-acara-nama{font-family:${ot};font-size:28px;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${v.merah}!important}
${a} .kh-btn{border-radius:999px;border:2px solid ${v.tinta};color:${v.tinta};font-weight:600}
${a} .kh-btn-isi{background:${v.tinta};border-color:${v.tinta};color:${v.putih}}
${a} .kh-acara-kartu .kh-btn-isi,${a} .kh-rek .kh-btn-isi{color:${v.putih}}
${a} .kh-hitung>div{border:2px solid ${v.tinta};border-radius:14px 30px 12px 26px/26px 12px 30px 14px;background:${v.putih};color:${v.tinta}}
${a} .kh-hitung b{font-family:${ot};font-size:32px;font-weight:600;color:${v.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${v.merah}}
/* penyela = foto selebar layar bertepi sobek (cara tampil kedua: foto sebagai latar) */
${a} .tu-fb.tu-fb-penyela{position:relative;width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0}
${a} .tu-fb.tu-fb-penyela::before,${a} .tu-fb.tu-fb-penyela::after{content:'';position:absolute;left:0;right:0;z-index:3;height:10px;pointer-events:none;background:linear-gradient(-45deg,transparent 6px,${v.kertas} 6px) 0 0/12px 10px,linear-gradient(45deg,transparent 6px,${v.kertas} 6px) 0 0/12px 10px}
${a} .tu-fb.tu-fb-penyela::before{top:-1px}
${a} .tu-fb.tu-fb-penyela::after{bottom:-1px;transform:scaleY(-1)}
/* galeri = petak berbingkai garis spidol (cara tampil ketiga), tata zigzag mesin */
${a} .cf-spidol{border:3px solid ${v.tinta};border-radius:255px 15px 225px 15px/15px 225px 15px 255px;padding:5px;background:${v.putih}}
${a} .cf-spidol>.kh-foto-isi,${a} .cf-spidol>img{border-radius:240px 12px 210px 12px/12px 210px 12px 240px;overflow:hidden}
${a} .tu-fb.tu-fb-penutup{width:128px;height:156px;border-radius:0;border:8px solid ${v.putih};border-bottom-width:22px;box-shadow:0 14px 20px -14px rgba(31,53,96,.6);transform:rotate(-3deg)}
${a} .kh-f label{color:${v.tintaMuda}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:2px solid ${v.tinta};border-radius:10px;background:${v.putih};color:${v.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border:2px solid ${v.tinta};border-radius:10px;color:${v.tinta}}
${a} .kh-uc{border-top:1.5px dashed rgba(31,53,96,.35)}
${a} .kh-uc b{font-size:14px;color:${v.tinta}}
${a} .kh-uc span{font-size:14px;color:${v.tintaMuda}}
${a} .kh-tutup-nama{font-family:${ot};font-size:40px;font-weight:600;color:${v.tinta}}
${a} .kh-isi .tu-video-bingkai{background:${v.tinta};color:${v.putih}}
${a} .kh-isi .tu-video-sampul{background:radial-gradient(120% 95% at 50% 18%,${v.tintaMuda},${v.tinta} 70%);color:${v.putih}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${v.tintaMuda}}
@media (prefers-reduced-motion:reduce){${a} .cf-gores,${a} .cf-coret-kertas svg,${a} .cf-belah,${a} .cf-selotip,${a} .cf-hero-tempel,${a} .cf-hero-teks{animation:none!important}}
`}const Ou={tema:Du,idAkar:"ilustrasiCoret",aw:"cf",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:Iu,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Zu,sampul:Hu,hero:Su},$s="rustic-peta",Vu="#rusticPeta",Qu=Vu,ln=va,m={kertas:"#EEE0BF",kertasTua:"#E2CFA4",kertasGelap:"#D3BC8C",tinta:"#4A3523",tintaMuda:"#7A5E40",bata:"#B4472F",sawah:"#A7B472",sawahTua:"#7F8E4E",pohon:"#6F8549",pohonMuda:"#8DA35D",sungai:"#8EB4AA",sungaiMuda:"#B7D1C6",jalan:"#D8C292",goni:"#8C6F4D",goniTua:"#6E5539",putih:"#FBF6EA",atap:"#A45A3A"},mr="'Special Elite','Courier New',monospace",Yu={id:$s,nama:"Peta Kampung",keluarga:"rustic",deskripsi:"Peta kampung terlipat tiga: dua jalan dari rumah kalian bertemu di tempat acara. Diketuk, petanya dilipat dan lembar titik acaranya diletakkan.",palet:{kertas:m.kertas,kertas2:m.putih,tinta:m.tinta,aksen:m.tintaMuda,aksen2:m.bata,lain:{sawah:m.sawah}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"peta-dilipat",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Peta kampung"),kurasi:"tayang",pratinjau:`tema/pratinjau/${$s}.jpg`},sl=["sampul","wanita","pria"],ci={l:330,t:468},Ge=ci.l/3,pt={acara:[165,150],wanita:[56,338],pria:[276,330]};function Qa(a,t,e,n,r=0){const o=Array.from({length:Math.floor(n/6)},(s,p)=>`<line x1="${a+3}" y1="${t+4+p*6}" x2="${a+e-3}" y2="${t+4+p*6}" stroke="${m.sawahTua}" stroke-width=".8" stroke-opacity=".55"/>`).join("");return`<g transform="rotate(${r} ${a+e/2} ${t+n/2})"><rect x="${a}" y="${t}" width="${e}" height="${n}" rx="1.5" fill="${m.sawah}" stroke="${m.sawahTua}" stroke-width="1"/>${o}</g>`}function Za(a,t,e=1){return`<g transform="translate(${a} ${t}) scale(${e})"><ellipse cx="2" cy="9" rx="11" ry="3.5" fill="${m.tinta}" fill-opacity=".14"/><circle cx="-5" cy="1" r="6.5" fill="${m.pohon}"/><circle cx="5" cy="0" r="7" fill="${m.pohonMuda}"/><circle cx="0" cy="-6" r="6.5" fill="${m.pohon}"/><circle cx="2" cy="-7.5" r="2.4" fill="#A9BC79" fill-opacity=".7"/></g>`}function Gt(a,t,e=1){return`<g transform="translate(${a} ${t}) scale(${e})"><rect x="-11" y="-2" width="22" height="13" fill="${m.putih}" stroke="${m.tinta}" stroke-width="1"/><path d="M-14 -1 L0 -12 L14 -1 Z" fill="${m.atap}" stroke="${m.tinta}" stroke-width="1" stroke-linejoin="round"/><rect x="-3" y="3" width="6" height="8" fill="${m.tintaMuda}"/></g>`}const Xu=`<g transform="translate(290 46)"><circle r="17" fill="none" stroke="${m.tinta}" stroke-width="1"/><g stroke="${m.tinta}" stroke-width="1"><path d="M0 -17 V-13 M0 17 V13 M-17 0 H-13 M17 0 H13"/></g><text y="-28" text-anchor="middle" font-family="Georgia,serif" font-size="10" fill="${m.tinta}">U</text></g>`,Wu=`<svg viewBox="-25 -25 50 50" aria-hidden="true"><path d="M0 -24 L5 0 L0 24 L-5 0 Z" fill="${m.tinta}"/><path d="M-24 0 L0 -4.5 L24 0 L0 4.5 Z" fill="${m.tintaMuda}"/><path d="M0 -24 L5 0 L-5 0 Z" fill="${m.bata}"/><circle r="2.2" fill="${m.putih}" stroke="${m.tinta}" stroke-width=".8"/></svg>`,xs=[290,46],fs="M-10 262 C40 250 70 214 120 222 C170 230 196 272 246 262 C286 254 304 226 342 222",pl=[pt.wanita,[70,300],[112,268],[128,236],[142,206],[152,180],pt.acara],ll=[pt.pria,[262,296],[226,274],[210,240],[196,210],[184,182],pt.acara],dl=a=>`M${a[0][0]} ${a[0][1]} C${a[1][0]} ${a[1][1]} ${a[2][0]} ${a[2][1]} ${a[3][0]} ${a[3][1]} C${a[4][0]} ${a[4][1]} ${a[5][0]} ${a[5][1]} ${a[6][0]} ${a[6][1]}`;function ys(a){let t=0;for(const e of[0,3]){let[n,r]=a[e];for(let o=1;o<=48;o+=1){const s=o/48,p=1-s,l=p*p*p*a[e][0]+3*p*p*s*a[e+1][0]+3*p*s*s*a[e+2][0]+s*s*s*a[e+3][0],u=p*p*p*a[e][1]+3*p*p*s*a[e+1][1]+3*p*s*s*a[e+2][1]+s*s*s*a[e+3][1];t+=Math.hypot(l-n,u-r),n=l,r=u}}return Math.ceil(t)+2}const dn=dl(pl),un=dl(ll),ws=(a,t)=>`<path class="pz-tutup" d="${a}" fill="none" stroke="${m.jalan}" stroke-width="4.2" stroke-dasharray="${t} ${t}" stroke-dashoffset="-${t}"/>`,Ju=`<path d="${fs}" fill="none" stroke="${m.sungai}" stroke-width="15" stroke-linecap="round"/><path d="${fs}" fill="none" stroke="${m.sungaiMuda}" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 9"/>
<path d="${dn}" fill="none" stroke="${m.tintaMuda}" stroke-width="9" stroke-linecap="round" stroke-opacity=".5"/><path d="${dn}" fill="none" stroke="${m.jalan}" stroke-width="7" stroke-linecap="round"/>
<path d="${un}" fill="none" stroke="${m.tintaMuda}" stroke-width="9" stroke-linecap="round" stroke-opacity=".5"/><path d="${un}" fill="none" stroke="${m.jalan}" stroke-width="7" stroke-linecap="round"/>
<path class="pz-rute" d="${dn}" fill="none" stroke="${m.bata}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 6"/><path class="pz-rute" d="${un}" fill="none" stroke="${m.bata}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 6"/>${ws(dn,ys(pl))}${ws(un,ys(ll))}`,qu=[[118,247,-58],[218,252,52]].map(([a,t,e])=>`<g transform="translate(${a} ${t}) rotate(${e})"><rect x="-12" y="-6" width="24" height="12" fill="${m.kertasTua}" stroke="${m.tinta}" stroke-width="1"/><line x1="-12" y1="-6" x2="12" y2="-6" stroke="${m.tinta}" stroke-width="2"/><line x1="-12" y1="6" x2="12" y2="6" stroke="${m.tinta}" stroke-width="2"/></g>`).join(""),ak=[[Qa(14,22,40,26,-4),Qa(58,30,36,30,3),Qa(16,56,34,34,2),Qa(54,70,44,22,-2),Qa(12,382,44,26,3),Qa(60,392,40,30,-3),Qa(20,430,70,22,-2),Za(30,140),Za(48,160,.9),Za(18,176,1.1),Za(86,128,.8),Za(96,300,.8),Gt(30,312,.85),Gt(86,360,.8),Gt(pt.wanita[0],pt.wanita[1]+4,1.15)].join(""),[Za(126,96,1.2),Za(206,102,1.1),Za(140,66,.9),Za(190,58,.85),Qa(124,316,32,26,-3),Qa(160,322,40,22,2),Qa(130,346,66,24,1),Gt(148,404,.8),Gt(182,412,.8),Za(126,392,.8),Za(206,398,.9)].join(""),[Xu,Qa(236,92,40,30,2),Qa(282,100,38,26,-3),Qa(240,126,76,22,1),Za(252,178,1),Za(296,168,.9),Za(314,190,1.1),Za(238,300,.8),Gt(302,296,.85),Gt(246,372,.8),Gt(pt.pria[0],pt.pria[1]+4,1.15),Qa(268,396,50,28,-2),Qa(250,432,64,24,2)].join("")];function tk(a){return`<svg viewBox="${(a*Ge).toFixed(2)} 0 ${Ge.toFixed(2)} ${ci.t}" preserveAspectRatio="none" aria-hidden="true">${Ju}${qu}${ak[a]}</svg>`}const ul=`<svg viewBox="0 0 26 44" aria-hidden="true"><path d="M13 22 L13 43" stroke="#5A4A3A" stroke-width="2.2" stroke-linecap="round"/><circle cx="13" cy="12" r="11" fill="${m.bata}"/><circle cx="9.5" cy="8.5" r="3.5" fill="#E88A72"/></svg>`;function kl(a,t=26){const e=[];for(let n=0;n<t*2;n+=1){const r=Math.PI*n/t,o=n%2?a-4:a;e.push(`${(50+o*Math.cos(r)).toFixed(2)},${(50+o*Math.sin(r)).toFixed(2)}`)}return`<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${e.join(" ")}" fill="${m.putih}"/><circle cx="50" cy="50" r="${a-9}" fill="none" stroke="${m.bata}" stroke-width="1.2" stroke-dasharray="2 2.5"/></svg>`}const ek=`<svg viewBox="0 0 360 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<path d="M-20 640 C60 600 90 560 110 520 C150 440 230 470 380 420" fill="none" stroke="${m.sungai}" stroke-width="34" stroke-linecap="round"/><path d="M-20 640 C60 600 90 560 110 520 C150 440 230 470 380 420" fill="none" stroke="${m.sungaiMuda}" stroke-width="9" stroke-dasharray="18 16" stroke-linecap="round"/>
<path d="M-30 760 C40 600 120 470 180 300" fill="none" stroke="${m.tintaMuda}" stroke-opacity=".45" stroke-width="22" stroke-linecap="round"/><path d="M-30 760 C40 600 120 470 180 300" fill="none" stroke="${m.jalan}" stroke-width="18" stroke-linecap="round"/>
<path d="M390 760 C320 600 240 470 180 300" fill="none" stroke="${m.tintaMuda}" stroke-opacity=".45" stroke-width="22" stroke-linecap="round"/><path d="M390 760 C320 600 240 470 180 300" fill="none" stroke="${m.jalan}" stroke-width="18" stroke-linecap="round"/>
<path class="pz-rute" d="M-30 760 C40 600 120 470 180 300" fill="none" stroke="${m.bata}" stroke-width="4" stroke-dasharray="12 11" stroke-linecap="round"/><path class="pz-rute" d="M390 760 C320 600 240 470 180 300" fill="none" stroke="${m.bata}" stroke-width="4" stroke-dasharray="12 11" stroke-linecap="round"/>
${Qa(14,40,70,46,-4)}${Qa(92,28,60,52,3)}${Qa(250,36,92,44,2)}${Qa(268,90,70,40,-3)}
<g>${Za(40,150,2)}${Za(86,186,1.6)}${Za(312,186,2.1)}${Za(278,230,1.5)}${Za(26,300,1.7)}${Za(330,330,1.6)}</g>
${Gt(52,470,1.9)}${Gt(306,520,1.8)}
</svg>`;function ik(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"pz-tamu"})??(p?i("p",{class:"pz-tamu"},p):null),{sel:u,satu:h}=pa(a,sl,void 0,!0),g=(y,T,H)=>y?i("div",{class:`pz-cap ${T}`},i("i",{class:"pz-cap-tepi","aria-hidden":"true"},t.svg(kl(H))),i("div",{class:"pz-cap-bidang"},La(a,y,"pz-foto"))):null,c=[0,1,2].map(y=>i("div",{class:`pz-panel pz-panel${y}`},i("div",{class:"pz-muka"},t.svg(tk(y)),y===2?i("i",{class:"pz-angin","aria-hidden":"true"},i("i",{class:"pz-angin-putar"},i("i",{class:"pz-angin-goyang gk-loop"},t.svg(Wu)))):null,y===0?g(u[1],"pz-cap-w",46):null,y===2?g(u[2],"pz-cap-p",46):null),i("div",{class:"pz-punggung","aria-hidden":"true"})));return i("div",{class:`pz-sampul${h?" fs-satu":""}`},i("div",{class:"pz-goni","aria-hidden":"true"}),i("p",{class:"pz-kepala"},e.judul),i("div",{class:"pz-panggung gu-lewati"},i("div",{class:"pz-peta"},...c,i("i",{class:"pz-lipat-datar","aria-hidden":"true"})),i("div",{class:"pz-atas"},i("i",{class:"pz-langit","aria-hidden":"true"},i("i",{class:"pz-awan gk-loop"},i("i",{class:"pz-awan1"}),i("i",{class:"pz-awan2"}))),i("div",{class:"pz-acara"},i("i",{class:"pz-denyut gk-loop","aria-hidden":"true"}),g(u[0],"pz-cap-a",48)??i("div",{class:"pz-cap pz-cap-a pz-cap-kosong"}),i("i",{class:"pz-jarum-masuk","aria-hidden":"true"},i("i",{class:"pz-jarum"},t.svg(ul)))),i("div",{class:"pz-judul"},a.paskan(i("p",{class:"pz-nama"},`${n} & ${r}`),22),i("p",{class:"pz-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:"")))),i("div",{class:"pz-kepada"},i("p",{class:"pz-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"pz-buka"},e.teksTombol)))}function nk(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto pz-pos ${e}`,"data-pz-foto":"pos"},a,i("i",{class:"pz-perangko","aria-hidden":"true"})):i("div",{class:`kh-foto pz-bulat ${e}`,"data-pz-foto":"cap"},i("i",{class:"pz-cap-tepi","aria-hidden":"true"},t.svg(kl(48))),i("div",{class:"pz-bulat-isi"},a))}function rk(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,sl,void 0,!0),s=o?za(a,o,"pz-hero-foto",!0):null;return i("section",{class:"kh-hero pz-hero"},i("div",{class:"pz-hero-lembar","aria-hidden":"true"},t.svg(ek)),i("div",{class:"pz-hero-pos"},i("div",{class:"pz-hero-bidang"},s??i("div",{class:"pz-hero-foto pz-kosong"})),i("i",{class:"pz-perangko","aria-hidden":"true"}),i("i",{class:"pz-hero-jarum","aria-hidden":"true"},t.svg(ul))),i("div",{class:"pz-hero-judul"},a.paskan(i("p",{class:"pz-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"pz-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function vs(a){return`repeating-linear-gradient(0deg,rgba(40,26,12,.16) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(255,236,200,.08) 0 1px,transparent 1px 4px,rgba(40,26,12,.1) 4px 5px,transparent 5px 7px),${a}`}function Ti(a,t=!1){const e=t?".05":".09";return`radial-gradient(60% 30% at 20% 30%,rgba(140,100,50,${e}),transparent 70%),radial-gradient(50% 26% at 80% 70%,rgba(140,100,50,${e}),transparent 70%),repeating-radial-gradient(circle at 70% 20%,transparent 0 38px,rgba(122,94,64,${e}) 38px 39px,transparent 39px 52px),${a}`}function ok(a){const t='fill="none" stroke="rgb(122,94,64)" stroke-opacity=".05" stroke-width="1"',e=`<svg xmlns="http://www.w3.org/2000/svg" width="104" height="104"><path d="M-10 30 Q26 4 52 30 T114 30" ${t}/><path d="M-10 82 Q26 108 52 82 T114 82" ${t}/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(e)}") 0 0/104px 104px repeat,${a}`}function sk(){const a=Qu;return Aa(a)+Fa(a)+`
${a} .pz-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${m.goni};font-family:${d.jost};color:${m.tinta}}
${a} .pz-goni{position:absolute;inset:0;background:${vs(`radial-gradient(120% 80% at 50% 40%,${m.goni},${m.goniTua})`)}}
${a} .pz-kepala{position:absolute;left:50%;top:max(16px,calc(${ln} + 14px));transform:translateX(-50%);padding:5px 14px 4px;background:${m.putih};color:${m.tinta};font-family:${mr};font-size:12px;letter-spacing:.2em;text-transform:uppercase;white-space:nowrap;box-shadow:0 6px 10px -8px rgba(0,0,0,.6)}
/* panggung 360x470 menyusut di layar pendek (P = kanvas terbuang per sisi; --tu-pangkas = padanan angkanya) */
${a} .pz-panggung{position:absolute;left:0;top:calc(${ln} + 48px);width:360px;height:490px;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / 320);perspective:1100px}
${a} .pz-peta{position:absolute;left:15px;top:6px;width:${ci.l}px;height:${ci.t}px;transform-style:preserve-3d;transform:rotate(-1.2deg)}
${a} .pz-atas{position:absolute;left:15px;top:6px;width:${ci.l}px;height:${ci.t}px;transform:rotate(-1.2deg);pointer-events:none}
${a} .pz-panel{position:absolute;top:0;width:${Ge.toFixed(2)}px;height:100%;transform-style:preserve-3d}
${a} .pz-panel0{left:0;transform-origin:100% 50%}
${a} .pz-panel1{left:${Ge.toFixed(2)}px}
${a} .pz-panel2{left:${(Ge*2).toFixed(2)}px;transform-origin:0 50%}
${a} .pz-muka,${a} .pz-punggung{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}
${a} .pz-muka{background:${Ti(m.kertas)};box-shadow:0 18px 24px -16px rgba(30,18,6,.7)}
${a} .pz-muka svg{display:block;width:100%;height:100%}
${a} .pz-panel0 .pz-muka{background:linear-gradient(90deg,transparent 80%,rgba(120,90,50,.16)),${Ti(m.kertas)}}
${a} .pz-panel1 .pz-muka{background:linear-gradient(90deg,rgba(255,250,235,.22),transparent 25%,transparent 75%,rgba(120,90,50,.12)),${Ti(m.kertasTua)}}
${a} .pz-panel2 .pz-muka{background:linear-gradient(90deg,rgba(120,90,50,.14),transparent 22%),${Ti(m.kertas)}}
${a} .pz-punggung{transform:rotateY(180deg);background:repeating-linear-gradient(90deg,rgba(120,90,50,.07) 0 2px,transparent 2px 9px),${m.kertasGelap}}
${a} .pz-lipat-datar{position:absolute;left:0;right:0;top:50%;height:2px;background:linear-gradient(180deg,rgba(120,90,50,.22),rgba(255,250,235,.4));pointer-events:none}
/* cap foto: rumah wanita (panel kiri), rumah pria (panel kanan), titik acara (tengah) */
${a} .pz-cap{position:absolute;z-index:3}
${a} .pz-cap-tepi{position:absolute;inset:0;filter:drop-shadow(0 4px 4px rgba(40,24,10,.45))}
${a} .pz-cap-tepi svg{display:block;width:100%;height:100%}
${a} .pz-cap-bidang{position:absolute;inset:12%;border-radius:50%;overflow:hidden;background:#B9A986}
${a} .pz-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .pz-kosong,${a} .pz-cap-kosong{background:repeating-linear-gradient(135deg,#E3D3AE 0 10px,#D6C49C 10px 20px)}
${a} .pz-cap-w{left:${pt.wanita[0]-34}px;top:${pt.wanita[1]-86}px;width:68px;height:68px;transform:rotate(-8deg)}
${a} .pz-cap-p{left:${pt.pria[0]-2*Ge-34}px;top:${pt.pria[1]-86}px;width:68px;height:68px;transform:rotate(7deg)}
${a} .pz-acara{position:absolute;left:${pt.acara[0]-66}px;top:${pt.acara[1]-118}px;width:132px;height:132px;z-index:4}
${a} .pz-cap-a{inset:0;transform:rotate(-4deg)}
${a} .pz-cap-a.pz-cap-kosong{border-radius:50%}
${a} .pz-jarum-masuk{position:absolute;left:94px;top:-14px;width:26px;height:44px;z-index:2;display:block}
${a} .pz-jarum{display:block;width:100%;height:100%;transform:rotate(18deg);filter:drop-shadow(-2px 3px 2px rgba(40,24,10,.45))}
/* cincin penanda lokasi berdenyut di bawah cap titik acara */
${a} .pz-denyut{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;display:block;border-radius:50%;box-shadow:inset 0 0 0 5px ${m.bata};opacity:0;pointer-events:none}
/* jarum mata angin (panel kanan): luar = letak, tengah = putaran awal, dalam = goyang hidup */
${a} .pz-angin{position:absolute;left:${(xs[0]-2*Ge-25).toFixed(2)}px;top:${xs[1]-25}px;width:50px;height:50px;display:block;z-index:2}
${a} .pz-angin-putar,${a} .pz-angin-goyang{display:block;width:100%;height:100%}
${a} .pz-angin svg{display:block;width:100%;height:100%}
/* bayang awan melintas peta (wadah terpangkas sendiri: peta tidak boleh overflow hidden, lipatannya 3D) */
${a} .pz-langit{position:absolute;inset:0;z-index:3;display:block;overflow:hidden;pointer-events:none}
${a} .pz-awan{position:absolute;left:-520px;top:0;width:520px;height:100%;display:block}
${a} .pz-awan i{position:absolute;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(60,38,14,.26),rgba(60,38,14,0))}
${a} .pz-awan1{left:300px;top:40px;width:210px;height:104px}
${a} .pz-awan2{left:20px;top:280px;width:260px;height:124px}
${a} .pz-jarum svg,${a} .pz-hero-jarum svg,${a} .pz-hero-lembar svg{display:block;width:100%;height:100%}
/* pembeli berfoto 1-2: hanya cap titik acara (aturan bersama divisi 120) */
${a} .fs-satu .pz-acara{transform:scale(1.12)}
/* kartu judul di kaki peta */
${a} .pz-judul{position:absolute;left:34px;right:34px;bottom:14px;z-index:5;padding:12px 10px 10px;background:${m.putih};border:1.5px solid ${m.tinta};box-shadow:3px 3px 0 ${m.tintaMuda};text-align:center}
${a} .pz-nama{font-family:${d.cormorant};font-size:32px;font-style:italic;font-weight:600;line-height:1.05;white-space:nowrap;color:${m.tinta}}
${a} .pz-tgl{margin-top:4px;font-family:${mr};font-size:14px;letter-spacing:.16em;color:${m.bata}}
${a} .pz-kepada{position:absolute;left:24px;right:24px;bottom:max(94px,calc(${ln} + 82px));text-align:center}
${a} .pz-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${m.kertas}}
${a} .pz-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${m.putih}}
${a} .pz-buka{position:absolute;left:50%;bottom:max(26px,calc(${ln} + 18px));transform:translateX(-50%);min-height:48px;padding:0 30px;border:0;border-radius:3px;background:${m.bata};color:${m.putih};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:inset 0 0 0 2px rgba(255,240,220,.35),0 10px 18px -10px rgba(0,0,0,.8)}
/* HALAMAN PERTAMA: lembar peta dekat, kartu pos ditancap jarum, kartu nama */
${a} .pz-hero{background:${m.kertas};color:${m.tinta};overflow:hidden}
${a} .pz-hero-lembar{position:absolute;inset:0;background:${Ti(m.kertas)}}
${a} .pz-hero-pos{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .1);width:min(250px,calc(var(--tu-layar,720px) * .38));transform:translateX(-50%) rotate(-3deg);padding:10px 10px 12px;background:${m.putih};box-shadow:0 2px 2px rgba(40,24,10,.2),0 24px 28px -16px rgba(40,24,10,.7)}
${a} .pz-hero-bidang{position:relative;aspect-ratio:4/5;overflow:hidden;background:#B9A986}
${a} .pz-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .pz-perangko{position:absolute;right:-10px;top:-12px;width:38px;height:46px;transform:rotate(9deg);background:radial-gradient(circle at 0 0,transparent 2.2px,${m.bata} 2.6px) -3px -3px/6px 6px;box-shadow:0 2px 3px rgba(40,24,10,.4)}
${a} .pz-perangko::after{content:'';position:absolute;inset:5px;border:1.5px solid rgba(255,240,220,.75);background:radial-gradient(circle at 50% 60%,rgba(255,240,220,.5) 0 6px,transparent 6.5px)}
${a} .pz-hero-jarum{position:absolute;left:50%;top:-30px;width:30px;height:50px;margin-left:-15px;transform:rotate(10deg);filter:drop-shadow(-2px 3px 2px rgba(40,24,10,.45))}
${a} .pz-hero-judul{position:absolute;left:50%;bottom:calc(var(--tu-layar,720px) * .07);width:min(300px,84%);transform:translateX(-50%) rotate(1deg);padding:18px 14px 14px;background:${m.putih};border:1.5px solid ${m.tinta};box-shadow:4px 4px 0 ${m.tintaMuda};text-align:center}
${a} .pz-hero-nama{font-family:${d.cormorant};font-size:34px;font-style:italic;font-weight:600;line-height:1.1;white-space:nowrap}
${a} .pz-hero-tgl{margin-top:6px;font-family:${mr};font-size:15px;letter-spacing:.16em;color:${m.bata}}
/* ANIMASI AWAL (sekali, saat sampul tampil): peta dibuka lipatannya (engsel + arah = kebalikan bukaan), cap rumah
   mekar, rute tergambar dari dua rumah, cap titik acara mekar, jarum jatuh menancap, mata angin berputar, kartu judul
   diletakkan. Semua 'both'/'backwards' dari keadaan tersembunyi: tanpa animasi (reduced-motion, uji) = peta utuh. */
@keyframes pz-buka-kiri{from{transform:translateZ(2px) rotateY(180deg)}to{transform:none}}
@keyframes pz-buka-kanan{from{transform:translateZ(1px) rotateY(-180deg)}to{transform:none}}
@keyframes pz-taruh{from{opacity:0;transform:translate3d(0,-60px,0) rotate(5deg) scale(.9)}to{opacity:1;transform:rotate(-1.2deg)}}
@keyframes pz-mekar-w{0%{opacity:0;transform:rotate(-70deg) scale(.1)}65%{opacity:1;transform:rotate(-3deg) scale(1.14)}100%{opacity:1;transform:rotate(-8deg)}}
@keyframes pz-mekar-p{0%{opacity:0;transform:rotate(70deg) scale(.1)}65%{opacity:1;transform:rotate(2deg) scale(1.14)}100%{opacity:1;transform:rotate(7deg)}}
@keyframes pz-mekar-a{0%{opacity:0;transform:rotate(-80deg) scale(.1)}60%{opacity:1;transform:rotate(2deg) scale(1.12)}100%{opacity:1;transform:rotate(-4deg)}}
@keyframes pz-gambar{from{stroke-dashoffset:0}}
@keyframes pz-jarum-jatuh{0%{opacity:0;transform:translate3d(18px,-230px,0) rotate(24deg)}55%{opacity:1;transform:translate3d(0,4px,0)}75%{transform:translate3d(0,-6px,0)}100%{opacity:1;transform:none}}
@keyframes pz-angin-putar{from{transform:rotate(-760deg)}to{transform:none}}
@keyframes pz-judul-taruh{from{opacity:0;transform:translate3d(0,46px,0) rotate(4deg)}to{opacity:1;transform:none}}
@keyframes pz-muncul{from{opacity:0}}
${a} .pz-peta{animation:pz-taruh .7s cubic-bezier(.22,.61,.36,1) .1s both}
${a} .pz-panel0{animation:pz-buka-kiri .6s cubic-bezier(.45,.05,.3,1) .3s both}
${a} .pz-panel2{animation:pz-buka-kanan .6s cubic-bezier(.45,.05,.3,1) .55s both}
${a} .pz-cap-w{animation:pz-mekar-w .55s cubic-bezier(.3,.7,.3,1) 1.15s both}
${a} .pz-cap-p{animation:pz-mekar-p .55s cubic-bezier(.3,.7,.3,1) 1.27s both}
${a} .pz-tutup{animation:pz-gambar .95s cubic-bezier(.4,0,.5,1) 1.4s backwards}
${a} .pz-cap-a{animation:pz-mekar-a .6s cubic-bezier(.3,.7,.3,1) 2.1s both}
${a} .pz-jarum-masuk{animation:pz-jarum-jatuh .55s cubic-bezier(.4,.1,.4,1) 2.45s both}
${a} .pz-angin-putar{animation:pz-angin-putar 1.9s cubic-bezier(.2,.7,.2,1) 1.15s both}
${a} .pz-judul{animation:pz-judul-taruh .55s cubic-bezier(.22,.61,.36,1) 1.25s both}
${a} .pz-langit{animation:pz-muncul .8s linear 1.6s backwards}
/* GERAK HIDUP sampul = TIGA elemen ber-gk-loop (anggaran 4 termasuk tombol Buka), TIDAK ada animasi tak berujung lain:
   jarum mata angin bergoyang, cincin lokasi berdenyut, bayang awan melintas. Nilai keyframe tetap (tanpa var). */
@keyframes pz-angin-goyang{from{transform:rotate(-16deg)}to{transform:rotate(20deg)}}
${a} .pz-angin-goyang{animation:pz-angin-goyang 1.9s ease-in-out -.95s infinite alternate}
@keyframes pz-denyut{0%{opacity:.75;transform:scale(.5)}100%{opacity:0;transform:scale(1.5)}}
${a} .pz-denyut{animation:pz-denyut 2.3s ease-out 2.9s infinite}
@keyframes pz-awan{to{transform:translate3d(850px,0,0)}}
${a} .pz-awan{animation:pz-awan 15s linear infinite}
/* BUKAAN peta dilipat (putaran 2, gerak menerus): cap titik acara dicabut + kartu judul lepas (0,04-0,7), panel kanan
   terlipat (0,22-0,82), panel kiri (0,56-1,16), peta terlipat meluncur keluar bawah (1,1-1,78) sementara lembar halaman
   pertama sudah masuk dari atas sejak 0,98: tidak ada layar diam. Kartu pos (1,3-2,35) dan kartu nama (1,72-2,5)
   halaman pertama baru sampai SESUDAH lipatan keluar: tidak ada tulisan yang tertimpa. */
@keyframes pz-lipat-kanan{to{transform:translateZ(1px) rotateY(-180deg)}}
@keyframes pz-lipat-kiri{to{transform:translateZ(2px) rotateY(180deg)}}
${a}.kh-membuka .pz-panel2{animation:pz-lipat-kanan .6s cubic-bezier(.5,.05,.35,1) .22s both}
${a}.kh-membuka .pz-panel0{animation:pz-lipat-kiri .6s cubic-bezier(.5,.05,.35,1) .56s both}
/* cap titik acara dicabut ke atas bersama jarumnya; kartu judul lepas jatuh. Keduanya di lapis datar .pz-atas dan
   disembunyikan di ujung gerak (sudah di luar layar): benda di luar layar tidak ikut dihitung dan tidak terbawa kembali */
@keyframes pz-cabut{0%{transform:none}25%{transform:translate3d(0,14px,0) rotate(-3deg)}97%{opacity:1}100%{transform:translate3d(30px,-760px,0) rotate(14deg);opacity:0}}
${a}.kh-membuka .pz-acara{animation:pz-cabut .8s cubic-bezier(.45,.05,.7,.5) .04s both}
@keyframes pz-hilang{to{opacity:0}}
${a}.kh-membuka .pz-langit{animation:pz-hilang .25s linear both}
@keyframes pz-judul-jatuh{97%{opacity:1}100%{transform:translate3d(0,620px,0) rotate(-7deg);opacity:0}}
${a}.kh-membuka .pz-judul{animation:pz-judul-jatuh 1s cubic-bezier(.45,.02,.75,.55) .06s both}
@keyframes pz-jatuh{from{transform:rotate(-1.2deg)}to{transform:translate3d(0,900px,0) rotate(9deg)}}
${a}.kh-membuka .pz-peta{animation:pz-jatuh .68s cubic-bezier(.45,.03,.8,.6) 1.1s both}
@keyframes pz-turun{97%{opacity:1}100%{transform:translate3d(0,520px,0);opacity:0}}
${a}.kh-membuka .pz-kepada{animation:pz-turun 1s cubic-bezier(.45,.02,.75,.55) .04s both}
@keyframes pz-buka-pergi{from{transform:translateX(-50%)}to{transform:translateX(-50%) scale(.6);opacity:0}}
${a}.kh-membuka .pz-buka{animation:pz-buka-pergi .28s cubic-bezier(.5,0,.8,.5) both}
@keyframes pz-kepala-naik{from{transform:translateX(-50%)}to{transform:translate3d(-50%,-180px,0)}}
${a}.kh-membuka .pz-kepala{animation:pz-kepala-naik .8s cubic-bezier(.5,.02,.75,.5) .08s both}
/* goni sampul = goni halaman pertama (sama persis), ditukar diam-diam tepat sebelum lembar dekat mulai diletakkan */
@keyframes pz-tukar{0%,99%{visibility:visible}100%{visibility:hidden}}
${a}.kh-membuka .pz-sampul{background:transparent}
${a}.kh-membuka .pz-goni{animation:pz-tukar .96s linear both}
/* HALAMAN PERTAMA: lembar peta dekat diletakkan dari atas, kartu pos jatuh berayun, jarum ditancap, kartu nama naik */
${a} .pz-hero{background:${vs(`radial-gradient(120% 80% at 50% 40%,${m.goni},${m.goniTua})`)}}
@keyframes pz-lembar-masuk{from{transform:translate3d(0,-104%,0) rotate(-2deg)}to{transform:none}}
${a}.kh-membuka .pz-hero-lembar{animation:pz-lembar-masuk 1.15s cubic-bezier(.35,.05,.25,1) .98s both}
@keyframes pz-pos-masuk{from{transform:translateX(-50%) translate3d(0,-560px,0) rotate(-14deg)}70%{transform:translateX(-50%) translate3d(0,8px,0) rotate(1deg)}to{transform:translateX(-50%) rotate(-3deg)}}
${a}.kh-membuka .pz-hero-pos{animation:pz-pos-masuk 1.05s cubic-bezier(.3,.3,.3,1) 1.3s both}
@keyframes pz-tancap{from{opacity:0;transform:translate3d(14px,-40px,0) rotate(28deg)}to{opacity:1;transform:rotate(10deg)}}
${a}.kh-membuka .pz-hero-jarum{animation:pz-tancap .4s cubic-bezier(.3,1.25,.5,1) 2.1s both}
@keyframes pz-judul-naik{from{transform:translate3d(-50%,220px,0) rotate(6deg)}to{transform:translateX(-50%) rotate(1deg)}}
${a}.kh-membuka .pz-hero-judul{animation:pz-judul-naik .78s cubic-bezier(.3,.3,.3,1) 1.72s both}
/* BADAN: kertas peta menerus, jarum peta sebagai tanda kecil di atas judul */
${a} .kh-isi{background:${ok(`linear-gradient(180deg,${m.kertas},${m.kertasTua} 30%,${m.kertas} 55%,#EADBB6 80%,${m.kertas})`)};color:${m.tinta}}
${a} .kh-sek{padding:76px 26px 62px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${m.tintaMuda};font-weight:500}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:14px;height:24px;margin:0 auto 10px;background:radial-gradient(circle at 50% 6px,${m.bata} 0 5.5px,transparent 6px),linear-gradient(${m.tinta},${m.tinta}) 50% 100%/2px 13px no-repeat}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:600;font-style:italic;line-height:1.08;color:${m.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:21px;line-height:1.55;font-style:italic;color:${m.tinta}}
${a} .kh-p{font-size:17px;color:${m.tinta}}
/* mempelai: cap bulat bergerigi (cara tampil pertama) */
${a} .pz-bulat{width:min(210px,62%);aspect-ratio:1;height:auto!important;margin:26px auto 0;background:transparent;overflow:visible!important}
${a} .pz-bulat>.pz-cap-tepi{position:absolute;inset:0}
${a} .pz-bulat-isi{position:absolute;inset:12%;border-radius:50%;overflow:hidden;background:#B9A986}
${a} .pz-bulat-isi>.kh-foto-isi,${a} .pz-bulat-isi>img{width:100%;height:100%;object-fit:cover}
${a} .kh-orang .pz-bulat{transform:rotate(-4deg)}
${a} .kh-orang:nth-of-type(2n) .pz-bulat{transform:rotate(4deg)}
${a} .kh-nama{font-family:${d.cormorant};font-size:38px;font-weight:600;font-style:italic;color:${m.tinta}}
${a} .kh-nama.kh-panjang{font-size:30px}
${a} .kh-dan{font-family:${d.cormorant};font-size:38px;font-style:italic;color:${m.bata}}
${a} .kh-ortu,${a} .kh-ortu b{color:${m.tinta}}
${a} .kh-ig{font-size:14px;color:${m.tintaMuda}}
/* kartu = kartu judul peta (kertas putih, garis tinta, bayang offset) */
${a} .kh-acara-kartu,${a} .kh-rek{border:1.5px solid ${m.tinta};border-radius:2px;background:${m.putih};color:${m.tinta};box-shadow:4px 4px 0 ${m.tintaMuda}}
${a} .kh-acara-kartu *,${a} .kh-rek *{color:${m.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${m.bata}!important}
${a} .kh-btn{border-radius:3px;border-color:${m.bata};color:${m.bata};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi,${a} .kh-rek .kh-btn-isi{background:${m.bata};border-color:${m.bata};color:${m.putih}}
${a} .kh-acara-kartu .kh-btn{color:${m.bata}}
${a} .kh-hitung>div{border:1.5px solid ${m.tinta};border-radius:2px;background:${m.putih};color:${m.tinta};box-shadow:3px 3px 0 ${m.tintaMuda}}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${m.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${m.bata}}
/* penyela = foto selebar layar sebagai LATAR, garis rute merah putus di kakinya (cara tampil kedua) */
${a} .tu-fb.tu-fb-penyela{position:relative;width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0;border-top:6px solid ${m.putih};border-bottom:6px solid ${m.putih}}
${a} .tu-fb.tu-fb-penyela::after{content:'';position:absolute;left:0;right:0;bottom:-16px;height:0;border-top:2.5px dashed ${m.bata};pointer-events:none}
/* galeri = kartu pos berperangko (cara tampil ketiga), tata kolase mesin */
${a} .pz-pos{border:6px solid ${m.putih};border-bottom-width:14px;background:${m.putih};box-shadow:0 2px 2px rgba(40,24,10,.18),0 14px 18px -12px rgba(40,24,10,.6);overflow:visible!important}
${a} .pz-pos>.kh-foto-isi,${a} .pz-pos>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .pz-pos>.pz-perangko{width:26px;height:32px;right:-8px;top:-10px}
${a} .tu-fb.tu-fb-penutup{width:132px;height:132px;border-radius:50%;border:7px solid ${m.putih};box-shadow:0 0 0 2px ${m.bata},0 14px 20px -14px rgba(40,24,10,.6)}
${a} .kh-f label{color:${m.tintaMuda}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1.5px solid ${m.tinta};border-radius:2px;background:${m.putih};color:${m.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border:1.5px solid ${m.tinta};border-radius:3px;color:${m.tinta}}
${a} .kh-uc{border-top:1.5px dashed rgba(180,71,47,.45)}
${a} .kh-uc b{font-size:14px;color:${m.tinta}}
${a} .kh-uc span{font-size:14px;color:${m.tintaMuda}}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${m.tinta}}
${a} .kh-isi .tu-video-bingkai{background:${m.tinta};color:${m.putih}}
${a} .kh-isi .tu-video-sampul{background:radial-gradient(120% 95% at 50% 18%,${m.tintaMuda},${m.tinta} 70%);color:${m.putih}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${m.tintaMuda}}
@media (prefers-reduced-motion:reduce){${a} .pz-tutup,${a} .pz-jarum-masuk,${a} .pz-panel,${a} .pz-peta,${a} .pz-cap,${a} .pz-denyut,${a} .pz-angin-putar,${a} .pz-angin-goyang,${a} .pz-awan,${a} .pz-langit,${a} .pz-judul,${a} .pz-hero-lembar,${a} .pz-hero-pos,${a} .pz-hero-judul{animation:none!important}}
`}const pk={tema:Yu,idAkar:"rusticPeta",aw:"pz",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:nk,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:sk,sampul:ik,hero:rk},io="pastel-komidi",lk="#pastelKomidi",dk=lk,ei=va,$={langit:"#FBE6E8",krem:"#FFF6EA",mint:"#CDEBDF",mintTua:"#8CC5AE",pink:"#F4B9C3",pinkTua:"#E58FA0",kuning:"#F8DE8E",emas:"#D6B26A",emasTua:"#A8833E",tinta:"#7A3F4E",tintaMuda:"#A3647A",putih:"#FFFDF9"},uk={id:io,nama:"Komidi Putar",keluarga:"pastel",deskripsi:"Komidi putar pastel yang membawa tiga medali foto kalian naik-turun di bawah untaian bendera. Diketuk, wahananya naik dan cermin hias berisi foto kalian muncul.",palet:{kertas:$.krem,kertas2:$.putih,tinta:$.tinta,aksen:$.emas,aksen2:$.pinkTua,lain:{mint:$.mint}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"komidi-naik",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Komidi putar"),kurasi:"tayang",pratinjau:`tema/pratinjau/${io}.jpg`},hl=["sampul","wanita","pria"],kk=(()=>{const a=[$.pink,$.mint,$.kuning,$.putih],t=13,e=r=>[-6+r*372,10+40*r*(1-r)*1.6];let n=`<path d="M-6 10 Q180 42 366 10" fill="none" stroke="${$.tintaMuda}" stroke-width="1.4"/>`;for(let r=0;r<t;r+=1){const[o,s]=e((r+.15)/t),[p,l]=e((r+.85)/t),u=(o+p)/2,h=(s+l)/2+24;n+=`<path d="M${o.toFixed(1)} ${s.toFixed(1)} L${p.toFixed(1)} ${l.toFixed(1)} L${u.toFixed(1)} ${h.toFixed(1)} Z" fill="${a[r%4]}" stroke="${$.tintaMuda}" stroke-width=".8" stroke-opacity=".5"/>`}return`<svg viewBox="0 0 360 70" aria-hidden="true">${n}</svg>`})(),hk=(()=>{const a=[150,22],t=10;let e="";for(let n=0;n<t;n+=1){const r=6+n*288/t,o=6+(n+1)*288/t,s=p=>100+Math.sin((p-6)/288*Math.PI)*6;e+=`<path d="M${a[0]} ${a[1]} L${r.toFixed(1)} ${s(r).toFixed(1)} L${o.toFixed(1)} ${s(o).toFixed(1)} Z" fill="${n%2?$.krem:$.pink}"/>`}return`<svg viewBox="0 0 300 134" aria-hidden="true">
<path d="M150 22 L150 2" stroke="${$.emasTua}" stroke-width="2"/><circle cx="150" cy="22" r="6" fill="${$.emas}"/>
${e}<path d="M150 22 L6 100 Q150 112 294 100 Z" fill="none" stroke="${$.emasTua}" stroke-width="1.6" stroke-linejoin="round"/>
<rect x="4" y="98" width="292" height="8" rx="3" fill="${$.emas}"/></svg>`})(),gk=(()=>{let a="";for(let t=0;t<14;t+=1){const e=t*24;a+=`<path d="M${e} 7 L${e+24} 7 L${e+24} 19 Q${e+12} 33 ${e} 19 Z" fill="${t%2?$.mint:$.mintTua}"/>`}return`<svg viewBox="0 0 336 34" aria-hidden="true">${a}</svg>`})(),ck=`<svg viewBox="0 0 336 34" aria-hidden="true">${Array.from({length:14},(a,t)=>`<circle cx="${12+t*24}" cy="5" r="3.4" fill="${t%2?"#E2B768":"#FFF8D6"}" stroke="${$.emasTua}" stroke-width=".8"/>`).join("")}</svg>`,mk=`<svg viewBox="0 0 20 12" aria-hidden="true"><path d="M0 1 L19 6 L0 11 Z" fill="${$.pinkTua}"/></svg>`,bk=`<svg viewBox="0 0 330 84" aria-hidden="true"><ellipse cx="165" cy="70" rx="160" ry="13" fill="${$.tinta}" fill-opacity=".14"/></svg>`,$k=(()=>{let a="";for(let t=0;t<11;t+=1){const e=t*29;a+=`<rect x="${e}" y="0" width="29" height="34" fill="${t%2?$.pink:$.krem}"/><circle cx="${e+14.5}" cy="17" r="4" fill="${$.kuning}" stroke="${$.emasTua}" stroke-width=".8"/>`}return`<svg viewBox="0 0 319 34" aria-hidden="true">${a}</svg>`})(),xk=`<svg viewBox="0 0 330 84" aria-hidden="true"><rect x="6" y="30" width="319" height="6" fill="${$.emas}"/><rect x="6" y="66" width="319" height="4" fill="${$.emasTua}"/>
<ellipse cx="165" cy="30" rx="160" ry="16" fill="${$.mint}" stroke="${$.emasTua}" stroke-width="1.4"/><ellipse cx="165" cy="28" rx="140" ry="10" fill="${$.krem}" fill-opacity=".7"/></svg>`,fk=`<svg viewBox="0 0 260 330" aria-hidden="true"><path d="M12 328 L12 128 A118 118 0 0 1 248 128 L248 328" fill="none" stroke="${$.emas}" stroke-width="10"/><path d="M12 328 L12 128 A118 118 0 0 1 248 128 L248 328" fill="none" stroke="${$.emasTua}" stroke-width="1.4" transform="translate(0 0)"/></svg>`;function As(a){let t="";for(let e=0;e<=14;e+=1){if(e%2!==a)continue;const n=Math.PI-e*Math.PI/14;t+=`<circle cx="${(130+118*Math.cos(n)).toFixed(1)}" cy="${(128-118*Math.sin(n)).toFixed(1)}" r="4.6" fill="#FFF3C4" stroke="${$.emasTua}" stroke-width=".9"/>`}return`<svg viewBox="0 0 260 330" aria-hidden="true">${t}</svg>`}function gl(...a){return i("div",{class:"ko-masuk"},...a)}function br(a,t,e){return t?i("div",{class:`ko-medali ${e}`},gl(i("i",{class:"ko-tiang-kecil","aria-hidden":"true"}),i("div",{class:"ko-bingkai"},i("div",{class:"ko-bidang"},La(a,t,"ko-foto"))))):null}function yk(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"ko-tamu"})??(p?i("p",{class:"ko-tamu"},p):null),{sel:u,satu:h}=pa(a,hl,void 0,!0);return i("div",{class:`ko-sampul${h?" fs-satu":""}`},i("div",{class:"ko-langit","aria-hidden":"true"}),i("i",{class:"ko-bendera","aria-hidden":"true"},i("i",{class:"ko-kibar gk-loop"},t.svg(kk))),i("p",{class:"ko-kepala"},e.judul),i("div",{class:"ko-panggung gu-lewati"},i("i",{class:"ko-tiang ko-tiang-k","aria-hidden":"true"}),i("i",{class:"ko-tiang ko-tiang-t","aria-hidden":"true"}),i("i",{class:"ko-tiang ko-tiang-n","aria-hidden":"true"}),i("i",{class:"ko-alas","aria-hidden":"true"},t.svg(bk),i("i",{class:"ko-rok"},t.svg($k)),t.svg(xk)),i("div",{class:"ko-kuda gk-loop"},br(a,u[1],"ko-m-kiri"),br(a,u[2],"ko-m-kanan"),br(a,u[0],"ko-m-tengah")??i("div",{class:"ko-medali ko-m-tengah"},gl(i("div",{class:"ko-bingkai"},i("div",{class:"ko-bidang ko-kosong"}))))),i("i",{class:"ko-atap","aria-hidden":"true"},t.svg(hk),i("i",{class:"ko-rumbai"},i("i",{class:"ko-rumbai-i gk-loop"},t.svg(gk),t.svg(ck,{class:"ko-manik"}))),i("i",{class:"ko-panji"},t.svg(mk)))),i("div",{class:"ko-namawadah"},a.paskan(i("p",{class:"ko-nama"},`${n} & ${r}`),24),i("p",{class:"ko-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:"")),i("div",{class:"ko-kepada"},i("p",{class:"ko-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"ko-buka"},e.teksTombol)))}function wk(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto ko-pita ${e}`,"data-ko-foto":"pita"},a):i("div",{class:`kh-foto ko-medali-badan ${e}`,"data-ko-foto":"medali"},i("div",{class:"ko-medali-isi"},a))}function vk(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,hl,void 0,!0),s=o?za(a,o,"ko-hero-foto",!0):null;return i("section",{class:"kh-hero ko-hero"},i("div",{class:"ko-hero-langit","aria-hidden":"true"}),Q0("bintang",`${io}-hal1`,7,"ko-kilau ko-hero-kilau"),i("i",{class:"ko-hero-tiang","aria-hidden":"true"}),i("div",{class:"ko-hero-cermin"},i("div",{class:"ko-hero-bidang"},s??i("div",{class:"ko-hero-foto ko-kosong"})),i("i",{class:"ko-hero-lengkung","aria-hidden":"true"},t.svg(fk),t.svg(As(0),{class:"ko-hero-lampu ko-hero-lampu0 gk-loop"}),t.svg(As(1),{class:"ko-hero-lampu ko-hero-lampu1 gk-loop"}))),i("div",{class:"ko-hero-pita"},a.paskan(i("p",{class:"ko-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"ko-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function $r(a,t=!1){const e=t?".12":".22";return`radial-gradient(circle at 20% 30%,rgba(255,255,255,${e}) 0 2px,transparent 2.5px) 0 0/46px 46px,radial-gradient(circle at 70% 60%,rgba(244,185,195,${e}) 0 1.6px,transparent 2px) 0 0/58px 58px,${a}`}const Ak=`repeating-linear-gradient(160deg,${$.emas} 0 6px,${$.kuning} 6px 9px,${$.emasTua} 9px 11px)`;function jk(){const a=dk;return Aa(a)+Fa(a)+`
${a} .ko-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${$.langit};font-family:${d.jost};color:${$.tinta}}
${a} .ko-langit{position:absolute;inset:0;background:${$r(`linear-gradient(180deg,${$.langit},${$.krem} 55%,${$.mint})`)}}
${a} .ko-bendera{position:absolute;left:0;top:calc(${ei} + 30px);width:360px;height:70px;display:block}
${a} .ko-bendera svg,${a} .ko-atap svg,${a} .ko-alas svg,${a} .ko-hero-lengkung svg{display:block;width:100%;height:100%;overflow:visible}
${a} .ko-kibar{display:block;width:100%;height:100%;transform-origin:50% 0}
/* bintang kecil berkelip di langit (pustaka gerak kecil; warna + lapis di sini) */
${a} .ko-kilau{position:absolute;left:0;top:0;width:100%;height:100%;display:block;color:${$.putih};pointer-events:none}
${a} .ko-kepala{position:absolute;left:50%;top:max(14px,calc(${ei} + 10px));transform:translateX(-50%);color:${$.tinta};font-size:11px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;white-space:nowrap}
/* panggung 360x430 menyusut di layar pendek (P = kanvas terbuang per sisi; --tu-pangkas = padanan angkanya) */
${a} .ko-panggung{position:absolute;left:0;top:calc(${ei} + 74px);width:360px;height:420px;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / 205)}
${a} .ko-atap{position:absolute;left:30px;top:0;width:300px;height:134px;z-index:5;display:block}
/* jendela rumbai (atas = y 97 atap) + pita yang bergeser; manik lampu di pita yang sama */
${a} .ko-rumbai{position:absolute;left:6px;top:97px;width:288px;height:34px;display:block;overflow:hidden}
${a} .ko-rumbai-i{position:absolute;left:0;top:0;width:336px;height:34px;display:block}
${a} .ko-atap .ko-rumbai-i svg{position:absolute;left:0;top:0;width:336px;height:34px}
${a} .ko-panji{position:absolute;left:151px;top:2px;width:20px;height:12px;display:block;transform-origin:0 50%}
${a} .ko-tiang{position:absolute;top:118px;width:7px;height:236px;border-radius:3px;background:${Ak};box-shadow:inset -2px 0 2px rgba(122,63,78,.25)}
${a} .ko-tiang-k{left:62px}
${a} .ko-tiang-t{left:176px;width:9px}
${a} .ko-tiang-n{left:291px}
${a} .ko-alas{position:absolute;left:15px;top:326px;width:330px;height:84px;z-index:4;display:block}
${a} .ko-alas>svg{position:absolute;left:0;top:0}
${a} .ko-rok{position:absolute;left:6px;top:34px;width:319px;height:34px;display:block;overflow:hidden}
${a} .ko-alas .ko-rok svg{position:static;width:319px;height:34px}
/* medali: bingkai kuningan bermanik, foto di lubang bulat/oval */
${a} .ko-medali{position:absolute;z-index:3}
${a} .ko-masuk{position:relative;width:100%;height:100%}
${a} .ko-kuda{position:absolute;inset:0;z-index:3}
${a} .ko-bingkai{position:relative;width:100%;height:100%;padding:7px;border-radius:50%;background:radial-gradient(circle,${$.kuning},${$.emas} 70%,${$.emasTua});box-shadow:0 0 0 3px ${$.putih},0 0 0 5px ${$.emasTua},0 14px 20px -10px rgba(122,63,78,.6)}
${a} .ko-bidang{position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden;background:#E9D6D2}
${a} .ko-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .ko-kosong{background:repeating-linear-gradient(135deg,#F3DCDD 0 10px,#EBCFD1 10px 20px)}
${a} .ko-m-tengah{left:98px;top:138px;width:164px;height:200px}
${a} .ko-m-kiri{left:16px;top:204px;width:98px;height:98px}
${a} .ko-m-kanan{left:246px;top:174px;width:98px;height:98px}
${a} .ko-tiang-kecil{position:absolute;left:50%;top:-14px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:${$.emas};box-shadow:inset 0 -3px 0 ${$.emasTua}}
/* pembeli berfoto 1-2: hanya medali tengah, sedikit lebih besar (aturan bersama divisi 120) */
${a} .fs-satu .ko-m-tengah{left:88px;top:130px;width:184px;height:216px}
${a} .ko-namawadah{position:absolute;left:18px;right:18px;bottom:max(168px,calc(${ei} + 154px));text-align:center}
${a} .ko-nama{font-family:${d.cormorant};font-size:42px;font-style:italic;font-weight:600;line-height:1.05;white-space:nowrap;color:${$.tinta}}
${a} .ko-tgl{margin-top:6px;font-size:13px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:${$.tintaMuda}}
${a} .ko-kepada{position:absolute;left:24px;right:24px;bottom:max(94px,calc(${ei} + 82px));text-align:center}
${a} .ko-kecil{font-size:10.5px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:${$.tintaMuda}}
${a} .ko-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${$.tinta}}
${a} .ko-buka{position:absolute;left:50%;bottom:max(26px,calc(${ei} + 18px));transform:translateX(-50%);min-height:48px;padding:0 30px;border:0;border-radius:999px;background:${$.pinkTua};color:${$.putih};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:inset 0 0 0 2px rgba(255,255,255,.45),0 10px 18px -10px rgba(122,63,78,.8)}
/* HALAMAN PERTAMA: cermin hias tiang tengah berisi foto LAIN, pita nama */
${a} .ko-hero{background:${$.krem};color:${$.tinta};overflow:hidden}
${a} .ko-hero-langit{position:absolute;inset:0;background:${$r(`linear-gradient(180deg,${$.langit},${$.krem} 55%,${$.mint})`)}}
${a} .ko-hero-tiang{position:absolute;left:50%;top:0;bottom:0;width:120px;margin-left:-60px;background:repeating-linear-gradient(90deg,${$.pink} 0 20px,${$.krem} 20px 40px);opacity:.55}
${a} .ko-hero-cermin{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .08);width:min(260px,calc(var(--tu-layar,720px) * .4));aspect-ratio:260/330;transform:translateX(-50%)}
${a} .ko-hero-bidang{position:absolute;left:5.4%;right:5.4%;top:5.4%;bottom:0;border-radius:999px 999px 0 0;overflow:hidden;background:#E9D6D2;box-shadow:inset 0 0 0 4px ${$.putih}}
${a} .ko-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .ko-hero-lengkung{position:absolute;inset:0}
${a} .ko-hero-lengkung svg{position:absolute;left:0;top:0}
${a} .ko-hero-pita{position:absolute;left:50%;bottom:calc(var(--tu-layar,720px) * .07);width:min(310px,86%);transform:translateX(-50%);padding:18px 16px 16px;background:${$.putih};border-radius:14px;box-shadow:0 0 0 2px ${$.emas},0 18px 24px -16px rgba(122,63,78,.6);text-align:center}
${a} .ko-hero-nama{font-family:${d.cormorant};font-size:36px;font-style:italic;font-weight:600;line-height:1.1;white-space:nowrap}
${a} .ko-hero-tgl{margin-top:6px;font-size:14px;font-weight:600;letter-spacing:.3em;color:${$.tintaMuda}}
/* ANIMASI AWAL (sekali, saat sampul tampil): wahana dirakit. Semua 'both' dari keadaan tersembunyi: tanpa animasi
   (reduced-motion, uji) benda langsung di tempatnya. */
@keyframes ko-turun-masuk{0%{opacity:0;transform:translate3d(0,-70px,0)}60%{opacity:1;transform:translate3d(0,6px,0)}100%{opacity:1;transform:none}}
@keyframes ko-naik-masuk{0%{opacity:0;transform:translate3d(0,60px,0)}100%{opacity:1;transform:none}}
@keyframes ko-tumbuh{0%{opacity:0;transform:scale(1,0)}100%{opacity:1;transform:none}}
@keyframes ko-gantung{0%{opacity:0;transform:translate3d(0,-90px,0) scale(.8)}55%{opacity:1;transform:translate3d(0,10px,0)}78%{transform:translate3d(0,-5px,0)}100%{opacity:1;transform:none}}
@keyframes ko-nyala{from{opacity:0}to{opacity:1}}
${a} .ko-bendera{animation:ko-turun-masuk .9s cubic-bezier(.3,.7,.3,1) .1s both}
${a} .ko-alas{animation:ko-naik-masuk .7s cubic-bezier(.22,.61,.36,1) .25s both}
${a} .ko-tiang{transform-origin:50% 100%;animation:ko-tumbuh .6s cubic-bezier(.22,.61,.36,1) .5s both}
${a} .ko-tiang-t{animation-delay:.58s}
${a} .ko-tiang-n{animation-delay:.66s}
${a} .ko-atap{animation:ko-turun-masuk .8s cubic-bezier(.3,.7,.3,1) .8s both}
${a} .ko-m-tengah .ko-masuk{animation:ko-gantung .85s cubic-bezier(.3,.7,.3,1) 1.1s both}
${a} .ko-m-kiri .ko-masuk{animation:ko-gantung .85s cubic-bezier(.3,.7,.3,1) 1.3s both}
${a} .ko-m-kanan .ko-masuk{animation:ko-gantung .85s cubic-bezier(.3,.7,.3,1) 1.45s both}
${a} .ko-manik{animation:ko-nyala .5s ease-out 1.7s both}
/* GERAK HIDUP sampul = TIGA elemen (anggaran 4 termasuk tombol Buka): pita rumbai bermanik bergeser (komidi berputar +
   lampu berkejaran), kelompok medali naik-turun, untaian bendera berkibar. Halaman pertama: lampu cermin dua kelompok.
   Bolak-balik bertunda negatif setengah lama = mulai dari tengah (tanpa sentakan); nilai keyframe tetap (tanpa var). */
@keyframes ko-putar-rumbai{to{transform:translate3d(-48px,0,0)}}
@keyframes ko-naik-turun{from{transform:translate3d(0,6px,0)}to{transform:translate3d(0,-7px,0)}}
@keyframes ko-redup{from{opacity:1}to{opacity:.35}}
@keyframes ko-kibar{from{transform:skewX(-3.5deg) scale(1,.97)}to{transform:skewX(3.5deg) scale(1,1.04)}}
${a} .ko-rumbai-i{animation:ko-putar-rumbai 3.4s linear infinite}
${a} .ko-kuda{animation:ko-naik-turun 3.1s ease-in-out -1.55s infinite alternate}
${a} .ko-kibar{animation:ko-kibar 1.9s ease-in-out -.95s infinite alternate}
${a} .ko-hero-lampu0{animation:ko-redup 1s ease-in-out infinite alternate}
${a} .ko-hero-lampu1{animation:ko-redup 1.3s ease-in-out -1s infinite alternate}
/* BUKAAN kamera turun (putaran 2, juri p1): EMPAT+ kelompok laju, depan >= 2x latar:
   latar (bendera + kepala) naik 300 px pelan; medali naik 960-980 px lebih dulu; wahana (atap, tiang, alas) naik
   1040 px bertingkat; tulisan nama + Kepada menempel di bawah alas dengan JARAK TETAP (jarak layar yang sama dengan
   alas: 1040 px x susut panggung), jadi alas tidak pernah menimpa nama di layar pendek (dulu alas 820 px x susut vs
   nama 820 px: nama menyusul alas di 360x640); tombol yang sudah diketuk mengecil habis dalam 0,28 dtk; halaman
   pertama naik dari bawah dengan tiga laju (tiang, cermin, pita). */
@keyframes ko-pergi-atap{to{transform:translate3d(0,-1040px,0)}}
@keyframes ko-pergi-teks{to{transform:translate3d(0,calc(-1040px * (1 - var(--tu-pangkas,0) / 205)),0)}}
@keyframes ko-pergi-medali-k{0%{transform:none}30%{transform:translate3d(26px,-16px,0)}100%{transform:translate3d(40px,-960px,0)}}
@keyframes ko-pergi-medali-n{0%{transform:none}30%{transform:translate3d(-26px,-10px,0)}100%{transform:translate3d(-40px,-960px,0)}}
@keyframes ko-pergi-medali-t{0%{transform:none}30%{transform:translate3d(0,-20px,0) scale(1.03)}100%{transform:translate3d(0,-980px,0)}}
${a}.kh-membuka .ko-atap{animation:ko-pergi-atap 1.2s cubic-bezier(.5,.02,.65,.55) .38s both}
${a}.kh-membuka .ko-m-kiri{animation:ko-pergi-medali-k 1.35s cubic-bezier(.5,.05,.6,.45) .06s both}
${a}.kh-membuka .ko-m-kanan{animation:ko-pergi-medali-n 1.35s cubic-bezier(.5,.05,.6,.45) .12s both}
${a}.kh-membuka .ko-m-tengah{animation:ko-pergi-medali-t 1.4s cubic-bezier(.5,.05,.6,.45) .18s both}
${a}.kh-membuka .ko-tiang{animation:ko-pergi-atap 1.3s cubic-bezier(.5,.02,.65,.55) .46s both}
${a}.kh-membuka .ko-alas{animation:ko-pergi-atap 1.3s cubic-bezier(.5,.02,.65,.55) .54s both}
@keyframes ko-pergi-pelan{to{transform:translate3d(0,-300px,0)}}
${a}.kh-membuka .ko-bendera{animation:ko-pergi-pelan 1.3s cubic-bezier(.55,.02,.6,.4) .3s both}
@keyframes ko-kepala-naik{from{transform:translateX(-50%)}to{transform:translate3d(-50%,-300px,0)}}
${a}.kh-membuka .ko-kepala{animation:ko-kepala-naik 1.2s cubic-bezier(.55,.02,.6,.4) .3s both}
${a}.kh-membuka .ko-namawadah{animation:ko-pergi-teks 1.3s cubic-bezier(.5,.02,.65,.55) .54s both}
${a}.kh-membuka .ko-kepada{animation:ko-pergi-teks 1.3s cubic-bezier(.5,.02,.65,.55) .54s both}
@keyframes ko-buka-pergi{from{transform:translateX(-50%)}to{transform:translateX(-50%) scale(.6);opacity:0}}
${a}.kh-membuka .ko-buka{animation:ko-buka-pergi .28s cubic-bezier(.5,0,.8,.5) both}
/* langit sampul = langit halaman pertama (sama persis), ditukar diam-diam saat cermin mulai naik */
@keyframes ko-tukar{0%,99%{visibility:visible}100%{visibility:hidden}}
${a}.kh-membuka .ko-sampul{background:transparent}
${a}.kh-membuka .ko-langit{animation:ko-tukar 1.05s linear both}
@keyframes ko-dari-bawah{from{transform:translate3d(0,105%,0)}to{transform:none}}
@keyframes ko-cermin-naik{from{transform:translateX(-50%) translate3d(0,799px,0)}to{transform:translateX(-50%)}}
@keyframes ko-pita-naik{from{transform:translateX(-50%) translate3d(0,620px,0)}to{transform:translateX(-50%)}}
${a}.kh-membuka .ko-hero-tiang{animation:ko-dari-bawah 1.3s cubic-bezier(.22,.61,.36,1) .9s both}
${a}.kh-membuka .ko-hero-cermin{animation:ko-cermin-naik 1.25s cubic-bezier(.22,.61,.36,1) 1.02s both}
${a}.kh-membuka .ko-hero-pita{animation:ko-pita-naik 1.15s cubic-bezier(.22,.61,.36,1) 1.22s both}
/* BADAN: langit pastel menerus, bendera kecil sebagai tanda di atas judul */
${a} .kh-isi{background:${$r(`linear-gradient(180deg,${$.langit},${$.krem} 30%,${$.mint} 55%,${$.krem} 78%,${$.langit})`,!0)};background-attachment:local;color:${$.tinta}}
${a} .kh-sek{padding:76px 26px 62px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${$.tintaMuda};font-weight:600}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:0;height:0;margin:0 auto 12px;border-left:9px solid transparent;border-right:9px solid transparent;border-top:14px solid ${$.pinkTua}}
${a} .kh-judul{font-family:${d.cormorant};font-size:42px;font-weight:600;font-style:italic;line-height:1.08;color:${$.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:21px;line-height:1.55;font-style:italic;color:${$.tinta}}
${a} .kh-p{font-size:17px;color:${$.tinta}}
/* mempelai: medali berbingkai kuningan (cara tampil pertama) */
${a} .ko-medali-badan{width:min(200px,60%);aspect-ratio:1;height:auto!important;margin:26px auto 0;padding:8px;border-radius:50%;background:radial-gradient(circle,${$.kuning},${$.emas} 70%,${$.emasTua});box-shadow:0 0 0 3px ${$.putih},0 0 0 5px ${$.emasTua},0 16px 22px -12px rgba(122,63,78,.55);overflow:visible!important}
${a} .ko-medali-isi{position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden;background:#E9D6D2}
${a} .ko-medali-isi>.kh-foto-isi,${a} .ko-medali-isi>img{width:100%;height:100%;object-fit:cover}
${a} .kh-nama{font-family:${d.cormorant};font-size:38px;font-weight:600;font-style:italic;color:${$.tinta}}
${a} .kh-nama.kh-panjang{font-size:30px}
${a} .kh-dan{font-family:${d.cormorant};font-size:38px;font-style:italic;color:${$.tintaMuda}}
${a} .kh-ortu,${a} .kh-ortu b{color:${$.tinta}}
${a} .kh-ig{font-size:14px;color:${$.tintaMuda}}
/* kartu = papan putih bersudut bulat berbingkai kuningan (kartu rapi di atas latar menerus) */
${a} .kh-acara-kartu,${a} .kh-rek{border:0;border-radius:16px;background:${$.putih};color:${$.tinta};box-shadow:0 0 0 2px ${$.emas},0 18px 24px -18px rgba(122,63,78,.55)}
${a} .kh-acara-kartu *,${a} .kh-rek *{color:${$.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${$.tintaMuda}!important}
${a} .kh-btn{border-radius:999px;border-color:${$.pinkTua};color:${$.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi,${a} .kh-rek .kh-btn-isi{background:${$.pinkTua};border-color:${$.pinkTua};color:${$.putih}}
${a} .kh-hitung>div{border:0;border-radius:14px;background:${$.putih};color:${$.tinta};box-shadow:0 0 0 2px ${$.emas}}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${$.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${$.tintaMuda}}
/* penyela = foto selebar layar sebagai LATAR bertepi rumbai bergerigi (cara tampil kedua) */
${a} .tu-fb.tu-fb-penyela{position:relative;width:calc(100% + 52px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0}
${a} .tu-fb.tu-fb-penyela::before{content:'';position:absolute;left:0;right:0;top:-1px;z-index:3;height:14px;pointer-events:none;background:radial-gradient(circle at 12px 0,${$.mint} 0 11px,transparent 11.5px) 0 0/24px 14px repeat-x}
/* galeri = petak berpita bergaris (cara tampil ketiga), tata polaroid mesin */
${a} .ko-pita{border:6px solid ${$.putih};background:${$.putih};box-shadow:0 14px 18px -12px rgba(122,63,78,.5);overflow:visible!important}
${a} .ko-pita>.kh-foto-isi,${a} .ko-pita>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .ko-pita::before{content:'';position:absolute;z-index:3;left:50%;top:-12px;width:60px;height:18px;margin-left:-30px;background:repeating-linear-gradient(90deg,${$.pink} 0 7px,${$.krem} 7px 14px);box-shadow:0 2px 3px rgba(122,63,78,.25);transform:rotate(-4deg)}
${a} .tu-fb.tu-fb-penutup{width:132px;height:132px;border-radius:50%;border:6px solid ${$.emas};box-shadow:0 0 0 3px ${$.putih},0 14px 20px -14px rgba(122,63,78,.6)}
${a} .kh-f label{color:${$.tintaMuda}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1.5px solid ${$.emas};border-radius:12px;background:${$.putih};color:${$.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border:1.5px solid ${$.emas};border-radius:12px;color:${$.tinta}}
${a} .kh-uc{border-top:1.5px solid rgba(214,178,106,.5)}
${a} .kh-uc b{font-size:14px;color:${$.tinta}}
${a} .kh-uc span{font-size:14px;color:${$.tintaMuda}}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${$.tinta}}
${a} .kh-isi .tu-video-bingkai{background:${$.tinta};color:${$.putih}}
${a} .kh-isi .tu-video-sampul{background:radial-gradient(120% 95% at 50% 18%,${$.tintaMuda},${$.tinta} 70%);color:${$.putih}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${$.tintaMuda}}
@media (prefers-reduced-motion:reduce){${a} .ko-medali,${a} .ko-masuk,${a} .ko-kuda,${a} .ko-manik,${a} .ko-rumbai-i,${a} .ko-kibar,${a} .ko-bendera,${a} .ko-atap,${a} .ko-tiang,${a} .ko-alas,${a} .ko-hero-lampu,${a} .ko-hero-cermin,${a} .ko-hero-pita,${a} .ko-hero-tiang{animation:none!important}}
`}const Mk={tema:uk,idAkar:"pastelKomidi",aw:"ko",durasiBuka:2600,kamus:fa(),adegan:"taman",bingkai:wk,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:jk,sampul:yk,hero:vk},no={"h166-pakis":[320,513],"h166-kosmos":[300,738],"h166-renda":[320,511],"h166-mawar":[280,463],"h166-eukaliptus":[320,452],"h166-ginkgo":[280,309],"h166-selotip":[220,78],"h166-label":[520,353],"h166-amplop":[380,487],"h166-kaca":[300,649],"h166-aster":[196,529],"h166-ek":[225,317],"h166-mapel":[222,286],"h166-halaman":[720,1290],"h166-pita":[600,300],"h166-ubin":[256,256]},w={kertas:"#EFE6D3",kertasMuda:"#F6F0E2",tinta:"#46392A",tinta2:"#6A5843",mawar:"#A9616B",mawarTua:"#7E3F4B",mawarMuda:"#C98E90",hijau:"#7F8A62",hijauTua:"#5B6646",hijauMuda:"#A2A980",sage:"#8FA08F",lavender:"#8C7CA3",lavenderTua:"#66587F",krem:"#F3EAD2",kuning:"#C9A24A",batang:"#6B5A3E"},ra=a=>a.toFixed(1);function tt(a,t,e,n,r,o,s=!0){const p=n/2;return`<g transform="translate(${ra(a)} ${ra(t)}) rotate(${ra(r)})"><path d="M0 0 C${ra(p)} ${ra(-e*.3)} ${ra(p*.8)} ${ra(-e*.78)} 0 ${ra(-e)} C${ra(-p*.8)} ${ra(-e*.78)} ${ra(-p)} ${ra(-e*.3)} 0 0Z" fill="${o}" fill-opacity=".9"/>${s?`<path d="M0 -1 L0 ${ra(-e*.92)}" stroke="${w.hijauTua}" stroke-opacity=".55" stroke-width=".7" fill="none"/>`:""}</g>`}const zk=(()=>{let t="";for(let e=0;e<15;e+=1){const n=e/14,r=248-n*236,o=58+Math.sin(n*2.4)*10,s=46*(1-n*.8)+4,p=11*(1-n*.6)+2,l=e%3===0?w.hijauTua:e%3===1?w.hijau:w.hijauMuda;t+=tt(o,r,s,p,-62+n*18,l,!1)+tt(o,r,s*.96,p,62-n*18,l,!1)}return`<svg viewBox="0 0 120 260" aria-hidden="true"><path d="M60 258 C58 200 70 140 62 76 C58 44 60 24 64 8" fill="none" stroke="${w.batang}" stroke-width="2.2" stroke-linecap="round"/>${t}</svg>`})(),Fk=(()=>{const t=[[0,26,18,w.mawarMuda],[70,24,17,w.mawar],[140,25,18,w.mawarMuda],[210,24,17,w.mawar],[280,25,16,w.mawarMuda],[35,17,13,w.mawar],[125,16,12,w.mawarTua],[215,16,12,w.mawar],[305,15,11,w.mawarTua]].map(([e,n,r,o])=>`<ellipse cx="0" cy="${ra(-n*.45)}" rx="${ra(r*.72)}" ry="${ra(n*.62)}" transform="rotate(${e})" fill="${o}" fill-opacity=".82" stroke="${w.mawarTua}" stroke-opacity=".45" stroke-width=".9"/>`).join("");return`<svg viewBox="0 0 110 230" aria-hidden="true">
<path d="M56 228 C52 190 62 150 54 112 C50 92 54 70 56 56" fill="none" stroke="${w.batang}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M54 150 l-4 -3 M57 128 l4 -3 M55 176 l-4 -2" stroke="${w.batang}" stroke-width="1.6" stroke-linecap="round"/>
${tt(54,140,46,22,-58,w.hijau)}${tt(56,172,40,20,52,w.hijauTua)}${tt(55,100,30,15,40,w.hijauMuda)}
<g transform="translate(56 50)">${t}<circle r="7" fill="${w.mawarTua}" fill-opacity=".85"/><path d="M-4 1 C-2 -4 3 -4 4 1" fill="none" stroke="${w.mawarMuda}" stroke-width="1"/></g>
<path d="M44 64 C48 72 52 74 56 74 C60 74 64 72 68 64" fill="${w.hijauTua}" fill-opacity=".8"/>
<ellipse cx="24" cy="206" rx="7" ry="11" transform="rotate(-40 24 206)" fill="${w.mawar}" fill-opacity=".7" stroke="${w.mawarTua}" stroke-opacity=".4"/>
<ellipse cx="88" cy="196" rx="6" ry="9" transform="rotate(30 88 196)" fill="${w.mawarMuda}" fill-opacity=".75" stroke="${w.mawarTua}" stroke-opacity=".4"/>
</svg>`})(),Ek=(()=>{let a="";for(let t=0;t<18;t+=1){const e=12+t*5.2,n=t%2?1:-1,r=t%3===0?w.lavenderTua:w.lavender;a+=`<ellipse cx="${ra(30+n*4)}" cy="${ra(e)}" rx="3.6" ry="5.4" transform="rotate(${n*28} ${ra(30+n*4)} ${ra(e)})" fill="${r}" fill-opacity=".88"/>`}return`<svg viewBox="0 0 60 220" aria-hidden="true"><path d="M30 218 C28 170 32 120 30 8" fill="none" stroke="${w.hijauTua}" stroke-width="1.8" stroke-linecap="round"/>${tt(30,170,34,6,-24,w.sage)}${tt(30,150,30,5,26,w.sage)}${a}</svg>`})(),Bk=(()=>{const a=(t,e,n)=>{let r="";for(let o=0;o<12;o+=1)r+=`<ellipse cx="${ra(t)}" cy="${ra(e-n*.62)}" rx="${ra(n*.2)}" ry="${ra(n*.42)}" transform="rotate(${o*30} ${ra(t)} ${ra(e)})" fill="${w.krem}" stroke="${w.tinta2}" stroke-opacity=".28" stroke-width=".6"/>`;return`${r}<circle cx="${ra(t)}" cy="${ra(e)}" r="${ra(n*.28)}" fill="${w.kuning}"/><circle cx="${ra(t-n*.06)}" cy="${ra(e-n*.06)}" r="${ra(n*.12)}" fill="#DDBB66"/>`};return`<svg viewBox="0 0 100 130" aria-hidden="true"><path d="M50 128 C50 96 46 70 30 40 M50 98 C56 76 64 62 74 48 M50 110 C52 92 50 80 52 70" fill="none" stroke="${w.hijauTua}" stroke-width="1.5" stroke-linecap="round"/>${tt(48,116,18,6,-50,w.sage)}${tt(52,104,16,5,54,w.sage)}${a(30,34,22)}${a(75,44,18)}${a(52,64,14)}</svg>`})(),Tk=(()=>{let a="";for(let t=0;t<8;t+=1){const e=t/7,n=196-e*178,r=44+Math.sin(e*3)*6,o=t%2?1:-1,s=13-e*5;a+=`<g transform="translate(${ra(r+o*(s+1))} ${ra(n)})"><circle r="${ra(s)}" fill="${t%2?w.sage:"#9DB0A0"}" fill-opacity=".86" stroke="${w.hijauTua}" stroke-opacity=".3" stroke-width=".7"/><path d="M${-o*s} 0 L${ra(o*s*.6)} 0" stroke="${w.hijauTua}" stroke-opacity=".35" stroke-width=".6"/></g>`}return`<svg viewBox="0 0 90 210" aria-hidden="true"><path d="M44 208 C40 160 52 110 44 60 C42 40 46 22 50 8" fill="none" stroke="${w.batang}" stroke-width="1.8" stroke-linecap="round"/>${a}</svg>`})(),Lk=(()=>{const a=[],t=[],e=[[16,22],[30,12],[46,8],[62,14],[76,26],[22,44],[40,30],[58,34],[72,52],[34,58],[52,52]];for(const[n,r]of e){t.push(`M45 148 Q${ra((45+n)/2+(n<45?-6:6))} ${ra((148+r)/2)} ${n} ${r}`);for(let o=0;o<4;o+=1)a.push([n+o*7%9-4,r+o*5%7-3])}return`<svg viewBox="0 0 90 150" aria-hidden="true"><path d="${t.join(" ")}" fill="none" stroke="${w.hijau}" stroke-width=".9" stroke-opacity=".9"/>${a.map(([n,r],o)=>`<circle cx="${n}" cy="${r}" r="${o%3?2.1:2.8}" fill="#FBF6EA" stroke="${w.tinta2}" stroke-opacity=".25" stroke-width=".5"/>`).join("")}</svg>`})();(()=>{const a=(t,e,n,r,o,s)=>{const p=t.replace(/^<svg viewBox="([^"]+)"[^>]*>/,'<svg viewBox="$1" x="0" y="0" width="'+r+'" height="'+o+'">');return`<g transform="translate(${e} ${n}) rotate(${s})">${p}</g>`};return`<svg viewBox="0 0 360 110" aria-hidden="true">${a(zk,20,104,48,110,-82)}${a(Tk,112,98,40,92,-96)}${a(Fk,150,108,52,108,-70)}${a(Ek,236,80,26,96,-104)}${a(Bk,262,98,54,70,-88)}${a(Lk,300,94,48,80,-66)}</svg>`})();const Ck=`<svg viewBox="0 0 40 40" aria-hidden="true">${tt(20,36,30,12,0,w.hijau)}${tt(20,30,14,6,-46,w.hijauMuda,!1)}${tt(20,30,14,6,46,w.hijauMuda,!1)}</svg>`,bt=a=>`url("data:image/svg+xml,${encodeURIComponent(a.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}")`;function xr(a,t,e,n=0){const r=[[0,26,18,w.mawarMuda],[70,24,17,w.mawar],[140,25,18,w.mawarMuda],[210,24,17,w.mawar],[280,25,16,w.mawarMuda],[35,17,13,w.mawar],[125,16,12,w.mawarTua],[215,16,12,w.mawar],[305,15,11,w.mawarTua]];return`<g transform="translate(${a} ${t}) rotate(${n}) scale(${e})">${r.map(([o,s,p,l])=>`<ellipse cx="0" cy="${ra(-s*.45)}" rx="${ra(p*.72)}" ry="${ra(s*.62)}" transform="rotate(${o})" fill="${l}" fill-opacity=".84" stroke="${w.mawarTua}" stroke-opacity=".45" stroke-width="${ra(.9/e)}"/>`).join("")}<circle r="7" fill="${w.mawarTua}" fill-opacity=".85"/></g>`}function js(a,t,e){return`<g transform="translate(${a} ${t}) rotate(${e})"><path d="M0 0 C-7 -6 -6 -18 0 -24 C6 -18 7 -6 0 0Z" fill="${w.mawar}" fill-opacity=".85" stroke="${w.mawarTua}" stroke-opacity=".5" stroke-width=".8"/><path d="M-6 -2 L0 4 L6 -2 C4 2 -4 2 -6 -2Z" fill="${w.hijauTua}"/></g>`}function ii(a,t,e,n=1){return`<g transform="translate(${a} ${t}) rotate(${e}) scale(${n})"><path d="M0 0 L0 -44" stroke="${w.batang}" stroke-width="1.3"/>${tt(0,-44,22,12,0,w.hijau)}${tt(0,-30,20,11,-58,w.hijauTua)}${tt(0,-30,20,11,58,w.hijauMuda)}${tt(0,-14,18,10,-64,w.hijau)}${tt(0,-14,18,10,64,w.hijauTua)}</g>`}`${w.batang}${w.batang}${w.batang}${ii(44,410,-40,1.1)}${ii(84,330,52,1)}${ii(118,250,-46,.95)}${ii(160,150,48,.9)}${ii(196,70,-30,.75)}${ii(128,372,70,.8)}${xr(214,18,1.15,10)}${xr(46,196,1,-20)}${xr(222,196,.9,30)}${js(138,384,130)}${js(102,246,-30)}${w.mawar}${w.mawarTua}${w.mawarMuda}${w.mawarTua}`;const Ms="floral-herbarium",Dk="#floralHerbarium",_k=Dk,ni=va,cl="'Special Elite','Courier New',monospace",sa=a=>Math.round(a*100)/100,gt=`
`,ml=a=>Object.prototype.hasOwnProperty.call(no,`h166-${a}`),mt=(a,t)=>ml(a)?sa(t*no[`h166-${a}`][1]/no[`h166-${a}`][0]):t,oe=a=>`background-image:${Q(`h166-${a}`)}`,Nk={id:Ms,nama:"Herbarium",keluarga:"floral",deskripsi:"Tiga foto kalian ditempel di halaman herbarium, di antara bunga kering berselotip. Diketuk, selotipnya lepas satu-satu dan kita masuk ke foto yang paling besar.",palet:{kertas:w.kertas,kertas2:w.kertasMuda,tinta:w.tinta,aksen:w.mawar,aksen2:w.hijau,lain:{mawarTua:w.mawarTua}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"bunga-lepas",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Halaman herbarium"),kurasi:"tayang",paket:"eksklusif",pratinjau:`tema/pratinjau/${Ms}.jpg`},bl=["sampul","galeri","galeri"],Ae={f1:{x:16,y:108,w:166,h:190,r:-4},f2:{x:204,y:4,w:116,h:146,r:4},f3:{x:170,y:270,w:168,h:108,r:3},tepi:7},ri={x:194,y:84,w:142,r:5},ro=[["b1","renda",-6,2,96,-10,-330,-250,-40,.88,1.2],["b2","eukaliptus",-18,214,84,12,-340,60,-32,.96,1.26],["b3","ginkgo",24,328,76,-18,-300,300,50,1.06,1.34],["b4","kosmos",160,14,132,22,360,-320,30,.84,1.42],["b5","mawar",282,220,86,-24,330,270,40,1,1.34]],Pk=[["b4",.4],["b1",.52],["b5",.64],["b2",.76],["b3",.88]],Gk=.6,Kk={x:246,y:14,w:112,r:-32,dx:420,dy:-400,dr:-24,tunda:.83,lama:1.05},Ne={kiri:.073,atas:.034,kanan:.927,bawah:.433},$l={kepala:{tunda:.04,lama:.6},tombol:{tunda:.05,lama:.5},kepada:{tunda:.1,lama:.62},label:{tunda:.06,lama:.74},getar:{tunda:.1},kamera:{tunda:.5,lama:2},lurus:{tunda:.5,lama:1.96},garis:{tunda:.52,lama:1.6},kertas:{tunda:.54,lama:2},sibak:{f2:[.76,1.52,160,-300],f3:[.8,1.44,220,300],amplop:[.7,1.46,200,-260]},balik:{tunda:2.5,lama:.26,lama2:.28,tampak:2.72},label1:{tunda:2.66,lama:.9},kata:{tunda:2.86,selang:.12,lama:.66},tgl:{tunda:3.12,lama:.56},cahaya:{tunda:1.5,lama:1.2}},Un=900,Hk={susut:369,naik:.25,kakiF3:392,sela:20,selaP:1/6,label:.14,kepada:.15,tombol:.07,judul:.17},xi={cx:180,cy:300,w:260,r:-2},Zn=xi.w/Ae.f1.w,zs={x:Ae.f1.x+Ae.f1.w/2,y:Ae.f1.y+(Ae.f1.h+2*Ae.tepi)/2},Fs={x:sa((180-zs.x)*Zn),y:sa(xi.cy-58-zs.y*Zn)},Ik=4200,Sk=["rsvp"],Rk="pita-tekan";function Ji(a){return i("b",{class:`hb-selotip ${a}`,"aria-hidden":"true"})}function Uk(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"hb-tamu"})??(p?i("p",{class:"hb-tamu"},p):null),{sel:u,satu:h}=pa(a,bl,void 0,!0),g=T=>u[T]?La(a,u[T],"hb-foto"):i("div",{class:"hb-foto hb-kosong"}),c=()=>[1,2,3,4].map(T=>i("b",{class:`hb-sd hb-sd${T}`})),y={b1:"hb-ayun-a",b4:"hb-ayun-b"};return i("div",{class:`hb-sampul${h?" fs-satu":""}`},i("i",{class:"hb-garis","aria-hidden":"true"}),i("p",{class:"hb-kepala"},e.judul),i("div",{class:"hb-panggung"},i("div",{class:"hb-cetak hb-f1"},i("div",{class:"hb-bidang"},g(0)),Ji("hb-s1")),h?null:i("div",{class:"hb-cetak hb-f2"},i("div",{class:"hb-bidang"},g(1))),h?null:i("i",{class:"hb-kantong","aria-hidden":"true"}),h?null:i("div",{class:"hb-cetak hb-f3"},i("div",{class:"hb-bidang"},g(2)),...c(),Ji("hb-s3"))),i("div",{class:"hb-taman","aria-hidden":"true"},...ro.map(([T])=>ka(`hb-bunga hb-${T}`,y[T]??"",i("b",{class:"hb-ikat"}))),ka("hb-kaca","",i("i",{class:"hb-lensa"},i("i",{class:"hb-kilau hv-hidup"})))),i("div",{class:"hb-label"},a.paskan(i("p",{class:"hb-nama"},`${n} & ${r}`),20),i("p",{class:"hb-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??"")),i("div",{class:"hb-kepada"},i("p",{class:"hb-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"hb-buka"},e.teksTombol)))}function Zk(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto hb-tempel ${e}`},a,Ji("hb-s1")):i("div",{class:`kh-foto hb-sudut ${e}`},a,i("b",{class:"hb-sd hb-sd1"}),i("b",{class:"hb-sd hb-sd2"}),i("b",{class:"hb-sd hb-sd3"}),i("b",{class:"hb-sd hb-sd4"}))}const Ok=[{n:"h-mawar",g:"mawar",x:-22,y:40,w:110,r:-30,px:-64,dari:[-200,-260,-50],tunda:1.1,lama:1.1},{n:"h-renda",g:"renda",x:276,y:196,w:112,r:14,px:-96,dari:[260,-60,40],tunda:1.22,lama:1.12},{n:"h-pakis",g:"pakis",x:-42,y:330,w:150,r:28,px:-126,dari:[-260,220,50],tunda:1.36,lama:1.18},{n:"h-kaca",g:"kaca",x:262,y:414,w:104,r:26,px:-172,dari:[240,200,30],tunda:1.5,lama:1.12}],kn={geser:[1.25,-1.557],batasX:27.2,putar:-.1875},Vk={geser:-.125},fr={px:40,zoom:1.12},Qk={px:-22},Yk={y:486,w:248,h:104,turun:300};function Xk(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,bl,void 0,!0),s=o?za(a,o,"hb-hero-foto",!0):null,p=(l,u="",...h)=>ka(`hb-${l} hv-px`,u,...h);return i("section",{class:"kh-hero hb-hero"},p("h-kertas"),i("div",{class:"hb-h-klip"},i("div",{class:"hb-pg gu-lewati"},i("i",{class:"hb-h-cahaya hv-hidup","aria-hidden":"true"}),p("h-mawar","hb-h-mawar-h"),p("h-renda","hb-h-renda-h"),p("h-cetak","",i("div",{class:"hb-h-bidang"},s??i("div",{class:"hb-hero-foto hb-kosong"})),Ji("hb-s1"),Ji("hb-s2")),p("h-pakis","hb-h-pakis-h",i("b",{class:"hb-ikat"})),i("div",{class:"hb-h-label"},i("div",{class:"hb-tirai"},a.paskan(i("p",{class:"hb-hero-nama",...a.ketuk("nama")},...Ve(e,i("span",{class:"hb-dan"}," & "),n)),20)),i("div",{class:"hb-tirai"},i("p",{class:"hb-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??""))),p("h-kaca","",i("i",{class:"hb-lensa"},i("i",{class:"hb-kilau hb-kilau-h hv-hidup"}))))))}const Eo=[-24,-12,68,90],Wk=110,Jk=290,qk=10,ie=[550,640,812,844],ah=76,th=.93,eh=176,Es="kiri",ih={ayat:625,mempelai:1399,acara:1223,hitungMundur:800,cerita:679,galeri:1035,rsvp:987,amplop:751,penutup:851},Dt=[["eukaliptus",112,[50,70]],["kosmos",92,[50,66]],["ek",106,[52,18]],["renda",112,[50,74]],["amplop",108,[50,8]],["mapel",128,[52,20]],["aster",80,[50,72]],["mawar",108,[48,72]],["pakis",108,[50,76]],["kaca",96,[50,72]],["ginkgo",118,[40,80]]],nh={ginkgo:0,amplop:0},Bs={naik:140,rasio:2},rh={},yr=[{s:1,r:4,cermin:!1,k:3},{s:.92,r:-4,cermin:!0,k:4},{s:1.04,r:0,cermin:!1,k:3},{s:.88,r:7,cermin:!0,k:4},{s:1.1,r:-6,cermin:!1,k:3}],wr=a=>a>8e3?4:3,vr=1700,oh=(a,t,e)=>a*Math.abs(Math.cos(e*Math.PI/180))+t*Math.abs(Math.sin(e*Math.PI/180));function sh(a,t,e,n,r){if(!ml(a))return null;let o=t;const s=h=>Wk-oh(h,mt(a,h),r.r)/2-h/2;for(;o>60&&((s(o)+o)/o<th||mt(a,o)>eh);)o-=2;const p=Math.round(s(o)),[l,u]=r.ikat;return{aset:a,m:2*Math.abs(Eo[r.k-1]),isi:`${Q("h166-selotip")},${Q(`h166-${a}`)}`,gaya:`background-position:${l}% ${u}%,center;background-size:${Math.round(Math.min(56,o*.44))}px auto,contain;background-repeat:no-repeat`,k:r.k,x:p,y:n,w:o,h:mt(a,o),masuk:e,...r.r?{r:r.r}:{},...r.cermin?{cermin:!0}:{},...r.hidup?{hidup:r.hidup}:{}}}const oo=(a,t,e)=>a.y-a.m*Math.min(1,Math.max(0,(t+e-a.y)/(a.h+e)));function oi(a,t,e=qk){if(a.y-a.m>=t.y+t.h+e||t.y-t.m>=a.y+a.h+e)return!1;for(const n of ie){const r=Math.min(a.y,t.y)-n-10,o=Math.max(a.y+a.h,t.y+t.h)+10;for(let s=r;s<=o;s+=6){const p=oo(a,s,n),l=oo(t,s,n);if((p+a.h>s&&p<s+n||l+t.h>s&&l<s+n)&&p<l+t.h+e&&l<p+a.h+e)return!0}}return!1}function ph(a){const t=(c,y,T=1)=>{const[H,V,X]=Dt[c%Dt.length],na=n.flatMap(P=>P.benda.filter(Y=>Y.aset===H)),W=nh[H],la=P=>{const Y=yr[(na.length+P)%yr.length];return sh(H,Math.round(V*T*(W!==void 0?Y.s>=1?Y.s:2-Y.s:Y.s)),Es,0,{r:W??Y.r,cermin:Y.cermin,k:y??Y.k,ikat:X,...H==="kosmos"?{hidup:"apung"}:{}})},ia=P=>`${P.w}|${P.r??0}|${P.cermin??!1}|${P.k}`;for(let P=0;P<yr.length;P+=1){const Y=la(P);if(!na.some(Ca=>ia(Ca)===ia(Y)))return Y}return la(0)},e=c=>Math.max(0,c.m-ah),n=a.map(c=>({nama:c.nama,sisi:Es,benda:[]})),r=a.map(c=>c.hindar.map(([y,T,H])=>({y,h:T-y,m:H}))),o=[];a.reduce((c,y,T)=>(o[T]=c,c+y.tinggi),0);const s=a.reduce((c,y)=>c+y.tinggi,0),p=(c,y,T,H)=>{const V=n[c].benda,X=e(y),na=a[c].tinggi-8-y.h;if(na<X)return null;const W=ia=>!r[c].some(P=>oi({y:ia,h:y.h,m:y.m},P))&&!V.some(P=>oi({y:ia,h:y.h,m:y.m},P)),la=Math.min(na,Math.max(X,Math.round(T)));for(let ia=0;ia<=H;ia+=6)for(const P of[la+ia,la-ia])if(P>=X&&P<=na&&W(P))return P;return null},l=Math.min(Math.max(1,Math.round(s/Jk)),Dt.length*wr(s)),u=s/l;let h=0;for(let c=0;c<l;c+=1){const y=u*(c+.5),T=Math.max(0,o.findIndex((X,na)=>y>=X&&y<X+a[na].tinggi));let H=null;const V=[];for(const X of[0,1,2])for(const na of[0,1,2])V.push([T,X,na]);for(const X of[T+1,T-1])V.push([X,0,0]);for(const[X,na,W]of V){if(X<0||X>=a.length)continue;const la=t(h+na);if(W===1&&la.k!==4)continue;const ia=W===1?t(h+na,3):W===2?t(h+na,3,.8):la,P=p(X,ia,y-o[X],u*.8);if(!(P!==null&&n.reduce((Y,Ca)=>Y+Ca.benda.filter(ea=>ea.aset===ia.aset).length,0)>=wr(s))&&!(P!==null&&n.some((Y,Ca)=>Y.benda.some(ea=>ea.aset===ia.aset&&Math.abs(o[Ca]+ea.y-o[X]-P)<vr)))&&P!==null){H={j:X,b:ia,y:P},h+=na+1;break}}H&&(H.b.y=H.y,n[H.j].benda.push(H.b),n[H.j].benda.sort((X,na)=>X.y-na.y))}let g=0;for(let c=0;c<24;c+=1){const y=Ts(n,o,s,ie[0],.86,g);if(y===null)break;const T=y+ie[0]*.45,H=Math.max(0,o.findIndex((W,la)=>T>=W&&T<W+a[la].tinggi)),V=new Map;for(const W of n)for(const la of W.benda)V.set(la.aset,(V.get(la.aset)??0)+1);const X=Dt.map((W,la)=>h+la).sort((W,la)=>(V.get(Dt[W%Dt.length][0])??0)-(V.get(Dt[la%Dt.length][0])??0));let na=!1;for(const W of[H,H+1,H-1])if(!(W<0||W>=a.length)){for(const la of[1,.82,.72]){for(const ia of X){if((V.get(Dt[ia%Dt.length][0])??0)>=wr(s))continue;const P=t(ia,3,la),Y=p(W,P,T-o[W],220);if(Y===null)continue;const Ca=n.flatMap((Na,Ct)=>Na.benda.map(Vt=>({a:Vt.aset,y:o[Ct]+Vt.y}))),ea=o[W]+Y;if(Ca.some(Na=>Na.a===P.aset&&Math.abs(Na.y-ea)<vr))continue;const ma=Ca.filter(Na=>Na.y<=ea).sort((Na,Ct)=>Ct.y-Na.y)[0],Ga=Ca.filter(Na=>Na.y>ea).sort((Na,Ct)=>Na.y-Ct.y)[0];if(!(ma?.a===P.aset||Ga?.a===P.aset)){P.y=Y,n[W].benda.push(P),n[W].benda.sort((Na,Ct)=>Na.y-Ct.y),na=!0;break}}if(na)break}if(na)break}if(!na){const W=y+ie[0]*.45,la=n.flatMap((ia,P)=>ia.benda.map(Y=>({x:P,c:Y}))).filter(({x:ia,c:P})=>P.k===4&&o[ia]+P.y>y-300&&o[ia]+P.y<y+ie[0]+100).sort((ia,P)=>Math.abs(o[ia.x]+ia.c.y-W)-Math.abs(o[P.x]+P.c.y-W));for(const{x:ia,c:P}of la){const Y=2*Math.abs(Eo[2]),Ca={y:P.y,h:P.h,m:Y};if(!(r[ia].some(ea=>oi(Ca,ea))||n[ia].benda.some(ea=>ea!==P&&oi(Ca,ea)))){P.k=3,P.m=Y,na=!0;break}}}if(!na){const W=y+ie[0]*.45,la=n.flatMap((P,Y)=>P.benda.map(Ca=>({x:Y,c:Ca}))).filter(({x:P,c:Y})=>o[P]+Y.y>y-300&&o[P]+Y.y<y+ie[0]+100).sort((P,Y)=>Math.abs(o[P.x]+P.c.y-W)-Math.abs(o[Y.x]+Y.c.y-W)),ia=Math.max(g,y-ie[0]-300);for(const{x:P,c:Y}of la){const Ca=Y.y,ea=o[P]+Y.y+Y.h/2<W?1:-1;for(let ma=6;ma<=150&&!na;ma+=6){const Ga=Ca+ea*ma;if(Ga<e(Y)||Ga>a[P].tinggi-8-Y.h)break;const Na={y:Ga,h:Y.h,m:Y.m};if(r[P].some(Vt=>oi(Na,Vt))||n[P].benda.some(Vt=>Vt!==Y&&oi(Na,Vt))||n.some((Vt,S0)=>Vt.benda.some(pr=>pr!==Y&&pr.aset===Y.aset&&Math.abs(o[S0]+pr.y-o[P]-Ga)<vr)))continue;Y.y=Ga;const Ct=Ts(n,o,s,ie[0],.86,ia);Ct===null||Ct>y+60?na=!0:Y.y=Ca}if(na){n[P].benda.sort((ma,Ga)=>ma.y-Ga.y);break}}}na||(g=y+60)}return n}const lh=a=>Math.min(1,(a.w+Math.min(0,a.x))/a.w);function Ts(a,t,e,n,r=.8,o=0){for(let s=o;s<=e-n;s+=10){let p=!1;for(let l=0;l<a.length&&!p;l+=1)for(const u of a[l].benda){const h=t[l]+oo({y:u.y,h:u.h,m:u.m},s-t[l],n)-s;if(Math.max(0,Math.min(h+u.h,n)-Math.max(h,0))/u.h*lh(u)>=r){p=!0;break}}if(!p)return s}return null}ph(Object.entries(ih).map(([a,t])=>({nama:a,tinggi:t,hindar:rh[a]??[]})));const Ls={ayat:"A",mempelai:"L",acara:"B",hitungMundur:"O",cerita:"Z1",galeri:"T",rsvp:"P",amplop:"K",penutup:"A"},Qt=32,Ja=(a,t,e)=>({isi:Q(`h166-${a}`),w:t,h:mt(a,t),x:0,...e}),Yt=(a,t,e,n)=>({...Ja(a,t,n),isi:`${Q("h166-selotip")},${Q(`h166-${a}`)}`,gaya:`background-size:${Math.round(5600/t)}% auto,contain;background-position:${e[0]}% ${e[1]}%,center${n.gaya?`;${n.gaya}`:""}`}),dh={ayat:[Ja("pakis",170,{k:1,x:-42,y:40,dari:"bawah",r:-38,masuk:"kiri"}),Ja("eukaliptus",190,{k:1,x:56,y:66,dari:"bawah",r:18,masuk:"bawah"}),Yt("renda",146,[50,74],{k:2,x:44,y:34,dari:"bawah",r:-12,masuk:"bawah",hidup:"ayun"}),Ja("kosmos",104,{k:3,x:128,y:30,dari:"bawah",r:8,masuk:"tumbuh",tunda:8}),Ja("mawar",124,{k:3,kanan:112,y:8,dari:"bawah",r:22,masuk:"tumbuh",tunda:14}),Ja("kaca",120,{k:4,x:80,y:40,dari:"bawah",r:-56,masuk:"bawah",tunda:22})],mempelai:[Yt("ek",112,[52,18],{k:3,x:-26,y:20,r:-16,masuk:"kiri"}),Ja("aster",50,{k:4,kanan:92,y:4,r:14,masuk:"jatuh"})],acara:[Yt("mapel",122,[52,20],{k:3,x:-22,y:16,r:-18,masuk:"kiri"}),Ja("kosmos",60,{k:4,kanan:96,y:0,r:16,masuk:"jatuh",hidup:"ayun"}),Yt("ginkgo",118,[40,80],{k:3,x:-14,y:22,dari:"bawah",r:0,masuk:"kiri"})],hitungMundur:[Ja("eukaliptus",132,{k:3,x:-10,y:70,dari:"bawah",r:-24,masuk:"kiri"}),Ja("renda",96,{k:4,kanan:100,y:120,dari:"bawah",r:20,masuk:"bawah"})],cerita:[Yt("pakis",84,[50,76],{k:2,kanan:109,y:-5,r:-78,masuk:"atas"})],galeri:[Ja("aster",70,{k:3,x:-10,y:22,r:-14,masuk:"kiri"}),Yt("mapel",84,[52,20],{k:4,kanan:95,y:6,r:24,cermin:!0,masuk:"jatuh"})],rsvp:[Ja("eukaliptus",96,{k:2,x:-36,y:28,r:78,masuk:"kiri"}),Ja("pita",208,{k:3,x:"tengah",y:26,dari:"bawah",cermin:!0,masuk:"bawah"}),Yt("ginkgo",96,[40,80],{k:4,x:-12,y:64,dari:"bawah",r:-20,masuk:"kiri"})],amplop:[Ja("mapel",96,{k:1,x:164,y:18,r:30,masuk:"tumbuh"}),Yt("amplop",168,[50,8],{k:2,x:"tengah",y:40,masuk:"tumbuh",tunda:8})],penutup:[Ja("halaman",176,{k:1,x:"tengah",y:6,dari:"bawah",r:4,masuk:"bawah"}),Yt("renda",116,[50,74],{k:2,kanan:99,y:70,dari:"bawah",r:16,masuk:"bawah"}),Ja("kosmos",88,{k:3,x:2,y:96,dari:"bawah",r:-14,masuk:"kiri",hidup:"ayun"}),Ja("mawar",100,{k:3,kanan:111,y:-14,dari:"bawah",r:30,masuk:"tumbuh",tunda:12}),Ja("kaca",98,{k:4,x:30,y:-36,dari:"bawah",r:-36,masuk:"kiri",tunda:18})]},xl={tembus:!0,laju:Eo,bagian:dh},fl={w:264},uh=(()=>{const a=fl.w,t=mt("kaca",a);return{x:sa(Ne.kiri*a),y:sa(Ne.atas*t),w:sa((Ne.kanan-Ne.kiri)*a),h:sa((Ne.bawah-Ne.atas)*t),tinggi:t}})(),kh={w:160,h:140};function hh(a){const t=a?.querySelector(".kh-hitung");if(!a||!t)return a;const e=i("div",{class:"hb-lup"},i("i",{class:"hb-lup-kaca","aria-hidden":"true"}));return t.replaceWith(e),e.append(t,i("i",{class:"hb-lup-gbr","aria-hidden":"true"})),a}const Li=(()=>{const a="rgba(70,57,42,.38)",t="rgba(70,57,42,.2)",e=n=>`linear-gradient(${n},${n})`;return{luar:12,dalam:17,tegak:(n,r,o,s=n)=>[`${e(a)} left 12px top ${n}/1px ${r} no-repeat`,`${e(a)} right 12px top ${n}/1px ${r} no-repeat`,`${e(t)} left 17px top ${s}/1px ${o} no-repeat`,`${e(t)} right 17px top ${s}/1px ${o} no-repeat`].join(","),datar:n=>`${e(a)} left 12px ${n} 12px/calc(100% - 24px) 1px no-repeat,${e(t)} left 17px ${n} 17px/calc(100% - 34px) 1px no-repeat`}})();function gh(a){const t=uh,e=kh,n="rgba(70,57,42,.42)",r="rgba(251,247,236,.96)",o="0 14px 18px -16px rgba(60,40,20,.5)",s=Q("h166-selotip"),p=["aster","ek","mapel","ginkgo"];return`
/* BADAN d194 PANGGUNG: kertas herbarium menerus (ubin 256), sumbu TENGAH, kolom tulisan 296 (tepi ${Qt} kiri+kanan) */
${a} .kh-sek{position:relative;padding:96px ${Qt}px 72px}
${a} .kh-isi{overflow-y:clip}
${a} .kh-sek-isi{position:relative;z-index:1;max-width:296px;margin:0 auto;padding:0;background:none;box-shadow:none}
/* d200-c (Bolo 30 Nov: "Gas, tambah bingkai"): garis bingkai GANDA halaman sampul (.hb-garis: 1 px tinta .38 di 12 px +
   1 px tinta .2 di 17 px dari tepi) menerus di tepi kiri + kanan badan; tutup atas di ayat, tutup bawah di penutup.
   Latar CSS statis per section (bukan benda panggung, tanpa animasi): lorong kanan tidak lagi polos (B30). */
${a} .kh-sek{background:${Li.tegak("0","100%","100%")}}
${a} .kh-s-ayat{background:${Li.datar("top")},${Li.tegak("12px","calc(100% - 12px)","calc(100% - 17px)","17px")}}
${a} .kh-s-penutup{background:${Li.datar("bottom")},${Li.tegak("0","calc(100% - 12px)","calc(100% - 17px)")}}
${Lt(a,xl)}
${a}{--pg-kertas:${w.kertas}}
${a} .pg-i{filter:drop-shadow(0 2px 1px rgba(70,50,30,.2))}
${a}:not(.kh-terbuka) .pg-i{animation-play-state:paused!important}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:30px;height:30px;margin:0 auto 10px;background:${bt(Ck)} center/contain no-repeat}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;font-style:italic;line-height:1.08;color:${w.tinta}}
${a} .kh-nama{font-family:${d.cormorant};font-size:34px;font-weight:500;font-style:italic;color:${w.tinta}}
${a} .kh-nama.kh-panjang{font-size:27px}
${a} .kh-dan{color:${w.mawar}}
${a} .kh-btn,${a} .kh-hitung>div,${a} .kh-rek,${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input,${a} .kh-pilih label,${a} .kh-step button{border-radius:2px}
/* A (ayat): adegan meja di kaki section, tulisan di langit kertas atas */
${a} .kh-s-ayat{min-height:var(--tu-layar,720px);padding:84px 40px 372px}
${a} .kh-s-ayat blockquote{font-size:21px;line-height:1.5}
${a} .kh-s-ayat .kh-sek-isi{display:flex;flex-direction:column;justify-content:center;min-height:calc(var(--tu-layar,720px) - 456px)}
/* L (mempelai): tiap orang dalam LENGKUNG kertas berbingkai garis ganda, spesimen di kaki lengkung */
${a} .kh-s-mempelai{padding:150px ${Qt}px 96px}
${a} .kh-s-mempelai .kh-orang{position:relative;width:min(264px,100%);margin:46px auto 0;padding:16px 16px 26px;background:${r};border-radius:132px 132px 3px 3px;box-shadow:0 0 0 1px ${n},inset 0 0 0 7px ${r},inset 0 0 0 8px rgba(70,57,42,.3),0 18px 22px -16px rgba(60,40,20,.5)}
${a} .kh-s-mempelai .kh-orang .hb-sudut{width:100%;margin:0 0 16px;padding:0;border-radius:116px 116px 2px 2px;overflow:hidden!important;transform:none;box-shadow:inset 0 0 0 1px rgba(70,57,42,.3)}
${a} .kh-s-mempelai .kh-orang .hb-sudut>*{border-radius:inherit}
${a} .kh-s-mempelai .kh-orang .hb-sd{display:none}
${a} .kh-s-mempelai .kh-orang:not(.kh-berdua) .kh-nama:first-child{margin-top:34px}
${a} .kh-s-mempelai .kh-orang::before,${a} .kh-s-mempelai .kh-orang::after{content:'';position:absolute;z-index:-1;bottom:-18px;pointer-events:none;background:center/contain no-repeat;filter:drop-shadow(0 2px 1px rgba(70,50,30,.2))}
${a} .kh-s-mempelai .kh-orang::before{left:-52px;width:76px;height:${sa(mt("aster",76))}px;background-image:${Q("h166-aster")};rotate:-16deg}
${a} .kh-s-mempelai .kh-orang::after{right:-50px;width:98px;height:${sa(mt("pakis",98))}px;background-image:${Q("h166-pakis")};rotate:14deg}
${a} .kh-s-mempelai .kh-orang:nth-of-type(2n)::before{width:104px;height:${sa(mt("ginkgo",104))}px;background-image:${Q("h166-ginkgo")};rotate:-28deg;bottom:-8px}
${a} .kh-s-mempelai .kh-orang:nth-of-type(2n)::after{width:92px;height:${sa(mt("eukaliptus",92))}px;background-image:${Q("h166-eukaliptus")};rotate:22deg}
${a} .kh-s-mempelai .kh-dan{margin-top:30px}
/* B (acara): bingkai label setinggi section, garis ganda, selotip di dua sudut atas */
${a} .kh-s-acara{padding:150px ${Qt}px 160px}
${a} .kh-s-acara .kh-sek-isi{padding:34px 20px 30px;background:${r};box-shadow:0 0 0 1px ${n},${o};outline:1px solid rgba(70,57,42,.28);outline-offset:-8px}
${a} .kh-s-acara .kh-sek-isi::before,${a} .kh-s-acara .kh-sek-isi::after{content:'';position:absolute;top:-10px;width:66px;height:24px;background:${s} center/100% 100% no-repeat;opacity:.92}
${a} .kh-s-acara .kh-sek-isi::before{left:-16px;rotate:-36deg}
${a} .kh-s-acara .kh-sek-isi::after{right:-16px;rotate:36deg}
${a} .kh-acara-kartu{margin-top:16px;padding:20px 0 6px;border:0;border-top:1px dashed rgba(70,57,42,.4);border-radius:0;outline:0;background:none;box-shadow:none}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${w.tinta2}!important}
/* O (hitung mundur): angka DI lensa kaca pembesar besar; foto penyela = cetak tempel miring di atas judul */
${a} .kh-s-hitungMundur{padding:110px ${Qt}px 120px}
${a} .tu-fb.tu-fb-penyela{width:min(236px,80%);max-width:none;margin:0 auto 34px;aspect-ratio:4/3;border-radius:0;border:7px solid #FBF8F0;box-shadow:0 12px 16px -12px rgba(60,40,20,.55);rotate:-3deg}
${a} .hb-lup{position:relative;width:${fl.w}px;height:${t.tinggi}px;margin:18px auto 0}
${a} .hb-lup-gbr{position:absolute;inset:0;z-index:2;pointer-events:none;background:${Q("h166-kaca")} center/contain no-repeat;filter:drop-shadow(0 6px 5px rgba(60,40,20,.28))}
${a} .hb-lup-kaca{position:absolute;left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px;border-radius:50%;background:radial-gradient(circle at 36% 30%,rgba(255,255,255,.85),rgba(251,247,236,.6) 42%,rgba(222,205,170,.42) 100%)}
${a} .hb-lup .kh-hitung{position:absolute;z-index:1;left:${sa(t.x+(t.w-e.w)/2)}px;top:${sa(t.y+(t.h-e.h)/2)}px;width:${e.w}px;height:${e.h}px;margin:0;grid-template-columns:1fr 1fr;gap:4px 8px}
${a} .hb-lup .kh-hitung>div{padding:8px 0 2px;border:0;border-radius:0;background:none}
${a} .hb-lup .kh-hitung>div:nth-child(-n+2){border-bottom:1px dashed rgba(70,57,42,.35)}
${a} .hb-lup .kh-hitung b{font-size:36px;color:${w.tinta}}
${a} .hb-lup .kh-hitung span{margin-top:3px;font-size:10px;color:${w.tinta2}}
/* Z1 (cerita): garis jahitan SATU sisi (kiri: tombol musik di kanan bawah), label spesimen per babak */
${a} .kh-s-cerita{padding:110px ${Qt}px 80px}
${a} .kh-babak-wadah{position:relative;margin-top:22px;padding-left:46px}
${a} .kh-babak-wadah::before{content:'';position:absolute;left:17px;top:4px;bottom:4px;border-left:2px dashed ${n};transform-origin:50% 0}
${a} .kh-babak{position:relative;margin-top:18px;padding:14px 16px 16px;text-align:left;background:${r};box-shadow:0 0 0 1px rgba(70,57,42,.35),0 10px 14px -12px rgba(60,40,20,.45)}
${a} .kh-babak::before{content:'';position:absolute;left:-50px;top:4px;width:38px;height:62px;background:${Q("h166-aster")} center/contain no-repeat;filter:drop-shadow(0 2px 1px rgba(70,50,30,.2))}
${p.map((l,u)=>`${a} .kh-babak:nth-child(4n+${u+1})::before{background-image:${Q(`h166-${l}`)}}`).join(gt)}
${a} .kh-babak h3{font-family:${d.cormorant};font-style:italic;font-size:25px}
/* T (galeri): cetak tempel MIRING bergantian, saling tumpang sedikit, selotip di atas tiap cetak */
${a} .kh-s-galeri{padding:110px ${Qt}px 90px}
${a} .kh-galeri{display:flex!important;flex-direction:column;gap:0!important;padding:16px 0 0!important}
${a} .kh-galeri>.kh-bfoto{position:relative;width:70%!important;aspect-ratio:4/5!important;height:auto!important;margin:-12px auto 0!important;border-radius:0!important;border:7px solid #FBF8F0;box-shadow:0 12px 16px -12px rgba(60,40,20,.55);overflow:visible!important;rotate:-4deg;translate:-14% 0;grid-column:auto!important}
${a} .kh-galeri>.kh-bfoto:nth-child(2n){rotate:5deg;translate:14% 0;z-index:1}
${a} .kh-galeri>.kh-bfoto:nth-child(3n){width:84%!important;aspect-ratio:4/3!important;rotate:-2deg;translate:0 0;z-index:2}
${a} .kh-galeri>.kh-bfoto:first-child{margin-top:0!important}
${a} .kh-galeri>.kh-bfoto:only-child{width:84%!important;rotate:-3deg;translate:0 0}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .hb-tempel .hb-s1{left:50%;top:-12px;margin-left:-25px;transform:rotate(-5deg)}
/* P (rsvp): pita bunga tekan di ATAS (pemisah berat) + pita & ginkgo di bawah; formulir di kartu kertas tenang */
${a} .kh-s-rsvp{padding:44px ${Qt}px 236px}
${a} .hb-berat{position:relative;width:min(260px,88%);aspect-ratio:${Bs.rasio};margin:0 auto 22px;pointer-events:none;${oe("pita")};background-size:contain;background-position:50% 50%;background-repeat:no-repeat}
${a} .hb-ringan .hb-berat{display:none}
@keyframes hb-pita{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-${Bs.naik}px,0)}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${a} .hb-berat{animation:hb-pita linear both;animation-timeline:view();animation-range:cover}}}
${a} .kh-s-rsvp .kh-sek-isi{padding:26px 18px 24px;background:${r};box-shadow:0 0 0 1px rgba(70,57,42,.3),${o}}
/* K (amplop): amplop kraft = kepala section (benda panggung), kartu rekening = label spesimen */
${a} .kh-s-amplop{padding:286px ${Qt}px 96px}
${a} .kh-rek{background:${r};border:1px solid ${n};outline:1px solid rgba(70,57,42,.22);outline-offset:-6px}
/* A (penutup): kembali ke meja sampul: tulisan di langit atas, cetak penutup di meja bersama spesimen + kaca */
${a} .kh-s-penutup{min-height:var(--tu-layar,720px);padding:84px 36px 128px}
${a} .kh-s-penutup .kh-sek-isi{display:flex;flex-direction:column;align-items:center}
${a} .tu-fb.tu-fb-penutup{order:9;width:132px;height:162px;margin:42px 0 0;border-radius:0;border:7px solid #FBF8F0;box-shadow:0 14px 18px -12px rgba(60,40,20,.55);transform:none;rotate:none}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${w.tinta}}
${a} .kh-s-penutup .kh-tutup-kami{margin-top:20px}
/* tanpa cetak penutup (tanpa foto): halaman kosong di meja tidak digambar (terbaca bingkai foto gagal) */
${a} .kh-s-penutup.hb-tanpa-cetak>.pg>.pg-n0{display:none}
${a} .kh-s-penutup .kh-tutup-salam{margin-top:12px}
/* gerak masuk badan milik tema (transform saja, view() timeline; reduced-motion = diam) */
@keyframes hb-lup-masuk{from{transform:translate3d(0,70px,0) rotate(9deg)}to{transform:none}}
@keyframes hb-jahit{from{transform:scaleY(0)}to{transform:none}}
@keyframes hb-kaki{from{transform:translate3d(0,30px,0)}to{transform:translate3d(0,-30px,0)}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${a} .hb-lup{animation:hb-lup-masuk cubic-bezier(.22,.61,.36,1) both;animation-timeline:view();animation-range:entry 0% entry 75%}
${a} .kh-babak-wadah::before{animation:hb-jahit linear both;animation-timeline:view();animation-range:entry 10% cover 55%}
${a} .kh-s-mempelai .kh-orang::before,${a} .kh-s-mempelai .kh-orang::after{animation:hb-kaki linear both;animation-timeline:view();animation-range:cover}
}}
`}function ch(a){return Sk.includes(a)?i("div",{class:"hb-berat","aria-hidden":"true"}):null}function mh(a){return Ya(a,"hb-berat","hb-ringan",Rk)}function bh(a){const t=$l,e=Ae,n=sa(Zn*1e4)/1e4,r=T=>{const H=e[T];return`${a} .hb-${T}{left:${H.x}px;top:${H.y}px;width:${H.w}px;transform:rotate(${H.r}deg)}${gt}${a} .hb-${T} .hb-bidang{height:${H.h}px}`},o=ro.map(([T,H,V,X,na,W])=>`${a} .hb-${T}{left:${V}px;top:${X}px;width:${na}px;height:${mt(H,na)}px;transform:rotate(${W}deg)}${gt}${a} .hb-${T} .hv-i{${oe(H)}}`).join(gt),s=ro.map(([T,,,,,H,V,X,na,W,la])=>{const ia=t.getar.tunda,P=W+la-ia,Y=ea=>sa((ea-ia)/P*100),Ca=`rotate(${H}deg)`;return`@keyframes hb-lepas-${T}{0%{transform:${Ca}}${Y(ia+.12)}%{transform:translate3d(0,-3px,0) rotate(${H+3}deg)}${Y(ia+.26)}%{transform:translate3d(0,0,0) rotate(${H-2.5}deg)}${Y(ia+.4)}%,${Y(W)}%{transform:translate3d(0,0,0) ${Ca}}to{transform:translate3d(${V}px,${X}px,0) rotate(${H+na}deg)}}${gt}${a}.kh-membuka .hb-${T}{animation:hb-lepas-${T} ${sa(P)}s cubic-bezier(.45,0,.4,1) ${ia}s both}`}).join(gt),p=Pk.map(([T,H],V)=>{const X=V%2===0;return`@keyframes hb-ikat-${T}{30%{transform:translate3d(0,-8px,0) rotate(${X?-22:22}deg)}to{transform:translate3d(${X?-170:170}px,-420px,0) rotate(${X?-80:80}deg)}}${gt}${a}.kh-membuka .hb-${T} .hb-ikat{animation:hb-ikat-${T} ${Gk}s cubic-bezier(.5,0,.6,.5) ${H}s both}`}).join(gt),l=Object.entries(t.sibak).map(([T,[H,V,X,na]])=>{const W=T==="amplop"?".hb-kantong":`.hb-${T}`,la=T==="amplop"?ri.r:e[T].r;return`@keyframes hb-sibak-${T}{to{transform:translate3d(${X}px,${na}px,0) rotate(${la+(X>0?14:-14)}deg)}}${gt}${a}.kh-membuka ${W}{animation:hb-sibak-${T} ${V}s cubic-bezier(.5,0,.35,1) ${H}s both}`}).join(gt),u=Hk,h=`calc(1 - var(--tu-pangkas,0) / ${u.susut})`,g=T=>`var(--tu-pangkas,0) * ${sa(T*1e4)/1e4}px`,c=Kk,y=Ne;return`
${a} .hb-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${w.tinta}}
/* garis bingkai ganda halaman (kode): membesar keluar layar saat kamera masuk */
${a} .hb-garis{position:absolute;inset:max(14px,calc(${ni} + 10px)) 12px;display:block;border:1px solid rgba(70,57,42,.38);outline:1px solid rgba(70,57,42,.2);outline-offset:-5px;pointer-events:none;transform-origin:28% 42%}
${a} .hb-kepala{position:absolute;left:0;right:0;top:max(34px,calc(${ni} + 26px - ${g(u.judul)}));z-index:6;text-align:center;font-size:12px;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:${w.tinta2}}
/* panggung 360x430 menyusut di layar pendek (--tu-pangkas = kanvas terbuang per sisi); satu transform utuh supaya kamera
   bukaan menulisnya dari keadaan yang sama */
${a} .hb-panggung,${a} .hb-taman{position:absolute;left:0;top:calc(${ni} + 58px - ${g(u.naik)});width:360px;height:430px;transform-origin:50% 0;transform:translate3d(0,0,0) scale(${h})}
${a} .hb-panggung{z-index:2}
${a} .hb-taman{pointer-events:none;z-index:4}
/* cetak foto: tepi kertas foto = BORDER (isi bidang tembus): saat foto sampul ditarik turun, cetak halaman 1 di bawahnya
   terlihat lewat bidang yang sama */
${a} .hb-cetak{position:absolute;box-sizing:border-box;border:${e.tepi}px solid #FBF8F0;background:transparent;box-shadow:0 1px 1px rgba(60,40,20,.18),0 10px 16px -10px rgba(60,40,20,.55)}
${r("f1")}
${r("f2")}
${r("f3")}
${a} .hb-f2 .hb-foto{object-position:62% 20%}
${a} .hb-bidang{position:relative;overflow:hidden;background:#D9CDB4}
${a} .hb-f1 .hb-bidang{background:transparent}
${a} .hb-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block}
${a} .hb-kosong{background:repeating-linear-gradient(135deg,#E6DCC6 0 10px,#DACDB2 10px 20px)}
/* selotip pindaian (dipakai berulang: cetak, spesimen, galeri) */
${a} .hb-selotip,${a} .hb-ikat{position:absolute;z-index:3;display:block;${oe("selotip")};background-size:100% 100%;background-repeat:no-repeat;filter:drop-shadow(0 1px 1px rgba(80,60,30,.25))}
${a} .hb-selotip{width:50px;height:18px}
${a} .hb-cetak .hb-s1{left:-14px;top:12px;transform:rotate(-40deg)}
${a} .hb-f3 .hb-s3{left:50%;top:-10px;margin-left:-25px;transform:rotate(-5deg)}
${a} .hb-kantong{position:absolute;z-index:2;left:${ri.x}px;top:${ri.y}px;width:${ri.w}px;height:${mt("amplop",ri.w)}px;display:block;${oe("amplop")};background-size:100% 100%;transform:rotate(${ri.r}deg);filter:drop-shadow(0 8px 8px rgba(60,40,20,.3))}
${a} .hb-sd{position:absolute;z-index:3;width:30px;height:30px;background:linear-gradient(135deg,#E9DDBE 50%,transparent 50%);filter:drop-shadow(1px 1px 1px rgba(60,40,20,.3))}
${a} .hb-sd1{left:-4px;top:-4px}
${a} .hb-sd2{right:-4px;top:-4px;transform:rotate(90deg)}
${a} .hb-sd3{right:-4px;bottom:-4px;transform:rotate(180deg)}
${a} .hb-sd4{left:-4px;bottom:-4px;transform:rotate(270deg)}
/* spesimen: lapis luar = letak + bukaan, dalam = ayun; selotip melintang batang */
${a} .hb-bunga{transform-origin:50% 60%;filter:drop-shadow(0 2px 1px rgba(70,50,30,.22))}
${o}
${a} .hb-ikat{left:50%;top:64%;width:40px;height:14px;margin-left:-20px;transform:rotate(-12deg)}
${a} .hb-b1 .hb-ikat{top:80%}
${a} .hb-b3 .hb-ikat{top:74%;left:44%}
${a} .hb-b4 .hb-ikat{top:56%;left:42%;transform:rotate(30deg)}
${a} .hb-b5 .hb-ikat{top:70%;left:46%;transform:rotate(16deg)}
@keyframes hb-ayun{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}
${a} .hb-bunga .hv-i{transform-origin:50% 90%}
${a} .hb-ayun-a{animation:hb-ayun 6.2s ease-in-out infinite alternate}
${a} .hb-ayun-b{animation:hb-ayun 8.4s ease-in-out -3s infinite alternate}
/* kaca pembesar paling depan; lensa = lubang berkas + kaca bening kode (kilau melintas = 1 gerak hidup) */
${a} .hb-kaca{left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${mt("kaca",c.w)}px;z-index:6;transform:rotate(${c.r}deg);filter:drop-shadow(-6px 12px 8px rgba(60,40,20,.32))}
${a} .hb-kaca .hv-i{${oe("kaca")}}
${a} .hb-lensa{position:absolute;left:${sa(y.kiri*100)}%;top:${sa(y.atas*100)}%;right:${sa((1-y.kanan)*100)}%;bottom:${sa((1-y.bawah)*100)}%;display:block;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 34% 30%,rgba(255,255,255,.32),rgba(255,255,255,.06) 46%,rgba(120,100,70,.08))}
${a} .hb-kilau{position:absolute;top:-20%;bottom:-20%;left:0;width:36%;display:block;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.5),rgba(255,255,255,0));transform:translate3d(-140%,0,0) rotate(18deg)}
@keyframes hb-kilau{0%,55%{transform:translate3d(-140%,0,0) rotate(18deg)}100%{transform:translate3d(320%,0,0) rotate(18deg)}}
${a} .hb-kilau{animation:hb-kilau 5.6s ease-in-out infinite}
/* label spesimen pindaian: nama + tanggal di dalam garis gandanya */
${a} .hb-label{position:absolute;z-index:7;right:16px;width:216px;height:104px;box-sizing:border-box;padding:20px 22px 0;top:calc(${ni} + ${58+u.kakiF3+u.sela}px - ${g(u.naik+u.selaP)} - ${u.kakiF3}px * var(--tu-pangkas,0) / ${u.susut});${oe("label")};background-size:100% 100%;background-repeat:no-repeat;filter:drop-shadow(0 10px 8px rgba(60,40,20,.28));text-align:left;transform:rotate(-1.5deg);transform-origin:100% 0;scale:calc(1 - var(--tu-pangkas,0) * ${sa(u.label/96*1e5)/1e5})}
${a} .hb-nama{font-family:${d.cormorant};font-size:28px;font-style:italic;font-weight:600;line-height:1.05;white-space:nowrap;color:${w.tinta}}
${a} .hb-tgl{margin-top:6px;padding-top:6px;border-top:1px dashed rgba(70,57,42,.45);font-family:${cl};font-size:14px;letter-spacing:.12em;color:${w.tinta2}}
${a} .hb-kepada{position:absolute;z-index:7;left:24px;right:24px;bottom:max(84px,calc(${ni} + 76px - ${g(u.kepada)}));text-align:center}
${a} .hb-kecil{font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${w.tinta2}}
${a} .hb-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${w.tinta}}
${a} .hb-buka{position:absolute;z-index:7;left:50%;bottom:max(26px,calc(${ni} + 18px - ${g(u.tombol)}));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:2px;background:${w.hijauTua};color:${w.krem};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 18px -10px rgba(40,30,10,.7)}
/* ---------------- BUKAAN babak 1: tulisan sampul pergi DULU (jarak besar = keluar layar di semua ukuran), spesimen
   bergetar, selotip lepas satu-satu (sesudah tulisan pergi: tidak menyapu tulisan) */
@keyframes hb-naik-pergi{to{transform:translate3d(0,-260px,0)}}
${a}.kh-membuka .hb-kepala{animation:hb-naik-pergi ${t.kepala.lama}s cubic-bezier(.55,0,.75,.4) ${t.kepala.tunda}s both}
@keyframes hb-label-pergi{to{transform:translate3d(60px,520px,0) rotate(8deg)}}
${a}.kh-membuka .hb-label{animation:hb-label-pergi ${t.label.lama}s cubic-bezier(.55,0,.75,.4) ${t.label.tunda}s both}
@keyframes hb-kepada-pergi{to{transform:translate3d(0,420px,0)}}
${a}.kh-membuka .hb-kepada{animation:hb-kepada-pergi ${t.kepada.lama}s cubic-bezier(.55,0,.75,.4) ${t.kepada.tunda}s both}
@keyframes hb-tombol-pergi{to{transform:translate3d(-50%,300px,0)}}
${a}.kh-membuka .hb-buka{pointer-events:none;animation:hb-tombol-pergi ${t.tombol.lama}s cubic-bezier(.55,0,.75,.4) ${t.tombol.tunda}s both}
${p}
${s}
/* gerak hidup dijeda selama bukaan (B9) */
${a}.kh-membuka .hb-sampul .hv-hidup{animation-play-state:paused}
/* babak 2: KAMERA masuk ke cetak 1 (panggung + taman ikut kamera, skala mutlak ${n}) */
@keyframes hb-kamera{from{transform:translate3d(0,0,0) scale(${h})}to{transform:translate3d(${Fs.x}px,calc(${Fs.y}px - ${g(1-u.naik)}),0) scale(${n})}}
${a}.kh-membuka :is(.hb-panggung,.hb-taman){animation:hb-kamera ${t.kamera.lama}s cubic-bezier(.38,0,.3,1) ${t.kamera.tunda}s both}
${l}
@keyframes hb-kaca-pergi{to{transform:translate3d(${c.dx}px,${c.dy}px,0) rotate(${c.r+c.dr}deg)}}
${a}.kh-membuka .hb-kaca{animation:hb-kaca-pergi ${c.lama}s cubic-bezier(.5,0,.6,.6) ${c.tunda}s both}
@keyframes hb-garis-pergi{to{transform:scale(1.36)}}
${a}.kh-membuka .hb-garis{animation:hb-garis-pergi ${t.garis.lama}s cubic-bezier(.55,0,.25,1) ${t.garis.tunda}s both}
/* babak 2-3: cetak 1 menegak ke sudut cetak halaman 1, lalu (berimpit dengan cetak halaman 1) DIBALIK 0 -> 90 derajat
   (rotateY, tanpa pudar, tanpa garis potong); di 90 derajat (tepi kartu) cetak 1 disembunyikan */
@keyframes hb-lurus{to{transform:rotate(${xi.r}deg)}}
@keyframes hb-balik-a{from{transform:perspective(${Un}px) rotate(${xi.r}deg) rotateY(0deg)}to{transform:perspective(${Un}px) rotate(${xi.r}deg) rotateY(90deg)}}
@keyframes hb-serah{to{visibility:hidden}}
${a}.kh-membuka .hb-f1{animation:hb-lurus ${t.lurus.lama}s cubic-bezier(.38,0,.3,1) ${t.lurus.tunda}s both,hb-balik-a ${t.balik.lama}s cubic-bezier(.55,0,.9,.6) ${t.balik.tunda}s forwards,hb-serah ${sa(t.balik.tunda+t.balik.lama)}s step-end 0s both}`}function $h(a){const t=$l,e=Ae,n=Zn,r=xi,o=sa(e.tepi*n),s=sa(e.f1.h*n),p=sa(s+2*o),l=Ok.map(g=>{const[c,y,T]=g.dari;return[`${a} .hb-${g.n}{left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${mt(g.g,g.w)}px;--px:${g.px}px;transform:rotate(${g.r}deg)}`,`${a} .hb-${g.n}>.hv-pxi>.hv-i{${oe(g.g)}}`,`@keyframes hb-${g.n}-d{from{transform:translate3d(${c}px,${y}px,0) rotate(${g.r+T}deg)}to{transform:translate3d(0,0,0) rotate(${g.r}deg)}}`,`${a}:not(.kh-membuka):not(.kh-terbuka) .hb-${g.n}{transform:translate3d(${c}px,${y}px,0) rotate(${g.r+T}deg)}`,`${a}.kh-membuka .hb-${g.n}{animation:hb-${g.n}-d ${g.lama}s cubic-bezier(.22,.61,.36,1) ${g.tunda}s both}`].join(gt)}).join(gt),u=[0,1,2].map(g=>`${a}.kh-membuka .hb-hero-nama .hv-k${g+1}{animation:hb-kata-naik ${t.kata.lama}s cubic-bezier(.22,.61,.36,1) ${sa(t.kata.tunda+g*t.kata.selang)}s backwards}`).join(gt),h=Yk;return`
/* HALAMAN PERTAMA: kertas menerus (kaki larut ke ubin badan), panggung kanvas 360x720 berskala + berpusat sama dengan sampul */
${a} .hb-hero{background:transparent;color:${w.tinta};overflow:visible;overflow-x:clip;isolation:isolate}
${a} .hb-h-kertas{left:-6%;right:-6%;top:-3%;height:calc(100% + 160px);z-index:0;--px:${fr.px}px}
${a} .hb-h-kertas .hv-i{${oe("halaman")};background-size:100% 100%;transform-origin:28% 40%}
${a} .hb-h-klip{position:absolute;inset:0;z-index:1;overflow:clip}
${a} .hb-pg{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1))}
${a} .hb-h-cahaya{position:absolute;left:110px;top:120px;width:280px;height:280px;display:block;border-radius:50%;background:radial-gradient(closest-side,rgba(255,246,220,.55),rgba(255,240,205,.18) 60%,rgba(255,240,205,0));z-index:0}
@keyframes hb-denyut{from{opacity:.45}to{opacity:1}}
${a} .hb-h-cahaya{animation:hb-denyut 6.8s ease-in-out infinite alternate}
${l}
${a} .hb-h-mawar{z-index:1}
${a} .hb-h-renda{z-index:2}
${a} :is(.hb-h-mawar,.hb-h-renda,.hb-h-pakis){filter:drop-shadow(0 2px 1px rgba(70,50,30,.22))}
${a} .hb-h-mawar-h,${a} .hb-h-renda-h,${a} .hb-h-pakis-h{transform-origin:50% 92%}
${a} .hb-h-mawar-h{animation:hb-ayun 7.2s ease-in-out -2s infinite alternate}
${a} .hb-h-renda-h{animation:hb-ayun 6.6s ease-in-out infinite alternate}
${a} .hb-h-pakis-h{animation:hb-ayun 8s ease-in-out -4s infinite alternate}
/* cetak halaman 1 = geometri cetak 1 sampul SESUDAH kamera (lebar ${r.w}, tepi ${o}, putar ${r.r}deg) */
${a} .hb-h-cetak{left:${sa(r.cx-r.w/2)}px;top:${sa(r.cy-p/2)}px;width:${r.w}px;height:${p}px;z-index:3;--px:${Qk.px}px;transform:rotate(${r.r}deg)}
${a} .hb-h-cetak>.hv-pxi>.hv-i{box-sizing:border-box;border:${o}px solid #FBF8F0;background:#FBF8F0;box-shadow:0 1px 1px rgba(60,40,20,.18),0 16px 22px -12px rgba(60,40,20,.55)}
${a} .hb-h-bidang{position:relative;height:${s}px;overflow:hidden;background:#D9CDB4}
${a} .hb-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
${a} .hb-h-cetak .hb-s1{left:${sa(-14*n)}px;top:${sa(12*n)}px;width:${sa(50*n)}px;height:${sa(18*n)}px;transform:rotate(-40deg)}
${a} .hb-h-cetak .hb-s2{right:${sa(-10*n)}px;bottom:${sa(14*n)}px;width:${sa(50*n)}px;height:${sa(18*n)}px;transform:rotate(-38deg)}
${a} .hb-h-pakis{z-index:4}
${a} .hb-h-pakis .hb-ikat{top:62%;left:40%;transform:rotate(20deg)}
/* label spesimen halaman 1: nama + tanggal, DI BAWAH foto (wajah tidak tertimpa di 375x550: foto berakhir di y ${sa(r.cy+p/2)}) */
${a} .hb-h-label{position:absolute;left:${sa(180-h.w/2)}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;box-sizing:border-box;padding:20px 18px 0;z-index:5;${oe("label")};background-size:100% 100%;background-repeat:no-repeat;filter:drop-shadow(0 10px 8px rgba(60,40,20,.28));text-align:center;transform:rotate(1deg);translate:calc(var(--tu-pangkas,0) * ${Vk.geser}px) 0}
${a} .hb-hero-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600;line-height:1.08;white-space:nowrap;color:#3A2A1C}
${a} .hb-dan{margin:0 .2em;color:${w.mawar}}
${a} .hb-hero-tgl{margin-top:6px;font-family:${cl};font-size:15px;letter-spacing:.14em;color:#3A2A1C}
${a} .hb-tirai{overflow:clip;overflow-clip-margin:10px}
${a} .hb-h-kaca{z-index:6;filter:drop-shadow(-6px 12px 8px rgba(60,40,20,.3));translate:calc(min(var(--tu-pangkas,0), ${kn.batasX}) * ${kn.geser[0]}px) calc(var(--tu-pangkas,0) * ${kn.geser[1]}px);rotate:calc(var(--tu-pangkas,0) * ${kn.putar}deg)}
/* sebelum diketuk: kertas terlihat lewat sampul tembus; isi halaman 1 menunggu tersembunyi */
${a}:not(.kh-membuka):not(.kh-terbuka) :is(.hb-h-cetak,.hb-h-label,.hb-h-mawar,.hb-h-renda,.hb-h-pakis,.hb-h-kaca,.hb-h-cahaya){visibility:hidden}
/* gerak hidup halaman 1 DIJEDA sampai ritual selesai (B9/B14: getAnimations saat sampul diam <= 4) */
${a}:not(.kh-terbuka) .hb-hero .hv-hidup{animation-play-state:paused}
/* babak 2: kertas ikut kamera pelan */
@keyframes hb-kertas-zoom{to{transform:scale(${fr.zoom})}}
${a}.kh-membuka .hb-h-kertas .hv-i{animation:hb-kertas-zoom ${t.kertas.lama}s cubic-bezier(.55,0,.25,1) ${t.kertas.tunda}s both}
${a}.kh-terbuka .hb-h-kertas .hv-i{transform:scale(${fr.zoom})}
/* babak 3: cetak halaman 1 TAMPAK saat cetak sampul (berimpit) sampai di 90 derajat, lalu SISI BELAKANG kartu berputar
   -90 -> 0 derajat (visibility + rotateY, bukan pudar) */
@keyframes hb-tampak{from{visibility:hidden}to{visibility:visible}}
@keyframes hb-balik-b{from{transform:perspective(${Un}px) rotateY(-90deg)}to{transform:perspective(${Un}px) rotateY(0deg)}}
${a}.kh-membuka .hb-h-cetak{animation:hb-tampak ${t.balik.tampak}s step-end 0s both}
${a}.kh-membuka .hb-h-cetak>.hv-pxi>.hv-i{animation:hb-balik-b ${t.balik.lama2}s cubic-bezier(.1,.4,.45,1) ${sa(t.balik.tunda+t.balik.lama)}s both}
@keyframes hb-label-naik{from{transform:translate3d(0,${h.turun}px,0) rotate(-4deg)}to{transform:translate3d(0,0,0) rotate(1deg)}}
${a}:not(.kh-membuka):not(.kh-terbuka) .hb-h-label{transform:translate3d(0,${h.turun}px,0) rotate(-4deg)}
${a}.kh-membuka .hb-h-label{animation:hb-label-naik ${t.label1.lama}s cubic-bezier(.22,.61,.36,1) ${t.label1.tunda}s both}
@keyframes hb-kata-naik{from{transform:translate3d(0,52px,0)}}
${u}
@keyframes hb-tgl-naik{from{transform:translate3d(0,40px,0)}}
${a}.kh-membuka .hb-hero-tgl{animation:hb-tgl-naik ${t.tgl.lama}s cubic-bezier(.22,.61,.36,1) ${t.tgl.tunda}s backwards}
@keyframes hb-cahaya-d{from{transform:scale(.6)}}
${a}.kh-membuka .hb-h-cahaya{animation:hb-cahaya-d ${t.cahaya.lama}s ease-out ${t.cahaya.tunda}s backwards}
${ji(a,".hb-hero")}
${a} .hb-hero{view-timeline-name:--hb-hero}
@supports (animation-timeline:view()){${a} .hb-hero .hv-pxi{animation-timeline:--hb-hero}}`}function xh(){const a=_k;return Aa(a)+Fa(a)+Qe(a)+en(a,{latar:`${Q("h166-ubin")} 0 0/256px 256px repeat,${w.kertas}`,teks:w.tinta,lembut:w.tinta2,aksen:w.hijauTua,diAksen:w.krem,kartu:"#FBF7EC",kartuTeks:w.tinta,garis:"rgba(70,57,42,.45)",input:"#FBF8F0",display:d.cormorant,script:d.cormorant})+bh(a)+$h(a)+`
${gh(a)}
@media (prefers-reduced-motion:reduce){${a} .hb-sampul *,${a} .hb-hero *,${a} .hb-panggung,${a} .hb-taman{animation:none!important}}
`}const fh={tema:Nk,idAkar:"floralHerbarium",aw:"hb",durasiBuka:Ik,kamus:fa(),adegan:"taman",bingkai:Zk,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:xh,sampul:Uk,hero:Xk,tirai:a=>ch(a),ganti:{hitungMundur:(a,t,e)=>hh(e())},sesudah:(a,t)=>{mh(a),Oe(a,t,".hb-hero");for(const n of a.querySelectorAll(".tu-isi>[data-bagian]"))Ls[n.dataset.bagian??""]&&(n.dataset.pola=Ls[n.dataset.bagian??""]);const e=a.querySelector(".tu-isi>[data-bagian=penutup]");e?.classList.toggle("hb-tanpa-cetak",!e.querySelector(".tu-fb-penutup")),Ot(a,xl,t),Ao(a,t,".hb-kaca")}},F={kertas:"#F7F4EC",kertas2:"#EFEBE0",tinta:"#1F2A44",tinta2:"#3B4A6B",pudar:"#7D879C",noda:"rgba(31,42,68,.85)"};function ta(a,t=1.3){return`<path d="${a}" fill="none" stroke="${F.tinta}" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/><path d="${a}" transform="translate(.7 .5)" fill="none" stroke="${F.tinta2}" stroke-opacity=".35" stroke-width="${(t*.6).toFixed(2)}" stroke-linecap="round"/>`}function Et(a,t,e,n,r=5,o=6){let s="";for(let p=0;p<=e;p+=r)s+=`M${a+p} ${t+n} L${a+p+o} ${t}`;return`<path d="${s}" fill="none" stroke="${F.tinta}" stroke-opacity=".55" stroke-width=".7" stroke-linecap="round"/>`}const lt=(a,t)=>`<g class="${a}">${t}</g>`;function Ar(a,t,e,n){const r=e/2,o=a-r,s=a+r;return ta(`M${o} ${t+n} L${o} ${t+r} A${r} ${r} 0 0 1 ${s} ${t+r} L${s} ${t+n} Z`)+ta(`M${a} ${t+4} L${a} ${t+n} M${o} ${t+n*.62} L${s} ${t+n*.62}`,.9)+ta(`M${o-5} ${t+n+4} L${s+5} ${t+n+4}`,1.1)}function fi(a,t,e,n){return`<g transform="translate(${a} ${t}) rotate(${n})"><path d="M0 0 C${e*.3} ${-e*.3} ${e*.3} ${-e*.8} 0 ${-e} C${-e*.3} ${-e*.8} ${-e*.3} ${-e*.3} 0 0Z" fill="${F.tinta}" fill-opacity=".08" stroke="${F.tinta}" stroke-width=".9"/><path d="M0 0 L0 ${-e*.85}" stroke="${F.tinta}" stroke-opacity=".6" stroke-width=".6"/></g>`}const yl=(()=>{const a=ta("M-6 352 L366 352")+ta("M-6 358 C60 357 130 359 200 358 C260 357 320 359 366 358",.8);let t="";for(let p=0;p<9;p+=1)t+=ta(`M${8+p*42} 368 C${16+p*42} 361 ${32+p*42} 361 ${40+p*42} 368`,.7);const e=ta("M22 352 L22 22 M338 352 L338 22")+ta("M84 352 L84 142 M92 352 L92 142 M268 352 L268 142 M276 352 L276 142",1.1),n=ta("M14 40 L346 40 M14 46 L346 46")+ta("M18 126 L342 126 M18 134 L342 134")+ta("M78 142 L98 142 M262 142 L282 142",1.1),r=ta("M14 22 L346 22 M14 22 L14 40 M346 22 L346 40")+ta("M140 22 L180 2 L220 22",1.2)+ta("M172 14 L188 14",.8),o=Ar(84,58,40,56)+Ar(180,58,40,56)+Ar(276,58,40,56)+ta("M34 200 L70 200 L70 300 L34 300 Z M52 200 L52 300")+ta("M290 200 L326 200 L326 300 L290 300 Z M308 200 L308 300")+[0,1,2,3,4,5,6,7].map(p=>ta(`M36 ${210+p*11} L50 ${213+p*11} M54 ${210+p*11} L68 ${213+p*11} M292 ${210+p*11} L306 ${213+p*11} M310 ${210+p*11} L324 ${213+p*11}`,.6)).join(""),s=Et(24,48,310,8,6)+Et(24,136,54,200,7,10)+Et(282,136,54,200,7,10)+Et(100,352,160,0,6);return`<svg viewBox="0 0 360 370" aria-hidden="true">${lt("tg-tanah",a+t)}${lt("tg-tegak",e)}${lt("tg-datar",n)}${lt("tg-atap",r)}${lt("tg-jendela",o)}${lt("tg-arsir",s)}</svg>`})(),yh=(()=>{const a=ta("M100 352 L100 230 A80 80 0 0 1 260 230 L260 352",1.5)+ta("M94 352 L94 230 A86 86 0 0 1 266 230 L266 352",1.1)+ta("M172 146 L176 158 L184 158 L188 146 Z",1)+[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(r=>`<path d="M100 ${238+r*8} l11 -6 M260 ${238+r*8} l-11 -6" stroke="${F.tinta}" stroke-opacity=".75" stroke-width=".9"/>`).join(""),t=`<path d="M96 338 L264 338 L264 352 L96 352 Z M84 352 L276 352 L276 366 L84 366 Z" fill="${F.kertas}"/>`+ta("M96 338 L264 338 L264 352 L96 352 Z",1.2)+ta("M84 352 L276 352 L276 366 L84 366 Z",1.2)+ta("M104 345 L150 345 M170 345 L240 345",.6),e=ta("M58 352 L58 196 M52 352 L64 352 M54 346 L62 346",1.4)+ta("M58 204 C74 194 104 194 124 204 M124 204 L124 212",1.1)+`<path d="M116 212 L132 212 L129 232 L119 232 Z" fill="${F.kertas}"/>`+ta("M116 212 L132 212 L129 232 L119 232 Z M119 232 L129 232 L124 238 M116 212 L124 206 L132 212",1.1)+`<circle cx="124" cy="222" r="3" fill="${F.tinta}" fill-opacity=".35"/>`,n=`<path d="M232 338 L228 312 L272 312 L268 338 Z" fill="${F.kertas}"/>`+ta("M232 338 L228 312 L272 312 L268 338 Z M226 312 L274 312",1.1)+[[236,310,34,-38],[244,310,44,-18],[252,310,50,-4],[262,310,40,18],[240,308,28,-60],[268,308,26,46]].map(([r,o,s,p])=>fi(r,o,s,p)).join("");return`<svg viewBox="0 0 360 370" aria-hidden="true">${lt("tg-ambang",a+t)}${lt("tg-lampu",`<g class="tg-lentera">${e}</g>`)}${lt("tg-tanaman",n)}</svg>`})(),wl=`<svg viewBox="0 0 160 30" aria-hidden="true"><path d="M2 15 L22 9 L30 11 L30 19 L22 21 Z" fill="#9AA0AA" stroke="${F.tinta}" stroke-width=".8"/><path d="M4 15 L24 15" stroke="${F.tinta}" stroke-width=".7"/><circle cx="20" cy="15" r="1.3" fill="${F.tinta}"/><path d="M30 10 L46 9 L46 21 L30 20 Z" fill="#C9B27A" stroke="${F.tinta}" stroke-width=".7"/><path d="M46 9 C80 7 130 8 156 12 C158 14 158 16 156 18 C130 22 80 23 46 21 Z" fill="${F.tinta}"/><path d="M60 11 C90 10 120 10 148 13" stroke="#5C6B8C" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>`,vl=`<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M17 8 C23 7 27 11 26 16 C26 21 21 24 16 23 C11 23 8 19 9 14 C10 10 13 8 17 8Z" fill="${F.noda}"/><path d="M27 9 L31 5 M28 19 L34 22 M11 22 L7 26 M9 9 L5 6" stroke="${F.noda}" stroke-width="1.2" stroke-linecap="round"/><circle cx="33" cy="4" r="1.1" fill="${F.noda}"/><circle cx="36" cy="23" r="1" fill="${F.noda}"/><circle cx="5" cy="27" r=".9" fill="${F.noda}"/></svg>`,wh=(()=>{let a="";for(let r=0;r<18;r+=1)a+=`M38 ${74+r*13} L74 ${70+r*13} M286 ${70+r*13} L322 ${74+r*13} `;const t=ta("M30 64 L76 58 L76 312 L30 318 Z M282 58 L330 64 L330 318 L282 312 Z",1.2)+`<path d="${a}" stroke="${F.tinta}" stroke-opacity=".6" stroke-width=".8" fill="none"/>`,e=ta("M66 40 L294 40 L294 58 L66 58 Z",1.2)+ta("M170 36 L174 58 M190 36 L186 58 M170 36 L190 36",1)+ta("M62 326 L298 326 M58 334 L302 334",1.2)+ta("M92 334 L98 352 L108 334 M252 334 L262 352 L268 334",1),n=Et(66,44,228,10,6)+Et(6,250,22,90,6,9)+Et(334,40,22,110,6,9)+Et(10,30,16,50,7,8)+Et(336,300,18,60,7,8)+Et(110,356,140,14,7,10)+Et(140,372,80,10,8,10);return`<svg viewBox="0 0 360 420" aria-hidden="true">${lt("tg-tegak",t)}${lt("tg-datar",e)}${lt("tg-arsir",n)}</svg>`})(),vh=(()=>{const a=ta("M80 60 L280 60 L280 310 L80 310 Z",1.6)+ta("M85 65 L275 65 L275 305 L85 305 Z",.8),t=ta("M66 46 C90 60 96 84 92 110 C88 132 96 150 104 164",1)+[[74,52,16,60],[86,70,18,110],[94,92,16,70],[90,118,18,120],[96,140,14,60],[104,160,12,140]].map(([n,r,o,s])=>fi(n,r,o,s)).join("")+[[82,62],[96,102],[100,150]].map(([n,r])=>`<circle cx="${n}" cy="${r}" r="4.5" fill="${F.kertas}" stroke="${F.tinta}" stroke-width=".9"/><circle cx="${n}" cy="${r}" r="1.4" fill="${F.tinta}"/>`).join(""),e=ta("M90 338 L270 338 L264 372 L96 372 Z",1.2)+[[110,338,26,-20],[130,338,30,10],[160,338,28,-8],[196,338,30,14],[226,338,26,-14],[250,338,24,22]].map(([n,r,o,s])=>fi(n,r,o,s)).join("");return`<svg viewBox="0 0 360 420" aria-hidden="true">${lt("tg-ambang",a)}${lt("tg-tanaman",t+e)}</svg>`})(),Ah=`<svg viewBox="0 0 220 24" aria-hidden="true">${ta("M4 14 C40 4 70 22 110 12 C150 2 180 20 216 10",1.2)}</svg>`,so=(()=>{let a="";const t=[[0,40,70],[70,28,60],[130,46,50],[180,20,80],[260,36,56],[316,44,50]];for(const[e,n,r]of t)a+=ta(`M${e} 88 L${e} ${n} L${e+r/2} ${n-14} L${e+r} ${n} L${e+r} 88`,1.1)+ta(`M${e+10} ${n+14} L${e+10} ${n+34} L${e+r/2-4} ${n+34} L${e+r/2-4} ${n+14} Z M${e+r/2+4} ${n+14} L${e+r/2+4} ${n+34} L${e+r-10} ${n+34} L${e+r-10} ${n+14} Z`,.8);return`<svg viewBox="0 0 360 90" aria-hidden="true">${a}${ta("M-4 88 L364 88",1.2)}</svg>`})(),jh=`<svg viewBox="0 0 40 26" aria-hidden="true">${ta("M4 20 C12 8 26 6 36 12",1)}<circle cx="36" cy="12" r="2" fill="${F.tinta}"/></svg>`,Mh=`<svg viewBox="0 0 60 220" aria-hidden="true">${ta("M18 218 L18 40 M10 218 L26 218",1.3)}${ta("M18 48 C30 40 46 40 54 48 M54 48 L54 56 M46 56 L62 56 L59 76 L49 76 Z",1)}</svg>`,zh=(()=>{let a="";for(let t=0;t<7;t+=1)a+=`M${8+t*9} 120 L${8+t*9} 170 `;return`<svg viewBox="0 0 70 200" aria-hidden="true">${ta("M2 120 L70 120 M2 172 L70 172 M2 178 L70 178",1.1)}<path d="${a}" stroke="${F.tinta}" stroke-width=".9" fill="none"/>${ta("M30 118 C26 90 40 60 34 20",.9)}${fi(32,96,16,-40)}${fi(36,70,18,30)}${fi(33,44,14,-30)}</svg>`})(),ue=a=>`url("data:image/svg+xml,${encodeURIComponent(a.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}")`,Cs="elegan-tinta-garis",Fh="#eleganTintaGaris",Eh=Fh,hn=va,Bh={id:Cs,nama:"Tinta Garis",keluarga:"elegan",deskripsi:"Foto hitam-putih kalian jadi pintu sebuah ruko yang digambar pena; garisnya tertulis pelan di depan mata, lalu halamannya bergeser.",palet:{kertas:F.kertas,kertas2:F.kertas2,tinta:F.tinta,aksen:F.tinta2,aksen2:F.pudar,lain:{kertas3:F.kertas2}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"sketsa-geser",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Sketsa pena"),kurasi:"tayang",paket:"eksklusif",pratinjau:`tema/pratinjau/${Cs}.jpg`},Al=["sampul"],Th=[["tg-tanah",.15,.7,"X","0% 50%"],["tg-tegak",.4,.75,"Y","50% 100%"],["tg-datar",.75,.7,"X","0% 50%"],["tg-atap",1,.6,"X","100% 50%"],["tg-jendela",1.2,.6,"Y","50% 100%"],["tg-ambang",1.3,.7,"Y","50% 100%"],["tg-arsir",1.55,.6,"X","0% 50%"],["tg-lampu",1.7,.6,"Y","50% 100%"],["tg-tanaman",1.8,.6,"Y","50% 100%"]],Lh={jauh:380,foto:380,depan:600,teks:520,pena:660},Ch={geser:{tunda:.12,lama:1.45},datang:{tunda:.5,lama:1.5}},Dh=["acara","galeri","rsvp"],_h="deret";function Nh(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"tg-tamu"})??(p?i("p",{class:"tg-tamu"},p):null),{sel:u}=pa(a,Al,void 0,!0);return i("div",{class:"tg-sampul"},i("div",{class:"tg-kertas","aria-hidden":"true"}),i("div",{class:"tg-teks"},i("p",{class:"tg-label"},e.judul),a.paskan(i("p",{class:"tg-nama1"},n),30),a.paskan(i("p",{class:"tg-nama2"},i("span",{class:"tg-dan"},"&"),` ${r}`),22),i("p",{class:"tg-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??"")),i("div",{class:"tg-panggung"},i("div",{class:"tg-jauh","aria-hidden":"true"},t.svg(yl)),i("div",{class:"tg-pintu"},u[0]?La(a,u[0],"tg-foto"):i("div",{class:"tg-foto tg-kosong"})),i("div",{class:"tg-depan","aria-hidden":"true"},t.svg(yh)),i("i",{class:"tg-noda","aria-hidden":"true"},t.svg(vl)),i("i",{class:"tg-pena","aria-hidden":"true"},t.svg(wl))),i("div",{class:"tg-kepada"},i("p",{class:"tg-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"tg-buka"},e.teksTombol)))}function Ph(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto tg-bantu ${e}`},a):i("div",{class:`kh-foto tg-garis ${e}`},a,i("b",{class:"tg-lebih tg-lebih1"}),i("b",{class:"tg-lebih tg-lebih2"}))}function Gh(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Al,void 0,!0),s=o?za(a,o,"tg-hero-foto",!0):null;return i("section",{class:"kh-hero tg-hero"},i("div",{class:"tg-hero-kertas","aria-hidden":"true"}),i("div",{class:"tg-hero-adegan"},i("div",{class:"tg-hero-jauh","aria-hidden":"true"},t.svg(wh)),i("div",{class:"tg-hero-jendela"},s??i("div",{class:"tg-hero-foto tg-kosong"})),i("div",{class:"tg-hero-depan","aria-hidden":"true"},t.svg(vh))),i("div",{class:"tg-hero-teks"},a.paskan(i("p",{class:"tg-hero-nama",...a.ketuk("nama")},e,i("span",{class:"tg-dan"}," & "),n),22),i("i",{class:"tg-hero-gores","aria-hidden":"true"},t.svg(Ah)),i("p",{class:"tg-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function Kh(a,t){return Dh.includes(a)?i("div",{class:"tg-berat","aria-hidden":"true"},t.svg(so)):null}function Hh(a){return Ya(a,"tg-berat","tg-ringan",_h)}const jr=`repeating-linear-gradient(3deg,rgba(31,42,68,.018) 0 1px,transparent 1px 5px),${F.kertas}`,$e="filter:grayscale(1) contrast(1.08) brightness(1.02)";function Ih(){const a=Eh,t=Lh,e=Ch,n=Th.map(([o,s,p,l,u])=>`${a} .tg-sampul .${o}{transform-box:fill-box;transform-origin:${u};animation:tg-tulis-${l} ${p}s cubic-bezier(.4,0,.2,1) ${s}s both}`).join(`
`),r=o=>`${e.geser.lama}s cubic-bezier(.6,0,.3,1) ${e.geser.tunda}s both;--tg-x:${o}px`;return Aa(a)+Fa(a)+`
${a} .tg-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${F.kertas};font-family:${d.jost};color:${F.tinta}}
${a} .tg-kertas{position:absolute;inset:0;background:${jr}}
/* tulisan rata kiri di atas */
${a} .tg-teks{position:absolute;left:30px;right:30px;top:max(34px,calc(${hn} + 24px))}
${a} .tg-label{font-size:11px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:${F.tinta2};white-space:nowrap}
${a} .tg-nama1{margin-top:14px;font-family:${d.cormorant};font-size:58px;font-style:italic;font-weight:500;line-height:.95;white-space:nowrap;color:${F.tinta}}
${a} .tg-nama2{margin:2px 0 0 34px;font-family:${d.cormorant};font-size:40px;font-style:italic;font-weight:400;line-height:1.05;white-space:nowrap;color:${F.tinta2}}
${a} .tg-dan{font-weight:300;color:${F.pudar}}
${a} .tg-tgl{margin-top:14px;font-size:15px;font-weight:500;letter-spacing:.3em;color:${F.tinta}}
/* pena celup + noda tinta: benda di atas kertas */
${a} .tg-pena{position:absolute;z-index:4;left:258px;top:6px;width:168px;height:32px;transform:rotate(-40deg);transform-origin:2px 16px;filter:drop-shadow(2px 6px 4px rgba(31,42,68,.28))}
${a} .tg-pena svg,${a} .tg-noda svg{display:block;width:100%;height:100%}
${a} .tg-noda{position:absolute;z-index:4;left:214px;top:52px;width:30px;height:22px}
/* panggung sketsa 360x370: menempel di atas baris kaki, menyusut di layar pendek */
${a} .tg-panggung{position:absolute;left:0;bottom:max(104px,calc(${hn} + 92px));width:360px;height:370px;transform-origin:50% 100%;scale:calc(1 - var(--tu-pangkas,0) / 260)}
${a} .tg-jauh,${a} .tg-depan{position:absolute;inset:0;pointer-events:none}
${a} .tg-depan{z-index:3}
${a} .tg-jauh svg,${a} .tg-depan svg{display:block;width:100%;height:100%;overflow:visible}
/* foto = isi lubang pintu lengkung (pusat foto = pusat lubang, menutup seluruh lubang) */
${a} .tg-pintu{position:absolute;z-index:2;left:100px;top:150px;width:160px;height:202px;border-radius:80px 80px 0 0;overflow:hidden;background:${F.kertas2}}
${a} .tg-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block;${$e}}
${a} .tg-pintu .ft-muat::after{${$e}}
${a} .tg-kosong{background:repeating-linear-gradient(135deg,#ECE8DD 0 9px,#E2DDD0 9px 18px)}
/* kaki: Kepada kiri, tombol kanan */
${a} .tg-kepada{position:absolute;z-index:4;left:28px;right:192px;bottom:max(30px,calc(${hn} + 22px));overflow-wrap:anywhere;background:${F.kertas};box-shadow:0 0 0 8px ${F.kertas}}
${a} .tg-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${F.tinta2}}
${a} .tg-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${F.tinta}}
${a} .tg-buka{position:absolute;right:24px;bottom:max(30px,calc(${hn} + 22px));min-height:46px;padding:0 18px;border:0;border-radius:0;background:${F.tinta};color:${F.kertas};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 16px -10px rgba(31,42,68,.7)}
/* GARIS HIDUP: sketsa ditulis kelompok demi kelompok saat sampul tampil (transform saja) */
@keyframes tg-tulis-X{from{transform:scaleX(0)}}
@keyframes tg-tulis-Y{from{transform:scaleY(0)}}
@keyframes tg-muncul{from{opacity:0;transform:translate3d(0,10px,0)}}
@keyframes tg-letak{from{opacity:0;transform:translate3d(70px,-60px,0) rotate(-40deg)}to{transform:rotate(-40deg)}}
@keyframes tg-ayun{50%{transform:rotate(3deg)}}
${n}
${a} .tg-pintu{animation:tg-muncul 1s cubic-bezier(.22,.61,.36,1) 1.05s both}
${a} .tg-pena{animation:tg-letak 1s cubic-bezier(.22,.61,.36,1) 2s both}
${a} .tg-noda{animation:tg-muncul .6s ease-out 2.5s both}
${a} .tg-sampul .tg-lentera{transform-box:fill-box;transform-origin:50% 0;animation:tg-ayun 6.5s ease-in-out 2.6s infinite}
/* BUKAAN geser KANAN berparalaks: tiap lapis bergeser dengan jarak beda dalam waktu yang sama */
@keyframes tg-geser{to{transform:translate3d(var(--tg-x),0,0)}}
@keyframes tg-pena-geser{from{transform:rotate(-40deg)}to{transform:translate3d(${t.pena}px,0,0) rotate(-40deg)}}
${a}.kh-membuka .tg-sampul{background:transparent}
${a}.kh-membuka .tg-kertas{animation:tg-geser ${r(t.jauh)}}
${a}.kh-membuka .tg-jauh{animation:tg-geser ${r(t.jauh)}}
${a}.kh-membuka .tg-pintu{animation:tg-geser ${r(t.foto)}}
${a}.kh-membuka .tg-depan{animation:tg-geser ${r(t.depan)}}
${a}.kh-membuka .tg-teks,${a}.kh-membuka .tg-kepada{animation:tg-geser ${r(t.teks)}}
${a}.kh-membuka .tg-noda{animation:tg-geser ${r(t.jauh)}}
${a}.kh-membuka .tg-buka{animation:tg-geser ${r(t.depan)};pointer-events:none}
${a}.kh-membuka .tg-pena{animation:tg-pena-geser ${e.geser.lama}s cubic-bezier(.6,0,.3,1) ${e.geser.tunda}s both}
/* HALAMAN PERTAMA: jendela berdaun terbuka, foto LAIN, sulur menjuntai di depan, nama + goresan pena */
${a} .tg-hero{background:${F.kertas};color:${F.tinta};overflow:hidden}
${a} .tg-hero-kertas{position:absolute;inset:0;background:${jr}}
${a} .tg-hero-adegan{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .05);width:min(360px,calc(var(--tu-layar,720px) * .68 * 360 / 420));aspect-ratio:360/420;transform:translateX(-50%)}
${a} .tg-hero-jauh,${a} .tg-hero-depan{position:absolute;inset:0;pointer-events:none}
${a} .tg-hero-depan{z-index:3}
${a} .tg-hero-jauh svg,${a} .tg-hero-depan svg{display:block;width:100%;height:100%;overflow:visible}
${a} .tg-hero-jendela{position:absolute;z-index:2;left:22.22%;top:14.29%;width:55.56%;height:59.52%;overflow:hidden;background:${F.kertas2}}
${a} .tg-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block;${$e}}
${a} .tg-hero-jendela .ft-muat::after{${$e}}
${a} .tg-hero-teks{position:absolute;left:24px;right:24px;bottom:calc(var(--tu-layar,720px) * .08);text-align:center}
${a} .tg-hero-nama{font-family:${d.cormorant};font-size:42px;font-style:italic;font-weight:500;line-height:1.08;white-space:nowrap;color:${F.tinta}}
${a} .tg-hero-gores{display:block;width:200px;height:22px;margin:4px auto 0}
${a} .tg-hero-gores svg{display:block;width:100%;height:100%}
${a} .tg-hero-tgl{margin-top:8px;font-family:${d.jost};font-size:15px;font-weight:500;letter-spacing:.3em;color:${F.tinta2}}
@keyframes tg-datang{from{transform:translate3d(var(--tg-x),0,0)}}
@keyframes tg-datang-adegan{from{transform:translate3d(calc(-50% - 360px),0,0)}to{transform:translateX(-50%)}}
${a}.kh-membuka .tg-hero-adegan{animation:tg-datang-adegan ${e.datang.lama}s cubic-bezier(.22,.61,.36,1) ${e.datang.tunda}s both}
${a}.kh-membuka .tg-hero-depan{animation:tg-datang ${e.datang.lama}s cubic-bezier(.22,.61,.36,1) ${e.datang.tunda}s both;--tg-x:-230px}
${a}.kh-membuka .tg-hero-teks{animation:tg-datang ${e.datang.lama}s cubic-bezier(.22,.61,.36,1) ${e.datang.tunda+.12}s both;--tg-x:-${t.teks}px}
${a}.kh-membuka .tg-hero-gores{transform-origin:0 50%;animation:tg-tulis-X .8s cubic-bezier(.4,0,.2,1) ${e.datang.tunda+e.datang.lama-.2}s both}
/* BADAN: kertas kapas menerus; tanda kecil = goresan pena; hiasan dari tepi layar */
${a} .kh-isi{background:${jr};background-attachment:local;color:${F.tinta}}
${a} .kh-sek{position:relative;padding:84px 28px 64px}
${a} .kh-sek-isi{position:relative;z-index:1;max-width:400px}
${a} .kh-kecil{color:${F.tinta2};font-weight:500}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:40px;height:26px;margin:0 auto 10px;background:${ue(jh)} center/contain no-repeat}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;font-style:italic;line-height:1.08;color:${F.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${F.tinta}}
${a} .kh-p{font-size:17px;color:${F.tinta}}
/* divisi 149: tiang/balkon setengah keluar layar (terpotong) diganti panggung sketsa utuh yang tergambar saat muncul */
${a} .kh-sek::after{display:none}
${a} .kh-isi{--pg-kertas:${F.kertas}}
${Lt(a,jl)}
${a} .tg-berat{position:relative;height:90px;margin:-40px -28px 26px;pointer-events:none}
${a} .tg-berat svg{display:block;width:100%;height:100%;overflow:visible}
${a} .tg-ringan .tg-berat{display:none}
/* mempelai: bingkai garis pena ganda, garis berlebih di sudut seperti sketsa arsitek */
${a} .tg-garis{position:relative;width:min(220px,66%);aspect-ratio:4/5;height:auto!important;margin-top:22px;overflow:visible!important;outline:1.4px solid ${F.tinta};outline-offset:6px}
${a} .tg-garis>.kh-foto-isi,${a} .tg-garis>img{position:relative;width:100%;height:100%;overflow:hidden;${$e}}
${a} .tg-lebih{position:absolute;background:${F.tinta}}
${a} .tg-lebih1{left:-22px;top:-7px;width:calc(100% + 44px);height:1px}
${a} .tg-lebih2{left:-7px;top:-22px;width:1px;height:calc(100% + 44px)}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic;color:${F.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${F.pudar}}
${a} .kh-ortu,${a} .kh-ortu b{color:${F.tinta}}
${a} .kh-ig{font-size:14px;color:${F.tinta2}}
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:24px 20px 20px;border:1.2px solid ${F.tinta};border-radius:0;background:${F.kertas};color:${F.tinta};box-shadow:6px 6px 0 -1px ${F.kertas2},6px 6px 0 0 rgba(31,42,68,.35)}
${a} .kh-acara-kartu *{color:${F.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${F.tinta2}!important}
${a} .kh-btn{border-radius:0;border-color:${F.tinta};color:${F.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${F.tinta};border-color:${F.tinta};color:${F.kertas}}
${a} .kh-hitung>div{border:1.2px solid ${F.tinta};padding:16px 0 14px;background:${F.kertas};color:${F.tinta}}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${F.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${F.tinta2}}
/* penyela = foto selebar layar sebagai LATAR (hitam-putih), tanpa bingkai */
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none;${$e}}
/* galeri: garis bantu miring di belakang tiap foto (ornamen pena), letak = tata 'kisi' mesin */
${a} .kh-galeri{gap:22px 16px;padding:14px 6px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;z-index:1;width:100%;height:100%;overflow:hidden;${$e}}
${a} .tg-bantu::before{content:'';position:absolute;inset:-6px;border:1px solid rgba(31,42,68,.55);transform:rotate(-2.4deg);pointer-events:none}
${a} .tu-fb.tu-fb-penutup{width:132px;height:162px;border-radius:0;outline:1.2px solid ${F.tinta};outline-offset:5px;${$e}}
${a} .kh-rek{border:1.2px solid ${F.tinta};background:${F.kertas};color:${F.tinta}}
${a} .kh-rek *{color:${F.tinta}}
${a} .kh-f label{color:${F.tinta2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(31,42,68,.45);border-radius:0;background:#FBFAF5;color:${F.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${F.tinta};color:${F.tinta}}
${a} .kh-uc{border-top:1px solid rgba(31,42,68,.2)}
${a} .kh-uc b{font-size:14px;color:${F.tinta}}
${a} .kh-uc span{font-size:14px;color:${F.tinta2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${F.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${F.tinta2}}
@media (prefers-reduced-motion:reduce){${a} .tg-sampul *,${a} .tg-hero *{animation:none!important}}
`}const Sh=ue(yl),Rh=ue(`<svg viewBox="0 0 64 28" aria-hidden="true">${ta("M4 16 C10 8 16 8 21 15 C26 8 32 8 38 15",1.1)}${ta("M40 8 C43 4 46 4 48 7 C50 4 53 4 56 7",.9)}</svg>`),gn=(a,t,e={})=>({isi:ue(wl),x:a,y:t,w:112,h:21,k:4,masuk:"kanan",hidup:"apung",r:-8,...e}),Ci=(a,t,e={})=>({isi:ue(vl),x:a,y:t,w:30,h:22,k:1,masuk:"tumbuh",...e}),si=(a,t,e={})=>({isi:Rh,x:a,y:t,w:58,h:25,k:4,masuk:"kiri",hidup:"kepak",...e}),tr=(a,t,e,n,r,o,s={})=>({isi:a,x:n,y:r,w:t,h:e,k:o,masuk:"tulis",...s}),cn=(a,t={})=>tr(ue(Mh),34,124,a,-100,2,{dari:"bawah",...t}),mn=(a,t={})=>tr(ue(zh),42,120,a,-96,3,{dari:"bawah",...t}),bn=(a,t,e={})=>tr(Sh,86,88,a,t,2,e),jl={tembus:!0,kepala:".kh-kepala",dunia:[{isi:ue(so),x:-20,y:-8,dari:"bawah",w:400,h:100,jarak:70,gaya:"opacity:.14"}],bagian:{ayat:[Ci(34,26),gn(0,30,{kanan:18}),cn(14)],mempelai:[si(0,22,{kanan:40,masuk:"kanan",cermin:!0}),Ci(40,40,{k:2}),mn(0,{kanan:12})],acara:[bn(0,-10,{kanan:16}),Ci(30,34),si(110,8,{k:3}),cn(16,{k:3})],hitungMundur:[gn(18,26,{masuk:"kiri",r:6,cermin:!0}),si(0,36,{kanan:34,masuk:"kanan",cermin:!0}),mn(0,{kanan:14})],cerita:[bn(14,-8),si(0,8,{kanan:50,k:3}),cn(0,{kanan:18})],galeri:[gn(0,26,{kanan:16}),Ci(36,30),mn(14,{k:2})],rsvp:[si(26,20),bn(0,-6,{kanan:14,k:3}),cn(0,{kanan:20})],amplop:[gn(20,28,{masuk:"kiri",r:6,cermin:!0}),Ci(0,36,{kanan:40}),mn(16)],penutup:[si(0,18,{kanan:36,masuk:"kanan",cermin:!0}),bn(18,-6),tr(ue(so),360,72,0,0,1,{dari:"bawah"})]}},Uh={tema:Bh,idAkar:"eleganTintaGaris",aw:"tg",durasiBuka:2600,kamus:fa(),adegan:"studio",bingkai:Ph,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Ih,sampul:Nh,hero:Gh,tirai:(a,t,e)=>Kh(a,e),sesudah:(a,t)=>{Hh(a),Ot(a,jl,t)}},Ds="elegan-dua-potret",Zh="#eleganDuaPotret",Oh=Zh,pi=va,_={kertas:"#F3EEE6",kertas2:"#E9E2D6",kertasMuda:"#F8F5EF",arang:"#2B2724",arang2:"#5A524B",bata:"#A2492F",abu:"#8C847A"},Vh={id:Ds,nama:"Dua Potret",keluarga:"elegan",deskripsi:'Dua potret kalian berdiri bertangga di kertas tebal, "&" bata di sambungannya. Diketuk, dua potret saling mendekat lalu jadi satu foto berdua.',palet:{kertas:_.kertas,kertas2:_.kertasMuda,tinta:_.arang,aksen:_.bata,aksen2:_.abu,lain:{kertasMuda:_.kertasMuda}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"potret-bertemu",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kertas letterpress"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Ds}.jpg`},Ml=["wanita","pria"],Qh={kiri:{x:62,y:34},kanan:{x:-62,y:-36},tunda:.08,lama:.95},Yh={jarak:760,tunda:1,lama:1.3},Xh=["acara","galeri","rsvp"],Wh="timbul";function _s(a,t){return i("div",{class:`dp-kartu ${a}`},i("div",{class:"dp-bidang"},t??i("div",{class:"dp-foto dp-kosong"})))}function Jh(a,t){const e=a.data.bagian.sampul.isi,n=t.tanggal(),[r,o]=wa(e.sapaanTamu),s=a.namaTamu({class:"dp-tamu"})??(o?i("p",{class:"dp-tamu"},o):null),{sel:p,satu:l}=pa(a,Ml,"pasangan",!0),u=a.wanita.namaPanggilan,h=a.pria.namaPanggilan;return i("div",{class:`dp-sampul${l?" fs-satu":""}`},i("div",{class:"dp-kertas","aria-hidden":"true"}),i("p",{class:"dp-label"},e.judul),i("div",{class:"dp-panggung"},_s("dp-k1",p[0]?La(a,p[0],"dp-foto"):null),l?null:_s("dp-k2",p[1]?La(a,p[1],"dp-foto"):null),a.paskan(i("p",{class:"dp-nama dp-n1"},l?`${t.nama()[0]} & ${t.nama()[1]}`:u),l?26:20),l?null:a.paskan(i("p",{class:"dp-nama dp-n2"},h),20),i("i",{class:"dp-medali","aria-hidden":"true"},i("span",{},"&"))),i("p",{class:"dp-tgl"},n?`${n.tgl} . ${n.bln} . ${n.tahun}`:a.acaraUtama?.tanggal??""),i("div",{class:"dp-kepada"},i("p",{class:"dp-kecil"},r),s?a.paskan(s,14):null),a.tombolBuka(i("button",{type:"button",class:"dp-buka"},e.teksTombol)))}function qh(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto dp-cetak ${e}`},a,i("b",{class:"dp-titik"})):i("div",{class:`kh-foto dp-lekuk ${e}`},a)}function ag(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Ml,"pasangan",!0),s=o?za(a,o,"dp-hero-foto",!0):null;return i("section",{class:"kh-hero dp-hero"},i("div",{class:"dp-hero-kertas","aria-hidden":"true"}),i("div",{class:"dp-hero-kartu"},i("div",{class:"dp-hero-bidang"},s??i("div",{class:"dp-hero-foto dp-kosong"}))),i("div",{class:"dp-hero-teks"},a.paskan(i("p",{class:"dp-hero-nama",...a.ketuk("nama")},e,i("span",{class:"dp-dan"}," & "),n),22),i("p",{class:"dp-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??""),i("i",{class:"dp-hero-garis","aria-hidden":"true"})))}function tg(a){return Xh.includes(a)?i("div",{class:"dp-berat","aria-hidden":"true"},i("i",{class:"dp-berat-medali"},i("span",{},"&"))):null}function eg(a){return Ya(a,"dp-berat","dp-ringan",Wh)}const Ns=`radial-gradient(120% 80% at 50% 30%,${_.kertasMuda},${_.kertas} 60%,${_.kertas2}),repeating-linear-gradient(80deg,rgba(43,39,36,.02) 0 1px,transparent 1px 4px)`,jt="inset 2px 2px 3px rgba(43,39,36,.28),inset -1px -1px 1px rgba(255,255,255,.75),0 1px 0 rgba(255,255,255,.6)";function ig(){const a=Oh,t=Qh,e=Yh,n=`${t.lama}s cubic-bezier(.65,0,.35,1) ${t.tunda}s both`,r=`${e.lama}s cubic-bezier(.65,0,.35,1) ${e.tunda}s both`;return Aa(a)+Fa(a)+`
${a} .dp-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${_.kertas};font-family:${d.jost};color:${_.arang}}
${a} .dp-kertas{position:absolute;inset:0;background:${Ns}}
/* bingkai garis timbul di tepi kertas */
${a} .dp-kertas::after{content:'';position:absolute;inset:max(16px,calc(${pi} + 12px)) 14px;border-radius:2px;box-shadow:${jt}}
${a} .dp-label{position:absolute;left:0;right:0;top:max(40px,calc(${pi} + 30px));text-align:center;font-size:11px;font-weight:500;letter-spacing:.34em;text-transform:uppercase;color:${_.arang2}}
/* panggung 360x470 menyusut di layar pendek */
${a} .dp-panggung{position:absolute;left:0;top:calc(${pi} + 84px);width:360px;height:470px;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / 220)}
/* kartu potret: alas kertas berlekuk (letterpress), foto di dalam */
${a} .dp-kartu{position:absolute;padding:10px;background:${_.kertasMuda};border-radius:2px;box-shadow:${jt},0 14px 22px -16px rgba(43,39,36,.55)}
${a} .dp-k1{left:22px;top:0;width:160px;z-index:2}
${a} .dp-k2{left:178px;top:104px;width:160px;z-index:1}
${a} .dp-bidang{position:relative;height:246px;overflow:hidden;background:${_.kertas2}}
${a} .dp-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}
${a} .dp-kosong{background:repeating-linear-gradient(135deg,#ECE6DB 0 9px,#E2DBCE 9px 18px)}
/* nama di sudut kosong masing-masing: wanita di kanan atas (sebelah potretnya), pria di kiri bawah */
${a} .dp-nama{position:absolute;font-family:${d.cormorant};font-size:44px;font-style:italic;font-weight:500;line-height:1;white-space:nowrap;color:${_.arang}}
${a} .dp-n1{left:196px;top:30px;max-width:150px}
${a} .dp-n2{right:194px;top:300px;text-align:right;max-width:150px}
/* medali "&" bata di sambungan dua potret (letterpress: huruf ditekan) */
${a} .dp-medali{position:absolute;left:150px;top:222px;z-index:3;width:60px;height:60px;border-radius:50%;background:${_.kertasMuda};border:1.5px solid ${_.bata};box-shadow:0 0 0 4px ${_.kertasMuda},0 0 0 5px rgba(162,73,47,.5),0 8px 14px -8px rgba(43,39,36,.5);display:flex;align-items:center;justify-content:center}
${a} .dp-medali span{font-family:${d.cormorant};font-size:40px;font-style:italic;line-height:1;color:${_.bata};text-shadow:1px 1px 0 rgba(255,255,255,.7),-1px -1px 0 rgba(90,30,15,.25);transform:translateY(-2px)}
/* pembeli berfoto 1-2: satu kartu di tengah, nama berdua di bawahnya */
${a} .fs-satu .dp-k1{left:80px;top:0;width:200px}
${a} .fs-satu .dp-k1 .dp-bidang{height:270px}
${a} .fs-satu .dp-n1{left:20px;right:20px;top:316px;max-width:none;text-align:center;font-size:38px}
${a} .fs-satu .dp-medali{left:250px;top:250px}
${a} .dp-tgl{position:absolute;left:0;right:0;bottom:max(176px,calc(${pi} + 162px));text-align:center;font-size:16px;font-weight:500;letter-spacing:.3em;color:${_.arang}}
${a} .dp-tgl::after{content:'';display:block;width:34px;height:2px;margin:12px auto 0;background:${_.bata}}
${a} .dp-kepada{position:absolute;left:24px;right:24px;bottom:max(96px,calc(${pi} + 86px));text-align:center}
${a} .dp-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${_.arang2}}
${a} .dp-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${_.arang}}
${a} .dp-buka{position:absolute;left:50%;bottom:max(28px,calc(${pi} + 20px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:0;background:${_.arang};color:${_.kertasMuda};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 16px -10px rgba(43,39,36,.7)}
/* napas pelan medali (transform saja) */
@keyframes dp-napas{50%{transform:rotate(-6deg)}}
${a} .dp-medali span{animation:dp-napas 7s ease-in-out infinite}
/* BUKAAN "dua jadi satu": dua potret mendekat & bertumpuk, nama menyingkir, medali naik; tumpukan naik keluar */
@keyframes dp-temu-kiri{to{transform:translate3d(${t.kiri.x}px,${t.kiri.y}px,0) rotate(-3deg)}}
@keyframes dp-temu-kanan{to{transform:translate3d(${t.kanan.x}px,${t.kanan.y}px,0) rotate(2deg)}}
@keyframes dp-naik{to{transform:translate3d(0,-${e.jarak}px,0)}}
@keyframes dp-n1-singkir{to{transform:translate3d(240px,-20px,0)}}
@keyframes dp-n2-singkir{to{transform:translate3d(-260px,20px,0)}}
@keyframes dp-medali-naik{40%{transform:translate3d(0,-30px,0) rotate(-90deg)}to{transform:translate3d(0,-${e.jarak}px,0) rotate(-200deg)}}
@keyframes dp-turun{to{transform:translate3d(0,${e.jarak-400}px,0)}}
${a}.kh-membuka .dp-sampul{background:transparent}
${a}.kh-membuka .dp-k1{animation:dp-temu-kiri ${n}}
${a}.kh-membuka .dp-k2{animation:dp-temu-kanan ${n}}
${a}.kh-membuka .dp-n1{animation:dp-n1-singkir .8s cubic-bezier(.55,0,.6,.4) .05s both}
${a}.kh-membuka .dp-n2{animation:dp-n2-singkir .8s cubic-bezier(.55,0,.6,.4) .05s both}
${a}.kh-membuka .fs-satu .dp-n1{animation:dp-naik ${r}}
${a}.kh-membuka .dp-medali{animation:dp-medali-naik ${e.lama+e.tunda}s cubic-bezier(.55,0,.35,1) .1s both}
${a}.kh-membuka .dp-panggung{animation:dp-naik ${r}}
${a}.kh-membuka .dp-kertas,${a}.kh-membuka .dp-label{animation:dp-naik ${r}}
${a}.kh-membuka .dp-tgl,${a}.kh-membuka .dp-kepada{animation:dp-turun .9s cubic-bezier(.55,0,.6,.4) .1s both}
@keyframes dp-buka-turun{from{transform:translateX(-50%)}to{transform:translate3d(-50%,${e.jarak-400}px,0)}}
${a}.kh-membuka .dp-buka{animation:dp-buka-turun .9s cubic-bezier(.55,0,.6,.4) .1s both;pointer-events:none}
/* HALAMAN PERTAMA: satu foto berdua di kartu berlekuk, nama dengan "&" bata, tanggal, garis bata */
${a} .dp-hero{background:${_.kertas};color:${_.arang};overflow:hidden}
${a} .dp-hero-kertas{position:absolute;inset:0;background:${Ns}}
${a} .dp-hero-kertas::after{content:'';position:absolute;inset:14px;border-radius:2px;box-shadow:${jt}}
${a} .dp-hero-kartu{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .1);width:min(300px,calc(var(--tu-layar,720px) * .48));transform:translateX(-50%);padding:12px;background:${_.kertasMuda};border-radius:2px;box-shadow:${jt},0 18px 26px -18px rgba(43,39,36,.6)}
${a} .dp-hero-bidang{position:relative;aspect-ratio:4/5;overflow:hidden;background:${_.kertas2}}
${a} .dp-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
${a} .dp-hero-teks{position:absolute;left:24px;right:24px;bottom:calc(var(--tu-layar,720px) * .09);text-align:center}
${a} .dp-hero-nama{font-family:${d.cormorant};font-size:44px;font-style:italic;font-weight:500;line-height:1.08;white-space:nowrap;color:${_.arang}}
${a} .dp-dan{color:${_.bata};font-weight:400}
${a} .dp-hero-tgl{margin-top:10px;font-family:${d.jost};font-size:15px;font-weight:500;letter-spacing:.3em;color:${_.arang}}
${a} .dp-hero-garis{display:block;width:34px;height:2px;margin:14px auto 0;background:${_.bata}}
@keyframes dp-datang{from{transform:translate3d(-50%,${e.jarak}px,0)}to{transform:translateX(-50%)}}
@keyframes dp-datang-teks{from{transform:translate3d(0,${e.jarak+80}px,0)}}
${a}.kh-membuka .dp-hero-kartu{animation:dp-datang ${e.lama}s cubic-bezier(.65,0,.35,1) ${e.tunda}s both}
${a}.kh-membuka .dp-hero-teks{animation:dp-datang-teks ${e.lama}s cubic-bezier(.65,0,.35,1) ${e.tunda+.06}s both}
/* BADAN: kertas kapas menerus, tanda kecil = medali "&" mini */
${a} .kh-isi{background:${_.kertas};color:${_.arang}}
${a} .kh-sek{position:relative;padding:84px 28px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${_.arang2};font-weight:500}
${a} .kh-kepala .kh-kecil::before{content:'&';display:flex;align-items:center;justify-content:center;width:30px;height:30px;margin:0 auto 12px;border-radius:50%;border:1px solid ${_.bata};font-family:${d.cormorant};font-size:20px;font-style:italic;letter-spacing:0;text-transform:none;color:${_.bata}}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;font-style:italic;line-height:1.08;color:${_.arang}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${_.arang}}
${a} .kh-p{font-size:17px;color:${_.arang}}
/* pemisah berat: dua garis timbul + medali "&" di tengah */
${a} .dp-berat{position:relative;height:64px;margin:-30px -28px 24px;pointer-events:none}
${a} .dp-berat::before{content:'';position:absolute;left:24px;right:24px;top:30px;height:4px;border-radius:2px;box-shadow:${jt}}
${a} .dp-berat-medali{position:absolute;left:50%;top:6px;width:52px;height:52px;margin-left:-26px;border-radius:50%;background:${_.kertas};border:1.5px solid ${_.bata};box-shadow:0 0 0 4px ${_.kertas};display:flex;align-items:center;justify-content:center}
${a} .dp-berat-medali span{font-family:${d.cormorant};font-size:32px;font-style:italic;line-height:1;color:${_.bata}}
${a} .dp-ringan .dp-berat{display:none}
/* mempelai: kartu berlekuk (bingkai), potret orang itu sendiri */
${a} .dp-lekuk{position:relative;width:min(220px,66%);aspect-ratio:4/5;height:auto!important;padding:10px;margin-top:22px;background:${_.kertasMuda};border-radius:2px;box-shadow:${jt},0 14px 22px -16px rgba(43,39,36,.55);overflow:visible!important}
${a} .dp-lekuk>.kh-foto-isi,${a} .dp-lekuk>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-orang:nth-of-type(2n) .dp-lekuk{margin-left:auto}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic;color:${_.arang}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${_.bata}}
${a} .kh-ortu,${a} .kh-ortu b{color:${_.arang}}
${a} .kh-ig{font-size:14px;color:${_.arang2}}
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:24px 20px 20px;border:0;border-radius:2px;background:${_.kertasMuda};color:${_.arang};box-shadow:${jt}}
${a} .kh-acara-kartu *{color:${_.arang}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${_.bata}!important}
${a} .kh-btn{border-radius:0;border-color:${_.arang};color:${_.arang};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${_.arang};border-color:${_.arang};color:${_.kertasMuda}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:${_.kertasMuda};color:${_.arang};border-radius:2px;box-shadow:${jt}}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${_.arang}}
${a} .kh-hitung span{font-size:10.5px;color:${_.arang2}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
/* galeri: cetak tanpa tepi, bayangan timbul, satu titik bata di sudut (ornamen); letak = tata 'tangga' mesin */
${a} .kh-galeri{gap:20px 14px;padding:14px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;box-shadow:0 12px 18px -14px rgba(43,39,36,.6);overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .dp-titik{position:absolute;right:-6px;bottom:-6px;z-index:2;width:12px;height:12px;border-radius:50%;background:${_.bata};box-shadow:0 0 0 3px ${_.kertas}}
${a} .tu-fb.tu-fb-penutup{width:132px;height:162px;border-radius:2px;border:9px solid ${_.kertasMuda};box-shadow:${jt},0 14px 18px -12px rgba(43,39,36,.5)}
${a} .kh-rek{border:0;border-radius:2px;background:${_.kertasMuda};color:${_.arang};box-shadow:${jt}}
${a} .kh-rek *{color:${_.arang}}
${a} .kh-f label{color:${_.arang2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-radius:2px;background:${_.kertasMuda};box-shadow:${jt};color:${_.arang}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${_.arang};color:${_.arang}}
${a} .kh-uc{border-top:1px solid rgba(43,39,36,.18)}
${a} .kh-uc b{font-size:14px;color:${_.arang}}
${a} .kh-uc span{font-size:14px;color:${_.arang2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${_.arang}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${_.arang2}}
@media (prefers-reduced-motion:reduce){${a} .dp-sampul *,${a} .dp-hero *{animation:none!important}}
`}const ng={tema:Vh,idAkar:"eleganDuaPotret",aw:"dp",durasiBuka:2500,kamus:fa(),adegan:"studio",bingkai:qh,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:ig,sampul:Jh,hero:ag,tirai:a=>tg(a),sesudah:a=>{eg(a)}},Ps="elegan-lengkung-linen",rg="#eleganLinen",Di=va,S={linen:"#E6DCCB",linen2:"#EFE8DC",linen3:"#D9CCB6",kertas:"#FBF8F2",kertas2:"#F3EEE4",sage:"#66775B",tinta:"#4A3A2C",redup:"#7A6A59",rami:"#B49A72"},og={id:Ps,nama:"Lengkung Linen",keluarga:"elegan",deskripsi:"Kartu lipat kalian tergeletak di taplak linen, foto mengintip dari lubang lengkung. Diketuk, kedua daunnya terbuka dan kita masuk ke dalam kartunya.",palet:{kertas:S.kertas,kertas2:S.linen2,tinta:S.tinta,aksen:S.sage,aksen2:S.redup,lain:{linen:S.linen}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"gatefold-masuk",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kartu linen"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Ps}.jpg`},zl=["sampul"],sg={x:34,z:-7,daun:17},pg={daunBuka:104,daun:{tunda:.08,lama:.95},kamera:{tunda:.45,lama:1},skala:2.15,habis:1.2},lg=["acara","galeri","rsvp"],dg="tangkai";function Fl(a,t,e,n=1.6){let o="";for(let p=0;p<t;p+=1){const l=(p+.6)/t,u=10+l*(a-20),h=70/2+Math.sin(l*Math.PI)*-10,g=1-l*.35,c=p%2===0?-38:34;o+=`<path d="M0 0 C${(8*g).toFixed(1)} ${(-7*g).toFixed(1)} ${(22*g).toFixed(1)} ${(-7*g).toFixed(1)} ${(30*g).toFixed(1)} 0 C${(22*g).toFixed(1)} ${(7*g).toFixed(1)} ${(8*g).toFixed(1)} ${(7*g).toFixed(1)} 0 0Z M2 0 L${(26*g).toFixed(1)} 0" transform="translate(${u.toFixed(1)} ${h.toFixed(1)}) rotate(${c})"/>`}const s=[.3,.55,.78].map(p=>`<ellipse cx="${(10+p*(a-20)+6).toFixed(1)}" cy="${(70/2+9-Math.sin(p*Math.PI)*10).toFixed(1)}" rx="3.4" ry="4.6"/>`).join("");return`<svg viewBox="0 0 ${a} 70" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${e}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"><path d="M4 ${70/2+4} Q${a/2} ${70/2-16} ${a-4} ${70/2-2}"/>${o}<g fill="${e}" fill-opacity=".18">${s}</g></svg>`}const El=Fl(300,13,S.sage,1.7),po=Fl(170,8,S.sage,1.5),Gs=`<svg viewBox="0 0 40 20" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${S.sage}" stroke-width="1.3" stroke-linecap="round"><path d="M2 14 Q20 6 38 8"/><path d="M14 10 C17 3 24 2 27 5 C24 8 18 10 14 10Z"/><path d="M22 9 C26 14 32 15 34 13 C31 10 26 9 22 9Z"/></svg>`,ug=`<svg viewBox="0 0 160 90" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="${S.rami}" stroke-width="2.2" stroke-linecap="round"><path d="M4 70 C30 86 70 84 92 62 C112 42 88 18 66 30 C44 42 60 76 104 78 C132 79 150 66 156 52"/><path d="M4 70 C30 86 70 84 92 62 C112 42 88 18 66 30 C44 42 60 76 104 78 C132 79 150 66 156 52" stroke="#8E7652" stroke-width=".7" stroke-dasharray="2 3"/></svg>`;function kg(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"ll-tamu"})??(p?i("p",{class:"ll-tamu"},p):null),{sel:u}=pa(a,zl,void 0,!0);return i("div",{class:"ll-sampul"},i("div",{class:"ll-taplak","aria-hidden":"true"},i("i",{class:"ll-sinar"})),i("p",{class:"ll-label"},e.judul),i("div",{class:"ll-ruang"},i("div",{class:"ll-meja"},i("i",{class:"ll-amplop","aria-hidden":"true"}),i("i",{class:"ll-bayang","aria-hidden":"true"}),i("div",{class:"ll-dalam","aria-hidden":"true"},i("i",{class:"ll-dalam-t1"},t.svg(po)),i("i",{class:"ll-dalam-t2"},t.svg(po))),i("div",{class:"ll-daun ll-kiri"},i("i",{class:"ll-timbul","aria-hidden":"true"}),i("div",{class:"ll-cetak"},a.paskan(i("p",{class:"ll-nama"},n),22),i("p",{class:"ll-dan"},"&"),a.paskan(i("p",{class:"ll-nama"},r),22),i("i",{class:"ll-garis","aria-hidden":"true"}),i("p",{class:"ll-tgl-kecil"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??""))),i("div",{class:"ll-daun ll-kanan"},i("div",{class:"ll-jendela"},u[0]?La(a,u[0],"ll-foto"):i("div",{class:"ll-foto ll-kosong"})),i("i",{class:"ll-lubang","aria-hidden":"true"}),i("i",{class:"ll-timbul","aria-hidden":"true"})),i("i",{class:"ll-tangkai","aria-hidden":"true"},t.svg(El)))),i("i",{class:"ll-benang","aria-hidden":"true"},t.svg(ug)),i("div",{class:"ll-kepada"},i("p",{class:"ll-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"ll-buka"},e.teksTombol)))}function hg(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto ll-polar ${e}`},a):i("div",{class:`kh-foto ll-sudut ${e}`},a,i("b",{class:"ll-pojok ll-p1"}),i("b",{class:"ll-pojok ll-p2"}),i("b",{class:"ll-pojok ll-p3"}),i("b",{class:"ll-pojok ll-p4"}))}function gg(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,zl,void 0,!0),s=o?za(a,o,"ll-hero-foto",!0):null;return i("section",{class:"kh-hero ll-hero"},i("div",{class:"ll-hero-kertas","aria-hidden":"true"}),i("div",{class:"ll-hero-cetak"},i("div",{class:"ll-hero-bidang"},s??i("div",{class:"ll-hero-foto ll-kosong"})),i("b",{class:"ll-pojok ll-p1"}),i("b",{class:"ll-pojok ll-p2"}),i("b",{class:"ll-pojok ll-p3"}),i("b",{class:"ll-pojok ll-p4"})),i("i",{class:"ll-hero-pita","aria-hidden":"true"}),i("i",{class:"ll-hero-tangkai","aria-hidden":"true"},t.svg(po)),i("div",{class:"ll-hero-teks"},a.paskan(i("p",{class:"ll-hero-nama",...a.ketuk("nama")},e,i("span",{class:"ll-hdan"}," & "),n),22),i("p",{class:"ll-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function cg(a,t){return lg.includes(a)?i("div",{class:"ll-berat","aria-hidden":"true"},t.svg(El)):null}function mg(a){return Ya(a,"ll-berat","ll-ringan",dg)}const Mr=`repeating-linear-gradient(0deg,rgba(110,88,58,.07) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(110,88,58,.06) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 2px,transparent 2px 9px),radial-gradient(130% 90% at 22% 8%,#F3ECDF,${S.linen} 55%,${S.linen3})`,Le=`radial-gradient(120% 90% at 30% 20%,#FFFDF9,${S.kertas} 55%,${S.kertas2}),repeating-linear-gradient(80deg,rgba(74,58,44,.025) 0 1px,transparent 1px 4px)`,$n="inset 1.5px 1.5px 2px rgba(74,58,44,.22),inset -1px -1px 1px rgba(255,255,255,.8)";function bg(){const a=rg,t=sg,e=pg,n=`${e.daun.lama}s cubic-bezier(.45,0,.3,1) ${e.daun.tunda}s both`,r=`${e.kamera.lama}s cubic-bezier(.6,0,.3,1) ${e.kamera.tunda}s both`,o=".85s cubic-bezier(.55,0,.6,.4) .08s both",s=p=>`.75s cubic-bezier(.22,.61,.36,1) ${p.toFixed(2)}s both`;return Aa(a)+Fa(a)+`
${a} .ll-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${S.linen};font-family:${d.jost};color:${S.tinta}}
${a} .ll-taplak{position:absolute;inset:-40px;background:${Mr}}
/* cahaya jendela: dua pita terang miring dengan bayang kusen di antaranya (diam) */
${a} .ll-sinar{position:absolute;inset:0;background:linear-gradient(118deg,transparent 18%,rgba(255,250,238,.38) 24%,rgba(255,250,238,.38) 38%,rgba(120,96,64,.07) 39%,rgba(120,96,64,.07) 41%,rgba(255,250,238,.3) 42%,rgba(255,250,238,.3) 56%,transparent 63%)}
${a} .ll-label{position:absolute;left:0;right:0;top:max(34px,calc(${Di} + 26px));text-align:center;font-size:11px;font-weight:500;letter-spacing:.34em;text-transform:uppercase;color:${S.redup}}
/* ruang 3D: kartu dipotret miring di atas meja */
${a} .ll-ruang{position:absolute;left:0;top:calc(${Di} + 58px);width:360px;height:440px;perspective:900px;perspective-origin:50% 0%;transform-origin:50% 8%;scale:calc(1 - var(--tu-pangkas,0) / 230)}
${a} .ll-meja{position:absolute;left:40px;top:40px;width:280px;height:356px;transform-style:preserve-3d;transform-origin:50% 50%;transform:rotateX(${t.x}deg) rotateZ(${t.z}deg)}
${a} .ll-amplop{position:absolute;left:-30px;top:96px;width:300px;height:210px;transform:translateZ(-1px) rotate(-11deg);background:linear-gradient(160deg,#EDE3D2,#E0D3BD);box-shadow:0 2px 6px rgba(74,58,44,.18)}
${a} .ll-amplop::after{content:'';position:absolute;inset:0;background:linear-gradient(28deg,transparent 49.4%,rgba(120,96,64,.18) 50%,transparent 50.6%),linear-gradient(-28deg,transparent 49.4%,rgba(120,96,64,.18) 50%,transparent 50.6%)}
${a} .ll-bayang{position:absolute;left:10px;top:18px;width:280px;height:356px;background:rgba(74,58,44,.3);box-shadow:0 0 26px 14px rgba(74,58,44,.28);transform:translateZ(0)}
${a} .ll-dalam{position:absolute;inset:0;transform:translateZ(1px);background:${Le};box-shadow:inset 0 0 0 1px rgba(74,58,44,.08),inset 0 0 0 9px ${S.kertas},inset 1.5px 1.5px 0 9px rgba(74,58,44,.14)}
/* kartu dalam: dua tangkai garis di sudut (tersembunyi di bawah daun; saat kamera masuk mereka bergeser keluar = layar tidak pernah krem polos) */
${a} .ll-dalam-t1,${a} .ll-dalam-t2{position:absolute;width:110px;height:46px}
${a} .ll-dalam-t1{left:14px;top:22px;transform:rotate(-18deg)}
${a} .ll-dalam-t2{right:14px;bottom:24px;transform:rotate(162deg)}
${a} .ll-dalam-t1 svg,${a} .ll-dalam-t2 svg{display:block;width:100%;height:100%}
/* dua daun: engsel di tepi luar, sedikit terbuka (tepi dalam terangkat ke arah kamera) */
${a} .ll-daun{position:absolute;top:0;width:140px;height:356px;overflow:hidden}
${a} .ll-kiri{left:0;transform-origin:0 50%;transform:translateZ(2px) rotateY(-${t.daun}deg);background:${Le};box-shadow:6px 0 10px -6px rgba(74,58,44,.4)}
${a} .ll-kanan{right:0;transform-origin:100% 50%;transform:translateZ(2px) rotateY(${t.daun}deg);box-shadow:-6px 0 10px -6px rgba(74,58,44,.4)}
${a} .ll-timbul{position:absolute;inset:9px;z-index:3;box-shadow:${$n};pointer-events:none}
${a} .ll-cetak{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 10px;text-align:center}
${a} .ll-nama{font-family:${d.cormorant};font-size:34px;font-style:italic;font-weight:500;line-height:1.05;white-space:nowrap;max-width:118px;color:${S.tinta}}
${a} .ll-dan{margin:2px 0;font-family:${d.cormorant};font-size:26px;font-style:italic;line-height:1;color:${S.sage}}
${a} .ll-garis{display:block;width:30px;height:1.5px;margin:16px auto 10px;background:${S.sage}}
${a} .ll-tgl-kecil{font-size:10.5px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:${S.redup}}
/* foto = lapis sendiri DI BAWAH kertas daun; lubang lengkung = kotak berujung bulat yang bayangannya menjadi kertas */
${a} .ll-jendela{position:absolute;left:22px;top:44px;width:96px;height:236px;overflow:hidden;background:${S.kertas2}}
${a} .ll-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
${a} .ll-kosong{background:repeating-linear-gradient(135deg,#EFE8DC 0 9px,#E5DCCD 9px 18px)}
${a} .ll-lubang{position:absolute;z-index:2;left:22px;top:44px;width:96px;height:236px;border-radius:48px 48px 2px 2px;box-shadow:0 0 0 420px ${S.kertas},inset 1.5px 2px 3px rgba(74,58,44,.35)}
${a} .ll-lubang::after{content:'';position:absolute;inset:-8px;border-radius:56px 56px 4px 4px;box-shadow:${$n}}
/* tangkai zaitun garis melintang di atas kartu (lapis di atas daun) */
${a} .ll-tangkai{position:absolute;left:-62px;top:304px;width:320px;height:75px;transform:translateZ(64px) rotate(-22deg);filter:drop-shadow(5px 9px 3px rgba(74,58,44,.25))}
${a} .ll-tangkai svg,${a} .ll-benang svg,${a} .ll-berat svg,${a} .ll-hero-tangkai svg{display:block;width:100%;height:100%;overflow:visible}
${a} .ll-benang{position:absolute;right:-34px;bottom:max(128px,calc(${Di} + 116px));width:150px;height:84px;transform:rotate(-8deg)}
/* kartu nama tamu: tag kertas tergeletak di taplak */
${a} .ll-kepada{position:absolute;left:52px;right:52px;bottom:max(92px,calc(${Di} + 82px));padding:12px 14px 13px;text-align:center;background:${Le};transform:rotate(-1.6deg);box-shadow:0 10px 14px -10px rgba(74,58,44,.6),0 1px 2px rgba(74,58,44,.18)}
${a} .ll-kepada::before{content:'';position:absolute;left:50%;top:-6px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:${S.linen3};box-shadow:inset 0 0 0 2px ${S.rami}}
${a} .ll-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${S.redup}}
${a} .ll-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${S.tinta}}
${a} .ll-buka{position:absolute;left:50%;bottom:max(28px,calc(${Di} + 20px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:0;background:${S.sage};color:${S.kertas};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 16px -10px rgba(74,58,44,.7)}
/* hidup pelan: tangkai bernapas (transform saja) */
@keyframes ll-napas{50%{transform:translateZ(64px) rotate(-20deg)}}
${a} .ll-tangkai{animation:ll-napas 7s ease-in-out infinite}
/* BUKAAN: daun berputar di engsel, tangkai disingkirkan, tag turun, lalu kamera masuk ke kartu dalam */
@keyframes ll-buka-kiri{to{transform:translateZ(2px) rotateY(-${e.daunBuka}deg)}}
@keyframes ll-buka-kanan{to{transform:translateZ(2px) rotateY(${e.daunBuka}deg)}}
@keyframes ll-singkir{to{transform:translate3d(-260px,-380px,60px) rotate(-60deg)}}
@keyframes ll-turun{to{transform:translate3d(0,420px,0) rotate(-4deg)}}
@keyframes ll-label-naik{to{transform:translate3d(0,-120px,0)}}
@keyframes ll-buka-turun{from{transform:translateX(-50%)}to{transform:translate3d(-50%,420px,0)}}
@keyframes ll-kamera{to{transform:translate3d(0,-126px,0) scale(${e.skala})}}
@keyframes ll-lurus{to{transform:rotateX(0deg) rotateZ(0deg)}}
@keyframes ll-taplak-masuk{to{transform:scale(${e.skala})}}
@keyframes ll-habis{to{opacity:0}}
${a}.kh-membuka .ll-sampul{background:transparent;animation:ll-habis .16s linear ${e.habis}s both}
${a}.kh-membuka .ll-kiri{animation:ll-buka-kiri ${n}}
${a}.kh-membuka .ll-kanan{animation:ll-buka-kanan ${n}}
${a}.kh-membuka .ll-tangkai{animation:ll-singkir 1s cubic-bezier(.5,0,.6,.4) .05s both}
${a}.kh-membuka .ll-kepada,${a}.kh-membuka .ll-benang{animation:ll-turun ${o}}
${a}.kh-membuka .ll-label{animation:ll-label-naik ${o}}
${a}.kh-membuka .ll-buka{animation:ll-buka-turun ${o};pointer-events:none}
${a}.kh-membuka .ll-ruang{animation:ll-kamera ${r}}
${a}.kh-membuka .ll-meja{animation:ll-lurus ${r}}
${a}.kh-membuka .ll-taplak{animation:ll-taplak-masuk ${r}}
/* HALAMAN PERTAMA: kartu dalam krem, cetak foto LAIN di empat sudut foto, pita linen, tangkai kecil, nama */
${a} .ll-hero{background:${S.linen};color:${S.tinta};overflow:hidden}
${a} .ll-hero-kertas{position:absolute;inset:0;background:${Mr}}
${a} .ll-hero-kertas::before{content:'';position:absolute;inset:12px;background:${Le};box-shadow:0 10px 24px -8px rgba(74,58,44,.45)}
${a} .ll-hero-kertas::after{content:'';position:absolute;inset:24px;box-shadow:${$n}}
${a} .ll-hero-cetak{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .29);width:min(262px,calc(var(--tu-layar,720px) * .38));transform:translateX(-50%) rotate(-2deg);padding:9px;background:#FFFEFB;box-shadow:0 14px 20px -14px rgba(74,58,44,.6),0 1px 2px rgba(74,58,44,.2)}
${a} .ll-hero-bidang{position:relative;aspect-ratio:3/4;overflow:hidden;background:${S.kertas2}}
${a} .ll-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
/* sudut foto: segitiga linen di empat pojok (pemegang cetak) */
${a} .ll-pojok{position:absolute;z-index:2;width:30px;height:30px;background:linear-gradient(135deg,${S.linen3} 50%,transparent 50%)}
${a} .ll-p1{left:-3px;top:-3px}
${a} .ll-p2{right:-3px;top:-3px;transform:rotate(90deg)}
${a} .ll-p3{right:-3px;bottom:-3px;transform:rotate(180deg)}
${a} .ll-p4{left:-3px;bottom:-3px;transform:rotate(270deg)}
${a} .ll-hero-pita{position:absolute;left:calc(50% + 84px);top:calc(var(--tu-layar,720px) * .29 - 14px);width:74px;height:22px;background:repeating-linear-gradient(90deg,rgba(110,88,58,.1) 0 1px,transparent 1px 3px),${S.linen};transform:rotate(36deg);box-shadow:0 4px 6px -3px rgba(74,58,44,.4)}
${a} .ll-hero-tangkai{position:absolute;left:calc(50% - 176px);top:calc(var(--tu-layar,720px) * .29 + min(318px,calc(var(--tu-layar,720px) * .46)));width:210px;height:82px;transform:rotate(-14deg)}
${a} .ll-hero-teks{position:absolute;left:30px;right:30px;top:calc(var(--tu-layar,720px) * .085);text-align:center}
${a} .ll-hero-teks::before{content:'';display:block;width:40px;height:20px;margin:0 auto 10px;background:url("data:image/svg+xml,${encodeURIComponent(Gs)}") center/contain no-repeat}
${a} .ll-hero-nama{font-family:${d.cormorant};font-size:44px;font-style:italic;font-weight:500;line-height:1.08;white-space:nowrap;color:${S.tinta}}
${a} .ll-hdan{color:${S.sage};font-weight:400}
${a} .ll-hero-tgl{margin-top:10px;font-family:${d.jost};font-size:15px;font-weight:500;letter-spacing:.3em;color:${S.redup}}
@keyframes ll-datang{from{transform:translate3d(-50%,60px,0) rotate(4deg)}to{transform:translateX(-50%) rotate(-2deg)}}
@keyframes ll-datang-n{from{transform:translate3d(0,46px,0)}}
@keyframes ll-datang-p{from{transform:translate3d(70px,-40px,0) rotate(36deg)}to{transform:rotate(36deg)}}
@keyframes ll-datang-t{from{transform:translate3d(-80px,30px,0) rotate(-14deg)}to{transform:rotate(-14deg)}}
${a}.kh-membuka .ll-hero-cetak{animation:ll-datang ${s(e.habis-.1)}}
${a}.kh-membuka .ll-hero-pita{animation:ll-datang-p ${s(e.habis+.08)}}
${a}.kh-membuka .ll-hero-tangkai{animation:ll-datang-t ${s(e.habis+.16)}}
${a}.kh-membuka .ll-hero-teks{animation:ll-datang-n ${s(e.habis+.04)}}
/* BADAN: taplak linen menerus, tanda kecil = sehelai daun garis */
${a} .kh-isi{background:${Mr};color:${S.tinta}}
${a} .kh-sek{position:relative;padding:84px 28px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${S.redup};font-weight:500}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:40px;height:20px;margin:0 auto 12px;background:url("data:image/svg+xml,${encodeURIComponent(Gs)}") center/contain no-repeat}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;font-style:italic;line-height:1.08;color:${S.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${S.tinta}}
${a} .kh-p{font-size:17px;color:${S.tinta}}
/* pemisah berat: tangkai zaitun berbaring di taplak */
${a} .ll-berat{position:relative;width:300px;height:70px;margin:-34px auto 22px;transform:rotate(-3deg);pointer-events:none}
${a} .ll-ringan .ll-berat{display:none}
/* mempelai: cetak berpojok foto (bingkai) */
${a} .ll-sudut{position:relative;width:min(220px,66%);aspect-ratio:3/4;height:auto!important;padding:9px;margin-top:22px;background:#FFFEFB;box-shadow:0 14px 20px -14px rgba(74,58,44,.6);overflow:visible!important}
${a} .ll-sudut>.kh-foto-isi,${a} .ll-sudut>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-orang:nth-of-type(2n) .ll-sudut{margin-left:auto;transform:rotate(1.5deg)}
${a} .kh-orang:nth-of-type(2n+1) .ll-sudut{transform:rotate(-1.5deg)}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic;color:${S.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${S.sage}}
${a} .kh-ortu,${a} .kh-ortu b{color:${S.tinta}}
${a} .kh-ig{font-size:14px;color:${S.redup}}
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:24px 20px 20px;border:0;border-radius:0;background:${Le};color:${S.tinta};box-shadow:0 12px 18px -14px rgba(74,58,44,.55)}
${a} .kh-acara-kartu::after{content:'';position:absolute;inset:8px;box-shadow:${$n};pointer-events:none}
${a} .kh-acara-kartu *{color:${S.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${S.sage}!important}
${a} .kh-btn{position:relative;z-index:1;border-radius:0;border-color:${S.sage};color:${S.sage};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${S.sage};border-color:${S.sage};color:${S.kertas}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:${Le};color:${S.tinta};box-shadow:0 8px 12px -10px rgba(74,58,44,.5)}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${S.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${S.redup}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
/* galeri: polaroid tergeletak di taplak (ornamen = tepi bawah lebar) */
${a} .kh-galeri{gap:22px 14px;padding:14px 2px 4px}
${a} .kh-galeri>.ll-polar{position:relative;height:auto!important;padding:7px 7px 26px;background:#FFFEFB;border-radius:0!important;box-shadow:0 12px 16px -12px rgba(74,58,44,.6);overflow:visible!important}
${a} .kh-galeri>.ll-polar>.kh-foto-isi,${a} .kh-galeri>.ll-polar>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-galeri>.ll-polar:nth-child(2n){transform:rotate(2deg)}
${a} .kh-galeri>.ll-polar:nth-child(2n+1){transform:rotate(-1.5deg)}
${a} .tu-fb.tu-fb-penutup{width:132px;height:170px;border-radius:0;border:8px solid #FFFEFB;border-bottom-width:24px;box-shadow:0 14px 18px -12px rgba(74,58,44,.5);transform:rotate(-2deg)}
${a} .kh-rek{border:0;border-radius:0;background:${Le};color:${S.tinta};box-shadow:0 10px 14px -12px rgba(74,58,44,.55)}
${a} .kh-rek *{color:${S.tinta}}
${a} .kh-f label{color:${S.redup}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(74,58,44,.2);border-radius:0;background:${S.kertas};color:${S.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${S.sage};color:${S.tinta}}
${a} .kh-uc{border-top:1px solid rgba(74,58,44,.18)}
${a} .kh-uc b{font-size:14px;color:${S.tinta}}
${a} .kh-uc span{font-size:14px;color:${S.redup}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${S.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${S.redup}}
@media (prefers-reduced-motion:reduce){${a} .ll-sampul *,${a} .ll-hero *{animation:none!important}}
`}const $g={tema:og,idAkar:"eleganLinen",aw:"ll",durasiBuka:2200,kamus:fa(),adegan:"studio",bingkai:hg,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:bg,sampul:kg,hero:gg,tirai:(a,t,e)=>cg(a,e),sesudah:a=>{mg(a)}},Ks="adat-timpa-laja",xg="#adatTimpaLaja",xe=va,E={kayuTua:"#4A2A17",kayu:"#7A4A2A",kayuMuda:"#A8723F",sirap:"#5B3A25",langit:"#F5D7A4",langit2:"#EFB487",tanah:"#5E4030",tanahTua:"#3E291D",gading:"#F6ECDB",emas:"#D9AE5F",marun:"#8E2F34",hijau:"#3F6B4A",anyam:"#EADBC0",tinta:"#3E2A1E",redup:"#7A5E48"},fg={id:Ks,nama:"Timpa Laja",keluarga:"adat",deskripsi:"Foto kalian di jendela rumah panggung kayu, sarung kotak dijemur di pagar kolongnya. Diketuk, selembar sarung disibakkan dan kita masuk ke berandanya.",palet:{kertas:E.anyam,kertas2:E.gading,tinta:E.tinta,aksen:E.marun,aksen2:E.emas,lain:{kayu:E.kayu}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"kain-sibak",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Rumah panggung kayu"),kurasi:"sembunyi",pratinjau:`tema/pratinjau/${Ks}.jpg`},Bl=["wanita","pria"],yg=8,wg={lebar:420,tutup:{tunda:.2,lama:.9},lintas:{tunda:1.12,lama:1}},vg=["acara","galeri","rsvp"],Ag="pita-lipa",On=(a,t,e,n=34)=>`repeating-linear-gradient(0deg,transparent 0 ${n-6}px,${t} ${n-6}px ${n-4}px,transparent ${n-4}px ${n}px),repeating-linear-gradient(90deg,transparent 0 ${n-6}px,${t} ${n-6}px ${n-4}px,transparent ${n-4}px ${n}px),repeating-linear-gradient(0deg,rgba(0,0,0,.14) 0 ${n/2}px,transparent ${n/2}px ${n}px),repeating-linear-gradient(90deg,${e} 0 3px,transparent 3px ${n/2}px),${a}`,zr=On(E.marun,"rgba(217,174,95,.85)","rgba(63,107,74,.35)"),jg=On(E.hijau,"rgba(246,236,219,.7)","rgba(142,47,52,.35)",26);function Mg(){const a=E,t=(l,u,h,g,c,y=0)=>Array.from({length:g},(T,H)=>`<path d="M${l} ${(h+H*c).toFixed(1)} L${u} ${(h+H*c+y).toFixed(1)}" stroke="${a.kayuTua}" stroke-opacity="${H%3?.22:.4}" stroke-width="${H%3?.8:1.3}"/>`).join(""),e=Array.from({length:12},(l,u)=>{const h=36+u*12.5,g=Math.min(h-26,182-h)*1.2;return`<path d="M${h.toFixed(1)} 148 V${(148-Math.max(0,g)).toFixed(1)}" stroke="${a.kayuTua}" stroke-opacity=".32" stroke-width="1.2"/>`}).join(""),n=Array.from({length:11},(l,u)=>{const h=(u+1)/12;return`<path d="M${(104+h*236).toFixed(1)} ${(34-h*19).toFixed(1)} L${(206+h*194).toFixed(1)} ${(154-h*36).toFixed(1)}" stroke="#2E1A0E" stroke-opacity=".28" stroke-width="1.2"/>`}).join(""),r=Array.from({length:10},(l,u)=>{const h=(u+1)/11;return`<path d="M${(104+h*102).toFixed(1)} ${(34+h*120).toFixed(1)} L${(340+h*60).toFixed(1)} ${(15+h*103).toFixed(1)}" stroke="#2E1A0E" stroke-opacity=".38" stroke-width="1.6"/>`}).join(""),o=(l,u,h,g)=>`<rect x="${l}" y="${u}" width="${g}" height="${h-u}" fill="${a.kayu}"/><rect x="${l}" y="${u}" width="${(g*.35).toFixed(1)}" height="${h-u}" fill="${a.kayuMuda}" opacity=".55"/><path d="M${(l+g*.6).toFixed(1)} ${u+8} V${h-10}" stroke="${a.kayuTua}" stroke-opacity=".3"/><rect x="${l-4}" y="${h-5}" width="${g+8}" height="9" rx="2" fill="#9A8A78"/>`,s=Array.from({length:7},(l,u)=>{const h=(u+.5)/7;return`<path d="M${(32-h*28).toFixed(1)} ${(266+h*132).toFixed(1)} L${(60-h*26).toFixed(1)} ${(266+h*132).toFixed(1)}" stroke="${a.kayuMuda}" stroke-width="5" stroke-linecap="round"/>`}).join(""),p=Array.from({length:9},(l,u)=>{const h=112+u%5*11+(u>=5?5:0),g=u>=5?368:380;return`<circle cx="${h}" cy="${g}" r="5.6" fill="#B07A4C" stroke="${a.kayuTua}" stroke-width="1.6"/><circle cx="${h}" cy="${g}" r="2" fill="none" stroke="${a.kayuTua}" stroke-opacity=".5"/>`}).join("");return`<svg viewBox="0 0 360 420" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="tl-atap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A5E3C" stop-opacity=".6"/><stop offset=".55" stop-color="#5B3A25" stop-opacity="0"/><stop offset="1" stop-color="#2E1A0E" stop-opacity=".4"/></linearGradient><linearGradient id="tl-timpa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C79158"/><stop offset="1" stop-color="#8E5C33"/></linearGradient><linearGradient id="tl-sisi" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C99460"/><stop offset="1" stop-color="#B07C4A"/></linearGradient><linearGradient id="tl-muka" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A6840"/><stop offset="1" stop-color="#8A5A35"/></linearGradient><radialGradient id="tl-bayang" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2E1A0E" stop-opacity=".45"/><stop offset="1" stop-color="#2E1A0E" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="200" cy="392" rx="210" ry="30" fill="url(#tl-bayang)"/>
${o(250,250,374,9)}${o(312,240,364,8)}${o(366,232,356,7)}
<path d="M184 322 L372 294 M184 338 L372 310" stroke="${a.kayuTua}" stroke-width="3.5" stroke-linecap="round"/>
${p}
<g><path d="M204 392 Q200 370 214 368 H238 Q252 370 248 392Z" fill="#B48A55"/><path d="M206 376 H246 M205 384 H247" stroke="#7A5530" stroke-width="1.2"/><path d="M256 392 Q254 376 266 374 H284 Q294 376 292 392Z" fill="#A27645"/><path d="M258 382 H290" stroke="#6B4A2A" stroke-width="1.2"/></g>
${o(22,266,398,11)}${o(100,266,398,11)}${o(178,266,398,11)}
<path d="M190 152 L372 126 L372 226 L190 256Z M214 158 L274 149.4 L274 233.4 L214 242Z" fill="url(#tl-sisi)" fill-rule="evenodd"/>
${t(190,372,160,9,10.6,-26)}
<path d="M190 152 L372 126 L372 144 L190 172Z" fill="#3E2214" opacity=".32"/>
<path d="M214 158 L274 149.4 L274 233.4 L214 242Z" fill="none" stroke="${a.kayuTua}" stroke-width="4.5"/><path d="M210 244 L278 234 L278 240 L210 250Z" fill="${a.kayuTua}"/>
<path d="M214 158 L200 156 L200 244 L214 242Z" fill="${a.kayu}"/><path d="M274 149.4 L290 150 L290 234 L274 233.4Z" fill="${a.kayu}"/>
<path d="M300 146 L344 139.7 L344 214 L300 220Z" fill="${a.kayu}" stroke="${a.kayuTua}" stroke-width="3"/><path d="M322 143 V217" stroke="${a.kayuTua}" stroke-width="2"/>${t(302,342,152,6,11,-6)}
<path d="M190 256 L372 226 L372 236 L190 266Z" fill="${a.kayuTua}"/>
<path d="M186 152 H196 V266 H186Z M366 126 H374 V236 H366Z" fill="${a.kayu}"/>
<path d="M18 150 H190 V256 H18Z M72 164 H170 V246 H72Z M30 170 H60 V256 H30Z" fill="url(#tl-muka)" fill-rule="evenodd"/>
${t(18,190,158,9,11)}
<path d="M18 150 H190 V170 H18Z" fill="#3E2214" opacity=".3"/>
<path d="M30 170 H60 V256 H30Z" fill="#2B170C"/><path d="M30 170 L44 174 L44 252 L30 256Z" fill="${a.kayu}"/><path d="M28 168 H62 V256 H58 V172 H32 V256 H28Z" fill="${a.kayuTua}"/>
<path d="M72 164 H170 V246 H72Z" fill="none" stroke="${a.kayuTua}" stroke-width="4.5"/><path d="M68 248 H174 V255 H68Z" fill="${a.kayuTua}"/>
<path d="M170 164 L184 160 L184 250 L170 246Z" fill="${a.kayu}"/><path d="M172 176 L182 174 M172 194 L182 193 M172 212 L182 212 M172 230 L182 231" stroke="${a.kayuTua}" stroke-opacity=".5" stroke-width="1.5"/>
<path d="M14 256 H194 V266 H14Z" fill="${a.kayuTua}"/>
<path d="M10 266 H196 V274 H10Z" fill="#2E1A0E" opacity=".4"/>
<path d="M104 34 L340 15 L400 118 L206 154Z" fill="${a.sirap}"/><path d="M104 34 L340 15 L400 118 L206 154Z" fill="url(#tl-atap)"/>${n}${r}
<path d="M104 34 L340 15" stroke="${a.kayuTua}" stroke-width="5" stroke-linecap="round"/>
<path d="M26 150 L104 56 L182 150Z" fill="url(#tl-timpa)"/>${e}<path d="M40 144 L104 66 L168 144" fill="none" stroke="${a.kayuTua}" stroke-opacity=".5" stroke-width="2"/>
<path d="M26 150 H182" stroke="${a.kayuTua}" stroke-width="5"/>
<path d="M-4 166 L118 16 M212 166 L90 16" stroke="${a.kayuTua}" stroke-width="7.5" stroke-linecap="round"/>
<path d="M-4 166 L118 16 M212 166 L90 16" stroke="${a.kayu}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M32 266 L4 398 M60 266 L34 398" stroke="${a.kayuTua}" stroke-width="6" stroke-linecap="round"/>${s}
<path d="M66 236 L40 370 M66 236 V268" stroke="${a.kayu}" stroke-width="3.5" stroke-linecap="round"/>
</svg>`}const zg=Mg(),Fg='<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice"><circle cx="270" cy="150" r="62" fill="#FDF0D2" opacity=".5"/><circle cx="270" cy="150" r="42" fill="#FCE7BE"/><g fill="#FBEBD0" opacity=".8"><ellipse cx="70" cy="70" rx="46" ry="9"/><ellipse cx="100" cy="62" rx="30" ry="8"/><ellipse cx="300" cy="40" rx="40" ry="7"/></g><path d="M150 96 q5 -5 10 0 q5 -5 10 0 M186 84 q4 -4 8 0 q4 -4 8 0 M120 110 q3 -3 6 0 q3 -3 6 0" stroke="#7A5E48" stroke-width="1.6" fill="none"/><path d="M0 250 Q60 196 130 220 Q200 180 270 214 Q320 192 360 206 V300 H0Z" fill="#C79A7C" opacity=".55"/><g fill="#9C7462" stroke="#9C7462" stroke-width="2" opacity=".55"><path d="M26 236 L44 222 L62 236Z M30 236 H58 V246 H30Z M32 246 V256 M56 246 V256"/><path d="M170 222 L186 210 L202 222Z M173 222 H199 V231 H173Z M175 231 V240 M197 231 V240"/></g><path d="M0 270 Q90 238 180 256 Q270 236 360 252 V300 H0Z" fill="#A9806A" opacity=".6"/><path d="M0 284 Q180 262 360 274 M0 294 Q180 274 360 286" stroke="#C9A27D" stroke-width="1.4" fill="none" opacity=".7"/></svg>';function Fr(a,t,e,n){const r=[-70,-40,-10,20,50,80,110,140].map(o=>`<path d="M0 0 Q${(Math.cos(o*Math.PI/180)*26).toFixed(1)} ${(Math.sin(o*Math.PI/180)*26-14).toFixed(1)} ${(Math.cos(o*Math.PI/180)*46).toFixed(1)} ${(Math.sin(o*Math.PI/180)*46+4).toFixed(1)}" stroke="${n}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("");return`<g transform="translate(${a} ${t}) scale(${e})"><path d="M0 0 Q-10 70 6 150" stroke="${n}" stroke-width="6" fill="none"/>${r}</g>`}const Eg=`<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice">${Fr(318,96,1,"#7C5A47")}${Fr(250,128,.8,"#8E6C58")}${Fr(30,140,.75,"#8E6C58")}</svg>`,Bg=`<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg"><g><path d="M-10 200 Q-2 110 6 56 L15 58 Q8 120 10 200Z" fill="#6B5432"/><path d="M10 64 Q58 14 96 40 Q56 52 12 78Z" fill="#5E8C5E"/><path d="M8 60 Q-24 4 -46 22 Q-14 42 6 74Z" fill="#4E7A55"/><path d="M10 84 Q64 78 88 118 Q50 100 12 96Z" fill="#3F6B4A"/><path d="M8 90 Q-34 100 -46 142 Q-12 114 8 102Z" fill="#5E8C5E"/><path d="M12 66 Q50 32 92 42" stroke="#8DB07E" stroke-width="1.2" fill="none"/></g><g><path d="M300 200 Q304 160 316 136 Q334 112 362 116 V200Z" fill="#3F6B4A"/><path d="M318 150 q12 -14 30 -16 M312 172 q18 -12 40 -12" stroke="#2F543A" stroke-width="2" fill="none"/><path d="M300 160 q20 -30 50 -40 M310 180 q24 -20 50 -24" stroke="#5E8C5E" stroke-width="3" fill="none"/><circle cx="300" cy="110" r="4" fill="#D9537A"/><circle cx="337" cy="163" r="5" fill="#E77D9B"/><circle cx="304" cy="156" r="6" fill="#C23E66"/><circle cx="341" cy="149" r="4" fill="#D9537A"/><circle cx="308" cy="142" r="5" fill="#E77D9B"/><circle cx="345" cy="135" r="6" fill="#C23E66"/><circle cx="312" cy="128" r="4" fill="#D9537A"/><circle cx="349" cy="121" r="5" fill="#E77D9B"/><circle cx="316" cy="114" r="6" fill="#C23E66"/><circle cx="353" cy="167" r="4" fill="#D9537A"/><circle cx="320" cy="160" r="5" fill="#E77D9B"/><circle cx="357" cy="153" r="6" fill="#C23E66"/><circle cx="324" cy="146" r="4" fill="#D9537A"/><circle cx="361" cy="139" r="5" fill="#E77D9B"/><circle cx="328" cy="132" r="6" fill="#C23E66"/><circle cx="365" cy="125" r="4" fill="#D9537A"/><circle cx="332" cy="118" r="5" fill="#E77D9B"/><circle cx="369" cy="111" r="6" fill="#C23E66"/><circle cx="336" cy="164" r="4" fill="#D9537A"/><circle cx="303" cy="157" r="5" fill="#E77D9B"/><circle cx="340" cy="150" r="6" fill="#C23E66"/><circle cx="307" cy="143" r="4" fill="#D9537A"/><circle cx="344" cy="136" r="5" fill="#E77D9B"/><circle cx="311" cy="129" r="6" fill="#C23E66"/><circle cx="348" cy="122" r="4" fill="#D9537A"/><circle cx="315" cy="115" r="5" fill="#E77D9B"/><circle cx="352" cy="168" r="6" fill="#C23E66"/><circle cx="319" cy="161" r="4" fill="#D9537A"/><circle cx="356" cy="154" r="5" fill="#E77D9B"/><circle cx="323" cy="147" r="6" fill="#C23E66"/></g><g fill="#7C9A55">${Array.from({length:26},(a,t)=>{const e=t*14+t%3*3,n=10+t*7%9;return`<path d="M${e} 200 L${e+3} ${200-n} L${e+6} 200Z M${e+5} 200 L${e+9} ${196-n} L${e+11} 200Z"/>`}).join("")}</g></svg>`,Tg=`<svg viewBox="0 0 360 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"><path d="M0 0 H360 V150 L180 18 L0 150Z" fill="#5B3A25"/>${Array.from({length:9},(a,t)=>`<path d="M${20+t*40} 0 L180 18" stroke="#3E2214" stroke-opacity=".5" stroke-width="2"/>`).join("")}<path d="M40 150 L180 46 L320 150Z" fill="#A8723F"/>${[70,95,120,145,170,195,220,245,270,295].map(a=>`<path d="M${a} 149 V${Math.max(50,150-Math.min(a-40,320-a)*.74).toFixed(0)}" stroke="#4A2A17" stroke-opacity=".35" stroke-width="1.4"/>`).join("")}<path d="M0 150 L180 18 L360 150" fill="none" stroke="#4A2A17" stroke-width="10" stroke-linejoin="round"/><path d="M-6 150 H366" stroke="#4A2A17" stroke-width="12"/><path d="M-6 145 H366" stroke="#7A4A2A" stroke-width="3"/><path d="M180 18 V150" stroke="#4A2A17" stroke-width="7"/></svg>`,Lg='<svg viewBox="0 0 40 120" xmlns="http://www.w3.org/2000/svg"><path d="M20 0 V64" stroke="#3E2214" stroke-width="1.6"/><path d="M8 64 H32 L28 96 H12Z" fill="#B98654" stroke="#4A2A17" stroke-width="2"/><path d="M12 72 H28 V90 H12Z" fill="#F8D98E" opacity=".9"/><ellipse cx="20" cy="82" rx="18" ry="22" fill="#F8D98E" opacity=".18"/><path d="M10 96 H30 L26 104 H14Z" fill="#4A2A17"/></svg>',Cg=`<svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg"><ellipse cx="44" cy="122" rx="40" ry="7" fill="#2E1A0E" opacity=".35"/><path d="M14 52 Q4 108 26 122 H62 Q84 108 74 52Z" fill="#9A633C"/><ellipse cx="44" cy="52" rx="30" ry="8" fill="#6B4229"/><ellipse cx="44" cy="52" rx="21" ry="5" fill="#2D1C12"/><path d="M18 74 Q44 84 70 74 M20 96 Q44 104 68 96" stroke="#C08A57" stroke-width="2.2" fill="none"/><path d="M72 124 Q70 96 84 92 H110 Q122 96 120 124Z" fill="#C9A26A"/>${[98,106,114].map(a=>`<path d="M74 ${a} H120" stroke="#8C6A3E" stroke-width="1.4"/>`).join("")}${[82,92,102,112].map(a=>`<path d="M${a} 94 V124" stroke="#8C6A3E" stroke-width="1"/>`).join("")}</svg>`,Dg='<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg"><ellipse cx="72" cy="142" rx="44" ry="7" fill="#2E1A0E" opacity=".35"/><path d="M50 104 L56 140 H92 L98 104Z" fill="#9A5A3A"/><path d="M46 100 H102 V108 H46Z" fill="#7A4A2A"/><g fill="#4E7A55"><path d="M74 100 Q40 60 52 20 Q66 60 76 98Z"/><path d="M76 100 Q100 50 118 40 Q104 76 80 102Z" fill="#3F6B4A"/><path d="M74 100 Q60 70 30 62 Q50 86 72 102Z" fill="#5E8C5E"/><path d="M76 98 Q86 54 78 10 Q94 50 82 100Z" fill="#5E8C5E"/></g><path d="M0 146 Q2 120 18 116 H44 Q54 120 52 146Z" fill="#8E2F34"/><path d="M4 128 H50 M8 138 H48" stroke="#D9AE5F" stroke-width="1.6"/></svg>',_g=`<svg viewBox="0 0 40 26" xmlns="http://www.w3.org/2000/svg"><path d="M5 22 L20 7 L35 22Z" fill="${E.kayuMuda}"/><path d="M5 22 H35" stroke="${E.kayuTua}" stroke-width="2"/><path d="M1 25 L23 3 M39 25 L17 3" stroke="${E.kayuTua}" stroke-width="2.4" stroke-linecap="round"/></svg>`;function Ng(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"tl-tamu"})??(p?i("p",{class:"tl-tamu"},p):null),{sel:u,satu:h}=pa(a,Bl,"pasangan",!0);return i("div",{class:`tl-sampul${h?" fs-satu":""}`},i("div",{class:"tl-adegan"},i("div",{class:"tl-langit","aria-hidden":"true"}),i("i",{class:"tl-jauh","aria-hidden":"true"},t.svg(Fg)),i("i",{class:"tl-pohon","aria-hidden":"true"},t.svg(Eg)),i("p",{class:"tl-label"},e.judul),i("div",{class:"tl-panggung"},i("div",{class:"tl-jm tl-jf"},u[0]?La(a,u[0],"tl-foto"):i("div",{class:"tl-foto tl-kosong"})),h?null:i("div",{class:"tl-js tl-jf"},i("div",{class:"tl-js-isi"},u[1]?La(a,u[1],"tl-foto"):i("div",{class:"tl-foto tl-kosong"}))),i("i",{class:"tl-rumah","aria-hidden":"true"},t.svg(zg)),h?i("i",{class:"tl-js-tutup","aria-hidden":"true"}):null,i("i",{class:"tl-lipa tl-lipa1","aria-hidden":"true"}),i("i",{class:"tl-lipa tl-lipa2","aria-hidden":"true"})),i("i",{class:"tl-depan","aria-hidden":"true"},t.svg(Bg)),i("div",{class:"tl-tanah","aria-hidden":"true"}),i("div",{class:"tl-teks"},a.paskan(i("p",{class:"tl-nama"},n,i("span",{class:"tl-dan"}," & "),r),22),i("p",{class:"tl-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??"")),i("div",{class:"tl-kepada"},i("p",{class:"tl-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"tl-buka"},e.teksTombol))),i("i",{class:"tl-tirai","aria-hidden":"true"}))}function Pg(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto tl-zig ${e}`},a,i("b",{class:"tl-sudut-kain"})):i("div",{class:`kh-foto tl-jendela ${e}`},a,i("b",{class:"tl-daun tl-daun-l"}),i("b",{class:"tl-daun tl-daun-r"}))}function Gg(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Bl,"pasangan",!0),s=o?za(a,o,"tl-hero-foto",!0):null;return i("section",{class:"kh-hero tl-hero"},i("div",{class:"tl-hero-dinding","aria-hidden":"true"}),i("i",{class:"tl-hero-kuda","aria-hidden":"true"},t.svg(Tg)),i("i",{class:"tl-hero-pelita","aria-hidden":"true"},t.svg(Lg)),i("i",{class:"tl-hero-tikar","aria-hidden":"true"}),i("i",{class:"tl-hero-lk","aria-hidden":"true"},t.svg(Cg)),i("i",{class:"tl-hero-lkn","aria-hidden":"true"},t.svg(Dg)),i("div",{class:"tl-hero-jendela"},i("div",{class:"tl-hero-bidang"},s??i("div",{class:"tl-hero-foto tl-kosong"})),i("b",{class:"tl-hdaun tl-hdaun-l"}),i("b",{class:"tl-hdaun tl-hdaun-r"}),i("i",{class:"tl-hero-kain","aria-hidden":"true"})),i("div",{class:"tl-hero-teks"},a.paskan(i("p",{class:"tl-hero-nama",...a.ketuk("nama")},e,i("span",{class:"tl-dan"}," & "),n),22),i("p",{class:"tl-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function Kg(a){return vg.includes(a)?i("div",{class:"tl-berat","aria-hidden":"true"},i("i",{class:"tl-berat-kain"})):null}function Hg(a){return Ya(a,"tl-berat","tl-ringan",Ag)}const Ig=`linear-gradient(180deg,#F8E3BC 0%,${E.langit} 30%,${E.langit2} 62%,#E7A37A 100%)`,Sg=`repeating-linear-gradient(45deg,rgba(122,74,42,.08) 0 6px,transparent 6px 12px),repeating-linear-gradient(-45deg,rgba(122,74,42,.06) 0 6px,transparent 6px 12px),${E.anyam}`,Rg="repeating-linear-gradient(0deg,rgba(74,42,23,.32) 0 2px,transparent 2px 46px),linear-gradient(90deg,#8B5A33,#9C6A3E 40%,#8B5A33)";function Ug(){const a=xg,t=wg,e=yg,n=`${t.tutup.lama}s cubic-bezier(.65,0,.35,1) ${t.tutup.tunda}s both`,r=t.lintas.tunda+t.lintas.lama-t.tutup.tunda,o=(t.tutup.lama/r*100).toFixed(1),s=((t.lintas.tunda-t.tutup.tunda)/r*100).toFixed(1),p=`${r.toFixed(2)}s cubic-bezier(.65,0,.35,1) ${t.tutup.tunda}s both`,l=(t.tutup.tunda+t.tutup.lama).toFixed(2),u=h=>`.85s cubic-bezier(.22,.61,.36,1) ${h.toFixed(2)}s both`;return Aa(a)+Fa(a)+`
${a} .tl-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${E.langit2};font-family:${d.jost};color:${E.gading}}
${a} .tl-adegan{position:absolute;inset:0}
${a} .tl-langit{position:absolute;inset:0;background:${Ig}}
${a} .tl-jauh,${a} .tl-pohon{position:absolute;left:0;right:0;top:calc(${xe} + 150px);height:300px}
${a} .tl-jauh svg,${a} .tl-pohon svg,${a} .tl-rumah svg,${a} .tl-depan svg,${a} .tl-hero-kuda svg,${a} .tl-hero-pelita svg,${a} .tl-hero-lk svg,${a} .tl-hero-lkn svg{display:block;width:100%;height:100%}
${a} .tl-label{position:absolute;left:0;right:0;top:max(30px,calc(${xe} + 22px));text-align:center;font-size:11px;font-weight:600;letter-spacing:.34em;text-transform:uppercase;color:${E.tinta}}
/* panggung rumah 360x420 (koordinat sama dengan SVG rumah), menyusut di layar pendek */
/* rumah berpijak di garis rumput tepat di atas nama (jangkar BAWAH), menyusut dari kaki tengah di layar pendek */
${a} .tl-panggung{position:absolute;left:-6px;bottom:calc(max(166px,calc(${xe} + 152px)) + 60px);width:360px;height:420px;transform-origin:50% 100%;scale:calc(1.08 * (1 - var(--tu-pangkas,0) / 200))}
${a} .tl-rumah{position:absolute;inset:0;z-index:2}
/* foto = lapis sendiri DI BAWAH dinding rumah: jendela muka (persegi) + jendela sisi (jajar genjang, foto diluruskan) */
${a} .tl-jm{position:absolute;z-index:1;left:70px;top:162px;width:102px;height:86px;overflow:hidden;background:${E.kayuTua}}
${a} .tl-js{position:absolute;z-index:1;left:212px;top:156px;width:64px;height:88px;overflow:hidden;transform-origin:0 0;transform:skewY(-${e}deg);background:${E.kayuTua}}
${a} .tl-js-isi{position:absolute;left:-8px;top:-6px;right:-8px;bottom:-14px;transform-origin:0 0;transform:skewY(${e}deg)}
${a} .tl-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 18%;display:block}
${a} .tl-kosong{background:repeating-linear-gradient(135deg,#5A3A25 0 8px,#4A2A17 8px 16px)}
${a} .tl-js-tutup{position:absolute;z-index:3;left:212px;top:156px;width:64px;height:88px;transform-origin:0 0;transform:skewY(-${e}deg);background:repeating-linear-gradient(0deg,${E.kayuTua} 0 2px,${E.kayu} 2px 9px)}
/* kain lipa' dijemur di pagar kolong (ikut miring pagar) */
${a} .tl-lipa{position:absolute;z-index:3;transform-origin:50% 0}
${a} .tl-lipa1{left:198px;top:318px;width:46px;height:58px;background:${zr};transform:skewY(-8.5deg);box-shadow:inset 0 -5px 0 rgba(217,174,95,.7)}
${a} .tl-lipa2{left:296px;top:302px;width:42px;height:50px;background:${jg};transform:skewY(-8.5deg);box-shadow:inset 0 -5px 0 rgba(246,236,219,.6)}
@keyframes tl-kibar{50%{transform:skewY(-8.5deg) rotate(2.5deg)}}
${a} .tl-lipa1{animation:tl-kibar 5s ease-in-out infinite}
${a} .tl-lipa2{animation:tl-kibar 6s ease-in-out -1.5s infinite}
${a} .tl-depan{position:absolute;z-index:4;left:0;right:0;bottom:calc(max(166px,calc(${xe} + 152px)) + 92px);height:190px}
/* tanah: alas teks nama di bawah kolong */
${a} .tl-tanah{position:absolute;z-index:3;left:0;right:0;bottom:0;height:max(272px,calc(${xe} + 258px));background:linear-gradient(180deg,rgba(94,64,48,0),${E.tanah} 9%,${E.tanahTua})}
${a} .tl-teks{position:absolute;z-index:5;left:20px;right:20px;bottom:max(150px,calc(${xe} + 136px));text-align:center}
${a} .tl-nama{font-family:${d.cormorant};font-size:36px;font-style:italic;font-weight:600;line-height:1.08;white-space:nowrap;color:${E.gading}}
${a} .tl-dan{color:${E.emas};font-weight:400}
${a} .tl-tgl{margin-top:6px;font-size:14px;font-weight:500;letter-spacing:.3em;color:${E.emas}}
${a} .tl-kepada{position:absolute;z-index:5;left:30px;right:30px;bottom:max(80px,calc(${xe} + 72px));text-align:center}
${a} .tl-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:#D9C3A3}
${a} .tl-tamu{margin-top:3px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${E.gading}}
${a} .tl-buka{position:absolute;z-index:5;left:50%;bottom:max(28px,calc(${xe} + 20px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:3px;background:${E.emas};color:${E.tanahTua};font-family:${d.jost};font-size:12px;font-weight:700;letter-spacing:.26em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:inset 0 -3px 0 rgba(0,0,0,.18),0 10px 16px -10px rgba(0,0,0,.7)}
/* kain lipa' besar untuk bukaan (menunggu di luar kiri) */
${a} .tl-tirai{position:absolute;z-index:9;left:-${t.lebar+10}px;top:-20px;width:${t.lebar}px;height:760px;background:${zr};box-shadow:12px 0 24px rgba(0,0,0,.35),inset -10px 0 0 rgba(217,174,95,.75);pointer-events:none}
/* BUKAAN: kain disibakkan menutup layar (rumah terdorong), isi sampul disembunyikan saat tertutup, kain melintas keluar */
@keyframes tl-kain{${o}%{transform:translate3d(${t.lebar+10}px,0,0)}${s}%{transform:translate3d(${t.lebar+10}px,0,0)}to{transform:translate3d(${2*t.lebar+40}px,0,0)}}
@keyframes tl-dorong{to{transform:translate3d(46px,0,0)}}
@keyframes tl-sembunyi{to{visibility:hidden}}
@keyframes tl-kibar-kuat{30%{transform:skewY(-8.5deg) rotate(14deg)}to{transform:skewY(-8.5deg) rotate(4deg)}}
${a}.kh-membuka .tl-sampul{background:transparent}
${a}.kh-membuka .tl-tirai{animation:tl-kain ${p}}
${a}.kh-membuka .tl-adegan{animation:tl-dorong ${n},tl-sembunyi .01s linear ${l}s both}
${a}.kh-membuka .tl-lipa{animation:tl-kibar-kuat .9s ease-in-out both}
/* HALAMAN PERTAMA: beranda dari dalam (dinding papan), jendela besar berdaun terbuka, kain tersampir, nama di tikar */
${a} .tl-hero{background:#8B5A33;color:${E.gading};overflow:hidden}
${a} .tl-hero-dinding{position:absolute;inset:0;background:${Rg}}
${a} .tl-hero-dinding::after{content:'';position:absolute;left:0;right:0;bottom:0;height:calc(var(--tu-layar,720px) * .3);background:linear-gradient(180deg,rgba(46,26,14,.35),transparent 30%),repeating-linear-gradient(90deg,rgba(62,41,29,.4) 0 2px,transparent 2px 44px),linear-gradient(180deg,#6E4528,#8A5A33)}
${a} .tl-hero-tikar{position:absolute;left:18px;right:18px;bottom:calc(var(--tu-layar,720px) * .02);height:calc(var(--tu-layar,720px) * .31);transform:perspective(300px) rotateX(28deg);transform-origin:50% 100%;background:repeating-linear-gradient(90deg,rgba(62,41,29,.06) 0 2px,transparent 2px 10px),linear-gradient(180deg,#DDBF86,#D0AE70);box-shadow:inset 0 0 0 6px #8E2F34,inset 0 0 0 9px #D9AE5F,0 10px 12px -6px rgba(0,0,0,.45)}
${a} .tl-hero-tikar::before,${a} .tl-hero-tikar::after{content:'';position:absolute;top:0;bottom:0;width:8px;background:repeating-linear-gradient(0deg,#D9AE5F 0 2px,transparent 2px 6px)}
${a} .tl-hero-tikar::before{right:100%}
${a} .tl-hero-tikar::after{left:100%}
${a} .tl-hero-kuda{position:absolute;left:0;right:0;top:0;height:calc(var(--tu-layar,720px) * .17)}
${a} .tl-hero-pelita{position:absolute;right:4px;top:calc(var(--tu-layar,720px) * .15);width:28px;height:84px;transform-origin:50% 0;animation:tl-ayun-pelita 6s ease-in-out infinite}
@keyframes tl-ayun-pelita{50%{transform:rotate(3deg)}}
${a} .tl-hero-lk{position:absolute;left:-14px;bottom:calc(var(--tu-layar,720px) * .23);width:120px;height:130px}
${a} .tl-hero-lkn{position:absolute;right:-18px;bottom:calc(var(--tu-layar,720px) * .22);width:120px;height:150px}
${a} .tl-hero-jendela{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .2);width:min(240px,calc(var(--tu-layar,720px) * .34));transform:translateX(-50%);padding:10px;background:${E.kayuTua};box-shadow:0 0 0 4px ${E.kayu},0 18px 24px -12px rgba(0,0,0,.6)}
${a} .tl-hero-bidang{position:relative;aspect-ratio:4/5;overflow:hidden;background:#5A3A25}
${a} .tl-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
${a} .tl-hdaun{position:absolute;top:6px;bottom:6px;width:46px;background:repeating-linear-gradient(0deg,${E.kayuTua} 0 3px,${E.kayu} 3px 22px);box-shadow:inset 0 0 0 3px ${E.kayuTua}}
${a} .tl-hdaun-l{right:100%;transform-origin:100% 50%;transform:perspective(500px) rotateY(-52deg)}
${a} .tl-hdaun-r{left:100%;transform-origin:0 50%;transform:perspective(500px) rotateY(52deg)}
/* kain lipa' tersampir di ambang (menimpa tepi bawah foto, lapis depan) */
${a} .tl-hero-kain{position:absolute;left:-26px;bottom:-18px;width:118px;height:66px;background:${zr};transform:rotate(-6deg);box-shadow:0 8px 12px -6px rgba(0,0,0,.5),inset 0 -5px 0 rgba(217,174,95,.75)}
${a} .tl-hero-teks{position:absolute;left:62px;right:62px;bottom:calc(var(--tu-layar,720px) * .075);text-align:center}
${a} .tl-hero-nama{font-family:${d.cormorant};font-size:38px;font-style:italic;font-weight:600;line-height:1.1;white-space:nowrap;color:${E.tinta}}
${a} .tl-hero-nama .tl-dan{color:${E.marun}}
${a} .tl-hero-tgl{margin-top:8px;font-family:${d.jost};font-size:15px;font-weight:600;letter-spacing:.3em;color:${E.tinta}}
@keyframes tl-datang{from{transform:translate3d(-50%,40px,0)}to{transform:translateX(-50%)}}
@keyframes tl-datang-y{from{transform:translate3d(0,40px,0)}}
@keyframes tl-datang-kain{from{transform:translate3d(-60px,20px,0) rotate(-18deg)}to{transform:rotate(-6deg)}}
${a}.kh-membuka .tl-hero-jendela{animation:tl-datang ${u(t.lintas.tunda+.15)}}
${a}.kh-membuka .tl-hero-kuda{animation:tl-datang-y ${u(t.lintas.tunda+.05)}}
${a}.kh-membuka .tl-hero-lk,${a}.kh-membuka .tl-hero-lkn{animation:tl-datang-y ${u(t.lintas.tunda+.4)}}
${a}.kh-membuka .tl-hero-kain{animation:tl-datang-kain ${u(t.lintas.tunda+.35)}}
${a}.kh-membuka .tl-hero-teks{animation:tl-datang-y ${u(t.lintas.tunda+.3)}}
/* BADAN: dinding anyaman bambu terang menerus, tanda kecil = segitiga timpa laja polos */
${a} .kh-isi{background:${Sg};color:${E.tinta}}
${a} .kh-sek{position:relative;padding:84px 28px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${E.redup};font-weight:600}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:40px;height:26px;margin:0 auto 12px;background:url("data:image/svg+xml,${encodeURIComponent(_g)}") center/contain no-repeat}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:600;font-style:italic;line-height:1.08;color:${E.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${E.tinta}}
${a} .kh-p{font-size:17px;color:${E.tinta}}
/* pemisah berat: pita kain lipa' berumbai selebar layar */
${a} .tl-berat{position:relative;height:46px;margin:-28px -28px 26px;pointer-events:none}
${a} .tl-berat-kain{position:absolute;left:0;right:0;top:6px;height:28px;background:${On(E.marun,"rgba(217,174,95,.85)","rgba(63,107,74,.35)",22)};box-shadow:0 6px 8px -6px rgba(0,0,0,.4)}
${a} .tl-berat-kain::after{content:'';position:absolute;left:0;right:0;top:100%;height:9px;background:repeating-linear-gradient(90deg,${E.emas} 0 2px,transparent 2px 6px)}
${a} .tl-ringan .tl-berat{display:none}
/* mempelai: jendela kayu berdaun terbuka (bingkai) */
${a} .tl-jendela{position:relative;width:min(190px,56%);aspect-ratio:4/5;height:auto!important;margin:22px auto 0;padding:8px;background:${E.kayuTua};box-shadow:0 0 0 3px ${E.kayu},0 14px 20px -12px rgba(0,0,0,.55);overflow:visible!important}
${a} .tl-jendela>.kh-foto-isi,${a} .tl-jendela>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .tl-daun{position:absolute;top:4px;bottom:4px;width:36px;background:repeating-linear-gradient(0deg,${E.kayuTua} 0 3px,${E.kayu} 3px 18px);box-shadow:inset 0 0 0 2px ${E.kayuTua}}
${a} .tl-daun-l{right:100%;transform-origin:100% 50%;transform:perspective(400px) rotateY(-50deg)}
${a} .tl-daun-r{left:100%;transform-origin:0 50%;transform:perspective(400px) rotateY(50deg)}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:600;font-style:italic;color:${E.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${E.marun}}
${a} .kh-ortu,${a} .kh-ortu b{color:${E.tinta}}
${a} .kh-ig{font-size:14px;color:${E.redup}}
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:24px 20px 20px;border:0;border-radius:2px;background:${E.gading};color:${E.tinta};box-shadow:inset 0 0 0 3px ${E.kayu},inset 0 0 0 7px ${E.gading},inset 0 0 0 8px ${E.emas},0 12px 16px -12px rgba(0,0,0,.45)}
${a} .kh-acara-kartu *{color:${E.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:700}
${a} .kh-acara-tgl{font-size:11px;color:${E.marun}!important}
${a} .kh-btn{position:relative;z-index:1;border-radius:3px;border-color:${E.marun};color:${E.marun};font-weight:700}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${E.marun};border-color:${E.marun};color:${E.gading}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;border-radius:2px;background:${E.kayu};color:${E.gading};box-shadow:inset 0 0 0 3px ${E.kayuTua}}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${E.gading}}
${a} .kh-hitung span{font-size:10px;letter-spacing:.06em;color:#E8D4B5}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:0 -6px 0 ${E.kayu},0 6px 0 ${E.kayu}}
/* galeri: zigzag, tiap foto bersudut kain lipa' (ornamen) */
${a} .kh-galeri{gap:20px 14px;padding:14px 2px 4px}
${a} .kh-galeri>.tl-zig{position:relative;height:auto!important;border-radius:0!important;box-shadow:0 0 0 5px ${E.gading},0 12px 18px -10px rgba(0,0,0,.5);overflow:visible!important}
${a} .kh-galeri>.tl-zig>.kh-foto-isi,${a} .kh-galeri>.tl-zig>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .tl-sudut-kain{position:absolute;right:-12px;bottom:-12px;z-index:2;width:34px;height:34px;background:${On(E.marun,"rgba(217,174,95,.85)","rgba(63,107,74,.35)",14)};transform:rotate(45deg);box-shadow:0 4px 6px -3px rgba(0,0,0,.4)}
${a} .tu-fb.tu-fb-penutup{width:140px;height:170px;border-radius:0;border:7px solid ${E.kayuTua};box-shadow:0 0 0 3px ${E.kayu},0 14px 18px -12px rgba(0,0,0,.5)}
${a} .kh-rek{border:0;border-radius:2px;background:${E.gading};color:${E.tinta};box-shadow:inset 0 0 0 3px ${E.kayu}}
${a} .kh-rek *{color:${E.tinta}}
${a} .kh-f label{color:${E.redup}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1.5px solid ${E.kayu};border-radius:2px;background:${E.gading};color:${E.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:3px;border-color:${E.marun};color:${E.tinta}}
${a} .kh-uc{border-top:1px solid rgba(74,42,23,.2)}
${a} .kh-uc b{font-size:14px;color:${E.tinta}}
${a} .kh-uc span{font-size:14px;color:${E.redup}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${E.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${E.redup}}
@media (prefers-reduced-motion:reduce){${a} .tl-sampul *,${a} .tl-hero *{animation:none!important}}
`}const Zg={tema:fg,idAkar:"adatTimpaLaja",aw:"tl",durasiBuka:2500,kamus:fa(),adegan:"studio",bingkai:Pg,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Ug,sampul:Ng,hero:Gg,tirai:a=>Kg(a),sesudah:a=>{Hg(a)}},Hs="elegan-nama-tegak",Og="#eleganNamaTegak",_i=va,N={kertas:"#F2EEE7",kertas2:"#E8E2D8",tinta:"#1F1D1A",tinta2:"#5E5850",sage:"#6E7A63",sageMuda:"#A7B09B"},Ni={foto:223,kolom:137},Ln={panjang:300,tebal:112,huruf:56,min:30},Vg={kolom:{tunda:.08,lama:1.1},foto:{tunda:.3,lama:1.15}},Qg=["acara","galeri","rsvp"],Yg={id:Hs,nama:"Nama Tegak",keluarga:"elegan",deskripsi:"Foto kalian setinggi layar di kiri, nama berdiri tegak di kolom kanan. Diketuk, keduanya berpisah ke tepi.",palet:{kertas:N.kertas,kertas2:N.kertas2,tinta:N.tinta,aksen:N.sage,aksen2:N.tinta2,lain:{sageMuda:N.sageMuda}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"belah-tegak",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Layar terbelah"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Hs}.jpg`},Tl=["sampul"];function Xg(a,t){const e=a.data.bagian.sampul.isi,n=t.tanggal(),[r,o]=wa(e.sapaanTamu),s=a.namaTamu({class:"nt-tamu"})??(o?i("p",{class:"nt-tamu"},o):null),{sel:p}=pa(a,Tl,"galeri-3",!0),[l,u]=t.nama();return i("div",{class:"nt-sampul"},i("div",{class:"nt-jendela"},p[0]?La(a,p[0],"nt-foto"):i("div",{class:"nt-foto nt-polos"},i("span",{class:"nt-inisial"},`${t.nama()[0].charAt(0)} & ${t.nama()[1].charAt(0)}`))),i("div",{class:"nt-kolom"},i("i",{class:"nt-kertas","aria-hidden":"true"}),i("p",{class:"nt-label"},e.judul),i("i",{class:"nt-rambut","aria-hidden":"true"}),i("div",{class:"nt-namakot"},a.paskan(i("p",{class:"nt-nama"},l,i("br"),i("span",{class:"nt-dan"},"&"),` ${u}`),Ln.min)),i("div",{class:"nt-kepada"},i("p",{class:"nt-tgl"},n?`${n.tgl.padStart(2,"0")} . ${n.bln} . ${n.tahun.slice(2)}`:a.acaraUtama?.tanggal??""),i("p",{class:"nt-kecil"},r),s?a.paskan(s,14):null),a.tombolBuka(i("button",{type:"button",class:"nt-buka"},e.teksTombol))))}function Wg(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto nt-cetak ${e}`},a):i("div",{class:`kh-foto nt-bilah ${e}`},a)}function Jg(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Tl,"galeri-3",!0),s=o?za(a,o,"nt-hero-foto",!0):null;return i("section",{class:"kh-hero nt-hero"},i("div",{class:"nt-hero-jendela"},s??i("div",{class:"nt-hero-foto nt-polos"},i("span",{class:"nt-inisial"},`${t.nama()[0].charAt(0)} & ${t.nama()[1].charAt(0)}`))),i("div",{class:"nt-hero-teks"},i("p",{class:"nt-hero-label"},a.data.bagian.sampul.isi.judul),i("i",{class:"nt-hero-rambut","aria-hidden":"true"}),a.paskan(i("p",{class:"nt-hero-nama",...a.ketuk("nama")},e),24),i("p",{class:"nt-hero-dan"},"&"),a.paskan(i("p",{class:"nt-hero-nama",...a.ketuk("nama")},n),24),i("p",{class:"nt-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function qg(a){return Qg.includes(a)?i("div",{class:"nt-berat","aria-hidden":"true"},i("i")):null}function ac(a){return Ya(a,"nt-berat","nt-ringan","bilah")}function tc(){const a=Og,t=Vg,e=`${t.kolom.lama}s cubic-bezier(.7,0,.3,1) ${t.kolom.tunda}s both`,n=`${t.foto.lama}s cubic-bezier(.7,0,.3,1) ${t.foto.tunda}s both`;return Aa(a)+Fa(a)+`
${a} .nt-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${N.tinta}}
/* foto tegak menempel tepi kiri, atas, bawah */
${a} .nt-jendela{position:absolute;left:0;top:0;width:${Ni.foto}px;height:720px;overflow:hidden;background:${N.kertas2}}
${a} .nt-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:46% 40%;display:block;filter:saturate(.85)}
/* tanpa foto: bilah tinta berinisial (dari data), bukan bidang kosong */
${a} .nt-polos{display:flex;align-items:center;justify-content:center;background:${N.tinta}}
${a} .nt-inisial{font-family:${d.cormorant};font-size:72px;font-style:italic;line-height:1;color:${N.kertas};opacity:.9}
/* kolom kanan */
${a} .nt-kolom{position:absolute;left:${Ni.foto}px;top:0;width:${Ni.kolom}px;height:720px}
${a} .nt-kertas{position:absolute;inset:0;background:${N.kertas};box-shadow:-1px 0 0 rgba(31,29,26,.18)}
${a} .nt-label{position:absolute;left:15px;right:10px;top:max(34px,calc(${_i} + 24px));font-size:10px;font-weight:500;line-height:1.7;letter-spacing:.28em;text-transform:uppercase;color:${N.tinta2}}
${a} .nt-rambut{position:absolute;left:15px;right:12px;top:max(82px,calc(${_i} + 72px));height:1px;background:${N.tinta};opacity:.35}
/* nama diputar 90°: kotak 300x112 digeser selebar dirinya lalu diputar di sudut kiri-atasnya, jadi menggantung
   300 px ke BAWAH dari garis rambut; teks mulai di dasar kotak dan dibaca dari bawah ke atas */
${a} .nt-namakot{position:absolute;left:14px;top:max(100px,calc(${_i} + 90px));width:${Ln.panjang}px;height:${Ln.tebal}px;transform-origin:0 0;transform:rotate(-90deg) translateX(-100%)}
${a} .nt-nama{font-family:${d.cormorant};font-size:${Ln.huruf}px;font-weight:500;line-height:.98;color:${N.tinta}}
${a} .nt-dan{font-style:italic;color:${N.sage}}
${a} .nt-kepada{position:absolute;left:15px;right:10px;bottom:max(96px,calc(${_i} + 88px));overflow-wrap:anywhere}
${a} .nt-tgl{font-size:14px;font-weight:500;letter-spacing:.18em;color:${N.tinta}}
${a} .nt-tgl::after{content:'';display:block;width:28px;height:1.5px;margin:10px 0 12px;background:${N.sage}}
${a} .nt-kecil{font-size:10px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:${N.tinta2}}
${a} .nt-tamu{margin-top:4px;font-family:${d.cormorant};font-size:17px;font-weight:600;line-height:1.2;color:${N.tinta}}
${a} .nt-buka{position:absolute;left:14px;right:10px;bottom:max(28px,calc(${_i} + 20px));min-height:52px;padding:6px 8px;border:1px solid ${N.tinta};border-radius:0;background:${N.kertas};color:${N.tinta};font-family:${d.jost};font-size:11px;font-weight:600;line-height:1.35;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
/* BUKAAN "belah": kolom ke kanan, foto ke kiri; halaman pertama sudah diam di baliknya */
@keyframes nt-kanan{to{transform:translate3d(${Ni.kolom+30}px,0,0)}}
@keyframes nt-kiri{to{transform:translate3d(-${Ni.foto+30}px,0,0)}}
${a}.kh-membuka .nt-kolom{animation:nt-kanan ${e}}
${a}.kh-membuka .nt-jendela{animation:nt-kiri ${n}}
${a}.kh-membuka .nt-buka{pointer-events:none}
@keyframes nt-hero-masuk{from{transform:translate3d(-24px,0,0)}}
${a}.kh-membuka .nt-hero-teks{animation:nt-hero-masuk 1s cubic-bezier(.22,.61,.36,1) .7s both}
/* HALAMAN PERTAMA: dicermin. Foto lain di kanan, nama mendatar di kiri */
${a} .nt-hero{background:${N.kertas};color:${N.tinta};overflow:hidden}
${a} .nt-hero-jendela{position:absolute;right:0;top:0;bottom:0;width:56%;overflow:hidden;background:${N.kertas2}}
${a} .nt-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block;filter:saturate(.85)}
${a} .nt-hero-teks{position:absolute;left:18px;width:calc(44% - 30px);bottom:calc(var(--tu-layar,720px) * .1)}
${a} .nt-hero-label{font-size:10px;font-weight:500;line-height:1.7;letter-spacing:.26em;text-transform:uppercase;color:${N.tinta2}}
${a} .nt-hero-rambut{display:block;height:1px;margin:14px 0 18px;background:${N.tinta};opacity:.35}
${a} .nt-hero-nama{font-family:${d.cormorant};font-size:40px;font-weight:500;line-height:1.02;color:${N.tinta}}
${a} .nt-hero-dan{font-family:${d.cormorant};font-size:30px;font-style:italic;line-height:1.1;color:${N.sage}}
${a} .nt-hero-tgl{margin-top:16px;font-size:14px;font-weight:500;line-height:1.5;letter-spacing:.06em;color:${N.tinta}}
/* BADAN: teks langsung tampil (reveal mesin dinetralkan) */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${N.kertas};color:${N.tinta}}
/* min-height: label tegak satu kolom (sampai ±180 px) tidak terpotong di bagian pendek (Turut Mengundang) */
${a} .kh-sek{position:relative;min-height:290px;padding:84px 58px 64px 26px}
${a} .kh-sek-isi{max-width:400px}
/* label bagian ditulis TEGAK di pinggir kanan, garis rambut di sampingnya memanjang saat digulir (satu gerak benda) */
${a} .kh-kepala{position:relative;padding-right:22px}
${a} .kh-kepala .kh-kecil{position:absolute;right:-46px;top:2px;white-space:nowrap;writing-mode:vertical-rl;font-size:11px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:${N.tinta2}}
${a} .kh-kepala .kh-kecil::after{content:'';position:absolute;left:-12px;top:0;width:1px;height:100%;background:${N.sage};transform-origin:50% 0}
@keyframes nt-garis{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@supports (animation-timeline:view()){${a} .kh-kepala .kh-kecil::after{animation:nt-garis linear both;animation-timeline:view();animation-range:entry 10% cover 40%}}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;line-height:1.08;color:${N.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${N.tinta}}
${a} .kh-p{font-size:17px;color:${N.tinta}}
/* pemisah berat: bilah sage tegak (gema kolom sampul) */
${a} .nt-berat{position:relative;height:72px;margin:-34px 0 24px;pointer-events:none}
${a} .nt-berat i{position:absolute;left:0;top:0;width:58px;height:72px;background:${N.sage};opacity:.85}
${a} .nt-berat i::after{content:'';position:absolute;left:72px;top:36px;width:120px;height:1px;background:${N.tinta};opacity:.3}
${a} .nt-ringan .nt-berat{display:none}
${Lt(a,Ll)}
/* mempelai: bilah foto tegak tanpa bingkai */
${a} .nt-bilah{position:relative;width:min(200px,60%);aspect-ratio:3/5;height:auto!important;margin-top:22px;border-radius:0!important;overflow:hidden}
${a} .nt-bilah>.kh-foto-isi,${a} .nt-bilah>img{position:relative;width:100%;height:100%}
${a} .kh-orang:nth-of-type(2n) .nt-bilah{margin-left:auto}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;color:${N.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${N.sage}}
${a} .kh-ortu,${a} .kh-ortu b{color:${N.tinta}}
${a} .kh-ig{font-size:14px;color:${N.tinta2}}
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:22px 18px 18px;border:0;border-left:2px solid ${N.sage};border-radius:0;background:${N.kertas2};color:${N.tinta}}
${a} .kh-acara-kartu *{color:${N.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${N.sage}!important}
${a} .kh-btn{border-radius:0;border-color:${N.tinta};color:${N.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${N.tinta};border-color:${N.tinta};color:${N.kertas}}
${a} .kh-hitung>div{border:0;border-top:1px solid rgba(31,29,26,.3);padding:16px 0 14px;background:transparent;color:${N.tinta};border-radius:0}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${N.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${N.tinta2}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 84px);max-width:none;margin-left:-26px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:10px;padding:14px 0 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;box-shadow:none;overflow:hidden}
${a} .nt-cetak{outline:1px solid rgba(31,29,26,.25);outline-offset:4px}
${a} .tu-fb.tu-fb-penutup{width:120px;height:180px;border-radius:0;border:0}
${a} .kh-rek{border:0;border-left:2px solid ${N.sage};border-radius:0;background:${N.kertas2};color:${N.tinta}}
${a} .kh-rek *{color:${N.tinta}}
${a} .kh-f label{color:${N.tinta2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${N.tinta};border-radius:0;background:transparent;color:${N.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${N.tinta};color:${N.tinta}}
${a} .kh-uc{border-top:1px solid rgba(31,29,26,.18)}
${a} .kh-uc b{font-size:14px;color:${N.tinta}}
${a} .kh-uc span{font-size:14px;color:${N.tinta2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-size:44px;color:${N.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${N.tinta2}}
@media (prefers-reduced-motion:reduce){${a} .nt-sampul *,${a} .nt-hero *,${a} .kh-kepala .kh-kecil::after{animation:none!important}}
`}const Bo=(a,t,e,n,r,o,s={})=>({isi:`linear-gradient(${a},${a})`,x:t,y:e,w:n,h:r,k:o,masuk:"kiri",gaya:"background-size:100% 100%",...s}),ec=(a,t,e,n,r={})=>Bo(N.sage,a,t,e,n,1,{gaya:"background-size:100% 100%;opacity:.85",...r}),ic=(a,t,e,n,r={})=>Bo(N.kertas2,a,t,e,n,2,r),nc=(a,t,e,n={})=>Bo(N.tinta,a,t,e,1,3,{gaya:"background-size:100% 100%;opacity:.4",...n}),rc=(a,t,e={})=>({isi:`radial-gradient(circle,${N.sage} 60%,transparent 64%)`,x:a,y:t,w:9,h:9,k:4,masuk:"tumbuh",gaya:"background-size:100% 100%",...e}),oc=(a,t)=>{const e=(n,r)=>a?{x:n}:{x:0,kanan:n+40-r*0};return[ec(0,14,58,44,e(26,58)),ic(0,34,132,22,{...e(62,132),masuk:a?"kanan":"kiri"}),nc(0,64,150,e(40,150)),rc(0,22,e(178-t*6,9))]},Ll={tembus:!0,kepala:".kh-kepala",dunia:[{isi:`linear-gradient(${N.kertas2},${N.kertas2})`,x:0,y:90,w:110,h:320,jarak:-160,gaya:"background-size:100% 100%;opacity:.55"},{isi:`linear-gradient(${N.sage},${N.sage})`,x:0,kanan:8,y:0,w:4,h:720,jarak:0,gaya:"background-size:100% 100%;opacity:.25"}],bagian:Object.fromEntries(["ayat","mempelai","acara","hitungMundur","cerita","galeri","rsvp","amplop","penutup"].map((a,t)=>[a,oc(t%2===0,t)]))};function sc(a){const t=a.querySelector(".tu-isi");if(!t)return;const e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest("style,script,svg")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(let n=e.nextNode();n;n=e.nextNode())n.nodeValue&&/\/\p{L}/u.test(n.nodeValue)&&(n.nodeValue=n.nodeValue.replace(/\/(?=\p{L})/gu,"/⁠"))}const pc={tema:Yg,idAkar:"eleganNamaTegak",aw:"nt",durasiBuka:2e3,kamus:fa(),adegan:"studio",bingkai:Wg,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:tc,sampul:Xg,hero:Jg,tirai:a=>qg(a),sesudah:(a,t)=>{ac(a),sc(a),Ot(a,Ll,t)}};function Cl(a,t){if(!t||t.info.jenis!=="contoh"||a.editor)return[];const e=he(a),n=["wanita","pria"].map(r=>e.find(o=>o.peran===r&&o.info.jenis==="contoh"));return n.every(Boolean)?n:[]}const Is="elegan-surat-kapas",lc="#eleganSuratKapas",Mt=va,I={kertas:"#FBF8F1",kertas2:"#F1EBDF",tinta:"#1E2B48",tinta2:"#56607A",cap:"#A0342C",meja:"#B4A994",meja2:"#A3967F"},dc={kanan:28,lebar:132,tinggi:162,miring:3.5},uc={cap:{tunda:.05,lama:.5},naik:{tunda:.6,lama:1.2,jarak:820}},kc=["acara","galeri","rsvp"],hc={id:Is,nama:"Surat Kapas",keluarga:"elegan",deskripsi:"Sepucuk surat kertas kapas, foto kalian jadi prangko bercap pos tanggal acara. Diketuk, capnya ditekan dan suratnya terkirim.",palet:{kertas:I.kertas,kertas2:I.kertas2,tinta:I.tinta,aksen:I.cap,aksen2:I.tinta2,lain:{meja:I.meja}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"cap-surat",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Surat kertas kapas"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Is}.jpg`},Dl=["sampul"],To='<svg viewBox="0 0 110 34"><path d="M0 6 q9-6 18 0t18 0 18 0 18 0 18 0 18 0M0 17 q9-6 18 0t18 0 18 0 18 0 18 0 18 0M0 28 q9-6 18 0t18 0 18 0 18 0 18 0 18 0" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';function _l(a,t){const e=a.tanggal();return i("div",{class:t,"aria-hidden":"true"},i("span",{},e?e.bulan.slice(0,3).toUpperCase():""),i("strong",{},e?e.tgl:""),i("span",{},e?e.tahun:""))}function gc(a,t){const e=a.data.bagian.sampul.isi,n=t.tanggal(),[r,o]=wa(e.sapaanTamu),s=a.namaTamu({class:"sk-tamu"})??(o?i("p",{class:"sk-tamu"},o):null),{sel:p}=pa(a,Dl,"galeri-3",!0),[l,u]=t.nama();return i("div",{class:"sk-sampul"},i("div",{class:"sk-geser"},i("i",{class:"sk-meja","aria-hidden":"true"}),i("i",{class:"sk-kertas","aria-hidden":"true"}),i("div",{class:"sk-kepada"},i("p",{class:"sk-label"},e.judul),i("p",{class:"sk-kecil"},r),s?a.paskan(s,14):null),i("div",{class:"sk-prangko"},i("div",{class:"sk-jendela"},p[0]?La(a,p[0],"sk-foto"):i("div",{class:"sk-foto sk-polos"},i("span",{class:"sk-inisial"},`${t.nama()[0].charAt(0)} & ${t.nama()[1].charAt(0)}`)))),_l(t,"sk-cap"),t.svg(To,{class:"sk-gelombang","aria-hidden":"true"}),i("div",{class:"sk-badan"},a.paskan(i("p",{class:"sk-nama"},l,i("span",{class:"sk-dan"}," & "),u),28),i("p",{class:"sk-tgl"},i("span",{},n?`${n.hari}, ${n.tgl} ${n.bulan} ${n.tahun}`:a.acaraUtama?.tanggal??""))),a.tombolBuka(i("button",{type:"button",class:"sk-buka"},e.teksTombol))))}function cc(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto sk-cetak ${e}`},a):i("div",{class:`kh-foto sk-prangko-kecil ${e}`},a)}function mc(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Dl,"galeri-3",!0),s=Cl(a,o),p=!s.length&&o?za(a,o,"sk-hero-foto",!0):null,l=(u,h)=>i("div",{class:`sk-hero-prangko ${h}`},i("div",{class:"sk-hero-jendela"},u??i("div",{class:"sk-hero-foto sk-polos"},i("span",{class:"sk-inisial"},`${t.nama()[0].charAt(0)} & ${t.nama()[1].charAt(0)}`))));return i("section",{class:"kh-hero sk-hero"},i("i",{class:"sk-hero-kertas","aria-hidden":"true"}),...s.length?s.map((u,h)=>l(La(a,u,"sk-hero-foto"),`sk-hp${h+1}`)):[l(p,"")],_l(t,"sk-hero-cap"),i("div",{class:"sk-hero-teks"},a.paskan(i("p",{class:"sk-hero-nama",...a.ketuk("nama")},e,i("span",{class:"sk-dan"}," & "),n),24),i("p",{class:"sk-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function bc(a,t){return kc.includes(a)?i("div",{class:"sk-berat","aria-hidden":"true"},i("i",{class:"sk-berat-cap"}),t.svg(To,{class:"sk-berat-gel"})):null}function $c(a){return Ya(a,"sk-berat","sk-ringan","cap")}const Cn=`radial-gradient(circle,transparent 3.4px,${I.kertas} 3.9px) -5px -5px/10px 10px`,Er=`radial-gradient(130% 90% at 30% 20%,${I.kertas},#F4EFE4 70%,#ECE4D5)`;function xc(){const a=lc,t=uc,e=dc;return Aa(a)+Fa(a)+`
${a} .sk-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${I.tinta}}
${a} .sk-geser{position:absolute;inset:0}
${a} .sk-meja{position:absolute;inset:0;background:linear-gradient(160deg,${I.meja},${I.meja2})}
${a} .sk-kertas{position:absolute;left:14px;right:14px;top:max(16px,calc(${Mt} + 10px));bottom:max(16px,calc(${Mt} + 10px));background:${Er};box-shadow:0 18px 30px -18px rgba(40,30,20,.55),0 2px 4px rgba(40,30,20,.12)}
/* garis surat samar di bidang tengah */
${a} .sk-kertas::before{content:'';position:absolute;left:24px;right:24px;top:max(300px,calc(${Mt} + 250px));bottom:max(110px,calc(${Mt} + 90px));background:repeating-linear-gradient(180deg,transparent 0 33px,rgba(30,43,72,.1) 33px 34px)}
/* sapaan surat: label + Kepada Yth. + nama tamu di kiri atas, sejajar prangko */
${a} .sk-kepada{position:absolute;left:38px;width:152px;top:max(50px,calc(${Mt} + 40px));overflow-wrap:anywhere}
${a} .sk-label{font-size:10px;font-weight:500;line-height:1.7;letter-spacing:.3em;text-transform:uppercase;color:${I.tinta2}}
${a} .sk-kecil{margin-top:20px;font-size:10px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${I.tinta2}}
${a} .sk-tamu{margin-top:4px;font-family:${d.cormorant};font-size:18px;font-weight:600;line-height:1.25;color:${I.tinta}}
/* prangko: kertas bergerigi + foto di dalam */
${a} .sk-prangko{position:absolute;right:${e.kanan}px;top:max(46px,calc(${Mt} + 36px));width:${e.lebar}px;height:${e.tinggi}px;transform:rotate(${e.miring}deg);background:${Cn};filter:drop-shadow(0 6px 6px rgba(40,30,20,.32))}
${a} .sk-jendela{position:absolute;inset:10px;overflow:hidden;background:${I.kertas2}}
${a} .sk-jendela::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 4px ${I.kertas},inset 0 0 0 5px rgba(30,43,72,.35);pointer-events:none}
${a} .sk-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:45% 30%;display:block;filter:sepia(.15) saturate(.85)}
/* tanpa foto: prangko berinisial (dari data) */
${a} .sk-polos{display:flex;align-items:center;justify-content:center;background:${I.kertas2}}
${a} .sk-inisial{font-family:${d.cormorant};font-size:40px;font-style:italic;line-height:1;color:${I.tinta}}
/* cap pos bulat (data tanggal) + garis gelombang, menimpa sudut prangko */
${a} .sk-cap{position:absolute;left:156px;top:max(154px,calc(${Mt} + 144px));width:96px;height:96px;border-radius:50%;border:2px solid rgba(160,52,44,.8);transform:rotate(-14deg);display:flex;align-items:center;justify-content:center;flex-direction:column;color:${I.cap}}
${a} .sk-cap::before{content:'';position:absolute;inset:7px;border-radius:50%;border:1px solid rgba(160,52,44,.6)}
${a} .sk-cap span{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase}
${a} .sk-cap strong{font-family:${d.cormorant};font-size:28px;font-weight:600;line-height:1}
${a} .sk-gelombang{position:absolute;left:236px;top:max(204px,calc(${Mt} + 194px));width:110px;height:34px;transform:rotate(-14deg);color:rgba(160,52,44,.75)}
/* nama (tanda tangan surat) + tanggal bergaris tinta */
${a} .sk-badan{position:absolute;left:38px;right:36px;top:max(300px,calc(${Mt} + 258px));bottom:max(130px,calc(${Mt} + 112px));display:flex;flex-direction:column;justify-content:center;gap:18px}
${a} .sk-nama{font-family:${d.cormorant};font-size:44px;font-style:italic;font-weight:500;line-height:1.08;color:${I.tinta}}
${a} .sk-dan{color:${I.cap}}
${a} .sk-tgl{font-family:${d.cormorant};font-size:19px;color:${I.tinta}}
${a} .sk-tgl span{border-bottom:1.5px solid ${I.cap};padding-bottom:2px}
${a} .sk-buka{position:absolute;left:38px;bottom:max(52px,calc(${Mt} + 40px));min-height:46px;padding:0 28px;border:0;border-radius:0;background:${I.tinta};color:${I.kertas};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 16px -10px rgba(30,43,72,.7)}
/* BUKAAN: cap terangkat lalu menekan sekali, lalu lembar + meja naik keluar sambil miring */
@keyframes sk-cap{0%{transform:rotate(-14deg)}35%{transform:translate3d(6px,-22px,0) rotate(-20deg) scale(1.18)}70%{transform:rotate(-14deg) scale(.96)}100%{transform:rotate(-14deg)}}
@keyframes sk-naik{to{transform:translate3d(0,-${t.naik.jarak}px,0) rotate(-4deg)}}
${a}.kh-membuka .sk-cap{animation:sk-cap ${t.cap.lama}s cubic-bezier(.5,0,.3,1) ${t.cap.tunda}s both}
${a}.kh-membuka .sk-geser{animation:sk-naik ${t.naik.lama}s cubic-bezier(.65,0,.35,1) ${t.naik.tunda}s both}
${a}.kh-membuka .sk-buka{pointer-events:none}
@keyframes sk-hero-masuk{from{transform:translate3d(0,-24px,0)}}
${a}.kh-membuka .sk-hero-prangko{animation:sk-hero-masuk 1s cubic-bezier(.22,.61,.36,1) .9s both}
/* HALAMAN PERTAMA: lembar kedua surat, foto lain = prangko besar */
${a} .sk-hero{background:${I.meja};color:${I.tinta};overflow:hidden;overflow:clip}
${a} .sk-hero-kertas{position:absolute;left:14px;right:14px;top:14px;bottom:14px;background:${Er};box-shadow:0 2px 4px rgba(40,30,20,.12)}
${a} .sk-hero-prangko{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .09);width:min(232px,calc(var(--tu-layar,720px) * .36));aspect-ratio:4/5;transform:translateX(-50%) rotate(-2deg);background:${Cn};filter:drop-shadow(0 8px 8px rgba(40,30,20,.3))}
/* data contoh berfoto tunggal: dua prangko potret (wanita kiri naik, pria kanan turun) */
${a} .sk-hp1,${a} .sk-hp2{width:min(166px,calc(var(--tu-layar,720px) * .25))}
${a} .sk-hp1{left:31%;transform:translateX(-50%) rotate(-4deg)}
${a} .sk-hp2{left:69%;top:calc(var(--tu-layar,720px) * .15);transform:translateX(-50%) rotate(3deg)}
${a} .sk-hero-jendela{position:absolute;inset:12px;overflow:hidden;background:${I.kertas2}}
${a} .sk-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block;filter:sepia(.12) saturate(.88)}
${a} .sk-hero-cap{position:absolute;right:34px;top:calc(var(--tu-layar,720px) * .44);width:82px;height:82px;border-radius:50%;border:2px solid rgba(160,52,44,.8);transform:rotate(12deg);display:flex;align-items:center;justify-content:center;flex-direction:column;color:${I.cap}}
${a} .sk-hero-cap span{font-size:10px;font-weight:600;letter-spacing:.18em;text-transform:uppercase}
${a} .sk-hero-cap strong{font-family:${d.cormorant};font-size:24px;font-weight:600;line-height:1}
${a} .sk-hero-teks{position:absolute;left:34px;right:34px;bottom:calc(var(--tu-layar,720px) * .17)}
/* divisi 149 (pemilik 22 Nov: "space kosong di foto kedua ini sangat kosong banget"): prangko lebih besar, cap pos turun
   ke tengah dengan gelombang capnya (benda yang sudah ada), nama naik; paralaks gulir halaman 1 per benda (laju beda) */
${a} .sk-hero-cap::after{content:'';position:absolute;right:86px;top:22px;width:150px;height:46px;background:${Lo} center/100% 100% no-repeat;transform:rotate(-12deg)}
@keyframes sk-px-p{to{transform:translateX(-50%) translateY(-110px) rotate(-2deg)}}
@keyframes sk-px-1{to{transform:translateX(-50%) translateY(-150px) rotate(-4deg)}}
@keyframes sk-px-2{to{transform:translateX(-50%) translateY(-60px) rotate(3deg)}}
@keyframes sk-px-c{to{transform:translateY(-230px) rotate(12deg)}}
@keyframes sk-px-t{to{transform:translateY(40px)}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${a} .sk-hero-prangko{animation:sk-px-p linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
${a} .sk-hp1{animation-name:sk-px-1}${a} .sk-hp2{animation-name:sk-px-2}
${a} .sk-hero-cap{animation:sk-px-c linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
${a} .sk-hero-teks{animation:sk-px-t linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
}}
${a} .sk-hero-nama{font-family:${d.cormorant};font-size:42px;font-style:italic;font-weight:500;line-height:1.08;color:${I.tinta}}
${a} .sk-hero-tgl{margin-top:12px;font-family:${d.cormorant};font-size:20px;color:${I.tinta}}
/* BADAN: teks langsung tampil (reveal mesin dinetralkan) */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${Er};color:${I.tinta}}
${a} .kh-sek{position:relative;padding:84px 30px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{color:${I.tinta2};font-weight:500}
${a} .kh-judul{position:relative;display:inline-block;font-family:${d.cormorant};font-size:40px;font-weight:500;font-style:italic;line-height:1.08;padding-bottom:9px;color:${I.tinta}}
/* satu gerak benda: garis tinta merah di bawah judul menggambar diri terikat gulir */
${a} .kh-judul::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1.5px;background:${I.cap};transform-origin:0 50%}
@keyframes sk-garis{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@supports (animation-timeline:view()){${a} .kh-judul::after{animation:sk-garis linear both;animation-timeline:view();animation-range:entry 20% cover 35%}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${I.tinta}}
${a} .kh-p{font-size:17px;color:${I.tinta}}
/* pemisah berat: cap pos kecil bergelombang */
${a} .sk-berat{position:relative;height:66px;margin:-30px 0 22px;pointer-events:none;color:rgba(160,52,44,.7)}
${a} .sk-berat-cap{position:absolute;left:0;top:4px;width:58px;height:58px;border-radius:50%;border:1.5px solid currentColor;box-shadow:inset 0 0 0 5px ${I.kertas},inset 0 0 0 6px rgba(160,52,44,.5)}
${a} .sk-berat-gel{position:absolute;left:50px;top:16px;width:110px;height:34px}
${a} .sk-ringan .sk-berat{display:none}
${a} .kh-isi{--pg-kertas:#F4EFE4}
${Lt(a,Pl)}
/* mempelai: prangko bergerigi kecil */
${a} .sk-prangko-kecil{position:relative;width:min(200px,60%);aspect-ratio:4/5;height:auto!important;padding:10px;margin-top:22px;border-radius:0!important;background:${Cn};filter:drop-shadow(0 6px 6px rgba(40,30,20,.28));overflow:visible!important}
${a} .sk-prangko-kecil>.kh-foto-isi,${a} .sk-prangko-kecil>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-orang:nth-of-type(2n) .sk-prangko-kecil{margin-left:auto;transform:rotate(2deg)}
${a} .kh-orang:nth-of-type(2n+1) .sk-prangko-kecil{transform:rotate(-2deg)}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic;color:${I.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${I.cap}}
${a} .kh-ortu,${a} .kh-ortu b{color:${I.tinta}}
${a} .kh-ig{font-size:14px;color:${I.tinta2}}
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:22px 18px 18px;border:1px solid rgba(30,43,72,.25);border-radius:0;background:${I.kertas};color:${I.tinta}}
${a} .kh-acara-kartu *{color:${I.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${I.cap}!important}
${a} .kh-btn{border-radius:0;border-color:${I.tinta};color:${I.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${I.tinta};border-color:${I.tinta};color:${I.kertas}}
${a} .kh-hitung>div{border:1px solid rgba(30,43,72,.22);padding:16px 0 14px;background:${I.kertas};color:${I.tinta};border-radius:0}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${I.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${I.tinta2}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 60px);max-width:none;margin-left:-30px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:18px 14px;padding:14px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
/* galeri: titik fokus atas supaya wajah tidak terpotong */
${a} .kh-galeri .kh-foto-isi::after{background-position:50% 22%!important}
${a} .kh-galeri img{object-position:50% 25%}
${a} .sk-cetak{border:7px solid ${I.kertas};box-shadow:0 10px 16px -12px rgba(40,30,20,.55)}
${a} .tu-fb.tu-fb-penutup{width:132px;height:162px;border-radius:0;border:9px solid ${I.kertas};box-shadow:0 12px 18px -12px rgba(40,30,20,.5)}
${a} .kh-rek{border:1px solid rgba(30,43,72,.22);border-radius:0;background:${I.kertas};color:${I.tinta}}
${a} .kh-rek *{color:${I.tinta}}
${a} .kh-f label{color:${I.tinta2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${I.tinta};border-radius:0;background:transparent;color:${I.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${I.tinta};color:${I.tinta}}
${a} .kh-uc{border-top:1px solid rgba(30,43,72,.18)}
${a} .kh-uc b{font-size:14px;color:${I.tinta}}
${a} .kh-uc span{font-size:14px;color:${I.tinta2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${I.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${I.tinta2}}
@media (prefers-reduced-motion:reduce){${a} .sk-sampul *,${a} .sk-hero *,${a} .kh-judul::after{animation:none!important}}
`}const Nl=a=>bt(`<svg viewBox="0 0 80 80" fill="none" stroke="${I.cap}" stroke-opacity=".75"><circle cx="40" cy="40" r="37" stroke-width="2"/><circle cx="40" cy="40" r="30" stroke-width="1"/><path d="M22 40h36M28 31h24M28 49h24" stroke-width="1.2" stroke-opacity=".5"/></svg>`.replace("viewBox",`data-r="${a}" viewBox`)),Lo=bt(To.replace("currentColor","rgba(160,52,44,.6)")),Ss=(a,t,e,n,r,o={})=>({isi:"none",x:a,y:t,w:e,h:Math.round(e*1.22),k:1,masuk:"kiri",r:n,gaya:`background:linear-gradient(${r},${r}) 9px 9px/calc(100% - 18px) calc(100% - 18px) no-repeat,${Cn};filter:drop-shadow(0 6px 6px rgba(40,30,20,.26))`,...o}),fc=(a,t,e,n={})=>({isi:Nl(0),x:a,y:t,w:e,h:e,k:4,masuk:"jatuh",r:12,...n}),yc=(a,t,e,n={})=>({isi:Lo,x:a,y:t,w:e,h:Math.round(e*34/110),k:3,masuk:"tulis",...n}),Rs=["#D9C7B0","#C9D2C4","#E3C9C3","#CBD3DE"],wc=(a,t)=>{const e=r=>a?{x:r}:{x:0,kanan:r},n=r=>a?{x:0,kanan:r}:{x:r};return[Ss(0,10,46,a?-6:5,Rs[t%4],e(22)),yc(0,24,84,e(56)),fc(0,2,48,{...e(48),tunda:10,k:3}),Ss(0,18,30,a?8:-7,Rs[(t+1)%4],{...n(28),k:2,masuk:a?"kanan":"kiri"})]},Pl={tembus:!0,kepala:".kh-kepala",dunia:[{isi:Nl(0),x:0,kanan:8,y:70,w:140,h:140,jarak:-120,gaya:"opacity:.12"},{isi:Lo,x:10,y:300,w:160,h:52,jarak:-60,gaya:"opacity:.12"}],bagian:Object.fromEntries(["ayat","mempelai","acara","hitungMundur","cerita","galeri","rsvp","amplop","penutup"].map((a,t)=>[a,wc(t%2===1,t)]))},vc={tema:hc,idAkar:"eleganSuratKapas",aw:"sk",durasiBuka:2300,kamus:fa(),adegan:"studio",bingkai:cc,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:xc,sampul:gc,hero:mc,tirai:(a,t,e)=>bc(a,e),sesudah:(a,t)=>{$c(a),Ot(a,Pl,t)}},Us="elegan-lembar-kalender",Gl="#eleganKalender",Zs=va,K={kertas:"#FCFBF8",kertas2:"#F1EEE8",tinta:"#2C2B29",tinta2:"#77736B",merah:"#B4382E",dinding:"#B1A693",dinding2:"#9C907C"},Ke={baris:6,kolom:7,sel:30},Ac={balik:{tunda:.1,lama:1.6,sudut:100},habis:1.72},jc=["acara","galeri","rsvp"],Mc={id:Us,nama:"Lembar Kalender",keluarga:"elegan",deskripsi:"Kalender dinding bulan pernikahan kalian, tanggalnya dilingkari tinta merah. Diketuk, lembarnya dibalik ke hari itu.",palet:{kertas:K.kertas,kertas2:K.kertas2,tinta:K.tinta,aksen:K.merah,aksen2:K.tinta2,lain:{dinding:K.dinding}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"balik-kalender",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kalender dinding"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Us}.jpg`},Kl=["sampul"],zc=["SEN","SEL","RAB","KAM","JUM","SAB","MIN"],Fc=["MON","TUE","WED","THU","FRI","SAT","SUN"],Ec='<svg viewBox="0 0 58 44"><path d="M35 4c-17-2-31 6-30 18s18 19 33 17 20-11 17-20S33 2 19 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';function Hl(a){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(a??""),e={sel:Array.from({length:Ke.baris*Ke.kolom},()=>null),hari:null};if(!t)return e;const[n,r,o]=[Number(t[1]),Number(t[2]),Number(t[3])];if(r<1||r>12)return e;const s=new Date(Date.UTC(n,r,0)).getUTCDate();if(o<1||o>s)return e;const p=(new Date(Date.UTC(n,r-1,1)).getUTCDay()+6)%7;return{sel:Array.from({length:Ke.baris*Ke.kolom},(u,h)=>{const g=h-p+1;return g>=1&&g<=s?g:null}),hari:o}}function Bc(a,t){const{sel:e,hari:n}=Hl(a.acaraUtama?.tanggal),r=(a.bahasa==="en"?Fc:zc).map(s=>i("span",{class:"lk-hari"},s)),o=e.map(s=>s===null?i("b",{class:"lk-sel lk-kosong"}):s===n?i("b",{class:"lk-sel lk-acara"},String(s),t.svg(Ec,{class:"lk-lingkar","aria-hidden":"true"})):i("b",{class:"lk-sel"},String(s)));return i("div",{class:"lk-kisi","aria-hidden":"true"},...r,...o)}function Tc(a,t){const e=a.data.bagian.sampul.isi,n=t.tanggal(),[r,o]=wa(e.sapaanTamu),s=a.namaTamu({class:"lk-tamu"})??(o?i("p",{class:"lk-tamu"},o):null),{sel:p}=pa(a,Kl,"galeri-3",!0),[l,u]=t.nama();return i("div",{class:"lk-sampul"},i("i",{class:"lk-dinding","aria-hidden":"true"}),i("div",{class:"lk-lembar"},i("i",{class:"lk-cincin","aria-hidden":"true"}),i("div",{class:"lk-kepala"},i("div",{class:"lk-jendela"},p[0]?La(a,p[0],"lk-foto"):i("div",{class:"lk-foto lk-polos"},i("span",{class:"lk-inisial"},`${t.nama()[0].charAt(0)} & ${t.nama()[1].charAt(0)}`))),i("div",{class:"lk-bulan"},i("p",{class:"lk-label"},e.judul),i("p",{class:"lk-bln"},n?n.bulan:""),i("p",{class:"lk-thn"},n?n.tahun:""))),Bc(a,t),i("div",{class:"lk-kaki"},a.paskan(i("p",{class:"lk-nama"},l,i("span",{class:"lk-dan"}," & "),u),20),i("div",{class:"lk-kepada"},i("p",{class:"lk-kecil"},r),s?a.paskan(s,14):null),a.tombolBuka(i("button",{type:"button",class:"lk-buka"},e.teksTombol)))))}function Lc(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto lk-cetak ${e}`},a):i("div",{class:`kh-foto lk-lembar-kecil ${e}`},a)}function Cc(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Kl,"galeri-3",!0),s=Cl(a,o),p=!s.length&&o?za(a,o,"lk-hero-foto",!0):null;return i("section",{class:"kh-hero lk-hero"},i("div",{class:"lk-hero-lembar"},i("i",{class:"lk-cincin","aria-hidden":"true"}),s.length?i("div",{class:"lk-hero-jendela lk-dua"},...s.map(l=>i("div",{class:"lk-hero-petak"},La(a,l,"lk-hero-foto")))):i("div",{class:"lk-hero-jendela"},p??i("div",{class:"lk-hero-foto lk-polos"},i("span",{class:"lk-inisial"},`${t.nama()[0].charAt(0)} & ${t.nama()[1].charAt(0)}`))),i("div",{class:"lk-hero-teks"},i("p",{class:"lk-hero-tgl",...a.ketuk("tanggal")},r?r.tgl:""),i("div",{},i("p",{class:"lk-hero-hari"},r?`${r.hari}, ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??""),a.paskan(i("p",{class:"lk-hero-nama",...a.ketuk("nama")},e,i("span",{class:"lk-dan"}," & "),n),20)))))}function Dc(a){return jc.includes(a)?i("div",{class:"lk-berat","aria-hidden":"true"},i("i")):null}function _c(a){return Ya(a,"lk-berat","lk-ringan","cincin")}const Os=`radial-gradient(120% 70% at 50% 30%,${K.dinding},${K.dinding2})`,Nc=`${Gl} .lk-cincin{position:absolute;left:50%;top:-8px;width:132px;height:18px;margin-left:-66px;background:radial-gradient(4px 9px at 4px 50%,transparent 2px,#6D675C 2.5px,#6D675C 4px,transparent 4.5px) 0 0/124px 18px repeat-x}`;function Pc(){const a=Gl,t=Ac,e=Ke.sel;return Aa(a)+Fa(a)+`
${a} .lk-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${K.tinta}}
${a} .lk-dinding{position:absolute;inset:0;background:${Os}}
/* lembar tergantung miring di engsel atas */
${a} .lk-lembar{position:absolute;left:20px;right:20px;top:max(30px,calc(${Zs} + 22px));bottom:max(20px,calc(${Zs} + 14px));display:flex;flex-direction:column;padding:18px 14px 14px;background:${K.kertas};transform-origin:50% 0;transform:perspective(1100px) rotate(-1.4deg);box-shadow:0 24px 30px -18px rgba(40,35,25,.6),0 2px 4px rgba(40,35,25,.15)}
${Nc}
/* kepala lembar: foto persegi KIRI, bulan + tahun kanan */
/* layar pendek (--tu-pangkas = px kanvas terbuang): kepala, kisi, dan jarak menyusut supaya kaki + tombol tetap di dalam lembar */
${a} .lk-kepala{display:flex;gap:12px;height:calc(150px - var(--tu-pangkas,0) * .35px);flex:none}
${a} .lk-jendela{position:relative;width:150px;height:150px;max-width:100%;max-height:100%;aspect-ratio:1;flex:none;overflow:hidden;background:${K.kertas2}}
${a} .lk-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
/* tanpa foto: kotak berinisial merah (dari data) */
${a} .lk-polos{display:flex;align-items:center;justify-content:center;background:${K.kertas2}}
${a} .lk-inisial{font-family:${d.cormorant};font-size:44px;font-style:italic;line-height:1;color:${K.merah}}
${a} .lk-bulan{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;padding:2px 0 4px}
${a} .lk-label{font-size:10px;font-weight:500;line-height:1.6;letter-spacing:.26em;text-transform:uppercase;color:${K.tinta2}}
${a} .lk-bln{font-family:${d.cormorant};font-size:38px;font-weight:500;line-height:.95;color:${K.tinta};overflow-wrap:anywhere}
${a} .lk-thn{margin-top:6px;font-size:12px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:${K.tinta2}}
/* kisi bergaris 7 x 6 */
${a} .lk-kisi{margin-top:calc(16px - var(--tu-pangkas,0) * .08px);flex:none;display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:20px repeat(${Ke.baris},calc(${e}px - var(--tu-pangkas,0) * .045px));border-top:1px solid rgba(44,43,41,.3);border-left:1px solid rgba(44,43,41,.22)}
${a} .lk-kisi>*{position:relative;display:flex;align-items:center;justify-content:center;border-right:1px solid rgba(44,43,41,.22);border-bottom:1px solid rgba(44,43,41,.22)}
${a} .lk-hari{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:${K.tinta2}}
${a} .lk-hari:nth-child(7){color:${K.merah}}
${a} .lk-sel{font-size:16px;font-weight:500;color:#3A3835}
${a} .lk-acara{background:${K.tinta};color:${K.kertas}}
${a} .lk-lingkar{position:absolute;left:-9px;top:-7px;width:58px;height:44px;overflow:visible;color:${K.merah};pointer-events:none}
/* kaki: nama, Kepada, tombol */
${a} .lk-kaki{margin-top:auto;display:flex;flex-direction:column;gap:calc(10px - var(--tu-pangkas,0) * .03px);padding-top:calc(14px - var(--tu-pangkas,0) * .1px)}
${a} .lk-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:500;line-height:1.05;color:${K.tinta}}
${a} .lk-dan{color:${K.merah}}
${a} .lk-kepada{overflow-wrap:anywhere}
${a} .lk-kecil{font-size:10px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:${K.tinta2}}
${a} .lk-kaki>*{flex:none}
${a} .lk-tamu{margin-top:6px;font-family:${d.cormorant};font-size:17px;font-weight:600;line-height:1.2;color:${K.tinta}}
${a} .lk-buka{min-height:46px;padding:0 12px;border:0;border-radius:0;background:${K.tinta};color:${K.kertas};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer}
/* BUKAAN: lembar dibalik ke atas di engsel tepi atas lalu hilang; dinding yang sama ada di halaman pertama */
/* divisi 148 (pemilik 22 Nov: "ada snap di pada saat mutar kalendernya"): lembar yang sudah lewat 90 derajat tersisa sebagai
   pita tipis di tepi atas lalu DIBUANG seketika (lk-hilang di 1,25 dtk desain = lonjakan 3,4% layar dalam satu bingkai).
   Sekarang lembar memudar di 30% akhir baliknya (saat ia hampir tegak lurus layar), jadi tidak ada yang tersisa untuk dibuang. */
/* divisi 153 (sisa d148: "Buka Undangan" di ujung bawah lembar melesat 48-61 px/bingkai di 393x852): ujung bawah lembar
   berayun MENDEKATI mata, perspektif 1100 px membesarkannya 2,2x tepat saat putaran paling cepat (70-90 derajat).
   Perspektif dijauhkan ke 2200 px (pembesaran <= 1,4x) dan kaki lembar (nama, Kepada, tombol) memudar di 40% awal balik,
   saat lembar baru miring <= 25 derajat: tulisan yang tersisa saat putaran cepat hanya kepala + kisi di dekat engsel. */
@keyframes lk-balik{0%{transform:perspective(2200px) rotate(-1.4deg);opacity:1}70%{opacity:1}100%{transform:perspective(2200px) rotate(-1.4deg) rotateX(${t.balik.sudut}deg) translate3d(0,-40px,0);opacity:0}}
@keyframes lk-kaki-pudar{to{opacity:0}}
@keyframes lk-hilang{to{visibility:hidden;opacity:0}}
${a}.kh-membuka .lk-lembar{animation:lk-balik ${t.balik.lama}s cubic-bezier(.6,0,.35,1) ${t.balik.tunda}s both,lk-hilang .01s linear ${t.habis}s both}
${a}.kh-membuka .lk-kaki{animation:lk-kaki-pudar ${(t.balik.lama*.4).toFixed(2)}s cubic-bezier(.4,0,.6,1) ${t.balik.tunda}s both}
/* dinding sampul disingkirkan sejak ketukan: dinding + lembar berikutnya (halaman pertama) sudah menunggu di baliknya */
${a}.kh-membuka .lk-dinding{animation:lk-hilang .01s linear 0s both}
${a}.kh-membuka .lk-sampul{background:transparent}
${a}.kh-membuka .lk-buka{pointer-events:none}
@keyframes lk-hero-masuk{from{transform:translate3d(0,18px,0)}}
${a}.kh-membuka .lk-hero-teks{animation:lk-hero-masuk 1s cubic-bezier(.22,.61,.36,1) .9s both}
/* HALAMAN PERTAMA: lembar berikutnya di dinding yang sama */
${a} .lk-hero{background:${Os};color:${K.tinta};overflow:hidden}
${a} .lk-hero-lembar{position:absolute;left:20px;right:20px;top:30px;bottom:20px;display:flex;flex-direction:column;padding:18px 14px 18px;background:${K.kertas};transform:rotate(-1.4deg);transform-origin:50% 0;box-shadow:0 24px 30px -18px rgba(40,35,25,.6),0 2px 4px rgba(40,35,25,.15)}
${a} .lk-hero-jendela{position:relative;flex:1;min-height:0;overflow:hidden;background:${K.kertas2}}
/* data contoh berfoto tunggal: dua potret berdampingan (diptik) */
${a} .lk-dua{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:transparent}
${a} .lk-hero-petak{position:relative;overflow:hidden;background:${K.kertas2}}
/* potret contoh diperbesar per lebar (zoom set); di petak tegak dipaksa menutup penuh */
${a} .lk-hero-petak>.lk-hero-foto::after{background-size:cover!important;background-position:50% 22%!important}
${a} .lk-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
${a} .lk-hero-teks{flex:none;display:flex;gap:14px;align-items:center;padding:14px 40px 0 0}
${a} .lk-hero-teks>div{min-width:0;flex:1}
${a} .lk-hero-tgl{font-family:${d.cormorant};font-size:84px;font-weight:500;line-height:.85;color:${K.merah}}
${a} .lk-hero-hari{font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:${K.tinta2}}
${a} .lk-hero-nama{margin-top:6px;font-family:${d.cormorant};font-size:32px;font-style:italic;font-weight:500;line-height:1.05;color:${K.tinta}}
/* BADAN: teks langsung tampil (reveal mesin dinetralkan) */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${K.kertas};color:${K.tinta}}
${a} .kh-sek{position:relative;padding:84px 28px 64px}
${a} .kh-sek-isi{max-width:400px}
${a} .kh-kecil{position:relative;color:${K.tinta2};font-weight:500}
/* satu gerak benda: lingkaran tinta di belakang label bagian membesar terikat gulir */
${a} .kh-kepala .kh-kecil{display:table;margin-left:auto;margin-right:auto}
${a} .kh-kepala .kh-kecil::after{content:'';position:absolute;left:-30px;top:50%;width:20px;height:20px;margin-top:-10px;border:1.5px solid ${K.merah};border-radius:50%;pointer-events:none}
@keyframes lk-lingkar{from{transform:scale(.2)}to{transform:scale(1)}}
@supports (animation-timeline:view()){${a} .kh-kepala .kh-kecil::after{animation:lk-lingkar linear both;animation-timeline:view();animation-range:entry 20% cover 35%}}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;line-height:1.08;color:${K.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${K.tinta}}
${a} .kh-p{font-size:17px;color:${K.tinta}}
/* pemisah berat: dua cincin + garis kisi */
${a} .lk-berat{position:relative;height:40px;margin:-24px 0 20px;pointer-events:none}
${a} .lk-berat i{position:absolute;left:0;right:0;top:20px;height:1px;background:rgba(44,43,41,.3)}
${a} .lk-berat i::before,${a} .lk-berat i::after{content:'';position:absolute;top:-10px;width:8px;height:18px;border-radius:4px;border:2px solid #6D675C;background:${K.kertas}}
${a} .lk-berat i::before{left:30%}
${a} .lk-berat i::after{right:30%}
${a} .lk-ringan .lk-berat{display:none}
/* mempelai: lembar kalender kecil (foto + strip putih bawah) */
${a} .lk-lembar-kecil{position:relative;width:min(200px,60%);aspect-ratio:4/5;height:auto!important;padding:8px 8px 26px;margin-top:22px;border-radius:0!important;background:${K.kertas};box-shadow:0 0 0 1px rgba(44,43,41,.15),0 12px 18px -14px rgba(40,35,25,.55);overflow:visible!important}
${a} .lk-lembar-kecil>.kh-foto-isi,${a} .lk-lembar-kecil>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-orang:nth-of-type(2n) .lk-lembar-kecil{margin-left:auto}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;font-style:italic;color:${K.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${K.merah}}
${a} .kh-ortu,${a} .kh-ortu b{color:${K.tinta}}
${a} .kh-ig{font-size:14px;color:${K.tinta2}}
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:22px 18px 18px;border:1px solid rgba(44,43,41,.22);border-radius:0;background:${K.kertas};color:${K.tinta}}
${a} .kh-acara-kartu *{color:${K.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-style:italic;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${K.merah}!important}
${a} .kh-btn{border-radius:0;border-color:${K.tinta};color:${K.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${K.tinta};border-color:${K.tinta};color:${K.kertas}}
${a} .kh-hitung>div{border:1px solid rgba(44,43,41,.22);padding:16px 0 14px;background:${K.kertas};color:${K.tinta};border-radius:0}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${K.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${K.tinta2}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:12px;padding:14px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;overflow:hidden}
/* galeri: titik fokus atas supaya wajah tidak terpotong */
${a} .kh-galeri .kh-foto-isi::after{background-position:50% 22%!important}
${a} .kh-galeri img{object-position:50% 25%}
${a} .lk-cetak{border:6px solid ${K.kertas};box-shadow:0 0 0 1px rgba(44,43,41,.15)}
${a} .tu-fb.tu-fb-penutup{width:132px;height:162px;border-radius:0;border:8px solid ${K.kertas};box-shadow:0 0 0 1px rgba(44,43,41,.15),0 12px 18px -12px rgba(40,35,25,.5)}
${a} .kh-rek{border:1px solid rgba(44,43,41,.22);border-radius:0;background:${K.kertas};color:${K.tinta}}
${a} .kh-rek *{color:${K.tinta}}
${a} .kh-f label{color:${K.tinta2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(44,43,41,.3);border-radius:0;background:${K.kertas};color:${K.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${K.tinta};color:${K.tinta}}
${a} .kh-uc{border-top:1px solid rgba(44,43,41,.18)}
${a} .kh-uc b{font-size:14px;color:${K.tinta}}
${a} .kh-uc span{font-size:14px;color:${K.tinta2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-style:italic;font-size:44px;color:${K.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${K.tinta2}}
@media (prefers-reduced-motion:reduce){${a} .lk-sampul *,${a} .lk-hero *,${a} .kh-kepala .kh-kecil::after{animation:none!important}}
`}const Gc={tema:Mc,idAkar:"eleganKalender",aw:"lk",durasiBuka:2e3,kamus:fa(),adegan:"studio",bingkai:Lc,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Pc,sampul:Tc,hero:Cc,tirai:a=>Dc(a),sesudah:a=>{_c(a)}},G={langit:"#D8D5CF",langit2:"#F4F2EE",jauh:"#CDCAC3",tengah:"#EAE8E3",dekat:"#F5F4F0",depan:"#FCFBF9",tinta:"#3B3940",tinta2:"#7D7A82",bayang:"rgba(58,54,66,"};function rn(a){let t=a>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const x=a=>(Math.round(a*10)/10).toString();function Kc(a,t,e,n,r,o){const s=a+t;let p=`M${x(a)} ${x(n)}V${x(e)}`;if(r===0)p+=`H${x(s)}`;else if(r===1)p+=`L${x(a+t/2)} ${x(e-t*.42)}L${x(s)} ${x(e)}`;else if(r===2)p+=`A${x(t/2)} ${x(t/2.3)} 0 0 1 ${x(s)} ${x(e)}`;else if(r===3){const l=t*.22;p+=`H${x(a+l)}V${x(e-14)}H${x(a+t/2-3)}L${x(a+t/2)} ${x(e-34-o()*16)}L${x(a+t/2+3)} ${x(e-14)}H${x(s-l)}V${x(e)}H${x(s)}`}else p+=`H${x(a+t*.3)}V${x(e-10)}H${x(a+t*.7)}V${x(e)}H${x(s)}`;return`${p}V${x(n)}Z`}function Br(a,t,e,n,r=!1){return r?`M${x(a)} ${x(t+e/2)}V${x(t+n)}H${x(a+e)}V${x(t+e/2)}A${x(e/2)} ${x(e/2)} 0 0 0 ${x(a)} ${x(t+e/2)}Z`:`M${x(a)} ${x(t)}V${x(t+n)}H${x(a+e)}V${x(t)}Z`}function Vn(a){const t=rn(a.biji);let e=a.dari;const n=[],r=[];for(;e<a.sampai;){const s=a.lebar[0]+t()*(a.lebar[1]-a.lebar[0]),p=a.rendah+t()*(a.tinggi-a.rendah),l=a.dasar-p,u=Math.floor(t()*5);let h=Kc(e,s,l,a.dasar+2,u,t);if(p>46&&s>18){h+=Br(e+3,l+5,s-6,1.6);const g=u>=2||t()<.5,c=Math.max(1,Math.floor((s-8)/10)),y=Math.max(1,Math.floor((p-26)/17)),T=5,H=(s-c*T)/(c+1);if(s>34&&t()<.45){const V=e+s/2,X=l+20;h+=`M${x(V-6)} ${x(X)}A6 6 0 0 0 ${x(V+6)} ${x(X)}A6 6 0 0 0 ${x(V-6)} ${x(X)}Z`}for(let V=0;V<y;V+=1)for(let X=0;X<c;X+=1)t()<a.jendela&&(h+=Br(e+H+X*(T+H),l+34+V*17,T,10,g));s>24&&(h+=Br(e+s/2-4,a.dasar-14,8,16,!0))}(e+s/2<180?n:r).push(h),e+=s-2+t()*5}const o=s=>`<svg viewBox="0 0 360 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path fill-rule="nonzero" stroke="#FFFFFF" stroke-opacity=".9" stroke-width=".8" d="${s.join("")}"/></svg>`;return{kiri:o(n),kanan:o(r)}}const vi=Vn({biji:7,dari:-10,sampai:372,dasar:258,rendah:56,tinggi:168,lebar:[16,34],jendela:.55}),Qn=Vn({biji:31,dari:-18,sampai:380,dasar:258,rendah:70,tinggi:214,lebar:[26,50],jendela:.62}),Il='<svg viewBox="0 0 60 230" aria-hidden="true"><path fill-rule="nonzero" d="M8 230V70H4L30 26L56 70H52V230Z M30 6L33 26H27Z M30 86m-15 0a15 15 0 1 0 30 0a15 15 0 1 0-30 0Z M14 140V170H22V140Z M38 140V170H46V140Z M24 196V230H36V196Z"/><path d="M30 86V76M30 86L37 90" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="30" cy="86" r="2.2" fill="currentColor"/></svg>',Co='<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="pkb" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F8F7F3"/><stop offset="1" stop-color="#ECEAE4"/></radialGradient></defs><circle cx="100" cy="100" r="98" fill="url(#pkb)"/><circle cx="100" cy="100" r="86" fill="none" stroke="#E2DFD8" stroke-width="1"/><circle cx="100" cy="100" r="85" fill="none" stroke="#FFFFFF" stroke-width="1" transform="translate(0 1.2)"/><g fill="#EEECE6"><circle cx="128" cy="70" r="11"/><circle cx="72" cy="128" r="16"/><circle cx="140" cy="132" r="7"/><circle cx="96" cy="54" r="5"/></g><g fill="none" stroke="#FFFFFF" stroke-width="1.2"><path d="M118 62a11 11 0 0 1 18 2"/><path d="M58 118a16 16 0 0 1 26 2"/></g></svg>';function Do(a,t){const e=rn(t);let n="";const r=5;for(let o=0;o<r;o+=1){const s=14+o*(a-28)/(r-1),p=10+e()*12+(o===2?8:0);n+=`M${x(s-p)} 40a${x(p)} ${x(p)} 0 1 1 ${x(p*2)} 0a${x(p)} ${x(p)} 0 1 1 ${x(-p*2)} 0Z`}return n+=`M4 40H${x(a-4)}V52H4Z`,`<svg viewBox="0 0 ${a} 56" aria-hidden="true"><path d="${n}"/></svg>`}const _o=Do(150,3),No=Do(110,11),Sl=Do(86,19),Oi='<svg viewBox="0 0 40 22" aria-hidden="true"><path d="M2 10L20 15L38 2L22 20Z" fill="#FFFFFF"/><path d="M20 15L22 20L38 2Z" fill="#E6E3DD"/></svg>',Rl=(()=>{const a=rn(5);let t="";for(let e=0;e<14;e+=1){const n=10+a()*340,r=8+a()*190,o=2.4+a()*3.2;t+=`M${x(n)} ${x(r-o)}L${x(n+o*.28)} ${x(r-o*.28)}L${x(n+o)} ${x(r)}L${x(n+o*.28)} ${x(r+o*.28)}L${x(n)} ${x(r+o)}L${x(n-o*.28)} ${x(r+o*.28)}L${x(n-o)} ${x(r)}L${x(n-o*.28)} ${x(r-o*.28)}Z`}return`<svg viewBox="0 0 360 200" aria-hidden="true"><path d="${t}"/></svg>`})();function Ul(a){const t=rn(a==="kiri"?41:43);let e="";(a==="kiri"?[6,30,58,96,128]:[228,262,296,318,346]).forEach((o,s)=>{const p=30+t()*34;if(s%2)e+=`M${x(o)} 120L${x(o-13)} ${x(120-p*.45)}H${x(o-6)}L${x(o-11)} ${x(120-p*.8)}H${x(o-5)}L${x(o)} ${x(120-p*1.25)}L${x(o+5)} ${x(120-p*.8)}H${x(o+11)}L${x(o+6)} ${x(120-p*.45)}H${x(o+13)}Z`;else{const l=11+t()*8;e+=`M${x(o-1.6)} 120V${x(120-p+l)}H${x(o+1.6)}V120Z`,e+=`M${x(o-l)} ${x(120-p)}a${x(l)} ${x(l)} 0 1 1 ${x(l*2)} 0a${x(l)} ${x(l)} 0 1 1 ${x(-l*2)} 0Z`}});const r=a==="kiri"?78:280;return e+=`M${r-1.2} 120V64H${r+1.2}V120Z M${r-7} 64H${r+7}L${r+4} 56H${r-4}Z`,`<svg viewBox="0 0 360 124" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path d="${e}"/><circle cx="${r}" cy="68" r="3" fill="#FFFFFF"/></svg>`}const Zl=Ul("kiri"),Ol=Ul("kanan"),Vl='<svg viewBox="0 0 360 200" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 46C40 18 92 22 140 38S240 62 290 34S350 18 370 26V210H-10Z" fill="#F7F6F3"/><path d="M-10 84C52 58 120 66 186 82S300 96 370 70V210H-10Z" fill="#FCFBF9"/></svg>',Vs=(()=>{const a=(r,o,s)=>`M${r} ${o-s}L${r-s*.28} ${o-s*.28}L${r-s} ${o}L${r-s*.28} ${o+s*.28}L${r} ${o+s}L${r+s*.28} ${o+s*.28}L${r+s} ${o}L${r+s*.28} ${o-s*.28}Z`,t=rn(77);let e="M34 318V120",n=34;for(;n<262;){const r=14+t()*22,o=Math.min(266,n+r),s=70+t()*54,p=Math.floor(t()*3);p===0?e+=`H${x(n)}V${x(s)}H${x(o)}`:p===1?e+=`H${x(n)}V${x(s+10)}L${x((n+o)/2)} ${x(s-6)}L${x(o)} ${x(s+10)}`:e+=`H${x(n)}V${x(s+8)}A${x((o-n)/2)} ${x((o-n)/2.2)} 0 0 1 ${x(o)} ${x(s+8)}`,n=o}return e+="V120H266V318Z",{svg:`<svg viewBox="0 0 300 420" aria-hidden="true"><path fill-rule="evenodd" d="M0 0H300V384L264 420H0Z ${e} ${a(46,30,7)} ${a(26,50,4)} ${a(24,398,5)}" fill="#FCFBF9"/><path d="${e}" fill="none" stroke="#DCD8D0" stroke-width="1.2"/><path d="M300 384L264 420L268 388Z" fill="#E9E6E0"/><path d="M300 384L268 388L264 420" fill="none" stroke="#D6D2CA" stroke-width=".8"/></svg>`,kotak:{kiri:34/300,atas:60/420,lebar:232/300,tinggi:258/420}}})(),Hc=(()=>{const a=Vn({biji:101,dari:-10,sampai:372,dasar:96,rendah:22,tinggi:60,lebar:[14,30],jendela:.4}),t=Vn({biji:113,dari:-14,sampai:376,dasar:96,rendah:30,tinggi:84,lebar:[20,40],jendela:.5}),e=n=>n.replace(/^<svg[^>]*>|<\/svg>$/g,"");return`<svg viewBox="0 0 360 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#ECEAE5">${e(t.kiri)}${e(t.kanan)}</g><g fill="#F9F8F5" transform="translate(0 6)">${e(a.kiri)}${e(a.kanan)}</g></svg>`})(),xn=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .45 0 0 0 0 .43 0 0 0 0 .47 0 0 0 .07 0'/></filter><rect width='180' height='180' filter='url(#n)'/></svg>")}")`,Vi=a=>`url("data:image/svg+xml,${encodeURIComponent(a.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}")`,Ql=(()=>{let a="",t="";for(let e=0;e<10;e+=1){const n=e*Math.PI/5,r=75+Math.cos(n)*60,o=70+Math.sin(n)*60;a+=`M75 70L${x(r)} ${x(o)}`,t+=`<path d="M${x(r)} ${x(o)}V${x(o+5)}"/><rect x="${x(r-6)}" y="${x(o+5)}" width="12" height="10" rx="3"/>`}return`<svg viewBox="0 0 150 170" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.2"><circle cx="75" cy="70" r="60"/><circle cx="75" cy="70" r="46" stroke-width="1.6"/><path d="${a}" stroke-width="1.8"/><path d="M75 70L42 168M75 70L108 168M52 140H98" stroke-width="4"/></g><g fill="currentColor" stroke="currentColor" stroke-width="1.4">${t}</g><circle cx="75" cy="70" r="7" fill="currentColor"/></svg>`})(),Yl='<svg viewBox="0 0 60 86" aria-hidden="true"><path d="M30 2C12 2 2 16 2 30C2 46 18 56 24 64H36C42 56 58 46 58 30C58 16 48 2 30 2Z" fill="#FDFCFA"/><path d="M30 2C22 14 20 46 26 64M30 2C38 14 40 46 34 64" fill="none" stroke="#E2DFD8" stroke-width="1.4"/><path d="M30 2C12 2 2 16 2 30C2 40 8 48 14 54" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M25 64L24 74M35 64L36 74" stroke="#CFCBC3" stroke-width="1"/><rect x="22" y="74" width="16" height="11" rx="2" fill="#F1EFEA"/><path d="M22 78H38" stroke="#DCD8D0"/></svg>',Qs="minimalis-putih-kertas",Ic="#minimalisPutihKertas",st=va,Xl=[["pk-depan","bawah",420,.05,1.05],["pk-tanah","bawah",360,.1,1.1],["pk-pohon-kiri","kiri",400,.18,1.05],["pk-pohon-kanan","kanan",400,.18,1.05],["pk-tengah-kiri","kiri",380,.3,1.15],["pk-tengah-kanan","kanan",380,.3,1.15],["pk-menara","kanan",300,.36,1.15],["pk-jauh-kiri","kiri",340,.44,1.2],["pk-kincir","kiri",300,.48,1.2],["pk-jauh-kanan","kanan",340,.44,1.2],["pk-atas","atas",640,.5,1.25],["pk-langit","atas",820,.5,1.3]];Math.max(...Xl.map(([,,,a,t])=>a+t));const Sc=["acara","galeri","rsvp"],Rc={id:Qs,nama:"Putih Kertas",keluarga:"minimalis",deskripsi:"Kota dan bulan dari kertas potong putih berlapis, bayangannya nyata. Diketuk, lapis-lapisnya bergeser ke empat arah.",palet:{kertas:G.depan,kertas2:G.langit,tinta:G.tinta,aksen:G.tinta2,aksen2:G.tinta2,lain:{langit:G.langit}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"kertas-empat-arah",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kertas potong"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Qs}.jpg`},Ka=(a,t,e)=>i("i",{class:`pk-l ${t}`,"aria-hidden":"true"},a.svg(e));function Uc(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"pk-tamu"})??(p?i("p",{class:"pk-tamu"},p):null);return i("div",{class:"pk-sampul"},i("i",{class:"pk-langit","aria-hidden":"true"}),i("div",{class:"pk-atas"},Ka(t,"pk-bintang",Rl),Ka(t,"pk-bulan",Co),Ka(t,"pk-balon",Yl),Ka(t,"pk-awan pk-awan-a",_o),Ka(t,"pk-awan pk-awan-b",No),Ka(t,"pk-awan pk-awan-c",Sl),Ka(t,"pk-burung pk-burung-1",Oi),Ka(t,"pk-burung pk-burung-2",Oi),Ka(t,"pk-burung pk-burung-3",Oi),i("div",{class:"pk-teks"},i("p",{class:"pk-label"},e.judul),a.paskan(i("p",{class:"pk-nama"},n),30),i("p",{class:"pk-dan"},"&"),a.paskan(i("p",{class:"pk-nama"},r),30),i("p",{class:"pk-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??""))),i("div",{class:"pk-bawah"},Ka(t,"pk-kincir",Ql),Ka(t,"pk-kota pk-jauh-kiri",vi.kiri),Ka(t,"pk-kota pk-jauh-kanan",vi.kanan),Ka(t,"pk-kota pk-tengah-kiri",Qn.kiri),Ka(t,"pk-kota pk-tengah-kanan",Qn.kanan),Ka(t,"pk-menara",Il),Ka(t,"pk-pohon pk-pohon-kiri",Zl),Ka(t,"pk-pohon pk-pohon-kanan",Ol)),Ka(t,"pk-tanah",Vl),i("i",{class:"pk-serat","aria-hidden":"true"}),i("div",{class:"pk-depan"},i("div",{class:"pk-kepada"},i("p",{class:"pk-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"pk-buka"},e.teksTombol))))}function Zc(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto pk-cetak ${e}`},a):i("div",{class:`kh-foto pk-potong ${e}`},a,i("i",{class:"pk-potong-tepi","aria-hidden":"true"}))}function Oc(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=he(a)[0],s=o?za(a,o,"pk-hero-foto",!0):null,p=Vs.kotak;return i("section",{class:"kh-hero pk-hero"},i("i",{class:"pk-hero-latar","aria-hidden":"true"}),Ka(t,"pk-hero-awan",_o),Ka(t,"pk-hero-kota pk-hero-kota-b",vi.kiri),Ka(t,"pk-hero-kota pk-hero-kota-b",vi.kanan),Ka(t,"pk-hero-kota pk-hero-kota-a",Qn.kiri),Ka(t,"pk-hero-kota pk-hero-kota-a",Qn.kanan),Ka(t,"pk-hero-tanah",Vl),i("div",{class:"pk-hero-lembar"},i("div",{class:"pk-hero-lubang",style:`left:${(p.kiri*100).toFixed(2)}%;top:${(p.atas*100).toFixed(2)}%;width:${(p.lebar*100).toFixed(2)}%;height:${(p.tinggi*100).toFixed(2)}%`},s??i("div",{class:"pk-hero-foto pk-polos"})),i("i",{class:"pk-hero-kertas","aria-hidden":"true"},t.svg(Vs.svg)),i("i",{class:"pk-hero-bulan","aria-hidden":"true"},t.svg(Co)),i("i",{class:"pk-hero-burung","aria-hidden":"true"},t.svg(Oi)),i("div",{class:"pk-hero-teks"},a.paskan(i("p",{class:"pk-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"pk-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??""))))}function Vc(a,t){return Sc.includes(a)?i("div",{class:"pk-berat","aria-hidden":"true"},t.svg(Hc)):null}function Qc(a){return Ya(a,"pk-berat","pk-ringan","kota")}const Pe=(a,t,e=G.tinta2)=>Vi(a.replace("<svg ",`<svg fill="${t}" color="${e}" `)),Kt=(a,t,e)=>`filter:drop-shadow(0 ${a}px ${t}px ${G.bayang}${e}))`,Tr=(a,t="#FBFAF8")=>Pe(a,t),ba={awanA:Tr(_o),awanB:Tr(No),awanC:Tr(Sl,"#F3F1ED"),burung:Vi(Oi),balon:Vi(Yl),menara:Pe(Il,"#E2DFD9"),kincir:Pe(Ql,"none","#CFCBC4"),pohonKi:Pe(Zl,G.dekat),pohonKa:Pe(Ol,G.dekat),bulan:Vi(Co),bintang:Pe(Rl,"#FFFFFF"),kotaJauh:Pe(vi.kiri.replace("</svg>",vi.kanan.replace(/^<svg[^>]*>/,"")),G.jauh)},Xa=(a,t,e,n,r,o={})=>({isi:a,x:t,y:e,w:n,h:Math.round(n*56/(a===ba.awanA?150:a===ba.awanB?110:86)),k:r,masuk:"kiri",gaya:Kt(6,7,".22"),...o}),_t=(a,t,e,n={})=>({isi:ba.burung,x:a,y:t,w:e,h:Math.round(e*22/40),k:4,masuk:"kanan",hidup:"kepak",gaya:Kt(4,4,".28"),...n}),Wl={tembus:!0,kepala:".kh-kepala",dunia:[{isi:ba.bintang,x:0,y:40,w:360,h:200,jarak:-90,gaya:"opacity:.55"},{isi:ba.kotaJauh,x:-10,y:-40,dari:"bawah",w:380,h:150,jarak:120,gaya:"opacity:.15"}],bagian:{ayat:[Xa(ba.awanB,0,8,70,2,{dari:"bawah",kanan:40,masuk:"kanan"}),Xa(ba.awanA,12,16,120,1),Xa(ba.awanC,0,50,62,3,{kanan:20,masuk:"kanan"}),_t(0,22,30,{kanan:70})],mempelai:[{isi:ba.kincir,x:24,y:2,w:56,h:63,k:2,masuk:"tumbuh",gaya:Kt(4,5,".2")},Xa(ba.awanC,30,10,60,3,{dari:"bawah"}),Xa(ba.awanB,0,14,96,1,{kanan:14,masuk:"kanan"}),_t(36,40,28,{masuk:"kiri",cermin:!0}),Xa(ba.awanC,92,58,54,2)],acara:[{isi:ba.menara,x:0,kanan:26,y:4,w:26,h:100,k:2,masuk:"bawah",gaya:Kt(6,8,".26")},Xa(ba.awanA,10,30,104,1),_t(0,10,26,{kanan:70,k:3})],hitungMundur:[Xa(ba.awanA,0,6,96,2,{dari:"bawah",kanan:24,masuk:"kanan"}),{isi:ba.bulan,x:26,y:8,w:58,h:58,k:1,masuk:"tumbuh",gaya:Kt(6,8,".26")},Xa(ba.awanB,0,44,90,3,{kanan:16,masuk:"kanan"}),_t(110,30,24,{masuk:"kiri",cermin:!0})],cerita:[Xa(ba.awanB,26,8,74,3,{dari:"bawah"}),_t(0,30,22,{dari:"bawah",kanan:60}),{isi:ba.balon,x:0,kanan:30,y:6,w:40,h:57,k:2,masuk:"bawah",hidup:"apung",gaya:Kt(8,8,".3")},Xa(ba.awanC,18,22,76,1),_t(0,66,26,{kanan:84})],galeri:[{isi:ba.kincir,x:14,y:6,w:70,h:79,k:1,masuk:"tumbuh",gaya:Kt(4,5,".2")},Xa(ba.awanB,0,26,92,3,{kanan:12,masuk:"kanan"}),_t(96,10,26,{masuk:"kiri",cermin:!0,k:3})],rsvp:[Xa(ba.awanC,0,10,64,2,{dari:"bawah",kanan:30,masuk:"kanan"}),Xa(ba.awanA,0,12,112,1,{kanan:12,masuk:"kanan"}),Xa(ba.awanC,22,46,58,3),_t(0,60,28,{kanan:120})],amplop:[Xa(ba.awanA,20,6,100,3,{dari:"bawah"}),Xa(ba.awanB,14,18,92,1),{isi:ba.balon,x:0,kanan:36,y:10,w:32,h:46,k:3,masuk:"bawah",hidup:"apung",gaya:Kt(8,8,".3")},_t(112,50,24,{masuk:"kiri",cermin:!0})],penutup:[Xa(ba.awanA,0,16,116,1,{kanan:14,masuk:"kanan"}),_t(40,30,30,{masuk:"kiri",cermin:!0}),{isi:ba.pohonKi,x:0,y:-4,dari:"bawah",w:180,h:62,k:3,masuk:"bawah",gaya:Kt(-4,8,".22")},{isi:ba.pohonKa,x:0,kanan:0,y:-4,dari:"bawah",w:180,h:62,k:2,masuk:"bawah",gaya:Kt(-4,8,".22")}]}},Ea=(a,t,e)=>`drop-shadow(0 ${a}px ${t}px ${G.bayang}${e}))`;function Yc(){const a=Ic,t=(n,r)=>n==="atas"?`0,-${r}px`:n==="bawah"?`0,${r}px`:n==="kiri"?`-${r}px,0`:`${r}px,0`,e=Xl.map(([n,r,o,s,p])=>`@keyframes pk-g-${n}{to{transform:translate3d(${t(r,o)},0)}}
${a}.kh-membuka .${n}{animation:pk-g-${n} ${p}s cubic-bezier(.6,0,.3,1) ${s}s both}`).join(`
`);return Aa(a)+Fa(a)+`
${a} .pk-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${G.langit};font-family:${d.jost};color:${G.tinta}}
${a} .pk-langit{position:absolute;inset:-40px;background:${xn},radial-gradient(260px 260px at 72% 30%,${G.langit2},transparent 70%),linear-gradient(180deg,#E6E4DF,${G.langit} 45%,${G.langit2})}
${a} .pk-l{position:absolute;display:block}
${a} .pk-l svg{display:block;width:100%;height:100%;overflow:visible}
${a} .pk-atas{position:absolute;left:0;top:0;width:360px;height:720px}
${a} .pk-bintang{left:0;top:calc(${st} + 6px);width:360px;height:200px;fill:#FBFAF7;filter:${Ea(1,1,".35")}}
${a} .pk-bulan{left:178px;top:calc(${st} + 96px);width:184px;height:184px;filter:${Ea(12,16,".36")} ${Ea(2,2,".24")}}
${a} .pk-awan{fill:#FBFAF8;filter:${Ea(6,8,".24")}}
${a} .pk-awan-a{left:186px;top:calc(${st} + 252px);width:150px;height:56px}
${a} .pk-awan-b{left:-18px;top:calc(${st} + 300px);width:110px;height:42px}
${a} .pk-awan-c{left:120px;top:calc(${st} + 336px);width:86px;height:34px;fill:#F3F1ED}
${a} .pk-burung{width:30px;height:17px;filter:${Ea(4,4,".28")}}
${a} .pk-burung-1{left:206px;top:calc(${st} + 74px);transform:rotate(-8deg)}
${a} .pk-burung-2{left:246px;top:calc(${st} + 58px);width:22px;height:12px;transform:rotate(6deg)}
${a} .pk-burung-3{left:300px;top:calc(${st} + 300px);width:24px;height:13px;transform:rotate(-14deg)}
/* nama dicetak timbul (letterpress): tinta hangat + sorot putih di bawah, di langit kiri */
${a} .pk-teks{position:absolute;left:28px;width:220px;top:max(36px,calc(${st} + 30px))}
${a} .pk-label{font-size:10px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:${G.tinta2}}
${a} .pk-nama{margin-top:6px;font-family:${d.cormorant};font-size:52px;font-weight:500;line-height:1;white-space:nowrap;color:${G.tinta};text-shadow:0 1px 0 #FFFFFF,0 -1px 0 rgba(58,54,66,.18)}
${a} .pk-label+.pk-nama{margin-top:18px}
${a} .pk-dan{margin:2px 0 0 4px;font-family:${d.cormorant};font-size:30px;font-style:italic;line-height:1;color:${G.tinta2};text-shadow:0 1px 0 #FFFFFF}
${a} .pk-tgl{margin-top:16px;padding-top:12px;border-top:1px solid rgba(58,54,66,.22);width:132px;font-size:13px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:${G.tinta}}
/* kota + pohon + bukit: satu panggung berjangkar ke TEPI BAWAH layar, menyusut di layar pendek */
${a} .pk-bawah{position:absolute;left:0;width:360px;height:440px;bottom:${st};translate:0 calc(var(--tu-pangkas,0) * 1.7px)}
${a} .pk-kota svg path{fill:inherit}
${a} .pk-kincir{left:4px;bottom:236px;width:150px;height:170px;color:#D2CFC8;filter:${Ea(4,5,".22")}}
${a} .pk-balon{left:300px;top:calc(${st} + 300px);width:40px;height:57px;filter:${Ea(8,8,".3")};animation:pk-kepak 9s ease-in-out -1s infinite}
${a} .pk-serat{position:absolute;inset:0;pointer-events:none;background:${xn};opacity:.9}
${a}.kh-membuka .pk-serat{opacity:0}
${a} .pk-jauh-kiri,${a} .pk-jauh-kanan{left:-10px;bottom:176px;width:380px;height:274px;fill:${G.jauh};filter:${Ea(3,4,".26")} ${Ea(1,0,".12")}}
${a} .pk-menara{right:38px;bottom:150px;width:62px;height:250px;fill:#E2DFD9;color:${G.tinta2};filter:${Ea(6,9,".3")}}
${a} .pk-tengah-kiri,${a} .pk-tengah-kanan{left:-10px;bottom:150px;width:380px;height:274px;fill:${G.tengah};filter:${Ea(8,10,".34")} ${Ea(2,2,".2")}}
${a} .pk-pohon-kiri,${a} .pk-pohon-kanan{left:0;bottom:136px;width:360px;height:124px;fill:${G.dekat};filter:${Ea(10,12,".36")} ${Ea(2,2,".2")}}
${a} .pk-tanah{left:-6px;bottom:calc(${st} - 24px);width:372px;height:220px;filter:${Ea(-8,14,".32")}}
${a} .pk-depan{position:absolute;inset:0;pointer-events:none}
${a} .pk-depan>*{pointer-events:auto}
${a} .pk-kepada{position:absolute;left:50%;width:260px;transform:translateX(-50%);bottom:max(96px,calc(${st} + 88px));padding:9px 22px 10px;text-align:center;background:${G.depan};box-shadow:0 1px 0 #FFFFFF inset,0 10px 14px -8px rgba(58,54,66,.4),0 1px 2px rgba(58,54,66,.15)}
${a} .pk-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${G.tinta2}}
${a} .pk-tamu{margin-top:4px;font-family:${d.cormorant};font-size:22px;font-weight:600;line-height:1.2;color:${G.tinta}}
${a} .pk-buka{position:absolute;left:50%;bottom:max(28px,calc(${st} + 20px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:0;background:${G.tinta};color:#FCFBF9;font-family:${d.jost};font-size:11.5px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 16px -10px rgba(40,36,46,.6)}
/* ayun pelan: awan + burung (hanya transform, berhenti saat bukaan) */
@keyframes pk-ayun{50%{transform:translate3d(8px,-3px,0)}}
@keyframes pk-kepak{50%{transform:translate3d(-6px,-5px,0) rotate(-4deg)}}
${a} .pk-awan-a{animation:pk-ayun 9s ease-in-out infinite}
${a} .pk-awan-b{animation:pk-ayun 11s ease-in-out -4s infinite}
${a} .pk-awan-c{animation:pk-ayun 8s ease-in-out -2s infinite}
${a} .pk-burung-1{animation:pk-kepak 6s ease-in-out infinite}
${a} .pk-burung-3{animation:pk-kepak 7s ease-in-out -3s infinite}
/* BUKAAN: empat arah berparalaks */
${a}.kh-membuka .pk-sampul{background:transparent}
${e}
${a}.kh-membuka .pk-buka{pointer-events:none}
/* HALAMAN PERTAMA */
${a} .pk-hero{background:${G.langit};color:${G.tinta};overflow:hidden}
${a} .pk-hero-latar{position:absolute;inset:0;background:${xn},radial-gradient(240px 240px at 80% 12%,${G.langit2},transparent 70%),linear-gradient(180deg,#E8E6E1,${G.langit2})}
${a} .pk-hero-awan{left:-30px;top:calc(var(--tu-layar,720px) * .66);width:150px;height:56px;fill:#FBFAF8;filter:${Ea(6,8,".22")}}
${a} .pk-hero-kota{left:-10px;right:-10px;bottom:calc(var(--tu-layar,720px) * .08);height:calc(var(--tu-layar,720px) * .34)}
${a} .pk-hero-kota-b{fill:${G.jauh};filter:${Ea(4,6,".24")}}
${a} .pk-hero-kota-a{fill:${G.tengah};bottom:calc(var(--tu-layar,720px) * .05);filter:${Ea(8,10,".3")} ${Ea(2,2,".16")}}
${a} .pk-hero-tanah{left:-6px;right:-6px;bottom:-20px;height:calc(var(--tu-layar,720px) * .16);filter:${Ea(-6,12,".22")}}
${a} .pk-hero-lembar{z-index:4;position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .07);width:min(300px,calc(var(--tu-layar,720px) * .44));aspect-ratio:300/420;transform:translateX(-50%)}
${a} .pk-hero-lubang{position:absolute;z-index:1;overflow:hidden;background:#D9D6D0}
${a} .pk-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
${a} .pk-polos{background:linear-gradient(180deg,#DAD7D1,#C9C6BF)}
${a} .pk-hero-kertas{position:absolute;z-index:2;inset:0;display:block;filter:${Ea(14,18,".3")} ${Ea(2,2,".2")}}
${a} .pk-hero-kertas svg,${a} .pk-hero-bulan svg,${a} .pk-hero-burung svg{display:block;width:100%;height:100%}
${a} .pk-hero-bulan{position:absolute;z-index:3;right:-22px;top:-26px;width:31%;aspect-ratio:1;filter:${Ea(8,10,".3")}}
${a} .pk-hero-burung{position:absolute;z-index:3;left:-14px;top:9%;width:13%;aspect-ratio:40/22;transform:rotate(-10deg);filter:${Ea(4,4,".28")}}
${a} .pk-hero-teks{position:absolute;z-index:3;left:0;right:0;top:79%;text-align:center}
${a} .pk-hero-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;line-height:1.05;white-space:nowrap;color:${G.tinta};text-shadow:0 1px 0 #FFFFFF,0 -1px 0 rgba(58,54,66,.16)}
${a} .pk-hero-tgl{margin-top:8px;font-size:14px;font-weight:500;letter-spacing:.06em;color:${G.tinta2}}
@keyframes pk-hero-naik{from{transform:translate3d(-50%,36px,0)}to{transform:translate3d(-50%,0,0)}}
${a}.kh-membuka .pk-hero-lembar{animation:pk-hero-naik 1.3s cubic-bezier(.22,.61,.36,1) .55s both}
/* BADAN: kertas berserat menerus, teks langsung tampil (reveal mesin dinetralkan) */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${xn},linear-gradient(180deg,${G.langit2},${G.depan} 30%,${G.langit2} 60%,${G.depan});background-attachment:local;color:${G.tinta}}
${a} .kh-sek{position:relative;padding:86px 28px 64px}
${a} .kh-sek-isi{position:relative;z-index:1;max-width:400px}
${a} .kh-kecil{color:${G.tinta2};font-weight:500}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:34px;height:34px;margin:0 auto 10px;border-radius:50%;background:radial-gradient(circle at 40% 36%,#FFFFFF,#ECEAE4 72%);box-shadow:0 4px 6px -2px rgba(58,54,66,.3)}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:500;line-height:1.08;color:${G.tinta};text-shadow:0 1px 0 #FFFFFF}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${G.tinta}}
${a} .kh-p{font-size:17px;color:${G.tinta}}
/* satu gerak benda per bagian: awan kertas kecil dari tepi (bergantian kiri-kanan), terikat gulir */
${a} .kh-sek::after{content:'';position:absolute;z-index:0;pointer-events:none;top:30px;right:-18px;width:96px;height:36px;--pk-dari:60px;background:${Vi(No.replace("<svg ",'<svg fill="#FBFAF8" '))} center/contain no-repeat;filter:${Ea(5,6,".22")}}
${a} .kh-sek:nth-of-type(2n)::after{right:auto;left:-18px;--pk-dari:-60px}
@keyframes pk-awan-masuk{from{transform:translate3d(var(--pk-dari),0,0)}to{transform:none}}
@supports (animation-timeline:view()){${a} .kh-sek::after{animation:pk-awan-masuk linear both;animation-timeline:view();animation-range:entry 0% cover 35%}}
/* divisi 149: awan pseudo tepi (menjorok keluar layar = terpotong) diganti panggung benda utuh */
${a} .kh-sek::after{display:none}
${Lt(a,Wl)}
/* pemisah berat: pita siluet kota dua lapis */
${a} .pk-berat{position:relative;height:96px;margin:-60px -28px 30px;pointer-events:none;filter:${Ea(6,8,".24")}}
${a} .pk-berat svg{display:block;width:100%;height:100%}
${a} .pk-ringan .pk-berat{display:none}
/* divisi 149: kaki pita kota berpijak di bukit kertas berombak (dulu alas lurus berbayang = "gedung terpotong datar") */
/* juri d149 p1: bayang di wadah membuat garis lurus selebar layar di kaki pita; bayang pindah ke siluet, bukit tanpa bayang */
${a} .pk-berat{filter:none}
${a} .pk-berat svg{filter:${Ea(6,8,".24")}}
/* juri d149 p2: bukit ber-alas rata tetap terbaca garis lurus; kaki pita kini memudar ke kertas badan (tanpa tepi) */
${a} .pk-berat::after{content:'';position:absolute;left:-6px;right:-6px;bottom:-46px;height:64px;background:linear-gradient(180deg,#F9F8F5 0,rgba(249,248,245,.9) 30%,rgba(249,248,245,0))}
/* mempelai: foto di lubang kertas berpotong (lembar tebal menindih tepi foto) */
${a} .pk-potong{position:relative;width:min(220px,66%);aspect-ratio:4/5;height:auto!important;margin-top:22px;border-radius:0!important;overflow:hidden!important;background:#D9D6D0}
${a} .pk-potong>.kh-foto-isi,${a} .pk-potong>img{position:relative;width:100%;height:100%}
${a} .pk-potong-tepi{position:absolute;inset:0;pointer-events:none;border:12px solid ${G.depan};box-shadow:inset 0 6px 10px rgba(58,54,66,.32),inset 0 0 0 1px rgba(58,54,66,.1)}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:500;color:${G.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:${G.tinta2}}
${a} .kh-ortu,${a} .kh-ortu b{color:${G.tinta}}
${a} .kh-ig{font-size:14px;color:${G.tinta2}}
/* kartu = lembar kertas tebal timbul berbayang */
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:24px 20px 20px;border:0;border-radius:2px;background:${G.depan};color:${G.tinta};box-shadow:0 1px 0 #FFFFFF inset,0 18px 22px -16px rgba(58,54,66,.45),0 2px 3px rgba(58,54,66,.12)}
${a} .kh-acara-kartu *{color:${G.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${G.tinta2}!important}
${a} .kh-btn{border-radius:0;border-color:${G.tinta};color:${G.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${G.tinta};border-color:${G.tinta};color:#FCFBF9}
${a} .kh-hitung>div{border:0;border-radius:2px;padding:16px 0 14px;background:${G.depan};color:${G.tinta};box-shadow:0 12px 16px -12px rgba(58,54,66,.45)}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${G.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${G.tinta2}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:14px;padding:14px 0 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;border:7px solid ${G.depan};box-shadow:0 14px 18px -12px rgba(58,54,66,.5);overflow:hidden!important}
${a} .tu-fb.tu-fb-penutup{width:124px;height:156px;border-radius:0;border:7px solid ${G.depan};box-shadow:0 14px 18px -12px rgba(58,54,66,.5)}
${a} .kh-rek{border:0;border-radius:2px;background:${G.depan};color:${G.tinta};box-shadow:0 12px 16px -12px rgba(58,54,66,.45)}
${a} .kh-rek *{color:${G.tinta}}
${a} .kh-f label{color:${G.tinta2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(58,54,66,.25);border-radius:0;background:#FFFFFF;color:${G.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${G.tinta};color:${G.tinta}}
${a} .kh-uc{border-top:1px solid rgba(58,54,66,.16)}
${a} .kh-uc b{font-size:14px;color:${G.tinta}}
${a} .kh-uc span{font-size:14px;color:${G.tinta2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-size:44px;color:${G.tinta};text-shadow:0 1px 0 #FFFFFF}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${G.tinta2}}
@media (prefers-reduced-motion:reduce){${a} .pk-sampul *,${a} .pk-hero *,${a} .kh-sek::after{animation:none!important}}
`}const Xc={tema:Rc,idAkar:"minimalisPutihKertas",aw:"pk",durasiBuka:2300,kamus:fa(),adegan:"studio",bingkai:Zc,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Yc,sampul:Uc,hero:Oc,tirai:(a,t,e)=>Vc(a,e),sesudah:(a,t)=>{Qc(a),Ot(a,Wl,t)}},Z={malam:"#0C1630",malam2:"#16274B",cakrawala:"#3A4F7C",lampu:"#F7C766",merah:"#B5433A",kuningan:"#D5AC5E",kuninganTua:"#8E6C33",krem:"#F2E5C7",karcis:"#C9D3A6",tinta:"#1D2440"};function Po(a){let t=a>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const Ha=a=>(Math.round(a*10)/10).toString();function Ys(a){const t=Po(a?23:9);let e="";for(let n=0;n<26;n+=1){const r=t()*360,o=t()*330,s=.5+t()*(a?1.1:1.6);e+=`<circle cx="${Ha(r)}" cy="${Ha(o)}" r="${Ha(s)}"/>`}return`<svg viewBox="0 0 360 420" aria-hidden="true"><g fill="#FFF4DA">${e}</g></svg>`}const Wc='<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="kmh" r=".5"><stop offset=".3" stop-color="#FFE9B8" stop-opacity=".45"/><stop offset="1" stop-color="#FFE9B8" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="60" r="60" fill="url(#kmh)"/><path d="M72 32a30 30 0 1 0 0 56a24 24 0 1 1 0-56Z" fill="#FFF0C8"/></svg>',Jc=(()=>{const a=Po(51);let t="";for(let e=0;e<30;e+=1)t+=`<circle cx="${Ha(a()*360)}" cy="${Ha(78+a()*34)}" r="${Ha(.8+a()*1.2)}"/>`;return`<svg viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C50 36 96 40 142 56S230 76 280 50S340 34 360 40V120H0Z" fill="#1A2A50"/><path d="M0 84C64 66 120 72 176 82S290 96 360 74V120H0Z" fill="#132241"/><g fill="#F7C766" fill-opacity=".85">${t}</g></svg>`})(),Jl=(()=>{let a="";for(let e=0;e<18;e+=1){const n=e*20;a+=`<path d="M${n} 104h20v10c0 8-4 14-10 18c-6-4-10-10-10-18Z"/><circle cx="${n+10}" cy="114" r="2.6" fill="#0C1630"/>`}let t="";for(let e=0;e<6;e+=1){const n=6+e*70;t+=`<path d="M${n} 96Q${n+35} 50 ${n+70} 96" fill="none" stroke="#24345C" stroke-width="3"/><path d="M${n+35} 73V96" stroke="#24345C" stroke-width="2"/>`}return`<svg viewBox="0 0 360 150" aria-hidden="true"><defs><linearGradient id="kma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B142B"/><stop offset="1" stop-color="#1B2B50"/></linearGradient><linearGradient id="kmr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6CF9C"/><stop offset="1" stop-color="#B99A61"/></linearGradient></defs><path d="M0 0H360V100H0Z" fill="url(#kma)"/>${t}<rect x="0" y="94" width="360" height="12" fill="#2E2A2C"/><rect x="0" y="94" width="360" height="2" fill="#F7C766" fill-opacity=".5"/><g fill="url(#kmr)">${a}</g></svg>`})(),Xs='<svg viewBox="0 0 30 520" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="kmt" x1="0" x2="1"><stop offset="0" stop-color="#3E5180"/><stop offset=".35" stop-color="#1D2A4A"/><stop offset="1" stop-color="#0E1730"/></linearGradient></defs><rect x="10" y="0" width="10" height="520" fill="url(#kmt)"/><path d="M0 0H30L20 30H10Z" fill="#1D2A4A"/><path d="M15 26C4 30 -2 44 2 60M15 26C26 30 32 44 28 60" fill="none" stroke="#2E3E66" stroke-width="2.4"/><rect x="6" y="490" width="18" height="30" fill="#1D2A4A"/><rect x="10" y="200" width="10" height="3" fill="#D5AC5E"/></svg>',lo='<svg viewBox="0 0 90 150" aria-hidden="true"><defs><radialGradient id="kml" cx="50%" cy="58%" r="50%"><stop offset="0" stop-color="#FFE6A8" stop-opacity=".75"/><stop offset=".35" stop-color="#F7C766" stop-opacity=".28"/><stop offset="1" stop-color="#F7C766" stop-opacity="0"/></radialGradient></defs><circle cx="45" cy="86" r="45" fill="url(#kml)"/><path d="M45 0V58" stroke="#1D2A4A" stroke-width="2"/><path d="M28 70L45 56L62 70Z" fill="#1D2A4A"/><rect x="27" y="68" width="36" height="3" fill="#D5AC5E"/><ellipse cx="45" cy="80" rx="11" ry="12" fill="#FFF1C4"/><ellipse cx="42" cy="77" rx="4" ry="5" fill="#FFFFFF" fill-opacity=".8"/></svg>',ql='<svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="kmp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBF1D6"/><stop offset=".55" stop-color="#F2E5C7"/><stop offset="1" stop-color="#D9C79E"/></linearGradient></defs><path d="M60 0V22M240 0V22" stroke="#1D2A4A" stroke-width="3"/><rect x="2" y="20" width="296" height="128" rx="10" fill="#14214A"/><rect x="9" y="27" width="282" height="114" rx="6" fill="url(#kmp)"/><rect x="15" y="33" width="270" height="102" rx="4" fill="none" stroke="#14214A" stroke-width="1.4"/><g fill="#9A8B6A"><circle cx="20" cy="38" r="1.8"/><circle cx="280" cy="38" r="1.8"/><circle cx="20" cy="130" r="1.8"/><circle cx="280" cy="130" r="1.8"/></g></svg>',qc=(()=>{let a="";for(let t=0;t<12;t+=1){const e=t*Math.PI/6;a+=`<path d="M${Ha(35+Math.sin(e)*21)} ${Ha(62-Math.cos(e)*21)}L${Ha(35+Math.sin(e)*24)} ${Ha(62-Math.cos(e)*24)}"/>`}return`<svg viewBox="0 0 70 96" aria-hidden="true"><path d="M35 0V30" stroke="#1D2A4A" stroke-width="2.4"/><circle cx="35" cy="62" r="31" fill="#1D2A4A"/><circle cx="35" cy="62" r="27" fill="#FBF1D6"/><g stroke="#14214A" stroke-width="1.6">${a}</g><path d="M35 62V45M35 62L47 68" stroke="#14214A" stroke-width="2.4" stroke-linecap="round"/><circle cx="35" cy="62" r="2.2" fill="#B5433A"/></svg>`})(),am=(()=>{let a="";for(let t=0;t<12;t+=1){const e=t*Math.PI/6;a+=`<path d="M30 30L${Ha(30+Math.cos(e)*24)} ${Ha(30+Math.sin(e)*24)}"/>`}return`<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="29" fill="#2B1A1C"/><circle cx="30" cy="30" r="26" fill="#A73C34"/><circle cx="30" cy="30" r="23" fill="#2B1A1C"/><g stroke="#B5433A" stroke-width="2.6">${a}</g><circle cx="30" cy="30" r="6" fill="#B5433A"/><circle cx="30" cy="30" r="2.4" fill="#D5AC5E"/><path d="M22 36Q30 50 38 36Z" fill="#4A1814"/><path d="M8 18A26 26 0 0 1 30 4" fill="none" stroke="#F7C766" stroke-opacity=".7" stroke-width="1.6"/></svg>`})(),tm='<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#2B1A1C"/><circle cx="15" cy="15" r="11" fill="#A73C34"/><circle cx="15" cy="15" r="9" fill="#2B1A1C"/><path d="M15 6V24M6 15H24M9 9L21 21M21 9L9 21" stroke="#B5433A" stroke-width="1.8"/><circle cx="15" cy="15" r="3" fill="#D5AC5E"/></svg>',em=(()=>{const a=(n,r,o,s)=>{let p="";for(let l=0;l<=s;l+=1)p+=`<circle cx="${Ha(n+(r-n)*l/s)}" cy="${o}" r="1.1"/>`;return p},t=(n,r,o,s)=>{let p="";for(let l=0;l<=s;l+=1)p+=`<circle cx="${n}" cy="${Ha(r+(o-r)*l/s)}" r="1.1"/>`;return p};let e="";for(let n=0;n<6;n+=1)e+=`<path d="M${4+n*5} 144L${Ha(n*5.6)} 172"/>`;return`<svg viewBox="0 0 250 190" aria-hidden="true"><defs>
<linearGradient id="kmk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B7FB3"/><stop offset=".08" stop-color="#3A4C7E"/><stop offset=".45" stop-color="#1C2748"/><stop offset="1" stop-color="#0A0F20"/></linearGradient>
<linearGradient id="kmk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A5B8C"/><stop offset=".5" stop-color="#141C36"/><stop offset="1" stop-color="#070B18"/></linearGradient>
<linearGradient id="kmc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0E1530"/><stop offset=".4" stop-color="#4A5C90"/><stop offset=".55" stop-color="#2A3866"/><stop offset="1" stop-color="#0E1530"/></linearGradient>
<linearGradient id="kmb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A5A26"/><stop offset=".35" stop-color="#F3D99A"/><stop offset=".6" stop-color="#D5AC5E"/><stop offset="1" stop-color="#6E5020"/></linearGradient>
<radialGradient id="kms" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#FFE6A8" stop-opacity=".5"/><stop offset="1" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient>
<linearGradient id="kmj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFEBB5"/><stop offset="1" stop-color="#E39A40"/></linearGradient></defs>
<path d="M-70 56L18 76L18 98L-70 122Z" fill="url(#kms)"/>
<rect x="60" y="136" width="150" height="22" fill="#070B18"/>
<rect x="54" y="66" width="124" height="60" fill="url(#kmk)"/>
<path d="M54 68H178" stroke="#AFC0EA" stroke-opacity=".75" stroke-width="1.6"/>
<g fill="url(#kmb)"><rect x="80" y="66" width="5" height="60"/><rect x="116" y="66" width="5" height="60"/><rect x="152" y="66" width="5" height="60"/></g>
<g fill="#8FA2D2" fill-opacity=".7">${t(78,72,120,8)}${t(114,72,120,8)}${t(150,72,120,8)}</g>
<rect x="22" y="60" width="36" height="70" rx="4" fill="url(#kmk2)"/><path d="M24 62H56" stroke="#AFC0EA" stroke-opacity=".6" stroke-width="1.4"/>
<g fill="#8FA2D2" fill-opacity=".75">${t(26,66,124,9)}${t(54,66,124,9)}</g>
<path d="M30 60V30H48V60Z" fill="url(#kmc)"/><path d="M25 22H53L49 32H29Z" fill="url(#kmb)"/><path d="M27 22H51" stroke="#FFF0C8" stroke-width="1.2"/>
<path d="M90 66C90 50 98 44 106 44C114 44 122 50 122 66Z" fill="url(#kmb)"/><path d="M96 52C99 48 104 47 108 48" stroke="#FFF4D2" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="86" y="64" width="40" height="4" rx="1" fill="#7A5A26"/>
<path d="M132 66C132 56 137 52 142 52C147 52 152 56 152 66Z" fill="url(#kmk2)"/><path d="M136 56C138 54 141 53 144 54" stroke="#AFC0EA" stroke-width="1.2" fill="none"/>
<rect x="164" y="48" width="4" height="18" fill="url(#kmb)"/><path d="M161 48H171L169 44H163Z" fill="#F3D99A"/>
<path d="M26 88H176" stroke="#D5AC5E" stroke-width="1.6"/><g fill="#D5AC5E"><rect x="46" y="88" width="1.6" height="6"/><rect x="100" y="88" width="1.6" height="6"/><rect x="140" y="88" width="1.6" height="6"/></g>
<path d="M172 40Q206 26 248 34V42H172Z" fill="#141C36"/><path d="M172 40Q206 26 248 34" stroke="#AFC0EA" stroke-opacity=".8" stroke-width="1.6" fill="none"/>
<rect x="176" y="40" width="64" height="98" fill="url(#kmk)"/><path d="M176 42H240" stroke="#AFC0EA" stroke-opacity=".6" stroke-width="1.4"/>
<rect x="186" y="50" width="42" height="34" rx="5" fill="url(#kmj)"/><path d="M207 50V84M186 64H228" stroke="#2A2014" stroke-width="2"/><rect x="186" y="50" width="42" height="34" rx="5" fill="none" stroke="#D5AC5E" stroke-width="2.2"/>
<path d="M186 84H228L232 92H182Z" fill="#FFE6A8" fill-opacity=".22"/>
<rect x="192" y="98" width="32" height="14" rx="2" fill="url(#kmb)"/><g fill="#6E5020">${a(195,221,105,4)}</g>
<g fill="#8FA2D2" fill-opacity=".6">${a(180,236,120,10)}${t(180,46,132,12)}</g>
<rect x="18" y="124" width="226" height="7" fill="#1A2238"/><path d="M18 124H244" stroke="#AFC0EA" stroke-opacity=".7" stroke-width="1.2"/>
<rect x="18" y="131" width="226" height="7" fill="#8E2F28"/><path d="M18 131H244" stroke="#E07A6A" stroke-opacity=".6" stroke-width="1"/>
<rect x="36" y="136" width="44" height="22" rx="3" fill="url(#kmk2)"/><g fill="#D5AC5E">${a(40,76,140,5)}${a(40,76,154,5)}</g>
<rect x="80" y="139" width="40" height="3" fill="#9AA6C4"/><rect x="80" y="147" width="40" height="3" fill="#9AA6C4"/>
<rect x="4" y="118" width="28" height="22" fill="#B5433A"/><path d="M4 118H32" stroke="#F09080" stroke-width="1.2"/><circle cx="6" cy="124" r="3.4" fill="#1A2238"/><circle cx="6" cy="134" r="3.4" fill="#1A2238"/>
<g fill="none" stroke="#1D2A4A" stroke-width="3">${e}</g><path d="M2 172H34L32 142H8Z" fill="none" stroke="#3A4A70" stroke-width="1.6"/>
<rect x="14" y="74" width="18" height="22" rx="3" fill="#1A2238"/><circle cx="21" cy="85" r="8" fill="#FFF1C4"/><circle cx="21" cy="85" r="8" fill="none" stroke="#D5AC5E" stroke-width="1.6"/><circle cx="18" cy="82" r="2.8" fill="#FFFFFF"/>
</svg>`})(),im='<svg viewBox="0 0 250 190" aria-hidden="true"><defs><linearGradient id="kmbt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4EAF8"/><stop offset=".5" stop-color="#9AA6C4"/><stop offset="1" stop-color="#4A5677"/></linearGradient></defs><rect x="78" y="155" width="104" height="6" rx="3" fill="url(#kmbt)"/><path d="M100 143L132 157" stroke="#9AA6C4" stroke-width="6" stroke-linecap="round"/><rect x="94" y="139" width="14" height="10" rx="2" fill="#9AA6C4"/><g fill="#D5AC5E"><circle cx="82" cy="158" r="3"/><circle cx="130" cy="158" r="3"/><circle cx="178" cy="158" r="3"/></g></svg>',nm=(()=>{let a="";for(let t=0;t<6;t+=1){const e=22+t*50;a+=`<rect x="${e}" y="40" width="36" height="40" rx="5" fill="url(#kmg2)"/><rect x="${e}" y="40" width="36" height="40" rx="5" fill="none" stroke="#D5AC5E" stroke-width="1.6"/><path d="M${e+2} 46H${e+34}" stroke="#8E3A30" stroke-width="5" stroke-opacity=".7"/>`}return`<svg viewBox="0 0 320 170" aria-hidden="true"><defs><linearGradient id="kmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F6158"/><stop offset=".5" stop-color="#1E4540"/><stop offset="1" stop-color="#11282A"/></linearGradient><linearGradient id="kmg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE6A8"/><stop offset="1" stop-color="#E7A24A"/></linearGradient></defs>
<path d="M0 26Q160 6 320 26V30H0Z" fill="#131B33"/><rect x="0" y="26" width="320" height="104" fill="url(#kmg)"/><path d="M0 28H320" stroke="#7FB8AA" stroke-opacity=".55" stroke-width="2"/>
${a}<rect x="0" y="92" width="320" height="4" fill="#D5AC5E"/><rect x="0" y="102" width="320" height="1.5" fill="#D5AC5E" fill-opacity=".6"/>
<rect x="0" y="130" width="320" height="12" fill="#131B33"/></svg>`})();function Lr(a){const t=Po(a),e=(n,r)=>{let o="";for(let s=0;s<6;s+=1){const p=22+s*15+t()*6,l=52+n+Math.sin(s*1.3)*10-(s===2||s===3?12:0),u=(13+t()*9)*r;o+=`M${Ha(p-u)} ${Ha(l)}a${Ha(u)} ${Ha(u)} 0 1 0 ${Ha(u*2)} 0a${Ha(u)} ${Ha(u)} 0 1 0 ${Ha(-u*2)} 0Z`}return o};return`<svg viewBox="0 0 120 100" aria-hidden="true"><path d="${e(8,1)}" fill="#5D6C94" fill-opacity=".85"/><path d="${e(2,.92)}" fill="#AAB5CF"/><path d="${e(-4,.62)}" fill="#E9E3D2"/><path d="${e(-8,.3)}" fill="#FFF2D6"/></svg>`}const rm=(()=>{let a="";for(let t=0;t<24;t+=1)a+=`<rect x="${t*16}" y="10" width="10" height="8" fill="#2B2422"/>`;return`<svg viewBox="0 0 360 24" preserveAspectRatio="none" aria-hidden="true">${a}<rect x="0" y="6" width="360" height="5" fill="#5D6B8F"/><rect x="0" y="6" width="360" height="1.5" fill="#F7C766" fill-opacity=".6"/></svg>`})(),a0=(()=>{let a="";for(let t=0;t<=12;t+=1){const e=t*30,n=180+(e-180)*2.6;a+=`<path d="M${e} 16L${Ha(n)} 200"/>`}for(const t of[40,72,112,160])a+=`<path d="M-200 ${t}H560"/>`;return`<svg viewBox="0 0 360 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="kmo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3F58"/><stop offset="1" stop-color="#171C30"/></linearGradient><radialGradient id="kmo2" cx="70%" cy="20%" r="70%"><stop offset="0" stop-color="#F7C766" stop-opacity=".32"/><stop offset="1" stop-color="#F7C766" stop-opacity="0"/></radialGradient></defs><rect x="0" y="0" width="360" height="200" fill="url(#kmo)"/><rect x="0" y="0" width="360" height="200" fill="url(#kmo2)"/><g stroke="#11162A" stroke-opacity=".7" stroke-width="1.2">${a}</g><rect x="0" y="0" width="360" height="10" fill="#C9A24A"/><rect x="0" y="10" width="360" height="4" fill="#0E1222"/></svg>`})(),t0='<svg viewBox="0 0 80 330" aria-hidden="true"><defs><radialGradient id="kmlt" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE6A8" stop-opacity=".7"/><stop offset=".4" stop-color="#F7C766" stop-opacity=".22"/><stop offset="1" stop-color="#F7C766" stop-opacity="0"/></radialGradient></defs><circle cx="40" cy="44" r="40" fill="url(#kmlt)"/><rect x="36" y="64" width="8" height="266" fill="#1D2A4A"/><rect x="36" y="64" width="2" height="266" fill="#4A5B86"/><path d="M26 30L40 18L54 30Z" fill="#1D2A4A"/><rect x="28" y="30" width="24" height="30" fill="#FFE6A8"/><path d="M40 30V60M28 45H52" stroke="#1D2A4A" stroke-width="2"/><rect x="26" y="58" width="28" height="6" fill="#1D2A4A"/><rect x="30" y="316" width="20" height="14" fill="#1D2A4A"/></svg>',om='<svg viewBox="0 0 90 70" aria-hidden="true"><rect x="4" y="16" width="82" height="52" rx="6" fill="#7A4A2E"/><rect x="4" y="16" width="82" height="52" rx="6" fill="none" stroke="#4E2E1C" stroke-width="2"/><path d="M4 22H86" stroke="#B57A4C" stroke-width="1.6"/><path d="M34 16V8H56V16" fill="none" stroke="#4E2E1C" stroke-width="4"/><rect x="22" y="16" width="7" height="52" fill="#3B2316"/><rect x="61" y="16" width="7" height="52" fill="#3B2316"/><rect x="21" y="36" width="9" height="6" fill="#D5AC5E"/><rect x="60" y="36" width="9" height="6" fill="#D5AC5E"/></svg>',sm=(()=>{let a="";for(let e=0;e<24;e+=1)a+=`<rect x="${e*16}" y="70" width="10" height="7" fill="#0A1124"/>`;let t="";for(let e=0;e<5;e+=1)t+=`<rect x="${206+e*22}" y="34" width="12" height="9" rx="2" fill="#F7C766"/>`;return`<svg viewBox="0 0 360 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 62C70 50 140 54 200 60S300 64 360 56V90H0Z" fill="#0F1A36"/>${a}<rect x="0" y="66" width="360" height="4" fill="#4A5B86"/><path d="M168 28H190V50H168Z M190 30H316V50H190Z" fill="#0A1124"/><path d="M172 28V14H180V28Z" fill="#0A1124"/>${t}<circle cx="170" cy="40" r="3" fill="#FFE6A8"/><path d="M176 12C170 4 182 0 188 -2" stroke="#C9D2E6" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`})(),pm=a=>`url("data:image/svg+xml,${encodeURIComponent(a.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}")`,Ws="ilustrasi-kereta",lm="#ilustrasiKereta",Nt=va,ne=d.serif,dm={pons:{tunda:.06,lama:.22},karcis:{tunda:.42,lama:.75,jarak:380},kereta:{tunda:.5,lama:2,jarak:820},kamera:{tunda:.95,lama:1.35,jarak:400},datang:{tunda:.95,lama:1.35}},um=[["km-peron",1.15],["km-depan-benda",1.25],["km-tiang",1.05],["km-papan",1],["km-atap",1],["km-lampu",1],["km-rel",1.15],["km-bukit",1.1],["km-bulan",1],["km-bintang",1.05],["km-langit",1.05]],km=["acara","galeri","rsvp"],hm={id:Ws,nama:"Kereta Malam",keluarga:"ilustrasi",deskripsi:"Peron malam, lokomotif uap, dan nama kalian di papan stasiun. Diketuk, karcis tamu dilubangi dan keretanya berangkat.",palet:{kertas:Z.malam2,kertas2:Z.malam,tinta:Z.krem,aksen:Z.kuningan,aksen2:Z.lampu,lain:{merah:Z.merah}},font:{script:d.cormorant,serif:ne,sans:d.jost,urlStylesheet:null},pembuka:"karcis-kereta",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Peron malam"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Ws}.jpg`},Ra=(a,t,e)=>i("i",{class:`km-l ${t}`,"aria-hidden":"true"},a.svg(e));function gm(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"km-tamu"})??(p?i("p",{class:"km-tamu"},p):null),u=o?`${o.tgl.padStart(2,"0")}${o.bln}${o.tahun.slice(2)}`:"";return i("div",{class:"km-sampul"},i("i",{class:"km-langit","aria-hidden":"true"}),Ra(t,"km-bintang km-bintang-a",Ys(0)),Ra(t,"km-bintang km-bintang-b",Ys(1)),Ra(t,"km-bulan",Wc),i("div",{class:"km-bawah"},Ra(t,"km-bukit",Jc),i("div",{class:"km-kereta"},i("i",{class:"km-l km-uap km-uap-1","aria-hidden":"true"},t.svg(Lr(3))),i("i",{class:"km-l km-uap km-uap-2","aria-hidden":"true"},t.svg(Lr(7))),i("i",{class:"km-l km-uap km-uap-3","aria-hidden":"true"},t.svg(Lr(13))),Ra(t,"km-gerbong",nm),Ra(t,"km-loko",em),...[1,2,3].map(h=>Ra(t,`km-roda km-roda-${h}`,am)),...[1,2,3,4].map(h=>Ra(t,`km-roda-k km-roda-k${h}`,tm)),Ra(t,"km-batang",im)),Ra(t,"km-rel",rm),Ra(t,"km-peron",a0),i("div",{class:"km-depan-benda"},Ra(t,"km-koper",om),Ra(t,"km-tiang-lampu",t0))),i("div",{class:"km-tiang"},Ra(t,"km-tiang-kiri",Xs),Ra(t,"km-tiang-kanan",Xs)),Ra(t,"km-atap",Jl),i("div",{class:"km-lampu"},Ra(t,"km-lampu-1",lo),Ra(t,"km-lampu-2",lo)),i("div",{class:"km-papan"},i("i",{class:"km-papan-gb","aria-hidden":"true"},t.svg(ql)),i("div",{class:"km-papan-teks"},i("p",{class:"km-label"},e.judul),a.paskan(i("p",{class:"km-nama"},`${n} & ${r}`),22),i("p",{class:"km-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??""))),i("div",{class:"km-karcis"},i("div",{class:"km-karcis-isi"},i("p",{class:"km-kecil"},s),l?a.paskan(l,14):null,i("p",{class:"km-nomor"},u)),i("i",{class:"km-pons","aria-hidden":"true"})),a.tombolBuka(i("button",{type:"button",class:"km-buka"},e.teksTombol)))}function cm(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto km-cetak ${e}`},a):i("div",{class:`kh-foto km-jendela ${e}`},a,i("i",{class:"km-kaca","aria-hidden":"true"}))}function mm(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=he(a)[0],s=o?za(a,o,"km-hero-foto",!0):null;return i("section",{class:"kh-hero km-hero"},i("i",{class:"km-hero-langit","aria-hidden":"true"}),i("div",{class:"km-hero-pan"},i("i",{class:"km-hero-gerbong","aria-hidden":"true"}),i("div",{class:"km-hero-jendela"},i("div",{class:"km-hero-bidang"},s??i("div",{class:"km-hero-foto km-polos"})),i("i",{class:"km-kaca","aria-hidden":"true"})),Ra(t,"km-hero-peron",a0),i("div",{class:"km-hero-papan"},i("i",{class:"km-papan-gb","aria-hidden":"true"},t.svg(ql)),i("div",{class:"km-papan-teks"},a.paskan(i("p",{class:"km-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),20),i("p",{class:"km-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??""))),Ra(t,"km-hero-atap",Jl),Ra(t,"km-hero-jam",qc),Ra(t,"km-hero-tiang",t0)))}function bm(a,t){return km.includes(a)?i("div",{class:"km-berat","aria-hidden":"true"},t.svg(sm)):null}function $m(a){return Ya(a,"km-berat","km-ringan","rel")}const Js="radial-gradient(1.2px 1.2px at 20px 30px,rgba(255,244,218,.8),transparent),radial-gradient(1px 1px at 90px 80px,rgba(255,244,218,.6),transparent),radial-gradient(1.4px 1.4px at 150px 20px,rgba(255,244,218,.7),transparent),radial-gradient(1px 1px at 60px 130px,rgba(255,244,218,.5),transparent)";function xm(){const a=lm,t=dm,e=um.map(([n,r])=>`@keyframes km-k-${n}{to{transform:translate3d(${Math.round(t.kamera.jarak*r)}px,0,0)}}
${a}.kh-membuka .${n}{animation:km-k-${n} ${t.kamera.lama}s cubic-bezier(.55,0,.35,1) ${t.kamera.tunda}s both}`).join(`
`);return Aa(a)+Fa(a)+`
${a} .km-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${Z.malam};font-family:${d.jost};color:${Z.krem}}
${a} .km-langit{position:absolute;inset:0;background:radial-gradient(220px 160px at 76% 46%,rgba(58,79,124,.75),transparent 70%),linear-gradient(180deg,#08112A,${Z.malam} 30%,${Z.malam2} 60%,${Z.cakrawala})}
${a} .km-l{position:absolute;display:block}
${a} .km-l svg{display:block;width:100%;height:100%;overflow:visible}
${a} .km-bintang{left:0;top:calc(${Nt} + 60px);width:360px;height:420px}
@keyframes km-kelip{50%{opacity:.35}}
${a} .km-bintang-b{animation:km-kelip 4.5s ease-in-out infinite}
${a} .km-bulan{left:252px;top:calc(${Nt} + 280px);width:96px;height:96px}
/* panggung bawah berjangkar ke TEPI BAWAH layar, menyusut di layar pendek */
${a} .km-bawah{position:absolute;left:0;width:360px;height:470px;bottom:${Nt};transform-origin:50% 100%;scale:calc(1 - var(--tu-pangkas,0) / 520)}
${a} .km-bukit{left:-20px;top:0;width:400px;height:130px}
${a} .km-kereta{position:absolute;left:0;top:0;width:360px;height:400px}
${a} .km-loko{left:6px;top:96px;width:250px;height:190px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.45))}
${a} .km-gerbong{left:240px;top:124px;width:320px;height:170px}
${a} .km-roda{width:52px;height:52px;top:220px}
${a} .km-batang{left:6px;top:96px;width:250px;height:190px}
${a} .km-roda-1{left:62px}
${a} .km-roda-2{left:110px}
${a} .km-roda-3{left:158px}
${a} .km-roda-k{width:28px;height:28px;top:256px}
${a} .km-roda-k1{left:14px}
${a} .km-roda-k2{left:268px}
${a} .km-roda-k3{left:306px}
${a} .km-roda-k4{left:212px}
${a} .km-uap{width:100px;height:84px;opacity:.85;transform-origin:30% 80%}
${a} .km-uap-1{left:2px;top:40px}
${a} .km-uap-2{left:40px;top:6px;width:120px;height:100px}
${a} .km-uap-3{left:100px;top:-20px;width:86px;height:72px}
@keyframes km-kepul{50%{transform:translate3d(6px,-5px,0) scale(1.04)}}
${a} .km-uap-1{animation:km-kepul 5s ease-in-out infinite}
${a} .km-uap-2{animation:km-kepul 6.5s ease-in-out -2s infinite}
${a} .km-uap-3{animation:km-kepul 7s ease-in-out -4s infinite}
${a} .km-rel{left:0;top:274px;width:360px;height:24px}
${a} .km-peron{left:0;top:294px;width:360px;height:200px}
${a} .km-depan-benda{position:absolute;inset:0}
${a} .km-koper{left:6px;top:300px;width:70px;height:55px;filter:drop-shadow(0 8px 6px rgba(0,0,0,.45))}
${a} .km-tiang-lampu{left:296px;top:52px;width:80px;height:330px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.4))}
/* tiang besi atap: dari atap sampai lantai peron */
${a} .km-tiang{position:absolute;inset:0;pointer-events:none}
${a} .km-tiang-kiri,${a} .km-tiang-kanan{top:calc(${Nt} + 96px);bottom:calc(${Nt} + 96px);width:22px}
${a} .km-tiang-kiri{left:2px}
${a} .km-tiang-kanan{left:338px}
${a} .km-atap{left:0;top:calc(${Nt} - 8px);width:360px;height:150px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.5))}
${a} .km-lampu{position:absolute;inset:0;pointer-events:none}
${a} .km-lampu-1,${a} .km-lampu-2{top:calc(${Nt} + 112px);width:90px;height:150px;transform-origin:50% 0}
${a} .km-lampu-1{left:-14px}
${a} .km-lampu-2{left:284px}
@keyframes km-ayun{50%{transform:rotate(2deg)}}
${a} .km-lampu-1 svg,${a} .km-lampu-2 svg{animation:km-ayun 6s ease-in-out infinite;transform-origin:50% 0}
${a} .km-lampu-2 svg{animation-delay:-3s}
/* papan nama stasiun: enamel krem, nama + tanggal (data pembeli) */
${a} .km-papan{position:absolute;left:40px;width:280px;min-height:150px;top:max(116px,calc(${Nt} + 112px))}
${a} .km-papan-gb{position:absolute;inset:0;display:block;filter:drop-shadow(0 10px 10px rgba(0,0,0,.5))}
${a} .km-papan-gb svg{display:block;width:100%;height:100%}
${a} .km-papan-teks{position:relative;min-height:150px;padding:38px 24px 16px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${Z.tinta}}
${a} .km-label{font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:#5A5232}
${a} .km-nama{margin-top:6px;font-family:${ne};font-size:32px;font-weight:600;line-height:1.05;white-space:nowrap;color:#14214A}
${a} .km-tgl{margin-top:8px;padding-top:6px;border-top:1.5px solid #14214A;font-size:12px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:#14214A}
/* karcis karton kecil (hijau pupus, bukan tiket bergerigi): nama tamu */
${a} .km-karcis{position:absolute;left:92px;width:196px;bottom:max(90px,calc(${Nt} + 82px));padding:9px 14px 8px;border-radius:4px;background:linear-gradient(180deg,#D3DCB2,${Z.karcis});color:#2E3520;box-shadow:0 14px 16px -10px rgba(0,0,0,.6),inset 0 0 0 1px rgba(126,140,92,.5);transform:rotate(-1.5deg);text-align:left}
${a} .km-karcis::before{content:'';position:absolute;inset:5px;border:1px dashed rgba(70,80,48,.55);border-radius:2px;pointer-events:none}
${a} .km-karcis-isi{position:relative;padding-right:30px}
${a} .km-kecil{font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#4E5836}
${a} .km-tamu{margin-top:7px;font-family:${ne};font-size:19px;font-weight:600;line-height:1.2;color:#1F2614}
${a} .km-nomor{margin-top:2px;font-family:'Courier New',monospace;font-size:14px;font-weight:700;letter-spacing:.2em;color:#7E2E25}
/* lubang tang karcis: muncul saat diketuk (skala 0 -> 1) */
${a} .km-pons{position:absolute;right:16px;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:50%;background:${Z.malam2};box-shadow:inset 0 2px 3px rgba(0,0,0,.7),0 0 0 2px rgba(255,255,255,.25);transform:scale(0)}
${a} .km-buka{position:absolute;left:50%;bottom:max(28px,calc(${Nt} + 20px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:3px;background:linear-gradient(180deg,#E8C47A,${Z.kuningan});color:${Z.tinta};font-family:${d.jost};font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 0 22px rgba(247,199,102,.35),0 10px 16px -10px rgba(0,0,0,.7)}
/* BUKAAN */
${a}.kh-membuka .km-sampul{background:transparent}
@keyframes km-pons{to{transform:scale(1)}}
${a}.kh-membuka .km-pons{animation:km-pons ${t.pons.lama}s cubic-bezier(.3,1.6,.5,1) ${t.pons.tunda}s both}
@keyframes km-karcis{0%{transform:rotate(-1.5deg)}12%{transform:rotate(-4deg) translate3d(0,4px,0)}24%{transform:rotate(-1.5deg)}100%{transform:translate3d(-30px,${t.karcis.jarak}px,0) rotate(-14deg)}}
${a}.kh-membuka .km-karcis{animation:km-karcis ${t.karcis.lama+t.karcis.tunda}s cubic-bezier(.55,0,.75,.4) both}
@keyframes km-tombol-turun{to{transform:translate3d(-50%,200px,0)}}
${a}.kh-membuka .km-buka{pointer-events:none;animation:km-tombol-turun .7s cubic-bezier(.55,0,.75,.4) .3s both}
@keyframes km-berangkat{to{transform:translate3d(-${t.kereta.jarak}px,0,0)}}
${a}.kh-membuka .km-kereta{animation:km-berangkat ${t.kereta.lama}s cubic-bezier(.6,0,.85,.45) ${t.kereta.tunda}s both}
@keyframes km-putar{to{transform:rotate(-360deg)}}
${a}.kh-membuka .km-roda svg,${a}.kh-membuka .km-roda-k svg{animation:km-putar .8s linear ${t.kereta.tunda}s 3}
@keyframes km-engkol{0%{transform:translate3d(0,0,0)}25%{transform:translate3d(8px,-8px,0)}50%{transform:translate3d(0,-16px,0)}75%{transform:translate3d(-8px,-8px,0)}100%{transform:translate3d(0,0,0)}}
${a}.kh-membuka .km-batang{animation:km-engkol .8s linear ${t.kereta.tunda}s 3}
@keyframes km-uap-lepas{to{transform:translate3d(260px,-70px,0) scale(1.9);opacity:0}}
${a}.kh-membuka .km-uap{animation:km-uap-lepas 1.6s cubic-bezier(.3,.2,.5,1) both}
${a}.kh-membuka .km-uap-2{animation-delay:.3s}
${a}.kh-membuka .km-uap-3{animation-delay:.55s}
${e}
/* HALAMAN PERTAMA: sisi gerbong dari dekat, masuk dari KIRI (kamera ikut ke kiri) */
${a} .km-hero{background:${Z.malam};color:${Z.krem};overflow:hidden}
${a} .km-hero-langit{position:absolute;inset:0;background:${Js},linear-gradient(180deg,#08112A,${Z.malam2} 50%,#0A1228);background-size:180px 160px,180px 160px,180px 160px,180px 160px,auto}
${a} .km-hero-pan{position:absolute;inset:0}
${a} .km-hero-gerbong{position:absolute;left:-10px;right:-10px;top:calc(var(--tu-layar,720px) * .16);bottom:calc(var(--tu-layar,720px) * .13);border-radius:22px 22px 0 0;background:radial-gradient(70% 50% at 50% 40%,rgba(247,199,102,.18),transparent 70%),repeating-linear-gradient(90deg,rgba(0,0,0,.14) 0 1px,transparent 1px 30px),radial-gradient(circle at 50% 50%,#D5AC5E 1.4px,transparent 1.8px) 0 12px/18px 18px repeat-x,linear-gradient(180deg,#336A60,#1E4540 40%,#13302D);box-shadow:inset 0 3px 0 rgba(127,184,170,.5),inset 0 -14px 0 #0E1A28}
${a} .km-hero-gerbong::after{content:'';position:absolute;left:0;right:0;bottom:14px;height:4px;background:${Z.kuningan};box-shadow:0 8px 0 -2px rgba(213,172,94,.6)}
${a} .km-hero-jendela{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .22);width:min(256px,calc(var(--tu-layar,720px) * .36));aspect-ratio:4/5;transform:translateX(-50%);padding:10px;border-radius:20px;background:linear-gradient(145deg,#F0D592,${Z.kuningan} 40%,${Z.kuninganTua});box-shadow:0 0 50px rgba(247,199,102,.35),0 16px 24px -12px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.6)}
${a} .km-hero-bidang{position:relative;width:100%;height:100%;overflow:hidden;border-radius:12px;background:#2A2F45;box-shadow:inset 0 0 0 2px ${Z.kuninganTua}}
${a} .km-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%;display:block}
${a} .km-polos{background:linear-gradient(180deg,#FFE6A8,#E7A24A)}
${a} .km-kaca{position:absolute;inset:10px;border-radius:12px;pointer-events:none;background:linear-gradient(125deg,rgba(255,255,255,.22),transparent 28%,transparent 62%,rgba(255,255,255,.1) 70%,transparent 76%)}
${a} .km-hero-papan{position:absolute;left:50%;width:min(300px,86%);min-height:118px;transform:translateX(-50%);top:calc(var(--tu-layar,720px) * .22 + min(256px,calc(var(--tu-layar,720px) * .36)) * 1.25 + 18px)}
${a} .km-hero-papan .km-papan-teks{min-height:118px;padding:30px 22px 12px}
${a} .km-hero-nama{font-family:${ne};font-size:27px;font-weight:600;line-height:1.1;white-space:nowrap;color:#14214A}
${a} .km-hero-tgl{margin-top:6px;font-size:14px;font-weight:600;letter-spacing:.04em;color:#14214A}
${a} .km-hero-peron{left:0;right:0;width:100%;bottom:0;height:calc(var(--tu-layar,720px) * .13)}
${a} .km-hero-atap{left:0;top:-30px;width:360px;height:150px;width:100%;filter:drop-shadow(0 6px 8px rgba(0,0,0,.5))}
${a} .km-hero-jam{right:30px;top:82px;width:56px;height:77px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5))}
${a} .km-hero-tiang{right:-30px;bottom:-30px;width:80px;height:330px}
@keyframes km-datang{from{transform:translate3d(-${t.kamera.jarak}px,0,0)}}
@keyframes km-datang-langit{from{transform:translate3d(-80px,0,0)}}
${a}.kh-membuka .km-hero-pan{animation:km-datang ${t.datang.lama}s cubic-bezier(.55,0,.35,1) ${t.datang.tunda}s both}
${a}.kh-membuka .km-hero-langit{animation:km-datang-langit ${t.datang.lama}s cubic-bezier(.55,0,.35,1) ${t.datang.tunda}s both}
/* BADAN: malam biru menerus berbintang, teks langsung tampil (reveal mesin dinetralkan) */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${Js},linear-gradient(180deg,${Z.malam2},#0F1C3A 35%,${Z.malam2} 65%,${Z.malam});background-size:180px 160px,180px 160px,180px 160px,180px 160px,auto;background-attachment:local;color:${Z.krem}}
${a} .kh-sek{position:relative;padding:86px 28px 64px}
${a} .kh-sek-isi{position:relative;z-index:1;max-width:400px}
${a} .kh-kecil{color:${Z.lampu};font-weight:600}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:14px;height:14px;margin:0 auto 14px;border-radius:50%;background:radial-gradient(circle,#FFF1C4 30%,${Z.lampu} 60%,transparent 62%);box-shadow:0 0 16px 4px rgba(247,199,102,.45)}
${a} .kh-judul{font-family:${ne};font-size:36px;font-weight:600;line-height:1.12;color:${Z.krem}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${Z.krem}}
${a} .kh-p{font-size:17px;color:${Z.krem}}
/* satu gerak benda per bagian: lampu gantung kecil dari tepi atas (bergantian kiri-kanan), terikat gulir */
${a} .kh-sek::after{content:'';position:absolute;z-index:0;pointer-events:none;top:0;right:8px;width:56px;height:94px;--km-dari:70px;background:${pm(lo)} center top/contain no-repeat}
${a} .kh-sek:nth-of-type(2n)::after{right:auto;left:8px;--km-dari:-70px}
@keyframes km-lampu-masuk{from{transform:translate3d(var(--km-dari),0,0) rotate(6deg)}to{transform:none}}
@supports (animation-timeline:view()){${a} .kh-sek::after{animation:km-lampu-masuk linear both;animation-timeline:view();animation-range:entry 0% cover 35%}}
/* pemisah berat: rel + kereta kecil di cakrawala */
${a} .km-berat{position:relative;height:90px;margin:-58px -28px 30px;pointer-events:none}
${a} .km-berat svg{display:block;width:100%;height:100%}
${a} .km-ringan .km-berat{display:none}
/* mempelai: jendela gerbong berbingkai kuningan */
${a} .km-jendela{position:relative;width:min(220px,66%);aspect-ratio:4/5;height:auto!important;margin-top:22px;padding:8px;border-radius:18px!important;background:linear-gradient(145deg,#F0D592,${Z.kuningan} 40%,${Z.kuninganTua});box-shadow:0 0 34px rgba(247,199,102,.25),0 14px 20px -12px rgba(0,0,0,.7);overflow:visible!important}
${a} .km-jendela>.kh-foto-isi,${a} .km-jendela>img{position:relative;width:100%;height:100%;border-radius:11px;overflow:hidden}
${a} .km-jendela .km-kaca{inset:8px;border-radius:11px}
${a} .kh-nama{font-family:${ne};font-size:32px;font-weight:600;color:${Z.krem}}
${a} .kh-nama.kh-panjang{font-size:26px}
${a} .kh-dan{font-family:${d.cormorant};font-size:34px;font-style:italic;color:${Z.lampu}}
${a} .kh-ortu,${a} .kh-ortu b{color:${Z.krem}}
${a} .kh-ig{font-size:14px;color:${Z.lampu}}
/* kartu = panel gerbong hijau berlis kuningan */
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:24px 20px 20px;border:2px solid ${Z.kuningan};border-radius:14px;background:linear-gradient(180deg,#2B5C54,#183A36);color:${Z.krem};box-shadow:inset 0 0 0 4px #183A36,inset 0 0 0 5px rgba(213,172,94,.5),0 16px 22px -14px rgba(0,0,0,.8)}
${a} .kh-acara-kartu *{color:${Z.krem}}
${a} .kh-acara-nama{font-family:${ne};font-size:28px;font-weight:600}
${a} .kh-acara-tgl{font-size:11px;color:${Z.lampu}!important}
${a} .kh-btn{border-radius:3px;border-color:${Z.kuningan};color:${Z.krem};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:linear-gradient(180deg,#E8C47A,${Z.kuningan});border-color:${Z.kuningan};color:${Z.tinta}}
${a} .kh-hitung>div{border:1.5px solid ${Z.kuningan};border-radius:10px;padding:16px 0 14px;background:rgba(30,69,64,.85);color:${Z.krem}}
${a} .kh-hitung b{font-family:${ne};font-size:32px;color:${Z.krem}}
${a} .kh-hitung span{font-size:10.5px;color:${Z.lampu}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:16px;padding:14px 0 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:10px!important;border:3px solid ${Z.kuningan};box-shadow:0 14px 18px -12px rgba(0,0,0,.7);overflow:hidden!important}
${a} .tu-fb.tu-fb-penutup{width:124px;height:156px;border-radius:12px;border:4px solid ${Z.kuningan};box-shadow:0 0 24px rgba(247,199,102,.3)}
${a} .kh-rek{border:1.5px solid ${Z.kuningan};border-radius:12px;background:rgba(30,69,64,.85);color:${Z.krem}}
${a} .kh-rek *{color:${Z.krem}}
${a} .kh-f label{color:${Z.lampu}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(213,172,94,.6);border-radius:6px;background:rgba(12,22,48,.6);color:${Z.krem}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:3px;border-color:${Z.kuningan};color:${Z.krem};background:${Z.malam}}
${a} .kh-pilih label{padding:0 8px;gap:6px;font-family:${d.cormorant};font-size:17px;white-space:nowrap}
${a} .kh-uc{border-top:1px solid rgba(213,172,94,.25)}
${a} .kh-uc b{font-size:14px;color:${Z.krem}}
${a} .kh-uc span{font-size:14px;color:#C9C3B0}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${ne};font-size:40px;color:${Z.krem}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${Z.lampu}}
@media (prefers-reduced-motion:reduce){${a} .km-sampul *,${a} .km-hero *,${a} .km-hero-pan,${a} .km-hero-langit,${a} .kh-sek::after{animation:none!important}}
`}const fm={tema:hm,idAkar:"ilustrasiKereta",aw:"km",durasiBuka:2800,kamus:fa(),adegan:"senja",bingkai:cm,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:xm,sampul:gm,hero:mm,tirai:(a,t,e)=>bm(a,e),sesudah:a=>{$m(a)}},f={kertas:"#F8F2E6",kertas2:"#EFE6D4",linen:"#E9DFCF",langit:"#BFD8E6",langitTua:"#9CC1D6",sage:"#A8C29C",sageTua:"#7FA078",hutan:"#5E8160",persik:"#F4CDB0",koral:"#E48A70",koralTua:"#C46A52",mustard:"#E8C46C",kakao:"#6B4E3D",tinta:"#3E3833",sampulBuku:"#5F7E6A"};function Go(a){let t=a>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}const ja=a=>(Math.round(a*10)/10).toString(),qi=(a,t=5)=>`<path d="${a}" fill="#FFFDF8" stroke="#FFFDF8" stroke-width="${t}" stroke-linejoin="round"/>`,ym=(()=>{const a="M6 128V40C20 22 40 20 54 30C64 10 92 8 106 24C120 6 150 6 164 22C178 8 206 10 216 28C232 16 260 20 274 40V128Z";return`<svg viewBox="0 0 280 130" aria-hidden="true"><defs><linearGradient id="bpl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CBDD"/><stop offset="1" stop-color="#D8E8EE"/></linearGradient></defs>${qi(a,6)}<path d="${a}" fill="url(#bpl)"/>
<circle cx="214" cy="58" r="20" fill="#F3D27E"/><circle cx="214" cy="58" r="26" fill="none" stroke="#F3D27E" stroke-width="2" stroke-dasharray="3 5"/><circle cx="208" cy="52" r="7" fill="#FFF0BE"/>
<path d="M40 84a12 12 0 0 1 22-6a14 14 0 0 1 26 4a10 10 0 0 1 4 18H44a10 10 0 0 1-4-16Z" fill="#FFFDF8"/><path d="M44 100H92" stroke="#D6E2E6" stroke-width="2"/>
<path d="M136 62a9 9 0 0 1 16-4a11 11 0 0 1 20 3a8 8 0 0 1 2 14H140a8 8 0 0 1-4-13Z" fill="#FFFDF8"/>
<path d="M112 42l6 3l6-3M126 36l5 2l5-2" stroke="${f.tinta}" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`})(),wm=(()=>{const a="M4 78V36C40 14 80 12 120 30S200 52 240 30S290 20 296 26V78Z",t="M4 78V52C50 38 100 44 150 54S250 60 296 46V78Z";return`<svg viewBox="0 0 300 80" aria-hidden="true">${qi(a)}<path d="${a}" fill="${f.sageTua}"/>${qi(t,4)}<path d="${t}" fill="${f.sage}"/><path d="M60 60q4-6 8 0M200 62q4-6 8 0M150 66q3-5 6 0" stroke="${f.hutan}" stroke-width="1.4" fill="none"/></svg>`})(),e0=(()=>{const a="M10 118V58L55 14L100 58V118Z";let t="";for(let r=0;r<4;r+=1){const o=56-r*10,s=84-r*20,p=55-s/2;for(let l=p;l<p+s-1;l+=8)t+=`<path d="M${ja(l)} ${o}a4 4 0 0 0 8 0" fill="none" stroke="${f.koralTua}" stroke-width="1.1"/>`}let e="";for(let r=66;r<118;r+=6)e+=`<path d="M16 ${r}H94" stroke="#E4B595" stroke-width=".9"/>`;const n=r=>`<rect x="${r}" y="72" width="18" height="18" rx="2" fill="#FFE3A3"/><path d="M${r} 72q4 8 0 18M${r+18} 72q-4 8 0 18" fill="#F3B9A8"/><path d="M${r+9} 72V90M${r} 81H${r+18}" stroke="${f.kakao}" stroke-width="1.2"/><rect x="${r}" y="72" width="18" height="18" rx="2" fill="none" stroke="#FFFDF8" stroke-width="1.6"/><rect x="${r-2}" y="90" width="22" height="6" rx="1" fill="${f.kakao}"/><circle cx="${r+3}" cy="89" r="2.4" fill="${f.koral}"/><circle cx="${r+9}" cy="88" r="2.4" fill="${f.mustard}"/><circle cx="${r+15}" cy="89" r="2.4" fill="#E9A8B6"/>`;return`<svg viewBox="0 0 110 120" aria-hidden="true">${qi(a+"M74 10H86V44H74Z",6)}
<path d="M80 9C76 2 84 -2 88 -6C92 -10 98 -8 96 -4" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/><path d="M80 9C76 2 84 -2 88 -6C92 -10 98 -8 96 -4" fill="none" stroke="#E6DCCA" stroke-width="2.4" stroke-linecap="round"/>
<rect x="74" y="12" width="12" height="32" fill="${f.koralTua}"/><path d="M74 20H86M74 28H86M80 12V20M77 20V28M83 28V36" stroke="#9E4E3A" stroke-width=".8"/><rect x="72" y="9" width="16" height="5" fill="${f.kakao}"/>
<rect x="16" y="58" width="78" height="60" fill="${f.persik}"/>${e}<path d="M16 58H94V64H16Z" fill="#E2AD8C"/>
<path d="M4 62L55 12L106 62L98 64L55 24L12 64Z" fill="${f.koral}"/><path d="M20 58L55 24L90 58Z" fill="${f.koral}"/>${t}<path d="M4 62L55 12L106 62" fill="none" stroke="#FFFDF8" stroke-width="1.6" stroke-opacity=".7"/>
<circle cx="55" cy="44" r="6" fill="#FFE3A3" stroke="#FFFDF8" stroke-width="1.4"/><path d="M55 38V50M49 44H61" stroke="${f.kakao}" stroke-width="1"/>
<path d="M44 118V94a11 11 0 0 1 22 0V118Z" fill="${f.kakao}"/><path d="M47 118V95a8 8 0 0 1 16 0V118" fill="none" stroke="#8A6650" stroke-width="1.2"/><circle cx="55" cy="99" r="4.4" fill="none" stroke="${f.sageTua}" stroke-width="2.4"/><circle cx="61" cy="108" r="1.4" fill="${f.mustard}"/>
${n(21)}${n(71)}
<rect x="40" y="114" width="30" height="4" fill="#E6DCCA"/><path d="M14 118H96" stroke="${f.koralTua}" stroke-width="2"/></svg>`})();function i0(a,t=f.sageTua){const e=Go(a),n=[];for(let p=0;p<7;p+=1)n.push([20+e()*40,22+e()*44,13+e()*7]);const r=n.map(([p,l,u])=>`<circle cx="${ja(p)}" cy="${ja(l)}" r="${ja(u)}"/>`).join("");let o="";for(const[p,l,u]of n)for(let h=0;h<5;h+=1){const g=e()*360,c=Math.cos(g)*u*.55,y=Math.sin(g)*u*.55;o+=`<ellipse cx="${ja(p+c)}" cy="${ja(l+y)}" rx="${ja(u*.42)}" ry="${ja(u*.22)}" transform="rotate(${ja(g)} ${ja(p+c)} ${ja(l+y)})"/>`}const s="M38 128V74C38 66 32 60 26 54M42 128V68C42 60 50 54 56 48M40 92C46 88 50 84 52 78";return`<svg viewBox="0 0 80 130" aria-hidden="true"><g fill="#FFFDF8" stroke="#FFFDF8" stroke-width="6">${r}</g><path d="${s}" stroke="#FFFDF8" stroke-width="11" fill="none" stroke-linecap="round"/><path d="${s}" stroke="${f.kakao}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M37 128V76" stroke="#8C6A54" stroke-width="1.4"/><g fill="${f.hutan}">${r}</g><g fill="${t}">${o}</g><g fill="#D6E5C9" fill-opacity=".85">${o.split("/>").filter((p,l)=>l%3===0).join("/>")}/></g><circle cx="30" cy="40" r="2.8" fill="${f.koral}"/><circle cx="54" cy="56" r="2.8" fill="${f.koral}"/><circle cx="42" cy="28" r="2.8" fill="${f.koral}"/><circle cx="24" cy="60" r="2.2" fill="#E9A8B6"/></svg>`}const n0=i0(5),r0=i0(9,f.sage),vm=(()=>{const a="M12 108L20 60Q20 26 34 22Q48 26 48 60L50 108Z M50 108L52 58Q52 38 58 30Q62 6 70 12Q78 22 74 58L72 108Z";let t="";for(let e=0;e<9;e+=1)t+=`<circle cx="${ja(16+e*4)}" cy="${ja(56+Math.sin(e)*1.5)}" r="1.8"/>`;return`<svg viewBox="0 0 80 110" aria-hidden="true">${qi(a+"M22 22a12 12 0 1 0 24 0a12 12 0 1 0-24 0Z M52 18a11 11 0 1 0 22 0a11 11 0 1 0-22 0Z",7)}
<path d="M14 108L22 66Q24 46 34 44Q44 46 46 66L50 108Z" fill="#FBF4E6"/><path d="M18 84Q34 78 48 84M16 96Q34 90 50 96" stroke="#E8D9BE" stroke-width="1.6" fill="none"/>
<path d="M14 108Q34 100 50 108" fill="#F3E8D2"/>
<path d="M24 16Q22 30 18 58Q34 52 50 58Q46 30 44 16Z" fill="#FFFDF8" fill-opacity=".78" stroke="#E2D3B6" stroke-width="1"/><g fill="#EFE3CC">${t}</g>
<ellipse cx="34" cy="24" rx="8.5" ry="9.5" fill="#EDC3A0"/><path d="M25 24Q24 12 34 12Q44 12 43 24Q41 17 34 17Q27 17 25 24Z" fill="#3A2A22"/><circle cx="34" cy="10" r="4.6" fill="#3A2A22"/><path d="M28 12Q34 7 40 12" stroke="#F3D99A" stroke-width="1.6" fill="none"/>
<path d="M29.5 24q1.6 1.6 3.2 0M35.5 24q1.6 1.6 3.2 0" stroke="#4A3428" stroke-width="1" fill="none" stroke-linecap="round"/><circle cx="29" cy="28" r="1.8" fill="#F0A090" fill-opacity=".7"/><circle cx="39" cy="28" r="1.8" fill="#F0A090" fill-opacity=".7"/><path d="M32 29.5q2 1.6 4 0" stroke="#B5584A" stroke-width="1" fill="none" stroke-linecap="round"/>
<path d="M52 108L54 60Q54 44 62 42Q70 44 70 60L68 108Z" fill="#2F3E5C"/><path d="M57 44L62 60L67 44" fill="#FFFDF8"/><path d="M57 44L60 62L54 52Z M67 44L64 62L70 52Z" fill="#243049"/><path d="M61 48L63 48L62 58Z" fill="${f.koralTua}"/><circle cx="67" cy="54" r="2.2" fill="${f.koral}"/>
<path d="M60 104H72V108H58Z M54 104H60V108H52Z" fill="#1E2638"/>
<ellipse cx="63" cy="22" rx="8" ry="9" fill="#D9A47E"/><path d="M55 20Q55 10 63 10Q71 10 71 20Q68 15 63 16Q58 15 55 20Z" fill="#2E2520"/>
<path d="M58.5 23q1.6 1.6 3.2 0M64.5 23q1.6 1.6 3.2 0" stroke="#3A2A20" stroke-width="1" fill="none" stroke-linecap="round"/><path d="M61 27.5q2 1.6 4 0" stroke="#7A3A2E" stroke-width="1" fill="none" stroke-linecap="round"/>
<path d="M44 72Q50 77 56 72" stroke="#E2B08A" stroke-width="4.4" fill="none" stroke-linecap="round"/>
<path d="M26 70L30 82M30 70L30 82M34 70L30 82" stroke="${f.sageTua}" stroke-width="1.4"/><circle cx="26" cy="69" r="4.2" fill="${f.koral}"/><circle cx="32" cy="66" r="3.6" fill="#FFFDF8" stroke="#E2D3B6"/><circle cx="34.5" cy="71" r="3.4" fill="${f.mustard}"/><circle cx="29" cy="73" r="2.8" fill="#E9A8B6"/></svg>`})(),o0=(()=>{let a="";for(let n=0;n<16;n+=1){const r=6+n*16.5;a+=`<path d="M${ja(r)} 38V12L${ja(r+4)} 6L${ja(r+8)} 12V38Z"/>`}const t=Go(13);let e="";for(let n=0;n<18;n+=1)e+=`<circle cx="${ja(t()*270)}" cy="${ja(30+t()*8)}" r="${ja(2+t()*2)}" fill="${[f.koral,f.mustard,"#FFFDF8","#E9A8B6"][n%4]}"/>`;return`<svg viewBox="0 0 270 40" aria-hidden="true"><g fill="#FFFDF8" stroke="#D9CDB6" stroke-width="1">${a}</g><rect x="0" y="18" width="270" height="4" fill="#FFFDF8" stroke="#D9CDB6" stroke-width="1"/><rect x="0" y="28" width="270" height="4" fill="#FFFDF8" stroke="#D9CDB6" stroke-width="1"/><path d="M0 40C40 30 80 34 135 32S230 30 270 36V40Z" fill="${f.sage}"/>${e}</svg>`})(),Am=(()=>{const a=Go(21);let t="";for(let e=0;e<40;e+=1)t+=`<circle cx="${ja(10+a()*312)}" cy="${ja(40+a()*230)}" r="${ja(1.2+a()*1.6)}" fill="${[f.koral,f.mustard,"#FFFFFF",f.sageTua][e%4]}" fill-opacity=".8"/>`;return`<svg viewBox="0 0 332 280" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C80 40 160 50 240 44S320 40 332 46V280H0Z" fill="#CFE0C3"/><path d="M150 280C160 220 200 190 214 150S230 90 222 60" stroke="#F1E3C8" stroke-width="20" fill="none" stroke-linecap="round"/><ellipse cx="70" cy="200" rx="38" ry="14" fill="${f.langitTua}"/><ellipse cx="64" cy="196" rx="14" ry="4" fill="#FFFFFF" fill-opacity=".5"/>${t}</svg>`})(),uo='<svg viewBox="0 0 90 110" aria-hidden="true"><path d="M45 0V58" stroke="#B9AE9A" stroke-width="1"/><path d="M14 92a14 14 0 0 1 20-14a18 18 0 0 1 32 2a13 13 0 0 1 10 22H18a10 10 0 0 1-4-10Z" fill="#FFFDF8" stroke="#E6DCCA" stroke-width="1.2"/><path d="M20 100H74" stroke="#E6DCCA" stroke-width="2"/><circle cx="45" cy="60" r="2.4" fill="#B9AE9A"/></svg>',s0=(()=>{let a="";for(let t=0;t<12;t+=1){const e=t*Math.PI/6;a+=`<path d="M${ja(45+Math.cos(e)*26)} ${ja(45+Math.sin(e)*26)}L${ja(45+Math.cos(e+.13)*40)} ${ja(45+Math.sin(e+.13)*40)}L${ja(45+Math.cos(e+.26)*26)} ${ja(45+Math.sin(e+.26)*26)}Z"/>`}return`<svg viewBox="0 0 90 90" aria-hidden="true"><g fill="${f.mustard}" stroke="#FFFDF8" stroke-width="2">${a}</g><circle cx="45" cy="45" r="26" fill="#F3D27E" stroke="#FFFDF8" stroke-width="3"/><circle cx="38" cy="38" r="9" fill="#FFF0BE"/></svg>`})();function yi(a){const t=["M0 50C60 20 120 24 180 44S300 70 360 36V140H0Z","M0 76C70 52 140 58 200 72S310 88 360 64V140H0Z","M0 100C80 84 150 90 220 100S320 108 360 94V140H0Z"][a],e=[f.hutan,f.sageTua,f.sage][a];return`<svg viewBox="0 0 360 140" preserveAspectRatio="none" aria-hidden="true"><path d="${t}" fill="#FFFDF8" transform="translate(0 -3)"/><path d="${t}" fill="${e}"/></svg>`}const jm=`<svg viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18H34V62H0L12 40Z" fill="${f.koralTua}"/><path d="M300 18H266V62H300L288 40Z" fill="${f.koralTua}"/><path d="M24 6H276V56H24Z" fill="${f.koral}" stroke="#FFFDF8" stroke-width="3"/><path d="M24 56L34 62V56Z M276 56L266 62V56Z" fill="#8E4535"/></svg>`,Mm="repeating-linear-gradient(0deg,rgba(120,100,70,.05) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(120,100,70,.05) 0 1px,transparent 1px 3px)",Pi=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5 0 0 0 0 .42 0 0 0 0 .32 0 0 0 .08 0'/></filter><rect width='160' height='160' filter='url(#n)'/></svg>")}")`,qs=a=>`url("data:image/svg+xml,${encodeURIComponent(a.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}")`,zm=`<svg viewBox="0 0 150 22" aria-hidden="true"><path d="M20 4H130V18H20Z" fill="${f.mustard}"/><path d="M20 4H130V8H20Z" fill="#F4D995"/><path d="M20 14H130V18H20Z" fill="#C9A04C"/><rect x="130" y="4" width="10" height="14" fill="#C9C2B4"/><rect x="140" y="4" width="8" height="14" rx="3" fill="${f.koral}"/><path d="M20 4L2 11L20 18Z" fill="#EBC9A0"/><path d="M8 8.6L2 11L8 13.4Z" fill="#3E3833"/></svg>`,Fm=`<svg viewBox="0 0 110 80" aria-hidden="true"><path d="M20 6L25 18L38 19L28 27L31 40L20 33L9 40L12 27L2 19L15 18Z" fill="${f.mustard}" stroke="#FFFDF8" stroke-width="2.5" transform="rotate(-12 20 22)"/><path d="M70 30C70 22 80 20 84 28C88 20 98 22 98 30C98 40 84 48 84 48C84 48 70 40 70 30Z" fill="${f.koral}" stroke="#FFFDF8" stroke-width="2.5" transform="rotate(10 84 34)"/><path d="M40 66C48 52 64 52 70 60C62 70 48 72 40 66Z" fill="${f.sage}" stroke="#FFFDF8" stroke-width="2.5"/><path d="M42 65L66 59" stroke="${f.sageTua}" stroke-width="1"/></svg>`,Em=`<svg viewBox="0 0 26 120" aria-hidden="true"><path d="M6 0H20V106L13 98L6 106Z" fill="${f.koral}"/><path d="M6 0H10V104L6 106Z" fill="#F0A48E"/><path d="M16 0H20V106L16 102Z" fill="${f.koralTua}"/></svg>`,ap="ilustrasi-popup",Bm="#ilustrasiPopup",li=va,Tm=54,Cr=0,p0=[["bp-langit",ym,22,206,300,140,.1],["bp-bukit",wm,14,170,316,86,.28],["bp-rumah",e0,188,128,124,135,.44],["bp-pohon",n0,28,118,92,150,.56],["bp-pohon-kecil",r0,290,104,50,82,.66],["bp-pasangan",vm,122,70,94,130,.78],["bp-pagar",o0,30,20,284,42,.92]],Lm={lama:.95},Cm={tunda:1.95,lama:1.05,skala:4.2},Dm=["acara","galeri","rsvp"],_m={id:ap,nama:"Buku Pop-up",keluarga:"ilustrasi",deskripsi:"Buku pop-up terbuka di atas taplak. Diketuk, rumah, pohon, dan pasangan kertasnya berdiri satu-satu, lalu kita masuk ke dalamnya.",palet:{kertas:f.kertas,kertas2:f.kertas2,tinta:f.tinta,aksen:f.koral,aksen2:f.sageTua,lain:{langit:f.langit}},font:{script:d.cormorant,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"popup-bangun",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Buku pop-up"),kurasi:"tayang",pratinjau:`tema/pratinjau/${ap}.jpg`},at=(a,t,e)=>i("i",{class:`bp-l ${t}`,"aria-hidden":"true"},a.svg(e));function Nm(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"bp-tamu"})??(p?i("p",{class:"bp-tamu"},p):null);return i("div",{class:"bp-sampul"},i("i",{class:"bp-taplak","aria-hidden":"true"}),at(t,"bp-pensil",zm),at(t,"bp-serpih",Fm),i("div",{class:"bp-teks"},i("p",{class:"bp-label"},e.judul),a.paskan(i("p",{class:"bp-nama"},`${n} & ${r}`),24),i("p",{class:"bp-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??"")),i("div",{class:"bp-adegan"},i("div",{class:"bp-buku"},i("i",{class:"bp-sampul-buku","aria-hidden":"true"}),at(t,"bp-pembatas",Em),i("i",{class:"bp-halaman","aria-hidden":"true"},t.svg(Am)),i("i",{class:"bp-lipat","aria-hidden":"true"}),...p0.map(([u,h])=>i("div",{class:`bp-p ${u}`},i("i",{class:"bp-bayang","aria-hidden":"true"}),at(t,"bp-muka",h))))),i("div",{class:"bp-depan"},i("div",{class:"bp-kepada"},i("p",{class:"bp-kecil"},s),l?a.paskan(l,14):null),a.tombolBuka(i("button",{type:"button",class:"bp-buka"},e.teksTombol))))}function Pm(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto bp-cetak ${e}`},a):i("div",{class:`kh-foto bp-kerang ${e}`},a)}function Gm(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=he(a)[0],s=o?za(a,o,"bp-hero-foto",!0):null;return i("section",{class:"kh-hero bp-hero"},i("i",{class:"bp-hero-langit","aria-hidden":"true"}),at(t,"bp-hero-matahari",s0),at(t,"bp-hero-awan bp-hero-awan-1",uo),at(t,"bp-hero-awan bp-hero-awan-2",uo),at(t,"bp-hero-bukit bp-hero-bukit-0",yi(0)),at(t,"bp-hero-rumah",e0),at(t,"bp-hero-bukit bp-hero-bukit-1",yi(1)),at(t,"bp-hero-pohon",n0),at(t,"bp-hero-bukit bp-hero-bukit-2",yi(2)),at(t,"bp-hero-pagar",o0),at(t,"bp-hero-pohon-kecil",r0),i("div",{class:"bp-hero-kartu"},i("div",{class:"bp-hero-bidang"},s??i("div",{class:"bp-hero-foto bp-polos"})),i("i",{class:"bp-hero-tab","aria-hidden":"true"})),i("div",{class:"bp-hero-pita"},i("i",{class:"bp-hero-pita-gb","aria-hidden":"true"},t.svg(jm)),a.paskan(i("p",{class:"bp-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),18)),i("p",{class:"bp-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??""))}function Km(a,t){return Dm.includes(a)?i("div",{class:"bp-berat","aria-hidden":"true"},at(t,"bp-berat-0",yi(0)),at(t,"bp-berat-1",yi(1)),at(t,"bp-berat-2",yi(2))):null}function Hm(a){return Ya(a,"bp-berat","bp-ringan","bukit")}function Im(){const a=Bm,t=Tm,e=Cm,n=p0.map(([r,,o,s,p,l,u])=>`${a} .${r}{left:${o}px;bottom:${s}px;width:${p}px;height:${l}px}
${a}.kh-membuka .${r}{animation:bp-bangun ${Lm.lama}s cubic-bezier(.3,.7,.4,1) ${u}s both}`).join(`
`);return Aa(a)+Fa(a)+`
${a} .bp-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${f.linen};font-family:${d.jost};color:${f.tinta}}
${a} .bp-taplak{position:absolute;inset:0;background:${Pi},${Mm},radial-gradient(420px 360px at 50% 62%,#F3EBDD,transparent 72%),linear-gradient(180deg,#E4D8C6,${f.linen} 40%,#E2D5C1)}
${a} .bp-l{position:absolute;display:block}
${a} .bp-l svg{display:block;width:100%;height:100%;overflow:visible}
${a} .bp-teks{position:absolute;left:24px;right:24px;top:max(40px,calc(${li} + 34px));text-align:center}
${a} .bp-label{font-size:10.5px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:${f.kakao}}
${a} .bp-nama{margin-top:12px;font-family:${d.cormorant};font-size:44px;font-weight:600;font-style:italic;line-height:1.05;white-space:nowrap;color:${f.tinta}}
${a} .bp-tgl{display:inline-block;margin-top:12px;padding:6px 14px;background:${f.kertas};box-shadow:0 6px 10px -6px rgba(80,60,40,.5),inset 0 0 0 1px rgba(107,78,61,.2);font-size:13px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${f.kakao};transform:rotate(-1.5deg)}
/* KAMERA 3D: halaman buku direbahkan; potongan pop-up berengsel di kakinya */
${a} .bp-adegan{position:absolute;left:0;width:360px;height:440px;bottom:calc(${li} + 160px);perspective:900px;perspective-origin:50% -10%;transform-origin:62% 46%;scale:calc(1 - var(--tu-pangkas,0) / 200);translate:0 calc(var(--tu-pangkas,0) * 1px)}
${a} .bp-buku{position:absolute;left:8px;width:344px;bottom:6px;height:360px;transform-origin:50% 100%;transform:rotateX(${t}deg);transform-style:preserve-3d}
${a} .bp-sampul-buku{position:absolute;left:-9px;right:-9px;top:-8px;bottom:-12px;border-radius:7px;background:${Pi},linear-gradient(180deg,#6C8B76,${f.sampulBuku} 60%,#4E6A58);box-shadow:0 30px 40px -12px rgba(60,40,20,.55),0 4px 0 #3F5848}
${a} .bp-halaman{position:absolute;inset:0;display:block;border-radius:3px;background:${Pi},linear-gradient(90deg,${f.kertas2},${f.kertas} 12%,${f.kertas} 46%,#E0D4BE 50%,${f.kertas} 54%,${f.kertas} 88%,${f.kertas2});box-shadow:0 2px 0 #FFFDF8,0 4px 0 #E6DCC8,0 6px 0 #FFFDF8,0 8px 0 #DCD0BA}
${a} .bp-halaman svg{position:absolute;inset:12px;width:calc(100% - 24px);height:calc(100% - 24px);opacity:.92}
${a} .bp-lipat{position:absolute;left:50%;top:0;bottom:0;width:30px;margin-left:-15px;background:linear-gradient(90deg,transparent,rgba(80,60,40,.18) 45%,rgba(80,60,40,.26) 50%,rgba(80,60,40,.18) 55%,transparent)}
/* potongan: berengsel di kaki (transform-origin bawah), rebah -> tegak */
${a} .bp-p{position:absolute;transform-origin:50% 100%;transform:rotateX(${Cr}deg);transform-style:preserve-3d}
${a} .bp-muka{inset:0;filter:drop-shadow(0 2px 1px rgba(80,60,40,.25))}
/* tab lipat di kaki potongan (kertas dasar yang ditekuk ke halaman) */
${a} .bp-p::after{content:'';position:absolute;left:14%;right:14%;bottom:-5px;height:7px;border-radius:0 0 3px 3px;background:linear-gradient(180deg,#D9CDB6,#EFE6D4)}
${a} .bp-pensil{left:14px;top:max(206px,calc(${li} + 196px));width:132px;height:20px;transform:rotate(-8deg);filter:drop-shadow(0 5px 4px rgba(80,60,40,.35))}
${a} .bp-serpih{right:6px;top:max(196px,calc(${li} + 186px));width:100px;height:72px;filter:drop-shadow(0 4px 4px rgba(80,60,40,.3))}
${a} .bp-pembatas{left:62%;top:-60px;width:20px;height:96px;transform:translateZ(-2px);filter:drop-shadow(0 4px 3px rgba(80,60,40,.3))}
/* bayangan potongan di halaman (rata halaman, di bawah potongan) */
${a} .bp-bayang{position:absolute;left:8%;right:8%;bottom:0;height:22%;border-radius:50%;background:radial-gradient(closest-side,rgba(60,40,20,.28),transparent);transform-origin:50% 100%}
${n}
@keyframes bp-bangun{0%{transform:rotateX(${Cr}deg)}72%{transform:rotateX(${-t-7}deg)}100%{transform:rotateX(${-t}deg)}}
${a} .bp-depan{position:absolute;inset:0;pointer-events:none}
${a} .bp-depan>*{pointer-events:auto}
${a} .bp-kepada{position:absolute;left:50%;width:250px;transform:translateX(-50%) rotate(-1deg);bottom:max(84px,calc(${li} + 76px));padding:8px 18px 9px;text-align:center;background:${f.kertas};box-shadow:0 8px 12px -8px rgba(80,60,40,.5),inset 0 0 0 1px rgba(107,78,61,.12)}
${a} .bp-kecil{font-size:10.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:${f.kakao}}
${a} .bp-tamu{margin-top:3px;font-family:${d.cormorant};font-size:22px;font-weight:600;line-height:1.2;color:${f.tinta}}
${a} .bp-buka{position:absolute;left:50%;bottom:max(26px,calc(${li} + 18px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:24px;background:${f.koral};color:#FFFDF8;font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 3px 0 ${f.koralTua},0 12px 18px -10px rgba(120,60,40,.6)}
/* ayun kecil potongan saat rebah (kertas tersentuh angin), hanya transform */
@keyframes bp-hela{50%{transform:rotateX(${Cr-5}deg)}}
${a} .bp-pasangan,${a} .bp-pohon{animation:bp-hela 5s ease-in-out infinite}
${a} .bp-pohon{animation-duration:6s;animation-delay:-2s}
/* BUKAAN: potongan bangun satu-satu, lalu kamera masuk ke pintu rumah */
${a}.kh-membuka .bp-sampul{background:transparent}
@keyframes bp-masuk{72%{opacity:1}to{transform:scale(${e.skala});opacity:0}}
${a}.kh-membuka .bp-adegan{animation:bp-masuk ${e.lama}s cubic-bezier(.6,0,.8,.3) ${e.tunda}s both}
@keyframes bp-taplak{72%{opacity:1}to{transform:scale(1.6);opacity:0}}
${a}.kh-membuka .bp-taplak{animation:bp-taplak ${e.lama}s cubic-bezier(.6,0,.8,.3) ${e.tunda}s both}
@keyframes bp-teks-naik{to{transform:translate3d(0,-260px,0)}}
${a}.kh-membuka .bp-teks{animation:bp-teks-naik 1s cubic-bezier(.55,0,.6,.4) .3s both}
@keyframes bp-depan-turun{to{transform:translate3d(0,260px,0)}}
${a}.kh-membuka .bp-depan{animation:bp-depan-turun 1s cubic-bezier(.55,0,.6,.4) .2s both}
${a}.kh-membuka .bp-buka{pointer-events:none}
@keyframes bp-pensil-pergi{to{transform:translate3d(-240px,-120px,0) rotate(-30deg)}}
@keyframes bp-serpih-pergi{to{transform:translate3d(200px,-140px,0) rotate(20deg)}}
${a}.kh-membuka .bp-pensil{animation:bp-pensil-pergi .9s cubic-bezier(.55,0,.6,.4) .25s both}
${a}.kh-membuka .bp-serpih{animation:bp-serpih-pergi .9s cubic-bezier(.55,0,.6,.4) .35s both}
/* HALAMAN PERTAMA: panggung kertas datar berlapis; potongan ikut BANGUN (rotateX dari rebah) */
${a} .bp-hero{background:${f.langit};color:${f.tinta};overflow:hidden}
${a} .bp-hero-langit{position:absolute;inset:0;background:${Pi},radial-gradient(260px 200px at 78% 14%,#EAF3F6,transparent 70%),linear-gradient(180deg,${f.langitTua},${f.langit} 45%,#E4EEEF)}
${a} .bp-hero-matahari{right:22px;top:calc(var(--tu-layar,720px) * .05);width:78px;height:78px;filter:drop-shadow(0 6px 6px rgba(60,80,90,.3))}
${a} .bp-hero-awan{width:86px;height:105px;transform-origin:50% 0;filter:drop-shadow(0 6px 6px rgba(60,80,90,.25))}
${a} .bp-hero-awan-1{left:18px;top:-30px}
${a} .bp-hero-awan-2{left:180px;top:-50px;width:70px;height:86px}
@keyframes bp-goyang{50%{transform:rotate(3deg)}}
${a} .bp-hero-awan svg{animation:bp-goyang 6s ease-in-out infinite;transform-origin:50% 0}
${a} .bp-hero-bukit{left:-6px;right:-6px;width:auto;transform-origin:50% 100%;filter:drop-shadow(0 -4px 6px rgba(40,60,40,.25))}
${a} .bp-hero-bukit-0{bottom:-10px;height:calc(var(--tu-layar,720px) * .5)}
${a} .bp-hero-bukit-1{bottom:-10px;height:calc(var(--tu-layar,720px) * .36)}
${a} .bp-hero-bukit-2{bottom:-10px;height:calc(var(--tu-layar,720px) * .27)}
${a} .bp-hero-rumah{right:-18px;bottom:calc(var(--tu-layar,720px) * .285);width:124px;height:135px;transform-origin:50% 100%;filter:drop-shadow(0 6px 6px rgba(60,40,20,.3))}
${a} .bp-hero-pagar{left:-10px;right:-10px;width:auto;bottom:calc(var(--tu-layar,720px) * .04);height:calc(var(--tu-layar,720px) * .07);transform-origin:50% 100%;filter:drop-shadow(0 4px 4px rgba(60,40,20,.3))}
${a} .bp-hero-pohon-kecil{right:14px;bottom:calc(var(--tu-layar,720px) * .05);width:58px;height:96px;transform-origin:50% 100%;filter:drop-shadow(0 5px 5px rgba(60,40,20,.3))}
${a} .bp-hero-pohon{left:-14px;bottom:calc(var(--tu-layar,720px) * .17);width:96px;height:156px;transform-origin:50% 100%;filter:drop-shadow(0 6px 6px rgba(60,40,20,.3))}
/* kartu foto bertepi kerang bertab lipat (pop-up foto) */
${a} .bp-hero-kartu{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .15);width:min(236px,calc(var(--tu-layar,720px) * .34));aspect-ratio:4/5;margin-left:calc(min(236px,calc(var(--tu-layar,720px) * .34)) / -2);padding:12px;background:radial-gradient(circle at 50% 50%,#FFFDF8 6px,transparent 6.5px) -6px -6px/16px 16px,#FFFDF8;border-radius:6px;box-shadow:0 22px 26px -16px rgba(60,40,20,.6),0 2px 3px rgba(60,40,20,.2);transform-origin:50% 100%;transform:rotate(-2deg)}
${a} .bp-hero-kartu::before{content:'';position:absolute;inset:-6px;z-index:-1;border-radius:12px;background:radial-gradient(circle,#FFFDF8 6px,transparent 6.6px) 0 0/14px 14px}
${a} .bp-hero-bidang{position:relative;width:100%;height:100%;overflow:hidden;border-radius:3px;background:#C9D9CF}
${a} .bp-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%;display:block}
${a} .bp-polos{background:linear-gradient(180deg,${f.langit},${f.sage})}
${a} .bp-hero-tab{position:absolute;left:30%;right:30%;bottom:-16px;height:18px;background:${f.kertas2};border-radius:0 0 8px 8px;box-shadow:inset 0 3px 3px -2px rgba(60,40,20,.35)}
${a} .bp-hero-pita{position:absolute;z-index:2;left:50%;width:min(270px,76%);height:70px;transform:translateX(-50%);top:calc(var(--tu-layar,720px) * .15 + min(236px,calc(var(--tu-layar,720px) * .34)) * 1.25 + 26px)}
${a} .bp-hero-pita-gb{position:absolute;inset:0;display:block;filter:drop-shadow(0 8px 8px rgba(80,40,30,.35))}
${a} .bp-hero-pita-gb svg{display:block;width:100%;height:100%}
${a} .bp-hero-nama{position:absolute;left:40px;right:40px;top:6px;height:50px;display:flex;align-items:center;justify-content:center;font-family:${d.cormorant};font-size:28px;font-weight:600;font-style:italic;white-space:nowrap;color:#FFFDF8;text-shadow:0 1px 0 rgba(120,50,30,.5)}
${a} .bp-hero-tgl{position:absolute;left:50%;transform:translateX(-50%) rotate(1.5deg);top:calc(var(--tu-layar,720px) * .15 + min(236px,calc(var(--tu-layar,720px) * .34)) * 1.25 + 104px);padding:6px 14px;background:${f.kertas};box-shadow:0 6px 10px -6px rgba(80,60,40,.5);font-size:14px;font-weight:600;letter-spacing:.06em;white-space:nowrap;color:${f.kakao}}
@keyframes bp-hero-bangun{from{transform:perspective(700px) rotateX(78deg)}}
@keyframes bp-hero-kartu{from{transform:perspective(700px) rotateX(78deg) rotate(-2deg)}to{transform:rotate(-2deg)}}
${a}.kh-membuka .bp-hero-rumah{animation:bp-hero-bangun .9s cubic-bezier(.3,.7,.4,1) ${e.tunda+.55}s both}
${a}.kh-membuka .bp-hero-pohon{animation:bp-hero-bangun .9s cubic-bezier(.3,.7,.4,1) ${e.tunda+.7}s both}
${a}.kh-membuka .bp-hero-kartu{animation:bp-hero-kartu 1s cubic-bezier(.3,.7,.4,1) ${e.tunda+.4}s both}
/* BADAN: halaman kertas krem menerus, teks langsung tampil (reveal mesin dinetralkan) */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${Pi},linear-gradient(180deg,${f.kertas},#F3EBDC 40%,${f.kertas} 70%,#F1E8D8);background-attachment:local;color:${f.tinta}}
${a} .kh-sek{position:relative;padding:92px 28px 64px}
${a} .kh-sek-isi{position:relative;z-index:1;max-width:400px}
${a} .kh-kecil{color:${f.koralTua};font-weight:600}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:30px;height:30px;margin:0 auto 10px;background:${qs(s0)} center/contain no-repeat}
${a} .kh-judul{font-family:${d.cormorant};font-size:40px;font-weight:600;font-style:italic;line-height:1.08;color:${f.tinta}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:22px;line-height:1.5;font-style:italic;color:${f.tinta}}
${a} .kh-p{font-size:17px;color:${f.tinta}}
/* satu gerak benda per bagian: awan kertas bergantung benang dari tepi atas (bergantian), terikat gulir */
${a} .kh-sek::after{content:'';position:absolute;z-index:0;pointer-events:none;top:-6px;right:10px;width:62px;height:76px;--bp-dari:70px;background:${qs(uo)} center top/contain no-repeat;filter:drop-shadow(0 6px 5px rgba(80,60,40,.22))}
${a} .kh-sek:nth-of-type(2n)::after{right:auto;left:10px;--bp-dari:-70px}
@keyframes bp-awan-masuk{from{transform:translate3d(var(--bp-dari),0,0) rotate(-8deg)}to{transform:none}}
@supports (animation-timeline:view()){${a} .kh-sek::after{animation:bp-awan-masuk linear both;animation-timeline:view();animation-range:entry 0% cover 35%}}
/* pemisah berat: bukit kertas tiga lapis */
${a} .bp-berat{position:relative;height:96px;margin:-60px -28px 30px;pointer-events:none}
${a} .bp-berat .bp-l{left:0;width:100%;bottom:0;filter:drop-shadow(0 -3px 4px rgba(40,60,40,.22))}
${a} .bp-berat-0{height:96px}
${a} .bp-berat-1{height:78px}
${a} .bp-berat-2{height:58px}
${a} .bp-ringan .bp-berat{display:none}
/* mempelai: kartu tepi kerang */
${a} .bp-kerang{position:relative;width:min(220px,66%);aspect-ratio:4/5;height:auto!important;margin-top:24px;padding:10px;border-radius:6px!important;background:#FFFDF8;box-shadow:0 18px 22px -14px rgba(60,40,20,.55);overflow:visible!important}
${a} .bp-kerang::before{content:'';position:absolute;inset:-6px;z-index:-1;border-radius:12px;background:radial-gradient(circle,#FFFDF8 6px,transparent 6.6px) 0 0/14px 14px}
${a} .bp-kerang>.kh-foto-isi,${a} .bp-kerang>img{position:relative;width:100%;height:100%;border-radius:3px;overflow:hidden}
${a} .kh-orang .bp-kerang{transform:rotate(-1.5deg)}
${a} .kh-orang:nth-of-type(2n) .bp-kerang{transform:rotate(1.5deg)}
${a} .kh-nama{font-family:${d.cormorant};font-size:36px;font-weight:600;font-style:italic;color:${f.tinta}}
${a} .kh-nama.kh-panjang{font-size:29px}
${a} .kh-dan{font-family:${d.cormorant};font-size:36px;font-style:italic;color:#A9472F}
${a} .kh-ortu,${a} .kh-ortu b{color:${f.tinta}}
${a} .kh-ig{font-size:14px;color:${f.kakao}}
/* kartu = kartu pop-up berbayang dengan tab lipat di kaki */
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:24px 20px 22px;border:0;border-radius:8px;background:#FFFDF8;color:${f.tinta};box-shadow:0 18px 22px -14px rgba(60,40,20,.5),0 1px 2px rgba(60,40,20,.15),inset 0 -4px 0 ${f.sage}}
${a} .kh-acara-kartu *{color:${f.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:30px;font-weight:600;font-style:italic}
${a} .kh-acara-tgl{font-size:11px;color:${f.koralTua}!important}
${a} .kh-btn{border-radius:22px;border-color:${f.koral};color:${f.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${f.koral};border-color:${f.koral};color:#FFFDF8}
${a} .kh-hitung>div{border:0;border-radius:10px;padding:16px 0 14px;background:#FFFDF8;color:${f.tinta};box-shadow:0 12px 16px -12px rgba(60,40,20,.45),inset 0 -3px 0 ${f.langit}}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${f.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${f.kakao}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 56px);max-width:none;margin-left:-28px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:18px 14px;padding:14px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:4px!important;border:8px solid #FFFDF8;box-shadow:0 14px 18px -12px rgba(60,40,20,.5);overflow:hidden!important}
${a} .kh-galeri>.kh-bfoto:nth-child(2n){transform:rotate(1.6deg)}
${a} .kh-galeri>.kh-bfoto:nth-child(2n+1){transform:rotate(-1.4deg)}
${a} .tu-fb.tu-fb-penutup{width:124px;height:156px;border-radius:4px;border:7px solid #FFFDF8;box-shadow:0 14px 18px -12px rgba(60,40,20,.5);transform:rotate(-2deg)}
${a} .kh-rek{border:0;border-radius:8px;background:#FFFDF8;color:${f.tinta};box-shadow:0 12px 16px -12px rgba(60,40,20,.45)}
${a} .kh-rek *{color:${f.tinta}}
${a} .kh-f label{color:${f.kakao}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(107,78,61,.3);border-radius:8px;background:#FFFDF8;color:${f.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:22px;border-color:${f.koral};color:${f.tinta}}
${a} .kh-uc{border-top:1px dashed rgba(107,78,61,.3)}
${a} .kh-uc b{font-size:14px;color:${f.tinta}}
${a} .kh-uc span{font-size:14px;color:${f.kakao}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-size:44px;font-style:italic;color:${f.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${f.kakao}}
@media (prefers-reduced-motion:reduce){${a} .bp-sampul *,${a} .bp-hero *,${a} .kh-sek::after{animation:none!important}}
`}const Sm={tema:_m,idAkar:"ilustrasiPopup",aw:"bp",durasiBuka:3300,kamus:fa(),adegan:"taman",bingkai:Pm,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Im,sampul:Nm,hero:Gm,tirai:(a,t,e)=>Km(a,e),sesudah:a=>{Hm(a)}},ko={"a161-t-buket-atas":[480,447],"a161-t-buket-bawah":[460,530],"a161-t-sulur-kiri":[150,826],"a161-t-sulur-kanan":[150,662],"a161-t-kuntum-a":[130,191],"a161-t-kuntum-b":[120,181],"a161-t-kuntum-c":[130,145],"a161-lengkung":[560,910],"a161-bunga-a":[460,597],"a161-bunga-b":[440,525],"a161-pampas-kabur":[380,562],"a161-lampu":[150,699],"a161-pita":[560,419],"a161-ikon-lengkung":[150,187],"a161-ikon-cincin":[170,114],"a161-ikon-lampu":[150,217],"a161-ikon-jam-bunga":[170,171],"a161-ikon-merpati":[190,128],"a161-ikon-amplop":[170,117],"a161-taman":[720,332],"a161-ubin":[256,256]},tp="elegan-amplop-timbul",Rm="#eleganAmplopTimbul",we="'Pinyon Script','Great Vibes',cursive",ep=va,J={kertas:"#F1ECE2",kertas2:"#E9E2D4",tinta:"#5F574E",tinta2:"#7C7366",emas:"#A88A4E",emas2:"#D6BF86",lilin:["#FFFDF6","#EFE6D2","#C9B998"]},Um={x:180,y:360},Zm={retak:{tunda:.05,lama:.9},atas:{tunda:.85,lama:1.3},bawah:{tunda:1,lama:1.3},samping:{tunda:1.15,lama:1.3}},le={segel:"t3-segel-gading",pampasKiri:"t3-pampas-kiri",pampasKanan:"t3-pampas-kanan"},Dr={pampasKiri:{kx:-200,ky:130,ks:1.7,kr:-18},pampasKabur:{kx:240,ky:60,ks:1.9,kr:14},pita:{kx:-20,ky:560,ks:1.15,kr:9}},Om=["acara","galeri","rsvp"],ut=a=>Object.prototype.hasOwnProperty.call(ko,a),Zt=(a,t)=>ut(a)?Math.round(t*ko[a][1]/ko[a][0]):t,Vm={id:tp,nama:"Amplop Timbul",keluarga:"elegan",deskripsi:"Amplop putih penuh bunga timbul tanpa tinta, disegel lilin gading berinisial kalian. Diketuk, segelnya retak dan keempat lidah amplop terbuka.",palet:{kertas:J.kertas,kertas2:J.kertas2,tinta:J.tinta,aksen:J.emas,aksen2:J.tinta2,lain:{emas2:J.emas2}},font:{script:we,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"amplop-mekar",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Amplop timbul"),kurasi:"tayang",paket:"basic",pratinjau:`tema/pratinjau/${tp}.jpg`},Qm=[],Qi=360,Yi=720,{x:He,y:Ie}=Um,fn={atas:`M0 0H${Qi}L${He} ${Ie}Z`,bawah:`M0 ${Yi}H${Qi}L${He} ${Ie}Z`,kiri:`M0 0V${Yi}L${He} ${Ie}Z`,kanan:`M${Qi} 0V${Yi}L${He} ${Ie}Z`},l0={atas:[{n:"a161-t-buket-atas",x:62,y:30,w:236,g:0}],kiri:[{n:"a161-t-sulur-kiri",x:12,y:176,w:56,g:1},{n:"a161-t-kuntum-a",x:74,y:318,w:44,g:4}],kanan:[{n:"a161-t-sulur-kanan",x:292,y:182,w:56,g:2},{n:"a161-t-kuntum-b",x:252,y:424,w:40,g:5}],bawah:[{n:"a161-t-buket-bawah",x:74,y:552,w:212,g:3}]},Dn=Object.entries(l0).flatMap(([a,t])=>t.map(e=>({...e,lidah:a}))).filter(a=>ut(a.n)).sort((a,t)=>a.g-t.g);Object.fromEntries(Dn.map(a=>{const t=Zt(a.n,a.w);return[a.n.replace("a161-t-",""),[Math.round((a.x+a.w/2)/Qi*1e3)/10,Math.round((a.y+t/2)/Yi*1e3)/10,a.w,t,a.g]]}));const Ym=7.2,yn={x:70,y:226,w:220},_r={atas:Ie+46,lebar:156},Xm=Ip("at-segel",J.lilin,5);function Wm(a){const t=a==="atas"?"0":a==="kiri"?".025":a==="kanan"?".055":".04";return`<svg viewBox="0 0 ${Qi} ${Yi}" preserveAspectRatio="xMidYMid slice"><path d="${fn[a]}" fill="${J.kertas}"/><path d="${fn[a]}" fill="#3A2E20" opacity="${t}"/><path d="${fn[a]}" fill="none" stroke="#7A6A55" stroke-opacity=".18" stroke-width="2.4"/><path d="${fn[a]}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".8" transform="translate(-.6 -.8)"/></svg>`}const Jm='<svg viewBox="0 0 140 150" preserveAspectRatio="none"><path d="M0 0H140V150L70 132L0 150Z" fill="#FFFEFA"/><path d="M5 4H135V142L70 125L5 142Z" fill="none" stroke="#A88A4E" stroke-opacity=".45" stroke-width="1"/></svg>',qm='<svg viewBox="0 0 200 200"><path d="M96 14l8 26-10 18 12 22-9 20 11 24-8 22 9 22-6 18" fill="none" stroke="#9C8B6C" stroke-width="2.4" stroke-linejoin="round"/><path d="M96 14l8 26-10 18 12 22-9 20 11 24-8 22 9 22-6 18" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1" transform="translate(1.5 0)"/></svg>';function a1(a,t,e,n){const[r,o]=jo(t.nama()),s=i("span",{class:"at-mono","aria-hidden":"true"},r,i("small",{},"&"),o),p=Ma(le.segel),l=[i("i",{class:`at-lilin${p?" at-lilin-gbr":""}`,"aria-hidden":"true"},p?null:t.svg(Xm)),s],u=()=>i("span",{class:"at-mono-kilau","aria-hidden":"true"},i("i",{class:"hv-sapu hv-hidup"}));l.push(i("i",{class:"at-retak","aria-hidden":"true"},t.svg(qm)));const h=g=>i("span",{class:`at-belah at-belah-${g}`},i("span",{class:"at-belah-isi"},...l.map(c=>c.cloneNode(!0))));return a.tombolBuka(i("button",{type:"button",class:e,"aria-label":a.data.bagian.sampul.isi.teksTombol},h("kiri"),h("kanan"),u()))}const t1=a=>ut(a.n)?ka(`at-motif at-m-${a.n.replace("a161-t-","")}`):null;function e1(a,t){const e=a.data.bagian.sampul.isi,[n,r]=wa(e.sapaanTamu),o=a.namaTamu({class:"at-tamu"})??(r?i("p",{class:"at-tamu"},r):null),[s,p]=t.nama(),l=(c,...y)=>i("div",{class:`at-lidah at-${c}`},i("i",{class:"at-lidah-gbr","aria-hidden":"true"},t.svg(Wm(c))),...l0[c].map(t1),...y),u=a1(a,t,"at-segel"),h=i("div",{class:"at-kartu-kecil"},i("i",{class:"at-label-ekor","aria-hidden":"true"},t.svg(Jm)),a.paskan(i("p",{class:"at-nama"},s,i("span",{class:"at-dan"}," & "),p),15),i("p",{class:"at-kecil"},n),o?a.paskan(o,14):null,i("p",{class:"at-ajak","aria-hidden":"true"},e.teksTombol));h.addEventListener("click",()=>u.click());const g=ut("a161-pita")?ka("at-pita"):null;return i("div",{class:"at-sampul"},i("i",{class:"at-sembur","aria-hidden":"true"}),i("div",{class:"at-panggung"},l("kiri"),l("kanan"),l("bawah",h),l("atas")),g,ka("at-kilau","at-kilau-h"),u,kt("at-serpih",8),i("i",{class:"at-kilat","aria-hidden":"true"}),Oa("at-pampas-kiri",le.pampasKiri,"at-pampas-kiri-h"),ut("a161-pampas-kabur")?ka("at-pampas-kabur","at-pampas-kabur-h"):null)}function i1(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto at-cetak ${e}`},a):i("div",{class:`kh-foto at-lonjong ${e}`},a)}const di={x:60,y:44,w:240},n1={kiri:.125,atas:.3,kanan:.89,bawah:.95},r1=[{n:"taman",g:"a161-taman",x:-100,y:110,w:560,z:1,px:44,dari:"translate3d(0,-30px,0) scale(1.18)",t:1.18,l:1.62},{n:"lampu-jauh",g:"a161-lampu",x:232,y:-150,w:30,z:1,px:40,dari:"translate3d(0,-200px,0)",t:1.62,l:1.16,ayun:1.2,jangkar:"atas"},{n:"lampu-a",g:"a161-lampu",x:6,y:-60,w:50,z:5,px:-128,dari:"translate3d(0,-330px,0)",t:1.9,l:1.12,ayun:1.8,jangkar:"atas"},{n:"lampu-b",g:"a161-lampu",x:302,y:-24,w:52,z:5,px:-112,dari:"translate3d(0,-360px,0)",t:2.06,l:1.12,ayun:1.5,jangkar:"atas"},{n:"bunga-a",g:"a161-bunga-a",x:-92,y:-74,w:172,r:-6,z:6,px:-176,dari:"translate3d(-150px,-120px,0) rotate(-14deg)",t:2.21,l:1.04},{n:"bunga-b",g:"a161-bunga-b",x:268,y:-96,w:160,r:112,z:6,px:-160,dari:"translate3d(150px,-130px,0) rotate(16deg)",t:2.37,l:1.04}],Yn=r1.filter(a=>ut(a.g));function o1(){return Yn.map(a=>{const t=ka(`at-w at-w-${a.n} hv-px`,a.ayun?`at-w-h at-w-h-${a.n}`:"");return t.dataset.lapis=a.n,t})}function s1(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,Qm,"galeri-3",!0),s=o?za(a,o,"at-hero-foto",!0):null,p=o1(),l=p.filter(h=>!Yn.find(g=>g.n===h.dataset.lapis)?.jangkar),u=p.filter(h=>Yn.find(g=>g.n===h.dataset.lapis)?.jangkar==="atas");return i("section",{class:"kh-hero at-hero"},ka("at-h-sinar hv-px","at-h-sinar-h"),...u,i("div",{class:"at-pg"},...l,i("div",{class:"at-lengkung"},i("div",{class:"at-hero-jendela"},i("div",{class:"at-hero-isi"},s??i("div",{class:"at-hero-foto at-polos"}))),ut("a161-lengkung")?i("i",{class:"at-lengkung-gbr","aria-hidden":"true"}):null),i("div",{class:"at-hero-teks"},i("div",{class:"at-tirai"},a.paskan(i("p",{class:"at-hero-nama",...a.ketuk("nama")},...Ve(e,i("span",{class:"at-dan"}," & "),n)),26)),i("div",{class:"at-tirai"},i("p",{class:"at-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??""))),Oa("at-h-pampas hv-px",le.pampasKiri,"at-h-pampas-h")),kt("at-h-debu",7))}const ip={atas:200,bawah:64},Nr=190,p1=54;function Sa(a,t,e){if(!(ut(a)||Ma(a)))return null;const r=u=>ut(a)?Zt(a,u):Sp(a,u),o=r(t),s=e.dari!=="bawah"&&o>Nr?Math.floor(t*Nr/o):t,p=r(s),l=e.dari==="bawah"?Math.min(e.y,p1-p):Math.min(e.y,Nr-p);return{isi:Q(a),w:s,h:p,...e,x:e.x??0,y:l}}const Xt=a=>a.filter(t=>!!t),l1={ayat:"a161-ikon-lengkung",mempelai:"a161-ikon-cincin",acara:"a161-ikon-lampu",hitungMundur:"a161-ikon-jam-bunga",cerita:"a161-ikon-merpati",galeri:"a161-t-kuntum-b",rsvp:"a161-t-kuntum-c",amplop:"a161-ikon-amplop",penutup:le.segel},Wt=(a,t)=>Sa(l1[a],t,{k:1,x:"tengah",y:96,masuk:"tumbuh"}),d0={tembus:!0,laju:[-20,-9,30,66],dunia:[{isi:Q("a161-t-sulur-kiri"),x:-18,y:90,w:46,h:Zt("a161-t-sulur-kiri",46),jarak:-150,jarakX:4},{isi:Q("a161-t-sulur-kanan"),x:0,kanan:-18,y:220,w:46,h:Zt("a161-t-sulur-kanan",46),jarak:-110,jarakX:-4}],bagian:{ayat:Xt([Sa("a161-bunga-a",190,{k:3,x:6,y:-104,masuk:"diam"}),Sa(le.pampasKanan,96,{k:4,kanan:6,y:-120,masuk:"diam"}),Wt("ayat",70),Sa("a161-t-kuntum-a",46,{k:2,kanan:40,y:120,masuk:"tumbuh"})]),mempelai:Xt([Wt("mempelai",74),Sa("a161-lampu",62,{k:3,kanan:12,y:-40,masuk:"atas",hidup:"ayun"}),Sa("a161-t-kuntum-c",44,{k:2,x:24,y:96,masuk:"tumbuh"}),Sa("a161-bunga-b",120,{k:4,kanan:8,y:-66,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),acara:Xt([Wt("acara",66),Sa("a161-t-buket-bawah",150,{k:3,x:8,y:6,masuk:"tumbuh"}),Sa(le.pampasKiri,70,{k:4,x:10,y:-68,dari:"bawah",masuk:"kiri",hidup:"ayun"})]),hitungMundur:Xt([Wt("hitungMundur",76),Sa("a161-bunga-b",150,{k:3,kanan:-34,y:-20,masuk:"kanan",r:100}),Sa("a161-bunga-a",96,{k:4,x:8,y:-64,dari:"bawah",masuk:"kiri",hidup:"ayun"})]),cerita:Xt([Wt("cerita",86),Sa("a161-pita",200,{k:3,kanan:-76,y:4,masuk:"jatuh",hidup:"ayun"}),Sa(le.pampasKanan,84,{k:4,kanan:8,y:-64,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),galeri:Xt([Wt("galeri",56),Sa("a161-lampu",60,{k:3,x:14,y:-40,masuk:"atas",hidup:"ayun"}),Sa("a161-bunga-b",110,{k:4,x:8,y:-66,dari:"bawah",masuk:"kiri",hidup:"ayun"})]),rsvp:Xt([Wt("rsvp",52),Sa("a161-bunga-a",180,{k:3,kanan:4,y:-6,masuk:"kanan",r:96}),Sa("a161-t-kuntum-b",40,{k:2,x:30,y:100,masuk:"tumbuh"}),Sa(le.pampasKiri,70,{k:4,kanan:10,y:-68,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),amplop:Xt([Wt("amplop",76),Sa("a161-t-buket-atas",160,{k:3,x:6,y:0,masuk:"tumbuh"}),Sa("a161-bunga-a",96,{k:4,kanan:8,y:-64,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),penutup:Xt([Wt("penutup",64),Sa("a161-bunga-b",176,{k:3,x:4,y:-10,masuk:"kiri",r:-70}),Sa("a161-t-kuntum-a",34,{k:2,kanan:40,y:146,masuk:"tumbuh"})])}};function d1(a){return Om.includes(a)?i("div",{class:"at-berat","aria-hidden":"true"}):null}function u1(a){return Ya(a,"at-berat","at-ringan","untai")}const k1=4100;function h1(a){const t=l=>Math.round(l*100)/100,e=l=>`background-image:${Q(l)}`,n=Dn.map(l=>`${a} .at-m-${l.n.replace("a161-t-","")}{left:${l.x}px;top:${l.y}px;width:${l.w}px;height:${Zt(l.n,l.w)}px}${a} .at-m-${l.n.replace("a161-t-","")} .hv-i{${e(l.n)}}`).join(`
`),o=100/(Dn.length||1),s=Dn.map((l,u)=>{const h=Zt(l.n,l.w),g=Math.round(l.x+l.w/2-60),c=Math.round(l.y+h/2-60),y=Math.min(1.6,Math.max(.7,Math.max(l.w,h)/150)),T=t(u*o),H=t(u*o+o*.3),V=t(u*o+o*.62),X=t((u+1)*o-.01);return`${T}%{opacity:0;transform:translate3d(${g}px,${c}px,0) scale(${t(y*.7)})}${H}%{opacity:.95;transform:translate3d(${g}px,${c}px,0) scale(${t(y)})}${V}%,${X}%{opacity:0;transform:translate3d(${g}px,${c}px,0) scale(${t(y*1.08)})}`}).join(""),p=Yn.map(l=>{const u=Zt(l.g,l.w),h=l.r?` rotate(${l.r}deg)`:"",g=l.jangkar==="atas"?`left:calc(50% - 180px + ${l.x}px);top:${l.y}px`:`left:${l.x}px;top:${l.y}px`;return`${a} .at-w-${l.n}{${g};width:${l.w}px;height:${u}px;z-index:${l.z};--px:${l.px}px}
${a} .at-w-${l.n} .hv-i{${e(l.g)}${l.ayun?";transform-origin:50% 0":""}${h?`;transform:${h.trim()}`:""}}
@keyframes at-w-${l.n}{from{transform:${l.dari}}}
${a}.kh-membuka .at-w-${l.n}{animation:at-w-${l.n} ${l.l}s cubic-bezier(.22,.61,.36,1) ${l.t}s backwards}${l.ayun?`
${a} .at-w-h-${l.n}{--ay:${l.ayun}deg;animation:hv-ayun ${t(3.4+l.w*.02)}s ease-in-out ${t(-l.t)}s infinite alternate}`:""}`}).join(`
`);return`${n}
${a} .at-kilau{left:0;top:0;width:120px;height:120px;z-index:2}
${a} .at-kilau .hv-i{border-radius:50%;background:radial-gradient(closest-side,rgba(255,246,214,.9),rgba(236,204,140,.42) 42%,rgba(226,190,120,0))}
${a} .at-kilau .hv-i::after{content:'';position:absolute;left:54%;top:32%;width:16px;height:16px;background:radial-gradient(closest-side,#FFF8E6,rgba(255,240,200,0)),linear-gradient(#FFF6DE,#FFF6DE) 50% 50%/1.5px 100% no-repeat,linear-gradient(#FFF6DE,#FFF6DE) 50% 50%/100% 1.5px no-repeat}
@keyframes at-kilau{${s}}
${a} .at-kilau-h{animation:none}
${a} .at-kilau{opacity:0;animation:at-kilau ${Ym}s linear infinite}
${a}.kh-membuka .at-kilau{visibility:hidden;animation-play-state:paused}
${a}.hv-jeda .at-kilau{animation-play-state:paused}
${p}`}function g1(){const a=Rm,t=Zm,e=`background:linear-gradient(160deg,${J.emas2},${J.emas} 48%,#8A6E38 70%,${J.emas2});-webkit-background-clip:text;background-clip:text;color:transparent`,n=le,r=h=>Math.round(h*100)/100,o=Zt("a161-pita",yn.w),s=Zt("a161-lengkung",di.w),p=n1,l=ut("a161-ubin")?`${Q("a161-ubin")} 0 0/256px 256px repeat,`:"",u=ut("a161-pampas-kabur")?Zt("a161-pampas-kabur",190):0;return Aa(a)+Fa(a)+Qe(a)+Da(a,".at-pampas-kiri",n.pampasKiri)+Da(a,".at-h-pampas",n.pampasKiri)+`
${a} .at-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${J.tinta}}
${a} .at-panggung{position:absolute;inset:0;perspective:900px;perspective-origin:50% 50%}
/* CPU 4x: empat lidah dirasterkan sekali (will-change di 4 lapis); motif timbul = gambar kecil di dalam lidahnya */
${a} .at-lidah{position:absolute;inset:0;display:block;backface-visibility:visible;pointer-events:none;will-change:transform}
${a} .at-lidah-gbr{position:absolute;inset:0;display:block}
${a} .at-lidah-gbr svg{display:block;width:100%;height:100%}
${a} .at-bawah{filter:drop-shadow(0 -2px 3px rgba(80,60,30,.12))}
${a} .at-atas{filter:drop-shadow(0 3px 4px rgba(80,60,30,.16))}
${a} .at-atas{transform-origin:50% 0}
${a} .at-bawah{transform-origin:50% 100%}
${a} .at-kiri{transform-origin:0 50%}
${a} .at-kanan{transform-origin:100% 50%}
${a} .at-motif{z-index:1}
/* LABEL sempit terselip di bawah segel (menempel di lidah bawah): nama, Kepada, tamu, ajakan */
${a} .at-kartu-kecil{position:absolute;left:${He-_r.lebar/2}px;width:${_r.lebar}px;top:${_r.atas}px;padding:30px 10px 34px;text-align:center;pointer-events:auto;cursor:pointer;z-index:2;filter:drop-shadow(0 1px 1px rgba(80,60,30,.18)) drop-shadow(0 10px 10px rgba(80,60,30,.22))}
${a} .at-label-ekor{position:absolute;inset:0;display:block;z-index:-1}
${a} .at-label-ekor svg{display:block;width:100%;height:100%}
${a} .at-nama{font-family:${d.cormorant};font-size:21px;font-style:italic;font-weight:500;line-height:1.1;white-space:nowrap;color:${J.tinta};text-shadow:0 1px 0 #fff}
${a} .at-dan{color:#8A6A35}
${a} .at-kecil{margin-top:8px;padding-top:8px;border-top:1px solid rgba(168,138,78,.35);font-size:10px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:#6E6559}
${a} .at-tamu{margin-top:4px;font-family:${d.cormorant};font-size:20px;font-weight:600;line-height:1.2;color:${J.tinta};overflow-wrap:anywhere}
${a} .at-ajak{margin-top:8px;overflow-wrap:anywhere;font-family:${d.jost};font-size:10.5px;font-weight:600;letter-spacing:.16em;line-height:1.35;text-transform:uppercase;color:#7E6232}
/* SEGEL = tombol buka, di titik temu lidah */
${a} .at-segel{position:absolute;left:${He-56}px;top:${Ie-56}px;width:112px;height:112px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent;z-index:3}
${a} .at-segel.gk-denyut::before{display:none}
${a} .at-segel:focus-visible{outline:2px solid ${J.emas};outline-offset:6px;border-radius:50%}
${a} .at-belah{position:absolute;top:0;bottom:0;overflow:hidden}
${a} .at-belah-kiri{left:0;width:53%;transform-origin:100% 50%}
${a} .at-belah-kanan{right:0;width:47%;transform-origin:0 50%}
${a} .at-belah-isi{position:absolute;top:0;width:112px;height:112px}
${a} .at-belah-kiri .at-belah-isi{left:0}
${a} .at-belah-kanan .at-belah-isi{right:0}
${a} .at-lilin{position:absolute;inset:0;display:block;filter:drop-shadow(0 6px 7px rgba(70,50,20,.28))}
${a} .at-lilin svg{display:block;width:100%;height:100%}
${a} .at-mono{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:${we};font-size:38px;line-height:1;letter-spacing:-.04em;${e};filter:drop-shadow(0 1px 0 rgba(255,255,255,.8)) drop-shadow(0 -1px 0 rgba(120,90,40,.35))}
${a} .at-mono small{font-size:22px;margin:0 1px 0 -2px;transform:translateY(4px)}
${a} .at-retak{position:absolute;inset:0;display:block;opacity:0}
${a} .at-retak svg{display:block;width:100%;height:100%}
${Ma(n.segel)?`${a} .at-lilin-gbr{background:${Q(n.segel)} center/contain no-repeat}`:""}
/* gerak hidup 2: kilau sapu monogram emas */
${a} .at-mono-kilau{position:absolute;inset:22px;border-radius:50%;overflow:hidden;pointer-events:none}
${a} .at-mono-kilau .hv-sapu{background:linear-gradient(90deg,transparent,rgba(255,250,228,.75),transparent);animation:hv-sapu 4.3s ease-in-out 1.3s infinite}
/* pita emas di bawah segel (melintang di titik temu lidah) */
${a} .at-pita{left:${yn.x}px;top:${yn.y}px;width:${yn.w}px;height:${o}px;z-index:2}
${a} .at-pita .hv-i{${ut("a161-pita")?`background-image:${Q("a161-pita")}`:""};filter:drop-shadow(0 4px 4px rgba(90,64,24,.22))}
/* serpih lilin (bukaan), kilat retak */
${dt(a,".at-serpih",{jenis:"jatuh",n:8,isi:["linear-gradient(135deg,#FFFDF6,#C9B998)","linear-gradient(135deg,#EFE6D2,#A89878)"],ukuran:[6,11],bentuk:"titik",tempo:[1,1],daerah:[47,53,48,52],benih:103})}
${a} .at-serpih>.hv-b{animation:none;border-radius:30% 60% 40% 50%}
${a} .at-kilat,${a} .at-serpih>.hv-b{will-change:transform,opacity}
${a} .at-kilat{position:absolute;left:${He-110}px;top:${Ie-110}px;width:220px;height:220px;display:block;border-radius:50%;background:radial-gradient(circle,rgba(255,252,240,.95),rgba(255,248,226,0) 65%);opacity:0;pointer-events:none;z-index:4}
/* gerak hidup 3 + 4: pampas keemasan DEPAN (kiri bawah) + pampas kabur di tepi KANAN (potongan tangkainya di luar layar) */
${a} .at-pampas-kiri{left:-64px;bottom:calc(${ep} - 46px);width:150px;z-index:5}
${a} .at-pampas-kiri .hv-i{transform-origin:20% 100%}
${a} .at-pampas-kiri-h{--ay:2.4deg;animation:hv-ayun 3s ease-in-out infinite alternate}
${a} .at-pampas-kabur{right:-58px;bottom:calc(${ep} - ${Math.round(u*.2)}px);width:190px;height:${u}px;z-index:5}
${a} .at-pampas-kabur .hv-i{${ut("a161-pampas-kabur")?`background-image:${Q("a161-pampas-kabur")};`:""}transform-origin:80% 100%}
${a} .at-pampas-kabur-h{--ay:1.7deg;animation:hv-ayun 4.6s ease-in-out -1.4s infinite alternate}
/* semburan cahaya dari dalam amplop saat lidah terbuka (opacity saja, ukuran tetap) */
${a} .at-sembur{position:absolute;left:50%;top:44%;width:440px;height:440px;margin:-220px 0 0 -220px;contain:strict;border-radius:50%;opacity:0;pointer-events:none;background:radial-gradient(closest-side,rgba(255,246,222,.98),rgba(255,226,160,.75) 35%,rgba(240,196,120,.25) 62%,rgba(240,196,120,0))}
@keyframes at-sembur{0%{opacity:0}35%{opacity:1}70%{opacity:.8}100%{opacity:0}}
${a}.kh-membuka .at-sembur{animation:at-sembur 1.9s cubic-bezier(.3,.1,.4,1) .8s both}
${h1(a)}
/* BUKAAN babak 1: segel ditekan + retak, dua belahan jatuh, pita lepas, label turun LEBIH DULU (laju tulisan rendah) */
@keyframes at-retak{0%,10%{opacity:0}25%,100%{opacity:1}}
@keyframes at-jatuh-kiri{0%{transform:none}12%{transform:scale(.92)}30%{transform:none}100%{transform:translate3d(-46px,520px,0) rotate(-48deg)}}
@keyframes at-jatuh-kanan{0%{transform:none}12%{transform:scale(.92)}30%{transform:none}100%{transform:translate3d(50px,540px,0) rotate(52deg)}}
@keyframes at-label-turun{99%{visibility:visible}to{transform:translate3d(0,330px,0) rotate(2deg);visibility:hidden}}
/* babak 2: lidah mekar (empat lapis selayar penuh berputar 3D, tanpa skala tambahan) */
@keyframes at-buka-atas{to{transform:rotateX(-172deg)}}
@keyframes at-buka-bawah{to{transform:rotateX(172deg)}}
@keyframes at-buka-kiri{to{transform:rotateY(172deg)}}
@keyframes at-buka-kanan{to{transform:rotateY(-172deg)}}
@keyframes at-kilat{0%{opacity:0;transform:scale(.4)}35%{opacity:.9}100%{opacity:0;transform:scale(1.5)}}
${a}.kh-membuka .at-kilat{animation:at-kilat .5s ease-out .32s both}
${a}.kh-membuka .at-serpih>.hv-b{animation:hv-hambur 1.3s cubic-bezier(.2,.6,.3,1) both}
${Array.from({length:8},(h,g)=>`${a} .at-serpih>.hv-b:nth-child(${g+1}){--hx:${Math.round(Math.cos(g/8*Math.PI*2+.4)*(70+g%3*30))}px;--hy:${Math.round(Math.sin(g/8*Math.PI*2+.4)*(60+g%2*36)+90)}px;--hr:${(g%2?1:-1)*(120+g*25)}deg;animation-delay:${r(.3+g*.045)}s!important}`).join(`
`)}
${a} .at-pampas-kiri{${_a(Dr.pampasKiri,{sx:-10,sr:-7})}}
${a} .at-pampas-kabur{${_a(Dr.pampasKabur,{sx:10,sr:5})}}
${a} .at-pita{${_a(Dr.pita,{sy:14,sr:2,ss:1.03})}}
${a}.kh-membuka .at-pampas-kiri{animation:hv-tiga 2.5s cubic-bezier(.55,0,.3,1) .05s both}
${a}.kh-membuka .at-pampas-kabur{animation:hv-tiga 2.62s cubic-bezier(.55,0,.3,1) .09s both}
${a}.kh-membuka .at-pita{animation:hv-tiga 1.31s cubic-bezier(.5,0,.75,.4) .14s both}
/* gerak hidup dijeda selama bukaan (B9) */
${a}.kh-membuka .at-mono-kilau,${a}.kh-membuka .at-h-debu{visibility:hidden}
/* rekam-snap d161: monogram (tulisan) di belahan yang jatuh melaju 33-74 px/bingkai -> monogram memudar dulu (0,4-0,74 dtk,
   sebelum belahan melaju), belahan lilin polos yang jatuh */
@keyframes at-mono-pudar{to{opacity:0}}
${a}.kh-membuka .at-belah .at-mono{animation:at-mono-pudar .34s ease .4s both}
${a}.kh-membuka .at-retak{animation:at-retak ${t.retak.lama}s linear ${t.retak.tunda}s both}
${a}.kh-membuka .at-belah-kiri{animation:at-jatuh-kiri ${t.retak.lama+.4}s cubic-bezier(.5,0,.75,.4) ${t.retak.tunda}s both}
${a}.kh-membuka .at-belah-kanan{animation:at-jatuh-kanan ${t.retak.lama+.47}s cubic-bezier(.5,0,.75,.4) ${t.retak.tunda}s both}
${a}.kh-membuka .at-kartu-kecil{animation:at-label-turun 1.02s cubic-bezier(.45,0,.55,1) .12s both}
${a}.kh-membuka .at-atas{animation:at-buka-atas ${t.atas.lama}s cubic-bezier(.45,0,.3,1) ${t.atas.tunda}s both}
${a}.kh-membuka .at-bawah{animation:at-buka-bawah ${t.bawah.lama}s cubic-bezier(.45,0,.3,1) ${t.bawah.tunda}s both}
${a}.kh-membuka .at-kiri{animation:at-buka-kiri ${t.samping.lama}s cubic-bezier(.45,0,.3,1) ${t.samping.tunda}s both}
${a}.kh-membuka .at-kanan{animation:at-buka-kanan ${t.samping.lama}s cubic-bezier(.45,0,.3,1) ${r(t.samping.tunda+.07)}s both}
${a}.kh-membuka .at-segel{pointer-events:none}
/* HALAMAN PERTAMA: kertas gading yang sama dengan badan (latar transparan: ubin wadah isi terlihat menerus) */
${a} .kh-isi{background:${l}${J.kertas};color:${J.tinta}}
${a} .at-hero{background:transparent;color:${J.tinta};overflow:hidden;isolation:isolate}
${a} .at-h-sinar{left:-30%;top:-20%;width:110%;height:90%;z-index:0;--px:36px}
${a} .at-h-sinar .hv-i{background:radial-gradient(closest-side,rgba(255,232,186,.55),rgba(255,232,186,.18) 55%,rgba(255,232,186,0))}
${a} .at-h-sinar-h{--d0:.6;--d1:1;animation:hv-denyut 7.6s ease-in-out infinite}
/* panggung 360x720 di tengah, diskalakan ke layar pendek (semua jarak antar benda tetap) */
${a} .at-pg{position:absolute;left:50%;top:50%;width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(min(1,calc(var(--tu-layar,720px) / 720px)));z-index:2}
${a} .at-lengkung{position:absolute;left:${di.x}px;top:${di.y}px;width:${di.w}px;height:${s}px;z-index:3}
${a} .at-lengkung-gbr{position:absolute;inset:0;display:block;${ut("a161-lengkung")?`background:${Q("a161-lengkung")} center/100% 100% no-repeat;`:""}filter:drop-shadow(0 10px 14px rgba(80,60,30,.2))}
/* jendela foto = lubang lengkung (puncak membulat runcing), sedikit lebih besar dari lubang: bibir timbul menutup tepinya */
${a} .at-hero-jendela{position:absolute;left:${r(p.kiri*100-1.5)}%;top:${r(p.atas*100-1)}%;right:${r((1-p.kanan)*100-1.5)}%;bottom:${r((1-p.bawah)*100-1)}%;overflow:hidden;border-radius:50% 50% 3px 3px/30% 30% 2px 2px;background:${J.kertas2}}
${a} .at-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 0%;display:block;filter:saturate(.78) brightness(1.03)}
${a} .at-hero-isi{position:absolute;inset:0}
${a} .at-polos{background:repeating-linear-gradient(135deg,${J.kertas2} 0 8px,${J.kertas} 8px 16px)}
${a} .at-hero-teks{position:absolute;left:14px;right:14px;top:${di.y+s+10}px;z-index:4;text-align:center}
${a} .at-hero-nama{font-family:${we};font-size:40px;line-height:1.15;white-space:nowrap;color:${J.tinta}}
${a} .at-hero-nama .at-dan{font-size:30px}
${a} .at-hero-tgl{margin-top:4px;font-family:${d.cormorant};font-size:17px;font-weight:600;letter-spacing:.06em;color:#6E6559}
${a} .at-h-pampas{left:-34px;top:${di.y+s-150}px;width:96px;z-index:5}
${a} .at-h-pampas .hv-i{transform-origin:20% 100%}
${a} .at-h-pampas-h{--ay:2deg;animation:hv-ayun 3.9s ease-in-out infinite alternate}
${dt(a,".at-h-debu",{jenis:"naik",n:7,isi:["radial-gradient(circle,rgba(214,180,110,.9),rgba(214,180,110,0) 70%)"],ukuran:[4,7],bentuk:"titik",tempo:[9,15],daerah:[4,96,50,100],jarak:380,benih:107,puncak:.8})}
${a} .at-h-debu{z-index:7}
/* BABAK 3 (match cut): lengkung berisi foto MEMBESAR dari tengah amplop (kartu di dalam amplop), nama naik per kata TANPA pudar */
@keyframes at-lengkung{from{transform:translate3d(0,40px,0) scale(.42)}}
${a}.kh-membuka .at-lengkung{transform-origin:50% 50%;animation:at-lengkung 1.92s cubic-bezier(.3,.05,.2,1) .95s backwards}
/* p2 (juri d161 butir 6, B7): nama TERTUTUP sebelum gilirannya (tirai = pembungkus overflow:clip, diam), lalu naik 72 px
   per kata keluar dari balik tirai tepat saat lengkung mendarat; tanpa pudar */
${a} .at-tirai{overflow:clip;overflow-clip-margin:14px}
@keyframes at-nama-naik{from{transform:translate3d(0,72px,0)}}
@keyframes at-tgl-naik{from{transform:translate3d(0,48px,0)}}
${a}.kh-membuka .at-hero-nama .hv-kata{animation:at-nama-naik .8s cubic-bezier(.22,.61,.36,1) 2.62s backwards}
${a}.kh-membuka .at-hero-nama .hv-k2{animation-delay:2.77s}
${a}.kh-membuka .at-hero-nama .hv-k3{animation-delay:2.92s}
${a}.kh-membuka .at-hero-tgl{animation:at-tgl-naik .72s cubic-bezier(.22,.61,.36,1) 3.06s backwards}
${a}.kh-membuka .at-h-pampas{--dx:-80px;--dy:30px;--do:1;animation:hv-datang .96s cubic-bezier(.22,.61,.36,1) 2.52s backwards}
${a}.kh-membuka .at-h-sinar{--dy:0px;--ds:.7;animation:hv-datang 1.52s ease 1.32s backwards}
${a}.kh-membuka .at-h-debu{animation:none}
/* p2 (juri d161 butir 3, B9): gerak hidup halaman 1 (sinar, lampu, pampas, debu) DIJEDA + debu disembunyikan selama
   sampul diam DAN ritual; jalan lagi setelah \`kh-terbuka\` (getAnimations saat sampul diam: hanya 4 gerak sampul) */
${a}:not(.kh-terbuka) .at-hero :is(.at-w-h,.at-h-sinar-h,.at-h-pampas-h),${a}:not(.kh-terbuka) .at-h-debu>*{animation-play-state:paused}
${a}:not(.kh-terbuka) .at-h-debu{visibility:hidden}
${ji(a,".at-hero")}
/* overflow:clip (hidden mematikan view()) + timeline bernama sepanjang halaman 1 */
${a} .at-hero{overflow:clip;view-timeline-name:--at-hero}
${a} .kh-sek{overflow:clip}
@supports (animation-timeline:view()){${a} .at-hero .hv-pxi{animation-timeline:--at-hero}}
/* BADAN: kertas gading menerus (ubin), teks LANGSUNG tampil; benda = panggung gulir */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-sek{position:relative;padding:${ip.atas}px 34px ${ip.bawah}px}
${a} .kh-sek-isi{max-width:390px}
${a} .kh-kecil{color:${J.tinta2};font-weight:500}
${a} .kh-judul{position:relative;display:inline-block;font-family:${we};font-size:44px;font-weight:400;line-height:1.15;padding-bottom:12px;color:${J.tinta}}
/* garis emas di bawah judul (diam: gerak badan = benda panggung) */
${a} .kh-judul::after{content:'';position:absolute;left:18%;right:18%;bottom:0;height:1.5px;background:linear-gradient(90deg,transparent,${J.emas} 30%,${J.emas2} 50%,${J.emas} 70%,transparent)}
${Lt(a,d0)}
${a}{--pg-kertas:${J.kertas}}
${a} .kh-isi>.kh-s-ayat{z-index:2}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:21px;line-height:1.55;font-style:italic;color:${J.tinta}}
${a} .kh-p{font-size:17px;color:${J.tinta}}
/* pemisah berat: garis emas ganda tipis (benda tepi = panggung) */
${a} .at-berat{position:relative;height:40px;margin:-60px -34px 20px;pointer-events:none;background:linear-gradient(90deg,transparent 18%,rgba(168,138,78,.5) 38%,rgba(168,138,78,.5) 62%,transparent 82%) 50% 16px/100% 1px no-repeat,linear-gradient(90deg,transparent 26%,rgba(168,138,78,.35) 42%,rgba(168,138,78,.35) 58%,transparent 74%) 50% 22px/100% 1px no-repeat}
${a} .at-ringan .at-berat{display:none}
/* mempelai: lubang lonjong bertepi timbul */
${a} .at-lonjong{position:relative;width:min(190px,58%);aspect-ratio:3/4;height:auto!important;margin:22px auto 0;border-radius:50% 50% 4px 4px/36% 36% 3px 3px!important;box-shadow:inset 0 3px 6px rgba(70,50,20,.32),0 0 0 6px #FBF8F1,0 0 0 7px rgba(140,120,90,.3),0 16px 22px -14px rgba(80,60,30,.4)}
${a} .at-lonjong>.kh-foto-isi,${a} .at-lonjong>img{position:relative;width:100%;height:100%;border-radius:50% 50% 4px 4px/36% 36% 3px 3px;overflow:hidden}
${a} .kh-nama{font-family:${we};font-size:40px;font-weight:400;color:${J.tinta}}
${a} .kh-nama.kh-panjang{font-size:31px}
${a} .kh-dan{font-family:${we};font-size:40px;color:#8A6A35}
${a} .kh-ortu,${a} .kh-ortu b{color:${J.tinta}}
${a} .kh-ig{font-size:14px;color:${J.tinta2}}
/* kartu acara = kartu tebal bergaris ganda timbul */
${a} .kh-acara-kartu{position:relative;margin-top:24px;padding:26px 20px 22px;border:0;border-radius:2px;background:#FBF8F1;color:${J.tinta};box-shadow:inset 0 0 0 1px rgba(140,120,90,.25),inset 0 0 0 7px #FBF8F1,inset 0 0 0 8px rgba(140,120,90,.18),0 18px 26px -20px rgba(80,60,30,.45)}
${a} .kh-acara-kartu *{color:${J.tinta}}
${a} .kh-acara-nama{font-family:${we};font-size:34px;font-weight:400}
${a} .kh-acara-tgl{font-size:11px;color:#8A6A35!important}
${a} .kh-btn{border-radius:999px;border-color:${J.emas};color:${J.tinta};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${J.tinta};border-color:${J.tinta};color:${J.kertas}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:#FBF8F1;color:${J.tinta};border-radius:2px;box-shadow:inset 0 0 0 1px rgba(140,120,90,.25)}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${J.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${J.tinta2}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 68px);max-width:none;margin-left:-34px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:16px 12px;padding:10px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-galeri .kh-foto-isi::after{background-position:50% 24%!important}
${a} .kh-galeri img{object-position:50% 26%}
${a} .at-cetak{border:8px solid #FDFCF8;box-shadow:0 1px 0 rgba(140,120,90,.2),0 12px 18px -14px rgba(80,60,30,.5)}
${a} .tu-fb.tu-fb-penutup{width:150px;height:200px;border-radius:50% 50% 4px 4px/36% 36% 3px 3px;border:0;box-shadow:inset 0 3px 6px rgba(70,50,20,.32),0 0 0 6px #FBF8F1,0 0 0 7px rgba(140,120,90,.3)}
${a} .kh-rek{border:0;border-radius:2px;background:#FBF8F1;color:${J.tinta};box-shadow:inset 0 0 0 1px rgba(140,120,90,.25)}
${a} .kh-rek *{color:${J.tinta}}
${a} .kh-f label{color:${J.tinta2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(140,120,90,.35);border-radius:2px;background:#FDFCF9;color:${J.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:2px;border-color:rgba(140,120,90,.5);color:${J.tinta}}
${a} .kh-uc{border-top:1px solid rgba(140,120,90,.22)}
${a} .kh-uc b{font-size:14px;color:${J.tinta}}
${a} .kh-uc span{font-size:14px;color:${J.tinta2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${we};font-size:46px;color:${J.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${J.tinta2}}
@media (prefers-reduced-motion:reduce){${a} .at-sampul *,${a} .at-hero *,${a} .at-kilau,${a} .at-lengkung,${a} .kh-sek::before,${a} .kh-sek::after{animation:none!important}}
`}const c1={tema:Vm,idAkar:"eleganAmplopTimbul",aw:"at",durasiBuka:k1,kamus:fa(),adegan:"studio",bingkai:i1,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:g1,sampul:e1,hero:s1,tirai:a=>d1(a),sesudah:(a,t)=>{u1(a),Oe(a,t,".at-hero"),Ot(a,d0,t),Ao(a,t,".at-lidah, .at-kilat, .at-serpih>.hv-b")}},u0={"s158-lengkung":[720,914],"s158-eukaliptus-gantung":[204,620],"s158-tajuk-kabur":[430,460],"s158-rumpun-jauh":[489,320],"s158-pampas":[183,620],"s158-lavender":[240,466],"s158-bunga-a":[222,560],"s158-bunga-b":[300,500],"s158-bunga-c":[240,281],"s158-bunga-d":[203,560],"s158-pita":[320,480],"s158-ubin-timbul":[480,480]},np="pastel-segel-sage",m1="#pastelSegelSage",b1=va,re="'Pinyon Script','Great Vibes',cursive",U={beludru:"#93A07E",beludru2:"#7E8B69",tua:"#4E5A3F",gading:"#F6F2E7",muda:"#E6EADD",kartu:"#F5E7E1",lilin:["#D7959A","#AE626A","#74343C"],mawar:"#B76E76"},$1={x:180,y:318},x1={cabut:{tunda:.05,lama:1.6},lidah:{tunda:.7,lama:.95},tarik:{tunda:1.2,lama:1.25,jarak:800}},f1=["acara","galeri","rsvp"],Ta={beludru:"t4-belakang-beludru",lidah:"t4-lidah-timbul",pelapis:"t4-pelapis",kartu:"t4-kartu-sobek",ranting:"t4-ranting",mawar:"t4-mawar-kering",segel:"t4-segel-mawar"},y1={hero:1.9},Pr={ranting:{kx:250,ky:-560,ks:.85,kr:150},mawar:{kx:300,ky:-470,ks:.9,kr:210},sinar:{ko:0,ks:1.4}},w1="/Program%20Files/Git/",Ko=a=>`${w1}tema/aset/berlapis/${a}.webp`,v1={id:np,nama:"Segel Sage",keluarga:"pastel",deskripsi:"Amplop beludru hijau sage berdaun timbul, disegel lilin merah muda berinisial kalian. Diketuk, lidahnya terangkat dan amplopnya turun, memperlihatkan taman bunga kering di dalamnya.",palet:{kertas:U.muda,kertas2:U.gading,tinta:U.tua,aksen:U.mawar,aksen2:U.beludru2,lain:{kartu:U.kartu}},font:{script:re,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"amplop-ditarik",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Amplop beludru bersegel"),kurasi:"tayang",paket:"basic",pratinjau:`tema/pratinjau/${np}.jpg`},A1=[],et=360,rt=720,{x:vt,y:$t}=$1;function Ho(a,t,e,n,r){const o=Rp(r);let s="";const p=132;for(let l=0,u=t;u<t+n+p;l+=1,u+=p*.78)for(let h=a+(l%2?p/2:0)-p;h<a+e+p;h+=p){const g=h+(o()-.5)*34,c=u+(o()-.5)*30;(l+Math.round(h/p))%2?s+=zo(g,c,24+o()*9,Math.round(o()*99)):s+=Mo([[g-50,c+32],[g-18,c+6],[g+6,c-20],[g+27,c-36],[g+45,c-56]],31,Math.round(o()*99)),s+=ad(g+34,c+38,36,-60+o()*120,.4)}return s}const j1=Ho(0,0,360,720,3),M1=Ho(0,-20,360,360,21),Tt={tinggi:2.6,serat:.3,kabur:1.3,kuat:.55},je=`M-2 -2H${et+2}V22L${vt+14} ${$t-8}Q${vt} ${$t+8} ${vt-14} ${$t-8}L-2 22Z`,z1=`<svg viewBox="0 0 ${et} ${rt}" preserveAspectRatio="xMidYMid slice"><defs>${nn("ss-lf",U.beludru,Tt.tinggi,Tt.serat,Tt.kabur,360,720,Tt.kuat)}<clipPath id="ss-lc"><path d="${je}"/></clipPath><linearGradient id="ss-lk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#1F2A14" stop-opacity=".12"/></linearGradient></defs><g clip-path="url(#ss-lc)"><g filter="url(#ss-lf)">${M1}</g><rect width="${et}" height="${rt}" fill="url(#ss-lk)"/></g><path d="${je}" fill="none" stroke="#1F2A14" stroke-opacity=".22" stroke-width="5" transform="translate(0 3)"/><path d="${je}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1"/></svg>`,k0=Ip("ss-segel",U.lilin,17),F1=`<svg viewBox="0 0 360 18" width="360" height="18" preserveAspectRatio="none"><path d="M0 18V9${[9,5,11,4,8,12,6,10,3,9,13,7,5,11,8,4,10,6,12,9].map((a,t)=>`L${t*19} ${a}`).join("")}L360 9V18Z" fill="${U.muda}"/></svg>`,h0=`M-2 22L${vt-14} ${$t-8}Q${vt} ${$t+8} ${vt+14} ${$t-8}L${et+2} 22V${rt+2}H-2Z`,rp=`M-2 22L${vt-14} ${$t-8}Q${vt} ${$t+8} ${vt+14} ${$t-8}L${et+2} 22`,g0=`<path d="${rp}" fill="none" stroke="#1F2A14" stroke-opacity=".3" stroke-width="6" transform="translate(0 4)"/><path d="${rp}" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.2"/>`,E1=`<svg viewBox="0 0 ${et} ${rt}" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="ss-kc"><path d="${h0}"/></clipPath></defs><g clip-path="url(#ss-kc)"><image href="${Ko(Ta.beludru)}" x="0" y="0" width="${et}" height="${rt}" preserveAspectRatio="xMidYMid slice"/></g>${g0}</svg>`,B1=`<svg viewBox="0 0 ${et} ${rt}" preserveAspectRatio="xMidYMid slice"><defs>${nn("ss-pf",U.beludru,Tt.tinggi,Tt.serat,Tt.kabur,360,720,Tt.kuat)}<clipPath id="ss-kc"><path d="${h0}"/></clipPath></defs><g clip-path="url(#ss-kc)"><g filter="url(#ss-pf)">${j1}</g></g>${g0}</svg>`,T1=`<svg viewBox="0 0 ${et} ${rt}" preserveAspectRatio="xMidYMid slice"><defs><clipPath id="ss-lc2"><path d="${je}"/></clipPath><linearGradient id="ss-lk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#1F2A14" stop-opacity=".05"/></linearGradient></defs><g clip-path="url(#ss-lc2)"><image href="${Ko(Ta.lidah)}" x="0" y="0" width="${et}" height="${rt}" preserveAspectRatio="xMidYMid slice"/><rect width="${et}" height="${rt}" fill="url(#ss-lk2)"/></g><path d="${je}" fill="none" stroke="#1F2A14" stroke-opacity=".42" stroke-width="10" transform="translate(0 5)"/><path d="${je}" fill="none" stroke="#1F2A14" stroke-opacity=".3" stroke-width="3" transform="translate(0 2)"/><path d="${je}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.2"/></svg>`;`${et}${rt}${je}`,Ma(Ta.pelapis)?`${Ko(Ta.pelapis)}${et}${rt}`:`${et}${rt}${Array.from({length:14},(a,t)=>`<path d="M${-20+t*30} -10l40 ${$t+40}"/>`).join("")}`,`${et}${rt}`;const L1=`<svg viewBox="0 0 ${et} ${rt}" preserveAspectRatio="xMidYMid slice"><defs>${nn("ss-mf","#A3AF8E",Tt.tinggi,Tt.serat,Tt.kabur,360,720,.4)}<radialGradient id="ss-mk" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#1F2A14" stop-opacity=".2"/></radialGradient></defs><g filter="url(#ss-mf)">${Ho(0,0,360,720,41)}</g><rect width="${et}" height="${rt}" fill="url(#ss-mk)"/></svg>`;function op(a,t,e){const n=Rp(e),r=[],o=()=>(n()-.5)*3.2;for(let s=0;s<=a;s+=6)r.push(`${s} ${2+o()}`);for(let s=6;s<=t;s+=6)r.push(`${a-2+o()} ${s}`);for(let s=a-6;s>=0;s-=6)r.push(`${s} ${t-2+o()}`);for(let s=t-6;s>0;s-=6)r.push(`${2+o()} ${s}`);return`M${r.join("L")}Z`}const C1=`<svg viewBox="0 0 290 540" width="290" height="540" preserveAspectRatio="none"><defs><radialGradient id="ssk-g" cx="30%" cy="20%" r="100%"><stop offset="0" stop-color="#FBF0EC"/><stop offset=".6" stop-color="${U.kartu}"/><stop offset="1" stop-color="#EBD5CE"/></radialGradient></defs><path d="${op(290,540,9)}" fill="url(#ssk-g)"/><path d="${op(290,540,9)}" fill="none" stroke="#C99A9E" stroke-opacity=".35" stroke-width="1.2"/></svg>`;`${nn("ssr-f",U.muda,2,0,.8,90,240,.7)}${Mo([[8,236],[16,200],[24,166],[34,130],[42,96],[52,62],[62,30],[70,10]],26,51)}${zo(64,26,14,52)}`;`${nn("ssk-f",U.muda,2,0,.8,90,240,.7)}${Mo([[82,236],[72,204],[64,172],[54,136],[46,104],[36,70],[28,40],[20,12]],26,57)}${zo(26,30,14,58)}`;function c0(a,t,e,n){const[r,o]=jo(t.nama()),s=Ma(Ta.segel),p=[i("i",{class:`ss-lilin${s?" ss-lilin-gbr":""}`,"aria-hidden":"true"},s?null:t.svg(k0)),i("span",{class:"ss-mono","aria-hidden":"true"},r,i("span",{class:"ss-mono-b"},o)),i("span",{class:"ss-segel-kilau","aria-hidden":"true"},i("i",{class:"hv-sapu hv-hidup"}))];return n?a.tombolBuka(i("button",{type:"button",class:e,"aria-label":a.data.bagian.sampul.isi.teksTombol},i("span",{class:"ss-cabut"},...p))):i("div",{class:e,"aria-hidden":"true"},...p)}function D1(a,t){const e=a.data.bagian.sampul.isi,n=t.tanggal(),[r,o]=wa(e.sapaanTamu),s=a.namaTamu({class:"ss-tamu"})??(o?i("p",{class:"ss-tamu"},o):null),[p,l]=t.nama(),u=c0(a,t,"ss-segel",!0),h=Ma(Ta.beludru),g=i("div",{class:"ss-kaki"},i("p",{class:"ss-label"},e.judul),a.paskan(i("p",{class:"ss-nama"},p,i("span",{class:"ss-dan"}," & "),l),24),i("p",{class:"ss-tgl"},n?`${n.hari}, ${n.tgl} ${n.bulan} ${n.tahun}`:a.acaraUtama?.tanggal??""),i("p",{class:"ss-kecil"},r),s?a.paskan(s,14):null,i("p",{class:"ss-ajak","aria-hidden":"true"},e.teksTombol));return g.addEventListener("click",()=>u.click()),i("div",{class:"ss-sampul"},i("div",{class:"ss-amplop"},i("i",{class:"ss-punggung ss-kantong","aria-hidden":"true"},t.svg(h?E1:B1)),Fo("ss-kilau"),g,i("i",{class:"ss-lidah","aria-hidden":"true"},t.svg(Ma(Ta.lidah)?T1:z1))),Oa("ss-ranting",Ta.ranting,"ss-ranting-h"),Oa("ss-mawar",Ta.mawar,"ss-mawar-h"),u,kt("ss-percik",8),ka("ss-sinar","ss-sinar-h"))}function _1(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto ss-cetak ${e}`},a):i("div",{class:`kh-foto ss-jendela ${e}`},a)}function N1(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,A1,"galeri-3",!0),s=o?za(a,o,"ss-hero-foto",!0):null;return i("section",{class:"kh-hero ss-hero"},i("i",{class:`ss-meja${Ma(Ta.beludru)?" ss-meja-gbr":""}`,"aria-hidden":"true"},Ma(Ta.beludru)?null:t.svg(L1)),ka("ss-h-sinar","ss-h-sinar-h"),i("div",{class:`ss-kartu${Ma(Ta.kartu)?" ss-kartu-gbr":""}`},i("div",{class:"ss-hero-jendela"},i("div",{class:"ss-hero-isi"},s??i("div",{class:"ss-hero-foto ss-polos"}))),a.paskan(i("p",{class:"ss-hero-nama",...a.ketuk("nama")},...Ve(e,i("span",{class:"ss-dan"}," & "),n)),24),i("p",{class:"ss-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??""),c0(a,t,"ss-hero-segel",!1)),Oa("ss-h-mawar hv-px",Ta.mawar,"ss-h-mawar-h"),...G1(),kt("ss-h-kelopak",5),kt("ss-h-serat",7))}const Rt=a=>Object.prototype.hasOwnProperty.call(u0,a),sp=a=>u0[a]??td[a]??[1,1],an=(a,t)=>Math.round(t*sp(a)[1]/sp(a)[0]),oa=(a,t)=>Rt(a)?a:t,pp="s158-tajuk-kabur",ct="s158-eukaliptus-gantung",P1=[{n:"kabur-a",g:pp,x:-200,y:40,w:320,keluar:[-420,380,-20,1.9],t:1.35,l:1.1,z:9},{n:"kabur-b",g:pp,x:-30,y:-330,w:300,keluar:[420,-340,24,1.9],t:1.4,l:1.1,z:9},{n:"dekat-a",g:Ta.ranting,x:-190,y:-270,w:240,putar:-18,keluar:[-340,-210,-34,1.5],t:1.5,l:1.2,z:8},{n:"dekat-b",g:Ta.mawar,x:-30,y:-40,w:250,putar:24,keluar:[350,200,44,1.6],t:1.55,l:1.25,z:8},{n:"tengah-a",g:Ta.ranting,x:-20,y:-320,w:200,putar:150,keluar:[300,-270,52,1.3],t:1.7,l:1.3,z:7},{n:"tengah-b",g:Ta.mawar,x:-210,y:20,w:210,putar:-150,keluar:[-330,240,-52,1.35],t:1.75,l:1.3,z:7},{n:"jauh-a",g:oa(ct,Ta.ranting),x:-110,y:-180,w:220,putar:8,keluar:[10,-660,0,1.2],t:1.9,l:1.25,z:6},{n:"jauh-b",g:oa("s158-lavender",Ta.mawar),x:-40,y:120,w:170,putar:-30,keluar:[40,560,-10,1.2],t:1.95,l:1.5,z:6},{n:"lengkung",g:"s158-lengkung",x:-300,y:-436,w:600,datang:"tumbuh",t:1.95,l:1.1,px:30,z:2},{n:"rumpun-ki",g:"s158-rumpun-jauh",x:-250,y:-34,w:230,dari:"bawah",datang:"tumbuh",t:2.1,l:1,px:45,z:1},{n:"rumpun-ka",g:"s158-rumpun-jauh",x:40,y:-26,w:220,dari:"bawah",datang:"tumbuh",t:2.2,l:1,px:50,z:1},{n:"gantung-ki",g:oa(ct,Ta.ranting),x:-198,y:-34,w:Rt(ct)?84:136,putar:Rt(ct)?0:196,dari:"atas",datang:"turun",t:2.45,l:1,px:-70,ayun:1.6,z:5},{n:"gantung-ka",g:oa(ct,Ta.ranting),x:114,y:-46,w:Rt(ct)?92:150,putar:Rt(ct)?0:150,dari:"atas",datang:"turun",t:2.57,l:1,px:-80,ayun:1.9,z:5},{n:"bunga-1",g:oa("s158-bunga-a",Ta.ranting),x:-196,y:-130,w:84,putar:-8,dari:"bawah",datang:"tumbuh",t:2.6,l:.8,px:-110,ayun:1.4,z:5},{n:"bunga-2",g:"s158-bunga-b",x:-130,y:-68,w:90,dari:"bawah",datang:"tumbuh",t:2.71,l:.8,px:-130,ayun:1.7,z:5},{n:"bunga-3",g:"s158-pampas",x:-58,y:-126,w:64,putar:6,dari:"bawah",datang:"tumbuh",t:2.82,l:.8,px:-120,ayun:2.1,z:5},{n:"bunga-4",g:"s158-bunga-c",x:22,y:-97,w:40,dari:"bawah",datang:"tumbuh",t:2.93,l:.8,px:-140,ayun:1.8,z:5},{n:"bunga-5",g:"s158-bunga-d",x:62,y:-115,w:72,putar:-4,dari:"bawah",datang:"tumbuh",t:3.04,l:.8,px:-115,ayun:1.5,z:5},{n:"bunga-6",g:oa("s158-lavender",Ta.mawar),x:112,y:-96,w:92,putar:Rt("s158-lavender")?8:18,dari:"bawah",datang:"tumbuh",t:3.15,l:.8,px:-130,ayun:1.3,z:5}],m0=a=>Rt(a)||Ma(a),b0=P1.filter(a=>m0(a.g));function G1(){return b0.map(a=>{const t=ka(`ss-w ss-w-${a.n}${a.keluar?" ss-w-tajuk":" ss-w-bingkai"}${a.px?" hv-px":""}`,a.ayun?`ss-w-h ss-w-h-${a.n}`:"");return t.dataset.lapis=a.n,t})}function K1(a){const t=n=>Math.round(n*100)/100;return`${a} .ss-kartu{z-index:3}${a} .ss-h-mawar{z-index:4}${a} .ss-hero>.hv-butir{z-index:6}
`+b0.map(n=>{const r=an(n.g,n.w),o=n.dari==="atas"?`top:${n.y}px`:n.dari==="bawah"?`bottom:${n.y}px`:`top:calc(50% + ${n.y}px)`,s=n.putar?` rotate(${n.putar}deg)`:"",p=`${a} .ss-w-${n.n}{left:calc(50% + ${n.x}px);${o};width:${n.w}px;height:${r}px;z-index:${n.z}${n.px?`;--px:${n.px}px`:""}}
${a} .ss-w-${n.n} .hv-i{background-image:${Q(n.g)}${n.ayun?`;transform-origin:50% ${n.dari==="atas"?"0%":"100%"}`:""}}`;if(n.keluar){const[u,h,g,c]=n.keluar;return`${p}
${a} .ss-w-${n.n}{transform:translate3d(${u}px,${h}px,0) rotate(${(n.putar??0)+g}deg) scale(${c})}
@keyframes ss-w-${n.n}{from{transform:${s.trim()||"none"}}}
${a}:not(.kh-terbuka) .ss-w-${n.n}{animation:ss-w-${n.n} ${n.l}s cubic-bezier(.5,.02,.3,1) ${t(n.t)}s both;animation-play-state:paused}${a}.kh-membuka .ss-w-${n.n}{animation-play-state:running}`}const l=n.datang==="turun"?`translate3d(0,-${r+80}px,0)${s}`:`translate3d(0,24px,0)${s} scale(.05)`;return`${p}
${a} .ss-w-${n.n}{transform-origin:50% ${n.datang==="tumbuh"?"100%":"0%"}${s?`;transform:${s.trim()}`:""}}
@keyframes ss-w-${n.n}{from{transform:${l}}}
${a}:not(.kh-terbuka) .ss-w-${n.n}{animation:ss-w-${n.n} ${n.l}s cubic-bezier(.22,.61,.36,1) ${t(n.t)}s backwards;animation-play-state:paused}${a}.kh-membuka .ss-w-${n.n}{animation-play-state:running}${n.ayun?`
${a} .ss-w-h-${n.n}{--ay:${n.ayun}deg;animation:hv-ayun ${t(3.6+n.w*.012)}s ease-in-out ${t(-n.t)}s infinite alternate}`:""}`}).join(`
`)}const lp={atas:200,bawah:64},Gr=190,H1=54;function ga(a,t,e){if(!m0(a))return null;const n=an(a,t),r=e.dari!=="bawah"&&n>Gr?Math.floor(t*Gr/n):t,o=an(a,r),s=e.dari==="bawah"?Math.min(e.y,H1-o):Math.min(e.y,Gr-o);return{isi:Q(a),w:r,h:o,...e,x:e.x??0,y:s}}const Jt=a=>a.filter(t=>!!t),nt=Ta.ranting,qa=Ta.mawar,Gi=Ta.segel,$0={tembus:!0,laju:[-20,-9,28,62],dunia:[{isi:Q(oa("s158-rumpun-jauh",nt)),x:0,kanan:-96,y:-40,dari:"bawah",w:170,h:an(oa("s158-rumpun-jauh",nt),170),jarak:-80,jarakX:-10,gaya:"opacity:.26"},{isi:Q(oa("s158-pampas",qa)),x:-70,y:-60,dari:"bawah",w:130,h:an(oa("s158-pampas",qa),130),jarak:-150,jarakX:12,gaya:"opacity:.22"}],bagian:{ayat:Jt([ga(oa("s158-rumpun-jauh",nt),230,{k:3,x:6,y:-104,masuk:"diam"}),ga(oa("s158-rumpun-jauh",qa),200,{k:4,kanan:6,y:-86,masuk:"diam"}),ga(oa("s158-rumpun-jauh",nt),210,{k:1,x:"tengah",y:44,masuk:"tumbuh"}),ga(oa("s158-bunga-a",nt),50,{k:2,x:22,y:34,masuk:"tumbuh",hidup:"ayun"}),ga(oa("s158-lavender",qa),80,{k:4,kanan:10,y:-60,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),mempelai:Jt([ga(oa("s158-lengkung",Gi),Rt("s158-lengkung")?148:60,{k:1,x:"tengah",y:44,masuk:"tumbuh"}),ga(oa(ct,nt),60,{k:3,x:10,y:60,masuk:"atas",hidup:"ayun"}),ga(oa("s158-bunga-d",nt),60,{k:2,kanan:12,y:16,masuk:"tumbuh",hidup:"ayun"}),ga(oa("s158-bunga-b",qa),110,{k:4,x:8,y:-62,dari:"bawah",masuk:"kiri",hidup:"ayun"})]),acara:Jt([ga(qa,133,{k:1,x:8,y:0,masuk:"tumbuh",r:-8}),ga(oa(ct,nt),58,{k:3,kanan:14,y:60,masuk:"atas",hidup:"ayun"}),ga(oa("s158-bunga-a",qa),70,{k:4,kanan:10,y:-62,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),hitungMundur:Jt([ga(oa("s158-rumpun-jauh",qa),230,{k:1,x:"tengah",y:36,masuk:"tumbuh"}),ga(oa("s158-lavender",nt),84,{k:3,x:10,y:10,masuk:"kiri",hidup:"ayun"}),ga(oa("s158-bunga-c",Gi),40,{k:2,kanan:22,y:8,masuk:"tumbuh",hidup:"ayun"}),ga(oa("s158-bunga-d",nt),64,{k:4,x:10,y:-60,dari:"bawah",masuk:"kiri",hidup:"ayun"})]),galeri:Jt([ga(oa("s158-pita",nt),126,{k:1,kanan:10,y:0,masuk:"jatuh",hidup:"ayun"}),ga(oa(ct,qa),62,{k:3,x:12,y:60,masuk:"atas",hidup:"ayun"}),ga(oa("s158-lavender",qa),80,{k:4,kanan:8,y:-64,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),cerita:Jt([ga(oa("s158-lengkung",Gi),Rt("s158-lengkung")?148:60,{k:1,kanan:10,y:2,masuk:"tumbuh"}),ga(oa("s158-bunga-b",qa),104,{k:2,x:8,y:6,masuk:"tumbuh",hidup:"ayun"}),ga(oa("s158-bunga-c",Gi),40,{k:3,x:130,y:60,masuk:"tumbuh",hidup:"ayun"}),ga(oa("s158-bunga-a",nt),64,{k:4,x:10,y:-64,dari:"bawah",masuk:"kiri",hidup:"ayun"})]),rsvp:Jt([ga(qa,133,{k:1,kanan:10,y:0,masuk:"tumbuh",r:10}),ga(oa(ct,nt),60,{k:3,x:12,y:58,masuk:"atas",hidup:"ayun"}),ga(oa("s158-bunga-c",Gi),44,{k:4,kanan:18,y:-62,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),amplop:Jt([ga(oa("s158-pita",qa),126,{k:1,x:"tengah",y:0,masuk:"jatuh",hidup:"ayun"}),ga(oa("s158-bunga-d",qa),60,{k:2,x:14,y:18,masuk:"tumbuh",hidup:"ayun"}),ga(oa("s158-lavender",nt),80,{k:3,kanan:12,y:30,masuk:"kanan",hidup:"ayun"}),ga(oa("s158-bunga-b",qa),104,{k:4,kanan:8,y:-62,dari:"bawah",masuk:"kanan",hidup:"ayun"})]),penutup:Jt([ga(oa("s158-rumpun-jauh",qa),250,{k:1,x:"tengah",y:40,masuk:"tumbuh"}),ga(oa(ct,nt),56,{k:3,x:12,y:60,masuk:"atas",hidup:"ayun"}),ga(oa(ct,qa),54,{k:2,kanan:14,y:20,masuk:"atas",hidup:"ayun"})])}};function I1(a){return f1.includes(a)?i("div",{class:"ss-berat","aria-hidden":"true"},i("i",{class:"ss-berat-segel"})):null}function S1(a){return Ya(a,"ss-berat","ss-ringan","segel")}function R1(){const a=m1,t=x1,e="0 0 0 1px rgba(166,90,98,.12),0 1px 1px rgba(40,50,30,.18),0 22px 34px -20px rgba(30,40,20,.55)",n=Ta,r=y1.hero,o=p=>Math.round(p*100)/100,s=(p,l)=>`hv-datang ${p}s cubic-bezier(.22,.61,.36,1) ${o(l)}s backwards`;return Aa(a)+Fa(a)+Qe(a)+Da(a,".ss-ranting",n.ranting)+Da(a,".ss-mawar",n.mawar)+Da(a,".ss-h-ranting",n.ranting)+Da(a,".ss-h-mawar",n.mawar)+`
${a} .ss-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${U.gading}}
${a} .ss-amplop{position:absolute;inset:0;perspective:1100px}
${a} .ss-punggung,${a} .ss-lidah,${a} .ss-meja{position:absolute;inset:0;display:block}
${a} .ss-punggung svg,${a} .ss-lidah svg,${a} .ss-meja svg{display:block;width:100%;height:100%}
${Ma(n.beludru)?`${a} .ss-meja-gbr{background:linear-gradient(rgba(240,244,228,.18),rgba(240,244,228,.18)),${Q(n.beludru)} center/cover no-repeat,#A3AF8E}`:""}
${Ma(n.kartu)?`${a} .ss-kartu-gbr{background:${Q(n.kartu)} center/100% 100% no-repeat}`:""}
${Ma(n.segel)?`${a} .ss-lilin-gbr{background:${Q(n.segel)} center/contain no-repeat}`:""}
/* L2 kilau beludru menyapu (pita terang, transform saja) */
${a} .ss-kilau .hv-sapu{width:62%;background:linear-gradient(90deg,transparent,rgba(250,252,236,.13) 42%,rgba(250,252,236,.2) 50%,rgba(250,252,236,.13) 58%,transparent)}
${a} .ss-lidah{backface-visibility:hidden}
/* induk 26 Nov: anggaran gerak hidup sampul = 4 elemen (ranting ayun, mawar napas, kilau segel, sinar); napas lidah,
   sapuan beludru, napas segel, serat + kelopak sampul DICABUT */
/* ranting eukaliptus + ikatan mawar kering di BELAKANG segel */
${a} .ss-ranting{left:${vt-24}px;top:${$t-196}px;width:150px;rotate:4deg}
${a} .ss-ranting .hv-i{transform-origin:12% 92%}
${a} .ss-ranting-h{--ay:1.5deg;animation:hv-ayun 3.5s ease-in-out infinite alternate}
${a} .ss-mawar{left:${vt-150}px;top:${$t-160}px;width:132px;rotate:-14deg}
${a} .ss-mawar-h{--np:1.025;animation:hv-napas 5.2s ease-in-out infinite}
/* kilau di tepi lilin segel */
${a} .ss-segel-kilau{position:absolute;inset:16px;border-radius:50%;overflow:hidden;pointer-events:none}
${a} .ss-segel-kilau .hv-sapu{background:linear-gradient(90deg,transparent,rgba(255,232,236,.5),transparent);animation:hv-sapu 4.3s ease-in-out 1.6s infinite}
/* serat beludru melayang, kelopak kering jatuh, sinar jendela */
${dt(a,".ss-percik",{jenis:"jatuh",n:8,isi:["linear-gradient(135deg,#E3B2B6,#B76E76)","linear-gradient(135deg,#D7959A,#74343C)"],ukuran:[9,14],bentuk:"kelopak",tempo:[1,1],daerah:[46,54,42,46],benih:79})}
${a} .ss-percik>.hv-b{animation:none}
${a} .ss-sinar{inset:0}
${a} .ss-sinar .hv-i{background:linear-gradient(128deg,rgba(255,252,236,.34),rgba(255,252,236,.08) 30%,transparent 46%)}
${a} .ss-sinar-h{--d0:.5;--d1:1;animation:hv-denyut 7.4s ease-in-out infinite}
/* CPU 4x (ukur-bukaan): lapis ber-filter SVG yang bergerak dirasterkan SEKALI (will-change di 3 lapis saja); bayang lidah
   ikut di dalam SVG, bukan filter CSS yang dilukis ulang tiap bingkai */
${a} .ss-lidah{transform-origin:50% 0;will-change:transform}
${a} .ss-amplop{will-change:transform}
${a} .ss-cabut{will-change:transform}
${a} .ss-label{font-size:10px;font-weight:600;letter-spacing:.36em;text-transform:uppercase;color:${U.tua}}
/* kaki amplop: nama + tanggal + Kepada (cetak gading) */
${a} .ss-kaki{position:absolute;left:50%;width:276px;margin-left:-138px;bottom:max(70px,calc(${b1} + 52px));padding:18px 16px 14px;text-align:center;cursor:pointer;background:radial-gradient(130% 100% at 30% 20%,#FBF8F0,${U.gading} 60%,#EDE6D4);box-shadow:0 1px 1px rgba(30,40,20,.25),0 16px 22px -14px rgba(20,30,10,.6);transform:rotate(-1deg)}
${a} .ss-kaki::before{content:'';position:absolute;inset:5px;border:1px solid rgba(126,139,105,.45);pointer-events:none}
${a} .ss-nama{margin-top:6px;font-family:${re};font-size:36px;line-height:1.15;white-space:nowrap;color:${U.tua}}
${a} .ss-dan{font-size:28px;color:${U.mawar}}
${a} .ss-tgl{margin-top:2px;font-family:${d.cormorant};font-size:17px;letter-spacing:.04em;color:${U.tua}}
${a} .ss-kecil{margin-top:12px;font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:${U.tua}}
${a} .ss-tamu{margin-top:2px;font-family:${d.cormorant};font-size:20px;font-weight:700;line-height:1.2;color:${U.tua};overflow-wrap:anywhere}
/* SEGEL = tombol buka, di ujung lidah */
${a} .ss-segel{position:absolute;left:${vt-60}px;top:${$t-58}px;width:120px;height:120px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent;z-index:3}
${a} .ss-segel.gk-denyut::before{display:none}
${a} .ss-segel:focus-visible{outline:2px solid ${U.gading};outline-offset:6px;border-radius:50%}
${a} .ss-cabut{position:absolute;inset:0;display:block}
${a} .ss-lilin{position:absolute;inset:0;display:block}
/* juri d158 p1: filter drop-shadow di segel yang diskala = lukis ulang tiap bingkai -> bayang = gradien di elemen sendiri */
${a} .ss-cabut::before{content:'';position:absolute;left:14%;right:14%;top:24%;bottom:4%;border-radius:50%;background:radial-gradient(closest-side,rgba(30,30,20,.42),rgba(30,30,20,.2) 60%,rgba(30,30,20,0))}
${a} .ss-lilin svg{display:block;width:100%;height:100%}
${a} .ss-mono{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:${re};font-size:40px;line-height:1;letter-spacing:-.04em;color:#9A4C55;text-shadow:0 -1px 0 rgba(70,20,30,.6),0 1px 0 rgba(240,190,195,.55)}
${a} .ss-mono-b{margin-left:-.18em;transform:translateY(.12em)}
${a} .ss-ajak{margin-top:10px;white-space:nowrap;font-family:${d.jost};font-size:10.5px;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:#8E4A53}
/* BUKAAN babak 1: segel dicabut + dilempar BERSAMA ranting + mawar kering, kelopak memercik dari segel */
@keyframes ss-cabut{0%{transform:none}14%{transform:scale(.93)}40%{transform:scale(1.18)}52%{transform:translate3d(0,-8px,0) scale(1.16)}100%{transform:translate3d(-10px,-560px,0) rotate(-26deg) scale(1.05)}}
${a}.kh-membuka .ss-cabut{animation:ss-cabut ${t.cabut.lama}s cubic-bezier(.45,0,.55,1) ${t.cabut.tunda}s both}
${a} .ss-ranting{${_a(Pr.ranting,{sx:6,sy:-22,sr:-4,ss:1.08})}}
${a} .ss-mawar{${_a(Pr.mawar,{sx:-4,sy:-18,sr:6,ss:1.08})}}
${a}.kh-membuka .ss-ranting{animation:hv-tiga ${o(t.cabut.lama+.15)}s cubic-bezier(.45,0,.55,1) .05s both}
${a}.kh-membuka .ss-mawar{animation:hv-tiga ${o(t.cabut.lama+.25)}s cubic-bezier(.45,0,.55,1) .08s both}
${a}.kh-membuka .ss-percik>.hv-b{animation:hv-hambur 1.4s cubic-bezier(.2,.6,.3,1) both}
${Array.from({length:8},(p,l)=>`${a} .ss-percik>.hv-b:nth-child(${l+1}){--hx:${Math.round(Math.cos(l/8*Math.PI*2+.3)*(80+l%3*34))}px;--hy:${Math.round(Math.sin(l/8*Math.PI*2+.3)*(70+l%2*40)+60)}px;--hr:${(l%2?1:-1)*(150+l*20)}deg;animation-delay:${o(.12+l%3*.05)}s!important}`).join(`
`)}
/* BUKAAN babak 2: lidah terangkat (lewat 90 derajat sisinya hilang, pelapis mawar terlihat), amplop DITARIK KE KIRI;
   lapis lain dengan laju sendiri (pelapis membesar, serat + kelopak hanyut, sinar memudar) */
@keyframes ss-angkat{to{transform:rotateX(-168deg)}}
@keyframes ss-tarik{to{transform:translate3d(0,${t.tarik.jarak}px,0) scale(1.08)}}
${a}.kh-membuka .ss-lidah{animation:ss-angkat ${t.lidah.lama}s cubic-bezier(.3,0,.3,1) ${t.lidah.tunda}s both}
${a}.kh-membuka .ss-amplop{animation:ss-tarik ${t.tarik.lama}s cubic-bezier(.6,0,.3,1) ${t.tarik.tunda}s both}
${K1(a)}
${a} .ss-sinar{${_a(Pr.sinar)}}
${a}.kh-membuka .ss-sinar{animation:hv-tiga 1.6s ease .3s both}
${a}.kh-membuka .ss-segel,${a}.kh-membuka .ss-kaki{pointer-events:none}
/* rekam-snap d158: tulisan pelat ikut kantong turun 48 px/bingkai (ambang 28). Juri p1 S-5: jangan pudar -> pelat TURUN
   sendiri lebih dulu (0,12-1,17 dtk, 340 px, puncak ±9 px/bingkai), baru kantong turun 1,2 dtk */
@keyframes ss-kaki-turun{99%{visibility:visible}to{transform:translate3d(0,340px,0) rotate(-1deg);visibility:hidden}}
${a}.kh-membuka .ss-kaki{animation:ss-kaki-turun 1.05s cubic-bezier(.45,0,.55,1) .12s both}
/* HALAMAN PERTAMA: meja beludru + kartu merah muda pucat */
${a} .ss-hero{background:#A3AF8E;color:${U.tua};overflow:hidden;overflow:clip;isolation:isolate}
${a} .ss-h-sinar{inset:0}
${a} .ss-h-sinar .hv-i{background:linear-gradient(128deg,rgba(255,252,236,.3),rgba(255,252,236,.06) 34%,transparent 50%)}
${a} .ss-h-sinar-h{--d0:.55;--d1:1;animation:hv-denyut 8.3s ease-in-out infinite}
/* ranting di sudut kiri atas kartu (di atas tepi foto, bukan tulisan), mawar kering di pojok kanan bawah layar */
${a} .ss-h-ranting{left:-44px;top:-52px;width:132px;rotate:-26deg;z-index:2}
${a} .ss-h-ranting .hv-i{transform-origin:20% 90%}
${a} .ss-h-ranting-h{--ay:1.8deg;animation:hv-ayun 4.2s ease-in-out infinite alternate}
${a} .ss-h-mawar{left:-8px;bottom:-24px;width:112px;rotate:-160deg;--px:-80px}
${a} .ss-h-mawar-h{--np:1.03;animation:hv-napas 6.1s ease-in-out infinite}
${dt(a,".ss-h-kelopak",{jenis:"jatuh",n:5,isi:["linear-gradient(135deg,#E3B2B6,#B76E76)","linear-gradient(135deg,#F0D2D2,#C98C92)"],ukuran:[8,12],bentuk:"kelopak",tempo:[12,16],daerah:[6,94,-6,20],jarak:720,benih:83,puncak:.8})}
${dt(a,".ss-h-serat",{jenis:"naik",n:7,isi:["radial-gradient(circle,rgba(246,250,236,.85),rgba(246,250,236,0) 70%)"],ukuran:[3,5],bentuk:"titik",tempo:[11,17],daerah:[2,98,82,100],jarak:320,benih:89,puncak:.65})}
${a} .ss-kartu{position:absolute;left:50%;top:50%;width:290px;height:540px;transform:translate(-50%,-50%) rotate(-1.5deg) scale(min(1,calc(var(--tu-layar,720px) / 620px)));background:${bt(C1)} center/100% 100% no-repeat;text-align:center}
/* bayang kartu = elemen sendiri (bukan filter CSS di kartu: segel yang menekan di dalamnya memaksa filter dilukis ulang tiap bingkai, CPU 4x) */
${a} .ss-kartu::after{content:'';position:absolute;left:10px;right:10px;top:14px;bottom:2px;z-index:-1;box-shadow:0 16px 26px -6px rgba(30,40,20,.42)}
${a} .ss-hero-segel{will-change:transform}
/* tepi kertas buatan tangan: bintik serat tipis di sepanjang tepi */
${a} .ss-hero-jendela{position:absolute;left:34px;right:34px;top:40px;height:300px;overflow:hidden;background:${U.muda};box-shadow:inset 0 2px 5px rgba(80,40,40,.35),0 0 0 6px ${U.kartu},0 0 0 7px rgba(166,90,98,.28),0 -1px 0 7px rgba(255,255,255,.7)}
${a} .ss-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
${a} .ss-hero-isi{position:absolute;inset:0}
${a} .ss-polos{background:repeating-linear-gradient(135deg,${U.muda} 0 8px,${U.gading} 8px 16px)}
${a} .ss-hero-nama{position:absolute;left:14px;right:14px;top:372px;font-family:${re};font-size:40px;line-height:1.15;white-space:nowrap;color:${U.tua}}
${a} .ss-hero-nama .ss-dan{color:${U.mawar}}
${a} .ss-hero-tgl{position:absolute;left:20px;right:20px;top:436px;font-family:${d.cormorant};font-size:18px;letter-spacing:.04em;color:${U.tua}}
${a} .ss-hero-segel{position:absolute;left:50%;bottom:-26px;width:76px;height:76px;margin-left:-38px;transform:rotate(-8deg)}
${a} .ss-hero-segel .ss-mono{font-size:25px}
@keyframes ss-segel-tekan{0%,40%{transform:translate3d(0,-26px,0) rotate(-20deg) scale(1.25)}75%{transform:rotate(-8deg) scale(.96)}100%{transform:rotate(-8deg)}}
${a}.kh-membuka .ss-hero-segel{animation:ss-segel-tekan 1.2s cubic-bezier(.3,0,.3,1) ${o(r+.8)}s backwards}
/* BUKAAN babak 3: kartu mendarat di meja beludru, foto muncul, ranting + mawar masuk, nama per kata */
@keyframes ss-kartu-masuk{from{transform:translate(-50%,-50%) translate3d(46px,-18px,0) rotate(3.5deg) scale(min(1,calc(var(--tu-layar,720px) / 620px)))}}
${a}.kh-membuka .ss-kartu{animation:ss-kartu-masuk 1.3s cubic-bezier(.22,.61,.36,1) ${o(r-.4)}s backwards}
/* juri d158 p1: bingkai foto KOSONG terlihat ±1 dtk di bukaan V + tiga animasi habis bersamaan di 3,30 dtk. Foto kini
   SUDAH di jendela sejak awal dan masuk lewat gerak KARTUNYA (ss-kartu-masuk), bukan animasi sendiri, bukan pudar. */
${a}.kh-membuka .ss-h-ranting{--dx:-40px;--dy:-40px;animation:${s(1,r+.9)}}
${a}.kh-membuka .ss-h-mawar{--dx:-60px;--dy:40px;animation:${s(1,r+1)}}
${a}.kh-membuka .ss-h-sinar{--dy:0px;animation:hv-datang 1.2s ease ${o(r-.2)}s backwards}
${a}.kh-membuka .ss-hero-nama .hv-kata{animation:${s(.8,r+1.1)}}
${a}.kh-membuka .ss-hero-nama .hv-k2{animation-delay:${o(r+1.24)}s}
${a}.kh-membuka .ss-hero-nama .hv-k3{animation-delay:${o(r+1.38)}s}
${a}.kh-membuka .ss-hero-tgl{--dy:12px;animation:hv-datang .6s ease ${o(r+1.5)}s backwards}
${ji(a,".ss-hero")}
/* BADAN: kertas sage muda menerus, teks LANGSUNG tampil */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${U.muda}${Rt("s158-ubin-timbul")?` ${Q("s158-ubin-timbul")} 50% 0/360px 360px`:""};color:${U.tua}}
/* sambungan halaman 1 -> badan: tepi SOBEK beludru tua (bukan garis lurus), menumpang di kaki halaman pertama */
${a} .ss-hero::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:18px;z-index:7;pointer-events:none;background:${bt(F1)} 0 100%/360px 18px repeat-x}
${a} .kh-sek{position:relative;padding:${lp.atas}px 34px ${lp.bawah}px}
${a} .kh-sek-isi{max-width:390px}
${a} .kh-kecil{color:${U.beludru2};font-weight:600}
${a} .kh-judul{font-family:${re};font-size:46px;font-weight:400;line-height:1.15;color:${U.tua}}
/* divisi 158: benda badan = panggung gulir (benda UTUH, 4 laju, dunia lengket); talang ber-overflow dibuang (Bolo: "masih ke crop") */
${Lt(a,$0)}
${a}{--pg-kertas:${U.muda}}
${a} .kh-isi>.kh-s-ayat{z-index:2}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:21px;line-height:1.55;font-style:italic;color:${U.tua}}
${a} .kh-p{font-size:17px;color:${U.tua}}
/* pemisah berat: segel lilin kecil di atas pita sage */
${a} .ss-berat{position:relative;height:70px;margin:-74px -34px 4px;pointer-events:none;background:linear-gradient(180deg,transparent 32px,rgba(126,139,105,.35) 32px,rgba(126,139,105,.35) 34px,transparent 34px)}
${a} .ss-berat-segel{position:absolute;left:50%;top:6px;width:58px;height:58px;margin-left:-29px;background:${bt(k0)} center/contain no-repeat;filter:drop-shadow(0 4px 4px rgba(30,30,20,.28))}
${a} .ss-ringan .ss-berat{display:none}
/* mempelai: jendela bertepi timbul di kartu merah muda */
${a} .ss-jendela{position:relative;width:min(200px,62%);aspect-ratio:4/5;height:auto!important;margin:24px auto 0;border-radius:0!important;box-shadow:inset 0 2px 5px rgba(80,40,40,.32),0 0 0 8px ${U.kartu},0 0 0 9px rgba(166,90,98,.25),0 18px 24px -16px rgba(40,50,30,.5)}
${a} .ss-jendela>.kh-foto-isi,${a} .ss-jendela>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-orang:nth-of-type(2n) .ss-jendela{transform:rotate(1.5deg)}
${a} .kh-orang:nth-of-type(2n+1) .ss-jendela{transform:rotate(-1.5deg)}
${a} .kh-nama{font-family:${re};font-size:40px;font-weight:400;color:${U.tua}}
${a} .kh-nama.kh-panjang{font-size:31px}
${a} .kh-dan{font-family:${re};font-size:40px;color:${U.mawar}}
${a} .kh-ortu,${a} .kh-ortu b{color:${U.tua}}
${a} .kh-ig{font-size:14px;color:${U.beludru2}}
/* kartu acara = kartu merah muda pucat bertepi kertas */
${a} .kh-acara-kartu{position:relative;margin-top:26px;padding:26px 20px 22px;border:0;border-radius:3px;background:${U.kartu};color:${U.tua};box-shadow:${e}}
${a} .kh-acara-kartu:nth-child(2n){transform:rotate(1deg)}
${a} .kh-acara-kartu:nth-child(2n+1){transform:rotate(-.8deg)}
${a} .kh-acara-kartu *{color:${U.tua}}
${a} .kh-acara-nama{font-family:${re};font-size:34px;font-weight:400}
${a} .kh-acara-tgl{font-size:11px;color:${U.mawar}!important}
${a} .kh-btn{border-radius:999px;border-color:${U.beludru2};color:${U.tua};font-weight:600}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${U.beludru2};border-color:${U.beludru2};color:${U.gading}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:${U.kartu};color:${U.tua};border-radius:3px;box-shadow:0 1px 1px rgba(40,50,30,.15)}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:34px;color:${U.tua}}
${a} .kh-hitung span{font-size:10.5px;color:${U.beludru2}}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 68px);max-width:none;margin-left:-34px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:18px 14px;padding:12px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-galeri .kh-foto-isi::after{background-position:50% 24%!important}
${a} .kh-galeri img{object-position:50% 26%}
${a} .ss-cetak{border:8px solid ${U.kartu};box-shadow:0 12px 18px -14px rgba(40,50,30,.55)}
${a} .tu-fb.tu-fb-penutup{width:150px;height:186px;border-radius:0;border:8px solid ${U.kartu};box-shadow:0 14px 20px -14px rgba(40,50,30,.5);transform:rotate(-2deg)}
${a} .kh-rek{border:0;border-radius:3px;background:${U.kartu};color:${U.tua};box-shadow:0 1px 1px rgba(40,50,30,.15)}
${a} .kh-rek *{color:${U.tua}}
${a} .kh-f label{color:${U.beludru2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(126,139,105,.5);border-radius:3px;background:#F7F8F2;color:${U.tua}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:3px;border-color:rgba(126,139,105,.7);color:${U.tua}}
${a} .kh-uc{border-top:1px solid rgba(126,139,105,.3)}
${a} .kh-uc b{font-size:14px;color:${U.tua}}
${a} .kh-uc span{font-size:14px;color:${U.beludru2}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${re};font-size:46px;color:${U.tua}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${U.beludru2}}
@media (prefers-reduced-motion:reduce){${a} .ss-sampul *,${a} .ss-amplop,${a} .ss-hero *,${a} .kh-sek::before,${a} .kh-sek::after{animation:none!important}}
`}const U1={tema:v1,idAkar:"pastelSegelSage",aw:"ss",durasiBuka:4e3,kamus:fa(),adegan:"taman",bingkai:_1,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:R1,sampul:D1,hero:N1,tirai:a=>I1(a),sesudah:(a,t)=>{S1(a),Oe(a,t,".ss-hero"),Ot(a,$0,t)}},dp="floral-marsala",ho="#floralMarsala",Va=va,Pt="'Pinyon Script','Great Vibes',cursive",Z1="/Program%20Files/Git/",D={krem:"#FBF5F0",krem2:"#F4E9E2",marsala:"#7A1F2B",marun:"#5E141E",marun2:"#4A0F17",emas:"#B8955A",tinta:"#4A2A2E",sapuan:"#F2D9D6"},up="saturate(2.1) contrast(1.22) brightness(.74) hue-rotate(-12deg)",$a={kertas:"t1-belakang-kertas",kiri:"t1-buket-kiri-atas",kanan:"t1-buket-kanan-atas",bahu:"t1-rangkaian-bahu",mawar:"t1-mawar-depan",ranting:"t1-ranting-tegak",juntai:"t1-juntai-atas"},O1={tinggi:244,sisi:18},V1={gulung:{tunda:.6,lama:2.3,jarak:760},lapis:{lama:2.7},hero:{tunda:1.4}},ht={awan:{ky:-380,ks:1.05},kanan:{kx:40,ky:-1250,ks:1.3,kr:8},kiri:{kx:-60,ky:-1500,ks:1.4,kr:-10},bahu:{ky:90,ks:1.1,ko:0},mawar:{kx:60,ky:-1750,ks:1.6,kr:12},ranting:{kx:-30,ky:-1150,ks:1.2,kr:-6},eukb:{kx:30,ky:-950,ks:1.15,kr:5},euka:{kx:-40,ky:-1050,ks:1.2,kr:-6},kuntum:{kx:50,ky:-1450,ks:1.35,kr:9},pita:{kx:20,ky:-1300,ks:1.25,kr:4},dkabur:{kx:-80,ky:-2200,ks:1.8,kr:-10},kelopak:{ky:-1100,ks:1.15},debu:{ky:-900,ks:1.22}},Q1=["mempelai","galeri","rsvp"],Y1={id:dp,nama:"Marsala",keluarga:"floral",deskripsi:"Gulungan krem bermawar cat air marsala, nama kalian ditulis tangan dan acara di panel lengkung marun. Diketuk, gulungannya bergulir naik.",palet:{kertas:D.krem,kertas2:D.krem2,tinta:D.tinta,aksen:D.marsala,aksen2:D.emas,lain:{marun:D.marun}},font:{script:Pt,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"gulung-naik",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Gulungan marsala"),kurasi:"tayang",paket:"basic",pratinjau:`tema/pratinjau/${dp}.jpg`},X1=[];function mi(a,t,e){return Oa(a,t,e)??ka(`${a} ms-cadangan`,e)}const W1={cincin:'<svg viewBox="0 0 40 40"><circle cx="16" cy="23" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="24" cy="21" r="8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14 11l2-3h3l2 3-3.5 3z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',tempat:'<svg viewBox="0 0 40 40"><path d="M20 33s-9-8.6-9-15.2a9 9 0 0 1 18 0C29 24.4 20 33 20 33z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="20" cy="17.6" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',kado:'<svg viewBox="0 0 40 40"><rect x="10" y="17" width="20" height="14" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 13h22v4H9zM20 13v18M20 13c-2-5-8-5-7-1s7 1 7 1c2-5 8-5 7-1s-7 1-7 1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'},J1=`<svg viewBox="0 0 360 720" preserveAspectRatio="none"><defs><filter id="ms-sp" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="60"/><feGaussianBlur stdDeviation="8"/></filter></defs><g filter="url(#ms-sp)" fill="${D.sapuan}"><ellipse cx="300" cy="300" rx="120" ry="160" opacity=".45"/><ellipse cx="60" cy="520" rx="100" ry="120" opacity=".35"/><ellipse cx="200" cy="80" rx="140" ry="70" opacity=".3"/></g></svg>`;function go(a,t){return i("span",{class:"ms-ikon","aria-hidden":"true"},a.svg(W1[t]))}function q1(a,t){const e=a.data.bagian.sampul.isi,n=t.tanggal(),[r,o]=wa(e.sapaanTamu),s=a.namaTamu({class:"ms-tamu"})??(o?i("p",{class:"ms-tamu"},o):null),[p,l]=t.nama(),[u,h]=jo(t.nama());return i("div",{class:"ms-sampul"},i("div",{class:"ms-gulung"},i("i",{class:`ms-kertas${Ma($a.kertas)?" ms-kertas-gbr":""}`,"aria-hidden":"true"}),ka("ms-awan","ms-awan-h"),ka("ms-sinar","ms-sinar-h"),i("p",{class:"ms-mono","aria-hidden":"true"},i("span",{},u),i("b",{}),i("span",{},h)),i("p",{class:"ms-label"},e.judul),i("div",{class:"ms-nama"},a.paskan(i("p",{class:"ms-nama-a"},p),30),i("p",{class:"ms-dan"},"&"),a.paskan(i("p",{class:"ms-nama-b"},l),30)),i("div",{class:"ms-tanggal"},i("p",{class:"ms-tgl"},n?n.tgl:""),i("p",{class:"ms-bln"},n?n.bulan:a.acaraUtama?.tanggal??""),i("p",{class:"ms-thn"},n?n.tahun:"")),Oa("ms-tkabur","m151-taman-kabur","ms-tkabur-h"),mi("ms-bahu",$a.bahu,"ms-bahu-h"),i("div",{class:"ms-lengkung"},i("p",{class:"ms-kecil"},r),s?a.paskan(s,14):null,a.tombolBuka(i("button",{type:"button",class:"ms-buka"},e.teksTombol,Fo("ms-buka-kilau"))))),i("div",{class:"ms-taman"},Oa("ms-eukb","m151-eukaliptus-b","ms-ayun-f"),Oa("ms-euka","m151-eukaliptus-a","ms-ayun-e"),Oa("ms-ranting",$a.ranting,"ms-ayun-d"),Oa("ms-kuntum","m151-kuntum-sisi","ms-ayun-g"),Oa("ms-pita","m151-pita","ms-kibar"),mi("ms-kanan",$a.kanan,"ms-ayun-b"),mi("ms-kiri",$a.kiri,"ms-ayun-a"),mi("ms-mawar",$a.mawar,"ms-ayun-c"),Oa("ms-dkabur","m151-depan-kabur","ms-ayun-h")),kt("ms-kelopak",5),kt("ms-debu",5),kt("ms-percik",6))}function ab(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto ms-cetak ${e}`},a):i("div",{class:`kh-foto ms-jendela ${e}`},a)}function tb(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,X1,"galeri-3",!0),s=o?za(a,o,"ms-hero-foto",!0):null;return i("section",{class:"kh-hero ms-hero"},ka("ms-h-sapuan hv-px","ms-h-sapuan-h"),Oa("ms-h-juntai hv-px",$a.juntai,"ms-h-juntai-h"),i("div",{class:"ms-hero-jendela"},i("div",{class:"ms-hero-napas"},s??i("div",{class:"ms-hero-foto ms-polos"}))),mi("ms-h-bahu hv-px",$a.bahu,"ms-h-bahu-h"),mi("ms-h-kiri hv-px",$a.kanan,""),Oa("ms-h-mawar hv-px",$a.mawar,"ms-h-mawar-h"),i("div",{class:"ms-hero-teks"},a.paskan(i("p",{class:"ms-hero-nama",...a.ketuk("nama")},...Ve(e,i("span",{class:"ms-hero-dan"}," & "),n)),26),i("p",{class:"ms-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}  |  ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??"")),Oa("ms-h-sambung hv-px","m151-sambung-a","ms-ayun-h"),kt("ms-h-kelopak",4),kt("ms-h-debu",5))}function eb(a){return Q1.includes(a)?i("div",{class:"ms-berat","aria-hidden":"true"},i("i",{class:"ms-berat-a"}),i("i",{class:"ms-berat-b"})):null}function ib(a){return Ya(a,"ms-berat","ms-ringan","rangkai")}function nb(a,t){if(!a)return a;for(const e of a.querySelectorAll(".kh-acara-kartu"))e.prepend(go(t,"cincin")),e.querySelector(".kh-tempat")?.parentElement?.before(go(t,"tempat"));return a}function rb(a,t){return a?.querySelector(".kh-kepala")?.prepend(go(t,"kado")),a}const qt=a=>`url("${Z1}tema/aset/floral-ornamen/${a}.webp")`,Wa=(a,t,e,n,r,o=0,s=0)=>a===$a.juntai||a===$a.ranting?{n:a,sisi:t,letak:e,lebar:84,keluar:56,putar:0,y:s,cadangan:null,maks:200}:{n:a,sisi:t,letak:e,lebar:n,keluar:r,putar:o,y:s,cadangan:null},ob={ayat:[Wa($a.juntai,"kiri","atas",96,26,-6),Wa($a.mawar,"kanan","bawah",90,34,12)],mempelai:[Wa($a.ranting,"kiri","atas",70,18,-4),Wa($a.kanan,"kanan","atas",110,40,6)],acara:[Wa($a.bahu,"kiri","atas",150,60,-8),Wa($a.mawar,"kanan","bawah",96,36,10)],hitungMundur:[Wa($a.juntai,"kiri","atas",92,24,0),Wa($a.kanan,"kanan","bawah",100,40,160)],galeri:[Wa($a.kiri,"kanan","atas",130,50,90),Wa($a.ranting,"kiri","bawah",66,16,6)],cerita:[Wa($a.kanan,"kiri","atas",104,40,-90),Wa($a.juntai,"kanan","bawah",88,22,180)],rsvp:[Wa($a.juntai,"kanan","atas",92,24,8),Wa($a.mawar,"kiri","bawah",92,36,-14)],amplop:[Wa($a.kanan,"kiri","atas",104,40,-90),Wa($a.ranting,"kanan","bawah",64,16,4)],penutup:[Wa($a.bahu,"kanan","atas",150,60,8),Wa($a.mawar,"kiri","bawah",96,38,-10)]};function sb(){const a=ho,t=V1,e=O1,n=$a,r=l=>Ma(l),o=`hv-tiga ${t.lapis.lama}s cubic-bezier(.55,0,.28,1) 0s forwards`,s=t.hero.tunda,p=(l,u)=>`hv-datang ${l}s cubic-bezier(.22,.61,.36,1) ${fe(u)}s backwards`;return Aa(a)+Fa(a)+Qe(a)+Da(a,".ms-kanan",n.kanan)+Da(a,".ms-kiri",n.kiri)+Da(a,".ms-mawar",n.mawar)+Da(a,".ms-ranting",n.ranting)+Da(a,".ms-eukb","m151-eukaliptus-b")+Da(a,".ms-euka","m151-eukaliptus-a")+Da(a,".ms-kuntum","m151-kuntum-sisi")+Da(a,".ms-pita","m151-pita")+Da(a,".ms-dkabur","m151-depan-kabur")+Da(a,".ms-tkabur","m151-taman-kabur")+Da(a,".ms-h-sambung","m151-sambung-a")+Da(a,".ms-bahu",n.bahu)+Da(a,".ms-h-juntai",n.juntai)+Da(a,".ms-h-bahu",n.bahu)+Da(a,".ms-h-kiri",n.kanan)+Da(a,".ms-h-mawar",n.mawar)+`
${a} .ms-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${D.tinta}}
${a} .ms-gulung{position:absolute;inset:0}
/* juri d151 p2: sampul diam tetap krem di samping lengkung; pita marun di kaki kertas baru menyala saat diketuk (0,3 dtk,
   sebelum lembar naik), jadi tepi krem bersiku tidak terlihat saat lembar naik */
/* juri d151 p1 (bukaan satu blok): tulisan sampul naik LEBIH CEPAT dari kertas (1,3x), awan 0,5x, bunga 1,5-2,3x */
/* divisi 151: kaki lembar disambung marun memudar (lengkung menyambung ke latar marun halaman 1, tanpa garis lurus saat naik) */
${a} .ms-gulung::after{content:'';position:absolute;left:0;right:0;top:100%;height:360px;background:linear-gradient(${D.marun},rgba(94,20,30,0));pointer-events:none}
/* sambungan marun memudar sebelum sampul dibuang (rekam d148: tanpa pudar = lonjakan 11% di bingkai serah) */
${a}.kh-membuka .ms-gulung::after{animation:ms-pudar .5s ease 2.6s forwards}
/* L1 kertas: lukisan t1 bila ada, sapuan kode bila belum */
${a} .ms-kertas{position:absolute;inset:0;background:${bt(J1)} center/100% 100% no-repeat,radial-gradient(120% 80% at 50% 30%,${D.krem},${D.krem2})}
${r(n.kertas)?`${a} .ms-kertas-gbr{background:${Q(n.kertas)} center/cover no-repeat,${D.krem}}`:""}
/* L2 awan sapuan cat air (tiga gumpal gradien) melintas pelan */
${a} .ms-awan{left:-40px;right:-40px;top:0;bottom:0}
${a} .ms-awan .hv-i{background:radial-gradient(38% 22% at 22% 30%,rgba(232,186,186,.38),transparent 70%),radial-gradient(30% 18% at 80% 58%,rgba(200,120,130,.2),transparent 70%),radial-gradient(42% 20% at 50% 88%,rgba(242,217,214,.5),transparent 70%)}
${a} .ms-awan-h{--gs:18px;animation:hv-geser 17s ease-in-out infinite alternate}
/* L3 sinar pagi miring, berdenyut */
${a} .ms-sinar{inset:0}
${a} .ms-sinar .hv-i{background:linear-gradient(115deg,transparent 18%,rgba(255,246,232,.55) 24%,transparent 32%,transparent 46%,rgba(255,246,232,.35) 52%,transparent 60%)}
${a} .ms-sinar-h{--d0:.25;--d1:.85;animation:hv-denyut 7.4s ease-in-out infinite}
/* lapis bunga */
${a} .ms-taman{position:absolute;inset:0;pointer-events:none}
${a} .ms-cadangan .hv-i{filter:${up}}
/* cadangan diputar di PUSATNYA (poros goyang lukisan baru ada di pangkal rangkaian, lihat di bawah) */
${a} .ms-sampul .ms-cadangan .hv-i,${a} .ms-hero .ms-cadangan .hv-i{transform-origin:50% 50%!important}
${a} .ms-kiri{left:${r(n.kiri)?-70:-74}px;top:calc(${Va} - ${r(n.kiri)?96:64}px);width:${r(n.kiri)?176:226}px${r(n.kiri)?"":";height:226px"}}
${a} .ms-kiri .hv-i{transform-origin:12% 10%}
${a} .ms-kiri.ms-cadangan .hv-i{background-image:${qt("buket-10")};rotate:152deg}
${a} .ms-kanan{right:${r(n.kanan)?-40:-46}px;top:calc(${Va} - ${r(n.kanan)?64:30}px);width:150px${r(n.kanan)?"":";height:150px"}}
${a} .ms-kanan .hv-i{transform-origin:88% 10%}
${a} .ms-kanan.ms-cadangan .hv-i{background-image:${qt("buket-3")};rotate:-140deg}
/* divisi 151: ranting tegak di tepi kiri, setinggi sisi KOSONG nama kedua (rata kanan) sampai bahu lengkung */
${a} .ms-ranting{left:-34px;bottom:calc(${Va} + ${e.tinggi-24}px);width:92px}
${a} .ms-ranting .hv-i{transform-origin:40% 100%}
${a} .ms-ayun-d{--ay:1.4deg;animation:hv-ayun 5.6s ease-in-out -.7s infinite alternate}
/* putaran aset d151: lapis baru. Eukaliptus di BELAKANG buket (tepi atas), kuntum di tepi kanan setinggi tanggal (sisi
   kosong), pita menjuntai dari buket kanan (berhenti di atas nama kedua), mawar kabur paling dekat kamera di kaki kiri
   (di luar isi lengkung), taman kabur jauh di belakang lengkung. Tidak ada yang masuk kolom tulisan. */
${a} .ms-eukb{right:-34px;top:calc(${Va} - 30px);width:96px}
${a} .ms-eukb .hv-i{transform-origin:70% 0}
${a} .ms-euka{left:-30px;top:calc(${Va} + 40px);width:86px}
${a} .ms-euka .hv-i{transform-origin:20% 0}
${a} .ms-kuntum{right:-30px;bottom:calc(${Va} + ${e.tinggi+18}px);width:min(92px,calc(var(--tu-layar,720px) * .12))}
${a} .ms-kuntum .hv-i{transform-origin:90% 50%}
${a} .ms-pita{right:58px;top:calc(${Va} - 8px);width:44px}
${a} .ms-pita .hv-i{transform-origin:50% 0}
${a} .ms-dkabur{left:-92px;bottom:calc(${Va} + 40px);width:168px}
${a} .ms-dkabur .hv-i{transform-origin:20% 80%}
${a} .ms-tkabur{left:-30px;right:-30px;bottom:calc(${Va} + ${e.tinggi-60}px);opacity:.75}
${a} .ms-h-sambung{left:-24px;bottom:calc(var(--tu-layar,720px) * .07 - 58px);width:min(300px,calc(var(--tu-layar,720px) * .4));z-index:3;--px:-40px}
${a} .ms-ayun-e{--ay:1.1deg;animation:hv-ayun 6.8s ease-in-out -1.3s infinite alternate}
${a} .ms-ayun-f{--ay:1.3deg;animation:hv-ayun 7.6s ease-in-out -2.2s infinite alternate}
${a} .ms-ayun-g{--ay:1.8deg;animation:hv-ayun 4.4s ease-in-out -.4s infinite alternate}
${a} .ms-ayun-h{--ay:.8deg;animation:hv-ayun 6.1s ease-in-out -3s infinite alternate}
${a} .ms-kibar{--ay:3deg;animation:hv-ayun 2.9s ease-in-out infinite alternate}
${a} .ms-tkabur-h{--gs:10px;animation:hv-geser 21s ease-in-out infinite alternate}
/* mawar depan: pojok kanan bawah, setengah keluar layar, di luar lajur tulisan lengkung */
${a} .ms-mawar{right:-78px;bottom:calc(${Va} - 44px);width:${r(n.mawar)?150:136}px${r(n.mawar)?"":";height:136px"}}
${a} .ms-mawar .hv-i{transform-origin:70% 90%}
${a} .ms-mawar.ms-cadangan{right:-40px;bottom:calc(${Va} + ${e.tinggi-118}px)}
${a} .ms-mawar.ms-cadangan .hv-i{background-image:${qt("buket-17")};rotate:18deg}
/* rangkaian bahu di BELAKANG lengkung: tengahnya tertutup lengkung, bahu kiri-kanan menyembul (tanggal tetap bersih) */
${a} .ms-bahu{${r(n.bahu)?`left:-20px;width:400px;bottom:calc(${Va} + ${Math.round(e.tinggi-10-Sp(n.bahu,400))}px)`:`left:-6px;right:-6px;bottom:calc(${Va} + ${e.tinggi-64}px);height:150px`}}
${a} .ms-bahu .hv-i{transform-origin:50% 70%}
${a} .ms-bahu.ms-cadangan .hv-i{background:${qt("buket-16")} 0 40%/150px 150px no-repeat,${qt("buket-17")} 100% 30%/130px 130px no-repeat}
/* monogram inisial + garis tegak */
${a} .ms-mono{position:absolute;left:0;right:0;top:max(70px,calc(${Va} + 58px));display:flex;align-items:center;justify-content:center;gap:12px;font-family:${d.cormorant};font-size:28px;font-weight:500;letter-spacing:.08em;color:${D.marsala}}
${a} .ms-mono b{display:block;width:1px;height:34px;background:${D.emas}}
${a} .ms-label{position:absolute;left:0;right:0;top:max(118px,calc(${Va} + 104px));text-align:center;font-size:10.5px;font-weight:500;letter-spacing:.4em;text-transform:uppercase;color:${D.tinta}}
/* nama skrip bertumpuk */
${a} .ms-nama{position:absolute;left:30px;right:30px;top:max(150px,calc(${Va} + 132px));text-align:center;color:${D.tinta}}
${a} .ms-sampul .ms-nama{scale:calc(1 - var(--tu-pangkas,0) / 180);transform-origin:50% 0}
${a} .ms-nama-a,${a} .ms-nama-b{font-family:${Pt};font-size:62px;line-height:1.05;white-space:nowrap}
${a} .ms-nama-a{text-align:left;padding-left:8px}
${a} .ms-nama-b{text-align:right;padding-right:8px}
${a} .ms-dan{font-family:${Pt};font-size:34px;line-height:.9;color:${D.emas}}
/* juri p2 d135: blok tanggal dijangkarkan ke LENGKUNG (bukan ke atas) */
${a} .ms-tanggal{position:absolute;left:0;right:0;bottom:calc(${Va} + ${e.tinggi+10}px);text-align:center;transform-origin:50% 100%;scale:calc(1 - var(--tu-pangkas,0) / 200)}
${a} .ms-tgl{font-family:${d.serif};font-size:70px;font-weight:600;line-height:.9;font-variant-numeric:lining-nums;color:${D.marsala}}
${a} .ms-bln{position:relative;margin-top:-6px;font-family:${Pt};font-size:38px;line-height:1.1;color:#8A6A35;text-shadow:0 0 3px ${D.krem},0 0 3px ${D.krem},0 0 8px ${D.krem}}
${a} .ms-thn{margin-top:2px;font-family:${d.cormorant};font-size:20px;font-weight:600;letter-spacing:.34em;color:${D.tinta}}
/* panel LENGKUNG marun naik dari kaki layar */
${a} .ms-lengkung{position:absolute;left:${e.sisi}px;right:${e.sisi}px;bottom:-2px;height:calc(${e.tinggi}px + ${Va});padding:0 30px calc(${Va} + 32px);display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;border-radius:170px 170px 0 0;background:radial-gradient(90% 60% at 50% 0%,#8A2633,${D.marun} 70%);box-shadow:inset 0 0 0 1px rgba(184,149,90,.5),inset 0 0 0 7px ${D.marun},inset 0 0 0 8px rgba(184,149,90,.35),0 -8px 18px -10px rgba(74,15,23,.45);color:${D.krem}}
${a} .ms-kecil{font-size:10px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:#E9C9B6}
${a} .ms-tamu{margin-top:4px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.2;color:${D.krem};overflow-wrap:anywhere}
${a} .ms-buka{position:relative;overflow:hidden;margin-top:16px;min-height:46px;padding:0 28px;border:0;border-radius:999px;background:${D.krem};color:${D.marun};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 10px 18px -10px rgba(0,0,0,.6)}
${a} .ms-buka-kilau{border-radius:999px}
${a} .ms-buka-kilau .hv-sapu{background:linear-gradient(90deg,transparent,rgba(226,190,130,.55),transparent);animation:hv-sapu 4.3s ease-in-out 1.2s infinite}
/* GERAK HIDUP sampul (tempo beda; dijeda rangka saat diketuk) */
${a} .ms-ayun-a{--ay:1.2deg;animation:hv-ayun 3.5s ease-in-out infinite alternate}
${a} .ms-ayun-b{--ay:1.6deg;animation:hv-ayun 4.8s ease-in-out -2s infinite alternate}
${a} .ms-ayun-c{--ay:2deg;animation:hv-ayun 5.5s ease-in-out -1s infinite alternate}
${a} .ms-bahu-h{--np:1.015;animation:hv-napas 5.2s ease-in-out infinite}
${dt(a,".ms-kelopak",{jenis:"jatuh",n:5,isi:["linear-gradient(135deg,#C2525F,#7A1F2B)","linear-gradient(135deg,#F2C9C6,#D9898F)","linear-gradient(135deg,#E8A4A8,#A8384A)"],ukuran:[9,15],bentuk:"kelopak",tempo:[9,14],daerah:[4,96,-6,30],jarak:720,benih:11})}
${dt(a,".ms-debu",{jenis:"kedip",n:5,isi:["radial-gradient(circle,#F6DFA6,rgba(214,176,98,0) 70%)"],ukuran:[4,8],bentuk:"titik",tempo:[2.6,4.6],daerah:[6,94,8,70],benih:23})}
${dt(a,".ms-percik",{jenis:"jatuh",n:6,isi:["linear-gradient(135deg,#C2525F,#7A1F2B)","linear-gradient(135deg,#F2C9C6,#D9898F)"],ukuran:[10,16],bentuk:"kelopak",tempo:[1,1],daerah:[44,56,84,88],benih:37})}
${a} .ms-percik>.hv-b{animation:none}
/* BUKAAN babak 1: tombol berdenyut, kelopak memercik dari tombol, buket tersibak (18% hv-tiga) */
@keyframes ms-denyut{30%{transform:scale(.92)}60%{transform:scale(1.06)}100%{transform:scale(1)}}
${a}.kh-membuka .ms-buka{pointer-events:none;animation:ms-denyut .6s cubic-bezier(.3,0,.3,1) both,ms-pudar .35s ease .55s forwards}
${a}.kh-membuka .ms-percik>.hv-b{animation:hv-hambur 1.5s cubic-bezier(.2,.6,.3,1) both}
${Array.from({length:6},(l,u)=>`${a} .ms-percik>.hv-b:nth-child(${u+1}){--hx:${Math.round(Math.cos(u/6*Math.PI*2)*(90+u%3*30))}px;--hy:${Math.round(Math.sin(u/10*Math.PI*2)*(70+u%4*22)-120)}px;--hr:${(u%2?1:-1)*(160+u*18)}deg;animation-delay:${fe(.08+u%4*.04)}s!important}`).join(`
`)}
/* BUKAAN babak 2: lembar krem digulir naik; tiap lapis dengan laju sendiri (LAJU_MS) */
@keyframes ms-gulung{to{transform:translate3d(0,-${t.gulung.jarak}px,0)}}
${a}.kh-membuka .ms-gulung{animation:ms-gulung ${t.gulung.lama}s cubic-bezier(.45,0,.4,1) ${t.gulung.tunda}s forwards}
/* putaran aset d151 (tepi siku): lengkung melebar selebar layar saat diketuk, jadi tidak ada pita krem bersiku di sisinya saat lembar naik */
@keyframes ms-lengkung-lebar{to{transform:scaleX(1.13)}}
${a}.kh-membuka .ms-lengkung{animation:ms-lengkung-lebar .45s cubic-bezier(.3,0,.3,1) .1s both;transform-origin:50% 100%}
/* garis emas lengkung (inset) dilepas saat diketuk: tanpa ini kotak garis lurus terlihat saat lembar naik (strip p4 b-1200..1800) */
${a}.kh-membuka .ms-lengkung{box-shadow:0 -8px 18px -10px rgba(74,15,23,.45)}
${a} .ms-awan{${_a(ht.awan)}}
${a} .ms-kanan{${_a(ht.kanan,{sx:10,sy:-8,sr:6})}}
${a} .ms-kiri{${_a(ht.kiri,{sx:-14,sy:-6,sr:-6})}}
${a} .ms-bahu{${_a(ht.bahu,{ss:1.04})}}
${a} .ms-mawar{${_a(ht.mawar,{sy:10,sr:8})}}
${a} .ms-ranting{${_a(ht.ranting,{sx:-12,sr:-4})}}
${a} .ms-eukb{${_a(ht.eukb,{sx:8,sr:3})}}
${a} .ms-euka{${_a(ht.euka,{sx:-8,sr:-3})}}
${a} .ms-kuntum{${_a(ht.kuntum,{sx:12,sr:5})}}
${a} .ms-pita{${_a(ht.pita,{sy:-10,sr:8})}}
${a} .ms-dkabur{${_a(ht.dkabur,{sx:-16,sr:-4})}}
${a} .ms-kelopak{${_a(ht.kelopak)}}
${a} .ms-debu{${_a(ht.debu)}}
${a}.kh-membuka .ms-taman>.hv-o,${a}.kh-membuka .ms-awan{animation:${o}}
/* putaran 4 (induk, ukur a15: bingkai ketuk 117 md = lapis selayar penuh mulai serentak): giliran mulai selisih +-80 md */
${a}.kh-membuka .ms-taman>.ms-kiri{animation-delay:0s}
${a}.kh-membuka .ms-taman>.ms-kanan{animation-delay:.08s}
${a}.kh-membuka .ms-taman>.ms-mawar{animation-delay:.16s}
${a}.kh-membuka .ms-taman>.ms-ranting{animation-delay:.04s}
${a}.kh-membuka .ms-taman>.ms-eukb{animation-delay:.2s}
${a}.kh-membuka .ms-taman>.ms-euka{animation-delay:.12s}
${a}.kh-membuka .ms-taman>.ms-kuntum{animation-delay:.1s}
${a}.kh-membuka .ms-taman>.ms-pita{animation-delay:.06s}
${a}.kh-membuka .ms-taman>.ms-dkabur{animation-delay:.14s}
${a}.kh-membuka .ms-awan{animation-delay:.24s}
/* juri p1: rangkaian bahu ikut lembar dan TENGGELAM ke belakang lengkung (tidak pernah naik ke atas tanggal) */
${a}.kh-membuka .ms-bahu{animation:hv-tiga ${t.gulung.lama}s cubic-bezier(.55,0,.28,1) ${t.gulung.tunda}s forwards}
/* juri p1: isi lengkung (Kepada, tamu, tombol) pudar di babak 1; lengkung sendiri memudar saat lembar naik, jadi tidak ada
   balok marun bertombol yang lewat di atas foto halaman pertama (latar halaman pertama = marun yang sama) */
@keyframes ms-pudar{to{opacity:0}}
${a}.kh-membuka .ms-kecil,${a}.kh-membuka .ms-tamu{animation:ms-pudar .5s ease .25s forwards}

${a}.kh-membuka .ms-kelopak,${a}.kh-membuka .ms-debu{animation:hv-tiga ${fe(t.lapis.lama+.4)}s cubic-bezier(.4,0,.3,1) .2s forwards}
/* HALAMAN PERTAMA: marun berlapis, foto di jendela lengkung bertepi krem */
${a} .ms-hero{background:radial-gradient(100% 70% at 50% 30%,#7E1C28,${D.marun} 55%,${D.marun2});color:${D.krem};overflow:clip}
/* divisi 151: overflow:clip (bukan hidden) di halaman 1 + bagian badan: hidden menjadikan wadah gulir sendiri, jadi
   paralaks gulir animation-timeline:view() di dalamnya tidak pernah maju (pelajaran d143) */
${a} .kh-sek{overflow:clip}
${a} .ms-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 40%,transparent 55%,rgba(40,6,12,.55));pointer-events:none}
${a} .ms-hero::after{content:'';position:absolute;left:-10%;right:-10%;bottom:-1px;height:calc(var(--tu-layar,720px) * .07);border-radius:50% 50% 0 0 / 100% 100% 0 0;background:${D.krem};box-shadow:0 -1px 0 1px rgba(184,149,90,.6)}
${a} .ms-h-sapuan{left:-60px;right:-60px;top:0;height:calc(var(--tu-layar,720px) * .7);--px:260px}
${a} .ms-h-sapuan .hv-i{background:radial-gradient(34% 24% at 24% 26%,rgba(160,52,66,.45),transparent 70%),radial-gradient(30% 20% at 78% 64%,rgba(40,6,12,.35),transparent 70%)}
${a} .ms-h-sapuan-h{--gs:22px;animation:hv-geser 19s ease-in-out infinite alternate}
${a} .ms-hero-jendela{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .1);width:min(250px,calc(var(--tu-layar,720px) * .37));aspect-ratio:5/7;transform:translateX(-50%);border-radius:999px 999px 6px 6px;overflow:hidden;background:${D.marun2};box-shadow:0 0 0 6px ${D.krem},0 0 0 7px rgba(184,149,90,.8),0 24px 40px -18px rgba(0,0,0,.7)}
${a} .ms-hero-napas{position:absolute;inset:0;animation:hv-napas 20s ease-in-out infinite;--np:1.04}
${a} .ms-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
${a} .ms-polos{background:repeating-linear-gradient(135deg,#6A1823 0 8px,${D.marun} 8px 16px)}
/* juntai bunga dari tepi atas kiri */
${a} .ms-h-juntai{left:-36px;top:-14px;width:110px;--px:-260px}
${a} .ms-h-juntai .hv-i{transform-origin:40% 0}
${a} .ms-h-juntai-h{--ay:2.2deg;animation:hv-ayun 4s ease-in-out infinite alternate}
/* rangkaian di BAHU jendela (melengkung di atas lengkung foto) */
${a} .ms-h-bahu{left:50%;top:calc(var(--tu-layar,720px) * .1 - 34px);width:min(300px,calc(var(--tu-layar,720px) * .45));margin-left:calc(min(300px,calc(var(--tu-layar,720px) * .45)) / -2);--px:-50px}
${a} .ms-h-bahu.ms-cadangan{left:calc(50% - min(250px,calc(var(--tu-layar,720px) * .37)) / 2 - 90px);top:calc(var(--tu-layar,720px) * .1 + 120px);width:190px;height:190px;margin-left:0}
${a} .ms-h-bahu.ms-cadangan .hv-i{background-image:${qt("buket-17")};rotate:-18deg}
${a} .ms-h-bahu-h{--np:1.02;animation:hv-napas 6.1s ease-in-out infinite}
/* kaki: buket kecil kiri bawah (diputar, bukan cermin) + mawar besar kanan bawah, di luar lajur nama */
${a} .ms-h-kiri{left:-44px;bottom:${r(n.kanan)?"-10px":"calc(var(--tu-layar,720px) * .03)"};width:${r(n.kanan)?"min(150px,calc(var(--tu-layar,720px) * .19))":"150px"}${r(n.kanan)?"":";height:150px"};--px:80px}
${a} .ms-h-kiri .hv-i{rotate:160deg}
${a} .ms-h-kiri.ms-cadangan{left:calc(50% + min(250px,calc(var(--tu-layar,720px) * .37)) / 2 - 70px);top:calc(var(--tu-layar,720px) * .1 - 40px);bottom:auto}
${a} .ms-h-kiri.ms-cadangan .hv-i{background-image:${qt("buket-3")}}
${a} .ms-h-mawar{right:-40px;bottom:-18px;width:min(164px,calc(var(--tu-layar,720px) * .2));--px:110px}
${a} .ms-h-mawar-h{--ay:1.6deg;animation:hv-ayun 5.3s ease-in-out infinite alternate}
${a} .ms-hero-teks{position:absolute;left:24px;right:24px;top:calc(var(--tu-layar,720px) * .1 + min(250px,calc(var(--tu-layar,720px) * .37)) * 1.4 + 26px);text-align:center}
${a} .ms-hero-teks::before{content:'';display:block;width:64px;height:10px;margin:0 auto 12px;background:linear-gradient(90deg,transparent,#E3C08A 30%,#E3C08A 70%,transparent) center/100% 1px no-repeat,radial-gradient(circle,#E3C08A 2.5px,transparent 3px) center/10px 10px no-repeat}
${a} .ms-hero-nama{font-family:${Pt};font-size:48px;line-height:1.15;white-space:nowrap;color:${D.krem}}
${a} .ms-hero-dan{font-size:34px;color:#E3C08A}
${a} .ms-hero-tgl{margin-top:10px;font-family:${d.cormorant};font-size:18px;letter-spacing:.06em;white-space:pre;color:#F1DCCB}
${dt(a,".ms-h-kelopak",{jenis:"jatuh",n:4,isi:["linear-gradient(135deg,#F2C9C6,#D9898F)","linear-gradient(135deg,#E8A4A8,#A8384A)"],ukuran:[8,13],bentuk:"kelopak",tempo:[10,15],daerah:[4,96,-8,20],jarak:720,benih:51,puncak:.8})}
${dt(a,".ms-h-debu",{jenis:"kedip",n:5,isi:["radial-gradient(circle,#F6DFA6,rgba(214,176,98,0) 70%)"],ukuran:[4,7],bentuk:"titik",tempo:[2.8,5.2],daerah:[4,96,4,60],benih:59})}
/* BUKAAN babak 3: halaman pertama mendarat (jendela naik + pantul, bunga tumbuh dari tepi, nama per kata) */
/* putaran ukur d151: foto MASUK LEWAT GERAK (tanpa pudar): jendela naik pelan dari balik bunga kaki selama 1,4 dtk */
@keyframes ms-jendela-naik{0%{transform:translate3d(-50%,420px,0)}82%{transform:translate3d(-50%,-5px,0)}100%{transform:translate3d(-50%,0,0)}}
${a}.kh-membuka .ms-hero-jendela{animation:ms-jendela-naik 1.4s cubic-bezier(.22,.61,.36,1) ${s}s backwards}
/* divisi 151: lapis halaman 1 datang SEMENTARA lembar masih naik (tidak menunggu layar marun kosong), jarak datang
   menurut kedalaman: bahu (dekat jendela) 120 px, juntai 260, buket kaki 230, mawar depan 300 = laju beda di strip */
${a}.kh-membuka .ms-h-bahu{--dy:120px;--ds:.85;animation:${p(1.3,s+.25)}}
${a}.kh-membuka .ms-h-juntai{--dy:-260px;animation:${p(1.4,s-.1)}}
${a}.kh-membuka .ms-h-kiri{--dx:-120px;--dy:230px;animation:${p(1.3,s+.15)}}
${a}.kh-membuka .ms-h-mawar{--dx:140px;--dy:300px;animation:${p(1.3,s+.3)}}
${a}.kh-membuka .ms-h-sapuan{--dy:0px;animation:hv-datang 1.4s ease ${fe(s-.2)}s backwards}
${a}.kh-membuka .ms-hero-nama .hv-kata{animation:${p(.8,s+.8)}}
${a}.kh-membuka .ms-hero-nama .hv-k2{animation-delay:${fe(s+.92)}s}
${a}.kh-membuka .ms-hero-nama .hv-k3{animation-delay:${fe(s+1.04)}s}
${a}.kh-membuka .ms-hero-tgl{--dy:14px;animation:hv-datang .6s ease ${fe(s+1.2)}s backwards}
${a}.kh-membuka .ms-h-debu{--dy:-30px;animation:hv-datang .8s ease ${fe(s+1)}s backwards}
${ji(a,".ms-hero")}
/* divisi 151: paralaks gulir diukur sepanjang halaman 1 (timeline bernama di .ms-hero), bukan sepanjang lapis kecil itu
   sendiri; ukur-gulir-d151 sebelumnya: laju 1,0-1,1 (nyaris tak terasa). Laju beda: sapuan tertinggal, bunga depan mendahului. */
${a} .ms-hero{view-timeline-name:--ms-hero}
@supports (animation-timeline:view()){${a} .ms-hero .hv-pxi{animation-timeline:--ms-hero}}
/* BADAN: krem menerus + sapuan cat air, teks LANGSUNG tampil */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
/* divisi 140: sapuan badan = gradien (bukan SVG ber-filter turbulensi): badan yang dibangunkan di akhir bukaan tidak lagi
   melukis filter SVG setinggi halaman (ukur-bukaan: 6 bingkai patah sesudah ritual) */
${a} .kh-isi{background:radial-gradient(42% 16% at 86% 22%,rgba(242,217,214,.55),transparent 72%) 0 0/100% 1400px repeat-y,radial-gradient(36% 14% at 12% 68%,rgba(242,217,214,.42),transparent 72%) 0 0/100% 1400px repeat-y,linear-gradient(180deg,${D.krem},${D.krem2} 50%,${D.krem});color:${D.tinta}}
${a} .kh-sek{position:relative;padding:86px 30px 64px}
${a} .kh-sek-isi{max-width:390px}
${a} .kh-kecil{color:${D.marsala};font-weight:600}
${a} .kh-judul{font-family:${Pt};font-size:50px;font-weight:400;line-height:1.12;color:${D.tinta}}
/* dua benda tepi per bagian (talang atas / bawah), masuk + paralaks terikat gulir */
${ed(a,ob,130)}
${id(a,["ayat","mempelai","acara","hitungMundur","galeri","cerita","rsvp","amplop","penutup"],n.juntai,n.ranting,30)}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:21px;line-height:1.55;font-style:italic;color:${D.tinta}}
${a} .kh-p{font-size:17px;color:${D.tinta}}
/* ikon di lingkaran marun */
${a} .ms-ikon{display:flex;align-items:center;justify-content:center;width:52px;height:52px;margin:0 auto 12px;border-radius:50%;background:${D.marsala};color:${D.krem};box-shadow:0 0 0 3px ${D.krem},0 0 0 4px rgba(184,149,90,.6)}
${a} .ms-ikon svg{width:30px;height:30px}
/* pemisah berat: rangkaian bunga cat air selebar layar */
${a} .ms-berat{position:relative;height:120px;margin:-60px -30px 18px;pointer-events:none}
${a} .ms-berat>i{position:absolute;top:0;display:block;background:center/contain no-repeat}
${r(n.bahu)?`${a} .ms-berat-a{left:10%;right:10%;height:120px;background-image:${Q(n.bahu)}}
${a} .ms-berat-b{display:none}`:`${a} .ms-berat>i{filter:${up}}
${a} .ms-berat-a{left:20px;width:170px;height:130px;background-image:${qt("buket-18")};rotate:-8deg}
${a} .ms-berat-b{right:24px;width:150px;height:120px;background-image:${qt("buket-4")};rotate:10deg}`}
${a} .ms-ringan .ms-berat{display:none}
/* mempelai: jendela lengkung bertepi krem bergaris emas */
${a} .ms-jendela{position:relative;width:min(200px,60%);aspect-ratio:5/7;height:auto!important;margin:24px auto 0;border-radius:999px 999px 4px 4px!important;box-shadow:0 0 0 5px ${D.krem},0 0 0 6px rgba(184,149,90,.7),0 18px 26px -18px rgba(70,20,30,.6)}
${a} .ms-jendela>.kh-foto-isi,${a} .ms-jendela>img{position:relative;width:100%;height:100%;border-radius:999px 999px 4px 4px;overflow:hidden}
${a} .kh-nama{font-family:${Pt};font-size:42px;font-weight:400;color:${D.tinta}}
${a} .kh-nama.kh-panjang{font-size:32px}
${a} .kh-dan{font-family:${Pt};font-size:40px;color:${D.emas}}
${a} .kh-ortu,${a} .kh-ortu b{color:${D.tinta}}
${a} .kh-ig{font-size:14px;color:${D.marsala}}
/* acara = panel LENGKUNG marun (acuan ref1) */
${a} .kh-acara-kartu{position:relative;margin-top:30px;padding:56px 24px 30px;border:0;border-radius:170px 170px 6px 6px;background:radial-gradient(90% 50% at 50% 0%,#8A2633,${D.marun} 70%);color:${D.krem};box-shadow:inset 0 0 0 1px rgba(184,149,90,.55),inset 0 0 0 7px ${D.marun},inset 0 0 0 8px rgba(184,149,90,.35),0 22px 30px -22px rgba(70,20,30,.7)}
${a} .kh-acara-kartu *{color:${D.krem}}
${a} .kh-acara-kartu .ms-ikon{background:${D.krem};color:${D.marsala};box-shadow:0 0 0 3px ${D.marun},0 0 0 4px rgba(184,149,90,.6)}
${a} .kh-acara-kartu .ms-ikon *{color:${D.marsala}}
${a} .kh-acara-kartu .ms-ikon{width:44px;height:44px;margin:14px auto 8px}
${a} .kh-acara-kartu>.ms-ikon:first-child{margin-top:0}
${a} .kh-acara-nama{font-family:${Pt};font-size:42px;font-weight:400}
${a} .kh-acara-tgl{font-size:11px;color:#E9C9B6!important}
${a} .kh-btn{border-radius:999px;border-color:${D.marsala};color:${D.marsala};font-weight:600}
${a} .kh-acara-kartu .kh-btn,${a} .kh-acara-kartu .kh-btn *{border-color:${D.krem};color:${D.krem}}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi{background:${D.marsala};border-color:${D.marsala};color:${D.krem}}
${a} .kh-hitung>div{border:0;padding:16px 0 14px;background:${D.marsala};color:${D.krem};border-radius:999px 999px 4px 4px}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:32px;color:${D.krem}}
${a} .kh-hitung span{font-size:10.5px;color:#E9C9B6}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 60px);max-width:none;margin-left:-30px;aspect-ratio:4/3;border-radius:0;box-shadow:none}
${a} .kh-galeri{gap:16px 12px;padding:10px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden}
${a} .kh-galeri .kh-foto-isi::after{background-position:50% 24%!important}
${a} .kh-galeri img{object-position:50% 26%}
${a} .ms-cetak{border:6px solid ${D.krem};box-shadow:0 0 0 1px rgba(184,149,90,.5),0 12px 18px -14px rgba(70,20,30,.55)}
${a} .tu-fb.tu-fb-penutup{width:150px;height:210px;border-radius:999px 999px 4px 4px;border:5px solid ${D.krem};box-shadow:0 0 0 1px rgba(184,149,90,.7),0 14px 20px -14px rgba(70,20,30,.55)}
${a} .kh-rek{border:0;border-radius:6px;background:${D.krem};color:${D.tinta};box-shadow:inset 0 0 0 1px rgba(122,31,43,.25)}
${a} .kh-rek *{color:${D.tinta}}
${a} .kh-f label{color:${D.marsala}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(122,31,43,.3);border-radius:6px;background:#FFFCF9;color:${D.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:6px;border-color:rgba(122,31,43,.45);color:${D.tinta}}
${a} .kh-uc{border-top:1px solid rgba(122,31,43,.18)}
${a} .kh-uc b{font-size:14px;color:${D.tinta}}
${a} .kh-uc span{font-size:14px;color:${D.marsala}}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${Pt};font-size:50px;color:${D.tinta}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${D.marsala}}
@media (prefers-reduced-motion:reduce){${a} .ms-sampul *,${a} .ms-gulung,${a} .ms-taman,${a} .ms-hero *,${a} .kh-sek::before,${a} .kh-sek::after{animation:none!important}}
`}const fe=a=>Math.round(a*100)/100,pb={tema:Y1,idAkar:"floralMarsala",aw:"ms",durasiBuka:3900,kamus:fa(),adegan:"taman",bingkai:ab,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:()=>nd(sb(),ho,`${ho}.kh-membuka `,!0),sampul:q1,hero:tb,tirai:a=>eb(a),ganti:{acara:(a,t,e)=>nb(e(),t),amplop:(a,t,e)=>rb(e(),t)},sesudah:(a,t)=>{ib(a),Oe(a,t,".ms-hero")}},kp="khas-boarding",lb="#khasBoarding",ae=va,_n="'Pinyon Script','Great Vibes',cursive",z={navy:"#0F1C33",navy2:"#16264A",krem:"#F3EEE4",krem2:"#E8E1D3",tinta:"#15213B",tinta2:"#5B6274",merah:"#B3303A",taupe:"#A69B8D"},db={tepi:30,sobek:492},ub={terbang:{tunda:.05,lama:1},cap:{tunda:.12,lama:.5},belah:{tunda:.8,lama:1.35,jarak:430}},Ia={langit:"t2-belakang-langit",awan:"t2-awan",pesawat:"t2-pesawat",globe:"t2-globe",perangko:"t2-perangko",label:"t2-label-bagasi",bandara:"t2-bandara"},kb=1.75,Ce={langit:{ks:1.08,ko:0},bintang:{ks:1.15,ko:0},awanJauh:{kx:-60,ks:1.25,ko:0},awanDekat:{ky:90,ks:1.7,ko:0},label:{kx:170,ky:40,kr:40,ks:1.4},lintas:{ky:-40,ks:1.25,ko:0},lampu:{ky:60,ks:1.3,ko:0}},hb=["mempelai","galeri","rsvp"],gb={id:kp,nama:"Keberangkatan",keluarga:"kekinian",deskripsi:"Tiket krem bergerigi di latar navy: nama kalian, globe, cap pos, dan kotak data acara. Diketuk, pesawatnya lepas landas dan tiketnya membelah di garis sobek.",palet:{kertas:z.navy,kertas2:z.krem,tinta:z.krem,aksen:z.merah,aksen2:z.taupe,lain:{krem:z.krem}},font:{script:_n,serif:d.cormorant,sans:d.jost,urlStylesheet:null},pembuka:"tiket-membelah",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Tiket tegak navy"),kurasi:"tayang",paket:"eksklusif",pratinjau:`tema/pratinjau/${kp}.jpg`},cb=[],mb='<svg viewBox="0 0 64 30"><path d="M0 5q4-4 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0M0 15q4-4 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0M0 25q4-4 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',de='<svg viewBox="0 0 24 24"><path d="M21.5 12.6c0-.7-.6-1.2-1.3-1.2h-5.4L10 3.5H8.2l2.4 7.9H5.4L3.6 9H2l1.3 3.6L2 16.2h1.6l1.8-2.4h5.2l-2.4 7.9H10l4.8-7.9h5.4c.7 0 1.3-.5 1.3-1.2z" fill="currentColor"/></svg>',bb='<svg viewBox="0 0 120 120"><defs><clipPath id="bp-gc"><circle cx="60" cy="60" r="52"/></clipPath><radialGradient id="bp-gg" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#D9D1C2" stop-opacity=".9"/></radialGradient></defs><circle cx="60" cy="60" r="52" fill="url(#bp-gg)"/><g clip-path="url(#bp-gc)" fill="none" stroke="#15213B" stroke-opacity=".55" stroke-width=".7"><ellipse cx="60" cy="60" rx="52" ry="16"/><ellipse cx="60" cy="60" rx="52" ry="34"/><path d="M8 60h104M60 8v104"/><ellipse cx="60" cy="60" rx="18" ry="52"/><ellipse cx="60" cy="60" rx="36" ry="52"/></g><defs><pattern id="bp-arsir" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v3" stroke="#15213B" stroke-opacity=".55" stroke-width=".8"/></pattern></defs><g clip-path="url(#bp-gc)" fill="url(#bp-arsir)" stroke="#15213B" stroke-width=".9" stroke-linejoin="round"><path d="M20 26c6-3 13-2 17 1l6 5c3 2 2 6-1 7l-4 1c-2 2 0 5-2 7l-5 2c-3 0-4-3-7-4s-5-4-5-8 0-8 1-11z"/><path d="M50 18c6-2 14-1 20 1 5 2 9 1 14 4 4 3 3 7 7 9 3 2 5 6 2 8-3 1-6-1-8 1-2 3 0 7-3 8-3 1-5-2-8-1-3 2-2 6-5 6-3 0-4-4-6-6-2-1-6 0-7-3 0-3 3-4 3-7 0-2-4-3-6-5-2-3 0-7 3-9 1-3 1-5 4-6z"/><path d="M62 62c2-2 6-1 7 2 1 2 4 2 5 4 1 3-2 5-1 8l-3 2c-2-1-3-4-5-4-2-1-4 0-5-2s0-5 2-6c-1-2-1-3 0-4z"/><path d="M78 80c4-2 10-1 13 2 2 2 1 6-2 7-3 2-7 1-10-1-2-2-3-6-1-8z"/><path d="M34 68c4-1 7 2 8 5 1 4-1 8 0 12 0 4-3 7-6 6-2-1-2-5-4-8-2-4-3-8-2-11 1-2 2-4 4-4z"/></g><circle cx="60" cy="60" r="52" fill="none" stroke="#15213B" stroke-width="1.4"/></svg>',Io=`<svg viewBox="0 0 360 120" preserveAspectRatio="none"><path d="M-10 90C60 20 120 110 190 60s110-50 180 0" fill="none" stroke="${z.krem}" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="6 7"/></svg>`;function $b(a,t){const e=a.tanggal();return i("div",{class:t,"aria-hidden":"true"},i("span",{},e?e.bulan.slice(0,3).toUpperCase():""),a.svg(de,{class:"bp-cap-pesawat"}),i("strong",{},e?e.tgl:""),i("span",{},e?e.tahun:""))}function hp(a){const t=[...a.trim()].length;return t>=11?" bp-sangat":t>=8?" bp-panjang":""}function wn(a,t,e=!1){const n=[...t].length,r=e&&n>40?" bp-isi-sangat":e&&n>22?" bp-isi-panjang":"";return i("div",{class:"bp-kotak"},i("p",{class:"bp-kotak-label"},a),i("p",{class:`bp-kotak-isi${r}`},t))}function xb(a,t){const e=a.data.bagian.sampul.isi,n=t.tanggal(),r=a.acaraUtama,[o,s]=wa(e.sapaanTamu),p=a.namaTamu({class:"bp-tamu"})??(s?i("p",{class:"bp-tamu"},s):null),[l,u]=t.nama(),h=a.bahasa==="en";return i("div",{class:"bp-sampul"},i("i",{class:`bp-langit${Ma(Ia.langit)?" bp-langit-gbr":""}`,"aria-hidden":"true"}),kt("bp-bintang",6),ka("bp-awan-jauh","bp-awan-jauh-h"),ka("bp-sorot","bp-sorot-h"),ka("bp-lintas","bp-lintas-h",t.svg(de)),kt("bp-jejak-lintas",6),i("div",{class:"bp-badan"},i("p",{class:"bp-label"},e.judul),i("i",{class:"bp-garis","aria-hidden":"true"}),Oa("bp-perangko",Ia.perangko),i("i",{class:"bp-pesawat","aria-hidden":"true"},t.svg(de)),i("i",{class:`bp-globe${Ma(Ia.globe)?" bp-globe-gbr":""}`,"aria-hidden":"true"},Ma(Ia.globe)?null:t.svg(bb),Fo("bp-globe-kilau")),i("p",{class:"bp-tegak","aria-hidden":"true"},h?"Departure":"Keberangkatan"),i("div",{class:"bp-nama"},a.paskan(i("p",{class:`bp-nama-a${hp(l)}`},l),22),i("p",{class:"bp-dan"},h?"and":"dan"),a.paskan(i("p",{class:`bp-nama-b${hp(u)}`},u),22)),i("div",{class:"bp-data"},wn(h?"Date":"Tanggal",n?`${n.tgl}.${n.bln}.${n.tahun}`:r?.tanggal??""),wn(h?"Time":"Jam",r?Y0(r):""),wn(h?"Destination":"Tujuan",r?.tempat??"",!0),wn(h?"Event":"Acara",r?.nama??"")),$b(t,"bp-cap"),t.svg(mb,{class:"bp-gelombang","aria-hidden":"true"})),i("div",{class:"bp-potong"},i("p",{class:"bp-kecil"},o),p?a.paskan(p,14):null,a.tombolBuka(i("button",{type:"button",class:"bp-buka"},e.teksTombol))),Oa("bp-label-bagasi",Ia.label,"bp-label-bagasi-h"),ka("bp-awan-dekat","bp-awan-dekat-h"),kt("bp-lampu",8),i("i",{class:"bp-jet","aria-hidden":"true"},Ma(Ia.pesawat)?null:t.svg(de)))}function fb(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto bp-cetak ${e}`},a):i("div",{class:`kh-foto bp-bulat ${e}`},a)}function yb(a,t){const[e,n]=t.nama(),r=t.tanggal(),{masuk:o}=pa(a,cb,"galeri-3",!0),s=o?za(a,o,"bp-hero-foto",!0):null;return i("section",{class:"kh-hero bp-hero"},i("i",{class:`bp-h-bandara${Ma(Ia.bandara)?" bp-h-bandara-gbr":""}`,"aria-hidden":"true"}),ka("bp-h-awan hv-px","bp-h-awan-h"),kt("bp-h-bintang",8),i("div",{class:"bp-hero-bingkai"},i("div",{class:"bp-hero-napas"},s??i("div",{class:"bp-hero-foto bp-polos"}))),Oa("bp-h-perangko",Ia.perangko),i("i",{class:"bp-hero-jejak","aria-hidden":"true"},t.svg(Io)),i("i",{class:"bp-hero-pesawat","aria-hidden":"true"},i("i",{class:"bp-hero-pesawat-h hv-hidup"},t.svg(de))),Oa("bp-h-label hv-px",Ia.label,"bp-h-label-h"),i("div",{class:"bp-hero-teks"},i("p",{class:"bp-hero-label"},a.data.bagian.sampul.isi.judul),a.paskan(i("p",{class:"bp-hero-nama",...a.ketuk("nama")},...Ve(e,i("span",{class:"bp-hero-dan"},a.bahasa==="en"?" and ":" dan "),n)),22),i("p",{class:"bp-hero-tgl",...a.ketuk("tanggal")},r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function wb(a,t){const{sel:e,hari:n}=Hl(a.acaraUtama?.tanggal),r=t.tanggal();if(n===null||!r)return null;const o=(a.bahasa==="en"?["M","T","W","T","F","S","S"]:["S","S","R","K","J","S","M"]).map(p=>i("span",{class:"bp-kal-hari"},p)),s=e.map(p=>p===null?i("b",{class:"bp-kal-sel bp-kal-kosong"}):i("b",{class:p===n?"bp-kal-sel bp-kal-acara":"bp-kal-sel"},String(p)));return i("div",{class:"bp-kal"},i("p",{class:"bp-kal-bln"},`${r.bulan} ${r.tahun}`),i("div",{class:"bp-kal-kisi"},...o,...s))}const vb=`${bt(de.replace("currentColor",z.krem))} center/contain no-repeat`,Ht=(a,t,e,n,r,o=0,s=null,p)=>({n:a,sisi:t,letak:e,lebar:n,keluar:r,putar:o,cadangan:s,tinggiCadangan:40,...p?{maks:p}:{}}),ui=(a,t)=>Ht(Ia.awan,a,t,150,70),vn=(a,t,e=0)=>Ht(Ia.pesawat,a,t,110,30,e,vb);ui("kiri","atas"),vn("kanan","bawah",-20),Ht(Ia.globe,"kanan","atas",76,22,0),Ht(Ia.perangko,"kiri","bawah",60,14,-8),vn("kiri","atas",-16),ui("kanan","bawah"),Ht(Ia.label,"kanan","atas",44,10,6,null,96),Ht(Ia.perangko,"kiri","bawah",58,14,10),ui("kiri","atas"),vn("kanan","bawah",-24),Ht(Ia.perangko,"kanan","atas",60,14,8),ui("kiri","bawah"),Ht(Ia.perangko,"kanan","atas",58,14,-6),Ht(Ia.label,"kiri","bawah",44,10,-4,null,96),Ht(Ia.globe,"kiri","atas",76,22,0),ui("kanan","bawah"),vn("kanan","atas",-30),ui("kiri","bawah");const So=a=>Q(a),x0=a=>`url("/Program%20Files/Git/tema/aset/berlapis-d149/${a}.webp")`,er="filter:drop-shadow(0 8px 8px rgba(0,0,0,.35))",gp=(a,t,e)=>{let n=a;const r=()=>(n=(n*9301+49297)%233280)/233280;let o="";for(let s=0;s<t;s+=1)o+=`<circle cx="${(8+r()*344).toFixed(1)}" cy="${(8+r()*704).toFixed(1)}" r="${(e*(.5+r())).toFixed(2)}"/>`;return bt(`<svg viewBox="0 0 360 720" fill="${z.krem}">${o}</svg>`)},Ab=bt(Io),xt=(a,t,e,n={})=>({isi:x0("t2-awan-lembut"),x:a,y:t,w:e,h:Math.round(e*.5),k:1,masuk:"kiri",gaya:"opacity:.92",...n}),te=(a,t,e,n,r={})=>({isi:So(Ia.pesawat),x:a,y:t,w:e,h:Math.round(e*.39),k:4,masuk:n?"kiri":"kanan",cermin:!n,gaya:er,...r}),Ki=(a,t,e,n,r={})=>({isi:So(Ia.perangko),x:a,y:t,w:e,h:Math.round(e*.86),k:3,masuk:"jatuh",r:n,gaya:er,...r}),An=(a,t,e,n={})=>({isi:So(Ia.globe),x:a,y:t,w:e,h:e,k:2,masuk:"tumbuh",gaya:er,...n}),Kr=(a,t,e,n={})=>({isi:x0("t2-label-lembut"),x:a,y:t,w:e,h:Math.round(e*2.64),k:3,masuk:"atas",hidup:"ayun",gaya:er,...n}),Hr=(a,t="atas",e=!1)=>({isi:Ab,x:0,y:a,dari:t,w:360,h:70,k:2,masuk:"diam",cermin:e,gaya:"opacity:.55"}),f0={tembus:!0,kepala:".kh-kepala",dunia:[{isi:gp(7,46,.9),x:0,y:0,w:360,h:720,jarak:-70,gaya:"opacity:.55"},{isi:gp(31,18,1.5),x:0,y:0,w:360,h:720,jarak:-220,gaya:"opacity:.7"}],bagian:{ayat:[xt(0,6,150,{kanan:10,masuk:"kanan"}),Hr(-24,"bawah"),te(40,4,84,!0,{dari:"bawah"}),An(20,10,56)],mempelai:[xt(8,2,132),Ki(0,14,50,8,{kanan:22}),Hr(-30,"bawah",!0),te(0,6,76,!1,{dari:"bawah",kanan:46})],acara:[xt(0,4,140,{kanan:6,masuk:"kanan"}),Kr(30,-54,34),te(0,12,72,!0,{dari:"bawah",kanan:70}),xt(16,0,100,{dari:"bawah",k:2})],hitungMundur:[An(0,12,60,{kanan:24}),xt(6,8,120),Ki(26,6,44,-10,{dari:"bawah"}),te(0,10,70,!1,{dari:"bawah",kanan:30})],cerita:[xt(0,0,150,{kanan:0,masuk:"kanan"}),Ki(24,18,50,-7),te(110,6,70,!0,{dari:"bawah"}),Kr(0,-50,32,{kanan:40})],galeri:[xt(10,6,128),An(0,10,54,{kanan:30}),Hr(-28,"bawah",!0),te(0,8,74,!1,{dari:"bawah",kanan:60})],rsvp:[xt(0,2,140,{kanan:8,masuk:"kanan"}),Ki(22,10,48,9),Kr(0,-56,34,{kanan:36}),te(30,10,72,!0,{dari:"bawah"})],amplop:[xt(6,6,124),An(0,14,50,{kanan:26}),xt(0,0,110,{dari:"bawah",kanan:10,k:2,masuk:"kanan"}),te(24,14,70,!0,{dari:"bawah"})],penutup:[xt(0,4,150,{kanan:6,masuk:"kanan"}),Ki(26,16,52,-8),te("tengah",16,96,!0,{dari:"bawah"}),xt(0,-10,130,{dari:"bawah",k:2})]}};function jb(a,t){return hb.includes(a)?i("div",{class:"bp-berat","aria-hidden":"true"},t.svg(Io,{class:"bp-berat-jejak"}),t.svg(de,{class:"bp-berat-pesawat"})):null}function Mb(a){return Ya(a,"bp-berat","bp-ringan","jejak")}const jn=`repeating-linear-gradient(92deg,rgba(21,33,59,.025) 0 1px,transparent 1px 5px),radial-gradient(140% 90% at 30% 20%,${z.krem},${z.krem2})`,Ir=`radial-gradient(circle at 7px 0,${z.navy} 4px,transparent 4.6px) 0 0/14px 8px repeat-x`,Sr=`radial-gradient(circle at 7px 8px,${z.navy} 4px,transparent 4.6px) 0 100%/14px 8px repeat-x`;function zb(){const a=lb,t=ub,e=db,n=`${Ir},${Sr},${jn}`,r=Ia,o=kb,s=h=>Math.round(h*100)/100,p=(h,g)=>`hv-datang ${h}s cubic-bezier(.22,.61,.36,1) ${s(g)}s backwards`,u=Ma(r.awan)?`${Q(r.awan)} center/100% 100% no-repeat`:"radial-gradient(36% 46% at 30% 60%,rgba(214,222,238,.5),transparent 70%),radial-gradient(30% 40% at 62% 50%,rgba(230,236,248,.42),transparent 72%),radial-gradient(26% 36% at 84% 64%,rgba(190,200,222,.38),transparent 70%)";return Aa(a)+Fa(a)+Qe(a)+Da(a,".bp-perangko",r.perangko)+Da(a,".bp-label-bagasi",r.label)+Da(a,".bp-h-perangko",r.perangko)+Da(a,".bp-h-label",r.label)+`
${a} .bp-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${z.tinta}}
/* LAPIS BELAKANG tiket: langit malam, bintang, awan jauh, sorot landasan, pesawat lintas (pita atas) */
${a} .bp-langit{position:absolute;inset:-20px;display:block;background:radial-gradient(90% 50% at 50% 0%,${z.navy2},${z.navy} 70%),${z.navy};transform-origin:50% 40%}
${Ma(r.langit)?`${a} .bp-langit-gbr{background:${Q(r.langit)} center/cover no-repeat,${z.navy}}`:""}
${dt(a,".bp-bintang",{jenis:"kedip",n:6,isi:["radial-gradient(circle,#FFF7E0,rgba(255,247,224,0) 70%)"],ukuran:[3,6],bentuk:"titik",tempo:[2.6,5],daerah:[1,99,0,100],benih:113,puncak:.95})}
${a} .bp-awan-jauh{left:-80px;right:-80px;top:calc(${ae} - 30px);height:150px}
${a} .bp-awan-jauh .hv-i{background:${u};opacity:.55}
${a} .bp-awan-jauh-h{--gs:40px;animation:hv-geser 40s linear infinite alternate}
${a} .bp-sorot{left:-40px;bottom:calc(${ae} - 20px);width:260px;height:420px;transform-origin:0 100%;rotate:24deg}
${a} .bp-sorot .hv-i{background:linear-gradient(0deg,rgba(255,236,190,.22),rgba(255,236,190,0) 85%)}
${a} .bp-sorot-h{--d0:.35;--d1:.9;animation:hv-denyut 5.2s ease-in-out infinite}
${a} .bp-lintas{left:-30px;top:max(4px,calc(${ae} - 4px));width:20px;height:20px;color:${z.krem}}
${a} .bp-lintas svg{display:block;width:100%;height:100%;rotate:-6deg}
@keyframes bp-lintas{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(420px,-4px,0)}}
${a} .bp-lintas-h{animation:bp-lintas 16s linear infinite}
${dt(a,".bp-jejak-lintas",{jenis:"kedip",n:6,isi:["rgba(243,238,228,.8)"],ukuran:[2,3],bentuk:"titik",tempo:[16,16],daerah:[4,96,1.6,1.8],benih:127,puncak:.85})}
${Array.from({length:6},(h,g)=>`${a} .bp-jejak-lintas>.hv-b:nth-child(${g+1}){left:${10+g*15}%;top:calc(${ae} + 12px);animation-delay:${s(-16+g*16/6)}s}`).join(`
`)}
/* badan tiket: dari atas layar sampai garis sobek; potongan: garis sobek sampai kaki */
${a} .bp-badan,${a} .bp-potong{position:absolute;left:${e.tepi}px;right:${e.tepi}px;filter:drop-shadow(0 18px 22px rgba(0,0,0,.45))}
${a} .bp-badan{top:max(54px,calc(${ae} + 16px));height:calc(${e.sobek}px - max(54px,calc(${ae} + 16px)) + 2px);background:${Ir},${jn};border-radius:4px 4px 0 0}
${a} .bp-potong{top:${e.sobek}px;bottom:max(50px,calc(${ae} + 16px));background:${Sr},${jn};border-radius:0 0 4px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px 24px 18px}
/* garis sobek: lubang setengah lingkaran di dua sisi + garis berlubang */
${a} .bp-badan::after{content:'';position:absolute;left:16px;right:16px;bottom:-3px;height:6px;background:radial-gradient(circle,${z.navy} 2.2px,transparent 2.7px) 0 50%/11px 6px repeat-x;opacity:.85}
${a} .bp-badan::before,${a} .bp-potong::before{content:'';position:absolute;left:-13px;right:-13px;height:26px;background:radial-gradient(circle at 13px 13px,${z.navy} 12px,transparent 12.6px) 0 0/100% 26px no-repeat,radial-gradient(circle at calc(100% - 13px) 13px,${z.navy} 12px,transparent 12.6px) 0 0/100% 26px no-repeat}
${a} .bp-badan::before{bottom:-13px}
${a} .bp-potong::before{top:-13px}
${a} .bp-label{position:absolute;left:0;right:0;top:20px;text-align:center;font-size:10.5px;font-weight:600;letter-spacing:.42em;text-transform:uppercase;color:${z.tinta}}
${a} .bp-garis{position:absolute;left:22px;right:22px;top:46px;border-top:1.5px dashed rgba(21,33,59,.4)}
${a} .bp-pesawat{position:absolute;left:50%;top:36px;width:22px;height:22px;margin-left:-11px;padding:0 3px;background:${z.krem};color:${z.tinta};transform:rotate(-90deg)}
${a} .bp-pesawat svg,${a} .bp-globe svg{display:block;width:100%;height:100%}
${Ma(r.globe)?`${a} .bp-globe-gbr{background:${Q(r.globe)} center/contain no-repeat}`:""}
${a} .bp-globe-kilau{border-radius:50%}
${a} .bp-globe-kilau .hv-sapu{background:linear-gradient(90deg,transparent,rgba(255,252,240,.6),transparent);animation:hv-sapu 6.3s ease-in-out 2s infinite}
${a} .bp-globe{position:absolute;left:50%;top:64px;transform-origin:50% 0;scale:max(.78,calc(1 - var(--tu-pangkas,0) / 120));width:84px;height:84px;margin-left:-42px;filter:drop-shadow(0 3px 3px rgba(21,33,59,.2))}
${a} .bp-tegak{position:absolute;left:-46px;top:150px;width:120px;transform:rotate(-90deg);font-size:10px;font-weight:600;letter-spacing:.34em;text-transform:uppercase;color:${z.tinta2};text-align:center}
${a} .bp-tegak::before{content:'\\25B8  '}
/* nama KAPITAL bertumpuk */
${a} .bp-nama{position:absolute;left:30px;right:30px;top:158px;text-align:center;transform-origin:50% 0;scale:calc(1 - var(--tu-pangkas,0) / 160)}
${a} .bp-nama .bp-panjang{font-size:34px}
${a} .bp-nama .bp-sangat{font-size:27px}
${a} .bp-nama-a,${a} .bp-nama-b{font-family:${d.cormorant};font-size:44px;font-weight:600;line-height:1;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;color:${z.tinta}}
${a} .bp-dan{position:relative;margin:2px 0 4px;font-family:${_n};font-size:28px;line-height:1;color:${z.tinta2}}
${a} .bp-dan::before,${a} .bp-dan::after{content:'';position:absolute;top:56%;width:70px;border-top:1px solid rgba(21,33,59,.35)}
${a} .bp-dan::before{left:28px}
${a} .bp-dan::after{right:28px}
/* kotak data 2x2 bergaris */
/* juri p2: kotak data dijangkarkan ke KAKI badan tiket (tidak termakan garis sobek di layar pendek) */
${a} .bp-data{position:absolute;left:18px;right:18px;bottom:22px;display:grid;grid-template-columns:1fr 1fr;border:1px solid rgba(21,33,59,.55)}
${a} .bp-kotak{padding:8px 10px 7px;min-width:0}
${a} .bp-kotak:nth-child(odd){border-right:1px solid rgba(21,33,59,.4)}
${a} .bp-kotak:nth-child(-n+2){border-bottom:1px solid rgba(21,33,59,.4)}
${a} .bp-kotak-label{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:${z.tinta2}}
${a} .bp-kotak-isi.bp-isi-panjang{font-size:12px;text-transform:uppercase}
${a} .bp-kotak-isi.bp-isi-sangat{font-size:10.5px;text-transform:uppercase}
${a} .bp-kotak-isi{margin-top:3px;font-family:${d.cormorant};font-size:14px;font-weight:700;line-height:1.15;letter-spacing:.02em;text-transform:uppercase;color:${z.tinta};overflow-wrap:anywhere}
/* cap pos bulat + gelombang */
${a} .bp-gelombang{position:absolute;right:76px;top:86px;width:56px;height:26px;transform:rotate(-12deg);color:rgba(21,33,59,.55)}
${a} .bp-cap{position:absolute;right:14px;top:62px;width:72px;height:72px;border-radius:50%;border:1.6px solid rgba(21,33,59,.75);transform:rotate(-12deg);display:flex;flex-direction:column;align-items:center;justify-content:center;color:${z.tinta}}
${a} .bp-cap::before{content:'';position:absolute;inset:5px;border-radius:50%;border:1px solid rgba(21,33,59,.5)}
${a} .bp-cap span{font-size:10px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;line-height:1.2}
${a} .bp-cap strong{font-family:${d.cormorant};font-size:20px;font-weight:700;line-height:1}
${a} .bp-cap-pesawat{width:16px;height:16px}
/* potongan: Kepada + tamu + tombol */
${a} .bp-kecil{font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:${z.tinta2}}
${a} .bp-tamu{margin-top:4px;font-family:${d.cormorant};font-size:21px;font-weight:700;line-height:1.2;color:${z.tinta};overflow-wrap:anywhere}
${a} .bp-buka{margin-top:14px;min-height:46px;padding:0 28px;border:0;border-radius:3px;background:${z.navy};color:${z.krem};font-family:${d.jost};font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap;cursor:pointer}
/* ayun kecil pesawat (transform saja) */
@keyframes bp-ayun{50%{transform:rotate(-90deg) translate3d(0,-2px,0)}}
${a} .bp-pesawat{animation:bp-ayun 4s ease-in-out infinite}
/* tiket melayang naik-turun (badan + potongan bersama, tempo beda dengan ayun pesawat) */
@keyframes bp-melayang{50%{transform:translate3d(0,-3px,0)}}
${a} .bp-badan,${a} .bp-potong{animation:bp-melayang 5.2s ease-in-out infinite}
/* juri p1: perangko di sudut kiri atas badan tiket (menimpa gerigi, jauh dari tombol), label bagasi di tepi kanan potongan */
${a} .bp-perangko{left:-14px;top:-22px;width:50px;rotate:-9deg}
${a} .bp-label-bagasi{right:-18px;top:${e.sobek-14}px;width:52px;z-index:2}
${a} .bp-label-bagasi .hv-i{transform-origin:50% 0}
${a} .bp-label-bagasi-h{--ay:4deg;animation:hv-ayun 1.7s ease-in-out infinite alternate}
/* awan dekat di kaki layar (DEPAN tiket, hanya pita bawah) + lampu landasan */
${a} .bp-awan-dekat{left:-60px;right:-60px;bottom:calc(${ae} - 70px);height:110px;z-index:3}
${a} .bp-awan-dekat .hv-i{background:${u};opacity:.9}
${a} .bp-awan-dekat-h{--gs:-30px;animation:hv-geser 22s ease-in-out infinite alternate}
${dt(a,".bp-lampu",{jenis:"kedip",n:8,isi:["radial-gradient(circle,#FFE7A8,rgba(255,200,110,0) 70%)"],ukuran:[5,5],bentuk:"titik",tempo:[2.4,2.4],daerah:[0,100,99,99],benih:131,puncak:1})}
${a} .bp-lampu{z-index:4}
${Array.from({length:8},(h,g)=>`${a} .bp-lampu>.hv-b:nth-child(${g+1}){left:${6+g*12.4}%;top:auto;bottom:calc(${ae} + 7px);animation-delay:${s(g*.3)}s}`).join(`
`)}
/* jet besar: hanya muncul saat bukaan, melintas di depan kamera */
${a} .bp-jet{position:absolute;left:150px;top:300px;width:${Ma(r.pesawat)?230:120}px;height:${Ma(r.pesawat),120}px;display:block;opacity:0;pointer-events:none;color:${z.krem};z-index:6;${Ma(r.pesawat)?`background:${Q(r.pesawat)} center/contain no-repeat`:""}}
${a} .bp-jet svg{display:block;width:100%;height:100%;rotate:-40deg}
/* ukur-bukaan CPU 4x: jet berlapis sendiri sebelum ketuk */
${a} .bp-jet{will-change:transform,opacity}
/* BUKAAN: pesawat lepas landas, cap menekan, tiket membelah (badan KIRI, potongan KANAN) */
@keyframes bp-terbang{0%{transform:rotate(-90deg)}25%{transform:translate3d(-30px,4px,0) rotate(-80deg)}100%{transform:translate3d(260px,-150px,0) rotate(-40deg) scale(1.6)}}
@keyframes bp-cap{0%{transform:rotate(-12deg)}40%{transform:translate3d(4px,-14px,0) rotate(-18deg) scale(1.16)}75%{transform:rotate(-12deg) scale(.95)}100%{transform:rotate(-12deg)}}
@keyframes bp-kiri{to{transform:translate3d(-${t.belah.jarak}px,-30px,0) rotate(-5deg)}}
@keyframes bp-kanan{to{transform:translate3d(${t.belah.jarak}px,30px,0) rotate(5deg)}}
${a}.kh-membuka .bp-pesawat{animation:bp-terbang ${t.terbang.lama}s cubic-bezier(.5,0,.7,.6) ${t.terbang.tunda}s both}
/* babak 1: label bagasi tersentak; babak 2: kamera terbang menembus awan (laju beda per lapis) + jet melintas */
${a} .bp-langit{${_a(Ce.langit)}}
${a} .bp-bintang{${_a(Ce.bintang)}}
${a} .bp-awan-jauh{${_a(Ce.awanJauh)}}
${a} .bp-awan-dekat{${_a(Ce.awanDekat,{sy:-6})}}
${a} .bp-label-bagasi{${_a(Ce.label,{sr:14})}}
${a} .bp-lintas,${a} .bp-sorot{${_a(Ce.lintas)}}
${a} .bp-lampu{${_a(Ce.lampu)}}
${a}.kh-membuka .bp-langit,${a}.kh-membuka .bp-bintang,${a}.kh-membuka .bp-awan-jauh{animation:hv-tiga 2.6s cubic-bezier(.5,0,.3,1) .1s both}
${a}.kh-membuka .bp-awan-dekat{animation:hv-tiga 2.2s cubic-bezier(.5,0,.3,1) .2s both}
${a}.kh-membuka .bp-label-bagasi{animation:hv-tiga 2.3s cubic-bezier(.5,0,.3,1) .1s both}
${a}.kh-membuka .bp-lintas,${a}.kh-membuka .bp-sorot{animation:hv-tiga 1.6s ease .1s both}
/* putaran 4 (induk): bintang + lampu landasan tidak ikut bukaan (beban komposit babak 2) */
${a}.kh-membuka .bp-bintang,${a}.kh-membuka .bp-lampu{visibility:hidden}
@keyframes bp-jet{0%{opacity:0;transform:translate3d(240px,330px,0) scale(.5)}12%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translate3d(-430px,-560px,0) scale(1.6)}}
${a}.kh-membuka .bp-jet{animation:bp-jet 1.2s cubic-bezier(.4,0,.6,1) .85s both}
${a}.kh-membuka .bp-cap{animation:bp-cap ${t.cap.lama}s cubic-bezier(.5,0,.3,1) ${t.cap.tunda}s both}
${a}.kh-membuka .bp-badan{animation:bp-kiri ${t.belah.lama}s cubic-bezier(.62,0,.3,1) ${t.belah.tunda}s both}
${a}.kh-membuka .bp-potong{animation:bp-kanan ${t.belah.lama}s cubic-bezier(.62,0,.3,1) ${t.belah.tunda+.08}s both}
${a}.kh-membuka .bp-buka{pointer-events:none}
/* HALAMAN PERTAMA: navy, foto hitam-putih bersudut bulat, jejak pesawat */
${a} .bp-hero{background:radial-gradient(110% 70% at 50% 25%,${z.navy2},${z.navy} 70%);color:${z.krem};overflow:hidden;overflow:clip}
/* bandara hitam-putih (lukisan t2) di belakang, digelapkan navy dari bawah */
${a} .bp-h-bandara{position:absolute;inset:-30px 0 0;display:block;--px:-60px}
${a} .bp-h-bandara-gbr{opacity:.6}
${Ma(r.bandara)?`${a} .bp-h-bandara-gbr{background:linear-gradient(180deg,rgba(15,28,51,0),rgba(15,28,51,0) 60%,rgba(15,28,51,.7) 80%,${z.navy} 97%),${Q(r.bandara)} center/cover no-repeat}`:""}
${a} .bp-h-awan{left:-70px;right:-70px;top:calc(var(--tu-layar,720px) * .5);height:130px;--px:-30px}
${a} .bp-h-awan .hv-i{background:${u};opacity:.45}
${a} .bp-h-awan-h{--gs:26px;animation:hv-geser 24s ease-in-out infinite alternate}
${dt(a,".bp-h-bintang",{jenis:"kedip",n:8,isi:["radial-gradient(circle,#FFF7E0,rgba(255,247,224,0) 70%)"],ukuran:[3,5],bentuk:"titik",tempo:[2.8,5.4],daerah:[2,98,0,8],benih:137})}
${a} .bp-hero-napas{position:absolute;inset:0;--np:1.04;animation:hv-napas 20s ease-in-out infinite}
${a} .bp-h-perangko{left:12px;top:calc(var(--tu-layar,720px) * .58 - 50px);width:50px;rotate:-9deg;z-index:2}
${a} .bp-h-label{right:-16px;top:calc(var(--tu-layar,720px) * .6);width:48px;z-index:2;--px:-50px}
${a} .bp-h-label .hv-i{transform-origin:50% 0}
${a} .bp-h-label-h{--ay:3.5deg;animation:hv-ayun 1.9s ease-in-out infinite alternate}
${a} .bp-hero-pesawat-h{display:block;width:100%;height:100%;--gs:6px;animation:hv-geser 2.6s ease-in-out infinite alternate}
${a} .bp-hero-pesawat-h svg{display:block;width:100%;height:100%}
${a} .bp-hero-bingkai{position:absolute;left:26px;right:26px;top:calc(var(--tu-layar,720px) * .08);height:calc(var(--tu-layar,720px) * .5);border-radius:18px;overflow:hidden;background:${z.navy2};box-shadow:0 24px 40px -20px rgba(0,0,0,.7)}
${a} .bp-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block;filter:grayscale(1) contrast(1.06)}
${a} .bp-polos{background:repeating-linear-gradient(135deg,${z.navy2} 0 8px,${z.navy} 8px 16px)}
${a} .bp-hero-jejak{position:absolute;left:0;right:0;top:calc(var(--tu-layar,720px) * .54);height:90px}
${a} .bp-hero-jejak svg{display:block;width:100%;height:100%}
${a} .bp-hero-pesawat{position:absolute;right:22px;top:calc(var(--tu-layar,720px) * .54 + 8px);width:26px;height:26px;color:${z.krem};transform:rotate(-30deg)}
${a} .bp-hero-pesawat svg{display:block;width:100%;height:100%}
${a} .bp-hero-teks{position:absolute;left:38px;right:38px;top:calc(var(--tu-layar,720px) * .64);padding:20px 14px 18px;text-align:center;background:${Ir},${Sr},${jn};border-radius:3px;transform:rotate(-2deg);box-shadow:0 20px 26px -18px rgba(0,0,0,.7)}
${a} .bp-hero-label{font-size:10px;font-weight:600;letter-spacing:.36em;text-transform:uppercase;color:#3F4A5C}
${a} .bp-hero-nama{margin-top:6px;font-family:${d.cormorant};font-size:30px;font-weight:600;line-height:1.15;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;color:${z.tinta}}
${a} .bp-hero-dan{font-family:${_n};font-size:24px;letter-spacing:0;text-transform:none;color:${z.tinta2}}
${a} .bp-hero-tgl{margin-top:6px;font-family:${d.cormorant};font-size:18px;font-weight:700;letter-spacing:.3em;color:${z.merah}}
/* babak 3: bandara masuk, foto BW turun + memantul, jejak + pesawat, potongan tiket meluncur berputar dari kanan, nama per kata */
@keyframes bp-hero-terbang{from{transform:translate3d(-300px,60px,0) rotate(-30deg)}}
@keyframes bp-hero-stub{0%{transform:translate3d(320px,60px,0) rotate(18deg)}70%{transform:translate3d(-8px,0,0) rotate(-4deg)}100%{transform:rotate(-2deg)}}
@keyframes bp-foto-turun{0%{transform:translate3d(0,-90px,0);opacity:0}30%{opacity:1}72%{transform:translate3d(0,8px,0)}100%{transform:none}}
${a}.kh-membuka .bp-h-bandara{--dx:20px;--dy:0px;animation:hv-datang 1.4s ease ${s(o-.6)}s backwards}
${a}.kh-membuka .bp-h-awan{--dy:0px;--dx:-40px;animation:hv-datang 1.4s ease ${s(o-.4)}s backwards}
${a}.kh-membuka .bp-hero-bingkai{animation:bp-foto-turun 1.2s cubic-bezier(.22,.61,.36,1) ${s(o)}s backwards}
${a}.kh-membuka .bp-hero-jejak{--dy:0px;--dx:-40px;animation:hv-datang 1s ease ${s(o+.5)}s backwards}
${a}.kh-membuka .bp-hero-pesawat{animation:bp-hero-terbang 1.3s cubic-bezier(.22,.61,.36,1) ${s(o+.55)}s backwards}
${a}.kh-membuka .bp-hero-teks{animation:bp-hero-stub 1.2s cubic-bezier(.3,.6,.35,1) ${s(o+.5)}s backwards}
${a}.kh-membuka .bp-h-perangko{--dx:-50px;--dr:-30deg;animation:${p(.9,o+.9)}}
${a}.kh-membuka .bp-h-label{--dx:60px;--dr:20deg;animation:${p(1,o+1)}}
${a}.kh-membuka .bp-hero-nama .hv-kata{animation:${p(.7,o+1.2)}}
${a}.kh-membuka .bp-hero-nama .hv-k2{animation-delay:${s(o+1.32)}s}
${a}.kh-membuka .bp-hero-nama .hv-k3{animation-delay:${s(o+1.44)}s}
${a}.kh-membuka .bp-hero-tgl{--dy:10px;animation:hv-datang .6s ease ${s(o+1.45)}s backwards}
${ji(a,".bp-hero")}
/* BADAN: navy menerus, teks LANGSUNG tampil */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:repeating-linear-gradient(45deg,rgba(255,255,255,.012) 0 2px,transparent 2px 6px),linear-gradient(180deg,${z.navy},${z.navy2} 50%,${z.navy});color:${z.krem}}
${a} .kh-sek{position:relative;padding:84px 24px 60px}
/* divisi 149: benda tepi lama (pseudo menjorok keluar layar = "ke crop", ditabur = "random") diganti PANGGUNG
   terkomposisi: rute penerbangan antar bagian di talang navy, benda utuh di dalam layar, empat kelompok laju */
${Lt(a,f0)}
${a} .kh-sek-isi{max-width:390px}
${a} .kh-kecil{color:${z.taupe};font-weight:600}
${a} .kh-judul{position:relative;font-family:${d.cormorant};font-size:32px;font-weight:600;line-height:1.15;letter-spacing:.08em;text-transform:uppercase;color:${z.krem};padding-bottom:22px}
/* garis putus di bawah judul; SATU gerak benda: pesawat kecil maju di garis itu terikat gulir */
${a} .kh-judul::before{content:'';position:absolute;left:16%;right:16%;bottom:8px;border-top:1.4px dashed rgba(166,155,141,.7)}
${a} .kh-judul::after{content:'';position:absolute;left:16%;bottom:0;width:18px;height:18px;margin-left:-9px;background:${bt(de.replace("currentColor",z.krem))} center/contain no-repeat}
@keyframes bp-maju{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(68vw - 40px),0,0)}}
@supports (animation-timeline:view()){${a} .kh-judul::after{animation:bp-maju linear both;animation-timeline:view();animation-range:entry 10% cover 45%}}
${a} .kh-ayat blockquote{margin-top:20px;font-family:${d.cormorant};font-size:20px;line-height:1.55;font-style:italic;color:${z.krem}}
${a} .kh-p{font-size:16.5px;color:${z.krem}}
/* kartu TIKET krem untuk bagian berdata (bergerigi atas-bawah) */
${a} .kh-s-mempelai>.kh-sek-isi,${a} .kh-s-acara>.kh-sek-isi,${a} .kh-s-hitungMundur>.kh-sek-isi,${a} .kh-s-rsvp>.kh-sek-isi,${a} .kh-s-amplop>.kh-sek-isi{padding:34px 20px 30px;background:${n};border-radius:4px;color:${z.tinta};box-shadow:0 22px 30px -22px rgba(0,0,0,.7)}
${a} .kh-s-mempelai .kh-judul,${a} .kh-s-acara .kh-judul,${a} .kh-s-hitungMundur .kh-judul,${a} .kh-s-rsvp .kh-judul,${a} .kh-s-amplop .kh-judul,${a} .kh-s-mempelai .kh-p,${a} .kh-s-rsvp .kh-p,${a} .kh-s-amplop .kh-p,${a} .kh-s-mempelai .kh-nama,${a} .kh-s-mempelai .kh-ortu,${a} .kh-s-mempelai .kh-ortu b{color:${z.tinta}}
${a} .kh-s-mempelai .kh-kecil,${a} .kh-s-acara .kh-kecil,${a} .kh-s-hitungMundur .kh-kecil,${a} .kh-s-rsvp .kh-kecil,${a} .kh-s-amplop .kh-kecil{color:${z.tinta2}}
${a} .kh-s-mempelai .kh-judul::before,${a} .kh-s-acara .kh-judul::before,${a} .kh-s-hitungMundur .kh-judul::before,${a} .kh-s-rsvp .kh-judul::before,${a} .kh-s-amplop .kh-judul::before{border-color:rgba(21,33,59,.45)}
${a} .kh-s-mempelai .kh-judul::after,${a} .kh-s-acara .kh-judul::after,${a} .kh-s-hitungMundur .kh-judul::after,${a} .kh-s-rsvp .kh-judul::after,${a} .kh-s-amplop .kh-judul::after{background-image:${bt(de.replace("currentColor",z.tinta))}}
/* pemisah berat: jejak pesawat melengkung selebar layar */
${a} .bp-berat{position:relative;height:84px;margin:-54px -24px 18px;pointer-events:none}
${a} .bp-berat-jejak{display:block;width:100%;height:100%}
${a} .bp-berat-pesawat{position:absolute;right:18px;top:16px;width:24px;height:24px;color:${z.krem};transform:rotate(-20deg)}
${a} .bp-ringan .bp-berat{display:none}
/* mempelai: foto hitam-putih bersudut bulat */
${a} .bp-bulat{position:relative;width:min(220px,70%);aspect-ratio:4/5;height:auto!important;margin:20px auto 0;border-radius:16px!important;overflow:hidden}
${a} .bp-bulat>.kh-foto-isi,${a} .bp-bulat>img{position:relative;width:100%;height:100%;filter:grayscale(1) contrast(1.05)}
${a} .kh-nama{font-family:${d.cormorant};font-size:25px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:${z.tinta}}
${a} .kh-nama.kh-panjang{font-size:21px}
${a} .kh-dan{font-family:${_n};font-size:34px;color:${z.merah}}
${a} .kh-ig{font-size:14px;color:${z.tinta2}}
/* acara = garis waktu bertitik (acuan ref2) */
${a} .kh-acara-kartu{position:relative;margin-top:22px;padding:4px 0 18px 30px;border:0;border-radius:0;background:transparent;text-align:left;color:${z.tinta};border-bottom:1.5px dashed rgba(21,33,59,.3)}
${a} .kh-acara-kartu:last-child{border-bottom:0}
${a} .kh-acara-kartu::before{content:'';position:absolute;left:6px;top:8px;width:10px;height:10px;border-radius:50%;border:1.5px solid ${z.tinta};background:${z.krem}}
${a} .kh-acara-kartu::after{content:'';position:absolute;left:11px;top:22px;bottom:-10px;border-left:1.5px solid rgba(21,33,59,.35)}
${a} .kh-acara-kartu:last-child::after{display:none}
${a} .kh-acara-kartu *{color:${z.tinta}}
${a} .kh-acara-nama{font-family:${d.cormorant};font-size:24px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
${a} .kh-acara-tgl{font-size:11px;color:${z.merah}!important}
${a} .kh-acara-jam{font-family:${d.cormorant};font-size:20px;font-weight:600}
${a} .kh-btn{border-radius:3px;border-color:${z.krem};color:${z.krem};font-weight:600}
${a} .kh-s-acara .kh-btn,${a} .kh-s-rsvp .kh-btn,${a} .kh-s-amplop .kh-btn,${a} .kh-s-hitungMundur .kh-btn{border-color:${z.tinta};color:${z.tinta}}
${a} .kh-btn-isi,${a} .kh-acara-kartu .kh-btn-isi,${a} .kh-s-rsvp .kh-btn-isi{background:${z.navy};border-color:${z.navy};color:${z.krem}}
${a} .kh-hitung>div{border:1px solid rgba(21,33,59,.45);padding:14px 0 12px;background:transparent;color:${z.tinta};border-radius:3px}
${a} .kh-hitung b{font-family:${d.cormorant};font-size:32px;color:${z.tinta}}
${a} .kh-hitung span{font-size:10.5px;color:${z.tinta2}}
/* kalender berhati (di kartu hitung mundur) */
${a} .bp-kal{margin-top:24px;padding-top:18px;border-top:1.5px dashed rgba(21,33,59,.3)}
${a} .bp-kal-bln{font-family:${d.cormorant};font-size:22px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${z.tinta}}
${a} .bp-kal-kisi{display:grid;grid-template-columns:repeat(${Ke.kolom},1fr);gap:4px 0;margin-top:12px}
${a} .bp-kal-hari{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:${z.tinta2}}
${a} .bp-kal-sel{position:relative;display:flex;align-items:center;justify-content:center;height:32px;font-family:${d.cormorant};font-size:17px;font-weight:600;color:${z.tinta}}
${a} .bp-kal-acara{color:${z.merah};font-weight:700;z-index:0}
${a} .bp-kal-acara::before{content:'';position:absolute;left:50%;bottom:-6px;width:12px;height:12px;margin-left:-6px;z-index:-1;background:${bt(`<svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a4.6 4.6 0 0 1 8-2.8A4.6 4.6 0 0 1 20 10c0 6-8 11-8 11z" fill="${z.merah}"/></svg>`)} center/contain no-repeat}
${a} .tu-fb.tu-fb-penyela{width:calc(100% + 48px);max-width:none;margin-left:-24px;aspect-ratio:4/3;border-radius:0;box-shadow:none;filter:grayscale(1)}
${a} .kh-galeri{gap:16px 12px;padding:10px 2px 4px}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:0!important;overflow:visible!important}
${a} .kh-galeri>.kh-bfoto>.kh-foto-isi,${a} .kh-galeri>.kh-bfoto>img{position:relative;width:100%;height:100%;overflow:hidden;filter:grayscale(1) contrast(1.05)}
${a} .kh-galeri .kh-foto-isi::after{background-position:50% 24%!important}
${a} .kh-galeri img{object-position:50% 26%}
${a} .bp-cetak{border:7px solid ${z.krem};border-bottom-width:24px;box-shadow:0 16px 22px -14px rgba(0,0,0,.7)}
${a} .tu-fb.tu-fb-penutup{width:160px;height:200px;border-radius:16px;border:0;box-shadow:0 18px 24px -16px rgba(0,0,0,.7);filter:grayscale(1)}
${a} .kh-rek{border:1px solid rgba(21,33,59,.4);border-radius:3px;background:transparent;color:${z.tinta}}
${a} .kh-rek *{color:${z.tinta}}
${a} .kh-f label,${a} .kh-f legend{color:${z.tinta2}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(21,33,59,.4);border-radius:3px;background:#FBF8F2;color:${z.tinta}}
${a} .kh-pilih label,${a} .kh-step button{border-radius:3px;border-color:rgba(21,33,59,.5);color:${z.tinta}}
${a} .kh-catat{color:${z.tinta}}
${a} .kh-uc{border-top:1px solid rgba(21,33,59,.2)}
${a} .kh-uc b{font-size:14px;color:${z.tinta}}
${a} .kh-uc span{font-size:14px;color:${z.tinta2}}
${a} .kh-uc p{color:${z.tinta}}
${a} .kh-warna svg{width:40px;height:40px}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-nama{font-family:${d.cormorant};font-size:36px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:${z.krem}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${z.taupe}}
${a} .kh-isi .tu-video-bingkai,${a} .kh-isi .tu-video-sampul,${a} .kh-isi .tu-video-putar{color:${z.tinta}}
@media (prefers-reduced-motion:reduce){${a} .bp-sampul *,${a} .bp-hero *,${a} .kh-judul::after,${a} .kh-sek::before,${a} .kh-sek::after{animation:none!important}}
`}const Fb={tema:gb,idAkar:"khasBoarding",aw:"bp",durasiBuka:3800,kamus:fa(),adegan:"studio",bingkai:fb,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:zb,sampul:xb,hero:yb,tirai:(a,t,e)=>jb(a,e),ganti:{hitungMundur:(a,t,e)=>{const n=e(),r=wb(a,t);return n&&r&&n.querySelector(":scope > .kh-sek-isi")?.append(r),n}},sesudah:(a,t)=>{Mb(a),Oe(a,t,".bp-hero"),Ao(a,t,".bp-jet"),Ot(a,f0,t)}},M={marun:"#6B1D28",marunTua:"#43101A",marunMuda:"#8E2E38",emas:"#C9A257",emasMuda:"#EBD39A",emasTua:"#8A6A2E",krem:"#F4E8CF",krem2:"#E5D2AC",lantai:"#D8C29C",tinta:"#3A1A1E"};function Pa(a,t,e){const n=s=>[0,1,2,3].map(p=>`${k(a+Math.cos(s+p*Math.PI/2)*e)} ${k(t+Math.sin(s+p*Math.PI/2)*e)}`),r=n(0),o=n(Math.PI/4);return`M${r[0]}L${r[1]}L${r[2]}L${r[3]}ZM${o[0]}L${o[1]}L${o[2]}L${o[3]}Z`}const Ft=(a,t,e,n)=>`M${k(a)} ${k(t-n)}L${k(a+e)} ${k(t)}L${k(a)} ${k(t+n)}L${k(a-e)} ${k(t)}Z`,Eb=a=>560-a,Hi=(a,t,e,n,r)=>`M${a+r} ${e}H${t-r}L${t} ${e+r}V${n-r}L${t-r} ${n}H${a+r}L${a} ${n-r}V${e+r}Z`;function Ui(a,t,e,n,r,o){let s="",p="";for(let l=0;l<=r;l+=1){const u=a+(e-a)*l/r,h=t+(n-t)*l/r;l%2===0?s+=Pa(u,h,o):p+=Ft(u,h,o*.75,o*.75)}return`<path d="${s}" fill="${M.emas}"/><path d="${p}" fill="${M.krem2}" fill-opacity=".85"/>`}const Bb=(()=>{const e=p=>p(l=>l)+p(Eb),n=e(p=>{let l="",u="",h="";for(let g=0;g<6;g+=1){const c=52+g*44;l+=Pa(c,p(66),10),h+=Pa(c,p(66),4.5),g<5&&(u+=Ft(c+22,p(66),5.5,5.5))}return`<path d="${l}" fill="${M.emas}"/><path d="${h}" fill="${M.marun}"/><path d="${u}" fill="${M.krem2}" fill-opacity=".85"/>`}),r=e(p=>{const l=Math.min(p(88),p(146)),u=[102,162,222].map(h=>`<circle cx="${h}" cy="${p(117)}" r="21" fill="${M.marunTua}" stroke="${M.emas}" stroke-width="1.4"/><path d="${Pa(h,p(117),15)}" fill="${M.emas}"/><path d="${Pa(h,p(117),8)}" fill="${M.marun}"/><circle cx="${h}" cy="${p(117)}" r="2.6" fill="${M.krem}"/>`).join("");return`<rect x="28" y="${l+3}" width="268" height="52" fill="${M.marunTua}" fill-opacity=".55"/><path d="M28 ${p(88)}H296M28 ${p(146)}H296" stroke="url(#sje)" stroke-width="2"/>${u}<path d="${Ft(132,p(117),7,7)}${Ft(192,p(117),7,7)}${Ft(48,p(117),7,7)}${Ft(276,p(117),7,7)}" fill="${M.krem2}" fill-opacity=".8"/>`}),o=e(p=>`<path d="${Ft(55,p(171),5,5)}${Ft(269,p(171),5,5)}" fill="${M.emas}"/><path d="${Ft(162,p(185),4,4)}${Ft(148,p(185),2.2,2.2)}${Ft(176,p(185),2.2,2.2)}" fill="${M.emas}"/>`),s=e(p=>`<rect x="0" y="${Math.min(p(12),p(17))}" width="324" height="5" fill="${M.emasTua}" fill-opacity=".55"/>`);return`<svg viewBox="0 0 324 560" preserveAspectRatio="none" aria-hidden="true"><defs>
<radialGradient id="sjb" cx="50%" cy="50%" r="72%"><stop offset="0" stop-color="${M.marunMuda}"/><stop offset=".55" stop-color="${M.marun}"/><stop offset="1" stop-color="#55141F"/></radialGradient>
<linearGradient id="sjt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A1722"/><stop offset="1" stop-color="#2F0A12"/></linearGradient>
<radialGradient id="sjc" cx="50%" cy="50%" r="75%"><stop offset="0" stop-color="#FBF2DC"/><stop offset=".6" stop-color="${M.krem}"/><stop offset="1" stop-color="${M.krem2}"/></radialGradient>
<linearGradient id="sje" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${M.emasTua}"/><stop offset=".45" stop-color="${M.emasMuda}"/><stop offset="1" stop-color="${M.emasTua}"/></linearGradient>
</defs>
<rect x="0" y="12" width="324" height="536" rx="3" fill="url(#sjt)"/>
${s}
${Ui(13,24,311,24,22,5.2)}${Ui(13,536,311,536,22,5.2)}${Ui(12,40,12,520,30,5.2)}${Ui(312,40,312,520,30,5.2)}
<rect x="24" y="34" width="276" height="492" fill="none" stroke="url(#sje)" stroke-width="2.4"/>
<rect x="28" y="38" width="268" height="484" fill="url(#sjb)"/>
<rect x="31" y="41" width="262" height="478" fill="none" stroke="${M.emas}" stroke-opacity=".55" stroke-width=".8"/>
${n}${r}
<path d="${Hi(44,280,160,400,40)}" fill="${M.marunTua}"/>
<path d="${Hi(44,280,160,400,40)}" fill="none" stroke="url(#sje)" stroke-width="3"/>
<path d="${Hi(54,270,170,390,36)}" fill="url(#sjc)"/>
<path d="${Hi(54,270,170,390,36)}" fill="none" stroke="${M.emas}" stroke-width="1.6"/>
<path d="${Hi(62,262,178,382,33)}" fill="none" stroke="${M.emas}" stroke-opacity=".5" stroke-width=".9" stroke-dasharray="3 3"/>
${o}
</svg>`})(),y0=(()=>{let a="";for(const[e,n]of[[17,2.2],[13,1.6],[9,1.4],[5,1.2]])a+=`<ellipse cx="0" cy="25" rx="${k(e*.42)}" ry="${e}" fill="none" stroke="${M.emas}" stroke-opacity=".7" stroke-width="${n}"/>`;const t=e=>`<g transform="translate(${e} 0)"><ellipse cx="0" cy="25" rx="9" ry="21" fill="${M.marunTua}"/>${a}</g>`;return`<svg viewBox="0 0 340 50" aria-hidden="true"><defs><linearGradient id="sjg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B0485A"/><stop offset=".3" stop-color="${M.marunMuda}"/><stop offset=".7" stop-color="${M.marun}"/><stop offset="1" stop-color="#2A070D"/></linearGradient><linearGradient id="sjg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${M.emasMuda}"/><stop offset=".5" stop-color="${M.emas}"/><stop offset="1" stop-color="${M.emasTua}"/></linearGradient></defs>
<ellipse cx="170" cy="47" rx="160" ry="4" fill="#000" fill-opacity=".25"/>
<rect x="12" y="4" width="316" height="42" rx="4" fill="url(#sjg)"/>
<rect x="12" y="4" width="22" height="42" fill="#3A0D16"/><rect x="306" y="4" width="22" height="42" fill="#3A0D16"/>
<g fill="url(#sjg2)"><rect x="34" y="4" width="3" height="42"/><rect x="303" y="4" width="3" height="42"/></g>
<path d="${Pa(23,25,5)}${Pa(317,25,5)}" fill="${M.emas}"/>
<path d="M14 9H326" stroke="#E6A0A8" stroke-opacity=".5" stroke-width="2"/>
${t(12)}${t(328)}</svg>`})(),Tb=`<svg viewBox="0 0 80 140" aria-hidden="true"><defs><radialGradient id="sjlh" r=".5"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".7"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient><linearGradient id="sjle" x1="0" x2="1"><stop offset="0" stop-color="${M.emasTua}"/><stop offset=".45" stop-color="${M.emasMuda}"/><stop offset="1" stop-color="${M.emasTua}"/></linearGradient></defs><circle cx="40" cy="92" r="40" fill="url(#sjlh)"/><path d="M40 0V56" stroke="${M.emasTua}" stroke-width="1.6"/><path d="M28 56H52L56 64H24Z" fill="url(#sjle)"/><path d="M24 64H56L50 104H30Z" fill="url(#sjle)"/><path d="${Pa(40,80,7)}" fill="#FFF3C9"/><path d="${Pa(29,76,2.5)}${Pa(51,76,2.5)}" fill="#FFF3C9" fill-opacity=".8"/><path d="M30 104H50L40 120Z" fill="${M.emasTua}"/><circle cx="40" cy="124" r="3" fill="${M.emas}"/></svg>`,Lb=(()=>{const a="M30 30H270V370H30Z";let t="",e="";for(let n=15;n<=285;n+=18)t+=Pa(n,15,5.4)+Pa(n,385,5.4),e+=Pa(n+.8,16.2,5.4)+Pa(n+.8,386.2,5.4);for(let n=33;n<=367;n+=18)t+=Pa(15,n,5.4)+Pa(285,n,5.4),e+=Pa(15.8,n+1.2,5.4)+Pa(285.8,n+1.2,5.4);return`<svg viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sjp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6EBD2"/><stop offset=".6" stop-color="${M.krem2}"/><stop offset="1" stop-color="#CDB68A"/></linearGradient><linearGradient id="sjpe" x1="0" x2="1"><stop offset="0" stop-color="${M.emasTua}"/><stop offset=".45" stop-color="${M.emasMuda}"/><stop offset="1" stop-color="${M.emasTua}"/></linearGradient></defs>
<path d="M0 0H300V400H0Z${a}" fill="url(#sjp)" fill-rule="evenodd"/>
<path d="${e}" fill="#8A6A2E" fill-opacity=".45"/><path d="${t}" fill="${M.marun}"/>
<rect x="2" y="2" width="296" height="396" fill="none" stroke="url(#sjpe)" stroke-width="4"/>
<path d="${a}" fill="none" stroke="url(#sjpe)" stroke-width="5"/>
<rect x="24" y="24" width="252" height="352" fill="none" stroke="${M.emasTua}" stroke-opacity=".6" stroke-width="1"/>
<path d="M30 30H270V40H40V370H30Z" fill="#000" fill-opacity=".18"/>
</svg>`})(),w0=`<svg viewBox="0 0 360 70" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="12" width="360" height="46" fill="${M.marunTua}"/><rect x="0" y="12" width="360" height="3" fill="${M.emasTua}"/><rect x="0" y="55" width="360" height="3" fill="${M.emasTua}"/><rect x="0" y="18" width="360" height="1.5" fill="${M.emas}"/><rect x="0" y="50.5" width="360" height="1.5" fill="${M.emas}"/>${Ui(8,35,352,35,24,6.5)}</svg>`,Rr=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="${M.marun}" stroke="${M.emas}" stroke-width="2"/><path d="${Pa(24,24,16)}" fill="${M.emas}"/><path d="${Pa(24,24,8)}" fill="${M.marun}"/><circle cx="24" cy="24" r="3" fill="${M.krem}"/></svg>`,Cb=`<svg viewBox="0 0 60 52" aria-hidden="true"><path d="${Pa(0,0,7)}${Pa(60,0,7)}${Pa(30,26,7)}${Pa(0,52,7)}${Pa(60,52,7)}" fill="none" stroke="${M.emas}" stroke-opacity=".22" stroke-width="1"/></svg>`,cp="islami-sajadah",Db="#islamiSajadah",Nn=va,gi=d.cormorant,_b="calc(1 - var(--tu-pangkas,0) / 600)",mp=`calc(${Nn} + 22px + 560px * (1 - var(--tu-pangkas,0) / 600))`,Nb={kartu:{tunda:.08,lama:1.05},muncul:{tunda:.15,lama:.3},gulung:{tunda:.45,lama:1.75,jarak:700},lantai:{tunda:.75,lama:.8}},Pb=["acara","galeri","rsvp"],Gb={id:cp,nama:"Permadani",keluarga:"islami",deskripsi:"Permadani beludru marun bermotif bintang, nama kalian di medali tengahnya. Diketuk, permadani tergulung naik perlahan.",palet:{kertas:M.krem,kertas2:M.krem2,tinta:M.tinta,aksen:M.emas,aksen2:M.marun,lain:{marun:M.marun}},font:{script:d.cormorant,serif:gi,sans:d.jost,urlStylesheet:null},pembuka:"permadani-gulung",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Permadani"),kurasi:"tayang",pratinjau:`tema/pratinjau/${cp}.jpg`};function Kb(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"sj-tamu"})??(p?i("p",{class:"sj-tamu"},p):null);return i("div",{class:"sj-sampul"},i("i",{class:"sj-lantai","aria-hidden":"true"}),i("div",{class:"sj-potong"},i("div",{class:"sj-isi"},i("div",{class:"sj-karpet"},i("i",{class:"sj-l sj-karpet-gb","aria-hidden":"true"},t.svg(Bb)),i("i",{class:"sj-bulu","aria-hidden":"true"}),i("div",{class:"sj-tengah"},i("p",{class:"sj-label"},e.judul),a.paskan(i("p",{class:"sj-nama sj-nama-a"},n),20),i("p",{class:"sj-dan"},"&"),a.paskan(i("p",{class:"sj-nama sj-nama-b"},r),20),i("p",{class:"sj-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??""))))),i("i",{class:"sj-l sj-gulung","aria-hidden":"true"},t.svg(y0)),i("div",{class:"sj-kepada"},i("p",{class:"sj-kecil"},s),l?a.paskan(l,15):null),a.tombolBuka(i("button",{type:"button",class:"sj-buka"},e.teksTombol)))}function Hb(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto sj-cetak ${e}`},a):i("div",{class:`kh-foto sj-lengkung ${e}`},a)}function Ib(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=he(a)[0],s=o?za(a,o,"sj-hero-foto",!0):null;return i("section",{class:"kh-hero sj-hero"},i("i",{class:"sj-hero-dinding","aria-hidden":"true"}),i("i",{class:"sj-l sj-hero-lampu","aria-hidden":"true"},t.svg(Tb)),i("div",{class:"sj-hero-panel"},i("div",{class:"sj-hero-lubang"},s??i("div",{class:"sj-hero-foto sj-polos"})),i("i",{class:"sj-l sj-hero-bingkai","aria-hidden":"true"},t.svg(Lb)),i("i",{class:"sj-l sj-hero-gulung","aria-hidden":"true"},t.svg(y0))),i("i",{class:"sj-l sj-hero-ujung","aria-hidden":"true"},t.svg(w0)),i("div",{class:"sj-hero-teks"},a.paskan(i("p",{class:"sj-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"sj-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??"")))}function Sb(a,t){return Pb.includes(a)?i("div",{class:"sj-berat","aria-hidden":"true"},t.svg(w0)):null}function Rb(a){return Ya(a,"sj-berat","sj-ringan","pita-permadani")}const Ub="repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px),repeating-linear-gradient(0deg,rgba(0,0,0,.05) 0 1px,transparent 1px 4px)",bp=`${At(Cb)} 0 0/60px 52px,linear-gradient(180deg,${M.krem},#EFE0C2)`,co={naik:96,medali:[80,-60],pita:22,hero:{lampu:150,panel:70,foto:-16,teks:30,ujung:-34}};function Zb(a){const t=co,e=`${a}:not(.kh-membuka)`,n="animation-timeline:view()";return`@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
@keyframes sj-g-naik{from{translate:0 ${t.naik}px;scale:.9}}
@keyframes sj-g-medali{from{translate:0 ${t.medali[0]}px;rotate:-70deg}to{translate:0 ${t.medali[1]}px;rotate:70deg}}
@keyframes sj-g-pita{from{translate:-${t.pita}px 0}to{translate:${t.pita}px 0}}
@keyframes sj-g-lampu{to{translate:0 ${t.hero.lampu}px}}
@keyframes sj-g-panel{to{translate:0 ${t.hero.panel}px}}
@keyframes sj-g-teks{to{translate:0 ${t.hero.teks}px}}
@keyframes sj-g-ujung{to{translate:0 ${t.hero.ujung}px}}
@keyframes sj-g-foto{to{translate:0 ${t.hero.foto}px}}
/* overflow hidden menjadikan bagian wadah gulir (garis-waktu view anak-anaknya jadi beku): pakai clip */
${a} .kh-sek{overflow:clip}
${a} .sj-hero{view-timeline:--sj-hero block}
${a} .sj-hero-foto{height:calc(100% + 16px)}
${e} .kh-sek::before{animation:sj-g-medali linear both;${n};animation-range:cover}
/* judul bagian TIDAK digeser sendiri (juri p2: judul yang turun 34 px menimpa baris di bawahnya yang diam) */
${e} .kh-acara-kartu,${e} .kh-sek .kh-bfoto,${e} .kh-rek,${e} .kh-hitung>div{animation:sj-g-naik linear both;${n};animation-range:entry 0% cover 42%}
${a} .kh-hitung>div:nth-child(2),${a} .kh-galeri>.kh-bfoto:nth-child(2n){animation-range:entry 0% cover 48%}
${a} .kh-hitung>div:nth-child(3){animation-range:entry 0% cover 54%}
${a} .kh-hitung>div:nth-child(4){animation-range:entry 0% cover 60%}
${e} .sj-berat svg{animation:sj-g-pita linear both;${n};animation-range:cover}
${e} .sj-hero-lampu{animation:sj-g-lampu linear both;animation-timeline:--sj-hero;animation-range:exit}
${e} .sj-hero-panel{animation:sj-g-panel linear both;animation-timeline:--sj-hero;animation-range:exit}
${e} .sj-hero-foto{animation:sj-g-foto linear both;animation-timeline:--sj-hero;animation-range:exit}
${e} .sj-hero-teks{animation:sj-g-teks linear both;animation-timeline:--sj-hero;animation-range:exit}
${e} .sj-hero-ujung{animation:sj-g-ujung linear both;animation-timeline:--sj-hero;animation-range:exit}
}}`}function Ob(){const a=Db,t=Nb,e=t.gulung.jarak,n="cubic-bezier(.5,0,.35,1)";return Aa(a)+Fa(a)+en(a,{latar:bp,teks:M.tinta,lembut:M.marun,aksen:M.marun,diAksen:M.krem,kartu:`linear-gradient(180deg,${M.marun},${M.marunTua})`,kartuTeks:M.krem,garis:M.emas,input:"#FBF4E3",display:gi,script:d.cormorant})+Up(a,"sj",Rr,44,44,90)+`
${a} .sj-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${M.lantai};font-family:${d.jost};color:${M.tinta}}
${a} .sj-lantai{position:absolute;inset:0;background:linear-gradient(118deg,rgba(255,244,214,.55) 0 18%,transparent 18% 26%,rgba(255,244,214,.4) 26% 36%,transparent 36%),repeating-linear-gradient(0deg,rgba(90,58,30,.16) 0 1.5px,transparent 1.5px 46px),repeating-linear-gradient(90deg,rgba(90,58,30,.05) 0 1px,transparent 1px 9px),linear-gradient(180deg,#E3CFA8,${M.lantai} 55%,#C5AA80)}
${a} .sj-l{position:absolute;display:block}
${a} .sj-l svg{display:block;width:100%;height:100%;overflow:visible}
/* jendela potong: tepi bawahnya = tepi bawah permadani; naik (isi turun sejauh sama) = permadani termakan gulungan */
${a} .sj-potong{position:absolute;left:0;top:0;width:360px;height:${mp};overflow:hidden}
${a} .sj-isi{position:absolute;left:0;top:0;width:360px;height:720px}
${a} .sj-karpet{position:absolute;left:18px;top:calc(${Nn} + 22px);width:324px;height:560px;transform-origin:50% 0;scale:${_b};filter:drop-shadow(0 14px 12px rgba(60,30,10,.35)) drop-shadow(0 2px 2px rgba(60,30,10,.4))}
${a} .sj-karpet-gb{inset:0}
${a} .sj-bulu{position:absolute;left:28px;top:38px;right:28px;bottom:38px;background:${Ub};pointer-events:none}
/* medali tengah: label + nama dua baris + tanggal (koordinat permadani 324x560, medali 170-390) */
${a} .sj-tengah{position:absolute;left:72px;width:180px;top:195px;height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:${M.tinta}}
${a} .sj-label{font-size:10px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:${M.marun}}
${a} .sj-nama{font-family:${gi};font-size:30px;font-weight:600;line-height:1.05;white-space:nowrap;color:${M.marunTua}}
${a} .sj-nama-a{margin-top:8px}
${a} .sj-dan{font-family:${gi};font-size:24px;font-style:italic;line-height:1;color:${M.emasTua}}
${a} .sj-tgl{margin-top:9px;padding-top:6px;border-top:1px solid ${M.emas};font-size:11px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${M.marun}}
/* gulungan: benda terpisah di tepi bawah permadani, tersembunyi sampai diketuk */
${a} .sj-gulung{left:10px;width:340px;height:50px;top:calc(${mp} - 25px);transform:scale(.6);filter:drop-shadow(0 8px 6px rgba(60,30,10,.4))}
${a} .sj-gulung svg{opacity:0}
/* kartu Kepada di tepi bawah permadani */
${a} .sj-kepada{position:absolute;left:62px;right:62px;bottom:max(96px,calc(${Nn} + 86px));padding:10px 14px 10px;border-radius:4px;background:linear-gradient(180deg,#FBF3E0,${M.krem});box-shadow:0 12px 14px -8px rgba(40,10,10,.55),inset 0 0 0 1px ${M.emas},inset 0 0 0 4px #FBF3E0,inset 0 0 0 5px rgba(201,162,87,.6);text-align:center;transform:rotate(-1deg)}
${a} .sj-kecil{font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${M.marun}}
${a} .sj-tamu{margin-top:4px;font-family:${gi};font-size:22px;font-weight:600;line-height:1.15;color:${M.tinta}}
${a} .sj-buka{position:absolute;left:50%;bottom:max(28px,calc(${Nn} + 20px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:999px;background:linear-gradient(180deg,${M.marunMuda},${M.marun});color:${M.krem};font-family:${d.jost};font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:inset 0 0 0 1.5px ${M.emas},0 10px 16px -10px rgba(40,10,10,.7)}
/* BUKAAN */
${a}.kh-membuka .sj-sampul{background:transparent}
@keyframes sj-kartu-turun{to{transform:translate3d(0,320px,0) rotate(6deg)}}
${a}.kh-membuka .sj-kepada{animation:sj-kartu-turun ${t.kartu.lama}s cubic-bezier(.55,0,.75,.4) ${t.kartu.tunda}s both}
@keyframes sj-tombol-turun{to{transform:translate3d(-50%,220px,0)}}
${a}.kh-membuka .sj-buka{pointer-events:none;animation:sj-tombol-turun .7s cubic-bezier(.55,0,.75,.4) .05s both}
@keyframes sj-muncul{to{opacity:1}}
${a}.kh-membuka .sj-gulung svg{animation:sj-muncul ${t.muncul.lama}s ease-out ${t.muncul.tunda}s both}
@keyframes sj-jendela-naik{to{transform:translate3d(0,-${e}px,0)}}
@keyframes sj-isi-turun{to{transform:translate3d(0,${e}px,0)}}
@keyframes sj-gulung-naik{0%{transform:scale(.6)}12%{transform:translate3d(0,0,0) scale(.75)}100%{transform:translate3d(0,-${e}px,0) scale(1.2)}}
${a}.kh-membuka .sj-potong{animation:sj-jendela-naik ${t.gulung.lama}s ${n} ${t.gulung.tunda}s both}
${a}.kh-membuka .sj-isi{animation:sj-isi-turun ${t.gulung.lama}s ${n} ${t.gulung.tunda}s both}
${a}.kh-membuka .sj-gulung{animation:sj-gulung-naik ${t.gulung.lama+.25}s ${n} ${t.gulung.tunda-.25}s both}
@keyframes sj-pudar{to{opacity:0}}
${a}.kh-membuka .sj-lantai{animation:sj-pudar ${t.lantai.lama}s ease-in ${t.lantai.tunda}s both}
/* HALAMAN PERTAMA: dinding krem, lampu gantung dinding, jendela kisi berlubang, foto di lapis bawah */
${a} .sj-hero{background:${M.krem};color:${M.tinta};overflow:hidden}
${a} .sj-hero-dinding{position:absolute;inset:0;background:linear-gradient(118deg,rgba(255,250,236,.7) 0 16%,transparent 16% 24%,rgba(255,250,236,.45) 24% 32%,transparent 32%),${bp}}
${a} .sj-hero-lampu{right:-4px;top:-8px;width:44px;height:78px;z-index:3;transform-origin:50% 0}
@keyframes sj-ayun{50%{transform:rotate(2.5deg)}}
${a} .sj-hero-lampu svg{animation:sj-ayun 6s ease-in-out infinite;transform-origin:50% 0}
${a} .sj-hero-panel{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .1);width:min(270px,calc(var(--tu-layar,720px) * .38));aspect-ratio:300/400;transform:translateX(-50%);filter:drop-shadow(0 18px 16px rgba(60,20,10,.35))}
${a} .sj-hero-lubang{position:absolute;left:10%;right:10%;top:7.5%;bottom:7.5%;z-index:1;overflow:hidden;background:${M.krem2}}
${a} .sj-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%;display:block}
${a} .sj-polos{background:linear-gradient(180deg,#F6E7C4,${M.emas})}
${a} .sj-hero-bingkai{inset:0;z-index:2}
/* gulungan permadani (hasil bukaan) terbaring di atas jendela kisi; tepi permadani di kaki layar */
${a} .sj-hero-gulung{left:-3%;right:-3%;top:-6%;height:13%;z-index:3;filter:drop-shadow(0 8px 6px rgba(60,30,10,.35))}
${a} .sj-hero-ujung{left:-10px;right:-10px;bottom:-12px;height:calc(var(--tu-layar,720px) * .13);transform:rotate(180deg);filter:drop-shadow(0 -6px 6px rgba(60,30,10,.25))}
${a} .sj-hero-teks{position:absolute;left:24px;right:24px;top:calc(var(--tu-layar,720px) * .1 + min(270px,calc(var(--tu-layar,720px) * .38)) * 1.333 + 22px);text-align:center}
${a} .sj-hero-nama{font-family:${gi};font-size:34px;font-weight:600;line-height:1.1;white-space:nowrap;color:${M.marunTua}}
${a} .sj-hero-tgl{margin-top:8px;font-size:15px;font-weight:600;letter-spacing:.04em;color:${M.marun}}
/* BADAN: pemisah berat = pita tepi permadani (tepi rata) */
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:16px;height:16px;margin:0 auto 14px;background:${At(Rr)} center/contain no-repeat}
${a} .sj-berat{position:relative;height:70px;margin:-56px -28px 30px;pointer-events:none;overflow:hidden}
${a} .sj-berat svg{display:block;width:calc(100% + ${co.pita*2}px);margin-left:-${co.pita}px;height:100%}
/* medali kecil kedua di tepi seberang (lapis depan, laju beda dari medali ::after) */
${a} .kh-sek::before{content:'';position:absolute;z-index:0;pointer-events:none;top:46%;left:3px;width:22px;height:22px;background:${At(Rr)} center/contain no-repeat}
${a} .kh-sek:nth-of-type(2n)::before{left:auto;right:3px}
${a} .sj-ringan .sj-berat{display:none}
${a} .sj-lengkung{position:relative;width:min(210px,64%);aspect-ratio:3/4;height:auto!important;margin-top:22px;padding:6px;border-radius:999px 999px 10px 10px!important;background:linear-gradient(145deg,${M.emasMuda},${M.emas} 45%,${M.emasTua});box-shadow:0 14px 20px -12px rgba(60,20,10,.6);overflow:visible!important}
${a} .sj-lengkung>.kh-foto-isi,${a} .sj-lengkung>img{position:relative;width:100%;height:100%;border-radius:999px 999px 6px 6px;overflow:hidden}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:6px!important;border:5px solid #FBF4E3;box-shadow:0 0 0 1px ${M.emas},0 12px 16px -12px rgba(60,20,10,.6);overflow:hidden!important}
${a} .kh-acara-kartu{border-radius:120px 120px 14px 14px;padding-top:44px;box-shadow:inset 0 0 0 4px ${M.marunTua},inset 0 0 0 5px rgba(201,162,87,.6),0 16px 22px -16px rgba(40,10,10,.6)}
${a} .kh-acara-tgl{font-size:11px;color:${M.emasMuda}!important}
@media (prefers-reduced-motion:reduce){${a} .sj-sampul *,${a} .sj-hero *,${a} .kh-sek::after{animation:none!important}}
${Zb(a)}
`}const Vb={tema:Gb,idAkar:"islamiSajadah",aw:"sj",durasiBuka:2700,kamus:fa(),adegan:"senja",bingkai:Hb,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Ob,sampul:Kb,hero:Ib,tirai:(a,t,e)=>Sb(a,e),sesudah:a=>{Rb(a)}},mo={"p164-pasangan":[520,1030],"p164-masjid":[600,569],"p164-gerbang":[640,1038],"p164-pagar":[900,327],"p164-pohon-bulat":[520,691],"p164-pohon-pinang":[420,836],"p164-lampu-taman":[220,1755],"p164-payung":[480,437],"p164-genangan":[600,194],"p164-daun-kabur":[460,470],"p164-langit":[640,1147],"p164-ubin":[256,256]},ca={hujan:"#5D7890",krem:"#F2E8D5",krem2:"#E3D5BA",kremTua:"#C9B794",daun:"#6F8F4E",daunTua:"#46603A",daunMuda:"#9DB46E",kubah:"#5B8770",tinta:"#2A3340"},Qb=`<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M6 38C6 18 18 6 40 4C40 26 28 38 6 38Z" fill="${ca.daun}"/><path d="M6 38C16 28 26 18 38 6" stroke="${ca.daunTua}" stroke-width="2" fill="none"/><path d="M10 34C10 20 20 10 34 7" stroke="${ca.daunMuda}" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,bo={"p206-kelapa":[260,385],"p206-palem":[260,291],"p206-pohon":[300,301],"p206-pelepah":[240,261],"p206-pisang-biru":[220,237],"p206-ranting":[240,195],"p206-pisang":[220,294],"p206-daun-coklat":[60,59],"p206-semak":[220,173],"p206-daun-sage":[60,64],"p206-daun-jari":[60,53],"p206-daun-hijau":[60,54],"p206-daun-tua":[60,47],"p206-pipit-terbang":[120,74],"p206-pipit-dahan":[130,134],"p206-pipit-dua":[130,68],"p206-kucing-duduk":[110,174],"p206-kucing-tidur":[140,88],"p206-katak":[110,71],"p206-siput":[100,54],"p206-genangan":[360,152],"p206-genangan-daun":[300,121],"p206-cipratan":[120,73],"p206-awan-kecil":[220,127],"p206-awan-panjang":[300,102],"p206-monstera":[240,237],"p206-ranting-tetes":[240,217],"p206-payung-buka":[220,195],"p206-payung-kuncup":[180,216],"p206-payung-miring":[220,201],"p206-payung-tegak":[80,379],"p206-payung-atas":[200,195],"p206-payung-biru":[220,211],"p206-payung-dua":[240,187],"p206-payung-rebah":[200,102],"p206-payung-balik":[200,111],"p206-lampu":[90,372],"p206-lampu-dua":[130,198],"p206-lampu-pendek":[80,215],"p206-bangku-miring":[220,165],"p206-bangku":[220,111],"p206-pagar-besi":[260,171],"p206-bak-batu":[180,121],"p206-pot-1":[130,222],"p206-pot-bunga":[150,200],"p206-pot-pakis":[150,151],"p206-pot-lidah":[130,191],"p206-pot-bulat":[150,243],"p206-pot-gantung":[150,144],"p206-pot-hortensia":[170,146],"p206-pot-sukulen":[130,110],"p206-pita-awan":[900,297],"p206-pita-pohon":[900,270],"p206-pita-pot":[900,306],"p206-gerbang":[560,825],"p206-latar":[720,1439],"p206-langit":[720,964],"p206-ubin":[720,719],"p206-bayang-pohon":[480,200],"p206-bayang-daun":[480,653],"p206-bayang-awan":[480,173]},Yb={kiri:.2559,atas:.2846,kanan:.7433,bawah:.9013},Ua=`
`,yt=a=>Math.round(a*100)/100,$o=d.cormorant,ha={krem:"#E8E2D0",kremMuda:"#F4EFE3",nila:"#1E2C48",batu:"#5E7690",sage:"#8FA68A",hijau:"#2F5A3E",bata:"#A9573C"},Xb=a=>Object.prototype.hasOwnProperty.call(bo,`p206-${a}`),Re=a=>Q(`p206-${a}`),Ro=(a,t)=>Xb(a)?yt(t*bo[`p206-${a}`][1]/bo[`p206-${a}`][0]):t,v0=a=>({w:a.w,h:yt((a.h??Ro(a.n,a.w))+(a.tali??0))}),Wb=a=>`url("data:image/svg+xml,${encodeURIComponent(a)}")`;function $p(a,t,e){let n=e;const r=()=>(n=(n*9301+49297)%233280,n/233280);let o="";for(let s=0;s<9;s+=1){const p=r()*130-5,l=r()*120,u=9+r()*9;o+=`M${p.toFixed(1)} ${l.toFixed(1)}l${(-u*.2).toFixed(1)} ${u.toFixed(1)}`}return Wb(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><path d="${o}" stroke="${a}" stroke-opacity="${t}" stroke-width="1" stroke-linecap="round" fill="none"/></svg>`)}const Jb={hujan:`${$p("#4E6884",.55,7)} 0 0/120px 120px repeat`,"hujan-t":`${$p("#F1EEE4",.7,13)} 0 0/120px 120px repeat`,riak:"radial-gradient(closest-side,rgba(238,243,247,0) 62%,rgba(238,243,247,.95) 72%,rgba(238,243,247,0) 84%)",pendar:"radial-gradient(closest-side,rgba(255,240,200,.75),rgba(255,236,190,.28) 55%,rgba(255,236,190,0))"},bi={ayun:[4.8,"50% 0","ease-in-out",!0],goyang:[5.6,"50% 100%","ease-in-out",!0],apung:[4.6,"50% 50%","ease-in-out",!0],kepak:[1.8,"50% 70%","ease-in-out",!0],angguk:[6.8,"50% 100%","ease-in-out",!1],layang:[7,"50% 50%","ease-in-out",!1],jatuh:[11,"50% 20%","linear",!1],riak:[2.6,"50% 50%","cubic-bezier(.2,.6,.4,1)",!1],hujan:[.9,"50% 50%","linear",!1],arak:[16,"50% 50%","ease-in-out",!0],kelip:[3.4,"50% 50%","ease-in-out",!0]};function qb(a,t,e,n="b"){const r=v0(t),o=t.n==="hujan"||t.n==="hujan-t",s=`${t.kanan!==void 0?`right:${t.kanan}px`:`left:${t.x??0}px`};${t.bawah!==void 0?`bottom:${t.bawah}px`:`top:${t.y??0}px`};width:${r.w}px;height:${r.h}px${t.z!==void 0?`;z-index:${t.z}`:""}${t.m?`;--m:${t.m}px`:""}${o?";overflow:hidden":""}${t.r?`;rotate:${t.r}deg`:""}`,p=Jb[t.n]??`${t.tali?`linear-gradient(${ha.nila},${ha.nila}) 50% 0/1.2px ${t.tali+3}px no-repeat,`:""}${Re(t.n)} 50% 100%/100% auto no-repeat`,l=t.hd?bi[t.hd]:null,u=t.hd==="ayun"?yt(1.6+e*53%19/10):t.hd==="goyang"?yt(.9+e*17%9/10):0,h=yt(t.l??l?.[0]??1)*(t.l?1:.82+e*37%41/100),g=l?`;transform-origin:${l[1]};animation-duration:${yt(h)}s;animation-delay:${yt(t.d??-((e*2.3+t.w*.37)%(t.hd==="jatuh"?11:7)))}s${u?`;--ay:${u}deg`:""}`:"",c=o?";position:relative;top:-120px;height:calc(100% + 120px)":"";return`${a}{${s}}${Ua}${a}>${n}{background:${p}${t.cermin?";scale:-1 1":""}${g}${c}}`}function ze(a,t,e,n={},r=!0,o="b"){return i("div",{class:a,"aria-hidden":"true",...n},...e.map((s,p)=>i("i",{class:`p6 ${t}-${p}${s.masuk?` p6m-${s.masuk}`:""}${s.m?` p6px${s.bawah!==void 0?" p6pxa":""}`:""}`,...r?{"data-benda":`${t}-${p}`}:{}},i(o,s.hd?{class:`p6h-${s.hd}`}:{}))))}const Fe=(a,t,e,n="b")=>e.map((r,o)=>qb(`${a} .${t}-${o}`,r,o,n)).join(Ua);function a$(a){return`${a} .p6{position:absolute;display:block;pointer-events:none}
${a} .p6>b,${a} .p6>u{display:block;width:100%;height:100%;text-decoration:none}
@keyframes p6-ayun{from{transform:rotate(calc(var(--ay,2deg) * -1))}to{transform:rotate(var(--ay,2deg))}}
@keyframes p6-goyang{from{transform:rotate(calc(var(--ay,1.2deg) * -1)) skewX(-1deg)}to{transform:rotate(var(--ay,1.2deg)) skewX(1deg)}}
@keyframes p6-apung{from{transform:translate3d(0,2px,0) rotate(-.8deg)}to{transform:translate3d(0,-3px,0) rotate(.8deg)}}
@keyframes p6-kepak{from{transform:translate3d(-6px,4px,0) rotate(2deg) scaleY(1)}to{transform:translate3d(7px,-5px,0) rotate(-3deg) scaleY(.86)}}
@keyframes p6-angguk{0%,58%{transform:none}64%{transform:translate3d(0,-5px,0)}70%{transform:none}78%{transform:rotate(5deg)}86%,100%{transform:none}}
@keyframes p6-layang{0%{transform:translate3d(0,0,0)}14%{transform:translate3d(16px,-7px,0) rotate(5deg)}30%{transform:translate3d(30px,-14px,0)}46%{transform:translate3d(20px,-22px,0) rotate(-5deg)}62%{transform:translate3d(-6px,-14px,0)}80%{transform:translate3d(-14px,-4px,0) rotate(4deg)}100%{transform:translate3d(0,0,0)}}
@keyframes p6-jatuh{0%{opacity:0;transform:translate3d(0,-20px,0) rotate(-18deg)}8%{opacity:1}30%{transform:translate3d(22px,70px,0) rotate(24deg)}55%{transform:translate3d(-8px,140px,0) rotate(-14deg)}80%{opacity:1;transform:translate3d(16px,210px,0) rotate(20deg)}100%{opacity:0;transform:translate3d(4px,260px,0) rotate(-6deg)}}
@keyframes p6-riak{from{opacity:1;transform:scale(.22)}70%{opacity:.7}to{opacity:0;transform:scale(1)}}
@keyframes p6-hujan{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,120px,0)}}
@keyframes p6-arak{from{transform:translate3d(-9px,0,0)}to{transform:translate3d(9px,0,0)}}
@keyframes p6-kelip{from{opacity:1;transform:scale(1)}to{opacity:.45;transform:scale(.86)}}
${Object.keys(bi).map(t=>`${a} .p6h-${t}{animation:p6-${t} ${bi[t][0]}s ${bi[t][2]} infinite${bi[t][3]?" alternate":""}}`).join(Ua)}
${a} .hv-luar .p6>b,${a}.hv-jeda .p6>b{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){${a} .p6>b,${a} .p6>u{animation:none!important}}`}function t$(a){const t=["@keyframes p6-m-turun{from{opacity:0;transform:translate3d(0,-44px,0)}40%{opacity:1}to{opacity:1;transform:none}}","@keyframes p6-m-tumbuh{from{transform:translate3d(0,46px,0)}to{transform:none}}","@keyframes p6-m-naik{from{opacity:0;transform:translate3d(0,60px,0)}30%{opacity:1}to{opacity:1;transform:none}}","@keyframes p6-m-kiri{from{opacity:0;transform:translate3d(-190px,36px,0) rotate(-8deg)}14%{opacity:1}to{opacity:1;transform:none}}","@keyframes p6-m-kanan{from{opacity:0;transform:translate3d(190px,36px,0) rotate(8deg)}14%{opacity:1}to{opacity:1;transform:none}}","@keyframes p6-px{from{translate:0 var(--m,0px)}to{translate:0 calc(var(--m,0px) * -1)}}",...["turun","tumbuh","naik","kiri","kanan"].map(e=>{const n=e==="kiri"||e==="kanan"?"cover 4% cover 62%":e==="turun"?"entry 0% cover 38%":"entry 0% cover 30%";return`${a} .p6m-${e}{animation:p6-m-${e} cubic-bezier(.3,.6,.4,1) both;animation-timeline:view();animation-range:${n}}${Ua}${a} .p6m-${e}.p6px{animation:p6-m-${e} cubic-bezier(.3,.6,.4,1) both,p6-px linear both;animation-timeline:view(),view();animation-range:${n},cover 0% cover 100%}`}),`${a} .p6px:not([class*=p6m-]){animation:p6-px linear both;animation-timeline:view();animation-range:cover 0% cover 100%}`,"@keyframes p6-pxa{from{translate:0 0}to{translate:0 calc(var(--m,0px) * -2)}}","@keyframes p6-pxz{from{translate:0 calc(var(--m,0px) * 2)}to{translate:0 0}}",...["turun","tumbuh","naik","kiri","kanan"].flatMap(e=>["pxa","pxz"].map(n=>`${a} .p6m-${e}.p6px.p6${n}{animation-name:p6-m-${e},p6-${n}}`)),...["pxa","pxz"].map(e=>`${a} .p6px.p6${e}:not([class*=p6m-]){animation-name:p6-${e}}`)];return`${a} .tu-isi>.kh-sek>.p6-gr{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:clip;contain:layout paint style}
${a} .p6-gr .p6>u{animation-name:none}
${Object.keys(bi).map(e=>`${a} .p6-gr .p6-tampak .p6h-${e},${a} .p6-gr>.p6.p6-tampak>.p6h-${e}{animation-name:p6-${e}}`).join(Ua)}
${a} .p6-gr .p6-jeda .p6>u,${a} .p6-gr>.p6.p6-jeda>u{animation-play-state:paused}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${Ua}${t.join(Ua)}${Ua}}}`}const da={jauh:-30,hujan:-6,gantung:-12,tanah:12,langit:26,depan:32},e$=a=>a==="a"?"p6pxa":"p6pxz",xp={atas:30,bawah:26,lebih:140},i$=a=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 120" preserveAspectRatio="none"><path d="M-10 ${a.y0}Q180 ${a.y0+2*a.sag} 370 ${a.y0}" fill="none" stroke="${ha.nila}" stroke-width="1.3"/></svg>`)}") 0 0/100% 120px no-repeat`,Uo=(a,t,e=!1)=>({n:e?"hujan-t":"hujan",x:0,y:a,w:360,h:t,hd:"hujan"});function Ur(a,t){const e=[-90,-150,-60,-120][a%4];return{h:t,lapis:[{els:[Uo(120,t-120)],m:da.hujan},{els:[{n:"pita-awan",x:e,y:8+a%3*6,w:560,hd:"arak",l:15+a%3*2.5}],m:da.langit,masuk:"turun"},{els:[{n:a%2?"awan-kecil":"awan-panjang",x:a%2?18:196,y:136+a%2*8,w:a%2?84:132,hd:"arak",l:11+a}],m:da.tanah,masuk:"turun"},{els:[{n:"ranting-tetes",x:0,y:0,w:84+a%3*8,hd:"ayun",cermin:!0}],m:da.depan,masuk:"turun"}]}}function n$(a,t){return{h:t,lapis:[{els:[Uo(40,t-40)],m:da.hujan},{els:[{n:"awan-panjang",x:14+a%3*10,y:34,w:150,hd:"arak",l:13},{n:"awan-kecil",kanan:18,y:72,w:92,hd:"arak",l:10.4}],m:da.langit,masuk:"turun"},{els:[{n:"pipit-dahan",x:0,y:0,w:64,hd:"angguk",l:7.2}],m:da.depan,masuk:"turun"}]}}const r$=(a,t)=>{const e=(a+10)/380;return Math.round(t.y0+t.sag*4*e*(1-e))};function Mn(a,t){const e={y0:8+a%3*5,sag:20+a*7%4*6},n=(o,s,p)=>({n:"pot-gantung",x:o,y:r$(o+s/2,e),w:s,tali:p,hd:"ayun"}),r=a%3*14;return{h:t,lapis:[{els:[Uo(0,t)],m:da.hujan},{els:[n(30+r,44,22+a%2*14),n(150-r,56,40-a%2*12),n(262-r,42,18+a%3*8)],m:da.gantung,masuk:"turun",tali:e},{els:[{n:"pelepah",x:4,y:4,w:70+a%3*8,hd:"ayun",r:-4}],m:da.depan,masuk:"turun"},{els:[St(["daun-coklat","daun-hijau","daun-jari","daun-sage"][a%4],96+r,30,18),St(["daun-tua","daun-sage","daun-coklat","daun-hijau"][a%4],226-r,60,16,{d:-5.5})]}]}}const ve=(a,t,e,n={})=>({n:"riak",x:a,bawah:t,w:e,h:Math.round(e*.32),hd:"riak",...n});function Zr(a,t){return{h:t,lapis:[{els:[{n:"genangan",x:96+a%3*20,bawah:26,w:150},ve(140+a%3*20,40,60),ve(176+a%3*20,34,44,{d:-1.3})],m:da.tanah},{els:[{n:"pita-pot",x:[-110,-40,-150,-70][a%4],bawah:0,w:520,hd:"goyang",l:9}],m:da.tanah+8,masuk:"tumbuh"},{els:[{n:"monstera",x:0,bawah:0,w:66+a%3*6,hd:"goyang",l:6.6}],m:da.depan,masuk:"tumbuh"}]}}function zn(a,t){const e=["pot-pakis","pot-1","pot-lidah","pot-bunga","pot-bulat","pot-hortensia"],n=r=>e[(a*2+r)%e.length];return{h:t,lapis:[{els:[{n:"pita-pohon",x:[-120,-60,-170][a%3],bawah:10,w:600}],m:da.tanah-4,masuk:"tumbuh"},{els:[{n:n(0),x:0,bawah:0,w:60,hd:"goyang"},{n:n(1),x:52,bawah:0,w:44,hd:"goyang"},{n:n(2),kanan:0,bawah:0,w:58,cermin:!0,hd:"goyang"},{n:n(3),kanan:54,bawah:0,w:42,hd:"goyang"}],m:da.depan-8,masuk:"tumbuh"}]}}const St=(a,t,e,n,r={})=>({n:a,x:t,y:e,w:n,hd:"jatuh",...r}),xo={ayat:{atas:Ur(0,190),bawah:Zr(0,150),lepas:[{n:"kucing-tidur",x:22,bawah:64,w:66,hd:"angguk",l:9,masuk:"naik",m:da.tanah},{n:"pipit-terbang",x:150,bawah:168,w:42,hd:"layang",masuk:"kiri",m:da.jauh}]},mempelai:{atas:Mn(1,170),bawah:zn(1,150),lepas:[{n:"payung-buka",x:6,bawah:30,w:98,hd:"goyang",r:-6,masuk:"naik",m:da.tanah+6},{n:"bangku",x:112,bawah:22,w:118,masuk:"naik",m:da.tanah},{n:"pipit-dua",x:150,bawah:70,w:46,hd:"angguk"},St("daun-coklat",236,150,20),St("daun-hijau",40,220,18,{d:-5})]},acara:{atas:Ur(2,150),bawah:zn(2,130),lepas:[{n:"pagar-besi",x:70,bawah:40,w:148,masuk:"naik",m:da.tanah},{n:"lampu",x:22,bawah:30,w:30,masuk:"naik",m:da.tanah},{n:"pendar",x:13,bawah:132,w:48,h:48,hd:"kelip",m:da.tanah},{n:"lampu",x:236,bawah:30,w:30,cermin:!0,masuk:"naik",m:da.tanah},{n:"pendar",x:227,bawah:132,w:48,h:48,hd:"kelip",d:-1.7,m:da.tanah},{n:"kucing-duduk",x:182,bawah:34,w:34,hd:"angguk",l:8}]},hitungMundur:{atas:Mn(3,150),lepas:[{n:"genangan-daun",x:14,bawah:26,w:260,masuk:"naik",m:da.tanah},ve(70,58,70),ve(150,44,90,{d:-.9}),ve(200,70,54,{d:-1.8}),{n:"katak",x:26,bawah:92,w:48,hd:"angguk",l:6.2,masuk:"naik"},{n:"siput",x:222,bawah:112,w:40,hd:"apung",l:7},St("daun-sage",120,40,18)]},cerita:{atas:Ur(4,160),lepas:[{n:"palem",x:0,bawah:0,w:108,hd:"goyang",l:7.6,masuk:"naik",m:da.tanah},{n:"kelapa",x:196,bawah:0,w:84,hd:"goyang",l:8.4,masuk:"naik",m:da.tanah+6},{n:"bangku-miring",x:96,bawah:6,w:104,masuk:"naik",m:da.tanah-4},{n:"pipit-dua",x:120,bawah:64,w:42,hd:"angguk",l:7.4}]},galeri:{atas:Mn(5,170),bawah:Zr(5,140),lepas:[{n:"payung-kuncup",x:24,bawah:54,w:54,hd:"goyang",r:-10,masuk:"naik",m:da.tanah},{n:"pipit-terbang",x:130,bawah:190,w:38,hd:"kepak",masuk:"kiri",m:da.jauh},St("daun-jari",220,120,20,{d:-3})]},rsvp:{atas:n$(6,140),bawah:zn(6,140),lepas:[{n:"bak-batu",x:26,bawah:18,w:104,masuk:"naik",m:da.tanah},ve(52,66,50),{n:"pot-sukulen",x:138,bawah:16,w:54,hd:"goyang"},{n:"kucing-duduk",x:206,bawah:22,w:40,hd:"angguk",l:7.8,cermin:!0}]},amplop:{atas:Mn(7,170),bawah:Zr(7,150),lepas:[{n:"payung-dua",x:40,bawah:64,w:150,hd:"goyang",l:8.6,masuk:"naik",m:da.tanah},St("daun-tua",210,140,20),St("daun-coklat",60,60,18,{d:-6})]},penutup:{bawah:zn(8,330),lepas:[{n:"gerbang",x:82,bawah:134,w:184,masuk:"naik",m:da.tanah-4},{n:"lampu",x:34,bawah:110,w:32,masuk:"naik",m:da.tanah},{n:"pendar",x:26,bawah:220,w:48,h:48,hd:"kelip",m:da.tanah},{n:"kucing-tidur",x:152,bawah:132,w:50,hd:"angguk",l:9.4},{n:"payung-biru",x:6,bawah:62,w:96,hd:"goyang",r:-4,masuk:"naik",m:da.tanah+6},{n:"genangan",x:82,bawah:30,w:190,masuk:"naik",m:da.tanah-6},ve(130,58,70),ve(190,48,50,{d:-1.2}),{n:"pipit-terbang",x:190,bawah:470,w:42,hd:"layang"}]}},Xn="232,226,208",o$=a=>Ro(a,360),A0=(a,t)=>`linear-gradient(rgba(${Xn},0),${ha.krem}) 0 ${typeof a=="number"?`${a}px`:a}/100% ${t}px no-repeat`,Zo=(a,t)=>`linear-gradient(${ha.krem},rgba(${Xn},0)) 0 ${typeof a=="number"?`${a}px`:a}/100% ${t}px no-repeat`,fp=a=>`${Zo(0,90)},${A0(o$("langit")-a-120,122)},${Re("langit")} 50% -${a}px/100% auto no-repeat`,Or=a=>`linear-gradient(${ha.krem},${ha.krem}) 0 0/100% calc(100% - ${a}px) no-repeat,${Zo(`calc(100% - ${a}px)`,110)},${A0("100%",64)},${Re("ubin")} 50% 100%/100% auto repeat-y`,Ii=(a,t)=>`${Re(a)} 50% ${t}/100% auto no-repeat`,yp={ayat:fp(140),mempelai:`${Ii("bayang-daun","120px")}`,acara:`${Or(170)},${Ii("bayang-awan","20px")}`,hitungMundur:Or(330),cerita:`${Ii("bayang-pohon","calc(100% - 8px)")},${Ii("bayang-awan","10px")}`,galeri:fp(120),rsvp:`${Ii("bayang-daun","60px")}`,amplop:Or(150),penutup:`linear-gradient(${ha.krem},${ha.krem}) 0 0/100% calc(100% - 600px) no-repeat,${Zo("calc(100% - 600px)",170)},${Re("latar")} 50% 100%/100% auto no-repeat`},Vr={ayat:[206,190],mempelai:[180,200],acara:[166,230],hitungMundur:[166,230],cerita:[176,240],galeri:[182,200],rsvp:[156,190],amplop:[182,230],penutup:[90,580]};function s$(a){const t=xp,e=[`${a} .p6-pita{position:absolute;left:0;right:0;display:block}`,`${a} .p6l{position:absolute;inset:0;display:block}`,`${a} .p6-pa::after,${a} .p6-pb::after{content:'';position:absolute;left:0;right:0;z-index:2;pointer-events:none}`,`${a} .p6-pa::after{top:0;height:${t.atas}px;background:linear-gradient(${ha.krem},rgba(${Xn},0))}`,`${a} .p6-pb::after{bottom:0;height:${t.bawah}px;background:linear-gradient(rgba(${Xn},0),${ha.krem})}`];return Object.keys(xo).forEach((n,r)=>{const o=`${a} .tu-isi>.kh-s-${n}>.p6-gr`,s=xo[n];for(const[p,l]of[["a",s.atas],["b",s.bawah]])l&&(e.push(`${o}>.p6-p${p}{${p==="a"?"top":"bottom"}:0;height:${l.h+xp.lebih}px}`),l.lapis.forEach((u,h)=>{(u.m||u.tali)&&e.push(`${a} .c${r}${p}${h}{${u.m?`--m:${u.m}px;`:""}${u.tali?`background:${i$(u.tali)}`:""}}`),e.push(Fe(a,`c${r}${p}${h}`,u.els,"u"))}));s.lepas&&e.push(Fe(a,`c${r}l`,s.lepas,"u"))}),e.push(...Object.keys(yp).map(n=>`${a} .tu-isi>.kh-s-${n}{background:${yp[n]},${ha.krem}}`)),e.push(...Object.keys(Vr).map(n=>`${a} .tu-isi>.kh-s-${n}{padding-top:${Vr[n][0]}px;padding-bottom:${Vr[n][1]}px}`)),e.join(Ua)}function p$(a,t,e){const n=[];return Object.keys(t).forEach((r,o)=>{const s=a.querySelector(`.tu-isi>[data-bagian="${r}"]`);if(!s||s.querySelector(":scope>.p6-gr"))return;const p=[];n.push({s,tugas:p});const l=t[r],u=i("div",{class:"p6-gr gu-lewati","aria-hidden":"true"}),h=c=>{u.append(c),e?e(c):c.classList.add("p6-tampak")},g=(c,y)=>{const T=i("div",{class:`p6-pita p6-p${c}`,"data-benda":`pita-${r}-${c}`});p.push(()=>h(T)),y.lapis.forEach((H,V)=>p.push(()=>T.append(ze(`p6l c${o}${c}${V}${H.masuk?` p6m-${H.masuk}`:""}${H.m?` p6px ${e$(c)}`:""}`,`c${o}${c}${V}`,H.els,{},!1,"u"))))};if(p.push(()=>s.prepend(u)),l.atas&&g("a",l.atas),l.bawah&&g("b",l.bawah),l.lepas){const c=l.lepas;p.push(()=>{for(const y of[...ze("",`c${o}l`,c,{},!0,"u").children])h(y)})}}),n.sort((r,o)=>r.s.compareDocumentPosition(o.s)&4?-1:1)}const Xi={x:52,y:128,w:256},j0=Ro("gerbang",Xi.w),Ai={x:Xi.x+Xi.w/2,y:Math.round(Xi.y+j0)},wp=.72,Oo={tunda:.3,lama:2.3,lengkung:"cubic-bezier(.45,.05,.55,.95)"},Fn="cubic-bezier(.3,.2,.25,1)",$i=16,l$={layang:32,kepak:8,apung:4},M0={tulisan:{tunda:.03,lama:1.7},datang:{tunda:1,lama:2},foto:{tunda:1.35,lama:1.9},papan:{tunda:2,lama:1.7},kata:{tunda:2.75,selang:.13,lama:.8},tgl:{tunda:3.15,lama:.7}};function d$(a){const t=v0(a),e=a.kanan!==void 0?360-a.kanan-t.w:a.x??0,n=a.y??720-(a.bawah??0)-t.h,r=a.hd?l$[a.hd]??0:0;return{x0:e-r-(a.hd==="jatuh"?22:0),x1:e+t.w+r+(a.hd==="jatuh"?22:0),y0:n-r,y1:n+t.h+r+(a.hd==="jatuh"?260:0)}}function u$(a,t,e=1,n=[180,360]){const r=Math.hypot(t[0],t[1])||1,[o,s]=[t[0]/r,t[1]/r],[p,l]=n;let u=0;for(const h of a){const g=d$(h),c=p+(g.x0-p)*e,y=p+(g.x1-p)*e,T=l+(g.y0-l)*e,H=l+(g.y1-l)*e,V=[];o<-1e-6&&V.push((y+$i)/-o),o>1e-6&&V.push((360+$i-c)/o),s<-1e-6&&V.push((H+$i)/-s),s>1e-6&&V.push((720+$i-T)/s),u=Math.max(u,Math.min(...V))}return Math.ceil(u)}function Vo(a,t,e=1,n=[180,360]){const r=Math.hypot(t[0],t[1])||1,o=u$(a,t,e,n);return[Math.round(t[0]/r*o),Math.round(t[1]/r*o)]}const k$=[["p6s-awan",[{n:"pita-awan",x:-100,y:0,w:560,hd:"arak",l:17},{n:"awan-panjang",x:196,y:108,w:120,hd:"arak",l:12}],[0,-1],1.1],["p6s-kiri",[{n:"lampu",x:18,y:372,w:40},{n:"pendar",x:6,y:368,w:64,h:64,hd:"kelip"},{n:"kucing-tidur",x:58,y:532,w:58,hd:"angguk",l:9},{n:"monstera",x:0,y:556,w:104,hd:"goyang",l:6.4}],[-1,.32],1.35],["p6s-kanan",[{n:"ranting-tetes",kanan:0,y:186,w:104,hd:"ayun"},{n:"lampu",kanan:18,y:372,w:40,cermin:!0},{n:"pendar",kanan:6,y:368,w:64,h:64,hd:"kelip",d:-1.6},{n:"payung-biru",x:236,y:452,w:96,hd:"goyang",r:6,l:6}],[1,.32],1.35],["p6s-air",[{n:"genangan",x:92,y:506,w:176},{n:"riak",x:132,y:528,w:64,h:20,hd:"riak"},{n:"riak",x:186,y:538,w:46,h:15,hd:"riak",d:-1.4}],[0,1],1.35],["p6s-pot",[{n:"pita-pot",x:-80,y:549,w:500,hd:"goyang",l:9}],[0,1],1.5]],z0=k$.map(([a,t,e,n])=>{const[r,o]=Vo(t,e,n,[Ai.x,Ai.y]);return[a,t,r,o,n,Oo.lama]}),F0={n:"hujan",x:0,y:0,w:360,h:720,hd:"hujan",l:.8},Qo=[{n:"pipit-terbang",x:40,y:250,w:40,hd:"layang"},{n:"daun-coklat",x:290,y:236,w:20,hd:"jatuh",l:10}],Qr={hujan:[0,720+$i],layang:Vo(Qo,[-1,-.45])},Yr={nama:-300,kepada:200,tombol:120},E0={n:"pita-pohon",x:-90,y:330,w:540},h$=[["p6h-kiri",[{n:"lampu",x:8,y:352,w:38},{n:"pendar",x:-5,y:348,w:64,h:64,hd:"kelip"},{n:"pot-pakis",x:22,y:470,w:60,hd:"goyang"},{n:"payung-buka",x:6,y:540,w:80,hd:"goyang",r:-8}],[-1,0]],["p6h-kanan",[{n:"lampu",kanan:8,y:352,w:38,cermin:!0},{n:"pendar",kanan:-5,y:348,w:64,h:64,hd:"kelip",d:-1.4},{n:"pot-lidah",kanan:30,y:452,w:44,hd:"goyang"},{n:"pot-hortensia",kanan:2,y:546,w:66,hd:"goyang"}],[1,0]],["p6h-gerbang",[{n:"kucing-tidur",x:204,y:478,w:46,hd:"angguk",l:9},{n:"pipit-dua",x:72,y:186,w:40,hd:"angguk",l:7.4}],[0,0]],["p6h-air",[{n:"genangan-daun",x:24,y:632,w:214},{n:"riak",x:70,y:664,w:62,h:20,hd:"riak"},{n:"riak",x:150,y:676,w:48,h:15,hd:"riak",d:-1.3}],[0,1]],["p6h-langit",[{n:"pipit-terbang",x:230,y:64,w:38,hd:"layang"},St("daun-hijau",60,70,18),St("daun-coklat",300,160,18,{d:-5})],[0,-1]]],Wn=h$.map(([a,t,e])=>{const[n,r]=e[0]||e[1]?Vo(t,e):[0,0];return[a,t,n,r]}),g$={"p6h-langit":[.9,2],"p6h-kiri":[1.05,1.95],"p6h-kanan":[1.15,1.9],"p6h-air":[1.25,1.8]},c$=130,vp=60,Ap="#C9D3DA",Si={y:548,kiri:54,turun:172+$i};function m$(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"py-tamu"})??(p?i("p",{class:"py-tamu"},p):null);return i("div",{class:"py-sampul"},ze("p6s-hujan","p6sh",[F0]),ze("p6s-layang","p6sl",Qo),...z0.map(([u,h])=>ze(u,u,h)),i("div",{class:"py-nama"},i("p",{class:"py-label"},e.judul),a.paskan(i("p",{class:"py-nama-isi"},`${n} & ${r}`),22),i("p",{class:"py-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??"")),i("div",{class:"py-kepada"},i("p",{class:"py-kecil"},s),l?a.paskan(l,15):null),a.tombolBuka(i("button",{type:"button",class:"py-buka"},e.teksTombol)))}function b$(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=he(a)[0],s=o?za(a,o,"py-hero-foto",!0):null;return i("section",{class:"kh-hero py-hero"},i("div",{class:"py-pg gu-lewati"},i("i",{class:"p6-h-pelat","aria-hidden":"true"}),i("i",{class:"p6-h-larut","aria-hidden":"true"}),i("div",{class:"p6-h-dunia"},ze("p6-h-pohon","p6hp",[E0]),i("div",{class:"py-h-gerbang"},i("div",{class:"py-h-lubang"},i("div",{class:"py-h-foto-w"},s??i("div",{class:"py-hero-foto py-polos"}))),i("i",{class:"py-h-gerbang-gb","aria-hidden":"true"})),...Wn.filter(([p])=>p==="p6h-gerbang").map(([p,l])=>ze(p,p,l))),...Wn.filter(([p])=>p!=="p6h-gerbang").map(([p,l])=>ze(p,p,l)),i("div",{class:"py-h-papan"},i("div",{class:"py-tirai"},a.paskan(i("p",{class:"py-hero-nama",...a.ketuk("nama")},...Ve(e,i("span",{class:"py-dan"}," & "),n)),20)),i("div",{class:"py-tirai"},i("p",{class:"py-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??"")))))}const fo=`background:${ha.kremMuda};box-shadow:0 0 0 1.5px ${ha.nila},0 0 0 5px ${ha.kremMuda},0 0 0 6.5px rgba(30,44,72,.55),0 14px 16px -12px rgba(30,44,72,.5)`;function $$(a,t){const e=Oo,n=M0.tulisan,r=`${e.lama}s ${e.lengkung} ${e.tunda}s both`,o=z0.map(([p,l,u,h,g])=>`${a} .${p}{position:absolute;inset:0;pointer-events:none;transform-origin:${Ai.x}px ${Ai.y}px}${Ua}${Fe(a,p,l)}${Ua}@keyframes ${p}-k{to{transform:translate3d(${u}px,${h}px,0) scale(${g})}}${Ua}${a}.kh-membuka .${p}{animation:${p}-k ${r}}`).join(Ua),s=(p,l)=>`${l}s ${e.lengkung} ${p}s both`;return`
${a} .py-sampul{position:relative;width:360px;height:720px;overflow:hidden;overflow:clip;background:transparent;font-family:${d.jost};color:${ha.nila}}
${a} .p6s-hujan,${a} .p6s-layang{position:absolute;inset:0;pointer-events:none}
${Fe(a,"p6sh",[F0])}
${Fe(a,"p6sl",Qo)}
${o}
/* papan nama di langit (antara awan dan kubah gerbang yang masih jauh) */
${a} .py-nama{position:absolute;left:40px;right:40px;top:max(112px,calc(${t} + 104px));z-index:9;padding:14px 12px 13px;border-radius:4px;${fo};text-align:center}
${a} .py-label{font-size:10px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:${ha.batu}}
${a} .py-nama-isi{margin-top:6px;font-family:${$o};font-size:31px;font-weight:600;line-height:1.08;white-space:nowrap;color:${ha.nila}}
${a} .py-tgl{margin-top:6px;font-size:11px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${ha.hijau}}
${a} .py-kepada{position:absolute;left:80px;right:80px;bottom:max(92px,calc(${t} + 84px));z-index:9;padding:9px 14px;border-radius:4px;${fo};text-align:center}
${a} .py-kecil{font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${ha.batu}}
${a} .py-tamu{margin-top:3px;font-family:${$o};font-size:21px;font-weight:600;line-height:1.15;color:${ha.nila}}
${a} .py-buka{position:absolute;left:50%;bottom:max(28px,calc(${t} + 20px));z-index:9;transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:3px;background:${ha.nila};color:${ha.kremMuda};font-family:${d.jost};font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 0 0 3px ${ha.kremMuda},0 0 0 4.5px ${ha.nila},0 10px 16px -10px rgba(20,30,40,.7)}
/* BUKAAN babak 1 (d208): tulisan pergi dengan LENGKUNG KAMERA (dulu ease-in .85 dtk = melesat di ujung) */
@keyframes py-kartu-turun{to{transform:translate3d(0,${Yr.kepada}px,0)}}
${a}.kh-membuka .py-kepada{animation:py-kartu-turun ${s(n.tunda,n.lama-.1)}}
@keyframes py-tombol-turun{to{transform:translate3d(-50%,${Yr.tombol}px,0)}}
${a}.kh-membuka .py-buka{pointer-events:none;animation:py-tombol-turun ${s(.01,n.lama-.4)}}
@keyframes py-nama-naik{to{transform:translate3d(0,${Yr.nama}px,0)}}
${a}.kh-membuka .py-nama{animation:py-nama-naik ${s(n.tunda+.04,n.lama)}}
/* hujan reda: tirai hujan turun keluar layar, pipit + daun pergi kiri-atas, semuanya bersama kamera (tanpa pudar) */
@keyframes p6-reda{to{transform:translate3d(0,${Qr.hujan[1]}px,0)}}
${a}.kh-membuka .p6s-hujan{animation:p6-reda ${r}}
@keyframes p6-layang-pergi{to{transform:translate3d(${Qr.layang[0]}px,${Qr.layang[1]}px,0)}}
${a}.kh-membuka .p6s-layang{animation:p6-layang-pergi ${r}}
/* gerak hidup sampul dijeda selama bukaan (B9) */
${a}.kh-membuka .py-sampul .p6>b{animation-play-state:paused}`}function x$(a,t){const e=M0,n=Xi,r=Yb,o=[0,1,2].map(l=>`${a}.kh-membuka .py-hero-nama .hv-k${l+1}{animation:py-kata-naik ${e.kata.lama}s cubic-bezier(.22,.61,.36,1) ${yt(e.kata.tunda+l*e.kata.selang)}s backwards}`).join(Ua),s=Wn.filter(([l])=>l!=="p6h-gerbang").map(([l,u,h,g])=>{const[c,y]=g$[l]??[e.datang.tunda,e.datang.lama];return`${a} .${l}{position:absolute;inset:0;pointer-events:none}${Ua}${Fe(a,l,u)}${Ua}@keyframes ${l}-d{from{transform:translate3d(${h}px,${g}px,0)}}${Ua}${a}:not(.kh-membuka):not(.kh-terbuka) .${l}{transform:translate3d(${h}px,${g}px,0)}${Ua}${a}.kh-membuka .${l}{animation:${l}-d ${y}s ${Fn} ${c}s backwards}`}).join(Ua),p=Oo;return`
/* HALAMAN PERTAMA: kanvas 360x720 berskala + berpusat sama dengan sampul; dunia gerbang terlihat lewat sampul tembus */
${a} .py-hero{background:${ha.krem};color:${ha.nila};overflow:clip;isolation:isolate}
${a} .py-pg{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));z-index:1}
/* pelat langit mendung + halaman batu basah (cakrawala 67%) selebar kanvas */
${a} .p6-h-pelat{position:absolute;left:-40px;right:-40px;top:-120px;bottom:${t};display:block;background:${Re("latar")} 50% 100%/100% auto no-repeat,#8DA0B1}
${a} .p6-h-dunia{position:absolute;inset:0;transform-origin:${Ai.x}px ${Ai.y}px}
${a} .p6-h-pohon{position:absolute;inset:0}
${Fe(a,"p6hp",[E0])}
${a} .py-h-gerbang{position:absolute;left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${j0}px}
/* foto = lapis BAWAH: kotak lubang, tubuh gerbang menutup sisanya (lubang berkas sudah tembus) */
${a} .py-h-lubang{position:absolute;left:${yt(r.kiri*100-.6)}%;top:${yt(r.atas*100-.4)}%;right:${yt((1-r.kanan)*100-.6)}%;bottom:${yt((1-r.bawah)*100-.4)}%;overflow:hidden;z-index:0;background:${Ap}}
/* d208: foto lebih tinggi dari lubang sebanyak FOTO_LARUT6 di ATAS, tepi atasnya dilarutkan: saat naik, tepi foto tidak
   pernah jadi garis keras yang menyapu lubang (tirai warna DALAM6 = warna isi lubang) (cari_pop: kuat 83-127 di 1,9-2,1 dtk); di posisi akhir pita larut itu
   di luar lubang (terpotong overflow lubang). */
${a} .py-h-foto-w{position:absolute;left:0;right:0;bottom:0;top:-${vp}px}
${a} .py-h-foto-w::after{content:'';position:absolute;left:0;right:0;top:0;height:${vp}px;z-index:1;background:linear-gradient(${Ap},rgba(201,211,218,0))}
${a} .py-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;display:block}
${a} .py-polos{background:linear-gradient(180deg,#C9D3DA,${ha.sage})}
${a} .py-h-gerbang-gb{position:absolute;inset:0;z-index:1;display:block;background:${Re("gerbang")} 0 0/100% 100% no-repeat}
${Wn.filter(([l])=>l==="p6h-gerbang").map(([l,u])=>`${a} .${l}{position:absolute;inset:0;pointer-events:none}${Ua}${Fe(a,l,u)}`).join(Ua)}
${a} .py-h-papan{position:absolute;left:${Si.kiri}px;right:${Si.kiri}px;top:${Si.y}px;z-index:5;padding:12px 12px 13px;border-radius:4px;${fo};text-align:center}
${a} .py-hero-nama{font-family:${$o};font-size:30px;font-weight:600;line-height:1.12;white-space:nowrap;color:${ha.nila}}
${a} .py-dan{margin:0 .22em;color:${ha.bata}}
${a} .py-hero-tgl{margin-top:3px;font-size:15px;font-weight:600;color:${ha.hijau}}
${a} .py-tirai{overflow:clip;overflow-clip-margin:12px}
${s}
/* SEBELUM diketuk: dunia gerbang JAUH (mengecil di kakinya), foto belum naik, papan menunggu di bawah */
${a}:not(.kh-membuka):not(.kh-terbuka) .p6-h-dunia{transform:scale(${wp})}
@keyframes p6-maju{from{transform:scale(${wp})}to{transform:none}}
${a}.kh-membuka .p6-h-dunia{animation:p6-maju ${p.lama}s ${p.lengkung} ${p.tunda}s both}
/* d208: foto menunggu DI BAWAH lubang (bukan visibility: gambar sudah didekode, tidak nongol), naik panjang bersama kamera */
@keyframes py-foto-naik{from{transform:translate3d(0,104%,0)}}
${a}:not(.kh-membuka):not(.kh-terbuka) .py-h-foto-w{transform:translate3d(0,104%,0)}
${a}.kh-membuka .py-h-foto-w{animation:py-foto-naik ${e.foto.lama}s ${Fn} ${e.foto.tunda}s backwards}
@keyframes py-papan-naik{from{transform:translate3d(0,${Si.turun}px,0)}}
${a}:not(.kh-membuka):not(.kh-terbuka) .py-h-papan{visibility:hidden;transform:translate3d(0,${Si.turun}px,0)}
${a}.kh-membuka .py-h-papan{animation:py-papan-naik ${e.papan.lama}s ${Fn} ${e.papan.tunda}s backwards}
/* d208: kucing + pipit di gerbang = bagian dunia gerbang yang terlihat lewat sampul sejak awal (dulu visibility = nongol) */
@keyframes py-kata-naik{from{transform:translate3d(0,56px,0)}}
${o}
@keyframes py-tgl-naik{from{transform:translate3d(0,40px,0)}}
${a}.kh-membuka .py-hero-tgl{animation:py-tgl-naik ${e.tgl.lama}s cubic-bezier(.22,.61,.36,1) ${e.tgl.tunda}s backwards}
/* d208 kaki halaman 1 LARUT ke krem badan (Bolo: lantai batu berhenti garis lurus lalu awan Pembuka mulai mendadak) */
${a} .p6-h-larut{position:absolute;left:-40px;right:-40px;bottom:${t};height:${c$}px;display:block;background:linear-gradient(rgba(232,226,208,0),${ha.krem} 88%)}
/* d208 tombol musik naik dari bawah layar saat ritual selesai (dulu nongol: pop terakhir cari_pop 4501 md) */
@keyframes p6-musik{from{transform:translate3d(0,90px,0)}}
${a}.tu-buka .tu-musik{animation:p6-musik .9s ${Fn} both}
/* gerak hidup halaman 1 hanya sesudah ritual (B9) */
${a}:not(.kh-terbuka) .py-hero .p6>b{animation-play-state:paused}
/* paralaks gulir halaman 1: langit + pohon tertinggal, benda depan mendahului */
${a} .py-hero{view-timeline-name:--py-hero}
@keyframes p6-hx{to{translate:0 var(--hx,0px)}}
@supports (animation-timeline:view()){${a}.kh-terbuka :is(.p6-h-pelat,.p6-h-pohon,.p6h-kiri,.p6h-kanan,.p6h-langit){animation:p6-hx linear both;animation-timeline:--py-hero;animation-range:exit 0% exit 100%}}
${a} .p6-h-pelat{--hx:150px}
${a} .p6-h-pohon{--hx:70px}
${a} :is(.p6h-kiri,.p6h-kanan){--hx:-90px}
${a} .p6h-langit{--hx:110px}
@media (prefers-reduced-motion:reduce){${a} .py-sampul *,${a} .py-hero *{animation:none!important}}`}function f$(a,t){return[a$(a),$$(a,t),x$(a,t),t$(a),s$(a),`${a} .kh-isi{background:${ha.krem}}`,`${a}{--pg-kertas:${ha.krem}}`].join(Ua)}function y$(a,t,e){const n=a.closest(e)??a;let r=n.classList.contains("kh-terbuka"),o=0;const s=new Set,p=R0(t.opsi).akarPengamat,l=typeof IntersectionObserver=="function"?new IntersectionObserver(ea=>{for(const ma of ea){const Ga=ma.target;Ga.classList.toggle("p6-tampak",ma.isIntersecting),Ga.classList.toggle("p6-jeda",ma.isIntersecting&&o!==0),ma.isIntersecting?s.add(Ga):s.delete(Ga)}},{root:p,rootMargin:"60px 0px 60px 0px"}):null,u=[],h=ea=>{l?r?l.observe(ea):u.push(ea):ea.classList.add("p6-tampak")},g=()=>{if(!o)for(const ea of s)ea.classList.add("p6-jeda");clearTimeout(o),o=window.setTimeout(()=>{o=0;for(const ea of s)ea.classList.remove("p6-jeda")},160)};document.addEventListener("scroll",g,{capture:!0,passive:!0});const c=p$(a,xo,h),y=new Set,T=typeof IntersectionObserver=="function"?new IntersectionObserver(ea=>{for(const ma of ea)ma.isIntersecting?y.add(ma.target):y.delete(ma.target);r&&P()},{root:p,rootMargin:"150% 0px 150% 0px"}):null;if(T)for(const ea of c)T.observe(ea.s);const H=window;let V=0,X=0,na=0;const W=ea=>{const ma=c.find(Na=>Na.tugas.length>0&&y.has(Na.s))??(ea?void 0:c.find(Na=>Na.tugas.length>0)),Ga=ma?.tugas.shift();return Ga?(Ga(),ma&&ma.tugas.length===0&&T?.unobserve(ma.s),!0):!1},la=()=>c.some(ea=>ea.tugas.length>0&&y.has(ea.s)),ia=()=>c.some(ea=>ea.tugas.length>0),P=()=>{if(ia()){if(la()){V||(V=requestAnimationFrame(()=>{V=0,W(!0),P()}));return}X||na||(typeof H.requestIdleCallback=="function"?X=H.requestIdleCallback(ea=>{X=0;do W(!1);while(ea.timeRemaining()>6&&ia()&&!la());P()},{timeout:400}):na=window.setTimeout(()=>{na=0,W(!1),P()},34))}},Y=()=>{if(!(r||!n.classList.contains("kh-terbuka"))){if(r=!0,l)for(const ea of u.splice(0))l.observe(ea);V=requestAnimationFrame(()=>{V=requestAnimationFrame(()=>{V=0,P()})})}},Ca=typeof MutationObserver=="function"?new MutationObserver(Y):null;if(Ca?.observe(n,{attributes:!0,attributeFilter:["class"]}),r)P();else if(!Ca){r=!0;for(const ea of c)for(const ma of ea.tugas.splice(0))ma()}t.padaBersih(()=>{document.removeEventListener("scroll",g,{capture:!0}),clearTimeout(o),clearTimeout(na),cancelAnimationFrame(V),X&&H.cancelIdleCallback?.(X),l?.disconnect(),T?.disconnect(),Ca?.disconnect()})}const jp="islami-payung",De="#islamiPayung",w$=va,B0=d.cormorant,v$=a=>Object.prototype.hasOwnProperty.call(mo,a),Yo=(a,t)=>v$(a)?Math.round(t*mo[a][1]/mo[a][0]):t,A$={id:jp,nama:"Payung Berdua",keluarga:"islami",deskripsi:"Berdua di bawah satu payung, di halaman masjid saat gerimis. Diketuk, hujan reda, kalian berjalan masuk gerbang, dan foto kalian muncul di lengkungnya.",palet:{kertas:ca.krem,kertas2:ca.krem2,tinta:ca.tinta,aksen:ca.daun,aksen2:ca.hujan,lain:{kubah:ca.kubah}},font:{script:d.cormorant,serif:B0,sans:d.jost,urlStylesheet:null},pembuka:"payung-reda",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Payung berdua"),kurasi:"tayang",pratinjau:`tema/pratinjau/${jp}.jpg`},j$={pagar:{y:116,w:640}},Mp=j$;Mp.pagar.y+Yo("p164-pagar",Mp.pagar.w)-40;function M$(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto py-cetak ${e}`},a):i("div",{class:`kh-foto py-lengkung ${e}`},a)}Yo("p164-pagar",520);const zp={ayat:"K",mempelai:"L",acara:"B",hitungMundur:"O",cerita:"Z1",galeri:"S",rsvp:"P",amplop:"K",penutup:"A"},ye=32,xa=(a,t,e)=>({isi:Q(`p164-${a}`),w:t,h:Yo(`p164-${a}`,t),x:0,...e}),z$={ayat:[xa("pohon-bulat",110,{k:2,x:-22,y:112,masuk:"kiri"}),xa("pohon-pinang",76,{k:2,x:204,y:105,masuk:"tumbuh",tunda:6}),xa("daun-kabur",90,{k:3,x:-30,y:-34,dari:"bawah",r:10,masuk:"kiri"})],mempelai:[xa("pohon-pinang",70,{k:2,x:4,y:30,masuk:"kiri"}),xa("lampu-taman",20,{k:2,x:238,y:10,masuk:"bawah",tunda:8}),xa("pohon-bulat",96,{k:2,x:-20,y:34,dari:"bawah",masuk:"kiri"}),xa("lampu-taman",20,{k:2,x:226,y:30,dari:"bawah",masuk:"bawah",tunda:8})],acara:[xa("pagar",200,{k:2,x:"tengah",y:87,masuk:"bawah"}),xa("lampu-taman",22,{k:2,x:12,y:34,dari:"bawah",masuk:"bawah"}),xa("payung",110,{k:2,x:48,y:74,dari:"bawah",r:-8,masuk:"tumbuh"}),xa("pohon-pinang",70,{k:2,x:206,y:40,dari:"bawah",masuk:"bawah"})],hitungMundur:[xa("lampu-taman",24,{k:2,x:14,y:40,dari:"bawah",masuk:"bawah"}),xa("payung",150,{k:2,x:"tengah",y:84,dari:"bawah",r:10,masuk:"tumbuh"}),xa("pohon-bulat",90,{k:2,x:190,y:44,dari:"bawah",masuk:"tumbuh"})],cerita:[xa("pohon-bulat",104,{k:2,x:-18,y:50,masuk:"kiri"}),xa("lampu-taman",26,{k:2,x:232,y:-24,masuk:"bawah",tunda:6})],galeri:[xa("lampu-taman",22,{k:2,x:22,y:18,masuk:"bawah"}),xa("pohon-pinang",72,{k:2,x:58,y:50,masuk:"tumbuh"})],rsvp:[xa("pohon-pinang",70,{k:2,x:-6,y:22,masuk:"kiri"}),xa("payung",104,{k:2,x:160,y:66,r:14,masuk:"jatuh",tunda:8})],amplop:[xa("gerbang",142,{k:2,x:"tengah",y:84,masuk:"tumbuh"}),xa("pohon-pinang",70,{k:2,x:0,y:175,masuk:"kiri"}),xa("lampu-taman",26,{k:2,x:236,y:110,masuk:"bawah"})],penutup:[xa("pohon-bulat",150,{k:1,x:-50,y:126,dari:"bawah",masuk:"kiri"}),xa("pohon-pinang",86,{k:1,x:52,y:120,dari:"bawah",masuk:"kiri"}),xa("genangan",210,{k:2,x:60,y:30,dari:"bawah",masuk:"bawah"}),xa("lampu-taman",30,{k:2,x:244,y:96,dari:"bawah",masuk:"bawah"}),xa("pasangan",96,{k:2,x:136,y:46,dari:"bawah",masuk:"tumbuh",tunda:12}),xa("daun-kabur",120,{k:4,x:-46,y:-40,dari:"bawah",r:10,masuk:"kiri"})]},F$="#F3EEE2",Pn=a=>`linear-gradient(${F$} 0,rgba(243,238,226,0) ${a})`,Gn=(a,t=0)=>`${Q("p164-pagar")} 0 calc(100% - ${t}px)/auto ${a}px repeat-x`,E$=a=>`linear-gradient(rgba(47,69,88,0),rgba(47,69,88,.13) ${a}px)`,Kn=a=>`${Q("p164-langit")} 50% 0/100% calc(100% - ${a}px) no-repeat`,Fp=(a,t,e)=>`${Q("p164-genangan")} ${a} calc(100% - ${t}px)/${e}px auto no-repeat`,_e=(a,t,e,n="",r="")=>`${n?`${n},`:""}${Gn(a,t)},${r?`${r},`:""}${Pn(e)},${Kn(t+8)},linear-gradient(rgba(47,69,88,.17),rgba(47,69,88,0)) 0 100%/100% ${t}px no-repeat`,B$={ayat:{atas:{h:230,isi:`${Gn(64)},${Q("p164-masjid")} 50% calc(100% - 34px)/168px auto no-repeat,${Pn("42%")},${Kn(20)}`}},mempelai:{atas:{h:190,garis:150,isi:_e(58,40,"50%")},bawah:{h:200,isi:_e(56,84,"36%")}},acara:{bawah:{h:210,isi:_e(56,90,"36%",Fp("80%",46,120))}},hitungMundur:{bawah:{h:240,isi:_e(60,100,"32%",Fp("24%",54,150))}},cerita:{atas:{h:190,garis:150,isi:_e(60,40,"55%")}},galeri:{atas:{h:220,garis:176,isi:_e(62,44,"45%","",`${Q("p164-masjid")} 74% calc(100% - 76px)/132px auto no-repeat`)}},rsvp:{atas:{h:186,garis:142,isi:_e(60,44,"50%")}},amplop:{atas:{h:300,isi:`${Gn(66)},${Pn("48%")},${Kn(22)}`}},penutup:{bawah:{h:400,isi:`${Gn(70,140)},${Q("p164-masjid")} 62% calc(100% - 176px)/150px auto no-repeat,${Pn("28%")},${Kn(150)},${E$(140)}`}}},T$={tembus:!0,laju:[-20,-9,30,66],bagian:z$},L$={kisi:168};function C$(a){const t=a?.querySelector(":scope>.kh-sek-isi"),e=t?.querySelector(":scope>.kh-kepala");if(!a||!t||!e)return a;const n=i("div",{class:"py-kop"});return e.before(n),n.append(e,...t.querySelectorAll(":scope>.kh-salam,:scope>.kh-pengantar")),a}function D$(a){const t=a?.querySelector(".kh-hitung");if(!a||!t)return a;const e=i("div",{class:"py-o"});return t.replaceWith(e),e.append(t),a}function _$(a,t=!0){const e=L$,n="#F6F0E2",r=`background:${n};box-shadow:0 0 0 1.5px rgba(201,183,148,.5),0 14px 18px -16px rgba(47,69,88,.4)`,o=`content:'';position:absolute;inset:6px;border:1.5px dashed ${ca.kremTua};pointer-events:none`,s="background:radial-gradient(closest-side,rgba(246,240,226,.95),rgba(246,240,226,.86) 62%,rgba(246,240,226,0));box-shadow:none;border-radius:0";return`
/* BADAN d195 PANGGUNG: ubin halaman basah menerus, sumbu TENGAH, kolom tulisan 296 (tepi ${ye} kiri+kanan), papan krem */
${a} .kh-sek{position:relative;padding:96px ${ye}px 72px}
${a} .kh-isi{overflow-y:clip}
${a} .kh-sek-isi{position:relative;z-index:1;max-width:296px;margin:0 auto;padding:24px 18px 26px;border-radius:26px;${r}}
${a} .kh-sek-isi::before{${o};border-radius:20px}
${t?`${Lt(a,T$)}
${Zp(a,B$)}`:`${a} .tu-isi>[data-bagian]:not([data-bagian=sampul]){overflow:visible}`}
/* d198-a: section TANPA KARTU (ayat, hitung, penutup): tulisan langsung di adegan, di atas kabut krem (B31) */
${a} :is(.kh-s-ayat,.kh-s-penutup) .kh-sek-isi,${a} .kh-s-hitungMundur .kh-kepala{background:radial-gradient(closest-side,rgba(246,240,226,.95),rgba(246,240,226,.86) 62%,rgba(246,240,226,0));box-shadow:none;border-radius:0}
${a} :is(.kh-s-ayat,.kh-s-penutup) .kh-sek-isi::before{display:none}
${a}{--pg-kertas:${ca.krem}}
${a} .pg-i{filter:drop-shadow(3px 6px 3px rgba(47,69,88,.2))}
${a}:not(.kh-terbuka) .pg-i{animation-play-state:paused!important}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:18px;height:18px;margin:0 auto 12px;background:${At(Qb)} center/contain no-repeat}
${a} .kh-acara-tgl{font-size:11px;color:${ca.hujan}!important}
/* K (ayat): langit + masjid + tembok = pita latar kepala, tulisan di bawahnya */
${a} .kh-s-ayat{padding-top:262px;padding-bottom:110px}
/* L (mempelai): tiap orang dalam LENGKUNG krem bertepi putus-putus; lampu taman / pohon di kaki kiri, genangan di kaki */
${a} .kh-s-mempelai{padding-top:204px;padding-bottom:216px}
${a} .kh-s-mempelai .kh-sek-isi{padding:0;background:none;box-shadow:none;border-radius:0}
${a} .kh-s-mempelai .kh-sek-isi::before{display:none}
/* d200-a (juri d199 payung 3): kop mempelai TANPA kartu, tulisan di kabut di bawah adegan halaman */
${a} .py-kop{position:relative;width:min(280px,100%);margin:0 auto;padding:22px 18px 24px;${s}}
${a} .kh-s-mempelai .kh-orang{position:relative;width:min(256px,100%);margin:44px auto 0;padding:14px 16px 26px;border-radius:128px 128px 22px 22px;${r}}
${a} .kh-s-mempelai .kh-orang>.py-lengkung{width:100%;margin:0 0 14px;padding:6px;border-radius:999px 999px 14px 14px!important;box-shadow:inset 0 0 0 2px ${ca.kremTua}}
${a} .kh-s-mempelai .kh-orang>.py-lengkung>*{border-radius:999px 999px 9px 9px!important;overflow:hidden}
${a} .kh-s-mempelai .kh-orang:not(.kh-berdua) .kh-nama:first-child{margin-top:40px}
${a} .kh-s-mempelai .kh-dan{position:relative;margin-top:34px}
/* B (acara): bingkai setinggi section bergaris ganda, tembok pagar = mahkota di atasnya */
${a} .kh-s-acara{padding:150px ${ye}px 226px}
${a} .kh-s-acara .kh-sek-isi{padding:30px 20px 28px;border-radius:6px;box-shadow:0 0 0 1.5px ${ca.kremTua},0 0 0 6px ${n},0 0 0 7.5px rgba(201,183,148,.7),0 18px 20px -16px rgba(47,69,88,.45)}
${a} .kh-s-acara .kh-sek-isi::before{border-radius:2px;border-style:solid;border-color:rgba(201,183,148,.55)}
${a} .kh-acara-kartu{margin-top:16px;padding:18px 0 6px;border:0;border-top:1.5px dashed ${ca.kremTua};border-radius:0;background:none;box-shadow:none}
/* O (hitung mundur): angka DI BAWAH payung besar, berdiri di genangan; foto penyela = lengkung kecil di atas judul */
${a} .kh-s-hitungMundur{padding:110px ${ye}px 258px}
${a} .kh-s-hitungMundur .kh-sek-isi{padding:0;background:none;box-shadow:none}
${a} .kh-s-hitungMundur .kh-sek-isi::before{display:none}
${a} .kh-s-hitungMundur .kh-kepala{position:relative;width:min(270px,100%);margin:0 auto;padding:22px 14px 20px}
${a} .tu-fb.tu-fb-penyela{width:min(200px,70%);max-width:none;margin:0 auto 28px;aspect-ratio:3/4;border-radius:999px 999px 14px 14px;border:6px solid ${ca.krem};box-shadow:inset 0 0 0 2px ${ca.kremTua},0 12px 16px -12px rgba(47,69,88,.5)}
${a} .py-o{position:relative;width:${e.kisi}px;margin:14px auto 0}
${a} .py-o .kh-hitung{width:${e.kisi}px;margin:0;grid-template-columns:1fr 1fr;gap:6px}
${a} .py-o .kh-hitung>div{padding:8px 0 6px;border:0;border-radius:16px;background:${n};box-shadow:inset 0 0 0 1.5px ${ca.kremTua}}
/* Z1 (cerita): garis TETES HUJAN satu sisi (kiri; kanan = tombol musik), tiap babak papan kecil + tetes di garis */
${a} .kh-s-cerita{padding:210px ${ye}px 80px}
${a} .kh-s-cerita .kh-sek-isi{padding:0;background:none;box-shadow:none}
${a} .kh-s-cerita .kh-sek-isi::before{display:none}
${a} .kh-s-cerita .kh-kepala{position:relative;padding:22px 14px 20px;${s}}
${a} .kh-babak-wadah{position:relative;margin-top:24px;padding-left:44px}
${a} .kh-babak-wadah::before{content:'';position:absolute;left:16px;top:6px;bottom:6px;width:3px;background:radial-gradient(circle,${ca.hujan} 1.3px,transparent 1.6px) 50% 0/3px 11px repeat-y;opacity:.8;transform-origin:50% 0}
/* d200-a: babak tanpa kartu, tulisan beralas kabut krem (B36) */
${a} .kh-babak{position:relative;margin-top:22px;padding:10px 14px 12px;text-align:left;border-radius:14px;background:rgba(246,240,226,.92);box-shadow:0 0 12px 9px rgba(246,240,226,.92)}
${a} .kh-babak::before{content:'';position:absolute;left:-37px;top:16px;width:18px;height:24px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:linear-gradient(160deg,#EEF3F7,${ca.hujan});box-shadow:0 0 0 3px ${ca.krem}}
/* S (galeri): dua kolom foto lengkung; lampu + pinang berdiri di halaman basah kaki section */
${a} .kh-s-galeri{padding:236px ${ye}px 96px}
${a} .kh-s-galeri .kh-sek-isi{padding:0;background:none;box-shadow:none}
${a} .kh-s-galeri .kh-sek-isi::before{display:none}
${a} .kh-s-galeri .kh-kepala{position:relative;width:min(260px,100%);margin:0 auto;padding:22px 14px 20px;${s}}
${a} .kh-galeri{display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:20px!important;row-gap:22px!important;padding:26px 0 0!important}
${a} .kh-galeri>.kh-bfoto{position:relative;width:auto!important;height:auto!important;aspect-ratio:3/4!important;margin:0!important;border-radius:999px 999px 12px 12px!important;border:5px solid ${ca.krem};box-shadow:inset 0 0 0 1.5px ${ca.kremTua},-4px 6px 0 rgba(47,69,88,.16);overflow:hidden!important;grid-column:auto!important;grid-row:auto!important}
${a} .kh-galeri>.kh-bfoto:nth-child(2n){margin-top:44px!important}
${a} .kh-galeri>.kh-bfoto:only-child{grid-column:1/-1!important;width:72%!important;margin:0 auto!important}
/* P (rsvp): deret benda atas + bawah (panggung), formulir di papan tenang */
${a} .kh-s-rsvp{padding:208px ${ye}px 96px}
/* d206: genangan pemisah p164 (.py-berat) dicabut: tirai = null, benda badan = elemen lepas d206 */
/* K (amplop): gerbang lengkung runcing = kepala; kartu rekening papan bergaris ganda */
${a} .kh-s-amplop{padding-top:300px}
${a} .kh-rek{border-radius:16px;box-shadow:inset 0 0 0 1.5px ${ca.kremTua}}
/* A (penutup): kembali ke halaman masjid: tulisan di langit atas, adegan sampul di kaki section */
${a} .kh-s-penutup{min-height:var(--tu-layar,720px);padding:90px ${ye}px 410px}
${a} .tu-fb.tu-fb-penutup{width:120px;height:150px;margin:0 auto 18px;border-radius:999px 999px 12px 12px;border:5px solid ${ca.krem};box-shadow:inset 0 0 0 1.5px ${ca.kremTua};transform:none}
@keyframes py-tetes-garis{from{transform:scaleY(0)}to{transform:none}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${a} .kh-babak-wadah::before{animation:py-tetes-garis linear both;animation-timeline:view();animation-range:entry 10% cover 55%}
}}
`}const N$=4500,P$={tema:A$,idAkar:"islamiPayung",aw:"py",durasiBuka:N$,kamus:fa(),adegan:"senja",bingkai:M$,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:()=>Aa(De)+Fa(De)+Qe(De)+en(De,{latar:"#E8E2D0",teks:ca.tinta,lembut:ca.hujan,aksen:ca.daun,diAksen:ca.krem,kartu:"#F4EFE3",kartuTeks:ca.tinta,garis:ca.kremTua,input:"#FBF7EE",display:B0,script:d.cormorant})+_$(De,!1)+f$(De,w$),sampul:m$,hero:b$,tirai:()=>null,ganti:{mempelai:(a,t,e)=>C$(e()),hitungMundur:(a,t,e)=>D$(e())},sesudah:(a,t)=>{Oe(a,t,".py-hero");for(const e of a.querySelectorAll(".tu-isi>[data-bagian]"))zp[e.dataset.bagian??""]&&(e.dataset.pola=zp[e.dataset.bagian??""]);y$(a,t,De)}},tn={"k167-kanopi":[720,335],"k167-gerobak":[720,807],"k167-ember-mawar":[720,722],"k167-ember-tulip":[520,549],"k167-ember-awan":[520,579],"k167-papan-kapur":[560,990],"k167-penyiram":[520,422],"k167-buket":[560,544],"k167-bingkai":[560,702],"k167-toko":[720,1290],"k167-ubin":[256,256],"k167-ember-inti":[489,978]},wt=[.3236,.1385,.7056,.9003],T0=[.15,.1239,.8518,.8932],ir=[.0643,.2626,.8875,.9616],G$=[.3274,.1461,.7018,.8927],nr=[.6036,.2192,.9857,.3949],C={susu:"#FBF6EE",susu2:"#F1E8DA",pink:"#E9A9B6",pinkMuda:"#F6D3D9",pinkTua:"#C76E82",hijau:"#6E8F5E",hijauTua:"#3F5E3F",hijauMuda:"#A9C08C",sage:"#9DB3A0",kayu:"#B88A5E",kayuTua:"#7A5636",kayuMuda:"#D4AE82",kapur:"#2E3B34",kapur2:"#3B4A41",seng:"#B5BEC2",sengTua:"#76848A",kraft:"#C9A57A",tinta:"#3D2E33"};function yo(a,t,e,n,r){const[o,s,p]=r;if(a===0){const l=`stroke="${p}" stroke-width="${k(.9*n)}"`;return`<path d="M${k(t-8*n)} ${k(e+1*n)}Q${k(t-9*n)} ${k(e-8*n)} ${k(t-1*n)} ${k(e-7*n)}Q${k(t-2*n)} ${k(e-2*n)} ${k(t-8*n)} ${k(e+1*n)}Z" fill="${s}" ${l}/><path d="M${k(t+8*n)} ${k(e+1*n)}Q${k(t+9*n)} ${k(e-8*n)} ${k(t+1*n)} ${k(e-7*n)}Q${k(t+2*n)} ${k(e-2*n)} ${k(t+8*n)} ${k(e+1*n)}Z" fill="${s}" ${l}/><ellipse cx="${k(t)}" cy="${k(e-3.4*n)}" rx="${k(4.2*n)}" ry="${k(3*n)}" fill="${p}"/><path d="M${k(t-2.6*n)} ${k(e-4*n)}Q${k(t)} ${k(e-6.4*n)} ${k(t+2.6*n)} ${k(e-4*n)}" fill="none" stroke="${s}" stroke-width="${k(1*n)}"/><path d="M${k(t-8.4*n)} ${k(e-2*n)}Q${k(t-6*n)} ${k(e+1*n)} ${k(t-3*n)} ${k(e-1*n)}Q${k(t)} ${k(e+1.6*n)} ${k(t+3*n)} ${k(e-1*n)}Q${k(t+6*n)} ${k(e+1*n)} ${k(t+8.4*n)} ${k(e-2*n)}Q${k(t+8*n)} ${k(e+8*n)} ${k(t)} ${k(e+8.4*n)}Q${k(t-8*n)} ${k(e+8*n)} ${k(t-8.4*n)} ${k(e-2*n)}Z" fill="${o}" ${l}/><path d="M${k(t-5*n)} ${k(e+2*n)}Q${k(t)} ${k(e+5*n)} ${k(t+5*n)} ${k(e+2*n)}" fill="none" stroke="${p}" stroke-opacity=".6" stroke-width="${k(.8*n)}"/><path d="M${k(t-6.6*n)} ${k(e-.6*n)}Q${k(t-4.6*n)} ${k(e+.8*n)} ${k(t-3*n)} ${k(e-.4*n)}" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="${k(1*n)}" stroke-linecap="round"/>`}if(a===1)return`<path d="M${k(t-6*n)} ${k(e-6*n)}Q${k(t-7*n)} ${k(e+7*n)} ${k(t)} ${k(e+8*n)}Q${k(t+7*n)} ${k(e+7*n)} ${k(t+6*n)} ${k(e-6*n)}L${k(t+3*n)} ${k(e-2*n)}L${k(t)} ${k(e-8*n)}L${k(t-3*n)} ${k(e-2*n)}Z" fill="${o}" stroke="${p}" stroke-width="${k(.6*n)}"/><path d="M${k(t)} ${k(e-8*n)}L${k(t+3*n)} ${k(e-2*n)}L${k(t+6*n)} ${k(e-6*n)}Q${k(t+7*n)} ${k(e+7*n)} ${k(t)} ${k(e+8*n)}Z" fill="${s}"/>`;if(a===2){let l="";for(let u=0;u<10;u+=1){const h=u*Math.PI/5;l+=`<ellipse cx="${k(t+Math.cos(h)*5*n)}" cy="${k(e+Math.sin(h)*5*n)}" rx="${k(4*n)}" ry="${k(1.7*n)}" transform="rotate(${k(h*180/Math.PI)} ${k(t+Math.cos(h)*5*n)} ${k(e+Math.sin(h)*5*n)})" fill="${u%2?"#FFFFFF":C.susu2}" stroke="#B8A991" stroke-width="${k(.5*n)}"/>`}return`${l}<circle cx="${k(t)}" cy="${k(e)}" r="${k(2.6*n)}" fill="#E8B84A"/>`}if(a===3){let l="";const u=ge(Math.round(t*7+e));for(let h=0;h<9;h+=1)l+=`<circle cx="${k(t+(u()-.5)*16*n)}" cy="${k(e+(u()-.5)*12*n)}" r="${k((1.2+u())*n)}"/>`;return`<g fill="#FFFFFF" stroke="#C9BBA5" stroke-width="${k(.4*n)}">${l}</g>`}return`<circle cx="${k(t)}" cy="${k(e)}" r="${k(4.4*n)}" fill="${C.sage}"/><circle cx="${k(t-1*n)}" cy="${k(e-1*n)}" r="${k(2.4*n)}" fill="#BCD0BE"/>`}const Ep=[[C.pink,C.pinkTua,"#A85468"],[C.pinkMuda,C.pink,"#C98393"],["#FFFFFF",C.susu2,"#D8CBB8"],["#F2B6A0","#D98A72","#B86A55"]];function se(a,t,e,n){const r=ge(n),o=Math.floor(r()*3),s=Ep[Math.floor(r()*Ep.length)];let p="",l="",u="";for(let c=0;c<9;c+=1){const y=a+(r()-.5)*34*e,T=t-(14+r()*26)*e;if(p+=`M${k(a+(r()-.5)*10*e)} ${k(t+4)}L${k(y)} ${k(T)}`,c%3===0&&(l+=yo(4,y+(r()-.5)*10,T+8*e,e,s)),c%2===0){const H=y+(r()-.5)*8,V=T+(10+r()*8)*e,X=(r()-.5)*120;l+=`<g transform="rotate(${k(X)} ${k(H)} ${k(V)})"><path d="M${k(H)} ${k(V)}q${k(5*e)} ${k(-5*e)} ${k(12*e)} 0q${k(-7*e)} ${k(5*e)} ${k(-12*e)} 0Z" fill="${C.hijau}"/><path d="M${k(H)} ${k(V)}h${k(10*e)}" stroke="${C.hijauTua}" stroke-width="${k(.7*e)}"/><path d="M${k(H+1)} ${k(V-1)}q${k(4*e)} ${k(-3*e)} ${k(9*e)} ${k(-.6*e)}" stroke="${C.hijauMuda}" stroke-width="${k(.8*e)}" fill="none"/></g>`}u+=yo(c%4===3?3:o===2&&c%2?2:o,y,T,e*(.85+r()*.3),s)}const h=17*e,g=30*e;return`<path d="${p}" stroke="${C.hijau}" stroke-width="${k(1.4*e)}" fill="none"/>${l}${u}
<path d="M${k(a-h)} ${k(t)}L${k(a-h*.78)} ${k(t+g)}H${k(a+h*.78)}L${k(a+h)} ${k(t)}Z" fill="${C.seng}"/>
<path d="M${k(a+h*.2)} ${k(t)}L${k(a+h*.2)} ${k(t+g)}H${k(a+h*.78)}L${k(a+h)} ${k(t)}Z" fill="${C.sengTua}" fill-opacity=".55"/>
<path d="M${k(a-h*.8)} ${k(t+3*e)}L${k(a-h*.62)} ${k(t+g-2)}" stroke="#E6ECEE" stroke-width="${k(2*e)}"/>
<rect x="${k(a-h-1)}" y="${k(t-2.5*e)}" width="${k(h*2+2)}" height="${k(4*e)}" rx="${k(2*e)}" fill="#D4DBDE"/>
<path d="M${k(a-h*.9)} ${k(t+g*.45)}H${k(a+h*.9)}" stroke="${C.sengTua}" stroke-width="${k(1.2*e)}"/>`}(()=>{let a="";for(let e=0;e<14;e+=1){const n=6+328*e/14,r=6+328*(e+1)/14,o=-4+348*e/14,s=-4+348*(e+1)/14,p=e%2?C.susu:"#7E9C77";a+=`<path d="M${k(n)} 0L${k(o)} 84Q${k((o+s)/2)} 108 ${k(s)} 84L${k(r)} 0Z" fill="${p}"/><path d="M${k((n+r)/2)} 0L${k((o+s)/2)} 96Q${k(s-2)} 94 ${k(s)} 84L${k(r)} 0Z" fill="#3F5E3F" fill-opacity=".1"/>`}return`<svg viewBox="0 0 340 112" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="kik" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A2A30" stop-opacity=".35"/><stop offset=".3" stop-color="#4A2A30" stop-opacity="0"/><stop offset=".8" stop-color="#FFFFFF" stop-opacity=".12"/><stop offset="1" stop-color="#4A2A30" stop-opacity=".18"/></linearGradient></defs>${a}<path d="M6 0H334L344 84H-4Z" fill="url(#kik)"/><path d="M-4 84H344" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="1.2"/><path d="M2 40H338" stroke="#4A2A30" stroke-opacity=".12" stroke-width="6"/></svg>`})();(()=>{let a="";for(let t=4;t<346;t+=24.4)a+=`<rect x="${k(t)}" y="2" width="12.2" height="22" fill="#7E9C77"/>`;return`<svg viewBox="0 0 350 26" aria-hidden="true"><defs><linearGradient id="kig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#4A2A30" stop-opacity=".4"/></linearGradient></defs><rect x="4" y="2" width="342" height="22" rx="11" fill="${C.susu}"/>${a}<rect x="4" y="2" width="342" height="22" rx="11" fill="url(#kig)"/><ellipse cx="6" cy="13" rx="4" ry="11" fill="${C.kayuTua}"/><ellipse cx="344" cy="13" rx="4" ry="11" fill="${C.kayuTua}"/></svg>`})();function K$(a,t=!0){let e="";return[44,92,268,316].forEach((r,o)=>{e+=se(r,112,.95,a+31+o),e+=se(r+(o%2?-6:6),222,1.05,a+61+o)}),t&&(e+=se(180,64,1.1,a+91),e+=se(132,70,.9,a+93),e+=se(228,70,.9,a+97)),`<svg viewBox="0 0 360 250" aria-hidden="true"><rect x="16" y="134" width="328" height="10" fill="${C.kayu}"/><rect x="16" y="134" width="328" height="3" fill="${C.kayuMuda}"/><rect x="16" y="244" width="328" height="6" fill="${C.kayuTua}"/>${e}</svg>`}K$(0);(()=>{let a="";return[40,104,180,256,320].forEach((t,e)=>{a+=se(t,92,e===2?1.35:1.2,211+e*7)}),`<svg viewBox="0 0 360 130" aria-hidden="true">${a}</svg>`})();(()=>{const a=n=>{let r="";for(let o=0;o<10;o+=1){const s=o*Math.PI/5;r+=`M${n} 140L${k(n+Math.cos(s)*38)} ${k(140+Math.sin(s)*38)}`}return`<circle cx="${n}" cy="140" r="44" fill="${C.kayuTua}"/><circle cx="${n}" cy="140" r="38" fill="none" stroke="${C.kayu}" stroke-width="5"/><path d="${r}" stroke="${C.kayu}" stroke-width="4"/><circle cx="${n}" cy="140" r="8" fill="${C.kayuMuda}"/><path d="M${n-34} 118A40 40 0 0 1 ${n-4} 98" stroke="${C.kayuMuda}" stroke-width="2" fill="none"/>`};let t="";const e=ge(71);for(let n=30;n<330;n+=30)t+=`<path d="M${n} 16V124" stroke="${C.kayuTua}" stroke-opacity=".45" stroke-width="1.6"/><path d="M${n+8} 18Q${k(n+10+e()*6)} 60 ${n+9} 122M${n+18} 18Q${k(n+15+e()*6)} 70 ${n+19} 122" stroke="${C.kayuTua}" stroke-opacity=".18" stroke-width="1" fill="none"/>`;return`<svg viewBox="0 0 360 190" aria-hidden="true"><defs><linearGradient id="kib" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.kayuMuda}"/><stop offset="1" stop-color="${C.kayu}"/></linearGradient></defs>
<ellipse cx="180" cy="184" rx="170" ry="7" fill="#5A4636" fill-opacity=".25"/>
<rect x="6" y="0" width="348" height="16" rx="3" fill="url(#kib)"/><rect x="6" y="0" width="348" height="3" fill="#E9CDA6"/>
<rect x="18" y="16" width="324" height="108" fill="${C.kayu}"/>${t}
<rect x="40" y="32" width="280" height="76" rx="6" fill="${C.pinkMuda}"/><rect x="40" y="32" width="280" height="76" rx="6" fill="none" stroke="${C.kayuTua}" stroke-width="2"/>
<rect x="48" y="40" width="264" height="60" rx="4" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.4"/>
<path d="M300 32V108H312Q320 108 320 100V40Q320 32 312 32Z" fill="${C.pink}" fill-opacity=".5"/>
${a(74)}${a(286)}</svg>`})();(()=>{const a=ge(13);let t="";for(let e=6;e<160;e+=20)for(let n=e/20%2?-14:0;n<380;n+=30)t+=`<rect x="${k(n+a()*3)}" y="${e}" width="${k(26+a()*2)}" height="16" rx="6" fill="${a()>.5?"#D9CFC0":"#CFC4B3"}"/>`;return`<svg viewBox="0 0 360 160" preserveAspectRatio="none" aria-hidden="true"><rect width="360" height="160" fill="#BBAF9D"/>${t}</svg>`})();(()=>{let a="";return a+=se(34,318,1.15,401),a+=se(248,318,1.15,409),`<svg viewBox="0 0 280 340" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="kif" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${C.kayuMuda}"/><stop offset=".5" stop-color="${C.kayu}"/><stop offset="1" stop-color="${C.kayuTua}"/></linearGradient></defs><path d="M10 0H270V320H10ZM28 18V302H252V18Z" fill="url(#kif)" fill-rule="evenodd"/><path d="M28 18H252V302H28Z" fill="none" stroke="${C.kayuTua}" stroke-width="2"/><path d="M12 2H268" stroke="#EBD0AA" stroke-width="2"/></svg>`})();(()=>{let a="";return[28,84,140,196,252,308,352].forEach((t,e)=>{a+=se(t,54,.8,501+e*5)}),`<svg viewBox="0 0 360 84" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="76" width="360" height="8" fill="${C.kayu}"/>${a}</svg>`})();const H$=`<svg viewBox="0 0 40 60" aria-hidden="true"><path d="M20 58V22" stroke="${C.hijau}" stroke-width="2.4"/><path d="M20 42Q8 36 6 26Q16 28 20 38Z" fill="${C.hijau}"/><path d="M20 34Q30 28 34 20Q24 22 20 30Z" fill="${C.hijauMuda}"/>${yo(0,20,16,1.4,[C.pink,C.pinkTua,"#A85468"])}</svg>`;(()=>{const a=ge(19);let t="";const e=[];let n=0,r=6;for(let s=0;s<16;s+=1)n+=9+a()*6,r+=8+a()*10,e.push([n,r]);let o="M-4 0";for(const[s,p]of e)o+=`L${k(s)} ${k(p)}`;return e.forEach(([s,p],l)=>{const u=.8+a()*.5,h=(l%2?-1:1)*(30+a()*50);t+=`<g transform="rotate(${k(h)} ${k(s)} ${k(p)})"><path d="M${k(s)} ${k(p)}q${k(6*u)} ${k(-8*u)} ${k(14*u)} ${k(-2*u)}q${k(-6*u)} ${k(8*u)} ${k(-14*u)} ${k(2*u)}Z" fill="${l%3?C.hijau:C.hijauTua}"/><path d="M${k(s)} ${k(p)}l${k(12*u)} ${k(-2*u)}" stroke="${C.hijauMuda}" stroke-width=".8"/></g>`}),`<svg viewBox="0 0 200 260" aria-hidden="true"><path d="${o}" stroke="#6B5A3E" stroke-width="2" fill="none" stroke-linecap="round"/>${t}</svg>`})();const Bp="floral-kios",I$="#floralKios",Xr=va,Ue=d.cormorant,q=a=>Math.round(a*100)/100,S$=a=>Object.prototype.hasOwnProperty.call(tn,`k167-${a}`),it=(a,t)=>S$(a)?Math.round(t*tn[`k167-${a}`][1]/tn[`k167-${a}`][0]):t,Me=a=>`background-image:${Q(`k167-${a}`)}`,Bt=(a,t,e,n,r)=>`${a} ${t}{left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${it(e,n.w)}px;z-index:${r}}
${a} ${t} .hv-i{${Me(e)}}`,R$={toko:{x:-22,y:-2,w:404},kanopi:{x:-10,y:88,w:380},batang:{y:80,h:13},gerobak:{x:8,y:196,w:344},rakAtas:[{n:"ember-tulip",x:40,w:44},{n:"ember-mawar",x:158,w:46},{n:"ember-awan",x:274,w:42}],kiri:{n:"ember-tulip",x:18,w:98},kanan:{n:"ember-awan",x:248,w:94},fokus:{x:128,w:104},papan:{x:105,y:222,w:150},buket:{x:-54,y:474,w:152},penyiram:{x:266,y:524,w:122}},ua=R$,L0={rak:ua.gerobak.y+Math.round(it("gerobak",ua.gerobak.w)*.17),dek:ua.gerobak.y+Math.round(it("gerobak",ua.gerobak.w)*.37)},wo=(a,t)=>L0.dek-it(a,t),Se={x:ua.fokus.x,y:wo("ember-mawar",ua.fokus.w),w:ua.fokus.w},U$={x:q(Se.x+(wt[0]+wt[2])/2*Se.w),y:q(Se.y+(wt[1]+wt[3])/2*it("ember-mawar",Se.w))},Z$=1.06,O$=wt[2]-wt[0],V$=wt[3]-wt[1],vo=tn["k167-ember-mawar"][1]/tn["k167-ember-mawar"][0],En=Math.ceil(Math.max(360/O$,720/(V$*vo))*Z$),C0={w:En,h:Math.round(En*vo),x:q(180-(wt[0]+wt[2])/2*En),y:q(360-(wt[1]+wt[3])/2*En*vo)},Q$=Math.round(Se.w/C0.w*1e4)/1e4,Tp=16,Y$=14,X$=.5,D0={kartu:{tunda:.06,lama:.8},tombol:{tunda:.05,lama:.7},papan:{tunda:.14,lama:.86,jarak:600},tumbuh:{tunda:.3,lama:.32},gulung:{tunda:.36,lama:.92,jarak:150},kamera:{tunda:.98},tutupDepan:2.52,padan:2.62,turun:{lama:.94,jarak:980},datang:{tunda:2.5},foto:{tunda:2.4,lama:1.24,skala:1.34,geser:7},hPapan:{tunda:2.78,lama:.96,jarak:460},kata:{tunda:3.22,selang:.12,lama:.74},tgl:{tunda:3.46,lama:.62},acara:{tunda:3.58,selang:.1,lama:.6}},W$=[["ki-z-toko",1.2,0,1.9],["ki-z-gerobak",1.8,0,1.8],["ki-z-kaki",2.4,0,1.5],["ki-z-kiri",2.6,-240,1.42],["ki-z-kanan",2.6,240,1.36]],Lp="cubic-bezier(.6,0,.86,.62)",J$={id:Bp,nama:"Kios Bunga",keluarga:"floral",deskripsi:"Gerobak kios bunga dengan nama kalian di papan kapur. Diketuk, kanopinya digulung, kita masuk ke dalam kios, dan foto kalian terpajang di sana.",palet:{kertas:C.susu,kertas2:C.susu2,tinta:C.tinta,aksen:C.pinkTua,aksen2:C.hijau,lain:{kapur:C.kapur}},font:{script:d.script,serif:Ue,sans:d.jost,urlStylesheet:null},pembuka:"kanopi-gulung",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kios bunga"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Bp}.jpg`},q$=(()=>{let a="";for(let t=0;t<400;t+=36)a+=`<rect x="${t}" y="0" width="18" height="30" fill="#E8A6B4"/>`;return`<svg viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="kig167" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".5"/><stop offset=".3" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#5A3038" stop-opacity=".45"/></linearGradient></defs><rect width="400" height="30" rx="15" fill="#F7F0E6"/>${a}<rect width="400" height="30" rx="15" fill="url(#kig167)"/></svg>`})();function Jn(a,t,e,n){const r=ge(a),o=[],s=["#E8A6B4","#F2C6CE","#F7E3E6","#D98E9F"];for(let l=0;l<n;l+=1)o.push([6+r()*(t-12),r()*e,3.4+r()*2.6,r()*180,s[l%s.length]]);let p="";for(let l=0;l<3;l+=1)for(const[u,h,g,c,y]of o)p+=`<ellipse cx="${k(u)}" cy="${k(h+l*e)}" rx="${k(g)}" ry="${k(g*.62)}" fill="${y}" transform="rotate(${k(c)} ${k(u)} ${k(h+l*e)})"/>`;return`<svg viewBox="0 0 ${t} ${e*3}" preserveAspectRatio="none" aria-hidden="true">${p}</svg>`}function a2(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"ki-tamu"})??(p?i("p",{class:"ki-tamu"},p):null),u=(h,...g)=>i("div",{class:`ki-z ${h}`,"aria-hidden":"true"},...g);return i("div",{class:"ki-sampul"},i("div",{class:"ki-belakang"},u("ki-z-toko",ka("ki-toko"),i("i",{class:"ki-cahaya","aria-hidden":"true"})),u("ki-z-gerobak",...ua.rakAtas.map((h,g)=>ka(`ki-rak-${g}`)),ka("ki-gerobak"),i("div",{class:"ki-potong"},i("div",{class:"ki-kanopi-isi"},ka("ki-kanopi"))),i("i",{class:"ki-gulung","aria-hidden":"true"},t.svg(q$)),i("i",{class:"ki-batang","aria-hidden":"true"}))),i("div",{class:"ki-fokus","aria-hidden":"true"},i("i",{class:"ki-fokus-inti"})),i("div",{class:"ki-depan"},u("ki-z-kiri",ka("ki-kiri")),u("ki-z-kanan",ka("ki-kanan")),i("div",{class:"ki-papan"},i("div",{class:"ki-papan-h"},i("i",{class:"ki-papan-gb","aria-hidden":"true"}),i("div",{class:"ki-papan-teks"},i("p",{class:"ki-label"},e.judul),a.paskan(i("p",{class:"ki-nama"},n),Tp),i("p",{class:"ki-dan"},"&"),a.paskan(i("p",{class:"ki-nama ki-nama-2"},r),Tp),i("p",{class:"ki-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??"")))),u("ki-z-kaki",ka("ki-buket"),ka("ki-penyiram"),i("i",{class:"ki-kel ki-kel-ki","aria-hidden":"true"},t.svg(Jn(167,92,300,7))),i("i",{class:"ki-kel ki-kel-ka","aria-hidden":"true"},t.svg(Jn(761,92,300,7))))),i("div",{class:"ki-kepada"},i("p",{class:"ki-kecil"},s),l?a.paskan(l,15):null),a.tombolBuka(i("button",{type:"button",class:"ki-buka"},e.teksTombol)))}function t2(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto ki-cetak ${e}`},a):i("div",{class:`kh-foto ki-kayu ${e}`},a)}const Hn=[{y:300,px:36},{y:540,px:36}],_0=[{n:"ember-mawar",rak:0,x:-20,w:96},{n:"ember-tulip",rak:0,x:62,w:70},{n:"ember-mawar",rak:0,x:236,w:66},{n:"ember-awan",rak:0,x:284,w:92},{n:"ember-tulip",rak:1,x:-26,w:100},{n:"ember-awan",rak:1,x:290,w:94}],e2={x:100,y:118,w:160,px:-60},Cp={x:-20,y:-44,w:400,px:-130},Bn={x:96,y:324,w:168},Wr={buket:{x:-60,y:562,w:142},penyiram:{x:14,y:566,w:96},px:-190};function i2(a,t=2,e=0){const n=a.data.bagian.acara;return n.aktif?n.isi.daftar.slice(e,e+t).map(r=>({nama:r.nama,jam:U0(r.jamMulai)})):[]}const n2='<svg viewBox="0 0 60 34" aria-hidden="true"><g fill="none" stroke="#F6F1E6" stroke-opacity=".72" stroke-width="1.6" stroke-linecap="round"><path d="M4 26 C14 8 26 30 36 14 S52 6 56 16"/><path d="M30 20 c-4 -6 4 -10 6 -4 c2 -6 10 -2 6 4 l-6 6 z" stroke-opacity=".6"/></g><g fill="#F6F1E6" fill-opacity=".6"><circle cx="8" cy="10" r="1.4"/><circle cx="50" cy="28" r="1.2"/></g></svg>';function r2(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=he(a)[0],s=o?za(a,o,"ki-hero-foto",!0):null;return i("section",{class:"kh-hero ki-hero"},i("div",{class:"ki-pg"},i("div",{class:"ki-h-dinding","aria-hidden":"true"},...Hn.map((p,l)=>ka(`ki-h-rak ki-h-rak-${l} hv-px`)),..._0.map((p,l)=>ka(`ki-h-e ki-h-e${l} hv-px`))),i("div",{class:"ki-h-bingkai"},ka("ki-h-bingkai-px hv-px","",i("div",{class:"ki-h-lubang"},i("div",{class:"ki-h-foto-w"},s??i("div",{class:"ki-hero-foto ki-polos"}))),i("i",{class:"ki-h-bingkai-gb","aria-hidden":"true"}))),i("div",{class:"ki-h-papan"},i("div",{class:"ki-h-papan-h"},i("i",{class:"ki-h-papan-gb","aria-hidden":"true"}),i("i",{class:"ki-h-coret","aria-hidden":"true"},t.svg(n2)),i("div",{class:"ki-h-papan-teks"},i("div",{class:"ki-tirai"},a.paskan(i("p",{class:"ki-hero-nama",...a.ketuk("nama")},...Ve(e,i("span",{class:"ki-h-dan"},"&"),n)),18)),i("div",{class:"ki-tirai"},a.paskan(i("p",{class:"ki-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??""),12)),...i2(a).map((p,l)=>i("div",{class:"ki-tirai"},a.paskan(i("p",{class:`ki-hero-acara ki-ha${l}`},i("span",{},p.nama),i("b",{},p.jam)),12)))))),ka("ki-h-kanopi hv-px"),i("div",{class:"ki-h-kaki","aria-hidden":"true"},ka("ki-h-buket hv-px"),ka("ki-h-penyiram hv-px")),i("i",{class:"ki-kel ki-h-kel-ki","aria-hidden":"true"},t.svg(Jn(267,80,300,6))),i("i",{class:"ki-kel ki-h-kel-ka","aria-hidden":"true"},t.svg(Jn(762,80,300,6)))))}const Dp={ayat:"K",mempelai:"R",acara:"P",hitungMundur:"O",cerita:"T",galeri:"S",rsvp:"B",amplop:"K",penutup:"A"},zt=32,o2={tebal:12,bayang:8,lebih:22,benam:9},rr="linear-gradient(180deg,#D2A97C 0,#B88A5E 3px,#9A6B45 9px,#6E4A2E 12px,rgba(70,45,28,.3) 12px,rgba(70,45,28,0) 20px)";function Ba(a,t,e,n=!1){const r=Q(`k167-${a}`),o=it(a,t);if(!n)return{isi:r,w:t,h:o,x:0,...e};const s=o2,p=`background-image:${r},${rr};background-size:${t}px ${o}px,100% ${s.tebal+s.bayang}px;background-position:50% 0,0 100%;background-repeat:no-repeat`;return{isi:r,w:t+s.lebih,h:o-s.benam+s.tebal+s.bayang,x:0,...e,gaya:`${p}${e.gaya?`;${e.gaya}`:""}`}}const wi=104,Jr=34,Wi={w:360,batang:13,turun:7},s2={ayat:[Ba("papan-kapur",132,{k:2,x:"tengah",y:44,masuk:"atas"}),Ba("ember-tulip",112,{k:2,x:-30,y:40,dari:"bawah",masuk:"kiri"}),Ba("penyiram",104,{k:2,x:172,y:34,dari:"bawah",masuk:"tumbuh",tunda:8})],mempelai:[Ba("ember-awan",96,{k:2,x:-30,y:22,dari:"bawah",cermin:!0,masuk:"kiri"}),Ba("ember-tulip",78,{k:2,x:184,y:18,dari:"bawah",cermin:!0,masuk:"tumbuh",tunda:8})],acara:[Ba("ember-mawar",92,{k:2,x:-20,y:72,masuk:"kiri"}),Ba("ember-tulip",80,{k:2,x:168,y:80,cermin:!0,masuk:"tumbuh",tunda:8}),Ba("gerobak",150,{k:2,x:-34,y:20,dari:"bawah",masuk:"kiri"}),Ba("penyiram",96,{k:2,x:160,y:18,dari:"bawah",masuk:"tumbuh",tunda:10})],hitungMundur:[Ba("ember-mawar",88,{k:2,x:-24,y:22,dari:"bawah",cermin:!0,masuk:"kiri"}),Ba("penyiram",88,{k:2,x:176,y:16,dari:"bawah",cermin:!0,masuk:"tumbuh",tunda:8})],cerita:[Ba("buket",110,{k:2,x:-10,y:48,r:-8,masuk:"kiri"}),Ba("ember-awan",90,{k:2,x:150,y:54,masuk:"tumbuh",tunda:8})],galeri:[Ba("ember-awan",80,{k:2,x:16,y:wi+16-it("ember-awan",80),masuk:"kiri"}),Ba("ember-tulip",66,{k:2,x:204,y:wi+16-it("ember-tulip",66),cermin:!0,masuk:"tumbuh",tunda:8}),Ba("penyiram",86,{k:2,x:-20,y:18,dari:"bawah",masuk:"kiri"}),Ba("ember-mawar",78,{k:2,x:196,y:20,dari:"bawah",cermin:!0,masuk:"tumbuh",tunda:8}),Ba("ember-tulip",66,{k:2,x:"tengah",y:20,dari:"bawah",masuk:"tumbuh"})],rsvp:[Ba("bingkai",118,{k:2,x:"tengah",y:64,masuk:"tumbuh"}),Ba("ember-awan",90,{k:2,x:-26,y:22,dari:"bawah",masuk:"kiri"}),Ba("ember-mawar",82,{k:2,x:190,y:18,dari:"bawah",masuk:"tumbuh",tunda:8})],amplop:[Ba("buket",150,{k:2,x:"tengah",y:74,masuk:"tumbuh"})],turutMengundang:[Ba("ember-mawar",86,{k:4,x:-24,y:-16,masuk:"kiri"})],penutup:[Ba("ember-tulip",74,{k:1,x:-10,y:44,dari:"bawah",masuk:"kiri"}),Ba("gerobak",180,{k:2,x:"tengah",y:14,dari:"bawah",masuk:"bawah"}),Ba("ember-mawar",72,{k:2,x:212,y:20,dari:"bawah",masuk:"tumbuh",tunda:12}),Ba("buket",124,{k:3,x:-52,y:-24,dari:"bawah",r:8,masuk:"kiri"})]},N0=355+Wi.turun+it("kanopi",Wi.w),qr="linear-gradient(#7A5236,#5E3E28) 0 0/100% 7px no-repeat,linear-gradient(rgba(70,45,28,.3),rgba(70,45,28,0)) 0 7px/100% 12px no-repeat,repeating-linear-gradient(90deg,rgba(90,60,40,.2) 0 1.5px,transparent 1.5px 74px) 0 7px/100% 100% no-repeat,linear-gradient(#DDB993,#C79F74) 0 7px/100% 100% no-repeat",ao="linear-gradient(#B98A5E,#9A6B45) 0 0/100% 6px no-repeat,linear-gradient(rgba(70,45,28,.28),rgba(70,45,28,0)) 0 6px/100% 12px no-repeat,conic-gradient(#E9CDB8 25%,#F6E7DA 0 50%,#E9CDB8 0 75%,#F6E7DA 0) 0 6px/36px 36px,#F2E0D2",to=a=>`linear-gradient(#6E4A2E,#6E4A2E) 58px ${a+12}px/7px 22px no-repeat,linear-gradient(#6E4A2E,#6E4A2E) 296px ${a+12}px/7px 22px no-repeat,${rr} 0 ${a}px/100% 20px no-repeat`,P0={ayat:{bawah:{h:118,isi:qr}},mempelai:{bawah:{h:88,isi:qr}},acara:{atas:{h:184,garis:150,isi:to(150)},bawah:{h:88,isi:ao}},hitungMundur:{bawah:{h:88,isi:ao}},cerita:{atas:{h:174,garis:140,isi:to(140)}},galeri:{atas:{h:wi+34,garis:wi,isi:to(wi)},bawah:{h:88,isi:qr}},rsvp:{bawah:{h:88,isi:ao}},penutup:{bawah:{h:N0,isi:`linear-gradient(180deg,#D4AE82,#9A6B45 55%,#6E4A2E) 0 0/100% ${Wi.batang}px no-repeat,${Q("k167-kanopi")} 50% ${Wi.turun}px/${Wi.w}px auto no-repeat,${Q("k167-toko")} 50% 100%/400px auto no-repeat,${C.susu}`}}},or={tembus:!0,laju:[-22,-10,44,70],bagian:s2},p2={w:208,kisi:150},_p={skala:1.12,asal:"50% 28%"},G0=["rsvp-0"],K0=["ayat-0"];function l2(a,t){if(t!=="ayat-0")return[];const e=X0(a.acaraUtama?.tanggal??"",a.bahasa);return e?[["ki-kp-s",e.hari],["ki-kp-b",`${e.tgl}.${e.bln}`],["ki-kp-k",e.tahun]]:[]}function d2(a,t){const e=he(t);G0.forEach((n,r)=>{const o=a.querySelector(`.pg-o[data-pg="${n}"]`),s=o?.querySelector(".pg-i");if(!o||!s||s.querySelector(".ki-bf"))return;const p=e.length?e[(r+1)%e.length]:null;if(!p){o.classList.add("ki-ganti");return}const l=e.length>r+1?0:1;s.append(i("i",{class:"ki-bf"},La(t,{...p,ulang:p.ulang+l},"ki-bf-foto",!0)),i("i",{class:"ki-bf-gb"}))});for(const n of K0){const r=a.querySelector(`.pg-o[data-pg="${n}"]`),o=r?.querySelector(".pg-i");if(!r||!o||o.querySelector(".ki-kapur"))continue;const s=l2(t,n);if(!s.length){r.classList.add("ki-ganti");continue}o.append(i("i",{class:"ki-kapur"},...s.map(([p,l])=>i("b",{class:p},l))))}}const Zi=(a,t)=>{const[e,n]=t.split("-");return`${a} .tu-isi>[data-bagian]>.pg.pg-s${Object.keys(or.bagian).indexOf(e)}>.pg-n${n}`},Np=a=>{const[t,e]=a.split("-");return or.bagian[t][Number(e)]};function u2(a){const t=T0,e=ir,n=nr,r=p=>`${Zi(a,p)}.ki-ganti .pg-i{background-image:${Q("k167-buket")};background-size:contain;background-position:50% 100%}`,o=G0.map(p=>{const{w:l,h:u}=Np(p);return`${Zi(a,p)} .ki-bf{left:${q(t[0]*l)}px;top:${q(t[1]*u)}px;width:${q((t[2]-t[0])*l)}px;height:${q((t[3]-t[1])*u)}px}
${Zi(a,p)} .ki-bf-gb{left:0;top:0;width:${l}px;height:${u}px}
${r(p)}`}).join(`
`),s=K0.map(p=>{const{w:l,h:u}=Np(p);return`${Zi(a,p)} .ki-kapur{left:${q((e[0]+.03)*l)}px;width:${q((e[2]-e[0]-.06)*l)}px;top:${q((n[3]+.01)*u)}px;height:${q((e[3]-n[3]-.04)*u)}px}
${r(p)}`}).join(`
`);return`${a} .pg-i{position:relative}
${a} .ki-bf{position:absolute;display:block;overflow:hidden;background:${C.pinkMuda}}
${a} .ki-bf-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
${a} .ki-bf-foto.fs-u1,${a} .ki-bf-foto.fs-u2{transform:scale(${_p.skala});transform-origin:${_p.asal}}
${a} .ki-bf-gb{position:absolute;display:block;${Me("bingkai")};background-size:100% 100%;background-repeat:no-repeat}
${a} .ki-kapur{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:4px 0;box-sizing:border-box;text-align:center;color:#F6F1E6;text-shadow:${Ut};font-style:normal}
${a} .ki-kapur b{display:block;max-width:100%;font-weight:600;overflow-wrap:normal;word-break:keep-all}
${a} .ki-kp-s{font-family:${d.script};font-size:28px;font-weight:400!important;line-height:1.05}
${a} .ki-kp-b{font-family:${d.jost};font-size:23px;line-height:1.1;letter-spacing:.04em;color:#CFE0C4}
${a} .ki-kp-k{font-family:${d.jost};font-size:15px;line-height:1.2;letter-spacing:.14em;text-transform:uppercase;color:#E9C9CF}
${o}
${s}`}function k2(a){const t=a?.querySelector(":scope>.kh-sek-isi"),e=t?.querySelector(":scope>.kh-kepala");if(!a||!t||!e)return a;const n=i("div",{class:"ki-kop"});return e.before(n),n.append(e,...t.querySelectorAll(":scope>.kh-salam,:scope>.kh-pengantar")),a}function h2(a,t){const e=a?.querySelector(".kh-hitung");if(!a||!e)return a;const n=t.tanggal(),r=i("div",{class:"ki-o"});return e.replaceWith(r),n&&r.append(i("p",{class:"ki-o-tgl"},i("b",{},n.hari),`${n.tgl}.${n.bln}.${n.tahun}`)),r.append(e),a}function g2(a){const t=p2,e=ir,n=nr,r=it("papan-kapur",t.w),o="#FFFCF6",s=`background:${o};box-shadow:0 0 0 1.5px rgba(184,138,94,.4),0 14px 18px -16px rgba(90,60,40,.45)`,p="padding:0;background:none;box-shadow:none;border-radius:0",l=`linear-gradient(145deg,${C.kayuMuda},${C.kayu} 50%,${C.kayuTua})`,u=T=>`${a} .kh-s-${T} .kh-kepala{position:relative;width:min(256px,100%);margin:0 auto;padding:18px 14px 16px;border-radius:20px;${s}}`,h=q(e[0]*t.w),g=q((e[2]-e[0])*t.w),c=q(e[1]*r),y=q(n[3]*r);return`
/* BADAN d195 PANGGUNG: ubin plester menerus, sumbu TENGAH, kolom tulisan 296 (tepi ${zt} kiri+kanan), papan susu bertepi kayu */
${a} .kh-sek{position:relative;padding:96px ${zt}px 72px}
${a} .kh-isi{overflow-y:clip}
${a} .kh-sek-isi{position:relative;z-index:1;max-width:296px;margin:0 auto;padding:24px 18px 26px;border-radius:20px;${s}}
${Lt(a,or)}
${Zp(a,P0)}
/* d198-a: section TANPA KARTU (ayat, hitung, penutup): tulisan langsung di adegan di atas kabut susu (B31) */
${a} :is(.kh-s-ayat,.kh-s-penutup) .kh-sek-isi,${a} .kh-s-hitungMundur .kh-kepala{position:relative;background:radial-gradient(closest-side,rgba(255,252,246,.96),rgba(255,252,246,.86) 62%,rgba(255,252,246,0));box-shadow:none;border-radius:0}
${a} .kh-s-hitungMundur .kh-kepala{width:min(270px,100%);margin:0 auto;padding:22px 14px 20px}
${u2(a)}
${a}{--pg-kertas:${C.susu}}
${a} .pg-i{filter:drop-shadow(4px 8px 5px rgba(90,60,40,.2))}
${a}:not(.kh-terbuka) .pg-i{animation-play-state:paused!important}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:14px;height:20px;margin:0 auto 12px;background:${At(H$)} center/contain no-repeat}
${a} .ki-kayu{position:relative;width:min(210px,64%);aspect-ratio:4/5;height:auto!important;margin-top:22px;padding:9px;border-radius:4px!important;background:${l};box-shadow:0 14px 18px -12px rgba(60,40,20,.6);overflow:visible!important}
${a} .ki-kayu>.kh-foto-isi,${a} .ki-kayu>img{position:relative;width:100%;height:100%;border-radius:2px;overflow:hidden}
${a} .kh-acara-nama{font-family:${d.script};font-weight:400;font-size:34px}
${a} .kh-acara-tgl{font-size:11px;color:#E9C9CF!important}
/* K (ayat): papan kapur bertanggal tergantung di atas papan ayat */
${a} .kh-s-ayat{padding:262px ${zt}px 184px}
/* d200-a: paku di puncak tali papan kapur (papan tergantung di PAKU, bukan di udara) */
${Zi(a,"ayat-0")} .pg-i::after{content:'';position:absolute;left:50%;top:-5px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#D9B48A,#6E4A2E 68%);box-shadow:0 2px 2px rgba(60,40,20,.45)}
/* R (mempelai): jendela etalase berbingkai kayu + kaca pagi, kanopi bergaris di atasnya; tulisan di papan susu di balik kaca */
${a} .kh-s-mempelai{padding:196px ${zt}px 156px}
${a} .kh-s-mempelai .kh-sek-isi{padding:20px 14px 22px;border-radius:6px;border:10px solid ${C.kayu};background:linear-gradient(160deg,rgba(236,244,242,.96),rgba(250,244,236,.94) 55%,rgba(244,226,226,.94));box-shadow:inset 0 0 0 2px rgba(255,255,255,.7),0 0 0 1.5px ${C.kayuTua},0 18px 20px -14px rgba(60,40,20,.5)}
/* d198-a (juri kios 2): kanopi bergaris = bagian etalase, selebar bingkainya (+12 px tiap sisi) */
${a} .kh-s-mempelai .kh-sek-isi::before{content:'';position:absolute;left:-22px;right:-22px;top:-158px;height:150px;pointer-events:none;background:${Q("k167-kanopi")} 50% 100%/100% 100% no-repeat;filter:drop-shadow(0 8px 6px rgba(90,60,40,.25))}
${a} .ki-kop{position:relative;padding:18px 14px 16px;border-radius:16px;${s}}
${a} .kh-s-mempelai .kh-orang{position:relative;margin:22px 0 0;padding:6px 12px 20px;border-radius:16px;${s}}
${a} .kh-s-mempelai .kh-dan{position:relative;margin-top:18px}
/* P (acara): deret benda atas + bawah, tiap acara = papan menu kapur berbingkai kayu */
${a} .kh-s-acara{padding:204px ${zt}px 200px}
${a} .kh-acara-kartu{margin-top:16px;border:7px solid ${C.kayu};border-radius:8px}
/* O (hitung mundur): papan harga kapur besar, angka ditulis kapur di bidangnya */
${a} .kh-s-hitungMundur{padding:104px ${zt}px 132px}
${a} .kh-s-hitungMundur .kh-sek-isi{${p}}
${a} .tu-fb.tu-fb-penyela{width:min(196px,66%);max-width:none;margin:0 auto 26px;aspect-ratio:4/5;border-radius:4px;border:9px solid ${C.kayu};box-shadow:0 12px 16px -12px rgba(60,40,20,.55)}
${a} .ki-o{position:relative;width:${t.w}px;height:${r}px;margin:22px auto 0;background:${Q("k167-papan-kapur")} center/100% 100% no-repeat;filter:drop-shadow(4px 8px 5px rgba(90,60,40,.22))}
${a} .ki-o-tgl{position:absolute;left:${q(h+10)}px;top:${q(c+8)}px;width:${q(n[0]*t.w-h-14)}px;margin:0;text-align:left;font-family:${d.jost};font-size:11px;line-height:1.35;letter-spacing:.12em;text-transform:uppercase;color:#E9C9CF;text-shadow:${Ut}}
${a} .ki-o-tgl b{display:block;font-family:${Ue};font-style:italic;font-size:19px;font-weight:500;letter-spacing:0;text-transform:none;color:#F6F1E6}
${a} .ki-o .kh-hitung{position:absolute;left:${q(h+(g-t.kisi)/2)}px;top:${q(y+14)}px;width:${t.kisi}px;margin:0;grid-template-columns:1fr 1fr;gap:10px 8px}
${a} .ki-o .kh-hitung>div{padding:8px 0 6px;border:1.5px dashed rgba(246,241,230,.55);border-radius:10px;background:none;color:#F6F1E6;text-shadow:${Ut}}
${a} .ki-o .kh-hitung b{color:#F6F1E6}
${a} .ki-o .kh-hitung span{color:#E9C9CF}
/* T (cerita): kartu ucapan miring berselang, tiap kartu disemat pita merah muda (seperti diselip di buket) */
${a} .kh-s-cerita{padding:196px ${zt}px 88px}
${a} .kh-s-cerita .kh-sek-isi{${p}}
${u("cerita")}
${a} .kh-babak{position:relative;width:90%;margin-top:30px;padding:24px 16px 16px;text-align:left;border-radius:4px;background:${o};box-shadow:0 0 0 1.5px rgba(184,138,94,.4),0 12px 16px -12px rgba(90,60,40,.5);rotate:-2.4deg}
${a} .kh-babak:nth-of-type(2n){margin-left:auto;rotate:2deg}
${a} .kh-babak::before{content:'';position:absolute;left:50%;top:-9px;width:38px;height:16px;margin-left:-19px;border-radius:3px;background:linear-gradient(90deg,${C.pinkTua},#E8A6B4 50%,${C.pinkTua});box-shadow:0 2px 3px rgba(90,60,40,.25);pointer-events:none}
/* S (galeri): dua kolom cetak foto, tiang rak kayu tegak di tengah */
${a} .kh-s-galeri{padding:${wi+12+Jr}px ${zt}px 120px}
${a} .kh-s-galeri .kh-sek-isi{${p}}
${u("galeri")}
/* d200-a: papan judul digantung dua tali dari rak kepala; 1 foto = digantung dua tali dari papan judul */
${a} .kh-s-galeri .kh-kepala::before{content:'';position:absolute;left:0;right:0;top:-${Jr}px;height:${Jr}px;pointer-events:none;background:linear-gradient(#8A6A4A,#8A6A4A) 20% 0/2px 100% no-repeat,linear-gradient(#8A6A4A,#8A6A4A) 80% 0/2px 100% no-repeat}
${a} .kh-galeri:has(>.kh-bfoto:only-child){background:linear-gradient(#8A6A4A,#8A6A4A) 34% 0/2px 30px no-repeat,linear-gradient(#8A6A4A,#8A6A4A) 66% 0/2px 30px no-repeat}
${a} .kh-galeri{position:relative;display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:40px!important;row-gap:22px!important;padding:26px 0 0!important}
${a} .kh-galeri::before{content:'';position:absolute;left:50%;top:0;bottom:-34px;width:8px;margin-left:-4px;border-radius:3px;background:${l};box-shadow:2px 3px 4px rgba(60,40,20,.3);pointer-events:none}
${a} .kh-galeri:has(>.kh-bfoto:only-child)::before{display:none}
${a} .kh-galeri>.kh-bfoto{position:relative;width:auto!important;height:auto!important;aspect-ratio:3/4!important;margin:0!important;border-radius:3px!important;border:6px solid #FFFFFF;border-bottom-width:18px;box-shadow:0 12px 16px -12px rgba(60,40,20,.55);overflow:hidden!important;grid-column:auto!important;grid-row:auto!important}
${a} .kh-galeri>.kh-bfoto:nth-child(2n){margin-top:40px!important}
${a} .kh-galeri>.kh-bfoto:only-child{grid-column:1/-1!important;width:72%!important;margin:0 auto!important}
/* B (rsvp): bingkai kayu bergaris ganda, bingkai foto bersudut bunga = mahkota */
${a} .kh-s-rsvp{padding:196px ${zt}px 146px}
${a} .ki-berat{position:relative;width:${Ri.w}px;height:${it("ember-awan",Ri.ember)+12}px;margin:0 auto 22px;pointer-events:none;background-image:${["ember-tulip","ember-mawar","ember-awan"].map(T=>Q(`k167-${T}`)).join(",")},${rr};background-size:${Ri.ember}px auto,${Ri.ember+6}px auto,${Ri.ember}px auto,100% 20px;background-position:14% calc(100% - 11px),50% calc(100% - 11px),86% calc(100% - 11px),0 100%;background-repeat:no-repeat;filter:drop-shadow(3px 6px 4px rgba(90,60,40,.2))}
${a} .ki-ringan .ki-berat{display:none}
${a} .kh-s-rsvp .kh-sek-isi{padding:30px 20px 28px;border-radius:6px;box-shadow:0 0 0 2px ${C.kayu},0 0 0 7px ${o},0 0 0 9px ${C.kayuMuda},0 18px 20px -16px rgba(90,60,40,.45)}
/* K (amplop): buket = kepala section */
${a} .kh-s-amplop{padding:206px ${zt}px 140px}
${a} .kh-rek{border-radius:12px;box-shadow:inset 0 0 0 1.5px ${C.kayu}}
/* A (penutup): kembali ke depan toko sampul: tulisan di zona atas, toko + gerobak + kanopi di kaki section */
${a} .kh-s-penutup{min-height:var(--tu-layar,720px);padding:84px ${zt}px ${N0+22}px}
${a} .tu-fb.tu-fb-penutup{width:120px;height:150px;margin:0 auto 18px;border-radius:4px;border:7px solid ${C.kayu};transform:none}
`}const c2=["rsvp"],Ri={w:196,ember:52};function m2(a){return c2.includes(a)?i("div",{class:"ki-berat","data-benda":"","aria-hidden":"true"}):null}function b2(a){return Ya(a,"ki-berat","ki-ringan","ember-bunga")}const $2=4500,Ut="0 0 1px rgba(255,255,255,.6),0 0 6px rgba(255,255,255,.12)";function x2(a){const t=D0,e=U$,n=it("kanopi",ua.kanopi.w),r=it("papan-kapur",ua.papan.w),o=ir,s=nr,p=G$,l=W$.map(([y,T,H,V])=>`@keyframes ${y}-k{to{transform:translate3d(${H}px,0,0) scale(${T})}}
${a}.kh-membuka .${y}{animation:${y}-k ${V}s ${Lp} ${t.kamera.tunda}s both}`).join(`
`),u=ua.rakAtas.map((y,T)=>Bt(a,`.ki-rak-${T}`,y.n,{x:y.x,y:L0.rak-it(y.n,y.w),w:y.w},1)).join(`
`),h=C0,g=q(Se.x-h.x),c=q(Se.y-h.y);return`
${a} .ki-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:transparent;font-family:${d.jost};color:${C.tinta}}
${a} .ki-belakang,${a} .ki-depan{position:absolute;inset:0}
${a} .ki-belakang{z-index:0}
${a} .ki-depan{z-index:2}
/* kelompok kamera: kotak selebar kanvas, skala dari TITIK fokus (pusat bunga + seng ember tengah) */
${a} .ki-z{position:absolute;inset:0;transform-origin:${e.x}px ${e.y}px}
${Bt(a,".ki-toko","toko",ua.toko,0)}
/* cahaya pagi dari kiri atas (diam: kuota gerak hidup dipakai papan + kelopak) */
${a} .ki-cahaya{position:absolute;left:-120px;top:-60px;width:300px;height:620px;z-index:1;display:block;transform:rotate(-24deg);transform-origin:0 0;background:linear-gradient(90deg,rgba(255,248,232,0),rgba(255,248,232,.42) 45%,rgba(255,248,232,0));pointer-events:none}
${u}
${Bt(a,".ki-gerobak","gerobak",ua.gerobak,2)}
${a} .ki-gerobak{filter:drop-shadow(4px 10px 6px rgba(70,50,35,.28))}
/* kanopi: jendela potong (kotak kanopi + gerigi), naik saat digulung, isinya turun sejauh sama */
${a} .ki-potong{position:absolute;left:${ua.kanopi.x}px;top:${ua.kanopi.y}px;width:${ua.kanopi.w}px;height:${n}px;overflow:hidden;z-index:3;filter:drop-shadow(0 8px 6px rgba(90,50,55,.26))}
${a} .ki-kanopi-isi{position:absolute;inset:0}
${a} .ki-kanopi{left:0;top:0;width:100%;height:100%}
${a} .ki-kanopi .hv-i{${Me("kanopi")}}
/* gulungan: tumbuh dari tepi kaki kanopi (skala tegak), lalu naik bersama tepi potong (selalu menutup garis potong) */
${a} .ki-gulung{position:absolute;left:${ua.kanopi.x-6}px;width:${ua.kanopi.w+12}px;top:${ua.kanopi.y+n-24}px;height:30px;z-index:4;display:block;transform:scaleY(0);transform-origin:50% 100%}
${a} .ki-gulung svg{display:block;width:100%;height:100%}
/* batang penggulung kayu: menutup tepi atas kanopi yang lurus (bagian dari rupa, bukan potongan) */
${a} .ki-batang{position:absolute;left:-30px;right:-30px;top:${ua.batang.y}px;height:${ua.batang.h}px;z-index:5;display:block;border-radius:7px;background:linear-gradient(180deg,#D4AE82,#9A6B45 55%,#6E4A2E);box-shadow:0 4px 5px -2px rgba(60,40,25,.45)}
/* EMBER FOKUS: kotak = ukuran padan; diam = diskala turun ke dek gerobak (transform-origin 0 0) */
${a} .ki-fokus{position:absolute;left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px;z-index:1;display:block;${Me("ember-mawar")};background-size:100% 100%;background-repeat:no-repeat;transform-origin:0 0;transform:translate3d(${g}px,${c}px,0) scale(${Q$});pointer-events:none}
/* INTI ember fokus (juri d167 p1 butir 5): bunga + seng dipotong dari lukisan 1536 (bukan perbesaran berkas 720), opak,
   tepat di kotak pecahan yang sama: saat padan bagian inilah yang memenuhi layar */
${a} .ki-fokus-inti{position:absolute;left:${q(p[0]*100)}%;top:${q(p[1]*100)}%;width:${q((p[2]-p[0])*100)}%;height:${q((p[3]-p[1])*100)}%;display:block;${Me("ember-inti")};background-size:100% 100%;background-repeat:no-repeat}
${Bt(a,".ki-kiri",ua.kiri.n,{x:ua.kiri.x,y:wo(ua.kiri.n,ua.kiri.w),w:ua.kiri.w},1)}
${Bt(a,".ki-kanan",ua.kanan.n,{x:ua.kanan.x,y:wo(ua.kanan.n,ua.kanan.w),w:ua.kanan.w},1)}
${a} .ki-kiri,${a} .ki-kanan{filter:drop-shadow(3px 8px 5px rgba(60,50,45,.25))}
/* papan kapur bernama: tergantung dari kanopi (tali = bagian lukisan), berayun pelan (gerak hidup 1) */
${a} .ki-papan{position:absolute;left:${ua.papan.x}px;top:calc(${ua.papan.y}px - ${Xr} * ${X$});width:${ua.papan.w}px;height:${r}px;z-index:3;pointer-events:none}
${a} .ki-papan-h{position:absolute;inset:0;transform-origin:50% 0;--ay:1.3deg;animation:hv-ayun 4.6s ease-in-out infinite alternate}
${a} .ki-papan-gb{position:absolute;inset:0;display:block;${Me("papan-kapur")};background-size:100% 100%;filter:drop-shadow(0 10px 8px rgba(40,30,20,.35))}
/* bidang tulisan mulai DI BAWAH mawar sudut kanan atas (kotak mawar diukur skrip potong, juri d167 p1 butir 1) */
${a} .ki-papan-teks{position:absolute;left:${q(o[0]*100+3)}%;right:${q((1-o[2])*100+3)}%;top:${q(Math.max(o[1]*100+9,s[3]*100+1))}%;bottom:${q((1-o[3])*100+2)}%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#F6F1E6}
${a} .ki-label{font-size:12px;font-weight:600;line-height:1.35;letter-spacing:.16em;text-transform:uppercase;color:#E9C9CF;text-shadow:${Ut}}
${a} .ki-nama{margin-top:3px;font-family:${d.script};font-size:31px;line-height:1.04;white-space:nowrap;color:#FBF6EE;text-shadow:${Ut}}
/* nama yang tetap tidak muat di huruf terkecil: patah di SPASI saja, kata tidak pernah terbelah (B19) */
${a} .ki-papan .ki-nama.tu-patah{overflow-wrap:normal;word-break:keep-all;line-height:1.04}
${a} .ki-nama-2{margin-top:0}
${a} .ki-dan{font-family:${Ue};font-size:20px;font-style:italic;line-height:1;color:#E9C9CF;text-shadow:${Ut}}
${a} .ki-tgl{margin-top:6px;font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#CFE0C4;text-shadow:${Ut}}
${Bt(a,".ki-buket","buket",ua.buket,1)}
${Bt(a,".ki-penyiram","penyiram",ua.penyiram,1)}
${a} .ki-buket,${a} .ki-penyiram{filter:drop-shadow(4px 10px 6px rgba(60,45,35,.3))}
/* kelopak gugur: dua jalur SAMPING (kiri papan, kanan papan), di atas label Kepada; satu elemen = satu gerak */
${a} .ki-kel{position:absolute;display:block;overflow:hidden;pointer-events:none}
${a} .ki-kel svg{position:absolute;left:0;top:-300px;width:100%;height:900px;display:block}
${a} .ki-kel-ki{left:4px;top:110px;width:92px;height:330px;z-index:5}
${a} .ki-kel-ka{left:264px;top:110px;width:92px;height:330px;z-index:5}
@keyframes ki-gugur{to{transform:translate3d(0,300px,0)}}
${a} .ki-kel svg{animation:ki-gugur 11s linear infinite}
${a} .ki-kel-ka svg{animation-duration:13.4s}
/* label Kepada (kraft) + tombol */
${a} .ki-kepada{position:absolute;left:86px;right:86px;bottom:max(96px,calc(${Xr} + 86px));z-index:9;padding:8px 12px 8px 24px;border-radius:3px 16px 16px 3px;background:linear-gradient(180deg,#D8B88E,${C.kraft});box-shadow:0 12px 14px -10px rgba(60,40,20,.6);text-align:center;transform:rotate(-1.5deg)}
${a} .ki-kepada::before{content:'';position:absolute;left:9px;top:50%;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:${C.susu};box-shadow:inset 0 1px 2px rgba(0,0,0,.35)}
${a} .ki-kecil{font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#5E4127}
${a} .ki-tamu{margin-top:2px;font-family:${Ue};font-size:21px;font-weight:600;line-height:1.15;color:#3A2716}
${a} .ki-kepada .ki-tamu.tu-patah{font-size:${Y$}px!important;line-height:1.1;overflow-wrap:normal;word-break:keep-all}
${a} .ki-buka{position:absolute;left:50%;bottom:max(28px,calc(${Xr} + 20px));z-index:9;transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:999px;background:${C.pinkTua};color:#FFFFFF;font-family:${d.jost};font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 0 0 4px rgba(251,246,238,.75),0 10px 16px -10px rgba(60,30,40,.7)}
/* ---------------- BUKAAN babak 1: tulisan sampul pergi lebih dulu, kanopi digulung naik ke batang */
@keyframes ki-kartu-turun{to{transform:translate3d(0,320px,0) rotate(-8deg)}}
${a}.kh-membuka .ki-kepada{animation:ki-kartu-turun ${t.kartu.lama}s cubic-bezier(.55,0,.75,.4) ${t.kartu.tunda}s both}
@keyframes ki-tombol-turun{to{transform:translate3d(-50%,240px,0)}}
${a}.kh-membuka .ki-buka{pointer-events:none;animation:ki-tombol-turun ${t.tombol.lama}s cubic-bezier(.55,0,.75,.4) ${t.tombol.tunda}s both}
@keyframes ki-papan-pergi{to{transform:translate3d(0,-${t.papan.jarak}px,0)}}
${a}.kh-membuka .ki-papan{animation:ki-papan-pergi ${t.papan.lama}s cubic-bezier(.55,0,.7,.45) ${t.papan.tunda}s both}
/* gerak hidup dijeda selama bukaan (B9) */
${a}.kh-membuka :is(.ki-papan-h,.ki-kel svg){animation-play-state:paused}
@keyframes ki-tumbuh{to{transform:scaleY(1)}}
/* gulungan MENGEKOR tepi potong 0,04 dtk (lintasan + kurva sama, tertinggal <= 13 px di bawah tepi, masih menutupnya karena
   gulungan menjulur 24 px di atas tepi): akhir animasinya tidak jatuh di bingkai yang sama dengan potong + isi (B6) */
@keyframes ki-gulung-naik{to{translate:0 -${t.gulung.jarak}px}}
${a}.kh-membuka .ki-gulung{animation:ki-tumbuh ${t.tumbuh.lama}s cubic-bezier(.3,.7,.4,1) ${t.tumbuh.tunda}s both,ki-gulung-naik ${t.gulung.lama}s cubic-bezier(.45,0,.3,1) ${q(t.gulung.tunda+.04)}s both}
@keyframes ki-potong-naik{to{transform:translate3d(0,-${t.gulung.jarak}px,0)}}
@keyframes ki-isi-turun{to{transform:translate3d(0,${t.gulung.jarak}px,0)}}
${a}.kh-membuka .ki-potong{animation:ki-potong-naik ${t.gulung.lama}s cubic-bezier(.45,0,.3,1) ${t.gulung.tunda}s both}
${a}.kh-membuka .ki-kanopi-isi{animation:ki-isi-turun ${t.gulung.lama}s cubic-bezier(.45,0,.3,1) ${t.gulung.tunda}s both}
/* ---------------- babak 2: kamera MAJU ke ember mawar tengah, laju skala per kelompok */
${l}
@keyframes ki-fokus-k{to{transform:translate3d(0,0,0) scale(1)}}
@keyframes ki-fokus-turun{to{translate:0 ${t.turun.jarak}px;scale:1.12}}
${a}.kh-membuka .ki-fokus{animation:ki-fokus-k ${q(t.padan-t.kamera.tunda)}s ${Lp} ${t.kamera.tunda}s both,ki-fokus-turun ${t.turun.lama}s cubic-bezier(.4,.12,.6,1) ${t.padan}s both}
/* ---------------- babak 3: POTONG PADAN. Ember fokus menutup seluruh kanvas: dunia sampul disembunyikan (visibility,
   tidak pernah pudar), sampul tembus ke halaman 1 yang sudah datang di baliknya */
@keyframes ki-tutup{to{visibility:hidden}}
${a}.kh-membuka .ki-belakang{animation:ki-tutup ${t.padan}s step-end 0s both}
${a}.kh-membuka .ki-depan{animation:ki-tutup ${t.tutupDepan}s step-end 0s both}`}function f2(a){const t=D0,e=T0,n=ir,r=nr,o=e2,s=it("bingkai",o.w),p=it("papan-kapur",Bn.w),l=Hn.map((c,y)=>`${a} .ki-h-rak-${y}{left:-40px;width:440px;top:${c.y-3}px;height:22px;z-index:0;--px:${c.px}px}
${a} .ki-h-rak-${y} .hv-i{background:${rr}}`).join(`
`),u=_0.map((c,y)=>{const T=it(c.n,c.w);return`${Bt(a,`.ki-h-e${y}`,c.n,{x:c.x,y:Hn[c.rak].y-T+8,w:c.w},1)}
${a} .ki-h-e${y}{--px:${Hn[c.rak].px}px}`}).join(`
`),h=[0,1,2].map(c=>`${a}.kh-membuka .ki-hero-nama .hv-k${c+1}{animation:ki-kata-naik ${t.kata.lama}s cubic-bezier(.22,.61,.36,1) ${q(t.kata.tunda+c*t.kata.selang)}s backwards}`).join(`
`),g={x:180,y:300};return`
/* HALAMAN PERTAMA: ubin badan menerus (latar transparan), panggung kanvas 360x720 berskala + berpusat SAMA dengan
   sampul (pusat LAYAR saat dibuka), jadi potong padan jatuh di kanvas yang sama */
${a} .ki-hero{background:transparent;color:${C.tinta};overflow:clip;isolation:isolate}
${a} .ki-pg{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));z-index:1}
${a} .ki-h-dinding{position:absolute;inset:0;z-index:0;transform-origin:${g.x}px ${g.y}px}
${l}
${u}
${a} .ki-h-e0,${a} .ki-h-e3,${a} .ki-h-e4,${a} .ki-h-e5{filter:drop-shadow(3px 8px 5px rgba(60,50,45,.22))}
/* bingkai: foto lapis BAWAH (lubang 0), tubuh bingkai lapis ATAS (1); kotak lubang = lubang tembus berkas */
${a} .ki-h-bingkai{position:absolute;left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${s}px;z-index:2;transform-origin:50% 50%;filter:drop-shadow(0 14px 12px rgba(60,40,20,.32))}
${a} .ki-h-bingkai-px{inset:0;--px:${o.px}px}
${a} .ki-h-lubang{position:absolute;left:${q(e[0]*100)}%;top:${q(e[1]*100)}%;right:${q((1-e[2])*100)}%;bottom:${q((1-e[3])*100)}%;z-index:0;overflow:hidden;background:${C.pinkMuda}}
${a} .ki-h-foto-w{position:absolute;inset:0}
${a} .ki-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;display:block}
${a} .ki-polos{background:linear-gradient(180deg,${C.pinkMuda},${C.pink})}
${a} .ki-h-bingkai-gb{position:absolute;inset:0;z-index:1;display:block;${Me("bingkai")};background-size:100% 100%}
/* papan kapur halaman 1: tali di balik kaki bingkai, nama + tanggal kapur */
${a} .ki-h-papan{position:absolute;left:${Bn.x}px;top:${Bn.y}px;width:${Bn.w}px;height:${p}px;z-index:1}
${a} .ki-h-papan-h{position:absolute;inset:0;transform-origin:50% 0;--ay:.9deg;animation:hv-ayun 5.4s ease-in-out infinite alternate}
${a} .ki-h-papan-gb{position:absolute;inset:0;display:block;${Me("papan-kapur")};background-size:100% 100%;filter:drop-shadow(0 12px 10px rgba(40,30,20,.35))}
/* bidang tulisan = dari bawah mawar sampai kaki bidang (juri d167 p1 butir 4: dulu 36% atas, separuh bawah hitam polos);
   baris disebar rata (papan menu kapur), jadi tulisan mengisi tinggi bidang di data panjang maupun pendek */
${a} .ki-h-papan-teks{position:absolute;left:${q(n[0]*100+4)}%;right:${q((1-n[2])*100+4)}%;top:${q(r[3]*100+2)}%;bottom:${q((1-n[3])*100+3)}%;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center}
${a} .ki-h-coret{position:absolute;left:${q(n[0]*100+6)}%;top:${q(n[1]*100+2)}%;width:${q((r[0]-n[0])*100-12)}%;height:${q((r[3]-n[1])*100-3)}%;display:block}
${a} .ki-h-coret svg{display:block;width:100%;height:100%}
${a} .ki-hero-nama{font-family:${d.script};font-size:28px;line-height:1.06;white-space:nowrap;color:#FBF6EE;text-shadow:${Ut}}
/* nama bertumpuk a / & / b; patah hanya di spasi (kata tidak pernah terbelah) */
${a} .ki-hero-nama .hv-kata{display:block}
${a} .ki-hero-nama.tu-patah,${a} .ki-hero-nama.tu-patah *{overflow-wrap:normal;word-break:keep-all}
${a} .ki-h-dan{font-family:${Ue};font-style:italic;font-size:.62em;line-height:1.2;color:#E9C9CF}
${a} .ki-hero-tgl{font-size:14px;font-weight:600;line-height:1.2;white-space:nowrap;color:#CFE0C4;text-shadow:${Ut}}
${a} .ki-hero-acara{font-size:14px;font-weight:600;line-height:1.25;letter-spacing:.04em;white-space:nowrap;color:#F6F1E6;text-shadow:${Ut}}
${a} .ki-hero-acara b{margin-left:.5em;font-weight:600;color:#E9C9CF}
${a} :is(.ki-hero-tgl,.ki-hero-acara).tu-patah{overflow-wrap:normal;word-break:keep-all}
${a} .ki-tirai{overflow:clip;overflow-clip-margin:12px}
${Bt(a,".ki-h-kanopi","kanopi",Cp,3)}
${a} .ki-h-kanopi{--px:${Cp.px}px;filter:drop-shadow(0 8px 6px rgba(90,50,55,.28))}
${a} .ki-h-kaki{position:absolute;inset:0;z-index:4;transform-origin:${g.x}px 720px}
${Bt(a,".ki-h-buket","buket",Wr.buket,0)}
${Bt(a,".ki-h-penyiram","penyiram",Wr.penyiram,0)}
${a} .ki-h-buket,${a} .ki-h-penyiram{--px:${Wr.px}px;filter:drop-shadow(4px 10px 6px rgba(60,45,35,.3))}
${a} .ki-h-kel-ki{left:0;top:150px;width:80px;height:380px;z-index:5}
${a} .ki-h-kel-ka{left:280px;top:150px;width:80px;height:380px;z-index:5}
/* sebelum diketuk: dunia halaman 1 tersembunyi di balik sampul (tidak dilukis) */
${a}:not(.kh-membuka):not(.kh-terbuka) .ki-pg{visibility:hidden}
/* gerak hidup halaman 1 DIJEDA sampai ritual selesai (B9/B14: getAnimations saat sampul diam <= 4) */
${a}:not(.kh-terbuka) .ki-hero :is(.ki-h-papan-h,.ki-kel svg){animation-play-state:paused}
/* babak 3: halaman 1 DATANG dengan laju per lapis (sudah bergerak di balik ember fokus sebelum padan) */
@keyframes ki-h-dinding-d{from{transform:scale(.84)}}
${a}.kh-membuka .ki-h-dinding{animation:ki-h-dinding-d 1.06s cubic-bezier(.2,.6,.35,1) ${t.datang.tunda}s backwards}
@keyframes ki-h-bingkai-d{from{transform:translate3d(0,46px,0) scale(.7)}}
${a}.kh-membuka .ki-h-bingkai{animation:ki-h-bingkai-d 1.16s cubic-bezier(.2,.6,.35,1) ${t.datang.tunda}s backwards}
@keyframes ki-h-kanopi-d{from{transform:translate3d(0,-210px,0)}}
${a}.kh-membuka .ki-h-kanopi{animation:ki-h-kanopi-d 1.02s cubic-bezier(.22,.61,.36,1) ${q(t.datang.tunda+.1)}s backwards}
@keyframes ki-h-kaki-d{from{transform:translate3d(0,240px,0) scale(1.2)}}
${a}.kh-membuka .ki-h-kaki{animation:ki-h-kaki-d 1.1s cubic-bezier(.2,.6,.35,1) ${q(t.datang.tunda+.16)}s backwards}
/* foto MENETAP di lubang: perbesaran awal >= 1 + 2 x geser, jadi tepi foto selalu di luar lubang (tidak pernah polos) */
${a} .ki-h-foto-w{transform-origin:50% 50%}
@keyframes ki-foto-tetap{from{transform:scale(${t.foto.skala}) translate3d(0,${t.foto.geser}%,0)}}
${a}.kh-membuka .ki-h-foto-w{animation:ki-foto-tetap ${t.foto.lama}s cubic-bezier(.22,.61,.36,1) ${t.foto.tunda}s backwards}
/* papan nama naik dari BAWAH (tali masuk ke balik kaki bingkai di akhir), tanpa lewat di atas bingkai */
@keyframes ki-h-papan-naik{from{transform:translate3d(0,${t.hPapan.jarak}px,0)}}
${a}.kh-membuka .ki-h-papan{animation:ki-h-papan-naik ${t.hPapan.lama}s cubic-bezier(.22,.61,.36,1) ${t.hPapan.tunda}s backwards}
@keyframes ki-kata-naik{from{transform:translate3d(0,48px,0)}}
${h}
@keyframes ki-tgl-naik{from{transform:translate3d(0,36px,0)}}
${a}.kh-membuka .ki-hero-tgl{animation:ki-tgl-naik ${t.tgl.lama}s cubic-bezier(.22,.61,.36,1) ${t.tgl.tunda}s backwards}
${[0,1].map(c=>`${a}.kh-membuka .ki-ha${c}{animation:ki-tgl-naik ${t.acara.lama}s cubic-bezier(.22,.61,.36,1) ${q(t.acara.tunda+c*t.acara.selang)}s backwards}`).join(`
`)}
${ji(a,".ki-hero")}
${a} .ki-hero{view-timeline-name:--ki-hero}
@supports (animation-timeline:view()){${a} .ki-hero .hv-pxi{animation-timeline:--ki-hero}}`}function y2(){const a=I$;return Aa(a)+Fa(a)+Qe(a)+en(a,{latar:`${Q("k167-ubin")} 0 0/256px 256px repeat,${C.susu}`,teks:C.tinta,lembut:C.pinkTua,aksen:C.pinkTua,diAksen:"#FFFFFF",kartu:`linear-gradient(180deg,${C.kapur2},${C.kapur})`,kartuTeks:"#F6F1E6",garis:C.kayu,input:"#FFFFFF",display:Ue,script:Ue})+x2(a)+f2(a)+`
${g2(a)}
@media (prefers-reduced-motion:reduce){${a} .ki-sampul *,${a} .ki-hero *{animation:none!important}}
`}const w2={tema:J$,idAkar:"floralKios",aw:"ki",durasiBuka:$2,kamus:fa(),adegan:"senja",bingkai:t2,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:y2,sampul:a2,hero:r2,tirai:a=>m2(a),ganti:{mempelai:(a,t,e)=>k2(e()),hitungMundur:(a,t,e)=>h2(e(),t)},sesudah:(a,t)=>{b2(a),Oe(a,t,".ki-hero");for(const e of a.querySelectorAll(".tu-isi>[data-bagian]"))Dp[e.dataset.bagian??""]&&(e.dataset.pola=Dp[e.dataset.bagian??""]);for(const e of a.querySelectorAll(".tu-isi>[data-bagian=cerita] .kh-babak,.tu-isi>[data-bagian=galeri] .kh-galeri"))e.setAttribute("data-benda-ps","");Ot(a,or,t),rd(a,P0),d2(a,t)}},A={malam:"#0B1124",malam2:"#141C38",beludru:"#1C2752",beludru2:"#2A3A74",beludruTua:"#0E1638",emas:"#D4AF62",emasMuda:"#F2DA9E",emasTua:"#8C6B2C",mutiara:"#F3EEE4",mutiara2:"#D8D0C2",tinta:"#18203A"},ce=a=>`<linearGradient id="${a}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${A.emasMuda}"/><stop offset=".45" stop-color="${A.emas}"/><stop offset="1" stop-color="${A.emasTua}"/></linearGradient>`;function qn(a,t,e,n,r,o){let s="";for(let p=0;p<=r;p+=1){const l=a+(e-a)*p/r,u=t+(n-t)*p/r;s+=`<circle cx="${k(l)}" cy="${k(u)}" r="${o}" fill="${A.mutiara}"/><circle cx="${k(l-o*.35)}" cy="${k(u-o*.35)}" r="${k(o*.38)}" fill="#FFFFFF"/>`}return s}const Ze=(a,t,e)=>`M${k(a)} ${k(t)}C${k(a-e*.2)} ${k(t-e*.3)} ${k(a-e*.6)} ${k(t-e*.28)} ${k(a-e*.62)} ${k(t)}C${k(a-e*.64)} ${k(t+e*.2)} ${k(a-e*.4)} ${k(t+e*.22)} ${k(a-e*.36)} ${k(t+e*.06)}M${k(a)} ${k(t)}C${k(a+e*.2)} ${k(t-e*.3)} ${k(a+e*.6)} ${k(t-e*.28)} ${k(a+e*.62)} ${k(t)}C${k(a+e*.64)} ${k(t+e*.2)} ${k(a+e*.4)} ${k(t+e*.22)} ${k(a+e*.36)} ${k(t+e*.06)}`;function sr(a,t,e,n,r){const o=ge(r);let s="";for(let p=0;p<Math.round(e*n/90);p+=1){const l=a+o()*e,u=t+o()*n;s+=`M${k(l)} ${k(u)}l${k(1.6+o())} ${k(-1.4-o())}`}return`<path d="${s}" stroke="#7F93D6" stroke-opacity=".22" stroke-width=".7" fill="none"/>`}const Tn=(a,t,e,n,r)=>`<path d="M${a} ${t}h${16*e}l${-4*e} ${5*n}h${-7*e}v${7*n}l${-5*e} ${4*n}Z" fill="url(#${r})"/><path d="M${a+2*e} ${t+2*n}h${11*e}" stroke="#FFF4D2" stroke-opacity=".8" stroke-width=".9"/><circle cx="${a+5*e}" cy="${t+5*n}" r="1.4" fill="${A.emasTua}"/>`,v2=(()=>{let a="";const t=ge(83);for(let n=0;n<46;n+=1)a+=`<circle cx="${k(84+t()*92)}" cy="${k(44+t()*22)}" r=".9"/>`;let e="";for(let n=86;n<=174;n+=4)e+=`<path d="M${n} 72V${76+n/4%3}"/>`;return`<svg viewBox="0 0 260 130" aria-hidden="true"><defs>${ce("mue")}<linearGradient id="mub" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${A.beludru2}"/><stop offset=".55" stop-color="${A.beludru}"/><stop offset="1" stop-color="${A.beludruTua}"/></linearGradient><radialGradient id="mus" cx="40%" cy="20%" r="70%"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".16"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></radialGradient><linearGradient id="mucy" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7A5A26"/><stop offset=".3" stop-color="#F6DFA4"/><stop offset=".55" stop-color="${A.emas}"/><stop offset="1" stop-color="#5E4318"/></linearGradient><linearGradient id="mukc" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".28"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".7" stop-color="#FFFFFF" stop-opacity=".08"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs>
<ellipse cx="130" cy="126" rx="124" ry="5" fill="#000" fill-opacity=".45"/>
<g fill="url(#mue)"><circle cx="28" cy="116" r="9"/><circle cx="232" cy="116" r="9"/></g><g fill="${A.emasMuda}"><circle cx="25" cy="113" r="3"/><circle cx="229" cy="113" r="3"/></g>
<rect x="14" y="0" width="232" height="112" rx="4" fill="url(#mub)"/>${sr(14,0,232,112,5)}<rect x="14" y="0" width="232" height="112" rx="4" fill="url(#mus)"/>
<rect x="14" y="0" width="232" height="8" fill="url(#mue)"/><rect x="14" y="100" width="232" height="12" rx="3" fill="url(#mue)"/>
<rect x="72" y="30" width="116" height="56" rx="6" fill="#0A0F22"/>
<rect x="80" y="40" width="100" height="30" rx="15" fill="url(#mucy)"/><g fill="#5E4318">${a}</g>
<rect x="76" y="70" width="108" height="4" fill="#B9C2D6"/><g stroke="#D9DEEA" stroke-width="1.6">${e}</g>
<rect x="72" y="30" width="116" height="56" rx="6" fill="url(#mukc)"/>
<rect x="68" y="26" width="124" height="64" rx="8" fill="none" stroke="url(#mue)" stroke-width="3.4"/>
<path d="${Ze(42,58,34)}${Ze(218,58,34)}" fill="none" stroke="${A.emas}" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/>
${Tn(18,12,1,1,"mue")}${Tn(242,12,-1,1,"mue")}${Tn(18,96,1,-1,"mue")}${Tn(242,96,-1,-1,"mue")}
${qn(22,104,238,104,26,2.2)}
<path d="M14 2H246" stroke="#FFF4D2" stroke-width="1.2"/>
</svg>`})(),A2=`<svg viewBox="0 0 260 90" aria-hidden="true"><defs>${ce("mut")}<linearGradient id="mua" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${A.beludruTua}"/><stop offset="1" stop-color="${A.beludru2}"/></linearGradient><radialGradient id="mus2" cx="50%" cy="10%" r="80%"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".3"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></radialGradient><linearGradient id="mukt" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#3B4C86"/><stop offset=".5" stop-color="#1A2350"/><stop offset="1" stop-color="#2B3970"/></linearGradient></defs>
<path d="M30 8H230L252 72H8Z" fill="url(#mua)"/>${sr(10,8,240,64,9)}<path d="M30 8H230L252 72H8Z" fill="url(#mus2)"/>
<path d="M30 8H230L252 72H8Z" fill="none" stroke="url(#mut)" stroke-width="3"/>
<path d="M44 16H216L232 64H28Z" fill="none" stroke="${A.emas}" stroke-opacity=".6" stroke-width="1"/>
<path d="M84 22H176L186 56H74Z" fill="url(#mukt)"/>
<g fill="#0B1124" fill-opacity=".85"><path d="M124 52Q122 44 118 40H123L124 34Q126 31 128 34L127 40Q130 44 129 52Z"/><circle cx="125.5" cy="30.5" r="2.2"/><path d="M131 52L132 40H136L137 52Z"/><circle cx="134" cy="36" r="2"/></g>
<path d="M90 24L110 24L100 54H80Z" fill="#FFFFFF" fill-opacity=".14"/>
<path d="M84 22H176L186 56H74Z" fill="none" stroke="url(#mut)" stroke-width="2.6"/>
${qn(84,18,176,18,14,1.6)}
<rect x="4" y="70" width="252" height="20" rx="3" fill="${A.beludru}"/><rect x="4" y="70" width="252" height="4" fill="url(#mut)"/><rect x="4" y="86" width="252" height="4" fill="url(#mut)"/>
${qn(12,80,248,80,30,2)}
<path d="M30 8H230" stroke="#FFF4D2" stroke-opacity=".7" stroke-width="1.2"/>
</svg>`,j2=`<svg viewBox="0 0 260 90" aria-hidden="true"><defs>${ce("mur")}</defs><path d="M30 8H230L252 72H8Z" fill="${A.malam}"/><path d="M38 14H222L240 66H20Z" fill="#26356B"/><path d="M38 14H222L230 36H30Z" fill="${A.malam}" fill-opacity=".6"/><ellipse cx="130" cy="50" rx="40" ry="11" fill="url(#mur)"/><ellipse cx="130" cy="48" rx="34" ry="8" fill="${A.emasMuda}"/><rect x="4" y="70" width="252" height="20" rx="3" fill="${A.beludru}"/><rect x="4" y="70" width="252" height="4" fill="url(#mur)"/><rect x="4" y="86" width="252" height="4" fill="url(#mur)"/></svg>`,M2=`<svg viewBox="0 0 236 200" aria-hidden="true"><defs>${ce("mud")}<linearGradient id="mum" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#C9D3E6"/><stop offset=".45" stop-color="#6E7FA8"/><stop offset=".55" stop-color="#8E9DC2"/><stop offset="1" stop-color="#3E4C78"/></linearGradient></defs>
<path d="M6 196L18 6H218L230 196Z" fill="${A.beludru}"/><path d="M6 196L18 6H218L230 196Z" fill="none" stroke="url(#mud)" stroke-width="3"/>
<path d="M22 188L32 18H204L214 188Z" fill="#24336A"/>
<ellipse cx="118" cy="100" rx="62" ry="72" fill="url(#mud)"/><ellipse cx="118" cy="100" rx="54" ry="64" fill="url(#mum)"/>
<path d="M84 60Q100 44 124 42" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/>
${(()=>{let a="";for(let t=0;t<24;t+=1){const e=t*Math.PI/12;a+=`<circle cx="${k(118+Math.cos(e)*62)}" cy="${k(100+Math.sin(e)*72)}" r="2.4" fill="${A.mutiara}"/>`}return a})()}
<path d="${Ze(118,20,40)}${Ze(118,182,40)}" fill="none" stroke="${A.emas}" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,Xo=`<svg viewBox="0 0 90 140" aria-hidden="true"><defs>${ce("mup")}<linearGradient id="mug" x1="0" x2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="${A.mutiara}"/><stop offset="1" stop-color="#A9A6BE"/></linearGradient><linearGradient id="mujs" x1="0" x2="1"><stop offset="0" stop-color="#4A5DA6"/><stop offset=".45" stop-color="${A.beludru}"/><stop offset="1" stop-color="#0B1230"/></linearGradient><radialGradient id="muk2" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#FFF6EC"/><stop offset="1" stop-color="#DDC6AE"/></radialGradient></defs>
<path d="M45 138V118" stroke="url(#mup)" stroke-width="4"/>
<ellipse cx="45" cy="121" rx="34" ry="7.4" fill="url(#mup)"/><ellipse cx="45" cy="119" rx="29" ry="5" fill="${A.emasMuda}"/><ellipse cx="45" cy="119" rx="29" ry="5" fill="none" stroke="${A.emasTua}" stroke-width=".8" stroke-dasharray="2 2"/>
<path d="M30 66Q24 84 20 92Q12 102 8 116Q26 122 48 116Q44 100 40 92Q37 82 36 66Z" fill="url(#mug)"/>
<path d="M20 92Q30 96 41 92M14 104Q30 110 46 104" stroke="#B4AEC6" stroke-width="1.1" fill="none"/>
<path d="M8 116Q12 112 16 116Q20 112 24 116Q28 112 32 116Q36 112 40 116Q44 112 48 116" stroke="${A.emas}" stroke-width="1" fill="none"/>
<path d="M26 70Q20 90 12 112" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M28 46Q33 42 38 46L39 68H27Z" fill="url(#mug)"/><path d="M27 60Q33 63 39 60" stroke="${A.emas}" stroke-width="1.6" fill="none"/>
<path d="M31.2 36H35.2V44H31.2Z" fill="#EFDCC8"/>
<ellipse cx="33.4" cy="30" rx="6.8" ry="7.6" fill="url(#muk2)"/>
<path d="M26.4 29Q26.8 20 33.8 20.6Q40.6 21.4 40.2 28Q37 24 32.6 24.6Q28.6 25.4 26.4 29Z" fill="#8A6A48"/><circle cx="27.6" cy="23.4" r="4" fill="#8A6A48"/><circle cx="27.2" cy="22.8" r="1.2" fill="${A.mutiara}"/>
<path d="M38 48Q46 44 52 47" stroke="#F3E3D2" stroke-width="2.8" fill="none" stroke-linecap="round"/>
<path d="M29 48Q22 40 24 28" stroke="#F3E3D2" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<path d="M54 66H64L65 116H59.6L59 90L57 116H51.4Z" fill="url(#mujs)"/>
<path d="M51 40Q58 35 66 40L67 70L63 80L60 70H51Z" fill="url(#mujs)"/>
<path d="M57.6 40L59 54L60.4 40Z" fill="${A.mutiara}"/><path d="M57.8 41L59 44.4L60.2 41Z" fill="#8E2E38"/>
<path d="M52 42Q54 56 53 68" stroke="#6E80C8" stroke-width="1.4" fill="none"/>
<path d="M57 33H61V40H57Z" fill="#E9D3BE"/>
<ellipse cx="59" cy="27" rx="6.8" ry="7.6" fill="url(#muk2)"/>
<path d="M52.2 26Q53.6 17.4 59.6 18Q66.2 18.8 65.8 26Q62 21.8 57.4 23Q54.4 23.8 52.2 26Z" fill="#2A2420"/>
<path d="M51 44Q42 36 38 26" stroke="url(#mujs)" stroke-width="4.2" fill="none" stroke-linecap="round"/><circle cx="37" cy="24" r="3" fill="#F3E3D2"/><circle cx="25" cy="27" r="2.6" fill="#F3E3D2"/>
<path d="M66 44Q72 52 69 62" stroke="url(#mujs)" stroke-width="4.2" fill="none" stroke-linecap="round"/>
</svg>`,H0=`<svg viewBox="0 0 60 60" aria-hidden="true"><defs>${ce("muk")}</defs><rect x="0" y="27" width="22" height="6" rx="2" fill="url(#muk)"/><path d="M22 30C22 14 36 8 46 14C54 19 50 30 38 30C50 30 54 41 46 46C36 52 22 46 22 30Z" fill="url(#muk)"/><path d="M28 30C30 20 38 17 43 20M28 30C30 40 38 43 43 40" stroke="${A.emasTua}" stroke-width="1.6" fill="none"/><circle cx="22" cy="30" r="4" fill="${A.emasMuda}"/></svg>`,ar=`<svg viewBox="0 0 24 32" aria-hidden="true"><path d="M8 4V24M20 2V22M8 4L20 2V7L8 9Z" stroke="${A.emasMuda}" stroke-width="2" fill="${A.emasMuda}"/><ellipse cx="5" cy="25" rx="5" ry="4" fill="${A.emasMuda}"/><ellipse cx="17" cy="23" rx="5" ry="4" fill="${A.emasMuda}"/></svg>`,z2=(()=>{let a="";for(let e=2;e<360;e+=6)a+=`<path d="M${e} 150v12" />`;let t="";for(let e=0;e<=14;e+=1){const n=258+e*6.4,r=40+Math.sin(e/2.2)*6+e*1.6;t+=`<circle cx="${k(n)}" cy="${k(r)}" r="2.6" fill="${A.mutiara}"/><circle cx="${k(n-.8)}" cy="${k(r-.8)}" r=".9" fill="#FFFFFF"/>`}return`<svg viewBox="0 0 360 200" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mumj" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#24306A"/><stop offset=".75" stop-color="#141D45"/><stop offset="1" stop-color="${A.malam}"/></linearGradient><radialGradient id="mumj2" cx="50%" cy="8%" r="55%"><stop offset="0" stop-color="#FFD98A" stop-opacity=".36"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>${ce("mumje")}</defs>
<rect width="360" height="150" fill="url(#mumj)"/>${sr(0,0,360,150,41)}<rect width="360" height="150" fill="url(#mumj2)"/>
<rect x="0" y="146" width="360" height="5" fill="url(#mumje)"/><g stroke="${A.emas}" stroke-width="2" stroke-linecap="round">${a}</g>
<rect x="0" y="162" width="360" height="38" fill="${A.malam}"/>
<rect width="360" height="2" fill="#FFE7B0" fill-opacity=".35"/>
<g transform="translate(4 70) scale(1.6)"><path d="M0 14Q14 4 30 10" stroke="#3F5E3F" stroke-width="2" fill="none"/><path d="M8 10Q12 2 20 6Q14 10 8 10Z" fill="#46603A"/><path d="M14 9Q18 15 24 12Q20 8 14 9Z" fill="#5E7A52"/><circle cx="32" cy="10" r="9" fill="#4A1219"/><ellipse cx="29" cy="7" rx="6" ry="5" fill="#6B1D28"/><ellipse cx="35" cy="7" rx="6" ry="5" fill="#6B1D28"/><path d="M24 9Q28 18 32 18Q37 18 40 9Q32 14 24 9Z" fill="#8E2E38"/><ellipse cx="32" cy="8.4" rx="3.6" ry="2.6" fill="#3A0D16"/><path d="M26 11Q28 14 31 13" stroke="#E07A88" stroke-width="1" fill="none"/></g>
${t}</svg>`})(),F2=(()=>{const a=ge(37);let t="";for(let e=0;e<26;e+=1)t+=`<circle cx="${k(110+a()*140)}" cy="${k(90+a()*310)}" r="${k(.6+a()*1.1)}"/>`;return`<svg viewBox="0 0 360 420" aria-hidden="true"><defs><linearGradient id="mukr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFC85A" stop-opacity="0"/><stop offset=".3" stop-color="#FFC85A" stop-opacity=".42"/><stop offset=".8" stop-color="#FFC85A" stop-opacity=".2"/><stop offset="1" stop-color="#F2DA9E" stop-opacity="0"/></linearGradient></defs><path d="M156 0H204L330 420H30Z" fill="url(#mukr)"/><g fill="#FFE2A0" fill-opacity=".75">${t}</g></svg>`})(),E2=(()=>{let a="";for(let t=0;t<36;t+=1){const e=t*Math.PI/18;a+=`<circle cx="${k(140+Math.cos(e)*124)}" cy="${k(176+Math.sin(e)*158)}" r="3" fill="${A.mutiara}"/>`}return`<svg viewBox="0 0 280 360" preserveAspectRatio="none" aria-hidden="true"><defs>${ce("muc")}</defs><path d="M140 6C222 6 272 82 272 176C272 274 222 346 140 346C58 346 8 274 8 176C8 82 58 6 140 6ZM140 30C76 30 32 92 32 176C32 260 76 322 140 322C204 322 248 260 248 176C248 92 204 30 140 30Z" fill="url(#muc)" fill-rule="evenodd"/>${a}<path d="${Ze(140,12,70)}" fill="none" stroke="${A.emasMuda}" stroke-width="2.4" stroke-linecap="round"/><path d="${Ze(140,350,60)}" fill="none" stroke="${A.emasMuda}" stroke-width="2.2" stroke-linecap="round"/></svg>`})(),B2=(()=>{let a="";for(let t=0;t<=40;t+=1){const e=t*9,n=20+Math.sin(t/40*Math.PI)*26;a+=`<circle cx="${e}" cy="${k(n)}" r="3.4" fill="${A.mutiara}"/><circle cx="${k(e-1.1)}" cy="${k(n-1.1)}" r="1.2" fill="#FFFFFF"/>`}return`<svg viewBox="0 0 360 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12H360" stroke="${A.emas}" stroke-width="1.4"/>${a}<path d="${Ze(180,12,40)}" fill="none" stroke="${A.emas}" stroke-width="1.6"/></svg>`})(),T2=`<svg viewBox="0 0 44 44"><defs><radialGradient id="muq" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#3A4C8E"/><stop offset="1" stop-color="#1A2452"/></radialGradient></defs><path d="M22 0L44 22L22 44L0 22Z" fill="url(#muq)"/><path d="M0 0H22L0 22ZM44 0H22L44 22ZM0 44H22L0 22ZM44 44H22L44 22Z" fill="#16204A"/><path d="M22 0L44 22L22 44L0 22Z" fill="none" stroke="#0C1330" stroke-width="1.4"/><path d="M4 21L21 4" stroke="#6E82C4" stroke-opacity=".35" stroke-width="1"/><circle cx="22" cy="0" r="2.2" fill="${A.mutiara}"/><circle cx="0" cy="22" r="2.2" fill="${A.mutiara}"/><circle cx="44" cy="22" r="2.2" fill="${A.mutiara}"/><circle cx="22" cy="44" r="2.2" fill="${A.mutiara}"/></svg>`,L2=`<svg viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true"><defs>${ce("mubb")}<linearGradient id="mubr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0A0F22"/><stop offset="1" stop-color="#26356B"/></linearGradient></defs><path d="M30 0H330L360 40H0Z" fill="url(#mubr)"/><rect x="0" y="40" width="360" height="80" fill="${A.beludru}"/>${sr(0,40,360,80,77)}<rect x="0" y="40" width="360" height="6" fill="url(#mubb)"/><rect x="0" y="62" width="360" height="3" fill="url(#mubb)"/>${qn(6,53,354,53,44,2.4)}<path d="M0 41H360" stroke="#FFF4D2" stroke-opacity=".7" stroke-width="1"/></svg>`,Pp="gelap-kotak-musik",C2="#gelapKotakMusik",ki=va,In=d.serif,D2={kartu:{tunda:.06,lama:.75},kunci:{tunda:.1,lama:.8,putaran:2},tutup:{tunda:.85,lama:.4},dalam:{tunda:1.1,lama:.5},naik:{tunda:1.4,lama:.7},putar:{tunda:1.75,lama:1.3},kamera:{tunda:2.55,lama:.95,jarak:780}},_2=["acara","galeri","rsvp"],N2={id:Pp,nama:"Kotak Musik",keluarga:"gelap-emas",deskripsi:"Kotak musik beludru biru di bawah lampu sorot. Diketuk, kuncinya berputar, tutupnya terbuka, dan sepasang penari kecil naik berdansa.",palet:{kertas:A.malam2,kertas2:A.malam,tinta:A.mutiara,aksen:A.emas,aksen2:A.mutiara2,lain:{beludru:A.beludru}},font:{script:d.script,serif:In,sans:d.jost,urlStylesheet:null},pembuka:"kunci-kotak-musik",lapisanGerak:[],dukungTanpaFoto:!0,...ya("Kotak musik"),kurasi:"tayang",pratinjau:`tema/pratinjau/${Pp}.jpg`},ft=(a,t,e)=>i("i",{class:`mu-l ${t}`,"aria-hidden":"true"},a.svg(e));function P2(a,t){const e=a.data.bagian.sampul.isi,[n,r]=t.nama(),o=t.tanggal(),[s,p]=wa(e.sapaanTamu),l=a.namaTamu({class:"mu-tamu"})??(p?i("p",{class:"mu-tamu"},p):null);return i("div",{class:"mu-sampul"},i("div",{class:"mu-adegan"},i("i",{class:"mu-latar","aria-hidden":"true"}),ft(t,"mu-debu",F2),ft(t,"mu-meja",z2),i("div",{class:"mu-judul"},i("p",{class:"mu-label"},e.judul),a.paskan(i("p",{class:"mu-nama"},`${n} & ${r}`),22),i("p",{class:"mu-tgl"},o?`${o.tgl} . ${o.bln} . ${o.tahun}`:a.acaraUtama?.tanggal??"")),i("div",{class:"mu-panggung"},i("div",{class:"mu-kotak"},ft(t,"mu-dalam",M2),ft(t,"mu-rongga",j2),i("div",{class:"mu-penari"},ft(t,"mu-penari-gb",Xo)),ft(t,"mu-badan",v2),ft(t,"mu-tutup",A2),ft(t,"mu-kunci",H0),...[1,2,3].map(u=>ft(t,`mu-not mu-not-${u}`,ar))))),i("div",{class:"mu-kepada"},i("p",{class:"mu-kecil"},s),l?a.paskan(l,15):null),a.tombolBuka(i("button",{type:"button",class:"mu-buka"},e.teksTombol)))}function G2(a,t,e){return/kh-g\d/.test(e)?i("div",{class:`kh-foto mu-cetak ${e}`},a):i("div",{class:`kh-foto mu-oval ${e}`},a)}function K2(a,t){const[e,n]=t.nama(),r=t.tanggal(),o=he(a)[0],s=o?za(a,o,"mu-hero-foto",!0):null;return i("section",{class:"kh-hero mu-hero"},i("div",{class:"mu-hero-isi"},i("i",{class:"mu-hero-dinding","aria-hidden":"true"}),i("i",{class:"mu-hero-lapis","aria-hidden":"true"}),i("div",{class:"mu-hero-cermin"},i("div",{class:"mu-hero-lubang"},s??i("div",{class:"mu-hero-foto mu-polos"})),ft(t,"mu-hero-bingkai",E2)),i("div",{class:"mu-hero-teks"},a.paskan(i("p",{class:"mu-hero-nama",...a.ketuk("nama")},`${e} & ${n}`),22),i("p",{class:"mu-hero-tgl",...a.ketuk("tanggal")},r?`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`:a.acaraUtama?.tanggal??"")),ft(t,"mu-hero-penari",Xo),ft(t,"mu-hero-bibir",L2)))}function H2(a,t){return _2.includes(a)?i("div",{class:"mu-berat","aria-hidden":"true"},t.svg(B2)):null}function I2(a){return Ya(a,"mu-berat","mu-ringan","untaian-mutiara")}const S2=`<svg viewBox="0 0 40 40"><path d="M20 0L40 20L20 40L0 20Z" fill="none" stroke="${A.emas}" stroke-opacity=".09" stroke-width="1"/><circle cx="20" cy="20" r="1.2" fill="${A.emas}" fill-opacity=".18"/></svg>`,Gp=`${At(S2)} 0 0/40px 40px,radial-gradient(120% 60% at 50% 0%,${A.beludru},${A.malam2} 60%,${A.malam})`;function R2(){const a=C2,t=D2;return Aa(a)+Fa(a)+en(a,{latar:Gp,teks:A.mutiara,lembut:A.emasMuda,aksen:A.emas,diAksen:A.tinta,kartu:`linear-gradient(180deg,${A.beludru2},${A.beludru})`,kartuTeks:A.mutiara,garis:A.emas,input:"rgba(11,17,36,.6)",display:In,script:d.cormorant})+Up(a,"mu",ar,26,34,25)+`
${a} .kh-sek::after{display:none}
${Lt(a,I0)}

${a} .mu-sampul{position:relative;width:360px;height:720px;overflow:hidden;background:${A.malam};font-family:${d.jost};color:${A.mutiara}}
${a} .mu-adegan{position:absolute;inset:0}
${a} .mu-latar{position:absolute;inset:0;background:radial-gradient(150px 420px at 50% 62%,rgba(255,200,90,.22),transparent 70%),radial-gradient(220px 120px at 50% 74%,rgba(255,200,90,.24),transparent 70%),linear-gradient(180deg,#070B18,${A.malam2} 55%,${A.malam})}
${a} .mu-l{position:absolute;display:block}
${a} .mu-l svg{display:block;width:100%;height:100%;overflow:visible}
${a} .mu-debu{left:0;top:calc(${ki} + 222px);width:360px;height:420px}
@keyframes mu-kelip{50%{opacity:.4}}
${a} .mu-debu svg{animation:mu-kelip 5s ease-in-out infinite}
${a} .mu-meja{left:0;right:0;bottom:0;width:auto;height:calc(${ki} + 218px)}
/* judul: nama di bidang gelap tenang, ulir emas tipis */
${a} .mu-judul{position:absolute;left:24px;right:24px;top:max(64px,calc(${ki} + 60px));text-align:center}
${a} .mu-label{font-size:10px;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:${A.emasMuda}}
${a} .mu-nama{margin-top:12px;font-family:${In};font-size:34px;font-weight:500;line-height:1.08;white-space:nowrap;color:${A.mutiara};text-shadow:0 2px 12px rgba(0,0,0,.6)}
${a} .mu-tgl{display:inline-block;margin-top:12px;padding:6px 14px 0;border-top:1px solid ${A.emas};font-size:12px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:${A.emas}}
/* panggung kotak berjangkar ke bawah (di atas kartu Kepada), menyusut di layar pendek */
${a} .mu-panggung{position:absolute;left:0;width:360px;height:340px;bottom:calc(${ki} + 172px);transform-origin:50% 100%;scale:calc(1 - var(--tu-pangkas,0) / 400)}
${a} .mu-kotak{position:absolute;left:46px;top:0;width:260px;height:340px;scale:1.08;transform-origin:50% 100%}
${a} .mu-dalam{left:12px;top:-6px;width:236px;height:180px;transform:scaleY(0);transform-origin:50% 100%}
${a} .mu-rongga{left:0;top:150px;width:260px;height:90px}
${a} .mu-penari{position:absolute;left:94px;top:84px;width:72px;height:112px;transform:translate3d(0,100px,0)}
${a} .mu-penari-gb{inset:0;filter:drop-shadow(0 0 8px rgba(242,218,158,.35))}
${a} .mu-badan{left:0;top:230px;width:260px;height:130px;filter:drop-shadow(0 18px 14px rgba(0,0,0,.6))}
${a} .mu-tutup{left:0;top:150px;width:260px;height:90px;transform-origin:50% 9%}
${a} .mu-kunci{left:244px;top:262px;width:54px;height:54px;transform-origin:6% 50%;filter:drop-shadow(2px 4px 3px rgba(0,0,0,.5))}
${a} .mu-not{width:20px;height:27px;opacity:0}
${a} .mu-not-1{left:70px;top:150px}
${a} .mu-not-2{left:176px;top:132px}
${a} .mu-not-3{left:124px;top:116px}
/* kartu mutiara: Kepada + tamu */
${a} .mu-kepada{position:absolute;left:70px;right:70px;bottom:max(96px,calc(${ki} + 86px));padding:9px 14px;border-radius:6px;background:linear-gradient(180deg,#FBF7EF,${A.mutiara});box-shadow:inset 0 0 0 1.5px ${A.emas},inset 0 0 0 4px #FBF7EF,inset 0 0 0 5px rgba(212,175,98,.6),0 12px 16px -10px rgba(0,0,0,.8);text-align:center}
${a} .mu-kecil{font-size:10px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${A.emasTua}}
${a} .mu-tamu{margin-top:2px;font-family:${d.cormorant};font-size:21px;font-weight:600;line-height:1.15;color:${A.tinta}}
${a} .mu-buka{position:absolute;left:50%;bottom:max(28px,calc(${ki} + 20px));transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:999px;background:linear-gradient(180deg,${A.emasMuda},${A.emas});color:${A.tinta};font-family:${d.jost};font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 0 22px rgba(242,218,158,.3),0 10px 16px -10px rgba(0,0,0,.8)}
/* BUKAAN */
${a}.kh-membuka .mu-sampul{background:transparent}
@keyframes mu-kartu-turun{to{transform:translate3d(0,300px,0) rotate(5deg)}}
${a}.kh-membuka .mu-kepada{animation:mu-kartu-turun ${t.kartu.lama}s cubic-bezier(.55,0,.75,.4) ${t.kartu.tunda}s both}
@keyframes mu-tombol-turun{to{transform:translate3d(-50%,220px,0)}}
${a}.kh-membuka .mu-buka{pointer-events:none;animation:mu-tombol-turun .7s cubic-bezier(.55,0,.75,.4) .05s both}
@keyframes mu-kunci{to{transform:perspective(200px) rotateX(${360*t.kunci.putaran}deg)}}
${a}.kh-membuka .mu-kunci{animation:mu-kunci ${t.kunci.lama}s cubic-bezier(.45,0,.55,1) ${t.kunci.tunda}s both}
@keyframes mu-tutup-lipat{to{transform:translate3d(0,-6px,0) scaleY(0)}}
${a}.kh-membuka .mu-tutup{animation:mu-tutup-lipat ${t.tutup.lama}s cubic-bezier(.5,0,.8,.5) ${t.tutup.tunda}s both}
@keyframes mu-tutup-berdiri{0%{transform:scaleY(0)}75%{transform:scaleY(1.04)}100%{transform:scaleY(1)}}
${a}.kh-membuka .mu-dalam{animation:mu-tutup-berdiri ${t.dalam.lama}s cubic-bezier(.3,.6,.4,1) ${t.dalam.tunda}s both}
@keyframes mu-naik{to{transform:translate3d(0,0,0)}}
${a}.kh-membuka .mu-penari{animation:mu-naik ${t.naik.lama}s cubic-bezier(.25,.7,.35,1) ${t.naik.tunda}s both}
@keyframes mu-dansa{to{transform:rotateY(360deg)}}
${a}.kh-membuka .mu-penari-gb{animation:mu-dansa ${t.putar.lama}s cubic-bezier(.45,0,.55,1) ${t.putar.tunda}s both}
@keyframes mu-not{0%{opacity:0;transform:translate3d(0,0,0)}25%{opacity:1}100%{opacity:0;transform:translate3d(var(--mu-x,0px),-130px,0) rotate(-12deg)}}
${a}.kh-membuka .mu-not{animation:mu-not 1.5s ease-out both}
${a}.kh-membuka .mu-not-1{--mu-x:-26px;animation-delay:1.2s}
${a}.kh-membuka .mu-not-2{--mu-x:24px;animation-delay:1.5s}
${a}.kh-membuka .mu-not-3{--mu-x:-6px;animation-delay:1.85s}
@keyframes mu-kamera-naik{to{transform:translate3d(0,${t.kamera.jarak}px,0)}}
${a}.kh-membuka .mu-adegan{animation:mu-kamera-naik ${t.kamera.lama}s cubic-bezier(.55,0,.35,1) ${t.kamera.tunda}s both}
/* HALAMAN PERTAMA: cermin oval besar, turun dari atas (kamera naik) */
${a} .mu-hero{background:${A.malam2};color:${A.mutiara};overflow:hidden}
${a} .mu-hero-isi{position:absolute;inset:0}
${a} .mu-hero-dinding{position:absolute;inset:0;background:${Gp}}
/* lapisan dalam tutup: satin berjahit bertepi emas (cermin menempel di sini), bibir kotak terbuka di kaki */
${a} .mu-hero-lapis{position:absolute;left:14px;right:14px;top:calc(var(--tu-layar,720px) * .03);bottom:calc(var(--tu-layar,720px) * .2);border-radius:18px 18px 6px 6px;background:radial-gradient(70% 50% at 50% 30%,rgba(255,231,176,.16),transparent 70%),${At(T2)} 0 0/44px 44px;box-shadow:inset 0 0 0 3px ${A.emas},inset 0 0 0 7px ${A.beludruTua},inset 0 0 0 8px rgba(212,175,98,.5),inset 0 -30px 40px rgba(0,0,0,.45),0 18px 24px -12px rgba(0,0,0,.7)}
${a} .mu-hero-bibir{left:0;right:0;width:100%;bottom:0;height:calc(var(--tu-layar,720px) * .17)}
${a} .mu-hero-cermin{position:absolute;left:50%;top:calc(var(--tu-layar,720px) * .08);width:min(252px,calc(var(--tu-layar,720px) * .35));aspect-ratio:280/360;transform:translateX(-50%);filter:drop-shadow(0 0 30px rgba(242,218,158,.22)) drop-shadow(0 18px 18px rgba(0,0,0,.6))}
${a} .mu-hero-lubang{position:absolute;left:10.5%;right:10.5%;top:7.6%;bottom:9.6%;z-index:1;overflow:hidden;border-radius:50%;background:${A.beludru2}}
${a} .mu-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%;display:block}
${a} .mu-polos{background:radial-gradient(circle at 40% 30%,#C9D3E6,#3E4C78)}
${a} .mu-hero-bingkai{inset:0;z-index:2}
${a} .mu-hero-teks{position:absolute;z-index:2;left:34px;right:34px;padding:12px 10px 12px;border-radius:12px;background:rgba(11,17,36,.88);box-shadow:inset 0 0 0 1.5px ${A.emas},inset 0 0 0 4px rgba(11,17,36,.9),inset 0 0 0 5px rgba(212,175,98,.45);top:calc(var(--tu-layar,720px) * .08 + min(252px,calc(var(--tu-layar,720px) * .35)) * 1.286 + 20px);text-align:center}
${a} .mu-hero-nama{font-family:${In};font-size:31px;font-weight:500;line-height:1.1;white-space:nowrap;color:${A.mutiara}}
${a} .mu-hero-tgl{margin-top:8px;font-size:15px;font-weight:600;color:${A.emas}}
${a} .mu-hero-penari{left:50%;bottom:calc(var(--tu-layar,720px) * .13);height:calc(var(--tu-layar,720px) * .17);width:calc(var(--tu-layar,720px) * .17 * .643);transform:translateX(-50%);z-index:1;filter:drop-shadow(0 0 10px rgba(242,218,158,.35))}
@keyframes mu-datang{from{transform:translate3d(0,-${t.kamera.jarak}px,0)}}
${a}.kh-membuka .mu-hero-isi{animation:mu-datang ${t.kamera.lama}s cubic-bezier(.55,0,.35,1) ${t.kamera.tunda}s both}
/* BADAN */
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:14px;height:19px;margin:0 auto 12px;background:${At(ar)} center/contain no-repeat}
${a} .mu-berat{position:relative;height:60px;margin:-50px -28px 30px;pointer-events:none}
${a} .mu-berat svg{display:block;width:100%;height:100%}
${a} .mu-ringan .mu-berat{display:none}
${a} .mu-oval{position:relative;width:min(200px,60%);aspect-ratio:4/5;height:auto!important;margin-top:22px;padding:6px;border-radius:50%!important;background:linear-gradient(145deg,${A.emasMuda},${A.emas} 45%,${A.emasTua});box-shadow:0 0 0 3px ${A.malam2},0 0 0 5px rgba(243,238,228,.7),0 0 26px rgba(242,218,158,.2);overflow:visible!important}
${a} .mu-oval>.kh-foto-isi,${a} .mu-oval>img{position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:6px!important;border:2px solid ${A.emas};box-shadow:0 14px 18px -12px rgba(0,0,0,.8);overflow:hidden!important}
${a} .kh-acara-kartu{box-shadow:inset 0 0 0 4px ${A.beludru},inset 0 0 0 5px rgba(212,175,98,.5),0 16px 22px -14px rgba(0,0,0,.8)}
${a} .kh-acara-tgl{font-size:11px;color:${A.emasMuda}!important}
${a} .kh-nama,${a} .kh-judul,${a} .kh-tutup-nama{font-weight:500}
@media (prefers-reduced-motion:reduce){${a} .mu-sampul *,${a} .mu-adegan,${a} .mu-hero *,${a} .mu-hero-isi,${a} .kh-sek::after{animation:none!important}}
`}const U2=a=>{let t="";for(let e=0;e<a;e+=1){const n=e*2*Math.PI/a;t+=`<rect x="-4" y="-50" width="8" height="12" rx="1.5" transform="rotate(${(o=>(Math.round(o*10)/10).toString())(n*180/Math.PI)})"/>`}return At(`<svg viewBox="-52 -52 104 104" fill="${A.emas}" fill-opacity=".8">${t}<circle r="40"/><circle r="27" fill="${A.malam2}"/><circle r="8"/><path d="M0-27V27M-27 0H27" stroke="${A.emas}" stroke-width="4" stroke-opacity=".8"/></svg>`)},Wo="filter:drop-shadow(0 6px 8px rgba(0,0,0,.5))",Kp=(a,t,e,n,r={})=>({isi:At(ar),x:a,y:t,w:e,h:Math.round(e*32/24),k:n,masuk:"bawah",hidup:"apung",gaya:"filter:drop-shadow(0 0 6px rgba(242,218,158,.5))",...r}),Hp=(a,t,e,n,r={})=>({isi:U2(n),x:a,y:t,w:e,h:e,k:1,masuk:"tumbuh",hidup:"putar",gaya:Wo,...r}),Z2=(a,t,e={})=>({isi:At(H0),x:a,y:t,w:40,h:40,k:2,masuk:"kanan",hidup:"putar",gaya:Wo,...e}),O2=(a,t,e={})=>({isi:At(Xo),x:a,y:t,w:34,h:53,k:3,masuk:"bawah",hidup:"apung",gaya:Wo,...e}),hi=(a,t)=>a?{x:t}:{x:0,kanan:t},V2=(a,t)=>[Hp(0,8,46+t%3*8,10+t%4,hi(a,16)),t%2?Z2(0,30,hi(!a,26)):O2(0,14,hi(!a,28)),Kp(0,40,16,4,hi(a,6)),Kp(0,18,20,3,hi(!a,82)),Hp(0,4,28,8,{...hi(!a,10),dari:"bawah",k:2})],I0={tembus:!0,kepala:".kh-kepala",dunia:[{isi:"radial-gradient(50% 50% at 50% 0%,rgba(255,200,90,.14),transparent 70%)",x:0,y:0,w:360,h:300,jarak:-40,gaya:"background-size:100% 100%"}],bagian:Object.fromEntries(["ayat","mempelai","acara","hitungMundur","cerita","galeri","rsvp","amplop","penutup"].map((a,t)=>[a,V2(t%2===0,t)]))},Q2={tema:N2,idAkar:"gelapKotakMusik",aw:"mu",durasiBuka:3700,kamus:fa(),adegan:"senja",bingkai:G2,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:R2,sampul:P2,hero:K2,tirai:(a,t,e)=>H2(a,e),sesudah:(a,t)=>{I2(a),Ot(a,I0,t)}},me=[gd,vd,Dd,Qd,nu,mu],Ee=me.map(ke);me.push(il);Ee.push(ke(il));for(const a of[Ou,pk,Mk])me.push(a),Ee.push(ke(a));for(const a of[fh,Uh,ng])me.push(a),Ee.push(ke(a));for(const a of[$g,Zg])me.push(a),Ee.push(ke(a));for(const a of[pc,vc,Gc])me.push(a),Ee.push(ke(a));for(const a of[Xc,fm,Sm])me.push(a),Ee.push(ke(a));for(const a of[pb,Fb,c1,U1])me.push(a),Ee.push(ke(a));for(const a of[Vb,P$,w2,Q2])me.push(a),Ee.push(ke(a));export{Ee as MODUL_FOTO,me as SEMUA_RESEP_FOTO};
