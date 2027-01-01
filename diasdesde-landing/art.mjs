// The app's own drawings, as SVG. `d` is the wear: 0 is just done, 1 is due.
// Used by build.mjs, for the first paint, and by the page itself.
const R = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i)).join("");
const S = (s) => `<svg viewBox="0 0 160 120" aria-hidden="true">${s}</svg>`;
const mix = (a, b, t) => {
  t = Math.min(1, Math.max(0, t));
  const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
  const p = h(a), q = h(b);
  return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * t))})`;
};
export const art = {
 sheets:d=>S(`<rect x="8" y="14" width="144" height="70" rx="14" fill="#6b4a9e"/><rect x="14" y="98" width="10" height="16" fill="#4b3079"/><rect x="136" y="98" width="10" height="16" fill="#4b3079"/>
 <g transform="rotate(${-d*13} 50 46)"><rect x="24" y="30" width="50" height="30" rx="12" fill="${mix('#ffffff','#efe3bd',d)}"/></g><g transform="rotate(${d*17} 110 46) translate(0 ${d*5})"><rect x="86" y="30" width="50" height="30" rx="12" fill="${mix('#ffffff','#efe3bd',d)}"/></g>
 <path d="M10 ${58+d*9}Q45 ${58-d*16} 80 ${58+d*7}T150 ${58-d*5}V102Q${130} ${102+d*14} 110 102T70 102T34 102T10 102Z" fill="${mix('#ffffff','#f3e8c6',d)}"/>
 ${R(Math.round(d*8),i=>`<path d="M${20+i*13} ${72+i%3*7}q${8} ${-9*d} ${13} ${3}t${9} ${8*d}" fill="none" stroke="#a294bd" stroke-width="2.5" stroke-linecap="round"/>`)}`),
 cat:d=>{const lid=Math.min(1,d)*8;return S(`<path d="M48 84Q38 60 46 40L42 8L64 24Q80 19 96 24L118 8L114 40Q122 60 112 84Z" fill="#2b2230"/><path d="M48 18L50 32L58 27ZM112 18L110 32L102 27Z" fill="#e98fa0"/>
 ${[64,96].map((x,i)=>`<ellipse cx="${x}" cy="46" rx="10" ry="10" fill="#ffe14d"/><ellipse cx="${x}" cy="47" rx="${5-d*2}" ry="8" fill="#17101c"/><path d="M${x-12} 33H${x+12}V${38+lid+(i?-d*4:d*0)}L${x-12} ${38+lid+(i?0:-d*4)}Z" fill="#2b2230"/>`).join('')}
 <path d="M76 58H84L80 62Z" fill="#e98fa0"/><path d="M71 ${68+d*2}Q75.500 ${70-d*6} 80 ${66}Q84.500 ${70-d*6} 89 ${68+d*2}" fill="none" stroke="#e98fa0" stroke-width="2.500" stroke-linecap="round"/><path d="M52 58L26 54M52 63L27 66M108 58L134 54M108 63L133 66" stroke="#fff" stroke-width="1.500"/>
 <path d="M22 82H138L128 114H32Z" fill="#fff"/><ellipse cx="80" cy="82" rx="58" ry="10" fill="${mix('#6fd0f5','#a99b62',d*.9)}"/>${R(Math.round(d*9),i=>`<path d="M${38+i*9.5} ${79+i%3*3}q4 -4 8 0" fill="none" stroke="#2b2230" stroke-width="1.800" stroke-linecap="round"/>`)}`)},
 tooth:d=>S(`<path d="M46 14Q64 6 80 17Q96 6 114 14Q132 26 124 56Q119 76 114 98Q109 116 101 106Q95 94 92 80Q80 68 68 80Q65 94 59 106Q51 116 46 98Q41 76 36 56Q28 26 46 14Z" fill="${mix('#ffffff','#f1d57e',d*.95)}"/><path d="M48 24Q41 34 45 50" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${1-d*.6}"/>
 <circle cx="66" cy="42" r="4.500" fill="#0c4a4a"/><circle cx="95" cy="42" r="4.500" fill="#0c4a4a"/><path d="M69 ${55+d*4}Q80.500 ${66-d*14} 92 ${55+d*4}" fill="none" stroke="#0c4a4a" stroke-width="4" stroke-linecap="round"/>
 ${d<.3?`<path d="M136 14V34M126 24H146" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`:''}<circle cx="108" cy="26" r="${Math.max(0,d-.45)*13}" fill="#7a5425"/><circle cx="50" cy="64" r="${Math.max(0,d-.7)*13}" fill="#7a5425"/>`),
 pills:(left,box)=>{const n=Math.min(30,box),c=n>10?6:5,rows=Math.ceil(n/c),gone=n-(box>30?Math.ceil(left/box*n):left),h=100/rows,k=Math.min(11,h*.4);return S(`<rect x="4" y="6" width="152" height="108" rx="10" fill="#dfe3ea"/>${R(n,i=>{const x=4+152/c*(i%c+.5),y=10+h*(Math.floor(i/c)+.5);return i<gone?`<circle cx="${x}" cy="${y}" r="${k}" fill="#8f99aa"/><path d="M${x-k*.6} ${y-k*.2}l${k*.5} ${k*.4}l${k*.3} ${-k*.6}l${k*.4} ${k*.5}" fill="none" stroke="#eef1f5" stroke-width="2"/>`:`<circle cx="${x}" cy="${y+1.500}" r="${k}" fill="#aeb6c4"/><circle cx="${x}" cy="${y-.5}" r="${k}" fill="#fff"/><path d="M${x-k*.5} ${y-.5}h${k}" stroke="#c9d0db" stroke-width="2"/>`})}`)},
 dni:d=>{const line=(p,c,w,x='')=>`<path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`,hair=mix('#3a1d10','#f1f0ee',(d-.25)*1.4),skin=mix('#f2b083','#e3b596',d),k=Math.min(1,Math.max(0,d-.5)*2)*24,l=4+Math.min(1,Math.max(0,d-.45)*2)*13;
 return S(`<g transform="rotate(${-3-d*4} 80 60)"><rect x="6" y="14" width="148" height="94" rx="10" fill="${mix('#f6fbff','#e2d6b4',d)}"/><path d="M6 34V24Q6 14 16 14H144Q154 14 154 24V34Z" fill="${mix('#ffb7c4','#cfa59a',d)}"/>${line('M18 24H70','#24506a',5)}
 <clipPath id="face"><rect width="48" height="56" rx="4"/></clipPath><g transform="translate(16 42)" clip-path="url(#face)"><rect width="48" height="56" fill="${mix('#bfe3f5','#cabf9f',d)}"/><path d="M4 60Q4 44 24 44Q44 44 44 60Z" fill="${mix('#e2492b','#8b7d73',d)}"/><rect x="19" y="36" width="10" height="12" fill="${skin}"/>
 ${d<.65?`<path d="M9 24Q8 4 24 5Q40 4 39 24V28H9Z" fill="${hair}"/>`:`<circle cx="10" cy="25" r="5" fill="${hair}"/><circle cx="38" cy="25" r="5" fill="${hair}"/>`}<path d="M11 18Q12 9 24 9Q36 9 37 18V28Q36 42 24 42Q12 42 11 28Z" fill="${skin}"/>${d<.65?`<path d="M10 20Q12 6 26 7Q38 8 38 20Q30 ${14+d*2} 24 13Q16 13 10 20Z" fill="${hair}"/>`:''}
 ${d>.45?`<path d="M11 28Q14 33 24 32Q34 33 37 28Q38 ${34+l} 24 ${37+l}Q10 ${34+l} 11 28Z" fill="${hair}"/>`:''}<circle cx="18.5" cy="25" r="2" fill="#2a1208"/><circle cx="29.5" cy="25" r="2" fill="#2a1208"/></g>
 ${line('M76 48H140M76 60H128M76 72H136',mix('#24506a','#9a9279',d),5)}<rect x="76" y="84" width="24" height="16" rx="3" fill="${mix('#f2c230','#a98f4a',d)}"/>${line('M84 84V100M92 84V100M76 92H100','#8a6a10',1.2)}
 ${d>.5?`<path d="M${155-k} 109L155 ${109-k}V109Z" fill="#1b687c"/><path d="M${155-k} 109L155 ${109-k}L${153-k*.9} ${107-k*.9}Z" fill="#b8ab84"/>`:''}${d>.7?line('M108 15L116 34L110 52L120 70','#b8ab84',2):''}</g>`)}
};
