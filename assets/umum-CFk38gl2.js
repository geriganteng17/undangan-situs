import{e as n}from"./index-OlkI3yIe.js";import{m as g,a as m,P as f}from"./warna-B27sBZ23.js";const h="/Program%20Files/Git/",x=(a,t)=>`${h}tema/aset/${a}/${t}.webp`,u={"laku-amplop":{"amplop-tutupan":[465,323],"amplop-badan":[462,605]},"laku-pintu":{"pintu-kusen":[504,485],"pintu-daun-ki":[135,442],"pintu-daun-ka":[140,442],"taman-langit":[720,1440],"taman-pohon":[720,1440],"taman-pagar":[720,1440],"taman-peoni":[720,1440],"taman-jalan":[720,1440],"taman-dekat-ki":[720,1440],"taman-dekat-ka":[720,1440],"taman-lentera":[720,1440],pergola:[400,500],"pagar-isi":[720,140]},"laku-riang":{"riang-sapa":[516,599],"riang-tangan-w":[68,67],"riang-tangan-p":[66,72],"riang-payung":[403,560],"riang-motor":[498,544],"riang-bingkai":[456,560],"riang-kepala":[480,394],"riang-wanita":[220,531],"riang-pria":[242,571],"riang-gandeng":[58,50]},"laku-riang-jawa":{"jawa-sapa":[425,598],"jawa-wanita":[207,546],"jawa-pria":[204,570],"jawa-gandeng":[54,50]}};function w(a,t,e,i=!0){const r=u[a]?.[t];if(!r)throw new Error(`aset tema laku tak dikenal: ${a}/${t}`);const s=n("i",{class:`lg lg-${t} ${e}`,"aria-hidden":"true"});return s.setAttribute("style",`aspect-ratio:${r[0]} / ${r[1]}`),s}function y(a,t){const e=Object.keys(u[t]??{});return`${a} .lg{display:block;background:50% 50%/100% 100% no-repeat}
`+e.map(i=>`${a} .lg-${i}{background-image:url("${x(t,i)}")}`).join(" ")}const k={kepada:{id:"Kepada Yth.",en:"Dear"},tamu:{id:"Bapak/Ibu/Saudara/i",en:"Our dear guest"}};function j(a,t,e){const i=a.data.bagian.sampul.isi,[r,s]=t.nama(),l=t.tanggal(),[c,o]=m(i.sapaanTamu),p=a.namaTamu({class:"lk-tamu"})??(o?n("p",{class:"lk-tamu"},o):null),d=n("button",{type:"button",class:`lk-benda ${e.kelasTombol??""}`,"aria-label":`${i.teksTombol}. ${t.l(e.labelBenda)}`},n("span",{class:"lk-benda-isi","aria-hidden":"true"},...e.benda),n("span",{class:"lk-ajak"},n("b",{},i.teksTombol),n("small",{},t.l(e.petunjuk))));return n("div",{class:`lk-sampul ${e.aw}-sampul`},n("div",{class:"lk-latar","aria-hidden":"true"},...e.latar),n("div",{class:`lk-kepala ${e.kelasKepala??""}`.trim()},n("p",{class:"lk-judul"},i.judul),a.paskan(n("p",{class:"lk-nama"},`${r} & ${s}`),22),n("p",{class:"lk-tgl"},l?l.panjang:a.acaraUtama?.tanggal??"")),a.tombolBuka(d),n("div",{class:"lk-untuk"},n("span",{},c||t.l(k.kepada)),p?a.paskan(p,14):n("p",{class:"lk-tamu"},t.l(k.tamu))),...e.depan??[])}function z(a){return`
${a} .lk-sampul{position:relative;width:360px;height:720px;overflow:hidden;color:var(--l-tinta-sampul,var(--k-tinta))}
${a} .lk-latar,${a} .lk-latar>*{position:absolute;inset:0}
${a} .lk-latar svg{width:100%;height:100%;display:block}
${a} .lk-kepala{position:absolute;left:22px;right:22px;top:46px;text-align:center;z-index:4}
${a} .lk-judul{font-family:var(--k-sans);font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;opacity:.85}
${a} .lk-nama{margin-top:8px;font-family:var(--k-script);font-size:46px;line-height:1.1;color:var(--l-nama,var(--k-aksen2))}
${a} .lk-tgl{margin-top:6px;font-family:var(--k-sans);font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.85}
${a} .lk-benda{position:absolute;left:0;right:0;top:186px;height:430px;z-index:5;display:block;width:100%;padding:0;margin:0;border:0;background:transparent;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:24px}
${a} .lk-benda:focus-visible{outline:2px solid var(--k-aksen2);outline-offset:-6px}
${a} .lk-benda.gk-denyut::before{left:50%;top:auto;bottom:4px;width:210px;height:52px;margin-left:-105px;border-radius:999px}
${a} .lk-benda-isi{position:absolute;inset:0 0 70px 0;display:block}
${a} .lk-lapis{position:absolute;display:block;max-width:none;user-select:none;-webkit-user-drag:none;pointer-events:none}
${a} .lk-ajak{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:210px;min-height:52px;padding:6px 22px;border-radius:999px;background:var(--l-pil,var(--k-aksen2));color:var(--l-pil-teks,var(--k-kertas));box-shadow:0 10px 24px -12px rgba(0,0,0,.55);white-space:nowrap}
${a} .lk-ajak b{font-family:var(--k-sans);font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
${a} .lk-ajak small{font-family:var(--k-serif);font-size:13px;font-style:italic;opacity:.9}
${a} .lk-untuk{position:absolute;left:24px;right:24px;bottom:max(30px,calc(${f} + 10px));z-index:4;text-align:center}
${a} .lk-untuk span{display:block;font-family:var(--k-sans);font-size:9.5px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;opacity:.75}
${a} .lk-tamu{margin-top:2px;font-family:var(--k-serif);font-size:20px;font-weight:600;line-height:1.2}
${a} .lk-ptk{z-index:3}
`}function A(a){return`
${a} .kh-isi{background:var(--l-latar,var(--k-kertas))}
${a} .kh-sek{background:transparent}
${a} .kh-sek>.kh-sek-isi{padding:30px 22px 28px;border-radius:var(--l-radius,18px);background:var(--l-kartu,var(--k-kertas2));box-shadow:0 18px 34px -24px rgba(40,24,20,.55),inset 0 0 0 1px var(--l-garis,rgba(0,0,0,.08))}
${a} .kh-s-penutup>.kh-sek-isi,${a} .kh-s-hitungMundur>.kh-sek-isi{background:var(--l-kartu2,var(--l-kartu,var(--k-kertas2)))}
${a} .kh-sek{padding:22px 18px}
${a} .kh-judul{color:var(--k-aksen2)}
${a} .kh-acara-kartu,${a} .kh-rek,${a} .kh-hitung>div{border-radius:14px;border-color:var(--l-garis,var(--k-aksen));background:var(--l-latar,var(--k-kertas))}
${a} .kh-btn{border-color:var(--k-aksen2);color:var(--k-aksen2);font-weight:600}
${a} .kh-btn-isi{background:var(--k-aksen2);color:var(--l-kartu,#fff)}
${a} .kh-galeri .kh-bfoto{border-radius:12px;overflow:hidden}
${a} .lk-hero{position:relative;height:var(--tu-layar,720px);min-height:600px;overflow:hidden;overflow:clip;background:var(--l-latar,var(--k-kertas));text-align:center}
${a} .lk-hero-isi{position:absolute;left:18px;right:18px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center}
${a} .lk-hero-kecil{font-family:var(--k-sans);font-size:10px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;color:var(--k-aksen)}
${a} .lk-hero-nama{margin-top:8px;font-family:var(--k-script);font-size:48px;line-height:1.1;color:var(--k-aksen2);max-width:100%}
${a} .lk-hero-tgl{margin-top:6px;font-family:var(--k-sans);font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
`}const b="@supports (animation-timeline: view())";function L(a,t,e="entry 0% entry 100%"){return`${b}{@media (prefers-reduced-motion: no-preference){${a}{animation:${t} linear both;animation-timeline:view();animation-range:${e}}}}`}function G(a){g()==="hemat"&&a.classList.add("lk-hemat")}export{A as a,y as b,z as c,L as d,w as g,j as s,G as t,x as u};
