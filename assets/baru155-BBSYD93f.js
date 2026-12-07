import{k as Y,g as O,t as ra,c as oa,d as W,e as sa,a as pa}from"./mesin-P0DEufjW.js";import{e as n,aT as D}from"./index-OlkI3yIe.js";import{a as Q,P as V,e as la,p as ga}from"./warna-B27sBZ23.js";import{b as Z}from"./bersama-wv45Cjkb.js";import{p as aa,P as ma,S as j,x as B,y as z}from"./panggung-BBtcy6f4.js";import"./kamera-satu-CS1ZLLOW.js";import"./galeri-ragam-BAEXwA0b.js";import"./pustaka-teks-CkTAgfbt.js";import"./gerak-depan-CfotMAwH.js";import"./benda-B5VwcSY2.js";const F="minimalis-tiga-angka",ca="#minimalisTigaAngka",M=V,r={kertas:"#F6F5F1",kertas2:"#ECEAE4",tinta:"#111111",tinta2:"#55524C",merah:"#B32A19"},m={didone:"'Bodoni Moda','Playfair Display','Didot',Georgia,serif",sans:"'Archivo','Jost','Helvetica Neue',Arial,sans-serif"},da={kiri:22,atas:44,angka:182,jarak:.879,kolom:252,garis:[{x:222,y:.9,panjang:120},{x:200,y:2,panjang:96}],miring:24,foto:{y:1.079,lebar:86,tinggi:112,tepi:5}},$a={lajur:56,angka:26,angkaKiri:14,angkaAtas:22,angkaJarak:27,isiKiri:74,isiKanan:22,fotoAtas:52,rasio:.745,sisaBawah:380},ha={pergi:{lama:.9,selang:.07},garis:[{tunda:.15,lama:1.5},{tunda:.27,lama:1.5}],angka:[{tunda:.35,lama:1.3},{tunda:.48,lama:1.3},{tunda:.61,lama:1.3}],foto:{tunda:.5,lama:1.55},teks:{mulai:1.75,selang:.05,lama:.55}},ua=3e3,f=6,y={mengundang:{id:"Dengan hormat, kami mengundang",en:"Together with our families"},menikah:{id:"menikah.",en:"to be wed."},hal:{id:"Hal.",en:"P."},foto:{id:"Foto",en:"Photo"},gulir:{id:"Gulir",en:"Scroll"},putri:{id:"Putri dari",en:"Daughter of"},putra:{id:"Putra dari",en:"Son of"}},ka={id:F,nama:"Tiga Angka",keluarga:"minimalis",deskripsi:"Tanggal kalian jadi gambar sampulnya: tiga angka hitam raksasa di kertas putih. Diketuk, angkanya mengecil ke pojok dan foto kecil membesar.",palet:{kertas:r.kertas,kertas2:r.kertas2,tinta:r.tinta,aksen:r.tinta,aksen2:r.tinta2,lain:{merah:r.merah}},font:{script:m.didone,serif:m.didone,sans:m.sans,urlStylesheet:null},pembuka:"tiga-angka",lapisanGerak:[],dukungTanpaFoto:!0,...O("Lajur tanggal"),kurasi:"tayang",pratinjau:`tema/pratinjau/${F}.jpg`,paket:"basic"};function ta(a){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(a??"");return t?[t[3],t[2],t[1].slice(2)]:null}const J=9;function fa(a,t){return a.trim().length<=J&&t.trim().length+2<=J}const U=a=>(a.trim().charAt(0)||"·").toUpperCase();function ba(a,t){const i=a.data.bagian.sampul.isi,o=t.tanggal(),[s,p]=t.nama(),[g,d]=Q(i.sapaanTamu),$=a.namaTamu({class:"ta-c-tamu"})??(d?n("p",{class:"ta-c-tamu"},d):null);return n("div",{class:"ta-sampul"},n("div",{class:"ta-c ta-c-atas"},n("p",{class:"ta-k ta-c-mono","aria-hidden":"true"},U(s),n("i"),U(p)),n("p",{class:"ta-k ta-c-judul"},i.judul),n("i",{class:"ta-c-hl","aria-hidden":"true"})),o?n("div",{class:"ta-c ta-c-tgl"},n("p",{class:"ta-k"},o.hari),n("p",{class:"ta-c-s"},`${o.tgl} ${o.bulan}`,n("br"),o.tahun)):null,n("div",{class:"ta-c ta-c-nama"},a.paskan(n("p",{class:"ta-c-n"},s),14),a.paskan(n("p",{class:"ta-c-n"},`& ${p}`),14),fa(s,p)?n("p",{class:"ta-c-s"},t.l(y.menikah)):null),n("div",{class:"ta-c ta-c-bawah"},n("i",{class:"ta-c-hl","aria-hidden":"true"}),n("p",{class:"ta-k ta-c-kepada"},g),$?a.paskan($,14):null,a.tombolBuka(n("button",{type:"button",class:"ta-c-buka"},n("span",{class:"ta-k"},i.teksTombol),n("span",{class:"ta-c-panah","aria-hidden":"true"},"→")))))}function xa(a,t,i){return n("div",{class:`kh-foto ta-ph ${i}`},a)}function A(a,...t){for(const i of t)i?.classList.add("ta-mi");return n("span",{class:`ta-m ta-d${a}`},...t)}function N(a,t,i,o){const[,s]=sa(t,a.t("dari"));return s?n("div",{class:"ta-h-ortu",...a.ketuk("nama")},A(o,n("span",{class:"ta-k"},i)),A(o+1,n("span",{class:"ta-h-s"},s))):null}function ya(a,t){const[i,o]=t.nama(),s=t.tanggal(),p=ta(a.acaraUtama?.tanggal),g=a.foto(a.data.bagian.sampul.isi.foto),d=g?Z(a,{info:g,sasaran:"sampul",ulang:0},"ta-foto-isi",!0):n("div",{class:"ta-foto-isi ta-polos","aria-hidden":"true"},n("span",{},U(i),n("i",{},"&"),U(o))),$=a.data.tanpaFoto?0:a.data.bagian.galeri.isi.foto.length+(g?1:0),[x,k]=a.pasangan;return n("section",{class:"kh-hero ta-hero"},n("i",{class:"ta-garis ta-garis-0 gu-lewati","aria-hidden":"true"}),n("i",{class:"ta-garis ta-garis-1 gu-lewati","aria-hidden":"true"}),p?n("div",{class:"ta-angka gu-lewati",...a.ketuk("tanggal")},...p.map((c,u)=>n("span",{class:`ta-n ta-n-${u}`},c))):null,n("div",{class:"ta-foto gu-lewati"},d),...["a","b","k","n"].map(c=>n("i",{class:`ta-bk ta-bk-${c} gu-lewati`,"aria-hidden":"true"})),n("p",{class:"ta-hal-v gu-lewati","aria-hidden":"true"},A(9,n("span",{class:"ta-k"},`${t.l(y.hal)} 01  —  ${t.kamus.mempelai[0]}`))),n("div",{class:"ta-h-isi gu-lewati"},n("p",{class:"ta-h-label"},A(0,n("span",{class:"ta-k"},t.l(y.mengundang)))),n("div",{class:"ta-h-ket"},A(1,n("span",{class:"ta-k ta-abu"},$?`${t.l(y.foto)} 01 / ${String($).padStart(2,"0")}`:s?.tahun??"")),A(1,n("span",{class:"ta-k ta-merah",...a.ketuk("tanggal")},s?s.hari:""))),A(2,a.paskan(n("span",{class:"ta-h-nama",...a.ketuk("nama")},i),30)),A(3,a.paskan(n("span",{class:"ta-h-nama",...a.ketuk("nama")},n("i",{},"&"),` ${o}`),30)),n("i",{class:"ta-h-hl ta-d4","aria-hidden":"true"}),n("div",{class:"ta-h-dua"},N(a,x,t.l(x===a.wanita?y.putri:y.putra),5),N(a,k,t.l(k===a.wanita?y.putri:y.putra),6)),n("p",{class:"ta-h-gulir","aria-hidden":"true"},A(8,n("span",{class:"ta-k ta-abu"},`${t.l(y.gulir)} ↓`)))))}function wa(a,t,i){const o=ta(t.acaraUtama?.tanggal),s=i.kamus[a],p=Array.isArray(s)?s[0]:"";return n("div",{class:"ta-lajur","aria-hidden":"true"},o?n("p",{class:"ta-lajur-tgl"},o[0],n("br"),o[1],n("br"),o[2]):null,n("p",{class:"ta-lajur-v"},n("span",{class:"ta-k","data-hal":i.l(y.hal)},p)))}function va(a,t){const i=a.data.bagian.acara.isi.daftar;return n("section",{class:"kh-sek kh-s-acara"},n("div",{class:"kh-sek-isi"},t.kepala("acara"),...i.map((o,s)=>{const p=/^(\d{2}):(\d{2})$/.exec(o.jamMulai);return n("div",{class:"ta-acara"},p?n("p",{class:"ta-jam","aria-hidden":"true"},p[1],n("span",{},`.${p[2]}`)):null,n("p",{class:"ta-k ta-merah ta-acara-nama"},`${String(s+1).padStart(2,"0")}  ${o.nama}`),ra(a,o,"ta-acara-tgl"),n("p",{class:"ta-acara-jam"},la(o)),oa(a,o,"ta-acara-tempat","ta-acara-alamat"),W(a,o,t,"ta-tautan ta-k"),n("i",{class:"ta-hl","aria-hidden":"true"}))})))}function ja(){const a=ca,t=da,i=$a,o=ha,s="var(--ta-f)",p="var(--ta-g)",g="var(--ta-px)",d="cubic-bezier(.7,0,.2,1)",$="cubic-bezier(.4,0,.75,.75)",x="cubic-bezier(.2,.7,.2,1)",k=`${a}:not(.kh-terbuka)`,c=`${a}.kh-membuka`,u=h=>`translate(calc(${B(`${t.kiri} + ${g}`)} - ${i.angkaKiri}px),calc(${z(`${t.atas} + ${h*t.jarak} * ${s}`)} - ${i.angkaAtas+h*i.angkaJarak}px)) scale(calc(${s} * ${j} / ${i.angka}))`,R=h=>`translate(calc(${B(`${t.kiri} + ${g} + ${t.garis[h].x} * ${p}`)} - ${i.lajur+.5}px),calc(${z(`${t.atas} + ${t.garis[h].y} * ${s}`)} - var(--pg-h,720) * .5px)) rotate(${t.miring}deg) scale(calc(1.5 * ${j}),calc(${t.garis[h].panjang} * ${p} * ${j} / var(--pg-h,720)))`,_=`calc(${t.foto.lebar-2*t.foto.tepi} * ${p} * ${j} / var(--ta-fw))`,w=B(`${t.kolom} - ${g}`),v=z(`${t.atas} + ${t.foto.y} * ${s}`),L=`${t.foto.lebar} * ${p} * ${j} * 1px`,E=`${t.foto.tinggi} * ${p} * ${j} * 1px`,T=`calc(${t.foto.lebar} * ${p} * ${j} / (var(--ta-fw) + ${2*f}))`,S=`calc(${t.foto.tinggi} * ${p} * ${j} / (var(--ta-fh) + ${2*f}))`,ia=`translate(calc(${B(`${t.kolom} - ${g} + ${t.foto.tepi} * ${p}`)} - ${i.isiKiri}px),calc(${z(`${t.atas} + ${t.foto.y} * ${s} + ${t.foto.tepi} * ${p}`)} - ${i.fotoAtas}px)) scale(${_})`,ea=Array.from({length:10},(h,G)=>`${c} .ta-d${G}{--ta-t:${(o.teks.mulai+G*o.teks.selang).toFixed(3)}s}`).join(`
`);return`
${a}{--ta-px:${ma};--ta-f:min(${t.angka},(516 - 2 * var(--tu-pangkas,0)) / 2.62,(200 - var(--ta-px)) * .921);--ta-g:calc(var(--ta-f) / ${t.angka});--ta-fh:min((var(--pg-w,360) - ${i.isiKiri+i.isiKanan}) / ${i.rasio},var(--pg-h,720) - ${i.sisaBawah});--ta-fw:calc(var(--ta-fh) * ${i.rasio});background:${r.kertas};color:${r.tinta};font-family:${m.sans}}
${a} .ta-k{font-family:${m.sans};font-size:10px;font-weight:600;line-height:1.4;letter-spacing:.2em;text-transform:uppercase}
${a} .ta-merah{color:${r.merah}}
${a} .ta-abu{color:${r.tinta2}}
/* ---------- SAMPUL: hanya benda yang PERGI. Tembus pandang: angka, garis, foto di baliknya milik halaman pertama */
${a} .ta-sampul{position:relative;width:360px;height:720px;background:transparent;color:${r.tinta};font-family:${m.sans}}
${a} .ta-c{position:absolute}
${a} .ta-c-atas{left:calc(${t.kiri}px + ${g} * 1px);right:calc(${t.kiri}px + ${g} * 1px);top:calc(${M} + 24px);height:23px;display:flex;justify-content:space-between;align-items:flex-start}
${a} .ta-c-mono i{display:inline-block;width:1px;height:10px;margin:0 7px;vertical-align:-1px;background:${r.tinta}}
${a} .ta-c-hl{display:block;height:1px;background:${r.tinta}}
${a} .ta-c-atas .ta-c-hl{position:absolute;left:0;right:0;bottom:0}
${a} .ta-c-tgl{left:calc(${t.kolom}px - ${g} * 1px);top:calc(${M} + 40px + 32px * ${p});width:92px}
${a} .ta-c-s{margin-top:6px;font-size:14px;line-height:1.4;color:${r.tinta}}
/* nama: di bawah bingkai foto. Jarak ke foto 68 px di ukuran penuh (= letak mockup, 2,066 x angka), menyusut sampai 10 px di
   layar pendek supaya nama panjang (sampai 4 baris) tidak turun menimpa garis Kepada Yth. */
${a} .ta-c-nama{left:calc(${t.kolom}px - ${g} * 1px);top:calc(${M} + (${t.atas} + ${t.foto.y} * ${s} + ${t.foto.tinggi} * ${p} + max(10,68 - 190 * (1 - ${p}))) * 1px);width:92px}
${a} .ta-c-n{font-family:${m.didone};font-size:23px;font-style:italic;font-weight:400;line-height:1.15;white-space:nowrap}
${a} .ta-c-bawah{left:calc(${t.kiri}px + ${g} * 1px);right:calc(${t.kiri}px + ${g} * 1px);bottom:max(26px,calc(${M} + 18px))}
${a} .ta-c-kepada{margin-top:15px}
${a} .ta-c-tamu{margin-top:3px;min-height:30px;font-family:${m.didone};font-size:23px;font-style:italic;font-weight:400;line-height:1.3;white-space:nowrap;color:${r.tinta}}
${a} .ta-c-buka{display:flex;align-items:center;justify-content:space-between;width:100%;height:46px;margin-top:14px;padding:0 16px;border:0;border-radius:0;background:${r.tinta};color:${r.kertas};cursor:pointer;-webkit-tap-highlight-color:transparent}
${a} .ta-c-buka .ta-k{font-size:10.5px}
${a} .ta-c-panah{font-family:${m.didone};font-size:20px;line-height:1}
/* gerak hidup sampul diam: panah tombol mengayun pelan (transform saja; dijeda rangka saat diketuk) */
@keyframes ta-panah{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}
${a} .ta-c-panah{animation:ta-panah 2.4s ease-in-out infinite}
/* BABAK 1: benda sampul pergi keluar layar (tanpa pudar) */
@keyframes ta-ke-atas{to{transform:translate3d(0,-90px,0)}}
@keyframes ta-ke-kanan{to{transform:translate3d(150px,0,0)}}
@keyframes ta-ke-bawah{to{transform:translate3d(0,210px,0)}}
${c} .ta-c-atas{animation:ta-ke-atas ${o.pergi.lama}s ${$} 0s both}
${c} .ta-c-tgl{animation:ta-ke-kanan ${o.pergi.lama}s ${$} ${o.pergi.selang}s both}
${c} .ta-c-nama{animation:ta-ke-kanan ${o.pergi.lama}s ${$} ${o.pergi.selang*2}s both}
${c} .ta-c-bawah{animation:ta-ke-bawah ${o.pergi.lama+.1}s ${$} ${o.pergi.selang}s both}
${c} .ta-c-buka{pointer-events:none}
${c} .ta-c-panah{animation:none}
/* ---------- HALAMAN PERTAMA = panggung */
${a} .ta-hero{position:relative;height:auto;min-height:calc(var(--pg-h,720) * 1px);overflow:hidden;overflow:clip;background:${r.kertas};color:${r.tinta};text-align:left}
${a} .ta-hero::after{content:'';position:absolute;left:${i.lajur}px;top:calc(var(--pg-h,720) * 1px);bottom:0;width:1px;background:${r.tinta}}
${a} .ta-garis{position:absolute;left:${i.lajur}px;top:0;width:1px;height:calc(var(--pg-h,720) * 1px);background:${r.tinta};transform-origin:50% 50%}
${a} .ta-angka{position:absolute;left:0;top:0;width:${i.lajur}px;height:120px}
${a} .ta-n{position:absolute;left:${i.angkaKiri}px;display:block;font-family:${m.didone};font-size:${i.angka}px;font-weight:400;line-height:1;letter-spacing:-.04em;font-variation-settings:'opsz' 96;white-space:nowrap;transform-origin:0 0;color:${r.tinta}}
${[0,1,2].map(h=>`${a} .ta-n-${h}{top:${i.angkaAtas+h*i.angkaJarak}px}`).join(`
`)}
${a} .ta-foto{position:absolute;left:${i.isiKiri}px;top:${i.fotoAtas}px;width:calc(var(--ta-fw) * 1px);height:calc(var(--ta-fh) * 1px);transform-origin:0 0}
${a} .ta-foto{overflow:hidden;background:${r.kertas2}}
${a} .ta-foto-isi{position:absolute;left:0;top:-7%;width:100%;height:114%;display:block;object-fit:cover;object-position:50% 30%}
${a} .ta-polos{display:flex;align-items:center;justify-content:center;background:${r.tinta}}
${a} .ta-polos span{font-family:${m.didone};font-size:74px;line-height:1;letter-spacing:-.03em;color:${r.kertas}}
${a} .ta-polos i{margin:0 .08em;font-size:.62em;font-style:italic}
/* bingkai foto = EMPAT garis rambut (atas, bawah, kiri, kanan), masing-masing hanya digeser + dipanjangkan (transform):
   tebalnya tetap 1 px di sampul maupun halaman pertama, tanpa menganimasikan outline/border */
${a} .ta-bk{position:absolute;background:${r.tinta};pointer-events:none;transform-origin:0 0}
${a} .ta-bk-a,${a} .ta-bk-b{left:${i.isiKiri-f}px;width:calc(var(--ta-fw) * 1px + ${2*f}px);height:1px}
${a} .ta-bk-k,${a} .ta-bk-n{top:${i.fotoAtas-f}px;width:1px;height:calc(var(--ta-fh) * 1px + ${2*f}px)}
${a} .ta-bk-a{top:${i.fotoAtas-f}px}
${a} .ta-bk-b{top:calc(${i.fotoAtas+f-1}px + var(--ta-fh) * 1px)}
${a} .ta-bk-k{left:${i.isiKiri-f}px}
${a} .ta-bk-n{left:calc(${i.isiKiri+f-1}px + var(--ta-fw) * 1px)}
/* label tegak: ditulis tegak (dibaca dari bawah ke atas), mulai di bawah tiga angka: label panjang tidak menabrak angka */
${a} .ta-hal-v{position:absolute;left:${i.lajur/2-8}px;top:${i.angkaAtas+3*i.angkaJarak+22}px;margin:0;white-space:nowrap;writing-mode:vertical-rl;transform:rotate(180deg)}
${a} .ta-m{display:block;overflow:hidden;overflow:clip;padding-bottom:.1em}
${a} .ta-mi{display:block}
/* sesudah terbuka topeng dilepas (teks tidak boleh terpangkas wadahnya) */
${a}.kh-terbuka .ta-m{overflow:visible}
${a} .ta-h-label .ta-k{letter-spacing:.13em;white-space:nowrap}
${a} .ta-h-isi{position:relative;display:flex;flex-direction:column;min-height:calc(var(--pg-h,720) * 1px);padding:calc(${i.fotoAtas+14}px + var(--ta-fh) * 1px) ${i.isiKanan}px 22px ${i.isiKiri}px}
${a} .ta-h-label{position:absolute;left:${i.isiKiri}px;right:${i.isiKanan}px;top:25px;margin:0}
${a} .ta-h-ket{display:flex;justify-content:space-between;gap:12px}
${a} .ta-h-nama{font-family:${m.didone};font-size:66px;font-weight:400;line-height:.98;letter-spacing:-.03em;white-space:nowrap;color:${r.tinta}}
${a} .ta-h-ket+.ta-m{margin-top:10px}
${a} .ta-h-nama i{font-size:.67em;font-style:italic;letter-spacing:0}
${a} .ta-h-hl{display:block;height:1px;margin:14px 0 14px;background:${r.tinta};transform-origin:0 50%}
${a} .ta-h-dua{display:grid;grid-template-columns:1fr 1fr;gap:14px}
${a} .ta-h-s{margin-top:5px;font-size:14px;line-height:1.45;overflow-wrap:anywhere;color:${r.tinta}}
${a} .ta-h-gulir{margin:auto 0 0;padding-top:18px}
/* rupa SAMPUL benda halaman pertama (sebelum diketuk + titik awal ritual) */
${[0,1,2].map(h=>`${k} .ta-n-${h}{transform:${u(h)}}`).join(`
`)}
${[0,1].map(h=>`${k} .ta-garis-${h}{transform:${R(h)}}`).join(`
`)}
${k} .ta-foto{transform:${ia}}
${k} .ta-bk-a{transform:translate(calc(${w} - ${i.isiKiri-f}px),calc(${v} - ${i.fotoAtas-f}px)) scaleX(${T})}
${k} .ta-bk-b{transform:translate(calc(${w} - ${i.isiKiri-f}px),calc(${v} + ${E} - 1px - ${i.fotoAtas+f-1}px - var(--ta-fh) * 1px)) scaleX(${T})}
${k} .ta-bk-k{transform:translate(calc(${w} - ${i.isiKiri-f}px),calc(${v} - ${i.fotoAtas-f}px)) scaleY(${S})}
${k} .ta-bk-n{transform:translate(calc(${w} + ${L} - 1px - ${i.isiKiri+f-1}px - var(--ta-fw) * 1px),calc(${v} - ${i.fotoAtas-f}px)) scaleY(${S})}
${k} .ta-mi{transform:translate3d(0,112%,0)}
${k} .ta-hal-v .ta-mi{transform:translate3d(-130%,0,0)}
${k} .ta-h-hl{transform:scaleX(0)}
/* tiga angka + foto sudah berlapis sendiri SEBELUM diketuk (lapis tidak dibuat di bingkai ketukan); lepas sesudah terbuka */
${k} .ta-n,${k} .ta-foto{will-change:transform}
/* BABAK 2 + 3: semua kembali ke tempat halaman pertama (satu keyframe; awalnya = rupa sampul di atas) */
@keyframes ta-asal{to{transform:none}}
${[0,1].map(h=>`${c} .ta-garis-${h}{animation:ta-asal ${o.garis[h].lama}s ${d} ${o.garis[h].tunda}s both}`).join(`
`)}
${[0,1,2].map(h=>`${c} .ta-n-${h}{animation:ta-asal ${o.angka[h].lama}s ${d} ${o.angka[h].tunda}s both}`).join(`
`)}
${c} .ta-foto{animation:ta-asal ${o.foto.lama}s ${d} ${o.foto.tunda}s both}
${c} .ta-bk{animation:ta-asal ${o.foto.lama}s ${d} ${o.foto.tunda}s both}
${ea}
${c} .ta-mi{animation:ta-asal ${o.teks.lama}s ${x} var(--ta-t,${o.teks.mulai}s) both}
${c} .ta-h-hl{animation:ta-asal ${o.teks.lama+.2}s ${x} var(--ta-t,${o.teks.mulai}s) both}
/* ---------- BADAN: lajur kiri menerus, teks rata kiri, langsung tampil */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:linear-gradient(${r.tinta},${r.tinta}) ${i.lajur}px 0/1px 100% no-repeat ${r.kertas};color:${r.tinta};counter-reset:ta-hal 1}
/* min-height 420: label lajur tegak terpanjang ("Hal. NN — Menuju Hari Bahagia", ±255 px mulai 125 px) utuh di bagian pendek */
${a} .kh-sek{counter-increment:ta-hal;min-height:420px;padding:58px ${i.isiKanan}px 54px ${i.isiKiri}px;text-align:left;overflow:hidden;overflow:clip;background:transparent}
${a} .kh-sek-isi{max-width:none;margin:0}
${a} .ta-lajur{position:absolute;left:0;top:0;bottom:0;width:${i.lajur}px;pointer-events:none}
${a} .ta-lajur-tgl{position:absolute;left:${i.angkaKiri}px;top:${i.angkaAtas}px;font-family:${m.didone};font-size:${i.angka}px;line-height:${(i.angkaJarak/i.angka).toFixed(3)};letter-spacing:-.04em;font-variation-settings:'opsz' 96;color:${r.tinta}}
${a} .ta-lajur-v{position:absolute;left:${i.lajur/2-8}px;top:${i.angkaAtas+3*i.angkaJarak+22}px;white-space:nowrap;writing-mode:vertical-rl;transform:rotate(180deg)}
${a} .ta-lajur-v .ta-k::before{content:attr(data-hal) ' ' counter(ta-hal,decimal-leading-zero) '  —  '}
${a} .kh-kepala{margin-bottom:6px}
${a} .kh-kecil{font-family:${m.sans};font-size:10px;font-weight:600;letter-spacing:.2em;color:${r.tinta}}
${a} .kh-judul{margin-top:12px;font-family:${m.didone};font-size:42px;font-weight:400;line-height:1.02;letter-spacing:-.025em;color:${r.tinta}}
${a} .kh-p{font-family:${m.sans};font-size:14.5px;line-height:1.6;color:${r.tinta}}
${a} .kh-salam,${a} .kh-pengantar,${a} .kh-sek-isi>.kh-p{margin-top:14px}
${a} .kh-ayat blockquote{margin-top:16px;font-family:${m.didone};font-size:23px;font-style:italic;line-height:1.42;color:${r.tinta}}
${a} .kh-ayat .kh-kecil{margin-top:16px;color:${r.tinta2}}
${a} .ta-hl{display:block;height:1px;margin-top:22px;background:${r.tinta};transform-origin:0 50%}
/* foto berbingkai garis rambut + tepi kertas */
${a} .ta-ph{border:1px solid ${r.tinta};padding:4px;background:${r.kertas};border-radius:0!important;box-shadow:none!important;overflow:hidden}
${a} .ta-ph>.kh-foto-isi,${a} .ta-ph>img{position:relative;display:block;width:100%;height:100%;object-fit:cover}
${a} .kh-orang{margin-top:30px}
${a} .kh-orang .kh-bfoto{width:132px;height:176px;margin:0 0 16px}
${a} .kh-berdua .kh-bfoto{width:100%;height:auto;aspect-ratio:4/5}
${a} .kh-nama{font-family:${m.didone};font-size:33px;font-weight:400;line-height:1.06;letter-spacing:-.02em;overflow-wrap:break-word;color:${r.tinta}}
${a} .kh-nama.kh-panjang{font-size:26px}
${a} .kh-ortu{margin-top:12px;font-family:${m.sans};font-size:14.5px;line-height:1.5;color:${r.tinta}}
${a} .kh-ortu b{font-size:10px;font-weight:600;letter-spacing:.2em;color:${r.merah}}
${a} .kh-ig{font-size:14px;letter-spacing:.02em;color:${r.tinta2};opacity:1}
${a} .kh-dan{margin-top:22px;font-family:${m.didone};font-size:44px;font-style:italic;line-height:1;color:${r.tinta}}
/* acara: jam jadi gambar */
${a} .ta-acara{position:relative;margin-top:26px}
${a} .ta-jam{margin-left:-4px;font-family:${m.didone};font-size:clamp(84px,31vw,112px);font-weight:400;line-height:1;letter-spacing:-.045em;font-variation-settings:'opsz' 96;white-space:nowrap;color:${r.tinta}}
${a} .ta-jam span{font-size:.54em;vertical-align:.6em;letter-spacing:-.03em}
${a} .ta-acara-nama{margin-top:18px}
${a} .ta-acara-tgl,${a} .ta-acara-jam,${a} .ta-acara-alamat{font-family:${m.sans};font-size:14.5px;line-height:1.55;color:${r.tinta}}
${a} .ta-acara-tgl{margin-top:8px}
${a} .ta-acara-tempat{margin-top:8px;font-family:${m.sans};font-size:15px;font-weight:600;line-height:1.4;color:${r.tinta}}
${a} .ta-tautan{display:inline-flex;align-items:center;min-height:44px;margin-top:4px;color:${r.tinta};text-decoration:none}
${a} .ta-tautan::after{content:'→';margin-left:8px;font-family:${m.didone};font-size:16px;letter-spacing:0}
${a} .ta-tautan{background:linear-gradient(${r.tinta},${r.tinta}) 0 calc(50% + 12px)/100% 1px no-repeat}
/* hitung mundur: empat angka Didone, tanpa kotak */
${a} .kh-hitung{gap:10px;margin-top:28px;margin-bottom:12px}
/* hitung mundur: label kecil kamus sama dengan judul data, jadi hanya judul yang tampil (dulu tertulis tiga kali dengan label lajur) */
${a} .kh-s-hitungMundur .kh-kepala .kh-kecil{display:none}
${a} .kh-s-hitungMundur .kh-judul{margin-top:0}
${a} .kh-hitung>div{padding:0;border:0;background:transparent;text-align:left}
${a} .kh-hitung b{font-family:${m.didone};font-size:54px;font-weight:400;letter-spacing:-.04em;font-variation-settings:'opsz' 96;color:${r.tinta}}
${a} .kh-hitung span{margin-top:6px;font-family:${m.sans};font-size:10px;font-weight:600;color:${r.tinta}}
${a} .kh-babak{margin-top:24px;padding-top:16px;border-top:1px solid ${r.tinta}}
${a} .kh-babak .kh-kecil{color:${r.merah}}
${a} .kh-babak h3{font-family:${m.didone};font-size:27px;font-weight:400;line-height:1.1;color:${r.tinta}}
${a} .kh-galeri{gap:18px;margin-top:22px;padding:0}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important}
${a} .kh-btn{min-height:46px;margin-top:16px;padding:0 18px;border:1px solid ${r.tinta};border-radius:0;color:${r.tinta};font-family:${m.sans};font-size:10.5px;font-weight:600;letter-spacing:.2em}
${a} .kh-btn-isi{background:${r.tinta};border-color:${r.tinta};color:${r.kertas}}
${a} .kh-f label,${a} .kh-f legend{font-family:${m.sans};font-size:10px;font-weight:600;color:${r.tinta}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:0;border-bottom:1px solid ${r.tinta};border-radius:0;background:transparent;color:${r.tinta};font-family:${m.sans};font-size:16px}
${a} .kh-f input[type=text],${a} .kh-f textarea{padding:10px 0}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:${r.tinta};color:${r.tinta};font-family:${m.sans};font-size:14px;padding:0 9px}
${a} .kh-catat{font-family:${m.sans};font-size:14.5px}
${a} .kh-uc{border-top:1px solid ${r.tinta}}
${a} .kh-uc b{font-family:${m.sans};font-size:14.5px;font-weight:600;letter-spacing:0;color:${r.tinta}}
${a} .kh-uc span{font-size:10px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:${r.tinta2};opacity:1}
${a} .kh-uc p{font-family:${m.sans};font-size:14.5px}
${a} .kh-rek{padding:18px 0 4px;border:0;border-top:1px solid ${r.tinta};background:transparent;color:${r.tinta}}
${a} .kh-rek .kh-kecil{color:${r.merah}}
${a} .kh-nomor{font-family:${m.didone};font-size:30px;font-weight:400;letter-spacing:-.01em}
${a} .kh-an{font-family:${m.sans};font-size:14.5px}
${a} .kh-qris{margin:20px 0 0;border:1px solid ${r.tinta}}
${a} .kh-kado .kh-p{font-size:14.5px}
${a} .kh-tutup-kami{margin-top:22px}
${a} .tu-fb.tu-fb-penyela,${a} .tu-fb.tu-fb-penutup{border-radius:0;box-shadow:0 0 0 4px ${r.kertas},0 0 0 5px ${r.tinta}}
${a} .tu-fb.tu-fb-penutup{margin-left:5px}
${a} .kh-tutup-nama{font-family:${m.didone};font-size:42px;font-weight:400;line-height:1;letter-spacing:-.03em;white-space:nowrap;color:${r.tinta}}
${a} .kh-kel{font-family:${m.sans};font-size:14.5px;color:${r.tinta2}}
${a} .kh-warna{justify-content:flex-start}
${a} .kh-kosong{color:${r.tinta2}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${r.tinta}}
/* ---------- PARALAKS GULIR (halus): benda beda laju dengan teks; hanya transform, hanya sesudah terbuka */
@keyframes ta-px-foto{from{transform:translate3d(0,-5.5%,0)}to{transform:translate3d(0,5.5%,0)}}
/* halaman pertama: mulai dari diam (gulir 0 = rupa akhir bukaan, tanpa loncat saat sampul dibuang) */
@keyframes ta-px-hero-foto{from{transform:none}to{transform:translate3d(0,5.5%,0)}}
@keyframes ta-px-hero-angka{from{transform:none}to{transform:translate3d(0,-22px,0)}}
/* amplitudo <= ruang kosong di sekeliling bendanya (angka jam 12 px, hitung mundur 10 px, galeri 7 px): benda tidak pernah menabrak tulisan tetangga */
@keyframes ta-px-lambat{from{transform:translate3d(0,12px,0)}to{transform:translate3d(0,-12px,0)}}
@keyframes ta-px-hitung{from{transform:translate3d(0,10px,0)}to{transform:translate3d(0,-10px,0)}}
@keyframes ta-px-g1{from{transform:translate3d(0,-7px,0)}to{transform:translate3d(0,7px,0)}}
@keyframes ta-px-g2{from{transform:translate3d(0,7px,0)}to{transform:translate3d(0,-7px,0)}}
@keyframes ta-px-garis{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes ta-px-lajur{from{transform:rotate(180deg) translate3d(0,-10px,0)}to{transform:rotate(180deg) translate3d(0,10px,0)}}
@media (prefers-reduced-motion:no-preference){
@supports (animation-timeline:view()){
${a}.kh-terbuka .ta-foto-isi{animation:ta-px-hero-foto linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
${a}.kh-terbuka .ta-angka{animation:ta-px-hero-angka linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
${a}.kh-terbuka .ta-jam{animation:ta-px-lambat linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .ta-hl{animation:ta-px-garis linear both;animation-timeline:view();animation-range:entry 0% cover 34%}
${a}.kh-terbuka .ta-lajur-v{animation:ta-px-lajur linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .kh-hitung{animation:ta-px-hitung linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .kh-galeri>.kh-bfoto:nth-child(odd){animation:ta-px-g1 linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .kh-galeri>.kh-bfoto:nth-child(even){animation:ta-px-g2 linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .kh-orang .kh-bfoto>.kh-foto-isi,${a}.kh-terbuka .kh-orang .kh-bfoto>img{animation:ta-px-foto linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
}
}
@media (prefers-reduced-motion:reduce){${a} .ta-sampul *,${a} .ta-hero *,${a} .kh-isi *{animation:none!important}}
`}const Aa={tema:ka,idAkar:"minimalisTigaAngka",aw:"ta",durasiBuka:ua,kamus:Y(),adegan:"studio",bingkai:xa,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:ja,sampul:ba,hero:ya,tirai:wa,ganti:{acara:(a,t)=>va(a,t)},sesudah:(a,t)=>aa(a,t)},H="kekinian-premier",za="#kekinianPremier",P=V,e={hitam:"#0B0A09",hitam2:"#151310",gading:"#EBE4D6",gading2:"#CFC7B8",abu:"#A8A092",amber:"#D9A441"},l={judul:"'Marcellus','Cormorant Garamond',Georgia,serif",rapat:"'Antonio','Bebas Neue','Arial Narrow',sans-serif",miring:"'Newsreader','Cormorant Garamond',Georgia,serif",badan:"'Jost','Plus Jakarta Sans','Helvetica Neue',Arial,sans-serif"},Sa={bilah:206,bilahSusut:.9,celah:151,celahSusut:.6,wajah:.36,besar:1.08},I={foto:.653,panelMin:250},Pa={pergi:{lama:.8,selang:.07},bilah:{tunda:.42,lama:1.5},panel:{tunda:.52,lama:1.6},foto:{tunda:.36,lama:1.95},teks:{mulai:1.95,selang:.07,lama:.6}},Ka=3e3,Ta=22,Ba=40,b={persembahan:{id:"Keluarga besar mempersembahkan",en:"Our families proudly present"},slogan:{id:"Sebuah kisah yang sampai ke pelaminan.",en:"A love story, now showing."},dibintangi:{id:"dibintangi",en:"starring"},dan:{id:"dan",en:"and"},keluarga:{id:"keluarga",en:"families of"},lokasi:{id:"lokasi",en:"location"},adegan:{id:"Adegan",en:"Scene"},pernikahan:{id:"Pernikahan",en:"The Wedding of"},kalimat:{id:"Dengan hormat, kami mengundang Anda untuk hadir dan memberi doa restu.",en:"We request the honour of your presence and your blessing."},gulir:{id:"Gulir untuk adegan berikutnya",en:"Scroll for the next scene"},produksi:{id:"Produksi",en:"Production"},judul:{id:"Judul",en:"Title"},tanggal:{id:"Tanggal",en:"Date"},jam:{id:"Jam",en:"Time"},hari:{id:"Hari",en:"Day"}},Ma={id:H,nama:"Premier",keluarga:"kekinian",deskripsi:"Undangan sebagai poster film: foto kalian di layar lebar, judul nama berdua, blok kredit. Diketuk, bilah hitamnya membuka.",palet:{kertas:e.hitam,kertas2:e.hitam2,tinta:e.gading,aksen:e.amber,aksen2:e.abu,lain:{gading2:e.gading2}},font:{script:l.judul,serif:l.judul,sans:l.rapat,urlStylesheet:null},pembuka:"bilah-layar-lebar",lapisanGerak:[],dukungTanpaFoto:!0,...O("Poster film"),kurasi:"tayang",pratinjau:`tema/pratinjau/${H}.jpg`,paket:"basic"},C=a=>(a.trim().charAt(0)||"·").toUpperCase();function X(a){const t=a.namaLengkap.trim();return t&&t.length<=Ta?t:a.namaPanggilan.trim()||t}const Ua=36;function q(a){const t=[a.namaAyah.trim(),a.namaIbu.trim()].filter(Boolean).join(" & ");return t.length<=Ua?t:a.namaAyah.trim()||a.namaIbu.trim()}function Ra(a){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(a??"");return t?`00:00:${t[3]}:${t[2]}`:null}function _a(a,t,i,o){const[s,p]=t.nama();return a.paskan(n("p",{class:i,...a.ketuk("nama")},s,n("i",{},"&"),p),17)}function na(a,t){const[i,o]=a.pasangan;return n("p",{class:"pr-kredit-baris"},`${t.l(b.dibintangi)} `,n("b",{},X(i)),` ${t.l(b.dan)} `,n("b",{},X(o)))}function La(a,t){return!(a>0)||!(t>0)?40:Math.round(a*360*10/t)/10}function Ea(a,t){const i=a.querySelector(".pr-judul");if(!i)return;const o=()=>{i.offsetHeight&&a.style.setProperty("--pr-jh",String(La(i.offsetHeight,a.clientWidth)))};if(o(),typeof ResizeObserver!="function")return;const s=new ResizeObserver(o);s.observe(i),t.padaBersih(()=>s.disconnect())}function Da(a,t){const i=a.data.bagian.sampul.isi,o=t.tanggal(),[s,p]=Q(i.sapaanTamu),g=a.namaTamu({class:"pr-c-tamu"})??(p?n("p",{class:"pr-c-tamu"},p):null),[d,$]=a.pasangan,x=u=>u.length>0&&u.length<=Ba,k=[q(d),q($)].filter(x),c=a.acaraUtama?.tempat.trim()??"";return n("div",{class:"pr-sampul"},n("i",{class:"pr-jangkar","aria-hidden":"true"}),n("div",{class:"pr-atas gu-lewati"},n("i",{class:"pr-sinar","aria-hidden":"true"}),n("div",{class:"pr-debu","aria-hidden":"true"},...[0,1,2,3,4,5].map(u=>n("i",{class:`pr-debu-${u}`}))),n("p",{class:"pr-k pr-abu pr-a-1"},t.l(b.persembahan)),n("i",{class:"pr-tiang","aria-hidden":"true"}),n("p",{class:"pr-k pr-amber pr-a-2"},i.judul),n("p",{class:"pr-a-tgl"},o?`${o.tgl} ${o.bulan} ${o.tahun}`:a.acaraUtama?.tanggal??"")),n("p",{class:"pr-c pr-c-slogan pr-it"},t.l(b.slogan)),n("div",{class:"pr-c pr-c-kredit pr-kredit"},na(a,t),...k.map(u=>n("p",{class:"pr-kredit-baris"},`${t.l(b.keluarga)} `,n("b",{},u))),x(c)?n("p",{class:"pr-kredit-baris"},`${t.l(b.lokasi)} `,n("b",{},c)):null),n("div",{class:"pr-c pr-c-kepada"},n("p",{class:"pr-k pr-abu"},s),g?a.paskan(g,14):null),a.tombolBuka(n("button",{type:"button",class:"pr-c pr-c-buka"},n("span",{class:"pr-k pr-amber"},i.teksTombol),n("i",{class:"pr-kilau","aria-hidden":"true"}))))}function Ga(a,t,i){return n("div",{class:`kh-foto pr-layar ${i}`},a)}function K(a,...t){for(const i of t)i?.classList.add("pr-mi");return n("span",{class:`pr-m pr-d${a}`},...t)}function Fa(a,t){const[i,o]=t.nama(),s=t.tanggal(),p=a.foto(a.data.bagian.sampul.isi.foto),g=p?Z(a,{info:p,sasaran:"sampul",ulang:0},"pr-foto-isi",!0):n("div",{class:"pr-foto-isi pr-polos","aria-hidden":"true"},n("i",{class:"pr-sinar"}),n("span",{},C(i),n("i",{},"&"),C(o))),d=Ra(a.acaraUtama?.tanggal);return n("section",{class:"kh-hero pr-hero"},n("div",{class:"pr-foto gu-lewati"},g),n("p",{class:"pr-kode pr-kode-ki gu-lewati","aria-hidden":"true"},`${t.l(b.adegan)} 01`),d?n("p",{class:"pr-kode pr-kode-ka gu-lewati","aria-hidden":"true"},d):null,n("div",{class:"pr-panel gu-lewati"},n("div",{class:"pr-pin"},K(0,n("span",{class:"pr-k pr-amber"},t.l(b.pernikahan))),_a(a,t,"pr-judul")),n("p",{class:"pr-kalimat"},K(1,n("span",{class:"pr-it"},t.l(b.kalimat)))),n("div",{class:"pr-kredit pr-h-kredit"},K(2,na(a,t)),s?K(3,n("p",{class:"pr-kredit-baris",...a.ketuk("tanggal")},`${s.hari} `,n("b",{},`${s.tgl.padStart(2,"0")} . ${s.bln} . ${s.tahun}`))):null),n("p",{class:"pr-gulir","aria-hidden":"true"},K(5,n("span",{class:"pr-k pr-abu"},t.l(b.gulir))))))}function Ja(a,t,i){const o=i.kamus[a],s=Array.isArray(o)?o[0]:"";return n("div",{class:"pr-kop","aria-hidden":"true"},n("p",{class:"pr-k pr-amber pr-kop-no","data-adegan":i.l(b.adegan)}),n("p",{class:"pr-k pr-abu"},s),n("i",{class:"pr-kop-garis"}))}function Na(a,t){const i=a.data.bagian.acara.isi.daftar,[o,s]=t.nama(),p=(g,d,...$)=>n("div",{class:`pr-sel ${d}`},n("small",{},g),...$);return n("section",{class:"kh-sek kh-s-acara"},n("div",{class:"kh-sek-isi"},t.kepala("acara"),...i.map((g,d)=>{const $=ga(g.tanggal,a.bahasa),x=g.jamSelesai?`${D(g.jamMulai)} - ${D(g.jamSelesai)}`:`${D(g.jamMulai)} ${g.zona}`;return n("div",{class:"pr-klap"},n("i",{class:"pr-klap-lengan","aria-hidden":"true"}),n("div",{class:"pr-klap-papan"},d===0?p(t.l(b.produksi),"pr-sel-3",n("b",{},`${o} & ${s}`)):null,p(t.l(b.adegan),"pr-sel-1",n("b",{},String(d+2).padStart(2,"0"))),p(t.l(b.judul),"pr-sel-2",n("b",{},g.nama)),n("div",{class:"pr-sel pr-sel-1",...a.ketuk("tanggal")},n("small",{},t.l(b.tanggal)),n("span",{},$?`${$.tgl.padStart(2,"0")}.${$.bln}.${$.tahun.slice(2)}`:g.tanggal)),p(t.l(b.jam),"pr-sel-1",n("span",{},x)),p(t.l(b.hari),"pr-sel-1",n("span",{},$?$.hari:"")),n("div",{class:"pr-sel pr-sel-3",...a.ketuk("lokasi")},n("small",{},t.l(b.lokasi)),n("span",{},g.tempat),g.alamat?n("em",{},g.alamat):null)),W(a,g,t,"pr-tautan pr-k"))})))}function Ha(){const a=za,t=Sa,i=Pa,o="var(--tu-pangkas,0)",s=`(${t.bilah} - ${t.bilahSusut} * ${o})`,p=`(${t.celah} - ${t.celahSusut} * ${o})`,g=`(${s} + ${p})`,d=w=>`calc(${P} + ${w} * 1px)`,$="cubic-bezier(.7,0,.2,1)",x="cubic-bezier(.4,0,.75,.75)",k="cubic-bezier(.2,.7,.2,1)",c=`${a}:not(.kh-terbuka)`,u=`${a}.kh-membuka`,R=Array.from({length:7},(w,v)=>`${u} .pr-d${v}{--pr-t:${(i.teks.mulai+v*i.teks.selang).toFixed(3)}s}`).join(`
`),_=[[60,150,.5,7.5,0],[120,96,.3,9.5,-3],[210,60,.5,6.5,-1.5],[170,178,.28,11,-5],[290,120,.38,8.5,-2.2],[250,28,.3,12.5,-6]];return`
${a}{--pr-u:calc(var(--pg-w,360) / 360 * 1px);--pr-fh:min(var(--pg-h,720) * ${I.foto},var(--pg-h,720) - ${I.panelMin});background:${e.hitam};color:${e.gading};font-family:${l.badan}}
${a} .pr-k{font-family:${l.rapat};font-size:10.5px;font-weight:400;line-height:1.4;letter-spacing:.3em;text-transform:uppercase}
${a} .pr-amber{color:${e.amber}}
${a} .pr-abu{color:${e.abu}}
${a} .pr-it{font-family:${l.miring};font-style:italic;font-weight:400}
${a} .pr-kredit{font-family:${l.rapat};text-align:center;color:${e.abu}}
${a} .pr-kredit-baris{font-size:10px;font-weight:300;line-height:19px;letter-spacing:.09em;text-transform:uppercase;white-space:normal;overflow-wrap:anywhere}
${a} .pr-kredit-baris b{font-size:1.35em;font-weight:500;letter-spacing:.06em;color:${e.gading}}
/* ---------- SAMPUL: bilah atas + benda yang pergi. Celah dan bawahnya tembus pandang (foto + panel halaman pertama) */
${a} .pr-sampul{position:relative;width:360px;height:720px;background:transparent;color:${e.gading};font-family:${l.rapat}}
${a} .pr-jangkar{display:none}
${a} .pr-atas{position:absolute;left:0;right:0;top:0;height:${d(s)};overflow:hidden;background:${e.hitam};box-shadow:inset 0 -1px 0 rgba(217,164,65,.7);text-align:center}
${a} .pr-sinar{position:absolute;left:-60px;top:calc(${P} - 40px);width:520px;height:330px;background:linear-gradient(115deg,rgba(235,228,214,.14),rgba(235,228,214,0) 62%);clip-path:polygon(100% 0,0 58%,0 100%,38% 100%)}
${a} .pr-debu{position:absolute;left:0;right:0;top:${P};height:206px}
${a} .pr-debu i{position:absolute;width:2px;height:2px;border-radius:50%;background:${e.gading}}
${_.map(([w,v,L,E,T],S)=>`${a} .pr-debu-${S}{left:${w}px;top:${v}px;opacity:${L};animation:pr-debu-${S%3} ${E}s ease-in-out ${T}s infinite}`).join(`
`)}
@keyframes pr-debu-0{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(14px,-18px,0)}}
@keyframes pr-debu-1{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(-12px,-10px,0)}}
@keyframes pr-debu-2{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(8px,16px,0)}}
${a} .pr-atas p{position:absolute;left:0;right:0;margin:0}
${a} .pr-a-1{top:${d(`(44 - .25 * ${o})`)}}
${a} .pr-tiang{position:absolute;left:50%;top:${d(`(76 - .38 * ${o})`)};width:1px;height:calc((34 - .14 * ${o}) * 1px);background:${e.amber}}
${a} .pr-a-2{top:${d(`(124 - .56 * ${o})`)}}
${a} .pr-a-tgl{top:${d(`(144 - .6 * ${o})`)};font-family:${l.judul};font-size:15px;line-height:1.4;letter-spacing:.2em;text-transform:uppercase;color:${e.gading}}
${a} .pr-c{position:absolute;left:22px;right:22px;margin:0;text-align:center}
/* --pr-jh = tinggi judul (px kanvas, ditulis skrip; 40 = satu baris). Judul dua baris (nama panjang): slogan dilipat
   (ukuran huruf 0) dan blok kredit naik menggantikannya, supaya tidak menimpa Kepada Yth. */
${a} .pr-c-slogan{top:${d(`(${g} + 48 + var(--pr-jh,40) - .02 * ${o})`)};font-size:calc(clamp(0,52 - var(--pr-jh,40),1) * clamp(0,60 - ${o},1) * 14.5px);line-height:1.3;color:${e.gading2}}
${a} .pr-c-kredit{top:${d(`(${g} + 90 + var(--pr-jh,40) - 34 * clamp(0,var(--pr-jh,40) - 51,1) - 24 * clamp(0,${o} - 59,1) * clamp(0,52 - var(--pr-jh,40),1) - .25 * ${o})`)}}
${a} .pr-c-kepada{bottom:max(82px,calc(${P} + 72px))}
${a} .pr-c-tamu{margin-top:3px;font-family:${l.miring};font-size:21px;font-style:italic;line-height:1.3;white-space:nowrap;color:${e.gading}}
${a} .pr-c-buka{bottom:max(24px,calc(${P} + 16px));height:46px;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1px solid ${e.amber};border-radius:0;background:${e.hitam};cursor:pointer;-webkit-tap-highlight-color:transparent}
${a} .pr-c-buka .pr-k{font-size:11px}
/* gerak hidup sampul diam: debu proyektor melayang (6 butir, tiga tempo) + kilau melintas di tombol (transform saja) */
${a} .pr-kilau{position:absolute;left:0;top:0;width:54px;height:100%;background:linear-gradient(100deg,rgba(217,164,65,0),rgba(217,164,65,.22),rgba(217,164,65,0));transform:translate3d(-80px,0,0);animation:pr-kilau 4.6s ease-in-out 1.2s infinite}
@keyframes pr-kilau{0%,55%{transform:translate3d(-80px,0,0)}100%{transform:translate3d(340px,0,0)}}
/* BABAK 1: slogan, kredit, Kepada, tombol turun keluar layar (tanpa pudar). BABAK 2: bilah atas naik */
@keyframes pr-ke-bawah-0{to{transform:translate3d(0,120px,0)}}
@keyframes pr-ke-bawah-1{to{transform:translate3d(0,190px,0)}}
@keyframes pr-ke-bawah-2{to{transform:translate3d(0,300px,0)}}
@keyframes pr-ke-bawah-3{to{transform:translate3d(0,340px,0)}}
@keyframes pr-ke-atas{to{transform:translate3d(0,-102%,0)}}
${u} .pr-c-buka{animation:pr-ke-bawah-0 ${i.pergi.lama}s ${x} 0s both;pointer-events:none}
${u} .pr-c-kepada{animation:pr-ke-bawah-1 ${i.pergi.lama+.1}s ${x} ${i.pergi.selang}s both}
${u} .pr-c-kredit{animation:pr-ke-bawah-2 ${i.pergi.lama+.3}s ${x} ${i.pergi.selang*2}s both}
${u} .pr-c-slogan{animation:pr-ke-bawah-3 ${i.pergi.lama+.4}s ${x} ${i.pergi.selang*3}s both}
${u} .pr-atas{animation:pr-ke-atas ${i.bilah.lama}s ${$} ${i.bilah.tunda}s both}
${u} .pr-kilau{animation:none}
/* ---------- HALAMAN PERTAMA = panggung */
${a} .pr-hero{position:relative;height:auto;min-height:calc(var(--pg-h,720) * 1px);overflow:hidden;overflow:clip;background:${e.hitam};color:${e.gading};text-align:center}
${a} .pr-foto{position:relative;height:calc(var(--pr-fh) * 1px);overflow:hidden;background:${e.hitam}}
${a} .pr-foto-isi{position:absolute;left:0;top:-5%;width:100%;height:110%;display:block;object-fit:cover;object-position:50% 22%;transform-origin:50% 30%}
${a} .pr-polos{display:flex;align-items:center;justify-content:center;background:radial-gradient(120% 90% at 50% 40%,#2A2520,${e.hitam})}
${a} .pr-polos .pr-sinar{top:-40px}
/* tanpa foto: monogram di tinggi yang sama dengan wajah foto (36% tinggi foto), jadi utuh di celah sampul */
${a} .pr-polos span{position:absolute;left:0;right:0;top:37.3%;transform:translateY(-50%);text-align:center;font-family:${l.judul};font-size:92px;line-height:1;letter-spacing:.08em;color:${e.gading}}
${a} .pr-polos span i{margin:0 .1em;font-family:${l.miring};font-size:.6em;font-style:italic;letter-spacing:0;color:${e.amber}}
${a} .pr-kode{position:absolute;top:14px;margin:0;padding:4px 7px;background:${e.hitam};color:${e.gading};font-family:${l.rapat};font-size:10.5px;line-height:1.3;letter-spacing:.14em;text-transform:uppercase}
${a} .pr-kode-ki{left:14px}
${a} .pr-kode-ka{right:14px}
${a} .pr-panel{position:relative;display:flex;flex-direction:column;min-height:calc((var(--pg-h,720) - var(--pr-fh)) * 1px);padding:0 22px 16px;background:${e.hitam};box-shadow:0 -1px 0 rgba(217,164,65,.7);text-align:center}
${a} .pr-pin{padding-top:calc(22 * var(--pr-u));transform-origin:50% 0}
${a} .pr-judul{margin-top:calc(5 * var(--pr-u));font-family:${l.judul};font-size:calc(33 * var(--pr-u));font-weight:400;line-height:1.2;letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;color:${e.gading}}
${a} .pr-judul i{margin:0 .38em 0 .22em;font-family:${l.miring};font-size:.8em;font-style:italic;letter-spacing:0;text-transform:none;color:${e.amber}}
${a} .pr-kalimat{margin:12px 8px 0;font-size:14.5px;line-height:1.5;color:${e.gading2}}
${a} .pr-h-kredit{margin-top:16px}
${a} .pr-gulir{margin:auto 0 0;padding-top:16px}
${a} .pr-m{display:block;overflow:hidden;overflow:clip;padding-bottom:.08em}
${a} .pr-mi{display:block}
/* sesudah terbuka topeng dilepas (teks tidak boleh terpangkas wadahnya) */
${a}.kh-terbuka .pr-m{overflow:visible}
/* rupa SAMPUL benda halaman pertama: foto digeser ke celah + sedikit besar, panel naik ke bawah celah, judul berskala kanvas */
${c} .pr-foto-isi{transform:translate3d(0,calc(${z(`${s} + ${p} / 2`)} - var(--pr-fh) * ${t.wajah}px),0) scale(${t.besar})}
${c} .pr-panel{transform:translate3d(0,calc(${z(g)} - var(--pr-fh) * 1px),0)}
${c} .pr-pin{transform:scale(calc(${j} * 360 / var(--pg-w,360)))}
${c} .pr-kode{transform:translate3d(0,-70px,0)}
${c} .pr-mi{transform:translate3d(0,112%,0)}
/* tiga benda besar bukaan sudah berlapis sendiri SEBELUM diketuk (lapis tidak dibuat di bingkai ketukan); dilepas sesudah terbuka */
${c} .pr-foto-isi,${c} .pr-panel,${c} .pr-atas{will-change:transform}
/* BABAK 2 + 3: kembali ke tempat halaman pertama (awal keyframe = rupa sampul di atas) */
@keyframes pr-asal{to{transform:none}}
${u} .pr-foto-isi{animation:pr-asal ${i.foto.lama}s ${$} ${i.foto.tunda}s both}
${u} .pr-panel{animation:pr-asal ${i.panel.lama}s ${$} ${i.panel.tunda}s both}
${u} .pr-pin{animation:pr-asal ${i.panel.lama}s ${$} ${i.panel.tunda}s both}
${u} .pr-kode{animation:pr-asal ${i.teks.lama}s ${k} ${i.teks.mulai-.1}s both}
${R}
${u} .pr-mi{animation:pr-asal ${i.teks.lama}s ${k} var(--pr-t,${i.teks.mulai}s) both}
/* ---------- BADAN: ruang gelap, teks langsung tampil */
${a}.kh-js .kh-rv{opacity:1;transform:none;transition:none}
${a} .kh-isi{background:${e.hitam};color:${e.gading};counter-reset:pr-adegan 1}
${a} .kh-sek{counter-increment:pr-adegan;padding:26px 22px 56px;text-align:left;overflow:hidden;overflow:clip;background:transparent}
${a} .kh-sek-isi{max-width:none;margin:0}
${a} .pr-kop{position:relative;display:flex;justify-content:space-between;gap:12px;margin-bottom:22px;padding-bottom:10px}
${a} .pr-kop p{margin:0}
${a} .pr-kop-no::before{content:attr(data-adegan) ' ' counter(pr-adegan,decimal-leading-zero)}
${a} .pr-kop-garis{position:absolute;left:0;right:0;bottom:0;height:1px;background:${e.amber};opacity:.7;transform-origin:0 50%}
${a} .kh-kepala .kh-kecil{display:none}
${a} .kh-kecil{font-family:${l.rapat};font-size:10.5px;font-weight:400;letter-spacing:.3em;color:${e.abu}}
${a} .kh-judul{margin-top:0;font-family:${l.judul};font-size:27px;font-weight:400;line-height:1.2;letter-spacing:.12em;text-transform:uppercase;color:${e.gading}}
${a} .kh-p{font-family:${l.badan};font-size:15px;line-height:1.65;color:${e.gading2}}
${a} .kh-salam,${a} .kh-pengantar,${a} .kh-sek-isi>.kh-p{margin-top:12px}
${a} .kh-ayat blockquote{font-family:${l.miring};font-size:21px;font-style:italic;line-height:1.5;color:${e.gading}}
${a} .kh-ayat .kh-kecil{margin-top:16px}
/* foto badan: layar kecil bergaris gading */
${a} .pr-layar{border:1px solid rgba(235,228,214,.55);padding:3px;background:${e.hitam};border-radius:0!important;box-shadow:none!important;overflow:hidden}
${a} .pr-layar>.kh-foto-isi,${a} .pr-layar>img{position:relative;display:block;width:100%;height:100%;object-fit:cover}
${a} .kh-orang{margin-top:28px}
${a} .kh-orang .kh-bfoto{width:150px;height:200px;margin:0 0 16px}
${a} .kh-berdua .kh-bfoto{width:100%;height:auto;aspect-ratio:16/10}
${a} .kh-nama{font-family:${l.judul};font-size:27px;font-weight:400;line-height:1.2;letter-spacing:.08em;text-transform:uppercase;color:${e.gading}}
${a} .kh-nama.kh-panjang{font-size:20px;letter-spacing:.05em}
${a} .kh-ortu{margin-top:10px;font-family:${l.badan};font-size:15px;line-height:1.55;color:${e.gading2}}
${a} .kh-ortu b{font-family:${l.rapat};font-size:10.5px;font-weight:400;letter-spacing:.3em;color:${e.amber}}
${a} .kh-ig{font-family:${l.badan};font-size:14px;color:${e.abu};opacity:1}
${a} .kh-dan{margin-top:22px;font-family:${l.miring};font-size:34px;font-style:italic;line-height:1;color:${e.amber}}
/* papan klap */
/* ruang 50 px di atas papan: lengan yang terangkat (8 derajat = 44 px di ujung kanan) tidak menimpa tulisan di atasnya */
${a} .pr-klap{position:relative;margin-top:50px}
${a} .pr-klap-lengan{display:block;height:22px;background:repeating-linear-gradient(115deg,${e.hitam} 0 22px,${e.gading} 22px 44px);box-shadow:inset 0 0 0 1px ${e.gading};transform-origin:0 100%}
${a} .pr-klap-papan{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:1.5px;padding:1.5px;background:${e.hitam};box-shadow:0 0 0 1px ${e.gading}}
${a} .pr-sel{min-width:0;padding:7px 9px 8px;background:${e.gading};color:${e.hitam};font-family:${l.rapat};font-size:14px;line-height:1.35;letter-spacing:.07em;text-transform:uppercase;overflow-wrap:anywhere}
${a} .pr-sel-2{grid-column:span 2}
${a} .pr-sel-3{grid-column:span 3}
${a} .pr-sel small{display:block;margin-bottom:2px;font-size:10px;font-weight:500;letter-spacing:.2em;color:#4A443C}
${a} .pr-sel b{font-family:${l.judul};font-size:17px;font-weight:400;letter-spacing:.06em}
${a} .pr-sel span{display:block}
${a} .pr-sel em{display:block;margin-top:2px;font-style:normal;font-size:14px;letter-spacing:.03em;color:#2B2722}
${a} .pr-tautan{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;color:${e.amber};text-decoration:none;background:linear-gradient(${e.amber},${e.amber}) 0 calc(50% + 12px)/100% 1px no-repeat}
${a} .pr-tautan::after{content:'→';margin-left:8px;letter-spacing:0}
/* hitung mundur: empat kotak bergaris amber, angka rapat besar */
${a} .kh-hitung{gap:8px;margin-top:28px;margin-bottom:12px}
${a} .kh-hitung>div{padding:14px 0 12px;border:1px solid rgba(217,164,65,.6);background:transparent;text-align:center;overflow:hidden;overflow:clip}
${a} .kh-hitung b{font-family:${l.rapat};font-size:40px;font-weight:300;letter-spacing:.04em;color:${e.gading}}
${a} .kh-hitung span{font-family:${l.rapat};font-size:10px;letter-spacing:.24em;color:${e.abu}}
${a} .kh-babak{margin-top:22px;padding-top:14px;border-top:1px solid rgba(235,228,214,.3)}
${a} .kh-babak .kh-kecil{color:${e.amber}}
${a} .kh-babak h3{font-family:${l.judul};font-size:21px;font-weight:400;letter-spacing:.08em;text-transform:uppercase;color:${e.gading}}
${a} .kh-galeri{gap:18px 10px;margin-top:22px;padding:0;counter-reset:pr-kode}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;counter-increment:pr-kode}
/* cuplikan: bingkai pertama melintang selebar isi (layar lebar), sisanya dua kolom (mockup d154) */
${a} .kh-galeri>.kh-bfoto:first-child{grid-column:1/-1;aspect-ratio:16/9}
${a} .kh-galeri>.kh-bfoto::before{content:'00:0' counter(pr-kode) ':00';position:absolute;left:9px;top:9px;z-index:2;padding:3px 6px;background:${e.hitam};color:${e.gading};font-family:${l.rapat};font-size:10px;line-height:1.3;letter-spacing:.14em}
${a} .kh-btn{min-height:46px;margin-top:16px;padding:0 18px;border:1px solid ${e.amber};border-radius:0;color:${e.amber};font-family:${l.rapat};font-size:11px;font-weight:400;letter-spacing:.3em}
${a} .kh-btn-isi{background:${e.amber};border-color:${e.amber};color:${e.hitam};font-weight:500}
${a} .kh-f label,${a} .kh-f legend{font-family:${l.rapat};font-size:10.5px;font-weight:400;letter-spacing:.24em;color:${e.abu}}
${a} .kh-f input[type=text],${a} .kh-f textarea,${a} .kh-step input{border:1px solid rgba(235,228,214,.4);border-radius:0;background:${e.hitam2};color:${e.gading};font-family:${l.badan};font-size:16px}
${a} .kh-pilih label,${a} .kh-step button{border-radius:0;border-color:rgba(235,228,214,.4);color:${e.gading};font-family:${l.badan};font-size:14px;padding:0 9px}
${a} .kh-catat{font-family:${l.badan};font-size:14.5px;color:${e.gading2}}
${a} .kh-uc{border-top:1px solid rgba(235,228,214,.25)}
${a} .kh-uc b{font-family:${l.rapat};font-size:14px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:${e.gading}}
${a} .kh-uc span{font-family:${l.rapat};font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:${e.abu};opacity:1}
${a} .kh-uc p{font-family:${l.badan};font-size:15px;color:${e.gading2}}
${a} .kh-rek{padding:18px 16px;border:1px solid rgba(217,164,65,.6);background:transparent;color:${e.gading}}
${a} .kh-nomor{font-family:${l.rapat};font-size:28px;font-weight:300;letter-spacing:.08em;color:${e.gading}}
${a} .kh-an{font-family:${l.badan};font-size:15px;color:${e.gading2}}
${a} .kh-qris{margin:20px 0 0}
${a} .kh-kado .kh-p{font-size:15px}
${a} .kh-s-penutup{text-align:center}
${a} .kh-tutup-kami{margin-top:22px}
${a} .tu-fb.tu-fb-penyela,${a} .tu-fb.tu-fb-penutup{border-radius:0;box-shadow:0 0 0 3px ${e.hitam},0 0 0 4px rgba(235,228,214,.55)}
${a} .kh-tutup-nama{font-family:${l.judul};font-size:30px;font-weight:400;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;color:${e.gading}}
${a} .kh-kel{font-family:${l.badan};font-size:15px;color:${e.abu}}
${a} .kh-warna{justify-content:flex-start}
${a} .kh-s-penutup .kh-warna{justify-content:center}
${a} .kh-kosong{color:${e.abu}}
${a} .kh-isi .tu-ics,${a} .kh-isi .tu-video-luar{font-size:14px;color:${e.gading2}}
/* ---------- PARALAKS GULIR: benda beda laju dengan teks; hanya transform, hanya sesudah terbuka */
@keyframes pr-px-hero{from{transform:none}to{transform:translate3d(0,9%,0)}}
@keyframes pr-px-panel{from{transform:none}to{transform:translate3d(0,-26px,0)}}
@keyframes pr-px-foto{from{transform:translate3d(0,-4.5%,0)}to{transform:translate3d(0,4.5%,0)}}
/* amplitudo <= ruang kosong di sekeliling bendanya: benda tidak pernah menabrak tulisan tetangga */
@keyframes pr-px-lambat{from{transform:translate3d(0,7px,0)}to{transform:translate3d(0,-7px,0)}}
@keyframes pr-px-hitung{from{transform:translate3d(0,10px,0)}to{transform:translate3d(0,-10px,0)}}
@keyframes pr-px-cepat{from{transform:translate3d(0,-7px,0)}to{transform:translate3d(0,7px,0)}}
@keyframes pr-px-garis{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes pr-px-klap{from{transform:rotate(-8deg)}to{transform:rotate(0deg)}}
@media (prefers-reduced-motion:no-preference){
@supports (animation-timeline:view()){
${a}.kh-terbuka .pr-foto-isi{animation:pr-px-hero linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
${a}.kh-terbuka .pr-pin{animation:pr-px-panel linear both;animation-timeline:view();animation-range:exit 0% exit 100%}
${a}.kh-terbuka .pr-kop-garis{animation:pr-px-garis linear both;animation-timeline:view();animation-range:entry 0% cover 30%}
${a}.kh-terbuka .pr-klap-lengan{animation:pr-px-klap linear both;animation-timeline:view();animation-range:entry 20% cover 42%}
${a}.kh-terbuka .kh-hitung{animation:pr-px-hitung linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .kh-galeri>.kh-bfoto:nth-child(odd){animation:pr-px-cepat linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .kh-galeri>.kh-bfoto:nth-child(even){animation:pr-px-lambat linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
${a}.kh-terbuka .kh-orang .kh-bfoto>.kh-foto-isi,${a}.kh-terbuka .kh-orang .kh-bfoto>img{animation:pr-px-foto linear both;animation-timeline:view();animation-range:cover 0% cover 100%}
}
}
@media (prefers-reduced-motion:reduce){${a} .pr-sampul *,${a} .pr-hero *,${a} .kh-isi *{animation:none!important}}
`}const Ia={tema:Ma,idAkar:"kekinianPremier",aw:"pr",durasiBuka:Ka,kamus:Y(),adegan:"studio",bingkai:Ga,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Ha,sampul:Da,hero:Fa,tirai:Ja,ganti:{acara:(a,t)=>Na(a,t)},sesudah:(a,t)=>{aa(a,t),Ea(a,t)}},Ca=[Aa,Ia],nt=Ca.map(pa);export{nt as MODUL_BARU155,Ca as RESEP_BARU155};
