const r="tu-depan-on";function c(n,t,a,e,i=8){return`
@keyframes ${e}{from{translate:0 calc(var(--depan-px,${i}) * 1px)}to{translate:0 calc(var(--depan-px,${i}) * -1px)}}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
${n}.${r} ${t}{view-timeline:--${e} block}
${n}.${r} ${a}{animation:${e} linear both;animation-timeline:--${e};animation-range:cover}
}}`}function s(n,t,a){const e=globalThis.ViewTimeline;if(typeof e!="function"||!a)return 0;let i=0,o=null;for(const l of t)try{o??(o=new e({subject:n,axis:"block"})),l.animate([{translate:`0 ${a}px`},{translate:`0 ${-a}px`}],{timeline:o,fill:"both",easing:"linear",rangeStart:"cover 0%",rangeEnd:"cover 100%"}),i+=1}catch{}return i}function p(n,t){n.classList.toggle(r,t)}export{c,s as g,p as n};
