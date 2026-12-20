import{b as La,c as Tt}from"./peta-CmpAyKri.js";import{br as ta,e,be as Te,bt as ct,bu as N,bv as Pe,bw as Fe,bn as fa,bp as $a,U as wa,bo as De,bx as Ne}from"./index-C3tGQ_9v.js";import{b as Pt,m as xa,a as nt,o as Ft,h as Dt,k as Nt,u as Kt,j as Ut,t as It,n as Ot,d as Gt,s as Rt,p as na,e as _t,q as Ke,r as Ue,P as Ie}from"./warna-DsSdjxxR.js";import{g as Oe}from"./gerak-depan-CfotMAwH.js";import{p as Ge}from"./panggung-gulir-CW2bJrbq.js";import{l as Re}from"./warna-Dg9UFVux.js";import{g as _e,k as Ce,b as He,a as qe}from"./mesin-Dh2WUQTD.js";import{K as pa,L as dn,c as We}from"./kamera-satu-BffufsTY.js";import{H as I}from"./umum-BJGEhjLr.js";import{k as Je,c as Ye,a as Ve}from"./bersama-C7Ay4jo_.js";import{u as Ia,p as Ze,a as Qe,l as ia,b as Xe,c as ai,d as ti,e as Cn,f as ni,g as ei}from"./berlapis-CUDvKr4M.js";import{p as ii,c as si}from"./badan-panggung-b-C_6yhmfL.js";import"./galeri-ragam-Cr9oTTW1.js";const ca=572,$t=1024,ri=172,mn=new Map;function oi(a){let t=mn.get(a);return t||(t=new Promise(n=>{if(typeof Image!="function")return n();const i=new Image;i.decoding="async";const s=()=>n();i.onload=()=>{const r=i.decode;typeof r=="function"?r.call(i).then(s,s):s()},i.onerror=s,i.src=a}),mn.set(a,t)),t}function Ct(a,t,n,i){const s=p=>{const u=p.dataset.gbr??"",l=(p.dataset.gbrLain??"").split(" ").filter(Boolean);Promise.all([u,...l].filter(Boolean).map(c=>oi(n(c)))).then(()=>p.classList.add("up-muat"))};for(const p of a.querySelectorAll(".up-segera[data-gbr]"))s(p);const r=[...a.querySelectorAll(".up-tunda[data-gbr]")];if(!r.length)return;if(typeof IntersectionObserver!="function"){for(const p of r)p.classList.add("up-muat");return}const o=new IntersectionObserver(p=>{for(const u of p)u.isIntersecting&&(o.unobserve(u.target),s(u.target))},{root:ta(t).akarPengamat,rootMargin:"110% 0px 110% 0px"});for(const p of r)o.observe(p);i(()=>o.disconnect())}function Oa(a,t="",n=!1){return e("div",{class:`up-gbr ${n?"up-segera":"up-tunda"} ${t}`.trim(),"data-gbr":a,"aria-hidden":"true"})}function ya(a,t,...n){const[i,s,r,o]=a;return e("div",{class:`up-zona ${t}`,"data-x0":String(i),"data-x1":String(r),style:`left:${i}px;top:${s}px;width:${r-i}px;height:${o-s}px`},e("div",{class:"up-kabut","aria-hidden":"true"}),e("div",{class:"up-zona-isi"},...n))}function Hn(a,t,...n){return e("div",{class:`up-adegan up-bingkai ${t}`,"data-adegan":a},e("div",{class:"up-kotak"},Oa(a),...n))}function qn(a,t,n,i,...s){const r=e("div",{class:"up-zl"},e("div",{class:"up-kabut","aria-hidden":"true"}),e("div",{class:"up-zl-isi"},...i));return e("div",{class:`up-adegan up-bingkai up-langit ${t}`,"data-adegan":a,"data-x0":String(n.x0),"data-x1":String(n.x1),"data-y0":String(n.y0),"data-akhir":String(n.akhir),"data-potong":String(n.potong),style:`--up-potong:${n.potong}`},e("div",{class:"up-kotak"},Oa(a),...s),e("div",{class:"up-atas","aria-hidden":"true"},e("div",{class:"up-atas-gbr up-tunda","data-gbr":a}),e("div",{class:"up-langit-pita up-tunda","data-gbr":`sambung-${a}`})),r)}function F(a,t,n,i,s=[]){const r=e("div",{class:"up-teks"},e("div",{class:"up-teks-isi"},...i)),o=e("div",{class:"up-seni"},Oa(a),...s);return e("div",{class:`up-adegan up-kertas up-kertas-${n} ${t}`,"data-adegan":a},...n==="atas"?[r,o]:[o,r])}function Ht(a,t){const n=ta(t.opsi),i=[...a.querySelectorAll(".up-zona")],s=[...a.querySelectorAll(".up-langit")];let r=-1,o=-1;return(u=!1)=>{const l=a.clientWidth,c=La(n);if(!l||!c||!u&&l===r&&c===o)return;r=l,o=c;const g=Math.max(l/ca,c/$t);a.style.setProperty("--up-s",g.toFixed(4));const d=Math.max(0,(ca*g-l)/(2*g));for(const m of i){const k=Math.max(Number(m.dataset.x0),d+12),w=Math.min(Number(m.dataset.x1),ca-d-12);m.style.left=`${Math.round(k)}px`,m.style.width=`${Math.round(w-k)}px`,ui(m)}for(const m of s)pi(m,l,g)}}function pi(a,t,n){const i=a.querySelector(".up-zl");if(!i)return;const s=a.dataset,r=Math.min(0,Math.max(t-ca*n,t/2-ca/2*n)),o=Math.max(r+Number(s.x0)*n,14),p=Math.min(r+Number(s.x1)*n,t-14);i.style.left=`${Math.round(o)}px`,i.style.width=`${Math.round(p-o)}px`,i.style.top=`${Math.round(Number(s.y0)*n)}px`;const u=i.offsetHeight,l=Math.max(0,Number(s.y0)*n+u+16-Number(s.akhir)*n),c=ri*n,g=l>0?Math.ceil(Math.ceil(l/c)*c):0;a.style.setProperty("--up-x",`${g}px`)}function ui(a){const t=a.querySelector(".up-zona-isi");if(!t||!a.clientHeight)return;let n=1;a.style.setProperty("--up-f","1"),a.classList.remove("up-sesak");let i=0;for(;t.scrollHeight>a.clientHeight+2&&n>.7&&i++<12;)n=Math.max(.7,n-.05),a.style.setProperty("--up-f",n.toFixed(2));t.scrollHeight>a.clientHeight+2&&a.classList.add("up-sesak")}function li(a,t){if(!a.gerak)return null;const n=t==="kain"?[e("div",{class:"up-pr-kain up-tunda","data-gbr":"kain"})]:t==="gunungan"?[e("div",{class:"up-pr-latar up-tunda","data-gbr":"kain"}),e("div",{class:"up-pr-gun up-tunda","data-gbr":"gunungan"})]:[e("div",{class:"up-pr-kertas"})];return e("div",{class:`up-trans up-trans-${t}`,"aria-hidden":"true"},...n)}function qt(a,t){const n=[...a.querySelectorAll(".up-trans")];if(!n.length)return;const i=[],s=u=>{u.classList.contains("up-jalan")||(u.classList.add("up-jalan"),u.closest(".up-adegan")?.classList.add("up-tiba"),i.push(window.setTimeout(()=>u.hidden=!0,1700)))};if(t.padaBersih(()=>i.forEach(u=>window.clearTimeout(u))),typeof IntersectionObserver!="function"){n.forEach(s);return}const r=u=>{for(const l of u){if(!l.isIntersecting)continue;o.unobserve(l.target);const c=l.target;[...c.querySelectorAll(".up-tunda:not(.up-muat)")].length?window.setTimeout(()=>s(c),160):s(c)}},o=new IntersectionObserver(r,{root:ta(t.opsi).akarPengamat,threshold:.35}),p=new IntersectionObserver(u=>{for(const l of u){if(!l.isIntersecting)continue;p.unobserve(l.target);const c=l.target.closest(".up-trans");c&&s(c)}},{root:ta(t.opsi).akarPengamat,threshold:.9});for(const u of n){const l=u.classList.contains("up-trans-gunungan")?u.querySelector(".up-pr-gun"):null;l?p.observe(l):o.observe(u)}t.padaBersih(()=>{o.disconnect(),p.disconnect()})}const kn=new WeakMap;function ea(a,t,n,i,s,r,...o){const p=e("button",{type:"button",class:`up-benda ${n}`,"aria-label":i[a.bahasa],"aria-pressed":"false","data-benda":t},...o);if(a.editor)return p.setAttribute("tabindex","-1"),p;const u=kn.get(a.opsi)??new Set;kn.set(a.opsi,u);const l=r&&!u.has(t)?e("span",{class:"up-ajak","aria-hidden":"true"},e("i",{class:"up-ajak-titik gk-loop gk-denyut"}),e("span",{},r[a.bahasa])):null;l&&p.append(l);let c=0;return p.addEventListener("click",()=>{u.add(t),l?.remove(),p.closest(".up-adegan")?.querySelectorAll(`[data-benda="${t}"] .up-ajak`).forEach(g=>g.remove()),s.nyala&&p.setAttribute("aria-pressed",String(p.classList.toggle(s.nyala))),s.main&&(p.classList.remove(s.main),p.offsetWidth,p.classList.add(s.main),window.clearTimeout(c),c=window.setTimeout(()=>p.classList.remove(s.main),s.lamaMain??1600))}),a.padaBersih(()=>window.clearTimeout(c)),p}function et(a,t,n,i){if(t.editor)return;a.querySelector(".up-lb")?.remove();const{atas:s,layar:r}=t.gulir(),o=e("button",{type:"button",class:"up-lb-tutup","aria-label":i},"×"),p=e("div",{class:"up-lb",role:"dialog","aria-modal":"true","aria-label":i,style:`top:${Math.max(0,Math.round(s))}px;height:${Math.round(r)}px`},e("div",{class:"up-lb-isi"},n),o),u=ta(t.opsi),l=u.posisi(),c=()=>{p.remove(),u.sasaran.removeEventListener("scroll",g),document.removeEventListener("keydown",d)},g=()=>{Math.abs(u.posisi()-l)>40&&c()},d=m=>{m.key==="Escape"&&c()};p.addEventListener("click",c),u.sasaran.addEventListener("scroll",g,{passive:!0}),document.addEventListener("keydown",d),t.padaBersih(c),a.append(p),o.focus({preventScroll:!0})}function Ga(a,t,n=!1){return["ki","ka"].map(i=>{const[s,r,o,p]=t[i],u=(l,c)=>`${(l/c*100).toFixed(3)}%`;return e("i",{class:`up-depan up-depan-${i} ${n?"up-segera":"up-tunda"}`,"data-gbr":`depan-${a}-${i}`,"aria-hidden":"true",style:`left:${u(s,ca)};top:${u(r,$t)};width:${u(o-s,ca)};height:${u(p-r,$t)}`})})}const bn=7;function Wt(a,t,n,i={}){const s=Math.min(bn,i.paralaks??bn);if(!t.gerak||typeof IntersectionObserver!="function")return;const r=[...a.querySelectorAll(".up-adegan, .up-sampul")].filter(d=>d.querySelector(".up-depan"));if(!r.length)return;const o=ta(t.opsi),p=new WeakSet,u=typeof Element<"u"&&typeof Element.prototype.animate=="function",l=d=>{if(p.has(d)||!u)return;p.add(d);const m=d.querySelector(".up-trans")?950:0,k="cubic-bezier(.2,.7,.2,1)";d.querySelectorAll(".up-depan").forEach((w,y)=>{const v=w.dataset.masuk==="atas"?"translate3d(0,-28px,0) scale(1.04)":"translate3d(0,34px,0) scale(1.04)";w.animate([{transform:v},{transform:"none"}],{duration:1300,delay:m+200+y*160,easing:k,fill:"backwards"})})},c=d=>{for(const m of d){const k=m.target;m.isIntersecting?(k.classList.add("up-hidup"),(m.intersectionRatio>=.25||m.intersectionRect.height>La(o)*.25)&&l(k)):k.classList.remove("up-hidup")}},g=new IntersectionObserver(c,{root:o.akarPengamat,threshold:[0,.25]});for(const d of r)g.observe(d);if(t.padaBersih(()=>g.disconnect()),n){a.classList.add("up-hemat");return}for(const d of r)d.querySelectorAll(".up-depan").forEach(m=>m.classList.add("gk-loop","gk-goyang"));for(const d of r)d.classList.contains("up-sampul")||Oe(d,d.querySelectorAll(".up-depan"),s)}const ga={sampul:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"gunung",kotak:[-30,440,602,848.2],z:.12,gerak:"kabut",poros:"50% 50%"},{nama:"sawah",kotak:[-130,470,700,898.8],z:.28,gerak:"sawah",poros:"50% 50%"},{nama:"candi-ki",kotak:[-40,330,190,1462.6],z:.45,gerak:"napas-a",poros:"100% 100%"},{nama:"candi-ka",kotak:[400,330,612,1464.3],z:.46,gerak:"napas-b",poros:"0 100%"},{nama:"lantai",kotak:[-100,850,672,1102.3],z:.55,gerak:"napas-c",poros:"50% 50%"},{nama:"wanita",kotak:[81.8,600.2,277.8,1004.1],z:.68,gerak:"kibar",poros:"60% 100%"},{nama:"pria",kotak:[252.9,587.9,382.1,1001.4],z:.7,gerak:"tegak",poros:"50% 100%"},{nama:"kamboja-ki",kotak:[-40,668.7,170,1050],z:.85,gerak:"ayun-a",poros:"0 100%"},{nama:"kamboja-ka",kotak:[410,631.1,600,1050],z:.86,gerak:"ayun-b",poros:"100% 100%"},{nama:"bingkai-ki",kotak:[-70,598.5,210,1090],z:.96,gerak:"daun",poros:"0 100%"},{nama:"bingkai-ka",kotak:[350,625.7,630,1100],z:1,gerak:"daun",poros:"100% 100%"}],pembuka:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"meru",kotak:[28.6,486.5,543.4,920.9],z:.2,gerak:"kabut",poros:"50% 50%"},{nama:"tembok",kotak:[-22.9,560.4,594.9,940.9],z:.42,gerak:"napas-a",poros:"50% 50%"},{nama:"pelinggih-ki",kotak:[-4,736.6,121.9,960],z:.6,gerak:"napas-b",poros:"50% 100%"},{nama:"pelinggih-ka",kotak:[410,596.6,588,989.8],z:.62,gerak:"tedung",poros:"60% 100%"},{nama:"lantai",kotak:[-34.3,903.9,606.3,1175.9],z:.75,gerak:"napas-c",poros:"50% 50%"},{nama:"kamboja",kotak:[-26,506.9,211.7,914.4],z:.9,gerak:"ayun-a",poros:"0 50%"},{nama:"penjor",kotak:[465.3,481.4,682,1454.8],z:.95,gerak:"ayun-b",poros:"80% 0"}],acara:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"desa",kotak:[-17.2,479.5,589.2,886.1],z:.18,gerak:"kabut",poros:"50% 50%"},{nama:"bale",kotak:[75.7,520.4,498.6,895.1],z:.42,gerak:"napas-a",poros:"50% 50%"},{nama:"depan",kotak:[-11.4,522.4,583.4,1200.9],z:.66,gerak:"napas-c",poros:"50% 50%"},{nama:"penjor-ki",kotak:[-26,501.7,175.5,1414.8],z:.8,gerak:"ayun-a",poros:"20% 100%"},{nama:"penjor-ka",kotak:[394.4,501.7,598,1414.8],z:.82,gerak:"ayun-b",poros:"80% 100%"}],mempelai:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"gunung",kotak:[-60,470,640,922.1],z:.12,gerak:"kabut",poros:"50% 50%",berkas:"sampul-gunung-lebar"},{nama:"sawah",kotak:[-200,560,780,1066.3],z:.28,gerak:"sawah",poros:"50% 50%",berkas:"sampul-sawah"},{nama:"pasangan",kotak:[50,471.3,522,1010],z:.6,gerak:"tegak",poros:"50% 100%"},{nama:"kamboja-ki",kotak:[-50,696.9,150,1060],z:.85,gerak:"ayun-a",poros:"0 100%",berkas:"sampul-kamboja-ki"},{nama:"kamboja-ka",kotak:[420,663.1,600,1060],z:.86,gerak:"ayun-b",poros:"100% 100%",berkas:"sampul-kamboja-ka"}],wanita:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"sawah",kotak:[-195,520,795,1031.5],z:.2,gerak:"sawah",poros:"50% 50%",berkas:"sampul-sawah"},{nama:"candi-ki",kotak:[-70,470,110,1356.4],z:.35,gerak:"napas-a",poros:"100% 100%",berkas:"sampul-candi-ki"},{nama:"candi-ka",kotak:[460,470,626,1358.2],z:.36,gerak:"napas-b",poros:"0 100%",berkas:"sampul-candi-ka"},{nama:"wanita",kotak:[140,397.4,440,1024],z:.6,gerak:"tegak",poros:"50% 100%"},{nama:"kamboja",kotak:[-40,715,150,1060],z:.85,gerak:"ayun-a",poros:"0 100%",berkas:"sampul-kamboja-ki"}],pria:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"meru",kotak:[-20,480,592,996.4],z:.2,gerak:"kabut",poros:"50% 50%",berkas:"pembuka-meru"},{nama:"tembok",kotak:[-40,640,612,1041.6],z:.4,gerak:"napas-a",poros:"50% 50%",berkas:"pembuka-tembok"},{nama:"pria",kotak:[110,438.6,490,1024],z:.6,gerak:"tegak",poros:"50% 100%"},{nama:"kamboja",kotak:[400,641.1,590,1060],z:.85,gerak:"ayun-b",poros:"100% 100%",berkas:"sampul-kamboja-ka"}],kisah:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"gunung",kotak:[-80,440,680,930.8],z:.12,gerak:"kabut",poros:"50% 50%",berkas:"sampul-gunung-lebar"},{nama:"sawah",kotak:[-100,520,700,933.3],z:.25,gerak:"sawah",poros:"50% 50%",berkas:"sampul-sawah"},{nama:"pematang",kotak:[-230,679.3,810,1030],z:.45,gerak:"napas-c",poros:"50% 50%"},{nama:"skuter",kotak:[300,600.5,600,1e3],z:.6,gerak:"napas-a",poros:"50% 100%"},{nama:"kamboja",kotak:[-50,743.2,130,1070],z:.85,gerak:"ayun-a",poros:"0 100%",berkas:"sampul-kamboja-ki"}],galeri:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"meru",kotak:[40,690,540,1111.9],z:.2,gerak:"kabut",poros:"50% 50%",berkas:"pembuka-meru"},{nama:"candi-ki",kotak:[-30,700,120,1438.6],z:.4,gerak:"napas-a",poros:"100% 100%",berkas:"sampul-candi-ki"},{nama:"candi-ka",kotak:[450,700,590,1449.1],z:.41,gerak:"napas-b",poros:"0 100%",berkas:"sampul-candi-ka"},{nama:"kamboja-ki",kotak:[-30,741.3,140,1050],z:.85,gerak:"ayun-a",poros:"0 100%",berkas:"sampul-kamboja-ki"},{nama:"kamboja-ka",kotak:[430,697.2,590,1050],z:.86,gerak:"ayun-b",poros:"100% 100%",berkas:"sampul-kamboja-ka"}],rsvp:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"desa",kotak:[-20,640,592,1050.4],z:.18,gerak:"kabut",poros:"50% 50%",berkas:"acara-desa"},{nama:"tembok",kotak:[-30,760,602,1149.2],z:.4,gerak:"napas-a",poros:"50% 50%",berkas:"pembuka-tembok"},{nama:"penjor-ki",kotak:[-30,640,160,1501.2],z:.8,gerak:"ayun-a",poros:"20% 100%",berkas:"acara-penjor-ki"},{nama:"penjor-ka",kotak:[412,640,602,1491.9],z:.82,gerak:"ayun-b",poros:"80% 100%",berkas:"acara-penjor-ka"}],hadiah:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"gunung",kotak:[-40,450,612,871.1],z:.12,gerak:"kabut",poros:"50% 50%",berkas:"sampul-gunung-lebar"},{nama:"sawah",kotak:[-200,560,780,1066.3],z:.25,gerak:"sawah",poros:"50% 50%",berkas:"sampul-sawah"},{nama:"meja",kotak:[180,422.1,600,1e3],z:.6,gerak:"napas-c",poros:"50% 50%"},{nama:"bingkai",kotak:[-80,623.6,180,1080],z:.95,gerak:"daun",poros:"0 100%",berkas:"sampul-bingkai-ki"}],penutup:[{nama:"langit",kotak:[-26,-18,598,1042],z:0,gerak:"awan",poros:"50% 50%"},{nama:"candi-ki",kotak:[-30,380,200,1512.6],z:.45,gerak:"napas-a",poros:"100% 100%",berkas:"sampul-candi-ki"},{nama:"candi-ka",kotak:[372,380,584,1514.3],z:.46,gerak:"napas-b",poros:"0 100%",berkas:"sampul-candi-ka"},{nama:"lantai",kotak:[-100,860,672,1112.3],z:.55,gerak:"napas-c",poros:"50% 50%",berkas:"sampul-lantai"},{nama:"bingkai",kotak:[360,649.6,620,1090],z:.95,gerak:"daun",poros:"100% 100%",berkas:"sampul-bingkai-ka"}]},Wn={wanita:{namaPanggilan:"Sekar",namaLengkap:"Sekar Ayu Pramesti",namaAyah:"Bapak Hartono Wiryodiningrat",namaIbu:"Ibu Retno Kusumaningsih"},pria:{namaPanggilan:"Bagas",namaLengkap:"Raden Bagas Adiwiguna",namaAyah:"Bapak Haryo Adiwiguna",namaIbu:"Ibu Sumarni Adiwiguna"},tanggal:"2027-02-20",acara:[{tempat:"Pendapa Ndalem Wiryodiningratan",alamat:"Kampung Kadipaten, Kraton, Yogyakarta",urlPeta:"https://maps.google.com/?q=Kadipaten+Kraton+Yogyakarta",jamMulai:"08:00"},{tempat:"Ndalem Joyokusuman",alamat:"Jl. Rotowijayan, Kraton, Yogyakarta",urlPeta:"https://maps.google.com/?q=Rotowijayan+Yogyakarta",jamMulai:"19:00"}],cerita:{judul:{id:"Lakon Kami",en:"Our Tale"},babak:{id:[{kapan:"2019",judul:"Bertemu di pendapa",teks:"Kami pertama bertemu saat latihan karawitan di pendapa kampus: Sekar di kendang, Bagas di saron."},{kapan:"Juli 2026",judul:"Nontoni dan lamaran",teks:"Keluarga Bagas datang ke Ndalem Wiryodiningratan untuk meminang Sekar."}],en:[{kapan:"2019",judul:"Meeting at the pendapa",teks:"We first met at a gamelan rehearsal in the campus pendapa: Sekar on the kendang, Bagas on the saron."},{kapan:"July 2026",judul:"The proposal",teks:"Bagas’s family came to the Wiryodiningrat home to ask for Sekar’s hand."}]}},atasNama:"Sekar Ayu Pramesti"},ci={wanita:{namaPanggilan:"Ayu",namaLengkap:"Ni Luh Putu Ayu Saraswati",namaAyah:"I Made Sudarsana",namaIbu:"Ni Nyoman Sukerti"},pria:{namaPanggilan:"Wira",namaLengkap:"I Gede Wira Adnyana",namaAyah:"I Ketut Arsana",namaIbu:"Ni Wayan Rai Sumiati"},tanggal:"2027-05-15",acara:[{nama:{id:"Upacara Pawiwahan",en:"Wedding Ceremony"},tempat:"Griya Sekar Kamboja",alamat:"Banjar Kelod, Peliatan, Ubud, Gianyar",urlPeta:"https://maps.google.com/?q=Peliatan+Ubud+Gianyar",jamMulai:"09:00",zona:"WITA"},{nama:{id:"Resepsi",en:"Reception"},tempat:"Wantilan Sari Senja",alamat:"Jl. Raya Mas, Ubud, Gianyar",urlPeta:"https://maps.google.com/?q=Mas+Ubud+Gianyar",jamMulai:"18:30",zona:"WITA"}],cerita:{judul:{id:"Perjalanan Kami",en:"Our Journey"},babak:{id:[{kapan:"2020",judul:"Bertemu di pematang",teks:"Kami bertemu saat sama-sama memotret sawah berundak di Ubud: Ayu dengan kameranya, Wira dengan skuter tuanya."},{kapan:"Mei 2026",judul:"Lamaran keluarga",teks:"Keluarga Wira datang ke rumah Ayu untuk meminang secara adat."}],en:[{kapan:"2020",judul:"Meeting on the rice terraces",teks:"We met while photographing the rice terraces of Ubud: Ayu with her camera, Wira with his old scooter."},{kapan:"May 2026",judul:"The family proposal",teks:"Wira’s family came to Ayu’s home to ask for her hand in the traditional way."}]}},atasNama:"Ni Luh Putu Ayu Saraswati",teks:{ayat:{teks:"Dua hati yang dipertemukan, kini melangkah bersama menuju satu rumah yang sama.",sumber:""},salam:"Salam sejahtera untuk kita semua",salamTutup:"Hormat kami yang berbahagia",pengantar:{id:"Dengan penuh rasa syukur, kami bermaksud menyelenggarakan pawiwahan putra-putri kami.",en:"With grateful hearts, we joyfully invite you to the wedding of our children."}}},gi={wanita:{namaPanggilan:"Nadia",namaLengkap:"Nadia Khairunnisa",namaAyah:"Bapak H. Ahmad Syarifudin",namaIbu:"Ibu Hj. Siti Rahmawati"},pria:{namaPanggilan:"Fikri",namaLengkap:"Muhammad Fikri Ramadhan",namaAyah:"Bapak Dedi Kurniawan",namaIbu:"Ibu Lilis Suryani"},tanggal:"2027-04-17",acara:[{tempat:"Masjid Bustanul Ulfah",alamat:"Jl. Kebun Mawar No. 12, Ciawi, Bogor",urlPeta:"https://maps.google.com/?q=Ciawi+Bogor",jamMulai:"08:00"},{tempat:"Gedung Taman Kenanga",alamat:"Jl. Bukit Melati No. 8, Tajur, Bogor",urlPeta:"https://maps.google.com/?q=Tajur+Bogor",jamMulai:"11:00"}],cerita:{judul:{id:"Kisah Kami",en:"Our Story"},babak:{id:[{kapan:"2019",judul:"Bertemu di pameran bunga",teks:"Kami pertama bertemu saat sama-sama menjadi relawan pameran bunga di Bogor: Nadia merangkai mawar, Fikri mengangkat pot."},{kapan:"Agustus 2026",judul:"Lamaran",teks:"Keluarga Fikri datang ke rumah Nadia untuk meminang, ditemani hujan sore khas Bogor."}],en:[{kapan:"2019",judul:"Meeting at a flower show",teks:"We first met as volunteers at a flower show in Bogor: Nadia arranging roses, Fikri carrying the pots."},{kapan:"August 2026",judul:"The proposal",teks:"Fikri’s family came to Nadia’s home to ask for her hand, on a rainy Bogor afternoon."}]}},atasNama:"Nadia Khairunnisa"},O=Te;function hn(a,t,n){const i={...a};for(const s of["namaPanggilan","namaLengkap","namaAyah","namaIbu"])n[s]!==void 0&&a[s]===t[s]&&(i[s]=n[s]);return i}function di(a,t){const n=a.bagian.cerita.isi.babak,i=O.bagian.cerita.isi.babak;return n.length!==i.length?!1:n.every((s,r)=>s.judul===N(i[r].judul,t)&&s.teks===N(i[r].teks,t)&&(s.kapan??"")===N(i[r].kapan??"",t))}function mi(a){return a.bagianDiganti.includes("nama")?!1:["wanita","pria"].every(t=>{const n=a.pasangan[t],i=O.pasangan[t];return n.namaPanggilan===i.namaPanggilan&&(!n.namaLengkap||n.namaLengkap===i.namaLengkap)})}function it(a,t,n){if(!mi(a))return a;const i=hn(a.pasangan.wanita,O.pasangan.wanita,n.wanita),s=hn(a.pasangan.pria,O.pasangan.pria,n.pria),r=a.bagian.acara.isi.daftar.map((v,M)=>{const P=O.bagian.acara.isi.daftar[M],T=n.acara[M];if(!P||!T)return v;const D={...v};return v.tanggal===ct&&(D.tanggal=n.tanggal),T.tempat&&v.tempat===P.tempat&&(D.tempat=T.tempat),T.alamat&&v.alamat===P.alamat&&(D.alamat=T.alamat),T.urlPeta&&v.urlPeta===P.urlPeta&&(D.urlPeta=T.urlPeta),T.jamMulai&&v.jamMulai===P.jamMulai&&v.tanggal===ct&&(D.jamMulai=T.jamMulai),T.nama&&(v.nama===N(P.nama,t)||P.id==="akad"&&v.nama===N(Pe,t))&&(D.nama=T.nama[t]),T.zona&&v.zona===P.zona&&v.tanggal===ct&&(D.zona=T.zona),D}),o=di(a,t),p=a.bagian.cerita.isi.judul===N(O.bagian.cerita.isi.judul,t),u=n.teks,l=a.bagian,c=u&&l.ayat.isi.teks===N(O.bagian.ayat.isi.teks,t)&&l.ayat.isi.sumber===N(O.bagian.ayat.isi.sumber,t)?{teks:N(u.ayat.teks,t),sumber:u.ayat.sumber}:null,g=u&&l.mempelai.isi.salam===N(O.bagian.mempelai.isi.salam,t)?N(u.salam,t):null,d=[O.bagian.mempelai.isi.pengantar,Fe].some(v=>l.mempelai.isi.pengantar===N(v,t)),m=u&&d&&l.mempelai.isi.pengantar!==u.pengantar[t]?u.pengantar[t]:null,k=u&&l.penutup.isi.salam===N(O.bagian.penutup.isi.salam,t)?N(u.salamTutup,t):null,w=a.bagian.amplop.isi.rekening.map((v,M)=>v.atasNama===O.bagian.amplop.isi.rekening[M]?.atasNama?{...v,atasNama:n.atasNama}:v);return i.namaPanggilan!==a.pasangan.wanita.namaPanggilan||i.namaLengkap!==a.pasangan.wanita.namaLengkap||i.namaAyah!==a.pasangan.wanita.namaAyah||i.namaIbu!==a.pasangan.wanita.namaIbu||s.namaPanggilan!==a.pasangan.pria.namaPanggilan||s.namaLengkap!==a.pasangan.pria.namaLengkap||s.namaAyah!==a.pasangan.pria.namaAyah||s.namaIbu!==a.pasangan.pria.namaIbu||r.some((v,M)=>v!==a.bagian.acara.isi.daftar[M])||o||p||w.some((v,M)=>v!==a.bagian.amplop.isi.rekening[M])||!!(c||g||m||k)?{...a,pasangan:{wanita:i,pria:s},bagian:{...a.bagian,acara:{...a.bagian.acara,isi:{...a.bagian.acara.isi,daftar:r}},cerita:{...a.bagian.cerita,isi:{...a.bagian.cerita.isi,judul:p?n.cerita.judul[t]:a.bagian.cerita.isi.judul,babak:o?n.cerita.babak[t].map(v=>({...v})):a.bagian.cerita.isi.babak}},amplop:{...a.bagian.amplop,isi:{...a.bagian.amplop.isi,rekening:w}},ayat:c?{...l.ayat,isi:{...l.ayat.isi,...c}}:l.ayat,mempelai:g||m?{...l.mempelai,isi:{...l.mempelai.isi,...g?{salam:g}:{},...m?{pengantar:m}:{}}}:l.mempelai,penutup:k?{...l.penutup,isi:{...l.penutup.isi,salam:k}}:l.penutup}}:a}const fn=572,$n=1024,ki="cubic-bezier(.22,.61,.36,1)",bi={awan:{lama:8,dari:"translate:0 0",ke:"translate:-16px 0"},kabut:{lama:7.6,dari:"translate:0 0",ke:"translate:8px -2px"},sawah:{lama:7,dari:"translate:0 0",ke:"translate:-5px 1.5px"},"napas-a":{lama:6.8,dari:"translate:0 0",ke:"translate:-1.5px -2px"},"napas-b":{lama:7.4,dari:"translate:0 0",ke:"translate:1.5px -2px"},"napas-c":{lama:6.4,dari:"translate:0 0",ke:"translate:0 2px"},kibar:{lama:6.2,dari:"rotate:-.5deg",ke:"rotate:.9deg"},"kibar-b":{lama:6.9,dari:"rotate:.5deg",ke:"rotate:-.9deg"},tegak:{lama:7.6,dari:"rotate:.3deg",ke:"rotate:-.6deg"},"ayun-a":{lama:6.3,dari:"rotate:-1.1deg",ke:"rotate:1.3deg"},"ayun-b":{lama:6.8,dari:"rotate:1.1deg",ke:"rotate:-1.3deg"},daun:{lama:7.2,dari:"rotate:-.6deg",ke:"rotate:.8deg"},tedung:{lama:6,dari:"rotate:-1deg",ke:"rotate:1deg"}},Ca=(a,t)=>`${(a/t*100).toFixed(3)}%`;function Jn(a,t,n){return e("div",{class:`lp-panggung gu-lewati lp-a-${a}`,"data-lapis-adegan":a,"aria-hidden":"true"},...t.map((i,s)=>{const[r,o,p,u]=i.kotak;return e("div",{class:`lp lp-${a}-${i.nama}`,"data-lapis":i.nama,"data-z":String(i.z),style:`left:${Ca(r,fn)};top:${Ca(o,$n)};width:${Ca(p-r,fn)};height:${Ca(u-o,$n)};z-index:${s+1}`},e("i",{class:`lp-g ${n?"up-segera":"up-tunda"} gk-loop lp-h-${i.gerak}`,"data-gbr":`lapis/${i.berkas??`${a}-${i.nama}`}`,style:`transform-origin:${i.poros}`}))}))}function hi(a){return Math.round(240*(.42-a)*(a>.42?1.6:1))/10}function xn(a){return Math.round(40+220*a*a)/10}function gt(a,t,n,i){const s=a,r=n.map(p=>{const u=`${s} .lp-${t}-${p.nama}`;if(i==="sampul")return`${u}{translate:calc(var(--lp-mx,0) * ${xn(p.z)}px) calc(var(--lp-my,0) * ${(xn(p.z)*.6).toFixed(1)}px)}`;const l=hi(p.z);return`@keyframes lp-g-${t}-${p.nama}{from{translate:0 ${-l}px}to{translate:0 ${l}px}}`}).join(`
`),o=i==="isi"?`
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${s}.lp-gulir .lp-a-${t}{view-timeline:--lpv-${t} block}
${n.map(p=>`${s}.lp-gulir .lp-${t}-${p.nama}{animation:lp-g-${t}-${p.nama} linear both;animation-timeline:--lpv-${t};animation-range:cover}`).join(`
`)}
}}`:"";return`${r}
${o}`}function fi(a){const t=a;return`
${t} .lp-panggung{position:absolute;inset:0;overflow:hidden;pointer-events:none}
${t} .lp{position:absolute;display:block}
${t} .lp-g{position:absolute;inset:0;display:block;background-repeat:no-repeat;background-size:100% 100%}
${Object.entries(bi).map(([n,i])=>`@keyframes lp-h-${n}{from{${i.dari}}to{${i.ke}}}
${t} .lp-h-${n}{animation-name:lp-h-${n};animation-duration:${i.lama}s;animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}`).join(`
`)}
${t}.up-hemat .lp-g{animation-name:none}
@media (prefers-reduced-motion:reduce){${t} .lp,${t} .lp-g{animation:none!important;translate:none!important}}`}const $i=()=>typeof Element<"u"&&typeof Element.prototype.animate=="function";function dt(a,t){if(!$i())return[];const n=[];return a.querySelectorAll(".lp").forEach((i,s)=>{const r=Number(i.dataset.z??0),o=Math.round(10+46*r),p=950+Math.round(200*r);try{n.push(i.animate([{opacity:r>0?0:1,transform:`translate3d(0,${o}px,0) scale(${(1+.04*r).toFixed(3)})`},{opacity:1,offset:.55},{opacity:1,transform:"none"}],{duration:p,delay:t+s*120,easing:ki,fill:"backwards"}))}catch{}}),n}function xi(a,t,n,i=.18){const s=[...a.querySelectorAll(".lp-panggung")];if(!s.length||!t.gerak||typeof IntersectionObserver!="function")return;const r=s.filter(k=>k.closest(".up-sampul")),o=s.filter(k=>!k.closest(".up-sampul"));n||a.classList.add("lp-gulir");const p=ta(t.opsi),u=new WeakSet,l=[];for(const k of r)l.push(...dt(k,80));const c=new Set;if(a.querySelector(".up-sampul")){const k=La(p);for(const w of o){const y=w.getBoundingClientRect();(!k||y.top<k)&&c.add(w)}}const d=new IntersectionObserver(k=>{for(const w of k){const y=w.target;!w.isIntersecting||u.has(y)||c.has(y)||(w.intersectionRatio>=.25||w.intersectionRect.height>La(p)*.25)&&(u.add(y),dt(y,0))}},{root:p.akarPengamat,threshold:[0,.25]});for(const k of o)d.observe(k);if(t.padaBersih(()=>d.disconnect()),typeof MutationObserver=="function"&&(c.size||r.length)){const k=new MutationObserver(()=>{if(!a.classList.contains("up-membuka"))return;k.disconnect();const w=Date.now(),y=Number(a.closest("[data-ritual]")?.getAttribute("data-ritual")??a.getAttribute("data-ritual")??2800)||2800;window.setTimeout(()=>{for(const M of l)M.cancel();m();const v=Date.now()-w;for(const M of c)u.add(M),dt(M,Math.max(0,Math.round(y*i)-v))},48)});k.observe(a,{attributes:!0,attributeFilter:["class"]}),t.padaBersih(()=>k.disconnect())}let m=()=>{};if(!n)for(const k of r)m=yi(k,t)}function yi(a,t){const n=a.closest(".up-sampul");if(!n||typeof window.requestAnimationFrame!="function")return()=>{};let i=0,s=0,r=0,o=0,p=0;const u=()=>{r+=(i-r)*.08,o+=(s-o)*.08,a.style.setProperty("--lp-mx",r.toFixed(3)),a.style.setProperty("--lp-my",o.toFixed(3)),p=Math.abs(i-r)+Math.abs(s-o)>.002?window.requestAnimationFrame(u):0},l=(k,w)=>{i=Math.max(-1,Math.min(1,k)),s=Math.max(-1,Math.min(1,w)),p||(p=window.requestAnimationFrame(u))},c=k=>{const w=n.getBoundingClientRect();w.width&&l((k.clientX-w.left)/w.width*2-1,(k.clientY-w.top)/w.height*2-1)},g=()=>l(0,0),d=k=>{k.gamma==null||k.beta==null||l(k.gamma/25,(k.beta-45)/30)};n.addEventListener("pointermove",c,{passive:!0}),n.addEventListener("pointerleave",g,{passive:!0}),window.addEventListener("deviceorientation",d,{passive:!0});const m=()=>{n.removeEventListener("pointermove",c),n.removeEventListener("pointerleave",g),window.removeEventListener("deviceorientation",d),p&&window.cancelAnimationFrame(p),p=0};return t.padaBersih(m),m}const Yn="unggulan-pendopo",Vn="upPendopo",yn="/",wi=["sampul","pembuka","mempelai","wanita","pria","acara","dalang","hadiah","penutup","galeri","rsvp","kain","gunungan","wayang-kiri","wayang-kanan","sambung-acara","sambung-penutup","badan/oval-wanita","badan/oval-pria",...["sampul","pembuka","acara","penutup"].flatMap(a=>[`depan-${a}-ki`,`depan-${a}-ka`])],vi=["foto-1-utama","foto-2-lebar","foto-3-tangan","foto-4-dekat","foto-5-jalan","foto-6-duduk","foto-7-wanita","foto-8-pria","foto-9-lentera","foto-10-payung"],Ta=a=>a.startsWith("foto-")?`${yn}contoh/unggulan-pendopo/${a}.jpg`:`${yn}tema/aset/unggulan-pendopo/${a}.webp`,Pa={pasangan:"foto-5-jalan",wanita:"foto-7-wanita",pria:"foto-8-pria",lebar:"foto-2-lebar","galeri-1":"foto-6-duduk","galeri-2":"foto-3-tangan","galeri-3":"foto-9-lentera","galeri-4":"foto-10-payung"},S={kertas:"#F6E5D7",kertas2:"#FBF2EA",tinta:"#4A2620",aksen:"#A35C4C",aksen2:"#7A3A2E",emas:"#B98A45",rose:"#D9A595"},Va={id:Yn,nama:"Pendopo",keluarga:"adat",deskripsi:"Dua belas lukisan pendapa Jawa dengan pengantin yang sama: tiap bagian satu adegan penuh layar, dibuka tirai batik dan gunungan.",palet:{kertas:S.kertas,kertas2:S.kertas2,tinta:S.tinta,aksen:S.aksen,aksen2:S.aksen2,lain:{emas:S.emas,rose:S.rose}},font:{script:"'Pinyon Script','Great Vibes','Snell Roundhand',cursive",serif:"'Cormorant Garamond','Playfair Display',Georgia,serif",sans:"'Jost','Plus Jakarta Sans','Helvetica Neue',Arial,sans-serif",urlStylesheet:null},pembuka:"tirai-gunungan",lapisanGerak:[],dukungTanpaFoto:!0,gaya:Object.fromEntries(fa.map(a=>[a,["adegan"]])),labelGaya:Object.fromEntries(fa.map(a=>[a,{adegan:"Adegan lukis pendopo"}])),kurasi:"tayang",pratinjau:"tema/pratinjau/unggulan-pendopo.jpg",paket:"basic"},U={pawiwahan:{id:"Pawiwahan",en:"The Wedding of"},pambuka:{id:"Pambuka",en:"Opening"},duaHati:{id:"Dua Hati",en:"Two Hearts"},ketuk:{id:"ketuk",en:"tap"},gong:{id:"Tabuh gong",en:"Strike the gong"},wayangKiri:{id:"Mainkan wayang Rama",en:"Play the Rama puppet"},wayangKanan:{id:"Mainkan wayang Sinta",en:"Play the Sinta puppet"},lampu:{id:"Nyalakan lampu teplok",en:"Light the oil lamp"},lihat:{id:"Lihat foto lebih besar",en:"View larger"},fotoSampul:{id:"Ketuk untuk memasang foto sampul (tampil di bingkai galeri)",en:"Tap to set the cover photo (shown in the gallery frame)"}},xt={sampul:[104,170,468,440],sampulBawah:[120,934,452,1018]},Ra={sampul:{ki:[0,686,255,1024],ka:[316,687,572,1024]},pembuka:{ki:[0,696,245,1024],ka:[357,697,572,1024]},acara:{ki:[0,636,265,1024],ka:[356,597,572,1024]},penutup:{ki:[0,686,205,1024],ka:[376,677,572,1024]}},Zn={acara:{x0:108,x1:464,y0:128,akhir:346,potong:200},penutup:{x0:104,x1:468,y0:104,akhir:336,potong:200}},wn=new WeakMap;function C(a){let t=wn.get(a);if(t)return t;const n=it(a.data,a.bahasa,Wn);if(n===a.data)t=a;else{const{wanita:i,pria:s}=n.pasangan;t={...a,data:n,wanita:i,pria:s,pasangan:n.bagian.mempelai.isi.urutan==="pria-dulu"?[s,i]:[i,s],acaraUtama:n.bagian.acara.isi.daftar[0]??null}}return wn.set(a,t),t}const x=(a,t=0)=>`${a} up-rv${t?` up-i${t}`:""}`.trim(),Jt=a=>na(a.acaraUtama?.tanggal??"",a.bahasa),ji=a=>!(a.opsi.langsungBuka??a.editor);function Qn(a){const t=a.data.bagian.sampul.isi.judul;return t===N("Undangan Pernikahan",a.bahasa)?U.pawiwahan[a.bahasa]:t}function zi(){return e("div",{class:"up-tirai","aria-hidden":"true"},e("div",{class:"up-kain up-kain-a up-segera","data-gbr":"kain"}),e("div",{class:"up-kain up-kain-b up-segera","data-gbr":"kain"}),e("div",{class:"up-cahaya"}),e("div",{class:"up-tr-gun up-segera","data-gbr":"gunungan"}))}function Ai(a){const t=C(a),n=t.data.bagian.sampul.isi,[i,s]=t.pasangan,r=Jt(t),[o,p]=nt(n.sapaanTamu),u=a.namaTamu({class:"up-sp-tamu"})??(p?e("p",{class:"up-sp-tamu"},p):null);return e("div",{class:"up-sampul"},e("div",{class:"up-sp-seni"},Oa("sampul","",!0),...Ga("sampul",Ra.sampul,!0),e("div",{class:"up-sp-kabut gk-loop gk-geser","aria-hidden":"true"}),Ft("kelopak",`${Yn}-sampul`,7,"up-ptk")),ya(xt.sampul,"up-z-sampul",e("p",{class:"up-kecil"},Qn(t)),a.paskan(e("p",{class:"up-sp-nama"},`${i.namaPanggilan} & ${s.namaPanggilan}`),34),r?e("p",{class:"up-sp-tgl"},`${r.hari} · ${r.tgl} ${r.bulan} ${r.tahun}`):null,e("p",{class:"up-kecil up-sp-sapa"},o),u),ya(xt.sampulBawah,"up-z-sampul up-z-bawah",a.tombolBuka(e("button",{type:"button",class:"up-sp-buka"},n.teksTombol))),zi())}function Mi(a){if(ji(a))return e("section",{class:"up-sek up-hero-kosong"});const t=C(a),[n,i]=t.pasangan,s=Jt(t),r=a.editor?e("div",{class:"up-sp-ketuk-foto","aria-label":U.fotoSampul[t.bahasa],...a.ketukFoto("sampul")}):null;return e("section",{class:"up-sek up-s-hero"},Hn("sampul","up-a-hero",...Ga("sampul",Ra.sampul),r,ya(xt.sampul,"up-z-sampul up-z-hero",e("p",{class:x("up-kecil")},Qn(t)),a.paskan(e("p",{class:x("up-sp-nama",1),...a.ketuk("nama")},`${n.namaPanggilan} & ${i.namaPanggilan}`),34),e("p",{class:x("up-sp-tgl",2),...a.ketuk("tanggal")},s?`${s.hari} · ${s.tgl} ${s.bulan} ${s.tahun}`:t.acaraUtama?.tanggal??""))))}function Bi(a){const t=a.data.bagian.ayat.isi;return e("section",{class:"up-sek up-s-ayat"},F("pembuka","up-a-pembuka","bawah",[e("p",{class:x("up-kecil",1)},U.pambuka[a.bahasa]),e("i",{class:"up-garis","aria-hidden":"true"}),e("div",{class:x("up-ayat",2),...a.atur("ayat")},e("blockquote",{},t.teks),t.sumber.trim()?e("p",{class:"up-kecil up-ayat-sumber"},t.sumber):null)],Ga("pembuka",Ra.pembuka)))}function Si(a,t){const n=[a.namaAyah.trim(),a.namaIbu.trim()].filter(Boolean).join(" & "),i=a.urutanAnak.trim();return[i&&n?`${i} ${t}`:i,n]}function st(a,t,n){if(!t)return null;if(t.jenis==="asli")return a.imgAsli(t,{class:`up-ft-img up-fa-${n}`});const i=Pa[t.nama];return i?a.tandaiFoto(e("i",{class:`up-ft-c up-tunda up-fc-${n}`,"data-gbr":i}),t):null}const Ei=[138,139,432,529],Li=2,Ha=(a,t)=>`${(a/t*100).toFixed(3)}%`,Ti=(()=>{const[a,t,n,i]=Ei,s=Li;return`left:${Ha(a-s,572)};top:${Ha(t-s,1024)};width:${Ha(n-a+2*s,572)};height:${Ha(i-t+2*s,1024)}`})();function Pi(a,t,n){const i=a.ketukFoto(n),s=st(a,t,n);return s?e("div",{class:"up-oval","data-cara":"lubang",style:Ti,...i},s):a.tambahFotoOrang(n==="wanita"?a.wanita:a.pria)?e("div",{class:"up-oval up-oval-kosong",...i},e("span",{},a.t("Tambah foto"))):null}function Fi(a,t){const n=t?a.wanita:a.pria,i=a.fotoBerdua();return a.fotoOrang(n)??(i&&i.sasaran===(t?"wanita":"pria")?i.info:null)}function vn(a,t,n,i){const[s,r]=Si(t,a.t("dari")),o=t.namaLengkap||t.namaPanggilan,p=(t.instagram??"").trim().replace(/^@+/,""),u=F(n?"wanita":"pria",`up-a-orang up-a-${n?"wanita":"pria"}`,"bawah",[e("p",{class:x("up-kecil")},a.t(n?"Mempelai wanita":"Mempelai pria")),e("p",{class:x(o.length>26?"up-nama up-nama-panjang":"up-nama",1),...a.ketuk("nama")},o),s||r?e("p",{class:x("up-ortu",2),...a.ketuk("nama")},s?e("b",{},s):null,r||null):null,p?e("p",{class:x("up-ig",3)},`@${p}`):null,i?e("p",{class:x("up-dan",4),"aria-hidden":"true"},"&"):null],[Pi(a,Fi(a,n),n?"wanita":"pria")]);if(u.querySelector('.up-oval[data-cara="lubang"]')){const l=u.querySelector(".up-seni > .up-gbr");l&&(l.dataset.gbr=`badan/oval-${n?"wanita":"pria"}`,l.classList.add("up-gbr-lubang"))}return u}function Di(a){const t=C(a),n=t.data.bagian.mempelai.isi,i=F("mempelai","up-a-mempelai","atas",[e("p",{class:x("up-kecil")},a.t("Mempelai")),e("h2",{class:x("up-judul",1)},U.duaHati[t.bahasa]),e("i",{class:"up-garis","aria-hidden":"true"}),n.salam?e("p",{class:x("up-p up-salam",2),...a.atur("salam")},n.salam):null,n.pengantar?e("p",{class:x("up-p",3)},n.pengantar):null]),[s,r]=t.pasangan;return e("section",{class:"up-sek up-s-mempelai"},q(a,i,"gunungan"),q(a,vn(a,s,s===t.wanita,!0),"pudar"),q(a,vn(a,r,r===t.wanita,!1),"pudar"))}function q(a,t,n){const i=li(a,n);return i&&(t.prepend(i),n==="pudar"&&t.classList.add("up-dgn-pudar")),t}function Ni(a,t){const n=a.href(t.urlPeta);return n?a.tautan(n,{class:"up-peta","data-uji":wa.tombolPeta},a.t("Buka Peta")):null}function Ki(a){const t=C(a),n=t.data.bagian.acara.isi.daftar,i=n.length>0&&n.every(c=>c.tanggal===n[0].tanggal),s=i?na(n[0].tanggal,t.bahasa):null,[r,o]=a.t2("Rangkaian|Acara"),p=n.map((c,g)=>{const d=na(c.tanggal,t.bahasa);return e("div",{class:x("up-acr",2+Math.min(g,2))},e("p",{class:"up-acr-nama"},c.nama),i?null:e("p",{class:"up-acr-tgl",...a.ketuk("tanggal")},d?d.panjang:c.tanggal),e("p",{class:"up-acr-jam"},_t(c)),e("div",{class:"up-acr-tempat",...a.ketuk("lokasi")},e("p",{class:"up-acr-nm"},c.tempat),c.alamat?e("p",{class:"up-acr-al"},c.alamat):null),Ni(a,c))}),u=ea(a,"gong","up-gong",U.gong,{main:"up-dipukul",lamaMain:1900},U.ketuk,e("i",{class:"up-gong-cahaya"}),e("i",{class:"up-riak"}),e("i",{class:"up-riak"}),e("i",{class:"up-riak"})),l=qn("acara","up-a-acara",Zn.acara,[e("p",{class:x("up-kecil",1)},a.t("Waktu & Tempat")),e("h2",{class:x("up-judul",1)},`${r} ${o}`),i?e("p",{class:x("up-acr-hari",2),...a.ketuk("tanggal")},s?s.panjang:n[0].tanggal):null,e("div",{class:"up-acr-daftar"},...p)],...Ga("acara",Ra.acara),u);return e("section",{class:"up-sek up-s-acara"},q(a,l,"kain"))}function Xn(a,t){const n=a.data.urutan.filter(s=>a.data.bagian[s]?.aktif),i=n.indexOf(t);return i>=0?n[i+1]??null:null}function Yt(a){return a.data.bagian.cerita.aktif&&(a.data.bagian.cerita.isi.babak.length>0||a.editor)}function ae(a){return[ea(a,"wayang","up-wayang up-wayang-kiri",U.wayangKiri,{main:"up-sabet",lamaMain:1500},U.ketuk,e("i",{class:"up-wy up-tunda","data-gbr":"wayang-kiri"})),ea(a,"wayang","up-wayang up-wayang-kanan",U.wayangKanan,{main:"up-sabet",lamaMain:1500},null,e("i",{class:"up-wy up-tunda","data-gbr":"wayang-kanan"}))]}function Ui(a,t){const n=C(a),i=()=>e("b",{},"00"),[s,r,o,p]=[i(),i(),i(),i()],u=Jt(n),l=Rt(n.acaraUtama),c=e("div",{class:x("up-hitung",2),role:"timer","data-uji":wa.hitungMundur,"data-target":n.acaraUtama?`${n.acaraUtama.tanggal}T${n.acaraUtama.jamMulai}`:"","aria-label":u?`${a.t("Hitung mundur ke")} ${u.tgl} ${u.bulan} ${u.tahun}`:a.t("Hitung mundur")},e("div",{},s,e("span",{},a.t("Hari"))),e("div",{},r,e("span",{},a.t("Jam"))),e("div",{},o,e("span",{},a.t("Menit"))),e("div",{},p,e("span",{},a.t("Detik")))),g=y=>(y<10?"0":"")+y,d=()=>{const y=l===null?0:Math.max(0,Math.floor((l-Date.now())/1e3));s.textContent=g(Math.floor(y/86400)),r.textContent=g(Math.floor(y%86400/3600)),o.textContent=g(Math.floor(y%3600/60)),p.textContent=g(y%60)};if(d(),l!==null){const y=setInterval(()=>c.isConnected?d():clearInterval(y),1e3);a.padaBersih(()=>clearInterval(y))}const m=[e("p",{class:x("up-kecil")},a.t("Hitung mundur")),e("h2",{class:x("up-judul",1)},n.data.bagian.hitungMundur.isi.judul),u?e("p",{class:x("up-hitung-tgl",1)},u.panjang):null,c],w=Yt(n)&&Xn(n,"hitungMundur")==="cerita"?e("div",{class:"up-adegan up-lembar-hitung up-a-dalang","data-adegan":"dalang-atas"},e("div",{class:"up-teks-isi"},...m)):F("dalang","up-a-dalang","atas",m,ae(a));return e("section",{class:"up-sek up-s-hitung"},q(a,w,"pudar"),Vt(a)==="hitungMundur"?Zt(a,t):null)}function Ii(a,t){if(!Yt(a))return null;const n=C(a),i=n.data.bagian.cerita.isi,s=i.babak.map((p,u)=>e("div",{class:x("up-babak",1+u%3)},e("i",{class:"up-babak-tanda","aria-hidden":"true"}),p.kapan?e("p",{class:"up-kecil"},p.kapan):null,e("h3",{},p.judul),e("p",{class:"up-p"},p.teks)));s.length||s.push(e("p",{class:"up-p"},a.t("Tulis cerita kalian di sini.")));const r=Xn(n,"hitungMundur")==="cerita"&&n.data.bagian.hitungMundur.aktif,o=F("dalang",`up-a-dalang up-a-cerita${r?" up-sambung":""}`,"atas",[e("p",{class:x("up-kecil")},a.t("Kisah")),e("h2",{class:x("up-judul",1)},i.judul),e("div",{class:"up-babak-wadah",...a.ketuk("cerita")},...s)],ae(a));return e("section",{class:"up-sek up-s-cerita"},r?o:q(a,o,"pudar"),Vt(a)==="cerita"?Zt(a,t):null)}const Oi=[[122,263,276,495],[364,228,458,347],[362,434,459,563]],Gi=[{gbr:"sampul",kelas:"up-pt-a"},{gbr:"mempelai",kelas:"up-pt-b"},{gbr:"penutup",kelas:"up-pt-c"}],Ri=3;function te(a){const t=a.data.bagian.galeri;if(!t.aktif)return{kisi:[],lebar:null};const n=[];t.isi.foto.forEach((s,r)=>{const o=a.foto(s);o&&(o.jenis==="asli"||Pa[o.nama])&&n.push({info:o,indeks:r})});let i=null;if(n.length&&n.every(s=>s.info.jenis==="contoh")){const[s,r]=a.pasangan;i={info:{jenis:"contoh",nama:"lebar",alt:`${s.namaPanggilan} & ${r.namaPanggilan}`},indeks:null}}else n.length>=Ri&&(i=n.pop()??null);return{kisi:n,lebar:i}}function Vt(a){return Yt(a)&&a.data.urutan.includes("cerita")?"cerita":a.data.bagian.hitungMundur.aktif&&a.data.urutan.includes("hitungMundur")?"hitungMundur":"galeri"}function ne(a,t,n,i){return s=>{if(a.editor||!t.akar)return;s.stopPropagation();const r=n.jenis==="asli"?e("img",{class:"up-lb-img",src:n.src,alt:n.alt}):e("div",{class:`up-lb-foto up-muat up-lbf-${i}`,"data-gbr":Pa[n.nama]??"",role:"img","aria-label":n.alt});et(t.akar,a,r,a.t("Tutup"))}}function Zt(a,t){const{lebar:n}=te(a);if(!n)return null;const i=st(a,n.info,"lebar");if(!i)return null;const s=a.ketukFoto("galeri",n.indeks??a.data.bagian.galeri.isi.foto.length),r=e("button",{type:"button",class:"up-lebar","aria-label":U.lihat[a.bahasa],...s},i);return r.addEventListener("click",ne(a,t,n.info,"lebar")),a.editor&&r.setAttribute("tabindex","-1"),e("div",{class:"up-penyela","data-cara":"latar"},e("div",{class:"up-lebar-wadah"},r))}function Qt(a){return Array.from({length:a},(t,n)=>n%3===0||n===a-1&&n%3===1?"l":"t")}function _i(a,t,n){if(!n.length)return null;const i=Qt(n.length),s=n.map((r,o)=>{const p=r.info.jenis==="contoh"?r.info.nama:"galeri",u=st(a,r.info,p),l=e("button",{type:"button",class:`up-kp up-kp-${i[o]} up-rv`,"aria-label":U.lihat[a.bahasa],...r.indeks===null?{}:a.ketukFoto("galeri",r.indeks)},u);return i[o]==="l"&&l.append(...ee.map(([c,g])=>e("i",{class:`up-kp-hias up-kp-hias-${g} up-tunda`,"data-gbr":c,"aria-hidden":"true"}))),l.addEventListener("click",ne(a,t,r.info,p)),a.editor&&l.setAttribute("tabindex","-1"),l});return e("div",{class:"up-kisi","data-cara":"ornamen","data-jumlah":String(n.length)},...s)}const ee=[["wayang-kiri","ki"],["wayang-kanan","ka"]];function Ci(a,t){const n=C(a),i=n.data.bagian.galeri.isi.foto,{kisi:s}=te(a),r=Oi.map((g,d)=>{const[m,k,w,y]=g,v=`left:${m}px;top:${k}px;width:${w-m}px;height:${y-k}px`,M=Gi[d],P=e("i",{class:`up-bf-lukis up-tunda ${M.kelas}`,"data-gbr":M.gbr}),T=e("button",{type:"button",class:"up-bf",style:v,"aria-label":U.lihat[n.bahasa],...a.ketukFoto("galeri",i.length)},P,e("i",{class:"up-bf-bayang","aria-hidden":"true"}));return T.addEventListener("click",D=>{a.editor||!t.akar||(D.stopPropagation(),et(t.akar,a,e("div",{class:"up-lb-lukis up-muat","data-gbr":M.gbr,role:"img","aria-label":U.lihat[n.bahasa]}),a.t("Tutup")))}),a.editor&&T.setAttribute("tabindex","-1"),T}),o=ea(a,"lampu","up-lampu",U.lampu,{nyala:"up-nyala"},U.ketuk,e("i",{class:"up-api"})),p=e("div",{class:"up-sinar","aria-hidden":"true"}),u=Hn("galeri","up-a-galeri",p,...r,o);o.addEventListener("click",()=>u.classList.toggle("up-terang",o.classList.contains("up-nyala")));const l=_i(a,t,s),c=a.editor&&!s.length?e("button",{type:"button",class:"up-gs-tambah",...a.ketukFoto("galeri",i.length)},a.t("Tambah foto")):null;return e("section",{class:"up-sek up-s-galeri"},e("h2",{class:"tu-sr"},a.t("Galeri")),Vt(a)==="galeri"?Zt(a,t):null,q(a,u,"gunungan"),l||c?e("div",{class:"up-galeri-bawah up-tunda","data-gbr":"kain"},l,c):null)}function Hi(a){const t="up-r",n=e("input",{type:"text",id:`${t}-nama`,name:"nama",autocomplete:"off",maxlength:"60",placeholder:a.t("Nama kamu")}),i=e("input",{type:"radio",name:`${t}-hadir`,value:"ya"}),s=e("input",{type:"radio",name:`${t}-hadir`,value:"tidak"}),r=e("input",{type:"number",id:`${t}-jml`,name:"jumlah","aria-label":a.t("Jumlah orang")}),o=e("button",{type:"button","aria-label":a.t("Kurangi")},"−"),p=e("button",{type:"button","aria-label":a.t("Tambah")},"+"),u=e("textarea",{id:`${t}-pesan`,name:"ucapan",rows:"3",maxlength:"500",placeholder:a.t("Tulis doa dan ucapan")}),l=e("button",{type:"submit",class:"up-kirim"},a.t("Kirim")),c=e("p",{class:"up-catat up-galat"}),g=e("p",{class:"up-catat","aria-live":"polite"}),d=e("div",{class:"up-f"},e("label",{for:`${t}-jml`},a.t("Jumlah orang")),e("div",{class:"up-step"},o,r,p)),m=e("form",{class:x("up-surat",2)},e("div",{class:"up-f"},e("label",{for:`${t}-nama`},a.t("Nama")),n),e("fieldset",{class:"up-f"},e("legend",{},a.t("Kehadiran")),e("div",{class:"up-pilih"},e("label",{},i,e("span",{},a.t("Hadir"))),e("label",{},s,e("span",{},a.t("Tidak hadir"))))),d,e("div",{class:"up-f"},e("label",{for:`${t}-pesan`},a.t("Ucapan")),u),l,c,g);return a.rsvp({form:m,nama:n,hadir:i,tidak:s,jumlah:r,ucapan:u,kirim:l,galat:c,terkirim:g,wadahJumlah:d,kurang:o,tambah:p}),m}function qi(a){const t=C(a),n=t.data.bagian.rsvp.isi,[i,s]=a.t2("Doa|& Ucapan"),r=n.tampilkanUcapan?a.daftarUcapan({class:"up-ucapan"},p=>e("div",{class:"up-uc up-rv"},e("b",{},p.nama),e("span",{},Gt(p.dibuatPada,t.bahasa)),e("p",{},p.teks))):null,o=F("rsvp","up-a-rsvp","atas",[e("p",{class:x("up-kecil")},a.t("Kehadiran")),e("h2",{class:x("up-judul",1)},n.judul||`${i} ${s}`),n.pengantar?e("p",{class:x("up-p",1)},n.pengantar):null,Hi(a),r]);return e("section",{class:"up-sek up-s-rsvp"},q(a,o,"kain"))}function Wi(a){const n=C(a).data.bagian.amplop.isi,i=n.rekening.map((o,p)=>{const u=e("button",{type:"button",class:"up-salin"},a.t("Salin Nomor"));return a.salin(u,()=>o.nomor.replace(/\s+/g,"")),e("div",{class:x("up-rek",1+p%3)},e("p",{class:"up-kecil"},/^bank\b/i.test(o.bank)?o.bank:`Bank ${o.bank}`),e("p",{class:"up-nomor"},Ot(o.nomor)),e("p",{class:"up-an"},`${a.t("a.n.")} ${o.atasNama}`),u)}),s=a.srcGambar(n.gambarQris),r=F("hadiah","up-a-hadiah","atas",[e("p",{class:x("up-kecil")},a.t("Tanda Kasih")),e("h2",{class:x("up-judul",1)},a.t("Amplop Digital")),e("p",{class:x("up-p",1)},n.pengantar),e("div",{class:"up-amplop-wadah",...a.ketuk("amplop")},...i,s?e("img",{class:"up-qris up-rv",src:s,alt:n.gambarQris?.alt||"QRIS",loading:"lazy"}):null,!i.length&&!s&&a.editor?e("p",{class:"up-p"},a.t("Tambah rekening atau QRIS.")):null),n.alamatKado?e("div",{class:x("up-kado",2)},e("p",{class:"up-kecil"},a.t("Alamat Kirim Kado")),e("p",{class:"up-p"},n.alamatKado)):null]);return e("section",{class:"up-sek up-s-amplop"},q(a,r,"pudar"))}function Ji(a){const t=C(a),n=t.data.bagian.penutup.isi,[i,s]=t.pasangan,r=[i,s].filter(u=>u.namaAyah.trim()).map(u=>`${a.t("Keluarga")} ${u.namaAyah.trim()}`),o=st(a,a.foto(t.data.bagian.sampul.isi.foto),"pasangan"),p=qn("penutup","up-a-penutup",Zn.penutup,[o?e("div",{class:x("up-tutup-wadah"),"data-cara":"ornamen"},e("div",{class:"up-tutup-foto",...a.ketukFoto("sampul")},o),...ee.map(([u,l])=>e("i",{class:`up-tutup-hias up-tutup-hias-${l} up-tunda`,"data-gbr":u,"aria-hidden":"true"}))):null,e("p",{class:x("up-p up-tutup-teks",1)},n.teks),n.salam?e("p",{class:x("up-p up-salam",1),...a.atur("salam")},n.salam):null,e("i",{class:"up-garis","aria-hidden":"true"}),e("p",{class:x("up-kecil",2)},a.t("Kami yang berbahagia")),a.paskan(e("p",{class:x("up-tutup-nama",3)},`${i.namaPanggilan} & ${s.namaPanggilan}`),30),r.length?e("p",{class:x("up-kel",3)},r[0],r[1]?e("br"):null,r[1]??null):null],...Ga("penutup",Ra.penutup));return e("section",{class:"up-sek up-s-penutup"},q(a,p,"gunungan"))}function va(a,t,...n){return e("section",{class:`up-sek up-lembar ${a}`,...t},e("div",{class:"up-teks-isi"},...n))}function Yi(a){for(const t of a.querySelectorAll(".up-kertas > .up-teks, .up-lembar-hitung, .up-lembar"))t.classList.add("up-saka","up-tunda"),t.dataset.gbr="sambung-penutup"}function Vi(a,t){const i=C(t).data.bagian;switch(a){case"kalender":{const s=Kt(t.acaraUtama,Ut(t));return s?va("up-s-kalender",t.atur("kalender"),e("p",{class:x("up-kecil")},t.t("Simpan tanggalnya")),t.tautan(s,{class:x("up-tombol",1)},i.kalender.isi.teksTombol||t.t("Simpan ke Kalender")),It(t,{class:x("",2)})):null}case"video":{const s=Nt(t,i.video.isi.url,{class:x("",1)});if(!s)return null;const[r,o]=t.t2("Sepenggal|Kisah");return va("up-s-video",t.atur("video"),e("p",{class:x("up-kecil")},t.t("Video")),e("h2",{class:x("up-judul",1)},`${r} ${o}`),s)}case"live":{const s=t.href(i.live.isi.url);if(!s)return null;const[r,o]=t.t2("Hadir dari|Jauh");return va("up-s-live",t.atur("live"),e("p",{class:x("up-kecil")},t.t("Siaran Langsung")),e("h2",{class:x("up-judul",1)},`${r} ${o}`),i.live.isi.keterangan?e("p",{class:x("up-p",1)},i.live.isi.keterangan):null,t.tautan(s,{class:x("up-tombol",2)},i.live.isi.platform?`${t.t("Tonton di")} ${i.live.isi.platform}`:t.t("Tonton Siaran")))}case"dresscode":{const s=i.dresscode.isi.warna.map(Dt).filter(u=>!!u).slice(0,5);if(!i.dresscode.isi.teks&&!s.length)return null;const r=s.map(u=>{const l=$a("svg",{viewBox:"0 0 30 30","aria-hidden":"true"});return $a("circle",{cx:"15",cy:"15",r:"13.5",fill:u,stroke:S.aksen,"stroke-width":".8"},l),l}),[o,p]=t.t2("Warna|busana");return va("up-s-busana",t.atur("dresscode"),e("p",{class:x("up-kecil")},t.t("Busana")),e("h2",{class:x("up-judul",1)},`${o} ${p}`),i.dresscode.isi.teks?e("p",{class:x("up-p",1)},i.dresscode.isi.teks):null,r.length?e("div",{class:x("up-warna",2)},...r):null)}case"turutMengundang":{const s=i.turutMengundang.isi.nama.filter(r=>r.trim());return s.length?va("up-s-turut",t.atur("turutMengundang"),e("p",{class:x("up-kecil")},t.t("Turut Mengundang")),...s.map((r,o)=>e("p",{class:x("up-p",1+o%3)},r))):null}default:return null}}const Zi={"depan-acara-ki":[191,279],"depan-acara-ka":[156,307],"depan-pembuka-ki":[176,236],"depan-pembuka-ka":[155,235],"depan-penutup-ki":[148,243],"depan-penutup-ka":[141,250],"depan-sampul-ki":[184,243],"depan-sampul-ka":[184,243],gunungan:[301,532],"wayang-kiri":[126,199],"wayang-kanan":[120,199]},jn=[{nama:"teratai-gunungan",benda:[{gbr:"depan-acara-ki",sisi:"ki",lebar:22},{gbr:"gunungan",sisi:"x",x:41.5,lebar:17},{gbr:"depan-penutup-ka",sisi:"ka",lebar:19}]},{nama:"wayang",benda:[{gbr:"depan-pembuka-ki",sisi:"ki",lebar:24},{gbr:"wayang-kiri",sisi:"x",x:31,lebar:16},{gbr:"wayang-kanan",sisi:"x",x:53,lebar:16},{gbr:"depan-sampul-ka",sisi:"ka",lebar:24}]},{nama:"gunungan-sinta",benda:[{gbr:"depan-sampul-ki",sisi:"ki",lebar:24},{gbr:"gunungan",sisi:"x",x:33,lebar:13},{gbr:"wayang-kanan",sisi:"x",x:56,lebar:15},{gbr:"depan-acara-ka",sisi:"ka",lebar:16}]},{nama:"rama-gunungan",benda:[{gbr:"depan-penutup-ki",sisi:"ki",lebar:20},{gbr:"wayang-kiri",sisi:"x",x:30,lebar:15},{gbr:"gunungan",sisi:"x",x:52,lebar:14},{gbr:"depan-pembuka-ka",sisi:"ka",lebar:21}]}];function Qi(a,t){const n=jn[a%jn.length],i=n.benda.map((s,r)=>{const[o,p]=Zi[s.gbr],u=s.sisi==="ki"?"left:0":s.sisi==="ka"?"right:0":`left:${s.x??0}%`;return e("i",{class:`up-pm-b up-pm-${s.sisi} up-rv up-i${1+r%4}`,style:`${u};width:${s.lebar}%;aspect-ratio:${o}/${p}`},e("b",{class:`up-pm-g up-tunda${t?" gk-loop gk-goyang":""}`,"data-gbr":s.gbr}))});return e("div",{class:`up-pm up-pm-${n.nama}`,"data-pemecah":n.nama,"aria-hidden":"true"},...i,e("i",{class:"up-pita up-pm-pita up-tunda","data-gbr":"kain"}))}function Xi(a,t){const n=a.querySelector(".up-isi");if(!n)return;const i=t.gerak&&xa()!=="hemat";let s=0,r=!0;for(const o of[...n.children]){if(!(o instanceof HTMLElement)||o.classList.contains("up-hero-kosong"))continue;const p=o.classList.contains("up-lembar")?[o]:[...o.children].filter(u=>u instanceof HTMLElement&&u.matches(".up-adegan, .up-penyela, .up-galeri-bawah"));for(const u of p){if(r){r=!1;continue}if(u.classList.contains("up-sambung"))continue;const l=Qi(s,i);s+=1,u===o?o.prepend(l):u.before(l)}}}function as(){const a=`#${Vn}`,t="var(--up-s,.703)",n="var(--tu-layar,720px)",i="var(--tu-lebar,360px)",s=[...wi,...vi].map(o=>`${a} .up-muat[data-gbr="${o}"]{background-image:url("${Ta(o)}")}`).join(`
`),r=[["pembuka",0,S.kertas],["mempelai",.285,"#F9EADB"],["wanita",.405,"#F5E5D7"],["pria",.405,"#F3E3D5"],["dalang",.445,"#F6E5D7"],["hadiah",.36,"#F7E6D8"],["rsvp",.345,"#F5E4D6"]];return`
${a}{--k:${S.kertas};--tinta:${S.tinta};--aksen:${S.aksen};--aksen2:${S.aksen2};--emas:${S.emas};--skrip:${Va.font.script};--serif:${Va.font.serif};--sans:${Va.font.sans};background:${S.kertas};color:${S.tinta};font-family:var(--serif);-webkit-font-smoothing:antialiased}
${a} *{box-sizing:border-box}
${a} p,${a} h2,${a} h3,${a} blockquote{margin:0}
${a} .up-isi{position:relative}
${a} .up-sek{position:relative}
${a} .up-hero-kosong{height:0;overflow:hidden}
${a} .up-gbr{background-color:#EBCDBF;background-repeat:no-repeat;background-size:100% 100%}
${s}
${a} .up-kecil{font-family:var(--sans);font-size:10.5px;font-weight:500;letter-spacing:.3em;text-transform:uppercase;color:var(--aksen2)}
${a} .up-judul{font-family:var(--skrip);font-weight:400;font-size:44px;line-height:1.12;margin-top:6px;color:var(--tinta)}
${a} .up-p{font-size:17px;line-height:1.6}
${a} .up-garis{display:block;width:96px;height:10px;margin:12px auto;background:radial-gradient(circle,var(--aksen) 0 2.2px,transparent 2.6px) 50% 50%/10px 10px no-repeat,linear-gradient(90deg,transparent,var(--aksen) 30%,var(--aksen) 42%,transparent 44%,transparent 56%,var(--aksen) 58%,var(--aksen) 70%,transparent) 50% 50%/100% 1px no-repeat}
${a} [data-ketuk],${a} [data-atur]{cursor:pointer}

/* ---- adegan bingkai: kotak rancang 572x1024 menutup layar */
${a} .up-bingkai{position:relative;height:calc(1024px * ${t});overflow:hidden;background:#EBCDBF}
${a} .up-kotak{position:absolute;top:0;left:clamp(calc(100% - 572px * ${t}),calc(50% - 286px * ${t}),0px);width:572px;height:1024px;transform:scale(${t});transform-origin:0 0}
${a} .up-kotak>.up-gbr{position:absolute;left:0;top:0;width:100%;height:100%}
${a} .up-zona{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;text-align:center;font-size:calc(25px * var(--up-f,1));color:var(--tinta)}
${a} .up-zona-isi{position:relative}
${a} .up-kabut{position:absolute;left:-16%;right:-16%;top:-14%;bottom:-14%;pointer-events:none;background:radial-gradient(closest-side,rgba(250,236,224,.93),rgba(250,236,224,.82) 52%,rgba(250,236,224,.4) 78%,rgba(250,236,224,0))}
${a} .up-zona .up-kecil{font-size:.62em;letter-spacing:.32em}
${a} .up-zona .up-judul{font-size:2.2em}
${a} .up-zona .up-garis{width:4.4em;margin:.5em auto}
${a}.up-js .up-zona.up-rv>.up-kabut{opacity:0;transition:opacity 1s ease}
${a} .up-zona.up-rv.kh-on>.up-kabut{opacity:1}
${a}.up-js .up-zona.up-rv{opacity:1;transform:none}

/* ---- adegan langit (putaran 2): langit lengkung memanjang mengikuti teks, teks tidak pernah di bawah ukiran */
${a} .up-langit{height:calc(1024px * ${t} + var(--up-x,0px))}
${a} .up-langit>.up-kotak{top:var(--up-x,0px)}
${a} .up-atas{position:absolute;top:0;left:clamp(calc(100% - 572px * ${t}),calc(50% - 286px * ${t}),0px);width:calc(572px * ${t});z-index:1;pointer-events:none}
${a} .up-atas-gbr{height:calc(var(--up-potong) * 1px * ${t});background-color:#EBCDBF;background-repeat:no-repeat;background-size:100% calc(1024px * ${t});background-position:0 0}
${a} .up-langit-pita{height:var(--up-x,0px);background-color:#F4E2D6;background-repeat:repeat-y;background-size:100% calc(172px * ${t})}
${a} .up-zl{position:absolute;z-index:3;text-align:center;color:var(--tinta);font-size:16px}
${a} .up-zl-isi{position:relative}
${a} .up-zl .up-kecil{font-size:11px}
${a} .up-zl .up-judul{font-size:34px;line-height:1.12}
${a} .up-zl .up-garis{margin:10px auto}

/* ---- adegan kertas: lukisan selebar layar, teks mengalir di bidang kertas kosong */
${a} .up-kertas{position:relative;display:flex;flex-direction:column;min-height:${n};background:var(--kk,${S.kertas});overflow:hidden}
${a} .up-teks{position:relative;z-index:3;flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;min-height:calc(${i} * ${(1024/572).toFixed(4)} * var(--kosong,.3))}
${a} .up-teks-isi{width:100%;max-width:420px;margin:0 auto;padding:46px 28px 22px;text-align:center}
${a} .up-seni{position:relative;flex:none;width:100%;aspect-ratio:572/1024}
${a} .up-seni>.up-gbr{position:absolute;left:0;top:0;width:100%;height:100%}
${a} .up-kertas-atas .up-seni{margin-top:calc(${i} * -${(1024/572).toFixed(4)} * var(--kosong,.3))}
${a} .up-kertas-atas .up-seni>.up-gbr{-webkit-mask:linear-gradient(transparent,#000 6%);mask:linear-gradient(transparent,#000 6%)}
${a} .up-kertas-bawah .up-teks{margin-top:calc(${i} * -${(1024/572).toFixed(4)} * var(--kosong,.3))}
${a} .up-kertas-bawah .up-teks{justify-content:flex-start}
${a} .up-kertas-bawah .up-teks-isi{padding:calc(${i} * .06) 28px 134px}
${a} .up-kertas-bawah .up-seni>.up-gbr{-webkit-mask:linear-gradient(#000 92%,transparent);mask:linear-gradient(#000 92%,transparent)}
${r.map(([o,p,u])=>`${a} .up-a-${o}{--kosong:${p};--kk:${u}}`).join(`
`)}
${a} .up-a-pembuka .up-seni{-webkit-mask:linear-gradient(#000 84%,transparent);mask:linear-gradient(#000 84%,transparent)}
${a} .up-a-pembuka .up-seni>.up-gbr{-webkit-mask:none;mask:none}
${a} .up-a-pembuka .up-teks-isi{padding-top:6px}

/* ---- lapis depan + gerak per lapis (putaran 3): hanya transform/opacity (goyang = transform rotate; paralaks = properti translate yang ditulis JS) */
${a} .up-depan{position:absolute;z-index:2;display:block;background-repeat:no-repeat;background-size:100% 100%;pointer-events:none}
${a} .up-depan-ki{transform-origin:0 100%}
${a} .up-depan-ka{transform-origin:100% 100%}
@keyframes up-goyang-ki{from{transform:rotate(.25deg)}to{transform:rotate(-.65deg)}}
@keyframes up-goyang-ka{from{transform:rotate(-.25deg)}to{transform:rotate(.65deg)}}
${a} .up-depan.up-depan-ki.gk-goyang{transform-origin:0 100%;animation-name:up-goyang-ki;animation-duration:6.4s}
${a} .up-depan.up-depan-ka.gk-goyang{transform-origin:100% 100%;animation-name:up-goyang-ka;animation-duration:7.3s;animation-delay:-2.1s}
@media (prefers-reduced-motion:reduce){${a} .up-depan{animation:none!important;translate:none!important}}
${a} .up-lembar-hitung{position:relative;background:var(--kk);padding-top:20px}
${a} .up-lembar-hitung .up-teks-isi{padding-bottom:0}
${a} .up-sambung .up-teks{justify-content:flex-start}
${a} .up-sambung .up-teks-isi{padding-top:18px}

/* ---- reveal */
${a}.up-js .up-rv{opacity:0;transform:translate3d(0,14px,0);transition:opacity .9s ease calc(var(--i,0) * 120ms),transform 1s cubic-bezier(.2,.7,.2,1) calc(var(--i,0) * 120ms)}
${a}.up-js .up-rv.kh-on{opacity:1;transform:none}
${[1,2,3,4].map(o=>`${a} .up-i${o}{--i:${o}}`).join(`
`)}

/* ---- sampul (kotak rancang 572x1024 yang diskalakan rangka) */
${a} .up-sampul{position:relative;width:572px;height:1024px;overflow:hidden;background:#EBCDBF}
${a} .up-sp-seni{position:absolute;inset:0}
${a} .up-sp-seni>.up-gbr{position:absolute;inset:0}
${a} .up-sp-kabut{position:absolute;left:0;top:300px;width:1144px;height:200px;background:repeating-linear-gradient(90deg,rgba(255,246,238,0) 0,rgba(255,246,238,.5) 143px,rgba(255,246,238,0) 286px);-webkit-mask:linear-gradient(transparent,#000 40%,#000 60%,transparent);mask:linear-gradient(transparent,#000 40%,#000 60%,transparent);pointer-events:none}
${a} .up-ptk{z-index:4;color:${S.aksen}}
${a} .up-z-sampul{z-index:6}
${a} .up-sp-nama{font-family:var(--skrip);font-size:2.4em;line-height:1.15;margin-top:.12em}
${a} .up-sp-tgl{margin-top:.25em;font-family:var(--sans);font-size:.66em;font-weight:500;letter-spacing:.22em;text-transform:uppercase}
${a} .up-sp-sapa{margin-top:.8em;font-size:.62em}
${a} .up-sp-tamu{margin-top:.15em;font-size:.9em;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
${a} .up-z-sampul{justify-content:flex-start}
${a} .up-z-sampul>.up-kabut{display:none}
${a} .up-z-sampul:not(.up-z-bawah) .up-zona-isi::before{content:'';position:absolute;left:-16%;right:-16%;top:-10%;bottom:-18%;z-index:-1;pointer-events:none;background:radial-gradient(farthest-side,rgba(250,236,224,.97),rgba(250,236,224,.94) 62%,rgba(250,236,224,.6) 84%,rgba(250,236,224,0))}
${a} .up-z-bawah{justify-content:center}
${a} .up-sp-buka{display:inline-flex;align-items:center;justify-content:center;min-height:56px;margin-top:0;padding:0 34px;border:1.5px solid #F7E8DC;border-radius:999px;background:var(--aksen2);color:#FBF2EA;font-family:var(--sans);font-size:15px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 12px 24px -10px rgba(74,38,32,.75)}
${a} .up-sp-ketuk-foto{position:absolute;left:150px;top:420px;width:280px;height:480px;z-index:2}
${a} .up-tirai{position:absolute;inset:0;z-index:9;pointer-events:none}
${a} .up-kain{position:absolute;inset:0;background-size:100% 100%;opacity:0}
${a} .up-kain-a{-webkit-clip-path:polygon(0 0,100% 0,100% 5.5%,0 94.5%);clip-path:polygon(0 0,100% 0,100% 5.5%,0 94.5%)}
${a} .up-kain-b{-webkit-clip-path:polygon(100% 5.5%,100% 100%,0 100%,0 94.5%);clip-path:polygon(100% 5.5%,100% 100%,0 100%,0 94.5%)}
${a} .up-tr-gun{position:absolute;left:132px;top:250px;width:301px;height:532px;background-size:100% 100%;opacity:0}
${a} .up-cahaya{position:absolute;inset:0;opacity:0;background:radial-gradient(circle at 50% 50%,rgba(255,242,220,.97),rgba(255,226,194,.7) 28%,rgba(255,214,180,0) 64%)}
@keyframes up-ka{0%{opacity:1;transform:translate3d(-66%,-52%,0);animation-timing-function:cubic-bezier(.2,.75,.25,1)}30%{opacity:1;transform:none}46%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.6,0,.3,1)}100%{opacity:1;transform:translate3d(-74%,-58%,0)}}
@keyframes up-kb{0%{opacity:1;transform:translate3d(66%,52%,0);animation-timing-function:cubic-bezier(.2,.75,.25,1)}30%{opacity:1;transform:none}46%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.6,0,.3,1)}100%{opacity:1;transform:translate3d(74%,58%,0)}}
@keyframes up-gn{0%{opacity:0;transform:translate3d(0,48px,0) scale(.84)}28%{opacity:1;transform:none}48%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.55,0,.4,1)}100%{opacity:0;transform:translate3d(0,-430px,0) rotate(-7deg) scale(.92)}}
@keyframes up-ch{0%,44%{opacity:0}60%{opacity:1}100%{opacity:0}}
@keyframes up-hilang{0%,24%{opacity:1}30%,100%{opacity:0}}
@keyframes up-hilang-cepat{0%{opacity:1}14%,100%{opacity:0}}
${a}.up-membuka .up-sampul{background:transparent}
${a}.up-membuka .up-kain{will-change:transform}
${a}.up-membuka .up-kain-a{animation:up-ka 1.5s both}
${a}.up-membuka .up-kain-b{animation:up-kb 1.5s both}
${a}.up-membuka .up-tr-gun{animation:up-gn 1.5s both}
${a}.up-membuka .up-cahaya{animation:up-ch 1.5s ease both}
${a}.up-membuka .up-sp-seni{animation:up-hilang 1.5s linear both}
${a}.up-membuka .up-z-sampul{animation:up-hilang-cepat 1.5s ease both}

/* ---- ayat di pendopo */
${a} .up-ayat blockquote{font-size:18px;font-weight:500;line-height:1.55;font-style:italic}
${a} .up-ayat-sumber{margin-top:14px}

/* ---- mempelai */
${a} .up-salam{font-style:italic}
/* divisi 70: FOTO DI LUBANG. Wadah foto = lapis sendiri di BAWAH lukisan berlubang (kotak = kotak lubang terukur +
   LEBIH_LUBANG, diisi inline dari LUBANG_OVAL); lukisan berlubang di atasnya, latarnya tembus supaya lubang benar-benar
   memperlihatkan foto. Tanpa foto = lukisan asli utuh (potret lukis), ajakan editor di atasnya. */
${a} .up-a-wanita .up-seni,${a} .up-a-pria .up-seni{isolation:isolate}
${a} .up-seni>.up-gbr-lubang{background-color:transparent;z-index:1}
${a} .up-oval{position:absolute;left:25.3%;top:13.8%;width:49.3%;height:37.4%;border-radius:50%;overflow:hidden;z-index:0;isolation:isolate;background:#E9CDBE}
${a} .up-oval .up-ft-img,${a} .up-oval .up-ft-c{filter:sepia(.16) saturate(.92)}
${a} .up-oval .up-ft-img{object-position:50% 28%}
${a} .up-oval::after{content:'';position:absolute;inset:0;border-radius:50%;pointer-events:none;box-shadow:inset 0 0 18px 4px rgba(74,38,32,.35)}
${a} .up-oval-kosong::after{display:none}
${a} .up-oval-kosong{z-index:2;display:flex;align-items:center;justify-content:center;background:rgba(251,242,234,.82);font-family:var(--sans);font-size:11px;letter-spacing:.2em;text-transform:uppercase}
${a} .up-nama{font-family:var(--skrip);font-size:40px;line-height:1.15;overflow-wrap:anywhere;margin-top:6px}
${a} .up-nama-panjang{font-size:31px}
${a} .up-ortu{margin-top:10px;font-size:16.5px;line-height:1.55}
${a} .up-ortu b{display:block;font-family:var(--sans);font-size:10px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:var(--aksen2);margin-bottom:4px}
${a} .up-ig{margin-top:8px;font-family:var(--sans);font-size:14px;letter-spacing:.06em;opacity:.8}
${a} .up-dan{margin-top:18px;font-family:var(--skrip);font-size:54px;line-height:1;color:var(--aksen)}

/* ---- acara */
${a} .up-acr-hari{font-size:19px;font-weight:600;margin-top:4px}
${a} .up-acr-daftar{margin-top:8px}
${a} .up-acr{padding:14px 0 12px}
${a} .up-acr+.up-acr{border-top:1px solid rgba(163,92,76,.45)}
${a} .up-acr-nama{font-family:var(--sans);font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--aksen2)}
${a} .up-acr-tgl{font-size:17px;font-weight:600;margin-top:4px}
${a} .up-acr-jam{font-size:17px;margin-top:2px}
${a} .up-acr-tempat{margin-top:6px}
${a} .up-acr-nm{font-size:17px;font-weight:600;line-height:1.3}
${a} .up-acr-al{font-size:15px;line-height:1.45;margin-top:3px}
${a} .up-peta{display:inline-flex;align-items:center;min-height:38px;margin-top:10px;padding:0 18px;border:1px solid var(--aksen);border-radius:999px;color:var(--aksen2);font-family:var(--sans);font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;background:rgba(251,242,234,.7)}

/* ---- benda */
${a} .up-benda{position:absolute;z-index:4;display:block;margin:0;padding:0;border:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
${a} .up-benda:focus-visible{outline:2px solid var(--aksen);outline-offset:4px}
${a} .up-ajak{position:absolute;display:flex;align-items:center;gap:6px;white-space:nowrap;font-family:var(--sans);font-size:11px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:#FBF2EA;background:rgba(74,38,32,.72);padding:4px 10px 4px 7px;border-radius:999px;pointer-events:none}
${a} .up-ajak-titik{position:relative;display:block;width:8px;height:8px;border-radius:50%;background:#F6D7A5;color:#F6D7A5}
${a} .up-gong{left:52px;top:682px;width:140px;height:140px;border-radius:50%}
${a} .up-gong .up-ajak{left:120px;top:-8px;font-size:15px}
${a} .up-gong .up-ajak-titik{width:11px;height:11px}
${a} .up-gong-cahaya{position:absolute;inset:-30px;border-radius:50%;background:radial-gradient(circle,rgba(255,228,170,.85),rgba(255,214,150,0) 65%);opacity:0}
${a} .up-riak{position:absolute;left:50%;top:50%;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;border:2.5px solid rgba(255,236,200,.95);opacity:0}
@keyframes up-riak{0%{opacity:.95;transform:scale(.7)}100%{opacity:0;transform:scale(3.1)}}
@keyframes up-kilat{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
${a} .up-dipukul .up-riak{animation:up-riak 1.5s cubic-bezier(.2,.6,.3,1) both}
${a} .up-dipukul .up-riak:nth-of-type(2){animation-delay:.22s}
${a} .up-dipukul .up-riak:nth-of-type(3){animation-delay:.44s}
${a} .up-dipukul .up-gong-cahaya{animation:up-kilat 1.2s ease both}
${a} .up-wayang{width:22%;height:19.5%;top:45.9%}
${a} .up-wayang-kiri{left:15.4%}
${a} .up-wayang-kanan{left:64.7%;width:21%}
${a} .up-wy{position:absolute;inset:0;display:block;background-size:100% 100%;background-repeat:no-repeat}
${a} .up-wayang-kiri .up-wy{transform-origin:41% 111%}
${a} .up-wayang-kanan .up-wy{transform-origin:56% 111%}
${a} .up-wayang .up-ajak{left:-4%;top:-22px}
@keyframes up-sabet-ki{0%{transform:none}22%{transform:rotate(-16deg) translate3d(0,-6px,0)}50%{transform:rotate(10deg)}74%{transform:rotate(-4deg)}100%{transform:none}}
@keyframes up-sabet-ka{0%{transform:none}22%{transform:rotate(16deg) translate3d(0,-6px,0)}50%{transform:rotate(-10deg)}74%{transform:rotate(4deg)}100%{transform:none}}
${a} .up-wayang-kiri.up-sabet .up-wy{animation:up-sabet-ki 1.4s cubic-bezier(.4,0,.3,1) both}
${a} .up-wayang-kanan.up-sabet .up-wy{animation:up-sabet-ka 1.4s cubic-bezier(.4,0,.3,1) both}
${a} .up-lampu{left:258px;top:560px;width:80px;height:200px}
${a} .up-lampu .up-ajak{left:66px;top:46px;font-size:15px}
${a} .up-lampu .up-ajak-titik{width:11px;height:11px}
${a} .up-api{position:absolute;left:31px;top:58px;width:18px;height:26px;border-radius:50% 50% 50% 50% / 62% 62% 40% 40%;background:radial-gradient(ellipse at 50% 70%,#FFF8E2,#FFD889 45%,rgba(255,170,80,0) 72%);opacity:0;transform:scale(.4);transition:opacity .5s ease,transform .6s cubic-bezier(.2,.7,.2,1)}
${a} .up-nyala .up-api{opacity:1;transform:none}
${a} .up-sinar{position:absolute;left:-60px;top:240px;width:700px;height:760px;z-index:1;pointer-events:none;background:radial-gradient(circle at 357px 388px,rgba(255,226,170,.62),rgba(255,214,160,.32) 24%,rgba(255,200,150,0) 52%);opacity:0;transition:opacity .9s ease}
${a} .up-terang .up-sinar{opacity:1}

/* ---- foto prewedding (putaran 2): selalu dibingkai, tidak pernah ditempel polos */
${a} .up-ft-img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 30%;filter:sepia(.14) saturate(.9)}
${a} .up-ft-c{position:absolute;inset:0;display:block;background-color:#E9CDBE;background-repeat:no-repeat;background-size:cover;background-position:50% 30%;filter:sepia(.14) saturate(.9)}
${a} .up-fc-wanita{background-size:200% auto;background-position:55% 60%}
${a} .up-fc-pria{background-size:255% auto;background-position:66% 28%}
${a} .up-fc-pasangan{background-position:50% 45%}
${a} .up-fc-lebar{background-position:50% 62%}
${a} .up-fc-galeri-1{background-position:84% 55%}
${a} .up-fc-galeri-2{background-position:50% 50%}
/* divisi 70: penyela = FOTO SEBAGAI LATAR selebar layar, tanpa bingkai (tepinya ditutup pemecah) */
${a} .up-penyela{position:relative;background:#E9CDBE}
${a} .up-lebar-wadah{padding:0}
${a} .up-lebar{position:relative;display:block;width:100%;aspect-ratio:5/6;margin:0;padding:0;border:0;overflow:hidden;background:#E9CDBE;cursor:zoom-in}
${a} .up-lebar .up-ft-c,${a} .up-lebar .up-ft-img{filter:none}
/* divisi 70: kisi = ORNAMEN DI BAWAH FOTO: foto tanpa bingkai digelar di atas kain batik, petak lebar dijaga sepasang wayang */
${a} .up-kisi{display:grid;grid-template-columns:1fr 1fr;gap:26px 12px;padding:30px 18px 34px}
${a} .up-kp{position:relative;display:block;margin:0;padding:0;border:0;overflow:visible;background:#E9CDBE;cursor:zoom-in;box-shadow:0 14px 22px -10px rgba(40,16,12,.75)}
${a} .up-kp-hias{position:absolute;z-index:1;bottom:-20px;width:17%;aspect-ratio:126/199;background-repeat:no-repeat;background-size:100% 100%;pointer-events:none}
${a} .up-kp-hias-ki{left:-3%}
${a} .up-kp-hias-ka{right:-3%;aspect-ratio:120/199}
${a} .up-kp-l{grid-column:1 / -1;aspect-ratio:4/3}
${a} .up-kp-t{aspect-ratio:3/4}
${a} .up-lb-foto{width:min(88vw,520px);aspect-ratio:3/4;max-height:calc(${n} - 90px);background-size:cover;background-position:50% 30%;box-shadow:0 0 0 4px #FBF2EA}
${a} .up-lbf-lebar{aspect-ratio:16/9}
${a} .up-lbf-galeri-1{aspect-ratio:4/3}
${a} .up-lbf-galeri-2{aspect-ratio:1/1}

/* ---- galeri */
${a} .up-bf{position:absolute;z-index:2;display:block;margin:0;padding:0;border:0;overflow:hidden;background:#F4E6DA;cursor:zoom-in}
${a} .up-bf-img{display:block;width:100%;height:100%;object-fit:cover;filter:sepia(.2) saturate(.88)}
${a} .up-bf-lukis{position:absolute;inset:0;display:block;background-repeat:no-repeat;background-color:#EBCDBF}
${a} .up-pt-a{background-size:197% auto;background-position:49.6% 77%}
${a} .up-pt-b{background-size:204% auto;background-position:51% 64%}
${a} .up-pt-c{background-size:190% auto;background-position:44% 83%}
${a} .up-bf-bayang{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 1.5px rgba(74,38,32,.35),inset 6px 8px 16px -4px rgba(74,38,32,.45)}
${a} .up-galeri-bawah{position:relative;padding:0 0 26px;background-color:${S.aksen};background-repeat:no-repeat;background-size:cover;background-position:72% 82%}
${a} .up-galeri-bawah .up-gs-tambah{background:${S.kertas2}}
${a} .up-baris{position:relative;padding:0 40px}
${a} .up-baris-jendela{overflow:hidden}
${a} .up-rel{display:flex;gap:10px;touch-action:pan-y}
${a} .up-gs{flex:none;width:110px;height:140px;margin:0;padding:0;border:0;overflow:hidden;background:#F4E6DA;box-shadow:0 0 0 3px #FBF2EA,0 0 0 4px var(--aksen)}
${a} .up-gs-img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
${a} .up-geser{position:absolute;top:50%;width:34px;height:44px;margin-top:-22px;border:0;background:transparent;color:var(--aksen2);font-size:30px;line-height:1;cursor:pointer}
${a} .up-geser-kiri{left:2px}
${a} .up-geser-kanan{right:2px}
${a} .up-gs-tambah{display:block;margin:0 auto;min-height:40px;padding:0 18px;border:1px dashed var(--aksen);border-radius:999px;background:transparent;color:inherit;font-family:var(--sans);font-size:10px;letter-spacing:.18em;text-transform:uppercase}
${a} .up-lb{position:absolute;left:0;right:0;z-index:70;display:flex;align-items:center;justify-content:center;padding:28px 16px;background:rgba(40,20,16,.86)}
${a} .up-lb-isi{max-width:100%;max-height:100%;display:flex;align-items:center;justify-content:center}
${a} .up-lb-img{display:block;max-width:100%;max-height:calc(${n} - 90px);object-fit:contain;box-shadow:0 0 0 4px #FBF2EA}
${a} .up-lb-lukis{width:min(86vw,400px);aspect-ratio:572/1024;max-height:calc(${n} - 90px);background-size:100% 100%;box-shadow:0 0 0 4px #FBF2EA}
${a} .up-lb-tutup{position:absolute;right:12px;top:12px;width:44px;height:44px;border:0;border-radius:50%;background:#FBF2EA;color:var(--tinta);font-size:26px;line-height:1;cursor:pointer}

/* ---- hitung mundur + lakon */
${a} .up-hitung-tgl{margin-top:2px;font-size:16px;font-weight:600}
${a} .up-hitung{display:flex;justify-content:center;gap:4px;margin-top:16px}
${a} .up-hitung>div{position:relative;min-width:64px;padding:0 6px}
${a} .up-hitung>div+div::before{content:'';position:absolute;left:-4px;top:16px;width:5px;height:5px;background:var(--aksen);transform:rotate(45deg)}
${a} .up-hitung b{display:block;font-family:var(--serif);font-size:38px;font-weight:500;line-height:1.05}
${a} .up-hitung span{display:block;margin-top:2px;font-family:var(--sans);font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--aksen2)}
/* 15 Nov: di layar 320 px empat kotak (4 x 76 px) lebih lebar dari bidang di antara dua saka, label "Seconds" jatuh ke ukiran. */
@media (max-width:359px){${a} .up-hitung{gap:2px}${a} .up-hitung>div{min-width:0;flex:1 1 0;padding:0 2px}${a} .up-hitung b{font-size:32px}${a} .up-hitung span{font-size:10px;letter-spacing:.04em}}
${a} .up-babak-wadah{margin-top:14px;text-align:left}
${a} .up-babak{position:relative;padding:12px 0 12px 26px}
${a} .up-babak+.up-babak{border-top:1px dashed rgba(163,92,76,.4)}
${a} .up-babak-tanda{position:absolute;left:4px;top:19px;width:10px;height:14px;background:var(--emas);-webkit-clip-path:polygon(50% 0,100% 62%,50% 100%,0 62%);clip-path:polygon(50% 0,100% 62%,50% 100%,0 62%)}
${a} .up-babak h3{font-family:var(--serif);font-size:21px;font-weight:600;margin-top:2px}
${a} .up-babak .up-p{font-size:16px;margin-top:4px}

/* ---- surat RSVP */
${a} .up-surat{margin-top:18px;text-align:left}
${a} .up-f{margin-top:12px;border:0;padding:0}
${a} .up-f label,${a} .up-f legend{display:block;font-family:var(--sans);font-size:10px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--aksen2);margin-bottom:4px}
${a} .up-f input[type=text],${a} .up-f textarea{width:100%;padding:9px 2px;border:0;border-bottom:1px solid var(--aksen);border-radius:0;background:transparent;color:var(--tinta);font-family:var(--serif);font-size:18px}
${a} .up-f textarea{resize:vertical;background:repeating-linear-gradient(transparent 0,transparent 31px,rgba(163,92,76,.35) 31px,rgba(163,92,76,.35) 32px);line-height:32px;padding:0 2px}
${a} .up-f input::placeholder,${a} .up-f textarea::placeholder{color:rgba(74,38,32,.45);font-style:italic}
${a} .up-pilih{display:flex;gap:10px}
${a} .up-pilih label{flex:1;display:flex;align-items:center;gap:8px;min-height:44px;margin:0;padding:0 12px;border:1px solid var(--aksen);border-radius:999px;font-family:var(--serif);font-size:16px;letter-spacing:0;text-transform:none;color:var(--tinta)}
${a} .up-pilih input{accent-color:${S.aksen2}}
${a} .up-step{display:flex;align-items:center;gap:8px}
${a} .up-step button{width:44px;height:44px;border:1px solid var(--aksen);border-radius:50%;background:transparent;color:inherit;font-size:20px}
${a} .up-step input{width:60px;height:44px;text-align:center;border:0;border-bottom:1px solid var(--aksen);background:transparent;color:var(--tinta);font-size:18px}
${a} .up-kirim{display:block;width:100%;min-height:48px;margin-top:18px;border:0;border-radius:999px;background:var(--aksen2);color:#FBF2EA;font-family:var(--sans);font-size:12px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;cursor:pointer}
${a} .up-catat{margin-top:10px;font-size:15px}
${a} .up-ucapan{margin-top:22px;text-align:left}
${a} .up-uc{padding:12px 0;border-top:1px dashed rgba(163,92,76,.45)}
${a} .up-uc b{font-family:var(--sans);font-size:14px;letter-spacing:.04em}
${a} .up-uc span{float:right;font-family:var(--sans);font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}
${a} .up-uc p{margin-top:4px;font-size:16px;line-height:1.5;overflow-wrap:anywhere}

/* ---- amplop */
${a} .up-rek{margin-top:16px}
${a} .up-rek+.up-rek{padding-top:14px;border-top:1px dashed rgba(163,92,76,.45)}
${a} .up-nomor{margin-top:4px;font-family:var(--serif);font-size:27px;font-weight:600;letter-spacing:.05em;overflow-wrap:anywhere}
${a} .up-an{margin-top:2px;font-size:15px}
${a} .up-salin,${a} .up-tombol{display:inline-flex;align-items:center;justify-content:center;min-height:42px;margin-top:10px;padding:0 20px;border:1px solid var(--aksen);border-radius:999px;background:transparent;color:var(--aksen2);font-family:var(--sans);font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;cursor:pointer}
${a} .up-qris{display:block;width:190px;max-width:100%;margin:18px auto 0;padding:8px;background:#fff}
${a} .up-kado{margin-top:18px}

/* ---- penutup */
${a} .up-tutup-wadah{position:relative;width:116px;margin:6px auto 22px}
${a} .up-tutup-foto{position:relative;width:116px;height:150px;border-radius:58px 58px 4px 4px;overflow:hidden;background:#E9CDBE;box-shadow:0 14px 22px -10px rgba(74,38,32,.7)}
${a} .up-tutup-hias{position:absolute;z-index:1;bottom:-12px;width:42px;aspect-ratio:126/199;background-repeat:no-repeat;background-size:100% 100%;pointer-events:none}
${a} .up-tutup-hias-ki{left:-30px}
${a} .up-tutup-hias-ka{right:-30px;aspect-ratio:120/199}
${a} .up-tutup-foto .up-ft-img{object-position:50% 30%}
${a} .up-tutup-teks{font-size:16px;line-height:1.55}
${a} .up-a-penutup .up-salam{margin-top:8px;font-size:15px}
${a} .up-tutup-nama{font-family:var(--skrip);font-size:40px;line-height:1.15;margin-top:2px}
${a} .up-kel{font-size:15px;line-height:1.45;margin-top:4px}

/* ---- lembar tambahan */
/* divisi 70: bagian tambahan = ruang di antara dua saka ukir (pita tiang diulang tegak), bukan kertas polos */
${a} .up-lembar{background:${S.kertas2};padding-bottom:136px}
${a} .up-lembar .up-teks-isi{padding-top:48px}
/* saka: dua tiang ukir (kolom tepi pita sambung-penutup, 53/572 px) mengapit bidang tulisan; latar diam */
${a} .up-saka{isolation:isolate}
${a} .up-saka.up-muat{background-image:none}
${a} .up-saka::before,${a} .up-saka::after{content:'';position:absolute;top:0;bottom:0;width:9.2%;z-index:-1;pointer-events:none;background-repeat:repeat-y;background-size:1087% auto}
${a} .up-saka::before{left:0;background-position:0 0}
${a} .up-saka::after{right:0;background-position:100% 0}
${a} .up-saka.up-muat::before,${a} .up-saka.up-muat::after{background-image:url("${Ta("sambung-penutup")}")}
${a} .up-kertas-atas>.up-saka::before,${a} .up-kertas-atas>.up-saka::after{-webkit-mask:linear-gradient(#000 calc(100% - 110px),transparent);mask:linear-gradient(#000 calc(100% - 110px),transparent)}
${a} .up-kertas-bawah>.up-saka::before,${a} .up-kertas-bawah>.up-saka::after{-webkit-mask:linear-gradient(transparent,#000 110px);mask:linear-gradient(transparent,#000 110px)}
${a} .up-saka .up-teks-isi,${a} .up-saka>.up-teks-isi{padding-left:max(28px,12%);padding-right:max(28px,12%)}
${a} .up-lembar-hitung.up-saka{z-index:0}
${a} .up-pita{height:16px;background-color:${S.aksen};background-size:300% auto;background-position:22% 30%;box-shadow:0 2px 0 ${S.emas}}
/* divisi 70: pemecah = selendang batik di sambungan + benda lukisan yang berdiri di atasnya (kakinya di balik selendang) */
${a} .up-pm{position:relative;z-index:8;height:0;pointer-events:none}
${a} .up-pm-b{position:absolute;bottom:-5px;display:block}
${a} .up-pm-g{position:absolute;inset:0;display:block;background-repeat:no-repeat;background-size:100% 100%}
${a} .up-pm-ki .up-pm-g{transform-origin:0 100%}
${a} .up-pm-ka .up-pm-g{transform-origin:100% 100%}
${a} .up-pm-x .up-pm-g{transform-origin:50% 100%}
${a} .up-pm-ki .up-pm-g.gk-goyang,${a} .up-pm-x:nth-child(odd) .up-pm-g.gk-goyang{animation-name:up-goyang-ki;animation-duration:6.8s}
${a} .up-pm-ka .up-pm-g.gk-goyang,${a} .up-pm-x:nth-child(even) .up-pm-g.gk-goyang{animation-name:up-goyang-ka;animation-duration:7.6s;animation-delay:-2.4s}
${a} .up-pm-pita{position:absolute;left:0;right:0;top:-6px;height:12px;display:block;box-shadow:0 -1.5px 0 ${S.emas},0 1.5px 0 ${S.emas}}
@media (prefers-reduced-motion:reduce){${a} .up-pm-g{animation:none!important}}
${a} .up-warna{display:flex;justify-content:center;gap:10px;margin-top:16px}
${a} .up-warna svg{width:34px;height:34px}
${a} .up-lembar .tu-ics,${a} .up-lembar .tu-video-luar{font-size:14px}

/* ---- peralihan penuh layar */
${a} .up-trans{position:absolute;left:0;right:0;top:0;height:${n};z-index:9;overflow:hidden;pointer-events:none}
${a} .up-trans *{pointer-events:none}
${a} .up-pr-kain{position:absolute;left:-12%;top:-8%;width:124%;height:116%;background-color:${S.aksen2};background-repeat:no-repeat;background-size:auto 150%;background-position:14% 12%;box-shadow:18px 0 32px rgba(74,38,32,.45)}
${a} .up-pr-kain::after{content:'';position:absolute;top:0;bottom:0;right:0;width:14px;background:repeating-linear-gradient(transparent 0,transparent 5px,rgba(251,242,234,.9) 5px,rgba(251,242,234,.9) 8px);opacity:.85}
@keyframes up-lintas{to{transform:translate3d(118%,-6%,0) rotate(4deg)}}
${a} .up-trans-kain.up-jalan .up-pr-kain{animation:up-lintas 1.15s cubic-bezier(.65,0,.3,1) both}
${a} .up-pr-latar{position:absolute;inset:0;background-color:#E6BBA9;background-repeat:no-repeat;background-size:auto 230%;background-position:78% 90%}
/* divisi 36 (pemilik: "gambar wayangnya yang kurang bagus crop. Pannya"): gunungan UTUH (tidak dipotong kain miring),
   dipegang dalang dari gagangnya: naik dari bawah, dikebyokkan (ayun kiri-kanan berpangkal di gagang), lalu ditancapkan
   ke samping. Latar kain bertopeng miring dihapus; di balik gunungan adegan aslinya sudah tergambar. */
${a} .up-pr-gun{position:absolute;left:0;right:0;bottom:12%;height:min(58%,460px);aspect-ratio:301/532;margin:0 auto;background-size:100% 100%;transform-origin:50% 100%;opacity:0}
@keyframes up-sapu-gun{0%{opacity:0;transform:translateY(60%) rotate(-10deg);animation-timing-function:cubic-bezier(.22,.61,.36,1)}14%{opacity:1}34%{opacity:1;transform:none;animation-timing-function:ease-in-out}46%{transform:rotate(6deg);animation-timing-function:ease-in-out}58%{transform:rotate(-4deg);animation-timing-function:ease-in-out}68%{opacity:1;transform:rotate(1.5deg);animation-timing-function:cubic-bezier(.55,0,.35,1)}100%{opacity:1;transform:translate3d(140%,4%,0) rotate(24deg)}}
@keyframes up-sapu-latar{to{transform:translate3d(-102%,0,0)}}
${a} .up-trans-gunungan.up-jalan .up-pr-gun{animation:up-sapu-gun 1.65s both}
/* gunungan selalu UTUH di layar: pemicunya gunungan itu sendiri hampir utuh terlihat (adegan.ts, ambang .9) */
${a} .up-trans-gunungan .up-pr-latar{display:none}
${a} .up-pr-kertas{position:absolute;inset:0;background:var(--kk,${S.kertas})}
@keyframes up-pudar{to{opacity:0}}
${a} .up-trans-pudar .up-pr-kertas{display:none} /* divisi 36: tanpa kertas memudar ("fade in terasa banget"); lukisan tetap mendarat pelan */
${a} .up-dgn-pudar .up-seni>.up-gbr,${a} .up-dgn-pudar .up-kotak>.up-gbr{transform:scale(1.07);transform-origin:50% 70%;transition:transform 1.6s cubic-bezier(.2,.7,.2,1)}
${a} .up-dgn-pudar.up-tiba .up-seni>.up-gbr,${a} .up-dgn-pudar.up-tiba .up-kotak>.up-gbr{transform:none}
${a} .up-seni{overflow:hidden}
`}const yt=new WeakMap;function ts(a,t){let n=yt.get(t);switch(n||yt.set(t,n={akar:null}),a){case"sampul":return Mi(t);case"ayat":return Bi(t);case"mempelai":return Di(t);case"acara":return Ki(t);case"hitungMundur":return Ui(t,n);case"cerita":return Ii(t,n);case"galeri":return Ci(t,n);case"rsvp":return qi(t);case"amplop":return Wi(t);case"penutup":return Ji(t);default:return Vi(a,t)}}function ns(a,t){const n=yt.get(t);n&&(n.akar=a),Xi(a,t),Yi(a),Ct(a,t.opsi,Ta,u=>t.padaBersih(u)),qt(a,t),Wt(a,t,xa()==="hemat");const i=Ht(a,t);i(!0);const s=()=>i(),r=Tt(s);window.addEventListener("resize",r);const o=typeof ResizeObserver=="function"?new ResizeObserver(s):null;o?.observe(a),t.padaBersih(()=>{window.removeEventListener("resize",r),o?.disconnect()}),document.fonts?.ready?.then(()=>{a.isConnected&&i(!0)})}const es=Pt({tema:Va,idAkar:Vn,kelas:{js:"up-js",membuka:"up-membuka",buka:"up-terbuka",masuk:"kh-on"},selektorReveal:".up-rv",css:as(),durasiBuka:1550,ukuranSampul:[572,1024],kelasIsi:"up-isi",sampul:Ai,bagian:ts,sesudah:ns,potret:{wanita:Ta(Pa.wanita),pria:Ta(Pa.pria)}}),Xt="unggulan-bali",ie="upBali",Za="/",is=["sampul","pembuka","wanita","pria","acara","kisah","hadiah","penutup","galeri","rsvp","kain","lambang","depan-pembuka-ki","depan-acara-ki","depan-acara-ka","depan-rsvp-ki","depan-rsvp-ka","depan-galeri-ki","depan-galeri-ka","elemen/candi-ki","elemen/candi-ka"],an=["sampul","pembuka","acara","mempelai","wanita","pria","kisah","galeri","rsvp","hadiah","penutup"],ss=[...new Set(an.flatMap(a=>ga[a].map(t=>`lapis/${t.berkas??`${a}-${t.nama}`}`)))],rs=a=>an.includes(a),os=["foto-1-utama","foto-2-lebar","foto-3-tangan","foto-4-dekat","foto-5-jalan","foto-6-duduk","foto-7-payung","foto-8-pria","foto-9-wanita"],Qa=a=>a.startsWith("foto-")?`${Za}contoh/unggulan-bali/${a}.jpg`:`${Za}tema/aset/unggulan-bali/${a}.webp`,Fa={pasangan:"foto-5-jalan",wanita:"foto-9-wanita",pria:"foto-8-pria",lebar:"foto-2-lebar","galeri-1":"foto-6-duduk","galeri-2":"foto-4-dekat","galeri-3":"foto-3-tangan","galeri-4":"foto-7-payung"},z={kertas:"#F8ECD8",kertas2:"#FBF3E6",tinta:"#12454F",teal:"#1E5C66",koral:"#C9573A",koral2:"#E07A5A",emas:"#C99A45"},wt={id:Xt,nama:"Pura Senja",keluarga:"adat",deskripsi:"Dua belas lukisan poster pelesir Bali dengan pengantin yang sama: tiap bagian satu adegan, dibuka kain poleng yang terbelah seperti candi bentar.",palet:{kertas:z.kertas,kertas2:z.kertas2,tinta:z.tinta,aksen:z.koral,aksen2:z.teal,lain:{emas:z.emas,koral:z.koral2}},font:{script:"'Playfair Display',Georgia,serif",serif:"'Playfair Display',Georgia,serif",sans:"'Jost','Plus Jakarta Sans','Helvetica Neue',Arial,sans-serif",urlStylesheet:null},pembuka:"kain-belah",lapisanGerak:[],dukungTanpaFoto:!0,gaya:Object.fromEntries(fa.map(a=>[a,["adegan"]])),labelGaya:Object.fromEntries(fa.map(a=>[a,{adegan:"Adegan poster Bali"}])),kurasi:"tayang",paket:"eksklusif",pratinjau:"tema/pratinjau/unggulan-bali.jpg"},G={pawiwahan:{id:"Pawiwahan",en:"The Wedding of"},datang:{id:"Selamat Datang",en:"Welcome"},duaHati:{id:"Dua Hati",en:"Two Hearts"},ketuk:{id:"ketuk",en:"tap"},genta:{id:"Ayunkan penjor",en:"Swing the penjor"},kado:{id:"Buka kilau kado",en:"Make the gift sparkle"},kamboja:{id:"Gugurkan kelopak kamboja",en:"Shake the frangipani"},lihat:{id:"Lihat foto lebih besar",en:"View larger"},album:{id:"Album Kami",en:"Our Album"},fotoSampul:{id:"Ketuk untuk memasang foto sampul (tampil di penutup)",en:"Tap to set the cover photo (shown at the closing)"}},ps=[60,34,512,312],us=[192,474,380,528],mt={tinggi:44,huruf:14,bantal:18},ls={kecilMin:.93};function cs(a,t){const n=Math.max(a/572,t/1024),i=t/n,s=(1024-i)/2;return s>=1?{pendek:!0,geser:Math.round(s*10)/10,skala:Math.round(Math.max(ls.kecilMin,i/1024)*1e4)/1e4}:{pendek:!1,geser:0,skala:1}}const gs=[["hero",.41,"#D5AEBE"],["pembuka",.475,"#F8EDD9"],["mempelai",.4,"#F9ECD7"],["wanita",.425,"#F7EDD9"],["pria",.42,"#F7EBD8"],["acara",.475,"#F5E9D7"],["kisah",.405,"#F8EDD9"],["hadiah",.405,"#F8ECD9"],["penutup",.345,"#F8EBD8"],["galeri",.64,"#F6E9D7"],["rsvp",.595,"#F4E7D5"]],zn=new WeakMap;function R(a){let t=zn.get(a);if(t)return t;const n=it(a.data,a.bahasa,ci);if(n===a.data)t=a;else{const{wanita:i,pria:s}=n.pasangan;t={...a,data:n,wanita:i,pria:s,pasangan:n.bagian.mempelai.isi.urutan==="pria-dulu"?[s,i]:[i,s],acaraUtama:n.bagian.acara.isi.daftar[0]??null}}return zn.set(a,t),t}const h=(a,t=0)=>`${a} up-rv${t?` up-i${t}`:""}`.trim(),tn=a=>na(a.acaraUtama?.tanggal??"",a.bahasa),ds=a=>!(a.opsi.langsungBuka??a.editor),nn=()=>e("i",{class:"bl-garis","aria-hidden":"true"});function se(a){const t=a.data.bagian.sampul.isi.judul;return t===N("Undangan Pernikahan",a.bahasa)?G.pawiwahan[a.bahasa]:t}function ms(a){for(const t of a.querySelectorAll(".up-adegan.up-kertas[data-adegan]:not(.bl-berlapis)")){const n=t.dataset.adegan??"";rs(n)&&rt(n,t)}return a}function rt(a,t,n=!1){return t.querySelector(":scope > .up-seni > .up-gbr")?.replaceWith(Jn(a,ga[a],n)),t.classList.add("bl-berlapis"),t}function W(a,t,n){return t}function ks(a){const t=R(a),n=t.data.bagian.sampul.isi,[i,s]=t.pasangan,r=tn(t),[o,p]=nt(n.sapaanTamu),u=a.namaTamu({class:"bl-sp-tamu"})??(p?e("p",{class:"bl-sp-tamu"},p):null);return e("div",{class:"up-sampul"},e("div",{class:"up-sp-seni"},Jn("sampul",ga.sampul,!0),Ft("kelopak",`${Xt}-sampul`,7,"up-ptk")),ya(ps,"up-z-sampul",e("p",{class:"up-kecil bl-sp-label"},se(t)),a.paskan(e("p",{class:"bl-sp-nama"},`${i.namaPanggilan} & ${s.namaPanggilan}`),34),r?e("p",{class:"bl-sp-tgl"},`${r.hari} · ${r.tgl} ${r.bulan} ${r.tahun}`):null,e("i",{class:"bl-garis bl-sp-garis","aria-hidden":"true"}),e("p",{class:"up-kecil bl-sp-sapa"},o),u),ya(us,"up-z-buka",a.tombolBuka(e("button",{type:"button",class:"bl-sp-buka"},n.teksTombol))))}function bs(a){if(ds(a))return e("section",{class:"up-sek up-hero-kosong"});const t=R(a),[n,i]=t.pasangan,s=tn(t),r=a.editor?e("div",{class:"bl-sp-ketuk-foto","aria-label":G.fotoSampul[t.bahasa],...a.ketukFoto("sampul")}):null;return e("section",{class:"up-sek up-s-hero"},rt("sampul",F("sampul","up-a-hero","atas",[e("p",{class:h("up-kecil")},se(t)),a.paskan(e("p",{class:h("bl-sp-nama bl-hero-nama",1),...a.ketuk("nama")},`${n.namaPanggilan} & ${i.namaPanggilan}`),30),e("p",{class:h("bl-sp-tgl bl-hero-tgl",2),...a.ketuk("tanggal")},s?`${s.hari} · ${s.tgl} ${s.bulan} ${s.tahun}`:t.acaraUtama?.tanggal??"")],[r])))}function hs(a){const t=R(a).data.bagian.ayat.isi;return e("section",{class:"up-sek up-s-ayat"},rt("pembuka",F("pembuka","up-a-pembuka","atas",[e("p",{class:h("up-kecil",1)},G.datang[a.bahasa]),nn(),e("div",{class:h("up-ayat",2),...a.atur("ayat")},e("blockquote",{},t.teks),t.sumber.trim()?e("p",{class:"up-kecil up-ayat-sumber"},t.sumber):null)])))}function fs(a,t){const n=[a.namaAyah.trim(),a.namaIbu.trim()].filter(Boolean).join(" & "),i=a.urutanAnak.trim();return[i&&n?`${i} ${t}`:i,n]}function ot(a,t,n){if(!t)return null;if(t.jenis==="asli")return a.imgAsli(t,{class:`up-ft-img bl-fa-${n}`});const i=Fa[t.nama];return i?a.tandaiFoto(e("i",{class:`up-ft-c up-tunda bl-fc-${n}`,"data-gbr":i}),t):null}function $s(a,t,n){const i=a.ketukFoto(n),s=ot(a,t,n);return s?e("div",{class:h("bl-plakat",1),...i},s):a.tambahFotoOrang(n==="wanita"?a.wanita:a.pria)?e("div",{class:"bl-plakat bl-plakat-kosong",...i},e("span",{},a.t("Tambah foto"))):null}function xs(a,t){const n=t?a.wanita:a.pria,i=a.fotoBerdua();return a.fotoOrang(n)??(i&&i.sasaran===(t?"wanita":"pria")?i.info:null)}function An(a,t,n){const[i,s]=fs(t,a.t("dari")),r=t.namaLengkap||t.namaPanggilan,o=(t.instagram??"").trim().replace(/^@+/,"");return F(n?"wanita":"pria",`up-a-orang up-a-${n?"wanita":"pria"}`,"atas",[e("p",{class:h("up-kecil")},a.t(n?"Mempelai wanita":"Mempelai pria")),$s(a,xs(a,n),n?"wanita":"pria"),e("p",{class:h(r.length>26?"bl-nama bl-nama-panjang":"bl-nama",2),...a.ketuk("nama")},r),i||s?e("p",{class:h("up-ortu",3),...a.ketuk("nama")},i?e("b",{},i):null,s||null):null,o?e("p",{class:h("up-ig",3)},`@${o}`):null])}function ys(a){const t=R(a),n=t.data.bagian.mempelai.isi,i=F("mempelai","up-a-mempelai","atas",[e("p",{class:h("up-kecil")},a.t("Mempelai")),e("h2",{class:h("bl-judul",1)},G.duaHati[t.bahasa]),nn(),n.salam?e("p",{class:h("up-p up-salam",2),...a.atur("salam")},n.salam):null,n.pengantar?e("p",{class:h("up-p",3)},n.pengantar):null]),[s,r]=t.pasangan;return e("section",{class:"up-sek up-s-mempelai"},W(a,i),W(a,An(a,s,s===t.wanita)),W(a,An(a,r,r===t.wanita)))}function ws(a,t){const n=a.href(t.urlPeta);return n?a.tautan(n,{class:"up-peta","data-uji":wa.tombolPeta},a.t("Buka Peta")):null}function re(a,t,n,i,s,r,...o){const p=ea(a,t,n,i,{main:"bl-main",lamaMain:r},G.ketuk,...o);if(!a.editor){let u=0;p.addEventListener("click",()=>{const l=p.closest(".up-adegan");l&&(l.classList.remove(s),l.offsetWidth,l.classList.add(s),window.clearTimeout(u),u=window.setTimeout(()=>l.classList.remove(s),r))}),a.padaBersih(()=>window.clearTimeout(u))}return p}function vs(a){const t=R(a),n=t.data.bagian.acara.isi.daftar,i=n.length>0&&n.every(c=>c.tanggal===n[0].tanggal),s=i?na(n[0].tanggal,t.bahasa):null,[r,o]=a.t2("Rangkaian|Acara"),p=n.map((c,g)=>{const d=na(c.tanggal,t.bahasa);return e("div",{class:h("up-acr",2+Math.min(g,2))},e("p",{class:"up-acr-nama"},c.nama),i?null:e("p",{class:"up-acr-tgl",...a.ketuk("tanggal")},d?d.panjang:c.tanggal),e("p",{class:"up-acr-jam"},_t(c)),e("div",{class:"up-acr-tempat",...a.ketuk("lokasi")},e("p",{class:"up-acr-nm"},c.tempat),c.alamat?e("p",{class:"up-acr-al"},c.alamat):null),ws(a,c))}),u=re(a,"penjor","bl-genta",G.genta,"bl-ayun",2e3,e("i",{class:"bl-dering"}),e("i",{class:"bl-dering"})),l=rt("acara",F("acara","up-a-acara","atas",[e("p",{class:h("up-kecil",1)},a.t("Waktu & Tempat")),e("h2",{class:h("bl-judul",1)},`${r} ${o}`),i?e("p",{class:h("up-acr-hari",2),...a.ketuk("tanggal")},s?s.panjang:n[0].tanggal):null,e("div",{class:"up-acr-daftar"},...p)],[u]));return e("section",{class:"up-sek up-s-acara"},W(a,l))}function oe(a,t){const n=a.data.urutan.filter(s=>a.data.bagian[s]?.aktif),i=n.indexOf(t);return i>=0?n[i+1]??null:null}function en(a){return a.data.bagian.cerita.aktif&&(a.data.bagian.cerita.isi.babak.length>0||a.editor)}function js(a,t){const n=R(a),i=()=>e("b",{},"00"),[s,r,o,p]=[i(),i(),i(),i()],u=tn(n),l=Rt(n.acaraUtama),c=e("div",{class:h("up-hitung",2),role:"timer","data-uji":wa.hitungMundur,"data-target":n.acaraUtama?`${n.acaraUtama.tanggal}T${n.acaraUtama.jamMulai}`:"","aria-label":u?`${a.t("Hitung mundur ke")} ${u.tgl} ${u.bulan} ${u.tahun}`:a.t("Hitung mundur")},e("div",{},s,e("span",{},a.t("Hari"))),e("div",{},r,e("span",{},a.t("Jam"))),e("div",{},o,e("span",{},a.t("Menit"))),e("div",{},p,e("span",{},a.t("Detik")))),g=y=>(y<10?"0":"")+y,d=()=>{const y=l===null?0:Math.max(0,Math.floor((l-Date.now())/1e3));s.textContent=g(Math.floor(y/86400)),r.textContent=g(Math.floor(y%86400/3600)),o.textContent=g(Math.floor(y%3600/60)),p.textContent=g(y%60)};if(d(),l!==null){const y=setInterval(()=>c.isConnected?d():clearInterval(y),1e3);a.padaBersih(()=>clearInterval(y))}const m=[e("p",{class:h("up-kecil")},a.t("Hitung mundur")),e("h2",{class:h("bl-judul",1)},n.data.bagian.hitungMundur.isi.judul),u?e("p",{class:h("up-hitung-tgl",1)},u.panjang):null,c],w=en(n)&&oe(n,"hitungMundur")==="cerita"?e("div",{class:"up-adegan up-lembar-hitung up-a-kisah","data-adegan":"kisah-atas"},e("div",{class:"up-teks-isi"},...m)):F("kisah","up-a-kisah","atas",m);return e("section",{class:"up-sek up-s-hitung"},W(a,w),sn(a)==="hitungMundur"?rn(a,t):null)}function zs(a,t){if(!en(a))return null;const n=R(a),i=n.data.bagian.cerita.isi,s=i.babak.map((p,u)=>e("div",{class:h("up-babak",1+u%3)},e("i",{class:"up-babak-tanda","aria-hidden":"true"}),p.kapan?e("p",{class:"up-kecil"},p.kapan):null,e("h3",{},p.judul),e("p",{class:"up-p"},p.teks)));s.length||s.push(e("p",{class:"up-p"},a.t("Tulis cerita kalian di sini.")));const r=oe(n,"hitungMundur")==="cerita"&&n.data.bagian.hitungMundur.aktif,o=F("kisah",`up-a-kisah up-a-cerita${r?" bl-sambung":""}`,"atas",[e("p",{class:h("up-kecil")},a.t("Kisah")),e("h2",{class:h("bl-judul",1)},i.judul),e("div",{class:"up-babak-wadah",...a.ketuk("cerita")},...s)]);return e("section",{class:"up-sek up-s-cerita"},r?o:W(a,o),sn(a)==="cerita"?rn(a,t):null)}function pe(a){const t=a.data.bagian.galeri;if(!t.aktif)return{kisi:[],lebar:null};const n=[];t.isi.foto.forEach((s,r)=>{const o=a.foto(s);o&&(o.jenis==="asli"||Fa[o.nama])&&n.push({info:o,indeks:r})});let i=null;if(n.length>=5)i=n.pop()??null;else if(n.length&&n.every(s=>s.info.jenis==="contoh")){const[s,r]=a.pasangan;i={info:{jenis:"contoh",nama:"lebar",alt:`${s.namaPanggilan} & ${r.namaPanggilan}`},indeks:null}}return{kisi:n,lebar:i}}function sn(a){return en(a)&&a.data.urutan.includes("cerita")?"cerita":a.data.bagian.hitungMundur.aktif&&a.data.urutan.includes("hitungMundur")?"hitungMundur":"galeri"}function ue(a,t,n,i){return s=>{if(a.editor||!t.akar)return;s.stopPropagation();const r=n.jenis==="asli"?e("img",{class:"up-lb-img",src:n.src,alt:n.alt}):e("div",{class:`up-lb-foto up-muat bl-lbf-${i}`,"data-gbr":Fa[n.nama]??"",role:"img","aria-label":n.alt});et(t.akar,a,r,a.t("Tutup"))}}function rn(a,t){const{lebar:n}=pe(a);if(!n)return null;const i=ot(a,n.info,"lebar");if(!i)return null;const s=a.ketukFoto("galeri",n.indeks??a.data.bagian.galeri.isi.foto.length),r=e("button",{type:"button",class:"up-lebar","aria-label":G.lihat[a.bahasa],...s},i);return r.addEventListener("click",ue(a,t,n.info,"lebar")),a.editor&&r.setAttribute("tabindex","-1"),e("div",{class:"up-penyela"},e("div",{class:"up-pita up-tunda","data-gbr":"kain","aria-hidden":"true"}),e("div",{class:h("up-lebar-wadah")},r))}function As(a,t,n){if(!n.length)return null;const i=Qt(n.length),s=n.map((r,o)=>{const p=r.info.jenis==="contoh"?r.info.nama:"galeri",u=ot(a,r.info,p),l=e("button",{type:"button",class:`up-kp up-kp-${i[o]} up-rv`,"aria-label":G.lihat[a.bahasa],...r.indeks===null?{}:a.ketukFoto("galeri",r.indeks)},u);return l.addEventListener("click",ue(a,t,r.info,p)),a.editor&&l.setAttribute("tabindex","-1"),l});return e("div",{class:"up-kisi","data-jumlah":String(n.length)},...s)}function Ms(a,t){const n=R(a),i=n.data.bagian.galeri.isi.foto,{kisi:s}=pe(a),r=As(a,t,s),o=sn(a)==="galeri"?rn(a,t):null;if(!r&&!a.editor)return o?e("section",{class:"up-sek up-s-galeri"},e("h2",{class:"tu-sr"},a.t("Galeri")),o):null;const p=a.editor&&!s.length?e("button",{type:"button",class:"up-gs-tambah",...a.ketukFoto("galeri",i.length)},a.t("Tambah foto")):null,u=e("i",{class:"bl-gugur","aria-hidden":"true"},...[1,2,3,4,5,6].map(()=>e("i",{}))),l=re(a,"kamboja","bl-kamboja",G.kamboja,"bl-gugurkan",2400),c=F("galeri","up-a-galeri","atas",[e("p",{class:h("up-kecil")},a.t("Galeri")),e("h2",{class:h("bl-judul",1)},G.album[n.bahasa]),r,p],[u,l]);return e("section",{class:"up-sek up-s-galeri"},o,W(a,c))}function Bs(a){const t="bl-r",n=e("input",{type:"text",id:`${t}-nama`,name:"nama",autocomplete:"off",maxlength:"60",placeholder:a.t("Nama kamu")}),i=e("input",{type:"radio",name:`${t}-hadir`,value:"ya"}),s=e("input",{type:"radio",name:`${t}-hadir`,value:"tidak"}),r=e("input",{type:"number",id:`${t}-jml`,name:"jumlah","aria-label":a.t("Jumlah orang")}),o=e("button",{type:"button","aria-label":a.t("Kurangi")},"−"),p=e("button",{type:"button","aria-label":a.t("Tambah")},"+"),u=e("textarea",{id:`${t}-pesan`,name:"ucapan",rows:"3",maxlength:"500",placeholder:a.t("Tulis doa dan ucapan")}),l=e("button",{type:"submit",class:"up-kirim"},a.t("Kirim")),c=e("p",{class:"up-catat up-galat"}),g=e("p",{class:"up-catat","aria-live":"polite"}),d=e("div",{class:"up-f"},e("label",{for:`${t}-jml`},a.t("Jumlah orang")),e("div",{class:"up-step"},o,r,p)),m=e("form",{class:h("up-surat",2)},e("div",{class:"up-f"},e("label",{for:`${t}-nama`},a.t("Nama")),n),e("fieldset",{class:"up-f"},e("legend",{},a.t("Kehadiran")),e("div",{class:"up-pilih"},e("label",{},i,e("span",{},a.t("Hadir"))),e("label",{},s,e("span",{},a.t("Tidak hadir"))))),d,e("div",{class:"up-f"},e("label",{for:`${t}-pesan`},a.t("Ucapan")),u),l,c,g);return a.rsvp({form:m,nama:n,hadir:i,tidak:s,jumlah:r,ucapan:u,kirim:l,galat:c,terkirim:g,wadahJumlah:d,kurang:o,tambah:p}),m}function Ss(a){const t=R(a),n=t.data.bagian.rsvp.isi,[i,s]=a.t2("Doa|& Ucapan"),r=n.tampilkanUcapan?a.daftarUcapan({class:"up-ucapan"},p=>e("div",{class:"up-uc up-rv"},e("b",{},p.nama),e("span",{},Gt(p.dibuatPada,t.bahasa)),e("p",{},p.teks))):null,o=F("rsvp","up-a-rsvp","atas",[e("p",{class:h("up-kecil")},a.t("Kehadiran")),e("h2",{class:h("bl-judul",1)},n.judul||`${i} ${s}`),n.pengantar?e("p",{class:h("up-p",1)},n.pengantar):null,Bs(a),r]);return e("section",{class:"up-sek up-s-rsvp"},W(a,o))}function Es(a){const n=R(a).data.bagian.amplop.isi,i=n.rekening.map((p,u)=>{const l=e("button",{type:"button",class:"up-salin"},a.t("Salin Nomor"));return a.salin(l,()=>p.nomor.replace(/\s+/g,"")),e("div",{class:h("up-rek",1+u%3)},e("p",{class:"up-kecil"},/^bank\b/i.test(p.bank)?p.bank:`Bank ${p.bank}`),e("p",{class:"up-nomor"},Ot(p.nomor)),e("p",{class:"up-an"},`${a.t("a.n.")} ${p.atasNama}`),l)}),s=a.srcGambar(n.gambarQris),r=ea(a,"kado","bl-kado",G.kado,{main:"bl-kilau",lamaMain:1600},G.ketuk,...[1,2,3,4,5].map(()=>e("i",{class:"bl-bintang"}))),o=F("hadiah","up-a-hadiah","atas",[e("p",{class:h("up-kecil")},a.t("Tanda Kasih")),e("h2",{class:h("bl-judul",1)},a.t("Amplop Digital")),e("p",{class:h("up-p",1)},n.pengantar),e("div",{class:"up-amplop-wadah",...a.ketuk("amplop")},...i,s?e("img",{class:"up-qris up-rv",src:s,alt:n.gambarQris?.alt||"QRIS",loading:"lazy"}):null,!i.length&&!s&&a.editor?e("p",{class:"up-p"},a.t("Tambah rekening atau QRIS.")):null),n.alamatKado?e("div",{class:h("up-kado",2)},e("p",{class:"up-kecil"},a.t("Alamat Kirim Kado")),e("p",{class:"up-p"},n.alamatKado)):null],[r]);return e("section",{class:"up-sek up-s-amplop"},W(a,o))}function Ls(a){const t=R(a),n=t.data.bagian.penutup.isi,[i,s]=t.pasangan,r=[i,s].filter(u=>u.namaAyah.trim()).map(u=>`${a.t("Keluarga")} ${u.namaAyah.trim()}`),o=ot(a,a.foto(t.data.bagian.sampul.isi.foto),"pasangan"),p=F("penutup","up-a-penutup","atas",[o?e("div",{class:h("up-tutup-foto"),...a.ketukFoto("sampul")},o):null,e("p",{class:h("up-p up-tutup-teks",1)},n.teks),n.salam?e("p",{class:h("up-p up-salam",1),...a.atur("salam")},n.salam):null,nn(),e("p",{class:h("up-kecil",2)},a.t("Kami yang berbahagia")),a.paskan(e("p",{class:h("bl-tutup-nama",3)},`${i.namaPanggilan} & ${s.namaPanggilan}`),28),r.length?e("p",{class:h("up-kel",3)},r[0],r[1]?e("br"):null,r[1]??null):null]);return e("section",{class:"up-sek up-s-penutup"},W(a,p))}function ja(a,t,...n){return e("section",{class:`up-sek up-lembar ${a}`,...t},e("div",{class:"up-pita up-tunda","data-gbr":"kain","aria-hidden":"true"}),e("div",{class:"up-teks-isi"},...n))}function Ts(a,t){const n=R(t).data.bagian;switch(a){case"kalender":{const i=Kt(t.acaraUtama,Ut(t));return i?ja("up-s-kalender",t.atur("kalender"),e("p",{class:h("up-kecil")},t.t("Simpan tanggalnya")),t.tautan(i,{class:h("up-tombol",1)},n.kalender.isi.teksTombol||t.t("Simpan ke Kalender")),It(t,{class:h("",2)})):null}case"video":{const i=Nt(t,n.video.isi.url,{class:h("",1)});if(!i)return null;const[s,r]=t.t2("Sepenggal|Kisah");return ja("up-s-video",t.atur("video"),e("p",{class:h("up-kecil")},t.t("Video")),e("h2",{class:h("bl-judul",1)},`${s} ${r}`),i)}case"live":{const i=t.href(n.live.isi.url);if(!i)return null;const[s,r]=t.t2("Hadir dari|Jauh");return ja("up-s-live",t.atur("live"),e("p",{class:h("up-kecil")},t.t("Siaran Langsung")),e("h2",{class:h("bl-judul",1)},`${s} ${r}`),n.live.isi.keterangan?e("p",{class:h("up-p",1)},n.live.isi.keterangan):null,t.tautan(i,{class:h("up-tombol",2)},n.live.isi.platform?`${t.t("Tonton di")} ${n.live.isi.platform}`:t.t("Tonton Siaran")))}case"dresscode":{const i=n.dresscode.isi.warna.map(Dt).filter(p=>!!p).slice(0,5);if(!n.dresscode.isi.teks&&!i.length)return null;const s=i.map(p=>{const u=$a("svg",{viewBox:"0 0 30 30","aria-hidden":"true"});return $a("circle",{cx:"15",cy:"15",r:"13.5",fill:p,stroke:z.tinta,"stroke-width":".8"},u),u}),[r,o]=t.t2("Warna|busana");return ja("up-s-busana",t.atur("dresscode"),e("p",{class:h("up-kecil")},t.t("Busana")),e("h2",{class:h("bl-judul",1)},`${r} ${o}`),n.dresscode.isi.teks?e("p",{class:h("up-p",1)},n.dresscode.isi.teks):null,s.length?e("div",{class:h("up-warna",2)},...s):null)}case"turutMengundang":{const i=n.turutMengundang.isi.nama.filter(s=>s.trim());return i.length?ja("up-s-turut",t.atur("turutMengundang"),e("p",{class:h("up-kecil")},t.t("Turut Mengundang")),...i.map((s,r)=>e("p",{class:h("up-p",1+r%3)},s))):null}default:return null}}const Ps={"candi-ki":[-430,0],"candi-ka":[430,0],wanita:[-380,40],pria:[380,40],"kamboja-ki":[-320,120],"kamboja-ka":[320,120],lantai:[0,520],bingkai:[0,260],"bingkai-ki":[-340,220],"bingkai-ka":[340,220]},Fs=new Set(["langit","gunung","sawah"]);function Ds(a){const n=ga.sampul.map(i=>{const s=Math.round(60+760*i.z**1.3),[r,o]=Ps[i.nama]??[0,0],p=`bl-buka-${i.nama}`;if(i.nama==="langit")return`@keyframes ${p}{0%{transform:none}30%{transform:translate3d(0,0,40px);opacity:1}75%,100%{transform:translate3d(0,-40px,60px);opacity:0}}
${a}.up-membuka .lp-sampul-${i.nama}{animation:${p} 1.65s cubic-bezier(.4,0,.6,1) both}`;if(Fs.has(i.nama)){const g=i.nama==="sawah"?26:30,d=i.nama==="sawah"?64:70,m=i.nama==="sawah"?680:560,k=i.nama==="sawah"?820:720;return`@keyframes ${p}{0%{transform:none;animation-timing-function:cubic-bezier(.3,0,.4,1)}${g}%{transform:translate3d(0,0,${Math.round(m/4)}px);animation-timing-function:cubic-bezier(.5,0,.5,1)}${d}%{transform:translate3d(0,${k}px,${m}px);opacity:1}${d+1}%,100%{transform:translate3d(0,${k}px,${m}px);opacity:0}}
${a}.up-membuka .lp-sampul-${i.nama}{animation:${p} 1.65s both}`}const u={"kamboja-ki":30,"kamboja-ka":34,lantai:36},l=u[i.nama]??Math.round((.02+(1-i.z)*.12)*100),c=Math.min(88,l+(u[i.nama]?40:50));return`@keyframes ${p}{0%,${l}%{transform:none;animation-timing-function:cubic-bezier(.32,0,.55,1)}${c}%{transform:translate3d(${r}px,${o}px,${s}px);opacity:1}${c+1}%,100%{transform:translate3d(${r}px,${o}px,${s}px);opacity:0}}
${a}.up-membuka .lp-sampul-${i.nama}{animation:${p} 1.65s both}`}).join(`
`);return`${a} .up-sp-seni .lp-panggung{perspective:900px;perspective-origin:50% 66%}
${a}.up-membuka .up-ptk{animation:bl-ptk-turun 1.65s cubic-bezier(.5,0,.7,1) both}
@keyframes bl-ptk-turun{to{transform:translate3d(0,1100px,0)}}
@keyframes bl-zona-naik{0%{transform:none;animation-timing-function:cubic-bezier(.5,0,.75,.4)}34%{transform:translate3d(0,-620px,0);opacity:1}35%,100%{transform:translate3d(0,-620px,0);opacity:0}}
${a}.up-membuka .up-zona{animation:bl-zona-naik 1.65s both}
/* divisi 147 (juri p1): tombol di celah gapura tidak ikut naik melewati langit di atas gunung; pudar begitu diketuk */
@keyframes bl-buka-pudar{to{opacity:0}}
${a}.up-membuka .up-z-buka{animation:bl-buka-pudar .14s ease-out both}
${n}`}function Ns(){const a=`#${ie}`,t="var(--tu-layar,720px)",n="var(--tu-lebar,360px)",i=(1024/572).toFixed(4),s=[...is,...ss,...os].map(r=>`${a} .up-muat[data-gbr="${r}"]{background-image:url("${Qa(r)}")}`).join(`
`);return`
${a}{--k:${z.kertas};--tinta:${z.tinta};--teal:${z.teal};--koral:${z.koral};--emas:${z.emas};--judul:'Bebas Neue','Oswald',Impact,sans-serif;--serif:${wt.font.serif};--sans:${wt.font.sans};background:${z.kertas};color:${z.tinta};font-family:var(--sans);-webkit-font-smoothing:antialiased}
${a} *{box-sizing:border-box}
${a} p,${a} h2,${a} h3,${a} blockquote{margin:0}
${a} .up-isi{position:relative}
${a} .up-sek{position:relative}
${a} .up-hero-kosong{height:0;overflow:hidden}
${a} .up-gbr{background-color:${z.kertas};background-repeat:no-repeat;background-size:100% 100%}
${s}
${a} .up-kecil{font-family:var(--sans);font-size:11.5px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:var(--koral)}
${a} .bl-judul{font-family:var(--judul);font-weight:400;font-size:48px;line-height:.98;letter-spacing:.02em;margin-top:8px;color:var(--tinta)}
${a} .up-p{font-size:16.5px;line-height:1.6}
${a} .bl-garis{display:block;width:120px;height:12px;margin:14px auto;background:radial-gradient(circle,var(--koral) 0 3px,transparent 3.6px) 50% 50%/12px 12px no-repeat,linear-gradient(var(--tinta),var(--tinta)) 0 50%/44px 2px no-repeat,linear-gradient(var(--tinta),var(--tinta)) 100% 50%/44px 2px no-repeat}
${a} [data-ketuk],${a} [data-atur]{cursor:pointer}

/* ---- adegan kertas: lukisan selebar layar, teks di langit krem lukisan itu sendiri */
${a} .up-kertas{position:relative;display:flex;flex-direction:column;min-height:${t};background:var(--kk,${z.kertas});overflow:hidden;overflow:clip}
${a} .up-teks{position:relative;z-index:3;flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;min-height:calc(${n} * ${i} * var(--kosong,.4))}
${a} .up-teks-isi{width:100%;max-width:440px;margin:0 auto;padding:44px 26px 18px;text-align:center}
${a} .up-seni{position:relative;flex:none;width:100%;aspect-ratio:572/1024;overflow:hidden;overflow:clip}
${a} .up-seni>.up-gbr{position:absolute;left:0;top:0;width:100%;height:100%}
${a} .up-kertas-atas .up-seni{margin-top:calc(${n} * -${i} * var(--kosong,.4))}
${a} .up-kertas-atas .up-seni>.up-gbr{-webkit-mask:linear-gradient(transparent,#000 5%);mask:linear-gradient(transparent,#000 5%)}
${gs.map(([r,o,p])=>`${a} .up-a-${r}{--kosong:${o};--kk:${p}}`).join(`
`)}

/* ---- lapis depan + gerak per lapis: transform saja (opacity milik gerak berurutan bersama) */
${a} .up-depan{position:absolute;z-index:2;display:block;background-repeat:no-repeat;background-size:100% 100%;pointer-events:none}
${a} .bl-depan-rsvp-ki{transform-origin:18% 100%}
${a} .bl-depan-rsvp-ka{transform-origin:82% 100%}
${a} .bl-depan-galeri-ki{transform-origin:40% 100%}
${a} .bl-depan-galeri-ka{transform-origin:60% 100%}
@keyframes bl-goyang-ki{from{transform:rotate(.35deg)}to{transform:rotate(-.7deg)}}
@keyframes bl-goyang-ka{from{transform:rotate(-.35deg)}to{transform:rotate(.7deg)}}
${a} .up-depan.up-depan-ki.gk-goyang{animation-name:bl-goyang-ki;animation-duration:5.6s}
${a} .up-depan.up-depan-ka.gk-goyang{animation-name:bl-goyang-ka;animation-duration:6.5s;animation-delay:-1.9s}
@keyframes bl-ayun{0%{transform:none}14%{transform:rotate(-4.5deg)}34%{transform:rotate(3.4deg)}54%{transform:rotate(-1.8deg)}74%{transform:rotate(.8deg)}100%{transform:none}}
${a} .bl-ayun .up-depan.up-depan.up-depan,${a} .bl-ayun .lp-acara-penjor-ki>.lp-g,${a} .bl-ayun .lp-acara-penjor-ka>.lp-g{animation:bl-ayun 1.9s cubic-bezier(.35,0,.3,1) both}
@media (prefers-reduced-motion:reduce){${a} .up-depan{animation:none!important;translate:none!important}}
${a} .up-lembar-hitung{position:relative;background:var(--kk);padding-top:18px}
${a} .up-lembar-hitung .up-teks-isi{padding-bottom:0}
${a} .bl-sambung .up-teks{justify-content:flex-start}
${a} .bl-sambung .up-teks-isi{padding-top:22px}

/* ---- reveal */
${a}.up-js .up-rv{opacity:0;transform:translate3d(0,14px,0);transition:opacity 1s ease calc(var(--i,0) * 110ms),transform 1.1s cubic-bezier(.22,.61,.36,1) calc(var(--i,0) * 110ms)}
${a}.up-js .up-rv.kh-on{opacity:1;transform:none}
${[1,2,3,4].map(r=>`${a} .up-i${r}{--i:${r}}`).join(`
`)}

/* ---- sampul (kotak rancang 572x1024 yang diskalakan rangka) */
${a} .up-sampul{position:relative;width:572px;height:1024px;overflow:hidden;background:${z.kertas}}
${a} .up-sp-seni{position:absolute;inset:0}
${a} .up-sp-seni>.up-gbr{position:absolute;inset:0}
${a} .up-ptk{z-index:4;color:${z.koral2}}
${fi(a)}
${gt(a,"sampul",ga.sampul,"sampul")}
${gt(a,"pembuka",ga.pembuka,"isi")}
${an.filter(r=>r!=="sampul").map(r=>gt(a,r,ga[r],"isi")).join(`
`)}
${a} .bl-berlapis .up-seni>.lp-panggung{z-index:0}
${a} .up-zona{position:absolute;z-index:6;display:flex;flex-direction:column;justify-content:flex-start;text-align:center;font-size:calc(26px * var(--up-f,1));color:var(--tinta)}
${a} .up-zona-isi{position:relative}
${a} .up-zona>.up-kabut{display:none}
${a} .up-z-sampul{font-size:calc(30px * var(--up-f,1))}
/* divisi 147: label di langit senja (mawar-lembayung, bukan krem lagi) = koral tua supaya kontras tetap >= 80 */
${a} .up-z-sampul .up-kecil,${a} .up-a-hero .up-kecil{color:#9A3D28}
${a} .bl-sp-label{font-size:.66em;letter-spacing:.42em;padding-left:.42em}
${a} .bl-sp-nama{font-family:var(--judul);font-size:3.6em;line-height:.92;letter-spacing:.02em;margin-top:.12em}
${a} .bl-sp-tgl{margin-top:.3em;font-size:.86em;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:var(--teal)}
${a} .bl-sp-garis{margin:.45em auto .35em}
${a} .bl-sp-sapa{font-size:.66em}
${a} .bl-sp-tamu{margin-top:.15em;font-size:1.05em;font-weight:600;line-height:1.2;overflow-wrap:anywhere}
${a} .bl-sp-buka{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:${mt.tinggi}px;padding:0 ${mt.bantal}px;border:0;border-radius:4px;background:var(--tinta);color:${z.kertas};font-family:var(--sans);font-size:${mt.huruf}px;font-weight:600;letter-spacing:.12em;text-indent:.12em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:4px 4px 0 var(--koral),0 6px 18px rgba(18,69,79,.35)}
${a} .bl-sp-buka::after{content:'';position:absolute;inset:-14px -18px}
${a} .up-sampul.bl-pendek{overflow:visible;transform-origin:50% 0;translate:0 var(--bl-sy,0px);scale:var(--bl-sk,1)}
${a} .up-sampul.bl-pendek .lp-panggung{overflow:visible}
${a}.up-membuka .up-sampul{background:transparent}
${Ds(a)}
${a} .up-a-hero .bl-hero-nama{font-size:52px;margin-top:6px}
${a} .up-a-hero .bl-hero-tgl{font-size:15px}
${a} .bl-sp-ketuk-foto{position:absolute;left:30%;top:58%;width:40%;height:38%;z-index:2}

/* ---- ayat */
${a} .up-ayat blockquote{font-family:var(--serif);font-size:20px;font-style:italic;line-height:1.5}
${a} .up-ayat-sumber{margin-top:14px}

/* ---- mempelai */
${a} .up-salam{font-family:var(--serif);font-style:italic;font-size:18px}
${a} .bl-plakat{position:relative;width:150px;aspect-ratio:3/4;margin:20px auto 26px;border-radius:75px 75px 3px 3px;overflow:hidden;background:#E8D6BC;box-shadow:0 0 0 5px ${z.kertas2},0 0 0 7.5px var(--tinta),0 0 0 12px ${z.kertas2},0 0 0 13.5px var(--koral)}
${a} .bl-plakat .up-ft-img,${a} .bl-plakat .up-ft-c{filter:saturate(.92) contrast(1.02)}
${a} .bl-plakat .up-ft-img{object-position:50% 25%}
${a} .bl-plakat-kosong{display:flex;align-items:center;justify-content:center;font-size:11px;letter-spacing:.2em;text-transform:uppercase}
${a} .bl-nama{font-family:var(--judul);font-size:46px;line-height:1;letter-spacing:.02em;overflow-wrap:anywhere;margin-top:12px}
${a} .bl-nama-panjang{font-size:34px}
${a} .up-ortu{margin-top:10px;font-size:16px;line-height:1.55}
${a} .up-ortu b{display:block;font-size:11px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:var(--koral);margin-bottom:4px}
${a} .up-ig{margin-top:8px;font-size:14px;letter-spacing:.06em;color:var(--teal)}

/* ---- acara: tiket */
${a} .up-acr-hari{font-family:var(--judul);font-size:30px;letter-spacing:.04em;margin-top:6px;color:var(--teal)}
${a} .up-acr-daftar{margin-top:10px}
${a} .up-acr{padding:16px 0 14px}
${a} .up-acr+.up-acr{border-top:2px dashed rgba(18,69,79,.35)}
${a} .up-acr-nama{font-family:var(--judul);font-size:28px;letter-spacing:.05em;color:var(--koral)}
${a} .up-acr-tgl{font-size:16px;font-weight:600;margin-top:4px}
${a} .up-acr-jam{font-size:17px;font-weight:600;margin-top:2px;letter-spacing:.04em}
${a} .up-acr-tempat{margin-top:6px}
${a} .up-acr-nm{font-size:17px;font-weight:600;line-height:1.3}
${a} .up-acr-al{font-size:15px;line-height:1.45;margin-top:3px}
${a} .up-peta{display:inline-flex;align-items:center;min-height:42px;margin-top:12px;padding:0 20px;border-radius:4px;background:var(--tinta);color:${z.kertas};font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;box-shadow:4px 4px 0 var(--koral)}

/* ---- benda */
${a} .up-benda{position:absolute;z-index:4;display:block;margin:0;padding:0;border:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
${a} .up-benda:focus-visible{outline:2px solid var(--koral);outline-offset:4px}
${a} .up-ajak{position:absolute;display:flex;align-items:center;gap:6px;white-space:nowrap;font-size:12px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${z.kertas};background:var(--tinta);padding:5px 11px 5px 8px;border-radius:3px;pointer-events:none}
${a} .up-ajak-titik{position:relative;display:block;width:9px;height:9px;border-radius:50%;background:${z.koral2};color:${z.koral2}}
${a} .bl-genta{left:1%;top:49%;width:30%;height:22%}
${a} .bl-genta .up-ajak{left:58%;top:-4px}
${a} .bl-dering{position:absolute;left:62%;top:58%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;border:2.5px solid ${z.emas};opacity:0}
@keyframes bl-dering{0%{opacity:.95;transform:scale(.4)}100%{opacity:0;transform:scale(2.6)}}
${a} .bl-main .bl-dering{animation:bl-dering 1.3s cubic-bezier(.2,.6,.3,1) both}
${a} .bl-main .bl-dering+.bl-dering{animation-delay:.25s}
${a} .bl-kado{left:70%;top:66%;width:27%;height:13%}
${a} .bl-kado .up-ajak{left:-6%;top:-30px}
${a} .bl-bintang{position:absolute;width:28px;height:28px;background:#F3D489;filter:drop-shadow(0 0 3px rgba(255,236,190,.9));-webkit-clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);opacity:0}
${a} .bl-bintang:nth-child(1){left:10%;top:-10%}
${a} .bl-bintang:nth-child(2){left:70%;top:-30%;width:38px;height:38px}
${a} .bl-bintang:nth-child(3){left:92%;top:30%}
${a} .bl-bintang:nth-child(4){left:40%;top:-44%;width:20px;height:20px}
${a} .bl-bintang:nth-child(5){left:-12%;top:36%;width:32px;height:32px}
@keyframes bl-bintang{0%{opacity:0;transform:scale(.2) rotate(0)}30%{opacity:1;transform:scale(1.15) rotate(40deg)}100%{opacity:0;transform:scale(.3) rotate(90deg)}}
${a} .bl-kilau .bl-bintang{animation:bl-bintang 1.1s ease both}
${a} .bl-kilau .bl-bintang:nth-child(2){animation-delay:.12s}
${a} .bl-kilau .bl-bintang:nth-child(3){animation-delay:.24s}
${a} .bl-kilau .bl-bintang:nth-child(4){animation-delay:.36s}
${a} .bl-kilau .bl-bintang:nth-child(5){animation-delay:.18s}
${a} .bl-kamboja{left:1%;top:70%;width:20%;height:12%}
${a} .bl-kamboja .up-ajak{left:30%;top:-30px}
${a} .bl-gugur{position:absolute;inset:0;z-index:3;pointer-events:none}
${a} .bl-gugur i{position:absolute;top:73%;width:20px;height:20px;border-radius:70% 0 70% 0;background:${z.koral2};opacity:0}
${a} .bl-gugur i:nth-child(odd){background:#F6E3BE}
${[8,14,6,18,11,3].map((r,o)=>`${a} .bl-gugur i:nth-child(${o+1}){left:${r}%}`).join(`
`)}
@keyframes bl-gugur{0%{opacity:0;transform:none}12%{opacity:1}100%{opacity:0;transform:translate3d(46px,170px,0) rotate(260deg)}}
${a} .bl-gugurkan .bl-gugur i{animation:bl-gugur 2.2s cubic-bezier(.3,.2,.5,1) both}
${[1,2,3,4,5,6].map(r=>`${a} .bl-gugurkan .bl-gugur i:nth-child(${r}){animation-delay:${(r*.13%.6).toFixed(2)}s}`).join(`
`)}

/* ---- foto prewedding: selalu dibingkai */
${a} .up-ft-img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${a} .up-ft-c{position:absolute;inset:0;display:block;background-color:#E8D6BC;background-repeat:no-repeat;background-size:cover;background-position:50% 30%}
${a} .bl-fc-wanita{background-position:50% 22%}
${a} .bl-fc-pria{background-position:50% 22%}
${a} .bl-fc-pasangan{background-position:50% 40%}
${a} .bl-fc-lebar{background-position:50% 60%}
${a} .bl-fc-galeri-1{background-position:50% 55%}
${a} .bl-fc-galeri-2{background-position:40% 30%}
${a} .bl-fc-galeri-3{background-position:50% 50%}
${a} .bl-fc-galeri-4{background-position:50% 45%}
${a} .up-penyela{position:relative;padding-bottom:78px}
${a} .up-lebar-wadah{padding:54px 22px 0}
${a} .up-lebar{position:relative;display:block;width:100%;aspect-ratio:16/9;margin:0;padding:0;border:0;overflow:hidden;background:#E8D6BC;cursor:zoom-in;box-shadow:0 0 0 8px ${z.kertas},0 0 0 10px var(--tinta),10px 10px 0 10px var(--koral)}
${a} .up-kisi{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}
${a} .up-kp{position:relative;display:block;margin:0;padding:0;border:0;overflow:hidden;background:#E8D6BC;cursor:zoom-in;box-shadow:0 0 0 5px ${z.kertas2},0 0 0 6.5px var(--tinta)}
${a} .up-kp-l{grid-column:1 / -1;aspect-ratio:4/3}
${a} .up-kp-t{aspect-ratio:3/4}
${a} .up-lb-foto{width:min(88vw,520px);aspect-ratio:3/4;max-height:calc(${t} - 90px);background-size:cover;background-position:50% 30%;box-shadow:0 0 0 4px ${z.kertas}}
${a} .bl-lbf-lebar{aspect-ratio:16/9}
${a} .bl-lbf-galeri-1,${a} .bl-lbf-galeri-4{aspect-ratio:4/3}
${a} .bl-lbf-galeri-3{aspect-ratio:1/1}
${a} .up-gs-tambah{display:block;margin:18px auto 0;min-height:44px;padding:0 18px;border:1.5px dashed var(--tinta);border-radius:3px;background:transparent;color:inherit;font-size:11px;letter-spacing:.18em;text-transform:uppercase}
${a} .up-lb{position:absolute;left:0;right:0;z-index:70;display:flex;align-items:center;justify-content:center;padding:28px 16px;background:rgba(10,38,44,.9)}
${a} .up-lb-isi{max-width:100%;max-height:100%;display:flex;align-items:center;justify-content:center}
${a} .up-lb-img{display:block;max-width:100%;max-height:calc(${t} - 90px);object-fit:contain;box-shadow:0 0 0 4px ${z.kertas}}
${a} .up-lb-tutup{position:absolute;right:12px;top:12px;width:44px;height:44px;border:0;border-radius:50%;background:${z.kertas};color:var(--tinta);font-size:26px;line-height:1;cursor:pointer}

/* ---- hitung mundur: papan keberangkatan + perjalanan */
${a} .up-hitung-tgl{margin-top:4px;font-size:16px;font-weight:600;letter-spacing:.04em}
${a} .up-hitung{display:flex;justify-content:center;gap:8px;margin-top:18px}
${a} .up-hitung>div{flex:1 1 0;max-width:76px;padding:10px 0 9px;border-radius:4px;background:var(--tinta);color:${z.kertas};box-shadow:3px 3px 0 var(--koral)}
${a} .up-hitung b{display:block;font-family:var(--judul);font-size:40px;font-weight:400;line-height:1;letter-spacing:.04em}
${a} .up-hitung span{display:block;margin-top:4px;font-size:10.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:${z.kertas}}
${a} .up-babak-wadah{margin-top:14px;text-align:left}
${a} .up-babak{position:relative;padding:12px 0 12px 28px}
${a} .up-babak+.up-babak{border-top:2px dashed rgba(18,69,79,.3)}
${a} .up-babak-tanda{position:absolute;left:3px;top:18px;width:14px;height:14px;border-radius:70% 0 70% 0;background:var(--koral)}
${a} .up-babak h3{font-family:var(--judul);font-size:26px;font-weight:400;letter-spacing:.03em;margin-top:2px}
${a} .up-babak .up-p{font-size:16px;margin-top:4px}

/* ---- surat RSVP */
${a} .up-surat{margin-top:18px;text-align:left}
${a} .up-f{margin-top:12px;border:0;padding:0}
${a} .up-f label,${a} .up-f legend{display:block;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--koral);margin-bottom:4px}
${a} .up-f input[type=text],${a} .up-f textarea{width:100%;padding:9px 2px;border:0;border-bottom:2px solid var(--tinta);border-radius:0;background:transparent;color:var(--tinta);font-family:var(--sans);font-size:17px}
${a} .up-f textarea{resize:vertical;background:repeating-linear-gradient(transparent 0,transparent 31px,rgba(18,69,79,.3) 31px,rgba(18,69,79,.3) 32px);line-height:32px;padding:0 2px}
${a} .up-f input::placeholder,${a} .up-f textarea::placeholder{color:rgba(18,69,79,.5)}
${a} .up-pilih{display:flex;flex-wrap:wrap;gap:10px}
${a} .up-pilih label{flex:1 1 132px;display:flex;align-items:center;gap:8px;min-height:46px;margin:0;padding:6px 12px;white-space:nowrap;border:2px solid var(--tinta);border-radius:4px;font-size:16px;font-weight:500;letter-spacing:0;text-transform:none;color:var(--tinta)}
${a} .up-pilih input{accent-color:${z.koral}}
${a} .up-step{display:flex;align-items:center;gap:8px}
${a} .up-step button{width:46px;height:46px;border:2px solid var(--tinta);border-radius:4px;background:transparent;color:inherit;font-size:20px}
${a} .up-step input{width:60px;height:46px;text-align:center;border:0;border-bottom:2px solid var(--tinta);background:transparent;color:var(--tinta);font-size:18px}
${a} .up-kirim{display:block;width:100%;min-height:52px;margin-top:20px;border:0;border-radius:4px;background:var(--tinta);color:${z.kertas};font-size:13px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;cursor:pointer;box-shadow:5px 5px 0 var(--koral)}
${a} .up-catat{margin-top:12px;font-size:15px}
${a} .up-ucapan{margin-top:24px;text-align:left}
${a} .up-uc{padding:12px 0;border-top:2px dashed rgba(18,69,79,.3)}
${a} .up-uc b{font-size:15px;letter-spacing:.02em}
${a} .up-uc span{float:right;font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--teal)}
${a} .up-uc p{margin-top:4px;font-size:16px;line-height:1.5;overflow-wrap:anywhere}

/* ---- amplop */
${a} .up-rek{margin-top:18px}
${a} .up-rek+.up-rek{padding-top:16px;border-top:2px dashed rgba(18,69,79,.3)}
${a} .up-nomor{margin-top:4px;font-family:var(--judul);font-size:36px;letter-spacing:.06em;overflow-wrap:anywhere}
${a} .up-an{margin-top:2px;font-size:15px}
${a} .up-salin,${a} .up-tombol{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin-top:10px;padding:0 20px;border:2px solid var(--tinta);border-radius:4px;background:transparent;color:var(--tinta);font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;cursor:pointer}
${a} .up-qris{display:block;width:190px;max-width:100%;margin:18px auto 0;padding:8px;background:#fff}
${a} .up-kado{margin-top:18px}

/* ---- penutup */
${a} .up-tutup-foto{position:relative;width:118px;height:150px;margin:4px auto 22px;border-radius:59px 59px 3px 3px;overflow:hidden;background:#E8D6BC;box-shadow:0 0 0 5px ${z.kertas2},0 0 0 7.5px var(--tinta),0 0 0 12px ${z.kertas2},0 0 0 13.5px var(--koral)}
${a} .up-tutup-teks{font-size:16.5px;line-height:1.6}
${a} .up-a-penutup .up-salam{margin-top:10px;font-size:17px}
${a} .bl-tutup-nama{font-family:var(--judul);font-size:50px;line-height:1;letter-spacing:.02em;margin-top:6px}
${a} .up-kel{font-size:15px;line-height:1.5;margin-top:6px}

/* ---- lembar tambahan */
${a} .up-lembar{padding-bottom:30px}
${a} .up-pita{display:none}
${a} .bl-tepi{position:absolute;left:0;right:0;bottom:-1px;height:32px;z-index:5;display:block;pointer-events:none;background:var(--bl-tepi,${z.kertas});-webkit-mask:url("${Za}tema/aset/unggulan-bali/unik/tepi-a.webp") 50% 100%/100% 100% no-repeat;mask:url("${Za}tema/aset/unggulan-bali/unik/tepi-a.webp") 50% 100%/100% 100% no-repeat}
${a} .up-lembar .up-teks-isi{padding-top:34px}
${a} .up-warna{display:flex;justify-content:center;gap:10px;margin-top:16px}
${a} .up-warna svg{width:34px;height:34px}
${a} .up-lembar .tu-ics,${a} .up-lembar .tu-video-luar{font-size:14px}

/* ---- peralihan penuh layar */
${a} .up-trans{position:absolute;left:0;right:0;top:0;height:${t};z-index:9;overflow:hidden;pointer-events:none}
${a} .up-trans *{pointer-events:none}
${a} .up-pr-kain{position:absolute;left:-12%;top:-8%;width:124%;height:116%;background-color:var(--tinta);background-repeat:no-repeat;background-size:auto 130%;background-position:30% 20%;box-shadow:16px 0 0 var(--koral)}
@keyframes up-lintas{to{transform:translate3d(118%,0,0)}}
${a} .up-trans-kain.up-jalan .up-pr-kain{animation:up-lintas 1.1s cubic-bezier(.65,0,.3,1) both}
${a} .bl-pr-belah{position:absolute;inset:0;background-color:var(--tinta);background-repeat:no-repeat;background-size:cover;background-position:50% 50%}
${a} .bl-pr-ki{-webkit-clip-path:inset(0 50% 0 0);clip-path:inset(0 50% 0 0)}
${a} .bl-pr-ka{-webkit-clip-path:inset(0 0 0 50%);clip-path:inset(0 0 0 50%)}
@keyframes bl-belah-ki{to{transform:translate3d(-52%,0,0)}}
@keyframes bl-belah-ka{to{transform:translate3d(52%,0,0)}}
${a} .bl-trans-belah.up-jalan .bl-pr-ki{animation:bl-belah-ki 1.05s cubic-bezier(.6,0,.3,1) .1s both}
${a} .bl-trans-belah.up-jalan .bl-pr-ka{animation:bl-belah-ka 1.05s cubic-bezier(.6,0,.3,1) .1s both}
${a} .up-pr-kertas{position:absolute;inset:0;background:var(--kk,${z.kertas})}
@keyframes up-pudar{to{opacity:0}}
${a} .up-trans-pudar.up-jalan .up-pr-kertas{animation:up-pudar .9s ease both}
${a} .up-dgn-pudar .up-seni>.up-gbr{transform:scale(1.06);transform-origin:50% 80%;transition:transform 1.6s cubic-bezier(.2,.7,.2,1)}
${a} .up-dgn-pudar.up-tiba .up-seni>.up-gbr{transform:none}
`}const vt=new WeakMap;function Ks(a,t){const n=Gs(a,t);return n&&Is(ms(n),t)}const Us={mempelai:1,wanita:2,pria:3,kisah:0,"kisah-atas":2,galeri:1,pembuka:3,acara:0,rsvp:2,hadiah:3};function Is(a,t){for(const n of a.querySelectorAll(".up-adegan.up-kertas-atas")){if(n.dataset.adegan!=="penutup"&&n.querySelector(":scope > .up-seni")?.append(e("i",{class:"bl-tepi","aria-hidden":"true"})),n.parentElement!==a)continue;const i=n.nextElementSibling;if(!i||i.classList.contains("sb-jalur"))continue;const s=Ke(Xt,Us[n.dataset.adegan??""]??0);if(!s)continue;const r=Ue(s,t.gerak,o=>t.padaBersih(o),ta(t.opsi).akarPengamat,!1);r.classList.add("bl-tangkai-dalam"),n.after(r)}return a}function Os(a){if(typeof getComputedStyle!="function")return;const t=[...a.querySelectorAll(".up-isi .up-sek > :not(.sb-jalur)")];for(const n of a.querySelectorAll(".bl-tepi")){const i=n.closest(".up-adegan"),s=i?t.indexOf(i):-1,r=s>=0?t[s+1]:void 0,o=r?getComputedStyle(r).backgroundColor:"";o&&!/rgba\(0, 0, 0, 0\)|transparent/.test(o)&&n.style.setProperty("--bl-tepi",o)}}function Gs(a,t){let n=vt.get(t);switch(n||vt.set(t,n={akar:null}),a){case"sampul":return bs(t);case"ayat":return hs(t);case"mempelai":return ys(t);case"acara":return vs(t);case"hitungMundur":return js(t,n);case"cerita":return zs(t,n);case"galeri":return Ms(t,n);case"rsvp":return Ss(t);case"amplop":return Es(t);case"penutup":return Ls(t);default:return Ts(a,t)}}function Rs(a,t){const n=vt.get(t);n&&(n.akar=a),Ct(a,t.opsi,Qa,g=>t.padaBersih(g)),qt(a,t),Wt(a,t,xa()==="hemat",{paralaks:3}),xi(a,t,xa()==="hemat");const i=Ht(a,t),s=ta(t.opsi),r=a.querySelector(".up-sampul"),o=(g=!1)=>{if(i(g),!r)return;const d=cs(a.clientWidth,La(s));r.classList.toggle("bl-pendek",d.pendek),r.style.setProperty("--bl-sy",`${d.geser}px`),r.style.setProperty("--bl-sk",String(d.skala))};o(!0),Os(a);const p=()=>o(),u=Tt(p);window.addEventListener("resize",u);const l=typeof ResizeObserver=="function"?new ResizeObserver(p):null;l?.observe(a),t.padaBersih(()=>{window.removeEventListener("resize",u),l?.disconnect()}),document.fonts?.ready?.then(()=>{a.isConnected&&o(!0)})}const _s=Pt({tema:wt,idAkar:ie,kelas:{js:"up-js",membuka:"up-membuka",buka:"up-terbuka",masuk:"kh-on"},selektorReveal:".up-rv",css:Ns(),durasiBuka:1650,ukuranSampul:[572,1024],kelasIsi:"up-isi",sampul:ks,bagian:Ks,sesudah:Rs,potret:{wanita:Qa(Fa.wanita),pria:Qa(Fa.pria)}}),f={krem:"#F5EEE3",krem2:"#EFE5D6",blush:"#E8C8BE",blush2:"#DDB0A3",tera:"#C98A76",tera2:"#A6573F",sage:"#A9B89F",sage2:"#8FA587",sage3:"#7F9478",emas:"#C9A66B"},B=a=>Math.round(a*10)/10;function ka(a,t,n,i,s=[1,1.35,.9,1.2,1.05]){return`<path fill="${i}" d="${le(a,t,n,s)}"/>`}function le(a,t,n,i=[1,1.35,.9,1.2,1.05],s=0,r=0){const o=t*.42,p=Array.from({length:n},(w,y)=>i[y%i.length]),u=p.reduce((w,y)=>w+y,0);let l=o*.6;const c=a-o*1.2,g=p.map((w,y)=>{const v=w/u*c,M=Math.min(v*.62,t-o*.5),P=l+v/2+s;l+=v;const T=1-Math.abs(y-(n-1)/2)/n,D=t-o*.5-M*(.35+.45*T)+r;return`M${B(P-M)} ${B(D)}a${B(M)} ${B(M)} 0 1 1 ${B(2*M)} 0a${B(M)} ${B(M)} 0 1 1 ${B(-2*M)} 0Z`}),d=t-o+r,m=o/2;return`${`M${B(m+s)} ${B(d)}H${B(a-m+s)}a${B(m)} ${B(m)} 0 0 1 0 ${B(o)}H${B(m)}a${B(m)} ${B(m)} 0 0 1 0 ${B(-o)}Z`}${g.join("")}`}function K(a,t,n,i,s,r=0){const o=a/n;let p=`M0 ${t}L0 ${B((i+s)/2)}`;for(let u=0;u<n;u++){const l=u*o,g=(u+r)%2===0?i:s;p+=`Q${B(l+o/2)} ${B(g*2-(i+s)/2)} ${B(l+o)} ${B((i+s)/2)}`}return`${p}L${a} ${t}Z`}function Da(a,t,n,i,s,r=0){const o=a/n,p=(i+s)/2;let u=`M0 0L0 ${B(p)}`;for(let l=0;l<n;l++){const c=l*o,d=(l+r)%2===0?s:i;u+=`Q${B(c+o/2)} ${B(d*2-p)} ${B(c+o)} ${B(p)}`}return`${u}L${a} 0Z`}function on(a,t,n){const i=[];for(let s=0;s<10;s++){const r=Math.PI/5*s-Math.PI/2,o=s%2?n*.45:n;i.push(`${B(a+Math.cos(r)*o)} ${B(t+Math.sin(r)*o)}`)}return`M${i.join("L")}Z`}function J(a,t,n="",i="none"){return e("i",{class:`tk-svg ${n}`.trim(),"aria-hidden":"true"},De(`<svg viewBox="${a}" preserveAspectRatio="${i}" focusable="false">${t}</svg>`))}const Mn=new Map;function Bn(a,t,n=""){const i=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a}" preserveAspectRatio="none">${t}</svg>`;let s=Mn.get(i)??null;if(!s&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&typeof Blob<"u"&&typeof navigator<"u"&&!/jsdom/i.test(navigator.userAgent))try{s=URL.createObjectURL(new Blob([i],{type:"image/svg+xml"})),Mn.set(i,s)}catch{s=null}return s?e("i",{class:`tk-svg tk-svg-img ${n}`.trim(),"aria-hidden":"true"},e("img",{src:s,alt:"",draggable:"false",decoding:"sync"})):J(a,t,n)}const ce="gk-loop gk-goyang";function Y(a,t,n,i="",s=!1,r=!1){const o=s?` ${ce}`:r?" gk-loop":"";return e("div",{class:`tk-l ${a}`,"data-lapis":t,"aria-hidden":"true",...i?{style:i}:{}},e("div",{class:`tk-g${o}`},n))}const pn=3900,jt=[{nama:"langit",kotak:[0,0,572,1024],reaksi:"",pergi:"translate3d(0,-8%,0)",mulai:250,akhir:1100,pudar:!0},{nama:"awan-jauh",kotak:[-40,404,612,520],reaksi:"translate3d(-8px,0,0)",pergi:"translate3d(0,-150%,0)",mulai:1500,akhir:3500,pudar:!0},{nama:"awan-ki",kotak:[-34,432,214,520],reaksi:"translate3d(-10px,0,0)",pergi:"translate3d(-135%,-30%,0)",mulai:1100,akhir:2700},{nama:"awan-ka",kotak:[372,452,606,534],reaksi:"translate3d(10px,0,0)",pergi:"translate3d(135%,-30%,0)",mulai:1100,akhir:2700},{nama:"bukit-jauh",kotak:[-20,446,592,1024],reaksi:"",pergi:"translate3d(0,114%,0)",mulai:1300,akhir:3500},{nama:"bukit-tengah",kotak:[-20,560,592,1024],reaksi:"",pergi:"translate3d(0,121%,0)",mulai:1100,akhir:2900},{nama:"gantung",kotak:[0,0,572,240],reaksi:"translate3d(0,-6px,0)",pergi:"translate3d(0,-115%,0)",mulai:1200,akhir:2600},{nama:"kabut",kotak:[-80,680,652,840],reaksi:"translate3d(18px,-6px,0)",pergi:"translate3d(0,70%,0)",mulai:1e3,akhir:2400,pudar:!0},{nama:"gapura",kotak:[96,494,457,981],reaksi:"scale(1.02)",pergi:"translate3d(0,125%,0) scale(1.12)",mulai:950,akhir:2350},{nama:"lentera",kotak:[98,610,478,704],reaksi:"translate3d(0,-5px,0)",pergi:"translate3d(0,-1150%,0)",mulai:700,akhir:2100},{nama:"bukit-depan",kotak:[-20,860,592,1024],reaksi:"",pergi:"translate3d(0,400%,0)",mulai:450,akhir:1500},{nama:"mawar",kotak:[-34,880,606,1052],reaksi:"translate3d(0,6px,0)",pergi:"translate3d(0,340%,0)",mulai:250,akhir:1200}],Cs={"awan-jauh":"diri","awan-ki":"diri","awan-ka":"diri",gantung:"wadah",kabut:"diri",lentera:"wadah",mawar:"diri"},Sn=2.4,Hs=[[22,118,11,"bintang",f.emas,6.1],[46,62,8,"tetes",f.tera,4.7],[34,176,8,"bintang8",f.sage3,7.3],[96,12,6,"bintang",f.emas,5.3],[148,16,5,"tetes",f.sage3,4.9],[424,14,5,"tetes",f.tera,5.6],[476,10,6,"bintang",f.emas,5],[550,148,11,"bintang",f.emas,6.6],[526,70,8,"tetes",f.sage3,5.1],[538,206,8,"bintang8",f.tera,7.4]],qs=[[14,72,9,2.6,0],[58,132,7,3.4,-1.1],[10,214,8,3,-2.2],[560,96,8,2.9,-.6],[514,168,7,3.7,-1.8],[556,236,9,3.2,-2.6]],Ws=([a,t,n,i])=>`left:${a}px;top:${t}px;width:${n-a}px;height:${i-t}px`;function Js(a,t,n){const i=[];for(let s=0;s<16;s++){const r=Math.PI/8*s-Math.PI/2,o=s%2?n*.52:n;i.push(`${B(a+Math.cos(r)*o)} ${B(t+Math.sin(r)*o)}`)}return`M${i.join("L")}Z`}const Ys=a=>a==="bintang"?on(12,12,11.5):a==="bintang8"?Js(12,12,11.5):"M12 1C18 7 18 17 12 23C6 17 6 7 12 1Z";function Vs(a){const t=Hs.map(([i,s,r,o,p,u],l)=>e("i",{class:`tk-tali${a?" gk-goyang":""}`,"data-benda":"gantung",style:`left:${i-r}px;width:${r*2}px;height:${s+r}px;animation-duration:${u}s;animation-delay:-${(l*1.7%u).toFixed(1)}s`},o==="tetes"?J("0 0 24 24",`<path d="${Ys(o)}" fill="${p}"/>`,"tk-tali-svg","xMidYMid meet"):e("i",{class:"tk-tali-gbr up-segera","data-gbr":o==="bintang"?"d141/bintang-emas":"d141/bintang-putih"}))),n=qs.map(([i,s,r,o,p])=>e("i",{class:`tk-kerlip${a?" gk-goyang":""}`,"data-benda":"kerlip",style:`left:${i-r/2}px;top:${s-r/2}px;width:${r}px;height:${r}px;animation-duration:${o}s;animation-delay:${p}s`}));return[...t,...n]}function En(a,t,n){switch(a){case"awan-jauh":return`<g opacity=".9">${ka(t*.56,n*.8,5,f.blush)}</g><g transform="translate(${B(t*.46)} ${B(n*.12)})">${ka(t*.54,n*.88,6,f.blush,[1.1,.8,1.3,1])}</g>`;case"awan-ki":case"awan-ka":return`<g transform="translate(${a==="awan-ki"?10:-10} 8)">${ka(t,n-8,4,f.blush2,a==="awan-ki"?[1.2,1,.9,1.1]:[1,1.2,1.1,1.25])}</g>${ka(t,n-6,4,"#FBF7F0",a==="awan-ki"?[1.3,1,.8,1.1]:[.9,1.25,1,1.3])}`;case"bukit-jauh":return`<path d="${K(t,n,5,30,70,1)}" fill="${f.blush}"/><path d="${K(t,n,4,96,140)}" fill="${f.tera}" opacity=".85"/><path d="${K(t,n,6,168,200,1)}" fill="${f.blush2}"/>`;case"bukit-tengah":return`<g fill="${f.krem2}"><path d="M44 136h56v-30h-56z"/><path d="M104 136h10v-58h-10z"/></g><g fill="${f.sage3}"><path d="M50 106a22 22 0 0 1 44 0z"/><path d="M103 80l6-14 6 14z"/></g><path d="M64 136v-14a8 8 0 0 1 16 0v14z" fill="${f.tera}"/><g fill="${f.sage3}"><circle cx="486" cy="112" r="20"/><circle cx="516" cy="124" r="14"/></g><g fill="${f.tera2}"><path d="M484 150h4v-22h-4z"/><path d="M514 150h4v-14h-4z"/></g><path d="${K(t,n,4,120,168,1)}" fill="${f.sage}"/><path d="${K(t,n,5,210,250)}" fill="${f.sage2}"/>`;case"bukit-depan":return`<path d="${K(t,n,3,18,58)}" fill="${f.tera}"/><path d="${K(t,n,4,54,92,1)}" fill="${f.sage2}"/><path d="${K(t,n,5,104,128)}" fill="${f.krem2}"/>`;default:return""}}const ge=[[70,940,-60,-210,140],[130,960,50,-280,-120],[96,985,-20,-330,90],[470,950,-40,-240,-160],[516,975,40,-300,130]],Zs=[f.blush2,f.tera,f.blush,f.blush2];function Qs(){return e("div",{class:"tk-percik","aria-hidden":"true"},...ge.map(([a,t],n)=>e("i",{class:`tk-pk tk-pk-${n}`,style:`left:${a}px;top:${t}px;background:${Zs[n%4]}`})))}function Xs(a,t){return jt.map(n=>{const[i,s,r,o]=n.kotak,p=r-i,u=o-s;let l;if(n.nama==="langit")l=e("i",{class:"tk-langit-kertas"});else if(n.nama==="gantung")l=e("div",{class:"tk-gantung-sampul"},...Vs(t));else if(n.nama==="kabut")l=e("i",{class:"tk-kabut-i"});else if(n.nama==="lentera"){const g=a("lentera");g.forEach((d,m)=>d.classList.add(`tk-lampu-${m?"ka":"ki"}`,...t?["gk-goyang"]:[])),l=e("div",{class:"tk-berkas"},e("i",{class:`tk-cahaya${t?" gk-goyang":""}`,"aria-hidden":"true"},e("b",{class:"tk-cahaya-i"})),...g)}else if(n.nama==="gapura"||n.nama==="mawar")l=e("div",{class:"tk-berkas"},...a(n.nama));else{const g=a(n.nama),d=n.nama==="awan-ki"||n.nama==="awan-ka";l=g.length&&d?e("div",{class:"tk-berkas"},...g):g.length?e("div",{class:"tk-berkas"},Bn(`0 0 ${p} ${u}`,En(n.nama,p,u)),...g):Bn(`0 0 ${p} ${u}`,En(n.nama,p,u))}const c=t?Cs[n.nama]:void 0;return Y(`tk-sl tk-sl-${n.nama}`,n.nama,l,Ws(n.kotak),c==="diri",c==="wadah")})}function ar(a){const t=o=>`${(o/pn*100).toFixed(2)}%`,n="cubic-bezier(.3,.05,.25,1)",i="cubic-bezier(.55,0,.3,1)",s=`transform:${a.pergi}${a.pudar?";opacity:0":""}`,r=[];if(a.reaksi&&a.mulai>160){const o=Math.min(520,Math.round(a.mulai*.7));r.push(`0%{transform:none;animation-timing-function:${n}}`,`${t(o)}{transform:${a.reaksi};animation-timing-function:linear}`,`${t(a.mulai)}{transform:${a.reaksi};animation-timing-function:${i}}`)}else r.push("0%{transform:none;animation-timing-function:linear}",`${t(a.mulai)}{transform:none;animation-timing-function:${i}}`);if(a.pudar){const o=Math.round(a.mulai+(a.akhir-a.mulai)*.65);r.push(`${t(o)}{opacity:1}`)}return r.push(`${t(a.akhir)}{${s}}`,`100%{${s}}`),`@keyframes tk-b-${a.nama}{${r.join("")}}`}function de(a,t=!1,n=!1,i=!1){const s=a%2===0,r=s&&!n,o=J("0 0 400 70",`${i?`<path d="${Da(400,46,7+a%3,18,40,a%2)}" fill="${f.blush}" opacity=".75"/>`:""}<g transform="translate(${a%2?230:20} 30)">${ka(150,40,4,f.blush)}</g>`,"tk-awan-jauh-svg"),p=e("div",{class:"tk-dekat-isi"},J("0 0 220 70",ka(220,70,3+a%2,"#FBF7F0",a%3?[1.2,.9,1.1]:[.9,1.3,1]),"tk-awan-dekat-svg"),n?null:e("i",{class:"tk-awan-lukis up-tunda","data-gbr":a%2?"d141/awan-b":"d141/awan-a"})),u=i?2+a%3:2+a%2,l=Array.from({length:u},(m,k)=>{const w=i?13:7.5,y=r?6+k*w:94-k*w,v=i?46+(k*37+a*23)%70:34+(k*37+a*23)%30,M=[f.emas,f.tera,f.sage3][(k+a)%3];return e("i",{class:`tk-gantung${t?` ${ce}`:""}`,style:`left:${y}%;height:${v}px;--tk-ayun:${(5.4+(k+a)%3*.9).toFixed(1)}s;--tk-tunda:-${(k*1.3).toFixed(1)}s`},J("0 0 24 24",`<path d="${k%2?on(12,12,11):"M12 1C18 7 18 17 12 23C6 17 6 7 12 1Z"}" fill="${M}"/>`,"tk-gantung-svg","xMidYMid meet"))}),c=Y("tk-lb tk-lb-jauh","awan-jauh",o,"",t),g=Y(`tk-lb tk-lb-dekat ${s?"tk-kanan":"tk-kiri"}`,"awan-dekat",p,"",t),d=Y("tk-lb tk-lb-gantung","gantung",e("div",{class:"tk-gantung-wadah"},...l));return e("div",{class:`tk-langit tk-v${a%6}${i?"":" tk-langit-lepas"}`,"aria-hidden":"true"},...i?[c,g,d]:[d,c,g])}function tr(a){return Y("tk-lb tk-lb-bukit","bukit-jauh",J("0 0 572 600",`<path d="${K(572,600,4+a%3,24,64,a%2)}" fill="${f.blush}" opacity=".85"/><path d="${K(572,600,5,70,104,(a+1)%2)}" fill="${f.blush2}" opacity=".7"/><path d="${K(572,600,4,128,172,a%2)}" fill="${f.sage}" opacity=".8"/><path d="${K(572,600,5,236,276,(a+1)%2)}" fill="${f.sage2}" opacity=".55"/><path d="${K(572,600,3,360,400,a%2)}" fill="${f.krem2}"/>`))}const nr=[[7,64,"tetes",f.tera],[18,80,"bintang",f.emas],[30,56,"tetes",f.sage3],[70,60,"tetes",f.sage3],[82,78,"bintang",f.emas],[93,58,"tetes",f.tera]];function er(a,t=!1){const n=nr.map(([i,s,r,o],p)=>e("i",{class:"tk-gantung tk-bank-tali",style:`left:${i}%;height:${s}px;--tk-ayun:${(4.8+p%3*.9).toFixed(1)}s;--tk-tunda:-${(p*1.1).toFixed(1)}s`},J("0 0 24 24",`<path d="${r==="bintang"?on(12,12,11):"M12 1C18 7 18 17 12 23C6 17 6 7 12 1Z"}" fill="${o}"/>`,"tk-gantung-svg","xMidYMid meet")));return e("div",{class:"tk-bank","data-benda-kertas":"bank-awan","aria-hidden":"true"},Y("tk-bk tk-bk-tali","tali",e("div",{class:"tk-gantung-wadah"},...n),"",t),Y("tk-bk tk-bk-2","bank-lukis",e("i",{class:"tk-bk-gbr up-tunda","data-gbr":"d141/awan-bank"}),"",t))}function ir(a){const t=(n,i,s,r,o=1)=>`<path class="tk-lembar" fill="${s}"${o<1?` opacity="${o}"`:""} d="${r.map(([p,u,l,c],g)=>le(u,i*l,c,[[1,1.35,.9,1.2],[1.2,.85,1.3,1],[.9,1.2,1.05,1.3]][(g+a)%3],p-a*37%60,n+i*(1-l))).join("")}"/>`;return t(0,50,f.blush,[[0,130,.85,4],[110,110,1,4],[200,150,.7,5],[330,130,.9,4]],.9)+t(12,38,"#FBF7F0",[[-10,120,.9,4],[96,100,.75,3],[180,140,1,5],[300,160,.8,4]])+t(24,26,f.krem,[[-20,120,.9,4],[80,110,1,4],[170,120,.8,5],[270,110,.95,4],[360,120,.85,4]])}function Na(a,t="naik"){const n=t==="naik"?ir(a):`<path d="${Da(400,36,6+a%3,10,30,a%2)}" fill="${f.krem2}"/><path d="${Da(400,26,8+a%2,6,20,(a+1)%2)}" fill="${f.krem}"/>`;return e("div",{class:`tk-tepi tk-tepi-${t}`,"data-benda-kertas":"tepi","data-arah":t,"aria-hidden":"true"},Y("tk-tp",`tepi-${t}`,J(t==="naik"?"0 0 400 50":"0 0 400 36",n)))}function sr(a=!1){return[Y("tk-lt tk-lt-atas","latar-awan",J("0 0 400 60",`<path d="${Da(400,40,7,10,30)}" fill="${f.krem2}"/><path d="${Da(400,30,9,6,22,1)}" fill="${f.krem}"/>`),"",a),Y("tk-lt tk-lt-bawah","latar-bukit",J("0 0 400 90",`<path d="${K(400,90,3,10,40)}" fill="${f.blush}"/><path d="${K(400,90,4,34,58,1)}" fill="${f.sage}"/><path d="${K(400,90,5,60,76)}" fill="${f.krem}"/>`))]}function rr(a,t,n){return`
/* ---- lapis kertas (divisi 71) */
${a} .tk-l{position:absolute;pointer-events:none}
/* rem (fase 2): wadah lapis sampul + bagian badan menahan tata letak/lukis di dalamnya */
${a} .up-sp-seni{contain:layout paint}
/* rem (fase 2): lapis sampul sudah jadi lapis kompositor SEBELUM diketuk (bingkai ketuk tidak membuat + melukis 12 lapis
   sekaligus: Commit/Layerize 30-50 md di ukur-4..6); dilepas bersama sampul */
${a} .tk-sl,${a} .tk-merpati,${a} .tk-pk{will-change:transform}
${a} .up-sek{contain:layout}
${a} .tk-g{position:absolute;inset:0}
${a} .tk-svg{position:absolute;inset:0;display:block}
${a} .tk-svg svg{display:block;width:100%;height:100%;overflow:visible}
${a} .tk-svg-img>img{display:block;width:100%;height:100%;-webkit-user-drag:none;user-select:none}
${a} .tk-berkas{position:absolute;inset:0}

/* sampul: kotak diorama 572x1024, bayang antar lapis (kertas potong), lapis jauh pucat */
${a} .tk-sl{z-index:1}
${a} .tk-sl .tk-svg{filter:drop-shadow(0 7px 6px rgba(90,60,40,.24))}
${a} .tk-sl-langit .tk-langit-kertas{position:absolute;inset:0;background:radial-gradient(ellipse 80% 55% at 50% 30%,#FBF6EE,${f.krem} 60%,#EEE3D3)}
${a} .tk-sl-gapura .tk-berkas>i,${a} .tk-sl-mawar .tk-berkas>i{position:absolute;display:block;background-repeat:no-repeat;background-size:100% 100%}
${a} .tk-sl-gapura .tk-berkas>i{inset:0;filter:drop-shadow(0 10px 10px rgba(80,50,35,.32))}
${a} .tk-sl-lentera .tk-berkas>.tk-lampu-ki,${a} .tk-sl-lentera .tk-berkas>.tk-lampu-ka{position:absolute;top:0;display:block;height:100%;width:11.8%;background-repeat:no-repeat;background-size:100% 100%;transform-origin:50% 0}
${a} .tk-sl-lentera .tk-lampu-ki{left:0}
${a} .tk-sl-lentera .tk-lampu-ka{right:0}
${a} .tk-sl-mawar .tk-berkas>i{bottom:0;width:30%;height:100%;background-size:contain!important;background-position:50% 100%!important;filter:drop-shadow(0 -4px 8px rgba(80,50,35,.25))}
${a} .tk-sl-mawar .tk-mw-ki{left:0;transform-origin:20% 100%}
${a} .tk-sl-mawar .tk-mw-ka{right:0;transform-origin:80% 100%}
/* keping mawar SAMPUL = potongan untaian: sisi dalamnya bertepi lurus. Topeng DIAM melunakkan sisi itu (tidak
   dianimasikan). Divisi 93: hanya sampul yang masih memakai keping lama; badan memakai rumpun utuh tanpa topeng. */
${a} .tk-sl-mawar .tk-mw-ki{-webkit-mask-image:linear-gradient(90deg,#000 70%,transparent 97%);mask-image:linear-gradient(90deg,#000 70%,transparent 97%)}
${a} .tk-sl-mawar .tk-mw-ka{-webkit-mask-image:linear-gradient(270deg,#000 70%,transparent 97%);mask-image:linear-gradient(270deg,#000 70%,transparent 97%)}
${a} .tk-sl-bukit-depan .tk-svg{filter:drop-shadow(0 -6px 8px rgba(80,50,35,.28))}
/* juri p2: alas rata awan jauh tidak terbaca sebagai lempeng saat naik (topeng DIAM) */
${a} .tk-sl-awan-jauh .tk-svg{-webkit-mask-image:linear-gradient(#000 55%,transparent 92%);mask-image:linear-gradient(#000 55%,transparent 92%)}
/* divisi 141 fase 2: lukisan kertas (latar bening, tidak diregangkan: tinggi ikut rasio berkas) */
${a} .tk-sl .tk-gb{position:absolute;display:block;background-repeat:no-repeat;background-size:100% 100%}
${a} .tk-gb-awan-ki{left:4%;bottom:0;height:100%;aspect-ratio:615/365}
${a} .tk-gb-awan-ka{right:4%;bottom:0;height:100%;aspect-ratio:656/372}
${a} .tk-gb-bukit{left:-4%;right:-4%;top:-6%;height:auto;aspect-ratio:738/348;-webkit-mask-image:linear-gradient(#000 45%,transparent 78%);mask-image:linear-gradient(#000 45%,transparent 78%)}
${a} .tk-sl-bukit-tengah .tk-gb-bukit{aspect-ratio:662/252;top:-12%}
${a} .tk-sl-mawar .tk-dn-ki,${a} .tk-sl-mawar .tk-dn-ka{bottom:22%;width:30%;height:auto;filter:drop-shadow(0 -4px 8px rgba(80,50,35,.22));-webkit-mask-image:none;mask-image:none}
${a} .tk-sl-mawar .tk-dn-ki{left:-1%;aspect-ratio:527/820;transform-origin:30% 100%}
${a} .tk-sl-mawar .tk-dn-ka{right:-1%;aspect-ratio:566/894;transform-origin:70% 100%}
${a} .tk-tali-gbr{position:absolute;left:-30%;right:-30%;bottom:-8%;aspect-ratio:1;display:block;background-repeat:no-repeat;background-size:contain;background-position:50% 100%;filter:drop-shadow(0 3px 2px rgba(90,60,40,.22))}
/* merpati: tak terlihat saat sampul diam, terbang lepas dari gapura di babak 1-2 */
${a} .tk-merpati{position:absolute;left:300px;top:500px;z-index:6;width:150px;aspect-ratio:540/514;display:block;background-repeat:no-repeat;background-size:100% 100%;opacity:0;pointer-events:none}
@keyframes tk-terbang{0%{opacity:0;transform:translate3d(-40px,60px,0) scale(.55)}14%{opacity:1}100%{opacity:1;transform:translate3d(300px,-720px,0) scale(1.05)}}
${a} .up-membuka .tk-merpati{animation:tk-terbang 2.2s cubic-bezier(.4,.05,.6,1) .15s both}
/* divisi 141: tali gantung (HTML, ayun sendiri-sendiri) + kerlip di talang samping; tidak pernah di zona teks */
${a} .tk-gantung-sampul{position:absolute;inset:0}
${a} .tk-tali{position:absolute;top:0;display:block;transform-origin:50% 0}
${a} .tk-tali::before{content:'';position:absolute;left:50%;top:0;bottom:6px;width:1.4px;margin-left:-.7px;background:${f.emas};opacity:.85}
${a} .tk-tali-svg{top:auto;bottom:0;height:auto;aspect-ratio:1;filter:drop-shadow(0 4px 3px rgba(90,60,40,.28))}
${a} .tk-kerlip{position:absolute;display:block;background:#F3DDA6;-webkit-clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);opacity:.8}
/* kabut kertas: pita krem lembut (gradien diam, tanpa blur hidup) yang melintas pelan di antara bukit dan gapura */
${a} .tk-kabut-i{position:absolute;inset:0;display:block;background:radial-gradient(ellipse 48% 42% at 30% 55%,rgba(251,246,238,.82),rgba(251,246,238,0) 70%),radial-gradient(ellipse 40% 36% at 74% 45%,rgba(251,246,238,.7),rgba(251,246,238,0) 70%)}
/* cahaya lentera: dua bulatan hangat di belakang lentera (berdenyut), menyala besar saat diketuk */
${a} .tk-cahaya{position:absolute;left:-12%;right:-12%;top:-60%;bottom:-60%;display:block;opacity:.7}
${a} .tk-cahaya-i{position:absolute;inset:0;display:block;background:radial-gradient(ellipse 9% 30% at 14.4% 54%,rgba(255,226,160,.75),rgba(255,226,160,0) 100%),radial-gradient(ellipse 9% 30% at 85.7% 54%,rgba(255,226,160,.75),rgba(255,226,160,0) 100%)}
/* kelopak memercik (babak 1 saja) */
${a} .tk-percik{position:absolute;inset:0;z-index:5;pointer-events:none}
${a} .tk-pk{position:absolute;display:block;width:15px;height:10px;margin:-5px 0 0 -7px;border-radius:60% 40% 60% 40%;opacity:0}
/* gerak hidup saat sampul diam: tiap lapis/benda tempo sendiri (transform/opacity), mati saat reduced-motion */
@keyframes tk-hanyut{from{transform:translate3d(-7px,0,0)}to{transform:translate3d(7px,0,0)}}
@keyframes tk-hanyut-kabut{from{transform:translate3d(-26px,0,0)}to{transform:translate3d(26px,0,0)}}
@keyframes tk-napas{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-3px,0)}}
@keyframes tk-geser{from{transform:translate3d(-3px,0,0)}to{transform:translate3d(3px,0,0)}}
@keyframes tk-ayun{from{transform:rotate(2.2deg)}to{transform:rotate(-2.2deg)}}
@keyframes tk-ayun-tali{from{transform:rotate(${Sn}deg)}to{transform:rotate(-${Sn}deg)}}
@keyframes tk-ayun-lampu{from{transform:rotate(3deg)}to{transform:rotate(-3deg)}}
@keyframes tk-kelip{from{opacity:.95;transform:scale(1)}to{opacity:.2;transform:scale(.55)}}
@keyframes tk-denyut{from{opacity:.5}to{opacity:1}}
@keyframes tk-goyang{from{transform:rotate(.6deg)}to{transform:rotate(-.8deg)}}
${a} .tk-tali.gk-goyang{animation-name:tk-ayun-tali}
${a} .tk-kerlip.gk-goyang{transform-origin:50% 50%;animation-name:tk-kelip}
${a} .tk-lampu-ki.gk-goyang{animation-name:tk-ayun-lampu;animation-duration:3.3s}
${a} .tk-lampu-ka.gk-goyang{animation-name:tk-ayun-lampu;animation-duration:3.9s;animation-delay:-1.4s}
${a} .tk-cahaya.gk-goyang{animation-name:tk-denyut;animation-duration:4.4s}
${a} .tk-sl-awan-jauh>.gk-goyang{animation-name:tk-hanyut;animation-duration:15s;animation-delay:-5s}
${a} .tk-sl-awan-ki>.gk-goyang{animation-name:tk-hanyut;animation-duration:9.4s}
${a} .tk-sl-awan-ka>.gk-goyang{animation-name:tk-hanyut;animation-duration:11.2s;animation-direction:alternate-reverse}
${a} .tk-sl-kabut>.gk-goyang{animation-name:tk-hanyut-kabut;animation-duration:17s}
${a} .tk-sl-mawar>.gk-goyang{transform-origin:50% 100%;animation-name:tk-napas;animation-duration:5.6s}
/* BUKAAN 3 BABAK (divisi 141): satu keyframe per lapis (reaksi → tahan → pergi), kelas ritual di sampul (jalur heavy) */
${jt.map(ar).join(`
`)}
/* rem (fase 2): animasi 3 babak SUDAH terpasang sejak sampul digambar, dijeda di 0% (= sampul diam); kelas ritual hanya
   menjalankannya. Bingkai ketuk tidak membuat 12 animasi + lapis baru sekaligus (ukur-7..12: bingkai ketuk 133-183 md). */
${jt.map(i=>`${a} .tk-sl-${i.nama}{animation:tk-b-${i.nama} ${pn}ms linear both paused}`).join(`
`)}
${a} .up-membuka .tk-sl{animation-play-state:running}
/* rem: tali tersentak sebagai SATU pembungkus (10 tali beranimasi sendiri = 10 hitung gaya per bingkai, diag-gaya-d141) */
@keyframes tk-sentak-wadah{0%{transform:none}20%{transform:translate3d(-7px,-3px,0)}45%{transform:translate3d(5px,0,0)}72%{transform:translate3d(-2px,0,0)}100%{transform:none}}
${a} .up-membuka .tk-sl-gantung>.tk-g{animation:tk-sentak-wadah 1.3s cubic-bezier(.3,.05,.25,1) both}
@keyframes tk-nyala{0%{opacity:.6;transform:scale(1)}35%{opacity:1;transform:scale(1.45)}100%{opacity:1;transform:scale(1.2)}}
${a} .up-membuka .tk-cahaya-i{animation:tk-nyala 1.1s cubic-bezier(.3,.05,.25,1) both}
@keyframes tk-sibak-ki{to{transform:translate3d(-16px,4px,0) rotate(-7deg)}}
@keyframes tk-sibak-ka{to{transform:translate3d(16px,4px,0) rotate(7deg)}}
${a} .up-membuka .tk-mw-ki{animation:tk-sibak-ki .8s cubic-bezier(.3,.05,.25,1) both}
${a} .up-membuka .tk-mw-ka{animation:tk-sibak-ka .8s cubic-bezier(.3,.05,.25,1) both}
${a} .up-membuka .tk-dn-ki{animation:tk-sibak-ki 1s cubic-bezier(.3,.05,.25,1) .05s both}
${a} .up-membuka .tk-dn-ka{animation:tk-sibak-ka 1s cubic-bezier(.3,.05,.25,1) .05s both}
${ge.map(([,,i,s,r],o)=>`@keyframes tk-pk-${o}{0%{opacity:0;transform:none}12%{opacity:1}75%{opacity:1}100%{opacity:0;transform:translate3d(${i}px,${s}px,0) rotate(${r}deg)}}
${a} .up-membuka .tk-pk-${o}{animation:tk-pk-${o} 1.4s cubic-bezier(.2,.6,.3,1) ${(.04*o+o%2*.06).toFixed(2)}s both}`).join(`
`)}
@keyframes tk-zona{to{opacity:0;transform:translate3d(0,-22px,0)}}
${a} .up-membuka .up-zona{animation:tk-zona 750ms cubic-bezier(.4,0,.6,1) 80ms both}
/* kelopak jatuh (partikel sampul, dijeda saat ketuk) ikut pergi: tidak ada benda sampul yang hilang mendadak saat sampul dibuang */
${a} .up-membuka .up-ptk{animation:tk-zona 900ms cubic-bezier(.4,0,.6,1) 1300ms both}

/* badan: langit kertas per bagian */
${a} .tk-langit{position:absolute;left:0;right:0;top:0;height:calc(${t} * 1.7903 * var(--kosong,.4) + 30px);z-index:0;pointer-events:none;overflow:hidden;overflow:clip}
${a} .tk-lb-jauh{left:-12%;right:-12%;top:0;height:64px}
/* 15 Nov: awan dekat dinaikkan ke pita atas (di samping gantungan). Dulu di 58-72% langit = tepat di belakang paragraf,
   tepi + bayangnya terhitung "latar ramai" (pendopo-ruang.spec.ts, 390 & 412 px). */
${a} .tk-lb-dekat{top:6px;width:52%;height:46px}
${a} .tk-lb-dekat.tk-kiri{left:-6%}
${a} .tk-dekat-isi{position:absolute;inset:0}
${a} .tk-awan-lukis{position:absolute;top:0;height:100%;aspect-ratio:615/365;display:block;background-repeat:no-repeat;background-size:100% 100%;filter:drop-shadow(0 5px 5px rgba(90,60,40,.22))}
${a} .tk-kiri .tk-awan-lukis{left:14%}
${a} .tk-kanan .tk-awan-lukis{right:14%}
${a} .tk-lb-dekat.tk-kanan{right:-6%}
${a} .tk-v1 .tk-lb-jauh,${a} .tk-v4 .tk-lb-jauh{top:6px}
${a} .tk-v2 .tk-lb-dekat,${a} .tk-v5 .tk-lb-dekat{top:12px;width:44%}
${a} .tk-v3 .tk-lb-dekat{top:2px}
${a} .tk-lb-dekat .tk-svg{filter:drop-shadow(0 6px 6px rgba(90,60,40,.26))}
${a} .tk-lb-jauh .tk-svg{filter:drop-shadow(0 4px 4px rgba(90,60,40,.18))}
${a} .tk-lb-gantung{left:0;right:0;top:0;height:100%}
${a} .tk-langit-lepas .tk-lb-gantung{top:34px}
/* ayat (seni di atas): langit kertas pindah ke bidang tulisan di bawah lukisan bulan */
${a} .up-a-ayat>.tk-langit{top:auto;bottom:0;height:67%;z-index:2}
${a} .tk-gantung{position:absolute;top:0;display:block;width:22px;margin-left:-11px;border-left:0;transform-origin:50% 0}
${a} .tk-gantung::before{content:'';position:absolute;left:50%;top:0;bottom:16px;width:1.2px;background:${f.emas};opacity:.8}
${a} .tk-gantung-svg{top:auto;bottom:0;height:22px;filter:drop-shadow(0 3px 2px rgba(90,60,40,.25))}
${a} .tk-gantung.gk-goyang{transform-origin:50% 0;animation-name:tk-ayun;animation-duration:var(--tk-ayun,6s);animation-delay:var(--tk-tunda,0s)}
${a} .tk-lb-dekat>.gk-goyang{animation-name:tk-hanyut;animation-duration:8.4s}
${a} .tk-lb-jauh>.gk-goyang{animation-name:tk-hanyut;animation-duration:12s;animation-delay:-4s;animation-direction:alternate-reverse}
${a} .up-seni>.tk-lb-bukit{left:-2%;right:-2%;top:40.5%;bottom:0;z-index:0}
${a} .up-seni>.tk-lb-bukit .tk-svg{filter:drop-shadow(0 -3px 4px rgba(90,60,40,.16))}
/* bank awan (divisi 141): menimpa kaki awan lukisan seni-di-atas; baris depan sewarna kertas di bawahnya */
${a} .tk-bank{position:absolute;left:-4%;right:-4%;z-index:3;pointer-events:none}
${a} .tk-bk{left:0;right:0}
${a} .tk-bk-2{top:0;bottom:0}
${a} .tk-bk-gbr{position:absolute;inset:0;display:block;background-repeat:no-repeat;background-size:114% auto;background-position:50% 0;-webkit-mask-image:linear-gradient(#000 62%,transparent 98%);mask-image:linear-gradient(#000 62%,transparent 98%)}
${a} .tk-bk-tali{top:55%;height:90px;left:4%;right:4%}
${a} .tk-bk-2>.gk-goyang{animation-name:tk-hanyut;animation-duration:8.6s}
${a} .tk-bk-tali>.gk-goyang{animation-name:tk-geser;animation-duration:5.2s}
/* divisi 93: panggung RSVP mulai lebih rendah (kertas kosong 52%); bukit jauh ikut turun supaya kakinya tertutup
   panggung, bukan berakhir sebagai garis lurus selebar layar di atas kertas */
${a} .up-a-rsvp .up-seni>.tk-lb-bukit{top:50%}
${a} .up-seni>.up-gbr{z-index:1}
${a} .up-kertas-atas .up-seni>.up-gbr[data-gbr^="lapis/"]{background-color:transparent;-webkit-mask:none;mask:none;filter:drop-shadow(0 -5px 7px rgba(90,60,40,.2))}
${a} .up-seni>.up-depan{z-index:2}

/* tepi awan (divisi 93): awan kertas sewarna halaman menutup tepi lurus lukisan; adegan melebur ke latar menerus */
${a} .tk-tepi{position:absolute;left:0;right:0;height:0;z-index:4;pointer-events:none}
${a} .tk-tepi-naik{bottom:0}
${a} .tk-tepi-juntai{top:0}
${a} .tk-tp{left:-3%;right:-3%}
${a} .tk-tepi-naik .tk-tp{bottom:-1px;height:50px}
${a} .tk-tepi-juntai .tk-tp{top:-1px;height:36px}
${a} .tk-tepi-naik .tk-svg{filter:drop-shadow(0 -4px 4px rgba(90,60,40,.2))}
${a} .tk-tepi-juntai .tk-svg{filter:drop-shadow(0 4px 4px rgba(90,60,40,.22))}

/* putaran 2: lapis LATAR kertas (langit, bukit jauh, tepi awan) DIAM saat digulir (tempo-halus: skrip gulir hanya untuk
   lapis depan); kedalaman gulir datang dari lapis depan lama (lentera, bintang, mawar) lewat mesin adegan */
@media (prefers-reduced-motion:reduce){${a} .tk-l,${a} .tk-g,${a} .tk-gantung,${a} .tk-berkas>i,${a} .tk-tali,${a} .tk-kerlip,${a} .tk-cahaya-i,${a} .tk-pk,${a} .tk-merpati{animation:none!important;translate:none!important}}
/* foto sebagai latar (penyela) */
${a} .tk-latar{position:relative;padding:0;background:${f.krem};overflow:hidden}
${a} .tk-latar .up-lebar-wadah{padding:0}
${a} .tk-latar .up-lebar{position:relative;z-index:0;isolation:isolate;aspect-ratio:auto;height:calc(${t} * 1.18);max-height:calc(${n} * .9);transform:none;box-shadow:none}
${a} .tk-latar .up-lebar .up-ft-c,${a} .tk-latar .up-lebar .up-ft-img{background-position:50% 45%;object-position:50% 45%}
${a} .tk-lt{left:-3%;right:-3%;z-index:1}
${a} .tk-lt-atas{top:-2px;height:44px}
${a} .tk-lt-atas .tk-svg{filter:drop-shadow(0 5px 4px rgba(90,60,40,.3))}
${a} .tk-lt-bawah{bottom:-2px;height:78px}
${a} .tk-lt-bawah .tk-svg{filter:drop-shadow(0 -5px 6px rgba(90,60,40,.3))}
${a} .tk-lt-atas>.gk-goyang{animation-name:tk-geser;animation-duration:7s}
`}const me="unggulan-taman",or=["sampul","mempelai","wanita","pria","pembuka","kisah","hadiah","penutup","rsvp"],pr=[...or.map(a=>`lapis/p-${a}`),"lapis/p-wanita-lubang","lapis/p-pria-lubang"],ur={wanita:[285.5,703.5,119.8,147],pria:[286,694,126.1,143.6]},lr=[85,82,501,872],zt=[572,918],ke=4,be="upTaman",za={a:[21,20,297,205],b:[227,44,435,228],c:[378,12,659,222],d:[580,49,808,223],e:[724,20,1066,203]},da=["b","c","d"],cr=["awan-a","awan-b","awan-bank","bintang-emas","bintang-putih","bukit-jauh","bukit-tengah","daun-ki","daun-ka","merpati"],Ln="/",gr=["sampul","pembuka","mempelai","wanita","pria","acara-atas","acara-bawah","acara-pita","kisah","hadiah","penutup","galeri","rsvp","atas","pintu","depan-sampul-ki","depan-sampul-ka","depan-pembuka-ki","depan-pembuka-ka","depan-hadiah-ki","depan-hadiah-ka","depan-mempelai-ki","depan-mempelai-ka","depan-kisah-ki","depan-kisah-ka","depan-penutup-ki","depan-penutup-ka","depan-acara-ki","depan-acara-ka","depan-atas-ba","depan-atas-bb","depan-atas-bc","depan-atas-bd",...pr,"lapis/gapura-sampul","lapis/gapura-tutup","elemen/mawar-ki","elemen/mawar-ka","elemen/rumpun-a","elemen/rumpun-b","elemen/rumpun-c","elemen/rumpun-d","elemen/rumpun-e",...cr.map(a=>`d141/${a}`)],dr=["foto-1-utama","foto-2-lebar","foto-3-tangan","foto-4-dekat","foto-5-jalan","foto-6-duduk","foto-7-lentera","foto-8-pria","foto-9-wanita"],ua=a=>a.startsWith("foto-")?`${Ln}contoh/unggulan-taman/${a}.jpg`:`${Ln}tema/aset/unggulan-taman/${a}.webp`,Ka={pasangan:"foto-5-jalan",wanita:"foto-9-wanita",pria:"foto-8-pria",lebar:"foto-2-lebar","galeri-1":"foto-6-duduk","galeri-2":"foto-4-dekat","galeri-3":"foto-3-tangan","galeri-4":"foto-7-lentera"},j={kertas:"#F5EEE3",kertas2:"#FAF6EE",tinta:"#3B4A3E",sage:"#7F9478",sage2:"#A9B89F",terakota:"#A6573F",blush:"#E8C8BE",emas:"#B8975A"},At={id:me,nama:"Taman Kertas",keluarga:"floral",deskripsi:"Tiga belas lukisan diorama kertas potong dengan pengantin yang sama: tiap bagian satu adegan taman mawar, dibuka dua daun pintu taman.",palet:{kertas:j.kertas,kertas2:j.kertas2,tinta:j.tinta,aksen:j.terakota,aksen2:j.sage,lain:{emas:j.emas,blush:j.blush}},font:{script:"'Cormorant Garamond','Playfair Display',Georgia,serif",serif:"'Cormorant Garamond','Playfair Display',Georgia,serif",sans:"'Jost','Plus Jakarta Sans','Helvetica Neue',Arial,sans-serif",urlStylesheet:null},pembuka:"kertas-berlapis",lapisanGerak:[],dukungTanpaFoto:!0,gaya:Object.fromEntries(fa.map(a=>[a,["adegan"]])),labelGaya:Object.fromEntries(fa.map(a=>[a,{adegan:"Adegan taman kertas"}])),kurasi:"tayang",pratinjau:"tema/pratinjau/unggulan-taman.jpg"},Z={ketuk:{id:"ketuk",en:"tap"},lentera:{id:"Nyalakan lentera",en:"Light the lanterns"},bulan:{id:"Kerlipkan bintang",en:"Make the stars twinkle"},kado:{id:"Buka kilau kado",en:"Make the gift sparkle"},lihat:{id:"Lihat foto lebih besar",en:"View larger"},album:{id:"Album Kami",en:"Our Album"},fotoSampul:{id:"Ketuk untuk memasang foto sampul (tampil di penutup)",en:"Tap to set the cover photo (shown at the closing)"}},mr=[70,34,502,428],Tn={sampul:{ki:[98,610,142,704],ka:[432,610,478,704]},mempelai:{ki:[98,610,142,704],ka:[432,610,478,704]},kisah:{ki:[98,610,142,704],ka:[432,610,478,704]},penutup:{ki:[104,616,146,702],ka:[436,616,480,702]},pembuka:{ki:[98,610,142,704],ka:[434,610,480,704]},hadiah:{ki:[96,610,142,704],ka:[432,610,478,704]}},kr={ba:[120,62,160,142],bb:[328,56,376,148],bc:[94,150,136,200],bd:[414,150,466,232]},br={ki:[0,600,150,936],ka:[424,600,572,936]},H={x0:112,x1:462,y0:236,y1:730,potong:520,sisi:28},hr=[["hero",.425,"#F5EEE2"],["mempelai",.47,"#F5EEE3"],["wanita",.41,"#F4EDE3"],["pria",.455,"#F3EBE0"],["pembuka",.47,"#F5EEE3"],["kisah",.43,"#F4EEE2"],["hadiah",.43,"#F4EDE1"],["penutup",.425,"#F5EEE3"],["rsvp",.52,"#F5EEE3"]],fr=[["ayat",.405,"#E9E0D2"],["galeri",.465,"#EDE4D4"]],$r={wanita:[188,572,386,912],pria:[170,534,404,842]},Pn=new WeakMap;function _(a){let t=Pn.get(a);if(t)return t;const n=it(a.data,a.bahasa,gi);if(n===a.data)t=a;else{const{wanita:i,pria:s}=n.pasangan;t={...a,data:n,wanita:i,pria:s,pasangan:n.bagian.mempelai.isi.urutan==="pria-dulu"?[s,i]:[i,s],acaraUtama:n.bagian.acara.isi.daftar[0]??null}}return Pn.set(a,t),t}const $=(a,t=0)=>`${a} up-rv${t?` up-i${t}`:""}`.trim(),un=a=>na(a.acaraUtama?.tanggal??"",a.bahasa),he=a=>!(a.opsi.langsungBuka??a.editor);function fe(a,t=1){const n=a.split(/\s+/).filter(Boolean);if(n.length>70)return[a];const i=[];for(let s=0,r=0;s<n.length;s+=t,r++)s&&i.push(" "),i.push(e("i",{class:"tk-kt",style:`--kd:${Math.min(r,20)}`},n.slice(s,s+t).join(" ")));return i}const pt=()=>e("i",{class:"tm-garis","aria-hidden":"true"}),L=(a,t)=>`${(a/t*100).toFixed(3)}%`,ut=a=>a.gerak&&xa()!=="hemat";function ra(a,t,n,i,s,r=[],o=`lapis/p-${t}`,p=!0){const u=e("div",{class:"up-teks"},e("div",{class:"up-teks-isi"},...s)),l=e("div",{class:"up-seni"},tr(i),Oa(o),...r,xr(i));return e("div",{class:`up-adegan up-kertas up-kertas-atas tk-diorama ${n}`,"data-adegan":t,"data-varian":String(i)},de(i,ut(a),n.includes("tk-rata-kiri")),u,l,p?Na(i):null)}function xr(a){const t=a%2===0,[n,i]=t?[527,820]:[566,894],s=150,r=Math.round(s*i/n),o=t?-28:572-s+28;return e("i",{class:`up-depan up-depan-${t?"ki":"ka"} tm-mawar tk-daun-tepi up-tunda`,"data-gbr":`d141/daun-${t?"ki":"ka"}`,"aria-hidden":"true",style:`left:${L(o,572)};top:${L(1024-r+30,1024)};width:${L(s,572)};height:${L(r,1024)}`})}function Xa(a,t,n,i,s=1024,r=0){const[o,p,u,l]=n;return e("i",{class:`up-depan up-depan-${t==="ka"?"ka":"ki"} tm-${i} up-tunda`,"data-gbr":`depan-${a}-${t}`,"aria-hidden":"true",...i==="gantung"?{"data-masuk":"atas"}:{},style:`left:${L(o,572)};top:${L(p-r,s)};width:${L(u-o,572)};height:${L(l-p,s)}`})}const _a=a=>[Xa(a,"ki",Tn[a].ki,"gantung"),Xa(a,"ka",Tn[a].ka,"gantung")];function V(a,t,n){return t}function $e(a,t,n,i=[],s=-1,r=!1,o=!1,p=!1){const u=F(a,`tm-seni-atas ${t}`,"bawah",n,i);return p&&u.append(Na(4)),o&&u.append(Na(3,"juntai")),s>=0&&(u.append(de(s,r,!1,!0)),u.classList.add("tk-diorama")),u}function yr(a,t){return e("div",{class:"up-adegan tm-bingkai up-a-acara","data-adegan":"acara"},e("div",{class:"tm-bk-seni up-gbr up-tunda","data-gbr":"acara-atas","data-gbr-lain":"acara-bawah acara-pita","aria-hidden":"true"}),e("div",{class:"tm-bk-bawah","aria-hidden":"true"},...t),e("div",{class:"tm-bk-teks"},e("div",{class:"up-teks-isi"},...a)),Na(1,"juntai"),wr(),Na(2))}function wr(){const a=za[da[0]][0],t=za[da[da.length-1]][2],n=Math.min(...da.map(r=>za[r][1])),i=Math.max(...da.map(r=>za[r][3])),s=da.map((r,o)=>{const[p,u,l,c]=za[r];return e("i",{class:`${$("tk-untai-k",o+1)} up-tunda`,"data-gbr":`elemen/rumpun-${r}`,style:`left:${L(p-a,t-a)};top:${L(u-n,i-n)};width:${L(l-p,t-a)};height:${L(c-u,i-n)}`})});return e("div",{class:"tk-untai","data-pemisah-berat":"untaian-acara","aria-hidden":"true",style:`aspect-ratio:${t-a}/${i-n}`},...s)}function vr(a){const t=r=>e("i",{class:"up-segera","data-gbr":r});if(a==="gapura")return[t("lapis/gapura-sampul")];if(a==="lentera")return[t("depan-sampul-ki"),t("depan-sampul-ka")];const n=(r,o)=>{const p=t(`d141/${r}`);return p.classList.add("tk-gb",o),p};if(a==="awan-ki")return[n("awan-a","tk-gb-awan-ki")];if(a==="awan-ka")return[n("awan-b","tk-gb-awan-ka")];if(a==="bukit-jauh")return[n("bukit-jauh","tk-gb-bukit")];if(a==="bukit-tengah")return[n("bukit-tengah","tk-gb-bukit")];if(a!=="mawar")return[];const[i,s]=[t("elemen/mawar-ki"),t("elemen/mawar-ka")];return i.classList.add("tk-mw-ki"),s.classList.add("tk-mw-ka"),[n("daun-ki","tk-dn-ki"),n("daun-ka","tk-dn-ka"),i,s]}function jr(a){const t=_(a),n=t.data.bagian.sampul.isi,[i,s]=t.pasangan,r=un(t),[o,p]=nt(n.sapaanTamu),u=a.namaTamu({class:"tm-sp-tamu"})??(p?e("p",{class:"tm-sp-tamu"},p):null),l=ut(a);return e("div",{class:"up-sampul tk-sampul"},e("div",{class:"up-sp-seni lp-panggung","data-lapis-adegan":"sampul"},...Xs(vr,l),Ft("kelopak",`${me}-sampul`,4,"up-ptk"),Qs(),e("i",{class:"tk-merpati up-segera","data-gbr":"d141/merpati","aria-hidden":"true"})),ya(mr,"up-z-sampul",e("p",{class:"up-kecil tm-sp-label"},n.judul),a.paskan(e("p",{class:"tm-sp-nama"},`${i.namaPanggilan} & ${s.namaPanggilan}`),36),r?e("p",{class:"tm-sp-tgl"},`${r.hari}, ${r.tgl} ${r.bulan} ${r.tahun}`):null,e("i",{class:"tm-garis tm-sp-garis","aria-hidden":"true"}),e("p",{class:"up-kecil tm-sp-sapa"},o),u,a.tombolBuka(e("button",{type:"button",class:"tm-sp-buka"},n.teksTombol))))}function zr(a){if(he(a))return e("section",{class:"up-sek up-hero-kosong"});const t=_(a),[n,i]=t.pasangan,s=un(t),r=a.editor?e("div",{class:"tm-sp-ketuk-foto","aria-label":Z.fotoSampul[t.bahasa],...a.ketukFoto("sampul")}):null;return e("section",{class:"up-sek up-s-hero"},ra(a,"sampul","up-a-hero",0,[e("p",{class:$("up-kecil")},t.data.bagian.sampul.isi.judul),a.paskan(e("p",{class:$("tm-sp-nama tm-hero-nama",1),...a.ketuk("nama")},`${n.namaPanggilan} & ${i.namaPanggilan}`),30),e("p",{class:$("tm-sp-tgl tm-hero-tgl",2),...a.ketuk("tanggal")},s?`${s.hari}, ${s.tgl} ${s.bulan} ${s.tahun}`:t.acaraUtama?.tanggal??"")],[r]))}function Ar(a){const t=_(a).data.bagian.ayat.isi,n=["ba","bb","bc","bd"].map(s=>Xa("atas",s,kr[s],"gantung")),i=ea(a,"bulan","tm-bulan",Z.bulan,{main:"tm-kerlip",lamaMain:1700},Z.ketuk,...[1,2,3,4,5,6].map(()=>e("i",{class:"tm-kilau"})));return e("section",{class:"up-sek up-s-ayat"},$e("atas","up-a-ayat tk-diorama",[pt(),e("div",{class:$("up-ayat",1),...a.atur("ayat")},e("blockquote",{},...fe(t.teks,4)),t.sumber.trim()?e("p",{class:"up-kecil up-ayat-sumber"},t.sumber):null)],[...n,i,er("#E9E0D2",ut(a))],-1,!1,!1,!0))}function Mr(a,t){const n=[a.namaAyah.trim(),a.namaIbu.trim()].filter(Boolean).join(" & "),i=a.urutanAnak.trim();return[i&&n?`${i} ${t}`:i,n]}function lt(a,t,n){if(!t)return null;if(t.jenis==="asli")return a.imgAsli(t,{class:`up-ft-img tm-fa-${n}`});const i=Ka[t.nama];return i?a.tandaiFoto(e("i",{class:`up-ft-c up-tunda tm-fc-${n}`,"data-gbr":i}),t):null}function Br(a){const[t,n,i,s]=ur[a],r=ke;return[t-i-r,n-s-r,t+i+r,n+s+r]}function Sr(a,t,n){const i=a.ketukFoto(n);if(t){const[l,c,g,d]=Br(n),m=`left:${L(l,572)};top:${L(c,1024)};width:${L(g-l,572)};height:${L(d-c,1024)}`;return e("div",{class:`tm-bulat tk-lubang tk-lubang-${n}`,style:m,...i},t)}const[s,r,o,p]=$r[n],u=`left:${L(s,572)};top:${L(r,1024)};width:${L(o-s,572)};height:${L(p-r,1024)}`;return a.tambahFotoOrang(n==="wanita"?a.wanita:a.pria)?e("div",{class:"tm-bulat tm-bulat-kosong",style:u,...i},e("span",{},a.t("Tambah foto"))):null}function Er(a,t){const n=t?a.wanita:a.pria,i=a.fotoBerdua();return a.fotoOrang(n)??(i&&i.sasaran===(t?"wanita":"pria")?i.info:null)}function Fn(a,t,n){const[i,s]=Mr(t,a.t("dari")),r=t.namaLengkap||t.namaPanggilan,o=(t.instagram??"").trim().replace(/^@+/,""),p=n?"wanita":"pria",u=lt(a,Er(a,n),p);return ra(a,p,`up-a-orang up-a-${p}${n?"":" tk-rata-kiri"}`,n?2:5,[e("p",{class:$("up-kecil")},a.t(n?"Mempelai wanita":"Mempelai pria")),e("p",{class:$(r.length>26?"tm-nama tm-nama-panjang":"tm-nama",1),...a.ketuk("nama")},r),i||s?e("p",{class:$("up-ortu",2),...a.ketuk("nama")},i?e("b",{},i):null,s||null):null,o?e("p",{class:$("up-ig",3)},`@${o}`):null],[Sr(a,u,p)],u?`lapis/p-${p}-lubang`:`lapis/p-${p}`)}function Lr(a){const t=_(a),n=t.data.bagian.mempelai.isi,[i,s]=t.pasangan,r=ra(a,"mempelai","up-a-mempelai",1,[n.salam?e("p",{class:$("up-p up-salam"),...a.atur("salam")},n.salam):null,pt(),n.pengantar?e("p",{class:$("up-p",1)},n.pengantar):null,e("p",{class:$("tm-judul tm-judul-nama",2)},...fe(`${i.namaPanggilan} & ${s.namaPanggilan}`))],_a("mempelai"));return e("section",{class:"up-sek up-s-mempelai"},V(a,r),V(a,Fn(a,i,i===t.wanita)),V(a,Fn(a,s,s===t.wanita)))}function Tr(a,t){const n=a.href(t.urlPeta);return n?a.tautan(n,{class:"up-peta","data-uji":wa.tombolPeta},a.t("Buka Peta")):null}function Pr(a){const t=_(a),n=t.data.bagian.acara.isi.daftar,i=n.length>0&&n.every(c=>c.tanggal===n[0].tanggal),s=i?na(n[0].tanggal,t.bahasa):null,[r,o]=a.t2("Rangkaian|Acara"),p=n.map((c,g)=>{const d=na(c.tanggal,t.bahasa);return e("div",{class:$("up-acr",2+Math.min(g,2))},e("p",{class:"up-acr-nama"},c.nama),i?null:e("p",{class:"up-acr-tgl",...a.ketuk("tanggal")},d?d.panjang:c.tanggal),e("p",{class:"up-acr-jam"},_t(c)),e("div",{class:"up-acr-tempat",...a.ketuk("lokasi")},e("p",{class:"up-acr-nm"},c.tempat),c.alamat?e("p",{class:"up-acr-al"},c.alamat):null),Tr(a,c))}),u=["ki","ka"].map(c=>Xa("acara",c,br[c],"mawar",1024-H.potong,H.potong)),l=yr([e("p",{class:$("up-kecil",1)},a.t("Waktu & Tempat")),e("h2",{class:$("tm-judul",1)},`${r} ${o}`),i?e("p",{class:$("up-acr-hari",2),...a.ketuk("tanggal")},s?s.panjang:n[0].tanggal):null,e("div",{class:"up-acr-daftar"},...p)],u);return e("section",{class:"up-sek up-s-acara"},V(a,l))}function xe(a){return a.data.bagian.cerita.aktif&&(a.data.bagian.cerita.isi.babak.length>0||a.editor)}function Fr(a,t){const n=_(a),i=()=>e("b",{},"00"),[s,r,o,p]=[i(),i(),i(),i()],u=un(n),l=Rt(n.acaraUtama),c=e("div",{class:$("up-hitung",2),role:"timer","data-uji":wa.hitungMundur,"data-target":n.acaraUtama?`${n.acaraUtama.tanggal}T${n.acaraUtama.jamMulai}`:"","aria-label":u?`${a.t("Hitung mundur ke")} ${u.tgl} ${u.bulan} ${u.tahun}`:a.t("Hitung mundur")},e("div",{},s,e("span",{},a.t("Hari"))),e("div",{},r,e("span",{},a.t("Jam"))),e("div",{},o,e("span",{},a.t("Menit"))),e("div",{},p,e("span",{},a.t("Detik")))),g=w=>(w<10?"0":"")+w,d=()=>{const w=l===null?0:Math.max(0,Math.floor((l-Date.now())/1e3));s.textContent=g(Math.floor(w/86400)),r.textContent=g(Math.floor(w%86400/3600)),o.textContent=g(Math.floor(w%3600/60)),p.textContent=g(w%60)};if(d(),l!==null){const w=setInterval(()=>c.isConnected?d():clearInterval(w),1e3);a.padaBersih(()=>clearInterval(w))}const m=ea(a,"lentera","tm-lentera-benda",Z.lentera,{nyala:"tm-nyala"},Z.ketuk,e("i",{class:"tm-sinar tm-sinar-ki"}),e("i",{class:"tm-sinar tm-sinar-ka"})),k=ra(a,"pembuka","up-a-pembuka",3,[e("p",{class:$("up-kecil")},a.t("Hitung mundur")),e("h2",{class:$("tm-judul",1)},n.data.bagian.hitungMundur.isi.judul),u?e("p",{class:$("up-hitung-tgl",1)},u.panjang):null,c],[..._a("pembuka"),m]);return e("section",{class:"up-sek up-s-hitung"},V(a,k),ln(a)==="hitungMundur"?cn(a,t):null)}function Dr(a,t){if(!xe(a))return null;const i=_(a).data.bagian.cerita.isi,s=i.babak.map((o,p)=>e("div",{class:$("up-babak",1+p%3)},e("i",{class:"up-babak-tanda","aria-hidden":"true"}),o.kapan?e("p",{class:"up-kecil"},o.kapan):null,e("h3",{},o.judul),e("p",{class:"up-p"},o.teks)));s.length||s.push(e("p",{class:"up-p"},a.t("Tulis cerita kalian di sini.")));const r=ra(a,"kisah","up-a-kisah tk-rata-kiri",4,[e("p",{class:$("up-kecil")},a.t("Kisah")),e("h2",{class:$("tm-judul",1)},i.judul),e("div",{class:"up-babak-wadah",...a.ketuk("cerita")},...s)],_a("kisah"));return e("section",{class:"up-sek up-s-cerita"},V(a,r),ln(a)==="cerita"?cn(a,t):null)}function ye(a){const t=a.data.bagian.galeri;if(!t.aktif)return{kisi:[],lebar:null};const n=[];t.isi.foto.forEach((s,r)=>{const o=a.foto(s);o&&(o.jenis==="asli"||Ka[o.nama])&&n.push({info:o,indeks:r})});let i=null;if(n.length>=5)i=n.pop()??null;else if(n.length&&n.every(s=>s.info.jenis==="contoh")){const[s,r]=a.pasangan;i={info:{jenis:"contoh",nama:"lebar",alt:`${s.namaPanggilan} & ${r.namaPanggilan}`},indeks:null}}return{kisi:n,lebar:i}}function ln(a){return xe(a)&&a.data.urutan.includes("cerita")?"cerita":a.data.bagian.hitungMundur.aktif&&a.data.urutan.includes("hitungMundur")?"hitungMundur":"galeri"}function we(a,t,n,i){return s=>{if(a.editor||!t.akar)return;s.stopPropagation();const r=n.jenis==="asli"?e("img",{class:"up-lb-img",src:n.src,alt:n.alt}):e("div",{class:`up-lb-foto up-muat tm-lbf-${i}`,"data-gbr":Ka[n.nama]??"",role:"img","aria-label":n.alt});et(t.akar,a,r,a.t("Tutup"))}}function cn(a,t){const{lebar:n}=ye(a);if(!n)return null;const i=lt(a,n.info,"lebar");if(!i)return null;const s=a.ketukFoto("galeri",n.indeks??a.data.bagian.galeri.isi.foto.length),r=e("button",{type:"button",class:"up-lebar","aria-label":Z.lihat[a.bahasa],...s},i);return r.addEventListener("click",we(a,t,n.info,"lebar")),a.editor&&r.setAttribute("tabindex","-1"),e("div",{class:"up-penyela tk-latar","data-pemisah-berat":"foto-penyela"},e("div",{class:$("up-lebar-wadah")},r),...sr(ut(a)))}function Nr(a,t,n){if(!n.length)return null;const i=Qt(n.length),s=n.map((r,o)=>{const p=r.info.jenis==="contoh"?r.info.nama:"galeri",u=lt(a,r.info,p),l=e("button",{type:"button",class:"up-kp","aria-label":Z.lihat[a.bahasa],...r.indeks===null?{}:a.ketukFoto("galeri",r.indeks)},u);l.addEventListener("click",we(a,t,r.info,p)),a.editor&&l.setAttribute("tabindex","-1");const c=e("i",{class:`tk-orn tk-orn-${o%2?"ka":"ki"} up-tunda`,"data-gbr":`elemen/rumpun-${o%2?"d":"b"}`,"aria-hidden":"true"});return e("div",{class:`tk-kp up-kp-${i[o]} up-rv`},l,c)});return e("div",{class:"up-kisi","data-jumlah":String(n.length)},...s)}function Kr(a,t){const n=_(a),i=n.data.bagian.galeri.isi.foto,{kisi:s}=ye(a),r=Nr(a,t,s),o=ln(a)==="galeri"?cn(a,t):null;if(!r&&!a.editor)return o?e("section",{class:"up-sek up-s-galeri"},e("h2",{class:"tu-sr"},a.t("Galeri")),o):null;const p=a.editor&&!s.length?e("button",{type:"button",class:"up-gs-tambah",...a.ketukFoto("galeri",i.length)},a.t("Tambah foto")):null,u=$e("galeri","up-a-galeri",[e("p",{class:$("up-kecil")},a.t("Galeri")),e("h2",{class:$("tm-judul",1)},Z.album[n.bahasa]),r,p],[],-1,!1,!0);return e("section",{class:"up-sek up-s-galeri"},o,V(a,u))}function Ur(a){const t="tm-r",n=e("input",{type:"text",id:`${t}-nama`,name:"nama",autocomplete:"off",maxlength:"60",placeholder:a.t("Nama kamu")}),i=e("input",{type:"radio",name:`${t}-hadir`,value:"ya"}),s=e("input",{type:"radio",name:`${t}-hadir`,value:"tidak"}),r=e("input",{type:"number",id:`${t}-jml`,name:"jumlah","aria-label":a.t("Jumlah orang")}),o=e("button",{type:"button","aria-label":a.t("Kurangi")},"−"),p=e("button",{type:"button","aria-label":a.t("Tambah")},"+"),u=e("textarea",{id:`${t}-pesan`,name:"ucapan",rows:"3",maxlength:"500",placeholder:a.t("Tulis doa dan ucapan")}),l=e("button",{type:"submit",class:"up-kirim"},a.t("Kirim")),c=e("p",{class:"up-catat up-galat"}),g=e("p",{class:"up-catat","aria-live":"polite"}),d=e("div",{class:"up-f"},e("label",{for:`${t}-jml`},a.t("Jumlah orang")),e("div",{class:"up-step"},o,r,p)),m=e("form",{class:$("up-surat",2)},e("div",{class:"up-f"},e("label",{for:`${t}-nama`},a.t("Nama")),n),e("fieldset",{class:"up-f"},e("legend",{},a.t("Kehadiran")),e("div",{class:"up-pilih"},e("label",{},i,e("span",{},a.t("Hadir"))),e("label",{},s,e("span",{},a.t("Tidak hadir"))))),d,e("div",{class:"up-f"},e("label",{for:`${t}-pesan`},a.t("Ucapan")),u),l,c,g);return a.rsvp({form:m,nama:n,hadir:i,tidak:s,jumlah:r,ucapan:u,kirim:l,galat:c,terkirim:g,wadahJumlah:d,kurang:o,tambah:p}),m}function Ir(a){const t=_(a),n=t.data.bagian.rsvp.isi,[i,s]=a.t2("Doa|& Ucapan"),r=n.tampilkanUcapan?a.daftarUcapan({class:"up-ucapan"},p=>e("div",{class:"up-uc up-rv"},e("b",{},p.nama),e("span",{},Gt(p.dibuatPada,t.bahasa)),e("p",{},p.teks))):null,o=ra(a,"rsvp","up-a-rsvp",0,[e("p",{class:$("up-kecil")},a.t("Kehadiran")),e("h2",{class:$("tm-judul",1)},n.judul||`${i} ${s}`),n.pengantar?e("p",{class:$("up-p",1)},n.pengantar):null,e("div",{class:"tm-surat"},Ur(a)),r]);return e("section",{class:"up-sek up-s-rsvp"},V(a,o))}function Or(a){const n=_(a).data.bagian.amplop.isi,i=n.rekening.map((p,u)=>{const l=e("button",{type:"button",class:"up-salin"},a.t("Salin Nomor"));return a.salin(l,()=>p.nomor.replace(/\s+/g,"")),e("div",{class:$("up-rek",1+u%3)},e("p",{class:"up-kecil"},/^bank\b/i.test(p.bank)?p.bank:`Bank ${p.bank}`),e("p",{class:"up-nomor"},Ot(p.nomor)),e("p",{class:"up-an"},`${a.t("a.n.")} ${p.atasNama}`),l)}),s=a.srcGambar(n.gambarQris),r=ea(a,"kado","tm-kado",Z.kado,{main:"tm-kerlip",lamaMain:1600},Z.ketuk,...[1,2,3,4,5].map(()=>e("i",{class:"tm-kilau"}))),o=ra(a,"hadiah","up-a-hadiah tk-rata-kiri",2,[e("p",{class:$("up-kecil")},a.t("Tanda Kasih")),e("h2",{class:$("tm-judul",1)},a.t("Amplop Digital")),e("p",{class:$("up-p",1)},n.pengantar),e("div",{class:"up-amplop-wadah",...a.ketuk("amplop")},...i,s?e("img",{class:"up-qris up-rv",src:s,alt:n.gambarQris?.alt||"QRIS",loading:"lazy"}):null,!i.length&&!s&&a.editor?e("p",{class:"up-p"},a.t("Tambah rekening atau QRIS.")):null),n.alamatKado?e("div",{class:$("up-kado",2)},e("p",{class:"up-kecil"},a.t("Alamat Kirim Kado")),e("p",{class:"up-p"},n.alamatKado)):null],[..._a("hadiah"),r]);return e("section",{class:"up-sek up-s-amplop"},V(a,o))}function Gr(a){const t=_(a),n=t.data.bagian.penutup.isi,[i,s]=t.pasangan,r=[i,s].filter(y=>y.namaAyah.trim()).map(y=>`${a.t("Keluarga")} ${y.namaAyah.trim()}`),o=lt(a,a.foto(t.data.bagian.sampul.isi.foto),"pasangan"),[p,u,l,c]=lr,[g,d]=zt,m=ke,k=o?e("div",{class:$("up-tutup-foto tk-gapura-foto"),...a.ketukFoto("sampul")},e("div",{class:"tk-lubang tk-lubang-gapura",style:`left:${L(p-m,g)};top:${L(u-m,d)};width:${L(l-p+2*m,g)};height:${L(c-u+2*m,d)}`},o),e("i",{class:"tk-gapura-bingkai up-tunda","data-gbr":"lapis/gapura-tutup","aria-hidden":"true"})):null,w=ra(a,"penutup","up-a-penutup",3,[k,e("p",{class:$("up-p up-tutup-teks",1)},n.teks),n.salam?e("p",{class:$("up-p up-salam",1),...a.atur("salam")},n.salam):null,pt(),e("p",{class:$("up-kecil",2)},a.t("Kami yang berbahagia")),a.paskan(e("p",{class:$("tm-tutup-nama",3)},`${i.namaPanggilan} & ${s.namaPanggilan}`),28),r.length?e("p",{class:$("up-kel",3)},r[0],r[1]?e("br"):null,r[1]??null):null],_a("penutup"),"lapis/p-penutup",!1);return e("section",{class:"up-sek up-s-penutup"},V(a,w))}function Aa(a,t,...n){return e("section",{class:`up-sek up-lembar ${a}`,...t},e("div",{class:"up-teks-isi"},pt(),...n))}function Rr(a,t){const n=_(t).data.bagian;switch(a){case"kalender":{const i=Kt(t.acaraUtama,Ut(t));return i?Aa("up-s-kalender",t.atur("kalender"),e("p",{class:$("up-kecil")},t.t("Simpan tanggalnya")),t.tautan(i,{class:$("up-tombol",1)},n.kalender.isi.teksTombol||t.t("Simpan ke Kalender")),It(t,{class:$("",2)})):null}case"video":{const i=Nt(t,n.video.isi.url,{class:$("",1)});if(!i)return null;const[s,r]=t.t2("Sepenggal|Kisah");return Aa("up-s-video",t.atur("video"),e("p",{class:$("up-kecil")},t.t("Video")),e("h2",{class:$("tm-judul",1)},`${s} ${r}`),i)}case"live":{const i=t.href(n.live.isi.url);if(!i)return null;const[s,r]=t.t2("Hadir dari|Jauh");return Aa("up-s-live",t.atur("live"),e("p",{class:$("up-kecil")},t.t("Siaran Langsung")),e("h2",{class:$("tm-judul",1)},`${s} ${r}`),n.live.isi.keterangan?e("p",{class:$("up-p",1)},n.live.isi.keterangan):null,t.tautan(i,{class:$("up-tombol",2)},n.live.isi.platform?`${t.t("Tonton di")} ${n.live.isi.platform}`:t.t("Tonton Siaran")))}case"dresscode":{const i=n.dresscode.isi.warna.map(Dt).filter(p=>!!p).slice(0,5);if(!n.dresscode.isi.teks&&!i.length)return null;const s=i.map(p=>{const u=$a("svg",{viewBox:"0 0 30 30","aria-hidden":"true"});return $a("circle",{cx:"15",cy:"15",r:"13.5",fill:p,stroke:j.tinta,"stroke-width":".8"},u),u}),[r,o]=t.t2("Warna|busana");return Aa("up-s-busana",t.atur("dresscode"),e("p",{class:$("up-kecil")},t.t("Busana")),e("h2",{class:$("tm-judul",1)},`${r} ${o}`),n.dresscode.isi.teks?e("p",{class:$("up-p",1)},n.dresscode.isi.teks):null,s.length?e("div",{class:$("up-warna",2)},...s):null)}case"turutMengundang":{const i=n.turutMengundang.isi.nama.filter(s=>s.trim());return i.length?Aa("up-s-turut",t.atur("turutMengundang"),e("p",{class:$("up-kecil")},t.t("Turut Mengundang")),...i.map((s,r)=>e("p",{class:$("up-p",1+r%3)},s))):null}default:return null}}function _r(){const a=`#${be}`,t="var(--tu-layar,720px)",n="var(--tu-lebar,360px)",i=(1024/572).toFixed(4),s=[...gr,...dr].map(p=>`${a} .up-muat[data-gbr="${p}"]{background-image:url("${ua(p)}")}`).join(`
`),r=`calc(${n} / ${572-2*H.sisi})`,o=p=>`calc(var(--fs) * ${p})`;return`
${a}{--k:${j.kertas};--tinta:${j.tinta};--sage:${j.sage};--sage2:${j.sage2};--tera:${j.terakota};--blush:${j.blush};--emas:${j.emas};--serif:${At.font.serif};--sans:${At.font.sans};background:${j.kertas};color:${j.tinta};font-family:var(--sans);-webkit-font-smoothing:antialiased}
${a} *{box-sizing:border-box}
${a} p,${a} h2,${a} h3,${a} blockquote{margin:0}
${a} .up-isi{position:relative}
${a} .up-sek{position:relative}
${a} .up-hero-kosong{height:0;overflow:hidden}
${a} .up-gbr{background-color:${j.kertas};background-repeat:no-repeat;background-size:100% 100%}
${s}
${a} .up-kecil{font-family:var(--sans);font-size:14px;font-weight:500;letter-spacing:.22em;text-transform:lowercase;color:var(--tera)}
${a} .tm-judul{font-family:var(--serif);font-weight:500;font-style:italic;font-size:44px;line-height:1.02;margin-top:6px;color:var(--tinta)}
${a} .tm-judul-nama{margin-top:16px;color:var(--tera)}
${a} .up-p{font-size:16.5px;line-height:1.65}
${a} .tm-garis{position:relative;display:block;width:96px;height:16px;margin:14px auto;background:radial-gradient(circle,var(--tera) 0 4px,transparent 4.6px) 50% 50%/16px 16px no-repeat}
${a} .tm-garis::before,${a} .tm-garis::after{content:'';position:absolute;top:3px;width:34px;height:10px;background:var(--sage)}
${a} .tm-garis::before{left:4px;border-radius:0 100% 0 100%}
${a} .tm-garis::after{right:4px;border-radius:100% 0 100% 0}
${a} [data-ketuk],${a} [data-atur]{cursor:pointer}

/* ---- adegan kertas: lukisan selebar layar, teks di kertas lukisan itu sendiri */
${a} .up-kertas{position:relative;display:flex;flex-direction:column;min-height:${t};background:var(--kk,${j.kertas});overflow:hidden;overflow:clip}
${a} .up-teks{position:relative;z-index:3;flex:1 0 auto;display:flex;flex-direction:column;justify-content:center;min-height:calc(${n} * ${i} * var(--kosong,.4))}
${a} .up-teks-isi{width:100%;max-width:440px;margin:0 auto;padding:44px 26px 18px;text-align:center}
${a} .up-seni{position:relative;flex:none;width:100%;aspect-ratio:572/1024;overflow:hidden;overflow:clip}
${a} .up-seni>.up-gbr{position:absolute;left:0;top:0;width:100%;height:100%}
${a} .up-kertas-atas .up-seni{margin-top:calc(${n} * -${i} * var(--kosong,.4))}
${a} .up-kertas-atas .up-seni>.up-gbr{-webkit-mask:linear-gradient(transparent,#000 5%);mask:linear-gradient(transparent,#000 5%)}
${hr.map(([p,u,l])=>`${a} .up-a-${p}{--kosong:${u};--kk:${l}}`).join(`
`)}
/* pola B: seni di atas, teks di kertas kosong di bawahnya (lukisan memudar ke kertas) */
${a} .tm-seni-atas .up-seni{margin-bottom:calc(${n} * -${i} * (1 - var(--seni,.4)))}
${a} .tm-seni-atas .up-seni>.up-gbr{-webkit-mask:linear-gradient(#000 92%,transparent);mask:linear-gradient(#000 92%,transparent)}
${a} .tm-seni-atas .up-teks{justify-content:center;min-height:calc(${n} * ${i} * (1 - var(--seni,.4)))}
${a} .tm-seni-atas .up-teks-isi{padding-top:8px;padding-bottom:56px}
${fr.map(([p,u,l])=>`${a} .up-a-${p}{--seni:${u};--kk:${l}}`).join(`
`)}

/* ---- pola C: bingkai acara yang memanjang (atas lengkung + pita tiang diulang + bawah rumpun mawar) */
${a} .tm-bingkai{position:relative;--fs:${r};background:${j.kertas};overflow:hidden}
${a} .tm-bk-seni,${a} .tm-bk-bawah{position:absolute;left:${o(-28)};width:${o(572)}}
${a} .tm-bk-seni{top:0;bottom:0;background-color:#EDE3D3;background-repeat:no-repeat,no-repeat,repeat-y;background-size:100% auto,100% auto,100% auto;background-position:50% 0,50% 100%,50% 0}
${a} .tm-bk-seni.up-muat{background-image:url("${ua("acara-atas")}"),url("${ua("acara-bawah")}"),url("${ua("acara-pita")}")}
${a} .tm-bk-bawah{bottom:0;height:${o(1024-H.potong)};overflow:hidden}
${a} .tm-bk-teks{position:relative;z-index:3;min-height:${o(1024)};padding:${o(H.y0)} ${o(572-H.sisi-H.x1)} ${o(1024-H.y1)} ${o(H.x0-H.sisi)}}
${a} .tm-bk-teks .up-teks-isi{padding:0 4px}

/* ---- lapis depan + gerak per lapis: transform saja (opacity milik gerak berurutan bersama) */
${a} .up-depan{position:absolute;z-index:2;display:block;background-repeat:no-repeat;background-size:100% 100%;pointer-events:none}
${a} .tm-gantung{transform-origin:50% 0}
${a} .tm-mawar.up-depan-ki{transform-origin:30% 100%}
${a} .tm-mawar.up-depan-ka{transform-origin:70% 100%}
@keyframes tm-ayun{from{transform:rotate(2.4deg)}to{transform:rotate(-2.4deg)}}
@keyframes tm-goyang-mawar{from{transform:rotate(.4deg)}to{transform:rotate(-.6deg)}}
${a} .tm-gantung.gk-goyang{animation-name:tm-ayun;animation-duration:3.1s}
${a} .tm-gantung.up-depan-ka.gk-goyang{animation-duration:3.7s;animation-delay:-1.3s}
${a} .tm-mawar.gk-goyang{animation-name:tm-goyang-mawar;animation-duration:6.1s}
${a} .tm-mawar.up-depan-ka.gk-goyang{animation-duration:6.9s;animation-delay:-2.2s}
@media (prefers-reduced-motion:reduce){${a} .up-depan{animation:none!important;translate:none!important}}

/* ---- reveal */
${a}.up-js .up-rv{opacity:0;transform:translate3d(0,14px,0);transition:opacity 1s ease calc(var(--i,0) * 110ms),transform 1.1s cubic-bezier(.22,.61,.36,1) calc(var(--i,0) * 110ms)}
${a}.up-js .up-rv.kh-on{opacity:1;transform:none}
${[1,2,3,4].map(p=>`${a} .up-i${p}{--i:${p}}`).join(`
`)}

/* ---- sampul (kotak rancang 572x1024 yang diskalakan rangka) */
${a} .up-sampul{position:relative;width:572px;height:1024px;overflow:hidden;background:${j.kertas}}
${a} .up-sp-seni{position:absolute;inset:0}
${a} .up-sp-seni>.up-gbr{position:absolute;inset:0}
${a} .up-ptk{z-index:4;color:${j.blush}}
${a} .up-zona{position:absolute;z-index:6;display:flex;flex-direction:column;justify-content:flex-start;text-align:center;font-size:calc(26px * var(--up-f,1));color:var(--tinta)}
${a} .up-zona-isi{position:relative}
${a} .up-zona>.up-kabut{display:none}
${a} .tm-sp-label{font-size:.66em;letter-spacing:.38em}
${a} .tm-sp-nama{font-family:var(--serif);font-style:italic;font-weight:500;font-size:3.6em;line-height:1;margin-top:.12em;color:var(--tera)}
${a} .tm-sp-tgl{margin-top:.25em;font-size:.82em;font-weight:500;letter-spacing:.16em;color:var(--sage)}
${a} .tm-sp-garis{margin:.55em auto .45em}
${a} .tm-sp-sapa{font-size:.62em}
${a} .tm-sp-tamu{margin-top:.15em;font-family:var(--serif);font-size:1.25em;font-weight:600;line-height:1.2;overflow-wrap:anywhere}
${a} .tm-sp-buka{display:inline-flex;align-items:center;justify-content:center;min-height:64px;margin-top:.7em;padding:0 44px;border:0;border-radius:32px 32px 8px 8px;background:var(--sage);color:${j.kertas2};font-family:var(--sans);font-size:20px;font-weight:500;letter-spacing:.24em;text-transform:lowercase;white-space:nowrap;cursor:pointer;box-shadow:0 0 0 4px ${j.kertas},0 0 0 5.5px var(--sage2),0 12px 18px -8px rgba(70,60,45,.45)}
${a} .up-tirai{position:absolute;inset:0;z-index:9;pointer-events:none;overflow:hidden}
${a} .tm-pt{position:absolute;inset:0;background-size:100% 100%;opacity:0}
${a} .tm-pt-ki{-webkit-clip-path:inset(0 50% 0 0);clip-path:inset(0 50% 0 0);transform-origin:0 50%}
${a} .tm-pt-ka{-webkit-clip-path:inset(0 0 0 50%);clip-path:inset(0 0 0 50%);transform-origin:100% 50%}
${a} .up-cahaya{position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse 40% 60% at 50% 55%,rgba(255,246,226,.98),rgba(246,226,196,.65) 45%,rgba(246,226,196,0) 80%)}
@keyframes tm-tr-ki{0%{opacity:1;transform:translate3d(-101%,0,0);animation-timing-function:cubic-bezier(.3,.8,.35,1)}26%{opacity:1;transform:none}46%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.55,0,.35,1)}88%{opacity:1;transform:perspective(1300px) rotateY(78deg)}100%{opacity:0;transform:perspective(1300px) rotateY(86deg)}}
@keyframes tm-tr-ka{0%{opacity:1;transform:translate3d(101%,0,0);animation-timing-function:cubic-bezier(.3,.8,.35,1)}26%{opacity:1;transform:none}46%{opacity:1;transform:none;animation-timing-function:cubic-bezier(.55,0,.35,1)}88%{opacity:1;transform:perspective(1300px) rotateY(-78deg)}100%{opacity:0;transform:perspective(1300px) rotateY(-86deg)}}
@keyframes up-ch{0%,40%{opacity:0}62%{opacity:1}100%{opacity:0}}
@keyframes up-hilang{0%,30%{opacity:1}40%,100%{opacity:0}}
@keyframes up-hilang-cepat{0%{opacity:1}18%,100%{opacity:0}}
${a} .up-membuka .up-sampul{background:transparent}
${a}.up-membuka .tm-pt{will-change:transform}
${a}.up-membuka .tm-pt-ki{animation:tm-tr-ki 1.6s both}
${a}.up-membuka .tm-pt-ka{animation:tm-tr-ka 1.6s both}
${a}.up-membuka .up-cahaya{animation:up-ch 1.6s ease both}
/* layar pendek (divisi 141, ukur-atas 375x550 atas -39 px, sama dengan versi lama): kanvas sampul diskala selebar layar
   dan dipotong rata atas-bawah sebanyak 512 - 286 x tinggi/lebar px rancang; zona teks turun sejauh potongan + 12
   (margin, bukan transform: transform zona milik animasi babak 1) */
@media (min-aspect-ratio:29/50){${a} .up-z-sampul{margin-top:8px}}
@media (min-aspect-ratio:3/5){${a} .up-z-sampul{margin-top:36px}}
@media (min-aspect-ratio:5/8){${a} .up-z-sampul{margin-top:60px}}
@media (min-aspect-ratio:13/20){${a} .up-z-sampul{margin-top:82px}}
@media (min-aspect-ratio:27/40){${a} .up-z-sampul{margin-top:102px}}
@media (min-aspect-ratio:7/10){${a} .up-z-sampul{margin-top:116px}}
${a} .up-a-hero .tm-hero-nama{font-size:54px;margin-top:6px}
${a} .up-a-hero .tm-hero-tgl{font-size:15px}
${a} .tm-sp-ketuk-foto{position:absolute;left:30%;top:58%;width:40%;height:38%;z-index:2}

/* ---- halaman pertama: babak 3 bukaan (divisi 141). Kelas ritual dipasang rangka di wadah \`data-tu-ritual\` ini.
   Semua gerak selesai <= 3,9 dtk (sebelum kelas dicabut), hanya transform + opacity. */
/* rem (divisi 141, \`diag-gaya-d141.mjs\`): gerak hidup BADAN yang terlihat di balik sampul dihitung ulang gayanya tiap
   bingkai selama bukaan (±130 elemen, 20-40 md CPU 4x). Selama sampul ada (diam + ritual) dijeda: badan tertutup sampul;
   jalan lagi begitu akar tu-buka. */
${a}:not(.tu-buka) .up-isi .gk-loop,${a}:not(.tu-buka) .up-isi .gk-goyang{animation-play-state:paused}
@keyframes tk-kata{from{opacity:0;transform:translate3d(0,16px,0)}}
@keyframes tk-h1-lukis{from{transform:translate3d(0,-2%,0)}}
@keyframes tk-h1-naik{from{transform:translate3d(0,46px,0)}}
@keyframes tk-h1-turun{from{transform:translate3d(0,-40px,0)}}
/* potongan kata = inline (baris patah wajar, v4: inline-block memutus "jenismu" sendirian); masuk lewat opacity saja */
${a} .tk-kt{display:inline}
@keyframes tk-kata-op{from{opacity:0}}
${a} .tk-h1.up-membuka .up-seni>.up-gbr{animation:tk-h1-lukis 1.6s cubic-bezier(.22,.61,.36,1) 2.2s both}
${a} .tk-h1.up-membuka .tk-lb-bukit{animation:tk-h1-naik 1.4s cubic-bezier(.22,.61,.36,1) 2.4s both}
/* juri p2: bank awan DIAM menutup kaki langit bulan sejak awal (dulu naik 46 px = garis lurus langit/bank y 220 terlihat) */
${a} .tk-h1.up-membuka .tk-langit .tk-l{animation:tk-h1-turun 1.2s cubic-bezier(.22,.61,.36,1) 2.6s both}
${a} .tk-h1.up-membuka .tk-h1-b{animation:tk-kata .7s cubic-bezier(.22,.61,.36,1) calc(2.7s + var(--hd,0) * .12s) both}
${a} .tk-h1.up-membuka .tk-h1-b.tk-ada-kata{animation:none}
${a} .tk-h1.up-membuka .tk-kt{animation:tk-kata-op .55s cubic-bezier(.22,.61,.36,1) calc(2.7s + var(--hd,0) * .12s + var(--kd,0) * .06s) both}
@media (prefers-reduced-motion:reduce){${a} .tk-h1 .up-gbr,${a} .tk-h1 .tk-l,${a} .tk-h1-b,${a} .tk-kt{animation:none!important}}

/* ---- ayat */
${a} .up-a-ayat .tk-bank{top:25%;height:calc(${n} * 1.08 * 280 / 734)}
/* ringkas: tinggi mengikuti isi (dulu selayar penuh = ±90 px kertas kosong di atas + di bawah ayat), kaki ditutup tepi awan */
${a} .up-a-ayat.tk-diorama{min-height:calc(${n} * ${i})}
${a} .up-a-ayat.tk-diorama .up-teks{min-height:0;flex:none}
${a} .up-a-ayat.tk-diorama .up-teks-isi{padding-top:88px;padding-bottom:72px}
${a} .up-ayat blockquote{font-family:var(--serif);font-size:21px;font-style:italic;font-weight:500;line-height:1.5}
${a} .up-ayat-sumber{margin-top:14px;letter-spacing:.2em;text-transform:none}

/* ---- mempelai: foto di dalam karangan */
${a} .up-salam{font-family:var(--serif);font-style:italic;font-weight:600;font-size:19px}
${a} .tm-bulat{position:absolute;z-index:3;overflow:hidden}
${a} .tk-lubang{position:absolute;z-index:0;isolation:isolate;overflow:hidden;background:#E3BFB2}
${a} .tk-lubang-wanita,${a} .tk-lubang-pria{border-radius:50%}
${a} .tm-bulat .up-ft-img,${a} .tm-bulat .up-ft-c{filter:saturate(.9) contrast(1.02) sepia(.06)}
${a} .tm-bulat .up-ft-img{object-position:50% 22%}
${a} .tm-bulat-kosong{display:flex;align-items:center;justify-content:center;font-size:14px;letter-spacing:.2em;background:rgba(245,238,227,.7);border:2px dashed var(--sage)}
${a} .tm-nama{font-family:var(--serif);font-style:italic;font-weight:500;font-size:44px;line-height:1.04;overflow-wrap:anywhere;margin-top:10px;color:var(--tera)}
${a} .tm-nama-panjang{font-size:34px}
${a} .up-ortu{margin-top:10px;font-size:16px;line-height:1.55}
${a} .up-ortu b{display:block;font-size:14px;font-weight:500;letter-spacing:.18em;text-transform:lowercase;color:var(--sage);margin-bottom:4px}
${a} .up-ig{margin-top:8px;font-size:14px;letter-spacing:.06em;color:var(--sage)}

/* ---- acara */
${a} .up-acr-hari{font-family:var(--serif);font-style:italic;font-weight:600;font-size:22px;margin-top:8px;color:var(--sage)}
${a} .up-acr-daftar{margin-top:8px}
${a} .up-acr{padding:16px 0 14px}
${a} .up-acr+.up-acr{background:radial-gradient(circle,var(--tera) 0 2.5px,transparent 3px) 50% 0/14px 6px no-repeat}
${a} .up-acr-nama{font-family:var(--serif);font-style:italic;font-weight:600;font-size:28px;color:var(--tera)}
${a} .up-acr-tgl{font-size:16px;font-weight:500;margin-top:4px}
${a} .up-acr-jam{font-size:17px;font-weight:500;margin-top:2px;letter-spacing:.04em}
${a} .up-acr-tempat{margin-top:6px}
${a} .up-acr-nm{font-size:17px;font-weight:600;line-height:1.3}
${a} .up-acr-al{font-size:15px;line-height:1.45;margin-top:3px}
${a} .up-peta{display:inline-flex;align-items:center;min-height:44px;margin-top:12px;padding:0 22px;border-radius:22px 22px 6px 6px;background:var(--sage);color:${j.kertas2};font-size:14px;font-weight:500;letter-spacing:.16em;text-transform:lowercase;text-decoration:none;box-shadow:0 8px 14px -8px rgba(70,60,45,.5)}

/* ---- benda */
${a} .up-benda{position:absolute;z-index:4;display:block;margin:0;padding:0;border:0;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent}
${a} .up-benda:focus-visible{outline:2px solid var(--tera);outline-offset:4px}
${a} .up-ajak{position:absolute;display:flex;align-items:center;gap:6px;white-space:nowrap;font-size:14px;font-weight:500;letter-spacing:.12em;text-transform:lowercase;color:${j.kertas2};background:var(--sage);padding:5px 11px 5px 8px;border-radius:12px 12px 4px 4px;pointer-events:none}
${a} .up-ajak-titik{position:relative;display:block;width:9px;height:9px;border-radius:50%;background:${j.blush};color:${j.blush}}
${a} .tm-bulan{left:30%;top:7%;width:36%;height:21%}
${a} .tm-bulan .up-ajak{left:62%;top:58%}
${a} .tm-kado{left:40%;top:64%;width:26%;height:12%}
${a} .tm-kado .up-ajak{left:10%;top:-30px}
${a} .tm-kilau{position:absolute;width:24px;height:24px;background:#F6E2B0;filter:drop-shadow(0 0 4px rgba(255,240,200,.95));-webkit-clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);opacity:0}
${a} .tm-kilau:nth-child(1){left:8%;top:6%}
${a} .tm-kilau:nth-child(2){left:72%;top:-6%;width:32px;height:32px}
${a} .tm-kilau:nth-child(3){left:90%;top:44%}
${a} .tm-kilau:nth-child(4){left:42%;top:-14%;width:18px;height:18px}
${a} .tm-kilau:nth-child(5){left:-6%;top:52%;width:28px;height:28px}
${a} .tm-kilau:nth-child(6){left:56%;top:82%;width:20px;height:20px}
@keyframes tm-kilau{0%{opacity:0;transform:scale(.2) rotate(0)}30%{opacity:1;transform:scale(1.15) rotate(40deg)}100%{opacity:0;transform:scale(.3) rotate(90deg)}}
${a} .tm-kerlip .tm-kilau{animation:tm-kilau 1.1s ease both}
${[2,3,4,5,6].map(p=>`${a} .tm-kerlip .tm-kilau:nth-child(${p}){animation-delay:${(p*.11%.5).toFixed(2)}s}`).join(`
`)}
${a} .tm-lentera-benda{left:12%;top:58%;width:76%;height:12%}
${a} .tm-lentera-benda .up-ajak{left:6%;top:-32px}
${a} .tm-sinar{position:absolute;top:-60%;width:30%;height:220%;border-radius:50%;background:radial-gradient(circle,rgba(255,236,170,.98),rgba(255,214,130,.6) 30%,rgba(255,214,130,0) 68%);opacity:0;transition:opacity .9s ease}
${a} .tm-sinar-ki{left:-3.2%}
${a} .tm-sinar-ka{left:74.5%}
${a} .tm-nyala .tm-sinar{opacity:1}

/* ---- foto prewedding: selalu dibingkai kertas */
${a} .up-ft-img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
${a} .up-ft-c{position:absolute;inset:0;display:block;background-color:#E3D6C4;background-repeat:no-repeat;background-size:cover;background-position:50% 30%}
${a} .tm-fc-wanita{background-position:50% 18%}
${a} .tm-fc-pria{background-position:50% 18%}
${a} .tm-fc-pasangan{background-position:50% 45%}
${a} .tm-fc-lebar{background-position:50% 55%}
${a} .tm-fc-galeri-1{background-position:50% 50%}
${a} .tm-fc-galeri-2{background-position:45% 30%}
${a} .tm-fc-galeri-3{background-position:50% 50%}
${a} .tm-fc-galeri-4{background-position:50% 40%}
${a} .up-penyela{position:relative;background:${j.kertas2};padding-bottom:40px;overflow:hidden}
${a} .up-lebar-wadah{padding:34px 24px 0}
${a} .up-lebar{position:relative;display:block;width:100%;aspect-ratio:16/9;margin:0;padding:0;border:0;overflow:hidden;background:#E3D6C4;cursor:zoom-in;transform:rotate(-1.2deg);box-shadow:0 0 0 9px ${j.kertas2},0 0 0 10px rgba(127,148,120,.55),0 18px 26px -10px rgba(70,60,45,.45)}
${a} .up-kisi{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:22px}
${a} .tk-kp{position:relative;margin-bottom:30px}
${a} .up-kp{position:relative;display:block;width:100%;height:100%;margin:0;padding:0;border:0;overflow:hidden;background:#E3D6C4;cursor:zoom-in;border-radius:10px 10px 4px 4px;box-shadow:0 0 0 6px ${j.kertas2},0 0 0 7.5px var(--sage2),0 12px 18px -8px rgba(70,60,45,.45)}
${a} .up-kp-l{grid-column:1 / -1;aspect-ratio:4/3}
${a} .up-kp-t{aspect-ratio:3/4}
${a} .tk-orn{position:absolute;z-index:2;bottom:-34px;width:54%;aspect-ratio:228/184;background-repeat:no-repeat;background-size:contain;background-position:50% 100%;pointer-events:none;filter:drop-shadow(0 6px 5px rgba(80,55,40,.25))}
${a} .tk-orn-ki{left:-12%}
${a} .tk-orn-ka{right:-12%}
${a} .up-kp-l .tk-orn{width:34%}
/* divisi 93: untaian mawar mahkota acara (satu-satunya untaian; di tengah, utuh) */
${a} .tk-untai{position:absolute;left:0;right:0;top:14px;z-index:4;width:64%;max-width:300px;margin:0 auto;pointer-events:none;filter:drop-shadow(0 6px 5px rgba(80,55,40,.25))}
${a} .tk-untai-k{position:absolute;display:block;background-repeat:no-repeat;background-size:100% 100%}
${a} .up-lb-foto{width:min(88vw,520px);aspect-ratio:3/4;max-height:calc(${t} - 90px);background-size:cover;background-position:50% 30%;box-shadow:0 0 0 4px ${j.kertas}}
${a} .tm-lbf-lebar{aspect-ratio:16/9}
${a} .tm-lbf-galeri-1,${a} .tm-lbf-galeri-4{aspect-ratio:4/3}
${a} .tm-lbf-galeri-3{aspect-ratio:1/1}
${a} .up-gs-tambah{display:block;margin:18px auto 0;min-height:44px;padding:0 18px;border:1.5px dashed var(--sage);border-radius:14px;background:transparent;color:inherit;font-size:14px;letter-spacing:.14em;text-transform:lowercase}
${a} .up-lb{position:absolute;left:0;right:0;z-index:70;display:flex;align-items:center;justify-content:center;padding:28px 16px;background:rgba(40,48,40,.9)}
${a} .up-lb-isi{max-width:100%;max-height:100%;display:flex;align-items:center;justify-content:center}
${a} .up-lb-img{display:block;max-width:100%;max-height:calc(${t} - 90px);object-fit:contain;box-shadow:0 0 0 4px ${j.kertas}}
${a} .up-lb-tutup{position:absolute;right:12px;top:12px;width:44px;height:44px;border:0;border-radius:50%;background:${j.kertas};color:var(--tinta);font-size:26px;line-height:1;cursor:pointer}

/* ---- hitung mundur: kartu kertas berbayang */
${a} .up-hitung-tgl{margin-top:6px;font-size:16px;font-weight:500;letter-spacing:.04em}
${a} .up-hitung{display:flex;justify-content:center;gap:10px;margin-top:20px}
${a} .up-hitung>div{flex:1 1 0;max-width:74px;padding:11px 0 9px;border-radius:30px 30px 6px 6px;background:${j.kertas2};color:var(--tinta);box-shadow:0 0 0 1.5px var(--sage2),0 10px 14px -8px rgba(70,60,45,.45)}
${a} .up-hitung b{display:block;font-family:var(--serif);font-size:36px;font-weight:600;line-height:1}
${a} .up-hitung span{display:block;margin-top:4px;font-size:10.5px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--tera)}
${a} .up-babak-wadah{margin-top:14px;text-align:left}
${a} .up-babak{position:relative;padding:12px 0 12px 28px}
${a} .up-babak-tanda{position:absolute;left:2px;top:19px;width:16px;height:9px;border-radius:0 100% 0 100%;background:var(--sage)}
${a} .up-babak h3{font-family:var(--serif);font-style:italic;font-size:25px;font-weight:600;margin-top:2px}
${a} .up-babak .up-p{font-size:16px;margin-top:4px}

/* ---- surat RSVP: selembar kertas yang ditempel */
${a} .tm-surat{margin-top:18px;padding:6px 18px 20px;background:${j.kertas2};border-radius:18px 18px 4px 4px;box-shadow:0 0 0 1.5px var(--sage2),0 14px 22px -12px rgba(70,60,45,.45)}
${a} .up-surat{text-align:left}
${a} .up-f{margin-top:12px;border:0;padding:0}
${a} .up-f label,${a} .up-f legend{display:block;font-size:14px;font-weight:500;letter-spacing:.16em;text-transform:lowercase;color:var(--tera);margin-bottom:4px}
${a} .up-f input[type=text],${a} .up-f textarea{width:100%;padding:9px 2px;border:0;border-bottom:1.5px solid var(--sage);border-radius:0;background:transparent;color:var(--tinta);font-family:var(--sans);font-size:17px}
${a} .up-f textarea{resize:vertical;background:repeating-linear-gradient(transparent 0,transparent 31px,rgba(127,148,120,.35) 31px,rgba(127,148,120,.35) 32px);line-height:32px;padding:0 2px}
${a} .up-f input::placeholder,${a} .up-f textarea::placeholder{color:rgba(59,74,62,.55)}
${a} .up-pilih{display:flex;flex-wrap:wrap;gap:10px}
${a} .up-pilih label{flex:1 1 128px;display:flex;align-items:center;gap:8px;min-height:46px;margin:0;padding:6px 12px;border:1.5px solid var(--sage);border-radius:16px;font-size:16px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--tinta)}
${a} .up-pilih input{accent-color:${j.terakota}}
${a} .up-step{display:flex;align-items:center;gap:8px}
${a} .up-step button{width:46px;height:46px;border:1.5px solid var(--sage);border-radius:50%;background:transparent;color:inherit;font-size:20px}
${a} .up-step input{width:60px;height:46px;text-align:center;border:0;border-bottom:1.5px solid var(--sage);background:transparent;color:var(--tinta);font-size:18px}
${a} .up-kirim{display:block;width:100%;min-height:52px;margin-top:20px;border:0;border-radius:26px 26px 8px 8px;background:var(--sage);color:${j.kertas2};font-size:14px;font-weight:500;letter-spacing:.26em;text-transform:lowercase;cursor:pointer;box-shadow:0 10px 16px -8px rgba(70,60,45,.5)}
${a} .up-catat{margin-top:12px;font-size:15px}
${a} .up-ucapan{margin-top:24px;text-align:left}
${a} .up-uc{padding:12px 0;border-top:1.5px dotted rgba(127,148,120,.7)}
${a} .up-uc b{font-size:15px;letter-spacing:.02em}
${a} .up-uc span{float:right;font-size:14px;letter-spacing:.06em;color:var(--sage)}
${a} .up-uc p{margin-top:4px;font-size:16px;line-height:1.5;overflow-wrap:anywhere}

/* ---- amplop */
${a} .up-rek{margin-top:18px}
${a} .up-rek+.up-rek{padding-top:16px;border-top:1.5px dotted rgba(127,148,120,.7)}
${a} .up-nomor{margin-top:4px;font-family:var(--serif);font-size:32px;font-weight:600;letter-spacing:.06em;overflow-wrap:anywhere}
${a} .up-an{margin-top:2px;font-size:15px}
${a} .up-salin,${a} .up-tombol{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin-top:10px;padding:0 20px;border:1.5px solid var(--sage);border-radius:22px 22px 6px 6px;background:transparent;color:var(--tinta);font-size:14px;font-weight:500;letter-spacing:.14em;text-transform:lowercase;text-decoration:none;cursor:pointer}
${a} .up-qris{display:block;width:190px;max-width:100%;margin:18px auto 0;padding:8px;background:#fff}
${a} .up-kado{margin-top:18px}

/* ---- penutup */
${a} .tk-gapura-foto{position:relative;width:64%;max-width:250px;aspect-ratio:${zt[0]}/${zt[1]};margin:0 auto 22px;filter:drop-shadow(0 12px 12px rgba(80,55,40,.28))}
${a} .tk-gapura-bingkai{position:absolute;inset:0;z-index:1;display:block;background-repeat:no-repeat;background-size:100% 100%}
${a} .up-tutup-teks{font-size:16.5px;line-height:1.65}
${a} .up-a-penutup .up-salam{margin-top:10px;font-size:18px}
${a} .tm-tutup-nama{font-family:var(--serif);font-style:italic;font-weight:500;font-size:48px;line-height:1.04;margin-top:6px;color:var(--tera)}
${a} .up-kel{font-size:15px;line-height:1.5;margin-top:6px}

/* ---- lembar tambahan */
${a} .up-lembar{background:${j.kertas2};padding-bottom:30px}
${a} .tk-rata-kiri .up-teks-isi{text-align:left;padding-left:30px;padding-right:22px}
${a} .tk-rata-kiri .tm-garis{margin-left:0}
${a} .tk-diorama .up-teks-isi{padding-top:56px}
${rr(a,n,t)}
${a} .up-lembar .up-teks-isi{padding-top:26px}
${a} .up-warna{display:flex;justify-content:center;gap:10px;margin-top:16px}
${a} .up-warna svg{width:34px;height:34px}
${a} .up-lembar .tu-ics,${a} .up-lembar .tu-video-luar{font-size:14px}

/* ---- peralihan penuh layar */
${a} .up-trans{position:absolute;left:0;right:0;top:0;height:${t};z-index:9;overflow:hidden;pointer-events:none}
${a} .up-trans *{pointer-events:none}
${a} .tm-pr-pintu{position:absolute;inset:0;background-color:var(--sage);background-repeat:no-repeat;background-size:cover;background-position:50% 50%}
${a} .tm-pr-ki{-webkit-clip-path:inset(0 50% 0 0);clip-path:inset(0 50% 0 0);transform-origin:0 50%}
${a} .tm-pr-ka{-webkit-clip-path:inset(0 0 0 50%);clip-path:inset(0 0 0 50%);transform-origin:100% 50%}
@keyframes tm-buka-ki{0%{transform:none}80%{opacity:1}100%{opacity:0;transform:perspective(1100px) rotateY(82deg)}}
@keyframes tm-buka-ka{0%{transform:none}80%{opacity:1}100%{opacity:0;transform:perspective(1100px) rotateY(-82deg)}}
${a} .tm-trans-pintu.up-jalan .tm-pr-ki{animation:tm-buka-ki 1.15s cubic-bezier(.55,0,.35,1) .08s both}
${a} .tm-trans-pintu.up-jalan .tm-pr-ka{animation:tm-buka-ka 1.15s cubic-bezier(.55,0,.35,1) .08s both}
${a} .tm-pr-awan{position:absolute;left:0;right:0;top:0;height:100%}
${a} .tm-pr-awan-kertas{position:absolute;left:0;right:0;top:0;bottom:60px;background:var(--kk,${j.kertas})}
/* tepi awan: dua baris lengkung kertas (krem di depan, merah muda pudar di belakang) + bayang lembut kertas potong.
   Putaran 3: pita awan yang dipotong dari lukisan 13 bertepi bertangga (kontur kertas ~ warna awan), dibuang. */
${a} .tm-pr-awan-tepi{position:absolute;left:-20px;right:-20px;bottom:0;height:62px;background:radial-gradient(circle at 50% 0,var(--kk,${j.kertas}) 0 33px,transparent 34px) 0 0/78px 44px repeat-x,radial-gradient(circle at 50% 0,${j.blush} 0 30px,transparent 31px) 39px 14px/78px 48px repeat-x;filter:drop-shadow(0 6px 6px rgba(70,55,40,.28))}
@keyframes tm-awan{to{transform:translate3d(0,-118%,0)}}
${a} .tm-trans-awan.up-jalan .tm-pr-awan{animation:tm-awan 1.15s cubic-bezier(.6,0,.3,1) both}
${a} .up-pr-kertas{position:absolute;inset:0;background:var(--kk,${j.kertas})}
@keyframes up-pudar{to{opacity:0}}
${a} .up-trans-pudar.up-jalan .up-pr-kertas{animation:up-pudar .9s ease both}
${a} .up-dgn-pudar .up-seni>.up-gbr{transform:scale(1.06);transform-origin:50% 80%;transition:transform 1.6s cubic-bezier(.2,.7,.2,1)}
${a} .up-dgn-pudar.up-tiba .up-seni>.up-gbr{transform:none}
`}const Mt=new WeakMap,Dn=4;function Cr(a){const t=a.querySelector(".up-adegan");if(!t)return;a.setAttribute("data-tu-ritual",""),a.classList.add("tk-h1"),t.classList.add("gu-lewati");for(const i of t.querySelectorAll(".up-tunda"))i.classList.replace("up-tunda","up-segera");const n=t.querySelector(".up-teks-isi");n&&[...n.children].forEach((i,s)=>{const r=i;r.classList.add("tk-h1-b"),r.style.setProperty("--hd",String(Math.min(s,Dn))),r.querySelector(".tk-kt")&&r.classList.add("tk-ada-kata");for(const o of r.querySelectorAll(".up-ayat-sumber"))o.classList.add("tk-h1-b"),o.style.setProperty("--hd",String(Math.min(s+1,Dn)))});for(const i of t.querySelectorAll(".up-rv"))i.classList.remove("up-rv")}function Hr(a,t){let n=Mt.get(t);n||Mt.set(t,n={akar:null});const i=qr(a,t,n);return i&&a!=="sampul"&&!n.h1&&he(t)&&(n.h1=!0,Cr(i)),i}function qr(a,t,n){switch(a){case"sampul":return zr(t);case"ayat":return Ar(t);case"mempelai":return Lr(t);case"acara":return Pr(t);case"hitungMundur":return Fr(t,n);case"cerita":return Dr(t,n);case"galeri":return Kr(t,n);case"rsvp":return Ir(t);case"amplop":return Or(t);case"penutup":return Gr(t);default:return Rr(a,t)}}const Wr=[{sel:".up-seni>.tk-lb-bukit",dari:0,ke:40,diri:!0},{sel:".tk-lb-jauh",dari:0,ke:64,x:[-12,12],diri:!0},{sel:".tk-lb-gantung",dari:40,ke:0,diri:!0},{sel:".tk-lb-dekat",dari:96,ke:0,diri:!0}];function Jr(a,t){const n=Mt.get(t);n&&(n.akar=a),Ct(a,t.opsi,ua,l=>t.padaBersih(l)),qt(a,t);const i=xa()==="hemat";Wt(a,t,i,{paralaks:3}),i||Ge(a,t,".up-adegan",Wr);const s=Ht(a,t);s(!0);const r=()=>s(),o=Tt(r);window.addEventListener("resize",o);const p=typeof ResizeObserver=="function"?new ResizeObserver(r):null;p?.observe(a),t.padaBersih(()=>{window.removeEventListener("resize",o),p?.disconnect()}),document.fonts?.ready?.then(()=>{a.isConnected&&s(!0)})}const Yr=Pt({tema:At,idAkar:be,kelas:{js:"up-js",membuka:"up-membuka",buka:"up-terbuka",masuk:"kh-on"},selektorReveal:".up-rv",css:_r(),durasiBuka:pn,ukuranSampul:[572,1024],kelasIsi:"up-isi",sampul:jr,bagian:Hr,sesudah:Jr,potret:{wanita:ua(Ka.wanita),pria:ua(Ka.pria)}}),at={"s171-gapura":[720,1086],"s171-pendopo":[720,603],"s171-gunung":[720,266],"s171-beringin":[560,528],"s171-janur":[420,1047],"s171-gong":[520,523],"s171-daun-kabur":[720,802],"s171-bingkai":[600,1092],"s171-roset":[320,324],"s171-sawah":[720,291],"s171-gunung-beringin":[459,223],"s171-janur-gong":[345,380],"s171-pendopo-beringin":[545,339],"s171-gapura-janur":[296,353],"s171-beringin-gong":[345,316],"s171-langit":[720,1290],"s171-ubin":[320,292]},qa=[.5,.5005,.3433,.3082],ma=[.5,.7749,.1236,.2251],Vr={lantai:.995},Zr="unggulan-pendopo",Qr="#adatSekarBagas",ba=Ie,Bt="/",ve="calc(1 - var(--tu-pangkas,0) / 520)",X=`
`,A=a=>Math.round(a*100)/100,b={kertas:"#EEF1E6",kertas2:"#E2E9DA",susu:"#F7F8F1",tinta:"#2C4434",tinta2:"#4E6B55",hijau:"#5F7D64",hijauTua:"#34503E",pucat:"#C6D3BF",zaitun:"#7D8B60"},Xr=a=>Object.prototype.hasOwnProperty.call(at,`s171-${a}`),Q=(a,t)=>Xr(a)?A(t*at[`s171-${a}`][1]/at[`s171-${a}`][0]):t,la=a=>`background-image:${Ia(`s171-${a}`)}`,St=600,aa={x:55,w:250,kaki:596},je=Q("gapura",aa.w),ze=A(aa.kaki-je),Wa={kiri:A(aa.x+(ma[0]-ma[2])*aa.w),kanan:A(aa.x+(ma[0]+ma[2])*aa.w),atas:A(ze+(ma[1]-ma[3])*je)},Et={x:A((Wa.kiri+Wa.kanan)/2),y:A(Wa.atas+.6*(aa.kaki-Wa.atas))},ao=3.55,tt=a=>A(1+a*ao),ha={daun:2.6,janur:2.1,gapura:1.9,beringin:1.3,kabut:.9,pendopo:1,sawah:.7,gunung:.4,langit:.2},to={sawah:{x:-64,y:452,w:488},beringin:{x:-50,y:A(500-Q("beringin",184)),w:184},gapura:{x:aa.x,y:ze,w:aa.w},janur:{x:238,y:A(612-Q("janur",150)),w:150},daun:{x:-156,y:408,w:236}},no={x:-40,y:438,w:440,h:78},Ae={tulisan:{tunda:.08,lama:1.5},kamera:{tunda:.5,lama:2.94},foto:{tunda:1.98,lama:1.9},papan:{tunda:1.92,lama:1.75},kata:{tunda:2.78,selang:.13,lama:.8},tgl:{tunda:3.09,lama:.62}},eo=4e3,Ja={daun:{tunda:.06,lama:2.9,sx:-26,sy:8,turun:120},janur:{tunda:.08,lama:2.96,sx:10,sy:-4,turun:60},gapura:{tunda:.46,lama:2.94,sx:0,sy:0,turun:0},beringin:{tunda:.52,lama:3,sx:0,sy:0,turun:0},kabut:{tunda:.5,lama:2.86,sx:0,sy:0,turun:520},sawah:{tunda:.3,lama:3,sx:0,sy:0,turun:380}},Nn={atas:26,lebar:236},Ea={x:-200,w:760,lantai:486},Me=Q("pendopo",Ea.w),Kn=A(Ea.lantai-Vr.lantai*Me),Be={x:82,y:120,w:196},io=Q("bingkai",Be.w),kt={y:58},so={cx:qa[0],cy:qa[1],rx:qa[2],ry:qa[3]},ro={gunung:{x:-262,y:182,w:884,px:16,n:"gunung"},sawahH:{x:-196,y:452,w:752,px:-64,n:"sawah"},janurH:{x:-10,y:A(614-Q("janur",116)),w:116,px:-140,n:"janur"}},oa={x:-230,y:-640,w:820,px:44},oo=[["skb-h-sawahH",0,300,1.2,1.9],["skb-h-janurH",-220,40,2.04,1.6]],Ma={y:494,kiri:76,kanan:76,turun:300},Ya=120,po=160,Ba={atas:14,dan:8,tgl:3,kepada:6,pad:4},uo={id:Zr,nama:"Pendopo",keluarga:"adat",deskripsi:"Gapura berukir hijau di depan pendopo Jawa, nama kalian di langit di atasnya. Diketuk, kita melangkah menembus gapura ke serambi pendopo, dan foto kalian mekar di bingkai oval.",palet:{kertas:b.kertas,kertas2:b.kertas2,tinta:b.tinta,aksen:b.hijau,aksen2:b.zaitun,lain:{tua:b.hijauTua}},font:{script:I.script,serif:I.cormorant,sans:I.jost,urlStylesheet:null},pembuka:"gapura-tembus",lapisanGerak:[],dukungTanpaFoto:!0,..._e("Pendopo"),kurasi:"tayang",pratinjau:"tema/pratinjau/unggulan-pendopo.jpg",paket:"eksklusif"},Ua={pasangan:"foto-1-utama",wanita:"foto-7-wanita",pria:"foto-8-pria","galeri-1":"foto-6-duduk","galeri-2":"foto-3-tangan","galeri-3":"foto-9-lentera","galeri-4":"foto-10-payung"},Se=a=>`url("${Bt}contoh/unggulan-pendopo/${a}.jpg")`,lo=(()=>{const a=[[42,70,1],[74,52,.8],[98,84,.9],[258,34,.7],[290,58,.85]],t=(n,i,s)=>`<path transform="translate(${n} ${i}) scale(${s})" d="M-9 0C-6-4-3-4 0 0C3-4 6-4 9 0" fill="none" stroke="#4E6B55" stroke-width="1.6" stroke-linecap="round"/>`;return`<svg viewBox="0 0 360 160">${a.map(([n,i,s])=>t(n,i,s)).join("")}</svg>`})(),co='<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#34503E" stroke-width="2.4"/><circle cx="10" cy="10" r="2.2" fill="#34503E"/></svg>';function go(a,t){const n=a.data.bagian.sampul.isi,[i,s]=t.nama(),r=t.tanggal(),[o,p]=nt(n.sapaanTamu),u=a.namaTamu({class:"skb-tamu"})??(p?e("p",{class:"skb-tamu"},p):null),l=r?`${r.tgl} . ${r.bln} . ${r.tahun}`:a.acaraUtama?.tanggal??"";return e("div",{class:"skb-sampul"},e("div",{class:"skb-bawah"},ia("skb-sawah"),e("div",{class:"skb-kabut-w"},e("i",{class:"skb-kabut hv-hidup","aria-hidden":"true"})),ia("skb-beringin"),ia("skb-gapura"),ia("skb-janur","skb-ayun-janur"),ia("skb-daun")),e("i",{class:"skb-burung hv-hidup","aria-hidden":"true"}),e("div",{class:"skb-nama-w"},e("p",{class:"skb-judul"},n.judul),e("i",{class:"skb-roset","aria-hidden":"true"}),e("div",{class:"skb-nama"},a.paskan(e("p",{class:"skb-nama-a"},i),22),e("span",{class:"skb-dan"},"&"),a.paskan(e("p",{class:"skb-nama-b"},s),22)),e("p",{class:"skb-tgl"},l),e("div",{class:"skb-kepada"},e("p",{class:"skb-kecil"},o),u?a.paskan(u,15):null)),a.tombolBuka(e("button",{type:"button",class:"skb-buka"},n.teksTombol)))}function mo(a,t,n){return/kh-g\d/.test(n)?e("div",{class:`kh-foto skb-cetak ${n}`},a):e("div",{class:`kh-foto skb-oval ${n}`},a)}function ko(a,t){if(!t)return e("div",{class:"skb-hero-foto skb-polos"});const n=t.info,i=n.jenis==="contoh"?n.nama:"",s=n.jenis==="contoh"?a.tandaiFoto(e("div",{class:`skb-hero-foto skb-fc${Ua[i]?` skb-kf-sb-${Ua[i]}`:""}`,role:"img","aria-label":n.alt}),n):a.imgAsli(n,{class:"skb-hero-foto"});for(const[r,o]of Object.entries(a.ketukFoto(t.sasaran,t.indeks)))s.setAttribute(r,o);return s}function bo(a,t){const[n,i]=t.nama(),s=t.tanggal(),r=ko(a,Je(a)[0]),o=(p,u="")=>ia(`skb-h-${p} hv-px`,u);return e("section",{class:"kh-hero skb-hero"},e("div",{class:"skb-latar"},e("div",{class:"skb-pg"},ia("skb-h-langit hv-px"),e("div",{class:"skb-h-bawah"},o("gunung"),ia("skb-h-pendopo hv-px"),e("div",{class:"skb-h-cincin"},e("i",{class:"hv-pxi"},e("i",{class:"skb-h-goyang hv-hidup"},e("i",{class:"skb-h-tali","aria-hidden":"true"}),e("div",{class:"skb-h-foto"},e("div",{class:"skb-h-foto-isi"},r)),e("i",{class:"skb-h-cincin-gb","aria-hidden":"true"}),e("i",{class:"skb-h-kait","aria-hidden":"true"})))),o("sawahH"),o("janurH","skb-h-kibar"))),Xe("skb-h-kilau",8)),e("div",{class:"skb-pg skb-pg-teks"},e("div",{class:"skb-h-bawah"},He(a,"skb-h-ketuk",{id:"Ayunkan bingkai foto",en:"Swing the photo frame"},{main:"skb-diketuk"}),e("div",{class:"skb-h-papan"},e("i",{class:"skb-h-roset","aria-hidden":"true"}),e("div",{class:"skb-tirai-t"},a.paskan(e("p",{class:"skb-hero-nama",...a.ketuk("nama")},...Qe(n,e("span",{class:"skb-dan"}," & "),i)),18)),e("div",{class:"skb-tirai-t"},e("p",{class:"skb-hero-tgl",...a.ketuk("tanggal")},s?`${s.hari}, ${s.tgl} ${s.bulan} ${s.tahun}`:a.acaraUtama?.tanggal??""))))))}const bt=[-24,-12,68,90],ho=[.94,1.12],fo=([a,t])=>`brightness(${a}) saturate(${t})`,$o={ayat:"R",mempelai:"S",acara:"A",hitungMundur:"K",cerita:"J",galeri:"G",rsvp:"P",amplop:"K",penutup:"A"},E=(a,t,n)=>({isi:Ia(`s171-${a}`),w:t,h:Q(a,t),x:0,...n}),sa=a=>Ia(`s171-${a}`),Sa=(a=0)=>`${sa("sawah")} ${-40+a}px calc(100% + 12px)/440px auto no-repeat,${sa("gunung")} ${a}px calc(100% - 84px)/360px auto no-repeat`,ht="linear-gradient(transparent calc(100% - 660px),#000 calc(100% - 470px))",xo="linear-gradient(rgba(78,107,85,.62),rgba(78,107,85,.62)) 0 0/100% 2px no-repeat,repeating-linear-gradient(90deg,rgba(78,107,85,.2) 0 22px,rgba(78,107,85,.08) 22px 24px) 0 2px/100% 9px no-repeat,linear-gradient(rgba(78,107,85,.2),rgba(78,107,85,0)) 0 11px/100% 15px no-repeat",yo=26,Un=a=>`linear-gradient(rgba(78,107,85,.62),rgba(78,107,85,.62)) 0 ${a}px/100% 2px no-repeat,repeating-linear-gradient(90deg,rgba(78,107,85,.2) 0 22px,rgba(78,107,85,.08) 22px 24px) 0 ${a+2}px/100% 9px no-repeat,linear-gradient(rgba(78,107,85,.2),rgba(78,107,85,0)) 0 ${a+11}px/100% 15px no-repeat`,In=236,wo={ayat:{bg:`${Sa()},${sa("langit")} 50% 100%/100% auto no-repeat`,mask:ht,kaki:In},mempelai:{bg:Sa(20),mask:"linear-gradient(transparent calc(100% - 230px),#000 calc(100% - 150px))",kaki:In},acara:{bg:`${Sa(-10)},${sa("langit")} 50% 100%/100% auto no-repeat`,mask:ht},hitungMundur:{bg:Un(172)},cerita:{bg:`${sa("sawah")} 0 -20px/360px auto no-repeat`,mask:"linear-gradient(#000 80px,transparent 130px)"},galeri:{bg:`${sa("gunung")} 50% 100%/380px auto no-repeat`},rsvp:{bg:Sa(-20),mask:"linear-gradient(transparent calc(100% - 230px),#000 calc(100% - 150px))"},amplop:{bg:Un(158)},penutup:{bg:`${Sa(30)},${sa("langit")} 50% 100%/100% auto no-repeat`,mask:ht}},vo={ayat:[E("daun-kabur",150,{pijak:"tepi",k:3,x:-58,y:-34,masuk:"kiri"}),E("janur",46,{pijak:"tanah",k:1,x:12,y:20,dari:"bawah",masuk:"bawah",hidup:"ayun"}),E("gapura-janur",96,{pijak:"tanah",k:1,x:178,y:14,dari:"bawah",masuk:"bawah"})],mempelai:[E("daun-kabur",118,{pijak:"tepi",k:3,x:-56,y:20,masuk:"kiri"}),E("janur",44,{pijak:"tanah",k:1,x:230,y:16,dari:"bawah",masuk:"bawah",hidup:"ayun"})],acara:[E("pendopo",208,{pijak:"tanah",k:1,x:"tengah",y:30,dari:"bawah",masuk:"bawah"}),E("beringin",96,{pijak:"tanah",k:1,x:-22,y:40,dari:"bawah",masuk:"tumbuh"}),E("janur",44,{pijak:"tanah",k:1,x:228,y:34,dari:"bawah",masuk:"bawah",hidup:"ayun"}),E("daun-kabur",116,{pijak:"tepi",k:4,x:-60,y:-30,dari:"bawah",masuk:"kiri"})],hitungMundur:[E("gong",150,{pijak:"tanah",k:1,x:"tengah",y:20,masuk:"tumbuh"}),E("janur",44,{pijak:"tanah",k:1,x:14,y:62,masuk:"bawah",hidup:"ayun"}),E("janur",44,{pijak:"tanah",k:1,x:232,y:62,cermin:!0,masuk:"bawah",hidup:"ayun"})],cerita:[E("sawah",190,{pijak:"tepi",k:3,x:-64,y:26,masuk:"kiri"}),E("gunung-beringin",110,{pijak:"tanah",k:1,x:166,y:30,masuk:"tumbuh"})],galeri:[E("janur",42,{pijak:"tanah",k:1,x:12,y:6,dari:"bawah",masuk:"bawah",hidup:"ayun"}),E("janur",42,{pijak:"tanah",k:1,x:234,y:6,dari:"bawah",cermin:!0,masuk:"bawah",hidup:"ayun"})],rsvp:[E("daun-kabur",140,{pijak:"tepi",k:3,x:-60,y:4,masuk:"kiri"}),E("gunung-beringin",120,{pijak:"tanah",k:1,x:-10,y:22,dari:"bawah",masuk:"tumbuh"}),E("janur",50,{pijak:"tanah",k:1,x:222,y:14,dari:"bawah",masuk:"bawah",hidup:"ayun"})],amplop:[E("beringin-gong",140,{pijak:"tanah",k:1,x:"tengah",y:30,masuk:"tumbuh"}),E("janur",40,{pijak:"tanah",k:1,x:16,y:58,masuk:"bawah",hidup:"ayun"}),E("janur",40,{pijak:"tanah",k:1,x:236,y:58,cermin:!0,masuk:"bawah",hidup:"ayun"})],penutup:[E("pendopo-beringin",236,{pijak:"tanah",k:1,x:-26,y:30,dari:"bawah",masuk:"bawah"}),E("gapura-janur",92,{pijak:"tanah",k:1,x:190,y:22,dari:"bawah",masuk:"bawah"}),E("daun-kabur",108,{pijak:"tepi",k:4,x:-52,y:-26,dari:"bawah",masuk:"kiri"})]},ft=(a,t)=>({isi:Ia(`s171-${a}`),w:t,h:Q(a,t)}),Ee={aw:"skb",pola:$o,benda:vo,laju:[0,bt[1],bt[2],bt[3]],gaya:{kartu:b.susu,garis:"rgba(78,107,85,.55)",tinta:b.tinta,tinta2:b.tinta2,aksen:b.hijauTua,tua:b.hijauTua,terang:b.susu,sudut:6,display:I.cormorant,tepiG:"gerigi",adegan:330,kepala:236,pita:[200,200]},s:ft("beringin",104),sAlas:{bg:xo,h:yo},ikon:[ft("roset",46),ft("gong",50)],latar:wo},jo=a=>`${a} .tu-isi>.kh-s-amplop .kh-rek{background:${sa("roset")} calc(100% + 30px) -30px/92px no-repeat,${b.susu}}`,Le=(a,t,n,i,s)=>`${a} ${t}{left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${Q(i,n.w)}px;z-index:${s}}${X}${a} ${t} .hv-i{${la(i)}}`,Lt=a=>`transform-origin:${A(Et.x-a.x)}px ${A(Et.y-a.y)}px`;function zo(a){const t=Ae,n=to,i=Ja,s={sawah:1,beringin:3,gapura:4,janur:6,daun:7},r=Object.keys(n).map(u=>{const l=u==="daun"?"daun-kabur":u,c=i[u],g=tt(ha[u]),d=c.sx||c.sy?`22%{transform:translate3d(${c.sx}px,${c.sy}px,0)}`:"";return`${Le(a,`.skb-${u}`,n[u],l,s[u])}
${a} .skb-${u}{${Lt(n[u])}}
@keyframes skb-${u}-k{${d}to{transform:translate3d(${c.sx*2}px,${c.turun}px,0) scale(${g})}}
${a}.kh-membuka .skb-${u}{will-change:transform;animation:skb-${u}-k ${c.lama}s ${pa.lengkung} ${c.tunda}s both}`}).join(X),o=no,p=tt(ha.kabut);return`
/* overflow:clip (bukan hidden): kotak hidden bisa DIGULIR peramban saat tombol fokus ikut turun */
${a} .skb-sampul{position:relative;width:360px;height:720px;overflow:hidden;overflow:clip;background:transparent;font-family:${I.jost};color:${b.tinta}}
/* panggung bawah berjangkar TEPI BAWAH layar, menyusut di layar pendek (kotak + skala = panggung bawah halaman 1) */
${a} .skb-bawah{position:absolute;left:0;width:360px;height:${St}px;bottom:${ba};transform-origin:50% 100%;scale:${ve};z-index:3}
${r}
${a} .skb-gapura .hv-i{filter:drop-shadow(-4px 10px 8px rgba(44,68,52,.28))}
${a} .skb-beringin .hv-i{filter:drop-shadow(-2px 6px 5px rgba(44,68,52,.18))}
${a} .skb-janur .hv-i{transform-origin:18% 100%}
${a} .skb-ayun-janur{--ay:1.4deg;animation:hv-ayun 5.8s ease-in-out infinite alternate}
${a} .skb-daun .hv-i{transform-origin:20% 100%;filter:drop-shadow(4px -2px 10px rgba(44,68,52,.3))}
/* KABUT (KODE): pita uap tipis di kaki pendopo, di depan sawah, di belakang gapura; satu elemen melintas pelan */
${a} .skb-kabut-w{position:absolute;left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px;z-index:2;pointer-events:none;${Lt(o)}}
${a} .skb-kabut{position:absolute;inset:0;display:block;background:radial-gradient(42% 46% at 30% 55%,rgba(247,248,241,.82),rgba(247,248,241,0) 72%),radial-gradient(38% 42% at 72% 48%,rgba(238,241,230,.78),rgba(238,241,230,0) 74%);animation:skb-kabut 17s ease-in-out infinite alternate}
@keyframes skb-kabut{from{transform:translate3d(-26px,0,0)}to{transform:translate3d(30px,-4px,0)}}
@keyframes skb-kabut-k{to{transform:translate3d(0,${Ja.kabut.turun}px,0) scale(${p})}}
${a}.kh-membuka .skb-kabut-w{animation:skb-kabut-k ${Ja.kabut.lama}s ${pa.lengkung} ${Ja.kabut.tunda}s both}
/* burung: SATU elemen bergerak, melintas pelan di langit; saat bukaan lepas ke kiri atas */
${a} .skb-burung{position:absolute;left:0;top:calc(${ba} + 236px);width:360px;height:160px;z-index:2;pointer-events:none;background:${Cn(lo)} 0 0/360px 160px no-repeat}
@keyframes skb-burung{from{transform:translate3d(110px,10px,0)}to{transform:translate3d(-140px,-20px,0)}}
${a} .skb-burung{animation:skb-burung 24s linear infinite alternate}
${a}.kh-membuka .skb-burung{animation:skb-burung-pergi ${pa.lama}s ${pa.lengkung} .12s both}
@keyframes skb-burung-pergi{to{transform:translate3d(-260px,-300px,0) scale(.7)}}
/* NAMA di langit di atas gapura (berjangkar tepi atas LAYAR); roset guilloche kecil di atas nama */
${a} .skb-nama-w{--skb-r:clamp(0,(var(--tu-pangkas,0) * 1.3 - 58) / 70,1);position:absolute;left:50%;top:calc(${ba} + (${Nn.atas} - ${Ba.atas} * var(--skb-r)) * 1px);width:${Nn.lebar}px;transform:translateX(-50%);z-index:8;text-align:center}
${a} .skb-judul{margin:0 -22px;font-size:12px;line-height:1.35;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:${b.hijauTua};text-shadow:0 0 8px ${b.susu},0 0 3px ${b.susu}}
${a} .skb-roset{display:block;width:calc(30px * (1 - var(--skb-r)));height:calc(30px * (1 - var(--skb-r)));margin:calc(5px * (1 - var(--skb-r))) auto 0;${la("roset")};background-size:contain;background-repeat:no-repeat;background-position:center}
${a} .skb-nama{margin-top:2px}
${a} .skb-nama-a,${a} .skb-nama-b{font-family:${I.script};font-size:calc(44px - var(--tu-pangkas,0) * .06px);line-height:1.05;color:${b.tinta};white-space:nowrap;text-shadow:0 0 12px ${b.susu},0 0 4px ${b.susu}}
${a} .skb-dan{display:block;margin:calc(-2px - ${Ba.dan/2}px * var(--skb-r)) 0;font-family:${I.cormorant};font-size:20px;font-style:italic;color:${b.hijau}}
${a} .skb-tgl{margin-top:calc(6px - ${Ba.tgl}px * var(--skb-r));font-size:12.5px;font-weight:600;letter-spacing:.2em;color:${b.hijauTua};text-shadow:0 0 8px ${b.susu},0 0 3px ${b.susu}}
/* KEPADA di blok tulisan atas; tombol di kaki pintu (di atas sawah, di bawah pendopo yang terlihat lewat pintu) */
${a} .skb-kepada{position:relative;margin:calc(10px - ${Ba.kepada}px * var(--skb-r)) 14px 0;padding:calc(7px - ${Ba.pad/2}px * var(--skb-r)) 12px;border-radius:16px;background:${b.susu};box-shadow:inset 0 0 0 1.5px ${b.hijau},inset 0 0 0 4px ${b.susu},inset 0 0 0 5px ${b.pucat},0 12px 16px -10px rgba(44,68,52,.45);text-align:center}
${a} .skb-kecil{font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:${b.hijauTua}}
${a} .skb-tamu{margin-top:2px;font-family:${I.cormorant};font-size:20px;font-weight:600;line-height:1.15;color:${b.tinta}}
${a} .skb-buka{position:absolute;left:50%;bottom:max(16px,calc(${ba} + 12px));z-index:9;transform:translateX(-50%);min-height:46px;padding:0 30px;border:0;border-radius:999px;background:${b.hijauTua};color:${b.susu};font-family:${I.jost};font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:0 0 0 4px rgba(247,248,241,.6),0 10px 16px -10px rgba(30,45,35,.7)}
/* ---------------- BUKAAN babak 1: tulisan sampul pergi lebih dulu (jarak dalam px LAYAR: 560 kanvas >= tinggi layar) */
/* d211: lengkung kamera (dulu ease-in .55,0,.75,.4 = bingkai terakhir meloncat), jarak cukup keluar layar */
@keyframes skb-tombol-turun{to{transform:translate3d(-50%,130px,0)}}
${a}.kh-membuka .skb-buka{pointer-events:none;animation:skb-tombol-turun 1.3s ${pa.lengkung} .02s both}
@keyframes skb-tulisan-naik{to{transform:translate3d(-50%,-560px,0)}}
${a}.kh-membuka .skb-nama-w{animation:skb-tulisan-naik ${t.tulisan.lama}s ${pa.lengkung} ${t.tulisan.tunda}s both}
/* gerak hidup sampul DIJEDA selama bukaan (B9); isi ikut kamera */
${a}.kh-membuka :is(.skb-kabut,.skb-ayun-janur){animation-play-state:paused}`}const On=`linear-gradient(180deg,#000 calc(100% - ${Ya}px),rgba(0,0,0,.82) calc(100% - ${Math.round(Ya*.72)}px),rgba(0,0,0,.45) calc(100% - ${Math.round(Ya*.42)}px),rgba(0,0,0,.14) calc(100% - ${Math.round(Ya*.16)}px),transparent 100%)`;function Ao(a){const t=Ae,n=ro,i=Be,s=so,r=io,o=(v,M,P)=>`${Le(a,v,M,M.n,P)}${X}${a} ${v}{--px:${M.px}px}`,p=[0,1,2].map(v=>`${a}.kh-membuka .skb-hero-nama .hv-k${v+1}{animation:skb-kata-naik ${t.kata.lama}s cubic-bezier(.22,.61,.36,1) ${A(t.kata.tunda+v*t.kata.selang)}s backwards}`).join(X),u=oo.map(([v,M,P,T,D])=>`@keyframes ${v}-d{from{transform:translate3d(${M}px,${P}px,0)}}${X}${a}:not(.kh-membuka):not(.kh-terbuka) .${v}{visibility:hidden;transform:translate3d(${M}px,${P}px,0)}${X}${a}.kh-membuka .${v}{animation:${v}-d ${D}s ${dn} ${T}s backwards}`).join(X),l=`${t.kamera.lama}s cubic-bezier(.42,0,.4,1) ${t.kamera.tunda}s backwards`,c=(v,M,P,T,D=l)=>{const gn=A(1/tt(T));return`${a} ${v}{${Lt(P)}}
@keyframes ${M}{from{transform:scale(${gn})}}
${a}:not(.kh-membuka):not(.kh-terbuka) ${v}{transform:scale(${gn})}
${a}.kh-membuka ${v}{animation:${M} ${D}}`},g={x:Ea.x,y:Kn},d=A(1/tt(ha.langit)),m=`calc(720px - ${ba} - ${A(St-Et.y)}px * (1 - var(--tu-pangkas,0) / 520) - ${oa.y}px)`,k=A(s.rx*100+1.4),w=A(s.ry*100+1.2),y=A(i.y-kt.y);return`
/* HALAMAN PERTAMA: ubin badan menerus (latar transparan), panggung kanvas 360x720 berskala + berpusat sama dengan sampul */
${a} .skb-hero{background:transparent;color:${b.tinta};overflow:visible;isolation:isolate}
${a} .skb-latar{position:absolute;inset:0 0 -${po}px 0;-webkit-mask-image:${On};mask-image:${On}}
${a} .skb-pg-teks{z-index:3;pointer-events:none}
${a} .skb-pg-teks .skb-h-papan{pointer-events:auto}
${a} .skb-pg{position:absolute;left:50%;top:calc(var(--tu-layar,720px) / 2);width:360px;height:720px;margin:-360px 0 0 -180px;transform:scale(var(--tu-skala,1));z-index:1}
${a} .skb-h-langit{left:${oa.x}px;top:${oa.y}px;width:${oa.w}px;height:${Q("langit",oa.w)}px;z-index:0;--px:${oa.px}px;transform-origin:${A(180-oa.x)}px ${m}}
${a} .skb-h-langit .hv-i{${la("langit")}}
@keyframes skb-h-langit-d{from{transform:scale(${d})}}
${a}:not(.kh-membuka):not(.kh-terbuka) .skb-h-langit{transform:scale(${d})}
${a}.kh-membuka .skb-h-langit{animation:skb-h-langit-d ${A(t.kamera.lama+.06)}s cubic-bezier(.42,0,.4,1) ${t.kamera.tunda}s backwards}
/* panggung bawah halaman 1 = kotak + jangkar + skala panggung bawah sampul */
${a} .skb-h-bawah{position:absolute;left:0;width:360px;height:${St}px;bottom:${ba};transform-origin:50% 100%;scale:${ve};z-index:2}
${o(".skb-h-gunung",n.gunung,1)}
${c(".skb-h-gunung","skb-h-gunung-d",n.gunung,ha.gunung,`${A(t.kamera.lama+.16)}s cubic-bezier(.42,0,.4,1) ${t.kamera.tunda}s backwards`)}
/* PENDOPO: sejak sampul (jauh, terlihat lewat pintu gapura), kamera menembus sampai serambinya. Pangkal = TITIK */
${a} .skb-h-pendopo{left:${Ea.x}px;top:${Kn}px;width:${Ea.w}px;height:${Me}px;z-index:2;--px:-16px}
${a} .skb-h-pendopo .hv-i{${la("pendopo")};filter:drop-shadow(0 12px 10px rgba(44,68,52,.22))}
${c(".skb-h-pendopo","skb-h-pendopo-d",g,ha.pendopo)}
/* BINGKAI OVAL: tergantung di depan tiang tengah lewat tali KODE ke kait di bawah atap. MATCH CUT: bingkai kecil di dalam
   pendopo jauh (sampul) = bingkai foto halaman 1 (elemen SAMA, ikut kamera pendopo). */
${a} .skb-h-cincin{position:absolute;left:${i.x}px;top:${i.y}px;width:${i.w}px;height:${r}px;z-index:4;--px:-16px}
${c(".skb-h-cincin","skb-h-cincin-d",i,ha.pendopo)}
${a} .skb-h-goyang{position:absolute;inset:0;display:block;transform-origin:50% -${y}px;--ay:.9deg;animation:hv-ayun 6.2s ease-in-out infinite alternate}
${a} .skb-h-tali{position:absolute;left:${A(i.w*.5-1)}px;top:-${y}px;width:2px;height:${y+14}px;z-index:0;display:block}
${a} .skb-h-tali::before,${a} .skb-h-tali::after{content:'';position:absolute;top:0;width:2.4px;height:${A(Math.hypot(y+26,i.w*.2))}px;background:${b.hijauTua};transform-origin:50% 0}
${a} .skb-h-tali::before{left:0;transform:rotate(${A(Math.atan2(i.w*.2,y+26)*180/Math.PI)}deg)}
${a} .skb-h-tali::after{left:0;transform:rotate(${A(-Math.atan2(i.w*.2,y+26)*180/Math.PI)}deg)}
${a} .skb-h-kait{position:absolute;left:${A(i.w*.5-9)}px;top:-${y+9}px;width:18px;height:18px;z-index:3;display:block;background:${Cn(co)} center/contain no-repeat}
/* FOTO berbentuk jendela oval (elips terukur \`LUBANG_D171\`), klip IKUT bergerak: tepi foto selalu bulat, tanpa garis
   lurus. Masuk = NAIK di balik jendela (d211), bukan pudar. z-index tertulis: tali 0 < foto 1 < bingkai 2. */
${a} .skb-h-foto{position:absolute;inset:0;z-index:1;clip-path:ellipse(${k}% ${w}% at ${A(s.cx*100)}% ${A(s.cy*100)}%);background:transparent}
${a} .skb-h-foto-isi{position:absolute;left:${A((s.cx-s.rx)*100-2)}%;right:${A((1-s.cx-s.rx)*100-2)}%;top:${A((s.cy-s.ry)*100-2)}%;bottom:${A((1-s.cy-s.ry)*100-2)}%}
${a} .skb-hero-foto{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 24%;display:block}
${a} .skb-fc{background-size:cover;background-position:50% 22%;background-repeat:no-repeat}
${Object.values(Ua).map(v=>`${a} .skb-fc.skb-kf-sb-${v}{background-image:${Se(v)}}`).join(X)}
${a} .skb-polos{background:linear-gradient(180deg,${b.kertas},${b.pucat})}
${a} .skb-h-cincin-gb{position:absolute;inset:0;z-index:2;display:block;${la("bingkai")};background-size:100% 100%;background-repeat:no-repeat;filter:drop-shadow(-3px 9px 6px rgba(44,68,52,.28))}
/* d211: foto NAIK di balik jendela oval (klip DIAM ikut bingkai, isi bergerak), serambi tampak sampai foto datang. Dulu MEKAR
   dari scale(0) = foto nongol kecil di tengah jendela (pola D BEDAH-MESIN). */
@keyframes skb-h-foto-d{from{transform:translate3d(0,104%,0)}}
${a}:not(.kh-membuka):not(.kh-terbuka) .skb-h-foto{visibility:hidden}
${a}:not(.kh-membuka):not(.kh-terbuka) .skb-h-foto-isi{transform:translate3d(0,104%,0)}
${a}.kh-membuka .skb-h-foto-isi{animation:skb-h-foto-d ${t.foto.lama}s ${dn} ${t.foto.tunda}s backwards}
${o(".skb-h-sawahH",n.sawahH,5)}
${a} .skb-h-sawahH .hv-i{filter:drop-shadow(0 -4px 8px rgba(44,68,52,.16))}
${a} .skb-h-papan{position:absolute;left:${Ma.kiri}px;right:${Ma.kanan}px;top:${Ma.y}px;z-index:7;padding:12px 10px 11px;border-radius:18px;background:${b.susu};box-shadow:0 0 0 4px rgba(247,248,241,.55),inset 0 0 0 1.5px ${b.hijau},inset 0 0 0 4px ${b.susu},inset 0 0 0 5px ${b.pucat},0 12px 16px -12px rgba(44,68,52,.5);text-align:center}
${a} .skb-h-roset{position:absolute;left:50%;top:-20px;width:36px;height:36px;margin-left:-18px;display:block;${la("roset")};background-size:contain;background-repeat:no-repeat;background-position:center}
${a} .skb-hero-nama{font-family:${I.script};font-size:34px;line-height:1.1;white-space:nowrap;color:${b.tinta}}
${a} .skb-hero-nama .skb-dan{display:inline-block;margin:0 .26em;font-size:22px}
${a} .skb-hero-tgl{margin-top:2px;font-size:15px;font-weight:600;color:${b.hijauTua}}
${a} .skb-tirai-t{overflow:clip;overflow-clip-margin:14px}
/* BENDA KETUK: kotak tembus di atas kait + bahu bingkai (bukan di atas foto); ketuk = ayun kuat sekali */
${a} .skb-h-ketuk{position:absolute;left:${A(i.x+i.w*.3)}px;top:${A(kt.y-12)}px;width:${A(i.w*.4)}px;height:${A(i.y-kt.y+54)}px;z-index:8;padding:0;border:0;background:transparent;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent}
@keyframes skb-ayun-kuat{0%{transform:rotate(0)}18%{transform:rotate(7deg)}40%{transform:rotate(-5deg)}62%{transform:rotate(3deg)}82%{transform:rotate(-1.4deg)}100%{transform:rotate(0)}}
${a} .skb-h-goyang.skb-ayun-kuat{animation:skb-ayun-kuat 1.7s cubic-bezier(.3,0,.3,1) 1}
${a}:not(.kh-terbuka) .skb-h-ketuk{visibility:hidden}
${o(".skb-h-janurH",n.janurH,9)}
${a} .skb-h-janurH .hv-i{transform-origin:18% 100%;filter:drop-shadow(3px 8px 6px rgba(44,68,52,.22))}
${a} .skb-h-kibar{--ay:1.6deg;animation:hv-ayun 5.2s ease-in-out infinite alternate}
${ni(a,".skb-h-kilau",{jenis:"naik",n:8,isi:["radial-gradient(circle,rgba(250,252,244,.95),rgba(230,240,222,0) 70%)"],ukuran:[5,9],bentuk:"titik",tempo:[8,13],daerah:[8,92,30,95],jarak:520,benih:171,puncak:.8})}
${a} .skb-h-kilau{z-index:3}
/* gerak hidup halaman 1 DIJEDA + kilau disembunyikan sampai ritual selesai (B9/B14: sampul diam <= 4 tak berujung) */
${a}:not(.kh-terbuka) .skb-hero :is(.hv-hidup,.hv-b){animation-play-state:paused}
${We(a,".skb-h-kilau")}
/* babak 3: sawah naik dari kaki, janur berayun masuk dari kiri; papan + nama per kata naik dari balik tirai (tanpa pudar) */
${u}
@keyframes skb-papan-naik{from{transform:translate3d(0,${Ma.turun}px,0)}}
${a}:not(.kh-membuka):not(.kh-terbuka) .skb-h-papan{visibility:hidden;transform:translate3d(0,${Ma.turun}px,0)}
${a}.kh-membuka .skb-h-papan{animation:skb-papan-naik ${t.papan.lama}s ${pa.lengkung} ${t.papan.tunda}s backwards}
@keyframes skb-kata-naik{from{transform:translate3d(0,56px,0)}}
${p}
@keyframes skb-tgl-naik{from{transform:translate3d(0,40px,0)}}
${a}.kh-membuka .skb-hero-tgl{animation:skb-tgl-naik ${t.tgl.lama}s cubic-bezier(.22,.61,.36,1) ${t.tgl.tunda}s backwards}
${ei(a,".skb-hero")}
${a} .skb-hero{view-timeline-name:--skb-hero}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${a} .skb-hero .hv-pxi{animation-timeline:--skb-hero}}}`}function Mo(){const a=Qr,t=at["s171-ubin"]??[320,292];return Ye(a)+Ve(a)+ai(a)+ti(a,{latar:`${Ia("s171-ubin")} 0 0/${t[0]}px ${t[1]}px repeat,${b.kertas}`,teks:b.tinta,lembut:b.tinta2,aksen:b.hijauTua,diAksen:b.susu,kartu:b.susu,kartuTeks:b.tinta,garis:"rgba(78,107,85,.5)",input:"#FBFCF7",display:I.cormorant,script:I.script})+zo(a)+Ao(a)+`
/* BADAN d195 PANGGUNG: kertas pengaman bergelombang guilloche menerus (ubin), sumbu tengah, pola per section (POLA_SB) */
${si(a,Ee)}
${jo(a)}
${a}{--pg-kertas:${b.kertas}}
/* kontras benda vs ubin pucat: tinta dipekatkan sedikit + bayang jatuh (diukur tests/tema/ukur-kontras-d171.py) */
${a} .pg-i{filter:${fo(ho)} drop-shadow(2px 5px 3px rgba(44,68,52,.22))}
${a}:not(.kh-terbuka) .pg-i{animation-play-state:paused!important}
${a} .kh-kepala .kh-kecil::before{content:'';display:block;width:30px;height:30px;margin:0 auto 10px;${la("roset")};background-size:contain;background-repeat:no-repeat;background-position:center}
${a} .kh-judul{font-family:${I.cormorant};font-size:38px;font-weight:500;font-style:italic;line-height:1.08;color:${b.tinta}}
${a} .kh-nama{font-family:${I.script};font-size:40px;color:${b.tinta};overflow-wrap:normal;word-break:normal;hyphens:manual}
${a} .kh-nama.skb-patah{overflow-wrap:anywhere}
${a} .kh-dan{color:${b.hijau}}
${a} .skb-oval{position:relative;width:min(170px,56%);aspect-ratio:3/4;height:auto!important;margin-top:22px;padding:7px;border-radius:50%!important;background:${b.susu};box-shadow:inset 0 0 0 2.5px ${b.hijau},inset 0 0 0 5px ${b.susu},inset 0 0 0 6px ${b.pucat},-5px 7px 0 rgba(78,107,85,.14);overflow:visible!important}
${a} .skb-oval>.kh-foto-isi,${a} .skb-oval>img{position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden}
${a} .kh-galeri>.kh-bfoto{position:relative;height:auto!important;border-radius:6px!important;border:5px solid ${b.susu};box-shadow:0 0 0 1.5px rgba(78,107,85,.45),-4px 6px 0 rgba(78,107,85,.14);overflow:hidden!important}
${a} .kh-acara-kartu{box-shadow:inset 0 0 0 5px ${b.susu},inset 0 0 0 6.5px ${b.hijau},-5px 7px 0 rgba(78,107,85,.14)}
${a} .kh-acara-tgl{font-size:11px;color:${b.hijauTua}!important}
/* foto contoh Sekar & Bagas (milik tema) di bingkai badan: menimpa peta foto contoh bersama */
${Object.entries(Ua).map(([,n])=>`${a} .kh-foto-isi.kf.kf-skb-${n}::after{background-image:${Se(n)};background-size:cover;background-position:50% 24%}`).join(X)}
@media (prefers-reduced-motion:reduce){${a} .skb-sampul *,${a} .skb-hero *{animation:none!important}}
`}const Gn=15;function Rn(a){if(a.classList.remove("skb-patah"),a.style.fontSize="",!a.clientWidth)return;let t=parseFloat(getComputedStyle(a).fontSize)||0,n=0;for(;a.scrollWidth>a.clientWidth+1&&t>Gn&&n++<60;)t=Math.max(Gn,t-1),a.style.fontSize=`${t}px`;a.scrollWidth>a.clientWidth+1&&a.classList.add("skb-patah")}function Bo(a,t){const n=[...a.querySelectorAll(".kh-nama")];if(!n.length)return;const i=()=>n.forEach(Rn);if(i(),typeof ResizeObserver!="function")return;const s=new WeakMap,r=new ResizeObserver(o=>{for(const p of o){const u=Math.round(p.contentRect.width);s.get(p.target)!==u&&(s.set(p.target,u),Rn(p.target))}});for(const o of n)r.observe(o);document.fonts?.ready.then(i).catch(()=>{}),t.padaBersih(()=>r.disconnect())}function So(a,t){if(t.editor)return;const n=a.querySelector(".skb-h-ketuk"),i=a.querySelector(".skb-h-goyang");if(!n||!i)return;const s=()=>i.classList.remove("skb-ayun-kuat"),r=()=>{i.classList.remove("skb-ayun-kuat"),i.offsetWidth,i.classList.add("skb-ayun-kuat")};n.addEventListener("click",r),i.addEventListener("animationend",s),t.padaBersih(()=>{n.removeEventListener("click",r),i.removeEventListener("animationend",s)})}const Eo=(a,t)=>it(a,t,Wn),Lo={tema:uo,idAkar:"adatSekarBagas",aw:"skb",durasiBuka:eo,kamus:Ce(),adegan:"bukit",bingkai:mo,defs:()=>'<svg viewBox="0 0 1 1"></svg>',css:Mo,sampul:go,hero:bo,tirai:()=>null,fotoContoh:Object.fromEntries(Object.entries(Ua).map(([a,t])=>[a,`skb-${t}`])),fotoContohSendiri:!0,potret:{wanita:`${Bt}contoh/unggulan-pendopo/foto-7-wanita.jpg`,pria:`${Bt}contoh/unggulan-pendopo/foto-8-pria.jpg`},tampil:Eo,sesudah:(a,t)=>{Ze(a,t,".skb-hero"),ii(a,Ee,t),Bo(a,t),So(a,t)}},To=qe(Lo),Po=a=>{const t=Ne(a);return t?Re(t):[a]},_n=[es,_s,...Po(Yr)];_n.splice(_n.findIndex(a=>a.id==="unggulan-pendopo"),1,To);export{_n as MODUL_UNGGULAN};
