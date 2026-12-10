import{k as H,g as q,t as W,c as X,d as Y,e as ut,a as jt}from"./mesin-BKMeAbiP.js";import{e as i,aU as $t}from"./index-GkWkKmIY.js";import{a as G,P as O,e as V,s as yt}from"./warna-B2HPNFTs.js";import{b as Q}from"./bersama-CmA4YDlU.js";import{p as Z,a as tt,b as z,A as j,P as at,H as v,W as D,S as L,c as it,d as w,e as nt,s as dt,m as N,f as wt}from"./paralaks-or2rjc9R.js";import"./kamera-satu-CS1ZLLOW.js";import"./galeri-ragam-DdnBePQK.js";import"./pustaka-teks-CkTAgfbt.js";import"./gerak-depan-CfotMAwH.js";import"./benda-MZjBKcVV.js";const rt="minimalis-tegak",vt="#minimalisTegak",pt=O,lt=`(${at}) * 1px`,l={kertas:"#DCE0E3",kertas2:"#CDD3D8",tinta:"#14244A",tinta2:"#3A4868"},f={grotesk:"'Familjen Grotesk','Archivo','Helvetica Neue',Arial,sans-serif",miring:"'Newsreader','Playfair Display',Georgia,serif"},B={namaKiri:12,namaTepi:22,huruf:88,garis:118,isi:134,kanan:22,fotoAtas:52,bawah:238,sela:16},I={relKiri:14,relTepi:22,huruf:13,jarak:.14,rapat:-.03,garis:44,isi:60,kanan:22,fotoAtas:48,rasio:1.5,sisa:318,fotoMin:150,tanpaFoto:200},zt=B.fotoAtas+B.bawah+B.namaTepi+B.sela,At={pergi:{lama:.66,selang:.08},huruf:{tunda:.18,selang:.014,lama:1.2},nama:{tunda:.25,lama:1.3},garis:{tunda:.45,lama:1.3},foto:{tunda:.55,lama:1.4},teks:{mulai:1.95,selang:.07,lama:.62}},Tt=3200,mt=48,S={mengundang:{id:"Kami mengundang Anda ke pernikahan",en:"We invite you to the wedding of"},putri:{id:"putri",en:"daughter of"},putra:{id:"putra",en:"son of"},pukul:{id:"Pukul",en:"Time"},gulir:{id:"Gulir",en:"Scroll"},undangan:{id:"Undangan",en:"Invitation"}},Pt={id:rt,nama:"Tegak",keluarga:"minimalis",deskripsi:"Nama kalian berdiri tegak setinggi layar. Diketuk, nama mengecil jadi rel di tepi kiri dan foto melebar.",palet:{kertas:l.kertas,kertas2:l.kertas2,tinta:l.tinta,aksen:l.tinta,aksen2:l.tinta2,lain:{}},font:{script:f.grotesk,serif:f.grotesk,sans:f.grotesk,urlStylesheet:null},pembuka:"tegak",lapisanGerak:[],dukungTanpaFoto:!0,...q("Rel nama"),kurasi:"tayang",pratinjau:`tema/pratinjau/${rt}.jpg`,paket:"basic"};function et(t){const a=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t??"");return a?`${a[3]}.${a[2]}.${a[1]}`:""}function ft(t){const a=t.trim().length;return a>70?"tg-t3":a>40?"tg-t2":""}function St(t,a){const n=t.data.bagian.sampul.isi,e=a.tanggal(),[g,r]=G(n.sapaanTamu),h=t.namaTamu({class:"tg-c-tamu"})??(r?i("p",{class:"tg-c-tamu"},r):null);if(h)for(const u of ft(h.textContent??"").split(" ").filter(Boolean))h.classList.add(u);const c=t.acaraUtama,p=(u,m)=>i("div",{class:"tg-tb"},i("span",{class:"tg-k"},u),i("span",{},m));return i("div",{class:"tg-sampul"},i("p",{class:"tg-k tg-c tg-c-judul"},n.judul),i("div",{class:"tg-c tg-c-bawah"},i("div",{class:"tg-c-tabel"},e?p(e.hari,et(c?.tanggal)):null,c&&/^\d{2}:\d{2}$/.test(c.jamMulai)?p(a.l(S.pukul),`${$t(c.jamMulai)} ${c.zona}`):null),i("div",{class:"tg-c-kepada"},i("p",{class:"tg-k"},g),h),t.tombolBuka(i("button",{type:"button",class:"tg-c-buka"},i("span",{class:"tg-k"},n.teksTombol),i("span",{class:"tg-c-panah","aria-hidden":"true"},i("i",{},"→"))))))}function Lt(t,a,n){return t.classList.add("px-foto"),t.setAttribute(j,""),i("div",{class:`kh-foto tg-ph ${n}`},t)}function U(t,a,...n){return i("div",{class:`tg-m ${a}`.trim()},i("div",{class:`tg-n tg-d${t}`},...n))}function Mt(t,a,n){const[e,g]=ut(a,t.t("dari"));return g?e?`${e} ${g}`:`${n} ${g}`:""}function kt(t,a,n,e){const[g,r]=a.nama(),h=`${g} & ${r}`,c=et(t.acaraUtama?.tanggal),p=e?[...h].map((u,m)=>i("span",{class:`tg-h tg-h${Math.min(m,mt-1)}`,"aria-hidden":"true"},u===" "?" ":u)):[i("span",{"aria-hidden":"true"},h)];return i("p",{class:n,"aria-label":c?`${h}, ${c}`:h},i("span",{class:"tg-rel-nama"},...p),c?i("span",{class:"tg-rel-tgl","aria-hidden":"true"},i("span",{class:"tg-rel-tgl-isi"},`  —  ${c}`)):null)}function Bt(t,a){const[n,e]=t.pasangan,g=t.foto(t.data.bagian.sampul.isi.foto),r=g?Q(t,{info:g,sasaran:"sampul",ulang:0},"tg-gbr",!0):i("div",{class:"tg-gbr tg-polos","aria-hidden":"true"},i("span",{},"&")),h=(c,p,u)=>{const m=c.namaLengkap||c.namaPanggilan,b=Mt(t,c,p);return[U(u,"",i("p",{class:m.length>24?"tg-h-nama tg-h-panjang":"tg-h-nama",...t.ketuk("nama")},m)),b?U(u+1,"",i("p",{class:"tg-h-ortu",...t.ketuk("nama")},b)):null]};return i("section",{class:`kh-hero tg-hero${g?"":" tg-tanpa"}`},i("i",{class:"tg-garis gu-lewati","aria-hidden":"true"},i("i",{class:"tg-kutu"})),t.paskan(kt(t,a,"tg-rel gu-lewati",!0),9),i("div",{class:"tg-foto gu-lewati"},i("div",{class:"tg-foto-isi"},i("div",{class:"tg-foto-geser px-foto-hero",[j]:""},r))),i("div",{class:"tg-isi gu-lewati"},U(0,"tg-h-label",i("p",{class:"tg-k"},`01 — ${a.l(S.undangan)}`)),U(1,"",i("p",{class:"tg-k tg-h-undang"},a.l(S.mengundang))),...h(n,a.l(n===t.wanita?S.putri:S.putra),2),U(4,"",i("p",{class:"tg-h-dan","aria-hidden":"true"},"&")),...h(e,a.l(e===t.wanita?S.putri:S.putra),5),i("div",{class:"tg-h-kaki","aria-hidden":"true"},i("i",{class:"tg-h-hl tg-d7"}),U(8,"",i("p",{class:"tg-k"},a.l(S.gulir),i("span",{class:"tg-h-turun"},"↓"))))))}function Ut(t,a,n){return i("div",{class:"tg-lajur","aria-hidden":"true"},i("i",{class:"tg-atas px-garis",[j]:""}),z("tg-b-rel",1,"diam",kt(a,n,"tg-rel-b",!1)),z("tg-b-kotak",2,"kiri",i("i",{})),z("tg-b-silang",3,"kanan",i("i",{})),z("tg-b-bilah",4,"kanan",i("i",{})))}function Rt(t,a){const n=t.data.bagian.acara.isi.daftar;return i("section",{class:"kh-sek kh-s-acara"},i("div",{class:"kh-sek-isi"},a.kepala("acara"),...n.map(e=>{const g=/^(\d{2}):(\d{2})$/.exec(e.jamMulai);return i("div",{class:"tg-acara"},g?i("p",{class:"tg-jam","aria-hidden":"true",[j]:""},`${g[1]}.${g[2]}`):null,i("p",{class:"tg-acara-nama"},e.nama),W(t,e,"tg-acara-tgl"),i("p",{class:"tg-acara-jam"},V(e)),X(t,e,"tg-acara-tempat","tg-acara-alamat"),Y(t,e,a,"tg-tautan tg-k"),i("i",{class:"tg-hl px-garis","aria-hidden":"true",[j]:""}))})))}function _t(){const t=vt,a=B,n=I,e=At,g="cubic-bezier(.7,0,.2,1)",r="cubic-bezier(.5,0,.8,.6)",h="cubic-bezier(.2,.7,.2,1)",c=`${t}:not(.kh-terbuka)`,p=`${t}.kh-membuka`,u=N("tg-foto"),m=Array.from({length:mt},(y,x)=>`${t} .tg-h${x}{--tg-i:${x}}`).join(""),b=Array.from({length:10},(y,x)=>`${p} .tg-d${x}{--tg-t:${(e.teks.mulai+x*e.teks.selang).toFixed(3)}s}`).join(`
`),$=`translate(calc(${w(a.namaKiri)} - ${n.relKiri}px),calc(${n.relTepi}px - ${w(a.namaTepi)})) rotate(-90deg) scale(var(--tg-k,calc(${a.huruf} * ${L} / ${n.huruf})))`;return`
${t}{background:${l.kertas};color:${l.tinta};font-family:${f.grotesk}}
/* tinggi foto halaman pertama ditulis di halaman pertama sendiri (bukan :has() di akar: hitung ulang gaya mahal saat diketuk) */
${t} .tg-hero{--tg-fh:max(${n.fotoMin},min((var(--pg-w,360) - ${n.isi+n.kanan}) * ${n.rasio},var(--pg-h,720) - ${n.sisa}))}
${t} .tg-hero.tg-tanpa{--tg-fh:${n.tanpaFoto}}
${t} .tg-k{font-family:${f.grotesk};font-size:10px;font-weight:600;line-height:1.4;letter-spacing:.16em;text-transform:uppercase}
/* ---------- SAMPUL: hanya benda yang PERGI. Tembus pandang: rel nama, garis, foto di baliknya milik halaman pertama */
${t} .tg-sampul{position:relative;width:360px;height:720px;background:transparent;color:${l.tinta};font-family:${f.grotesk}}
${t} .tg-c{position:absolute;left:calc(${a.isi}px + ${lt});right:calc(${a.kanan}px + ${lt})}
${t} .tg-c-judul{top:calc(${pt} + 26px);white-space:nowrap;overflow:hidden}
${t} .tg-c-bawah{bottom:calc(${pt} + ${a.namaTepi}px);height:${a.bawah}px;display:flex;flex-direction:column}
${t} .tg-tb{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:7px 0;border-top:1px solid ${l.tinta};font-size:14px;line-height:1.2;white-space:nowrap}
${t} .tg-tb:last-child{border-bottom:1px solid ${l.tinta}}
${t} .tg-c-kepada{margin-top:22px}
${t} .tg-c-tamu{margin-top:4px;font-family:${f.miring};font-style:italic;font-size:19px;line-height:1.22;overflow-wrap:anywhere;color:${l.tinta}}
${t} .tg-c-tamu.tg-t2{font-size:16px}
${t} .tg-c-tamu.tg-t3{font-size:14px}
${t} .tg-c-buka{display:flex;align-items:stretch;justify-content:space-between;width:100%;height:42px;margin-top:auto;padding:0;border:0;border-radius:0;background:${l.tinta};color:${l.kertas};cursor:pointer;flex:none}
${t} .tg-c-buka .tg-k{display:flex;align-items:center;padding-left:14px}
${t} .tg-c-panah{display:flex;align-items:center;justify-content:center;width:42px;border-left:1px solid ${l.kertas};font-size:18px;line-height:1;overflow:hidden}
${t} .tg-c-panah i{display:block;font-style:normal}
/* gerak hidup sampul diam (transform saja): panah tombol, kutu di garis lajur, foto bernapas */
@keyframes tg-panah{0%,100%{transform:translateX(-3px)}50%{transform:translateX(4px)}}
@keyframes tg-kutu{0%{transform:translate3d(0,calc(${v} * .08),0)}100%{transform:translate3d(0,calc(${v} * .84),0)}}
@keyframes tg-napas{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
@keyframes tg-turun{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}
${t} .tg-c-panah i{animation:tg-panah 2.4s ease-in-out infinite}
${t} .tg-kutu{animation:tg-kutu 9s ease-in-out infinite alternate}
${t} .tg-gbr{animation:tg-napas 11s ease-in-out infinite}
${t} .tg-h-turun{display:inline-block;margin-left:6px;animation:tg-turun 2.2s ease-in-out infinite}
${it(t,".tg-kutu,.tg-gbr,.tg-h-turun")}
/* BABAK 1: benda sampul pergi keluar layar (tanpa pudar), tiap benda laju sendiri */
/* jarak keluar secukupnya per benda (laju tulisan sampul <= 28 px per bingkai, alat rekam-snap d148) */
@keyframes tg-ke-atas{to{transform:translate3d(0,-90px,0)}}
@keyframes tg-ke-bawah{to{transform:translate3d(0,110px,0)}}
@keyframes tg-ke-bawah2{to{transform:translate3d(0,200px,0)}}
@keyframes tg-ke-bawah3{to{transform:translate3d(0,300px,0)}}
${p} .tg-c-judul{animation:tg-ke-atas ${e.pergi.lama}s ${r} 0s both}
${p} .tg-c-buka{animation:tg-ke-bawah ${e.pergi.lama}s ${r} 0s both;pointer-events:none}
${p} .tg-c-kepada{animation:tg-ke-bawah2 ${e.pergi.lama+.14}s ${r} ${e.pergi.selang}s both}
${p} .tg-c-tabel{animation:tg-ke-bawah3 ${e.pergi.lama+.28}s ${r} ${e.pergi.selang*2}s both}
/* ---------- HALAMAN PERTAMA = panggung */
${t} .tg-hero{position:relative;height:auto;min-height:calc(${v});overflow:hidden;overflow:clip;background:${l.kertas};color:${l.tinta};text-align:left}
${t} .tg-hero::after{content:'';position:absolute;left:${n.garis}px;top:calc(${v});bottom:0;width:1px;background:${l.tinta}}
${t} .tg-garis{position:absolute;left:${n.garis}px;top:0;width:1px;height:calc(${v});background:${l.tinta}}
${t} .tg-kutu{position:absolute;left:-1px;top:0;width:3px;height:26px;background:${l.tinta}}
${t} .tg-rel,${t} .tg-rel-b{margin:0;font-family:${f.grotesk};font-size:${n.huruf}px;font-weight:700;line-height:1.1;letter-spacing:${n.jarak}em;text-transform:uppercase;white-space:pre;color:${l.tinta}}
${t} .tg-rel{position:absolute;left:${n.relKiri}px;top:calc(${v} - ${n.relTepi}px);width:calc(${v} - ${n.relTepi*2}px);height:1.1em;overflow:hidden;overflow:clip;overflow-clip-margin:40px;transform-origin:0 0;transform:translate(0px,0px) rotate(-90deg) scale(1)}
${t} .tg-rel-nama,${t} .tg-rel-tgl{display:inline-block;vertical-align:top}
${t} .tg-h{display:inline-block}
${m}
${t} .tg-rel-tgl{overflow:hidden;overflow:clip;height:1.1em}
${t} .tg-rel-tgl-isi{display:block}
${t} .tg-foto{position:absolute;left:${n.isi}px;top:${n.fotoAtas}px;width:calc(${D} - ${n.isi+n.kanan}px);height:calc(var(--tg-fh) * 1px);overflow:hidden;background:${l.kertas2};transform-origin:0 0;--mf-tx:calc(${w(a.isi)} - ${n.isi}px);--mf-ty:calc(${w(a.fotoAtas)} - ${n.fotoAtas}px);--mf-sx:calc((var(--pg-w,360) - ${a.isi} * ${L}) / (var(--pg-w,360) - ${n.isi+n.kanan}));--mf-sy:calc(max(60,var(--pg-h,720) - ${zt} * ${L}) / var(--tg-fh))}
${t} .tg-foto-isi{position:absolute;inset:0;transform-origin:0 0}
${t} .tg-foto-geser{position:absolute;inset:0}
${t} .tg-gbr{position:absolute;left:0;top:-7%;width:100%;height:114%;display:block;object-fit:cover;object-position:50% 30%}
${t} .tg-polos{display:flex;align-items:center;justify-content:center;background:${l.tinta}}
${t} .tg-polos span{font-family:${f.miring};font-style:italic;font-size:min(190px,calc(var(--tg-fh) * .8px));line-height:1;color:${l.kertas}}
${t} .tg-m{overflow:hidden;overflow:clip}
${t} .tg-isi{position:relative;display:flex;flex-direction:column;min-height:calc(${v});padding:calc(${n.fotoAtas+16}px + var(--tg-fh) * 1px) ${n.kanan}px 20px ${n.isi}px}
${t} .tg-h-label{position:absolute;left:${n.isi}px;right:${n.kanan}px;top:24px}
${t} .tg-h-undang{padding-bottom:8px}
${t} .tg-h-nama{font-size:27px;font-weight:700;line-height:1.1;letter-spacing:-.01em;overflow-wrap:anywhere;padding:.12em 0 .14em}
${t} .tg-h-nama.tg-h-panjang{font-size:19px;line-height:1.16}
${t} .tg-h-ortu{padding-top:4px;font-size:14px;line-height:1.4;overflow-wrap:anywhere}
${t} .tg-h-dan{padding:7px 0 5px;font-family:${f.miring};font-style:italic;font-size:24px;line-height:1}
${t} .tg-h-kaki{margin-top:auto;margin-right:48px;padding-top:22px}
${t} .tg-h-hl{display:block;height:1px;margin-bottom:10px;background:${l.tinta};transform-origin:0 50%}
/* rupa SAMPUL benda halaman pertama (sebelum diketuk + titik awal ritual) */
${c} .tg-rel{transform:${$}}
${c} .tg-h{transform:translateX(calc(var(--tg-i) * ${-.17}em))}
${c} .tg-rel-tgl-isi{transform:translate3d(0,115%,0)}
${c} .tg-garis{transform:translateX(calc(${w(a.garis)} - ${n.garis}px))}
${c} .tg-foto{transform:${u.praBingkai}}
${c} .tg-foto-isi{transform:${u.praIsi}}
/* pemilih berkelas (bukan >*): pemilih semesta di bawah kelas akar membuat SELURUH dokumen dihitung ulang saat diketuk */
${c} .tg-n{transform:translate3d(0,115%,0)}
${c} .tg-h-hl{transform:scaleX(0)}
/* BABAK 2 + 3 */
@keyframes tg-rel{to{transform:translate(0px,0px) rotate(-90deg) scale(1)}}
@keyframes tg-asal{to{transform:none}}
${u.keyframes}
${p} .tg-h{animation:tg-asal ${e.huruf.lama}s ${g} calc(${e.huruf.tunda}s + var(--tg-i) * ${e.huruf.selang}s) both}
${p} .tg-rel{animation:tg-rel ${e.nama.lama}s ${g} ${e.nama.tunda}s both}
${p} .tg-garis{animation:tg-asal ${e.garis.lama}s ${g} ${e.garis.tunda}s both}
${p} .tg-foto{animation:tg-foto-b ${e.foto.lama}s linear ${e.foto.tunda}s both}
${p} .tg-foto-isi{animation:tg-foto-i ${e.foto.lama}s linear ${e.foto.tunda}s both}
${b}
${p} .tg-n{animation:tg-asal ${e.teks.lama}s ${h} var(--tg-t,${e.teks.mulai}s) both}
${p} .tg-rel-tgl-isi{animation:tg-asal ${e.teks.lama}s ${h} ${e.teks.mulai}s both}
${p} .tg-h-hl{animation:tg-asal ${e.teks.lama}s ${h} var(--tg-t,${e.teks.mulai}s) both}
/* ---------- BADAN: garis lajur menerus, teks rata kiri, langsung tampil */
${t}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${t} .kh-isi{background:linear-gradient(${l.tinta},${l.tinta}) ${n.garis}px 0/1px 100% no-repeat ${l.kertas};color:${l.tinta};counter-reset:tg-no 1}
${t} .kh-sek{counter-increment:tg-no;min-height:320px;padding:58px ${n.kanan}px 56px ${n.isi}px;text-align:left;overflow:hidden;overflow:clip;background:transparent}
${t} .kh-sek-isi{max-width:none;margin:0}
${t} .tg-lajur{position:absolute;inset:0;pointer-events:none}
${t} .tg-atas{position:absolute;left:${n.isi}px;right:0;top:0;height:1px;background:${l.tinta}}
${t} .tg-b-rel{left:${n.relKiri}px;top:calc(50% + 150px);width:300px;height:1.1em}
${t} .tg-rel-b{position:absolute;left:0;top:0;width:300px;height:1.1em;transform-origin:0 0;transform:rotate(-90deg)}
${t} .tg-b-kotak{left:${n.garis-4}px;top:96px;width:9px;height:9px}
${t} .tg-b-kotak i i{display:block;width:9px;height:9px;background:${l.tinta}}
${t} .tg-b-silang{right:5px;top:22px;width:13px;height:13px}
${t} .tg-b-silang i i{display:block;width:13px;height:13px;background:linear-gradient(${l.tinta},${l.tinta}) 50% 0/1px 100% no-repeat,linear-gradient(${l.tinta},${l.tinta}) 0 50%/100% 1px no-repeat}
${t} .tg-b-bilah{right:0;top:38%;width:7px;height:84px}
${t} .tg-b-bilah i i{display:block;width:7px;height:84px;background:${l.tinta}}
${t} .kh-sek:nth-of-type(even) .tg-b-bilah{top:64%;height:52px}
${t} .kh-sek:nth-of-type(even) .tg-b-bilah i i{height:52px}
${t} .kh-sek:nth-of-type(even) .tg-b-kotak{top:auto;bottom:120px}
${t} .kh-sek:nth-of-type(3n) .tg-b-silang{top:auto;bottom:26px}
${t} .kh-kepala{margin-bottom:8px}
${t} .kh-kecil{font-family:${f.grotesk};font-size:10px;font-weight:600;letter-spacing:.16em;color:${l.tinta}}
${t} .kh-kepala .kh-kecil::before,${t} .kh-sek-isi>.kh-kecil:first-child::before{content:counter(tg-no,decimal-leading-zero) ' — '}
${t} .kh-judul{margin-top:12px;font-family:${f.grotesk};font-size:38px;font-weight:700;line-height:1.04;letter-spacing:-.03em;color:${l.tinta}}
${t} .kh-p{font-family:${f.grotesk};font-size:15px;line-height:1.55;color:${l.tinta}}
${t} .kh-salam,${t} .kh-pengantar,${t} .kh-sek-isi>.kh-p{margin-top:14px}
${t} .kh-ayat blockquote{margin-top:16px;font-family:${f.miring};font-size:23px;font-style:italic;line-height:1.4;color:${l.tinta}}
${t} .kh-ayat .kh-kecil{margin-top:16px;color:${l.tinta}}
${t} .kh-ayat .kh-kecil:not(:first-child)::before{content:none}
${t} .tg-hl{display:block;height:1px;margin-top:22px;background:${l.tinta}}
${t} .tg-ph{border-radius:0!important;box-shadow:none!important;overflow:hidden;overflow:clip;background:${l.kertas2}}
${t} .tu-fb{border-radius:0!important;box-shadow:none!important;overflow:hidden;overflow:clip}
/* isi foto 7% lebih tinggi di tiap sisi (ruang geser paralaks); inset supaya tetap benar di bingkai ber-aspect-ratio */
${t} .tg-ph>.kh-foto-isi,${t} .tg-ph>img{position:absolute!important;inset:-7% 0;display:block;width:100%;height:114%;object-fit:cover}
${t} .tg-ph>.kh-foto-isi{width:auto;height:auto}
${t} .kh-orang{margin-top:28px}
${t} .kh-orang .kh-bfoto{width:150px;height:196px;margin:0 0 16px}
${t} .kh-berdua .kh-bfoto{width:100%;height:auto;aspect-ratio:4/5}
${t} .kh-nama{font-family:${f.grotesk};font-size:30px;font-weight:700;line-height:1.08;letter-spacing:-.02em;color:${l.tinta}}
${t} .kh-nama.kh-panjang{font-size:22px}
${t} .kh-ortu{margin-top:10px;font-family:${f.grotesk};font-size:15px;line-height:1.5;color:${l.tinta}}
${t} .kh-ortu b{font-size:10px;font-weight:600;letter-spacing:.16em;color:${l.tinta}}
${t} .kh-ig{font-size:14px;letter-spacing:.02em;color:${l.tinta};opacity:1}
${t} .kh-dan{margin-top:20px;font-family:${f.miring};font-size:40px;font-style:italic;line-height:1;color:${l.tinta}}
/* acara: jam jadi gambar */
${t} .tg-acara{position:relative;margin-top:20px}
${t} .tg-jam{margin-left:-3px;font-size:clamp(76px,26.6vw,108px);font-weight:700;line-height:1;letter-spacing:-.05em;white-space:nowrap;color:${l.tinta}}
${t} .tg-acara-nama{margin-top:6px;font-size:22px;font-weight:700;line-height:1.2}
${t} .tg-acara-tgl,${t} .tg-acara-jam,${t} .tg-acara-alamat{font-size:15px;line-height:1.5;color:${l.tinta}}
${t} .tg-acara-tgl{margin-top:6px}
${t} .tg-acara-tempat{margin-top:8px;font-size:15px;font-weight:700;line-height:1.4}
${t} .tg-tautan{display:flex;align-items:center;justify-content:space-between;min-height:44px;margin-top:14px;padding:0 14px;border:1px solid ${l.tinta};color:${l.tinta};text-decoration:none}
${t} .tg-tautan::after{content:'→';font-size:17px;letter-spacing:0}
/* hitung mundur: blok biru tinta sampai tepi kanan */
${t} .kh-hitung{gap:6px;margin:18px -${n.kanan}px 0 0;padding:20px ${n.kanan}px 20px 18px;background:${l.tinta};color:${l.kertas}}
${t} .kh-hitung>div{padding:0;border:0;background:transparent;text-align:left}
${t} .kh-hitung b{font-family:${f.grotesk};font-size:44px;font-weight:700;letter-spacing:-.04em;color:${l.kertas}}
${t} .kh-hitung span{margin-top:6px;font-family:${f.grotesk};font-size:10px;font-weight:600;letter-spacing:.16em;color:${l.kertas}}
${t} .kh-babak{margin-top:22px;padding-top:16px;border-top:1px solid ${l.tinta}}
${t} .kh-babak .kh-kecil::before{content:none}
${t} .kh-babak h3{font-family:${f.grotesk};font-size:24px;font-weight:700;line-height:1.12;letter-spacing:-.01em;color:${l.tinta}}
${t} .kh-galeri{gap:10px;margin-top:20px;padding:0}
${t} .kh-galeri>.kh-bfoto{position:relative;height:auto!important}
${t} .kh-btn{min-height:46px;margin-top:16px;padding:0 18px;border:1px solid ${l.tinta};border-radius:0;color:${l.tinta};font-family:${f.grotesk};font-size:10.5px;font-weight:600;letter-spacing:.16em}
${t} .kh-btn-isi{background:${l.tinta};border-color:${l.tinta};color:${l.kertas}}
${t} .kh-f label,${t} .kh-f legend{font-family:${f.grotesk};font-size:10px;font-weight:600;letter-spacing:.16em;color:${l.tinta}}
${t} .kh-f input[type=text],${t} .kh-f textarea,${t} .kh-step input{border:0;border-bottom:1px solid ${l.tinta};border-radius:0;background:transparent;color:${l.tinta};font-family:${f.grotesk};font-size:16px}
${t} .kh-f input[type=text],${t} .kh-f textarea{padding:10px 0}
${t} .kh-pilih label,${t} .kh-step button{border-radius:0;border-color:${l.tinta};color:${l.tinta};font-family:${f.grotesk};font-size:15px}
${t} .kh-catat{font-family:${f.grotesk};font-size:15px}
${t} .kh-uc{border-top:1px solid ${l.tinta}}
${t} .kh-uc b{font-family:${f.grotesk};font-size:15px;font-weight:700;letter-spacing:0;color:${l.tinta}}
${t} .kh-uc span{font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${l.tinta};opacity:1}
${t} .kh-uc p{font-family:${f.grotesk};font-size:15px}
${t} .kh-rek{padding:18px 0 4px;border:0;border-top:1px solid ${l.tinta};background:transparent;color:${l.tinta}}
${t} .kh-rek .kh-kecil::before{content:none}
${t} .kh-nomor{font-family:${f.grotesk};font-size:30px;font-weight:700;letter-spacing:-.02em}
${t} .kh-an{font-family:${f.grotesk};font-size:15px}
${t} .kh-qris{margin:20px 0 0;border:1px solid ${l.tinta}}
${t} .kh-kado .kh-p{font-size:15px}
${t} .kh-kado .kh-kecil::before{content:none}
${t} .kh-tutup-nama{font-family:${f.grotesk};font-size:44px;font-weight:700;line-height:1.3;letter-spacing:-.03em;white-space:nowrap;overflow:hidden;color:${l.tinta}}
${t} .kh-tutup-kami{margin-top:18px}
${t} .kh-tutup-kami::before{content:none!important}
${t} .kh-kel{font-family:${f.grotesk};font-size:15px;color:${l.tinta}}
${t} .kh-warna{justify-content:flex-start}
${t} .kh-kosong{color:${l.tinta}}
${t} .kh-isi .tu-ics,${t} .kh-isi .tu-video-luar{font-size:14px;color:${l.tinta}}
/* ---------- PARALAKS GULIR: kelompok garis/angka (jam, hitung mundur) lebih lambat dari teks */
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${t}.kh-terbuka .tg-jam{animation:tg-jam linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${t}.kh-terbuka .kh-hitung{animation:px-dari-kanan linear both;animation-timeline:view();animation-range:entry 0% entry 100%}
${t}.kh-terbuka .tg-rel{animation:tg-rel-gulir linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
}}
/* angka jam bergeser MENDATAR ke kanan saja (tidak menimpa nama acara di bawahnya, tidak melewati garis lajur di kiri) */
@keyframes tg-jam{from{transform:none}to{transform:translate3d(18px,0,0)}}
@keyframes tg-rel-gulir{from{transform:translate(0px,0px) rotate(-90deg) scale(1)}to{transform:translate(0px,-70px) rotate(-90deg) scale(1)}}
${nt(t)}
@media (prefers-reduced-motion:reduce){${t} .tg-sampul *,${t} .tg-hero *,${t} .kh-isi *{animation:none!important}}
`}function Et(t,a,n,e,g){const r=t-Math.max(0,a-1)*(I.jarak-I.rapat)*n,h=B.huruf*g/n;if(!(r>0)||!(e>0)||!(n>0))return Math.round(h*1e3)/1e3;const c=(e-2*B.namaTepi*g)/r;return Math.round(Math.min(h,c)*1e3)/1e3}function Kt(t,a){const n=t.querySelector(".tg-rel"),e=n?.querySelector(".tg-rel-nama");if(!n||!e||typeof window>"u"||typeof getComputedStyle!="function")return;let g=!0;const r=()=>{if(!g)return;const p=parseFloat(getComputedStyle(n).fontSize)||I.huruf,u=parseFloat(t.style.getPropertyValue("--tu-layar"))||720,m=parseFloat(t.style.getPropertyValue("--tu-skala"))||1,b=e.offsetWidth;b&&t.style.setProperty("--tg-k",String(Et(b,e.children.length,p,u,m)))};r(),dt(t,a,r);let h=null;typeof ResizeObserver=="function"&&(h=new ResizeObserver(r),h.observe(n)),document.fonts?.ready?.then(r),a.padaBersih(()=>{g=!1,h?.disconnect()})}const Ft={tema:Pt,idAkar:"minimalisTegak",aw:"tg",durasiBuka:Tt,kamus:H(),adegan:"studio",bingkai:Lt,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:_t,sampul:St,hero:Bt,tirai:Ut,ganti:{acara:(t,a)=>Rt(t,a)},sesudah:(t,a)=>{Z(t,a),Kt(t,a),tt(t,a)}},gt="elegan-jilid-satu",Dt="#eleganJilidSatu",K=O,F=`(${at}) * 1px`,s={kertas:"#F2ECDF",kertas2:"#E7DFCE",tinta:"#5A1A16"},d={judul:"'Libre Caslon Display','Playfair Display',Georgia,serif",teks:"'Libre Caslon Text','Cormorant Garamond',Georgia,serif"},ot={punggung:22,bingkai:{kiri:36,kanan:14,tepi:14},tengah:11,kata:62,dan:24,y:[97,142,189],lebarKata:278,pelatAtas:250,pelatMin:60,bawah:224,bawahMin:160,bawahTepi:34,sela:24},st={tepi:22,judulAtas:58,judul:40,judulMin:22,pelatAtas:124,rasio:.8,sisaLebar:110,sisaTinggi:424,tanpaFoto:130},It={pergi:{lama:.7,selang:.08},bingkai:{tunda:.1,lama:1.5},kata:[{tunda:.38,lama:1.3},{tunda:.5,lama:1.2},{tunda:.26,lama:1.3}],pelat:{tunda:.62,lama:1.3},kepala:{tunda:1.7,lama:.7},teks:{mulai:1.95,selang:.075,lama:.62}},Ct=3200,Gt=.45,T={bab:{id:"Bab",en:"Chapter"},undang:{id:"Dengan penuh syukur, kami mengundang Anda untuk hadir dan memberi doa restu pada hari pernikahan kami.",en:"With grateful hearts, we invite you to join us and give your blessing on our wedding day."},putri:{id:"putri",en:"daughter of"},putra:{id:"putra",en:"son of"},pukul:{id:"Pukul",en:"At"},lanjut:{id:"lanjut ke Bab II",en:"continue to Chapter II"},tersisa:{id:"Tersisa %n hari menuju halaman berikutnya.",en:"%n days until the next page."}},Jt={id:gt,nama:"Jilid Satu",keluarga:"elegan",deskripsi:"Sampulnya halaman judul buku: nama kalian, bingkai garis ganda, punggung marun. Diketuk, judul merapat di atas foto dan bab pertama dimulai.",palet:{kertas:s.kertas,kertas2:s.kertas2,tinta:s.tinta,aksen:s.tinta,aksen2:s.tinta,lain:{}},font:{script:d.judul,serif:d.teks,sans:d.teks,urlStylesheet:null},pembuka:"jilid-satu",lapisanGerak:[],dukungTanpaFoto:!0,...q("Bab buku"),kurasi:"tayang",pratinjau:`tema/pratinjau/${gt}.jpg`,paket:"basic"};function Nt(t,a){if(t===null||!Number.isFinite(t)||!Number.isFinite(a))return null;const n=Math.floor((t-a)/864e5);return n>0?n:null}function Ht(t,a){const n=t.data.bagian.sampul.isi,e=a.tanggal(),[g,r]=a.nama(),[h,c]=G(n.sapaanTamu),p=t.namaTamu({class:"js-c-tamu"})??(c?i("p",{class:"js-c-tamu"},c):null);if(p)for(const b of ft(p.textContent??"").split(" ").filter(Boolean))p.classList.add(b.replace("tg-","js-"));const u=t.acaraUtama,m=et(u?.tanggal);return i("div",{class:"js-sampul"},i("i",{class:"js-c-bingkai","aria-hidden":"true"}),i("div",{class:"js-c-punggung","aria-hidden":"true"},i("span",{},`${g} & ${r}${m?`  ·  ${m}`:""}`)),i("p",{class:"js-k js-c js-c-judul"},n.judul),i("div",{class:"js-c js-c-bawah"},i("div",{class:"js-c-tgl"},e?i("p",{class:"js-c-hari"},e.panjang):null,u&&/^\d{2}:\d{2}$/.test(u.jamMulai)?i("p",{class:"js-k"},`${a.l(T.pukul)} ${$t(u.jamMulai)} ${u.zona}`):null,i("i",{class:"js-c-hl","aria-hidden":"true"},i("i",{}))),i("div",{class:"js-c-kepada"},i("p",{class:"js-k"},h),p),t.tombolBuka(i("button",{type:"button",class:"js-c-buka"},i("span",{class:"js-k"},n.teksTombol)))))}function qt(t,a,n){return t.classList.add("px-foto"),t.setAttribute(j,""),i("div",{class:`js-ph-luar ${n}`},i("div",{class:"kh-foto js-ph"},t))}function C(t,a,...n){return i("div",{class:`js-m ${a}`.trim()},i("div",{class:`js-n js-d${t}`},...n))}function ct(t,a,n,e,g){const r=a.namaLengkap||a.namaPanggilan,[h,c]=ut(a,t.t("dari"));return i("div",{class:`js-h-kol ${g}`},C(e,"",i("p",{class:"js-h-nama",...t.ketuk("nama")},r)),c?C(e+1,"",i("p",{class:"js-h-ortu",...t.ketuk("nama")},i("span",{class:"js-k"},h||n)," ",c)):null)}function Wt(t,a){const[n,e]=a.nama(),[g,r]=t.pasangan,h=t.foto(t.data.bagian.sampul.isi.foto),c=h?Q(t,{info:h,sasaran:"sampul",ulang:0},"js-gbr",!0):i("div",{class:"js-gbr js-polos","aria-hidden":"true"},i("span",{},"&"));return i("section",{class:`kh-hero js-hero${h?"":" js-tanpa"}`},i("div",{class:"js-kepala gu-lewati"},i("p",{class:"js-k"},`${a.l(T.bab)} I`),i("p",{class:"js-k","aria-hidden":"true"},"1"),i("i",{"aria-hidden":"true"})),t.paskan(i("p",{class:"js-judul gu-lewati",...t.ketuk("nama")},i("span",{class:"js-j js-j0"},n),i("span",{class:"js-j js-ja"}," & "),i("span",{class:"js-j js-j2"},e)),st.judulMin),i("div",{class:"js-pelat gu-lewati"},i("div",{class:"js-pelat-isi"},i("div",{class:"js-pelat-geser px-foto-hero",[j]:""},c))),i("div",{class:"js-isi gu-lewati"},C(0,"",i("p",{class:"js-h-undang"},a.l(T.undang))),i("i",{class:"js-h-hl js-d2","aria-hidden":"true"}),i("div",{class:[g,r].some(p=>(p.namaLengkap||p.namaPanggilan).length>24)?"js-h-dua js-h-tumpuk":"js-h-dua"},ct(t,g,a.l(g===t.wanita?T.putri:T.putra),3,""),ct(t,r,a.l(r===t.wanita?T.putri:T.putra),4,"js-h-kanan")),C(6,"js-h-kaki",i("p",{class:"js-h-lanjut","aria-hidden":"true"},a.l(T.lanjut),i("span",{class:"js-h-turun"},"↓")))))}function Xt(t,a,n){return i("div",{class:"js-lajur","aria-hidden":"true"},i("div",{class:"js-bab"},i("span",{class:"js-k js-bab-no"}),i("span",{class:"js-k js-bab-nama","data-bab":n.l(T.bab)})),i("i",{class:"js-atas px-garis",[j]:""}),z("js-b-paraf",1,"kiri",i("i",{},"§")),z("js-b-punggung",2,"kiri",i("i",{})),z("js-b-wajik",3,"kanan",i("i",{})),z("js-b-pita",4,"atas",i("i",{})))}function Yt(t,a){const n=t.data.bagian.acara.isi.daftar;return i("section",{class:"kh-sek kh-s-acara"},i("div",{class:"kh-sek-isi"},a.kepala("acara"),...n.map(e=>i("div",{class:"js-acara"},i("p",{class:"js-romawi","aria-hidden":"true",[j]:""}),i("div",{class:"js-acara-isi"},i("p",{class:"js-acara-nama"},e.nama),W(t,e,"js-acara-tgl"),i("p",{class:"js-acara-jam"},V(e)),X(t,e,"js-acara-tempat","js-acara-alamat"),Y(t,e,a,"js-tautan js-k")),i("i",{class:"js-hl px-garis","aria-hidden":"true",[j]:""})))))}function Ot(t,a,n){const e=n();if(!e)return e;const g=Nt(yt(t.acaraUtama),Date.now()),r=e.querySelector(".kh-hitung");return g!==null&&r&&r.before(i("p",{class:"js-tersisa"},`“${a.l(T.tersisa).replace("%n",String(g))}”`)),e}function Vt(){const t=Dt,a=ot,n=st,e=It,g="cubic-bezier(.7,0,.2,1)",r="cubic-bezier(.5,0,.8,.6)",h="cubic-bezier(.2,.7,.2,1)",c=`${t}:not(.kh-terbuka)`,p=`${t}.kh-membuka`,u=Array.from({length:8},($,y)=>`${p} .js-d${y}{--js-t:${(e.teks.mulai+y*e.teks.selang).toFixed(3)}s}`).join(`
`),m=`translate(calc(${w(a.tengah)}),calc(${w(a.pelatAtas)} - ${n.pelatAtas}px)) scale(calc(var(--js-ph) * ${L} * ${n.rasio} / var(--js-fw)))`,b=($,y)=>`translate(calc(${w(a.tengah)} + ${y}px),calc(${w(a.y[$])} - ${n.judulAtas+22}px)) scale(calc(${$===1?1:a.kata} * ${L} / ${$===1?1:n.judul}))`;return`
/* LAYAR PENDEK (juri d156-2 + ukur-atas 360x560: pelat menimpa tanggal). Tinggi kanvas yang terlihat = 720 - 2 x pangkas.
   Blok bawah memendek dari ${a.bawah} sampai ${a.bawahMin} px, lalu pelat mengisi sisanya (paling kecil ${a.pelatMin} px), selalu ${a.sela} px di atas blok bawah. */
${t}{--js-gb:min(${a.bawah},max(${a.bawahMin},${720-a.pelatAtas-a.bawahTepi-a.sela-82} - 2 * var(--tu-pangkas,0)));--js-ph:max(${a.pelatMin},${720-a.pelatAtas-a.bawahTepi-a.sela} - 2 * var(--tu-pangkas,0) - var(--js-gb));background:${s.kertas};color:${s.tinta};font-family:${d.teks}}
${t} .js-hero{--js-fw:min(var(--pg-w,360) - ${n.sisaLebar},(var(--pg-h,720) - ${n.sisaTinggi}) * ${n.rasio})}
${t} .js-hero.js-tanpa{--js-fw:${n.tanpaFoto}}
${t} .js-k{font-family:${d.teks};font-size:10px;font-weight:400;line-height:1.4;letter-spacing:.2em;text-transform:uppercase}
/* ---------- SAMPUL: hanya benda yang PERGI (punggung, bingkai, label, tanggal, Kepada, tombol). Tembus pandang. */
${t} .js-sampul{position:relative;width:360px;height:720px;background:transparent;color:${s.tinta};font-family:${d.teks}}
${t} .js-c-punggung{position:absolute;left:calc(${F});top:0;bottom:0;width:${a.punggung}px;background:${s.tinta};color:${s.kertas};overflow:hidden}
${t} .js-c-punggung span{position:absolute;left:4px;bottom:calc(${K} + 20px);width:600px;height:14px;font-size:10px;line-height:14px;letter-spacing:.2em;text-transform:uppercase;white-space:pre;transform-origin:0 100%;transform:rotate(-90deg) translate(0,14px)}
${t} .js-c-bingkai{position:absolute;left:calc(${a.bingkai.kiri}px + ${F});right:calc(${a.bingkai.kanan}px + ${F});top:calc(${K} + ${a.bingkai.tepi}px);bottom:calc(${K} + ${a.bingkai.tepi}px);border:1px solid ${s.tinta}}
${t} .js-c-bingkai::after{content:'';position:absolute;inset:4px;border:1px solid ${s.tinta}}
${t} .js-c{position:absolute;left:calc(${a.bingkai.kiri+20}px + ${F});right:calc(${a.bingkai.kanan+20}px + ${F});text-align:center}
${t} .js-c-judul{top:calc(${K} + 42px);white-space:nowrap;overflow:hidden}
${t} .js-c-bawah{bottom:calc(${K} + ${a.bawahTepi}px);height:calc(var(--js-gb) * 1px);display:flex;flex-direction:column}
${t} .js-c-hari{font-size:14px;line-height:1.3}
${t} .js-c-tgl .js-k{margin-top:6px}
${t} .js-c-hl{position:relative;display:block;width:40px;height:9px;margin:12px auto 0;background:linear-gradient(${s.tinta},${s.tinta}) 0 50%/100% 1px no-repeat}
${t} .js-c-hl i{position:absolute;left:16px;top:1px;width:7px;height:7px;background:${s.tinta}}
${t} .js-c-kepada{margin-top:10px}
${t} .js-c-tamu{margin-top:3px;font-family:${d.teks};font-style:normal;font-size:18px;line-height:1.24;overflow-wrap:anywhere;color:${s.tinta}}
${t} .js-c-tamu.js-t2{font-size:15.5px}
${t} .js-c-tamu.js-t3{font-size:14px}
${t} .js-c-buka{display:flex;align-items:center;justify-content:center;width:100%;height:40px;margin-top:auto;padding:0;border:0;border-radius:0;background:${s.tinta};color:${s.kertas};cursor:pointer;flex:none}
/* gerak hidup sampul diam (transform saja): wajik berputar, tulisan punggung bergeser pelan, foto bernapas */
@keyframes js-wajik{0%,100%{transform:rotate(45deg)}50%{transform:rotate(225deg)}}
@keyframes js-punggung{0%,100%{transform:rotate(-90deg) translate(0,14px)}50%{transform:rotate(-90deg) translate(14px,14px)}}
@keyframes js-napas{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
@keyframes js-turun{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}
${t} .js-c-hl i{transform:rotate(45deg);animation:js-wajik 7s ease-in-out infinite}
${t} .js-c-punggung span{animation:js-punggung 12s ease-in-out infinite}
${t} .js-gbr{animation:js-napas 11s ease-in-out infinite}
${t} .js-h-turun{display:inline-block;margin-left:6px;font-style:normal;animation:js-turun 2.2s ease-in-out infinite}
${it(t,".js-gbr,.js-h-turun")}
/* BABAK 1: punggung keluar kiri, bingkai melebar keluar layar, label naik, sisanya turun (tanpa pudar) */
@keyframes js-ke-kiri{to{transform:translate3d(-60px,0,0)}}
@keyframes js-ke-atas{to{transform:translate3d(0,-100px,0)}}
@keyframes js-ke-bawah{to{transform:translate3d(0,120px,0)}}
@keyframes js-ke-bawah2{to{transform:translate3d(0,200px,0)}}
@keyframes js-ke-bawah3{to{transform:translate3d(0,300px,0)}}
@keyframes js-melebar{to{transform:scale(2.5)}}
${p} .js-c-punggung{animation:js-ke-kiri ${e.pergi.lama}s ${r} 0s both}
${p} .js-c-bingkai{animation:js-melebar ${e.bingkai.lama}s ${g} ${e.bingkai.tunda}s both}
${p} .js-c-judul{animation:js-ke-atas ${e.pergi.lama}s ${r} 0s both}
${p} .js-c-buka{animation:js-ke-bawah ${e.pergi.lama}s ${r} 0s both;pointer-events:none}
${p} .js-c-kepada{animation:js-ke-bawah2 ${e.pergi.lama+.1}s ${r} ${e.pergi.selang}s both}
${p} .js-c-tgl{animation:js-ke-bawah3 ${e.pergi.lama+.24}s ${r} ${e.pergi.selang*2}s both}
/* ---------- HALAMAN PERTAMA = panggung */
${t} .js-hero{position:relative;height:auto;min-height:calc(${v});overflow:hidden;overflow:clip;background:${s.kertas};color:${s.tinta};text-align:left}
${t} .js-kepala{position:absolute;left:${n.tepi}px;right:${n.tepi}px;top:24px;height:21px;display:flex;justify-content:space-between}
${t} .js-kepala i{position:absolute;left:0;right:0;bottom:0;height:1px;background:${s.tinta}}
${t} .js-judul{position:absolute;left:${n.tepi}px;right:${n.tepi}px;top:${n.judulAtas}px;margin:0;font-family:${d.judul};font-size:${n.judul}px;font-weight:400;line-height:1.1;text-align:center;white-space:nowrap;color:${s.tinta}}
${t} .js-j{display:inline-block;vertical-align:baseline;transform-origin:50% 50%}
${t} .js-ja{font-family:${d.teks};font-style:italic;font-size:max(.6em,14px)}
${t} .js-pelat{position:absolute;left:calc((${D} - var(--js-fw) * 1px) / 2);top:${n.pelatAtas}px;width:calc(var(--js-fw) * 1px);height:calc(var(--js-fw) * 1px / ${n.rasio});outline:1px solid ${s.tinta};outline-offset:4px;transform-origin:50% 0}
${t} .js-pelat-isi{position:absolute;inset:0;overflow:hidden;overflow:clip;background:${s.kertas2}}
${t} .js-pelat-geser{position:absolute;inset:0}
${t} .js-gbr{position:absolute;left:0;top:-7%;width:100%;height:114%;display:block;object-fit:cover;object-position:50% 35%;filter:sepia(.25) saturate(.8)}
${t} .js-polos{display:flex;align-items:center;justify-content:center;background:${s.kertas};filter:none}
${t} .js-polos span{font-family:${d.teks};font-style:italic;font-size:calc(var(--js-fw) * .8px);line-height:1;color:${s.tinta}}
${t} .js-m{overflow:hidden;overflow:clip}
${t} .js-isi{position:relative;display:flex;flex-direction:column;min-height:calc(${v});padding:calc(${n.pelatAtas+10}px + var(--js-fw) * 1px / ${n.rasio}) ${n.tepi}px 14px}
/* ruang atas-bawah di DALAM kotak potong: huruf awal 58 px tidak boleh terpotong (uji pendopo-ruang) */
${t} .js-h-undang{min-height:84px;padding:14px 0 12px;font-size:14px;line-height:1.62}
${t} .js-h-undang::first-letter{float:left;font-family:${d.judul};font-size:58px;line-height:.86;padding:5px 7px 0 0}
${t} .js-h-hl{display:block;height:1px;margin:4px 0 12px;background:${s.tinta};transform-origin:0 50%}
${t} .js-h-dua{display:grid;grid-template-columns:1fr 1fr;gap:16px}
${t} .js-h-kanan{text-align:right}
/* nama panjang bergelar: dua kolom jadi satu kolom (kolom 150 px mematahkan nama jadi 4 baris) */
${t} .js-h-tumpuk{grid-template-columns:1fr;gap:12px}
${t} .js-h-tumpuk .js-h-kanan{text-align:left}
${t} .js-h-nama{font-style:italic;font-size:16px;line-height:1.25;overflow-wrap:anywhere;padding-bottom:4px}
${t} .js-h-ortu{font-size:14px;line-height:1.45;overflow-wrap:anywhere}
${t} .js-h-ortu .js-k{letter-spacing:.14em}
${t} .js-h-kaki{margin-top:auto;padding-top:16px;padding-right:0;text-align:center}
${t} .js-h-lanjut{font-style:italic;font-size:14px;line-height:1.5}
/* rupa SAMPUL benda halaman pertama (sebelum diketuk + titik awal ritual). Kata judul: --js-t0..2 ditulis skrip. */
${c} .js-j0{transform:var(--js-t0,${b(0,38)})}
${c} .js-ja{transform:var(--js-t1,${b(1,0)})}
${c} .js-j2{transform:var(--js-t2,${b(2,-36)})}
${c} .js-pelat{transform:${m}}
${c} .js-kepala{transform:translate3d(0,-70px,0)}
${c} .js-n{transform:translate3d(0,115%,0)}
${c} .js-h-hl{transform:scaleX(0)}
/* BABAK 2 + 3 */
@keyframes js-asal{to{transform:none}}
${[0,1,2].map($=>`@keyframes js-kata${$}{${Gt*100}%{transform:var(--js-m${$},none)}to{transform:none}}`).join(" ")}
${p} .js-j0{animation:js-kata0 ${e.kata[0].lama}s ${g} ${e.kata[0].tunda}s both}
${p} .js-ja{animation:js-kata1 ${e.kata[1].lama}s ${g} ${e.kata[1].tunda}s both}
${p} .js-j2{animation:js-kata2 ${e.kata[2].lama}s ${g} ${e.kata[2].tunda}s both}
${p} .js-pelat{animation:js-asal ${e.pelat.lama}s ${g} ${e.pelat.tunda}s both}
${p} .js-kepala{animation:js-asal ${e.kepala.lama}s ${h} ${e.kepala.tunda}s both}
${u}
${p} .js-n{animation:js-asal ${e.teks.lama}s ${h} var(--js-t,${e.teks.mulai}s) both}
${p} .js-h-hl{animation:js-asal ${e.teks.lama}s ${h} var(--js-t,${e.teks.mulai}s) both}
/* ---------- BADAN: bab bernomor, kepala halaman, teks rata kiri, langsung tampil */
${t}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${t} .kh-isi{background:${s.kertas};color:${s.tinta};counter-reset:js-bab 1}
${t} .kh-sek{counter-increment:js-bab;min-height:320px;padding:62px ${n.tepi}px 50px;text-align:left;overflow:hidden;overflow:clip;background:transparent}
${t} .kh-sek-isi{max-width:none;margin:0}
${t} .js-lajur{position:absolute;inset:0;pointer-events:none}
${t} .js-bab{position:absolute;left:${n.tepi}px;right:${n.tepi}px;top:24px;display:flex;justify-content:space-between}
${t} .js-bab-no::before{content:counter(js-bab)}
${t} .js-bab-nama::before{content:attr(data-bab) ' ' counter(js-bab,upper-roman)}
${t} .kh-sek:nth-of-type(odd) .js-bab{flex-direction:row-reverse}
${t} .js-atas{position:absolute;left:${n.tepi}px;right:${n.tepi}px;top:44px;height:1px;background:${s.tinta}}
${t} .js-b-paraf{left:5px;top:42%;width:12px;height:18px}
${t} .js-b-paraf i i{display:block;font-family:${d.teks};font-size:15px;line-height:18px;color:${s.tinta}}
${t} .js-b-punggung{left:0;top:96px;width:4px;height:96px}
${t} .js-b-punggung i i{display:block;width:4px;height:96px;background:${s.tinta}}
${t} .js-b-wajik{right:7px;top:62%;width:8px;height:8px}
${t} .js-b-wajik i i{display:block;width:8px;height:8px;background:${s.tinta};transform:rotate(45deg)}
${t} .js-b-pita{right:4px;top:0;width:11px;height:74px}
${t} .js-b-pita i i{display:block;width:11px;height:74px;background:linear-gradient(135deg,${s.tinta} 50%,transparent 50.5%) 0 100%/50.5% 7px no-repeat,linear-gradient(225deg,${s.tinta} 50%,transparent 50.5%) 100% 100%/50.5% 7px no-repeat,linear-gradient(${s.tinta},${s.tinta}) 0 0/100% calc(100% - 6.5px) no-repeat}
${t} .kh-sek:nth-of-type(even) .js-b-punggung{top:auto;bottom:90px;height:60px}
${t} .kh-sek:nth-of-type(even) .js-b-punggung i i{height:60px}
${t} .kh-sek:nth-of-type(even) .js-b-wajik{top:30%}
${t} .kh-sek:nth-of-type(3n) .js-b-paraf{top:70%}
${t} .kh-sek:nth-of-type(odd) .js-b-pita{height:48px}
${t} .kh-sek:nth-of-type(odd) .js-b-pita i i{height:48px}
${t} .kh-kepala{margin-bottom:8px}
${t} .kh-kecil{font-family:${d.teks};font-size:10px;font-weight:400;letter-spacing:.2em;color:${s.tinta}}
${t} .kh-judul{margin-top:8px;font-family:${d.judul};font-size:46px;font-weight:400;line-height:1.04;color:${s.tinta}}
${t} .kh-p{font-family:${d.teks};font-size:15px;line-height:1.62;color:${s.tinta}}
${t} .kh-salam,${t} .kh-pengantar,${t} .kh-sek-isi>.kh-p{margin-top:14px}
${t} .kh-ayat blockquote{margin-top:14px;font-family:${d.teks};font-size:21px;font-style:italic;line-height:1.45;color:${s.tinta}}
${t} .kh-ayat .kh-kecil{margin-top:16px;color:${s.tinta}}
${t} .js-hl{display:block;grid-column:1/-1;height:1px;margin-top:20px;background:${s.tinta}}
${t} .js-ph-luar{padding:5px}
${t} .js-ph{width:100%;height:100%;outline:1px solid ${s.tinta};outline-offset:4px;border-radius:0!important;box-shadow:none!important;overflow:hidden;overflow:clip;background:${s.kertas2}}
${t} .tu-fb{border-radius:0!important;box-shadow:none!important;outline:1px solid ${s.tinta};outline-offset:4px;overflow:hidden;overflow:clip}
${t} .tu-fb-penyela{width:calc(100% - 10px)}
${t} .tu-fb>.tu-fb-isi{filter:sepia(.25) saturate(.8)}
${t} .js-ph>.kh-foto-isi,${t} .js-ph>img{position:absolute!important;inset:-7% 0;display:block;width:100%;height:114%;object-fit:cover;filter:sepia(.25) saturate(.8)}
${t} .js-ph>.kh-foto-isi{width:auto;height:auto}
${t} .kh-orang{margin-top:28px}
${t} .kh-orang .kh-bfoto{width:150px;height:190px;margin:0 0 16px}
${t} .kh-berdua .kh-bfoto{width:100%;height:auto;aspect-ratio:4/5}
${t} .kh-nama{font-family:${d.judul};font-size:34px;font-weight:400;line-height:1.1;color:${s.tinta}}
${t} .kh-nama.kh-panjang{font-size:25px}
${t} .kh-ortu{margin-top:10px;font-family:${d.teks};font-size:15px;line-height:1.5;color:${s.tinta}}
${t} .kh-ortu b{font-size:10px;font-weight:400;letter-spacing:.2em;color:${s.tinta}}
${t} .kh-ig{font-family:${d.teks};font-size:14px;font-style:italic;letter-spacing:0;color:${s.tinta};opacity:1}
${t} .kh-dan{margin-top:20px;font-family:${d.teks};font-size:36px;font-style:italic;line-height:1;color:${s.tinta}}
/* acara: nomor romawi kecil raksasa */
${t} .kh-s-acara .kh-sek-isi{counter-reset:js-acara}
${t} .js-acara{position:relative;display:grid;grid-template-columns:72px 1fr;column-gap:10px;margin-top:18px;counter-increment:js-acara}
${t} .js-romawi{font-family:${d.judul};font-size:60px;line-height:1;white-space:nowrap;color:${s.tinta}}
${t} .js-romawi::before{content:counter(js-acara,lower-roman) '.'}
${t} .js-acara-nama{font-family:${d.judul};font-size:26px;line-height:1.15}
${t} .js-acara-tgl,${t} .js-acara-jam,${t} .js-acara-alamat{font-size:15px;line-height:1.55;color:${s.tinta}}
${t} .js-acara-tgl{margin-top:4px}
${t} .js-acara-tempat{margin-top:6px;font-size:15px;font-style:italic;line-height:1.45}
${t} .js-tautan{display:inline-flex;align-items:center;min-height:44px;margin-top:2px;color:${s.tinta};text-decoration:none;background:linear-gradient(${s.tinta},${s.tinta}) 0 calc(50% + 12px)/100% 1px no-repeat}
${t} .js-tautan::after{content:'→';margin-left:8px;font-size:15px;letter-spacing:0}
/* hitung mundur: kalimat miring + empat angka Caslon, tanpa kotak */
${t} .js-tersisa{margin-top:14px;font-style:italic;font-size:21px;line-height:1.32}
${t} .kh-hitung{gap:8px;margin-top:18px;padding-top:16px;border-top:1px solid ${s.tinta}}
${t} .kh-hitung>div{padding:0;border:0;background:transparent;text-align:center}
${t} .kh-hitung b{font-family:${d.judul};font-size:44px;font-weight:400;color:${s.tinta}}
${t} .kh-hitung span{margin-top:4px;font-family:${d.teks};font-size:10px;letter-spacing:.2em;color:${s.tinta}}
${t} .kh-babak{margin-top:22px;padding-top:16px;border-top:1px solid ${s.tinta}}
${t} .kh-babak h3{font-family:${d.judul};font-size:27px;font-weight:400;line-height:1.12;color:${s.tinta}}
${t} .kh-galeri{gap:14px;margin-top:20px;padding:0}
${t} .kh-galeri>.kh-bfoto{position:relative;height:auto!important}
${t} .kh-btn{min-height:46px;margin-top:16px;padding:0 18px;border:1px solid ${s.tinta};border-radius:0;color:${s.tinta};font-family:${d.teks};font-size:10.5px;font-weight:400;letter-spacing:.2em}
${t} .kh-btn-isi{background:${s.tinta};border-color:${s.tinta};color:${s.kertas}}
${t} .kh-f label,${t} .kh-f legend{font-family:${d.teks};font-size:10px;font-weight:400;letter-spacing:.2em;color:${s.tinta}}
${t} .kh-f input[type=text],${t} .kh-f textarea,${t} .kh-step input{border:0;border-bottom:1px solid ${s.tinta};border-radius:0;background:transparent;color:${s.tinta};font-family:${d.teks};font-size:16px}
${t} .kh-f input[type=text],${t} .kh-f textarea{padding:10px 0}
${t} .kh-pilih label,${t} .kh-step button{border-radius:0;border-color:${s.tinta};color:${s.tinta};font-family:${d.teks};font-size:15px}
${t} .kh-catat{font-family:${d.teks};font-size:15px}
${t} .kh-uc{border-top:1px solid ${s.tinta}}
${t} .kh-uc b{font-family:${d.teks};font-size:15px;font-style:italic;font-weight:400;letter-spacing:0;color:${s.tinta}}
${t} .kh-uc span{font-family:${d.teks};font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:${s.tinta};opacity:1}
${t} .kh-uc p{font-family:${d.teks};font-size:15px}
${t} .kh-rek{padding:18px 0 4px;border:0;border-top:1px solid ${s.tinta};background:transparent;color:${s.tinta}}
${t} .kh-nomor{font-family:${d.judul};font-size:31px;font-weight:400;letter-spacing:.01em}
${t} .kh-an{font-family:${d.teks};font-size:15px}
${t} .kh-qris{margin:20px 0 0;border:1px solid ${s.tinta}}
${t} .kh-kado .kh-p{font-size:15px}
${t} .kh-tutup-nama{font-family:${d.judul};font-size:46px;font-weight:400;line-height:1.3;white-space:nowrap;overflow:hidden;color:${s.tinta}}
${t} .kh-tutup-kami{margin-top:18px}
${t} .kh-kel{font-family:${d.teks};font-size:15px;color:${s.tinta}}
${t} .kh-warna{justify-content:flex-start}
${t} .kh-kosong{color:${s.tinta}}
${t} .kh-isi .tu-ics,${t} .kh-isi .tu-video-luar{font-size:14px;color:${s.tinta}}
/* ---------- PARALAKS GULIR: kelompok garis/angka (angka romawi bergeser mendatar, tidak menimpa teks) */
@keyframes js-romawi{from{transform:translate3d(-12px,0,0)}to{transform:translate3d(8px,0,0)}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${t}.kh-terbuka .js-romawi{animation:js-romawi linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
}}
${nt(t)}
@media (prefers-reduced-motion:reduce){${t} .js-sampul *,${t} .js-hero *,${t} .kh-isi *{animation:none!important}}
`}function Qt(t,a,n,e,g,r){const h=ot,c=g/2+h.tengah*r-a.x,p=h.y[t]*r-a.y,u=t===1?h.dan*r/(e*.6):h.kata*r/e,m=n>0?h.lebarKata*r/n:u,b=Math.min(u,m),$=y=>Math.round(y*100)/100;return`translate(${$(c)}px,${$(p)}px) scale(${Math.round(b*1e3)/1e3})`}function Zt(t,a,n,e,g){const r=ot,h=r.y[t]*g-a.y,c=t===1?r.dan*g/(e*.6):r.kata*g/e,p=Math.min(c,n>0?r.lebarKata*g/n:c);return`translate(0px,${(m=>Math.round(m*100)/100)(h)}px) scale(${Math.round((1+(p-1)*.12)*1e3)/1e3})`}function ta(t,a){const n=t.querySelector(".js-judul");if(!n||typeof window>"u"||typeof getComputedStyle!="function")return;const e=[...n.querySelectorAll(".js-j")];let g=!0;const r=()=>{if(!g||e.length!==3||!n.offsetWidth)return;const p=parseFloat(getComputedStyle(n).fontSize)||st.judul,u=parseFloat(t.style.getPropertyValue("--tu-skala"))||1;e.forEach((m,b)=>{const $={x:n.offsetLeft+m.offsetLeft+m.offsetWidth/2,y:n.offsetTop+m.offsetTop+m.offsetHeight/2};t.style.setProperty(`--js-t${b}`,Qt(b,$,m.offsetWidth,p,t.clientWidth,u)),t.style.setProperty(`--js-m${b}`,Zt(b,$,m.offsetWidth,p,u))})};r(),dt(t,a,r);let h=null;if(typeof ResizeObserver=="function"){h=new ResizeObserver(r);for(const p of e)h.observe(p)}document.fonts?.ready?.then(r),a.padaBersih(()=>{g=!1,h?.disconnect()})}const aa={tema:Jt,idAkar:"eleganJilidSatu",aw:"js",durasiBuka:Ct,kamus:H(),adegan:"studio",bingkai:qt,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Vt,sampul:Ht,hero:Wt,tirai:Xt,ganti:{acara:(t,a)=>Yt(t,a),hitungMundur:(t,a,n)=>Ot(t,a,n)},sesudah:(t,a)=>{Z(t,a),ta(t,a),tt(t,a)}},ht="kekinian-profil-tamu",bt="#kekinianProfilTamu",J=O,R=`(${at}) * 1px`,o={latar:"#141414",kartu:"#232323",garis:"#333333",putih:"#FFFFFF",abu:"#B3B3B3",terang:"#E0E0E0",tombol2:"#4D4D4D",merah:"#E5202A",merahTua:"#6E0F14",cincin:"#262626"},k="'Figtree','Plus Jakarta Sans','Helvetica Neue',Arial,sans-serif",ia={profil:132,profilAtas:176,blokAtas:440,tepi:28,kartu:128,ket:56,bawah:36,sela:60},na={avatar:28,avatarAtas:14,tepi:16,posterAtas:54,rasio:1.25,sisa:348,tanpaFoto:300},ea={pergi:{lama:.66,selang:.08},riak:{lama:.7},profil:{tunda:.3,lama:1.3},poster:{tunda:.5,lama:1.45},menu:{tunda:1.75,lama:.7},teks:{mulai:2,selang:.075,lama:.62}},oa=3200,A={tanya:{id:"Siapa yang menonton?",en:"Who is joining us?"},untukAnda:{id:"Tayangan untuk Anda",en:"Picked for you"},beranda:{id:"Beranda",en:"Home"},acara:{id:"Acara",en:"Events"},galeri:{id:"Galeri",en:"Gallery"},ucapan:{id:"Ucapan",en:"Wishes"},putar:{id:"Putar",en:"Play"},hadir:{id:"Konfirmasi hadir",en:"RSVP"},episode:{id:"Episode",en:"Episodes"},undang:{id:"Anda diundang menyaksikan langsung pernikahan kami. Kehadiran dan doa Anda sangat berarti.",en:"You are invited to watch our wedding live. Your presence and prayers mean the world to us."},pemeran:{id:"Pemeran",en:"Cast"}},sa={id:ht,nama:"Profil Tamu",keluarga:"kekinian",deskripsi:"Seperti membuka aplikasi film di HP: tamu mengetuk profil berinisial namanya, lalu kotak profil mengecil dan kartu kalian membesar jadi poster.",palet:{kertas:o.latar,kertas2:o.kartu,tinta:o.putih,aksen:o.merah,aksen2:o.abu,lain:{merahTua:o.merahTua}},font:{script:k,serif:k,sans:k,urlStylesheet:null},pembuka:"profil-tamu",lapisanGerak:[],dukungTanpaFoto:!0,...q("Beranda film"),kurasi:"tayang",pratinjau:`tema/pratinjau/${ht}.jpg`,paket:"basic"},ra=new Set(["bapak","bpk","ibu","bu","pak","sdr","sdri","saudara","saudari","kepada","yth","kel","keluarga","mr","mrs","ms","dear","prof","dr","drs","dra","ir","h","hj","kh","raden","rr","r"]);function pa(t){const a=r=>([...r].find(h=>/\p{L}/u.test(h))??"").toUpperCase(),n=t.trim();if(!n)return"";if(n.includes("/")){const r=n.split("/").map(a).filter(Boolean);if(r.length>=2)return r[0]+r[1]}const e=n.split(",")[0].split(/[\s&]+/).filter(r=>r&&!ra.has(r.toLowerCase().replace(/\./g,""))&&/\p{L}/u.test(r)),g=e.length?e:n.split(/\s+/);return(a(g[0]??"")+a(g[1]??"")).slice(0,2)}function la(t){const a=t.trim().length;return a>48?"pt-t3":a>24?"pt-t2":""}function ga(t){const a=t.tanggal();return a?`${a.tgl} ${a.bulan.slice(0,3)} ${a.tahun}`:""}function ca(t){const[,a]=G(t.data.bagian.sampul.isi.sapaanTamu);return(t.opsi.namaTamu??"").trim()||a}function xt(t,a,n){const[e,g]=t.nama(),r=h=>(h.trim().charAt(0)||"").toUpperCase();return i("p",{class:`pt-tanda ${a}`,"aria-hidden":"true"},i("i",{}),n?i("span",{},`${r(e)}&${r(g)}`):null)}function ha(t,a){const n=t.data.bagian.sampul.isi,[e,g]=a.nama(),r=a.tanggal(),[,h]=G(n.sapaanTamu),c=t.namaTamu({class:"pt-c-tamu"})??(h?i("p",{class:"pt-c-tamu"},h):null);if(c)for(const m of la(c.textContent??"").split(" ").filter(Boolean))c.classList.add(m);const p=t.tombolBuka(i("button",{type:"button",class:"pt-c-buka"},i("i",{class:"pt-c-cincin","aria-hidden":"true"}),i("span",{class:"pt-c-nama"},c),i("span",{class:"pt-c-petunjuk"},i("i",{"aria-hidden":"true"}),n.teksTombol))),u=i("button",{type:"button",class:"pt-c-kartu",tabindex:"-1","aria-hidden":"true"});return u.addEventListener("click",()=>p.click()),i("div",{class:"pt-sampul"},i("div",{class:"pt-c-atas"},xt(a,"pt-c-tanda",!0),i("p",{class:"pt-c-tanya"},a.l(A.tanya)),p),i("div",{class:"pt-c-bawah"},i("div",{class:"pt-c-label"},i("i",{"aria-hidden":"true"}),i("p",{},a.l(A.untukAnda))),i("div",{class:"pt-c-ket"},t.paskan(i("p",{class:"pt-c-ket-nama"},`${e} & ${g}`),12),r?i("p",{class:"pt-c-ket-tgl"},r.panjang):null)),u)}function ua(t,a,n){return t.classList.add("px-foto"),t.setAttribute(j,""),i("div",{class:`kh-foto pt-ph ${n}`},t)}function _(t,a,...n){return i("div",{class:`pt-m ${a}`.trim()},i("div",{class:`pt-n pt-d${t}`},...n))}function $a(t,a){const[n,e]=a.nama(),[g,r]=t.pasangan,h=t.data.bagian.sampul.isi,c=t.foto(h.foto),p=a.tanggal(),u=ga(a),m=c?Q(t,{info:c,sasaran:"sampul",ulang:0},"pt-gbr",!0):i("div",{class:"pt-gbr pt-polos","aria-hidden":"true"},i("span",{},n,i("br"),`& ${e}`),u?i("i",{},u):null),b=t.data.bagian.acara.aktif?t.data.bagian.acara.isi.daftar.length:0,$=x=>()=>{const P=document.querySelector(`${bt} [data-bagian="${x}"]`);P&&typeof P.scrollIntoView=="function"&&P.scrollIntoView({behavior:"smooth",block:"start"})},y=(x,P,M)=>{const E=i("button",{type:"button",class:`pt-tb ${x}`},i("i",{"aria-hidden":"true"}),P);return t.editor?E.setAttribute("tabindex","-1"):E.addEventListener("click",$(M)),E};return i("section",{class:`kh-hero pt-hero${c?"":" pt-tanpa"}`},i("div",{class:"pt-nav gu-lewati","aria-hidden":"true"},xt(a,"pt-nav-tanda",!1),i("p",{class:"pt-nav-menu"},i("b",{},a.l(A.beranda)),i("span",{},a.l(A.acara)),i("span",{},a.l(A.galeri)),i("span",{},a.l(A.ucapan)))),i("div",{class:"pt-profil gu-lewati","aria-hidden":"true"},i("div",{class:"pt-profil-isi"},i("span",{},pa(ca(t))||"·"))),i("div",{class:"pt-poster gu-lewati"},i("div",{class:"pt-poster-isi"},i("div",{class:"pt-poster-geser px-foto-hero",[j]:""},m))),i("div",{class:"pt-isi gu-lewati"},_(0,"",i("p",{class:"pt-h-label"},h.judul)),_(1,"",t.paskan(i("p",{class:"pt-judul",...t.ketuk("nama")},`${n} & ${e}`),22)),_(2,"",i("p",{class:"pt-h-meta",...t.ketuk("tanggal")},i("b",{},u),p?i("span",{class:"pt-pil"},p.hari):null,b?i("span",{},`${b} ${a.l(A.episode)}`):null)),_(3,"",i("div",{class:"pt-h-tombol"},y("pt-tb-putar",a.l(A.putar),"acara"),t.data.bagian.rsvp.aktif?y("pt-tb-hadir",a.l(A.hadir),"rsvp"):null)),_(4,"",i("p",{class:"pt-h-undang"},a.l(A.undang))),_(5,"",i("p",{class:"pt-h-pemeran",...t.ketuk("nama")},i("span",{},`${a.l(A.pemeran)}: `),`${g.namaLengkap||g.namaPanggilan}, ${r.namaLengkap||r.namaPanggilan}`))))}function da(t,a,n){return i("div",{class:"pt-lajur","aria-hidden":"true"},i("i",{class:"pt-atas"},i("i",{class:"px-garis",[j]:""})),z("pt-b-cincin",1,"diam",i("i",{})),z("pt-b-titik",2,"kiri",i("i",{})),z("pt-b-putar",3,"kanan",i("i",{})),z("pt-b-bilah",4,"kanan",i("i",{})))}function ma(t,a){const n=t.data.bagian.acara.isi.daftar;return i("section",{class:"kh-sek kh-s-acara"},i("div",{class:"kh-sek-isi"},a.kepala("acara"),...n.map((e,g)=>i("div",{class:"pt-ep"},i("div",{class:"pt-ep-kepala"},i("div",{class:"pt-ep-ubin","aria-hidden":"true"},i("b",{[j]:""},String(g+1)),i("i",{})),i("div",{},i("p",{class:"pt-ep-nama"},`${g+1}. ${e.nama}`),i("p",{class:"pt-ep-jam"},V(e)))),W(t,e,"pt-ep-tgl"),X(t,e,"pt-ep-tempat","pt-ep-alamat"),Y(t,e,a,"pt-tautan")))))}function fa(){const t=bt,a=ia,n=na,e=ea,g="cubic-bezier(.7,0,.2,1)",r="cubic-bezier(.5,0,.8,.6)",h="cubic-bezier(.2,.7,.2,1)",c=`${t}:not(.kh-terbuka)`,p=`${t}.kh-membuka`,u=N("pt-pos",50,22),m=N("pt-pos-t",50,50),b=Array.from({length:7},(P,M)=>`${p} .pt-d${M}{--pt-t:${(e.teks.mulai+M*e.teks.selang).toFixed(3)}s}`).join(`
`),$="var(--pt-f)",y=`translate(calc(${D} / 2 - ${w(`${a.profil/2} * ${$}`)} - (${D} - ${n.tepi+n.avatar}px)),calc(${w(`${a.profilAtas} * ${$}`)} - ${n.avatarAtas}px)) scale(calc(${a.profil} * ${$} * ${L} / ${n.avatar}))`,x=(P,M,E)=>`width:0;height:0;border-left:${P} solid ${E};border-top:${M} solid transparent;border-bottom:${M} solid transparent`;return`
${t}{--pt-f:min(1,(720 - 2 * var(--tu-pangkas,0) - 250) / 470);--pt-hi:max(56,min(${a.kartu},720 - 2 * var(--tu-pangkas,0) - ${a.bawah+a.ket+a.sela} - ${a.blokAtas} * var(--pt-f)));background:${o.latar};color:${o.putih};font-family:${k}}
${t} .pt-hero{--pt-hp:max(180,min(var(--pg-w,360) * ${n.rasio.toFixed(4)},var(--pg-h,720) - ${n.sisa}))}
${t} .pt-hero.pt-tanpa{--pt-hp:max(180,min(${n.tanpaFoto},var(--pg-h,720) - ${n.sisa}))}
/* tanda tema TANPA KATA: cincin + segitiga putar (+ inisial pasangan) */
${t} .pt-tanda{display:flex;align-items:center;justify-content:center;gap:.3em;margin:0;font-family:${k};font-weight:800;letter-spacing:-.02em;line-height:1;color:${o.putih}}
${t} .pt-tanda i{position:relative;display:inline-block;width:1em;height:1em;border:.14em solid ${o.putih};border-radius:50%;flex:none}
${t} .pt-tanda i::after{content:'';position:absolute;left:32%;top:20%;${x(".36em",".22em",o.merah)}}
/* ---------- SAMPUL: hanya benda yang PERGI. Tembus pandang: kotak profil + gambar kartu milik halaman pertama */
${t} .pt-sampul{position:relative;width:360px;height:720px;background:transparent;color:${o.putih};font-family:${k}}
/* LAYAR PENDEK: blok atas dirapatkan lewat JARAK (x --pt-f), BUKAN transform skala seluruh blok. Dulu seluruh blok diskala,
   jadi petunjuk 14 px tinggal ±9 px dan nama tamu 12-13 px di 360x560 (juri d156-3). Sekarang tiap huruf punya lantai:
   petunjuk tetap 14 px, pertanyaan >= 17 px, nama tamu >= 13 px. Diukur di LAYAR oleh ukur-atas-d156.mjs. */
${t} .pt-c-atas{position:absolute;left:calc(${R});right:calc(${R});top:${J};height:calc(${a.blokAtas}px * ${$})}
${t} .pt-c-tanda{position:absolute;left:0;right:0;top:calc(40px * ${$});font-size:max(16px,calc(24px * ${$}))}
${t} .pt-c-tanya{position:absolute;left:24px;right:24px;top:calc(112px * ${$});margin:0;font-size:max(17px,calc(25px * ${$}));font-weight:600;line-height:1.2;text-align:center}
${t} .pt-c-buka{position:absolute;left:24px;right:24px;top:calc(${a.profilAtas-12}px * ${$});min-height:calc(${a.blokAtas-a.profilAtas+12}px * ${$});display:flex;flex-direction:column;align-items:center;padding:calc(12px * ${$}) 0 0;border:0;border-radius:0;background:transparent;color:${o.putih};font-family:${k};cursor:pointer;-webkit-tap-highlight-color:transparent}
${t} .pt-c-cincin{display:block;width:calc(${a.profil}px * ${$});height:calc(${a.profil}px * ${$});border-radius:calc(14px * ${$});outline:3px solid ${o.putih};outline-offset:4px;flex:none}
${t} .pt-c-nama{display:block;width:100%;min-height:calc(72px * ${$});margin-top:calc(22px * ${$})}
${t} .pt-c-tamu{margin:0;font-size:max(13px,calc(20px * ${$}));font-weight:700;line-height:1.2;text-align:center;overflow-wrap:anywhere;color:${o.putih}}
${t} .pt-c-tamu.pt-t2{font-size:max(13px,calc(17px * ${$}))}
${t} .pt-c-tamu.pt-t3{font-size:max(13px,calc(15px * ${$}))}
${t} .pt-c-petunjuk{display:flex;align-items:center;gap:9px;margin-top:6px;font-size:14px;font-weight:700;line-height:1.2;color:${o.putih}}
${t} .pt-c-petunjuk i{display:block;${x("10px","6.5px",o.putih)}}
${t} .pt-c-bawah{position:absolute;left:calc(${a.tepi}px + ${R});right:calc(${a.tepi}px + ${R});bottom:calc(${J} + ${a.bawah}px);height:calc((${a.ket} + var(--pt-hi) + 44) * 1px)}
${t} .pt-c-label{position:absolute;left:0;right:0;top:0}
${t} .pt-c-label i{display:block;height:1px;background:${o.garis}}
${t} .pt-c-label p{margin:17px 0 0;font-size:12px;font-weight:500;line-height:1.2;letter-spacing:.1em;text-transform:uppercase;color:${o.abu}}
${t} .pt-c-ket{position:absolute;left:0;right:0;bottom:0;height:${a.ket}px;padding:8px 12px 0;border-radius:0 0 6px 6px;background:${o.kartu}}
${t} .pt-c-ket-nama{margin:0;font-size:16px;font-weight:700;line-height:1.25;white-space:nowrap;overflow:hidden}
${t} .pt-c-ket-tgl{margin:1px 0 0;font-size:14px;line-height:1.25;white-space:nowrap;overflow:hidden;color:${o.abu}}
${t} .pt-c-kartu{position:absolute;left:calc(${a.tepi}px + ${R});right:calc(${a.tepi}px + ${R});bottom:calc(${J} + ${a.bawah}px);height:calc((${a.ket} + var(--pt-hi)) * 1px);padding:0;border:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
/* gerak hidup sampul diam (transform saja): profil berdenyut, cincin bernapas, segitiga petunjuk mengetuk, foto bernapas */
@keyframes pt-denyut{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
@keyframes pt-cincin{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}
@keyframes pt-ketuk{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
@keyframes pt-napas{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
${t} .pt-profil-isi{animation:pt-denyut 2.6s ease-in-out infinite}
${t} .pt-c-cincin{animation:pt-cincin 2.6s ease-in-out infinite}
${t} .pt-c-petunjuk i{animation:pt-ketuk 1.9s ease-in-out infinite}
${t} .pt-gbr{animation:pt-napas 11s ease-in-out infinite}
${it(t,".pt-profil-isi,.pt-gbr")}
/* BABAK 1: cincin beriak, tanda + pertanyaan naik, nama + petunjuk keluar kiri, kartu bawah turun */
/* riak kecil: tepi luar cincin (132 + 2 x 7 px) x 1,12 = 164 px, 16 px dari pusat tepi = masih di atas nama tamu (jarak 22 px).
   Juri d156-1: skala 1,5 membuat garis riak memotong nama tamu. */
@keyframes pt-riak{to{transform:scale(1.12);opacity:0}}
@keyframes pt-ke-atas{to{transform:translate3d(0,-170px,0)}}
@keyframes pt-ke-kiri{to{transform:translate3d(-360px,0,0)}}
@keyframes pt-ke-bawah{to{transform:translate3d(0,130px,0)}}
${p} .pt-c-cincin{animation:pt-riak ${e.riak.lama}s cubic-bezier(.2,.7,.2,1) 0s both}
${p} .pt-c-tanda{animation:pt-ke-atas ${e.pergi.lama}s ${r} ${e.pergi.selang}s both}
${p} .pt-c-tanya{animation:pt-ke-atas ${e.pergi.lama}s ${r} 0s both}
${p} .pt-c-nama{animation:pt-ke-kiri ${e.pergi.lama+.2}s ${r} 0s both}
${p} .pt-c-petunjuk{animation:pt-ke-kiri ${e.pergi.lama+.2}s ${r} ${e.pergi.selang}s both}
${p} .pt-c-label{animation:pt-ke-kiri ${e.pergi.lama+.3}s ${r} 0s both}
${p} .pt-c-ket{animation:pt-ke-bawah ${e.pergi.lama}s ${r} ${e.pergi.selang}s both}
${p} .pt-c-buka,${p} .pt-c-kartu{pointer-events:none}
/* ---------- HALAMAN PERTAMA = panggung */
${t} .pt-hero{position:relative;height:auto;min-height:calc(${v});overflow:hidden;overflow:clip;background:${o.latar};color:${o.putih};text-align:left}
${t} .pt-nav{position:absolute;left:0;right:0;top:0;height:${n.posterAtas}px}
${t} .pt-nav-tanda{position:absolute;left:${n.tepi}px;top:18px;font-size:17px}
${t} .pt-nav-menu{position:absolute;left:48px;right:56px;top:18px;display:flex;gap:14px;margin:0;font-size:14px;font-weight:500;line-height:18px;white-space:nowrap;overflow:hidden;color:${o.abu}}
${t} .pt-nav-menu b{font-weight:700;color:${o.putih}}
${t} .pt-profil{position:absolute;right:${n.tepi}px;top:${n.avatarAtas}px;width:${n.avatar}px;height:${n.avatar}px;transform-origin:0 0}
${t} .pt-profil-isi{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:3px;background:${o.merah};color:${o.putih};font-size:11px;font-weight:800;line-height:1}
${t} .pt-poster{position:absolute;left:0;top:${n.posterAtas}px;width:calc(${D});height:calc(var(--pt-hp) * 1px);overflow:hidden;background:${o.kartu};transform-origin:0 0;--mf-tx:calc(${w(a.tepi)});--mf-ty:calc(${v} - ${w(`${a.bawah+a.ket} + var(--pt-hi)`)} - ${n.posterAtas}px);--mf-sx:calc((var(--pg-w,360) - ${a.tepi*2} * ${L}) / var(--pg-w,360));--mf-sy:calc(var(--pt-hi) * ${L} / var(--pt-hp))}
${t} .pt-poster-isi{position:absolute;inset:0;transform-origin:0 0}
${t} .pt-poster-geser{position:absolute;inset:0}
${t} .pt-gbr{position:absolute;left:0;top:-7%;width:100%;height:114%;display:block;object-fit:cover;object-position:50% 22%}
${t} .pt-polos{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:0 14px;background:${o.merahTua};text-align:center}
${t} .pt-polos span{font-size:40px;font-weight:800;line-height:1.08;overflow-wrap:anywhere;color:${o.putih}}
${t} .pt-polos i{font-style:normal;font-size:14px;letter-spacing:.16em;color:${o.putih}}
${t} .pt-m{overflow:hidden;overflow:clip}
${t} .pt-isi{position:relative;padding:calc(${n.posterAtas+14}px + var(--pt-hp) * 1px) ${n.tepi}px 26px}
${t} .pt-h-label{margin:0;font-size:11px;font-weight:600;line-height:1.4;letter-spacing:.24em;text-transform:uppercase;color:${o.abu}}
${t} .pt-judul{margin:0;font-size:34px;font-weight:800;line-height:1.15;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;color:${o.putih}}
${t} .pt-h-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0;padding:4px 0 10px;font-size:14px;line-height:1.3;color:${o.abu}}
${t} .pt-h-meta b{font-weight:700;color:${o.putih}}
${t} .pt-pil{padding:0 5px;border:1px solid #8C8C8C;border-radius:2px;font-size:11px;font-weight:600;line-height:16px;letter-spacing:.06em;text-transform:uppercase;color:#D2D2D2}
${t} .pt-h-tombol{display:flex;gap:8px}
${t} .pt-tb{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 10px;border:0;border-radius:4px;font-family:${k};font-size:14px;font-weight:700;line-height:1.15;cursor:pointer;-webkit-tap-highlight-color:transparent}
${t} .pt-tb-putar{background:${o.putih};color:${o.latar}}
${t} .pt-tb-putar i{display:block;${x("11px","7px",o.latar)}}
${t} .pt-tb-hadir{background:${o.tombol2};color:${o.putih};font-weight:600}
${t} .pt-tb-hadir i{position:relative;display:block;width:13px;height:13px;background:linear-gradient(${o.putih},${o.putih}) 50% 0/1.6px 100% no-repeat,linear-gradient(${o.putih},${o.putih}) 0 50%/100% 1.6px no-repeat}
${t} .pt-h-undang{margin:0;padding-top:12px;font-size:14px;line-height:1.45;color:${o.terang}}
${t} .pt-h-pemeran{margin:0;padding-top:8px;font-size:14px;line-height:1.4;overflow-wrap:anywhere;color:${o.terang}}
${t} .pt-h-pemeran span{color:${o.abu}}
/* rupa SAMPUL benda halaman pertama (sebelum diketuk + titik awal ritual). Sudut kotak profil TIDAK dianimasikan: 3 px
   sebelum skala = 14 px di sampul (mockup 10), 3 px sebagai avatar (mockup 5). Juri d156-2: animasi border-radius
   melanggar "hanya transform + opacity" dan melukis ulang tiap bingkai. */
${c} .pt-profil{transform:${y}}
${c} .pt-poster{transform:${u.praBingkai}}
${c} .pt-poster-isi{transform:${u.praIsi}}
${c} .pt-tanpa .pt-poster-isi{transform:${m.praIsi}}
${c} .pt-nav{transform:translate3d(0,-70px,0)}
${c} .pt-n{transform:translate3d(0,115%,0)}
/* BABAK 2 + 3 */
@keyframes pt-asal{to{transform:none}}
${u.keyframes}
${m.keyframes}
${p} .pt-profil{animation:pt-asal ${e.profil.lama}s ${g} ${e.profil.tunda}s both}
${p} .pt-poster{animation:pt-pos-b ${e.poster.lama}s linear ${e.poster.tunda}s both}
${p} .pt-poster-isi{animation:pt-pos-i ${e.poster.lama}s linear ${e.poster.tunda}s both}
${p} .pt-tanpa .pt-poster-isi{animation-name:pt-pos-t-i}
${p} .pt-nav{animation:pt-asal ${e.menu.lama}s ${h} ${e.menu.tunda}s both}
${b}
${p} .pt-n{animation:pt-asal ${e.teks.lama}s ${h} var(--pt-t,${e.teks.mulai}s) both}
/* ---------- BADAN: beranda gelap, teks rata kiri, langsung tampil */
${t}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${t} .kh-isi{background:${o.latar};color:${o.putih}}
${t} .kh-sek{min-height:300px;padding:46px ${n.tepi}px 40px;text-align:left;overflow:hidden;overflow:clip;background:transparent}
${t} .kh-sek-isi{max-width:none;margin:0}
${t} .pt-lajur{position:absolute;inset:0;pointer-events:none}
${t} .pt-atas{position:absolute;left:0;right:0;top:0;height:3px;background:${o.garis}}
${t} .pt-atas i{display:block;width:38%;height:3px;background:${o.merah}}
${t} .pt-b-cincin{right:-118px;top:22px;width:150px;height:150px}
${t} .pt-b-cincin i i{display:block;width:150px;height:150px;border:16px solid ${o.cincin};border-radius:50%;box-sizing:border-box}
${t} .pt-b-titik{left:5px;top:44%;width:6px;height:30px}
${t} .pt-b-titik i i{display:block;width:6px;height:30px;background:radial-gradient(circle,${o.tombol2} 2.6px,transparent 3px) 0 0/6px 10px repeat-y}
${t} .pt-b-putar{right:4px;top:58%;width:9px;height:12px}
${t} .pt-b-putar i i{display:block;${x("9px","6px",o.merah)}}
${t} .pt-b-bilah{right:0;top:30%;width:4px;height:64px}
${t} .pt-b-bilah i i{display:block;width:4px;height:64px;border-radius:2px 0 0 2px;background:${o.merah}}
${t} .kh-sek:nth-of-type(even) .pt-b-cincin{right:auto;left:-122px;top:auto;bottom:10px}
${t} .kh-sek:nth-of-type(even) .pt-b-bilah{top:66%;height:40px}
${t} .kh-sek:nth-of-type(even) .pt-b-bilah i i{height:40px}
${t} .kh-sek:nth-of-type(3n) .pt-b-putar{top:24%}
${t} .kh-sek:nth-of-type(odd) .pt-atas i{width:64%}
${t} .kh-kepala{margin-bottom:6px}
${t} .kh-kecil{display:flex;align-items:center;gap:7px;font-family:${k};font-size:11px;font-weight:600;letter-spacing:.14em;color:${o.abu}}
${t} .kh-kepala .kh-kecil::before,${t} .kh-sek-isi>.kh-kecil:first-child::before{content:'';${x("7px","4.5px",o.merah)}}
${t} .kh-judul{margin-top:8px;font-family:${k};font-size:24px;font-weight:800;line-height:1.15;letter-spacing:-.01em;color:${o.putih}}
${t} .kh-p{font-family:${k};font-size:15px;line-height:1.5;color:${o.terang}}
${t} .kh-salam,${t} .kh-pengantar,${t} .kh-sek-isi>.kh-p{margin-top:12px}
${t} .kh-ayat blockquote{margin-top:14px;font-family:${k};font-size:19px;font-style:normal;font-weight:500;line-height:1.5;color:${o.putih}}
${t} .kh-ayat .kh-kecil{margin-top:14px;color:${o.abu}}
${t} .pt-ph{border-radius:4px!important;box-shadow:none!important;overflow:hidden;overflow:clip;background:${o.kartu}}
${t} .pt-ph>.kh-foto-isi,${t} .pt-ph>img{position:absolute!important;inset:-7% 0;display:block;width:100%;height:114%;object-fit:cover}
${t} .pt-ph>.kh-foto-isi{width:auto;height:auto}
${t} .tu-fb{border-radius:4px!important;box-shadow:none!important;overflow:hidden;overflow:clip;background:${o.kartu}}
${t} .kh-orang{margin-top:24px}
${t} .kh-orang .kh-bfoto{width:128px;height:168px;margin:0 0 14px}
${t} .kh-berdua .kh-bfoto{width:100%;height:auto;aspect-ratio:4/5}
${t} .kh-nama{font-family:${k};font-size:26px;font-weight:800;line-height:1.15;letter-spacing:-.01em;color:${o.putih}}
${t} .kh-nama.kh-panjang{font-size:20px}
${t} .kh-ortu{margin-top:8px;font-family:${k};font-size:15px;line-height:1.5;color:${o.terang}}
${t} .kh-ortu b{font-size:11px;font-weight:600;letter-spacing:.14em;color:${o.abu}}
${t} .kh-ig{font-size:14px;letter-spacing:0;color:${o.abu};opacity:1}
${t} .kh-dan{margin-top:16px;font-family:${k};font-size:30px;font-weight:800;line-height:1;color:${o.putih}}
/* acara = episode */
${t} .pt-ep{margin-top:20px;padding-top:18px;border-top:1px solid ${o.garis}}
${t} .pt-ep-kepala{display:flex;gap:12px;align-items:center}
${t} .pt-ep-ubin{position:relative;flex:none;width:112px;height:64px;border-radius:4px;background:${o.merahTua};overflow:hidden;overflow:clip}
${t} .pt-ep-ubin b{position:absolute;left:8px;bottom:-12px;font-size:64px;font-weight:800;line-height:1;letter-spacing:-.04em;color:${o.merah}}
${t} .pt-ep-ubin i{position:absolute;right:12px;top:50%;margin-top:-8px;${x("13px","8px",o.putih)}}
${t} .pt-ep-nama{font-size:16px;font-weight:700;line-height:1.3;color:${o.putih}}
${t} .pt-ep-jam{margin-top:3px;font-size:14px;line-height:1.35;color:${o.abu}}
${t} .pt-ep-tgl{margin-top:12px;font-size:15px;line-height:1.45;color:${o.terang}}
${t} .pt-ep-tempat{margin-top:6px;font-size:15px;font-weight:700;line-height:1.4;color:${o.putih}}
${t} .pt-ep-alamat{font-size:15px;line-height:1.45;color:${o.terang}}
${t} .pt-tautan{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:14px;border:1px solid ${o.tombol2};border-radius:4px;background:#262626;color:${o.putih};font-size:14px;font-weight:600;text-decoration:none}
/* hitung mundur: empat ubin gelap */
${t} .kh-hitung{gap:8px;margin-top:16px}
${t} .kh-hitung>div{padding:14px 0 12px;border:0;border-radius:4px;background:${o.kartu};text-align:center}
${t} .kh-hitung b{font-family:${k};font-size:32px;font-weight:800;letter-spacing:-.02em;color:${o.putih}}
${t} .kh-hitung span{margin-top:6px;font-family:${k};font-size:10px;font-weight:600;letter-spacing:.14em;color:${o.abu}}
${t} .kh-babak{margin-top:18px;padding-top:16px;border-top:1px solid ${o.garis}}
${t} .kh-babak .kh-kecil::before{content:none}
${t} .kh-babak h3{font-family:${k};font-size:18px;font-weight:700;line-height:1.25;color:${o.putih}}
${t} .kh-galeri{gap:8px;margin-top:16px;padding:0}
${t} .kh-galeri>.kh-bfoto{position:relative;height:auto!important}
${t} .kh-btn{min-height:44px;margin-top:14px;padding:0 18px;border:1px solid ${o.tombol2};border-radius:4px;background:#262626;color:${o.putih};font-family:${k};font-size:14px;font-weight:600;letter-spacing:0;text-transform:none}
${t} .kh-btn-isi{background:${o.putih};border-color:${o.putih};color:${o.latar};font-weight:700}
${t} .kh-f label,${t} .kh-f legend{font-family:${k};font-size:11px;font-weight:600;letter-spacing:.14em;color:${o.abu}}
${t} .kh-f input[type=text],${t} .kh-f textarea,${t} .kh-step input{border:1px solid ${o.tombol2};border-radius:4px;background:${o.kartu};color:${o.putih};font-family:${k};font-size:16px}
${t} .kh-f input::placeholder,${t} .kh-f textarea::placeholder{color:#8C8C8C}
${t} .kh-pilih label,${t} .kh-step button{border-radius:4px;border-color:${o.tombol2};background:${o.kartu};color:${o.putih};font-family:${k};font-size:15px}
${t} .kh-catat{font-family:${k};font-size:15px;color:${o.terang}}
${t} .kh-uc{border-top:1px solid ${o.garis}}
${t} .kh-uc b{font-family:${k};font-size:15px;font-weight:700;letter-spacing:0;color:${o.putih}}
${t} .kh-uc span{font-size:10px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:${o.abu};opacity:1}
${t} .kh-uc p{font-family:${k};font-size:15px;color:${o.terang}}
${t} .kh-rek{padding:18px 16px;border:0;border-radius:4px;background:${o.kartu};color:${o.putih}}
${t} .kh-rek .kh-kecil::before{content:none}
${t} .kh-nomor{font-family:${k};font-size:26px;font-weight:800;letter-spacing:0;color:${o.putih}}
${t} .kh-an{font-family:${k};font-size:15px;color:${o.terang}}
${t} .kh-qris{margin:18px 0 0;border-radius:4px}
${t} .kh-kado .kh-p{font-size:15px}
${t} .kh-kado .kh-kecil::before{content:none}
${t} .kh-tutup-kami::before{content:none!important}
${t} .kh-tutup-nama{font-family:${k};font-size:36px;font-weight:800;line-height:1.3;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;color:${o.putih}}
${t} .kh-tutup-kami{margin-top:18px}
${t} .kh-kel{font-family:${k};font-size:15px;color:${o.terang}}
${t} .kh-warna{justify-content:flex-start}
${t} .kh-kosong{color:${o.abu}}
${t} .kh-isi .tu-ics,${t} .kh-isi .tu-video-luar{font-size:14px;color:${o.terang}}
/* ---------- PARALAKS GULIR: kelompok garis/angka (nomor episode bergeser di dalam ubinnya) */
@keyframes pt-nomor{from{transform:translate3d(-10px,0,0)}to{transform:translate3d(14px,0,0)}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${t}.kh-terbuka .pt-ep-ubin b{animation:pt-nomor linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
}}
${nt(t)}
@media (prefers-reduced-motion:reduce){${t} .pt-sampul *,${t} .pt-hero *,${t} .kh-isi *{animation:none!important}}
`}const ka={tema:sa,idAkar:"kekinianProfilTamu",aw:"pt",durasiBuka:oa,kamus:H(),adegan:"studio",bingkai:ua,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:fa,sampul:ha,hero:$a,tirai:da,ganti:{acara:(t,a)=>ma(t,a)},sesudah:(t,a)=>{wt(),Z(t,a),tt(t,a)}},ba=[Ft,aa,ka],La=ba.map(jt);export{La as MODUL_BARU156,ba as RESEP_BARU156};
