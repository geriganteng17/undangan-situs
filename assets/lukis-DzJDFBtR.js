import{c as w,E as i,F as t,G as j}from"./warna-B27sBZ23.js";const u="linear-gradient(transparent,#000 24%,#000 62%,transparent)",c="/Program%20Files/Git/",g=n=>`tema/aset/${n.startsWith("lama-")?n:`lama-${j(n)}`}/panggung.webp`,b={pasangan:"taman",wanita:"wanita",pria:"pria","galeri-1":"duduk","galeri-2":"tangan","galeri-3":"jalan","galeri-4":"taman"},h={taman:"64% 30%",duduk:"56% 40%",tangan:"50% 50%",jalan:"50% 62%",wanita:"50% 26%",pria:"50% 26%",jawa:"50% 30%"},y=n=>`url("${c}${g(n)}")`;function O(n,o,a=b,l=""){const $=`${n} .${o}-kf::after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;mix-blend-mode:normal;background-repeat:no-repeat;background-size:cover;pointer-events:none}`,e=[...new Set(Object.values(a))].map(d=>`${n} .${o}-kf-${d}::after{background-image:${l?`${l},`:""}url("${c}tema/aset/contoh/${d}.webp");background-position:${l?"center,":""}${h[d]??"50% 30%"}}`);return[$,...e].join(" ")}function A(n){const o=`#sd-${n.id}`,a=n.palet.aksen;return[`${o} .sd-ptk{color:${i(a,"#FFFFFF",.2)}}`,`${o} .sd-ptk--kelopak{color:${i(i(a,"#E7A9A0",.45),"#FFFFFF",.25)}}`,`${o} .sd-ptk--salju{color:#FFFFFF}`,`${o} .sd-ptk--daun{color:${i(a,"#7A8A55",.4)}}`,`${o} .sd-ptk--bintang,${o} .sd-ptk--cahaya{color:${i(a,"#FFE7A8",.45)}}`].join(" ")}function S(n,o){const a=`#sd-${n.id}`,l=[...new Set(Object.values(b))].map(k=>`${a} .sd-kf-${k}::after{background-image:url("${c}tema/aset/contoh/${k}.webp");background-position:${h[k]??"50% 30%"}}`).join(`
`),$=`${a} .sd-kf::after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;background-repeat:no-repeat;background-size:cover;pointer-events:none}
${l}
${w(a,n.id)}
${a} .sd-s>.gk-ptk{position:absolute;z-index:0}
${A(n)}`,e=n.lukis;if(!e)return $;const d=`url("${c}${g(n.id)}")`,r=e.kabut,s=e.alas?.kertas??n.palet.kertas,v=e.alas?`${a} .sd-cv--lukis,${a} .sd-hero--lukis,${a} .sd-pn--lukis{--t:${e.alas.tinta};--ts:${i(e.alas.tinta,s,.28)};--lb:${i(n.palet.aksen,e.alas.tinta,.55)};--gr:${t(i(n.palet.aksen,e.alas.tinta,.4),.6)};color:var(--t)}`:"",p=`radial-gradient(ellipse 74% 42% at 50% 54%,${t(s,r)} 0%,${t(s,r*.78)} 46%,${t(s,0)} 100%)`,m=`linear-gradient(180deg,${t(s,0)} 26%,${t(s,r*.8)} 60%,${t(s,r)} 100%)`,x=(e.bentukKabut??"tengah")==="bawah"?m:p,F=`${p},linear-gradient(${t(s,Math.min(.42,r*.55))},${t(s,Math.min(.42,r*.55))})`,f=`0 0 8px ${t(s,.9)},0 0 18px ${t(s,.7)}`;return`${$}
${a} .sd-lk{position:absolute;left:0;top:0;width:100%;height:100%;z-index:0;pointer-events:none;background:${s} ${d} ${e.posisi??"50% 50%"}/cover no-repeat}
${a} .sd-lk::after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;background:${x}}
${a} .sd-cv--lukis{background:${s}}
${a} .sd-cv--lukis .sd-cv-t,${a} .sd-cv--lukis .sd-cv-atasan,${a} .sd-hero--lukis,${a} .sd-pn--lukis{text-shadow:${f}}
${a} .sd-pn--lukis .sd-nm{text-shadow:0 0 4px ${t(s,1)},0 0 12px ${t(s,.95)},0 0 24px ${t(s,.85)};background:radial-gradient(farthest-side,${t(s,.95)} 0%,${t(s,.9)} 72%,${t(s,0)} 100%);padding:12px 40px}
${a} .sd-hero--lukis .sd-hero-tgl,${a} .sd-pn--lukis .sd-lb{text-shadow:0 0 3px ${t(s,1)},0 0 8px ${t(s,.95)},0 0 16px ${t(s,.8)}}
${a} .sd-cv--lukis .sd-btn,${a} .sd-hero--lukis .sd-btn,${a} .sd-pn--lukis .sd-btn{text-shadow:none}
${a} .sd-cv--lukis.sd-cv--kartu{background:${s}}
${a} .sd-cv--lukis .sd-cv-kartu{background:transparent}
${a} .sd-cv--lukis .sd-mono{background:${t(s,.55)}}
${v}
${a} .sd-cv--lukis .sd-cv-atas--kosong{background:transparent;box-shadow:none!important}
${a} .sd-cv--lukis .sd-cv-atas--kosong .sd-mono{color:var(--t);border-color:var(--a)}
${a} .sd-cv--lukis .sd-cv-atas--kosong .sd-mono i{color:var(--a)}
${a} .sd-cv--lukis .sd-cv-arch>div{background:${t(i(n.palet.kertas2,s,.5),.62)}}
${a} .sd-cv--lukis .sd-cv-atas{box-shadow:0 18px 30px -22px ${t(o.pekat,.6)}}
${a} .sd-hero--lukis>.sd-lk::after,${a} .sd-pn--lukis>.sd-lk::after{background:${F}}
${a} .sd-hero--lukis>*:not(.sd-lk){position:relative;z-index:1}
${a} .sd-pn--lukis{min-height:var(--tu-layar,720px);display:flex;flex-direction:column;align-items:${o.kiri?"flex-start":"center"};justify-content:center;background:${s};color:var(--t)}
${a} .sd-pn.sd-pn--lukis>.sd-lk{position:absolute;z-index:0;opacity:1}
${a} .sd-pn--lukis .sd-pn-foto{box-shadow:0 18px 30px -22px ${t(o.pekat,.55)}}
${a} .sd-pn--lukis .sd-bd{color:var(--ts)}
${a} .sd-pn--lukis .sd-lb{color:var(--lb)}
${a} .sd-pn--lukis .sd-dan,${a} .sd-pn--lukis .sd-mk{color:var(--a)}
${a} .sd-lk.sd-lk-pita{position:relative;display:block;width:auto;height:150px;margin:-68px -28px 6px;background:${d} 50% ${e.pita}/100% auto no-repeat;-webkit-mask-image:${u};mask-image:${u}}
${a} .sd-lk.sd-lk-pita::after{display:none}
`}export{b as F,S as a,O as c,y as u};
