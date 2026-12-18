import{e as m}from"./index-Cf4Hw0Ye.js";import{a as h,c as f}from"./panggung-gulir-BVTlEcrr.js";import{d as k,t as w,p as y}from"./badan-DGMzOvss.js";import{j as v,k as z,R as o,l as j,t as u,u as A}from"./bersama-CxolO6DF.js";const $={atas:92,bawah:40},L="dahan-galeri";function G(n){const i=(a,t,e)=>({rata:t,...e?{foto:e}:{},lapis:[{d:"jauh",isi:n.tepi[a]??n.cadangan[0]}]});return{ayat:i("ayat","tengah"),mempelai:i("mempelai","tengah","bingkai"),acara:i("acara","kiri"),hitungMundur:i("hitungMundur","tengah"),cerita:i("cerita","kiri"),galeri:{rata:"tengah",foto:"lepas",lapis:[{d:"jauh",isi:n.tepi.galeri??n.cadangan[1]}],hiasFoto:n.kakiGaleri},rsvp:i("rsvp","tengah"),amplop:i("amplop","tengah"),penutup:i("penutup","tengah")}}function B(n,i){const a=`${i} .tu-isi>.bd-s`,t=n.warna,e=c=>A(n.dunia,c),l=`content:"";display:block;width:132px;height:${n.tanda.h}px;background:${e(n.tanda.g)} 50% 50%/${n.tanda.w}px ${n.tanda.h}px no-repeat,linear-gradient(90deg,transparent,${t.emas}) 0 50%/44px 1px no-repeat,linear-gradient(90deg,${t.emas},transparent) 100% 50%/44px 1px no-repeat`,b=`background:linear-gradient(180deg,${t.kartu},${t.kartu2});border:1px solid ${t.emas};border-radius:3px;box-shadow:inset 0 0 0 4px ${t.kartu},inset 0 0 0 5px rgba(201,162,74,.55),0 18px 30px -18px #000`,d=n.bingkai,r=d.w/d.ukuran[0],s=o(d.ukuran[1]*r),x={x:o(d.lubang.x*r),y:o(d.lubang.y*r),w:o(d.lubang.w*r),h:o(d.lubang.h*r)},p=n.penutup,g=j(p.lubang,p.ukuran[0],(360-p.w)/2,p.atas,p.w);return`
/* LATAR SATU dan menerus di wadah isi; semua bagian tembus pandang, tanpa pita di kaki bagian */
${i} .sd-isi{background:${t.latar}}
${a}{--a:${t.emas};--a2:${t.aksen};--gr:rgba(201,162,74,.35);--t:${t.tinta};--ts:${t.tintaLembut};--lb:${t.aksen};--k:${t.kartu};--k2:${t.kartu2};color:${t.tinta};background:transparent!important;padding-top:${$.atas}px;padding-bottom:${$.bawah}px;text-shadow:0 1px 6px rgba(0,0,0,.6)}
${a}::before{display:none}
${a} .sd-lk-pita{display:none!important}
${a} .sd-lb{color:${t.aksen}}
${a} .sd-h2,${a} .sd-nm,${a} .sd-org-n{color:${t.tinta}}
${a} .sd-bd,${a} .sd-it{color:${t.tintaLembut}}
${a} .sd-kp>svg{display:none}
${a} .sd-kp::before{${l};margin-bottom:14px}
${i} .bd-rata-tengah .sd-kp::before{margin-left:auto;margin-right:auto}
${a} .sd-btn{background:${t.emas};border-color:${t.emas};color:${t.gelap};border-radius:2px;text-shadow:none;box-shadow:0 0 0 3px rgba(201,162,74,.18),0 8px 16px -8px #000}
${a} .sd-btn--tipis{background:transparent;border:1px solid ${t.emas};color:${t.tinta};box-shadow:inset 0 0 0 3px ${t.latar},inset 0 0 0 4px rgba(201,162,74,.5)}
/* ayat: kutipan lepas, tanda kecil di atasnya */
${a}[data-bagian=ayat] .sd-ay-k{max-width:272px;margin:0 auto;padding:0;border:0;background:none;box-shadow:none;text-align:center}
${a}[data-bagian=ayat] .sd-ay-k>svg,${a}[data-bagian=ayat] .sd-ay-q,${a}[data-bagian=ayat] .sd-ay-k::after{display:none}
${a}[data-bagian=ayat] .sd-ay-k::before{${l};margin:0 auto 18px;position:static;border:0;opacity:1;transform:none}
${a}[data-bagian=ayat] .sd-it{font-size:17px;line-height:1.62}
/* mempelai: foto di LUBANG bingkai berilustrasi (bingkai = ::before di atas foto), tegak di tengah */
${a}[data-bagian=mempelai] .sd-orgs{display:flex;flex-direction:column;align-items:center;gap:0;margin-top:20px}
${a}[data-bagian=mempelai] .sd-org{display:flex;flex-direction:column;align-items:center;text-align:center;margin:0;max-width:300px}
${a}[data-bagian=mempelai] .sd-org>.sd-org-f{order:-1}
${a}[data-bagian=mempelai] .sd-amp{display:block;margin:18px auto;font-size:26px;color:${t.emas}}
${a}[data-bagian=mempelai] .sd-org-t{margin-top:14px}
${a} [data-badan-foto=bingkai]{position:relative;display:block;width:${d.w}px;height:${s}px;max-width:none;margin:0 auto;overflow:visible;isolation:isolate}
${a} [data-badan-foto=bingkai]::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:${e(d.g)} 0 0/100% 100% no-repeat}
${a} [data-badan-foto=bingkai]>.sd-frw{position:absolute;left:${o(x.x-1.5)}px;top:${o(x.y-1.5)}px;width:${o(x.w+3)}px;height:${o(x.h+3)}px;margin:0;padding:0;border:0;border-radius:0;overflow:hidden;background:${t.kartu};box-shadow:none;clip-path:${u(d.lubang)};z-index:0}
${a} [data-badan-foto=bingkai] .sd-fr{width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;box-shadow:none!important}
${a} [data-badan-foto=bingkai] .sd-fr>img{object-position:50% 26%}
${a} .sd-berdua[data-badan-foto=bingkai]{margin:12px auto 0}
/* acara: plakat berlis emas, rata kiri */
${a}[data-bagian=acara] .sd-ac{max-width:280px;margin:22px auto 24px 0;padding:24px 22px 22px;${b};text-align:left;align-items:flex-start}
${a}[data-bagian=acara] .sd-ac-n{background:none!important;padding:0!important;margin:0 0 6px!important;border:0!important;box-shadow:none!important;font-size:22px;color:${t.tinta}!important}
${a}[data-bagian=acara] .sd-tglb{${b};padding:14px 18px 12px}
/* hitung mundur: foto LATAR redup selebar layar (penyela) + empat ubin berlis emas */
${a} [data-badan-foto=latar].tu-fb-penyela{display:block;width:calc(100% + 56px);max-width:none;margin:0 -28px 26px;aspect-ratio:360/420;border:0;border-radius:0;box-shadow:none;overflow:hidden;-webkit-mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);opacity:.82}
${a} [data-badan-foto=latar].tu-fb-penyela>.tu-fb-isi{object-position:50% 30%}
${a} .sd-hm-b{display:flex;flex-wrap:nowrap;justify-content:center;gap:8px;margin-top:14px}
${a} .sd-hm-b>div{flex:0 0 64px!important;width:64px!important;height:74px!important;min-width:0;margin:0!important;grid-column:auto!important;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;${b}}
${a} .sd-hm-b b{font-size:22px!important;line-height:1;color:${t.tinta};text-shadow:none}
${a} .sd-hm-b span{font-size:8px!important;margin-top:4px;color:${t.aksen};letter-spacing:.14em;text-shadow:none}
/* cerita: garis emas di kiri, tiap babak bertitik cahaya */
${a}[data-bagian=cerita] .sd-crt{position:relative;margin-top:20px;padding-left:36px;text-align:left}
${a}[data-bagian=cerita] .sd-crt::before{content:"";position:absolute;left:13px;top:6px;bottom:10px;width:1px;background:linear-gradient(${t.emas},rgba(201,162,74,.2))}
${a}[data-bagian=cerita] .sd-bbk{position:relative;max-width:260px;margin:0 auto 24px 0;padding:0;border:0;background:none;box-shadow:none;text-align:left}
${a}[data-bagian=cerita] .sd-bbk::before{content:"";display:block;position:absolute;left:-29px;top:3px;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle,#FFF2C8 0,${t.aksen} 45%,rgba(227,182,90,0) 72%)}
${a}[data-bagian=cerita] .sd-bbk::after,${a}[data-bagian=cerita] .sd-bbk-no{display:none}
/* pemisah berat (kepala galeri): benda besar dari tepi layar, di aliran (tulisan tidak menimpanya) */
${i} .gm-berat{position:relative;display:block;width:${n.berat.w}px;height:${n.berat.h}px;margin:${n.berat.kiri==="tengah"?"0 auto 30px":`0 0 30px ${n.berat.kiri}px`};max-width:100%;background:${e(n.berat.g)} 0 0/100% 100% no-repeat;pointer-events:none;z-index:1}
${n.berat.penuh?`${i} .gm-berat{width:calc(100% + 64px);max-width:none;height:auto;aspect-ratio:${n.berat.w}/${n.berat.h};margin:0 0 30px -32px;-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent)}`:""}
${n.berat.kembar?`${i} .gm-berat{width:100%;max-width:none;margin:0 0 30px;background:none}
${i} .gm-berat::before,${i} .gm-berat::after{content:'';position:absolute;top:0;width:${n.berat.w}px;height:100%;background:${e(n.berat.g)} 0 0/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 38%);mask-image:linear-gradient(to bottom,transparent 0,#000 38%)}
${i} .gm-berat::before{left:${typeof n.berat.kiri=="number"?n.berat.kiri:0}px}
${i} .gm-berat::after{right:${typeof n.berat.kiri=="number"?n.berat.kiri:0}px;transform:scaleX(-1)}`:""}
${a}[data-bagian=galeri]{padding-top:${$.atas-74}px}
/* galeri: foto LEPAS bertepi emas tipis, benda di kakinya (ornamen) */
${a}[data-bagian=galeri] .sd-gal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 0;margin:24px -4px 0;padding:0}
${a} .sd-g[data-badan-foto=lepas]{position:relative;flex:0 0 calc(50% - 6px);width:calc(50% - 6px);max-width:none;aspect-ratio:3/4;margin:0;overflow:visible;rotate:none;transform:none;border:0;border-radius:2px;box-shadow:0 0 0 1px ${t.emas},0 0 0 4px ${t.latar},0 0 0 5px rgba(201,162,74,.4),0 16px 24px -16px #000;background:${t.kartu}}
${a} .sd-g[data-badan-foto=lepas]>img,${a} .sd-g[data-badan-foto=lepas]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}
${a} .sd-g[data-badan-foto=lepas]:first-child{flex:0 0 100%;width:100%;aspect-ratio:4/5}
${a} .sd-g[data-badan-foto=lepas]:last-child:nth-child(even){flex:0 0 100%;width:100%;aspect-ratio:4/3}
${a} .sd-g[data-badan-foto=lepas]>.bd-hias{z-index:3}
${a} .sd-g[data-badan-foto=latar]{position:relative;flex:0 0 calc(100% + 48px);width:calc(100% + 48px);max-width:none;aspect-ratio:360/420;margin:0 -24px 8px;overflow:hidden;border:0;border-radius:0;box-shadow:none;rotate:none;transform:none;-webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent)}
${a} .sd-g[data-badan-foto=latar]>img,${a} .sd-g[data-badan-foto=latar]>svg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
/* kehadiran + amplop: plakat berlis emas */
${a}[data-bagian=rsvp] .sd-form{${b};padding:24px 18px 22px;margin-top:20px;text-align:left}
${a}[data-bagian=rsvp] .sd-in{background:rgba(0,0,0,.22);border:0;border-bottom:1px solid ${t.emas};border-radius:0;color:${t.tinta}}
${a}[data-bagian=rsvp] .sd-opt span{border:1px solid rgba(201,162,74,.6);border-radius:2px;background:transparent;color:${t.tinta}}
${a}[data-bagian=rsvp] .sd-opt input:checked+span{background:${t.emas};border-color:${t.emas};color:${t.gelap}}
${a}[data-bagian=rsvp] .sd-step button{border:1px solid ${t.emas};border-radius:2px;color:${t.tinta};background:transparent}
${a}[data-bagian=rsvp] .sd-wish{background:${t.kartu};border:0;border-left:2px solid ${t.emas};border-radius:0 2px 2px 0;padding:14px 16px;color:${t.tinta}}
${a}[data-bagian=amplop] .sd-rek{${b};padding:24px 18px 20px}
${a}[data-bagian=amplop] .sd-rek::before,${a}[data-bagian=amplop] .sd-rek::after{display:none}
${a}[data-bagian=amplop] .sd-kado{${b};padding:22px 16px 18px}
/* penutup: bingkai berlubang di kaki, foto penutup = lapis sendiri di LUBANGNYA (di bawah bingkai) */
${a}[data-bagian=penutup]{padding-bottom:${p.tinggi+24}px}
${a}[data-bagian=penutup]::before,${a}[data-bagian=penutup]::after{display:none!important}
${a}[data-bagian=penutup] .sd-mk{display:none}
${a}[data-bagian=penutup] .sd-nm{background:none!important;padding:0}
${i} .gm-pn{position:absolute!important;left:0;right:0;bottom:0;height:${p.tinggi}px;overflow:hidden;pointer-events:none;z-index:3!important}
${i} .gm-pn-d{position:absolute;left:50%;top:0;width:360px;height:${p.tinggi}px;margin-left:-180px}
${i} .gm-pn-g{position:absolute;display:block;left:${(360-p.w)/2}px;top:${p.atas}px;width:${p.w}px;background-size:100% 100%;background-repeat:no-repeat}
${i} .gm-pn-bawah{position:absolute!important;left:0;right:0;bottom:0;height:${p.tinggi}px;overflow:hidden;pointer-events:none;z-index:0!important}
${i} .gm-pn-isi{position:absolute;left:${o(g.x-1.5)}px;top:${o(g.y-1.5)}px;width:${o(g.w+3)}px;height:${o(g.h+3)}px;clip-path:${u(p.lubang)};background:radial-gradient(circle at 50% 55%,${t.aksen},${t.kartu2} 70%)}
${a} [data-badan-foto=lubang].tu-fb-penutup{position:absolute!important;left:50%;bottom:${o(p.tinggi-g.y-g.h-1.5)}px;width:${o(g.w+3)}px;height:${o(g.h+3)}px;max-width:none;margin:0 0 0 ${o(g.x-1.5-180)}px;z-index:1!important;border:0;border-radius:0;box-shadow:none;transform:none!important;overflow:hidden;clip-path:${u(p.lubang)};background:${t.kartu}}
${a} [data-badan-foto=lubang].tu-fb-penutup>.tu-fb-isi{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${i} .gm-pn-benda{z-index:4}
/* huruf (aturan pendopo-ruang.spec.ts: badan teks >= 14 px, label kapital >= 10 px), penimpa SEBATAS tema (pola d127) */
${a} .sd-hm-b span{font-size:10px!important;letter-spacing:.04em;text-transform:uppercase}
${a} .sd-dan{font-size:max(15px,.55em)!important}
${a}[data-bagian=rsvp] .sd-opt span{font-size:14px}
${i} .tu-isi .tu-ics,${i} .tu-isi .tu-video-luar{font-size:14px}
${a} .sd-ig,${a} .sd-ig *{font-size:14px!important;overflow-wrap:anywhere}
@media (prefers-reduced-motion:reduce){${i} .bd-l .fu-kg{animation:none!important}}`}function N(n){const i={id:n.id,bagian:G(n),cadangan:n.cadangan.map(e=>({rata:"tengah",lapis:[{d:"jauh",isi:e}]})),fotoTambahan:{penyela:"latar",penutup:"lubang"},galeriLatar:{cara:"latar",minFoto:3},kelompokFoto:{"halaman-pertama":"bingkai",bingkai:"bingkai",lubang:"bingkai",latar:"latar",lepas:"ornamen"},css:e=>B(n,e)+(n.panggung?`
${f(e,n.panggung)}`:"")},a=n.latarCss.map(e=>v(n.dunia,e));return{badan:i,latar:a,pasang:e=>{const l=k(e,i),b={rata:"tengah",lapis:[{d:"tengah",isi:a.map(r=>({g:r,x:0,y:0,w:0}))}]},d={...i,bagian:{},cadangan:[b,...Object.values(i.bagian).filter(r=>!!r),...i.cadangan]};return{...l,bagian:(r,s,x)=>{l.bagian?.(r,s,x),F(n,r,s)},sesudah:(r,s)=>{w(i,r),s.gerak&&y(d,s),e.sesudah?.(r,s),n.panggung&&h(r,n.panggung,s)}}}}}function F(n,i,a,t){if(i==="galeri"&&a.prepend(m("i",{class:"gm-berat","data-gm-berat":L,"aria-hidden":"true"})),i==="penutup"){const e=m("div",{class:"gm-pn-bawah","aria-hidden":"true"},m("div",{class:"gm-pn-d"},m("i",{class:"gm-pn-isi"}))),l=m("div",{class:"gm-pn","data-gm-adegan":"penutup","aria-hidden":"true"},m("div",{class:"gm-pn-d"},m("i",{class:`gm-pn-g ${z(n.dunia,n.penutup.g)}`})));a.prepend(e,l)}}export{N as b};
