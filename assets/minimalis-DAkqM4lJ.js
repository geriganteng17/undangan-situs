import{aQ as Y,aR as v,e as i,aS as $,aV as F,U as R}from"./index-Cb_M5no4.js";import{g as U,l as Z,b as N,c as V,m as K,h as O,k as _,u as J,j as X,t as q,p as C,a as W,n as aa,d as ra,f as I,i as ia}from"./warna-C3a-gK2a.js";import{c as L,u as ta,F as D}from"./lukis-Cjmpx7um.js";import{c as na,n as ea}from"./gerak-depan-CfotMAwH.js";import"./benda-BfDNgID3.js";import"./pustaka-teks-CkTAgfbt.js";const w="#rupaMinimal",G=ta("lama-minimalis"),T="linear-gradient(180deg,rgba(33,31,28,.5) 0,rgba(33,31,28,.08) 24%,rgba(33,31,28,.2) 44%,rgba(33,31,28,.82) 68%,#211F1C 96%)",ma=`
${w} .rm-cv-art.rm-cv-polos::after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;background:${T},${G} 50% 46%/cover no-repeat}
${w} .rm-cd .rm-ph::after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;background:${G} 50% 62%/cover no-repeat}
${w} .rm-end.rm-polos{background:linear-gradient(180deg,rgba(33,31,28,.62) 0,rgba(33,31,28,.5) 40%,rgba(33,31,28,.86) 72%,#211F1C 100%),${G} 50% 50%/cover no-repeat,#211F1C}
${L(w,"rm")}
${L(w,"rms",void 0,T)}
`,la=`${w} .rms-kf.ft-muat.ft-pasangan::after{background-image:${T},${U("minimalis")};background-size:cover,cover;background-position:0 0,${Z("minimalis")?.pasangan.posisi??"50% 30%"}}`,sa=String.raw`#rupaMinimal{--rm-ink:#211F1C;--rm-paper:#F3EEE6;--rm-paper2:#E9E2D6;--rm-stone:#B7AEA1;--rm-ac:#9B9261;--rm-acd:#6C6540;
  --rm-serif:"Cormorant Garamond","Playfair Display",Georgia,"Times New Roman",serif;
  --rm-script:"Pinyon Script","Great Vibes","Snell Roundhand",cursive;
  --rm-sans:"Jost","Plus Jakarta Sans","Helvetica Neue",Arial,sans-serif;
  --rm-ease:cubic-bezier(.2,.7,.1,1);
  display:block;color-scheme:only light;}
#rupaMinimal *,#rupaMinimal *::before,#rupaMinimal *::after{box-sizing:border-box;margin:0;padding:0}
#rupaMinimal .rm-defs{position:absolute;width:0;height:0;overflow:hidden}
#rupaMinimal .rm-phone{position:relative;width:360px;max-width:100%;height:720px;margin:0 auto;overflow:hidden;background:var(--rm-paper);color:var(--rm-ink);font-family:var(--rm-sans);font-size:13.5px;line-height:1.75;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;isolation:isolate}
#rupaMinimal .rm-scroll{position:absolute;inset:0;overflow:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#rupaMinimal .rm-scroll::-webkit-scrollbar{display:none}
#rupaMinimal .rm-phone.rm-p2 .rm-scroll{overflow-y:visible}

/* suara huruf */
#rupaMinimal .rm-lb{font:500 10px/1.5 var(--rm-sans);letter-spacing:.34em;text-transform:uppercase;color:var(--rm-acd)}
#rupaMinimal .rm-dk .rm-lb{color:var(--rm-stone)}
#rupaMinimal .rm-onph .rm-lb{color:rgba(243,238,230,.84);text-shadow:0 1px 8px rgba(0,0,0,.55)}
#rupaMinimal .rm-cd-tx>.rm-lb{color:#F3EEE6}
#rupaMinimal .rm-cd-row .rm-lb{color:rgba(243,238,230,.9)}
#rupaMinimal .rm-dp{font-family:var(--rm-serif);font-weight:300;line-height:.9;letter-spacing:-.02em;font-feature-settings:"lnum" 1,"kern" 1}
#rupaMinimal .rm-it{font-family:var(--rm-serif);font-style:italic;font-weight:400}
#rupaMinimal .rm-sc{font-family:var(--rm-script);font-weight:400;line-height:1}
#rupaMinimal .rm-bd{color:rgba(33,31,28,.78)}
#rupaMinimal .rm-dk .rm-bd,#rupaMinimal .rm-onph .rm-bd{color:rgba(243,238,230,.8)}
#rupaMinimal .rm-hr{display:block;height:1px;background:currentColor;opacity:.28;border:0}

/* tombol: kotak bergaris, satu-satunya ornamen */
#rupaMinimal .rm-btn{display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:48px;padding:0 26px;border:1px solid currentColor;background:transparent;color:inherit;font:500 10.5px/1 var(--rm-sans);letter-spacing:.34em;text-transform:uppercase;text-decoration:none;white-space:nowrap;cursor:pointer;border-radius:0;transition:background .5s var(--rm-ease),color .5s var(--rm-ease)}
#rupaMinimal .rm-btn::after{content:"";width:22px;height:1px;background:currentColor;transition:width .5s var(--rm-ease)}
#rupaMinimal .rm-btn:hover::after{width:34px}
#rupaMinimal .rm-btn:focus-visible,#rupaMinimal .rm-opt input:focus-visible+span,#rupaMinimal .rm-in:focus-visible{outline:1px solid var(--rm-ac);outline-offset:4px}
#rupaMinimal .rm-btn--fill{background:var(--rm-ink);color:var(--rm-paper);border-color:var(--rm-ink)}

/* foto contoh */
#rupaMinimal .rm-ph{position:relative;overflow:hidden;background:#2A2622}
#rupaMinimal .rm-ph>svg{position:absolute;left:0;top:-9%;width:100%;height:118%;display:block}
#rupaMinimal .rm-ph>svg.rm-gr{top:0;height:100%;mix-blend-mode:soft-light;opacity:.5;pointer-events:none}
#rupaMinimal [data-rm-d]{will-change:transform}

/* masuk per baris */
#rupaMinimal .rm-ln{display:block;overflow:hidden;padding:.06em 0 .16em;margin:-.06em 0 -.16em}
#rupaMinimal .rm-ln>span{display:block}
#rupaMinimal.rm-js .rm-ln>span{transform:translateY(118%);transition:transform 1.25s var(--rm-ease);transition-delay:calc(var(--i,0)*130ms)}
#rupaMinimal.rm-js .rm-fd{opacity:0;transform:translateY(12px);transition:opacity 1.2s ease,transform 1.2s var(--rm-ease);transition-delay:calc(var(--i,0)*130ms)}
#rupaMinimal.rm-js .rm-gw{transform:scaleX(0);transform-origin:0 50%;transition:transform 1.4s var(--rm-ease);transition-delay:calc(var(--i,0)*130ms)}
#rupaMinimal.rm-js .rm-on .rm-ln>span,#rupaMinimal.rm-js .rm-on.rm-ln>span{transform:none}
#rupaMinimal.rm-js .rm-on .rm-fd,#rupaMinimal.rm-js .rm-on.rm-fd{opacity:1;transform:none}
#rupaMinimal.rm-js .rm-on .rm-gw,#rupaMinimal.rm-js .rm-on.rm-gw{transform:none}
/* divisi 128 (pemilik 18 Nov: "sectionnya terlalu banyak fade in ... nggak usah dikasih fade in, langsung aja"):
   bagian badan (selain halaman pertama = bagian sampul, yang ikut ritual bukaan) LANGSUNG tampil, tanpa naik/pudar
   per baris saat digulir. Pasangannya: giliran gulir gerak-urut dimatikan untuk tema ini (TANPA_GILIRAN_GULIR). */
#rupaMinimal.rm-js .rm-isi>:not([data-bagian="sampul"]) :is(.rm-ln>span,.rm-fd,.rm-gw){opacity:1;transform:none;transition:none}

/* ---------- SAMPUL ---------- */
#rupaMinimal .rm-cv{position:absolute;inset:0;z-index:5;color:var(--rm-paper)}
#rupaMinimal .rm-cv-h{position:absolute;top:0;bottom:0;width:calc(50% + .5px);overflow:hidden;background:var(--rm-ink);transition:transform 1.9s cubic-bezier(.77,0,.18,1)}
#rupaMinimal .rm-cv-h--l{left:0}
#rupaMinimal .rm-cv-h--r{right:0}
#rupaMinimal .rm-cv-art{position:absolute;top:0;bottom:0;width:360px;animation:rm-ken 16s cubic-bezier(.2,.6,.2,1) both}
#rupaMinimal .rm-cv-h--l .rm-cv-art{left:0}
#rupaMinimal .rm-cv-h--r .rm-cv-art{right:0}
#rupaMinimal .rm-cv-art svg{position:absolute;inset:0;width:100%;height:100%;display:block}
#rupaMinimal .rm-cv-art svg.rm-gr{mix-blend-mode:soft-light;opacity:.5}
#rupaMinimal .rm-seam{position:absolute;left:50%;top:0;bottom:0;width:1px;background:var(--rm-paper);opacity:.55;transform:scaleY(0);transform-origin:50% 0;transition:transform .8s var(--rm-ease),opacity .6s ease;z-index:2}
#rupaMinimal .rm-cv-tx{position:absolute;inset:0;z-index:3;padding:26px 28px 30px;display:flex;flex-direction:column;transition:opacity .7s ease}
#rupaMinimal .rm-mast{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:12px;border-bottom:1px solid rgba(243,238,230,.3)}
#rupaMinimal .rm-cv .rm-lb{color:rgba(243,238,230,.82)}
#rupaMinimal .rm-cv-names{margin-top:auto}
#rupaMinimal .rm-cv-names .rm-dp{font-size:98px}
#rupaMinimal .rm-cv-n2{display:flex;align-items:baseline;gap:8px;margin-top:-8px;padding-left:10px}
#rupaMinimal .rm-cv-n2 .rm-sc{font-size:66px;color:var(--rm-ac);transform:translateY(-4px)}
#rupaMinimal .rm-cv-date{display:flex;align-items:center;gap:14px;margin:18px 0 30px}
#rupaMinimal .rm-cv-date i{flex:1;height:1px;background:rgba(243,238,230,.3)}
#rupaMinimal .rm-guest{margin:10px 0 2px;font:italic 400 25px/1.2 var(--rm-serif);color:var(--rm-paper)}
#rupaMinimal .rm-cv-foot{margin-top:22px}
#rupaMinimal .rm-cv-foot .rm-btn{width:100%}
#rupaMinimal .rm-note{font-size:10.5px;line-height:1.5;color:rgba(243,238,230,.6);margin-top:12px}
#rupaMinimal .rm-phone.rm-p1 .rm-cv-tx{opacity:0;pointer-events:none}
#rupaMinimal .rm-phone.rm-p1 .rm-seam{transform:scaleY(1)}
#rupaMinimal .rm-phone.rm-p2 .rm-seam{opacity:0}
#rupaMinimal .rm-phone.rm-p2 .rm-cv{pointer-events:none}
#rupaMinimal .rm-phone.rm-p2 .rm-cv-h--l{transform:translateX(-101%)}
#rupaMinimal .rm-phone.rm-p2 .rm-cv-h--r{transform:translateX(101%)}
#rupaMinimal .rm-phone.rm-done .rm-cv{display:none}
@keyframes rm-ken{from{transform:scale(1.12)}to{transform:scale(1)}}

/* ---------- SECTION ---------- */
#rupaMinimal .rm-s{position:relative;padding:76px 28px}
#rupaMinimal .rm-dk{background:var(--rm-ink);color:var(--rm-paper)}
#rupaMinimal .rm-p2bg{background:var(--rm-paper2)}
#rupaMinimal .rm-folio{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:12px;border-bottom:1px solid rgba(33,31,28,.22);margin-bottom:34px}
#rupaMinimal .rm-dk .rm-folio{border-bottom-color:rgba(243,238,230,.22)}

/* ayat + tanggal */
#rupaMinimal .rm-ayat{padding-top:34px;min-height:720px;display:flex;flex-direction:column}
#rupaMinimal .rm-big13{display:flex;align-items:flex-end;gap:14px;margin:6px 0 0 -8px}
#rupaMinimal .rm-big13 .rm-dp{font-size:232px;line-height:.78;letter-spacing:-.05em}
#rupaMinimal .rm-big13-side{padding-bottom:16px;display:grid;gap:7px}
#rupaMinimal .rm-big13-side .rm-lb{color:var(--rm-ink)}
#rupaMinimal .rm-big13-side .rm-lb:first-child{color:var(--rm-acd)}
#rupaMinimal .rm-ayat-tx{margin-top:auto;padding-top:26px;border-top:1px solid rgba(33,31,28,.22)}
#rupaMinimal .rm-ayat-tx .rm-it{font-size:21.5px;line-height:1.42;margin-top:16px;color:var(--rm-ink)}
#rupaMinimal .rm-ayat-tx .rm-it .rm-ln{padding-bottom:.2em;margin-bottom:-.2em}

/* mempelai */
#rupaMinimal .rm-salam{font-size:13.5px;max-width:270px}
#rupaMinimal .rm-person{position:relative;margin-top:54px}
#rupaMinimal .rm-frame{width:226px;padding:8px;border:1px solid rgba(33,31,28,.55)}
#rupaMinimal .rm-frame .rm-ph{height:286px}
#rupaMinimal .rm-init{position:absolute;right:-6px;top:118px;font-size:214px;line-height:.8;color:var(--rm-ac);pointer-events:none}
#rupaMinimal .rm-person .rm-lb{margin-top:26px}
#rupaMinimal .rm-person h3{font:300 42px/.98 var(--rm-serif);letter-spacing:-.015em;margin:10px 0 14px}
#rupaMinimal .rm-person--r{text-align:right}
#rupaMinimal .rm-person--r .rm-frame{margin-left:auto}
#rupaMinimal .rm-person--r .rm-init{right:auto;left:-8px}
#rupaMinimal .rm-and{display:flex;align-items:center;gap:18px;margin:52px 0 0}
#rupaMinimal .rm-and i{flex:1;height:1px;background:rgba(33,31,28,.22)}
#rupaMinimal .rm-and .rm-sc{font-size:46px;color:var(--rm-acd);padding:0 4px}

/* acara */
#rupaMinimal .rm-ev{padding:30px 0;border-bottom:1px solid rgba(243,238,230,.2)}
#rupaMinimal .rm-ev:first-of-type{padding-top:0}
#rupaMinimal .rm-ev-t{display:flex;align-items:flex-start;gap:10px}
#rupaMinimal .rm-ev-t .rm-dp{font-size:92px;line-height:.82}
#rupaMinimal .rm-ev-t .rm-lb{padding-top:8px}
#rupaMinimal .rm-ev h3{font:italic 400 27px/1.1 var(--rm-serif);margin:16px 0 6px}
#rupaMinimal .rm-place{margin:30px 0 26px}
#rupaMinimal .rm-place b{display:block;font:400 25px/1.15 var(--rm-serif);margin:8px 0 4px}

/* countdown */
#rupaMinimal .rm-cd{padding:0;color:var(--rm-paper);background:#211F1C}
#rupaMinimal .rm-cd .rm-ph{height:520px}
#rupaMinimal .rm-cd-tx{position:absolute;z-index:2;left:0;right:0;bottom:0;padding:150px 28px 54px;background:linear-gradient(180deg,rgba(33,31,28,0) 0,rgba(33,31,28,.18) 14%,rgba(33,31,28,.5) 32%,rgba(33,31,28,.8) 50%,#211F1C 82%)}
#rupaMinimal .rm-cd-row{display:grid;grid-template-columns:repeat(4,1fr);margin-top:20px;border-top:1px solid rgba(243,238,230,.28)}
#rupaMinimal .rm-cd-row div{padding:16px 0 0 12px;border-left:1px solid rgba(243,238,230,.28)}
#rupaMinimal .rm-cd-row div:first-child{border-left:0;padding-left:0}
#rupaMinimal .rm-cd-row b{display:block;font:300 58px/.9 var(--rm-serif);font-feature-settings:"lnum" 1,"tnum" 1;letter-spacing:-.03em}
#rupaMinimal .rm-cd-row .rm-lb{display:block;margin-top:10px;font-size:9px;letter-spacing:.28em}

/* galeri */
#rupaMinimal .rm-gal-h{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:30px}
#rupaMinimal .rm-gal-h .rm-it{font-size:76px;line-height:.86;font-weight:300;letter-spacing:-.03em}
#rupaMinimal .rm-gal{display:grid;grid-template-columns:repeat(6,1fr);column-gap:12px}
#rupaMinimal .rm-g{position:relative}
#rupaMinimal .rm-g figcaption{display:flex;gap:10px;margin-top:9px;font:500 9px/1.4 var(--rm-sans);letter-spacing:.3em;text-transform:uppercase;color:rgba(33,31,28,.6)}
#rupaMinimal .rm-g1{grid-column:1/5}
#rupaMinimal .rm-g1 .rm-ph{height:292px}
#rupaMinimal .rm-g2{grid-column:5/7;margin-top:150px}
#rupaMinimal .rm-g2 .rm-ph{height:142px}
#rupaMinimal .rm-gq{grid-column:2/7;margin:44px 0 44px;font:italic 300 29px/1.16 var(--rm-serif);letter-spacing:-.01em}
#rupaMinimal .rm-g3{grid-column:1/7;margin:0 -28px}
#rupaMinimal .rm-g3 .rm-ph{height:214px}
#rupaMinimal .rm-g3 figcaption{padding:0 28px}
#rupaMinimal .rm-g4{grid-column:1/3;margin-top:74px}
#rupaMinimal .rm-g4 .rm-ph{height:132px}
#rupaMinimal .rm-g5{grid-column:3/7;margin-top:30px}
#rupaMinimal .rm-g5 .rm-ph{height:236px}

/* rsvp */
#rupaMinimal .rm-h2{font:300 54px/.94 var(--rm-serif);letter-spacing:-.025em;margin-bottom:18px}
#rupaMinimal .rm-h2 em{font-style:italic;font-weight:300}
#rupaMinimal .rm-form{margin-top:34px;display:grid;gap:26px}
#rupaMinimal .rm-fl{display:block}
#rupaMinimal .rm-fl>.rm-lb{display:block;margin-bottom:6px;color:rgba(33,31,28,.62)}
#rupaMinimal .rm-in{width:100%;border:0;border-bottom:1px solid rgba(33,31,28,.45);background:transparent;border-radius:0;padding:6px 0 10px;font:400 22px/1.3 var(--rm-serif);color:var(--rm-ink);resize:none;-webkit-appearance:none;appearance:none}
#rupaMinimal .rm-in::placeholder{color:rgba(33,31,28,.38);font-style:italic}
#rupaMinimal .rm-in:focus{outline:0;border-bottom-color:var(--rm-ink)}
#rupaMinimal .rm-opts{display:grid;grid-template-columns:1fr 1fr;gap:0}
#rupaMinimal .rm-opts--n{grid-template-columns:repeat(2,64px)}
#rupaMinimal .rm-opt{position:relative;display:block;cursor:pointer}
#rupaMinimal .rm-opt+.rm-opt{margin-left:-1px}
#rupaMinimal .rm-opt input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer;margin:0}
#rupaMinimal .rm-opt span{display:flex;align-items:center;justify-content:center;min-height:48px;border:1px solid rgba(33,31,28,.45);font:500 10.5px/1 var(--rm-sans);letter-spacing:.3em;text-transform:uppercase;color:rgba(33,31,28,.7);transition:background .4s var(--rm-ease),color .4s var(--rm-ease),border-color .4s}
#rupaMinimal .rm-opts--n .rm-opt span{font:400 24px/1 var(--rm-serif);letter-spacing:0}
#rupaMinimal .rm-opt input:checked+span{background:var(--rm-ink);border-color:var(--rm-ink);color:var(--rm-paper)}
#rupaMinimal .rm-form .rm-btn{width:100%;margin-top:4px}
#rupaMinimal .rm-msg{min-height:20px;font-size:12px;color:var(--rm-acd)}
#rupaMinimal .rm-wishes{margin-top:44px;border-top:1px solid rgba(33,31,28,.22)}
#rupaMinimal .rm-wish{padding:24px 0;border-bottom:1px solid rgba(33,31,28,.22)}
#rupaMinimal .rm-wish-h{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
#rupaMinimal .rm-wish-h b{font:500 10.5px/1.4 var(--rm-sans);letter-spacing:.28em;text-transform:uppercase}
#rupaMinimal .rm-wish-h span{font:400 10px/1.4 var(--rm-sans);letter-spacing:.2em;text-transform:uppercase;color:rgba(33,31,28,.56);white-space:nowrap}
#rupaMinimal .rm-wish p{font:italic 400 20px/1.4 var(--rm-serif);margin-top:10px;overflow-wrap:anywhere}
#rupaMinimal .rm-wish.rm-new{animation:rm-wishin 1.1s var(--rm-ease) both}
@keyframes rm-wishin{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}

/* amplop */
#rupaMinimal .rm-acct{margin-top:34px;border:1px solid rgba(243,238,230,.3);padding:26px 22px 22px}
#rupaMinimal .rm-acct-n{display:block;font:300 39px/1 var(--rm-serif);font-feature-settings:"lnum" 1,"tnum" 1;letter-spacing:.01em;margin:14px 0 8px;white-space:nowrap}
#rupaMinimal .rm-acct .rm-btn{width:100%;margin-top:22px}

/* penutup */
#rupaMinimal .rm-end{padding:0;color:var(--rm-paper);background:var(--rm-ink)}
#rupaMinimal .rm-end .rm-ph{height:720px}
#rupaMinimal .rm-end-tx{position:absolute;z-index:2;inset:0;padding:34px 28px 40px;display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(33,31,28,.45) 0,rgba(33,31,28,0) 18%,rgba(33,31,28,0) 50%,rgba(33,31,28,.86) 66%,#211F1C 84%)}
#rupaMinimal .rm-end-tx .rm-folio{border-bottom-color:rgba(243,238,230,.3);margin-bottom:0}
#rupaMinimal .rm-end-b{margin-top:auto}
#rupaMinimal .rm-end-b .rm-bd{max-width:284px}
#rupaMinimal .rm-sign{margin-top:18px;font-size:54px;line-height:1.2;white-space:nowrap;color:var(--rm-paper)}
#rupaMinimal .rm-sign span{color:var(--rm-ac)}
#rupaMinimal .rm-end-foot{display:flex;justify-content:space-between;margin-top:22px;padding-top:14px;border-top:1px solid rgba(243,238,230,.3)}

@media (prefers-reduced-motion:reduce){
  #rupaMinimal *,#rupaMinimal *::before,#rupaMinimal *::after{animation:none!important;transition:none!important}
  #rupaMinimal.rm-js .rm-ln>span,#rupaMinimal.rm-js .rm-fd,#rupaMinimal.rm-js .rm-gw{transform:none!important;opacity:1!important}
  #rupaMinimal [data-rm-d]{transform:none!important}
}`,oa=String.raw`
/* --- halaman sungguhan: alas huruf yang tadinya di .rm-phone --- */
#rupaMinimal{background:var(--rm-paper);color:var(--rm-ink);font-family:var(--rm-sans);font-size:13.5px;line-height:1.75;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;isolation:isolate}
#rupaMinimal .rm-ayat{min-height:max(640px,var(--tu-layar,720px));padding-bottom:56px}
#rupaMinimal .rm-ayat .tu-musik-baris{align-self:flex-start}

/* --- pembuka: satu kelas akar (rm-p1) menjalankan dua babak rupa lewat jeda transisi ---
   babak 1 (0 s): teks surut + garis jahit turun; babak 2 (.85 s): garis hilang + dua daun tersibak 1,9 s */
#rupaMinimal .rm-cv{--rm-px:max(0px,calc((360px - var(--tu-lebar,360px) / var(--tu-skala,1)) / 2));--rm-py:max(0px,calc((720px - var(--tu-layar,720px) / var(--tu-skala,1)) / 2))}
#rupaMinimal .rm-cv-tx{padding:calc(26px + var(--rm-py)) calc(28px + var(--rm-px)) calc(30px + var(--rm-py))}
#rupaMinimal.rm-p1 .rm-cv{pointer-events:none}
/* divisi 110 (ATURAN-TEMA b.4/b.5): tulisan sampul dan garis jahit tidak lagi memudar di tempat.
   Tulisan: lembar tulisan ditarik NAIK keluar bingkai (-101% tingginya sendiri) .8 dtk, opacity 0 baru sesudah di luar.
   Garis jahit: turun menjahit (0-.8 dtk, sama dengan dulu) lalu ditarik habis ke bawah (pangkal ikut turun ke kaki)
   bersamaan daun tersibak; opacity 0 hanya saat panjangnya nol. Dulu: tulisan opacity 1 -> 0 di tempat .7 dtk,
   garis opacity .55 -> 0 di tempat. Dijaga tests/tema/bukaan-pudar.spec.ts + sabotase-bukaan-pudar.json. */
#rupaMinimal.rm-p1 .rm-cv-tx{opacity:0;pointer-events:none;transform:translateY(-101%);transition:transform .8s cubic-bezier(.7,0,.84,0),opacity .05s linear .8s}
#rupaMinimal.rm-p1 .rm-seam{transform:scaleY(0);opacity:0;transition:none;animation:rm-jahit 1.5s both}
@keyframes rm-jahit{0%{transform:translateY(0) scaleY(0);opacity:.55;animation-timing-function:cubic-bezier(.2,.7,.1,1)}53%{transform:translateY(0) scaleY(1)}57%{transform:translateY(0) scaleY(1);animation-timing-function:cubic-bezier(.55,0,.75,.2)}99%{opacity:.55}100%{transform:translateY(100%) scaleY(0);opacity:0}}
#rupaMinimal.rm-p1 .rm-cv-h{transition-delay:.85s}
#rupaMinimal.rm-p1 .rm-cv-h--l{transform:translateX(-101%)}
#rupaMinimal.rm-p1 .rm-cv-h--r{transform:translateX(101%)}
#rupaMinimal.rm-done .rm-cv{display:none}
#rupaMinimal .rm-mast{gap:14px}
#rupaMinimal .rm-mast .rm-nomor{white-space:nowrap;flex:none}
#rupaMinimal .rm-cv-n2 .rm-ln,#rupaMinimal .rm-hero-n2 .rm-ln{flex:1;min-width:0}
#rupaMinimal .rm-cv-names .rm-ln>span,#rupaMinimal .rm-hero-n2 .rm-ln>span{display:inline-block;padding-right:.14em}
#rupaMinimal .rm-ditempat{letter-spacing:.24em}
#rupaMinimal .rm-guest{overflow:hidden;text-overflow:ellipsis}
#rupaMinimal .rm-cv-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
/* sampul tanpa foto: tirai tinta dengan cahaya samar, tetap dua daun */
#rupaMinimal .rm-cv-art.rm-cv-polos{background:radial-gradient(120% 62% at 72% 36%,#3B372F 0,#2A2723 42%,#211F1C 78%)}

/* --- hero (section sampul): tanggal raksasa rupa + nama di kaki halaman --- */
#rupaMinimal .rm-big13{flex-wrap:wrap;row-gap:16px}
#rupaMinimal .rm-tgl-mentah{font:300 54px/1 var(--rm-serif);overflow-wrap:anywhere}
#rupaMinimal .rm-hero-b{margin-top:auto;padding-top:26px;border-top:1px solid rgba(33,31,28,.22)}
#rupaMinimal .rm-hero-n{margin-top:16px}
#rupaMinimal .rm-hero-n .rm-dp{font-size:74px}
#rupaMinimal .rm-hero-n2{display:flex;align-items:baseline;gap:8px;margin-top:-4px;padding-left:8px}
#rupaMinimal .rm-hero-n2 .rm-sc{font-size:50px;color:var(--rm-acd);transform:translateY(-3px)}

/* --- ayat sebagai section sendiri (di rupa menyatu dengan halaman tanggal) --- */
#rupaMinimal .rm-ayat-s .rm-ayat-tx{margin-top:0}
#rupaMinimal .rm-ayat + .rm-ayat-s{padding-top:0}

/* --- mempelai --- */
#rupaMinimal .rm-salam-it{font-size:21.5px;line-height:1.36;color:var(--rm-ink);margin-bottom:16px;overflow-wrap:anywhere}
#rupaMinimal .rm-person h3{overflow-wrap:anywhere}
#rupaMinimal .rm-ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
#rupaMinimal .rm-ph.tu-foto-kosong{color:var(--rm-paper)}
/* tanpa foto: inisial raksasa turun jadi kepala blok, bukan menumpang di tepi bingkai */
#rupaMinimal .rm-berdua .rm-frame{margin:0 auto}
#rupaMinimal .rm-person.rm-polos .rm-init{position:static;font-size:168px;line-height:.84;margin:0 0 6px -6px}
#rupaMinimal .rm-person--r.rm-polos .rm-init{margin:0 -6px 6px 0}
#rupaMinimal .rm-person.rm-polos .rm-lb{margin-top:8px;padding-top:18px;border-top:1px solid rgba(33,31,28,.22)}

#rupaMinimal .rm-ig{margin-top:10px;font:500 11px/1.5 var(--rm-sans);letter-spacing:.14em;color:var(--rm-acd);overflow-wrap:anywhere}
#rupaMinimal .rm-ig a{color:inherit;text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:1px}

/* --- acara --- */
#rupaMinimal .rm-ev-z{display:grid}
#rupaMinimal .rm-ev-z .rm-lb + .rm-lb{padding-top:4px;letter-spacing:.2em}
#rupaMinimal .rm-place b{overflow-wrap:anywhere}
#rupaMinimal .rm-place-k{margin:22px 0 0}
#rupaMinimal .rm-place-k b{font-size:22px}
#rupaMinimal .rm-ev .rm-btn{margin-top:20px}

/* --- hitung mundur: foto kain dipendekkan supaya bagian atasnya tidak kosong; kolom hari muat 3 angka --- */
#rupaMinimal .rm-cd .rm-ph{height:460px}
#rupaMinimal .rm-cd-row{grid-template-columns:minmax(25%,max-content) 1fr 1fr 1fr}

/* --- cerita (tidak ada di rupa): daftar bergaris seperti buku tamu --- */
#rupaMinimal .rm-h2{overflow-wrap:anywhere}
#rupaMinimal .rm-babak-wadah{margin-top:30px;border-top:1px solid rgba(33,31,28,.22)}
#rupaMinimal .rm-babak{padding:24px 0;border-bottom:1px solid rgba(33,31,28,.22)}
#rupaMinimal .rm-babak-h{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
#rupaMinimal .rm-babak-h .rm-lb + .rm-lb{color:rgba(33,31,28,.6);text-align:right;overflow-wrap:anywhere}
#rupaMinimal .rm-babak h3{font:italic 400 27px/1.12 var(--rm-serif);margin:12px 0 6px;overflow-wrap:anywhere}
#rupaMinimal .rm-babak .rm-bd{overflow-wrap:anywhere}

/* --- galeri: putaran kedua kolase (foto ke-6 dst.) --- */
#rupaMinimal .rm-g.rm-gn{margin-top:44px}
#rupaMinimal .rm-g2.rm-gn{margin-top:194px}
/* kutipan rupa dihapus (kalimat karangan), jadi foto selebar layar membawa jaraknya sendiri */
#rupaMinimal .rm-gal>.rm-g3:not(:first-child){margin-top:44px}
#rupaMinimal .rm-gal .rm-ph.tu-foto-kosong{height:214px}
/* R5 Bolo (10 Des 2026): "kalau minimalis ya yang penting ordernya rapi". Kolase berundak (kolom kanan turun 150 px,
   ukuran beda-beda) diganti kisi rapi: dua kolom sama besar 4:5 rata atas, foto selebar layar (g3) 16:10, jarak seragam. */
#rupaMinimal .rm-gal{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 12px;align-items:start}
#rupaMinimal .rm-gal>.rm-g.rm-g{grid-column:auto;margin:0!important}
#rupaMinimal .rm-gal>.rm-g.rm-g .rm-ph{height:auto;aspect-ratio:4/5}
#rupaMinimal .rm-gal>.rm-g3.rm-g3{grid-column:1/-1}
#rupaMinimal .rm-gal>.rm-g3.rm-g3 .rm-ph{aspect-ratio:16/10}
#rupaMinimal .rm-gal>.rm-g3.rm-g3 figcaption{padding:0}

/* --- form: jumlah orang sebagai tiga kotak bergaris (kurang, angka, tambah), galat --- */
#rupaMinimal .rm-step{display:grid;grid-template-columns:repeat(3,64px)}
#rupaMinimal .rm-step>*{display:block;width:100%;min-height:48px;margin:0;padding:0;border:1px solid rgba(33,31,28,.45);border-radius:0;background:transparent;font:400 24px/1 var(--rm-serif);color:var(--rm-ink);text-align:center;-webkit-appearance:none;-moz-appearance:textfield;appearance:none}
#rupaMinimal .rm-step>*+*{margin-left:-1px}
#rupaMinimal .rm-step button{cursor:pointer;color:rgba(33,31,28,.7)}
#rupaMinimal .rm-step input::-webkit-outer-spin-button,#rupaMinimal .rm-step input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
#rupaMinimal .rm-step>*:focus-visible{outline:1px solid var(--rm-ac);outline-offset:4px}
#rupaMinimal .rm-msg{margin-top:10px}
#rupaMinimal .rm-msg-galat{color:#8A3B2E}
#rupaMinimal .rm-wishes:empty{display:none}

/* --- amplop --- */
#rupaMinimal .rm-acct + .rm-acct{margin-top:18px}
#rupaMinimal .rm-acct .rm-bd{overflow-wrap:anywhere}
#rupaMinimal .rm-qris{display:block;width:190px;max-width:100%;height:auto;margin:30px 0 0;padding:8px;background:var(--rm-paper);border:1px solid rgba(243,238,230,.3)}
#rupaMinimal .rm-kado{margin-top:34px;padding-top:22px;border-top:1px solid rgba(243,238,230,.22)}
#rupaMinimal .rm-kado .rm-bd{margin-top:6px;overflow-wrap:anywhere}
#rupaMinimal .rm-kosong{margin-top:30px}

/* --- penutup --- */
#rupaMinimal .rm-end-salam{font-size:18px;line-height:1.35;margin-top:14px;color:var(--rm-paper)}
#rupaMinimal .rm-end-lb{margin-top:26px}
#rupaMinimal .rm-ganti-foto{align-self:flex-start;margin-top:18px;min-height:40px;padding:0 16px;background:rgba(33,31,28,.5)}
#rupaMinimal .rm-end.rm-polos .rm-end-tx{position:relative;inset:auto;background:none;padding:76px 28px 54px}
#rupaMinimal .rm-end.rm-polos .rm-end-b{margin-top:64px}

/* --- section kecil opsional (suara huruf dan garis yang sama) --- */
#rupaMinimal .rm-kal{padding:60px 28px}
#rupaMinimal .rm-dk + .rm-kal{padding-top:0;margin-top:-40px}
#rupaMinimal .rm-kecil .rm-btn{margin-top:26px}
#rupaMinimal .rm-kecil .rm-h2{margin-bottom:14px}
#rupaMinimal .rm-warna{display:flex;gap:0;margin-top:26px}
#rupaMinimal .rm-warna svg{display:block;width:48px;height:48px}
#rupaMinimal .rm-warna svg + svg{margin-left:-1px}
#rupaMinimal .rm-turut-wadah{border-top:1px solid rgba(33,31,28,.22)}
#rupaMinimal .rm-turut-n{padding:14px 0;border-bottom:1px solid rgba(33,31,28,.22);font:400 22px/1.25 var(--rm-serif);overflow-wrap:anywhere}
`,d=[String.raw`<svg class="rm-defs" aria-hidden="true" focusable="false">
    <defs>
      <filter id="rm-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  .9 .9 .9 0 -.7"/></filter>
      <filter id="rm-b1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".7"/></filter>
      <filter id="rm-b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id="rm-b3" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="rm-b4" x="-30%" y="-40%" width="160%" height="180%"><feGaussianBlur stdDeviation="13"/></filter>
      <linearGradient id="rm-g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1D282B"/><stop offset=".2" stop-color="#32444A"/><stop offset=".33" stop-color="#6F7570"/><stop offset=".405" stop-color="#C9AD8C"/><stop offset=".43" stop-color="#E4C9A4"/><stop offset="1" stop-color="#E4C9A4"/></linearGradient>
      <radialGradient id="rm-g-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FBEBCF" stop-opacity=".95"/><stop offset=".35" stop-color="#F0D3A8" stop-opacity=".5"/><stop offset="1" stop-color="#E4C9A4" stop-opacity="0"/></radialGradient>
      <linearGradient id="rm-g-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BDA283"/><stop offset=".3" stop-color="#7D7262"/><stop offset="1" stop-color="#2B2925"/></linearGradient>
      <linearGradient id="rm-g-dune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171614"/><stop offset=".25" stop-color="#1E1C1A"/><stop offset="1" stop-color="#211F1C"/></linearGradient>
      <radialGradient id="rm-g-vig" cx=".5" cy=".42" r=".75"><stop offset=".45" stop-color="#14120F" stop-opacity="0"/><stop offset="1" stop-color="#14120F" stop-opacity=".6"/></radialGradient>
      <linearGradient id="rm-g-sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161D21"/><stop offset=".16" stop-color="#27363C"/><stop offset=".3" stop-color="#586362"/><stop offset=".375" stop-color="#A8957C"/><stop offset=".405" stop-color="#CDB190"/><stop offset="1" stop-color="#CDB190"/></linearGradient>
      <linearGradient id="rm-g-sea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9F8C74"/><stop offset=".4" stop-color="#57534B"/><stop offset="1" stop-color="#211F1C"/></linearGradient>
      <linearGradient id="rm-g-sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E9692"/><stop offset=".55" stop-color="#C7C0B0"/><stop offset=".7" stop-color="#E6D9C3"/><stop offset="1" stop-color="#E6D9C3"/></linearGradient>
      <linearGradient id="rm-g-sea3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFC2AC"/><stop offset=".5" stop-color="#8F887A"/><stop offset="1" stop-color="#4A4640"/></linearGradient>
      <radialGradient id="rm-g-wall" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#EAD8BC"/><stop offset=".34" stop-color="#C2AC8E"/><stop offset=".7" stop-color="#75695A"/><stop offset="1" stop-color="#3B352E"/></radialGradient>
      <radialGradient id="rm-g-wall2" cx=".42" cy=".34" r=".85"><stop offset="0" stop-color="#DDD3C2"/><stop offset=".36" stop-color="#ACA595"/><stop offset=".72" stop-color="#676459"/><stop offset="1" stop-color="#33322D"/></radialGradient>
      <linearGradient id="rm-g-sil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2924"/><stop offset="1" stop-color="#151311"/></linearGradient>
      <linearGradient id="rm-g-door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4E6CD"/><stop offset=".7" stop-color="#DDC29D"/><stop offset="1" stop-color="#C4A47E"/></linearGradient>
      <linearGradient id="rm-g-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9AB85" stop-opacity=".75"/><stop offset="1" stop-color="#C9AB85" stop-opacity="0"/></linearGradient>
      <linearGradient id="rm-g-room" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2B2723"/><stop offset="1" stop-color="#151311"/></linearGradient>
      <linearGradient id="rm-g-f1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A39480"/><stop offset="1" stop-color="#3A342E"/></linearGradient>
      <linearGradient id="rm-g-f2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDBDA4"/><stop offset="1" stop-color="#4A423A"/></linearGradient>
      <linearGradient id="rm-g-f3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E5347"/><stop offset=".5" stop-color="#928370"/><stop offset="1" stop-color="#3F3831"/></linearGradient>

      <symbol id="rm-couple" viewBox="0 0 100 160">
        <g fill="#141210">
          <ellipse cx="35" cy="21" rx="7.4" ry="9"/>
          <rect x="31.5" y="27" width="7" height="9"/>
          <path d="M22 46Q35 33 48 45L52 92L48 96L46.500 160H38.500L37.500 104H34.500L32.500 160H24.500L22.500 98Z"/>
          <path d="M47 50L58 88L55 91L45 70Z"/>
          <ellipse cx="64" cy="31" rx="6.800" ry="8.400"/>
          <path d="M56.500 29Q64 15 71.500 29Q79 62 90 132Q78 104 70 62Z" opacity=".82"/>
          <path d="M56 49Q64 41 71.500 49L70 80H57Z"/>
          <path d="M57 78H70Q83 120 97 160H38Q51 120 57 78Z"/>
        </g>
      </symbol>
      <symbol id="rm-bride" viewBox="0 0 200 260">
        <path fill="#F1E3CB" opacity=".3" d="M62 92Q64 40 100 38Q136 40 138 92Q146 160 182 222Q194 242 198 260H2Q6 242 18 222Q54 160 62 92Z"/>
        <g fill="url(#rm-g-sil)">
          <ellipse cx="100" cy="62" rx="17" ry="13"/>
          <ellipse cx="100" cy="100" rx="29" ry="36"/>
          <rect x="89" y="128" width="22" height="34"/>
          <path d="M26 260Q32 194 80 172L89 158H111L120 172Q168 194 174 260Z"/>
        </g>
        <path fill="#F1E3CB" opacity=".16" d="M70 86Q72 50 100 48Q128 50 130 86Q134 150 156 214L166 260H34L44 214Q66 150 70 86Z"/>
      </symbol>
      <symbol id="rm-groom" viewBox="0 0 200 260">
        <g fill="url(#rm-g-sil)">
          <path d="M67 72L71 43Q100 34 129 43L133 72Z"/>
          <ellipse cx="100" cy="98" rx="32" ry="40"/>
          <rect x="85" y="128" width="30" height="34"/>
          <path d="M2 260Q8 184 64 166L86 152H114L136 166Q192 184 198 260Z"/>
        </g>
        <path fill="#0F0E0C" opacity=".4" d="M86 154L100 190L114 154L122 160L100 236L78 160Z"/>
      </symbol>
      <symbol id="rm-scene-a" viewBox="0 0 360 720">
        <rect width="360" height="720" fill="url(#rm-g-sky)"/>
        <ellipse cx="270" cy="298" rx="210" ry="120" fill="url(#rm-g-sun)"/>
        <path d="M-10 296Q40 262 96 280T180 268Q232 288 284 274T370 286V336H-10Z" fill="#62665F" opacity=".6" filter="url(#rm-b3)"/>
        <path d="M-10 304Q30 290 70 298T150 296Q170 300 200 302H-10Z" fill="#474B46" opacity=".7" filter="url(#rm-b2)"/>
        <rect y="302" width="360" height="140" fill="url(#rm-g-sea)"/>
        <g fill="#F6E4C4" filter="url(#rm-b3)" opacity=".5"><rect x="214" y="310" width="124" height="3"/><rect x="200" y="330" width="150" height="4"/><rect x="232" y="352" width="96" height="5"/><rect x="246" y="378" width="70" height="6"/></g>
        <path d="M-10 404Q70 370 152 388Q232 406 292 382Q334 368 370 378V720H-10Z" fill="url(#rm-g-dune)" filter="url(#rm-b1)"/>
        <use href="#rm-couple" x="268" y="312" width="47" height="75" filter="url(#rm-b1)"/>
        <rect width="360" height="720" fill="url(#rm-g-vig)"/>
      </symbol>
    </defs>
  </svg>`,String.raw`<svg viewBox="0 0 210 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="210" height="320" fill="url(#rm-g-wall)"/>
                <g data-rm-d="10"><path d="M-20 0L60 0L10 320L-20 320Z" fill="#1B1815" opacity=".35" filter="url(#rm-b4)"/></g>
                <g data-rm-d="-14"><use href="#rm-bride" x="8" y="74" width="196" height="255" filter="url(#rm-b2)"/></g>
                <rect width="210" height="320" fill="url(#rm-g-vig)"/>
              </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 210 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="210" height="320" fill="url(#rm-g-wall2)"/>
                <g data-rm-d="10"><path d="M230 0L150 0L196 320L230 320Z" fill="#1B1815" opacity=".4" filter="url(#rm-b4)"/></g>
                <g data-rm-d="-14"><use href="#rm-groom" x="6" y="70" width="198" height="258" filter="url(#rm-b2)"/></g>
                <rect width="210" height="320" fill="url(#rm-g-vig)"/>
              </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 360 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="560" fill="#2A2622"/>
            <g data-rm-d="-26"><path d="M-40 60C70 -10 170 150 400 40V190C210 270 100 110 -40 220Z" fill="url(#rm-g-f1)" filter="url(#rm-b4)"/></g>
            <g data-rm-d="-8"><path d="M-40 190C100 120 230 300 400 190V330C250 410 120 250 -40 350Z" fill="url(#rm-g-f2)" opacity=".85" filter="url(#rm-b4)"/></g>
            <g data-rm-d="18"><path d="M-40 350C120 290 250 440 400 350V600H-40Z" fill="url(#rm-g-f3)" filter="url(#rm-b4)"/></g>
            <rect width="360" height="560" fill="url(#rm-g-vig)"/>
          </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 240 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="240" height="340" fill="url(#rm-g-room)"/>
                <g data-rm-d="-10">
                  <rect x="64" y="34" width="112" height="252" fill="url(#rm-g-door)"/>
                  <rect x="58" y="28" width="124" height="264" fill="#F4E6CD" opacity=".28" filter="url(#rm-b3)"/>
                  <path d="M64 286H176L232 346H8Z" fill="url(#rm-g-floor)" filter="url(#rm-b2)"/>
                </g>
                <g data-rm-d="12"><use href="#rm-couple" x="76" y="140" width="92" height="147" filter="url(#rm-b1)"/></g>
                <rect width="240" height="340" fill="url(#rm-g-vig)"/>
              </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 120 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="120" height="170" fill="#B5A791"/>
                <g data-rm-d="-12"><path d="M-20 20C30 -10 70 70 140 20V80C80 120 40 50 -20 100Z" fill="url(#rm-g-f2)" filter="url(#rm-b3)"/></g>
                <g data-rm-d="10"><path d="M-20 90C40 60 80 140 140 90V190H-20Z" fill="url(#rm-g-f1)" opacity=".8" filter="url(#rm-b3)"/></g>
              </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 360 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="360" height="260" fill="url(#rm-g-sky3)"/>
                <g data-rm-d="-6"><path d="M-10 168Q60 140 130 156T260 148Q320 160 370 150V200H-10Z" fill="#8C8F86" opacity=".55" filter="url(#rm-b3)"/></g>
                <g data-rm-d="4"><rect y="176" width="360" height="110" fill="url(#rm-g-sea3)"/></g>
                <g data-rm-d="16"><path d="M-10 226Q90 204 190 216T370 206V300H-10Z" fill="#33302B"/><use href="#rm-couple" x="268" y="170" width="30" height="48" filter="url(#rm-b1)"/></g>
                <rect width="360" height="260" fill="url(#rm-g-vig)" opacity=".7"/>
              </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 120 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="120" height="160" fill="url(#rm-g-wall2)"/>
                <g data-rm-d="-8"><use href="#rm-groom" x="-34" y="26" width="150" height="195" filter="url(#rm-b2)"/></g>
              </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 220 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="220" height="270" fill="url(#rm-g-wall)"/>
                <g data-rm-d="8"><path d="M-30 0H40L-6 270H-30Z" fill="#1B1815" opacity=".35" filter="url(#rm-b4)"/></g>
                <g data-rm-d="-12"><use href="#rm-bride" x="40" y="70" width="200" height="260" filter="url(#rm-b2)"/></g>
                <rect width="220" height="270" fill="url(#rm-g-vig)"/>
              </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 360 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="360" height="720" fill="url(#rm-g-sky2)"/>
            <g data-rm-d="-8"><ellipse cx="104" cy="286" rx="200" ry="100" fill="url(#rm-g-sun)" opacity=".75"/>
              <path d="M-10 284Q50 256 110 272T220 262Q290 278 370 266V322H-10Z" fill="#4A504E" opacity=".65" filter="url(#rm-b3)"/></g>
            <g data-rm-d="6"><rect y="290" width="360" height="160" fill="url(#rm-g-sea2)"/>
              <g fill="#EBD6B4" filter="url(#rm-b3)" opacity=".42"><rect x="40" y="300" width="130" height="3"/><rect x="26" y="320" width="160" height="4"/><rect x="60" y="344" width="96" height="5"/></g></g>
            <g data-rm-d="22"><path d="M-10 396Q80 368 170 384T370 362V760H-10Z" fill="url(#rm-g-dune)" filter="url(#rm-b1)"/>
              <use href="#rm-couple" x="86" y="312" width="44" height="70" filter="url(#rm-b1)"/></g>
            <rect width="360" height="720" fill="url(#rm-g-vig)"/>
          </svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 360 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#rm-scene-a"/></svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`,String.raw`<svg viewBox="0 0 360 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#rm-scene-a"/></svg>`,String.raw`<svg class="rm-gr" aria-hidden="true"><rect width="100%" height="100%" filter="url(#rm-grain)"/></svg>`],pa={sampul:"tirai-foto",ayat:"baris-miring",mempelai:"bingkai-inisial",acara:"jam-raksasa",hitungMundur:"sebaris-bergaris",galeri:"kolase-majalah",rsvp:"form-garis",amplop:"kartu-garis",penutup:"foto-penuh"},da={id:"minimalis",nama:"Minimalis Editorial",keluarga:"minimalis",deskripsi:"Tirai foto senja tersibak ke halaman kertas ala majalah: tanggal raksasa, serif tipis, garis 1px.",palet:{kertas:"#F3EEE6",kertas2:"#E9E2D6",tinta:"#211F1C",aksen:"#9B9261",aksen2:"#6C6540",lain:{batu:"#B7AEA1",fotoGelap:"#2A2622"}},font:{script:'"Pinyon Script","Great Vibes","Snell Roundhand",cursive',serif:'"Cormorant Garamond","Playfair Display",Georgia,"Times New Roman",serif',sans:'"Jost","Plus Jakarta Sans","Helvetica Neue",Arial,sans-serif',urlStylesheet:null},pembuka:"tirai-foto",lapisanGerak:[],dukungTanpaFoto:!0,gaya:Object.fromEntries(Y.map(a=>[a,[pa[a]??"baku"]])),labelGaya:{sampul:{"tirai-foto":"Tirai foto tersibak"},ayat:{"baris-miring":"Baris miring"},mempelai:{"bingkai-inisial":"Bingkai foto + inisial besar"},acara:{"jam-raksasa":"Jam besar"},hitungMundur:{"sebaris-bergaris":"Sebaris bergaris"},galeri:{"kolase-majalah":"Kolase majalah"},rsvp:{"form-garis":"Form bergaris"},amplop:{"kartu-garis":"Kartu bergaris"},penutup:{"foto-penuh":"Foto penuh"}},kurasi:"tayang",pratinjau:"tema/pratinjau/minimalis.jpg"},ua=["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],ga=d[2];function A(a){const r=String(a);return r.length<2?`0${r}`:r}function S(a,r){return r>0&&(a.style=`--i:${Math.floor(r)}`),a}function f(a,r=0,t=""){return i("span",S({class:t?`rm-ln ${t}`:"rm-ln"},r),i("span",{},a))}function m(a,r,t,...n){return i(a,S({class:r?`${r} rm-fd`:"rm-fd"},t),...n)}function k(a,r){return i("h2",{class:"rm-h2 rm-rv"},f(a),f(i("em",{},r),1))}function Q(a){const r=a.trim().split(/\s+/).filter(Boolean);if(r.length<2)return i("h2",{class:"rm-h2 rm-rv"},f(a.trim()));const t=r.pop();return k(r.join(" "),t)}const E=new WeakMap;function x(a,r){const t=(E.get(a)??0)+1;return E.set(a,t),i("div",{class:"rm-folio rm-rv"},m("span","rm-lb",0,r),m("span","rm-lb",1,`${a.t("Hal.")} ${A(t)}`))}function ca(a,r=28){const t=[];let n="";for(const e of a.trim().split(/\s+/).filter(Boolean))n&&n.length+1+e.length>r?(t.push(n),n=e):n=n?`${n} ${e}`:e;return n&&t.push(n),t}function j(a,r){for(const[t,n]of Object.entries(r))a.setAttribute(t,n);return a}function B(a,r,t){if(r.jenis==="asli")return i("div",{class:"rm-ph"},a.imgAsli(r));const n=D[r.nama],e=I("minimalis",r.nama);return a.tandaiFoto(i("div",{class:e?`rm-ph rm-kf ${e}`:n?`rm-ph rm-kf rm-kf-${n}`:"rm-ph","data-rm-par":""},v(t),v(ga)),r)}function fa(a){const r=a.data.bagian.sampul.isi,[t,n]=a.pasangan,e=C(a.acaraUtama?.tanggal??"",a.bahasa),[l,s]=W(r.sapaanTamu),o=a.namaTamu({class:"rm-guest"})??(s?i("p",{class:"rm-guest"},s):null),p=a.foto(r.foto),h=c=>{let u;if(!p)u=i("div",{class:"rm-cv-art rm-cv-polos"},v(d[20]));else if(p.jenis==="contoh"){const b=D[p.nama],y=I("minimalis",p.nama,!0);u=a.tandaiFoto(i("div",{class:y?`rm-cv-art rms-kf ${y}`:b?`rm-cv-art rms-kf rms-kf-${b}`:"rm-cv-art"},v(c==="l"?d[19]:d[21]),v(c==="l"?d[20]:d[22])),p)}else{const b=a.imgAsli(p);b.setAttribute("loading","eager"),u=i("div",{class:"rm-cv-art"},b,v(d[20]))}return c==="r"&&u.setAttribute("aria-hidden","true"),i("div",{class:`rm-cv-h rm-cv-h--${c}`},u)},g=a.tombolBuka(i("button",{type:"button",class:"rm-btn rm-open"},r.teksTombol)),M=i("div",{class:a.gerak?"rm-cv-tx":"rm-cv-tx rm-on"},i("div",{class:"rm-mast"},m("span","rm-lb",0,r.judul),e?m("span","rm-lb rm-nomor",1,`No. ${e.tgl} / ${ua[Number(e.bln)-1]} / ${e.tahun.slice(2)}`):null),i("div",{class:"rm-cv-names"},a.paskan(f(t.namaPanggilan,2,"rm-dp"),40),i("div",{class:"rm-cv-n2"},m("span","rm-sc",5,"&"),a.paskan(f(n.namaPanggilan,3,"rm-dp"),40))),m("div","rm-cv-date",6,i("span",{class:"rm-lb"},e?e.panjang:a.acaraUtama?.tanggal??""),i("i")),m("div","",7,i("p",{class:"rm-lb"},l),o?a.paskan(o,15):null,a.t("di tempat")?i("p",{class:"rm-lb rm-ditempat"},a.t("di tempat")):null),m("div","rm-cv-foot",8,g,i("p",{class:"rm-note"},a.t("Mohon maaf bila ada salah tulis nama atau gelar."))));if(a.gerak){const c=window.setTimeout(()=>M.classList.add("rm-on"),350);a.padaBersih(()=>window.clearTimeout(c));let u=0;g.addEventListener("click",()=>{const b=g.closest(".tu-akar");u=window.setTimeout(()=>{b?.querySelectorAll('[data-bagian="sampul"] .rm-rv').forEach(y=>y.classList.add("rm-on"))},950)},{once:!0}),a.padaBersih(()=>window.clearTimeout(u))}return i("div",{class:"rm-cv"},h("l"),h("r"),i("i",{class:"rm-seam"}),M)}function ha(a){const r=a.data.bagian.sampul.isi,[t,n]=a.pasangan,e=a.acaraUtama,l=C(e?.tanggal??"",a.bahasa);let s=null;return l&&e?s=i("div",{class:"rm-big13 rm-rv",...a.ketuk("tanggal")},f(l.tgl,0,"rm-dp"),i("div",{class:"rm-big13-side"},m("span","rm-lb",2,l.bulan),m("span","rm-lb",3,l.tahun),m("span","rm-lb",4,`${F(e.jamMulai)} ${e.zona}`))):e&&(s=i("p",{class:"rm-tgl-mentah rm-rv rm-fd",...a.ketuk("tanggal")},e.tanggal)),i("section",{class:"rm-s rm-ayat"},x(a,l?l.hari:a.t("Undangan")),s,i("div",{class:"rm-hero-b rm-rv"},m("p","rm-lb",0,r.judul),i("div",{class:"rm-hero-n",...a.ketuk("nama")},a.paskan(f(t.namaPanggilan,1,"rm-dp"),30),i("div",{class:"rm-hero-n2"},m("span","rm-sc",3,"&"),a.paskan(f(n.namaPanggilan,2,"rm-dp"),30)))))}function ba(a){const r=a.data.bagian.ayat.isi;return i("section",{class:"rm-s rm-ayat-s"},i("div",{class:"rm-ayat-tx rm-rv",...a.atur("ayat")},r.sumber.trim()?m("p","rm-lb",0,r.sumber.trim()):null,i("p",{class:"rm-it"},...ca(r.teks).map((t,n)=>f(t,n+1)))))}function z(a,r,t){const n=r===a.wanita,e=a.fotoOrang(r);let l=null;if(e){const b=e.jenis==="contoh"&&(e.nama==="pria"||e.nama==="wanita")?e.nama==="pria":!n;l=m("div","rm-frame",0,B(a,e,b?d[3]:d[1]))}else a.tambahFotoOrang(r)&&(l=m("div","rm-frame",0,i("div",{class:"rm-ph tu-foto-kosong"},a.t("Tambah foto"))));l&&j(l,a.ketukFoto(n?"wanita":"pria"));const s=(r.namaLengkap||r.namaPanggilan).trim(),o=s.indexOf(" "),p=ia(r),h=[r.namaAyah,r.namaIbu].map(b=>b.trim()).filter(Boolean).join(" & "),g=(r.instagram??"").trim().replace(/^@+/,"").trim(),M=g?a.href("https://instagram.com/"+encodeURIComponent(g)):null,c=r.urutanAnak.trim(),u=["rm-person","rm-rv"];return t&&u.push("rm-person--r"),l||u.push("rm-polos"),i("article",{class:u.join(" ")},l,p?j(f(p,0,"rm-init rm-dp"),{"aria-hidden":"true"}):null,m("p","rm-lb",1,n?a.t("Mempelai wanita"):a.t("Mempelai pria")),i("h3",{...a.ketuk("nama")},f(o>0?s.slice(0,o):s,2),o>0?f(s.slice(o+1),3):null),h?m("p","rm-bd",4,c?`${c} ${a.t("dari")}`:n?a.t("Putri dari"):a.t("Putra dari"),i("br"),h):c?m("p","rm-bd",4,c):null,g?m("p","rm-ig",5,M?a.tautan(M,{"data-ig":""},`@${g}`):i("span",{"data-ig":""},`@${g}`)):null)}function xa(a){const r=a.data.bagian.mempelai.isi,[t,n]=a.pasangan;return i("section",{class:"rm-s rm-p2bg"},x(a,a.t("Mempelai")),r.salam.trim()?i("p",{class:"rm-it rm-salam-it rm-rv rm-fd",...a.atur("salam")},r.salam.trim()):null,r.pengantar?i("p",{class:"rm-salam rm-bd rm-rv rm-fd"},r.pengantar):null,(()=>{const e=a.fotoBerdua();return e?i("div",{class:"rm-person rm-berdua rm-rv"},j(m("div","rm-frame",0,B(a,e.info,d[17])),a.ketukFoto(e.sasaran))):null})(),z(a,t,!1),i("div",{class:"rm-and rm-rv"},i("i",{class:"rm-gw"}),m("span","rm-sc",1,a.t("dan")),i("i",S({class:"rm-gw"},2))),z(a,n,!0))}function H(a,r,t){return i("div",{class:t?"rm-place rm-place-k":"rm-place rm-rv",...a.ketuk("lokasi")},m("p","rm-lb",0,a.t("Tempat")),m("b","",1,r.tempat),r.alamat?m("p","rm-bd",2,r.alamat):null)}function P(a,r,t){const n=a.href(r.urlPeta);return n?a.tautan(n,{class:t,"data-uji":R.tombolPeta},a.t("Lihat peta")):null}function va(a,r,t){const n=C(r.tanggal,a.bahasa);return i("div",{class:"rm-ev rm-rv"},i("div",{class:"rm-ev-t",...a.ketuk("tanggal")},f(F(r.jamMulai),0,"rm-dp"),i("div",{class:"rm-ev-z"},m("span","rm-lb",2,r.zona),r.jamSelesai?m("span","rm-lb",2,`${a.t("s.d.")} ${F(r.jamSelesai)}`):null)),m("h3","",2,r.nama),m("p","rm-bd",3,n?n.panjang:r.tanggal),t?H(a,r,!0):null,t?P(a,r,"rm-btn rm-fd"):null)}function Ma(a){const r=a.data.bagian.acara.isi.daftar,t=r[0],n=!!t&&r.every(e=>e.tempat===t.tempat&&e.alamat===t.alamat&&e.urlPeta===t.urlPeta);return i("section",{class:"rm-s rm-dk"},x(a,a.t("Acara")),...r.map(e=>va(a,e,!n)),t&&n?H(a,t,!1):null,t&&n?P(a,t,"rm-btn rm-rv rm-fd"):null)}function ya(a){const r=()=>i("b",{},"00"),[t,n,e,l]=[r(),r(),r(),r()],s=C(a.acaraUtama?.tanggal??"",a.bahasa),o=(h,g)=>i("div",{},h,i("span",{class:"rm-lb"},g)),p=m("div","rm-cd-row",1,o(t,a.t("Hari")),o(n,a.t("Jam")),o(e,a.t("Menit")),o(l,a.t("Detik")));return j(p,{role:"timer","aria-label":s?`${a.t("Hitung mundur ke")} ${s.tgl} ${s.bulan} ${s.tahun}`:a.t("Hitung mundur")}),a.hitungMundur(p,{hari:t,jam:n,menit:e,detik:l}),i("section",{class:"rm-s rm-cd rm-onph"},i("div",{class:"rm-ph","data-rm-par":"","aria-hidden":"true"},v(d[5]),v(d[6])),i("div",{class:"rm-cd-tx rm-rv"},m("p","rm-lb",0,a.data.bagian.hitungMundur.isi.judul),p))}function wa(a){const r=a.data.bagian.cerita.isi;if(!r.babak.length&&!a.editor)return null;const t=r.babak.map((n,e)=>i("div",{class:"rm-babak rm-rv"},i("div",{class:"rm-babak-h"},m("span","rm-lb",0,A(e+1)),n.kapan?m("span","rm-lb",1,n.kapan):null),m("h3","",1,n.judul),m("p","rm-bd",2,n.teks)));return r.babak.length||t.push(i("div",{class:"rm-babak"},i("p",{class:"rm-bd"},a.t("Tulis cerita kalian di sini.")))),i("section",{class:"rm-s rm-p2bg"},x(a,a.t("Cerita")),Q(r.judul||a.t("Cerita kami")),i("div",{class:"rm-babak-wadah",...a.ketuk("cerita")},...t))}const ka={g1:d[7],g2:d[9],g3:d[11],g4:d[13],g5:d[15]};function Aa(a){if(a<=0)return[];if(a===1)return["g3"];if(a===2)return["g1","g2"];if(a===3)return["g1","g2","g3"];if(a===4)return["g1","g2","g4","g5"];const r=["g1","g2","g3","g4","g5"];let t=a-5;for(;t>0;)t===1?(r.push("g3"),t-=1):t===2?(r.push("g1","g2"),t-=2):(r.push("g1","g2","g3"),t-=3);return r}function ja(a){const r=a.data.bagian.galeri.isi.foto,t=a.galeriTampil();if(!t.length&&!a.editor)return null;const n=Aa(t.length),e=[];return t.forEach(({info:l,indeks:s},o)=>{const p=n[o],h=["rm-g",`rm-${p}`,"rm-rv","rm-fd"];o>=5&&h.push("rm-gn"),e.push(i("figure",S({class:h.join(" "),...a.ketukFoto("galeri",s)},p==="g2"||p==="g5"?2:0),B(a,l,ka[p]),i("figcaption",{},i("span",{},A(o+1)))))}),t.length||e.push(i("figure",{class:"rm-g rm-g3",...a.ketukFoto("galeri",r.length)},i("div",{class:"rm-ph tu-foto-kosong"},a.t("Tambah foto")))),i("section",{class:"rm-s"},x(a,a.t("Galeri")),i("div",{class:"rm-gal-h rm-rv"},i("h2",{class:"rm-it"},f(a.t("Galeri"))),t.length?m("span","rm-lb",2,`${A(t.length)} ${a.t("foto")}`):null),i("div",{class:"rm-gal"},...e))}function Ca(a){const r=a.data.bagian.rsvp.isi,t=i("input",{class:"rm-in",type:"text",name:"nama",maxlength:"60",autocomplete:"off",placeholder:a.t("Nama kamu")}),n=i("input",{type:"radio",name:"rm-hadir",value:"ya"}),e=i("input",{type:"radio",name:"rm-hadir",value:"tidak"}),l=i("input",{type:"number",name:"jumlah","aria-label":a.t("Jumlah orang")}),s=i("button",{type:"button","aria-label":a.t("Kurangi")},"−"),o=i("button",{type:"button","aria-label":a.t("Tambah")},"+"),p=i("textarea",{class:"rm-in",name:"ucapan",rows:"2",maxlength:"500",placeholder:a.t("Tulis doa dan ucapan")}),h=i("button",{class:"rm-btn rm-btn--fill",type:"submit"},a.t("Kirim")),g=i("p",{class:"rm-msg rm-msg-galat"}),M=i("p",{class:"rm-msg","aria-live":"polite"}),c=i("div",{class:"rm-fl rm-jml",role:"group","aria-label":a.t("Jumlah orang")},i("span",{class:"rm-lb"},a.t("Jumlah orang")),i("div",{class:"rm-step"},s,l,o)),u=i("form",{class:"rm-form rm-rv rm-fd"},i("label",{class:"rm-fl"},i("span",{class:"rm-lb"},a.t("Nama")),t),i("div",{class:"rm-fl",role:"radiogroup","aria-label":a.t("Kehadiran")},i("span",{class:"rm-lb"},a.t("Kehadiran")),i("div",{class:"rm-opts"},i("label",{class:"rm-opt"},n,i("span",{},a.t("Hadir"))),i("label",{class:"rm-opt"},e,i("span",{},a.t("Tidak hadir"))))),c,i("label",{class:"rm-fl"},i("span",{class:"rm-lb"},a.t("Ucapan")),p),i("div",{},h,g,M));a.rsvp({form:u,nama:t,hadir:n,tidak:e,jumlah:l,ucapan:p,kirim:h,galat:g,terkirim:M,wadahJumlah:c,kurang:s,tambah:o});const b=r.tampilkanUcapan?a.daftarUcapan({class:"rm-wishes"},y=>i("div",{class:"rm-wish"},i("div",{class:"rm-wish-h"},i("b",{},y.nama),i("span",{},ra(y.dibuatPada,a.bahasa))),i("p",{},y.teks))):null;return i("section",{class:"rm-s rm-p2bg"},x(a,a.t("Kehadiran")),Q(r.judul||a.t("Konfirmasi kehadiran")),r.pengantar?i("p",{class:"rm-bd rm-rv rm-fd"},r.pengantar):null,u,b)}function Sa(a){const r=a.data.bagian.amplop.isi,t=r.rekening.map(e=>{const l=i("button",{class:"rm-btn",type:"button"},a.t("Salin nomor"));return a.salin(l,()=>e.nomor.replace(/\s+/g,"")),i("div",{class:"rm-acct rm-rv rm-fd"},i("p",{class:"rm-lb"},/^bank\b/i.test(e.bank)?e.bank:`Bank ${e.bank}`),a.paskan(i("span",{class:"rm-acct-n"},aa(e.nomor)),20),i("p",{class:"rm-bd"},`${a.t("a.n.")} ${e.atasNama}`),l)}),n=a.srcGambar(r.gambarQris);return i("section",{class:"rm-s rm-dk"},x(a,a.t("Amplop digital")),k(...a.t2("Tanda|kasih")),r.pengantar?i("p",{class:"rm-bd rm-rv rm-fd"},r.pengantar):null,i("div",{class:"rm-amplop-wadah",...a.ketuk("amplop")},...t,n?i("img",{class:"rm-qris rm-rv rm-fd",src:n,alt:r.gambarQris?.alt||"QRIS",loading:"lazy"}):null,!t.length&&!n&&a.editor?i("p",{class:"rm-bd rm-kosong"},a.t("Tambah rekening atau QRIS.")):null),r.alamatKado?i("div",{class:"rm-kado rm-rv"},m("p","rm-lb",0,a.t("Alamat kirim kado")),m("p","rm-bd",1,r.alamatKado)):null)}function Ba(a){const r=a.data.bagian.penutup.isi,[t,n]=a.pasangan,e=C(a.acaraUtama?.tanggal??"",a.bahasa),l=a.foto(a.data.bagian.sampul.isi.foto);let s=null;l?s=B(a,l,d[17]):a.editor&&!a.data.tanpaFoto&&(s=i("div",{class:"rm-ph"}));const o=a.editor&&!a.data.tanpaFoto?i("button",{type:"button",class:"rm-btn rm-ganti-foto",...a.ketukFoto("sampul")},l?a.t("Ganti foto sampul"):a.t("Tambah foto sampul")):null;return i("section",{class:s?"rm-s rm-end rm-onph":"rm-s rm-end rm-onph rm-polos"},s,i("div",{class:"rm-end-tx"},x(a,a.t("Terima kasih")),o,i("div",{class:"rm-end-b rm-rv"},m("p","rm-bd",0,r.teks),r.salam.trim()?j(m("p","rm-it rm-end-salam",1,r.salam.trim()),a.atur("salam")):null,m("p","rm-lb rm-end-lb",1,a.t("Kami yang berbahagia")),a.paskan(m("p","rm-sign rm-sc",2,t.namaPanggilan," ",i("span",{},"&")," ",n.namaPanggilan),26),m("div","rm-end-foot",3,i("span",{class:"rm-lb"},a.t("Beserta keluarga")),e?i("span",{class:"rm-lb"},`${A(e.tgl)} . ${e.bln} . ${e.tahun}`):null))))}function Ga(a,r){const t=r.data.bagian;switch(a){case"sampul":return ha(r);case"ayat":return ba(r);case"mempelai":return xa(r);case"acara":return Ma(r);case"hitungMundur":return ya(r);case"cerita":return wa(r);case"galeri":return ja(r);case"rsvp":return Ca(r);case"amplop":return Sa(r);case"penutup":return Ba(r);case"kalender":{const n=J(r.acaraUtama,X(r));return n?i("section",{class:"rm-s rm-dk rm-kal",...r.atur("kalender")},x(r,r.t("Simpan tanggalnya")),r.tautan(n,{class:"rm-btn rm-rv rm-fd"},t.kalender.isi.teksTombol||r.t("Simpan ke kalender")),q(r,{class:"rm-rv rm-fd"})):null}case"video":{const n=_(r,t.video.isi.url,{class:"rm-rv rm-fd"});return n?i("section",{class:"rm-s rm-kecil",...r.atur("video")},x(r,r.t("Video")),k(...r.t2("Sepenggal|kisah")),n):null}case"live":{const n=r.href(t.live.isi.url);return n?i("section",{class:"rm-s rm-kecil",...r.atur("live")},x(r,r.t("Siaran langsung")),k(...r.t2("Hadir dari|jauh")),t.live.isi.keterangan?i("p",{class:"rm-bd rm-rv rm-fd"},t.live.isi.keterangan):null,i("div",{},r.tautan(n,{class:"rm-btn rm-rv rm-fd"},t.live.isi.platform?`${r.t("Tonton di")} ${t.live.isi.platform}`:r.t("Tonton siaran")))):null}case"dresscode":{const n=t.dresscode.isi.warna.map(O).filter(l=>!!l).slice(0,5);if(!t.dresscode.isi.teks&&!n.length)return null;const e=n.map(l=>{const s=$("svg",{viewBox:"0 0 48 48","aria-hidden":"true"});return $("rect",{x:".5",y:".5",width:"47",height:"47",fill:l,stroke:"#211F1C","stroke-opacity":".45","stroke-width":"1"},s),s});return i("section",{class:"rm-s rm-kecil",...r.atur("dresscode")},x(r,r.t("Busana")),k(...r.t2("Warna|busana")),t.dresscode.isi.teks?i("p",{class:"rm-bd rm-rv rm-fd"},t.dresscode.isi.teks):null,e.length?i("div",{class:"rm-warna rm-rv rm-fd"},...e):null)}case"turutMengundang":{const n=t.turutMengundang.isi.nama.filter(e=>e.trim());return n.length?i("section",{class:"rm-s rm-p2bg rm-kecil",...r.atur("turutMengundang")},x(r,r.t("Turut mengundang")),i("div",{class:"rm-turut-wadah"},...n.map(e=>i("p",{class:"rm-turut-n rm-rv rm-fd"},e)))):null}}}const Ia=N({tema:da,idAkar:"rupaMinimal",kelas:{js:"rm-js",membuka:"rm-p1",buka:"rm-done",masuk:"rm-on"},selektorReveal:".rm-rv",css:sa+oa+ma+V("#rupaMinimal","minimalis")+la+na("#rupaMinimal",".rm-isi [data-rm-par]",".rm-isi [data-rm-par] [data-rm-d]","rm-depan",0),durasiBuka:2900,kelasIsi:"rm-isi",defs:()=>v(d[0]),sampul:fa,bagian:Ga,fotoTambahan:{penutup:!1,wadah:a=>a.querySelector(".rm-cd-tx")??a},sesudah(a,r){const t=[...a.querySelectorAll(".rm-isi [data-rm-par] [data-rm-d]")];for(const n of t)n.style.setProperty("--depan-px",String(parseFloat(n.getAttribute("data-rm-d")??"0")||0));ea(a,r.gerak&&t.length>0&&K()!=="hemat")}});export{Ia as MODUL_MINIMALIS,da as TEMA_MINIMALIS};
